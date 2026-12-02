# English version (language switch)

Settings > Language (العربية / English). Saved under `rafeeq.language` (AsyncStorage on APK, AsyncStorage + localStorage on web/PWA). Changing it remounts the app, sets `<html lang dir>` on web, and flips layout RTL <-> LTR.

## UI strings
- `lib/i18n/ui-ar.ts` holds ids and Arabic text. `lib/i18n/ui-en.ts` must hold the same ids (TypeScript enforces it).
- Use `t("tab.home")` or `const { t } = useLanguage()`. Params: `t("x", { n: 3 })` for `{n}` in text.
- Id style: `screen.thing` (e.g. `settings.language`). Do not reuse Arabic text as a key.

## Direction (never hardcode)
Use helpers from `@/lib/i18n` instead of literals: `rowDir()` for `flexDirection: "row-reverse"`, `startAlign()` for `textAlign: "right"`, `writingDir()`, `startItems()` for `alignItems: "flex-end"` meant as "start", `backArrow()`, `forwardChevron()`. Call them inside components/render, not in module-level constants.

## Content (stories, adhkar, hadith, ...)
- English lives in `lib/content/en/<same file name as the Arabic file>.ts`.
- Export `EN: Record<string, DeepPartial<Item>>`, keyed by the Arabic item's `id`, same field names. Nested items with an `id` are looked up in the same map; arrays without ids must have the same length as the Arabic array or they are ignored.
- Read through the helper: `localize(ITEMS, EN)` / `localizeItem(item, EN)` from `@/lib/i18n/localize` (current language is used by default). Missing item, missing field or empty string falls back to Arabic automatically.
- Add the file to the screen by wrapping its data: `const items = useMemo(() => localize(ITEMS, EN), [lang])` with `lang` from `useLanguage()`.
- Rules: use only sources actually read. Quran: Pickthall (public domain), hadith: sunnah.com English, name the translation in each file header. Source labels stay recognizable (e.g. "Sahih Muslim 2723"). No faces in images.
- Keep Arabic-only tests untouched: they check the Arabic files; English files are separate.
