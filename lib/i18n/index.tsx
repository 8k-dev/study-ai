"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_LANG, LANG_COOKIE, normalizeLang, type Lang } from "./config";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Inline translation: `t("English copy", "Ελληνικό κείμενο")`. */
  t: (en: string, el: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLang = DEFAULT_LANG,
  children,
}: {
  initialLang?: Lang;
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(normalizeLang(initialLang));

  const setLang = useCallback((next: Lang) => {
    const value = normalizeLang(next);
    setLangState(value);
    try {
      document.cookie = `${LANG_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // Cookies may be unavailable; the in-memory language still applies.
    }
    try {
      window.localStorage.setItem(LANG_COOKIE, value);
    } catch {
      // localStorage is best-effort.
    }
    document.documentElement.lang = value;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (en, el) => (lang === "el" ? el : en),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return context;
}

export type { Lang };
