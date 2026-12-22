import Scene from "@/components/anime/scenes";
import { earlier } from "@/lib/projects";

export default function EarlierWork() {
  return (
    <ul className="bright grid gap-1.5 bg-black sm:grid-cols-2 lg:grid-cols-3">
      {earlier.map((p) => {
        const [main, code] = p.links;
        return (
          <li key={p.title} className="tile relative flex bg-paper">
            <Scene name={p.title} className="flex w-28 shrink-0 items-center bg-coral p-3 sm:w-36" />
            <div className="min-w-0 flex-1 px-4 pb-3 pt-5 sm:px-5">
              <h3 className="dela break-words text-lg sm:text-xl">
                <a href={main.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{p.title}</a>
              </h3>
              <p className="mt-1.5 leading-normal">{p.description}</p>
              {code && (
                <a href={code.href} target="_blank" rel="noopener noreferrer" aria-label={`Code, ${p.title}`} className="link relative z-10 inline-block py-2.5 font-semibold">Code</a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
