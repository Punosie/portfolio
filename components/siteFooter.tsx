import { site, socials } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-black">
      <div className="shell pb-24 pt-10 sm:pb-12 text-neutral-300">
        <ul className="flex flex-wrap gap-x-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="block py-2.5 transition-colors hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="block py-2.5 transition-colors hover:text-white"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
