import type { FamilySection } from "./family-data";
import { MERCY_TOPICS } from "./mercy-data";

const byId = (ids: string[]) => ids.map((id) => MERCY_TOPICS.find((topic) => topic.id === id)!);

export const MERCY_SECTIONS: FamilySection[] = [
  {
    id: "mercy-khalq-sec",
    title: "الرفق بالحيوان والأرض",
    description: "الرفق بالحيوان، والذبح الرحيم، والماء والنظافة وعدم الإسراف، والشجر والزرع، وحماية البيئة، من القرآن وصحيحي البخاري ومسلم.",
    topics: byId(["mercy-hayawan", "mercy-dhabh", "mercy-maa", "mercy-shajar", "mercy-bia"]),
  },
  {
    id: "mercy-nas-sec",
    title: "الرحمة بالناس",
    description: "الرفق بالضعفاء والأرامل والمساكين، والرحمة بالخادم والعامل، والرفق بالجار، من القرآن وصحيحي البخاري ومسلم.",
    topics: byId(["mercy-duafaa", "mercy-khadim", "mercy-jar"]),
  },
];
