import { useState } from "react";
import { Text } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import { RAMADAN_DAY_OPTIONS, buildRamadanPlan } from "@/lib/quran/ramadan-plan";
import { startAlign } from "@/lib/i18n";

function parsePages(raw: string): number {
  const latin = raw.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim();
  if (!/^\d+$/.test(latin)) return 0;
  return Number(latin);
}

export default function RamadanKhatmaScreen() {
  const { colors } = useSulyTheme();
  const [days, setDays] = useState<number>(30);
  const [read, setRead] = useState("");
  const pagesRead = parsePages(read);
  const plan = buildRamadanPlan(days, pagesRead);

  return (
    <AppScreen>
      <ScreenHeading
        title="خطة ختم رمضان"
        subtitle="وزّع ما بقي من المصحف على أيام الشهر الباقية، فتعرف وِردك من كل يوم بلا كسور ضائعة."
        showBack
      />
      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>على كم يوم تريد الختم؟</Text>
        <Text style={{ color: colors.muted, fontSize: 13, textAlign: startAlign(), fontFamily: "Amiri" }}>رمضان تسعة وعشرون أو ثلاثون يومًا، فاختر أيام الشهر أو الأيام الباقية منه.</Text>
        <TinyTag title={ad(RAMADAN_DAY_OPTIONS[0]) + " يومًا"} selected={days === RAMADAN_DAY_OPTIONS[0]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[0])} />
        <TinyTag title={ad(RAMADAN_DAY_OPTIONS[1]) + " يومًا"} selected={days === RAMADAN_DAY_OPTIONS[1]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[1])} />
        <SulyInput
          label={"كم صفحة قرأت حتى الآن؟ (من ٠ إلى " + ad(QURAN_TOTAL_PAGES) + ")"}
          value={read}
          onChangeText={setRead}
          placeholder="٠"
          keyboardType="number-pad"
        />
      </SulyCard>

      {plan ? (
        plan.alreadyDone ? (
          <SulyCard>
            <Text style={{ color: colors.text, fontSize: 16, lineHeight: 30, textAlign: startAlign(), fontFamily: "Amiri" }}>
              أتممت المصحف كله بحمد الله، تقبّل الله منك.
            </Text>
          </SulyCard>
        ) : plan.schedule.length === 0 ? null : (
          <>
            <SulyCard>
              <Text style={{ color: colors.text, fontSize: 16, lineHeight: 30, textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>
                الباقي {ad(plan.totalPages)} صفحة على {ad(plan.days)} يومًا: نحو {ad(plan.basePerDay)} صفحة كل يوم
                {plan.extraDays > 0 ? "، وصفحة زائدة في أول " + ad(plan.extraDays) + (plan.extraDays === 1 ? " يوم" : " أيام") : ""}.
              </Text>
              <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 24, textAlign: startAlign(), fontFamily: "Amiri" }}>
                تبدأ من صفحة {ad(plan.startPage)} وتختم بصفحة {ad(QURAN_TOTAL_PAGES)}.
              </Text>
            </SulyCard>
            <SectionTitle>جدول الأيام</SectionTitle>
            <SulyCard>
              {plan.schedule.map((entry) => (
                <Text key={entry.day} style={{ color: colors.text, fontSize: 14, lineHeight: 28, textAlign: startAlign(), fontFamily: "Amiri" }}>
                  {"اليوم " + ad(entry.day) + ": من صفحة " + ad(entry.fromPage) + " إلى " + ad(entry.toPage) +
                    " (" + ad(entry.pages) + " صفحة، " +
                    (entry.startJuz === entry.endJuz ? "الجزء " + ad(entry.startJuz) : "من الجزء " + ad(entry.startJuz) + " إلى " + ad(entry.endJuz)) + ")"}
                </Text>
              ))}
            </SulyCard>
          </>
        )
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: 15, lineHeight: 28, textAlign: startAlign(), fontFamily: "Amiri" }}>
            عدد الصفحات المقروءة لا يصح، اكتب عددًا من ٠ إلى {ad(QURAN_TOTAL_PAGES)}.
          </Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
