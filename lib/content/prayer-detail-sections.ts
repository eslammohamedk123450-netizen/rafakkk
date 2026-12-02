import type { FamilySection } from "./family-data";
import { PRAYER_DETAIL_TOPICS } from "./prayer-detail-data";

const byId = (ids: string[]) => ids.map((id) => PRAYER_DETAIL_TOPICS.find((topic) => topic.id === id)!);

export const PRAYER_DETAIL_SECTIONS: FamilySection[] = [
  { id: "pd-mistakes", title: "السهو والطمأنينة", description: "الشك في عدد الركعات وسجود السهو، والطمأنينة وعدم الإسراع في أركان الصلاة، والشك في دخول وقت الصلاة.", topics: byId(["sahw-shak", "tumanina", "shak-waqt", "sujud-dua"]) },
  { id: "pd-travel", title: "السفر والمرض والأعذار", description: "قصر الصلاة في السفر، والجمع بين الصلاتين، وصلاة المريض، والصلاة في القطار والطائرة.", topics: byId(["qasr", "jam", "sick-prayer", "transport", "jam-matar", "qasr-bidaya"]) },
  { id: "pd-group", title: "الجماعة والجمعة", description: "حكم صلاة الجماعة، والمسبوق وإدراك الركعة، وصلاة الجمعة لمن أدركها أو فاتته.", topics: byId(["jamaa", "masbooq", "jumua", "ghusl-jumua", "tabkir-jumua", "insat-khutba", "ziyarat-qubur-jumua"]) },
  { id: "pd-sunan", title: "السنن والنوافل", description: "السنن الرواتب وفضلها، وسجود التلاوة حكمه وهيئته، والأوقات التي تكره فيها الصلاة، وصلاة الضحى حكمها ووقتها ومكانها، والصلاة بعد الوتر ونقضه.", topics: byId(["rawatib", "sujud-tilawa", "makraoh-times", "salat-al-duha", "witr-naqd", "eid-prayer", "salat-kusuf", "qunut-fajr", "qiyam-layl", "taraweeh", "istikhara", "salat-hajah", "salat-tasabih", "nawafil-asbab", "witr-akhir-layl", "duha-adad", "sunnat-wudu", "qiyam-maa-imam", "ashr-awakhir", "dua-qiyam-layl"]) },
];
