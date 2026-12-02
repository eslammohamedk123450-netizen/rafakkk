// English edition of the heart-morals topics (lib/content/heart-data.ts), keyed by the Arabic topic id.
// Chapter, paragraph, source and evidence-item counts match the Arabic file.
// Sources for the English wording:
// - Qur'an: Marmaduke Pickthall (public domain), read from the Quran.com edition (translation id 19).
// - Hadith: Sunnah.com (Sahih al-Bukhari 7280, 7257, 6306, 39, 1469, 2856, 635, 1671, 7507; Sahih Muslim 38, 571, 1031, 2963, 2965; Muhsin Khan and Abdul Hamid Siddiqui translations), followed word for word where quoted from Sunnah.com (checked against the pages on 2 Dec 2026); the Dar al-Ifta lesson texts are translated from the app's Arabic.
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
  khawf: {
    "id": "khawf",
    "title": "Fear of Allah and Taqwa",
    "plainLesson": {
      "text": "In the Prophet's advice (peace be upon him) to Abu Dharr (may Allah be pleased with him) are several means of salvation and of earning the pleasure of Allah, the Almighty, in this world and the next: “Fear Allah wherever you are, follow up a bad deed with a good one and it will wipe it out, and treat people with good character.”\n\nA servant's taqwa of his Lord is to put between himself and what he fears from his Lord a shield that protects him from His punishment, by doing His obedience and avoiding His disobedience. The root of taqwa is that the servant knows what is to be guarded against and then guards against it, so knowledge is needed.\n\nUmar ibn Abd al-Aziz said: Taqwa of Allah is not fasting by day and praying by night while mixing things up in between. Taqwa of Allah is leaving what Allah forbade and doing what Allah made obligatory. Whoever is given good after that, it is good upon good.\n\nSince the servant is commanded to have taqwa in private and in public, and some shortcoming will inevitably happen from him at times, by leaving some commands or committing some prohibitions, he was ordered to follow the bad deed with a good one to wipe it out. Allah made for the servant a way out of the sins he falls into: repentance and seeking forgiveness.\n\nGeneral guidance: taqwa is a character that takes striving and training in private and in public. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
    },
    "lesson": {
      "text": "On the authority of Abu Dharr (may Allah be pleased with him), who said: The Messenger of Allah (peace be upon him) said to me: “Fear Allah wherever you are, follow up a bad deed with a good one and it will wipe it out, and treat people with good character.” Narrated by at-Tirmidhi. In this noble hadith the Messenger of Allah (peace be upon him) gathers for us several means of salvation and of earning the pleasure of Allah, the Almighty, in this world and the next, and gives Abu Dharr (may Allah be pleased with him) and all Muslims a great and comprehensive piece of advice covering the rights of Allah and the rights of His servants. The right of Allah over His servants is that they fear Him as He should be feared. Allah, the Almighty, said: “We charged those who received the Scripture before you, and (We charge) you, that ye keep your duty toward Allah.” [An-Nisa: 131] A servant's taqwa of his Lord is that he puts between himself and what he fears from his Lord a shield that protects him from His punishment, by doing His obedience and avoiding His disobedience. Umar ibn Abd al-Aziz said: “Taqwa of Allah is not fasting by day, nor praying by night, and mixing things up in between. Taqwa of Allah is leaving what Allah forbade and doing what Allah made obligatory. Whoever is given good after that, it is good upon good.” The root of taqwa is that the servant knows what is to be guarded against and then guards against it, so knowledge is needed. This matters in how Muslims understand their reality and their condition and set their priorities, for the first step is awareness, in all matters of religion and of this world. Whoever wants to work at building up the earth must first be aware of his reality and how to deal with it, and whoever wants to worship and win the pleasure of Allah must know what he must do and what he must avoid in order to reach what he seeks, in all his conditions, as he (peace be upon him) said: “wherever you are”, meaning in solitude and among people, in ease and in hardship. Since the servant is commanded to have taqwa in private and in public, though some shortcoming in taqwa will inevitably happen from him at times, either by leaving some commands or committing some prohibitions, he ordered him to do what wipes out this bad deed, which is to follow it with a good one. Allah, the Mighty and Majestic, said: “Establish worship at the two ends of the day and in some watches of the night. Lo! good deeds annul ill-deeds. This is reminder for the mindful.” [Hud: 114] And He said: “And those who, when they do an evil thing or wrong themselves, remember Allah and implore forgiveness for their sins - Who forgiveth sins save Allah only? - and will not knowingly repeat (the wrong) they did. The reward of such will be forgiveness from their Lord.” [Al Imran: 135-136] So Allah made for the servant a way out of the sins he falls into: repentance and seeking forgiveness. Then the Messenger of Allah (peace be upon him) called us not to settle for the private relationship between the servant and his Lord, and warned us of an element of taqwa of Allah that may be absent from us, in how we deal with people. He said: “and treat people with good character.” This is one of the traits of taqwa, and taqwa is not complete without it, and he stressed it because of its importance. So be gentle with people, smile in their faces, be patient with them and bear their harm, for whoever does so can hope for success in this world and, in the next, the triumph of salvation and success.",
      "reference": "Egyptian Dar al-Ifta, article “Fear Allah wherever you are”, 1 January 2017"
    },
    "items": [
      {
        "text": "O Children of Israel! Remember My favour wherewith I favoured you, and fulfil your (part of the) covenant, I shall fulfil My (part of the) covenant, and fear Me.",
        "reference": "Surat al-Baqara, verse 40"
      },
      {
        "text": "Seven are (the persons) whom Allah would give protection with His Shade on the Day when there would be no shade but that of Him (i. e. on the Day of Judgment, and they are): a just ruler, a youth who grew up with the worship of Allah; a person whose heart is attached to the mosques; two persons who love and meet each other and depart from each other for the sake of Allah; a man whom a beautiful woman of high rank seduces (for illicit relation), but he (rejects this offer by saying): 'I fear Allah'; a person who gives charity and conceals it (to such an extent) that the right hand does not know what the left has given; and a person who remembered Allah in privacy and his eyes shed tears.",
        "reference": "Sahih Muslim, hadith 1031",
        "grade": "Sahih",
        "gradeBy": "Sahih Muslim"
      }
    ],
    "lecture": {
      "intro": "A lesson on the comprehensive advice of the Prophet (peace be upon him): taqwa of Allah in private and in public, following a bad deed with a good one, and treating people with good character.",
      "chapters": [
        {
          "title": "A comprehensive piece of advice",
          "paragraphs": [
            "In the Prophet's advice (peace be upon him) to Abu Dharr (may Allah be pleased with him) are several means of salvation and of earning the pleasure of Allah, the Almighty, in this world and the next: “Fear Allah wherever you are, follow up a bad deed with a good one and it will wipe it out, and treat people with good character.”",
            "A servant's taqwa of his Lord is to put between himself and what he fears from his Lord a shield that protects him from His punishment, by doing His obedience and avoiding His disobedience. The root of taqwa is that the servant knows what is to be guarded against and then guards against it, so knowledge is needed."
          ]
        },
        {
          "title": "The meaning of taqwa",
          "paragraphs": [
            "Umar ibn Abd al-Aziz said: Taqwa of Allah is not fasting by day and praying by night while mixing things up in between. Taqwa of Allah is leaving what Allah forbade and doing what Allah made obligatory. Whoever is given good after that, it is good upon good.",
            "Since the servant is commanded to have taqwa in private and in public, and some shortcoming will inevitably happen from him at times, by leaving some commands or committing some prohibitions, he was ordered to follow the bad deed with a good one to wipe it out. Allah made for the servant a way out of the sins he falls into: repentance and seeking forgiveness."
          ]
        },
        {
          "title": "Notice and guidance",
          "paragraphs": [
            "General guidance: taqwa is a character that takes striving and training in private and in public. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Fear Allah wherever you are”, 1 January 2017"
      ]
    }
  },
  rajaa: {
    "id": "rajaa",
    "title": "Hope in Allah",
    "plainLesson": {
      "text": "No one succeeds in this life who does not live with hope, and one who is overtaken by despair offers nothing useful to himself or to his society. So Islam was keen to direct its followers to hold positive hope and to cast off negative despair.\n\nAt the same time Islam rejected false, unrealistic hope that leaves a person drifting in fantasies with no connection to reality. Islam urges us to understand reality, engage with it, improve it and benefit the worlds.\n\nHope should be hope in Allah, in earning His reward and winning His Paradise. That is the hope the Qur'an approved and urged Muslims to hold to, while it warned against unreal hope that has no foundation.\n\nAs for despair, it has been warned against and described as a trait of the disbelievers. Spreading hope in people's hearts stirs optimism and drives them to strive and do good deeds.\n\nGeneral guidance: whoever is overcome by worry or hopelessness should remember the vastness of Allah's mercy and pardon, keep the company of people of optimism and action, and ask a scholar about the whispers that come to him."
    },
    "lesson": {
      "text": "No one succeeds in this life who does not live with hope, and one who is overtaken by despair, let alone the world he lives in, offers nothing useful to himself or to his society. So Islam was keen to direct its followers to hold positive hope and to cast off negative despair. At the same time Islam was just as keen to reject false, unrealistic hope that leaves a person drifting in fantasies with no connection to reality, for Islam urges Muslims to understand their reality, engage with it, improve it and benefit the worlds. The Qur'an spoke of the believer's need to hold hope of earning great reward from Allah, the Blessed and Exalted, through useful good deeds that the Qur'an calls the enduring good deeds. The Almighty said: “Wealth and children are an ornament of the life of the world. But the good deeds which endure are better in thy Lord's sight for reward, and better in respect of hope.” [Al-Kahf: 46] And He said: “Say: I am only a mortal like you. My Lord inspireth in me that your Allah is only One Allah. And whoever hopeth for the meeting with his Lord, let him do righteous work, and make none sharer of the worship due unto his Lord.” [Al-Kahf: 110] In contrast, the Qur'an spoke of hope in the case of the disbelievers. It showed that hope distracts them with enjoying pleasures and desires from looking at the end of their affair in the Hereafter, in the Almighty's words: “Let them eat and enjoy life, and let (false) hope beguile them. They will come to know!” [Al-Hijr: 3] So hope should be hope in Allah, in earning His reward and winning His Paradise. That is the hope the Qur'an approved and urged Muslims to hold to, and in contrast the Qur'an warned against unreal hope, false hope, which has no foundation and no witness from reality or truth. This is what Islam rejects and warns against falling into. As for despair, it has been warned against and described as a trait of the disbelievers. The Almighty said: “Those who disbelieve in the revelations of Allah and in (their) Meeting with Him, such have no hope of My mercy. For such there is a painful doom.” [Al-Ankabut: 23] And He said, on the tongue of our master Jacob (peace be upon him) to his sons: “Go, O my sons, and ascertain concerning Joseph and his brother, and despair not of the Spirit of Allah. Lo! none despaireth of the Spirit of Allah save disbelieving folk.” [Yusuf: 87] The Almighty also warned against a behavior in which many people slip, when they rejoice as blessings come to them, then if some harm touches them, despair and hopelessness take hold of them. He said: “And when We make life pleasant unto man, he turneth away and is averse; and when ill toucheth him he is in despair.” [Al-Isra: 83] Spreading hope in people's hearts stirs optimism and drives them to strive and do the good deeds by which this world is set right and whose effects reach to the next world. Despair, on the other hand, corrupts this world and casts its dark shadows over the relationship with Allah, the Glorified and Exalted, so that the servant loses success in the Hereafter.",
      "reference": "Egyptian Dar al-Ifta, article “Spreading hope and casting off despair”, 1 January 2017"
    },
    "items": [
      {
        "text": "Say: O My slaves who have been prodigal to their own hurt! Despair not of the mercy of Allah, Who forgiveth all sins. Lo! He is the Forgiving, the Merciful.",
        "reference": "Surat az-Zumar, verse 53"
      },
      {
        "text": "A servant committed a sin, and perhaps he said: He sinned a sin, and he said: My Lord, I have sinned, and perhaps he said: I have committed a sin, so forgive me. His Lord said: Does My servant know that he has a Lord who forgives sin and takes to account for it? I have forgiven My servant. Then he stayed as long as Allah willed, then he committed a sin again, and said: My Lord, I have sinned, or I have committed, another sin, so forgive it. He said: Does My servant know that he has a Lord who forgives sin and takes to account for it? I have forgiven My servant. Then he stayed as long as Allah willed, then he committed a sin once more, and said: My Lord, I have committed another sin, so forgive me. He said: Does My servant know that he has a Lord who forgives sin and takes to account for it? I have forgiven My servant, three times. So let him do as he wishes.",
        "reference": "Sahih al-Bukhari, hadith 7507",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      }
    ],
    "lecture": {
      "intro": "A lesson on the positive hope Islam urges and how it differs from false hope, and on the warning against despair and hopelessness.",
      "chapters": [
        {
          "title": "Positive hope",
          "paragraphs": [
            "No one succeeds in this life who does not live with hope, and one who is overtaken by despair offers nothing useful to himself or to his society. So Islam was keen to direct its followers to hold positive hope and to cast off negative despair.",
            "At the same time Islam rejected false, unrealistic hope that leaves a person drifting in fantasies with no connection to reality. Islam urges us to understand reality, engage with it, improve it and benefit the worlds."
          ]
        },
        {
          "title": "False hope and despair",
          "paragraphs": [
            "Hope should be hope in Allah, in earning His reward and winning His Paradise. That is the hope the Qur'an approved and urged Muslims to hold to, while it warned against unreal hope that has no foundation.",
            "As for despair, it has been warned against and described as a trait of the disbelievers. Spreading hope in people's hearts stirs optimism and drives them to strive and do good deeds."
          ]
        },
        {
          "title": "Guidance",
          "paragraphs": [
            "General guidance: whoever is overcome by worry or hopelessness should remember the vastness of Allah's mercy and pardon, keep the company of people of optimism and action, and ask a scholar about the whispers that come to him."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Spreading hope and casting off despair”, 1 January 2017"
      ]
    }
  },
  rida: {
    "id": "rida",
    "title": "Contentment with Allah's Decree",
    "plainLesson": {
      "text": "The best thing that helps a person find inner stability is to be content and satisfied with what Allah has allotted him, and not to look longingly at what is in other people's hands. Allah, the Glorified and Exalted, measured out the measures, gave each person a set provision and guaranteed him that he will receive it.\n\nSo a person should be content with Allah's decree and measure, and direct the energy Allah gave him to doing his duties and obligations and building the world. This is the secret of a person's happiness. Looking longingly at what others have brings misery and hardship and leaves him always anxious and very restless.\n\nTrial is a sign of Allah's love for the servant. The reward is as great as the trial, and when Allah loves a people He tests them. Whoever is content, for him is contentment, and whoever is displeased, for him is displeasure.\n\nThe difference between a trial of contentment and a trial of anger is that the trial of contentment is met by the servant with patience in the trial, to earn Allah's pleasure and mercy, and it is a sign of His love for him. The trial of anger is impatience and discontent with Allah's ruling.\n\nGeneral guidance: contentment with the decree does not prevent taking the means or claiming one's rights. Whoever is struck by a calamity should seek the reward and turn to supplication, and ask a scholar about what is unclear to him."
    },
    "lesson": {
      "text": "The best thing that helps a person find inner stability is to be content and satisfied with what Allah has allotted him, and not to look longingly at what is in other people's hands. Allah, the Glorified and Exalted, measured out the measures and gave each person a set provision, guaranteed him that he will receive this provision, and asked him to strive in the earth, build it and carry out his duties and obligations, which is what he will be held to account for in the Hereafter. So a person should be content with Allah's decree and measure, and direct the energy Allah gave him to doing his duties and obligations and building the world. This is the secret of a person's happiness. The Almighty said: “And there is not a beast in the earth but the sustenance thereof dependeth on Allah. He knoweth its habitation and its repository. All is in a clear Record.” [Hud: 6] And He said: “If Allah afflicteth thee with some hurt, there is none who can remove it save Him; and if He desireth good for thee, there is none who can repel His bounty. He striketh with it whom He will of his bondmen. He is the Forgiving, the Merciful.” [Yunus: 107] And He said: “That which Allah openeth unto mankind of mercy none can withhold it; and that which He withholdeth none can release thereafter. He is the Mighty, the Wise.” [Fatir: 2] As for looking longingly at what is in others' hands, and not being content and satisfied with what Allah decreed, it brings a person misery and hardship and leaves him always anxious and very restless. Trial is a sign of Allah's love for the servant, as shown by what Ibn Mas'ud and other Companions (may Allah be pleased with them) narrated, that the Prophet (peace and blessings be upon him) said: “When Allah loves a servant He tests him, so that He may hear his supplication.” Narrated by Imam al-Bayhaqi in “Shu'ab al-Iman”, Ibn Hibban in “al-Majruhin”, ad-Daylami in “al-Musnad”, and Ibn Abi ad-Dunya in “as-Sabr wa ath-Thawab” and “al-Marad wa al-Kaffarat”.\n\nIn another narration, which Imam at-Tirmidhi reported in his “Sunan” from Anas ibn Malik (may Allah be pleased with him), the Messenger of Allah (peace and blessings be upon him) said: “The greatness of the reward comes with the greatness of the trial, and when Allah loves a people He tests them. Whoever is content, for him is contentment, and whoever is displeased, for him is displeasure.” There is a difference between a trial of contentment and a trial of anger. The trial of contentment is the one the servant meets with patience in the trial, to earn Allah's pleasure and mercy, so it is a sign of Allah's love for him and not evidence of Allah's anger with him. The trial of anger is impatience and discontent with Allah's ruling.",
      "reference": "Egyptian Dar al-Ifta, article “Contentment and satisfaction”, 17 July 2018; and fatwa no. 7895, “The difference between a trial of contentment and a trial of anger and the sign of each”, 4 August 2023"
    },
    "items": [
      {
        "text": "Warfare is ordained for you, though it is hateful unto you; but it may happen that ye hate a thing which is good for you, and it may happen that ye love a thing which is bad for you. Allah knoweth, ye know not.",
        "reference": "Surat al-Baqara, verse 216"
      },
      {
        "text": "Look at those who are below you and do not look at those above you, for that is more fitting so that you do not belittle the favor of Allah.",
        "reference": "Sahih Muslim, hadith 2963",
        "grade": "Sahih",
        "gradeBy": "Sahih Muslim"
      }
    ],
    "lecture": {
      "intro": "A lesson on contentment with what Allah has allotted: the secret of a person's happiness, and the difference between a trial of contentment and a trial of anger.",
      "chapters": [
        {
          "title": "The secret of a person's happiness",
          "paragraphs": [
            "The best thing that helps a person find inner stability is to be content and satisfied with what Allah has allotted him, and not to look longingly at what is in other people's hands. Allah, the Glorified and Exalted, measured out the measures, gave each person a set provision and guaranteed him that he will receive it.",
            "So a person should be content with Allah's decree and measure, and direct the energy Allah gave him to doing his duties and obligations and building the world. This is the secret of a person's happiness. Looking longingly at what others have brings misery and hardship and leaves him always anxious and very restless."
          ]
        },
        {
          "title": "A trial of contentment and a trial of anger",
          "paragraphs": [
            "Trial is a sign of Allah's love for the servant. The reward is as great as the trial, and when Allah loves a people He tests them. Whoever is content, for him is contentment, and whoever is displeased, for him is displeasure.",
            "The difference between a trial of contentment and a trial of anger is that the trial of contentment is met by the servant with patience in the trial, to earn Allah's pleasure and mercy, and it is a sign of His love for him. The trial of anger is impatience and discontent with Allah's ruling."
          ]
        },
        {
          "title": "Guidance",
          "paragraphs": [
            "General guidance: contentment with the decree does not prevent taking the means or claiming one's rights. Whoever is struck by a calamity should seek the reward and turn to supplication, and ask a scholar about what is unclear to him."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Contentment and satisfaction”, 17 July 2018",
        "And fatwa no. 7895, “The difference between a trial of contentment and a trial of anger and the sign of each”, 4 August 2023"
      ]
    }
  },
  sabr: {
    "id": "sabr",
    "title": "Patience",
    "plainLesson": {
      "text": "Patience is one of the important character traits a Muslim must adopt and train himself in. Some scholars defined patience as swallowing bitterness while staying calm.\n\nThe whole life of the believer should revolve around patience. He is patient in obeying Allah, the Almighty, and patient in refraining from disobeying Him, and patient with the hardship that strikes him in this worldly life, neither panicking nor despairing of Allah's mercy.\n\nAllah's testing of His servants is not judged by its outward look as harm or benefit, because it contains unseen secrets and lofty rulings whose reality only the Lord of creation knows. The aim is not to judge the trials by their appearance, but to know Allah's power and hurry back to Him.\n\nSo a person should not despair of his Lord's mercy, tire of supplicating, or find the time of the trial too long, because he does not know the wisdom of the trial or grasp the depth of its secrets.\n\nGeneral guidance: patience is gained through training, seeking reward and remembering the end of the patient. Whoever is struck by a trial should make his first concern steadfastness at the first shock, and ask a scholar about what occurs to him."
    },
    "lesson": {
      "text": "Patience is one of the important character traits a Muslim must adopt and train himself in. Some scholars defined patience, in one definition, as “swallowing bitterness while staying calm.” The whole life of the believer should revolve around patience. He is patient in obeying Allah, the Almighty, and patient in refraining from disobeying Him, and patient with what strikes him of hardship in this worldly life according to Allah's decrees, sweet and bitter, neither panicking nor despairing of Allah's mercy, nor being deceived by the blessings he has and slipping into loss of both his world and his Hereafter. Allah's testing of His servants is not judged by its outward look as harm or benefit, because it contains unseen secrets and lofty rulings whose reality only the Lord of creation knows. The Almighty said: “And We have tried them with good things and evil things that haply they might return.” [Al-A'raf: 168]\n\nThe aim is not to judge the trials by their appearance, but to know Allah's power and hurry back to Him, and for a person to examine himself by being calm before Allah's decree and yielding to His will. A person should not despair of his Lord's mercy, tire of supplicating, or find the time of the trial too long, because he does not know the wisdom of the trial or grasp the depth of its secrets. Allah's attending to those under obligation with calamities and trials is a mercy to them and a preservation of the soundness of their servanthood. Imam Ibn al-Jawzi said in “Sayd al-Khatir” (p. 439, Dar al-Qalam edition): [So beware, beware of finding the time of the trial too long or tiring of the abundance of supplication, for you are tried by the trial, and charged with patience and supplication. Do not despair of the relief of Allah, however long the trial lasts.]\n\nIbn al-Qayyim said in “Zad al-Ma'ad” (4/179, Mu'assasat ar-Risala edition): [Were it not for the trials and calamities of this world, the servant would be struck by the diseases of arrogance, self-admiration, tyranny and hardness of heart, which would be a cause of his ruin now and later. So it is from the mercy of the Most Merciful of the merciful that He attends to him from time to time with kinds of medicine of calamities, a diet for him against these diseases, a preservation of the soundness of his servanthood, and a purging of the corrupt, harmful, destructive matter from him. Glory to Him who shows mercy through His trial, and tests through His blessings.]",
      "reference": "Egyptian Dar al-Ifta, article “Patience”, 1 January 2017; and fatwa no. 7896, “Urging patience in trial even if it lasts long”, 4 August 2023"
    },
    "items": [
      {
        "text": "O ye who believe! Seek help in steadfastness and prayer. Lo! Allah is with the steadfast.",
        "reference": "Surat al-Baqara, verse 153"
      },
      {
        "text": "Whoever remains patient, Allah will make him patient. Nobody can be given a blessing better and greater than patience.",
        "reference": "Sahih al-Bukhari, hadith 1469",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      }
    ],
    "lecture": {
      "intro": "A lesson on patience: the center of the believer's life, the secrets of trial, and why one should not tire of its length.",
      "chapters": [
        {
          "title": "Patience is the center of the believer's life",
          "paragraphs": [
            "Patience is one of the important character traits a Muslim must adopt and train himself in. Some scholars defined patience as swallowing bitterness while staying calm.",
            "The whole life of the believer should revolve around patience. He is patient in obeying Allah, the Almighty, and patient in refraining from disobeying Him, and patient with the hardship that strikes him in this worldly life, neither panicking nor despairing of Allah's mercy."
          ]
        },
        {
          "title": "Trial and its secrets",
          "paragraphs": [
            "Allah's testing of His servants is not judged by its outward look as harm or benefit, because it contains unseen secrets and lofty rulings whose reality only the Lord of creation knows. The aim is not to judge the trials by their appearance, but to know Allah's power and hurry back to Him.",
            "So a person should not despair of his Lord's mercy, tire of supplicating, or find the time of the trial too long, because he does not know the wisdom of the trial or grasp the depth of its secrets."
          ]
        },
        {
          "title": "Guidance",
          "paragraphs": [
            "General guidance: patience is gained through training, seeking reward and remembering the end of the patient. Whoever is struck by a trial should make his first concern steadfastness at the first shock, and ask a scholar about what occurs to him."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Patience”, 1 January 2017",
        "And fatwa no. 7896, “Urging patience in trial even if it lasts long”, 4 August 2023"
      ]
    }
  },
  yaqin: {
    "id": "yaqin",
    "title": "Certainty in Allah",
    "plainLesson": {
      "text": "Certainty is one of the characters a Muslim should adopt. Through it a Muslim grows closer to Allah, the Almighty, relying on Him and abstaining from what is in people's hands. It makes its owner self-respecting, truthful with Allah and sincere in his worship, and among its signs are relying on Him, the Glorified, and turning to Him in every matter.\n\nThe reward of certainty is Paradise, Allah willing. In Sahih al-Bukhari, Shaddad ibn Aws (may Allah be pleased with him) reported that the Prophet (peace be upon him) said about the most superior way of asking for forgiveness: “If somebody recites it during the day with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise.”\n\nCertainty is required of the servant in supplication and in asking Allah. Abu Hurayrah (may Allah be pleased with him) reported that the Messenger of Allah (peace be upon him) said: “Call upon Allah while being certain of being answered, and know that Allah does not respond to a supplication from the heart of one heedless and occupied by play.” The answer to supplication is in proportion to the servant's certainty in his Lord and his trust in Him.\n\nIn acts of worship the Law asked us for certainty and to cast away doubt and guesswork. Abu Sa'id al-Khudri (may Allah be pleased with him) reported that the Messenger of Allah (peace be upon him) said: “He should cast aside his doubt and base his prayer on what he is sure of.” So the one praying builds on what he is sure of and pays no heed to whispers of doubt.\n\nGeneral guidance: certainty is trust in Allah that takes striving, training and keeping the company of its people. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
    },
    "lesson": {
      "text": "Certainty is one of the characters a Muslim should adopt. Through it a Muslim grows closer to Allah, the Almighty, relying on Him and abstaining from what is in people's hands. It also makes its owner self-respecting, truthful with Allah and sincere in his worship, rising above places of humiliation and disgrace. Among its signs are: seeking people's company little out of desire for them or need of them, not praising them when they give, not blaming them when they withhold, and relying on Him, the Glorified, and turning to Him in every matter. The noble Sunnah has what calls us to certainty, and its reward is Paradise, Allah willing. On the authority of Shaddad ibn Aws (may Allah be pleased with him), from the Prophet (peace and blessings be upon him), who said: “The most superior way of asking for forgiveness from Allah is: O Allah, You are my Lord, there is none worthy of worship except You. You have created me, and I am Your servant, and I am faithful to Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me, and I admit my sins. So forgive me, for none forgives sins except You.” He added: “If somebody recites it during the day with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise; and if somebody recites it at night with firm faith in it, and dies before the morning, he will be from the people of Paradise.” Narrated by al-Bukhari.  In supplication and asking Allah, the Glorified, certainty is required of the servant. On the authority of Abu Hurayrah, who said: The Messenger of Allah (peace and blessings be upon him) said: “Call upon Allah while being certain of being answered, and know that Allah does not respond to a supplication from the heart of one heedless and occupied by play.” Sunan at-Tirmidhi. It is clear from the noble hadith that the answer to supplication is in proportion to the servant's certainty in his Lord and his trust in Him. It was also narrated from Abu Hurayrah (may Allah be pleased with him), who said: We were with the Messenger of Allah (peace and blessings be upon him), and Bilal stood up and called the adhan, and when he fell silent the Messenger of Allah (peace and blessings be upon him) said: “Whoever says the like of this with certainty will enter Paradise.” Sunan an-Nasa'i. In acts of worship the Law asked us for certainty and to cast away doubt and guesswork. On the authority of Abu Sa'id al-Khudri, who said: The Messenger of Allah (peace and blessings be upon him) said: “When any one of you is in doubt about his prayer and he does not know how much he has prayed, three or four (rak'ahs), he should cast aside his doubt and base his prayer on what he is sure of, then perform two prostrations before giving salutations. If he has prayed five rak'ahs, they will make his prayer an even number for him, and if he has prayed exactly four, they will be humiliation for the devil.” Sahih Muslim. The servant's certainty in Allah, the Almighty, is a cause of his heart's peace and calm in this world and his happiness in the Hereafter. So we should follow him (peace and blessings be upon him) in his certainty, his steadfastness and his intense attachment to Him, the Glorified, so that we are happy in this world and the next.",
      "reference": "Egyptian Dar al-Ifta, article “Certainty”, 1 January 2017"
    },
    "items": [
      {
        "text": "And serve thy Lord till the Inevitable cometh unto thee.",
        "reference": "Surat al-Hijr, verse 99"
      },
      {
        "text": "The most superior way of asking for forgiveness from Allah is: O Allah, You are my Lord, there is none worthy of worship except You.",
        "reference": "Sahih al-Bukhari, hadith 6306",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      },
      {
        "text": "When any one of you is in doubt about his prayer and he does not know how much he has prayed, three or four (rak'ahs), he should cast aside his doubt and base his prayer on what he is sure of, then perform two prostrations before giving salutations. If he has prayed five rak'ahs, they will make his prayer an even number for him, and if he has prayed exactly four, they will be humiliation for the devil.",
        "reference": "Sahih Muslim, hadith 571",
        "grade": "Sahih",
        "gradeBy": "Sahih Muslim"
      }
    ],
    "lecture": {
      "intro": "A lesson on the character of certainty: its meaning and signs, the reward of the certain, and where it is asked for in supplication and worship.",
      "chapters": [
        {
          "title": "Certainty and its signs",
          "paragraphs": [
            "Certainty is one of the characters a Muslim should adopt. Through it a Muslim grows closer to Allah, the Almighty, relying on Him and abstaining from what is in people's hands. It makes its owner self-respecting, truthful with Allah and sincere in his worship.",
            "Among the signs of certainty are seeking people's company little out of desire for them or need of them, not praising them when they give, not blaming them when they withhold, and relying on Allah and turning to Him in every matter."
          ]
        },
        {
          "title": "The reward of the certain",
          "paragraphs": [
            "In Sahih al-Bukhari the Prophet (peace be upon him) taught his Companions the most superior way of asking for forgiveness, then said: “If somebody recites it during the day with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise.” So he made the reward of one who says it with certainty Paradise.",
            "Allah, the Almighty, said: “And serve thy Lord till the Inevitable cometh unto thee.” Certainty is that the servant worships his Lord with trust in Him until what He promised comes to him."
          ]
        },
        {
          "title": "Certainty in supplication and worship",
          "paragraphs": [
            "In supplication and asking Allah, certainty is required of the servant. The answer to supplication is in proportion to the servant's certainty in his Lord and his trust in Him.",
            "In Sahih Muslim the Prophet (peace be upon him) said: “When any one of you is in doubt about his prayer and he does not know how much he has prayed, three or four (rak'ahs), he should cast aside his doubt and base his prayer on what he is sure of.” So the servant builds his worship on certainty and casts aside doubt and whispers."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Certainty”, 1 January 2017",
        "Sahih al-Bukhari, hadith 6306",
        "Sahih Muslim, hadith 571",
        "Surat al-Hijr, verse 99"
      ]
    }
  },
  ubudiyya: {
    "id": "ubudiyya",
    "title": "Servanthood to Allah",
    "plainLesson": {
      "text": "It is the way of a Muslim to be in worship of Allah, the Almighty, in all his affairs and conditions, for the purpose for which Allah created jinn and humankind is worship.\n\nWorship in Islam covers everything that comes from the person under obligation, of word, deed or belief, according to what Allah loves and is pleased with. It is not limited to the rites alone.\n\nIslam made work, striving to earn a living and building the world among the acts of worship for which a person is rewarded. The Law urges a person to work and strive in earning good, lawful provision.\n\nIn Sahih al-Bukhari, Mu'adh (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: “Allah's right on His slaves is that they should worship Him (Alone) and should not worship any besides Him. And slave's right on Allah is that He should not punish him who worships none besides Him.”\n\nIn Sahih Muslim the Prophet (peace be upon him) said: “Allah loves the servant who is God-conscious and is free from want and is hidden (from the view of people).” So Allah loves the servant who joins taqwa with freedom from need of people.\n\nGeneral guidance: servanthood to Allah is a station that takes striving and training in private and in public. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
    },
    "lesson": {
      "text": "It is the way of a Muslim to be in worship of Allah, the Almighty, in all his affairs and conditions. The Almighty said: “I created the jinn and humankind only that they might worship Me.” [Adh-Dhariyat: 56]  Worship in Islam covers everything that comes from the person under obligation, of word, deed or belief, according to what Allah loves and is pleased with. The Almighty said, about the believers: “Thee (alone) we worship; Thee (alone) we ask for help.” [Al-Fatiha: 5]  If we look closely at the texts of the noble Law we find that Islam made work, striving to earn a living and building the world among the acts of worship for which a person is rewarded. The noble Law urges a person to work and strive in earning good, lawful provision. The Almighty said: “He it is Who hath made the earth subservient unto you, so walk in the paths thereof and eat of His providence. And unto Him will be the resurrection (of the dead).” [Al-Mulk: 15]",
      "reference": "Egyptian Dar al-Ifta, fatwa “The meaning of the Almighty's words: ‘I created the jinn and humankind only that they might worship Me’”, 16 August 2023"
    },
    "items": [
      {
        "text": "I created the jinn and humankind only that they might worship Me.",
        "reference": "Surat adh-Dhariyat, verse 56"
      },
      {
        "text": "Allah's right on His slaves is that they should worship Him (Alone) and should not worship any besides Him. And slave's right on Allah is that He should not punish him who worships none besides Him.",
        "reference": "Sahih al-Bukhari, hadith 2856",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      },
      {
        "text": "Allah loves the servant who is God-conscious and is free from want and is hidden (from the view of people).",
        "reference": "Sahih Muslim, hadith 2965",
        "grade": "Sahih",
        "gradeBy": "Sahih Muslim"
      }
    ],
    "lecture": {
      "intro": "A lesson on the meaning of servanthood to Allah: the purpose of creation, worship covering all of life, and work and earning a living as worship.",
      "chapters": [
        {
          "title": "Worship is the purpose of creation",
          "paragraphs": [
            "It is the way of a Muslim to be in worship of Allah, the Almighty, in all his affairs and conditions, for the purpose for which Allah created jinn and humankind is worship.",
            "Allah, the Almighty, said: “I created the jinn and humankind only that they might worship Me.” [Adh-Dhariyat: 56] Jinn and humankind were created to worship Allah alone, with no partner."
          ]
        },
        {
          "title": "Worship covers all of life",
          "paragraphs": [
            "Worship in Islam covers everything that comes from the person under obligation, of word, deed or belief, according to what Allah loves and is pleased with.",
            "Allah, the Almighty, said about the believers: “Thee (alone) we worship; Thee (alone) we ask for help.” [Al-Fatiha: 5] Worship is for Allah alone, and help is sought from Him alone."
          ]
        },
        {
          "title": "Work and earning a living are worship",
          "paragraphs": [
            "Islam made work, striving to earn a living and building the world among the acts of worship for which a person is rewarded. The Law urges work and effort in earning good, lawful provision.",
            "In Sahih Muslim the Prophet (peace be upon him) said: “Allah loves the servant who is God-conscious and is free from want and is hidden (from the view of people).”"
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, fatwa “The meaning of the Almighty's words: ‘I created the jinn and humankind only that they might worship Me’”, 16 August 2023",
        "Sahih al-Bukhari, hadith 2856",
        "Sahih Muslim, hadith 2965",
        "Surat adh-Dhariyat, verse 56"
      ]
    }
  },
  istiqama: {
    "id": "istiqama",
    "title": "Steadfastness",
    "plainLesson": {
      "text": "Steadfastness means moderation in a matter, keeping to the straight path with no crookedness, holding to Allah's command in doing and leaving, and keeping at it.\n\nThe root of steadfastness is the heart's steadfastness on Tawhid. When the heart is steady in knowing Allah, fearing Him, loving Him, hoping in Him and relying on Him, all the limbs become steady in obeying Him, for the heart is the king of the limbs and they are its soldiers.\n\nSteadfastness is among the causes that bring security and protection to individuals and societies from falling into ruin. It is a path for mercies to descend and glad tidings to come, and when fears of the future and sorrows of the past go, calm and happiness take their place.\n\nIn Sahih Muslim a man asked the Prophet (peace be upon him) for a comprehensive saying about Islam, and he said: “Say: I affirm my faith in Allah and then remain steadfast to it.”\n\nIn Sahih al-Bukhari the Prophet (peace be upon him) said: “Religion is very easy and whoever overburdens himself in his religion will not be able to continue in that way. So you should not be extremists, but try to be near to perfection and receive the good tidings that you will be rewarded; and gain strength by worshipping in the mornings, the afternoons, and during the last hours of the nights.” So steadfastness is rightness and moderation, with no hardship in it.\n\nGeneral guidance: steadfastness is a character that takes striving, training and constancy. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
    },
    "lesson": {
      "text": "Steadfastness means moderation in a matter, keeping to the straight path with no crookedness, holding to Allah's command in doing and leaving, and keeping at it. It shows in outward and inward actions, so it was said that the first limb of a person that deserves steadfastness is the heart. They said: the root of steadfastness is the heart's steadfastness on Tawhid. When the heart is steady in knowing Allah, and in fearing Him, holding Him in awe, loving Him, wanting Him, hoping in Him, calling on Him, relying on Him and turning away from all else, all the limbs become steady in obeying Him. For the heart is the king of the limbs and they are its soldiers, so when the king is steady his soldiers and subjects are steady. The limb most deserving of attention for its steadiness after the heart is the tongue, for it is the interpreter of the heart and the one that expresses it.  Since steadfastness is this important after faith in Allah, holding to it brings a number of benefits and effects. Steadfastness is among the causes that bring security and protection to individuals and societies from falling into ruin. Allah, the Almighty, said: “Lo! those who say: Our Lord is Allah, and thereafter walk aright, there shall no fear come upon them neither shall they grieve.” [Al-Ahqaf: 13]  Steadfastness is also a path for mercies to descend and glad tidings to come. The Almighty said: “Lo! those who say: Our Lord is Allah, and afterward are upright, the angels descend upon them, saying: Fear not nor grieve, but hear good tidings of the paradise which ye are promised.” [Fussilat: 30] When fears of the future and sorrows of the past go, harms and troubles have gone entirely and calm and happiness take their place.",
      "reference": "Egyptian Dar al-Ifta, article “So tread the straight path as you are commanded”, 29 October 2019"
    },
    "items": [
      {
        "text": "So tread thou the straight path as thou art commanded, and those who turn (unto Allah) with thee, and transgress not. Lo! He is Seer of what ye do.",
        "reference": "Surat Hud, verse 112"
      },
      {
        "text": "Say: I affirm my faith in Allah and then remain steadfast to it.",
        "reference": "Sahih Muslim, hadith 38",
        "grade": "Sahih",
        "gradeBy": "Sahih Muslim"
      },
      {
        "text": "Religion is very easy and whoever overburdens himself in his religion will not be able to continue in that way. So you should not be extremists, but try to be near to perfection and receive the good tidings that you will be rewarded; and gain strength by worshipping in the mornings, the afternoons, and during the last hours of the nights.",
        "reference": "Sahih al-Bukhari, hadith 39",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      }
    ],
    "lecture": {
      "intro": "A lesson on the character of steadfastness: its meaning and its root in the heart, and its fruits in this world and the next.",
      "chapters": [
        {
          "title": "The meaning of steadfastness",
          "paragraphs": [
            "Steadfastness means moderation in a matter, keeping to the straight path with no crookedness, holding to Allah's command in doing and leaving, and keeping at it.",
            "Allah, the Almighty, said: “So tread thou the straight path as thou art commanded, and those who turn (unto Allah) with thee, and transgress not. Lo! He is Seer of what ye do.” [Hud: 112] The call to steadfastness is to keep on obeying Allah's commands."
          ]
        },
        {
          "title": "The steadfastness of the heart",
          "paragraphs": [
            "The root of steadfastness is the heart's steadfastness on Tawhid. When the heart is steady in knowing Allah, fearing Him, holding Him in awe, loving Him, wanting Him, hoping in Him, calling on Him, relying on Him and turning away from all else, all the limbs become steady in obeying Him.",
            "The heart is the king of the limbs and they are its soldiers, so when the king is steady his soldiers and subjects are steady. The limb most deserving of attention after the heart is the tongue, for it is the interpreter of the heart and the one that expresses it."
          ]
        },
        {
          "title": "The fruits of steadfastness",
          "paragraphs": [
            "Steadfastness is among the causes that bring security and protection to individuals and societies from falling into ruin, and it is a path for mercies to descend and glad tidings to come.",
            "In Sahih Muslim the Prophet (peace be upon him) said to the one who asked for a comprehensive saying: “Say: I affirm my faith in Allah and then remain steadfast to it.”"
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “So tread the straight path as you are commanded”, 29 October 2019",
        "Sahih Muslim, hadith 38",
        "Sahih al-Bukhari, hadith 39",
        "Surat Hud, verse 112"
      ]
    }
  },
  sakina: {
    "id": "sakina",
    "title": "Tranquility",
    "plainLesson": {
      "text": "Tranquility means calm, quiet, inner stability and peace of mind. It comes from stillness, which is the opposite of agitation.\n\nTranquility is a gift from Allah that He gives to whom He wills of His righteous, sincere servants, and their souls are at rest by it even in the hardest circumstances and darkest situations.\n\nA person should train himself in calm, thoughtfulness and deliberation in his affairs and actions, attach himself to Allah, the Glorified, be content with His decree and acknowledge His wisdom.\n\nIn Sahih al-Bukhari the Prophet (peace be upon him) said: “When you come to the prayer, keep to calm. Pray what you catch up with, and complete what you missed.”\n\nIn Sahih al-Bukhari the Prophet (peace be upon him) said: “O people, keep to calm, for righteousness is not in hurrying.”\n\nGeneral guidance: tranquility is a gift that is asked for in supplication and settled into by deliberation. Whoever wants more should read the recognized books on the softening of the heart, and ask a scholar about whatever is unclear to him. Always ask a scholar about what is unclear."
    },
    "lesson": {
      "text": "Tranquility means calm, quiet, inner stability and peace of mind. It comes from stillness, which is the opposite of agitation.  So tranquility is a gift from Allah that He gives to whom He wills of His righteous, sincere servants, and their souls are at rest by it even in the hardest circumstances and darkest situations.  And if tranquility is a gift from Allah, then at the same time a person should train himself in calm, thoughtfulness and deliberation in his affairs and actions. He should not attach himself to what leads to agitation of his soul and tension in his state, such as gaining the fleeting pleasures of this world, panting after them and adorning himself with their finery. Rather he should attach himself to Allah, the Glorified and Exalted, be content with His decree and acknowledge His wisdom.",
      "reference": "Egyptian Dar al-Ifta, article “Tranquility”, 19 July 2017"
    },
    "items": [
      {
        "text": "He it is Who sent down peace of reassurance into the hearts of the believers that they might add faith unto their faith. Allah's are the hosts of the heavens and the earth, and Allah is ever Knower, Wise.",
        "reference": "Surat al-Fath, verse 4"
      },
      {
        "text": "When you come to the prayer, keep to calm. Pray what you catch up with, and complete what you missed.",
        "reference": "Sahih al-Bukhari, hadith 635",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      },
      {
        "text": "O people, keep to calm, for righteousness is not in hurrying.",
        "reference": "Sahih al-Bukhari, hadith 1671",
        "grade": "Sahih",
        "gradeBy": "Sahih al-Bukhari"
      }
    ],
    "lecture": {
      "intro": "A lesson on the character of tranquility: its meaning, that it is a gift from Allah, and how a person trains himself in it.",
      "chapters": [
        {
          "title": "Tranquility is a gift from Allah",
          "paragraphs": [
            "Tranquility is a gift from Allah that He gives to whom He wills of His righteous, sincere servants, and their souls are at rest by it even in the hardest circumstances and darkest situations.",
            "Allah, the Almighty, said about the conquest of Makkah: “He it is Who sent down peace of reassurance into the hearts of the believers that they might add faith unto their faith. Allah's are the hosts of the heavens and the earth, and Allah is ever Knower, Wise.” [Al-Fath: 4] Allah sends down tranquility into the hearts of the believers so that they add faith to their faith."
          ]
        },
        {
          "title": "Tranquility in worship and in walking",
          "paragraphs": [
            "In Sahih al-Bukhari the Prophet (peace be upon him) said: “When you come to the prayer, keep to calm. Pray what you catch up with, and complete what you missed.”",
            "And he (peace and blessings be upon him) said: “O people, keep to calm, for righteousness is not in hurrying.” So tranquility is asked for in worship and in walking."
          ]
        },
        {
          "title": "How tranquility is gained",
          "paragraphs": [
            "If tranquility is a gift from Allah, a person should train himself in calm, thoughtfulness and deliberation in his affairs and actions.",
            "He should not attach himself to what leads to agitation of his soul and tension in his state, such as gaining the fleeting pleasures of this world and panting after them, but attach himself to Allah, the Glorified, be content with His decree and acknowledge His wisdom."
          ]
        }
      ],
      "sources": [
        "Egyptian Dar al-Ifta, article “Tranquility”, 19 July 2017",
        "Sahih al-Bukhari, hadith 635",
        "Sahih al-Bukhari, hadith 1671",
        "Surat al-Fath, verse 4"
      ]
    }
  },
};
