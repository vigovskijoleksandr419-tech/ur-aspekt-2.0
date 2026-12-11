import type { APIRoute } from 'astro';
import { isDemoBuild } from '../i18n/content';

// Disallow не добавляем: иначе поисковик не увидит noindex. В демо-сборке карты сайта нет, ссылку на неё не даём.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n${isDemoBuild ? '' : `\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`}`);
