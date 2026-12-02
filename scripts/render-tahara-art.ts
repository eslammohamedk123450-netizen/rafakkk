// مراجعة بصرية لرسوم الطهارة: يصدّر كل مشهد إلى HTML ثم PNG بنفس هندسة التطبيق تمامًا.
// تشغيل: pnpm exec tsx scripts/render-tahara-art.ts [kind ...]
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as mod from "../lib/tahara-art-scenes";
import * as smod from "../lib/salah-art-scenes";
const TAHARA_SCENES = { ...(mod as any).TAHARA_SCENES, ...(smod as any).SALAH_SCENES };

const font = readFileSync(fileURLToPath(new URL("../assets/fonts/Amiri-Bold.ttf", import.meta.url) as unknown as import("node:url").URL)).toString("base64");

function esc(v: unknown) { return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;"); }

function elToSvg(el: any) {
  const strokeAttrs = (el: any) =>
    `${el.stroke ? ` stroke="${el.stroke}" stroke-width="${el.sw ?? 2}"` : ""}${el.cap ? ` stroke-linecap="${el.cap}"` : ""}${el.join ? ` stroke-linejoin="${el.join}"` : ""}${el.dash ? ` stroke-dasharray="${el.dash}"` : ""}${el.opacity != null ? ` opacity="${el.opacity}"` : ""}`;
  switch (el.t) {
    case "grad":
      return `<linearGradient id="${el.id}" x1="${el.x1}" y1="${el.y1}" x2="${el.x2}" y2="${el.y2}">${el.stops.map((s: any) => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] ?? 1}"/>`).join("")}</linearGradient>`;
    case "path":
      return `<path d="${esc(el.d)}" fill="${el.fill ?? "none"}"${strokeAttrs(el)}/>`;
    case "circle":
      return `<circle cx="${el.cx}" cy="${el.cy}" r="${el.r}" fill="${el.fill ?? "none"}"${strokeAttrs(el)}/>`;
    case "ellipse":
      return `<ellipse cx="${el.cx}" cy="${el.cy}" rx="${el.rx}" ry="${el.ry}"${el.rot != null ? ` transform="rotate(${el.rot} ${el.cx} ${el.cy})"` : ""} fill="${el.fill ?? "none"}"${strokeAttrs(el)}/>`;
    case "rect":
      return `<rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}"${el.rx != null ? ` rx="${el.rx}"` : ""}${el.rot != null ? ` transform="rotate(${el.rot} ${el.x + el.w / 2} ${el.y + el.h / 2})"` : ""} fill="${el.fill ?? "none"}"${strokeAttrs(el)}/>`;
    case "line":
      return `<line x1="${el.x1}" y1="${el.y1}" x2="${el.x2}" y2="${el.y2}"${strokeAttrs(el)}/>`;
    case "text":
      return `<text x="${el.x}" y="${el.y}" font-size="${el.size}" fill="${el.fill}" text-anchor="${el.anchor ?? "middle"}" font-family="Amiri" font-weight="bold">${el.value}</text>`;
  }
}

const kinds = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TAHARA_SCENES);
const cards = kinds.map((kind) => {
  const scene = TAHARA_SCENES[kind];
  const defs = scene.filter((e: any) => e.t === "grad").map(elToSvg).join("");
  const body = scene.filter((e: any) => e.t !== "grad").map(elToSvg).join("");
  return `<div class="card"><div class="title">${kind}</div><svg width="320" height="220" viewBox="0 0 160 110"><defs>${defs}</defs>${body}</svg></div>`;
}).join("\n");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: "Amiri"; src: url(data:font/ttf;base64,${font}); }
body { background: #2b2b2b; margin: 0; padding: 16px; display: grid; grid-template-columns: repeat(3, 340px); gap: 12px; font-family: sans-serif; }
.card { background: #1d1d1d; border-radius: 10px; padding: 10px; }
.title { color: #d4af37; font-size: 13px; margin-bottom: 6px; direction: ltr; }
svg { display: block; }
</style></head><body>${cards}</body></html>`;

writeFileSync("/tmp/tahara-art.html", html);
console.log("kinds:", kinds.join(", "));
