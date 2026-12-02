import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

// English edition of «أركان الإيمان والعقيدة» (arkan-data.ts), keyed by the Arabic topic id.
// Chapter and paragraph arrays have the same length as the Arabic ones; icon and art are left to the Arabic file.
//
// Sources for the English wording:
// - Qur'an meanings: Marmaduke Pickthall, "The Meaning of the Glorious Koran" (1930, public domain),
//   read from the Quran.com edition (translation id 19). Where the Arabic quotes part of a verse, only that part is given.
// - Hadith: English from Sunnah.com (Sahih al-Bukhari, Muhsin Khan translation; Sahih Muslim, Abdul Hamid Siddiqui
//   translation), followed word for word, including its bracketed explanatory glosses where they change or clarify the meaning (checked against the pages on 2 Dec 2026). The hadith of Gabriel and the faith-branches hadith (Muslim 8, 35)
//   are quoted from Sunnah.com as well (Muslim 8 and 35, Siddiqui translation).
export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  "arkan-sitta": {
    id: "arkan-sitta",
    title: "The Six Pillars of Faith: The Hadith of Gabriel",
    plainLesson: { text: "Gabriel, peace be upon him, came in the form of a stranger and asked the Prophet, peace be upon him, about Islam, faith and ihsan, to teach people their religion. The pillars of faith are six: belief in Allah, His angels, His books, His messengers, the Last Day, and the decree, its good and its bad. Islam is five outward pillars, while faith is a belief in the heart whose effects show in deeds." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "This lesson is the entrance to the whole section. We read the hadith that gathered the religion in one sitting, and learn the six pillars, each of which we will explore in the lessons that follow.",
      chapters: [
        {
          title: "A stranger in the gathering",
          paragraphs: [
            "The companions were sitting with the Prophet, peace be upon him, when a man came in whose clothes were very white and whose hair was very black. There was no sign of travel on him and none of them knew him. He sat in front of the Prophet, touched his knees to the Prophet's knees, and asked questions whose answers were teaching for the whole nation. At the end of the hadith the Prophet, peace be upon him, made clear that this man was Gabriel, who had come to teach them their religion.",
            "The Prophet, peace be upon him, defined Islam: “Al-Islam implies that you testify that there is no god but Allah and that Muhammad is the messenger of Allah, and you establish prayer, pay Zakat, observe the fast of Ramadan, and perform pilgrimage to the (House) if you are solvent enough (to bear the expense of) the journey.”",
          ],
        },
        {
          title: "The six pillars",
          paragraphs: [
            "Then he asked him about faith, and the Prophet, peace be upon him, listed six pillars. Whoever denies one of them, his faith is not complete. They are the foundations of belief on which everything is built: we believe in Allah as one Lord, in the angels as His creation, in the books He sent down, in the messengers He sent, in the Day of Resurrection, and that everything is by Allah's decree.",
            "The Prophet, peace be upon him, said: “That you affirm your faith in Allah, in His angels, in His Books, in His Apostles, in the Day of Judgment, and you affirm your faith in the Divine Decree about good and evil.”",
            "Allah gathered these pillars in one verse, saying: “The messenger believeth in that which hath been revealed unto him from his Lord and (so do) believers. Each one believeth in Allah and His angels and His scriptures and His messengers - We make no distinction between any of His messengers - and they say: We hear, and we obey. (Grant us) Thy forgiveness, our Lord. Unto Thee is the journeying.” [Al-Baqarah: 285]",
          ],
        },
        {
          title: "Islam and faith",
          paragraphs: [
            "In the hadith, Islam is outward deeds we perform with our bodies and tongues, and faith is foundations we hold in our hearts. Each completes the other: a believing heart whose effect shows in prayer, zakat, fasting and hajj, and righteous deeds that strengthen faith in the heart.",
            "The Prophet, peace be upon him, likened Islam to a building standing on pillars, saying: “Islam is based on (the following) five (principles): 1. To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger. 2. To offer the (compulsory congregational) prayers dutifully and perfectly. 3. To pay Zakat (i.e. obligatory charity). 4. To perform Hajj (i.e. Pilgrimage to Mecca). 5. To observe fast during the month of Ramadan.”",
          ],
        },
        {
          title: "Faith grows and has branches",
          paragraphs: [
            "Faith is not only a word that is said. It includes many deeds, small and large. The more good we do, the more it grows in the heart, and the more we fall short, the weaker it becomes. One of its branches is modesty, a character trait that keeps its owner from the ugly and drives him to the beautiful.",
            "The Prophet, peace be upon him, said: “Iman has over seventy branches, and modesty is a branch of Iman.”",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn that our religion is clear and ordered: five pillars we do and six pillars we believe. We learn to ask about our religion politely, as Gabriel asked, and to renew our faith each day with obedience and remembrance. In the next lessons we will stop at each pillar in detail.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Baqarah, verse 285 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadith 8.",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadiths 8 and 35.",
      ],
    },
  },
  "arkan-tawhid": {
    id: "arkan-tawhid",
    title: "Tawhid: Allah Is One, With No Partner",
    plainLesson: { text: "Tawhid is to believe that Allah alone is the Creator, Provider and Sustainer, that He alone deserves worship, and that there is nothing like Him. Allah's right over His servants is that they worship Him and associate nothing with Him, and the servants' right over Allah is that He does not punish whoever did not associate anything with Him. It is the greatest thing for which Allah sent the messengers." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "Tawhid is the first and greatest of the pillars, and all the prophets were sent with it. In this lesson we learn its meaning from Surat al-Ikhlas and from the hadith of Mu'adh, may Allah be pleased with him.",
      chapters: [
        {
          title: "Surat al-Ikhlas",
          paragraphs: [
            "This short surah introduces us to our Lord in four verses: He is Allah the One, the One to whom all creatures turn in their needs, He did not beget and was not begotten, and there is no like or equal to Him. That is why believers love it and repeat it.",
            "Allah says: “Say: He is Allah, the One!” “Allah, the eternally Besought of all!” “He begetteth not nor was begotten.” “And there is none comparable unto Him.” [Al-Ikhlas: 1-4]",
          ],
        },
        {
          title: "The call of all the messengers",
          paragraphs: [
            "Every messenger's first call was tawhid: worship Allah alone. The laws differ from one messenger to another, but this foundation is one and does not change.",
            "Allah says: “And We sent no messenger before thee but We inspired him, (saying): There is no Allah save Me (Allah), so worship Me.” [Al-Anbiya: 25]",
          ],
        },
        {
          title: "Allah's right over His servants",
          paragraphs: [
            "Mu'adh ibn Jabal, may Allah be pleased with him, was riding behind the Prophet, peace be upon him, on a mount, and the Prophet asked him a question that helps us understand the relationship between servant and Lord: what is Allah's right over us, and what is our right over Him? He explained that Allah's right is that we worship Him alone, and our right over Him, by His mercy and His promise, is that He does not punish whoever died without associating anything with Him.",
            "The Prophet, peace be upon him, said: “O Mu'adh! Do you know what Allah's right upon His slaves is?” I said: “Allah and His Messenger know best.” He said: “To worship Him (Allah) Alone and to join none in worship with Him.”",
            "Then he said: “Do you know what their right upon Him is?” I replied: “Allah and His Messenger know best.” He said: “Not to punish them.”",
          ],
        },
        {
          title: "There is nothing like Him",
          paragraphs: [
            "Part of tawhid is to describe Allah as He described Himself and as His Messenger described Him, and not to compare Him to anything of His creation. So we do not imagine a form for Him and do not measure Him against anyone. If we try to picture our Lord, whatever comes to mind, Allah is different from it.",
            "Allah says: “The Creator of the heavens and the earth. He hath made for you pairs of yourselves, and of the cattle also pairs, whereby He multiplieth you. Naught is as His likeness; and He is the Hearer, the Seer.” [Ash-Shura: 11]",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to turn in supplication and for help to Allah alone, not to attach our hearts to anyone else, and to carry this phrase in our hearts: there is no god but Allah. It is the greatest word the prophets said and the best hope with which to meet our Lord.",
          ],
        },
      ],
      sources: [
        "Qur'an: Surat al-Ikhlas, Al-Anbiya verse 25, and Ash-Shura verse 11 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadith 7373.",
      ],
    },
  },
  "arkan-malaika": {
    id: "arkan-malaika",
    title: "The Angels: Beings of Light Who Obey Allah",
    plainLesson: { text: "The angels are honoured servants of Allah, created from light. They do not disobey Allah in what He commands them and they do what they are commanded. Among them is Gabriel, in charge of revelation, and angels who come to us in turns by night and day, angels who write the deeds of people, and angels who seek out gatherings of remembrance. We believe in them as Allah and His Messenger described them, without adding or subtracting." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "The angels are a world of the unseen that we do not see, and Allah and His Messenger have told us some of their attributes and tasks. In this lesson we get to know them from the Qur'an and the two Sahihs.",
      chapters: [
        {
          title: "What were they created from?",
          paragraphs: [
            "The Prophet, peace be upon him, told us that Allah created the angels from light, the jinn from a flame of fire, and Adam from earth. Each creation has a different origin, and Allah has power over all things.",
            "The Prophet, peace be upon him, said: “The angels were born out of light and the jinns were born out of the spark of fire and Adam was born as he has been defined in the Qur'an for you.”",
          ],
        },
        {
          title: "Their obedience to Allah",
          paragraphs: [
            "The angels do not disobey and do not tire, and they carry out Allah's commands at once. Allah made some of them guardians over people and others in charge of other tasks. The Qur'an describes them as strong and severe, never going against their Lord's command.",
            "Allah says: “O ye who believe! Ward off from yourselves and your families a Fire whereof the fuel is men and stones, over which are set angels strong, severe, who resist not Allah in that which He commandeth them, but do that which they are commanded.” [At-Tahrim: 6]",
          ],
        },
        {
          title: "Angels among us",
          paragraphs: [
            "Among Allah's favours is that angels take turns with us, a group by night and a group by day, and they meet at two great prayers, Fajr and Asr. Then those who spent the night with you go up and their Lord asks them about us, though He knows best, and they give the best answer: we left them praying and we came to them praying.",
            "The Prophet, peace be upon him, said: “Angels come to you in succession by night and day, and all of them get together at the time of the Fajr and Asr prayers. Those who have passed the night with you (or stayed with you) ascend (to the Heaven) and Allah asks them, though He knows everything about you, well, \"In what state did you leave my slaves?\" The angels reply: \"When we left them they were praying and when we reached them, they were praying.\"”",
            "This makes us keen on Fajr and Asr in particular.",
          ],
        },
        {
          title: "Angels who seek out gatherings of remembrance",
          paragraphs: [
            "Allah has angels who roam the roads looking for gatherings of remembrance, and when they find them they call to one another to come. Whoever sits remembering Allah or learning his religion is within the protection of these blessed gatherings.",
            "The Prophet, peace be upon him, said: “Allah has some angels who look for those who celebrate the praises of Allah on the roads and paths. And when they find some people celebrating the praises of Allah, they call each other, saying: Come to the object of your pursuit.”",
          ],
        },
        {
          title: "Gabriel and the love of servants",
          paragraphs: [
            "Gabriel, peace be upon him, is in charge of revelation. The Prophet, peace be upon him, told us that when Allah loves a servant He calls Gabriel to love him, then Gabriel announces it among the inhabitants of heaven, and then acceptance is placed for this servant on earth. So obedience is a cause of Allah's love and people's love.",
            "The Prophet, peace be upon him, said: “If Allah loves a person, He calls Gabriel saying: Allah loves so-and-so, O Gabriel! Love him.”",
          ],
        },
        {
          title: "Names and tasks of some of them",
          paragraphs: [
            "From the names and tasks of the angels we know what Allah and His Messenger mentioned: Gabriel is in charge of revelation to the messengers, Michael and Israfil are among those the Qur'an and Sunnah mention, the angel of death is in charge of taking souls, and over us are noble recording guardians who write down our deeds. We believe in whoever Allah and His Messenger named, and in the rest in general.",
            "Allah says: “Say: The angel of death, who hath charge concerning you, will gather you, and afterward unto your Lord ye will be returned.” [As-Sajdah: 11]",
            "And He says: “Lo! there are above you guardians,” “Generous and recording.” [Al-Infitar: 10-11]",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to be ashamed before our Lord because His angels are with us, to be keen on Fajr and Asr, and to attend gatherings of remembrance and knowledge often. We believe in the angels as the texts came, without imagining forms for them or adding what was not reported.",
          ],
        },
      ],
      sources: [
        "Qur'an: At-Tahrim verse 6, As-Sajdah verse 11, and Al-Infitar verses 10 and 11 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 555, 3209 and 6408.",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadith 2996.",
      ],
    },
  },
  "arkan-kutub": {
    id: "arkan-kutub",
    title: "The Divine Books and the Qur'an",
    plainLesson: { text: "We believe that Allah sent down books to His messengers containing guidance, among them the scrolls of Abraham and Moses, the Torah, the Psalms and the Gospel, and the greatest and last is the Noble Qur'an, whose protection Allah undertook. The Qur'an is the book we act on today, and part of its merit is that the best of people are those who learn it and teach it." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "Belief in the books is the third pillar. In this lesson we get to know the books Allah sent down, the status of the Qur'an and the merit of learning it.",
      chapters: [
        {
          title: "Allah sent down guidance",
          paragraphs: [
            "Allah did not leave people without guidance. He sent messengers and with them books. Believing in the books means we affirm that all of them are from Allah, and that they came down with truth and light.",
            "Allah says: “O ye who believe! Believe in Allah and His messenger and the Scripture which He hath revealed unto His messenger, and the Scripture which He revealed aforetime. Whoso disbelieveth in Allah and His angels and His scriptures and His messengers and the Last Day, he verily hath wandered far astray.” [An-Nisa: 136]",
          ],
        },
        {
          title: "The books the Qur'an mentions",
          paragraphs: [
            "The Qur'an names some of these books: the Torah, the Gospel, the Psalms, and the scrolls of Abraham and Moses. We believe in them in general as Allah mentioned them, and we say nothing about them except what is established.",
            "Allah says: “Lo! We inspire thee as We inspired Noah and the prophets after him, as We inspired Abraham and Ishmael and Isaac and Jacob and the tribes, and Jesus and Job and Jonah and Aaron and Solomon, and as We imparted unto David the Psalms.” [An-Nisa: 163]",
            "And He, glory be to Him, said: “Lo! This is in the former scrolls.” “The Books of Abraham and Moses.” [Al-A'la: 18-19]",
          ],
        },
        {
          title: "The Qur'an, the preserved Book",
          paragraphs: [
            "The Qur'an is the last of the books and their seal, and Allah undertook its protection, so nothing is added to it or taken from it until the Day of Resurrection. It guides to the straightest way, which is why we read it, reflect on its meanings and act on it.",
            "Allah says: “Lo! We, even We, reveal the Reminder, and lo! We verily are its Guardian.” [Al-Hijr: 9]",
            "And He said: “Lo! this Qur'an guideth unto that which is straightest, and giveth tidings unto the believers who do good works that theirs will be a great reward.” [Al-Isra: 9]",
          ],
        },
        {
          title: "The merit of learning the Qur'an",
          paragraphs: [
            "The Prophet, peace be upon him, made learning the Qur'an and teaching it the measure of goodness. Whoever memorises verses, explains a surah to his child or helps a colleague with recitation is part of this merit.",
            "The Prophet, peace be upon him, said: “The best among you are those who learn the Qur'an and teach it.”",
          ],
        },
        {
          title: "Our position on the Torah and the Gospel today",
          paragraphs: [
            "We believe that the Torah, the Gospel and the Psalms are books Allah sent down to His messengers, and we hold that what is in the hands of their people today is not as it was sent down. The Qur'an is the guardian over the books before it, and it is the Book we refer to for judgment. On the verses that mention the Jews' tampering with their book, the commentators have two views: Ibn Abbas and Ibn Ishaq took it to mean that they interpreted the words of Allah wrongly, while As-Suddi and Qatadah held that they altered the Torah itself. Both are recorded in Ibn Kathir's commentary.",
            "Allah says: “And unto thee have We revealed the Scripture with the truth, confirming whatever Scripture was before it, and a watcher over it.” [Al-Ma'idah: 48]",
            "The Prophet, peace be upon him, said: “Convey (my teachings) to the people even if it were a single sentence, and tell others the stories of Bani Israel (which have been taught to you), for it is not sinful to do so.”",
            "And he, peace be upon him, said: “Do not believe the people of the Scripture or disbelieve them.”",
            "So we neither believe everything they report nor deny it, we reject what contradicts the Qur'an, and we do not affirm what is not established.",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn that we have a preserved book to return to, and to set aside time for it every day for reading and reflection. We respect the earlier divine books by believing that they originally came down from Allah, and we follow what the Qur'an brought.",
          ],
        },
      ],
      sources: [
        "Qur'an: An-Nisa verses 136 and 163, Al-A'la verses 18 and 19, Al-Hijr verse 9, and Al-Isra verse 9 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 5027, 3461 and 4485.",
        "Qur'an: Al-Ma'idah verse 48 (Pickthall).",
        "Tafsir Ibn Kathir: Al-Baqarah verse 75.",
      ],
    },
  },
  "arkan-rusul": {
    id: "arkan-rusul",
    title: "Messengers, Prophets and the Seal of Prophethood",
    plainLesson: { text: "Allah sent messengers to every nation to call them to worship Allah alone. Their religion is one though their laws differ. We believe in all of them and make no distinction between any of them, and among them are the messengers of firm resolve. Their seal is Muhammad, peace be upon him, so there is no prophet after him, and his likeness with the prophets is like a building whose last brick was set in place." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "Belief in the messengers is the fourth pillar. In it we learn their mission, the oneness of their call, and the status of our Prophet Muhammad, peace be upon him, the Seal of the Prophets.",
      chapters: [
        {
          title: "Every nation had a messenger",
          paragraphs: [
            "Out of mercy for people, Allah sent a messenger to every nation to teach and guide it. Their mission is one: to worship Allah alone and avoid all else.",
            "Allah says: “And verily We have raised in every nation a messenger, (proclaiming): Serve Allah and shun false gods. Then some of them (there were) whom Allah guided, and some of them (there were) upon whom error had just hold. Do but travel in the land and see the nature of the consequence for the deniers!” [An-Nahl: 36]",
          ],
        },
        {
          title: "Brothers with one religion",
          paragraphs: [
            "The Prophet, peace be upon him, likened the prophets to brothers from one father and different mothers: the religion is one, and it is tawhid, while the laws differ with different nations and times. So we love all the prophets, honour them, and make no distinction between any of them.",
            "The Prophet, peace be upon him, said: “The prophets are paternal brothers; their mothers are different, but their religion is one.”",
            "And Allah said at the end of Surat al-Baqarah about the believers who say: “The messenger believeth in that which hath been revealed unto him from his Lord and (so do) believers. Each one believeth in Allah and His angels and His scriptures and His messengers - We make no distinction between any of His messengers - and they say: We hear, and we obey. (Grant us) Thy forgiveness, our Lord. Unto Thee is the journeying.” [Al-Baqarah: 285]",
          ],
        },
        {
          title: "The messengers of firm resolve",
          paragraphs: [
            "Allah favoured some messengers over others and made some of them the messengers of firm resolve (Ulu al-'Azm), meaning people of patience and steadfastness. Allah told His Prophet Muhammad, peace be upon him, to be patient as they were patient.",
            "Allah says: “Then have patience (O Muhammad) even as the stout of heart among the messengers (of old) had patience, and seek not to hasten on (the doom) for them. On the day when they see that which they are promised (it will seem to them) as though they had tarried but an hour of daylight. A clear message. Shall any be destroyed save evil-living folk?” [Al-Ahqaf: 35]",
          ],
        },
        {
          title: "The Seal of the Prophets",
          paragraphs: [
            "Our Prophet Muhammad, peace be upon him, is the last of the prophets. There is no prophet after him and no new message, and his law remains until the Day of Resurrection. The Prophet gave a beautiful example for this.",
            "Allah says: “Muhammad is not the father of any man among you, but he is the messenger of Allah and the Seal of the Prophets; and Allah is ever Aware of all things.” [Al-Ahzab: 40]",
            "And the Prophet, peace be upon him, said: “My similitude in comparison with the other prophets before me is that of a man who has built a house nicely and beautifully, except for a place of one brick in a corner. The people go about it and wonder at its beauty, but say: Would that this brick be put in its place! So I am that brick, and I am the last of the prophets.”",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to love all the prophets and speak of them with respect, and to follow the Final Prophet, peace be upon him, in our prayer and character. And to learn their stories so we take patience and trust in Allah from them.",
          ],
        },
      ],
      sources: [
        "Qur'an: An-Nahl verse 36, Al-Baqarah verse 285, Al-Ahqaf verse 35, and Al-Ahzab verse 40 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 3443 and 3535.",
      ],
    },
  },
  "arkan-yawm-akhir": {
    id: "arkan-yawm-akhir",
    title: "The Last Day: Why Do We Believe in It?",
    plainLesson: { text: "Belief in the Last Day means we affirm death, the barzakh, resurrection, reckoning, Paradise and Hell. It makes a person work for a goal bigger than this world, since every atom of good or evil is counted. Part of Allah's grace is that a good deed is written ten times over and more, while a bad deed is written once." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "This is the fifth pillar, and we detailed its stages in the Journey of the Hereafter section. Here we focus on the meaning of believing in it and its effect on our behaviour.",
      chapters: [
        {
          title: "This world is not the end",
          paragraphs: [
            "Every soul will die, then a day will come when every soul is paid its recompense in full. This gives life meaning: we were not created in vain, but to be tested and then rewarded.",
            "Allah says: “Every soul will taste of death. And ye will be paid on the Day of Resurrection only that which ye have fairly earned. Whoso is removed from the Fire and is made to enter paradise, he indeed is triumphant. The life of this world is but comfort of illusion.” [Al Imran: 185]",
          ],
        },
        {
          title: "Belief in the Last Day is a pillar of righteousness",
          paragraphs: [
            "Allah made belief in it among the greatest pillars of righteousness and goodness, together with belief in Allah, the angels, the Book and the prophets.",
            "Allah says: “It is not righteousness that ye turn your faces to the East and the West; but righteous is he who believeth in Allah and the Last Day and the angels and the Scripture and the prophets; and giveth wealth, for love of Him, to kinsfolk and to orphans and the needy and the wayfarer and to those who ask, and to set slaves free; and observeth proper worship and payeth the poor-due. And those who keep their treaty when they make one, and the patient in tribulation and adversity and time of stress. Such are they who are sincere. Such are the Allah-fearing.” [Al-Baqarah: 177]",
          ],
        },
        {
          title: "Nothing is lost",
          paragraphs: [
            "Believing in the reckoning makes a person careful about every small deed, so he does not belittle a kindness or take a sin lightly, because it is all written and counted.",
            "Allah says: “And whoso doeth good an atom's weight will see it then, and whoso doeth ill an atom's weight will see it then.” [Az-Zalzalah: 7-8]",
          ],
        },
        {
          title: "A good deed ten times over",
          paragraphs: [
            "Part of Allah's mercy is that He multiplies good deeds and does not multiply bad ones. Whoever intends a good deed and does not do it has one good deed written for him, so what of when he does it?",
            "The Prophet, peace be upon him, said, relating from his Lord: “If somebody intends to do a good deed and he does not do it, then Allah will write for him a full good deed (in his account with Him); and if he intends to do a good deed and actually did it, then Allah will write for him (in his account) with Him (its reward equal) from ten to seven hundred times to many more times.”",
          ],
        },
        {
          title: "Patience and gratitude",
          paragraphs: [
            "The believer in the Last Day handles this world well in all its states: if good reaches him he is grateful, and if harm reaches him he is patient, knowing Allah does not waste his reward.",
            "The Prophet, peace be upon him, said: “Strange are the ways of a believer for there is good in every affair of his and this is not the case with anyone else except in the case of a believer for if he has an occasion to feel delight, he thanks (God), thus there is a good for him in it.”",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to work for our Hereafter without forgetting our share of this world, and to take account of ourselves before we are held to account. If we want the details of the resurrection, the bridge and the Basin, they have a full section in the Journey of the Hereafter.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al Imran verse 185, Al-Baqarah verse 177, and Az-Zalzalah verses 7 and 8 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadith 6491.",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadith 2999.",
      ],
    },
  },
  "arkan-qadar": {
    id: "arkan-qadar",
    title: "Divine Decree: Everything Is by Allah's Knowledge",
    plainLesson: { text: "We believe Allah knew everything before it came to be and wrote it down, and that nothing happens in the universe except by His will. Even so, we were told to act and take means, so we do not rely on the decree and leave action. Belief in the decree brings rest to the heart: it does not despair when something is missed and is not carried away by success. Scholars have discussed the details of this question, and what is agreed on is affirming it and acting together." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "The decree is the last of the six pillars and one of the most delicate questions. We stop at what is clearly established in the texts, and note that some scholars discussed it in more detail.",
      chapters: [
        {
          title: "Knowledge written before creation",
          paragraphs: [
            "The Qur'an tells us that Allah created everything by measure, and that the calamities that strike us are written in a book before they exist. This is not to sadden us, but to reassure us that Allah knows what we go through.",
            "Allah says: “Lo! We have created every thing by measure.” [Al-Qamar: 49]",
            "And He, glory be to Him, said: “Naught of disaster befalleth in the earth or in yourselves but it is in a Book before we bring it into being - Lo! that is easy for Allah.” [Al-Hadid: 22]",
          ],
        },
        {
          title: "Act, for everyone is made ready",
          paragraphs: [
            "The companions asked the Prophet, peace be upon him: if everything is written, why do we act? He told them to act and explained that every person finds easy the path for which he was created. So it is not right to leave prayer or study on the excuse that it is written.",
            "The Prophet, peace be upon him, said: “Carry on doing (good) deeds, for everybody will find easy to do such deeds as will lead him to his destined place for which he has been created. So he who is destined to be among the happy (in the Hereafter), will find it easy to do the deeds characteristic of such people, while he who is destined to be among the miserable ones will find it easy to do the deeds characteristic of such people.”",
          ],
        },
        {
          title: "The angel writes provision and lifespan",
          paragraphs: [
            "The Prophet, peace be upon him, mentioned that after the stages of the unborn child's growth, Allah sends an angel who is ordered to write four things: his deeds, his provision, his lifespan, and whether he is wretched or blessed. This is part of Allah's knowledge that we do not know, so we ask Allah for a good end.",
            "The Prophet, peace be upon him, said: “Then Allah sends an angel who is ordered to write four things. He is ordered to write down his (i.e. the new creature's) deeds, his livelihood, his (date of) death, and whether he will be blessed or wretched (in religion).”",
          ],
        },
        {
          title: "Adam and Moses",
          paragraphs: [
            "The companions reported that Adam and Moses, peace be upon them, argued, and Moses blamed Adam for leaving Paradise, and Adam answered that this had been decreed before he was created. The hadith teaches us to repent of what is past and to submit to Allah's command, since what happened was by His decree.",
            "The Prophet, peace be upon him, said: “Adam and Moses argued with each other. Moses said to Adam: You are Adam whose mistake expelled you from Paradise. Adam said to him: You are Moses whom Allah selected as His Messenger and as the one to whom He spoke directly; yet you blame me for a thing which had already been written in my fate before my creation? Allah's Messenger (peace be upon him) said twice, 'So, Adam overpowered Moses.'”",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to make the effort, then rely on Allah and be content with what He decrees. We do not argue from the decree to excuse falling short, and we do not despair if something is missed. And if we do not understand the wisdom behind a matter, we submit to Allah, the Wise, the All-Knowing.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Qamar verse 49 and Al-Hadid verse 22 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 3208, 3409 and 4949.",
      ],
    },
  },
  "arkan-ghayb": {
    id: "arkan-ghayb",
    title: "Belief in the Unseen",
    plainLesson: { text: "The unseen is what is absent from us and that we cannot see or reach with our senses: such as Allah, His angels, Paradise, Hell and the resurrection. Allah made belief in the unseen the first attribute of the God-fearing. Only Allah knows the unseen, and among its five keys are the knowledge of the Hour, the sending down of rain, what is in the wombs, what a person will earn tomorrow, and where he will die." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "In this lesson we learn what the unseen means, why we believe in what we do not see, and what Allah has kept for His own knowledge.",
      chapters: [
        {
          title: "The attribute of the God-fearing",
          paragraphs: [
            "Allah opened the first surah of the mushaf by describing the God-fearing and made belief in the unseen their first attribute. Real faith is to believe the truthful report even if we have not witnessed it.",
            "Allah says: “Who believe in the Unseen, and establish worship, and spend of that We have bestowed upon them.” [Al-Baqarah: 3]",
          ],
        },
        {
          title: "The unseen belongs to Allah alone",
          paragraphs: [
            "No one knows the unseen fully except Allah. Even the prophets know only what Allah taught them. So everyone who claims to know the unseen, such as the future and hidden things, is mistaken, and we ask Allah alone.",
            "Allah says: “Say (O Muhammad): None in the heavens and the earth knoweth the Unseen save Allah; and they know not when they will be raised (again).” [An-Naml: 65]",
            "And He said: “And with Him are the keys of the Invisible. None but He knoweth them. And He knoweth what is in the land and the sea. Not a leaf falleth but He knoweth it, not a grain amid the darkness of the earth, naught of wet or dry but (it is noted) in a clear record.” [Al-An'am: 59]",
          ],
        },
        {
          title: "The five keys of the unseen",
          paragraphs: [
            "The Prophet, peace be upon him, mentioned five matters that are the keys of the unseen which only Allah knows. They show most clearly the limits of human knowledge however far people advance.",
            "The Prophet, peace be upon him, said: “The keys of the Unseen are five: Verily with Allah (Alone) is the knowledge of the Hour, He sends down the rain and knows what is in the wombs. No soul knows what it will earn tomorrow, and no soul knows in what land it will die. Verily, Allah is All-Knowing, All-Aware.”",
            "They are mentioned at the end of Surat Luqman: “Lo! Allah! With Him is knowledge of the Hour. He sendeth down the rain, and knoweth that which is in the wombs. No soul knoweth what it will earn to-morrow, and no soul knoweth in what land it will die. Lo! Allah is Knower, Aware.” [Luqman: 34]",
          ],
        },
        {
          title: "Is believing in what we do not see reasonable?",
          paragraphs: [
            "Much of what we believe in life we do not see with our eyes, such as air, gravity and the mind. We know them by their effects. In the same way we know Allah by the effects of His creation, and we know the angels and the Hereafter by the report of the Truthful One whom Allah supported with miracles.",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to believe the report of revelation even if we do not grasp it fully, not to believe anyone who claims knowledge of the unseen, and to leave knowledge of what we do not know to Allah.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Baqarah verse 3, An-Naml verse 65, Al-An'am verse 59 and Luqman verse 34 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadith 4627.",
      ],
    },
  },
  "arkan-atfal": {
    id: "arkan-atfal",
    title: "Common Children's Questions About Allah and Religion",
    plainLesson: { text: "Children ask honest questions: Who created Allah? Is Allah close? Why can't we see Him? Why do people get sick? The right answer comes calmly and simply, from the Qur'an and sunnah. A child is born on a sound natural disposition (fitrah), and the parents' role is to protect and nourish it. It is good manners that when Satan whispers a question about who created Allah, we seek refuge in Allah and stop." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "This lesson is for parents and children together. We present the most frequent questions with simple answers based on the texts.",
      chapters: [
        {
          title: "The sound natural disposition",
          paragraphs: [
            "Every child is born with a natural disposition that leans toward knowing Allah and believing in Him. Then the family's role comes, either protecting this disposition or bending it. So we do not fear children's questions. They are a sign of life in the heart.",
            "The Prophet, peace be upon him, said: “Every child is born with a true faith (i.e. to worship none but Allah Alone) but his parents convert him to Judaism or to Christianity or to Magianism, as an animal delivers a perfect baby animal. Do you find it mutilated?”",
            "And Allah says: “So set thy purpose (O Muhammad) for religion as a man by nature upright - the nature (framed) of Allah, in which He hath created man. There is no altering (the laws of) Allah's creation. That is the right religion, but most men know not.” [Ar-Rum: 30]",
          ],
        },
        {
          title: "Who created Allah?",
          paragraphs: [
            "This is the best-known question. The answer is that Allah is not created. He is the First, with nothing before Him, and one does not ask who created Him, just as one does not ask about the son of someone who has no child. The Prophet, peace be upon him, taught us that when this question comes as a whisper, we seek refuge in Allah and turn away from it.",
            "The Prophet, peace be upon him, said: “Satan comes to one of you and says, 'Who created so-and-so?' till he says, 'Who has created your Lord?' So, when he inspires such a question, one should seek refuge with Allah and give up such thoughts.”",
            "And Allah says: “He begetteth not nor was begotten. And there is none comparable unto Him.” [Al-Ikhlas: 3-4]",
          ],
        },
        {
          title: "Is Allah close to me?",
          paragraphs: [
            "Tell your child: Allah hears you and knows your state, so speak to Him as you speak to someone you love. Allah made His nearness to His servants a nearness of answering and knowing.",
            "Allah says: “And when My servants question thee concerning Me, then surely I am nigh. I answer the prayer of the suppliant when he crieth unto Me. So let them hear My call and let them trust in Me, in order that they may be led aright.” [Al-Baqarah: 186]",
            "And He said: “We verily created man and We know what his soul whispereth to him, and We are nearer to him than his jugular vein.” [Qaf: 16]",
          ],
        },
        {
          title: "Why can't we see Allah?",
          paragraphs: [
            "There are many things we do not see and we know they exist. Our eyes in this world have limited power and do not grasp Allah. Allah has promised the believers that they will see Him in the Hereafter, and this is the greatest bliss.",
            "Allah says: “Vision comprehendeth Him not, but He comprehendeth (all) vision. He is the Subtile, the Aware.” [Al-An'am: 103]",
          ],
        },
        {
          title: "Why do people get sick and sad?",
          paragraphs: [
            "This world is a home of testing, with joy and sorrow, illness and health. Allah is merciful to us and wrongs no one, and He made patience and gratitude doors to reward. We tell the child: your Lord loves you and knows what is good for you even if you do not understand it now.",
            "Allah says: “And surely We shall try you with something of fear and hunger, and loss of wealth and lives and crops; but give glad tidings to the steadfast.” [Al-Baqarah: 155]",
            "And the Prophet, peace be upon him, said: “Strange are the ways of a believer for there is good in every affair of his and this is not the case with anyone else except in the case of a believer for if he has an occasion to feel delight, he thanks (God), thus there is a good for him in it.”",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn to answer our children calmly and honestly, and to say, when we do not know: we will ask the people of knowledge. We connect them to the Qur'an, prayer and supplication. We do not frighten them or lie to them. For particular questions, ask a scholar or Dar al-Ifta al-Misriyyah.",
          ],
        },
      ],
      sources: [
        "Qur'an: Ar-Rum verse 30, Surat al-Ikhlas, Al-Baqarah verses 155 and 186, Qaf verse 16 and Al-An'am verse 103 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 1358 and 3276.",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadith 2999.",
      ],
    },
  },
  "arkan-tawhid-anwa": {
    id: "arkan-tawhid-anwa",
    title: "Types of Tawhid According to the Scholars",
    plainLesson: { text: "Tawhid is singling out Allah alone for worship. It is the foundation of Islam and the first thing the messengers called to. Many scholars arranged its meanings in three parts to make them easier to understand: Tawhid of Lordship, Tawhid of Divinity, and Tawhid of Names and Attributes. Some scholars arranged it differently, and all agree on one content: none is truly worshipped but Allah." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "This lesson explains the meaning of Tawhid and its divisions as the scholars arranged them, and mentions their disagreement over this arrangement without partisanship. The difference here is in the division and terminology, not in the root of the creed.",
      chapters: [
        {
          title: "Tawhid is the foundation of the religion",
          paragraphs: [
            "Allah called all His servants to worship Him alone, with no partner, and made the word of Tawhid the foundation on which deeds are accepted. Whoever realizes it has his property and blood protected, and whoever neglects it has lost this world and the next.",
            "The Prophet, peace be upon him, said: “I have been commanded to fight against people till they testify that there is no god but Allah, that Muhammad is the messenger of Allah, and they establish prayer, and pay Zakat and if they do it, their blood and property are guaranteed protection on my behalf except when justified by law, and their affairs rest with Allah.”",
            "So Tawhid is not only a word said with the tongue. It is belief, action and following.",
          ],
        },
        {
          title: "Tawhid of Lordship",
          paragraphs: [
            "Tawhid of Lordship is to believe that Allah alone is the Creator, Provider, Giver of life and death, and Manager of the whole universe, and that none shares this with Him. Even the polytheists acknowledged this, and yet it did not bring them into Islam.",
            "Allah says: “Allah is Creator of all things, and He is Guardian over all things.” [Az-Zumar: 62]",
            "Whoever alone is able to create, provide and manage is alone worthy that the heart and deeds turn to Him.",
          ],
        },
        {
          title: "Tawhid of Divinity",
          paragraphs: [
            "Tawhid of Divinity is to single out Allah alone for worship: in supplication, prayer, fasting, love, fear and hope, so that we direct none of it to anyone else. This is what Allah sent the messengers for and sent down the books for.",
            "Allah says: “And they are ordered naught else than to serve Allah, keeping religion pure for Him, as men by nature upright, and to establish worship and to pay the poor-due. That is true religion.” [Al-Bayyinah: 5]",
            "All worship belongs to Allah, and whoever directs it, or any part of it, to another has fallen into shirk.",
          ],
        },
        {
          title: "Tawhid of Names and Attributes",
          paragraphs: [
            "Tawhid of Names and Attributes is to believe in what Allah described Himself with and what His Messenger described Him with, without distortion or denial, and without likening Him to His creation. There is nothing like Him, glory be to Him.",
            "Allah says: “The Creator of the heavens and the earth. He hath made for you pairs of yourselves, and of the cattle also pairs, whereby He multiplieth you. Naught is as His likeness; and He is the Hearer, the Seer.” [Ash-Shura: 11]",
            "The Prophet, peace be upon him, said: “Allah has ninety-nine names, i.e. one-hundred minus one, and whoever knows them will go to Paradise.”",
            "So we affirm for Allah what He affirmed for Himself in the way that suits His majesty, and we declare Him far above what He denied of Himself.",
          ],
        },
        {
          title: "The scholars' disagreement over this division",
          paragraphs: [
            "This threefold division became well known in the books of many later scholars, who saw in it an arrangement that makes the meanings of Tawhid easier to teach. Some scholars divided Tawhid into two: Tawhid of knowledge and affirmation, and Tawhid of intention and seeking.",
            "Meanwhile, Egypt's Dar al-Ifta holds that the threefold division is a later development that the early generations did not follow, and that Sunni scholars spoke of Tawhid from three angles: Tawhid of the Essence, of the Attributes and of the Acts, and that Tawhid is one meaning that is not split up.",
            "What everyone agrees on is the content: singling out Allah for creation, management and worship, and affirming His names and attributes as He affirmed them for Himself. The difference is in the way of presenting it, not in the root of the belief.",
          ],
        },
        {
          title: "The fruit of Tawhid",
          paragraphs: [
            "Among the fruits of Tawhid are safety from remaining forever in the Fire, guidance in this world, and peace of heart, because its holder knows that all his affairs are in Allah's hand alone.",
            "Allah says: “Those who believe and obscure not their belief by wrongdoing, theirs is safety; and they are rightly guided.” [Al-An'am: 82]",
            "So let us be keen to learn Tawhid and to teach it, and ask Allah for steadfastness on it until we meet Him with it.",
          ],
        },
      ],
      sources: [
        "Qur'an: Az-Zumar verse 62, Al-Bayyinah verse 5, Ash-Shura verse 11, and Al-An'am verse 82 (Pickthall).",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadith 22.",
        "Sahih al-Bukhari (Fath numbering): hadith 2736.",
        "Egypt's Dar al-Ifta: article “Dividing Tawhid into Divinity, Lordship, and Names and Attributes” (July 2024).",
      ],
    },
  },
  "arkan-shirk": {
    id: "arkan-shirk",
    title: "Shirk and Its Types",
    plainLesson: { text: "Shirk is to set up a partner with Allah in what is particular to Him of worship or attributes. It is the greatest of sins, because it is an offence against Allah and a wrong done to Him. The highest is major shirk, which takes one out of Islam, and there is also minor shirk, such as showing off in deeds. We beware of all of it, and learn its meaning and forms so we can avoid them." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "Shirk is the opposite of Tawhid, and Allah warned against it in the strongest terms. In this lesson we learn its danger and its types from the Qur'an and the two Sahihs.",
      chapters: [
        {
          title: "Shirk is the greatest of sins",
          paragraphs: [
            "The greatest sin with Allah is associating others with Him, because it is a wrong against the Lord of the worlds and puts Him on the same level as His creation. Allah told us that He does not forgive this sin alone for one who dies on it unless he repents.",
            "Allah says: “Lo! Allah forgiveth not that a partner should be ascribed unto Him. He forgiveth (all) save that to whom He will. Whoso ascribeth partners to Allah, he hath indeed invented a tremendous sin.” [An-Nisa: 48]",
            "The Prophet, peace be upon him, counted the destructive sins: “Avoid the seven great destructive sins.” The people enquired: “O Allah's Messenger! What are they?” He said: “To join others in worship along with Allah, to practice sorcery, to kill the life which Allah has forbidden except for a just cause, (according to Islamic law), to eat up Riba (usury), to eat up an orphan's wealth, to give back to the enemy and fleeing from the battlefield at the time of fighting, and to accuse, chaste women, who never even think of anything touching chastity and are good believers.”",
            "So the first thing we beware of is worshipping anything alongside Allah.",
          ],
        },
        {
          title: "Major shirk",
          paragraphs: [
            "Major shirk is when a servant directs some worship to other than Allah: such as calling on someone other than Allah in an act of worship, or slaughtering or making a vow for another, or asking another for what none but Allah can give. This takes its doer out of Islam if he dies on it.",
            "Allah says: “They surely disbelieve who say: Lo! Allah is the Messiah, son of Mary. The Messiah (himself) said: O Children of Israel, worship Allah, my Lord and your Lord. Lo! whoso ascribeth partners unto Allah, for him Allah hath forbidden paradise. His abode is the Fire. For evil-doers there will be no helpers.” [Al-Ma'idah: 72]",
            "All worship is for Allah alone, not for idols or anything else.",
          ],
        },
        {
          title: "Minor shirk: showing off",
          paragraphs: [
            "Showing off is when a servant does good deeds so that people will see him and praise him. The scholars called it minor shirk, because it spoils the sincerity of the deed and does not take one out of Islam, but it is a serious affliction of the heart.",
            "The Prophet, peace be upon him, told of three whose deeds looked good outwardly and were corrupt inwardly, the first being the fighter: “The first of men whose case will be decided on the Day of Judgment will be a man who died as a martyr. He shall be brought. Allah will make him recount His blessings and he will recount them. Allah will say: What did you do to requite these blessings? He will say: I fought for Thee until I died as a martyr. Allah will say: You have told a lie. You fought that you might be called a brave warrior. And you were called so. Then orders will be passed against him and he will be dragged with his face downward and cast into Hell.”",
            "What counts is the intention of the heart, so we cleanse our deeds from love of praise and reputation.",
          ],
        },
        {
          title: "Including swearing by other than Allah",
          paragraphs: [
            "Among the forms of minor shirk the Prophet, peace be upon him, warned about is swearing by other than Allah, such as swearing by fathers, prophets or others, because an oath is an act of glorification, and glorifying by oath is only for Allah.",
            "The Prophet, peace be upon him, said: “Verily! Allah forbids you to swear by your fathers. If one has to take an oath, he should swear by Allah or otherwise keep quiet.”",
            "So if we need to swear, we swear by Allah or we stay silent.",
          ],
        },
        {
          title: "The opposite of shirk, and what we learn",
          paragraphs: [
            "Against the punishment of one who dies on shirk stands a great glad tiding for one who dies on pure Tawhid, whatever his sins.",
            "The Prophet, peace be upon him, said: “He who dies without associating anyone with Allah would (necessarily) enter Paradise and he who dies associating anything with Allah would enter the (Fire of) Hell.”",
            "We beware of shirk, open and hidden, we review our intentions in every deed, and we ask Allah for sincerity.",
          ],
        },
      ],
      sources: [
        "Qur'an: An-Nisa verse 48 and Al-Ma'idah verse 72 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 2766 and 6108.",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadiths 1905 and 93.",
      ],
    },
  },
  "arkan-nawaqid": {
    id: "arkan-nawaqid",
    title: "What Nullifies Islam, and Rules for Judging People",
    plainLesson: { text: "The nullifiers are the words and actions that invalidate a servant's faith if they come from him, such as shirk and mocking the religion. The scholars listed them to warn against them, not to pass judgment on people. Judging a specific person to be a disbeliever is a grave matter with conditions and obstacles, and no one should rush into it without knowledge." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "In this lesson we learn what a nullifier is and some of what the scholars established, then we see the scholars' careful rules for judging individuals, so that we avoid extremism and haste.",
      chapters: [
        {
          title: "What does nullifier mean?",
          paragraphs: [
            "A nullifier is what invalidates a servant's faith and takes him out of Islam if it comes from him, the highest being shirk with Allah. The scholars mentioned its kinds as a warning and to protect the religion, not so that everyone would judge his brother.",
            "Allah says: “And verily it hath been revealed unto thee as unto those before thee (saying): If thou ascribe a partner to Allah thy work will fail and thou indeed wilt be among the losers.” [Az-Zumar: 65]",
            "So shirk makes deeds fail, which shows that protecting Tawhid is protecting the whole religion.",
          ],
        },
        {
          title: "Mocking the religion",
          paragraphs: [
            "Among the nullifiers the Qur'an made clear is mockery of Allah, His verses and His Messenger. The religion is no place for joking and belittling, and Allah ruled that whoever mocks this has disbelieved after having believed.",
            "Allah says: “And if thou ask them (O Muhammad) they will say: We did but talk and jest. Say: Was it at Allah and His revelations and His messenger that ye did scoff?” “Make no excuse. Ye have disbelieved after your (confession of) belief. If We forgive a party of you, a party of you We shall punish because they have been guilty.” [At-Tawbah: 65-66]",
            "So we honour the Book of Allah, the Sunnah of His Messenger and the symbols of His religion, and we do not joke about them.",
          ],
        },
        {
          title: "Abandoning prayer, and the scholars' disagreement",
          paragraphs: [
            "Prayer is the pillar of the religion and there is a severe warning about abandoning it. The scholars distinguished: whoever denies that it is obligatory is a disbeliever by the consensus of the Muslims. As for one who leaves it out of laziness while believing it is obligatory, the majority hold that he does not become a disbeliever by that, though he commits a grave wrong, and a group of scholars held that he does.",
            "The Prophet, peace be upon him, said: “Verily between man and between polytheism and unbelief is the negligence of prayer.”",
            "This disagreement over the ruling on the negligent is mentioned as the people of knowledge established it, and the duty on every Muslim remains to keep up his prayer.",
          ],
        },
        {
          title: "Rules for judging a specific person",
          paragraphs: [
            "The people of knowledge established that judging a specific person to be a disbeliever is only done when conditions are met and obstacles are absent: the ignorant, the mistaken and the one who gives a wrong interpretation are in a different case, and one excused by ignorance, or who is new to Islam, is not judged until the proof has been established against him.",
            "One of their settled principles is that saying an act is disbelief does not mean everyone who falls into it has become a disbeliever, since declaring the act disbelief does not require declaring its specific doer a disbeliever. That is why the scholars warned against rushing into takfir and left this ruling to the firmly grounded people of knowledge.",
            "So we learn the nullifiers to guard against them in ourselves, we think well of Muslims, and we leave judging them to their Lord and to the specialists.",
          ],
        },
        {
          title: "The door of repentance is open",
          paragraphs: [
            "However great the sin, the door of repentance is open. Whoever returns to Allah before death overtakes him, Allah accepts his repentance, even one who did what was described as disbelief.",
            "Allah says: “Tell those who disbelieve that if they cease (from persecution of believers) that which is past will be forgiven them; but if they return (thereto) then the example of the men of old hath already gone (before them, for a warning).” [Al-Anfal: 38]",
            "What do we learn? To beware of what the religion warns against, not to hurry to judge anyone, and to give glad tidings to those who repent of the vastness of Allah's mercy.",
          ],
        },
      ],
      sources: [
        "Qur'an: Az-Zumar verse 65, At-Tawbah verses 65 and 66, and Al-Anfal verse 38 (Pickthall).",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadith 82.",
        "Egypt's Dar al-Ifta: the study “The Status of Prayer in Islam and the Ruling on One Who Abandons It,” the article “Takfir: Its Meaning and Rules,” and the fatwa “Excuse by Ignorance.”",
      ],
    },
  },
  "arkan-sahaba": {
    id: "arkan-sahaba",
    title: "The Status of the Companions, May Allah Be Pleased with Them",
    plainLesson: { text: "The Companions are those who believed in the Prophet, peace be upon him, accompanied him and died as believers, and they are the best generations of this nation. Allah testified to His pleasure with them in the Qur'an, the Prophet, peace be upon him, forbade reviling them, and he made loving them a sign of faith. So we ask Allah to be pleased with them and we follow their example." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "It is part of the creed of Ahl as-Sunnah to love the Companions and praise them. In this lesson we read what the Qur'an and Sunnah testify of their merit and standing.",
      chapters: [
        {
          title: "Who are the Companions?",
          paragraphs: [
            "A Companion, according to the people of knowledge, is one who met the Prophet, peace be upon him, believing in him and died a believer. They transmitted the Qur'an and Sunnah to us, and gave their wealth and lives with their Prophet until the religion stood.",
            "So loving them is not partisanship for persons, but thanks to those who carried this religion to us and following those with whom Allah is pleased.",
          ],
        },
        {
          title: "Allah's testimony of His pleasure with them",
          paragraphs: [
            "Allah praised the first of the Muhajirin and Ansar and those who followed them in goodness, and told us that He is pleased with them and they are pleased with Him. He described them in the Qur'an as hard against the disbelievers and merciful among themselves.",
            "Allah says: “And the first to lead the way, of the Muhajirin and the Ansar, and those who followed them in goodness - Allah is well pleased with them and they are well pleased with Him, and He hath made ready for them Gardens underneath which rivers flow, wherein they will abide for ever. That is the supreme triumph.” [At-Tawbah: 100]",
            "And He says: “Muhammad is the messenger of Allah. And those with him are hard against the disbelievers and merciful among themselves. Thou (O Muhammad) seest them bowing and falling prostrate (in worship), seeking bounty from Allah and (His) acceptance. The mark of them is on their foreheads from the traces of prostration. Such is their likeness in the Torah and their likeness in the Gospel - like as sown corn that sendeth forth its shoot and strengtheneth it and riseth firm upon its stalk, delighting the sowers - that He may enrage the disbelievers with (the sight of) them. Allah hath promised, unto such of them as believe and do good works, forgiveness and immense reward.” [Al-Fath: 29]",
            "Whoever his Lord has testified for in this way, it is right that we ask Allah to be pleased with him.",
          ],
        },
        {
          title: "The best of generations",
          paragraphs: [
            "The generation of the Prophet, peace be upon him, is the best of all eras, followed by the generation of the Successors, then theirs, because they were the closest people to guidance and the most truthful in following.",
            "The Prophet, peace be upon him, said: “The best of my Umma would be those of the generation nearest to mine. Then those nearest to them, then those nearest to them, then people would come whose witness would precede the oath and the oath will precede the witness.”",
            "And in Sahih al-Bukhari, from Imran ibn Husayn, may Allah be pleased with him, the same with the wording “The best people are those living in my generation, then those coming after them, and then those coming after (the second generation).”",
            "So their merit is established by the words of the Messenger of Allah, peace be upon him.",
          ],
        },
        {
          title: "The prohibition of reviling them",
          paragraphs: [
            "The Prophet, peace be upon him, forbade reviling his Companions, and explained that the standing they reached in faith is such that if one of us spent gold the size of a mountain, it would not equal what one of them spent, even a small amount.",
            "The Prophet, peace be upon him, said: “Do not abuse my companions, for if any one of you spent gold equal to Uhud in Allah's cause, it would not be equal to a Mud or even a half Mud spent by one of them.”",
            "So whoever hurts them with his tongue has gone against the prohibition of the Messenger of Allah, peace be upon him, and attacked those who carried the religion.",
          ],
        },
        {
          title: "Loving them is a sign of faith",
          paragraphs: [
            "The Prophet, peace be upon him, made love of the Ansar a sign of faith and hatred of them a sign of hypocrisy. So whoever loves the people of the Prophet and his Companions, that is evidence of the truth of his faith.",
            "The Prophet, peace be upon him, said: “The sign of a hypocrite is the hatred against the Ansar and the sign of a believer is the love for the Ansar.”",
            "What do we learn? To ask Allah to be pleased with all the Companions, to mention them with good, and to hold our tongues about what happened between them, for they have gone to their Lord.",
          ],
        },
      ],
      sources: [
        "Qur'an: At-Tawbah verse 100 and Al-Fath verse 29 (Pickthall).",
        "Sahih Muslim (Muhammad Fu'ad Abd al-Baqi numbering): hadiths 2533 and 74.",
        "Sahih al-Bukhari (Fath numbering): hadiths 2651 and 3673.",
      ],
    },
  },
  "arkan-shafaa": {
    id: "arkan-shafaa",
    title: "Intercession on the Day of Resurrection",
    plainLesson: { text: "Intercession is when an intercessor asks for good for another on the Day of Resurrection, and it happens only by Allah's permission and for the one with whom He is pleased. The greatest is the intercession of our Prophet Muhammad, peace be upon him, for his nation, including his intercession for the people of major sins among the believers that they be brought out of the Fire, which is the view of the majority of Ahl as-Sunnah." },
    lesson: { text: "", reference: "Sources at the bottom of the lesson" },
    lecture: {
      intro: "Intercession is one of the doors of Allah's mercy for the nation of Muhammad, peace be upon him. In this lesson we learn its reality, its rules and what is established about it in the two Sahihs.",
      chapters: [
        {
          title: "Intercession by Allah's permission",
          paragraphs: [
            "No one intercedes with Allah on his own. All intercession belongs to Allah, and it happens only with His permission and for one with whom He is pleased. This cuts off the hope of whoever attaches himself to creatures rather than the Lord of creatures.",
            "Allah says: “Allah! There is no deity save Him, the Alive, the Eternal. Neither slumber nor sleep overtaketh Him. Unto Him belongeth whatsoever is in the heavens and whatsoever is in the earth. Who is he that intercedeth with Him save by His leave? He knoweth that which is in front of them and that which is behind them, while they encompass nothing of His knowledge save what He will. His throne includeth the heavens and the earth, and He is never weary of preserving them. He is the Sublime, the Tremendous.” [Al-Baqarah: 255]",
            "All dominion belongs to Allah, and whoever his Lord permits to intercede, intercedes.",
          ],
        },
        {
          title: "The intercession of our Prophet, peace be upon him",
          paragraphs: [
            "The greatest intercession is that of our Prophet Muhammad, peace be upon him. Allah promised him the praised station for which the first and the last will praise him, and he saved his answered prayer to be an intercession for his nation on the Day of Resurrection.",
            "Allah says: “And some part of the night awake for it, a largess for thee. It may be that thy Lord will raise thee to a praised estate.” [Al-Isra: 79]",
            "The Prophet, peace be upon him, said: “For every prophet there is one special invocation that will not be rejected with which he appeals to Allah, and I want to keep such an invocation for interceding for my followers in the Hereafter.”",
            "So we hold his intercession in high regard and ask Allah to let us reach it.",
          ],
        },
        {
          title: "His intercession for the people of major sins from his nation",
          paragraphs: [
            "It is established in the two Sahihs that Allah brings out of the Fire, through the intercession of His Prophet, people of the monotheists who had in their hearts the least weight of faith, even though they were punished for their sins. So a believer who committed a major sin does not remain in the Fire forever.",
            "The Prophet, peace be upon him, said: “Whoever said: None has the right to be worshipped but Allah, and has in his heart good equal to the weight of a barley grain will be taken out of Hell. And whoever said: None has the right to be worshipped but Allah, and has in his heart good equal to the weight of a wheat grain will be taken out of Hell. And whoever said: None has the right to be worshipped but Allah, and has in his heart good equal to the weight of an atom will be taken out of Hell.” Abu Abdullah said: Aban said, Qatadah told us, Anas told us from the Prophet, peace be upon him: “from faith,” in place of “good.”",
            "This is a great glad tiding for the nation of Muhammad, peace be upon him.",
          ],
        },
        {
          title: "The scholars' disagreement over intercession for the people of major sins",
          paragraphs: [
            "The majority of Ahl as-Sunnah affirm intercession for the people of major sins from this nation, while the Khawarij and Mu'tazila denied it, claiming that one who commits a major sin stays in the Fire forever.",
            "The people of knowledge answered them that the verses that deny intercession are about the disbelievers, because intercession benefits only one whose faith is on his side, as Ibn Kathir established on the words of Allah: “The mediation of no mediators will avail them then.” [Al-Muddaththir: 48]",
            "The disagreement is well known and is recorded in the books of creed, and what the majority of the nation hold is that it is established by sound hadiths whose meaning is mass-transmitted.",
          ],
        },
        {
          title: "What do we learn?",
          paragraphs: [
            "We learn that intercession is a mercy from Allah and not a guarantee for laziness. Whoever wants the intercession of his Prophet should hold to Tawhid and obedience, and beware of major sins, for whoever of the believers enters the Fire enters it for his sin.",
            "And we ask Allah to grant us the intercession of His Prophet, peace be upon him, on the day when neither wealth nor sons will avail, save him who brings to Allah a sound heart.",
          ],
        },
      ],
      sources: [
        "Qur'an: Al-Baqarah verse 255 and Al-Isra verse 79 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadiths 6304 and 44.",
        "Tafsir Ibn Kathir: Surat al-Muddaththir verse 48.",
      ],
    },
  },
};
