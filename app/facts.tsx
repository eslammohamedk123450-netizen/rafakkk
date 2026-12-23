import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { FACT_CATEGORIES, FACT_CATEGORY_EN, EN_FACT_CATEGORIES, factsIn, type FactCategoryId } from "@/lib/content/facts-data";
import { usePackData } from "@/lib/content-packs/loader";
import { buildQuiz } from "@/lib/content/facts-quiz";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { getLang } from "@/lib/i18n/core";

const chips = (): IconChip[] => {
  const en = getLang() === "en";
  return [
    { id: "all", label: pick("الكل", "All"), icon: "view-grid-outline" },
    ...FACT_CATEGORIES.filter((c) => !en || EN_FACT_CATEGORIES.includes(c.id)).map((c) => ({ id: c.id, label: en ? FACT_CATEGORY_EN[c.id].title : c.title, icon: c.icon })),
  ];
};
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

  const factsPack = usePackData("facts", null as unknown);
  const facts = factsIn(category);
  const quiz = useMemo(() => buildQuiz(category, 10, seed), [category, seed, factsPack]);
  const note = category === "all" ? pick("كل معلومة معها مصدرها", "Every fact comes with its source") : getLang() === "en" ? FACT_CATEGORY_EN[category].sourceNote : FACT_CATEGORIES.find((c) => c.id === category)?.sourceNote;
  const restart = (next?: FactCategoryId | "all") => {
    if (next) setCategory(next);
    setSeed((s) => s + 1); setIndex(0); setChosen(null); setScore(0); setShown(PAGE);
  };
  const q = quiz[index];
  const done = index >= quiz.length;

  return (
    <AppScreen>
      <ScreenHeading showBack title={pick("معلومات سريعة", "Quick Facts")} subtitle={pick("أرقام وحقائق من المصحف وحصن المسلم، ثم اختبر نفسك.", "Numbers and facts from the Quran and Hisn al-Muslim, then test yourself.")} />
      <View style={{ gap: 12 }}>
        <IconChipGrid items={chips()} selected={category} onSelect={(id) => restart(id as FactCategoryId | "all")} />
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <TinyTag title={pick("تصفح", "Browse")} selected={mode === "browse"} onPress={() => setMode("browse")} />
          <TinyTag title={pick("اختبر نفسك", "Test yourself")} selected={mode === "quiz"} onPress={() => { setMode("quiz"); restart(); }} />
        </View>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{note}</Text>

        {mode === "browse" ? (
          <View style={{ gap: 10 }}>
            {facts.slice(0, shown).map((fact) => (
              <SulyCard key={fact.id}>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(16), lineHeight: fs(28), fontFamily: "Amiri" }}>{fact.question}</Text>
                <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(20), fontWeight: "800", marginTop: 4 }}>{fact.answer}</Text>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11), marginTop: 4 }}>{fact.source}</Text>
              </SulyCard>
            ))}
            {shown < facts.length ? <SulyButton title={pick(`عرض المزيد (${facts.length - shown})`, `Show more (${facts.length - shown})`)} secondary onPress={() => setShown((n) => n + PAGE)} /> : null}
          </View>
        ) : done ? (
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(18), fontWeight: "800" }}>{pick(`نتيجتك: ${ad(score)} من ${ad(quiz.length)}`, `Your score: ${score} of ${quiz.length}`)}</Text>
            <View style={{ marginTop: 10 }}><SulyButton title={pick("اختبار جديد", "New quiz")} onPress={() => restart()} /></View>
          </SulyCard>
        ) : (
          <SulyCard>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick(`السؤال ${ad(index + 1)} من ${ad(quiz.length)}`, `Question ${index + 1} of ${quiz.length}`)}</Text>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(18), lineHeight: fs(30), fontFamily: "Amiri", marginTop: 6 }}>{q.fact.question}</Text>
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
                    <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(15) }}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>
            {chosen !== null ? (
              <View style={{ marginTop: 10 }}>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{q.fact.source}</Text>
                <View style={{ marginTop: 8 }}><SulyButton title={index + 1 < quiz.length ? pick("التالي", "Next") : pick("النتيجة", "Result")} onPress={() => { setIndex((n) => n + 1); setChosen(null); }} /></View>
              </View>
            ) : null}
          </SulyCard>
        )}
      </View>
    </AppScreen>
  );
}
