import Link from "next/link";

type Next = { href: string; title: string; text: string; colour: string };

/** Where to go next, at the foot of a page. */
export default function NextPage({ links }: { links: Next[] }) {
  return (
    <nav aria-label="Next" className="border-b border-neutral-800">
      <div className="shell grid sm:grid-cols-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="group block py-7 sm:py-12 lg:even:pl-14">
            <span className="block text-neutral-300">{l.text}</span>
            <span className={`dela mt-1 block text-3xl transition-transform duration-200 group-hover:translate-x-2 sm:text-4xl ${l.colour}`}>{l.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
