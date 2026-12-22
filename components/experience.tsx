import Panel from "@/components/anime/panel";

type Item = { scene: string; colour: string; title: string; text: string };
type Job = { company: string; role: string; dates: string; note: string; panels: Item[] };

const jobs: Job[] = [
  {
    company: "Bullit Fintech",
    role: "Software Development Engineer, Bengaluru",
    dates: "Aug 2025 to now",
    note: "I also manage mobile-app delivery, finalise website and app design with the design team, and speak for the tech team inside and outside the company.",
    panels: [
      { scene: "schemes", colour: "cel-lime", title: "Finding the right scheme", text: "A RAG-based recommender that matches a business to the government schemes it qualifies for, with an MCP server so AI agents can use it." },
      { scene: "savi", colour: "cel-violet", title: "SaVi, our AI assistant", text: "I drive the company's assistant from the first problem statement to a working proof of concept." },
      { scene: "compliance", colour: "cel-coral", title: "Agents that file", text: "AI agents that work through business compliance filing: fetching data, using tools and handling each step in order." },
      { scene: "workflows", colour: "cel-sun", title: "5+ workflows automated", text: "Recurring manual work for the tech, sales and marketing teams that now runs by itself." },
    ],
  },
  {
    company: "Orangewood Labs",
    role: "SDE Intern, Noida",
    dates: "May to Nov 2024",
    note: "Before fintech, I worked with robots. I also containerised the software stack, which cut setup effort by 50% on Linux and Windows.",
    panels: [
      { scene: "arm", colour: "cel-sky", title: "6-DOF robotic arms", text: "I turned ideas into things the robots could actually do." },
      { scene: "training", colour: "cel-coral", title: "Model training, 30% faster", text: "I automated the internal training workflows, so every iteration came round sooner." },
    ],
  },
];

/** Each job fits one screen: the company on top, its panels below. */
export default function Experience() {
  return jobs.map((job) => {
    const four = job.panels.length > 2;
    return (
      <section key={job.company} data-job className={`shell flex flex-col py-8 lg:py-7 ${four ? "lg:min-h-[max(38rem,calc(100svh-4rem))]" : ""}`}>
        <header className="grid items-end gap-x-14 gap-y-3 pb-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="dela text-[clamp(1.9rem,8.5vw,2.75rem)]">{job.company}</h2>
            <p className="mt-1 text-lg"><span className="font-bold">{job.role}</span><span className="block sm:ml-3 sm:inline">{job.dates}</span></p>
          </div>
          <p className="leading-relaxed lg:col-span-5">{job.note}</p>
        </header>
        <div className={`grid flex-1 gap-3 ${four ? "lg:grid-cols-12 lg:grid-rows-2" : "lg:grid-cols-2"}`}>
          {job.panels.map((p, i) => (
            <Panel key={p.scene} {...p} row={four} art={four ? "sm:min-h-28" : "min-h-44 sm:min-h-64 lg:min-h-80"} at={i % 2 ? "last" : "first"} lean={i < 2 ? "left" : "right"} className={four ? (i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5") + " lg:[&_.caption]:min-h-[7.75rem]" : "lg:[&_.caption]:min-h-[6.75rem]"} />
          ))}
        </div>
      </section>
    );
  });
}
