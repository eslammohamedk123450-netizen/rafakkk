# -*- coding: utf-8 -*-
"""إضافة أربعة مواضيع لقسم رعاية الطفل: الحضانة، النفقة على الأولاد، تربية النشء على الإيمان، تعويد الصبي على الطاعة.
تشغيل: python3 scripts/expand_childcare.py /tmp/fd2
"""
import json, re, sys

FD = sys.argv[1]
def strip_t(s): return re.sub("[ً-ْٰـ‏‎]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎]", ch): continue
        c = ch
        if c in "أإآٱ": c = "ا"
        elif c == "ى": c = "ي"
        elif c == "ة": c = "ه"
        out.append(c); idx.append(i)
    return "".join(out), idx
def cut(text, start, end):
    n, idx = norm_with_map(text)
    s = n.find(nrm(start)); assert s >= 0, ("start", start)
    e = n.find(nrm(end), s); assert e >= 0, ("end", end)
    e += len(nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[ً-ْٰـ‏‎]", text[j]): j += 1
    return text[idx[s]: j]

def load_fatwa(fid):
    raw = open("%s/%s.txt" % (FD, fid), encoding="utf-8").read()
    body = raw.split("### اتصل بنا")[0]
    lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
    i = next(k for k, l in enumerate(lines) if l.startswith("## "))
    return "\n".join(lines[i:]).strip()

F14806 = load_fatwa(14806)
F13083 = load_fatwa(13083)
F16337 = load_fatwa(16337)
F11506 = load_fatwa(11506)
F17394 = load_fatwa(17394)
F19720 = load_fatwa(19720)

TAF_PATH = "data/source/childcare-tafsir.json"
HAD_PATH = "data/source/childcare-hadith.json"
LES_PATH = "data/source/childcare-lessons.json"
TS_PATH = "lib/content/childcare-data.ts"
tafsir = json.load(open(TAF_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

for fid, f in [("14806",F14806),("13083",F13083),("16337",F16337),("11506",F11506),("17394",F17394),("19720",F19720)]:
    tafsir["tafsir"]["dar-"+fid] = "\n" + f + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk5364 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 5364)
bk1358 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 1358)
hadith["items"]["صحيح البخاري، حديث ٥٣٦٤"] = {"book": "bukhari", "hadithnumber": 5364, "grades": [], "fullText": bk5364["text"]}
hadith["items"]["صحيح البخاري، حديث ١٣٥٨"] = {"book": "bukhari", "hadithnumber": 1358, "grades": [], "fullText": bk1358["text"]}

BK5364_TXT = cut(bk5364["text"], "خُذِي مَا يَكْفِيكِ", "بِالْمَعْرُوفِ")
BK1358_TXT = cut(bk1358["text"], "مَا مِنْ مَوْلُودٍ إِلَّا يُولَدُ عَلَى الْفِطْرَةِ", "يُمَجِّسَانِهِ")

TOPICS = [
 {
  "id": "custody",
  "title": "الحضانة وترتيب الحاضنات",
  "icon": "baby-carriage",
  "excerpts": [
    cut(F14806, "الحضانة في الشريعة عبارة عن تربية الطفل الذي لا يستقل بشؤون نفسه", "من محارمه"),
    cut(F14806, "تنتقل حضانة الطفل الصغير إلى أم الأم وإن علت", "المنوه عنه سابقًا"),
    cut(F13083, "الأصل في الحاضنة والأم على وجه الخصوص أنها صالحة لحضانة الصغير", "وكمال الرعاية لطفلها"),
    cut(F13083, "أنه يشترط في الحاضنة من النساء", "فلا حضانة لمجنونة"),
    cut(F13083, "والأمانة", "الصغير أو دينه أو أدبه"),
  ],
  "reference": "دار الإفتاء المصرية، فتويا «حضانة الطفل إذا توفيت أمه» بتاريخ ٢ يونيو ٢٠٠٢، ورقم ٢٦٨٥ بعنوان «الشروط الواجب توفرها في الأم الحاضنة» بتاريخ ٢٠ سبتمبر ٢٠١١",
  "paras": [
   {"text": "الحضانة في الشريعة عبارة عن تربية الطفل الذي لا يستقل بشؤون نفسه في فترة معينة ممن له الحق في ذلك من محارمه.", "basis": "lesson"},
   {"text": "وإذا توفيت الأم تنتقل حضانة الطفل الصغير إلى أم الأم وإن علت، ثم أم الأب، ثم الأخت الشقيقة، ثم على الترتيب المنوه عنه في الفتوى.", "basis": "lesson"},
   {"text": "والأصل في الحاضنة والأم على وجه الخصوص أنها صالحة لحضانة الصغير، لأن الله جبلها على وفور الشفقة وكمال الرعاية لطفلها.", "basis": "lesson"},
   {"text": "ويشترط في الحاضنة من النساء البلوغ والعقل فلا حضانة لمجنونة، والأمانة بألا تسلك سلوكًا يضيع معه نفس الصغير أو دينه أو أدبه.", "basis": "lesson"},
   {"text": "إرشاد عام: الحضانة مبنية على مصلحة الطفل وترتيبها فيه تفصيل كتير، وفي حالات الانفصال أو الخلاف اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("ayah", "2:233", "سورة البقرة، الآية ٢٣٣")],
 },
 {
  "id": "nafaqa",
  "title": "النفقة على الأولاد",
  "icon": "hand-coin",
  "excerpts": [
    cut(F16337, "النفقة حق للصغير على أبيه", "يكون آثمًا شرعًا"),
    cut(F16337, "أوجب الله سبحانه وتعالى للأبناء على الآباء القيام بجميع ما يحتاجونه", "على مثله"),
    cut(F11506, "اتفق الفقهاء على وجوب إنفاق الأب على أولاده إذا كانوا معسرين لا مال لهم ولا كسب", "تكون نفقته على غيره"),
  ],
  "reference": "دار الإفتاء المصرية، فتويا «حكم نفقة الأولاد الصغار» بتاريخ ١٤ نوفمبر ٢٠١٧، و«حكم نفقة الأب على أبنائه الذين لا مال لهم ولا كسب» بتاريخ ١٩ ديسمبر ٢٠٠٦",
  "paras": [
   {"text": "النفقة حق للصغير على أبيه، فإذا قصر الأب ولم يقم بالإنفاق على أولاده وهرب من المسؤولية الملقاة على عاتقه يكون آثمًا شرعًا.", "basis": "lesson"},
   {"text": "أوجب الله للأبناء على الآباء القيام بجميع ما يحتاجونه من نفقة طعام وملبس ومسكن وغير ذلك بحسب العرف لأمثالهم على مثله.", "basis": "lesson"},
   {"text": "واتفق الفقهاء على وجوب إنفاق الأب على أولاده إذا كانوا معسرين لا مال لهم ولا كسب، ولا يسقط ذلك عنه إلا إذا كان عاجزًا بحيث تكون نفقته على غيره.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري أن هند بنت عتبة رضي الله عنها شكت أن أبا سفيان رجل شحيح لا يعطيها ما يكفيها وولدها، فقال لها النبي صلى الله عليه وسلم خذي ما يكفيك وولدك بالمعروف.", "basis": "evidence"},
   {"text": "إرشاد عام: مصاريف الأولاد أكل ولبس وسكن وتعليم مسؤولية الأب على قدر استطاعته، ولو فيه خلاف أو تقصير اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("h", "صحيح البخاري، حديث ٥٣٦٤", BK5364_TXT), ("ayah", "2:233", "سورة البقرة، الآية ٢٣٣")],
 },
 {
  "id": "tarbiya",
  "title": "تربية الطفل على الإيمان",
  "icon": "school",
  "excerpts": [
    cut(F17394, "من حقوق الطفل في الإسلام", "والوالدان في الدنيا والآخرة"),
    cut(F17394, "ومن حق الطفل على والديه", "ضياعه عند الكبر"),
    cut(F17394, "وقد كان النبي صلى الله عليه وآله وسلم يعلم الصغار ويؤدبهم بلطف ولين", "أَنَّا لَا نَأْكُلُ الصَّدَقَةَ"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى بعنوان «كيفية تربية النشء على الإيمان الصحيح» بتاريخ ٩ سبتمبر ٢٠١٤",
  "paras": [
   {"text": "من حقوق الطفل أن يُغرس فيه الإيمان بالله ورسله وكتبه واليوم الآخر حتى يتربى على عقيدة صحيحة، ويُعد حفظ الدين وتعليم قواعد الإيمان والتدريب على عبادة الله والتخلق بالأخلاق الكريمة من أشد حقوق الأطفال على الوالدين، وهو مما يسعد به الأطفال والوالدان في الدنيا والآخرة.", "basis": "lesson"},
   {"text": "ومن حق الطفل على والديه وجوبًا تأديبه وتربيته، لأن إهمال هذا الحق يؤدي إلى فساد الطفل وضياعه عند الكبر.", "basis": "lesson"},
   {"text": "وكان النبي صلى الله عليه وسلم يعلم الصغار ويؤدبهم بلطف ولين، فلما أخذ الحسن بن علي رضي الله عنهما تمرة من تمر الصدقة وجعلها في فيه قال له كخ كخ ليطرحها ثم قال أما شعرت أنا لا نأكل الصدقة.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم قال ما من مولود إلا يولد على الفطرة فأبواه يهودانه أو ينصرانه أو يمجسانه.", "basis": "evidence"},
   {"text": "إرشاد عام: ربي ابنك على حب الله ورسوله باللين والقدوة مش بالتخويف، وخلي البيت بيصلي وبيذكر الله، وفي حالات التربية الخاصة اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("h", "صحيح البخاري، حديث ١٣٥٨", BK1358_TXT), ("ayah", "66:6", "سورة التحريم، الآية ٦")],
 },
 {
  "id": "taawwud",
  "title": "تعويد الطفل على الطاعة",
  "icon": "heart-plus-outline",
  "excerpts": [
    cut(F19720, "الولد الذي لم يبلغ لا يعتبر مكلفًا شرعًا بفعل الواجبات أو ترك المنهيات", "الصحيح أثيب"),
    cut(F19720, "وولي أمره مأمور شرعًا بأن يبدأ في تعويده على الطاعات", "دون تنفيرٍ أو أذًى"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى بعنوان «حكم تعويد الصبي على الطاعة وحمله عليها» بتاريخ ١٢ أكتوبر ٢٠٢٣",
  "paras": [
   {"text": "الولد الذي لم يبلغ لا يعتبر مكلفًا شرعًا بفعل الواجبات أو ترك المنهيات، لكنه إن فعل الطاعات على وجهها الصحيح أثيب.", "basis": "lesson"},
   {"text": "وولي أمره مأمور شرعًا بأن يبدأ في تعويده على الطاعات والفرائض الدينية من سن مبكرة بالتدرج المناسب والحكمة اللائقة في اختيار الوسائل الحاملة له على المطلوب دون تنفير أو أذى.", "basis": "lesson"},
   {"text": "إرشاد عام: علم ابنك الصلاة والعبادة بالتدريج والتشجيع مش بالعنف، واحتسب إن كل تعب معاه مأجور عليه، ولو محتاج تفصيل اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("ayah", "20:132", "سورة طه، الآية ١٣٢")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for it in t["items"]:
        if it[0] == "ayah":
            _, ref, label = it
            s, a = ref.split(":")
            items.append('      ayah(%s, %s, %s),' % (s, a, js(label)))
        else:
            _, ref, txt = it
            items.append("      hadith(%s, %s, %s, %s)," % (js(txt), js(ref), js("صحيح"), js("صحيح البخاري")))
    snippets.append("""  {
    id: %s,
    title: %s,
    icon: %s,
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
%s
    ],
  },""" % (js(t["id"]), js(t["title"]), js(t["icon"]), js(plain), js(lesson), js(t["reference"]), "\n".join(items)))
    lessons["topics"][t["id"]] = {"excerpts": t["excerpts"], "paragraphs": t["paras"]}

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + "\n".join(snippets) + "\n" + ts[idx:]
open(TAF_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(HAD_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LES_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
