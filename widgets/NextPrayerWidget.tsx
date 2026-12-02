import React from "react";
import { FlexWidget, TextWidget } from "react-native-android-widget";
import type { NextPrayerWidgetData } from "@/lib/widget/next-prayer";

// ودجت أندرويد: يعرض الصلاة التالية ووقتها والمتبقي عليها. يفتح التطبيق عند الضغط.
export function NextPrayerWidget({ data }: { data: NextPrayerWidgetData }) {
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{ height: "match_parent", width: "match_parent", backgroundColor: "#1F3B2F", borderRadius: 20, padding: 12, justifyContent: "center", alignItems: "center" }}
    >
      <TextWidget text={data.title} style={{ fontSize: 12, color: "#C9D8C5" }} />
      {data.kind === "ready" ? (
        <>
          <TextWidget text={data.prayerName} style={{ fontSize: 26, fontWeight: "bold", color: "#FFFFFF" }} />
          <TextWidget text={data.timeLabel} style={{ fontSize: 18, color: "#E8D9A8" }} />
          <TextWidget text={data.remaining} style={{ fontSize: 13, color: "#C9D8C5" }} />
          <TextWidget text={data.place} style={{ fontSize: 11, color: "#9FB5A5" }} truncate="END" maxLines={1} />
        </>
      ) : (
        <TextWidget text={data.hint} style={{ fontSize: 14, color: "#FFFFFF", textAlign: "center" }} maxLines={3} />
      )}
    </FlexWidget>
  );
}
