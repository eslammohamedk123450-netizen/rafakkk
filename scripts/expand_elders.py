# -*- coding: utf-8 -*-
"""إضافة موضوع لقسم كبار السن: بر الوالدين بعد وفاتهما.
تشغيل: python3 scripts/expand_elders.py /tmp/fd3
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

F15820 = load_fatwa(15820)

SRC_PATH = "data/source/ifta4-sources.json"
HAD_PATH = "data/source/ifta4-hadith.json"
LES_PATH = "data/source/ifta4-lessons.json"
TS_PATH = "lib/content/elders-data.ts"
sources = json.load(open(SRC_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

sources["tafsir"]["dar-15820"] = "\n" + F15820 + "\n"

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
ED_M = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))
bk1952 = next(h for h in ED_B["hadiths"] if h["hadithnumber"] == 1952)
ms6515 = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 6515)
hadith["items"]["صحيح البخاري، حديث ١٩٥٢"] = {"book": "bukhari", "hadithnumber": 1952, "grades": [], "fullText": bk1952["text"]}
hadith["items"]["صحيح مسلم، حديث ٢٥٥٢"] = {"book": "muslim", "hadithnumber": 6515, "grades": [], "fullText": ms6515["text"]}

BK1952_TXT = cut(bk1952["text"], "مَنْ مَاتَ وَعَلَيْهِ صِيَامٌ", "وَلِيُّهُ")
MS6515_TXT = cut(ms6515["text"], "إِنَّ مِنْ أَبَرِّ الْبِرِّ", "أَنْ يُوَلِّيَ")

excerpts = [
  cut(F15820, "الأمر بالبر في آيات القرآن الكريم لا يحصر برهما في حال دون حال", "أن يبرهما بعد وفاتهما"),
  cut(F15820, "إذا أوصى الوالدان أو أحدهما بشيء", "والإحسان إليهم"),
  cut(F15820, "إكرام صديقهما ومواساته إذا كان فقيرًا", "وإن لم يكن فقيرًا"),
  cut(F15820, "من بر الوالدين كذلك أن يتصدق ويهب ثواب الصدقة لهما", "فإن ذلك يصل إليهما"),
  cut(F15820, "من البر بالوالدين بعد موتهما أيضًا", "صام عنه وليه"),
]
paras = [
  {"text": "الأمر بالبر في آيات القرآن لا يحصر بر الوالدين في حال دون حال ولا في زمان دون آخر، فيجب على الولد أن يبر والديه حال حياتهما، وإن فاته ذلك في حياتهما فلا أقل من أن يبرهما بعد وفاتهما.", "basis": "lesson"},
  {"text": "ومن صور البر بعد الوفاة تنفيذ الوصية والوفاء بالعهد، ومن البر أيضًا صلة رحمهما والإحسان إليهم.", "basis": "lesson"},
  {"text": "ومن برهما إكرام صديقهما ومواساته إذا كان فقيرًا، وتعهده بالسؤال وإن لم يكن فقيرًا.", "basis": "lesson"},
  {"text": "ومن بر الوالدين أن يتصدق ويهب ثواب الصدقة لهما لا سيما إذا كانت صدقة جارية فإن ذلك يصل إليهما.", "basis": "lesson"},
  {"text": "ومن البر بالوالدين بعد موتهما قضاء صوم النذر أو الكفارة عنهما.", "basis": "lesson"},
  {"text": "وفي صحيح مسلم أن النبي صلى الله عليه وسلم قال إن من أبر البر صلة الرجل أهل ود أبيه بعد أن يولي.", "basis": "evidence"},
  {"text": "وفي صحيح البخاري أن النبي صلى الله عليه وسلم قال من مات وعليه صيام صام عنه وليه.", "basis": "evidence"},
  {"text": "إرشاد عام: بر والديك ما بينتهاش بوفاتهما: ادع لهما واستغفر لهما ونفذ وصاياهما وصل أهلهما وأصدقاءهما، ولو عندك سؤال عن مسألة تخصك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
]
plain = "\n\n".join(p["text"] for p in paras)
lesson = "  ".join(excerpts)
lessons["topics"]["e-after-death"] = {"blocks": [{"label": None, "source": "dar-15820", "excerpts": excerpts}], "paragraphs": paras}

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "e-after-death",
    title: "بر الوالدين بعد وفاتهما",
    icon: "candle",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: "دار الإفتاء المصرية، فتوى بعنوان «بر الوالدين بعد الموت» بتاريخ ٢٩ ديسمبر ٢٠٢٠" },
    items: [
      ayah(4, 36, "سورة النساء، الآية ٣٦"),
      hadith(%s, "صحيح مسلم، حديث ٢٥٥٢", "صحيح", "صحيح مسلم"),
      hadith(%s, "صحيح البخاري، حديث ١٩٥٢", "صحيح", "صحيح البخاري"),
    ],
  },""" % (js(plain), js(lesson), js(MS6515_TXT), js(BK1952_TXT))

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + "\n" + ts[idx:]
open(SRC_PATH, "w", encoding="utf-8").write(json.dumps(sources, ensure_ascii=False, indent=2) + "\n")
open(HAD_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LES_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
