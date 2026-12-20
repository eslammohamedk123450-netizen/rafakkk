import { fs } from "@/lib/typography";
import { useState } from "react";
import { Pressable, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ShareCardModal } from "@/components/share-card-modal";
import { useSulyTheme } from "@/components/suly-ui";
import { rowDir, startItems, useLanguage } from "@/lib/i18n";
import type { ShareCardData } from "@/lib/share-card";

// زر صغير «مشاركة» تحت مقطع من درس أو قصة: يفتح بطاقة للمشاركة، أو نسخ النص إن طال المقطع على البطاقة.
export function ShareExcerptButton({ card }: { card: ShareCardData }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={t("shareCard.button")}
        hitSlop={8}
        style={{ flexDirection: rowDir(), alignItems: "center", gap: 5, alignSelf: startItems(), paddingVertical: 4 }}
      >
        <MaterialCommunityIcons name="share-variant-outline" size={16} color={colors.gold} />
        <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800" }}>{t("shareCard.shareShort")}</Text>
      </Pressable>
      <ShareCardModal card={open ? card : null} onClose={() => setOpen(false)} />
    </>
  );
}
