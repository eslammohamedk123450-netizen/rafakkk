import { fs } from "@/lib/typography";
import { useCallback, useMemo, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, useSulyTheme, ProgressBar } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { getContentEntries, type StoredContentRecord } from "@/lib/local-db";
import { ad } from "@/lib/arabic-digits";
import { DuasPanel } from "@/components/duas-panel";
import { startAlign, useLanguage } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

const CATEGORY_EN: Record<string, string> = {
  morning: "Morning", evening: "Evening", after_prayer: "After prayer", sleep_wake: "Sleep and waking", home: "Entering and leaving home",
  food: "Food and drink", travel: "Travel", istighfar: "Seeking forgiveness", salawat: "Blessings on the Prophet ﷺ", tasbih: "Tasbih and tahlil",
  quran: "Quran", dua: "Supplications", wudu: "Adhkar of wudu", mosque: "Adhkar of the mosque", prayer: "Adhkar of prayer", favorites: "Favorites", custom: "Custom",
};

const categories = [
  { id: "morning", label: "الصباح" },
  { id: "evening", label: "المساء" },
  { id: "after_prayer", label: "بعد الصلاة" },
  { id: "sleep_wake", label: "النوم والاستيقاظ" },
  { id: "home", label: "دخول وخروج المنزل" },
  { id: "food", label: "الطعام والشراب" },
  { id: "travel", label: "السفر" },
  { id: "istighfar", label: "الاستغفار" },
  { id: "salawat", label: "الصلاة على النبي ﷺ" },
  { id: "tasbih", label: "التسبيح والتهليل" },
  { id: "quran", label: "القرآن" },
  { id: "dua", label: "الأدعية" },
  { id: "wudu", label: "أذكار الوضوء" },
  { id: "mosque", label: "أذكار المسجد" },
  { id: "prayer", label: "أذكار الصلاة" },
  { id: "favorites", label: "المفضلة" },
  { id: "custom", label: "مخصص" },
];

const CATEGORY_ICONS: Record<string, IconChip["icon"]> = {
  morning: "weather-sunset-up",
  evening: "weather-sunset-down",
  after_prayer: "hands-pray",
  sleep_wake: "bed-clock",
  home: "home-outline",
  food: "food-fork-drink",
  travel: "airplane",
  istighfar: "restore",
  salawat: "star-crescent",
  tasbih: "counter",
  quran: "book-open-variant",
  dua: "hand-heart-outline",
  wudu: "water",
  mosque: "mosque",
  prayer: "human-handsup",
  favorites: "heart",
  custom: "pencil-outline",
};

type DisplayEntry = StoredContentRecord & { custom?: boolean };

