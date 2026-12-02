# -*- coding: utf-8 -*-
"""إضافة موضوع «نقل الميت قبل الدفن وبعده» لقسم أحكام الجنائز.
تشغيل: python3 scripts/expand_afterlife_naql.py FATWA_DIR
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

raw = open("%s/11416.txt" % FD, encoding="utf-8").read()
body = raw.split("### اتصل بنا")[0]
lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
i = next(k for k, l in enumerate(lines) if l.startswith("## "))
FTEXT = "\n".join(lines[i:]).strip()

TAFSIR_PATH = "data/source/afterlife-tafsir.json"
LESSONS_PATH = "data/source/afterlife-lessons.json"
TS_PATH = "lib/content/afterlife-data.ts"
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

tafsir["tafsir"]["dar-11416"] = "\n" + FTEXT + "\n"

def E(start, end): return cut(FTEXT, start, end)
EXCERPTS = [
 E("إذا كانت هناك حاجةٌ مُلِحَّةٌ لنقل الميت بعد دفنه", "يجوز في هذه الحالة نقله"),
 E("اختلف العلماء في نقل الميت من بلد إلى بلد آخر", "قبل الدفن أو بعده"),
 E("قال الحنفية: يستحب أن يدفن الميت في الجهة التي مات فيها", "عند أمن تغير رائحته"),
 E("وقال المالكية: يجوز نقله بشروط ثلاثة", "فإن فقد شرط من هذه الشروط الثلاثة حرم النقل"),
 E("وقال الشافعية: يحرم نقله إلا لضرورة", "فيجوز نقله إن طالب بها مالكها"),
 E("فإنه يجوز نقل الميت بعد دفنه إلى المقبرة الجديدة", "إذا توافرت الشروط السالفة الذكر"),
]

PARAS = [
 {"text": "اختلف العلماء في نقل الميت من بلد إلى بلد آخر، وفرقوا بين أن يكون النقل قبل الدفن أو بعده.", "basis": "lesson"},
 {"text": "فقال الحنفية يستحب أن يدفن الميت في الجهة التي مات فيها، ولا بأس بنقله من بلدة إلى أخرى قبل الدفن عند أمن تغير رائحته.", "basis": "lesson"},
 {"text": "وقال المالكية يجوز نقله بشروط ثلاثة: ألا ينفجر حال نقله، وألا تنتهك حرمته بأن ينقل على وجه يكون فيه تحقير له، وأن يكون نقله لمصلحة، فإن فقد شرط من هذه الشروط الثلاثة حرم النقل.", "basis": "lesson"},
 {"text": "وأما نقل الميت بعد دفنه فقال الحنفية يحرم إخراجه ونقله إلا إذا كانت الأرض التي دفن فيها مغصوبة أو أخذت بعد دفنه بالشفعة، وقال الشافعية يحرم نقله إلا لضرورة كمن دفن في أرض مغصوبة فيجوز نقله إن طالب بها مالكها.", "basis": "lesson"},
 {"text": "فإذا كانت هناك حاجة ملحة لنقل الميت بعد دفنه ولم يكن جسمه قد انفجر ولا رائحته قد تغيرت وروعي في النقل الحفاظ على حرمته يجوز في هذه الحالة نقله.", "basis": "lesson"},
 {"text": "وقال النبي صلى الله عليه وسلم أسرعوا بالجنازة فإن تك صالحة فخير تقدمونها وإن يك سوى ذلك فشر تضعونه عن رقابكم.", "basis": "evidence"},
 {"text": "إرشاد عام: دفن الميت في مكان موته هو الأصل، ولو في حاجة حقيقية لنقله قبل الدفن أو بعده راعي حرمة الجثمان واستشيري المختصين، وفي تفاصيل حالتك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
]

BK1315_TXT = "أَسْرِعُوا بِالْجِنَازَةِ، فَإِنْ تَكُ صَالِحَةً فَخَيْرٌ تُقَدِّمُونَهَا {إِلَيْهِ}، وَإِنْ يَكُ سِوَى ذَلِكَ فَشَرٌّ تَضَعُونَهُ عَنْ رِقَابِكُم"

plain = "\n\n".join(p["text"] for p in PARAS)
lesson = "  ".join(EXCERPTS)
ref = "دار الإفتاء المصرية، فتوى رقم ٤٥٧ بعنوان «حكم نقل الميت بعد دفنه إلى مقبرة أخرى» بتاريخ ٢ أغسطس ٢٠١١"

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "naql-mayt",
    title: "نقل الميت قبل الدفن وبعده",
    icon: "car-estate",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
      ayah(17, 70, "سورة الإسراء، الآية ٧٠"),
      hadith(%s, "صحيح البخاري، حديث ١٣١٥", "صحيح", "صحيح البخاري"),
    ],
  },
""" % (js(plain), js(lesson), js(ref), js(BK1315_TXT))

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + ts[idx:]
lessons["topics"]["naql-mayt"] = {"excerpts": EXCERPTS, "paragraphs": PARAS}

open(TAFSIR_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
