import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  ADHAN_AUDIO_BASE_URL,
  DEFAULT_ADHAN_SOUND,
  REMOTE_ADHAN_ENABLED,
  REMOTE_ADHAN_FILES,
  adhanFilePath,
  effectiveAdhanSound,
  isRemoteAdhanSound,
  remoteAdhanUrl,
} from "../lib/adhan-tones-core";

const read = (p: string) => readFileSync(p, "utf8");

describe("أصوات الأذان عند الطلب", () => {
  it("يبقي المؤذن الأول مضمّنًا ويجعل الثاني والثالث تحميلًا", () => {
    expect(DEFAULT_ADHAN_SOUND).toBe("adhan_1");
    expect(isRemoteAdhanSound("adhan_1")).toBe(false);
    expect(Object.keys(REMOTE_ADHAN_FILES).sort()).toEqual(["adhan_2", "adhan_3"]);
  });

  it("يخفي الأصوات الإضافية حتى تُحسم حقوقها، ويبقي الافتراضي", () => {
    // لا مستند ترخيص للأصوات المسجّلة قبل ٢.٠.٠، فهي خارج قائمة الاختيار الآن.
    expect(REMOTE_ADHAN_ENABLED).toBe(false);
    expect(isRemoteAdhanSound("adhan_2")).toBe(false);
    expect(isRemoteAdhanSound("adhan_3")).toBe(false);
    expect(effectiveAdhanSound("adhan_2", ["adhan_2"])).toBe("adhan_1");
    const prayer = read("app/(tabs)/prayer.tsx");
    expect(prayer).toContain("ADHAN_OPTIONS.map");
    expect(prayer).toContain("REMOTE_ADHAN_ENABLED");
  });

  it("يبني روابط التحميل ومسارات التخزين من اسم الملف", () => {
    expect(remoteAdhanUrl("adhan_2")).toBe(ADHAN_AUDIO_BASE_URL + "adhan_2.m4a");
    expect(remoteAdhanUrl("adhan_3")).toBe(ADHAN_AUDIO_BASE_URL + "adhan_3.mp3");
    expect(remoteAdhanUrl("adhan_1")).toBeNull();
    expect(adhanFilePath("file:///docs/", "adhan_3")).toBe("file:///docs/adhan/adhan_3.mp3");
    expect(adhanFilePath(null, "adhan_3")).toBeNull();
    expect(adhanFilePath("file:///docs/", "adhan_1")).toBeNull();
  });

  it("لا يختار صوتًا غير محمّل، ويرجع للافتراضي المضمّن", () => {
    expect(effectiveAdhanSound("adhan_1", [])).toBe("adhan_1");
    // مع تعطيل الأصوات الإضافية يرجع أي اختيار قديم إلى الافتراضي المضمّن.
    expect(effectiveAdhanSound("adhan_2", ["adhan_2"])).toBe("adhan_1");
    expect(effectiveAdhanSound("adhan_3", ["adhan_3"])).toBe("adhan_1");
  });

  it("يجدول الأذان بالصوت الفعلي ومسار الملف المحمّل", () => {
    const scheduling = read("lib/notifications/index.ts");
    expect(scheduling).toContain("resolveAdhanForScheduling");
    expect(scheduling).toContain("adhanSound: adhan.id");
    expect(scheduling).toContain("soundPath");

    const native = read("modules/suly-adhan/android/src/main/java/expo/modules/sulyadhan/AdhanService.kt");
    expect(native).toContain("soundPath");
    expect(native).toContain("setDataSource");

    const store = read("modules/suly-adhan/android/src/main/java/expo/modules/sulyadhan/AdhanStore.kt");
    expect(store).toContain("soundPath");
  });

  it("يعرض التحميل والتخزين في شاشة الصلاة دون اختيار صوت ناقص", () => {
    const prayer = read("app/(tabs)/prayer.tsx");
    expect(prayer).toContain("downloadAdhanTone");
    expect(prayer).toContain("isAdhanDownloaded");
    expect(prayer).toContain("startToneDownload");
    expect(prayer).toContain("محمّل");
    expect(prayer).toContain("تحميل");
    // الاختيار يمر عبر chooseAdhanSound التي تنتظر اكتمال التحميل قبل الاختيار.
    expect(prayer).not.toContain("onPress={() => selectAdhanSound(sound.id)}");
    expect(prayer).toContain("chooseAdhanSound(sound.id)");
  });

  it("لا يضمّن الحزمة إلا الصوت الافتراضي وأصوات التذكير القصيرة", () => {
    const appConfig = read("app.config.ts");
    expect(appConfig).toContain("./assets/sounds/adhan_1.mp3");
    expect(appConfig).not.toContain("adhan_2");
    expect(appConfig).not.toContain("adhan_3");
  });

  it("يحذف نسخة الصوت المضمّن الثانية ويترك مورد الإشعار وحده", () => {
    const prayer = read("app/(tabs)/prayer.tsx");
    expect(prayer).not.toContain('require("@/assets/sounds/adhan_1.mp3")');
    expect(prayer).toContain("playNativeAdhanPreview");
    expect(read("lib/adhan-preview-source.native.ts")).toContain("null");
  });

  it("لا يضمّن تسجيلات القصص كاملة في الحزمة", () => {
    const stories = read("lib/kids-stories-audio.ts");
    expect(stories).not.toContain("require(");
    expect(stories).toContain('feel: { remote: "feel.m4a" }');
  });
});
