import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { QURAN_PAGE_COUNT, QURAN_SURAHS } from "@/lib/quran";
import { unitRangeLabel } from "@/lib/memorize/content";
import {
  RECITATION_LABEL, arabicDigits, chunkForDays, createPlan, daysForChunk, lastRecitation, recitationStats, unitsOf, unitDate,
  type Plan, type RecitationResult,
} from "@/lib/memorize/plan";
import { JUZ_COUNT, describeScope, encodeRanges, juzRanges, mergeRanges, pageRanges, scopeTotal, surahRanges, type QuranRange } from "@/lib/memorize/scope";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

export type ScopeMode = "surah" | "juz" | "pages" | "mix";

export const SCOPE_TABS: { id: ScopeMode; label: string }[] = [
  { id: "surah", label: "سورة أو آيات" },
  { id: "juz", label: "جزء كامل" },
  { id: "pages", label: "صفحات" },
  { id: "mix", label: "نطاق مخصص" },
];

const toInt = (s: string): number => (/^\d{1,4}$/.test(s.trim()) ? Number(s.trim()) : NaN);

/** اختيار نطاق الحفظ: جزء، أو صفحات، أو خليط من السور والأجزاء والصفحات. يعطي الناتج للمُولِّد عند الضغط على «توليد خطة تلقائية». */
export function HifzScopePicker({ mode, onGenerate }: { mode: Exclude<ScopeMode, "surah">; onGenerate: (ranges: QuranRange[], title: string) => void }) {
  const { colors } = useSulyTheme();
  const [juz, setJuz] = useState<number | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [mix, setMix] = useState<{ label: string; ranges: QuranRange[] }[]>([]);
  const [surahQ, setSurahQ] = useState("");
  const [note, setNote] = useState("");

  const pagesOk = useMemo(() => {
    const a = toInt(from);
    const b = to.trim() ? toInt(to) : a;
    return Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= a && b <= QURAN_PAGE_COUNT ? { a, b } : null;
  }, [from, to]);

  const mixRanges = useMemo(() => mergeRanges(mix.flatMap((m) => m.ranges)), [mix]);
  const addToMix = (label: string, ranges: QuranRange[]) => {
    if (!ranges.length) return;
    setNote("");
    setMix((m) => (m.some((x) => x.label === label) ? m : [...m, { label, ranges }]));
  };

  if (mode === "juz") {
    const sel = juz ? juzRanges(juz) : [];
    return (
      <View style={{ gap: 10 }}>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{pick("اختر الجزء الذي تريد حفظه كاملا.", "Choose the juz' you want to memorize in full.")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
          {Array.from({ length: JUZ_COUNT }, (_, i) => i + 1).map((n) => <TinyTag key={n} title={arabicDigits(n)} selected={juz === n} onPress={() => setJuz(n)} />)}
        </View>
        {juz ? <Text style={{ color: colors.text, textAlign: startAlign() }}>{pick(`الجزء ${arabicDigits(juz)}: ${arabicDigits(scopeTotal(sel))} آية`, `Juz' ${juz}: ${scopeTotal(sel)} verses`)}</Text> : null}
        <SulyButton title={pick("توليد خطة تلقائية", "Generate a plan automatically")} disabled={!juz} onPress={() => juz && onGenerate(sel, `الجزء ${arabicDigits(juz)}`)} />
      </View>
    );
  }

  if (mode === "pages") {
    const ranges = pagesOk ? pageRanges(pagesOk.a, pagesOk.b) : [];
    return (
      <View style={{ gap: 10 }}>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{pick(`اكتب رقم الصفحة، أو من صفحة إلى صفحة (من ١ إلى ${arabicDigits(QURAN_PAGE_COUNT)}).`, `Enter a page number, or a range of pages (1 to ${QURAN_PAGE_COUNT}).`)}</Text>
        <SulyInput label={pick("من صفحة", "From page")} value={from} onChangeText={setFrom} keyboardType="number-pad" placeholder="1" />
        <SulyInput label={pick("إلى صفحة (اتركها فارغة لصفحة واحدة)", "To page (leave empty for one page)")} value={to} onChangeText={setTo} keyboardType="number-pad" placeholder="" />
        {pagesOk ? <Text style={{ color: colors.text, textAlign: startAlign() }}>{pick(`${arabicDigits(scopeTotal(ranges))} آية`, `${scopeTotal(ranges)} verses`)}</Text> : (from || to) ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("رقم الصفحة غير صحيح.", "Invalid page number.")}</Text> : null}
        <SulyButton title={pick("توليد خطة تلقائية", "Generate a plan automatically")} disabled={!pagesOk} onPress={() => pagesOk && onGenerate(ranges, pagesOk.a === pagesOk.b ? `الصفحة ${arabicDigits(pagesOk.a)}` : `الصفحات ${arabicDigits(pagesOk.a)} إلى ${arabicDigits(pagesOk.b)}`)} />
      </View>
    );
  }

  const surahHits = surahQ.trim() ? QURAN_SURAHS.filter((s) => s.name.includes(surahQ.trim()) || String(s.id) === surahQ.trim()).slice(0, 6) : [];
  const pagesMixOk = pagesOk ? pageRanges(pagesOk.a, pagesOk.b) : [];
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(22) }}>{pick("اجمع ما تريد: سورًا كاملة، أو أجزاء، أو صفحات. تُرتَّب بترتيب المصحف وتُزال المكررات.", "Combine whatever you like: whole surahs, juz', or pages. They are put in Mushaf order and duplicates are removed.")}</Text>
      <SulyInput label={pick("أضف سورة (اسمها أو رقمها)", "Add a surah (name or number)")} value={surahQ} onChangeText={setSurahQ} placeholder={pick("مثال: الكهف", "e.g. Al-Kahf")} />
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {surahHits.map((s) => <TinyTag key={s.id} title={`+ ${s.name}`} onPress={() => { addToMix(`سورة ${s.name}`, surahRanges(s.id)); setSurahQ(""); }} />)}
      </View>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("أضف جزءًا", "Add a juz'")}</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 6 }}>
        {Array.from({ length: JUZ_COUNT }, (_, i) => i + 1).map((n) => <TinyTag key={n} title={`+ ${arabicDigits(n)}`} onPress={() => addToMix(`الجزء ${arabicDigits(n)}`, juzRanges(n))} />)}
      </View>
      <SulyInput label={pick("أضف صفحات: من", "Add pages: from")} value={from} onChangeText={setFrom} keyboardType="number-pad" placeholder="1" />
      <SulyInput label={pick("إلى (اختياري)", "To (optional)")} value={to} onChangeText={setTo} keyboardType="number-pad" placeholder="" />
      <SulyButton secondary title={pick("أضف الصفحات", "Add pages")} disabled={!pagesOk} onPress={() => { if (pagesOk) { addToMix(pagesOk.a === pagesOk.b ? `الصفحة ${arabicDigits(pagesOk.a)}` : `الصفحات ${arabicDigits(pagesOk.a)}–${arabicDigits(pagesOk.b)}`, pagesMixOk); setFrom(""); setTo(""); } }} />
      {note ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{note}</Text> : null}
      <SulyCard>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick("ما اخترته", "Your selection")}</Text>
        {mix.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), marginTop: 6 }}>{pick("لم تضف شيئًا بعد.", "Nothing added yet.")}</Text> : (
          <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {mix.map((m) => <TinyTag key={m.label} title={`${m.label} ✕`} selected onPress={() => setMix((x) => x.filter((y) => y.label !== m.label))} />)}
          </View>
        )}
        {mix.length ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 8 }}>{pick(`المجموع بعد إزالة المكرر: ${arabicDigits(scopeTotal(mixRanges))} آية`, `Total after removing duplicates: ${scopeTotal(mixRanges)} verses`)}</Text> : null}
      </SulyCard>
      <SulyButton title={pick("توليد خطة تلقائية", "Generate a plan automatically")} disabled={mix.length === 0} onPress={() => onGenerate(mixRanges, mix.length === 1 ? mix[0].label : describeScope(mixRanges))} />
    </View>
  );
}

