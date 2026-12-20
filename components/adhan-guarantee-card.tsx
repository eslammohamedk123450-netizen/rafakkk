import { fs } from "@/lib/typography";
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
  listScheduledPrayerAlerts,
  readExactAlarmAllowed,
  readScheduledAdhan,
  rescheduleNow,
  type ScheduledAlert,
  scheduleAdhanTest,
  type ScheduledAdhanInfo,
} from "@/lib/notifications/adhan-guarantee";
import { requestNotificationPermission } from "@/lib/notifications";
import { enableAllPrayerAlerts, enabledPrayerCount } from "@/lib/notifications/enable-all";
import { PRAYER_LABELS } from "@/lib/prayer/calculations";
import { pick } from "@/lib/i18n/localize";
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
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(15), flex: 1, textAlign: startAlign() }}>{title}</Text>
        <Text style={{ color: ok ? colors.gold : colors.muted, fontWeight: "700", fontSize: fs(12) }}>{stateLabel}</Text>
      </View>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21), fontSize: fs(13) }}>{why}</Text>
      <SulyButton title={action} secondary={ok} onPress={onAction} />
      {onToggle ? (
        <Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{ checked: ok }} style={{ paddingVertical: 4 }}>
          <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13), fontWeight: "700" }}>{ok ? "☑ " : "☐ "}{toggleLabel}</Text>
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
  const [alerts, setAlerts] = useState<ScheduledAlert[]>([]);
  const [showList, setShowList] = useState(false);
  const [exactAllowed, setExactAllowed] = useState<boolean | null>(null);

  const refresh = useCallback(async () => {
    setLocation(await readLocationGranted());
    setNotifications(await readNotificationsGranted());
    setAck(await readGuideAck());
    setExactAllowed(readExactAlarmAllowed());
    try { setInfo(await readScheduledAdhan()); setAlerts(await listScheduledPrayerAlerts()); } catch { setInfo(null); setAlerts([]); }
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
  const enableAll = async () => {
    setNotice("");
    const granted = await requestNotificationPermission();
    if (!granted) { setNotice(t("adhanGuard.test.denied")); await refresh(); return; }
    const next = enableAllPrayerAlerts(store);
    updateStore(() => next);
    try { await rescheduleNow(next); } catch { /* the automatic scheduler retries on the next change */ }
    setNotice(store.location ? t("adhanGuard.enabled") : t("adhanGuard.enabled.noLocation"));
    await refresh();
  };
  const runTest = async () => {
    setNotice("");
    const granted = await requestNotificationPermission();
    if (!granted) { setNotice(t("adhanGuard.test.denied")); return; }
    try {
      await scheduleAdhanTest(store.notificationPrefs.adhanSound ?? "adhan_1", t("adhanGuard.test.title"), t("adhanGuard.test.body"), store.notificationPrefs.adhanLoud);
      setNotice(t("adhanGuard.test.sent", { n: ADHAN_TEST_DELAY_SECONDS.toLocaleString(digits) }));
    } catch { setNotice(t("adhanGuard.test.failed")); }
  };

  return (
    <SulyCard style={{ gap: 10 }}>
      <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "800", textAlign: startAlign() }}>{t("adhanGuard.title")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(22), fontSize: fs(13) }}>{t("adhanGuard.intro")}</Text>
      <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13), fontWeight: "700" }}>{status}</Text>
      {exactAllowed === false ? (
        <View style={{ gap: 6, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
          <Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: fs(21), fontSize: fs(13), fontWeight: "700" }}>{pick("المنبهات الدقيقة غير مسموحة على هذا الهاتف، وقد يتأخر الأذان دقائق عن وقته. اسمح بها من الزر التالي.", "Exact alarms are not allowed on this phone, so the adhan can start minutes late. Allow them from the button below.")}</Text>
          <SulyButton title={pick("السماح بالمنبهات الدقيقة", "Allow exact alarms")} onPress={() => void openExactAlarmSettings()} />
        </View>
      ) : null}

      <View style={{ gap: 4, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(15), textAlign: startAlign() }}>{t("adhanGuard.diag.title")}</Text>
        <Text style={{ color: store.notificationPrefs.enabled ? colors.gold : colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{t(store.notificationPrefs.enabled ? "adhanGuard.diag.masterOn" : "adhanGuard.diag.masterOff")}</Text>
        <Text style={{ color: enabledPrayerCount(store.notificationPrefs) === 5 ? colors.gold : colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{t("adhanGuard.diag.prayers", { n: enabledPrayerCount(store.notificationPrefs).toLocaleString(digits) })}</Text>
        <Text style={{ color: store.location ? colors.gold : colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{store.location ? t("adhanGuard.diag.location", { name: store.location.name }) : t("adhanGuard.diag.noLocation")}</Text>
        <SulyButton title={t("adhanGuard.enableAll")} onPress={() => void enableAll()} />
        <Pressable onPress={() => setShowList((open) => !open)} accessibilityRole="button" style={{ paddingVertical: 6 }}>
          <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: fs(13) }}>{showList ? "▾ " : "◂ "}{t("adhanGuard.diag.list", { n: alerts.length.toLocaleString(digits) })}</Text>
        </Pressable>
        {showList ? alerts.slice(0, 20).map((alert, index) => (
          <Text key={`${alert.prayerId}-${alert.phase}-${index}`} style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
            {`${PRAYER_LABELS[alert.prayerId as PrayerId] ?? alert.prayerId} · ${t(`adhanGuard.phase.${alert.phase}` as "adhanGuard.phase.time")} · ${alert.at.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit", timeZone: store.location?.timeZone })}`}
          </Text>
        )) : null}
        {showList && alerts.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("adhanGuard.diag.empty")}</Text> : null}
      </View>

      <Row title={t("perm.location.title")} why={t("perm.location.why")} state={autoRowState(location)} stateLabel={label(autoRowState(location))} action={t("perm.location.action")} onAction={() => void askLocation()} />
      <Row title={t("perm.notifications.title")} why={t("perm.notifications.why")} state={autoRowState(notifications)} stateLabel={label(autoRowState(notifications))} action={t("perm.notifications.action")} onAction={() => void askNotifications()} />
      <Row title={t("perm.exact.title")} why={t("perm.exact.why")} state={manualRowState(ack.exact)} stateLabel={label(manualRowState(ack.exact))} action={t("adhanGuard.open.exact")} onAction={() => void openExactAlarmSettings()} onToggle={() => saveAck({ ...ack, exact: !ack.exact })} toggleLabel={t("perm.done")} />
      <Row title={t("perm.battery.title")} why={t("perm.battery.why")} state={manualRowState(ack.battery)} stateLabel={label(manualRowState(ack.battery))} action={t("adhanGuard.open.battery")} onAction={() => void openBatteryOptimizationSettings()} onToggle={() => saveAck({ ...ack, battery: !ack.battery })} toggleLabel={t("perm.done")} />

      <SulyButton title={t("adhanGuard.test")} onPress={() => void runTest()} />
      <SulyButton title={t("adhanGuard.refresh")} secondary onPress={() => void refresh()} />
      {notice ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13) }}>{notice}</Text> : null}
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(20), fontSize: fs(12) }}>{t("perm.manualNote")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(20), fontSize: fs(12) }}>{t("adhanGuard.limits")}</Text>
    </SulyCard>
  );
}
