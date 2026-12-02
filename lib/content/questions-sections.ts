import type { FamilySection } from "./family-data";
import { QUESTIONS_TOPICS } from "./questions-data";

const byId = (ids: string[]) => ids.map((id) => QUESTIONS_TOPICS.find((topic) => topic.id === id)!);

export const QUESTIONS_SECTIONS: FamilySection[] = [
  {
    id: "questions-faith",
    title: "عن الله والمسيح ومريم",
    description: "من هو الله، ولماذا الإسلام، وما مكانة المسيح عيسى ومريم عليهما السلام في الإسلام.",
    topics: byId(["questions-allah", "questions-why-islam", "questions-masih", "questions-maryam"]),
  },
  {
    id: "questions-rulings",
    title: "عن الجهاد والحجاب والأسرة والحدود",
    description: "أجوبة هادئة عن الجهاد والحجاب وتعدد الزوجات والحدود والقتل، بالآيات والأحاديث وفتاوى دار الإفتاء المصرية.",
    topics: byId(["questions-jihad", "questions-hijab", "questions-polygamy", "questions-hudud"]),
  },
  {
    id: "questions-others",
    title: "عن انتشار الإسلام والآخرين",
    description: "هل انتشر الإسلام بالسيف، وماذا يقول عن اليهود والنصارى.",
    topics: byId(["questions-sword", "questions-ahl-kitab"]),
  },
];
