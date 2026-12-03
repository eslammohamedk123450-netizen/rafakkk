// يبني بيان تحديث OTA (Expo Updates protocol v1) من مخرجات `expo export --platform android`.
// الاستخدام: node scripts/build-ota-manifest.mjs --dist ota --version 2.1.0 --base-url https://rafeeq.suly.cloud/updates/2.1.0 --out ota/manifest.json
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative, dirname, extname } from "node:path";

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const dist = arg("dist") ?? "ota";
const version = arg("version");
const baseUrl = (arg("base-url") ?? "").replace(/\/+$/, "");
const out = arg("out") ?? join(dist, "manifest.json");
if (!version || !baseUrl) {
  console.error("usage: build-ota-manifest.mjs --dist DIR --version X --base-url URL [--out FILE]");
  process.exit(1);
}

const CONTENT_TYPES = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".svg": "image/svg+xml", ".ttf": "font/ttf", ".otf": "font/otf", ".mp3": "audio/mpeg", ".m4a": "audio/mp4",
  ".wav": "audio/wav", ".json": "application/json", ".hbc": "application/javascript", ".js": "application/javascript",
  ".db": "application/octet-stream", ".zip": "application/zip",
};
const contentType = (p) => CONTENT_TYPES[extname(p).toLowerCase()] ?? "application/octet-stream";

const meta = JSON.parse(readFileSync(join(dist, "metadata.json"), "utf8"));
const android = meta?.fileMetadata?.android;
if (!android?.bundle) {
  console.error("no android bundle in metadata.json under", dist);
  process.exit(1);
}
const sha256base64 = (buf) => createHash("sha256").update(buf).digest("base64");
const bundleFile = join(dist, android.bundle);
const bundleBuf = readFileSync(bundleFile);
const bundleHash = sha256base64(bundleBuf);

const CONTENT_BY_EXT = { ttf: "font/ttf", otf: "font/otf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", json: "application/json" };

const assets = (android.assets ?? []).map((asset) => {
  const buf = readFileSync(join(dist, asset.path));
  const hash = sha256base64(buf);
  return {
    key: hash,
    contentType: CONTENT_BY_EXT[asset.ext] ?? "application/octet-stream",
    url: `${baseUrl}/${asset.path}`,
    fileExtension: `.${asset.ext}`,
    hash,
  };
});

const manifest = {
  id: createHash("sha256").update(bundleBuf).digest("hex"),
  createdAt: new Date().toISOString(),
  runtimeVersion: version,
  launchAsset: {
    key: "bundle",
    contentType: "application/javascript",
    url: `${baseUrl}/${android.bundle}`,
    hash: bundleHash,
  },
  assets,
  metadata: {},
  extra: {},
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `manifest: ${out} id=${manifest.id.slice(0, 12)} assets=${assets.length} bundle=${statSync(bundleFile).size}b`,
);
