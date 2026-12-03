export type Lang = "en" | "el";

export const LANG_COOKIE = "studyai-lang";
export const DEFAULT_LANG: Lang = "el";

export function normalizeLang(value?: string | null): Lang {
  return value === "en" ? "en" : "el";
}
