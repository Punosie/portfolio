"use client";

import { useEffect, useRef, useState } from "react";
import type { Body as MatterBody } from "matter-js";
import Sfx, { type SfxName } from "@/components/anime/sfx";
import { Carriage, Claw, LowerArm, UpperArm } from "@/components/anime/mecha";
import { pickBlock, type Block, type Spot } from "@/lib/pickBlock";

const LETTERS = [
  ["p", "cel-lime"], ["u", "cel-sun"], ["n", "cel-coral"], ["o", "cel-sky"],
  ["s", "cel-white"], ["i", "cel-lime"], ["e", "cel-sun"],
];
const STEP = 1000 / 120;
const SHELF = 0x0002;
const SOLID = 0x0001;
const TAU = Math.PI * 2;

type Item = {
  el: HTMLElement;
  face: HTMLElement;
  body: MatterBody;
  home: Spot;
  state: "home" | "loose" | "held" | "arm";
  since: number;
  calm: number;
};
type Phase = "reach" | "grip" | "lift" | "carry" | "lower" | "release";
type Job = { item: Item; to: Spot; aside: boolean; phase: Phase; t: number; wind: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const wrap = (a: number) => a - TAU * Math.round(a / TAU);

/** A pile of letter blocks, and the machine that sorts them out. */
export default function Blocks() {
  const stage = useRef<HTMLDivElement>(null);
  const mess = useRef<() => void>(() => {});
  const [tidy, setTidy] = useState(false);

  useEffect(() => {
    let dispose = () => {};
    let gone = false;
    import("matter-js").then(({ default: M }) => {
      if (!gone && stage.current) dispose = start(M, stage.current, mess, setTidy);
    });
    return () => {
      gone = true;
      dispose();
    };
  }, []);

  return (
    <div className="flex flex-1 flex-col">
      <div ref={stage} aria-hidden="true" className="stage relative min-h-[17rem] flex-1 select-none overflow-hidden sm:min-h-80">
        <div data-shelf className="girder absolute hidden h-4" />
        {LETTERS.map(([letter, colour], i) => (
          <div key={i} data-block className="absolute left-0 top-0 cursor-grab touch-none opacity-0 active:cursor-grabbing">
            <span className={`${colour} block-face grid h-full w-full place-items-center`}>
              <span>{letter}</span>
            </span>
          </div>
        ))}
        <svg data-arm className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-0" overflow="visible">
          <path d="M-10 10H4000" stroke="#000" strokeWidth="18" />
          <path d="M-10 8H4000" stroke="#8d88b5" strokeWidth="6" />
          <path data-part="cable" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
          <g data-part="streak" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0">
            <path d="M40-38H190M56-12H250M56 16H220M40 42H170" />
          </g>
          <g data-part="lower"><LowerArm /></g>
          <g data-part="upper"><UpperArm /></g>
          <g data-part="trolley"><Carriage /></g>
          <g data-part="claw"><Claw /></g>
        </svg>
        {(["don", "gashan", "shakin"] as SfxName[]).map((w) => (
          <div key={w} data-sfx={w} className="pointer-events-none absolute left-0 top-0 z-20 opacity-0">
            <Sfx word={w} fill={{ don: "#ffce4a", gashan: "#ff7b5c", shakin: "#fff" }[w]} className={{ don: "w-20 sm:w-32", gashan: "w-36 sm:w-64", shakin: "w-40 sm:w-72" }[w]} />
          </div>
        ))}
      </div>
      <div className="bg-black py-3 text-white sm:py-4">
        <div className="shell flex items-center gap-4 motion-reduce:invisible sm:justify-center">
          <button type="button" onClick={() => mess.current()} className="ink-button shrink-0 bg-sun text-black">
            Make a mess
          </button>
          <p className="text-sm leading-snug sm:text-base">
            {tidy ? "All tidy. Go on, knock it over." : "Throw a block. The arm will sort it out."}
          </p>
        </div>
      </div>
    </div>
  );
}

function start(
  M: typeof import("matter-js"),
  root: HTMLElement,
  mess: { current: () => void },
  setTidy: (t: boolean) => void
) {
  const { Bodies, Body, Composite, Engine, Events } = M;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = root.querySelector("[data-arm]") as SVGSVGElement;
  const part = (n: string) => svg.querySelector(`[data-part="${n}"]`) as SVGElement;
  const parts = {
    cable: part("cable"), streak: part("streak"), lower: part("lower"),
    upper: part("upper"), trolley: part("trolley"), claw: part("claw"),
  };
  const fingers = [...svg.querySelectorAll('[data-part="finger"]')];
  const els = [...root.querySelectorAll<HTMLElement>("[data-block]")];
  const shelfEl = root.querySelector("[data-shelf]") as HTMLElement;

  const engine = Engine.create({ gravity: { x: 0, y: 2.6 }, positionIterations: 10, velocityIterations: 8 });
  let W = 0;
  let H = 0;
  let size = 0;
  let items: Item[] = [];
  let parking: Spot[] = [];
  let clock = 0;
  let job: Job | null = null;
  let waited = 0;
  let reported = false;
  const hand = { x: 0, y: 0, vx: 0, vy: 0, a: 0, open: 1 };
  let trolley = 0;
  let side = -1;
  // How far apart the carriage and claw sit when idle, so the arm hangs open.
  const rest = () => Math.min(H * 0.74, W * 0.7);

  /* ---- effects ---- */
  const last: Record<string, number> = {};
  let busy = 0;
  const pop = (word: SfxName, x: number, y: number, gap = 1500) => {
    // One word on screen at a time.
    if (still || clock < busy || clock - (last[word] ?? -1e9) < gap) return;
    last[word] = clock;
    busy = clock + 750;
    const el = root.querySelector(`[data-sfx="${word}"]`) as HTMLElement;
    const at = `translate(${clamp(x - el.offsetWidth / 2, 4, W - el.offsetWidth - 4)}px,${clamp(y - el.offsetHeight / 2, 4, H - el.offsetHeight)}px)`;
    el.animate(
      [
        { opacity: 0, transform: `${at} scale(.4) rotate(-14deg)` },
        { opacity: 1, transform: `${at} scale(1.15) rotate(-6deg)`, offset: 0.18 },
        { opacity: 1, transform: `${at} scale(1) rotate(-6deg)`, offset: 0.75 },
        { opacity: 0, transform: `${at} scale(1.05) rotate(-6deg)` },
      ],
      { duration: word === "shakin" ? 1300 : 750, easing: "ease-out" }
    );
  };
  const squash = (item: Item) =>
    item.face.animate(
      [{ scale: "1 1" }, { scale: "1.1 .88" }, { scale: ".96 1.05" }, { scale: "1 1" }],
      { duration: 260, easing: "ease-out" }
    );

  /* ---- layout ---- */
  const layout = () => {
    if (root.clientWidth === W && Math.abs(root.clientHeight - H) < 2) return;
    W = root.clientWidth;
    H = root.clientHeight;
    const twoRows = W < 900;
    size = Math.round(twoRows ? Math.min(W / 4.75, H / 3.7, 130) : Math.min(W / 9.6, H / 2.7, 168));
    const gap = Math.round(size * 0.07);
    const pitch = size + gap;
    const shelfY = H - size * 1.5;
    const row = twoRows ? 4 : 7;
    const left = (W - row * pitch + gap) / 2 + size / 2;
    const floorY = H - size / 2;
    const upperY = shelfY - size / 2;

    Composite.clear(engine.world, false);
    const wall = { isStatic: true, friction: 0.7, collisionFilter: { category: SOLID, mask: 0xffff } };
    Composite.add(engine.world, [
      Bodies.rectangle(W / 2, H + 200, W + 2000, 400, wall),
      Bodies.rectangle(-200, H / 2 - 3000, 400, 8000, wall),
      Bodies.rectangle(W + 200, H / 2 - 3000, 400, 8000, wall),
    ]);
    shelfEl.style.display = twoRows ? "block" : "none";
    if (twoRows) {
      Object.assign(shelfEl.style, { left: "0", width: `${W}px`, top: `${shelfY}px` });
      Composite.add(engine.world, Bodies.rectangle(W / 2, shelfY + 8, W + 200, 16, {
        isStatic: true, friction: 0.7, collisionFilter: { category: SHELF, mask: 0xffff },
      }));
    }

    parking = [];
    for (let x = size * 0.56; x < W - size * 0.55; x += size * 0.18) {
      parking.push({ x, y: floorY });
      if (twoRows) parking.push({ x, y: upperY });
    }
    // Lanes across the stage, shuffled, so the pile is never already in order.
    const lanes = [3, 6, 0, 5, 1, 4, 2];
    const turn = Math.floor(Math.random() * 7);
    items = els.map((el, i) => {
      Object.assign(el.style, { width: `${size}px`, height: `${size}px`, fontSize: `${size * 0.72}px`, opacity: "1" });
      const home = !twoRows
        ? { x: left + i * pitch, y: floorY }
        : i < 4
          ? { x: left + i * pitch, y: upperY }
          : { x: left + (i - 4) * pitch, y: floorY };
      const lane = lanes[(i + turn) % 7];
      const body = Bodies.rectangle(
        still ? home.x : size * 0.8 + ((W - size * 1.6) * lane) / 6,
        still ? home.y : -size * (0.8 + ((i * 3) % 7) * 0.75),
        size, size,
        {
          chamfer: { radius: size * 0.13 }, friction: 0.45, frictionStatic: 0.7, frictionAir: 0.008,
          restitution: 0.22, density: 0.002, angle: still ? 0 : (Math.random() - 0.5) * 5,
          collisionFilter: { category: SOLID, mask: 0xffff },
        }
      );
      return { el, face: el.firstElementChild as HTMLElement, body, home, state: still ? "home" : "loose", since: i * 0.001, calm: 0 };
    });
    Composite.add(engine.world, items.map((i) => i.body));
    job = null;
    trolley = W / 2 - rest() / 2;
    hand.x = W / 2 + rest() / 2;
    hand.y = H * 0.24;
    hand.vx = hand.vy = 0;
    svg.style.opacity = "1";
  };

  Events.on(engine, "collisionStart", ({ pairs }) => {
    for (const { bodyA, bodyB, collision } of pairs) {
      const hit = Math.hypot(bodyA.velocity.x - bodyB.velocity.x, bodyA.velocity.y - bodyB.velocity.y);
      if (hit < 9) continue;
      const struck = items.filter((i) => i.body === bodyA || i.body === bodyB);
      struck.forEach(squash);
      const at = collision.supports[0];
      if (hit > 13 && struck.length && at) {
        if (clock < 2500) pop("gashan", W / 2, H * 0.45, 1e6);
        else pop("don", at.x, at.y - size * 0.6);
      }
    }
  });

  /* ---- blocks ---- */
  const loosen = (item: Item) => {
    item.state = "loose";
    item.since = clock;
    item.calm = 0;
  };
  const collide = (item: Item, mask: number) => {
    item.body.collisionFilter.mask = mask;
  };
  const drop = (item: Item) => {
    collide(item, 0xffff);
    loosen(item);
  };

  const watch = () => {
    for (const item of items) {
      const { body, home } = item;
      if (body.speed > 42) Body.setVelocity(body, { x: (body.velocity.x * 42) / body.speed, y: (body.velocity.y * 42) / body.speed });
      if (body.position.y > H + size || !Number.isFinite(body.position.x + body.position.y)) {
        Body.setPosition(body, { x: W / 2, y: -size });
        Body.setVelocity(body, { x: 0, y: 0 });
      }
      item.calm = body.speed < 0.7 && Math.abs(body.angularVelocity) < 0.02 ? item.calm + STEP : 0;
      if (item.state !== "home") continue;
      const dx = home.x - body.position.x;
      const dy = home.y - body.position.y;
      const tilt = wrap(body.angle);
      if (Math.abs(dx) > size * 0.14 || Math.abs(dy) > size * 0.14 || Math.abs(tilt) > 0.16) loosen(item);
      else if (item.calm > 60) {
        Body.setPosition(body, { x: body.position.x + dx * 0.08, y: body.position.y });
        Body.setAngle(body, body.angle - tilt * 0.08);
      }
    }
  };

  /* ---- the arm ---- */
  const snapshot = (force: boolean): Block[] =>
    items.map((i, id) => ({
      id, x: i.body.position.x, y: i.body.position.y, homeX: i.home.x, homeY: i.home.y, since: i.since,
      state: i.state === "home" || i.state === "loose" ? i.state : "busy",
      settled: force || i.calm > 160,
    }));

  const choose = () => {
    if (!items.some((i) => i.state === "loose")) {
      waited = 0;
      if (!reported && items.every((i) => i.state === "home")) {
        reported = true;
        setTidy(true);
        pop("shakin", W / 2, H * 0.42);
        items.forEach((i, n) => i.face.animate([{ filter: "brightness(1)" }, { filter: "brightness(1.7)" }, { filter: "brightness(1)" }], { duration: 320, delay: n * 70 }));
      }
      return;
    }
    if (reported) {
      reported = false;
      setTidy(false);
    }
    waited += STEP;
    const next = pickBlock(snapshot(waited > 2500), hand, size, parking);
    if (!next) {
      if (waited > 5000) {
        // Wedged: shake the loose ones free and try again.
        waited = 0;
        for (const i of items)
          if (i.state === "loose") Body.setVelocity(i.body, { x: (Math.random() - 0.5) * 12, y: -8 });
      }
      return;
    }
    waited = 0;
    job = { item: items[next.id], to: next.to, aside: next.aside, phase: "reach", t: 0, wind: 110 };
  };

  const runArm = () => {
    if (job && job.item.state !== (job.phase === "reach" || job.phase === "grip" ? "loose" : "arm")) job = null;
    if (!job) choose();
    const s = STEP / 1000;
    const top = Math.max(size * 0.62, 58);
    let tx = W / 2 + rest() / 2;
    let ty = Math.max(top, H * 0.24);
    let lean = 0;
    let open = 1;
    if (job) {
      const { item, to, phase } = job;
      const p = item.body.position;
      job.t += STEP;
      const over = clamp(Math.min(to.y, p.y) - size * 2.1, top, H);
      if (phase === "reach" || phase === "grip") {
        const quarter = Math.round(item.body.angle / (Math.PI / 2)) * (Math.PI / 2);
        lean = item.body.angle - quarter;
        tx = p.x + Math.sin(lean) * size * 0.5;
        ty = p.y - Math.cos(lean) * size * 0.5;
        if (phase === "reach" && Math.abs(tx - hand.x) > size * 0.6) ty = Math.min(ty, Math.max(top, ty - size * 0.7));
        if (phase === "grip") open = 0;
      } else {
        open = phase === "release" ? 1 : 0;
        if (phase === "lift") [tx, ty] = [hand.x, over];
        if (phase === "carry") [tx, ty] = [to.x, over];
        if (phase === "lower" || phase === "release") [tx, ty] = [to.x, to.y - size * 0.5];
      }
      if (job.wind > 0) {
        // Anticipation: pull back a touch before going.
        job.wind -= STEP;
        const away = Math.hypot(tx - hand.x, ty - hand.y) || 1;
        [tx, ty] = [hand.x - ((tx - hand.x) / away) * 12, hand.y - ((ty - hand.y) / away) * 8];
      }
    }
    // Slightly underdamped, so it overshoots a hair and settles.
    hand.vx += ((tx - hand.x) * 150 - hand.vx * 21) * s;
    hand.vy += ((ty - hand.y) * 150 - hand.vy * 23) * s;
    const v = Math.hypot(hand.vx, hand.vy);
    const cap = Math.max(1500, W * 1.7);
    if (v > cap) {
      hand.vx *= cap / v;
      hand.vy *= cap / v;
    }
    hand.x += hand.vx * s;
    hand.y += hand.vy * s;
    trolley += (clamp(job ? hand.x : W / 2 - rest() / 2, 60, W - 60) - trolley) * (job ? 0.09 : 0.03);
    hand.a += (lean + clamp(-hand.vx * 0.00022, -0.34, 0.34) - hand.a) * 0.1;
    hand.open += (open - hand.open) * 0.16;

    if (!job) return;
    const { item, to, phase } = job;
    const near = Math.hypot(tx - hand.x, ty - hand.y);
    if (item.state === "arm") {
      const { body } = item;
      Body.setAngle(body, body.angle - wrap(body.angle) * 0.06 + (phase === "carry" ? hand.a * 0.05 : 0));
      Body.setPosition(body, { x: hand.x - Math.sin(hand.a) * size * 0.5, y: hand.y + Math.cos(hand.a) * size * 0.5 });
      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
    }
    const go = (p: Phase) => {
      job!.phase = p;
      job!.t = 0;
    };
    if (job.wind > 0) return;
    if (phase === "reach" && near < 6 && v < 160) go("grip");
    else if (phase === "reach" && job.t > 4000) job = null;
    else if (phase === "grip" && job.t > 110) {
      item.state = "arm";
      collide(item, 0);
      go("lift");
    } else if (phase === "lift" && near < size * 0.4) go("carry");
    else if (phase === "carry" && Math.abs(tx - hand.x) < size * 0.14 && Math.abs(hand.vx) < 260) {
      const taken = items.some((o) => o !== item && o.state !== "held" && Math.abs(o.body.position.x - to.x) < size * 0.86 && Math.abs(o.body.position.y - to.y) < size * 0.86);
      if (!taken) go("lower");
      else {
        // Something rolled into the slot. Find somewhere else to set this down.
        const all = snapshot(true);
        const spot = parking.find((q) => all.every((o) => items[o.id] === item || Math.abs(o.x - q.x) > size * 0.9 || Math.abs(o.y - q.y) > size * 0.9));
        if (spot) Object.assign(job, { to: spot, aside: true, t: 0 });
        else {
          drop(item);
          job = null;
        }
      }
    } else if (phase === "lower" && near < 3 && v < 90) {
      Body.setPosition(item.body, { ...to });
      Body.setAngle(item.body, 0);
      Body.setVelocity(item.body, { x: 0, y: 0 });
      Body.setAngularVelocity(item.body, 0);
      collide(item, 0xffff);
      if (job.aside) {
        const { since } = item;
        loosen(item);
        item.since = since;
      } else item.state = "home";
      squash(item);
      hand.vy -= 260;
      job = null;
    }
  };

  /* ---- drawing ---- */
  const draw = () => {
    for (const { el, body } of items)
      el.style.transform = `translate(${body.position.x - size / 2}px,${body.position.y - size / 2}px) rotate(${body.angle}rad)`;
    const k = clamp(size / 128, 0.52, 1.15);
    const claw = size / 100;
    const base = { x: trolley, y: 38 * k };
    const wrist = { x: hand.x + Math.sin(hand.a) * 20 * claw, y: hand.y - Math.cos(hand.a) * 20 * claw };
    const dx = wrist.x - base.x;
    const dy = wrist.y - base.y;
    const link = Math.max(H * 0.4, 96);
    const d = clamp(Math.hypot(dx, dy), 1, link * 1.98);
    const want = job && trolley <= W / 2 ? 1 : -1;
    if (!job || Math.abs(trolley - W / 2) > W * 0.08) side += (want - side) * 0.05;
    const out = Math.sqrt(link * link - (d / 2) ** 2) * side;
    const elbow = { x: base.x + dx / 2 + (dy / d) * out, y: base.y + dy / 2 - (dx / d) * out };
    if (elbow.y < 34 * k) elbow.y = 34 * k;
    const seg = (el: Element, a: Spot, b: Spot) => {
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      // Mirror when pointing left, so the shading stays underneath.
      const flip = Math.abs(deg) > 90 ? -1 : 1;
      el.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${deg}) scale(${len / 200} ${k * flip})`);
    };
    seg(parts.upper, base, elbow);
    seg(parts.lower, elbow, wrist);
    parts.trolley.setAttribute("transform", `translate(${trolley} ${20 * k}) scale(${k})`);
    parts.claw.setAttribute("transform", `translate(${hand.x} ${hand.y}) rotate(${(hand.a * 180) / Math.PI}) scale(${claw})`);
    fingers.forEach((f) => f.setAttribute("transform", `rotate(${-3 - hand.open * 17} 30 0)`));
    parts.cable.setAttribute("d", `M${base.x + 24 * k} ${base.y}Q${(base.x + elbow.x) / 2} ${Math.max(base.y, elbow.y) + 60 * k} ${elbow.x} ${elbow.y}Q${(elbow.x + wrist.x) / 2} ${Math.max(elbow.y, wrist.y) + 44 * k} ${wrist.x} ${wrist.y}`);
    const v = Math.hypot(hand.vx, hand.vy);
    parts.streak.setAttribute("opacity", String(clamp((v - 700) / 500, 0, 1)));
    parts.streak.setAttribute("transform", `translate(${hand.x} ${hand.y + size * 0.3}) rotate(${(Math.atan2(-hand.vy, -hand.vx) * 180) / Math.PI}) scale(${claw})`);
    root.dataset.loose = String(items.filter((i) => i.state !== "home").length);
  };

  /* ---- grabbing ---- */
  const held = new Map<Item, Spot>();
  const onDown = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-block]");
    const item = items.find((i) => i.el === el);
    if (!item || !el || still) return;
    const box = root.getBoundingClientRect();
    const p = item.body.position;
    const off = { x: e.clientX - box.left - p.x, y: e.clientY - box.top - p.y };
    item.state = "held";
    collide(item, SOLID);
    held.set(item, { x: p.x, y: p.y });
    el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const b = root.getBoundingClientRect();
      held.set(item, {
        x: clamp(ev.clientX - b.left - off.x, size / 2, W - size / 2),
        y: clamp(ev.clientY - b.top - off.y, size / 2, H - size / 2),
      });
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      held.delete(item);
      if (item.state === "held") drop(item);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  root.addEventListener("pointerdown", onDown);

  mess.current = () => {
    if (still) return;
    items.forEach((item, i) => {
      if (item.state === "held") return;
      drop(item);
      item.since = clock + i * 0.001;
      Body.setVelocity(item.body, { x: (Math.random() - 0.5) * 34, y: -(9 + Math.random() * 13) });
      Body.setAngularVelocity(item.body, (Math.random() - 0.5) * 0.5);
    });
    job = null;
    last.gashan = -1e9;
    busy = 0;
    pop("gashan", W / 2, H * 0.4);
  };

  /* ---- loop ---- */
  let frame = 0;
  let before = 0;
  let debt = 0;
  const tick = (now: number) => {
    debt = Math.min(debt + now - before, 50);
    before = now;
    for (; debt >= STEP; debt -= STEP) {
      clock += STEP;
      for (const [item, to] of held) {
        const p = item.body.position;
        Body.setVelocity(item.body, { x: clamp((to.x - p.x) * 0.45, -40, 40), y: clamp((to.y - p.y) * 0.45, -40, 40) });
        Body.setAngularVelocity(item.body, item.body.angularVelocity * 0.9);
      }
      Engine.update(engine, STEP);
      watch();
      runArm();
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  layout();
  draw();
  const resize = new ResizeObserver(() => {
    layout();
    draw();
  });
  resize.observe(root);
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting || still) return;
    before = performance.now();
    frame = requestAnimationFrame(tick);
  });
  seen.observe(root);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    root.removeEventListener("pointerdown", onDown);
    mess.current = () => {};
    Engine.clear(engine);
  };
}
