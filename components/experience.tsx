"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type PanelProps = { colour: string; title: string; text: string; half?: "left" | "right"; children: ReactNode };

/** A full-width block of colour, or half of one. */
function Panel({ colour, title, text, half, children }: PanelProps) {
  const words = (
    <>
      <h3 className="text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-5xl">{title}</h3>
      <p className="mt-4 max-w-prose text-lg leading-relaxed">{text}</p>
    </>
  );
  if (half)
    return (
      <section className={`${colour} bright flex min-w-0 flex-col py-14 sm:py-20 ${half === "left" ? "gutter-l pr-5 sm:pr-14" : "gutter-r pl-5 sm:pl-14"}`}>
        {words}
        <div className="mt-auto pt-10">{children}</div>
      </section>
    );
  return (
    <section className={`${colour} bright`}>
      <div className="shell grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">{words}</div>
        <div className="min-w-0 lg:col-span-7">{children}</div>
      </div>
    </section>
  );
}

const FACTS = ["Manufacturing", "New business", "Women-led", "Exports"];

function Schemes() {
  const [have, setHave] = useState(1);
  const dots = Array.from({ length: 72 }, (_, i) => ((i * 7 + (i >> 2)) % 15) + 1);
  const open = dots.filter((need) => (need & ~have) === 0).length;
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {FACTS.map((fact, i) => (
          <button key={fact} type="button" aria-pressed={!!(have & (1 << i))} onClick={() => setHave(have ^ (1 << i))} className="cursor-pointer rounded-full border-2 border-black px-4 py-1.5 font-semibold transition-colors aria-pressed:bg-black aria-pressed:text-white">
            {fact}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-12 gap-2 sm:grid-cols-[repeat(18,minmax(0,1fr))]" aria-hidden="true">
        {dots.map((need, i) => {
          const on = (need & ~have) === 0;
          return <span key={i} className={`aspect-square rounded-full border-2 border-black transition duration-300 ${on ? "scale-110 bg-black" : "scale-75 opacity-40"}`} style={{ transitionDelay: `${(i % 18) * 14}ms` }} />;
        })}
      </div>
      <p className="mt-4 text-sm font-semibold" aria-live="polite">{open} of 72 made-up schemes fit this business</p>
    </>
  );
}

const STAGES = ["Problem", "Features", "Timeline", "Plan", "Proof of concept"];

function Savi() {
  const [at, setAt] = useState(2);
  const show = (n: number) => `transition duration-500 ${at >= n ? "opacity-100" : "translate-y-3 opacity-0"}`;
  return (
    <>
      <svg viewBox="0 0 320 170" className="w-full" aria-hidden="true">
        <text x="160" y="112" textAnchor="middle" fontSize="90" fontWeight="800" className={`transition duration-500 ${at ? "opacity-0" : ""}`}>?</text>
        <rect x="20" y="8" width="280" height="154" rx="18" fill={at >= 4 ? "#fff" : "none"} stroke="#000" strokeWidth="4" strokeDasharray={at >= 4 ? "0" : "9 9"} className={show(1)} />
        <g className={show(2)}><rect x="38" y="26" width="118" height="28" rx="14" fill="#000" /></g>
        <g className={show(3)}><rect x="146" y="66" width="136" height="38" rx="14" fill="none" stroke="#000" strokeWidth="4" /></g>
        <g className={show(4)}>
          <rect x="38" y="114" width="110" height="34" rx="14" fill="#000" />
          <text x="93" y="138" textAnchor="middle" fontSize="20" fontWeight="800" fill="#c084fc">SaVi</text>
          <path d="M164 85h100" stroke="#000" strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>
      <label className="mt-4 block font-bold">
        <span aria-live="polite">{STAGES[at]}</span>
        <input type="range" min={0} max={4} value={at} aria-valuetext={STAGES[at]} onChange={(e) => setAt(+e.target.value)} className="slider" />
      </label>
    </>
  );
}

const STEPS = ["Fetch the data", "Fill in the filing", "Check it", "Ready to review"];

function Compliance() {
  const [done, setDone] = useState(-1);
  useEffect(() => {
    if (done < 0 || done >= STEPS.length) return;
    const t = setTimeout(() => setDone(done + 1), 650);
    return () => clearTimeout(t);
  }, [done]);
  const running = done >= 0 && done < STEPS.length;
  return (
    <>
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-3 text-lg font-semibold">
            <svg viewBox="0 0 28 28" className="size-7 shrink-0" aria-hidden="true">
              <circle cx="14" cy="14" r="12" fill={done > i ? "#000" : "none"} stroke="#000" strokeWidth="3" strokeDasharray={done === i ? "10 6" : "0"} className={done === i ? "origin-center animate-spin" : ""} />
              {done > i && <path d="m8.500 14.500 4 4 7-8" fill="none" stroke="#ffce4a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
            {s}
          </li>
        ))}
      </ol>
      <button type="button" disabled={running} onClick={() => setDone(0)} className="chip mt-6 !bg-black !text-white disabled:opacity-60">
        {running ? "Working on it" : done < 0 ? "Run the agent" : "Run it again"}
      </button>
    </>
  );
}

