type User = { followers: number; public_repos: number };

/** Read on the server and refreshed hourly, so it's in the HTML. */
async function getUser(): Promise<User | null> {
  try {
    const res = await fetch("https://api.github.com/users/Punosie", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "punosie-portfolio",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 3600 },
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default async function GithubStats() {
  const user = await getUser();

  return (
    <>
      <p className="max-w-prose leading-relaxed text-neutral-300">
        {user && `${user.public_repos} public repositories so far. `}
        The code for SK Stat, Kneadly and most of what I build is on{" "}
        <a
          href="https://github.com/Punosie"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          my GitHub profile
        </a>
        .
      </p>
      <div className="mt-6 overflow-x-auto">
        {/* The chart is drawn for white pages: invert it, then restore its purple. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://ghchart.rshah.org/8b5cf6/Punosie"
          alt="My GitHub contributions over the past year"
          width={663}
          height={104}
          loading="lazy"
          className="h-auto w-full min-w-[600px] [filter:invert(1)_hue-rotate(180deg)]"
        />
      </div>
    </>
  );
}
