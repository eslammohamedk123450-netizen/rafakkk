import type { FamilySection } from "./family-data";
import { SCIENCE_TOPICS } from "./science-data";

const byId = (ids: string[]) => ids.map((id) => SCIENCE_TOPICS.find((topic) => topic.id === id)!);

export const SCIENCE_SECTIONS: FamilySection[] = [
  { id: "sci-divide", title: "تقسيم العلوم", description: "ما العلم، وكيف قسّم العلماء العلوم إلى نقلية وعقلية.", topics: byId(["human-science", "two-kinds"]) },
  { id: "sci-sharia", title: "العلوم الشرعية", description: "علوم القرآن والحديث والفقه والفرائض وأصول الفقه والكلام.", topics: byId(["quran-sciences", "hadith-sciences", "fiqh", "faraid", "usul", "kalam"]) },
  { id: "sci-aql", title: "العلوم العقلية والكونية", description: "المنطق والطبيعيات والطب والفلاحة والفلك والهندسة والحساب.", topics: byId(["aql-history", "logic", "natural", "medicine", "agriculture", "astronomy", "geometry", "arithmetic"]) },
];
