import type { FamilySection } from "./family-data";
import { QURAN_SCIENCES_TOPICS } from "./quran-sciences-data";

const byId = (ids: string[]) => ids.map((id) => QURAN_SCIENCES_TOPICS.find((topic) => topic.id === id)!);

export const QURAN_SCIENCES_SECTIONS: FamilySection[] = [
  { id: "qs-revelation", title: "نزول القرآن وجمعه", description: "كيف نزل القرآن، وأول ما نزل وآخر ما نزل، وكيف جُمع في عهد أبي بكر وعثمان، من الإتقان في علوم القرآن وصحيح البخاري.", topics: byId(["qs-nuzul", "qs-awwal-akhir", "qs-jam"]) },
  { id: "qs-context", title: "المكي والمدني وأسباب النزول", description: "معنى المكي والمدني، وأسباب النزول الصحيحة وكيف نعتمدها.", topics: byId(["qs-makki-madani", "qs-asbab"]) },
  { id: "qs-tajweed", title: "التجويد وآداب التلاوة", description: "تعريف التجويد وأحكام النون الساكنة والتنوين والمد وآداب قراءة القرآن.", topics: byId(["qs-tajweed", "qs-noon-sakina", "qs-madd", "qs-adab-tilawa"]) },
  { id: "qs-virtues", title: "فضل السور والآيات", description: "ما ثبت في الصحيحين من فضل الفاتحة وآية الكرسي والزهراوين والكهف والإخلاص والمعوذتين.", topics: byId(["qs-fadl"]) },
];
