import { useEffect, useMemo, useRef, useState } from "react";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import type { AudioSource } from "expo-audio";
import * as FileSystem from "expo-file-system/legacy";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import type { FamilySection } from "@/lib/content/family-data";
import type { FamilyEvidence, FamilyLecture, FamilyStep, FamilyTopic } from "@/lib/content/family-parents-data";
import { DISPUTED_HADITH_LABEL, isDisputedHadith } from "@/lib/content/hadith-disputed";
import { useInnerBack } from "@/hooks/use-inner-back";
import { ad, arabicCount } from "@/lib/arabic-digits";
import { HadithSharhButton } from "@/components/hadith-sharh";
import { FloatingBackButton, ScreenHeading, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { getLang, rowDir, startAlign, t, useLanguage } from "@/lib/i18n";
import { ShareExcerptButton } from "@/components/share-excerpt-button";
import { clipLine } from "@/lib/share-card";
import { localize, type DeepPartial } from "@/lib/i18n/localize";
import { packIdFromRoute, usePackSections } from "@/lib/content-packs/loader";
import { useOnDemandSections } from "@/lib/content-packs/ondemand";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const SECTION_ICONS: Record<string, IconName> = {
  "women-fiqh": "human-female",
  spouses: "handshake-outline",
  children: "human-child",
  parents: "human-male-female-child",
  relatives: "account-group-outline",
  inheritance: "scale-balance",
  social: "home-group",
  tahara: "water-outline",
  prayerpos: "human-handsup",
  tongue: "message-alert-outline",
  "s-home": "toilet",
  "s-sleep": "sleep",
  "s-hardship": "emoticon-sad-outline",
  "s-sick": "stethoscope",
  "s-weather": "weather-windy",
  "s-people": "account-group-outline",
  "s-decision": "compass-outline",
  "prayer-adhkar": "hands-pray",
  "marriage-rulings": "scale-balance",
  mahr: "ring",
  "choose-partner": "account-search-outline",
  khitba: "message-text-outline",
  contract: "file-sign",
  janaiz: "flower-tulip-outline",
  barzakh: "grave-stone",
  hearts: "heart-pulse",
  "sch-knowledge": "book-education",
  "sch-funeral": "flower-outline",
  "sch-health": "medical-bag",
  "sch-money": "scale-balance",
  "sch-heart": "heart-outline",
  "sch-hajj": "mosque",
  "sch-zakat": "hand-heart-outline",
  "sch-sawm": "weather-night",
  "ram-sawm": "weather-night",
  "civ-greeks": "bank",
  "civ-romans": "castle",
  "civ-persians": "crown-outline",
  "civ-india": "castle",
  "civ-saba": "palm-tree",
  "civ-phoenicia": "waves",
  "civ-babylon": "chess-rook",
  "civ-himyar": "castle",
  "civ-egypt": "pyramid",
  "civ-translation": "book-open-page-variant",
  "ram-qiyam": "star-four-points-outline",
  "ram-eid": "party-popper",
  "ram-adha": "sheep",
  "ram-nafl": "calendar-star",
  "rel-nations": "earth",
  "soc-repent": "shield-check-outline",
  "soc-money": "cash-multiple",
  "soc-mercy": "hand-heart",
  "rel-quran": "book-open-variant",
  "cul-compare": "swap-horizontal",
  "cul-scholars": "account-group-outline",
  "cul-centers": "city-variant-outline",
  "sci-aql": "atom",
  "sci-sharia": "book-open-page-variant",
  "sci-divide": "sitemap-outline",
  "pd-mistakes": "alert-circle-outline",
  "pd-travel": "bag-suitcase-outline",
  "pd-group": "account-group-outline",
  "pd-sunan": "star-circle-outline",
};

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function toArabicDigits(value: number): string {
  if (getLang() === "en") return String(value);
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

function sectionCountLabel(section: FamilySection): string {
  const count = section.topics?.length ?? 0;
  if (getLang() === "en") return count + (count === 1 ? " topic" : " topics");
  return arabicCount(count, { one: "موضوع واحد", two: "موضوعان", few: "موضوعات", many: "موضوعًا" });
}

function SectionCard({ section, onPress }: { section: FamilySection; onPress: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("sb.openSection", { title: section.title })}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, flex: 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, padding: 15, gap: 9, minHeight: 170 }}>
        <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name={SECTION_ICONS[section.id] ?? "bookmark-outline"} size={25} color={colors.gold} />
        </View>
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: "900", textAlign: startAlign(), lineHeight: 27, fontFamily: "Amiri-Bold" }}>{section.title}</Text>
        <Text numberOfLines={4} style={{ color: colors.muted, fontSize: 12.5, textAlign: startAlign(), lineHeight: 22, fontFamily: "Amiri" }}>{section.description}</Text>
        <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "800", textAlign: startAlign() }}>
          {sectionCountLabel(section)}
        </Text>
      </View>
    </Pressable>
  );
}

