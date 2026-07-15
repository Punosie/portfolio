import Skills from "@/components/skills";
import ExperienceTimeline from "@/components/expTimeline";
import EducationTimeline from "@/components/eduTimeline";
import Now from "@/components/now";
import GithubStats from "@/components/githubStats";
import Reveal from "@/components/reveal";
import { Navbar } from "@/components/ui/navbar";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "About",
  description:
    "Shubhankar Kaushik — software engineer building automation pipelines and LLM-powered internal tools. Experience, skills, and education.",
};

export default function AboutPage() {
  return (
    <div className="relative animate-fade animate-ease-in min-h-screen bg-transparent font-[family-name:var(--font-geist-sans)] overflow-hidden">
      <div className="fixed bottom-6 sm:top-6 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar />
        </div>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 p-8 pb-20 sm:p-20 max-w-6xl mx-auto text-neutral-300">
        {/* Intro */}
        <Reveal>
          <h1 className="text-4xl sm:text-6xl font-bold text-neutral-200 mb-6 tracking-tight text-center sm:text-left">
            About Me
          </h1>
          <p className="max-w-3xl leading-relaxed text-sm sm:text-base text-neutral-400 text-center sm:text-left">
            Hey, I&apos;m{" "}
            <span className="text-neutral-200 font-semibold">Shubhankar</span> —{" "}
            <Badge className="bg-neutral-900 text-sm border-neutral-700 text-neutral-300 my-2">
              Software Engineer @ Bullit Fintech
            </Badge>
            <br />
            An engineer who builds automation pipelines and LLM-powered internal
            tools that cut manual effort and improve operational efficiency.
            I&apos;m hands-on with agent orchestration, MCP servers, and
            no-code/low-code platforms like n8n, backed by practical Python and
            JavaScript for API integrations and data pipelines.
            <br />
            <br />
            When I&apos;m not coding, I&apos;m probably watching anime,
            pretending to be productive, or gaming.
          </p>
        </Reveal>

        {/* What I'm building now */}
        <Now />

        {/* Skills */}
        <Skills />

        {/* Experience + Education */}
        <div className="flex flex-col lg:flex-row gap-12 mt-24">
          <div className="w-full lg:w-1/2">
            <ExperienceTimeline />
          </div>
          <div className="w-full lg:w-1/2">
            <EducationTimeline />
          </div>
        </div>

        {/* GitHub */}
        <GithubStats />
      </div>
    </div>
  );
}
