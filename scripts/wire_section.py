#!/usr/bin/env python3
"""يربط قسمًا مولَّدًا بالتطبيق: python3 scripts/wire_section.py <slug> <EXPORT> <العنوان> <الوصف> <أيقونة>
ينشئ app/<slug>.tsx ويضيف إدخال explore وفهرس البحث وسطر الاختبار العام."""
import re, sys
slug, exp, title, sub, icon = sys.argv[1:6]
open(f"app/{slug}.tsx", "w", encoding="utf-8").write(f'''import {{ SectionBrowser }} from "@/components/section-browser";
import {{ {exp}_SECTIONS }} from "@/lib/content/{slug}-data";

export default function {''.join(w.capitalize() for w in slug.split('-'))}Screen() {{
  return (
    <SectionBrowser
      sections={{{exp}_SECTIONS}}
      title="{title}"
      subtitle="{sub}"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}}
''')
p = "app/(tabs)/explore.tsx"; s = open(p, encoding="utf-8").read()
if f'route: "/{slug}"' not in s:
    k = '"/prophets-duas" },\n'; i = s.index(k) + len(k)
    s = s[:i] + f'    {{ title: "{title}", subtitle: "{sub}", icon: "{icon}", route: "/{slug}" }},\n' + s[i:]
    open(p, "w", encoding="utf-8").write(s)
p = "lib/search/index.ts"; s = open(p, encoding="utf-8").read()
if f'"/{slug}"' not in s:
    s = s.replace('  { route: "/tongue", sections: TONGUE_SECTIONS },\n', f'  {{ route: "/tongue", sections: TONGUE_SECTIONS }},\n  {{ route: "/{slug}", sections: {exp}_SECTIONS }},\n')
    s = re.sub(r'(import \{ TONGUE_SECTIONS \}[^\n]*\n)', rf'\1import {{ {exp}_SECTIONS }} from "../content/{slug}-data";\n', s)
    open(p, "w", encoding="utf-8").write(s)
p = "tests/tafsir-sections.test.ts"; s = open(p, encoding="utf-8").read()
if f'"{slug}"' not in s:
    s = s.replace("// IMPORTS\n", f'import {{ {exp}_SECTIONS }} from "../lib/content/{slug}-data";\n// IMPORTS\n')
    s = s.replace("  // ENTRIES\n", f'  {{ slug: "{slug}", sections: {exp}_SECTIONS }},\n  // ENTRIES\n')
    open(p, "w", encoding="utf-8").write(s)
