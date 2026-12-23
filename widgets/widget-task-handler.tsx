import React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { WidgetTaskHandlerProps } from "react-native-android-widget";
import { readLocalState } from "@/lib/local-db";
import { LANGUAGE_KEY, type Lang } from "@/lib/i18n/core";
import { buildNextPrayerWidgetData, type WidgetSettings } from "@/lib/widget/next-prayer";
import { NextPrayerWidget } from "./NextPrayerWidget";

export const NEXT_PRAYER_WIDGET = "NextPrayer";

type SavedStore = { location?: WidgetSettings["location"]; calculationMethod?: string; asrSchool?: "shafi" | "hanafi"; prayerOffsets?: WidgetSettings["prayerOffsets"] };

export async function loadNextPrayerWidget() {
  const saved = await readLocalState<SavedStore>("app", {});
  const language = await AsyncStorage.getItem(LANGUAGE_KEY).catch(() => null);
  const lang: Lang = language === "en" ? "en" : "ar";
  const data = buildNextPrayerWidgetData(
    { location: saved.location ?? null, calculationMethod: saved.calculationMethod ?? "Egyptian", asrSchool: saved.asrSchool ?? "shafi", prayerOffsets: saved.prayerOffsets ?? null },
    new Date(),
    lang,
  );
  return <NextPrayerWidget data={data} />;
}

// يُنفَّذ في الخلفية بلا فتح التطبيق: كل تحديث يعيد حساب الصلاة التالية من الموقع المحفوظ على الجهاز.
export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  if (props.widgetInfo.widgetName !== NEXT_PRAYER_WIDGET) return;
  switch (props.widgetAction) {
    case "WIDGET_ADDED":
    case "WIDGET_UPDATE":
    case "WIDGET_RESIZED":
      props.renderWidget(await loadNextPrayerWidget());
      break;
    default:
      break;
  }
}
