"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const LINK_DISTANCE = 150;
const CURSOR_DISTANCE = 210;

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
};

/**
 * The site's drifting triangles. Nearby ones link up, and they also link to
 * the cursor. Dims as you scroll so it never competes with the text.
 */
export default function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null);
  const isHome = usePathname() === "/";

  // Bright behind the homepage wordmark, faint behind anything you read.
  useEffect(() => {
    const dim = () => {
      if (!ref.current) return;
      const top = !isHome ? 0.35 : window.innerWidth < 640 ? 0.6 : 0.85;
      const seen = Math.min(1, window.scrollY / (window.innerHeight * 0.6));
      ref.current.style.opacity = String(top - seen * (top - 0.22));
    };
    dim();
    window.addEventListener("scroll", dim, { passive: true });
    return () => window.removeEventListener("scroll", dim);
  }, [isHome]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let cursor: { x: number; y: number } | null = null;

    const line = (
      a: { x: number; y: number },
      b: { x: number; y: number },
      reach: number,
      rgb: string
    ) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > reach) return;
      ctx.strokeStyle = `rgba(${rgb},${(1 - d / reach) * 0.5})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((n, i) => {
        for (let j = i + 1; j < nodes.length; j++)
          line(n, nodes[j], LINK_DISTANCE, "255,255,255");
        if (cursor) line(n, cursor, CURSOR_DISTANCE, "192,132,252");
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const t = n.angle + (k * Math.PI * 2) / 3;
          ctx.lineTo(n.x + Math.cos(t) * n.size, n.y + Math.sin(t) * n.size);
        }
        ctx.fill();
      });
    };

    const step = () => {
      for (const n of nodes) {
        n.x = (n.x + n.vx + width) % width;
        n.y = (n.y + n.vy + height) % height;
        n.angle += 0.002;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches || document.hidden) draw();
      else frame = requestAnimationFrame(step);
    };

    const resize = () => {
      // Mobile browsers fire resize when the address bar hides; ignore those.
      if (window.innerWidth === width && nodes.length) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(80, Math.round((width * height) / 19000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: 1.5 + Math.random() * 3.5,
        angle: Math.random() * Math.PI,
      }));
      start();
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") cursor = { x: e.clientX, y: e.clientY };
    };
    const leave = () => {
      cursor = null;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
