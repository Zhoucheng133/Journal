import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'zh' | 'en';
export type Section = 'docs' | 'travel';

const categories: Record<string, readonly [string, string]> = {
  flutter: ['Flutter', 'Flutter'],
  css: ['CSS', 'CSS'],
  javascript: ['JavaScript', 'JavaScript'],
  vue: ['Vue', 'Vue'],
  react: ['React', 'React'],
  docker: ['Docker', 'Docker'],
  tauri: ['Tauri', 'Tauri'],
  other: ['其它工具', 'Other tools'],
  hongkong: ['香港', 'Hong Kong'],
  macao: ['澳门', 'Macao'],
  tokyo: ['东京', 'Tokyo'],
  osaka: ['关西', 'Kansai'],
};

export interface Article {
  entry: CollectionEntry<'articles'>;
  section: Section;
  category: string;
  categoryTitle: string;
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
  const categoryOrder = Object.keys(categories);
  return entries.map((entry): Article => {
    const [, section, category, slug] = entry.id.split('/') as [Lang, Section, string, string];
    const body = entry.body ?? '';
    const { title, order, legacy } = entry.data;
    const base = '/' + [lang, section, category].join('/') + '/';
    return {
      entry, section, category, slug, title, order, body, legacy,
      categoryTitle: categories[category]?.[lang === 'zh' ? 0 : 1] ?? category,
      href: slug === 'overview' ? base : base + slug + '/',
      description: entry.data.description ?? summarize(body, title),
      image: body.match(/!\[[^\]]*\]\((\/media\/articles\/[^)]+)\)/)?.[1],
    };
  }).sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category) || a.order - b.order || a.title.localeCompare(b.title, lang));
}

export async function getArticles(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug !== 'overview');
}

export async function getOverviews(lang: Lang) {
  return (await entriesFor(lang)).filter(article => article.slug === 'overview');
}
