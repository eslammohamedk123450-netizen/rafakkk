import { Platform } from "react-native";

/** يطلب من أندرويد إعادة رسم الودجت (إن وُضع على الشاشة). لا يعمل على الويب ولا iOS. */
export async function refreshNextPrayerWidget() {
  if (Platform.OS !== "android") return;
  try {
    const { requestWidgetUpdate } = await import("react-native-android-widget");
    const { loadNextPrayerWidget, NEXT_PRAYER_WIDGET } = await import("@/widgets/widget-task-handler");
    await requestWidgetUpdate({
      widgetName: NEXT_PRAYER_WIDGET,
      renderWidget: async () => loadNextPrayerWidget(),
    });
  } catch (error) {
    console.warn("Unable to refresh the prayer widget", error);
  }
}
