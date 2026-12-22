"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

const starters = [
  ["A role", "Hi Shubhankar, I have a role I think you'd suit: "],
  ["A project", "Hi Shubhankar, I have a project in mind: "],
  ["A messy process", "Hi Shubhankar, we have a process that needs fixing: "],
];

const inputClass =
  "h-auto rounded-none border-0 border-b-[3px] border-black bg-[#f3f1fb] dark:bg-[#f3f1fb] px-4 py-3 text-base text-black md:text-base";

const formSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.email("Enter an email address I can reply to"),
  message: z.string().trim().min(5, "Write a short message"),
});

export default function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);
      setError(false);
      setSubmitted(false);
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          user_name: values.name,
          user_email: values.email,
          message: values.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setSubmitted(true);
      form.reset();
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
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
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="letter w-full space-y-5" noValidate>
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
                <button key={label} type="button" onClick={() => { form.setValue("message", text); form.setFocus("message"); }} className="min-h-11 cursor-pointer border-2 border-black px-3 text-sm font-bold transition-colors hover:bg-sun">
                  {label}
                </button>
              ))}
            </div>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      autoComplete="name"
                      className={inputClass}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={6}
                      {...field}
                      className={`${inputClass} min-h-36`}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
        </Form>
  );
}
