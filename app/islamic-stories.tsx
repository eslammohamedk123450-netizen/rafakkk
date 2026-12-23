import { fs } from "@/lib/typography";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useInnerBack } from "@/hooks/use-inner-back";
import { arabicCount } from "@/lib/arabic-digits";
import { STORIES as BUILTIN_STORIES, STORY_GROUPS as BUILTIN_GROUPS, type QuranStory, type StoryGroupId } from "@/lib/content/stories-data";
import { useStoriesContent } from "@/lib/content-packs/loader";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ShareExcerptButton } from "@/components/share-excerpt-button";
import { clipLine } from "@/lib/share-card";
import { pick, localize } from "@/lib/i18n/localize";
import { STORIES_EN } from "@/lib/content/stories-en";
import { getLang } from "@/lib/i18n/core";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function arabicNumber(value: number): string {
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

const GROUP_TITLE_EN: Record<string, string> = { sira: "The Prophet's Biography", prophets: "The Prophets", quran: "Short Quranic Stories", companions: "The Companions", imams: "The Imams", hadith: "Stories from the Sunnah" };
const groupTitle = (id: string, ar: string) => (getLang() === "en" ? GROUP_TITLE_EN[id] ?? ar : ar);

function StoryButton({
  title,
  onPress,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 46,
        flex: 1,
        borderRadius: 14,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: disabled ? colors.card : colors.gold,
        opacity: disabled ? 0.38 : pressed ? 0.75 : 1,
      })}
    >
      <Text style={{ color: "#17392F", fontWeight: "800", fontSize: fs(14) }}>{title}</Text>
    </Pressable>
  );
}

function GroupCard({
  title,
  icon,
  count,
  onPress,
}: {
  title: string;
  icon: string;
  count: number;
  onPress: () => void;
}) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pick("افتح " + title, "Open " + title)}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, flex: 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 14, gap: 9, minHeight: 126 }}>
        <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name={safeIcon(icon)} size={23} color={colors.gold} />
        </View>
        <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "900", textAlign: startAlign(), lineHeight: fs(25), fontFamily: "Amiri-Bold" }}>{title}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(11), fontWeight: "700", textAlign: startAlign() }}>
          {pick(arabicCount(count, { one: "قصة واحدة", two: "قصتان", few: "قصص", many: "قصة" }), count === 1 ? "1 story" : `${count} stories`)}
        </Text>
      </View>
    </Pressable>
  );
}

function StoryListCard({ story, onOpen }: { story: QuranStory; onOpen: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pick("افتح قصة " + story.title, "Open story " + story.title)}
      onPress={onOpen}
      style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}
    >
      <SulyCard>
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name={safeIcon(story.icon, "book-open-page-variant")} size={24} color={colors.gold} />
          </View>
          <View style={{ flex: 1, alignItems: "flex-end", gap: 5 }}>
            <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{story.title}</Text>
            <Text style={{ color: colors.gold, fontSize: fs(12), textAlign: startAlign() }}>{story.reference}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(12) }}>
              {story.group === "sira"
                ? pick(arabicCount(story.pages.length, { one: "قسم واحد", two: "قسمان", few: "أقسام", many: "قسمًا" }), `${story.pages.length} ${story.pages.length === 1 ? "section" : "sections"}`)
                : pick(arabicCount(story.pages.length, { one: "صفحة واحدة", two: "صفحتان", few: "صفحات", many: "صفحة" }), `${story.pages.length} ${story.pages.length === 1 ? "page" : "pages"}`)}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-left" size={25} color={colors.muted} />
        </View>
      </SulyCard>
    </Pressable>
  );
}

