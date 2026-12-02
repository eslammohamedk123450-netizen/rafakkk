import type { FamilySection } from "./family-data";
import { ARKAN_TOPICS } from "./arkan-data";

const byId = (ids: string[]) => ids.map((id) => ARKAN_TOPICS.find((topic) => topic.id === id)!);

export const ARKAN_SECTIONS: FamilySection[] = [
  {
    id: "arkan-usul-sec",
    title: "الأركان الستة والتوحيد",
    description: "حديث جبريل والأركان الستة، ثم التوحيد والملائكة والكتب والرسل، كل درس في فصول واضحة من القرآن وصحيحي البخاري ومسلم.",
    topics: byId(["arkan-sitta", "arkan-tawhid", "arkan-tawhid-anwa", "arkan-shirk", "arkan-nawaqid", "arkan-sahaba", "arkan-malaika", "arkan-kutub", "arkan-rusul"]),
  },
  {
    id: "arkan-ghaybiyyat-sec",
    title: "اليوم الآخر والقدر والغيب وأسئلة الأطفال",
    description: "الإيمان باليوم الآخر والقضاء والقدر والغيب، وأجوبة مبسطة عن أسئلة الأطفال الشائعة.",
    topics: byId(["arkan-yawm-akhir", "arkan-shafaa", "arkan-qadar", "arkan-ghayb", "arkan-atfal"]),
  },
];
