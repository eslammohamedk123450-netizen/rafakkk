import { fs } from "@/lib/typography";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NIGHT } from "@/components/night-theme";
import { SulyCard } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { getLang, rowDir, startAlign, startItems } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { buildWeatherUrl, parseWeatherResponse, type WeatherNow } from "@/lib/weather/open-meteo";

type Props = {
  latitude: number;
  longitude: number;
  timeZone?: string | null;
  placeName?: string | null;
};

const REFRESH_MS = 30 * 60 * 1000;

/**
 * شريحة الطقس في منتصف الشاشة الرئيسية.
 * المصدر: Open-Meteo — مجاني، بدون مفتاح وبدون كارت.
 * لو الشبكة فشلت أو الطقس غير متاح، الشريحة تختفي ولا تعطّل الشاشة.
 */
export function WeatherStrip({ latitude, longitude, timeZone, placeName }: Props) {
  const [weather, setWeather] = useState<WeatherNow | null>(null);
  const [failed, setFailed] = useState(false);
  const mounted = useRef(true);
  const lang = getLang();
  const num = (value: number) => (lang === "ar" ? ad(Math.round(value)) : String(Math.round(value)));

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(buildWeatherUrl({ latitude, longitude, timeZone }), { signal: controller.signal });
        if (!response.ok) throw new Error(`weather ${response.status}`);
        const json = await response.json();
        const parsed = parseWeatherResponse(json);
        if (cancelled) return;
        if (parsed) {
          setWeather(parsed);
          setFailed(false);
        } else {
          setFailed(true);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    load();
    const timer = setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
      controller.abort();
    };
  }, [latitude, longitude, timeZone]);

  if (failed && !weather) return null;

  const stats: { label: string; value: string }[] = weather
    ? [
        { label: pick("العظمى", "High"), value: weather.high === null ? "—" : `${num(weather.high)}°` },
        { label: pick("الصغرى", "Low"), value: weather.low === null ? "—" : `${num(weather.low)}°` },
        { label: pick("الريح", "Wind"), value: weather.windSpeed === null ? "—" : `${num(weather.windSpeed)} ${pick("كم/س", "km/h")}` },
        { label: pick("الرطوبة", "Humidity"), value: weather.humidity === null ? "—" : `${num(weather.humidity)}٪` },
      ]
    : [];

  return (
    <SulyCard style={{ backgroundColor: NIGHT.card, borderColor: NIGHT.border, paddingVertical: 13, paddingHorizontal: 14, gap: 10 }}>
      {weather ? (
        <>
          <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10 }}>
              <MaterialCommunityIcons
                name={weather.isDay || weather.condition.code !== 0 ? weather.condition.icon : "weather-night"}
                size={30}
                color={NIGHT.gold}
              />
              <View style={{ alignItems: startItems(), gap: 1 }}>
                <Text style={{ color: NIGHT.text, fontSize: fs(24), fontWeight: "900", fontVariant: ["tabular-nums"], textAlign: startAlign() }}>
                  {num(weather.temperature)}°
                </Text>
                <Text style={{ color: NIGHT.muted, fontSize: fs(12), textAlign: startAlign() }}>
                  {lang === "ar" ? weather.condition.ar : weather.condition.en}
                  {placeName ? ` · ${placeName}` : ""}
                </Text>
              </View>
            </View>
            <MaterialCommunityIcons name="map-marker-outline" size={18} color={NIGHT.muted} />
          </View>
          <View style={{ height: 1, backgroundColor: NIGHT.divider }} />
          <View style={{ flexDirection: rowDir(), justifyContent: "space-between", gap: 6 }}>
            {stats.map((stat) => (
              <View key={stat.label} style={{ flex: 1, alignItems: "center", gap: 3 }}>
                <Text numberOfLines={1} style={{ color: NIGHT.muted, fontSize: fs(10) }}>{stat.label}</Text>
                <Text numberOfLines={1} style={{ color: NIGHT.text, fontSize: fs(12), fontWeight: "700", fontVariant: ["tabular-nums"] }}>{stat.value}</Text>
              </View>
            ))}
          </View>
        </>
      ) : (
        <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 10, minHeight: 54 }}>
          <ActivityIndicator color={NIGHT.gold} />
          <Text style={{ color: NIGHT.muted, fontSize: fs(12) }}>{pick("جارٍ تحميل الطقس…", "Loading weather…")}</Text>
        </View>
      )}
    </SulyCard>
  );
}
