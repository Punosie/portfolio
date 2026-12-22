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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
      <h2 className="heading lg:col-span-4">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
    <section className="bright bg-sky">
      <div className="shell grid items-center gap-x-14 gap-y-8 py-12 sm:py-16 lg:grid-cols-12">
        <h1 className="dela text-[clamp(2.75rem,13vw,4rem)] sm:text-7xl lg:col-span-6">About me</h1>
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

    <Experience />

    <div className="shell space-y-16 py-16 sm:py-20">
      <Section title="Skills">
        <dl className="space-y-5">
          {skills.map(([area, list]) => (
            <div key={area} className="gap-6 sm:grid sm:grid-cols-[11rem_1fr]">
              <dt className="text-neutral-300">{area}</dt>
              <dd className="mt-1 text-neutral-100 sm:mt-0">{list}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        <h3 className="text-2xl font-semibold text-white">
          Jaypee Institute of Information Technology, Noida
        </h3>
        <p className="mt-1 text-neutral-300">
          B.Tech, Electronics and Communication Engineering
        </p>
        <p className="mt-1 text-neutral-300">Oct 2021 to Jul 2025</p>
        <p className="mt-5 max-w-prose leading-relaxed text-neutral-300">
          President of the Electronics Hub, leading a core team of 10+ and
          coordinating 50+ volunteers, including for a 500+ attendee
          orientation.
        </p>
      </Section>

      <Section title="On GitHub">
        <GithubStats />
      </Section>
    </div>
    <NextPage links={[{ href: "/contact", text: "Got something messy?", title: "Say hello", colour: "text-sun" }]} />
    </>
  );
}
