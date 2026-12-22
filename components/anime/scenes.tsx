import type { ReactNode } from "react";
import { Carriage, Claw, LowerArm, UpperArm } from "@/components/anime/mecha";

/* Cel-shaded drawings, 320 x 180. Parts with a motion class move on hover. */
const ink = { stroke: "#000", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...ink, strokeWidth: 3.5 } as const;
const LAV = "#b7b3d9";
const FRAME = "#3a3358";

const Glint = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path className="twinkle" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 20 * s}Q${x + 2 * s} ${y - 2 * s} ${x + 20 * s} ${y}Q${x + 2 * s} ${y + 2 * s} ${x} ${y + 20 * s}Q${x - 2 * s} ${y + 2 * s} ${x - 20 * s} ${y}Q${x - 2 * s} ${y - 2 * s} ${x} ${y - 20 * s}Z`} fill="#fff" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
);

function Paper({ x, y, r = 0, children }: { x: number; y: number; r?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M-32-42H18L34-26V42H-32Z" fill="#fff" {...ink} />
      <path d="M22 42H34V-26L22-38Z" fill={LAV} />
      <path d="M-32-42H18L34-26V42H-32Z" fill="none" {...ink} />
      <path d="M18-42V-26H34" fill={LAV} {...thin} />
      {children ?? <path d="M-20-22H4M-20-6H18M-20 10H18M-20 26H8" {...thin} fill="none" />}
    </g>
  );
}

function Gear({ x, y, r, fill, shade, reverse }: { x: number; y: number; r: number; fill: string; shade: string; reverse?: boolean }) {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={reverse ? "spin-back" : "spin"}>
        {teeth.map((t) => <path key={t} transform={`rotate(${t})`} d={`M-7 ${-r + 3}L-5 ${-r - 11}H5L7 ${-r + 3}Z`} fill={fill} {...ink} />)}
        <circle r={r} fill={fill} {...ink} />
        <path d={`M${-r * 0.7} ${r * 0.7}A${r} ${r} 0 0 0 ${r * 0.7} ${-r * 0.7}Z`} fill={shade} />
        <circle r={r * 0.42} fill={FRAME} {...ink} />
      </g>
    </g>
  );
}

export const scenes: Record<string, ReactNode> = {
  schemes: (
    <>
      <Paper x={62} y={112} r={-16} />
      <Paper x={122} y={104} r={-6} />
      <Paper x={262} y={114} r={13} />
      <g className="lift">
        <g transform="translate(194 84)">
          <Paper x={0} y={0}>
            <path d="m-16 4 12 13 24-30" fill="none" stroke="#000" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m-16 4 12 13 24-30" fill="none" stroke="#7fc01a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </Paper>
        </g>
        <path d="M194-30V22" stroke="#000" strokeWidth="24" /><path d="M194-30V22" stroke={FRAME} strokeWidth="14" />
        <g transform="translate(194 36) scale(.72)"><Claw /></g>
      </g>
      <Glint x={252} y={40} />
    </>
  ),
  savi: (
    <>
      <path d="M26 112H118L134 126 122 158H40L30 172 30 156 18 148Z" fill="#fff" {...ink} />
      <path d="M38 128H104M38 142H84" fill="none" {...thin} />
      <g className="bob">
        <path d="M92 20L134 28 156 8 176 26 218 8 226 30 288 24 276 52 306 72 276 86 284 116 236 104 214 128 192 108 150 118 146 98 98 100 112 74 82 56 110 46Z" fill="#ffce4a" {...ink} />
        <path d="M112 74L276 52 306 72 276 86 284 116 236 104 214 128 192 108 150 118 146 98 98 100Z" fill="#f0a020" />
        <path d="M92 20L134 28 156 8 176 26 218 8 226 30 288 24 276 52 306 72 276 86 284 116 236 104 214 128 192 108 150 118 146 98 98 100 112 74 82 56 110 46Z" fill="none" {...ink} />
        <text x="194" y="86" textAnchor="middle" fontSize="58" className="dela" fill="#fff" stroke="#000" strokeWidth="11" strokeLinejoin="round" style={{ paintOrder: "stroke" }}>SaVi</text>
      </g>
      <Glint x={56} y={52} s={0.9} />
    </>
  ),
  compliance: (
    <>
      <g transform="translate(158 120) skewX(-14)">
        <path d="M-104-34H104V48H-104Z" fill="#fff" {...ink} />
        <path d="M-104 30H104V48H-104Z" fill={LAV} />
        <path d="M-104-34H104V48H-104Z" fill="none" {...ink} />
        {[-16, 4, 24].map((y) => (
          <g key={y}><path d={`M-88 ${y - 5}h11v11h-11z`} fill="#b9f24a" {...thin} /><path d={`M-64 ${y}h${y === 4 ? 60 : 78}`} {...thin} /></g>
        ))}
        <circle cx="66" cy="8" r="24" fill="none" stroke="#dc2f22" strokeWidth="6" />
        <path d="M55 8l8 9 15-18" fill="none" stroke="#dc2f22" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="stamp">
        <path d="M230-30V20" stroke="#000" strokeWidth="24" /><path d="M230-30V20" stroke={FRAME} strokeWidth="14" />
        <path d="M214 46H246V74L256 88H204L214 74Z" fill="#f0442e" {...ink} />
        <path d="M234 46H246V74L256 88H234Z" fill="#b3261a" />
        <path d="M214 46H246V74L256 88H204L214 74Z" fill="none" {...ink} />
        <g transform="translate(230 30) scale(.62)"><Claw /></g>
      </g>
    </>
  ),
  workflows: (
    <>
      <Gear x={74} y={58} r={32} fill="#6cc8ff" shade="#3a9be4" />
      <Gear x={139} y={36} r={20} fill="#ffce4a" shade="#f0a020" reverse />
      <path d="M18 130H302A17 17 0 0 1 302 166H18A17 17 0 0 1 18 130Z" fill={FRAME} {...ink} />
      {[30, 82, 134, 186, 238, 290].map((x) => <circle key={x} cx={x} cy="148" r="9" fill={LAV} {...thin} />)}
      <g className="convey">
        {[["#b9f24a", "#7fc01a", 120], ["#fff", LAV, 186], ["#ffce4a", "#f0a020", 252]].map(([c, d, x]) => (
          <g key={x} transform={`translate(${x} 84)`}>
            <path d="M0 0H44V44H0Z" fill={c as string} {...ink} /><path d="M44 0V44H12Z" fill={d as string} /><path d="M0 0H44V44H0Z" fill="none" {...ink} />
            <path d="m12 22 8 9 14-17" fill="none" {...ink} />
          </g>
        ))}
      </g>
      <path d="M190 52H284M214 34H300" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  arm: (
    <>
      <path d="M-900 14H1300" stroke="#000" strokeWidth="14" /><path d="M-900 12H1300" stroke="#8d88b5" strokeWidth="5" />
      <g className="sway" style={{ transformOrigin: "92px 20px" }}>
        <path d="M92 36Q70 130 168 112Q220 130 236 86" fill="none" {...ink} />
        <g transform="translate(150 118) rotate(-32) scale(.5 .66)"><LowerArm /></g>
        <g transform="translate(92 34) rotate(55) scale(.52 .7)"><UpperArm /></g>
        <g transform="translate(236 72) scale(.8)"><Claw /></g>
        <g transform="translate(236 114)">
          <circle r="31" fill="#ff7b5c" {...ink} /><path d="M-22 22A31 31 0 0 0 22-22Q18 18-22 22Z" fill="#dc4a30" /><path d="M-17-12Q-12-20-4-21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(92 18) scale(.82)"><Carriage /></g>
      <Glint x={286} y={62} />
    </>
  ),
  training: (
    <>
      {[["#fff", LAV, 40, 40], ["#ffce4a", "#f0a020", 118, 132]].map(([c, d, y, x], i) => (
        <g key={i} className={i ? "dash-fast" : "dash-slow"}>
          <path d={`M${(x as number) - 24} ${y}H${i ? -20 : -20}M${(x as number) - 12} ${(y as number) + 18}H${i ? 10 : -30}M${(x as number) - 24} ${(y as number) + 36}H-20`} stroke="#fff" strokeWidth={i ? 8 : 5} strokeLinecap="round" />
          <g transform={`translate(${x} ${(y as number) - 14}) skewX(-12)`}>
            <path d="M12-10V74M34-10V74M56-10V74M78-10V74M-10 10H100M-10 32H100M-10 54H100" {...ink} />
            <path d="M0 0H90V64H0Z" fill={c as string} {...ink} /><path d="M90 0V64H22Z" fill={d as string} /><path d="M0 0H90V64H0Z" fill="none" {...ink} />
            <path d="M22 15H68V49H22Z" fill={FRAME} {...ink} />
            <text x="45" y="40" textAnchor="middle" fontSize="21" className="dela" fill="#fff">{i ? "1.3×" : "1×"}</text>
          </g>
        </g>
      ))}
      <Glint x={272} y={96} s={1.1} />
    </>
  ),
  TradeSim: (
    <>
      {[70, 110, 56, 92, 124, 78].map((w, i) => (
        <g key={i}>
          <path className="grow-x" style={{ animationDelay: `${i * -0.35}s`, transformOrigin: "154px 0" }} d={`M154 ${20 + i * 25}h${-w}l-6 17h${w + 4}z`} fill="#000" />
          <path className="grow-x" style={{ animationDelay: `${i * -0.5}s`, transformOrigin: "168px 0" }} d={`M170 ${20 + i * 25}h${206 - w - 60}l-6 17h${-(206 - w - 60)}z`} fill="#fff" {...thin} />
        </g>
      ))}
      <path d="M186 4L126 92H160L136 176L216 74H176Z" fill="#ffce4a" {...ink} /><path d="M160 92L136 176L216 74H196Z" fill="#f0a020" /><path d="M186 4L126 92H160L136 176L216 74H176Z" fill="none" {...ink} />
    </>
  ),
  "D2C AI Employee": (
    <>
      <path d="M22 20H196V78H96L74 98 76 78H22Z" fill="#fff" {...ink} /><path d="M22 64H196V78H22Z" fill={LAV} /><path d="M22 20H196V78H96L74 98 76 78H22Z" fill="none" {...ink} />
      <path d="M42 38H170M42 54H120" fill="none" {...ink} />
      <path className="dash" d="M200 50C258 50 214 96 262 116" fill="none" {...ink} strokeDasharray="9 12" />
      <path d="M132 98H292V166H132Z" fill="#fff" {...ink} /><path d="M132 98H292V114H132Z" fill={FRAME} /><path d="M238 140H292V166H238Z" fill="#ffce4a" />
      <path d="M132 114H292M132 140H292M184 98V166M238 98V166M132 98H292V166H132Z" fill="none" {...thin} />
      <Glint x={280} y={132} s={0.8} />
    </>
  ),
  "facebook-graph-mcp": (
    <>
      <path d="M62 92 160 36M62 92l98 54M160 36l98 56M160 146l98-54M160 36v110" fill="none" stroke="#000" strokeWidth="9" />
      {[[62, 92, "#ffce4a", "#f0a020"], [160, 36, "#fff", LAV], [160, 146, "#6cc8ff", "#3a9be4"], [258, 92, "#ff7b5c", "#dc4a30"]].map(([x, y, c, d], i) => (
        <g key={i} className="pulse" style={{ animationDelay: `${i * -0.4}s`, transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r="26" fill={c as string} {...ink} /><path transform={`translate(${x} ${y})`} d="M-18 18A26 26 0 0 0 18-18Z" fill={d as string} />
          <circle cx={x} cy={y} r="26" fill="none" {...ink} /><path transform={`translate(${x} ${y})`} d="M-14-9Q-10-15-3-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
  DhanMantri: (
    <>
      <circle cx="222" cy="72" r="54" fill="#ff7b5c" {...ink} /><path d="M176 100A54 54 0 0 0 268 100Z" fill="#dc4a30" />
      {[[108, 40], [88, 48], [102, 32], [62, 54], [70, 38], [36, 56], [22, 44]].map(([y, h], i) => {
        const x = 26 + i * 39;
        const up = i % 3 !== 1;
        return (
          <g key={i} className="bob" style={{ animationDelay: `${i * -0.3}s` }}>
            <path d={`M${x + 14} ${y - 15}v${h + 30}`} {...ink} />
            <path d={`M${x} ${y}h28v${h}h-28z`} fill={up ? "#fff" : FRAME} {...ink} />{up && <path d={`M${x + 28} ${y}v${h}h-16z`} fill={LAV} />}
            <path d={`M${x} ${y}h28v${h}h-28z`} fill="none" {...ink} />
          </g>
        );
      })}
      <path d="M8 172H312" {...ink} />
    </>
  ),
  Streamify: (
    <>
      <path d="M58 122V96A102 86 0 0 1 262 96V122" fill="none" stroke="#000" strokeWidth="25" /><path d="M58 122V96A102 86 0 0 1 262 96V122" fill="none" stroke="#fff" strokeWidth="14" />
      {[34, 236].map((x, i) => (
        <g key={x}><path d={`M${x} 98h50v66h-50z`} fill="#f0442e" {...ink} /><path d={`M${x + 50} 98v66h-36z`} fill="#b3261a" /><path d={`M${x} 98h50v66h-50z`} fill="none" {...ink} /><path d={`M${x + 11} 110v${i ? 16 : 22}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
      ))}
      {[48, 84, 112, 66, 94, 52].map((h, i) => (
        <path key={i} className="grow-y" style={{ animationDelay: `${i * -0.22}s`, transformOrigin: "0 164px" }} d={`M${101 + i * 20} ${164 - h}h14v${h}h-14z`} fill={i % 2 ? "#6cc8ff" : "#fff"} {...thin} />
      ))}
    </>
  ),
  WeightMate: (
    <>
      <path d="M46 156A114 114 0 0 1 274 156Z" fill="#fff" {...ink} /><path d="M160 156L252 88A114 114 0 0 1 274 156Z" fill="#f0442e" /><path d="M160 156L252 88A114 114 0 0 0 190 46Z" fill="#ffce4a" /><path d="M160 156L190 46A114 114 0 0 0 86 68Z" fill="#b9f24a" />
      <path d="M46 156A114 114 0 0 1 274 156Z" fill="none" {...ink} /><path d="M66 142l16 3M98 84l11 12M160 58v17M222 84l-11 12M254 142l-16 3" fill="none" {...ink} />
      <path className="needle" style={{ transformOrigin: "160px 150px" }} d="M152 150L160 70L168 150Z" fill="#000" />
      <circle cx="160" cy="150" r="16" fill={FRAME} {...ink} /><path d="M30 166H290" {...ink} strokeWidth={8} />
    </>
  ),
  postbox: (
    <>
      <path d="M-900 14H1300" stroke="#000" strokeWidth="14" /><path d="M-900 12H1300" stroke="#8d88b5" strokeWidth="5" />
      <path d="M206 172V88A44 44 0 0 1 294 88V172Z" fill="#f0442e" {...ink} /><path d="M262 172V48A44 44 0 0 1 294 88V172Z" fill="#b3261a" />
      <path d="M206 172V88A44 44 0 0 1 294 88V172Z" fill="none" {...ink} /><path d="M198 88H302V102H198Z" fill="#f0442e" {...ink} /><path d="M190 166H310V178H190Z" fill={FRAME} {...ink} />
      <path d="M220 74H266" stroke="#000" strokeWidth="11" /><path d="M222 118H262V148H222Z" fill="#fff" {...thin} /><path d="M230 128H254M230 138H246" {...thin} />
      <g className="post">
        <g transform="translate(64 34) rotate(62) scale(.42 .6)"><UpperArm /></g>
        <g transform="translate(103 108) rotate(-46) scale(.42 .56)"><LowerArm /></g>
        <g transform="translate(161 48)">
          <path d="M8-2H66V36H8Z" fill="#fff" {...ink} /><path d="M8 26H66V36H8Z" fill={LAV} /><path d="M8-2L37 19L66-2M8-2H66V36H8Z" fill="none" {...ink} />
          <g transform="rotate(-90) scale(.44)"><Claw /></g>
        </g>
      </g>
      <g transform="translate(64 18) scale(.7)"><Carriage /></g>
    </>
  ),
};

/** The drawing, on focus lines. Text never sits on top of these. */
export default function Scene({ name, colour, className = "" }: { name: string; colour: string; className?: string }) {
  return (
    <div className={`${colour} rays overflow-hidden ${className}`}>
      <svg viewBox="0 0 320 180" className="h-full w-full overflow-visible" aria-hidden="true">{scenes[name]}</svg>
    </div>
  );
}
