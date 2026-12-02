# -*- coding: utf-8 -*-
"""إضافة موضوع لقسم حسن العشرة بين الزوجين: ولهن مثل الذي عليهن بالمعروف.
تشغيل: python3 scripts/expand_spouses.py
"""
import json, re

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

raw = open("/tmp/katheer-2-228.txt", encoding="utf-8").read()
EXCERPT = cut(raw, "وقوله : ( ولهن مثل الذي عليهن بالمعروف", "كما أحب أن تتزين لي المرأة")
assert "حدثنا" not in EXCERPT and "أخبرنا" not in EXCERPT

ED_M = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))
ms2951 = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 2951)
MS_TXT = cut(ms2951["text"], "فاتقوا الله في النساء فإنكم أخذتموهن بأمان الله", "ولهن عليكم رزقهن وكسوتهن بالمعروف")

LES = "data/source/family-lessons.json"
HAD = "data/source/family-life-hadith.json"
PLN = "data/source/family-plain-lessons.json"
TS = "lib/content/family-life-data.ts"
lessons = json.load(open(LES, encoding="utf-8"))
hadith = json.load(open(HAD, encoding="utf-8"))
plain = json.load(open(PLN, encoding="utf-8"))
ts = open(TS, encoding="utf-8").read()

lessons["lessons"]["spouses-rights"] = {
  "ayah": "2:228",
  "reference": "سورة البقرة، الآية ٢٢٨",
  "book": "تفسير ابن كثير",
  "tafsir_id": 14,
  "url": "https://quran.com/2/228/tafsirs/ar-tafsir-ibn-kathir",
  "fullText": EXCERPT,
}
hadith["items"]["صحيح مسلم، حديث ١٢١٨"] = {"book": "muslim", "hadithnumber": 2951, "grades": [], "fullText": ms2951["text"]}

paras = [
 {"basis":"lesson","text":"يقول ابن كثير في هذه الآية: ولهن على الرجال من الحق مثل ما للرجال عليهن، فليؤد كل واحد منهما إلى الآخر ما يجب عليه بالمعروف. أي أن الحقوق في البيت متقابلة: ليست كلها على طرف واحد، بل لكل من الزوجين حق وعليه واجب."},
 {"basis":"lesson","text":"وفي خطبة حجة الوداع قال النبي صلى الله عليه وسلم فاتقوا الله في النساء فإنكم أخذتموهن بأمان الله واستحللتم فروجهن بكلمة الله، وذكر من حقهن أن لهن عليكم رزقهن وكسوتهن بالمعروف."},
 {"basis":"lesson","text":"وسئل النبي صلى الله عليه وسلم ما حق زوجة أحدنا فقال أن تطعمها إذا طعمت وتكسوها إذا اكتسيت ولا تضرب الوجه ولا تقبح ولا تهجر إلا في البيت."},
 {"basis":"lesson","text":"وبلغ من رحابة المعروف أن قال ابن عباس إني لأحب أن أتزين للمرأة كما أحب أن تتزين لي المرأة. فالمعروف يشمل الهيئة والمظهر لا الكلام فقط."},
 {"basis":"guidance","text":"عمليًا: اجعلا لحقوقكما اليومية قائمة قصيرة واضحة: طعام وكسوة وسكنى على قدر الاستطاعة، وكلمة طيبة وسؤال باهتمام. والمعروف يُعرف بالعرف، فما تعده بيوت الناس الطيبين من الإحسان فهو داخل فيه."},
 {"basis":"guidance","text":"وإذا اختلفتما في تحديد المعروف في حالتكما، أو كان في البيت تقصير مستمر لا يُحل بينكما، فاسألا عالمًا أو دار الإفتاء المصرية."},
]
plain["topics"]["spouses-rights"] = {"paragraphs": paras}
plainText = "\n\n".join(p["text"] for p in paras)

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "spouses-rights",
    plainLesson: {
      text: %s,
    },
    title: "ولهن مثل الذي عليهن بالمعروف",
    icon: "scale-balance",
    lesson: {
      text: %s,
      reference: "تفسير ابن كثير، سورة البقرة، الآية ٢٢٨",
    },
    items: [ayah(2, 228, "سورة البقرة، الآية ٢٢٨"),
      hadith(
        %s,
        "صحيح مسلم، حديث ١٢١٨",
        "صحيح",
        "صحيح مسلم"
      )
    ],
  },
""" % (js(plainText), js(EXCERPT), js(MS_TXT))

anchor = "export const SPOUSES_TOPICS: FamilyTopic[] = ["
ai = ts.index(anchor)
end = ts.index("];", ai)
ts = ts[:end] + snippet + ts[end:]
open(LES,"w",encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(HAD,"w",encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(PLN,"w",encoding="utf-8").write(json.dumps(plain, ensure_ascii=False, indent=2) + "\n")
open(TS,"w",encoding="utf-8").write(ts)
print("ok", len(EXCERPT), len(MS_TXT))
