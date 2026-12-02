import type { FamilySection } from "./family-data";
import { MONEY_TOPICS } from "./money-data";
import { SCHOOL_TOPICS } from "./school-data";

const byId = (ids: string[]) => ids.map((id) => SCHOOL_TOPICS.find((topic) => topic.id === id)!);

export const SCHOOL_SECTIONS: FamilySection[] = [
  { id: "sch-sawm", title: "الصيام", description: "معنى صيام رمضان وفضله وحقيقة الإيمان والاحتساب فيه، وصيام الست من شوال وعرفة وعاشوراء وفضل السحور، والاعتكاف وليلة القدر والصيام جنة وأدب الصائم.", topics: byId(["fasting", "fadl-ramadan", "ihtisab", "shawwal", "arafa-ashura", "suhoor", "itikaf", "laylat-qadr", "sawm-junna"]) },
  { id: "sch-zakat", title: "الزكاة", description: "معنى الزكاة وحكمتها ومقصدها، والزكاة على القريب المستحق، وفضل الصدقة وإخفاؤها والصدقة الجارية.", topics: byId(["zakat", "hikmat-zakat", "zakat-qarib", "sadaqa-jariya", "fadl-sadaqa", "ikhfaa-sadaqa"]) },
  { id: "sch-hajj", title: "الحج", description: "فضل الحج المبرور ومعنى الاستطاعة والمتابعة بين الحج والعمرة، والتلبية وفضل عشر ذي الحجة وعمرة في رمضان، والحج المبرور والعمرة كفارة وشد الرحال إلى المساجد الثلاثة وعودة الحاج.", topics: byId(["hajj", "istitaa", "mutaba-hajj", "talbiya", "ashr-dhilhijja", "umra-ramadan", "hajj-mabrur", "umra-kaffara", "shadd-rihal", "hajj-awda"]) },
  { id: "sch-heart", title: "أخلاق القلب", description: "النية والإخلاص والتوكل والصبر والشكر والخوف والرجاء وتزكية القلب من الرياء والكبر والحسد، والرحمة والصدق والأمانة والحلم والعفو والإيثار والقناعة والزهد والحياء والغيرة المحمودة والصحبة الصالحة والرضا وكظم الغيظ والوفاء بالعهد والتراحم بين الجيران ورقائق الصحابة وخشية الله ومحبته والنصيحة وحفظ اللسان وكف الأذى وحسن الخلق وبر الوالدين، والورع والزهد في الدنيا وقوة المؤمن والنظر إلى من دونه، ووفاء الدين وإنظار المعسر والنفقة على الأهل والكسب باليد، والتفاؤل وكفالة اليتيم والرفق.", topics: byId(["intention", "ikhlas", "tawakkul", "sabr", "shukr", "khawf-raja", "riya", "kibr", "hasad", "husn-dhann", "tawadu", "tawba", "ihsan", "rahma", "sidq", "amana", "hilm", "afw", "ithar", "qanaa", "zuhd", "hayaa", "ghira", "suhba", "rida", "kazm", "wafa", "jar", "raqaaq", "khashya", "mahabbah", "naseeha", "hifdh-lisan", "kaff-adha", "husn-khuluq", "birr-walidayn", "wara", "dinya-sijn", "mumin-qawiyy", "nadhar-adna", "qada-dayn", "inzar-musir", "nafaqat-ahl", "kasb-yad", "tafaul", "kafalat-yatim", "rifq"]) },
  { id: "sch-money", title: "المعاملات والمال", description: "البيع والشراء والربا والقروض والإجارة والشراكة والعمل والكسب وزكاة المال، من فتاوى دار الإفتاء المصرية.", topics: [...byId(["trade"]), ...MONEY_TOPICS] },
  { id: "sch-health", title: "الصحة", description: "التداوي مشروع والشفاء من الله، وفضل عيادة المريض.", topics: byId(["healing", "iyadat"]) },
  { id: "sch-funeral", title: "الجنائز والآخرة", description: "فضل شهود الجنازة والتحذير من الشماتة في المصائب.", topics: byId(["funeral", "shamata"]) },
  { id: "sch-knowledge", title: "العلم", description: "فضل تعلم القرآن وتعليمه وحفظه، والحث على طلب العلم ومكانته، وطريق العلم إلى الجنة وتبليغه وأمانته، والفقه في الدين والدلالة على الخير وفضل حملة القرآن.", topics: byId(["learn-quran", "taallum-hifz", "talab-ilm", "sabil-ilm", "baleegho", "fiqh-khayr", "dall-khayr", "mahir-quran"]) },
];
