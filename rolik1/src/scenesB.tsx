import React from "react";
import {AbsoluteFill, random} from "remotion";
import {Backdrop, C, Cup, HEAD, inOut, MONO, shake, sp, Stamp, Svg, tw, useT, W} from "./lib";

const N = 130;
const PTS = new Array(N).fill(0).map((_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const LINKS: [number, number][] = [];
PTS.forEach((p, i) => PTS.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.36) LINKS.push([i, j]); }));
const Globe: React.FC<{t: number; r: number; x: number; y: number; line: string; dot: string}> = ({t, r, x, y, line, dot}) => {
  const a = t * 0.8, ca = Math.cos(a), sa = Math.sin(a);
  const pr = PTS.map(([px, py, pz]) => ({x: x + (px * ca + pz * sa) * r, y: y + (py * 0.94 - (pz * ca - px * sa) * 0.34) * r, z: (pz * ca - px * sa) * 0.94 + py * 0.34}));
  return (
    <>
      {LINKS.map(([i, j]) => <line key={`${i}-${j}`} x1={pr[i].x} y1={pr[i].y} x2={pr[j].x} y2={pr[j].y} stroke={line} strokeWidth={3} opacity={0.1 + 0.5 * Math.max(0, (pr[i].z + 1) / 2) ** 2} />)}
      {pr.map((p, i) => {
        const hot = (t * 1.6 + random(`h${i}`) * 5) % 5 < 0.6;
        return <circle key={i} cx={p.x} cy={p.y} r={(hot ? 13 : 6) * (0.6 + 0.4 * p.z)} fill={hot ? C.orange : dot} opacity={0.25 + 0.75 * Math.max(0, (p.z + 1) / 2)} />;
      })}
    </>
  );
};

/** 27.95–30.5 с. Точка разворачивается и раскрывается в сеть. */
export const NetScene = () => {
  const t = useT();
  const turn = W("команда"), net = W("интернет") - 0.3;
  const p = tw(t, turn - 0.25, W("разворачивается") + 0.55, 0, 1, inOut);
  const fade = tw(t, net - 0.05, net + 0.25, 1, 0);
  const r = 400 * sp(t, net, 8, 9);
  return (
    <>
      <Backdrop glow="#2456a8" dots="#7fb2ff" />
      <Svg>
        <g opacity={fade}>
          <path d="M340 340 V800 A200 200 0 0 0 740 800 V420" fill="none" stroke={C.cream} strokeWidth={8} strokeDasharray="6 26" strokeLinecap="round" opacity={0.35} />
          <path pathLength={1} strokeDasharray={`${p} 2`} d="M340 340 V800 A200 200 0 0 0 740 800 V420" fill="none" stroke={C.orange} strokeWidth={46} strokeLinecap="round" />
          <path d="M640 470 L740 350 L840 470" fill="none" stroke={C.orange} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.93 ? 1 : 0} />
        </g>
        {r > 0 ? <><circle cx={540} cy={690} r={r * 1.04} fill="#123066" opacity={0.75} /><Globe t={t} r={r} x={540} y={690} line="#8fb8ff" dot="#dbe8ff" /></> : null}
        {[0, 1].map((i) => { const q = tw(t, net + i * 0.18, net + 0.8 + i * 0.18); return <circle key={i} cx={540} cy={690} r={380 + q * 420} fill="none" stroke={C.orange} strokeWidth={7} opacity={q > 0 ? 1 - q : 0} />; })}
      </Svg>
    </>
  );
};

