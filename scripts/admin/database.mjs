import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { z } from 'astro/zod';
import { projectId } from '../../src/lib/project-id.mjs';

export const databasePath = resolve('src/data/journal.sqlite');

const text = z.string().trim().min(1, '请填写必填项');
const url = z.httpUrl({ error: '请填写有效的 HTTP 或 HTTPS 链接' });
const image = z.union([text.regex(/^\/(?!\/)[^\\?#]+$/, '请使用以 / 开头的图片路径'), url]);
const slug = text.regex(/^[a-z0-9][a-z0-9_-]*$/, '路径只能使用小写字母、数字、短横线或下划线');
const localized = z.strictObject({ zh: text, en: text });
const unique = (items) => new Set(items).size === items.length;
const project = z.strictObject({
  name: text, github: url, icon: image, appstore: url.optional(), msstore: url.optional(),
  framework: text, type: z.enum(['application', 'service', 'script']),
  deprecated: z.boolean(), ai: z.boolean(),
  detail: z.strictObject({ cn: text, en: text }),
  language: z.array(text).refine(unique, '语言不能重复'),
  platform: z.array(z.enum(['d', 'm', 's'])).refine(unique, '平台不能重复'),
  components: z.array(z.strictObject({ name: text, framework: text, github: url })).optional(),
});
const destination = z.strictObject({
  slug, title: localized, country: localized, cover: image.optional(),
  days: z.array(z.strictObject({ slug, cover: image.optional() }))
    .refine(days => unique(days.map(d => d.slug)), '同一目的地的行程路径不能重复'),
});
const featured = z.strictObject({
  destination: slug, day: slug, cover: image, title: localized, place: localized, alt: localized,
});

export const catalogSchema = z.strictObject({
  projects: z.array(project).refine(items => unique(items.map(p => projectId(p.name))),
    '项目名称或生成的页面锚点不能重复'),
  travel: z.strictObject({
    destinations: z.array(destination).refine(items => unique(items.map(d => d.slug)), '目的地路径不能重复'),
    featured,
  }).refine(({ destinations, featured }) => destinations.some(d =>
    d.slug === featured.destination && d.days.some(day => day.slug === featured.day)
  ), '首页推荐正在使用此行程，请先更换推荐再删除或修改路径'),
});

function snapshot(db) {
  const projects = db.prepare('SELECT * FROM projects ORDER BY position').all().map(row => ({
    name: row.name, github: row.github, icon: row.icon, framework: row.framework, type: row.type,
    deprecated: Boolean(row.deprecated), ai: Boolean(row.ai),
    detail: { cn: row.description_zh, en: row.description_en },
    language: JSON.parse(row.language), platform: JSON.parse(row.platform),
    ...(row.components && { components: JSON.parse(row.components) }),
    ...(row.appstore && { appstore: row.appstore }),
    ...(row.msstore && { msstore: row.msstore }),
  }));
  const days = db.prepare('SELECT slug, cover FROM days WHERE destination = ? ORDER BY position');
  const destinations = db.prepare('SELECT * FROM destinations ORDER BY position').all().map(row => ({
    slug: row.slug, title: { zh: row.title_zh, en: row.title_en },
    country: { zh: row.country_zh, en: row.country_en },
    ...(row.cover && { cover: row.cover }),
    days: days.all(row.slug).map(day => ({ slug: day.slug, ...(day.cover && { cover: day.cover }) })),
  }));
  const row = db.prepare('SELECT * FROM featured WHERE id = 1').get();
  const featured = {
    destination: row.destination, day: row.day, cover: row.cover,
    title: { zh: row.title_zh, en: row.title_en },
    place: { zh: row.place_zh, en: row.place_en },
    alt: { zh: row.alt_zh, en: row.alt_en },
  };
  const catalog = catalogSchema.parse({ projects, travel: { destinations, featured } });
  const version = createHash('sha256').update(JSON.stringify(catalog)).digest('hex');
  return { catalog, version };
}

export function readCatalog(path = databasePath) {
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    db.exec('BEGIN');
    return snapshot(db);
  } finally {
    db.close();
  }
}

export class ConflictError extends Error {}

// The editor works on one small ordered snapshot. Check its version under
// the write lock so two open tabs cannot silently overwrite each other.
export function saveCatalog(input, version, path = databasePath) {
  const { projects, travel } = catalogSchema.parse(input);
  const db = new DatabaseSync(path);
  try {
    db.exec('BEGIN IMMEDIATE');
    const initialized = db.prepare('SELECT 1 FROM featured').get();
    if (initialized && snapshot(db).version !== version) {
      throw new ConflictError('数据已在其他窗口修改，请刷新页面后重试');
    }
    db.exec('DELETE FROM featured; DELETE FROM destinations; DELETE FROM projects');
    const insertProject = db.prepare(`INSERT INTO projects
      (position, name, github, icon, appstore, msstore, framework, type, deprecated, ai,
       description_zh, description_en, language, platform, components)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    projects.forEach((p, i) => insertProject.run(
      i, p.name, p.github, p.icon, p.appstore ?? null, p.msstore ?? null, p.framework, p.type,
      +p.deprecated, +p.ai, p.detail.cn, p.detail.en, JSON.stringify(p.language),
      JSON.stringify(p.platform), p.components ? JSON.stringify(p.components) : null,
    ));
    const insertDestination = db.prepare('INSERT INTO destinations VALUES (?, ?, ?, ?, ?, ?, ?)');
    const insertDay = db.prepare('INSERT INTO days VALUES (?, ?, ?, ?)');
    travel.destinations.forEach((d, i) => {
      insertDestination.run(d.slug, i, d.title.zh, d.title.en, d.country.zh, d.country.en, d.cover ?? null);
      d.days.forEach((day, index) => insertDay.run(d.slug, day.slug, index, day.cover ?? null));
    });
    const f = travel.featured;
    db.prepare('INSERT INTO featured VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(f.destination, f.day, f.cover, f.title.zh, f.title.en, f.place.zh, f.place.en, f.alt.zh, f.alt.en);
    const result = snapshot(db);
    db.exec('COMMIT');
    return result;
  } finally {
    // SQLite rolls back any uncommitted transaction on close.
    db.close();
  }
}
