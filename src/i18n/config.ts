import type { Locale } from "./dictionaries";

/** Enable this flag to restore Russian routes and the language switcher. */
export const RUSSIAN_ENABLED = false;
export const LOCALES: readonly Locale[] = RUSSIAN_ENABLED ? ["en", "ru"] : ["en"];
/** English is served without a public URL prefix. */
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

/** "/en/collection" → "/collection", "/en" → "/". */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(en|ru)(?=\/|$)/);
  if (!match) return pathname || "/";
  return pathname.slice(match[0].length) || "/";
}

/** Adds a locale prefix unless the locale is the default. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/")) return path;
  const base = stripLocale(path);
  if (locale === DEFAULT_LOCALE) return base;
  return base === "/" ? `/${locale}` : `/${locale}${base}`;
}
