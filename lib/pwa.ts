import Constants from "expo-constants";
import { Platform } from "react-native";

// تثبيت التطبيق على الويب: ملف الوصف وخدمة العمل دون إنترنت وزر التثبيت. لا يعمل إلا في المتصفح.
type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

let deferred: InstallPrompt | null = null;
let started = false;
const listeners = new Set<() => void>();

export const PWA_BASE = "/";
export const SITE_URL = "https://rafeeq.suly.cloud/";

function notify() {
  listeners.forEach((fn) => fn());
}

function addTag(tag: string, attrs: Record<string, string>) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  document.head.appendChild(el);
}

export function startPwa(): void {
  if (Platform.OS !== "web" || typeof window === "undefined" || started) return;
  started = true;
  // lang/dir are managed by LanguageProvider (lib/i18n)
  if (!document.querySelector('link[rel="manifest"]')) {
    addTag("link", { rel: "manifest", href: PWA_BASE + "manifest.webmanifest" });
    addTag("meta", { name: "theme-color", content: "#213D33" });
    addTag("meta", { name: "mobile-web-app-capable", content: "yes" });
    addTag("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
    addTag("meta", { name: "apple-mobile-web-app-status-bar-style", content: "default" });
    addTag("meta", { name: "apple-mobile-web-app-title", content: "Rafeeq Al-Darb" });
    addTag("link", { rel: "apple-touch-icon", href: PWA_BASE + "icons/apple-touch-icon.png" });
    addTag("link", { rel: "icon", href: PWA_BASE + "favicon.ico", sizes: "any" });
    addTag("link", { rel: "icon", type: "image/png", sizes: "48x48", href: PWA_BASE + "icons/favicon-48.png" });
    addTag("link", { rel: "canonical", href: SITE_URL });
    addTag("meta", { property: "og:url", content: SITE_URL });
    addTag("meta", { property: "og:type", content: "website" });
    addTag("meta", { property: "og:title", content: "Rafeeq Al-Darb" });
    addTag("meta", { property: "og:image", content: SITE_URL + "icons/og-image.png" });
  }
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event as InstallPrompt;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    notify();
  });
  if ("serviceWorker" in navigator) {
    // بصمة البناء تُمرَّر في عنوان عامل الخدمة ليأخذ اسم الكاش قيمتها، فيتجدد المحتوى مع كل نشر.
    const swBuild =
      ((Constants.expoConfig?.extra as Record<string, string | undefined> | undefined)?.buildSha ?? "") ||
      Constants.expoConfig?.version ||
      "dev";
    const register = () => void navigator.serviceWorker.register(PWA_BASE + "sw.js?v=" + swBuild, { scope: PWA_BASE }).catch(() => undefined);
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register);
  }
}

export function canInstall(): boolean {
  return deferred !== null;
}

export function isStandalone(): boolean {
  if (Platform.OS !== "web" || typeof window === "undefined") return false;
  return window.matchMedia?.("(display-mode: standalone)").matches === true || (navigator as unknown as { standalone?: boolean }).standalone === true;
}

export function isIosBrowser(): boolean {
  if (Platform.OS !== "web" || typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export async function promptInstall(): Promise<void> {
  if (!deferred) return;
  await deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  notify();
}

export function subscribeInstall(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
