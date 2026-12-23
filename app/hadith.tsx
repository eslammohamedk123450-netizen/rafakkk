import { fs } from "@/lib/typography";
import { HadithSharhButton } from "@/components/hadith-sharh";
import { activeHadiths } from "@/lib/content/hadith-active";
import { usePackData } from "@/lib/content-packs/loader";
import { useEffect, useMemo, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { IconChipGrid } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, useSulyTheme } from "@/components/suly-ui";
import { normalizeArabic } from "@/lib/library/normalize";
import { useAppStore } from "@/lib/app-store";
import { DISPUTED_HADITH_LABEL, isDisputedHadith } from "@/lib/content/hadith-disputed";
import {
  HADITHS,
  HADITH_CATEGORIES,
  CORE_HADITH_CATEGORIES,
  NAWAWI_CATEGORY,
  filterHadithsByCategory,
  formatHadithReference,
  formatHadithNumber,
  type Hadith,
  type HadithCategory,
} from "@/lib/content/hadith-data";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ShareCardModal } from "@/components/share-card-modal";
import { canShareAsCard, type ShareCardData } from "@/lib/share-card";
import { pick } from "@/lib/i18n/localize";
import { getLang } from "@/lib/i18n/core";

const CATEGORY_EN: Record<string, string> = {"الكل": "All", "أحاديث مختارة": "Selected hadiths", "الإخلاص والنية": "Sincerity and Intention", "الأخلاق": "Character", "الرحمة والرفق": "Mercy and Gentleness", "الصلاة": "Prayer", "العلم": "Knowledge", "الأسرة": "Family", "الصدق والأمانة": "Honesty and Trust", "الأربعون النووية": "The Forty Nawawi", "الإيمان": "Faith", "الطهارة": "Purification", "الصيام": "Fasting", "الصدقة والإنفاق": "Charity and Spending", "الذكر والدعاء": "Remembrance and Supplication", "الصبر والتوكل": "Patience and Reliance on Allah", "التوبة": "Repentance", "الجيرة والأرحام": "Neighbors and Kinship", "القرآن": "The Quran", "المعاملات وحقوق الناس": "Dealings and People's Rights", "الموت والآخرة": "Death and the Hereafter", "الحياء": "Modesty"};
const catLabel = (c: string) => (getLang() === "en" ? CATEGORY_EN[c] ?? c : c);
const FEATURED = "أحاديث مختارة";
const FAVORITE_PREFIX = "حديث-";
const FILTER_ICONS: Record<string, React.ComponentProps<typeof import("@expo/vector-icons").MaterialCommunityIcons>["name"]> = {
  "الكل": "view-grid-outline",
  [FEATURED]: "star-outline",
  "الإخلاص والنية": "lightbulb-on-outline",
  "الأخلاق": "hand-heart-outline",
  "الرحمة والرفق": "heart-outline",
  "الصلاة": "mosque",
  "العلم": "book-open-variant",
  "الأسرة": "account-group-outline",
  "الصدق والأمانة": "scale-balance",
  "الأربعون النووية": "numeric-1-box-multiple-outline",
  "الإيمان": "star-crescent",
  "الطهارة": "water-outline",
  "الصيام": "moon-waning-crescent",
  "الصدقة والإنفاق": "hand-coin-outline",
  "الذكر والدعاء": "hands-pray",
  "الصبر والتوكل": "shield-check-outline",
  "التوبة": "backup-restore",
  "الجيرة والأرحام": "home-heart",
  "القرآن": "book-open-page-variant-outline",
  "المعاملات وحقوق الناس": "handshake-outline",
  "الموت والآخرة": "weather-night",
  "الحياء": "emoticon-outline",
};

// أحاديث مختارة: أول حديث من كل تصنيف، اختيار ثابت لا يغيّر نص أي حديث.
const FEATURED_IDS = new Set(CORE_HADITH_CATEGORIES.map((category) => HADITHS.find((hadith) => hadith.category === category)?.id));
const FILTERS: (HadithCategory | "الكل" | typeof FEATURED)[] = ["الكل", FEATURED, ...HADITH_CATEGORIES];

function HadithAction({
  title,
  icon,
  onPress,
  selected = false,
}: {
  title: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  onPress: () => void;
  selected?: boolean;
}) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 42,
        flex: 1,
        flexDirection: rowDir(),
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: selected ? colors.gold : colors.border,
        backgroundColor: selected ? colors.card : "transparent",
        paddingHorizontal: 4,
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <MaterialCommunityIcons name={icon} size={16} color={selected ? colors.gold : colors.muted} />
      <Text numberOfLines={1} style={{ color: selected ? colors.gold : colors.text, fontSize: fs(11), fontWeight: "800" }}>{title}</Text>
    </Pressable>
  );
}

