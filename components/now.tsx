import { Radio } from "lucide-react";
import { TbPlugConnected, TbTopologyStar3, TbBrain } from "react-icons/tb";
import { FaRobot } from "react-icons/fa";
import Reveal from "@/components/reveal";

const nowItems = [
  {
    icon: <TbPlugConnected className="text-emerald-400" />,
    title: "MCP servers",
    text: "Exposing internal APIs and data services to AI agents through the Model Context Protocol.",
  },
  {
    icon: <FaRobot className="text-indigo-400" />,
    title: "Agent orchestration",
    text: "Building autonomous, knowledge-graph-backed pipelines for contextual codebase intelligence.",
  },
  {
    icon: <TbTopologyStar3 className="text-rose-400" />,
    title: "Workflow automation",
    text: "Designing n8n workflows and unified data layers that cut manual effort across teams.",
  },
  {
    icon: <TbBrain className="text-sky-400" />,
    title: "Internal LLM tooling",
    text: "Shipping lightweight, LLM-powered internal tools that improve operational efficiency.",
  },
];

export default function Now() {
  return (
    <section className="mt-24">
      <h2 className="text-3xl font-bold text-neutral-100 mb-3 flex items-center gap-2 text-center sm:text-left justify-center sm:justify-start">
        <Radio size={24} className="text-emerald-400 animate-pulse" />
        What I&apos;m building now
      </h2>
      <p className="text-neutral-400 text-sm mb-8 text-center sm:text-left">
        Currently an SDE at Bullit Fintech, focused on AI agents and automation.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {nowItems.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="h-full flex gap-4 p-5 border border-neutral-700 rounded-xl backdrop-blur-xs hover:border-neutral-500 hover:bg-black/20 transition-all duration-300">
              <span className="text-2xl mt-0.5 shrink-0">{item.icon}</span>
              <div>
                <h3 className="text-base font-semibold text-neutral-100">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 mt-1">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
