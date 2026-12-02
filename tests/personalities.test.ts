import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PERSONALITIES_SECTIONS } from "../lib/content/personalities-sections";
import { RASHIDUN_TOPICS, IMAMS_TOPICS, MOTHERS_TOPICS, SAHABA_TOPICS, DAWLATAYN_TOPICS, ULAMA_DAWLATAYN_TOPICS, ANDALUS_MAMALIK_TOPICS, TABIIIN_TOPICS, MUHADDITHIN_TOPICS, FUTUHAT_TOPICS, MUARRIKHUN_TOPICS, HUFFAZ_TOPICS, ASHARA_TOPICS, AZWAJ_TOPICS, ZUHHAD_TOPICS, LUGHA_TOPICS, AALAM_TOPICS, NUJABA_TOPICS, RUWAT_TOPICS, FUQAHA_TOPICS, SHUARAA_TOPICS, KUFA_TOPICS, QURRA_TOPICS, QUDAH_TOPICS, IBAD_TOPICS, MAKKAH_TOPICS, BASRA_TOPICS, SHAM_TOPICS, MISR_TOPICS, MADINA_TOPICS, SHUHADA_TOPICS, AALBAYT_TOPICS, NAHW_TOPICS, MALIKIYYA_TOPICS, HADITH2_TOPICS, TABIUN2_TOPICS, KUFA2_TOPICS, ANSAR_TOPICS, MIX_TOPICS, SAH3_TOPICS, SAH4_TOPICS, SAH5_TOPICS, SAH6_TOPICS, SAH7_TOPICS, SAH8_TOPICS, SAH9_TOPICS, SAH10_TOPICS, SAH11_TOPICS, SAH12_TOPICS, SAH13_TOPICS, SAH14_TOPICS, SAH15_TOPICS, SAH16_TOPICS, SAH17_TOPICS, SAH18_TOPICS, SAH19_TOPICS, SAH20_TOPICS, SAH21_TOPICS, SAH22_TOPICS, SAH23_TOPICS, SAH24_TOPICS } from "../lib/content/personalities-data";

// حارس قسم سير الأعلام: كل نص بين « » داخل الدروس موجود حرفيًا إما في بيانات المصحف
// داخل التطبيق أو في النسخ المؤرشفة من صحيحي البخاري ومسلم (data/source/personalities-hadith.json).
type HadithArchive = { items: Record<string, { fullText: string }> };
const HADITH: HadithArchive = JSON.parse(readFileSync(new URL("../data/source/personalities-hadith.json", import.meta.url), "utf8"));
const QURAN = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as { pages: [number, number, string][][] };

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

const hadithCorpus = Object.values(HADITH.items).map((h) => letters(h.fullText));
const quranCorpus = QURAN.pages.flat().map((v) => letters(v[2]));

const QUOTE = /«([^»]+)»/g;

