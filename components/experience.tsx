import Scene from "@/components/anime/scenes";

type Panel = { scene: string; colour: string; title: string; text: string };
type Job = { company: string; role: string; dates: string; note: string; panels: Panel[] };

const jobs: Job[] = [
  {
    company: "Bullit Fintech",
    role: "Software Development Engineer, Bengaluru",
    dates: "Aug 2025 to now",
    note: "I also manage mobile-app delivery, finalise website and app design with the design team, and speak for the tech team inside and outside the company.",
    panels: [
      { scene: "schemes", colour: "cel-lime", title: "Finding the right scheme", text: "A RAG-based recommender that matches a business to the government schemes it qualifies for, with an MCP server so AI agents can use it." },
      { scene: "savi", colour: "cel-violet", title: "SaVi, our AI assistant", text: "I drive the company's assistant from the first problem statement to a working proof of concept." },
      { scene: "compliance", colour: "cel-sky", title: "Agents that file", text: "AI agents that work through business compliance filing: fetching data, using tools and handling each step in order." },
      { scene: "workflows", colour: "cel-coral", title: "5+ workflows automated", text: "Recurring manual work for the tech, sales and marketing teams that now runs by itself." },
    ],
  },
  {
    company: "Orangewood Labs",
    role: "SDE Intern, Noida",
    dates: "May to Nov 2024",
    note: "Before fintech, I worked with robots. I also containerised the software stack, which cut setup effort by 50% on Linux and Windows.",
    panels: [
      { scene: "arm", colour: "cel-violet", title: "6-DOF robotic arms", text: "I turned ideas into things the robots could actually do." },
      { scene: "training", colour: "cel-coral", title: "Model training, 30% faster", text: "I automated the internal training workflows, so every iteration came round sooner." },
    ],
  },
];

/** Each job fits one screen: the company on top, its panels below. */
export default function Experience() {
  return jobs.map((job) => {
    const wide = job.panels.length > 2;
    return (
      <section key={job.company} data-job className="flex flex-col bg-black pb-2.5 lg:min-h-[max(38rem,calc(100svh-4rem))]">
        <header className="shell grid items-center gap-x-14 gap-y-4 py-10 lg:grid-cols-12 lg:py-6">
          <div className="lg:col-span-7">
            <h2 className="dela text-[clamp(2rem,9.5vw,3rem)] text-white lg:text-[3.25rem]">{job.company}</h2>
            <p className="mt-1.5 text-lg font-bold text-white">{job.role}</p>
            <p className="text-neutral-300">{job.dates}</p>
          </div>
          <p className="leading-relaxed text-neutral-200 lg:col-span-5">{job.note}</p>
        </header>
        <div className={`grid flex-1 gap-2.5 lg:grid-cols-2 lg:gap-x-0 ${wide ? "lg:grid-rows-2" : ""}`}>
          {job.panels.map((p, i) => (
            <div key={p.scene} className={`${p.colour} tile bright flex min-w-0 bg-(--c) ${i % 2 ? "cut-r" : "cut-l"} ${wide ? "flex-row items-stretch" : "flex-col"}`}>
              <Scene name={p.scene} colour={p.colour} className={wide ? `slant-r w-[38%] shrink-0 px-2 py-3 sm:w-[44%] sm:px-5 ${i % 2 ? "lg:pl-12" : ""}` : "slant-b min-h-48 flex-1 basis-0 px-6 pb-8 pt-0"} />
              <div className={wide ? `flex min-w-0 flex-1 flex-col justify-center py-6 pl-4 pr-5 sm:pl-6 ${i % 2 ? "lg:pr-10" : "lg:pr-14"}` : `pb-9 pt-3 ${i % 2 ? "gutter-r gutter-l lg:!pl-20" : "gutter-l gutter-r lg:!pr-20"}`}>
                <h3 className={`dela ${wide ? "text-xl xl:text-2xl" : "text-2xl sm:text-3xl"}`}>{p.title}</h3>
                <p className={`mt-2 max-w-prose leading-relaxed ${wide ? "" : "text-lg"}`}>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  });
}
