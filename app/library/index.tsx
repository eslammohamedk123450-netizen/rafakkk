import { Redirect } from "expo-router";

// المكتبة والأحاديث منطقة واحدة اسمها «مكتبة الأحاديث»؛ هذا المسار القديم يحوّل إليها.
export default function LibraryIndexScreen() {
  return <Redirect href="/hadith" />;
}
