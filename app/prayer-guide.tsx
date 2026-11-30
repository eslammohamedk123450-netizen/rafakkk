import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";

const steps = [
  ["1", "النية وتكبيرة الإحرام", "ينوي المصلي الصلاة بقلبه، ثم يكبّر تكبيرة الإحرام قائمًا في الفريضة لمن استطاع."],
  ["2", "القيام والقراءة", "يقرأ الفاتحة، ثم ما تيسر من القرآن في موضع القراءة من الصلاة."],
  ["3", "الركوع", "يكبّر ويركع مطمئنًا، ويذكر الله في ركوعه."],
  ["4", "الاعتدال", "يرفع من الركوع ويعتدل قائمًا مطمئنًا."],
  ["5", "السجود", "يسجد سجدتين مع الجلوس بينهما، مع الطمأنينة في كل ركن."],
  ["6", "التشهد والسلام", "يجلس للتشهد في موضعه، ثم يسلّم لإنهاء الصلاة."],
];

export default function PrayerGuideScreen() {
  const { colors } = useSulyTheme();
  return (
    <AppScreen>
      <ScreenHeading title="شرح الصلاة" subtitle="دليل مختصر للترتيب العام للصلاة" />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>تذكير</Text>
        <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 22 }}>هذا ملخص تعليمي عام، وليس فتوى تفصيلية. بعض الهيئات والتفاصيل تختلف باختلاف المذهب ونوع الصلاة؛ ارجع إلى معلّم موثوق عند الحاجة للتفصيل.</Text>
      </SulyCard>
      {steps.map(([number, title, description]) => (
        <SulyCard key={number}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}>
            <View style={{ width: 34, height: 34, borderRadius: 12, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: colors.gold, fontWeight: "900" }}>{number}</Text>
            </View>
            <Text style={{ color: colors.text, fontWeight: "800", fontSize: 16, flex: 1, textAlign: "right" }}>{title}</Text>
            <MaterialCommunityIcons name="check-circle-outline" size={20} color={colors.gold} />
          </View>
          <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 23 }}>{description}</Text>
        </SulyCard>
      ))}
    </AppScreen>
  );
}
