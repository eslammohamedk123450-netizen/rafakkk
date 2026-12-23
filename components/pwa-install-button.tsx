import { fs } from "@/lib/typography";
import { useEffect, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { canInstall, isIosBrowser, isStandalone, promptInstall, subscribeInstall } from "@/lib/pwa";
import { rowDir, startAlign, t } from "@/lib/i18n";


export function PwaInstallButton() {
  const { colors } = useSulyTheme();
  const INSTALL_LABEL = t("pwa.install");
  const INSTALL_IOS_HINT = t("pwa.iosHint");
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
        <Text style={{ color: "#1d2b25", fontSize: fs(14), fontWeight: "800" }}>{INSTALL_LABEL}</Text>
      </Pressable>
    );
  }
  if (isIosBrowser()) {
    return (
      <View style={{ flexDirection: rowDir(), gap: 8, alignItems: "flex-start" }}>
        <MaterialCommunityIcons name="export-variant" size={18} color={colors.gold} />
        <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(19), textAlign: startAlign(), flex: 1 }}>{INSTALL_IOS_HINT}</Text>
      </View>
    );
  }
  return null;
}
