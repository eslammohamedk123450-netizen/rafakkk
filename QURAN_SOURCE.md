# مصدر نص المصحف المضمّن

يستخدم قارئ Suly نصًا بالرسم العثماني من **Tanzil Quran Text** (الإصدار 1.1) وبيانات السور والصفحات من **Quran Metadata** (الإصدار 1.0). البيانات مضمنة داخل التطبيق كي يعمل القارئ دون اتصال.

يرخّص Tanzil توزيع نسخ حرفية من النص، ويمنع تغيير نصه. يتيح استخدامه في التطبيقات بشرط توضيح المصدر وإضافة رابط إلى Tanzil. يحتفظ المشروع بملف النص الأصلي كما نُزّل، ويُنشئ منه ملفًا منظّمًا للقارئ مع إبقاء نص كل آية كما هو وإضافة الإسناد والترخيص إلى البيانات الناتجة.

الإسناد المطلوب داخل التطبيق ونسخ البيانات:

> Tanzil Quran Text. Copyright (C) 2007–2026 Tanzil Project. License: Creative Commons Attribution 3.0. This Quran text is carefully produced, highly verified and continuously monitored by specialists in the Tanzil Project. Source: https://tanzil.net/ . The Quran text must not be changed.

المصادر الرسمية:

- نص القرآن والتنزيل: https://tanzil.net/download/
- شروط الترخيص: https://tanzil.net/docs/text_license
- توثيق بيانات القرآن والصفحات: https://tanzil.net/docs/Quran_Metadata
- ملف بيانات السور والصفحات: https://tanzil.net/res/text/metadata/quran-data.xml

## مصدر معاني الكلمات الغريبة

معاني الكلمات في المصحف مأخوذة حرفيًا من كتابين في غريب القرآن، عبر بيانات «الموسوعة القرآنية» (https://quranpedia.net، الإصدار 2026-11-28): «السراج في بيان غريب القرآن» لمحمد بن عبد العزيز الخضيري أولًا، ثم «كلمات القرآن» لحسنين محمد مخلوف لما لم يغطه الأول. الأرشيف في `data/source/gharib-quranpedia.json`، ويبنيه `scripts/build_gharib.py` إلى `assets/quran/gharib.json`. لا يُدرج مدخل لا تطابق عبارته كلمات الآية.

عند الضغط على «مزيد من التفصيل» في بطاقة الكلمة تظهر معانٍ تراثية منقولة حرفيًا من «تذكرة الأريب في تفسير الغريب» لابن الجوزي ثم «التبيان في تفسير غريب القرآن» لابن الهائم، عبر «الموسوعة القرآنية» (https://quranpedia.net، الإصدار 2026-11-28). الأرشيف في `data/source/gharib-trad-quranpedia.json` والناتج في `assets/quran/gharib-trad.json` ويُبنى بـ `scripts/build_gharib_trad.py`.
