import Link from "next/link";
import { FeaturedWork } from "@/components/work";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  "Shubhankar Kaushik (punosie) | AI and full-stack engineer",
  site.description
);

const now = [
  {
    title: "SaVi",
    text: "The company's AI assistant. I drive it from product planning to working proofs of concept.",
  },
  {
    title: "Government scheme recommender",
    text: "RAG that matches businesses to the schemes they qualify for, with an MCP server so AI agents can use it.",
  },
  {
    title: "Compliance agents",
    text: "AI agents that work through business compliance filing, step by step.",
  },
  {
    title: "Workflow automation",
    text: "5+ workflows that took recurring manual work off the tech, sales and marketing teams.",
  },
];

export default function Home() {
  return (
    <>
      <section className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
        <h1>
          <span className="block overflow-hidden pb-[0.12em]">
            <span className="wordmark block font-bold text-white">punosie</span>
          </span>
          <span className="mt-6 block max-w-3xl text-2xl leading-snug text-neutral-200 sm:text-4xl sm:leading-tight">
            I&apos;m Shubhankar Kaushik. I build AI agents that do real work, and
            products people use.
          </span>
        </h1>
        <p className="mt-6 text-neutral-400 sm:text-lg">
          {site.role} at Bullit Fintech, Bengaluru
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#work" className="button">
            See my work
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="link py-2"
          >
            Read my résumé
          </a>
        </div>
      </section>

      <section id="work" className="shell scroll-mt-24 pt-16">
        <h2 className="heading mb-14">Selected work</h2>
        <FeaturedWork />
        <p className="mt-20">
          <Link href="/project" className="link py-2 text-lg">
            See all projects
          </Link>
        </p>
      </section>

      <section className="shell mt-32 grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <h2 className="heading lg:col-span-4">Now, at Bullit Fintech</h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {now.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-semibold text-white">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-400">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell mt-32">
        <h2 className="heading max-w-3xl">
          Got a messy, manual process? I&apos;d like to hear about it.
        </h2>
        <Link href="/contact" className="button mt-8">
          Send me a message
        </Link>
      </section>
    </>
  );
}
