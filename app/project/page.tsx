import EarlierWork from "@/components/earlierWork";
import NextPage from "@/components/nextPage";
import { Shard } from "@/components/play/shard";
import { FeaturedWork } from "@/components/work";
import { featured } from "@/lib/projects";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/project",
  "Projects",
  "Projects by Shubhankar Kaushik: SK Stat, free statistics for agricultural research, Kneadly, B2B ordering for bakeries, and earlier AI and full-stack work."
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${site.name}`,
  itemListElement: featured.map((p, i) => ({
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

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bright bg-coral">
        <div className="shell py-16 sm:py-24">
          <h1 className="title">Projects</h1>
          <p className="lead">
            Two big ones you can try right here, and six smaller ones worth a
            look.
          </p>
        </div>
      </section>
      <FeaturedWork start="real" />
      <section>
        <div className="shell flex items-center justify-between gap-6 py-14 sm:py-20">
          <div>
            <h2 className="heading">Six smaller ones</h2>
            <a
              href="https://github.com/Punosie?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-2 inline-block py-2"
            >
              Everything else is on GitHub
            </a>
          </div>
          <Shard id="projects" />
        </div>
        <EarlierWork />
      </section>
    <NextPage href="/about" colour="bg-sky" text="The person behind them" title="About me" />
    </>
  );
}
