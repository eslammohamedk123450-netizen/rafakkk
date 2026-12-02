import type { FamilySection } from "./family-data";
import { ADAB_TOPICS } from "./adab-data";

const byId = (ids: string[]) => ids.map((id) => ADAB_TOPICS.find((topic) => topic.id === id)!);

export const ADAB_SECTIONS: FamilySection[] = [
  { id: "adab-food", title: "الطعام والشراب", description: "آداب الأكل والشرب كما علّمها النبي صلى الله عليه وسلم.", topics: byId(["adab-eating", "adab-drinking"]) },
  { id: "adab-social", title: "السلام والبيت والمجلس", description: "السلام والاستئذان ودخول البيت والعطاس والجلوس مع الناس وإجابة الدعوة.", topics: byId(["adab-salam", "adab-entering-home", "adab-majlis"]) },
  { id: "adab-mosque", title: "المسجد", description: "ما يقوله الإنسان عند دخول المسجد والخروج منه وما يليق به.", topics: byId(["adab-mosque", "adab-mosque-clean"]) },
  { id: "adab-travel", title: "السفر", description: "دعاء السفر ورفق المسافر وعودته إلى أهله.", topics: byId(["adab-travel", "adab-travel-alone"]) },
  { id: "adab-sick", title: "المريض", description: "زيارة المريض والدعاء له وكلمة تطمئنه.", topics: byId(["adab-sick-visit", "adab-sick-wish"]) },
  { id: "adab-sleep", title: "النوم والاستيقاظ", description: "ما يفعله الإنسان قبل أن ينام وعند أن يستيقظ.", topics: byId(["adab-sleep", "adab-sleep-wake"]) },
  { id: "adab-dress", title: "اللباس", description: "ما يليق بالمسلم في ثوبه من ستر وجمال بلا خيلاء.", topics: byId(["adab-libas", "adab-libas-right"]) },
];
