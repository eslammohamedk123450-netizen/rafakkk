import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const configSource = readFileSync(new URL("../app.config.ts", import.meta.url), "utf8");
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version as string;
const manifestPath = new URL(`../public/updates/${version}/manifest.json`, import.meta.url);

describe("تحديثات OTA المستضافة على موقعنا", () => {
  it("نقطة التحديث ثابتة لكل إصدار أصلي وتشير إلى manifest.json", () => {
    expect(configSource).toContain('runtimeVersion: { policy: "appVersion" }');
    expect(configSource).toContain("https://rafeeq.suly.cloud/updates/${APP_VERSION}/manifest.json");
    expect(configSource).toContain('checkAutomatically: "ON_LOAD"');
    expect(configSource).toMatch(new RegExp(`const APP_VERSION = "${version.replace(/\./g, "\\.")}";`));
  });

  it("المنشور مع الموقع يحتوي بيان تحديث صالح لهذا الإصدار", () => {
    expect(existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    expect(manifest.runtimeVersion).toBe(version);
    expect(manifest.id).toMatch(/^[0-9a-f]{64}$/);
    expect(manifest.launchAsset.url.startsWith(`https://rafeeq.suly.cloud/updates/${version}/`)).toBe(true);
    expect(manifest.launchAsset.hash).toBeTruthy();
    for (const asset of manifest.assets) {
      expect(asset.url.startsWith(`https://rafeeq.suly.cloud/updates/${version}/`)).toBe(true);
      expect(asset.fileExtension.startsWith(".")).toBe(true);
      expect(asset.hash).toBeTruthy();
    }
  });

  it("نسخة expo-updates مثبتة وأمر بناء التحديث موجود", () => {
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    expect(pkg.dependencies["expo-updates"]).toBeTruthy();
    expect(pkg.scripts["ota:build"]).toBe("node scripts/build-ota.mjs");
  });
});