export default function IslamicStoriesScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  // حزمة المحتوى (إن نُشرت نسخة أحدث من القصص) وإلا المدمج، ثم تُطبَّق الترجمة الإنجليزية فوقها.
  const { stories: PACK_STORIES, groups: STORY_GROUPS } = useStoriesContent("islamic-stories", BUILTIN_STORIES, BUILTIN_GROUPS);
  const STORIES = useMemo(() => localize(PACK_STORIES, STORIES_EN, lang), [PACK_STORIES, lang]);
  const [activeGroupId, setActiveGroupId] = useState<StoryGroupId | null>(null);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const { story: storyParam } = useLocalSearchParams<{ story?: string }>();
  const router = useRouter();
  /** القصة فُتحت من رابط (البحث مثلًا): الرجوع منها يعود إلى الشاشة التي جاء منها لا إلى قائمة القصص. */
  const openedFromLink = useRef(false);
  useEffect(() => {
    const target = storyParam ? STORIES.find((story) => story.id === String(storyParam)) : undefined;
    if (target) {
      openedFromLink.current = true;
      setActiveGroupId(target.group);
      setActiveStoryId(target.id);
      setPageIndex(0);
    }
  }, [storyParam]);
  const activeStory = STORIES.find((story) => story.id === activeStoryId) ?? null;
  const activePage = activeStory?.pages[pageIndex] ?? null;
  const isLastPage = !!activeStory && pageIndex === activeStory.pages.length - 1;
  const groups = STORY_GROUPS.filter((group) => STORIES.some((story) => story.group === group.id));
  const groupStories = activeGroupId ? STORIES.filter((story) => story.group === activeGroupId) : [];

  const openStory = (story: QuranStory) => {
    openedFromLink.current = false;
    setActiveStoryId(story.id);
    setPageIndex(0);
  };

  const closeStory = () => {
    // قصة ذات صفحات (غير السيرة): الرجوع يعود صفحة واحدة قبل مغادرة القصة.
    if (activeStory && activeStory.group !== "sira" && pageIndex > 0) {
      setPageIndex((current) => Math.max(0, current - 1));
      return;
    }
    if (openedFromLink.current && router.canGoBack()) {
      openedFromLink.current = false;
      router.back();
      return;
    }
    openedFromLink.current = false;
    setActiveStoryId(null);
    setPageIndex(0);
  };

  const isSira = activeStory?.group === "sira";
  const siraStories = STORIES.filter((story) => story.group === "sira");
  const siraIndex = activeStory ? siraStories.findIndex((story) => story.id === activeStory.id) : -1;
  const nextSiraChapter = isSira && siraIndex >= 0 && siraIndex < siraStories.length - 1 ? siraStories[siraIndex + 1] : null;
  const prevSiraChapter = isSira && siraIndex > 0 ? siraStories[siraIndex - 1] : null;
  const readerPages = isSira && activeStory ? activeStory.pages : activePage ? [activePage] : [];

  useInnerBack(!!activeStory || !!activeGroupId, () => {
    if (activeStory) closeStory();
    else setActiveGroupId(null);
  });

  return (
    <AppScreen floatingBackOnPress={activeStory ? closeStory : activeGroupId ? () => setActiveGroupId(null) : null}>
      {activeStory && activePage ? (
        <>
          <ScreenHeading
            title={activeStory.title}
            subtitle={activeStory.reference}
            showBack
            onBack={closeStory}
          />

          <SulyCard style={{ padding: 14, gap: 12 }}>
            {readerPages.map((page, sectionIndex) => (
              <View key={isSira ? sectionIndex : pageIndex} style={{ gap: 12 }}>
                {sectionIndex > 0 ? <View style={{ borderTopWidth: 1, borderTopColor: colors.border }} /> : null}
                {page.title ? (
                  <Text style={{ color: colors.gold, fontSize: isSira ? 16 : 13, fontWeight: "900", textAlign: startAlign(), lineHeight: fs(28), fontFamily: "Amiri-Bold" }}>
                    {page.title}
                  </Text>
                ) : null}
                <Text style={{ color: colors.text, fontSize: fs(18), lineHeight: fs(36), textAlign: startAlign(), fontFamily: "Amiri" }}>
                  {page.text}
                </Text>
                <ShareExcerptButton card={{ kind: "story", heading: t("shareCard.heading.story"), text: page.text, reference: clipLine(activeStory.title), subline: page.title ? clipLine(page.title) : undefined }} />
                {page.ayah ? (
                  <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, gap: 8 }}>
                    <Text style={{ color: colors.text, fontSize: fs(18), lineHeight: fs(36), textAlign: startAlign(), fontWeight: "700", fontFamily: "Amiri-Bold" }}>
                      {page.ayah.text}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), fontWeight: "700" }}>
                      {page.ayah.reference}
                    </Text>
                    <ShareExcerptButton card={{ kind: "ayah", heading: t("shareCard.heading.ayah"), text: page.ayah.text, reference: page.ayah.reference }} />
                  </View>
                ) : null}
              </View>
            ))}
            {!isSira ? (
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: "center", fontWeight: "700" }}>
                {pick(`صفحة ${arabicNumber(pageIndex + 1)} من ${arabicNumber(activeStory.pages.length)}`, `Page ${pageIndex + 1} of ${activeStory.pages.length}`)}
              </Text>
            ) : null}
            {(isSira || isLastPage) && activeStory.lessons && activeStory.lessons.length > 0 ? (
              <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 12 }}>
                <Text style={{ color: colors.gold, fontSize: fs(14), fontWeight: "900", textAlign: startAlign() }}>{pick("الدروس المستفادة", "Lessons learned")}</Text>
                {activeStory.lessons.map((storyLesson, lessonIndex) => (
                  <View key={activeStory.id + "-lesson-" + lessonIndex} style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, gap: 8 }}>
                    <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(29), textAlign: startAlign(), fontFamily: "Amiri" }}>{storyLesson.text}</Text>
                    <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "900", textAlign: startAlign() }}>{pick("كيف تطبقها في يومك", "How to apply it in your day")}</Text>
                    <Text style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(25), textAlign: startAlign(), fontFamily: "Amiri" }}>{storyLesson.application}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </SulyCard>

          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <StoryButton
              title={isSira ? pick("الفصل التالي", "Next chapter") : pick("التالي", "Next")}
              disabled={isSira ? !nextSiraChapter : isLastPage}
              onPress={() => {
                if (isSira) {
                  if (nextSiraChapter) openStory(nextSiraChapter);
                } else {
                  setPageIndex((current) => Math.min(current + 1, activeStory.pages.length - 1));
                }
              }}
            />
            <StoryButton
              title={isSira ? pick("الفصل السابق", "Previous chapter") : pick("السابق", "Previous")}
              disabled={isSira ? !prevSiraChapter : pageIndex === 0}
              onPress={() => {
                if (isSira) {
                  if (prevSiraChapter) openStory(prevSiraChapter);
                } else {
                  setPageIndex((current) => Math.max(0, current - 1));
                }
              }}
            />
          </View>
        </>
      ) : activeGroupId ? (
        <>
          <ScreenHeading
            title={groupTitle(activeGroupId, STORY_GROUPS.find((group) => group.id === activeGroupId)?.title ?? pick("القصص", "Stories"))}
            subtitle={pick("اختر قصة لتقرأها كاملة", "Choose a story to read in full")}
            showBack
            onBack={() => setActiveGroupId(null)}
          />
          {groupStories.map((story) => (
            <StoryListCard key={story.id} story={story} onOpen={() => openStory(story)} />
          ))}
        </>
      ) : (
        <>
          <ScreenHeading title={pick("القصص الإسلامية", "Islamic Stories")} subtitle={pick("قصص الأنبياء والصحابة والأئمة، بلا صور", "Stories of the prophets, the Companions and the imams, without images")} showBack />
          <View style={{ gap: 12 }}>
            {[0, 1, 2].map((row) => {
              const slice = groups.slice(row * 2, row * 2 + 2);
              if (slice.length === 0) return null;
              return (
                <View key={row} style={{ flexDirection: rowDir(), gap: 12 }}>
                  {slice.map((group) => (
                    <GroupCard
                      key={group.id}
                      title={groupTitle(group.id, group.title)}
                      icon={group.icon}
                      count={STORIES.filter((story) => story.group === group.id).length}
                      onPress={() => setActiveGroupId(group.id)}
                    />
                  ))}
                  {slice.length === 1 ? <View style={{ flex: 1 }} /> : null}
                </View>
              );
            })}
          </View>
          <Text style={{ color: colors.muted, fontSize: fs(11), lineHeight: fs(20), textAlign: "center" }}>
            {pick("السيرة النبوية بنصها الكامل المنقول حرفيًا من كتب ابن كثير، وبقية القصص بمعانٍ موجزة من الآيات والسيرة، دون إضافة تفاصيل لا يدل عليها النص.", "The Prophet's biography is given in full, quoted word for word from Ibn Kathir's books. The other stories give brief meanings from the verses and the Seerah, without adding details the text does not support.")}
          </Text>
        </>
      )}
    </AppScreen>
  );
}
