import site from '../data/site.json';

/** Supported locales. The list itself lives in `src/data/site.json`. */
export type Locale = 'zh' | 'en';

export const LOCALES = site.language as Locale[];
export const DEFAULT_LOCALE: Locale = 'zh';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string }> = {
  zh: { label: '简体中文', short: '中文', htmlLang: 'zh-CN' },
  en: { label: 'English', short: 'EN', htmlLang: 'en' },
};
