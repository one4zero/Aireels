import React from "react";
import {AbsoluteFill, random, useCurrentFrame} from "remotion";
import {Backdrop, C, FallingLeaves, Glyph, HEAD, inOut, MONO, OAK_LEAF, shake, sp, Stamp, Svg, tw, useT, W} from "./lib";

/** 0–3.2 с. Хук: телевизор показывает сигнал, получает отказ и гаснет. */
export const TvScene = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const no = W("отвергло"), off = W("телевидение") + 0.12;
  const zoom = tw(t, 0, 1.2, 1.3, 1) + (t > no ? 0.03 * Math.exp(-6 * (t - no)) : 0);
  const v = tw(t, off, off + 0.16, 1, 0.012, inOut);
  const h = tw(t, off + 0.16, off + 0.34, 1, 0, inOut);
  const glow = t < off ? 1 : tw(t, off, off + 0.3, 1, 0);
  const drop = tw(t, off + 0.55, off + 1.2, 0, 160, (n) => n * n);
  return (
    <>
      <Backdrop glow="#7a3510" dots={C.orange} alpha={0.25 + 0.5 * glow} />
      <AbsoluteFill style={{scale: String(zoom), translate: `${shake(t, no)}px ${drop}px`, transformOrigin: "540px 720px"}}>
        <Svg>
          <defs>
            <clipPath id="scr"><rect x={196} y={468} width={520} height={440} rx={64} /></clipPath>
            <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0662b" /><stop offset="1" stopColor="#7c3a16" /></linearGradient>
          </defs>
          <g stroke="#e9c9a0" strokeWidth={12} strokeLinecap="round"><path d="M500 410 L330 268 M560 410 L742 258" /></g>
          <circle cx={330} cy={268} r={17} fill="#e9c9a0" /><circle cx={742} cy={258} r={17} fill="#e9c9a0" />
          <path d="M270 1000 L226 1096 M810 1000 L854 1096" stroke="#59290f" strokeWidth={30} strokeLinecap="round" />
          <rect x={130} y={400} width={820} height={612} rx={70} fill="url(#wood)" />
          <rect x={150} y={418} width={780} height={576} rx={56} fill="none" stroke="#e39a5c" strokeWidth={4} opacity={0.5} />
          <rect x={172} y={444} width={568} height={488} rx={84} fill="#2a1409" />
          <rect x={196} y={468} width={520} height={440} rx={64} fill="#120c0a" />
          <g clipPath="url(#scr)">
            <g transform={`translate(456 688) scale(${h} ${v}) translate(-456 -688)`} opacity={h > 0 ? 1 : 0}>
              <rect x={190} y={460} width={540} height={460} fill={t > off ? "#fff3dc" : "#3b1a0a"} />
              {t < off ? new Array(330).fill(0).map((_, i) => {
                const strong = t > no ? 0.75 : 0.32;
                return <rect key={i} x={196 + (i % 22) * 24} y={468 + Math.floor(i / 22) * 30} width={24} height={30} fill="#ffd9a8" opacity={random(`n${i}-${Math.floor(frame / 2)}`) * strong} />;
              }) : null}
              {t < off ? <Glyph x={456 + (random(`g${Math.floor(frame / 3)}`) - 0.5) * (t > no ? 60 : 8)} y={688} size={250 + 14 * Math.sin(t * 9)} color="#ff8a2e" /> : null}
              {t < off ? <rect x={190} y={440 + ((t * 420) % 520)} width={540} height={46} fill="#fff" opacity={0.13} /> : null}
            </g>
          </g>
          <path d="M236 540 Q250 500 300 496" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.35} />
          {[560, 690].map((y, i) => (
            <g key={y} transform={`translate(842 ${y}) rotate(${i ? 40 : tw(t, 0, 1.3, -80, 70)})`}><circle r={46} fill="#2a1409" /><circle r={36} fill="#e9c9a0" /><rect x={-5} y={-36} width={10} height={34} fill="#2a1409" /></g>
          ))}
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={796} y={792 + i * 26} width={92} height={10} rx={5} fill="#2a1409" />)}
        </Svg>
        <Stamp at={no + 0.1} text="ОТКАЗ" x={540} y={700} size={150} />
      </AbsoluteFill>
    </>
  );
};

