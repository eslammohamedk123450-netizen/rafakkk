import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { STORIES, type QuranStory } from "@/lib/content/stories-data";
import { StoryScene } from "@/lib/stories/scenes";
import type { StorySceneId } from "@/lib/stories/scenes";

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

function StoryListCard({
  story,
  onOpen,
}: {
  story: QuranStory;
  onOpen: () => void;
}) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"افتح قصة " + story.title}
      onPress={onOpen}
      style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}
    >
      <SulyCard>
        <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name="book-open-page-variant" size={24} color={colors.gold} />
          </View>
          <View style={{ flex: 1, alignItems: "flex-end", gap: 5 }}>
            <Text style={{ color: colors.text, fontSize: 17, fontWeight: "800", textAlign: "right" }}>{story.title}</Text>
            <Text style={{ color: colors.gold, fontSize: 12, textAlign: "right" }}>{story.reference}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{arabicNumber(story.pages.length)} صفحات</Text>
          </View>
          <MaterialCommunityIcons name="chevron-left" size={25} color={colors.muted} />
        </View>
      </SulyCard>
    </Pressable>
  );
}

export default function IslamicStoriesScreen() {
  const { colors } = useSulyTheme();
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const activeStory = STORIES.find((story) => story.id === activeStoryId) ?? null;
  const activePage = activeStory?.pages[pageIndex] ?? null;
  const isLastPage = !!activeStory && pageIndex === activeStory.pages.length - 1;

  const openStory = (story: QuranStory) => {
    setActiveStoryId(story.id);
    setPageIndex(0);
  };

  const closeStory = () => {
    setActiveStoryId(null);
    setPageIndex(0);
  };

  return (
    <AppScreen>
      {activeStory && activePage ? (
        <>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="العودة إلى قائمة القصص"
              onPress={closeStory}
              style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}
            >
              <MaterialCommunityIcons name="arrow-right" size={22} color={colors.gold} />
            </Pressable>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: colors.text, fontSize: 22, fontWeight: "900", textAlign: "right" }}>{activeStory.title}</Text>
              <Text style={{ color: colors.gold, fontSize: 12, marginTop: 3, textAlign: "right" }}>{activeStory.reference}</Text>
            </View>
          </View>

          <SulyCard style={{ padding: 10, gap: 12 }}>
            <StoryScene scene={activePage.scene as StorySceneId} />
            <Text style={{ color: colors.text, fontSize: 16, lineHeight: 29, textAlign: "right", paddingHorizontal: 7, paddingVertical: 7 }}>
              {activePage.text}
            </Text>
            <Text style={{ color: colors.muted, fontSize: 12, textAlign: "center", fontWeight: "700" }}>
              صفحة {arabicNumber(pageIndex + 1)} من {arabicNumber(activeStory.pages.length)}
            </Text>
            {isLastPage ? (
              <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 8, paddingTop: 12, gap: 6 }}>
                <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: "right" }}>الدرس المستفاد</Text>
                <Text style={{ color: colors.text, fontSize: 15, lineHeight: 26, textAlign: "right" }}>{activeStory.lesson}</Text>
              </View>
            ) : null}
          </SulyCard>

          <View style={{ flexDirection: "row-reverse", gap: 10 }}>
            <StoryButton
              title="التالي"
              disabled={isLastPage}
              onPress={() => setPageIndex((current) => Math.min(current + 1, activeStory.pages.length - 1))}
            />
            <StoryButton
              title="السابق"
              disabled={pageIndex === 0}
              onPress={() => setPageIndex((current) => Math.max(0, current - 1))}
            />
          </View>
        </>
      ) : (
        <>
          <ScreenHeading title="القصص القرآنية" subtitle="حكايات مصوّرة من آيات القرآن الكريم" />
          {STORIES.map((story) => (
            <StoryListCard key={story.id} story={story} onOpen={() => openStory(story)} />
          ))}
          <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 20, textAlign: "center" }}>
            تُعرض القصص بمعانٍ موجزة من الآيات، دون إضافة تفاصيل لا يدل عليها القرآن.
          </Text>
        </>
      )}
    </AppScreen>
  );
}
