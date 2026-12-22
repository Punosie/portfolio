"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { label: "Projects", href: "/project", colour: "bg-coral" },
  { label: "About", href: "/about", colour: "bg-sky" },
  { label: "Contact", href: "/contact", colour: "bg-sun" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-black">
      <nav
        aria-label="Main"
        className="shell flex h-16 items-center justify-between"
      >
        <Link href="/" className="text-xl font-extrabold tracking-tight text-white">
          punosie
        </Link>
        <ul className="-mr-3 flex gap-1 text-sm font-semibold sm:text-base">
          {pages.map((page) => {
            const active = pathname === page.href;
            return (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-3 py-2 transition-colors sm:px-4 ${
                    active
                      ? `${page.colour} text-black`
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {page.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