describe("سير الأعلام والشخصيات", () => {
  it("القسم مسجل وفيه موضوعات الخلفاء الأربعة", () => {
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("rashidun");
    expect(RASHIDUN_TOPICS.map((t) => t.id)).toEqual(["abu-bakr", "umar", "uthman", "ali"]);
    for (const t of RASHIDUN_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("قسم الأئمة مسجل وفيه موضوعات الأئمة الأربعة", () => {
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("imams");
    expect(IMAMS_TOPICS.map((t) => t.id)).toEqual(["abu-hanifa", "malik", "shafii", "ahmad"]);
    for (const t of IMAMS_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("قسم أمهات المؤمنين وبيت النبوة مسجل وفيه موضوعاته الخمسة", () => {
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("mothers");
    expect(MOTHERS_TOPICS.map((t) => t.id)).toEqual(["khadija", "aisha", "fatima", "asma", "umm-salama"]);
    for (const t of MOTHERS_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("قسم كبار الصحابة مسجل وفيه موضوعاته الستة", () => {
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("sahaba");
    expect(SAHABA_TOPICS.map((t) => t.id)).toEqual(["hamza", "bilal", "khalid", "abu-hurayra", "salman", "musab"]);
    for (const t of SAHABA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("dawlatayn");
    expect(DAWLATAYN_TOPICS.map((t) => t.id)).toEqual(["muawiya", "abdul-malik", "umar-abdulaziz", "al-mansur", "harun", "al-mamun"]);
    for (const t of DAWLATAYN_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("ulama-dawlatayn");
    expect(ULAMA_DAWLATAYN_TOPICS.map((t) => t.id)).toEqual(["hasan-basri", "al-awzai", "al-layth", "ibn-al-mubarak", "abu-yusuf"]);
    for (const t of ULAMA_DAWLATAYN_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("andalus-mamalik");
    expect(ANDALUS_MAMALIK_TOPICS.map((t) => t.id)).toEqual(["ibn-hazm", "al-izz", "al-nawawi", "ibn-al-qayyim", "ibn-al-nafis", "al-suyuti"]);
    for (const t of ANDALUS_MAMALIK_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("futuhat");
    expect(FUTUHAT_TOPICS.map((t) => t.id)).toEqual(["muhammad-qasim"]);
    for (const t of FUTUHAT_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("tabiin");
    expect(TABIIIN_TOPICS.map((t) => t.id)).toEqual(["ibn-sirin", "said-musayyib", "al-zuhri", "ata", "sufyan-thawri", "sufyan-uyayna"]);
    for (const t of TABIIIN_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("muhaddithin");
    expect(MUHADDITHIN_TOPICS.map((t) => t.id)).toEqual(["al-bukhari", "abu-dawud", "al-tirmidhi", "al-nasai", "ibn-majah"]);
    for (const t of MUHADDITHIN_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("muarrikhun");
    expect(MUARRIKHUN_TOPICS.map((t) => t.id)).toEqual(["al-tabari", "ibn-qutayba", "al-khatib", "al-bayhaqi", "ibn-al-jawzi", "ibn-al-athir", "ibn-khaldun"]);
    for (const t of MUARRIKHUN_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("huffaz");
    expect(HUFFAZ_TOPICS.map((t) => t.id)).toEqual(["ibn-khuzayma", "al-tahawi", "al-tabarani", "al-daraqutni", "al-baghawi", "al-mizzi"]);
    for (const t of HUFFAZ_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("ashara");
    expect(ASHARA_TOPICS.map((t) => t.id)).toEqual(["al-zubayr", "talha", "abdulrahman-awf", "saad-abiwaqqas", "saeed-zayd", "abu-ubayda"]);
    for (const t of ASHARA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("azwaj");
    expect(AZWAJ_TOPICS.map((t) => t.id)).toEqual(["sawda", "hafsa", "zaynab-jahsh", "umm-habiba", "juwayriyya", "safiyya", "maymuna"]);
    for (const t of AZWAJ_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("zuhhad");
    expect(ZUHHAD_TOPICS.map((t) => t.id)).toEqual(["fudayl", "ibrahim-adham", "dawud-tai", "bishr-hafi", "maaruf-karkhi", "shaqiq-balkhi"]);
    for (const t of ZUHHAD_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("lugha");
    expect(LUGHA_TOPICS.map((t) => t.id)).toEqual(["al-zajjaj", "ibn-durayd", "al-mutanabbi", "ibn-sida", "ibn-zaydun", "al-hariri"]);
    for (const t of LUGHA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("aalam");
    expect(AALAM_TOPICS.map((t) => t.id)).toEqual(["qadi-iyad", "baqi-makhlad", "al-baladhuri", "al-imad-asbahani", "al-suhrawardi", "ibn-al-adim"]);
    for (const t of AALAM_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("nujaba");
    expect(NUJABA_TOPICS.map((t) => t.id)).toEqual(["abu-al-darda", "muadh-jabal", "ibn-masud", "zayd-thabit", "hudhayfa", "abu-dharr"]);
    for (const t of NUJABA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("ruwat");
    expect(RUWAT_TOPICS.map((t) => t.id)).toEqual(["anas-malik", "abu-musa", "ibn-umar", "ibn-abbas", "abu-said", "jabir"]);
    for (const t of RUWAT_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("fuqaha-sabaa");
    expect(FUQAHA_TOPICS.map((t) => t.id)).toEqual(["said-musayyib", "urwa-zubayr", "qasim-muhammad", "ubaydullah-utba", "kharija-zayd", "sulayman-yasar", "abubakr-abdurrahman"]);
    for (const t of FUQAHA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("shuaraa");
    expect(SHUARAA_TOPICS.map((t) => t.id)).toEqual(["kaab-malik", "ibn-rawaha", "kaab-zuhayr"]);
    for (const t of SHUARAA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("kufa");
    expect(KUFA_TOPICS.map((t) => t.id)).toEqual(["alqama-qays", "aswad-yazid", "masruq", "ibrahim-nakhai", "shabi", "hakam-utayba"]);
    for (const t of KUFA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("qurra");
    expect(QURRA_TOPICS.map((t) => t.id)).toEqual(["nafi-madani", "ibn-kathir-qari", "abu-amr-alaa", "asim-kufi", "hamza-zayyat"]);
    for (const t of QURRA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(PERSONALITIES_SECTIONS.map((s) => s.id)).toContain("qudah");
    expect(QUDAH_TOPICS.map((t) => t.id)).toEqual(["shurayh-qadi", "abdurrahman-abi-layla", "abubakr-hazm", "ibn-shubruma"]);
    for (const t of QUDAH_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(IBAD_TOPICS.map((t) => t.id)).toEqual(["tawus", "muhammad-wasi", "malik-dinar", "abu-hazim", "amir-abd-qays", "mutarrif"]);
    for (const t of IBAD_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(MAKKAH_TOPICS.map((t) => t.id)).toEqual(["ata", "mujahid", "ikrima", "amr-dinar", "said-jubayr", "abdullah-abi-najih"]);
    for (const t of MAKKAH_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(BASRA_TOPICS.map((t) => t.id)).toEqual(["ayyub-sakhtiyani", "ibn-awn", "yunus-ubayd", "thabit-bunani", "qatada", "sulayman-taymi"]);
    for (const t of BASRA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SHAM_TOPICS.map((t) => t.id)).toEqual(["makhul", "raja-haywa", "dahhak-muzahim", "abu-idris-khawlani", "maymun-mihran", "abdurrahman-ghanm"]);
    for (const t of SHAM_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(MISR_TOPICS.map((t) => t.id)).toEqual(["yazid-habib", "amr-harith", "ibn-lahia", "ali-rabah", "musa-nusayr"]);
    for (const t of MISR_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(MADINA_TOPICS.map((t) => t.id)).toEqual(["zuhri", "rabia", "abu-zinad", "hisham-urwa", "yahya-ansari", "ibn-munkadir"]);
    for (const t of MADINA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SHUHADA_TOPICS.map((t) => t.id)).toEqual(["jafar-tayyar", "zayd-haritha", "saad-muadh", "khubayb-adi", "amr-jamuh", "saad-rabi"]);
    for (const t of SHUHADA_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("aalbayt topics have ids and lectures", () => {
    expect(AALBAYT_TOPICS.map((t) => t.id)).toEqual(["ali-zaynabidin", "baqir", "jafar-sadiq", "zayd-ali", "hasan-muthanna", "musa-kazim"]);
    for (const t of AALBAYT_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("nahw topics have ids and lectures", () => {
    expect(NAHW_TOPICS.map((t) => t.id)).toEqual(["sibawayh", "al-kisai", "al-farra", "al-asmai", "ibn-aarabi", "abu-ubayda-maamar"]);
    for (const t of NAHW_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("malikiyya topics have ids and lectures", () => {
    expect(MALIKIYYA_TOPICS.map((t) => t.id)).toEqual(["abdullah-wahb", "ibn-alqasim", "ashhab", "asad-furat", "abdullah-nafi-saigh", "ibn-majishun"]);
    for (const t of MALIKIYYA_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(HADITH2_TOPICS.map((t) => t.id)).toEqual(["shuba-hajjaj", "abdurrahman-mahdi", "waki-jarrah", "hammad-salama"]);
    for (const t of HADITH2_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(TABIUN2_TOPICS.map((t) => t.id)).toEqual(["uways-qarani", "rabi-khuthaym", "abu-aliya", "abu-qilaba", "abu-uthman-nahdi", "ahnaf-qays"]);
    for (const t of TABIUN2_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(KUFA2_TOPICS.map((t) => t.id)).toEqual(["hammad-sulayman", "ibn-abi-layla-qadi", "zufar-hudhayl", "hafs-ghiyath", "shurayk-nakhai"]);
    for (const t of KUFA2_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(ANSAR_TOPICS.map((t) => t.id)).toEqual(["abu-ayyub-ansari", "abu-talha-ansari", "usayd-hudayr", "abu-dujana", "abbad-bishr", "thabit-qays"]);
    for (const t of ANSAR_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(MIX_TOPICS.map((t) => t.id)).toEqual(["mughira-shuba", "hammad-zayd", "abu-mushir", "hakim-hizam", "abu-barza-aslami"]);
    for (const t of MIX_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH3_TOPICS.map((t) => t.id)).toEqual(["amr-al-as", "ubayy-kab", "saad-ubada", "ubada-samit", "adi-hatim"]);
    for (const t of SAH3_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH4_TOPICS.map((t) => t.id)).toEqual(["ammar-yasir", "abdullah-salam", "jarir-abdullah", "qays-saad"]);
    for (const t of SAH4_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH5_TOPICS.map((t) => t.id)).toEqual(["abdullah-amr-as", "abu-qatada-ansari", "imran-husayn", "abu-umama-bahili", "awf-malik-ashjai"]);
    for (const t of SAH5_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH6_TOPICS.map((t) => t.id)).toEqual(["sahl-bin-hunayf", "numan-bin-muqarrin", "khuzayma-bin-thabit"]);
    for (const t of SAH6_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH7_TOPICS.map((t) => t.id)).toEqual(["usama-bin-zayd", "uthman-bin-mazun"]);
    for (const t of SAH7_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH8_TOPICS.map((t) => t.id)).toEqual(["salim-bin-abdullah", "abdullah-mubarak"]);
    for (const t of SAH8_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH9_TOPICS.map((t) => t.id)).toEqual(["abdurrahman-mahdi"]);
    for (const t of SAH9_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH10_TOPICS.map((t) => t.id)).toEqual(["abu-ishaq-fazari", "yazid-bin-harun"]);
    for (const t of SAH10_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH11_TOPICS.map((t) => t.id)).toEqual(["abdullah-bin-wahb", "humaydi-makki"]);
    for (const t of SAH11_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH12_TOPICS.map((t) => t.id)).toEqual(["ismail-bin-ayyash"]);
    for (const t of SAH12_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH13_TOPICS.map((t) => t.id)).toEqual(["ibn-jurayj", "abdurrazzaq-sanani"]);
    for (const t of SAH13_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH14_TOPICS.map((t) => t.id)).toEqual(["hasan-bin-salih", "hushaym-bin-bashir", "abu-usama-kufi"]);
    for (const t of SAH14_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH15_TOPICS.map((t) => t.id)).toEqual(["abdullah-bin-idris", "affan-bin-muslim", "abdullah-bin-luhaya"]);
    for (const t of SAH15_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH16_TOPICS.map((t) => t.id)).toEqual(["ibrahim-bin-tahman", "abu-asim-nabil"]);
    for (const t of SAH16_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH17_TOPICS.map((t) => t.id)).toEqual(["rawh-bin-ubada"]);
    for (const t of SAH17_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH18_TOPICS.map((t) => t.id)).toEqual(["walid-bin-muslim", "yahya-bin-adam"]);
    for (const t of SAH18_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH19_TOPICS.map((t) => t.id)).toEqual(["abu-bakr-bin-ayyash", "jarir-bin-abdulhamid"]);
    for (const t of SAH19_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH20_TOPICS.map((t) => t.id)).toEqual(["abu-awana-wadhah", "yazid-bin-zurai", "israil-bin-yunus"]);
    for (const t of SAH20_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH21_TOPICS.map((t) => t.id)).toEqual(["zuhayr-bin-muawiya", "muhammad-bin-fudayl", "bishr-bin-mufaddal"]);
    for (const t of SAH21_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH22_TOPICS.map((t) => t.id)).toEqual(["khalid-bin-harith", "muadh-bin-muadh", "abd-al-wahhab-thaqafi"]);
    for (const t of SAH22_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH23_TOPICS.map((t) => t.id)).toEqual(["abu-muawiya-darir", "saeed-bin-mansur", "abd-al-wahhab-bin-ata"]);
    for (const t of SAH23_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH24_TOPICS.map((t) => t.id)).toEqual(["musaddad-bin-musarhad", "al-darawardi", "sulayman-bin-dawud-hashimi"]);
    for (const t of SAH24_TOPICS) expect(t.lecture, t.id).toBeDefined();
    expect(SAH4_TOPICS.map((t) => t.id)).toEqual(["ammar-yasir", "abdullah-salam", "jarir-abdullah", "qays-saad"]);
    for (const t of SAH4_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("كل اقتباس بين « » موجود حرفيًا في المصحف أو في نسخ البخاري ومسلم المؤرشفة", () => {
    let quotes = 0;
    for (const t of [...RASHIDUN_TOPICS, ...IMAMS_TOPICS, ...MOTHERS_TOPICS, ...SAHABA_TOPICS, ...DAWLATAYN_TOPICS, ...ULAMA_DAWLATAYN_TOPICS, ...ANDALUS_MAMALIK_TOPICS, ...TABIIIN_TOPICS, ...MUHADDITHIN_TOPICS, ...FUTUHAT_TOPICS, ...MUARRIKHUN_TOPICS, ...HUFFAZ_TOPICS, ...ASHARA_TOPICS, ...AZWAJ_TOPICS, ...ZUHHAD_TOPICS, ...LUGHA_TOPICS, ...AALAM_TOPICS, ...NUJABA_TOPICS, ...RUWAT_TOPICS, ...FUQAHA_TOPICS, ...SHUARAA_TOPICS, ...KUFA_TOPICS, ...QURRA_TOPICS, ...QUDAH_TOPICS, ...IBAD_TOPICS, ...MAKKAH_TOPICS, ...BASRA_TOPICS, ...SHAM_TOPICS, ...MISR_TOPICS, ...MADINA_TOPICS, ...SHUHADA_TOPICS, ...AALBAYT_TOPICS, ...NAHW_TOPICS, ...MALIKIYYA_TOPICS, ...HADITH2_TOPICS, ...TABIUN2_TOPICS, ...KUFA2_TOPICS, ...ANSAR_TOPICS, ...MIX_TOPICS, ...SAH3_TOPICS, ...SAH4_TOPICS, ...SAH5_TOPICS, ...SAH6_TOPICS, ...SAH7_TOPICS, ...SAH8_TOPICS, ...SAH9_TOPICS, ...SAH10_TOPICS, ...SAH11_TOPICS, ...SAH12_TOPICS, ...SAH13_TOPICS, ...SAH14_TOPICS, ...SAH15_TOPICS, ...SAH16_TOPICS, ...SAH17_TOPICS, ...SAH18_TOPICS, ...SAH19_TOPICS, ...SAH20_TOPICS, ...SAH21_TOPICS, ...SAH22_TOPICS, ...SAH23_TOPICS, ...SAH24_TOPICS]) {
      const texts = [t.lecture!.intro ?? "", ...t.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const text of texts) {
        for (const m of text.matchAll(QUOTE)) {
          quotes++;
          const needle = letters(m[1]);
          const ok = hadithCorpus.some((s) => s.includes(needle)) || quranCorpus.some((s) => s.includes(needle));
          expect(ok, `${t.id}: اقتباس غير موثق: ${m[1].slice(0, 60)}`).toBe(true);
        }
      }
    }
    expect(quotes).toBeGreaterThan(0);
  });

  it("المصادر المذكورة من البخاري ومسلم لها نسخة مؤرشفة", () => {
    for (const t of [...RASHIDUN_TOPICS, ...IMAMS_TOPICS, ...MOTHERS_TOPICS, ...SAHABA_TOPICS, ...DAWLATAYN_TOPICS, ...ULAMA_DAWLATAYN_TOPICS, ...ANDALUS_MAMALIK_TOPICS, ...TABIIIN_TOPICS, ...MUHADDITHIN_TOPICS, ...FUTUHAT_TOPICS, ...MUARRIKHUN_TOPICS, ...HUFFAZ_TOPICS, ...ASHARA_TOPICS, ...AZWAJ_TOPICS, ...ZUHHAD_TOPICS, ...LUGHA_TOPICS, ...AALAM_TOPICS, ...NUJABA_TOPICS, ...RUWAT_TOPICS, ...FUQAHA_TOPICS, ...SHUARAA_TOPICS, ...KUFA_TOPICS, ...QURRA_TOPICS, ...QUDAH_TOPICS, ...IBAD_TOPICS, ...MAKKAH_TOPICS, ...BASRA_TOPICS, ...SHAM_TOPICS, ...MISR_TOPICS, ...MADINA_TOPICS, ...SHUHADA_TOPICS, ...AALBAYT_TOPICS, ...NAHW_TOPICS, ...MALIKIYYA_TOPICS, ...HADITH2_TOPICS, ...TABIUN2_TOPICS, ...KUFA2_TOPICS, ...ANSAR_TOPICS, ...MIX_TOPICS, ...SAH3_TOPICS, ...SAH4_TOPICS, ...SAH5_TOPICS, ...SAH6_TOPICS, ...SAH7_TOPICS, ...SAH8_TOPICS, ...SAH9_TOPICS, ...SAH10_TOPICS, ...SAH11_TOPICS, ...SAH12_TOPICS, ...SAH13_TOPICS, ...SAH14_TOPICS, ...SAH15_TOPICS, ...SAH16_TOPICS, ...SAH17_TOPICS, ...SAH18_TOPICS, ...SAH19_TOPICS, ...SAH20_TOPICS, ...SAH21_TOPICS, ...SAH22_TOPICS, ...SAH23_TOPICS, ...SAH24_TOPICS]) {
      for (const s of t.lecture!.sources) {
        if (s.startsWith("صحيح البخاري") || s.startsWith("صحيح مسلم")) {
          expect(HADITH.items[s], `${t.id}: ${s}`).toBeDefined();
        }
      }
    }
  });
});