function HadithCard({
  hadith,
  favorite,
  copied,
  copyError,
  onCopy,
  onFavorite,
  onShareCard,
}: {
  hadith: Hadith;
  favorite: boolean;
  copied: boolean;
  copyError: boolean;
  onCopy: () => void;
  onFavorite: () => void;
  onShareCard?: () => void;
}) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  return (
    <SulyCard style={{ gap: 13 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ backgroundColor: colors.card, borderRadius: 99, paddingHorizontal: 11, paddingVertical: 6 }}>
          <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "800" }}>
            {hadith.nawawi ? pick(`${NAWAWI_CATEGORY} · الحديث ${formatHadithNumber(hadith.nawawi)}`, `${catLabel(NAWAWI_CATEGORY)} · Hadith ${hadith.nawawi}`) : catLabel(hadith.category)}
          </Text>
        </View>
        {hadith.source && isDisputedHadith(hadith.source) ? (
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 5, borderColor: colors.gold, borderWidth: 1, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 }}>
            <MaterialCommunityIcons name="alert-circle-outline" size={14} color={colors.gold} />
            <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "800" }}>{pick(DISPUTED_HADITH_LABEL, "Grading disputed")}</Text>
          </View>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? pick("إزالة الحديث من المفضلة", "Remove hadith from favorites") : pick("إضافة الحديث إلى المفضلة", "Add hadith to favorites")}
          onPress={onFavorite}
          hitSlop={8}
          style={{ padding: 5 }}
        >
          <MaterialCommunityIcons name={favorite ? "heart" : "heart-outline"} size={23} color={favorite ? colors.gold : colors.muted} />
        </Pressable>
      </View>

      <Text selectable style={{ color: colors.text, fontSize: fs(20), lineHeight: fs(38), textAlign: startAlign(), fontFamily: "Amiri" }}>
        {hadith.text}
      </Text>

      <View style={{ gap: 5, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("الراوي: ", "Narrator: ")}{hadith.narrator}</Text>
        <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>
          {formatHadithReference(hadith)}
        </Text>
      </View>

      <View style={{ flexDirection: rowDir(), gap: 8 }}>
        <HadithAction
          title={copied ? pick("تم النسخ", "Copied") : pick("نسخ الحديث", "Copy hadith")}
          icon={copied ? "check" : "content-copy"}
          onPress={onCopy}
          selected={copied}
        />
        <HadithAction
          title={favorite ? pick("في المفضلة", "In favorites") : pick("إضافة للمفضلة", "Add to favorites")}
          icon={favorite ? "heart" : "heart-outline"}
          onPress={onFavorite}
          selected={favorite}
        />
        {onShareCard ? <HadithAction title={t("shareCard.button")} icon="share-variant-outline" onPress={onShareCard} selected={false} /> : null}
        <HadithSharhButton book={hadith.book} number={hadith.number} variant="action" />
      </View>
      {copyError ? (
        <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>
          {pick("تعذّر النسخ؛ حاول مرة أخرى", "Could not copy; try again")}
        </Text>
      ) : null}
    </SulyCard>
  );
}

/** عدد الأحاديث المعروضة دفعة واحدة؛ عرض المئات معًا يثقل الشاشة. */
const HADITH_PAGE_SIZE = 25;
const SEARCHABLE_CACHE = new Map<string, string>();
/** النص المطبَّع للبحث يُحسب مرة واحدة لكل حديث بدل كل ضغطة مفتاح. */
function searchableText(hadith: Hadith): string {
  let cached = SEARCHABLE_CACHE.get(hadith.id);
  if (cached === undefined) {
    cached = normalizeArabic([hadith.text, hadith.narrator, hadith.category].join(" "));
    SEARCHABLE_CACHE.set(hadith.id, cached);
  }
  return cached;
}

