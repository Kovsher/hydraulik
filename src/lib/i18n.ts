export const locales = ["pl", "ru", "uk", "en"] as const;
export type Lang = (typeof locales)[number];
export type Tx = Record<Lang, string>;

export const defaultLang: Lang = "pl";
export const LANG_COOKIE = "hw_lang";
export const isLang = (v: unknown): v is Lang => typeof v === "string" && (locales as readonly string[]).includes(v);

/** Short labels in the switcher. Ukrainian shows as UA, the way people look for it. */
export const langLabel: Record<Lang, string> = { pl: "PL", ru: "RU", uk: "UA", en: "EN" };
export const langName: Record<Lang, string> = { pl: "Polski", ru: "Русский", uk: "Українська", en: "English" };
export const ogLocale: Record<Lang, string> = { pl: "pl_PL", ru: "ru_RU", uk: "uk_UA", en: "en_GB" };

/** Build a translated string: L(pl, ru, uk, en). */
export const L = (pl: string, ru: string, uk: string, en: string): Tx => ({ pl, ru, uk, en });

/** Path inside the current language: href(lang, "/works") → "/pl/works". */
export const href = (lang: Lang, path = "") => `/${lang}${path === "/" ? "" : path}`;

/** Swap the language prefix of a pathname, keeping the rest. */
export const switchPath = (pathname: string, to: Lang) => {
  const parts = pathname.split("/");
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
};
