"use client";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaRobot,
  FaEye,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiChakraui,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPostman,
  SiVercel,
  SiNextdotjs,
  SiFigma,
  SiFastapi,
  SiDocker,
  SiThreedotjs,
  SiBlender,
  SiJavascript,
  SiTypescript,
  SiOpencv,
  SiOpenai,
} from "react-icons/si";
import { TbSql, TbPlugConnected, TbTopologyStar3, TbScan } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { Separator } from "@/components/ui/separator";
import Reveal from "@/components/reveal";

type SkillItem = { icon: React.ReactNode; label: string };
type SkillGroup = { title: string; skills: SkillItem[] };

const groups: SkillGroup[] = [
  {
    title: "AI & Automation",
    skills: [
      { icon: <TbPlugConnected className="text-emerald-400" />, label: "MCP Servers" },
      { icon: <FaRobot className="text-indigo-400" />, label: "Agent Orchestration" },
      { icon: <TbTopologyStar3 className="text-rose-400" />, label: "n8n" },
      { icon: <SiOpenai className="text-neutral-200" />, label: "LLMs" },
      { icon: <FaEye className="text-sky-400" />, label: "Computer Vision" },
      { icon: <SiOpencv className="text-green-400" />, label: "OpenCV" },
      { icon: <TbScan className="text-amber-400" />, label: "YOLOv8" },
    ],
  },
  {
    title: "Languages",
    skills: [
      { icon: <FaPython className="text-yellow-300" />, label: "Python" },
      { icon: <SiJavascript className="text-yellow-400" />, label: "JavaScript" },
      { icon: <SiTypescript className="text-blue-400" />, label: "TypeScript" },
      { icon: <TbSql className="text-blue-300" />, label: "SQL" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { icon: <FaReact className="text-cyan-400" />, label: "React.js" },
      { icon: <SiNextdotjs className="text-white" />, label: "Next.js" },
      { icon: <SiTailwindcss className="text-sky-400" />, label: "Tailwind CSS" },
      { icon: <SiChakraui className="text-teal-300" />, label: "Chakra UI" },
      { icon: <FaHtml5 className="text-orange-500" />, label: "HTML5" },
      { icon: <FaCss3Alt className="text-blue-500" />, label: "CSS3" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { icon: <FaNodeJs className="text-green-500" />, label: "Node.js" },
      { icon: <SiExpress className="text-neutral-300" />, label: "Express.js" },
      { icon: <SiFastapi className="text-green-500" />, label: "FastAPI" },
      { icon: <SiMongodb className="text-green-400" />, label: "MongoDB" },
      { icon: <SiFirebase className="text-yellow-500" />, label: "Firebase" },
    ],
  },
  {
    title: "Dev & Tools",
    skills: [
      { icon: <SiDocker className="text-sky-300" />, label: "Docker" },
      { icon: <FaGithub className="text-white" />, label: "GitHub" },
      { icon: <VscVscode className="text-sky-400" />, label: "VS Code" },
      { icon: <SiPostman className="text-orange-400" />, label: "Postman" },
      { icon: <SiVercel className="text-white" />, label: "Vercel" },
      { icon: <SiThreedotjs className="text-white" />, label: "Three.js" },
      { icon: <SiFigma className="text-pink-400" />, label: "Figma" },
      { icon: <SiBlender className="text-orange-400" />, label: "Blender" },
    ],
  },
];

const Skill = ({ icon, label }: SkillItem) => (
  <li className="flex items-center gap-2 hover:text-neutral-200 transition-colors duration-200">
    {icon && <span className="text-base">{icon}</span>}
    <span>{label}</span>
  </li>
);

export default function Skills() {
  return (
    <section className="mt-24">
      <h2 className="text-3xl font-bold text-neutral-100 mb-10 text-center sm:text-left">
        Skills
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-neutral-200">
        {groups.map((group, i) => (
          <Reveal
            key={group.title}
            delay={i * 0.06}
            className={
              // let the wide AI category span two columns on large screens
              group.title === "AI & Automation" ? "lg:col-span-2" : ""
            }
          >
            <div className="h-full p-5 border backdrop-blur-xs border-neutral-700 rounded-xl space-y-3 hover:border-neutral-500 hover:shadow-xl transition-all duration-300">
              <h3 className="text-xl font-semibold mb-2">{group.title}</h3>
              <Separator />
              <ul
                className={`grid gap-3 text-sm text-neutral-400 ${
                  group.title === "AI & Automation"
                    ? "grid-cols-2 sm:grid-cols-3"
                    : "grid-cols-2"
                }`}
              >
                {group.skills.map((s) => (
                  <Skill key={s.label} icon={s.icon} label={s.label} />
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
