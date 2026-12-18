import catalog from '../data/projects.json';
import type { Locale } from '../i18n/config';

export const projectCategories = ['application', 'service', 'script', 'deprecated'] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type Platform = 'd' | 'm' | 's';

interface CatalogProject {
  name: string;
  github: string;
  icon: string;
  msstore?: string;
  appstore?: string;
  language: string[];
  framework: string;
  platform: Platform[];
  deprecated?: boolean;
  type: Exclude<ProjectCategory, 'deprecated'>;
  components?: { name: string; framework: string; github: string }[];
  detail: { en: string; cn: string };
  ai?: boolean;
}

export function getProjects(lang: Locale) {
  return (catalog as CatalogProject[]).map((project) => {
    const id = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    const category: ProjectCategory = project.deprecated ? 'deprecated' : project.type;
    return {
      ...project,
      ai: project.ai ?? false,
      id,
      category,
      description: project.detail[lang === 'zh' ? 'cn' : 'en'],
      href: `/${lang}/projects/#project-${id}`,
    };
  });
}
