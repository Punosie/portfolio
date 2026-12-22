import FeedbackForm from "@/components/feedbackForm";
import { Shard } from "@/components/play/shard";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Shubhankar Kaushik about AI agents, automation, full-stack projects or a role."
);

export default function ContactPage() {
  return (
    <div className="bright min-h-[calc(100svh-4rem)] bg-sun">
    <div className="shell grid gap-x-16 gap-y-12 py-16 sm:py-24 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="title">Say hello</h1>
        <p className="lead">
          Tell me about a project, a role or a process that needs fixing.
        </p>
        <p className="mt-8">
          Prefer email?{" "}
          <a href={`mailto:${site.email}`} className="link text-sm sm:text-base">
            {site.email}
          </a>
        </p>
        <Shard id="contact" className="mt-16 lg:ml-40" />
      </div>
      <div className="lg:col-span-6">
        <FeedbackForm />
      </div>
    </div>
    </div>
  );
}