/** 30.5–35 с. Бейдж с именем Oak: занято, буквы перебираются. */
export const RenameScene = () => {
  const t = useT();
  const taken = W("занято"), ren = W("переименовывают"), java = W("Java");
  let label = "Oak";
  if (t > ren) label = "Oak".slice(0, Math.max(0, 3 - Math.floor((t - ren) / 0.1)));
  if (t > ren + 0.4) label = "Java".split("").map((c, i) => (t > java - 0.45 + i * 0.1 ? c : "ABCDEFGHKLMNPQRSTUXYZ"[Math.floor(random(`${i}-${Math.floor(t * 14)}`) * 21)])).join("");
  const wipe = tw(t, ren - 0.25, ren);
  return (
    <>
      <Backdrop glow="#ffb06a" dots={C.orange} />
      <AbsoluteFill style={{translate: `${shake(t, taken + 0.05)}px 0px`, scale: String(tw(t, W("Так"), java, 1, 1.1, inOut)), transformOrigin: "540px 690px"}}>
        <Svg>
          <g transform={`rotate(${tw(t, 30.5, 31.6, 11, 0) * Math.cos((t - 30.5) * 6)} 540 -40)`}>
            <path d="M540 -200 V430" stroke={C.ink} strokeWidth={16} /><rect x={500} y={410} width={80} height={60} rx={14} fill="#8a6a4a" />
            <rect x={174} y={474} width={760} height={470} rx={50} fill="#d9b98c" /><rect x={160} y={456} width={760} height={470} rx={50} fill={C.orange} />
            <text x={540} y={546} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={50} fill={C.ink}>МЕНЯ ЗОВУТ</text>
            <rect x={190} y={590} width={700} height={300} rx={30} fill={C.paper} />
            <text x={540} y={808} textAnchor="middle" fontFamily={t > ren + 0.4 ? MONO : HEAD} fontWeight={800} fontSize={190} fill={C.ink}>{label}</text>
            {t > ren ? <rect x={(label === "" ? 540 : 540 + label.length * 62) - 4} y={660} width={12} height={170} fill={C.orange} opacity={Math.floor(t * 5) % 2} /> : null}
          </g>
        </Svg>
        {wipe < 1 ? <AbsoluteFill style={{opacity: 1 - wipe, translate: `0px ${wipe * 260}px`}}><Stamp at={taken + 0.05} text="ЗАНЯТО" x={620} y={890} size={104} /></AbsoluteFill> : null}
      </AbsoluteFill>
    </>
  );
};

/** 35–36 с. Java: чашка на полный экран. */
export const JavaScene = () => {
  const t = useT();
  const j = W("Java");
  return (
    <>
      <Backdrop glow="#ffc06a" dots={C.ink} />
      <Svg>
        <g opacity={0.2}>{new Array(20).fill(0).map((_, i) => <path key={i} d="M0 0 L-90 -1500 H90 Z" fill={C.cream} transform={`translate(540 700) rotate(${i * 18 + t * 14})`} />)}</g>
        <Cup x={530} y={850} s={1.42 * sp(t, j - 0.08, 9, 12)} body={C.paper} coffee="#4a2411" steam={C.paper} t={t} steamAt={j + 0.05} />
        <text x={540} y={1090} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={200 * sp(t, j, 9, 13) + 0.1} fill={C.ink}>Java</text>
      </Svg>
    </>
  );
};

