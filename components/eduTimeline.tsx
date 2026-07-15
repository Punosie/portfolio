import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";
import Reveal from "@/components/reveal";

const education = [
  {
    degree: "B.Tech, ECE — JIIT-62, Noida",
    duration: "Oct 2021 – Jul 2025",
    description: ["Electronics & Communication Engineering", "CGPA: 6.7"],
  },
  {
    degree: "Senior Secondary — DPS Rajnagar, Ghaziabad",
    duration: "Aug 2019 – Jul 2021",
    description: ["CBSE | PCM + CS (Python)", "Percentage: 89.2%"],
  },
];

export default function EducationTimeline() {
  return (
    <section className="sm:mt-24 px-4 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-neutral-100 mb-12 text-center flex items-center justify-center gap-2">
        <GraduationCap size={24} className="text-neutral-400" />
        Education
      </h2>
      <div className="relative border-l border-neutral-700/70 pl-6 sm:pl-8">
        {education.map((edu, i) => (
          <Reveal key={i} delay={i * 0.08} className="relative mb-8 last:mb-0">
            <span className="absolute -left-[31px] sm:-left-[39px] top-2 h-3 w-3 rounded-full bg-purple-400 ring-4 ring-purple-400/15" />
            <TimelineCard {...edu} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TimelineCard({
  degree,
  duration,
  description,
}: {
  degree: string;
  duration: string;
  description: string[];
}) {
  return (
    <div className="bg-black/10 backdrop-blur-sm border border-neutral-700 rounded-xl p-5 transition hover:shadow-lg hover:border-neutral-500 hover:bg-black/20">
      <h3 className="text-lg font-semibold text-neutral-100">{degree}</h3>
      <Badge className="bg-neutral-800 border-neutral-700 text-neutral-300 my-2">
        {duration}
      </Badge>
      <ul className="mt-2 list-disc list-inside text-sm text-neutral-400 space-y-1">
        {description.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
