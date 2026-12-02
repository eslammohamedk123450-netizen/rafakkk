// خدمة العمل دون إنترنت: تحفظ الصفحة وملفاتها عند أول زيارة، وتفتحها من الذاكرة عند انقطاع الاتصال.
// اسم الكاش مربوط ببصمة البناء (?v= تأتي من شفرة التسجيل في lib/pwa.ts) حتى يحل التحديث محتواه الجديد فورًا
// ويُحذف الكاش القديم عند التفعيل، بدل اسم ثابت يُبقي نسخة قديمة بعد كل نشر.
const BUILD = new URL(self.location.href).searchParams.get("v") || "dev";
const CACHE = "rafeeq-pwa-" + BUILD;
const BASE = new URL("./", self.location).pathname;
const STATIC_ASSETS = [
  "manifest.webmanifest",
  "favicon.ico",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-48.png",
].map((p) => BASE + p);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(STATIC_ASSETS.map((u) => cache.add(u).catch(() => undefined)));
    const res = await fetch(BASE, { cache: "reload" });
    const html = await res.clone().text();
    await cache.put(BASE, res);
    const urls = new Set();
    for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const u = new URL(m[1], self.location.origin + BASE);
      if (u.origin === self.location.origin) urls.add(u.pathname);
    }
    await Promise.all([...urls].map((u) => cache.add(u).catch(() => undefined)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // طلبات Range (تقديم الصوت وإرجاعه) تمر إلى الشبكة مباشرة: لا تُعترض ولا تُخبأ،
  // فالاستجابة الجزئية (206) لا تصلح للتخبئة واعتراضها يكسر التشغيل.
  if (req.method !== "GET" || req.headers.has("range") || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh.ok) (await caches.open(CACHE)).put(BASE, fresh.clone());
        return fresh;
      } catch {
        return (await caches.match(BASE)) || Response.error();
      }
    })());
    return;
  }
  // حزم المحتوى (/content/) والواجهة (/api/) تتغير دون نشر جديد للتطبيق: الشبكة أولًا والكاش عند انقطاع الاتصال فقط،
  // وإلا بقي manifest.json القديم محفوظًا حتى النشر التالي فلا يصل المحتوى الجديد.
  if (url.pathname.startsWith(BASE + "content/") || url.pathname.startsWith(BASE + "api/")) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh.ok) (await caches.open(CACHE)).put(req, fresh.clone());
        return fresh;
      } catch {
        return (await caches.match(req)) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh.ok) (await caches.open(CACHE)).put(req, fresh.clone());
      return fresh;
    } catch {
      return Response.error();
    }
  })());
});
