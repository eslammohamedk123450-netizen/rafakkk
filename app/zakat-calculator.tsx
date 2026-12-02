import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FloatingBackButton, ScreenHeading, SulyCard, SulyInput, TinyTag, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { calculateZakat, parseAmount } from "@/lib/zakat/calc";
import { rowDir, startAlign } from "@/lib/i18n";

function money(value: number): string {
  const [whole, frac] = (Math.round(value * 100) / 100).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return ad(grouped + (frac === "00" ? "" : "٫" + frac));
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
        <ScreenHeading title="حاسبة الزكاة" subtitle="تقدير لزكاة المال: النقد والادخار وعروض التجارة والذهب المدخر." showBack />
        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>المعطيات</Text>
          <SulyInput label="سعر جرام الذهب عيار ٢١ اليوم (اكتبه من الصاغة أو من مصدر موثوق)" value={price} onChangeText={setPrice} placeholder="مثال: ٣٠٠٠" keyboardType="decimal-pad" />
          <SulyInput label="النقد والأرصدة المدخرة" value={cash} onChangeText={setCash} placeholder="٠" keyboardType="decimal-pad" />
          <SulyInput label="قيمة الذهب والفضة المدخرة للادخار (لا المستعملة للزينة)" value={gold} onChangeText={setGold} placeholder="٠" keyboardType="decimal-pad" />
          <SulyInput label="قيمة عروض التجارة بسعر السوق" value={trade} onChangeText={setTrade} placeholder="٠" keyboardType="decimal-pad" />
          <SulyInput label="ديون حالّة عليك" value={debts} onChangeText={setDebts} placeholder="٠" keyboardType="decimal-pad" />
          <Text style={{ color: colors.muted, fontSize: 14, textAlign: startAlign(), fontFamily: "Amiri" }}>هل تخصم الديون الحالّة من المال؟ المسألة فيها اختلاف مذكور بأسماء أصحابه في المدرسة الدينية.</Text>
          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <TinyTag title="لا أخصمها" selected={!deductDebts} onPress={() => setDeductDebts(false)} />
            <TinyTag title="أخصمها" selected={deductDebts} onPress={() => setDeductDebts(true)} />
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push("/school?section=sch-money&topic=zakat-debt-views" as never)}>
            <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "800", textAlign: startAlign() }}>اقرأ: هل الدين يمنع الزكاة؟</Text>
          </Pressable>
          <Text style={{ color: colors.muted, fontSize: 14, textAlign: startAlign(), fontFamily: "Amiri" }}>هل مر على هذا المال عام هجري كامل وهو فوق النصاب؟</Text>
          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <TinyTag title="نعم" selected={yearPassed} onPress={() => setYearPassed(true)} />
            <TinyTag title="لا" selected={!yearPassed} onPress={() => setYearPassed(false)} />
          </View>
        </SulyCard>

        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>النتيجة</Text>
          {result.needsPrice ? (
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 17, lineHeight: 32, fontFamily: "Amiri" }}>اكتب سعر جرام الذهب عيار ٢١ أولًا لنحسب النصاب.</Text>
          ) : (
            <>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 16, lineHeight: 30, fontFamily: "Amiri" }}>صافي المال بعد الديون: {money(result.net)}</Text>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 16, lineHeight: 30, fontFamily: "Amiri" }}>النصاب (٨٥ جرامًا من الذهب عيار ٢١): {money(result.nisab)}</Text>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, lineHeight: 34, fontWeight: "800", fontFamily: "Amiri-Bold" }}>
                {!result.reachedNisab
                  ? "مالك لم يبلغ النصاب، فلا زكاة فيه بحسب هذه الأرقام."
                  : !yearPassed
                    ? "مالك بلغ النصاب، ولا تجب الزكاة حتى يمر عليه عام هجري كامل."
                    : "الزكاة المقدّرة: " + money(result.amount)}
              </Text>
              {result.due ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13, fontFamily: "Amiri" }}>وهي ربع العشر، أي ٢٫٥٪ من صافي المال.</Text> : null}
            </>
          )}
        </SulyCard>

        <SulyCard>
          <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>تنبيه</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 15, lineHeight: 29, fontFamily: "Amiri" }}>
            هذه الحاسبة تقدير بسيط: النصاب ٨٥ جرامًا من الذهب عيار ٢١، والمقدار ٢٫٥٪، بشرط أن يكون المال فاضلًا عن الحاجات الأصلية وأن يمر عليه عام هجري. ولا تشمل زكاة الزروع والثمار. وفي الحالات الفردية، كالديون والشركات والذهب المشترك، اسأل عالمًا أو دار الإفتاء المصرية.
          </Text>
        </SulyCard>
      </ScrollView>
      <FloatingBackButton visible={floating.visible} />
    </SafeAreaView>
  );
}
