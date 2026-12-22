import Link from "next/link";

type Next = { href: string; title: string; text: string; colour: string };

/** Where to go next, at the foot of a page. */
export default function NextPage({ links }: { links: Next[] }) {
  const two = links.length > 1;
  return (
    <nav aria-label="Next" className={`grid gap-1.5 bg-black pt-1.5 ${two ? "lg:grid-cols-2 lg:gap-x-0" : ""}`}>
      {links.map((l, i) => (
        <Link key={l.href} href={l.href} className={`${l.colour} rays bright group block overflow-hidden py-9 [--at:88%_115%] sm:py-14 ${two ? (i ? "cut-r gutter-r gutter-l lg:!pl-20" : "cut-l gutter-l gutter-r lg:!pr-20") : "gutter-l gutter-r"}`}>
          <span className="block text-lg font-medium">{l.text}</span>
          <span className="title-card mt-1.5 block text-4xl transition-transform duration-200 group-hover:translate-x-2 sm:text-6xl">{l.title}</span>
        </Link>
      ))}
    </nav>
  );
}
