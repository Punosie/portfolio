import Scene from "@/components/anime/scenes";
import CopyEmail from "@/components/copyEmail";
import FeedbackForm from "@/components/feedbackForm";
import { pageMetadata, site, socials } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Shubhankar Kaushik about AI agents, automation, full-stack projects or a role."
);

export default function ContactPage() {
  const links = socials.filter((s) => s.label === "LinkedIn" || s.label === "GitHub");
  return (
    <div className="grid bg-black lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="cel-sun cel bright cut-l flex flex-col">
        <div className="gutter-l gutter-r pt-10 sm:pt-14 lg:!pr-20">
          <h1 className="title-card text-[clamp(3rem,14vw,4.5rem)] sm:text-7xl">Say hello</h1>
          <p className="mt-6 max-w-prose text-xl font-semibold leading-snug">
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
        <Scene name="postbox" colour="cel-sun" className="tile mt-6 min-h-52 flex-1 basis-0 px-4 lg:pr-16" />
      </div>
      <div className="cel-coral cel bright cut-r gutter-r gutter-l flex items-center border-t-[10px] border-black py-12 lg:border-0 lg:!pl-20">
        <FeedbackForm />
      </div>
    </div>
  );
}
