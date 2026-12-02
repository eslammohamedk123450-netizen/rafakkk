# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم أحكام المرأة: صلاة المرأة في بيتها والمسجد، وذهاب النساء إلى المساجد.
تشغيل: python3 scripts/expand_women_salah.py FATWA_DIR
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

F15918 = load_fatwa(15918)
F11630 = load_fatwa(11630)

SRC_PATH = "data/source/women-sources.json"
HAD_PATH = "data/source/women-hadith.json"
LES_PATH = "data/source/women-lessons.json"
TS_PATH = "lib/content/women-data.ts"
sources = json.load(open(SRC_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

sources["tafsir"]["dar-15918"] = "\n" + F15918 + "\n"
sources["tafsir"]["dar-11630"] = "\n" + F11630 + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk900 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 900)
bk869 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 869)
hadith["items"]["صحيح البخاري، حديث ٩٠٠"] = {"book": "bukhari", "hadithnumber": 900, "grades": [], "fullText": bk900["text"]}
hadith["items"]["صحيح البخاري، حديث ٨٦٩"] = {"book": "bukhari", "hadithnumber": 869, "grades": [], "fullText": bk869["text"]}

BK900_TXT = cut(bk900["text"], "لاَ تَمْنَعُوا إِمَاءَ اللَّهِ", "مَسَاجِدَ اللَّهِ")
BK869_TXT = cut(bk869["text"], "لَوْ أَدْرَكَ رَسُولُ اللَّهِ", "نِسَاءُ بَنِي إِسْرَائِيلَ")

TOPICS = [
 {
  "id": "w-salataha-bayt",
  "title": "صلاة المرأة في بيتها وفي المسجد",
  "icon": "home-outline",
  "source": "dar-15918",
  "excerpts": [
    cut(F15918, "من المقرر شرعًا أن الصلاة عماد الدين", "والجماعة جائزة للرجال والنساء"),
    cut(F15918, "وصلاة المرأة في بيتها أفضل من صلاتها في المسجد", "التي لا تثير الشبهات"),
    cut(F15918, "إذا كانت صلاة النساء للتراويح في المسجد أسفل المنزل", "فصلاتها في بيتها أفضل من الصلاة في المسجد"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٤٧٩٥ بعنوان «حكم صلاة التراويح في المسجد للنساء» بتاريخ ١ نوفمبر ١٩٩٨",
  "paras": [
   {"text": "الصلاة جماعة جائزة للرجال والنساء، وصلاة المرأة في بيتها أفضل من صلاتها في المسجد عند خوف الفتنة، أما إذا أمنت الفتنة جاز لها أن تصلي الفرائض جماعة بالمسجد.", "basis": "lesson"},
   {"text": "والشرط أن تكون ملتزمة بالحشمة والوقار، وأن تكون بملابسها الشرعية الإسلامية التي لا تثير الشبهات.", "basis": "lesson"},
   {"text": "فإذا كانت الصلاة في المسجد لا يكلف المرأة مشقة الانتقال إليه ولم يخش منها أو عليها الفتنة جاز لها الصلاة في المسجد، وإذا لم تتحقق هذه الشروط فصلاتها في بيتها أفضل من الصلاة في المسجد.", "basis": "lesson"},
   {"text": "وقال النبي صلى الله عليه وسلم لا تمنعوا إماء الله مساجد الله.", "basis": "evidence"},
   {"text": "وقالت عائشة رضي الله عنها: لو أدرك رسول الله صلى الله عليه وسلم ما أحدث النساء لمنعهن كما منعت نساء بني إسرائيل.", "basis": "evidence"},
   {"text": "إرشاد عام: لو ناوية تصلي في المسجد التزمي بالحشمة وملابس الستر، ولو البيت أريح ليكي صلي فيه وانتي مطمنة، ولحالتك الخاصة اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK900", "صحيح البخاري، حديث ٩٠٠", "صحيح", "صحيح البخاري"),
            ("BK869", "صحيح البخاري، حديث ٨٦٩", "صحيح", "صحيح البخاري")],
 },
 {
  "id": "w-dhahab-masajid",
  "title": "ذهاب النساء إلى المساجد وتغير الفتوى بتغير العرف",
  "icon": "mosque",
  "source": "dar-11630",
  "excerpts": [
    cut(F11630, "مذهب متقدِّمي الحنفيَّة هو كراهة خروج المرأة للمسجد", "الحاكم لفهم النص"),
    cut(F11630, "ذهب الحنفية في المنقول عنهم إلى الحكم بكراهة خروج النساء للمساجد", "لشيوع الفساد وتغير الزمان"),
    cut(F11630, "الذي يُفهَم من نصوص المتقدمين مِن أئمة الحنفية في هذه المسألة", "الكراهة التنزيهية فقط"),
    cut(F11630, "فإن ما سُطِر في كتب السادة الحنفية من منع النساء من الخروج لجماعة المسجد", "يستترن بالصلاة فيه عن الرجال"),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٢٣٥٣ بعنوان «حكم ذهاب النساء إلى المساجد عند الحنفية» بتاريخ ٢٤ أبريل ٢٠١٦",
  "paras": [
   {"text": "مذهب متقدمي الحنفية هو كراهة خروج المرأة للمسجد، لكن المحققين من علماء المذهب، وهو ما عليه الفتوى، يقولون بجواز خروج المرأة للمسجد اتفاقًا لمذهب الجمهور وتغيرًا للفتوى بتغير العرف الحاكم لفهم النص.", "basis": "lesson"},
   {"text": "وقد ذهب متقدمو الحنفية إلى الحكم بكراهة خروج النساء للمساجد لشيوع الفساد وتغير الزمان، والذي يفهم من نصوص المتقدمين من أئمة الحنفية في هذه المسألة هو الكراهة التنزيهية فقط.", "basis": "lesson"},
   {"text": "وما سطر في كتب الحنفية من منع النساء من الخروج لجماعة المسجد إنما كان في أزمنة اقتضت أعرافها وعاداتها ذلك، وهو لا يعني بحال من الأحوال منعها من دخول المسجد إذا خرجت فعلًا.", "basis": "lesson"},
   {"text": "وقال النبي صلى الله عليه وسلم لا تمنعوا إماء الله مساجد الله.", "basis": "evidence"},
   {"text": "وقالت عائشة رضي الله عنها: لو أدرك رسول الله صلى الله عليه وسلم ما أحدث النساء لمنعهن كما منعت نساء بني إسرائيل.", "basis": "evidence"},
   {"text": "إرشاد عام: المسجد بيت الله وبابه مفتوح ليكي، ولو رحتي التزمي بآداب المسجد والستر، ولو سمعتي حد بيقول إن النساء ممنوعات من المساجد نهائيًا اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("BK900", "صحيح البخاري، حديث ٩٠٠", "صحيح", "صحيح البخاري"),
            ("BK869", "صحيح البخاري، حديث ٨٦٩", "صحيح", "صحيح البخاري")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for key, ref, grade, by in t["items"]:
        txt = BK900_TXT if key == "BK900" else BK869_TXT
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
