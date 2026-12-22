import Image from "next/image";
import { earlier, featured, type Link } from "@/lib/projects";

function Links({ title, links }: { title: string; links: Link[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label}, ${title}`}
            className="link inline-block py-1.5"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedWork({ priority = false }: { priority?: boolean }) {
  return (
    <div className="space-y-24 sm:space-y-32">
      {featured.map((p, i) => (
        <article
          key={p.title}
          className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <a
            href={p.links[0].href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group overflow-hidden rounded-lg border border-white/15 transition-colors hover:border-white/40 lg:col-span-8"
          >
            <Image
              src={p.image}
              alt={p.alt}
              width={1920}
              height={1200}
              priority={priority && i === 0}
              sizes="(min-width: 1152px) 740px, 100vw"
              className="h-auto w-full"
            />
          </a>
          <div className="lg:col-span-4">
            <h3 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {p.title}
            </h3>
            <p className="mt-3 text-xl leading-snug text-neutral-200">
              {p.tagline}
            </p>
            <p className="mt-4 leading-relaxed text-neutral-400">
              {p.description}
            </p>
            <p className="mt-4 text-sm text-neutral-400">{p.stack}</p>
            <div className="mt-5">
              <Links title={p.title} links={p.links} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EarlierWork() {
  return (
    <ul className="border-b border-white/10">
      {earlier.map((p) => (
        <li
          key={p.title}
          className="grid gap-x-12 gap-y-2 border-t border-white/10 py-7 lg:grid-cols-12"
        >
          <h3 className="text-xl font-semibold text-white lg:col-span-3">
            {p.title}
          </h3>
          <div className="lg:col-span-6">
            <p className="max-w-prose leading-relaxed text-neutral-300">
              {p.description}
            </p>
            <p className="mt-1.5 text-sm text-neutral-400">{p.stack}</p>
          </div>
          <div className="lg:col-span-3 lg:justify-self-end">
            <Links title={p.title} links={p.links} />
          </div>
        </li>
      ))}
    </ul>
  );
}
