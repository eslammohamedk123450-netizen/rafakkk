#!/usr/bin/env python3
"""يبني قسم «أدعية المواقف» (التبويب الثاني في الأذكار): data/source/duas-hadith.json وdata/source/duas-pickthall.json
وlib/content/duas-situations.ts وlib/content/en/duas-situations.ts.
المدخلات: DIR/<كتاب>.json (من hadith-api، ara-*) وDIR/eng-<كتاب>.json (eng-*) وDIR/pickthall.json (من quran.com، ترجمة بكتال رقم ١٩).
نص الدعاء الحديثي مقتطع حرفيًا من نص الحديث الكامل، والآية من بيانات المصحف في التطبيق. تشغيل: python3 scripts/build_duas.py DIR"""
import json, re, sys, os
DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp/books"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIG = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return "".join(DIG[int(c)] for c in str(n))
BOOKNAME = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم", "abudawud": "سنن أبي داود", "tirmidhi": "سنن الترمذي", "ibnmajah": "سنن ابن ماجه"}
BOOKEN = {"bukhari": "Sahih al-Bukhari", "muslim": "Sahih Muslim", "abudawud": "Sunan Abi Dawud", "tirmidhi": "Jami at-Tirmidhi", "ibnmajah": "Sunan Ibn Majah"}

def norm_map(s, noalef=False):
    out, idx = [], []
    for i, ch in enumerate(s):
        if "\u064B" <= ch <= "\u0652" or ch in "\u0670\u0640\u200f\u200e": continue
        ch = {"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه"}.get(ch, ch)
        if noalef and ch in "اء": continue
        if not ("\u0621" <= ch <= "\u064A"): ch = " "
        if ch == " " and out and out[-1] == " ": continue
        out.append(ch); idx.append(i)
    return "".join(out), idx

def span(text, a, b, floor_quote=True):
    na_ = not floor_quote  # الآيات: نتجاهل الألف لأن رسم المصحف يحذفها أحيانًا
    n, idx = norm_map(text, na_)
    na = norm_map(a, na_)[0].strip(); nb = norm_map(b, na_)[0].strip()
    q = text.find('"') if floor_quote else -1
    floor = len(norm_map(text[:q], na_)[0]) if q >= 0 else 0
    i = n.find(na, floor); assert i >= 0, ("start", a)
    j = n.find(nb, i); assert j >= 0, ("end", b)
    j += len(nb); end = idx[j - 1] + 1
    while end < len(text) and ("\u064B" <= text[end] <= "\u0652" or text[end] in "\u0670\u0640"): end += 1
    start = idx[i]
    if na_:  # الحروف المحذوفة من المطابقة (الألف والهمزة) تبقى في النص: نمدّ الحدود إلى حدود الكلمة
        while end < len(text) and not text[end].isspace() and text[end] not in "\u06D6\u06D7\u06D8\u06D9\u06DA\u06DB\u06DC\u06DD\u06DE": end += 1
        while start > 0 and not text[start - 1].isspace(): start -= 1
    return re.sub(r"\s+", " ", text[start: end].replace("\u200f", "").replace("\u200e", "")).strip()

BOOKS = {b: json.load(open(f"{DIR}/{b}.json"))["hadiths"] for b in BOOKNAME}
def find(book, n, phrase):
    for h in BOOKS[book]:
        a = h.get("arabicnumber", h["hadithnumber"])
        i = int(float(a)) if book == "muslim" else a
        if i == n and norm_map(phrase)[0].strip() in norm_map(h["text"])[0]: return h
    raise SystemExit(f"hadith not found {book} {n}")

Q = json.load(open(f"{ROOT}/assets/quran/quran-data.json"))
VERSE = {(s, a): t for p in Q["pages"] for s, a, t in p}
SURAH = {s["id"]: s["name"] for s in Q["surahs"]}
PICK = json.load(open(f"{DIR}/pickthall.json"))

GRADES = {"sahih": ("صحيح", "Sahih"), "hasan": ("حسن", "Hasan"), "hasan isnaad": ("حسن الإسناد", "Hasan chain")}
def albani(h):
    for g in h["grades"]:
        if g["name"] == "Al-Albani" and g["grade"].lower() in GRADES: return g["grade"].lower()
    raise SystemExit(("no albani grade", h["hadithnumber"], h["grades"]))

