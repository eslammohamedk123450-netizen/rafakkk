import { useState } from "react";
import { Text } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import { RAMADAN_DAY_OPTIONS, buildRamadanPlan } from "@/lib/quran/ramadan-plan";
import { startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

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
        title={pick("خطة ختم رمضان", "Ramadan Khatma Plan")}
        subtitle={pick("وزّع ما بقي من المصحف على أيام الشهر الباقية، فتعرف وِردك من كل يوم بلا كسور ضائعة.", "Spread what is left of the Quran over the remaining days of the month, so you know each day's portion with no pages lost.")}
        showBack
      />
      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>{pick("على كم يوم تريد الختم؟", "Over how many days do you want to finish?")}</Text>
        <Text style={{ color: colors.muted, fontSize: 13, textAlign: startAlign(), fontFamily: "Amiri" }}>{pick("رمضان تسعة وعشرون أو ثلاثون يومًا، فاختر أيام الشهر أو الأيام الباقية منه.", "Ramadan is 29 or 30 days, so choose the days of the month or the days remaining.")}</Text>
        <TinyTag title={ad(RAMADAN_DAY_OPTIONS[0]) + pick(" يومًا", " days")} selected={days === RAMADAN_DAY_OPTIONS[0]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[0])} />
        <TinyTag title={ad(RAMADAN_DAY_OPTIONS[1]) + pick(" يومًا", " days")} selected={days === RAMADAN_DAY_OPTIONS[1]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[1])} />
        <SulyInput
          label={pick("كم صفحة قرأت حتى الآن؟ (من ٠ إلى " + ad(QURAN_TOTAL_PAGES) + ")", "How many pages have you read so far? (0 to " + QURAN_TOTAL_PAGES + ")")}
          value={read}
          onChangeText={setRead}
          placeholder={pick("٠", "0")}
          keyboardType="number-pad"
        />
      </SulyCard>

      {plan ? (
        plan.alreadyDone ? (
          <SulyCard>
            <Text style={{ color: colors.text, fontSize: 16, lineHeight: 30, textAlign: startAlign(), fontFamily: "Amiri" }}>
              {pick("أتممت المصحف كله بحمد الله، تقبّل الله منك.", "You have completed the whole Quran, praise be to Allah. May Allah accept it from you.")}
            </Text>
          </SulyCard>
        ) : plan.schedule.length === 0 ? null : (
          <>
            <SulyCard>
              <Text style={{ color: colors.text, fontSize: 16, lineHeight: 30, textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>
                {pick(`الباقي ${ad(plan.totalPages)} صفحة على ${ad(plan.days)} يومًا: نحو ${ad(plan.basePerDay)} صفحة كل يوم`, `${plan.totalPages} pages remain over ${plan.days} days: about ${plan.basePerDay} pages a day`)}
                {plan.extraDays > 0 ? pick("، وصفحة زائدة في أول " + ad(plan.extraDays) + (plan.extraDays === 1 ? " يوم" : " أيام"), ", with one extra page on the first " + plan.extraDays + (plan.extraDays === 1 ? " day" : " days")) : ""}.
              </Text>
              <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 24, textAlign: startAlign(), fontFamily: "Amiri" }}>
                {pick(`تبدأ من صفحة ${ad(plan.startPage)} وتختم بصفحة ${ad(QURAN_TOTAL_PAGES)}.`, `You start at page ${plan.startPage} and finish at page ${QURAN_TOTAL_PAGES}.`)}
              </Text>
            </SulyCard>
            <SectionTitle>{pick("جدول الأيام", "Daily schedule")}</SectionTitle>
            <SulyCard>
              {plan.schedule.map((entry) => (
                <Text key={entry.day} style={{ color: colors.text, fontSize: 14, lineHeight: 28, textAlign: startAlign(), fontFamily: "Amiri" }}>
                  {pick("اليوم " + ad(entry.day) + ": من صفحة " + ad(entry.fromPage) + " إلى " + ad(entry.toPage) +
                    " (" + ad(entry.pages) + " صفحة، " +
                    (entry.startJuz === entry.endJuz ? "الجزء " + ad(entry.startJuz) : "من الجزء " + ad(entry.startJuz) + " إلى " + ad(entry.endJuz)) + ")",
                    "Day " + entry.day + ": page " + entry.fromPage + " to " + entry.toPage +
                    " (" + entry.pages + " pages, " +
                    (entry.startJuz === entry.endJuz ? "Juz " + entry.startJuz : "Juz " + entry.startJuz + " to " + entry.endJuz) + ")")}
                </Text>
              ))}
            </SulyCard>
          </>
        )
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: 15, lineHeight: 28, textAlign: startAlign(), fontFamily: "Amiri" }}>
            {pick(`عدد الصفحات المقروءة لا يصح، اكتب عددًا من ٠ إلى ${ad(QURAN_TOTAL_PAGES)}.`, `That number of pages read is not valid. Enter a number from 0 to ${QURAN_TOTAL_PAGES}.`)}
          </Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
