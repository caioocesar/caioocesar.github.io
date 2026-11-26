export const languages = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  pt: { label: 'Português (Brasil)', short: 'PT', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

/** Detects the language from a pathname. English lives at the root, Portuguese under /pt/. */
export function getLang(pathname: string): Lang {
  return pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';
}

/** Strips the language prefix, returning a path that always starts and ends with "/". */
export function stripLang(pathname: string): string {
  const path = pathname.replace(/^\/pt(?=\/|$)/, '') || '/';
  return path.endsWith('/') ? path : `${path}/`;
}

/** Builds the URL of a language-neutral path (e.g. "/open-source/") for a language. */
export function localize(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/pt${clean}`;
}

/** The same page in another language. Every page in this site exists in both languages. */
export function switchLang(pathname: string, to: Lang): string {
  return localize(stripLang(pathname), to);
}

export function formatDate(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleDateString(languages[lang].htmlLang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
