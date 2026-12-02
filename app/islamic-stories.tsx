import { useEffect, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useInnerBack } from "@/hooks/use-inner-back";
import { arabicCount } from "@/lib/arabic-digits";
import { STORIES, STORY_GROUPS, type QuranStory, type StoryGroupId } from "@/lib/content/stories-data";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ShareExcerptButton } from "@/components/share-excerpt-button";
import { clipLine } from "@/lib/share-card";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function arabicNumber(value: number): string {
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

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
      <Text style={{ color: "#17392F", fontWeight: "800", fontSize: 14 }}>{title}</Text>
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
      accessibilityLabel={"افتح " + title}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, flex: 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 14, gap: 9, minHeight: 126 }}>
        <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name={icon as IconName} size={23} color={colors.gold} />
        </View>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "900", textAlign: startAlign(), lineHeight: 25, fontFamily: "Amiri-Bold" }}>{title}</Text>
        <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", textAlign: startAlign() }}>
          {arabicCount(count, { one: "قصة واحدة", two: "قصتان", few: "قصص", many: "قصة" })}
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
      accessibilityLabel={"افتح قصة " + story.title}
      onPress={onOpen}
      style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}
    >
      <SulyCard>
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name={(story.icon ?? "book-open-page-variant") as IconName} size={24} color={colors.gold} />
          </View>
          <View style={{ flex: 1, alignItems: "flex-end", gap: 5 }}>
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{story.title}</Text>
            <Text style={{ color: colors.gold, fontSize: 12, textAlign: startAlign() }}>{story.reference}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              {story.group === "sira"
                ? arabicCount(story.pages.length, { one: "قسم واحد", two: "قسمان", few: "أقسام", many: "قسمًا" })
                : arabicCount(story.pages.length, { one: "صفحة واحدة", two: "صفحتان", few: "صفحات", many: "صفحة" })}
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
  const { t } = useLanguage();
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
                  <Text style={{ color: colors.gold, fontSize: isSira ? 16 : 13, fontWeight: "900", textAlign: startAlign(), lineHeight: 28, fontFamily: "Amiri-Bold" }}>
                    {page.title}
                  </Text>
                ) : null}
                <Text style={{ color: colors.text, fontSize: 18, lineHeight: 36, textAlign: startAlign(), fontFamily: "Amiri" }}>
                  {page.text}
                </Text>
                <ShareExcerptButton card={{ kind: "story", heading: t("shareCard.heading.story"), text: page.text, reference: clipLine(activeStory.title), subline: page.title ? clipLine(page.title) : undefined }} />
                {page.ayah ? (
                  <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, gap: 8 }}>
                    <Text style={{ color: colors.text, fontSize: 18, lineHeight: 36, textAlign: startAlign(), fontWeight: "700", fontFamily: "Amiri-Bold" }}>
                      {page.ayah.text}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign(), fontWeight: "700" }}>
                      {page.ayah.reference}
                    </Text>
                    <ShareExcerptButton card={{ kind: "ayah", heading: t("shareCard.heading.ayah"), text: page.ayah.text, reference: page.ayah.reference }} />
                  </View>
                ) : null}
              </View>
            ))}
            {!isSira ? (
              <Text style={{ color: colors.muted, fontSize: 12, textAlign: "center", fontWeight: "700" }}>
                صفحة {arabicNumber(pageIndex + 1)} من {arabicNumber(activeStory.pages.length)}
              </Text>
            ) : null}
            {(isSira || isLastPage) && activeStory.lessons && activeStory.lessons.length > 0 ? (
              <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 12 }}>
                <Text style={{ color: colors.gold, fontSize: 14, fontWeight: "900", textAlign: startAlign() }}>الدروس المستفادة</Text>
                {activeStory.lessons.map((storyLesson, lessonIndex) => (
                  <View key={activeStory.id + "-lesson-" + lessonIndex} style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, gap: 8 }}>
                    <Text style={{ color: colors.text, fontSize: 16, lineHeight: 29, textAlign: startAlign(), fontFamily: "Amiri" }}>{storyLesson.text}</Text>
                    <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "900", textAlign: startAlign() }}>كيف تطبقها في يومك</Text>
                    <Text style={{ color: colors.muted, fontSize: 14, lineHeight: 25, textAlign: startAlign(), fontFamily: "Amiri" }}>{storyLesson.application}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </SulyCard>

          <View style={{ flexDirection: rowDir(), gap: 10 }}>
            <StoryButton
              title={isSira ? "الفصل التالي" : "التالي"}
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
              title={isSira ? "الفصل السابق" : "السابق"}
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
            title={STORY_GROUPS.find((group) => group.id === activeGroupId)?.title ?? "القصص"}
            subtitle="اختر قصة لتقرأها كاملة"
            showBack
            onBack={() => setActiveGroupId(null)}
          />
          {groupStories.map((story) => (
            <StoryListCard key={story.id} story={story} onOpen={() => openStory(story)} />
          ))}
        </>
      ) : (
        <>
          <ScreenHeading title="القصص الإسلامية" subtitle="قصص الأنبياء والصحابة والأئمة، بلا صور" showBack />
          <View style={{ gap: 12 }}>
            {[0, 1, 2].map((row) => {
              const slice = groups.slice(row * 2, row * 2 + 2);
              if (slice.length === 0) return null;
              return (
                <View key={row} style={{ flexDirection: rowDir(), gap: 12 }}>
                  {slice.map((group) => (
                    <GroupCard
                      key={group.id}
                      title={group.title}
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
          <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 20, textAlign: "center" }}>
            السيرة النبوية بنصها الكامل المنقول حرفيًا من كتب ابن كثير، وبقية القصص بمعانٍ موجزة من الآيات والسيرة، دون إضافة تفاصيل لا يدل عليها النص.
          </Text>
        </>
      )}
    </AppScreen>
  );
}
