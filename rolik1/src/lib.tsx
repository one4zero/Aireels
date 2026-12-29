import {loadFont} from "@remotion/fonts";
import React, {createContext, useContext} from "react";
import {AbsoluteFill, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import captions from "./captions.json";

const CYR = "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116";
for (const [family, file] of [["Unbounded", "unbounded"], ["JetBrains Mono", "jetbrains-mono"]]) {
  loadFont({family, url: staticFile(`fonts/${file}-latin-wght-normal.woff2`), weight: "200 900"});
  loadFont({family, url: staticFile(`fonts/${file}-cyrillic-wght-normal.woff2`), weight: "200 900", unicodeRange: CYR});
}
export const HEAD = "Unbounded";
export const MONO = "JetBrains Mono";

export const C = {
  espresso: "#1a100b", bean: "#2c1b12", cream: "#f7ecda", paper: "#fff8ec", orange: "#ff7a1a",
  red: "#e5322d", forest: "#10241c", leaf: "#6fae5a", navy: "#0b1a38", sky: "#8fd0ea", ink: "#22140c", gold: "#f3b94d",
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
/** Время начала слова озвучки в секундах; n — какое по счёту вхождение. */
export const W = (word: string, n = 0): number => {
  const hit = captions.filter((c) => norm(c.text) === norm(word))[n];
  if (!hit) throw new Error(`Нет слова в озвучке: ${word} #${n}`);
  return hit.startMs / 1000;
};

const Offset = createContext(0);
/** Абсолютное время ролика в секундах внутри любой сцены. */
export const useT = () => useCurrentFrame() / useVideoConfig().fps + useContext(Offset);

export const out3 = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
/** Интерполяция с обрезкой: из a в b за время t0..t1. */
export const tw = (t: number, t0: number, t1: number, a = 0, b = 1, easing: (n: number) => number = out3) =>
  interpolate(t, [t0, t1], [a, b], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing});
/** Пружина 0→1 с лёгким перелётом. */
export const sp = (t: number, t0: number, d = 10, w = 14) => {
  const x = t - t0;
  return x <= 0 ? 0 : 1 - Math.exp(-d * x) * (Math.cos(w * x) + (d / w) * Math.sin(w * x));
};
/** Затухающая тряска после удара. */
export const shake = (t: number, t0: number, amp = 22) => {
  const x = t - t0;
  return x < 0 || x > 0.6 ? 0 : amp * Math.exp(-7 * x) * Math.sin(58 * x);
};

type Enter = "none" | "up" | "left" | "iris";
export const Scene: React.FC<{name: string; from: number; to: number; enter?: Enter; at?: [number, number]; bg: string; children: React.ReactNode}> = ({name, from, to, enter = "none", at = [540, 700], bg, children}) => {
  const {fps} = useVideoConfig();
  const f = Math.round(from * fps);
  return (
    <Sequence name={name} from={f} durationInFrames={Math.round(to * fps) - f}>
      <Offset.Provider value={f / fps}>
        <Entrance enter={enter} at={at} bg={bg}>{children}</Entrance>
      </Offset.Provider>
    </Sequence>
  );
};
const Entrance: React.FC<{enter: Enter; at: [number, number]; bg: string; children: React.ReactNode}> = ({enter, at, bg, children}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {extrapolateRight: "clamp", easing: inOut});
  const style: React.CSSProperties = {background: bg, overflow: "hidden"};
  if (enter === "iris" && p < 1) style.clipPath = `circle(${p * 1700}px at ${at[0]}px ${at[1]}px)`;
  if (enter === "up") style.translate = `0px ${(1 - p) * 1920}px`;
  if (enter === "left") style.translate = `${(1 - p) * 1080}px 0px`;
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: "absolute", inset: 0, overflow: "visible", ...style}}>{children}</svg>
);

