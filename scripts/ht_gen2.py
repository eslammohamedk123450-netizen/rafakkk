# -*- coding: utf-8 -*-
"""إكمال heart-lessons.json بالفقرات وإصدار lib/content/heart-data.ts."""
import io, json, re

AD = "٠١٢٣٤٥٦٧٨٩"
def ar_num(s):
    return "".join(AD[int(c)] if c.isdigit() else c for c in s)

L = json.load(io.open("data/source/heart-lessons.json", encoding="utf-8"))["topics"]
F = json.load(io.open("data/source/heart-fatwas.json", encoding="utf-8"))
META_SRC = F["meta"]
SK = json.load(io.open("/tmp/ht_sourcekey.json", encoding="utf-8"))["sourceKeys"]
SLICES = json.load(io.open("/tmp/ht_slices.json", encoding="utf-8"))

def ref_for(keys):
    parts = []
    for k in keys:
        m = META_SRC[k]
        day_first = m["date"].lstrip("0") if m["date"][0] == "0" else m["date"]
        d = ar_num(day_first)
        if m["kind"] == "fatwa":
            parts.append(f"فتوى رقم {ar_num(m['num'])} بعنوان «{m['title']}» بتاريخ {d}")
        else:
            parts.append(f"مقال بعنوان «{m['title']}» بتاريخ {d}")
    return "دار الإفتاء المصرية، " + "؛ و".join(parts)

PARAS = {
  "khawf": [
    {"text": "في وصية رسول الله صلى الله عليه وسلم لأبي ذر رضي الله عنه جملة من أسباب النجاة ونيل رضا الله جل وعلا في الدنيا والآخرة: «اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن».", "basis": "lesson"},
    {"text": "وتقوى العبد لربه أن يجعل بينه وبين ما يخشاه من ربه وقاية تحميه مما يخافه من عذابه، وذلك بفعل طاعته واجتناب معاصيه، وأصل التقوى أن يعلم العبد ما يتقى ثم يتقي، فلا بد من العلم.", "basis": "lesson"},
    {"text": "وقال عمر بن عبد العزيز: ليس تقوى الله بصيام النهار ولا بقيام الليل والتخليط فيما بين ذلك، ولكن تقوى الله ترك ما حرم الله وأداء ما افترض الله، فمن رزق بعد ذلك خيرًا فهو خير إلى خير.", "basis": "lesson"},
    {"text": "ولما كان العبد مأمورًا بالتقوى في السر والعلانية، ولا بد أن يقع منه أحيانًا تفريط بترك بعض المأمورات أو ارتكاب بعض المحظورات، فأمره أن يتبع السيئة الحسنة تمحها، فجعل الله للعبد مخرجًا مما يقع فيه من الذنوب بالتوبة والاستغفار.", "basis": "lesson"},
    {"text": "إرشاد عام: التقوى خلق يحتاج مجاهدة وتدريبًا في السر والعلن، ومن أراد الاستزادة فليقرأ في كتب الرقائق المعتمدة، وليسأل عالمًا عما يشكل عليه؛ فاسأل عالمًا دائمًا فيما يشكل.", "basis": "guidance"},
  ],
  "rajaa": [
    {"text": "لا ينجح في هذه الحياة من لا يعيش بالأمل، ولا يقدم شيئًا نافعًا لنفسه أو لمجتمعه من يتملكه اليأس؛ فكان حرص الإسلام على توجيه أتباعه إلى ضرورة التحلي بالأمل الإيجابي ونبذ اليأس السلبي.", "basis": "lesson"},
    {"text": "وفي الوقت ذاته رفض الإسلام الأمل الزائف غير الواقعي الذي يجعل الإنسان هائمًا في خيالات لا تمت للواقع بصلة؛ فالإسلام يحض على إدراك الواقع والتفاعل معه وإصلاحه ونفع العالمين.", "basis": "lesson"},
    {"text": "وينبغي أن يكون الأمل أملًا في الله وتحصيل ثوابه والفوز بجنته؛ فذلك هو الأمل الذي استحسنه القرآن وحض المسلمين على التمسك به، وحذر في المقابل من الأمل غير الحقيقي الذي لا ينبني على أساس.", "basis": "lesson"},
    {"text": "أما اليأس فقد ورد التحذير منه والتنبيه على أنه من صفات الكافرين، وبث الأمل في نفوس الخلق مما يبعث على التفاؤل ويدفع للاجتهاد والعمل الصالح.", "basis": "lesson"},
    {"text": "إرشاد عام: من غلب عليه الهم أو القنوط فليتذكر سعة رحمة الله وعفوه، وليصحب أهل التفاؤل والعمل، واسأل عالمًا عما يعرض لك من وساوس.", "basis": "guidance"},
  ],
  "rida": [
    {"text": "أفضل ما يعين الإنسان على الاستقرار النفسي أن يرضى ويقنع بما قسمه الله له، ولا يتطلع لما في أيدي الناس؛ فالله سبحانه وتعالى قدر المقادير ورزق كل إنسان بقدر معين وضمن له الحصول على هذا الرزق.", "basis": "lesson"},
    {"text": "فعلى الإنسان أن يرضى بقضاء الله وقدره، ويوجه طاقته التي منحه الله إياها لأداء الواجبات والتكاليف وتعمير الكون، فهذا سر سعادة الإنسان؛ أما التطلع لما في أيدي الغير فيورث شقاء وبؤسًا ويجعله دائم القلق شديد الضجر.", "basis": "lesson"},
    {"text": "والابتلاء أمارة من أمارات محبة الله للعبد؛ وإن عظم الجزاء مع عظم البلاء، وإن الله إذا أحب قومًا ابتلاهم، فمن رضي فله الرضا ومن سخط فله السخط.", "basis": "lesson"},
    {"text": "والفرق بين ابتلاء الرضا وابتلاء الغضب أن ابتلاء الرضا يقابل من العبد بالصبر على البلاء ليحصل العبد على رضا الله ورحمته، وهو علامة لحب الله تعالى له، أما ابتلاء الغضب فهو الجزع وعدم الرضا بحكم الله تعالى.", "basis": "lesson"},
    {"text": "إرشاد عام: الرضا بالقضاء لا يمنع الأخذ بالأسباب ولا المطالبة بالحقوق، ومن ابتلي بمصيبة فليحتسب الأجر وليستعن بالدعاء، واسأل عالمًا عما يشتبه عليك.", "basis": "guidance"},
  ],
  "sabr": [
    {"text": "الصبر من الأخلاق المهمة التي يجب على المسلم أن يتحلى بها وأن يدرب نفسه عليها، وقد عرف بعض العلماء الصبر بأنه تجرع المرارة مع السكون.", "basis": "lesson"},
    {"text": "وحياة المؤمن كلها ينبغي أن يكون الصبر محورها: فيصبر على طاعة الله تعالى ويصبر عن معصيته، كما يصبر على ما يصيبه من ضراء في الحياة الدنيا لا يجزع ولا ييأس من رحمة الله.", "basis": "lesson"},
    {"text": "وابتلاء الله تعالى لعباده لا يحكم عليه بظاهره بالضر أو النفع؛ لانطوائه على أسرار غيبية وأحكام علوية لا يعلم حقيقتها إلا رب البرية، فليس المقصود الحكم بظاهر الابتلاءات بل العلم بقدرة الله تعالى والإسراع في الرجوع إليه.", "basis": "lesson"},
    {"text": "فلا ينبغي للإنسان أن ييأس من رحمة ربه أو أن يضجر من الدعاء أو يستطيل زمن البلاء؛ لأنه لا يعلم حكمة البلاء ولا يعي كنه أسراره.", "basis": "lesson"},
    {"text": "إرشاد عام: الصبر يكتسب بالتدريب والاحتساب وذكر عاقبة الصابرين، ومن نزل به بلاء فليجعل أول همه الثبات عند الصدمة الأولى، واسأل عالمًا عما يعن لك.", "basis": "guidance"},
  ],
}

