import Blocks from "@/components/play/blocks";
import { Shard } from "@/components/play/shard";
import NextPage from "@/components/nextPage";
import { FeaturedWork } from "@/components/work";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  "Shubhankar Kaushik (punosie) | AI and full-stack engineer",
  site.description
);

export default function Home() {
  return (
    <>
      <section className="bright flex min-h-[calc(100svh-4rem)] flex-col bg-violet">
        <div className="shell pt-8 sm:pt-12">
          <h1 className="text-[clamp(2rem,4.4vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
            I&apos;m Shubhankar Kaushik, also known as punosie. I build AI
            agents that clean up messy work.
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 sm:text-lg">
            <p>{site.role} at Bullit Fintech, Bengaluru</p>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="link py-1">
              Read my résumé
            </a>
          </div>
        </div>
        <Blocks />
      </section>

      <FeaturedWork />

      <div className="relative grid lg:grid-cols-2">
        <NextPage href="/project" colour="bg-coral" text="Six more where those came from" title="Projects" side="left" />
        <NextPage href="/about" colour="bg-sky" text="Drive a robot arm, run an agent, untangle a workflow" title="About me" side="right" />
        <Shard id="home" className="absolute bottom-6 right-6 sm:right-12" />
      </div>
    </>
  );
}
