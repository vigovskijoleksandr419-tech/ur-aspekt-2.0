// Единые настройки адресов. Читается и сборкой (astro.config.mjs), и страницами.

export const SITE_URL = 'https://yuraspekt.zt.ua';
/** Подтверждение владения сайтом в Google Search Console, перенесено со старого сайта. */
export const GOOGLE_SITE_VERIFICATION = 'hPb_SK9bNsfDyCf3IRVq_lsISDfV58iFHfC3BNuUQOA';
export const LOCALES = ['uk', 'ru'];
export const DEFAULT_LOCALE = 'uk';
export const VARIANTS = ['v1', 'v2', 'v3'];

/**
 * Пусто: демо-режим с тремя дизайнами (/v1/, /v1/ru/, /v1/service/…).
 * 'v1' | 'v2' | 'v3': остаётся один дизайн на адресах старого сайта (/uk/…, /ru/…).
 * Задаётся переменной окружения FINAL_VARIANT (в Netlify) или прямо здесь.
 */
export const FINAL_VARIANT = process.env.FINAL_VARIANT || '';

if (FINAL_VARIANT && !VARIANTS.includes(FINAL_VARIANT)) {
  throw new Error(`FINAL_VARIANT должен быть v1, v2 или v3, получено: ${FINAL_VARIANT}`);
}
