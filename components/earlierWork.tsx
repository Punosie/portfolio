import type { ReactNode } from "react";
import { earlier } from "@/lib/projects";

const S = { stroke: "#000", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

/** One small drawing per project. They move while hovered or focused. */
const art: Record<string, { colour: string; draw: ReactNode }> = {
  TradeSim: {
    colour: "bg-coral",
    draw: [70, 110, 55, 90, 130, 75].map((w, i) => (
      <g key={i}>
        <rect className="grow-x" style={{ animationDelay: `${i * -0.35}s`, transformOrigin: "155px 0" }} x={155 - w} y={12 + i * 23} width={w} height="16" rx="4" fill="#000" />
        <rect className="grow-x" style={{ animationDelay: `${i * -0.5}s`, transformOrigin: "165px 0" }} x="165" y={12 + i * 23} width={200 - w} height="16" rx="4" fill="#fff" />
      </g>
    )),
  },
  "D2C AI Employee": {
    colour: "bg-sky",
    draw: (
      <>
        <rect x="30" y="16" width="170" height="62" rx="16" fill="#000" />
        <path d="M54 38h118M54 56h72" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <path className="dash" d="M200 48c50 0 10 72 62 72" {...S} strokeDasharray="10 12" />
        <rect x="150" y="88" width="140" height="56" rx="8" fill="#fff" {...{ stroke: "#000", strokeWidth: 5 }} />
        <path d="M150 116h140M196 88v56M244 88v56" {...S} strokeWidth={3} />
        <rect x="246" y="118" width="42" height="24" fill="#ff7b5c" />
      </>
    ),
  },
  "facebook-graph-mcp": {
    colour: "bg-violet",
    draw: (
      <>
        <path d="M70 80 160 34M70 80l90 46M160 34l92 46M160 126l92-46M160 34v92" {...S} />
        {[[70, 80], [160, 34], [160, 126], [252, 80]].map(([x, y], i) => (
          <circle key={i} className="pulse" style={{ animationDelay: `${i * -0.4}s`, transformOrigin: `${x}px ${y}px` }} cx={x} cy={y} r="20" fill={i % 3 ? "#fff" : "#000"} stroke="#000" strokeWidth="5" />
        ))}
      </>
    ),
  },
  DhanMantri: {
    colour: "bg-lime",
    draw: [[90, 40], [70, 46], [84, 30], [50, 52], [58, 34], [30, 50], [22, 38]].map(([y, h], i) => (
      <g key={i} className="bob" style={{ animationDelay: `${i * -0.3}s` }}>
        <path d={`M${46 + i * 38} ${y - 14}v${h + 28}`} {...S} strokeWidth={4} />
        <rect x={34 + i * 38} y={y} width="24" height={h} rx="4" fill={i % 3 === 1 ? "#fff" : "#000"} stroke="#000" strokeWidth="4" />
      </g>
    )),
  },
  Streamify: {
    colour: "bg-sun",
    draw: [50, 90, 130, 70, 110, 140, 80, 120, 60].map((h, i) => (
      <rect key={i} className="grow-y" style={{ animationDelay: `${i * -0.22}s`, transformOrigin: "0 150px" }} x={34 + i * 29} y={150 - h} width="19" height={h} rx="9" fill={i % 4 === 2 ? "#fff" : "#000"} />
    )),
  },
  WeightMate: {
    colour: "bg-white",
    draw: (
      <>
        <path d="M70 140a90 90 0 0 1 180 0Z" fill="#ff7b5c" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
        <path d="M92 116l12 7M116 82l10 11M160 68v15M204 82l-10 11M228 116l-12 7" {...S} />
        <path className="needle" style={{ transformOrigin: "160px 136px" }} d="M160 136V88" {...S} strokeWidth={8} />
        <circle cx="160" cy="136" r="10" fill="#000" />
      </>
    ),
  },
};

export default function EarlierWork() {
  return (
    <ul className="bright grid sm:grid-cols-2 lg:grid-cols-3">
      {earlier.map((p) => {
        const [main, code] = p.links;
        return (
          <li key={p.title} className={`${art[p.title].colour} tile relative p-6 pb-10 sm:p-10`}>
              <svg viewBox="0 0 320 160" className="mx-auto w-full max-w-md" aria-hidden="true">{art[p.title].draw}</svg>
            <h3 className="mt-8 text-3xl font-extrabold tracking-tight sm:text-4xl">
              <a href={main.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{p.title}</a>
            </h3>
            <p className="mt-2 max-w-prose text-lg leading-relaxed">{p.description}</p>
            {code && (
              <a href={code.href} target="_blank" rel="noopener noreferrer" aria-label={`Code, ${p.title}`} className="link relative z-10 mt-2 inline-block py-1.5">Code</a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
