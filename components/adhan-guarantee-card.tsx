import { useCallback, useEffect, useState } from "react";
import { AppState, Platform, Pressable, Text, View } from "react-native";
import * as Location from "expo-location";
import { SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore, type PrayerId } from "@/lib/app-store";
import { startAlign, useLanguage } from "@/lib/i18n";
import {
  ADHAN_TEST_DELAY_SECONDS,
  openBatteryOptimizationSettings,
  openExactAlarmSettings,
  readScheduledAdhan,
  scheduleAdhanTest,
  type ScheduledAdhanInfo,
} from "@/lib/notifications/adhan-guarantee";
import { requestNotificationPermission } from "@/lib/notifications";
import { PRAYER_LABELS } from "@/lib/prayer/calculations";
import {
  EMPTY_ACK,
  autoRowState,
  manualRowState,
  readGuideAck,
  readLocationGranted,
  readNotificationsGranted,
  requestLocationWithExplainer,
  writeGuideAck,
  type GuideAck,
  type RowState,
} from "@/lib/permissions/guide";

function Row({ title, why, state, stateLabel, action, onAction, onToggle, toggleLabel }: {
  title: string; why: string; state: RowState; stateLabel: string; action: string; onAction: () => void; onToggle?: () => void; toggleLabel?: string;
}) {
  const { colors } = useSulyTheme();
  const ok = state === "granted" || state === "confirmed";
  return (
    <View style={{ gap: 6, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: 15, flex: 1, textAlign: startAlign() }}>{title}</Text>
        <Text style={{ color: ok ? colors.gold : colors.muted, fontWeight: "700", fontSize: 12 }}>{stateLabel}</Text>
      </View>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21, fontSize: 13 }}>{why}</Text>
      <SulyButton title={action} secondary={ok} onPress={onAction} />
      {onToggle ? (
        <Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{ checked: ok }} style={{ paddingVertical: 4 }}>
          <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 13, fontWeight: "700" }}>{ok ? "☑ " : "☐ "}{toggleLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/** دليل الأذونات وضمان الأذان: لكل إذن شرح وحالة وزر يفتح الصفحة الصحيحة، دون أي عمل في الخلفية. */
export function AdhanGuaranteeCard() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const { store, updateStore } = useAppStore();
  const [info, setInfo] = useState<ScheduledAdhanInfo | null>(null);
  const [notice, setNotice] = useState("");
  const [location, setLocation] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [ack, setAck] = useState<GuideAck>(EMPTY_ACK);

  const refresh = useCallback(async () => {
    setLocation(await readLocationGranted());
    setNotifications(await readNotificationsGranted());
    setAck(await readGuideAck());
    try { setInfo(await readScheduledAdhan()); } catch { setInfo(null); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh, store.notificationPrefs, store.location?.latitude]);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => { if (state === "active") void refresh(); });
    return () => sub.remove();
  }, [refresh]);

  if (Platform.OS !== "android") return null;

  const digits = lang === "ar" ? "ar-EG" : "en-US";
  const timeText = info?.next
    ? info.next.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", hour: "2-digit", minute: "2-digit", timeZone: store.location?.timeZone })
    : "";
  const status = !info || info.count === 0
    ? t("adhanGuard.status.none")
    : t("adhanGuard.status.ok", {
      n: info.count.toLocaleString(digits),
      prayer: info.nextPrayerId ? PRAYER_LABELS[info.nextPrayerId as PrayerId] ?? "" : "",
      time: timeText,
    });
  const label = (state: RowState) => t(`perm.state.${state}` as "perm.state.granted");

  const saveAck = (next: GuideAck) => { setAck(next); void writeGuideAck(next); };

  const askLocation = async () => {
    const granted = await requestLocationWithExplainer({
      title: t("perm.location.dialog.title"), message: t("perm.location.dialog.body"),
      cancel: t("perm.later"), go: t("perm.continue"),
    });
    if (granted && store.location?.source !== "manual") {
      try {
        const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
        updateStore({ location: { name: store.location?.name || "موقعي الحالي", latitude: current.coords.latitude, longitude: current.coords.longitude, timeZone, source: "device" } });
      } catch { /* the location can still be set from Settings */ }
    }
    await refresh();
  };
  const askNotifications = async () => {
    const granted = await requestNotificationPermission();
    setNotice(granted ? "" : t("adhanGuard.test.denied"));
    await refresh();
  };
  const runTest = async () => {
    setNotice("");
    const granted = await requestNotificationPermission();
    if (!granted) { setNotice(t("adhanGuard.test.denied")); return; }
    try {
      await scheduleAdhanTest(store.notificationPrefs.adhanSound ?? "adhan_1", t("adhanGuard.test.title"), t("adhanGuard.test.body"));
      setNotice(t("adhanGuard.test.sent", { n: ADHAN_TEST_DELAY_SECONDS.toLocaleString(digits) }));
    } catch { setNotice(t("adhanGuard.test.failed")); }
  };

  return (
    <SulyCard style={{ gap: 10 }}>
      <Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", textAlign: startAlign() }}>{t("adhanGuard.title")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 22, fontSize: 13 }}>{t("adhanGuard.intro")}</Text>
      <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 13, fontWeight: "700" }}>{status}</Text>

      <Row title={t("perm.location.title")} why={t("perm.location.why")} state={autoRowState(location)} stateLabel={label(autoRowState(location))} action={t("perm.location.action")} onAction={() => void askLocation()} />
      <Row title={t("perm.notifications.title")} why={t("perm.notifications.why")} state={autoRowState(notifications)} stateLabel={label(autoRowState(notifications))} action={t("perm.notifications.action")} onAction={() => void askNotifications()} />
      <Row title={t("perm.exact.title")} why={t("perm.exact.why")} state={manualRowState(ack.exact)} stateLabel={label(manualRowState(ack.exact))} action={t("adhanGuard.open.exact")} onAction={() => void openExactAlarmSettings()} onToggle={() => saveAck({ ...ack, exact: !ack.exact })} toggleLabel={t("perm.done")} />
      <Row title={t("perm.battery.title")} why={t("perm.battery.why")} state={manualRowState(ack.battery)} stateLabel={label(manualRowState(ack.battery))} action={t("adhanGuard.open.battery")} onAction={() => void openBatteryOptimizationSettings()} onToggle={() => saveAck({ ...ack, battery: !ack.battery })} toggleLabel={t("perm.done")} />

      <SulyButton title={t("adhanGuard.test")} onPress={() => void runTest()} />
      <SulyButton title={t("adhanGuard.refresh")} secondary onPress={() => void refresh()} />
      {notice ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 13 }}>{notice}</Text> : null}
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 20, fontSize: 12 }}>{t("perm.manualNote")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 20, fontSize: 12 }}>{t("adhanGuard.limits")}</Text>
    </SulyCard>
  );
}
