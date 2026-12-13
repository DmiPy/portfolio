// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://<account>.github.io/<repository>/
// The deploy workflow (.github/workflows/deploy.yml) passes SITE and BASE,
// so nothing has to be edited here. Locally the site runs under /portfolio/.
export default defineConfig({
  site: process.env.SITE ?? 'https://example.github.io',
  base: process.env.BASE ?? '/portfolio/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['de', 'en', 'ru', 'uk'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: false },
  },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
