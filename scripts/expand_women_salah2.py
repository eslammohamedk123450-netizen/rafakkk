# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم أحكام المرأة: إمامة المرأة للنساء، ووقوفها خلف زوجها في الصلاة.
تشغيل: python3 scripts/expand_women_salah2.py FATWA_DIR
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

F20057 = load_fatwa(20057)
F21678 = load_fatwa(21678)

SRC_PATH = "data/source/women-sources.json"
HAD_PATH = "data/source/women-hadith.json"
LES_PATH = "data/source/women-lessons.json"
TS_PATH = "lib/content/women-data.ts"
sources = json.load(open(SRC_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

sources["tafsir"]["dar-20057"] = "\n" + F20057 + "\n"
sources["tafsir"]["dar-21678"] = "\n" + F21678 + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk645 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 645)
bk380 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 380)
bk699 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 699)
hadith["items"]["صحيح البخاري، حديث ٦٤٥"] = {"book": "bukhari", "hadithnumber": 645, "grades": [], "fullText": bk645["text"]}
hadith["items"]["صحيح البخاري، حديث ٣٨٠"] = {"book": "bukhari", "hadithnumber": 380, "grades": [], "fullText": bk380["text"]}
hadith["items"]["صحيح البخاري، حديث ٦٩٩"] = {"book": "bukhari", "hadithnumber": 699, "grades": [], "fullText": bk699["text"]}

BK645_TXT = cut(bk645["text"], "صَلاَةُ الْجَمَاعَةِ", "دَرَجَةً")
BK380_TXT = cut(bk380["text"], "فَقُمْتُ إِلَى حَصِيرٍ", "وَالْعَجُوزُ مِنْ وَرَائِنَا")
BK699_TXT = cut(bk699["text"], "بِتُّ عِنْدَ خَالَتِي", "فَأَقَامَنِي عَنْ يَمِينِهِ")

