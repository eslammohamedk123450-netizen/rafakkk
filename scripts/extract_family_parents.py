#!/usr/bin/env python3
"""Extract candidate texts for the "birr al-walidayn" (parents) family section.

Sources (no text is written by us):
  * Hadith: fawazahmed0/hadith-api (Unlicense), Arabic editions of the six books.
    https://github.com/fawazahmed0/hadith-api
    https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-<book>.json
  * Quran: assets/quran/quran-data.json (Tanzil text, already bundled).

Outputs (review only, never shown in the app):
  data/source/<book>.json              raw entries of the selected hadiths, exactly as in the source
  data/family-parents-candidates.json  candidate list with source grades and a computed gradeVerdict

Usage: python3 scripts/extract_family_parents.py [--cache /tmp/hadith-cache]
The full editions are downloaded once into the cache dir (not committed).
"""
import argparse, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-%s.json"
BOOKS = ["bukhari", "muslim", "abudawud", "tirmidhi", "nasai", "ibnmajah"]

# Chapter titles (English, source only) that count as relevant chapters.
CHAPTER_WORDS = ["parents", "righteousness", "good relations", "etiquette", "manners", "behavior", "behaviour", "adab"]

# Arabic words, compared after removing diacritics and unifying alef.
TERMS = {
    "الوالدين", "والدين", "والديه", "والديك", "والدي", "الوالد", "الوالدان",
    "امك", "ابيك", "امه", "ابيه", "الام", "الاب", "العقوق", "عقوق", "بالوالدين",
}

AYAT = [(2, 83), (2, 215), (4, 36), (6, 151), (14, 41), (17, 23), (17, 24), (19, 14), (19, 32),
        (29, 8), (31, 14), (31, 15), (46, 15), (46, 17), (71, 28)]

DIACRITICS = re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")


def norm(text):
    text = DIACRITICS.sub("", text)
    return re.sub(r"[أإآٱ]", "ا", text)


def tokens(text):
    return re.findall(r"[\u0621-\u064A]+", norm(text))


def matched_terms(text):
    """Terms found in the text, ignoring chain-of-narrators phrases like 'عن أبيه'."""
    found = []
    toks = tokens(text)
    for i, tok in enumerate(toks):
        cands = {tok}
        if len(tok) > 3 and tok[0] in "وفبلك":
            cands.add(tok[1:])
        hit = next((c for c in cands if c in TERMS), None)
        if not hit:
            continue
        if i > 0 and toks[i - 1] == "عن":
            continue
        found.append(hit)
    return sorted(set(found))


def download(book, cache):
    os.makedirs(cache, exist_ok=True)
    path = os.path.join(cache, "ara-%s.json" % book)
    if not os.path.exists(path):
        with urllib.request.urlopen(BASE % book, timeout=120) as resp, open(path, "wb") as out:
            out.write(resp.read())
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def verdict(book, grades):
    if book in ("bukhari", "muslim"):
        return "الصحيحين"
    names = {g.get("name"): (g.get("grade") or "") for g in grades}
    albani = names.get("Al-Albani", "")
    weak = [g for g in names.values() if re.search(r"da.?if|mawdu|munkar|weak", g, re.I)]
    if re.fullmatch(r"(Sahih|Hasan|Hasan Sahih)", albani.strip(), re.I):
        return "تعارض" if weak else "مقبول"
    return "مستبعد"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default="/tmp/hadith-cache")
    args = ap.parse_args()

    candidates, subsets = [], {}
    for book in BOOKS:
        data = download(book, args.cache)
        sections = data["metadata"]["sections"]
        keep = []
        for h in data["hadiths"]:
            terms = matched_terms(h["text"])
            if not terms:
                continue
            ref = h.get("reference") or {}
            title = sections.get(str(ref.get("book")), "")
            keep.append(h)
            candidates.append({
                "kind": "hadith",
                "book": book,
                "hadithnumber": h["hadithnumber"],
                "reference": ref,
                "sectionTitleSource": title,
                "chapterMatch": any(w in title.lower() for w in CHAPTER_WORDS),
                "matchedTerms": terms,
                "text": h["text"],
                "grades": h.get("grades", []),
                "gradeVerdict": verdict(book, h.get("grades", [])),
            })
        subsets[book] = {"metadata": {"name": data["metadata"]["name"]}, "hadiths": keep}

    quran = json.load(open(os.path.join(ROOT, "assets/quran/quran-data.json"), encoding="utf-8"))
    lookup = {(s, a): t for page in quran["pages"] for (s, a, t) in page}
    ayat = [{"kind": "quran", "surah": s, "ayah": a, "text": lookup[(s, a)]} for (s, a) in AYAT]

    for book, subset in subsets.items():
        with open(os.path.join(ROOT, "data/source", "%s.json" % book), "w", encoding="utf-8") as f:
            json.dump(subset, f, ensure_ascii=False, indent=1)

    counts = {}
    for c in candidates:
        key = "%s/%s" % (c["book"], c["gradeVerdict"])
        counts[key] = counts.get(key, 0) + 1
    out = {
        "note": "للمراجعة فقط. لا يعرض في التطبيق. النصوص والدرجات منسوخة حرفيا من المصدر.",
        "counts": {"hadithPerBook": {b: len(s["hadiths"]) for b, s in subsets.items()},
                   "hadithPerBookAndVerdict": counts, "quran": len(ayat)},
        "ayat": ayat,
        "hadiths": candidates,
    }
    with open(os.path.join(ROOT, "data/family-parents-candidates.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(json.dumps(out["counts"], ensure_ascii=False, indent=1))


if __name__ == "__main__":
    sys.exit(main())
