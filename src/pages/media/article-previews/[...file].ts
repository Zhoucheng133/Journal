import type { APIRoute, GetStaticPaths } from 'astro';
import { readdir } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';
import { articlePreview } from '../../../lib/article-image';

export const getStaticPaths = (async () => {
  const root = resolve('public/media/articles');
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries.flatMap(entry => {
    if (!entry.isFile()) return [];
    const source = join(entry.parentPath, entry.name);
    const filename = relative(root, source).split(sep).join('/');
    const url = '/media/articles/' + filename;
    const preview = articlePreview(url);
    if (preview === url) return [];
    return [{ params: { file: preview.slice('/media/article-previews/'.length) }, props: { source } }];
  });
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const preview = await sharp(props.source)
    .autoOrient()
    .resize({ height: 400, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toBuffer();
  return new Response(new Uint8Array(preview), { headers: { 'Content-Type': 'image/webp' } });
};
