import { describe, expect, it } from "vitest";
import { WHATS_NEW_ID, WHATS_NEW_ITEMS } from "../lib/whats-new/content";
import { decideWhatsNew } from "../lib/whats-new/logic";

const base = { current: "1.0.4", platform: "android" };
describe("ما الجديد", () => {
  it("المستخدم القديم يراه مرة واحدة ثم لا يظهر", () => {
    expect(decideWhatsNew({ ...base, stored: null, existingUser: true })).toEqual({ show: true, markSeen: true });
    expect(decideWhatsNew({ ...base, stored: "1.0.3", existingUser: true })).toEqual({ show: true, markSeen: true });
    expect(decideWhatsNew({ ...base, stored: "1.0.4", existingUser: true })).toEqual({ show: false, markSeen: false });
  });
  it("التثبيت الجديد لا يراه ويُسجَّل الإصدار", () => {
    expect(decideWhatsNew({ ...base, stored: null, existingUser: false })).toEqual({ show: false, markSeen: true });
  });
  it("لا يظهر على الويب", () => {
    expect(decideWhatsNew({ current: "1.0.4", platform: "web", stored: null, existingUser: true })).toEqual({ show: false, markSeen: false });
  });
  it("المحتوى: معرّف وبنود بالعربية والإنجليزية بلا فراغ", () => {
    expect(WHATS_NEW_ID).toMatch(/^\d+\.\d+\.\d+$/);
    expect(WHATS_NEW_ITEMS.length).toBeGreaterThanOrEqual(8);
    expect(WHATS_NEW_ITEMS.length).toBeLessThanOrEqual(12);
    for (const item of WHATS_NEW_ITEMS) {
      expect(item.ar.trim().length).toBeGreaterThan(10);
      expect(item.en.trim().length).toBeGreaterThan(10);
      expect(/[\u0600-\u06FF]/.test(item.ar)).toBe(true);
      expect(/[\u0600-\u06FF]/.test(item.en)).toBe(false);
    }
  });
});
