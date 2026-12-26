// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://caioocesar.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // SEON became IEN Agent in December 2026: links to the old page keep working.
  redirects: {
    '/projects/seon': '/projects/ien-agent/',
    '/pt/projects/seon': '/pt/projects/ien-agent/',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
