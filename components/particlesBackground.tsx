// components/particlesBackground.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 640px)");
    setReduceMotion(motionQuery.matches);
    setIsMobile(mobileQuery.matches);

    const onMotion = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    motionQuery.addEventListener("change", onMotion);
    mobileQuery.addEventListener("change", onMobile);

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));

    return () => {
      motionQuery.removeEventListener("change", onMotion);
      mobileQuery.removeEventListener("change", onMobile);
    };
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      background: { color: { value: "#000000" } },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: { enable: !reduceMotion, mode: "push" },
          onHover: { enable: !reduceMotion, mode: "repulse" },
        },
        modes: {
          push: { quantity: 4 },
          repulse: { distance: 160, duration: 0.4 },
        },
      },
      particles: {
        color: { value: "#ffffff" },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.4,
          width: 1,
        },
        move: {
          direction: MoveDirection.none,
          enable: !reduceMotion,
          outModes: { default: OutMode.out },
          speed: reduceMotion ? 0 : 1.2,
        },
        number: {
          value: isMobile ? 30 : 60,
          density: { enable: true },
        },
        opacity: { value: 0.5 },
        shape: { type: "triangle" },
        size: { value: { min: 1, max: 5 } },
      },
      detectRetina: true,
    }),
    [reduceMotion, isMobile]
  );

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="fixed inset-0 -z-10"
    />
  );
}
