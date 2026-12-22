import type { ReactNode } from "react";
import GithubStats from "@/components/githubStats";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About",
  "Shubhankar Kaushik is a software development engineer at Bullit Fintech, Bengaluru. Experience in AI agents, RAG, MCP servers, automation and robotics."
);

const experience = [
  {
    company: "Bullit Fintech",
    role: "Software Development Engineer",
    place: "Bengaluru",
    dates: "Aug 2025 to now",
    points: [
      "Driving product planning and implementation for SaVi, the company's AI assistant, through to working proofs of concept.",
      "Developing a RAG-based recommender that matches businesses to government schemes, with an MCP server for the scheme engine.",
      "Building AI agents for business compliance filing, with structured data retrieval, tool integrations and multi-step tasks.",
      "Managing mobile-app delivery and finalising website and app UI/UX with the design team.",
      "Automated 5+ recurring workflows across tech, sales and marketing.",
    ],
  },
  {
    company: "Orangewood Labs",
    role: "SDE Intern",
    place: "Noida",
    dates: "May to Nov 2024",
    points: [
      "Automated internal model-training workflows, improving iteration speed by 30%.",
      "Containerised the software stack, cutting setup effort by 50% across Linux and Windows.",
      "Turned concepts into working implementations on 6-DOF robotic arms.",
    ],
  },
];

const skills = [
  ["AI and automation", "MCP servers, agent orchestration, RAG, n8n, OpenCV"],
  ["Languages", "Python, JavaScript, TypeScript, SQL"],
  ["Backend and data", "FastAPI, Node.js, Express, MongoDB, Firebase, ETL"],
  ["Frontend", "React, Next.js, Three.js, Tailwind CSS"],
  ["Tools", "Docker, Git, Linux, Vercel, Figma, Blender"],
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-20 grid gap-x-12 gap-y-8 border-t border-white/10 pt-10 lg:grid-cols-12">
      <h2 className="heading lg:col-span-4">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="shell pt-16 sm:pt-24">
      <h1 className="title">About me</h1>
      <p className="lead">
        I&apos;m Shubhankar. I like taking a messy, manual process and turning it
        into something that quietly runs itself. I work across the whole
        problem, from the first conversation about what&apos;s needed to the
        product people use.
      </p>
      <p className="mt-6 max-w-2xl leading-relaxed text-neutral-400">
        When I&apos;m not coding, I&apos;m probably gaming or exploring 3D
        modelling.
      </p>
      <a
        href={site.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="button mt-8"
      >
        Read my résumé
      </a>

      <Section title="Experience">
        <div className="space-y-14">
          {experience.map((job) => (
            <article key={job.company}>
              <h3 className="text-2xl font-semibold text-white">
                {job.company}
              </h3>
              <p className="mt-1 text-neutral-300">
                {job.role}, {job.place}
              </p>
              <p className="mt-1 text-sm text-neutral-400">{job.dates}</p>
              <ul className="mt-5 max-w-prose list-disc space-y-2.5 pl-5 leading-relaxed text-neutral-300 marker:text-purple-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="space-y-5">
          {skills.map(([area, list]) => (
            <div key={area} className="gap-6 sm:grid sm:grid-cols-[11rem_1fr]">
              <dt className="text-neutral-400">{area}</dt>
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
        <p className="mt-1 text-sm text-neutral-400">Oct 2021 to Jul 2025</p>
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
  );
}
