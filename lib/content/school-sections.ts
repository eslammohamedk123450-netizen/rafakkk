import type { FamilySection } from "./family-data";
import { MONEY_TOPICS } from "./money-data";
import { SCHOOL_TOPICS } from "./school-data";

const byId = (ids: string[]) => ids.map((id) => SCHOOL_TOPICS.find((topic) => topic.id === id)!);

export const SCHOOL_SECTIONS: FamilySection[] = [
  { id: "sch-sawm", title: "الصيام", description: "معنى صيام رمضان وفضله من القرآن والسنة.", topics: byId(["fasting"]) },
  { id: "sch-zakat", title: "الزكاة", description: "معنى الزكاة ومقصدها في تطهير المال والنفس.", topics: byId(["zakat"]) },
  { id: "sch-hajj", title: "الحج", description: "فضل الحج المبرور وشرط الاستطاعة.", topics: byId(["hajj"]) },
  { id: "sch-heart", title: "أخلاق القلب", description: "النية والإخلاص والتوكل والصبر والشكر والخوف والرجاء وتزكية القلب من الرياء والكبر والحسد.", topics: byId(["intention", "ikhlas", "tawakkul", "sabr", "shukr", "khawf-raja", "riya", "kibr", "hasad", "husn-dhann", "tawadu", "tawba", "ihsan"]) },
  { id: "sch-money", title: "المعاملات والمال", description: "البيع والشراء والربا والقروض والإجارة والشراكة والعمل والكسب وزكاة المال، من فتاوى دار الإفتاء المصرية.", topics: [...byId(["trade"]), ...MONEY_TOPICS] },
  { id: "sch-health", title: "الصحة", description: "التداوي مشروع والشفاء من الله، مع وجوب مراجعة الطبيب.", topics: byId(["healing"]) },
  { id: "sch-funeral", title: "الجنائز والآخرة", description: "فضل شهود الجنازة وتذكر الموت.", topics: byId(["funeral"]) },
  { id: "sch-knowledge", title: "العلم", description: "فضل تعلم القرآن وتعليمه وطلب العلم.", topics: byId(["learn-quran"]) },
];
