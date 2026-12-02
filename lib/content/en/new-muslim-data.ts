import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

// English edition of «المسلم الجديد» (new-muslim-data.ts). Keyed by the Arabic topic id, same field names (localize(ITEMS, EN)).
//
// Sources for the English wording:
// - Qur'an meanings: Marmaduke Pickthall, "The Meaning of the Glorious Koran" (1930, public domain),
//   read from the Quran.com edition (translation id 19). Quoted verses are the parts the Arabic lesson quotes.
// - Hadith: English wording from Sunnah.com (Sahih al-Bukhari, Muhsin Khan translation; Sahih Muslim,
//   Abdul Hamid Siddiqui translation), lightly adapted for readability. Where a hadith was not re-read on
//   Sunnah.com, the English follows the app's Arabic text and the reference is kept as in the Arabic file.
// - Fatwa numbers are Dar al-Ifta al-Misriyyah's, kept as in the Arabic file.
export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  "shahada-meaning": {
    id: "shahada-meaning",
    title: "What the Two Testimonies Mean",
    icon: "star-crescent",
    plainLesson: { text: "The first lesson on the path: what does “There is no god but Allah, Muhammad is the Messenger of Allah” mean, the words you entered Islam with?" },
    lesson: { text: "The two testimonies are the gate of Islam and its foundation: worshipping Allah alone, and believing the Messenger, peace be upon him, and following him.", reference: "Tafsir Ibn Kathir on Surat adh-Dhariyat, verse 56; Sahih al-Bukhari 8 and 2856" },
    items: [],
    lecture: {
      intro: "Everything that follows on this path is built on two short statements: “I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.” Before you say them or start learning prayer, know what you are saying. These are not words said once and forgotten. They are a covenant and a meaning you live by.",
      chapters: [
        {
          title: "What does “There is no god but Allah” mean?",
          icon: "heart-outline",
          paragraphs: [
            "“There is no god but Allah” means that nothing is truly worthy of worship except Allah alone. Allah is the Creator, the Provider and the One who runs all affairs. He alone is God, with no partner and no equal, so all worship belongs to Him alone: supplication, prayer, fear, hope and trust.",
            "This is the purpose for which Allah created creation. He said: “I created the jinn and humankind only that they might worship Me.” [Adh-Dhariyat: 56]. Worship is the reason for creation. Not because Allah needs us, but because it is His right over His servants and the source of their wellbeing and happiness.",
            "Allah, glory be to Him, is the One and Only, with no like or equal, perfect in His names and attributes, the One to whom all creatures turn in their needs. He did not beget, was not begotten, and there is none comparable to Him. Whoever knows this loves Allah, honours Him and turns to Him.",
            "The lesson: “There is no god but Allah” is not a passing phrase. Its meaning is that you remove worship from everything besides Allah and direct it to Him alone. This is tawhid, the foundation on which the call of all the messengers stood.",
          ],
        },
        {
          title: "What does “Muhammad is the Messenger of Allah” mean?",
          icon: "account-heart-outline",
          paragraphs: [
            "“Muhammad is the Messenger of Allah” means you believe that Muhammad, peace be upon him, is Allah's servant and Messenger, sent with guidance and the religion of truth. So you accept what he reported, answer what he commanded, avoid what he forbade, and worship Allah only in the way he taught.",
            "The hadith of Gabriel, peace be upon him, gathers the foundations of the whole religion. He asked the Prophet, peace be upon him, about Islam, faith and excellence (ihsan). Part of the Prophet's answer about ihsan was: “It is to worship Allah as if you see Him, and if you do not see Him, then truly He sees you.” This is the highest level of servanthood: to feel that Allah watches you in private and in public.",
            "By following the Messenger of Allah, peace be upon him, the first testimony is fulfilled. Allah commanded us to obey His Messenger and made him our example. Allah's right over His servants is that they worship Him and associate nothing with Him, and that is only achieved in the way His Messenger brought.",
            "The lesson: whoever says “Muhammad is the Messenger of Allah” has committed to taking his religion from the Prophet, peace be upon him: to believe him in what he reported, obey him in what he commanded, and stop where he made things clear, without inventing anything in religion from himself.",
          ],
        },
        {
          title: "Why is this phrase the beginning of everything?",
          icon: "key-variant",
          paragraphs: [
            "Because it is the base on which the whole religion is built. The Messenger of Allah, peace be upon him, said: “Islam is built upon five: the testimony that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying the zakat, the pilgrimage, and fasting Ramadan.” The testimony is the first pillar, and the other pillars grow out of it.",
            "By it a person enters Islam and gains the sanctity and brotherhood of the Muslims. It is the first thing people are invited to. The Prophet, peace be upon him, used to tell his callers to start with it, before prayer and zakat.",
            "In the story of Thumamah ibn Uthal, may Allah be pleased with him, after he accepted Islam he went off, bathed, entered the mosque and said: “I testify that there is none worthy of worship except Allah, and that Muhammad is His Messenger.” His whole state turned around. The face of the Prophet, peace be upon him, had been the most hated of faces to him, and it became the dearest.",
            "The lesson: open your first day with these two statements, heart and tongue together, repeating them while understanding what they mean. They are the key to the whole religion. Every later lesson on this path is an explanation of them or an action that follows from them.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 8, 2856 and 4372",
        "Sahih Muslim 8",
        "Tafsir Ibn Kathir on Adh-Dhariyat 56, Al-Baqarah 163 and Al-Ikhlas 1",
        "Qur'an meanings: Pickthall, 51:56 and 2:163",
      ],
    },
  },
  "shahada-say": {
    id: "shahada-say",
    title: "How to Say the Testimony and Enter Islam",
    icon: "door-open",
    plainLesson: { text: "The first practical step: how to say the testimony, what follows right after, and whether a public announcement or a name change is required." },
    lesson: { text: "You enter Islam by saying the two testimonies in any language you speak well, with the heart believing. No official announcement and no change of name is required. Then you begin learning step by step.", reference: "Dar al-Ifta al-Misriyyah, fatwas no. 11549 and 12418; Sahih Muslim 121" },
    items: [],
    lecture: {
      intro: "You have reached the moment you want to enter Islam, or you entered recently and want to be sure you started correctly. This lesson answers practically: what do you say, in what language, and do you need a paper, witnesses or a new name?",
      chapters: [
        {
          title: "What exactly do you say?",
          icon: "message-text-outline",
          paragraphs: [
            "You say: “I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.” Entering Islam happens by saying the two testimonies, with the heart free of every religion other than Islam and believing that Islam is belief, law and practice.",
            "It is not required to say it in Arabic. Say the meaning of the testimonies in any language you speak well, and learn the Arabic wording gradually, since it is the wording of the call to prayer and of the prayer.",
            "If you come from another religion, part of completing your testimony is knowing that Jesus, peace be upon him, is Allah's servant and Messenger, that Muhammad, peace be upon him, is the last of the messengers, and that Islam is the religion Allah has chosen.",
            "The lesson: say the two testimonies now with tongue and heart: “I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.” With this statement and a believing heart you become Muslim, and everything before it is past.",
          ],
        },
        {
          title: "What happens the moment you say it?",
          icon: "water-outline",
          paragraphs: [
            "You become Muslim as soon as you sincerely say the two testimonies. The Prophet, peace be upon him, used to accept Islam from people and teach them matters of faith, the lawful and the forbidden afterwards. So do not wait to learn everything first. Enter, then learn.",
            "The sunnah for someone who enters Islam is to bathe. When Thumamah ibn Uthal, may Allah be pleased with him, accepted Islam he went and bathed, then entered the mosque and said the testimony. If you can bathe after saying it, that is the Prophetic way.",
            "And good news: when a man came to pledge allegiance to the Prophet, peace be upon him, and wanted to make it a condition that he be forgiven, the Prophet said to him: “Do you not know that Islam wipes out what came before it?” Whoever enters Islam starts a clean page: what has passed of his sins, Allah erased by his entering.",
            "The lesson: do not delay and do not make it hard. Say the testimonies, bathe if it is easy, and know that all that has passed is under your feet. Then move on to the next lesson to learn your first wudu and first prayer.",
          ],
        },
        {
          title: "Is an official announcement or a new name required?",
          icon: "file-document-outline",
          paragraphs: [
            "The validity of your Islam does not depend on announcing it publicly or getting an official certificate. Announcing it publicly is not a condition of Islam. The believer from the household of Pharaoh hid his faith for a time, and the Negus was Muslim without his people knowing of his Islam. If your circumstances call for keeping it private, your Islam is valid.",
            "Official registration with recognised bodies is useful for practical matters such as marriage, inheritance and paperwork, so it is recommended when it is easy and causes no hardship. But it is not a condition of being Muslim between you and Allah.",
            "Likewise, changing your name is not required to enter Islam. Your name stays as it is unless it contains polytheism or a forbidden meaning. Taking a name used by Muslims is preferable, not obligatory.",
            "The lesson: your Islam is between you and your Lord. Neither paperwork nor a name stops it, and you can handle official steps at your own pace as suits your interest. For delicate personal questions, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Dar al-Ifta al-Misriyyah, fatwas no. 11549, 12418 and 16623",
        "Sahih al-Bukhari 4372",
        "Sahih Muslim 121",
      ],
    },
  },
  "wudu-first": {
    id: "wudu-first",
    title: "Your First Wudu, Step by Step",
    icon: "water-outline",
    plainLesson: { text: "Learn wudu practically: why we make it, its steps in order from the Prophet's wudu, and how to do it well." },
    lesson: { text: "Wudu is a condition for a valid prayer: intention, washing the face and the hands to the elbows, wiping the head, and washing the feet to the ankles, done thoroughly and calmly.", reference: "Sahih al-Bukhari 159 and 135; Sahih Muslim 223" },
    items: [],
    lecture: {
      intro: "The first practical skill you need after the testimony is wudu, since there is no prayer without purification. This lesson takes you by the hand, step by step, as the Prophet, peace be upon him, showed his companions how to make wudu, so you stand for your first prayer at ease.",
      chapters: [
        {
          title: "Why do we make wudu at all?",
          icon: "cup-water",
          paragraphs: [
            "Because purification is the key to prayer and a condition for it. The Messenger of Allah, peace be upon him, said: “The prayer of a person who has broken his wudu is not accepted until he makes wudu.” So if you want to pray and your wudu is broken, meaning something has come out of you that breaks wudu, such as urine or wind, then wudu comes first.",
            "Cleanliness in Islam is half of faith. He, peace be upon him, said: “Cleanliness is half of faith.” It is not an empty motion. It is an act of worship that raises its doer and wipes away sins.",
            "Part of its merit: whoever makes wudu and does it thoroughly, then says “I bear witness that there is no god but Allah and that Muhammad is His servant and Messenger,” the eight gates of Paradise are opened for him, to enter by whichever he wishes.",
            "The lesson: treat wudu as an act of worship you love, not a procedure before prayer. It is half of faith and the key to your prayer, and its reward stays with you even after you finish.",
          ],
        },
        {
          title: "The steps of wudu as the Prophet, peace be upon him, made it",
          icon: "water-sync",
          paragraphs: [
            "Make the intention in your heart and say Bismillah. Begin by washing both hands three times, then rinse the mouth and sniff water into the nose, then wash your face three times, then wash your arms up to the elbows three times, starting with the right, then wipe your head with wet hands, then wash your feet up to the ankles three times, starting with the right. This is how Uthman, may Allah be pleased with him, described the Prophet's wudu: he washed his face three times and his arms to the elbows three times, wiped his head, then washed his feet three times to the ankles.",
            "This is the order Allah mentions in His Book: “wash your faces, and your hands up to the elbows, and lightly rub your heads and (wash) your feet up to the ankles.” [Al-Ma'idah: 6]. The obligatory parts are: the face, the arms to the elbows, wiping the head, and the feet to the ankles.",
            "Three times is the best, following the way of his wudu, peace be upon him. Whoever does each once has done enough, by Allah's leave. Three is what his example taught us.",
            "The lesson: memorise the sequence: hands, mouth and nose, face, arms to the elbows, wipe the head, feet to the ankles. Repeat it with a little water until it sticks. It is the first part of your road to prayer.",
          ],
        },
        {
          title: "How do you perfect your wudu and keep it up?",
          icon: "check-decagram-outline",
          paragraphs: [
            "Complete it and do it thoroughly. The Prophet, peace be upon him, once saw people making wudu and leaving the area around the heels dry, and called out: “Save your heels from the Fire.” So make sure the water reaches every place: between the fingers, the elbows and the ankles.",
            "Do not waste water, and do not get obsessive about repeating without reason. It is enough to wash each part once, carefully. If you doubt whether you washed a part, the default is that you did not, so wash it. If you doubt after finishing whether something broke your wudu, the default is that it still stands, until you are certain it broke.",
            "Whoever makes wudu like the wudu of the Prophet, peace be upon him, then prays two rak'ahs without letting his mind wander in them, will have his past sins forgiven. So if you can, pray two light rak'ahs after each wudu.",
            "The lesson: thoroughness, not waste, and certainty, not obsession. A calm, complete wudu with a moderate amount of water is better than anxious repeats. If a particular question is unclear to you, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 159, 135 and 60",
        "Sahih Muslim 223 and 234",
        "Qur'an: Al-Ma'idah 6 (Pickthall)",
      ],
    },
  },
  "salah-first": {
    id: "salah-first",
    title: "Your First Practical Prayer",
    icon: "mosque-outline",
    plainLesson: { text: "You pray the first prayer of your life: how to learn it, its pillars with calm, and how many prayers a day and when." },
    lesson: { text: "The prayer is five times a day and night: standing, bowing and prostration, reciting al-Fatihah, with calm in each pillar. You learn it practically, step by step.", reference: "Sahih al-Bukhari 631, 757 and 756" },
    items: [],
    lecture: {
      intro: "After wudu comes the greatest practical act of worship in Islam: the prayer. Do not wait to be perfect before you begin. Start with what you can and correct yourself every day. This lesson teaches how the Prophet, peace be upon him, prayed and how he taught someone who made mistakes in his prayer.",
      chapters: [
        {
          title: "Learn it as the Prophet, peace be upon him, taught it",
          icon: "account-supervisor-outline",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “Pray as you have seen me praying.” Prayer is learned practically: by watching someone who does it well, imitating him, and correcting mistakes gently. This is how his companions taught one another.",
            "When a man entered the mosque, prayed in a hurry, then greeted the Prophet, peace be upon him, the Prophet said to him: “Go back and pray, for you have not prayed,” three times, until the man said: “By Him who sent you with the truth, I cannot do better than this, so teach me.” So he taught him a complete prayer with no blame and no scolding.",
            "So do not be embarrassed to start with an incomplete prayer. Take the description of the prayer from this lesson and from people around you who know it, repeat it and learn. The Prophet, peace be upon him, did not give up on the one who prayed badly. He had him repeat it and taught him.",
            "The lesson: your first prayer will not be perfect, and that is expected. What matters is that you start today and fix one thing each day. The first teacher is what the Prophet, peace be upon him, did, then the people of knowledge around you.",
          ],
        },
        {
          title: "A complete prayer, step by step",
          icon: "human-handsup",
          paragraphs: [
            "The Prophet, peace be upon him, taught: “When you stand for prayer, say the takbir,” meaning say “Allahu akbar,” raising your hands, facing the qiblah, then recite what you can of the Qur'an, beginning with al-Fatihah.",
            "“Then bow until you are at ease in bowing”: bend your back, put your hands on your knees, and be still in the bow for a moment, saying “Subhana rabbiyal-azim” (Glory to my Lord, the Most Great). “Then rise until you stand straight”: stand upright and say “Sami'a Allahu liman hamidah, Rabbana wa lakal-hamd.”",
            "“Then prostrate until you are at ease in prostration”: prostrate on your forehead and nose, hands, knees and the tips of your feet, be still, and say “Subhana rabbiyal-a'la” (Glory to my Lord, the Most High). “Then rise until you sit at ease,” then make a second prostration, and do the same throughout your prayer.",
            "The lesson: the backbone of prayer is two things. The takbir comes first, and calm in every pillar: bow until you are at ease in bowing, prostrate until you are at ease in prostration. Whoever rushes his pillars has to go back and learn, as the Prophet, peace be upon him, had that man repeat.",
          ],
        },
        {
          title: "How many times a day do you pray, and when?",
          icon: "clock-time-four-outline",
          paragraphs: [
            "The obligatory prayers are five in the day and night: Fajr, Dhuhr, Asr, Maghrib and Isha. Each prayer has a set time, so keep to their times as best you can. Allah says: “Be guardians of your prayers, and of the midmost prayer, and stand up with devotion to Allah.” [Al-Baqarah: 238].",
            "Allah brought their times together in His words: “Establish worship at the going down of the sun until the dark of night, and (the recital of) the Qur'an at dawn. Lo! (the recital of) the Qur'an at dawn is ever witnessed.” [Al-Isra: 78]. That is from the sun's decline until the darkness of night, and the dawn recital.",
            "And do not forget that your prayer is not valid without al-Fatihah. He, peace be upon him, said: “Whoever does not recite al-Fatihah in his prayer, his prayer is invalid.” So make the first thing you memorise from the Qur'an Surat al-Fatihah, since it is a pillar of every rak'ah.",
            "The lesson: five prayers at their times, al-Fatihah in every rak'ah, calm in every pillar. Begin with this amount, finish memorising al-Fatihah today, and you will find in the prayer section of the app what helps with the order and the times.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 631, 757 and 756",
        "Qur'an: Al-Isra 78 and Al-Baqarah 238 (Pickthall)",
      ],
    },
  },
  "pillars-five": {
    id: "pillars-five",
    title: "The Five Pillars, Simply",
    icon: "pillar",
    plainLesson: { text: "A map of the whole religion in five pillars: the two testimonies, prayer, zakat, fasting and hajj; and what stands above them, faith and excellence." },
    lesson: { text: "Islam is built upon five: the two testimonies, establishing prayer, paying zakat, hajj and fasting Ramadan. Above them are two levels: faith in six things, and ihsan.", reference: "Sahih al-Bukhari 8; Sahih Muslim 8 and 16" },
    items: [],
    lecture: {
      intro: "Now that you know what the testimony means and have learned wudu and prayer, let us look at the whole religion from above: five pillars that carry it, six foundations of faith, and a higher level called ihsan. This map will organise your understanding of everything you learn later.",
      chapters: [
        {
          title: "The five pillars",
          icon: "star-four-points-outline",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “Islam is built upon five: the testimony that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying the zakat, the pilgrimage, and fasting Ramadan.” These are the pillars of the house you have entered.",
            "You have already begun with the first two: you said the two testimonies and learned wudu and prayer. The testimony is the covenant of the heart and tongue, and prayer is your link to your Lord five times every day.",
            "Zakat is a set financial due paid by one whose wealth reaches the nisab and has been held for a lunar year. Fasting is worshipping Allah in Ramadan by abstaining from what breaks the fast from dawn to sunset. Hajj is going to the House of Allah once in a lifetime for whoever is able to make the journey.",
            "The lesson: you are not asked today to master all five. Master the testimony and prayer now, learn zakat when your wealth reaches its nisab, fasting at your first Ramadan, and hajj when you are able. The religion is ease, arranged by ability.",
          ],
        },
        {
          title: "The six pillars of faith",
          icon: "book-heart-outline",
          paragraphs: [
            "Gabriel, peace be upon him, asked the Prophet, peace be upon him, about faith, and he said: “That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the divine decree, its good and its bad.” These six are what your heart affirms.",
            "You believe in Allah: His existence, His lordship, His divinity, His names and attributes. In His angels: beings created from light who carry out His command, among them Gabriel, the trustee of revelation. In His books: the greatest is the Noble Qur'an, the revealed word of Allah. In His messengers: the last of them is Muhammad, peace be upon him.",
            "And in the Last Day: the resurrection, the reckoning, Paradise and Hell. And in the decree: that what befell you was never going to miss you, and what missed you was never going to befall you, its good and its bad by Allah's knowledge and decree. So you are content in ease and patient in hardship.",
            "The lesson: faith is six pillars you memorise and reflect on. The more you know of Allah from His Book and the sunnah of His Messenger, the more firm and sweet your faith becomes.",
          ],
        },
        {
          title: "Ihsan: the highest level",
          icon: "star-circle-outline",
          paragraphs: [
            "Above Islam and faith is the level of ihsan. The Prophet, peace be upon him, said in his answer to Gabriel: “It is to worship Allah as if you see Him, and if you do not see Him, then truly He sees you.”",
            "It means worshipping Allah with awareness and certainty. If your awareness grows so strong that it is as if you witness your Lord, that is the peak. If you do not reach it, know that He sees you wherever you are, so you do your worship well and are ashamed to disobey.",
            "Faith also has many branches. He, peace be upon him, said: “Faith consists of more than sixty branches, and modesty is a branch of faith.” Every good you do in word, deed and character is a branch of it, and your faith grows by it and shrinks by leaving it.",
            "The lesson: feel in your prayer and worship that Allah sees you. This is ihsan, which turns worship from motions into life. And know that your faith grows with obedience and shrinks with disobedience, so train yourself in a little good that lasts.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 8 and 9",
        "Sahih Muslim 8 and 16",
      ],
    },
  },
  "learn-order": {
    id: "learn-order",
    title: "What to Learn First, and What Comes Gradually",
    icon: "stairs-up",
    plainLesson: { text: "A smart order for learning in the first months: what cannot be delayed, what comes in time, and how not to drown in details." },
    lesson: { text: "Start with the practical: al-Fatihah, wudu and prayer. Then tawhid and the foundations of faith, then the rest gradually. A little that lasts is better than a lot that stops.", reference: "Sahih al-Bukhari 71 and 6464; Sahih Muslim 19" },
    items: [],
    lecture: {
      intro: "What confuses a new Muslim most: where do I begin with this ocean of knowledge? The good news is that the Prophet, peace be upon him, taught people gradually, and your Lord commanded you with ease. This lesson draws a realistic plan.",
      chapters: [
        {
          title: "The Prophetic way of gradual learning",
          icon: "chart-line",
          paragraphs: [
            "When the Prophet, peace be upon him, sent Mu'adh, may Allah be pleased with him, to Yemen, he told him to begin with tawhid; then, if they obeyed, to teach them the prayer; then, if they obeyed, the zakat. He said to him: “Invite them to the testimony that there is no god but Allah and that I am the Messenger of Allah. If they obey you in that, then tell them that Allah has made five prayers obligatory for them every day and night.”",
            "This is how the Prophet, peace be upon him, treated those who entered Islam: he accepted Islam from them, then taught them matters of faith, the lawful and the forbidden afterwards. So gradual learning is not laziness. It is the sunnah itself.",
            "Begin with what makes your daily worship valid: Surat al-Fatihah, wudu, how to pray, then the short surahs, then the foundations of belief, then the rulings of purification and fasting, and so on at an easy pace.",
            "The lesson: do not load yourself beyond your ability. Arrange your learning as the Prophet, peace be upon him, arranged it: tawhid, then prayer, then the remaining rulings. One step you make firm is better than ten you read and forget.",
          ],
        },
        {
          title: "The honour and merit of seeking knowledge",
          icon: "school-outline",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “If Allah wants good for a person, He makes him understand the religion.” So your understanding of your religion is a sign of good Allah wants for you. Seek it and ask for it often in supplication.",
            "The supplication of the Prophet, peace be upon him, was as his Lord taught him: “and say: My Lord! Increase me in knowledge.” [Ta-Ha: 114]. Knowledge is sought through supplication before books, and through action before talk.",
            "You are not required to become a scholar in a year. You are required to learn what makes your worship and dealings valid, ask about what is unclear, and build on certainty.",
            "The lesson: set a fixed time each week for seeking knowledge, even half an hour, and begin it with “My Lord, increase me in knowledge.” Understanding of the religion is a goodness Allah gives to whoever strives for it.",
          ],
        },
        {
          title: "A little that lasts, and a first-week plan",
          icon: "calendar-check-outline",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “Do good deeds properly, sincerely and moderately, and know that none of you will enter Paradise by his deeds, and that the most beloved deed to Allah is the most regular and constant even if it is little.” The measure is consistency, not quantity.",
            "He, peace be upon him, also said: “Religion is easy, and no one makes the religion hard on himself except that it overcomes him.” Whoever burdens himself beyond his ability is overcome by it and stops. So take the amount of deeds you can keep up.",
            "A suggested plan for the first week: Days 1 and 2: memorise al-Fatihah and its meaning. Days 3 and 4: perfect wudu and the way of prayer. Day 5: short surahs: al-Ikhlas, al-Falaq and an-Nas. Days 6 and 7: review, pray at an easy pace, and ask about whatever is unclear.",
            "The lesson: write yourself a small plan you can do and keep. Two rak'ahs every day are better than a whole night and then stopping, and one verse memorised each day is better than a juz' in a week and then boredom.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 71, 6464 and 39",
        "Sahih Muslim 19",
        "Dar al-Ifta al-Misriyyah, fatwa no. 16623",
        "Qur'an: Ta-Ha 114 (Pickthall)",
      ],
    },
  },
  "tahara-basics": {
    id: "tahara-basics",
    title: "Basic Purification: Ghusl, Tayammum and Menstruation",
    icon: "hand-wash-outline",
    plainLesson: { text: "After mastering wudu: when full ghusl is required, how to make tayammum when there is no water, and what a new Muslim woman needs to know about menstruation." },
    lesson: { text: "Ghusl is required after janabah and after menstruation: washing the whole body with water, along with wudu. Tayammum with clean earth is for when water is unavailable. Menstruation is something Allah ordained for the daughters of Adam and has its rulings.", reference: "Sahih al-Bukhari 248, 347 and 294" },
    items: [],
    lecture: {
      intro: "You learned wudu. This is its bigger sister: the major purification. When do you bathe fully? What if you cannot find water? And what are the rulings on menstruation for a woman who entered Islam? Three questions every new Muslim needs.",
      chapters: [
        {
          title: "Ghusl after janabah",
          icon: "shower-head",
          paragraphs: [
            "Janabah is a state that arises from intercourse or the emission of semen. Whoever is in janabah bathes before prayer. Wudu alone is not enough until the whole body is covered with water.",
            "The description of ghusl as the Prophet, peace be upon him, did it: when he bathed after janabah he began by washing his hands, then made wudu as for prayer, then put his fingers in the water and ran them through the roots of his hair, then poured three handfuls over his head, then poured water over all his skin.",
            "The aim is to cover the whole body with water with the intention. The wudu beforehand and running the water through the hair are recommended sunnahs. Whoever just makes sure water covers the whole body has done enough, by Allah's leave.",
            "The lesson: whenever you are in janabah, bathe fully before praying: intention, then water covering the body from head to foot. The Prophet's way is the most complete one to follow.",
          ],
        },
        {
          title: "No water? Tayammum",
          icon: "terrain",
          paragraphs: [
            "If you do not find water, or cannot use it because of illness or fear of harm, Allah has given you a clean substitute: tayammum. Allah says: “and ye find not water, then go to clean, high ground and rub your faces and your hands with some of it.” [Al-Ma'idah: 6].",
            "Its description was taught by the Prophet, peace be upon him, to Ammar, may Allah be pleased with him, when he was in janabah and found no water and rolled in the dust as an animal rolls. He said to him: “It would have been enough for you to do like this.” He struck the ground once with his palms, blew off the dust, then wiped the backs of his hands and his face.",
            "So tayammum is: one strike on clean earth, meaning pure earth or the like, then wiping the face and hands. It takes the place of wudu and ghusl until water is found or the excuse ends.",
            "The lesson: Islam does not cancel your prayer because there is no water. The whole earth is made pure for you when needed, so make tayammum and pray, and when you find water the ruling of water returns.",
          ],
        },
        {
          title: "What a new Muslim woman needs to know",
          icon: "account-child-outline",
          paragraphs: [
            "Menstruation is a natural thing Allah has written for the daughters of Adam. It is not a deficiency or a fault. When Aisha, may Allah be pleased with her, got her period on the hajj journey and cried, the Prophet, peace be upon him, said to her: “This is something Allah has ordained for the daughters of Adam.”",
            "During her period a woman leaves the prayer and the fast. She does not make up the prayers after becoming pure, but she makes up the days of Ramadan she missed. She bathes when the period ends and returns to her worship.",
            "There is no place for shyness in asking about the rulings of purity. Umm Sulaym, may Allah be pleased with her, asked the Prophet, peace be upon him: “Allah is not shy of the truth. Must a woman bathe if she has a wet dream?” and he answered her without blame.",
            "The lesson: the details of menstruation, post-natal bleeding and irregular bleeding are asked about, not guessed. General guidance: each special case has its detail, so ask a female or male scholar or Dar al-Ifta al-Misriyyah about your own case.",
          ],
        },
      ],
      sources: [
        "Sahih al-Bukhari 248, 347 and 294",
        "Sahih Muslim 313",
        "Qur'an: Al-Ma'idah 6 (Pickthall)",
      ],
    },
  },
  "fast-first": {
    id: "fast-first",
    title: "Your First Fast and First Ramadan",
    icon: "weather-night",
    plainLesson: { text: "Your first Ramadan: why we fast, what the fasting person does from dawn to sunset, and how to prepare for your first month." },
    lesson: { text: "Fasting is abstaining from what breaks the fast from dawn to sunset in Ramadan, a month of mercy and forgiveness. Whoever fasts it out of faith and hoping for reward has his past sins forgiven.", reference: "Sahih al-Bukhari 38 and 1904; Sahih Muslim 1079" },
    items: [],
    lecture: {
      intro: "If you entered Islam and Ramadan is near, or you are getting ready for the first fast of your life, this is your lesson. Fasting is not just hunger and thirst. It is a month in which the gates of Paradise are opened and sins are forgiven.",
      chapters: [
        {
          title: "Why do we fast?",
          icon: "moon-waning-crescent",
          paragraphs: [
            "Allah says: “O ye who believe! Fasting is prescribed for you, even as it was prescribed for those before you, that ye may ward off (evil).” [Al-Baqarah: 183]. The aim of fasting is God-consciousness: that your heart gets used to awareness of Allah and struggling against the self.",
            "Ramadan is the month in which the Qur'an was revealed, “a guidance for mankind, and clear proofs of the guidance, and the Criterion (of right and wrong).” [Al-Baqarah: 185]. It is the season of the Qur'an, night prayer and charity, and it holds the Night of Power, better than a thousand months.",
            "The merit of fasting it is great. The Messenger of Allah, peace be upon him, said: “Whoever fasts Ramadan out of faith and hoping for reward, his past sins will be forgiven.”",
            "The lesson: enter your first Ramadan with the intention of faith and seeking reward: you want Allah's face and forgiveness, not just imitation or habit. The reward turns on the intention.",
          ],
        },
        {
          title: "What is the day of a fasting person like?",
          icon: "food-off-outline",
          paragraphs: [
            "The fasting person abstains from food, drink and other things that break the fast from the break of dawn until sunset. It is recommended to eat suhur shortly before dawn and to hasten to break the fast at sunset.",
            "Fasting is not only holding back the stomach. The Messenger of Allah, peace be upon him, said: “If one of you is fasting, he should avoid sexual relations and quarrelling, and if somebody fights or quarrels with him, he should say: I am fasting.” The tongue and limbs fast along with the stomach.",
            "He told us that the fasting person has two joys: when he breaks his fast he is glad at his breaking it, and when he meets his Lord he is glad at his fast. So make your iftar thankfulness and end your day with seeking forgiveness.",
            "The lesson: your day in Ramadan: suhur, then fasting from what breaks it and from backbiting and quarrels, then breaking the fast with dates or water, then tarawih prayer if you can. In that way your whole fast is for Allah.",
          ],
        },
        {
          title: "Your first Ramadan: prepare for it",
          icon: "calendar-star",
          paragraphs: [
            "When Ramadan comes, the gates of Paradise are opened, the gates of Hell are closed and the devils are chained. It is a season in which obedience is easy and disobedience is heavy. Welcome it with repentance and sincere resolve.",
            "If Ramadan reaches you while you are new to Islam, fast what you can and do not exhaust yourself with extra acts. What matters most: a valid obligatory fast, your prayers on time and guarding your tongue. Whoever cannot fast because of illness, travel or severe weakness should consult the people of knowledge about the ruling and making it up.",
            "Set yourself a daily portion of the Qur'an, even a page, since it is the month of the Qur'an, and repeat in it the supplication: “O Allah, You are Pardoning and love to pardon, so pardon me.”",
            "The lesson: the first Ramadan is a time to lay foundations, not a race. Keep the obligation, get close to the congregation in a nearby mosque if you can, and if a ruling about your own situation is unclear, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Baqarah 183-185 (Pickthall)",
        "Sahih al-Bukhari 38, 1899 and 1904",
        "Sahih Muslim 1079",
      ],
    },
  },
  "family-nonmuslim": {
    id: "family-nonmuslim",
    title: "Dealing With Non-Muslim Family",
    icon: "home-heart",
    plainLesson: { text: "You became Muslim and your family is of another religion: how to honour them without associating partners with Allah, be kind without compromising your religion, and invite them with wisdom." },
    lesson: { text: "Kindness to parents and keeping family ties remain even if they are not Muslim. There is no obedience in disobeying Allah, yet you keep company with them in kindness, and you invite without compulsion.", reference: "Sahih Muslim 1003 and 1840; Dar al-Ifta al-Misriyyah, fatwa no. 16439" },
    items: [],
    lecture: {
      intro: "One of the hardest things a new Muslim faces: a home and family of a different religion. The Qur'an did not leave you confused. It joined your firmness in tawhid and your kindness to your family in a single verse.",
      chapters: [
        {
          title: "Kindness stays; difference of religion does not cancel it",
          icon: "account-heart-outline",
          paragraphs: [
            "Allah says: “We have enjoined on man kindness to parents; but if they strive to make thee join with Me that of which thou hast no knowledge, then obey them not. Unto Me is your return.” [Al-Ankabut: 8]. The command to be good to parents stays even when they differ from you in religion.",
            "Allah commanded kindness to parents because they are the cause of your being: the father by spending and the mother by tenderness. This right does not fall away because they are not Muslim.",
            "The sharia does not forbid keeping ties with a non-Muslim relative. It urges it. The mother of Asma bint Abi Bakr, may Allah be pleased with them both, came to her while she was not Muslim, and Asma asked the Prophet, peace be upon him: “Shall I keep ties with my mother?” He said: “Yes, keep ties with your mother.”",
            "The lesson: never think of cutting off or mistreating your family because of your Islam. Your kindness to them and keeping ties are part of the completeness of your faith, and your kindness may be the most powerful invitation to reach them.",
          ],
        },
        {
          title: "The limit of obedience: no obedience in disobeying Allah",
          icon: "shield-outline",
          paragraphs: [
            "If your parents press you to associate others with Allah or to leave your religion, then only in that do you not follow them. Allah says: “But if they strive with thee to make thee ascribe unto Me as partner that of which thou hast no knowledge, then obey them not. Consort with them in the world kindly.” [Luqman: 15].",
            "The verse joins two matters: not obeying in polytheism, and staying in their company with kindness. You refuse the disobedience with firmness, and keep good company without harshness.",
            "The general rule: “There is no obedience in disobedience to Allah. Obedience is only in what is good.” So what is plainly disobedience to Allah in their commands is not obeyed, and in permissible worldly matters you remain a dutiful child.",
            "The lesson: draw a line in your home between two things. Religion you do not bargain over, and worldly matters you are gracious in. So you are firm in your belief and gentle in your dealings.",
          ],
        },
        {
          title: "Inviting them with wisdom, without compulsion",
          icon: "hand-heart-outline",
          paragraphs: [
            "Allah says: “There is no compulsion in religion. The right direction is henceforth distinct from error.” [Al-Baqarah: 256]. Guidance is in Allah's hand. Your task is not to force anyone into Islam, but to convey with gentleness and do good.",
            "Among the stories a new Muslim can take as an example is that of Sa'd ibn Abi Waqqas, may Allah be pleased with him, with his mother when she refused food to turn him back from his religion. He held firm in his faith and stayed dutiful to her, and the command to be kind to parents while not obeying them in polytheism was revealed concerning that.",
            "Practically: be good to your parents in the permissible things they like, be patient with their positions, and your private prayer for their guidance is stronger than many debates. Do not boycott occasions and gatherings where there is nothing sinful.",
            "The lesson: your tools with your family are three: visible kindness, calm firmness and constant supplication. When the disagreement grows or you run out of ways, ask a scholar or Dar al-Ifta al-Misriyyah about your situation in detail.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Ankabut 8, Luqman 15 and Al-Baqarah 256 (Pickthall)",
        "Sahih Muslim 1003 and 1840",
        "Sahih al-Bukhari 5978",
        "Tafsir Ibn Kathir on Al-Ankabut 8",
        "Dar al-Ifta al-Misriyyah, fatwa no. 16439",
      ],
    },
  },
  "learn-with-whom": {
    id: "learn-with-whom",
    title: "How to Learn, and With Whom?",
    icon: "account-group-outline",
    plainLesson: { text: "Choosing your teacher and your company at the start of the road: the signs of a trustworthy teacher, the value of good company, and the right tools for learning." },
    lesson: { text: "Learn from known, moderate scholars, keep company with the righteous, rely on the Qur'an and the authentic sunnah, and ask specialists about what is unclear.", reference: "Sahih Muslim 55 and 2766; Dar al-Ifta al-Misriyyah, fatwa no. 16692" },
    items: [],
    lecture: {
      intro: "In an age when voices compete online, the most dangerous decision at your start is: from whom do I take my religion? This lesson gives you simple standards to tell the difference, and shows why companionship matters.",
      chapters: [
        {
          title: "Religion is sincere advice",
          icon: "handshake-outline",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “Religion is sincere advice.” They asked: “For whom?” He said: “For Allah, His Book, His Messenger, and for the leaders of the Muslims and their common people.” The basis of learning and teaching in Islam is pure sincere advice, not gloating or boasting.",
            "Among the signs of someone you take from: he advises you rather than enslaving you, guides you to good and makes it easy for you, admits the limits of his knowledge, and refers you for what he does not know well to someone more knowledgeable.",
            "He, peace be upon him, also said: “Make things easy and do not make them hard, give glad tidings and do not drive people away.” A wise teacher opens the door of hope to you and does not shock you with harshness at the start.",
            "The lesson: choose a teacher in whom you see sincere advice, gentleness and reliable knowledge. Beware of anyone who alienates you from people or sets you against your family in your first days. That is a road to deviation, not guidance.",
          ],
        },
        {
          title: "The importance of good company",
          icon: "account-multiple-outline",
          paragraphs: [
            "A person takes on the character of those he keeps company with. Whoever sits with people of prayer and Qur'an becomes energised for them, and whoever sits with those who discourage him from his religion weakens. So look for one righteous companion who supports you. It is better than a hundred followers on screens.",
            "In the story of the man who killed a hundred people and then wanted to repent, part of his success was that the scholar pointed him to a land where people worship Allah, and told him to worship Allah with them and not to go back to the land of evil. Good company was a condition for his repentance to hold.",
            "The mosque near you is the first place for that. Pray there when you can, get to know its imam and righteous regulars, and tell them you are new to Islam so they take you by the hand.",
            "The lesson: do not walk the road alone. A good environment and one sincere companion keep you in the moments your resolve weakens, and the words “I'm new and I want to learn” open the hearts of the mosque community.",
          ],
        },
        {
          title: "Your right tools for learning",
          icon: "book-open-page-variant-outline",
          paragraphs: [
            "Your first sources: the Noble Qur'an, read with reflection, even a few verses a day; then the authentic hadith established in the books of sahih collections; then the words of trusted, recognised scholars, not just any channel or account owner.",
            "Whoever does not know a matter should ask. Allah says: “Ask the followers of the Remembrance if ye know not!” [An-Nahl: 43]. Scholars have established that a layperson who wants to know a ruling asks the specialists in the Islamic sciences.",
            "Beware of taking rulings from an article headline or a short clip without a chain or reference. Not everything that spreads is correct, and not everyone who speaks about religion is qualified.",
            "The lesson: a clear three: the Qur'an you recite, a trusted teacher you return to, and asking the people of knowledge about what is unclear. If you cannot find someone near you to answer, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Sahih Muslim 55 and 2766",
        "Sahih al-Bukhari 69",
        "Qur'an: An-Nahl 43 (Pickthall)",
        "Dar al-Ifta al-Misriyyah, fatwa no. 16692",
      ],
    },
  },
  "shy-questions": {
    id: "shy-questions",
    title: "Questions New Muslims Are Shy to Ask",
    icon: "account-question-outline",
    plainLesson: { text: "Frank answers to sensitive questions: are my past sins counted? Do whispers of doubt break my faith? Can I ask about embarrassing matters?" },
    lesson: { text: "Islam erases what came before and repentance wipes out a sin however great. Whispers do no harm as long as you do not go along with them. There is no shame in asking about religion, whatever the topic.", reference: "Tafsir Ibn Kathir on Az-Zumar 53; Sahih Muslim 2766" },
    items: [],
    lecture: {
      intro: "Every new Muslim has questions in the heart that he is embarrassed to ask. This lesson asks them on your behalf and answers with clear texts, so nothing is left in your chest to worry you.",
      chapters: [
        {
          title: "Are my old sins counted against me?",
          icon: "broom",
          paragraphs: [
            "Allah says: “Say: O My slaves who have been prodigal to their own hurt! Despair not of the mercy of Allah, Who forgiveth all sins. Lo! He is the Forgiving, the Merciful.” [Az-Zumar: 53]. Allah forgives all sins for whoever repents of them and turns back, however many.",
            "Islam wipes out what came before it. Whoever enters Islam leaves all the sins of his earlier life like the day his mother bore him, whatever his past was.",
            "The door of repentance after Islam stays open however great the sin. It is reported of a man who killed a hundred people that when he asked whether there was repentance for him, the scholar said: “Yes, and who stands between him and repentance?” So do not let your devil make you despair of Allah's mercy.",
            "The lesson: your first page in Islam is white, and your new pen is repentance. Every time you slip, you return, and the door of repentance is not shut in your face as long as the soul is in the body.",
          ],
        },
        {
          title: "The “embarrassing” questions: body and purity",
          icon: "account-voice",
          paragraphs: [
            "Many new Muslims are shy to ask about the rulings of janabah, wet dreams and menstruation, so mistakes pile up. The example is the women of the companions: Umm Sulaym, may Allah be pleased with her, asked the Prophet, peace be upon him: “Allah is not shy of the truth. Must a woman bathe if she has a wet dream?” and he answered without disapproval.",
            "And Ali ibn Abi Talib, may Allah be pleased with him, often had pre-seminal discharge. He was shy to ask the Prophet, peace be upon him, because of his closeness to him, so he told al-Miqdad to ask, and the Prophet answered him.",
            "So the rule: every question about a ruling that helps your worship be valid is a legitimate question, even a requested one. Shyness that stops you from learning your religion is not the praiseworthy kind of modesty.",
            "The lesson: write down your private questions and ask someone whose knowledge you trust, and do not carry a worry the sharia has already answered. General guidance: for delicate personal details, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
        {
          title: "Whispers of doubt: do they break my faith?",
          icon: "thought-bubble-outline",
          paragraphs: [
            "Many new Muslims are hit by whispers: who created such-and-such? and questions about the Essence of Allah that have no answer, so they think their faith has lessened or gone.",
            "The Prophet's guidance covers these whispers. He said: “Satan comes to one of you and says: Who created this? Who created that? until he says: Who created your Lord? When he reaches that, let him seek refuge in Allah and stop.” The cure: seek refuge and cut off the chain of thought, not argue with the whisper.",
            "He, peace be upon him, also said of such things: “Whoever finds something of that, let him say: I believe in Allah.” The presence of these whispers is itself a sign of true faith, since Satan does not whisper to a ruined house.",
            "The lesson: your whisper is evidence of your faith, not your disbelief. Treat it with three things: say “I seek refuge in Allah from Satan the accursed,” say “I believe in Allah,” then busy yourself with remembrance or work, and the whispering fades.",
          ],
        },
      ],
      sources: [
        "Qur'an: Az-Zumar 53 (Pickthall)",
        "Sahih Muslim 2766, 313 and 134",
        "Sahih al-Bukhari 132 and 3276",
        "Tafsir Ibn Kathir on Az-Zumar 53",
      ],
    },
  },
  "mistakes-start": {
    id: "mistakes-start",
    title: "Common Mistakes at the Start",
    icon: "alert-circle-outline",
    plainLesson: { text: "Mistakes many new Muslims fall into: harshness, giving up, taking up disputed matters, and abandoning company; and how to avoid them." },
    lesson: { text: "Avoid: hair-splitting and harshness beyond ability, isolating yourself, appointing yourself a mufti, and quitting after every slip. Religion is ease, and consistency comes first.", reference: "Sahih Muslim 2670; Sahih al-Bukhari 39 and 6464" },
    items: [],
    lecture: {
      intro: "First enthusiasm is a blessing, but without insight it turns into mistakes that tire you and those around you. These are the best-known beginner mistakes, and their cure is from the Prophetic guidance.",
      chapters: [
        {
          title: "Hair-splitting: enthusiasm without insight",
          icon: "fire-alert",
          paragraphs: [
            "The Messenger of Allah, peace be upon him, said: “Ruined are those who indulge in hair-splitting,” saying it three times. Those who split hairs are the harsh and over-deep ones who restrict for themselves and for others what Allah made wide.",
            "Religion is easy by nature. He, peace be upon him, said: “Religion is easy, and no one makes it hard on himself except that it overcomes him, so be moderate, stay near the mark, and receive glad tidings.” Whoever is harsh on himself beyond his ability stops and loses.",
            "Signs of hair-splitting at the start: piling on extra acts while neglecting obligations, searching for disagreements instead of learning what is agreed on, and judging yourself for every slip until despair.",
            "The lesson: take the easier, sounder path and do not dig deep. Master the obligations first, and intend to continue, not to show off, since the most beloved deeds to Allah are the most constant even if little.",
          ],
        },
        {
          title: "Appointing yourself a mufti",
          icon: "gavel",
          paragraphs: [
            "A serious mistake is for a new Muslim to read scattered verses and hadith, then give rulings to himself and others with them, judging his family and society as forbidden or lawful.",
            "Verifying scholars have agreed that laypeople may not take practical rulings directly from the Qur'an and sunnah without referring to people of knowledge. The texts need tools to understand them and put them in order.",
            "The Prophet, peace be upon him, made clear that obedience is only in what is good: “There is no obedience in disobedience, obedience is only in what is good.” So do not obey yourself or anyone else in what contradicts the established sharia good.",
            "The lesson: your role now is learner, not mufti. Collect your questions and do not answer them yourself. Ask a scholar or Dar al-Ifta al-Misriyyah, and leave judging people to those qualified.",
          ],
        },
        {
          title: "Quitting after the first stumble",
          icon: "autorenew",
          paragraphs: [
            "Someone starts strong, then runs into his first shortcoming and thinks the path is not for him. This common mistake stops many. The cure is Prophetic: “Be moderate and stay near the mark, and know that none of you will enter Paradise by his deeds, and that the most beloved deeds to Allah are the most constant even if little.”",
            "Walking to Allah is continuing, not perfection. If you fall short one day, return the next without beating yourself up. If you miss a prayer or a portion, seek forgiveness, make it right and continue.",
            "Another mistake: isolating yourself from everyone for fear of sins until you grow weak and fall, while good company is your support. Total isolation from people is not the guidance of the Prophet, peace be upon him.",
            "The lesson: expect stumbling and do not expect perfection. Make your rule: I return quickly and do not stay away long. The path is crossed with steady steps, not wide leaps.",
          ],
        },
      ],
      sources: [
        "Sahih Muslim 2670 and 1840",
        "Sahih al-Bukhari 39, 6464 and 7257",
        "Dar al-Ifta al-Misriyyah, fatwa no. 17606",
      ],
    },
  },
  "istifta-where": {
    id: "istifta-where",
    title: "Where Do You Seek Rulings? Whom Do You Ask?",
    icon: "scale-balance",
    plainLesson: { text: "A map for asking rulings as a new Muslim: whom to direct your question to, how to word it, how to tell a scholar from a speaker, and what to do when answers differ." },
    lesson: { text: "Rulings are asked of trusted people of knowledge and recognised institutions. Ask a clear question, accept the trusted answer, and avoid getting into disputes while you are at the start.", reference: "Dar al-Ifta al-Misriyyah, fatwas no. 16692 and 17606; Sahih Muslim 55" },
    items: [],
    lecture: {
      intro: "The last lesson on this path, and the most important of all: knowing where to take rulings from for the rest of your life. Whoever gets his start right in seeking rulings stays safe on his journey.",
      chapters: [
        {
          title: "Why can't you do without asking?",
          icon: "account-question-outline",
          paragraphs: [
            "Because Islamic rulings are derived from the texts of the Qur'an and sunnah with scholarly tools a layperson does not have: language, the principles of jurisprudence, knowing abrogating and abrogated texts, and general and specific ones. Verifying scholars have agreed that laypeople may not take practical rulings directly from the Book or sunnah without referring to the people of knowledge.",
            "This is no belittling of you. It is the method of the Qur'an itself: “Ask the followers of the Remembrance if ye know not!” [An-Nahl: 43]. Whoever does not know, his ruling is to ask someone who does.",
            "Scholars have said: they did not differ that the common people follow their scholars, and that they are the ones meant by His words: ask the people of the Remembrance if you do not know.",
            "The lesson: asking is not weakness. It is the method itself. A layperson who asks the people of knowledge is closer to the truth than a clever person who reasons alone without tools.",
          ],
        },
        {
          title: "Whom do you direct your question to?",
          icon: "compass-outline",
          paragraphs: [
            "“People of knowledge” means scholars specialised in the Islamic sciences, known for integrity and moderation, not every famous person or every preacher. So a layperson who wants to know a ruling asks the specialists in the Islamic sciences.",
            "Among the easiest recognised routes today: official fatwa houses, authorised mosque scholars, and known councils and scholarly bodies. If you find no trusted source near you, ask a scholar or Dar al-Ifta al-Misriyyah.",
            "Signs of a trustworthy answerer: he gives the evidence, does not rush to label people innovators or sinners, acknowledges recognised differences, and does not claim to own the truth in every issue.",
            "The lesson: have one or two fixed references you return to and ask about what is unclear. Switching between a hundred sources brings confusion, not certainty.",
          ],
        },
        {
          title: "How to ask, and what to do when answers differ",
          icon: "head-question-outline",
          paragraphs: [
            "Word your question clearly and specifically about your own situation, not someone else's: what actually happened, and what you did or want to do, without padding or disguise. The ruling follows the question.",
            "When you take an answer from a trusted source, act on it and do not look back. If you find someone who disagrees, know that many issues have a recognised difference of opinion in which the view of the scholars gives you room, so do not be harsh on yourself or others.",
            "Avoid, at your start, the big disputes and quarrels between groups. Religion is sincere advice for Allah, His Book, His Messenger and the leaders of the Muslims and their common people, and the beginner's sound path is what is agreed on of the pillars and foundations of the religion.",
            "The lesson: a three-part rule is enough: ask specialists with a clear question, act on the trusted answer, and do not wade into disputes at the start of the road. And whenever you doubt your reference, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Dar al-Ifta al-Misriyyah, fatwas no. 16692 and 17606",
        "Qur'an: An-Nahl 43 (Pickthall)",
        "Sahih Muslim 55",
      ],
    },
  },
};
