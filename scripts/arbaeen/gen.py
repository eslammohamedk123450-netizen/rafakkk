import json,glob,importlib.util,os
d=os.path.dirname(os.path.abspath(__file__))
items=[]
for f in sorted(glob.glob(d+"/a_*.py")):
    sp=importlib.util.spec_from_file_location("m",f);m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m);items+=m.A
items.sort(key=lambda x:x["n"])
AR="٠١٢٣٤٥٦٧٨٩"
ar=lambda n:"".join(AR[int(c)] for c in str(n))
J=lambda v:json.dumps(v,ensure_ascii=False)
out=["// دروس الأربعين النووية بشرح مبسط. نصوص الأحاديث في مكتبة الحديث (قسم الأربعين النووية) ولا تتكرر هنا.","// تُولَّد بـ scripts/arbaeen/gen.py من ملفات a_*.py","import type { FamilyTopic } from \"./family-parents-data\";","","export const ARBAEEN_TOPICS: FamilyTopic[] = ["]
for it in items:
    n=it["n"]
    plain=it["chapters"][0][2][0]
    chs=[dict(title=c[0],icon=c[1],paragraphs=c[2]) for c in it["chapters"]]
    topic=dict(id=f"arbaeen-{n}",title=it["title"],icon=it["icon"],plainLesson=dict(text=plain),lesson=dict(text="",reference="المصادر في أسفل الدرس"),items=[],
      lecture=dict(intro=it["intro"],chapters=chs,sources=["شرح الأربعين النووية لابن دقيق العيد، وشرح النووي على صحيح مسلم.",f"الأربعون النووية: الحديث {ar(n)}."]))
    out.append("  "+J(topic)+",")
out.append("];")
open(os.path.join(d,"../../lib/content/arbaeen-data.ts"),"w",encoding="utf-8").write("\n".join(out)+"\n")
print(len(items))
