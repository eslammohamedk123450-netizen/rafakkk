#!/usr/bin/env python3
"""
بناء صفحات قصة يوسف من نص القرآن المحلي ونصوص تفسير السعدي المحفوظة.

المصادر:
- نص الآيات: assets/quran/quran-data.json (بيانات Tanzil المضمنة في المشروع).
- الشرح: Quran.com API، مورد تفسير السعدي 91، سورة يوسف 12:
  https://api.quran.com/api/v4/tafsirs/91/by_chapter/12?per_page=300

يُحفظ رد الواجهة في data/tafsir-saadi-surah-12.json عند غياب الملف؛
بعد ذلك تُستخدم النسخة الثابتة ولا يُطلب المصدر مجددًا أثناء البناء.
"""
from __future__ import annotations

import json
import re
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
QURAN_PATH = ROOT / "assets" / "quran" / "quran-data.json"
TAFSIR_PATH = ROOT / "data" / "tafsir-saadi-surah-12.json"
STORIES_PATH = ROOT / "lib" / "content" / "stories-data.ts"
API_URL = "https://api.quran.com/api/v4/tafsirs/91/by_chapter/12?per_page=300"
RANGES = [
    (4, 6), (7, 10), (11, 18), (19, 22), (23, 29), (30, 35),
    (36, 42), (43, 50), (51, 57), (58, 68), (69, 82),
    (83, 93), (94, 101),
]
MAX_PAGE_CHARS = 2500
BEGIN_MARKER = "// BEGIN GENERATED YUSUF PAGES"
END_MARKER = "// END GENERATED YUSUF PAGES"


def download_tafsir() -> dict[str, Any]:
    verses: dict[str, str] = {}
    page = 1
    while True:
        url = API_URL if page == 1 else API_URL + f"&page={page}"
        request = urllib.request.Request(url, headers={"User-Agent": "Rafakkk-Yusuf-Story-Builder/1.0"})
        with urllib.request.urlopen(request, timeout=45) as response:
            payload = json.load(response)
        for item in payload.get("tafsirs", []):
            key = item.get("verse_key")
            text = item.get("text")
            if key and isinstance(text, str):
                verses[key] = text
        next_page = payload.get("pagination", {}).get("next_page")
        if next_page is None:
            break
        page = int(next_page)

    required = {f"12:{number}" for start, end in RANGES for number in range(start, end + 1)}
    missing = sorted(required - verses.keys())
    if missing:
        raise ValueError("Missing tafsir verse keys: " + ", ".join(missing))
    return {
        "metadata": {
            "source": "Quran.com API",
            "api_url": API_URL,
            "tafsir_id": 91,
            "chapter_id": 12,
        },
        "verses": {key: verses[key] for key in sorted(required, key=lambda value: int(value.split(":")[1]))},
    }


def load_tafsir() -> dict[str, Any]:
    if not TAFSIR_PATH.exists():
        TAFSIR_PATH.parent.mkdir(parents=True, exist_ok=True)
        data = download_tafsir()
        TAFSIR_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    data = json.loads(TAFSIR_PATH.read_text(encoding="utf-8"))
    if not isinstance(data.get("verses"), dict):
        raise ValueError("Invalid tafsir file: expected a 'verses' object")
    return data


def load_quran() -> dict[str, str]:
    data = json.loads(QURAN_PATH.read_text(encoding="utf-8"))
    verses: dict[str, str] = {}
    for page in data["pages"]:
        for surah, ayah, text in page:
            if surah == 12:
                verses[f"12:{ayah}"] = text
    return verses


def build_pages(quran: dict[str, str], tafsir: dict[str, str]) -> list[dict[str, str]]:
    pages: list[dict[str, str]] = []

    def make_page(keys: list[str]) -> dict[str, str]:
        ayat = "\n".join(quran[key] for key in keys)
        explanations = "\n".join(tafsir[key] for key in keys)
        text = ayat + "\n\nالشرح\n\n" + explanations
        if len(text) > MAX_PAGE_CHARS:
            raise ValueError("A single verse group exceeds 2500 characters: " + keys[0])
        return {"text": text}

    for start, end in RANGES:
        chunk: list[str] = []
        for number in range(start, end + 1):
            key = f"12:{number}"
            if key not in quran or key not in tafsir:
                raise ValueError("Missing source text for " + key)
            trial = chunk + [key]
            trial_text = "\n".join(quran[item] for item in trial) + "\n\nالشرح\n\n" + "\n".join(tafsir[item] for item in trial)
            if chunk and len(trial_text) > MAX_PAGE_CHARS:
                pages.append(make_page(chunk))
                chunk = [key]
            else:
                chunk = trial
            if len(make_page([key])["text"]) > MAX_PAGE_CHARS:
                raise ValueError("A single verse exceeds 2500 characters: " + key)
        if chunk:
            pages.append(make_page(chunk))
    return pages


def update_story_data(pages: list[dict[str, str]]) -> None:
    source = STORIES_PATH.read_text(encoding="utf-8")
    literal = json.dumps(pages, ensure_ascii=False, indent=2)[1:-1].strip()
    generated = BEGIN_MARKER + "\n" + literal + "\n" + END_MARKER
    marker_pattern = re.compile(re.escape(BEGIN_MARKER) + r"[\s\S]*?" + re.escape(END_MARKER))
    if not marker_pattern.search(source):
        raise ValueError("Generated Yusuf page markers are missing from stories-data.ts")
    source = marker_pattern.sub(lambda _: generated, source)
    STORIES_PATH.write_text(source, encoding="utf-8")


def main() -> None:
    quran = load_quran()
    data = load_tafsir()
    pages = build_pages(quran, data["verses"])
    update_story_data(pages)
    total_words = sum(len(page["text"].split()) for page in pages)
    print(f"Generated {len(pages)} Yusuf pages; {total_words} total words.")


if __name__ == "__main__":
    main()