# (id, نوع، مصدر، عنوان، ملاحظة، [بداية، نهاية] أو آيات، الإنجليزية: عنوان، ملاحظة، نص)
# الحديث: ("h", كتاب، رقم، بداية، نهاية). القرآن: ("q", سورة, [آيات], بداية, نهاية, [مقاطع بكتال]).
G = [
 ("travel", "السفر", "airplane", "أدعية للمسافر عند الركوب وفي الطريق وعند النزول وعند الوداع.", "Travel", "Duas for the traveller: when riding, on the road, when stopping, and when saying goodbye.", [
  ("t-ride", "عند ركوب الدابة أو السيارة", "آيتان من سورة الزخرف ذكرهما الله في شكر نعمة المركب.", ("q", 43, [13, 14], "سبحان الذي سخر لنا", "لمنقلبون", ["Glorified be He Who hath subdued these unto us, and we were not capable (of subduing them);", "And lo! unto our Lord we surely are returning."]),
   "When boarding a ride", "Two verses of Surat az-Zukhruf that teach what to say when mounting."),
  ("t-road", "دعاء السفر", "كان النبي ﷺ إذا استوى على بعيره خارجًا إلى سفر كبّر ثلاثًا ثم قال ما سبق من الآيتين وهذا الدعاء.", ("h", "muslim", 1342, "اللهم إنا نسألك في سفرنا", "في المال والأهل"),
   "Dua of travel", "The Prophet ﷺ, when he mounted his camel for a journey, said takbir three times, then the two verses above and this dua.",
   "O Allah, we ask You on this journey of ours for righteousness and piety, and for deeds that please You. O Allah, make this journey easy for us and shorten its distance for us. O Allah, You are the Companion on the journey and the Guardian of the family. O Allah, I seek refuge in You from the hardship of travel, from a sorrowful sight, and from an evil return in wealth and family."),
  ("t-stop", "عند النزول في مكان", "من قالها لم يضره شيء حتى يغادر مكانه.", ("h", "muslim", 2708, "أعوذ بكلمات الله", "ما خلق"),
   "When stopping at a place", "Whoever says it, nothing will harm him until he leaves that place.",
   "I seek refuge in the perfect words of Allah from the evil of what He has created."),
  ("t-bye", "عند وداع المسافر", "كان ابن عمر يودّع من أراد السفر بها ويذكر أن النبي ﷺ ودّعه بها.", ("h", "abudawud", 2600, "أستودع الله دينك", "خواتيم عملك"),
   "When saying goodbye to a traveller", "Ibn Umar used to say it to someone leaving, and said the Prophet ﷺ had said it to him.",
   "I entrust to Allah your religion, your trust, and the end of your deeds."),
 ]),
 ("illness", "المرض", "medical-bag", "أدعية للمريض ولمن يعوده. هذه الأدعية ليست بديلًا عن الطبيب.", "Illness", "Duas for the sick person and for the one visiting him. They are not a substitute for a doctor.", [
  ("i-visit", "عند عيادة المريض", "كان النبي ﷺ إذا دخل على مريض يعوده قال هذه الكلمة.", ("h", "bukhari", 3616, "لا بأس طهور", "إن شاء الله"),
   "When visiting the sick", "When the Prophet ﷺ visited a sick person he used to say this.",
   "No harm, it is a purification, if Allah wills."),
  ("i-cure", "دعاء النبي ﷺ للمريض", "كان إذا أتى مريضًا أو أُتي به قال ذلك.", ("h", "bukhari", 5675, "أذهب الباس رب الناس", "لا يغادر سقما"),
   "The Prophet's dua for the sick", "When he came to a sick person, or one was brought to him, he said this.",
   "Take away the harm, Lord of the people. Heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind."),
  ("i-seven", "سبع مرات عند المريض", "من عاد مريضًا لم يحضر أجله فقال ذلك سبع مرات عافاه الله، كما جاء في الحديث.", ("h", "tirmidhi", 2083, "أسأل الله العظيم رب العرش العظيم أن يشفيك", "أن يشفيك"),
   "Seven times for the sick", "As the hadith says, whoever visits a sick person whose time has not come and says this seven times, Allah heals him.",
   "I ask Allah the Almighty, Lord of the Mighty Throne, to heal you."),
  ("i-pain", "عند وجع في الجسد", "قاله النبي ﷺ لمن شكا إليه وجعًا في جسده: يضع يده على موضع الألم ويقول بسم الله ثلاثًا ثم يقول هذا سبع مرات.", ("h", "muslim", 2202, "أعوذ بالله وقدرته", "أجد وأحاذر"),
   "When pain is in the body", "The Prophet ﷺ told a man who complained of pain: put your hand on the place of pain, say bismillah three times, then say this seven times.",
   "I seek refuge in Allah and in His power from the evil of what I find and fear."),
  ("i-job", "دعاء أيوب عليه السلام", "دعاء نبي الله أيوب عليه السلام في مرضه وبلائه.", ("q", 21, [83], "أني مسني الضر", "أرحم الراحمين", ["Lo! adversity afflicteth me, and Thou art Most Merciful of all who show mercy."]),
   "The dua of Job (Ayyub)", "The dua of the Prophet Ayyub, peace be upon him, in his illness and hardship."),
 ]),
 ("distress", "الهم والكرب", "lifebuoy", "أدعية عند الهم والحزن والكرب والضيق.", "Worry and distress", "Duas for worry, grief and hardship.", [
  ("d-karb", "دعاء الكرب", "كان النبي ﷺ يقولها عند الكرب.", ("h", "bukhari", 6346, "لا إله إلا الله العظيم الحليم", "رب العرش الكريم"),
   "The dua of distress", "The Prophet ﷺ used to say this when in distress.",
   "There is no god but Allah, the Almighty, the Forbearing. There is no god but Allah, Lord of the Mighty Throne. There is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the Noble Throne."),
  ("d-hamm", "من الهم والحزن", "كان النبي ﷺ يقول هذا الدعاء كثيرًا.", ("h", "bukhari", 6369, "اللهم إني أعوذ بك من الهم والحزن", "وغلبة الرجال"),
   "Against worry and grief", "The Prophet ﷺ used to say this dua.",
   "O Allah, I seek refuge in You from worry and grief, from weakness and laziness, from cowardice and miserliness, from the burden of debt and from being overpowered by men."),
  ("d-yunus", "دعوة ذي النون", "قال النبي ﷺ إنه لا يدعو بها مسلم في شيء إلا استجاب الله له.", ("h", "tirmidhi", 3505, "لا إله إلا أنت سبحانك", "من الظالمين"),
   "The dua of Dhun-Nun (Yunus)", "The Prophet ﷺ said that no Muslim calls on Allah with it for anything except that Allah answers him.",
   "There is no god but You. Glory be to You. Indeed, I have been among the wrongdoers."),
  ("d-rahma", "دعوات المكروب", "قال النبي ﷺ إن هذا من دعوات المكروب.", ("h", "abudawud", 5090, "اللهم رحمتك أرجو", "لا إله إلا أنت"),
   "Duas of the distressed", "The Prophet ﷺ said these are the words of one in distress.",
   "O Allah, Your mercy is what I hope for. Do not leave me to myself for the blink of an eye, and put all my affairs in order for me. There is no god but You."),
  ("d-hasbuna", "حسبنا الله ونعم الوكيل", "قالها المؤمنون حين خُوّفوا بالناس فزادهم ذلك إيمانًا.", ("q", 3, [173], "حسبنا الله ونعم الوكيل", "حسبنا الله ونعم الوكيل", ["Allah is Sufficient for us! Most Excellent is He in Whom we trust!"]),
   "Allah is enough for us", "Said by the believers when people tried to frighten them. It only increased their faith."),
 ]),
 ("exams", "الامتحان والدراسة", "school-outline", "لا نعلم دعاءً مخصوصًا للامتحان ثابتًا في الكتب التي رجعنا إليها. هذه أدعية قرآنية ونبوية في طلب العلم والتيسير، يدعو بها الطالب قبل المذاكرة وقبل الامتحان.", "Exams and study", "We did not find a dua made specifically for exams in the books we read. These are Quranic and prophetic duas for asking for knowledge and ease, which a student can make before studying or before an exam.", [
  ("e-sadr", "دعاء موسى عليه السلام", "دعا بها موسى عليه السلام حين كُلّف بالرسالة، وفيها شرح الصدر وتيسير الأمر وفصاحة اللسان.", ("q", 20, [25, 26, 27, 28], "رب اشرح لي صدري", "يفقهوا قولي", ["My Lord! relieve my mind", "And ease my task for me;", "And loose a knot from my tongue,", "That they may understand my saying."]),
   "The dua of Moses (Musa)", "Moses, peace be upon him, made this dua when he was given his mission. It asks for an open heart, an easy task and clear speech."),
  ("e-ilm", "زدني علمًا", "أمر الله نبيه ﷺ أن يطلب الزيادة في العلم.", ("q", 20, [114], "وقل رب زدني علما", "زدني علما", ["and say: My Lord! Increase me in knowledge."]),
   "My Lord, increase me in knowledge", "Allah told His Prophet ﷺ to ask for more knowledge."),
  ("e-nafi", "علم نافع", "كان النبي ﷺ يقولها بعد سلام صلاة الصبح.", ("h", "ibnmajah", 925, "اللهم إني أسألك علما نافعا", "عملا متقبلا"),
   "Beneficial knowledge", "The Prophet ﷺ used to say it after the salam of the morning prayer.",
   "O Allah, I ask You for beneficial knowledge, good provision and accepted deeds."),
  ("e-rashad", "ربنا آتنا من لدنك رحمة", "دعاء فتية الكهف حين لجؤوا إلى الله.", ("q", 18, [10], "ربنا آتنا من لدنك رحمة", "رشدا", ["Our Lord! Give us mercy from Thy presence, and shape for us right conduct in our plight."]),
   "Our Lord, give us mercy from Yourself", "The dua of the youths of the Cave when they took refuge in Allah."),
  ("e-nisyan", "عند النسيان والخطأ", "من خواتيم سورة البقرة.", ("q", 2, [286], "ربنا لا تؤاخذنا إن نسينا أو أخطأنا", "ربنا لا تؤاخذنا إن نسينا أو أخطأنا", ["Our Lord! Condemn us not if we forget, or miss the mark!"]),
   "When forgetting or making mistakes", "From the last verses of Surat al-Baqarah."),
 ]),
 ("marriage", "الزواج", "ring", "أدعية للعقد وللزوجين وللحياة الزوجية، ودعاء الاستخارة قبل القرار.", "Marriage", "Duas for the wedding, for the couple, for married life, and the istikhara dua before a decision.", [
  ("m-istikhara", "الاستخارة قبل القرار", "علّمها النبي ﷺ أصحابه في الأمور كلها كما يعلّمهم السورة من القرآن. يصلي ركعتين ثم يدعو، ويسمي حاجته.", ("h", "bukhari", 1166, "اللهم إني أستخيرك بعلمك", "ثم أرضني به"),
   "Istikhara before a decision", "The Prophet ﷺ taught it for every matter. One prays two rak'ahs, then makes this dua and names his need.",
   "O Allah, I seek Your guidance by Your knowledge, and I seek ability by Your power, and I ask You of Your great bounty. You have power and I have none, and You know and I do not, and You are the Knower of the unseen. O Allah, if You know that this matter is good for me in my religion, my livelihood and the outcome of my affairs, then ordain it for me, make it easy for me and bless me in it. And if You know that this matter is bad for me in my religion, my livelihood and the outcome of my affairs, then turn it away from me and turn me away from it, and ordain for me the good wherever it is, then make me content with it."),
  ("m-congrats", "تهنئة المتزوج", "كان النبي ﷺ إذا هنّأ إنسانًا بالزواج قال ذلك.", ("h", "abudawud", 2130, "بارك الله لك", "في خير"),
   "Congratulating the newly married", "When the Prophet ﷺ congratulated a man on his marriage he said this.",
   "May Allah bless you, bless you both, and bring you together in goodness."),
  ("m-wife", "عند الزواج", "يقولها الزوج عند العقد أو عند دخول زوجته عليه.", ("h", "abudawud", 2160, "اللهم إني أسألك خيرها", "ما جبلتها عليه"),
   "At the start of marriage", "The husband says it at the marriage contract or when his wife joins him.",
   "O Allah, I ask You for the good in her and the good in the nature You gave her, and I seek refuge in You from the evil in her and the evil in the nature You gave her."),
  ("m-spouse", "قرة العين في الزوج والذرية", "من صفات عباد الرحمن.", ("q", 25, [74], "ربنا هب لنا من أزواجنا", "للمتقين إماما", ["Our Lord! Vouchsafe us comfort of our wives and of our offspring, and make us patterns for (all) those who ward off (evil)."]),
   "Joy in spouse and children", "A quality of the servants of the Most Merciful."),
  ("m-protect", "بين الزوجين", "من قالها فقضى الله بينهما ولدًا لم يضره الشيطان.", ("h", "bukhari", 141, "بسم الله اللهم جنبنا الشيطان", "ما رزقتنا"),
   "Between husband and wife", "If a child is decreed for them after saying it, Satan will not harm him.",
   "In the name of Allah. O Allah, keep Satan away from us, and keep Satan away from what You provide us."),
 ]),
 ("baby", "المولود الجديد", "baby-face-outline", "أدعية لطلب الذرية الصالحة ولحماية المولود وللوالدين.", "New baby", "Duas for asking for righteous children, for protecting the newborn, and for the parents.", [
  ("b-zakariya", "طلب الذرية الصالحة", "دعاء زكريا عليه السلام.", ("q", 3, [38], "رب هب لي من لدنك ذرية طيبة", "سميع الدعاء", ["My Lord! Bestow upon me of Thy bounty goodly offspring. Lo! Thou art the Hearer of Prayer."]),
   "Asking for righteous children", "The dua of Zakariya, peace be upon him."),
  ("b-maryam", "إعاذة المولود من الشيطان", "قالتها امرأة عمران حين ولدت مريم.", ("q", 3, [36], "وإني أعيذها بك وذريتها من الشيطان الرجيم", "من الشيطان الرجيم", ["lo! I crave Thy protection for her and for her offspring from Satan the outcast."]),
   "Seeking protection for the newborn", "Said by the wife of Imran when Maryam was born."),
  ("b-hasan", "تعويذ الأطفال", "كان النبي ﷺ يعوّذ الحسن والحسين بها.", ("h", "abudawud", 4737, "أعيذكما بكلمات الله التامة", "عين لامة"),
   "Protecting children", "The Prophet ﷺ used to seek protection for al-Hasan and al-Husayn with these words.",
   "I seek protection for you both in the perfect words of Allah, from every devil and every harmful creature, and from every evil eye."),
  ("b-ibrahim", "أن يكون الأبناء مقيمين للصلاة", "دعاء إبراهيم عليه السلام.", ("q", 14, [40], "رَبِّ ٱجْعَلْنِى مُقِيمَ ٱلصَّلَوٰةِ", "وتقبل دعاء", ["My Lord! Make me to establish proper worship, and some of my posterity (also); our Lord! and accept my prayer."]),
   "That the children keep the prayer", "The dua of Ibrahim, peace be upon him."),
  ("b-shukr", "شكر النعمة وصلاح الذرية", "دعاء من بلغ أشده وبلغ أربعين سنة، وفيه شكر نعمة الله على الوالدين وطلب صلاح الذرية.", ("q", 46, [15], "رب أوزعني أن أشكر نعمتك", "من المسلمين", ["My Lord! Arouse me that I may give thanks for the favour wherewith Thou hast favoured me and my parents, and that I may do right acceptable unto Thee. And be gracious unto me in the matter of my seed. Lo! I have turned unto Thee repentant, and lo! I am of those who surrender (unto Thee)."]),
   "Gratitude and good children", "The dua of one who reaches full strength and forty years. It thanks Allah for His favour on the parents and asks for righteous children."),
 ]),
 ("rain", "المطر", "weather-pouring", "ما يقال عند نزول المطر وبعده وعند كثرته.", "Rain", "What to say when it rains, after it rains, and when there is too much of it.", [
  ("r-sayyib", "عند نزول المطر", "كان النبي ﷺ إذا رأى المطر قال ذلك.", ("h", "bukhari", 1032, "صيبا نافعا", "صيبا نافعا"),
   "When the rain falls", "When the Prophet ﷺ saw rain, he used to say this.",
   "O Allah, make it a beneficial rain."),
  ("r-fadl", "بعد نزول المطر", "أخبر الله على لسان نبيه ﷺ أن من قالها مؤمن به.", ("h", "bukhari", 846, "مطرنا بفضل الله ورحمته", "مطرنا بفضل الله ورحمته"),
   "After the rain", "The Prophet ﷺ told that Allah said whoever says this believes in Him.",
   "We have been given rain by the grace of Allah and His mercy."),
  ("r-hawalayna", "عند كثرة المطر", "قاله النبي ﷺ حين شكوا إليه كثرة المطر.", ("h", "bukhari", 1014, "اللهم حوالينا ولا علينا", "ومنابت الشجر"),
   "When there is too much rain", "He said it when the people complained of too much rain.",
   "O Allah, around us and not on us. O Allah, on the hills, the mountains, the valleys and the places where trees grow."),
 ]),
 ("home", "دخول المنزل والخروج منه", "home-outline", "أدعية الخروج من البيت ودخوله.", "Leaving and entering the home", "Duas for leaving the house and for coming back in.", [
  ("h-out", "عند الخروج من البيت", "قال النبي ﷺ إن من قالها يُقال له هديت وكفيت ووقيت، وتتنحى عنه الشياطين.", ("h", "abudawud", 5095, "بسم الله توكلت على الله", "إلا بالله"),
   "When leaving the house", "The Prophet ﷺ said that whoever says it is told: you are guided, defended and protected, and the devils keep away from him.",
   "In the name of Allah. I put my trust in Allah. There is no might and no power except with Allah."),
  ("h-out2", "من الضلال والزلل والظلم", "كان النبي ﷺ لا يخرج من بيت أم سلمة إلا رفع بصره إلى السماء وقال ذلك.", ("h", "abudawud", 5094, "اللهم إني أعوذ بك أن أضل", "أو يجهل علي"),
   "Against going astray, slipping and wrong", "The Prophet ﷺ never left Umm Salamah's house without raising his gaze to the sky and saying this.",
   "O Allah, I seek refuge in You from going astray or being led astray, from slipping or being made to slip, from wronging or being wronged, and from acting ignorantly or being treated ignorantly."),
  ("h-in", "ذكر الله عند دخول البيت", "من ذكر الله عند دخوله وعند طعامه قال الشيطان لا مبيت لكم ولا عشاء.", ("h", "muslim", 2018, "إذا دخل الرجل بيته فذكر الله", "ولا عشاء"),
   "Remembering Allah when entering the house", "Whoever remembers Allah when he enters and when he eats, Satan says: no place to stay and no supper for you.",
   "When a man enters his house and mentions Allah when he enters and when he eats, Satan says: you have no place to spend the night and no supper."),
  ("h-salam", "السلام عند دخول البيوت", "أمر الله بالسلام عند دخول البيوت.", ("q", 24, [61], "فإذا دخلتم بيوتا فسلموا على أنفسكم", "مباركة طيبة", ["But when ye enter houses, salute one another with a greeting from Allah, blessed and sweet."]),
   "Greeting when entering houses", "Allah commanded giving the greeting of peace when entering houses."),
 ]),
]

