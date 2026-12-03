import { cookies } from "next/headers";
import { DEFAULT_LANG, LANG_COOKIE, normalizeLang, type Lang } from "./config";

/** Reads the language cookie on the server. Greek is the default. */
export async function getLang(): Promise<Lang> {
  const store = await cookies();
  return normalizeLang(store.get(LANG_COOKIE)?.value ?? DEFAULT_LANG);
}
