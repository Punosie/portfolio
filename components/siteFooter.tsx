import { site, socials } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-white/10">
      <div className="shell pb-24 pt-10 text-sm text-neutral-400">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
