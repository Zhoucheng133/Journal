import { zh, type Dictionary } from './zh';
import { en } from './en';
import { DEFAULT_LOCALE, type Locale } from './config';

export type { Dictionary } from './zh';
export { LOCALES, DEFAULT_LOCALE, localeMeta } from './config';
export type { Locale } from './config';

const dictionaries: Record<Locale, Dictionary> = { zh, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}
