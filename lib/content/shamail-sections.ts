import type { FamilySection } from "./family-data";
import { SHAMAIL_TOPICS } from "./shamail-data";

const byId = (ids: string[]) => ids.map((id) => SHAMAIL_TOPICS.find((topic) => topic.id === id)!);

export const SHAMAIL_SECTIONS: FamilySection[] = [
  {
    id: "shamail-character",
    title: "أخلاقه صلى الله عليه وسلم",
    description: "كرمه وحلمه وتواضعه ووفاؤه ومزاحه، مشاهد من حياته من الصحيحين والترمذي.",
    topics: byId(["shamail-karam", "shamail-hilm", "shamail-tawadu", "shamail-wafa", "shamail-humor", "shamail-khalq", "shamail-tabassum", "shamail-haya", "shamail-shaja", "shamail-khashya", "shamail-kalam"]),
  },
  {
    id: "shamail-people",
    title: "مع أهله وأصحابه وعبادته",
    description: "معاملته لأهله وللأطفال ولخدمه، وطعامه ولباسه، وعبادته في البيت.",
    topics: byId(["shamail-ahl", "shamail-children", "shamail-khadim", "shamail-food-dress", "shamail-home-worship"]),
  },
];
