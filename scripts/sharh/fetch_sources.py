"""يجلب نصوص كتب الشروح المفتوحة من مشروع OpenITI إلى مجلد مؤقت (لا تُحفظ في المستودع).
الاستعمال: python3 fetch_sources.py [مجلد_الإخراج]   الافتراضي /tmp/src
فتح الباري (البخاري) · المنهاج للنووي (مسلم) · تحفة الأحوذي (الترمذي) · عون المعبود (أبو داود)"""
import json, sys, os, urllib.request
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/src"
BOOKS = {
    "fath": ("0875AH", "0852IbnHajarCasqalani", "0852IbnHajarCasqalani.FathBari", "Shamela0001673"),
    "minhaj": ("0700AH", "0676Nawawi", "0676Nawawi.MinhajFiSharhMuslim", "Shamela0001711"),
    "tuhfa": ("1375AH", "1353IbnCabdRahimMubarakfuri", "1353IbnCabdRahimMubarakfuri.TuhfatAhwadhi", None),
    "awn": ("1350AH", "1329MuhammadAshrafCazimabadi", "1329MuhammadAshrafCazimabadi.CawnMacbud", None),
}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "rafeeq"}), timeout=120).read()
os.makedirs(OUT, exist_ok=True)
for k, (repo, auth, book, ver) in BOOKS.items():
    dst = os.path.join(OUT, k + ".txt")
    if os.path.exists(dst): continue
    api = f"https://api.github.com/repos/OpenITI/{repo}/contents/data/{auth}/{book}"
    names = [x["name"] for x in json.loads(get(api)) if not x["name"].endswith((".yml", ".md"))]
    name = next((n for n in names if ver and ver in n), names[0])
    open(dst, "wb").write(get(f"https://raw.githubusercontent.com/OpenITI/{repo}/master/data/{auth}/{book}/{name}"))
    print(k, name)
