import EarlierWork from "@/components/earlierWork";
import NextPage from "@/components/nextPage";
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
        <div className="shell py-10 sm:py-14">
          <h1 className="dela text-[clamp(2.75rem,13vw,4rem)] sm:text-7xl">Projects</h1>
          <p className="mt-4 text-lg font-medium leading-snug sm:mt-6 sm:text-xl">
            Two big ones, and six smaller ones worth a look.
          </p>
        </div>
      </section>
      <FeaturedWork />
      <section>
        <div className="shell pb-8 pt-14 sm:pb-10 sm:pt-20">
            <h2 className="heading">Six smaller ones</h2>
            <a
              href="https://github.com/Punosie?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-1.5 inline-block py-2.5"
            >
              Everything else is on GitHub
            </a>
        </div>
        <EarlierWork />
      </section>
      <NextPage links={[{ href: "/about", text: "The person behind them", title: "About me", colour: "text-sky" }]} />
    </>
  );
}
