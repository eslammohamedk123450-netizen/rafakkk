import { fs } from "@/lib/typography";
import { useEffect, useState } from "react";
import { AppState, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { clockParts } from "@/lib/clock";
import { rowDir } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

export const CLOCK_LABEL = "الساعة الآن";
const clockLabel = () => pick(CLOCK_LABEL, "Current time");

export function LiveClock({ timeZone, placeName }: { timeZone?: string; placeName?: string }) {
  const { colors } = useSulyTheme();
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = setInterval(refresh, 1000);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refresh();
    });
    refresh();
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);
  const parts = clockParts(now, timeZone);
  return (
    <View
      accessibilityRole="timer"
      accessibilityLabel={`${clockLabel()} ${parts.text} ${parts.period === "ص" ? pick("صباحًا", "AM") : pick("مساءً", "PM")}`}
      style={{ backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", paddingVertical: 12, paddingHorizontal: 16, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}
    >
      <View style={{ alignItems: "flex-end", gap: 2 }}>
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 6 }}>
          <MaterialCommunityIcons name="clock-outline" size={18} color={colors.gold} />
          <Text style={{ color: colors.muted, fontSize: fs(13) }}>{clockLabel()}</Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: fs(11) }}>{placeName ? pick(`بتوقيت ${placeName}`, `Time in ${placeName}`) : pick("بتوقيت جهازك", "Your device time")}</Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
        <Text style={{ color: colors.gold, fontSize: fs(15), fontWeight: "800" }}>{pick(parts.period, parts.period === "ص" ? "AM" : "PM")}</Text>
        <Text style={{ color: colors.text, fontSize: fs(34), fontWeight: "900", fontVariant: ["tabular-nums"] }}>{parts.text}</Text>
      </View>
    </View>
  );
}
