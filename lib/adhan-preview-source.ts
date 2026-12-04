// مصدر صوت الأذان المضمّن على الويب فقط. نسخة أندرويد (.native.ts) تُرجع null
// حتى لا يدخل الملف الحزمة مرتين: مرة لمورد الإشعار ومرة لأصول Metro.
import type { AudioSource } from "expo-audio";

const bundled: AudioSource | null = require("@/assets/sounds/adhan_1.mp3");

export default bundled;
