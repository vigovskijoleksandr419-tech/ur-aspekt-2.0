import { getContent } from './content';
import { pagePath, type Page } from './paths';

export interface Crumb {
  name: string;
  href: string;
}

/** Путь страницы для навигации и BreadcrumbList: Главная → Услуги → услуга или Главная → Дела. */
export const crumbsFor = (page: Page): Crumb[] => {
  const { site, services } = getContent(page.locale);
  const home = pagePath({ ...page, type: 'home' });
  const crumbs: Crumb[] = [{ name: site.ui.crumbHome, href: home }];
  if (page.type === 'service') {
    const service = services.find((s) => s.id === page.serviceId)!;
    crumbs.push({ name: site.sections.services.title, href: `${home}#services` }, { name: service.title, href: pagePath(page) });
  }
  if (page.type === 'cases') crumbs.push({ name: site.sections.cases.title, href: pagePath(page) });
  return crumbs;
};
