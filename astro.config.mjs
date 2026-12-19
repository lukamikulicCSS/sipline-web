import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sipline.eu',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  i18n: {
    defaultLocale: 'hr',
    locales: ['hr', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false }
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/waka/'),
      i18n: { defaultLocale: 'hr', locales: { hr: 'hr-BA', en: 'en' } }
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    build: { chunkSizeWarningLimit: 900 }
  }
});
