"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { ArrowRight, Download } from "lucide-react";
import VisitCounter from "@/components/visitCounter";

const socials = [
  { icon: FaGithub, href: "https://github.com/Punosie", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/shubhankar-kaushik",
    label: "LinkedIn",
  },
  { icon: FaXTwitter, href: "https://x.com/pun0sie", label: "X" },
];

export default function Home() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-transparent p-8 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <motion.main
        variants={container}
        initial="hidden"
        animate="show"
        className="z-10 flex flex-col items-center text-center max-w-3xl"
      >
        {/* Availability pill */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-black/30 px-4 py-1.5 text-xs text-neutral-400 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            SDE @ Bullit Fintech
          </span>
        </motion.div>

        {/* Wordmark */}
        <motion.h1
          variants={item}
          className="mt-6 py-1 font-bold text-6xl sm:text-7xl md:text-9xl tracking-wide bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-transparent"
        >
          punosie
        </motion.h1>

        {/* Name + role */}
        <motion.p
          variants={item}
          className="mt-4 text-lg sm:text-xl text-neutral-300"
        >
          Shubhankar Kaushik
          <span className="mx-2 text-neutral-600">·</span>
          <span className="text-neutral-400">Software Engineer</span>
        </motion.p>

        {/* Pitch */}
        <motion.p
          variants={item}
          className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-400"
        >
          I build automation pipelines and LLM-powered internal tools — agent
          orchestration, MCP servers, and workflow automation that cut manual
          effort and improve operational efficiency.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/project"
            className="group inline-flex items-center gap-2 rounded-full bg-neutral-200 px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white"
          >
            View Work
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-neutral-700 px-5 py-2.5 text-sm text-neutral-300 backdrop-blur-sm transition hover:border-neutral-500 hover:text-white"
          >
            About Me
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-neutral-700 px-5 py-2.5 text-sm text-neutral-300 backdrop-blur-sm transition hover:border-neutral-500 hover:text-white"
          >
            Contact
          </Link>
          <a
            href="/Shubhankar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-neutral-700 px-5 py-2.5 text-sm text-neutral-300 backdrop-blur-sm transition hover:border-purple-400 hover:text-white"
          >
            <Download size={16} />
            Résumé
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={item}
          className="mt-10 flex items-center gap-6 text-neutral-400"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="transition hover:scale-110 hover:text-neutral-100"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </motion.main>

      <VisitCounter />
    </div>
  );
}
