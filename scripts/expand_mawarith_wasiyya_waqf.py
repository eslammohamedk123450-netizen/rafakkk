# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم شرح المواريث: أحكام الوصية، والوقف وأثره على التركة.
تشغيل: python3 scripts/expand_mawarith_wasiyya_waqf.py FATWA_DIR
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

F17869 = load_fatwa(17869)
F17274 = load_fatwa(17274)

TAF_PATH = "data/source/mawarith-tafsir.json"
HAD_PATH = "data/source/mawarith-hadith.json"
LES_PATH = "data/source/mawarith-lessons.json"
TS_PATH = "lib/content/mawarith-data.ts"
tafsir = json.load(open(TAF_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

tafsir["tafsir"]["dar-17869"] = "\n" + F17869 + "\n"
tafsir["tafsir"]["dar-17274"] = "\n" + F17274 + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
ED_M = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))
bk2738 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 2738)
bk5659 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 5659)
ms4223 = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 4223)
hadith["items"]["صحيح البخاري، حديث ٢٧٣٨"] = {"book": "bukhari", "hadithnumber": 2738, "grades": [], "fullText": bk2738["text"]}
hadith["items"]["صحيح البخاري، حديث ٥٦٥٩"] = {"book": "bukhari", "hadithnumber": 5659, "grades": [], "fullText": bk5659["text"]}
hadith["items"]["صحيح مسلم، حديث ١٦٣١"] = {"book": "muslim", "hadithnumber": 4223, "grades": [], "fullText": ms4223["text"]}

BK2738_TXT = cut(bk2738["text"], "مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَىْءٌ", "مَكْتُوبَةٌ عِنْدَهُ")
BK5659_TXT = cut(bk5659["text"], "فَأُوصِي بِالثُّلُثِ وَأَتْرُكُ لَهَا الثُّلُثَيْنِ", "الثُّلُثُ وَالثُّلُثُ كَثِيرٌ")
MS4223_TXT = cut(ms4223["text"], "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ", "يَدْعُو لَهُ")

TOPICS = [
 {
  "id": "wasiyya",
  "title": "أحكام الوصية والثلث",
  "icon": "file-document-edit-outline",
  "source": "dar-17869",
  "excerpts": [
    cut(F17869, "تجوز الوصية للوارث وغيره في حدود الثلث", "وكانوا من أهل التبرع عالمين بما يجيزونه"),
    cut(F17869, "كما يجوز للشخص أن يتبرع بما يشاء في حياته", "لمؤسسات خيرية أو غير ذلك"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٧١٢٨ بعنوان «حكم الوصية للوارث وغيره والتبرع للمؤسسات الخيرية» بتاريخ ٤ مايو ٢٠٠٤",
  "paras": [
   {"text": "تجوز الوصية للوارث وغيره في حدود الثلث، وتجوز فيما زاد عن الثلث ولكن لا تنفذ في الزيادة إلا إذا أجازها الورثة وكانوا من أهل التبرع عالمين بما يجيزونه.", "basis": "lesson"},
   {"text": "ويجوز للشخص أن يتبرع بما يشاء في حياته سواء كان التبرع لمؤسسات خيرية أو غير ذلك.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري عن ابن عمر رضي الله عنهما أن النبي صلى الله عليه وسلم قال ما حق امرئ مسلم له شيء يوصي فيه يبيت ليلتين إلا ووصيته مكتوبة عنده.", "basis": "evidence"},
   {"text": "وفي صحيح البخاري أن سعد بن أبي وقاص رضي الله عنه أنه قال فأوصي بالثلث وأترك لها الثلثين فقال النبي صلى الله عليه وسلم الثلث والثلث كثير.", "basis": "evidence"},
   {"text": "إرشاد عام: لو عايز توصي بحاجة من مالك خليها في حدود التلت، والزيادة على التلت مش بتتنفذ غير لو الورثة وافقوا عليها، واكتب وصيتك بوضوح، ولو الحالة فيها تفصيل اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK2738", "صحيح البخاري، حديث ٢٧٣٨", "صحيح", "صحيح البخاري"),
            ("BK5659", "صحيح البخاري، حديث ٥٦٥٩", "صحيح", "صحيح البخاري")],
 },
 {
  "id": "waqf",
  "title": "الوقف وأثره على التركة",
  "icon": "hand-heart-outline",
  "source": "dar-17274",
  "excerpts": [
    cut(F17274, "فمَا حصل من المتوفى حال حياته من وضعه لأمواله السائلة في البنك وصرفه لمرتبات شهرية لبعض الأشخاص هو وقف لها وتسبيل لعوائدها", "كناظرة على هذا الوقف"),
    cut(F17274, "وهو يوافق المعنى الذي جوَّزه المالكية من جواز وقف الدنانير والدراهم إذا أمكن الانتفاع بها ولو حكمًا", "في ظل المؤسسات القائمة المستقرة"),
    cut(F17274, "وعليه فلا تدخل هذه الأموال في الميراث", "بل عمله يُرجى أن يكون مثابًا عليه"),
    cut(F17274, "فإنَّه لا إثم على مَن قام بالتصرف في أمواله حال حياته", "وتمام صحته وعقله"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٦١٣٠ بعنوان «حكم وقف إنسان بعض ماله حال حياته وتقسيم تركته» بتاريخ ٣ يونيو ٢٠٠٦",
  "paras": [
   {"text": "ما يحصل من الشخص حال حياته من وضعه لأمواله وصرف عوائدها لبعض الأشخاص هو وقف لها وتسبيل لعوائدها.", "basis": "lesson"},
   {"text": "وأجاز المالكية وقف الدنانير والدراهم إذا أمكن الانتفاع بها ولو حكمًا، والنقود المودعة في البنك مما يمكن الانتفاع بها حكمًا بديمومية الانتفاع وبقاء عينها في ظل المؤسسات القائمة المستقرة.", "basis": "lesson"},
   {"text": "فلا تدخل الأموال الموقوفة في الميراث وتكون التركة فيما سواها، وليس على الواقف إثم فيما فعل بل عمله يرجى أن يكون مثابًا عليه.", "basis": "lesson"},
   {"text": "وفي صحيح مسلم أن النبي صلى الله عليه وسلم قال إذا مات الإنسان انقطع عنه عمله إلا من ثلاثة صدقة جارية أو علم ينتفع به أو ولد صالح يدعو له.", "basis": "evidence"},
   {"text": "إرشاد عام: الوقف صدقة جارية بتفضل شغالة بعد الوفاة، ولو حابب توقف مال أو عقار اتأكد إن التصرف موثق صح وإنك كامل الأهلية وقت الوقف، ولتفصيل حالتك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("MS4223", "صحيح مسلم، حديث ١٦٣١", "صحيح", "صحيح مسلم")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for key, ref, grade, by in t["items"]:
        txt = {"BK2738": BK2738_TXT, "BK5659": BK5659_TXT, "MS4223": MS4223_TXT}[key]
        items.append("      hadith(%s, %s, %s, %s)," % (js(txt), js(ref), js(grade), js(by)))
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
