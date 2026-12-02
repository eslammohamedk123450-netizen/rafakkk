# مكتبات جديدة (تصل المستخدمين كحزم محتوى فقط)

لإضافة مكتبة جديدة كليًا دون إصدار APK: أضف ملف `<id>.json` هنا بالشكل:

```json
{
  "id": "my-library",
  "kind": "sections",
  "title": "عنوان المكتبة",
  "subtitle": "وصف قصير",
  "footer": "تنبيه اختياري",
  "activeFrom": "2027-03-01",
  "activeUntil": "2027-03-31",
  "data": [ { "id": "s1", "title": "...", "description": "...", "topics": [ /* FamilyTopic[] */ ] } ]
}
```

- `kind: "sections"` يعرضه `SectionBrowser` نفسه، وبنية `data` هي `FamilySection[]`.
- رقم الإصدار تلقائي: بعد أي تعديل شغّل `npx tsx scripts/build-content-packs.ts` ليرتفع في `lib/content-packs/lock.json` (يفشل الاختبار إن نسيت).
- لا يجوز أن يطابق `id` اسم شاشة موجودة.
- `activeFrom/activeUntil` اختياريان للمحتوى الموسمي (تاريخ ميلادي YYYY-MM-DD).
- يمر الملف بنفس بوابة الجودة: بنية سليمة، لا حروف لاتينية ظاهرة، ويُنشر مع موقع Pages.
