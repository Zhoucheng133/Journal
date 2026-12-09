// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { remarkAlert } from 'remark-github-blockquote-alert';

export default defineConfig({
  markdown: {
    processor: unified({ remarkPlugins: [remarkAlert] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      langAlias: { conf: 'text', entitlements: 'xml' },
    },
  },
  vite: { plugins: [tailwindcss()] },
});
