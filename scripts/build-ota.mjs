#!/usr/bin/env node
// يبني حزمة تحديث OTA (JS + assets) ويضعها في public/updates/<version>/ لينشرها
// موقع Pages نفسه. لا يحتاج أي حساب أو خدمة خارجية.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync } from "node:fs";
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
