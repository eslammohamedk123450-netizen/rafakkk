import type { FamilySection } from "./family-data";
import { EXCUSES_TOPICS } from "./excuses-data";

export const EXCUSES_SECTIONS: FamilySection[] = [
  {
    id: "excuses",
    title: "أحكام الأعذار",
    description: "مدة الحيض وأحكامه، وقضاء صوم أيام الحيض، ومدة النفاس، والاستحاضة وصلاة المستحاضة، والفرق بين المني والمذي والودي، وقراءة القرآن وقت الحيض، والدم العائد بعد انقطاع الحيض، وأخذ دواء لمنع الحيض أو تأخيره، والاغتسال من الجنابة إذا نزل الحيض، ومس المصحف للحائض، وغسل الجنابة وغسل العادة الشهرية.",
    topics: EXCUSES_TOPICS,
  },
];
