import Blocks from "@/components/play/blocks";
import NextPage from "@/components/nextPage";
import Work from "@/components/work";
import { projects } from "@/lib/projects";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  "Shubhankar Kaushik (punosie) | AI and full-stack engineer",
  site.description
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${site.name}`,
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.title,
      description: p.description,
      url: p.links.find((l) => l.label !== "Watch the demo")?.href,
      image: `${site.url}${p.image}`,
      creator: { "@id": `${site.url}/#person` },
    },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bright flex min-h-[calc(100svh-6.75rem)] flex-col bg-violet sm:min-h-[calc(100svh-4rem)]">
        <div className="shell pb-4 pt-4 sm:pb-7 sm:pt-9">
          <h1>
            <span className="slash title-card text-[clamp(2.4rem,11.6vw,3.6rem)] sm:text-[clamp(3rem,6.7vw,6rem)]">
              Shubhankar Kaushik
            </span>
            <span className="mt-4 block text-xl font-bold leading-tight sm:mt-6 sm:text-3xl">
              I build AI agents that clean up messy work.
            </span>
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-4 sm:text-lg">
            <p className="font-medium">{site.role} at Bullit Fintech, Bengaluru</p>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="ink-button bg-black text-white">
              Read my résumé
            </a>
          </div>
        </div>
        <Blocks />
      </section>

      <Work />
      <NextPage links={[
        { href: "/about", text: "What I do at work, and before that", title: "About me", colour: "cel-sky" },
        { href: "/contact", text: "Got something messy?", title: "Say hello", colour: "cel-sun" },
      ]} />
    </>
  );
}
