import type { APIRoute } from 'astro';
import { getArticles, getOverviews } from '../../lib/articles';
import { getProjects } from '../../lib/projects';
import type { SearchEntry } from '../../lib/search';
import { getDictionary, LOCALES, type Locale } from '../../i18n';

export function getStaticPaths() {
  return LOCALES.map(lang => ({ params: { lang } }));
}

function plainText(markdown: string) {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/<\/?[a-z][a-z0-9-]*(?:\s[^<>]*)?\s*\/?>/gi, ' ')
    .replace(/^\s*```[^\n]*$/gm, ' ')
    .replace(/^#+\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async ({ params }) => {
  const lang = (params.lang === 'en' ? 'en' : 'zh') as Locale;
  const t = getDictionary(lang);
  const labels = {
    home: t.common.home,
    docs: t.searchIndex.pages.docs,
    travel: t.searchIndex.pages.travel,
    projects: t.searchIndex.pages.projects,
    sponsor: t.searchIndex.pages.sponsor,
    about: t.searchIndex.pages.about,
  };
  const entries: SearchEntry[] = Object.entries(labels).map(([key, title]) => ({
    title,
    href: key === 'home' ? `/${lang}/` : `/${lang}/${key}/`,
    group: t.searchIndex.groupPage,
    description: '',
    body: key === 'sponsor' ? t.searchIndex.sponsorKeywords : '',
  }));
  const [articles, overviews] = await Promise.all([getArticles(lang), getOverviews(lang)]);
  const byHref = new Map(overviews.map(overview => [overview.href, overview]));
  const categories = new Set<string>();
  for (const article of articles) {
    const sectionTitle = labels[article.section];
    const categoryHref = `/${lang}/${article.section}/${article.category}/`;
    if (!categories.has(categoryHref)) {
      const overview = byHref.get(categoryHref);
      entries.push({
        title: article.categoryTitle,
        group: sectionTitle,
        description: plainText(overview?.description ?? ''),
        body: plainText(overview?.body ?? ''),
        href: categoryHref,
      });
      categories.add(categoryHref);
    }
    entries.push({
      title: article.title,
      group: `${sectionTitle} / ${article.categoryTitle}`,
      description: plainText(article.description),
      body: plainText(article.body),
      href: article.href,
    });
  }
  for (const project of getProjects(lang)) {
    entries.push({
      title: project.name,
      group: labels.projects,
      description: project.description,
      body: [project.framework, project.category, ...(project.components ?? []).map(component => `${component.name} ${component.framework}`)].join(' '),
      href: project.href,
    });
  }
  return Response.json(entries);
};
