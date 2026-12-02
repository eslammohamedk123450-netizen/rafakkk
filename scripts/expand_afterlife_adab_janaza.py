# -*- coding: utf-8 -*-
"""إضافة موضوع «آداب اتباع الجنازة والصمت فيها» لقسم أحكام الجنائز.
تشغيل: python3 scripts/expand_afterlife_adab_janaza.py FATWA_DIR
"""
import json, re, sys

FD = sys.argv[1]
AR = "٠١٢٣٤٥٦٧٨٩"
def strip_t(s):
    return re.sub("[ً-ْٰـ‏‎]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎]", ch):
            continue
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

raw = open("%s/17522.txt" % FD, encoding="utf-8").read()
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

tafsir["tafsir"]["dar-17522"] = "\n" + FTEXT + "\n"

def E(start, end): return cut(FTEXT, start, end)

EXCERPTS = [
 E("كان من هدي النبي صلى الله عليه وآله وسلم والصحابة الكرام رضي الله عنهم الصَّمت", "فالمقام مقام \"عظة واعتبار\"."),
 E("من هَدْي النبي صلى الله عليه وآله وسلم والصحابة الكرام رضي الله عنهم أثناء السير مع الجنازة: الصمت", "وهو الاعتبار والاتّعاظ به"),
 E("وقد نصَّ الأئمة الأربعة على أنَّ هناك آدابًا ينبغي مراعاتها أثناء السير مع الجنازة", "أو قراءة القُرآن"),
 E("ومقتضى ذلك أنَّ مظاهر الفرح من الزغاريد ونحوها آكد في المنع", "لما فيها من منافاة للحال والمناسبة"),
]

PARAS = [
 {"text": "كان من هدي النبي صلى الله عليه وسلم والصحابة الكرام الصمت والتفكر والاعتبار والذكر والدعاء وقراءة القرآن في النفس أثناء السير مع الجنازة، وعليه عمل الأئمة الأربعة.", "basis": "lesson"},
 {"text": "وأما الظهور بمظاهر الفرح والابتهاج من رفع الصوت بالصياح والتهليل والضحك وانشغال المشيعين بالكلام الدنيوي ونحو ذلك فهو من المحظورات التي ينبغي للمسلم الابتعاد عنها، فالمقام مقام عظة واعتبار.", "basis": "lesson"},
 {"text": "والمقصود من الأمر باتباع الجنائز هو الاعتبار والاتعاظ بحال الميت ومآله، وقد نص الأئمة الأربعة على أن من الآداب الصمت والتفكر والاعتبار وكراهة الصياح والتهليل ورفع الصوت ولو بالذكر أو قراءة القرآن.", "basis": "lesson"},
 {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم قال من اتبع جنازة مسلم إيمانًا واحتسابًا وكان معها حتى يصلى عليها ويفرغ من دفنها فإنه يرجع من الأجر بقيراطين كل قيراط مثل أحد.", "basis": "evidence"},
 {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم قال حق المسلم على المسلم خمس رد السلام وعيادة المريض واتباع الجنائز وإجابة الدعوة وتشميت العاطس.", "basis": "evidence"},
 {"text": "إرشاد عام: وانت ماشي في جنازة خليك ساكت ومستحضر الدعاء والذكر، وما تنشغلش بكلام الدنيا ولا ضحك، وافتكر إن المقام عظة واعتبار، ولو في تفصيل خاص اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
]

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
bk47 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 47)
hadith["items"]["صحيح البخاري، حديث ٤٧"] = {"book": "bukhari", "hadithnumber": 47, "grades": [], "fullText": bk47["text"]}
assert "صحيح البخاري، حديث ١٢٤٠" in hadith["items"]
bk1240 = hadith["items"]["صحيح البخاري، حديث ١٢٤٠"]["fullText"]

BK47_TXT = cut(bk47["text"], "مَنِ اتَّبَعَ جَنَازَةَ مُسْلِمٍ إِيمَانًا وَاحْتِسَابًا", "فَإِنَّهُ يَرْجِعُ بِقِيرَاطٍ")
BK1240_TXT = cut(bk1240, "حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ خَمْسٌ", "وَتَشْمِيتُ الْعَاطِسِ")

plain = "\n\n".join(p["text"] for p in PARAS)
lesson = "  ".join(EXCERPTS)
ref = "دار الإفتاء المصرية، فتوى رقم ٦٩٠٨ بعنوان «آداب اتباع الجنائز وحكم الظهور فيها بمظاهر السعادة» بتاريخ ٢٤ أغسطس ٢٠٢٢"

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "adab-janaza",
    title: "آداب اتباع الجنازة والصمت فيها",
    icon: "walk",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
      hadith(%s, "صحيح البخاري، حديث ٤٧", "صحيح", "صحيح البخاري"),
      hadith(%s, "صحيح البخاري، حديث ١٢٤٠", "صحيح", "صحيح البخاري"),
    ],
  },
""" % (js(plain), js(lesson), js(ref), js(BK47_TXT), js(BK1240_TXT))

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + ts[idx:]

lessons["topics"]["adab-janaza"] = {"excerpts": EXCERPTS, "paragraphs": PARAS}

open(TAFSIR_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(HADITH_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
