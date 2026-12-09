import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { DEFAULT_LOCALE, FINAL_VARIANT, LOCALES, SITE_URL, VARIANTS } from './src/i18n/config.mjs';

// Набор маршрутов зависит от режима, поэтому они подключаются здесь, а не файлами в src/pages.
const routes = {
  name: 'yuraspekt-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (FINAL_VARIANT) {
        injectRoute({ pattern: '/[...path]', entrypoint: `./src/routes/${FINAL_VARIANT}.astro` });
        return;
      }
      injectRoute({ pattern: '/', entrypoint: './src/routes/choice.astro' });
      injectRoute({ pattern: '/[...path]', entrypoint: './src/routes/shared.astro' });
      for (const v of VARIANTS) {
        injectRoute({ pattern: `/${v}/[...path]`, entrypoint: `./src/routes/${v}.astro` });
      }
    },
  },
};

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES,
    // В окончательном режиме префикс есть у обоих языков: /uk/ и /ru/.
    routing: { prefixDefaultLocale: Boolean(FINAL_VARIANT) },
  },
  integrations: [routes, sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) })],
  // Скрипты только внешними файлами, чтобы CSP обходилась без 'unsafe-inline'.
  vite: { build: { assetsInlineLimit: 0 } },
});