function TopicCard({ topic, onPress }: { topic: FamilyTopic; onPress: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("sb.openTopic", { title: topic.title })}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, flex: 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 14, gap: 9, minHeight: 128 }}>
        <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name={safeIcon(topic.icon)} size={23} color={colors.gold} />
        </View>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "900", textAlign: startAlign(), lineHeight: 26, fontFamily: "Amiri-Bold" }}>{topic.title}</Text>
        <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", textAlign: startAlign() }}>
          {getLang() === "en" ? (topic.lecture ? topic.lecture.chapters.length + (topic.lecture.chapters.length === 1 ? " chapter" : " chapters") : topic.items.length + (topic.items.length === 1 ? " text" : " texts")) : topic.lecture ? arabicCount(topic.lecture.chapters.length, { one: "فصل واحد", two: "فصلان", few: "فصول", many: "فصلًا" }) : arabicCount(topic.items.length, { one: "نص واحد", two: "نصّان", few: "نصوص", many: "نصًّا" })}
        </Text>
      </View>
    </Pressable>
  );
}

// تسجيل قصة صوتية: ملف مضمّن في الحزمة (قصة العينة) أو ملف بعيد يُحمَّل عند الطلب.
export type TopicAudio = { bundled?: AudioSource; remote?: string };

// بطاقة تشغيل قصة صوتية داخل موضوع. القصص البعيدة تُحمَّل عند أول ضغطة وتُخزَّن
// على الجهاز، فتعمل بعدها بلا اتصال بالإنترنت.
function TopicAudioCard({ topicId, title, audio, baseUrl }: { topicId: string; title: string; audio: TopicAudio; baseUrl?: string }) {
  const { colors } = useSulyTheme();
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const loadedRef = useRef(false);
  const [phase, setPhase] = useState<"checking" | "idle" | "downloading" | "ready">("checking");
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState("");

  const remoteUrl = audio.remote && baseUrl ? baseUrl + audio.remote : null;
  const localUri = FileSystem.documentDirectory + "stories/" + topicId + ".m4a";
  const playableSource = audio.bundled ?? (phase === "ready" ? localUri : null);

  useEffect(() => {
    let alive = true;
    setError("");
    if (audio.bundled) {
      setPhase("ready");
      return () => {
        alive = false;
      };
    }
    if (!remoteUrl) {
      setPhase("idle");
      return () => {
        alive = false;
      };
    }
    void FileSystem.getInfoAsync(localUri)
      .then((info) => {
        if (alive) setPhase(info.exists ? "ready" : "idle");
      })
      .catch(() => {
        if (alive) setPhase("idle");
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);

  const startDownload = async () => {
    if (!remoteUrl) return;
    setPhase("downloading");
    setDownloadProgress(0);
    setError("");
    try {
      await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + "stories/", { intermediates: true }).catch(() => undefined);
      const task = FileSystem.createDownloadResumable(remoteUrl, localUri, {}, (event) => {
        if (event.totalBytesExpectedToWrite > 0) {
          setDownloadProgress(event.totalBytesWritten / event.totalBytesExpectedToWrite);
        }
      });
      const result = await task.downloadAsync();
      if (result && result.status >= 200 && result.status < 300) {
        setPhase("ready");
      } else {
        void FileSystem.deleteAsync(localUri, { idempotent: true }).catch(() => undefined);
        setError("تعذر تحميل القصة الصوتية، حاول مرة أخرى.");
        setPhase("idle");
      }
    } catch {
      setError("تعذر الاتصال بالخادم، تحقق من الإنترنت وحاول مرة أخرى.");
      setPhase("idle");
    }
  };

  const toggle = () => {
    if (!playableSource) return;
    if (status.playing) {
      player.pause();
      return;
    }
    // عند انتهاء القصة يعيد الضغط التشغيل من أولها.
    if (status.duration > 0 && status.currentTime >= status.duration - 0.5) {
      void player.seekTo(0);
    }
    if (!loadedRef.current) {
      player.replace(playableSource);
      loadedRef.current = true;
    }
    player.play();
  };

  const progress = status.duration > 0 ? Math.min(100, (status.currentTime / status.duration) * 100) : 0;
  const downloading = phase === "downloading";

  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={(playableSource ? (status.playing ? "إيقاف مؤقت للقصة الصوتية " : "استمع إلى قصة ") : "حمّل القصة الصوتية ") + title}
          disabled={downloading || phase === "checking"}
          onPress={playableSource ? toggle : () => void startDownload()}
          style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, width: 52, height: 52, borderRadius: 26, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" })}
        >
          <MaterialCommunityIcons name={downloading ? "progress-download" : playableSource ? (status.playing ? "pause" : "play") : "download-outline"} size={26} color="#111111" />
        </Pressable>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>استمع إلى القصة</Text>
          <Text style={{ color: colors.muted, fontSize: 11.5, textAlign: startAlign() }}>
            {downloading
              ? "جارٍ التحميل... " + toArabicDigits(Math.round(downloadProgress * 100)) + "٪"
              : playableSource
                ? status.playing
                  ? "تُقرأ الآن بهدوء، وتعمل بلا اتصال بالإنترنت"
                  : "قصة صوتية قبل النوم، وتعمل بلا اتصال بالإنترنت"
                : "قصة صوتية قبل النوم. تُحمَّل مرة واحدة ثم تعمل بلا اتصال بالإنترنت"}
          </Text>
        </View>
      </View>
      {downloading ? (
        <View style={{ height: 4, borderRadius: 4, backgroundColor: colors.border, overflow: "hidden" }}>
          <View style={{ height: 4, width: `${Math.min(100, downloadProgress * 100)}%`, backgroundColor: colors.gold }} />
        </View>
      ) : null}
      {playableSource && status.duration > 0 ? (
        <View style={{ height: 4, borderRadius: 4, backgroundColor: colors.border, overflow: "hidden" }}>
          <View style={{ height: 4, width: `${progress}%`, backgroundColor: colors.gold }} />
        </View>
      ) : null}
      {error ? <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>{error}</Text> : null}
    </View>
  );
}

function StepCard({ step, index }: { step: FamilyStep; index: number }) {
  const { colors } = useSulyTheme();
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 9 }}>
        <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 12 }}>{toArabicDigits(index + 1)}</Text>
        </View>
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: "900", textAlign: startAlign(), flex: 1, fontFamily: "Amiri-Bold" }}>{step.title}</Text>
      </View>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, lineHeight: 36, fontWeight: "700", fontFamily: "Amiri-Bold" }}>{step.text}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, fontWeight: "700" }}>{step.reference}</Text>
    </View>
  );
}

