import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const audioScreen = readFileSync(new URL("../app/audio.tsx", import.meta.url), "utf8");
const playerModule = readFileSync(new URL("../lib/audio/player.ts", import.meta.url), "utf8");

describe("مشغل الصوت المشترك", () => {
  it("يربط شاشة الصوت بالمشغل المشترك ولا ينشئ مشغلًا مرتبطًا بعمر الشاشة", () => {
    expect(audioScreen).not.toMatch(/\buseAudioPlayer\s*(?:,|\()/);
    expect(audioScreen).toContain("useAudioPlayerStatus");
    expect(audioScreen).toContain('from "@/lib/audio/player"');
    expect(audioScreen).toContain("const player = getPlayer()");
  });

  it("يضبط جلسة الخلفية مرة واحدة ويحافظ على زري الإيقاف المؤقت والإيقاف", () => {
    expect(audioScreen.match(/setAudioModeAsync\(/g)).toHaveLength(1);
    expect(audioScreen).toContain("audioModeConfigured");
    expect(audioScreen).toContain('pick("إيقاف", "Stop")');
    expect(audioScreen).toContain("status.playing ? pause() : resume()");
  });

  it("يوقف الصوت ويعيد موضعه ويحذف إشعار التحكم", () => {
    expect(playerModule).toMatch(/export function stop\(\)[\s\S]*?\.pause\(\)[\s\S]*?\.seekTo\(0\)[\s\S]*?\.clearLockScreenControls\(\)/);
    expect(playerModule).toContain("setActiveForLockScreen");
    expect(playerModule).toContain("isLiveStream: live");
  });

  it("يستخدم مسارات استيراد نسبية فقط", () => {
    expect(playerModule).not.toMatch(/from\s+["']@\//);
  });
});
