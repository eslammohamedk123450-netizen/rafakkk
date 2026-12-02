# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم الحج: شروط الحج والاستطاعة، وزيارة البقيع بعد المناسك.
تشغيل: python3 scripts/expand_hajj_istitaa_ziyara.py FATWA_DIR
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

F19630 = load_fatwa(19630)
F17257 = load_fatwa(17257)

TAF_PATH = "data/source/hajj-tafsir.json"
HAD_PATH = "data/source/hajj-hadith.json"
LES_PATH = "data/source/hajj-lessons.json"
TS_PATH = "lib/content/hajj-data.ts"
tafsir = json.load(open(TAF_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

tafsir["tafsir"]["dar-19630"] = "\n" + F19630 + "\n"
tafsir["tafsir"]["dar-17257"] = "\n" + F17257 + "\n"

ED_M = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))
ms3257 = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 3257)
ms2260 = next(h for h in ED_M["hadiths"] if h["hadithnumber"] == 2260)
hadith["items"]["صحيح مسلم، حديث ١٣٣٧"] = {"book": "muslim", "hadithnumber": 3257, "grades": [], "fullText": ms3257["text"]}
hadith["items"]["صحيح مسلم، حديث ٩٧٧"] = {"book": "muslim", "hadithnumber": 2260, "grades": [], "fullText": ms2260["text"]}

MS3257_TXT = cut(ms3257["text"], "أَيُّهَا النَّاسُ قَدْ فَرَضَ اللَّهُ عَلَيْكُمُ الْحَجَّ", "فَحُجُّوا")
MS2260_TXT = cut(ms2260["text"], "نَهَيْتُكُمْ عَنْ زِيَارَةِ الْقُبُورِ", "فَزُورُوهَا")

