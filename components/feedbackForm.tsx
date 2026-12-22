"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const starters = [
  ["A role", "Hi Shubhankar, I have a role I think you'd suit: "],
  ["A project", "Hi Shubhankar, I have a project in mind: "],
  ["A messy process", "Hi Shubhankar, we have a process that needs fixing: "],
];

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", error: "Enter your name", ok: (v: string) => v.length >= 2 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", error: "Enter an email address I can reply to", ok: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) },
  { name: "message", label: "Message", error: "Write a short message", ok: (v: string) => v.length >= 5 },
] as const;

const inputClass =
  "w-full rounded-none border-b-[3px] border-black bg-[#f3f1fb] px-4 py-3 text-base text-black outline-none transition-[box-shadow] focus-visible:ring-[3px] focus-visible:ring-black/50 aria-invalid:border-destructive aria-invalid:ring-destructive/40";

const read = (form: HTMLFormElement, name: string) => String(new FormData(form).get(name) ?? "").trim();
const wrongIn = (form: HTMLFormElement) => fields.filter((f) => !f.ok(read(form, f.name))).map((f) => f.name as string);

export default function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [tried, setTried] = useState(false);
  const [wrong, setWrong] = useState<string[]>([]);
  const message = useRef<HTMLTextAreaElement>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    const form = e.currentTarget;
    const bad = wrongIn(form);
    setTried(true);
    setWrong(bad);
    if (bad.length) {
      (form.elements.namedItem(bad[0]) as HTMLElement).focus();
      return;
    }
    try {
      setLoading(true);
      setError(false);
      // Loaded only now, so it never slows the page down.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        { user_name: read(form, "name"), user_email: read(form, "email"), message: read(form, "message") },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setSubmitted(true);
      setTried(false);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const start = (text: string) => {
    const box = message.current;
    if (!box) return;
    box.value = text;
    box.focus();
    box.setSelectionRange(text.length, text.length);
    if (tried && box.form) setWrong(wrongIn(box.form));
  };

  if (submitted)
    return (
      <div className="letter w-full" role="status">
        <svg viewBox="0 0 220 110" className="mx-auto h-36 overflow-visible" aria-hidden="true">
          <g className="sent">
            <path d="M-90 30H20M-120 60H26M-70 88H20" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            <path d="M50 10H190V100H50Z" fill="#fff" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
            <path d="M50 84H190V100H50Z" fill="#b7b3d9" />
            <path d="M50 10L120 62L190 10M50 10H190V100H50Z" fill="none" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="120" cy="60" r="13" fill="#f0442e" stroke="#000" strokeWidth="5" />
          </g>
        </svg>
        <h2 className="dela text-3xl">Message sent</h2>
        <p className="mt-2 text-lg">I&apos;ll reply to the email you gave.</p>
        <button type="button" onClick={() => setSubmitted(false)} className="ink-button mt-5 bg-black text-white">
          Write another
        </button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} onChange={(e) => tried && setWrong(wrongIn(e.currentTarget))} className="letter w-full space-y-5" noValidate>
      <div className="flex items-start justify-between gap-4">
        <h2 className="dela text-2xl sm:text-3xl">Write to me</h2>
        <svg viewBox="0 0 64 76" className="-mt-1 w-14 shrink-0 rotate-6" aria-hidden="true">
          <path d="M2 2H62V74H2Z" fill="#fff" stroke="#000" strokeWidth="4" strokeDasharray="5 3" />
          <path d="M9 9H55V67H9Z" fill="#6cc8ff" stroke="#000" strokeWidth="3" />
          <circle cx="32" cy="32" r="13" fill="#f0442e" stroke="#000" strokeWidth="3" />
          <path d="M9 67V56L25 40L36 51L43 45L55 57V67Z" fill="#fff" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Start the message with">
        {starters.map(([label, text]) => (
          <button key={label} type="button" onClick={() => start(text)} className="min-h-11 cursor-pointer border-2 border-black px-3 text-sm font-bold transition-colors hover:bg-sun">
            {label}
          </button>
        ))}
      </div>
      {fields.map((f) => {
        const bad = wrong.includes(f.name);
        const shared = {
          id: `contact-${f.name}`,
          name: f.name,
          "aria-invalid": bad,
          "aria-describedby": bad ? `contact-${f.name}-error` : undefined,
        };
        return (
          <div key={f.name} className="grid gap-2">
            <label htmlFor={shared.id} className={`text-sm font-medium leading-none ${bad ? "text-destructive" : ""}`}>{f.label}</label>
            {f.name === "message" ? (
              <textarea {...shared} ref={message} rows={6} className={`${inputClass} field-sizing-content min-h-36`} />
            ) : (
              <input {...shared} type={f.type} autoComplete={f.autoComplete} className={inputClass} />
            )}
            {bad && <p id={`contact-${f.name}-error`} className="text-sm text-destructive">{f.error}</p>}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={loading}
        className="ink-button bg-black text-white disabled:cursor-default disabled:opacity-60"
      >
        {loading ? "Sending message" : "Send message"}
      </button>

      <div aria-live="polite">
        {error && (
          <p className="font-semibold text-destructive">
            The message didn&apos;t send. Try again, or email{" "}
            <a href={`mailto:${site.email}`} className="link break-all">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
