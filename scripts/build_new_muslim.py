# -*- coding: utf-8 -*-
"""يبني قسم «المسلم الجديد» من المحتوى العربي في scripts/nm/.
يتحقق من أن كل ادعاء موجود في متن الدرس، وكل شاهد موجود في المصدر المقروء، ثم يكتب ملفات التطبيق."""
import json, re, sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'nm'))
from topics_a import TOPICS_A
from topics_b import TOPICS_B
from topics_c import TOPICS_C

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = TOPICS_A + TOPICS_B + TOPICS_C
EXPECTED_IDS = ["shahada-meaning","shahada-say","wudu-first","salah-first","pillars-five","learn-order","tahara-basics","fast-first","family-nonmuslim","learn-with-whom","shy-questions","mistakes-start","istifta-where"]
assert [t["id"] for t in TOPICS] == EXPECTED_IDS, "topic order mismatch"

def letters(v):
    v = re.sub(r'[ً-ْ]', '', v)
    v = v.replace('ٰ','ا').replace('ـ','').replace('ٱ','ا')
    v = re.sub(r'[^ء-ي]', '', v)
    v = re.sub(r'[ءأإآ]','ا', v).replace('ى','ي').replace('ة','ه')
    return v

# ---------- source archive ----------
hadith = json.load(open('/tmp/hadith_full.json', encoding='utf-8'))
tafsir = json.load(open('/tmp/tafsir_full.json', encoding='utf-8'))
quran_payload = json.load(open(os.path.join(ROOT,'assets/quran/quran-data.json'), encoding='utf-8'))
def quran_verse(s, a):
    for page in quran_payload['pages']:
        for row in page:
            if row[0]==s and row[1]==a:
                return row[2]
    raise KeyError(f'quran {s}:{a}')

DAR = {
 "11549": [
  "والدخول في الإسلام يكون بالنطق بالشهادتين والتبرُّؤِ من الأديان كلها سوى الإسلام، فإذا كان الداخل في الإسلام نصرانيًّا تبرأ من النصرانية وشهد بأن عيسى عليه السلام عبد الله ورسوله، ويشهد كذلك بأنه دخل في الإسلام، ولا يشترط في كل ذلك النطق باللغة العربية بل بأي لغة يحسن الحديث بها، وأن يعتقد الداخل في الإسلام أنه عقيدة وشريعة وعمل.",
  "لا يشترط للدخول في الإسلام تغيير الاسم، لكن لَمَّا كان العرف قد جرى بأن ديانة الشخص يُستدل عليها ظاهرًا من اسمه، واستقر العرف أيضًا على أن للمسلمين أسماء تجري بينهم، وأن لكل ديانة أخرى أسماء يتعارفونها، فالأَوْلَى للداخل في الإسلام أن يتَّخِذَ له اسمًا من أسماء المسلمين.",
 ],
 "16623": [
  "مَن نطق بالشهادتين من غير معرفة حقيقة معنيهما أو العمل بمقتضاهما مسلمٌ لا يجوز تكفيره؛ فإن النبي صلى الله عليه وآله وسلم كان يقبل الشهادتين فقط من كل من جاءه يريد الدخول في الإسلام، ويَعْتَبِرُهُ مسلمًا.",
  "والنبي صلى الله عليه وآله وسلم كان يقبل من الناس الإسلام، ثم يعلمهم مسائل الإيمان والحلال والحرام بعد ذلك.",
 ],
 "12418": [
  "إسلامك طوال هذه المدة صحيح شرعًا؛ وليس من شرط صحة الإسلام إعلانُه على الملأ؛ فمؤمن آل فرعون كان يكتم إيمانه فترة من الزمن، والنجاشي كان مسلمًا ولم يعلم قومُه بإسلامه، وصلى عليه النبي صلى الله عليه وآله وسلم صلاة الغائب بعد وفاته.",
 ],
 "16439": [
  "الشريعة الإسلامية لا تمنع من صلة رحم القريب غير المسلم، بل حثت على ذلك؛ فإن النبي صلى الله عليه وآله وسلم أمر بصلة رحم القريب وإن كان غير مسلم.",
  "فعن أسماء بنت أبي بكر رضي الله عنهما، قالت: قدمَتْ عليَّ أمي وهي مشركة في عهد قريش إذ عاهدهم، فاستفتيت رسول الله صلى الله عليه وآله وسلم، فقلت: يا رسول الله، قدمت علي أمي وهي راغبة، أفأصل أمي؟ قال: «نَعَمْ، صِلِي أُمَّكِ» متفق عليه.",
 ],
 "16692": [
  "قال الإمام القرطبي في تفسيره: لم يختلف العلماء أنَّ العامة عليها تقليد علمائها، وأنَّهم المراد بقول الله عز وجل: ﴿فَاسْأَلُوا أَهْلَ الذِّكْرِ إِنْ كُنْتُمْ لَا تَعْلَمُونَ﴾.",
  "فعليه إذا أراد العاميُّ معرفة حكم في مسألة شرعية أن يسأل المختصين في علوم الشريعة.",
 ],
 "17606": [
  "اتَّفقت آراء العلماء المحققين على أنَّه لا يجوز للعوام أخذ الأحكام الشرعية العملية مباشرة من الكتاب العزيز أو السنَّة المطهرة من غير الرجوع إلى أهل العلم؛ فالعامة ليس لهم إلَّا تقليد أهل العلم واتباعهم؛ إذ ليس لهم القدرة على استنباط الأحكام، ولا فَهْم النصوص.",
 ],
}

