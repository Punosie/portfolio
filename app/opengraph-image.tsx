import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nodes = [
  [760, 90], [905, 60], [1010, 150], [870, 190], [1120, 90], [1090, 260],
  [960, 310], [1150, 400], [1020, 450], [690, 60], [1130, 560],
];
const links = [
  [0, 1], [1, 2], [0, 3], [1, 3], [2, 3], [2, 4], [2, 5], [5, 6], [3, 6],
  [5, 7], [6, 8], [7, 8], [0, 9], [7, 10], [8, 10],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#000",
          color: "#fff",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {links.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke="#6b6b6b"
              strokeWidth="1.5"
            />
          ))}
          {nodes.map(([x, y], i) => (
            <polygon
              key={i}
              points={`${x},${y - 9} ${x + 8},${y + 6} ${x - 8},${y + 6}`}
              fill={i === 3 ? "#c084fc" : "#d4d4d4"}
            />
          ))}
        </svg>
        <div style={{ fontSize: 150, letterSpacing: -7, lineHeight: 1 }}>
          punosie
        </div>
        <div style={{ fontSize: 46, marginTop: 28 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 12, color: "#a3a3a3" }}>
          I build AI agents that do real work.
        </div>
      </div>
    ),
    size
  );
}
