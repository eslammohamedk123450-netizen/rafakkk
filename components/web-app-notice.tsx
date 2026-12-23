import { fs } from "@/lib/typography";
import { Linking, Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { PwaInstallButton } from "@/components/pwa-install-button";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

export const WEB_NOTICE_TITLE = "نسخة الويب وتطبيق أندرويد";
// ضع هنا رابط تحميل ملف APK العام (مثلًا صفحة إصدارات GitHub). إذا ظل فارغًا يختفي زر التحميل.
export const APK_DOWNLOAD_URL = "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/rafeeq.apk";
export const APK_ARM64_URL = "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/rafeeq-arm64.apk";
export const APK_LIGHT_LABEL = "النسخة الخفيفة · 83 ميجابايت (لهواتف 64-بت)";
export const APK_UNIVERSAL_LABEL = "النسخة العامة · 138 ميجابايت (كل الهواتف)";
export const APK_ABI_NOTE = "الخفيفة لهواتف 64-بت الحديثة. الهواتف 32-بت تحتاج النسخة العامة.";
export const WEB_NOTICE_ITEMS: { icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"]; text: string }[] = [
  { icon: "bell-ring-outline", text: "الأذان وتنبيهات الصلاة في الخلفية (في تطبيق أندرويد فقط)" },
  { icon: "alarm", text: "المنبه والتذكيرات (في تطبيق أندرويد فقط)" },
  { icon: "headphones", text: "الصوتيات الكبيرة (في تطبيق أندرويد فقط)" },
];

const EN_NOTICE: Record<string, string> = {"النسخة الخفيفة · 83 ميجابايت (لهواتف 64-بت)": "Light build - 83MB (64-bit phones)", "النسخة العامة · 138 ميجابايت (كل الهواتف)": "Universal build - 138MB (all phones)", "الخفيفة لهواتف 64-بت الحديثة. الهواتف 32-بت تحتاج النسخة العامة.": "The light build is for modern 64-bit phones. 32-bit phones need the universal build.", "نسخة الويب وتطبيق أندرويد": "Web version and Android app", "حمّل تطبيق أندرويد (APK) للأذان والتنبيهات": "Download the Android app (APK) for the adhan and alerts", "الأذان وتنبيهات الصلاة في الخلفية (في تطبيق أندرويد فقط)": "Adhan and prayer alerts in the background (Android app only)", "المنبه والتذكيرات (في تطبيق أندرويد فقط)": "Alarm and reminders (Android app only)", "الصوتيات الكبيرة (في تطبيق أندرويد فقط)": "Large audio files (Android app only)", "تثبيت نسخة الويب يضيف Rafeeq Al-Darb إلى شاشتك الرئيسية ويعمل بدون إنترنت بعد أول زيارة، لكنه لا يشغّل الأذان ولا تنبيهات الصلاة. باقي المحتوى هو نفسه في النسختين.": "Installing the web version adds Rafeeq Al-Darb to your home screen and works offline after the first visit, but it does not play the adhan or prayer alerts. All other content is the same in both versions."};
const tr = (ar: string) => pick(ar, EN_NOTICE[ar] ?? ar);

export function WebAppNotice() {
  const { colors } = useSulyTheme();
  if (Platform.OS !== "web") return null;
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.gold + "66", borderWidth: 1, borderRadius: 19, padding: 14, gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
        <MaterialCommunityIcons name="cellphone-arrow-down" size={22} color={colors.gold} />
        <Text style={{ color: colors.text, fontSize: fs(15), fontWeight: "800", textAlign: startAlign(), flex: 1 }}>{tr(WEB_NOTICE_TITLE)}</Text>
      </View>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {WEB_NOTICE_ITEMS.map((item) => (
          <View key={item.text} style={{ flexDirection: rowDir(), alignItems: "center", gap: 6, backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 7 }}>
            <MaterialCommunityIcons name={item.icon} size={16} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: fs(12.5), textAlign: startAlign() }}>{tr(item.text)}</Text>
          </View>
        ))}
      </View>
      <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(19), textAlign: startAlign() }}>{pick("تثبيت نسخة الويب يضيف Rafeeq Al-Darb إلى شاشتك الرئيسية ويعمل بدون إنترنت بعد أول زيارة، لكنه لا يشغّل الأذان ولا تنبيهات الصلاة. باقي المحتوى هو نفسه في النسختين.", "Installing the web version adds Rafeeq Al-Darb to your home screen and works offline after the first visit, but it does not play the adhan or prayer alerts. All other content is the same in both versions.")}</Text>
      <PwaInstallButton />
      {APK_DOWNLOAD_URL || APK_ARM64_URL ? (
        <View style={{ gap: 8 }}>
          {APK_ARM64_URL ? (
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={tr(APK_LIGHT_LABEL)}
              onPress={() => { Linking.openURL(APK_ARM64_URL).catch(() => undefined); }}
              style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: colors.gold, borderRadius: 14, paddingVertical: 11, opacity: pressed ? 0.8 : 1 })}
            >
              <MaterialCommunityIcons name="cellphone-arrow-down" size={20} color="#17392F" />
              <Text style={{ color: "#17392F", fontSize: fs(14), fontWeight: "800", textAlign: startAlign() }}>{tr(APK_LIGHT_LABEL)}</Text>
            </Pressable>
          ) : null}
          {APK_DOWNLOAD_URL ? (
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={tr(APK_UNIVERSAL_LABEL)}
              onPress={() => { Linking.openURL(APK_DOWNLOAD_URL).catch(() => undefined); }}
              style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", justifyContent: "center", gap: 8, borderColor: colors.gold, borderWidth: 1, borderRadius: 14, paddingVertical: 11, opacity: pressed ? 0.8 : 1 })}
            >
              <MaterialCommunityIcons name="android" size={20} color={colors.gold} />
              <Text style={{ color: colors.text, fontSize: fs(14), fontWeight: "800", textAlign: startAlign() }}>{tr(APK_UNIVERSAL_LABEL)}</Text>
            </Pressable>
          ) : null}
          <Text style={{ color: colors.muted, fontSize: fs(11.5), lineHeight: fs(18), textAlign: startAlign() }}>{tr(APK_ABI_NOTE)}</Text>
        </View>
      ) : null}
    </View>
  );
}
