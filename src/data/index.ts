import type { Locale } from '../i18n/config';
import site from './site.json';
import dev from './dev.json';
import social from './social.json';
import travel from './travel.json';

/** UI language metadata, nav sections and site-wide constants. */
export type SectionId = 'docs' | 'travel' | 'projects' | 'sponsor';
export type SectionInfo = { id: SectionId; zh: string; en: string };

export const sections = site.sections as readonly SectionInfo[];
export const github = site.github;
export const icpFilingNumber: string = site.ICP;

export function getSection(section: string): SectionInfo | undefined {
  return sections.find(entry => entry.id === section);
}

export function sectionLabel(section: string, lang: Locale): string {
  const entry = getSection(section);
  return entry ? entry[lang] : section;
}

/** Documentation categories, ordered. `path` is relative to `<lang>/` in `content/`. */
export type DevCategory = { zh: string; en: string; path: string };

export const devCategories = dev.docs as DevCategory[];
const devCategoryByPath = new Map(devCategories.map(category => [category.path, category]));

export function getDevCategory(section: string, category: string): DevCategory | undefined {
  return devCategoryByPath.get(section + '/' + category);
}

/** Featured docs shown in the home page "quick references" list. */
export const featuredDocs = dev.featured as string[];

export type LocalizedText = { zh: string; en: string };

export interface TravelDay {
  slug: string;
  title: LocalizedText;
  cover?: string;
}

export interface TravelDestination {
  slug: string;
  title: LocalizedText;
  country: LocalizedText;
  cover?: string;
  days: TravelDay[];
}

export const travelDestinations = travel.destinations as TravelDestination[];
const destinationsBySlug = new Map(travelDestinations.map(destination => [destination.slug, destination]));

export function getTravelDestination(slug: string): TravelDestination | undefined {
  return destinationsBySlug.get(slug);
}

export function getTravelDay(destinationSlug: string, daySlug: string): TravelDay | undefined {
  return getTravelDestination(destinationSlug)?.days.find(day => day.slug === daySlug);
}

export const featuredTravel = travel.featured as {
  destination: string;
  day: string;
  cover: string;
  alt: LocalizedText;
  title: LocalizedText;
  place: LocalizedText;
};

export type SocialTone = 'neutral' | 'pink' | 'blue';
export type SocialIcon = 'github' | 'bilibili' | 'osu' | 'docker' | 'microsoft';

export interface SocialProfile {
  /** Same text in both languages, or a localized name. */
  name: string | LocalizedText;
  detail?: string;
  href: string;
  icon: SocialIcon;
  tone: SocialTone;
}

export const socialProfiles = social as SocialProfile[];
