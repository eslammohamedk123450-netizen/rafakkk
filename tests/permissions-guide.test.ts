import { describe, expect, it, vi } from "vitest";

vi.mock("@react-native-async-storage/async-storage", () => ({ default: { getItem: vi.fn(), setItem: vi.fn() } }));
vi.mock("react-native", () => ({ Alert: { alert: vi.fn() }, Platform: { OS: "android" } }));
vi.mock("expo-location", () => ({}));
vi.mock("expo-notifications", () => ({}));

import { EMPTY_ACK, autoRowState, manualRowState, shouldShowGuideOnLaunch } from "../lib/permissions/guide";

describe("دليل الأذونات", () => {
  it("يظهر مرة واحدة في أول تشغيل على الهاتف ولا يظهر على الويب", () => {
    expect(shouldShowGuideOnLaunch(EMPTY_ACK, "android")).toBe(true);
    expect(shouldShowGuideOnLaunch({ ...EMPTY_ACK, seen: true }, "android")).toBe(false);
    expect(shouldShowGuideOnLaunch(EMPTY_ACK, "web")).toBe(false);
  });
  it("حالات الصفوف", () => {
    expect(autoRowState(true)).toBe("granted");
    expect(autoRowState(false)).toBe("denied");
    expect(manualRowState(true)).toBe("confirmed");
    expect(manualRowState(false)).toBe("unconfirmed");
  });
});
