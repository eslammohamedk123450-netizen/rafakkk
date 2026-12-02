import type { FamilySection } from "./family-data";
import { HEALTH_TOPICS } from "./health-data";
import { HEALTH2_TOPICS } from "./health2-data";
import { MENTAL_TOPICS } from "./mental-data";
import { MENTAL2_TOPICS } from "./mental2-data";

export const HEALTH_SECTIONS: FamilySection[] = [
  {
    id: "health",
    title: "الصحة والإسعافات",
    description: "الإسعافات الأولية للحروق، والغصة والاختناق، وإسعاف الغريق، والتعامل مع نوبة الصرع، وإصابات الرأس، والعناية بالجروح والغرز.",
    topics: HEALTH_TOPICS,
  },
  {
    id: "health-ifta",
    title: "أحكام الصحة والوقاية",
    description: "التدخين والسجائر الإلكترونية والمخدرات، والعدوى والحجر الصحي والوباء، والنظافة وقاية من الأمراض، ونقل الأعضاء من الميت إلى الحي.",
    topics: HEALTH2_TOPICS,
  },
  {
    id: "mental-health",
    title: "الصحة النفسية",
    description: "الهم والحزن، والتشاؤم واليأس، والعلاج النفسي، وعدم وصم المريض، والحزن على الفقد، والغضب، والصيام مع المرض النفسي، والقلق والوسواس والأرق، والرضا والقناعة، وضغط العمل والدراسة، والخوف من الفشل، والعزلة والوحدة، واحترام الذات وتقبل النقد",
    topics: [...MENTAL_TOPICS, ...MENTAL2_TOPICS],
  },
];
