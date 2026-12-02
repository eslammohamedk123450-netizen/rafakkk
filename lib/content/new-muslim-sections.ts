import type { FamilySection } from "./family-data";
import { NEW_MUSLIM_TOPICS } from "./new-muslim-data";

// قسم واحد للمسلم الجديد: ثلاثة عشر درسًا مرتبة كطريق من الشهادة إلى الاستقامة.
export const NEW_MUSLIM_SECTIONS: FamilySection[] = [
  {
    id: "new-muslim",
    title: "المسلم الجديد",
    description: "أول خطوات في الإسلام: معنى الشهادتين ونطقها، الوضوء والصلاة، الأركان الخمسة، الطهارة والصيام، الأهل والتعلم، الأسئلة المستحية والأخطاء الشائعة والاستفتاء.",
    topics: NEW_MUSLIM_TOPICS,
  },
];
