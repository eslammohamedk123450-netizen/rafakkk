import { fs } from "@/lib/typography";
import { useRef } from "react";
import { FlatList, Image, Modal, Pressable, Text, View, useWindowDimensions } from "react-native";
import { useSulyTheme } from "@/components/suly-ui";
import { useLanguage } from "@/lib/i18n";
import { pageImageUrl } from "@/lib/quran/page-player";

const PAGES = Array.from({ length: 604 }, (_, index) => index + 1);

/** كل صفحات المصحف كصور تُقلَّب باليد بحرية، من اليمين إلى اليسار. */
export function MushafImagesModal({ visible, page, onClose, onPage }: { visible: boolean; page: number; onClose: () => void; onPage: (page: number) => void }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  const { width, height } = useWindowDimensions();
  const current = useRef(page);
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: "#FBF7EC" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, backgroundColor: colors.surface }}>
          <Pressable onPress={onClose} accessibilityRole="button"><Text style={{ color: colors.gold, fontWeight: "800" }}>{t("mushafImages.close")}</Text></Pressable>
          <Text style={{ color: colors.text, fontWeight: "800" }}>{t("mushafImages.title")}</Text>
        </View>
        <FlatList
          data={PAGES}
          horizontal
          inverted
          pagingEnabled
          initialScrollIndex={Math.max(0, page - 1)}
          getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
          keyExtractor={(item) => String(item)}
          initialNumToRender={2}
          windowSize={3}
          maxToRenderPerBatch={2}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => {
            const next = Math.min(604, Math.max(1, Math.round(event.nativeEvent.contentOffset.x / width) + 1));
            if (next !== current.current) { current.current = next; onPage(next); }
          }}
          renderItem={({ item }) => (
            <View style={{ width, height: height - 70, alignItems: "center", justifyContent: "center" }}>
              <Image source={{ uri: pageImageUrl(item) }} resizeMode="contain" style={{ width, height: height - 110 }} accessibilityLabel={t("mushafImages.page", { n: item })} />
              <Text style={{ color: "#6b5a2e", fontSize: fs(12) }}>{item}</Text>
            </View>
          )}
        />
        <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: "center", padding: 6, backgroundColor: colors.surface }}>{t("mushafImages.online")}</Text>
      </View>
    </Modal>
  );
}
