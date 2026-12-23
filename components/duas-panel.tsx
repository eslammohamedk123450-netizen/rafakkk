import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { SulyCard, useSulyTheme } from "@/components/suly-ui";
import { DUA_GROUPS } from "@/lib/content/duas-situations";
import { EN } from "@/lib/content/en/duas-situations";
import { localize } from "@/lib/i18n/localize";
import { startAlign, useLanguage } from "@/lib/i18n";

// التبويب الثاني في الأذكار: أدعية المواقف (سفر، مرض، كرب، امتحان، زواج، مولود، مطر، البيت).
export function DuasPanel() {
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const groups = useMemo(() => localize(DUA_GROUPS, EN as never), [lang]);
  const [selected, setSelected] = useState(groups[0].id);
  const group = groups.find((item) => item.id === selected) ?? groups[0];
  const chips: IconChip[] = groups.map((item) => ({ id: item.id, label: item.title, icon: item.icon as IconChip["icon"] }));
  return (
    <>
      <IconChipGrid items={chips} selected={group.id} onSelect={setSelected} />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "700", textAlign: startAlign() }}>{group.title}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{group.intro}</Text>
        {group.medical ? <Text style={{ color: colors.gold, fontSize: fs(12), textAlign: startAlign() }}>{t("duas.medicalNote")}</Text> : null}
      </SulyCard>
      {group.duas.map((dua) => (
        <SulyCard key={dua.id}>
          <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "700", textAlign: startAlign() }}>{dua.title}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(20), textAlign: startAlign() }}>{dua.note}</Text>
          <Text selectable style={{ color: colors.text, fontSize: lang === "en" ? 17 : 20, lineHeight: lang === "en" ? 28 : 38, textAlign: startAlign(), fontFamily: lang === "en" || dua.kind === "quran" ? undefined : "Amiri" }}>{dua.text}</Text>
          <View style={{ padding: 11, borderRadius: 13, backgroundColor: colors.card, gap: 4 }}>
            <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{dua.reference}</Text>
            {dua.grade ? <Text style={{ color: colors.accent, fontSize: fs(12), textAlign: startAlign() }}>{t("duas.grade", { g: `${dua.grade} (${dua.gradeBy})` })}</Text> : null}
          </View>
        </SulyCard>
      ))}
    </>
  );
}
