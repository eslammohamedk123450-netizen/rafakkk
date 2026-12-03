#!/usr/bin/env node
// يبني حزمة تحديث OTA (JS + assets) ويضعها في public/updates/<version>/ لينشرها
// موقع Pages نفسه. لا يحتاج أي حساب أو خدمة خارجية.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const dist = join(root, ".ota-export");
const target = join(root, "public", "updates", version);
const baseUrl = `https://rafeeq.suly.cloud/updates/${version}`;

rmSync(dist, { recursive: true, force: true });
console.log(`exporting android bundle for ${version}`);
execFileSync("npx", ["expo", "export", "--platform", "android", "--output-dir", dist], {
  cwd: root,
  stdio: "inherit",
});

// اسم الحزمة = بصمة محتواها، فكل تحديث يحصل على رابط جديد ولا يخدم أي وسيط نسخة قديمة.
const bundleDir = join(dist, "_expo", "static", "js", "android");
for (const file of readdirSync(bundleDir).filter((f) => f.endsWith(".hbc"))) {
  const full = join(bundleDir, file);
  const digest = createHash("sha256").update(readFileSync(full)).digest("hex");
  const renamed = `${digest}.hbc`;
  if (file !== renamed) renameSync(full, join(bundleDir, renamed));
  console.log(`bundle ${file} -> ${renamed}`);
}

console.log("building manifest");
execFileSync(
  process.execPath,
  [
    join(root, "scripts", "build-ota-manifest.mjs"),
    "--dist", dist,
    "--version", version,
    "--base-url", baseUrl,
    "--out", join(dist, "manifest.json"),
  ],
  { cwd: root, stdio: "inherit" },
);

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(join(dist, "_expo"), join(target, "_expo"), { recursive: true });
cpSync(join(dist, "assets"), join(target, "assets"), { recursive: true });
cpSync(join(dist, "manifest.json"), join(target, "manifest.json"));
console.log(`OTA update ready at public/updates/${version}/ (published at ${baseUrl}/manifest.json)`);
