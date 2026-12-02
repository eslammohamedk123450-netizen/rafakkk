# -*- coding: utf-8 -*-
# يؤرشف نصوص الأحاديث والفتاوى المقروءة التي يقتبس منها قسم الصحة النفسية الموسع.
import json, re
def load(f): return {x["hadithnumber"]: x["text"] for x in json.load(open("/tmp/ed/" + f))["hadiths"]}
B = load("ara-bukhari.json"); M = load("ara-muslim.json")
items = {}
for k in [6369, 6664, 481, 39, 6324, 1968, 6064, 6446]:
    items["B%d" % k] = B[k]
for k in [7500, 340, 6585, 6586, 6774, 2426, 196]:
    items["M%d" % k] = M[k]
def fatwa(path, idx):
    t = open(path).read()
    parts = re.split(r'(?m)^\[(\d+)\] ', t)
    d = {int(parts[i]): parts[i + 1] for i in range(1, len(parts), 2)}
    s = d[idx]
    a = s.find("الجواب:") if "الجواب:" in s else s.find("## ")
    e = s.find("### اتصل بنا")
    return s[a:e]
items["F16014"] = fatwa("/tmp/mh-fatwas.txt", 1)
items["F12312"] = fatwa("/tmp/mh-fatwas2.txt", 1)
items["F5900"] = fatwa("/tmp/mh-fatwas2.txt", 2)
json.dump({"items": items}, open("data/source/mental2-hadith.json", "w"), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in items.items()})