def jd(x): return json.dumps(x, ensure_ascii=False)
hadith_arch = {}
pick_arch = {}
groups_ts, en_groups = [], {}
ids = set()
for gid, gtitle, gicon, gintro, gtitle_en, gintro_en, duas in G:
    out_duas, en_duas = [], {}
    for d in duas:
        did, title, note, src, title_en, note_en = d[:6]
        assert did not in ids, did; ids.add(did)
        if src[0] == "h":
            _, book, n, a, b = src
            h = find(book, n, a)
            text = span(h["text"], a, b)
            ref = f"{BOOKNAME[book]}، حديث {ar(n)}"
            ref_en = f"{BOOKEN[book]}, hadith {n}"
            if book in ("bukhari", "muslim"):
                grade, by = "صحيح", BOOKNAME[book]; grade_en, by_en = "Sahih", BOOKEN[book]
            else:
                k = albani(h); grade, grade_en = GRADES[k]; by, by_en = "الألباني", "al-Albani"
            hadith_arch[ref] = {"book": book, "hadithnumber": n, "grades": h["grades"], "fullText": h["text"]}
            en_text = d[6]
            item = {"id": did, "title": title, "text": text, "kind": "hadith", "reference": ref, "grade": grade, "gradeBy": by, "note": note}
            en = {"id": did, "title": title_en, "text": en_text, "reference": ref_en, "grade": grade_en, "gradeBy": by_en, "note": note_en}
        else:
            _, s, ayahs, a, b, en_parts = src
            joined = " ".join(VERSE[(s, y)] for y in ayahs)
            text = span(joined, a, b, floor_quote=False)
            rng = f"الآية {ar(ayahs[0])}" if len(ayahs) == 1 else f"الآيات {ar(ayahs[0])} إلى {ar(ayahs[-1])}"
            ref = f"سورة {SURAH[s]}، {rng}"
            eng = " ".join(PICK[f"{s}:{y}"] for y in ayahs)
            for part in en_parts: assert part in eng, (did, part)
            for y in ayahs: pick_arch[f"{s}:{y}"] = PICK[f"{s}:{y}"]
            item = {"id": did, "title": title, "text": text, "kind": "quran", "quran": {"surah": s, "ayahs": ayahs}, "reference": ref, "note": note}
            en = {"id": did, "title": title_en, "text": " ".join(en_parts), "reference": f"Qur'an {s}:{ayahs[0]}" + ("" if len(ayahs) == 1 else f"-{ayahs[-1]}") + " (Pickthall)", "note": note_en}
        out_duas.append(item); en_duas[did] = en
    groups_ts.append({"id": gid, "title": gtitle, "icon": gicon, "intro": gintro, "medical": gid == "illness", "duas": out_duas})
    en_groups[gid] = {"id": gid, "title": gtitle_en, "intro": gintro_en, "duas": [en_duas[x["id"]] for x in out_duas]}

