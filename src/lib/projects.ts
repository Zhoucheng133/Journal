import catalog from 'virtual:journal';
import { projectId } from './project-id.mjs';
import type { Locale } from '../i18n/config';

export const projectCategories = ['application', 'service', 'script', 'deprecated'] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type Platform = 'd' | 'm' | 's';

export function getProjects(lang: Locale) {
  return catalog.projects.map((project) => {
    const id = projectId(project.name);
    const category: ProjectCategory = project.deprecated ? 'deprecated' : project.type;
    return {
      ...project,
      id,
      category,
      description: project.detail[lang === 'zh' ? 'cn' : 'en'],
      href: `/${lang}/projects/#project-${id}`,
    };
  });
}