/** 36–40.7 с. Календарь 23 мая 1995, затем показ миру в окне браузера. */
export const DateScene = () => {
  const t = useT();
  const d = W("23"), m = W("мая"), y = W("1995"), show = W("показывают") - 0.15, world = W("миру");
  const flip = tw(t, d - 0.1, d + 0.25, 0, 1, inOut);
  const up = tw(t, show, show + 0.45, 0, 1, inOut);
  return (
    <>
      <Backdrop glow="#ffc58a" dots={C.orange} />
      <Svg>
        <g transform={`translate(540 ${680 - 285 * up}) scale(${1 - 0.6 * up})`}>
          <rect x={-326} y={-356} width={680} height={760} rx={54} fill="#dcc09a" /><rect x={-340} y={-380} width={680} height={760} rx={54} fill={C.paper} />
          <path d="M-340 -196 V-326 Q-340 -380 -286 -380 H286 Q340 -380 340 -326 V-196 Z" fill={C.red} />
          {[-190, 190].map((x) => <rect key={x} x={x - 15} y={-430} width={30} height={104} rx={15} fill={C.ink} />)}
          <text y={-246} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={92} fill={C.paper} opacity={tw(t, m - 0.04, m + 0.12)} transform={`translate(0 ${tw(t, m - 0.04, m + 0.2, 40, 0)})`}>МАЙ</text>
          <text y={110} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={330} fill={C.ink}>{flip > 0.5 ? 23 : 22}</text>
          <text y={300} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={118} fill={C.orange} letterSpacing={6}>{"1995".slice(0, Math.max(0, Math.floor((t - y) / 0.13) + 1))}</text>
          {flip > 0 && flip < 1 ? <g transform={`translate(0 -190) scale(1 ${Math.max(0.01, 1 - flip)})`}><path d="M-340 0 H340 V570 H-340 Z" fill="#f1e2c8" /><text y={300} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={330} fill={C.ink}>22</text></g> : null}
        </g>
        {t > show ? (
          <g transform={`translate(540 860) scale(${sp(t, show, 11, 12) * (1 + 0.03 * sp(t, world))})`}>
            {[0, 1, 2].map((i) => { const q = tw(t, world + i * 0.13, world + 0.9 + i * 0.13); return <rect key={i} x={-400 - q * 130} y={-270 - q * 50} width={800 + q * 260} height={540 + q * 100} rx={30 + q * 90} fill="none" stroke={C.orange} strokeWidth={10} opacity={q > 0 ? 1 - q : 0} />; })}
            <rect x={-400} y={-270} width={800} height={540} fill="#c9c4ba" stroke={C.ink} strokeWidth={8} /><rect x={-388} y={-258} width={776} height={56} fill={C.navy} />
            <text x={-368} y={-219} fontFamily={MONO} fontWeight={700} fontSize={32} fill="#fff">WWW</text>
            {[250, 302, 354].map((x) => <rect key={x} x={x - 18} y={-248} width={36} height={36} fill="#c9c4ba" stroke={C.ink} strokeWidth={4} />)}
            <rect x={-376} y={-190} width={752} height={446} fill="#fff" stroke="#8a857c" strokeWidth={5} />
            <Cup x={-10} y={222} s={1.02 + 0.03 * Math.sin(t * 8)} body={C.orange} coffee="#4a2411" steam={C.ink} t={t} steamAt={show + 0.35} />
            <path d="M0 0 V52 L13 40 L22 62 L33 57 L24 36 L42 35 Z" fill="#fff" stroke={C.ink} strokeWidth={5} transform={`translate(${tw(t, show + 0.4, world, 320, 120)} ${tw(t, show + 0.4, world, 210, 90)}) scale(1.5)`} />
          </g>
        ) : null}
      </Svg>
    </>
  );
};