head = """// أدعية المواقف: التبويب الثاني في شاشة الأذكار. ملف مولَّد: scripts/build_duas.py (لا يُعدَّل باليد).
// نص كل دعاء حديثي مقتطع حرفيًا من نص الحديث الكامل المحفوظ في data/source/duas-hadith.json، والآيات من بيانات المصحف داخل التطبيق.
// الدرجات: البخاري ومسلم صحيحان، وغيرهما بحكم الألباني كما في الأرشيف.

export type DuaKind = "quran" | "hadith";

export type Dua = {
  id: string;
  title: string;
  text: string;
  kind: DuaKind;
  reference: string;
  grade?: string;
  gradeBy?: string;
  note: string;
  quran?: { surah: number; ayahs: number[] };
};

export type DuaGroup = {
  id: string;
  title: string;
  icon: string;
  intro: string;
  medical: boolean;
  duas: Dua[];
};

export const DUA_GROUPS: DuaGroup[] = """
open(f"{ROOT}/lib/content/duas-situations.ts", "w").write(head + json.dumps(groups_ts, ensure_ascii=False, indent=2) + ";\n")

en_head = """import type { Dua, DuaGroup } from "../duas-situations";
import type { DeepPartial } from "@/lib/i18n/localize";

// English edition of «أدعية المواقف» (duas-situations.ts). Generated by scripts/build_duas.py. Keyed by group id and dua id.
// Sources read: hadith wording follows the English editions of Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud,
// Jami at-Tirmidhi and Sunan Ibn Majah (hadith-api, eng-* editions), lightly adapted. Qur'an: Marmaduke Pickthall
// (1930, public domain), read from the Quran.com edition (translation id 19); every quoted piece is an exact part of that text.
export const EN: Record<string, DeepPartial<DuaGroup & Dua>> = """
body = {}
for gid, g in en_groups.items():
    body[gid] = g
    for dd in g["duas"]: body[dd["id"]] = dd
open(f"{ROOT}/lib/content/en/duas-situations.ts", "w").write(en_head + json.dumps(body, ensure_ascii=False, indent=2) + ";\n")
json.dump(hadith_arch, open(f"{ROOT}/data/source/duas-hadith.json", "w"), ensure_ascii=False, indent=1)
json.dump(pick_arch, open(f"{ROOT}/data/source/duas-pickthall.json", "w"), ensure_ascii=False, indent=1)
print("duas:", sum(len(g["duas"]) for g in groups_ts), "hadith:", len(hadith_arch))