export default function AdhkarScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const [records, setRecords] = useState<StoredContentRecord[]>([]);
  const { t } = useLanguage();
  const [tab, setTab] = useState<"adhkar" | "duas">("adhkar");
  const [category, setCategory] = useState("morning");
  const [showComposer, setShowComposer] = useState(false);
  const [customTitle, setCustomTitle] = useState("");
  const [customBody, setCustomBody] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetTasbeeh, setConfirmResetTasbeeh] = useState(false);

  const refresh = useCallback(() => {
    let active = true;
    getContentEntries().then((items) => { if (active) setRecords(items); }).catch((error) => console.warn("Unable to load local dhikr library", error));
    return () => { active = false; };
  }, []);
  useFocusEffect(refresh);

  const entries = useMemo<DisplayEntry[]>(() => {
    const custom = store.customDhikr.map((item) => ({
      id: item.id,
      category: item.category,
      title: item.title,
      body: item.body,
      repetition: pick(`${ad(item.target)} مرة كهدف شخصي`, `${item.target} times as a personal goal`),
      sourceName: pick("نص مخصص من المستخدم", "Custom text from the user"),
      sourceReference: pick("لم تتم مراجعته كمصدر ديني", "Not reviewed as a religious source"),
      sourceUrl: "",
      authenticity: pick("مخصص", "Custom"),
      origin: "builtin" as const,
      custom: true,
    }));
    return [...records, ...custom];
  }, [records, store.customDhikr]);
  const visibleEntries = entries.filter((entry) => {
    if (category === "favorites") return store.favorites.includes(entry.id);
    if (category === "home" || category === "food" || category === "travel") {
      return entry.id.startsWith(`builtin-${category}-`);
    }
    if (category === "dua") {
      return entry.category === "dua" && !/^(builtin-home-|builtin-food-|builtin-travel-)/.test(entry.id);
    }
    return entry.category === category;
  });
  const todayCounts = store.dhikrCounts[today] ?? {};
  const totalCount = Object.values(todayCounts).reduce((sum, count) => sum + count, 0) + (store.tasbeehCounts[today] ?? 0);

  const addCount = (id: string) => updateStore((current) => {
    const counts = current.dhikrCounts[today] ?? {};
    return { ...current, dhikrCounts: { ...current.dhikrCounts, [today]: { ...counts, [id]: (counts[id] ?? 0) + 1 } } };
  });
  const toggleFavorite = (id: string) => updateStore((current) => ({ ...current, favorites: current.favorites.includes(id) ? current.favorites.filter((value) => value !== id) : [...current.favorites, id] }));
  const undoTasbeeh = () => {
    setConfirmResetTasbeeh(false);
    updateStore((current) => ({ ...current, tasbeehCounts: { ...current.tasbeehCounts, [today]: Math.max(0, (current.tasbeehCounts[today] ?? 0) - 1) } }));
  };
  const resetTasbeeh = () => {
    if (!confirmResetTasbeeh) { setConfirmResetTasbeeh(true); return; }
    setConfirmResetTasbeeh(false);
    updateStore((current) => ({ ...current, tasbeehCounts: { ...current.tasbeehCounts, [today]: 0 } }));
  };
  const undoCount = (id: string) => updateStore((current) => {
    const counts = current.dhikrCounts[today] ?? {};
    return { ...current, dhikrCounts: { ...current.dhikrCounts, [today]: { ...counts, [id]: Math.max(0, (counts[id] ?? 0) - 1) } } };
  });
  const deleteCustom = (id: string) => {
    if (confirmDeleteId !== id) { setConfirmDeleteId(id); return; }
    setConfirmDeleteId(null);
    updateStore((current) => ({
      ...current,
      customDhikr: current.customDhikr.filter((item) => item.id !== id),
      favorites: current.favorites.filter((value) => value !== id),
    }));
  };
  const addCustom = () => {
    if (!customTitle.trim() || !customBody.trim()) return;
    const item = { id: `custom-${Date.now()}`, title: customTitle.trim(), body: customBody.trim(), target: 1, category: "custom" };
    updateStore((current) => ({ ...current, customDhikr: [...current.customDhikr, item] }));
    setCustomTitle("");
    setCustomBody("");
    setShowComposer(false);
  };
  return (
    <AppScreen>
      <ScreenHeading
        title={pick("الأذكار", "Adhkar")}
        subtitle={pick(`${ad(totalCount)} مرة مما سجلته اليوم`, `${totalCount} times logged today`)}
        action={
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Pressable onPress={() => router.push("/(tabs)/favorites")} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }} accessibilityRole="button" accessibilityLabel={pick("المفضلة", "Favorites")}>
              <MaterialCommunityIcons name="heart-outline" size={23} color={colors.gold} />
            </Pressable>
            <Pressable onPress={() => setShowComposer(true)} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }} accessibilityLabel={pick("إضافة ذكر مخصص", "Add a custom dhikr")}>
              <MaterialCommunityIcons name="plus" size={24} color={colors.gold} />
            </Pressable>
          </View>
        }
      />
      <View style={{ flexDirection: "row", gap: 8 }}>
        {(["adhkar", "duas"] as const).map((id) => (
          <Pressable key={id} onPress={() => setTab(id)} accessibilityRole="button" accessibilityState={{ selected: tab === id }} style={{ flex: 1, minHeight: 44, borderRadius: 14, borderWidth: 1, borderColor: tab === id ? colors.gold : colors.border, backgroundColor: tab === id ? colors.card : "transparent", alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: tab === id ? colors.gold : colors.text, fontWeight: "700" }}>{t(id === "adhkar" ? "adhkar.tab.adhkar" : "adhkar.tab.duas")}</Text>
          </Pressable>
        ))}
      </View>
      {tab === "duas" ? <DuasPanel /> : (
        <>
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign(), fontSize: fs(17) }}>{pick("عداد التسبيح", "Tasbih counter")}</Text>
        <Text style={{ color: colors.gold, fontSize: fs(34), fontWeight: "800", textAlign: "center" }}>{ad(store.tasbeehCounts[today] ?? 0)}</Text>
        {store.tasbeehGoal ? <><ProgressBar value={store.tasbeehCounts[today] ?? 0} max={store.tasbeehGoal} color={colors.gold} /><Text style={{ color: colors.muted, textAlign: "center" }}>{pick("هدفك الاختياري", "Your optional goal")}: {ad(store.tasbeehGoal)}</Text></> : <Text style={{ color: colors.muted, textAlign: "center" }}>{pick("لا يوجد هدف يومي محدد", "No daily goal set")}</Text>}
        <View style={{ flexDirection: "row", gap: 10 }}>
          <SulyButton title={pick("تسبيحة", "Tasbih")} onPress={() => updateStore((current) => ({ ...current, tasbeehCounts: { ...current.tasbeehCounts, [today]: (current.tasbeehCounts[today] ?? 0) + 1 } }))} />
          <SulyButton title={store.tasbeehGoal ? pick(`الهدف ${ad(store.tasbeehGoal)}`, `Goal ${store.tasbeehGoal}`) : pick("هدف اختياري", "Optional goal")} secondary onPress={() => updateStore((current) => ({ ...current, tasbeehGoal: current.tasbeehGoal ? null : 33 }))} />
        </View>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <SulyButton title={pick("تراجع عن تسبيحة", "Undo one")} secondary onPress={undoTasbeeh} disabled={(store.tasbeehCounts[today] ?? 0) === 0} />
          <SulyButton title={confirmResetTasbeeh ? pick("اضغط للتأكيد", "Tap to confirm") : pick("تصفير العدّاد", "Reset counter")} secondary onPress={resetTasbeeh} disabled={(store.tasbeehCounts[today] ?? 0) === 0} />
        </View>
      </SulyCard>

      <IconChipGrid items={categories.map((item) => ({ ...item, label: pick(item.label, CATEGORY_EN[item.id] ?? item.label), icon: CATEGORY_ICONS[item.id] ?? "star-outline" }))} selected={category} onSelect={setCategory} />

      {visibleEntries.length === 0 ? (
        <SulyCard><Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{category === "favorites" ? pick("لا توجد أذكار مفضلة بعد", "No favorite adhkar yet") : category === "custom" ? pick("لم تضف أذكارًا مخصصة بعد", "You have not added custom adhkar yet") : pick("لا يوجد محتوى في هذا القسم حاليًا", "There is no content in this section yet")}</Text><Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("يمكنك إضافة نصوصك الخاصة أو تحديث المكتبة عند توفر حزمة منشورة. المحتوى الأساسي المتوفر يعمل دون اتصال.", "You can add your own texts or update the library when a published pack is available. The built-in content works offline.")}</Text></SulyCard>
      ) : visibleEntries.map((entry) => {
        const count = todayCounts[entry.id] ?? 0;
        const favorite = store.favorites.includes(entry.id);
        const gradeRepeated = !!entry.authenticity && (entry.sourceReference ?? "").trim().endsWith(entry.authenticity);
        return (
          <SulyCard key={entry.id}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Pressable onPress={() => toggleFavorite(entry.id)} accessibilityLabel={favorite ? pick("إزالة من المفضلة", "Remove from favorites") : pick("إضافة إلى المفضلة", "Add to favorites")} style={{ padding: 5 }}><MaterialCommunityIcons name={favorite ? "heart" : "heart-outline"} size={22} color={favorite ? colors.gold : colors.muted} /></Pressable>
              <View style={{ flex: 1, alignItems: "flex-end", marginRight: 8 }}><Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "700", textAlign: startAlign() }}>{entry.title}</Text>{entry.repetition ? <Text style={{ color: colors.gold, fontSize: fs(12), marginTop: 3 }}>{entry.repetition}</Text> : null}</View>
            </View>
            <Text selectable style={{ color: colors.text, fontSize: fs(20), lineHeight: fs(38), textAlign: startAlign(), fontFamily: "Amiri" }}>{entry.body}</Text>
            <View style={{ padding: 11, borderRadius: 13, backgroundColor: colors.card, gap: 4 }}>
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{entry.sourceReference}</Text>
              {entry.authenticity && entry.authenticity !== pick("مخصص", "Custom") ? (gradeRepeated ? null : <Text style={{ color: colors.accent, fontSize: fs(12), textAlign: startAlign() }}>{pick("الحكم المنقول", "Reported grading")}: {entry.authenticity}</Text>) : <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("نص مخصص؛ لم تتم مراجعته كمصدر ديني.", "Custom text; not reviewed as a religious source.")}</Text>}
            </View>
            <SulyButton title={pick(`سجّل الذكر · ${ad(count)} اليوم`, `Log dhikr · ${count} today`)} secondary onPress={() => addCount(entry.id)} />
            {count > 0 ? <SulyButton title={pick("تراجع عن تسجيل واحد", "Undo one")} secondary onPress={() => undoCount(entry.id)} /> : null}
            {entry.custom ? <SulyButton title={confirmDeleteId === entry.id ? pick("اضغط مرة أخرى لتأكيد الحذف", "Tap again to confirm delete") : pick("حذف هذا الذكر", "Delete this dhikr")} secondary onPress={() => deleteCustom(entry.id)} /> : null}
          </SulyCard>
        );
      })}
        </>
      )}

      <Modal visible={showComposer} transparent animationType="fade" onRequestClose={() => setShowComposer(false)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "center", padding: 20 }}>
          <SulyCard>
            <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "700", textAlign: startAlign() }}>{pick("ذكر مخصص", "Custom dhikr")}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("يُحفظ هذا النص على جهازك ويُعرض بوضوح على أنه مخصص ولم يُراجع كمصدر ديني.", "This text is saved on your device and clearly shown as custom and not reviewed as a religious source.")}</Text>
            <SulyInput label={pick("العنوان", "Title")} value={customTitle} onChangeText={setCustomTitle} placeholder={pick("عنوان الذكر", "Dhikr title")} />
            <SulyInput label={pick("النص", "Text")} value={customBody} onChangeText={setCustomBody} placeholder={pick("اكتب النص الذي تريد حفظه", "Write the text you want to save")} multiline />
            <SulyButton title={pick("حفظ على هذا الجهاز", "Save on this device")} onPress={addCustom} disabled={!customTitle.trim() || !customBody.trim()} />
            <SulyButton title={pick("إلغاء", "Cancel")} secondary onPress={() => setShowComposer(false)} />
          </SulyCard>
        </View>
      </Modal>
    </AppScreen>
  );
}
