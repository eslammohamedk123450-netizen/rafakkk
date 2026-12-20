import { fs } from "@/lib/typography";
import { useColorScheme, useWindowDimensions, View, Text, Pressable, ScrollView, TextInput, type ViewStyle, type TextInputProps, type NativeSyntheticEvent, type NativeScrollEvent } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useAppStore } from "@/lib/app-store";
import { rowDir, startAlign, startItems, backArrow, t } from "@/lib/i18n";
import { NightSky } from "@/components/night-theme";

// خلفية الوضع الليلي: كحلي عميق موحّد لكل شاشات التطبيق.
export const NIGHT_BACKGROUND = "#060B18";

export type SulyPalette = {
  background: string;
  surface: string;
  card: string;
  text: string;
  muted: string;
  border: string;
  gold: string;
  accent: string;
  field: string;
};

// يسمح لشاشة واحدة (مثل الرئيسية) باستخدام لوحة ألوان خاصة دون تغيير باقي الشاشات.
const SulyPaletteOverride = createContext<SulyPalette | null>(null);

export function SulyThemeProvider({ palette, children }: { palette: SulyPalette; children: ReactNode }) {
  return <SulyPaletteOverride.Provider value={palette}>{children}</SulyPaletteOverride.Provider>;
}

export function useSulyTheme() {
  const override = useContext(SulyPaletteOverride);
  const deviceScheme = useColorScheme();
  const { store } = useAppStore();
  const dark = store.theme === "dark" || (store.theme === "system" && deviceScheme === "dark");
  const colors: SulyPalette = override ?? (dark
    ? { background: NIGHT_BACKGROUND, surface: "#0F1D33", card: "#122340", text: "#F4EDDE", muted: "#9DABC4", border: "#25385A", gold: "#E8C87A", accent: "#C79B4A", field: "#0A142B" }
    : { background: "#F7F5EF", surface: "#FFFFFF", card: "#EEF3EF", text: "#123A31", muted: "#6E817A", border: "#D8E2DC", gold: "#C7A344", accent: "#188D7F", field: "#F2F5F2" });
  return { dark, colors };
}

// زر رجوع عائم: يظهر بعد النزول في الصفحة، يختفي بعد ثوانٍ من توقف التمرير، ويعود مع أي تمرير جديد.
// عرض أقصى للمحتوى على الشاشات العريضة حتى لا تمتد أسطر العربية على كامل العرض.
export const CONTENT_MAX_WIDTH = 720;
export const contentColumn = { width: "100%", maxWidth: CONTENT_MAX_WIDTH, alignSelf: "center" } as const;

export function useFloatingBack() {
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    },
    []
  );
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y;
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (y > 140) {
      // زر الرجوع يبقى ظاهرًا في أعلى الشاشة طوال التمرير.
      setVisible(true);
    } else {
      setVisible(false);
    }
  };
  return { visible, onScroll };
}

export function FloatingBackButton({ visible, onPress }: { visible: boolean; onPress?: () => void }) {
  const { width } = useWindowDimensions();
  if (!visible) return null;
  const left = Math.max(18, (width - CONTENT_MAX_WIDTH) / 2 + 18);
  return (
    <View
      style={{
        position: "absolute",
        top: 8,
        left,
        zIndex: 40,
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      }}
    >
      <BackButton onPress={onPress} />
    </View>
  );
}

export function AppScreen({ children, noBottomSpace = false, floatingBackOnPress, scrollTopKey, scrollToY }: { children: ReactNode; noBottomSpace?: boolean; floatingBackOnPress?: (() => void) | null; scrollTopKey?: string | number; scrollToY?: number | null }) {
  const { colors } = useSulyTheme();
  const floating = useFloatingBack();
  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    if (scrollTopKey !== undefined) scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollTopKey]);
  useEffect(() => {
    if (typeof scrollToY === "number") scrollRef.current?.scrollTo({ y: Math.max(0, scrollToY), animated: false });
  }, [scrollToY]);
  const withFloatingBack = floatingBackOnPress !== undefined;
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        onScroll={withFloatingBack ? floating.onScroll : undefined}
        scrollEventThrottle={withFloatingBack ? 16 : undefined}
        contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 8, paddingBottom: noBottomSpace ? 24 : 96, gap: 14 }}
      >
        {children}
      </ScrollView>
      {withFloatingBack ? <FloatingBackButton visible={floating.visible} onPress={floatingBackOnPress ?? undefined} /> : null}
    </SafeAreaView>
  );
}

