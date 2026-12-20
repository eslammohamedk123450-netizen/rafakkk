import { describe, expect, it } from "vitest";
import { buildWeatherUrl, describeWeatherCode, parseWeatherResponse } from "../lib/weather/open-meteo";

describe("weather/open-meteo", () => {
  it("يبني رابطًا بدون مفتاح ولا كارت على Open-Meteo", () => {
    const url = buildWeatherUrl({ latitude: 30.97, longitude: 31.17, timeZone: "Africa/Cairo" });
    expect(url.startsWith("https://api.open-meteo.com/v1/forecast?")).toBe(true);
    expect(url).toContain("latitude=30.9700");
    expect(url).toContain("longitude=31.1700");
    expect(url).toContain("timezone=Africa%2FCairo");
    expect(url).not.toContain("apikey");
    expect(url).not.toContain("api_key");
  });

  it("يستخدم auto لما المنطقة الزمنية غير معروفة", () => {
    const url = buildWeatherUrl({ latitude: 1, longitude: 2, timeZone: null });
    expect(url).toContain("timezone=auto");
  });

  it("يصف أكواد WMO بالعربي", () => {
    expect(describeWeatherCode(0).ar).toBe("صحو");
    expect(describeWeatherCode(3).ar).toBe("غائم");
    expect(describeWeatherCode(61).ar).toBe("مطر");
    expect(describeWeatherCode(95).ar).toBe("عاصفة رعدية");
    expect(describeWeatherCode(1234).code).toBe(-1);
  });

  it("يقرأ رد Open-Meteo الحقيقي", () => {
    const parsed = parseWeatherResponse({
      current: { temperature_2m: 20.2, relative_humidity_2m: 47, weather_code: 1, wind_speed_10m: 12.3, is_day: 1 },
      daily: { temperature_2m_max: [21], temperature_2m_min: [8.1] },
    });
    expect(parsed).not.toBeNull();
    expect(parsed?.temperature).toBe(20.2);
    expect(parsed?.high).toBe(21);
    expect(parsed?.low).toBe(8.1);
    expect(parsed?.condition.ar).toBe("صحو غالبًا");
    expect(parsed?.isDay).toBe(true);
  });

  it("يرجّع null بدل ما يعطّل الشاشة لو الرد ناقص", () => {
    expect(parseWeatherResponse(null)).toBeNull();
    expect(parseWeatherResponse({})).toBeNull();
    expect(parseWeatherResponse({ current: {} })).toBeNull();
  });
});