/** 3.2–6.6 с. Телефон опускается в карман джинсов. */
export const PocketScene = () => {
  const t = useT();
  const inn = W("лежит");
  const y = 640 + tw(t, 3.2, 3.9, 700, 0) + tw(t, inn, W("кармане") + 0.2, 0, 330, inOut) + 10 * Math.sin(t * 3);
  const rot = tw(t, 3.2, inn + 0.4, -13, 0, inOut) + 4 * Math.sin(t * 2.2) * tw(t, inn, inn + 0.4, 1, 0);
  const pocket = tw(t, inn - 0.35, inn + 0.15, 900, 0);
  const pulse = (t * 1.3) % 1;
  return (
    <>
      <AbsoluteFill style={{background: "repeating-linear-gradient(58deg, #ffffff0d 0px, #ffffff0d 3px, transparent 3px, transparent 10px), linear-gradient(#35608f, #1c3a5e)"}} />
      <Svg>
        <g transform={`translate(540 ${y}) rotate(${rot}) scale(${sp(t, 3.25, 9, 10)})`}>
          <circle r={210 + pulse * 260} fill="none" stroke={C.orange} strokeWidth={8} opacity={0.7 * (1 - pulse)} />
          <rect x={-170} y={-340} width={340} height={680} rx={54} fill="#120c0a" stroke="#f3dfc2" strokeWidth={9} />
          <rect x={-146} y={-314} width={292} height={628} rx={34} fill="#3b1a0a" />
          <rect x={-46} y={-296} width={92} height={22} rx={11} fill="#120c0a" />
          <circle cy={-40} r={118} fill={C.orange} opacity={0.2 + 0.1 * Math.sin(t * 6)} />
          <Glyph x={0} y={-40} size={150} />
          {[90, 132, 174].map((yy, i) => <rect key={yy} x={-104} y={yy} width={[208, 150, 180][i] * tw(t, 3.6 + i * 0.15, 4.2 + i * 0.15)} height={17} rx={8} fill="#f3dfc2" opacity={0.5} />)}
        </g>
        <g transform={`translate(0 ${pocket})`}>
          <path d="M210 850 L870 850 L870 1330 L540 1470 L210 1330 Z" fill="#2a5078" stroke="#1a3452" strokeWidth={10} strokeLinejoin="round" />
          <path d="M210 850 H870 V920 H210 Z" fill="#23466b" />
          <path d="M232 936 H848 M234 872 H846 M234 940 V1314 L540 1444 L846 1314 V940" fill="none" stroke="#ff9d4d" strokeWidth={7} strokeDasharray="22 13" />
          {[[232, 872], [848, 872]].map(([x, yy]) => <g key={x}><circle cx={x} cy={yy} r={21} fill="#c77a3a" /><circle cx={x} cy={yy} r={9} fill="#7c3a16" /></g>)}
        </g>
      </Svg>
    </>
  );
};

