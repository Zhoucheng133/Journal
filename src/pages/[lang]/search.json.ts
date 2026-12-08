import type { APIRoute } from 'astro';
import { getArticles, getOverviews } from '../../lib/articles';
import { getProjects } from '../../lib/projects';
import type { SearchEntry } from '../../lib/search';

export function getStaticPaths() {
  return ['zh', 'en'].map(lang => ({ params: { lang } }));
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
  const lang = params.lang === 'en' ? 'en' : 'zh';
  const zh = lang === 'zh';
  const labels = {
    home: zh ? '首页' : 'Home',
    docs: zh ? '开发文档' : 'Development docs',
    travel: zh ? '游记' : 'Travel journals',
    projects: zh ? '开发项目' : 'Projects',
    sponsor: zh ? '赞助' : 'Sponsor',
  };
  const entries: SearchEntry[] = Object.entries(labels).map(([key, title]) => ({
    title,
    href: key === 'home' ? `/${lang}/` : `/${lang}/${key}/`,
    group: zh ? '页面' : 'Page',
    description: '',
    body: key === 'sponsor' ? 'Buy Me a Coffee WeChat Pay Alipay credit card 微信 支付宝 信用卡 donate' : '',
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
