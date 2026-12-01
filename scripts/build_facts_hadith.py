#!/usr/bin/env python3
"""يبني data/source/facts-hadith.json: الإجابة مقتطف حرفي من نص الحديث الكامل (مشروع hadith-api، ara-bukhari وara-muslim).
تشغيل: python3 scripts/build_facts_hadith.py DIR  حيث DIR فيه ara-bukhari.json وara-muslim.json."""
import json, re, sys

DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
BOOKS = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم"}
DIG = "٠١٢٣٤٥٦٧٨٩"

def ar(n): return "".join(DIG[int(c)] for c in str(n))

def norm_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if "\u064B" <= ch <= "\u0652" or ch in "\u0670\u0640":
            continue
        ch = {"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه"}.get(ch, ch)
        if not ("\u0621" <= ch <= "\u064A"):
            ch = " "
        if ch == " " and out and out[-1] == " ":
            continue
        out.append(ch); idx.append(i)
    return "".join(out), idx

def span(text, a, b):
    n, idx = norm_map(text)
    na = norm_map(a)[0].strip(); nb = norm_map(b)[0].strip()
    # نبحث بعد بداية المتن (أول علامة اقتباس) لنتجنب السند
    q = text.find('"')
    floor = 0
    if q >= 0:
        floor = len(norm_map(text[:q])[0])
    i = n.find(na, floor)
    assert i >= 0, ("start", a)
    j = n.find(nb, i)
    assert j >= 0, ("end", b)
    j += len(nb)
    end = idx[j - 1] + 1
    while end < len(text) and ("\u064B" <= text[end] <= "\u0652" or text[end] in "\u0670\u0640"):
        end += 1
    return text[idx[i]: end]

# (id, category, book, number, question, start, end)
SPECS = [
 ("pillars-islam", "arkan", "bukhari", 8, "ما أركان الإسلام الخمسة في حديث ابن عمر رضي الله عنهما؟", "شهادة أن لا إله", "وصوم رمضان"),
 ("iman-pillars", "arkan", "muslim", 93, "ما الإيمان في حديث جبريل عليه السلام؟", "أن تؤمن بالله", "خيره وشره"),
 ("ihsan", "arkan", "muslim", 93, "ما الإحسان في حديث جبريل عليه السلام؟", "أن تعبد الله كأنك تراه", "فإنه يراك"),
 ("deen-naseeha", "arkan", "muslim", 196, "لمن النصيحة في حديث تميم الداري رضي الله عنه؟", "لله ولكتابه", "وعامتهم"),
 ("love-prophet", "arkan", "bukhari", 14, "كيف يكون النبي صلى الله عليه وسلم عند المؤمن في حديث أنس؟", "أحب إليه من والده", "وولده"),
 ("jamaa-27", "salah", "bukhari", 645, "بكم درجة تفضل صلاة الجماعة صلاة الفذ؟", "بسبع وعشرين", "درجة"),
 ("five-prayers-river", "salah", "bukhari", 528, "بماذا شبه النبي صلى الله عليه وسلم الصلوات الخمس في حديث أبي هريرة؟", "نهرا ببا", "خمسا"),
 ("seven-bones", "salah", "bukhari", 812, "على كم عضو أمر النبي صلى الله عليه وسلم أن يسجد المصلي؟", "على سبعة أعظم", "القدمين"),
 ("tahoor-iman", "salah", "muslim", 534, "ما الطهور في حديث أبي مالك الأشعري؟", "الطهور شطر الإيمان", "الطهور شطر الإيمان"),
 ("wudu-sins", "salah", "muslim", 578, "ماذا قال النبي صلى الله عليه وسلم فيمن توضأ فأحسن الوضوء؟", "خرجت خطاياه", "أظفاره"),
 ("wudu-two-rakaat", "salah", "bukhari", 159, "ما جزاء من توضأ نحو وضوء النبي صلى الله عليه وسلم ثم صلى ركعتين لا يحدث فيهما نفسه؟", "غفر له ما تقدم", "ذنبه"),
 ("jumuah-best", "salah", "muslim", 1976, "ما خير يوم طلعت عليه الشمس؟", "يوم الجمعة", "يوم الجمعة"),
 ("sawm-shield", "sawm", "bukhari", 1894, "ماذا يقول الصائم إن قاتله أحد أو شاتمه؟", "إني صائم", "إني صائم"),
 ("three-wasaya", "sawm", "muslim", 1672, "بماذا أوصى النبي صلى الله عليه وسلم أبا هريرة رضي الله عنه؟", "بصيام ثلاثة أيام", "أرقد"),
 ("ramadan-doors", "sawm", "bukhari", 3277, "ماذا يحدث إذا دخل رمضان؟", "فتحت أبواب الجنة", "الشياطين"),
 ("qadr-last-ten", "sawm", "bukhari", 2020, "أين يُتحرى ليلة القدر في حديث عائشة رضي الله عنها؟", "في العشر الأواخر", "من رمضان"),
 ("moon-complete", "sawm", "bukhari", 1909, "ماذا يفعل المسلمون إذا غُمّ عليهم الهلال في شعبان؟", "فأكملوا عدة شعبان", "ثلاثين"),
 ("suhoor-barakah", "sawm", "bukhari", 1923, "ما في السحور في حديث أنس رضي الله عنه؟", "فإن في السحور", "بركة"),
 ("fitrah-sa", "zakat", "bukhari", 1503, "ما مقدار زكاة الفطر في حديث ابن عمر رضي الله عنهما؟", "صاعا من تمر", "من شعير"),
 ("nisab-silver", "zakat", "bukhari", 1405, "ما الذي لا صدقة فيما دونه من الفضة في حديث أبي سعيد الخدري؟", "خمس أواق", "خمس أواق"),
 ("best-sadaqa", "zakat", "bukhari", 1427, "ما خير الصدقة في حديث أبي هريرة رضي الله عنه؟", "عن ظهر غنى", "عن ظهر غنى"),
 ("kind-word-sadaqa", "zakat", "bukhari", 2989, "بماذا وصف النبي صلى الله عليه وسلم الكلمة الطيبة؟", "والكلمة الطيبة صدقة", "والكلمة الطيبة صدقة"),
 ("sadaqa-no-decrease", "zakat", "muslim", 6592, "ماذا قال النبي صلى الله عليه وسلم عن نقص المال بالصدقة؟", "ما نقصت صدقة من مال", "من مال"),
 ("hajj-mabroor", "zakat", "bukhari", 1773, "ما جزاء الحج المبرور؟", "ليس له جزاء", "الجنة"),
 ("umrah-expiation", "zakat", "bukhari", 1773, "ماذا قال النبي صلى الله عليه وسلم عن العمرة إلى العمرة؟", "العمرة إلى العمرة", "بينهما"),
 ("fitra-five", "akhlaq", "bukhari", 5889, "ما خصال الفطرة الخمس في حديث أبي هريرة؟", "الختان", "الشارب"),
 ("seven-shade", "akhlaq", "bukhari", 660, "من أول السبعة الذين يظلهم الله في ظله يوم لا ظل إلا ظله في حديث أبي هريرة؟", "الإمام العادل", "الإمام العادل"),
 ("orphan-sponsor", "akhlaq", "bukhari", 5304, "ما بشارة النبي صلى الله عليه وسلم لكافل اليتيم؟", "أنا وكافل اليتيم", "هكذا"),
 ("beloved-deed", "akhlaq", "bukhari", 5861, "ما أحب الأعمال إلى الله في حديث عائشة رضي الله عنها؟", "ما دام", "وإن قل"),
 ("neighbor-guest", "akhlaq", "bukhari", 6018, "ماذا يفعل من كان يؤمن بالله واليوم الآخر مع جاره وضيفه؟", "فلا يؤذ جاره", "ضيفه"),
 ("strong-anger", "akhlaq", "bukhari", 6114, "من الشديد في حديث أبي هريرة عن الصرعة؟", "الذي يملك نفسه", "الغضب"),
 ("muslim-definition", "akhlaq", "bukhari", 10, "من المسلم في حديث عبد الله بن عمرو رضي الله عنهما؟", "من سلم المسلمون", "ويده"),
 ("love-brother", "akhlaq", "bukhari", 13, "ما شرط الإيمان في حديث أنس عن الحب للأخ؟", "حتى يحب لأخيه", "لنفسه"),
 ("haya-iman", "akhlaq", "bukhari", 24, "ما علاقة الحياء بالإيمان في حديث ابن عمر؟", "الحياء من الإيمان", "الحياء من الإيمان"),
 ("quran-best", "akhlaq", "bukhari", 5027, "من خيركم في حديث عثمان رضي الله عنه؟", "من تعلم القرآن", "وعلمه"),
 ("knowledge-path", "akhlaq", "muslim", 6853, "ما جزاء من سلك طريقا يلتمس فيه علما؟", "سهل الله له", "إلى الجنة"),
 ("relieve-hardship", "akhlaq", "muslim", 6853, "ما جزاء من يسر على معسر؟", "يسر الله عليه", "والآخرة"),
]

