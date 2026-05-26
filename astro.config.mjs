// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://davilinho.github.io';
const BASE = '/soono-page';

const LOCALES = ['es', 'en', 'ca', 'it', 'pt-PT', 'fr', 'de'];

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: LOCALES,
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false
    }
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: Object.fromEntries(LOCALES.map((l) => [l, l]))
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