const DAY_CHOICES = [7, 10, 15, 20, 30, 45, 60, 90];

/** معاينة الخطة المولّدة: يختار المستخدم عدد الأيام أو الكمية اليومية، ويرى جدول الأيام، ثم يحفظ. التعديل ممكن بعد الحفظ في أي وقت. */
export function HifzGenerate({ ranges, title, today, onSave }: { ranges: QuranRange[]; title: string; today: string; onSave: (plan: Plan) => void }) {
  const { colors } = useSulyTheme();
  const total = scopeTotal(ranges);
  const [days, setDays] = useState(() => Math.min(DAY_CHOICES[3], total));
  const [chunk, setChunk] = useState(() => chunkForDays(total, Math.min(DAY_CHOICES[3], total)));
  const setByDays = (d: number) => { const n = Math.max(1, Math.min(d, total)); setDays(n); setChunk(chunkForDays(total, n)); };
  const setByChunk = (c: number) => { const n = Math.max(1, Math.min(c, total)); setChunk(n); setDays(daysForChunk(total, n)); };
  const plan = useMemo(() => createPlan({ kind: "quran", ref: encodeRanges(ranges), title, total, chunk }, today), [ranges, title, total, chunk, today]);
  const units = unitsOf(plan).filter((u) => u.kind === "learn");
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? units : units.slice(0, 10);
  return (
    <View style={{ gap: 12 }}>
      <SulyCard>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", fontSize: fs(16) }}>{title}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), marginTop: 4 }}>{pick(`${arabicDigits(total)} آية، تُوزَّع على ${arabicDigits(units.length)} يوم، بمعدل ${arabicDigits(chunk)} آية في اليوم، ثم مراجعة كاملة.`, `${total} verses over ${units.length} days, about ${chunk} verses a day, then a full review.`)}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 10 }}>{pick("أريد إنهاء الحفظ خلال", "I want to finish within")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 6 }}>
          {DAY_CHOICES.filter((d) => d <= total).map((d) => <TinyTag key={d} title={pick(`${arabicDigits(d)} يوم`, `${d} days`)} selected={units.length === daysForChunk(total, chunkForDays(total, d))} onPress={() => setByDays(d)} />)}
        </View>
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 10 }}>{pick("أو عدّل الكمية اليومية يدويًا", "Or adjust the daily amount by hand")}</Text>
        <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 16, marginTop: 6 }}>
          <TinyTag title="−" onPress={() => setByChunk(chunk - 1)} />
          <Text style={{ color: colors.text, fontSize: fs(20), fontWeight: "800", minWidth: 90, textAlign: "center" }}>{pick(`${arabicDigits(chunk)} آية`, `${chunk} verses`)}</Text>
          <TinyTag title="+" onPress={() => setByChunk(chunk + 1)} />
        </View>
      </SulyCard>
      <SulyCard>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick("جدول الأيام", "Day schedule")}</Text>
        {shown.map((u) => (
          <View key={u.index} style={{ flexDirection: rowDir(), gap: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 6 }}>
            <Text style={{ color: colors.gold, fontWeight: "800", width: 92, textAlign: startAlign() }}>{u.title}</Text>
            <Text style={{ flex: 1, color: colors.text, textAlign: startAlign(), lineHeight: fs(22) }}>{unitRangeLabel(plan, u)}</Text>
          </View>
        ))}
        {units.length > 10 ? (
          <Pressable accessibilityRole="button" onPress={() => setShowAll((v) => !v)}><Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", marginTop: 8 }}>{showAll ? pick("إخفاء", "Hide") : pick(`عرض كل الأيام (${arabicDigits(units.length)})`, `Show all ${units.length} days`)}</Text></Pressable>
        ) : null}
      </SulyCard>
      <SulyButton title={pick("حفظ الخطة", "Save the plan")} onPress={() => onSave(plan)} />
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), lineHeight: fs(20) }}>{pick("يمكنك تعديل الخطة بعد الحفظ في أي وقت من «خططي»: الكمية اليومية، ومدة الانتقال بين الوحدات.", "After saving you can edit the plan at any time from \"My plans\": the daily amount and the gap between units.")}</Text>
    </View>
  );
}

