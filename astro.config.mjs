import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { DEFAULT_LOCALE, LOCALES, SITE_URL } from './src/i18n/config.mjs';
import cases from './src/content/cases.json' with { type: 'json' };
import reviews from './src/content/reviews.json' with { type: 'json' };

const hasCases = cases.some((item) => item.kind === 'case' && item.verified === true && !item.demo);
// То же условие, что isDemoBuild в src/i18n/content.ts: демо-сборка закрыта от поиска, карта сайта ей не нужна.
const isDemoBuild = process.env.ALLOW_DEMO === 'true' && [...cases, ...reviews].some((entry) => entry.demo === true);

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES,
    // Префикс есть у обоих языков: /uk/ и /ru/.
    routing: { prefixDefaultLocale: true },
  },
  integrations: isDemoBuild
    ? []
    : [sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) && (hasCases || !/\/cases\/?$/.test(page)) })],
  // Скрипты только внешними файлами, чтобы CSP обходилась без 'unsafe-inline'.
  vite: { build: { assetsInlineLimit: 0 } },
});