/** Мягкое пятно света и сетка точек: живой фон каждой сцены. */
export const Backdrop: React.FC<{glow: string; dots: string; x?: number; y?: number; alpha?: number}> = ({glow, dots, x = 540, y = 680, alpha = 0.55}) => {
  const t = useT();
  const id = `d${dots.replace(/\W/g, "")}`;
  return (
    <>
      <AbsoluteFill style={{opacity: alpha, background: `radial-gradient(circle at ${x + 60 * Math.sin(t * 0.7)}px ${y + 50 * Math.cos(t * 0.6)}px, ${glow} 0px, transparent 780px)`}} />
      <Svg>
        <defs>
          <pattern id={id} width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(${t * 9} ${-t * 14})`}><circle cx={27} cy={27} r={2.6} fill={dots} /></pattern>
        </defs>
        <rect width={1080} height={1920} fill={`url(#${id})`} opacity={0.22} />
      </Svg>
    </>
  );
};

export const Stamp: React.FC<{at: number; text: string; x: number; y: number; size?: number; rot?: number}> = ({at, text, x, y, size = 120, rot = -9}) => {
  const t = useT();
  if (t < at - 0.12) return null;
  const s = tw(t, at - 0.12, at + 0.03, 2.6, 1, (n) => n * n);
  return (
    <div style={{position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(s), opacity: tw(t, at - 0.12, at - 0.02), fontFamily: HEAD, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: "0.02em", color: C.paper, background: C.red, padding: `${size * 0.24}px ${size * 0.34}px`, borderRadius: size * 0.14, boxShadow: `inset 0 0 0 ${size * 0.06}px ${C.red}, inset 0 0 0 ${size * 0.1}px ${C.paper}`, whiteSpace: "nowrap"}}>{text}</div>
  );
};

/** Знак технологии, пока её имя не названо. */
export const Glyph: React.FC<{x: number; y: number; size: number; color?: string; rot?: number}> = ({x, y, size, color = C.orange, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${size / 100})`} fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-34 -28 L-62 0 L-34 28 M34 -28 L62 0 L34 28 M11 -40 L-11 40" />
  </g>
);

/** Чашка кофе, центр дна в (0,0), ширина около 300. */
export const Cup: React.FC<{x: number; y: number; s: number; body: string; coffee: string; steam: string; t: number; fill?: number; steamAt?: number}> = ({x, y, s, body, coffee, steam, t, fill = 1, steamAt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-52, 0, 52].map((dx, i) => {
      const p = tw(t, steamAt + i * 0.12, steamAt + 0.7 + i * 0.12);
      const w = 16 * Math.sin(t * 3 + i * 1.7);
      return <path key={dx} pathLength={1} strokeDasharray={`${p} 2`} d={`M${dx} -222 C${dx - 34 + w} -262 ${dx + 34 + w} -292 ${dx - w} -${336 + i * 12}`} stroke={steam} strokeWidth={15} strokeLinecap="round" fill="none" opacity={p > 0 ? 0.9 : 0} />;
    })}
    <path d="M118 -160 C205 -176 205 -58 96 -58" stroke={body} strokeWidth={27} fill="none" strokeLinecap="round" />
    <path d="M-132 -190 L132 -190 C132 -80 98 -14 40 -14 L-40 -14 C-98 -14 -132 -80 -132 -190 Z" fill={body} />
    <ellipse cx={0} cy={-190} rx={132} ry={27} fill={body} />
    <ellipse cx={0} cy={-188} rx={113 * fill} ry={18 * fill} fill={coffee} />
    <rect x={-168} y={-8} width={336} height={20} rx={10} fill={body} />
  </g>
);

export const OAK_LEAF = "M0 60 C-8 44 -30 48 -30 30 C-30 20 -18 20 -20 12 C-42 14 -46 -8 -26 -12 C-40 -26 -24 -44 -12 -36 C-14 -56 14 -56 12 -36 C24 -44 40 -26 26 -12 C46 -8 42 14 20 12 C18 20 30 20 30 30 C30 48 8 44 0 60 Z";
export const FallingLeaves: React.FC<{from: number; count?: number; color: string}> = ({from, count = 16, color}) => {
  const t = useT();
  return (
    <Svg>
      {new Array(count).fill(0).map((_, i) => {
        const r = (k: string) => random(`${k}${i}`);
        const q = t - from - r("d") * 1.3;
        if (q < 0) return null;
        return <path key={i} d={OAK_LEAF} fill={color} opacity={0.35 + 0.6 * r("o")} transform={`translate(${60 + r("x") * 960 + Math.sin(q * 2.4 + i) * 70} ${-80 + q * (420 + 380 * r("v"))}) rotate(${q * 130 * (r("s") - 0.5) + i * 50}) scale(${0.6 + r("z") * 0.9})`} />;
      })}
    </Svg>
  );
};
