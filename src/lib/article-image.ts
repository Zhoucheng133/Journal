import { resolve, sep } from 'node:path';
import sharp from 'sharp';

const imagePrefix = '/media/articles/';
const previewPrefix = '/media/article-previews/';

export function articlePreview(src: string): string {
  if (!src.startsWith(imagePrefix) || !/\.(?:jpe?g|png|webp)$/i.test(src)) return src;
  return previewPrefix + src.slice(imagePrefix.length) + '.webp';
}

/** Reserve the exact aspect ratio produced by the preview endpoint, including EXIF rotation. */
export async function articlePreviewSize(src: string) {
  const root = resolve('public', 'media', 'articles');
  const path = resolve(root, decodeURIComponent(src.slice(imagePrefix.length)));
  if (!path.startsWith(root + sep)) throw new Error('Invalid article image path');
  const { autoOrient } = await sharp(path).metadata();
  const height = Math.min(autoOrient.height, 400);
  return { width: Math.round(autoOrient.width * height / autoOrient.height), height };
}
