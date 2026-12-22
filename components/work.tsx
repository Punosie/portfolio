import Image from "next/image";
import { projects } from "@/lib/projects";

const looks = [
  "cel-lime cut-l lg:pr-16 min-[110rem]:pr-20",
  "cel-sun cut-r lg:pl-16 min-[110rem]:pl-20",
  "cel-violet cut-l-up lg:pr-16 min-[110rem]:pr-20",
  "cel-coral cut-r-up lg:pl-16 min-[110rem]:pl-20",
];

/** All four projects in one view on a laptop, one per quarter. */
export default function Work() {
  return (
    <section id="projects" aria-label="Projects" className="grid scroll-mt-12 gap-1.5 bg-black sm:scroll-mt-16 lg:min-h-[calc(100svh-4rem)] lg:auto-rows-fr lg:grid-cols-2 lg:gap-x-0">
      {projects.map((p, i) => {
        const [main, ...rest] = p.links;
        return (
          <article key={p.id} id={p.id} className={`${looks[i]} rays bright flex scroll-mt-12 flex-col justify-center gap-7 px-[clamp(1.25rem,5vw,2.5rem)] py-10 [--at:30%_50%] sm:scroll-mt-16 sm:flex-row sm:items-center sm:gap-9 lg:gap-7 lg:py-3 min-[110rem]:gap-9`}>
            <a href={main.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="group block shrink-0 sm:w-[48%] lg:w-[42%] min-[110rem]:w-[48%]">
              <span className="shot block">
                <Image src={p.image} alt="" width={1920} height={1200} sizes="(min-width: 640px) 48vw, 100vw" className="h-auto w-full" />
              </span>
            </a>
            <div className="min-w-0 flex-1">
              <h2 className="title-card text-4xl lg:text-[clamp(1.75rem,2.7vw,3.25rem)]">{p.title}</h2>
              <p className="mt-3 text-lg font-bold leading-snug lg:mt-2.5 lg:text-[1.0625rem] min-[110rem]:text-xl">{p.tagline}</p>
              <p className="mt-2 max-w-prose leading-normal lg:mt-1.5 lg:text-[0.9375rem] min-[110rem]:text-lg min-[110rem]:leading-normal">{p.description}</p>
              <p className="mt-2 font-semibold lg:mt-1.5 lg:text-[0.9375rem] min-[110rem]:text-base">{p.stack}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-2 lg:gap-x-3.5 min-[110rem]:mt-3 min-[110rem]:gap-x-5">
                <a href={main.href} target="_blank" rel="noopener noreferrer" className="ink-button bg-black text-white lg:max-[110rem]:!px-4 lg:max-[110rem]:text-[0.9375rem]">{main.label}</a>
                {rest.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}, ${p.title}`} className="link py-2.5 font-bold lg:max-[110rem]:text-[0.9375rem]">{l.label}</a>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