def resolve_source(key):
    if key.startswith('bukhari-') or key.startswith('muslim-'):
        book, num = key.split('-')
        return [hadith[f'{book}:{num}']]
    if key.startswith('tafsir-'):
        return [tafsir[key[7:]]]
    if key.startswith('quran-'):
        _, s, a = key.split('-')
        return [quran_verse(int(s), int(a))]
    if key.startswith('dar-'):
        return DAR[key[4:]]
    raise KeyError(key)

all_keys = sorted({k for t in TOPICS for k in t['sourceKeys']})
sources_json = {k: resolve_source(k) for k in all_keys}
for k in all_keys:
    resolve_source(k)  # raises if missing

# ---------- validation ----------
errors = []
glyph = set(x.strip() for x in open('/tmp/repo_icons.txt', encoding='utf-8'))
FORBIDDEN = re.compile(r'ابن كثير|صحيح البخاري|صحيح مسلم|القرطبي|رواه|حدثنا|أخبرنا|الألباني|الترمذي|النسائي|ابن ماجه|مسند|سنن|ويكيبيديا|الشيعة|الرافضة|الخوارج')
ALLOWED_IFTA = 'اسأل عالمًا أو دار الإفتاء المصرية'

for t in TOPICS:
    paras = [t['intro']] + [p for c in t['chapters'] for p in [c['title']] + c['paragraphs']]
    # icons
    if t['icon'] not in glyph: errors.append(f"{t['id']}: bad icon {t['icon']}")
    for c in t['chapters']:
        if c['icon'] not in glyph: errors.append(f"{t['id']}: bad chapter icon {c['icon']}")
        if len(c['paragraphs']) < 3: errors.append(f"{t['id']}: chapter {c['title']} has <3 paragraphs")
        if not c['paragraphs'][-1].startswith('الدرس'): errors.append(f"{t['id']}: chapter {c['title']} missing الدرس ending")
    if len(t['chapters']) < 3: errors.append(f"{t['id']}: <3 chapters")
    # no latin
    for txt in paras + t['sources'] + [t['title'], t['plain'], t['text'], t['reference']]:
        if re.search(r'[A-Za-z]', txt): errors.append(f"{t['id']}: latin in {txt[:40]}")
    # forbidden names inside lesson body (intro + chapters)
    for txt in paras:
        cleaned = txt
        for m2 in re.finditer(r'[^.،؛]*دار الإفتاء المصرية[^.]*\.', txt):
            sent = m2.group(0)
            if 'اسأل' not in sent: errors.append(f"{t['id']}: دار الإفتاء outside allowed line: {sent[:60]}")
            cleaned = cleaned.replace(sent, '')
        m = FORBIDDEN.search(cleaned)
        if m: errors.append(f"{t['id']}: forbidden '{m.group(0)}' in {txt[:60]}")
    # facts
    body = letters(' '.join(p for c in t['chapters'] for p in c['paragraphs']))
    src = letters(' '.join(' '.join(sources_json[k]) for k in t['sourceKeys']))
    for ci, ch in enumerate(t['chapters'], 1):
        pairs = t['facts'].get(str(ci), [])
        if not pairs: errors.append(f"{t['id']}: chapter {ci} has no facts")
        for claim, quote in pairs:
            if letters(claim) not in body: errors.append(f"{t['id']} ch{ci}: claim not in lesson: {claim[:50]}")
            if letters(quote) not in src: errors.append(f"{t['id']} ch{ci}: quote not in sources: {quote[:50]}")

if errors:
    print('VALIDATION ERRORS:')
    for e in errors: print(' -', e)
    sys.exit(1)
print('validation ok:', len(TOPICS), 'topics,', sum(len(t['chapters']) for t in TOPICS), 'chapters,', len(all_keys), 'source keys')

# ---------- emission ----------
def ts(s):
    return json.dumps(s, ensure_ascii=False)

