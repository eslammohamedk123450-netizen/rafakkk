# -*- coding: utf-8 -*-
"""إضافة موضوع «قراءة القرآن على الموتى» لقسم أحكام الجنائز.
تشغيل: python3 scripts/expand_afterlife_quran_mawta.py FATWA_DIR
"""
import json, re, sys

FD = sys.argv[1]
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))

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

raw = open("%s/12527.txt" % FD, encoding="utf-8").read()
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

tafsir["tafsir"]["dar-12527"] = "\n" + FTEXT + "\n"

def E(start, end): return cut(FTEXT, start, end)

EXCERPTS = [
 E("قراءة القرآن على الموتى وتلقين الميت سنةٌ متبعةٌ", "مِن غير نكير"),
 E("فقراءة القرآن الكريم عند القبر على الموتى", "مشروعية قراءة القرآن الكريم"),
 E("لم يختلف في أن القارئ إذا دعا الله تعالى أن يهب للميت", "وإذا دُعِيَ أجاب"),
 E("فقراءة القرآن على الموتى مِن الأمور المشروعة", "فهو إليها أقرب"),
]

PARAS = [
 {"text": "قراءة القرآن على الموتى وتلقين الميت سنة متبعة وردت بها السنة المشرفة، ونص على استحبابها أصحاب المذاهب المتبوعة، وجرى عليها عمل المسلمين عبر القرون سلفًا وخلفًا من غير نكير.", "basis": "lesson"},
 {"text": "وقراءة القرآن عند القبر على الموتى قبل الدفن وفي أثنائه وبعده مشروعة ابتداء بعموم النصوص الدالة على مشروعية قراءة القرآن الكريم.", "basis": "lesson"},
 {"text": "ولم يختلف العلماء في أن القارئ إذا دعا الله أن يهب للميت مثل ثواب قراءته فإن ذلك يصل إليه بإذن الله، لأن الكريم إذا سئل أعطى وإذا دعي أجاب.", "basis": "lesson"},
 {"text": "فقراءة القرآن على الموتى من الأمور المشروعة التي وردت بها الأدلة الصحيحة من الكتاب والسنة وأطبق على فعلها السلف الصالح وجرى عليها عمل المسلمين عبر القرون، سواء حال الاحتضار أو بعده أو عند صلاة الجنازة أو بعدها أو حال الدفن أو بعده.", "basis": "lesson"},
 {"text": "وجاء في صحيح مسلم أن النبي صلى الله عليه وسلم قال: إذا مات الإنسان انقطع عنه عمله إلا من ثلاثة: صدقة جارية أو علم ينتفع به أو ولد صالح يدعو له.", "basis": "evidence"},
 {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم مر بقبرين يعذبان فقال: إنهما ليعذبان وما يعذبان في كبير، واستدل العلماء بهذا الحديث على استحباب قراءة القرآن عند القبر.", "basis": "evidence"},
 {"text": "إرشاد عام: لما تزور قبر حد من أهلك اقرأ اللي يتيسر من القرآن وادعي له واهدي ثواب قراءتك له وخلي نيتك صادقة، ولو في تفصيل خاص عندك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
]

# أرشفة نصي الحديثين
ED_M = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))
ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
ms = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 4223)
bk = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 1361)
hadith["items"]["صحيح مسلم، حديث ١٦٣١"] = {"book": "muslim", "hadithnumber": 4223, "grades": [], "fullText": ms["text"]}
hadith["items"]["صحيح البخاري، حديث ١٣٦١"] = {"book": "bukhari", "hadithnumber": 1361, "grades": [], "fullText": bk["text"]}

MS_TXT = cut(ms["text"], "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ", "يَدْعُو لَهُ")
BK_TXT = cut(bk["text"], "إِنَّهُمَا لَيُعَذَّبَانِ", "يَمْشِي بِالنَّمِيمَةِ")

plain = "\n\n".join(p["text"] for p in PARAS)
lesson = "  ".join(EXCERPTS)
ref = "دار الإفتاء المصرية، فتوى رقم ٢٣٣٣ بعنوان «حكم قراءة القرآن على الموتى» بتاريخ ٩ مايو ٢٠١٣"

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "quran-ala-mawta",
    title: "قراءة القرآن على الموتى وإهداء ثوابها",
    icon: "book-open-variant",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
      hadith(%s, "صحيح البخاري، حديث ١٣٦١", "صحيح", "صحيح البخاري"),
      hadith(%s, "صحيح مسلم، حديث ١٦٣١", "صحيح", "صحيح مسلم"),
    ],
  },
""" % (js(plain), js(lesson), js(ref), js(BK_TXT), js(MS_TXT))

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + ts[idx:]

lessons["topics"]["quran-ala-mawta"] = {"excerpts": EXCERPTS, "paragraphs": PARAS}

open(TAFSIR_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(HADITH_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
