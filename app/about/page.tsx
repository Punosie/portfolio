import type { ReactNode } from "react";
import Experience from "@/components/experience";
import GithubStats from "@/components/githubStats";
import NextPage from "@/components/nextPage";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About",
  "Shubhankar Kaushik is a software development engineer at Bullit Fintech, Bengaluru. Experience in AI agents, RAG, MCP servers, automation and robotics."
);

const skills = [
  ["AI and automation", "MCP servers, agent orchestration, RAG, n8n, OpenCV"],
  ["Languages", "Python, JavaScript, TypeScript, SQL"],
  ["Backend and data", "FastAPI, Node.js, Express, MongoDB, Firebase, ETL"],
  ["Frontend", "React, Next.js, Three.js, Tailwind CSS"],
  ["Tools", "Docker, Git, Linux, Vercel, Figma, Blender"],
];

function Section({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 border-t-[3px] border-black pt-5 ${className}`}>
      <h2 className="heading">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
    <section className="cel-sky rays bright [--at:12%_120%]">
      <div className="shell grid items-center gap-x-14 gap-y-8 py-12 sm:py-16 lg:grid-cols-12">
        <h1 className="title-card text-[clamp(2.9rem,13.5vw,4.25rem)] sm:text-8xl lg:col-span-6">About me</h1>
        <div className="lg:col-span-6">
          <p className="text-lg font-medium leading-relaxed sm:text-xl sm:leading-relaxed">
            I&apos;m Shubhankar. I like taking a messy, manual process and
            turning it into something that quietly runs itself, from the first
            conversation about what&apos;s needed to the product people use.
          </p>
          <p className="mt-3 text-lg leading-relaxed">
            When I&apos;m not coding, I&apos;m probably watching anime, gaming
            or exploring 3D modelling.
          </p>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="ink-button mt-5 bg-black text-white">
            Read my résumé
          </a>
        </div>
      </div>
    </section>

    <div className="bright border-t-[6px] border-black bg-paper pb-12 pt-2 sm:pb-20">
    <Experience />

    <div className="shell mt-6 grid gap-x-16 gap-y-12 lg:grid-cols-2">
      <Section title="Skills">
        <dl className="space-y-3">
          {skills.map(([area, list]) => (
            <div key={area} className="gap-6 sm:grid sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{area}</dt>
              <dd className="sm:mt-0">{list}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        <h3 className="text-xl font-semibold">
          Jaypee Institute of Information Technology, Noida
        </h3>
        <p className="mt-1">
          B.Tech, Electronics and Communication Engineering
        </p>
        <p className="mt-1">Oct 2021 to Jul 2025</p>
        <p className="mt-3 max-w-prose leading-relaxed">
          President of the Electronics Hub, leading a core team of 10+ and
          coordinating 50+ volunteers, including for a 500+ attendee
          orientation.
        </p>
      </Section>

      <Section title="On GitHub" className="lg:col-span-2">
        <GithubStats />
      </Section>
    </div>
    </div>
    <NextPage links={[{ href: "/contact", text: "Got something messy?", title: "Say hello", colour: "cel-sun" }]} />
    </>
  );
}
