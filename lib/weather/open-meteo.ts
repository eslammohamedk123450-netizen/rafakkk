// طقس مجاني بدون مفتاح وبدون كارت: Open-Meteo.
// https://open-meteo.com/en/docs

export type WeatherIcon =
  | "weather-sunny"
  | "weather-night"
  | "weather-partly-cloudy"
  | "weather-cloudy"
  | "weather-fog"
  | "weather-rainy"
  | "weather-pouring"
  | "weather-snowy"
  | "weather-snowy-rainy"
  | "weather-lightning-rainy";

export type WeatherCondition = {
  code: number;
  ar: string;
  en: string;
  icon: WeatherIcon;
};

export type WeatherNow = {
  temperature: number;
  humidity: number | null;
  windSpeed: number | null;
  high: number | null;
  low: number | null;
  condition: WeatherCondition;
  isDay: boolean;
};

const CONDITIONS: { codes: number[]; ar: string; en: string; icon: WeatherIcon }[] = [
  { codes: [0], ar: "صحو", en: "Clear", icon: "weather-sunny" },
  { codes: [1], ar: "صحو غالبًا", en: "Mostly clear", icon: "weather-partly-cloudy" },
  { codes: [2], ar: "غائم جزئيًا", en: "Partly cloudy", icon: "weather-partly-cloudy" },
  { codes: [3], ar: "غائم", en: "Cloudy", icon: "weather-cloudy" },
  { codes: [45, 48], ar: "ضباب", en: "Fog", icon: "weather-fog" },
  { codes: [51, 53, 55, 56, 57], ar: "رذاذ", en: "Drizzle", icon: "weather-rainy" },
  { codes: [61, 63, 65, 66, 67], ar: "مطر", en: "Rain", icon: "weather-pouring" },
  { codes: [71, 73, 75, 77], ar: "ثلج", en: "Snow", icon: "weather-snowy" },
  { codes: [80, 81, 82], ar: "زخات مطر", en: "Rain showers", icon: "weather-pouring" },
  { codes: [85, 86], ar: "زخات ثلج", en: "Snow showers", icon: "weather-snowy-rainy" },
  { codes: [95, 96, 99], ar: "عاصفة رعدية", en: "Thunderstorm", icon: "weather-lightning-rainy" },
];

const UNKNOWN: WeatherCondition = { code: -1, ar: "طقس غير معروف", en: "Unknown", icon: "weather-cloudy" };

/** يحوّل كود الطقس القياسي (WMO) إلى وصف عربي/إنجليزي وأيقونة. */
export function describeWeatherCode(code: number): WeatherCondition {
  const match = CONDITIONS.find((item) => item.codes.includes(code));
  if (!match) return UNKNOWN;
  return { code, ar: match.ar, en: match.en, icon: match.icon };
}

/** رابط الطلب: مجاني، بدون مفتاح، وبدون أي تسجيل. */
export function buildWeatherUrl(coords: { latitude: number; longitude: number; timeZone?: string | null }): string {
  const params = [
    `latitude=${coords.latitude.toFixed(4)}`,
    `longitude=${coords.longitude.toFixed(4)}`,
    "current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
    "daily=temperature_2m_max,temperature_2m_min",
    "forecast_days=1",
    `timezone=${encodeURIComponent(coords.timeZone || "auto")}`,
  ];
  return `https://api.open-meteo.com/v1/forecast?${params.join("&")}`;
}

function num(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** يقرأ رد Open-Meteo ويرجّع قيمًا جاهزة للعرض، أو null لو الرد ناقص. */
export function parseWeatherResponse(json: unknown): WeatherNow | null {
  if (!json || typeof json !== "object") return null;
  const root = json as { current?: Record<string, unknown>; daily?: Record<string, unknown> };
  const current = root.current;
  if (!current) return null;
  const temperature = num(current.temperature_2m);
  if (temperature === null) return null;
  const code = num(current.weather_code) ?? 0;
  const daily = root.daily ?? {};
  const highs = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
  const lows = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : [];
  return {
    temperature,
    humidity: num(current.relative_humidity_2m),
    windSpeed: num(current.wind_speed_10m),
    high: num(highs[0]),
    low: num(lows[0]),
    condition: describeWeatherCode(code),
    isDay: num(current.is_day) !== 0,
  };
}
