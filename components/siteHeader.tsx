"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import VisitCounter from "@/components/visitCounter";

const pages = [
  { label: "Home", href: "/", colour: "bg-violet", icon: "M3 11 12 4l9 7v9h-6v-6H9v6H3Z" },
  { label: "Projects", href: "/project", colour: "bg-coral", icon: "M3 4h11v7H3ZM17 4h4v7h-4ZM3 14h6v6H3ZM12 14h9v6h-9Z" },
  { label: "About", href: "/about", colour: "bg-sky", icon: "M12 3a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9ZM3 21c0-5 4-7 9-7s9 2 9 7Z" },
  { label: "Contact", href: "/contact", colour: "bg-sun", icon: "M3 5h18v14H3ZM3 6l9 7 9-7" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 bg-black">
        <div className="shell flex h-12 items-center justify-between gap-5 sm:h-16">
          <Link href="/" className="dela py-2 text-xl text-white">punosie</Link>
          <div className="sm:mr-auto"><VisitCounter /></div>
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="-mr-4 flex gap-1 font-bold">
              {pages.slice(1).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} aria-current={pathname === p.href ? "page" : undefined} className={`tab block px-5 py-2 transition-colors ${pathname === p.href ? `${p.colour} text-black` : "text-white hover:bg-white hover:text-black"}`}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-white bg-black pb-[env(safe-area-inset-bottom)] sm:hidden">
        <ul className="grid grid-cols-4">
          {pages.map((p) => {
            const active = pathname === p.href;
            return (
              <li key={p.href}>
                <Link href={p.href} aria-current={active ? "page" : undefined} className={`flex h-[3.625rem] flex-col items-center justify-center gap-0.5 text-xs font-bold ${active ? `${p.colour} text-black` : "text-white"}`}>
                  <svg viewBox="0 0 24 24" className="size-6" fill={active ? "#fff" : "none"} stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
                  {p.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
