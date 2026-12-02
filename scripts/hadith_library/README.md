بناء مكتبة الأحاديث: ينزّل الطبعات العربية الستة من hadith-api (ara-bukhari وغيرها) إلى /tmp/ed ثم `python3 gen.py` من هذا المجلد.
يكتب data/source/hadith-library-hadith.json وlib/content/hadith-library.generated.ts. الأرقام: بخاري وغيره بـ hadithnumber، ومسلم بالرقم المعياري (arabicnumber).
