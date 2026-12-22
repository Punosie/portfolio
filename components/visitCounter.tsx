"use client";

import { useEffect, useState } from "react";

const KEY = "visit-counted";

/** Always-visible badge. Counts one visit per browser session. */
export default function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    const counted = sessionStorage.getItem(KEY);
    fetch("/api/visits", { method: counted ? "GET" : "POST" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { count: number }) => {
        setVisits(data.count);
        sessionStorage.setItem(KEY, "true");
      })
      .catch(() => {});
  }, []);

  return (
    <p className="fixed bottom-4 left-4 z-40 rounded-full border border-white/20 bg-black/85 px-4 py-2 text-sm tabular-nums text-neutral-300 backdrop-blur-sm">
      Visits:{" "}
      <span className="font-semibold text-white">
        {visits === null ? "–" : visits.toLocaleString("en-IN")}
      </span>
    </p>
  );
}
