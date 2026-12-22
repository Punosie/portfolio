"use client";

import { useEffect, useState } from "react";

const KEY = "visit-counted";

/** Counts one visit per browser session. Sits in the header, so it never covers anything. */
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
    <p className="border-2 border-white/70 px-2.5 py-0.5 text-sm font-semibold tabular-nums text-white">
      Visits: {visits === null ? "–" : visits.toLocaleString("en-IN")}
    </p>
  );
}
