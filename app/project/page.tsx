import { EarlierWork, FeaturedWork } from "@/components/work";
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
    <div className="shell pt-16 sm:pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="title">Projects</h1>
      <p className="lead">
        Things I&apos;ve built, from field-trial statistics to bakery orders.
      </p>
      <section aria-label="Featured projects" className="mt-16">
        <FeaturedWork priority />
      </section>
      <section className="mt-28 sm:mt-36">
        <h2 className="heading mb-10">Earlier projects</h2>
        <EarlierWork />
        <p className="mt-10">
          <a
            href="https://github.com/Punosie?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="link py-2"
          >
            Everything else is on GitHub
          </a>
        </p>
      </section>
    </div>
  );
}
