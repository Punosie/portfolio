import Panel from "@/components/anime/panel";
import { earlier } from "@/lib/projects";

const colours = ["cel-coral", "cel-sky", "cel-violet", "cel-lime", "cel-coral"];
const places = ["first", "mid", "last", "first", "last"] as const;

export default function EarlierWork() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {earlier.map((p, i) => (
        <Panel key={p.title} row art="sm:min-h-40" scene={p.title} colour={colours[i]} title={p.title} text={p.description} href={p.links[0].href} at={places[i]} lean={i < 3 ? "left" : "right"} className={i < 3 ? "lg:col-span-2 lg:[&_.caption]:min-h-[12.75rem]" : "sm:last:col-span-2 lg:!col-span-3"}>
          <p className="mt-auto flex gap-5">
            {p.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}, ${p.title}`} className="link relative z-10 py-2.5 font-semibold">{l.label}</a>
            ))}
          </p>
        </Panel>
      ))}
    </div>
  );
}
