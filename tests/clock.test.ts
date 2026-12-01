import { describe, expect, it } from "vitest";
import { clockParts } from "../lib/clock";

describe("الساعة الحية", () => {
  const instant = new Date("2026-12-01T22:05:09Z");
  it("تتبع المنطقة الزمنية المحفوظة", () => {
    expect(clockParts(instant, "Africa/Cairo").text).toBe("١٢:٠٥:٠٩");
    expect(clockParts(instant, "Africa/Cairo").period).toBe("ص");
    expect(clockParts(instant, "Asia/Riyadh").text).toBe("١:٠٥:٠٩");
    expect(clockParts(instant, "Asia/Riyadh").period).toBe("ص");
    expect(clockParts(instant, "America/New_York").text).toBe("٥:٠٥:٠٩");
    expect(clockParts(instant, "America/New_York").period).toBe("م");
  });
  it("الظهر والمنتصف يظهران ١٢ لا ٠", () => {
    expect(clockParts(new Date("2026-06-01T09:00:00Z"), "Africa/Cairo").text.startsWith("١٢:")).toBe(true);
    expect(clockParts(new Date("2026-06-01T09:00:00Z"), "Africa/Cairo").period).toBe("م");
  });
  it("منطقة غير صحيحة ترجع لتوقيت الجهاز بلا خطأ", () => {
    expect(() => clockParts(instant, "Not/AZone")).not.toThrow();
  });
});