const CHAPTER_ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر"];

function LectureView({ lecture, topicTitle }: { lecture: FamilyLecture; topicTitle: string }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  return (
    <>
      {lecture.intro ? (
        <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16 }}>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{lecture.intro}</Text>
        </View>
      ) : null}
      {lecture.chapters.map((chapter, index) => (
        <View key={index} style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 12 }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
            <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
              <MaterialCommunityIcons name={safeIcon(chapter.icon)} size={24} color={colors.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "900", textAlign: startAlign() }}>{getLang() === "en" ? t("sb.chapter", { n: index + 1 }) : "الفصل " + (CHAPTER_ORDINALS[index] ?? toArabicDigits(index + 1))}</Text>
              <Text style={{ color: colors.text, fontSize: 19, fontWeight: "900", textAlign: startAlign(), lineHeight: 30, fontFamily: "Amiri-Bold" }}>{chapter.title}</Text>
            </View>
          </View>
          {chapter.paragraphs.map((paragraph, i) => (
            <View key={i} style={{ gap: 4 }}>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{paragraph}</Text>
              <ShareExcerptButton card={{ kind: "story", heading: t("shareCard.heading.story"), text: paragraph, reference: clipLine(topicTitle), subline: clipLine(chapter.title) }} />
            </View>
          ))}
        </View>
      ))}
      {lecture.sources.length > 0 ? (
        <View style={{ paddingHorizontal: 6, gap: 2 }}>
          <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "800", textAlign: startAlign() }}>{t("sb.sources")}</Text>
          {lecture.sources.map((source, i) => (
            <Text key={i} style={{ color: colors.muted, fontSize: 11, lineHeight: 18, textAlign: startAlign() }}>{source}</Text>
          ))}
        </View>
      ) : null}
    </>
  );
}