const TANGLE = [
  [[10, 20], [260, 150], [-30, 160], [310, 75]],
  [[10, 50], [120, -60], [230, 220], [310, 20]],
  [[10, 80], [300, 0], [40, 10], [310, 140]],
  [[10, 110], [90, 220], [250, -70], [310, 48]],
  [[10, 140], [260, 60], [60, -30], [310, 110]],
];

function Workflows() {
  const [tidy, setTidy] = useState(false);
  const [t, setT] = useState(0);
  const now = useRef(0);
  useEffect(() => {
    let frame = 0;
    const goal = tidy ? 1 : 0;
    const run = () => {
      now.current += (goal - now.current) * 0.14;
      if (Math.abs(goal - now.current) < 0.002) now.current = goal;
      setT(now.current);
      if (now.current !== goal) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [tidy]);
  return (
    <>
      <svg viewBox="0 0 320 160" className="w-full" aria-hidden="true">
        {TANGLE.map((pts, i) => {
          const y = 20 + i * 30;
          const straight = [[10, y], [110, y], [210, y], [310, y]];
          const p = pts.map(([a, b], k) => `${(a + (straight[k][0] - a) * t).toFixed(1)} ${(b + (straight[k][1] - b) * t).toFixed(1)}`);
          return <path key={i} d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} fill="none" stroke={i % 2 ? "#fff" : "#000"} strokeWidth="8" strokeLinecap="round" />;
        })}
      </svg>
      <button type="button" aria-pressed={tidy} onClick={() => setTidy(!tidy)} className="chip mt-6 !bg-black !text-white">
        {tidy ? "Back to manual" : "Automate it"}
      </button>
    </>
  );
}

function Race() {
  const [go, setGo] = useState(0);
  return (
    <>
      <div className="space-y-4">
        {[["Before", 3.9], ["After", 3]].map(([name, time]) => (
          <div key={name}>
            <p className="font-bold">{name}</p>
            <div className="mt-1 h-10 rounded-full border-4 border-black">
              <div key={go} className={`h-full rounded-full bg-black ${go ? "race" : "w-0"}`} style={{ animationDuration: `${time}s` }} />
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setGo(go + 1)} className="chip mt-6 !bg-black !text-white">{go ? "Race again" : "Start the race"}</button>
    </>
  );
}

const BALLS = [[238, 92], [96, 60], [205, 40], [60, 118], [160, 26]];

function DriveArm() {
  const [joints, setJoints] = useState([-35, 40, 30]);
  const [hits, setHits] = useState(0);
  const reach = (angles: number[]) => {
    let x = 160, y = 190, a = 0;
    return [[x, y], ...angles.map((deg, i) => {
      a += (deg - (i ? 0 : 90)) * (Math.PI / 180);
      const len = [78, 62, 34][i];
      return [(x += Math.cos(a) * len), (y += Math.sin(a) * len)];
    })];
  };
  const pts = reach(joints);
  const ball = BALLS[hits % BALLS.length];
  const turn = (i: number, v: number) => {
    const next = joints.map((j, k) => (k === i ? v : j));
    setJoints(next);
    const tip = reach(next)[3];
    if (Math.hypot(tip[0] - ball[0], tip[1] - ball[1]) < 17) setHits(hits + 1);
  };
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[3fr_2fr]">
      <svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
        <path d="M100 196h120" stroke="#000" strokeWidth="8" strokeLinecap="round" />
        <circle cx={ball[0]} cy={ball[1]} r="13" fill="#ff7b5c" stroke="#000" strokeWidth="4" className="transition-all duration-300" />
        <polyline points={pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")} fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="5" fill="#fff" />)}
      </svg>
      <div className="space-y-2 font-semibold">
        {["Shoulder", "Elbow", "Wrist"].map((name, i) => (
          <label key={name} className="block">
            {name}
            <input type="range" min={i ? -150 : -85} max={i ? 150 : 85} value={joints[i]} onChange={(e) => turn(i, +e.target.value)} className="slider" />
          </label>
        ))}
        <p aria-live="polite" className="pt-1">{hits ? `Balls touched: ${hits}` : "Touch the ball with the tip of the arm"}</p>
      </div>
    </div>
  );
}

function Job({ company, role, dates, note }: { company: string; role: string; dates: string; note: string }) {
  return (
    <header className="shell grid items-end gap-x-16 gap-y-6 py-16 sm:py-24 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="text-6xl font-extrabold leading-[0.95] tracking-[-0.055em] text-white sm:text-8xl">{company}</h2>
        <p className="mt-5 text-xl text-white sm:text-2xl">{role}</p>
        <p className="mt-1 text-lg text-neutral-300">{dates}</p>
      </div>
      <p className="text-lg leading-relaxed text-neutral-200 lg:col-span-5">{note}</p>
    </header>
  );
}

export default function Experience() {
  return (
    <>
      <Job company="Bullit Fintech" role="Software Development Engineer, Bengaluru" dates="Aug 2025 to now" note="Here's what I work on. I also manage mobile-app delivery, finalise website and app design with the design team, and speak for the tech team inside and outside the company." />
        <Panel colour="bg-lime" title="Finding the right government scheme" text="A RAG-based recommender that matches a business to the schemes it qualifies for, with an MCP server so AI agents can use it. Describe a business and watch.">
          <Schemes />
        </Panel>
        <div className="grid lg:grid-cols-2">
        <Panel half="left" colour="bg-violet" title="SaVi, the company's AI assistant" text="I drive it from the first problem statement to a working proof of concept. Drag to build one.">
          <Savi />
        </Panel>
        <Panel half="right" colour="bg-sun" title="Agents that do compliance filing" text="Data retrieval, tools and many small steps, handled in order.">
          <Compliance />
        </Panel>
        </div>
        <Panel colour="bg-coral" title="5+ workflows, off three teams' plates" text="Recurring manual work for tech, sales and marketing that now runs by itself.">
          <Workflows />
        </Panel>
      <Job company="Orangewood Labs" role="SDE Intern, Noida" dates="May to Nov 2024" note="Before fintech I worked with robots. I also containerised the software stack, which cut setup effort by 50% on Linux and Windows." />
        <Panel colour="bg-white" title="Working with 6‑DOF robotic arms" text="I turned ideas into things the robots could actually do. This one has three joints, so it's easier.">
          <DriveArm />
        </Panel>
        <Panel colour="bg-sky" title="Model training, 30% faster" text="I automated the internal training workflows, so every iteration came round sooner.">
          <Race />
        </Panel>
    </>
  );
}
