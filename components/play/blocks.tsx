"use client";

import { useEffect, useRef, useState } from "react";
import { useShards } from "@/lib/shards";

const LETTERS = [
  ["p", "bg-lime"],
  ["u", "bg-sun"],
  ["n", "bg-coral"],
  ["o", "bg-sky"],
  ["s", "bg-white"],
  ["i", "bg-lime"],
  ["e", "bg-sun"],
];

type Mode = "home" | "free" | "held" | "arm";
type Block = {
  el: HTMLElement;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  vr: number;
  mode: Mode;
  rest: number;
};
type Phase = "reach" | "lift" | "carry" | "place";
type Sim = {
  grab: (i: number, e: React.PointerEvent) => void;
  mess: () => void;
  setGravity: (g: number) => void;
};

const GRAVITY = 2400;
const QUARTER = Math.PI / 2;

/** Throw the letters around; a robotic arm puts them back. */
export default function Blocks() {
  const stage = useRef<HTMLDivElement>(null);
  const arm = useRef<SVGSVGElement>(null);
  const sim = useRef<Sim | null>(null);
  const [tidied, setTidied] = useState(0);
  const [floaty, setFloaty] = useState(false);
  const unlocked = useShards().length === 4;

  useEffect(() => {
    const root = stage.current;
    const svg = arm.current;
    if (!root || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const part = (name: string) =>
      svg.querySelector(`[data-part="${name}"]`) as SVGElement;
    const parts = {
      trolley: part("trolley"),
      upper: part("upper"),
      lower: part("lower"),
      elbow: part("elbow"),
      claw: part("claw"),
    };
    svg.style.opacity = "1";

    let W = 0;
    let H = 0;
    let size = 0;
    let floor = 0;
    let gravity = GRAVITY;
    let blocks: Block[] = [];
    let job: { b: Block; phase: Phase } | null = null;
    let trolley = 0;
    const hand = { x: 0, y: 0 };

    const measure = () => {
      if (root.clientWidth === W && root.clientHeight === H) return;
      W = root.clientWidth;
      H = root.clientHeight;
      const els = [...root.querySelectorAll<HTMLElement>("[data-block]")];
      size = els[0].offsetWidth;
      els.forEach((el) => (el.style.transform = ""));
      const box = root.getBoundingClientRect();
      blocks = els.map((el) => {
        const at = el.getBoundingClientRect();
        const homeX = at.left - box.left + size / 2;
        const homeY = at.top - box.top + size / 2;
        return {
          el, homeX, homeY, x: homeX, y: homeY,
          vx: 0, vy: 0, r: 0, vr: 0, mode: "home", rest: 0,
        };
      });
      floor = blocks[0].homeY + size / 2;
      job = null;
      trolley = hand.x = W - size;
      hand.y = H * 0.3;
    };

    const collide = (a: Block, b: Block) => {
      if (a.mode === "arm" || b.mode === "arm") return;
      if (a.mode === "home" && b.mode === "home") return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const ox = size - Math.abs(dx);
      const oy = size - Math.abs(dy);
      if (ox <= 0 || oy <= 0) return;
      for (const [s, t] of [[a, b], [b, a]])
        if (s.mode === "home" && Math.hypot(t.vx, t.vy) > 160) {
          s.mode = "free";
          s.rest = 0;
          s.vx = t.vx * 0.7;
          s.vy = -Math.abs(t.vx) * 0.35 - 80;
          s.vr = t.vx * 0.006;
        }
      const moveA = a.mode === "free";
      const moveB = b.mode === "free";
      if (!moveA && !moveB) return;
      const share = moveA && moveB ? 0.5 : 1;
      if (ox < oy) {
        const s = Math.sign(dx) || 1;
        if (moveA) a.x -= s * ox * share;
        if (moveB) b.x += s * ox * share;
        const swap = a.vx;
        if (moveA) a.vx = b.vx * 0.6;
        if (moveB) b.vx = swap * 0.6;
      } else {
        const [top, low] = dy > 0 ? [a, b] : [b, a];
        if (top.mode === "free") {
          top.y -= oy;
          if (top.vy > 0) top.vy *= -0.2;
          top.vx *= 0.95;
        } else if (low.mode === "free") low.vy = Math.max(low.vy, 0);
      }
    };

    const fly = (b: Block, dt: number) => {
      b.vy += gravity * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r += b.vr * dt;
      const half =
        ((Math.abs(Math.sin(b.r)) + Math.abs(Math.cos(b.r))) * size) / 2;
      if (b.x < half || b.x > W - half) {
        b.x = Math.min(W - half, Math.max(half, b.x));
        b.vx *= -0.55;
      }
      if (b.y < half) {
        b.y = half;
        b.vy = Math.abs(b.vy) * 0.4;
      }
      if (b.y > floor - half) {
        b.y = floor - half;
        b.vy = b.vy > 90 ? -b.vy * 0.38 : 0;
        b.vx *= Math.pow(0.02, dt);
        b.vr += (Math.round(b.r / QUARTER) * QUARTER - b.r) * 170 * dt;
        b.vr *= Math.pow(0.0004, dt);
      }
      const calm = Math.hypot(b.vx, b.vy) < 60 && Math.abs(b.vr) < 0.6;
      b.rest = calm ? b.rest + dt : 0;
    };

    const runArm = (dt: number) => {
      if (job && job.b.mode !== (job.phase === "reach" ? "free" : "arm"))
        job = null;
      if (!job) {
        const next = blocks
          .filter((b) => b.mode === "free" && b.rest > 0.45)
          .sort((a, b) => Math.abs(a.x - hand.x) - Math.abs(b.x - hand.x))[0];
        if (next) job = { b: next, phase: "reach" };
      }
      let tx = W - size;
      let ty = H * 0.3;
      if (job) {
        const { b, phase } = job;
        if (phase === "reach") [tx, ty] = [b.x, b.y - size / 2];
        if (phase === "lift") [tx, ty] = [hand.x, floor - size * 2.35];
        if (phase === "carry") [tx, ty] = [b.homeX, floor - size * 2.35];
        if (phase === "place") [tx, ty] = [b.homeX, b.homeY - size / 2];
        ty = Math.max(24, ty);
      }
      const dx = tx - hand.x;
      const dy = ty - hand.y;
      const d = Math.hypot(dx, dy);
      const go = Math.min(d, Math.min(1500, d * 9 + 60) * dt);
      if (d > 0.01) {
        hand.x += (dx / d) * go;
        hand.y += (dy / d) * go;
      }
      trolley += (hand.x - trolley) * Math.min(1, dt * 7);
      if (!job) return;
      const { b, phase } = job;
      if (phase !== "reach") {
        const k = Math.min(1, dt * 14);
        b.x += (hand.x - b.x) * k;
        b.y += (hand.y + size / 2 - b.y) * k;
        b.r += -b.r * Math.min(1, dt * 8);
      }
      if (d > 4) return;
      if (phase === "reach") {
        b.mode = "arm";
        b.r = Math.atan2(Math.sin(b.r), Math.cos(b.r));
        job.phase = "lift";
      } else if (phase === "lift") job.phase = "carry";
      else if (phase === "carry") job.phase = "place";
      else {
        Object.assign(b, {
          x: b.homeX, y: b.homeY, r: 0, vx: 0, vy: 0, vr: 0, mode: "home",
        });
        job = null;
        setTidied((n) => n + 1);
      }
    };

    const draw = () => {
      for (const b of blocks)
        b.el.style.transform = `translate(${b.x - b.homeX}px,${b.y - b.homeY}px) rotate(${b.r}rad)`;
      const link = H * 0.56;
      const top = { x: trolley, y: 8 };
      const dx = hand.x - top.x;
      const dy = hand.y - top.y;
      const d = Math.min(Math.hypot(dx, dy), link * 1.98) || 1;
      const out = Math.sqrt(link * link - (d / 2) ** 2) * (trolley > W / 2 ? -1 : 1);
      const elbow = {
        x: top.x + dx / 2 + (dy / d) * out,
        y: top.y + dy / 2 - (dx / d) * out,
      };
      const line = (el: Element, a: typeof top, b: typeof top) => {
        el.setAttribute("x1", String(a.x));
        el.setAttribute("y1", String(a.y));
        el.setAttribute("x2", String(b.x));
        el.setAttribute("y2", String(b.y));
      };
      line(parts.upper, top, elbow);
      line(parts.lower, elbow, hand);
      parts.trolley.setAttribute("transform", `translate(${top.x} ${top.y})`);
      parts.elbow.setAttribute("transform", `translate(${elbow.x} ${elbow.y})`);
      const grip = job && job.phase !== "reach" ? 0.86 : 1;
      parts.claw.setAttribute(
        "transform",
        `translate(${hand.x} ${hand.y}) scale(${(size / 100) * grip} ${size / 100})`
      );
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      for (const b of blocks) if (b.mode === "free") fly(b, dt);
      for (let i = 0; i < blocks.length; i++)
        for (let j = i + 1; j < blocks.length; j++) collide(blocks[i], blocks[j]);
      runArm(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const kick = (b: Block, vx: number, vy: number) => {
      if (b.mode === "held") return;
      Object.assign(b, { mode: "free", rest: 0, vx, vy, vr: vx * 0.012 });
    };

    sim.current = {
      setGravity: (g) => {
        gravity = g;
      },
      mess: () =>
        blocks.forEach((b) =>
          kick(b, (Math.random() - 0.5) * 1500, -500 - Math.random() * 600)
        ),
      grab: (i, e) => {
        const b = blocks[i];
        const box = root.getBoundingClientRect();
        const el = b.el;
        const off = { x: e.clientX - box.left - b.x, y: e.clientY - box.top - b.y };
        let moved = false;
        let at = e.timeStamp;
        const from = { x: e.clientX, y: e.clientY };
        el.setPointerCapture(e.pointerId);
        Object.assign(b, { mode: "held", vx: 0, vy: 0, vr: 0, rest: 0 });
        const move = (ev: PointerEvent) => {
          if (Math.hypot(ev.clientX - from.x, ev.clientY - from.y) > 6) moved = true;
          const r = root.getBoundingClientRect();
          const x = Math.min(W - size / 2, Math.max(size / 2, ev.clientX - r.left - off.x));
          const y = Math.min(floor - size / 2, Math.max(size / 2, ev.clientY - r.top - off.y));
          const dt = Math.max(0.008, (ev.timeStamp - at) / 1000);
          at = ev.timeStamp;
          b.vx = b.vx * 0.5 + ((x - b.x) / dt) * 0.5;
          b.vy = b.vy * 0.5 + ((y - b.y) / dt) * 0.5;
          b.x = x;
          b.y = y;
        };
        const drop = (ev: PointerEvent) => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", drop);
          el.removeEventListener("pointercancel", drop);
          b.mode = "free";
          if (!moved) kick(b, (Math.random() - 0.5) * 700, -850);
          else if (ev.timeStamp - at > 80) kick(b, 0, 0);
          else
            kick(
              b,
              Math.max(-1800, Math.min(1800, b.vx)),
              Math.max(-1600, Math.min(1600, b.vy))
            );
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", drop);
        el.addEventListener("pointercancel", drop);
      },
    };

    measure();
    draw();
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(root);
    // Knock one over on arrival so the arm shows what it does.
    const hello = setTimeout(() => kick(blocks[5], 420, -760), 900);

    return () => {
      clearTimeout(hello);
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-1 flex-col">
      <div
        ref={stage}
        aria-hidden="true"
        className="relative mt-6 min-h-[max(12rem,calc(min(12.2vw,11rem,17svh)*2.4))] flex-1 select-none overflow-hidden"
      >
        <svg
          ref={arm}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-0 transition-opacity duration-500"
        >
          <line x1="0" x2="100%" y1="4" y2="4" stroke="#000" strokeWidth="6" />
          <line data-part="upper" stroke="#000" strokeWidth="20" strokeLinecap="round" />
          <line data-part="lower" stroke="#000" strokeWidth="14" strokeLinecap="round" />
          <g data-part="trolley">
            <rect x="-26" y="-8" width="52" height="22" rx="6" fill="#000" />
            <circle cy="4" r="5" fill="#fff" />
          </g>
          <circle data-part="elbow" r="12" fill="#fff" stroke="#000" strokeWidth="7" />
          <g data-part="claw" fill="none" stroke="#000" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
            <path d="M-56 34V0H56V34" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-[min(1.4%,1rem)]">
          {LETTERS.map(([letter, colour], i) => (
            <span
              key={i}
              data-block
              onPointerDown={(e) => sim.current?.grab(i, e)}
              className={`${colour} grid aspect-square w-[min(12.2vw,11rem,17svh)] cursor-grab touch-none place-items-center rounded-[18%] text-[calc(min(12.2vw,11rem,17svh)*0.78)] font-extrabold leading-none text-black active:cursor-grabbing`}
            >
              <span className="-mt-[0.14em]">{letter}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="bg-black pb-20 pt-5 text-white sm:pb-5">
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-3 motion-reduce:hidden sm:justify-center">
        <button type="button" onClick={() => sim.current?.mess()} className="chip">
          Make a mess
        </button>
        {unlocked && (
          <button
            type="button"
            aria-pressed={floaty}
            onClick={() => {
              sim.current?.setGravity(floaty ? GRAVITY : 260);
              setFloaty(!floaty);
            }}
            className="chip"
          >
            Moon gravity
          </button>
        )}
        <p className="text-neutral-300">
          {tidied < 2
            ? "Throw a block. The arm tidies up, which is more or less my job."
            : `${tidied} blocks tidied, and it never complains.`}
        </p>
      </div>
      </div>
    </div>
  );
}
