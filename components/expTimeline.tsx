import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";
import Reveal from "@/components/reveal";

const experiences = [
  {
    title: "SDE",
    company: "Bullit Fintech",
    location: "Bengaluru",
    duration: "Aug 2025 – Present",
    description: [
      "Built & deployed an MCP server exposing internal APIs and data services to AI agents for structured tool access.",
      "Engineered an AI agent-orchestration pipeline backed by a knowledge graph for contextual codebase intelligence.",
      "Designed & deployed 5+ n8n automation workflows and a unified data layer across three repositories.",
      "Shipped full-stack loan-management features used by 30+ connectors, cutting lead-allocation time by 40%.",
    ],
  },
  {
    title: "SDE Intern",
    company: "Orangewood Labs",
    location: "Noida",
    duration: "May 2024 – Nov 2024",
    description: [
      "Built computer-vision pipelines with Python, OpenCV & YOLOv8 for precise 6-DOF robot object tracking.",
      "Automated training workflows with Python scripts, improving iteration speed by 30%.",
      "Containerized the company's software with Docker, streamlining setup across systems by 50%.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Wizard Infoways",
    location: "Noida",
    duration: "Jun 2023 – Jul 2023",
    description: [
      "Built a custom Django API for a React feedback form with seamless data integration.",
      "Implemented responsive UI updates and smooth data flow between frontend and backend.",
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