src_out = {
  "note": "نصوص المصادر المقروءة فعلًا لقسم «المسلم الجديد»؛ تُستخدم في اختبار الحراسة فقط ولا تُعرض داخل التطبيق. الأحاديث من sunnah.com (صحيح البخاري وصحيح مسلم بترقيم عبد الباقي)، والتفسير من تفسير ابن كثير عبر altafsir.com، وفتاوى دار الإفتاء المصرية من صفحاتها الرسمية dar-alifta.org، وآيات القرآن من مصحف التطبيق الموثق (quran-data.json).",
  "sources": sources_json,
}
facts_out = {
  "note": "كل ادعاء في فصول دروس «المسلم الجديد» مقرون بعبارة حرفية من المصدر المقروء الذي يثبته. الاختبار يتحقق من الاثنين.",
  "sourceKeys": {t["id"]: t["sourceKeys"] for t in TOPICS},
  "topics": {t["id"]: t["facts"] for t in TOPICS},
}
open(os.path.join(ROOT,'data/source/new-muslim-sources.json'),'w',encoding='utf-8').write(json.dumps(src_out, ensure_ascii=False, indent=1))
open(os.path.join(ROOT,'data/source/new-muslim-facts.json'),'w',encoding='utf-8').write(json.dumps(facts_out, ensure_ascii=False, indent=1))

lines = []
lines.append('import type { FamilyTopic } from "./family-parents-data";')
lines.append('')
lines.append('// قسم «المسلم الجديد»: طريق متدرج من أول الشهادة إلى الاستفتاء،')
lines.append('// كل موضوع درس كامل من ثلاثة فصول على الأقل، والمصادر تُكتب في أسفل كل درس بخط صغير.')
lines.append('// يُولَّد من scripts/build_new_muslim.py؛ التعديل يكون في scripts/nm/ ثم إعادة التوليد.')
lines.append('export const NEW_MUSLIM_TOPICS: FamilyTopic[] = [')
for t in TOPICS:
    lines.append('  {')
    lines.append(f'    id: {ts(t["id"])},')
    lines.append(f'    title: {ts(t["title"])},')
    lines.append(f'    icon: {ts(t["icon"])},')
    lines.append(f'    plainLesson: {{ text: {ts(t["plain"])} }},')
    lines.append(f'    lesson: {{ text: {ts(t["text"])}, reference: {ts(t["reference"])} }},')
    lines.append('    items: [],')
    lines.append('    lecture: {')
    lines.append(f'      intro: {ts(t["intro"])},')
    lines.append('      chapters: [')
    for c in t['chapters']:
        lines.append('        {')
        lines.append(f'          title: {ts(c["title"])},')
        lines.append(f'          icon: {ts(c["icon"])},')
        lines.append('          paragraphs: [')
        for p in c['paragraphs']:
            lines.append(f'            {ts(p)},')
        lines.append('          ],')
        lines.append('        },')
    lines.append('      ],')
    lines.append('      sources: [')
    for s in t['sources']:
        lines.append(f'        {ts(s)},')
    lines.append('      ],')
    lines.append('    },')
    lines.append('  },')
lines.append('];')
lines.append('')
open(os.path.join(ROOT,'lib/content/new-muslim-data.ts'),'w',encoding='utf-8').write('\n'.join(lines))

sections = '''import type { FamilySection } from "./family-data";
import { NEW_MUSLIM_TOPICS } from "./new-muslim-data";

// قسم واحد للمسلم الجديد: ثلاثة عشر درسًا مرتبة كطريق من الشهادة إلى الاستفتاء.
export const NEW_MUSLIM_SECTIONS: FamilySection[] = [
  {
    id: "new-muslim",
    title: "المسلم الجديد",
    description: "أول خطوات في الإسلام: معنى الشهادتين ونطقها، الوضوء والصلاة، الأركان الخمسة، الطهارة والصيام، الأهل والتعلم، الأسئلة المستحية والأخطاء الشائعة والاستفتاء.",
    topics: NEW_MUSLIM_TOPICS,
  },
];
'''
open(os.path.join(ROOT,'lib/content/new-muslim-sections.ts'),'w',encoding='utf-8').write(sections)

app = '''import { SectionBrowser } from "@/components/section-browser";
import { NEW_MUSLIM_SECTIONS } from "@/lib/content/new-muslim-sections";

export default function NewMuslimScreen() {
  return (
    <SectionBrowser
      sections={NEW_MUSLIM_SECTIONS}
      title="المسلم الجديد"
      subtitle="أول خطوات في الإسلام: دروس مرتبة كطريق من الشهادة إلى الاستفتاء، من مصادر مسماة."
      footer="مادة تعليمية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
'''
open(os.path.join(ROOT,'app/new-muslim.tsx'),'w',encoding='utf-8').write(app)
print('emitted data + sections + screen')
