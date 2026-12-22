import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [640, 828, 1200, 1920],
  },
  // The projects page moved onto the homepage.
  redirects: async () => [{ source: "/project", destination: "/#projects", permanent: true }],
  headers: async () => [
    {
      source: "/projects/:file(.*-\\d+\\.webp)",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    },
  ],
};

export default nextConfig;
