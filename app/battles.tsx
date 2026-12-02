import { SectionBrowser } from "@/components/section-browser";
import { BATTLES_SECTIONS } from "@/lib/content/battles-sections";

export default function BattlesScreen() {
  return (
    <SectionBrowser
      sections={BATTLES_SECTIONS}
      title="معارك ومحطات فاصلة في التاريخ الإسلامي"
      subtitle="دروس مقسّمة إلى فصول في المعارك التي غيّرت مجرى التاريخ: مؤتة وتبوك واليمامة والقادسية واليرموك وفتح مصر وفتح الأندلس وحطين وعين جالوت وفتح القسطنطينية."
      footer="دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا"
    />
  );
}
