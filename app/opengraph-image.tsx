import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const blocks = [
  ["p", "#b9f24a"], ["u", "#ffce4a"], ["n", "#ff7b5c"], ["o", "#6cc8ff"],
  ["s", "#ffffff"], ["i", "#b9f24a"], ["e", "#ffce4a"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#c084fc", color: "#000" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <div style={{ fontSize: 76, letterSpacing: -3, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 40, marginTop: 14 }}>I build AI agents that clean up messy work.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, borderBottom: "56px solid #000" }}>
          {blocks.map(([letter, background], i) => (
            <div
              key={i}
              style={{
                width: 142, height: 142, borderRadius: 26, background, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 112, lineHeight: 1, paddingBottom: 20,
                ...(i === 5 ? { transform: "translateY(-58px) rotate(14deg)" } : {}),
              }}
            >
              {letter}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