/** جدول أيام الخطة المحفوظة: اليوم والتاريخ والمدى والحالة وآخر تسميع. */
export function PlanDayTable({ plan, next, dateLabel, onOpen }: { plan: Plan; next: number | null; dateLabel: (key: string) => string; onOpen: (index: number) => void }) {
  const { colors } = useSulyTheme();
  const units = unitsOf(plan);
  return (
    <SulyCard>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick("جدول الأيام", "Day schedule")}</Text>
      {units.map((u) => {
        const done = plan.done.includes(u.index);
        const rec = lastRecitation(plan, u.index);
        const label = unitRangeLabel(plan, u) ?? (u.kind === "review" ? pick("المراجعة الكاملة", "Full review") : "");
        return (
          <Pressable key={u.index} accessibilityRole="button" onPress={() => onOpen(u.index)} style={{ paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 6, gap: 2 }}>
            <View style={{ flexDirection: rowDir(), gap: 8, alignItems: "center" }}>
              <Text style={{ color: u.index === next ? colors.gold : colors.text, fontWeight: "800", flex: 1, textAlign: startAlign() }}>{u.title}</Text>
              <Text style={{ color: done ? colors.gold : colors.muted, fontSize: fs(12) }}>{done ? pick("تم", "Done") : u.index === next ? pick("التالي", "Next") : pick("قادم", "Upcoming")}</Text>
            </View>
            {label ? <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(14), lineHeight: fs(22) }}>{label}</Text> : null}
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>
              {dateLabel(unitDate(plan, u.index))}{rec ? ` · ${pick("التسميع", "Recited")}: ${RECITATION_LABEL[rec.result]}` : ""}
            </Text>
          </Pressable>
        );
      })}
    </SulyCard>
  );
}

