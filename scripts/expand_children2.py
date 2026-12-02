# -*- coding: utf-8 -*-
"""إضافة موضوع لقسم تربية الأبناء: قوا أنفسكم وأهليكم نارًا.
تشغيل: python3 scripts/expand_children2.py
"""
import json, re

def strip_t(s): return re.sub("[ً-ْٰـ‏‎‏‎]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎‏‎]", ch): continue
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
    while j < len(text) and re.match("[ً-ْٰـ‏‎‏‎]", text[j]): j += 1
    return text[idx[s]: j]

raw = open("/tmp/katheer-66-6.txt", encoding="utf-8").read()
EXCERPT = cut(raw, "قال سفيان الثوري عن منصور عن رجل عن علي رضي الله عنه", "مجانبة المعاصي وترك المنكر والله الموفق")
assert "حدثنا" not in EXCERPT and "أخبرنا" not in EXCERPT

HAD = "data/source/family-life-hadith.json"
hadith = json.load(open(HAD, encoding="utf-8"))
MS1829 = hadith["items"]["صحيح مسلم، حديث ١٨٢٩أ"]["fullText"]
MS_TXT = cut(MS1829, "والرجل راع على أهل بيته", "على بيت بعلها وولده")

LES = "data/source/family-lessons.json"
PLN = "data/source/family-plain-lessons.json"
TS = "lib/content/family-life-data.ts"
lessons = json.load(open(LES, encoding="utf-8"))
plain = json.load(open(PLN, encoding="utf-8"))
ts = open(TS, encoding="utf-8").read()

lessons["lessons"]["children-duty"] = {
  "ayah": "66:6",
  "reference": "سورة التحريم، الآية ٦",
  "book": "تفسير ابن كثير",
  "tafsir_id": 14,
  "url": "https://quran.com/66/6/tafsirs/ar-tafsir-ibn-kathir",
  "fullText": EXCERPT,
  "text": EXCERPT,
}

paras = [
 {"basis":"lesson","text":"ورد في تفسير ابن كثير لهذه الآية عن علي رضي الله عنه أن معناها أدبوهم وعلموهم، وعن ابن عباس أن معناها اعملوا بطاعة الله واتقوا معاصي الله وأمروا أهليكم بالذكر ينجيكم الله من النار. فالمسؤولية تبدأ من النفس ثم تمتد إلى الأهل."},
 {"basis":"lesson","text":"وقال قتادة في معناها تأمرهم بطاعة الله وتنهاهم عن معصية الله وأن تقوم عليهم بأمر الله وتأمرهم به وتساعدهم عليه. ولاحظ كلمة تساعدهم: المطلوب ليس الأمر فقط بل المعاونة والصبر حتى يقوموا به."},
 {"basis":"lesson","text":"وذكر الضحاك ومقاتل أن حق المسلم أن يعلم أهله من قرابته ما فرض الله عليهم وما نهاهم الله عنه. فتعليم الأهل الفرائض والمنهيات جزء من حق الله علينا."},
 {"basis":"lesson","text":"وفي معنى الآية قال النبي صلى الله عليه وسلم مروا الصبي بالصلاة إذا بلغ سبع سنين فإذا بلغ عشر سنين فاضربوه عليها، وقال الفقهاء وهكذا في الصوم ليكون ذلك تمرينًا له على العبادة لكي يبلغ وهو مستمر عليها."},
 {"basis":"guidance","text":"عمليًا: اجعل بيتك مدرسة صغيرة: وقت للتلاوة بعد الفجر أو قبل النوم، وصلاة جماعة ولو مرة في اليوم، وكلمة تشجيع لكل تقدم صغير. والتعليم بالقدوة أسرع من التعليم بالتوجيه وحده."},
 {"basis":"guidance","text":"وابدأ بنفسك قبل أهلك، ولو احتجت خطة تناسب أعمار أولادك أو حالتهم الخاصة فاسأل عالمًا أو دار الإفتاء المصرية."},
]
plain["topics"]["children-duty"] = {"paragraphs": paras}
plainText = "\n\n".join(p["text"] for p in paras)

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "children-duty",
    plainLesson: {
      text: %s,
    },
    title: "قوا أنفسكم وأهليكم",
    icon: "human-male-child",
    lesson: {
      text: %s,
      reference: "تفسير ابن كثير، سورة التحريم، الآية ٦",
    },
    items: [ayah(66, 6, "سورة التحريم، الآية ٦"),
      hadith(
        %s,
        "صحيح مسلم، حديث ١٨٢٩أ",
        "صحيح",
        "صحيح مسلم"
      )
    ],
  },
""" % (js(plainText), js(EXCERPT), js(MS_TXT))

anchor = "export const CHILDREN_TOPICS: FamilyTopic[] = ["
ai = ts.index(anchor)
end = ts.index("];", ai)
ts = ts[:end] + snippet + ts[end:]
open(LES,"w",encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(PLN,"w",encoding="utf-8").write(json.dumps(plain, ensure_ascii=False, indent=2) + "\n")
open(TS,"w",encoding="utf-8").write(ts)
print("ok", len(EXCERPT))
