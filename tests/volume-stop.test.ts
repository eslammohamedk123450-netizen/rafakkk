import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const KT = "modules/suly-adhan/android/src/main/java/expo/modules/sulyadhan/VolumeStop.kt";
const PLUGIN = "plugins/with-volume-stop.js";
const CONFIG = "app.config.ts";

describe("إيقاف الأذان بدوسة مزدوجة على زرار الصوت", () => {
  const kt = readFileSync(KT, "utf8");

  it("يقرأ زرار الصوت فقط في وضع الضغط (مش الرفع ولا التكرار)", () => {
    expect(kt).toContain("KeyEvent.ACTION_DOWN");
    expect(kt).toContain("event.repeatCount > 0");
    expect(kt).toContain("KEYCODE_VOLUME_UP");
    expect(kt).toContain("KEYCODE_VOLUME_DOWN");
  });

  it("يوقف الأذان عند دوسة مزدوجة على نفس الزرار داخل الفاصل الزمني", () => {
    expect(kt).toContain("DOUBLE_PRESS_MS");
    expect(kt).toMatch(/code == lastKeyCode && now - lastPressAt <= DOUBLE_PRESS_MS/);
    expect(kt).toContain("service.endNow(true)");
  });

  it("ما يستهلكش الزرار لو مفيش أذان شغال", () => {
    expect(kt).toMatch(/if \(service == null\) \{[\s\S]*?return false/);
  });

  it("يتركّب في MainActivity من config plugin مسجّل في app.config", () => {
    const plugin = readFileSync(PLUGIN, "utf8");
    expect(plugin).toContain("withMainActivity");
    expect(plugin).toContain("VolumeStop.handleKeyEvent");
    expect(plugin).toContain("dispatchKeyEvent");
    expect(readFileSync(CONFIG, "utf8")).toContain("./plugins/with-volume-stop");
  });
});