META = {
  "khawf": {"title": "الخوف من الله والتقوى", "icon": "shield-star-outline",
    "intro": "درس في وصية النبي صلى الله عليه وسلم الجامعة: تقوى الله في السر والعلن، ومتابعة السيئة الحسنة، وخالق الناس بخلق حسن.",
    "chapters": [("وصية جامعة", "book-open-variant", "scroll"), ("معنى التقوى", "shield-outline", "book"), ("تنبيه وإرشاد", "alert-circle-outline", "scroll")]},
  "rajaa": {"title": "الرجاء والأمل في الله", "icon": "white-balance-sunny",
    "intro": "درس في الأمل الإيجابي الذي يحض عليه الإسلام والفرق بينه وبين الأمل الزائف، والتحذير من اليأس والقنوط.",
    "chapters": [("الأمل الإيجابي", "white-balance-sunny", "book"), ("الأمل الزائف واليأس", "cloud-off-outline", "scroll"), ("إرشاد", "alert-circle-outline", "scroll")]},
  "rida": {"title": "الرضا بقضاء الله", "icon": "hand-heart-outline",
    "intro": "درس في الرضا بما قسم الله: سر سعادة الإنسان، والفرق بين ابتلاء الرضا وابتلاء الغضب.",
    "chapters": [("سر سعادة الإنسان", "hand-heart-outline", "scroll"), ("ابتلاء الرضا وابتلاء الغضب", "scale-balance", "book"), ("إرشاد", "alert-circle-outline", "scroll")]},
  "sabr": {"title": "الصبر", "icon": "timer-sand",
    "intro": "درس في الصبر: محور حياة المؤمن، وأسرار البلاء، ولماذا لا ينبغي الضجر من طوله.",
    "chapters": [("الصبر محور حياة المؤمن", "timer-sand", "book"), ("البلاء وأسراره", "book-open-variant", "scroll"), ("إرشاد", "alert-circle-outline", "scroll")]},
}