function EvidenceCard({ item, index }: { item: FamilyEvidence; index: number }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 9 }}>
        <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 12 }}>{toArabicDigits(index + 1)}</Text>
        </View>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        {item.type === "hadith" && isDisputedHadith(item.reference) ? (
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 5, backgroundColor: colors.card, borderColor: colors.gold, borderWidth: 1, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 }}>
            <MaterialCommunityIcons name="alert-circle-outline" size={14} color={colors.gold} />
            <Text style={{ color: colors.gold, fontSize: 11, fontWeight: "800" }}>{getLang() === "en" ? t("sb.disputed") : DISPUTED_HADITH_LABEL}</Text>
          </View>
        ) : null}
      </View>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, lineHeight: 36, fontWeight: "700", fontFamily: "Amiri-Bold" }}>{item.text}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, fontWeight: "700" }}>{item.reference}</Text>
      {item.type === "hadith" && getLang() === "ar" ? <HadithSharhButton reference={item.reference} /> : null}
      {item.type === "hadith" && isDisputedHadith(item.reference) ? null : (
        <ShareExcerptButton card={{ kind: item.type === "quran" ? "ayah" : "hadith", heading: t(item.type === "quran" ? "shareCard.heading.ayah" : "shareCard.heading.hadith"), text: item.text, reference: item.reference }} />
      )}
    </View>
  );
}

export type SectionEn = Record<string, { title?: string; description?: string }>;

