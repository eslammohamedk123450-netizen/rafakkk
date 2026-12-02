#!/usr/bin/env python3
"""منشئ عام لأقسام الدروس من تفسير ابن كثير (quran.com رقم ١٤).
تشغيل: python3 scripts/build_tafsir_section.py <slug> DIR   حيث scripts/tafsir_sections/<slug>.py يعرّف SPEC
SPEC = {title, subtitle, export (اسم الثابت)، surah (اسم الشاشة)، sections:[(id, عنوان، وصف)], topics:[(section, id, عنوان، أيقونة, [آيات "s:a"], إرشاد, اختياري: [(مفتاح، بداية، نهاية)])]}
المقتطفات تلقائية (أول جمل التفسير بلا سلاسل الإسناد) ما لم تُحدَّد. DIR/ik.json بصيغة {"سورة:آية": [النص, []]}، وscripts/fetch_tafsir.py يجلبه."""
import importlib.util, json, re, sys
slug = sys.argv[1]; DIR = sys.argv[2] if len(sys.argv) > 2 else "/tmp/ik3"
spec = importlib.util.spec_from_file_location("S", f"scripts/tafsir_sections/{slug}.py"); M = importlib.util.module_from_spec(spec); spec.loader.exec_module(M)
S = M.SPEC
DIG = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return "".join(DIG[int(c)] for c in str(n))
def jd(x): return json.dumps(x, ensure_ascii=False)
QP = json.load(open("assets/quran/quran-data.json", encoding="utf-8"))
VERSE = {(v[0], v[1]): v[2] for pg in QP["pages"] for v in pg}
NAMES = {s["id"]: s["name"] for s in QP["surahs"]}
RAW = json.load(open(f"{DIR}/ik.json", encoding="utf-8"))
TXT = {k: re.sub(r"\s+", " ", v[0]).strip() for k, v in RAW.items()}
TAIL = " وفي أي حالة خاصة اسأل عالمًا أو دار الإفتاء المصرية."
ISNAD = re.compile(r"(حدثنا|أخبرنا|حدثني|أنبأنا|عن [^ ]+ عن [^ ]+ عن|رواه|أخرجه|وقال الحاكم|ثم قال : صحيح|\[ [^\]]*: [0-9])")
def tidy(t):
    t = re.sub(r"\[[^\]]*\]", lambda m: m.group(0).strip("[] ") if len(m.group(0)) < 4 else "", t)
    t = t.replace("(", "").replace(")", "").replace('"', "").replace("[", "").replace("]", "").replace("- صلى الله عليه وسلم -", "صلى الله عليه وسلم")
    t = re.sub(r"\s+([،.:؟;])", r"\1", t)
    return re.sub(r"\s+", " ", t).strip()
def auto_runs(key, limit=900):
    t = TXT[key]
    t = re.sub(r"^تفسير سورة [^ ]+ وهي (مكية|مدنية) \. ?", "", t)
    sents = [m for m in re.finditer(r"[^.]+(?:\. |\.$|$)", t)]
    runs, cur = [], []
    for m in sents:
        if ISNAD.search(m.group(0)) or len(m.group(0).strip()) < 25:
            if cur: runs.append(cur); cur = []
        else: cur.append(m)
    if cur: runs.append(cur)
    best = None
    for r in runs:
        if sum(len(x.group(0)) for x in r) >= 100: best = r; break
    if best is None and runs: best = max(runs, key=lambda r: sum(len(x.group(0)) for x in r))
    if best is None: return ""
    start = best[0].start(); end = start; 
    for m in best:
        if m.end() - start > limit and end > start: break
        end = m.end()
    out = t[start:end].strip()
    if len(out) > limit:
        out = out[:limit]; cut = max(out.rfind(" ، "), out.rfind(" : "), out.rfind(" ; "))
        if cut > 100: out = out[:cut]
    while out.endswith(("كما", "كما قال", "وقد", "ثم", "و")): out = out.rsplit(" ", 1)[0].rstrip(" ،")
    return out.strip()
def auto_head(key, limit=900):
    t = TXT[key]
    t = re.sub(r"^تفسير سورة [^ ]+ وهي (مكية|مدنية) \. ?", "", t)
    m = ISNAD.search(t)
    if m: t = t[: m.start()]
    if len(t) > limit:
        t = t[:limit]
    cut = max(t.rfind(" . "), t.rfind(" ، "), t.rfind(" ; "), t.rfind(" : "))
    if cut > 120 or (m is not None or len(TXT[key]) > limit) and cut > 60: t = t[:cut]
    t = t.strip()
    while t.endswith(("كما", "كما قال", "وقد", "ثم", "و")): t = t.rsplit(" ", 1)[0].rstrip(" ،")
    return t

