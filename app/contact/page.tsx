import FeedbackForm from "@/components/feedbackForm";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Shubhankar Kaushik about AI agents, automation, full-stack projects or a role."
);

export default function ContactPage() {
  return (
    <div className="shell grid gap-x-12 gap-y-12 pt-16 sm:pt-24 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="title">Say hello</h1>
        <p className="lead">
          Tell me about a project, a role or a process that needs fixing.
        </p>
        <p className="mt-8 text-neutral-400">
          Prefer email?{" "}
          <a href={`mailto:${site.email}`} className="link text-sm sm:text-base">
            {site.email}
          </a>
        </p>
      </div>
      <div className="lg:col-span-6">
        <FeedbackForm />
      </div>
    </div>
  );
}
