import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { FACT_CATEGORIES, factsIn, type FactCategoryId } from "@/lib/content/facts-data";
import { buildQuiz } from "@/lib/content/facts-quiz";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign } from "@/lib/i18n";

const CHIPS: IconChip[] = [
  { id: "all", label: "الكل", icon: "view-grid-outline" },
  ...FACT_CATEGORIES.map((c) => ({ id: c.id, label: c.title, icon: c.icon })),
];
const PAGE = 20;

export default function FactsScreen() {
  const { colors } = useSulyTheme();
  const [category, setCategory] = useState<FactCategoryId | "all">("all");
  const [mode, setMode] = useState<"browse" | "quiz">("browse");
  const [shown, setShown] = useState(PAGE);
  const [seed, setSeed] = useState(1);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const facts = factsIn(category);
  const quiz = useMemo(() => buildQuiz(category, 10, seed), [category, seed]);
  const note = category === "all" ? "كل معلومة معها مصدرها" : FACT_CATEGORIES.find((c) => c.id === category)?.sourceNote;
  const restart = (next?: FactCategoryId | "all") => {
    if (next) setCategory(next);
    setSeed((s) => s + 1); setIndex(0); setChosen(null); setScore(0); setShown(PAGE);
  };
  const q = quiz[index];
  const done = index >= quiz.length;

  return (
    <AppScreen>
      <ScreenHeading showBack title="معلومات سريعة" subtitle="أرقام وحقائق من المصحف وحصن المسلم، ثم اختبر نفسك." />
      <View style={{ gap: 12 }}>
        <IconChipGrid items={CHIPS} selected={category} onSelect={(id) => restart(id as FactCategoryId | "all")} />
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <TinyTag title="تصفح" selected={mode === "browse"} onPress={() => setMode("browse")} />
          <TinyTag title="اختبر نفسك" selected={mode === "quiz"} onPress={() => { setMode("quiz"); restart(); }} />
        </View>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>{note}</Text>

        {mode === "browse" ? (
          <View style={{ gap: 10 }}>
            {facts.slice(0, shown).map((fact) => (
              <SulyCard key={fact.id}>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 16, lineHeight: 28, fontFamily: "Amiri" }}>{fact.question}</Text>
                <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 20, fontWeight: "800", marginTop: 4 }}>{fact.answer}</Text>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 11, marginTop: 4 }}>{fact.source}</Text>
              </SulyCard>
            ))}
            {shown < facts.length ? <SulyButton title={`عرض المزيد (${facts.length - shown})`} secondary onPress={() => setShown((n) => n + PAGE)} /> : null}
          </View>
        ) : done ? (
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, fontWeight: "800" }}>نتيجتك: {ad(score)} من {ad(quiz.length)}</Text>
            <View style={{ marginTop: 10 }}><SulyButton title="اختبار جديد" onPress={() => restart()} /></View>
          </SulyCard>
        ) : (
          <SulyCard>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>السؤال {ad(index + 1)} من {ad(quiz.length)}</Text>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, lineHeight: 30, fontFamily: "Amiri", marginTop: 6 }}>{q.fact.question}</Text>
            <View style={{ gap: 8, marginTop: 10 }}>
              {q.options.map((option, i) => {
                const right = chosen !== null && i === q.correctIndex;
                const wrong = chosen === i && i !== q.correctIndex;
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    disabled={chosen !== null}
                    onPress={() => { setChosen(i); if (i === q.correctIndex) setScore((s) => s + 1); }}
                    style={{ borderWidth: 1, borderRadius: 14, padding: 12, borderColor: right ? colors.gold : wrong ? "#b3261e" : colors.border, backgroundColor: right ? colors.card : "transparent" }}
                  >
                    <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 15 }}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>
            {chosen !== null ? (
              <View style={{ marginTop: 10 }}>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>{q.fact.source}</Text>
                <View style={{ marginTop: 8 }}><SulyButton title={index + 1 < quiz.length ? "التالي" : "النتيجة"} onPress={() => { setIndex((n) => n + 1); setChosen(null); }} /></View>
              </View>
            ) : null}
          </SulyCard>
        )}
      </View>
    </AppScreen>
  );
}
