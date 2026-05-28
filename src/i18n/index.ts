import es from "./es.json";
import en from "./en.json";
import ca from "./ca.json";
import it from "./it.json";
import ptPT from "./pt-PT.json";
import fr from "./fr.json";
import de from "./de.json";

export const DEFAULT_LOCALE = "es" as const;

export const LOCALES = ["es", "en", "ca", "it", "pt-PT", "fr", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  es: "Español",
  en: "English",
  ca: "Català",
  it: "Italiano",
  "pt-PT": "Português",
  fr: "Français",
  de: "Deutsch"
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  es: "🇪🇸",
  en: "🇬🇧",
  ca: "🇪🇸",
  it: "🇮🇹",
  "pt-PT": "🇵🇹",
  fr: "🇫🇷",
  de: "🇩🇪"
};

const translations = {
  es,
  en,
  ca,
  it,
  "pt-PT": ptPT,
  fr,
  de
} as const satisfies Record<Locale, unknown>;

export type Translation = typeof es;

export function getTranslation(locale: Locale): Translation {
  return translations[locale] as Translation;
}

/**
 * Base path under which the Soono micro-site is served (the rest of the
 * domain is reserved for the dmartintech landing and other future projects).
 */
export const SOONO_BASE = "/soono";

/**
 * Returns the URL prefix for a given locale. The default locale has no prefix.
 */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/**
 * Builds an absolute path for a given locale + path under the Soono sub-site.
 */
export function localizedHref(locale: Locale, path = "/"): string {
  const prefix = localePrefix(locale);
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const final = `${SOONO_BASE}${prefix}${cleanPath}`.replace(/\/+$/, "");
  return final === "" ? "/" : final;
}

/**
 * Extracts the locale from a URL pathname. Returns DEFAULT_LOCALE if no
 * locale segment is present.
 */
export function detectLocale(pathname: string): Locale {
  const stripped = pathname.startsWith(SOONO_BASE)
    ? pathname.slice(SOONO_BASE.length)
    : pathname;
  const segments = stripped.split("/").filter(Boolean);
  const first = segments[0];
  if (first && (LOCALES as readonly string[]).includes(first)) {
    return first as Locale;
  }
  return DEFAULT_LOCALE;
}
