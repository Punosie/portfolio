import Image from "next/image";
import Link from "next/link";
import { featured } from "@/lib/projects";

type Project = (typeof featured)[number];
const colours: Record<string, string> = { "SK Stat": "cel-lime", Kneadly: "cel-sun", DhanMantri: "cel-violet" }
const cuts = ["cut-l gutter-l gutter-r lg:!pr-14", "cut-m gutter-l gutter-r lg:!px-14", "cut-r gutter-r gutter-l lg:!pl-14"];;

function Shot({ p, priority, sizes }: { p: Project; priority?: boolean; sizes: string }) {
  return (
    <div className="shot">
      <Image src={p.image} alt={p.alt} width={1920} height={1200} priority={priority} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

/** One screen on the homepage. Each panel leads to the full project. */
export function WorkPreview() {
  return (
    <section aria-label="Featured projects" className="grid gap-1.5 thirds bg-black lg:gap-0">
      {featured.map((p, i) => (
        <Link
          key={p.id}
          href={`/project#${p.id}`}
          className={`${colours[p.title]} rays bright group flex [--at:50%_40%] flex-col gap-6 py-10 sm:py-14 ${cuts[i]}`}
        >
          <Shot p={p} sizes="(min-width: 1024px) 420px, 100vw" />
          <span>
            <span className="title-card block text-4xl sm:text-5xl lg:text-4xl xl:text-5xl">{p.title}</span>
            <span className="mt-3 block text-lg font-medium leading-snug sm:text-xl">{p.tagline}</span>
            <span className="mt-3 inline-block border-b-2 border-black pb-0.5 font-semibold group-hover:pb-1.5">See the project</span>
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
      <article key={p.id} id={p.id} className={`${colours[p.title]} rays bright scroll-mt-12 ${i % 2 ? "[--at:72%_50%]" : "[--at:28%_50%]"} border-t-[6px] border-black sm:scroll-mt-16`}>
        <div className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className={`lg:col-span-5 ${i % 2 ? "" : "lg:order-2"}`}>
            <h2 className="title-card text-5xl sm:text-6xl">{p.title}</h2>
            <p className="mt-5 text-xl font-semibold leading-snug sm:text-2xl">{p.tagline}</p>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.description}</p>
            <p className="mt-3 font-semibold">{p.stack}</p>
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
