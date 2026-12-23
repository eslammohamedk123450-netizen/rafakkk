import { fs } from "@/lib/typography";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FloatingBackButton, ScreenHeading, SulyCard, SulyInput, TinyTag, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { calculateZakat, parseAmount } from "@/lib/zakat/calc";
import { rowDir, startAlign } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/core";
import { pick } from "@/lib/i18n/localize";

function money(value: number): string {
  const [whole, frac] = (Math.round(value * 100) / 100).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, getLang() === "en" ? "," : "٬");
  return ad(grouped + (frac === "00" ? "" : (getLang() === "en" ? "." : "٫") + frac));
}

export default function ZakatCalculatorScreen() {
  const { colors } = useSulyTheme();
  const floating = useFloatingBack();
  const [price, setPrice] = useState("");
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [trade, setTrade] = useState("");
  const [debts, setDebts] = useState("");
  const [deductDebts, setDeductDebts] = useState(false);
  const router = useRouter();
  const [yearPassed, setYearPassed] = useState(true);
  const result = calculateZakat({
    goldPricePerGram: parseAmount(price),
    cash: parseAmount(cash),
    savedGoldSilverValue: parseAmount(gold),
    tradeGoods: parseAmount(trade),
    debtsDue: parseAmount(debts),
    deductDebts,
    yearPassed,
  });

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView keyboardShouldPersistTaps="handled" onScroll={floating.onScroll} scrollEventThrottle={16} contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 24, gap: 14 }}>
        <ScreenHeading title={pick("حاسبة الزكاة", "Zakat Calculator")} subtitle={pick("تقدير لزكاة المال: النقد والادخار وعروض التجارة والذهب المدخر.", "An estimate of zakat on wealth: cash, savings, trade goods and saved gold.")} showBack />
        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>{pick("المعطيات", "Inputs")}</Text>
          <SulyInput label={pick("سعر جرام الذهب عيار ٢١ اليوم (اكتبه من الصاغة أو من مصدر موثوق)", "Today's price per gram of 21-karat gold (enter it from a jeweler or a reliable source)")} value={price} onChangeText={setPrice} placeholder={pick("مثال: ٣٠٠٠", "Example: 3000")} keyboardType="decimal-pad" />
          <SulyInput label={pick("النقد والأرصدة المدخرة", "Cash and saved balances")} value={cash} onChangeText={setCash} placeholder={pick("٠", "0")} keyboardType="decimal-pad" />
          <SulyInput label={pick("قيمة الذهب والفضة المدخرة للادخار (لا المستعملة للزينة)", "Value of gold and silver kept as savings (not worn as jewelry)")} value={gold} onChangeText={setGold} placeholder={pick("٠", "0")} keyboardType="decimal-pad" />
          <SulyInput label={pick("قيمة عروض التجارة بسعر السوق", "Value of trade goods at market price")} value={trade} onChangeText={setTrade} placeholder={pick("٠", "0")} keyboardType="decimal-pad" />
          <SulyInput label={pick("ديون حالّة عليك", "Debts you owe that are due now")} value={debts} onChangeText={setDebts} placeholder={pick("٠", "0")} keyboardType="decimal-pad" />
          <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" }}>{pick("هل تخصم الديون الحالّة من المال؟ المسألة فيها اختلاف مذكور بأسماء أصحابه في المدرسة الدينية.", "Do you deduct due debts from the wealth? Scholars differ on this, and the differences are listed by name in the religious school section.")}</Text>
          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <TinyTag title={pick("لا أخصمها", "Don't deduct")} selected={!deductDebts} onPress={() => setDeductDebts(false)} />
            <TinyTag title={pick("أخصمها", "Deduct")} selected={deductDebts} onPress={() => setDeductDebts(true)} />
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push("/school?section=sch-money&topic=zakat-debt-views" as never)}>
            <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>{pick("اقرأ: هل الدين يمنع الزكاة؟", "Read: does debt prevent zakat?")}</Text>
          </Pressable>
          <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" }}>{pick("هل مر على هذا المال عام هجري كامل وهو فوق النصاب؟", "Has a full Hijri year passed on this wealth while it was above the nisab?")}</Text>
          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <TinyTag title={pick("نعم", "Yes")} selected={yearPassed} onPress={() => setYearPassed(true)} />
            <TinyTag title={pick("لا", "No")} selected={!yearPassed} onPress={() => setYearPassed(false)} />
          </View>
        </SulyCard>

        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>{pick("النتيجة", "Result")}</Text>
          {result.needsPrice ? (
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(17), lineHeight: fs(32), fontFamily: "Amiri" }}>{pick("اكتب سعر جرام الذهب عيار ٢١ أولًا لنحسب النصاب.", "Enter the 21-karat gold price per gram first so we can work out the nisab.")}</Text>
          ) : (
            <>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(16), lineHeight: fs(30), fontFamily: "Amiri" }}>{pick("صافي المال بعد الديون: ", "Net wealth after debts: ")}{money(result.net)}</Text>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(16), lineHeight: fs(30), fontFamily: "Amiri" }}>{pick("النصاب (٨٥ جرامًا من الذهب عيار ٢١): ", "Nisab (85 grams of 21-karat gold): ")}{money(result.nisab)}</Text>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(18), lineHeight: fs(34), fontWeight: "800", fontFamily: "Amiri-Bold" }}>
                {!result.reachedNisab
                  ? pick("مالك لم يبلغ النصاب، فلا زكاة فيه بحسب هذه الأرقام.", "Your wealth has not reached the nisab, so no zakat is due on it based on these figures.")
                  : !yearPassed
                    ? pick("مالك بلغ النصاب، ولا تجب الزكاة حتى يمر عليه عام هجري كامل.", "Your wealth has reached the nisab, but zakat is not due until a full Hijri year has passed on it.")
                    : pick("الزكاة المقدّرة: ", "Estimated zakat: ") + money(result.amount)}
              </Text>
              {result.due ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), fontFamily: "Amiri" }}>{pick("وهي ربع العشر، أي ٢٫٥٪ من صافي المال.", "That is one fortieth, or 2.5% of the net wealth.")}</Text> : null}
            </>
          )}
        </SulyCard>

        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>{pick("تنبيه", "Note")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(15), lineHeight: fs(29), fontFamily: "Amiri" }}>
            {pick("هذه الحاسبة تقدير بسيط: النصاب ٨٥ جرامًا من الذهب عيار ٢١، والمقدار ٢٫٥٪، بشرط أن يكون المال فاضلًا عن الحاجات الأصلية وأن يمر عليه عام هجري. ولا تشمل زكاة الزروع والثمار. وفي الحالات الفردية، كالديون والشركات والذهب المشترك، اسأل عالمًا أو دار الإفتاء المصرية.", "This calculator is a simple estimate: the nisab is 85 grams of 21-karat gold and the rate is 2.5%, provided the wealth is beyond basic needs and a Hijri year has passed on it. It does not cover zakat on crops and fruit. For individual cases such as debts, companies and shared gold, ask a scholar or Egypt's Dar al-Ifta.")}
          </Text>
        </SulyCard>
      </ScrollView>
      <FloatingBackButton visible={floating.visible} />
    </SafeAreaView>
  );
}
