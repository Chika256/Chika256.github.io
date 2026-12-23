// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://chika256.github.io',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
