import { describe, expect, it } from "vitest";
import { checkForUpdate, LATEST_JSON_URL } from "../lib/updates/update-check";

describe("update check", () => {
  it("reports available when remote versionCode is newer", async () => {
    const r = await checkForUpdate(async () => ({ versionCode: 1300, versionName: "1.0.4", apkUrl: "https://example/a.apk" }), 1288);
    expect(r.available).toBe(true);
    expect(r.latest?.versionCode).toBe(1300);
  });
  it("reports not available when remote is same or older", async () => {
    const r = await checkForUpdate(async () => ({ versionCode: 1288 }), 1288);
    expect(r.available).toBe(false);
    const r2 = await checkForUpdate(async () => ({ versionCode: 1200 }), 1288);
    expect(r2.available).toBe(false);
  });
  it("fails soft on fetch errors", async () => {
    const r = await checkForUpdate(async () => { throw new Error("network"); }, 1288);
    expect(r.available).toBe(false);
  });
  it("fails soft when current versionCode is unknown (web/dev)", async () => {
    const r = await checkForUpdate(async () => ({ versionCode: 9999 }), 0);
    expect(r.available).toBe(false);
  });
  it("uses the releases/latest latest.json URL", () => {
    expect(LATEST_JSON_URL).toContain("/releases/latest/download/latest.json");
  });
});
