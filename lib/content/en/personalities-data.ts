// English overlay for lib/content/personalities-data.ts, keyed by the Arabic topic ids.
// Assembled from the delivered per-set overlays (translated by Rafeeq; Quran: Pickthall;
// hadith wording follows sunnah.com English). Anything missing falls back to Arabic.
// Note: three people appear in two Arabic sets each under one shared id (ata, abdurrahman-mahdi,
// said-musayyib); the id-keyed map holds one translation per id, so both Arabic copies share it,
// and a copy whose chapter count differs keeps its Arabic chapters.
import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  // --- aalbayt ---
  "ali-zaynabidin": {
    title: "Ali ibn al-Husayn: Zayn al-Abidin",
    plainLesson: { text: "Ali ibn al-Husayn Zayn al-Abidin, master of his family in his time. He lived in worship and secret charity, so that after his death they found on his back the mark of carrying the sacks. He died in 94 AH." },
    lesson: { text: "The life of Ali ibn al-Husayn: his survival at Karbala, his humility toward scholars, his worship, his secret charity and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ali ibn al-Husayn ibn Ali ibn Abi Talib, the master Zayn al-Abidin al-Hashimi al-Alawi al-Madani, born in 38 AH. He was with his father on the day of Karbala at the age of twenty-three, but he was ill with fever and did not fight, and they did not touch him. He was brought with his family to Damascus and then sent back to Medina.",
      chapters: [
        {
          title: "The best of his family",
          paragraphs: [
            "Al-Zuhri said: \"I have not seen a Qurashi better than Ali ibn al-Husayn, nor anyone more learned in jurisprudence, but he narrated little.\" Malik said: \"There was no one like him among the family of the Prophet.\" He was trustworthy, reliable and scrupulous. He narrated from his father al-Husayn, and from Aisha, Abu Hurayra, Ibn Abbas and Umm Salama. His children, al-Zuhri, Amr ibn Dinar, al-Hakam ibn Utayba and Abu al-Zinad narrated from him.",
            "He was asked about the standing of Abu Bakr and Umar with the Messenger of Allah, peace and blessings be upon him, and pointed with his hand to the grave and said: \"Their standing with him now.\" He used to say to the people of Iraq: \"Love us with the love of Islam, and do not love us with the love of idols. Your love has stayed with us until it became a disgrace to us.\"",
          ],
        },
        {
          title: "Knowledge is sought wherever it is",
          paragraphs: [
            "He would enter the mosque and pass through the people until he sat in the circle of Zayd ibn Aslam. It was said to him: \"You are the master of the people, and you step over them to sit with this slave?\" He said: \"Knowledge is sought, and is gone to, and is asked for wherever it is.\" He used to sit with Aslam, the client of Umar, and it was said to him: \"You leave Quraysh and sit with a slave of Banu Adi?\" He said: \"A man sits where he benefits.\"",
            "Al-Zuhri narrated a hadith to him and he said: \"Well done, this is how it was narrated to us.\" Al-Zuhri said: \"I think I have narrated to you a hadith that you know better than I.\" He said: \"Do not say that. There is no knowledge in what is not known. Knowledge is what is known and on which tongues agree.\"",
          ],
        },
        {
          title: "Zayn al-Abidin",
          paragraphs: [
            "He was called Zayn al-Abidin (adornment of the worshippers) for his worship, and it is reported that he prayed a thousand rak'as in a day and night. When he performed ablution he turned pale, and when he stood for prayer a trembling took hold of him. He was asked about it and said: \"Do you know before whom I stand and with whom I converse?\" Tawus heard him prostrating in the Hijr, saying: \"Your servant is in Your courtyard, Your poor one is in Your courtyard, Your petitioner is in Your courtyard, Your needy one is in Your courtyard.\"",
            "When he entered ihram on a pilgrimage he turned pale and shook and could not say the talbiya. It was said: \"Will you not say the talbiya?\" He said: \"I fear that I will say 'Labbayk' and it will be said to me, 'No labbayk for you.'\" A fire broke out in a house where he was prostrating, and they kept calling to him: \"Son of the Messenger of Allah, the fire!\" He did not raise his head until it was put out. He was asked about it and said: \"The other Fire distracted me from it.\"",
          ],
        },
        {
          title: "Secret charity",
          paragraphs: [
            "Ali ibn al-Husayn used to carry sacks of bread on his back at night, following the poor in the dark, and would say: \"Charity in the darkness of the night extinguishes the wrath of the Lord.\" There were people in Medina who lived without knowing where their living came from. When Ali died, they lost what had been brought to them at night, and when he died they found on his back the marks of what he used to carry in the sacks to the homes of widows.",
            "Shayba ibn Nu'ama said: \"When he died they found that he supported a hundred households.\" Some said: \"We did not miss secret charity until Ali died.\" He narrated the hadith of Abu Hurayra on the merit of freeing a slave, and then freed a slave of his for whom he had been offered ten thousand dirhams. He went in to Muhammad ibn Usama ibn Zayd during his illness, and when he mentioned a debt of more than thirteen thousand dinars he said: \"It is upon me.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Hisham ibn Abd al-Malik performed Hajj before his caliphate, and when he wanted to touch the Black Stone he was crowded out, but when Ali ibn al-Husayn came near the Stone the people parted before him out of respect. Hisham was struck silent by it and said: \"Who is this?\" Al-Farazdaq then composed his famous poem in praise of him. Hisham ordered him imprisoned at Usfan, and Ali ibn al-Husayn sent him twelve thousand dirhams, which he returned, then accepted when al-Farazdaq was told it was lawful for him.",
            "Ali ibn al-Husayn died in 94 AH, having lived fifty-eight years. His grave is in al-Baqi, may Allah have mercy on him. Al-Asma'i said: \"al-Husayn had no descendants except through his son Ali, so all the offspring of al-Husayn come through him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "baqir": {
    title: "Muhammad al-Baqir: Splitter Open of Knowledge",
    plainLesson: { text: "Muhammad ibn Ali al-Baqir, one of the jurists of the Followers in Medina. He was called al-Baqir because he split knowledge open and knew its root and its hidden parts. The memorizers agreed on relying on him. He died in 114 AH." },
    lesson: { text: "The life of Muhammad ibn Ali al-Baqir: his seeking of knowledge, his jurisprudence, his words on the two Shaykhs, his denial of being the Mahdi and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Ja'far Muhammad ibn Ali ibn al-Husayn ibn Ali ibn Abi Talib al-Baqir, al-Alawi al-Fatimi al-Madani, born in 56 AH in the lifetime of Aisha and Abu Hurayra. His mother was Umm Abd Allah bint al-Hasan ibn Ali.",
      chapters: [
        {
          title: "A jurist of the Followers in Medina",
          paragraphs: [
            "Al-Baqir narrated from his father Zayn al-Abidin, and from Ibn Umar, Jabir, Abd Allah ibn Ja'far, Sa'id ibn al-Musayyib and Muhammad ibn al-Hanafiyya. He and his peers used to go to Jabir and write from him on tablets. His son Ja'far, Ata ibn Abi Rabah, al-A'raj, al-Zuhri, Yahya ibn Abi Kathir, Rabi'a al-Ra'y, al-Awzai and Ibn Jurayj narrated from him.",
            "Al-Nasa'i and others counted him among the jurists of the Followers in Medina, and the memorizers agreed on relying on him. Al-Dhahabi said: \"He was an imam who exercised independent reasoning, a reciter of the Book of Allah, of great standing, but he does not reach in Quran the rank of Ibn Kathir and the like, nor in jurisprudence the rank of Abu al-Zinad and Rabi'a, nor in memorization and knowledge of the sunnahs the rank of Qatada and Ibn Shihab. So we neither favor him nor wrong him.\"",
          ],
        },
        {
          title: "Why he was called al-Baqir",
          paragraphs: [
            "Abu Ja'far was called al-Baqir because he split knowledge open (baqara), that is, he opened it and knew its root and its hidden parts. He was one of those who combined knowledge with action, nobility, honor, trustworthiness and composure. It reached us that he prayed fifty rak'as a day and night, counting the obligatory prayers.",
            "Layth ibn Abi Sulaym went in to him while he was remembering his sins and what people said about him, and he wept. He said: \"No pride enters a man's heart but it reduces his intellect by that measure.\" He said: \"The weapon of the base is foul speech.\" And he said about the Quran: \"The speech of Allah, not created.\"",
          ],
        },
        {
          title: "His words on the two Shaykhs",
          paragraphs: [
            "Salim ibn Abi Hafsa asked him and his son Ja'far about Abu Bakr and Umar, and they said: \"Salim, befriend them both and disown their enemy, for they were two imams of guidance.\" Bassam al-Sayrafi said: \"I asked Abu Ja'far about Abu Bakr and Umar, and he said: 'By Allah, I befriend them and seek forgiveness for them, and I never met anyone of my family who did not befriend them.'\"",
            "A man asked him about ornamenting swords and he said: \"There is no harm in it. Abu Bakr al-Siddiq ornamented his sword.\" The man said: \"And you say al-Siddiq?\" He leapt up, faced the qibla and said: \"Yes, al-Siddiq, yes, al-Siddiq. Whoever does not say al-Siddiq, may Allah not make true a word of his in this world or the next.\" He said: \"The children of Fatima agree to say about Abu Bakr and Umar the best of what can be said.\"",
          ],
        },
        {
          title: "I am not the Mahdi",
          paragraphs: [
            "Al-A'mash reported from Abu Ja'far Muhammad ibn Ali: \"They claim that I am the Mahdi, but I am nearer to my death than to what they claim.\" One of his children fell ill and he was distraught over him, then was told of his death and was relieved. It was said to him about this and he said: \"We pray to Allah about what we love, and when what we dislike happens we do not oppose Allah in what He loves.\"",
            "Hisham ibn Abd al-Malik asked him about the Day of Resurrection and he answered, then asked: \"What will keep them from eating and drinking on that day?\" He said: \"Tell him: they will be busier in the Fire. Were they not too busy to say: 'Pour on us some water or some wherewith Allah hath provided you'?\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abu Ja'far al-Baqir died in Medina in 114 AH (it is also said 117 AH), having lived fifty-eight years, may Allah have mercy on him. It is reported that Jabir ibn Abd Allah came to him and said: \"The Messenger of Allah ordered me to convey his greetings to you.\" This is disconnected according to the memorizers.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "jafar-sadiq": {
    title: "Ja'far al-Sadiq: Shaykh of Banu Hashim",
    plainLesson: { text: "Ja'far ibn Muhammad al-Sadiq, shaykh of Banu Hashim in his time. Abu Hanifa said of him: \"I have not seen anyone more learned in jurisprudence.\" His mother was of the descendants of Abu Bakr, so he used to say: \"Abu Bakr bore me twice.\" He died in 148 AH." },
    lesson: { text: "The life of Ja'far al-Sadiq: his knowledge, the declaration of reliability by the memorizers, his words on the two Shaykhs, his disavowal of infallibility, his admonitions and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ja'far ibn Muhammad ibn Ali ibn al-Husayn, the imam al-Sadiq, Abu Abd Allah al-Hashimi al-Alawi al-Madani, shaykh of Banu Hashim in his time, born in 80 AH. His mother was Umm Farwa bint al-Qasim ibn Muhammad ibn Abi Bakr, so he used to say: \"Abu Bakr al-Siddiq bore me twice.\"",
      chapters: [
        {
          title: "I have not seen anyone more learned in jurisprudence",
          paragraphs: [
            "Ja'far narrated from his father al-Baqir, and from Urwa ibn al-Zubayr, Ata ibn Abi Rabah, his grandfather al-Qasim ibn Muhammad, al-Zuhri and Muhammad ibn al-Munkadir. He and his father were among the great scholars of Medina. Malik, Shu'ba, Sufyan al-Thawri, Sufyan ibn Uyayna, Yahya al-Qattan and Abu Hanifa narrated from him.",
            "Abu Hanifa was asked: \"Who is the most learned in jurisprudence that you have seen?\" He said: \"I have seen none more learned in jurisprudence than Ja'far ibn Muhammad. When al-Mansur brought him to al-Hira he sent for me, and I prepared forty questions for him. He kept saying on each question: 'You say such, the people of Medina say such, and we say such,' sometimes agreeing with us, sometimes with them, sometimes differing from all, until I had gone through the forty and he had missed none. Then he said: 'Have we not narrated that the most knowledgeable of people is the one most knowledgeable of the differences among people?'\"",
            "Al-Shafi'i was asked about him and said: \"Trustworthy.\" Yahya ibn Ma'in said: \"Trustworthy, reliable.\" Abu Hatim said: \"Ja'far is not to be asked about, his like.\" Abu Zur'a said: \"Ja'far should not be placed with these.\" Al-Dhahabi said: \"Ja'far is trustworthy and truthful.\"",
          ],
        },
        {
          title: "His words on the two Shaykhs",
          paragraphs: [
            "It was said to Ja'far ibn Muhammad: \"I have a neighbor who claims that you disown Abu Bakr and Umar.\" He said: \"May Allah disown your neighbor. By Allah, I hope that Allah will benefit me through my kinship to Abu Bakr.\" He said: \"Does a man revile his grandfather? Abu Bakr is my grandfather. May the intercession of Muhammad, peace and blessings be upon him, not reach me if I do not befriend them both and disown their enemy.\" He said: \"Whatever I hope from the intercession of Ali, I hope the same from the intercession of Abu Bakr. He bore me twice.\"",
            "He was asked about Abu Bakr and Umar and said: \"You are asking me about two men who have eaten from the fruits of Paradise.\" He said: \"Allah disowns whoever disowns Abu Bakr and Umar.\" Al-Dhahabi said: \"This statement is mass-transmitted from Ja'far al-Sadiq.\"",
          ],
        },
        {
          title: "His disavowal of infallibility",
          paragraphs: [
            "Some people came to him wishing to leave Medina, and he said to them: \"Convey from me to the people of your city: whoever claims that I am an infallible imam whose obedience is obligatory, I am free of him, and whoever claims that I disown Abu Bakr and Umar, I am free of him.\"",
            "Ayyub said: \"I heard Ja'far say: 'By Allah, we do not know everything they ask us about, and others know more than we do.'\" He used to say: \"Ask me before you lose me, for no one after me will narrate to you as I do.\" When Amr ibn Abi al-Miqdam looked at him he knew he was from the line of the prophets.",
          ],
        },
        {
          title: "Some of his admonitions",
          paragraphs: [
            "Sufyan al-Thawri said: \"I went in to Ja'far ibn Muhammad and he was wearing a silk-wool cloak and a silk-wool wrap. I kept looking at him in surprise, and he said: 'What is it, Thawri?' I said: 'Son of the Messenger of Allah, this is not your dress nor the dress of your fathers.' He said: 'That was a time of scarcity, and this is a time of ease.' Then he pulled back the sleeve of his cloak, and under it was a white wool garment, and he said: 'We wear this for Allah and that for you. What is for Allah we hide, and what is for you we show.'\"",
            "He said: \"The jurists are the trustees of the messengers, so when you see the jurists leaning toward rulers, suspect them.\" He said: \"Prayer is the offering of every pious person, Hajj is the jihad of every weak person, and the zakat of the body is fasting.\" He said: \"A kindness is complete only through three things: hastening it, making it small, and hiding it.\" He said: \"Beware of disputing in religion, for it occupies the heart and breeds hypocrisy.\"",
            "He advised his son Musa, saying: \"My son, whoever is content with what is apportioned to him becomes rich, and whoever stretches his eyes to what is in others' hands dies poor, and whoever is not satisfied with what is apportioned to him accuses Allah in His decree. Beware of talebearing, for it plants hatred in hearts.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ja'far al-Sadiq died in 148 AH at the age of sixty-eight, may Allah have mercy on him. Al-Bukhari did not record from him in his Sahih, but in the Book of Manners and elsewhere.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "zayd-ali": {
    title: "Zayd ibn Ali: The Martyr Who Was Crucified",
    plainLesson: { text: "Zayd ibn Ali ibn al-Husayn, brother of al-Baqir, a man of knowledge and standing. He rose against Hisham ibn Abd al-Malik and was killed and crucified in 122 AH. He befriended Abu Bakr and Umar." },
    lesson: { text: "The life of Zayd ibn Ali: his knowledge, his rising, his killing and his words on the two Shaykhs.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Zayd ibn Ali ibn al-Husayn ibn Ali ibn Abi Talib, Abu al-Husayn al-Hashimi al-Alawi al-Madani, brother of Abu Ja'far al-Baqir. His mother was a concubine.",
      chapters: [
        {
          title: "A man of knowledge, standing and righteousness",
          paragraphs: [
            "Zayd narrated from his father Zayn al-Abidin, his brother al-Baqir and Urwa ibn al-Zubayr. His nephew Ja'far al-Sadiq, Shu'ba, Fudayl ibn Marzuq, Sa'id ibn Khuthaym and Ibn Abi al-Zinad narrated from him. He was a man of knowledge, standing and righteousness.",
            "Ja'far al-Sadiq said of his uncle Zayd, when it was said to him that some people disowned him: \"May Allah disown whoever disowns him. By Allah, he was the best reciter among us of the Book of Allah, the most learned in the religion of Allah, and the most mindful of kinship. We have not left behind among us one like him.\"",
          ],
        },
        {
          title: "His words on the two Shaykhs",
          paragraphs: [
            "The Rafida came to Zayd and said: \"Disown Abu Bakr and Umar and we will support you.\" He said: \"Rather, I befriend them.\" They said: \"Then we reject you,\" and for that reason they were called the Rafida (rejectors). As for the Zaydiyya, they followed his view and fought with him.",
            "Zayd ibn Ali said: \"Abu Bakr, may Allah be pleased with him, was the imam of the grateful,\" then recited: \"Allah will reward the thankful.\" Then he said: \"Disowning Abu Bakr is disowning Ali.\"",
          ],
        },
        {
          title: "His rising and his killing",
          paragraphs: [
            "Zayd went as a delegate to the governor of Iraq, Yusuf ibn Umar, who gave him a good reward and sent him back. Some people from Kufa came to him and said: \"Come back and we will pledge allegiance to you.\" He listened to them and mustered an army. Yusuf's army came out to fight him and he was killed in the battle, then crucified for four years. Al-Dhahabi said: \"He rose on an interpretation and was killed a martyr, and if only he had not risen.\"",
            "Zayd was killed on the second of Safar, 122 AH, at a little over forty. May Allah have mercy on him. His son Yahya rose in Khorasan after him and was killed in 125 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hasan-muthanna": {
    title: "al-Hasan al-Muthanna: Son of the Prophet's Grandson",
    plainLesson: { text: "Al-Hasan ibn al-Hasan ibn Ali ibn Abi Talib, son of the grandson of the Messenger of Allah, truthful and distinguished. He was in charge of Ali's endowment, and said to people who exaggerated about him: \"Love us, and if we disobey Allah, then hate us.\" He died in 99 AH." },
    lesson: { text: "The life of al-Hasan ibn al-Hasan: his standing, his charge of Ali's endowment, the words of relief, his words on the extremists and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Hasan ibn al-Hasan ibn Ali ibn Abi Talib, son of the grandson of the Messenger of Allah, peace and blessings be upon him, the master Abu Muhammad al-Hashimi al-Alawi al-Madani. His mother was Khawla al-Fazariyya.",
      chapters: [
        {
          title: "Standing and truthfulness",
          paragraphs: [
            "Al-Hasan ibn al-Hasan narrated from his father and Abd Allah ibn Ja'far. He narrated and gave fatwas little, despite his truthfulness and standing. His son Abd Allah, Suhayl ibn Abi Salih, al-Walid ibn Kathir and Fudayl ibn Marzuq narrated from him.",
            "Al-Hasan was in charge of the endowment of Ali, may Allah be pleased with him. One day al-Hajjaj said to him as he rode with him in his procession in Medina: \"Include your uncle Umar ibn Ali with you in the endowment of Ali, for he is your uncle and the rest of your family.\" He said: \"I will not change Ali's condition.\" So he went to Abd al-Malik ibn Marwan, who welcomed him, gave him a gift, and wrote him a letter to al-Hajjaj that he must not exceed.",
          ],
        },
        {
          title: "The words of relief",
          paragraphs: [
            "Abd al-Malik ibn Marwan wrote to the governor of Medina: \"It has reached me that al-Hasan ibn al-Hasan is corresponding with the people of Iraq, so summon him.\" He was brought, and his cousin Ali ibn al-Husayn said to him: \"Cousin, say the words of relief: 'There is no god but Allah, the Forbearing, the Generous. There is no god but Allah, the Most High, the Mighty. There is no god but Allah, Lord of the seven heavens, Lord of the earth and Lord of the noble Throne.'\" He said: \"And I was released.\"",
            "It is reported that al-Walid wrote to his governor in Medina: \"Look for al-Hasan ibn al-Hasan, flog him a hundred lashes and make him stand before the people for a day.\" Ali ibn al-Husayn taught him the words for distress.",
          ],
        },
        {
          title: "His words on the extremists",
          paragraphs: [
            "Fudayl ibn Marzuq said: \"I heard al-Hasan ibn al-Hasan say to a man who exaggerated about them: 'Love us, and if we disobey Allah, then hate us. If Allah were to benefit anyone through his kinship to the Messenger of Allah, peace and blessings be upon him, without obedience, He would have benefited his father and mother.'\"",
            "Al-Mughira ibn Sa'id, who was later burned for heresy, went in to him and mentioned his kinship and likeness to the Messenger of Allah, peace and blessings be upon him, then cursed Abu Bakr and Umar. He said: \"Enemy of Allah, in my presence?\" and throttled him until his tongue hung out. The Shia of Iraq used to offer him leadership, though he hated them out of religion.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Hasan ibn al-Hasan died in 99 AH (it is also said 97 AH), may Allah have mercy on him. He was fit for the caliphate by his nobility and standing.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "musa-kazim": {
    title: "Musa al-Kazim: The Righteous Servant",
    plainLesson: { text: "Musa ibn Ja'far al-Kazim, called the Righteous Servant for his worship and striving. He was generous and forbearing, and repaid those who wronged him with kindness. Harun al-Rashid imprisoned him and he died in his prison in 183 AH." },
    lesson: { text: "The life of Musa al-Kazim: his worship, his generosity, his forbearance, his imprisonment and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Musa ibn Ja'far ibn Muhammad ibn Ali ibn al-Husayn, the imam Abu al-Hasan al-Alawi, a Medinan who settled in Baghdad, born in 128 AH. He narrated a few hadiths from his father because his father died before he reached the age of narrating. Abu Hatim said: \"Trustworthy, truthful, an imam among the imams of the Muslims.\"",
      chapters: [
        {
          title: "The righteous servant",
          paragraphs: [
            "Musa ibn Ja'far was called the Righteous Servant for his worship and striving. It is reported that he entered the mosque of the Messenger of Allah, peace and blessings be upon him, and made a prostration early in the night, and was heard saying in his prostration: \"My sin is great before me, so let Your pardon be beautiful. O People of piety, O People of forgiveness,\" and he kept repeating it until morning.",
            "The woman who was assigned to serve him in prison related that after the night prayer he would praise Allah, glorify Him and call upon Him, and continued so until the night passed. When the night had passed he stood and prayed until he prayed the dawn prayer, then remembered Allah until the sun rose. She used to say: \"Those people who set themselves against this man have failed. He was a righteous servant.\"",
          ],
        },
        {
          title: "His generosity and forbearance",
          paragraphs: [
            "Musa was generous and noble. If he heard that a man was harming him, he would send him a purse with a thousand dinars. He used to tie purses of three hundred dinars, four hundred and two hundred, and distribute them in Medina, and whoever received a purse became rich.",
            "It is reported that a man of the family of Umar in Medina used to harm him and revile Ali. Some of his entourage said to him: \"Let us kill him,\" but he forbade them and rebuked them. Then he rode to the man at his farm and found him. He entered the crops on his donkey until he reached him, and laughed with him and said: \"How much have you spent on this crop?\" He said: \"A hundred dinars.\" He said: \"And how much do you hope for?\" He said: \"I hope to receive two hundred dinars.\" So he gave him three hundred dinars and said: \"Here is your crop, as it was.\" The man stood and kissed his head and said: \"Allah knoweth best with whom to place His message.\" Musa said to his entourage: \"Which is better, what you wanted or what I wanted, to set his affair right with this amount?\" Al-Dhahabi said: \"If this is authentic, it is the height of forbearance and magnanimity.\"",
          ],
        },
        {
          title: "His imprisonment and death",
          paragraphs: [
            "Al-Mahdi brought him to Baghdad and sent him back. Then he lived in Baghdad in the days of al-Rashid, who imprisoned him there until he died in his prison. It is said that he sent to al-Rashid from prison: \"No day of trial passes for me but a day of ease passes for you with it, until we both come to a day that has no end, on which the falsifiers will lose.\"",
            "Musa al-Kazim died in Rajab, 183 AH, having lived fifty-five years. He was buried in the cemetery of Quraysh in Baghdad, where he has a well-known shrine, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- andalus-mamalik ---
  "ibn-hazm": {
    title: "Ibn Hazm al-Zahiri: the great scholar of al-Andalus",
    plainLesson: { text: "Ali ibn Ahmad ibn Hazm al-Andalusi al-Qurtubi was born in Cordoba at the end of Ramadan in the year 384 AH. He excelled in the religious sciences and authored hundreds of volumes. He attacked the scholars often with his tongue and pen, so they had him expelled from his land. He died in a village of his in Sha'ban of the year 456 AH, past the age of ninety." },
    lesson: { text: "The biography of Ibn Hazm: from Cordoba to his works, his severity, and his death far from his homeland.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Muhammad Ali ibn Ahmad ibn Sa'id ibn Hazm, the imam, memorizer and great scholar, a client of the family of Yazid ibn Abi Sufyan; his grandfather was originally Persian and became Muslim, and their town was Cordoba.",
      chapters: [
        {
          title: "His upbringing in Cordoba",
          paragraphs: [
            "Ibn Hazm was born in Cordoba at the end of Ramadan in the year three hundred and eighty-four, into a house of ministry, leadership, prestige, wealth and fortune.",
            "He recited the Quran and occupied himself with the beneficial religious sciences, in which he stood out and surpassed the people of his time, and he kept the company of Shaykh Abu Umar ibn Abd al-Barr.",
          ],
        },
        {
          title: "His works",
          paragraphs: [
            "He authored the famous books; it is said that he wrote four hundred volumes in nearly eighty thousand pages.",
            "He was a man of letters, a physician, an eloquent poet, with books on medicine and logic.",
          ],
        },
        {
          title: "His severity and his death",
          paragraphs: [
            "Ibn Hazm attacked the scholars often with his tongue and his pen, which earned him hatred in the hearts of the people of his time, and he debated Shaykh Abu al-Walid al-Baji in debates too long to recount.",
            "They kept at him until they made their kings despise him, and he was expelled from his land. His death was in a village of his in Sha'ban of the year four hundred and fifty-six, when he was past ninety. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  "al-izz": {
    title: "Al-Izz ibn Abd al-Salam: the sultan of the scholars",
    plainLesson: { text: "Abd al-Aziz ibn Abd al-Salam al-Sulami al-Dimashqi al-Shafi'i was born in the year 577 AH or thereabouts. He denounced the handing over of fortresses to the Franks and was expelled from Damascus, then assumed the judgeship of Egypt, and the leadership of the Shafi'is came to rest with him. He died on the tenth of Jumada al-Ula in the year 660 AH and was buried at the foot of al-Muqattam." },
    lesson: { text: "The biography of al-Izz ibn Abd al-Salam: his knowledge, his denunciation of rulers, and his death in Egypt.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Izz al-Din Abd al-Aziz ibn Abd al-Salam ibn al-Qasim al-Muhadhdhab al-Sulami al-Dimashqi al-Shafi'i, the shaykh of the school and the benefactor of its people.",
      chapters: [
        {
          title: "Knowledge and authorship",
          paragraphs: [
            "He was born in the year five hundred and seventy-seven or five hundred and seventy-eight, heard much hadith, studied under Fakhr al-Din ibn Asakir and others, excelled in the school, gathered many sciences, benefited the students, taught at several schools in Damascus, and assumed its preaching.",
            "Among his fine works are: the Major and Minor Qawa'id, the Book of Prayer, and the Mosul Fatwas, among others.",
          ],
        },
        {
          title: "Denouncing the rulers",
          paragraphs: [
            "The cause of his departure from al-Sham was his denunciation of al-Salih Isma'il for handing Sajjad and al-Thaghif over to the Franks, so he was expelled from his country.",
            "He traveled to al-Malik al-Salih Ayyub, the ruler of Egypt, who honored him and appointed him judge of Egypt and preacher of the Ancient Mosque. He was gentle and witty, quoting poetry; people sought his fatwas from all regions, and the leadership of the Shafi'is came to rest with him.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died on the tenth of Jumada al-Ula in the year six hundred and sixty, past the age of eighty.",
            "He was buried the next day at the foot of al-Muqattam, and Sultan al-Zahir attended his funeral along with a great crowd. May Allah Almighty have mercy on him.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  "al-nawawi": {
    title: "Imam al-Nawawi: the shaykh of the Shafi'is",
    plainLesson: { text: "Yahya ibn Sharaf al-Nawawi al-Dimashqi al-Shafi'i was born in Nawa in the year 631 AH and came to Damascus in 649 AH. He authored the commentary on Muslim, Riyad al-Salihin, al-Adhkar and others, and died in Nawa on the night of the twenty-fourth of Rajab in the year 676 AH." },
    lesson: { text: "The biography of al-Nawawi, from Nawa to Damascus: his memorization, his lessons, his works, and his asceticism.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhyi al-Din Abu Zakariya Yahya ibn Sharaf al-Hizami al-Nawawi, then al-Dimashqi al-Shafi'i, the great scholar, shaykh of the school and senior jurist of his time.",
      chapters: [
        {
          title: "From Nawa to Damascus",
          paragraphs: [
            "He was born in Nawa, a village in the Hawran, in the year six hundred and thirty-one, and came to Damascus in the year forty-nine, having memorized the Quran.",
            "He began reading the book al-Tanbih; it is said he read it in four and a half months, then kept to the shaykhs for correction and commentary, reading twelve lessons with the shaykhs every day.",
          ],
        },
        {
          title: "His works",
          paragraphs: [
            "He devoted himself to authorship and produced much. Among what he completed: the commentary on Muslim, al-Rawdah, al-Minhaj, al-Riyad (Riyad al-Salihin), al-Adhkar, al-Tibyan, Tahdhib al-Asma' wa-l-Lughat, Tabaqat al-Fuqaha', and others.",
            "Among what he did not finish: al-Majmu', a commentary on al-Muhadhdhab, in which he reached the Book of Usury, having excelled and done it masterfully. Ibn Kathir said: I know of no book of jurisprudence finer than it.",
          ],
        },
        {
          title: "Asceticism and death",
          paragraphs: [
            "He was on a great footing of asceticism, worship and scrupulousness, fasting all the time and never combining two kinds of relish in a meal. Most of his sustenance was what his father carried to him from Nawa. He assumed the shaykhdom of Dar al-Hadith al-Ashrafiyyah, and he enjoined good and forbade evil to kings and others.",
            "He died on the night of the twenty-fourth of Rajab in the year six hundred and seventy-six, in Nawa, and was buried there. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  "ibn-al-qayyim": {
    title: "Ibn Qayyim al-Jawziyyah: the imam of the Jawziyyah",
    plainLesson: { text: "Shams al-Din Muhammad ibn Abi Bakr al-Zar'i, Ibn Qayyim al-Jawziyyah, was born in the year 691 AH. He kept close to Shaykh al-Islam Ibn Taymiyyah from the year 712 AH until the shaykh died, and he excelled in exegesis, hadith and the principles of the religion. He died in Rajab of the year 751 AH and was buried in the cemeteries of Bab al-Saghir." },
    lesson: { text: "The biography of Ibn Qayyim al-Jawziyyah: his knowledge, his worship, and his devotion to his shaykh.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Shams al-Din Muhammad ibn Abi Bakr ibn Ayyub al-Zar'i, the imam of the Jawziyyah and son of its superintendent, the shaykh, imam and great scholar.",
      chapters: [
        {
          title: "Seeking knowledge",
          paragraphs: [
            "He was born in the year six hundred and ninety-one, heard hadith, and occupied himself with knowledge, excelling in several sciences, especially exegesis, hadith, and the two foundations (the principles of jurisprudence and of the religion).",
            "When Shaykh Taqi al-Din Ibn Taymiyyah returned from the lands of Egypt in the year seven hundred and twelve, Ibn al-Qayyim kept close to him until the shaykh died, taking from him abundant knowledge on top of his earlier studies.",
          ],
        },
        {
          title: "Worship and character",
          paragraphs: [
            "Ibn Kathir said: I was among his most constant companions and the dearest of people to him, and I know no one in this world, in our time, who worshipped more than him. He had a way in prayer: he prolonged it greatly and extended its bowing and prostration.",
            "He was fine in recitation and character, ever affectionate; he envied no one, harmed no one, and bore no grudge against anyone. He left many works, large and small.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died on Thursday night, the thirteenth of Rajab, at the time of the Isha call to prayer, in the year seven hundred and fifty-one.",
            "The funeral prayer was held for him after Zuhr the next day in the Umayyad Mosque, and he was buried beside his mother in the cemeteries of Bab al-Saghir. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  "ibn-al-nafis": {
    title: "Ibn al-Nafis: the chief physician",
    plainLesson: { text: "Ala al-Din Ali ibn Abi al-Hazm ibn Nafis, the chief physician, studied medicine under Ibn al-Dakhwar, commented on Ibn Sina's Qanun, authored al-Mujaz, and used to write from memory. He died in Egypt in Dhul-Qa'dah of the year 687 AH." },
    lesson: { text: "The biography of the physician Ibn al-Nafis and his works in medicine.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "The chief physician Ala al-Din Ali ibn Abi al-Hazm ibn Nafis, one of the greatest physicians of Islam in his era.",
      chapters: [
        {
          title: "The pursuit of medicine",
          paragraphs: [
            "His study of medicine was under Ibn al-Dakhwar, and he excelled in the medical art until he was titled the chief physician.",
            "Ibn Kathir mentioned him among the notables of the year six hundred and eighty-seven in his book al-Bidayah wa-l-Nihayah.",
          ],
        },
        {
          title: "His works",
          paragraphs: [
            "He wrote a commentary on Ibn Sina's book al-Qanun, and authored the book al-Mujaz among other beneficial works.",
            "He used to write from memory, a sign of the power of his memory and his mastery of his sciences.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died in Egypt in Dhul-Qa'dah of the year six hundred and eighty-seven.",
            "His name remained tied to the commentary on the Qanun and to the book al-Mujaz, from which physicians after him benefited. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  // --- ansar ---
  "abu-ayyub-ansari": {
    title: "Abu Ayyub al-Ansari: Host of the Messenger of Allah",
    plainLesson: { text: "Khalid ibn Zayd al-Ansari al-Khazraji al-Najjari, with whom the Prophet, peace and blessings be upon him, stayed when he came to Medina. He witnessed Badr and all the battles, and died on campaign at Constantinople and was buried by its wall." },
    lesson: { text: "The life of Abu Ayyub al-Ansari: the Prophet's staying in his house, his courtesy toward him, his jihad, his instruction at death and his grave.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Ayyub al-Ansari al-Khazraji al-Najjari, veteran of Badr, the great master whom the Prophet, peace and blessings be upon him, chose to stay with among Banu al-Najjar until the room of the Mother of the Believers Sawda and the noble mosque were built. His name was Khalid ibn Zayd ibn Kulayb, and he was counted among the earliest of the Ansar.",
      chapters: [
        {
          title: "The Prophet's staying with him",
          paragraphs: [
            "Ibn Umar reported that when the Prophet, peace and blessings be upon him, came, the people of Medina said to him: \"Enter Medina rightly guided.\" He entered, and people came out to look at him. Each time he passed a people they said: \"Messenger of Allah, here!\" and he said: \"Leave her, for she is under command,\" meaning the camel, until she knelt at the door of Abu Ayyub.",
            "Abu Ayyub said: \"The Ansar drew lots over which of them would give shelter to the Messenger of Allah, peace and blessings be upon him, and Abu Ayyub won.\" The Prophet stayed in the lower floor of his house and Abu Ayyub was in the upper room. Water was spilled in the upper room, so he and Umm Ayyub took a blanket of theirs and went around soaking up the water. Then he said: \"Messenger of Allah, it is not right for us to be above you; move to the upper room.\" He ordered his belongings carried up. He said: \"I used to send him food and look, and when I saw the mark of his fingers I put my hand there.\"",
            "When food was given as a gift to the Messenger of Allah, peace and blessings be upon him, some of it was sent to Abu Ayyub. One day he came in and found a dish with onions in it, and did not eat from it and said: \"There comes to me what does not come to you.\"",
          ],
        },
        {
          title: "His battles and his jihad",
          paragraphs: [
            "Abu Ayyub witnessed the Second Pledge of al-Aqaba according to Ibn Ishaq, and witnessed Badr and all the battles, and the Prophet, peace and blessings be upon him, joined him in brotherhood with Mus'ab ibn Umayr. Ibn Sirin said: \"He never missed a campaign except one year when a young man was put over the army and he stayed behind, and then he kept lamenting and saying: 'What is it to me who was put over me!'\"",
            "He came to Egypt by sea in 46 AH according to Ibn Yunus, and came to Damascus in the time of Mu'awiya. Jabir ibn Samura, al-Bara ibn Azib, Sa'id ibn al-Musayyib, Urwa, Jubayr ibn Nufayr and others narrated from him. In the Musnad of Baqi he has a hundred and fifty-five hadiths, seven of them in al-Bukhari and Muslim.",
          ],
        },
        {
          title: "His courtesy and the honor shown to him",
          paragraphs: [
            "It is reported that when Ibn Abbas was emir over Basra for Ali, Abu Ayyub came to him as a visitor and Ibn Abbas honored him greatly and said: \"I will do for you as you did for the Messenger of Allah, peace and blessings be upon him.\" He emptied his house for him and asked: \"How much debt do you have?\" He said: \"Twenty thousand.\" He gave him forty thousand, twenty slaves and the contents of the house.",
            "Salim ibn Abd Allah reported that Abu Ayyub was invited to his wedding and saw the walls covered with curtains. He said: \"Abd Allah, you cover the walls?\" His father said: \"The women overcame us, Abu Ayyub.\" He said: \"Whoever I feared the women would overcome, I did not fear they would overcome you. I will not enter a house of yours nor eat your food.\" Al-Dhahabi said: \"Rare.\"",
            "A joker was with him on a ship and used to say to the one in charge of their food: \"May Allah reward you with good and kindness,\" and the man would get angry. Abu Ayyub said: \"Turn it back on him.\" So the joker said to the man: \"May Allah repay you with evil and hardship,\" and he laughed and said: \"You do not give up your joking.\"",
          ],
        },
        {
          title: "His instruction at death and his grave",
          paragraphs: [
            "Abu Ayyub campaigned in the time of Mu'awiya in the army led by Yazid ibn Mu'awiya to Constantinople, and fell ill. Yazid visited him and said: \"Do you have a need?\" He instructed him to ride with him and penetrate the land of the enemy as far as he found a way, and when he could go no further to bury him and return. He said: \"When you form ranks against the enemy, bury me under your feet.\"",
            "He said to his companions: \"I will narrate to you a hadith I heard from the Messenger of Allah, peace and blessings be upon him. I heard him say: 'Whoever dies associating nothing with Allah will enter Paradise.'\" Al-Dhahabi said: \"Its chain is strong.\" He used to say about the words of Allah the Most High, \"Go forth, light-armed and heavy-armed\": \"I find myself only light-armed or heavy-armed.\"",
            "Al-Waqidi said: \"Abu Ayyub died in 52 AH and Yazid prayed over him. He was buried at the foot of the fortress of Constantinople, and it reached me that the Romans look after his grave and ask for rain by it.\" Khalifa said: \"He died in 50 AH.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-talha-ansari": {
    title: "Abu Talha al-Ansari: Archer of Uhud",
    plainLesson: { text: "Zayd ibn Sahl al-Ansari al-Najjari, Abu Talha, one of the chiefs and a veteran of Badr, an archer who drew his bow hard. He stood firm with the Prophet, peace and blessings be upon him, at Uhud, was the richest of the Ansar, and married Umm Sulaym on the basis of Islam." },
    lesson: { text: "The life of Abu Talha: his firmness at Uhud, his marriage to Umm Sulaym, his charity of Bayruha, his fasting and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Talha al-Ansari, Companion of the Messenger of Allah, peace and blessings be upon him, one of the notables of the veterans of Badr and one of the twelve chiefs on the night of al-Aqaba. His name was Zayd ibn Sahl ibn al-Aswad ibn Haram al-Khazraji al-Najjari. His stepson Anas ibn Malik, Zayd ibn Khalid al-Juhani, Ibn Abbas and his son Abd Allah narrated from him.",
      chapters: [
        {
          title: "His firmness at Uhud",
          paragraphs: [
            "Anas said: \"On the day of Uhud, some people fled from the Messenger of Allah, peace and blessings be upon him, while Abu Talha was in front of him, shielding him with a small shield. He was an archer who drew his bow hard, and broke two or three bows that day. A man would pass with a quiver of arrows and the Prophet would say: 'Spill them out for Abu Talha.' Then he would look up at the people and Abu Talha would say: 'Prophet of Allah, may my father be your ransom, do not look up, an arrow may hit you. My neck before your neck.'\"",
            "He used to kneel before him and say: \"My soul be a ransom for your soul and my face a protection for your face.\" Anas said: \"The sword fell from the hand of Abu Talha two or three times from drowsiness.\" Abu Talha himself said: \"The sword fell from me on the day of Badr from the drowsiness that overcame us.\" The Prophet, peace and blessings be upon him, said: \"The voice of Abu Talha in the army is better than a company.\"",
            "He killed twenty men at Hunayn and took their spoils, after the Prophet, peace and blessings be upon him, had said: \"Whoever kills someone, his spoils are his.\"",
          ],
        },
        {
          title: "His marriage to Umm Sulaym",
          paragraphs: [
            "Anas said: \"Abu Talha proposed to Umm Sulaym and she said: 'I desire you, and one like you is not turned away, but you are a disbeliever. If you accept Islam, that is my dowry and I ask you for nothing else.' So he accepted Islam and married her.\" Thabit said: \"We never heard of a dowry more generous than the dowry of Umm Sulaym: Islam.\" The Prophet, peace and blessings be upon him, said when he came to her: \"Abu Talha has come to you with the radiance of Islam between his eyes.\"",
            "Al-Dhahabi mentioned, in the long hadith, how their son died, and Umm Sulaym concealed it and adorned herself for him until he came to her, then told him and said: \"Allah lent you a loan and took it back, so seek reward for your son.\"",
          ],
        },
        {
          title: "His charity of Bayruha and his generosity",
          paragraphs: [
            "Anas said: \"Abu Talha was the wealthiest of the Ansar in Medina in palm trees, and said: 'Messenger of Allah, the dearest of my wealth to me is Bayruha, and it is charity for Allah. I hope for its righteousness and its store with Him, so put it, Messenger of Allah, where Allah shows you.' The Prophet said: 'Well! That is profitable wealth, and I think you should give it to your relatives.'\"",
            "Anas reported that the Prophet, peace and blessings be upon him, sacrificed and shaved, and gave the barber the right side of his head, who shaved it, then called Abu Talha and gave him his hair and he distributed it among the people.",
          ],
        },
        {
          title: "His fasting, his sea expedition and his death",
          paragraphs: [
            "Anas said: \"After the Prophet, peace and blessings be upon him, Abu Talha did not break his fast except on a journey or in illness,\" and it is said that he fasted continuously. Abu Zur'a al-Dimashqi said that he lived forty years after the Prophet fasting continuously, and al-Dhahabi corrected him: \"Rather he lived over twenty years after him.\"",
            "Anas reported that Abu Talha recited \"Go forth, light-armed and heavy-armed\" and said: \"Allah has called us out and ordered our old and young, so equip me.\" His sons said: \"May Allah have mercy on you, you fought in the time of the Messenger of Allah, Abu Bakr and Umar, and we will fight for you.\" He refused, and campaigned at sea and died. Al-Dhahabi said: \"The better-known account is that he died in Medina and Uthman prayed over him in 34 AH. It is also said he died on the ship, and they found no island on which to bury him until seven days later, and he had not changed.\" Khalifa said: \"In 32 AH.\"",
            "Al-Dhahabi said: \"He narrated over twenty hadiths from the Prophet, peace and blessings be upon him, two of them in the two Sahihs.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "usayd-hudayr": {
    title: "Usayd ibn Hudayr: Man of the Quran and of Counsel",
    plainLesson: { text: "Usayd ibn Hudayr al-Ansari al-Ashhali, one of the twelve chiefs, who accepted Islam at the hand of Mus'ab ibn Umayr. He was among the wise nobles and had a beautiful voice in the Quran. He died in 20 AH and Umar carried his bier." },
    lesson: { text: "The life of Usayd ibn Hudayr: his Islam, his standing, his joking with the Prophet, his religion and loyalty, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Usayd ibn Hudayr ibn Simak al-Ashhali, the imam, Abu Yahya al-Ansari al-Awsi, one of the twelve chiefs on the night of al-Aqaba. He accepted Islam early at the hand of Mus'ab ibn Umayr, together with Sa'd ibn Mu'adh. His father was a noble who was obeyed, called Hudayr of the Battalions, chief of the Aws on the day of Bu'ath.",
      chapters: [
        {
          title: "One of the wise nobles",
          paragraphs: [
            "Al-Dhahabi said: \"Usayd was counted among the wise nobles and the people of sound counsel.\" The Prophet, peace and blessings be upon him, joined him in brotherhood with Zayd ibn Haritha according to Ibn Sa'd. Abu Hurayra said: \"The Messenger of Allah, peace and blessings be upon him, said: 'What a fine man is Abu Bakr, what a fine man is Umar, what a fine man is Usayd ibn Hudayr.'\" Al-Tirmidhi recorded it and its chain is good.",
            "Aisha said: \"Three of the Ansar from Banu Abd al-Ashhal, no one could match them in merit after the Messenger of Allah, peace and blessings be upon him: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr.\" It is reported that he was among the people with the most beautiful voice in the Quran.",
          ],
        },
        {
          title: "His joking and manners with the Prophet",
          paragraphs: [
            "Ibn Ishaq said: \"Usayd had humor and good character.\" Abd al-Rahman ibn Abi Layla reported that Usayd was with the Prophet, peace and blessings be upon him, and the Prophet poked him with a stick he had. He said: \"Let me retaliate.\" He said: \"Retaliate.\" He said: \"You are wearing a shirt and I am not.\" The Prophet lifted his shirt, and Usayd began kissing his side and saying: \"This is all I wanted, Messenger of Allah.\"",
          ],
        },
        {
          title: "His regret over Badr and his wounds",
          paragraphs: [
            "Usayd did not witness Badr and regretted his absence, saying: \"I thought it was the caravan, and had I thought it was a battle I would not have stayed behind.\" He received seven wounds at Uhud. Al-Waqidi mentioned that he came to al-Jabiya with Umar and was in command of a quarter of the Ansar.",
          ],
        },
        {
          title: "His death and his debt",
          paragraphs: [
            "Yahya ibn Bukayr said: \"Usayd died in 20 AH and Umar carried him between the two poles of the bier until he put him down at al-Baqi, then prayed over him.\" Al-Waqidi, Abu Ubayd and a group dated his death thus.",
            "Ibn Umar reported that Usayd died leaving a debt of four thousand, and his land yielded a thousand a year. His creditors wanted to sell it, and Umar sent to them: \"Would you accept a thousand each year?\" They said: \"Yes,\" and so the property was left to them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-dujana": {
    title: "Abu Dujana al-Ansari: Bearer of the Sword at Uhud",
    plainLesson: { text: "Simak ibn Kharasha al-Ansari al-Sa'idi, Abu Dujana, who stood firm with the Prophet, peace and blessings be upon him, at Uhud, pledged himself to death, and was martyred at al-Yamama." },
    lesson: { text: "The life of Abu Dujana: his taking the sword of the Prophet with its right, his firmness at Uhud, his soundness of heart and his martyrdom at al-Yamama.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Dujana al-Ansari Simak ibn Kharasha ibn Lawdhan al-Sa'idi. At Uhud he wore a red headband. It is said that the Prophet, peace and blessings be upon him, joined him in brotherhood with Utba ibn Ghazwan.",
      chapters: [
        {
          title: "The sword with its right",
          paragraphs: [
            "Abu Hurayra reported that the Prophet, peace and blessings be upon him, held out a sword and said: \"Who will take this sword with its right?\" The people held back from it. Abu Dujana said: \"And what is its right, Messenger of Allah?\" He said: \"That you fight with it in the way of Allah until Allah gives you victory or you are killed.\" He took it on that condition.",
            "Before the rout at Uhud he came out with his sword drawn, strutting, wearing nothing but a shirt and a red turban tied around his head, and he was chanting: \"I am a man whose Friend made a covenant with me, when we were at the foot of the mountain by the palms, that I would not stand in the rear among the fetters; I strike with the sword of Allah and His Messenger.\" The Prophet, peace and blessings be upon him, said: \"That is a gait Allah and His Messenger dislike, except in a place like this.\"",
          ],
        },
        {
          title: "His firmness with the Prophet",
          paragraphs: [
            "Al-Waqidi said: \"Abu Dujana stood firm at Uhud with the Prophet, peace and blessings be upon him, and pledged to him to the death.\" Abu Hurayra said: \"When the war laid down its burdens, the Companions of the Messenger of Allah boasted of their days, while Talha was silent and Abu Dujana was silent. The Prophet said when he saw their silence: 'I saw myself on the day of Uhud, and no creature was near me on earth but Jibril on my right and Talha on my left.'\"",
          ],
        },
        {
          title: "Soundness of heart and little speech",
          paragraphs: [
            "Zayd ibn Aslam said: \"They went in to Abu Dujana when he was ill and his face was beaming. It was said to him: 'Why is your face beaming?' He said: 'There is no deed of mine I rely on more than two: I never spoke about what did not concern me, and the other, my heart was sound toward the Muslims.'\"",
          ],
        },
        {
          title: "His martyrdom at al-Yamama",
          paragraphs: [
            "Anas said: \"At al-Yamama Abu Dujana threw himself into the garden and his leg was broken. He fought with a broken leg until he was killed, may Allah be pleased with him.\" Al-Waqidi said: \"He shared in killing Musaylima the liar and was martyred that day.\" Ibn Sa'd said: \"Abu Dujana has descendants in Medina and in Baghdad to this day.\"",
            "Al-Dhahabi pointed out that the well-known amulet of Abu Dujana is not authentic, and said: \"I do not know who invented it.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abbad-bishr": {
    title: "Abbad ibn Bishr: The One Whose Staff Gave Light",
    plainLesson: { text: "Abbad ibn Bishr al-Ansari al-Ashhali, Abu al-Rabi, veteran of Badr and one of the chiefs of the Aws, who accepted Islam at the hand of Mus'ab ibn Umayr. He was over the guard of the Prophet, peace and blessings be upon him, at Tabuk, and was martyred at al-Yamama." },
    lesson: { text: "The life of Abbad ibn Bishr: his Islam, his standing, his guarding of the Prophet, the Prophet's prayer for him and his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abbad ibn Bishr ibn Waqsh al-Ashhali, the imam, Abu al-Rabi al-Ansari al-Awsi, one of the veterans of Badr and one of the chiefs of the Aws. He lived forty-five years. He accepted Islam at the hand of Mus'ab ibn Umayr, and the Prophet, peace and blessings be upon him, joined him in brotherhood with Abu Hudhayfa ibn Utba.",
      chapters: [
        {
          title: "His standing",
          paragraphs: [
            "Aisha said: \"Three of the Ansar from Banu Abd al-Ashhal, no one could match them in merit: Sa'd ibn Mu'adh, Abbad ibn Bishr and Usayd ibn Hudayr.\" Al-Dhahabi said: \"He was of great rank.\"",
            "He is the one whose staff gave light on the night he went back to his house from the Messenger of Allah, peace and blessings be upon him. He was one of those who killed Ka'b ibn al-Ashraf the Jew, and the Prophet appointed him over the charity of Muzayna and Banu Sulaym, and put him over his guard in the campaign of Tabuk.",
          ],
        },
        {
          title: "The Prophet's prayer for him",
          paragraphs: [
            "Aisha reported that the Messenger of Allah, peace and blessings be upon him, was praying at night in her house and heard the voice of Abbad ibn Bishr. He said: \"Aisha, is this the voice of Abbad ibn Bishr?\" I said: \"Yes.\" He said: \"O Allah, forgive him.\"",
            "Abbad narrated from the Prophet, peace and blessings be upon him, that he said to the Ansar: \"You are the inner garment and the people are the outer garment, so let me not be attacked through you.\" Ali ibn al-Madini said: \"I do not know any other hadith of Abbad's; it is his only hadith.\"",
          ],
        },
        {
          title: "His poetry and his courage",
          paragraphs: [
            "Al-Dhahabi quoted lines of Abbad's verse in the story of the killing of Ka'b ibn al-Ashraf, in which he says: \"In our right hands are sharp white swords, tried, with which I scatter the disbelievers; and Allah was our sixth, and we returned with the finest blessing and the mightiest victory.\" He was among the described brave men, and fought well at al-Yamama.",
          ],
        },
        {
          title: "His martyrdom at al-Yamama",
          paragraphs: [
            "It is reported with a weak chain from Abu Sa'id al-Khudri that Abbad said: \"Tonight I saw as if the sky opened for me and then closed over me, and that, if Allah wills, is martyrdom.\" He looked on the day of al-Yamama, crying out: \"Break the scabbards of the swords!\" and fought until he was killed with blows to his face, may Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "thabit-qays": {
    title: "Thabit ibn Qays: Orator of the Ansar",
    plainLesson: { text: "Thabit ibn Qays ibn Shammas al-Khazraji, orator of the Ansar, loud of voice. The Prophet, peace and blessings be upon him, gave him glad tidings of Paradise and of martyrdom, and he was martyred at al-Yamama." },
    lesson: { text: "The life of Thabit ibn Qays: his oratory, his fear of the verse about raising the voice, the Prophet's glad tidings, his martyrdom and the carrying out of his will.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Thabit ibn Qays ibn Shammas al-Khazraji, Abu Muhammad, orator of the Ansar, one of the distinguished Companions of Muhammad, peace and blessings be upon him. He did not witness Badr, but witnessed Uhud and the Pledge of al-Ridwan. His maternal brother was Abd Allah ibn Rawaha, and he was loud of voice and an eloquent orator.",
      chapters: [
        {
          title: "Orator of the Ansar",
          paragraphs: [
            "Anas said: \"Thabit ibn Qays spoke when the Messenger of Allah, peace and blessings be upon him, came to Medina and said: 'We will protect you from what we protect ourselves and our children from, so what do we get?' He said: 'Paradise.' They said: 'We are satisfied.'\"",
            "Al-Zuhri mentioned that the delegation of Tamim came and their orator boasted of things, and the Prophet, peace and blessings be upon him, said to Thabit: \"Stand and answer their orator.\" He stood, praised Allah and spoke well, and the Messenger of Allah and the Muslims were pleased by his speech. Abu Hurayra said: \"The Prophet said: 'What a fine man is Thabit ibn Qays ibn Shammas.'\"",
          ],
        },
        {
          title: "His fear of the verse about raising the voice",
          paragraphs: [
            "Ikrima said: \"When the verse was revealed forbidding raising voices above the voice of the Prophet, Thabit said: 'I used to raise my voice above his, so I am of the people of the Fire.' He stayed in his house, and the Messenger of Allah, peace and blessings be upon him, missed him and was told what kept him there. He said: 'Rather he is of the people of Paradise.'\"",
            "In the narration of al-Zuhri he said: \"Messenger of Allah, I fear I am ruined. Allah forbids us to love to be praised for what we have not done, and I find that I love praise. He forbids us arrogance, and I am a man who loves beauty. He forbids us to raise our voices above your voice, and I am a man of loud voice.\" The Prophet said to him: \"Thabit, are you not pleased to live praised, be killed a martyr and enter Paradise?\"",
          ],
        },
        {
          title: "The day of al-Yamama",
          paragraphs: [
            "Anas said: \"I came upon Thabit ibn Qays on the day of al-Yamama as he was applying hanut (embalming perfume) to himself. I said: 'Uncle, do you not see what the people have met?' He said: 'Now, nephew.' Then he said: 'Thus, away from our faces, we strike the people. Evil is what you have accustomed your opponents to; this is not how we fought with the Messenger of Allah, peace and blessings be upon him.' And he fought until he was killed.\"",
            "In one narration, he came having perfumed himself and put on two white garments in which he was shrouded, and said: \"O Allah, I free myself before You of what these people have brought, and I apologize for what these people have done.\" Al-Hakim said: \"Thabit was over the Ansar on the day of al-Yamama.\"",
          ],
        },
        {
          title: "His will after death",
          paragraphs: [
            "It is reported that his armor was stolen after he was killed, and a man saw him in a dream who said to him: \"It is in a pot under a pack-saddle in such and such a place,\" and gave him instructions. They looked and found the armor as he said and carried out his instructions. In the narration of Thabit's daughter he said: \"I have a debt of such and such, and my slave so-and-so is freed, and beware of saying this is a dream and neglecting it.\" Al-Dhahabi said in the narration: \"We do not know of anyone whose will was carried out after his death except Thabit ibn Qays.\"",
            "This is a story reported in his biography. What remains established and relied on is that he was killed a martyr at al-Yamama after his firmness and patience. Three of his sons, Muhammad, Yahya and Abd Allah, were killed on the day of al-Harra.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- basra ---
  "ayyub-sakhtiyani": {
    title: "Ayyub al-Sakhtiyani: Master of the Youth of Basra",
    plainLesson: { text: "Ayyub al-Sakhtiyani al-Basri, master of the young men of Basra. He prayed the whole night and hid it, and wept when a hadith of the Messenger of Allah, peace and blessings be upon him, was mentioned. He died in the time of the plague in 131 AH, at the age of sixty-three." },
    lesson: { text: "The life of Ayyub al-Sakhtiyani: his learning from the scholars of Basra, his standing, his night prayer, his weeping at hadith, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ayyub al-Sakhtiyani, the imam and memorizer, master of the scholars, Abu Bakr ibn Abi Tamima Kaysan, a client of Tuhayya (some say Juhayna), a Basran. He was born in the year Ibn Abbas died, 68 AH, and saw Anas ibn Malik, though we find no narration from him.",
      chapters: [
        {
          title: "Master of the youth of Basra",
          paragraphs: [
            "Ayyub heard from al-Hasan al-Basri, Muhammad ibn Sirin, Sa'id ibn Jubayr, Mujahid, Ikrima, Abu Qilaba, Abu al-Aliya, Mu'adha al-Adawiyya, Hafsa bint Sirin, Nafi, the client of Ibn Umar, Ata ibn Abi Rabah and a great many others. He heard al-Hasan say: \"Ayyub is the master of the young men of Basra.\"",
            "Ibn Uyayna met eighty-six of the Followers and used to say: \"I have not seen anyone like Ayyub.\" Shu'ba, Sufyan al-Thawri, Malik, Ma'mar, Hammad ibn Salama, Hammad ibn Zayd, Yahya al-Qattan, Abd al-Rahman ibn Mahdi and many others narrated from him.",
          ],
        },
        {
          title: "He wept when hadith was mentioned",
          paragraphs: [
            "Malik said: \"We used to go in to Ayyub al-Sakhtiyani, and when we mentioned to him a hadith of the Messenger of Allah, peace and blessings be upon him, he wept until we pitied him.\" Hammad said: \"I have never seen a man who smiled more at people's faces than Ayyub.\"",
            "He was once asked: \"Why do you not look into this?\" meaning personal opinion. He said: \"The donkey was asked: 'Will you not chew the cud?' He said: 'I dislike chewing falsehood.'\"",
          ],
        },
        {
          title: "His hidden night prayer",
          paragraphs: [
            "Ayyub al-Sakhtiyani used to pray the whole night and hide it, and when it was near dawn he would raise his voice as if he had only just risen. He used to say: \"There is no one more vile than a corrupt reciter.\"",
          ],
        },
        {
          title: "His death in the time of the plague",
          paragraphs: [
            "The people of knowledge agreed that Ayyub died in 131 AH in Basra, in the time of the plague, at sixty-three, may Allah have mercy on him. He left about eight hundred hadiths, and his knowledge passed into the collections of Islam.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-awn": {
    title: "Abd Allah ibn Awn: His Doubt Is Certainty",
    plainLesson: { text: "Abd Allah ibn Awn al-Muzani al-Basri, scholar and model of Basra. Shu'ba said of him: \"Ibn Awn's doubt is dearer to me than the certainty of others.\" He died in Rajab 151 AH and left not a single dirham." },
    lesson: { text: "The life of Abd Allah ibn Awn: his leadership in Basra, his care in hadith, his scrupulousness and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Awn ibn Artaban, the imam and model, scholar of Basra, Abu Awn al-Muzani, their client. He was born in 66 AH, and saw Anas ibn Malik wearing a silk-wool turban, though he did not hear from him.",
      chapters: [
        {
          title: "My eyes have not seen his like",
          paragraphs: [
            "Ibn Awn narrated from Abu Wa'il, al-Sha'bi, al-Hasan al-Basri, Ibn Sirin, al-Qasim ibn Muhammad, Ibrahim al-Nakha'i, Mujahid, Sa'id ibn Jubayr, Makhul, Raja ibn Haywa, Nafi and many others. Hisham ibn Hassan said: \"My eyes have not seen the like of Ibn Awn,\" though he had seen al-Hasan al-Basri. Ibn al-Mubarak said: \"I have not seen anyone better than Ibn Awn.\"",
            "Shu'ba said: \"Ibn Awn's doubt is dearer to me than the certainty of others,\" and he said: \"The doubt of Ibn Awn and Sulayman al-Taymi is certainty.\" Sufyan al-Thawri, Shu'ba, Ibn al-Mubarak, Mu'adh ibn Mu'adh, Abbad ibn al-Awwam, al-Nadr ibn Shumayl, Isma'il ibn Ulayya, Yazid ibn Harun, al-Asma'i and many others narrated from him.",
          ],
        },
        {
          title: "His scrupulousness and what he left",
          paragraphs: [
            "Ibn Awn was among the imams of knowledge and action, a merchant of lawful gain who returned whatever raised doubt for him, until he even rescinded a purchase that contained a doubt, and nothing of it remained with him. When he died he left not a dirham, only two houses.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abd Allah ibn Awn died in the month of Rajab, 151 AH. Yahya al-Qattan, al-Asma'i and Sa'id ibn Amir also dated his death so, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "yunus-ubayd": {
    title: "Yunus ibn Ubayd: The Trustworthy of the Market",
    plainLesson: { text: "Yunus ibn Ubayd al-Abdi al-Basri, a dealer in silk-wool cloth who was so honest in his market that he would say to the woman selling: \"It is worth more than that.\" Hammad ibn Zayd said: \"He would narrate and then say 'I seek forgiveness of Allah' three times.\" He died in 140 AH." },
    lesson: { text: "The life of Yunus ibn Ubayd: his honesty in buying and selling, his worship, his standing in hadith and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Yunus ibn Ubayd ibn Dinar, the imam, model and authority, Abu Abd Allah al-Abdi, their client, al-Basri, one of the younger Followers and among their best. He saw Anas ibn Malik and was a dealer in silk-wool cloth and silk in the market of Basra.",
      chapters: [
        {
          title: "Honesty in selling that is hard to believe",
          paragraphs: [
            "A woman came to Yunus with a silk-wool cloak and said: \"Buy it.\" He said: \"For how much?\" She said: \"Five hundred.\" He said: \"It is worth more than that.\" She said: \"Six hundred.\" He said: \"It is worth more than that.\" He kept on until she reached a thousand. Another woman brought him a silk-wool mantle and offered it for sixty dirhams. He passed it to his neighbor, who said: \"A hundred and twenty.\" Yunus said to her: \"Go and consult your family about selling it for a hundred and twenty-five.\" She said: \"They told me to sell it for sixty.\" He said: \"Go back and consult them.\"",
            "He once offered a Syrian man a mantle for two hundred dirhams, and the call to prayer was made, so Yunus went off to pray. When he came back, his nephew had sold the mantle to the Syrian for four hundred. He said to the man: \"This is the mantle I offered you for two hundred. If you wish, take it and take two hundred back, or leave it.\" When his agent wrote to him that goods were plentiful with them, he would not buy from them until he let them know it.",
          ],
        },
        {
          title: "Trustworthy in hadith",
          paragraphs: [
            "Yunus narrated from al-Hasan, Ibn Sirin, Ata, Ikrima, Thabit al-Bunani, Nafi, the client of Ibn Umar, and others. Shu'ba, Sufyan, Hammad ibn Salama, Hammad ibn Zayd, Yazid ibn Zurayi, Hushaym and many others narrated from him. Ahmad, Ibn Ma'in and the people said: \"Trustworthy.\" Ibn Sa'd said: \"He was trustworthy, with many hadiths.\"",
            "Hammad ibn Zayd said: \"Yunus would narrate and then say: 'I seek forgiveness of Allah, I seek forgiveness of Allah,' three times.\" Ibn Sa'd said: \"I never wrote anything down.\" Yunus said: \"Nothing is rarer than two things: a pure dirham, and a man who acts upon the sunnah.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Yunus ibn Ubayd died in 140 AH, and it is said 139 AH, may Allah have mercy on him. It is reported, though not by a connected chain, that a man from Syria recognized him and said: \"When we were at the throat of the enemy and things grew hard for us, we would call upon Allah by the Lord of Yunus, and He would relieve us.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "thabit-bunani": {
    title: "Thabit al-Bunani: Firmness in Hadith",
    plainLesson: { text: "Thabit ibn Aslam al-Bunani al-Basri, a trustworthy storyteller. Ahmad was asked about him and said: \"Thabit was firm in hadith.\" Hammad ibn Salama used to turn hadiths around on him, and he would bring them back straight. He died in 127 AH." },
    lesson: { text: "The life of Thabit al-Bunani: his solid memory, his storytelling, the testimony of the imams for him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Thabit ibn Aslam, the imam and model, shaykh of Islam, Abu Muhammad al-Bunani al-Basri. Bunana are the sons of Sa'd from Quraysh. He was born in the caliphate of Mu'awiya and was among the imams of knowledge and action.",
      chapters: [
        {
          title: "They turned hadiths around on him and he brought them back straight",
          paragraphs: [
            "Thabit narrated from Anas ibn Malik, Abd Allah ibn Umar, Abd Allah ibn Mughaffal, Abd Allah ibn al-Zubayr, Abu Barza al-Aslami, Umar ibn Abi Salama, stepson of the Prophet, peace and blessings be upon him, Mutarrif ibn Abd Allah, Abu al-Aliya, Mu'awiya ibn Qurra and a great many others.",
            "Hammad ibn Salama said: \"I used to hear that storytellers do not memorize hadith, so I would turn hadiths around on Thabit, making Anas into Ibn Abi Layla and the reverse, scrambling them for him, and he would bring them back straight.\" Ahmad ibn Hanbal was asked about Thabit and Qatada and said: \"Thabit was firm in hadith, and he used to tell stories.\" Abu Hatim al-Razi said: \"The most reliable of the students of Anas ibn Malik are al-Zuhri, then Thabit, then Qatada.\"",
          ],
        },
        {
          title: "A trustworthy storyteller",
          paragraphs: [
            "Ahmad said: \"Thabit used to tell stories, and he was more mindful. He was a narrator among the trustworthy and secure, sound in hadith.\" Al-Ijli and al-Nasa'i said: \"Trustworthy, a righteous man.\" Ibn Adi said: \"He is among the Followers of Basra and their ascetics and narrators. The imams wrote from him, and the one who narrated most from him was Hammad ibn Salama. His hadiths are sound.\"",
            "Ata ibn Abi Rabah narrated from him despite being older, as did Qatada, Yunus ibn Ubayd, Sulayman al-Taymi, Humayd al-Tawil, Shu'ba, Ma'mar, Hammad ibn Salama, Hammad ibn Zayd and a great many others.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Ulayya and Muhammad ibn Thabit said: Thabit died in 127 AH at eighty-six. A group reported that Thabit, Malik ibn Dinar and Muhammad ibn Wasi' died in the same year, 123 AH, before the plague, may Allah have mercy on them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "qatada": {
    title: "Qatada ibn Di'ama: Memorizer of the Age",
    plainLesson: { text: "Qatada ibn Di'ama al-Sadusi al-Basri, who was blind, memorizer of his age and model of the exegetes and hadith scholars. He used to say: \"There is no verse in the Quran about which I have not heard something.\" He died in Wasit in 117 AH." },
    lesson: { text: "The life of Qatada ibn Di'ama: his proverbial memory, his leadership in exegesis and hadith, and his death in Wasit.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Qatada ibn Di'ama, memorizer of the age and model of the exegetes and hadith scholars, Abu al-Khattab al-Sadusi al-Basri. He was born blind. Sadus is from Bakr ibn Wa'il. He was born in 60 AH.",
      chapters: [
        {
          title: "I never heard anything but I memorized it",
          paragraphs: [
            "Qatada was one of the vessels of knowledge and a proverb for strength of memory. He said: \"There is no verse in the Quran about which I have not heard something,\" and: \"I never heard anything but I memorized it.\" He stayed with Sa'id ibn al-Musayyib for eight days, and on the third day Sa'id said to him: \"Be off, blind man, you have drained me.\"",
            "He narrated from Anas ibn Malik, Sa'id ibn al-Musayyib, al-Hasan al-Basri, Ibn Sirin, Ikrima, Ata, Abu al-Aliya, Bakr ibn Abd Allah al-Muzani, Mu'adha al-Adawiyya and a great many others. Ayyub al-Sakhtiyani, Ma'mar, al-Awzai, Shu'ba, Hammad ibn Salama, Hammam and countless others narrated from him. He is an authority by consensus when he states that he heard directly.",
          ],
        },
        {
          title: "What he was accused of",
          paragraphs: [
            "Qatada was known for tadlis (concealing a link in a chain) and held the view of qadar. Al-Dhahabi said: \"We ask Allah for pardon. Even so, no one doubted his truthfulness, his probity and his memory. A great imam of knowledge whose correct statements are many and whose scrupulousness is evident is forgiven his slip. We do not follow him in his innovation, and we hope that he repented.\"",
            "Al-Zuhri was asked: \"Is Qatada more knowledgeable in your view, or Makhul?\" He said: \"No, Qatada. Makhul had only a little.\" Ahmad said: \"Qatada and al-A'mash were born in the same year.\"",
          ],
        },
        {
          title: "His death in Wasit",
          paragraphs: [
            "Abu Nu'aym, Khalifa, Ahmad ibn Hanbal and others said: Qatada died in 117 AH in Wasit, while he was with Khalid ibn Abd Allah al-Qasri, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "sulayman-taymi": {
    title: "Sulayman al-Taymi: The Most Truthful of People",
    plainLesson: { text: "Sulayman ibn Tarkhan al-Taymi al-Basri. Shu'ba said of him: \"I have seen none more truthful than Sulayman al-Taymi.\" He fasted every other day for forty years and prayed the dawn prayer with the ablution of the night prayer. He died in 143 AH at ninety-seven." },
    lesson: { text: "The life of Sulayman al-Taymi: his truthfulness, his fear of Allah, his forty years of worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sulayman ibn Tarkhan, the imam and shaykh of Islam, Abu al-Mu'tamir al-Taymi al-Basri. He settled among Banu Taym and so was called al-Taymi. He was foremost in knowledge and action.",
      chapters: [
        {
          title: "I have seen none more truthful",
          paragraphs: [
            "Sulayman narrated from Anas ibn Malik, Abu Uthman al-Nahdi, Tawus, al-Hasan, Bakr ibn Abd Allah al-Muzani, Thabit, Qatada and others. Shu'ba said: \"I have seen none more truthful than Sulayman al-Taymi. When he narrated from the Prophet, peace and blessings be upon him, his color changed.\" Shu'ba also said: \"The doubt of Ibn Awn and Sulayman al-Taymi is certainty.\"",
            "Yahya ibn Sa'id said: \"I have sat with none who feared Allah more than Sulayman al-Taymi.\" Al-Ijli said: \"Trustworthy, among the best of the people of Basra.\" Ibn Sa'd said: \"One of the striving worshippers, of many hadiths, trustworthy.\" Sufyan said: \"The memorizers of Basra are three: Sulayman al-Taymi, Asim al-Ahwal and Dawud ibn Abi Hind.\" He inclined toward Ali, may Allah be pleased with him; we relate this as it is in the biographical books and pass no judgment on it.",
          ],
        },
        {
          title: "Forty years of fasting every other day",
          paragraphs: [
            "His son Mu'tamir said: \"My father spent forty years fasting one day and breaking the fast the next, and praying the dawn prayer with the ablution of the last night prayer.\" He and his son used to go around the mosques at night, praying in one mosque and then another until morning.",
            "Ruqba ibn Masqala saw his Lord in a dream and heard Him promise a generous reward for Sulayman al-Taymi because he had prayed the dawn prayer with the ablution of the night prayer for forty years. It is the dream of a righteous man, and we relate it as it came.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Sulayman al-Taymi died in Basra in Dhu al-Qa'da, 143 AH. His son Mu'tamir said: \"He died at ninety-seven,\" may Allah have mercy on him. Shu'ba, Sufyan, Hammad ibn Salama, Ibn al-Mubarak, Ibn Uyayna, Yahya al-Qattan and many others narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- dawlatayn ---
  "muawiya": {
    title: "Mu'awiya ibn Abi Sufyan: Scribe of the Revelation",
    plainLesson: { text: "Mu'awiya ibn Abi Sufyan al-Qurashi al-Umawi, scribe of the revelation. Umar appointed him over Syria after the death of his brother Yazid, and Uthman confirmed him. He died in Rajab 60 AH at the age of seventy-seven." },
    lesson: { text: "The life of Mu'awiya ibn Abi Sufyan, from his writing of the revelation to his governorship of Syria.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Mu'awiya ibn Abi Sufyan ibn Harb ibn Umayya al-Qurashi al-Umawi, the noble Companion and scribe of the revelation, may Allah be pleased with him.",
      chapters: [
        {
          title: "Scribe of the revelation",
          paragraphs: [
            "Abd Allah ibn Abbas, may Allah be pleased with them both, said: \"I was playing with the boys when the Prophet, peace and blessings be upon him, called me and said: 'Call Mu'awiya for me,' and he used to write the revelation.\"",
            "His narrations in the Musnad of Baqi ibn Makhlad reached one hundred and sixty-three hadiths, of which al-Bukhari and Muslim agreed on four.",
          ],
        },
        {
          title: "Governor of Syria",
          paragraphs: [
            "Syria had two governors, Abu Ubayda ibn al-Jarrah and Yazid ibn Abi Sufyan. Then Yazid died, and Umar announced his death to his father Abu Sufyan. Abu Sufyan said: \"And whom have you appointed in his place?\" He said: \"Mu'awiya.\" Then Umar put the whole of Syria under Mu'awiya, and Uthman, may Allah be pleased with them both, confirmed him.",
            "Al-Dhahabi said: \"It is enough for you that Umar and then Uthman appointed him over a province that was a frontier, and he governed it and held it in the fullest way, and pleased the people with his generosity and forbearance.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Strife occurred among the Companions, may Allah be pleased with them, and Mu'awiya was one party to it. We relate the reports and do not judge between the Companions in what they exercised their own reasoning.",
            "Al-Layth, Abu Ma'shar and others said: Mu'awiya died in Rajab, 60 AH. It is said in the middle of Rajab, and it is said with eight days remaining of it. He lived seventy-seven years, may Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "al-Suyuti, Tarikh al-Khulafa"],
    },
  },
  "abdul-malik": {
    title: "Abd al-Malik ibn Marwan: The Jurist Caliph",
    plainLesson: { text: "Abd al-Malik ibn Marwan al-Umawi, the jurist caliph, born in 26 AH. He was one of the jurists of Medina before the caliphate, then took control of Iraq, and Ibn al-Zubayr was killed in 72 AH. He died in Shawwal 86 AH." },
    lesson: { text: "The life of Abd al-Malik ibn Marwan, from the jurisprudence of Medina to the unification of the state.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Malik ibn Marwan ibn al-Hakam al-Umawi, the jurist caliph, Abu al-Walid. He was born in 26 AH, and heard from Uthman, Abu Hurayra, Abu Sa'id, Umm Salama and Ibn Umar, may Allah be pleased with them.",
      chapters: [
        {
          title: "Jurist of Medina",
          paragraphs: [
            "Ibn Sa'd said: \"Before the caliphate he was a devout worshipper in Medina.\" Nafi said: \"I saw Medina, and there was no young man in it more resolute, more learned in jurisprudence, more devout, or a better reciter of the Book of Allah than Abd al-Malik.\"",
            "Abu al-Zinad said: \"The jurists of Medina are Sa'id ibn al-Musayyib, Abd al-Malik, Urwa and Qabisa ibn Dhu'ayb.\" Ibn Umar, may Allah be pleased with them both, said: \"Marwan has a son who is a jurist, so ask him.\"",
          ],
        },
        {
          title: "The caliphate",
          paragraphs: [
            "After his father he took Syria and Egypt. Then war occurred between him and Abd Allah ibn al-Zubayr, may Allah be pleased with them both. He killed his brother Mus'ab at the battle of Maskin and took control of Iraq, then sent al-Hajjaj, who killed Ibn al-Zubayr in 72 AH, and the realms were united under Abd al-Malik. We relate this and do not judge between the Companions.",
            "Ibn A'isha said: \"The matter came to Abd al-Malik while the Quran was before him. He closed it and said: 'This is our last meeting.'\" It was said to him: \"Gray hair has come early on you!\" He said: \"How could it not, when I present my mind to the people every Friday?\"",
          ],
        },
        {
          title: "The dinars and his death",
          paragraphs: [
            "Imam Malik said: \"The first to strike dinars was Abd al-Malik.\"",
            "He died in Shawwal 86 AH, a little over sixty years old. Al-Dhahabi said: \"He was one of the men of his age and one of the shrewdest of men.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  "umar-abdulaziz": {
    title: "Umar ibn Abd al-Aziz: The Ascetic Caliph",
    plainLesson: { text: "Umar ibn Abd al-Aziz al-Umawi, the ascetic caliph. His father sent him to Medina to be trained in good conduct. He took the caliphate after Sulayman in 99 AH and died at Dayr Sim'an in Rajab 101 AH, aged thirty-nine and a half." },
    lesson: { text: "The life of Umar ibn Abd al-Aziz, from his training in Medina to a caliphate of justice and asceticism.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Umar ibn Abd al-Aziz ibn Marwan al-Umawi, the ascetic caliph, may Allah have mercy on him. His father Abd al-Aziz ibn Marwan sent him to Medina to be trained in good conduct.",
      chapters: [
        {
          title: "The upbringing of Medina",
          paragraphs: [
            "Anas ibn Malik, may Allah be pleased with him, said: \"After the Messenger of Allah, peace and blessings be upon him, I have not prayed behind an imam whose prayer resembled the Messenger of Allah's more than this imam of yours,\" meaning Umar ibn Abd al-Aziz.",
            "Ibn Umar, may Allah be pleased with them both, used to say: \"If only I knew who this one of the children of Umar is who will fill it with justice as it was filled with injustice and oppression.\"",
          ],
        },
        {
          title: "A caliphate of justice",
          paragraphs: [
            "Sulayman ibn Abd al-Malik died on Friday, the tenth of Safar, 99 AH, and Umar took the caliphate. The keepers of the caliphal mounts came to him asking for fodder and provision for their servants. He said: \"Send them to the cities of Syria to be sold, and put their price in the wealth of Allah. This gray mule of mine is enough for me.\"",
            "Al-Dhahabi said: \"He was of good character and good appearance, of complete intellect, eager for justice by every possible means, of abundant knowledge, a jurist at heart, ascetic despite the caliphate, speaking the truth with few helpers and many governors.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Maslama ibn Abd al-Malik said: \"I went in to visit Umar in his illness and he was wearing a dirty shirt. I said to Fatima bint Abd al-Malik: 'Will you not wash his shirt?' She said: 'By Allah, he has no other shirt.'\"",
            "He died on Friday, with five days remaining of Rajab, 101 AH, at Dayr Sim'an in the land of Homs. He lived thirty-nine and a half years, and Maslama ibn Abd al-Malik prayed over him, may Allah have mercy on them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "al-Suyuti, Tarikh al-Khulafa"],
    },
  },
  "al-mansur": {
    title: "Abu Ja'far al-Mansur: Builder of Baghdad",
    plainLesson: { text: "Abd Allah ibn Muhammad ibn Ali al-Abbasi, Abu Ja'far al-Mansur, the second Abbasid caliph. He sought knowledge in his youth, founded Baghdad, and died in Dhu al-Hijja 158 AH on pilgrimage near Mecca." },
    lesson: { text: "The life of Abu Ja'far al-Mansur, from his seeking of knowledge to the building of Baghdad and his death on pilgrimage.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Muhammad ibn Ali ibn Abd Allah ibn al-Abbas al-Hashimi al-Abbasi, Abu Ja'far al-Mansur. His mother was Salama, a Berber. He was born around 95 AH.",
      chapters: [
        {
          title: "His upbringing",
          paragraphs: [
            "He traveled the horizons, saw the lands and sought knowledge. It is said that in his youth he was nicknamed \"the one who reaches the dust.\"",
            "Al-Dhahabi described him as dark, tall, thin and awe-inspiring, with the grandeur of kingship mixed with the dress of an ascetic.",
          ],
        },
        {
          title: "Builder of Baghdad",
          paragraphs: [
            "He was nicknamed Abu al-Dawaniq (father of the small coins) for his exactness and for holding the craftsmen to account when he founded Baghdad.",
            "He spent money freely in times of frightening events, especially when Muhammad ibn Abd Allah ibn al-Hasan rose against him in Medina and his brother Ibrahim in Basra.",
          ],
        },
        {
          title: "An admonition and his death",
          paragraphs: [
            "One day al-Mansur went up on the pulpit and a man stood and said: \"Commander of the Faithful, remember who you are before Him.\" He said: \"Welcome. You have recalled a mighty matter and warned of a great one. I seek refuge in Allah from being among those of whom it is said, 'Fear Allah,' and pride takes them to sin.\"",
            "He performed Hajj several times, and on the third he died at Bi'r Maymun before entering Mecca. He was buried between al-Hajun and Bi'r Maymun in Dhu al-Hijja, 158 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "harun": {
    title: "Harun al-Rashid: The Caliph Who Fought and Made Pilgrimage",
    plainLesson: { text: "Harun al-Rashid ibn al-Mahdi, made caliph by his father's covenant at the death of his brother al-Hadi in 170 AH. He campaigned and made pilgrimage often and prayed a hundred rak'as each day. He died in Tus in Jumada al-Akhira 193 AH, aged forty-five." },
    lesson: { text: "The life of Harun al-Rashid in campaigns, pilgrimage and worship, and his death in Tus.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Harun al-Rashid, Abu Ja'far ibn al-Mahdi Muhammad ibn al-Mansur al-Abbasi. He became caliph by his father's covenant at the death of his brother al-Hadi, on the night of Saturday, with fourteen nights remaining of Rabi al-Awwal, 170 AH.",
      chapters: [
        {
          title: "The caliphate",
          paragraphs: [
            "Al-Suli said: \"In that night one caliph died, another rose, and another was born,\" for Abd Allah al-Ma'mun was born in it.",
            "Al-Suyuti said: \"He was among the most distinguished caliphs and the greatest kings of the world, frequent in campaigns and pilgrimage.\"",
          ],
        },
        {
          title: "Worship and admonition",
          paragraphs: [
            "It is said that throughout his caliphate he prayed a hundred rak'as every day until he died, and gave a thousand in charity each day. He loved the scholars, honored the sanctities of the religion, and wept over himself and his sins, especially when he was admonished.",
            "Ibn al-Sammak the preacher went in to him and admonished him and made him weep. Al-Fudayl ibn Iyad admonished him once until he sobbed in his weeping. When news of the death of Ibn al-Mubarak reached him he grieved for him and sat for condolences.",
          ],
        },
        {
          title: "Pilgrimage and death",
          paragraphs: [
            "He performed Hajj in 173 AH and again the next year, and in 186 AH he made Hajj with his two sons al-Amin and al-Ma'mun and enriched the people of the two Sanctuaries.",
            "He died on campaign in Khorasan on the third of Jumada al-Akhira, 193 AH. His grave is in Tus. He lived forty-five years, and his son Salih prayed over him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "al-Suyuti, Tarikh al-Khulafa"],
    },
  },
  "al-mamun": {
    title: "Al-Ma'mun: Knowledge, Conquests and the Inquisition",
    plainLesson: { text: "Al-Ma'mun Abd Allah ibn Harun al-Rashid, born in 170 AH. He cared for the sciences and the translation of the books of the ancients, proclaimed the view that the Quran is created and tested the scholars. He died at al-Badandun in Rajab 218 AH and was buried in Tarsus." },
    lesson: { text: "The life of al-Ma'mun in knowledge, campaigns and the inquisition over the claim that the Quran is created.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Ma'mun Abd Allah, Abu al-Abbas ibn al-Rashid, born on the night of Friday in the middle of Rabi al-Awwal, 170 AH. His mother Maraajil died in childbirth with him.",
      chapters: [
        {
          title: "Seeking knowledge",
          paragraphs: [
            "He studied knowledge in his youth and heard hadith from his father, Hushaym, Abbad ibn al-Awwam, Yusuf ibn Atiyya, Abu Mu'awiya al-Darir and Isma'il ibn Ulayya.",
            "He studied literature, history and the sciences of the ancients, ordered their books to be translated into Arabic, and set up an observatory on Mount Damascus.",
          ],
        },
        {
          title: "The state and the conquests",
          paragraphs: [
            "Allegiance to him as caliph was called for at the end of 195 AH. When al-Amin was killed, the people gathered around him, and he appointed al-Hasan ibn Sahl over Iraq.",
            "He campaigned against the Romans and besieged Lu'lu'a for a hundred days, and in 218 AH he built Tuwana beyond Tarsus and conquered several fortresses.",
          ],
        },
        {
          title: "The inquisition and his death",
          paragraphs: [
            "He called to the view that the Quran is created and was extreme in the inquisition. Al-Dhahabi said after mentioning it: \"We ask Allah for safety.\"",
            "He died on Thursday, with twelve days remaining of Rajab, 218 AH, at forty-eight years old, at al-Badandun at the far end of the Roman lands. His son al-Abbas carried him and buried him in Tarsus.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "al-Suyuti, Tarikh al-Khulafa"],
    },
  },
  // --- hadith2 ---
  "shuba-hajjaj": {
    title: "Shu'ba ibn al-Hajjaj: Commander of the Faithful in Hadith",
    plainLesson: { text: "Shu'ba ibn al-Hajjaj al-Wasiti and then al-Basri, Commander of the Faithful in hadith and the first to criticize and declare reliable. He was a worshipper, austere and generous. He died in 160 AH." },
    lesson: { text: "The life of Shu'ba: his seeking of hadith, his strictness in criticism, his worship, his generosity, his fear of hadith and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Shu'ba ibn al-Hajjaj ibn al-Ward, the imam and memorizer, Abu Bistam al-Azdi al-Ataki, their client, al-Wasiti, scholar and shaykh of the people of Basra. He settled in Basra from childhood, saw al-Hasan al-Basri and took questions from him. He was born in 80 AH, was one of the vessels of knowledge, and no one in his time went ahead of him in hadith.",
      chapters: [
        {
          title: "Commander of the Faithful in hadith",
          paragraphs: [
            "Al-Dhahabi said: \"Abu Bistam was an imam, firm, an authority, a critic, a master assessor, righteous, ascetic, content with bare sustenance, a leader in knowledge and action, without a peer. He was the first to criticize and declare reliable, and Yahya ibn Sa'id al-Qattan, Abd al-Rahman ibn Mahdi and a group took this discipline from him.\" Sufyan al-Thawri used to defer to him and honor him and say: \"Shu'ba is the Commander of the Faithful in hadith.\"",
            "Al-Shafi'i said: \"Were it not for Shu'ba, hadith would not be known in Iraq.\" Yahya ibn Ma'in said: \"Shu'ba is the imam of the God-fearing.\" Ahmad ibn Hanbal said: \"Shu'ba was a community by himself in this field.\" Abu Zayd al-Ansari said: \"Are the scholars anything but a branch (shu'ba) from Shu'ba?\" Al-Hakim mentioned that he heard from four hundred shaykhs of the Followers, and al-Mizzi named three hundred shaykhs for him.",
          ],
        },
        {
          title: "His strictness with narrators",
          paragraphs: [
            "Shu'ba used to watch Qatada's mouth, and when he said \"I heard\" or \"he informed me\" he would memorize it, otherwise he left it. He said: \"That I fall from the sky and be cut to pieces is dearer to me than that I commit tadlis.\" He said: \"That I come and have my neck struck is dearer to me than that I narrate from Abu Harun al-Abdi.\" He said: \"That I fall from the sky is dearer to me than that I say 'al-Hakam said' about something I did not hear from him.\" Al-Dhahabi said: \"This, by Allah, is scrupulousness.\"",
            "Ibn Mahdi asked him: \"Whose narration do you abandon?\" He said: \"One who narrates from the well-known narrators much that is unknown, or makes many errors, or persists in an error that others agree on and does not doubt himself when they agree against him, or a man accused of lying. As for the rest of the people, narrate from them.\" He used to say: \"Every hadith in which there is no 'I heard' is vinegar and greens.\"",
            "He used to seek the ruler's help against anyone who lied in hadith, and would say to someone unqualified: \"Do not narrate, or I will seek the ruler's help against you.\" He was seen in a dream after his death and was asked: \"Which deed did you find hardest for you?\" He said: \"Leniency with narrators.\"",
          ],
        },
        {
          title: "His worship, asceticism and generosity",
          paragraphs: [
            "Abu Bahr al-Bakrawi said: \"I have seen none more devoted to worship of Allah than Shu'ba. He worshipped Allah until his skin dried on his bone and turned black.\" Umar ibn Harun said: \"Shu'ba used to fast all year.\" Abu Qatan said: \"I never saw Shu'ba bow without thinking he had forgotten, nor sit between the two prostrations without thinking he had forgotten.\" Ibn Mahdi said: \"I have not seen anyone more austere than Shu'ba.\"",
            "Yahya al-Qattan said: \"Shu'ba was one of the most tender of people, giving the beggar what he could.\" Al-Nadr ibn Shumayl said: \"I have not seen anyone more merciful to the poor than Shu'ba.\" If a beggar stood up in his session he would not narrate until the man was given something or someone guaranteed it. Sulayman ibn al-Mughira came to him weeping and said: \"My donkey died, and Friday has gone from me, and my needs.\" He said: \"How much did you buy it for?\" He said: \"Three dinars.\" Shu'ba said: \"I have three dinars and, by Allah, I own nothing else,\" and handed them to him.",
            "Al-Mahdi gave him thirty thousand dirhams and he distributed them, and granted him a thousand jaribs of land in Basra. He came to Basra and found nothing that was pleasant to him, and left it. He used to say: \"When you see an inkwell in a man's house, have mercy on him, and if you have something in your sleeve, feed him.\"",
          ],
        },
        {
          title: "His fear of hadith and his death",
          paragraphs: [
            "Abu Qatan said: \"I heard Shu'ba say: 'Nothing is more fearful to me, as a cause of my entering the Fire, than hadith.'\" He said: \"I wish I were a bath-stoker and had never known hadith.\" He used to say to the hadith people: \"The further you advance in hadith, the further you fall behind in the Quran.\" Al-Dhahabi said: \"Everyone who examines himself closely on the soundness of his intention in seeking knowledge fears such a thing, and wishes to escape with nothing for or against him.\"",
            "He instructed his son Sa'd that when he died he should wash his books, and he washed them. Al-Dhahabi said: \"More than one person has done this, by washing, burning or burying, for fear that they would fall into the hands of some weak person who would add to them or change them.\" When news of his death reached Sufyan al-Thawri he said: \"Hadith has died.\"",
            "They agreed that Shu'ba died in 160 AH in Basra, it is said in Rajab, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdurrahman-mahdi": {
    title: "Abd al-Rahman ibn Mahdi: Master of the Memorizers",
    plainLesson: { text: "Abd al-Rahman ibn Mahdi al-Basri, the imam, critic and master of the memorizers. Ibn al-Madini said: \"I have not seen anyone more knowledgeable in hadith than he.\" He died in 198 AH." },
    lesson: { text: "The life of Abd al-Rahman ibn Mahdi: his seeking of hadith, the testimony of the imams for him, his method of criticism, his worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Rahman ibn Mahdi ibn Hassan, the imam, critic, and excellent master of the memorizers, Abu Sa'id al-Anbari, their client, al-Basri. He was born in 135 AH and began this discipline when he was thirteen or so.",
      chapters: [
        {
          title: "One whose equal I do not know",
          paragraphs: [
            "Ibn Mahdi heard from Sufyan al-Thawri, Shu'ba, Malik, Hammad ibn Salama, Abd al-Aziz ibn al-Majishun and countless others. Ibn al-Mubarak and Ibn Wahb, who were among his shaykhs, narrated from him, as did Ahmad, Ali ibn al-Madini, Yahya ibn Ma'in, Ishaq, Abu Ubayd and a throng too many to count.",
            "Al-Shafi'i said: \"I do not know his equal in this field.\" Ali ibn al-Madini said: \"If I were taken and made to swear between the Corner and the Station, I would swear by Allah that I have never seen anyone more knowledgeable in hadith than Abd al-Rahman ibn Mahdi.\" Ahmad ibn Hanbal said: \"Abd al-Rahman is trustworthy, chosen, righteous, a Muslim, from the mines of truthfulness,\" and said: \"When Abd al-Rahman narrates from a man, he is trustworthy.\" Muhammad ibn Abi Bakr al-Muqaddami said: \"An imam, firm, more firm than Yahya ibn Sa'id and more exact than Waki'.\"",
          ],
        },
        {
          title: "His method of criticism",
          paragraphs: [
            "Ibn Mahdi said: \"It is not permissible for a man to be an imam until he knows what is sound from what is not.\" He said: \"Knowing hadith is an inspiration.\" He said: \"That I know the defect of one hadith is dearer to me than that I gain ten hadiths.\" Nu'aym ibn Hammad asked him: \"How do you recognize the liar?\" He said: \"As the doctor recognizes the madman.\" He said: \"I never abandoned a man's hadith but I prayed for him and named him.\"",
            "He said: \"One is not an imam in knowledge who narrates everything he hears, nor one who narrates from everyone, nor one who narrates the irregular.\" He said: \"If I could take back what is behind me in my affair, I would write the explanation of the hadith alongside it, and I would go to Medina to look at the books of people I heard from.\" He said: \"After the Book of Allah, we know no book in Islam more sound than the Muwatta of Malik.\"",
            "Ibn Hibban said: \"Two men were among the people who searched most deeply into the affairs of the hadith narrators and abandoned the weak and the discarded most, together with devotion to the religion, intense scrupulousness and understanding of the sunnahs: Yahya ibn Sa'id al-Qattan and Abd al-Rahman ibn Mahdi.\" Yazid ibn Harun said: \"I fell between two lions, Abd al-Rahman ibn Mahdi and Yahya al-Qattan.\"",
          ],
        },
        {
          title: "His memory and his session",
          paragraphs: [
            "Ubayd Allah al-Qawariri said: \"Abd al-Rahman dictated twenty thousand hadiths to me from memory.\" Muhammad ibn Yahya al-Dhuhli said: \"I never saw a book in Abd al-Rahman ibn Mahdi's hand,\" meaning he narrated from memory. He was asked: \"Which is dearer to you: that a sin be forgiven you, or that you memorize a hadith?\" He said: \"That I memorize a hadith.\"",
            "Ahmad ibn Sinan said: \"No one spoke in Abd al-Rahman's session, no pen was sharpened, no one smiled and no one stood up, as though birds were on their heads, or as though they were in prayer. If he saw any of them smile or speak, he would put on his sandals and leave.\" Waki' and Abd al-Rahman met in the Sanctuary after the night prayer and stood together until they heard the call to dawn prayer.",
          ],
        },
        {
          title: "His worship and humility",
          paragraphs: [
            "Ali ibn al-Madini said: \"Abd al-Rahman's daily portion each night was half the Quran.\" After his death a man went in to his wife and saw a dark spot in the direction of prayer. She said: \"That is Abd al-Rahman's resting place. He used to pray at night, and when sleep overcame him he put his forehead on it.\" One night he stood in prayer the whole night, and when dawn broke he threw himself on the bed until the sun rose and did not pray the dawn prayer on time. He put it upon himself not to place anything between himself and the ground for two months, and his thighs became sore.",
            "He said: \"If I did not dislike that Allah be disobeyed, I would wish that no one in the city be left without backbiting me. What is sweeter than a good deed that a man finds in his record that he never did?\" He used to perform Hajj every year, and a brother of his entrusted him with his orphans. He stayed with them and said: \"I have been tested with these orphans, and I borrowed four hundred dinars from Yahya ibn Sa'id that I needed for the benefit of their land.\"",
            "He said: \"The trial of hadith is greater than the trial of wealth and children.\" He said: \"It is,\" meaning the passion for seeking hadith, \"only like the play of pigeons and the butting of rams.\" Al-Dhahabi said: \"He spoke truly, by Allah, except for the one who seeks Allah by it, and they are few.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Mahdi died in Basra in Jumada al-Akhira, 198 AH, may Allah have mercy on him. At the end of his life he had traveled from Basra and narrated in Isfahan. Abu Nu'aym gave him a very long biography in al-Hilya.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "waki-jarrah": {
    title: "Waki' ibn al-Jarrah: Hadith Scholar of Iraq",
    plainLesson: { text: "Waki' ibn al-Jarrah al-Kufi, hadith scholar of Iraq. Ahmad ibn Hanbal said: \"I have not seen anyone who retained knowledge more or memorized more.\" He died returning from Hajj, at Fayd, in 197 AH." },
    lesson: { text: "The life of Waki' ibn al-Jarrah: his seeking of hadith with al-A'mash, his memory, his worship, his refusing the judgeship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Waki' ibn al-Jarrah ibn Malih, the imam and memorizer, hadith scholar of Iraq, Abu Sufyan al-Ru'asi al-Kufi. He was born in 129 AH and busied himself with knowledge in childhood. His father was the overseer of the public treasury in Kufa.",
      chapters: [
        {
          title: "With al-A'mash",
          paragraphs: [
            "Waki' heard from Hisham ibn Urwa, al-A'mash, Isma'il ibn Abi Khalid, Ibn Awn, Ibn Jurayj, al-Awzai, Sufyan and Shu'ba and a great many others. Al-Thawri narrated from him, though he was among his shaykhs, as did Ibn al-Mubarak, Ibn Mahdi, Ahmad, Ibn Ma'in and the sons of Abi Shayba. Al-Qa'nabi said: \"We were with Hammad ibn Zayd, and when Waki' went out they said: 'That is the narrator of Sufyan.' Hammad said: 'If you like, I will say he outweighs Sufyan.'\"",
            "Waki' related his story with al-A'mash. He said: \"I came to al-A'mash and said: 'Narrate to me.' He said: 'What is your name?' I said: 'Waki'.' He said: 'A noble name. I think you will have news. Where do you stay in Kufa?' I said: 'With Banu Ru'as.' He said: 'Where is that from the house of al-Jarrah ibn Malih?' I said: 'That is my father, and he was over the treasury.' He said: 'Go and bring me my allowance, and come and I will narrate five hadiths to you.' I went to my father and told him, and he said: 'Take half the allowance, and when he narrates the five to you, take the other half.' I brought him half his allowance and he dictated two hadiths to me. I said: 'You promised me five.' He said: 'Where are all the dirhams? I think your father ordered you to do this, and did not know that al-A'mash is seasoned and has seen battles. Go and bring me the rest.' I came to him and he narrated five to me, and every month I brought him his allowance and he narrated five hadiths to me.'\"",
          ],
        },
        {
          title: "Memorizer of Iraq",
          paragraphs: [
            "Ahmad ibn Hanbal said: \"I have not seen anyone who retained knowledge more or memorized more than Waki'.\" He said: \"I have never seen the like of Waki' in knowledge, memory, chains of transmission and chapters, together with humility and scrupulousness.\" Yahya ibn Ma'in said: \"Waki' in his time is like al-Awzai in his time,\" and said: \"I have not seen a better memorizer than Waki'.\" Ibn Ammar said: \"In Kufa in the time of Waki' there was none more learned in jurisprudence or hadith than he.\"",
            "Ali ibn Khashram said: \"I never saw a book in Waki's hand; it was only memory. I asked him about the remedies for memory and he said: 'Leaving sins. I have tried nothing like it for memory.'\" Ibn al-Madini said: \"The most reliable of the companions of Sufyan al-Thawri are Ibn Mahdi, al-Qattan and Waki'.\" Abu Dawud said: \"Waki' is the better memorizer, Abd al-Rahman the more exact.\" Al-Dhahabi said: \"They are two equal imams.\"",
          ],
        },
        {
          title: "His worship and humility",
          paragraphs: [
            "Ahmad ibn Abi al-Hawari said: \"Of those I have met, I have not seen anyone more humble than Waki'.\" Yahya ibn Aktham said: \"I accompanied Waki' at home and on journey, and he used to fast all year and complete the Quran every night.\" Al-Dhahabi said: \"This is worship that one bows to, but from an imam like him of the people of the narrations, it is the less preferable, for the Prophet's prohibition of fasting all year is sound, and the religion is ease, and following the sunnah is better. May Allah be pleased with Waki'.\"",
            "He would not sleep until he had read his portion each night, a third of the Quran, then would stand in the last part of the night and recite the mufassal, then sit and make istighfar until dawn. He was seen reading in the book of asceticism, and when he reached the hadith \"Be in this world as if you were a stranger or a traveler,\" he put the book down, got up and did not narrate, and did so for three days. He used to say: \"If I knew that prayer was better than hadith I would not narrate to you.\"",
            "Al-Dhahabi mentioned that he drank the nabidh of Kufa on an interpretation, and said: \"If he had left it out of scrupulousness, it would have been better for him, for whoever guards against doubtful things has cleared himself in his religion and honor. Everyone's words are taken and left, so there is no model in a scholar's error, and he is not rebuked for what he did by his own reasoning. We ask Allah for forgiveness.\"",
          ],
        },
        {
          title: "His refusal of the judgeship and his death",
          paragraphs: [
            "Al-Rashid offered him the judgeship and he said: \"Commander of the Faithful, I am an old man, one of my eyes is gone and the other is weak.\" Ahmad ibn Hanbal said: \"Waki' was a friend of Hafs ibn Ghiyath, and when he took the judgeship he shunned him.\" Waki' said: \"Whoever seeks hadith as it came is a man of sunnah, and whoever seeks it to strengthen his opinion is a man of innovation.\"",
            "Waki' fell ill and they went in to him, and he said: \"Sufyan came to me and gave me glad tidings of his neighborhood, so I am hastening to him.\" Abu Hisham al-Rifa'i said: \"Waki' died in 197 AH on the day of Ashura and was buried at Fayd, returning from Hajj.\" Al-Dhahabi said: \"He lived sixty-eight years, less a month or two, may Allah have mercy on him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hammad-salama": {
    title: "Hammad ibn Salama: Shaykh of Islam",
    plainLesson: { text: "Hammad ibn Salama al-Basri, the imam and model, shaykh of Islam, the most knowledgeable of people about Thabit al-Bunani. He was severe against the people of innovation, and died in 167 AH." },
    lesson: { text: "The life of Hammad ibn Salama: his knowledge of Thabit, the testimony of the imams for him, his worship and scrupulousness, what al-Dhahabi said of his memory, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hammad ibn Salama ibn Dinar, the imam, model and shaykh of Islam, Abu Salama al-Basri the grammarian and cloth merchant, client of the family of Rabi'a ibn Malik, and the nephew (sister's son) of Humayd al-Tawil.",
      chapters: [
        {
          title: "His knowledge and his shaykhs",
          paragraphs: [
            "Hammad heard from Ibn Abi Mulayka, who was his oldest shaykh, Anas ibn Sirin, Thabit al-Bunani, Qatada, his uncle Humayd, Ayyub al-Sakhtiyani, Yunus ibn Ubayd, Amr ibn Dinar, Abu al-Zubayr and many others. Ibn Jurayj, Ibn al-Mubarak, Yahya al-Qattan, Ibn Mahdi, Affan, al-Qa'nabi and a great many narrated from him. He took the letters of recitation from Asim and Ibn Kathir.",
            "Wuhayb ibn Khalid said: \"Hammad ibn Salama is our master and our most learned.\" Ahmad ibn Hanbal said: \"The most knowledgeable of people about Thabit al-Bunani is Hammad ibn Salama, and he is the most reliable of them on Humayd al-Tawil.\" Ibn Ma'in said: \"Trustworthy.\" Ali ibn al-Madini said: \"In my view he is an authority, and the most knowledgeable of people about Thabit al-Bunani and Ammar ibn Abi Ammar.\" Al-Dhahabi said: \"He was an ocean among the oceans of knowledge, and besides his leadership in hadith he was a great imam in Arabic, an eloquent jurist, a leader in the sunnah and an author.\" Yunus said: \"From Hammad ibn Salama I learned Arabic.\"",
          ],
        },
        {
          title: "What al-Dhahabi said of his memory",
          paragraphs: [
            "Al-Dhahabi said: \"He has some errors given the breadth of what he narrated, and he is truthful and an authority, if Allah wills, though not in exactness like Hammad ibn Zayd.\" He mentioned that al-Bukhari avoided recording his hadith except one hadith in the chapter on softening the heart, and that Muslim narrated from him among the main sources through Thabit and Humayd because he was expert in them, and that his hadith did not fall below the rank of hasan. Ahmad said: \"When you see a man disparaging Hammad ibn Salama, suspect his Islam, for he was severe against the people of innovation.\"",
            "Ahmad ibn Hanbal said: \"Hammad ibn Salama is among the trustworthy ones in our view, and every day we only increase in insight about him.\" As for what was said about poor memory after he grew old, one should be careful where he differs from the trustworthy, and this is from the type of care the imams followed.",
          ],
        },
        {
          title: "His worship and scrupulousness",
          paragraphs: [
            "Abd al-Rahman ibn Mahdi said: \"If Hammad ibn Salama were told 'You will die tomorrow,' he could not have added anything to his deeds.\" Musa ibn Isma'il al-Tabudhaki said: \"If I told you that I never saw Hammad ibn Salama laugh, I would be telling the truth. He was always occupied, either narrating, or reading, or glorifying Allah, or praying; he had divided the day among these.\" Affan said: \"I have seen one who worshipped more than Hammad ibn Salama, but I have not seen anyone more constant in good, reading the Quran and working for Allah.\"",
            "He would not narrate until he had read a hundred verses from the mushaf. He said: \"Whoever seeks hadith for other than Allah is tricked.\" Hammad ibn Zayd said: \"We did not see anyone learning with a pure intention but Hammad ibn Salama.\" A man from China came to him with a gift, and Hammad said to him: \"If I accept it I will not narrate a hadith to you, and if I do not accept it I will narrate to you.\" He said: \"Do not accept it, and narrate to me.\" He used to sell in his market, and when he gained a grain or two he would tie his bag and sell nothing more.",
          ],
        },
        {
          title: "His fear of Allah and his death",
          paragraphs: [
            "Hammad ibn Salama visited Sufyan al-Thawri, and Sufyan said: \"Abu Salama, do you think Allah will forgive one like me?\" Hammad said: \"By Allah, if I were given the choice between Allah reckoning with me and my parents reckoning with me, I would choose Allah's reckoning, because Allah is more merciful to me than my parents.\" He said: \"A man is made heavy until he becomes light.\"",
            "He said: \"It was never my concern to narrate, until I saw Ayyub al-Sakhtiyani in a dream and he said to me: 'Narrate, for the people accept.'\" Yunus ibn Muhammad al-Mu'addib said: \"Hammad ibn Salama died while praying in the mosque.\"",
            "Hammad ibn Salama died on a Tuesday in Dhu al-Hijja, 167 AH, at seventy-six years of age, and Ishaq ibn Sulayman prayed over him, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- ibad ---
  "tawus": {
    title: "Tawus ibn Kaysan: Scholar of Yemen",
    plainLesson: { text: "Tawus ibn Kaysan al-Yamani, one of the senior companions of Ibn Abbas, of whom Ibn Abbas thought that he was among the people of Paradise. He did not sleep at the hour before dawn and returned the gifts of governors. He died in Mecca during the pilgrimage season in 106 AH." },
    lesson: { text: "The life of Tawus: his companionship with Ibn Abbas, his worship, his scrupulousness and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Tawus ibn Kaysan, the jurist and model, scholar of Yemen, Abu Abd al-Rahman, of Persian origin, from the sons of the Persians whom Khosrow equipped to take Yemen, and then a Yemeni of al-Janad and a memorizer. He was born in the state of Uthman or before, and is an authority by agreement, and his hadith is in the main collections of Islam.",
      chapters: [
        {
          title: "One of the Senior Companions of Ibn Abbas",
          paragraphs: [
            "Tawus heard from Zayd ibn Thabit, Aisha, Abu Hurayra, Zayd ibn Arqam and Ibn Abbas, and stayed with Ibn Abbas for a time and is counted among the senior members of his circle. Ata ibn Abi Rabah narrated from Ibn Abbas that he said: I think Tawus is among the people of Paradise.",
            "Qays ibn Sa'd said: Among us he is like Ibn Sirin among the people of Basra. Ata, Mujahid, Ibn Shihab, Amr ibn Dinar and many others narrated from him.",
          ],
        },
        {
          title: "Does Anyone Sleep at the Hour Before Dawn?",
          paragraphs: [
            "A lion held up the people one night on the pilgrimage road, and people jostled one another. When the hour before dawn came, it left them, so they stopped and slept, while Tawus stood in prayer. A man said to him: Will you not sleep? He said: Does anyone sleep at the hour before dawn?",
            "He once passed some heads that had been brought out and fainted, and whenever he saw those roasted heads he would not eat dinner that night. A man with him heard a raven croak and said: Good. Tawus said: What good or ill is there in this? Do not keep company with me.",
          ],
        },
        {
          title: "A Purse the Spider Built Over",
          paragraphs: [
            "A governor sent Tawus seven hundred dinars, or five hundred, and he refused to take them, so the messenger threw them into the window niche of the house and left. Later word reached them of something Tawus did that they disliked and they asked for the money back. Tawus said: I took nothing from him. Then he looked where it had been put, reached out, and the purse had a spider's web built over it.",
            "Umar ibn Abd al-Aziz said to Tawus: Take your need to the Commander of the Believers, meaning Sulayman ibn Abd al-Malik. He said: I have no need of him. Umar was amazed at that. Ibrahim ibn Maysara swore, facing the Kaaba: I have never seen anyone to whom the noble and the lowly were equal in rank except Tawus.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Tawus died, may God have mercy on him, in Mecca during the pilgrimage season, or at Muzdalifa or Mina according to other reports, in the year 106. Whoever claims his grave is at Ba'labakk does not know what he is saying.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "muhammad-wasi": {
    title: "Muhammad ibn Wasi': The Bereaved Mother of Basra",
    plainLesson: { text: "Muhammad ibn Wasi' al-Azdi al-Basri, the godly imam. When it was asked who was the best of the people of Basra, the answer was Muhammad ibn Wasi'. He refused to be a judge even if flogged, and his face looked like that of a bereaved mother from fear of God. He died in 123 AH." },
    lesson: { text: "The life of Muhammad ibn Wasi': his awe of God, his scruples about judging, his trial in jihad and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn Wasi' ibn Jabir al-Azdi al-Basri, the godly imam and model Abu Bakr. He narrated from Anas ibn Malik, Mutarrif ibn al-Shikhkhir, Muhammad ibn Sirin and others, but narrated little, with some fifteen hadiths.",
      chapters: [
        {
          title: "The Best of the People of Basra",
          paragraphs: [
            "Ibn Shawdhab said: Muhammad ibn Wasi' had no outward display of worship, and giving rulings was left to others, yet when it was asked who was the best of the people of Basra, the answer was Muhammad ibn Wasi'. Sulayman al-Taymi said: There is no one whose record I would rather meet God with than Muhammad ibn Wasi'. Mu'tamir reported from his father: I have never seen anyone more humble than Muhammad ibn Wasi'.",
            "Ja'far ibn Sulayman said: Whenever I found hardness in my heart, I would go in the morning and look at the face of Muhammad ibn Wasi', which was like that of a bereaved mother. al-Hasan said to Muhammad ibn Wasi': Adornment of the reciters. Matar al-Warraq said: We will stay well as long as our elders remain: Malik ibn Dinar, Thabit al-Bunani and Muhammad ibn Wasi'.",
          ],
        },
        {
          title: "He Refused the Judgeship",
          paragraphs: [
            "The governor Malik ibn al-Mundhir called Muhammad ibn Wasi' and said: Sit as judge. He refused, and the governor repeated it and said: You will sit or I will flog you three hundred lashes. He said: If you do, you are empowered, and the humiliation of this world is better than the humiliation of the next.",
            "The governor of Basra distributed money among its reciters and Malik ibn Dinar took some. Ibn Wasi' said to him: You accepted their gifts? He said: Ask my companions. They said: Abu Bakr, he bought slaves with it and freed them. He said: I ask you by God, shall I accept him right now as he was? He said: By God, no. Malik is only a donkey. God is worshipped only by one like Muhammad ibn Wasi'.",
          ],
        },
        {
          title: "His Finger on the Right Wing",
          paragraphs: [
            "When Qutayba ibn Muslim drew up his ranks against the Turks and was alarmed at their numbers, he asked about Muhammad ibn Wasi'. It was said: That is he on the right wing, bent over his bow, pointing his finger toward the sky. He said: That finger is dearer to me than a hundred thousand famous swords and fresh young men.",
            "Ibn Wasi' said: If sins had a smell, no one would sit with me. He said: When a servant turns to God with his heart, God turns the hearts of His servants toward him. He said: A small deed along with scrupulous piety is enough in supplication. He was asked: How are you this morning? He said: My end is near, my hope far, and my deeds bad. He used to pray at night on the camel litter, seated, nodding. It is narrated that a man may weep for twenty years while his wife is with him and does not know.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibn Wasi' said while dying: My brothers, do you know where I am being taken? By God, to the Fire, unless God pardons me. Muhammad ibn Wasi' died, may God have mercy on him, in the year 123, or 127 according to another report.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "malik-dinar": {
    title: "Malik ibn Dinar: A Banner of the Righteous",
    plainLesson: { text: "Malik ibn Dinar al-Basri, a banner of the righteous scholars, who copied copies of the Quran and ate from his wages. Sulayman al-Taymi said: I have not met anyone more ascetic than Malik ibn Dinar. He died in 127 AH." },
    lesson: { text: "The life of Malik ibn Dinar: his asceticism, his earning by copying the Quran, his sayings and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Malik ibn Dinar, a banner of the righteous scholars, counted among the reliable Tabi'in and among the notable copyists of the Quran, Abu Yahya al-Basri. His father Dinar was among the captives of Sijistan. He heard from Anas ibn Malik and those after him, and narrated from al-Hasan al-Basri, Muhammad ibn Sirin and al-Qasim ibn Muhammad.",
      chapters: [
        {
          title: "He Copied the Quran and Ate from His Wage",
          paragraphs: [
            "Malik ibn Dinar used to copy the Quran in four months and leave his wage with the grocer and eat from it. Jabir ibn Zayd came in on him while he was writing and said: Malik, do you have no work other than this, copying the Book of God? He said: By God, it is lawful earning.",
            "His seasoning each year was two small coins of salt. He said: I wish my provision were in a pebble I could suck on, seeking nothing else until I die. He said: A year comes upon me in which I eat no meat except from my sacrifice on the day of sacrifice. He said: I mixed my flour with ash and grew too weak to pray.",
          ],
        },
        {
          title: "The Most Ascetic of People",
          paragraphs: [
            "Sulayman al-Taymi said: I have not met anyone more ascetic than Malik ibn Dinar. Malik said: Since I came to know people I have not rejoiced in their praise nor disliked their blame, because the one who praises them goes too far and the one who blames them goes too far. He said: When a scholar learns knowledge in order to act, it humbles him, and when he learns it not to act, it only increases his pride.",
            "He said: The people of this world have left it without tasting the best thing in it. It was asked: What is it? He said: Knowing God Most High. He said: If I could, I would not sleep, for fear that punishment descends. O people, the Fire, the Fire!",
          ],
        },
        {
          title: "We Stole from Him",
          paragraphs: [
            "A thief entered Malik's house and found nothing to take. Malik called to him: You found nothing of this world, so do you want something of the next? He said: Yes. He said: Make ablution and pray two units. He did, then sat and left for the mosque. Malik was asked about him and said: He came to steal and we stole him.",
            "al-Muhallab passed by Malik strutting, and Malik said: Do you not know that this is a gait God dislikes except between two battle lines? al-Muhallab said: Do you not know me? He said: I do. Your beginning is a putrid drop, your end a filthy carcass, and between the two you carry filth. al-Muhallab was humbled and said: Now you have truly known me.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Malik ibn Dinar died, may God have mercy on him, in the year 127. Ibn al-Madini said: the year 130.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-hazim": {
    title: "Abu Hazim: Shaykh of Medina",
    plainLesson: { text: "Abu Hazim Salama ibn Dinar al-Madini, preacher and shaykh of Medina. Ibn Khuzayma said: There was none like him in his time. It is established that he heard from no Companion except Sahl ibn Sa'd. He died in 133 AH." },
    lesson: { text: "The life of Abu Hazim: his preaching, his sayings on asceticism and knowledge, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Hazim Salama ibn Dinar, the imam, model and preacher, shaykh of the Prophet's city, al-Makhzumi by allegiance, al-A'raj, the storyteller and ascetic. He was born in the days of Ibn al-Zubayr and Ibn Umar, and narrated from Sahl ibn Sa'd, Sa'id ibn al-Musayyib, Umm al-Darda and others.",
      chapters: [
        {
          title: "He Heard from Sahl ibn Sa'd",
          paragraphs: [
            "Abu Hazim's son was asked: Did your father hear from Abu Hurayra? He said: Whoever told you that my father heard from any Companion other than Sahl ibn Sa'd has lied. He narrated from Ibn Umar and Abd Allah ibn Amr ibn al-As, but that is interrupted.",
            "Ibn Ma'in, Ahmad and Abu Hatim held him reliable, and Ibn Khuzayma said: Reliable, and there was none like him in his time. Ibn Shihab, Malik, Hammad ibn Salama, Hammad ibn Zayd and many others narrated from him, and his hadith is in the six books.",
          ],
        },
        {
          title: "From His Preaching",
          paragraphs: [
            "Abu Hazim said: I am a preacher, and I see no place for it, and I want only myself. He said: Do not be a scholar until you have three qualities: do not wrong anyone above you, do not despise anyone below you, and do not take worldly gain for your knowledge.",
            "He said: Whatever you would like to have with you in the next life, leave it today. He said: Look at every deed you would hate to die in the middle of, and leave it, then it will not harm you when you die. He said: A little of this world distracts from much of the next. He said: What is this world? What has passed of it is a dream, and what remains of it is wishes.",
          ],
        },
        {
          title: "God's Favor in What He Withheld from Me",
          paragraphs: [
            "Abu Hazim said: God's favor in what He withheld from me of this world is greater than His favor in what He gave me of it, because I saw that He gave it to people and they perished. He said: Kings have no friend, the envious have no rest, and looking at consequences is what makes minds fertile. Sufyan went over these words with al-Zuhri, who said: Abu Hazim was our neighbor and I never thought he could say such a thing.",
            "He said: Do not oppose any man or set yourself against him until you look at his inner state between him and God. If he has a good inner state, God would not abandon him because of your enmity, and if he has a bad one, his evils are enough for you. He said: The ill-natured person's own self suffers most from him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abu Hazim died, may God have mercy on him, in the year 133, as al-Fallas and al-Tirmidhi said. It is also said 135, or 140, or 144.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "amir-abd-qays": {
    title: "Amir ibn Abd Qays: Monk of This Community",
    plainLesson: { text: "Amir ibn Abd Qays al-Basri, an ascetic of the Tabi'in, of whom Ka'b al-Ahbar said: This is the monk of this community. He taught people the Quran, prayed all day and served his companions on campaign. He died in the time of Mu'awiya." },
    lesson: { text: "The life of Amir ibn Abd Qays: his worship, his withdrawal, his service on campaign and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amir ibn Abd Qays al-Tamimi al-Anbari al-Basri, the model, friend of God and ascetic Abu Abd Allah, known as Ibn Abd Qays. He narrated from Umar and Salman (may God be pleased with them), though he narrated little. al-Ijli said: He was reliable, one of the devout of the Tabi'in.",
      chapters: [
        {
          title: "The Monk of This Community",
          paragraphs: [
            "Ka'b al-Ahbar saw him and said: This is the monk of this community. Amir used to say: Who wants to be taught recitation? People would come to him and he would teach them the Quran, then he would stand and pray until noon, then pray until the afternoon, then teach people until sunset, then pray between the two evening prayers, then go home and eat a loaf and sleep lightly, then rise for his prayer, then eat a loaf before dawn and go out.",
            "He was told: You spend the night outside. Are you not afraid of lions? He said: I am ashamed before my Lord to fear anything besides Him. He was asked: Do you talk to yourself in prayer? He said: I talk to it about standing before God and about where I will go from there.",
          ],
        },
        {
          title: "He Was Sent to Syria",
          paragraphs: [
            "Someone informed on Amir to Ziyad, saying: Abraham (peace be upon him) is no better than you? He kept silent. Ziyad wrote about him to Uthman, who wrote back: Send him to Syria on a pack saddle. When he was asked about his silence he said: By God, my silence was only amazement, and I wish I were the dust of his feet. Mu'awiya had him stay with him at al-Khadra'. He would go out before dawn and not be seen until after nightfall. Food was sent to him and he would not touch it, and he would bring bits of bread and soak them and eat.",
            "He was asked why he left women and said: By God, I left them only because I knew that a child would come and I would be pulled into the world, and I preferred to be free of it. The governor of Basra Malik sent to him: Do not marry women. He said: I did not leave them, and I am diligently engaged in proposing. He said: Do not eat cheese. He said: We are in a land with Zoroastrians, and if two Muslims testify that it has no carrion in it, I eat it. He said: What keeps you from coming to the governors? He said: At your doors are those who need things, so call them and meet their needs and leave us alone.",
          ],
        },
        {
          title: "On Campaign",
          paragraphs: [
            "When Amir set out on campaign he would look for companions, and if he saw a company he liked, he made it a condition that he serve them, call the prayer and spend on them as far as he could. It is narrated that he used to give the emigrants turns riding on his mule in the land of the Romans.",
            "He once went down into a valley where an Abyssinian devotee was, and each stayed to pray alone, one on one side and the other on another, for forty days, meeting only for the obligatory prayer. He would take his stipend and put it in a corner of his garment, and would meet no poor person without giving him some.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "It is said that Amir ibn Abd Qays died, may God have mercy on him, in the time of Mu'awiya, and it is narrated that his grave is in Jerusalem.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "mutarrif": {
    title: "Mutarrif ibn Abd Allah: The Merit of Knowledge",
    plainLesson: { text: "Mutarrif ibn Abd Allah ibn al-Shikhkhir al-Basri, the imam and model, narrated from his father that the Prophet's chest made a sound from weeping in prayer. He said: The merit of knowledge is dearer to me than the merit of worship. He died in 95 AH." },
    lesson: { text: "The life of Mutarrif ibn Abd Allah: his narration from his father, his sayings and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Mutarrif ibn Abd Allah ibn al-Shikhkhir al-Harashi al-Amiri al-Basri, the imam, model and authority Abu Abd Allah, brother of the Companion Yazid ibn Abd Allah ibn al-Shikhkhir. His brother Yazid said: Mutarrif is ten years older than I, and I am ten years older than al-Hasan al-Basri, which means that he was born in the year of Badr or the year of Uhud.",
      chapters: [
        {
          title: "From His Father, the Companion",
          paragraphs: [
            "Mutarrif narrated from his father Abd Allah ibn al-Shikhkhir (may God be pleased with him), and from Ali, Ammar, Abu Dharr, Uthman, Aisha, Mu'awiya, Imran ibn Husayn and Abd Allah ibn Mughaffal (may God be pleased with them). He narrated from his father that he came to the Prophet (peace and blessings be upon him) while he was praying, and in his chest was a sound like the sound of a boiling pot from weeping.",
            "Ibn Sa'd said: He was reliable, with merit, piety, intelligence and good manners. al-Hasan al-Basri, Thabit al-Bunani, Qatada, Muhammad ibn Wasi' and many others narrated from him.",
          ],
        },
        {
          title: "Only He and Ibn Sirin Escaped the Trial",
          paragraphs: [
            "al-Ijli said: In Basra, no one escaped the trial of Ibn al-Ash'ath except Mutarrif and Ibn Sirin. Yazid ibn al-Shikhkhir was asked what Mutarrif did when people were stirred up and said: He stayed in the depths of his house and did not go near them for Friday prayer or the congregation until it cleared.",
            "He wore heavy cloaks and hooded garments, rode horses and visited the ruler, but when you got close to him he was the delight of the eye. He used to say: People's minds are according to their times.",
          ],
        },
        {
          title: "The Merit of Knowledge Is Dearer to Me",
          paragraphs: [
            "Mutarrif said: The merit of knowledge is dearer to me than the merit of worship, and the best of your religion is scrupulous piety. He said: To spend the night asleep and wake up regretful is dearer to me than to spend the night standing in prayer and wake up conceited. He said: For God to ask me on the Day of Resurrection: Mutarrif, why did you not do it? is dearer to me than for Him to say: Why did you do it?",
            "He said: If my heart were taken out and put in my left hand, and good were brought and put in my right, I could not make my heart enter any of it until God put it there. He said: This death has spoiled the pleasure of the people of comfort, so seek a pleasure with no death in it. He said: Do not say: God says. Rather say: God Most High said.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibn Sa'd said: Mutarrif died at the beginning of al-Hajjaj's governorship. Amr ibn Ali and al-Tirmidhi dated his death to the year 95, which is more likely, since he lived until Abd al-Rahman ibn al-Ash'ath rose up after the eighties.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- kufa ---
  "alqama-qays": {
    title: "Alqama ibn Qays: The Most Like Ibn Mas'ud",
    plainLesson: { text: "Alqama ibn Qays al-Nakha'i, jurist and reciter of Kufa. He stayed with Abd Allah ibn Mas'ud until he was the most like him. He was the maternal uncle of Ibrahim al-Nakha'i, fought at Siffin with Ali, and died in 62 AH." },
    lesson: { text: "The life of Alqama ibn Qays: his companionship with Ibn Mas'ud, his jurisprudence and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Alqama ibn Qays ibn Abd Allah al-Nakha'i al-Kufi, jurist, scholar and reciter of Kufa, the imam and memorizer Abu Shibl. He was the paternal uncle of al-Aswad ibn Yazid and Abd al-Rahman ibn Yazid, and the maternal uncle of the jurist of Iraq, Ibrahim al-Nakha'i. He was born in the days of the Muhammadan mission and is counted among the mukhadramun.",
      chapters: [
        {
          title: "Staying with Ibn Mas'ud",
          paragraphs: [
            "Alqama emigrated seeking knowledge and jihad and settled in Kufa. He stayed with Abd Allah ibn Mas'ud until he was a leader in knowledge and practice, perfected the Quran with him, and the scholars studied jurisprudence under him. The Companions were still numerous, and his students asked him and learned jurisprudence from him.",
            "Ibn al-Madini said: Of the Companions, only three had students who memorized from them and upheld their opinions in jurisprudence: Zayd ibn Thabit, Ibn Mas'ud and Ibn Abbas. The people who knew Ibn Mas'ud best were Alqama, al-Aswad, Ubayda and al-Harith. al-Sha'bi said: Alqama was the closest of them to Ibn Mas'ud.",
          ],
        },
        {
          title: "The Most Like Abd Allah",
          paragraphs: [
            "Abd Allah ibn Mas'ud and Alqama used to arrange people in two rows at the gates of Kinda, and Abd Allah would teach recitation to one man and Alqama to another. When they finished they would review the chapters on the rites and on the lawful and the forbidden. Rabah ibn Abi al-Muthanna said: If you see Alqama, it does not harm you not to have seen Abd Allah, for he is the most like him in bearing and conduct. And if you see Ibrahim al-Nakha'i, it does not harm you not to have seen Alqama, for he is the most like him in bearing and conduct.",
            "Abu Ma'mar said to his companions: Let us go to the one most like Abd Allah in conduct, manner and bearing. They went with him until they sat with Alqama. Alqama fought at Siffin with Ali (may God be pleased with him).",
          ],
        },
        {
          title: "Abu Shibl, the Childless",
          paragraphs: [
            "Abd Allah ibn Mas'ud gave Alqama the kunya Abu Shibl, though Alqama was childless. He used to recite the Quran in five days. Ibrahim said: I prayed behind Umar for two years. Alqama and al-Aswad used to travel with Abu Bakr and Umar.",
            "Ibrahim said: What I memorized as a young man, it is as if I am looking at it on a sheet or a scrap. Ahmad ibn Hanbal said: Alqama is reliable, one of the people of goodness.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Alqama died, may God have mercy on him, in the year 62, or 61 or 65 according to other reports. Ibrahim al-Nakha'i, al-Sha'bi, Muhammad ibn Sirin, Abu Ishaq al-Sabi'i and many others narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "aswad-yazid": {
    title: "al-Aswad ibn Yazid: Constant in Fasting and Night Prayer",
    plainLesson: { text: "al-Aswad ibn Yazid al-Nakha'i, brother of Alqama in knowledge and his nephew. He performed the pilgrimage eighty times, would complete the Quran every two nights in Ramadan, and fasted until his tongue turned black. He died in 75 AH." },
    lesson: { text: "The life of al-Aswad ibn Yazid: his worship, his pilgrimages, his recitation and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "al-Aswad ibn Yazid ibn Qays al-Nakha'i al-Kufi, the imam and model Abu Amr, brother of Abd al-Rahman ibn Yazid, nephew of Alqama ibn Qays and maternal uncle of Ibrahim al-Nakha'i. They are a household that led in knowledge and practice. He lived through the pre-Islamic period and Islam, recited to Abd Allah ibn Mas'ud, and heard Mu'adh ibn Jabal in Yemen.",
      chapters: [
        {
          title: "Fasting, Standing in Prayer, Going on Pilgrimage",
          paragraphs: [
            "al-Sha'bi was asked about al-Aswad ibn Yazid and said: He was much given to fasting, to standing in prayer and to pilgrimage. al-Aswad performed the pilgrimage and the lesser pilgrimage eighty times between them. He would complete the Quran in Ramadan every two nights, and outside Ramadan every six nights, and he slept between the sunset and evening prayers.",
            "He fasted until his tongue turned black from the heat, and strove in worship, fasting until he turned green and yellow. Shu'ba narrated from al-Hakam that al-Aswad used to fast perpetually. al-Dhahabi said: This is authentic from him, as if the prohibition of that had not reached him or he interpreted it otherwise.",
          ],
        },
        {
          title: "God Knows My Intention",
          paragraphs: [
            "His son Abd al-Rahman said: When al-Aswad raised his voice for the pilgrim's call, I never heard him name a pilgrimage or a lesser pilgrimage. He would say: God knows my intention. When the time of prayer came he would make his camel kneel, even on a stone.",
            "He would prostrate in a hooded cloak with his hands inside it, and he was seen wearing a black turban whose end he let hang behind him. He narrated from Mu'adh, Bilal, Ibn Mas'ud, Aisha and Hudhayfa (may God be pleased with them).",
          ],
        },
        {
          title: "His Weeping When Dying",
          paragraphs: [
            "When al-Aswad was dying he wept, and was asked: What is this distress? He said: Why should I not be distressed? By God, even if I were sure of forgiveness from God, shame before Him over what I have done would still weigh on me. A man may have a small wrong between him and another and be forgiven for it, yet remain ashamed before him.",
            "The scholars gave several opinions about the death of al-Aswad, the most preferred being the year 75, may God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "masruq": {
    title: "Masruq ibn al-Ajda': Jurist of Hamadan",
    plainLesson: { text: "Masruq ibn al-Ajda' al-Hamdani, one of the leading companions of Ibn Mas'ud. His hand was paralyzed at al-Qadisiyya. He prayed until his feet swelled and took no pay for judging. He refused thirty thousand while in need, and died in 63 AH." },
    lesson: { text: "The life of Masruq: his pursuit of knowledge, his worship, his scrupulousness, his judging and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Masruq ibn al-Ajda' ibn Malik al-Wadi'i al-Hamdani al-Kufi, the imam and model Abu Aisha. It is said that he was stolen as a small child and then found, so he was called Masruq. His father al-Ajda' accepted Islam, and al-Ajda' was the finest horseman in Yemen. Masruq is counted among the senior Tabi'in and the mukhadramun who accepted Islam in the lifetime of the Prophet (peace and blessings be upon him).",
      chapters: [
        {
          title: "The Most Eager of People for Knowledge",
          paragraphs: [
            "Masruq met Umar (may God be pleased with him), who asked: What is your name? He said: Masruq ibn al-Ajda'. Umar said: I heard the Prophet (peace and blessings be upon him) say: al-Ajda' is a devil. You are Masruq ibn Abd al-Rahman. He was then seen in the register as Masruq ibn Abd al-Rahman. al-Sha'bi said: I know of no one in any region more eager for knowledge than Masruq. Abu al-Safar said: No Hamdani woman has borne the like of Masruq.",
            "Aisha (may God be pleased with her) said to him: Masruq, you are one of my children and one of the dearest of them to me. His hand was paralyzed on the day of al-Qadisiyya, and a head wound struck him. He was with Abu Musa in the days of the two arbitrators.",
          ],
        },
        {
          title: "He Prayed Until His Feet Swelled",
          paragraphs: [
            "Masruq went on pilgrimage and slept only in prostration on his face until he returned. His wife said: Masruq prayed until his feet swelled, and sometimes I sat weeping at what I saw him do to himself.",
            "He once fainted on a summer day, and his daughter Aisha came saying: Father, break your fast and drink, she said, being gentle. He said: My daughter, I only sought gentleness for myself on a day whose length is fifty thousand years. Masruq said to Sa'id ibn Jubayr: Nothing remains to long for except that we cover our faces in dust, and I grieve over nothing but prostration to God Most High.",
          ],
        },
        {
          title: "He Took No Pay for Judging",
          paragraphs: [
            "Masruq was more knowledgeable in giving rulings than Shurayh. Shurayh used to consult Masruq, while Masruq did not consult Shurayh. Masruq said: To give one day's ruling with justice and truth is dearer to me than to campaign for a year. He took no pay for judging.",
            "The governor of Basra sent him a gift of thirty thousand while he was in need and he did not accept it. He married off his daughter to al-Sa'ib ibn al-Aqra' for ten thousand for himself, which he put to the fighters and the poor. He was absent for two years as an official at al-Silsila and then returned. His family looked into his saddlebags and found an axe. He said: To God we belong. We borrowed it and forgot to return it.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibn Uyayna said: Masruq remained after Alqama with no one ranked above him. Yahya ibn Ma'in said: Masruq is reliable, and one like him is not asked about.",
            "Masruq died, may God have mercy on him, in the year 63, or 62 according to another report, and it is said his grave is at al-Silsila at Wasit.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibrahim-nakhai": {
    title: "Ibrahim al-Nakha'i: Jurist of Iraq",
    plainLesson: { text: "Ibrahim al-Nakha'i, jurist of Iraq, raised by his maternal uncle al-Aswad ibn Yazid and by Alqama. He was a money-changer of hadith who wrote nothing down. He hid from al-Hajjaj and prostrated in thanks at his death. He died in 96 AH at about fifty." },
    lesson: { text: "The life of Ibrahim al-Nakha'i: his upbringing in a house of knowledge, his jurisprudence, his awe-inspiring presence and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ibrahim ibn Yazid ibn Qays al-Nakha'i al-Kufi, the imam and memorizer, jurist of Iraq, Abu Imran, son of Mulayka, sister of al-Aswad ibn Yazid. He grew up in a house of knowledge and worship, and narrated from his maternal uncle al-Aswad, from Alqama, Masruq, Ubayda al-Salmani and the senior Tabi'in.",
      chapters: [
        {
          title: "A Money-Changer of Hadith",
          paragraphs: [
            "al-A'mash said: Ibrahim was a money-changer of hadith. al-Sha'bi, Ibrahim and Abu al-Duha used to gather in the mosque to review hadith, and when something came to them for which they had no narration, they turned their eyes to Ibrahim. Yahya ibn Ma'in said: Ibrahim's mursal reports are dearer to me than al-Sha'bi's mursal reports.",
            "al-A'mash asked Ibrahim: When you narrate to me from Abd Allah, give the chain. He said: When I say Abd Allah said, I heard it from more than one of the Companions, and when I say so-and-so told me, so-and-so did tell me. Mansur reported from Ibrahim: I never wrote anything down. Fudayl al-Fuqaymi said: Ibrahim said to me: No one writes a book without depending on it.",
          ],
        },
        {
          title: "The Awe of a Governor",
          paragraphs: [
            "Mughira said: We stood in awe of Ibrahim as of a governor. Sa'id ibn Jubayr said: Do you ask me for rulings while Ibrahim is among you? Ibn Awn described Ibrahim to Ibn Sirin, who said: Perhaps that is the one-eyed young man who used to sit with us at Alqama's, who was among the people and yet seemed not to be among them.",
            "He went in to the Mother of the Believers Aisha as a boy, but no hearing from the Companions has been established for him. He and al-Sha'bi were the muftis of the people of Kufa in their time. He used to go on pilgrimage with his uncle and maternal uncle, Alqama and al-Aswad.",
          ],
        },
        {
          title: "Hiding from al-Hajjaj",
          paragraphs: [
            "Ibrahim disliked the Murji'a and said: For this community I fear the Murji'a more than the Azariqa. He was in hiding from al-Hajjaj, and when Hammad ibn Abi Sulayman gave him the news of al-Hajjaj's death, he prostrated, and was seen weeping with joy.",
            "His wife Hunayda said: Ibrahim would fast one day and break his fast the next. Salama ibn Kuhayl said: I never saw Ibrahim in summer without a red wrap and a yellow waist-cloth.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibrahim al-Nakha'i died, may God have mercy on him, at forty-nine, or it is said he died in his early fifties, four or five months after al-Hajjaj, whose death was in the year 95.",
            "al-Hakam ibn Utayba, Hammad ibn Abi Sulayman, al-A'mash, Mansur, Mughira ibn Miqsam and many others narrated from him, and through them the jurisprudence of Kufa was sustained after him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "shabi": {
    title: "al-Sha'bi: He Met Five Hundred Companions",
    plainLesson: { text: "Amir ibn Sharahil al-Sha'bi, the great scholar of Kufa, whose mother was among the captives of Jalula. He met five hundred Companions, memorized and wrote nothing down, and paid the debts of his dead relatives. He died in 104 AH at the age of 82." },
    lesson: { text: "The life of al-Sha'bi: his upbringing, his meeting the Companions, his memory, his conduct and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amir ibn Sharahil ibn Abd al-Sha'bi al-Hamdani al-Kufi, the imam and great scholar of the age, Abu Amr. His mother was among the captives of Jalula. He was born in the governorship of Umar ibn al-Khattab, six years into it, or at another time according to other reports. He is counted among Hamdan, though he is of Himyar.",
      chapters: [
        {
          title: "I Met Five Hundred Companions of the Prophet",
          paragraphs: [
            "al-Sha'bi said: I met five hundred of the Companions of the Prophet (peace and blessings be upon him). He narrated from Sa'd ibn Abi Waqqas, Abu Hurayra, Aisha, Ibn Umar, Ibn Abbas, Amr ibn al-As and many others, and saw Ali (may God be pleased with him) and prayed behind him.",
            "He stayed in Medina for eight months, fleeing from al-Mukhtar, and heard from Ibn Umar. He learned arithmetic from al-Harith al-A'war. He had a memory and never wrote anything down. Makhul said: I have not seen anyone more learned than al-Sha'bi.",
          ],
        },
        {
          title: "His Conduct",
          paragraphs: [
            "al-Sha'bi said: No relative of mine has died owing a debt without my paying it for him, I have never struck a slave of mine, and I have never loosened my wrap over anything people look at.",
            "He was a small, slight twin and used to say: I was crowded in the womb. Abu Husayn said: I have never seen anyone more learned in jurisprudence than al-Sha'bi. After the Companions of the Messenger of God, the jurists in Kufa were among the companions of Abd Allah: Alqama, Ubayda, Shurayh and Masruq. al-Sha'bi was among the imams of the generation after them.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "al-Sha'bi died, may God have mercy on him, in the year 104 at the age of eighty-two. It is also said the year 105 at seventy-seven, but the first is better known.",
            "al-Hakam ibn Utayba, Hammad ibn Abi Sulayman, Abu Hanifa, Ibn Awn and many other scholars narrated from him. On the day he died a questioner came asking about a point of law and was told: Go to al-Hakam ibn Utayba.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hakam-utayba": {
    title: "al-Hakam ibn Utayba: The Most Reliable of People on Ibrahim",
    plainLesson: { text: "al-Hakam ibn Utayba al-Kindi, scholar of the people of Kufa and one of the leading companions of Ibrahim al-Nakha'i. al-Awza'i said of him that between its two lava fields there is no one more learned in jurisprudence. He died in 115 AH." },
    lesson: { text: "The life of al-Hakam ibn Utayba: his jurisprudence, his firmness in narrating from Ibrahim, his judging and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "al-Hakam ibn Utayba al-Kindi, a client, of Kufa, the great imam and scholar of the people of Kufa, Abu Muhammad. He was a peer of Ibrahim al-Nakha'i, both born in the same year, around 46, and was one of the leading companions of Ibrahim.",
      chapters: [
        {
          title: "The Most Reliable of People on Ibrahim",
          paragraphs: [
            "Ahmad ibn Hanbal said: al-Hakam is the most reliable of people on Ibrahim. Sufyan ibn Uyayna said: There was no one in Kufa like al-Hakam and Hammad ibn Abi Sulayman. Ma'mar said: Ibn Shihab among his companions was in the position of al-Hakam among his.",
            "Abda ibn Abi Luba'a said to al-Awza'i when he met him on pilgrimage: Have you met al-Hakam? He said: No. He said: Then meet him, for between its two lava fields there is no one more learned in jurisprudence. al-Ijli said: He was reliable and firm, a jurist, one of the leading companions of Ibrahim, a man of the Sunnah and of following.",
          ],
        },
        {
          title: "They Depended on Him",
          paragraphs: [
            "Mujahid ibn Rumi said: I did not know al-Hakam's merit until, when the scholars of the people gathered in the mosque of Mina, I looked at them and found they all depended on him. Ibn Idris saw al-Hakam and Hammad in the gathering of Muharib, who was judge, one on his right and the other on his left, and he looked first at one and then at the other.",
            "al-A'mash heard from Abd Allah ibn Mas'ud: By God, the one who gives rulings to people on everything they ask him is mad. al-Hakam said to him: If I had heard this from you before today, I would not have given rulings on much of what I used to give rulings on.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "On the day al-Sha'bi died, a person came asking about a point of law and they said: Go to al-Hakam ibn Utayba. He was among those who upheld the knowledge of Kufa after Ibrahim and al-Sha'bi.",
            "Shu'ba was asked when al-Hakam died and said: In the year 115, and Abu Nu'aym and others dated it so. It is also said 114, but that is nothing.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- kufa2 ---
  "hammad-sulayman": {
    title: "Hammad ibn Abi Sulayman: Jurist of Iraq",
    plainLesson: { text: "Hammad ibn Abi Sulayman al-Kufi, jurist of Iraq and the noblest of the companions of Ibrahim al-Nakha'i, shaykh of Abu Hanifa. He was generous and open-handed, and died around 120 AH." },
    lesson: { text: "The life of Hammad ibn Abi Sulayman: his studying jurisprudence under al-Nakha'i, the testimony of the imams for him, his generosity, what was said about his hadith, and the chain of jurisprudence from Ibn Mas'ud to al-Shafi'i.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hammad ibn Abi Sulayman Muslim, the great scholar and imam, jurist of Iraq, Abu Isma'il al-Kufi, client of the Ash'aris, of Isfahani origin. He narrated from Anas ibn Malik and studied jurisprudence under Ibrahim al-Nakha'i, and was the noblest of his companions, the most learned in jurisprudence, the best at analogy and the most perceptive in debate and reasoning.",
      chapters: [
        {
          title: "Student of al-Nakha'i",
          paragraphs: [
            "Abd al-Malik ibn Iyas al-Shaybani said: \"I said to Ibrahim al-Nakha'i: 'Whom shall we ask after you?' He said: 'Hammad.'\" Ibrahim said to someone who came to visit him while he was in hiding: \"Go to Hammad, for he asked me about everything people asked me.\" Mughira said: \"We used to think that after Ibrahim it was al-A'mash, until Hammad came with what he came with.\"",
            "He narrated from Abu Wa'il, Zayd ibn Wahb, Sa'id ibn al-Musayyib, al-Sha'bi and a group. His student Imam Abu Hanifa narrated from him, and his son Isma'il, al-Hakam ibn Utayba, al-A'mash, Mis'ar ibn Kidam, Sufyan al-Thawri, Shu'ba, Hammad ibn Salama and many others. Al-Dhahabi said: \"He is not a prolific narrator because he died before the age of narration, and his oldest shaykh was Anas ibn Malik, so he is counted among the younger Followers.\"",
          ],
        },
        {
          title: "The testimony of the imams for him",
          paragraphs: [
            "Abu Ishaq al-Shaybani said: \"Hammad ibn Abi Sulayman is more learned in jurisprudence than al-Sha'bi. I have not seen anyone more learned in jurisprudence than Hammad.\" Ma'mar said: \"Of these I have seen none more learned in jurisprudence than al-Zuhri, Hammad and Qatada.\" Ibn Shubruma said: \"No one is more trustworthy to me in knowledge than Hammad.\" Al-Ijli said: \"He was the most learned in jurisprudence of the companions of Ibrahim.\" Ibn Uyayna said: \"Hammad was more perceptive than al-Hakam.\" Al-Hakam ibn Utayba said: \"And who among them is like Hammad,\" meaning the people of Kufa.",
            "Ma'mar asked him: \"You were a leader among your companions, and then you differed from them and became a follower?\" He said: \"To be a follower of the truth is better than to be a leader in falsehood.\" He said: \"Whoever feels safe from being burdensome is burdensome.\"",
          ],
        },
        {
          title: "His generosity",
          paragraphs: [
            "Al-Dhahabi said: \"He was one of the intelligent scholars and the generous, open-handed ones, with wealth, retinue and elegance.\" Dawud al-Ta'i said: \"Hammad was lavish with food and free-handed with dinars and dirhams.\" It reached al-Dhahabi that he used to feed five hundred people at the breaking of the fast in Ramadan, and that after the festival he would give each of them a hundred dirhams.",
            "Al-Salt ibn Bustam said: \"Hammad used to visit me and stay with me all day, and when he wished to leave he would say: 'Look at what is under the cushion and tell them to benefit from it,' and I would find many dirhams.\" It is reported that he used to feed fifty people every day in Ramadan, and on the night of the festival he clothed them, each with a garment.",
          ],
        },
        {
          title: "What was said about his hadith",
          paragraphs: [
            "Shu'ba said: \"Hammad was truthful in speech but did not memorize hadith.\" Abu Hatim said: \"He is sound in jurisprudence, but when it comes to a narration he confuses.\" Al-Nasa'i said: \"Trustworthy, a Murji'i.\" Ibn Adi said: \"Nothing wrong with him, steady in hadith.\" Ahmad said: \"Hammad is close in hadith, what Sufyan and Shu'ba narrated from him.\"",
            "Al-Dhahabi pointed out that his irja' was the irja' of the jurists, which is that they do not count prayer and zakat as part of faith, and say that faith is a declaration of the tongue and certainty in the heart, and that the dispute over this is verbal, if Allah wills. Extreme irja' is only that of one who says: \"Leaving the obligations does no harm alongside tawhid.\" He mentioned that he suffered from epilepsy, that al-Bukhari did not record from him, and that Muslim recorded one hadith from him joined with another.",
          ],
        },
        {
          title: "The chain of jurisprudence and his death",
          paragraphs: [
            "Al-Dhahabi closed his biography by saying: \"The most learned in jurisprudence of the people of Kufa were Ali and Ibn Mas'ud, the most learned of their companions was Alqama, the most learned of his companions was Ibrahim, the most learned of Ibrahim's companions was Hammad, the most learned of Hammad's companions was Abu Hanifa, the most learned of his companions was Abu Yusuf. The companions of Abu Yusuf spread through the horizons, the most learned of them was Muhammad, and the most learned of Muhammad's companions was Abu Abd Allah al-Shafi'i, may Allah the Most High have mercy on them.\"",
            "Hammad died in 120 AH, as Khalifa dated it. It is also said 119 AH. Al-Dhahabi said: \"He died in his middle age, may Allah have mercy on him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-abi-layla-qadi": {
    title: "Ibn Abi Layla: Mufti and Judge of Kufa",
    plainLesson: { text: "Muhammad ibn Abd al-Rahman ibn Abi Layla, mufti and judge of Kufa, the peer of Abu Hanifa in jurisprudence, a reciter learned in the Quran, though the imams judged his memory weak. He died in 148 AH." },
    lesson: { text: "The life of Ibn Abi Layla: his knowledge of the Quran and jurisprudence, his judgeship, what the imams said about his memory, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn Abd al-Rahman ibn Abi Layla, the great scholar and imam, mufti and judge of Kufa, Abu Abd al-Rahman al-Ansari al-Kufi. He was born in the 70s AH, and his father died when he was a boy so he took nothing from him, but took from his brother Isa from his father. He was the peer of Imam Abu Hanifa in jurisprudence.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "Ibn Abi Layla took from al-Sha'bi, Nafi al-Umari, Ata ibn Abi Rabah, al-Qasim ibn Abd al-Rahman ibn Abd Allah ibn Mas'ud, al-Hakam ibn Utayba, Abu al-Zubayr al-Makki, Atiyya al-Awfi and others. Shu'ba, Ibn Uyayna, Zaida, al-Thawri, Qays ibn al-Rabi, Hamza al-Zayyat, Yahya ibn Abi Za'ida, Waki', Abu Nu'aym and many others narrated from him.",
            "He questioned Ata, who was learned in Hajj, and kept questioning him until Ata's companions objected. Ata said: \"What do you object to? He is more knowledgeable than I.\" Sufyan al-Thawri said: \"Our jurists are Ibn Abi Layla and Ibn Shubruma.\" Mansur, when asked who was the most learned in jurisprudence among the people of Kufa, said: \"Its judge, Ibn Abi Layla.\"",
          ],
        },
        {
          title: "The reciter learned in the Quran",
          paragraphs: [
            "Al-Ijli said: \"He was a jurist, a man of sunnah, truthful, acceptable in hadith, and a reciter of the Quran learned in it. Hamza al-Zayyat recited to him, and Hamza used to say: 'We learned excellence of recitation with Ibn Abi Layla.'\" He was among the best at reckoning, the best at pointing the mushaf and the most beautiful in handwriting with the pen, and he was handsome and noble. Hafs ibn Ghiyath said: \"Part of Ibn Abi Layla's eminence is that he recited the Quran to ten shaykhs.\"",
          ],
        },
        {
          title: "His judgeship and his integrity",
          paragraphs: [
            "The first to appoint him judge of Kufa was the emir Yusuf ibn Umar al-Thaqafi, governor for the Umayyads, who paid him a hundred dirhams every month. Abu Yusuf said: \"No one who took the judgeship was more learned in the religion of Allah, a better reciter of the Book of Allah, more outspoken in truth for Allah, or more abstinent from wealth than Ibn Abi Layla.\" Abu Yusuf said of the judgments of Hafs ibn Ghiyath: \"We followed his judgments, and when he looked into them he said: 'This is from the judgments of Ibn Abi Layla.'\"",
          ],
        },
        {
          title: "What the imams said about his memory",
          paragraphs: [
            "Ahmad said: \"His memory was poor and his hadith confused, and his jurisprudence was dearer to us than his hadith.\" Shu'ba said: \"I have not seen anyone with a worse memory than Ibn Abi Layla.\" Abu Hatim said: \"His place is truthfulness. His memory was poor because he was occupied with the judgeship. He is not accused, but his many errors are objected to. His hadith is written but not relied upon.\" Al-Nasa'i said: \"Not strong.\" Al-Daraqutni said: \"Poor in memory, many mistakes.\"",
            "Al-Dhahabi mentioned that Ibn Hibban abandoned him, and said: \"We did not see Ahmad and Yahya abandon him, but rather they softened his hadith.\" Ahmad ibn Yunus reported from Zaida that he mentioned Ibn Abi Layla and said: \"He was the most learned in jurisprudence of the people of the world.\" He used to say: \"What the Messenger of Allah, peace and blessings be upon him, drew lots for is right, and what he did not draw lots for is gambling.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Bukhari and others said: Ibn Abi Layla died in 148 AH. Al-Dhahabi said: \"He died in the month of Ramadan, may Allah have mercy on him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "zufar-hudhayl": {
    title: "Zufar ibn al-Hudhayl: The Rabbani Jurist Who Exercised Independent Reasoning",
    plainLesson: { text: "Zufar ibn al-Hudhayl al-Anbari, a mujtahid jurist and one of the greatest students of Abu Hanifa, who combined knowledge with action and withdrew a view when the text reached him. He died in 158 AH." },
    lesson: { text: "The life of Zufar: his lineage and birth, his companionship with Abu Hanifa and Dawud al-Ta'i, his fairness in investigation, his return to the text and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Zufar ibn al-Hudhayl al-Anbari, the rabbani mujtahid jurist and great scholar, Abu al-Hudhayl, born in 110 AH. Abu Nu'aym the memorizer said: \"His father was in Isfahan in the state of Yazid ibn al-Walid, and had three children: Zufar, Harthama and Kawthar.\"",
      chapters: [
        {
          title: "His knowledge and his shaykhs",
          paragraphs: [
            "Zufar narrated from al-A'mash, Isma'il ibn Abi Khalid, Abu Hanifa, Muhammad ibn Ishaq, Hajjaj ibn Arta'a and their generation, and Abu Nu'aym al-Mala'i, Abd al-Wahid ibn Ziyad, al-Nu'man ibn Abd al-Salam and others narrated from him, most of them his companions and peers, because he died before the age of narration.",
            "Abu Nu'aym al-Mala'i said: \"He was trustworthy and reliable.\" Ibn Ma'in said: \"Trustworthy, reliable.\" Al-Dhahabi said: \"He is one of the oceans of jurisprudence and of the intelligent of his time. He studied jurisprudence under Abu Hanifa and was the oldest of his students, and was among those who combined knowledge with action. He knew hadith and was exact in it.\"",
          ],
        },
        {
          title: "Between jurisprudence and worship",
          paragraphs: [
            "Al-Hasan ibn Ziyad said: \"Zufar and Dawud al-Ta'i were brothers. Dawud left jurisprudence and turned to worship, but Zufar combined them.\" Al-Hasan ibn Ziyad al-Lu'lu'i said: \"I have not seen a jurist debate Zufar but I pitied him.\" Abu Asim al-Nabil said: \"Zufar said: 'Whoever sits before his time is humiliated.'\"",
            "It is reported that he came to Basra for an inheritance from his sister, and the people of Basra clung to him and would not let him leave them.",
          ],
        },
        {
          title: "His fairness in investigation",
          paragraphs: [
            "Abu Nu'aym al-Mala'i said: \"I used to pass by Zufar and he would say: 'Come, I will sift for you what you heard.' I used to present hadiths to Zufar and he would say: 'This is abrogating, this is abrogated, this is to be taken, and this is to be dropped.'\" Al-Dhahabi said: \"This imam was fair in investigation and followed the evidence.\"",
          ],
        },
        {
          title: "His return to the text and his death",
          paragraphs: [
            "Abd al-Wahid ibn Ziyad said: \"I met Zufar and said: 'You have become a talking point among people and a laughing stock. You say: Ward off the prescribed punishments by doubts, and then you come to the greatest of the punishments and say it is carried out on doubts?' He said: 'What is it?' I said: 'The Messenger of Allah, peace and blessings be upon him, said that a Muslim is not to be killed for a disbeliever, and you say he is killed for him,' meaning for a dhimmi. He said: 'I call you to witness this moment that I have withdrawn from it.'\" Al-Dhahabi said: \"Thus should a scholar be, standing at the text.\"",
            "Ibn Sa'd said: Zufar died in 158 AH, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hafs-ghiyath": {
    title: "Hafs ibn Ghiyath: Judge and Hadith Scholar of Kufa",
    plainLesson: { text: "Hafs ibn Ghiyath al-Nakha'i, judge and hadith scholar of Kufa, trustworthy and a jurist, who disliked the judgeship and was abstinent. He died leaving not a dirham and with a debt. He died in 194 AH." },
    lesson: { text: "The life of Hafs ibn Ghiyath: his shaykhs, his memory, his judgeship and integrity, the story of the Magian, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hafs ibn Ghiyath ibn Talq al-Nakha'i, the imam, memorizer, great scholar and judge, Abu Umar al-Kufi, judge and hadith scholar of Kufa, who also held the judgeship in Baghdad. He was born in 117 AH.",
      chapters: [
        {
          title: "His shaykhs and his memory",
          paragraphs: [
            "Hafs heard from Asim al-Ahwal, Sulayman al-Taymi, Yahya ibn Sa'id, Hisham ibn Urwa, al-A'mash, Ibn Jurayj, Ubayd Allah ibn Umar and others. Yahya al-Qattan, Ibn Mahdi, Ahmad, Ishaq, the two sons of Abi Shayba, Ali ibn Khashram and many others narrated from him.",
            "Ibn Ma'in said: \"Everything Hafs narrated in Baghdad and Kufa was from memory. He did not bring out a book. They wrote from him three or four thousand hadiths from memory.\" Yahya al-Qattan said: \"Hafs is the most reliable of the companions of al-A'mash.\" Ibn Mahdi said: \"After the senior ones among the companions of al-A'mash, none is put ahead of Hafs.\" Waki' said: \"When Abu Umar brings it, what can we say?\" Waki' was sometimes asked about something and would say: \"Go to our judge and ask him.\"",
          ],
        },
        {
          title: "What was said about his accuracy",
          paragraphs: [
            "Al-Ijli said: \"Trustworthy, reliable, a jurist.\" Abu Zur'a said: \"His memory worsened after he was made judge, so whoever wrote from him from his book is sound.\" Ya'qub ibn Shayba said: \"Trustworthy and firm when he narrates from his book, and some of his memory is to be guarded against.\" Dawud ibn Rashid said: \"Hafs makes many mistakes.\" Al-Dhahabi said: \"Hafs is an authority, and an addition from a trustworthy narrator is accepted.\"",
            "Ibn Ammar said: \"Hafs was very strict in hadith; he would not let anyone pass a letter.\" When Bishr al-Hafi came to Hafs ibn Ghiyath he would withdraw to a corner and not listen to him, saying: \"He is a judge.\"",
          ],
        },
        {
          title: "His dislike of the judgeship and his integrity",
          paragraphs: [
            "Al-Rashid appointed Hafs judge of al-Sharqiyya in Baghdad and then moved him to the judgeship of Kufa. Ibrahim ibn Mahdi said: \"I heard Hafs, while he was judge in al-Sharqiyya, say to a man asking about judicial questions: 'Perhaps you want to be a judge? That a man put his finger in his eye and pluck it out and throw it away is better for him than being a judge.'\"",
            "Hafs said: \"By Allah, I did not take the judgeship until carrion had become lawful for me.\" He died without leaving a dirham, and left a debt of nine hundred dirhams. Umar ibn Hafs said: \"I heard my father say: 'I passed by the arch of the butchers, and there was Uliyyan sitting, and I heard him say: Whoever wants the joy of this world and the sorrow of the Hereafter, let him wish for what this man is in. By Allah, I wished I had died before I became a judge.'\" He said: \"If I thought I was happy with what I am in, I would perish.\"",
          ],
        },
        {
          title: "The story of the Magian and Umm Ja'far",
          paragraphs: [
            "Yahya ibn al-Layth reported that a man from Khorasan sold camels for thirty thousand dirhams to Marzuban the Magian, the agent of Umm Ja'far, who delayed paying the price. The man consulted some companions of Hafs, who guided him to a stratagem until he had him brought before the judge. He brought his claim and the Magian admitted the debt, then said: \"The money is on the lady.\" Hafs said: \"You are a fool. You admit it and then say it is on the lady?\" and ordered him to prison.",
            "Al-Sindi took him out by order of Umm Ja'far, and Hafs said: \"Shall I be jailed while al-Sindi goes out? I will not sit unless Marzuban returns to prison.\" So he returned him. Umm Ja'far was angry and complained to Harun al-Rashid, who ordered him removed from the judgeship. The letter of the Commander of the Faithful came with a servant while Hafs was recording a judgment against the Magian. He said: \"Stay where you are until we finish.\" When he finished he read the letter and said: \"Greet the Commander of the Faithful and tell him that his letter came and I had already carried out the judgment.\" Al-Rashid laughed and ordered thirty thousand dirhams for Hafs. Then Umm Ja'far insisted, so he removed him from al-Sharqiyya and appointed him judge of Kufa, where he stayed thirteen years.",
            "When Hafs was appointed, Abu Yusuf said to his companions: \"Come, let us write down Hafs's rare cases.\" When his rulings and judgments came they said: \"Where are the rare cases?\" He said: \"Woe to you, Hafs wanted Allah and so was granted success.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Harun ibn Hatim said: \"Hafs was struck with paralysis when Ibn Idris died, and stayed at home until he died in 194 AH. Al-Fadl ibn al-Abbas, emir of Kufa at that time, prayed over him.\" Al-Dhahabi said: \"This is the sound account. It is also said he died in 195 or 196 AH.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "shurayk-nakhai": {
    title: "Shurayk ibn Abd Allah al-Nakha'i: The Judge and Jurist",
    plainLesson: { text: "Shurayk ibn Abd Allah al-Nakha'i, judge of Kufa, a memorizer and jurist among the notable scholars, quick and loud in answer and severe against the people of innovation, with some weakness in his hadith. He died in 177 AH." },
    lesson: { text: "The life of Shurayk: his knowledge and standing, his austerity, al-Mansur's compelling him to the judgeship, what was said about his memory, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Shurayk ibn Abd Allah, the great scholar, memorizer and judge, Abu Abd Allah al-Nakha'i, one of the notable scholars though with some weakness in his hadith, so that some imams held back from relying on what he alone narrated. He was born in 95 AH, met Umar ibn Abd al-Aziz, and was among the great jurists.",
      chapters: [
        {
          title: "His knowledge and students",
          paragraphs: [
            "Shurayk heard from Salama ibn Kuhayl, Mansur ibn al-Mu'tamir, Abu Ishaq al-Sabi'i, Simak ibn Harb, al-A'mash, Ata ibn al-Sa'ib, Hisham ibn Urwa and others. Aban ibn Taghlib and Muhammad ibn Ishaq, who were among his shaykhs, narrated from him, as did Shu'ba, Sufyan, al-Layth ibn Sa'd, Ibn al-Mubarak, Yahya ibn Adam, Yazid ibn Harun and many others. It is said that Ishaq al-Azraq took nine thousand hadiths from him.",
            "Ibn al-Mubarak said: \"Shurayk knows the hadith of his own land better than al-Thawri.\" Ibn Ma'in said: \"No one is measured against Sufyan, but Shurayk narrates more than he from some shaykhs.\" Abd al-Rahman ibn Yahya al-Udhri said: \"The most learned of the people of Kufa is Sufyan, and the readiest in answer is Shurayk.\" Isa ibn Yunus said: \"Shurayk is a man of the community.\"",
          ],
        },
        {
          title: "His austerity and the dignity of knowledge with him",
          paragraphs: [
            "Isa ibn Yunus said: \"I have not seen anyone among our companions more austere than Shurayk. Sometimes I went into his house and there was nothing in it but a ewe he milked, a water jug, a mat and a pitcher. Sometimes he soaked bread in the jug and threw me his books and said: 'Write the hadith of your grandfather and whomever you like.'\" He said: \"I have not seen anyone more scrupulous in his work than Shurayk.\"",
            "One of the sons of al-Mahdi came to him and leaned back, and asked him about a hadith, and he paid him no attention and turned to those present. He said to him: \"It is as if you belittle the sons of the caliph?\" He said: \"No, but knowledge is more adorned in the eyes of its people than for you to waste it.\" So he knelt on his knees and then asked him, and Shurayk said: \"This is how knowledge is sought.\" He said: \"Nobility is a help to religion.\" He said: \"Leaving the answer in its place melts the heart.\"",
          ],
        },
        {
          title: "The judgeship",
          paragraphs: [
            "Ya'qub ibn Shayba reported that al-Mansur called Shurayk and said: \"I want to appoint you judge.\" He said: \"Excuse me, Commander of the Faithful.\" He said: \"I will not excuse you.\" He said: \"Then let me leave today and I will return.\" He said: \"You want to hide? If you do, I will bring fifty of your people to what they dislike.\" So he appointed him, and he stayed until the days of al-Mahdi, who kept him and then removed him.",
            "Ibn Hakim reported that he would not sit to judge until he had eaten lunch, then prayed two rak'as, then took out a note and looked at it, and in it was: \"Shurayk, remember the Bridge and its sharpness. Shurayk, remember the standing before Allah the Most High.\" It is reported that al-Mahdi gave him the choice between the judgeship, teaching his son, or eating one meal with him, and he chose the meal, then narrated to his sons and taught them and took the judgeship.",
          ],
        },
        {
          title: "What was said about his memory",
          paragraphs: [
            "Ibn Ma'in declared him trustworthy, and al-Nasa'i said: \"Nothing wrong with him.\" Al-Juzajani said: \"Poor in memory, confused in hadith.\" Salih Jazara said: \"When he was made judge his memory became confused.\" Waki' said: \"What was written from Shurayk after he became judge is in a separate category for me.\" Ahmad said: \"He was intelligent, truthful, a narrator, severe against the people of doubt and innovation, an early hearer from Abu Ishaq.\" Al-Daraqutni said: \"Not strong in what he alone narrates.\"",
            "Isa ibn Yunus said: \"Who escapes error? Sometimes I saw Shurayk make mistakes and misread until I was ashamed.\" Abu Dawud said: \"Trustworthy, but he errs on al-A'mash.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Shurayk died in Kufa at the beginning of Dhu al-Qa'da, 177 AH, aged eighty-two. It is said he died in 178 AH, but the first is the statement of Abu Nu'aym al-Fadl and others.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- madina ---
  "zuhri": {
    title: "Ibn Shihab al-Zuhri: The Memorizer of His Age",
    plainLesson: { text: "Muhammad ibn Muslim ibn Shihab al-Zuhri, Abu Bakr al-Qurashi al-Madani, imam of knowledge and memorizer of his age. He stayed with Sa'id ibn al-Musayyib for eight years, was the first to record knowledge in writing, and died in 124 AH." },
    lesson: { text: "The life of Ibn Shihab al-Zuhri: his pursuit of knowledge in poverty, his ties with the caliphs, his recording of knowledge, his generosity and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn Muslim ibn Ubayd Allah ibn Abd Allah ibn Shihab al-Zuhri, the imam and eminent scholar, memorizer of his age, Abu Bakr al-Qurashi al-Zuhri al-Madani, who settled in Syria. He was born around the year 50, stayed with Sa'id ibn al-Musayyib for eight years and studied jurisprudence under him, and sat with Urwa ibn al-Zubayr, Ubayd Allah ibn Abd Allah ibn Utba and al-Qasim ibn Muhammad.",
      chapters: [
        {
          title: "Seeking Knowledge in Poverty",
          paragraphs: [
            "al-Zuhri grew up as a boy with no money and no place on the state register. He sat with the scholars of Medina until he became learned, and wrote down everything he heard. Abu al-Zinad said: We used to go around with al-Zuhri to the scholars, and he had tablets and sheets and wrote down everything he heard. We laughed at him, but when people needed him I knew he was the most knowledgeable of them. He used to say: I never entrusted anything to my heart and then forgot it.",
            "His circumstances grew tight and debt weighed on him, so he went to Syria. Qabisa ibn Dhu'ayb brought him in to Abd al-Malik ibn Marwan, who asked him about Umar's ruling on mothers of children. He informed him from Sa'id ibn al-Musayyib. Abd al-Malik said: This is what is written out to the provinces. He assigned him a stipend and stipends for the members of his household, and ordered that he be kept among his companions. After that he stayed with al-Walid, then Sulayman, then Umar ibn Abd al-Aziz, then Hisham, who made him tutor his sons.",
          ],
        },
        {
          title: "The First to Record Knowledge",
          paragraphs: [
            "al-Darawardi said: The first to record and write down knowledge was Ibn Shihab. The people of Syria used to narrate without chains of transmission. When he spoke to them he said: Why do I see that your hadiths have no reins and no halters? al-Walid ibn Muslim said: Our companions have held to chains of transmission since that day. al-Zuhri said: We disliked writing until the rulers forced it on us, and then I saw that I should not forbid it to any Muslim.",
            "Ahmad ibn Hanbal said: al-Zuhri is the best of people in hadith and the finest in chains of transmission. Umar ibn Abd al-Aziz said: No one presented hadith like al-Zuhri. Makhul was asked: Who is the most knowledgeable you have met? He said: Ibn Shihab. They asked: Then who? He said: Ibn Shihab. They asked: Then who? He said: Ibn Shihab. Malik said: Ibn Shihab remained, and he had no equal among the people. al-Layth reported from Abu Salih: I have never seen a scholar more comprehensive than Ibn Shihab. Abu Dawud said: His hadiths number two thousand two hundred.",
          ],
        },
        {
          title: "A Memory That Missed Almost Nothing",
          paragraphs: [
            "Malik said: One day al-Zuhri narrated a hadith, and when he got up I took hold of his mount's rein and asked him to repeat it. He said: You are asking me to repeat? I have never asked any scholar to repeat, and never turned anything back on a scholar. He narrated a hundred hadiths to Malik and then said: How many did you memorize, Malik? He said: Forty. He put his hand on his forehead and said: How has memory decreased? He used to say: I never said to anyone: Repeat it for me.",
            "Ibn Uyayna once asked him to give him a hadith without its chain. He said: Will you climb to the roof without a ladder? He used to say: Knowledge is lost only through forgetting and giving up reviewing it. He said: Holding fast to the Sunnah is salvation. al-Qasim ibn Muhammad directed him to Amra bint Abd al-Rahman and said she had been raised in Aisha's care. He went to her and found her a sea that never runs dry.",
          ],
        },
        {
          title: "His Truthfulness and Generosity",
          paragraphs: [
            "Hisham ibn Abd al-Malik asked him who had taken the greater part in the slander. He said: Abd Allah ibn Ubayy. When Hisham pressed him he said: By God, if a caller from the sky announced that God had made lying lawful, I would not lie. He was among the most generous of people. He once stopped at a well and sought a loan but found none, so he ordered his mount slaughtered and invited the people of the well to it. The people of another well complained to him that they had eighteen women of the family of Umar with no servant, so he borrowed eighteen thousand and provided each with a servant costing a thousand.",
            "Malik said to him: We found that the generous man does not benefit from experience. When what he had ran out he would borrow from his slaves and say: Lend to me as you know me, and I will repay you double as you know. He used to go out to the Bedouin to teach them religion, and a Bedouin came when he had nothing left, so he reached for his turban and gave it to him. Hisham paid eighteen thousand dinars of his debt after he told him that a believer is not stung twice from the same hole.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Some faulted him for keeping company with kings. al-Dhahabi said: Even if he did so, he is the precise and authoritative one, and where is the like of al-Zuhri, may God have mercy on him. He stayed close to the caliphs, teaching them and commanding them to do good, and he used to criticize al-Walid ibn Yazid before Hisham, until al-Walid made a vow to his Lord that if he were given power he would kill al-Zuhri, and God protected him from his evil.",
            "al-Zuhri died in the year 124, or 123 according to another report, at the age of seventy-two. His grave is at Shaghb near Adma in the districts of Palestine. He had a mark of prostration between his eyes, and he used to weep over knowledge and say: Knowledge goes, and many of those who acted on it. May God have mercy on him. Malik said: Sa'id ibn al-Musayyib died and left no book, nor did al-Qasim, nor Urwa, nor Ibn Shihab, so knowledge is what chests have memorized.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "rabia": {
    title: "Rabi'a al-Ra'y: Mufti of Medina",
    plainLesson: { text: "Rabi'a ibn Abi Abd al-Rahman Farrukh al-Taymi, a client of the Taym, known as Rabi'a al-Ra'y, mufti of Medina and scholar of his age. Imam Malik studied jurisprudence under him. He died in 136 AH." },
    lesson: { text: "The life of Rabi'a al-Ra'y: his jurisprudence, his gathering, his standing with Malik and his peers, his piety and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Rabi'a ibn Abi Abd al-Rahman Farrukh, the imam, mufti of Medina and scholar of his age, Abu Uthman al-Qurashi al-Taymi, a client, famous as Rabi'a al-Ra'y, a client of the family of al-Munkadir. He narrated from Anas ibn Malik, Sa'id ibn al-Musayyib, al-Qasim ibn Muhammad, Sulayman ibn Yasar, Salim ibn Abd Allah and Abd al-Rahman al-A'raj.",
      chapters: [
        {
          title: "Scholar of Medina and Giver of Legal Rulings",
          paragraphs: [
            "Rabi'a was the one who gave legal rulings in Medina, and the leading people sat with him. Forty men in turbans were counted in his gathering. When al-Qasim ibn Muhammad was asked about something, he would say: Ask this man, Rabi'a. Yahya ibn Sa'id said: I have not seen anyone sharper than Rabi'a ibn Abi Abd al-Rahman. Ubayd Allah ibn Umar said: He is the one we turn to for our difficult questions, and our scholar and the best of us.",
            "Malik ibn Anas took from him and studied jurisprudence under him. His students included Yahya ibn Sa'id al-Ansari, al-Awza'i, Shu'ba, Sufyan al-Thawri, al-Layth ibn Sa'd, Abd Allah ibn al-Mubarak and Sufyan ibn Uyayna. When al-Zuhri came to Medina he took Rabi'a by the hand and they went into the register house and did not come out until the afternoon. Ibn Shihab came out saying: I did not think there was anyone like you in Medina. Rabi'a came out saying: I did not think anyone had reached the knowledge that Ibn Shihab had.",
          ],
        },
        {
          title: "Rabi'a al-Ra'y",
          paragraphs: [
            "He was called Rabi'a al-Ra'y and was among the imams of independent legal reasoning. Rabi'a said of himself: I found giving my opinion easier for me than bearing the burden of hadith. He used to say to Ibn Shihab: I speak by my opinion, and whoever wishes may take it and whoever wishes may leave it, while you narrate from the Prophet (peace and blessings be upon him) and it is preserved. When Abd al-Aziz ibn Abi Salama came to Iraq and heard them say Rabi'a al-Ra'y, he said: People of Iraq, by God, I have not seen anyone who preserved the Sunnah better than he did. Abd al-Aziz ibn al-Majishun said: By God, I have not seen anyone more careful of the Sunnah than Rabi'a.",
            "Sufyan ibn Uyayna said: When we saw a student of hadith frequenting three men we would laugh at him: Rabi'a, Muhammad ibn Abi Bakr ibn Hazm and Ja'far ibn Muhammad, because they were not precise in hadith. al-Dhahabi said: Rabi'a was a vessel of knowledge. Ahmad ibn Hanbal, Abu Hatim and a group held him reliable. Ahmad said: Abu al-Zinad is more knowledgeable than he.",
          ],
        },
        {
          title: "His Piety and His Grief for Himself",
          paragraphs: [
            "Rabi'a wept one day and was asked: What makes you weep? He said: Present showing off and hidden desire. He said: People with their scholars are like children in their mothers' laps, obeying if they command and stopping if they forbid. It is authentically reported that he said: Knowledge is the means to every virtue.",
            "For a long time he was a devout worshipper, praying night and day, then he sat with the people and spoke with sense and intelligence. He came to Abu al-Abbas, who ordered a slave girl for him, and he refused. He gave him five thousand dirhams to buy one with, and he refused to accept them. He spent forty thousand dinars on his brothers. When he went to Iraq he said to Malik: If you hear that I narrated to them or gave them rulings, do not count it on me. He stayed in his house and narrated nothing to them until he returned.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Rabi'a was tried by an informing that Abu al-Zinad made against him, and he was flogged and his head and beard were shaved. Then God pardoned them all, and the report of Abu al-Zinad will come in his own lesson. Malik said: The sweetness of jurisprudence left when Rabi'a ibn Abi Abd al-Rahman died. Malik said: Rabi'a was the quickest of all in giving an answer.",
            "Rabi'a died in the year 136 in Medina, or it is said in al-Anbar, may God have mercy on him. He was a learned jurist who preserved jurisprudence and hadith. Sawwar ibn Abd Allah al-Anbari, when asked, said: I have not seen anyone more knowledgeable than Rabi'a al-Ra'y, nor al-Hasan, nor Ibn Sirin.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-zinad": {
    title: "Abu al-Zinad: Jurist of the People of Medina",
    plainLesson: { text: "Abd Allah ibn Dhakwan, known as Abu al-Zinad, jurist and memorizer of the people of Medina, and holder of the soundest chain from Abu Hurayra. He died in 130 AH." },
    lesson: { text: "The life of Abu al-Zinad: his knowledge and memory, his work in writing and accounts, his rivalry with Rabi'a and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu al-Zinad Abd Allah ibn Dhakwan, the imam, jurist, memorizer and mufti, Abu Abd al-Rahman al-Qurashi al-Madani. His father was a client of the family of Uthman. He was born around the year 65, in the lifetime of Ibn Abbas.",
      chapters: [
        {
          title: "Commander of the Believers in Hadith",
          paragraphs: [
            "Abu al-Zinad narrated from Anas ibn Malik, Urwa ibn al-Zubayr, Ibn al-Musayyib, Kharija ibn Zayd, Ubayd Allah ibn Abd Allah ibn Utba, Ali ibn al-Husayn, al-Qasim ibn Muhammad and Abd al-Rahman al-A'raj, from whom he narrated much and was firm, and he narrated in mursal form from Ibn Umar. Malik, al-Layth, Sufyan al-Thawri, Sufyan ibn Uyayna, Musa ibn Uqba and his son Abd al-Rahman narrated from him.",
            "Ahmad ibn Hanbal said: Sufyan used to call Abu al-Zinad the Commander of the Believers in hadith. Ahmad said: He is more knowledgeable than Rabi'a. Yahya ibn Ma'in said: Reliable and an authority. al-Bukhari said: The soundest of all chains is Malik from Nafi' from Ibn Umar, and the soundest chain of Abu Hurayra is Abu al-Zinad from al-A'raj from Abu Hurayra. Ali ibn al-Madini said: After the senior Tabi'in there was no one in Medina more knowledgeable than Ibn Shihab, Yahya ibn Sa'id al-Ansari, Abu al-Zinad and Bukayr al-Ashajj.",
          ],
        },
        {
          title: "A Man of Writing and Accounts",
          paragraphs: [
            "Abu al-Zinad was the jurist of the people of Medina, a man of writing and accounts. He was the clerk of the Umayyad governors in Medina, and Umar ibn Abd al-Aziz put him in charge of the treasury of Kufa. The jurists of Medina used to go to Umar ibn Abd al-Aziz, except Sa'id ibn al-Musayyib, and Umar was content that there be a messenger between them. Abu al-Zinad was that messenger.",
            "He went as a delegate to Hisham ibn Abd al-Malik with the accounts of the register of Medina, and sat with Hisham along with Ibn Shihab. Hisham asked Ibn Shihab in which month Uthman used to pay out the stipends to the people of Medina, and he said: I do not know. He asked Abu al-Zinad, who said: In Muharram. Hisham said to Ibn Shihab: Abu Bakr, this is knowledge I gained today. He said: The gathering of the Commander of the Believers is worthy of gaining knowledge in.",
          ],
        },
        {
          title: "Between Him and Rabi'a",
          paragraphs: [
            "Abu al-Zinad and Rabi'a al-Ra'y were the two jurists of the city in their time, and there was an exchange of insults between them. al-Layth ibn Sa'd said: I saw Abu al-Zinad with three hundred followers behind him, students of jurisprudence, poetry and other things. Then it was not long before he was left alone and they turned to Rabi'a. Abu al-Zinad informed against Rabi'a until he was flogged. Then the governor of Medina had a house of mud built around Abu al-Zinad until he faced death, and Rabi'a could not stay silent and interceded for him until he was released. al-Dhahabi said: Hatred between rivals comes to something worse than this.",
            "Rabi'a used to say of him: He is neither reliable nor satisfactory. al-Dhahabi said: There is a consensus that Abu al-Zinad is reliable and satisfactory, and Malik narrated much from him in his Muwatta'. Abu Hanifa, who had seen both men, was asked: You are the most knowledgeable jurist of your town, and practice follows Rabi'a? Abu al-Zinad said: Woe to you, a handful of good fortune is better than a bag of knowledge. Ibn Uyayna said: I saw no governor in Medina other than him, and he had a good character.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abu al-Zinad was asked: Why do you love dirhams when they bring you closer to this world? He said: Though they bring me closer to it, they have also protected me from it. al-Thawri was asked: Did you sit with Abu al-Zinad? He said: I did not see a governor in Medina other than him.",
            "Abu al-Zinad died suddenly in his washing place on the night of Friday, the seventeenth of Ramadan in the year 130, at the age of sixty-six, or 131 according to another report, may God have mercy on him. He was reliable, of many hadiths, eloquent, with insight into Arabic, learned and wise, one whose narration is authoritative when reliable people narrate from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hisham-urwa": {
    title: "Hisham ibn Urwa: Shaykh of Islam",
    plainLesson: { text: "Hisham ibn Urwa ibn al-Zubayr ibn al-Awwam, Abu al-Mundhir al-Zubayri al-Madani, narrated from his father Urwa from Aisha. al-Mansur prayed over him in Baghdad in 146 AH." },
    lesson: { text: "The life of Hisham ibn Urwa: his lineage, his narration from his father, his honor among the Umayyads and the Abbasids, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hisham ibn Urwa ibn al-Zubayr ibn al-Awwam, the reliable imam and shaykh of Islam Abu al-Mundhir al-Qurashi al-Asadi al-Zubayri al-Madani, born in the year 61. He is a grandson of Asma bint Abi Bakr's son, and descends from Safiyya, the sister of al-Abbas.",
      chapters: [
        {
          title: "From a House of Knowledge",
          paragraphs: [
            "Hisham heard from his father Urwa ibn al-Zubayr, one of the seven jurists of Medina, who narrated from his sister Aisha, Mother of the Believers. He heard from his uncle Abd Allah ibn al-Zubayr, and saw Ibn Umar and remembered that he prayed for him and wiped his head. He could have heard from Jabir, Sahl ibn Sa'd and Anas, but no narration from them came to him.",
            "Shu'ba, Malik, Sufyan al-Thawri and many others narrated from him. He agreed with al-Zuhri from his father in the hadith about the taking away of knowledge, and Abu al-Aswad, the orphan ward of Urwa, and Yahya ibn Abi Kathir agreed with him. Wuhayb ibn Khalid said: Hisham ibn Urwa came to us and he was like al-Hasan and Ibn Sirin. Ibn Sa'd said: He was reliable, firm, of many hadiths and an authority. Abu Hatim said: Reliable, an imam. His hadith is relied on in the Muwatta', the Sahihs and the Sunan.",
          ],
        },
        {
          title: "A Remnant Among His People",
          paragraphs: [
            "Muhammad ibn Ali, father of al-Mansur, left his will with Hisham ibn Urwa. al-Mansur said to him one day: Abu al-Mundhir, do you remember the day I entered upon you with my brothers and my father, while you were drinking barley gruel through a reed straw, and when we left our father said: Recognize this shaykh's right, for there will always be a remnant of knowledge among your people as long as he remains? He said: I do not remember that, Commander of the Believers. When al-Mansur pressed him, he said: God has accustomed me to nothing in truthfulness but good.",
            "It is narrated that Hisham reached for the hand of Abu Ja'far al-Mansur to kiss it, and he stopped him and said: Son of Urwa, we honor you too much for it and honor it too much for anyone else. Hisham borrowed a hundred thousand, and sheltered the young men of his people and gave a banquet for them. When al-Mansur asked for it to be settled, he returned it to him, thinking it a great amount, and ordered ten thousand for him. He told him that his father had narrated to him that whoever gives a gift with a good heart, the giver and the taker are blessed, though the narration on this is mursal.",
          ],
        },
        {
          title: "The Narrations of the Iraqis from Him",
          paragraphs: [
            "Ya'qub ibn Shayba said: Hisham was firm, and nothing was held against him until he went to Iraq, where he became expansive in narration and narrated in mursal form from his father things he had heard from someone other than his father who had them from his father. He came to Kufa three times. The first time he would say: My father told me, he said: I heard Aisha. The second: My father informed me from Aisha. The third: My father from Aisha, meaning he narrated in mursal form.",
            "al-Dhahabi said: The man is an absolute authority. No one is immune from slips and forgetfulness, and Hisham never became confused, which is certain. His hadith is relied on in the Muwatta', the Sahihs and the Sunan. Show me one of the great imams who was safe from error and mistake. His hadiths numbered over a thousand.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Hisham ibn Urwa died in Baghdad in the year 146, and Abu Ja'far al-Mansur prayed over him. It is also said 147, and it is said he lived eighty-seven years, may God have mercy on him. His house remained a house of knowledge, narrating from his father from his grandmother Aisha and Abu Bakr al-Siddiq (may God be pleased with them).",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "yahya-ansari": {
    title: "Yahya ibn Sa'id al-Ansari: The Most Reliable of People",
    plainLesson: { text: "Yahya ibn Sa'id ibn Qays al-Ansari al-Najjari, judge and mufti of the Sanctuary of the Messenger of God in his time, student of the seven jurists, and narrator of the hadith on intentions. He died in 143 AH." },
    lesson: { text: "The life of Yahya ibn Sa'id al-Ansari: his sitting with the seven jurists, his precision, his judgeship, his story with Rabi'a and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Yahya ibn Sa'id ibn Qays ibn Amr, the imam, learned and excellent scholar, scholar of Medina in his time and the shaykh of its scholars, Abu Sa'id al-Ansari al-Khazraji al-Najjari al-Madani, the judge, born before the year 70 in the time of Abd Allah ibn al-Zubayr.",
      chapters: [
        {
          title: "Student of the Seven Jurists",
          paragraphs: [
            "Yahya ibn Sa'id heard Anas ibn Malik and al-Sa'ib ibn Yazid, and heard Sa'id ibn al-Musayyib, al-Qasim ibn Muhammad, Sulayman ibn Yasar, Ali ibn al-Husayn and Amra bint Abd al-Rahman. He sat with the seven jurists until he was called the student of the seven jurists. al-Hakim said: He was the judge and mufti of the Sanctuary of the Messenger of God (peace and blessings be upon him) in his time.",
            "al-Zuhri narrated from him despite being senior to him, as did Malik, Shu'ba, Sufyan al-Thawri, al-Awza'i, al-Layth ibn Sa'd, Abd Allah ibn al-Mubarak, Sufyan ibn Uyayna and the judge Abu Yusuf. He is the narrator of the hadith that deeds are by intentions. It became famous through him until about two hundred narrators narrated it from him.",
          ],
        },
        {
          title: "The Most Reliable of People",
          paragraphs: [
            "Ahmad ibn Hanbal said: Yahya ibn Sa'id al-Ansari is the most reliable of people. Ayyub al-Sakhtiyani, on coming from Medina, was asked: Who is the most learned jurist you left there? He said: Yahya ibn Sa'id al-Ansari. Sufyan said: I met three memorizers: Isma'il ibn Abi Khalid, Abd al-Malik ibn Abi Sulayman and Yahya ibn Sa'id al-Ansari. al-Thawri said: Yahya ibn Sa'id was more eminent in the eyes of the people of Medina than al-Zuhri. al-Nasa'i said: Reliable and firm.",
            "Yahya ibn Sa'id al-Qattan used to put him ahead of al-Zuhri, because he had seen him and had not seen al-Zuhri, and he said: al-Zuhri's narrations were disputed and Yahya's were not. Ubayd Allah ibn Umar said: Yahya ibn Sa'id would speak to us and his words would flow over us like pearls, and when Rabi'a appeared he would cut off his speech out of respect for Rabi'a, each of them honoring the other.",
          ],
        },
        {
          title: "His Asceticism and His Judgeship",
          paragraphs: [
            "Yahya lived simply. Abu Ja'far al-Mansur appointed him judge and he judged at al-Hashimiyya, and his condition did not change. He was asked about it and said: Whoever has a single self is not changed by money. He went out to Ifriqiya for an inheritance of his, and Rabi'a asked for the post for him. He returned with the inheritance, which was five hundred dinars. Rabi'a locked the door on them both and called for his money belt, and put it before Rabi'a and said: By God, I did not hide a single dinar of it except what we spent on the road. Then he counted out two hundred and fifty dinars, gave them to Rabi'a and took the same, and divided it with him.",
            "Jarir ibn Hazim asked him about the imams he had met, what their view was about Abu Bakr, Umar and Ali. He said: Glory be to God, I have not seen anyone doubt the superiority of Abu Bakr and Umar over Ali. The disagreement was only about Ali and Uthman. He used to say in his gathering: O God, keep us safe, keep us safe.",
          ],
        },
        {
          title: "His Words on Knowledge",
          paragraphs: [
            "Yahya ibn Sa'id said: The people of knowledge are people of latitude. Muftis have always differed, so this one makes lawful and that one makes unlawful. A question may come to one of them like a mountain, and when its door is opened for him he says: How easy this is. He said: That I had written down everything I heard is dearer to me than having what I have. He used to say to Salim ibn Abd Allah: Did you hear this from Ibn Umar? He would say: Yes, more than a hundred times.",
            "A crier was heard shouting in the Sacred Mosque in the days of Marwan: No one gives rulings to the pilgrim in the mosque except Yahya ibn Sa'id, Ubayd Allah ibn Umar and Malik ibn Anas.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Yahya ibn Sa'id died at al-Hashimiyya near Kufa in the year 143, at the age of over seventy, or 144 according to another report, may God have mercy on him. Hammad ibn Zayd said: No one has a book of mine, and if one did, it would please me for it to belong to Yahya ibn Sa'id al-Ansari.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-munkadir": {
    title: "Muhammad ibn al-Munkadir: Master of the Reciters",
    plainLesson: { text: "Muhammad ibn al-Munkadir al-Taymi al-Madani, the imam, memorizer and model, master of the reciters. Almost no one asked him about a hadith without his weeping. He died in 130 AH." },
    lesson: { text: "The life of Muhammad ibn al-Munkadir: his worship, his weeping, his devotion to his mother, his generosity and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn al-Munkadir ibn Abd Allah al-Taymi, the imam, memorizer, model and shaykh of Islam, Abu Abd Allah al-Qurashi al-Taymi al-Madani, born some years after thirty. He heard from Aisha, Abu Hurayra, Ibn Umar, Jabir, Ibn Abbas, Ibn al-Zubayr, Anas, Sa'id ibn al-Musayyib, Urwa ibn al-Zubayr and his father.",
      chapters: [
        {
          title: "One of the Mines of Truthfulness",
          paragraphs: [
            "al-Zuhri, Hisham ibn Urwa, Malik, Shu'ba, Sufyan al-Thawri, Sufyan ibn Uyayna, al-Awza'i, Abu Hanifa and Ja'far al-Sadiq narrated from him, and he has about two hundred hadiths. Sufyan said: He was one of the mines of truthfulness, and the righteous would gather to him. He did not meet anyone more deserving that people accept from him when he said: The Messenger of God (peace and blessings be upon him) said.",
            "Ya'qub al-Fasawi said: He is the peak of precision, memory and asceticism, an authority. Ibn Ma'in and Abu Hatim said: Reliable. Malik said: Ibn al-Munkadir was the master of the reciters, and almost no one asked him about a hadith without his weeping. Abu Hatim al-Busti said: He was among the masters of the reciters, who could not hold back tears when he read a hadith of the Messenger of God (peace and blessings be upon him).",
          ],
        },
        {
          title: "His Weeping and His Fear",
          paragraphs: [
            "One night as he stood in prayer, he began to weep and his weeping grew so much that his family were alarmed. They sent for Abu Hazim, who came and said: What made you weep? He said: A verse passed me, and he mentioned the verse in which it is said that something will appear to people on the Day of Resurrection from God that they had never reckoned: \"and there will appear unto them, from their Lord, that wherewith they never reckoned\" (39:47, Pickthall). Abu Hazim wept with him and their weeping grew intense. He was distressed at the time of death and was asked: Why the distress? He mentioned the same verse and said: I fear that something will appear to me from God that I had never reckoned.",
            "When he wept he would wipe his face and beard with his tears and say: It has reached me that the Fire does not eat a place touched by tears. He said: I struggled with myself for forty years until it became upright. He used to say: How many an eye is wakeful for my provision in the darknesses of land and sea.",
          ],
        },
        {
          title: "His Devotion to His Mother",
          paragraphs: [
            "Ibn al-Munkadir would put his cheek on the ground and say to his mother: Get up and put your foot on my cheek. He said: My brother Umar spent the night praying, and I spent the night massaging my mother's foot, and I would not wish my night to be like his. Sa'id ibn Amir reported from him: I go in at night and it overwhelms me, and I get up in the morning without having satisfied my need from it.",
            "Ibn al-Munkadir devoted himself to worship as a boy, and they were a household of worship. It used to be said: Abu Bakr and Umar, the sons of al-Munkadir, no one knows which is better. He was a chief who fed people, and the reciters gathered at his house. He sent forty dinars to Safwan ibn Sulaym to free him for the worship of his Lord. He was asked: Which part of the world do you love most? He said: Doing favors for brothers.",
          ],
        },
        {
          title: "His Shame Before God",
          paragraphs: [
            "Ibn al-Munkadir followed the funeral of a foolish man and was criticized. He said: By God, I am ashamed before God to see His mercy fall short of anyone. Ibn Wahb reported from Ibn Zayd that Ibn al-Munkadir saw in the middle of the night a man by one of the pillars of the mosque swearing on God to give His servants rain in a drought. It was not long before a cloud came. Ibn al-Munkadir followed him until he entered his house, and he was a Persian man making cups. He offered him funds that would free him for the next world and he refused, saying: Do not mention me to anyone until I die. Ibn al-Munkadir told nobody of it until the man died.",
            "al-Walid ibn Yazid had summoned him with a number of jurists, and they gave him a ruling on divorcing his wife Umm Salama. He gave the ruling according to the word of Jabir that the Prophet (peace and blessings be upon him) said: There is no divorce of what one does not own and no freeing of what one does not own. Once he went on pilgrimage and gave away everything he had until he was left in a loincloth. He used to take his children on pilgrimage and say: I present them to God.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Muhammad ibn al-Munkadir died in the year 130, or 131 according to another report, may God have mercy on him. Ibn al-Majishun said: Seeing Muhammad ibn al-Munkadir benefits me in my religion. He was as al-Fasawi described him: the peak of precision, memory and asceticism.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- makkah ---
  "ata": {
    title: "Ata ibn Abi Rabah: Mufti of the Sacred Mosque",
    plainLesson: { text: "Ata ibn Abi Rabah, the Meccan client of Quraysh, mufti of the Sacred Mosque and the most knowledgeable of people in the rites of Hajj. The fatwa of the people of Mecca came to rest with him. He died in 115 AH, over eighty years old." },
    lesson: { text: "The life of Ata ibn Abi Rabah: his upbringing, his knowledge of the rites, his fatwas in Mecca, his stand before Abd al-Malik ibn Marwan, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ata ibn Abi Rabah Aslam, the imam, shaykh of Islam and mufti of the Sacred Mosque, Abu Muhammad, a client of Banu Jumah (some say of Banu Fihr). He grew up in Mecca and was born during the caliphate of Uthman, two years into it. His father was Nubian. He was black, one-eyed, flat-nosed, with a paralyzed hand and a limp, and he went blind at the end of his life. His hand was struck in the days of Ibn al-Zubayr.",
      chapters: [
        {
          title: "He met two hundred Companions",
          paragraphs: [
            "Ata heard from Aisha, Umm Salama, Abu Hurayra, Ibn Abbas, Ibn Umar, Jabir, Ibn al-Zubayr and a number of other Companions. He said: \"I met two hundred of the Companions of the Messenger of Allah, peace and blessings be upon him.\" Mujahid, Amr ibn Dinar, al-Zuhri, Qatada, Ayyub al-Sakhtiyani, al-Awzai, al-Layth ibn Sa'd and a great many others narrated from him.",
            "A woman sent to Ibn Abbas to ask him about something, and he said: \"People of Mecca, you crowd around me when you have Ata among you?\" Abu Ja'far al-Baqir said to the people who had gathered around him: \"Go to Ata. By Allah, he is better for you than I am.\" He also said: \"No one is left on the face of the earth more knowledgeable of the rites of Hajj than Ata.\" Abd al-Aziz ibn Abi Hazim reported from his father: \"I have not met anyone more knowledgeable of Hajj than Ata ibn Abi Rabah.\" He performed Hajj more than seventy times.",
          ],
        },
        {
          title: "None gives fatwa but Ata",
          paragraphs: [
            "The fatwa of the people of Mecca came to rest with Ata and Mujahid, most of it with Ata. The Umayyads used to order a crier during Hajj to call out: \"None gives fatwa to the people but Ata ibn Abi Rabah, and if Ata is absent, then Abd Allah ibn Abi Najih.\"",
            "Malik said: Amr ibn Dinar, Mujahid and others of the people of Mecca used to debate one another, until Ata went out to Medina; when he came back to them, his superiority over them became clear. Abu Hazim al-A'raj said: \"Ata surpassed the people of Mecca in fatwa.\"",
          ],
        },
        {
          title: "His stand before Abd al-Malik ibn Marwan",
          paragraphs: [
            "Ata went in to Abd al-Malik ibn Marwan in Mecca during his caliphate. Abd al-Malik rose to him, greeted him, and seated him beside him on the couch, and said: \"Abu Muhammad, what is your need?\" Ata said: \"Commander of the Faithful, fear Allah regarding the sanctuary of Allah and the sanctuary of His Messenger, and keep it cared for with upkeep. Fear Allah regarding the children of the Muhajirun and the Ansar. Fear Allah regarding the people of the frontiers, for they are the fortress of the Muslims. And do not shut your door against those who stand at it.\" He said: \"I will.\" Then he said to him: \"You have only asked us for other people's needs, and we have met them. What is your own need?\" Ata said: \"I have no need from any created being.\" Abd al-Malik said: \"By your father, this is nobility. By your father, this is true leadership.\"",
            "Ata was once asked about something and said: \"I do not know. That is half of knowledge.\" He was asked: \"Will you not speak from your own opinion?\" He said: \"I am ashamed before Allah that He should be obeyed on earth by my opinion.\" Once he said: \"I wish I had a good command of Arabic,\" and he was then ninety years old.",
          ],
        },
        {
          title: "His worship and his death",
          paragraphs: [
            "Ibn Jurayj said: \"The mosque was Ata's bed for twenty years, and he was among the best of people in prayer. After he grew old and weak, he would stand for prayer and recite two hundred verses of al-Baqara while standing, without anything of him shifting.\" Umar ibn Dharr said: \"I have never seen anyone like Ata. I never saw him in a shirt, and I never saw him in a garment worth five dirhams.\"",
            "Ata died in Ramadan. It is said in 114 AH, but Ibn Jurayj, Ibn Uyayna, al-Waqidi, Abu Nu'aym and al-Fallas said 115 AH, and that is the more sound. Al-Waqidi said he lived eighty-eight years. Al-Awzai said: \"Ata died on the day he died as the one with whom people were most pleased on earth.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "mujahid": {
    title: "Mujahid ibn Jabr: Shaykh of the Exegetes",
    plainLesson: { text: "Mujahid ibn Jabr al-Makki, client of the family of al-Sa'ib al-Makhzumi. He presented the Quran to Ibn Abbas three times and became the most knowledgeable of people in exegesis. He died while prostrating in 102 AH." },
    lesson: { text: "The life of Mujahid ibn Jabr: his presenting the Quran to Ibn Abbas, his leadership in exegesis, his companionship with Ibn Umar, and his death in prostration.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Mujahid ibn Jabr, the imam, shaykh of the reciters and exegetes, Abu al-Hajjaj al-Makki, client of the family of al-Sa'ib ibn Abi al-Sa'ib al-Makhzumi. He took the Quran, exegesis and jurisprudence from Ibn Abbas, and heard from Abu Hurayra, Aisha, Sa'd ibn Abi Waqqas, Ibn Umar, Jabir ibn Abd Allah and others.",
      chapters: [
        {
          title: "I presented the Quran three times",
          paragraphs: [
            "Mujahid said: \"I presented the Quran to Ibn Abbas thirty times.\" He also said: \"I presented the Quran to Ibn Abbas three times, stopping him at every verse and asking him: about what was it revealed and how was it?\" From him he took exegesis until he became the shaykh of the exegetes.",
            "Sufyan al-Thawri said: \"Take exegesis from four: Mujahid, Sa'id ibn Jubayr, Ikrima and al-Dahhak.\" Qatada said: \"The most knowledgeable of those who remain in exegesis is Mujahid.\" Ibn Jurayj said: \"That I should have heard from Mujahid and say 'I heard Mujahid' is dearer to me than my family and my wealth.\" Qatada also said: \"The most knowledgeable of those who remain in the lawful and unlawful is al-Zuhri, and the most knowledgeable of those who remain in the Quran is Mujahid.\"",
          ],
        },
        {
          title: "I wanted to serve him, and he served me",
          paragraphs: [
            "Mujahid said: \"I accompanied Ibn Umar wanting to serve him, but he served me, and at times Ibn Umar held the stirrup for me.\" When al-A'mash saw Mujahid he would look down on him for his humility and plain dress, until he said: \"He is like the owner of a donkey whose donkey has strayed, and he is distressed. But when he speaks, pearls come out of his mouth.\"",
            "Mujahid said: \"We sought this knowledge without any intention in it, and then Allah granted the intention afterward.\" He said: \"I do not know which of the two favors is greater: that He guided me to Islam, or that He spared me these whims.\" Salama ibn Kuhayl said: \"I have seen no one seeking the face of Allah with this knowledge except three: Ata, Mujahid and Tawus.\"",
          ],
        },
        {
          title: "He witnessed the death of Umar ibn Abd al-Aziz",
          paragraphs: [
            "Mujahid came to Sulayman ibn Abd al-Malik, and later witnessed the death of Umar ibn Abd al-Aziz. Umar had asked him: \"What do people say about me?\" He said: \"They say you are bewitched.\" Umar asked a servant of his who had given him something to drink, and the servant admitted that he had been given a thousand dinars for it and promised his freedom. Umar ordered the thousand to be thrown into the public treasury, and said to the servant: \"Go where no one will see you.\"",
          ],
        },
        {
          title: "He died in prostration",
          paragraphs: [
            "Abu Nu'aym, al-Haytham ibn Adi, al-Mada'ini and a group said: Mujahid died while prostrating in 102 AH. It is also said 103 and 104 AH. Ibn Jurayj said he reached eighty-three years. As for the one who said he died in 100 AH, his statement is irregular, for Mujahid witnessed the death of Umar ibn Abd al-Aziz.",
            "A group of reciters recited to him, among them Abd Allah ibn Kathir and Abu Amr ibn al-Ala. Ikrima, Tawus, Ata, Amr ibn Dinar, Ibn Abi Najih, Mansur ibn al-Mu'tamir, al-A'mash, Ayyub al-Sakhtiyani, Qatada and a great many others narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ikrima": {
    title: "Ikrima: Scholar of This Community",
    plainLesson: { text: "Ikrima, the client of Ibn Abbas, of Berber origin. He carried the exegesis and knowledge of Ibn Abbas and traveled with it through the lands. Al-Sha'bi said: \"None remains more knowledgeable of the Book of Allah than Ikrima.\" He died in Medina in 105 AH." },
    lesson: { text: "The life of Ikrima, client of Ibn Abbas: his learning from his master, his journeys with exegesis, his standing with the imams, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ikrima, the great scholar, memorizer and exegete, Abu Abd Allah, of Berber origin, client of Ibn Abbas. He was a resident of Medina, lived in Mecca, and came to Egypt, Ifriqiya and Khorasan. He traveled much, going around the lands with the knowledge of Ibn Abbas.",
      chapters: [
        {
          title: "Client of Ibn Abbas and servant of his knowledge",
          paragraphs: [
            "Ibn Abbas pressed Ikrima hard in learning the Quran and the sunnahs, so that it is reported from Ikrima that Ibn Abbas used to put shackles on his legs for that. Ikrima said: \"I sought knowledge for forty years, and I was giving fatwa at the door while Ibn Abbas was in the house.\"",
            "When Ibn Abbas died, Ikrima was still a slave who had not been freed, and Ali ibn Abd Allah ibn Abbas sold him. It was said to him: \"Are you selling your father's knowledge?\" So he bought him back and freed him. It is reported that Ikrima asked Abu Umama ibn Sahl: \"Did you hear Ibn Abbas say: 'Whatever Ikrima narrates from me, believe it, for he has not lied about me'?\" He said: \"Yes.\"",
          ],
        },
        {
          title: "Scholar of this community",
          paragraphs: [
            "Al-Sha'bi said: \"None remains more knowledgeable of the Book of Allah than Ikrima.\" Qatada said: \"The most knowledgeable of people in the lawful and unlawful is al-Hasan, in the rites Ata, and in exegesis Ikrima.\" Sa'id ibn Jubayr was asked: \"Do you know anyone more knowledgeable than you?\" He said: \"Yes, Ikrima.\"",
            "Jabir ibn Zayd used to hand questions to Amr ibn Dinar to ask Ikrima, saying: \"This is Ikrima, client of Ibn Abbas, this is the ocean, so ask him.\" Abu al-Sha'tha used to say: \"This is Ikrima, client of Ibn Abbas, the most knowledgeable of people.\" Al-Abbas ibn Musab used to say: \"He was the most knowledgeable in exegesis of the students of Ibn Abbas.\"",
          ],
        },
        {
          title: "Do you think I would not buy the knowledge of Ibn Abbas?",
          paragraphs: [
            "When Ikrima came to al-Janad, Tawus ibn Kaysan gave him a fine riding camel worth sixty dinars. It was said to Tawus: \"What will this slave do with a camel worth sixty dinars?\" He said: \"Do you think I would not buy the knowledge of Ibn Abbas for sixty dinars?\"",
            "Ikrima came to Shahr ibn Hawshab in Jurjan, and it was said to him: \"Shall we not go to him?\" He said: \"Go to him, for there was never a community but it had a scholar, and the client of Ibn Abbas is the scholar of this community.\" Ikrima married the wife of Sa'id ibn Jubayr after he was killed, and Ibrahim al-Nakha'i said when Sa'id was killed: \"He left behind no one like him.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ikrima died in Medina. It is said 104 AH, but a group including Ibn Numayr, al-Fallas and Abu Ubayd said 105 AH, and that is the most correct. It is also said 106 and 107 AH. He was eighty years old.",
            "Ikrima and the poet Kuthayyir Azza died on the same day, and people said: \"The jurist of the people has died, and the poet of the people.\" None attended their funerals but the black people of Medina.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "amr-dinar": {
    title: "Amr ibn Dinar: The Most Reliable of the Memorizers",
    plainLesson: { text: "Amr ibn Dinar al-Jumahi al-Makki, shaykh of the Sacred Mosque in his time, who gave fatwa in Mecca for thirty years. Shu'ba said: \"I have seen none more reliable in hadith than Amr ibn Dinar.\" He died in 126 AH." },
    lesson: { text: "The life of Amr ibn Dinar: his leadership of the Sacred Mosque, his reliability in hadith, his worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amr ibn Dinar, the great imam and memorizer, Abu Muhammad al-Jumahi, their client, al-Makki, al-Athram, of Persian descent. He was born in the governorship of Mu'awiya, in 45 or 46 AH, and was shaykh of the Sacred Mosque in his time.",
      chapters: [
        {
          title: "Shaykh of the Sacred Mosque",
          paragraphs: [
            "Amr ibn Dinar heard from Ibn Abbas, Ibn Umar, Jabir ibn Abd Allah, Anas ibn Malik, Ibn al-Zubayr, Abu Sa'id, Abu Hurayra and other Companions. He gave fatwa in Mecca for thirty years, and was one of the vessels of knowledge and the imams of independent legal reasoning.",
            "Ibn Abi Mulayka, who was older than he, narrated from him, as did Qatada, al-Zuhri, Ayyub al-Sakhtiyani, Abd Allah ibn Abi Najih, Ibn Jurayj, Shu'ba, Sufyan al-Thawri, Sufyan ibn Uyayna and a great many others. Abu Ja'far al-Baqir said: \"Meeting Amr ibn Dinar increases my desire for Hajj.\"",
          ],
        },
        {
          title: "I have seen none more reliable in hadith",
          paragraphs: [
            "Shu'ba said: \"I have seen none more reliable in hadith than Amr ibn Dinar.\" Ibn Uyayna said: \"Amr is trustworthy, trustworthy, trustworthy. We had no one more learned in jurisprudence than Amr ibn Dinar, nor more knowledgeable, nor a better memorizer.\" Abd Allah ibn Abi Najih said: \"I have never seen anyone more learned in jurisprudence than Amr ibn Dinar, not Ata, not Mujahid, not Tawus. In our land there was none more knowledgeable than Amr ibn Dinar, nor in the whole earth.\"",
            "Amr never left going to the mosque. He was carried on a donkey and rode it only because he was crippled. He used to say: \"I forbid anyone to write down from me. I have never written anything from anyone; I used to memorize.\" He narrated by meaning, and he was a jurist. Sufyan said: \"When Amr ibn Dinar began a hadith, he brought it sound and straight.\"",
          ],
        },
        {
          title: "A third for sleep and a third for prayer",
          paragraphs: [
            "Amr ibn Dinar divided the night into three parts: a third he slept, a third he reviewed his hadith, and a third he prayed. Sufyan met him when his teeth had fallen out, and without long sitting with him he would not have understood his speech. Shu'ba said: \"I sat with Amr ibn Dinar for five hundred sessions and memorized from him only a hundred hadiths, one hadith for every five sessions.\"",
            "The people of Medina accused him of Shi'ism and of bias against Ibn al-Zubayr, but Yahya ibn Ma'in said: \"There is nothing wrong with him. He is innocent of what they say.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Amr ibn Dinar died in 126 AH. Ibn Hajar described him in al-Taqrib as trustworthy and firmly reliable. When Sufyan was told that people were writing down from Amr, he said: \"That was hard on him; he liked that nothing be written from him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala", "Ibn Hajar, Taqrib al-Tahdhib"],
    },
  },
  "said-jubayr": {
    title: "Sa'id ibn Jubayr: The Martyr",
    plainLesson: { text: "Sa'id ibn Jubayr al-Asadi al-Kufi, reciter and exegete, who combined the sciences of the Quran, Hajj and the lawful and unlawful more than anyone of his time. Al-Hajjaj killed him unjustly in Sha'ban 95 AH." },
    lesson: { text: "The life of Sa'id ibn Jubayr: his knowledge, his worship, his flight from al-Hajjaj, his debate with him, and his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sa'id ibn Jubayr ibn Hisham, the imam, memorizer, reciter, exegete and martyr, Abu Muhammad (some say Abu Abd Allah) al-Asadi al-Kufi, one of the closest students of Ibn Abbas. He was called \"the master critic of the scholars.\"",
      chapters: [
        {
          title: "The most comprehensive of them in these sciences",
          paragraphs: [
            "Khusayf said: \"The most knowledgeable of them in the Quran was Mujahid, in Hajj Ata, in the lawful and unlawful Tawus, in divorce Sa'id ibn al-Musayyib, and the most comprehensive of them in these sciences was Sa'id ibn Jubayr.\" Ali ibn al-Madini said: \"Among the students of Ibn Abbas there is none like Sa'id ibn Jubayr, not Tawus and not anyone.\"",
            "Ali ibn al-Husayn asked a man: \"Do you sit with Sa'id ibn Jubayr?\" He said: \"Yes.\" So he praised sitting with him and his hadith. Sa'id used to complete the Quran every two nights. It is reported that he would complete it between Maghrib and Isha in Ramadan, and that he once entered the Kaaba and recited the Quran in a single rak'a.",
          ],
        },
        {
          title: "Fleeing from al-Hajjaj",
          paragraphs: [
            "When al-Hajjaj's rule became harsh, Sa'id ibn Jubayr left in flight until he reached Isfahan, and its people took from him. A Zoroastrian boy served him and brought him the Quran in its cover. In Persia, Sa'id was sorrowful and would say: \"No one asks me about anything.\" He would make his companions weep, and then perhaps not rise until he had made them laugh.",
            "Then he returned to Kufa and began to narrate. When this was mentioned to him he said: \"Spread your cloth where you are known.\" Al-Qasim ibn Abi Ayyub heard Sa'id repeat in prayer, more than twenty times, the verse of Allah about the Day of returning to Him.",
          ],
        },
        {
          title: "Before al-Hajjaj",
          paragraphs: [
            "Sa'id ibn Jubayr was brought before al-Hajjaj, and said: \"I am Sa'id ibn Jubayr.\" Al-Hajjaj said: \"You are Shaqi ibn Kusayr (wretched, son of broken), and I will kill you.\" He said: \"Then I am as my mother named me.\" Al-Hajjaj said: \"Choose how you want me to kill you.\" He said: \"Choose for yourself, Hajjaj, for by Allah you will not kill me in any manner but that I will kill you in the same in the Hereafter.\" He said: \"Do you want me to pardon you?\" He said: \"If there is pardon it is from Allah. As for you, you have no clearance and no excuse.\"",
            "Al-Hajjaj ordered him to be killed, and when he went out he laughed. Al-Hajjaj was told, so he had him brought back and asked what made him laugh. He said: \"I wondered at your daring against Allah and His forbearance toward you.\" Then the leather mat was spread, and Sa'id said: \"Lo! I have turned my face toward Him Who created the heavens and the earth.\" He was turned away from the qibla, and he said: \"Whithersoever ye turn, there is Allah's Countenance.\" He was thrown on his face, and he said: \"Thereof We created you, and thereunto We return you.\" He sought refuge from al-Hajjaj by what Mary sought refuge with, and prayed that Allah would not give him power over anyone after him.",
          ],
        },
        {
          title: "His martyrdom",
          paragraphs: [
            "Al-Hajjaj killed Sa'id ibn Jubayr in Sha'ban 95 AH, and he had lived forty-nine years. When he was killed, so much blood came out of him that al-Hajjaj was alarmed. He called a physician and asked him, and the physician said, after being granted safety: \"You killed him, and his soul with him.\" And so it was as he said.",
            "Salim ibn Abi Hafsa, who narrated the story, said: \"After Sa'id he killed only one man.\" It is also reported that he was killed along with a group found in the Kaaba and other people, who were sent to Iraq and killed with no charge against them except their worship.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdullah-abi-najih": {
    title: "Abd Allah ibn Abi Najih: Mufti of Mecca",
    plainLesson: { text: "Abd Allah ibn Abi Najih al-Thaqafi al-Makki, one of the closest students of Mujahid and mufti of the people of Mecca after Amr ibn Dinar. He was reliable in exegesis though accused of belief in qadar. He died in 131 AH." },
    lesson: { text: "The life of Abd Allah ibn Abi Najih: his learning from Mujahid, Ata and Tawus, his fatwas in Mecca, what he was accused of, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Abi Najih, the trustworthy imam and exegete, Abu Yasar al-Thaqafi al-Makki. His father's name was Yasar, and he was a client of al-Akhnas ibn Shariq, the Companion. He was handsome, eloquent and good-looking, and he never married.",
      chapters: [
        {
          title: "Among the closest to Mujahid",
          paragraphs: [
            "Abd Allah ibn Abi Najih narrated from Mujahid, Tawus, Ata and others, and al-Dhahabi said: \"He was among the people closest to Mujahid.\" Shu'ba, Sufyan al-Thawri, Sufyan ibn Uyayna, Abd al-Warith, Ibn Ulayya and others narrated from him.",
            "Sufyan ibn Uyayna said: \"He is the mufti of the people of Mecca after Amr ibn Dinar.\" In the days of the Umayyads the crier at Hajj used to call: \"None gives fatwa to the people but Ata, and if Ata is absent, then Abd Allah ibn Abi Najih.\"",
          ],
        },
        {
          title: "Thirty years without hurting his companion",
          paragraphs: [
            "Al-Bukhari said: \"Ibn Abi Najih stayed thirty years without saying a word that hurt his companion.\" Yahya ibn Ma'in and others declared him trustworthy, and about a hundred raised (marfu') hadiths appeared from him.",
            "He was accused of qadar and Mu'tazilism. Yahya al-Qattan said: \"He was a Mu'tazili.\" Ali ibn al-Madini said: \"He held Mu'tazili views.\" Ahmad said: \"They corrupted him at the end; he had sat with Amr ibn Ubayd.\" Al-Dhahabi said: \"He is trustworthy, though a qadari. A number of trustworthy men held qadar and erred, and perhaps he abandoned the innovation. As for exegesis, he is trustworthy in it and teaches it, and the authors of the sound collections have relied on him.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abd Allah ibn Abi Najih died in 131 AH, may Allah have mercy on him, after a life spent teaching the Quran and exegesis in Mecca.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- malikiyya ---
  "abdullah-wahb": {
    title: "Abd Allah ibn Wahb: Register of Knowledge",
    plainLesson: { text: "Abd Allah ibn Wahb al-Misri, shaykh of Islam and mufti of Egypt, who narrated a hundred thousand hadiths and divided his life between frontier guard duty, teaching and Hajj. He died in 197 AH." },
    lesson: { text: "The life of Abd Allah ibn Wahb: his seeking of knowledge in his youth, the declarations of reliability by the memorizers, his dividing of his time, his avoidance of the judgeship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Wahb ibn Muslim, the imam and shaykh of Islam, Abu Muhammad al-Fihri, their client, al-Misri, the memorizer. He was born in 125 AH and began seeking knowledge at seventeen.",
      chapters: [
        {
          title: "One of the vessels of knowledge",
          paragraphs: [
            "Ibn Wahb narrated from Malik, al-Layth ibn Sa'd, Ibn Jurayj, Ibn Lahi'a, Haywa ibn Shurayh, Amr ibn al-Harith and a great many others, and said: \"I heard from three hundred and seventy shaykhs.\" His own shaykh al-Layth ibn Sa'd narrated from him, as did Abd al-Rahman ibn Mahdi, Asbagh ibn al-Faraj, Sahnun ibn Sa'id, Yahya ibn Yahya al-Laythi, Yunus ibn Abd al-A'la and Muhammad ibn Abd Allah ibn Abd al-Hakam.",
            "Abu Zur'a said: \"I looked through about thirty thousand hadiths of Ibn Wahb and I do not know that I saw a single hadith of his without a basis. He is trustworthy.\" Ahmad ibn Salih the memorizer said: \"Ibn Wahb narrated a hundred thousand hadiths; I have seen no one with more hadith than he.\" Ahmad ibn Hanbal said: \"Ibn Wahb distinguishes hearing from presenting; how sound and reliable his hadith is.\" Abu Hatim al-Busti said: \"He is the one who took care to gather what the people of the Hijaz and the people of Egypt narrated, preserved their hadith for them, and compiled and authored.\"",
          ],
        },
        {
          title: "Mufti of the people of Egypt",
          paragraphs: [
            "Malik used to write to him: \"To Abd Allah ibn Wahb, mufti of the people of Egypt,\" and he did not do this with anyone else. Ibn Wahb and Ibn al-Qasim were mentioned before him and he said: \"Ibn Wahb is a scholar and Ibn al-Qasim is a jurist.\" Muhammad ibn Salama said: \"I heard Ibn al-Qasim say: 'If Ibn Uyayna died, I would drive camels to Ibn Wahb. No one recorded knowledge as he did.'\"",
            "He has the Book of the Jami', the Book of the Pledge, the Book of the Rites, the Book of the Campaigns, the Book of Apostasy and a commentary on the rare words of the Muwatta. Abu Zayd ibn Abi al-Ghamr used to say: \"We used to call Ibn Wahb the register of knowledge.\" Sufyan ibn Uyayna said when news of his death came to him: \"The Muslims in general have been struck by it, and I in particular.\"",
          ],
        },
        {
          title: "His life in thirds",
          paragraphs: [
            "Sahnun said: \"Ibn Wahb divided his life into thirds: a third on frontier guard duty, a third teaching people in Egypt, and a third on Hajj.\" It is mentioned that he performed thirty-six pilgrimages.",
            "The judgeship was offered to him and he hid. Hajjaj ibn Rushdin heard him complaining and said: \"Abu al-Hasan, while I hope to be gathered among the scholars, shall I be gathered among the judges?\" Ibn Wahb said: \"I vowed that whenever I backbite someone I would fast a day, and it wore me out. So I intended that whenever I backbite someone I would give a dirham in charity, and out of love for dirhams I gave up backbiting.\" Al-Dhahabi said: \"Such, by Allah, were the scholars, and this is the fruit of beneficial knowledge.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Khalid ibn Khidash said: \"A book of his own composition, on the terrors of the Day of Resurrection, was read to Abd Allah ibn Wahb, and he fell down unconscious and did not say a word until he died days later,\" may Allah have mercy on him.",
            "Ibn Wahb died in Sha'ban 197 AH, having lived seventy-two years. He used to say: \"While I hope to be gathered among the scholars.\" And Allah gathered him among them, by His leave.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-alqasim": {
    title: "Ibn al-Qasim: Mufti of the Egyptian Lands",
    plainLesson: { text: "Abd al-Rahman ibn al-Qasim al-Utaqi, companion of Malik and mufti of Egypt. Malik said of him: \"He is like a bag filled with musk.\" He spent his wealth on knowledge and completed the Quran twice every day and night. He died in 191 AH." },
    lesson: { text: "The life of Abd al-Rahman ibn al-Qasim: his companionship with Malik, his spending on knowledge, his scrupulousness, his worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Rahman ibn al-Qasim, scholar and mufti of the Egyptian lands, Abu Abd Allah al-Utaqi, their client, al-Misri, companion of Imam Malik. He was born in 132 AH.",
      chapters: [
        {
          title: "Companion of Malik",
          paragraphs: [
            "Ibn al-Qasim narrated from Malik, Abd al-Rahman ibn Shurayh, Nafi ibn Abi Nu'aym, Bakr ibn Mudar and a few others. Asbagh, al-Harith ibn Miskin, Sahnun, Isa ibn Mathrud and Muhammad ibn Abd Allah ibn Abd al-Hakam narrated from him. Al-Nasa'i said: \"Trustworthy, reliable.\"",
            "Ibn al-Qasim was mentioned before Malik and he said: \"May Allah grant him well-being. He is like a bag filled with musk.\" Malik was asked about him and Ibn Wahb and said: \"Ibn Wahb is a scholar, and Ibn al-Qasim is a jurist.\"",
          ],
        },
        {
          title: "He spent his worldly means on knowledge",
          paragraphs: [
            "Ibn al-Qasim had wealth and worldly means, and spent them on knowledge. It is said he refused the rulers' gifts, and he had a footing in scrupulousness and devotion. He said: \"There is no good in nearness to the rulers or in drawing close to them.\" It reached us that he went to the Hijaz twelve times, spending a thousand dinars on each trip.",
            "Al-Harith ibn Miskin reported from his father: \"Ibn al-Qasim in his youth was better known for worship than for knowledge.\" Then al-Harith said: \"In Ibn al-Qasim there was worship, generosity, courage, knowledge, scrupulousness and asceticism.\" He used to hear him say: \"O Allah, keep the world from me and keep me from it.\"",
          ],
        },
        {
          title: "Two completions every day",
          paragraphs: [
            "Asad ibn al-Furat said: \"Ibn al-Qasim used to complete the Quran twice each day and night, and when I came to him he reduced it by one completion for me, out of desire to revive knowledge.\" Sahnun said: \"When I asked Ibn al-Qasim about questions he would say to me: 'Sahnun, you are at leisure. I feel a humming in my head like the hum of a millstone,' meaning from the night prayer.\"",
            "He rarely approached his companions without saying: \"Fear Allah, for a little of this matter with fear of Allah is much, and much of it without fear of Allah is little.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Sahnun said: \"We went on Hajj, and I was Ibn Wahb's riding companion while Ibn al-Qasim's was his son Musa. Whenever we stopped I would go to Ibn al-Qasim to ask him about books and read to him until close to departure.\" On that journey Ibn al-Qasim saw a dream, and I interpreted it well for him, after he refused to eat the fresh dates of a village said to be mostly an usurped endowment, out of his abstinence.",
            "Ibn al-Qasim died in Safar 191 AH, having lived fifty-nine years, may Allah have mercy on him. Sahnun saw him in a dream and said: \"What did Allah do with you?\" He said: \"I found with Him what I loved.\" I said: \"What deed did you find?\" He said: \"Reciting the Quran.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ashhab": {
    title: "Ashhab: Mufti of Egypt",
    plainLesson: { text: "Ashhab ibn Abd al-Aziz al-Amiri al-Misri, mufti of Egypt. Al-Shafi'i said: \"Egypt has not produced anyone more learned in jurisprudence than Ashhab.\" He died in 204 AH, eighteen days after al-Shafi'i." },
    lesson: { text: "The life of Ashhab ibn Abd al-Aziz: his hearing from Malik and his peers, the testimony of al-Shafi'i for him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ashhab ibn Abd al-Aziz ibn Dawud ibn Ibrahim, the imam and great scholar, mufti of Egypt, Abu Amr al-Qaysi al-Amiri al-Misri the jurist. It is said his name was Miskin and Ashhab was his nickname. He was born in 140 AH.",
      chapters: [
        {
          title: "His hearing and his shaykhs",
          paragraphs: [
            "Ashhab heard Malik ibn Anas, al-Layth ibn Sa'd, Yahya ibn Ayyub, Sulayman ibn Bilal, Bakr ibn Mudar, Dawud ibn Abd al-Rahman al-Attar and others. Al-Harith ibn Miskin, Yunus ibn Abd al-A'la, Bahr ibn Nasr, Muhammad ibn Abd Allah ibn Abd al-Hakam, Sahnun ibn Sa'id, jurist of the Maghrib, and Abd al-Malik ibn Habib, jurist of al-Andalus, narrated from him.",
            "Sahnun said: \"May Allah have mercy on Ashhab. He never added a single letter to what he heard.\" Ibn Abd al-Barr said: \"When al-Shafi'i came to Egypt he found none of the companions of Malik but Ashhab and Ibn Abd al-Hakam.\"",
          ],
        },
        {
          title: "The testimony of al-Shafi'i",
          paragraphs: [
            "It is enough for him that al-Shafi'i said of him: \"Egypt has not produced anyone more learned in jurisprudence than Ashhab, were it not for a lightness in him.\" Abu Umar ibn Abd al-Barr said: \"He was a jurist of good judgment and insight.\" Sa'd ibn Mu'adh the jurist said: \"I heard Muhammad ibn Abd Allah ibn Abd al-Hakam say: 'Ashhab is a hundred times more learned in jurisprudence than Ibn al-Qasim.'\"",
            "It is said that Ashhab was in charge of the land tax of Egypt, and was a man of wealth and retinue.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Shafi'i died in Rajab 204 AH, and Ashhab died eighteen days after him, with eight days remaining of Sha'ban in 204 AH, may Allah have mercy on him.",
            "Al-Dhahabi mentioned a supplication reported from Ashhab against al-Shafi'i in his lifetime, and then said: \"This is among the words of contemporaries about one another, not to be heeded. Rather, we ask mercy for this one and that one and seek forgiveness for both.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "asad-furat": {
    title: "Asad ibn al-Furat: The Judge Who Was an Emir",
    plainLesson: { text: "Asad ibn al-Furat, jurist of the Maghrib and emir of the fighters, who narrated the Muwatta from Malik and author of the Asadiyya questions. He conquered a town in Sicily and died besieging Syracuse in 213 AH." },
    lesson: { text: "The life of Asad ibn al-Furat: his taking knowledge from Malik and the people of Iraq, the Asadiyya questions, his command of the fighters and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Asad ibn al-Furat, the imam and great scholar, judge and emir, leader of the fighters, Abu Abd Allah al-Harrani and then al-Maghribi. He was born in Harran in 144 AH and entered Qayrawan with his father on jihad. His father al-Furat ibn Sinan was one of the notables of the army.",
      chapters: [
        {
          title: "A journey for knowledge",
          paragraphs: [
            "Asad narrated the Muwatta from Malik ibn Anas, and narrated from Yahya ibn Abi Za'ida, Jarir ibn Abd al-Hamid, the judge Abu Yusuf and Muhammad ibn al-Hasan. The knowledge of opinion came to prevail in him, and he wrote the knowledge of Abu Hanifa, which his shaykh Abu Yusuf took from him. It is also said that he first studied jurisprudence under the imam Ali ibn Ziyad al-Tunisi.",
            "Abd al-Rahim the ascetic said: \"Asad came to us and I said: 'What do you command me, the view of Malik or the view of the people of Iraq?' He said: 'If you want the Hereafter, then take Malik.'\"",
          ],
        },
        {
          title: "The Asadiyya questions",
          paragraphs: [
            "Asad returned from Iraq and went to Ibn Wahb with the books of Abu Hanifa, asking him to answer them according to the school of Malik. He refused out of scrupulousness, so he took them to Ibn al-Qasim, who answered with what he had memorized from Malik and what he knew of his principles. These questions are called the Asadiyya. Sahnun ibn Sa'id took them from him, then traveled with the Asadiyya to Ibn al-Qasim and presented them to him.",
            "Abu Zur'a al-Razi said: \"Ibn al-Qasim had about three hundred volumes of questions from Malik.\" Asad was exact and careful with his books, so that when the books of a jurist were sold and it was announced, \"These were collated with the books of the African,\" they bought them at two leaves for a dirham.",
          ],
        },
        {
          title: "Emir of the fighters",
          paragraphs: [
            "Asad set out as emir over the fighters on behalf of Ziyadat Allah al-Aghlabi, governor of the Maghrib, and conquered a town on the island of Sicily. For all his breadth in knowledge he was a horseman, brave and bold. The ruler of Sicily advanced on him with a hundred and fifty thousand, and Asad was seen holding the banner, reciting Surat Ya Sin, then he charged with the army and routed the enemy, and blood ran down the shaft of the banner and onto his arm.",
            "When the ruler of the Maghrib appointed him to the campaign he said: \"I have added command for you, and it is more noble, so you are emir and judge.\" So he combined giving fatwas, judgeship and jihad.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Asad fell ill while besieging Syracuse, and his appointed time overtook him there in Rabi al-Akhir, 213 AH, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdullah-nafi-saigh": {
    title: "Abd Allah ibn Nafi al-Sa'igh: Jurist of Medina",
    plainLesson: { text: "Abd Allah ibn Nafi al-Sa'igh, one of the great jurists of Medina, who succeeded Malik in his circle. Judge Iyad praised him highly. He died in 206 AH." },
    lesson: { text: "The life of Abd Allah ibn Nafi al-Sa'igh: his attachment to Malik, his succession in his circle, his distinction from al-Zubayri and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Nafi al-Sa'igh, one of the great jurists of Medina, from the clients of Banu Makhzum, born in the 120s AH. Judge Iyad praised him highly and mentioned him at the opening of his book al-Madarik.",
      chapters: [
        {
          title: "Successor of Malik in his circle",
          paragraphs: [
            "Al-Sa'igh narrated from Malik ibn Anas, Ibn Abi Dhi'b, Usama ibn Zayd al-Laythi, Muhammad ibn Abd Allah ibn Hasan and many others. He was not very broad in hadith, but was outstanding in jurisprudence. Sahnun ibn Sa'id, Yunus ibn Abd al-A'la, Muhammad ibn Abd Allah ibn Abd al-Hakam, al-Zubayr ibn Bakkar and others narrated from him.",
            "Ahmad ibn Hanbal said: \"He held the view of Malik, and gave fatwas to the people of Medina.\" Yahya ibn Ma'in said: \"Trustworthy.\" Ibn Sa'd said: \"He attached himself to Malik very closely.\" He is the one who succeeded Malik in his circle after Ibn Kinana.",
          ],
        },
        {
          title: "Al-Sa'igh and al-Zubayri",
          paragraphs: [
            "In Medina there were two men called Abd Allah ibn Nafi, al-Sa'igh and al-Zubayri, and their narrations get mixed. Sahnun sent for Muhammad ibn Razin when he heard that he narrated from Abd Allah ibn Nafi and said to him: \"Did you hear from Ibn Nafi?\" He said: \"May Allah set you right, it is only al-Zubayri, not al-Sa'igh.\" Sahnun said to him: \"Then why did you conceal it?\" Sahnun held that it is necessary to specify which, even if both were trustworthy imams, so that their narrations would not be confused.",
            "Al-Sa'igh is the older, earlier and more reliable in Malik because of his long companionship with him, and Yahya ibn Yahya and Sahnun narrate from him. His hadith is recorded in the Six Books apart from the Sahih of al-Bukhari.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abd Allah ibn Nafi al-Sa'igh died in the month of Ramadan, 206 AH, may Allah have mercy on him. This is the correct date of his death according to al-Dhahabi, and anything else is an error or a scribal slip.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-majishun": {
    title: "Ibn al-Majishun: Mufti of Medina",
    plainLesson: { text: "Abd al-Malik ibn Abd al-Aziz ibn al-Majishun, student of Malik and mufti of Medina in his time. Yahya ibn Aktham said of him: \"An ocean that buckets do not muddy.\" He died in 213 AH." },
    lesson: { text: "The life of Ibn al-Majishun: his jurisprudence, his tongue, the fatwa turning on him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ibn al-Majishun, the great scholar and jurist, mufti of Medina, Abu Marwan Abd al-Malik, son of the imam Abd al-Aziz ibn Abd Allah ibn Abi Salama ibn al-Majishun, al-Taymi, their client, al-Madani al-Maliki, student of Imam Malik.",
      chapters: [
        {
          title: "The fatwa turned on him",
          paragraphs: [
            "Ibn al-Majishun narrated from his father and his maternal uncle Yusuf ibn Ya'qub al-Majishun, from Malik, Ibrahim ibn Sa'd and a group. Abd al-Malik ibn Habib the jurist, al-Zubayr ibn Bakkar, Ya'qub al-Fasawi and Sa'd ibn Abd Allah ibn Abd al-Hakam narrated from him.",
            "Mus'ab ibn Abd Allah said: \"He was the mufti of the people of Medina in his time.\" Ibn Abd al-Barr said: \"He was an eloquent jurist. The fatwa turned on him in his time, and on his father before him.\" Yahya ibn Aktham said: \"Abd al-Malik was an ocean that buckets do not muddy.\"",
          ],
        },
        {
          title: "His tongue",
          paragraphs: [
            "Ahmad ibn al-Mu'adhdhal the jurist said: \"Whenever I remember that the earth will eat the tongue of Abd al-Malik ibn al-Majishun, the world becomes small in my eyes.\" Ibn al-Mu'adhdhal was among the noted eloquent men, and it was said to him: \"Where is your tongue compared with the tongue of your teacher Abd al-Malik?\" He said: \"His tongue, when it falters, is more modest than mine when it flatters.\"",
            "Al-Dhahabi mentioned that he was blind, or it is said that he went blind at the end of his life, and that he was fond of listening to singing. This is mentioned in his biography alongside what the people of knowledge testified for him in jurisprudence and fatwa.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn al-Majishun died in 213 AH (it is said 214 AH), may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- misr ---
  "yazid-habib": {
    title: "Yazid ibn Abi Habib: Mufti of Egypt",
    plainLesson: { text: "Yazid ibn Abi Habib al-Azdi, client of the Azd, of Egypt, mufti of the Egyptian lands. Though a black freedman, he rose through piety. He was the first to make knowledge of the lawful and the forbidden public in Egypt, and he died in 128 AH." },
    lesson: { text: "The life of Yazid ibn Abi Habib: his pioneering role in knowledge in Egypt, his students, his standing and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Yazid ibn Abi Habib, the imam and authority, mufti of the Egyptian lands, Abu Raja al-Azdi, client of the Azd, of Egypt. He was born after the year 50, in the state of Mu'awiya, and is among the younger Tabi'in. He was a black freedman who rose through piety and knowledge.",
      chapters: [
        {
          title: "The First to Make Knowledge Public in Egypt",
          paragraphs: [
            "Ibn Yunus said: Yazid ibn Abi Habib was the mufti of the people of Egypt in his days. He was forbearing and wise, and was the first to make knowledge public in Egypt, speaking on the lawful and the forbidden and on legal questions. It is said that before that they only spoke of trials, great battles and encouragement to do good.",
            "al-Layth ibn Sa'd said: Yazid ibn Abi Habib is our master and our scholar. al-Dhahabi said: There is agreement on relying on him, and he was among the eminent scholars who acted on their knowledge.",
          ],
        },
        {
          title: "His Teachers and Students",
          paragraphs: [
            "Yazid narrated from the Companion Abd Allah ibn al-Harith ibn Jaz' al-Zubaydi, Abu al-Khayr Marthad ibn Abd Allah al-Yazani, Ikrima, Ata, Ali ibn Rabah, Nafi', Amr ibn Shu'ayb and many others. Sulayman al-Taymi, Muhammad ibn Ishaq, Amr ibn al-Harith, Haywa ibn Shurayh, al-Layth ibn Sa'd, Abd Allah ibn Lahi'a, Yahya ibn Ayyub and others narrated from him.",
          ],
        },
        {
          title: "His Humility",
          paragraphs: [
            "Some people, among them Yazid ibn Abi Habib, gathered to visit a sick man, and each held back from asking permission first. Yazid said: I know that when sheep and goats gather, the goats go ahead. So he went forward and asked permission.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Muhammad ibn Sa'd said: Yazid was reliable and narrated many hadiths. He died in the year 128. Others said he lived a little over seventy-five years. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "amr-harith": {
    title: "Amr ibn al-Harith: Scholar of the Egyptian Lands",
    plainLesson: { text: "Amr ibn al-Harith al-Ansari, a client of the Ansar, scholar and mufti of the Egyptian lands. Abu Hatim said: He was the best memorizer of his time. Ibn Wahb said: Had he lived, we would not have needed Malik. He died in 148 AH." },
    lesson: { text: "The life of Amr ibn al-Harith: his memory, his standing with his students, his teaching and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amr ibn al-Harith ibn Ya'qub, the learned, memorizing and precise Abu Umayya al-Ansari al-Sa'di, a client, Medinan by origin and Egyptian, scholar and mufti of the Egyptian lands, client of Qays ibn Sa'd ibn Ubada. He was born after the year 90 in the caliphate of al-Walid ibn Abd al-Malik.",
      chapters: [
        {
          title: "The Best Memorizer of His Time",
          paragraphs: [
            "Amr narrated from Ibn Abi Mulayka, Abu Yunus the client of Abu Hurayra, Amr ibn Shu'ayb, Ibn Shihab, Abu al-Zubayr, Qatada, Yazid ibn Abi Habib, Bukayr ibn al-Ashajj, Rabi'a al-Ra'y, Zayd ibn Aslam, Hisham ibn Urwa and many more. Qatada and Bukayr ibn al-Ashajj, who were among his own teachers, narrated from him, as did Malik, al-Layth, Ibn Wahb and Yahya ibn Ayyub.",
            "Abu Hatim al-Razi said: Amr was the best memorizer of his time, and had no equal in memory in his time. Ibn Wahb said: I heard from three hundred and seventy shaykhs and I did not see anyone with a better memory than Amr ibn al-Harith, because he had made it his duty to memorize three hadiths every day.",
          ],
        },
        {
          title: "The Testimony of His Students",
          paragraphs: [
            "Ibn Wahb said: We were guided in knowledge by four, two in Egypt and two in Medina: Amr ibn al-Harith and al-Layth ibn Sa'd in Egypt, and Malik and Ibn al-Majishun in Medina. Without these we would have been lost. al-Dhahabi said: Rather, without God we would have been lost. O God, were it not for You we would not have been guided. Ibn Wahb said: Had Amr ibn al-Harith lived for us, we would not have needed Malik.",
            "Ibn Sa'd said: He was reliable, God willing. Ibn Ma'in, Abu Zur'a, al-Ijli and al-Nasa'i held him reliable. Ahmad said: There is no one among the Egyptians more reliable than al-Layth, and Amr ibn al-Harith comes close to him. He mentioned that he saw some objectionable things in his narration from Qatada. Rabi'a said: That city will never lack knowledge as long as that short man is in it, meaning Amr ibn al-Harith.",
          ],
        },
        {
          title: "Tutor and Orator",
          paragraphs: [
            "Sa'id ibn Ufayr said: He was the best orator of his time, the most eloquent and the greatest narrator of poetry. Salih ibn Ali al-Hashimi took him out of Medina to Egypt as a tutor for his sons. He had been in poor circumstances, and when he taught them his situation improved. He was a jurist and a man of letters.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Amr ibn al-Harith died before reaching old age, in his middle years. Yahya ibn Bukayr, Ahmad ibn Salih, Ibn Yunus and others said: the year 148. Ibn Yunus added: in Shawwal. It is also said 147 or 149. al-Dhahabi said: The correct date of his death is Shawwal of the year 148. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-lahia": {
    title: "Abd Allah ibn Lahi'a: Hadith Scholar of Egypt",
    plainLesson: { text: "Abd Allah ibn Lahi'a al-Hadrami of Egypt, judge of Egypt and, with al-Layth, its hadith scholar. He met seventy-two Tabi'in. His books burned, and so his hadith was criticized. He died in 174 AH at the age of seventy-eight." },
    lesson: { text: "The life of Ibn Lahi'a: his pursuit of knowledge, the abundance of his narration, the burning of his books, the critics' opinions of him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Lahi'a ibn Uqba, the judge, imam and learned scholar, hadith scholar of the Egyptian lands with al-Layth, Abu Abd al-Rahman al-Hadrami of Egypt. He was born in the year 95 or 96, sought knowledge in his youth and met the elders in Egypt and the two Sanctuaries.",
      chapters: [
        {
          title: "A Sea of Knowledge",
          paragraphs: [
            "Ibn Lahi'a heard from Abd al-Rahman ibn Hurmuz al-A'raj, companion of Abu Hurayra, and from Ata ibn Abi Rabah, Amr ibn Shu'ayb, Yazid ibn Abi Habib, Muhammad ibn al-Munkadir, Abu al-Zubayr, Bukayr ibn al-Ashajj, Uqayl ibn Khalid and many others. Rawh ibn Salah said: Ibn Lahi'a met seventy-two Tabi'in. al-Awza'i, Shu'ba, al-Thawri, al-Layth ibn Sa'd, Abd Allah ibn al-Mubarak, Ibn Wahb, Ashhab, Qutayba ibn Sa'id and many others narrated from him.",
            "Ahmad ibn Hanbal said: Who in Egypt was like Ibn Lahi'a in the quantity of his hadith, his care and his precision? And he said: The hadith scholar of Egypt was none but Ibn Lahi'a. Sufyan al-Thawri said: Ibn Lahi'a has the roots and we have the branches. When he died, al-Layth said: He left behind no one like him.",
          ],
        },
        {
          title: "The Burning of His Books and the Critics' Opinions",
          paragraphs: [
            "Ibn Lahi'a's house and books burned in the year 169, though his original books survived according to Uthman ibn Salih al-Sahmi. Ibn Ma'in said: One writes from Ibn Lahi'a what came before the burning of his books. Yahya al-Qattan did not consider him anything. Ibn Mahdi said: I take nothing from Ibn Lahi'a, little or much. He said: I count nothing I heard of his hadith except what was heard by Ibn al-Mubarak and the like.",
            "al-Dhahabi said: There is no doubt that Ibn Lahi'a was the scholar of the Egyptian lands, he and al-Layth together, as Malik was the scholar of Medina and al-Awza'i the scholar of Syria. But he was careless about precision and narrated objectionable reports, so he fell from the rank of being relied upon by them. Some memorizers mention his hadith as supporting evidence and for consideration, while some go too far in weakening him, and he should not be discarded. He was upright in himself. What Ibn Wahb, al-Muqri and the early students narrated from him is better.",
          ],
        },
        {
          title: "His Judgeship and His Death",
          paragraphs: [
            "Ibn Lahi'a was appointed judge of the province in the state of al-Mansur. He was a vessel of knowledge and among the leaders of the people of Egypt and their dignitaries. Abu Dawud, al-Tirmidhi and Ibn Majah narrated from him, while the authors of the Sahihs avoided many of his narrations.",
            "He died in the year 174, having lived seventy-eight years. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ali-rabah": {
    title: "Ali ibn Rabah: Guardian of the Frontier in Ifriqiya",
    plainLesson: { text: "Ali ibn Rabah al-Lakhmi of Egypt, one of the senior scholars of the Tabi'in. He heard from Amr ibn al-As, Uqba ibn Amir and Abu Hurayra, lost an eye at the battle of Dhat al-Sawari, and stayed on the frontier in Ifriqiya until he died in 114 AH." },
    lesson: { text: "The life of Ali ibn Rabah: his hearing from the Companions, his campaigning at sea, his frontier service in Ifriqiya and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ali ibn Rabah ibn Qusayr, the reliable imam Abu Musa al-Lakhmi of Egypt, one of the senior scholars of the Tabi'in. He lived for a long time, and it is said that he was born in the year of al-Yarmuk.",
      chapters: [
        {
          title: "He Heard from the Companions",
          paragraphs: [
            "Ali ibn Rabah heard from Amr ibn al-As, Uqba ibn Amir, Abu Qatada al-Ansari, Abu Hurayra, Fadala ibn Ubayd, Abd Allah ibn Amr and a number of Companions. His son Musa ibn Ali narrated from him extensively, as did Yazid ibn Abi Habib, Humayd ibn Hani', Ma'ruf ibn Suwayd and others. Ahmad ibn Hanbal was asked about him and said: I know nothing of him but good.",
          ],
        },
        {
          title: "He Lost His Eye at the Battle of Dhat al-Sawari",
          paragraphs: [
            "Ibn Yunus said: Ali ibn Rabah lost his eye at the battle of Dhat al-Sawari at sea, with the commander Abd Allah ibn Sa'd ibn Abi Sarh, in the year 34. He had a delegation to Mu'awiya, and he said: I was behind my tutor and I heard him weeping. I said: What is the matter with you? He said: The Commander of the Believers Uthman has been killed.",
            "Abu Abd al-Rahman al-Muqri narrated that the Umayyads, when they heard of a newborn named Ali, would kill him. That reached Rabah, who changed his son's name. What is narrated here is that his son's name was Ali and he came to be known as Ali ibn Rabah, a lessening of the matter. We have reported this account as it came.",
          ],
        },
        {
          title: "Guarding the Frontier in Ifriqiya",
          paragraphs: [
            "Ali had standing with the governor Abd al-Aziz ibn Marwan, and it was he who escorted Abd al-Aziz's daughter Umm al-Banin to Syria until her wedding to al-Walid ibn Abd al-Malik was held. Then Abd al-Aziz turned against him and sent him on campaign to Ifriqiya, where he stayed on the frontier until he died.",
            "It is said he died in the year 114. al-Hasan ibn Ali al-Addas said: the year 117. If he was born in the year of al-Yarmuk, he had passed a hundred. May God have mercy on him. It is said that his hadith amounts to five to six hundred hadiths.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "musa-nusayr": {
    title: "Musa ibn Nusayr: Conqueror of al-Andalus",
    plainLesson: { text: "Musa ibn Nusayr, the great commander Abu Abd al-Rahman al-Lakhmi, governor of the Maghrib and conqueror of al-Andalus. He was lame, awe-inspiring, and a man of judgment, resolve and management. He died in Medina in the caliphate of Sulayman ibn Abd al-Malik." },
    lesson: { text: "The life of Musa ibn Nusayr: his governorship of the Maghrib, the conquest of al-Andalus, his ordeal and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Musa ibn Nusayr, the great commander Abu Abd al-Rahman al-Lakhmi, governor of the Maghrib region and conqueror of al-Andalus. It is said he was the client of a woman of Lakhm, and it is also said that his allegiance was to Banu Umayya. He was lame, awe-inspiring, and a man of judgment and resolve.",
      chapters: [
        {
          title: "From Campaigns at Sea to the Maghrib",
          paragraphs: [
            "Musa ibn Nusayr was put in charge of campaigns at sea by Mu'awiya ibn Abi Sufyan, and he raided Cyprus and built fortresses there. Before that, Marwan ibn al-Hakam had placed him with his son Abd al-Aziz in Egypt, and later he was with Bishr ibn Marwan as his minister in Iraq. al-Fasawi said: He was a man of resolve and management, conquered many lands, and was appointed over Ifriqiya in the year 79.",
            "He used to say: By God, if people obeyed me, I would lead them until I stood them before Rome, and then God would conquer it at my hands.",
          ],
        },
        {
          title: "Drought and the Prayer for Rain",
          paragraphs: [
            "al-Layth ibn Sa'd said: When Musa entered Ifriqiya he found most of its cities empty because of the Berbers' conflicts, and there was drought. He ordered the people to pray, fast and do good, and went out with them into the desert along with all the animals, separating them from their young. Weeping and clamor arose, and it went on until noon. Then he prayed and gave a sermon, and did not mention al-Walid in his sermon. He was asked: Will you not pray for the Commander of the Believers? He said: This is a place where no one is prayed for except God. They were given rain and relief.",
          ],
        },
        {
          title: "The Conquest of al-Andalus",
          paragraphs: [
            "Musa put his client Tariq ibn Ziyad in charge of the far Maghrib, and he was governor of Tangier. News reached him of the Franks' disputes and fighting, so Tariq hurried, crossed with his troops, defeated the Franks and took Cordoba. The conquest of the region of al-Andalus took place in Ramadan of the year 92. Musa followed him with his armies and completed the conquest. Extraordinary things happened to him. He fought a famous battle against the Romans, and when the Muslims were about to flee, Musa drew back the curtains of his tent from his womenfolk, came out, raised his hands in supplication, entreaty and weeping, and they fought sincerely and victory descended.",
            "Musa stayed in al-Andalus for two years, raiding and taking spoils. His troops were mostly Berbers, of excessive courage and daring, and he made very great conquests in the Maghrib. His army once said, as he pressed on: Where do you want to take us? What we have in our hands is enough for us. He said: If you obeyed me, I would reach Constantinople. Then he returned to the Maghrib and appointed his son Abd al-Aziz over al-Andalus.",
          ],
        },
        {
          title: "Between al-Walid and Sulayman",
          paragraphs: [
            "Musa traveled to Syria carrying booty of a kind never heard of before. News reached him of al-Walid ibn Abd al-Malik's illness, and Sulayman wrote to him ordering him to stop, but he did not listen. He arrived before al-Walid's death. When Sulayman took office he humiliated him and made him stand in the heat, and Musa was heavy, until he fainted. Umar ibn Abd al-Aziz kept feeling pained for him. Then he ransomed himself by paying a million dinars. It was said to him: You were among a multitude of your clients and soldiers. Why did you not stay in the seat of your power? He said: If I had wanted it, it would have happened, but I preferred God and did not see leaving as right.",
            "One day Sulayman said to him: What did you turn to in battle? He said: Prayer and patience. He asked him about the nations he had fought, and Musa described the Romans, the Berbers, the people of al-Andalus and the Franks, and said: By God, no banner of mine was ever defeated, no army of mine ever scattered, and no Muslims with me ever suffered disaster, from the time I passed forty until I reached eighty.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Musa ibn Nusayr performed the pilgrimage with Sulayman and died in Medina in the days of his caliphate, may God have mercy on him, after a life full of jihad and conquests. He left in the Maghrib and al-Andalus a mark that lasted for centuries.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- mix ---
  "mughira-shuba": {
    title: "al-Mughira ibn Shu'ba: The Shrewd Man of the Arabs",
    plainLesson: { text: "al-Mughira ibn Shu'ba al-Thaqafi, a Companion who witnessed the Pledge of al-Ridwan, known for shrewdness and sound judgment. He governed Basra and Kufa and died as governor of Kufa in 50 AH." },
    lesson: { text: "The life of al-Mughira ibn Shu'ba: his Islam, his companionship, his nickname, his governorships, his shrewdness and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "al-Mughira ibn Shu'ba ibn Abi Amir al-Thaqafi, the emir Abu Isa (some say Abu Abd Allah), one of the great Companions known for courage and cunning. He witnessed the Pledge of al-Ridwan. He was tall and imposing, lost one eye, and was known among the people as Mughira of sound judgment.",
      chapters: [
        {
          title: "From al-Lat to Islam",
          paragraphs: [
            "It is reported from al-Mughira that his people, Thaqif, held fast to their religion and were the keepers of al-Lat, and that he thought that if his people accepted Islam he would not follow them. Then he came to the Prophet, peace and blessings be upon him, and accepted Islam.",
            "In the narration al-Dhahabi gave, he had earlier gone out with a group of Banu Malik to al-Muqawqis in Egypt and killed them on the road and took their money. When he came to the Prophet, peace and blessings be upon him, he said to him: \"As for your Islam, we accept it, but I take nothing of their money, for that is treachery and there is no good in treachery.\" He said to him that Islam wipes out what came before it.",
            "His uncle Urwa ibn Mas'ud bore the blood-money for those he had killed on his behalf and settled matters among Thaqif. This narration is by way of al-Waqidi, and al-Dhahabi pointed to another narration from Ibn Ishaq in which he went out with six men of Banu Malik to Egypt as traders, then killed them on the road and accepted Islam. So the story is known in its basis, and the details differ.",
          ],
        },
        {
          title: "With the Messenger of Allah, peace and blessings be upon him",
          paragraphs: [
            "The first journey he made with the Prophet, peace and blessings be upon him, was the Umra of al-Hudaybiya. It is reported that he kept close to Abu Bakr, and kept close to the Messenger of Allah, peace and blessings be upon him, among those who kept close to him.",
            "Well known from that day is that Urwa ibn Mas'ud came to speak with the Prophet, peace and blessings be upon him, and began to touch his beard, while al-Mughira stood over the head of the Prophet, peace and blessings be upon him, covered in iron. He said to him: \"Keep your hand back before it does not reach you.\" Urwa said: \"Who is this?\" They said: \"Your nephew al-Mughira.\"",
            "Abu Idris al-Khawlani narrated from him that he poured water for the Prophet, peace and blessings be upon him, for ablution in the campaign of Tabuk and he wiped over his leather socks. The Prophet, peace and blessings be upon him, gave him the kunya Abu Isa, then Umar changed his kunya to Abu Abd Allah.",
            "Al-Dhahabi mentioned that he lost his eye at Yarmuk, and it is said at al-Qadisiyya, and mentioned other narrations on it. He has twelve hadiths in the two Sahihs.",
          ],
        },
        {
          title: "In governorship and the conquests",
          paragraphs: [
            "Umar appointed him over Bahrain and then removed him. After the death of Utba ibn Ghazwan, Umar wrote to him giving him the governorship of Basra, and he stayed on it about three years, then Umar gave him Kufa.",
            "At al-Qadisiyya, al-Mughira went with ten men to the Persian commander and explained to him that the Arabs used to worship stones until Allah sent them a messenger and they followed him, and that they had come to fight their enemy. Al-Dhahabi relates that the battle of Azerbaijan was in 22 AH and its emir was al-Mughira, and it is said that he conquered Hamadhan by force.",
            "Simak ibn Salama reported that al-Mughira was the first to be greeted with the title of emir, that is, the muezzin's saying when the imam comes out to prayer: \"Peace be upon you, emir, and the mercy of Allah and His blessings.\"",
          ],
        },
        {
          title: "Shrewdness and judgment",
          paragraphs: [
            "Al-Zuhri counted the shrewdest of people in the time of the trial as five: Amr and Mu'awiya of Quraysh, Qays ibn Sa'd of the Ansar, al-Mughira of Thaqif, and Abd Allah ibn Budayl al-Khuza'i of the Muhajirun.",
            "Qabisa ibn Jabir, who had accompanied him, said: \"If there were a city with eight gates, from which one could leave by none except by a trick, he would leave by all its gates.\"",
            "When the disagreement grew after the killing of Uthman, may Allah be pleased with him, al-Mughira withdrew, and corresponded with Mu'awiya afterward. It is reported that he advised Mu'awiya about Kufa and then was made governor over it. Al-Dhahabi mentioned that he led the people on Hajj in 40 AH.",
            "Al-Dhahabi mentioned the matter of testimony brought against him in Basra in the time of Umar, and that Ziyad did not confirm the testimony, so Umar flogged the other witnesses. He pointed to differences in the narrations about it, so no ruling is built on it, and it suffices that Umar, may Allah be pleased with him, investigated the matter and acted on what was established.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "The group said that he died as governor of Kufa in Sha'ban 50 AH, aged seventy.",
            "When he died Jarir stood and counseled the people to fear Allah and to hear and obey until an emir came to them, and said: \"Seek forgiveness for al-Mughira, may Allah forgive him, for he loved well-being,\" and in another wording, \"pardon.\"",
            "Ziyad stood at his grave and said verses whose meaning is that beneath the stones lie resolve, determination and a hard adversary.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hammad-zayd": {
    title: "Hammad ibn Zayd: Hadith Scholar of His Time",
    plainLesson: { text: "Hammad ibn Zayd ibn Dirham al-Azdi al-Basri, a blind imam, memorizer and firm authority, one of the imams of hadith in his age. He died in 179 AH." },
    lesson: { text: "The life of Hammad ibn Zayd: his shaykhs, the praise of the imams for him, his memory, his courtesy toward the hadith of the Prophet, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hammad ibn Zayd ibn Dirham, the great scholar, memorizer and firm authority, hadith scholar of his time, Abu Isma'il al-Azdi, their client, al-Basri, al-Azraq, who was blind. His grandfather's family came from Sijistan and was taken captive from there. He was born in 98 AH and heard from Ayyub al-Sakhtiyani, Thabit al-Bunani, Amr ibn Dinar, Yahya ibn Sa'id al-Ansari and many others.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He sat with Ayyub al-Sakhtiyani for twenty years and was among the most distinguished and reliable of his companions. He also heard from Mansur ibn al-Mu'tamir, Dawud ibn Abi Hind, Yunus ibn Ubayd, Muhammad ibn Wasi and others.",
            "Ibn al-Mubarak, Abd al-Rahman ibn Mahdi, Sulayman ibn Harb, Qutayba ibn Sa'id and Ali ibn al-Madini narrated from him, and he is the oldest shaykh of Ali. Al-Thawri and Shu'ba also narrated from him, though they were among his shaykhs, and the last to narrate from him was al-Haytham ibn Sahl.",
            "He had no book but the book of Yahya ibn Sa'id al-Ansari, and he memorized all of his hadith. Al-Ijli said that his hadith was four thousand hadiths, which he memorized.",
          ],
        },
        {
          title: "The praise of the imams for him",
          paragraphs: [
            "Ibn Mahdi said: \"The imams of the people in their time are four: Sufyan al-Thawri in Kufa, Malik in the Hijaz, al-Awzai in Syria and Hammad ibn Zayd in Basra.\" He also said: \"I have not seen anyone more knowledgeable than Hammad ibn Zayd, nor anyone in Basra more learned in jurisprudence.\"",
            "Yahya ibn Ma'in said: \"No one is more reliable than Hammad ibn Zayd.\" Ahmad ibn Hanbal said: \"He is among the imams of the Muslims, of the people of religion, and he is dearer to me than Hammad ibn Salama.\"",
            "Ibn Kharash said: \"Hammad ibn Zayd never made a mistake in a hadith.\" Ibn al-Mubarak said in verses urging people to take from him: \"O seeker of knowledge, come to Hammad ibn Zayd; you will gain forbearance and knowledge, then bind it with a binding.\"",
            "Abu Usama said: \"When I saw Hammad ibn Zayd I would say: his manners are the manners of Khosrow and his jurisprudence the jurisprudence of Umar.\" Yazid ibn Zurayi said when he heard of his death: \"Today the master of the Muslims died.\"",
          ],
        },
        {
          title: "His reverence for the hadith of the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Sulayman ibn Harb narrated from Hammad, about the words of Allah the Most High in Surat al-Hujurat, \"Lift not up your voices above the voice of the Prophet,\" that he considered raising the voice against him after his death the same as raising it against him in his life, when his hadith is read, so the listener must be silent for it as he is silent for the Quran.",
            "Yazid ibn Harun asked him whether Allah mentioned the hadith people in the Quran, and he said: \"Yes, Allah the Most High says in Surat al-Tawba: 'Of every troop of them, a party only should go forth, that they may gain sound knowledge in religion.'\"",
            "Hammad said that Aban ibn Abi Ayyash came to him asking him to speak to Shu'ba to stop going after him. He spoke to him and he stopped for some days, then Shu'ba came to him at night and said that it is not lawful to stop with Aban because he lies about the Messenger of Allah, peace and blessings be upon him. This is an example of the strictness of Hammad and his companions in guarding hadith.",
          ],
        },
        {
          title: "His creed and his intellect",
          paragraphs: [
            "Arim reported from him that he said: \"The Quran is the speech of Allah, sent down by Jibril from the Lord of the worlds.\" Al-Dhahabi said that he knew of no dispute among the scholars that Hammad ibn Zayd was among the imams of the early generations and one of the most exact and just of the memorizers.",
            "Muhammad ibn Isa al-Tabba' said: \"I have not seen anyone wiser than Hammad ibn Zayd.\" Hisham ibn Ali reported that they used to say that Hammad ibn Salama had more knowledge and less intellect, and Hammad ibn Zayd had less knowledge and more intellect.",
            "Ibn Sa'd reported that his kunya was Abu Isma'il, and he was trustworthy, firm, an authority with many hadiths.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died in the month of Ramadan, 179 AH, and al-Fallas said that he died on Friday, the nineteenth of Ramadan.",
            "Al-Dhahabi said at the close of his biography that he and Imam Malik were two pillars of the religion, and no one like them followed them, may Allah have mercy on them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-mushir": {
    title: "Abu Mushir: Shaykh of Syria",
    plainLesson: { text: "Abd al-A'la ibn Mushir al-Ghassani al-Dimashqi, imam, jurist and shaykh of Syria, who attached himself to Sa'id ibn Abd al-Aziz and stood firm in the trial over the creation of the Quran until he died in prison in 218 AH." },
    lesson: { text: "The life of Abu Mushir: his seeking of knowledge, the praise of the imams for him, his session, his firmness in the trial and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-A'la ibn Mushir ibn Abd al-A'la al-Ghassani al-Dimashqi, the imam and shaykh of Syria, Abu Mushir. He was born in 140 AH, saw al-Awzai, sat with Ibn Jabir, recited the Quran to a number of people and took the reading of Nafi' from him.",
      chapters: [
        {
          title: "His seeking of knowledge",
          paragraphs: [
            "He attached himself to Sa'id ibn Abd al-Aziz for twelve years, and Sa'id said to him: \"I compare your memory only to that of your grandfather Abu Dhurama, who never heard anything but he memorized it.\"",
            "He heard from Malik ibn Anas, Isma'il ibn Ayyash, Mu'awiya ibn Sallam and others, and took from Ibn Uyayna in Mecca. He said: \"I was eager for the knowledge of al-Awzai until I wrote thirteen books from Ibn Sama'a.\"",
            "He was among those who recited the Quran to Ayyub ibn Tamim, Sadaqa ibn Khalid and Sa'id ibn Abd al-Aziz, and al-Dhahabi said that he was one of the vessels of knowledge.",
          ],
        },
        {
          title: "The praise of the imams for him",
          paragraphs: [
            "Yahya ibn Ma'in said: \"Since I left my land I have not seen anyone more like the elders I met than Abu Mushir.\" He said: \"Whomever Abu Mushir confirms among the Syrians is confirmed.\"",
            "Ahmad ibn Hanbal said of the hadith people in Syria: \"Three: al-Walid, Marwan ibn Muhammad and Abu Mushir.\" Abu Dawud heard him say: \"May Allah have mercy on Abu Mushir, how reliable he was,\" and kept praising him.",
            "Abu Hatim al-Razi said: \"I have not seen anyone of greater standing than Abu Mushir. When he went out to the mosque I saw the people line up to greet him and kiss his hand.\" Abu Hatim was asked about him and said: \"Trustworthy. I have not seen anyone more eloquent.\"",
          ],
        },
        {
          title: "His session and his sayings",
          paragraphs: [
            "Abu Zur'a al-Dimashqi said that he saw him attend the mosque in the finest appearance in white and leather socks, wearing a black turban.",
            "Among his sayings: \"A child's mischief in his youth adds to his intellect in his old age.\" He used to recite verses whose meaning is: \"Suppose you lived as long as Nuh lived, and met all that in ease; from death there is no escape for any living being.\" He also used to recite lines meaning that there is no good in this world for one who has no share with Allah in the abode of permanence.",
            "Ibn Ma'in mentioned that whoever narrates in a town where there is someone more fit to narrate than he is a fool, and said: \"If you see me narrating in a town with someone like Abu Mushir, you should shave my beard.\"",
          ],
        },
        {
          title: "His trial and his firmness",
          paragraphs: [
            "When al-Ma'mun came down to Damascus and ordered great fires to be lit that lit up al-Ghuta, Abu Mushir recited in his circle the verse of al-Shu'ara': \"Build ye on every high place a monument for vain delight?\" The report was carried to al-Ma'mun. It had also reached him that Abu Mushir had been made a judge against his will in the days of al-Sufyani.",
            "He ordered him taken to al-Raqqa and tested him on the Quran. He said: \"It is the speech of Allah,\" and refused to say \"created.\" Al-Ma'mun called for the leather mat and the sword. In the narration of Ibn Sa'd, he said \"created\" when he saw the sword, so al-Ma'mun left him and imprisoned him in Baghdad.",
            "Al-Dhahabi mentioned narrations about the details of what happened, among them one that he stood firm on saying that the Quran is the speech of Allah, not created, and declared his agreement with the great majority. Abu Dawud said: \"He was pressed to the trial and refused, and was pressed with the sword and stretched out his head, and the sword was drawn, and he refused. When they saw this from him he was taken to prison and died.\"",
            "The narrations differ on the details of what he said before the sword. What is agreed is that he was tested and imprisoned in Baghdad and died in prison.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died in Rajab, 218 AH, in prison in Baghdad, and a great crowd of the people of Baghdad attended his funeral. He was about seventy-nine years old.",
            "His hadith is in the Six Books, and al-Dhahabi said that he was one of the companions and narrators of Sa'id ibn Abd al-Aziz.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hakim-hizam": {
    title: "Hakim ibn Hizam: The Generous Qurashi",
    plainLesson: { text: "Hakim ibn Hizam al-Qurashi al-Asadi, nephew of Khadija, one of the nobles and wise men of Quraysh. He accepted Islam on the day of the Conquest and was good in it, and was known for generosity, freeing slaves and charity." },
    lesson: { text: "The life of Hakim ibn Hizam: his lineage and birth, his Islam, his generosity, his freeing of slaves, his abstinence from gifts and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hakim ibn Hizam ibn Khuwaylid ibn Asad al-Qurashi al-Asadi, Abu Khalid. He accepted Islam on the day of the Conquest and was good in it, and witnessed Hunayn and al-Ta'if. He was one of the nobles, wise men and distinguished men of Quraysh. Khadija, may Allah be pleased with her, was his paternal aunt and al-Zubayr his cousin.",
      chapters: [
        {
          title: "His birth and lineage",
          paragraphs: [
            "Ibn Manda said that he was born inside the Kaaba, and al-Zubayr reported from Mus'ab that his mother entered the Kaaba with some women, was seized by labor and gave birth in it.",
            "He was born thirteen years before the Year of the Elephant according to Ibrahim ibn al-Mundhir, and lived a hundred and twenty years. He was a scholar of genealogy, a jurist at heart, of great standing.",
            "He entered the Dar al-Nadwa for consultation at fifteen, and no one entered it before forty except him.",
          ],
        },
        {
          title: "Before Islam and at the Conquest",
          paragraphs: [
            "Hakim said of the Prophet, peace and blessings be upon him: \"He was the dearest of people to me in the Jahiliyya.\" It is reported that he bought a robe for fifty dinars to give as a gift to the Prophet, peace and blessings be upon him, while he was still a polytheist, and the Prophet refused to accept it as a gift and said: \"We do not accept anything from the polytheists, but if you like, for its price,\" and he took it for the price.",
            "When the polytheists of Quraysh besieged Banu Hashim in the ravine, caravans carrying wheat came to him, and the ravine received them, then he would strike their hindquarters and they would enter to them.",
            "Ibn Jurayj reported from Ata that the Prophet, peace and blessings be upon him, when he drew near Mecca, said that four people are above suspicion of polytheism, and mentioned Hakim among them. On the day of the Conquest he said: \"Whoever enters the house of Abu Sufyan is safe, and whoever enters the house of Hakim ibn Hizam is safe.\"",
          ],
        },
        {
          title: "His freeing of slaves and his generosity",
          paragraphs: [
            "Hakim said that he freed forty slaves in the Jahiliyya, and the Prophet, peace and blessings be upon him, said to him: \"You accepted Islam on the good you have already done.\" He said: \"I will not leave anything I did in the Jahiliyya without doing the like of it for Allah in Islam.\"",
            "So he freed a hundred slaves in Islam, and in the Jahiliyya he drove a hundred sacrificial camels and the same in Islam. It is reported that he was present on the day of Arafa with a hundred slaves, a hundred camels, a hundred cattle and a hundred sheep, and said: \"All for Allah.\"",
            "Abu Hazim said: \"We have not heard that anyone in Medina carried more in the cause of Allah than Hakim. No one came to him asking for a mount in the cause of Allah but he gave him one.\"",
            "Hakim said: \"I never began a morning with no one at my door in need but I knew it was among the misfortunes for which I ask Allah for reward.\"",
          ],
        },
        {
          title: "Abstinence from wealth",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, gave him at Hunayn and he thought the gift small, so he gave him more, and he said: \"Messenger of Allah, which of your gifts is better?\" He said: \"The first.\" Then he said to him: \"Hakim, this wealth is green and sweet. Whoever takes it with a generous heart will be blessed in it, and whoever takes it out of greed will not be blessed in it, and will be like one who eats and is never satisfied.\"",
            "Hakim said: \"By the One who sent you with the truth, I will never take anything from anyone after you.\" So he accepted no stipend or gift until he died. Umar used to say: \"O Allah, I call You to witness over Hakim that I call him to his right and he refuses.\" He died as one of the wealthiest of Quraysh.",
            "When al-Zubayr died, Hakim met his son Abd Allah and asked how much debt his father had left, and when he told him, he said: \"Five hundred thousand are on me.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Haytham, al-Mada'ini and Abu Ubayd said that he died in 54 AH. It is reported that at his death he was saying: \"There is no god but Allah. I used to fear You, and today I hope in You.\"",
            "It is reported that he sold his house to Mu'awiya, and when Ibn al-Zubayr said to him that he had sold the honor of Quraysh, he said: \"The noble things have gone, nephew, except piety. I bought with it a house in Paradise.\" Al-Dhahabi mentioned a difference in the price in this narration.",
            "His musnad reached forty hadiths, and he has four agreed-upon hadiths in the two Sahihs.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-barza-aslami": {
    title: "Abu Barza al-Aslami: The Humble Companion",
    plainLesson: { text: "Abu Barza Nadla ibn Ubayd al-Aslami, a Companion who accepted Islam early and witnessed the Conquest of Mecca and Khaybar. He settled in Basra and was known for humility, night prayer and feeding the poor." },
    lesson: { text: "The life of Abu Barza al-Aslami: his name, his companionship, his prayer, his asceticism, his generosity and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Barza al-Aslami, Companion of the Prophet, peace and blessings be upon him. His name was Nadla ibn Ubayd according to the soundest view, and it is said otherwise. He accepted Islam early and witnessed the Conquest of Mecca and Khaybar. He was of brown complexion and medium height, settled in Basra, and stayed some time with Mu'awiya.",
      chapters: [
        {
          title: "His companionship and his campaigns",
          paragraphs: [
            "Ibn Sa'd said that he accepted Islam early and witnessed the Conquest of Mecca. Al-Dhahabi mentioned that he witnessed Khaybar and was present at the fight against the Haruriyya with Ali.",
            "Abu Nu'aym said that he is the one who killed Abd al-Uzza ibn Khatal under the covers of the Kaaba with the permission of the Prophet, peace and blessings be upon him.",
            "He said of his campaigns: \"I campaigned with the Messenger of Allah, peace and blessings be upon him, six or seven campaigns, and I witnessed his ease.\" His son al-Mughira, Abu Uthman al-Nahdi, Abu al-Minhal Sayyar, Abd Allah ibn Buraydah and a group narrated from him.",
          ],
        },
        {
          title: "The prayer and the horse",
          paragraphs: [
            "Al-Azraq ibn Qays said: \"We were on the bank of a river in al-Ahwaz when Abu Barza came leading a horse, and entered the afternoon prayer. The horse kept drawing back and he followed it toward the qibla until he caught it and took the rein, then prayed.\"",
            "A man of the Kharijites said: \"Look at this old man.\" Abu Barza heard his words, and when he finished he said: \"No one has rebuked me since I left the Messenger of Allah, peace and blessings be upon him, except this man. I am an old man and my home is far, and had I turned to my prayer and left my horse and then gone looking for it, I would not have reached my family until the dead of night. I accompanied the Messenger of Allah, peace and blessings be upon him, and I saw his ease.\"",
            "In the story, he accepted the blame and explained his excuse.",
          ],
        },
        {
          title: "His humility, generosity and worship",
          paragraphs: [
            "Thabit al-Bunani reported that Abu Barza used to wear wool, and it was said to him that his brother A'idh ibn Amr wore silk-wool, and he said: \"Woe to you, who is like A'idh?\" The man told A'idh, who said: \"Who is like Abu Barza?\" Al-Dhahabi commented that the scholars honored their peers in this way.",
            "It is said that Abu Barza had a bowl of tharid in the morning and a bowl in the evening for widows, orphans and the poor.",
            "He used to rise for night prayer, perform ablution and wake his family, and he used to recite from sixty to a hundred verses.",
            "He related from the Jahiliyya his saying: \"We used to say in the Jahiliyya: whoever eats leavened bread gets fat.\" Then the Muslims got some bread of a people on the day of Khaybar, and one of them would eat a piece of bread and then touch his sides and say: \"Have I grown fat?\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "There is disagreement about where he died: it is said in Basra, it is said in Merv, it is said in Khorasan, it is said in a desert between Herat and Sijistan. There is disagreement about the year of his death: it is said before Mu'awiya in 60 AH, and al-Hakim said 64 AH.",
            "It is reported that Abu al-Minhal went with his father to Abu Barza in his house when the affairs of the people were in turmoil, and Abu Barza said that he seeks reward with Allah that he woke up angry with the clans of Quraysh.",
            "Al-Dhahabi mentioned that he and Abu Bakra were brothers in bond.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- nahw ---
  "sibawayh": {
    title: "Sibawayh: Imam of Grammar",
    plainLesson: { text: "Sibawayh Amr ibn Uthman ibn Qanbar, imam of grammar and authority of the Arabs, author of the Book, the like of which was never written. He died young in Shiraz around 180 AH." },
    lesson: { text: "The life of Sibawayh: his seeking of knowledge, his learning grammar from al-Khalil and his companions, his Book, the debate of the hornet and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sibawayh, imam of grammar and authority of the Arabs, Abu Bishr Amr ibn Uthman ibn Qanbar, Persian by origin and then a Basran. He was called Sibawayh (\"scent of apples\") because his cheeks were like two apples, and he was strikingly beautiful.",
      chapters: [
        {
          title: "From jurisprudence to Arabic",
          paragraphs: [
            "Sibawayh sought jurisprudence and hadith for a time, then turned to Arabic, excelled in it and became the foremost of the people of his age. He acted as scribe for Hammad ibn Salama, and took grammar from Isa ibn Umar, Yunus ibn Habib, al-Khalil ibn Ahmad al-Farahidi and Abu al-Khattab al-Akhfash the Elder.",
            "Al-Ayshi said: \"We used to sit with Sibawayh in the mosque. He was a handsome, clean young man who had taken a share from every science and a portion of every branch of literature in spite of his youth.\" When Sibawayh came to Abu Zayd al-Ansari with his two locks of hair and he said, \"One whom I trust told me,\" it was he whom he meant.",
          ],
        },
        {
          title: "The Book",
          paragraphs: [
            "Sibawayh composed his great book on grammar, whose rank in it cannot be reached. It is said that despite his great intelligence he had a hesitancy in his speech and a fluency in his pen, so that his book was clearer than his tongue.",
          ],
        },
        {
          title: "The debate of the hornet and his death",
          paragraphs: [
            "Yahya al-Barmaki gathered Sibawayh and al-Kisa'i in Baghdad for a debate in the presence of Sa'id al-Akhfash and al-Farra, and the famous question of the hornet came up. They argued at length and those present sided with al-Kisa'i against him, then Yahya gave him ten thousand. Al-Dhahabi said: \"It is a lie, I think the hornet is,\" meaning that he regarded the story as weak from the root.",
            "Sibawayh went to the land of Persia, having set out to see the emir Talha ibn Tahir, and it is said that he died in Shiraz, in 180 AH, which is the soundest statement. It is said he lived thirty-two years, and it is said about forty, so he left young after filling the world with grammar.",
            "Amr ibn Marzuq saw Sibawayh and al-Asma'i debating, and Yunus said: \"The truth is with Sibawayh, but this one overcomes him with his tongue.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-kisai": {
    title: "Al-Kisa'i: Shaykh of Recitation and Arabic",
    plainLesson: { text: "Al-Kisa'i Ali ibn Hamza al-Kufi, imam of recitation and grammar, whose recitation is one of the seven. Al-Shafi'i said: \"Whoever wants to dive deep into grammar is dependent on al-Kisa'i.\" He died in 189 AH." },
    lesson: { text: "The life of al-Kisa'i: his recitation, his learning grammar from al-Khalil, his standing with al-Rashid, his works and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Kisa'i, the imam and shaykh of recitation and Arabic, Abu al-Hasan Ali ibn Hamza ibn Abd Allah, al-Asadi, their client, al-Kufi. He was called al-Kisa'i because of a cloak (kisa') in which he entered ihram.",
      chapters: [
        {
          title: "Imam of recitation",
          paragraphs: [
            "Al-Kisa'i recited to Ibn Abi Layla by presenting and to Hamza, and also recited to Isa ibn Umar the reciter, and chose a recitation that became well known and one of the seven. So many people came to him that he could not keep track of them, so he would gather them, sit on a chair and recite while they recorded from him, even the places of pausing.",
            "He narrated from Ja'far al-Sadiq, al-A'mash, Sulayman ibn Arqam and others. Abu Umar al-Duri, Abu al-Harith al-Layth and others recited to him, and al-Farra, Abu Ubayd and Khalaf al-Bazzar narrated from him.",
          ],
        },
        {
          title: "Dependent on al-Kisa'i",
          paragraphs: [
            "Al-Kisa'i sat with al-Khalil ibn Ahmad for grammar, and spent a time in the desert of the Hijaz for the sake of Arabic. It is said that he came back having written with fifteen bottles of ink, and he took from Yunus ibn Habib. Al-Shafi'i said: \"Whoever wants to dive deep into grammar is dependent on al-Kisa'i.\"",
            "Ibn al-Anbari said: \"He combined being the most knowledgeable of people in grammar, the unique one of them in rare words, and the foremost in the science of the Quran.\" Al-Farra said: \"Al-Kisa'i learned grammar only when he was old. He attended Mu'adh al-Harra' for a time and then went out to al-Khalil.\"",
          ],
        },
        {
          title: "With al-Rashid",
          paragraphs: [
            "Al-Kisa'i held a high standing with Harun al-Rashid, taught his son al-Amin manners, and gained rank and wealth. It is reported that he led al-Rashid in prayer and made a mistake in a verse. Al-Rashid did not dare to say \"You erred,\" but said: \"What dialect is this?\" He said: \"Commander of the Faithful, even the thoroughbred stumbles.\" He said: \"That, yes.\"",
            "It is reported that he recited a verse from the pulpit with an accusative ending, and they asked him about the reason and he told them. He said to Khalaf ibn Hisham: \"Who is safe from error?\" He said of himself: \"Sometimes my tongue gets ahead of me into a mistake.\"",
          ],
        },
        {
          title: "His works and his death",
          paragraphs: [
            "He has a number of works, among them: Ma'ani al-Quran, a book on the readings, the great Kitab al-Nawadir, and a short work on grammar.",
            "Al-Kisa'i traveled with al-Rashid and died at Rayy, in the village of Arnabawayh, in 189 AH at seventy, may Allah have mercy on him. This is the soundest statement on the date of his death.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-farra": {
    title: "Al-Farra: Commander of the Faithful in Grammar",
    plainLesson: { text: "Al-Farra Yahya ibn Ziyad al-Kufi, companion of al-Kisa'i. He dictated all his books from memory, and his compositions reached three thousand leaves. He died on the way to Hajj in 207 AH." },
    lesson: { text: "The life of al-Farra: his attachment to al-Kisa'i, his dictation for al-Ma'mun, his merit in grammar and language and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Farra, the great scholar and author, Abu Zakariyya Yahya ibn Ziyad ibn Abd Allah ibn Manzur, al-Asadi, their client, al-Kufi the grammarian, companion of al-Kisa'i. He was trustworthy.",
      chapters: [
        {
          title: "An ocean in language",
          paragraphs: [
            "Al-Farra narrated from Qays ibn al-Rabi, Mandal ibn Ali, Abu Bakr ibn Ayyash and Ali ibn Hamza al-Kisa'i, and Salama ibn Asim and Muhammad ibn al-Jahm al-Simmari narrated from him. Thumama ibn Ashras said: \"I saw al-Farra and probed him about language, and found him an ocean. About grammar, and I saw him unique. About jurisprudence, and I found him aware of differing views. About medicine, an expert, and about the days of the Arabs, poetry and the stars, a scholar.\"",
            "It is reported that Tha'lab said: \"Were it not for al-Farra there would be no Arabic, and it would have fallen, for he refined it when it was contested and everyone claimed it.\" Ibn al-Anbari said: \"If the people of Baghdad and Kufa had no grammarians but al-Kisa'i and al-Farra, it would be enough.\" Some said: \"Al-Farra is the Commander of the Faithful in grammar.\"",
          ],
        },
        {
          title: "He dictated from memory",
          paragraphs: [
            "Al-Ma'mun ordered al-Farra to compose something that would gather the foundations of grammar. A room was set aside for him, and servants, slave girls and copyists were assigned to him, and he dictated there for years. When he dictated the book Ma'ani al-Quran, people gathered, including eighty judges.",
            "Salama ibn Asim said: \"Al-Farra dictated all his books from memory.\" Hannad said: \"Al-Farra used to go around with us to the shaykhs and did not write, so we thought he memorized.\" Muhammad ibn al-Jahm said: \"I never saw a book with al-Farra except the book of Yafi' and Yafa'a.\" His compositions reached three thousand leaves.",
          ],
        },
        {
          title: "His humility and his death",
          paragraphs: [
            "Al-Ma'mun entrusted two of his sons to al-Farra to teach them grammar. One day he wished to stand, and they both rushed to his sandals, each bringing one, and when al-Ma'mun heard of it he said: \"A man is never too great for humility toward his ruler, his father and his teacher.\" Salama said: \"I wonder at al-Farra, how he honors al-Kisa'i when he knows more grammar than he does.\"",
            "He was called al-Farra because he used to rend (yafri) speech, meaning to set it right. Al-Farra died on the road to Hajj in 207 AH at sixty-three, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-asmai": {
    title: "Al-Asma'i: Tongue of the Arabs",
    plainLesson: { text: "Al-Asma'i Abd al-Malik ibn Qurayb al-Basri, authority of literature and tongue of the Arabs, who memorized sixteen thousand rajaz poems. He died around 215 AH at eighty-eight." },
    lesson: { text: "The life of al-Asma'i: his memory, his stories with al-Shafi'i and Abu Ubayda, his standing in language and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Asma'i, the imam, great scholar and memorizer, authority of literature and tongue of the Arabs, Abu Sa'id Abd al-Malik ibn Qurayb al-Asma'i al-Basri, the philologist and narrator of reports, born in the 120s AH.",
      chapters: [
        {
          title: "Authority of literature",
          paragraphs: [
            "Al-Asma'i narrated from Ibn Awn, Sulayman al-Taymi, Abu Amr ibn al-Ala, Shu'ba and many others, but he narrated few musnad hadiths. Shu'ba said to him: \"If I had time I would come to you.\" Ahmad ibn Hanbal praised him in the sunnah, Abu Dawud said: \"Truthful,\" and Yahya ibn Ma'in said: \"Al-Asma'i was among the most knowledgeable of people in his field.\"",
            "Al-Rabi' al-Shafi'i heard al-Shafi'i say: \"No one has expressed the Arabs better than al-Asma'i's expression.\" Al-Mubarrad said: \"Al-Asma'i was an ocean in language; we know none like him in it.\"",
          ],
        },
        {
          title: "An ocean of memory",
          paragraphs: [
            "Umar ibn Shabba said: \"I heard al-Asma'i say: 'I memorize sixteen thousand rajaz poems.'\" Muhammad ibn al-A'rabi said: \"I saw al-Asma'i recite nearly two hundred verses, not one of which we knew.\" He was asked: \"How did you memorize while they forgot?\" He said: \"I studied and they left it.\"",
            "It is reported that al-Hasan ibn Sahl gathered the people of literature and signed fifty petitions. The memorizers came up in conversation and they mentioned al-Zuhri and Qatada. Al-Asma'i said: \"I will repeat what the emir signed, in order.\" The petitions were brought, and he began to say: \"The owner of the first petition is so-and-so, his name is such, and he signed for him such,\" until he had gone through more than forty petitions. It was said to him: \"Spare yourself the evil eye.\" He said: \"Enough, do not kill me with the eye.\"",
          ],
        },
        {
          title: "The story of the horse",
          paragraphs: [
            "Al-Asma'i said: \"Abu Ubayda and I went in to al-Fadl ibn al-Rabi'. He asked him about his book on horses, and he said: 'Fifty volumes.' He asked me and I said: 'One volume.' He ordered both books brought and a horse brought, and said to Abu Ubayda: 'Read your book letter by letter and put your hand on each part.' He said: 'I am not a farrier. I only took this from the Arabs.' He said to me: 'Stand and put your hand.' I bared my arm and took the horse by the ear, and began to put my hand on each part, saying: 'This is called such,' and reciting a verse about it, until I reached its hoof. Then he gave me the horse.\"",
            "Abu Nuwas said, when al-Asma'i and Abu Ubayda were summoned to al-Rashid: \"As for Abu Ubayda, if they let him open his bags he will read them the knowledge of the reports of the first and the last. As for al-Asma'i, he is a nightingale who delights them with his melodies.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Asma'i was as careful about explaining hadith as he was about explaining the Quran. He used to say: \"The thing I fear most for a student of knowledge who does not know grammar is that he will enter among those who lie about the Messenger of Allah, peace and blessings be upon him, deliberately.\" His works and anecdotes are many, and most of them are lost.",
            "Al-Asma'i died in 215 AH (it is said 216 AH), having lived eighty-eight years, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-aarabi": {
    title: "Ibn al-A'rabi: Imam of Language",
    plainLesson: { text: "Muhammad ibn Ziyad Ibn al-A'rabi, imam of language and genealogist. Tha'lab attended him for nineteen years and never saw a book in his hand. He died in Samarra in 231 AH." },
    lesson: { text: "The life of Ibn al-A'rabi: his companionship with al-Kisa'i, his sessions with no book and his memory, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ibn al-A'rabi, imam of language, Abu Abd Allah Muhammad ibn Ziyad ibn al-A'rabi, al-Hashimi, their client, the squint-eyed genealogist, born in Kufa in 150 AH.",
      chapters: [
        {
          title: "Companion of al-Kisa'i",
          paragraphs: [
            "Ibn al-A'rabi narrated from Abu Mu'awiya al-Darir, al-Qasim ibn Ma'n and Abu al-Hasan al-Kisa'i, and was a companion of al-Kisa'i in grammar. He was the stepson of al-Mufaddal ibn Muhammad al-Dabbi, compiler of the Mufaddaliyyat, and took from him. Among the Kufans there was none closer than he to the transmission of the Basrans.",
            "Ibrahim al-Harbi, Uthman al-Darimi, Tha'lab, Shamir ibn Hamdawayh and others narrated from him. He used to claim that Abu Ubayda and al-Asma'i knew nothing, and once said, about a word al-Asma'i narrated: \"I heard it from a thousand bedouins differently from this.\"",
          ],
        },
        {
          title: "I never saw a book in his hand",
          paragraphs: [
            "Tha'lab said: \"I attended Ibn al-A'rabi for nineteen years. About a hundred people used to be present at his session, and I never saw a book in his hand. The knowledge of language and memory came to rest with him.\"",
            "Al-Azhari said: \"Ibn al-A'rabi was righteous, ascetic, scrupulous and truthful. He memorized what no one else memorized, and he heard from Banu Asad and Banu Uqayl and gathered much. He was a man of sunnah and following.\"",
          ],
        },
        {
          title: "His works and his death",
          paragraphs: [
            "He has many works of literature and the history of the tribes. He used to say: \"It is permissible in the speech of the Arabs to exchange dad and za'.\"",
            "Ibn al-A'rabi died in Samarra in 231 AH. It is said he died on the thirteenth of Sha'ban, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-ubayda-maamar": {
    title: "Abu Ubayda: Ocean of Knowledge",
    plainLesson: { text: "Abu Ubayda Ma'mar ibn al-Muthanna al-Basri, author of about two hundred works on language, the days of the people and the Majaz al-Quran. He was born on the night al-Hasan al-Basri died and lived nearly a hundred years." },
    lesson: { text: "The life of Abu Ubayda Ma'mar ibn al-Muthanna: his knowledge of the tongue and the days of the people, his works, what was held against him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Ubayda, the imam, great scholar and ocean, Ma'mar ibn al-Muthanna al-Taymi, their client, al-Basri the grammarian, author of many works. He was born in 110 AH on the night al-Hasan al-Basri died.",
      chapters: [
        {
          title: "Tongue of the Arabs and the days of the people",
          paragraphs: [
            "Abu Ubayda narrated from Hisham ibn Urwa, Ru'ba ibn al-Ajjaj, Abu Amr ibn al-Ala and a group. He was not a hadith man, and al-Dhahabi included him only because of his breadth in the science of the tongue and the days of the people. Ali ibn al-Madini, Abu Ubayd al-Qasim ibn Sallam, Abu Uthman al-Mazini, Umar ibn Shabba and Abu al-Ayna narrated from him.",
            "Al-Jahiz said: \"There was on earth, neither among the mainstream nor among the Kharijites, anyone more knowledgeable in all the sciences than Abu Ubayda.\" Al-Mubarrad said: \"He and al-Asma'i were close in grammar, and Abu Ubayda was the more complete of the group.\" Ali ibn al-Madini spoke well of him and said: \"He reported from the Arabs only what was sound.\"",
          ],
        },
        {
          title: "His works",
          paragraphs: [
            "It is said that al-Rashid brought Abu Ubayda and he read some of his books to him. They number nearly two hundred, among them: Majaz al-Quran, Gharib al-Hadith, the book of the killing of Uthman and the book of the reports of al-Hajjaj.",
            "Ibn Qutayba said: \"Rare words and the days of the Arabs predominated in him. He would not scan a line of verse correctly when he recited it, and he made mistakes when he read the Quran from the page.\"",
          ],
        },
        {
          title: "What was held against him",
          paragraphs: [
            "Al-Dhahabi said: \"Abu Ubayda was one of the oceans of knowledge, yet he was not skilled in the Book of Allah, nor familiar with the sunnah of the Messenger of Allah, peace and blessings be upon him, nor discerning in jurisprudence and the differences of the imams of independent reasoning.\" He mentioned that he held the view of the Kharijites, that he disliked the Arabs and wrote books on their faults, and this is among what is held against him, may Allah have mercy on him.",
            "He had a lisp, a foul tongue and dirty clothes despite the ocean of his knowledge, and in him is a lesson for the student of knowledge: that breadth of memory is no substitute for sound belief and good character.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abu Ubayda approached a hundred years or completed them. It is said he died in 209 AH and it is said 210 AH, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- qudah ---
  "shurayh-qadi": {
    title: "Shurayh the Judge: The Best Judge of the Arabs",
    plainLesson: { text: "Shurayh ibn al-Harith al-Kindi, judge of Kufa for sixty years. Umar appointed him to its judgeship and wrote him the rule of judging by the Book and the Sunnah. Ali said of him: You are the best judge of the Arabs. He died in 78 AH, having lived a hundred and twenty years." },
    lesson: { text: "The life of Shurayh the judge: his Islam, his appointment as judge of Kufa, his judgments and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Shurayh ibn al-Harith ibn Qays ibn al-Jahm al-Kindi, the jurist Abu Umayya, judge of Kufa. He accepted Islam in the lifetime of the Prophet (peace and blessings be upon him) though his companionship is not established, and moved from Yemen in the time of al-Siddiq. He was a poet and a tracker.",
      chapters: [
        {
          title: "Bring Them, When the Prophet Had Already Passed Away",
          paragraphs: [
            "Shurayh came to the Prophet (peace and blessings be upon him) and accepted Islam, and said: O Messenger of God, I have a numerous household in Yemen. He said to him: Bring them. He brought them after the Prophet (peace and blessings be upon him) had passed away.",
            "He narrated from Umar, Ali and Abd al-Rahman ibn Abi Bakr, but narrated little. Yahya ibn Ma'in held him reliable. It is said that he left Yemen because his mother had married after his father and he was ashamed of that, so he left.",
          ],
        },
        {
          title: "Umar's Letter on Judging",
          paragraphs: [
            "Umar (may God be pleased with him) wrote to Shurayh: When a matter comes to you that is in the Book of God, judge by it. If it is not in the Book of God and is in the Sunnah of the Messenger of God, judge by it. If it is in neither, judge by what the imams of guidance judged. If it is in none of them, you may choose: if you wish, exercise your own judgment, and if you wish, consult me, and I do not see your consulting me as anything but safer for you.",
            "Umar appointed him judge of Kufa and gave him a stipend of a hundred dirhams for judging. It is said he stayed as its judge for sixty years, and he judged in Basra for a year. He went as a delegate to Mu'awiya in Damascus, and was called the judge of the two cities.",
          ],
        },
        {
          title: "You Are the Best Judge of the Arabs",
          paragraphs: [
            "Ali (may God be pleased with him) gathered the people in the open square and they kept asking him until they had no more questions, and only Shurayh was left. He knelt on his knees and began to ask him, and Ali said to him: Go, you are the best judge of the Arabs. Ibrahim al-Nakha'i said: Shurayh used to judge according to the judgment of Abd Allah ibn Mas'ud.",
            "A woman came to Ali disputing with her husband, who had divorced her. She said: I have had three periods in two months. Ali said to Shurayh: Judge between them. He said: If she brings someone from her family's inner circle whose religion and trustworthiness are accepted, who claims that she had three periods, being clean at the end of each and praying, then it is allowed for her, and otherwise not. Ali said: Well done.",
          ],
        },
        {
          title: "His Sayings and His Death",
          paragraphs: [
            "Shurayh used to say to the two witnesses: It is you two who will judge against this man, and I am protected by you, so fear God. A jurist was asked: What have you introduced in judging? He said: People introduced new things, so I introduced new things. Ibn al-Zubayr dismissed him from judging, and when al-Hajjaj took office he restored him.",
            "Shurayh died, may God have mercy on him, in the year 78, or 80 according to another report. It is said he asked to be relieved of judging a year before his death. He lived a hundred and ten years, or a hundred and eight according to another report.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdurrahman-abi-layla": {
    title: "Abd al-Rahman ibn Abi Layla: Jurist of Kufa",
    plainLesson: { text: "Abd al-Rahman ibn Abi Layla al-Ansari al-Kufi met a hundred and twenty Companions of the Prophet from the Ansar. He accompanied Ali at home and on journeys and fought with him at al-Nahrawan. al-Hajjaj appointed him judge, then dismissed him and had him flogged. He died in 82 AH." },
    lesson: { text: "The life of Abd al-Rahman ibn Abi Layla: his companionship with Ali, his knowledge, his affliction and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Rahman ibn Abi Layla al-Ansari al-Kufi, the imam, learned scholar and memorizer Abu Isa, the jurist. His father's name was Yasar, or Bilal according to another report. He was born in the caliphate of al-Siddiq or before it, or in the middle of Umar's caliphate according to another report, and he saw Umar make ablution and wipe over his leather socks.",
      chapters: [
        {
          title: "I Met a Hundred and Twenty of the Ansar",
          paragraphs: [
            "Abd al-Rahman ibn Abi Layla said: I met a hundred and twenty Companions of the Messenger of God (peace and blessings be upon him) from the Ansar. When one of them was asked about something, he wished his brother would answer for him. He narrated from Umar, Ali, Abu Dharr, Ibn Mas'ud, Bilal, Ubayy ibn Ka'b, Suhayb, al-Miqdad, Abu Ayyub and his father.",
            "Muhammad ibn Sirin said: I sat with Abd al-Rahman ibn Abi Layla while his companions revered him as if he were a governor. He had a room containing copies of the Quran, in which the reciters gathered to him. Thabit said: When Ibn Abi Layla prayed the dawn prayer he would open the Quran and read until the sun rose.",
          ],
        },
        {
          title: "His Companionship with Ali",
          paragraphs: [
            "Abd al-Rahman said: I accompanied Ali (may God be pleased with him) at home and on journeys, and most of what they say about him is false. He fought with him at al-Nahrawan, and it is said that he recited the Quran to Ali.",
            "Mujahid came to him one day with some raw gold and he said to him: Will you decorate a sword with it? He said: No. He said: Will you decorate a copy of the Quran with it? He said: No. He said: Perhaps you will make them into ornaments, but that is disliked.",
          ],
        },
        {
          title: "Al-Hajjaj Flogged Him",
          paragraphs: [
            "al-Hajjaj appointed Abd al-Rahman ibn Abi Layla as judge and then dismissed him, then flogged him so that he would curse Abu Turab (may God be pleased with him). al-A'mash said: I saw Ibn Abi Layla after al-Hajjaj had flogged him, his back looking scraped, leaning on his son while they said: Curse the liars. He would say: May God curse the liars. Abd al-Rahman was among the leading scholars and righteous people who went out with Abd al-Rahman ibn al-Ash'ath. This book narrates and does not judge between Muslims in what they exercised their own judgment on.",
            "al-A'mash said: Abd al-Rahman ibn Abi Layla would pray, and when a visitor entered he would lie down on his bed.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Shu'ba said: Abd Allah ibn Shaddad ibn al-Had and Ibn Abi Layla came, and their horses plunged with them into the Euphrates and they were lost. Nu'aym al-Mala'i said: Ibn Abi Layla was killed at the battle of al-Jamajim in the year 82, or 83 according to another report.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abubakr-hazm": {
    title: "Abu Bakr ibn Hazm: Governor and Judge of Medina",
    plainLesson: { text: "Abu Bakr ibn Muhammad ibn Amr ibn Hazm al-Ansari, governor and then judge of Medina. He was much given to worship and night prayer, and for forty years had not lain on his bed at night. He died in 120 AH." },
    lesson: { text: "The life of Abu Bakr ibn Hazm: his governorship of Medina, his judging, his worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Bakr ibn Muhammad ibn Amr ibn Hazm ibn Zayd ibn Lawdhan al-Ansari al-Khazraji al-Najjari al-Madani, governor and then judge of Medina, one of the reliable imams. It is said he was the most knowledgeable of his time in judging. He is counted among the younger Tabi'in.",
      chapters: [
        {
          title: "Governing Medina, Judging and the Pilgrimage Season",
          paragraphs: [
            "Malik said: There was no Ansari governor of Medina other than him. Malik also said: I have not seen the like of Ibn Hazm for greater nobility of character and more complete standing, and I have not seen anyone given what he was given: the governorship of Medina, the judgeship and the pilgrimage season. al-Waqidi said: He was the one who led the people in prayer and managed their affairs, and he appointed his cousin Abu Tuwala as judge.",
            "He narrated from his father, Salman al-Aghar, Abu Habba al-Badri and his maternal aunt Amra. His two sons Abd Allah and Muhammad and al-Awza'i narrated from him, and they held him reliable.",
          ],
        },
        {
          title: "Much Given to Worship and Night Prayer",
          paragraphs: [
            "Abu Bakr ibn Hazm was much given to worship and night prayer, may God have mercy on him. It is narrated from his father's wife that he had not lain on his bed at night for forty years.",
            "It is narrated that his stipend was three hundred dinars a month, and even so he was among the people of scrupulous piety and night prayer.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abu Bakr ibn Muhammad ibn Amr ibn Hazm died, may God have mercy on him, in the year 120, or it is said in 117.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-shubruma": {
    title: "Abd Allah ibn Shubruma: The Quickest of People in Answering",
    plainLesson: { text: "Abd Allah ibn Shubruma al-Dabbi, jurist of Iraq and judge of Kufa, one of the imams of the branches of law. He stayed up discussing jurisprudence until the call of dawn. He advised Isa ibn Musa in his trial and then hid until he died in Khurasan in 144 AH." },
    lesson: { text: "The life of Ibn Shubruma: his jurisprudence, his judging, his sayings, his hiding and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Shubruma ibn Tufayl ibn Hassan al-Dabbi, the imam and learned scholar, jurist of Iraq Abu Shubruma, judge of Kufa, paternal uncle of Umara ibn al-Qa'qa', who was older than he. He was among the imams of the branches of law, and has some sixty or seventy hadiths.",
      chapters: [
        {
          title: "They Stayed Up in Jurisprudence",
          paragraphs: [
            "Fudayl ibn Ghazwan said: Ibn Shubruma, al-Harith ibn Yazid al-Ukli, al-Mughira, al-Qa'qa' ibn Yazid and I used to sit at night reviewing jurisprudence, and sometimes we did not get up until we heard the call to dawn. Ibn Shubruma said: When al-Harith al-Ukli and I agreed on a question, we did not mind who disagreed with us.",
            "He narrated from Anas ibn Malik, al-Sha'bi, al-Hasan al-Basri, Ibrahim al-Nakha'i, Ubayd Allah ibn Abd Allah ibn Utba and others. al-Thawri, Ibn al-Mubarak, Sufyan ibn Uyayna and many others narrated from him, and Ahmad ibn Hanbal and Abu Hatim held him reliable.",
          ],
        },
        {
          title: "Chaste and Firm",
          paragraphs: [
            "al-Ijli said: Ibn Shubruma was chaste, firm, wise and good, resembling the devout, and he was a poet, generous and open-handed. Abd al-Warith said: I have not seen anyone quicker in answering than Ibn Shubruma.",
            "When a man said to him: May I be your ransom, he would become angry and say: Say instead: May God forgive you. He said: Whoever goes too far in a dispute commits sin, and whoever falls short in it is cut off, and one cannot bear the truth who cares about whichever way a matter turns. He said: I am amazed at people who avoid food for fear of illness yet do not avoid sins for fear of the Fire.",
          ],
        },
        {
          title: "His Counsel to Isa ibn Musa",
          paragraphs: [
            "Isa ibn Musa would not decide any matter without Ibn Shubruma. Abu Ja'far al-Mansur sent to Isa his paternal uncle Abd Allah ibn Ali to be imprisoned, and then wrote to him to kill him. Isa consulted Ibn Shubruma, who said: Al-Mansur wanted no one but you. He said: What do you think? He said: Imprison him and write to him that you have killed him. He did so, and when the matter came to light, Abu Ja'far said: May God kill me if I do not kill the Bedouin, meaning Ibn Shubruma.",
            "Ibn Shubruma stayed in hiding until he died in Khurasan, where Isa ibn Musa had sent him, in the year 144, as Abu Nu'aym and al-Mada'ini dated it.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- qurra ---
  "nafi-madani": {
    title: "Nafi' al-Madani: Imam of the People in Recitation",
    plainLesson: { text: "Nafi' ibn Abi Nu'aym, client of Ju'una, reciter of Medina and imam of the people in recitation. He took the Quran from seventy of the Tabi'in and chose what two of them agreed on. Malik said: Nafi's recitation is Sunnah. He died in 129 AH." },
    lesson: { text: "The life of Nafi' ibn Abi Nu'aym: his taking recitation from the Tabi'in, his method of selection, Malik's praise of him and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Nafi' ibn Abi Nu'aym, client of Ju'una ibn Shu'ub al-Laythi, ally of Hamza, uncle of the Messenger of God (peace and blessings be upon him), of Isfahani origin. He was the imam and master of the Quran and reciter of Medina, born in the caliphate of Abd al-Malik ibn Marwan, in a year in the seventies.",
      chapters: [
        {
          title: "I Recited to Seventy of the Tabi'in",
          paragraphs: [
            "Nafi' perfected the Book of God with a number of the Tabi'in, so that Musa ibn Tariq reported that he said: I recited to seventy of the Tabi'in. His recitation became famous through five: Abd al-Rahman ibn Hurmuz al-A'raj, companion of Abu Hurayra, Abu Ja'far Yazid ibn al-Qa'qa', Shayba ibn Nisah, Muslim ibn Jundub and Yazid ibn Ruman. They took it from the companions of Ubayy ibn Ka'b and Zayd ibn Thabit.",
            "Nafi' said: I met a number of the Tabi'in, looked at what two of them agreed on and took it, and what only one held I left, until I put together this recitation.",
          ],
        },
        {
          title: "Nafi's Recitation Is Sunnah",
          paragraphs: [
            "Malik (may God have mercy on him) said: Nafi' is the imam of the people in recitation. Sa'id ibn Mansur said: I heard Malik say: Nafi's recitation is Sunnah. Malik himself recited to him, and Qalun and Warsh recited to him and took from him their two famous transmissions.",
            "al-Layth ibn Sa'd said: I went on pilgrimage in the year 113, and the imam of the people in recitation in Medina was Nafi' ibn Abi Nu'aym. He was of good character and put his companions at ease. It is said he was dark-skinned.",
          ],
        },
        {
          title: "The Scent of Musk",
          paragraphs: [
            "It is narrated that when Nafi' spoke the scent of musk was found coming from his mouth. He was asked about it and said: I saw the Prophet (peace and blessings be upon him) in a dream, and he spat into my mouth.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Nafi' died, may God have mercy on him, in the year 129, ten years before Malik. Ibn Ma'in said: Reliable. Abu Hatim said: Truthful. Ahmad ibn Hanbal found him lenient in hadith, but in the readings of the letters he is an authority by agreement.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-kathir-qari": {
    title: "Ibn Kathir: Reciter of Mecca",
    plainLesson: { text: "Abd Allah ibn Kathir al-Dari al-Attar, reciter of Mecca and one of the seven reciters. He recited to Mujahid and to Dirbas, the client of Ibn Abbas. He was imposing, dignified and a preacher, and died in 120 AH." },
    lesson: { text: "The life of Ibn Kathir the reciter: his upbringing, his recitation to Mujahid, his calm and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Kathir ibn Amr al-Dari al-Makki, client of Amr ibn Alqama al-Kinani, the imam, reciter of Mecca and one of the seven reciters, Abu Ma'bad. He was of Persian origin, from the sons of the Persians whom Khosrow sent to Sana'a who drove the Abyssinians out of it, and he sold perfume.",
      chapters: [
        {
          title: "His Recitation to Mujahid",
          paragraphs: [
            "Ibn Kathir's well-known recitation was to Mujahid ibn Jabr and to Dirbas, the client of Ibn Abbas, so he took from two teachers of Ibn Abbas. It is also said that he recited to Abd Allah ibn al-Sa'ib al-Makhzumi, which is possible. Abu Amr ibn al-Ala', Ma'ruf ibn Mushkan and others recited to him.",
            "al-Asma'i said: The one who never leaves his house is the Dari, and so does not seek a livelihood. Ibn Kathir sold perfume in earlier times.",
          ],
        },
        {
          title: "Calm and Dignity Upon Him",
          paragraphs: [
            "Ibn Kathir was an imposing man, tall, with a white beard, heavy-set, dark-skinned and bluish-eyed, with calm and dignity upon him. He was eloquent, fluent, a preacher of great standing. Ibn Uyayna saw him dyeing his hair with yellow and giving talks to the congregation, and he was the storyteller of the congregation.",
            "Ali ibn al-Madini, al-Nasa'i and others held him reliable, and Ayyub al-Sakhtiyani, Ibn Jurayj, Hammad ibn Salama and others narrated from him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibn Kathir lived seventy-five years and died in the year 120. Ibn Sa'd said he died in the year 122, and there is disagreement about it, as al-Dhahabi reported.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-amr-alaa": {
    title: "Abu Amr ibn al-Ala': Shaykh of the Reciters and of Arabic",
    plainLesson: { text: "Abu Amr ibn al-Ala' al-Mazini al-Basri, shaykh of the reciters and of Arabic. He recited to Sa'id ibn Jubayr and Mujahid and burned his notebooks when he turned to devotion. Abu Ubayda said: He was the most knowledgeable of people in the readings, Arabic, poetry and the days of the Arabs. He died in 154 AH." },
    lesson: { text: "The life of Abu Amr ibn al-Ala': his recitation, his knowledge of Arabic, his devotion and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Amr ibn al-Ala' ibn Ammar al-Tamimi and then al-Mazini al-Basri, shaykh of the reciters and of Arabic, whose mother was of Banu Hanifa. There are several opinions about his name, the best known being Zabban. He was born around the year 70. He and his father fled from al-Hajjaj and his oppression.",
      chapters: [
        {
          title: "The Most Knowledgeable of People in Readings and Arabic",
          paragraphs: [
            "Abu Amr recited the Quran to Sa'id ibn Jubayr, Mujahid, Yahya ibn Ya'mar, Ikrima and Ibn Kathir, and excelled in the letters and in grammar. He sat to teach for a time and became famous for eloquence, truthfulness and breadth of knowledge, and set himself up to teach recitation in the days of al-Hasan al-Basri. He said: I was a leader while al-Hasan was alive.",
            "Abu Ubayda said: He was the most knowledgeable of people in the readings, Arabic, poetry and the days of the Arabs. Abu Amr al-Shaybani said: I have not seen the like of Abu Amr. Nasr ibn Ali al-Jahdami reported from his father from Shu'ba: Look at what Abu Amr recites among what he chooses and write it down, for he will become a teacher to the people.",
          ],
        },
        {
          title: "Notebooks Filling a House",
          paragraphs: [
            "Abu Amr's notebooks filled a house up to the ceiling, and then he turned to devotion and burned them. He said to al-Asma'i: If it were possible for me to pour what is in my chest of knowledge into your chest, I would do so. I have memorized things in the knowledge of the Quran that, if written, al-A'mash could not have carried.",
            "al-Asma'i said to him: What is your name? He said: Zabban. He said to him: Be on guard against the noble man when you humiliate him, the base man when you honor him, the wise man when you corner him, the fool when you joke with him and the wicked man when you associate with him. It is not good manners to answer one who has not asked you, to ask one who will not answer you, or to speak to one who will not listen to you.",
          ],
        },
        {
          title: "One of the People of the Sunnah",
          paragraphs: [
            "Ibrahim al-Harbi and others said: Abu Amr was one of the people of the Sunnah. Amr ibn Ubayd spoke to him late in life about the threat of punishment, and Abu Amr answered that the prohibition of a minor sin and a major sin are not equal, and that beyond God's threat there is His pardon and generosity. Amr ibn Ubayd said: You have spoken the truth.",
            "Yahya al-Yazidi, Yunus ibn Habib the grammarian and others recited to him, and Shu'ba, Hammad ibn Zayd, al-Asma'i and Abu Ubayda narrated from him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "More than one reported that Abu Amr died in the year 154. al-Asma'i said: Abu Amr lived eighty-six years. Khalifa ibn Khayyat alone said: he died in the year 157.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "asim-kufi": {
    title: "Asim ibn Abi al-Najud: Reciter of the Age",
    plainLesson: { text: "Asim ibn Abi al-Najud al-Asadi al-Kufi, reciter of the age. Leadership in teaching recitation passed to him after his teacher Abu Abd al-Rahman al-Sulami. He was ill for two years, and when he recovered he recited the Quran without missing a letter. He died in 127 AH." },
    lesson: { text: "The life of Asim ibn Abi al-Najud: his recitation to al-Sulami and Zirr, his forbearance, his memory and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Asim ibn Abi al-Najud al-Asadi, a client, of Kufa, the great imam and reciter of the age, Abu Bakr. His father's name was Bahdala. He was born in the governorship of Mu'awiya ibn Abi Sufyan and is counted among the younger Tabi'in.",
      chapters: [
        {
          title: "Leadership in Recitation After al-Sulami",
          paragraphs: [
            "Asim recited the Quran to Abu Abd al-Rahman al-Sulami and Zirr ibn Hubaysh al-Asadi. He used to say: No one taught me a letter except Abu Abd al-Rahman, who had recited to Ali (may God be pleased with him). I would come from his place and review with Zirr ibn Hubaysh, who had recited to Ibn Mas'ud. I said to Asim: You have made certain. Abu Bakr ibn Ayyash said: When Abu Abd al-Rahman died, Asim sat to teach the people recitation, and leadership in teaching recitation passed to him after his teacher.",
            "Shamir ibn Atiyya said: Two men stood among us. One taught the Quran by the recitation of Zayd, and he is Asim. The other taught the people by the recitation of Abd Allah, and he is al-A'mash.",
          ],
        },
        {
          title: "As if Bells Were in His Throat",
          paragraphs: [
            "Asim had the finest voice of people in the Quran, as if there were bells in his throat. al-Hasan ibn Salih said: I have never seen anyone more eloquent than Asim ibn Abi al-Najud when he spoke. He was a fluent grammarian, famous for his speech. He, al-A'mash and Abu Husayn al-Asadi were all unable to see.",
            "Asim said: I was ill for two years, and when I got up I recited the Quran and did not miss a single letter. He was a master of the hamza, the lengthening and a strong style of recitation. Abd Allah ibn Ahmad asked his father: Which recitation do you like best? He said: The recitation of the people of Medina, and if not that, the recitation of Asim.",
          ],
        },
        {
          title: "His Forbearance",
          paragraphs: [
            "Asim said: I never came to Abu Wa'il from a journey without kissing his hand. One day a man was leading Asim and he fell badly, and Asim did not scold him or say anything to him.",
            "He said: Whoever knows only one way of speaking Arabic knows nothing. He came to Basra and taught them recitation, and al-A'mash recited to him in his youth, then afterwards recited to Yahya ibn Wathab.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Asim died, may God have mercy on him, at the end of the year 127, or in 128 according to another report. Hafs ibn Sulayman recited to him and took from him the recitation that people use today, and Abu Bakr ibn Ayyash was also among those who recited to him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hamza-zayyat": {
    title: "Hamza ibn Habib: Imam of the Hamza",
    plainLesson: { text: "Hamza ibn Habib al-Zayyat al-Kufi, shaykh of recitation and one of the seven. He used to bring oil to Hulwan and sell cheese and walnuts. al-Kisa'i said: Had you seen him, your eyes would have been cooled by his devotion. He died in 156 AH." },
    lesson: { text: "The life of Hamza al-Zayyat: his recitation, his piety, his earning by his own hand and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hamza ibn Habib ibn Umara al-Taymi, a client, of Kufa, the oil-seller, client of Ikrima ibn Rib'i, the imam and shaykh of recitation Abu Umara, of Persian origin. He used to bring oil from Kufa to Hulwan, and then bring back cheese and walnuts from there.",
      chapters: [
        {
          title: "He Read Not a Letter Except by a Report",
          paragraphs: [
            "Hamza recited to Humran ibn A'yan, al-A'mash and Ibn Abi Layla, and many took the Quran from him, among them al-Kisa'i. al-Thawri said: Hamza did not recite a letter except by a report.",
            "Aswad ibn Salim asked al-Kisa'i about the hamza and the assimilation: Do you have an imam in it? He said: Yes, Hamza. He would press the hamza and break it, and he was an imam. Had you seen him, your eyes would have been cooled by his devotion. A group of scholars disliked Hamza's recitation because of its pauses, excessive lengthening, following the written form and the inclination of vowels, then agreement settled on accepting it.",
          ],
        },
        {
          title: "I Did Not Command Them to Do All This",
          paragraphs: [
            "A man said to Hamza: Abu Umara, I saw one of your companions press the hamza until his button broke. He said: I did not command them to do all this. He said: This precision has a limit at which it ends, after which it becomes ugly. He said: The hamza is a training, and when you have made it good, then leave it.",
            "Sometimes Hamza was thirsty and would not ask for water, for fear of meeting someone who had recited to him. Ibn Fudayl said: I do not think God lifts affliction from the people of Kufa except through Hamza.",
          ],
        },
        {
          title: "Devout to God, Heavy in Piety",
          paragraphs: [
            "Hamza was an imam who stood firm by the Book of God, devout to God, heavy in piety, of high repute, learned in hadith and the laws of inheritance, and one of the imams who acted on their knowledge. Yahya ibn Ma'in said: Hamza is reliable.",
            "al-A'mash saw Hamza approaching and recited the words of God Most High: \"And give good tidings (O Muhammad) to the humble\" (22:34, Pickthall).",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Hamza died, may God have mercy on him, in the year 156, which is the correct date, and it is also said 158, at the age of seventy-eight.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah10 ---
  "abu-ishaq-fazari": {
    title: "Abu Ishaq al-Fazari: The Striving Imam",
    plainLesson: { text: "Abu Ishaq Ibrahim ibn Muhammad al-Fazari, the imam, memorizer and mujahid, who wrote a book on the campaigns without precedent, disciplined the people of the frontier and taught them the sunna. al-Awzai, Ibn Uyayna and al-Fudayl testified to his leadership." },
    lesson: { text: "The life of Abu Ishaq al-Fazari: his knowledge, his frontier service, his firmness in religion and the praise of the imams for him.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Ishaq Ibrahim ibn Muhammad ibn al-Harith ibn Asma' ibn Kharija al-Fazari al-Shami, the great imam, memorizer and mujahid. His grandfather Kharija had companionship with the Prophet, and he is of Fazara of Ghatafan; this Kharija was the brother of Uyayna ibn Hisn.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He narrated from Abu Ishaq al-Sabi'i, Kulayb ibn Wa'il, Ata ibn al-Sa'ib, Abd al-Malik ibn Umayr, Suhayl ibn Abi Salih, Hisham ibn Urwa, Humayd al-Tawil, al-A'mash, Khalid al-Hadhdha', Ubayd Allah ibn Umar, Yahya ibn Sa'id al-Ansari, al-Thawri, Malik and many.",
            "Al-Awzai and al-Thawri narrated from him, though they were among his shaykhs, as well as Ibn al-Mubarak, Baqiyya, Abu Usama, his cousin Marwan ibn Mu'awiya al-Fazari, Abu Tawba al-Halabi and a great many.",
            "Abu Hatim said: \"Trustworthy, reliable, an imam.\" Al-Nasa'i said: \"Trustworthy, reliable, one of the imams.\" Abu Hatim also said: \"The scholars agreed that Abu Ishaq al-Fazari is an imam to be followed, without dispute.\"",
            "Al-Shafi'i said: \"No one has written on the campaigns like the book of Abu Ishaq.\"",
          ],
        },
        {
          title: "The guard on the frontier",
          paragraphs: [
            "Al-Ijli said: \"He was trustworthy, a man of the sunna, righteous, and it was he who disciplined the people of the frontier and taught them the sunna. He would command and forbid, and when an innovator entered the frontier he drove him out. He had many hadiths and had jurisprudence.\"",
            "He commanded a ruler and forbade him and the ruler flogged him two hundred lashes, and al-Awzai was angry on his behalf and spoke about it. Ata ibn Muslim said: \"I said to Abu Ishaq al-Fazari: 'Will you not curse the one who flogged you?' He said: 'When I love him.'\" When Abu Ishaq died, Ata said: \"Nothing has entered the community like what entered it by the death of Abu Ishaq.\"",
            "Abu Salih al-Farra' said: \"I met al-Fudayl ibn Iyad and he offered me condolences for Abu Ishaq and said: 'I sometimes long for al-Massisa, and what I have of the merit of the frontier is only that I see Abu Ishaq, may Allah have mercy on him.'\"",
            "Abu Hatim said: \"Trustworthy, reliable, of great service in Islam.\"",
          ],
        },
        {
          title: "The praise of the imams for him",
          paragraphs: [
            "Ata al-Khaffaf said: \"I was with al-Awzai and he wanted to write to Abu Ishaq al-Fazari and said to his scribe: 'Begin with him, for by Allah he is better than I.'\"",
            "Ibn Uyayna said: \"By Allah, I have not seen anyone I would put ahead of Abu Ishaq al-Fazari.\" A man came to Ibn Uyayna and said: \"Abu Ishaq narrated to me from you such and such.\" He said: \"When you hear Abu Ishaq narrate from me, it does not harm you not to hear it from me.\"",
            "Ali ibn Bakkar the ascetic said: \"I saw Ibn Awn and those after him, and I saw none among them with more jurisprudence than Abu Ishaq al-Fazari.\"",
            "Ibn Mahdi said: \"When you see a Syrian who loves al-Awzai and Abu Ishaq, be at ease with him.\" He said: \"Al-Awzai and al-Fazari were two imams of the sunna.\"",
            "Abu Dawud al-Tayalisi said: \"Abu Ishaq al-Fazari died and there was no one on the face of the earth better than he.\"",
            "Abu Usama was asked: \"Which is better, Fudayl ibn Iyad or Abu Ishaq al-Fazari?\" He said: \"Fudayl was a man for himself, and Abu Ishaq was a man for the public.\"",
          ],
        },
        {
          title: "Some of his stands",
          paragraphs: [
            "Abu Mushir said: \"Abu Ishaq al-Fazari came to Damascus and the people gathered to hear from him, and he said to me: 'Go out to the people and tell them: whoever holds to the doctrine of qadar, let him not attend our gathering, and whoever holds the view of so-and-so, let him not attend our gathering.' So I went out and told them.\"",
            "It is reported that Harun al-Rashid seized a heretic to kill him, and the man said: \"Where are you from the thousand hadiths I forged?\" Al-Rashid said to him: \"And where are you, enemy of Allah, from Abu Ishaq al-Fazari and Ibn al-Mubarak, who would go through them and take them out letter by letter?\"",
            "It is reported from al-Awzai about a man who is asked: \"Are you truly a believer?\" He said: \"To ask about that is an innovation, to testify to it is over-probing; we were not charged with it in our religion and our Prophet did not legislate it, and speech on it is dispute and quarrel over it is an innovation.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "There is disagreement about his death. Abu Dawud said that he died in 185 AH, al-Bukhari said 186 AH, and Ibn Sa'd said 188 AH, and al-Dhahabi judged that a mistake. Al-Dhahabi estimated that he was in his eighties or a little past them.",
            "Al-Dhahabi said: \"The last to narrate from him was Ali ibn Bakkar al-Massisi the younger, who lived until about 260 AH.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "yazid-bin-harun": {
    title: "Yazid ibn Harun: The Memorizer Who Stood in Prayer",
    plainLesson: { text: "Yazid ibn Harun al-Sulami al-Wasiti, Shaykh of Islam and exact memorizer, who narrated from memory, prayed long by night and day, and enjoined good and forbade evil." },
    lesson: { text: "The life of Yazid ibn Harun: his memory, his prayer, the praise of the imams for him and his courtesy toward Imam Ahmad.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Yazid ibn Harun ibn Zadhi, the model imam and Shaykh of Islam, Abu Khalid al-Sulami, their client, al-Wasiti, the memorizer. He was born in 118 AH, and it is said his origin was from Bukhara. He was a leader in knowledge and action, trustworthy, an authority and of great standing.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He heard from Asim al-Ahwal, Yahya ibn Sa'id al-Ansari, Sulayman al-Taymi, Sa'id al-Jurayri, Humayd al-Tawil, Dawud ibn Abi Hind, Abd Allah ibn Awn, Shu'ba ibn al-Hajjaj, Sa'id ibn Abi Aruba, Muhammad ibn Ishaq, Sharik ibn Abd Allah, Isma'il ibn Ayyash and a great many.",
            "Baqiyya ibn al-Walid narrated from him despite his seniority, as did Ali ibn al-Madini, Ahmad ibn Hanbal, Abu Bakr ibn Abi Shayba, Zuhayr ibn Harb, Abbas al-Duri, Ya'qub al-Dawraqi and others, and al-Mizzi named a hundred and fourteen narrators from him.",
            "Ibn Sa'd said: \"He was trustworthy with many hadiths.\" Abu Hatim al-Razi said: \"Trustworthy, an imam, one like him is not asked about.\" Ahmad ibn Hanbal said: \"Yazid was a memorizer, exact in hadith.\"",
          ],
        },
        {
          title: "Memory and exactness",
          paragraphs: [
            "Ali ibn al-Madini said: \"I have not seen a better memorizer than Yazid ibn Harun.\" Abu Bakr ibn Abi Shayba said: \"I have not seen anyone more exact in memory.\" Abu Zur'a said: \"Exactness is greater than memorizing by rote.\"",
            "Ziyad ibn Ayyub said: \"I never saw a book of Yazid's, and he narrated only from memory.\"",
            "Ali ibn Shu'ayb said: \"I heard Yazid say: 'I memorize twenty-four thousand hadiths with chains, and there is no boasting in it, and I memorize for the Syrians twenty thousand hadiths I am not asked about.'\" Al-Dhahabi commented that he took much from the hadith scholars of Syria, Ibn Ayyash and Baqiyya.",
            "Yahya ibn Yahya said: \"In Iraq there were four memorizers: two old men, Yazid ibn Zurayi and Hushaym, and two middle-aged men, Waki' and Yazid ibn Harun, and Yazid was the better memorizer of the two.\"",
            "Mu'ammal ibn Yahab said: \"I heard Yazid say: 'I never concealed a defect in a hadith except one hadith from Awf al-A'rabi, and it was not blessed for me.'\"",
            "Ahmad was asked: \"Did Yazid have jurisprudence?\" He said: \"Yes, how sharp he was, how understanding and how perceptive.\"",
          ],
        },
        {
          title: "His prayer and worship",
          paragraphs: [
            "Ahmad ibn Sinan al-Qattan said: \"We never saw a scholar with a better prayer than Yazid ibn Harun. He never tired of prayer by night and day, standing as though he were a pillar.\"",
            "Asim ibn Ali said: \"When Yazid prayed the night prayer he would remain standing until he prayed the dawn prayer with that same ablution, for over forty years.\"",
            "Al-Ijli said: \"Trustworthy, firm, devout, with a very fine prayer. He prayed the forenoon prayer sixteen rak'as, and he had gone blind.\"",
            "A man said to Yazid: \"How much is your portion?\" He said: \"And do I sleep any of the night? Then may Allah not let my eyes sleep.\"",
            "Ya'qub ibn Shayba said: \"Yazid was counted among those who enjoin good and forbid evil.\"",
          ],
        },
        {
          title: "His gathering and his joking",
          paragraphs: [
            "Yahya ibn Abi Talib said: \"I heard from Yazid in Baghdad, and it was said there were seventy thousand in his gathering.\" Al-Dhahabi commented that the hadith scholars of Baghdad and its people celebrated his coming and crowded to him for his greatness and the height of his chain.",
            "He was a man of humor, but he showed courtesy in the presence of Imam Ahmad. Khalaf ibn Salim said: \"We were in the gathering of Yazid and he joked with his repeater, and Ahmad ibn Hanbal cleared his throat, and Yazid said: 'Who cleared his throat?' It was said: 'Ahmad ibn Hanbal.' He struck his forehead and said: 'Why did you not tell me Ahmad is here so that I would not joke.'\"",
            "He said: \"O Allah, do not make us among the tiresome.\" When someone who had missed the gathering came to him he would say: \"Boy, hand him the handkerchief.\"",
            "Ahmad fell ill once and Yazid visited him and sent him five hundred dirhams, and Ahmad returned them and excused himself.",
          ],
        },
        {
          title: "What was said of him, and his death",
          paragraphs: [
            "Ahmad said: \"Yazid's hearing from Ibn Abi Aruba is weak, he made mistakes in some hadiths.\" Al-Dhahabi commented that the weakness in them is from the side of Sa'id ibn Abi Aruba, because Yazid heard from him after his change.",
            "Ibn Abi Khaythama reported from his father: \"Yazid was criticized when his sight went, that he might be asked about a hadith he did not know and would order a slave girl of his to remind him of it from his book.\" Al-Dhahabi said: \"There is no harm in this act given the trustworthiness of the one who prompts him, and Yazid is an authority.\"",
            "Ya'qub ibn Shayba said: \"Yazid died in Wasit in the month of Rabi' al-Akhir, 206 AH.\" Ibn Sa'd mentioned that he died in the caliphate of al-Ma'mun at the age of eighty-nine or eighty-eight.",
            "His hadith is in the Six Books and is very plentiful in the Musnad of Ahmad.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah11 ---
  "abdullah-bin-wahb": {
    title: "Abd Allah ibn Wahb: The Register of Knowledge",
    plainLesson: { text: "Abd Allah ibn Wahb al-Fihri al-Misri, Shaykh of Islam and register of knowledge, who gathered the knowledge of Malik, al-Layth and others, refused the judgeship, and divided his time between frontier guard, teaching people and Hajj." },
    lesson: { text: "The life of Abd Allah ibn Wahb: his seeking of knowledge, his books, the praise of the imams for him, and his scrupulousness and flight from the judgeship.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Wahb ibn Muslim, the imam and Shaykh of Islam, Abu Muhammad al-Fihri, their client, al-Misri, the memorizer. He was born in 125 AH, sought knowledge at seventeen, met some of the younger Followers, and was one of the vessels of knowledge and treasures of action.",
      chapters: [
        {
          title: "How he began seeking knowledge",
          paragraphs: [
            "Ibn Abd al-Barr reported from Ibn Wahb that he said: \"My beginning was in worship before seeking knowledge, and Satan became obsessed with me about the mention of Isa ibn Maryam, peace be upon him, and how Allah the Most High created him and the like, so I complained of that to an old man, and he said to me: 'Seek knowledge.' So that was the reason I sought knowledge.\"",
            "He said: \"I heard from three hundred and seventy shaykhs, and I have not seen a better memorizer than Amr ibn al-Harith, because he used to memorize three hadiths every day.\"",
            "He said: \"I invited Yunus ibn Yazid to my wedding feast.\"",
          ],
        },
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He narrated from Ibn Jurayj, Yunus ibn Yazid, Haywa ibn Shurayh, Amr ibn al-Harith, Malik, al-Layth, Ibn Lahi'a and a great many.",
            "Al-Layth ibn Sa'd, his shaykh, narrated from him, as did Abd al-Rahman ibn Mahdi, Asbagh ibn al-Faraj, Sa'id ibn Abi Maryam, Harmala ibn Yahya, Ahmad ibn Salih, Sahnun the scholar of the Maghrib, Yunus ibn Abd al-A'la, al-Rabi' ibn Sulayman al-Muradi and others.",
            "Ibn al-Qasim said: \"If Ibn Uyayna died I would drive camels to Ibn Wahb; no one compiled knowledge as he did.\"",
            "Malik said, when Ibn Wahb and Ibn al-Qasim were mentioned to him: \"Ibn Wahb is a scholar and Ibn al-Qasim is a jurist.\" It reached them that Malik used to write to him: \"To Abd Allah ibn Wahb, mufti of the people of Egypt,\" and he did not do this with anyone else.",
          ],
        },
        {
          title: "His books and standing in hadith",
          paragraphs: [
            "Al-Dhahabi said: \"He has the Book of al-Jami', the Book of al-Bay'a, the Book of Manasik, the Book of Maghazi, the Book of al-Ridda, the Book of Explanation of the Rare Words of al-Muwatta', and others, and his Muwatta' is large.\"",
            "Ahmad ibn Salih the memorizer said: \"Ibn Wahb narrated a hundred thousand hadiths, I have not seen anyone with more hadith than he, and seventy thousand hadiths from him reached us.\"",
            "Abu Zur'a said: \"I looked at about thirty thousand hadiths of Ibn Wahb and I do not know that I saw a hadith of his without a basis, and he is trustworthy.\"",
            "Ahmad ibn Hanbal said: \"How sound his hadith is and how reliable, he distinguishes hearing from presentation.\" It was said to him: \"Did he not take poorly?\" He said: \"Yes, but what he narrated or related I found sound.\"",
            "Ibn Adi said: \"He is among the trustworthy, I know of no rejected hadith from him when a trustworthy person narrates from him.\" Al-Nasa'i said: \"Trustworthy, I do not know that he narrated a rejected hadith from the trustworthy.\" Ibn Ma'in said: \"Trustworthy.\" Abu Hatim al-Razi said: \"Truthful, sound in hadith.\"",
            "Ibn Hibban said: \"He is the one who took care to gather what the people of the Hijaz and the people of Egypt narrated and preserved their hadith for them, and he compiled and wrote, and he was one of the worshippers.\"",
            "Al-Dhahabi pointed out that some imams held against him leniency in the ways of receiving hadith, and that he included many broken-chain and problematic reports in his works, then said that one who narrates a hundred thousand hadiths and has so few rejected ones in the breadth of what he narrated, to him is the final word in exactness.",
          ],
        },
        {
          title: "Worship and scrupulousness",
          paragraphs: [
            "Sahnun said: \"Ibn Wahb divided his time into thirds: a third on the frontier, a third teaching people in Egypt, and a third on Hajj.\" He mentioned that he performed thirty-six Hajjs.",
            "Harmala said: \"I heard Ibn Wahb say: 'I vowed that whenever I backbite a person I would fast a day, and it wore me out, so I would backbite and fast. Then I intended that whenever I backbite someone I would give a dirham in charity, and out of love of dirhams I gave up backbiting.'\" Al-Dhahabi commented: \"This, by Allah, is how the scholars were, and this is the fruit of beneficial knowledge.\"",
            "Khalid ibn Khidash said: \"The Book of the Terrors of the Day of Resurrection, which he authored, was read to Abd Allah ibn Wahb, and he fell down unconscious and did not speak a word until he died some days later, may Allah have mercy on him.\"",
            "Ahmad ibn Sa'id al-Hamdhani said: \"Ibn Wahb entered the bathhouse and heard a reciter reciting: 'And when they wrangle in the Fire,' and he fainted.\"",
            "He had wealth and means, and used to support Sufyan ibn Uyayna and be kind to him, and when news of his death came while they were in Sufyan's gathering he said: \"Surely we belong to Allah and to Him we return. The Muslims in general were afflicted by it and I in particular.\"",
          ],
        },
        {
          title: "Fleeing the judgeship",
          paragraphs: [
            "Yunus ibn Abd al-A'la said: \"They wanted Ibn Wahb as judge and he went into hiding.\" Yunus al-Sadafi said: \"The judgeship was offered to Ibn Wahb and he feigned madness and stayed in his house.\"",
            "Hajjaj ibn Rishdin reported that he heard Ibn Wahb complaining and shouting, and he looked down on him from his upper room and said: \"What is wrong, Abu Muhammad?\" He said: \"Abu al-Hasan, while I hope to be gathered among the scholars, I am being gathered among the judges!\" He hid that day and they sought him.",
            "Abu Zayd ibn Abi al-Ghamr said: \"We used to call Ibn Wahb the register of knowledge.\"",
            "Yunus ibn Abd al-A'la said: \"He died in Sha'ban, 197 AH.\" Al-Dhahabi said: \"He lived seventy-two years, and he is an absolute authority, and his hadith is plentiful in the Sahihs and the registers of Islam.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "humaydi-makki": {
    title: "al-Humaydi: Shaykh of the Sacred Precinct and Author of the Musnad",
    plainLesson: { text: "Abu Bakr Abd Allah ibn al-Zubayr al-Humaydi, shaykh of the Sacred Precinct, head of the companions of Ibn Uyayna and author of the Musnad. He kept to Sufyan ibn Uyayna about nineteen years, and al-Bukhari opened his Sahih with a hadith through his narration." },
    lesson: { text: "The life of al-Humaydi: his keeping to Ibn Uyayna, his memory, the praise of the imams and his standing with al-Bukhari.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn al-Zubayr ibn Isa al-Qurashi al-Asadi al-Humaydi al-Makki, the imam, memorizer and jurist, shaykh of the Sacred Precinct, Abu Bakr, author of the Musnad. He is from Banu Asad ibn Abd al-Uzza ibn Qusayy.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He narrated from Ibrahim ibn Sa'd, Fudayl ibn Iyad and Sufyan ibn Uyayna, from whom he narrated much and excellently, and from Abd al-Aziz ibn Abi Hazim, al-Walid ibn Muslim, Waki' and al-Shafi'i.",
            "Al-Dhahabi said: \"He is not one who narrated a great deal, but he has greatness in Islam.\"",
            "Al-Bukhari, al-Dhuhli, Ya'qub al-Fasawi, Abu Zur'a al-Razi, Abu Hatim, Ya'qub ibn Shayba, Abu Bakr Muhammad ibn Idris al-Makki his copyist and a multitude besides narrated from him.",
            "Ibn Sa'd said: \"His narration is trustworthy with many hadiths,\" and he died in Mecca in 219 AH, and al-Bukhari dated it likewise, and it is said 220 AH.",
          ],
        },
        {
          title: "Keeping to Ibn Uyayna",
          paragraphs: [
            "Al-Humaydi said: \"I sat with Sufyan ibn Uyayna nineteen years or so.\"",
            "Abu Hatim said: \"The most reliable of people on Ibn Uyayna is al-Humaydi, and he is head of the companions of Ibn Uyayna, and he is a trustworthy imam.\"",
            "Muhammad ibn Abd al-Rahim al-Harawi said: \"I came to Mecca in 198 AH, and Sufyan ibn Uyayna had died at the beginning of it, seven months before we came, and I asked about the most distinguished companions of Ibn Uyayna, and al-Humaydi was mentioned to me, so I wrote the hadith of Ibn Uyayna from him.\"",
            "Al-Shafi'i said: \"I have not seen a phlegmatic man with a better memory than al-Humaydi. He memorized ten thousand hadiths of Sufyan ibn Uyayna.\"",
          ],
        },
        {
          title: "The story of memory in Egypt",
          paragraphs: [
            "Ya'qub al-Fasawi reported from al-Humaydi: \"I was in Egypt, and Sa'id ibn Mansur had a circle in the mosque of Egypt where the people of Khurasan and Iraq gathered to him, and I sat with them, and they mentioned a shaykh of Sufyan and said: 'How much is his hadith?' I said: 'Such and such.' Sa'id ibn Mansur glorified Allah and denied that, and Ibn Daysam denied it, and his denial was harsher on me.\"",
            "I turned to Sa'id and said: \"How much do you memorize from Sufyan from him?\" He mentioned about half of what I said. I asked Ibn Daysam and he mentioned more than Sa'id, about thirty percent of what I said. I said to them: \"Count what you wrote.\" And Sa'id was bringing hadiths that Ibn Daysam lacked, and Ibn Daysam was bringing many hadiths that Sa'id lacked, and a few hadiths had escaped them both, so I mentioned what had escaped them, and I saw shame and embarrassment in their faces.",
          ],
        },
        {
          title: "The praise of the imams for him",
          paragraphs: [
            "Ahmad ibn Hanbal said: \"Al-Humaydi is an imam for us.\" Ishaq ibn Rahawayh said: \"The imams in our time are al-Shafi'i, al-Humaydi and Abu Ubayd.\"",
            "Al-Bukhari said: \"Al-Humaydi is an imam in hadith.\"",
            "Ya'qub al-Fasawi said: \"I have not met anyone more sincere in advice to Islam and its people than he.\"",
            "Ali ibn Khalaf reported from al-Humaydi his saying: \"As long as I am in the Hijaz and Ahmad ibn Hanbal in Iraq and Ishaq in Khurasan, no one will overcome us.\"",
            "Al-Humaydi said: \"By Allah, to campaign against these people who reject the hadith of the Messenger of Allah, peace and blessings be upon him, is dearer to me than to campaign against an equal number of Turks.\"",
          ],
        },
        {
          title: "After the death of al-Shafi'i",
          paragraphs: [
            "Al-Dhahabi said: \"When al-Shafi'i died, al-Humaydi wanted to take his place at the head, and he and Ibn Abd al-Hakam competed for it, and Ibn Abd al-Hakam prevailed over him for the imam's gathering.\"",
            "Then al-Humaydi returned to Mecca and stayed there spreading knowledge, may Allah have mercy on him.",
            "Al-Dhahabi said that al-Bukhari opened his Sahih with the hadith \"Deeds are by intentions\" through the way of al-Humaydi, making it like a sermon for it, and turned from narrating it from Malik to this chain because of al-Humaydi's greatness and precedence, and because its chain is very rare in its like, with no ambiguous \"from\" at all, but each of them states that he heard it.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah12 ---
  "ismail-bin-ayyash": {
    title: "Isma'il ibn Ayyash: Hadith Scholar of Syria",
    plainLesson: { text: "Isma'il ibn Ayyash al-Himsi, hadith scholar of Syria and remnant of the eminent, one of the oceans of knowledge. He spent his father's inheritance on seeking knowledge, and the imams accepted his hadith from the Syrians and criticized his narration from others." },
    lesson: { text: "The life of Isma'il ibn Ayyash: his knowledge, worship and generosity, and the statements of the imams on his hadith between acceptance and criticism.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Isma'il ibn Ayyash ibn Sulaym, the memorizer and imam, hadith scholar of Syria and remnant of the eminent, Abu Utba al-Himsi al-Ansi, their client. Al-Dhahabi described him as one of the oceans of knowledge, truthful in speech, firm in religion, a man of the sunna, of following, greatness and dignity. He was born, on the soundest view, in 106 AH.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He heard from Shurahbil ibn Muslim al-Khawlani, Muhammad ibn Ziyad al-Alhani, Damdam ibn Zur'a, Thawr ibn Yazid, Hariz ibn Uthman, Buhayr ibn Sa'd, al-Zubaydi and many of the Syrians, then also narrated from Zayd ibn Aslam, Suhayl ibn Abi Salih, Hisham ibn Urwa, Ibn Jurayj, Yahya ibn Sa'id and many of the Hijazis and Iraqis.",
            "Ibn Ishaq, Sufyan al-Thawri and al-A'mash, who were among his shaykhs, narrated from him, as did al-Layth ibn Sa'd, Baqiyya ibn al-Walid, Ibn al-Mubarak, al-Walid ibn Muslim, Yazid ibn Harun, Abu Mushir, Abu Ubayd, Yahya ibn Ma'in and nations besides.",
            "He came to Baghdad to al-Mansur, who made him over the treasury of clothing, and he narrated much in Baghdad. Abu Dawud mentioned that he came to Iraq twice, and Yazid ibn Harun heard from him on the first visit.",
          ],
        },
        {
          title: "Worship and spending on knowledge",
          paragraphs: [
            "Abu al-Yaman said: \"Isma'il's house was next to mine, and he would spend the night awake, and sometimes he would recite then stop and return and recite from the place where he had stopped. I asked him about that and he said: 'My son, I pray and recite, and I remember the hadith in one of the chapters I have been compiling, so I break off the prayer and write it there, then return to my prayer and begin from the place where I stopped.'\"",
            "Yahya al-Wuhazi said: \"I have not seen a man of greater spirit than Isma'il ibn Ayyash. When we came to him at his farm he would be content for us with nothing less than a lamb and sweets.\"",
            "He heard him say: \"I inherited from my father four thousand dinars and spent them on seeking knowledge.\"",
            "Isma'il said: \"Ibn Abi Husayn al-Makki used to keep me close, and the hadith people said to him: 'We see you advance this Syrian boy and prefer him over us.' He said: 'I have hopes for him.'\"",
          ],
        },
        {
          title: "His memory and knowledge of Syrian hadith",
          paragraphs: [
            "Dawud ibn Amr said to Imam Ahmad: \"I never saw a book with Isma'il, he narrated from memory.\" Ahmad asked him: \"How much did he memorize?\" He said: \"A great deal, ten thousand and ten thousand and ten thousand.\" Ahmad said: \"This was like Waki'.\"",
            "Ali ibn al-Madini said: \"Two men are the masters of the hadith of their land: Isma'il ibn Ayyash and Ibn Lahi'a.\" Ahmad said: \"No one narrates more of the hadith of the Syrians than Isma'il ibn Ayyash and al-Walid ibn Muslim.\"",
            "Abu al-Yaman said: \"Our companions had a desire for knowledge and an intense pursuit of it in Syria, Medina and Mecca, striving in the search and tiring their bodies and going away, and when they returned they found everything they had written with Isma'il.\"",
            "Ya'qub al-Fasawi said: \"A group spoke against Isma'il, but Isma'il is trustworthy and upright, the most knowledgeable of people in the hadith of the Syrians, whom none can deny, and most of what they criticized in him is that he reports unusual things from the trustworthy of the people of Medina and Mecca.\"",
            "Yazid ibn Harun said: \"I have not seen a better memorizer than Isma'il ibn Ayyash.\" Abu Zur'a al-Dimashqi said: \"There was none in Syria after al-Awzai and Sa'id ibn Abd al-Aziz with a better memory than he.\"",
            "Amr ibn Muhajir said to his brother Muhammad: \"No one asked me a question finer than the question of this blue-eyed man,\" meaning Isma'il, \"and he is a jurist.\"",
          ],
        },
        {
          title: "The statements of the critics on his hadith",
          paragraphs: [
            "Ibn Ma'in said: \"Trustworthy in what he narrated from the Syrians, but as for his narration from the people of the Hijaz, his book was lost and he confused his memory of them.\" He said: \"When he narrates from the Syrians his hadith is sound, and when he narrates from the Hijazis and Iraqis he confuses.\"",
            "Ahmad said: \"His narration from the Syrians is good, and he is in a better state with them than in what he narrated from the Medinans and others.\" He said: \"He is better than Baqiyya, for Baqiyya has rejected reports.\"",
            "Al-Bukhari said: \"When he narrates from the people of his land it is sound, and when he narrates from others there is something to look at.\" Duhaym said: \"Superb with the Syrians, and he confused with the Medinans.\"",
            "Ibn Adi said: \"In sum, he is one whose hadith is written down and used as proof from the hadith of the Syrians in particular.\"",
            "Al-Nasa'i said: \"Weak in hadith.\" Ibn Hibban said: \"He made many mistakes in his hadith so he left the level of being used as proof.\" Abu Hatim al-Razi said: \"He is soft, his hadith is written down.\"",
            "Al-Dhahabi concluded that his hadith from the Hijazis and Iraqis is not used as proof, and that his hadith from the Syrians is acceptable, of the level of good, and is used as proof if nothing stronger opposes it.",
            "Ahmad said about a hadith Isma'il narrated from Musa ibn Uqba from Nafi' from Ibn Umar on the menstruating woman, the person in major impurity and the Quran: \"This is false,\" meaning that Isma'il made an error in it.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "They differed on his birth: it is said 102 AH, it is said 105, it is said 106, and this is the soundest according to al-Dhahabi. Amr ibn Uthman al-Himsi reported that Ibn Uyayna said to him: \"The birth of Isma'il ibn Ayyash was before me, in 106 AH, and mine was in 108 AH.\"",
            "As for his death, Yazid ibn Abd Rabbih, Haywa ibn Shurayh, Ahmad and others said it was in 181 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah13 ---
  "ibn-jurayj": {
    title: "Ibn Jurayj: Shaykh of the Sacred Precinct",
    plainLesson: { text: "Abd al-Malik ibn Jurayj al-Makki, shaykh of the Sacred Precinct and the first to compile knowledge in Mecca. He kept to Ata ibn Abi Rabah seventeen years, was truthful in speech and given to much worship, and the critics said things about his ways of receiving hadith and the wording of his narrations." },
    lesson: { text: "The life of Ibn Jurayj: his seeking of knowledge, his keeping to Ata, the praise of the imams for him and what was said of his narration.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Malik ibn Abd al-Aziz ibn Jurayj, the imam, great scholar and memorizer, shaykh of the Sacred Precinct, Abu Khalid and Abu al-Walid al-Qurashi al-Umawi al-Makki, author of compilations and the first to compile knowledge in Mecca. He was a client of Umayya ibn Khalid, and his grandfather Jurayj was a Roman slave.",
      chapters: [
        {
          title: "How he sought knowledge",
          paragraphs: [
            "Ibn Jurayj said: \"I came to Ata wanting this field, and with him was Abd Allah ibn Ubayd ibn Umayr, and Ibn Umayr said to me: 'Have you recited the Quran?' I said: 'No.' He said: 'Then go and recite it, then seek knowledge.' I went and was away a time until I had recited the Quran, then I came to Ata and Abd Allah was with him, and he said: 'Have you learned the obligations?' I said: 'No.' He said: 'Then learn the obligations, then seek knowledge.' I sought the obligations, then came, and he said: 'Now seek knowledge.'\"",
            "So he kept to Ata seventeen years, and in the narration of Abd al-Razzaq eighteen years, and he used to spend the night in the mosque for twenty years. He said: \"I sat with Amr ibn Dinar after I had finished with Ata for nine years.\"",
            "He said: \"I used to follow Arabic poetry and genealogies, and it was said to me: 'If only you would keep to Ata.' So I kept to him.\"",
            "Al-Walid ibn Muslim said: \"I asked al-Awzai, Sa'id ibn Abd al-Aziz and Ibn Jurayj: 'For whom did you seek knowledge?' All of them said: 'For myself,' except Ibn Jurayj, who said: 'I sought it for the people.'\"",
            "Ibn Uyayna said: \"I heard Ibn Jurayj say: 'No one compiled knowledge as I compiled it.'\"",
          ],
        },
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He narrated from Ata ibn Abi Rabah, abundantly and excellently, and from Ibn Abi Mulayka, Nafi' the client of Ibn Umar, Amr ibn Dinar, Amr ibn Shu'ayb, Ibn al-Munkadir, Zayd ibn Aslam, al-Zuhri, Safwan ibn Sulaym and many.",
            "Al-Awzai, al-Layth, the two Sufyans, the two Hammads, Ibn Ulayya, Ibn Wahb, Yahya al-Qattan, Waki', al-Walid ibn Muslim, Abu Asim, Abd al-Razzaq ibn Hammam, Ghundar and nations besides narrated from him.",
            "Abd Allah ibn Ahmad said: \"I said to my father: 'Who was the first to compile books?' He said: 'Ibn Jurayj and Ibn Abi Aruba.'\"",
            "Ata, when asked: \"Whom shall we ask after you?\" said: \"This young man, if he lives,\" meaning Ibn Jurayj. Ata said: \"The master of the youth of the people of the Hijaz is Ibn Jurayj, the master of the youth of the people of Syria is Sulayman ibn Musa, and the master of the youth of the people of Iraq is Hajjaj ibn Arta'a.\"",
          ],
        },
        {
          title: "The praise of the imams",
          paragraphs: [
            "Ibn al-Madini said: \"There was no one on earth more knowledgeable about Ata than Ibn Jurayj.\" Ahmad ibn Hanbal said: \"Amr ibn Dinar and Ibn Jurayj are the most reliable of people on Ata.\"",
            "Ibn al-Madini asked Yahya al-Qattan: \"Who are the most reliable companions of Nafi'?\" He said: \"Ayyub, Ubayd Allah, Malik and Ibn Jurayj.\" Al-Qattan said: \"Ibn Jurayj was, to me, not below Malik on Nafi'.\"",
            "Al-Qattan said: \"We used to call the books of Ibn Jurayj the books of trust, and if Ibn Jurayj did not narrate to you from his book you would not benefit from it.\"",
            "Makhlad ibn al-Husayn said: \"I have not seen a creature of Allah more truthful in speech than Ibn Jurayj.\" Ibn Ma'in said: \"Trustworthy in everything narrated from him from the book.\"",
            "Abd al-Razzaq said: \"I have not seen anyone with a better prayer than Ibn Jurayj.\" The people of Mecca said: \"Ibn Jurayj took the prayer from Ata, Ata took it from Ibn al-Zubayr, Ibn al-Zubayr took it from Abu Bakr, and Abu Bakr took it from the Prophet, peace and blessings be upon him.\"",
            "Al-Dhahabi said: \"He was a man of worship and night prayer, and he never stopped seeking knowledge until he grew old. The shaykh of the Sacred Precinct after the Companions was Ata and Mujahid, and after them Qays ibn Sa'd and Ibn Jurayj, then Ibn Jurayj alone had the leadership.\"",
          ],
        },
        {
          title: "What was said about his narration",
          paragraphs: [
            "Ahmad ibn Hanbal said: \"When Ibn Jurayj says 'so-and-so said' and 'so-and-so said' and 'I was informed,' he brings rejected reports, and when he says 'he informed me' and 'I heard,' that is enough for you.\" He said: \"When Ibn Jurayj says 'he said,' beware of him, and when he says 'I heard' or 'I asked,' he brings something about which there is no doubt in the soul.\"",
            "Yahya al-Qattan said: \"Ibn Jurayj was truthful. When he says 'he narrated to me' it is hearing, when he says 'he told me' or 'he informed me' it is reading, and when he says 'he said' it is like the wind.\"",
            "Abd al-Razzaq reported that al-Mansur came to Mecca and said: \"Present to me the hadith of Ibn Jurayj.\" They presented it and he said: \"How fine it is but for this filler,\" meaning his saying \"it reached me\" and \"it was narrated.\"",
            "Malik said: \"Ibn Jurayj was a night firewood-gatherer.\" Yazid ibn Zurayi said: \"He was a man of flotsam.\" Ibn Ma'in said: \"Nothing on al-Zuhri.\"",
            "Al-Dhahabi said: \"The man himself is trustworthy and a memorizer, but he conceals with the words 'from' and 'he said.' He used to narrate by license and by handing over and was broad in that, and from here entered what entered into his narrations from al-Zuhri, because misreading enters such things, especially in that age, when there had not yet arisen in writing vowel marks or dots.\"",
            "When he came to Basra and narrated from al-Hasan al-Basri a hadith the people rejected, he said: \"What do you reject in it? I kept to Ata twenty years, and sometimes a man narrated to me something from him that I had not heard from him.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Yahya al-Qattan, Makki ibn Ibrahim, Abu Nu'aym and several said that he died in 150 AH, and it is said 149 AH, and al-Dhahabi judged that second statement an error.",
            "Whoever claimed that he passed a hundred is mistaken; rather he did not pass eighty, and he was a young man in the days of his keeping to Ata.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdurrazzaq-sanani": {
    title: "Abd al-Razzaq al-San'ani: Scholar of Yemen",
    plainLesson: { text: "Abd al-Razzaq ibn Hammam al-Himyari al-San'ani, the great memorizer and scholar of Yemen. He kept to Ma'mar eight years and the great imams narrated from him, and Ibn Ma'in said a word about him that shows his esteem." },
    lesson: { text: "The life of Abd al-Razzaq al-San'ani: his travels, his keeping to Ma'mar, the praise of the imams and what was said of his hadith after he lost his sight.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Razzaq ibn Hammam ibn Nafi', the great memorizer and scholar of Yemen, Abu Bakr al-Himyari, their client, al-San'ani. He traveled to the Hijaz, Syria and Iraq, and journeyed for trade. He was born in 126 AH as Imam Ahmad reported from him.",
      chapters: [
        {
          title: "His shaykhs and students",
          paragraphs: [
            "He narrated from Hisham ibn Hassan, Ubayd Allah ibn Umar and his brother Abd Allah, Ibn Jurayj and Ma'mar, from whom he narrated much, and from al-Awzai, Sufyan al-Thawri, Malik ibn Anas, his father Hammam and many besides.",
            "His shaykh Sufyan ibn Uyayna narrated from him, as did Mu'tamir ibn Sulayman, Abu Usama, Ahmad ibn Hanbal, Ishaq ibn Rahawayh, Yahya ibn Ma'in, Ali ibn al-Madini, Muhammad ibn Yahya, Abd ibn Humayd, Ahmad ibn Salih al-Misri and many.",
            "He said: \"I kept to Ma'mar eight years.\"",
          ],
        },
        {
          title: "The praise of the imams for his memory",
          paragraphs: [
            "Ibn Ma'in said: \"How knowledgeable Abd al-Razzaq was of Ma'mar and how well he memorized from him.\" He said: \"In the hadith of Ma'mar Abd al-Razzaq was more reliable than Hisham ibn Yusuf, and Hisham ibn Yusuf was more reliable than he in the hadith of Ibn Jurayj.\"",
            "Ahmad ibn Hanbal said: \"When the companions of Ma'mar differ, the hadith belongs to Abd al-Razzaq.\"",
            "Ali ibn al-Madini said: \"Hisham ibn Yusuf said to me: 'Abd al-Razzaq was the most knowledgeable of us and the best memorizer.'\" Al-Dhahabi commented: \"This is how peers acknowledged each other's memory.\"",
            "Al-Ijli said: \"Abd al-Razzaq is trustworthy.\"",
            "Al-Bukhari said: \"What Abd al-Razzaq narrated from his book is soundest.\"",
            "Ahmad ibn Salih said to Ahmad ibn Hanbal: \"Have you seen anyone with finer hadith than Abd al-Razzaq?\" He said: \"No.\"",
          ],
        },
        {
          title: "Journeying to him",
          paragraphs: [
            "Ahmad ibn Hanbal said: \"There was no well in the village of Abd al-Razzaq, so we used to go early two miles to perform ablution and carry water with us.\"",
            "Muhammad ibn Rafi' said: \"I was with Ahmad and Ishaq at Abd al-Razzaq's, and the day of Eid al-Fitr came and we went out with Abd al-Razzaq to the prayer ground, and when we returned Abd al-Razzaq invited us to the morning meal, then said to Ahmad and Ishaq: 'I saw something strange from you two today, you did not say the takbir.' They said: 'Abu Bakr, we were waiting to see whether you would say the takbir so that we would say it, and when we saw you did not, we held back.' He said: 'And I was watching you to see whether you would say it so that I would say it.'\"",
            "Abd al-Razzaq said: \"I came to Mecca once and the hadith people came to me for two days, then stayed away from me two or three days, and I said: 'My Lord, what is with me? Am I a liar? What am I?' Then they came to me afterward.\"",
            "He said: \"May Allah disgrace a commodity that only sells after old age and weakness, so that when one of them reaches a hundred years he is written from, and then either it is said he is a liar so they discard his knowledge, or it is said he is an innovator so they discard his knowledge, and how few escape that.\"",
          ],
        },
        {
          title: "Blindness and later hearing",
          paragraphs: [
            "Ahmad ibn Hanbal said: \"We came to Abd al-Razzaq before 200 AH when he was sound of sight, and whoever heard from him after his sight went is weak in hearing.\"",
            "Ahmad said about a hadith some narrators reported from him that was not in his books: \"These heard after he went blind. He was prompted and they prompted him, and it is not in his books.\" Al-Dhahabi thought that the wording was misread by them.",
            "Waki' said to Abd al-Razzaq: \"You are a man who has hadith and your memory is not great, so when you are asked about a hadith do not say 'I do not have it,' but say 'I do not remember it.'\"",
            "Ibn Ma'in reported that people came to Abd al-Razzaq with hadiths that were not from his hadith and said: \"Read them to us.\" He said: \"I do not know them.\" They said: \"Read them and do not mention the wording of narration in them.\" And he read them to them.",
          ],
        },
        {
          title: "The imams' esteem for him",
          paragraphs: [
            "Muhammad ibn Isma'il al-Sarari said: \"We were in San'a with Abd al-Razzaq when it reached us that Yahya ibn Ma'in, Ahmad ibn Hanbal and others had left the hadith of Abd al-Razzaq and disliked it, and great grief came over us from that. When I went out to Mecca I met Yahya ibn Ma'in and asked him, and he said: 'Abu Salih, if Abd al-Razzaq apostatized from Islam we would not leave his hadith.'\"",
            "Al-Dhahabi said of Abd al-Razzaq: \"Shaykh of Islam and hadith scholar of the time, one all the authors of the Sahihs used as proof, and even if he had some submerged slips, he is trusted with the hadith of the Messenger of Allah, peace and blessings be upon him, and truthful.\"",
            "Al-Dhahabi answered those who accused him of lying, saying that this is a statement that breaks consensus.",
            "Al-Dhahabi said: \"The scroll of Hammam ibn Munabbih that Abd al-Razzaq narrated from Ma'mar from him is a hundred and thirty-some hadiths, most of them in the two Sahihs.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah14 ---
  "hasan-bin-salih": {
    title: "al-Hasan ibn Salih: The Devout Jurist",
    plainLesson: {
      text: "al-Hasan ibn Salih ibn Hayy al-Hamdani al-Kufi was a devout, scrupulous jurist. Ahmad, Yahya ibn Ma'in, Abu Hatim and al-Nasa'i all declared him trustworthy, and al-Dhahabi counted him among the imams of ijtihad. He prayed through the night and would faint from fear of God.",
    },
    lesson: {
      text: "The life of al-Hasan ibn Salih: his upbringing and teachers, the critics' verdicts of trust, his worship and scrupulousness, and some of his words and character.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "al-Hasan ibn Salih ibn Hayy (Hayy's name was Hayyan), the imam Abu Abdillah al-Hamdani al-Thawri al-Kufi, the devout jurist and brother of the imam Ali ibn Salih. al-Dhahabi said: he is one of the imams of Islam and one of the imams of ijtihad. He has no narration in Sahih al-Bukhari, though al-Bukhari mentions him in the chapter on testimonies. Waki' said: he was born in the year 100.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from his father Salih ibn Hayy, and from Salama ibn Kuhayl, Abdullah ibn Dinar, Simak ibn Harb, Asim al-Ahwal, Mansur ibn al-Mu'tamir, Suhayl ibn Abi Salih, Isma'il al-Suddi, Abu Ishaq al-Sabi'i and many others. He also narrated from men below him such as Shu'ba and Sa'id ibn Abi Aruba, and his hadith is sound.",
            "Those who narrated from him include Abdullah ibn al-Mubarak, Waki' ibn al-Jarrah, Abu Nu'aym al-Fadl ibn Dukayn, Ubaydullah ibn Musa, Yahya ibn Adam, Yahya ibn Abi Bukayr, Qabisa ibn Uqba and many more.",
          ],
        },
        {
          title: "The critics' verdicts of trust",
          paragraphs: [
            "Ahmad ibn Hanbal said: al-Hasan ibn Salih is trustworthy, and so is his brother, but his death came early. He also said: al-Hasan ibn Salih is sound in narration, a man of understanding, who guarded himself in hadith and in scrupulousness. And he said: he is more reliable than Sharik.",
            "Yahya ibn Ma'in said: trustworthy and reliable, trustworthy and upright in hadith. He said: the two sons of Salih are both trustworthy and reliable. He used to say: write down the opinion of al-Hasan ibn Salih and of al-Awza'i, these are trustworthy men.",
            "Abu Zur'a said: in Hasan were gathered precision, understanding, worship and asceticism. Abu Hatim said: trustworthy, a retentive memorizer, exact. al-Nasa'i said: trustworthy.",
            "Ibn Adi said: I found no hadith of his that was objectionable beyond measure, and he is, in my view, one of the truthful. Waki' said: al-Hasan ibn Salih is an imam to me, and he used to say: whoever saw al-Hasan ibn Salih would be reminded of Sa'id ibn Jubayr. al-Dhahabi said: they share a measure of both knowledge and worship.",
          ],
        },
        {
          title: "His worship and scrupulousness",
          paragraphs: [
            "Waki' said: al-Hasan ibn Salih, his brother and their mother divided the night into three parts, and each of them stood in prayer for a third. When their mother died the two brothers split the night between them. Then Ali died, and al-Hasan stood the whole night.",
            "Ahmad ibn Yunus said: I sat with him for twenty years and never saw him raise his head to the sky or mention this world. Abu Sulayman al-Darani said: I never saw anyone on whose face fear and humility showed more than al-Hasan ibn Salih. One night he stood reciting Surat al-Naba' and fainted, and he did not finish it until dawn.",
            "Yahya ibn Abi Bukayr asked him to describe the washing of the dead, and he could not manage it for weeping. It is also reported that when he looked at the graveyard he would cry out and faint.",
            "One day he entered the market and saw one man sewing and another dyeing, and he wept and said: look at them, busying themselves until death comes to them. When he wanted to admonish someone, he would write on his tablets and then hand it over.",
          ],
        },
        {
          title: "His words and his honesty",
          paragraphs: [
            "al-Hasan ibn Salih said: sometimes I wake in the morning without a single dirham on me, and it feels as if the whole world has been gathered for me. He said: Satan opens ninety-nine doors of good for a servant, wanting through them one door of evil. He said: I searched for scrupulousness and found it in nothing scarcer than the tongue.",
            "It is reported that he sold a slave girl and told her buyer: she once coughed up blood with us. So he told him her fault.",
            "He held an opinion about the rulers of his time: he stopped attending Friday prayer behind them, though he never fought them. Sufyan al-Thawri, Za'ida ibn Qudama and others disagreed with him over this, and some scholars stopped narrating from him because of it. Even so, all of them declared him trustworthy, and Ahmad counted him more reliable than Sharik.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hushaym-bin-bashir": {
    title: "Hushaym ibn Bashir: The Hadith Scholar of Baghdad",
    plainLesson: {
      text: "Hushaym ibn Bashir al-Wasiti was a shaykh of Islam and the hadith scholar and memorizer of Baghdad. He had twenty thousand hadiths. Ibn Mahdi said he memorized hadith better than Sufyan al-Thawri. He was known for frequent tadlis, alongside his trustworthiness and memory.",
    },
    lesson: {
      text: "The life of Hushaym ibn Bashir: the story of his seeking knowledge, his standing as a memorizer, the critics' words about his tadlis, and his worship.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Hushaym ibn Bashir ibn Abi Khazim (Abu Khazim's name was Qasim ibn Dinar), the imam Abu Mu'awiya al-Sulami, their client, al-Wasiti. al-Dhahabi said: shaykh of Islam, hadith scholar and memorizer of Baghdad. He was born in 104, settled in Baghdad, spread knowledge there and wrote books.",
      chapters: [
        {
          title: "The story of his seeking knowledge",
          paragraphs: [
            "Ibrahim al-Harbi said: Hushaym's father sold pickled fish and relishes, and he used to forbid Hushaym from studying. Hushaym wrote down knowledge anyway, until he debated Abu Shayba the judge and sat with him in jurisprudence.",
            "Hushaym fell ill and Abu Shayba came to visit him. A man went to Bashir and said: go to your son, the judge has come to visit him. He came and found the judge in his house, and said: when did I ever hope for this? My son, I used to forbid you, but today I do not.",
          ],
        },
        {
          title: "His teachers, students and standing as a memorizer",
          paragraphs: [
            "He took from al-Zuhri and Amr ibn Dinar in Mecca, though not much, even though they were his oldest teachers. He narrated from Husayn ibn Abd al-Rahman, Ayyub al-Sakhtiyani, Mughira ibn Miqsam, Sulayman al-Taymi, Abd al-Aziz ibn Suhayb, Humayd al-Tawil, al-A'mash and many others.",
            "Shu'ba and Sufyan narrated from him, though they were among his own teachers, as did Hammad ibn Zayd, Ibn al-Mubarak and a group of his peers, then Yahya al-Qattan, Abd al-Rahman ibn Mahdi, Affan, Qutayba, Ahmad ibn Hanbal, Ali ibn al-Madini, the two sons of Abi Shayba, Abu Ubayd and a great many others.",
            "Ya'qub al-Dawraqi said: Hushaym had twenty thousand hadiths. Abd al-Rahman ibn Mahdi said: Hushaym memorized hadith better than Sufyan al-Thawri. To me Hushaym's memory is more secure than the memory of Abu Awana, though Abu Awana's book is more secure.",
            "Yazid ibn Harun said: I never saw anyone who memorized hadith better than Hushaym, except Sufyan, God willing. Wahb ibn Jarir said: we asked Shu'ba, shall we write from Hushaym? He said: yes, and if he narrates to you from Ibn Umar, believe him.",
          ],
        },
        {
          title: "The critics' praise and their words on his tadlis",
          paragraphs: [
            "Abu Hatim said: he need not be asked about his truthfulness, trustworthiness and righteousness. Abdullah ibn al-Mubarak said: whoever time has changed in memory, time did not change Hushaym's memory. Hammad ibn Zayd said: I never saw a nobler man among the hadith scholars than Hushaym.",
            "Ahmad ibn Hanbal said: I stayed with Hushaym four or five years, and asked him only two questions in all that time, out of awe for him. He said: no one is more sound in hadith than Hushaym from Husayn.",
            "Ahmad ibn Abdillah al-Ijli said: Hushaym is trustworthy, counted among the memorizers, and he practiced tadlis. al-Dhahabi said: he was a leader in memory, except that he practiced a great deal of tadlis, and was known for it.",
            "Ahmad ibn Hanbal said: Hushaym did not hear from Yazid ibn Abi Ziyad, nor from al-Hasan ibn Ubaydillah, nor from Abu Khalid, and he named many others. So his narrations from them are tadlis.",
          ],
        },
        {
          title: "The sheet of al-Zuhri and his worship",
          paragraphs: [
            "Hushaym and Ibn Uyayna heard from al-Zuhri in Dhu al-Hijja of 123, and Hushaym did not narrate from al-Zuhri by hearing except four hadiths.",
            "al-Dhahabi mentions that Shu'ba snatched al-Zuhri's sheet from Hushaym's hand and tore it up, because Hushaym had hidden al-Zuhri's affair from him when asked about it, so Shu'ba did not know him or hear from him. al-Dhahabi commented that this was a slip by both of them, and that Hushaym memorized four hadiths from that sheet and used to narrate them.",
            "Amr ibn Awn said: for twenty years before he died, Hushaym prayed the dawn prayer with the ablution of the night prayer. He often glorified God between hadiths, saying in between: there is no god but God, drawing out his voice.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-usama-kufi": {
    title: "Abu Usama: The Firmly Reliable Scholar of Kufa",
    plainLesson: {
      text: "Hammad ibn Usama al-Kufi, known as Abu Usama, was a firmly reliable memorizer who wrote a hundred thousand hadiths with his own two fingers. Ahmad said of him: more reliable than a hundred like Abu Asim. He died in 201 at the age of eighty.",
    },
    lesson: {
      text: "The life of Abu Usama: his upbringing and teachers, the verdicts of trust from Ahmad and others, how much hadith he wrote, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Hammad ibn Usama ibn Zayd al-Kufi, known as Abu Usama, the firmly reliable memorizer and client of the Banu Hashim. He was born around 120 and was one of the imams of knowledge. al-Dhahabi said: his hadith is in all the sound collections and the books of hadith, and he is a peer of Waki'.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Hisham ibn Urwa, al-A'mash, Shu'ba, Sufyan al-Thawri, Mujalid, Awf al-A'rabi, Sulayman ibn al-Mughira, Musawir al-Warraq and many others.",
            "Those who narrated from him include Abd al-Rahman ibn Mahdi, al-Shafi'i, Qutayba, al-Humaydi, Ahmad ibn Hanbal, Ishaq ibn Rahawayh, Abu Khaythama, the two sons of Abi Shayba, Muhammad ibn Rafi' and many more.",
          ],
        },
        {
          title: "The imams' verdicts of trust",
          paragraphs: [
            "Ahmad ibn Hanbal said: Abu Usama is trustworthy. He was the most knowledgeable of people in the affairs of people and the history of the people of Kufa, and none narrated more from Hisham ibn Urwa than he. He said: he was firmly reliable, how reliable he was, he hardly ever erred.",
            "Ahmad was asked about Abu Asim and Abu Usama, and said: Abu Usama is more reliable than a hundred like Abu Asim. He said: Abu Usama was exact, his book was sound, he was shrewd and truthful.",
            "Uthman ibn Sa'id asked Yahya ibn Ma'in about Abu Usama and Abda, and he said: both of them are trustworthy.",
          ],
        },
        {
          title: "How much he wrote and memorized",
          paragraphs: [
            "Abu Usama said: I wrote down a hundred thousand hadiths with these two fingers of mine. Ibn al-Furat said: Abu Usama had six hundred hadiths from Hisham ibn Urwa.",
            "Ibn Ammar said: in the time of Sufyan, Abu Usama was counted among the devout. Sufyan al-Thawri said: there is no young man in Kufa more sensible than Abu Usama.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ahmad al-Ijli said: Abu Usama died in Shawwal of 201, and Muhammad ibn Isma'il ibn Ali al-Abbasi prayed over him and said the takbir four times.",
            "al-Bukhari said: he died in Dhu al-Qa'da of 201, at the age of eighty, as is said.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah15 ---
  "abdullah-bin-idris": {
    title: "Abdullah ibn Idris: The Shaykh of Islam from Kufa",
    plainLesson: {
      text: "Abdullah ibn Idris al-Awdi al-Kufi was a memorizer, a reciter and an exemplar. In his time he was named by al-Kisa'i as the best reciter of the people. He refused the judgeship of Kufa when al-Rashid offered it, completed the Quran four thousand times in his house, and died in 192.",
    },
    lesson: {
      text: "The life of Abdullah ibn Idris: his seeking of knowledge and his recitation, the praise of the imams for him, his refusal of the judgeship, and his worship and death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abdullah ibn Idris ibn Yazid ibn Abd al-Rahman, the imam, memorizer, reciter and exemplar, shaykh of Islam Abu Muhammad al-Awdi al-Kufi. He was born in 115 according to the preserved report, and it is also said 120. He died in Kufa in Dhu al-Hijja of 192.",
      chapters: [
        {
          title: "His seeking of knowledge and his recitation",
          paragraphs: [
            "He narrated from his father, Husayn ibn Abd al-Rahman, Hisham ibn Urwa, Ibn Jurayj, Mis'ar ibn Kidam, Sufyan al-Thawri, Muhammad ibn Ishaq and many others, and he recited the Quran to Nafi' ibn Abi Nu'aym.",
            "Malik ibn Anas narrated from him, though Malik was among his teachers, as did Abdullah ibn al-Mubarak, Ahmad ibn Hanbal, Yahya ibn Ma'in, Abu Bakr and Uthman the two sons of Abi Shayba, and a great many others.",
            "When al-Rashid asked al-Kisa'i who was the best reciter of the people, he said: Abdullah ibn Idris. He asked: then who? He said: Husayn al-Ju'fi. It is also said that what Malik narrates in al-Muwatta' with the wording \"it has reached me from Ali\" was heard by him from Ibn Idris.",
          ],
        },
        {
          title: "The imams' praise of him",
          paragraphs: [
            "Ahmad ibn Hanbal said: Ibn Idris was unique in his own right. Bishr ibn al-Harith said: no one drank the water of the Euphrates and stayed unharmed except Abdullah ibn Idris.",
            "Abu Hatim said: he is an authority, an imam among the imams of the Muslims. al-Nasa'i said: trustworthy and firmly reliable. Yahya ibn Ma'in and the people declared him trustworthy.",
            "Ya'qub ibn Shayba said: he was devout and virtuous, and in much of his legal rulings and positions he followed the ways of the people of Medina, differing from the Kufans, and there was friendship between him and Malik. It is said that no one in Kufa worshipped God more than Ibn Idris. Ibn Arafa said: I saw no one in Kufa better than him.",
          ],
        },
        {
          title: "His refusal of the judgeship",
          paragraphs: [
            "al-Rashid brought him to Baghdad to appoint him judge of Kufa, but he refused and said: I am not fit for it. al-Rashid said: I wish I had never seen you. He said: and I wish I had never seen you. So he left, and al-Rashid appointed Hafs ibn Ghiyath.",
            "al-Rashid sent Ibn Idris five thousand, and he shouted at the messenger: go past here. He did not accept it, and swore that he would not speak to Hafs ibn Ghiyath until he died.",
            "It is reported that when the caliph's letter appointing him judge was read to him, he gasped and fell down after the noon prayer, and did not come to until shortly before sunset. Then he said: we belong to God and to Him we return. What sin of mine has brought me to this?",
          ],
        },
        {
          title: "His worship, character and death",
          paragraphs: [
            "When death came to him his daughter wept, and he said: do not weep, my daughter, for I have completed the Quran in this house four thousand times.",
            "Muhammad ibn Ammar said: if anyone made a grammatical error in speech, Ibn Idris would not narrate to him. Once he wrote down the hadith of Abu al-Hawra' and wrote beneath it \"hur in\" so that he would not mistake it, since people at that time had no vowel marks.",
            "Yahya ibn Ma'in said: I heard Ibn Idris say: I have a basket of Malikan dates, a waterskin from the Rabbabin pool and a flask of oil, and no one is richer than I. He held nabidh to be forbidden, and Abu Khaythama reported from him a line of rajaz verse whose meaning is that any intoxicating drink, of which a large amount intoxicates, is forbidden even in a small amount.",
            "al-A'mash said to him: by God, I will not narrate to you for a month. He said: by God, I will not come to you for a year. Then he came to him after a year, and al-A'mash said: I like an Arab to have some bitterness. Ibn Idris also objected to some of Hamza ibn Habib's recitation, and al-Dhahabi commented that the Muslims received Hamza's readings with acceptance and agreed upon them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "affan-bin-muslim": {
    title: "Affan ibn Muslim: The Hadith Scholar of Iraq",
    plainLesson: {
      text: "Affan ibn Muslim al-Basri al-Saffar was the hadith scholar of Iraq and one of the last of the great figures. He was the first person tested in the Inquisition and stood firm. He was the most exact of Shu'ba's students, and al-Dhahabi said: no one is above Affan in trustworthiness. He died in 220.",
    },
    lesson: {
      text: "The life of Affan ibn Muslim: his seeking of knowledge and exactness, his firmness in the Inquisition, the critics' verdicts of trust, and his scrupulousness and death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Affan ibn Muslim ibn Abdillah, client of Azra ibn Thabit al-Ansari, the imam and memorizer, hadith scholar of Iraq, Abu Uthman al-Basri al-Saffar. al-Dhahabi described him as one of the last of the great figures. He was born in 134, settled in Baghdad, and died in Rabi' al-Akhir of 220, having lived eighty-five years.",
      chapters: [
        {
          title: "His seeking of knowledge and his exactness",
          paragraphs: [
            "He heard from Shu'ba ibn al-Hajjaj, Hisham al-Dastuwa'i, Hammam ibn Yahya, the two Hammads, Wuhayb ibn Khalid, Sulayman ibn al-Mughira and their generation among the shaykhs of his town. He settled in Baghdad, and al-Bukhari narrated from him and his hadith is in the Six Books. Ahmad, Ibn al-Madini, Ibn Ma'in, Ishaq, Ibn Sa'd and many others narrated from him.",
            "Affan said: I wrote down ten thousand hadiths from Hammad ibn Salama, and have narrated only two thousand of them. I wrote down six thousand from Abd al-Wahid ibn Ziyad, and have narrated only one thousand. I wrote down four thousand from Wuhayb, and have narrated only one thousand.",
            "Ahmad said: I have not seen explicit statements of hearing in the book of any of Shu'ba's students more than in Affan's. Affan used to hear in the morning and review in the evening what he had heard.",
          ],
        },
        {
          title: "His firmness in the Inquisition",
          paragraphs: [
            "Affan was the first person to be tested in the Inquisition. Ishaq ibn Ibrahim summoned him and read to him the letter of al-Ma'mun, ordering him to be called to the doctrine that the Quran is created, and to cut off what was paid to him every month, five hundred dirhams, if he refused.",
            "When he was asked: what do you say? he recited Surat al-Ikhlas until he finished it, and then said: is this created? Then he recited: \"And in the heaven is your providence and that which ye are promised\" (Pickthall, al-Dhariyat 51:22). Ishaq fell silent and left. Ahmad ibn Hanbal and Yahya ibn Ma'in were pleased when it reached them.",
            "His womenfolk and the people of his household, about forty persons, reproached him. Then someone knocked at the door, and a man came in with a purse holding a thousand dirhams and said: Abu Uthman, may God keep you firm as you kept the religion firm, and this is for you every month. al-Dhahabi commented that others were tested, put in shackles and imprisoned, whereas with Affan they did nothing but cut off the dirhams, and that this was because of his stature and high standing.",
          ],
        },
        {
          title: "The critics' verdicts of trust",
          paragraphs: [
            "Abu Hatim said: trustworthy, an imam, trustworthy, exact and solid. al-Ijli said: trustworthy, firmly reliable, a man of the Sunna. Ya'qub ibn Shayba said: Affan is trustworthy, firmly reliable, exact, his book is sound and he seldom errs. al-Dhahabi said: no one is above Affan in trustworthiness.",
            "Yahya ibn Ma'in said: if Abu al-Walid and Affan differ on Hammad, the word is Affan's, for he is more reliable and shrewder than he. He said: the people of hadith are five: Malik, Ibn Jurayj, al-Thawri, Shu'ba and Affan. He said: Affan erred only once, in a hadith that I had prompted him with.",
            "Yahya al-Qattan said: no one who disagrees with me about hadith is harder on me than Affan. al-Fallas saw Yahya narrate a hadith, and Affan said to him: it is not like that. The next day Yahya said: it is as Affan said, and I had asked God that it be with me contrary to what Affan said. al-Dhahabi commented: this is how the scholars were.",
            "Abdullah ibn Ahmad reported from his father: we stayed with Affan ten years, and he was more reliable than Ibn Mahdi. Ibn Adi said: Affan is too well known and too trustworthy for anything to be said against him, and any weakness attributed to him does not diminish him, for a trustworthy narrator may err. Sulayman ibn Harb had spoken about his exactness, and Ibn Adi answered him with this.",
          ],
        },
        {
          title: "His scrupulousness and death",
          paragraphs: [
            "Mu'adh ibn Mu'adh the judge offered him ten thousand dinars to refrain from assessing the reliability of a man, saying neither \"upright\" nor \"not upright\". He refused and said: I will not invalidate any of the rights. He used to carry slips of questions to a distant place to ask about them.",
            "Amr ibn Ali reported that Affan came to him at midday asking for something to eat. He found nothing in his house except barley meal, and he ate some of it. Then he told him that a man had offered him half of four thousand dinars to vouch for two of his witnesses before the judge, and he refused, saying: I was ashamed for your sake.",
            "Abu Khaythama and Yahya ibn Ma'in objected to a change in him during his final illness, and al-Dhahabi commented that any change found in a person's final illness does not harm his trustworthiness, and that the thing to be feared is confusion in hadith. He died in Rabi' al-Akhir of 220, as al-Bukhari said, having lived eighty-five years.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdullah-bin-luhaya": {
    title: "Abdullah ibn Lahi'a: The Hadith Scholar of Egypt",
    plainLesson: {
      text: "Abdullah ibn Lahi'a al-Hadrami was, with al-Layth ibn Sa'd, the hadith scholar of Egypt, and its judge. He met seventy-two Followers. There is disagreement about the burning of his books: some memorizers accepted the hearing of the early students from him and held the hearing of the later ones weak, while others treated them alike. He died in 174.",
    },
    lesson: {
      text: "The life of Abdullah ibn Lahi'a: his journeys for knowledge and his standing in Egypt, the burning of his books and the disagreement about it, and the critics' words about him in detail.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abdullah ibn Lahi'a ibn Uqba ibn Furan, the judge, imam and great scholar, hadith scholar of the Egyptian lands together with al-Layth ibn Sa'd, Abu Abd al-Rahman al-Hadrami al-A'duli al-Misri. He was born in 95 or 96, sought knowledge in his youth, and met the great scholars in Egypt and the two Holy Cities.",
      chapters: [
        {
          title: "His journeys and his standing in Egypt",
          paragraphs: [
            "He heard from Abd al-Rahman ibn Hurmuz al-A'raj, the companion of Abu Hurayra, from Ata' ibn Abi Rabah, Amr ibn Shu'ayb, Amr ibn Dinar, Yazid ibn Abi Habib, Muhammad ibn al-Munkadir, Bukayr ibn al-Ashajj and a great many others. Rawh ibn Salah said: Ibn Lahi'a met seventy-two Followers.",
            "al-Awza'i, Shu'ba and al-Thawri narrated from him and died before him, as did al-Layth ibn Sa'd and Malik (though he did not name him explicitly), Ibn al-Mubarak, al-Walid ibn Muslim, Ibn Wahb, Ashhab, al-Qa'nabi and a great many others, the last of them being Ibn Rumh.",
            "al-Thawri said: Ibn Lahi'a has the roots and we have the branches. He said: I made pilgrimages in order to meet Ibn Lahi'a. Ahmad said: who is there like Ibn Lahi'a in Egypt, in the amount of his hadith, his exactness and his precision? Abu Dawud said: I heard Ahmad say: the hadith scholar of Egypt was none other than Ibn Lahi'a.",
            "When he died, al-Layth said: he left behind no one like him. al-Dhahabi said: he was the scholar of the Egyptian lands, he and al-Layth, just as Malik was the scholar of Medina, al-Awza'i the scholar of Syria, and Shu'ba and al-Thawri the two scholars of Iraq. He served as judge of Egypt in the reign of al-Mansur.",
          ],
        },
        {
          title: "Abu Khurayta",
          paragraphs: [
            "Ibn Lahi'a was among those who wrote down hadith, gathered knowledge and travelled for it. He had a satchel hung around his neck, and he went about Egypt with it. Whenever a group of people arrived he went round to them, and when he saw a shaykh he would ask: whom did you meet and from whom did you write? If he found something with him he wrote it down. For this he was given the name Abu Khurayta (father of the satchel).",
            "Ibn Mahdi said: I wish I had heard five hundred hadiths from Ibn Lahi'a and had paid a compensation for it, apparently meaning a blood-money. Ibn Wahb said: By God, the truthful and dutiful Abdullah ibn Lahi'a narrated to me. No one ever heard him swear this oath before.",
          ],
        },
        {
          title: "The burning of his books and the disagreement about it",
          paragraphs: [
            "Ahmad reported that Ibn Lahi'a's books burned in 169, while Yahya ibn Bukayr said 170, and Uthman ibn Salih said his original manuscripts survived. al-Dhahabi said: it appears that only some of his manuscripts burned. The people of Egypt said that none of his books ever burned. It is reported from Yahya ibn Ma'in that he said: write from Ibn Lahi'a what came before the burning of his books, and it is also reported from him that the hearing of the early and the later students from him is the same.",
            "Ibn Hibban reported from some of his companions a rule about him: whoever heard from him before the burning of his books, such as Ibn al-Mubarak, Ibn Wahb, al-Muqri' and al-Qa'nabi, their hearing is sound, and whoever heard after the burning of his books, his hearing is worth nothing. Qutayba said: we used to write Ibn Lahi'a's hadith only from the books of his nephew or the books of Ibn Wahb. Ahmad said to him: your hadiths from Ibn Lahi'a are sound.",
            "He was once told that Ibn Wahb claimed he had not heard some of these hadiths from Amr ibn Shu'ayb. He was distressed and said: what does Ibn Wahb know? I heard these hadiths from Amr before his parents had met.",
          ],
        },
        {
          title: "The critics' words and his death",
          paragraphs: [
            "Ahmad said: Ibn Lahi'a's hadith is not a proof, but I write it down to consider it, and some of it strengthens other parts. Yahya al-Qattan did not regard him as anything. Ibn Mahdi said: I will not take from Ibn Lahi'a a little or a lot. He said: I count nothing of his hadith, except the hearing of Ibn al-Mubarak and the like.",
            "Ibn Hibban said: I examined his reports and found confusion in the narration of the later ones from him. He used to practice tadlis, narrating from weak people on the authority of people he saw as trustworthy, so those fabrications were attached to him. The authors of the sound collections passed over his narrations, though Abu Dawud, al-Tirmidhi and Ibn Maja narrated from him.",
            "al-Dhahabi said: his hadith should not be discarded, with those objectionable reports avoided, for he is upright in himself. Some memorizers narrate his hadith as supporting evidence and in matters of asceticism, not in the foundations, while some go too far in weakening him. He said: he was one of the vessels of knowledge, and among the leaders and dignitaries of the people of Egypt.",
            "He died in 174, having lived seventy-eight years.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah16 ---
  "ibrahim-bin-tahman": {
    title: "Ibrahim ibn Tahman: The Scholar of Khurasan",
    plainLesson: {
      text: "Ibrahim ibn Tahman al-Harawi was the scholar of Khurasan, who settled in Nishapur and then Mecca. Ibn al-Mubarak, Ahmad and Abu Hatim declared him trustworthy, and Ishaq ibn Rahawayh said: no one in Khurasan had more hadith than he.",
    },
    lesson: {
      text: "The life of Ibrahim ibn Tahman: his journey for knowledge, the imams' praise of him, his generosity, and his answer in the caliph's gathering.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Ibrahim ibn Tahman ibn Shu'ba, the imam and scholar of Khurasan, Abu Sa'id al-Harawi, who settled in Nishapur and then Mecca. He was born at the end of the time of the junior Companions, and travelled in search of knowledge.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He took knowledge from Thabit al-Bunani, Simak ibn Harb, Mansur ibn al-Mu'tamir, Abu Ishaq al-Sabi'i, Abu al-Zubayr, Asim ibn Bahdala, Husayn al-Mu'allim, Matar al-Warraq, Yahya ibn Sa'id and many others, and he narrated from Muhammad ibn Ziyad al-Jumahi, the companion of Abu Hurayra.",
            "His own teacher Safwan ibn Sulaym narrated from him, as did Abu Hanifa, Abdullah ibn al-Mubarak, Abd al-Rahman ibn Mahdi, Abu Amir al-Aqadi, Ma'n al-Qazzaz, Yahya ibn Abi Bukayr and countless others.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Ibn al-Mubarak, Ahmad, Abu Hatim and others declared him trustworthy. Ishaq ibn Rahawayh said: he was sound in hadith and had heard a great deal, no one in Khurasan had more hadith than he, and he is trustworthy.",
            "Uthman ibn Sa'id said: the imams never ceased to desire his hadith, to be eager for it and to declare him trustworthy. Salih Jazara said: trustworthy, good in hadith, God made his hadith beloved to the people, excellent in narration. Abu Dawud said: trustworthy.",
            "Yahya ibn Aktham said: Ibrahim was among the noblest of people in Khurasan, Iraq and the Hijaz, and the most trustworthy and widest in knowledge. Abu Zur'a said: I was with Ahmad ibn Hanbal and Ibrahim ibn Tahman was mentioned. He had been reclining because of an ailment, and he sat up and said: it is not fitting that the righteous be mentioned while one reclines.",
            "al-Dhahabi said: the memorizer Muhammad ibn Abdillah ibn Ammar stood alone in weakening him, while al-Daraqutni and others said: trustworthy. Ahmad said: he is sound in hadith, close to the mark. al-Dhahabi said: his hadith does not fall below the rank of hasan.",
            "The critics noted that he leaned toward irja': Abu Hatim said: two shaykhs in Khurasan were Murji'is, Abu Hamza al-Sukkari and Ibrahim ibn Tahman, and both are trustworthy. Salih Jazara said: he leans somewhat toward irja' in the matter of faith. Ahmad said: he was a Murji'i, and severe against the Jahmiyya. Abu al-Salt al-Harawi said: their irja' was not that wicked doctrine which holds that faith is speech without action, but rather they hoped for forgiveness for the people of major sins, in answer to the Kharijites who declare people unbelievers because of sins.",
          ],
        },
        {
          title: "His generosity and his answer",
          paragraphs: [
            "Ghassan, brother of Malik ibn Sulayman, said: we used to go to Ibrahim ibn Tahman in his village, and he would not be satisfied until he had fed us. He was an old man of a generous heart. His village was a league from the town.",
            "It is reported that he had an allowance from the public treasury, which he took regularly and spent generously. Once in the caliph's gathering he was asked about a question and said: I do not know. They said: you take so much every month and cannot answer a question? He said: I take only for what I know well, and if I took for what I do not know, the treasury would run out on me, while what I do not know would not run out. The caliph liked his answer, ordered a reward for him and increased his allowance.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "It is reported from Malik ibn Sulayman al-Harawi that Ibrahim ibn Tahman died in 163, and it is also said in 168.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-asim-nabil": {
    title: "Abu Asim al-Nabil: Shaykh of the Firmly Reliable Hadith Scholars",
    plainLesson: {
      text: "al-Dahhak ibn Makhlad, known as Abu Asim al-Nabil al-Basri, was the shaykh of the firmly reliable hadith scholars and the most eminent of al-Bukhari's teachers. He said: since I understood that backbiting is forbidden, I have never backbitten anyone.",
    },
    lesson: {
      text: "The life of Abu Asim al-Nabil: his teachers and students, why he was nicknamed al-Nabil, the imams' praise, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "al-Dahhak ibn Makhlad ibn al-Dahhak al-Shaybani, their client, al-Basri, the imam and memorizer, shaykh of the firmly reliable hadith scholars, Abu Asim. He used to sell silk, and was born in 122.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Sulayman al-Taymi, Hisham ibn Hassan, Ibn Ajlan, Jarir ibn Hazim, Ibn Jurayj, Shu'ba, al-Awza'i, Sufyan al-Thawri, Malik and many others.",
            "al-Bukhari narrated from him, and he is the most eminent and eldest of al-Bukhari's teachers, as did Ishaq ibn Rahawayh, Ali ibn al-Madini, Ahmad ibn Hanbal, Bundar, Ibn al-Muthanna, al-Dhuhli, al-Fallas, Abu Muslim al-Kajji and many others.",
          ],
        },
        {
          title: "Why he was called al-Nabil",
          paragraphs: [
            "It is said that he was called al-Nabil (the noble) because an elephant came to Basra and people went to look at it. Ibn Jurayj said to him: why do you not look? He said: I find no substitute for you. He said: you are noble.",
            "It is also said that it was because he wore silk-wool cloth and fine clothes, and when he approached Ibn Jurayj would say: the noble one has come. And it is said that Shu'ba swore not to narrate to the hadith students for a month, so Abu Asim went to him and entered his gathering and said: narrate, and my slave al-Attar is free for the sake of God as expiation for your oath. That pleased him. He had a playful side.",
          ],
        },
        {
          title: "The imams' praise and his scrupulousness",
          paragraphs: [
            "Yahya ibn Ma'in declared him trustworthy. al-Ijli said: trustworthy, with a great deal of hadith and with understanding. Abu Hatim said: truthful. Ibn Sa'd said: trustworthy, a jurist. Ibn Khirash said: no book was ever seen in his hand. al-Khalili said: agreed upon for asceticism, knowledge, religion and exactness.",
            "al-Bukhari said: I heard Abu Asim say: since I understood that backbiting is forbidden, I have never backbitten anyone. He said: whoever seeks hadith has sought the highest of matters, so he must be the best of people.",
            "About Ibn Jurayj he said: everything I narrated to you, they narrated to me, and I never practiced tadlis in a hadith, and I have pity on whoever does.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abu Asim said: I was born in Rabi' al-Awwal of 122. Ibn Sa'd said: he died in Dhu al-Hijja of 212, and Khalifa, Abu Dawud and more than one other dated it then. al-Bukhari said: he died at the end of 214, and al-Dhahabi counted this a mistake, and described the view of those who said 211 as irregular, and the view of those who said 213 as far-fetched.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah17 ---
  "rawh-bin-ubada": {
    title: "Rawh ibn Ubada: The Truthful Memorizer",
    plainLesson: {
      text: "Rawh ibn Ubada al-Qaysi al-Basri was a truthful memorizer and one of the great hadith scholars. Ibn al-Madini examined over a hundred thousand of his hadiths. He wrote books on the sunan and legal rulings and compiled a tafsir. On the criticism of him, al-Dhahabi said: this is harshness and lack of fairness.",
    },
    lesson: {
      text: "The life of Rawh ibn Ubada: his teachers and students, the imams' praise, what was said against him and al-Dhahabi's reply, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Rawh ibn Ubada ibn al-Ala' ibn Hassan al-Qaysi al-Basri, the truthful memorizer and imam Abu Muhammad, one of the great hadith scholars. He came to Baghdad and narrated there for a long time, then returned to Basra and died there.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Ibn Awn, Hisham ibn Hassan, Husayn al-Mu'allim, Ibn Jurayj, Sa'id ibn Abi Aruba, Hammad ibn Salama, Sufyan al-Thawri, Shu'ba, Ibn Abi Dhi'b, Malik ibn Anas and many others, and he came down to Sufyan ibn Uyayna and the like.",
            "Those who narrated from him include Ali ibn al-Madini, Ahmad ibn Hanbal, Ishaq ibn Rahawayh, Ibn Numayr, Bundar, Abd ibn Humayd, Ya'qub ibn Shayba, al-Harith ibn Abi Usama and a great many others.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Ali ibn al-Madini said: I examined the hadith of Rawh ibn Ubada, over a hundred thousand hadiths, and wrote down ten thousand of them. He said: among the hadith scholars are people who never ceased to be occupied with hadith and were not distracted from it. They grew up, then sought it, then wrote books, then narrated, and Rawh ibn Ubada is one of them.",
            "Ya'qub ibn Shayba said: Rawh had a great deal of hadith and was truthful. Yahya ibn Ma'in said: truthful, nothing wrong with him, his hadith shows his truthfulness. He was told: they claim that Yahya al-Qattan spoke against him. He said: false, he said nothing against him.",
            "al-Khatib said: he wrote books on the sunan and legal rulings and compiled a tafsir, and he was trustworthy. Ahmad ibn al-Furat said: twelve or thirteen men spoke against Rawh ibn Ubada, but what they said about him did not carry.",
          ],
        },
        {
          title: "What was said against him and al-Dhahabi's reply",
          paragraphs: [
            "Abd al-Rahman ibn Mahdi used to criticize Rawh and object to his narrations of Ibn Abi Dhi'b from al-Zuhri. Ali ibn al-Madini said: Ibn Mahdi mentioned Rawh, and I said to him: do not do that. He said: I ask God's forgiveness, then went in and made ablution. al-Qawariri did not narrate from him, and what he objected to most was nine hundred hadiths that Rawh narrated from Malik by hearing. Affan ibn Muslim mentioned Rawh ibn Ubada with words that hinted at criticism, and Abu Khaythama said to him: this is no proof. As for Rawh ibn Ubada, his hadith has passed.",
            "Abu Hatim al-Razi said: he is not used as proof. al-Nasa'i said: not strong.",
            "It was also said that Abd al-Rahman spoke against him because of a slip in the chain of one hadith. al-Dhahabi said: this is harshness and lack of fairness toward a memorizer who narrated many thousands of hadiths. Had Rawh erred in a number of hadiths, given the breadth of his knowledge, it would be forgiven him like his peers. He said: we do not say that Rawh's rank in memory and precision is the rank of Yahya al-Qattan, but he is not below Abd al-Razzaq or Abu al-Nadr.",
          ],
        },
        {
          title: "Making his book public, and his death",
          paragraphs: [
            "al-Halwani said: the first to make his book public were Rawh ibn Ubada and Abu Usama. al-Khatib explained this as meaning that they narrated things in which they were contradicted, so they made their books public as a proof for themselves against those who contradicted them, since their narration from memory agreed with what was in their books.",
            "Khalifa and Mutayyan said: he died in 205, and others added that it was in Jumada al-Ula. al-Kudaymi was mistaken when he said he died in 207.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah18 ---
  "walid-bin-muslim": {
    title: "al-Walid ibn Muslim: The Scholar of the People of Syria",
    plainLesson: {
      text: "al-Walid ibn Muslim al-Dimashqi was the scholar and memorizer of the people of Syria. It is said that his works number seventy books. Ahmad said: I never saw anyone among the Syrians more intelligent than he. He was known for tadlis al-taswiya in his narration from al-Awza'i.",
    },
    lesson: {
      text: "The life of al-Walid ibn Muslim: his teachers and students, his standing with the imams, their words about his tadlis, and his death on the road from the pilgrimage.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "al-Walid ibn Muslim, the imam and scholar of the people of Syria, Abu al-Abbas al-Dimashqi the memorizer, client of the Banu Umayya. He recited the Quran to Yahya ibn al-Harith al-Dhimari and to Sa'id ibn Abd al-Aziz. Duhaym said: he was born in 119.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from al-Awza'i, Sa'id ibn Abd al-Aziz, Ibn Jurayj, Thawr ibn Yazid, Ibn Ajlan, Sufyan al-Thawri, Malik, al-Layth, Ibn Lahi'a and a great many others. He travelled in pursuit of this knowledge, wrote books, took up the position of leadership and became well known.",
            "al-Layth ibn Sa'd and Baqiyya ibn al-Walid narrated from him, though both were among his teachers, as did Abdullah ibn Wahb, Abu Mushir, Ahmad ibn Hanbal, Duhaym, Abu Khaythama, Mahmud ibn Ghaylan and countless others. Hisham ibn Ammar recited the Quran to him.",
          ],
        },
        {
          title: "His standing with the imams",
          paragraphs: [
            "Ibn Sa'd said: al-Walid was trustworthy, with a great deal of hadith and knowledge. Ahmad ibn Hanbal said: no one narrates more of the hadith of the Syrians than al-Walid ibn Muslim and Isma'il ibn Ayyash. He said: I never saw anyone among the Syrians more intelligent than al-Walid.",
            "Ali ibn al-Madini said: I never saw among the Syrians the like of al-Walid, and he narrated rare sound hadiths that no one else shared with him. Abu al-Yaman said: I never saw the like of al-Walid ibn Muslim. Sadaqa ibn al-Fadl said: I never saw a man who memorized long hadiths and the hadiths of the great battles of the end of time better than al-Walid.",
            "Abu Zur'a al-Razi was asked: is al-Walid more learned in jurisprudence, or Waki'? He said: al-Walid in the matter of the military campaigns, and Waki' in the hadith of the Iraqis. Ibn Jawsa said: we have always heard that whoever writes down al-Walid's works is fit to serve as a judge, and his works are seventy books.",
            "Ibrahim ibn al-Mundhir reported that Ali ibn al-Madini came to him in Basra and said: the first thing I ask is that you bring out for me the hadith of al-Walid ibn Muslim, for al-Walid is the man of the people of Syria and has a great deal of knowledge. When he brought out his book to him, he marvelled at it, so much that he nearly wrote on his face.",
          ],
        },
        {
          title: "The critics' words on his tadlis",
          paragraphs: [
            "al-Dhahabi said: he was one of the vessels of knowledge, trustworthy and a memorizer, but poor in tadlis. When he says \"he narrated to us\", it is proof. In himself he is more reliable than Baqiyya and more knowledgeable.",
            "Abu Mushir said: sometimes al-Walid practiced tadlis from liars. al-Daraqutni said: al-Walid narrates from al-Awza'i hadiths which al-Awza'i had from weak men, from shaykhs whom al-Awza'i had met, such as Nafi', Ata' and al-Zuhri, and he drops the names of the weak men.",
            "al-Haytham ibn Kharija said to al-Walid: you have ruined the hadith of al-Awza'i, you narrate from him from Nafi' and from al-Zuhri, while others insert weak men between them. He said: I hold al-Awza'i too noble to narrate from such weak men. I said: but if al-Awza'i narrated objectionable reports from these weak men, and you dropped them and made them the narration of al-Awza'i from trustworthy men, you have weakened al-Awza'i. He paid no attention to what I said.",
            "al-Dhahabi said: al-Bukhari and Muslim both used him as proof, but they select his hadith and avoid what is objectionable from him.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Sa'd said: al-Walid made the pilgrimage in 194, then returned and died on the road. al-Dhahabi said: late in his life he went to al-Ramla, and its people narrated much from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "yahya-bin-adam": {
    title: "Yahya ibn Adam: The Great Scholar and Reciter",
    plainLesson: {
      text: "Yahya ibn Adam al-Umawi al-Kufi, their client, was a great scholar, a memorizer who recited with excellence and an author of many books. Abu Dawud said: Yahya is the unique man of the people. Ibn al-Madini said: what knowledge he had. al-Dhahabi counted him among the great imams of ijtihad.",
    },
    lesson: {
      text: "The life of Yahya ibn Adam: his teachers and students, the imams' praise, his transmission of the recitation of Asim, and some of his reports.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Yahya ibn Adam ibn Sulayman, the great scholar, the memorizer who recited with excellence, Abu Zakariyya al-Umawi, their client, al-Kufi, author of many books, of the clients of Khalid ibn Uqba ibn Abi Mu'ayt. He was born after the year 130 and did not meet his father.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Malik ibn Mighwal, Mis'ar ibn Kidam, Sufyan al-Thawri, Sufyan ibn Uyayna, al-Hasan ibn Hayy, Isra'il, Sharik, Hammad ibn Salama, Zuhayr ibn Mu'awiya, Abu Bakr ibn Ayyash and others, and he did not meet Shu'ba.",
            "Those who narrated from him include Ahmad ibn Hanbal, Ishaq ibn Rahawayh, Yahya ibn Ma'in, Ali ibn al-Madini, Abu Bakr ibn Abi Shayba, Muhammad ibn Rafi', Mahmud ibn Ghaylan, Abd ibn Humayd and many others.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Yahya ibn Ma'in and al-Nasa'i declared him trustworthy. Abu Dawud was asked about Mu'awiya ibn Hisham and Yahya ibn Adam, and said: Yahya is the unique man of the people. Abu Hatim said: trustworthy, he studied jurisprudence.",
            "Ya'qub ibn Shayba said: trustworthy, with a great deal of hadith, a jurist in himself, though he was not of advanced age. I heard Ali say: may God have mercy on Yahya ibn Adam, what knowledge he had. And Ali went on praising him.",
            "Abu Usama said: I never saw Yahya ibn Adam without being reminded of al-Sha'bi, meaning that he was a gatherer of knowledge. al-Dhahabi said: Yahya ibn Adam was one of the great imams of ijtihad.",
          ],
        },
        {
          title: "The recitation of Asim",
          paragraphs: [
            "Yahya ibn Adam mastered the letters of Asim's recitation, and took Asim's recitation from Abu Bakr ibn Ayyash. It is reported that he asked Abu Bakr about the letters of Asim that were in a notebook for forty years, and he narrated all of them to him and recited them to him letter by letter.",
            "Shu'ayb ibn Ayyub al-Sarifini, Abu Hamdun al-Tayyib ibn Isma'il, Abdullah ibn Muhammad ibn Shakir and others took Asim's recitation from him.",
          ],
        },
        {
          title: "Some of his reports",
          paragraphs: [
            "It is reported from him that he said: the mile is three thousand six hundred cubits up to four thousand, the league is three miles, and the post stage is twelve miles.",
            "He said to Ahmad ibn Hanbal: a man whom I dislike comes to me, and I dislike his coming, so I read to him everything he has with him in order to be rid of him and never see him, and a man comes whom I love, and I send him back so that he returns to me.",
            "al-Dhahabi pointed out that he has a hadith that is objectionable, and that Ibn Khuzayma spoke about its soundness. Then he said: its connection is strong, and a trustworthy narrator may err.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah19 ---
  "abu-bakr-bin-ayyash": {
    title: "Abu Bakr ibn Ayyash: Shaykh of the Reciters",
    plainLesson: {
      text: "Abu Bakr ibn Ayyash al-Asadi al-Kufi was a reciter, jurist and hadith scholar, the narrator of Asim and the teacher of Yahya ibn Adam. He presented the Quran to Asim three times. It is said that he did not lay his side on the ground for forty years, and the critics have remarks about his memory.",
    },
    lesson: {
      text: "The life of Abu Bakr ibn Ayyash: his recitation and narration, his scrupulousness and worship, what was said about his memory, and some of his reports.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abu Bakr ibn Ayyash ibn Salim al-Asadi, their client, al-Kufi al-Hannat, the reciter, jurist and hadith scholar, whom al-Dhahabi described as a shaykh of Islam and one of the last of the great figures. He said: I was born in 95, and Yusuf ibn Ya'qub al-Saffar reported from him: in 97. He died in Jumada al-Ula of 193. There are several views about his name, the best known being Shu'ba, and Yahya ibn Adam asked him his name and he said: my name is my kunya.",
      chapters: [
        {
          title: "His recitation and narration",
          paragraphs: [
            "He recited the Quran to Asim ibn Abi al-Najud and mastered it, three times, and, as has reached us, he also presented it to Ata' ibn al-Sa'ib and Aslam al-Minqari. He narrated from Asim, Abu Ishaq al-Sabi'i, Husayn ibn Abd al-Rahman, Humayd al-Tawil, al-A'mash, Hisham ibn Urwa, Habib ibn Abi Thabit and many others.",
            "Ibn al-Mubarak, Waki', Ahmad ibn Hanbal, Ishaq ibn Rahawayh, Abu Bakr ibn Abi Shayba, Abu Kurayb, Muhammad ibn Abdillah ibn Numayr, Hannad ibn al-Sari and many others narrated from him. al-Kisa'i, Yahya al-Ulaymi, Abu Yusuf al-A'sha and others recited to him, and Yahya ibn Adam took the letters from him with careful verification and precision.",
            "al-Dhahabi said: he is the standard-bearer of the reading of Asim, though Hafs differed from him in more than five hundred letters, and Hafs is also an authority in recitation though weak in hadith.",
          ],
        },
        {
          title: "His scrupulousness and worship",
          paragraphs: [
            "Yazid ibn Harun said: Abu Bakr ibn Ayyash was good and virtuous, and did not lay his side on the ground for forty years. Abdullah al-Nakha'i said: no bed was spread for Abu Bakr ibn Ayyash for fifty years.",
            "Yahya al-Qattan said: I travelled with Abu Bakr ibn Ayyash to Mecca, and I never saw anyone more scrupulous. A man gave him fresh dates as a gift, and it reached him that they came from an orchard taken from Khalid ibn Salama al-Makhzumi. So he went to the family of Khalid, asked their forgiveness, and gave the price away as charity.",
            "Abu Abdillah al-Mu'ayti saw Abu Bakr in Mecca, when Sufyan ibn Uyayna came and knelt before him. A man came to ask Sufyan about a hadith, and he said: do not ask me about a hadith while this shaykh is sitting.",
          ],
        },
        {
          title: "The imams' praise and their words on his memory",
          paragraphs: [
            "Ahmad ibn Hanbal said: trustworthy, he sometimes erred, a man of the Quran and of goodness. Ibn al-Mubarak said: I never saw anyone quicker to the Sunna than Abu Bakr ibn Ayyash. Yahya ibn Ma'in said: trustworthy. More than one said: truthful, with some errors.",
            "Ya'qub ibn Shayba said: he was known for outstanding righteousness, and had understanding and knowledge of reports, but there is inconsistency in his hadith. Abu Hatim said: Abu Bakr and Sharik are equal in memory, except that Abu Bakr's book is sounder. Ahmad said: he made very many mistakes, and his books have no mistakes in them.",
            "Abu Nu'aym al-Fadl ibn Dukayn said: none of our shaykhs made more mistakes than Abu Bakr. Yahya ibn Sa'id al-Qattan paid him no mind. Ibn Numayr said: weak in al-A'mash and others.",
          ],
        },
        {
          title: "Some of his reports and sayings",
          paragraphs: [
            "Uthman ibn Abi Shayba said: Harun al-Rashid had Abu Bakr ibn Ayyash brought from Kufa, and he came with Waki' leading him. al-Rashid said to him: you lived through the days of the Banu Umayya and through our days, so which of us is better? He said: you stand more firmly in prayer, and they were more beneficial to the people. He gave him six thousand dinars and gave Waki' three thousand.",
            "Abu Bakr said: generosity with hadith is like generosity with money. He said: the least of silence is safety and it is enough as well-being, and the least harm of speech is fame and it is enough as a trial.",
            "He said: by God, if I knew that someone was seeking hadith in such and such a place, I would go to his house to narrate to him. Isa ibn Yunus asked him for hadith and he said: if you love to narrate, you are not fit to be come to, and if you dislike being come to, then you are likely to be safe.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "jarir-bin-abdulhamid": {
    title: "Jarir ibn Abd al-Hamid: Judge of al-Rayy",
    plainLesson: {
      text: "Jarir ibn Abd al-Hamid al-Dabbi al-Kufi was a memorizer and judge who settled in al-Rayy and spread knowledge there. Ibn Ammar said of him: an authority whose books were sound. al-Lalaka'i said: there is agreement on his trustworthiness. It is said that he lived seventy-seven years.",
    },
    lesson: {
      text: "The life of Jarir ibn Abd al-Hamid: his teachers and students, the imams' praise, his worship, and his story of trustworthiness in narrating from his books.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Jarir ibn Abd al-Hamid ibn Yazid, the imam, memorizer and judge, Abu Abdillah al-Dabbi al-Kufi, who settled in al-Rayy and spread knowledge there. He said: I was born in the year al-Hasan died, the year 110, and Hanbal reported from Ahmad that he was born in 107. It is said that he lived seventy-seven years, and Yusuf ibn Musa al-Qattan said: he died in 188, at the age of seventy-eight up to seventy-nine.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Mansur ibn al-Mu'tamir, al-A'mash, Mughira ibn Miqsam, Abd al-Malik ibn Umayr, Asim al-Ahwal, Sulayman al-Taymi, Hisham ibn Urwa, Yahya ibn Sa'id al-Ansari, Ata' ibn al-Sa'ib, Abu Ishaq al-Shaybani and many others, and he came down to Ibn Ishaq and Malik. He was one of the shaykhs of Islam.",
            "Ibn al-Mubarak, Qutayba, Ahmad ibn Hanbal, Yahya ibn Ma'in, Ali ibn al-Madini, Abu Bakr and Uthman the two sons of Abi Shayba, Ishaq ibn Rahawayh, Abu Khaythama, Ya'qub al-Dawraqi, Yahya ibn Aktham and many others narrated from him.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Ibn Sa'd said: he was trustworthy with much knowledge, and people travelled to him. Ibn Ammar said: he is an authority whose books were sound, and his dress was not the dress of a hadith scholar, he looked like the scholars. al-Ijli said: a trustworthy Kufan who settled in al-Rayy.",
            "Ahmad was asked: who is dearer to you, Sharik or Jarir? He said: Jarir has fewer lapses, Sharik used to err. Ibn Ma'in said: Jarir knows the hadith of Mansur better than Sharik. Abu Hatim said: Jarir is trustworthy, and I prefer him in Hisham ibn Urwa over Yunus ibn Bukayr.",
            "al-Nasa'i said: trustworthy. Ibn Khirash said: truthful. al-Lalaka'i said: there is agreement on his trustworthiness. Rabah, when a man came to him saying: I want to write the hadith of Kufa, would say: stay with Jarir, and if you miss him, then Muhammad ibn Fudayl.",
          ],
        },
        {
          title: "His worship and asceticism",
          paragraphs: [
            "Ali ibn al-Madini said: Jarir ibn Abd al-Hamid was a man of the night prayer, and he had a rope that, they say, he would hold on to when he was exhausted, meaning that he prayed.",
            "Ibn Shubruma said to Sufyan ibn Uyayna: how strange is this man of al-Rayy. I offered to pay him a hundred dirhams a month from charity, and he said: do all the Muslims take the like of this? I said: no. He said: then I have no need of it. Jarir said: in Kufa I was offered two thousand dirhams to be given along with the reciters, and I refused.",
          ],
        },
        {
          title: "Trustworthiness in narration",
          paragraphs: [
            "Ibrahim ibn Hashim reported that in Baghdad Jarir never used the word \"narrated to us\" even once, and so he narrated in the form of mursal. Abu Khaythama was asked: did Jarir practice tadlis? He said: he did not, for whenever we came to him while he was on a hadith of al-A'mash, Mansur or Mughira, he would take the book, mention the name of the shaykh, and then narrate from him what was in the book.",
            "Abu al-Walid al-Tayalisi mentioned that he arrived in al-Rayy right after Shu'ba's death, and Jarir used to sit with them and be struck by hadith like a man who has heard knowledge without having memorized it. He said: my books are away from me. When his books came from Kufa, they went and looked at them.",
            "Uthman ibn Abi Shayba reported that Jarir said to them, when his books were lost: this is a copy from which I narrate on trust, and I do not know whether one wording differs from another, and his matter was one of truthfulness.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah20 ---
  "abu-awana-wadhah": {
    title: "Abu Awana al-Wadhdhah: Hadith Scholar of Basra",
    plainLesson: {
      text: "al-Wadhdhah ibn Abdillah al-Yashkuri, known as Abu Awana, was a firmly reliable memorizer and the hadith scholar of Basra, one of the pillars of hadith. His book was sound, and he was very careful with the dotting and marking of letters. Ibn Mahdi said of him: he and Hisham al-Dastuwa'i are like Sa'id ibn Abi Aruba and Hammam.",
    },
    lesson: {
      text: "The life of Abu Awana: his origin and his seeking of hadith, the imams' praise of his book, and what was said about his memory.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "al-Wadhdhah ibn Abdillah, client of Yazid ibn Ata' al-Yashkuri al-Wasiti the cloth merchant, Abu Awana, the imam, firmly reliable memorizer and hadith scholar of Basra. He was among the captives of Jurjan, and was born in the nineties and some years. He saw al-Hasan al-Basri and Muhammad ibn Sirin, and he died in Basra in Rabi' al-Awwal of the year 176.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Qatada, al-Hakam ibn Utayba, Simak ibn Harb, Amr ibn Dinar, Abu al-Zubayr, Mansur ibn al-Mu'tamir, Abu Ishaq al-Sabi'i, Mughira ibn Miqsam, Abd al-Malik ibn Umayr, Asim al-Ahwal and a great many others, and he was one of the pillars of hadith.",
            "Hisham al-Dastuwa'i narrated from him despite being older, as did Ibn al-Mubarak, Ibn Mahdi, Affan ibn Muslim, Sa'id ibn Mansur, Qutayba ibn Sa'id, Abu al-Walid al-Tayalisi, Musaddad and a great many others.",
          ],
        },
        {
          title: "The story of his freedom and his seeking",
          paragraphs: [
            "Ibn Adi said: his master Yazid had given him the choice between freedom and writing hadith, and he chose writing hadith, and his master entrusted the business to him. Then his master freed him after the news had spread in Basra.",
            "Yahya ibn Ma'in reported that Abu Awana used to read but not write, and in another report that he was unlettered and used someone to write for him. Hajjaj al-A'war said: Shu'ba said to me: stay with Abu Awana.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Affan said: Abu Awana is sounder in hadith to us than Shu'ba. Ahmad ibn Hanbal said: his book is sound, and when he narrates from memory he sometimes errs. Affan said: he was sound in his book and firmly reliable, with a great deal of dotting and marking of letters.",
            "Yahya al-Qattan said: how like the hadith of Sufyan and Shu'ba his hadith is. He said: Abu Awana from his book is dearer to me than Shu'ba from memory. Shu'ba said: if Abu Awana narrates to you from Abu Hurayra, believe him.",
            "Ibn Mahdi said: Abu Awana and Hisham al-Dastuwa'i are like Sa'id ibn Abi Aruba and Hammam. Ibn Ma'in was asked: who is there for the people of Basra like Za'ida? He said: Abu Awana.",
          ],
        },
        {
          title: "What was said about his memory",
          paragraphs: [
            "Ibn al-Madini said: Abu Awana was weak in Qatada, his book was lost and he used to memorize from Sa'id, and he narrated some rare hadiths in it. Ya'qub al-Sadusi said: he is the most reliable of them in Mughira, and in Qatada he is not so strong.",
            "Ubaydullah ibn Musa said: Shu'ba said to Abu Awana: your book is good and your memory is worth nothing, so with whom did you seek hadith? He said: with Mundhir al-Sayrafi.",
            "al-Dhahabi said: the matter has settled on Abu Awana being trustworthy. We do not say he is like Hammad ibn Zayd, but he is dearer to them than Isra'il and Hammad ibn Salama.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "yazid-bin-zurai": {
    title: "Yazid ibn Zurai': The Fragrant Herb of Basra",
    plainLesson: {
      text: "Yazid ibn Zurai' al-Ayshi al-Basri was a memorizer who recited with excellence, one of the ten imams of hadith in Basra in their time. Ahmad said: he was the fragrant herb of Basra, how exact he was and how well he memorized. He was one of the most scrupulous men of his time.",
    },
    lesson: {
      text: "The life of Yazid ibn Zurai': his standing in Basra, the imams' praise, his scrupulousness, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Yazid ibn Zurai', the memorizer who recited with excellence and hadith scholar of Basra, Abu Mu'awiya al-Ayshi al-Basri. He was one of ten who were the imams of hadith in Basra in their time: Hammad ibn Zayd, Abd al-Warith, Mu'tamir, Abd al-Wahid ibn Ziyad, Ja'far ibn Sulayman, Wuhayb ibn Khalid, Khalid ibn al-Harith, Bishr ibn al-Mufaddal, Isma'il ibn Ulayya and Yazid himself. He was born in the year 101.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Ayyub al-Sakhtiyani, Yunus ibn Ubayd, Khalid al-Hadhdha', Husayn al-Mu'allim, Humayd al-Tawil, Dawud ibn Abi Hind, Sa'id ibn Abi Aruba, Sulayman al-Taymi, Ibn Awn, Hisham ibn Urwa, Sa'id al-Jurayri and a number of others. He made no journeys.",
            "Abd al-Rahman ibn Mahdi, Musaddad, Ali ibn al-Madini, Bundar, al-Qawariri, Khalifa ibn Khayyat, al-Fallas, Qutayba, al-Qa'nabi and a great many others narrated from him.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Ahmad ibn Hanbal said: he was the fragrant herb of Basra, how exact he was and how well he memorized. He said: the furthest point of reliability in Basra is with him. He said: anything he narrated from Ibn Abi Aruba, do not worry that you did not hear it from anyone else, for his hearing from Sa'id is early.",
            "Abu Hatim said: trustworthy, an imam. Abu Awana said: I kept company with Yazid ibn Zurai' for forty years, and every year he grew in goodness. Yahya al-Qattan said: no one here was more reliable than he. Ibn Ma'in said: trustworthy and reliable, the most reliable of the Basran shaykhs.",
            "Ibn Sa'd said: he was trustworthy, an authority, with a great deal of hadith. Bishr al-Hafi said: he was exact and a memorizer, and I do not know that I have seen his like, or the like of the soundness of his hadith.",
          ],
        },
        {
          title: "His scrupulousness and his words",
          paragraphs: [
            "Ibn Hibban said: he was one of the most scrupulous men of his time. His father died, having been governor of al-Ubulla, and left five hundred thousand, and Yazid took not a single grain of it.",
            "al-Dhahabi said: he was a man of the Sunna and of following. Yazid used to say: every religion has its horsemen, and the horsemen of this religion are the people of the chains of transmission.",
            "He died in the year 182, as Ibn Sa'd said, and Ibn Hibban said: he died in 182 or 183, on the eighth of Shawwal.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "israil-bin-yunus": {
    title: "Isra'il ibn Yunus: Keeper of His Grandfather's Hadith",
    plainLesson: {
      text: "Isra'il ibn Yunus al-Sabi'i al-Kufi was a memorizer, an imam and an authority. He memorized the hadith of his grandfather Abu Ishaq as one memorizes a sura of the Quran, and his father would refer people to him. The two Shaykhs used him as proof, and some spoke against him.",
    },
    lesson: {
      text: "The life of Isra'il ibn Yunus: his family and teachers, his memorizing of his grandfather's hadith, the imams' praise, and the words of those who spoke against him.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Isra'il ibn Yunus ibn Abi Ishaq Amr ibn Abdillah, the memorizer, imam and authority Abu Yusuf al-Hamdani al-Sabi'i al-Kufi. He was one of the vessels of hadith and one of the shaykhs of Islam, like his father, his grandfather and his brother Isa. He was born in the year 100 according to the report of Dubays ibn Humayd. He died in 160 according to Abu Nu'aym, or in 162 according to Ibn Sa'd.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated mostly from his grandfather Abu Ishaq al-Sabi'i, and also from Ziyad ibn Ilaqa, Isma'il al-Suddi, Asim ibn Bahdala, Abd al-Karim al-Jazari, Simak ibn Harb, Mansur ibn al-Mu'tamir, Abd al-Aziz ibn Rufay' and a great many others.",
            "His brother Isa, Abd al-Razzaq, Abu Nu'aym, Waki', Yahya ibn Adam, Abu al-Walid al-Tayalisi, Ali ibn al-Ja'd, Adam ibn Abi Iyas and a great many others narrated from him.",
          ],
        },
        {
          title: "His memorizing of his grandfather's hadith",
          paragraphs: [
            "Isra'il said: I used to memorize the hadith of Abu Ishaq as I memorize a sura of the Quran. Isa ibn Yunus said: when our companions differed over a hadith of Abu Ishaq they would come to my father, and he would say: go to my son Isra'il, he narrates it more than I do and is more exact in it than I am, and he was his grandfather's guide.",
            "Shababa said: I said to Yunus: dictate to me your father's hadith. He said: write from Isra'il. Abu al-Ahwas reported from Abu Ishaq (he said): Isra'il left us no window and no basket without stuffing it with writings.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Yahya al-Qattan said: Isra'il is above Abu Bakr ibn Ayyash. Ahmad ibn Hanbal said: he was trustworthy, and he marvelled at his memory. He was asked: who is more reliable, Sharik or Isra'il? He said: Isra'il, he conveyed what he heard, and when he narrated from his book he left nothing out. In another report from him: Sharik is more exact than Isra'il in Abu Ishaq. He was also asked which he preferred in Abu Ishaq, Yunus or his son Isra'il, and said in one report: Isra'il, because he was a man of the book, and in another: Yunus.",
            "Yahya ibn Ma'in and al-Ijli declared him trustworthy. Abu Hatim said: trustworthy and truthful, among the most exact of Abu Ishaq's students. al-Nasa'i said: nothing wrong with him. Yahya ibn Ma'in said: Isra'il is more reliable in Abu Ishaq than Shayban. When Abu Nu'aym was asked: who is more reliable, Isra'il or Abu Awana? he said: Isra'il.",
          ],
        },
        {
          title: "The words of those who spoke against him",
          paragraphs: [
            "Salih ibn Ahmad reported from his father: Isra'il from Abu Ishaq has some softness, he heard from him late. Ya'qub ibn Shayba said: truthful but not strong. Yahya al-Qattan would not narrate from Isra'il. It is reported from Ibn al-Madini that he said: weak, and Ibn Hazm followed him.",
            "al-Dhahabi said: the majority praised Isra'il and the two Shaykhs used him as proof, and he was a memorizer, a man of the book and of knowledge.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah21 ---
  "zuhayr-bin-muawiya": {
    title: "Zuhayr ibn Mu'awiya: Hadith Scholar of al-Jazira",
    plainLesson: {
      text: "Zuhayr ibn Mu'awiya ibn Hudayj al-Ju'fi al-Kufi, Abu Khaythama, was a memorizer, an imam who recited with excellence, and the hadith scholar of al-Jazira. He was one of the vessels of knowledge, a man of memory and exactness. Ahmad ibn Hanbal said of him: he is one of the mines of knowledge.",
    },
    lesson: {
      text: "The life of Zuhayr ibn Mu'awiya: his birth, teachers and students, his exactness and sincerity in seeking, the praise of the imams, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Zuhayr ibn Mu'awiya ibn Hudayj ibn al-Rahil al-Ju'fi al-Kufi, Abu Khaythama, the memorizer, imam who recited with excellence and hadith scholar of al-Jazira, brother of Hudayj and al-Rahil. He was one of the vessels of knowledge, a man of memory and exactness. He was born in the year 95.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Abu Ishaq al-Sabi'i, Zubayd ibn al-Harith al-Yami, Ziyad ibn Ilaqa, al-Aswad ibn Qays, Simak ibn Harb, Mansur ibn al-Mu'tamir, Abu al-Zubayr al-Makki, Humayd al-Tawil, Sulayman al-A'mash, Aban ibn Taghlib, Asim ibn Bahdala, Ubaydullah ibn Umar, Suhayl ibn Abi Salih, Hisham ibn Urwa, Abd al-Aziz ibn Rufay' and others.",
            "Among his own teachers, Ibn Jurayj and Ibn Ishaq narrated from him, and so did Za'ida, Ibn al-Mubarak, Ibn Mahdi, Abu Dawud al-Tayalisi, Abu Nu'aym, Yahya ibn Adam, Ali ibn al-Ja'd, Sa'id ibn Mansur and a great many others. al-Dhahabi reported from al-Khatib that the last to narrate from him was Abd al-Salam ibn Abd al-Hamid al-Harrani, who lived until the year 244.",
          ],
        },
        {
          title: "His exactness and sincerity in seeking",
          paragraphs: [
            "Shu'ayb ibn Harb reported that he was with Zuhayr in Basra, and Zuhayr said to him: Shu'ayb, I do not write a hadith except with an intention. Shu'ayb said: we stayed in Basra and wrote only one hadith.",
            "Humayd al-Ru'asi said: when Zuhayr heard a hadith from a narrator twice, he would write beside it: finished. Mu'adh ibn Mu'adh said: when I have heard a hadith from Zuhayr I do not mind not hearing it from Sufyan al-Thawri.",
            "Shu'ayb ibn Harb related that Zuhayr came to Shu'ba and asked him to dictate a long hadith to him. Shu'ba refused and said: I will repeat it to you until you memorize it. Zuhayr said: I hope to memorize it, but by the time I reach the line (al-bayt) doubt comes over me. Shu'ayb ibn Harb narrated it.",
          ],
        },
        {
          title: "The imams' praise",
          paragraphs: [
            "Yahya ibn Ma'in said: Zuhayr is a better memorizer than Isra'il, and both are trustworthy. al-Duri asked him about Zuhayr and Abu Awana, and about Za'ida ibn Qudama, and he said of Za'ida: he is more reliable than Zuhayr. He said: in Zuhayr and Wuhayb ibn Khalid there is nothing but reliability.",
            "Ahmad ibn Hanbal said: Zuhayr ibn Mu'awiya is one of the mines of knowledge. Abu Hatim al-Razi said: Zuhayr is dearer to us than Isra'il in everything except the hadith of his grandfather Abu Ishaq. Asked to compare him with Za'ida, he said: Zuhayr is more exact and is a man of the Sunna, except that his hearing from Abu Ishaq came late.",
            "Abu Zur'a al-Razi said: Zuhayr heard from Abu Ishaq after he had become confused, and he is trustworthy. Sufyan ibn Uyayna said to some students: stay with Zuhayr ibn Mu'awiya, for there is no one like him in Kufa.",
          ],
        },
        {
          title: "His move to al-Jazira and his death",
          paragraphs: [
            "It was said that Zuhayr moved to al-Jazira in the year 164, and paralysis struck him a year or more before his death, but his memory did not change.",
            "Abu Ja'far al-Nufayli and Amr ibn Khalid al-Harrani said: he died in the year 173, and al-Nufayli said: in Rajab. Some said: in the year 174, and al-Dhahabi said this is a mistake. He was in his eighties. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "muhammad-bin-fudayl": {
    title: "Muhammad ibn Fudayl: Author of the Book of Supplication",
    plainLesson: {
      text: "Muhammad ibn Fudayl ibn Ghazwan al-Dabbi al-Kufi, Abu Abd al-Rahman, was a truthful imam and memorizer, author of the Book of Supplication, the Book of Asceticism and the Book of Fasting. He recited the Quran to Hamza al-Zayyat, and the authors of the six books used him as proof.",
    },
    lesson: {
      text: "The life of Muhammad ibn Fudayl: his writings, teachers and students, what the imams said of him, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Muhammad ibn Fudayl ibn Ghazwan, the truthful imam and memorizer Abu Abd al-Rahman al-Dabbi, client of the tribe, al-Kufi. He wrote the Book of Supplication, the Book of Asceticism, the Book of Fasting and others.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from his father, Husayn ibn Abd al-Rahman, Asim al-Ahwal, Umara ibn al-Qa'qa', Bayan ibn Bishr, Ata' ibn al-Sa'ib, Hisham ibn Urwa, Zakariyya ibn Abi Za'ida, Layth ibn Abi Sulaym, Mis'ar, Habib ibn Abi Amra and a great many others.",
            "Ahmad ibn Hanbal, Abu Ubayd, Ishaq, Ali ibn Harb, Amr ibn Ali, the sons of Abu Shayba, Abu Kurayb, Abu Sa'id al-Ashajj and many others narrated from him. He recited the Quran to Hamza al-Zayyat, and he met Mansur ibn al-Mu'tamir and visited him when he was ill, and that was the time of his first hearing of knowledge.",
          ],
        },
        {
          title: "What the imams said of him",
          paragraphs: [
            "Yahya ibn Ma'in declared him trustworthy, and Ahmad ibn Hanbal said: his hadith is good. al-Dhahabi mentioned that he had some Shi'ism, and that he was nonetheless among the scholars of hadith. Abu Dawud al-Sijistani said: he was a fervent Shi'i, and al-Dhahabi explained that his fervor was against those who fought Ali, may God be pleased with him, or contended with him over the rule, and that he held the two Shaykhs, Abu Bakr and Umar, may God be pleased with them, in high regard.",
            "al-Dhahabi reported that Ibn Sa'd said: some do not use him as proof. And al-Dhahabi said: the authors of the sound collections used him as proof. So he reported both the criticism of him and the use of him as proof.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "al-Dhahabi said: he died in the year 195, and it was said 194. al-Dhahabi counted his hadith as having a high chain in the part of Ibn Arafa, and cited his hadith of suhur, with its chain from Abu Hurayra, may God be pleased with him, on the command to take suhur and that there is a blessing in it: \"Take suhur, for in suhur there is a blessing.\" He attributed it to al-Nasa'i.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "bishr-bin-mufaddal": {
    title: "Bishr ibn al-Mufaddal: Most Reliable of the People of Basra",
    plainLesson: {
      text: "Bishr ibn al-Mufaddal ibn Lahiq al-Raqashi al-Basri, Abu Isma'il, was an imam, a memorizer who recited with excellence. Ahmad ibn Hanbal said of him: the furthest point of reliability in Basra is with Bishr. He was devoted to worship.",
    },
    lesson: {
      text: "The life of Bishr ibn al-Mufaddal: his teachers and students, his reliability in hadith, his worship, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Bishr ibn al-Mufaddal ibn Lahiq, the imam and memorizer who recited with excellence, Abu Isma'il al-Raqashi al-Basri, client of the tribe, one of the most reliable shaykhs of Basra. He was in his eighties.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from his father, Humayd al-Tawil, Muhammad ibn al-Munkadir, Yahya ibn Sa'id al-Ansari, Khalid al-Hadhdha', Dawud ibn Abi Hind, Sa'id al-Jurayri, Ibn Abi Aruba, Suhayl ibn Abi Salih, Ubaydullah ibn Umar and others.",
            "Abu al-Walid, Musaddad, Yahya ibn Yahya, Ali ibn al-Madini, Amr al-Fallas, Nasr ibn Ali, Ahmad ibn Hanbal, al-Qawariri, Wahb ibn Baqiyya and others narrated from him.",
          ],
        },
        {
          title: "His reliability in hadith",
          paragraphs: [
            "Abu Bakr al-Asadi reported from Ahmad ibn Hanbal: the furthest point of reliability in Basra is with Bishr. Mu'awiya ibn Salih asked Ibn Ma'in: who is the most reliable of the shaykhs of Basra? He said: Bishr ibn al-Mufaddal, together with a group he named.",
            "Abdullah ibn Abi Dawud said: I heard my father say: there is no scholar who did not make a mistake in his hadith except Bishr ibn al-Mufaddal and Ibn Ulayya. Abu Zur'a, Abu Hatim and al-Nasa'i declared him trustworthy, and Ibn Sa'd said: he was trustworthy, with a great deal of hadith.",
            "al-Dhahabi mentioned that high-chain reports came to him through Bishr, among them the hadith of Shu'ba from Ibn Umar on the warning against one who drags his garment out of vanity, and that among the reports only Bishr narrated is the hadith of changing the name of a man called Asram to Zur'a, which he attributed to Abu Dawud.",
          ],
        },
        {
          title: "His worship",
          paragraphs: [
            "Muhammad ibn Abd al-Rahim reported from Ali ibn al-Madini: Bishr used to pray four hundred rak'as every day, and to fast one day and break his fast the next.",
            "Ibn al-Madini reported that a man of the Jahmiyya was mentioned in his presence, and he said: do not mention that disbeliever. Ibn Sa'd said: he was an Uthmani.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Sa'd said: he died in the year 186. Abdullah ibn Ahmad reported from his father: I entered Basra on my first visit in Rajab of the year 186, and Bishr's tongue had become tied before I left, and he died in 187. al-Dhahabi mentioned both views.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah22 ---
  "khalid-bin-harith": {
    title: "Khalid ibn al-Harith: The Truthful",
    plainLesson: {
      text: "Khalid ibn al-Harith ibn Ubayd al-Hujaymi al-Basri, Abu Uthman, was a memorizer, an authority and an imam. He was one of the vessels of knowledge, very careful, finely exact and firm in religion. Ahmad ibn Hanbal said of him: the furthest point of reliability in Basra is with him.",
    },
    lesson: {
      text: "The life of Khalid ibn al-Harith: his lineage, teachers and students, his care in narration, the praise of the imams, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Khalid ibn al-Harith ibn Ubayd ibn Sulayman ibn Ubayd ibn Sufyan, the memorizer, authority and imam Abu Uthman al-Hujaymi al-Basri. The Banu al-Hujaym are from the Banu al-Anbar of Tamim. He was born in the year 120.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Hisham ibn Urwa, Humayd al-Tawil, Ayyub, Awf, Ibn Awn, Abd al-Hamid ibn Ja'far, Sa'id ibn Abi Aruba, Shu'ba, Ibn Ajlan, Husayn al-Mu'allim and a great many others.",
            "Shu'ba narrated from him, though he was one of his teachers, and so did Musaddad, Ahmad ibn Hanbal, Ali ibn al-Madini, Amr ibn Ali, Ishaq ibn Rahawayh, Muhammad ibn al-Muthanna, Nasr ibn Ali and al-Hasan ibn Arafa, who was the last to narrate from him.",
          ],
        },
        {
          title: "His care and exactness",
          paragraphs: [
            "al-Dhahabi described him as one of the vessels of knowledge, very careful, finely exact and firm in religion.",
            "al-Marrudhi reported from Ahmad ibn Hanbal: Khalid ibn al-Harith would bring the hadith as he heard it, and Ibn Mahdi would bring the hadith as he heard it, and Waki' would strive to bring the hadith as he heard it. And he would sometimes say of a letter or a thing: meaning such and such.",
            "al-Athram reported from Ahmad ibn Hanbal: the furthest point of reliability in Basra is with him. Muhammad ibn Abdillah ibn Ammar reported that Yahya al-Qattan said: I have not seen anyone better than Sufyan and Khalid ibn al-Harith.",
          ],
        },
        {
          title: "What the imams said",
          paragraphs: [
            "Abu Zur'a said: he was called Khalid the Truthful. Abu Hatim said: trustworthy, an imam. al-Nasa'i said: trustworthy and firm.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Amr ibn Ali said: he was born in the year 120 and died in the year 186, and I saw Mu'tamir and Bishr ibn al-Mufaddal at his funeral. Ibn Sa'd said: he died in Basra in the year 186. al-Dhahabi cited his hadith on raising the hands in prayer at bowing and on rising from it, from Malik ibn al-Huwayrith, and attributed it to Muslim and al-Nasa'i.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "muadh-bin-muadh": {
    title: "Mu'adh ibn Mu'adh al-Anbari: Judge of Basra",
    plainLesson: {
      text: "Mu'adh ibn Mu'adh ibn Nasr al-Anbari al-Tamimi al-Basri, Abu al-Muthanna, was a judge, an imam and a memorizer. Ahmad ibn Hanbal said of him: the furthest point of reliability in Basra is with Mu'adh ibn Mu'adh, and he is a delight to the eye in hadith. He served as judge of Basra for Harun.",
    },
    lesson: {
      text: "The life of Mu'adh ibn Mu'adh: his teachers and students, the imams' praise of his reliability, his judgeship, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Mu'adh ibn Mu'adh ibn Nasr ibn Hassan al-Tamimi al-Anbari al-Basri, Abu al-Muthanna, the judge, imam and memorizer. He was born at the end of the year 119, and was two months older than Yahya al-Qattan.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Sulayman al-Taymi, Awf al-A'rabi, Kahmas, Qurra ibn Khalid, Ibn Awn, Humayd al-Tawil, Hatim ibn Abi Saghira, Shu'ba, al-Thawri and a great many others.",
            "Ahmad ibn Hanbal, Ishaq, Yahya ibn Ma'in, Ali ibn al-Madini, Bundar, Muhammad ibn al-Muthanna, Abu Bakr ibn Abi Shayba, Amr al-Fallas, his two sons al-Muthanna and Ubaydullah, and a great many others narrated from him. Abd al-Rahman ibn Abi al-Zinad also narrated from him, though he was older.",
          ],
        },
        {
          title: "His reliability and the imams' praise",
          paragraphs: [
            "Ahmad ibn Hanbal said: the furthest point of reliability in Basra is with Mu'adh ibn Mu'adh, and he is a delight to the eye in hadith. His son Abdullah also reported that he said: I have not seen anyone more sensible than Mu'adh ibn Mu'adh, as if he were a rock.",
            "Yahya ibn Sa'id al-Qattan said: I sought hadith with two men of the Arabs, Khalid ibn al-Harith al-Hujaymi and Mu'adh ibn Mu'adh al-Anbari, while I was a client of Quraysh. By God, they never got ahead of me to a narrator, and they would write something until I came. When they agree with me, I do not care who among the people differs. He said: there is no one in Kufa, Basra or the Hijaz more reliable than Mu'adh ibn Mu'adh.",
            "Ibn al-Tabba' said: I know of no one who came to Baghdad without something in his hadith being seized upon, except Mu'adh al-Anbari. They were unable to seize upon any hadith of his, despite his being busy with the judgeship. Ibn Ma'in, Abu Hatim and al-Nasa'i declared him trustworthy, and Ibn Ma'in said, comparing him with Ghundar in Shu'ba: trustworthy and trustworthy.",
          ],
        },
        {
          title: "Shu'ba and his two companions",
          paragraphs: [
            "al-Dhahabi mentioned that Shu'ba would swear not to narrate, and would make an exception of Mu'adh and Khalid, meaning Khalid ibn al-Harith. It is reported that Yahya ibn Sa'id once said in his prostration: O God, forgive Khalid ibn al-Harith and Mu'adh ibn Mu'adh. Then a report was given from Abu al-Darda' that he would ask forgiveness in his prostration for seventy of his brothers, naming them by their fathers' names.",
          ],
        },
        {
          title: "His judgeship and his death",
          paragraphs: [
            "Ibn Sa'd said: he was trustworthy. He was appointed judge of Basra by Harun, the Commander of the Faithful, then dismissed, and he died in Basra in Rabi' al-Akhir of the year 196. His son Ubaydullah said: my father died in the year 196.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abd-al-wahhab-thaqafi": {
    title: "Abd al-Wahhab al-Thaqafi: The Noblest Imam",
    plainLesson: {
      text: "Abd al-Wahhab ibn Abd al-Majid al-Thaqafi al-Basri, Abu Muhammad, was the noblest imam, a memorizer and an authority. He would narrate from other people's books and memorize them, and he spent his income on the people of hadith.",
    },
    lesson: {
      text: "The life of Abd al-Wahhab al-Thaqafi: his lineage, teachers and students, his memory and generosity, what was said about his change, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abd al-Wahhab ibn Abd al-Majid ibn al-Salt ibn Abdillah, son of the Companion al-Hakam ibn Abi al-As al-Thaqafi, al-Basri, Abu Muhammad, the noblest imam, memorizer and authority. al-Hakam was the brother of the governor Uthman ibn Abi al-As, may God be pleased with them both.",
      chapters: [
        {
          title: "His birth, teachers and students",
          paragraphs: [
            "He was born in the year 108 as Ahmad ibn Hanbal said, or in the year 110 as al-Fallas said.",
            "He narrated from Ayyub, Humayd, Yunus ibn Ubayd, Khalid al-Hadhdha', Yahya ibn Sa'id, Hisham ibn Hassan, Malik ibn Dinar, al-Jurayri, Awf and a great many others. Ahmad, Ishaq, Yahya, Ali ibn al-Madini, al-Fallas, Bundar, Qutayba, Muhammad ibn al-Muthanna, Nasr ibn Ali and a great many others narrated from him.",
          ],
        },
        {
          title: "His memory and his book",
          paragraphs: [
            "al-Harith al-Naqqal reported from Ibn Mahdi: four whose case in hadith is the same: Jarir, Mu'tamir, Abd al-Wahhab al-Thaqafi and Abd al-A'la al-Sami. They used to narrate from other people's books and memorize them to that degree.",
            "Ali ibn al-Madini said: there is no book in the world from Yahya sounder than the book of Abd al-Wahhab, and every book from Yahya is checked against it.",
          ],
        },
        {
          title: "His generosity to the people of hadith",
          paragraphs: [
            "Amr ibn Ali said: the income of Abd al-Wahhab ibn Abd al-Majid each year was between forty and fifty thousand, and when the year came to an end nothing of it was left. He spent it on the people of hadith.",
          ],
        },
        {
          title: "What was said about his change, and his death",
          paragraphs: [
            "Ibn Ma'in said: trustworthy, he became confused late in life. Uqba ibn Mukram said: he became confused three or four years before his death. Ibn Sa'd said: he was trustworthy but with some weakness. Abu Dawud and al-Uqayli said: he changed.",
            "al-Dhahabi said: but his change did not harm him, for he did not narrate anything during the time of the change. al-Uqayli reported from Abu Dawud that people were kept from him when he changed.",
            "He died in the year 194, as Ibn Sa'd mentioned.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah23 ---
  "abu-muawiya-darir": {
    title: "Abu Mu'awiya the Blind: Most Knowledgeable of al-A'mash's Hadith",
    plainLesson: {
      text: "Muhammad ibn Khazim, Abu Mu'awiya al-Sa'di al-Kufi, the blind, was an imam, a memorizer and an authority. He lost his sight as a child and kept company with al-A'mash for twenty years. Ahmad ibn Hanbal preferred him to Jarir in the hadith of al-A'mash.",
    },
    lesson: {
      text: "The life of Abu Mu'awiya the Blind: his blindness and seeking, his companionship with al-A'mash, what the imams said of his accuracy, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Muhammad ibn Khazim, client of the Banu Sa'd ibn Zayd Manat ibn Tamim, the imam, memorizer and authority Abu Mu'awiya al-Sa'di al-Kufi, the blind, one of the great figures. He was born in the year 113, as Ahmad and a group said.",
      chapters: [
        {
          title: "His blindness and his teachers",
          paragraphs: [
            "He went blind at the age of four, and they held a mourning for him, as Abu Dawud said. It is also said that he went blind at the age of eight.",
            "He narrated from Hisham ibn Urwa, Asim al-Ahwal, Yahya ibn Sa'id al-Ansari, al-A'mash, Suhayl, Isma'il ibn Abi Khalid, Dawud ibn Abi Hind, Ubaydullah ibn Umar, Abu Ishaq al-Shaybani, Muhammad ibn Suqa, Layth ibn Abi Sulaym and a great many others.",
            "His son Ibrahim narrated from him, and so did his teachers Ibn Jurayj and al-A'mash, Yahya ibn Sa'id al-Qattan, Ahmad ibn Hanbal, Ibn Ma'in, Ishaq, Abu Kurayb, the two sons of Abu Shayba, Ali ibn al-Madini, Sa'id ibn Mansur, Qutayba and a great many others, the last of them being Ahmad ibn Abd al-Jabbar al-Utaridi.",
          ],
        },
        {
          title: "His companionship with al-A'mash",
          paragraphs: [
            "Abu Zur'a al-Dimashqi reported from Abu Nu'aym that Abu Mu'awiya kept company with al-A'mash for twenty years. Abu Mu'awiya said: the sighted were dependents of mine with al-A'mash.",
            "Jarir ibn Abd al-Hamid said: we would patch up the hadith with al-A'mash and then go out, and no one remembered his hadith better than Abu Mu'awiya.",
            "Shababa mentioned that Abu Mu'awiya came to the gathering of Shu'ba, and Shu'ba asked him about a hadith he had heard from al-A'mash. He said: yes. Shu'ba said: this is the companion of al-A'mash, so know him. Ahmad ibn Umar al-Waki'i said: we have not met anyone more knowledgeable of the hadith of al-A'mash than Abu Mu'awiya.",
            "Ibn Ammar said: I heard Abu Mu'awiya explain his method of narration. Where he said \"he narrated to us,\" it is what he memorized from the mouth of the narrator. Where he said \"so-and-so mentioned,\" it is what he did not memorize from the narrator's mouth, but was read to him from a book, and he memorized and knew it.",
          ],
        },
        {
          title: "What the imams said of his accuracy",
          paragraphs: [
            "Ahmad ibn Hanbal was asked about Abu Mu'awiya and Jarir in al-A'mash, and he preferred Abu Mu'awiya. Abdullah reported from his father that when Abu Mu'awiya was asked about the hadith of al-A'mash he would say: the hadith of al-A'mash has become bitter in my mouth, or more bitter, from how often it has been repeated to me. Then Ahmad said: and outside the hadith of al-A'mash he is unsettled, he does not memorize it well. He said: by God, he was a memorizer of the Quran.",
            "Yahya ibn Ma'in said: he is more reliable than Jarir in al-A'mash, and the most reliable of al-A'mash's students after Sufyan and Shu'ba. He said: Abu Mu'awiya narrated from Ubaydullah some rejected hadiths. It is reported that Waki' said to them that Abu Mu'awiya used to count for them, in al-A'mash's lifetime, one thousand seven hundred hadiths. When this reached him he said: he is right, but I fell ill once and forgot four hundred.",
            "Ali ibn al-Madini said: we wrote down from Abu Mu'awiya from al-A'mash one thousand five hundred hadiths. al-Nasa'i declared him trustworthy, and Ibn Khirash said: truthful, and in al-A'mash trustworthy, and in others there is unsettledness. Ya'qub ibn Shayba said: trustworthy, he sometimes concealed a link in the chain. Ibn Hibban said: he was a memorizer, exact.",
            "The scholars also mentioned that he held the view of Irja'. al-Ijli said: a trustworthy Kufan, he held Irja' and was mild in his words on it. Ya'qub ibn Shayba said: trustworthy, he sometimes concealed a link in the chain, he held Irja', and it is said that Waki' did not attend his funeral for that reason. Abu Dawud said: he was the head of the Murji'a in Kufa. Ibn Hibban said: he was a memorizer, exact, but he was a Murji', and a vile one.",
          ],
        },
        {
          title: "Harun al-Rashid's respect for him, and his death",
          paragraphs: [
            "Harun al-Rashid used to honor and respect Abu Mu'awiya. It is said that he ate with him and washed his hands, and it was al-Rashid himself who poured the water over his hands, and said: do you know, Abu Mu'awiya, who is pouring for you? Then he gave him a great deal of gold.",
            "Ibn Numayr said: he died in the year 194. Ali ibn al-Madini and a group said: he died in the year 195, and some added: in Safar or the beginning of Rabi' al-Awwal.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "saeed-bin-mansur": {
    title: "Sa'id ibn Mansur: Shaykh of the Sanctuary and Author of the Sunan",
    plainLesson: {
      text: "Sa'id ibn Mansur ibn Shu'ba al-Khurasani al-Makki, Abu Uthman, was a memorizer and imam, shaykh of the Sanctuary and author of the Book of Sunan. He heard from Malik, al-Layth, Ibn Uyayna and many others, and he was trustworthy, truthful, one of the vessels of knowledge.",
    },
    lesson: {
      text: "The life of Sa'id ibn Mansur: his travels, teachers and students, the praise of the imams, his collecting and writing, and his death in Mecca.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Sa'id ibn Mansur ibn Shu'ba, the memorizer and imam, shaykh of the Sanctuary, Abu Uthman al-Khurasani al-Marwazi, also called al-Taliqani, then al-Balkhi, then al-Makki who lived beside the Sanctuary, author of the Book of Sunan.",
      chapters: [
        {
          title: "His travels and teachers",
          paragraphs: [
            "He heard in Khurasan, the Hijaz, Iraq, Egypt, Syria and al-Jazira. He heard from Malik ibn Anas, al-Layth ibn Sa'd, Abu Awana, Hushaym, Hammad ibn Zayd, Fudayl ibn Iyad, Isma'il ibn Ayyash, Sufyan ibn Uyayna, Jarir ibn Abd al-Hamid, Sharik the judge, Abu Mu'awiya, Abd al-Aziz ibn Abi Hazim and a great many others.",
          ],
        },
        {
          title: "His students",
          paragraphs: [
            "Ahmad ibn Hanbal, Abu Thawr al-Kalbi, Abu Muhammad al-Darimi, Abu Bakr al-Athram, Abu Dawud, Muslim, Muhammad ibn Yahya al-Dhuhli, Abu Zur'a al-Dimashqi, Abu Hatim al-Razi and a great many others narrated from him. The Book of Sunan was narrated from him by the hadith scholar of Herat, Ahmad ibn Najda ibn al-Uryan.",
          ],
        },
        {
          title: "The praise of the imams",
          paragraphs: [
            "Salama ibn Shabib said: I mentioned Sa'id ibn Mansur to Ahmad ibn Hanbal, and he praised him well and spoke of him with weight. Ahmad said, in what Hanbal reported: Sa'id was a man of merit and truthfulness. Abu Hatim al-Razi said: trustworthy, among the exact and reliable, of those who collected and wrote books.",
            "Harb al-Karmani said: Sa'id ibn Mansur dictated to us about ten thousand hadiths from memory. al-Hakim said: he lived beside the Sanctuary in Mecca and so was named for it, he is the narrator of Sufyan ibn Uyayna, and he has many writings, and his hadith is agreed on in the two Sahihs. al-Dhahabi added that al-Bukhari narrated from him in his Sahih through an intermediary, Yahya ibn Musa Khatt al-Balkhi.",
            "Harb ibn Isma'il said: he wrote books, and he was well off. Ya'qub al-Fasawi said: when he saw a mistake in his book he would not go back from it. al-Dhahabi contrasted that with the case of Yahya ibn Yahya al-Khurasani, who, if he doubted a letter or hesitated, left the whole hadith and did not narrate it.",
          ],
        },
        {
          title: "His death in Mecca",
          paragraphs: [
            "Ibn Sa'd, Abu Dawud, Hatim ibn al-Layth and a group said: he died in Mecca in the year 227, and Ibn Yunus added: in Ramadan. Abu Zur'a al-Dimashqi said: in the year 226, and al-Dhahabi held the first to be correct, and said that Musa ibn Harun misread it and said: in the year 229. al-Dhahabi said: he was eighty years old or more.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abd-al-wahhab-bin-ata": {
    title: "Abd al-Wahhab ibn Ata' al-Khaffaf: The Worshipper Who Wept",
    plainLesson: {
      text: "Abd al-Wahhab ibn Ata' al-Khaffaf al-Basri, Abu Nasr, was a truthful imam, a worshipper and a hadith scholar. He kept company with Sa'id ibn Abi Aruba and narrated much from him, and he was among the people who wept most.",
    },
    lesson: {
      text: "The life of Abd al-Wahhab ibn Ata': his teachers and students, his companionship with Ibn Abi Aruba, his weeping, what was said about his accuracy, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abd al-Wahhab ibn Ata', the truthful imam, worshipper and hadith scholar, Abu Nasr al-Basri al-Khaffaf, client of the Banu Ijl. He lived in Baghdad and narrated there.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Humayd al-Tawil, Sa'id al-Jurayri, Sulayman al-Taymi, Ibn Awn, Khalid al-Hadhdha', Thawr ibn Yazid and Sa'id ibn Abi Aruba, from whom he narrated much, and from Abu Amr ibn al-Ala', whose reading he narrated. Ahmad ibn Jubayr al-Antaki and Khalaf ibn Hisham took the recitation from him.",
            "Ahmad ibn Hanbal, Amr al-Naqid, al-Hasan ibn Muhammad al-Za'farani, Abbas al-Duri, al-Harith ibn Abi Usama and a great many others narrated from him.",
          ],
        },
        {
          title: "His companionship with Ibn Abi Aruba",
          paragraphs: [
            "Ibn Sa'd said: he had a great deal of hadith, he kept company with Ibn Abi Aruba and was known for his companionship. Ahmad ibn Hanbal said: Abd al-Wahhab used to read the writings of Sa'id aloud in his presence. Ahmad said, in al-Athram's report: Abd al-Wahhab was knowledgeable of Sa'id. Yahya ibn Ja'far said: it has reached us that he was Sa'id's repeater of dictation, and that he was among the people who wept most.",
          ],
        },
        {
          title: "His worship and what the imams said of him",
          paragraphs: [
            "It is reported that he was a righteous servant who wept much. Yahya ibn Ma'in and al-Daraqutni and others declared him trustworthy, and Yahya al-Qattan thought well of him. Abu Hatim said: his hadith is written down. Abu Zur'a said: he is better than Ali ibn Asim.",
            "al-Bukhari said: not strong. al-Maymuni reported from Ahmad that he said: weak in hadith, unsettled. al-Dhahabi said: his hadith is at the level of hasan. He mentioned that he narrated two hadiths from Thawr that are not from his hadith, and that one of them is the hadith of the Prophet's supplication for al-Abbas, that God take care of his children after him, which al-Tirmidhi graded hasan.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died at the end of the year 204, as al-Dhahabi mentioned.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah24 ---
  "musaddad-bin-musarhad": {
    title: "Musaddad ibn Musarhad: Author of the Musnad",
    plainLesson: {
      text: "Musaddad ibn Musarhad al-Asadi al-Basri, Abu al-Hasan, was an imam, a memorizer and an authority, one of the great figures of hadith. al-Bukhari and Abu Dawud narrated from him, and Ibn Ma'in said of him: trustworthy, trustworthy.",
    },
    lesson: {
      text: "The life of Musaddad: his teachers and students, the praise of the imams, his Musnad, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Musaddad ibn Musarhad ibn Musarbal, the imam, memorizer and authority Abu al-Hasan al-Asadi al-Basri, one of the great figures of hadith. He was born around the year 150.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Juwayriya ibn Asma', Mahdi ibn Maymun, Hammad ibn Zayd, Abu Awana, Abu al-Ahwas, Hushaym, Abd al-Warith, Yazid ibn Zurai', Mu'tamir, Sufyan ibn Uyayna, Fudayl ibn Iyad, Yahya al-Qattan, Isa ibn Yunus, Waki' and a great many others. He was among the reliable imams.",
            "al-Bukhari, Abu Dawud, Muhammad ibn Yahya, his son Yahya, Abu Zur'a, Abu Hatim, Ya'qub al-Fasawi, Mu'adh ibn al-Muthanna, Isma'il the judge, his brother Hammad ibn Ishaq and many others narrated from him.",
          ],
        },
        {
          title: "The praise of the imams",
          paragraphs: [
            "Yahya ibn Ma'in reported from Yahya al-Qattan: if you came to Musaddad and narrated to him in his house, he would deserve it. Ahmad ibn Hanbal said: Musaddad is truthful, so what you have written down from him, do not go back to. al-Maymuni said: I asked Abu Abdillah to write me a letter to Musaddad, and he wrote it for me and said: a fine shaykh, may God keep him well.",
            "Ibn Ma'in said: truthful, and he said to Ja'far ibn Abi Uthman when he asked from whom to write in Basra: write from Musaddad, for he is trustworthy, trustworthy. al-Nasa'i, Abu Hatim and al-Ijli declared him trustworthy.",
            "al-Ijli said: he would dictate to me until I grew weary, and he would say: Abu al-Hasan, write this hadith, and after my weariness he would dictate fifty or sixty hadiths. Abu Hatim al-Razi said of a hadith of Musaddad from Yahya al-Qattan from Ubaydullah from Nafi' from Ibn Umar: it is like gold coins.",
          ],
        },
        {
          title: "His Musnad and his lineage",
          paragraphs: [
            "al-Dhahabi said: Musaddad has a Musnad in one volume narrated from him by Mu'adh ibn al-Muthanna, and another small Musnad narrated from him by Abu Khalifa, and a part of his Musnad reached me.",
            "al-Dhahabi cited a long, rejected chain of ancestors for Musaddad that Mansur al-Khalidi narrated from Ibrahim ibn Musaddad, and said: I think it was fabricated, and Mansur is not relied on. He mentioned the disagreement over the name of his grandfather, and al-Bukhari in his History added nothing to the mention of Musarbal and Mar'abil.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "al-Bukhari said: he died in the year 228, and Ibn Sa'd and a group also dated it so, and they did not specify the month. All of the six books' authors narrated from him except Muslim and Ibn Majah.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-darawardi": {
    title: "al-Darawardi: Hadith Scholar of Medina",
    plainLesson: {
      text: "Abd al-Aziz ibn Muhammad ibn Ubayd al-Juhani al-Madani al-Darawardi, Abu Muhammad, was a knowledgeable imam and hadith scholar. Shu'ba and al-Thawri, who were older than he, narrated from him, and some of the imams spoke against his memory.",
    },
    lesson: {
      text: "The life of al-Darawardi: his name, teachers and students, what the imams said of his memory and his book, and his death in Medina.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Abd al-Aziz ibn Muhammad ibn Ubayd, the knowledgeable imam and hadith scholar Abu Muhammad al-Juhani, client of the tribe, al-Madani al-Darawardi. It was said that his origin was from Daraward, a village in Khurasan, and Ahmad ibn Salih mentioned that he was from the people of Isfahan and settled in Medina.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He narrated from Safwan ibn Sulaym, Yazid ibn al-Had, Abu Hazim al-A'raj, Thawr ibn Zayd, al-Ala' ibn Abd al-Rahman, Amr ibn Abi Amr, Suhayl ibn Abi Salih, Sharik ibn Abi Namir, Ja'far al-Sadiq and a group.",
            "Shu'ba and al-Thawri, who were older than he, narrated from him, and so did Ishaq ibn Rahawayh, Ya'qub al-Dawraqi, Ali ibn Khashram, Ahmad ibn Abda and a great many others.",
          ],
        },
        {
          title: "Praise of him",
          paragraphs: [
            "Ma'n ibn Isa said: al-Darawardi would be fit to be Commander of the Faithful. Yahya ibn Ma'in said: he is more reliable than Fulayh ibn Sulayman.",
          ],
        },
        {
          title: "What was said about his memory",
          paragraphs: [
            "Abu Zur'a said: poor in memory. al-Fallas said: Ibn Mahdi narrated one hadith from him. al-Athram reported that Ahmad ibn Hanbal rejected a hadith of his about the turban of the Prophet and said: this is only a statement of a Companion. Ahmad said: when al-Darawardi narrated from memory he erred, and when he narrated from his book, then well. Abu Hatim said: he is not used as proof.",
            "al-Dhahabi said: his hadith is in the six books, but al-Bukhari narrated from him paired with another shaykh, and in any case his hadith does not fall below the rank of hasan.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "al-Darawardi died in Medina in the year 187.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "sulayman-bin-dawud-hashimi": {
    title: "Sulayman ibn Dawud al-Hashimi: A Sage Among the Imams of Hadith",
    plainLesson: {
      text: "Sulayman ibn Dawud ibn Ali al-Hashimi al-Abbasi, Abu Ayyub, was an accomplished imam among the great imams. al-Shafi'i said: I have not seen anyone more sensible than Ahmad ibn Hanbal and Sulayman ibn Dawud al-Hashimi.",
    },
    lesson: {
      text: "The life of Sulayman ibn Dawud al-Hashimi: his lineage, teachers and students, the praise of al-Shafi'i and Ahmad, his intention in hadith, and his death.",
      reference: "The sources are listed at the end of the lesson",
    },
    lecture: {
      intro: "Sulayman ibn Dawud ibn the Amir Dawud ibn Ali ibn Abdillah ibn al-Abbas, the accomplished and noble imam Abu Ayyub al-Hashimi al-Abbasi, one of the great imams.",
      chapters: [
        {
          title: "His teachers and students",
          paragraphs: [
            "He heard from Ibrahim ibn Sa'd, Isma'il ibn Ja'far, Abthar ibn al-Qasim, Abd al-Rahman ibn Abi al-Zinad, Sufyan ibn Uyayna, Hushaym and their generation.",
            "Ahmad ibn Hanbal, Muhammad ibn Abd al-Rahim Sa'iqa, Abbas al-Duri, Ibrahim al-Harbi, al-Harith ibn Abi Usama, Abu Muslim al-Kajji and others narrated from him.",
          ],
        },
        {
          title: "The praise of al-Shafi'i and the imams",
          paragraphs: [
            "al-Za'farani reported from al-Shafi'i: I have not seen anyone more sensible than these two men: Ahmad ibn Hanbal and Sulayman ibn Dawud al-Hashimi. al-Nasa'i and others said: trustworthy. It is reported from Ahmad ibn Hanbal that he said: he was fit for the caliphate.",
            "al-Dhahabi pointed to a hadith that Imam Ahmad narrated from Sulayman al-Hashimi from al-Shafi'i.",
          ],
        },
        {
          title: "His intention in hadith",
          paragraphs: [
            "Ibn Wara heard Sulayman al-Hashimi say that he might narrate a single hadith with an intention, and as he went on through part of it his intention would change, since a single hadith needs, to him, several intentions.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Sa'd and Ahmad ibn Zuhayr said: Sulayman died in the year 219. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah3 ---
  "amr-al-as": {
    title: "Amr ibn al-As: Conqueror of Egypt",
    plainLesson: { text: "Amr ibn al-As al-Sahmi al-Qurashi, the shrewd man of Quraysh and conqueror of Egypt. He accepted Islam in 8 AH, the Prophet, peace and blessings be upon him, appointed him over the army of Dhat al-Salasil, and he died in Egypt in the early forties AH." },
    lesson: { text: "The life of Amr ibn al-As: his Islam at the court of al-Najashi, Dhat al-Salasil, the conquest of Egypt, his shrewdness and his counsel at death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amr ibn al-As ibn Wa'il al-Sahmi, the imam Abu Abd Allah, and it is said Abu Muhammad. Al-Dhahabi described him as the shrewd man of Quraysh and the man of the world, a proverb for sharp wit, cunning and resolve. He emigrated to the Prophet, peace and blessings be upon him, as a Muslim in early 8 AH with Khalid ibn al-Walid and Uthman ibn Talha, and the Prophet was glad at their coming.",
      chapters: [
        {
          title: "From polytheism to al-Najashi",
          paragraphs: [
            "Ibn Ishaq reported from Amr that when they returned from the Trench he gathered men of Quraysh and said to them that the affair of Muhammad was rising to a terrible height. He thought they should join al-Najashi: if their people prevailed they would return to them, and if Muhammad prevailed they would be under al-Najashi's hand, which they preferred to being under his.",
            "They carried gifts of leather to al-Najashi and found with him Amr ibn Umayya al-Damri, the envoy of the Prophet, peace and blessings be upon him. Amr asked al-Najashi to hand him over so he could kill him. Al-Najashi grew angry and struck his nose and said: \"Do you ask me to give you the envoy of a man to whom comes the great law that came to Musa?\" Then he advised him to follow the Prophet, peace and blessings be upon him, and he pledged Islam to him.",
            "On the road to Medina he met Khalid ibn al-Walid, who was going to accept Islam, and they arrived together. Amr said to the Prophet, peace and blessings be upon him, that he pledged to him on condition that his earlier sins be forgiven, and the Prophet said to him: \"Pledge, Amr, for Islam wipes out what came before it.\"",
            "Al-Dhahabi gave from Ibn Sa'd another narration from al-Zuhri that differs in the details of the story, then mentioned Amr's saying that he was the most bashful of people before the Messenger of Allah, peace and blessings be upon him, so he never filled his eyes with him nor answered him back.",
          ],
        },
        {
          title: "With the Messenger of Allah, peace and blessings be upon him",
          paragraphs: [
            "Abu Hurayra reported that the Prophet, peace and blessings be upon him, said: \"The two sons of al-As are believers: Amr and Hisham.\" Talha reported that he heard the Prophet say: \"Amr ibn al-As is among the righteous of Quraysh. What a fine household: Abu Abd Allah, Umm Abd Allah and Abd Allah.\"",
            "The Prophet, peace and blessings be upon him, sent him as commander of the army of Dhat al-Salasil, with Abu Bakr and Umar among them. A severe cold struck them and he forbade them to light a fire. When they came back they complained of him, and he said that he feared the enemy would see how few they were, and that pleased the Prophet, peace and blessings be upon him. Abu Bakr said to Umar: \"Leave him, for the Messenger of Allah appointed him only for his knowledge of war.\"",
            "On this expedition he had a wet dream on a cold night, so he washed his private parts, performed ablution for prayer and led them in prayer. When they came back to the Prophet, peace and blessings be upon him, they told him that Amr had led them in prayer while in a state of major impurity. He asked Amr, who told him what he had met of the cold and said: \"Allah said: and kill not one another, and had I bathed, I would have died.\" The Prophet, peace and blessings be upon him, laughed.",
            "Amr said: \"Since we accepted Islam, the Messenger of Allah, peace and blessings be upon him, has not made any of his Companions equal to me and Khalid in his wars.\" The Prophet said to him: \"What a fine thing is good wealth for a righteous man.\"",
          ],
        },
        {
          title: "The conquest of Egypt",
          paragraphs: [
            "Amr witnessed Yarmuk and fought well in it. Umar appointed him over Palestine and Jordan, then he marched to Egypt and conquered it, and Umar sent al-Zubayr to reinforce him.",
            "Ibn Lahi'a said that he conquered Alexandria in 21 AH, and it broke the treaty in 25 AH. Khalifa said that he conquered Tripoli in the west in 24 AH, and it is said 23 AH.",
            "It is reported that he went out to Alexandria and one of its great men asked to speak with him. Amr went out to him and explained the state of the Arabs before Islam and after it, and said that whoever holds to the command of his Prophet will be fought by no one without prevailing over them. His interlocutor mentioned that the nations before them had abandoned the command of the prophets and grown weak.",
            "Muhammad ibn Sallam al-Jumahi said that when Umar saw a man stammering in his speech he would say: \"The Creator of this man and the Creator of Amr ibn al-As is one.\" He said: \"It is not fitting for Abu Abd Allah to walk the earth except as an emir.\"",
          ],
        },
        {
          title: "Shrewdness and sayings",
          paragraphs: [
            "Al-Sha'bi said: \"The shrewd men of the Arabs are four: Mu'awiya, Amr, al-Mughira and Ziyad. Mu'awiya for deliberation and forbearance, Amr for hard problems, al-Mughira for quick response, and Ziyad for matters small and great.\"",
            "Qabisa ibn Jabir said: \"I accompanied Amr ibn al-As and I never saw a man clearer or purer in judgment than he, nor a more generous companion, nor one whose inner self was more like his outer.\"",
            "Among his sayings: \"I do not tire of my garment while it suffices me, nor of my wife while I treat her well, nor of my mount while it carries me. Boredom is a bad trait.\" He said: \"The wise man is not one who knows good from evil, but one who knows the better of two evils.\"",
            "He described the regions and said that the people of the Hijaz are quickest to trial and least able in it, and that the people of Iraq are the keenest of people for knowledge and the farthest from it.",
            "Al-Dhahabi said that he was among the men of Quraysh in judgment, shrewdness, resolve and insight in wars, and that had it not been for his love of the world and his entering into certain affairs he would have been fit for the caliphate. He mentioned that he was a poet of fine verse.",
          ],
        },
        {
          title: "His counsel and his death",
          paragraphs: [
            "It is reported from Qatada that when he was dying he ordered his wealth to be measured and they found it great, and he said: \"Who will take it with what is in it? Would that it were dung.\" His son reported that he was greatly distressed at death, and said to him: \"The Messenger of Allah, peace and blessings be upon him, used to bring you near and give you work.\" He said: \"By Allah, I do not know whether it was love or winning of hearts.\"",
            "He said in his supplication: \"O Allah, You commanded us and we left it, You forbade us and we committed it, and nothing suffices us but Your forgiveness.\" He kept saying \"There is no god but Allah\" until his soul departed. In one narration he said: \"O Allah, I am not innocent that I should excuse myself, nor mighty that I should seek help; if Your mercy does not reach me, I will be among the lost.\"",
            "He charged his son to wash him, shroud him, walk with him at a pace between two paces, be behind the funeral, and pour the earth over him gently.",
            "He died in Egypt on the eve of Eid al-Fitr, in 43 AH according to al-Layth and al-Waqidi, and it is said 42 AH. Ibn Numayr and others said 42 AH, and Yahya ibn Bukayr said 43 AH at about a hundred years old. Al-Ijli said his age was ninety-nine, and al-Waqidi reported that he died at seventy. Al-Dhahabi said that al-Haytham's statement that he died in 51 AH is a mistake, and Talha al-Qannad's 58 AH is nothing, and that his age was some eighty-odd years, not reaching ninety. He left great wealth.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ubayy-kab": {
    title: "Ubayy ibn Ka'b: Master of the Reciters",
    plainLesson: { text: "Ubayy ibn Ka'b al-Ansari al-Najjari, Abu al-Mundhir, one of the scribes of revelation and collectors of the Quran in the life of the Prophet, peace and blessings be upon him. He witnessed al-Aqaba and Badr, and the Prophet said of him that he was the best reciter of the community." },
    lesson: { text: "The life of Ubayy ibn Ka'b: the Quran on the tongue of the Prophet, his standing with Umar, his counsels and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ubayy ibn Ka'b ibn Qays al-Ansari al-Najjari, master of the reciters, Abu al-Mundhir, also called Abu al-Tufayl. He witnessed al-Aqaba and Badr, collected the Quran in the life of the Prophet, peace and blessings be upon him, recited it to him, and preserved blessed knowledge from him. He was a leader in knowledge and in action.",
      chapters: [
        {
          title: "The Quran before the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Anas reported that the Prophet, peace and blessings be upon him, said to Ubayy ibn Ka'b: \"Allah has commanded me to recite the Quran to you.\" Ubayy said: \"Did Allah name me to you?\" He said: \"Yes.\" He said: \"And I was mentioned before the Lord of the worlds?\" He said: \"Yes,\" and his eyes filled with tears.",
            "The Prophet, peace and blessings be upon him, asked him about the greatest verse in the Book of Allah, and Ubayy said: \"Ayat al-Kursi.\" The Prophet struck him on the chest and said: \"May knowledge delight you, Abu al-Mundhir.\"",
            "Anas said: \"The Quran was collected in the time of the Messenger of Allah, peace and blessings be upon him, by four, all of them Ansar: Ubayy ibn Ka'b, Mu'adh ibn Jabal, Zayd ibn Thabit and Abu Zayd.\" The Prophet, peace and blessings be upon him, said: \"The best reciter of my community is Ubayy.\" In the other hadith he ordered that the Quran be learned from four, Ubayy among them.",
            "Umar said: \"The best judge among us is Ali and the best reciter is Ubayy, and we leave some of Ubayy's reading, while he says: 'I will not leave anything I heard from the Messenger of Allah, peace and blessings be upon him.'\"",
          ],
        },
        {
          title: "His standing with Umar",
          paragraphs: [
            "Abu Nadra reported that a man spoke in the presence of Umar and belittled the world, and beside Umar was a man white in clothes, head and beard, who said to him: \"In the world is our provision and our supply for the hereafter, and in it are our deeds by which we are repaid.\" The man asked: \"Who is this, Commander of the Believers?\" He said: \"This is the master of the Muslims, Ubayy ibn Ka'b.\"",
            "Umar gave a sermon at al-Jabiya and said: \"Whoever wants to ask about the Quran, let him go to Ubayy ibn Ka'b, whoever wants to ask about the laws of inheritance, let him go to Zayd, whoever wants to ask about jurisprudence, let him go to Mu'adh, and whoever wants to ask about wealth, let him come to me.\"",
            "Umar honored Ubayy, showed him courtesy and took cases to him for judgment. Ubayy once said to him: \"Why do you not employ me?\" He said: \"I dislike that your religion be soiled.\"",
            "Umar gathered the people behind Ubayy ibn Ka'b for the night prayer in Ramadan, and he led them in prayer, as in Sunan Abi Dawud.",
            "He had some sharpness. Zirr ibn Hubaysh said: \"Ubayy had some sharpness.\" Al-Dhahabi traced this a little to the fever that stayed with him: he asked the Prophet, peace and blessings be upon him, about the reward of fever and he said: \"Good deeds keep running for its owner.\" So he prayed that a fever stay with him that would not prevent him from going out in the cause of Allah, and after that he never spent an evening without fever.",
          ],
        },
        {
          title: "His counsels",
          paragraphs: [
            "A man said to him: \"Advise me.\" He said: \"Take the Book of Allah as your imam and be content with it as judge and arbiter, for it is what your Messenger left as successor among you, an intercessor who is obeyed and a witness who is not accused. In it is mention of you and of those before you, the judgment between you, and news of you and of what comes after you.\"",
            "He was asked about the saying of Allah the Most High in Surat al-An'am, \"Say: He is able to send punishment upon you from above you,\" and he said that these are four, all of them to occur. Two of them passed twenty-five years after the Messenger of Allah, and the swallowing up of the earth and the stoning remain.",
            "Masruq asked him about something and he said: \"Has it happened yet?\" I said: \"No.\" He said: \"Then spare us until it happens, and when it does we will exert our judgment for you.\"",
            "Ibn Abbas reported that he was on a journey with Umar at the rear of the people with Ubayy, when a cloud arose and Ubayy prayed that Allah turn away its harm, and they were not struck as others were. Ma'mar said: \"Most of the knowledge of Ibn Abbas is from three: Umar, Ali and Ubayy.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "There is disagreement about his death. Al-Waqidi said that his family say he died in 22 AH in Medina, and he heard someone say he died in the caliphate of Uthman in 30 AH, and he said: that is the most reliable of the views with us, because Uthman ordered him to collect the Quran. Al-Dhahabi said: I do not think Uthman appointed Ubayy for the codex, and had it been so it would have been well known, and the credit would have gone to Ubayy and not Zayd; the apparent view is that he died in the time of Umar. Al-Haytham ibn Adi and others reported his death in 19 AH, and Ibn Numayr, Abu Ubayd and Abu Umar al-Darir said 22 AH, and al-Dhahabi said: the soul inclines to this. Khalifa and al-Fallas said he died in the caliphate of Uthman, and Khalifa once said 32 AH.",
            "Utayy ibn Damra reported that he saw the people of Medina surging in their streets, and it was said to him: \"Today the master of the Muslims, Ubayy ibn Ka'b, died.\"",
            "He has in the Six Books a little over sixty hadiths, and Baqi ibn Makhlad has a hundred and sixty-four.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "saad-ubada": {
    title: "Sa'd ibn Ubada: Master of the Khazraj",
    plainLesson: { text: "Sa'd ibn Ubada ibn Dulaym al-Ansari al-Khazraji al-Sa'idi, Abu Qays, a chief on the night of al-Aqaba and master of the Khazraj, known for generosity. His bowl went around with the Prophet, peace and blessings be upon him." },
    lesson: { text: "The life of Sa'd ibn Ubada: his chieftainship, his generosity, his stands, what happened over the caliphate, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sa'd ibn Ubada ibn Dulaym al-Ansari al-Khazraji al-Sa'idi, Abu Qays, the great, noble chief and master of the Khazraj. He has a few hadiths and died before the age of narration.",
      chapters: [
        {
          title: "The chief and the generous man",
          paragraphs: [
            "Musa ibn Uqba and the group said that he was one of the chiefs on the night of al-Aqaba. Ibn Sa'd said that he was a man of al-Aqaba, a chief, a master and generous.",
            "He was preparing to go out to Badr and went around the houses of the Ansar urging them to go out, then was bitten and stayed behind. The Prophet, peace and blessings be upon him, said: \"If Sa'd did not witness Badr, he was eager for it.\" Abu al-Aswad reported from Urwa that he witnessed Badr, and a group said: he did not witness it. Al-Bukhari said in his History that he witnessed Badr.",
            "Abu al-Tufayl reported that Sa'd and al-Mundhir ibn Amr came to buy provisions for the people of al-Aqaba, and the people of Mecca seized Sa'd and beat him until he was left like a red idol, then Adi ibn Qays al-Sahmi gave him protection when he mentioned that al-As ibn Wa'il used to honor him in Medina.",
            "The banner of the Ansar was with him, as Ibn Abbas reported.",
          ],
        },
        {
          title: "Sa'd's bowl",
          paragraphs: [
            "Ibn Sa'd said that when the Prophet, peace and blessings be upon him, came to Medina, Sa'd would send him every day a bowl of tharid, and Sa'd's bowl went around with the Messenger of Allah, peace and blessings be upon him, among the houses of his wives.",
            "Sa'd used to say: \"O Allah, grant me praise and glory. O Allah, little does not set me right and I do not set right with little.\" He also said: \"Deeds are not set right except with wealth.\"",
            "Ibn Sirin reported that he returned every night to his family with eighty of the People of the Bench to give them supper.",
            "He wrote in the Jahiliyya and was good at swimming and archery, so he was called the Perfect. He and his fathers used to call from their fortresses: \"Whoever loves fat and meat, let him come to the fortress of Dulaym ibn Haritha.\"",
          ],
        },
        {
          title: "His stands with the Prophet, peace and blessings be upon him",
          paragraphs: [
            "When word reached the Prophet, peace and blessings be upon him, of the coming of Abu Sufyan before Badr, he said: \"Advise me.\" Sa'd stood and said: \"If you ordered us, Messenger of Allah, to plunge it into the sea, we would plunge it, and if you ordered us to strike its flanks to Birk al-Ghimad, we would do it.\"",
            "He was jealous. The Ansar said of him: \"He is jealous. By Allah, he never married a woman but a virgin.\" When the verse of the accusation was revealed, he asked the Prophet, peace and blessings be upon him, to understand its matter and said that he knew it was the truth from Allah.",
            "In the hadith of the slander, A'isha, may Allah be pleased with her, mentioned that before that he had been a righteous man but zeal had carried him away. Al-Dhahabi pointed to a difficulty in naming the man in that story, because Sa'd ibn Mu'adh had already died by then, so its details are not affirmed.",
          ],
        },
        {
          title: "After the death of the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Al-Dhahabi said that he was a noble king who was obeyed, and the Ansar gathered around him on the day the Prophet, peace and blessings be upon him, died to pledge allegiance to him, while he was feverish, until Abu Bakr and the group came and turned them from their view.",
            "Al-Waqidi reported from al-Siddiq that he called him to the pledge and he held back, and Bashir ibn Sa'd said to Abu Bakr not to stir him while the matter stood firm, because he was a man alone, so Abu Bakr left him. Al-Dhahabi mentioned that the chain of this narration is questionable, so what is in it is not affirmed.",
            "Then he moved to Syria and died in Hawran, and it is said otherwise about the place.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "They differed on the year of his death. Abu Ubayd said 14 AH, Yahya ibn Bukayr and Ibn A'isha said 16 AH, al-Mada'ini reported that he died in the caliphate of Abu Bakr, and Sa'd ibn Abd al-Aziz said that he died when Busra was conquered. Some of his children said that he died two and a half years into the caliphate of Umar.",
            "Ibn Sirin reported that Sa'd urinated standing and died, and said that he felt something creeping. Al-Dhahabi mentioned other reports of his death, among them that he was killed in Syria and the jinn shot him in Hawran, and he did not comment on them.",
            "He has two hadiths with Abu Dawud and al-Nasa'i, and Sa'id ibn al-Musayyab narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ubada-samit": {
    title: "Ubada ibn al-Samit: Enjoiner of Good",
    plainLesson: { text: "Ubada ibn al-Samit al-Ansari al-Khazraji, Abu al-Walid, one of the chiefs on the night of al-Aqaba and a leading man of Badr. Umar sent him as a teacher to Syria, and he was known for speaking the truth." },
    lesson: { text: "The life of Ubada ibn al-Samit: his chieftainship, his teaching in Syria, his speaking of the truth, his asceticism and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ubada ibn al-Samit ibn Qays al-Ansari al-Khazraji, the imam and model, Abu al-Walid, one of the chiefs on the night of al-Aqaba and a leading man of Badr. He witnessed all the battles with the Messenger of Allah, peace and blessings be upon him, and settled in Jerusalem.",
      chapters: [
        {
          title: "Al-Aqaba and the battles",
          paragraphs: [
            "Ibn Ishaq said in naming those who witnessed the first al-Aqaba that Ubada ibn al-Samit witnessed all the battles with the Messenger of Allah, peace and blessings be upon him.",
            "Al-Sunabihi reported from him that he was alone with the Prophet, peace and blessings be upon him, and asked which of his Companions was dearest to him so that he might love him, and he said: \"Keep it hidden from me while I live: Abu Bakr al-Siddiq, then Umar, then Ali.\" Then he mentioned a group of Companions, among them Ubada himself, then a company of the freed slaves.",
            "Muhammad ibn Ka'b al-Qurazi said that Ubada is one of the five Ansar who collected the Quran in the time of the Prophet, peace and blessings be upon him.",
          ],
        },
        {
          title: "Teacher in Syria",
          paragraphs: [
            "When Yazid ibn Abi Sufyan wrote to Umar that the people of Syria were many and needed someone to teach them the Quran and instruct them in religion, Umar said: \"Help me with three.\" So Ubada, Mu'adh and Abu al-Darda went out to Syria, and Umar said to them: \"Begin with Homs, and when you are satisfied with them, let one go to Damascus and another to Palestine.\"",
            "Abu Umama al-Bahili, Anas ibn Malik, Abu Muslim al-Khawlani, Jubayr ibn Nufayr, Abu Idris al-Khawlani and a group narrated from him.",
          ],
        },
        {
          title: "Speaking the truth",
          paragraphs: [
            "Qabisa ibn Dhu'ayb reported that Ubada objected to something of Mu'awiya, and Mu'awiya said to him: \"I will not live in a land with you.\" He left for Medina, and Umar asked him why he had come and he told him, and he said: \"Go back to your place. May Allah make ugly a land in which you and your like are not present. He has no authority over you.\"",
            "His cousin reported that a preacher stood up praising Mu'awiya, and Ubada threw dust into his mouth and said that the Prophet, peace and blessings be upon him, ordered that be done to those who flatter. He said to Mu'awiya: \"You were not with us when we pledged to the Messenger of Allah to hear and obey in our ease and in our hardship, and to stand for the truth wherever we were, fearing in Allah the blame of no blamer.\"",
            "Isma'il ibn Ubayd ibn Rifa'a reported that Mu'awiya wrote to Uthman complaining that Ubada had corrupted Syria for him. Uthman ordered him to return to Medina, and Ubada stood among the people and mentioned that the Prophet, peace and blessings be upon him, said that men would govern their affairs who would make known to them what they deny and deny what they know, so there is no obedience to one who disobeys.",
            "It is reported that a caravan carrying wine passed him in Syria and he slit the skins that were in it. Al-Dhahabi mentioned these narrations with their chains, and there are differences in the details of what passed between him and the governor.",
          ],
        },
        {
          title: "His asceticism and character",
          paragraphs: [
            "Ubada said: \"Do you not see that I rise only with help, and eat only what is soft and warm, and my companion died long ago?\" He said: \"It would not please me to be alone with a woman not lawful to me even if I had all the sun shines upon, for fear that Satan would come and stir him.\"",
            "Uthman ibn Abi al-Atika reported that he passed the village of Dummar and told his servant to cut him a toothstick from a willow on the Barada river, then said to him: \"Go back, for if it is not bought, it will dry out and become firewood that can be bought.\"",
            "He was tall, large and handsome.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died in al-Ramla in 34 AH at the age of seventy-two, and Yahya ibn Bukayr and a group said: he died in 34 AH. Ibn Sa'd said: I heard someone say that he lived until he died in the time of Mu'awiya, in his caliphate. Al-Haytham ibn Adi said he died in 45 AH, and Raja ibn Abi Salama said that his grave is in Jerusalem.",
            "He has six hadiths in al-Bukhari and Muslim; al-Bukhari alone has two and Muslim alone has two.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "adi-hatim": {
    title: "Adi ibn Hatim: Son of the Generous",
    plainLesson: { text: "Adi ibn Hatim al-Ta'i, son of Hatim, the proverb of generosity. He came as a delegate to the Prophet, peace and blessings be upon him, in 7 AH and stood firm in Islam on the day of the apostasy." },
    lesson: { text: "The life of Adi ibn Hatim: his delegation to the Prophet, the Prophet's words to him, his firmness in Islam, his worship and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Adi ibn Hatim ibn Abd Allah al-Ta'i, the noble emir Abu Wahb and Abu Tarif, Companion of the Prophet, peace and blessings be upon him, son of Hatim of Tayy whose generosity is a proverb. He came as a delegate to the Prophet in mid 7 AH, and he honored and respected him.",
      chapters: [
        {
          title: "His delegation to the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Adi reported that he disliked the sending of the Prophet, peace and blessings be upon him, then was in the land of the Romans and said: \"If I came to this man, and he is truthful, I will follow him.\" When he came to Medina the people looked at him, and the Prophet said to him: \"Adi, accept Islam and you will be safe.\"",
            "He said: \"I have a religion.\" The Prophet said: \"I know your religion better than you. Are you not chief of your people? Are you not a Rakusi who takes the fourth of the spoils? That is not lawful for you in your religion.\" Adi was shaken by that.",
            "Then the Prophet, peace and blessings be upon him, said: \"Perhaps what keeps you from accepting Islam is the poverty you see among those around me, and that you see the people united against us. Have you been to al-Hira?\" Then he told him that the woman in her howdah would leave al-Hira without a guide until she circled the House, that the treasures of Khosrow would be opened to them, and that wealth would overflow until a man would find no one to accept his charity.",
            "Adi said: \"I have seen two, and I swear by Allah the third will come,\" meaning the overflow of wealth.",
          ],
        },
        {
          title: "Firmness and prayer",
          paragraphs: [
            "Qays ibn Abi Hazim reported that Adi came to Umar, who said: \"Do you not know me?\" He said: \"I know you. You stayed firm when they disbelieved, you were faithful when they betrayed, and you came forward when they turned back.\"",
            "He was one of those who crossed the desert of al-Samawa with Khalid ibn al-Walid to Syria, and Khalid sent him with the fifths to al-Siddiq. He lived in Kufa for a time, then Qarqisiya.",
            "Adi said: \"No time of prayer has come but I longed for it.\" He said: \"Since I accepted Islam, the prayer has never been called but I was in a state of ablution.\"",
          ],
        },
        {
          title: "With Ali and his death",
          paragraphs: [
            "Abu Ubayda said that Adi was over Tayy on the day of Siffin with Ali. Ibn Sirin reported that when Uthman was killed he said: \"Two goats will not butt heads over it,\" then his eye was put out on the day of Siffin, and it was said to him: \"Did you not say two goats will not butt heads over it?\" He said: \"Yes, and many eyes will be put out.\" It is said that his son was killed that day.",
            "Abu Ishaq said: \"I saw Adi, a large one-eyed man, prostrating on a wall about a cubit high.\"",
            "Abu Hatim al-Sijistani said that he lived a hundred and eighty years, Ibn al-Kalbi said that he died in 67 AH at a hundred and twenty years, Ibn Sa'd said 68 AH, and it is said 66 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah4 ---
  "ammar-yasir": {
    title: "Ammar ibn Yasir: The Pure and Purified",
    plainLesson: { text: "Ammar ibn Yasir al-Ansi, Abu al-Yaqzan, one of the first forerunners and a leading man of Badr. He was tortured for Allah's sake with his parents, Umar made him governor of Kufa, and he was martyred at Siffin in 37 AH." },
    lesson: { text: "The life of Ammar ibn Yasir: his Islam and torture, his standing with the Prophet, his governorship of Kufa, his character and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ammar ibn Yasir ibn Amir al-Ansi al-Makki, client of Banu Makhzum, the great imam Abu al-Yaqzan, one of the first forerunners and leading men of Badr. His mother Sumayya was a freedwoman of Banu Makhzum and one of the great women Companions. He has a number of hadiths, five of them in the two Sahihs.",
      chapters: [
        {
          title: "Among the first to declare his Islam",
          paragraphs: [
            "Ibn Sa'd said that his father Yasir came from Yemen to Mecca looking for a brother of his, stayed and made an alliance with Abu Hudhayfa ibn al-Mughira, who married him to a slave woman of his named Sumayya. She bore Ammar and Abu Hudhayfa freed him. When Allah brought Islam, Ammar, his parents and his brother Abd Allah accepted it.",
            "Ibn Mas'ud reported that the first to declare their Islam were seven: the Messenger of Allah, peace and blessings be upon him, Abu Bakr, Ammar, his mother Sumayya, Suhayb, Bilal and al-Miqdad. Allah protected His Messenger through his uncle and Abu Bakr through his people, but as for the others, the polytheists put iron coats of mail on them and bound them in the sun.",
            "His mother Sumayya was the first martyr in Islam, as Mujahid reported: Abu Jahl stabbed her with his spear and killed her.",
            "Uthman, may Allah be pleased with him, said that he came with the Prophet, peace and blessings be upon him, to Ammar, his mother and his father while they were being tortured, and Yasir said to the Prophet: \"Is it always like this?\" The Prophet said: \"Be patient,\" then said: \"O Allah, forgive the family of Yasir.\" In another narration he said: \"Patience, family of Yasir, for your appointment is Paradise.\" Al-Dhahabi pointed to some break or weakness in some of these chains.",
          ],
        },
        {
          title: "The torture and the concession",
          paragraphs: [
            "Abu Ubayda ibn Muhammad ibn Ammar reported from his father that the polytheists seized Ammar and did not release him until he had said something against the Messenger of Allah, peace and blessings be upon him, and spoke well of their gods. When he came to the Prophet, he said: \"What is behind you?\" He said: \"Evil, Messenger of Allah. By Allah, they did not leave me until I had said something against you and spoken well of their gods.\" He said: \"How do you find your heart?\" He said: \"Content with faith.\" He said: \"If they return, then return.\"",
            "Qatada said that the saying of Allah the Most High in Surat al-Nahl, \"save him who is forced thereto and whose heart is still content with the Faith,\" was revealed about Ammar.",
            "Umar ibn al-Hakam said that Ammar was tortured until he did not know what he was saying, and so was Suhayb, and about them was revealed the verse of emigration in Surat al-Nahl, \"And those who became fugitives for the cause of Allah after they had been oppressed.\"",
          ],
        },
        {
          title: "His standing with the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Ali, may Allah be pleased with him, said that Ammar asked permission to enter on the Prophet, peace and blessings be upon him, and he said: \"Who is this?\" He said: \"Ammar.\" He said: \"Welcome to the pure and purified.\" The Prophet said: \"Ammar is filled with faith to the tips of his bones.\"",
            "Khalid ibn al-Walid reported that there was some talk between him and Ammar and he was harsh to him, and Ammar complained of him to the Prophet, peace and blessings be upon him, who said: \"Whoever shows enmity to Ammar, Allah shows enmity to him, and whoever hates Ammar, Allah hates him.\" Khalid said: \"I went out and nothing was dearer to me than Ammar's pleasure, so I met him and he was pleased.\"",
            "When the Prophet's Mosque was being built, the people carried one brick at a time and Ammar carried two at a time, and it is reported that the Prophet began to brush the dust from his head.",
            "It is reported from Ibn Mas'ud from the Prophet, peace and blessings be upon him, that the son of Sumayya was never given a choice between two matters but he chose the easier of them, and in a narration from A'isha: \"but he chose the more rightly guided.\" Abu al-Darda said to Alqama: \"Is there not among you the one whom Allah protected from Satan on the tongue of His Prophet?\" meaning Ammar.",
          ],
        },
        {
          title: "Governorship, knowledge and character",
          paragraphs: [
            "Umar wrote to the people of Kufa: \"I have sent to you Ammar ibn Yasir as emir and Ibn Mas'ud as teacher and minister. They are among the noble Companions of Muhammad from the people of Badr, so hear and obey them and follow them. I have preferred you with Ibn Umm Abd over myself.\"",
            "When Umar removed him he said to him: \"Does our removing you distress you?\" He said: \"If you say that, it distressed me when you appointed me and it distressed me when you removed me.\"",
            "Abd Allah ibn Abi al-Hudhayl said: \"I saw Ammar buy fodder for a dirham and carry it on his back while he was emir of Kufa.\"",
            "He was asked about a question and said: \"Has this happened yet?\" They said: \"No.\" He said: \"Then leave us until it does, and when it does we will take it on for you.\"",
            "Abu Nawfal ibn Abi Aqrab said: \"Ammar spoke little and was silent long, and most of his words were: 'I seek refuge with the Merciful from trial, I seek refuge with the Merciful from trial.'\"",
            "Ammar said: \"Three things, whoever has them has completed faith: spending from poverty, being fair to yourself, and spreading greeting to the world.\" He used to recite Surat Ya Sin on the pulpit on Friday.",
          ],
        },
        {
          title: "In war and courage",
          paragraphs: [
            "Ibn Umar reported that he saw Ammar at al-Yamama on a rock, looking out and crying: \"Company of Muslims, do you flee from Paradise? I am Ammar ibn Yasir, come to me.\" He said: \"And I looked at his ear, which had been cut off and was dangling, while he fought most fiercely.\"",
            "At Nihawand the people of Kufa reinforced the people of Basra, with Ammar over them, and they were victorious. Some of the people of Basra wanted not to share the spoils with them, and a man of them said something to Ammar hinting at his cut ear. He said: \"You insult the best of my ears, for it was struck with the Messenger of Allah.\" So Umar wrote that the spoils belong to whoever witnessed the battle.",
          ],
        },
        {
          title: "His martyrdom",
          paragraphs: [
            "Abu Asim said that he lived ninety-three years. Abd Allah ibn Salama reported that he saw him at Siffin, an old man, brown and tall, with the spear trembling in his hand, and he said: \"By the One in whose hand is my soul, I fought with this banner with the Messenger of Allah three times, and this is the fourth.\"",
            "Abu al-Bakhtari reported that he asked for a drink of milk at Siffin and drank, then said that the Prophet, peace and blessings be upon him, had told him that the last drink he would drink of the world would be a drink of milk, then he went forward and was killed. It is reported that he said: \"Today we meet our beloved Muhammad.\"",
            "It is established from the Prophet, peace and blessings be upon him, that he said to Ammar that the rebellious group would kill him. Al-Dhahabi said: \"There are reports on this from a number of the Companions, so it is mutawatir.\" Ahmad ibn Hanbal was asked about this and said: \"There is more than one sound hadith on it from the Prophet,\" and disliked to say more than that. So we content ourselves with what is established of the hadith and of Ammar's merit.",
            "He willed that he be buried in his clothes, for he was a man who would plead his case. The battle of Siffin was in 37 AH.",
            "Ibn Umar said: \"I know of no one who went out in the trial seeking Allah except Ammar.\" May Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdullah-salam": {
    title: "Abd Allah ibn Salam: The Rabbi of the Jews Who Accepted Islam",
    plainLesson: { text: "Abd Allah ibn Salam al-Isra'ili, ally of the Ansar, one of the rabbis of the Jews, who accepted Islam when the Prophet, peace and blessings be upon him, came to Medina. The Prophet testified that he would enter Paradise, and he died in 43 AH." },
    lesson: { text: "The life of Abd Allah ibn Salam: his Islam, the Prophet's testimony for him, his dream, his humility and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Salam ibn al-Harith, the imam and rabbi to whom Paradise was testified, Abu al-Harith al-Isra'ili, ally of the Ansar, one of the close Companions of the Prophet, peace and blessings be upon him. His name was al-Husayn and the Prophet changed it to Abd Allah. He was one of the rabbis of the Jews, and Ibn Sa'd said that he was of the descendants of Yusuf ibn Ya'qub, peace be upon them.",
      chapters: [
        {
          title: "His Islam",
          paragraphs: [
            "Zurara ibn Awfa reported from him that he said: \"When the Prophet, peace and blessings be upon him, came to Medina the people rushed to him and I was among those who rushed. When I saw him I knew that his face was not the face of a liar. The first thing I heard him say was: 'People, spread the greeting of peace, feed food, keep the ties of kinship, and pray at night while people sleep, and you will enter Paradise in peace.'\"",
            "Anas reported that he was in a palm grove of his gathering fruit when he heard of the arrival of the Prophet, peace and blessings be upon him. He hurried before putting down what he was gathering, listened to him, then returned to his family, then came and said: \"I testify that you are the Messenger of Allah and that you have come with the truth.\"",
            "He asked the Prophet, peace and blessings be upon him, about three things only a prophet knows: what is the first sign of the Hour, what is the first food the people of Paradise eat, and from what does a child resemble its father and its mother. The Prophet answered him with what Jibril had told him, and he said: \"I testify that you are the Messenger of Allah.\"",
            "Then he said: \"The Jews are a slanderous people, and if they learn of my Islam they will slander me.\" The Prophet sent for them and asked them about Ibn Salam among them, and they said: \"Our rabbi and son of our rabbi, our scholar and son of our scholar.\" He said: \"What if he accepts Islam?\" They said: \"Allah forbid.\" Abd Allah came out and testified, and they said: \"The worst of us and son of the worst of us, our ignorant one and son of our ignorant one.\" He said: \"Messenger of Allah, did I not tell you they are a slanderous people?\"",
            "Al-Dhahabi mentioned that the statement of those who said he accepted Islam two years before the death of the Prophet is irregular and rejected, by what is in the Sahih that he accepted Islam at the time of the Hijra and the coming of the Prophet.",
          ],
        },
        {
          title: "The glad tidings of Paradise",
          paragraphs: [
            "Sa'd ibn Abi Waqqas said: \"I did not hear the Messenger of Allah, peace and blessings be upon him, say of anyone that he is of the people of Paradise except Abd Allah ibn Salam.\" He said that about Ibn Salam was revealed the verse of al-Ahqaf: \"and a witness of the Children of Israel hath already testified to the like thereof and hath believed.\"",
            "Sa'd reported that the Prophet, peace and blessings be upon him, said: \"A man of the people of Paradise will enter from this pass,\" and Ibn Salam came.",
            "Mu'adh said at his death: \"Seek knowledge with Abu al-Darda, Salman, Ibn Mas'ud and Abd Allah ibn Salam who accepted Islam, for I heard the Messenger of Allah say that he is the tenth of ten in Paradise.\" Mujahid said: \"'And whosoever hath knowledge of the Scripture,' that is Abd Allah ibn Salam.\"",
            "About him, Tha'laba ibn Sa'ya and Asad ibn Ubayd, as Ibn Abbas reported, were revealed the two verses of Al Imran: \"They are not all alike. Of the People of the Scripture there is a staunch community who recite the revelations of Allah in the night season.\"",
          ],
        },
        {
          title: "His dream and the firm handhold",
          paragraphs: [
            "Qays ibn Ubad reported that a man came into the mosque of Medina with a mark of humility on his face, and the people said: \"This is one of the people of Paradise.\" He prayed two short rak'as, and when he went out Qays followed him and entered his house with him and spoke with him. He said to him: \"Glory be to Allah, no one should say what he does not know. I will tell you that I saw a dream in the time of the Prophet.\"",
            "He saw himself in a green garden in the middle of which was an iron pillar, its base in the earth and its top in the sky, with a handhold at its top, and it was said to him: \"Climb,\" and he climbed until he took the handhold, and it was said to him: \"Hold fast.\" He woke and it was in his hand. He told it to the Prophet, peace and blessings be upon him, who said: \"As for the garden, it is the garden of Islam; as for the pillar, it is the pillar of Islam; as for the handhold, it is the firmest handhold. You will be upon Islam until you die.\" Qays said: \"He was Abd Allah ibn Salam.\"",
            "In the narration of Kharasha ibn al-Hurr he said: \"Paradise belongs to Allah, He admits to it whom He wills,\" and mentioned the dream. Al-Dhahabi said that its chain is strong and the hadith is sound.",
          ],
        },
        {
          title: "His humility and worship",
          paragraphs: [
            "He passed through the market with a bundle of firewood on him, and it was said to him: \"Has Allah not made you rich?\" He said: \"Yes, but I wanted to crush pride. I heard the Messenger of Allah, peace and blessings be upon him, say: 'No one will enter Paradise who has in his heart the weight of a mustard seed of pride.'\"",
            "When he entered the mosque he would greet the Prophet, peace and blessings be upon him, and say: \"O Allah, open for us the doors of Your mercy,\" and when he left he would greet him and seek refuge from Satan.",
            "He said to Abu Burda ibn Abi Musa when he came to him: \"You are in a land of the countryside and you lend to the landowners, and they send you loads of fodder, so do not go near them, for they are fire.\"",
            "He said: \"A group of the Companions of the Messenger of Allah sat and we discussed and said: if we knew which deeds are dearest to Allah we would do them,\" so Allah revealed Surat al-Saff: \"O ye who believe! Why say ye that which ye do not?\"",
            "It is reported that he said to the Prophet that he had read the Quran and the Torah, and he said: \"Read this one night and that one night.\" Al-Dhahabi commented that its chain is weak, and that if it were sound it would be of a Torah not altered, while as for the scrolls in the hands of the People of the Book today, they are not treated with reverence or contempt, but it is said: we believe in Allah, His angels, His books and His messengers.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "They agreed that Ibn Salam died in 43 AH in Medina. Al-Dhahabi said that Ibn Asakir gave his biography in a dozen or so leaves.",
            "Al-Dhahabi mentioned among what reached him that he witnessed the conquest of Jerusalem, and Bishr ibn Shaghaf reported that he witnessed the conquest of Nihawand.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "jarir-abdullah": {
    title: "Jarir ibn Abd Allah: The Yusuf of This Community",
    plainLesson: { text: "Jarir ibn Abd Allah al-Bajali, Abu Amr, one of the leading Companions. He came to the Prophet, peace and blessings be upon him, in 10 AH with his people, pledged to him to give sincere advice to every Muslim, and witnessed al-Qadisiyya." },
    lesson: { text: "The life of Jarir ibn Abd Allah: his coming to the Prophet, the destruction of Dhu al-Khalasa, his beauty and character, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Jarir ibn Abd Allah ibn Jabir al-Bajali al-Qasri, the noble and handsome emir Abu Amr, and it is said Abu Abd Allah, one of the leading Companions. He pledged to the Prophet, peace and blessings be upon him, to give sincere advice to every Muslim.",
      chapters: [
        {
          title: "His coming to the Prophet, peace and blessings be upon him",
          paragraphs: [
            "Al-Waqidi reported that he came to Medina in Ramadan of 10 AH with a hundred and fifty of his people, and the Messenger of Allah, peace and blessings be upon him, said: \"There will appear to you from this pass the best of the people of Yemen, on whose face is the mark of a king.\" Jarir appeared on his mount with his people and they accepted Islam.",
            "Jarir said: \"When I drew near Medina I made my mount kneel, opened my bag, put on my robe, then entered the mosque and the Messenger of Allah was preaching, and the people cast their eyes on me. I said to my neighbor: 'Has the Messenger of Allah mentioned anything of me?' He said: 'Yes, he mentioned you in the best way.'\"",
            "He said: \"The Messenger of Allah never saw me but he smiled in my face.\"",
            "Once he came to the Prophet while he was in a gathering and the people were stingy with their seats and no one made room for him, so the Prophet threw him a cloak and said: \"Take it, Abu Amr, and sit on it.\" He took it to his chest and neck and said: \"May Allah honor you, Messenger of Allah, as you have honored me.\" The Prophet said: \"When the noble man of a people comes to you, honor him.\"",
          ],
        },
        {
          title: "The destruction of Dhu al-Khalasa",
          paragraphs: [
            "Qays reported from Jarir that the Prophet, peace and blessings be upon him, said to him: \"Will you not relieve me of Dhu al-Khalasa?\" It was a house of Khath'am called the Yemeni Kaaba. He said: \"We destroyed it or burned it until we left it like a mangy camel.\"",
            "He sent to the Prophet to give him the good news, and the messenger blessed the horses of Ahmas and its men five times. Jarir said: \"Messenger of Allah, I am a man who does not stay firm on a horse.\" The Prophet put his hand on his chest and said: \"O Allah, make him one who guides and is guided.\" And he set out with a hundred and fifty horsemen of Ahmas.",
          ],
        },
        {
          title: "His beauty and character",
          paragraphs: [
            "Jarir said: \"The delegations of the Arabs used to come to the Messenger of Allah and he would send for me, and I would put on my robe, then come and he would take pride in me.\" The Prophet said to him: \"You are a man whose form Allah has made beautiful, so make your character beautiful.\"",
            "It is reported that Umar saw him bare and said to him: \"Take your cloak.\" Then he said to the people: \"I have not seen a man more handsome than this, except what has reached us of the form of Yusuf.\" In one narration Umar said: \"Jarir is the Yusuf of this community.\"",
            "Umar said in another story: \"May Allah have mercy on you, what a fine master you were in the Jahiliyya and what a fine master you were in Islam.\"",
          ],
        },
        {
          title: "In jihad and governorship",
          paragraphs: [
            "Al-Sha'bi reported that he was on the right wing of Sa'd ibn Abi Waqqas at al-Qadisiyya. Ibrahim al-Nakha'i reported that he saw Jarir urinate, then perform ablution and wipe over his leather socks, and he said: \"I saw the Prophet do it.\" That pleased the people, because Jarir was one of the last to accept Islam.",
            "Al-Haytham ibn Adi said that his eye was lost at Hamadhan when he governed it for Uthman.",
            "He lived in Kufa then Qarqisiya, and Muhammad ibn Umar al-Waqidi said that he remained withdrawn from both parties in the Jazira and its surroundings until he died.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Haytham ibn Adi, Khalifa and Muhammad ibn al-Muthanna said that he died in 51 AH, and Ibn al-Kalbi said 54 AH.",
            "His musnad is about a hundred hadiths counting repetitions. The two Shaykhs agreed on eight hadiths for him, al-Bukhari alone has two and Muslim alone has six.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "qays-saad": {
    title: "Qays ibn Sa'd: The Generous and Shrewd",
    plainLesson: { text: "Qays ibn Sa'd ibn Ubada al-Ansari al-Khazraji, Abu Abd Allah, bearer of the banner of the Prophet, peace and blessings be upon him, in some of his campaigns, known for generosity, shrewdness and tall stature." },
    lesson: { text: "The life of Qays ibn Sa'd: his service to the Prophet, the coastal expedition, his generosity, his shrewdness and his governorship of Egypt.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Qays ibn Sa'd ibn Ubada ibn Dulaym al-Ansari al-Khazraji al-Sa'idi, the striving emir Abu Abd Allah, master of the Khazraj and son of their master, Companion of the Messenger of Allah, peace and blessings be upon him, and son of his Companion. He was large, heavy and tall, small-headed, and had no beard.",
      chapters: [
        {
          title: "With the Messenger of Allah, peace and blessings be upon him",
          paragraphs: [
            "Qays said: \"I accompanied the Prophet, peace and blessings be upon him, ten years.\" Anas said: \"Qays ibn Sa'd was to the Prophet as the chief of police is to the emir.\"",
            "He was bearer of the banner of the Prophet in some of his campaigns, and the Prophet appointed him over the charity.",
            "In the hadith of the whale, it is reported from Jabir that their emir was Qays ibn Sa'd. Al-Dhahabi said: \"What is preserved is that it was Abu Ubayda.\" Abu Salih al-Samman reported that Qays slaughtered several camels for them in that campaign.",
          ],
        },
        {
          title: "The coastal expedition",
          paragraphs: [
            "Al-Waqidi reported that the Prophet, peace and blessings be upon him, sent Abu Ubayda on an expedition of three hundred of the Muhajirun and Ansar to the sea coast, and severe hunger struck them until they were dividing a single date among them.",
            "Qays said: \"Who will buy dates from me for camels, to give me the camels here and I will give him the dates in Medina?\" Umar said: \"How strange is this young man, taking on debt with another's wealth.\" He found a man of Juhayna and bargained with him, and the man said: \"How well I know your lineage, there is a bond of friendship between me and Sa'd.\" He bought from him five camels, each camel for a wasq of dates, and slaughtered them for them on three occasions. On the fourth day his commander forbade him and said: \"You want to ruin your credit, and you have no wealth.\"",
            "When it reached Sa'd what the people had suffered of hunger he said: \"If Qays is as I know him, he will slaughter for the people.\" When Qays came and told his father, he wrote over four orchards to him. It is said that when the Prophet heard of it, he said: \"He is of a house of generosity.\"",
          ],
        },
        {
          title: "Generosity",
          paragraphs: [
            "Yahya ibn Sa'id said: \"Qays ibn Sa'd used to feed the people on his journeys with the Prophet, peace and blessings be upon him, and when what he had ran out he took on debt. He would call every day: 'Come to the meat and tharid.' His father used to call from his fortress: 'Whoever loves fat and meat, let him come.'\"",
            "It is reported that an old woman stood before him and said: \"I complain to you of the scarcity of mice,\" meaning the scarcity of what was in her house. He said: \"How fine this allusion. Fill her house with bread, meat, ghee and dates.\"",
            "Hisham ibn Urwa reported that he sold some property to Mu'awiya for ninety thousand and called out in Medina: \"Whoever wants a loan, let him come,\" and he lent forty thousand. Then he fell ill with an illness in which few visited him, and he asked his wife Qariba, sister of al-Siddiq: \"Why are my visitors few?\" She said: \"Because of the debts.\" He sent to every man his note and said: \"O Allah, grant me wealth and good deeds, for deeds are not set right except with wealth.\"",
            "It is reported that his father Sa'd divided his wealth among his children and went out to Syria and died, and a child was born to him afterward, and Abu Bakr and Umar said to Qays: \"We think you should give back to this one.\" He said: \"I will not change anything Sa'd did, but my share is his.\"",
          ],
        },
        {
          title: "Shrewdness",
          paragraphs: [
            "Abu Rafi' reported from Qays that he said: \"Had I not heard the Messenger of Allah say that scheming and deceit are in the Fire, I would be among the most cunning of this community.\" He also said: \"Were it not for Islam I would have schemed a scheme the Arabs could not bear.\"",
            "From al-Zuhri that they counted him among the shrewd men of the Arabs, and he was a man of judgment.",
            "Ali made him governor of Egypt in 36 AH, and he was resolute, and removed him in 37 AH, as Ibn Yunus mentioned. It is reported that his governorship held firm by shrewdness and stratagem, so the people of Egypt sent nothing to the people of Syria. There are many details in the narrations about this, and they differ, so we limit ourselves to what is agreed of his governorship and his removal.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Waqidi and others said that Qays died at the end of the caliphate of Mu'awiya.",
            "Al-Dhahabi mentioned that he came as a delegate to Mu'awiya, who respected him and gave him wealth, and that he narrated in Kufa, Syria and Egypt. Abd al-Rahman ibn Abi Layla, al-Sha'bi, Urwa and a group narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah5 ---
  "abdullah-amr-as": {
    title: "Abd Allah ibn Amr ibn al-As: The Devout Scholar",
    plainLesson: { text: "Abd Allah ibn Amr ibn al-As al-Sahmi al-Qurashi, one of the scholars and worshippers among the Companions. He wrote down hadith with the permission of the Prophet, peace and blessings be upon him, and about seven hundred hadiths are traced to him." },
    lesson: { text: "The life of Abd Allah ibn Amr: his knowledge and writing, his worship and the Prophet's guidance to him, his wealth and humility, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Amr ibn al-As ibn Wa'il al-Qurashi al-Sahmi, the imam, scholar and devout worshipper, Companion of the Messenger of Allah, peace and blessings be upon him, and son of his Companion, Abu Muhammad, and it is said Abu Abd al-Rahman. His father was older than he by only about eleven years, and he accepted Islam before his father as far as has reached us. It is said his name was al-As and the Prophet changed it to Abd Allah.",
      chapters: [
        {
          title: "Writing from the Prophet, peace and blessings be upon him",
          paragraphs: [
            "He carried a great deal of knowledge from the Prophet, peace and blessings be upon him. What is traced to him reaches seven hundred hadiths; the two Shaykhs agreed on seven for him, al-Bukhari alone has eight and Muslim alone twenty.",
            "He wrote much with the permission of the Prophet, peace and blessings be upon him, and his allowing him to write. Amr ibn Shu'ayb reported from his grandfather Abd Allah that he said: \"Messenger of Allah, may I write what I hear from you?\" He said: \"Yes.\" I said: \"In pleasure and in anger?\" He said: \"Yes, for I say nothing but the truth.\"",
            "Abu Hurayra said: \"No one among the Companions of the Messenger of Allah had more hadith than I, except Abd Allah ibn Amr, for he wrote and I did not write.\"",
            "Mujahid said: \"I went in to Abd Allah ibn Amr and reached for a scroll under his head, and he refused me. I said: 'You refuse me something of your books?' He said: 'This is the truthful scroll, which I heard from the Messenger of Allah with no one between him and me. If the Book of Allah, this scroll and al-Wahit are left to me I do not care what the world loses.'\" Al-Wahit is a great orchard in al-Ta'if.",
            "Al-Dhahabi said that the prohibition of writing was at first so that the Companions' attention would be devoted to the Quran alone and it would be distinguished by writing from all other practices. When the confusion passed, writing knowledge was permitted, then consensus was reached on the permissibility and desirability of writing to record knowledge.",
          ],
        },
        {
          title: "The Quran, worship and ease",
          paragraphs: [
            "Abd Allah said: \"I collected the Quran and recited all of it in a night, and the Messenger of Allah said: 'Recite it in a month.' I said: 'Let me enjoy my strength and youth.' He said: 'Recite it in twenty.' I said: 'Let me enjoy.' He said: 'Recite it in seven nights,' and I refused.\" It is sound that the Prophet reduced it with him to three nights and forbade him to recite it in less than three.",
            "Al-Dhahabi said on this: \"The religion is ease. Whoever busies himself with a complete recitation every day goes against the lenient, upright way, and does not rise to the greater part of what he mentioned of remembrance, voluntary prayers, beneficial knowledge, enjoining good and performing the obligations with humility. The dearest deeds to Allah are the most constant, even if few.\"",
            "When he grew old Abd Allah used to say: \"Would that I had accepted the concession of the Messenger of Allah.\" On fasting the Prophet said to him: \"Fast a day and break a day, the fast of my brother Dawud.\" Al-Dhahabi mentioned that the Prophet forbade fasting all the time and ordered some sleep at night, and said: \"But I pray and I sleep, I fast and I break my fast, I marry women and I eat meat, so whoever turns away from my sunna is not of me.\"",
            "It is reported that the Prophet came in to him in his house and said: \"Was I not told that you take on standing the night and fasting the day?\" I said: \"I do.\" He said: \"Enough for you is three days of each month, for a good deed is rewarded tenfold.\" He kept asking for more until it reached a fast of one day and a break of one day, and he said: \"Your family has a right over you, your servant has a right over you, and your guest has a right over you.\"",
          ],
        },
        {
          title: "His wealth and humility",
          paragraphs: [
            "Al-Dhahabi said that he inherited from his father heaped-up hundredweights of Egyptian gold, so he was among the kings of the Companions.",
            "Abd Allah said: \"To be the tenth of ten poor men on the Day of Resurrection is dearer to me than to be the tenth of ten rich men, for the many are the few on the Day of Resurrection, except one who said thus and thus,\" meaning one who gave in charity to right and left.",
            "Sulayman ibn Rabi'a reported that they went on Hajj in a band of reciters and came upon a great caravan of three hundred mounts. They asked: \"Whose is this?\" They said: \"Abd Allah ibn Amr's, he carries his brothers and those who lodge with him on them.\" Then they were directed to him in the Sacred Mosque and he was a short man between two cloaks and a turban with his sandals hanging in his left hand.",
            "Ya'la ibn Ata reported from his father that Abd Allah used to put out the lamp at night and then weep until his eyes grew dim.",
          ],
        },
        {
          title: "Obedience to his father and avoiding trial",
          paragraphs: [
            "It is reported that his father married him to a woman of Quraysh, and when she came to him he was busy with worship and neglected her, so his father complained of him to the Prophet, peace and blessings be upon him, who said to him: \"Do you fast by day and stand by night?\" I said: \"Yes.\" He said: \"But I fast and break my fast, pray and sleep, and I touch women, so whoever turns away from my sunna is not of me.\"",
            "It is mentioned that the Prophet said to him: \"Obey your father as long as he lives.\" Nafi' ibn Umar reported from Ibn Abi Mulayka that Abd Allah said: \"What have I to do with Siffin, what have I to do with fighting Muslims? I wish I had died twenty years before it.\" He said: \"Despite that I did not strike with a sword nor shoot an arrow.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "There is disagreement about his death. Ahmad ibn Hanbal said that he died in the nights of al-Harra in 63 AH, and Yahya ibn Bukayr said that he died in Egypt and was buried in his small house in 65 AH, and Khalifa, Abu Ubayd, al-Waqidi and al-Fallas said the same.",
            "Khalifa said elsewhere that he died in al-Ta'if, and it is said in Mecca.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-qatada-ansari": {
    title: "Abu Qatada al-Ansari: Horseman of the Messenger of Allah",
    plainLesson: { text: "Abu Qatada al-Harith ibn Rib'i al-Ansari al-Salami, horseman of the Messenger of Allah, peace and blessings be upon him. He witnessed Uhud, al-Hudaybiya and what followed, and the Prophet said he was the best of horsemen." },
    lesson: { text: "The life of Abu Qatada: his horsemanship, the day of Hunayn, his expeditions, his care in hadith, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Qatada al-Ansari al-Salami, horseman of the Messenger of Allah, peace and blessings be upon him. He witnessed Uhud and al-Hudaybiya. His name was al-Harith ibn Rib'i according to the sound view, and it is said al-Nu'man, and it is said Amr. Anas ibn Malik, Sa'id ibn al-Musayyab, Ata ibn Yasar, Abu Salama ibn Abd al-Rahman and a group narrated from him.",
      chapters: [
        {
          title: "The best of horsemen",
          paragraphs: [
            "Salama ibn al-Akwa' reported from the Prophet, peace and blessings be upon him, that he said: \"The best of our horsemen is Abu Qatada and the best of our foot soldiers is Salama ibn al-Akwa'.\"",
            "Abu Qatada reported that he was washing his head when he heard his horse neigh and paw with its hoof, and he said: \"This is a war that has come.\" He rose without washing the other side of his head and rode, and the Messenger of Allah was crying: \"The alarm, the alarm!\" He caught up with al-Miqdad and rode with him for a while, then his horse went ahead because it was better than his.",
            "Al-Miqdad told him of the killing of Muhriz by Mas'ada, and Abu Qatada said: \"Either I die or I kill the killer of Muhriz.\" He caught up with him, dismounted and killed him, and led his horse with him. When the people passed and looked at his cloak on the dead man they said: \"Abu Qatada has been killed.\" The Prophet said: \"No, he is Abu Qatada's kill, and his cloak is on him.\" So they left him his spoils and his horse.",
            "When the Prophet reached him he said: \"O Allah, bless him in his hair and give him good news.\" He said: \"May your face prosper.\" He saw the mark of an arrow on his face and spat on it, and it never hurt him nor festered. The narrator of the report said that he died at seventy as though he were fifteen.",
          ],
        },
        {
          title: "The day of Hunayn",
          paragraphs: [
            "Abu Qatada said: \"We went out with the Messenger of Allah in the year of Hunayn, and when we met I saw a man who had overcome the Muslims, so I circled behind him and struck him with the sword on the sinew of his shoulder, a blow that cut the mail, and he came at me and gripped me with a grip in which I smelled death, then released me and died.\"",
            "The Prophet said: \"Whoever kills someone and has proof, his spoils are his.\" I stood and said: \"Who will testify for me?\" A man said: \"He has spoken the truth, Messenger of Allah, and the spoils of that dead man are with me, so satisfy him from them.\" Abu Bakr said: \"No, by Allah, he will not go for a lion of the lions of Allah who fights for Allah and His Messenger and give you his spoils.\" The Prophet said: \"He has spoken the truth,\" and he gave it to me. I sold the mail and bought an orchard with it among Banu Salima, and it was the first wealth I acquired in Islam.\"",
            "In the narration of Anas, Umar said the like of that, and the Prophet laughed and said: \"Umar has spoken the truth.\"",
          ],
        },
        {
          title: "His expeditions and reports",
          paragraphs: [
            "Ibn Sa'd said that the expedition of Abu Qatada was to Khadira in Najd in 8 AH, with fifteen men, and they took two hundred camels and two thousand sheep and took captives. Then his expedition to Batn Idam came a month later.",
            "Ibn Ubayd ibn Umayr reported that Umar sent Abu Qatada and he killed the king of Persia with his own hand, who wore a belt worth fifteen thousand, and Umar gave it to him as an extra share.",
            "Ibn Sirin said that the Prophet saw Abu Qatada praying and guarding his hair and wanted to cut it, and Abu Qatada said: \"If you leave it I will please you.\" So he left it, and Mas'ada al-Fazari raided the pasture of the people of Medina, and Abu Qatada rode and killed him and covered him with his cloak. This is what al-Dhahabi mentioned of this narration.",
            "Abu Qatada reported that on one of his journeys, when the Prophet was drowsing off his mount, he propped him up with his hand until he woke, and the Prophet said: \"O Allah, protect Abu Qatada as he protected me tonight.\"",
          ],
        },
        {
          title: "Care in hadith",
          paragraphs: [
            "Usayd ibn Abi Usayd said: \"I said to Abu Qatada: 'Why do you not narrate from the Messenger of Allah as others narrate?' He said: 'I heard the Messenger of Allah say: Whoever lies about me, let him bear witness that his place is in the Fire.' And the Prophet kept saying that and wiping the ground with his hand.\"",
            "Abu Sa'id reported that Abu Qatada, who was better than he, told him a hadith from the Prophet about Ammar.",
            "Qatada said that Abu Qatada used to wear silk-wool.",
          ],
        },
        {
          title: "Under Ali and with Mu'awiya",
          paragraphs: [
            "Khalifa said that Ali appointed Abu Qatada over Mecca then removed him in favor of Qutham ibn al-Abbas.",
            "Abd Allah ibn Muhammad ibn Aqil reported that Mu'awiya came to Medina and Abu Qatada met him, and he said: \"All the people met me except you, company of the Ansar. What kept you?\" They said: \"We had no mounts.\" He said: \"Where are the water camels?\" Abu Qatada said: \"We hamstrung them in seeking your father on the day of Badr.\" And he said: \"The Messenger of Allah said to us: You will meet after me favoritism.\" Mu'awiya said: \"What did he order you?\" He said: \"He ordered us to be patient.\" He said: \"Then be patient.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Waqidi said: \"I saw no disagreement between the children of Abu Qatada and the people of our town that he died in Medina.\" The people of Kufa reported that he died there and that Ali prayed over him and said the takbir seven times, and al-Bayhaqi said that this is a mistake because Abu Qatada outlived Ali.",
            "Yahya ibn Abd Allah ibn Abi Qatada, al-Mada'ini, Sa'id ibn Ufayr, Ibn Bukayr and Ibn Numayr said: he died in 54 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "imran-husayn": {
    title: "Imran ibn Husayn: Judge of Basra",
    plainLesson: { text: "Imran ibn Husayn al-Khuza'i, Abu Nujayd, a Companion who accepted Islam in 7 AH. Umar sent him to Basra to teach its people, he served as its judge, and he was known for patience in illness." },
    lesson: { text: "The life of Imran ibn Husayn: his teaching in Basra, his judging, his withdrawal from the trial, his patience in illness, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Imran ibn Husayn ibn Ubayd ibn Khalaf al-Khuza'i, the model and imam, Companion of the Messenger of Allah, peace and blessings be upon him, Abu Nujayd. He, his father and Abu Hurayra accepted Islam in 7 AH. He has a number of hadiths, his musnad is a hundred and eighty hadiths, and the two Shaykhs agreed on nine of them.",
      chapters: [
        {
          title: "Teacher of Basra",
          paragraphs: [
            "Imran campaigned with the Prophet, peace and blessings be upon him, more than once, and used to stay in the land of his people and travel to Medina. Umar sent him to the people of Basra to teach them.",
            "Al-Hasan used to swear that no one who came to them in Basra was better for them than Imran ibn al-Husayn. Ibn Sirin said: \"No one came to Basra who was preferred over Imran ibn Husayn.\"",
            "Mutarrif ibn Abd Allah ibn al-Shikhkhir, Abu Raja al-Utaridi, al-Hasan, Ibn Sirin, Abd Allah ibn Buraydah, al-Sha'bi and others narrated from him.",
          ],
        },
        {
          title: "Judging and scrupulousness",
          paragraphs: [
            "He served as judge of Basra. Ibrahim ibn Ata reported from his father, freedman of Imran, that Imran gave judgment against a man in a case, and the man said: \"By Allah, you have judged against me unjustly and I could not help it.\" He said: \"How?\" He said: \"A false witness testified against me.\" Imran said: \"Then it is on my property, and by Allah I will never sit in this seat of mine again.\"",
            "He said: \"I have not touched my private part with my right hand since I pledged with it to the Messenger of Allah.\"",
            "The people saw on him a silk-wool cloak they had never seen on him, and he said: \"The Messenger of Allah said: When Allah gives a servant a blessing, He loves that it be seen on him.\"",
            "Qatada said: \"It has reached me that Imran said: 'I wish I were ashes the winds scattered.'\"",
          ],
        },
        {
          title: "Withdrawing from the trial",
          paragraphs: [
            "Al-Dhahabi said that he was one of those who withdrew from the trial and did not fight with Ali. He said to Abu Qatada: \"Keep to your mosque.\" I said: \"And if someone enters on me?\" He said: \"Keep to your house.\" I said: \"And if someone enters on me?\" He said: \"If a man entered on me wanting my life and my wealth, I would see that it is lawful for me to kill him.\"",
          ],
        },
        {
          title: "Patience in illness",
          paragraphs: [
            "Ibn Sirin said: \"Imran ibn Husayn's belly was drained for thirty years, and each time cauterization was offered to him and he refused, until two years before his death he was cauterized.\"",
            "Mutarrif said: \"Imran said to me in his illness: 'I used to be greeted,' meaning by the angels, 'and when I was cauterized it stopped, so if I live, keep it hidden for me.' He said: 'We were cauterized and it did not bring success or good.'\"",
            "Mutarrif said: \"I said to Imran: 'Nothing keeps me from visiting you except what I see of your state.' He said: 'Do not do that, for what is dearest to me is dearest to Allah.'\"",
            "He left bequests to the mothers of his children and said: \"Whoever wails over me has no bequest.\"",
            "He said to Mutarrif: \"Did you notice that the greeting has returned to me?\" Then he did not last long before he died in 52 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-umama-bahili": {
    title: "Abu Umama al-Bahili: Resident of Homs",
    plainLesson: { text: "Abu Umama Sudayy ibn Ajlan al-Bahili, a Companion who settled in Homs and narrated much knowledge. He was a man of fasting, and the Prophet, peace and blessings be upon him, sent him to his people Bahila." },
    lesson: { text: "The life of Abu Umama al-Bahili: his being sent to his people, the Prophet's counsel to him to fast, his teaching of people, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Umama al-Bahili, Sudayy ibn Ajlan ibn Wahb, Companion of the Messenger of Allah, peace and blessings be upon him, and resident of Homs. He narrated much knowledge and related from Umar, Mu'adh and Abu Ubayda. Khalid ibn Ma'dan, Salim ibn Abi al-Ja'd, Sulaym ibn Amir, Raja ibn Haywa and a group narrated from him.",
      chapters: [
        {
          title: "Messenger to Bahila",
          paragraphs: [
            "Abu Ghalib reported from him: \"The Prophet, peace and blessings be upon him, sent me to Bahila, and I came to them and they welcomed me, and I said: 'I have come to forbid you this food, and I am the messenger of the Messenger of Allah that you may believe in him.' They called me a liar and turned me away, and I left hungry and thirsty and slept.\"",
            "In my sleep I was brought a drink of milk and I drank and was filled, and my belly grew large. The people said: \"A man of your nobles and best came to you and you turned him away.\" They brought me food and drink and I said: \"I have no need of it, Allah has fed me and given me drink.\" They looked at my state and believed.",
            "Abu Umama said that he was thirty years old on the Farewell Pilgrimage, and it is reported that he gave the pledge under the tree.",
          ],
        },
        {
          title: "Fasting and martyrdom",
          paragraphs: [
            "Raja ibn Haywa reported from Abu Umama that he said: \"Messenger of Allah, pray to Allah for me for martyrdom.\" He said: \"O Allah, keep them safe and give them spoils.\" We went on a campaign, and we were kept safe and took spoils.",
            "I said: \"Messenger of Allah, order me to do a deed.\" He said: \"Keep to fasting, for there is nothing like it.\" So Abu Umama, his wife and his servant were seen doing nothing but fasting.",
          ],
        },
        {
          title: "His teaching and humility",
          paragraphs: [
            "Sulaym ibn Amir said: \"We used to sit with Abu Umama and he would narrate to us many hadiths from the Messenger of Allah, then say: 'Understand and convey from us what you hear.'\"",
            "It is reported from him that the Prophet came out to them leaning on a staff, and they stood for him, and he said: \"Do not stand as the non-Arabs stand, honoring one another.\"",
            "Muhammad ibn Ziyad said: \"I saw Abu Umama come upon a man in the mosque who was prostrating, weeping and supplicating, and he said: 'You, you, if only this were in your house.'\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Mada'ini and a group said: Abu Umama died in 86 AH, and Isma'il ibn Ayyash said he died in 81 AH.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "awf-malik-ashjai": {
    title: "Awf ibn Malik al-Ashja'i: Noble Companion",
    plainLesson: { text: "Awf ibn Malik al-Ashja'i al-Ghatafani, a Companion who witnessed the Conquest of Mecca, bearer of the banner of Ashja', who also witnessed Mu'ta. He has hadiths and died in 73 AH." },
    lesson: { text: "The life of Awf ibn Malik: his campaigns, the banner of Ashja', the intercession, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Awf ibn Malik al-Ashja'i al-Ghatafani, one of those who witnessed the Conquest of Mecca and one of the noble Companions. There are several statements on his kunya: Abu Abd al-Rahman, and it is said Abu Abd Allah, Abu Muhammad, Abu Amr, and Abu Hammad. Abu Hurayra, Abu Muslim al-Khawlani, Jubayr ibn Nufayr, Abu Idris al-Khawlani, al-Sha'bi and a group narrated from him.",
      chapters: [
        {
          title: "Campaigns and the banner",
          paragraphs: [
            "Al-Waqidi said: \"The banner of Ashja' on the day of the Conquest was with Awf ibn Malik.\"",
            "He witnessed the campaign of Mu'ta, and from it is narrated the hadith of the Yemeni auxiliary who accompanied him with nothing but his sword.",
            "He wintered in a fortress near Constantinople as emir over the troops, and Ramadan caught them there, and he mentioned a hadith.",
          ],
        },
        {
          title: "With the Messenger of Allah, peace and blessings be upon him",
          paragraphs: [
            "Abu Idris al-Khawlani reported that Awf came to the Messenger of Allah while he was in a tent of leather and he performed ablution slowly. I said: \"Messenger of Allah, may I enter?\" He said: \"Yes.\" I said: \"All of me?\" He said: \"All of you.\" Then he said: \"Awf, count six things before the Hour.\"",
            "Abu Muslim al-Khawlani reported from him: \"We were with the Messenger of Allah, seven or eight or nine, and he said: 'Will you not pledge?'\"",
          ],
        },
        {
          title: "The night of intercession",
          paragraphs: [
            "Abu al-Malih reported from Awf: \"The Messenger of Allah halted with us for the night and each of us made his mount's forearm his pillow. I woke some time in the night and did not see the Messenger of Allah by his mount, and that alarmed me, so I went looking for him and found Mu'adh and Abu Musa looking for him too. While we were so, we heard a rumbling at the top of the valley like the rumbling of a mill.\"",
            "We told him what had happened to us, and he said: \"One came to me tonight from my Lord and gave me the choice between intercession and half of my community entering Paradise, and I chose intercession.\" I said: \"I ask you by Allah and by companionship, Prophet of Allah, make us among the people of your intercession.\" He said: \"You are among the people of my intercession.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Waqidi, Khalifa and Abu Ubayd said: Awf ibn Malik died in 73 AH.",
            "He has hadiths in the Six Books, and a group of the Followers in Syria narrated from him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah6 ---
  "sahl-bin-hunayf": {
    title: "Sahl ibn Hunayf: The Archer",
    plainLesson: { text: "Sahl ibn Hunayf al-Ansari al-Awsi witnessed Badr, stood firm at Uhud and pledged to the death, shooting arrows in defense of the Messenger of Allah, peace and blessings be upon him. The evil eye struck him and he was healed by the washing of Amir ibn Rabi'a, and Ali, may Allah be pleased with him, prayed over him with five takbirs in honor of the people of Badr." },
    lesson: { text: "The life of Sahl ibn Hunayf: his firmness at Uhud, the story of the evil eye, and Ali's prayer over him.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sahl ibn Hunayf Abu Thabit al-Ansari al-Awsi al-Awfi, father of Abu Umama ibn Sahl and brother of Uthman ibn Hunayf. He witnessed Badr and all the battles, his hadith is in the Six Books, he was one of the governors of Ali, may Allah be pleased with him, and he died in Kufa in 38 AH.",
      chapters: [
        {
          title: "Lineage and brotherhood",
          paragraphs: [
            "He is Sahl ibn Hunayf ibn Wahib ibn Ukaym ibn Tha'laba ibn Amr ibn al-Harith ibn Majda'a ibn Amr ibn Hanash ibn Awf ibn Amr ibn Awf al-Ansari al-Awsi. Ibn Sa'd mentioned that his kunya was Abu Sa'd and Abu Abd Allah, and it is said Abu Thabit.",
            "His children were Abu Umama As'ad, Uthman and Sa'd, and his descendants were in Medina and in Baghdad in the time of Ibn Sa'd.",
            "They said that the Prophet, peace and blessings be upon him, paired him in brotherhood with Ali ibn Abi Talib, may Allah be pleased with them both.",
            "His sons Abu Umama and Abd Allah, Ubayd ibn al-Sabbaq, Abu Wa'il, Abd al-Rahman ibn Abi Layla, Yasir ibn Amr and others narrated from him.",
          ],
        },
        {
          title: "Firmness at Uhud",
          paragraphs: [
            "Sahl witnessed Badr and stood firm at Uhud, pledged to the Prophet, peace and blessings be upon him, to the death, and kept shooting arrows in defense of the Messenger of Allah.",
            "The Prophet, peace and blessings be upon him, said: \"Hand arrows to Sahl, for he is easy,\" that is, give him arrows to shoot.",
            "Ibn Abbas reported that Ali came in with his sword to Fatima while she was washing the blood from the face of the Messenger of Allah, and said to her: \"Take it, for I fought well with it.\" The Prophet, peace and blessings be upon him, said: \"If you fought well, Sahl ibn Hunayf fought well.\" Al-Dhahabi mentioned that something like it was reported in a mursal chain.",
            "Al-Zuhri said: \"The Messenger of Allah, peace and blessings be upon him, did not give any of the Ansar from the wealth of Banu al-Nadir except Sahl ibn Hunayf and Abu Dujana, who were poor.\"",
          ],
        },
        {
          title: "The story of the evil eye",
          paragraphs: [
            "Abu Umama ibn Sahl reported that Amir ibn Rabi'a saw Sahl ibn Hunayf bathing and said: \"By Allah, I have never seen the like of today, not even the skin of a veiled maiden.\" Sahl collapsed and was struck down, and was brought to the Prophet, peace and blessings be upon him, and it was said: \"Do you care about Sahl? By Allah, he cannot lift his head.\"",
            "The Prophet, peace and blessings be upon him, said: \"Do you suspect anyone for it?\" They said: \"We suspect Amir ibn Rabi'a.\" He called him and was angry with him, and said: \"Why does one of you kill his brother? Would that you had blessed him.\"",
            "Then he ordered him to wash for him, so he washed his face, hands, elbows, knees, the ends of his feet and the inside of his waist-wrapper in a cup, then poured the water over him, and Sahl went out with the people with nothing wrong with him.",
            "Sahl reported that he bathed in a flood and came out with fever, and the Prophet, peace and blessings be upon him, said: \"Tell Abu Thabit to give charity.\" It is reported from the Prophet, peace and blessings be upon him, that he said: \"Do not be harsh on yourselves, for those before you were destroyed only by being harsh on themselves, and you will find their remnants in the monasteries and convents.\"",
          ],
        },
        {
          title: "His death and the prayer over him",
          paragraphs: [
            "Sahl was one of the governors of Ali, may Allah be pleased with him, and died in Kufa in 38 AH, and Ali prayed over him.",
            "Abd Allah ibn Ma'qil said: \"Ali said four takbirs in all his rule over every funeral, except over Sahl ibn Hunayf, over whom he said five, then turned to them and said: 'He was one of Badr.'\"",
            "In the narration of Umayr ibn Sa'id they asked him about that and he said: \"The people of Badr have a merit over others, so I wanted to teach you his merit.\"",
            "In another narration Ali said six takbirs over him, and al-Dhahabi mentioned that the narrators differ on the number, between five and six.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "numan-bin-muqarrin": {
    title: "al-Nu'man ibn Muqarrin: First Martyr at Nihawand",
    plainLesson: { text: "al-Nu'man ibn Muqarrin al-Muzani, commander of the Muslims at Nihawand. He accepted the command for war and refused tax collecting, prayed for victory and martyrdom, and was the first to fall, and Allah gave the Muslims victory before his soul departed." },
    lesson: { text: "The life of al-Nu'man ibn Muqarrin: his companionship and battles, his appointment at Nihawand, and his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "al-Nu'man ibn Amr ibn Muqarrin al-Muzani, Abu Amr, the emir. His first battle was al-Ahzab, he witnessed the Pledge of al-Ridwan, settled in Kufa, and was killed as commander of the people on the day of Nihawand in 21 AH.",
      chapters: [
        {
          title: "Who al-Nu'man was",
          paragraphs: [
            "He is al-Nu'man ibn Amr ibn Muqarrin ibn A'idh ibn Mijaa ibn Hujayr ibn Nasr ibn Hubshiyya ibn Ka'b ibn Thawr ibn Hudhma ibn Latim ibn Uthman ibn Muzayna, Abu Amr al-Muzani.",
            "His first battle was al-Ahzab, he witnessed the Pledge of al-Ridwan, then settled in Kufa.",
            "Umar appointed him over Kaskar and then moved him from it, then sent him over the Muslims on the day of Nihawand.",
          ],
        },
        {
          title: "Umar appoints him for the campaign",
          paragraphs: [
            "Ma'qil ibn Yasar reported that Umar consulted al-Hurmuzan about Isfahan, Fars and Azerbaijan, and al-Hurmuzan said: \"Isfahan is the head, and Fars and Azerbaijan are the two wings. If you cut one wing the head recovers with the other wing, and if you cut the head both wings fall.\"",
            "Umar said to al-Nu'man ibn Muqarrin: \"I will appoint you.\" Al-Nu'man said: \"Not as a tax collector, but as a fighter, yes.\" Umar said: \"Then you are a fighter.\"",
            "So he sent him out and wrote to the people of Kufa to reinforce him, among them Hudhayfa, al-Zubayr, al-Mughira, al-Ash'ath and Amr ibn Ma'dikarib.",
            "Al-Dhahabi quoted from al-Nu'man that he said: \"I saw the Messenger of Allah, peace and blessings be upon him, when he did not fight at the beginning of the day, wait until the sun passed its zenith.\" He mentioned that Ibn Ishaq graded it sound.",
          ],
        },
        {
          title: "The day of Nihawand",
          paragraphs: [
            "In the long narration that al-Dhahabi pointed to, al-Nu'man prayed: \"O Allah, grant al-Nu'man martyrdom with victory for the Muslims and open the way for them.\" The people said amen.",
            "Then he shook his banner three times and charged, and he was the first to fall, may Allah be pleased with him.",
            "Dhu al-Hajibayn fell from his gray mule and his belly split, and Allah gave the Muslims victory.",
          ],
        },
        {
          title: "His last words",
          paragraphs: [
            "Ma'qil ibn Yasar said: \"I came to al-Nu'man and there was a breath left in him, so I brought water and poured it on his face to wash off the dust, and he said: 'Who is this?' I said: 'Ma'qil.' He said: 'What did the people do?' I said: 'Allah gave victory.'\"",
            "He said: \"Praise be to Allah, write to Umar of that.\" And his soul departed, may Allah be pleased with him.",
            "Abu Uthman said: \"I came to Umar with the news of the death of al-Nu'man ibn Muqarrin, and he put his hand on his face and wept.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "khuzayma-bin-thabit": {
    title: "Khuzayma ibn Thabit: The Man of Two Testimonies",
    plainLesson: { text: "Khuzayma ibn Thabit al-Ansari al-Khatmi, the man of two testimonies. The Prophet, peace and blessings be upon him, accepted his testimony as the testimony of two men, and a verse of Surat al-Ahzab was found with him when the Quran was copied into volumes." },
    lesson: { text: "The life of Khuzayma ibn Thabit: his battles, his testimony and the verse found with him.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Khuzayma ibn Thabit ibn al-Fakih ibn Tha'laba ibn Sa'ida, the jurist Abu Umara al-Ansari al-Khatmi al-Madani, the man of two testimonies. He witnessed Uhud and what followed, was bearer of the banner of Banu Khatma, and was killed in 37 AH.",
      chapters: [
        {
          title: "Who he was",
          paragraphs: [
            "He is Khuzayma ibn Thabit al-Ansari al-Khatmi, his kunya is Abu Umara and his title is the man of two testimonies, and he has hadiths.",
            "It is said that he was at Badr, and al-Dhahabi said that the right view is that he witnessed Uhud and what followed. He was bearer of the banner of Banu Khatma and witnessed Mu'ta.",
            "His son Umara, Abu Abd Allah al-Jadali, Amr ibn Maymun al-Awdi, Ibrahim ibn Sa'd ibn Abi Waqqas and a group narrated from him.",
          ],
        },
        {
          title: "The man of two testimonies",
          paragraphs: [
            "Khuzayma was called the man of two testimonies because the Messenger of Allah, peace and blessings be upon him, accepted his testimony as the testimony of two men.",
            "Qatada reported from Anas that the two clans of the Ansar boasted, and the Aws said: \"From us is the one washed by the angels, Hanzala ibn al-Rahib; from us is the one for whom the Throne shook, Sa'd; from us is the one protected by the hornets, Asim ibn Abi al-Aqlah; and from us is the one whose testimony was accepted as two, Khuzayma ibn Thabit.\"",
          ],
        },
        {
          title: "The verse found with him",
          paragraphs: [
            "Kharija ibn Zayd reported from his father, Zayd ibn Thabit: \"When we copied the volumes a verse was missing that I had heard from the Messenger of Allah, peace and blessings be upon him, and I found it with Khuzayma ibn Thabit. It is the verse that mentions the men who were true to that which they covenanted with Allah: 'Of the believers are men who are true to that which they covenanted with Allah. Some of them have paid their vow by death (in battle), and some of them still are waiting.'\"",
          ],
        },
        {
          title: "Mu'ta and his death",
          paragraphs: [
            "Al-Waqidi reported from Umara ibn Khuzayma from his father that he was present at Mu'ta and fought a man and struck him, and he wore a helmet with a ruby in it, and his only concern was the ruby, so he took it. When the Muslims withdrew he returned with it to Medina and brought it to the Prophet, peace and blessings be upon him, who gave it to him as an extra share, and he sold it in the time of Umar for a hundred dinars.",
            "He was among the great men of the army of Ali, may Allah be pleased with him, and was killed in 37 AH.",
            "Muhammad ibn Umara ibn Khuzayma reported that his grandfather kept his weapon sheathed until Ammar was killed, then drew his sword and fought until he was killed, may Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah7 ---
  "usama-bin-zayd": {
    title: "Usama ibn Zayd: The Beloved Son of the Beloved",
    plainLesson: { text: "Usama ibn Zayd ibn Haritha, beloved of the Messenger of Allah, peace and blessings be upon him, and son of his beloved. The Prophet put him over the army of Syria at eighteen, Abu Bakr hastened to send out his expedition after the Prophet's death, and he kept to his house during the trial." },
    lesson: { text: "The life of Usama ibn Zayd: the Prophet's love for him, his command of the army, the incident of the man who said there is no god but Allah, and his withdrawal from the trial.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Usama ibn Zayd ibn Haritha ibn Sharahil ibn Abd al-Uzza ibn Imru' al-Qays, client of the Messenger of Allah, peace and blessings be upon him, and son of his client, the great emir, with the kunya Abu Zayd, and it is said Abu Muhammad, and it is said Abu Haritha. He is the son of the Prophet's nurse Umm Ayman, and he was very dark, light-spirited and brave. The Prophet, peace and blessings be upon him, raised him and loved him greatly.",
      chapters: [
        {
          title: "The love of the Messenger of Allah",
          paragraphs: [
            "Usama said: \"The Prophet, peace and blessings be upon him, used to take me and al-Hasan and say: 'O Allah, I love them, so love them.'\"",
            "Ali asked the Messenger of Allah: \"Which of your family is dearest to you?\" He said: \"Fatima.\" Ali said: \"I am asking you about men.\" He said: \"The one on whom Allah bestowed favor and I bestowed favor, Usama ibn Zayd.\" He said: \"Then who?\" He said: \"Then you.\"",
            "A'isha said: \"It is not right for anyone to hate Usama after I heard the Messenger of Allah say: 'Whoever loves Allah and His Messenger, let him love Usama.'\" She said that when the people wanted to speak to the Prophet about the Makhzumi woman who stole, they said: \"Who would dare but Usama, beloved of the Messenger of Allah?\"",
            "Ibn Umar reported from the Prophet his saying: \"The dearest of people to me is Usama.\" A'isha said that the Prophet wanted to wipe Usama's nose and she wanted to do it for him, and he said: \"A'isha, love him, for I love him.\"",
            "She also said that Usama stumbled on the threshold of the door and cut his forehead, and the Prophet began to suck it and spit it out, and said: \"If Usama were a girl I would clothe him and adorn him until he was married off.\"",
          ],
        },
        {
          title: "Command and the army of Syria",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, appointed him over an army to raid Syria, and in the army were Umar and the great men. Al-Dhahabi said that his age when he commanded him was eighteen.",
            "Some people criticized his command, and the Prophet said: \"If you criticize his command, you criticized the command of his father before. By Allah, he was fit for command, he was among the dearest people to me, and this son of his is among the dearest of people to me after him.\"",
            "The army had not set out when the Messenger of Allah died, and Abu Bakr hastened to send out his expedition. Urwa reported that Abu Bakr said: \"By Allah, to be snatched away by birds is dearer to me than to begin anything before the command of the Messenger of Allah.\" Usama asked that Umar stay with him and he allowed it.",
            "They raided Ubna from the side of al-Balqa', and a heavy mist struck them and covered them until they raided and got what they needed. It is reported that Heraclius received word of the death of the Prophet and of Usama's raid on his land at the same time, and the Romans said: \"What is with these people, their master dies and they raid our land?\"",
            "When Umar met Usama he would say to him: \"Peace be upon you, emir, and the mercy of Allah. The Messenger of Allah died while you were emir over me.\"",
          ],
        },
        {
          title: "The lesson of there is no god but Allah",
          paragraphs: [
            "Usama reported that he overtook a man with a man of the Ansar, and when they raised the sword against him he said: \"There is no god but Allah,\" and they did not stop until they had killed him. When they came to the Prophet and told him of it, he said: \"Usama, who will answer for you about 'there is no god but Allah'?\"",
            "We said: \"Messenger of Allah, he said it only to seek refuge from being killed.\" He said: \"Usama, who will answer for you about 'there is no god but Allah'?\" He kept repeating it until Usama wished that his Islam before that had not been, and that he had accepted Islam that day and not killed him.",
            "He said: \"I said: 'I give Allah a covenant that I will never kill a man who says there is no god but Allah.'\" The Prophet said: \"After me, Usama?\" He said: \"After you.\"",
            "Al-Dhahabi said: \"Usama benefited from that day; he held back his hand and kept to his house, and did well.\"",
          ],
        },
        {
          title: "The trial and worship",
          paragraphs: [
            "Waki' said: \"Of the well-known, those who were safe from the trial were Sa'd, Ibn Umar, Usama ibn Zayd and Muhammad ibn Maslama.\"",
            "Al-Zuhri reported that Ali met Usama and said: \"We counted you only as one of us, Usama, so why do you not enter with us?\" He said: \"Abu al-Hasan, by Allah, if you took hold of the lip of a lion I would take hold of its other lip with you until we perished together or lived together, but as for this matter you are in, by Allah I will never enter it.\"",
            "Usama used to ride to a property of his in Wadi al-Qura and fast Monday and Thursday on the road, and when he was asked about that he said that the Messenger of Allah used to fast Monday and Thursday and said: \"People's deeds are presented on Monday and Thursday.\"",
            "He said: \"I used to fast a month of the year and mentioned it to the Prophet and he said: 'Where are you from Shawwal?'\" So when he broke his fast he would begin the next day fasting from Shawwal until he completed the month.",
          ],
        },
        {
          title: "Umar's stipend and his death",
          paragraphs: [
            "Zayd ibn Aslam reported from his father that Umar assigned Usama three thousand five hundred and assigned his own son Abd Allah ibn Umar three thousand. Ibn Umar said: \"Why did you prefer him over me? By Allah, he never preceded me to a battle.\" Umar said: \"Because his father was dearer to the Messenger of Allah than yours, and he was dearer to the Messenger of Allah than you, so I preferred the love of the Messenger of Allah over my love.\" Al-Tirmidhi graded it good.",
            "Usama lived in al-Mizza for a time then returned to Medina, and died at the end of the caliphate of Mu'awiya, and al-Zuhri said that he died in al-Jurf.",
            "Abu Sa'id al-Maqburi said: \"I attended the funeral of Usama, and Ibn Umar said: 'Hasten with the beloved of the Messenger of Allah before the sun rises.'\"",
            "In the musnad of Baqi he has a hundred and eighteen hadiths, fifteen of them in the two Sahihs.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "uthman-bin-mazun": {
    title: "Uthman ibn Maz'un: Abu al-Sa'ib the Devout",
    plainLesson: { text: "Uthman ibn Maz'un al-Jumahi, one of the leaders and worshippers of the Muhajirun, who made both emigrations and was the first buried in al-Baqi'. The Prophet, peace and blessings be upon him, rejected his celibate monasticism and taught him that the religion is ease." },
    lesson: { text: "The life of Uthman ibn Maz'un: his Islam and emigration, his worship, his death and the Prophet's weeping over him.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Uthman ibn Maz'un ibn Habib ibn Wahb ibn Hudhafa ibn Jumah al-Jumahi, Abu al-Sa'ib. One of the leaders of the Muhajirun and the godfearing friends of Allah who were fortunate to die in the life of their Prophet, so he prayed over them, and the first to be buried in al-Baqi'.",
      chapters: [
        {
          title: "His Islam and emigration",
          paragraphs: [
            "Abu Umar al-Namari said: \"Abu al-Sa'ib accepted Islam after thirteen men, made both emigrations, died after Badr, and was devout and striving.\"",
            "It is reported that he was one of those who forbade wine to themselves in the Jahiliyya, and said: \"I will not drink a drink that takes away my mind and makes someone lesser than me laugh at me.\" Al-Dhahabi commented on this report that it is broken and not established, and that wine was only forbidden after his death.",
            "When the family of Maz'un emigrated to Medina, Uthman, Qudama and Abd Allah, sons of Maz'un, and Ma'mar ibn al-Harith lodged with Abd Allah ibn Salama al-Ajlani. Al-Waqidi said that the family of Maz'un were among those who went out entirely for the emigration and their houses in Mecca were locked.",
            "The Messenger of Allah marked out for the family of Maz'un the site of their house in Medina.",
          ],
        },
        {
          title: "Worship and ease",
          paragraphs: [
            "Sa'd ibn Abi Waqqas said: \"The Messenger of Allah rejected celibate devotion for Uthman ibn Maz'un, and had he allowed him, we would have castrated ourselves.\"",
            "Al-Zuhri reported that Uthman wanted to castrate himself and wander the earth, and the Prophet said to him: \"Do I not have a good example for you? And no one of my community who castrated himself or others is of us.\"",
            "Abu Qilaba reported that Uthman sat devoting himself to worship, and the Prophet came to him and said: \"Uthman, Allah did not send me with monasticism, and the best religion with Allah is the lenient, upright way.\"",
            "Abu Burda said: \"The wife of Uthman ibn Maz'un went in to the wives of the Prophet and they saw her in poor condition and said to her: 'What is with you? There is no one in Quraysh richer than your husband.' She said: 'As for his night, he stands in prayer, and as for his day, he fasts.'\" The Prophet met him and said: \"Do you not have an example in me?\" Then she came to them after that perfumed as though a bride.",
          ],
        },
        {
          title: "His death and the weeping of the Prophet over him",
          paragraphs: [
            "Uthman died in Sha'ban of 3 AH, and was the first buried in Baqi' al-Gharqad. It is reported that the Prophet put a stone at his head and said: \"This is the grave of our forerunner.\"",
            "A'isha said that the Messenger of Allah kissed Uthman ibn Maz'un while he was dead and his tears flowed on Uthman's cheek, and al-Tirmidhi graded it sound.",
            "Ibn Abbas said that the Prophet went in to him when he died and bent over him and raised his head, and they seemed to see the mark of weeping, then he knelt a second and a third time, and they knew he was weeping, so the people wept. He said: \"Enough, this is from Satan.\" Then he said: \"I ask forgiveness of Allah, Abu al-Sa'ib, you left it without being clothed in anything of it.\"",
            "Abu al-Nadr said that when the funeral of Uthman passed, the Messenger of Allah said: \"You went and were not clothed in anything of it.\"",
          ],
        },
        {
          title: "I will not vouch for anyone after him",
          paragraphs: [
            "Umm al-Ala', who was one of those who pledged, reported that Uthman ibn Maz'un fell ill in their house and they nursed him until he died, and the Messenger of Allah came, and she said: \"My testimony for you, Abu al-Sa'ib, is that Allah has honored you.\" The Messenger of Allah said: \"How do you know?\" She said: \"I do not know, may my father and mother be your ransom, Messenger of Allah, so who?\" He said: \"As for him, certainty has come to him, and by Allah I hope good for him, and I am the Messenger of Allah and I do not know what will be done with me.\"",
            "Umm al-Ala' said: \"By Allah, I will not vouch for anyone after him.\" That grieved her, and she slept and saw for Uthman a flowing spring, and told the Messenger of Allah, who said: \"That is his deed.\"",
            "In the narration of Ibn Abbas the women wept and Umar began to quiet them, and the Prophet said: \"Gently, Umar.\" Then he said: \"Beware of the shrieking of Satan, for what comes from the eye is from Allah and from mercy, and what comes from the hand and tongue is from Satan.\"",
            "In another narration of Ibn Abbas the Prophet said when his daughter died: \"Join our good forerunner Uthman ibn Maz'un.\"",
          ],
        },
        {
          title: "Umar and Uthman",
          paragraphs: [
            "Al-Waqidi reported that Umar said: \"When Uthman ibn Maz'un died without being killed, he fell in my own estimation, until the Messenger of Allah died and I said: 'Woe to you, our best are dying.' Then Abu Bakr died. He said: 'Then Uthman returned in my estimation to his place.'\"",
            "A'isha daughter of Qudama said that the sons of Maz'un were close in resemblance, and that Uthman was very dark with a large beard.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sah8 ---
  "salim-bin-abdullah": {
    title: "Salim ibn Abd Allah ibn Umar: The Ascetic Mufti of Medina",
    plainLesson: { text: "Salim ibn Abd Allah ibn Umar ibn al-Khattab, one of the seven jurists of Medina according to Ibn al-Mubarak. He was the most like his father among his father's sons in asceticism and hard living, and he went in to the caliphs in worn clothes without it changing him." },
    lesson: { text: "The life of Salim ibn Abd Allah: his likeness to his father, his asceticism, his jurisprudence and his stands with the caliphs.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Salim ibn Abd Allah, son of the Commander of the Believers Umar ibn al-Khattab, the imam, ascetic, memorizer and mufti of Medina, Abu Umar and Abu Abd Allah al-Qurashi al-Adawi al-Madani. His mother was a concubine mother of a child, and he was born in the caliphate of Uthman.",
      chapters: [
        {
          title: "His lineage and knowledge",
          paragraphs: [
            "Salim narrated from his father, excellently and abundantly, and from A'isha, Zayd ibn al-Khattab, Abu Lubaba ibn Abd al-Mundhir, Rafi' ibn Khadij, Safina, Abu Rafi' the client of the Prophet, peace and blessings be upon him, Sa'id ibn al-Musayyab and his father's wife Safiyya.",
            "His son Abu Bakr, Amr ibn Dinar, Muhammad ibn Wasi', Abu Bakr ibn Hazm, al-Zuhri, Salih ibn Kaysan, Ubayd Allah ibn Umar, Ikrima ibn Ammar and a multitude besides narrated from him.",
            "Ibn Umar named his son Salim after Salim the client of Abu Hudhayfa, one of the first forerunners, as he told Sa'id ibn al-Musayyab.",
            "Ibn al-Mubarak said: \"The jurists of the people of Medina who issued rulings from their judgment were seven: Ibn al-Musayyab, Sulayman ibn Yasar, Salim, al-Qasim, Urwa, Ubayd Allah ibn Abd Allah and Kharija ibn Zayd. When a question came to them they all entered into it and considered it, and the judge would not rule until it was referred to them and they issued their judgment.\"",
            "Ibn Sa'd said: \"Salim was trustworthy, narrated many hadiths, had a high chain of narrators and was scrupulous.\" Al-Ijli said: \"A trustworthy Follower.\" Ahmad ibn Hanbal and Ishaq ibn Rahawayh said: \"The soundest chain is al-Zuhri from Salim from his father.\"",
          ],
        },
        {
          title: "The most like his father",
          paragraphs: [
            "Sa'id ibn al-Musayyab said: \"Abd Allah ibn Umar was the most like Umar's sons to him, and Salim was the most like Abd Allah's sons to him.\"",
            "Ibn Umar used to kiss Salim and say: \"An old man kissing an old man.\" Khalid ibn Abi Bakr heard that Ibn Umar was blamed for his love of Salim, and he would say: \"They blame me over Salim and I blame them; Salim is a piece of skin between the eye and the nose.\"",
            "Ibn Abi al-Zinad said: \"The people of Medina disliked taking concubines as mothers of children until Ali ibn al-Husayn, al-Qasim ibn Muhammad and Salim ibn Abd Allah grew up among them, and they surpassed the people of Medina in knowledge, piety, worship and scrupulousness, and then people became eager for concubines.\"",
            "Maymun ibn Mihran said: \"I went in to Ibn Umar and valued everything in his house and did not find it worth a hundred dirhams, then I went in to Salim after him and found him in the same state as his father.\"",
          ],
        },
        {
          title: "Asceticism and hard living",
          paragraphs: [
            "Malik said: \"No one in the time of Salim was more like the righteous who had gone before in asceticism, virtue and way of life than he. He wore a garment worth two dirhams and bought a wrap to carry it himself.\"",
            "Ibn Ishaq saw Salim wearing wool, and he was strong of body, working with his hands. It is reported that a group of Egyptians came to Medina and came to his door, and a very dark man came out to them wearing a wool cloak as a waist-wrapper, his hand smeared with blood and pus from a camel he was treating, and it was Salim, and they asked him what they wished.",
            "He used to go out to the market for his own needs, and he bought a wrap and carried it to the mosque, and Abd al-Malik ibn Umar ibn Abd al-Aziz said to him: \"Will you not send someone to carry it for you?\" He said: \"No, I will carry it.\"",
            "He said to Ash'ab: \"Ask no one but Allah the Most High.\" Ayyub al-Sakhtiyani said: \"We came to Salim while he was in a shirt and a cloak with a waist-wrapper over it.\"",
          ],
        },
        {
          title: "Before the caliphs",
          paragraphs: [
            "Sulayman ibn Abd al-Malik saw Salim with a fine complexion and said to him: \"What do you eat?\" He said: \"Bread and olive oil, and when I find meat I eat it.\" Umar ibn Abd al-Aziz said to him: \"Do you crave it?\" He said: \"When I do not crave it I leave it until I do.\"",
            "Salim went in to Sulayman in coarse, worn clothes, and Sulayman kept welcoming and raising him until he seated him with him on his couch, with Umar ibn Abd al-Aziz in the gathering. A man of the lesser people said: \"Your maternal uncle could not wear better clothes than these to go in to the Commander of the Believers!\" Umar said to him: \"When I saw these clothes on my uncle I did not put him in your place, and when I saw your clothes I did not raise you to my uncle's place.\"",
            "Hisham ibn Abd al-Malik entered the Kaaba and found Salim, and said to him: \"Ask me for a need.\" He said: \"I am ashamed before Allah to ask anyone but Allah in His house.\" When they came out Hisham said: \"Now ask me for a need.\" Salim said: \"Of the needs of this world or of the hereafter?\" He said: \"Of this world.\" He said: \"By Allah, I have not asked this world of the One who owns it, so how would I ask it of one who does not own it?\"",
            "Ibn Shawdhab and others said that Salim died in 106 AH, and Hisham ibn Abd al-Malik prayed over him on his return from Hajj, and it is said he died in 107 or 108, and the first is sounder according to al-Dhahabi.",
          ],
        },
        {
          title: "His scrupulousness about blood",
          paragraphs: [
            "Ata ibn al-Sa'ib reported that al-Hajjaj handed a man to Salim ibn Abd Allah to kill him, and Salim asked the man: \"Are you a Muslim?\" He said: \"Yes.\" He said: \"Did you pray the dawn prayer today?\" He said: \"Yes.\" So he sent him back to al-Hajjaj.",
            "Al-Hajjaj said: \"We are not killing him for prayer, but he is one of those who helped kill Uthman.\" Salim said: \"There is someone here more entitled to speak for Uthman than I.\" That reached Ibn Umar and he said: \"Shrewd, shrewd.\"",
            "Salim was of good character, and Ibrahim ibn Uqba said: \"When he was alone he would talk with us as young men talk.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdullah-mubarak": {
    title: "Abd Allah ibn al-Mubarak: Prince of the Godfearing",
    plainLesson: { text: "Abd Allah ibn al-Mubarak al-Marwazi, Shaykh of Islam and prince of the godfearing. He combined hadith, jurisprudence, campaigning, trade and spending on his brothers, and the imams testified to his leadership and sincere advice to the community." },
    lesson: { text: "The life of Abd Allah ibn al-Mubarak: his seeking of knowledge, his generosity, the praise of the imams for him, his jihad and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn al-Mubarak ibn Wadih, the imam and Shaykh of Islam, scholar of his time and prince of the godfearing in his day, Abu Abd al-Rahman al-Hanzali, their client, al-Turki then al-Marwazi, the memorizer and campaigner. His mother was from Khwarazm and his father was a Turk, and he was born in 118 AH.",
      chapters: [
        {
          title: "Seeking knowledge and travel",
          paragraphs: [
            "He sought knowledge at twenty, and the earliest shaykh he met was al-Rabi' ibn Anas al-Khurasani, and he contrived until he got in to see him in prison and heard from him some forty hadiths. Then he journeyed in 141 AH and took from the remnants of the Followers.",
            "He traveled and toured much, until he died in the pursuit of knowledge, in campaigning, in trade and in spending on his brothers in Allah and equipping them with him for Hajj.",
            "He heard from Sulayman al-Taymi, Asim al-Ahwal, Humayd al-Tawil, Hisham ibn Urwa, al-A'mash, al-Awzai, Abu Hanifa, Ibn Jurayj, Ma'mar, al-Thawri, Shu'ba, Malik, al-Layth, Ibn Uyayna and a great many, and he composed useful works.",
            "Ibn Ma'in said: \"Abd Allah was shrewd, careful, trustworthy, a scholar with sound hadith, and the books he narrated from were twenty thousand or twenty-one thousand.\"",
            "Al-Abbas ibn Mus'ab said: \"Abd Allah combined hadith, jurisprudence, Arabic, the history of the people, courage, generosity, trade and the love of the different groups.\"",
          ],
        },
        {
          title: "The praise of the imams for him",
          paragraphs: [
            "Ibn Mahdi said: \"The imams are four: Sufyan, Malik, Hammad ibn Zayd and Ibn al-Mubarak.\" He also said: \"I have not seen anyone better at memorizing hadith than al-Thawri, nor harder in austerity than Shu'ba, nor wiser than Malik, nor more sincere in advice to the community than Ibn al-Mubarak.\"",
            "Sufyan al-Thawri said: \"I would love of my whole life to be for one year like Ibn al-Mubarak, and I cannot be so even for three days.\"",
            "Ibn Ma'in said: \"That is the Commander of the Believers in hadith.\" Abu Usama said: \"Ibn al-Mubarak among the hadith scholars is like the Commander of the Believers among the people.\"",
            "Isma'il ibn Ayyash said: \"There is no one like Ibn al-Mubarak on the face of the earth, and I do not know that Allah created any quality of good but He placed it in Abd Allah ibn al-Mubarak.\"",
            "Ibn al-Mubarak came up from the pass in the Sacred Mosque while Sufyan, al-Fudayl and a company of elders were sitting, and Sufyan said: \"This is the man of the people of the East.\" Al-Fudayl said: \"The man of the people of the East and the West and what is between them.\"",
          ],
        },
        {
          title: "Generosity and spending on his brothers",
          paragraphs: [
            "Ali ibn al-Fudayl said: \"My father said to Ibn al-Mubarak: 'You order us to asceticism and to having little, and we see you bring merchandise, how is this?' He said: 'Abu Ali, I do it only to protect my face, honor my reputation and help myself in obedience to my Lord.' Al-Fudayl said: 'How fine this is, if it holds.'\"",
            "When the time of Hajj came his brothers from the people of Merv would gather to him and say: \"We will accompany you.\" He would say: \"Bring your funds.\" He would put them in a chest and lock it, then hire mounts for them and spend on them and feed them the best food to Medina and then Mecca, and buy for them what their families asked for, until they reached Merv, where he would plaster their houses and doors, then make a feast for them, and after that open the chest and hand each man his purse with his name on it.",
            "He spent on the poor every year a hundred thousand dirhams.",
            "A man came asking him to pay his debt, and he wrote to his agent for him, and the debt was seven hundred dirhams and he had written seven thousand. The agent wrote back that the crops were exhausted, and Abd Allah wrote to him: \"If the crops are exhausted, life is also exhausted, so pass on to him what my pen preceded.\"",
            "He was blamed for what he distributed of wealth in other lands rather than his own, and he said: \"I know the place of a people of merit and truthfulness who sought hadith and sought it well, and the people need them. If we leave them their knowledge is lost, and if we help them they spread knowledge for the community of Muhammad, peace and blessings be upon him, and I know nothing after prophethood better than spreading knowledge.\"",
            "Muhammad ibn Isa reported that a young man used to serve him and hear from him at al-Raqqa, and Ibn al-Mubarak came and did not find him, and learned that he was imprisoned over ten thousand dirhams, so he strove until he paid it out for him, and the creditor swore not to tell anyone as long as he lived. The young man asked him after his release and he said: \"A man came and paid my debt and I did not know who he was,\" and people did not learn of it until after the death of Abd Allah.",
          ],
        },
        {
          title: "Humility and campaigning",
          paragraphs: [
            "Abda ibn Sulayman al-Marwazi said: \"We were in a raiding party with Ibn al-Mubarak in the land of the Romans, and when the two lines met a man came out from the enemy calling for single combat, and a man went out to him and killed him, then another and killed him, then another. Then a man went out to him and he chased him for a while then stabbed and killed him, and the people crowded to him, and it was Abd Allah ibn al-Mubarak hiding his face with his sleeve. I pulled the edge of his sleeve and it was him, and he said: 'And you, Abu Amr, are among those who denounce us.'\"",
            "Nu'aym ibn Hammad said: \"When Ibn al-Mubarak read the book of Raqa'iq he would become like a slaughtered bull from weeping, and none of us dared ask him anything.\"",
            "He said: \"I borrowed a pen in the land of Syria and left meaning to return it, and when I reached Merv I looked and it was with me, so I went back to Syria until I returned it to its owner.\"",
            "He was asked at his home: \"Do you not feel lonely?\" He said: \"How can I feel lonely when I am with the Prophet, peace and blessings be upon him, and his Companions?\"",
            "Ibn al-Mubarak sent four thousand dirhams to Abu Bakr ibn Ayyash and said to him: \"Close with it the people's trial off from you.\"",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Abdan ibn Uthman said: \"Ibn al-Mubarak died at Hit and Anat in the month of Ramadan, 181 AH.\" Hasan ibn al-Rabi' said that he told him before he died: \"I am sixty-three years old.\"",
            "Al-Ijli said: \"When Ibn al-Mubarak was dying, a man began to prompt him: 'Say: there is no god but Allah,' and pressed him, and he said: 'You are not good at it, and I fear you will harm a Muslim after me when you prompt me. I said there is no god but Allah and have said no word since, so leave me, and if I say a word, prompt me so that it is my last speech.'\"",
            "It is said that when Harun al-Rashid heard of the death of Abd Allah he said: \"Today the master of the scholars died.\" It is reported that he ordered the people to give condolences for him, and mentioned the saying of Ibn al-Mubarak: \"Allah repels by the ruler a difficulty for our religion, as mercy and pleasure from Him.\"",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- sham ---
  "makhul": {
    title: "Makhul: Scholar of the People of Syria",
    plainLesson: { text: "Makhul al-Shami, jurist of Damascus and scholar of the people of Syria, client of a woman of Hudhayl. He said: I traveled the whole earth in search of knowledge. He died in 112 AH according to a group of scholars." },
    lesson: { text: "The life of Makhul: his upbringing, his pursuit of knowledge, his standing among his peers and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Makhul, scholar of the people of Syria, with the kunya Abu Abd Allah, or Abu Ayyub according to another report, the jurist of Damascus, whose house was at the edge of the Sunday market. He was the client of a woman of Hudhayl who freed him. It is said he was Nubian, and it is also said he was from the captives of Kabul. He is counted among the middle Tabi'in, a peer of al-Zuhri.",
      chapters: [
        {
          title: "I Traveled the Earth in Search of Knowledge",
          paragraphs: [
            "Makhul heard from Wathila ibn al-Asqa', Anas ibn Malik and Abu Hind al-Dari. He narrated in mursal form from a number of Companions he had not met. He narrated from Umm al-Darda, Abu Idris al-Khawlani, Abd al-Rahman ibn Ghanm, Tawus, Sa'id ibn al-Musayyib and many early Tabi'in. Makhul said: I traveled the whole earth in search of knowledge. al-Dhahabi said: He said this as an exaggeration, not literally.",
            "al-Zuhri, Rabi'a al-Ra'y, Ibn Awn, al-Awza'i, Muhammad ibn Ishaq and many others narrated from him. He gave legal rulings and was knowledgeable in them.",
          ],
        },
        {
          title: "The Four Scholars of the People",
          paragraphs: [
            "It is reported from Maymun ibn Mihran that four were the scholars of the people in the time of Hisham ibn Abd al-Malik: Makhul in Syria, al-Hasan in Basra, al-Zuhri in Medina and Maymun in al-Jazira. Makhul's hadith remains in the books of Sunan and is relied upon.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "There is disagreement about the death of Makhul. Abu Nu'aym, Duhaym and a group said: the year 112. Abu Mushir and Abu Ubayd said: the year 113, and it is also said 114. Ibn Sa'd said: the year 116. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "raja-haywa": {
    title: "Raja ibn Haywa: Master of the People of Syria",
    plainLesson: { text: "Raja ibn Haywa al-Kindi al-Filastini, the just minister and one of the eminent Tabi'in. Maslama ibn Abd al-Malik said: Through Raja ibn Haywa and those like him we are given victory. He died in 112 AH." },
    lesson: { text: "The life of Raja ibn Haywa: his leadership in Syria, his piety, his stands and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Raja ibn Haywa ibn Jarwal, the imam, model and just minister Abu Nasr al-Kindi, also called al-Filastini, among the eminent Tabi'in. His grandfather Jarwal ibn al-Ahnaf had companionship with the Prophet, it is said. Raja met Mu'awiya and heard from him, and from Abd Allah ibn Amr, Abu Umama, Umm al-Darda and Abu Idris al-Khawlani, and narrated in mursal form from Mu'adh ibn Jabal, Abu al-Darda and Ubada ibn al-Samit.",
      chapters: [
        {
          title: "I Have Not Seen a Syrian Better Than Him",
          paragraphs: [
            "Matar al-Warraq said: I have not seen a Syrian better than Raja ibn Haywa. Raja ibn Abi Salama said: There is no man among the people of Syria I would rather follow than Raja ibn Haywa. Ibn Sa'd said: He was reliable, learned, virtuous and of abundant knowledge. Maslama ibn Abd al-Malik said: Through Raja ibn Haywa and those like him we are given victory.",
            "Raja came to Kufa with Bishr ibn Marwan, and Abu Ishaq al-Sabi'i and Qatada heard from him. Makhul, al-Zuhri, Ibn Awn, Humayd al-Tawil, Thawr ibn Yazid and others narrated from him.",
          ],
        },
        {
          title: "Seventy Lashes Are Better Than a Believer's Blood",
          paragraphs: [
            "It is reported that Raja went in to one of the governors and words passed between them, until the governor ordered his tax collector to be flogged seventy lashes. Raja went out stained with his blood, and was told: This, and you are Raja ibn Haywa? He said: Seventy lashes on your back are better than a believer's blood. Afterwards, whenever he sat in a gathering he would look around and say: Beware of the man in the cloak.",
          ],
        },
        {
          title: "From His Sayings",
          paragraphs: [
            "Raja ibn Haywa said: Whoever befriends only someone with no faults will have few friends. Whoever is content with nothing less than sincerity from his friend will be angry for good. Whoever rebukes his brothers for every sin will multiply his enemies.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abu Ubayd and Khalifa ibn Khayyat said: Raja died in the year 112. Yahya ibn Ma'in said: He died at the beginning of Hisham's rule. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "dahhak-muzahim": {
    title: "al-Dahhak ibn Muzahim: The Teacher Who Took No Pay",
    plainLesson: { text: "al-Dahhak ibn Muzahim al-Hilali, author of a Quran commentary, had a school with three thousand boys whom he went around on his donkey. al-Thawri said: He taught and took no pay. He died around 105 AH at the age of eighty." },
    lesson: { text: "The life of al-Dahhak ibn Muzahim: his taking of Quran commentary, his teaching of boys, his weeping over his deeds and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "al-Dahhak ibn Muzahim al-Hilali, Abu Muhammad or Abu al-Qasim, author of a Quran commentary. He was a vessel of knowledge and lived in Balkh and Samarkand. He was truthful in himself, though some critics held his hadith weak.",
      chapters: [
        {
          title: "He Took the Commentary at al-Rayy",
          paragraphs: [
            "al-Dahhak narrated from Ibn Umar, Anas, Abu Sa'id, Sa'id ibn Jubayr, Ata and Tawus. He was asked: Did you meet Ibn Abbas? He said: No. Abd al-Malik ibn Maysara said: al-Dahhak did not meet Ibn Abbas. He met Sa'id ibn Jubayr at al-Rayy and took the commentary from him. Ahmad ibn Hanbal and Yahya ibn Ma'in held him reliable. His hadith is in the Sunan and not in the two Sahihs. Yahya al-Qattan said: al-Dahhak is weak in our view. We have reported this criticism as it is so that the reader knows the standing of his hadith.",
            "al-Dahhak said: It is a duty on everyone who learns the Quran to be a jurist. And he said: I reached them, and they learned nothing but scrupulous piety.",
          ],
        },
        {
          title: "Three Thousand Boys in His School",
          paragraphs: [
            "al-Dahhak had a school that was exceedingly large, with three thousand boys. He would ride a donkey and go around to the boys. He had great mastery of commentary and stories. Sufyan al-Thawri said: al-Dahhak taught and took no pay.",
            "Qurra ibn Khalid said: al-Dahhak's habitual phrase whenever he was silent was: There is no power and no strength except with God.",
          ],
        },
        {
          title: "I Do Not Know What Rose Up Today of My Deeds",
          paragraphs: [
            "When evening came al-Dahhak would weep. He was asked about it and said: I do not know what rose up today of my deeds. He was eighty years old, yet strong and a fighter.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "More than one reported al-Dahhak's death in the year 102. Abu Nu'aym al-Mala'i said: He died in the year 105. al-Husayn ibn al-Walid and al-Naysaburi said: the year 106. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-idris-khawlani": {
    title: "Abu Idris al-Khawlani: Scholar of Damascus",
    plainLesson: { text: "Abu Idris al-Khawlani, judge, scholar and preacher of Damascus, was born in the year of the conquest. When the study circles of the Umayyad Mosque reached a verse of prostration, they would send for him, and he would recite it and prostrate with them. He died in 80 AH." },
    lesson: { text: "The life of Abu Idris al-Khawlani: his hearing from the Companions, the study circles of Damascus, his prostrating with the people and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Idris al-Khawlani, A'idh Allah ibn Abd Allah, judge, scholar and preacher of Damascus, born in the year of the conquest. He was among the jurists of the people of Syria and the notable Tabi'in in the state of Abd al-Malik ibn Marwan and before it.",
      chapters: [
        {
          title: "He Heard from Abu Dharr and Abu al-Darda",
          paragraphs: [
            "Abu Idris narrated from Abu Dharr, Abu al-Darda, Hudhayfa, Abu Musa, Shaddad ibn Aws, Ubada ibn al-Samit, Abu Hurayra, Uqba ibn Amir, al-Mughira ibn Shu'ba, Ibn Abbas and others. Abu Umar ibn Abd al-Barr said: His hearing from Mu'adh ibn Jabal is sound.",
            "He did not narrate much, but he had a remarkable eminence. Makhul said: I have not seen the like of Abu Idris al-Khawlani. Sa'id ibn Abd al-Aziz said: Abu Idris was the scholar of Syria after Abu al-Darda. Duhaym was asked about him and Jubayr ibn Nufayr, which was more knowledgeable, and he said: Abu Idris is the foremost.",
          ],
        },
        {
          title: "He Prostrated with the People of the Study Circles",
          paragraphs: [
            "Yazid ibn Ubayda saw Abu Idris in the time of Abd al-Malik ibn Marwan, with the circles of the mosque in Damascus reciting the Quran and studying together, while Abu Idris sat by one of the pillars. Whenever a circle came to a verse of prostration, they sent to him to recite it, and they listened silently to him, and he prostrated with all of them. Sometimes he prostrated with them twelve times, and when they finished their recitation he stood and gave them a talk.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Khalifa ibn Khayyat and Yahya ibn Ma'in said: Abu Idris al-Khawlani died in the year 80. If he was born in the year of Hunayn, he had lived a little over seventy years. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "maymun-mihran": {
    title: "Maymun ibn Mihran: Scholar of al-Jazira",
    plainLesson: { text: "Maymun ibn Mihran al-Jazari al-Raqqi, scholar and mufti of al-Jazira. Ahmad said: He is more reliable than Ikrima. He took charge of the land tax and the judiciary of al-Jazira for Umar ibn Abd al-Aziz and then regretted taking office. He died in 117 AH." },
    lesson: { text: "The life of Maymun ibn Mihran: his leadership in al-Jazira, his companionship with Umar ibn Abd al-Aziz, his scrupulousness about office and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Maymun ibn Mihran, the imam and authority, scholar and mufti of al-Jazira, Abu Ayyub al-Jazari al-Raqqi. A woman of Banu Nasr ibn Mu'awiya in Kufa freed him and he grew up there, then settled in al-Raqqa. It is said that he was born in the year Ali (may God be pleased with him) was killed, the year 40.",
      chapters: [
        {
          title: "Mufti of al-Jazira",
          paragraphs: [
            "Maymun narrated from Abu Hurayra, Aisha, Ibn Abbas, Ibn Umar, Umm al-Darda, Umar ibn Abd al-Aziz, Nafi', Miqsam and others. Humayd al-Tawil, al-A'mash, Khusayf, al-Awza'i and many others narrated from him. Ahmad ibn Hanbal said: He is more reliable than Ikrima. Abu al-Malih al-Raqqi said: I have not seen a better man than Maymun ibn Mihran.",
            "The scholars counted him as one of four who were the scholars of the people in the time of Hisham ibn Abd al-Malik: Makhul, al-Hasan, al-Zuhri and Maymun ibn Mihran.",
          ],
        },
        {
          title: "With Umar ibn Abd al-Aziz",
          paragraphs: [
            "Maymun said: I used to prefer Ali over Uthman, and Umar ibn Abd al-Aziz said to me: Which is dearer to you, a man who was quick with blood, or a man who was quick with money? I went back and said: I will not return to it. This is one of Umar's fine qualities. The book relates this and does not judge between the Companions in what they exercised their own judgment on.",
            "Maymun took charge of the land tax and the judiciary of al-Jazira for Umar ibn Abd al-Aziz, then regretted holding office so much that he said: I wish one of my eyes had gone and that I had never taken any office. When Maymun got up from his presence, Umar ibn Abd al-Aziz said: When this man and his like are gone, people after them will be a restless crowd.",
          ],
        },
        {
          title: "From His Counsels",
          paragraphs: [
            "Maymun ibn Mihran said: Do not sit with the people of qadar, do not revile the Companions of Muhammad (peace and blessings be upon him), and do not learn the stars. He was among the devout. A man argued with him about irja', and when they heard a woman singing, Maymun said: Where is the faith of this woman compared with the faith of Maryam daughter of Imran? The man left and did not answer him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ibn Sa'd, Abu Aruba and others said: Maymun died in the year 117, and it is also said 116. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abdurrahman-ghanm": {
    title: "Abd al-Rahman ibn Ghanm: Shaykh of Palestine",
    plainLesson: { text: "Abd al-Rahman ibn Ghanm al-Ash'ari, jurist and shaykh of Palestine, whom Umar ibn al-Khattab sent to Syria to teach people religion. He trained in jurisprudence under Mu'adh ibn Jabal and died in 78 AH." },
    lesson: { text: "The life of Abd al-Rahman ibn Ghanm: his study of jurisprudence under Mu'adh, his leadership in Syria and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Rahman ibn Ghanm al-Ash'ari, the imam and jurist, shaykh of the people of Palestine, born in the time of the Messenger of God (peace and blessings be upon him). There is disagreement about whether he was a Companion, and al-Tirmidhi said he saw the Prophet. His father was a Companion who migrated with Abu Musa al-Ash'ari.",
      chapters: [
        {
          title: "Umar Sent Him to Teach the People",
          paragraphs: [
            "Abd al-Rahman narrated from Mu'adh ibn Jabal and studied jurisprudence under him, and from Umar ibn al-Khattab, Abu Dharr al-Ghifari, Abu Malik al-Ash'ari, Abu al-Darda and others. Ibn Sa'd said: He is reliable, God willing. Umar sent him to Syria to teach the people.",
            "Abu Mushir said: Abd al-Rahman ibn Ghanm is the head of the Tabi'in. He was in Palestine. It is said that most of the Tabi'in in Syria learned jurisprudence from him, and he was truthful, virtuous and of great standing.",
          ],
        },
        {
          title: "His Students",
          paragraphs: [
            "His son Muhammad narrated from him, as did Abu Sallam Mamtur, Raja ibn Haywa, Abu Idris al-Khawlani despite being senior, Shahr ibn Hawshab, Makhul, Ubada ibn Nusayy and Safwan ibn Sulaym. Through him came out the imams of Syria who transmitted his jurisprudence and the jurisprudence of Mu'adh (may God be pleased with him).",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abd al-Rahman ibn Ghanm and Jabir ibn Abd Allah died at the same time. al-Haytham ibn Adi and Shabab said: He died in the year 78. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- shuaraa ---
  "kaab-malik": {
    title: "Ka'b ibn Malik: The Man of the Repentance",
    plainLesson: { text: "Ka'b ibn Malik al-Khazraji, poet of the Messenger of God (peace and blessings be upon him) and one of the three who were left behind and whose repentance God accepted. He witnessed al-Aqaba and Uhud, the Prophet paired him in brotherhood with al-Zubayr, and he died in 40 AH, or 50 according to another report." },
    lesson: { text: "The life of Ka'b ibn Malik: his brotherhood with al-Zubayr, his poetry, the story of his repentance and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ka'b ibn Malik ibn Abi Ka'b al-Ansari al-Khazraji al-Salami, who pledged at al-Aqaba and fought at Uhud, poet of the Messenger of God (peace and blessings be upon him) and his Companion, and one of the three who were left behind and whose repentance God accepted. He witnessed al-Aqaba, he has some thirty hadiths, and he was one of the People of the Bench.",
      chapters: [
        {
          title: "Brother of al-Zubayr",
          paragraphs: [
            "The Messenger of God (peace and blessings be upon him) paired Ka'b ibn Malik and al-Zubayr ibn al-Awwam as brothers, or according to another report Ka'b and Talha ibn Ubayd Allah. al-Zubayr said: I saw Ka'b wounded at Uhud and I said: If he dies and leaves this world, I will inherit from him. Then the verse of inheritance came down, so inheritance went to blood relatives and the inheritance by brotherhood ended.",
            "Ka'b said: When we were scattered on the day of Uhud, I was the first to recognize the Messenger of God (peace and blessings be upon him), and I gave the believers the good news that he was alive and well, while I was in the mountain pass. The Messenger of God called for Ka'b's coat of mail, which was yellow, and put it on. That day Ka'b fought fiercely until he was wounded seventeen times.",
          ],
        },
        {
          title: "Poet of the Messenger of God",
          paragraphs: [
            "Ibn Sirin said: The poets of the Companions of the Messenger of God (peace and blessings be upon him) were Hassan ibn Thabit, Abd Allah ibn Rawaha and Ka'b ibn Malik. Ka'b would mention the fighting, saying what we did and what we will do, and threaten them. Hassan would mention their faults and their battles. Ibn Rawaha would reproach them for their disbelief.",
            "Ka'b said: O Messenger of God, God has revealed about poets what He has revealed. He said to him: The one who strives strives with his sword and his tongue. By Him in whose hand is my soul, it is as if you were pelting them with a shower of arrows.",
          ],
        },
        {
          title: "The Three Who Were Left Behind",
          paragraphs: [
            "Ka'b said: I never stayed behind from the Messenger of God (peace and blessings be upon him) in any expedition until Tabuk, except Badr, and I would not wish to have attended it and missed my pledge on the night of al-Aqaba. He stayed behind from Tabuk and did not offer the Prophet a false excuse as the hypocrites did, but told him the truth. The Prophet said: As for this man, he has spoken the truth. Stand until God decides about you.",
            "The Messenger of God forbade people to speak to the three. People turned strange to them, and the earth itself seemed strange to them. A letter came to Ka'b from the king of Ghassan: It has reached me that your companion has shunned you, and you are not in a land of waste or humiliation, so join us and we will console you. He lit the oven for it and burned it. Then he heard a call from the top of Sal': Rejoice, Ka'b ibn Malik! He fell down in prostration. A man came on a horse to give him the good news, and Ka'b gave him both his garments for the glad tidings and wore two others. The revelation of their repentance came to the Prophet in the last third of the night.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Ka'b lost his sight in the caliphate of Mu'awiya. Urwa counted him among the seventy who witnessed al-Aqaba.",
            "He died, may God be pleased with him, in the year 40. It is reported from al-Waqidi that he died in the year 50, and it is also said 51.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-rawaha": {
    title: "Abd Allah ibn Rawaha: Third Commander at Mu'ta",
    plainLesson: { text: "Abd Allah ibn Rawaha al-Ansari al-Khazraji, a veteran of Badr, chieftain and poet of the Messenger of God (peace and blessings be upon him). He used to say to his companions: Come, let us believe for an hour. He assessed the crops of Khaybar and refused bribes, and was martyred as the third commander at Mu'ta in 8 AH." },
    lesson: { text: "The life of Abd Allah ibn Rawaha: his trials, his gatherings of faith, his justice at Khaybar and his martyrdom at Mu'ta.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd Allah ibn Rawaha ibn Tha'laba ibn Imri' al-Qays al-Ansari al-Khazraji, the fortunate commander and martyr Abu Muhammad, a veteran of Badr, chieftain and poet, maternal uncle of al-Nu'man ibn Bashir, one of the scribes of the Ansar, and a brother through their mothers of Abu al-Darda.",
      chapters: [
        {
          title: "Veteran of Badr and Chieftain",
          paragraphs: [
            "Abd Allah ibn Rawaha fought at Badr and pledged at al-Aqaba. The Prophet (peace and blessings be upon him) left him in charge of Medina during the expedition of the second Badr. He sent him as assessor to Khaybar, and sent him on an expedition with thirty riders against Usayr ibn Rizam the Jew at Khaybar, whom he killed.",
            "When the verse came down, \"As for poets, the erring follow them\" (26:224, Pickthall), Ibn Rawaha said: I am one of them. Then God revealed: \"Save those who believe and do good works\" (26:227, Pickthall). Ibn Sirin said: The poets of the Messenger of God (peace and blessings be upon him) were Abd Allah ibn Rawaha, Hassan ibn Thabit and Ka'b ibn Malik.",
          ],
        },
        {
          title: "Come, Let Us Believe for an Hour",
          paragraphs: [
            "When Ibn Rawaha met a man among his companions he would say: Come, let us believe for an hour. One day he said it to a man who became angry and went to the Prophet (peace and blessings be upon him), saying: O Messenger of God, do you not see Ibn Rawaha turning away from your faith to the faith of an hour? He said: May God have mercy on Ibn Rawaha. He loves the gatherings of which the angels boast.",
            "He once came while the Prophet was giving a sermon and heard him say: Sit down. He sat where he was, outside the mosque, until he had finished the sermon. When that reached the Prophet, he said: May God increase you in eagerness to obey God and His Messenger. Abu al-Darda said: We would be with the Messenger of God on a journey on a hot day, and none of the people was fasting except the Messenger of God and Abd Allah ibn Rawaha. When he wanted to leave his house he prayed two units, and when he entered he prayed two units, and he never left that off.",
            "One day Ibn Rawaha wept and his wife wept, and he said: What is the matter with you? She said: I wept because you wept. He said: I know that I will come to the Fire, and I do not know whether I will escape from it or not.",
          ],
        },
        {
          title: "Assessor of Khaybar",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) used to send Ibn Rawaha to Khaybar to assess the harvest between him and the Jews. They gathered jewellery from their women for him and said: This is for you, so go easy on us. He said: People of the Jews, by God, you are among the most hateful of God's creatures to me, and that will not make me wrong you. A bribe is unlawful gain. They said: By this the heavens and the earth stand.",
          ],
        },
        {
          title: "Why Do I See You Dislike Paradise",
          paragraphs: [
            "When the Prophet (peace and blessings be upon him) prepared the army of Mu'ta he made Zayd ibn Haritha commander, then Ja'far ibn Abi Talib if he were struck down, then Abd Allah ibn Rawaha if he were struck down. When Zayd and Ja'far were killed, Ibn Rawaha shrank from advancing for a moment, and he rebuked himself, saying: I swear, O soul, you will go down willingly or I will make you do it. You were calm for so long. Why do I see you dislike Paradise? Then he advanced and fought until he was martyred, may God be pleased with him, in the year 8 after the migration.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "kaab-zuhayr": {
    title: "Ka'b ibn Zuhayr: Author of Banat Su'ad",
    plainLesson: { text: "Ka'b ibn Zuhayr ibn Abi Sulma al-Muzani, son of the poet of the famous mu'allaqa, had lampooned the Prophet (peace and blessings be upon him). He later came seeking protection and repentant, and recited his poem Banat Su'ad in the mosque, and God accepted his repentance." },
    lesson: { text: "The life of Ka'b ibn Zuhayr: his satire, then his Islam, his recital of Banat Su'ad and the story of the mantle.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ka'b ibn Zuhayr ibn Abi Sulma al-Muzani, son of the poet Zuhayr ibn Abi Sulma, author of a mu'allaqa, whose father died a year before the start of the mission. Ka'b was among those who lampooned the Messenger of God (peace and blessings be upon him). He then accepted Islam and came seeking protection, and his poem Banat Su'ad is among the most famous ever said in praise of the Messenger of God.",
      chapters: [
        {
          title: "A Poet Who Lampooned the Prophet",
          paragraphs: [
            "When the Messenger of God (peace and blessings be upon him) had killed certain men in Mecca who used to lampoon and harm him, and the remaining poets of Quraysh fled in every direction, Bujayr ibn Zuhayr wrote to his brother Ka'b: If you have any need for yourself, fly to the Messenger of God, for he does not kill anyone who comes to him repentant. And if you do not, then save yourself wherever you can in the earth.",
            "Ka'b lampooned his brother Bujayr for his advice, and Bujayr recited his lampoon of the Messenger of God (peace and blessings be upon him). When the Prophet heard his line, the trusted one gave you a full cup to drink, he said: He spoke the truth, though he is a liar. I am the trusted one. When his brother's letter reached Ka'b, the earth grew narrow for him and he feared for himself, and his enemies in his town spread the rumour that he would be killed.",
          ],
        },
        {
          title: "He Came Repentant, Leaving His Ways",
          paragraphs: [
            "Ka'b set out until he reached Medina and stayed with a man of Juhayna whom he knew. In the morning he took him to the Messenger of God (peace and blessings be upon him) for the dawn prayer, and he prayed with him. Then he went up to the Messenger of God, sat before him and put his hand in his hand. The Messenger of God did not know him. He said: O Messenger of God, Ka'b ibn Zuhayr has come seeking protection from you, repentant and Muslim. Would you accept it from him if I bring him to you? He said: Yes. He said: I, O Messenger of God, am Ka'b ibn Zuhayr.",
            "A man of the Ansar jumped up and said: O Messenger of God, let me strike off the neck of this enemy of God. The Messenger of God (peace and blessings be upon him) said: Leave him, for he has come repentant, leaving his old ways.",
          ],
        },
        {
          title: "Banat Su'ad",
          paragraphs: [
            "Ka'b recited his poem Banat Su'ad to the Messenger of God (peace and blessings be upon him) in the mosque. When he reached the line, The Messenger is a light by which one is guided, an Indian sword among the drawn swords of God, the Messenger of God signaled to those with him to listen. In the poem he had made a remark against the Ansar, saying, when the black, short men turned back from what was done to their companion, and he had reserved his praise for the Emigrants of Quraysh. The Ansar were angry with him, and after he became Muslim he praised the Ansar, recalling their trials with the Messenger of God and their standing from Yemen.",
            "It became well known that the Messenger of God (peace and blessings be upon him) threw his mantle over him when he recited the poem, and that it is the mantle that was held by the caliphs. Ibn Kathir said: This is very well known, but I have not seen it in any of these famous books with a chain I accept, and God knows best.",
          ],
        },
        {
          title: "An Excellent Poet",
          paragraphs: [
            "Abu Umar ibn Abd al-Barr said in al-Isti'ab: Ka'b ibn Zuhayr was an excellent poet of abundant verse, ahead of his rank, he and his brother Bujayr, and Ka'b was the better poet of the two, while their father Zuhayr was above them both.",
            "Ibn Abd al-Barr did not give a date for the death of Ka'b, and neither did Ibn al-Athir in al-Ghaba, and God knows best.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidayah wa-l-Nihayah"],
    },
  },
  // --- shuhada ---
  "jafar-tayyar": {
    title: "Ja'far ibn Abi Talib: The One with Two Wings",
    plainLesson: { text: "Ja'far ibn Abi Talib, cousin of the Prophet (peace and blessings be upon him) and brother of Ali, made both migrations and was the spokesman of the Muslims before the Negus. He was martyred at Mu'ta in 8 AH and was called the One with Two Wings." },
    lesson: { text: "The life of Ja'far ibn Abi Talib: his migration to Abyssinia, his stand before the Negus and his martyrdom at Mu'ta.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ja'far ibn Abi Talib, the noble martyr Abu Abd Allah al-Hashimi, cousin of the Messenger of God (peace and blessings be upon him) and brother of Ali ibn Abi Talib, ten years older than Ali. Their mother was Fatima bint Asad ibn Hashim. The Prophet (peace and blessings be upon him) said to him: You resemble me in both my looks and my character.",
      chapters: [
        {
          title: "Spokesman of the Muslims before the Negus",
          paragraphs: [
            "When Mecca became too narrow for the Muslims and they were persecuted, the Prophet (peace and blessings be upon him) permitted them to leave for the land of Abyssinia, saying that it had a king with whom no one is wronged. They left in small groups until they gathered there, and they were secure in their religion with the best of neighbours. Quraysh sent Amr ibn al-As and Umara ibn al-Walid with a gift to the Negus, so that he would return the Muslims to them.",
            "Ja'far said to the emigrants: I will be your speaker. He entered and greeted the king but did not prostrate. He was asked: Why do you not prostrate to the king? He said: We prostrate only to God. Then he spoke: O king, we were a people of polytheism, worshipping idols, eating carrion, treating neighbours badly and treating the forbidden as lawful. Then God sent us a Prophet from among us, whose faithfulness, truthfulness and trustworthiness we knew. He called us to worship God alone, to keep family ties, to be good neighbours, to pray and to fast. The Negus asked him: Do you have anything of what he brought? So he recited to him the opening of Surat Maryam. The Negus wept until his beard was wet, and his bishops wept, and he said: This speech comes from the same lamp that Moses brought. Go in peace. No, by God, I will never hand them over to you.",
            "Amr ibn al-As said: Tomorrow I will bring him something with which I will uproot them. He told the Negus that they say something terrible about Jesus son of Mary. When the Negus asked them, Ja'far said: We say about him what God has said: He is the spirit of God and His word, which He cast to the chaste virgin whom no man had touched. The Negus lifted a stick from the ground and said: Jesus did not differ from this stick by so much. He returned the gift of Amr and his companion, and confirmed the Muslims in his land.",
          ],
        },
        {
          title: "His Arrival on the Day of Khaybar",
          paragraphs: [
            "Ja'far migrated from Abyssinia to Medina and reached the Muslims just after they had taken Khaybar. The Prophet (peace and blessings be upon him) met him, embraced him, kissed him between the eyes and said: I do not know which of the two makes me happier, the arrival of Ja'far or the conquest of Khaybar. He stayed in Medina for some months.",
            "Abu Hurayra used to say: No one wore sandals or rode a mount after the Messenger of God (peace and blessings be upon him) better than Ja'far ibn Abi Talib, meaning in generosity. They called him the Father of the Poor. He would take them to his house, and if he found nothing for them, he would bring out a skin that had only traces of honey, and we would split it open and lick it.",
          ],
        },
        {
          title: "His Martyrdom at Mu'ta",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) put Ja'far second in command of the army of Mu'ta, saying: Zayd is your commander. If he is struck down, then Ja'far, and if Ja'far is struck down, then Ibn Rawaha. When Zayd was struck down, Ja'far took the banner, leapt from his chestnut horse and hamstrung it, then fought until he was killed. He was the first to hamstring his own mount in Islam. He was saying: How fine is Paradise and its nearness, good and cool is its drink. He took the banner in his right hand and it was cut off, then in his left and it was cut off, and he clasped it with his arms until he was killed, may God be pleased with him.",
            "Ibn Umar said: We missed Ja'far on the day of Mu'ta and found, in the front of his body, over ninety wounds from stabs and arrows. The Prophet (peace and blessings be upon him) told his companions of the loss before the riders arrived. He said: Zayd has been struck down as a martyr, so ask forgiveness for him. Then Ja'far took the banner and charged the people until he was killed. Then Ibn Rawaha took it until he was struck down as a martyr. Then Khalid took it, though he was not one of the commanders, and the Prophet prayed for him, and he was named that day the Sword of God.",
          ],
        },
        {
          title: "The One with Two Wings",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) said to Asma bint Umays: Ja'far told me that he met the polytheists, and his right hand was cut off and then his left, and God gave me in place of my hands two wings with which I fly with Gabriel and Michael in Paradise, eating of its fruits. He went in to her, called the sons of Ja'far, smelled their heads, and his eyes shed tears. She said: Has some news about Ja'far reached you? He said: Yes, he was killed today. Then he said: Prepare food for the family of Ja'far, for they are occupied with their own affairs.",
            "The Prophet (peace and blessings be upon him) saw Ja'far in Paradise as an angel, the feathers of his wings stained with blood, flying in Paradise. When Ibn Umar greeted Abd Allah ibn Ja'far, he would say: Peace be upon you, son of the One with Two Wings. Ja'far was martyred in the year 8, and it is said that he lived a little over thirty years, may God be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "zayd-haritha": {
    title: "Zayd ibn Haritha: The Beloved of the Messenger of God",
    plainLesson: { text: "Zayd ibn Haritha, the beloved of the Messenger of God (peace and blessings be upon him) and father of his beloved Usama, was the master of the freed slaves and the earliest of them to accept Islam. He is the only Companion named in the Quran, and he was martyred at Mu'ta in 8 AH." },
    lesson: { text: "The life of Zayd ibn Haritha: his standing with the Prophet (peace and blessings be upon him), his command of expeditions and his martyrdom at Mu'ta.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Zayd ibn Haritha ibn Sharahil al-Kalbi, the commander and martyr Abu Usama, master of the freed slaves and the earliest of them to accept Islam, the beloved of the Messenger of God (peace and blessings be upon him) and father of his beloved Usama. God did not name any other Companion by name in His Book.",
      chapters: [
        {
          title: "My Client, Of Me and To Me",
          paragraphs: [
            "Zayd fell into captivity as a boy and reached Khadija (may God be pleased with her), who gave him to the Messenger of God (peace and blessings be upon him), and he freed him. His father and uncle came to ransom him. The Prophet (peace and blessings be upon him) gave him the choice, and he chose the Prophet over his father and uncle, saying: No, by God, I will never choose anyone over you. His people said: We see that our brother's opinion is better than ours.",
            "People used to call him Zayd ibn Muhammad, until the verse of al-Ahzab came down commanding that sons be called by their fathers' names, and he returned to his own lineage. The Prophet (peace and blessings be upon him) said to him: O Zayd, you are my client, of me and to me, and the dearest of people to me. Sulayman ibn Yasar and others said: The first to accept Islam was Zayd ibn Haritha.",
          ],
        },
        {
          title: "He Never Sent Him in an Army Without Making Him Its Commander",
          paragraphs: [
            "Aisha (may God be pleased with her) said: The Messenger of God (peace and blessings be upon him) never sent Zayd out in an army without putting him in command of it, and had Zayd lived after him, he would have appointed him successor. Zayd went out as commander of seven expeditions, among them the expedition against Umm Qirfa. When he returned from it, the Prophet (peace and blessings be upon him) was in Aisha's house, and he stood up and went to him dragging his garment until he embraced and kissed him.",
            "Umar ibn al-Khattab assigned Usama ibn Zayd a larger stipend than he assigned his own son Abd Allah. Abd Allah spoke to him about it, and he said: He was dearer to the Messenger of God than you, and his father was dearer to the Messenger of God than your father.",
          ],
        },
        {
          title: "His Martyrdom at Mu'ta",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) gave Zayd the command of the army of Mu'ta and placed him ahead of the other commanders. When the two armies met, Zayd took the banner and fought with the people behind him until he was killed by spears, may God be pleased with him, in Jumada al-Ula of the year 8, at the age of fifty-five. The Prophet (peace and blessings be upon him) said: Ask forgiveness for your brother. He has entered Paradise running.",
            "Afterwards, when the Prophet (peace and blessings be upon him) came to Zayd's house, Zayd's daughter met him and burst into tears before him. The Prophet (peace and blessings be upon him) wept until he sobbed. It was asked: What is this, O Messenger of God? He said: The longing of one beloved for another.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "saad-muadh": {
    title: "Sa'd ibn Mu'adh: He at Whose Death the Throne Shook",
    plainLesson: { text: "Sa'd ibn Mu'adh al-Awsi, chief of the Aws, accepted Islam and all his people accepted it with him. He fought at Badr and al-Khandaq, where he was hit in the arm vein, gave judgment on Banu Qurayza, and then died of his wound at the age of thirty-seven. The Throne shook at his death." },
    lesson: { text: "The life of Sa'd ibn Mu'adh: his conversion, his leadership, his wound at al-Khandaq, his judgment on Banu Qurayza and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sa'd ibn Mu'adh ibn al-Nu'man al-Ansari al-Awsi al-Ashhali, the great chief and martyr Abu Amr, a veteran of Badr, at whose death the Throne shook. He was fair, tall and handsome, with a beautiful face and beard.",
      chapters: [
        {
          title: "Chief of the Aws",
          paragraphs: [
            "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. He stood before his people, Banu Abd al-Ashhal, and said: How do you judge my standing among you? They said: You are our chief in excellence and the most blessed of us in leadership. He said: Then speaking to you is forbidden to me, men and women alike, until you believe in God and His Messenger. By God, not a man or woman remained in the houses of Banu Abd al-Ashhal who did not accept Islam.",
            "Before the migration Sa'd set out to perform the lesser pilgrimage and stayed with Umayya ibn Khalaf. He and Abu Jahl quarrelled, and Sa'd said to Umayya: I heard Muhammad claim that he will kill you. Umayya was frightened and said: By God, Muhammad does not lie. He tried not to go out to Badr, but Abu Jahl pressed him, so he went out, and God had him killed at Badr, as the truthful and trusted one had foretold.",
          ],
        },
        {
          title: "His Wound on the Day of al-Khandaq",
          paragraphs: [
            "Sa'd fought at Badr. On the day of al-Khandaq he passed by wearing a short coat of mail from which his forearm stuck out, saying: Wait a little, and Hamal will witness the battle. There is no harm in death when the appointed time comes. A man of Quraysh shot him with an arrow and it cut his arm vein. The Prophet (peace and blessings be upon him) cauterized it with fire, and his hand swelled. The blood flowed again and he cauterized it a second time, and it swelled again. When Sa'd saw that, he said: O God, if You have kept anything of the war with Quraysh, keep me for it, for there is no people I would rather fight for Your sake than a people who harmed Your Prophet, called him a liar and drove him out. And if You have ended the war between us and them, make this my martyrdom, and do not let me die until my eyes are cooled by Banu Qurayza.",
            "His vein held, and not a drop fell from it until Banu Qurayza surrendered to his judgment. The Prophet (peace and blessings be upon him) pitched a tent for him in the mosque so that he could visit him from nearby.",
          ],
        },
        {
          title: "His Judgment on Banu Qurayza",
          paragraphs: [
            "When Banu Qurayza surrendered to his judgment, he was brought on a donkey, worn out from his wound. The Prophet (peace and blessings be upon him) said to him: Advise me about these people. He said: I know that God has commanded you something about them, and that you will do it. He said: Yes, but advise me. He said: If I were in charge of them, I would have their fighters killed and their children taken captive. The Prophet (peace and blessings be upon him) said: By Him in whose hand is my soul, you have advised me about them with what God commanded me. And he said: He has judged among them with the judgment of God, which He judged from above seven heavens.",
            "When he had finished with the affair of Banu Qurayza, his vein burst open. The Prophet (peace and blessings be upon him) hurried to him and held him to his chest while the blood flowed. Abu Bakr came and said: Oh, how my back is broken for Sa'd! The Prophet (peace and blessings be upon him) said: Gently, Abu Bakr. And he said: O God, Sa'd has striven in Your way, believed Your Messenger and fulfilled what was on him, so accept his soul with the best acceptance with which You have accepted any soul. Sa'd opened his eyes and said: Peace be upon you, O Messenger of God. I bear witness that you are the Messenger of God. He died, may God be pleased with him, in the fifth year after the migration at the age of thirty-seven, and was buried at al-Baqi'.",
          ],
        },
        {
          title: "The Throne Shook at His Death",
          paragraphs: [
            "al-Dhahabi said: It is mutually reported that the Prophet (peace and blessings be upon him) said that the Throne shook at the death of Sa'd, rejoicing in him. When a silk garment woven with gold was brought and the Companions admired it, he said: By God, the handkerchiefs of Sa'd ibn Mu'adh in Paradise are finer than what you see.",
            "The Prophet (peace and blessings be upon him) said: If anyone were to escape the squeeze of the grave, Sa'd would have escaped it. He was squeezed once, and then it was eased for him. al-Dhahabi said: This squeeze has nothing to do with the punishment of the grave. It is a feeling the believer experiences, as he feels the pain of losing a child or a close friend. Aisha said: After the Prophet (peace and blessings be upon him) and his two companions, no one's loss was felt more severely by the Muslims than that of Sa'd ibn Mu'adh.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "khubayb-adi": {
    title: "Khubayb ibn Adi: The First to Establish Prayer Before Execution",
    plainLesson: { text: "Khubayb ibn Adi al-Ansari was captured on the day of al-Raji', sold in Mecca and killed in cold blood. He was the first to establish two units of prayer before being killed, and he prayed against his killers, and his prayer fell upon them." },
    lesson: { text: "The life of Khubayb ibn Adi: the treachery at al-Raji', his captivity in Mecca and his steadfastness at his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Khubayb ibn Adi ibn Amir al-Ansari, the martyr, who fought at Uhud and was among those the Prophet (peace and blessings be upon him) sent on the expedition of al-Raji'.",
      chapters: [
        {
          title: "The Treachery at al-Raji'",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) sent an expedition to Banu Lihyan, with Khubayb among them. When they reached al-Raji', the enemy betrayed them and called others against them. Some were killed, and Khubayb and Zayd ibn al-Dathina were taken captive. They sold the two in Mecca to be killed in retaliation for those of their own people killed at Badr, and Hujayr ibn Abi Ihab bought Khubayb to kill him for his father.",
          ],
        },
        {
          title: "In His Captivity in Mecca",
          paragraphs: [
            "Khubayb was held in the house of Mawiya, a freedwoman of Hujayr. After she became Muslim she used to tell that she looked through a crack in the door and saw him imprisoned with a cluster of grapes in his hand, as big as a man's head, from which he was eating, and at that time there was not a single grape in Mecca. He asked her for a razor to shave with, and asked their master to give him sweet water, to keep from him anything slaughtered on the stone altars, and to tell him when they meant to kill him, and they would tell him.",
          ],
        },
        {
          title: "The Two Units of Farewell",
          paragraphs: [
            "When they took him out to the unconsecrated land to kill him, having set up his wooden stake, he reached al-Tan'im and said: If you see fit, let me pray two units. They said: Go ahead. He prayed and then said: By God, were it not that you would think I prolonged it out of fear of death, I would have prayed more. So he was the first to establish prayer before being killed.",
            "Then he was raised on his stake and said: O God, count them one by one, kill them scattered, and leave none of them. Mu'awiya ibn Abi Sufyan said: I was among those who were present, and I saw Abu Sufyan throw me to the ground out of fear of Khubayb's prayer. They used to say that if a man is prayed against and lies down on his side, the prayer passes from him. He was killed in cold blood and crucified, may God be pleased with him, and his prayer fell upon those present, until one who attended that gathering said: By God, I never thought any of us would survive.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "amr-jamuh": {
    title: "Amr ibn al-Jamuh: The Lame Man Who Would Walk in Paradise",
    plainLesson: { text: "Amr ibn al-Jamuh, chief of Banu Salima, was lame, yet refused to stay behind from Uhud and said: I will walk with my limp in Paradise. He was martyred with his son Khallad in 3 AH." },
    lesson: { text: "The life of Amr ibn al-Jamuh: his conversion, his breaking of his idol Manaf and his martyrdom at Uhud.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Amr ibn al-Jamuh ibn Zayd al-Ansari al-Khazraji al-Salami, chief of Banu Salima, father of Mu'adh, Mu'awwidh, Khallad, Abd al-Rahman and Hind. He was lame.",
      chapters: [
        {
          title: "His Idol Manaf",
          paragraphs: [
            "Mus'ab ibn Umayr came to Medina to teach the people, and recited to Amr ibn al-Jamuh the opening of Surat Yusuf. Amr had an idol called Manaf. The young men of Banu Salima had already believed, and whenever night had passed they would enter the house of his idol and throw it upside down into the foulest pit. In the morning Amr would take it, wash it and perfume it, and they would do the same again, until once they broke it, tied it to a dead dog and threw it into a well.",
            "Amr saw what had happened and looked down at the idol in the well. He sent for his people and said: Are you not of the same mind as I am? They said: Yes, you are our chief. He said: Then I make you witness that I have believed in what was sent down to Muhammad. He accepted Islam and recited verses, among them: By God, if you were a god you would not be, you and a dog, in the middle of a well in a rope.",
          ],
        },
        {
          title: "Chief of Banu Salima",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) asked: O Banu Salima, who is your chief? They said: al-Jadd ibn Qays, though we consider him stingy. He said: And what disease is worse than stinginess? Rather your chief is the fair, curly-haired Amr ibn al-Jamuh.",
            "Amr did not take part at Badr, and he said to his sons: You kept me from Paradise on the day of Badr. By God, if I live, I will enter Paradise. When they set out on the day of Uhud, his sons stopped him and said: God has excused you. He went to the Messenger of God (peace and blessings be upon him) to complain of them, and he said: It is no matter if you do not stop him. Perhaps God will grant him martyrdom.",
          ],
        },
        {
          title: "I Will Walk with My Limp in Paradise",
          paragraphs: [
            "On the day of Uhud, when the Prophet (peace and blessings be upon him) said: Rise to a Garden whose width is the heavens and the earth, prepared for the righteous, Amr rose, though he was lame, and said: By God, I will walk in it in Paradise. He took his small shield, saying: O God, do not send me back. He fought until he was killed, together with his son Khallad, may God be pleased with them both.",
            "Umar ibn al-Khattab said: I had no concern that day but him. I looked for him and found him in the first rank. Amr ibn al-Jamuh and Abd Allah ibn Amr ibn Haram were shrouded in one shroud. It is reported that a flood damaged their grave after forty-six years, and when they were dug up they were found unchanged. One of them had been wounded and had put his hand on his wound, and he was buried that way.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "saad-rabi": {
    title: "Sa'd ibn al-Rabi': The Martyred Chieftain",
    plainLesson: { text: "Sa'd ibn al-Rabi' al-Ansari al-Khazraji, one of the chieftains of al-Aqaba, was paired in brotherhood by the Prophet (peace and blessings be upon him) with Abd al-Rahman ibn Awf. He was martyred, dying of his wounds, at Uhud in 3 AH." },
    lesson: { text: "The life of Sa'd ibn al-Rabi': his chieftainship on the night of al-Aqaba, his brotherhood with Abd al-Rahman ibn Awf and his martyrdom at Uhud.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sa'd ibn al-Rabi' ibn Amr al-Ansari al-Khazraji al-Harithi, a veteran of Badr, chieftain and martyr, one of the twelve chieftains on the night of al-Aqaba.",
      chapters: [
        {
          title: "A Brotherhood Without Parallel",
          paragraphs: [
            "The Prophet (peace and blessings be upon him) paired Sa'd ibn al-Rabi' and Abd al-Rahman ibn Awf as brothers. Sa'd resolved to give Abd al-Rahman half of his wealth and to divorce one of his two wives so that Abd al-Rahman could marry her after her waiting period. Abd al-Rahman declined and prayed for him. This is an example of the generosity of the Ansar that the record preserves in Sa'd ibn al-Rabi'.",
          ],
        },
        {
          title: "I Smell the Fragrance of Paradise",
          paragraphs: [
            "On the day of Uhud the Prophet (peace and blessings be upon him) said: Who will go and see for me what has become of Sa'd ibn al-Rabi'? Zayd ibn Thabit went out and moved among the slain until he found Sa'd wounded and at his last breath, with seventy wounds. He said: The Messenger of God (peace and blessings be upon him) commanded me to see whether you are among the living or the dead. Sa'd said: I am among the dead. Convey my greetings to the Messenger of God and say: Sa'd says, may God reward you on my behalf with the best that He has rewarded any prophet on behalf of his community. And convey my greetings to your people and tell them: You will have no excuse before God if harm reaches your Prophet while one of you still has an eye that blinks.",
            "In the narration of Zayd ibn Thabit, Sa'd said: Peace be upon the Messenger of God and upon you. Tell him: O Messenger of God, I smell the fragrance of Paradise. Then his soul departed, may God be pleased with him.",
          ],
        },
        {
          title: "Sa'd's Two Daughters and the Verse of Inheritance",
          paragraphs: [
            "The wife of Sa'd ibn al-Rabi' came with his two daughters and said: O Messenger of God, these are the two daughters of Sa'd. Their father was killed with you at Uhud as a martyr, and their uncle took their wealth and left them none, and they cannot be married unless they have wealth. He said: God will decide in this matter. Then the verse of inheritance was revealed. He sent for their uncle and said: Give the two daughters of Sa'd two thirds, give their mother an eighth, and what remains is yours. May God be pleased with Sa'd and reward him well on behalf of Islam.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- tabiiin ---
  "ibn-sirin": {
    title: "Muhammad ibn Sirin: Client of Anas ibn Malik",
    plainLesson: { text: "Muhammad ibn Sirin al-Basri, client of Anas ibn Malik (may God be pleased with him), was born two years before the end of Umar's caliphate. He heard Abu Hurayra, Ibn Abbas and Anas, and died in 110 AH at the age of seventy-eight, about a hundred days after al-Hasan al-Basri." },
    lesson: { text: "The life of Muhammad ibn Sirin, from his father's contract of freedom to his leadership of the people of Basra.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn Sirin, the imam and shaykh of Islam, Abu Bakr al-Ansari al-Basri, client of Anas ibn Malik, the servant of the Messenger of God (peace and blessings be upon him), may God be pleased with him.",
      chapters: [
        {
          title: "The Household of the Contract",
          paragraphs: [
            "His father Sirin was among the captives of Jarjaraya. Anas ibn Malik (may God be pleased with him) took him as his property and then made a contract of freedom with him for thousands in money. Sirin paid it and even hastened the payment before it was due. Anas held back from taking it when he saw that Sirin's wealth had grown through trade, so Sirin took the case to Umar (may God be pleased with him), who obliged Anas to accept the early payment.",
            "Muhammad was born two years before the end of Umar's caliphate (may God be pleased with him), and grew up in a household that knew the Quran, trade and faithfulness to one's word.",
          ],
        },
        {
          title: "Knowledge",
          paragraphs: [
            "He heard Abu Hurayra, Imran ibn Husayn, Ibn Abbas, Adi ibn Hatim, Ibn Umar, the judge Shurayh, Anas ibn Malik and many others (may God be pleased with them).",
            "Qatada, Ayyub al-Sakhtiyani, Yunus ibn Ubayd, Ibn Awn, Khalid al-Hadhdha and other leading Tabi'in narrated from him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Yunus ibn Ubayd said: Muhammad ibn Sirin died at the age of seventy-eight.",
            "He outlived his companion al-Hasan al-Basri by only a hundred days. When al-Hasan died in Rajab of the year 110, Muhammad ibn Sirin followed him a short time later. May God have mercy on them both.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "said-musayyib": {
    title: "Sa'id ibn al-Musayyib: Master of the Tabi'in",
    plainLesson: { text: "Sa'id ibn al-Musayyib al-Makhzumi, the scholar of Medina and master of the Tabi'in, was born in the caliphate of Umar and saw him. He heard Uthman and Ali (may God be pleased with them), performed the pilgrimage forty times, and died in 94 AH, the Year of the Jurists." },
    lesson: { text: "The life of Sa'id ibn al-Musayyib, master of the Tabi'in and scholar of the people of Medina.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sa'id ibn al-Musayyib ibn Hazn al-Makhzumi, the imam and eminent scholar Abu Muhammad al-Qurashi, the scholar of the people of Medina and master of the Tabi'in of his time.",
      chapters: [
        {
          title: "He Met the Caliphs",
          paragraphs: [
            "He was born in Medina two years into Umar's caliphate (may God be pleased with him), or four years in according to another report. He saw Umar and heard Uthman, Ali, Zayd ibn Thabit and Abu Musa (may God be pleased with them).",
            "Abd al-Rahman ibn Harmala said: I heard Ibn al-Musayyib say: I have performed the pilgrimage forty times.",
          ],
        },
        {
          title: "The Testimony of the Imams",
          paragraphs: [
            "Qatada said: I have never seen anyone more knowledgeable than Sa'id ibn al-Musayyib. Ali ibn al-Madini said: I know of no one among the Tabi'in with broader knowledge than Ibn al-Musayyib. In my view he is the most eminent of the Tabi'in.",
            "Yahya ibn Sa'id al-Ansari said: Sa'id often said in his gathering: O God, keep us safe, keep us safe.",
          ],
        },
        {
          title: "His Will and His Death",
          paragraphs: [
            "He instructed his family on three things: that no one chanting verses and no fire should follow his bier, and that they should hasten his burial, for if he had any good with God, that would be better than what he had.",
            "He died in the year 94, which was called the Year of the Jurists because so many of them died in it. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-zuhri": {
    title: "Ibn Shihab al-Zuhri: The Memorizer of His Age",
    plainLesson: { text: "Muhammad ibn Shihab al-Zuhri al-Qurashi al-Madani, the memorizer of his age. Malik said: Ibn Shihab remained, and he had no equal among the people. He died in 124 AH at the age of seventy-two." },
    lesson: { text: "The life of Ibn Shihab al-Zuhri, the memorizer of his age and imam of the people of hadith.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Muhammad ibn Muslim ibn Ubayd Allah ibn Abd Allah ibn Shihab al-Zuhri, the imam and eminent scholar, the memorizer of his age, Abu Bakr al-Qurashi al-Madani, who settled in Syria.",
      chapters: [
        {
          title: "Seeking Hadith",
          paragraphs: [
            "He was born in the year 56 according to Yahya ibn Bukayr. He narrated a little from Ibn Umar and Jabir ibn Abd Allah (may God be pleased with them), and stayed close to the imams of Medina until he became the memorizer of his age.",
            "According to Ahmad al-Ijli, Ibn Shihab heard three hadiths from Ibn Umar (may God be pleased with them).",
          ],
        },
        {
          title: "The Testimony of the Imams",
          paragraphs: [
            "Makhul was asked: Who is the most knowledgeable person you have met? He said: Ibn Shihab. They asked: Then who? He said: Ibn Shihab. They asked: Then who? He said: Ibn Shihab.",
            "Malik said: Ibn Shihab remained, and he had no equal among the people. Ibn Uyayna said: On the day al-Zuhri died, people held that no one knew the Sunnah better than he did.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Yahya al-Qattan said: al-Zuhri died in the year 124 or 123, and Abu Ubayd and Yahya ibn Ma'in agreed with him.",
            "al-Waqidi said: He died at the age of seventy-two, and his grave is in the Hijaz, on an estate of his. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "sufyan-thawri": {
    title: "Sufyan al-Thawri: Commander of the Believers in Hadith",
    plainLesson: { text: "Sufyan ibn Sa'id al-Thawri al-Kufi, the Commander of the Believers in hadith, was born in 97 AH and sought knowledge under his father's care. Ibn al-Mubarak said: I wrote from eleven hundred shaykhs and wrote from none better than Sufyan. He died in Sha'ban of 161 AH." },
    lesson: { text: "The life of Sufyan al-Thawri: his pursuit of hadith, his asceticism and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sufyan ibn Sa'id ibn Masruq al-Thawri, the imam and memorizer Abu Abd Allah al-Kufi, the mujtahid and author of the book al-Jami'.",
      chapters: [
        {
          title: "A Household of Hadith",
          paragraphs: [
            "He was born in the year 97, by agreement, and sought knowledge while still young through the care of his father, the truthful hadith scholar Sa'id ibn Masruq al-Thawri, who was among the companions of al-Sha'bi.",
            "Sufyan wrote, collected and compiled, and the authors of the major collections narrated from him in their books.",
          ],
        },
        {
          title: "Commander of the Believers in Hadith",
          paragraphs: [
            "Shu'ba, Ibn Uyayna, Abu Asim, Yahya ibn Ma'in and others said: Sufyan al-Thawri is the Commander of the Believers in hadith.",
            "Ibn al-Mubarak said: I wrote from eleven hundred shaykhs and wrote from none better than Sufyan. Yunus ibn Ubayd said: I have not seen anyone better than Sufyan. It was said to him: But you saw Sa'id ibn Jubayr, Ibrahim and Ata. He refused to put any of them on his level.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Yahya al-Qattan said: He died at the beginning of the year 161. al-Dhahabi said: The correct date is Sha'ban of the year 161, and so al-Waqidi recorded it.",
            "Yusuf ibn Asbat saw al-Thawri in a dream and asked: Which deed did you find best? He said: The Quran. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "sufyan-uyayna": {
    title: "Sufyan ibn Uyayna: Shaykh of Islam",
    plainLesson: { text: "Sufyan ibn Uyayna al-Hilali, of Kufa and then Mecca, the memorizer of his age and shaykh of Islam, was born in Kufa in 107 AH. He sought hadith as a boy until he became the imam of the Sacred Mosque, and he died in 198 AH." },
    lesson: { text: "The life of Sufyan ibn Uyayna, the memorizer of his age, from Kufa to Mecca.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Sufyan ibn Uyayna ibn Abi Imran Maymun al-Hilali, the great imam, memorizer of his age and shaykh of Islam, Abu Muhammad al-Kufi and then al-Makki.",
      chapters: [
        {
          title: "From Kufa",
          paragraphs: [
            "He was born in Kufa in the year 107. He sought hadith while still a youth, indeed a boy, met the elders, took a great deal of knowledge from them and mastered it.",
            "He collected and compiled, lived for a long time, and people crowded into his gathering until he became the shaykh of Islam of his time.",
          ],
        },
        {
          title: "The Memorizer of His Age",
          paragraphs: [
            "al-Dhahabi described him: the great imam, memorizer of his age and shaykh of Islam. He sought hadith as a boy, met the elders, and took from them a great deal of knowledge, mastering it and doing so excellently.",
            "He then settled in Mecca, and his gathering there became the destination of students of hadith, who came on pilgrimage, met him and took from him.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "One who heard from him late in life said: Whoever performs the pilgrimage after me will not see him. He died in the year 198.",
            "He was buried in Mecca, which he loved, where he had lived as a shaykh for its people. May God have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- tabiun2 ---
  "uways-qarani": {
    title: "Uways al-Qarani: the master of the Tabi'un of his time",
    plainLesson: { text: "Uways ibn Amir al-Qarani of Yemen, an ascetic among the best of the Tabi'un, devoted to his mother. He is mentioned in an authentic hadith narrated by Muslim from Umar, and he used to flee from fame." },
    lesson: { text: "The biography of Uways al-Qarani: his lineage, the Prophet's instructions about him, his meeting with Umar, his flight from people, and the reports about him that are not authentic.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Uways ibn Amir ibn Jaz' al-Qarani al-Muradi of Yemen, Abu Amr, from Qarn, a clan of Murad. Al-Dhahabi said: he was the exemplary ascetic and master of the Tabi'un of his time. He came to Umar, may Allah be pleased with him, as part of a delegation and narrated from him and from Ali, a small amount; he has no continuous chain of his own, but he is not to be judged weak, for he was among the pious friends of Allah and His sincere servants.",
      chapters: [
        {
          title: "What the Prophet, peace and blessings be upon him, told about him",
          paragraphs: [
            "Muslim narrated in his Sahih from Usayr ibn Jabir: whenever reinforcements from the people of Yemen came to Umar ibn al-Khattab, he would ask them: is Uways ibn Amir among you? Until he came upon Uways and said: are you Uways ibn Amir? He said: yes. He said: from Murad, then from Qarn? He said: yes. He said: did you have leprosy and recover from it except for a spot the size of a dirham? He said: yes. He said: do you have a mother? He said: yes.",
            "Umar told him that he had heard the Messenger of Allah, peace and blessings be upon him, say that Uways ibn Amir would come to you with the reinforcements of Yemen; that he had had leprosy and was cured of it except for a spot the size of a dirham; that he had a mother whom he treated with devotion; and that if he swore an oath by Allah, Allah would fulfill it; so whoever of you can ask him to seek forgiveness for you, let him do so. In another narration, the Prophet, peace and blessings be upon him, said: the best of the Tabi'un is a man called Uways.",
            "Umar asked him to seek forgiveness for him, and he did. Umar asked him where he was heading, and he said: Kufa. Umar said: shall I not write to its governor for you? He said: being among the lowly of the people is dearer to me. In a narration, he said to Umar: you have more right to seek forgiveness for me; you are the companion of the Messenger of Allah, peace and blessings be upon him.",
          ],
        },
        {
          title: "His devotion to his mother and his love of obscurity",
          paragraphs: [
            "The authentic hadith says that Uways left no one in Yemen except a mother of his, and that he called upon Allah, who removed the whiteness from him except for the spot the size of a dirham. In a weak narration he said: leave in my body of it something by which I remember Your blessing upon me; that narration has an unknown transmitter, so it is not established.",
            "The following year a man from the nobles of Kufa performed Hajj and met Umar, who asked him about Uways. He said: I left him shabby in appearance with few belongings. Umar told him what he had heard from the Prophet, peace and blessings be upon him, so the man went to Uways and asked him to seek forgiveness for him. Uways said: you are the more recent in a righteous journey, so seek forgiveness for me. Then he asked: you met Umar? He said: yes; so he sought forgiveness for him. Usayr said: the people came to know of him, and he departed on his way.",
          ],
        },
        {
          title: "His flight from fame",
          paragraphs: [
            "Usayr ibn Jabir narrated that a man from Kufa used to mock Uways and belittle him. When the man came to Umar, Umar asked about Uways and told him his story, then said to him: catch up with Uways, and I do not think you will catch him. The man came to him and asked for his supplication of forgiveness; Uways made it a condition that he not mock him and not tell anyone what he had heard from Umar, then he sought forgiveness for him.",
            "Usayr said: it was not long before his story spread in Kufa. I came to him and said: my brother, wondrous things reach us about you without our noticing? He said: there is nothing in this by which I seek standing among people, and every servant is only rewarded according to his deeds. When the talk spread, he fled. Usayr also narrated that there was a man in Kufa who spoke words no one was heard speaking; when asked about, they said: Uways. He went to him and said: what kept you away from us? He said: nakedness. His companions used to mock him and hurt him. He was offered a cloak and did not accept it at first, saying: they only hurt me.",
          ],
        },
        {
          title: "The reports about him that are not established",
          paragraphs: [
            "Al-Dhahabi cited other narrations in his entry and pointed out their weakness: a narration from Mubarak ibn Fadalah from Abu al-Asfar which he described as odd and singularly reported, and Abu al-Asfar is not known; a narration from Umar traced back to the Prophet that Uways will intercede for the likes of Rabi'ah and Mudar, one of whose transmitters al-Dhahabi declared unreliable; and he noted that the narration of al-Dahhak ibn Muzahim from Abu Hurayrah, with additions describing him, has no corroboration and was narrated by only one transmitter.",
            "What is authentically established about Uways is what Muslim narrated from Umar; the other descriptions and stories are not to be relied upon. His life remains a lesson in sincerity and devotion to parents, and in the fact that the people of Allah may live hidden and unregarded.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "rabi-khuthaym": {
    title: "Al-Rabi' ibn Khuthaym: the exemplary worshipper",
    plainLesson: { text: "Al-Rabi' ibn Khuthaym al-Thawri al-Kufi, Abu Yazid, a worshipping imam among the companions of Ibn Mas'ud, of few words and intense fear of Allah. He died in the year 65 AH." },
    lesson: { text: "The biography of al-Rabi' ibn Khuthaym: his companionship of Ibn Mas'ud, his few words, his worship and illness, his scrupulousness and truthfulness, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Rabi' ibn Khuthaym ibn A'idh, the exemplary worshipping imam Abu Yazid al-Thawri al-Kufi, one of the great figures. He reached the time of the Prophet, peace and blessings be upon him, and narrated from him indirectly, and narrated from Abdullah ibn Mas'ud and Abu Ayyub al-Ansari. His narration is little, but his standing is great, and he was counted among the most sensible of men.",
      chapters: [
        {
          title: "With Ibn Mas'ud",
          paragraphs: [
            "Abu Ubaydah ibn Abdullah ibn Mas'ud narrated that when al-Rabi' entered upon Ibn Mas'ud, he would admit no one until each person had finished with his companion. Ibn Mas'ud said to him: Abu Yazid, if the Messenger of Allah, peace and blessings be upon him, saw you he would love you; whenever I see you I remember the humble-hearted. Al-Dhahabi said: this is a great virtue for al-Rabi'.",
            "Al-Sha'bi said: al-Rabi' was the most scrupulous of Abdullah's companions. Abu Ya'la al-Thawri said: among Banu Thawr there were thirty men, not one of them below al-Rabi' ibn Khuthaym. Al-Sha'bi also said: I have never seen people more knowledgeable, more forbearing, or more abstinent from this world than the companions of Abdullah; were it not for what the Companions preceded them in, we would put no one ahead of them. Ibn Sirin said: I have never seen a people of black heads more understanding than the people of Kufa.",
          ],
        },
        {
          title: "His few words and truthful tongue",
          paragraphs: [
            "One of his companions said: I do not think al-Rabi' ibn Khuthaym has spoken a word in twenty years except a word that ascends. Another said: I accompanied al-Rabi' for twenty years and never heard from him a word to be faulted. A man said: I sat with al-Rabi' for years and he never asked me about anything of people's affairs, except that he once said to me: is your mother alive? And when it was said to him: how are you this morning? he would say: weak sinners, eating our provisions and awaiting our terms.",
            "He used to say: everything not sought for the face of Allah vanishes away. Al-Sha'bi said: al-Rabi' narrated to us, and he was one of the mines of truthfulness. When a man came asking him, he would say: fear Allah regarding what you know, and whatever has been kept from you, leave it to its Knower; for I fear for you from deliberate wrong more than I fear for you from mistakes. Then he would say: the innermost secrets, the innermost secrets, which are hidden from people; their only remedy is to repent and never return.",
          ],
        },
        {
          title: "His worship and patience in illness",
          paragraphs: [
            "Al-Rabi's daughter said: I used to say: father, will you not sleep? He would say: how can one who fears the night attack sleep? When someone entered upon him while the mushaf was in his lap, he would cover it. Sufyan al-Thawri narrated that he was carried to the prayer while stricken with paralysis, and it was said to him: you have been granted a dispensation. He said: I hear \"come to the prayer\"; if you can come to it even crawling, do so.",
            "It was said to him: if only you would seek treatment. He said: I remembered Aad and Thamud and the people of al-Rass and many generations in between; they had pains and they had physicians, and neither the treater nor the treated remains except that he has perished. Once he was feeding a stricken man khabis (a sweet dish), and it was said to him: does he even know what he is eating? He said: but Allah knows.",
            "When he received his stipend he would distribute it and keep only what sufficed him. Ibn al-Kawwa' said to him: point me to someone better than you. He said: one whose speech is remembrance, whose silence is reflection, and whose walk is contemplation, he is better than me.",
          ],
        },
        {
          title: "A hadith with five Tabi'un in its chain, and his death",
          paragraphs: [
            "Al-Rabi' narrated from Amr ibn Maymun, from Abd al-Rahman ibn Abi Layla, from a woman of the Ansar, from Abu Ayyub al-Ansari, that the Prophet, peace and blessings be upon him, said: is one of you unable to recite a third of the Quran in a night? That was hard on them, so he said: whoever recites Surah al-Ikhlas has recited a third of the Quran. Al-Dhahabi said: five Tabi'un gathered in its chain; al-Tirmidhi and al-Nasa'i narrated it, and al-Tirmidhi graded it hasan.",
            "It is said that al-Rabi' ibn Khuthaym died in the year sixty-five. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-aliya": {
    title: "Abu al-Aliyah al-Riyahi: the reciter and exegete",
    plainLesson: { text: "Abu al-Aliyah Rufay' ibn Mihran al-Riyahi al-Basri, a reciter, memorizer and exegete, became Muslim in the caliphate of Abu Bakr, recited to Ubayy ibn Ka'b, and was declared trustworthy by Abu Zur'ah and Abu Hatim." },
    lesson: { text: "The biography of Abu al-Aliyah: his knowledge of the Quran, his counsels, his stance on the fitnah of Siffin, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu al-Aliyah Rufay' ibn Mihran, the imam, reciter, memorizer and exegete al-Riyahi al-Basri, one of the great figures, was a client of a woman of Banu Riyah and then of Banu Tamim. He reached the time of the Prophet, peace and blessings be upon him, as a young man and became Muslim in the caliphate of Abu Bakr al-Siddiq.",
      chapters: [
        {
          title: "His knowledge of the Quran",
          paragraphs: [
            "Abu al-Aliyah heard from Umar, Ali, Ubayy ibn Ka'b, Abu Dharr, Ibn Mas'ud, Aisha, Abu Musa, Abu Ayyub, Ibn Abbas, Zayd ibn Thabit and others, and he memorized the Quran and recited it to Ubayy ibn Ka'b. Abu Amr al-Dani said: he took recitation incidentally from Ubayy, Zayd and Ibn Abbas, and it is said he recited to Umar. Abu al-Aliyah said: I recited the Quran ten years after the death of your Prophet, and I recited it to Umar three times.",
            "Abu Bakr ibn Abi Dawud said: no one after the Companions knows the Quran better than Abu al-Aliyah, and after him Sa'id ibn Jubayr. The two memorizers Abu Zur'ah and Abu Hatim declared him trustworthy. Mughirah said: the person of Basra most resembling Ibrahim al-Nakha'i in knowledge was Abu al-Aliyah.",
          ],
        },
        {
          title: "A client raised by knowledge",
          paragraphs: [
            "Abu al-Aliyah said: Ibn Abbas would seat me up on the couch while Quraysh sat below the couch, and Quraysh winked at one another about me. Ibn Abbas said: such is knowledge; it increases the noble in nobility and seats the owned slave upon couches. Al-Dhahabi said: that was the couch of the governor's residence when Ibn Abbas held it for Ali.",
            "It is narrated that a woman bought him and wanted to free him, and her cousins said: you free him so he goes to Kufa and we lose him? So she prepared a place for him in the mosque and said: you are released. When death attended him, he bequeathed a third of his wealth in the path of Allah, a third to the family of the Prophet's household, peace and blessings be upon him, and a third to the poor, and said: the released one places himself wherever he wishes.",
          ],
        },
        {
          title: "His counsels and scrupulousness",
          paragraphs: [
            "He would travel for days to a man to hear from him, checking his prayer: if he found him performing it well, he stayed with him; if he found him neglecting it, he departed and left him, saying: he is even more neglectful of what is beyond it. He said: learn the Quran five verses at a time, for it is better retained by you; Jibril used to bring it down five verses at a time.",
            "He said: learn the Quran, and when you have learned it do not turn away from it, and beware of these whims, for they sow enmity and hatred among you. Asim al-Ahwal said: I related it to al-Hasan and he said: by Allah, he has advised you sincerely and told you the truth. He said: you pray and fast more than those before you, but lying runs on your tongues. And he said: I hope that no servant perishes between two blessings: a blessing for which he praises Allah, and a sin from which he seeks Allah's forgiveness.",
            "He said: I learned writing and the Quran without my family noticing me, and no ink was ever seen on my garment. When more than four sat with him, he would rise and leave them.",
          ],
        },
        {
          title: "His stance on the fitnah, and his death",
          paragraphs: [
            "Abu al-Aliyah related that in the time of Ali and Mu'awiyah he set out as a young man fond of fighting, equipping himself well until he reached them, and there were two ranks whose ends he could not see: when these proclaimed takbir, those proclaimed takbir, and when these proclaimed tahlil, those proclaimed tahlil. He reconsidered and said: which of the two parties would my death make an unbeliever? And who forced me into this? He said: I did not stay until evening before I returned and left them. He said: Allah granted me two blessings and I do not know which is better: that He guided me to Islam, and that He did not make me a Haruri (Kharijite).",
            "Abu al-Aliyah died in Shawwal of the year ninety; al-Bukhari and others said the year ninety-three, and al-Mada'ini erred saying the year one hundred and six. He bequeathed that two palm leaves be placed in his grave.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-qilaba": {
    title: "Abu Qilabah al-Jarmi: the jurist who fled from judgeship",
    plainLesson: { text: "Abu Qilabah Abdullah ibn Zayd al-Jarmi al-Basri, the shaykh of Islam, fled from judgeship to al-Sham and was afflicted in his body while patient and thankful. He died around the year 104 AH." },
    lesson: { text: "The biography of Abu Qilabah: his knowledge and standing, his flight from judgeship, his warning against the people of whims, and his affliction and death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Qilabah Abdullah ibn Zayd ibn Amr al-Jarmi al-Basri, the imam and shaykh of Islam, from Jarm, a clan of Quda'ah. He came to al-Sham and settled in Darayya. Al-Dhahabi said: he was among the imams of guidance.",
      chapters: [
        {
          title: "His knowledge and standing",
          paragraphs: [
            "Abu Qilabah narrated from Anas ibn Malik, Thabit ibn al-Dahhak, Malik ibn al-Huwayrith, Amr ibn Salamah al-Jarmi, al-Nu'man ibn Bashir, Aisha and others; and narrating from him were Thabit al-Bunani, Qatadah, Ayyub al-Sakhtiyani, Khalid al-Hadhdha', Asim al-Ahwal, Dawud ibn Abi Hind, Yahya ibn Abi Kathir and many others. Ibn Sa'd said: he was trustworthy with much hadith. Muslim ibn Yasar said: if Abu Qilabah had been a non-Arab, he would have been the mobadh of mobadhs, meaning the chief of judges.",
            "Ayyub al-Sakhtiyani said: by Allah, he was among the jurists of sound minds, and I have not found in this garrison city anyone more knowledgeable of judgment than Abu Qilabah. Malik said: Ibn al-Musayyib and al-Qasim died leaving no books, and Abu Qilabah died and it reached me that he left a mule-load of books. Al-Dhahabi noted that he often narrated without a chain, and that Abu Hatim said: no tadlis is known of him.",
          ],
        },
        {
          title: "Fleeing from judgeship",
          paragraphs: [
            "When the judge of Basra died, Abu Qilabah was mentioned for the judgeship, and he fled until he reached al-Yamamah. Ayyub said: I met him after that and asked him, and he said: I have found nothing like the knowledgeable judge except like a man who fell into the sea: however he may swim, he will drown. Ayyub said: I found the most knowledgeable of people in judgment the most fervent in fleeing it and the most fearful of it.",
            "Ibn Jabir related that Abu Qilabah came to Abd al-Malik ibn Marwan, and it was said to him: he has come seeking refuge from al-Hajjaj, who wants him for the judgeship. Abd al-Malik wrote to al-Hajjaj commending him, and Abu Qilabah said: I will not leave al-Sham. He had come to Damascus, and Muslim ibn Yasar had said to its people: how if you were to see Abdullah ibn Zayd, Abu Qilabah? And not many days passed before he arrived among them.",
          ],
        },
        {
          title: "His warning against the people of whims",
          paragraphs: [
            "Abu Qilabah said: do not sit with the people of whims and do not converse with them, for I do not feel safe that they will not plunge you into their misguidance or confuse you about some of what you used to know. He said: if you relate the Sunnah to a man and he says: leave us from this and bring the Book of Allah, know that he is misguided.",
            "Khalid al-Hadhdha' used to say: when Abu Qilabah narrated three hadiths he would say: I have said too much. He said to Ayyub, seeing he had bought bad dates: did you not know that Allah has stripped every bad thing of its blessing? Umar ibn Abd al-Aziz entered upon him to visit him in illness and said to him: Abu Qilabah, be firm, lest the hypocrites gloat over us. Umar heard from him the hadith of the Uranites from Anas and said: you will not cease to be in goodness as long as this one, or one like him, is among you.",
          ],
        },
        {
          title: "His affliction and death",
          paragraphs: [
            "Al-Dhahabi said: our shaykh told me that Abu Qilabah was among those afflicted in body and religion: he was wanted for the judgeship and fled to al-Sham, and he died in the arish of Egypt in the year one hundred and four, his hands, feet and sight gone, yet with all that praising and thanking. It was also said he died in the year one hundred and five, and Ibn Ma'in said one hundred and six or seven.",
            "He bequeathed his books to Ayyub al-Sakhtiyani, and they were carried to him. Ayyub said: when the books came to me I informed Ibn Sirin and said to him: should I narrate from them? He said: yes; then he said: I neither command you nor forbid you.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-uthman-nahdi": {
    title: "Abu Uthman al-Nahdi: the long-lived mukhadram",
    plainLesson: { text: "Abu Uthman al-Nahdi, Abd al-Rahman ibn Mal, a mukhadram who reached both the pre-Islamic era and Islam; he became Muslim in the Prophet's time without seeing him, witnessed the conquests of Iraq and Persia, and prayed much. He died around the year 100 AH." },
    lesson: { text: "The biography of Abu Uthman al-Nahdi: his reaching the pre-Islamic era and Islam, his campaigns, his worship, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Uthman al-Nahdi, Abd al-Rahman ibn Mal, and it is said ibn Mulay, ibn Amr ibn Adi al-Basri, the imam and authority, the shaykh of the time, a long-lived mukhadram who reached both the pre-Islamic era and Islam, and campaigned in the caliphate of Umar and afterwards in several campaigns.",
      chapters: [
        {
          title: "From the pre-Islamic era to Islam",
          paragraphs: [
            "Al-Kalabadhi said: Abu Uthman became Muslim in the era of the Prophet, peace and blessings be upon him, without seeing him, but he paid the zakah to his governors. He was asked: did you reach the Prophet, peace and blessings be upon him? He said: yes, and I paid three alms to him without meeting him. He performed Hajj twice in the pre-Islamic era.",
            "He narrated about the days of the pre-Islamic era, saying: we used to worship a stone. We heard a caller calling: your lord has perished, so seek a lord; and we went out on every mount, hard and docile. While we were so, we heard a caller calling: we have found your lord, or something like it; we came, and there was a stone, and we slaughtered camels over it. And he saw Yaghuth, an idol of lead carried on a bare-backed camel: whenever it reached a valley it knelt in it, and they would say: your lord is pleased with this valley for you.",
          ],
        },
        {
          title: "His campaigns and companionship of the Companions",
          paragraphs: [
            "Abu Uthman narrated from Umar, Ali, Ibn Mas'ud, Ubayy ibn Ka'b, Bilal, Sa'd ibn Abi Waqqas, Salman al-Farisi, Hudhayfah, Abu Musa, Usamah ibn Zayd, Abu Hurayrah and Ibn Abbas. He said: I accompanied Salman al-Farisi for twelve years. He witnessed al-Yarmuk, al-Qadisiyyah, Jalula', Tustar, Nahavand and Azerbaijan.",
            "He said: I brought Umar, may Allah be pleased with him, the good news on the day of Nahavand. Narrating from him were Qatadah, Asim al-Ahwal, Humayd al-Tawil, Sulayman al-Taymi, Ayyub al-Sakhtiyani, Dawud ibn Abi Hind, Khalid al-Hadhdha' and many others. Ali ibn al-Madini, Abu Zur'ah and a group declared him trustworthy.",
          ],
        },
        {
          title: "His worship and his age",
          paragraphs: [
            "Mu'tamir ibn Sulayman said: Abu Uthman al-Nahdi used to pray until he fainted. Sulayman al-Taymi said: I believe Abu Uthman never acquired any worldly thing; his night was spent standing and his day fasting. Mu'adh ibn Mu'adh said: they held that Sulayman al-Taymi's worship was taken from Abu Uthman. It reached Asim that he used to pray a hundred rak'ahs between Maghrib and Isha.",
            "It is narrated that he performed Hajj sixty times between Hajj and Umrah. He said: a hundred and thirty years have come upon me, and there is nothing I have not come to disapprove of, except my hope, which remains as it is. Al-Dhahabi said: on this basis he is older than Anas ibn Malik, Sahl ibn Sa'd, Ibn Abbas and Aisha. Abu Hatim said: he was trustworthy and was the arif of his people.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Mada'ini, Khalifah ibn Khayyat and Ibn Ma'in said: he died in the year one hundred. Al-Fallas diverged, saying the year ninety-five, and other things were said. It was narrated that he was of Quda'ah and lived in Kufa, and when al-Husayn was killed he moved to Basra saying: I will not live in a town in which the son of the daughter of the Messenger of Allah, peace and blessings be upon him, was killed; this narration has a weak chain, so it cannot be asserted.",
            "Among what he narrated from Usamah ibn Zayd from the Prophet, peace and blessings be upon him: I stood at the gate of Paradise, and most of those entering it were the poor, while the people of wealth were held back.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ahnaf-qays": {
    title: "Al-Ahnaf ibn Qays: the master of Tamim and its forbearing one",
    plainLesson: { text: "Al-Ahnaf ibn Qays al-Tamimi, Abu Bahr, proverbial for his forbearance. He became Muslim in the Prophet's lifetime, was among the commanders of the armies, and led his people by his forbearance. He died around the year 67 AH." },
    lesson: { text: "The biography of al-Ahnaf: his Islam, Umar's testing of him, his forbearance, his conquests, his judgment, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Ahnaf ibn Qays ibn Mu'awiyah ibn Husayn, the great commander, the learned noble, Abu Bahr al-Tamimi, one of those proverbial for forbearance and mastery. His name was al-Dahhak, and it was said Sakhr; he became famous as al-Ahnaf for the hanaf of his feet, which is their crookedness and turning.",
      chapters: [
        {
          title: "His Islam and Umar's testing of him",
          paragraphs: [
            "He was the master of Tamim. He became Muslim in the lifetime of the Prophet, peace and blessings be upon him, and came to Umar in a delegation. Ahmad narrated in his Musnad that a man of Banu Layth met him while he was performing tawaf in the time of Uthman and gave him the good news that when the Prophet, peace and blessings be upon him, had sent him to Banu Sa'd to call them to Islam, he had supplicated for him: O Allah, forgive al-Ahnaf. Al-Ahnaf said: nothing is more hoped for by me than that.",
            "Umar kept him with himself for a year, testing him, and said to him: the Messenger of Allah, peace and blessings be upon him, warned us of every learned hypocrite, and I feared you might be one of them; so praise Allah, Ahnaf. Al-Ijli said: he was the master of his people, one-eyed, crooked-legged, ugly, short, with a single testicle; Umar kept him a year testing him, then said: this, by Allah, is the master. Ibn Sa'd said: he was trustworthy and reliable, with little hadith.",
          ],
        },
        {
          title: "His address before Umar",
          paragraphs: [
            "Abu Musa came to Umar with a delegation from Basra, among them al-Ahnaf. Each man spoke about his own concern, and al-Ahnaf was the last of the group. He praised Allah and extolled Him, then said: Commander of the Faithful, the people of Egypt dwell in the dwellings of Pharaoh and his companions, the people of al-Sham dwell in the dwellings of Caesar, the people of Kufa dwell in the dwellings of Khosrow with rivers and gardens, and the people of Basra dwell in a salty land whose dust never dries and whose pasture never grows; nothing reaches us except in something like an ostrich's gullet. So lift our lowly, strengthen our weak, increase our dependents in dependents and our men in men, make our dirham smaller and our qafiz bigger, and decree a river for us to drink sweet water from.",
            "Umar said: you are incapable of being like this one; this, by Allah, is the master. Umar mentioned Banu Tamim and reviled them, and al-Ahnaf stood and said: you have reviled them all together, yet they are but people, among them the righteous and the wicked. Umar said: you have spoken the truth. And Umar wrote to Abu Musa: admit al-Ahnaf, consult him, and listen to him.",
          ],
        },
        {
          title: "The forbearance by which he led",
          paragraphs: [
            "Al-Hasan said: I have not seen any noble of his people better than al-Ahnaf. He was asked: by what did they make you master? He said: if people found fault with water, I would not drink it. He said: I am not forbearing, but I make myself forbear. He said: no one disputed with me except that I took my affair by one of these: if he was above me, I acknowledged his standing; if he was below me, I raised my own worth above him; and if he was my equal, I outdid him in generosity. A man said to him: if you say one word, you will hear ten. He said: but if you say ten, you will not hear one.",
            "A man wanting to revile him said: by what did you become master? He said: by leaving what does not concern me, just as what concerns you of my affair does not concern you. He said: three things I mention only for one who would take heed: I never came to a sultan's door unless invited; I never entered between two people until they seated me between them; and I never mention anyone after he rises from my presence except with good. He said: whoever hastens to people with what they dislike, they say about him what they do not know. He said: I wonder at one who passes through the channel of urine twice, how can he be proud?",
            "He came upon people disputing over blood and said: arbitrate. They said: we arbitrated two blood-moneys. He said: that is yours to decide. When they fell silent he said: Allah ruled one blood-money, and the Prophet, peace and blessings be upon him, ruled one blood-money, and I fear you will be sought tomorrow and the people will accept from you nothing less than the like of the precedent you set. They said: return it to one blood-money.",
          ],
        },
        {
          title: "A commander in Khurasan and a man of worship",
          paragraphs: [
            "He was among the commanders of Ali's army on the day of Siffin, and Ibn Amir placed him over his vanguard in Khurasan. He met the people of Herat and routed them; then Ibn Amir sent him with four thousand, and they fought a severe battle and Allah routed the polytheists. Ibn Amir left him in charge of Khurasan, and he routed a great gathering that had assembled at Marw. Ibn Sirin said: al-Ahnaf used to charge saying: every leader owes it to himself to dye the spear-shaft or break it.",
            "It is said: most of his prayer was at night. He would place his finger on the lamp and say: take heed; and say: what drove you, Ahnaf, to do such and such on such and such a day? It was said to him: you are old and fasting weakens you. He said: I am preparing it for a long journey. He was heard saying: O Allah, if You forgive me, You are worthy of that; and if You punish me, I am worthy of that. And he once incurred major ritual impurity on a cold night while commander over Khurasan; he did not wake his servants, but broke the ice and washed.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He was a friend of Mus'ab ibn al-Zubayr and came to him in Kufa on a visit, and died at his home. Al-Fasawi said: he died in the year sixty-seven, and another said the year seventy-one. Mus'ab was seen walking in his funeral without an outer cloak. An old woman of Banu Sa'd stood at his grave and said: if you beat us to enjoying him in his life, you shall not beat us to praising him after his death; then she said: you were great in forbearance, abundant in peace, lofty in pillar.",
            "Al-Dhahabi said: Ibn Asakir compiled al-Ahnaf's entry exhaustively in several booklets. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- ulama-dawlatayn ---
  "hasan-basri": {
    title: "Al-Hasan al-Basri: the imam of the Tabi'un",
    plainLesson: { text: "Al-Hasan ibn Abi al-Hasan al-Basri was born in the caliphate of Umar ibn al-Khattab, may Allah be pleased with him, and his mother was a freed slave-woman of Umm Salamah, Mother of the Believers. He grew up in Wadi al-Qura, then became the imam of the people of Basra in knowledge and asceticism. He died at the start of Rajab in the year 110 AH, having lived about eighty-eight years." },
    lesson: { text: "The biography of al-Hasan al-Basri, from his upbringing to his imamate in knowledge and asceticism.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Hasan ibn Abi al-Hasan Yasar al-Basri, the imam of the Tabi'un, may Allah have mercy on him. His mother Khayrah was a freed slave-woman of Umm Salamah, Mother of the Believers, may Allah be pleased with her, and his father was among the captives of Maysan who settled in Madinah and was freed.",
      chapters: [
        {
          title: "His upbringing",
          paragraphs: [
            "Al-Hasan was born in Madinah in the caliphate of Umar ibn al-Khattab, may Allah be pleased with him, two years before its end. He grew up in Wadi al-Qura, attended Friday prayer with Uthman and heard him preach, and witnessed the Day of the House when he was fourteen years old.",
            "Mutarrif ibn al-Shikhkhir mentioned some of the qualities of the early generations, and it was said: the asceticism of al-Hasan, the scrupulousness of Ibn Sirin, the worship of Amir ibn Abd Qays, and the jurisprudence of Sa'id ibn al-Musayyib. They looked and found all of it complete in al-Hasan.",
          ],
        },
        {
          title: "Grief over the religion",
          paragraphs: [
            "Al-Hasan said: son of Adam, if you recite the Quran and then believe in it, your grief in this world will be long, your fear in this world will be intense, and your weeping in this world will be much.",
            "Ibrahim al-Yashkuri said: I never saw anyone with longer grief than al-Hasan; whenever I saw him I thought he had just been struck by a calamity.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Ibn Ulayyah said: al-Hasan died in Rajab of the year one hundred and ten. Abdullah ibn al-Hasan said that his father lived about eighty-eight years.",
            "His funeral was crowded: they prayed over him right after Friday prayer in Basra, and the people escorted him and thronged around him, so much so that the Asr prayer was not held in the congregational mosque because of the crowding. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-awzai": {
    title: "Al-Awza'i: the imam of the people of al-Sham",
    plainLesson: { text: "Abd al-Rahman ibn Amr al-Awza'i, the imam of the people of al-Sham in jurisprudence and hadith, settled in Beirut as a frontier garrison fighter until he died, in the year 157 AH." },
    lesson: { text: "The biography of al-Awza'i, imam of the people of al-Sham, and his frontier garrison duty in Beirut until his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abd al-Rahman ibn Amr al-Awza'i, the imam of the people of al-Sham in his time, may Allah have mercy on him, used to reside in the village of al-Awza', which is reached from Bab al-Faradis in Damascus.",
      chapters: [
        {
          title: "Seeking hadith",
          paragraphs: [
            "Al-Awza'i narrated from Ata ibn Abi Rabah, Abu Ja'far al-Baqir, Amr ibn Shu'ayb, Makhul, Qatadah, al-Zuhri, and others among the scholars of the Tabi'un.",
            "Al-Dhahabi described him saying: he was good, excellent and trustworthy, abundant in knowledge, hadith and jurisprudence, an authority.",
          ],
        },
        {
          title: "The frontier garrison in Beirut",
          paragraphs: [
            "Al-Awza'i moved to Beirut as a frontier garrison fighter until he died, combining knowledge and garrison duty in the path of Allah at one of the frontier posts of the Muslims.",
            "The people of al-Sham referred to his jurisprudence, and his life became a model of knowledge together with asceticism and jihad.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "A man came to one of the righteous and said: I saw in a dream as if a fragrant plant had been lifted away from the Maghreb. He said: if your dream is true, then al-Awza'i has died. They wrote that down and found it was so on that very day.",
            "Al-Awza'i died in the bathhouse, in the year one hundred and fifty-seven, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "al-layth": {
    title: "Al-Layth ibn Sa'd: the jurist of Egypt",
    plainLesson: { text: "Al-Layth ibn Sa'd of Egypt, its jurist, hadith scholar and chief. Al-Shafi'i said: al-Layth is a better jurist than Malik. He asked to be excused from governorship, and died in the middle of Sha'ban in the year 175 AH." },
    lesson: { text: "The biography of al-Layth ibn Sa'd, the jurist and hadith scholar of Egypt, and his standing with the imams.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Layth ibn Sa'd of Egypt, its jurist and hadith scholar in his time, may Allah have mercy on him.",
      chapters: [
        {
          title: "The imam of Egypt",
          paragraphs: [
            "Al-Dhahabi said: al-Layth was the jurist of Egypt, its hadith scholar, its dignitary and its chief, the one whose presence the province boasted of, so much so that the governor of Egypt, its judge and its overseer were under his direction, referring to his opinion and counsel.",
            "Al-Mansur wanted to appoint him as his deputy over the province, but he asked to be excused, preferring knowledge over governorship.",
          ],
        },
        {
          title: "The imams' testimony",
          paragraphs: [
            "Ahmad ibn Abd al-Rahman ibn Wahb heard al-Shafi'i say: al-Layth is a better jurist than Malik, except that his companions did not carry on his school. Harmalah said: I heard al-Shafi'i say: al-Layth follows the transmitted reports more closely than Malik.",
            "Ali ibn al-Madini said: al-Layth is firmly established.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Yahya ibn Bukayr and Sa'id ibn Abi Maryam said: al-Layth died in the middle of Sha'ban of the year one hundred and seventy-five, and Musa ibn Isa prayed over him.",
            "Khalid al-Sadafi said: I attended the funeral of al-Layth ibn Sa'd with my father; I have never seen a greater funeral. I saw all the people in sorrow, consoling one another.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibn-al-mubarak": {
    title: "Abdullah ibn al-Mubarak: the master of the scholars",
    plainLesson: { text: "Abdullah ibn al-Mubarak al-Marwazi, an imam in hadith, asceticism and jihad. When he died, Harun al-Rashid said of him: the master of the scholars has died. He died in Hit in Ramadan of the year 181 AH, at the age of sixty-three." },
    lesson: { text: "The biography of Abdullah ibn al-Mubarak: his memory, his knowledge, his campaigning, and his death in Hit.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abdullah ibn al-Mubarak, the imam, memorizer, ascetic and warrior, may Allah have mercy on him.",
      chapters: [
        {
          title: "The power of his memory",
          paragraphs: [
            "Sakhr, a friend of Ibn al-Mubarak, said: we were boys in the elementary school when Ibn al-Mubarak and I passed by a man giving a sermon. He preached a long sermon, and when he finished Ibn al-Mubarak said to me: I have memorized it. A man from the gathering heard him and said: let us hear it. So he repeated it, having memorized it.",
            "Ahmad ibn Hanbal said: I went to hear from Ibn al-Mubarak but did not reach him in time.",
          ],
        },
        {
          title: "The imam of the Muslims",
          paragraphs: [
            "Abu Ishaq al-Fazari said: Ibn al-Mubarak is the imam of all the Muslims. Al-Dhahabi said: this general statement means the Muslims of his time.",
            "When news of Ibn al-Mubarak's death reached Harun, Commander of the Faithful, he said: the master of the scholars has died; and he said: Fadl, give the people leave to offer us condolences for Ibn al-Mubarak.",
          ],
        },
        {
          title: "Campaigning and death",
          paragraphs: [
            "Ibn al-Mubarak used to campaign in the path of Allah, perform Hajj, and travel through the lands seeking hadith, until his journey ended at the frontier.",
            "He died in Hit in the month of Ramadan of the year one hundred and eighty-one, and said before he died: I am the son of sixty-three years. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-yusuf": {
    title: "Abu Yusuf the Judge: the pupil of Abu Hanifah",
    plainLesson: { text: "Abu Yusuf Ya'qub ibn Ibrahim al-Ansari al-Kufi, born in the year 113 AH, kept the company of Abu Hanifah for seventeen years and was the noblest of his pupils. He became the chief judge in the era of al-Rashid, died in the year 182 AH, and lived sixty-nine years." },
    lesson: { text: "The biography of Abu Yusuf the Judge, from his poverty and companionship of Abu Hanifah to the chief judgeship.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Yusuf Ya'qub ibn Ibrahim ibn Habib al-Ansari al-Kufi, the imam, mujtahid, great scholar and hadith scholar, the chief judge. He was born in the year one hundred and thirteen.",
      chapters: [
        {
          title: "Poverty and knowledge",
          paragraphs: [
            "His father was poor, with a humble shop, and Abu Hanifah used to look after Abu Yusuf with a hundred dirhams after a hundred. His father came to him one day and said: my son, do not stretch out your leg with Abu Hanifah, for you are in need. Abu Hanifah gave him a hundred dirhams and said: keep to the study circle, and when these run out, let me know.",
            "He kept the company of Abu Hanifah for seventeen years and learned jurisprudence from him; he was the noblest and most knowledgeable of his pupils, and imams such as Muhammad ibn al-Hasan trained under him.",
          ],
        },
        {
          title: "The chief judge",
          paragraphs: [
            "Yahya al-Barmaki said: Abu Yusuf came to us with jurisprudence as the least of what was in him, and he filled the two ends of the earth with his jurisprudence. He was the judge of all regions, and al-Rashid went to great lengths in honoring him.",
            "Ahmad ibn Hanbal said: the first hadith I wrote down was when I frequented Abu Yusuf. Yahya ibn Ma'in said: I have not seen among the people of legal reasoning anyone firmer in hadith, with a better memory or a sounder transmission, than Abu Yusuf.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Yahya al-Tamimi heard Abu Yusuf say at his death: everything I gave fatwa on, I have retracted, except what agreed with the Book and the Sunnah.",
            "He died on Thursday, the fifth of Rabi' al-Awwal, in the year one hundred and eighty-two, having lived sixty-nine years. His daily portion of worship was two hundred rak'ahs. May Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- zuhhad ---
  "fudayl": {
    title: "Al-Fudayl ibn Iyad: the most scrupulous of people",
    plainLesson: { text: "Al-Fudayl ibn Iyad al-Tamimi al-Khurasani, who lived as a neighbor of the Sacred Mosque, repented at the hand of a verse from Surah al-Hadid and became the most scrupulous of the people of his time and, in Abdullah ibn al-Mubarak's words, the most worshipful of people. He died in Makkah at the start of the year 187 AH." },
    lesson: { text: "The biography of al-Fudayl ibn Iyad: his repentance, his scrupulousness, and his worship until his death in Makkah.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Al-Fudayl ibn Iyad ibn Mas'ud al-Tamimi al-Yarbu'i al-Khurasani, Abu Ali, the shaykh of Islam of his era, was born in Samarkand, raised in Abiward, and then took up residence by the Sacred House of Allah until he died.",
      chapters: [
        {
          title: "The story of his repentance",
          paragraphs: [
            "In his early life al-Fudayl was a reckless young man who waylaid travelers on the road between Abiward and Sarakhs. The cause of his repentance was that he became infatuated with a slave girl, and as he was climbing the walls to reach her he heard a reciter reciting: \"Is not the time ripe for the hearts of those who believe to submit to Allah's reminder\" (al-Hadid 16). He said: Yes, my Lord, the time has come, and he turned back.",
            "That night he took shelter in a ruin where a band of travelers was staying. Some of them said: let us move on. Others said: not until morning, for al-Fudayl is on the road and will waylay us. He thought to himself: I spend my nights in sin while Muslim men fear me, and I see that Allah only brought me to them so that I would restrain myself. So he repented to Allah, and made his repentance take the form of taking up residence by the Sacred House.",
          ],
        },
        {
          title: "His pursuit of knowledge",
          paragraphs: [
            "He traveled in pursuit of knowledge and wrote down hadith in Kufa from Mansur, al-A'mash, Humayd al-Tawil, and a group of the Kufans and the Hijazis.",
            "Among those who narrated from him were Abdullah ibn al-Mubarak, al-Shafi'i, Sufyan ibn Uyaynah, Yahya al-Qattan, Bishr al-Hafi, Sari al-Saqati, and many others; and Sufyan al-Thawri narrated from him, though al-Thawri was the greatest of his shaykhs.",
          ],
        },
        {
          title: "His scrupulousness and fear of Allah",
          paragraphs: [
            "Abdullah ibn al-Mubarak said: the most scrupulous person I ever saw was al-Fudayl ibn Iyad. Harun al-Rashid said: I have not seen among the scholars anyone more scrupulous than al-Fudayl. Sharik ibn Abdullah said: Fudayl is an authority for the people of his time.",
            "Whenever he remembered Allah or heard the Quran, fear and sorrow would show on him and his eyes would overflow until those present pitied him. He was constantly sorrowful and deeply reflective.",
            "Among his sayings: a servant's awe of Allah matches his knowledge of Allah, and his renunciation of this world matches his longing for the Hereafter; and whoever acts on what he knows can dispense with what he does not know.",
          ],
        },
        {
          title: "His death in Makkah",
          paragraphs: [
            "He moved to Makkah and lived there in devotion until he died there at the start of the year one hundred and eighty-seven, during the caliphate of Harun al-Rashid.",
            "Al-Nasa'i said: trustworthy and reliable, a righteous man. Al-Ijli said: a trustworthy Kufan devoted to worship. The compilers of the six canonical collections narrated from him, may Allah have mercy on him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ibrahim-adham": {
    title: "Ibrahim ibn Adham: the master of the ascetics",
    plainLesson: { text: "Ibrahim ibn Adham al-Balkhi, the master of the ascetics, was one of the sons of the kings of Khurasan. He left kingship after a call he heard while out hunting, and lived in al-Sham eating from the work of his own hand until he died in the year 162 AH." },
    lesson: { text: "The biography of Ibrahim ibn Adham: his leaving kingship, his asceticism, and his working with his own hand until his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ibrahim ibn Adham ibn Mansur, Abu Ishaq al-Ijli al-Khurasani al-Balkhi, resident of al-Sham, the knowing imam and master of the ascetics, was born around the year one hundred and was one of the wealthy sons of kings.",
      chapters: [
        {
          title: "The call",
          paragraphs: [
            "His father had much wealth, servants and mounts, and hunting was made dear to Ibrahim. One day he rode his horse and a rabbit or a fox bolted before him, and he heard a call from behind him: you were not created for this, nor were you commanded to do this.",
            "He stopped but saw no one. Then he urged his horse on and heard the call louder, and then he heard it from the pommel of his saddle. He said: I have been alerted, alerted; a warner has come to me. By Allah, I will not disobey Allah after this day as long as Allah protects me. He dismounted from his horse, took a woolen cloak from one of his father's shepherds, threw his own clothes to him, and set out toward Iraq and then al-Sham.",
            "It is narrated that he met a man who taught him the greatest name of Allah; he supplicated by it and saw al-Khidr, peace be upon him, and that was the first opening granted to him.",
          ],
        },
        {
          title: "The bread of the lawful",
          paragraphs: [
            "He entered al-Sham and worked at harvesting, guarding orchards, and grinding wheat for a measure of grain, one hand doing the work. He ate from the work of his own hand and used to say: I only ever relished life in al-Sham; I came to eat my fill of lawful bread.",
            "He was asked how long he had stayed there and said: for twenty-four years. I did not come for a frontier post or for jihad; I came to eat my fill of lawful bread.",
            "One day he hired himself and a companion out for harvesting. The employer refused to hire Ibrahim because of his frailty, until he hired him for two-thirds of the wage. Ibrahim gave in charity whatever exceeded his need, and wept and said: as for us, we have collected our wages in full; would that I knew whether we gave our companion his due or not.",
          ],
        },
        {
          title: "From his asceticism and sayings",
          paragraphs: [
            "He said: there is an obligatory asceticism, which is abstaining from the unlawful; an asceticism of safety, which is abstaining from the doubtful; and an asceticism of merit, which is abstaining from the lawful.",
            "He said: whoever wants to repent should quit the business of wrongs and leave mixing with people. It was said to him: if only you would marry. He said: if I could divorce myself, I would.",
            "Sufyan al-Thawri said: Ibrahim ibn Adham resembled Ibrahim the intimate Friend of Allah; had he been among the Companions he would have been a man of excellence. Bishr al-Hafi said: I know of no scholar who did not trade away his religion for gain except Wahb ibn al-Ward, Ibrahim ibn Adham, Yusuf ibn Asbat, and Salm al-Khawwas.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Nasa'i said: he is trustworthy and reliable, one of the ascetics; and al-Daraqutni declared him trustworthy.",
            "He died, may Allah have mercy on him, in the year one hundred and sixty-two, and his grave is visited.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "dawud-tai": {
    title: "Dawud al-Ta'i: Abu Hanifah's ascetic pupil",
    plainLesson: { text: "Dawud al-Ta'i al-Kufi was one of the senior companions of Abu Hanifah in jurisprudence, then devoted himself to asceticism, seclusion and silence. He lived twenty years on three hundred dirhams and died in the year 162 AH, and it was also said 165 AH." },
    lesson: { text: "The biography of Dawud al-Ta'i: his jurisprudence, then his asceticism, his seclusion, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Dawud ibn Nasir al-Ta'i al-Kufi, Abu Sulayman, the exemplary imam, jurist and ascetic, was born some years after the year one hundred and was one of the senior imams of jurisprudence and legal reasoning.",
      chapters: [
        {
          title: "From jurisprudence to asceticism",
          paragraphs: [
            "Dawud excelled in knowledge at the hand of Abu Hanifah, may Allah have mercy on him, and was among the most eloquent of people and the most knowledgeable in Arabic, as Abu Nu'aym al-Fadl ibn Dukayn said.",
            "Then he turned to his own affair, kept to silence, preferred obscurity, and fled with his religion. It is said that he drowned his books, and a man asked him about a hadith and he said: leave me to hasten my soul's departure.",
            "Za'idah asked him about the interpretation of a verse and he said: the answer has been cut off. He struggled against his soul and trained it until he grew strong enough for seclusion. It was said to him: give me counsel. He said: fear Allah and honor your parents; fast this world and make your breaking of the fast death; and keep away from people without abandoning their congregation.",
          ],
        },
        {
          title: "The scholars' veneration of him",
          paragraphs: [
            "Sufyan al-Thawri venerated him and said: Dawud understood his affair well. Abdullah ibn al-Mubarak said: is the matter anything but what Dawud was upon?",
            "Sufyan ibn Uyaynah said: Dawud was one who knew, understood, and spoke with insight. Whenever he finished the prescribed prayer he would hurry home.",
          ],
        },
        {
          title: "His living and his sighing",
          paragraphs: [
            "He inherited four hundred dirhams from his mother and lived on them for thirty years; when they ran out, he began pulling apart the roofs of the little house and selling them. It is also said that he lived twenty years on three hundred dirhams.",
            "His neighbor Umm Sa'id said: there was a low wall between us and him, and I would hear his sighing most of the night without ceasing. Sometimes before dawn he would intone the Quran, and I would think that all bliss had been gathered into his chanting. No lamp was lit for him at night.",
            "Among his sayings: certainty is enough as asceticism, knowledge is enough as worship, and worship is enough as an occupation.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died, may Allah have mercy on him, in the year one hundred and sixty-two, and it was also said the year sixty-five. He left no one like him in Kufa.",
            "A great crowd attended his funeral, so that he was carried on two or three biers that broke from the crowding, and it is said that people stayed up three nights fearing they would miss his funeral.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "bishr-hafi": {
    title: "Bishr al-Hafi: the most perfect-minded of the people of Baghdad",
    plainLesson: { text: "Bishr ibn al-Harith al-Hafi al-Baghdadi traveled for hadith, narrating from Malik, al-Fudayl and Ibn al-Mubarak, then buried his books and kept to scrupulousness and sincerity. He died in the year 227 AH, six days before al-Mu'tasim." },
    lesson: { text: "The biography of Bishr al-Hafi: his journey for hadith, then his famous scrupulousness, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Bishr ibn al-Harith ibn Abd al-Rahman, Abu Nasr al-Marwazi and later al-Baghdadi, famous as al-Hafi (the Barefoot), the imam, hadith scholar, ascetic and godly man, was born in the year one hundred and fifty-two.",
      chapters: [
        {
          title: "The hadith journey, then leaving it",
          paragraphs: [
            "He traveled for knowledge and took from Malik ibn Anas, Sharik, Hammad ibn Zayd, al-Fudayl ibn Iyad, Abdullah ibn al-Mubarak, and a number of the imams.",
            "Then he buried his books. It was said to him: will you not narrate? He said: I do desire to narrate, and whenever I desire something I leave it. He used to say: hadith is not among the provisions for death; and he would seek Allah's forgiveness and say: keeping the chain of transmission in one's heart breeds conceit.",
          ],
        },
        {
          title: "Why he was called al-Hafi (the Barefoot)",
          paragraphs: [
            "He became famous as al-Hafi for how often he walked barefoot in his asceticism. It is narrated that he knocked on the door of al-Mu'afa ibn Imran and it was said: who is it? He said: Bishr al-Hafi. A servant girl in the house said: if you bought a pair of sandals for two daniqs, the name al-Hafi would leave you.",
            "He used to spin wool and sell it, and that was his living. He stayed in Abbadan, drinking seawater and refusing to drink from the sultan's ponds, until it harmed his insides.",
          ],
        },
        {
          title: "His scrupulousness and sincerity",
          paragraphs: [
            "Ibrahim al-Harbi said: Baghdad produced no one more perfect in mind than Bishr; for fifty years people followed in his footsteps, and no backbiting of a Muslim was ever known from him. Ahmad ibn Hanbal said: if Bishr had married, his affair would have been complete.",
            "A man heard him saying in his supplication: O Allah, You know that humiliation is dearer to me than honor, that poverty is dearer to me than wealth, and that death is dearer to me than remaining alive.",
            "Among his sayings: hunger purifies the heart, kills desire, and yields subtle knowledge. Conceal the good deed as you conceal the bad one, and do not do good in order to be remembered.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "Al-Daraqutni was asked about him and said: a mountain of an ascetic, trustworthy; he narrates only sound hadith.",
            "He died, may Allah have mercy on him, on a Friday in Rabi' al-Awwal of the year two hundred and twenty-seven, six days before the caliph al-Mu'tasim, having lived seventy-five years.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "maaruf-karkhi": {
    title: "Ma'ruf al-Karkhi: the blessing of the age",
    plainLesson: { text: "Ma'ruf al-Karkhi al-Baghdadi, the hallmark of the ascetics and the one whose supplication was answered. Ahmad ibn Hanbal and Sufyan ibn Uyaynah praised him. He died in the year 200 AH, and his grave is visited in Baghdad." },
    lesson: { text: "The biography of Ma'ruf al-Karkhi: his Islam, his asceticism, the answering of his supplication, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ma'ruf ibn Firuz al-Karkhi, Abu Mahfuz al-Baghdadi, the hallmark of the ascetics and the blessing of the age. His parents followed a religion other than Islam, and then both became Muslim.",
      chapters: [
        {
          title: "His early life",
          paragraphs: [
            "His parents handed him over as a small boy to a schoolmaster who would tell him: say \"the third of three\". Ma'ruf would say: rather, He is the One. The man would beat him, and he would run away, while his parents would say: if only he would come back.",
            "Then his parents became Muslim and he became Muslim, and he grew up in sincerity until he became a hallmark known for asceticism.",
          ],
        },
        {
          title: "The imams' testimony for him",
          paragraphs: [
            "Ma'ruf was mentioned before Imam Ahmad ibn Hanbal, and it was said: he has little knowledge. Ahmad said: hold on; is anything at all sought from knowledge except what Ma'ruf has reached?",
            "Sufyan ibn Uyaynah said to the people of Baghdad: what has become of that learned man among you? It was said: who is he? He said: Abu Mahfuz Ma'ruf. Then he said: the people of that city will remain in goodness as long as he remains among them.",
          ],
        },
        {
          title: "His sincerity and supplication",
          paragraphs: [
            "He was asked how he fasted and said: I began my lifetime fasting; whenever someone invited me, I ate and did not say that I was fasting.",
            "Among his sayings: when Allah wills ill for a servant, He closes the door of action to him and opens the door of argumentation for him. And: how many are the righteous, and how few are the truthful.",
            "One hot day he prayed for rain for his people, and they had not finished lifting up their garments before it rained. His supplication was answered in more than one case, so much so that Ibrahim al-Harbi said of his grave: it is the proven antidote, because of the proven answering of the supplication of the desperate at it.",
          ],
        },
        {
          title: "His death",
          paragraphs: [
            "He died, may Allah have mercy on him, in the year two hundred, which is the correct report as al-Khatib al-Baghdadi said; it was also said the year two hundred and four. His grave is visited in Baghdad.",
            "Imam Ibn al-Jawzi devoted four booklets to his virtues, may Allah have mercy on them both.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "shaqiq-balkhi": {
    title: "Shaqiq al-Balkhi: the ascetic warrior",
    plainLesson: { text: "Shaqiq ibn Ibrahim al-Balkhi, the shaykh of Khurasan, was a merchant who repented and wore wool for twenty years. He combined asceticism with campaigning until he was killed as a martyr in the battle of Kulan in the year 194 AH." },
    lesson: { text: "The biography of Shaqiq al-Balkhi: his repentance, his asceticism, his campaigning, and his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Shaqiq ibn Ibrahim al-Azdi al-Balkhi, Abu Ali, the ascetic imam and shaykh of Khurasan, the companion of Ibrahim ibn Adham, combined asceticism and jihad.",
      chapters: [
        {
          title: "The cause of his asceticism",
          paragraphs: [
            "Shaqiq's grandfather had three hundred villages, and Shaqiq went out to the land of the Turks as a merchant. He came upon idol worshippers and saw that their elder had a shaved beard, and said to him: you have a Creator and Maker who is capable of all things.",
            "The man said to him: your deeds do not match your words. You claimed He is capable of all things, yet you have wearied yourself coming all the way here seeking provision while your Provider is over there. This was the cause of his asceticism, may Allah have mercy on him.",
          ],
        },
        {
          title: "From poet to ascetic",
          paragraphs: [
            "He said: I was a poet, and Allah granted me repentance. I walked away from three hundred thousand dirhams, and I wore wool for twenty years without even knowing whether I was showing off.",
            "Until I met Abd al-Aziz ibn Abi Rawwad, who said to me: the matter is not in eating barley and wearing wool; the matter is that you know Allah in your heart and associate nothing with Him, that you be pleased with Allah, and that you trust what is in Allah's hand more than you trust what is in people's hands.",
            "And he said: if a man lived two hundred years without knowing these four, he would not be saved: knowing Allah, knowing the soul, knowing Allah's command and prohibition, and knowing the enemy of Allah and the enemy of the soul.",
          ],
        },
        {
          title: "The ascetic warrior",
          paragraphs: [
            "Along with his devotion and asceticism, Shaqiq was one of the leading fighters. Hatim al-Asamm said: we were with him as we faced the enemy on a day when heads were falling, and he said to me: how do you see yourself? I said: not well, by Allah. He said: but I see myself as if I were on my wedding night. Then he slept between the two ranks on his shield until he snored.",
            "He said: I took the clothing of humility from Sufyan al-Thawri, humble reverence from Isra'il, worship from Abbad ibn Kathir, and jurisprudence from Zufar.",
            "He said: the mark of repentance is weeping over what has passed, fear of falling into sin, abandoning evil companions, and keeping close to the righteous. He entered Nishapur among three hundred ascetics, and al-Ma'mun asked to meet him, but he refused.",
          ],
        },
        {
          title: "His martyrdom",
          paragraphs: [
            "He was killed as a martyr, may Allah have mercy on him, in the battle of Kulan in the year one hundred and ninety-four.",
            "He was one of the few who combined striving against the soul with striving against the enemy, until his life was sealed with martyrdom in the path of Allah.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  // --- rashidun ---
  "abu-bakr": {
    title: "Abu Bakr al-Siddiq: The Caliph of the Messenger of Allah",
    plainLesson: { text: "Abu Bakr al-Siddiq, the first of the Rightly Guided Caliphs, the companion of the Prophet, peace and blessings be upon him, in the cave, and the first of the men to believe. In two years of caliphate he stood firm on fighting the withholders of zakat, gathered the Quran into a single manuscript, and dispatched the armies of Iraq and al-Sham." },
    lesson: { text: "The life of Abu Bakr al-Siddiq: from the Saqifa to the Ridda wars, the compilation of the Quran and the launching of the conquests, then his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Bakr al-Siddiq, Abd Allah ibn Abi Quhafa, of Banu Taym ibn Murra of Quraysh, the first of the Rightly Guided Caliphs and the companion of the Messenger of Allah, peace and blessings be upon him, in the cave and in every scene of the call. A caliphate short in span, no more than two years, yet among the greatest means by which Allah preserved this religion: in it the ummah stood firm after the death of its Prophet, in it the Quran was gathered, and in it the armies of the conquests set out.",
      chapters: [
        {
          title: "His Upbringing and the Truth of His Companionship",
          paragraphs: [
            "Abu Bakr grew up in Mecca as a merchant from the nobles of Quraysh, known for trustworthiness, fine character and generous neighborliness, and he was among the most knowledgeable of Quraysh in the genealogies of the Arabs and their battle-days. Between him and the Prophet, peace and blessings be upon him, there was an old companionship before the prophethood, and when the Prophet was sent he believed in him without hesitation or doubt; he was named al-Siddiq for believing him in the event of the Night Journey and Ascension when others wavered.",
            "He used to call to Allah those he trusted, and a number of the best Companions accepted Islam at his hands: Uthman ibn Affan, al-Zubayr ibn al-Awwam, Abd al-Rahman ibn Awf, Sa'd ibn Abi Waqqas and Talha ibn Ubayd Allah. He spent his wealth freeing the weak who were tortured for Allah's sake, freeing seven of them, among them Bilal ibn Rabah, whom he bought from Umayya ibn Khalaf and freed for Allah. His father would say to him: Son, if only you freed strong men who would stand by you and defend you; and he would answer: Father, I want what is with Allah.",
          ],
        },
        {
          title: "With the Prophet, peace and blessings be upon him",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, chose Abu Bakr alone among his companions for company on the Hijrah, and he was the second of two in the cave, and the Quran came down mentioning this station until the Day of Resurrection: Grieve not. Lo! Allah is with us. Abu Bakr spent his wealth on the call time after time, until one day he brought all of it, and the Prophet, peace and blessings be upon him, asked him what he had kept for his family, and he answered that he had kept for them Allah and His Messenger.",
            "He was the Prophet's minister and adviser in private and in public; he consulted no one without consulting him. When the Prophet, peace and blessings be upon him, fell ill with the illness in which he died, he ordered Abu Bakr to lead the people in prayer, and he led the Muslims in his mosque for days, and the Companions understood from his being put forward for the prayer a sign of his being put forward for the caliphate after him.",
          ],
        },
        {
          title: "The Day of the Saqifa",
          paragraphs: [
            "When the Prophet, peace and blessings be upon him, died, the Ansar gathered at the portico of Banu Sa'ida intending to give the matter to Sa'd ibn Ubada. Word of it reached Abu Bakr and Umar, and they set out with Abu Ubayda ibn al-Jarrah, and a great discussion took place in which the Ansar were reminded of their merit and their support, and Abu Bakr stated that the Arabs would accept this matter only for Quraysh, because of their standing in lineage and homeland.",
            "Then Umar rose and pledged allegiance to Abu Bakr, and Abu Ubayda and those present pledged, and the general pledge took place the next day in the mosque, so the word of the Muslims united upon him. The historians named this the pledge of the Saqifa, and they said it was a sudden turn from whose evil Allah shielded the Muslims, because it was settled before division could spread.",
          ],
        },
        {
          title: "The Ridda Wars and the Withholders of Zakat",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, had hardly been buried when those of the Arabs who apostatized did so: Musaylima the Liar claimed prophethood in al-Yamama, Sajah among Banu Tamim, and Tulayha ibn Khuwaylid among Banu Asad, while others withheld the zakat and said: we pray but we will not pay. Some of the Companions hesitated to fight them, and Abu Bakr stood firm in a firmness history has preserved: \"By Allah! I will fight those who differentiate between the prayer and the Zakat as Zakat is the compulsory right to be taken from the property (according to Allah's orders) By Allah! If they refuse to pay me even a she-kid which they used to pay at the time of Allah's Messenger, peace and blessings be upon him, I would fight with them for withholding it.\"",
            "When Umar saw his resolve, he said that he knew it was the truth when he saw what Allah had opened his chest to. Abu Bakr then sent the battalions against the people of the Ridda and put Khalid ibn al-Walid at the forefront; he began with Tulayha, who fled, then marched to al-Yamama, where the Muslims fought Musaylima and his followers in a fierce battle until Musaylima was killed and his people were routed. That day a great number of the memorizers of the Quran were martyred, and the whole peninsula returned to obedience to Medina.",
          ],
        },
        {
          title: "The Compilation of the Quran",
          paragraphs: [
            "When the killing of the reciters of the Quran grew heavy on the day of al-Yamama, Umar feared that much of it would be lost with their loss, so he came to Abu Bakr and advised him to order its compilation. Abu Bakr hesitated to do what the Messenger of Allah, peace and blessings be upon him, had not done, and Umar kept returning to him until Allah opened his chest and he saw what Umar had seen.",
            "He entrusted the task to Zayd ibn Thabit, a discerning young man who had written the revelation for the Messenger of Allah, peace and blessings be upon him. Zayd tracked down the Quran, gathering it from palm stalks, thin white stones and the breasts of men, accepting only what two witnesses testified had been written in the Prophet's presence, peace and blessings be upon him, until he had gathered it in a single manuscript.",
            "The manuscripts remained with Abu Bakr until Allah took him, then with Umar for his lifetime, then with Hafsa bint Umar. Years later Uthman relied on them when he copied the codices and sent them to the provinces, so Abu Bakr's compilation was the original from which the ummah has read to this day.",
          ],
        },
        {
          title: "Directing the Conquests and His Death",
          paragraphs: [
            "In his last days he dispatched the armies to the frontiers: he sent Khalid ibn al-Walid to Iraq, and he conquered al-Hira and the surrounding land of the Euphrates, and he sent four commanders to al-Sham: Abu Ubayda ibn al-Jarrah, Yazid ibn Abi Sufyan, Shurahbil ibn Hasana and Amr ibn al-As. The conquest of al-Sham began at the end of his caliphate and was completed in the caliphate of Umar.",
            "Abu Bakr died in Jumada al-Akhira of 13 AH at sixty-three years of age, after a caliphate of two years and some months, and was buried beside the Messenger of Allah, peace and blessings be upon him, in the chamber of Aisha. Before his death he consulted the Companions on who should succeed him, and their view agreed on Umar, so he wrote his covenant to that effect and the ummah was at rest with it.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidaya wa-l-Nihaya", "al-Suyuti, Tarikh al-Khulafa", "Sahih al-Bukhari, hadith 1399", "Sahih al-Bukhari, hadith 4986"],
    },
  },
  "umar": {
    title: "Umar ibn al-Khattab: Commander of the Believers",
    plainLesson: { text: "Umar ibn al-Khattab, the second of the Rightly Guided Caliphs and the first to be called Commander of the Believers. In ten years Persia, al-Sham, Egypt and Jerusalem were conquered, the diwans, stipends, land tax and judiciary were established, and the Hijri calendar was introduced." },
    lesson: { text: "The life of Umar ibn al-Khattab: from his Islam to his caliphate, his conquests, the building of the state's diwans and his justice, then his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Umar ibn al-Khattab ibn Nufayl al-Qurashi al-Adawi, the second of the Rightly Guided Caliphs and the first to be named Commander of the Believers. A ten-year caliphate that changed the face of the world: in it the state of Persia collapsed, al-Sham, Egypt and Jerusalem were wrested from the Byzantines, and the foundations of administration, judiciary and finance were laid, on which the states of Islam ran for centuries.",
      chapters: [
        {
          title: "His Islam and Emigration",
          paragraphs: [
            "Before his Islam, Umar was among the harshest of Quraysh against the Muslims. Then he heard Surah Ta-Ha recited in his sister's house and his heart softened; he came to the Messenger of Allah, peace and blessings be upon him, and accepted Islam. On the day he became Muslim the Muslims went out to the mosque in two rows, Umar in one and Hamza in the other, and his Islam was an open support for them, so much so that Abd Allah ibn Mas'ud said they remained mighty from the time Umar became Muslim.",
            "He emigrated to Medina openly, without hiding: he announced his emigration, circumambulated the House and set out fearing no one. He witnessed Badr, Uhud, the Trench, the pledge of al-Ridwan and all the scenes, and he was among the closest advisers to the Prophet, peace and blessings be upon him, so much so that the Quran agreed with his view in several places; he said of himself: \"My Lord agreed with me in three things,\" among them the Station of Abraham and the verse of the veil.",
          ],
        },
        {
          title: "The Pledge and the Title Commander of the Believers",
          paragraphs: [
            "When Abu Bakr was on his deathbed he consulted the senior Companions on whom to appoint after him, and they agreed on Umar despite the severity they knew in him, because of the scrupulousness and strength of religion they knew in him; Abu Bakr wrote the covenant for him, and Umar was pledged allegiance with no disagreement worth mention.",
            "He was the first to be called Commander of the Believers; the historians record that the governors in the provinces wrote asking how to address him, and the matter settled on this title, by which the practice ran in Islam after him. In his caliphate the people differed over dating, and Ali ibn Abi Talib advised dating from the emigration of the Prophet, peace and blessings be upon him, and so the Hijri calendar came to be, with which the ummah works.",
          ],
        },
        {
          title: "The Great Conquests",
          paragraphs: [
            "In his reign came the battles that settled the matter of the two great empires: al-Qadisiyya in 15 AH under Sa'd ibn Abi Waqqas broke the power of Persia, and the Muslims entered al-Mada'in after it; al-Yarmuk in 15 AH under Abu Ubayda ibn al-Jarrah and Khalid ibn al-Walid broke the Byzantine hosts; and Nahawand in 21 AH was the last of Persia's gatherings.",
            "Amr ibn al-As conquered Egypt and its surroundings in 20 AH, and the people of Jerusalem stipulated that the caliph receive the keys of the city in person, so Umar set out from Medina, he and his servant taking turns on a single mount, until he entered it in 16 AH and wrote for its people his famous covenant of safety for their persons, property and churches.",
            "Conquest for him was not a day's booty; he built the lands after it: he founded Basra, Kufa and Fustat, and gave every province its commander, judge and market, and the people entered the religion in crowds.",
          ],
        },
        {
          title: "Building the State and the Diwans",
          paragraphs: [
            "Umar established the diwans of the army and the stipends: he recorded the names of the fighters and allotted their salaries by precedence in Islam, kinship to the Prophet, peace and blessings be upon him, and service, beginning with the people of Badr, then Uhud, then those after them; and he left the People of the Book on their religion under the protection of the Muslims and imposed the jizya on them.",
            "Over the Sawad land of Iraq the Companions differed, some saying it should be divided among those who took it. Umar consulted them for days until his view settled that the land remain in its people's hands, paying kharaj for it, so that it remain a flowing charity for the Muslims, generation after generation, and it was among the greatest of his fiqh in wealth.",
            "He separated the judiciary from governorship and appointed over it those he trusted, and he wrote to his judges and governors letters on the conduct of judgment and office. He never appointed any of his relatives to any post.",
          ],
        },
        {
          title: "His Asceticism and Justice",
          paragraphs: [
            "For all the breadth of the state, Umar lived the life of the poor of Medina: he wore patched clothes, ate coarse food, went about by night checking on the people, and carried flour on his back to widows. He used to say that he feared a beast might stumble in Iraq and Allah would ask him why he had not paved the road for it.",
            "His whole rule was built on the principle that authority is a responsibility, not a prize, the meaning of the Prophet's saying, peace and blessings be upon him: \"All of you are guardians and responsible for your wards and the things under your care.\" The Imam is the guardian of his subjects and is responsible for them. He used to say that if the people were struck by a calamity, the first to be asked would be the one in charge of their affair.",
            "Of his justice: he held his governors to account for their wealth and their works; whoever was proven to have betrayed was removed and fined, until his accounting reached the commanders of the conquests themselves.",
          ],
        },
        {
          title: "His Martyrdom and the Shura",
          paragraphs: [
            "At the dawn prayer in late 23 AH, Abu Lu'lu'a, the servant of al-Mughira ibn Shu'ba, stabbed him with a double-edged dagger while he was leading the people in prayer. He was carried to his house with a breath of life left in him, and he made the matter after him a shura among six of the remaining people of Badr: Uthman, Ali, Talha, al-Zubayr, Sa'd and Abd al-Rahman ibn Awf.",
            "He died days later and was buried beside his two companions, the Messenger of Allah, peace and blessings be upon him, and Abu Bakr, with Aisha's permission, may Allah be pleased with her. The people of the shura chose Uthman ibn Affan, and the matter passed to the third caliph with the state at its widest.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidaya wa-l-Nihaya", "al-Suyuti, Tarikh al-Khulafa", "Sahih al-Bukhari, hadith 402", "Sahih al-Bukhari, hadith 893"],
    },
  },
  "uthman": {
    title: "Uthman ibn Affan: Dhu al-Nurayn",
    plainLesson: { text: "Uthman ibn Affan, the third of the Rightly Guided Caliphs, named Dhu al-Nurayn for marrying two daughters of the Prophet, peace and blessings be upon him. He gathered the codex from which the ummah reads today, founded the first fleet, and was martyred besieged in his house while reading the Quran." },
    lesson: { text: "The life of Uthman ibn Affan: from his Islam and generosity to his pledge, the compilation of the codex and the conquests of his reign, then the turmoil and his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Uthman ibn Affan ibn Abi al-As al-Umawi al-Qurashi, the third of the Rightly Guided Caliphs, Dhu al-Nurayn because he married two daughters of the Prophet, peace and blessings be upon him. A generous, modest merchant among the earliest forerunners, and a caliph at whose hand the Quran was gathered into the codex from which the ummah reads to this day; his caliphate ended with the first great turmoil in the history of the Muslims.",
      chapters: [
        {
          title: "His Upbringing and Islam",
          paragraphs: [
            "Uthman grew up in one of the noblest houses of Quraysh in wealth and honor, and he was among the most forbearing and most modest of people. He accepted Islam at the call of his friend Abu Bakr al-Siddiq and was among the earliest forerunners, and he emigrated both emigrations: to Abyssinia with the weak, then to Medina.",
            "He married Ruqayya, the daughter of the Prophet, peace and blessings be upon him; when she died, the Prophet married him to her sister Umm Kulthum, and when she died he praised him with words indicating that had he had a third daughter he would have married her to him. No one before him or after him joined the two daughters of a prophet in marriage, so he was named Dhu al-Nurayn, Possessor of the Two Lights.",
          ],
        },
        {
          title: "His Generosity and Modesty",
          paragraphs: [
            "Uthman's wealth was wholly in the way of Allah: he bought the well of Ruma from its owner when its price bore heavily on the Muslims and endowed it for them, and he equipped the Army of Hardship in the Tabuk campaign with money, camels and gear until the Prophet, peace and blessings be upon him, praised him and said that nothing he did after that day would harm him.",
            "He was among the most modest of people. The Prophet, peace and blessings be upon him, was once in his house in some state of his attire when Abu Bakr entered, then Umar, and he did not change his sitting; when Uthman asked permission, he sat up and set his clothes right. Aisha asked him about that and he said: \"Should I not show modesty to one whom even the Angels show modesty.\"",
          ],
        },
        {
          title: "The Pledge After the Shura",
          paragraphs: [
            "When Umar was stabbed he made the matter a shura among six, and Abd al-Rahman ibn Awf took the choosing upon himself: he consulted the people for three days and their nights, asking women and men, soldiers and delegations, then gathered the six in the mosque, took Uthman's hand and pledged to him. His pledge was in late 23 AH.",
            "In his early years he followed the path of the two shaykhs before him: consultation, gentleness and care for the people of precedence, and he expanded the stipends and the conquests widened, until al-Zuhri said that he held the caliphate twelve years, six of them with the people finding nothing against him.",
          ],
        },
        {
          title: "The Compilation of the Codex",
          paragraphs: [
            "Hudhayfa ibn al-Yaman returned from campaigning with the people of al-Sham in the conquest of Armenia and Azerbaijan, alarmed by the people's differences in recitation until some of them nearly declared one another false. He came to Uthman and said: \"O chief of the Believers! Save this nation before they differ about the Book as Jews and the Christians did before.\"",
            "Uthman asked Hafsa for the manuscripts Abu Bakr had gathered, and appointed four: Zayd ibn Thabit, Abd Allah ibn al-Zubayr, Sa'id ibn al-As and Abd al-Rahman ibn al-Harith ibn Hisham, and he ordered the three Qurashis that whatever they disagreed on with Zayd they write in the tongue of Quraysh, for the Quran was revealed in their tongue.",
            "When the codices had been copied he returned the manuscripts to Hafsa, sent a codex to every province, and ordered all other sheets and codices burnt, cutting off the material of difference from the ummah. The ummah united upon this codex, and it is the one in the hands of the Muslims in the east and west of the earth to this day.",
          ],
        },
        {
          title: "The Conquests and the First Fleet",
          paragraphs: [
            "In his reign the Muslims took to the sea for the first time: he gave Mu'awiya ibn Abi Sufyan, the governor of al-Sham, leave to raid by sea after Umar had refused it, and Cyprus was conquered in 27 AH. In the army was Umm Haram bint Milhan al-Ansariyya, who died there and was buried there, as the Prophet, peace and blessings be upon him, had given her glad tidings of. In his reign Abd Allah ibn Sa'd ibn Abi Sarh conquered Ifriqiya, and Uthman had appointed him over Egypt.",
            "On land the conquests of Persia, Sijistan, Kirman, Khurasan and Tabaristan were completed, and Abd Allah ibn Sa'd ibn Abi Sarh pushed deep into Ifriqiya west of Egypt. Uthman expanded the Sacred Mosque and the Prophet's Mosque and bought the land of the expansion with his own money, and the provinces flourished in his reign with a prosperity they had not known before.",
          ],
        },
        {
          title: "The Turmoil and His Martyrdom",
          paragraphs: [
            "In the last years of his caliphate the state's condition changed with its vastness, the abundance of wealth and the entry of new peoples; criticism of some of his governors and of his Umayyad relatives multiplied, and rabble from the provinces gathered in Medina protesting. He granted them much of what they asked, then they broke faith and besieged his house.",
            "Uthman refused to fight them though the Companions advised him otherwise, saying he would not shed a Muslim's blood nor be the first to spill it in the ummah after its Prophet, and he was patient until they stormed the house in Dhu al-Hijja of 35 AH and killed him while he was reading the codex, at eighty-some years of age.",
            "The way of Ahl al-Sunna in what took place between the Companions after that is to refrain from wading into it and to declare pleasure with them all. The Prophet, peace and blessings be upon him, said: \"Do not revile my Companions, do not revile my Companions. By Him in Whose Hand is my life, if one amongst you would have spent as much gold as Uhud it would not amount to as much as one mudd on behalf of one of them or half of it.\"",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidaya wa-l-Nihaya", "al-Suyuti, Tarikh al-Khulafa", "Sahih Muslim, hadith 2401", "Sahih Muslim, hadith 2540", "Sahih al-Bukhari, hadith 4987"],
    },
  },
  "ali": {
    title: "Ali ibn Abi Talib: The Fourth Caliph",
    plainLesson: { text: "Ali ibn Abi Talib, the fourth of the Rightly Guided Caliphs, the Prophet's cousin, the ward of his house and the husband of Fatima. Among the most learned and bravest of the Companions, he slept on the Prophet's bed on the night of the Hijrah, was given the banner on the day of Khaybar, and was martyred in the mosque of Kufa in 40 AH." },
    lesson: { text: "The life of Ali ibn Abi Talib: from his upbringing in the house of prophethood to his merits, his caliphate and its events, then his martyrdom.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Ali ibn Abi Talib ibn Abd al-Muttalib al-Hashimi, the fourth of the Rightly Guided Caliphs, the cousin of the Prophet, peace and blessings be upon him, the ward of his house, the husband of his daughter Fatima, and the father of the two grandsons al-Hasan and al-Husayn. He combined knowledge, courage and asceticism, and his caliphate was the hardest years of turmoil for the ummah; he was patient in them until he met Allah, martyred at the place of prayer.",
      chapters: [
        {
          title: "In the House of Prophethood",
          paragraphs: [
            "Ali grew up in the house of the Prophet, peace and blessings be upon him: Abu Talib took charge of him, then the Prophet took charge of him, and he was among the first to accept Islam and the first of the boys to do so. On the night of the Hijrah he slept on the Prophet's bed, ransoming him with himself while the polytheists lay in wait around the house, then he delivered the trusts to their owners and caught up with the emigrants.",
            "The Prophet, peace and blessings be upon him, married him to his daughter Fatima, the mistress of the women of Paradise, and she bore him al-Hasan and al-Husayn, of whom the Prophet, peace and blessings be upon him, praised that they are the two masters of the youth of Paradise. Ali witnessed all the scenes, and in the wars he was the bearer of the banner and the striker of the sword.",
          ],
        },
        {
          title: "His Merits with the Prophet, peace and blessings be upon him",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, left him in charge of Medina during the Tabuk campaign, and Ali said to him: Do you leave me behind among the children and women? The Prophet, peace and blessings be upon him, said to him: \"Will you not be pleased that you will be to me like Aaron to Moses? But there will be no prophet after me.\"",
            "On the day of Khaybar the Prophet, peace and blessings be upon him, gave him the banner, having said: \"Tomorrow I will give this flag to a man through whose hands Allah will give us victory. He loves Allah and His Apostle, and he is loved by Allah and His Apostle.\" He gave it to Ali, whose eyes were sore; he prayed for him and he was cured, and Allah opened the fortresses of Khaybar at his hands.",
          ],
        },
        {
          title: "Under the Caliphs Before Him",
          paragraphs: [
            "In the caliphates of the two shaykhs and of Uthman, Ali was among the senior people of counsel and judgment, consulted in the great matters and pointing to the right; of his counsel that remained is his advice to Umar to date from the Hijrah. In Uthman's reign he supported the compilation of the codex and said that had he been in charge he would have done with it what Uthman did.",
            "He was among those who defended Uthman, and he sent his two sons al-Hasan and al-Husayn to guard his house, and he was not pleased with what befell him; letters and exchanges passed between him and those agitating, which the people of the seerah record. When Uthman was killed, no one remained around whom the people would gather but Ali.",
          ],
        },
        {
          title: "His Caliphate and Its Events",
          paragraphs: [
            "Ali was pledged allegiance after Uthman's martyrdom in 35 AH, and he moved the seat of the caliphate from Medina to Kufa for its position among the provinces. In his days came the great events history names the turmoil: the Battle of the Camel in 36 AH, then Siffin with Mu'awiya ibn Abi Sufyan in 37 AH, then the matter of the arbitration, then the Khawarij rose and the Battle of al-Nahrawan took place in 38 AH.",
            "This lesson conveys the events as they are in the books of history, without preference and without disparagement of any of the Companions. The way of Ahl al-Sunna is to refrain from what broke out among them, believing that they exercised their judgment, so whoever was right was right and whoever erred erred, and all of them are with Allah among the people of merit; what is required is to declare pleasure with them all and to hold the tongue from reviling them.",
            "He ruled his caliphate with open justice: he brought near the people of merit, gave from the treasury equally, was strict with the governors over the public wealth, and never singled out his relatives for anything of the Muslims' due.",
          ],
        },
        {
          title: "His Knowledge and Martyrdom",
          paragraphs: [
            "Ali was among the most knowledgeable of the Companions in the Quran and its interpretation, in judgment, inheritance law and wisdom. The people preserved from him sermons and words on asceticism and admonition, some of which were later gathered in books, and the scholars of Kufa among the Successors, like Ibrahim al-Nakha'i and his companions, trained at his hands and at the hands of those who took from him.",
            "On a Ramadan dawn in 40 AH he went out to the dawn prayer in the mosque of Kufa, and Abd al-Rahman ibn Muljam the Kharijite struck him on the head with a poisoned sword; he died days later, at sixty-three years of age, and it is said he was buried in Kufa. With him ended the Rightly Guided Caliphate, of which the Prophet, peace and blessings be upon him, said it would be thirty years.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidaya wa-l-Nihaya", "al-Suyuti, Tarikh al-Khulafa", "Sahih al-Bukhari, hadith 4416", "Sahih al-Bukhari, hadith 4210", "Sahih Muslim, hadith 2404"],
    },
  },
  "abu-hanifa": {
    title: "Abu Hanifa al-Nu'man: the Imam of Kufa",
    plainLesson: { text: "Abu Hanifa al-Nu'man ibn Thabit, the imam of fiqh in Kufa, born in 80 AH; he lived to see Anas ibn Malik. He was a cloth merchant, then his circle in the mosque of Kufa became the greatest circle of fiqh. He refused the office of judge and was beaten and imprisoned, and he died in Baghdad in 150 AH." },
    lesson: { text: "The life of Imam Abu Hanifa, from his upbringing in Kufa to his school of fiqh, his patience under the rulers' harm, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Imam Abu Hanifa al-Nu'man ibn Thabit, a client of the Banu Taym Allah ibn Tha'laba, said to be of Persian descent, the imam of the people of Iraq in fiqh. He was born in Kufa in the year eighty, while the younger Companions were still alive, and he saw Anas ibn Malik when he came to the people of Kufa. He lived as a scrupulous merchant, then his circle in fiqh became the most famous circle of learning of his time.",
      chapters: [
        {
          title: "Raised as a Merchant",
          paragraphs: [
            "Al-Nu'man ibn Thabit grew up in Kufa; his father Thabit's family was originally from Kabul. Abu Hanifa was a khazzaz, a seller of silk cloth, with a well-known shop in the house of Amr ibn Hurayth, handsome in face, fine in dress, pleasant in scent, known for honesty in his buying and selling.",
            "He was a man of truthfulness, never suspected of lying. His heart inclined to knowledge, so he took from the greatest of the Successors; the greatest of his teachers was Ata ibn Abi Rabah, and he also related from al-Sha'bi and a number of the jurists of his time.",
          ],
        },
        {
          title: "The Fiqh Circle in Kufa",
          paragraphs: [
            "Abu Hanifa sat giving fatwa to the people in the mosque of Kufa, and students gathered to him from every horizon. His circle was one of reasoning and fiqh: a question would be put to him, each of his companions would give his view on it, and when the matter settled on an opinion, it was written down.",
            "People were at ease with him: the scholars bore witness for him. Ibn al-Mubarak was asked about him and Malik, which of them had more fiqh, and he chose Abu Hanifa. And Yahya ibn Sa'id al-Qattan said: we do not belie Allah, we have heard nothing finer than the opinion of Abu Hanifa.",
          ],
        },
        {
          title: "His Companions",
          paragraphs: [
            "A group of imams trained at his hands and carried his fiqh through the lands, among them the judge Abu Yusuf, Muhammad ibn al-Hasan al-Shaybani, and Zufar ibn al-Hudhayl, who became the pillars of his school; Muhammad ibn al-Hasan wrote its books, with which the caravans flew.",
            "His school spread after him until it became one of the most widely followed schools in the lands of Islam: in Iraq, beyond the river, Persia, India, al-Sham, Egypt and elsewhere.",
          ],
        },
        {
          title: "Refusing the Judiciary",
          paragraphs: [
            "The rulers wanted to appoint him judge, but he refused. Ibn Hubayra had him beaten for it, and he did not go back; then others pressed him and he held back, so he was imprisoned, and he bore prison and beating and would not yield to what he disliked.",
            "He held that devoting himself to knowledge and teaching it was better for him than an office that constrains its holder, and he remained firm upon what he was upon until his term came.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Abu Hanifa died in the year one hundred and fifty, at seventy years of age, and was buried in Baghdad, where he has a great dome and a splendid shrine.",
            "He left behind his son Hammad the jurist, a man of knowledge, religion, righteousness and complete scrupulousness: when his father died he held many deposits belonging to absent people, so he asked the ruler's leave to move them to himself, and the ruler said to him: keep them with you, for you are trustworthy; so he weighed them, took charge of them and kept them for their owners.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "malik": {
    title: "Malik ibn Anas: the Imam of Dar al-Hijra",
    plainLesson: { text: "Malik ibn Anas al-Asbahi, the imam of Dar al-Hijra, born in Medina in 93 AH. He took from Nafi the client of Ibn Umar, from Ibn Shihab al-Zuhri and from many others, and he composed the Muwatta. The governor of Medina Ja'far ibn Sulayman had him beaten, and he bore it patiently. He died in 179 AH." },
    lesson: { text: "The life of Imam Malik, from his upbringing in Medina to his composition of the Muwatta, the ordeal of the beating, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Imam Malik ibn Anas al-Asbahi, the imam of Dar al-Hijra and the shaykh of Islam in his time. He was born in Medina in the year ninety-three, the year Anas ibn Malik, the servant of the Messenger of Allah, peace and blessings be upon him, died, and he grew up there seeking knowledge until he became the most learned of its people and the reference of the Muslims in hadith and fiqh.",
      chapters: [
        {
          title: "Growing Up in Medina",
          paragraphs: [
            "Malik grew up in Medina in protection and comfort, and sought knowledge while young. He took from Nafi the client of Ibn Umar, from Ibn Shihab al-Zuhri, and before them in the chain of knowledge from Sa'id ibn al-Musayyib, and from a number of the jurists and hadith scholars of Medina.",
            "He would not leave Medina except for hajj, out of reverence for what had come out of it of the hadith of the Messenger of Allah, peace and blessings be upon him, and he sat giving fatwa and relating hadith in its Prophetic mosque.",
          ],
        },
        {
          title: "The Muwatta",
          paragraphs: [
            "Malik gathered his book the Muwatta from the hadith of the Prophet, peace and blessings be upon him, the practice of the people of Medina and the sayings of its imams, and it became one of the most noble books composed in Islam. Countless people related it from him, until those who related it from him approached one thousand four hundred, as al-Dhahabi counted.",
            "Scholars old and new have never ceased to give the utmost care to relating and knowing the Muwatta, and of Allah's mercy upon this book is that the generations of scholars after Malik composed commentaries on it, mustakhrajs and works on its narrations.",
          ],
        },
        {
          title: "His Standing with Caliphs and Scholars",
          paragraphs: [
            "Malik grew great in people's eyes; caliphs and governors entered upon him in his house to hear from him. He would sit for fatwa with the bearing of kings, in awe and dignity, and he would not raise his voice when relating from the Messenger of Allah, peace and blessings be upon him.",
            "The imams of the regions carried from him, among them al-Shafi'i, who carried the Muwatta from him as will come, and among them the people of Egypt, Iraq, al-Sham, Khurasan, the Maghreb and al-Andalus, and his followers became the majority in the Maghreb and al-Andalus.",
          ],
        },
        {
          title: "The Ordeal of the Beating",
          paragraphs: [
            "When Ja'far ibn Sulayman took charge of Medina, the envious carried tales about Malik to him, saying: he considers your oath of allegiance to be nothing, for he holds the hadith that the divorce of one coerced does not take effect. Ja'far grew angry and summoned Malik, who argued his case with what had been carried to him about him.",
            "He ordered him stripped and beaten with whips, and his arm was pulled until it was dislocated from his shoulder. Malik bore it patiently, seeking the reward, and it only increased him in the people's veneration.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Malik died on the morning of the fourteenth of Rabi al-Awwal in the year one hundred and seventy-nine. The amir of Medina, Abd Allah ibn Muhammad al-Abbasi, prayed over him, and the people went out in his funeral in a great multitude.",
            "When he was dying they told him to say the shahada, and he said: \"Allah's is the command in the former case and in the latter\" (Quran 30:4), then he died, may Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "shafii": {
    title: "Al-Shafi'i: the Champion of the Sunna",
    plainLesson: { text: "Muhammad ibn Idris al-Shafi'i, a Qurashi of the Banu al-Muttalib, of the lineage of the Messenger of Allah, peace and blessings be upon him. Born in Gaza in 150 AH and raised an orphan in Mecca. He carried the Muwatta from Malik, authored al-Risala on the principles of fiqh, settled in Egypt, and died there in 204 AH at fifty-some years of age." },
    lesson: { text: "The life of Imam al-Shafi'i, from his birth in Gaza and upbringing in Mecca to his journeys, his works, and his settling in Egypt.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Imam Muhammad ibn Idris al-Shafi'i, Abu Abd Allah al-Qurashi al-Muttalibi, a kinsman of the Messenger of Allah, peace and blessings be upon him, and his cousin in lineage, for al-Muttalib is the brother of Hashim, the Prophet's grandfather. He was born in Gaza in the year one hundred and fifty, on the day Abu Hanifa died as related, and was raised a poor orphan, then became the imam of the Muslims in fiqh and its principles, in the history of the people and their genealogies.",
      chapters: [
        {
          title: "The Orphan from Gaza to Mecca",
          paragraphs: [
            "His father Idris died young, so Muhammad was raised an orphan in his mother's care. She feared he would lose his lineage, so she moved with him to his people in Mecca when he was two years old, and he grew up in Mecca.",
            "He first turned to archery until he surpassed his peers, hitting nine of ten arrows, until the physician told him: I fear you will catch consumption from standing so long at it. Then he turned to Arabic and the revealed law and excelled in both and advanced.",
          ],
        },
        {
          title: "Carrying the Muwatta from Malik",
          paragraphs: [
            "Al-Shafi'i came to Medina as a young man and carried the Muwatta from Malik ibn Anas, presenting it to him from memory, and Malik was impressed by his acuity. Al-Shafi'i said: I went to a cousin of mine who was governor of Medina and he spoke to Malik, who said: find someone to read to you; I said: I will read, and I read to him, and sometimes he would say to me of something that had passed: repeat it, and I would repeat it from memory.",
            "He took in the Hijaz from a number of scholars, and in Yemen from Mutarrif ibn Mazin and the judge Hisham ibn Yusuf, then came to Baghdad and kept close to Muhammad ibn al-Hasan, the jurist of Iraq, and read his books.",
          ],
        },
        {
          title: "Al-Risala and the Principles of Fiqh",
          paragraphs: [
            "Abd al-Rahman ibn Mahdi wrote to al-Shafi'i asking him to compose for him a book on the meanings of the Quran, the ways of the reports, the proof of consensus, and the clarification of the abrogating and abrogated, and he composed for him the book al-Risala, the foundation of the discipline of usul al-fiqh which the jurists after him have spoken from.",
            "He authored the books of his school, which his companions gathered in al-Umm and other works. Abd al-Rahman ibn Mahdi used to say: I do not pray a prayer without supplicating for al-Shafi'i in it.",
          ],
        },
        {
          title: "Settling in Egypt",
          paragraphs: [
            "Al-Shafi'i came to Egypt and settled there, teaching in the mosque of al-Fustat, and a number of its imams and of those who came to him trained at his hands, among them al-Rabi ibn Sulayman, Abu Ya'qub Yusuf al-Buwayti, and Isma'il ibn Yahya al-Muzani.",
            "Imam Ahmad ibn Hanbal kept close to him, related from him and took from him of fiqh what is well known, and when Ahmad died, the two versions of al-Shafi'i's al-Risala, the old and the new, were found among his effects in his own hand. He used to say: a companion of hadith never has his fill of al-Shafi'i's books.",
          ],
        },
        {
          title: "His Worship and His Death",
          paragraphs: [
            "Al-Shafi'i would complete the Quran sixty times in Ramadan, and he would pray about a third of the night, never seen to exceed fifty verses in a rak'a, and if he did more, a hundred. He never passed a verse of mercy without asking Allah, nor a verse of punishment without seeking refuge.",
            "He died on a Thursday at the end of Rajab in the year two hundred and four; the people turned back from his funeral on the eve of Friday, looking for the crescent of Sha'ban. He was fifty-some years old, and was buried in Egypt.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "ahmad": {
    title: "Ahmad ibn Hanbal: the Imam of the People of the Sunna",
    plainLesson: { text: "Ahmad ibn Hanbal al-Shaybani, born in Baghdad in 164 AH as an orphan. He kept to hadith from his youth and gathered the Musnad, and he stood firm in the ordeal of the createdness of the Quran through imprisonment and beating in the days of al-Ma'mun, al-Mu'tasim and al-Wathiq. He died in 241 AH at seventy-seven years of age." },
    lesson: { text: "The life of Imam Ahmad ibn Hanbal, from his upbringing in Baghdad to his gathering of the Musnad, his firmness in the ordeal, and his death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Imam Ahmad ibn Muhammad ibn Hanbal, Abu Abd Allah al-Shaybani, then al-Marwazi, then al-Baghdadi, the imam of the people of the Sunna and the famed steadfast one in the ordeal over the Quran. He was born in Baghdad in Rabi al-Awwal of the year one hundred and sixty-four; his father died when he was three years old, so his mother raised him, and he grew up an orphan until he became an authority over the people of his time.",
      chapters: [
        {
          title: "An Orphan's Upbringing",
          paragraphs: [
            "Ahmad grew up in Baghdad in his mother's care. In his youth he would attend the circle of the judge Abu Yusuf, the companion of Abu Hanifa, then he left it and turned to hearing hadith; his first seeking of hadith and his first hearing from his shaykhs was in the year one hundred and eighty-seven.",
            "He kept company with hadith and its people, a companionship he never had his fill of, and related from the imams of his era, among them al-Shafi'i, from whom he took a body of his speech on the genealogies of Quraysh and of fiqh what is well known.",
          ],
        },
        {
          title: "The Musnad",
          paragraphs: [
            "Ahmad gathered his great Musnad from the hadith of the Messenger of Allah, peace and blessings be upon him, arranged by the names of the Companions, may Allah be pleased with them, and it became the greatest and widest of the collections of the Sunna; the hadith scholars and jurists after him relied upon it.",
            "His circle of fatwa and hadith swarmed with students, and his school spread in the Hijaz, Iraq, Khurasan, al-Sham, Egypt and elsewhere.",
          ],
        },
        {
          title: "The Ordeal",
          paragraphs: [
            "Imam Ahmad was tried in the days of al-Ma'mun, then al-Mu'tasim, then al-Wathiq, over the mighty Quran: the long imprisonment that befell him, the severe beating, the threat of being killed with evil torment and painful punishment, and his little care for what came from them in that, and his patience and holding fast to the religion he was upon.",
            "Ahmad knew what had been revealed fitting his state of recited verses and transmitted reports, so he was content and surrendered in faith and hope of reward, and Allah joined him to His friends, the people of trial in Him.",
          ],
        },
        {
          title: "His Scrupulousness and Worship",
          paragraphs: [
            "Ahmad was among the most scrupulous of people in his earnings and his food; even in his final illness he had with him a cloth bundle holding cut pieces from which he spent on himself, and he ordered his son to call on the tenants of his property and to expiate for him the expiation of an oath, so the son took something of the rent, bought dates and expiated for his father.",
            "He wrote his will, which opens: In the name of Allah, the Most Gracious, the Most Merciful; this is what Ahmad ibn Hanbal bequeaths: he bequeaths that he bears witness that there is no god but Allah alone, with no partner.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "His illness began at the start of Rabi al-Awwal in the year two hundred and forty-one, and people, the notables and the common folk alike, came in great numbers to visit him. He died on Friday the twelfth of Rabi al-Awwal in the year two hundred and forty-one, at seventy-seven years of age, may Allah have mercy on him.",
            "His firmness in the ordeal became one of the greatest things mentioned of him among the people of knowledge, and the Sunna appeared after him with an appearance that left no concealment.",
          ],
        },
      ],
      sources: ["Ibn Kathir, al-Bidaya wa-l-Nihaya"],
    },
  },
  "khadija": {
    title: "Khadija bint Khuwaylid: the First of the Believers",
    plainLesson: { text: "Khadija bint Khuwaylid, the Mother of the Believers, the first to believe in the Prophet, peace and blessings be upon him, and to affirm him. His wife before the mission and the mother of most of his children, she stood with him at the start of the call until she died about three years before the hijra." },
    lesson: { text: "The life of Khadija bint Khuwaylid: the merchant of Quraysh who believed first and supported the call with her wealth and her self.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Khadija bint Khuwaylid ibn Asad al-Qurashiyya al-Asadiyya, the Mother of the Believers and the first of the Prophet's wives, peace and blessings be upon him. In the days of ignorance she was called al-Tahira, the pure one, and her mother was Fatima bint Za'ida al-Amiriyya. She was sensible, dignified, devout, sheltered and generous, among the women who attained perfection, and the first to believe in the Prophet, peace and blessings be upon him, and affirm him before anyone else.",
      chapters: [
        {
          title: "The Merchant of Quraysh",
          paragraphs: [
            "Khadija was of the noblest houses of Quraysh, a woman of wealth and reason. She had a trade in which men traded for her on a profit-sharing basis. Before the Prophet, peace and blessings be upon him, she married Abu Hala ibn Zurara al-Tamimi, and after him Atiq ibn Abid al-Makhzumi.",
            "When word reached her of Muhammad ibn Abd Allah's truthfulness and trustworthiness, she sent to him, and he married her when he was twenty-five years old; she was fifteen years older than him, and she was the best of companions.",
          ],
        },
        {
          title: "The First to Believe",
          paragraphs: [
            "When the revelation came down upon the Prophet, peace and blessings be upon him, he returned to Khadija with his heart trembling, and she steadied him, comforted him and believed him, and took him to her cousin Waraqa ibn Nawfal. She was the first to believe in him and affirm him before anyone else.",
            "The Prophet, peace and blessings be upon him, would praise her and prefer her over the rest of the Mothers of the Believers. He married no woman before her, and his children came from her.",
          ],
        },
        {
          title: "Support with Wealth and Self",
          paragraphs: [
            "Khadija stood with the Prophet, peace and blessings be upon him, through the first years of the call. She spent on him from her wealth while he traded for her, and she bore with him the harm of Quraysh and their siege of the Muslims in the ravine, until she grew weak and worn in the cause of the call.",
            "And Allah commanded him to give her glad tidings of a house in Paradise of qasab, in which there is no noise and no toil.",
          ],
        },
        {
          title: "Her Death",
          paragraphs: [
            "Khadija died about three years before the hijra, in Ramadan on one saying, and was buried in al-Hujun at sixty-five years of age. Shortly after her died Abu Talib, the Prophet's uncle, and that was among the hardest things to befall him.",
            "Her place remained in his heart after her: Aisha says she was never jealous of any woman as she was of Khadija, because of how much the Prophet, peace and blessings be upon him, mentioned her and praised her, and that he only married Aisha three years after Khadija's death.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "aisha": {
    title: "Aisha bint Abi Bakr: the Mother of the Believers",
    plainLesson: { text: "Aisha bint Abi Bakr al-Siddiq, the Mother of the Believers, was born into Islam and the Prophet, peace and blessings be upon him, married her after Khadija. She related abundant knowledge from him until she became one of the most learned of the Mothers of the Believers and the most prolific of them in hadith. She died in 58 AH in Ramadan." },
    lesson: { text: "The life of Aisha, the Mother of the Believers: her knowledge, her narration, and her place with the Prophet, peace and blessings be upon him, until her death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Aisha bint Abi Bakr al-Siddiq, the Mother of the Believers; her mother was Umm Ruman. She was born into Islam and used to say: I never knew my parents except professing the religion. She was eight years younger than Fatima, the Prophet's daughter, and the Prophet, peace and blessings be upon him, married no virgin but her. She was a fair, beautiful woman, and so she was called al-Humayra.",
      chapters: [
        {
          title: "Her Marriage and Upbringing",
          paragraphs: [
            "When Khadija died, Khawla bint Hakim came to the Prophet, peace and blessings be upon him, mentioning marriage, and she named Aisha, the daughter of the most beloved of Allah's creation to him. He betrothed her some eleven months before his hijra and consummated the marriage in Shawwal of the year two, on his return from the battle of Badr.",
            "Her mother and father emigrated with her to Medina while the mosque was being built, and she grew up in the house of prophethood, hearing, asking and memorizing, and the Prophet, peace and blessings be upon him, loved her and took comfort in her.",
          ],
        },
        {
          title: "The Affair of the Slander and Her Vindication",
          paragraphs: [
            "The affair of the slander took place in the expedition of al-Muraysi in the year five of the hijra. When the Prophet, peace and blessings be upon him, intended a journey he would draw lots among his wives, and her lot came out in that expedition. The people of suspicion were cast into what they are innocent of, until Allah sent down her vindication from above the seven heavens, in verses recited until the Day of Resurrection.",
            "That ordeal was a trial and a purification, and she came out of it absolved before Allah, before her Prophet and before her family. When her vindication was revealed the Prophet, peace and blessings be upon him, told her, in meaning: rejoice, Aisha, for Allah has sent down your vindication.",
          ],
        },
        {
          title: "Her Knowledge and Narration",
          paragraphs: [
            "Aisha related from the Prophet, peace and blessings be upon him, abundant, good and blessed knowledge, until the scholars said: two thousand two hundred and ten hadiths were related from her; al-Bukhari and Muslim agreed on one hundred and seventy-four of them, al-Bukhari alone had fifty-four and Muslim alone had sixty-nine.",
            "The senior Companions would ask her about the lawful and the unlawful, the obligations, and the Prophet's way in his house, and she became the nation's reference in much of its religion after his death.",
          ],
        },
        {
          title: "Her Death",
          paragraphs: [
            "Aisha remained after the Prophet, peace and blessings be upon him, for a long era, teaching and giving fatwa, until she died on the seventeenth night of Ramadan in the year fifty-eight, after the witr prayer, and she ordered that she be buried that same night.",
            "The people gathered and attended her funeral; no night was seen with more people than it, and she was buried at night, may Allah be pleased with her and content her.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "fatima": {
    title: "Fatima al-Zahra: the Prophet's Daughter",
    plainLesson: { text: "Fatima, the daughter of the Messenger of Allah, peace and blessings be upon him, the mistress of the women of the worlds, mother of al-Hasan and al-Husayn; Ali ibn Abi Talib married her in 2 AH. Patient and content, she grieved deeply for her father and died about six months after him, in 11 AH." },
    lesson: { text: "The life of Fatima al-Zahra, daughter of the Messenger of Allah, peace and blessings be upon him, wife of Ali ibn Abi Talib and mother of the two Hasans.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Fatima, daughter of the Messenger of Allah, peace and blessings be upon him, the mistress of the women of the worlds in her time, the piece of the Prophet, her father's mother as she was called, and the mother of the two Hasans. She was born shortly before the mission, and grew up in the house of prophethood, seeing the revelation come down and seeing Quraysh's harm of her father.",
      chapters: [
        {
          title: "The Prophet's Daughter",
          paragraphs: [
            "Fatima grew up in her father's house before the mission and after it, and she was the most resembling of his daughters to him. The Prophet, peace and blessings be upon him, loved her, honored her and confided in her, and her virtues among the people of knowledge are abundant.",
            "She was patient, devout, excellent, chaste, content and thankful to Allah, serving her house with her own hand and bearing the narrowness of living. She related from her father, and from her related her son al-Husayn, Aisha, Umm Salama and Anas ibn Malik, and her narration is in the six books.",
          ],
        },
        {
          title: "Her Marriage to Ali",
          paragraphs: [
            "Imam Ali ibn Abi Talib married her in Dhu al-Qa'da or just before it, in the year two, after the battle of Badr, and she bore him al-Hasan, al-Husayn, Muhsin, Umm Kulthum and Zaynab.",
            "The Prophet, peace and blessings be upon him, grew angry for her when word reached him that Ali had intended to propose to the daughter of Abu Jahl, until Ali left the proposal out of regard for her; he never married over her nor took a concubine until she died, may Allah be pleased with them both.",
          ],
        },
        {
          title: "Her Grief for Her Father",
          paragraphs: [
            "When the Prophet, peace and blessings be upon him, fell ill with the illness in which he died, he confided to her that he would be taken in that illness, and she wept; then he told her she would be the first of his family to follow him, and she smiled.",
            "When he died she grieved for him deeply and mourned him, saying: O father, to Gabriel we announce his death. O father, he answered a Lord who called him. O father, the Garden of Firdaws is his shelter.",
          ],
        },
        {
          title: "Her Death",
          paragraphs: [
            "Fatima remained after her father only a short while; she stayed about six months after him, melting away with grief, and she died on the night of Tuesday, three nights into Ramadan of the year eleven, at twenty-seven years of age or thereabouts.",
            "She was buried at night, and al-Abbas, Ali and al-Fadl went down into her grave, may Allah be pleased with them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "asma": {
    title: "Asma bint Abi Bakr: Dhat al-Nitaqayn",
    plainLesson: { text: "Asma bint Abi Bakr al-Siddiq, the sister of Aisha and mother of Abd Allah ibn al-Zubayr, known as Dhat al-Nitaqayn. She emigrated while pregnant and gave birth to her son at Quba, witnessed the Yarmuk with her husband al-Zubayr, and was the last of the emigrant women to die, in 73 AH." },
    lesson: { text: "The life of Asma bint Abi Bakr, Dhat al-Nitaqayn: her emigration, her companionship and her patience until she reached old age.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Asma bint Abi Bakr al-Siddiq, the mother of the caliph Abd Allah ibn al-Zubayr and sister of the Mother of the Believers Aisha; her mother was Qutayla bint Abd al-Uzza al-Amiriyya. She is known as Dhat al-Nitaqayn, she was the last of the emigrant women to die, and she was some ten-odd years older than her sister Aisha.",
      chapters: [
        {
          title: "The House of al-Siddiq",
          paragraphs: [
            "Asma grew up in the house of siddiqhood and embraced Islam early alongside her father. She, her father, her grandfather and her son Ibn al-Zubayr, all four of them Companions, and that rarely comes together for one house.",
            "She was among the people of trade and of support for the call from the first day, and she related several hadiths from the Prophet, peace and blessings be upon him; her two sons Abd Allah and Urwa and a number of the Successors related from her.",
          ],
        },
        {
          title: "Her Emigration While Pregnant",
          paragraphs: [
            "Asma emigrated to Medina pregnant with Abd Allah ibn al-Zubayr and gave birth to him upon her arrival; it is said she never miscarried.",
            "She witnessed the Yarmuk with her husband al-Zubayr ibn al-Awwam, and she was among those who witnessed the battles and carried with the men, in the path of Allah, what believing women can bear.",
          ],
        },
        {
          title: "Her Patience and Steadfastness",
          paragraphs: [
            "Asma lived long until she grew old, and in her old age she would stand in prayer; a woman would say to her: get up, sit down, and she would refuse and pray on.",
            "She was stricken by her son Abd Allah ibn al-Zubayr when he was besieged in Mecca and killed, and she died nights after him.",
          ],
        },
        {
          title: "Her Death",
          paragraphs: [
            "Asma died days after her son Abd Allah ibn al-Zubayr; he was killed when seventeen nights remained of Jumada al-Ula in the year seventy-three, and she was the last of the emigrant men and women to die.",
            "May Allah be pleased with her: a woman of truthfulness and steadfastness, raised in the house of the first of the believers, and she raised a son among the heroes of Islam.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "umm-salama": {
    title: "Umm Salama: the First of the Emigrant Women",
    plainLesson: { text: "Umm Salama, Hind bint Abi Umayya al-Makhzumiyya, the Mother of the Believers, the first woman to enter Medina as an emigrant in her howdah. Her husband Abu Salama died of his wound, and the Prophet, peace and blessings be upon him, taught her the supplication of istirja, so Allah replaced him for her with better. She died in 59 AH." },
    lesson: { text: "The life of Umm Salama, the Mother of the Believers: her emigration, her marriage and her knowledge until her death.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Umm Salama, Hind bint Abi Umayya ibn al-Mughira al-Makhzumiyya, the Mother of the Believers. She was of a house of nobility and generosity in Quraysh, and she was the first woman to enter Medina as an emigrant, the first to come to it in her howdah.",
      chapters: [
        {
          title: "The First Emigration",
          paragraphs: [
            "Umm Salama and her husband Abu Salama Abd Allah ibn Abd al-Asad embraced Islam early, bore what the Muslims met with in Mecca, then emigrated to Medina.",
            "Abu Salama witnessed Badr and Uhud, and Umm Salama bore him Umar, Salama, Zaynab and Durra.",
          ],
        },
        {
          title: "The Supplication of Calamity",
          paragraphs: [
            "Abu Salama was wounded on the day of Uhud, then the wound broke open again and he died of it when eight nights had passed of Jumada al-Akhira. Umm Salama came to the Prophet, peace and blessings be upon him, and said: what shall I say? And he taught her to say: O Allah, forgive us our sins, and grant me after him a goodly succession.",
            "She said: I said it, and Allah granted me after him Muhammad, peace and blessings be upon him, and he was a better replacement for her than her husband.",
          ],
        },
        {
          title: "In the House of Prophethood",
          paragraphs: [
            "When her waiting period ended in Shawwal, the Messenger of Allah, peace and blessings be upon him, married her. She was among the most sensible of his wives and the most prolific of them in narrating from him, and people would turn to her regarding the hadith of the Prophet, peace and blessings be upon him, and his Sunna.",
            "She lived on after him, witnessing events and relating knowledge, and the Successors related from her through a long and blessed life.",
          ],
        },
        {
          title: "Her Death",
          paragraphs: [
            "Umm Salama died in the year fifty-nine, in Dhu al-Qa'da, after her life grew long and her knowledge wide.",
            "May Allah be pleased with her: she was the model of the patient believing woman who said at calamity what her Prophet taught her, and Allah exchanged for her better than what she lost.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "hamza": {
    title: "Hamza ibn Abd al-Muttalib: the Master of the Martyrs",
    plainLesson: { text: "Hamza ibn Abd al-Muttalib, the Prophet's uncle and his brother through nursing, the lion of Allah and the master of the martyrs. He embraced Islam and the Muslims were strengthened by him; he dueled Utba ibn Rabi'a at Badr and killed him, and was martyred on the day of Uhud." },
    lesson: { text: "The life of Hamza ibn Abd al-Muttalib, the Prophet's uncle, from his Islam to his martyrdom on the day of Uhud.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Hamza ibn Abd al-Muttalib, the uncle of the Messenger of Allah, peace and blessings be upon him, and his brother through nursing, the martyred master of the martyrs. He was among the bravest and most unassailable of Quraysh, and when he embraced Islam he was a might for Islam and a fortress for its Prophet.",
      chapters: [
        {
          title: "His Islam",
          paragraphs: [
            "Before his Islam Hamza was among the lords and knights of Quraysh. When he embraced Islam, Quraysh knew that the Messenger of Allah, peace and blessings be upon him, had become unassailable and that Hamza would defend him, so they held back from some of what they used to inflict on him.",
            "His Islam became a victory for the Muslims in Mecca: after it the Muslims professed their religion openly what they used to conceal, and he and Umar ibn al-Khattab were among those by whom Allah strengthened the call in the house of al-Arqam.",
          ],
        },
        {
          title: "The Day of Badr",
          paragraphs: [
            "Hamza went out with the Prophet, peace and blessings be upon him, to Badr, and he was in the first dueling line when the champions of Quraysh advanced. The Prophet, peace and blessings be upon him, called out to him about the man of the red camel, and Hamza said: who is he? He was told: Utba ibn Rabi'a.",
            "So Hamza dueled Utba that day and killed him, and the killing of Quraysh's champions in the first duels was among the greatest things by which the idolaters' affair weakened that day.",
          ],
        },
        {
          title: "His Martyrdom at Uhud",
          paragraphs: [
            "He went out with the Prophet, peace and blessings be upon him, on the day of Uhud and fought the fight of heroes, until Wahshi ibn Harb threw his javelin at him from where he could not see him, and he was martyred, may Allah be pleased with him.",
            "The Prophet, peace and blessings be upon him, came looking for him and found that he had been mutilated, and he grieved for him deeply. He heard the women of the Banu Abd al-Ashhal weeping over their dead and said: but Hamza has no one to weep for him; and the women of the Ansar came to weep for him at his place.",
          ],
        },
        {
          title: "His Standing",
          paragraphs: [
            "The Prophet, peace and blessings be upon him, named him the master of the martyrs, and his martyrdom at Uhud remained among the hardest things to befall the Muslims in that expedition.",
            "Allah avenged him years later: the one who threw the javelin at him is the one who killed Musaylima the liar in the wars of apostasy, and Wahshi said that by it he made up for Hamza.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "bilal": {
    title: "Bilal ibn Rabah: the Muezzin of the Messenger",
    plainLesson: { text: "Bilal ibn Rabah, the muezzin of the Messenger of Allah, peace and blessings be upon him, was tortured for Allah's sake while saying \"One, One\" until Abu Bakr bought him and freed him. He accompanied the Prophet, peace and blessings be upon him, in his events, ended in al-Sham as a fighter, and died there." },
    lesson: { text: "The life of Bilal ibn Rabah, from his torture in Mecca to his call to prayer in Medina and his stationing in al-Sham.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Bilal ibn Rabah, the muezzin of the Messenger of Allah, peace and blessings be upon him; it is said he was Abyssinian, and it was said he was of those born in the Hijaz. He was among the downtrodden who were tortured for Allah's sake in Mecca, and he bore it until Abu Bakr freed him, and his place with the Prophet, peace and blessings be upon him, became that of muezzin, treasurer and companion.",
      chapters: [
        {
          title: "One, One",
          paragraphs: [
            "Bilal embraced Islam early and was among those who made their Islam public at the very beginning, so the idolaters seized him and tortured him: they would roast him on the scorching ground of Mecca and say to him: your god is al-Lat and al-Uzza, while he said: One, One.",
            "His state reached Abu Bakr, who went to them and said: why are you killing him, when he will not obey you? They said: buy him. So he bought him and freed him for Allah, and Abu Bakr used to free slaves for Islam in Mecca.",
          ],
        },
        {
          title: "The Muezzin of Islam",
          paragraphs: [
            "Bilal emigrated to Medina, and when the call to prayer was instituted, Bilal was the muezzin of the Prophet, peace and blessings be upon him. He accompanied him in his events and expeditions and was among his treasurers and attendants.",
            "When the Prophet, peace and blessings be upon him, died, Bilal came to Abu Bakr wanting jihad, saying he had heard the Messenger of Allah, peace and blessings be upon him, say that the best deed of a believer is jihad in the path of Allah. Abu Bakr adjured him by his sanctity and his due, for he had grown old and weak, so he stayed.",
          ],
        },
        {
          title: "The Adhan of al-Sham",
          paragraphs: [
            "Then Bilal went out to al-Sham as a stationed fighter, and when Umar ibn al-Khattab came to al-Sham, Bilal called the adhan for the people, and his adhan reminded them of the Prophet, peace and blessings be upon him; no day was seen with more weeping than it.",
            "That day was a great scene: Bilal's voice carried people's hearts back to the days of the Prophet, peace and blessings be upon him, in his mosque in Medina.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Bilal lived sixty-some years and died in al-Sham; there are several sayings about his death, one of them at Darayya in the year twenty.",
            "May Allah be pleased with him: from a slave tortured on the scorching ground of Mecca to a voice raised in Allah's name in the easts of the earth and its wests.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "khalid": {
    title: "Khalid ibn al-Walid: the Sword of Allah",
    plainLesson: { text: "Khalid ibn al-Walid al-Makhzumi, the drawn sword of Allah, embraced Islam in Safar of 8 AH. He carried the banner on the day of Mu'ta after the commanders were martyred, led the armies of the apostasy wars and the conquest of Iraq and al-Sham with Abu Ubayda, and died in Homs in 21 AH on his bed." },
    lesson: { text: "The life of Khalid ibn al-Walid, from his Islam to his command of the armies in Iraq and al-Sham and his death in Homs.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Khalid ibn al-Walid al-Makhzumi al-Qurashi, the drawn sword of Allah, among the greatest commanders of armies in Islam. He embraced Islam before the conquest of Mecca, and he witnessed no scene without being its man of the word and the banner; he led the armies of the conquests in Iraq and al-Sham, and died on his bed in Homs.",
      chapters: [
        {
          title: "His Islam and Mu'ta",
          paragraphs: [
            "Khalid emigrated as a Muslim in Safar of the year eight, then marched as a fighter and witnessed the expedition of Mu'ta, where the three commanders of the Messenger of Allah, peace and blessings be upon him, were martyred: Zayd, Ja'far and Ibn Rawaha. The army was left without a commander, so Khalid took command of them on the spot, took the banner and charged the enemy, and victory came.",
            "The Prophet, peace and blessings be upon him, named him the sword of Allah; he announced the deaths of the commanders of the day of Mu'ta with his eyes flowing, and said that then a sword from among the swords of Allah, Khalid, took the banner.",
          ],
        },
        {
          title: "With the Prophet",
          paragraphs: [
            "Khalid witnessed the conquest and Hunayn, commanded detachments in the Prophet's days, and dealt with al-Lat and al-Uzza; he walked up to al-Uzza and broke her nose with the axe.",
            "Amr ibn al-As said: since we embraced Islam, the Messenger of Allah, peace and blessings be upon him, never equaled anyone with me and Khalid in his wars.",
          ],
        },
        {
          title: "The Armies of the Apostasy and the Conquests",
          paragraphs: [
            "When the Arabs apostatized after the Prophet's death, Abu Bakr put Khalid over the vanguard. He began with Tulayha, who fled, then marched to al-Yamama where Musaylima was killed, and the peninsula returned to the obedience of Medina.",
            "Then Abu Bakr directed him to Iraq, and he conquered al-Hira and what was around it, then turned to al-Sham, besieged Damascus and conquered it together with Abu Ubayda ibn al-Jarrah, and at the Yarmuk he was among the commanders of the Muslims.",
          ],
        },
        {
          title: "His Death on His Bed",
          paragraphs: [
            "Umar appointed Abu Ubayda over al-Sham and dismissed Khalid, which changed nothing of Khalid, and Abu Ubayda praised him with what he had heard from the Prophet, peace and blessings be upon him, about him: Khalid is a sword from among the swords of Allah, and an excellent young man of the clan.",
            "Khalid lived sixty years and killed a number of champions, and he died on his bed, so the eyes of cowards were not gladdened. He died in Homs in the year twenty-one, and his shrine at the gate of Homs carries majesty.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "abu-hurayra": {
    title: "Abu Hurayra: the Memorizer of the Nation",
    plainLesson: { text: "Abu Hurayra, Abd al-Rahman ibn Sakhr al-Dawsi, embraced Islam in the year of Khaybar, 7 AH, and kept close to the Prophet, peace and blessings be upon him, for about four years until he became the most knowledgeable of people of his hadith; more than eight hundred related from him. He died in 59 AH." },
    lesson: { text: "The life of Abu Hurayra, from his Islam in the year of Khaybar to his foremost narration from the Prophet, peace and blessings be upon him.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Abu Hurayra, Abd al-Rahman ibn Sakhr al-Dawsi of Yemen, the Companion who narrated most from the Messenger of Allah, peace and blessings be upon him, and the one people most memorized his hadith. He was a dark-skinned man, broad between the shoulders, gap-toothed, with two braids.",
      chapters: [
        {
          title: "His Islam in the Year of Khaybar",
          paragraphs: [
            "Abu Hurayra came to Medina as an emigrant at the start of the year seven, the year of Khaybar, being then past thirty by some years, and he witnessed Khaybar.",
            "Abu Hurayra said: I came, by Allah, while the Messenger of Allah, peace and blessings be upon him, was at Khaybar, and I stayed with him until he died, going around with him among his wives' houses, serving him, campaigning and making hajj with him and praying behind him, and I was, by Allah, the most knowledgeable of people of his hadith.",
          ],
        },
        {
          title: "Keeping Close to the Prophet",
          paragraphs: [
            "Abu Hurayra kept close to the Prophet, peace and blessings be upon him, for about four years without leaving him, attending his gatherings and memorizing his sayings, until a man said to Talha ibn Ubayd Allah: what of this Yemeni, is he more knowledgeable of the hadith of the Messenger of Allah, peace and blessings be upon him, than you?",
            "He was one of the people of the Suffa, bearing hunger and poverty for the sake of keeping to knowledge, and Allah gave him a memorization He did not give most of his companions.",
          ],
        },
        {
          title: "His Narration and His Fatwa",
          paragraphs: [
            "Eight hundred or more of the Companions and Successors related from Abu Hurayra, as al-Bukhari said. After Uthman, fatwa in Medina passed to five men, among them Abu Hurayra, and Ibn al-Zubayr would send questioners to him and to Ibn Abbas.",
            "Among what is told of the scholars' deference to his narration is that the senior Successors took from him and accepted his hadith, until his hadith became the widest body in the collections of the Sunna.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "He used to reside at Dhu al-Hulayfa, and he supplicated: O Allah, do not let me reach the year sixty; and he died in it or a year before it, dying in the year fifty-nine at seventy-eight years of age.",
            "He prayed over Umm Salama, the Mother of the Believers, in Shawwal of the year fifty-nine, and he was among those who supported Uthman and were with him in the house.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "salman": {
    title: "Salman al-Farisi: the Son of Islam",
    plainLesson: { text: "Salman al-Farisi, from Ramhurmuz in the region of Isfahan, set out seeking the religion of truth until he reached Medina as a slave. He contracted with his owners for his freedom and was freed, and the Trench was the first battle he witnessed as a free man. He lived until he died in al-Mada'in in 36 AH." },
    lesson: { text: "The life of Salman al-Farisi and his long road from Persia to Islam until his death in al-Mada'in.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Salman al-Farisi, Salman the son of Islam, Abu Abd Allah, the forerunner of the Persians to Islam. From Ramhurmuz in the region of Isfahan, and his father was of the people of Isfahan. He left the house of wealth and honor seeking the religion of truth, until his journey ended at Medina and the Messenger of Allah, peace and blessings be upon him.",
      chapters: [
        {
          title: "The Long Road",
          paragraphs: [
            "Salman grew up in Ramhurmuz, and his father was of the landowning class, and he raised him on the Book as a child. Then he heard of the religion of the Christians from a monk who passed him on his way, and his heart was seized by it, and he left his people seeking that religion.",
            "He kept to monks and priests in the lands, asking them and serving them, until the last of them pointed him to a prophet coming out in the land of the Arabs, and he sold himself into slavery for the sake of reaching that land.",
          ],
        },
        {
          title: "To Medina",
          paragraphs: [
            "Salman ended up in Yathrib, a slave to a man of the Jews. When the Prophet, peace and blessings be upon him, came to Medina, Salman came to him, heard from him and recognized the signs of prophethood the monk had described to him, and he believed in him.",
            "He contracted with his owners for a sum by which to be freed, and the Prophet, peace and blessings be upon him, and the Muslims helped him until he paid them their due and was freed. He witnessed the Trench with the Messenger of Allah, peace and blessings be upon him, as a free man, and no scene with him escaped him after that.",
          ],
        },
        {
          title: "His Standing",
          paragraphs: [
            "Salman accompanied the Prophet, peace and blessings be upon him, served him and related from him; Ibn Abbas, Anas ibn Malik and a number of others related from him, and he was among the people of asceticism, worship and humility.",
            "Abu Sufyan once passed by Salman, Bilal and Suhayb in a group of Muslims, and their stance toward him was that of believers whom Allah had honored with Islam after they used to be tortured for it.",
          ],
        },
        {
          title: "His Death",
          paragraphs: [
            "Salman lived until the conquests spread wide; he did not witness the Camel or Siffin, and he died in al-Mada'in in the year thirty-six, on the saying of Abu Ubayda, Shabab and others.",
            "The people of knowledge say he lived a very long life, and it is said his name before Islam was Mahawayh, may Allah be pleased with him.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
  "musab": {
    title: "Mus'ab ibn Umayr: the First Ambassador of Islam",
    plainLesson: { text: "Mus'ab ibn Umayr al-Qurashi al-Abdari, the first of the emigrants to come to Medina to teach its people before the hijra. He was raised in luxury and chose Islam and poverty, and he was martyred on the day of Uhud carrying the banner, with no full shroud to be found for him." },
    lesson: { text: "The life of Mus'ab ibn Umayr, the first ambassador of Islam to Medina, and his martyrdom on the day of Uhud.", reference: "The sources are listed at the end of the lesson" },
    lecture: {
      intro: "Mus'ab ibn Umayr ibn Hashim ibn Abd Manaf ibn Abd al-Dar al-Qurashi al-Abdari, the master, the martyr, the forerunner, the man of Badr, the first ambassador the Prophet, peace and blessings be upon him, sent in Islam. He was raised in the softest luxury there could be, and he chose Allah and poverty in His path.",
      chapters: [
        {
          title: "His Islam and His Patience",
          paragraphs: [
            "Mus'ab was among the noblest youths of Quraysh and among its people of luxury, and when he embraced Islam he preferred his religion over everything and bore what he met.",
            "He emigrated to Medina before the hijra, and he was among the first forerunners to Islam, steadfast upon it.",
          ],
        },
        {
          title: "The First Ambassador to Medina",
          paragraphs: [
            "Al-Bara ibn Azib said: the first of the emigrants to come to us was Mus'ab ibn Umayr; we said to him: what has the Messenger of Allah, peace and blessings be upon him, done? He said: he is in his place, and his companions are on his trail.",
            "Mus'ab was the first to proclaim the Quran openly in Medina and to teach its people their religion before the Prophet, peace and blessings be upon him, came to it, and the abode of the hijra was made ready because of him.",
          ],
        },
        {
          title: "His Martyrdom at Uhud",
          paragraphs: [
            "Mus'ab witnessed Badr and Uhud, and on the day of Uhud he was the bearer of the Muslims' standard; he carried the banner and stood firm upon it until he was killed, may Allah be pleased with him.",
            "Khabbab ibn al-Aratt narrated that they emigrated with the Messenger of Allah, peace and blessings be upon him, seeking Allah's countenance, so their reward fell due upon Allah, and that among them were those who passed on having taken nothing of their reward, among them Mus'ab ibn Umayr, who was killed on the day of Uhud and left nothing but a striped woolen cloth.",
          ],
        },
        {
          title: "The Shroud of the Namira",
          paragraphs: [
            "When they covered his head with the cloth, his feet would show, and when they covered his feet, his head would show, so the Messenger of Allah, peace and blessings be upon him, told them to cover his head and to place idhkhir over his feet.",
            "Abd al-Rahman ibn Awf wept one day as he remembered Mus'ab and Hamza: they were killed with nothing found to shroud them in, while he himself had been given of this world what he was given, and he feared their good things had been hastened to them.",
          ],
        },
      ],
      sources: ["al-Dhahabi, Siyar A'lam al-Nubala"],
    },
  },
};
