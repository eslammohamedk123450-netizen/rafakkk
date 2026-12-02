#!/usr/bin/env python3
"""يجلب تفسير ابن كثير (quran.com رقم ١٤) لآيات مفتاحها s:a أو s:a-b إلى DIR/ik.json. تشغيل: python3 scripts/fetch_tafsir.py DIR 2:261 2:262 ..."""
import json, os, re, subprocess, sys, time
DIR = sys.argv[1]; os.makedirs(DIR, exist_ok=True)
p = f"{DIR}/ik.json"; d = json.load(open(p)) if os.path.exists(p) else {}
for k in sys.argv[2:]:
    if k in d: continue
    for _ in range(4):
        out = subprocess.run(["curl", "-s", "-A", "Mozilla/5.0", f"https://api.quran.com/api/v4/tafsirs/14/by_ayah/{k}"], capture_output=True, text=True).stdout
        try: d[k] = [re.sub(r"<[^>]+>", "", json.loads(out)["tafsir"]["text"]), []]; break
        except Exception: time.sleep(1.5)
    else: print("ERR", k)
    time.sleep(.4)
json.dump(d, open(p, "w"), ensure_ascii=False)
print(len(d), "keys")
