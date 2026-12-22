"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const COLOURS: Record<string, string> = { "/": "#c084fc", "/project": "#ff7b5c", "/about": "#6cc8ff", "/contact": "#ffce4a" };

/** A slanted ink wipe when moving between pages. */
export default function Wipe() {
  const path = usePathname();
  const from = useRef<string | null>(null);
  const el = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const moved = from.current !== null && from.current !== path;
    from.current = path;
    if (!moved || !el.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.current.style.backgroundColor = COLOURS[path] ?? "#fff";
    el.current.animate(
      [{ transform: "translateX(-12%)", visibility: "visible" }, { transform: "translateX(112%)", visibility: "visible" }],
      { duration: 380, easing: "cubic-bezier(.6,0,.8,.4)" }
    );
  }, [path]);

  return <div ref={el} aria-hidden="true" className="wipe pointer-events-none invisible fixed inset-y-0 left-0 z-[45] w-[125vw]" />;
}
