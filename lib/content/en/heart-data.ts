// English edition of the heart-morals topics (lib/content/heart-data.ts), keyed by the Arabic topic id.
// Chapter, paragraph, source and evidence-item counts match the Arabic file.
// Sources for the English wording:
// - Qur'an: Marmaduke Pickthall (public domain), read from the Quran.com edition (translation id 19).
// - Hadith: Sunnah.com (Sahih al-Bukhari 7280 and 7257, Muhsin Khan translation), lightly adapted.
// - The lesson text is translated from the app's Arabic, which excerpts the Egyptian Dar al-Ifta article "Obedience" (26 Sep 2017).
import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  taah: {
    id: "taah",
    title: "Obedience to Allah",
    plainLesson: {
      text: "Obedience and submission to Allah, the Glorified, and following His commands are essential to a Muslim's character. What servanthood to Allah requires is to do what He made obligatory and to avoid what He forbade.\n\nA Muslim's obedience to Allah and his performance of the duties of worship is his path to freedom from servitude to anyone but Allah. Nothing among created things, desires, or even his own self rules over him, because he submits to none but Allah.\n\nAllah, the Exalted, made clear that obeying Him and obeying His Prophet (peace be upon him) is the way to true success, and He made obedience to the Messenger part of obedience to Allah.\n\nIn Sahih al-Bukhari, the Prophet (peace be upon him) said: “All my followers will enter Paradise except those who refuse.” They said, “O Messenger of Allah! Who will refuse?” He said, “Whoever obeys me will enter Paradise, and whoever disobeys me is the one who refuses.”\n\nIn Sahih al-Bukhari, the Prophet (peace be upon him) said: “No obedience for evil deeds, obedience is required only in what is good.” So obedience is only in what is good.\n\nGeneral guidance: obedience is a station that takes striving against the self and constancy. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him, always.",
    },
    lesson: {
      text: "Obedience and submission to Allah, the Glorified and Exalted, and following His commands are essential to a Muslim's character. The Muslim knows that he is a creature of Allah, and that servanthood to Allah requires doing what He made obligatory, avoiding what He forbade, and drawing near to Him through all kinds of worship and virtues.  A Muslim's obedience to Allah and his performance of the duties of worship is his path to freedom from servitude to anyone but Allah. Then true freedom is realized: nothing among created things, desires, or his own self rules over him, because he submits to none but Allah.  Allah, the Exalted, made clear that obeying Him and obeying His Prophet (peace and blessings be upon him) is the way to true success. He says: “He who obeyeth Allah and His messenger, and feareth Allah, and keepeth duty (unto Him): such indeed are the victorious.” [An-Nur: 52]",
      reference: "Egyptian Dar al-Ifta, article “Obedience”, 26 September 2017",
    },
    items: [
      { text: "He who obeyeth Allah and His messenger, and feareth Allah, and keepeth duty (unto Him): such indeed are the victorious.", reference: "Surat an-Nur, verse 52" },
      { text: "All my followers will enter Paradise except those who refuse. They said, O Allah's Messenger! Who will refuse? He said, Whoever obeys me will enter Paradise, and whoever disobeys me is the one who refuses.", reference: "Sahih al-Bukhari, hadith 7280", grade: "Sahih", gradeBy: "Sahih al-Bukhari" },
      { text: "No obedience for evil deeds, obedience is required only in what is good.", reference: "Sahih al-Bukhari, hadith 7257", grade: "Sahih", gradeBy: "Sahih al-Bukhari" },
    ],
    lecture: {
      intro: "A lesson on the character of obedience: what servanthood to Allah requires, the freedom it brings from submitting to anyone but Allah, and that obedience is in what is good.",
      chapters: [
        { title: "Obedience is what servanthood requires", paragraphs: [
          "Obedience and submission to Allah, the Glorified, and following His commands are essential to a Muslim's character. What servanthood to Allah requires is to do what He made obligatory and to avoid what He forbade.",
          "Allah says: “He who obeyeth Allah and His messenger, and feareth Allah, and keepeth duty (unto Him): such indeed are the victorious.” [An-Nur: 52] So the victorious are those who obey Allah and His Messenger, fear Allah and keep their duty to Him.",
        ] },
        { title: "Obedience frees us from serving anyone but Allah", paragraphs: [
          "A Muslim's obedience to Allah and his performance of the duties of worship is his path to freedom from servitude to anyone but Allah. Nothing among created things, desires, or even his own self rules over him, because he submits to none but Allah.",
          "In Sahih al-Bukhari the Prophet (peace be upon him) said: “Whoever obeys me will enter Paradise, and whoever disobeys me is the one who refuses.”",
        ] },
        { title: "Obedience is in what is good", paragraphs: [
          "Obedience among people is in what is good and right. Obedience is only in what is good, so no one obeys another in disobedience to Allah.",
          "In Sahih al-Bukhari, in the story of the expedition, the Prophet (peace be upon him) said: “No obedience for evil deeds, obedience is required only in what is good.”",
        ] },
      ],
      sources: [
        "Egyptian Dar al-Ifta, article “Obedience”, 26 September 2017",
        "Sahih al-Bukhari, hadith 7280",
        "Sahih al-Bukhari, hadith 7257",
        "Surat an-Nur, verse 52",
      ],
    },
  },
};
