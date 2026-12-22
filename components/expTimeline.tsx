import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";
import Reveal from "@/components/reveal";

const experiences = [
  {
    title: "Software Development Engineer",
    company: "Bullit Fintech",
    location: "Bengaluru",
    duration: "Aug 2025 – Present",
    description: [
      "Driving product planning and implementation for SaVi, the company's AI assistant, through to working proofs of concept.",
      "Developing a RAG-based recommender that matches businesses to government schemes, with an MCP server for the scheme engine.",
      "Building AI agents for business compliance filing, with structured data retrieval, tool integrations and multi-step tasks.",
      "Managing mobile-app delivery and finalising website and app UI/UX with the design team.",
      "Automated 5+ recurring workflows across tech, sales and marketing.",
    ],
  },
  {
    title: "SDE Intern",
    company: "Orangewood Labs",
    location: "Noida",
    duration: "May 2024 – Nov 2024",
    description: [
      "Automated internal model-training workflows, improving iteration speed by 30%.",
      "Containerised the software stack, cutting setup effort by 50% across Linux and Windows.",
      "Turned concepts into working implementations on 6-DOF robotic arms.",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="sm:mt-24 px-4 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-neutral-100 mb-12 text-center flex items-center justify-center gap-2">
        <Briefcase size={24} className="text-neutral-400" />
        Experience
      </h2>

      <div className="relative border-l border-neutral-700/70 pl-6 sm:pl-8">
        {experiences.map((exp, i) => (
          <Reveal key={i} delay={i * 0.08} className="relative mb-8 last:mb-0">
            <span className="absolute -left-[31px] sm:-left-[39px] top-2 h-3 w-3 rounded-full bg-purple-400 ring-4 ring-purple-400/15" />
            <TimelineCard {...exp} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TimelineCard({
  title,
  company,
  location,
  duration,
  description,
}: {
  title: string;
  company: string;
  location?: string;
  duration: string;
  description: string[];
}) {
  return (
    <div className="bg-black/10 backdrop-blur-sm border border-neutral-700 rounded-xl p-5 transition hover:shadow-lg hover:border-neutral-500 hover:bg-black/20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>
        <span className="text-xs text-neutral-500">{duration}</span>
      </div>
      <Badge className="bg-neutral-800 border-neutral-700 text-neutral-300 my-2">
        {company}
        {location ? ` • ${location}` : ""}
      </Badge>
      <ul className="mt-2 list-disc list-inside text-sm text-neutral-400 space-y-1">
        {description.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
