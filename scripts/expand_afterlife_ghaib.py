# -*- coding: utf-8 -*-
"""إضافة موضوع «صلاة الجنازة على الغائب» لقسم أحكام الجنائز.
تشغيل: python3 scripts/expand_afterlife_ghaib.py FATWA_DIR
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

raw = open("%s/16704.txt" % FD, encoding="utf-8").read()
body = raw.split("### اتصل بنا")[0]
lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
i = next(k for k, l in enumerate(lines) if l.startswith("## "))
FTEXT = "\n".join(lines[i:]).strip()

TAFSIR_PATH = "data/source/afterlife-tafsir.json"
HADITH_PATH = "data/source/afterlife-hadith.json"
LESSONS_PATH = "data/source/afterlife-lessons.json"
TS_PATH = "lib/content/afterlife-data.ts"
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith = json.load(open(HADITH_PATH, encoding="utf-8"))
lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

tafsir["tafsir"]["dar-16704"] = "\n" + FTEXT + "\n"

def E(start, end): return cut(FTEXT, start, end)
EXCERPTS = [
 E("أجمع العلماء على أنَّ صلاة الجنازة فرض كفاية", "سقط الإثم عن الباقين"),
 E("والأصل في صلاة الجنازة أن تكون على ميت حاضر", "ويسقط ذلك فرض الصلاة عليه"),
 E("يُشرَعُ الصلاة على الغائب عن البلدة", "ولا تؤثر غيبته في إسقاط الصلاة عليه"),
 E("قد نصَّ على مشروعيتها جمهور الفقهاء", "وهو المذهب عند الشافعية والحنابلة والظاهرية"),
 E("غير أنَّ غيبته عن البلدة لا تُؤَثِّر في مشروعية الصلاة عليه", "وصحابته الكرام من بعده"),
]

PARAS = [
 {"text": "أجمع العلماء على أن صلاة الجنازة فرض كفاية إذا قام بها البعض سقط الإثم عن الباقين، وإذا لم يقم بها أحد أثم الجميع.", "basis": "lesson"},
 {"text": "والأصل في صلاة الجنازة أن تكون على ميت حاضر، ويجوز لمن لم يتمكن من الصلاة على الميت حاضرًا أن يصلي عليه غائبًا سواء كانت الصلاة جماعة أو فرادى، وسواء أكان قد صلي عليه أم لا، ويسقط ذلك فرض الصلاة عليه.", "basis": "lesson"},
 {"text": "وقد نص على مشروعية الصلاة على الغائب جمهور الفقهاء، في قول عند المالكية واختاره بعضهم، وهو المذهب عند الشافعية والحنابلة والظاهرية، وهو فعل النبي صلى الله عليه وسلم وصحابته الكرام من بعده.", "basis": "lesson"},
 {"text": "وفي صحيح البخاري أن رسول الله صلى الله عليه وسلم نعى النجاشي في اليوم الذي مات فيه وخرج بهم إلى المصلى فصف بهم وكبر عليه أربع تكبيرات، وكان النجاشي قد مات بأرض الحبشة غائبًا عن المدينة.", "basis": "evidence"},
 {"text": "وقال النبي صلى الله عليه وسلم حق المسلم على المسلم خمس رد السلام وعيادة المريض واتباع الجنائز وإجابة الدعوة وتشميت العاطس.", "basis": "evidence"},
 {"text": "إرشاد عام: لو مات حد من أهلك أو معارفك في بلد بعيدة ومقدرتش تحضر الصلاة عليه صلي عليه غايب جماعة أو لوحدك، ولو عندك تفصيل خاص اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
]

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk1333 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 1333)
bk1240 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 1240)
hadith["items"]["صحيح البخاري، حديث ١٣٣٣"] = {"book": "bukhari", "hadithnumber": 1333, "grades": [], "fullText": bk1333["text"]}
hadith["items"]["صحيح البخاري، حديث ١٢٤٠"] = {"book": "bukhari", "hadithnumber": 1240, "grades": [], "fullText": bk1240["text"]}

BK1333_TXT = cut(bk1333["text"], "نَعَى النَّجَاشِيَّ", "أَرْبَعَ تَكْبِيرَاتٍ")
BK1240_TXT = cut(bk1240["text"], "حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ خَمْسٌ", "وَتَشْمِيتُ الْعَاطِسِ")

plain = "\n\n".join(p["text"] for p in PARAS)
lesson = "  ".join(EXCERPTS)
ref = "دار الإفتاء المصرية، فتوى رقم ٦١٣٤ بعنوان «حكم صلاة الجنازة على الغائب» بتاريخ ١٦ نوفمبر ٢٠٢١"

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "salat-ghaib",
    title: "صلاة الجنازة على الغائب",
    icon: "account-voice",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
      hadith(%s, "صحيح البخاري، حديث ١٣٣٣", "صحيح", "صحيح البخاري"),
      hadith(%s, "صحيح البخاري، حديث ١٢٤٠", "صحيح", "صحيح البخاري"),
    ],
  },
""" % (js(plain), js(lesson), js(ref), js(BK1333_TXT), js(BK1240_TXT))

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + ts[idx:]
lessons["topics"]["salat-ghaib"] = {"excerpts": EXCERPTS, "paragraphs": PARAS}

open(TAFSIR_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(HADITH_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