export function SectionBrowser({ sections: builtinSections, packId: packIdProp, en, sectionEn, title, subtitle, footer, topActions, renderTopicHeader, topicAudio, audioBaseUrl }: { sections: FamilySection[]; packId?: string; en?: Record<string, DeepPartial<FamilyTopic>>; sectionEn?: SectionEn; title: string; subtitle: string; footer?: string; renderTopicHeader?: (topic: FamilyTopic) => React.ReactNode; topActions?: { label: string; hint: string; route: string; icon?: IconName; replace?: boolean }[]; topicAudio?: Record<string, TopicAudio>; audioBaseUrl?: string }) {
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const router = useRouter();
  // حزم المحتوى: معرّف الحزمة هو اسم مسار الشاشة (مثل stories-real)؛ إن نُشرت نسخة أحدث تُعرض بدل المدمجة.
  const pathname = usePathname();
  const routePackId = packIdProp ?? packIdFromRoute(pathname);
  // شاشة بلا محتوى مضمّن: حزمتها تُنزَّل عند أول فتح، فلا يحمل التطبيق نصّها.
  const onDemand = builtinSections.length === 0;
  const demand = useOnDemandSections<FamilySection>(onDemand ? routePackId : null);
  const arabicSections = onDemand ? demand.sections : usePackSections(routePackId, builtinSections);
  // English overlay (lib/content/en/*): topics by id, sections by id; anything missing stays Arabic.
  const sections = useMemo(
    () => (lang === "en" && (en || sectionEn)
      ? arabicSections.map((section) => ({
          ...section,
          title: sectionEn?.[section.id]?.title?.trim() || section.title,
          description: sectionEn?.[section.id]?.description?.trim() || section.description,
          topics: section.topics ? localize(section.topics, en, lang) : section.topics,
        }))
      : arabicSections),
    [arabicSections, en, sectionEn, lang],
  );
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const params = useLocalSearchParams<{ section?: string; topic?: string }>();
  /** الموضوع فُتح من رابط (البحث مثلًا): الرجوع منه يعود إلى الشاشة التي جاء منها. */
  const openedFromLink = useRef(false);
  useEffect(() => {
    if (params.section && params.topic) {
      openedFromLink.current = true;
      setActiveSectionId(String(params.section));
      setActiveTopicId(String(params.topic));
    }
  }, [params.section, params.topic]);
  const soleSection = sections.length === 1 && sections[0].topics ? sections[0] : null;
  const activeSection = soleSection ?? sections.find((section) => section.id === activeSectionId) ?? null;
  // قسم فيه موضوع واحد: يفتح الموضوع مباشرة بلا مستوى أيقونات إضافي.
  const singleTopic = activeSection?.topics?.length === 1 ? activeSection.topics[0] : null;
  const activeTopic = activeSection?.topics?.find((topic) => topic.id === activeTopicId) ?? singleTopic;
  const topicIsDirect = activeTopic !== null && activeTopic === singleTopic;
  const canGoBack = activeTopic ? !(topicIsDirect && soleSection) : Boolean(activeSection && !soleSection);

  const floating = useFloatingBack();

  const goBack = () => {
    if (openedFromLink.current && router.canGoBack()) {
      openedFromLink.current = false;
      router.back();
      return;
    }
    if (activeTopic && !topicIsDirect) {
      setActiveTopicId(null);
      return;
    }
    if (soleSection) return;
    setActiveTopicId(null);
    setActiveSectionId(null);
  };

  useInnerBack(canGoBack, goBack);

  if (onDemand && arabicSections.length === 0) {
    return (
      <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
        <ScreenHeading title={title} subtitle={subtitle} />
        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 22 }}>
          <View style={{ borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 20, gap: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <MaterialCommunityIcons name={demand.state === "error" ? "alert-circle-outline" : "cloud-download-outline"} size={26} color={colors.gold} />
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: startAlign(), flex: 1 }}>
                {getLang() === "en" ? "This section downloads once" : "هذا القسم يُحمَّل مرة واحدة"}
              </Text>
            </View>
            <Text style={{ color: colors.muted, lineHeight: 22, textAlign: startAlign() }}>
              {getLang() === "en"
                ? "It is not stored inside the app, so the app stays small. Download it now and it works offline afterwards."
                : "محتواه غير مخزّن داخل التطبيق حتى يبقى حجمه صغيرًا. نزّله الآن ويعمل بعدها بلا إنترنت."}
            </Text>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>
              {demand.bytes ? `${ad(Math.max(1, Math.round(demand.bytes / 1024)))} ك.ب` : ""}
            </Text>
            {demand.state === "error" ? (
              <Text style={{ color: colors.gold, textAlign: startAlign() }}>
                {getLang() === "en" ? "The download failed. Check your connection and try again." : "تعذّر التنزيل، تحقق من الاتصال وحاول مرة أخرى."}
              </Text>
            ) : null}
            <Pressable
              onPress={demand.start}
              disabled={demand.state === "downloading"}
              style={{ minHeight: 46, borderRadius: 14, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center", opacity: demand.state === "downloading" ? 0.7 : 1 }}
            >
              <Text style={{ color: colors.background, fontWeight: "800" }}>
                {demand.state === "downloading"
                  ? getLang() === "en" ? "Downloading…" : "جارٍ التنزيل…"
                  : getLang() === "en" ? "Download" : "تنزيل"}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        onScroll={floating.onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 18, gap: 14 }}
      >
        <ScreenHeading
          title={activeTopic?.title ?? (soleSection ? title : activeSection?.title) ?? title}
          subtitle={activeTopic ? (activeTopic.lecture ? t("sb.lectureHint") : t("sb.evidenceHint")) : (soleSection ? subtitle : activeSection?.description) ?? subtitle}
          showBack
          onBack={canGoBack ? goBack : undefined}
        />
        {activeTopic?.lecture ? (
          <>
            {renderTopicHeader ? renderTopicHeader(activeTopic) : null}
            <LectureView lecture={activeTopic.lecture} topicTitle={activeTopic.title} />
          </>
        ) : activeTopic ? (
          <>
            {topicAudio?.[activeTopic.id] ? <TopicAudioCard key={"audio-" + activeTopic.id} topicId={activeTopic.id} audio={topicAudio[activeTopic.id]!} baseUrl={audioBaseUrl} title={activeTopic.title} /> : null}
            <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
              <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>{t("sb.lesson")}</Text>
              {activeTopic.plainLesson.text.split("\n\n").map((paragraph, index) => (
                <View key={index} style={{ gap: 4 }}>
                  <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{paragraph}</Text>
                  <ShareExcerptButton card={{ kind: "lesson", heading: t("shareCard.heading.lesson"), text: paragraph, reference: clipLine(activeTopic.title), subline: clipLine(activeTopic.lesson.reference, 48) }} />
                </View>
              ))}
            </View>
            {activeTopic.steps && activeTopic.steps.length > 0 ? (
              <>
                <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "800", textAlign: startAlign() }}>{t("sb.steps")}</Text>
                {activeTopic.steps.map((step, index) => (
                  <StepCard key={activeTopic.id + "-step-" + index} step={step} index={index} />
                ))}
              </>
            ) : null}
            <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "800", textAlign: startAlign() }}>{t("sb.evidence")}</Text>
            {activeTopic.items.map((item, index) => (
              <EvidenceCard key={activeTopic.id + "-" + index} item={item} index={index} />
            ))}
            <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
              <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: startAlign() }}>{t("sb.explanation")}</Text>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{activeTopic.lesson.text}</Text>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, fontWeight: "700" }}>
                {activeTopic.lesson.reference}
              </Text>
            </View>
          </>
        ) : activeSection?.topics ? (
          <View style={{ gap: 12 }}>
            {(topActions ?? []).map((action) => (
              <Pressable
                key={action.route}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                onPress={() => (action.replace ? router.replace(action.route as never) : router.push(action.route as never))}
                style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, backgroundColor: colors.card, borderColor: colors.gold, borderWidth: 1, borderRadius: 20, padding: 14 })}
              >
                <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10 }}>
                  <MaterialCommunityIcons name={action.icon ?? "calculator-variant-outline"} size={26} color={colors.gold} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontSize: 17, fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{action.label}</Text>
                    <Text style={{ color: colors.muted, fontSize: 12.5, textAlign: startAlign(), fontFamily: "Amiri" }}>{action.hint}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
            {Array.from({ length: Math.ceil(activeSection.topics!.length / 2) }, (_, row) => row).map((row) => {
              const slice = activeSection.topics!.slice(row * 2, row * 2 + 2);
              if (slice.length === 0) return null;
              return (
                <View key={row} style={{ flexDirection: rowDir(), gap: 12 }}>
                  {slice.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} onPress={() => { openedFromLink.current = false; setActiveTopicId(topic.id); }} />
                  ))}
                  {slice.length === 1 ? <View style={{ flex: 1 }} /> : null}
                </View>
              );
            })}
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {Array.from({ length: Math.ceil(sections.length / 2) }, (_, row) => row).map((row) => {
              const slice = sections.slice(row * 2, row * 2 + 2);
              return (
                <View key={row} style={{ flexDirection: rowDir(), gap: 12 }}>
                  {slice.map((section) => (
                    <SectionCard key={section.id} section={section} onPress={() => { openedFromLink.current = false; setActiveSectionId(section.id); }} />
                  ))}
                  {slice.length === 1 ? <View style={{ flex: 1 }} /> : null}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 8, backgroundColor: colors.background }}>
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: 11, lineHeight: 19 }}>
          {footer ?? t("sb.footer")}
        </Text>
      </View>
          <FloatingBackButton visible={floating.visible} onPress={canGoBack ? goBack : undefined} />
    </SafeAreaView>
  );
}