type Block = {x: number; y: number; z: number; k: "grass" | "dirt" | "wood" | "leaf" | "cup"; o: number};
const BLOCKS: Block[] = [];
for (let z = 0; z < 2; z++) for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) if (z === 1 || x === 4 || y === 4) BLOCKS.push({x, y, z, k: z ? "grass" : "dirt", o: z * 0.55 + (x + y) * 0.045});
for (let z = 2; z < 5; z++) BLOCKS.push({x: 1, y: 1, z, k: "wood", o: 1.05 + (z - 2) * 0.11});
for (let z = 4; z < 6; z++) for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) if (!(z === 4 && x === 1 && y === 1)) BLOCKS.push({x, y, z, k: "leaf", o: 1.35 + (z - 4) * 0.25 + (x + y) * 0.04});
BLOCKS.push({x: 1, y: 1, z: 6, k: "leaf", o: 1.85});
BLOCKS.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);
const TONES = {grass: ["#7cc04f", "#8a5a34", "#6f4628"], dirt: ["#9a6a40", "#8a5a34", "#6f4628"], wood: ["#a87a4a", "#7a5230", "#5f3f24"], leaf: ["#58a84a", "#43893a", "#34702f"], cup: ["", "", ""]};
const U = 76, H = 82;
/** 40.7–43.85 с. Мир собирается из блоков. */
export const BlocksScene = () => {
  const t = useT();
  const s = W("позже") - 0.15;
  return (
    <>
      <Backdrop glow="#ffffff" dots="#ffffff" y={500} />
      <Svg>
        {[[150, 330, 1.2], [760, 270, 1], [560, 420, 0.7]].map(([x, y, k], i) => <g key={i} fill="#fff" opacity={0.85} transform={`translate(${x + (t - 40.6) * 26 * k} ${y}) scale(${k})`}><rect width={200} height={44} /><rect x={40} y={-40} width={110} height={44} /></g>)}
        <g transform={`translate(540 ${705 + 12 * Math.sin(t * 2.2)})`}>
          {BLOCKS.map((b, i) => {
            const at = s + b.o;
            if (t < at) return null;
            const fall = tw(t, at, at + 0.2, -560, 0, (n) => n * n);
            const [top, left, right] = TONES[b.k];
            return (
              <g key={i} transform={`translate(${(b.x - b.y) * U} ${(b.x + b.y) * U * 0.5 - b.z * H + fall})`}>
                <path d={`M0 0 L${U} ${U / 2} L0 ${U} L${-U} ${U / 2} Z`} fill={top} stroke={top} strokeWidth={1.5} />
                <path d={`M${-U} ${U / 2} L0 ${U} V${U + H} L${-U} ${U / 2 + H} Z`} fill={left} stroke={left} strokeWidth={1.5} />
                <path d={`M${U} ${U / 2} L0 ${U} V${U + H} L${U} ${U / 2 + H} Z`} fill={right} stroke={right} strokeWidth={1.5} />
                {b.k === "grass" ? <><path d={`M${-U} ${U / 2} L0 ${U} V${U + 24} L${-U} ${U / 2 + 24} Z`} fill="#69a843" /><path d={`M${U} ${U / 2} L0 ${U} V${U + 24} L${U} ${U / 2 + 24} Z`} fill="#568f37" /></> : null}
                {[0, 1, 2, 3].map((k) => {
                  const u = Math.floor(random(`u${i}${k}`) * 4) / 4, v = Math.floor(random(`v${i}${k}`) * 4) / 4, q = 0.25;
                  const P = (a: number, c: number) => `${(a - c) * U} ${((a + c) * U) / 2}`;
                  const L = (a: number, c: number) => `${(a - 1) * U} ${U / 2 + (a * U) / 2 + (c * 0.7 + 0.3) * H}`;
                  return <g key={k} fill="#000" opacity={0.1}><path d={`M${P(u, v)} L${P(u + q, v)} L${P(u + q, v + q)} L${P(u, v + q)} Z`} /><path d={`M${L(u, v)} L${L(u + q, v)} L${L(u + q, v + q)} L${L(u, v + q)} Z`} /></g>;
                })}
              </g>
            );
          })}
        </g>
      </Svg>
    </>
  );
};

/** 43.85–50 с. Рейтинг TIOBE, декабрь 2026: Python, C, Java. */
export const RankScene = () => {
  const t = useT();
  const third = W("третьем"), tiobe = W("tiobe");
  const cols = [{n: 2, name: "C", h: 400, x: 262, at: 46.0}, {n: 1, name: "Python", h: 520, x: 540, at: 45.85}, {n: 3, name: "Java", h: 300, x: 818, at: third - 0.1}];
  return (
    <>
      <Backdrop glow="#8a3d12" dots={C.orange} />
      <Svg>
        <g transform={`translate(540 ${tw(t, 45.8, 46.3, 620, 330, inOut)}) scale(${tw(t, 45.8, 46.3, 1.5, 0.8, inOut) * sp(t, W("декабрь") - 0.1)})`}>
          <rect x={-300} y={-66} width={600} height={132} rx={66} fill={C.cream} /><text y={20} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill={C.ink}>{`ДЕКАБРЬ${t > W("2026") ? " 2026" : ""}`}</text>
        </g>
        <text x={540} y={468} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={58 * sp(t, tiobe) + 0.1} fill={C.gold}>TIOBE</text>
        {cols.map((c) => {
          const g = tw(t, c.at, c.at + 0.5), hot = c.n === 3, h = c.h * g;
          return g > 0 ? (
            <g key={c.n} transform={`translate(${c.x} 1120)`}>
              <rect x={-126} y={-h} width={252} height={h} rx={26} fill={hot ? C.orange : "#4a3222"} />
              <text y={-h + 150} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={130} fill={hot ? C.ink : "#a98a6c"} opacity={g > 0.6 ? 1 : 0}>{c.n}</text>
              {hot ? null : <text y={-h - 30} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={48} fill="#cdb294">{c.name}</text>}
              {hot ? <><text y={-40} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={58} fill={C.ink} opacity={g}>Java</text><Cup x={-8} y={-h - 14 + tw(t, third + 0.15, third + 0.4, -700, 0, (n) => n * n)} s={0.66} body={C.paper} coffee="#4a2411" steam={C.paper} t={t} steamAt={third + 0.45} /></> : null}
            </g>
          ) : null;
        })}
        <path d="M110 1122 H970" stroke={C.cream} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      </Svg>
    </>
  );
};

