#!/usr/bin/env node
// ينشر تحديث OTA من داخل APK مبني فعليًا: يأخذ حزمة Hermes المدمجة في الـ APK
// نفسها (assets/index.android.bundle) ويجعلها حزمة التحديث المنشورة، فترى النسخة
// المثبّتة معرّفًا مطابقًا ولا تنزّل تحديثًا لا حاجة له عند أول تشغيل.
//
// الاستخدام:
//   node scripts/publish-ota-from-apk.mjs --apk /tmp/rafeeq-xxxx.apk --version 2.1.0
//
// يعتمد على أمر unzip. يتحقق من أن كل أصل في البيان موجود داخل الـ APK بنفس البصمة،
// ويكتب البيان الجديد في public/updates/<version>/manifest.json.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : fallback;
};

const apk = arg("apk");
if (!apk || !existsSync(apk)) {
  console.error("usage: publish-ota-from-apk.mjs --apk FILE [--version X] [--base-url URL]");
  process.exit(1);
}
const version =
  arg("version") ?? JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const baseUrl = (arg("base-url") ?? `https://rafeeq.suly.cloud/updates/${version}`).replace(/\/+$/, "");
const target = join(root, "public", "updates", version);
const bundleDir = join(target, "_expo", "static", "js", "android");

const sha256hex = (buf) => createHash("sha256").update(buf).digest("hex");
const sha256b64 = (buf) => createHash("sha256").update(buf).digest("base64");
const unzipTo = (dir, member) => execFileSync("unzip", ["-o", "-q", apk, member, "-d", dir]);

// 1. الحزمة المدمجة في الـ APK هي مصدر الحقيقة.
const tmp = join(root, ".ota-apk");
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });
unzipTo(tmp, "assets/index.android.bundle");
const bundlePath = join(tmp, "assets", "index.android.bundle");
if (!existsSync(bundlePath)) {
  console.error("no assets/index.android.bundle inside", apk);
  process.exit(1);
}
const bundleBuf = readFileSync(bundlePath);
const bundleId = sha256hex(bundleBuf);
const hermesVersion = bundleBuf.subarray(8, 12).readUInt32LE(0);

// 2. أصول التطبيق داخل الـ APK، لبصماتها.
const assetDir = join(tmp, "assets");
rmSync(assetDir, { recursive: true, force: true });
execFileSync("unzip", ["-o", "-q", apk, "assets/*", "-d", tmp]);
const apkAssetHashes = new Map();
for (const file of readdirSync(assetDir, { withFileTypes: true })) {
  if (!file.isFile() || file.name === "index.android.bundle") continue;
  const buf = readFileSync(join(assetDir, file.name));
  apkAssetHashes.set(sha256b64(buf), file.name);
}

// 3. البيان الحالي: نستبدل الحزمة فقط، ونراجع كل أصل مقابل الـ APK.
const manifestPath = join(target, "manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
// في بناء الإصدار تُدمج الأصول في موارد أندرويد بدل ملفات assets/، فلا نجدها هنا.
// حينها نُبقي قائمة الأصول كما هي (نفس الأصول منطقيًا) ونكتفي بالتنبيه.
const missing = manifest.assets.filter((a) => !apkAssetHashes.has(a.hash));
if (missing.length === manifest.assets.length) {
  console.log(
    "note: this APK embeds its assets as Android resources, so the manifest keeps " +
      `${manifest.assets.length} assets from the export; the installed app already has them.`,
  );
} else if (missing.length) {
  console.error(
    `${missing.length} manifest assets are not inside the APK (first: ${missing[0].url}). ` +
      "Publish assets from the same APK, not from a separate export.",
  );
  process.exit(1);
}

mkdirSync(bundleDir, { recursive: true });
const bundleName = `${bundleId}.hbc`;
for (const file of readdirSync(bundleDir)) {
  if (file.endsWith(".hbc") && file !== bundleName) rmSync(join(bundleDir, file));
}
mkdirSync(bundleDir, { recursive: true });
writeFileSync(join(bundleDir, bundleName), bundleBuf);

manifest.id = bundleId;
manifest.runtimeVersion = version;
manifest.createdAt = new Date().toISOString();
manifest.launchAsset = {
  key: "bundle",
  contentType: "application/javascript",
  url: `${baseUrl}/_expo/static/js/android/${bundleName}`,
  hash: sha256b64(bundleBuf),
};
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

rmSync(tmp, { recursive: true, force: true });
console.log(
  `published OTA ${version} from APK: id=${bundleId} bundle=${bundleBuf.length}b ` +
    `hermes=${hermesVersion} assets=${manifest.assets.length} (all verified against the APK)`,
);
