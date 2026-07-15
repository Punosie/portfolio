import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ParticlesBackground from "@/components/particlesBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://punosie.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shubhankar Kaushik — Software Engineer",
    template: "%s · Shubhankar Kaushik",
  },
  description:
    "Software engineer building automation pipelines and LLM-powered internal tools. Hands-on with agent orchestration, MCP servers, n8n, Python and JavaScript.",
  keywords: [
    "Shubhankar Kaushik",
    "Software Engineer",
    "AI Engineer",
    "Automation",
    "MCP",
    "Agent Orchestration",
    "n8n",
    "Python",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Shubhankar Kaushik", url: siteUrl }],
  creator: "Shubhankar Kaushik",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Shubhankar Kaushik — Software Engineer",
    description:
      "Building automation pipelines and LLM-powered internal tools. AI agents, MCP servers, and workflow automation.",
    siteName: "Shubhankar Kaushik",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhankar Kaushik — Software Engineer",
    description:
      "Building automation pipelines and LLM-powered internal tools. AI agents, MCP servers, and workflow automation.",
    creator: "@pun0sie",
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-neutral-200`}
      >
        <ParticlesBackground />
        {children}
      </body>
    </html>
  );
}
