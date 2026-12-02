#!/usr/bin/env python3
"""يبني وصايا النبي صلى الله عليه وسلم: data/source/wasaya-nabi-hadith.json وlib/content/wasaya-nabi-data.ts.
المدخل: DIR/books/<كتاب>.json (fawazahmed0 ara-*). تشغيل: python3 scripts/build_wasaya_nabi.py /tmp"""
import json, re, sys
DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
DIG = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return "".join(DIG[int(c)] for c in str(n))
def jd(x): return json.dumps(x, ensure_ascii=False)
BOOKNAME = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم", "abudawud": "سنن أبي داود", "tirmidhi": "سنن الترمذي", "ibnmajah": "سنن ابن ماجه", "nasai": "سنن النسائي"}
def norm_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if "\u064B" <= ch <= "\u0652" or ch in "\u0670\u0640": continue
        ch = {"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه"}.get(ch, ch)
        if not ("\u0621" <= ch <= "\u064A"): ch = " "
        if ch == " " and out and out[-1] == " ": continue
        out.append(ch); idx.append(i)
    return "".join(out), idx
def span(text, a, b):
    n, idx = norm_map(text)
    na = norm_map(a)[0].strip(); nb = norm_map(b)[0].strip()
    q = text.find('"'); floor = len(norm_map(text[:q])[0]) if q >= 0 else 0
    i = n.find(na, floor); assert i >= 0, ("start", a)
    j = n.find(nb, i); assert j >= 0, ("end", b)
    j += len(nb); end = idx[j - 1] + 1
    while end < len(text) and ("\u064B" <= text[end] <= "\u0652" or text[end] in "\u0670\u0640"): end += 1
    return text[idx[i]: end]
BOOKS = {b: json.load(open(f"{DIR}/books/{b}.json"))["hadiths"] for b in BOOKNAME}
def find(book, n, phrase):
    for h in BOOKS[book]:
        a = h.get("arabicnumber", h["hadithnumber"]); i = int(float(a)) if book == "muslim" else a
        if i == n and norm_map(phrase)[0].strip() in norm_map(h["text"])[0]: return h
    raise SystemExit(f"hadith not found {book} {n}")
TAIL = " وفي أي حالة خاصة اسأل عالمًا أو دار الإفتاء المصرية."
SECTIONS = [("nabi-muadh", "وصايا النبي لمعاذ بن جبل", "وصايا خصّ بها النبي صلى الله عليه وسلم معاذ بن جبل رضي الله عنه."),
            ("nabi-abudharr", "وصايا النبي لأبي ذر", "وصايا أوصى بها النبي صلى الله عليه وسلم أبا ذر رضي الله عنه."),
            ("nabi-ibnabbas", "وصايا النبي لابن عباس", "وصايا علّمها النبي صلى الله عليه وسلم لابن عباس رضي الله عنهما."),
            ("nabi-abuhurayra", "وصايا النبي لأبي هريرة", "وصايا وجهها النبي صلى الله عليه وسلم إلى أبي هريرة رضي الله عنه.")]