const RESULTS: RecitationResult[] = ["clean", "hesitant", "redo"];

/** تسميع الوحدة: بعد أن يسمّع المستخدم من حفظه يسجل نتيجته. الافتراضي ثلاث نتائج، والتي تحتاج إعادة تعود إلى قائمة التسميع. */
export function RecitationCard({ plan, index, today, onRecord }: { plan: Plan; index: number; today: string; onRecord: (result: RecitationResult) => void }) {
  const { colors } = useSulyTheme();
  const last = lastRecitation(plan, index);
  return (
    <SulyCard style={{ gap: 8 }}>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", fontSize: fs(16) }}>{pick("التسميع", "Recitation check")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), lineHeight: fs(20) }}>{pick("أخفِ النص وسمِّع هذه الوحدة من حفظك، ثم سجّل النتيجة بصدق. «أحتاج إلى إعادة الحفظ» تُبقي الوحدة في قائمة التسميع المستحق.", "Hide the text and recite this unit from memory, then record the result honestly. \"I need to memorize again\" keeps the unit in your due list.")}</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {RESULTS.map((r) => <TinyTag key={r} title={RECITATION_LABEL[r]} selected={last?.date === today && last.result === r} onPress={() => onRecord(r)} />)}
      </View>
      {last ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("آخر تسميع: ", "Last recitation: ")}{RECITATION_LABEL[last.result]} ({last.date})</Text> : null}
    </SulyCard>
  );
}

export function RecitationSummary({ plan }: { plan: Plan }) {
  const { colors } = useSulyTheme();
  const s = recitationStats(plan);
  if (s.total === 0) return null;
  return (
    <SulyCard>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick("سجل التسميع", "Recitation log")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(22) }}>
        {pick(`${arabicDigits(s.total)} تسميع: ${arabicDigits(s.clean)} بلا خطأ، ${arabicDigits(s.hesitant)} مع تعثر، ${arabicDigits(s.redo)} تحتاج إعادة.`, `${s.total} recitations: ${s.clean} clean, ${s.hesitant} hesitant, ${s.redo} to redo.`)}
      </Text>
    </SulyCard>
  );
}