export default function HadithScreen() {
  const { colors } = useSulyTheme();
  const { store, updateStore } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<HadithCategory | "الكل" | typeof FEATURED>("الكل");
  const [query, setQuery] = useState("");
  const { t } = useLanguage();
  const [shareCard, setShareCard] = useState<ShareCardData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
  const { id: focusParam } = useLocalSearchParams<{ id?: string }>();
  const focusId = focusParam ? String(focusParam) : null;

  const [shown, setShown] = useState(HADITH_PAGE_SIZE);
  useEffect(() => { setShown(HADITH_PAGE_SIZE); }, [activeCategory, query, focusId]);

  const hadithPack = usePackData("hadith", null as unknown);
  const visibleHadiths = useMemo(() => {
    const base = activeCategory === FEATURED
      ? activeHadiths().filter((hadith) => FEATURED_IDS.has(hadith.id))
      : filterHadithsByCategory(activeCategory, activeHadiths());
    const words = normalizeArabic(query).split(" ").filter(Boolean);
    // قادم من البحث: يظهر الحديث المطلوب أولًا ثم بقية الأحاديث.
    const focused = focusId ? activeHadiths().find((hadith) => hadith.id === focusId) : undefined;
    const ordered = focused && words.length === 0 ? [focused, ...base.filter((hadith) => hadith.id !== focused.id)] : base;
    if (words.length === 0) return ordered;
    return base.filter((hadith) => {
      const searchable = searchableText(hadith);
      return words.every((word) => searchable.includes(word));
    });
  }, [activeCategory, query, focusId, hadithPack]);

  const toggleFavorite = (hadith: Hadith) => {
    const key = FAVORITE_PREFIX + hadith.id;
    updateStore((current) => ({
      ...current,
      favorites: current.favorites.includes(key)
        ? current.favorites.filter((value) => value !== key)
        : [...current.favorites, key],
    }));
  };

  const copyHadith = async (hadith: Hadith) => {
    const text = hadith.text + pick("\nالراوي: ", "\nNarrator: ") + hadith.narrator + "\n" + formatHadithReference(hadith);
    try {
      const copied = await Clipboard.setStringAsync(text);
      setCopiedId(copied ? hadith.id : null);
      setCopyErrorId(copied ? null : hadith.id);
    } catch {
      setCopiedId(null);
      setCopyErrorId(hadith.id);
    }
  };

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title={pick("مكتبة الأحاديث", "Hadith Library")} subtitle={pick("الأربعون النووية وأحاديث الموضوعات من الكتب الستة", "The Forty Nawawi and thematic hadiths from the Six Books")} showBack />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
          <MaterialCommunityIcons name="book-check-outline" size={21} color={colors.gold} />
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(15), textAlign: startAlign(), flex: 1 }}>
            {pick("كل الأحاديث في مكان واحد", "All the hadiths in one place")}
          </Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(21), textAlign: startAlign() }}>
          {pick("المتون معروضة بالتشكيل، مع الراوي واسم الكتاب ورقم الحديث، وما اختلف في درجته عليه علامة.", "Texts are shown with full vowel marks, with the narrator, book name and hadith number. Hadiths whose grading is disputed are marked.")}
        </Text>
        <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>
          {pick(`${String(activeHadiths().length).replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} حديثًا`, `${activeHadiths().length} hadiths`)}
        </Text>
      </SulyCard>

      <IconChipGrid
        items={FILTERS.map((category) => ({ id: category, label: catLabel(category), icon: FILTER_ICONS[category] ?? "star-outline" }))}
        selected={activeCategory}
        onSelect={(category) => {
          setActiveCategory(category as typeof activeCategory);
          setCopiedId(null);
          setCopyErrorId(null);
        }}
      />

      <SulyInput label={pick("بحث في الأحاديث", "Search hadiths")} value={query} onChangeText={setQuery} placeholder={pick("اكتب كلمة أو عبارة", "Type a word or phrase")} />

      {visibleHadiths.length === 0 ? (
        <SulyCard>
          <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("لا توجد نتائج", "No results")}</Text>
        </SulyCard>
      ) : null}
      <View style={{ gap: 12 }}>
        {visibleHadiths.slice(0, shown).map((hadith) => {
          const favorite = store.favorites.includes(FAVORITE_PREFIX + hadith.id);
          return (
            <HadithCard
              key={hadith.id}
              hadith={hadith}
              favorite={favorite}
              copied={copiedId === hadith.id}
              copyError={copyErrorId === hadith.id}
              onCopy={() => void copyHadith(hadith)}
              onFavorite={() => toggleFavorite(hadith)}
              onShareCard={
                canShareAsCard(hadith.text) && !(hadith.source && isDisputedHadith(hadith.source))
                  ? () => setShareCard({ kind: "hadith", text: hadith.text, heading: t("shareCard.heading.hadith"), reference: formatHadithReference(hadith), subline: t("shareCard.narrator", { name: hadith.narrator }) })
                  : undefined
              }
            />
          );
        })}
      </View>
      {visibleHadiths.length > shown ? (
        <SulyButton title={`${t("hadith.showMore")} (${(visibleHadiths.length - shown).toLocaleString(getLang() === "en" ? "en-US" : "ar-EG")})`} secondary onPress={() => setShown((n) => n + HADITH_PAGE_SIZE)} />
      ) : null}
      <ShareCardModal card={shareCard} onClose={() => setShareCard(null)} />
    </AppScreen>
  );
}
