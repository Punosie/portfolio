// app/api/github/route.tsx
import { redis } from "@/lib/redis";

const USERNAME = "Punosie";
// Repos shown on /about, in this order.
const FEATURED_REPOS = ["sk-stat", "kneadly"];
const CACHE_KEY = "github:stats:v2";
const CACHE_TTL = 60 * 60; // 1 hour

type RepoRaw = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

export type GithubStats = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  followers: number;
  public_repos: number;
  totalStars: number;
  featuredRepos: {
    name: string;
    url: string;
    description: string | null;
    language: string | null;
    stars: number;
  }[];
};

export async function GET() {
  try {
    // Redis is a best-effort cache: a Redis outage must not break the endpoint.
    try {
      const cached = await redis.get<GithubStats>(CACHE_KEY);
      if (cached) {
        return Response.json(cached, { headers: { "x-cache": "HIT" } });
      }
    } catch {
      /* fall through to a live fetch */
    }

    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "punosie-portfolio",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, {
        headers,
        next: { revalidate: CACHE_TTL },
      }),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
        { headers, next: { revalidate: CACHE_TTL } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return Response.json(
        { error: "Failed to reach GitHub" },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const repos: RepoRaw[] = await reposRes.json();

    const owned = repos.filter((r) => !r.fork);
    const totalStars = owned.reduce((sum, r) => sum + r.stargazers_count, 0);
    const featuredRepos = FEATURED_REPOS.map((name) =>
      owned.find((r) => r.name === name)
    )
      .filter((r): r is RepoRaw => r !== undefined)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
      }));

    const stats: GithubStats = {
      login: user.login,
      name: user.name,
      avatar_url: user.avatar_url,
      html_url: user.html_url,
      followers: user.followers,
      public_repos: user.public_repos,
      totalStars,
      featuredRepos,
    };

    try {
      await redis.set(CACHE_KEY, stats, { ex: CACHE_TTL });
    } catch {
      /* caching is best-effort */
    }

    return Response.json(stats, { headers: { "x-cache": "MISS" } });
  } catch (err) {
    console.error("GitHub API error:", err);
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}
