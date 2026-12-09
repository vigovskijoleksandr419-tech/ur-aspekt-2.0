import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify подставляет URL сайта (или подключённого домена) в переменную URL при сборке.
const site = process.env.URL || 'https://example.netlify.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  // Новый язык: добавить код в locales, папку src/content/<код> и страницы src/pages/<код>/.
  i18n: { defaultLocale: 'ru', locales: ['ru'] },
  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) })],
  // Скрипты только внешними файлами, чтобы CSP обходилась без 'unsafe-inline'.
  vite: { build: { assetsInlineLimit: 0 } },
});