TOPICS = [
 {
  "id": "w-imama-nisaa",
  "title": "إمامة المرأة للنساء في الصلاة",
  "icon": "account-group-outline",
  "source": "dar-20057",
  "excerpts": [
    cut(F20057, "يجوز للمرأة أنْ تَؤُمَّ غيرَها مِن النساء في صلاة الفرض", "صَحَّت صلاتهنَّ مع الكراهة"),
    cut(F20057, "فإن كانوا رجالًا فلا خلاف في عدم جواز إمامتها لهم", "ولا تصح صلاتهم"),
    cut(F20057, "فإن وقفت أمامهنَّ جاز ذلك مع الكراهة", "مِن وقوفها أمامهنَّ"),
    cut(F20057, "فإنه لا مانع شرعًا مِن أنْ تَؤُمَّ المرأةُ غيرَها مِن النساء في صلاة الفرض", "صَحَّت صلاتهنَّ مع الكراهة"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٨٢١٠ بعنوان «حكم إمامة المرأة للنساء ومكان وقوفها معهن» بتاريخ ٢ يناير ٢٠٢٤",
  "paras": [
   {"text": "يجوز للمرأة أن تؤم غيرها من النساء في صلاة الفرض، ويكون وقوفها للإمامة معهن في وسط الصف، فإن تقدمت عليهن صحت صلاتهن مع الكراهة.", "basis": "lesson"},
   {"text": "وإذا كان الإمام امرأة فإن كان المؤتمون بها رجالًا فلا خلاف في عدم جواز إمامتها لهم ولا تصح صلاتهم، وإن كان المؤتمون بها نساء فتشرع إمامتها لهن في الفريضة.", "basis": "lesson"},
   {"text": "وتقف المرأة مع النساء في وسط الصف عند إمامتها، فإن وقفت أمامهن جاز ذلك مع الكراهة، لأن في التوسط سترًا لها وهو أولى من وقوفها أمامهن.", "basis": "lesson"},
   {"text": "وقال النبي صلى الله عليه وسلم صلاة الجماعة تفضل صلاة الفذ بسبع وعشرين درجة.", "basis": "evidence"},
   {"text": "إرشاد عام: لو بتصلي جماعة مع سيدات زيكي، اللي بتؤم تقف في وسط الصف معاهم مش قدامهم، ولو في تفصيل خاص اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK645", "صحيح البخاري، حديث ٦٤٥", "صحيح", "صحيح البخاري"),
            ("AYAH", "", "", "")],
  "ayah": (4, 102, "سورة النساء، الآية ١٠٢"),
 },
 {
  "id": "w-wuquf-zawj",
  "title": "وقوف المرأة خلف زوجها في الصلاة",
  "icon": "human-female",
  "source": "dar-21678",
  "excerpts": [
    cut(F21678, "إذا أرادت المرأة أن تصلي مع زوجها جماعةً في البيت", "خروجًا من خلاف الفقهاء"),
    cut(F21678, "فإن السُّنَّة في حقها أن تقف خلف زوجها", "وألَّا تَقِفَ عن يمينه"),
    cut(F21678, "فذهب المالكية والشافعية، والحنابلة في ظاهر الرواية", "ولا تبطل صلاتُها ولا صلاتُه"),
    cut(F21678, "أجمع العلماءُ على أن المرأة تصلي خلف الرجل وَحدَها صفًّا", "خلفَ الرجل لا عن يمينه"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٨٥٢٢ بعنوان «مكان وقوف المرأة في صلاة الجماعة مع زوجها» بتاريخ ٩ يناير ٢٠٢٥",
  "paras": [
   {"text": "إذا أرادت المرأة أن تصلي مع زوجها جماعة في البيت فإنها تقف خلفه في صف مستقل متى أمكن ذلك، سواء كانت وحدها مع زوجها أو معها غيرها من النساء.", "basis": "lesson"},
   {"text": "فإن صلت معه وحدها وكان المكان متسعًا فوقفت بمحاذاته كره لها ذلك وصحت صلاتهما، ويستحب في ما هو قادم من الصلوات وقوفها خلفه لا أن تكون محاذية له خروجًا من خلاف الفقهاء.", "basis": "lesson"},
   {"text": "وأجمع العلماء على أن المرأة تصلي خلف الرجل وحدها صفًا، وأن سنتها الوقوف خلف الرجل لا عن يمينه.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري عن أنس رضي الله عنه أن النبي صلى الله عليه وسلم صلى بهم في بيت جدته مليكة فقال أنس فصففت واليتيم وراءه والعجوز من ورائنا.", "basis": "evidence"},
   {"text": "وفي صحيح البخاري أيضًا عن ابن عباس رضي الله عنهما أنه بات عند خالته فقام النبي صلى الله عليه وسلم يصلي من الليل فقام عن يساره فأخذ برأسه فأقامه عن يمينه.", "basis": "evidence"},
   {"text": "إرشاد عام: لو بتصلي مع جوزك في البيت قفي وراه في صف لوحدك متقفيش جنبه، ولو حصل ووقفتي جنبه صلاتك صحيحة بس الأولى تتأخري، ولتفصيل حالتك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK380", "صحيح البخاري، حديث ٣٨٠", "صحيح", "صحيح البخاري"),
            ("BK699", "صحيح البخاري، حديث ٦٩٩", "صحيح", "صحيح البخاري")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for key, ref, grade, by in t["items"]:
        if key == "AYAH":
            s, n, aref = t["ayah"]
            items.append("      ayah(%d, %d, %s)," % (s, n, js(aref)))
            continue
        txt = {"BK645": BK645_TXT, "BK380": BK380_TXT, "BK699": BK699_TXT}[key]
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
    lessons["topics"][t["id"]] = {"blocks": [{"label": None, "source": t["source"], "excerpts": t["excerpts"]}], "paragraphs": t["paras"]}

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + "\n".join(snippets) + "\n" + ts[idx:]
open(SRC_PATH, "w", encoding="utf-8").write(json.dumps(sources, ensure_ascii=False, indent=2) + "\n")
open(HAD_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LES_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
