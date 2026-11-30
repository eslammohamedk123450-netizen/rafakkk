import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";

const stories = [
  {
    title: "يوسف عليه السلام",
    reference: "سورة يوسف · الآيات 4–101",
    summary: "تتناول السورة رؤيا يوسف، وما تعرض له من ابتلاء، ثم انتقاله من السجن إلى التمكين، واجتماع الأسرة في نهاية القصة.",
    lesson: "الصبر وحسن الظن بالله والعفو عند المقدرة.",
  },
  {
    title: "أصحاب الكهف",
    reference: "سورة الكهف · الآيات 9–26",
    summary: "تذكر الآيات فتية آمنوا بربهم واعتزلوا قومهم، فآواهم الله إلى الكهف وحفظهم آيةً للناس.",
    lesson: "الثبات على الإيمان وطلب رحمة الله.",
  },
  {
    title: "موسى والخضر عليهما السلام",
    reference: "سورة الكهف · الآيات 60–82",
    summary: "تروي الآيات رحلة موسى لطلب العلم، وما شاهده من أحداث لم تتضح حكمتها له إلا بعد بيان الخضر.",
    lesson: "التواضع في طلب العلم والصبر حتى يتبين وجه الحكمة.",
  },
  {
    title: "مريم عليها السلام",
    reference: "سورة مريم · الآيات 16–36",
    summary: "تعرض الآيات اعتزال مريم، وبشارة الملَك لها، وولادة عيسى عليه السلام، وكلامه في المهد بإذن الله.",
    lesson: "الثقة بالله واللجوء إليه عند الشدائد.",
  },
];

export default function IslamicStoriesScreen() {
  const { colors } = useSulyTheme();
  return (
    <AppScreen>
      <ScreenHeading title="القصص الإسلامية" subtitle="مختارات موجزة من القصص الواردة في القرآن الكريم" />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontWeight: "800", textAlign: "right" }}>المصدر والمنهج</Text>
        <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 22 }}>هذه ملخصات تعريفية مستندة إلى مواضع الآيات المذكورة، وليست تفسيرًا للقرآن ولا تغني عن الرجوع إلى كتب التفسير المعتمدة.</Text>
      </SulyCard>
      {stories.map((story, index) => (
        <SulyCard key={story.title}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}>
            <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
              <MaterialCommunityIcons name="book-open-page-variant" size={21} color={colors.gold} />
            </View>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: colors.text, fontSize: 17, fontWeight: "800", textAlign: "right" }}>{story.title}</Text>
              <Text style={{ color: colors.gold, fontSize: 12, marginTop: 3 }}>{story.reference}</Text>
            </View>
          </View>
          <Text style={{ color: colors.text, textAlign: "right", lineHeight: 23 }}>{story.summary}</Text>
          <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
            <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12 }}>من المعاني المستفادة</Text>
            <Text style={{ color: colors.text, textAlign: "right", lineHeight: 21, fontWeight: "600" }}>{story.lesson}</Text>
          </View>
        </SulyCard>
      ))}
    </AppScreen>
  );
}
