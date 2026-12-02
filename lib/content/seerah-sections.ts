import type { FamilySection } from "./family-data";
import { SEERAH_MADANI_TOPICS } from "./seerah-madani-data";
import { SEERAH_MAKKI_TOPICS } from "./seerah-data";

export const SEERAH_SECTIONS: FamilySection[] = [
  {
    id: "seerah-makki",
    title: "العهد المكي",
    description: "سيرة النبي صلى الله عليه وسلم من المولد إلى ما قبل الهجرة: نشأته وكفالته والبعثة والدعوة في مكة، دروس مقسمة إلى فصول من كتب السيرة.",
    topics: SEERAH_MAKKI_TOPICS,
  },
  {
    id: "seerah-madani",
    title: "العهد المدني",
    description: "سيرة النبي صلى الله عليه وسلم من الهجرة إلى الوفاة: بناء المدينة، والغزوات الكبرى، والحديبية وفتح مكة، وحجة الوداع، وأهل بيته والوفود وكتبه إلى الملوك، دروس مقسمة إلى فصول من كتب السيرة.",
    topics: SEERAH_MADANI_TOPICS,
  },
];
