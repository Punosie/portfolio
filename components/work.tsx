import Image from "next/image";
import Link from "next/link";
import { featured } from "@/lib/projects";

type Project = (typeof featured)[number];
const colours: Record<string, string> = { "SK Stat": "cel-lime", Kneadly: "cel-sun" };

function Shot({ p, priority, sizes }: { p: Project; priority?: boolean; sizes: string }) {
  return (
    <div className="shot">
      <Image src={p.image} alt={p.alt} width={1920} height={1200} priority={priority} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

/** One screen on the homepage. Each half leads to the full project. */
export function WorkPreview() {
  return (
    <section aria-label="Featured projects" className="grid gap-2.5 bg-black py-2.5 lg:grid-cols-2 lg:gap-0">
      {featured.map((p, i) => (
        <Link
          key={p.id}
          href={`/project#${p.id}`}
          className={`${colours[p.title]} cel bright group flex flex-col justify-center gap-8 py-12 sm:py-16 lg:min-h-[min(calc(100svh-5.25rem),46rem)] ${i ? "cut-r gutter-r gutter-l lg:!pl-20" : "cut-l gutter-l gutter-r lg:!pr-20"}`}
        >
          <Shot p={p} sizes="(min-width: 1024px) 560px, 100vw" />
          <span>
            <span className="title-card block text-5xl sm:text-6xl">{p.title}</span>
            <span className="mt-5 block text-xl font-bold leading-snug sm:text-2xl">{p.tagline}</span>
            <span className="mt-3 inline-block border-b-[3px] border-black pb-0.5 text-lg font-bold group-hover:pb-1.5">See the project</span>
          </span>
        </Link>
      ))}
    </section>
  );
}

export function FeaturedWork() {
  return featured.map((p, i) => {
    const [main, ...rest] = p.links;
    return (
      <article key={p.id} id={p.id} className={`${colours[p.title]} cel bright scroll-mt-12 border-t-[10px] border-black sm:scroll-mt-16`}>
        <div className="shell grid gap-10 py-14 sm:py-24 lg:min-h-[min(calc(100svh-4rem),50rem)] lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className={`lg:col-span-5 ${i % 2 ? "" : "lg:order-2"}`}>
            <h2 className="title-card text-5xl sm:text-7xl">{p.title}</h2>
            <p className="mt-6 text-2xl font-bold leading-snug">{p.tagline}</p>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.description}</p>
            <p className="mt-3 font-bold">{p.stack}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={main.href} target="_blank" rel="noopener noreferrer" className="ink-button bg-black text-white">{main.label}</a>
              {rest.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}, ${p.title}`} className="link py-2.5 font-bold">{l.label}</a>
              ))}
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7"><Shot p={p} priority={i === 0} sizes="(min-width: 1024px) 700px, 100vw" /></div>
        </div>
      </article>
    );
  });
}
