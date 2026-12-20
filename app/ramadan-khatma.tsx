import { fs } from "@/lib/typography";
import { useState } from "react";
import { Text, View } from "react-native";
import { AppScreen, ProgressBar, ScreenHeading, SectionTitle, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import { RAMADAN_DAY_OPTIONS, buildRamadanPlan } from "@/lib/quran/ramadan-plan";
import { rowDir, startAlign } from "@/lib/i18n";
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
        <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>{pick("على كم يوم تريد الختم؟", "Over how many days do you want to finish?")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(13), textAlign: startAlign(), fontFamily: "Amiri" }}>{pick("رمضان تسعة وعشرون أو ثلاثون يومًا، فاختر أيام الشهر أو الأيام الباقية منه.", "Ramadan is 29 or 30 days, so choose the days of the month or the days remaining.")}</Text>
        <View style={{ flexDirection: rowDir(), gap: 10 }}>
          <TinyTag title={ad(RAMADAN_DAY_OPTIONS[0]) + pick(" يومًا", " days")} selected={days === RAMADAN_DAY_OPTIONS[0]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[0])} />
          <TinyTag title={ad(RAMADAN_DAY_OPTIONS[1]) + pick(" يومًا", " days")} selected={days === RAMADAN_DAY_OPTIONS[1]} onPress={() => setDays(RAMADAN_DAY_OPTIONS[1])} />
        </View>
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
            <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(30), textAlign: startAlign(), fontFamily: "Amiri" }}>
              {pick("أتممت المصحف كله بحمد الله، تقبّل الله منك.", "You have completed the whole Quran, praise be to Allah. May Allah accept it from you.")}
            </Text>
          </SulyCard>
        ) : plan.schedule.length === 0 ? null : (
          <>
            <SulyCard>
              <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(30), textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>
                {pick(`الباقي ${ad(plan.totalPages)} صفحة على ${ad(plan.days)} يومًا: نحو ${ad(plan.basePerDay)} صفحة كل يوم`, `${plan.totalPages} pages remain over ${plan.days} days: about ${plan.basePerDay} pages a day`)}
                {plan.extraDays > 0 ? pick("، وصفحة زائدة في أول " + ad(plan.extraDays) + (plan.extraDays === 1 ? " يوم" : " أيام"), ", with one extra page on the first " + plan.extraDays + (plan.extraDays === 1 ? " day" : " days")) : ""}.
              </Text>
              <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(24), textAlign: startAlign(), fontFamily: "Amiri" }}>
                {pick(`تبدأ من صفحة ${ad(plan.startPage)} وتختم بصفحة ${ad(QURAN_TOTAL_PAGES)}.`, `You start at page ${plan.startPage} and finish at page ${QURAN_TOTAL_PAGES}.`)}
              </Text>
              <ProgressBar value={plan.startPage - 1} max={QURAN_TOTAL_PAGES} />
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
                {pick("المقروء حتى الآن: " + ad(plan.startPage - 1) + " من " + ad(QURAN_TOTAL_PAGES) + " صفحة", "Read so far: " + (plan.startPage - 1) + " of " + QURAN_TOTAL_PAGES + " pages")}
              </Text>
            </SulyCard>
            <SectionTitle>{pick("جدول الأيام", "Daily schedule")}</SectionTitle>
            <SulyCard>
              <View style={{ flexDirection: rowDir(), alignItems: "center", paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: colors.gold }}>
                <Text style={{ width: 52, color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: "center" }}>{pick("اليوم", "Day")}</Text>
                <Text style={{ flex: 1, color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: "center" }}>{pick("من صفحة", "From")}</Text>
                <Text style={{ flex: 1, color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: "center" }}>{pick("إلى صفحة", "To")}</Text>
                <Text style={{ width: 60, color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: "center" }}>{pick("الصفحات", "Pages")}</Text>
                <Text style={{ width: 72, color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: "center" }}>{pick("الجزء", "Juz")}</Text>
              </View>
              {plan.schedule.map((entry, i) => (
                <View
                  key={entry.day}
                  accessible
                  accessibilityLabel={pick("اليوم " + ad(entry.day) + ": من صفحة " + ad(entry.fromPage) + " إلى " + ad(entry.toPage), "Day " + entry.day + ": page " + entry.fromPage + " to " + entry.toPage)}
                  style={{ flexDirection: rowDir(), alignItems: "center", paddingVertical: 9, backgroundColor: i % 2 === 0 ? "transparent" : colors.card, borderRadius: 10 }}
                >
                  <View style={{ width: 52, alignItems: "center" }}>
                    <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
                      <Text style={{ color: colors.gold, fontSize: fs(14), fontWeight: "900" }}>{ad(entry.day)}</Text>
                    </View>
                  </View>
                  <Text style={{ flex: 1, color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: "center", fontFamily: "Amiri-Bold" }}>{ad(entry.fromPage)}</Text>
                  <Text style={{ flex: 1, color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: "center", fontFamily: "Amiri-Bold" }}>{ad(entry.toPage)}</Text>
                  <Text style={{ width: 60, color: colors.muted, fontSize: fs(14), textAlign: "center", fontFamily: "Amiri" }}>{ad(entry.pages)}</Text>
                  <Text style={{ width: 72, color: colors.muted, fontSize: fs(13), textAlign: "center", fontFamily: "Amiri" }}>
                    {entry.startJuz === entry.endJuz ? ad(entry.startJuz) : ad(entry.startJuz) + "–" + ad(entry.endJuz)}
                  </Text>
                </View>
              ))}
            </SulyCard>
          </>
        )
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: fs(15), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" }}>
            {pick(`عدد الصفحات المقروءة لا يصح، اكتب عددًا من ٠ إلى ${ad(QURAN_TOTAL_PAGES)}.`, `That number of pages read is not valid. Enter a number from 0 to ${QURAN_TOTAL_PAGES}.`)}
          </Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
