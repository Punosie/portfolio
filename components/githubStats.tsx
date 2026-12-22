"use client";

import { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch, FaUsers } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import type { GithubStats } from "@/app/api/github/route";
import Reveal from "@/components/reveal";

const langColor: Record<string, string> = {
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-400",
  Python: "bg-green-400",
  HTML: "bg-orange-500",
  CSS: "bg-sky-400",
  "Jupyter Notebook": "bg-orange-400",
};

function StatTile({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number | string;
  label: string;
}) {
  return (
    <div className="flex-1 min-w-[110px] rounded-xl border border-neutral-700 bg-black/10 backdrop-blur-xs p-4 text-center">
      <div className="flex items-center justify-center gap-2 text-neutral-200">
        <span className="text-neutral-400">{icon}</span>
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-xs text-neutral-500 mt-1">{label}</p>
    </div>
  );
}

export default function GithubStats() {
  const [data, setData] = useState<GithubStats | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json: GithubStats) => active && setData(json))
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-24">
      <h2 className="text-3xl font-bold text-neutral-100 mb-8 flex items-center gap-2 justify-center sm:justify-start">
        <FaGithub className="text-neutral-300" />
        On GitHub
      </h2>

      {error && (
        <p className="text-sm text-neutral-500">
          GitHub stats are unavailable right now —{" "}
          <a
            href="https://github.com/Punosie"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:underline"
          >
            visit my profile
          </a>
          .
        </p>
      )}

      {!error && (
        <div className="space-y-8">
          {/* Stat tiles */}
          <div className="flex flex-wrap gap-4">
            <StatTile
              icon={<FaCodeBranch />}
              value={data ? data.public_repos : "—"}
              label="Public repos"
            />
            <StatTile
              icon={<FaStar />}
              value={data ? data.totalStars : "—"}
              label="Total stars"
            />
            <StatTile
              icon={<FaUsers />}
              value={data ? data.followers : "—"}
              label="Followers"
            />
          </div>

          {/* Contribution heatmap */}
          <div className="rounded-xl border border-neutral-700 bg-black/10 backdrop-blur-xs p-4 overflow-x-auto">
            <p className="text-xs text-neutral-500 mb-3">Contribution activity</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ghchart.rshah.org/8b5cf6/Punosie"
              alt="Shubhankar's GitHub contribution chart"
              className="w-full min-w-[600px]"
              loading="lazy"
            />
          </div>

          {/* Featured repos */}
          <div className="grid gap-4 sm:grid-cols-2">
            {(data?.featuredRepos ?? []).map((repo, i) => (
              <Reveal key={repo.name} delay={i * 0.06}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full rounded-xl border border-neutral-700 bg-black/10 backdrop-blur-xs p-5 hover:border-neutral-500 hover:bg-black/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-neutral-100 group-hover:text-white">
                      {repo.name}
                    </h3>
                    <ArrowUpRight
                      size={16}
                      className="text-neutral-500 group-hover:text-neutral-200 transition-colors"
                    />
                  </div>
                  <p className="text-sm text-neutral-400 mt-1 line-clamp-2 min-h-[2.5rem]">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-neutral-500">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            langColor[repo.language] ?? "bg-neutral-400"
                          }`}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <FaStar className="text-amber-400" /> {repo.stars}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}

            {/* Loading skeletons */}
            {!data &&
              !error &&
              Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[120px] rounded-xl border border-neutral-800 bg-black/10 animate-pulse"
                />
              ))}
          </div>
        </div>
      )}
    </section>
  );
}