TOPICS = [
 {
  "id": "istitaa",
  "title": "شروط الحج ومعنى الاستطاعة",
  "icon": "clipboard-check-outline",
  "source": "dar-19630",
  "excerpts": [
    cut(F19630, "فإنَّ الاستطاعة المشروطة لوجوب الحج تتحقق بقوَّةِ البدنِ", "إيابًا دون تقتيرٍ أو إسرافٍ"),
    cut(F19630, "وأن تكون هذه النفقة زائدة عن احتياجاته الأصلية واحتياجات مَن يعول مدة غيابه", "وقضاء ديونه."),
    cut(F19630, "اتفق فقهاء المذاهب الأربعة على أنَّ الاستطاعة شرطٌ لوجوب الحج", "فلا حَجَّ لغير المستطيع"),
    cut(F19630, "فذهب الحنفيَّة إلى أنَّها القدرة على الزاد والراحلة على أن يكونا زائدين عن حاجياته الأصلية", "مع أمن الطريق."),
    cut(F19630, "وذهب المالكيَّة إلى أنَّ الاستطاعة هي إمكان الوصول إلى مكة ومواضع النسك ولو ماشيًا بلا مشقة فادحة", "على زاد ولا مركوب."),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٧٨٢٦ بعنوان «معنى الاستطاعة في الحج والعمرة» بتاريخ ٢٥ يوليو ٢٠٢٣",
  "paras": [
   {"text": "اتفق فقهاء المذاهب الأربعة على أن الاستطاعة شرط لوجوب الحج، فلا حج لغير المستطيع.", "basis": "lesson"},
   {"text": "وتتحقق الاستطاعة بقوة البدن وتحمل مشقة السفر وأداء المناسك وبأمن الطريق وبأن يملك نفقة زاده من طعام وشراب ومبيت ونفقة المواصلات ذهابًا وإيابًا دون تقتير أو إسراف.", "basis": "lesson"},
   {"text": "ويشترط أن تكون هذه النفقة زائدة عن احتياجاته الأصلية واحتياجات من يعول مدة غيابه من مسكن وثياب وأثاث ونفقة عياله وكسوتهم وقضاء ديونه.", "basis": "lesson"},
   {"text": "وذهب الحنفية إلى أنها القدرة على الزاد والراحلة على أن يكونا زائدين عن حاجياته الأصلية وحاجة من تلزمه نفقته مدة غيابه مع أمن الطريق، وذهب المالكية إلى أنها إمكان الوصول إلى مكة ومواضع النسك ولو ماشيًا بلا مشقة فادحة مع الأمن على النفس والمال.", "basis": "lesson"},
   {"text": "وقال الله تعالى ولله على الناس حج البيت من استطاع إليه سبيلا.", "basis": "evidence"},
   {"text": "وفي صحيح مسلم أن النبي صلى الله عليه وسلم خطب الناس فقال أيها الناس قد فرض الله عليكم الحج فحجوا.", "basis": "evidence"},
   {"text": "إرشاد عام: قبل ما تحجز حج أو عمرة اتأكد إنك قادر بدنيًا وإن تكلفة السفر والإقامة متوفرة زيادة عن مصاريفك ومصاريف عيلتك مدة غيابك وسداد ديونك، ولو في التزامات خاصة اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("AYAH",), ("MS3257", "صحيح مسلم، حديث ١٣٣٧", "صحيح", "صحيح مسلم")],
  "ayah": (3, 97, "سورة آل عمران، الآية ٩٧"),
 },
 {
  "id": "ziyarat-madina",
  "title": "زيارة أهل البقيع بعد مناسك الحج",
  "icon": "grave-stone",
  "source": "dar-17257",
  "excerpts": [
    cut(F17257, "جمهور الفقهاء على استحباب زيارة مقابر أهل البقيع من آل البيت الكرام", "من شرف مجاورة أيام الحج المباركة."),
    cut(F17257, "وقد صحَّ عنه صلى الله عليه وآله وسلم أنه صلى العيدين بالبقيع", "وهي مقابر المدينة"),
    cut(F17257, "وعلى ذلك: فإنَّه يُستَحَبّ زيارة المقابر بعد أداء مناسك الحج", "من شرف مجاورة أيام الحج المباركة."),
  ],
  "reference": "دار الإفتاء المصرية، فتوى رقم ٦٦٢٩ بعنوان «حكم زيارة أهل البقيع بعد أداء مناسك الحج» بتاريخ ٣ يونيو ٢٠١٩",
  "paras": [
   {"text": "جمهور الفقهاء على استحباب زيارة مقابر أهل البقيع من آل البيت الكرام وصحابة النبي صلى الله عليه وسلم رضي الله عنهم، وذلك عقيب مناسك الحج لما في موافقة ذلك من شرف مجاورة أيام الحج المباركة.", "basis": "lesson"},
   {"text": "وقد صح عن النبي صلى الله عليه وسلم أنه صلى العيدين بالبقيع وهي مقابر المدينة.", "basis": "lesson"},
   {"text": "فيستحب زيارة المقابر بعد أداء مناسك الحج لما فيها من مزيد فضل على غيرها ولما في موافقة ذلك من شرف مجاورة أيام الحج المباركة.", "basis": "lesson"},
   {"text": "وفي صحيح مسلم أن النبي صلى الله عليه وسلم قال نهيتكم عن زيارة القبور فزوروها.", "basis": "evidence"},
   {"text": "إرشاد عام: لو وصلت المدينة في رحلة الحج أو العمرة زر البقيع وادعُ لأهله، وخلي الزيارة دعاء وسلام من غير تمسح ولا طواف بالقبور، ولو في تفصيل اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
  ],
  "items": [("MS2260", "صحيح مسلم، حديث ٩٧٧", "صحيح", "صحيح مسلم")],
 },
]

def js(s): return json.dumps(s, ensure_ascii=False)
snippets = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paras"])
    lesson = "  ".join(t["excerpts"])
    items = []
    for it in t["items"]:
        if it[0] == "AYAH":
            s_, n_, aref = t["ayah"]
            items.append("      ayah(%d, %d, %s)," % (s_, n_, js(aref)))
            continue
        key, ref, grade, by = it
        txt = {"MS3257": MS3257_TXT, "MS2260": MS2260_TXT}[key]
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
    lessons["topics"][t["id"]] = {"excerpts": t["excerpts"], "paragraphs": t["paras"]}

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + "\n".join(snippets) + "\n" + ts[idx:]
open(TAF_PATH, "w", encoding="utf-8").write(json.dumps(tafsir, ensure_ascii=False, indent=2) + "\n")
open(HAD_PATH, "w", encoding="utf-8").write(json.dumps(hadith, ensure_ascii=False, indent=2) + "\n")
open(LES_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
