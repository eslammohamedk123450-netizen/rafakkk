import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isNativeAdhan, nativeAlertId, parsePendingLogs, toNativeAlerts } from "../lib/adhan-native/alerts";
import type { PlannedAlert } from "../lib/notifications/plan";

const K = "modules/suly-adhan/android/src/main/java/expo/modules/sulyadhan/";
const read = (p: string) => readFileSync(p, "utf8");
const labels = { ended: "e", stop: "s", stopRemind: "sr", log: "l", replay: "r", remind: "m" };
const mk = (phase: PlannedAlert["phase"], sound: string | false, at: number): PlannedAlert => ({
  prayerId: "dhuhr", dateKey: "2026-12-03", phase, at: new Date(at), title: "t", body: "b", channelId: "suly-adhan-alarm-1", sound,
});

describe("الأذان الأصلي: التخطيط", () => {
  it("يتولى الخدمة الأصلية أذان وقت الصلاة ذا الصوت فقط وفي المستقبل", () => {
    const planned = [mk("time", "adhan_1.mp3", 2000), mk("before", "default", 2000), mk("time", false, 2000), mk("followup", "default", 2000), mk("time", "adhan_1.mp3", 500)];
    const out = toNativeAlerts(planned, labels, true, 1000);
    expect(out).toHaveLength(1);
    expect(out[0].atMillis).toBe(2000);
    expect(out[0].id).toBe(nativeAlertId(planned[0]));
    expect(out[0].volumePercent).toBeGreaterThan(0);
    expect(toNativeAlerts(planned, labels, false, 1000)[0].volumePercent).toBe(0);
    expect(isNativeAdhan(planned[1])).toBe(false);
  });
  it("يقرأ سجلات التسجيل ويتجاهل غير السليم", () => {
    const raw = JSON.stringify([{ prayerId: "asr", dateKey: "2026-12-03" }, { prayerId: "x", dateKey: "2026-12-03" }, { prayerId: "asr", dateKey: "bad" }]);
    expect(parsePendingLogs(raw)).toEqual([{ prayerId: "asr", dateKey: "2026-12-03" }]);
    expect(parsePendingLogs("not json")).toEqual([]);
  });
});

describe("الأذان الأصلي: شيفرة أندرويد (فحص نصي)", () => {
  const notif = read(K + "AdhanNotifications.kt");
  const service = read(K + "AdhanService.kt");
  const receiver = read(K + "AdhanReceiver.kt");
  const manifest = read("modules/suly-adhan/android/src/main/AndroidManifest.xml");
  it("الإشعار لا يفتح التطبيق: لا contentIntent", () => {
    expect(notif).not.toContain("setContentIntent");
    expect(notif).not.toContain("getActivity");
  });
  it("أزرار التشغيل الثلاثة وأزرار ما بعد الانتهاء", () => {
    for (const a of ["ACTION_STOP", "ACTION_STOP_REMIND", "ACTION_LOG", "ACTION_REPLAY", "ACTION_REMIND"]) expect(notif).toContain(a);
    expect((notif.match(/addAction/g) ?? []).length).toBe(6);
  });
  it("الصوت من مشغّل الخدمة على مجرى المنبّه ويكتمل ثم يُبقي الإشعار", () => {
    expect(service).toContain("USAGE_ALARM");
    expect(service).toContain("setOnCompletionListener { endNow(true) }");
    expect(service).toContain("STOP_FOREGROUND_DETACH");
    expect(service).not.toContain("isLooping");
    expect(service).toContain("FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK");
  });
  it("القناة صامتة حتى لا يتكرر الصوت", () => {
    expect(notif).toContain("setSound(null, null)");
  });
  it("المنبّه دقيق ويوقظ الجهاز، وإن فشل تشغيل الخدمة يظهر إشعار احتياطي", () => {
    const sched = read(K + "AdhanScheduler.kt");
    expect(sched).toContain("setExactAndAllowWhileIdle");
    expect(receiver).toContain("AdhanNotifications.fallback");
  });
  it("المانيفست: خدمة غير مصدّرة بنوع mediaPlayback وصلاحياتها", () => {
    expect(manifest).toMatch(/AdhanService"\s+android:exported="false"\s+android:foregroundServiceType="mediaPlayback"/);
    expect(manifest).toContain("FOREGROUND_SERVICE_MEDIA_PLAYBACK");
    expect(manifest).toContain("BOOT_COMPLETED");
  });
  it("الاحتياط في جافاسكربت: يسقط إلى القنوات إن لم توجد الوحدة", () => {
    const idx = read("lib/notifications/index.ts");
    expect(idx).toContain("handledNatively");
    expect(idx).toContain("!handledNatively.has(alert)");
    expect(read("lib/adhan-native/index.ts")).toContain("requireOptionalNativeModule");
  });
});

describe("شعار الإشعارات", () => {
  it("أيقونة صغيرة بيضاء شفافة ولون في إعداد الإضافة، وأيقونة كبيرة في الخدمة الأصلية", () => {
    const cfg = readFileSync("app.config.ts", "utf8");
    expect(cfg).toContain('icon: "./assets/images/notification-icon.png"');
    expect(cfg).toContain("color:");
    const n = read(K + "AdhanNotifications.kt");
    expect((n.match(/branded\(ctx/g) ?? []).length).toBeGreaterThanOrEqual(3);
    expect(n).toContain("setLargeIcon");
    expect(n).toContain("setColor");
  });
});
