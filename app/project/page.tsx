import EarlierWork from "@/components/earlierWork";
import NextPage from "@/components/nextPage";
import { FeaturedWork } from "@/components/work";
import { featured } from "@/lib/projects";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/project",
  "Projects",
  "Projects by Shubhankar Kaushik: SK Stat, free statistics for agricultural research, Kneadly, B2B ordering for bakeries, DhanMantri, the NIFTY 50 at a glance, and earlier AI and full-stack work."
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
      <section className="cel-coral rays bright [--at:88%_120%]">
        <div className="shell py-10 sm:py-14">
          <h1 className="title-card text-[clamp(2.9rem,13.5vw,4.25rem)] sm:text-8xl">Projects</h1>
          <p className="mt-5 text-lg font-medium leading-snug sm:mt-6 sm:text-xl">
            Three big ones, and five smaller ones worth a look.
          </p>
        </div>
      </section>
      <FeaturedWork />
      <section className="bright border-t-[6px] border-black bg-paper pb-12 sm:pb-20">
        <div className="shell pb-5 pt-10 sm:pb-8 sm:pt-16">
            <h2 className="heading">Five smaller ones</h2>
            <a
              href="https://github.com/Punosie?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-1.5 inline-block py-2.5"
            >
              Everything else is on GitHub
            </a>
        </div>
        <div className="shell"><EarlierWork /></div>
      </section>
      <NextPage links={[{ href: "/about", text: "The person behind them", title: "About me", colour: "cel-sky" }]} />
    </>
  );
}