HADITH_META = {
  "khawf": ("صحيح مسلم، حديث ١٠٣١", "صحيح", "صحيح مسلم"),
  "rajaa": ("صحيح البخاري، حديث ٧٥٠٧", "صحيح", "صحيح البخاري"),
  "rida": ("صحيح مسلم، حديث ٢٩٦٣", "صحيح", "صحيح مسلم"),
  "sabr": ("صحيح البخاري، حديث ١٤٦٩", "صحيح", "صحيح البخاري"),
}
AYAH = {
  "khawf": (2, 40, "سورة البقرة، الآية ٤٠"),
  "rajaa": (39, 53, "سورة الزمر، الآية ٥٣"),
  "rida": (2, 216, "سورة البقرة، الآية ٢١٦"),
  "sabr": (2, 153, "سورة البقرة، الآية ١٥٣"),
}

ORDER = ["khawf", "rajaa", "rida", "sabr"]

# فحص المراسي قبل الإصدار (نفس منطق الاختبار)
def letters(v):
    v = re.sub(r"[ً-ْ]", "", v); v = v.replace("ٰ", "ا").replace("ـ", "").replace("ٱ", "ا")
    v = re.sub(r"[^ء-ي]", "", v)
    return v.replace("ء", "ا").replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه")
def words(v): return [w for w in (letters(x) for x in v.split()) if w]
def anchors(t, size=3):
    ws = words(t)
    return {" ".join(ws[i:i+size]) for i in range(len(ws) - size + 1)}

for tid in ORDER:
    t = L[tid]
    t["paragraphs"] = PARAS[tid]
    lesson = "  ".join(t["excerpts"])
    ev = " ".join(SLICES[HADITH_META[tid][0]])
    src = anchors(lesson) | anchors(ev)
    for p in t["paragraphs"]:
        if p["basis"] == "guidance": continue
        hits = anchors(p["text"]) & src
        assert len(hits) >= 2, f"{tid}: مراسي ناقصة: {p['text'][:80]}"

json.dump({"topics": L}, io.open("data/source/heart-lessons.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def q(s): return json.dumps(s, ensure_ascii=False)

parts = ["""// موضوعات قسم أخلاق القلوب: الخوف والرجاء والرضا والصبر. الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المصرية ومقالاتها المؤرشفة،
// وإعادة السرد المبسطة فقرات مثبتة في data/source/heart-lessons.json، والأحاديث من نسخ الكتب المؤرشفة، والآيات من بيانات المصحف داخل التطبيق.
import { getQuranVerse } from "../quran";
import type { FamilyEvidence, FamilyTopic } from "./family-parents-data";

function ayah(surah: number, number: number, reference: string): FamilyEvidence {
  const source = getQuranVerse(surah, number);
  if (!source) throw new Error("آية غير موجودة في بيانات المصحف");
  return { type: "quran", text: source.text, reference };
}

function hadith(text: string, reference: string, grade: string, gradeBy: string): FamilyEvidence {
  return { type: "hadith", text, reference, grade, gradeBy };
}

export const HEART_TOPICS: FamilyTopic[] = ["""]

for tid in ORDER:
    t = L[tid]
    lesson_text = "  ".join(t["excerpts"])
    plain = "\n\n".join(p["text"] for p in t["paragraphs"])
    m = META[tid]
    ref = ref_for(SK[tid])
    parts.append("  {")
    parts.append(f'    id: {q(tid)},')
    parts.append(f'    title: {q(m["title"])},')
    parts.append(f'    icon: {q(m["icon"])},')
    parts.append(f'    plainLesson: {{ text: {q(plain)} }},')
    parts.append(f'    lesson: {{ text: {q(lesson_text)}, reference: {q(ref)} }},')
    parts.append("    items: [")
    s, n, r = AYAH[tid]
    parts.append(f'      ayah({s}, {n}, {q(r)}),')
    href, grade, gradeby = HADITH_META[tid]
    parts.append(f'      hadith({q(SLICES[href])}, {q(href)}, {q(grade)}, {q(gradeby)}),')
    parts.append("    ],")
    parts.append("    lecture: {")
    parts.append(f'      intro: {q(m["intro"])},')
    parts.append("      chapters: [")
    lesson_paras = [p["text"] for p in t["paragraphs"] if p["basis"] == "lesson"]
    guid_paras = [p["text"] for p in t["paragraphs"] if p["basis"] == "guidance"]
    half = (len(lesson_paras) + 1) // 2
    chunks = [lesson_paras[:half], lesson_paras[half:], guid_paras]
    for (ct, ci, ca), ps in zip(m["chapters"], chunks):
        parts.append("        {")
        parts.append(f'          title: {q(ct)},')
        parts.append(f'          icon: {q(ci)},')
        parts.append(f'          art: {q(ca)},')
        parts.append("          paragraphs: [")
        for p in ps:
            parts.append(f"            {q(p)},")
        parts.append("          ],")
        parts.append("        },")
    parts.append("      ],")
    parts.append("      sources: [")
    for s in [x.strip() for x in ref.split("؛")]:
        parts.append(f"        {q(s)},")
    parts.append("      ],")
    parts.append("    },")
    parts.append("  },")
parts.append("];")

io.open("lib/content/heart-data.ts", "w", encoding="utf-8").write("\n".join(parts) + "\n")
print("written heart-data.ts:", sum(len(p) for p in parts))
