import type { Metadata } from "next";

export const site = {
  url: "https://punosie.vercel.app",
  name: "Shubhankar Kaushik",
  role: "Software Development Engineer",
  description:
    "Shubhankar Kaushik (punosie) is a software development engineer at Bullit Fintech in Bengaluru, building AI agents, MCP servers and full-stack products.",
  email: "shubhankar.kaushik2003@gmail.com",
  resume: "/Shubhankar_Resume.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Punosie" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shubhankar-kaushik/" },
  { label: "X", href: "https://x.com/pun0sie" },
  { label: "Instagram", href: "https://www.instagram.com/shubhankar.2003/" },
];

/** Each page gets its own canonical URL and share card. */
export function pageMetadata(
  path: string,
  title: string,
  description: string
): Metadata {
  const images = [
    { url: "/opengraph-image", width: 1200, height: 630, alt: site.name },
  ];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      creator: "@pun0sie",
      title,
      description,
      images,
    },
  };
}
