// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import satteriCallouts from 'satteri-callouts';

export default defineConfig({
  markdown: {
    processor: satteri({
      hastPlugins: [satteriCallouts({ theme: 'github' })],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      langAlias: { conf: 'text', entitlements: 'xml' },
    },
  },
  vite: { plugins: [tailwindcss()] },
});
