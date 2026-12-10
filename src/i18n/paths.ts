import services from '../content/services.json';
import { LOCALES } from './config.mjs';
import type { Locale } from './content';

export type PageType = 'home' | 'service' | 'cases' | 'privacy' | 'thanks';

export interface Page {
  type: PageType;
  locale: Locale;
  serviceId?: string;
}

const tail = ({ type, locale, serviceId }: Page) => {
  if (type === 'home') return '';
  if (type !== 'service') return `${type}/`;
  const service = services.find((s) => s.id === serviceId);
  if (!service) throw new Error(`Нет услуги с id "${serviceId}"`);
  return `service/${service.slug[locale]}/`;
};

/** Адрес страницы: /uk/… и /ru/…, как на прежнем сайте. */
export const pagePath = (page: Page) => `/${page.locale}/${tail(page)}`;

/** Все страницы сайта для getStaticPaths: главные, 20 услуг, дела, privacy и thanks. */
export const allPaths = () =>
  LOCALES.flatMap((l) => {
    const locale = l as Locale;
    const pages: Page[] = [
      { locale, type: 'home' },
      ...services.map((s): Page => ({ locale, type: 'service', serviceId: s.id })),
      { locale, type: 'cases' },
      { locale, type: 'privacy' },
      { locale, type: 'thanks' },
    ];
    return pages.map((page) => ({ params: { path: pagePath(page).slice(1, -1) }, props: { page } }));
  });