# (قسم، id، عنوان، أيقونة، كتاب، رقم، [(بداية، نهاية)], درجة، إرشاد)
T = [
 ("nabi-muadh", "muadh-dubur", "أوصيك يا معاذ: لا تدع دعاء دبر الصلاة", "hands-pray", "abudawud", 1522, [("يا معاذ والله إني لأحبك", "وحسن عبادتك")], "صحيح",
  "ردد هذا الدعاء بعد كل صلاة، واسأل الله أن يعينك على ذكره وشكره وحسن عبادته."),
 ("nabi-muadh", "muadh-janna", "معاذ: عمل يدخل الجنة", "door-open", "tirmidhi", 2616, [("لقد سألتني عن عظيم", "وتحج البيت"), ("ألا أدلك على أبواب الخير", "جوف الليل")], "صحيح",
  "ابدأ بالأركان وحافظ عليها، ثم أضف إليها الصدقة وصيام النافلة وصلاة الليل بقدر استطاعتك."),
 ("nabi-muadh", "muadh-lisan", "معاذ: كف عليك هذا", "message-alert-outline", "tirmidhi", 2616, [("ألا أخبرك بملاك ذلك كله", "حصائد ألسنتهم")], "صحيح",
  "فكّر قبل أن تتكلم، وأمسك لسانك عن الغيبة والكذب والسخرية والجدال بلا فائدة."),
 ("nabi-muadh", "muadh-haqq", "معاذ: حق الله على العباد", "heart-outline", "bukhari", 7373, [("يا معاذ أتدري ما حق الله", "أن لا يعذبهم")], "صحيح",
  "اعبد الله وحده وأحسن الظن به، وثق بوعده لمن لقيه لا يشرك به شيئًا."),
 ("nabi-abudharr", "abudharr-taqwa", "أبو ذر: اتق الله حيثما كنت", "shield-check-outline", "tirmidhi", 1987, [("اتق الله حيثما كنت", "بخلق حسن")], "حسن",
  "راقب الله في السر والعلن، وإذا أخطأت فبادر بحسنة تمحوها، وأحسن خلقك مع الناس."),
 ("nabi-abudharr", "abudharr-maaruf", "أبو ذر: لا تحقرن من المعروف شيئا", "emoticon-happy-outline", "muslim", 2626, [("لا تحقرن من المعروف", "بوجه طلق")], "صحيح",
  "لا تستصغر خيرًا ولو كان ابتسامة، فقد يكون سبب رضا الله عنك."),
 ("nabi-abudharr", "abudharr-jar", "أبو ذر: تعاهد جيرانك", "home-heart", "muslim", 2625, [("يا أبا ذر إذا طبخت مرقة", "وتعاهد جيرانك")], "صحيح",
  "شارك جيرانك مما عندك ولو بالقليل، وتفقد أحوالهم بالسؤال والزيارة."),
 ("nabi-ibnabbas", "ibnabbas-ihfaz", "ابن عباس: احفظ الله يحفظك", "shield-outline", "tirmidhi", 2516, [("يا غلام إني أعلمك كلمات", "فاستعن بالله")], "صحيح",
  "احفظ حدود الله في صلاتك وكلامك ونظرك، واجعل سؤالك واستعانتك بالله وحده."),
 ("nabi-ibnabbas", "ibnabbas-qadar", "ابن عباس: لو اجتمعت الأمة على أن ينفعوك", "account-group-outline", "tirmidhi", 2516, [("واعلم أن الأمة لو اجتمعت", "وجفت الصحف")], "صحيح",
  "خذ بالأسباب ثم اطمئن إلى قدر الله، فلا ينفع ولا يضر إلا بإذنه."),
 ("nabi-ibnabbas", "ibnabbas-nimatan", "ابن عباس: نعمتان مغبون فيهما", "clock-outline", "bukhari", 6412, [("نعمتان مغبون فيهما", "الصحة والفراغ")], "صحيح",
  "اغتنم صحتك وفراغك في طاعة الله ونفع الناس قبل أن يزولا."),
 ("nabi-abuhurayra", "abuhurayra-ghadab", "أبو هريرة: لا تغضب", "emoticon-neutral-outline", "bukhari", 6116, [("لا تغضب", "لا تغضب")], "صحيح",
  "إذا اشتد غضبك فاصمت، وتوضأ، وغيّر مكانك أو وضعك، ولا تتخذ قرارًا وأنت غاضب."),
 ("nabi-abuhurayra", "abuhurayra-unzur", "أبو هريرة: انظروا إلى من هو أسفل منكم", "hand-heart", "tirmidhi", 2513, [("انظروا إلى من هو أسفل منكم", "نعمة الله عليكم")], "صحيح",
  "قارن حالك بمن هو دونك في الدنيا لتشكر النعمة، وبمن هو فوقك في الطاعة لتزداد."),
]
hadith_arch, topics = {}, []
for sec, tid, title, icon, book, n, spans, grade, guide in T:
    h = find(book, n, spans[0][0])
    ref = f"{BOOKNAME[book]}، حديث {ar(n)}"
    by = BOOKNAME[book] if book in ("bukhari", "muslim") else "الألباني"
    if by == "الألباني":
        want = {"صحيح": "sahih", "حسن": "hasan"}[grade]
        assert any(g["name"] == "Al-Albani" and g["grade"].lower() == want for g in h["grades"]), (tid, h["grades"])
    exs = [re.sub(r"\s+", " ", span(h["text"], a, b)).strip() for a, b in spans]
    lesson = "\n".join(exs)
    hadith_arch.setdefault(ref, {"book": book, "hadithnumber": n, "grades": h["grades"], "fullText": h["text"]})
    plain = "الوصية:\n" + lesson + "\n\nإرشاد عام: " + guide + TAIL
    topics.append((sec, tid, title, icon, plain, lesson, ref, [(e, ref, grade, by) for e in exs]))
json.dump({"note": "الأحاديث المستخدمة في وصايا النبي: نسخة كاملة من fawazahmed0/hadith-api (Unlicense). أرقام صحيح مسلم هي رقم عبد الباقي. لا تُعرض داخل التطبيق.", "items": hadith_arch}, open("data/source/wasaya-nabi-hadith.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
o = ["// موضوعات وصايا النبي صلى الله عليه وسلم. نص الوصية مقتطف حرفي من حديث في الكتب الستة المؤرشفة. ملف مولَّد: scripts/build_wasaya_nabi.py",
     'import type { FamilySection } from "./family-data";', 'import type { FamilyTopic } from "./family-parents-data";', "",
     "export const NABI_TOPICS: FamilyTopic[] = ["]
for sec, tid, title, icon, plain, lesson, ref, items in topics:
    o += ["  {", f"    id: {jd(tid)}, title: {jd(title)}, icon: {jd(icon)},", f"    plainLesson: {{ text: {jd(plain)} }},",
          f"    lesson: {{ text: {jd(lesson)}, reference: {jd(ref)} }},", "    items: ["]
    seen = set()
    for ex, r, gr, by in items:
        o.append(f'      {{ type: "hadith", text: {jd(ex)}, reference: {jd(r)}, grade: {jd(gr)}, gradeBy: {jd(by)} }},')
    o += ["    ],", "  },"]
o += ["];", "", "const byId = (ids: string[]) => ids.map((id) => NABI_TOPICS.find((topic) => topic.id === id)!);", "", "export const NABI_SECTIONS: FamilySection[] = ["]
for sid, st, sd in SECTIONS:
    ids = [t[1] for t in topics if t[0] == sid]
    o.append(f"  {{ id: {jd(sid)}, title: {jd(st)}, description: {jd(sd)}, topics: byId({jd(ids)}) }},")
o += ["];", ""]
open("lib/content/wasaya-nabi-data.ts", "w", encoding="utf-8").write("\n".join(o))
print(len(topics), "topics")
