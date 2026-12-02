// خريطة السيرة: أحداث كبرى بمحطاتها. نص كل محطة لا يُكتب هنا: يُقرأ من فصول دروس السيرة نفسها في التطبيق
// (seerah-madani-data.ts، من السيرة والبداية والنهاية لابن كثير)، فلا نص جديد بلا مصدر.
// الإحداثيات تقريبية للرسم فقط، وقد قُرئت من:
//   مكة 21.4225، 39.82333 و المدينة 24.47، 39.61 (ويكيبيديا الإنجليزية، صفحتا Mecca وMedina)
//   غار ثور 21.37682، 39.85004 (ويكيبيديا العربية، غار ثور)
//   قباء 24.43927، 39.61710 (GeoNames 8436720)
//   بدر 23°46′48″ شمالًا، 38°47′26″ شرقًا ≈ 23.78، 38.7906 (ويكيبيديا الإنجليزية، Badr, Saudi Arabia)
//   جبل أحد 24°30′37″ شمالًا، 39°36′50″ شرقًا ≈ 24.5103، 39.6139 (ويكيبيديا الإنجليزية، Mount Uhud)
// الخطوط بين المحطات مستقيمة للتوضيح، وليست مسار الطريق الفعلي.

export type SeerahMapStop = {
  id: string;
  name: string;
  nameEn: string;
  lat: number;
  lon: number;
  /** معرّف درس السيرة الذي تؤخذ منه الفصول. */
  topic: string;
  /** عناوين الفصول (حرفيًا كما في الدرس) التي تُعرض عند هذه المحطة. */
  chapters: string[];
};

export type SeerahMapEvent = {
  id: string;
  title: string;
  titleEn: string;
  date: string;
  dateEn: string;
  stops: SeerahMapStop[];
};

const MAKKAH = { lat: 21.4225, lon: 39.82333 };
const MADINAH = { lat: 24.47, lon: 39.61 };

export const SEERAH_MAP_EVENTS: SeerahMapEvent[] = [
  {
    id: "hijrah",
    title: "الهجرة",
    titleEn: "The Hijra",
    date: "السنة الأولى من الهجرة",
    dateEn: "Year 1 after the Hijra",
    stops: [
      { id: "makkah", name: "مكة", nameEn: "Makkah", ...MAKKAH, topic: "seerah-hijrah", chapters: ["الخروج من مكة"] },
      { id: "thawr", name: "غار ثور", nameEn: "Cave of Thawr", lat: 21.37682, lon: 39.85004, topic: "seerah-hijrah", chapters: ["في الغار", "سراقة وأم معبد"] },
      { id: "quba", name: "قباء", nameEn: "Quba", lat: 24.43927, lon: 39.6171, topic: "seerah-hijrah", chapters: ["قباء والدخول"] },
      { id: "madinah", name: "المدينة", nameEn: "Madinah", ...MADINAH, topic: "seerah-hijrah", chapters: ["بناء المسجد", "المؤاخاة والوثيقة"] },
    ],
  },
  {
    id: "badr",
    title: "بدر",
    titleEn: "Badr",
    date: "رمضان، السنة الثانية من الهجرة",
    dateEn: "Ramadan, year 2 after the Hijra",
    stops: [
      { id: "madinah", name: "المدينة", nameEn: "Madinah", ...MADINAH, topic: "seerah-badr", chapters: ["العير والخروج", "المشورة"] },
      { id: "badr", name: "بدر", nameEn: "Badr", lat: 23.78, lon: 38.7906, topic: "seerah-badr", chapters: ["الماء والمطر", "ليلة السابع عشر من رمضان", "الحصيلة"] },
    ],
  },
  {
    id: "uhud",
    title: "أحد",
    titleEn: "Uhud",
    date: "شوال، السنة الثالثة من الهجرة",
    dateEn: "Shawwal, year 3 after the Hijra",
    stops: [
      { id: "madinah", name: "المدينة", nameEn: "Madinah", ...MADINAH, topic: "seerah-uhud", chapters: ["المشورة والخروج"] },
      { id: "uhud", name: "جبل أحد", nameEn: "Mount Uhud", lat: 24.5103, lon: 39.6139, topic: "seerah-uhud", chapters: ["التعبئة وأمر الرماة", "يوم الامتحان", "الحصيلة"] },
    ],
  },
  {
    id: "khandaq",
    title: "الخندق",
    titleEn: "The Trench",
    date: "شوال، السنة الخامسة من الهجرة",
    dateEn: "Shawwal, year 5 after the Hijra",
    stops: [
      { id: "madinah", name: "المدينة", nameEn: "Madinah", ...MADINAH, topic: "seerah-khandaq", chapters: ["حفر الخندق", "شهر الحصار", "انجلاء الأحزاب"] },
    ],
  },
  {
    id: "fath",
    title: "فتح مكة",
    titleEn: "The Conquest of Makkah",
    date: "رمضان، السنة الثامنة من الهجرة",
    dateEn: "Ramadan, year 8 after the Hijra",
    stops: [
      { id: "madinah", name: "المدينة", nameEn: "Madinah", ...MADINAH, topic: "seerah-fath-makkah", chapters: ["الجهاز في سرية"] },
      { id: "makkah", name: "مكة", nameEn: "Makkah", ...MAKKAH, topic: "seerah-fath-makkah", chapters: ["دخول مكة", "يوم الفتح في المسجد الحرام"] },
    ],
  },
];
