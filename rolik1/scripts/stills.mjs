// Кадры для проверки: node scripts/stills.mjs <папка> <масштаб> <сек> <сек> …
import path from "path";
import {bundle} from "@remotion/bundler";
import {openBrowser, renderStill, selectComposition} from "@remotion/renderer";

const [out, scale, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve("src/index.ts")});
const puppeteerInstance = await openBrowser("chrome");
const composition = await selectComposition({serveUrl, id: "Reel", puppeteerInstance});
const queue = [...secs];
await Promise.all([1, 2, 3, 4].map(async () => {
  for (let s; (s = queue.shift()); ) await renderStill({composition, serveUrl, puppeteerInstance, frame: Math.round(s * 30), scale: Number(scale), imageFormat: "jpeg", output: path.join(out, `${s.padStart(5, "0")}.jpg`)});
}));
await puppeteerInstance.close({silent: true});
