import ClientOnly from "@/components/client-only";
import { Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";

function getHijriDate() {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  };
  for (const locale of ["ar-SA-u-ca-islamic-umalqura", "ar-SA-u-ca-islamic", "ar"]) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, options);
      if (locale === "ar") return `تعذر تحديد التقويم الهجري على هذا الجهاز · ${formatter.format(new Date())}`;
      return formatter.format(new Date());
    } catch { /* Try the next calendar supported by this runtime. */ }
  }
  return "تعذر عرض التاريخ الهجري على هذا الجهاز.";
}

export default function HijriCalendarScreen() {
  const { colors } = useSulyTheme();
  const hijri = getHijriDate();

  return (
    <ClientOnly>
    <AppScreen>
      <ScreenHeading title="التقويم الهجري" subtitle="التاريخ الهجري حسب تقويم أم القرى عند توفره" />
      <SulyCard style={{ alignItems: "center", paddingVertical: 28, backgroundColor: colors.card }}>
        <MaterialCommunityIcons name="calendar-month" size={48} color={colors.gold} />
        <Text style={{ color: colors.text, fontSize: 23, fontWeight: "800", textAlign: "center", marginTop: 14 }}>{hijri}</Text>
        <Text style={{ color: colors.muted, textAlign: "center", lineHeight: 21, marginTop: 10 }}>قد يختلف التاريخ المعروض يومًا عن التقويم المحلي المعتمد في بلدك بحسب رؤية الهلال والجهة الرسمية.</Text>
      </SulyCard>
    </AppScreen>
    </ClientOnly>
  );
}
