# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم أحكام المرأة: الأذان والإقامة للمرأة، وهيئة جلوسها وسجودها في الصلاة.
تشغيل: python3 scripts/expand_women_salah3.py FATWA_DIR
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

F16648 = load_fatwa(16648)
F15495 = load_fatwa(15495)

SRC_PATH = "data/source/women-sources.json"
HAD_PATH = "data/source/women-hadith.json"
LES_PATH = "data/source/women-lessons.json"
TS_PATH = "lib/content/women-data.ts"
sources = json.load(open(SRC_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

sources["tafsir"]["dar-16648"] = "\n" + F16648 + "\n"
sources["tafsir"]["dar-15495"] = "\n" + F15495 + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk628 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 628)
bk812 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 812)
hadith["items"]["صحيح البخاري، حديث ٦٢٨"] = {"book": "bukhari", "hadithnumber": 628, "grades": [], "fullText": bk628["text"]}
hadith["items"]["صحيح البخاري، حديث ٨١٢"] = {"book": "bukhari", "hadithnumber": 812, "grades": [], "fullText": bk812["text"]}

BK628_TXT = cut(bk628["text"], "فَإِذَا حَضَرَتِ الصَّلاَةُ فَلْيُؤَذِّنْ لَكُمْ أَحَدُكُمْ", "وَلْيَؤُمَّكُمْ أَكْبَرُكُمْ")
BK812_TXT = cut(bk812["text"], "أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ", "وَأَطْرَافِ الْقَدَمَيْنِ")

TOPICS = [
 {
  "id": "w-adhan",
  "title": "الأذان والإقامة للمرأة",
  "icon": "bullhorn-outline",
  "source": "dar-16648",
  "excerpts": [
    cut(F16648, "المقرر في الشريعة الإسلامية أن الشأن هو الإسرار فيما يتعلق بالمرأة من عبادات كالأذان", "فالأذان لا يشرع للمرأة"),
    cut(F16648, "والحكمة من جعل الأذان مختصًّا بالرجال أنَّ ذلك أستر للمرأة", "كما هو مقصود الشريعة"),
    cut(F16648, "الأذان عبادة الرجال", "والمرأة ليست من أهلها"),
    cut(F16648, "ويشرع لها -أي المرأة-: أن تقيم", "ولا تؤذن"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٦٠٦٢ بعنوان «الحكمة من اختصاص الرجال بالأذان دون النساء» بتاريخ ٣١ مارس ٢٠١٥",
  "paras": [
   {"text": "المقرر في الشريعة أن الشأن هو الإسرار فيما يتعلق بالمرأة من عبادات كالأذان وما شابهه، فالأذان لا يشرع للمرأة.", "basis": "lesson"},
   {"text": "والحكمة من جعل الأذان مختصًا بالرجال أن ذلك أستر للمرأة وأكثر صيانة لها كما هو مقصود الشريعة، فالأذان عبادة الرجال والمرأة ليست من أهلها.", "basis": "lesson"},
   {"text": "ويشرع للمرأة أن تقيم ولا تؤذن.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري عن مالك بن الحويرث رضي الله عنه أن النبي صلى الله عليه وسلم قال إذا حضرت الصلاة فليؤذن لكم أحدكم وليؤمكم أكبركم.", "basis": "evidence"},
   {"text": "إرشاد عام: مش لازم تؤذني ولا ينقص من صلاتك حاجة، صلي في وقتك وكفي نفسك، ولو سمعتي الأذان ردي وراه، ولو عندك تفصيل اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK628", "صحيح البخاري، حديث ٦٢٨", "صحيح", "صحيح البخاري")],
 },
 {
  "id": "w-hayaa-salah",
  "title": "هيئة جلوس المرأة وسجودها في الصلاة",
  "icon": "human-female",
  "source": "dar-15495",
  "excerpts": [
    cut(F15495, "السنة عند السادة الحنفية بالنسبة للمرأة أن تجلس جلسة التورك في صلاتها", "فإن الجلسة المسنونة له هي الافتراش."),
    cut(F15495, "وصفة التورك هي: أن تنصب المرأة رجلها اليمنى", "وكذا أليتُها اليسرى."),
    cut(F15495, "وعليه: فإن المرأة عند الحنفية يجوز لها أن تجلس متوركة أو مفترشة", "ولكن المستحب لها التورك لا الافتراش."),
    cut(F15495, "فأما المرأة فينبغي أن تَفتَرِش ذراعيها وتَنخَفِض ولا تَنتَصِب كانتصاب الرَّجُل", "لأن ذلك أَسْتَرُ لها"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٤٨٥٠ بعنوان «هيئة الجلوس والسجود للمرأة في الصلاة» بتاريخ ٣١ يناير ٢٠٠٩",
  "paras": [
   {"text": "السنة عند الحنفية بالنسبة للمرأة أن تجلس جلسة التورك في صلاتها، وذلك بخلاف الرجل فإن الجلسة المسنونة له هي الافتراش.", "basis": "lesson"},
   {"text": "وصفة التورك أن تنصب المرأة رجلها اليمنى وتضع بطون أطراف أصابعها على الأرض ورؤوسها للقبلة وتخرج يسراها من جهة يمينها وتلصق وركها بالأرض وكذا أليتها اليسرى.", "basis": "lesson"},
   {"text": "ويجوز للمرأة أن تجلس متوركة أو مفترشة، ولكن المستحب لها التورك لا الافتراش.", "basis": "lesson"},
   {"text": "وفي سجودها ينبغي للمرأة أن تفترش ذراعيها وتنخفض ولا تنتصب كانتصاب الرجل وتلزق بطنها بفخذيها، لأن ذلك أستر لها.", "basis": "lesson"},
   {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم قال أمرت أن أسجد على سبعة أعظم على الجبهة واليدين والركبتين وأطراف القدمين.", "basis": "evidence"},
   {"text": "إرشاد عام: خلي قعدتك في التشهد متوركة لو مريحة ليكي، ولو قعدتي مفترشة صلاتك تمام، وفي سجودك الزمي نفسك وضمي ذراعيكي فده أستر ليكي، ولو عندك سؤال خاص اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK812", "صحيح البخاري، حديث ٨١٢", "صحيح", "صحيح البخاري")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for key, ref, grade, by in t["items"]:
        txt = {"BK628": BK628_TXT, "BK812": BK812_TXT}[key]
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
