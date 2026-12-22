"use client";

import { useState } from "react";

const PLOTS = [-1.1, 0.4, 1.2, -0.5];
const VARIETIES = ["Variety A", "Variety B", "Variety C"];

/** A real one-way ANOVA on three groups of four plots. */
export function AnovaDemo() {
  const [means, setMeans] = useState([42, 48, 55]);
  const [noise, setNoise] = useState(4);

  const grand = means.reduce((a, b) => a + b) / 3;
  const between = (4 * means.reduce((s, m) => s + (m - grand) ** 2, 0)) / 2;
  const within = (3 * PLOTS.reduce((s, r) => s + (r * noise) ** 2, 0)) / 9;
  const f = between / within;
  // Exact for 2 and 9 degrees of freedom.
  const p = (1 + (2 * f) / 9) ** -4.5;
  const real = p < 0.05;
  const y = (v: number) => 190 - (v - 20) * 2.75;

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div aria-live="polite">
        <p className="text-3xl font-extrabold leading-none tracking-tight sm:text-5xl">
          {real ? "A real difference" : "Could be luck"}
        </p>
        <p className="mt-2 text-lg tabular-nums">
          F = {f.toFixed(2)}, p {p < 0.0001 ? "< 0.0001" : `= ${p.toFixed(4)}`}
        </p>
      </div>
      <svg viewBox="0 0 480 200" className="w-full" aria-hidden="true">
        <path d="M0 196H480" stroke="#000" strokeWidth="4" />
        {means.map((m, g) => (
          <g key={g} className="transition-all">
            <path d={`M${40 + g * 160} ${y(m)}h80`} stroke="#000" strokeWidth="5" strokeLinecap="round" />
            {PLOTS.map((r, i) => (
              <circle key={i} cx={50 + g * 160 + i * 20} cy={y(m + r * noise)} r="8" fill={real ? "#000" : "#fff"} stroke="#000" strokeWidth="3" />
            ))}
          </g>
        ))}
      </svg>
      <div className="grid grid-cols-3 gap-4 text-sm font-semibold">
        {means.map((m, g) => (
          <label key={g}>
            {VARIETIES[g]}
            <input
              type="range" min={28} max={78} value={m}
              onChange={(e) => setMeans(means.map((v, i) => (i === g ? +e.target.value : v)))}
              className="slider"
            />
          </label>
        ))}
        <label className="col-span-3">
          How uneven the field is
          <input type="range" min={1} max={9} step={0.5} value={noise} onChange={(e) => setNoise(+e.target.value)} className="slider" />
        </label>
      </div>
    </div>
  );
}

const ITEMS = ["Croissant", "Samosa", "Muffin"];
const BRANCHES = ["Indiranagar", "Koramangala", "Whitefield"];

/** One sheet in, one purchase order per branch out. */
export function OrderDemo() {
  const [qty, setQty] = useState([
    [12, 0, 6],
    [8, 20, 0],
    [0, 10, 0],
  ]);
  const [sent, setSent] = useState(false);
  const change = (i: number, b: number, by: number) => {
    setSent(false);
    setQty(qty.map((row, r) => row.map((n, c) => (r === i && c === b ? Math.max(0, n + by) : n))));
  };
  const orders = BRANCHES.map((_, b) => qty.reduce((s, row) => s + row[b], 0));
  const count = orders.filter(Boolean).length;

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <table className="w-full table-fixed border-collapse text-left">
        <thead className="text-xs font-semibold sm:text-sm">
          <tr>
            <th className="w-[24%] pb-2"><span className="sr-only">Item</span></th>
            {BRANCHES.map((b) => <th key={b} className="truncate pb-2 text-center">{b}</th>)}
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((item, i) => (
            <tr key={item} className="border-t-2 border-black/80">
              <th className="py-2 text-xs font-bold sm:text-base">{item}</th>
              {BRANCHES.map((branch, b) => (
                <td key={branch} className="py-2">
                  <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                    <button type="button" aria-label={`Fewer ${item} for ${branch}`} onClick={() => change(i, b, -2)} className="step">−</button>
                    <span className="w-6 text-center text-sm font-bold tabular-nums sm:w-8 sm:text-lg">{qty[i][b]}</span>
                    <button type="button" aria-label={`More ${item} for ${branch}`} onClick={() => change(i, b, 2)} className="step">+</button>
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {BRANCHES.map((b, i) => (
          <li
            key={b}
            className={`rounded-lg bg-white p-2.5 transition duration-300 sm:p-4 ${orders[i] ? "" : "opacity-40"} ${sent && orders[i] ? "-translate-y-2 -rotate-2" : ""}`}
            style={{ transitionDelay: sent ? `${i * 120}ms` : "0ms" }}
          >
            <p className="truncate text-xs font-semibold sm:text-sm">{b}</p>
            <p className="mt-1 text-2xl font-extrabold tabular-nums sm:text-4xl">{orders[i]}</p>
            <p className="text-xs sm:text-sm">{sent && orders[i] ? "PO and invoice ready" : "items"}</p>
          </li>
        ))}
      </ul>
      <button type="button" disabled={!count} onClick={() => setSent(true)} className="chip self-start !bg-black !text-white disabled:opacity-50" aria-live="polite">
        {sent ? `${count} separate orders sent` : "Place one order"}
      </button>
    </div>
  );
}