export function BackButton({ onPress }: { onPress?: () => void }) {
  const router = useRouter();
  const { colors } = useSulyTheme();

  const handlePress = () => {
    if (onPress) {
      onPress();
      return;
    }
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/(tabs)/explore" as Href);
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={t("common.back")}
      style={({ pressed }) => ({
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <MaterialCommunityIcons name={backArrow()} size={22} color={colors.gold} />
    </Pressable>
  );
}

export function ScreenHeading({
  title,
  subtitle,
  action,
  showBack = false,
  onBack,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  showBack?: boolean;
  onBack?: () => void;
}) {
  const { colors } = useSulyTheme();
  const night = colors.background === NIGHT_BACKGROUND;
  const inner = (
    <>
      <View style={{ flex: 1, minWidth: 0, flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
        {showBack || onBack ? <BackButton onPress={onBack} /> : null}
        <View style={{ flex: 1, minWidth: 0, alignItems: startItems() }}>
          <Text style={{ color: colors.text, fontSize: night ? 26 : 30, fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{title}</Text>
          {subtitle ? <Text style={{ color: night ? "#C3D0E6" : colors.muted, fontSize: fs(15), marginTop: 4, textAlign: startAlign(), lineHeight: fs(24), fontFamily: "Amiri", textShadowColor: "rgba(3,7,16,0.9)", textShadowRadius: 6 }}>{subtitle}</Text> : null}
        </View>
      </View>
      {action}
    </>
  );
  if (night) {
    return (
      <View style={{ marginHorizontal: -18, marginTop: -8, marginBottom: 2, borderBottomLeftRadius: 26, borderBottomRightRadius: 26, overflow: "hidden", backgroundColor: NIGHT_BACKGROUND, minHeight: 132 }}>
        {/* الرسمة خلفية بعيدة: مُخفَّفة ومزاحة لتحت، والنص فوقها بتباين كامل */}
        <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 40, bottom: 0, opacity: 0.42 }}>
          <NightSky height={96} />
        </View>
        <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center", paddingHorizontal: 18, paddingTop: 8, paddingBottom: 12, gap: 10 }}>{inner}</View>
      </View>
    );
  }
  return (
    <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center", paddingTop: 4, paddingBottom: 8, gap: 10 }}>
      {inner}
    </View>
  );
}

export function SulyCard({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { colors } = useSulyTheme();
  return <View style={[{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, padding: 16, gap: 10 }, style]}>{children}</View>;
}

export function SectionTitle({ children, trailing }: { children: string; trailing?: ReactNode }) {
  const { colors } = useSulyTheme();
  return <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}><Text style={{ color: colors.text, fontSize: fs(21), fontWeight: "700", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{children}</Text>{trailing}</View>;
}

export function SulyButton({ title, onPress, secondary = false, disabled = false }: { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" style={({ pressed }) => ({ minHeight: 48, borderRadius: 16, paddingHorizontal: 16, justifyContent: "center", alignItems: "center", backgroundColor: secondary ? colors.card : colors.gold, borderWidth: secondary ? 1 : 0, borderColor: colors.border, opacity: disabled ? 0.45 : pressed ? 0.78 : 1 })}>
      <Text style={{ color: secondary ? colors.text : "#17392F", fontSize: fs(16), fontWeight: "700", textAlign: "center", fontFamily: "Amiri-Bold" }}>{title}</Text>
    </Pressable>
  );
}

export function SulyInput({ label, value, onChangeText, placeholder, keyboardType = "default", ...props }: TextInputProps & { label: string; value: string; onChangeText: (value: string) => void }) {
  const { colors } = useSulyTheme();
  return <View style={{ gap: 6 }}><Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" }}>{label}</Text><TextInput {...props} value={value} onChangeText={onChangeText} placeholder={placeholder} keyboardType={keyboardType} placeholderTextColor={colors.muted} style={{ minHeight: 46, borderRadius: 13, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.field, color: colors.text, paddingHorizontal: 12, textAlign: startAlign(), fontSize: fs(16), fontFamily: "Amiri" }} /></View>;
}

export function ProgressBar({ value, max, color }: { value: number; max: number; color?: string }) {
  const { colors } = useSulyTheme();
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  return <View style={{ height: 9, overflow: "hidden", borderRadius: 99, backgroundColor: colors.border, flexDirection: "row" }}><View style={{ width: `${ratio * 100}%`, height: "100%", backgroundColor: color ?? colors.accent, borderRadius: 99 }} /></View>;
}

export function TinyTag({ title, selected = false, onPress }: { title: string; selected?: boolean; onPress?: () => void }) {
  const { colors } = useSulyTheme();
  return <Pressable onPress={onPress} style={{ borderRadius: 999, borderWidth: 1, borderColor: selected ? colors.gold : colors.border, backgroundColor: selected ? colors.card : "transparent", paddingVertical: 8, paddingHorizontal: 12 }}><Text style={{ color: selected ? colors.gold : colors.text, fontWeight: selected ? "700" : "500", textAlign: "center", fontSize: fs(15), fontFamily: "Amiri" }}>{title}</Text></Pressable>;
}
