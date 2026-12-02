import { useEffect, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { canInstall, isIosBrowser, isStandalone, promptInstall, subscribeInstall } from "@/lib/pwa";
import { rowDir, startAlign } from "@/lib/i18n";

export const INSTALL_LABEL = "أضف Rafeeq Suly إلى الشاشة الرئيسية";
export const INSTALL_IOS_HINT = "للتثبيت على الآيفون: اضغط زر المشاركة في المتصفح ثم اختر إضافة إلى الشاشة الرئيسية.";

export function PwaInstallButton() {
  const { colors } = useSulyTheme();
  const [, force] = useState(0);
  useEffect(() => subscribeInstall(() => force((n) => n + 1)), []);
  if (Platform.OS !== "web" || isStandalone()) return null;
  if (canInstall()) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={INSTALL_LABEL}
        onPress={() => void promptInstall()}
        style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: colors.gold, borderRadius: 14, paddingVertical: 11, opacity: pressed ? 0.8 : 1 })}
      >
        <MaterialCommunityIcons name="download-outline" size={20} color="#1d2b25" />
        <Text style={{ color: "#1d2b25", fontSize: 14, fontWeight: "800" }}>{INSTALL_LABEL}</Text>
      </Pressable>
    );
  }
  if (isIosBrowser()) {
    return (
      <View style={{ flexDirection: rowDir(), gap: 8, alignItems: "flex-start" }}>
        <MaterialCommunityIcons name="export-variant" size={18} color={colors.gold} />
        <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 19, textAlign: startAlign(), flex: 1 }}>{INSTALL_IOS_HINT}</Text>
      </View>
    );
  }
  return null;
}
