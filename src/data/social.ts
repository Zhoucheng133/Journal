import { github } from '../lib/site';

export type SocialTone = 'neutral' | 'pink' | 'blue';
export type SocialIcon = 'github' | 'bilibili' | 'osu' | 'docker' | 'microsoft';

export interface SocialProfile {
  /** Same text in both languages, or a localized name. */
  name: string | { zh: string; en: string };
  detail?: string;
  href: string;
  icon: SocialIcon;
  tone: SocialTone;
}

export const socialProfiles: SocialProfile[] = [
  { name: 'GitHub', detail: '@Zhoucheng133', href: github, icon: 'github', tone: 'neutral' },
  { name: { zh: '哔哩哔哩', en: 'Bilibili' }, href: 'https://space.bilibili.com/5129395', icon: 'bilibili', tone: 'pink', detail: '-朱珠-' },
  { name: 'osu!', href: 'https://osu.ppy.sh/users/11444852', icon: 'osu', tone: 'pink', detail: 'zhuzhu19' },
  { name: 'Docker Hub', href: 'https://hub.docker.com/repositories/zhouc1230', icon: 'docker', tone: 'blue' },
  { name: 'Microsoft Store', href: 'https://apps.microsoft.com/search/publisher?name=ZhouCheng', icon: 'microsoft', tone: 'blue' },
];

export function socialName(profile: SocialProfile, lang: 'zh' | 'en') {
  return typeof profile.name === 'string' ? profile.name : profile.name[lang];
}
