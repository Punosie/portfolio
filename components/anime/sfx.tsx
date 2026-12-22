/** Hand-drawn katakana sound effects. Decorative, so hidden from screen readers. */
const GLYPHS: Record<string, string> = {
  do: "M34 6V95M34 42L82 64M64 10L72 27M84 3L92 20",
  n: "M14 22L42 38M12 90Q68 80 92 26",
  ga: "M10 34H78Q79 80 64 91L52 84M42 8Q42 66 10 93M84 8L91 23M101 1L108 16",
  shi: "M20 12L44 25M10 42L34 55M12 91Q68 82 92 26",
  ya: "M14 58L78 46Q74 66 60 76M34 34L50 97",
  ka: "M10 34H80Q81 80 66 91L54 84M44 8Q44 66 10 93",
  chi: "M76 9Q52 22 20 24M6 52H94M52 20V52Q50 84 24 95",
  tsu: "M20 46L28 66M44 40L52 60M82 42Q78 82 36 96",
  ki: "M14 34L82 22M8 64L90 51M42 5L60 97",
  long: "M8 52H92",
};
const WORDS = {
  don: ["do", "n"],
  gashan: ["ga", "shi", "ya", "n"],
  kachi: ["ka", "chi", "tsu"],
  shakin: ["shi", "ya", "ki", "long", "n"],
};

export type SfxName = keyof typeof WORDS;

export default function Sfx({ word, className = "", fill = "#fff" }: { word: SfxName; className?: string; fill?: string }) {
  const glyphs = WORDS[word];
  return (
    <svg viewBox={`-24 -34 ${glyphs.length * 104 + 60} 170`} className={className} aria-hidden="true">
      <g transform="skewX(-10)" fill="none" strokeLinejoin="miter">
        {[["#000", 38], [fill, 19]].map(([stroke, width]) => (
          <g key={stroke} stroke={stroke as string} strokeWidth={width} strokeLinecap="square">
            {glyphs.map((g, i) => (
              <path key={i} d={GLYPHS[g]} transform={`translate(${i * 104 + 14} ${i % 2 ? -10 : 6}) rotate(${i % 2 ? 4 : -5} 50 50)`} />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
