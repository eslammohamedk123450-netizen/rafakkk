# -*- coding: utf-8 -*-
"""Build data/source/modern-money-fatwas.json from fetched fatwa markdown files.
Each entry keeps the muasara archive format: '## <title>\n\n تاريخ الفتوى: D month Y م \n\n من فتاوى: ...' + body."""
import io, json, re

FILES = {
    "dar-17085": "/tmp/fatwas/17085.md",
    "dar-17171": "/tmp/fatwas/17171.md",
    "dar-17568": "/tmp/fatwas/17568.md",
    "dar-22171": "/tmp/fatwas/22171.md",
    "dar-12166": "/tmp/fatwas/12166.md",
    "dar-20758": "/tmp/fatwas/20758.md",
}

out = {}
for key, path in FILES.items():
    raw = io.open(path, encoding="utf-8").read()
    # body starts at the '## ' heading
    m = re.search(r"^## ", raw, re.M)
    assert m, key
    body = raw[m.start():]
    # cut trailing contact/footer sections
    for marker in ("### اتصل بنا", "\n### "):
        i = body.find(marker)
        if i > 0:
            body = body[:i]
            break
    # some pages have other questions appended after 'والله سبحانه وتعالى أعلم.' then a new question paragraph;
    # keep everything up to the first 'والله سبحانه وتعالى أعلم.' occurrence if a second question follows
    end = body.find("والله سبحانه وتعالى أعلم.")
    if end > 0:
        tail = body[end + len("والله سبحانه وتعالى أعلم."):]
        # if the tail contains a question mark (a new fatwa question), cut there
        if "؟" in tail:
            body = body[:end + len("والله سبحانه وتعالى أعلم.")]
    body = body.strip()
    assert "تاريخ الفتوى:" in body.split("\n", 6)[1] or "تاريخ الفتوى:" in body[:200], key
    out[key] = body

json.dump({"tafsir": out}, io.open("data/source/modern-money-fatwas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in out.items():
    print(k, len(v), v.split("\n", 1)[0])
