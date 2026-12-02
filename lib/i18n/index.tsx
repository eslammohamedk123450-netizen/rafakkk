import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Platform } from "react-native";
import { getLang, LANGUAGE_KEY, setCurrentLang, t, translate, type Lang } from "./core";

export * from "./core";

// Web: read the saved language synchronously so the first paint is already in the right language/direction.
if (Platform.OS === "web" && typeof window !== "undefined") {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    if (saved === "en" || saved === "ar") setCurrentLang(saved);
  } catch {
    /* storage blocked */
  }
}

type Ctx = { lang: Lang; rtl: boolean; setLang: (lang: Lang) => void; t: typeof t };
const LanguageContext = createContext<Ctx | null>(null);

function applyToDocument(lang: Lang) {
  if (Platform.OS !== "web" || typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar" ? "رفيق" : "Rafeeq";
  try {
    window.localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    /* storage blocked */
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getLang());

  useEffect(() => {
    applyToDocument(getLang());
    // APK: AsyncStorage is async, so the saved language arrives after the first render.
    AsyncStorage.getItem(LANGUAGE_KEY)
      .then((saved) => {
        if ((saved === "en" || saved === "ar") && saved !== getLang()) {
          setCurrentLang(saved);
          setLangState(saved);
          applyToDocument(saved);
        }
      })
      .catch(() => undefined);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setCurrentLang(next);
    setLangState(next);
    applyToDocument(next);
    AsyncStorage.setItem(LANGUAGE_KEY, next).catch(() => undefined);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, rtl: lang === "ar", setLang, t: (key, params) => translate(lang, key, params) }),
    [lang, setLang],
  );
  // key={lang} remounts the tree so every style helper re-reads the new direction.
  return (
    <LanguageContext.Provider value={value}>
      <Fragment key={lang}>{children}</Fragment>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
