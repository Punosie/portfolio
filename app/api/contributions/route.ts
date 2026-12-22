const SOURCE = "https://ghchart.rshah.org/8b5cf6/Punosie";

/** The GitHub contributions chart, kept on our own CDN because the source takes over a second. */
export async function GET() {
  try {
    const res = await fetch(SOURCE, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    const svg = await res.text();
    if (!res.ok || !svg.includes("<svg")) throw new Error(`Chart source: ${res.status}`);
    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return new Response(null, { status: 307, headers: { Location: SOURCE, "Cache-Control": "no-store" } });
  }
}
