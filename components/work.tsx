"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { featured } from "@/lib/projects";
import { AnovaDemo, OrderDemo } from "@/components/play/projectDemos";

const demos: Record<string, { colour: string; hint: string; demo: ReactNode }> = {
  "SK Stat": {
    colour: "bg-lime",
    hint: "Move the sliders. Is one variety really better, or was it luck?",
    demo: <AnovaDemo />,
  },
  Kneadly: {
    colour: "bg-sun",
    hint: "Order for three branches at once, then place the order.",
    demo: <OrderDemo />,
  },
};

export function FeaturedWork({ start = "play" }: { start?: "play" | "real" }) {
  return (
    <div>
      {featured.map((p, i) => (
        <Project key={p.title} p={p} start={start} flip={i % 2 === 1} priority={start === "real" && i === 0} />
      ))}
    </div>
  );
}

function Project({
  p, start, priority, flip,
}: {
  p: (typeof featured)[number]; start: "play" | "real"; priority: boolean; flip: boolean;
}) {
  const [view, setView] = useState(start);
  const { colour, hint, demo } = demos[p.title];
  const [main, ...rest] = p.links;

  return (
    <article className={`${colour} bright`}>
    <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-5 lg:self-center ${flip ? "" : "lg:order-2"}`}>
        <h2 className="text-6xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-8xl">{p.title}</h2>
        <p className="mt-3 text-2xl font-semibold leading-snug">{p.tagline}</p>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={main.href} target="_blank" rel="noopener noreferrer" className="button">{main.label}</a>
          {rest.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}, ${p.title}`} className="link py-1.5">{l.label}</a>
          ))}
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7">
        <div className="sm:h-[30rem]">
          {view === "play" ? (
            demo
          ) : (
            <div className="flex h-full items-center">
              <Image src={p.image} alt={p.alt} width={1920} height={1200} priority={priority} sizes="(min-width: 1152px) 760px, 100vw" className="h-auto w-full rounded-xl border-4 border-black" />
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div role="group" aria-label={`${p.title} preview`} className="flex rounded-full border-2 border-black p-1">
            {(["play", "real"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors aria-pressed:bg-black aria-pressed:text-white">
                {v === "play" ? "Try the idea" : "See the app"}
              </button>
            ))}
          </div>
          {view === "play" && <p className="font-medium">{hint}</p>}
        </div>
      </div>
    </div>
    </article>
  );
}
