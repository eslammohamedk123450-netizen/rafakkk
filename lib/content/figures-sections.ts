import type { FamilySection } from "./family-data";
import { FIGURES_TOPICS } from "./figures-data";

// قسم واحد للقادة والأبطال، وفيه محاضرة لكل شخصية مقسّمة إلى فصول.
export const FIGURES_SECTIONS: FamilySection[] = [
  {
    id: "figures",
    title: "القادة والأبطال",
    description: "صلاح الدين وقطز وطارق بن زياد وابن بطوطة وسعد بن أبي وقاص وخالد بن الوليد وفتح المدائن، من مصادر مسماة.",
    topics: FIGURES_TOPICS,
  },
];
