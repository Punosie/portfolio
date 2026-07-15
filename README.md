# punosie — Shubhankar Kaushik's Portfolio

Personal portfolio of **Shubhankar Kaushik**, a software engineer building
automation pipelines and LLM-powered internal tools (agent orchestration, MCP
servers, workflow automation).

**Live:** <https://punosie.vercel.app>

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for page transitions and scroll reveals
- [tsParticles](https://particles.js.org) animated background
- [Upstash Redis](https://upstash.com) for the visit counter and cached GitHub stats
- [EmailJS](https://www.emailjs.com) for the contact form
- Radix UI primitives, `react-icons`, `lucide-react`

## Pages

- `/` — animated hero with pitch, CTAs, and résumé download
- `/about` — bio, "what I'm building now", skills, experience/education timelines, GitHub stats
- `/project` — project cards with tech stacks and live/GitHub links
- `/contact` — EmailJS-backed contact form

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` with:

```bash
# Upstash Redis (visit counter + GitHub cache)
NEXT_PUBLIC_UPSTASH_REDIS_REST_URL=...
NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN=...

# EmailJS (contact form)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...

# Optional: raises the GitHub API rate limit for /api/github
GITHUB_TOKEN=...
```

## Scripts

| Script          | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Deploy

Deployed on [Vercel](https://vercel.com). Push to `main` to trigger a build.
