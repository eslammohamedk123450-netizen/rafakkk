import type { FamilySection } from "./family-data";
import { SAHABIYAT_TOPICS } from "./sahabiyat-data";

const byId = (ids: string[]) => ids.map((id) => SAHABIYAT_TOPICS.find((topic) => topic.id === id)!);

export const SAHABIYAT_SECTIONS: FamilySection[] = [
  {
    id: "sahabiyat-sec",
    title: "سير الصحابيات",
    description: "سير نساء الصحابة رضي الله عنهن من صحيحي البخاري ومسلم والبداية والنهاية لابن كثير.",
    topics: byId(["s-umm-atiyya", "s-asma-umays", "s-umm-haram", "s-sumayya", "s-umm-ayman", "s-umm-sulaym", "s-rabee", "s-khawla", "s-umm-ammara", "s-fatima-qays"]),
  },
];
