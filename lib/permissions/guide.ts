import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert, Platform } from "react-native";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";

const KEY = "@rafeeq_permissions_guide_v1";

/** ما يؤكده المستخدم يدويًا لأن أندرويد لا يتيح قراءته دون وحدة أصلية. */
export type GuideAck = { seen: boolean; exact: boolean; battery: boolean };
export const EMPTY_ACK: GuideAck = { seen: false, exact: false, battery: false };

export type RowState = "granted" | "denied" | "confirmed" | "unconfirmed";

/** حالة أذن يمكن التحقق منه آليًا. */
export function autoRowState(granted: boolean): RowState {
  return granted ? "granted" : "denied";
}

/** حالة إعداد يؤكده المستخدم بنفسه. */
export function manualRowState(confirmed: boolean): RowState {
  return confirmed ? "confirmed" : "unconfirmed";
}

/** يظهر الدليل تلقائيًا مرة واحدة في أول تشغيل على الهاتف فقط. */
export function shouldShowGuideOnLaunch(ack: GuideAck, platform: string): boolean {
  return platform !== "web" && !ack.seen;
}

export async function readGuideAck(): Promise<GuideAck> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return EMPTY_ACK;
    const parsed = JSON.parse(raw) as Partial<GuideAck>;
    return { seen: parsed.seen === true, exact: parsed.exact === true, battery: parsed.battery === true };
  } catch {
    return EMPTY_ACK;
  }
}

export async function writeGuideAck(next: GuideAck) {
  try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); } catch { /* the guide still works without saving */ }
}

export async function readLocationGranted(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  try { return (await Location.getForegroundPermissionsAsync()).granted; } catch { return false; }
}

export async function readNotificationsGranted(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  try { return (await Notifications.getPermissionsAsync()).granted; } catch { return false; }
}

/** يشرح سبب طلب الموقع داخل التطبيق ثم يطلب إذن النظام إن وافق المستخدم. */
export async function requestLocationWithExplainer(copy: { title: string; message: string; cancel: string; go: string }): Promise<boolean> {
  if (Platform.OS === "web") return false;
  if (await readLocationGranted()) return true;
  const agreed = await new Promise<boolean>((resolve) => {
    Alert.alert(copy.title, copy.message, [
      { text: copy.cancel, style: "cancel", onPress: () => resolve(false) },
      { text: copy.go, onPress: () => resolve(true) },
    ], { cancelable: true, onDismiss: () => resolve(false) });
  });
  if (!agreed) return false;
  try { return (await Location.requestForegroundPermissionsAsync()).granted; } catch { return false; }
}
