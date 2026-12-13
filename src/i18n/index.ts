import de from './de';
import en from './en';
import ru from './ru';
import uk from './uk';
import type { Dict, Lang } from './types';

export type { Dict, Lang };
export const LANGS: Lang[] = ['de', 'en', 'ru', 'uk'];
export const DEFAULT_LANG: Lang = 'de';
export const dicts: Record<Lang, Dict> = { de, en, ru, uk };
export const LANG_SHORT: Record<Lang, string> = { de: 'DE', en: 'EN', ru: 'RU', uk: 'UA' };

const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

/** Root URL of a language version, e.g. /portfolio/ or /portfolio/en/ */
export function langRoot(lang: Lang): string {
  return lang === DEFAULT_LANG ? base : `${base}${lang}/`;
}
export function pageUrl(lang: Lang, path = ''): string {
  return langRoot(lang) + path;
}
