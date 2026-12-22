import Scene from "@/components/anime/scenes";
import { earlier } from "@/lib/projects";

const colours = ["cel-coral", "cel-sky", "cel-violet", "cel-lime", "cel-sun", "cel-sky"];

export default function EarlierWork() {
  return (
    <ul className="bright grid gap-2.5 bg-black pb-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {earlier.map((p, i) => {
        const [main, code] = p.links;
        return (
          <li key={p.title} className={`${colours[i]} tile relative flex flex-col bg-(--c)`}>
            <Scene name={p.title} colour={colours[i]} className="slant-b px-8 pb-10 pt-7" />
            <div className="px-5 pb-9 pt-3 sm:px-8">
              <h3 className="dela break-words text-2xl xl:text-3xl">
                <a href={main.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{p.title}</a>
              </h3>
              <p className="mt-2 max-w-prose text-lg leading-relaxed">{p.description}</p>
              {code && (
                <a href={code.href} target="_blank" rel="noopener noreferrer" aria-label={`Code, ${p.title}`} className="link relative z-10 mt-1 inline-block py-2.5 font-bold">Code</a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
