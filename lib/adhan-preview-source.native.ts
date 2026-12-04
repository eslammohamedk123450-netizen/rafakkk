// أندرويد: الصوت المضمّن يبقى موردًا واحدًا في res/raw يقرأه المسار الأصلي،
// فلا حاجة لنسخة أصول ثانية داخل الحزمة.
import type { AudioSource } from "expo-audio";

const bundled: AudioSource | null = null;

export default bundled;
