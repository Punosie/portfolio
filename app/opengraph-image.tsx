import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINE = "I build AI agents that clean up messy work.";
const blocks = [
  ["p", "#b9f24a", "#7fc01a"], ["u", "#ffce4a", "#f0a020"], ["n", "#ff7b5c", "#dc4a30"], ["o", "#6cc8ff", "#3a9be4"],
  ["s", "#ffffff", "#b7b3d9"], ["i", "#b9f24a", "#7fc01a"], ["e", "#ffce4a", "#f0a020"],
];

/** The heading typeface, cut down to the letters used here. */
async function loadFont() {
  try {
    const text = encodeURIComponent(site.name + LINE + "punosie");
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Dela+Gothic+One&text=${text}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const font = await loadFont();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#c084fc", color: "#000" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", padding: "58px 60px 0" }}>
          <div style={{ display: "flex", fontSize: 80, lineHeight: 1.1, padding: "14px 34px 22px", background: "#ffce4a", border: "8px solid #000", boxShadow: "12px 12px 0 #000", transform: "rotate(-1.5deg)" }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 40 }}>{LINE}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, borderBottom: "50px solid #000" }}>
          {blocks.map(([letter, c, d], i) => (
            <div
              key={i}
              style={{
                width: 142, height: 142, borderRadius: 20, border: "7px solid #000", display: "flex", alignItems: "center", justifyContent: "center",
                backgroundImage: `linear-gradient(142deg, ${c} 66%, ${d} 66.5%)`, fontSize: 104, lineHeight: 1, paddingBottom: 22,
                ...(i === 5 ? { transform: "translateY(-52px) rotate(14deg)" } : {}),
              }}
            >
              {letter}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, ...(font ? { fonts: [{ name: "Dela", data: font, weight: 400 as const }] } : {}) }
  );
}
