import { getCollection, type CollectionEntry } from 'astro:content';
import { devCategories, getDevCategory, getTravelDay, getTravelDestination, travelDestinations } from '../data';
import type { Locale } from '../i18n/config';

export type Lang = Locale;
export type Section = 'docs' | 'travel';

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
}

function summarize(body: string, title: string): string {
  const lines = body.replace(/^[ \t]*```[\s\S]*?^[ \t]*```.*$/gm, '').split('\n');
  const line = lines.find(line => /^[^\s#<|!>`*\[-]/.test(line)) ?? lines.find(line => /^#+ /.test(line)) ?? title;
  const text = line.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`#~]/g, '').trim();
  return text.length > 140 ? text.slice(0, 137) + '…' : text;
}

async function entriesFor(lang: Lang) {
  const entries = await getCollection('articles', ({ id }) => {
    if (!id.startsWith(lang + '/')) return false;
    const section = id.split('/')[1];
    return section === 'docs' || section === 'travel';
  });
  const categoryOrder = [
    ...devCategories.map(category => category.path.split('/').pop()!),
    ...travelDestinations.map(destination => destination.slug),
  ];
  const rank = (category: string) => {
    const index = categoryOrder.indexOf(category);
    return index === -1 ? categoryOrder.length : index;
  };
  return entries.map((entry): Article => {
    const [, section, category, slug] = entry.id.split('/') as [Lang, Section, string, string];
    const body = entry.body ?? '';
    const { order } = entry.data;
    const destination = section === 'travel' ? getTravelDestination(category) : undefined;
    const day = section === 'travel' ? getTravelDay(category, slug) : undefined;
    const title = day?.title[lang] ?? entry.data.title;
    const base = '/' + [lang, section, category].join('/') + '/';
    return {
      entry, section, category, slug, title, order, body,
      categoryTitle: destination?.title[lang] ?? getDevCategory(section, category)?.[lang] ?? category,
      country: destination?.country[lang],
      href: slug === 'overview' ? base : base + slug + '/',
      description: entry.data.description ?? summarize(body, title),
      image: day?.cover ?? body.match(/!\[[^\]]*\]\((\/content\/[^)]+)\)/)?.[1],
    };
  }).sort((a, b) => rank(a.category) - rank(b.category) || a.order - b.order || a.title.localeCompare(b.title, lang));
}

export async function getArticles(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug !== 'overview');
}

export async function getOverviews(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug === 'overview');
}
