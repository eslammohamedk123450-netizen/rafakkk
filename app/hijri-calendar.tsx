import { useMemo } from "react";
import { Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";

export default function HijriCalendarScreen() {
  const { colors } = useSulyTheme();
  const hijri = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      }).format(new Date());
    } catch {
      return new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      }).format(new Date());
    }
  }, []);

  return (
    <AppScreen>
      <ScreenHeading title="التقويم الهجري" subtitle="التاريخ الهجري حسب تقويم أم القرى عند توفره" />
      <SulyCard style={{ alignItems: "center", paddingVertical: 28, backgroundColor: colors.card }}>
        <MaterialCommunityIcons name="calendar-month" size={48} color={colors.gold} />
        <Text style={{ color: colors.text, fontSize: 23, fontWeight: "800", textAlign: "center", marginTop: 14 }}>{hijri}</Text>
        <Text style={{ color: colors.muted, textAlign: "center", lineHeight: 21, marginTop: 10 }}>قد يختلف التاريخ المعروض يومًا عن التقويم المحلي المعتمد في بلدك بحسب رؤية الهلال والجهة الرسمية.</Text>
      </SulyCard>
    </AppScreen>
  );
}