const Chip: React.FC<{x: number; y: number; s: number; t: number; at: number}> = ({x, y, s, t, at}) => {
  const p = ((t - at) * 1.4) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {t > at ? <rect x={-60 - p * 60} y={-48 - p * 60} width={120 + p * 120} height={96 + p * 120} rx={20 + p * 40} fill="none" stroke={C.orange} strokeWidth={8} opacity={1 - p} /> : null}
      <rect x={-60} y={-48} width={120} height={96} rx={18} fill={C.gold} />
      <path d="M-60 -16 H-26 V16 H-60 M60 -16 H26 V16 H60 M0 -48 V-22 M0 48 V22" stroke="#8a5a12" strokeWidth={5} fill="none" />
      <g opacity={tw(t, at, at + 0.25)}><rect x={-34} y={-26} width={68} height={52} rx={12} fill={C.ink} /><Glyph x={0} y={0} size={36} /></g>
    </g>
  );
};
/** 6.6–9.4 с. Сим-карта и банковская карта. */
export const CardsScene = () => {
  const t = useT();
  const a = W("Прямо") - 0.15, b = W("банковской") - 0.15;
  const up = tw(t, b, b + 0.5, 0, 1);
  const s1 = sp(t, a, 9, 11), s2 = sp(t, b, 9, 11);
  return (
    <>
      <Backdrop glow="#ffb06a" dots={C.orange} />
      <Svg>
        <g transform={`translate(${540 - 150 * up} ${690 - 200 * up}) rotate(${-8 + 5 * Math.sin(t * 1.8) - 6 * up}) scale(${s1 * (1.25 - 0.38 * up)})`}>
          <path d="M-190 -250 H90 L190 -150 V220 Q190 250 160 250 H-160 Q-190 250 -190 220 Z" transform="translate(14 20)" fill="#d9b98c" />
          <path d="M-190 -220 Q-190 -250 -160 -250 H90 L190 -150 V220 Q190 250 160 250 H-160 Q-190 250 -190 220 Z" fill={C.espresso} />
          <text x={-146} y={-160} fontFamily={HEAD} fontWeight={800} fontSize={62} fill={C.cream}>SIM</text>
          <Chip x={0} y={50} s={1.75} t={t} at={W("симке")} />
        </g>
        <g transform={`translate(${tw(t, b, b + 0.5, 1250, 560)} 860) rotate(${tw(t, b, b + 0.7, 24, 5) + 2 * Math.sin(t * 2)}) scale(${0.9 + 0.12 * s2})`}>
          <rect x={-316} y={-184} width={660} height={410} rx={44} fill="#c9562a" opacity={0.35} />
          <rect x={-330} y={-206} width={660} height={410} rx={44} fill={C.orange} />
          <path d="M-330 60 Q0 -120 330 90 V160 Q330 204 286 204 H-286 Q-330 204 -330 160 Z" fill="#ff9440" />
          <Chip x={-206} y={-60} s={1.15} t={t} at={W("банковской") + 0.15} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-104 + i * 24} ${-92 - i * 10} Q${-80 + i * 26} -60 ${-104 + i * 24} ${-28 + i * 10}`} fill="none" stroke={C.cream} strokeWidth={9} strokeLinecap="round" />)}
          <text x={-280} y={86} fontFamily={MONO} fontWeight={700} fontSize={50} letterSpacing={5} fill={C.cream}>•••• •••• ••••</text>
          <rect x={-280} y={128} width={220} height={20} rx={10} fill={C.cream} opacity={0.7} />
          <circle cx={210} cy={130} r={42} fill={C.cream} opacity={0.9} /><circle cx={262} cy={130} r={42} fill={C.espresso} opacity={0.75} />
        </g>
      </Svg>
    </>
  );
};

/** 9.4–11.6 с. Счётчик лет отматывает назад до 1991. */
export const YearScene = () => {
  const t = useT();
  const p = tw(t, 9.45, 10.75, 0, 1, (n) => 1 - Math.pow(1 - n, 3));
  const land = 10.75;
  const year = 2026 - 35 * p;
  const pos = [3, 2, 1, 0].map((e) => {
    const unit = Math.pow(10, e), low = year % unit;
    return Math.floor(year / unit) + (e === 0 ? year % 1 : low > unit - 1 ? low - (unit - 1) : 0);
  });
  return (
    <>
      <Backdrop glow="#ffb45e" dots={C.ink} />
      <Svg>
        <g transform={`translate(540 700) rotate(${-720 * p})`}>
          {new Array(60).fill(0).map((_, i) => <rect key={i} x={-5} y={-520} width={i % 5 ? 7 : 13} height={i % 5 ? 36 : 70} rx={5} fill={C.ink} opacity={i % 5 ? 0.35 : 0.8} transform={`rotate(${i * 6})`} />)}
        </g>
        <path d="M540 700 L540 260" stroke={C.cream} strokeWidth={14} strokeLinecap="round" transform={`rotate(${-1800 * p} 540 700)`} opacity={0.45} />
      </Svg>
      <div style={{position: "absolute", left: 90, width: 900, top: 530, display: "flex", justifyContent: "center", gap: 14, scale: String(1 + 0.1 * (t > land ? Math.exp(-7 * (t - land)) : 0)), translate: `${shake(t, land, 10)}px 0px`}}>
        {pos.map((v, i) => (
          <div key={i} style={{width: 208, height: 340, borderRadius: 34, overflow: "hidden", background: C.ink, position: "relative", boxShadow: "0 18px 0 #b74e08"}}>
            {[-1, 0, 1].map((o) => {
              const n = Math.floor(v) + o;
              return <div key={o} style={{position: "absolute", width: "100%", height: 340, lineHeight: "340px", textAlign: "center", top: (o - (v % 1)) * 340, fontFamily: HEAD, fontWeight: 800, fontSize: 218, color: C.cream}}>{((n % 10) + 10) % 10}</div>;
            })}
            <div style={{position: "absolute", top: 168, height: 5, width: "100%", background: "#00000066"}} />
          </div>
        ))}
      </div>
    </>
  );
};

type Branch = {x1: number; y1: number; x2: number; y2: number; w: number; d: number};
const BRANCHES: Branch[] = [], LEAVES: {x: number; y: number; r: number; s: number; c: number; d: number}[] = [];
(() => {
  const grow = (x: number, y: number, a: number, len: number, w: number, d: number, id: string) => {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    BRANCHES.push({x1: x, y1: y, x2, y2, w, d});
    if (d >= 3) for (let i = 0; i < 4; i++) {
      const r = (k: string) => random(`${id}${k}${i}`);
      LEAVES.push({x: x2 + (r("x") - 0.5) * 120, y: y2 + (r("y") - 0.5) * 110, r: r("r") * 360, s: 0.5 + r("s") * 0.45, c: Math.floor(r("c") * 4), d: d + r("d")});
    }
    if (d === 5) return;
    for (const [k, da] of [["l", -0.47], ["r", 0.47]] as const) grow(x2, y2, a + da + (random(id + k) - 0.5) * 0.3, len * (0.74 + random(id + k + "n") * 0.12), w * 0.66, d + 1, id + k);
  };
  grow(540, 932, -Math.PI / 2, 150, 62, 0, "o");
  for (let i = 0; i < 150; i++) {
    const a = random(`fa${i}`) * Math.PI * 2, q = Math.sqrt(random(`fq${i}`));
    LEAVES.push({x: 540 + Math.cos(a) * q * 330, y: 470 + Math.sin(a) * q * 185, r: random(`fr${i}`) * 360, s: 0.6 + random(`fs${i}`) * 0.5, c: Math.floor(random(`fc${i}`) * 3.4), d: 3.5 + q * 2});
  }
})();

const DEVICES: {x: number; y: number; draw: React.ReactNode}[] = [
  {x: 230, y: 440, draw: <><rect x={-70} y={-52} width={140} height={96} rx={16} /><path d="M-30 66 H30 M-30 -84 L0 -52 L30 -84" /></>},
  {x: 850, y: 440, draw: <><rect x={-48} y={-82} width={96} height={164} rx={16} /><path d="M-48 -20 H48 M-24 -56 V-40 M-24 4 V34" /></>},
  {x: 230, y: 930, draw: <><rect x={-34} y={-82} width={68} height={164} rx={26} /><circle cx={0} cy={-42} r={13} /><path d="M-10 0 H10 M-10 24 H10 M-10 48 H10" /></>},
  {x: 850, y: 930, draw: <><rect x={-66} y={-74} width={132} height={148} rx={18} /><circle cx={0} cy={14} r={38} /><path d="M-44 -50 H-20" /></>},
];
/** 11.6–18 с. Язык связывает умную технику, затем из узла вырастает дуб. */
export const OakScene = () => {
  const t = useT();
  const lang = W("придумывают"), dev = W("умной") - 0.1, oak = W("называют"), name = W("oak"), dub = W("дуб");
  const gone = tw(t, oak - 0.2, oak + 0.2, 1, 0);
  const g = (t - oak) * 4.6;
  const sun = sp(t, W("Инженеры") - 0.2, 9, 10);
  const toCenter = tw(t, lang - 0.1, lang + 0.4);
  return (
    <>
      <Backdrop glow="#2f6b45" dots={C.leaf} y={620} />
      <Svg>
        {gone > 0 ? (
          <g opacity={gone}>
            {DEVICES.map((d, i) => {
              const p = tw(t, dev + i * 0.09, dev + 0.4 + i * 0.09);
              const q = (t * 1.1 + i * 0.25) % 1;
              return (
                <g key={i}>
                  {p > 0 ? <path d={`M540 690 L${540 + (d.x - 540) * p} ${690 + (d.y - 690) * p}`} stroke={C.orange} strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" /> : null}
                  {p > 0.95 ? <circle cx={540 + (d.x - 540) * q} cy={690 + (d.y - 690) * q} r={14} fill={C.gold} /> : null}
                  <g transform={`translate(${d.x} ${d.y}) scale(${1.15 * sp(t, dev + 0.12 + i * 0.09)})`}><circle r={118} fill="#17382b" stroke={C.leaf} strokeWidth={6} /><g fill="none" stroke={C.cream} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" transform="scale(0.92)">{d.draw}</g></g>
                </g>
              );
            })}
            <g transform={`translate(540 690) scale(${sp(t, lang) * (1 + 0.04 * Math.sin(t * 7))})`}><circle r={158} fill={C.orange} /><circle r={184} fill="none" stroke={C.orange} strokeWidth={6} opacity={0.5} /><Glyph x={0} y={0} size={150} color={C.ink} /></g>
            <text x={540} y={690 - 370 * toCenter} textAnchor="middle" dominantBaseline="middle" fontFamily={HEAD} fontWeight={800} fontSize={(170 - 96 * toCenter) * sun + 0.1} fill={C.cream}>Sun</text>
          </g>
        ) : null}
        {t > oak - 0.1 ? (
          <g transform={`rotate(${0.7 * Math.sin(t * 2)} 540 960)`}>
            {BRANCHES.map((b, i) => {
              const p = Math.min(1, Math.max(0, g - b.d * 0.75));
              return p > 0 ? <path key={i} d={`M${b.x1} ${b.y1} L${b.x1 + (b.x2 - b.x1) * p} ${b.y1 + (b.y2 - b.y1) * p}`} stroke="#8a5230" strokeWidth={b.w} strokeLinecap="round" /> : null;
            })}
            {LEAVES.map((l, i) => {
              const s = sp(t, oak + l.d * 0.17, 9, 12);
              return s > 0 ? <path key={i} d={OAK_LEAF} fill={["#6fae5a", "#4f8f49", "#8fc46a", "#d99a3a"][l.c]} transform={`translate(${l.x} ${l.y}) rotate(${l.r + 8 * Math.sin(t * 2.4 + i)}) scale(${l.s * s})`} /> : null;
            })}
          </g>
        ) : null}
        <ellipse cx={540} cy={968} rx={330 * tw(t, oak, oak + 0.5)} ry={16} fill="#0a1712" />
        <text x={540} y={1112} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={150 * sp(t, name) + 0.1} fill={t > dub ? C.leaf : C.cream}>Oak</text>
      </Svg>
    </>
  );
};

/** 18–23.8 с. Контракт на телеприставку уходит к другим. */
export const ContractScene = () => {
  const t = useT();
  const pull = W("борются"), box = W("телеприставке"), lost = W("проигрывают");
  const tug = t < lost ? 42 * Math.sin((t - pull) * 7) * tw(t, pull, pull + 0.4) : 0;
  const fly = tw(t, lost - 0.05, lost + 0.4, 0, 1, (n) => n * n);
  const dim = tw(t, lost + 0.3, lost + 1.4);
  return (
    <>
      <Backdrop glow="#8a3d12" dots={C.orange} alpha={0.6 - 0.45 * dim} />
      <Svg>
        <rect x={290} y={390} width={500} height={640} rx={28} fill="none" stroke={C.cream} strokeWidth={6} strokeDasharray="20 18" opacity={0.35 * tw(t, lost, lost + 0.4)} />
        <g transform={`translate(${540 + tug + fly * 1100} ${710 - fly * 160}) rotate(${tug * 0.12 + fly * 38}) scale(${sp(t, 18.15, 9, 10)})`}>
          <rect x={-236} y={-304} width={500} height={640} rx={28} fill="#000" opacity={0.3} />
          <rect x={-250} y={-320} width={500} height={640} rx={28} fill={C.paper} />
          <text x={0} y={-228} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill={C.ink}>КОНТРАКТ</text>
          {[0, 1, 2].map((i) => <rect key={i} x={-196} y={-170 + i * 40} width={[392, 330, 370][i]} height={14} rx={7} fill="#d8c6a8" />)}
          <g transform={`translate(0 60) scale(${sp(t, box)})`}>
            <path d="M-60 -64 L-104 -124 M60 -64 L104 -124" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
            <rect x={-186} y={-64} width={372} height={112} rx={22} fill={C.ink} />
            <rect x={-158} y={-36} width={150} height={54} rx={10} fill="#4a1d08" /><text x={-83} y={6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={42} fill={C.orange}>{Math.floor(t * 3) % 2 ? "12:00" : "12 00"}</text>
            <circle cx={60} cy={-9} r={17} fill={C.cream} /><circle cx={112} cy={-9} r={17} fill={C.cream} /><circle cx={154} cy={-9} r={8} fill={C.red} />
          </g>
          <path d="M-190 250 H90" stroke={C.ink} strokeWidth={6} />
          <text x={-190} y={236} fontFamily={HEAD} fontWeight={800} fontSize={46} fill={C.orange}>?</text>
          <circle cx={164} cy={228} r={50} fill="none" stroke={C.orange} strokeWidth={8} strokeDasharray="14 9" />
        </g>
        {[-1, 1].map((d) => {
          const s = tw(t, pull - 0.1, pull + 0.3) * (1 - fly);
          return <path key={d} d="M-70 0 H50 M8 -46 L56 0 L8 46" fill="none" stroke={d < 0 ? C.orange : "#b9a48a"} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" opacity={s} transform={`translate(${540 + d * (365 + 18 * Math.sin(t * 9))} 700) scale(${d} 1)`} />;
        })}
      </Svg>
      <FallingLeaves from={lost + 0.35} color="#c9772e" />
      <Stamp at={lost + 0.42} text="ОТКАЗ" x={540} y={710} size={140} rot={-7} />
    </>
  );
};

/** 23.8–27.95 с. Фирма складывается обратно в Sun, экран гаснет в точку. */
export const BackScene = () => {
  const t = useT();
  const go = W("возвращают"), end = W("конец");
  const p = tw(t, go, W("обратно") + 0.35, 0, 1, inOut);
  const v = tw(t, end, end + 0.17, 1, 0.006, inOut), h = tw(t, end + 0.17, end + 0.36, 1, 0.012, inOut);
  const lit = t > W("Sun", 1) ? 0.2 * Math.exp(-3 * (t - W("Sun", 1))) : 0;
  return (
    <AbsoluteFill style={{background: "#080504"}}>
      <AbsoluteFill style={{scale: `${h} ${v}`, transformOrigin: "540px 700px", background: t > end ? C.cream : C.bean}}>
        {t < end ? (
          <>
            <Backdrop glow="#6b3a1c" dots={C.cream} alpha={0.4} />
            <Svg>
              <rect x={250} y={400} width={580} height={580} rx={60} fill="none" stroke={C.cream} strokeWidth={12} />
              <rect x={250} y={400} width={580} height={580} rx={60} fill={C.gold} opacity={0.12 + lit} />
              <text x={540} y={905} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={110} fill={C.cream}>Sun</text>
              <g transform={`translate(${540 + tw(t, 23.95, 24.4, 700, 260) - 260 * p} ${470 + 145 * p - 130 * Math.sin(Math.PI * p)}) rotate(${10 * (1 - p)}) scale(${1.15 - 0.2 * p})`}>
                <rect x={-150} y={-130} width={300} height={260} rx={40} fill={C.orange} /><Glyph x={0} y={0} size={125} color={C.ink} />
              </g>
            </Svg>
          </>
        ) : null}
      </AbsoluteFill>
      {t > end + 0.3 ? <Svg><circle cx={540} cy={700} r={16 + 7 * Math.sin(t * 16)} fill={C.orange} /></Svg> : null}
    </AbsoluteFill>
  );
};

