# -*- coding: utf-8 -*-
"""أرشفة مصادر قسم أخلاق القلوب والتحقق من المقتطفات وكتابة ملفات JSON (الجزء الأول)."""
import io, json, re

STRIP = re.compile(r"[^ء-ي]")
def st(s): return STRIP.sub("", s)

def resolve(text, a, b):
    idx = []; stt = []
    for i, ch in enumerate(text):
        c = st(ch)
        if c:
            idx.append(i); stt.append(c)
    stt = "".join(stt)
    sa, sb = st(a), st(b)
    i1 = stt.find(sa); assert i1 >= 0, "start missing: " + a
    i2 = stt.find(sb); assert i2 >= 0, "end missing: " + b
    return text[idx[i1]: idx[i2 + len(sb) - 1] + 1].strip()

def page(md_id, cuts):
    t = io.open(f"/tmp/fatwas/{md_id}.md", encoding="utf-8").read()
    m = re.search(r"(?m)^## (.+)$", t)
    title = m.group(1).strip()
    rest = t[m.end():].lstrip()
    rest = re.sub(r"^!\[[^\]]*\]\([^)]*\)\s*", "", rest, count=1)
    for c in cuts:
        p = rest.find(c)
        if p > 0: rest = rest[:p]
    return title, rest.strip()

def find_date(md_id):
    t = io.open(f"/tmp/fatwas/{md_id}.md", encoding="utf-8").read()
    m = re.search(r"تاريخ الفتوى: (.+?) م", t)
    if m: return "fatwa", m.group(1).strip()
    m = re.search(r"(?m)^(\d{2} \S+ \d{4}) م$", t)
    assert m, md_id
    return "article", m.group(1).strip()

NUMS = {"19333": "7895", "19292": "7896"}
SOURCES = {
    "art-4123": ("4123", ["المصادر:", "### اتصل بنا"]),
    "art-4949": ("4949", ["المصادر:", "### اتصل بنا"]),
    "art-5900": ("5900", ["المصادر:", "تؤثر التجارب والمواقف", "### اتصل بنا"]),
    "art-4480": ("4480", ["### اتصل بنا"]),
    "art-5677": ("5677", ["### اتصل بنا"]),
    "dar-19333": ("19333", ["- حديقة الخالدين"]),
    "dar-19292": ("19292", ["- حديقة الخالدين"]),
}

arch = {}; meta = {}
for key, (md_id, cuts) in SOURCES.items():
    title, body = page(md_id, cuts)
    kind, date = find_date(md_id)
    datelabel = "تاريخ الفتوى" if kind == "fatwa" else "تاريخ النشر"
    arch[key] = f"{title}\n{datelabel}: {date} م\n\n{body}"
    meta[key] = {"kind": kind, "num": NUMS.get(md_id), "title": title, "date": date}

json.dump({"tafsir": arch, "meta": meta}, io.open("data/source/heart-fatwas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

EXCERPTS = {
  "khawf": [("art-4123", "عن أبي ذر رضي الله عنه قال قال لي رسول الله", "فإن فاعل ذلك يرجى له في الدنيا الفلاح وفي الآخرة الفوز بالنجاة والنجاح")],
  "rajaa": [
    ("art-4949", "لا ينجح في هذه الحياة من لا يعيش بالأمل", "فهذا ما يرفضه الإسلام ويحذر من الوقوع فيه"),
    ("art-4949", "أما اليأس فقد ورد التحذير منه والتنبيه على أنه من صفات الكافرين", "مما يضيع على العبد الفوز في الآخرة"),
  ],
  "rida": [
    ("art-5900", "وأفضل ما يعين الإنسان على الاستقرار النفسي", "يجعله دائم القلق شديد الضجر"),
    ("dar-19333", "والابتلاء أمارة من أمارات محبة الله للعبد", "فمن رضي فله الرضا ومن سخط فله السخط"),
    ("dar-19333", "وهناك فرق بين ابتلاء الرضا وابتلاء الغضب وهو", "أما ابتلاء الغضب فهو الجزع وعدم الرضا بحكم الله تعالى"),
  ],
  "sabr": [
    ("art-4480", "الصبر من الأخلاق المهمة التي يجب على المسلم أن يتحلى بها", "فيزل خائبا يخسر دنياه وآخرته"),
    ("dar-19292", "وابتلاء الله تعالى لعباده لا يحكم عليه بظاهره", "والإذعان إلى مراده"),
    ("dar-19292", "فلا ينبغي للإنسان أن ييأس من رحمة ربه", "ويبتلي بنعمائه"),
  ],
}

EX = {}
for tid, items in EXCERPTS.items():
    EX[tid] = [(k, resolve(arch[k], a, b)) for k, a, b in items]

SOURCE_KEY = {
  "khawf": ["art-4123"],
  "rajaa": ["art-4949"],
  "rida": ["art-5900", "dar-19333"],
  "sabr": ["art-4480", "dar-19292"],
}

for tid, items in EX.items():
    for key, ex in items:
        assert ex in arch[key], f"{tid}/{key}: مقتطف غير موجود"

json.dump({"topics": {t: {"excerpts": [e for _, e in EX[t]]} for t in EX}},
          io.open("data/source/heart-lessons.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"sourceKeys": SOURCE_KEY}, io.open("/tmp/ht_sourcekey.json", "w", encoding="utf-8"), ensure_ascii=False)

# أرشيف الأحاديث من نسخ الكتب
b = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))["hadiths"]
m = json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))["hadiths"]
def entry(book, num):
    for h in book:
        if h["hadithnumber"] == num:
            return {"fullText": h["text"], "grades": h.get("grades", [])}
    raise KeyError(num)

HADITH = {
  "صحيح مسلم، حديث ١٠٣١": entry(m, 2379),
  "صحيح البخاري، حديث ٧٥٠٧": entry(b, 7507),
  "صحيح مسلم، حديث ٢٩٦٣": entry(m, 7430),
  "صحيح البخاري، حديث ١٤٦٩": entry(b, 1469),
}
json.dump({"items": HADITH}, io.open("data/source/heart-hadith.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# مقتطفات الأحاديث المعروضة (شرائح حرفية من النسخة)
SLICES = {
  "صحيح مسلم، حديث ١٠٣١": ("سبعة يظلهم الله في ظله", "فقال إني أخاف الله"),
  "صحيح البخاري، حديث ٧٥٠٧": ("إن عبدا أصاب ذنبا", "فليعمل ما شاء"),
  "صحيح مسلم، حديث ٢٩٦٣": ("انظروا إلى من أسفل منكم", "أن لا تزدروا نعمة الله"),
  "صحيح البخاري، حديث ١٤٦٩": ("ومن يتصبر يصبره الله", "وأوسع من الصبر"),
}
out = {}
for ref, (a, bb) in SLICES.items():
    out[ref] = resolve(HADITH[ref]["fullText"], a, bb)
    assert out[ref] in HADITH[ref]["fullText"]
json.dump(out, io.open("/tmp/ht_slices.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok")
for ref, s in out.items():
    print(ref, len(s))
