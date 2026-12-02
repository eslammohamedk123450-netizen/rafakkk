import { Linking, Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { PwaInstallButton } from "@/components/pwa-install-button";
import { rowDir, startAlign } from "@/lib/i18n";

export const WEB_NOTICE_TITLE = "نسخة الويب وتطبيق أندرويد";
// ضع هنا رابط تحميل ملف APK العام (مثلًا صفحة إصدارات GitHub). إذا ظل فارغًا يختفي زر التحميل.
export const APK_DOWNLOAD_URL = "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/rafeeq.apk";
export const APK_BUTTON_LABEL = "حمّل تطبيق أندرويد (APK) للأذان والتنبيهات";
export const WEB_NOTICE_ITEMS: { icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"]; text: string }[] = [
  { icon: "bell-ring-outline", text: "الأذان وتنبيهات الصلاة في الخلفية (في تطبيق أندرويد فقط)" },
  { icon: "alarm", text: "المنبه والتذكيرات (في تطبيق أندرويد فقط)" },
  { icon: "headphones", text: "الصوتيات الكبيرة (في تطبيق أندرويد فقط)" },
];

export function WebAppNotice() {
  const { colors } = useSulyTheme();
  if (Platform.OS !== "web") return null;
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.gold + "66", borderWidth: 1, borderRadius: 19, padding: 14, gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
        <MaterialCommunityIcons name="cellphone-arrow-down" size={22} color={colors.gold} />
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: "800", textAlign: startAlign(), flex: 1 }}>{WEB_NOTICE_TITLE}</Text>
      </View>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {WEB_NOTICE_ITEMS.map((item) => (
          <View key={item.text} style={{ flexDirection: rowDir(), alignItems: "center", gap: 6, backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 7 }}>
            <MaterialCommunityIcons name={item.icon} size={16} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: 12.5, textAlign: startAlign() }}>{item.text}</Text>
          </View>
        ))}
      </View>
      <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 19, textAlign: startAlign() }}>تثبيت نسخة الويب يضيف Rafeeq Suly إلى شاشتك الرئيسية ويعمل بدون إنترنت بعد أول زيارة، لكنه لا يشغّل الأذان ولا تنبيهات الصلاة. باقي المحتوى هو نفسه في النسختين.</Text>
      <PwaInstallButton />
      {APK_DOWNLOAD_URL ? (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={APK_BUTTON_LABEL}
          onPress={() => void Linking.openURL(APK_DOWNLOAD_URL)}
          style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 8, borderColor: colors.gold, borderWidth: 1, borderRadius: 14, paddingVertical: 11, opacity: pressed ? 0.8 : 1 })}
        >
          <MaterialCommunityIcons name="android" size={20} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: 14, fontWeight: "800" }}>{APK_BUTTON_LABEL}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
