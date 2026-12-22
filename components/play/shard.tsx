"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { collect, justFinished, useShards } from "@/lib/shards";

const COLOURS = ["#b9f24a", "#ffce4a", "#c084fc", "#ff7b5c", "#6cc8ff"];
const PAGES = [
  { id: "home", href: "/", label: "Home" },
  { id: "projects", href: "/project", label: "Projects" },
  { id: "about", href: "/about", label: "About" },
  { id: "contact", href: "/contact", label: "Contact" },
];

/** A collectable triangle. */
export function Shard({ id, className = "" }: { id: string; className?: string }) {
  const got = useShards().includes(id);
  return (
    <button
      type="button"
      disabled={got}
      onClick={() => collect(id)}
      aria-label={got ? "Triangle collected" : "Collect this triangle"}
      className={`grid size-14 cursor-pointer place-items-center transition duration-500 disabled:pointer-events-none disabled:scale-[2.5] disabled:opacity-0 ${className}`}
    >
      <svg viewBox="0 0 40 40" className="shard size-9">
        <path d="M20 4 36 33H4Z" fill="#fff" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** Progress badge, bottom right on every page. */
export function ShardTracker() {
  const found = useShards();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const done = found.length === PAGES.length;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div className="absolute bottom-full right-0 mb-3 w-72 rounded-2xl bg-white p-5 text-black">
          <p className="font-bold">
            {done ? "You found all four!" : "There's a triangle hidden on every page"}
          </p>
          <p className="mt-1 text-sm text-neutral-700">
            {done
              ? "You've unlocked moon gravity for the blocks on the homepage."
              : "Find all four to unlock something on the homepage."}
          </p>
          <ul className="mt-3 space-y-1">
            {PAGES.map((p) => (
              <li key={p.id} className="flex items-center gap-2">
                <Triangle on={found.includes(p.id)} />
                {path === p.href ? (
                  <span>{p.label} (you&apos;re here)</span>
                ) : (
                  <Link href={p.href} onClick={() => setOpen(false)} className="underline underline-offset-4">
                    {p.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-label={`Triangles found: ${found.length} of 4`}
        onClick={() => setOpen(!open)}
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/85 px-4 py-2.5 transition-colors hover:border-white"
      >
        {PAGES.map((p) => (
          <Triangle key={p.id} on={found.includes(p.id)} />
        ))}
      </button>
      {done && justFinished() && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden">
          {Array.from({ length: 48 }, (_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: `${(i * 37) % 100}%`,
                background: COLOURS[i % 5],
                animationDelay: `${(i % 12) * 0.09}s`,
                animationDuration: `${2 + (i % 7) * 0.25}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Triangle({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
      <path d="M8 2 14.500 13.500H1.500Z" fill={on ? "#a855f7" : "none"} stroke={on ? "#a855f7" : "#8a8a8a"} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