std = {b: {h["hadithnumber"]: int(float(h.get("arabicnumber") or h["hadithnumber"])) for h in json.load(open(f"{DIR}/ara-{b}.json"))["hadiths"]} for b in BOOKS}
data = {b: {h["hadithnumber"]: h["text"] for h in json.load(open(f"{DIR}/ara-{b}.json"))["hadiths"]} for b in BOOKS}
facts, seen = [], set()
for fid, cat, book, num, q, a, b in SPECS:
    assert fid not in seen; seen.add(fid)
    text = data[book][num]
    ans = span(text, a, b)
    facts.append({"id": fid, "category": cat, "question": q, "answer": ans, "book": book, "number": num,
                  "standardNumber": std[book][num] if book == "muslim" else num,
                  "reference": f"{BOOKS[book]}، حديث {ar(std[book][num] if book == 'muslim' else num)}", "fullText": text})
out = {"note": "إجابات معلومات سريعة: كل إجابة مقتطف حرفي من نص الحديث الكامل المحفوظ هنا. لا يُعرض fullText داخل التطبيق. المصدر fawazahmed0/hadith-api (Unlicense)، رقم مسلم المعروض هو الرقم المعياري (الجزء الصحيح من arabicnumber)، وحقل number الرقم الداخلي للمشروع.", "facts": facts}
json.dump(out, open("data/source/facts-hadith.json", "w"), ensure_ascii=False, indent=1)
for f in facts: print(f["id"], "|", f["answer"])

slim = [{k: f[k] for k in ("id", "category", "question", "answer", "reference")} for f in facts]
ts = "// ملف مولّد بـ scripts/build_facts_hadith.py من data/source/facts-hadith.json. لا تعدله يدويًا.\n"
ts += "export const HADITH_FACTS = " + json.dumps(slim, ensure_ascii=False, indent=2) + " as const;\n"
open("lib/content/facts-hadith.generated.ts", "w").write(ts)
