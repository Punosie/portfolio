"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { label: "Projects", href: "/project" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="shell flex h-16 items-center justify-between"
      >
        <Link href="/" className="text-lg font-bold tracking-tight text-white">
          punosie
        </Link>
        <ul className="-mr-3 flex text-sm sm:text-base">
          {pages.map((page) => {
            const active = pathname === page.href;
            return (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`block px-3 py-3 transition-colors ${
                    active
                      ? "text-purple-400"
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
