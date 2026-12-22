# punosie — Shubhankar Kaushik's Portfolio

Personal portfolio of **Shubhankar Kaushik**, a software development
engineer building AI agents, MCP servers and full-stack products.

**Live:** <https://punosie.vercel.app>

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [matter-js](https://brm.io/matter-js/) physics for the homepage blocks (`components/play/blocks.tsx`). `lib/pickBlock.ts` decides what the arm fetches next (`npm test`)
- Original cel-shaded artwork in `components/anime`
- [Upstash Redis](https://upstash.com) for the visit counter
- [EmailJS](https://www.emailjs.com) for the contact form
- Radix UI primitives for the form

## Pages

- `/`: a mecha arm that tidies a pile of blocks, and two project previews
- `/about`: illustrated experience, skills, education and GitHub activity
- `/project`: featured and earlier projects (edit `lib/projects.ts`)
- `/contact`: EmailJS-backed contact form

## SEO

`app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` and `app/opengraph-image.tsx`
generate those files. `pageMetadata()` in `lib/site.ts` gives each page its own title,
description, canonical URL and share card. Update the date in `app/sitemap.ts` when
content changes.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` with:

```bash
# Upstash Redis (visit counter)
NEXT_PUBLIC_UPSTASH_REDIS_REST_URL=...
NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN=...

# EmailJS (contact form)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...

# Optional: raises the GitHub API rate limit for the About page
GITHUB_TOKEN=...
```

## Scripts

| Script          | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |
| `npm test`      | Test the arm's block picking |

## Deploy

Deployed on [Vercel](https://vercel.com). Push to `main` to trigger a build.
