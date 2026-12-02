import { describe, expect, it } from "vitest";
import { compareWithLatest, LATEST_JSON_URL } from "../lib/updates/compare";

describe("update check", () => {
  it("reports available when remote versionCode is newer", async () => {
    const r = await compareWithLatest(async () => ({ versionCode: 1300, versionName: "1.0.4", apkUrl: "https://example/a.apk" }), 1288, false);
    expect(r.available).toBe(true);
    expect(r.latest?.versionCode).toBe(1300);
  });
  it("reports not available when remote is same or older", async () => {
    const r = await compareWithLatest(async () => ({ versionCode: 1288 }), 1288, false);
    expect(r.available).toBe(false);
    const r2 = await compareWithLatest(async () => ({ versionCode: 1200 }), 1288, false);
    expect(r2.available).toBe(false);
  });
  it("fails soft on fetch errors", async () => {
    const r = await compareWithLatest(async () => { throw new Error("network"); }, 1288, false);
    expect(r.available).toBe(false);
  });
  it("fails soft when current versionCode is unknown (web/dev)", async () => {
    const r = await compareWithLatest(async () => ({ versionCode: 9999 }), 0, false);
    expect(r.available).toBe(false);
  });
  it("uses the releases/latest latest.json URL", () => {
    expect(LATEST_JSON_URL).toContain("/releases/latest/download/latest.json");
  });
});
