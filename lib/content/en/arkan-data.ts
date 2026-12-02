import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

// English edition of «أركان الإيمان والعقيدة» (arkan-data.ts), keyed by the Arabic topic id.
// Chapter and paragraph arrays have the same length as the Arabic ones; icon and art are left to the Arabic file.
//
// Sources for the English wording:
// - Qur'an meanings: Marmaduke Pickthall, "The Meaning of the Glorious Koran" (1930, public domain),
//   read from the Quran.com edition (translation id 19). Where the Arabic quotes part of a verse, only that part is given.
// - Hadith: English from Sunnah.com (Sahih al-Bukhari, Muhsin Khan translation; Sahih Muslim, Abdul Hamid Siddiqui
//   translation), lightly adapted for readability. The hadith of Gabriel and the faith-branches hadith (Muslim 8, 35)
//   did not load on Sunnah.com, so their English follows the Arabic text quoted in the app.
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
            "The Prophet, peace be upon him, defined Islam: “Islam is that you testify that there is no god but Allah and that Muhammad is the Messenger of Allah, that you establish the prayer, pay the zakat, fast Ramadan, and make the pilgrimage to the House if you are able to find a way to it.”",
          ],
        },
        {
          title: "The six pillars",
          paragraphs: [
            "Then he asked him about faith, and the Prophet, peace be upon him, listed six pillars. Whoever denies one of them, his faith is not complete. They are the foundations of belief on which everything is built: we believe in Allah as one Lord, in the angels as His creation, in the books He sent down, in the messengers He sent, in the Day of Resurrection, and that everything is by Allah's decree.",
            "The Prophet, peace be upon him, said: “That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the divine decree, its good and its bad.”",
            "Allah gathered these pillars in one verse, saying: “The messenger believeth in that which hath been revealed unto him from his Lord and (so do) believers. Each one believeth in Allah and His angels and His scriptures and His messengers - We make no distinction between any of His messengers - and they say: We hear, and we obey. (Grant us) Thy forgiveness, our Lord. Unto Thee is the journeying.” [Al-Baqarah: 285]",
          ],
        },
        {
          title: "Islam and faith",
          paragraphs: [
            "In the hadith, Islam is outward deeds we perform with our bodies and tongues, and faith is foundations we hold in our hearts. Each completes the other: a believing heart whose effect shows in prayer, zakat, fasting and hajj, and righteous deeds that strengthen faith in the heart.",
            "The Prophet, peace be upon him, likened Islam to a building standing on pillars, saying: “Islam is based on (the following) five (principles): 1. To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger. 2. To offer the prayers dutifully and perfectly. 3. To pay zakat. 4. To perform hajj. 5. To observe fast during the month of Ramadan.”",
          ],
        },
        {
          title: "Faith grows and has branches",
          paragraphs: [
            "Faith is not only a word that is said. It includes many deeds, small and large. The more good we do, the more it grows in the heart, and the more we fall short, the weaker it becomes. One of its branches is modesty, a character trait that keeps its owner from the ugly and drives him to the beautiful.",
            "The Prophet, peace be upon him, said: “Faith has over seventy branches, and modesty is a branch of faith.”",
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
            "The Prophet, peace be upon him, said: “O Mu'adh! Do you know what Allah's right upon His slaves is?” I said: “Allah and His Messenger know best.” He said: “To worship Him alone and to join none in worship with Him.”",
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
            "The Prophet, peace be upon him, said: “The angels were created from light, the jinn were created from a smokeless flame of fire, and Adam was created from what has been described to you.”",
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
            "The Prophet, peace be upon him, said: “Angels come to you in succession by night and day, and all of them get together at the time of the Fajr and Asr prayers. Those who have passed the night with you ascend to the Heaven, and Allah asks them, though He knows everything about you: In what state did you leave My slaves? The angels reply: When we left them they were praying, and when we reached them, they were praying.”",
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
          title: "What do we learn?",
          paragraphs: [
            "We learn to be ashamed before our Lord because His angels are with us, to be keen on Fajr and Asr, and to attend gatherings of remembrance and knowledge often. We believe in the angels as the texts came, without imagining forms for them or adding what was not reported.",
          ],
        },
      ],
      sources: [
        "Qur'an: At-Tahrim, verse 6 (Pickthall).",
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
          title: "What do we learn?",
          paragraphs: [
            "We learn that we have a preserved book to return to, and to set aside time for it every day for reading and reflection. We respect the earlier divine books by believing that they originally came down from Allah, and we follow what the Qur'an brought.",
          ],
        },
      ],
      sources: [
        "Qur'an: An-Nisa verses 136 and 163, Al-A'la verses 18 and 19, Al-Hijr verse 9, and Al-Isra verse 9 (Pickthall).",
        "Sahih al-Bukhari (Fath numbering): hadith 5027.",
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
            "Allah favoured some messengers over others and made some of them “those of firm resolve,” meaning people of patience and steadfastness. Allah told His Prophet Muhammad, peace be upon him, to be patient as they were patient.",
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
            "The Prophet, peace be upon him, said, relating from his Lord: “If somebody intends to do a good deed and he does not do it, then Allah will write for him a full good deed with Him; and if he intends to do it and actually does it, then Allah will write for him from ten to seven hundred times to many more times.”",
          ],
        },
        {
          title: "Patience and gratitude",
          paragraphs: [
            "The believer in the Last Day handles this world well in all its states: if good reaches him he is grateful, and if harm reaches him he is patient, knowing Allah does not waste his reward.",
            "The Prophet, peace be upon him, said: “Strange are the ways of a believer, for there is good in every affair of his, and this is not the case with anyone else except the believer: if he has an occasion to feel delight, he thanks Allah, and there is good for him in it.”",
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
            "The Prophet, peace be upon him, said: “Carry on doing deeds, for everybody will find it easy to do such deeds as will lead him to his destined place for which he has been created. So he who is destined to be among the happy will find it easy to do the deeds characteristic of such people, while he who is destined to be among the miserable ones will find it easy to do the deeds characteristic of such people.”",
          ],
        },
        {
          title: "The angel writes provision and lifespan",
          paragraphs: [
            "The Prophet, peace be upon him, mentioned that after the stages of the unborn child's growth, Allah sends an angel who is ordered to write four things: his deeds, his provision, his lifespan, and whether he is wretched or blessed. This is part of Allah's knowledge that we do not know, so we ask Allah for a good end.",
            "The Prophet, peace be upon him, said: “Then Allah sends an angel who is ordered to write four things. He is ordered to write down his deeds, his livelihood, his date of death, and whether he will be blessed or wretched.”",
          ],
        },
        {
          title: "Adam and Moses",
          paragraphs: [
            "The companions reported that Adam and Moses, peace be upon them, argued, and Moses blamed Adam for leaving Paradise, and Adam answered that this had been decreed before he was created. The hadith teaches us to repent of what is past and to submit to Allah's command, since what happened was by His decree.",
            "The Prophet, peace be upon him, said: “Adam and Moses argued with each other. Moses said to Adam: You are Adam whose mistake expelled you from Paradise. Adam said to him: You are Moses whom Allah selected as His Messenger and as the one to whom He spoke directly; yet you blame me for a thing which had already been written in my fate before my creation? The Messenger of Allah, peace be upon him, said twice: So Adam overcame Moses.”",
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
            "The Prophet, peace be upon him, said: “The keys of the unseen are five: Verily with Allah alone is the knowledge of the Hour, He sends down the rain and knows what is in the wombs. No soul knows what it will earn tomorrow, and no soul knows in what land it will die. Verily, Allah is All-Knowing, All-Aware.”",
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
            "The Prophet, peace be upon him, said: “Every child is born with a true faith, to worship none but Allah alone, but his parents convert him to Judaism or Christianity or Magianism, as an animal delivers a perfect baby animal. Do you find it mutilated?”",
            "And Allah says: “So set thy purpose (O Muhammad) for religion as a man by nature upright - the nature (framed) of Allah, in which He hath created man. There is no altering (the laws of) Allah's creation. That is the right religion, but most men know not.” [Ar-Rum: 30]",
          ],
        },
        {
          title: "Who created Allah?",
          paragraphs: [
            "This is the best-known question. The answer is that Allah is not created. He is the First, with nothing before Him, and one does not ask who created Him, just as one does not ask about the son of someone who has no child. The Prophet, peace be upon him, taught us that when this question comes as a whisper, we seek refuge in Allah and turn away from it.",
            "The Prophet, peace be upon him, said: “Satan comes to one of you and says: Who created so-and-so? Who created so-and-so? until he says: Who created your Lord? When he reaches that point, let him seek refuge in Allah and stop.”",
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
            "And the Prophet, peace be upon him, said: “Strange are the ways of a believer, for there is good in every affair of his, and this is not the case with anyone else except the believer: if he has an occasion to feel delight, he thanks Allah, and there is good for him in it.”",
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
};
