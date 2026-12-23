import { fs } from "@/lib/typography";
// بطاقة تحديث المحتوى في الإعدادات: تحديث يدوي، وخيار التنزيل ببيانات الجوال (الافتراضي: واي فاي فقط).
import { useEffect, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { getAllowCellular, getLastResult, runContentSync, setAllowCellular, type LastResult } from "@/lib/content-packs/run";
import { startAlign, t } from "@/lib/i18n";

export function ContentPackCard() {
  const { colors } = useSulyTheme();
  const [cellular, setCellular] = useState(false);
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<LastResult | null>(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    void getAllowCellular().then(setCellular);
    void getLastResult().then(setLast);
  }, []);
  if (Platform.OS === "web") return null;

  const toggle = async () => {
    const next = !cellular;
    setCellular(next);
    await setAllowCellular(next);
  };
  const refresh = async () => {
    setBusy(true);
    setMessage("");
    try {
      const report = await runContentSync(true);
      if (!report || !report.checked) setMessage(report?.reason === "offline" ? t("packs.offline") : t("packs.unreachable"));
      else if (report.failed.length) setMessage(t("packs.failed"));
      else if (report.updated.length) setMessage(t("packs.updated"));
      else setMessage(t("packs.upToDate"));
      setLast(await getLastResult());
    } catch {
      setMessage(t("packs.unreachable"));
    } finally {
      setBusy(false);
    }
  };
  return (
    <SulyCard>
      <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(16), textAlign: startAlign() }}>{t("packs.title")}</Text>
      <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(18), textAlign: startAlign() }}>{t("packs.hint")}</Text>
      <Pressable onPress={toggle} accessibilityRole="switch" accessibilityState={{ checked: cellular }} style={{ minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <MaterialCommunityIcons name={cellular ? "toggle-switch" : "toggle-switch-off-outline"} size={34} color={cellular ? colors.gold : colors.muted} />
        <Text style={{ flex: 1, color: colors.text, textAlign: startAlign() }}>{t("packs.cellular")}</Text>
      </Pressable>
      <SulyButton title={busy ? t("packs.checking") : t("packs.refresh")} onPress={() => void refresh()} disabled={busy} />
      {message ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{message}</Text> : null}
      {last ? <View><Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("packs.last", { when: new Date(last.at).toLocaleString() })}</Text></View> : null}
    </SulyCard>
  );
}