const type = (s: string, t: number, a: number, b: number) => s.slice(0, Math.max(0, Math.round(((t - a) / (b - a)) * s.length)));
/** 50–54.9 с. Код продолжается после отказа. */
export const CodeScene = () => {
  const t = useT();
  const learn = W("учится"), no = W("отказа"), again = W("хочет");
  const rows = [
    {text: type("учиться();", t, learn, learn + 0.6), color: C.cream, at: learn},
    {text: type("отказ();", t, W("после"), no + 0.05), color: "#ff6a5f", at: W("после")},
    {text: type("ещёРаз();", t, again - 0.05, again + 0.55), color: C.orange, at: again - 0.05},
  ];
  const active = t > again - 0.1 ? 2 : t > W("после") - 0.1 ? 1 : 0;
  const plane = tw(t, 50.05, 50.95, 0, 1, inOut);
  const win = again + 0.6;
  return (
    <>
      <Backdrop glow="#a04a14" dots={C.orange} alpha={0.45 + 0.3 * tw(t, win - 0.2, win + 0.2)} />
      <Svg>
        <g transform={`translate(${540 + shake(t, no + 0.05, 16)} ${tw(t, 50.15, 50.75, 1500, 700)}) scale(${1 + 0.025 * sp(t, win)})`}>
          <rect x={-410} y={-300} width={850} height={640} rx={44} fill="#000" opacity={0.35} />
          <rect x={-420} y={-320} width={840} height={640} rx={44} fill="#2b1a10" stroke={t > win ? C.orange : "#5a3a24"} strokeWidth={7} />
          {[C.red, C.gold, C.leaf].map((c, i) => <circle key={c} cx={-366 + i * 46} cy={-264} r={15} fill={c} />)}
          <text x={0} y={-250} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#b9987a">Life.java</text>
          <path d="M-420 -212 H420" stroke="#5a3a24" strokeWidth={5} />
          <rect x={-416} y={-172 + active * 150} width={832} height={124} fill="#fff" opacity={0.05} />
          {rows.map((r, i) => (
            <g key={i} transform={`translate(0 ${-82 + i * 150})`}>
              <text x={-376} fontFamily={MONO} fontWeight={600} fontSize={52} fill="#7a5a42">{i + 1}</text>
              <text x={-296} fontFamily={MONO} fontWeight={800} fontSize={88} fill={r.color}>{r.text}</text>
              {i === active ? <rect x={-290 + r.text.length * 52.8} y={-72} width={10} height={92} fill={C.cream} opacity={Math.floor(t * 4) % 2 ? 0.25 : 1} /> : null}
            </g>
          ))}
        </g>
        {plane < 1 ? <path d="M-90 10 L100 -70 L40 90 L6 34 Z M6 34 L100 -70" fill={C.orange} stroke={C.paper} strokeWidth={8} strokeLinejoin="round" transform={`translate(${-120 + plane * 1400} ${1050 - plane * 900}) rotate(-12) scale(1.5)`} /> : null}
      </Svg>
    </>
  );
};
