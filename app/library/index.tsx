import { Redirect, useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { SectionBrowser } from "@/components/section-browser";
import { AppScreen, ScreenHeading } from "@/components/suly-ui";
import { localDateKey } from "@/lib/app-store";
import { useNewLibraries, usePackFile } from "@/lib/content-packs/loader";
import { t } from "@/lib/i18n";
import type { FamilySection } from "@/lib/content/family-data";

// مكتبات الحزم تُفتح بالمسار /library?id=... وتُقرأ من الجهاز بعد تنزيلها.
// بدون id: المكتبة والأحاديث منطقة واحدة («مكتبة الأحاديث»)، فيحوّل المسار القديم إليها.
// ملاحظة: لا يجوز وجود app/library.tsx بجانب مجلد app/library/، لأن Expo Router يرفض تعارض الشاشتين ويبقى الموقع أبيض.
export default function LibraryIndexScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  if (!id) return <Redirect href="/hadith" />;
  return <PackLibrary id={String(id)} />;
}

function PackLibrary({ id }: { id: string }) {
  const libraries = useNewLibraries(localDateKey(new Date()));
  const entry = libraries.find((l) => l.id === id);
  const pack = usePackFile(entry && entry.kind === "sections" ? entry.id : null);
  if (!entry || !pack || pack.kind !== "sections") {
    return (
      <AppScreen>
        <ScreenHeading title={t("packs.libraryMissing")} />
        <Text style={{ textAlign: "center" }}>{t("packs.libraryMissingHint")}</Text>
      </AppScreen>
    );
  }
  return <SectionBrowser sections={pack.data as FamilySection[]} packId={entry.id} title={entry.title ?? entry.id} subtitle={entry.subtitle ?? ""} footer={entry.footer} />;
}
