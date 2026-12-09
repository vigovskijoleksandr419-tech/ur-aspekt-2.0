import services from '../content/services.json';
import { FINAL_VARIANT, LOCALES } from './config.mjs';
import type { Locale } from './content';

export type Variant = 'v1' | 'v2' | 'v3';
export type PageType = 'home' | 'service' | 'privacy' | 'thanks';

export interface Page {
  type: PageType;
  locale: Locale;
  /** Пусто у служебных страниц демо-режима: они общие для всех дизайнов. */
  variant: Variant | '';
  serviceId?: string;
}

const tail = ({ type, locale, serviceId }: Page) => {
  if (type === 'home') return '';
  if (type !== 'service') return `${type}/`;
  const service = services.find((s) => s.id === serviceId);
  if (!service) throw new Error(`Нет услуги с id "${serviceId}"`);
  return `service/${service.slug[locale]}/`;
};

/** Адрес в окончательной схеме (как на действующем сайте). Используется для canonical и hreflang. */
export const finalPath = (page: Page) => `/${page.locale}/${tail(page)}`;

/** Адрес страницы в текущем режиме сборки. */
export const pagePath = (page: Page) => {
  if (FINAL_VARIANT) return finalPath(page);
  const lang = page.locale === 'ru' ? 'ru/' : '';
  const shared = page.type === 'privacy' || page.type === 'thanks';
  const prefix = !shared && page.variant ? `${page.variant}/` : '';
  return `/${prefix}${lang}${tail(page)}`;
};

const toRoute = (page: Page, prefix: string) => ({
  params: { path: pagePath(page).slice(prefix.length).replace(/\/$/, '') || undefined },
  props: { page },
});

/** Главные и 20 услуг одного дизайна (в окончательном режиме ещё privacy и thanks). */
export const variantPaths = (variant: Variant) => {
  const prefix = FINAL_VARIANT ? '/' : `/${variant}/`;
  return LOCALES.flatMap((locale) => {
    const base = { locale: locale as Locale, variant };
    const pages: Page[] = [
      { ...base, type: 'home' },
      ...services.map((s): Page => ({ ...base, type: 'service', serviceId: s.id })),
    ];
    if (FINAL_VARIANT) pages.push({ ...base, type: 'privacy' }, { ...base, type: 'thanks' });
    return pages.map((page) => toRoute(page, prefix));
  });
};

/** Общие privacy и thanks демо-режима. */
export const sharedPaths = () =>
  LOCALES.flatMap((locale) =>
    (['privacy', 'thanks'] as const).map((type) => toRoute({ type, locale: locale as Locale, variant: '' }, '/')),
  );
