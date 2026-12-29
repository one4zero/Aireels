import React from "react";
import {AbsoluteFill} from "remotion";
import captions from "./captions.json";
import {HEAD, tw, useT} from "./lib";

// Одна строка = один экран субтитров, «|» = перенос, *слово* = ключевое. Порядок слов строго по озвучке.
const PHRASES = [
  "Эту технологию | *отвергло* | *телевидение,*", "а сегодня она, | скорее всего,", "лежит у тебя | в *кармане.*",
  "Прямо в *симке*", "и в *банковской* | *карте.*", "*1991* год.", "Инженеры | компании *Sun*", "придумывают *язык* | для умной техники",
  "и называют его *Oak,*", "то есть *дуб.*", "Они борются | за большой | *контракт*", "на *телеприставке*", "и *проигрывают.*",
  "Их фирму | возвращают | обратно в *Sun.*", "Казалось бы, *конец.*", "Но команда | *разворачивается*", "в *интернет.*",
  "Имя *Oak* | уже *занято*", "и язык | *переименовывают.*", "Так появляется | *Java.*", "*23* *мая* *1995* | года", "его показывают | *миру.*",
  "А позже | на нём пишут", "первую версию | *Minecraft.*", "Сейчас декабрь | *2026* года", "и Java | на *третьем* *месте*", "в рейтинге | языков *TIOBE.*",
  "Отправь тому, | кто учится | *программировать*", "и после первого | *отказа*", "хочет всё *бросить.*",
];
let cursor = 0;
const LINES = PHRASES.map((p) => {
  let row = 0;
  const words = p.split(" ").filter((raw) => raw !== "").flatMap((raw) => {
    if (raw === "|") { row++; return []; }
    const text = raw.replace(/\*/g, "");
    const c = captions[cursor++];
    if (!c || c.text !== text) throw new Error(`Субтитр «${text}» не совпал с озвучкой «${c?.text}»`);
    return {row, text, key: raw.startsWith("*"), start: c.startMs / 1000, end: c.endMs / 1000};
  });
  return {words, start: words[0].start, end: words[words.length - 1].end};
});
if (cursor !== captions.length) throw new Error("Не все слова озвучки попали в субтитры");

export type Ink = {from: number; text: string; chip: string; chipText: string};
export const Captions: React.FC<{inks: Ink[]}> = ({inks}) => {
  const t = useT();
  const i = LINES.findIndex((l, k) => t >= l.start - 0.04 && t < Math.min(l.end + 0.7, (LINES[k + 1]?.start ?? 99) - 0.04));
  if (i < 0) return null;
  const line = LINES[i];
  const ink = [...inks].reverse().find((k) => t >= k.from) ?? inks[0];
  return (
    <AbsoluteFill>
      <div data-safe="caption" style={{position: "absolute", left: 130, width: 820, top: 1185, height: 270, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: HEAD, fontWeight: 700, fontSize: 58, lineHeight: 1.15, whiteSpace: "nowrap"}}>
        {[0, 1, 2].map((row) => <div key={row} style={{display: line.words.some((w) => w.row === row) ? "flex" : "none", gap: 20}}>{line.words.filter((w) => w.row === row).map((w, k) => {
          const p = tw(t, w.start - 0.04, w.start + 0.16);
          return (
            <span key={k} style={{position: "relative", padding: w.key ? "2px 16px 6px" : "2px 0 6px", opacity: p, translate: `0px ${(1 - p) * 26}px`, color: w.key ? ink.chipText : ink.text}}>
              {w.key ? <span style={{position: "absolute", inset: 0, borderRadius: 14, background: ink.chip, transformOrigin: "left", scale: `${tw(t, w.start - 0.04, w.start + 0.22)} 1`}} /> : null}
              <span style={{position: "relative"}}>{w.text}</span>
            </span>
          );
        })}</div>)}
      </div>
    </AbsoluteFill>
  );
};
