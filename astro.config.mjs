import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://works.inkscod.com',
  output: 'static',
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
  },
});