def auto(key, limit=900):
    h = auto_head(key, limit)
    return h if len(h) >= 150 else (auto_runs(key, limit) if len(auto_runs(key, limit)) > len(h) else h)
tafsir, LES, ent = {}, {}, {}
for sec, tid, title, icon, keys, guide, *rest in S["topics"]:
    ex = []
    if rest and rest[0]:
        for key, a, b in rest[0]:
            t = TXT[key]; i = t.find(a); assert i >= 0, (tid, "start", a); j = t.find(b, i); assert j >= 0, (tid, "end", b)
            ex.append((key, t[i: j + len(b)]))
    else:
        for key in keys:
            e = auto(key)
            m2 = re.search(r"\s(قال الله|قال تعالى|وقال تعالى|كما قال تعالى)\s*:?\s*$|\s(قال الله|قال تعالى)\s*:", e)
            if m2 and m2.start() > 60: e = e[: m2.start()].rstrip(" ،:")
            if len(e) > 60 and all(e != x for _, x in ex) and len(ex) < 3: ex.append((key, e))
        assert ex, (tid, "no usable excerpt")
    for key, _ in ex: tafsir["ik-" + key.replace(":", "-")] = TXT[key]
    excerpts = [e for _, e in ex]
    ayat = [tuple(int(x) for x in k.split(":")) for k in keys]
    plain = " ".join(tidy(e).rstrip("،:؛ ") + "." for e in excerpts)
    paras = [{"basis": "lesson", "text": plain}, {"basis": "evidence", "text": "وقال الله تعالى " + " ".join(VERSE[a] for a in ayat)}, {"basis": "guidance", "text": "إرشاد عام: " + guide + TAIL}]
    LES[tid] = {"excerpts": excerpts, "paragraphs": paras}
    refs = " و".join("سورة %s، الآية %s" % (NAMES[s], ar(a)) for s, a in ayat)
    ent[tid] = (sec, title, icon, ayat, excerpts, "تفسير ابن كثير، " + refs, paras)
json.dump({"note": "نص تفسير ابن كثير كما وصل من quran.com (tafsir id 14). لا يُعرض داخل التطبيق.", "tafsir": tafsir}, open(f"data/source/{slug}-tafsir.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"note": "دروس مبسطة.", "topics": LES}, open(f"data/source/{slug}-lessons.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
o = [f"// {S['title']}. الآيات من بيانات المصحف داخل التطبيق، والدرس الأساسي مقتطف حرفي من تفسير ابن كثير المؤرشف. ملف مولَّد: scripts/build_tafsir_section.py {slug}",
     'import { getQuranVerse } from "../quran";', 'import type { FamilySection } from "./family-data";', 'import type { FamilyEvidence, FamilyTopic } from "./family-parents-data";', "",
     'function ayah(surah: number, number: number, reference: string): FamilyEvidence {', '  const source = getQuranVerse(surah, number);',
     '  if (!source) throw new Error("آية غير موجودة في بيانات المصحف");', '  return { type: "quran", text: source.text, reference };', '}', "",
     f"export const {S['export']}_TOPICS: FamilyTopic[] = ["]
for tid, (sec, title, icon, ayat, excerpts, ref, paras) in ent.items():
    items = ", ".join("ayah(%d, %d, %s)" % (s, a, jd("سورة %s، الآية %s" % (NAMES[s], ar(a)))) for s, a in ayat)
    o += ["  {", "    id: %s, title: %s, icon: %s," % (jd(tid), jd(title), jd(icon)), "    plainLesson: { text: %s }," % jd("\n\n".join(p["text"] for p in paras)),
          "    lesson: { text: %s, reference: %s }," % (jd("  ".join(excerpts)), jd(ref)), "    items: [%s]," % items, "  },"]
o += ["];", "", f"const byId = (ids: string[]) => ids.map((id) => {S['export']}_TOPICS.find((topic) => topic.id === id)!);", "", f"export const {S['export']}_SECTIONS: FamilySection[] = ["]
for sid, st, sd in S["sections"]:
    o.append("  { id: %s, title: %s, description: %s, topics: byId(%s) }," % (jd(sid), jd(st), jd(sd), jd([t for t, v in ent.items() if v[0] == sid])))
o += ["];", ""]
open(f"lib/content/{slug}-data.ts", "w", encoding="utf-8").write("\n".join(o))
print(len(ent), "topics")
