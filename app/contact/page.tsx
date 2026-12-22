import Scene from "@/components/anime/scenes";
import CopyEmail from "@/components/copyEmail";
import FeedbackForm from "@/components/feedbackForm";
import { pageMetadata, site, socials } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Shubhankar Kaushik about AI agents, automation, full-stack projects or a role."
);

/** Letters flying in behind the form. */
function FlyingMail() {
  const mail = [
    ["left-[9%] top-[5%] w-24 -rotate-12", "bob"],
    ["right-[5%] top-[13%] w-32 rotate-12", "bob"],
    ["left-[7%] bottom-[7%] w-28 rotate-6", "bob"],
    ["right-[8%] bottom-[5%] w-24 -rotate-6", "bob"],
  ];
  return (
    <div className="tile pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
      {mail.map(([place, move], i) => (
        <svg key={i} viewBox="-60 -10 160 80" className={`absolute overflow-visible ${place}`}>
          <g className={move}>
            <path d="M-54 14H-14M-40 32H-18M-58 50H-14" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
            <path d="M0 0H90V60H0Z" fill="#fff" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
            <path d="M0 48H90V60H0Z" fill="#b7b3d9" />
            <path d="M0 0L45 34L90 0M0 0H90V60H0Z" fill="none" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="45" cy="33" r="8" fill="#f0442e" stroke="#000" strokeWidth="4" />
          </g>
        </svg>
      ))}
    </div>
  );
}

export default function ContactPage() {
  const links = socials.filter((s) => s.label === "LinkedIn" || s.label === "GitHub");
  return (
    <div className="grid bg-black lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="cel-sun rays bright cut-l flex flex-col [--at:52%_82%]">
        <div className="gutter-l gutter-r pt-10 sm:pt-14 lg:!pr-20">
          <h1 className="title-card text-[clamp(2.9rem,13.5vw,4.25rem)] sm:text-8xl">Say hello</h1>
          <p className="mt-5 max-w-prose text-lg font-medium sm:mt-6 sm:text-xl leading-snug">
            Tell me about a project, a role or a process that needs fixing.
          </p>
          <p className="mt-2.5">
            <a href={`mailto:${site.email}`} className="link inline-block py-2.5 font-bold sm:text-lg">{site.email}</a>
          </p>
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-3">
            <CopyEmail email={site.email} />
            {links.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer" className="ink-button bg-white text-black">{s.label}</a>
            ))}
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="ink-button bg-black text-white">Résumé</a>
          </div>
          <p className="mt-4 font-semibold">Bengaluru, India (IST)</p>
        </div>
        <Scene name="postbox" className="tile mt-6 min-h-52 flex-1 basis-0 px-4 lg:pr-16" />
      </div>
      <div className="cel-sky rays bright cut-r relative flex items-center justify-center overflow-hidden border-t-[6px] border-black px-5 py-12 sm:px-10 lg:border-t-0 lg:pl-20 lg:pr-12">
        <FlyingMail />
        <div className="relative w-full max-w-xl">
          <FeedbackForm />
        </div>
      </div>
    </div>
  );
}
