import { getCollection, type CollectionEntry } from 'astro:content';
import { getTravelDay, getTravelDestination, travelDestinations } from '../data/travel';

export type Lang = 'zh' | 'en';
export type Section = 'docs' | 'travel';

// Documentation category labels. Travel destinations live in `src/data/travel.ts`.
const categories: Record<string, readonly [string, string]> = {
  flutter: ['Flutter', 'Flutter'],
  css: ['CSS', 'CSS'],
  javascript: ['JavaScript', 'JavaScript'],
  vue: ['Vue', 'Vue'],
  react: ['React', 'React'],
  docker: ['Docker', 'Docker'],
  tauri: ['Tauri', 'Tauri'],
  other: ['其它工具', 'Other tools'],
};

export interface Article {
  entry: CollectionEntry<'articles'>;
  section: Section;
  category: string;
  categoryTitle: string;
  country?: string;
  title: string;
  order: number;
  slug: string;
  href: string;
  description: string;
  body: string;
  image?: string;
  legacy?: string;
}

function summarize(body: string, title: string): string {
  const lines = body.replace(/^[ \t]*```[\s\S]*?^[ \t]*```.*$/gm, '').split('\n');
  const line = lines.find(line => /^[^\s#<|!>`*\[-]/.test(line)) ?? lines.find(line => /^#+ /.test(line)) ?? title;
  const text = line.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`#~]/g, '').trim();
  return text.length > 140 ? text.slice(0, 137) + '…' : text;
}

async function entriesFor(lang: Lang) {
  const entries = await getCollection('articles', ({ id }) => id.startsWith(lang + '/'));
  const categoryOrder = [...Object.keys(categories), ...travelDestinations.map(destination => destination.slug)];
  const rank = (category: string) => {
    const index = categoryOrder.indexOf(category);
    return index === -1 ? categoryOrder.length : index;
  };
  return entries.map((entry): Article => {
    const [, section, category, slug] = entry.id.split('/') as [Lang, Section, string, string];
    const body = entry.body ?? '';
    const { order, legacy } = entry.data;
    const destination = section === 'travel' ? getTravelDestination(category) : undefined;
    const day = section === 'travel' ? getTravelDay(category, slug) : undefined;
    const title = day?.title[lang] ?? entry.data.title;
    const base = '/' + [lang, section, category].join('/') + '/';
    return {
      entry, section, category, slug, title, order, body, legacy,
      categoryTitle: destination?.title[lang] ?? categories[category]?.[lang === 'zh' ? 0 : 1] ?? category,
      country: destination?.country[lang],
      href: slug === 'overview' ? base : base + slug + '/',
      description: entry.data.description ?? summarize(body, title),
      image: day?.cover ?? body.match(/!\[[^\]]*\]\((\/media\/articles\/[^)]+)\)/)?.[1],
    };
  }).sort((a, b) => rank(a.category) - rank(b.category) || a.order - b.order || a.title.localeCompare(b.title, lang));
}

export async function getArticles(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug !== 'overview');
}

export async function getOverviews(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug === 'overview');
}
