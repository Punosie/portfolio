const INK = "#000";
const PLATE = "#fff";
const SHADE = "#b7b3d9";
const FRAME = "#3a3358";
const RED = "#f0442e";
const RED_D = "#b3261a";
const YELLOW = "#ffce4a";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" } as const;

/** A joint with a bolted cap. */
function Joint({ r = 27 }: { r?: number }) {
  return (
    <>
      <circle r={r} fill={FRAME} {...line} strokeWidth={6} />
      <circle r={r * 0.66} fill={YELLOW} {...line} strokeWidth={4} />
      <path d={`M${-r * 0.6} ${r * 0.26}A${r * 0.66} ${r * 0.66} 0 0 0 ${r * 0.6} ${r * 0.26}Z`} fill="#e89f1d" />
      <path d={`M0 ${-r * 0.3}L${r * 0.26} ${-r * 0.15}V${r * 0.15}L0 ${r * 0.3}L${-r * 0.26} ${r * 0.15}V${-r * 0.15}Z`} fill={INK} />
    </>
  );
}

/** Both arm segments are drawn 200 units long, pointing right from the joint. */
export function UpperArm() {
  return (
    <>
      <path d="M0-13H200V13H0Z" fill={FRAME} {...line} />
      <path d="M40 30H122" stroke={INK} strokeWidth="21" strokeLinecap="round" />
      <path d="M42 30H92" stroke="#8d88b5" strokeWidth="11" strokeLinecap="round" />
      <path d="M92 30H122" stroke="#fff" strokeWidth="6" />
      <path d="M22-24L48-38H126L150-25L172-22V8L148 11L126 24H40L22 12Z" fill={PLATE} {...line} />
      <path d="M22 2L60-4H132L172-8V8L148 11L126 24H40L22 12Z" fill={SHADE} />
      <path d="M52-38H78L62 24H40L36 20Z" fill={RED} />
      <path d="M44 0L69-4L62 24H40L36 20Z" fill={RED_D} />
      <path d="M126-38L118-6L126 24M88-24H110M88-15H104" fill="none" stroke={INK} strokeWidth="3.500" />
      <path d="M22-24L48-38H126L150-25L172-22V8L148 11L126 24H40L22 12Z" fill="none" {...line} />
      <path d="M132-29L146-22" stroke="#fff" strokeWidth="5" />
      <Joint r={30} />
    </>
  );
}

export function LowerArm() {
  return (
    <>
      <path d="M0-10H200V10H0Z" fill={FRAME} {...line} />
      <path d="M30-24L118-27L160-15L178-13V11L160 13L112 21L36 19L24 6Z" fill={PLATE} {...line} />
      <path d="M26 3L90-3L178-3V11L160 13L112 21L36 19Z" fill={SHADE} />
      <path d="M118-27L134-22L124 19L112 21L104 20Z" fill={YELLOW} />
      <path d="M121-26L128-24L120-6L112-5ZM116 3L122 2L117 20L111 20Z" fill={INK} />
      <path d="M44-10H86M44-2H72" stroke={INK} strokeWidth="3.500" />
      <path d="M30-24L118-27L160-15L178-13V11L160 13L112 21L36 19L24 6Z" fill="none" {...line} />
      <Joint r={25} />
    </>
  );
}

export function Carriage() {
  return (
    <>
      {[-46, 46].map((x) => (
        <g key={x} transform={`translate(${x} -9)`}>
          <circle r="12" fill={FRAME} {...line} />
          <circle r="4" fill="#fff" />
        </g>
      ))}
      <path d="M-74 0H74L62 34L34 44H-34L-62 34Z" fill={RED} {...line} />
      <path d="M-68 18H68L62 34L34 44H-34L-62 34Z" fill={RED_D} />
      <path d="M-74 0H74L62 34L34 44H-34L-62 34Z" fill="none" {...line} />
      <path d="M-60 7H-20L-24 25H-54Z" fill="#fff" stroke={INK} strokeWidth="3.500" />
      <text x="-39.500" y="21" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>P-01</text>
      <path d="M24 7H62L56 25H22Z" fill={YELLOW} stroke={INK} strokeWidth="3.500" />
      <path d="M33 7H41L35 25H27ZM49 7H57L51 25H43Z" fill={INK} />
    </>
  );
}

function Finger({ side }: { side: 1 | -1 }) {
  return (
    <g transform={`scale(${side} 1)`}>
      <g data-part="finger">
        <path d="M20-13L56-9L72 10V48L58 68L51 62V22L42 12L20 13Z" fill={PLATE} {...line} />
        <path d="M61 0L72 10V48L58 68L51 62V46L61 40Z" fill={SHADE} />
        <path d="M51 46L72 40V48L58 68L51 62Z" fill={RED} />
        <path d="M20-13L56-9L72 10V48L58 68L51 62V22L42 12L20 13Z" fill="none" {...line} />
      </g>
    </g>
  );
}

/** Drawn for a block 100 units wide, hanging from the wrist. */
export function Claw() {
  return (
    <>
      <Finger side={-1} />
      <Finger side={1} />
      <path d="M-34-20H34L40-4L28 12H-28L-40-4Z" fill={PLATE} {...line} />
      <path d="M-39-2H39L28 12H-28Z" fill={SHADE} />
      <path d="M-34-20H34L40-4L28 12H-28L-40-4Z" fill="none" {...line} />
      <g transform="translate(0 -20)"><Joint r={19} /></g>
    </>
  );
}
