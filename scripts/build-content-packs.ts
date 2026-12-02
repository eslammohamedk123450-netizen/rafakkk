// الاستعمال:
//   npx tsx scripts/build-content-packs.ts            يحدّث lib/content-packs/lock.json (يرفع إصدار ما تغيّر محتواه)
//   npx tsx scripts/build-content-packs.ts --emit D   يكتب manifest.json وملفات الحزم في المجلد D (للنشر مع Pages)
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { emitPacks, nextLock, type Lock, type NewLibrary } from "../lib/content-packs/build";
import { PACK_SOURCES } from "../lib/content-packs/sources";

const root = join(__dirname, "..");
const lockPath = join(root, "lib", "content-packs", "lock.json");
const lock: Lock = JSON.parse(readFileSync(lockPath, "utf8"));

export function loadNewLibraries(): NewLibrary[] {
  const dir = join(root, "content-packs-new");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as NewLibrary);
}

const emitIdx = process.argv.indexOf("--emit");
if (emitIdx === -1) {
  const next = nextLock(PACK_SOURCES, lock, loadNewLibraries());
  writeFileSync(lockPath, JSON.stringify(next, null, 2) + "\n");
  const bumped = Object.keys(next).filter((id) => next[id].revision !== lock[id]?.revision);
  console.log(`lock updated; ${Object.keys(next).length} packs; revised: ${bumped.join(", ") || "none"}`);
} else {
  const out = process.argv[emitIdx + 1];
  if (!out) throw new Error("--emit needs a directory");
  const { manifest, files } = emitPacks(PACK_SOURCES, lock, loadNewLibraries());
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(out, name), text);
  writeFileSync(join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`emitted ${manifest.packs.length} packs to ${out}`);
}
