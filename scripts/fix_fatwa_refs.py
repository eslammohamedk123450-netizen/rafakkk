# -*- coding: utf-8 -*-
"""يعيد بناء مرجع الدرس بصيغة: دار الإفتاء المصرية، فتوى رقم N بعنوان «العنوان» بتاريخ D
انطلاقًا من نص المقتطف الموجود فعلًا في أرشيف الفتاوى. التشغيل: python3 scripts/fix_fatwa_refs.py TS ARCHIVE [--dry]
"""
import json, re, sys

TS, ARCH = sys.argv[1], sys.argv[2]
DRY = "--dry" in sys.argv
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))

arch = json.load(open(ARCH, encoding="utf-8"))["tafsir"]
import os
OVR = {}
if os.path.exists("scripts/fatwa_numbers.json"):
    OVR = json.load(open("scripts/fatwa_numbers.json", encoding="utf-8"))
meta = {}
for key, text in arch.items():
    if not key.startswith("dar-"):
        continue
    m = re.search(r"^## (.+)$", text, re.M)
    title = m.group(1).strip() if m else ""
    n = re.search(r"رقم الفتوى:\s*([٠-٩0-9]+)", text)
    d = re.search(r"تاريخ الفتوى:\s*(\d+)\s+(\S+)\s+(\d{4})", text)
    date = "%s %s %s" % (ar(int(d.group(1))), d.group(2), ar(int(d.group(3)))) if d else ""
    num = n.group(1) if n else OVR.get(key.split("-", 1)[1], "")
    num = num.translate(str.maketrans("0123456789", AR))
    meta[key] = {"title": title, "number": num, "date": date}

src = open(TS, encoding="utf-8").read()
blocks = re.findall(r'    id: ("[^"]+"),(.*?)    lesson: \{ text: ("(?:[^"\\]|\\.)*"), reference: ("(?:[^"\\]|\\.)*") \},', src, re.S)
changed = 0
for tid_raw, _, text_raw, ref_raw in blocks:
    tid = json.loads(tid_raw)
    lesson = json.loads(text_raw)
    ref = json.loads(ref_raw)
    if "دار الإفتاء" not in ref:
        continue
    parts_lesson = [x for x in lesson.split("  ") if len(x) > 40]
    ids = []
    for k, t in arch.items():
        if not k.startswith("dar-"):
            continue
        if any(x in t for x in parts_lesson) and k not in ids:
            ids.append(k)
    if not ids:
        print("!! no fatwa matched for", tid)
        continue
    parts = []
    for k in ids:
        m = meta[k]
        if m["number"]:
            parts.append("فتوى رقم %s بعنوان «%s» بتاريخ %s" % (m["number"], m["title"], m["date"]))
        else:
            parts.append("فتوى بعنوان «%s» بتاريخ %s" % (m["title"], m["date"]))
    new = "دار الإفتاء المصرية، " + "، و".join(parts)
    if new == ref:
        continue
    changed += 1
    print("[%s]\n  old: %s\n  new: %s" % (tid, ref, new))
    src = src.replace('reference: %s },' % ref_raw, 'reference: %s },' % json.dumps(new, ensure_ascii=False), 1)

if DRY:
    sys.exit(0)
open(TS, "w", encoding="utf-8").write(src)
print("changed", changed)
