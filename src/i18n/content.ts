import site from '../content/site.json';
import services from '../content/services.json';
import team from '../content/team.json';
import faq from '../content/faq.json';
import reviews from '../content/reviews.json';
import cases from '../content/cases.json';
import samples from '../content/samples.json';
import contacts from '../content/contacts.json';
import { LOCALES } from './config.mjs';

export type Locale = 'uk' | 'ru';

/** Превращает все пары { uk, ru } в строку нужного языка. */
type Localized<T> = T extends { uk: infer V; ru: unknown }
  ? V
  : T extends (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

const isPair = (value: object) => {
  const keys = Object.keys(value);
  return keys.length === LOCALES.length && LOCALES.every((l) => keys.includes(l));
};

const localize = <T>(value: T, locale: Locale): Localized<T> => {
  if (Array.isArray(value)) return value.map((item) => localize(item, locale)) as Localized<T>;
  if (value && typeof value === 'object') {
    if (isPair(value)) return (value as Record<Locale, unknown>)[locale] as Localized<T>;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, locale)])) as Localized<T>;
  }
  return value as Localized<T>;
};

/** Записи cases.json и reviews.json. Пока файлы пусты, TypeScript не может вывести поля сам. */
type Text = string | { uk: string; ru: string };
export interface CaseEntry {
  id: string;
  /** case — настоящее дело, illustration — учебный пример типичной ситуации. */
  kind: 'case' | 'illustration';
  /** slug услуги из services.json */
  service: string;
  title: Text;
  situation: Text;
  actions: Text;
  /** Только для настоящих дел. */
  result?: Text;
  year?: number;
  court?: Text;
  verified?: boolean;
  /** id юриста из team.json: его фото стоит на слайде дела. */
  lawyer?: string;
  /** Только для иллюстраций: «Що важливо знати». */
  note?: Text;
  /** Вымышленная запись для показа макета. */
  demo?: boolean;
}
export interface ReviewEntry {
  id: string;
  name: Text;
  service: string;
  text: Text;
  date: string;
  source?: string;
  /** Путь к фото в public/, например /images/reviews/photo.jpg. Только с согласия клиента. */
  avatar?: string;
  /** Оценка 1–5, только если клиент действительно её поставил. */
  rating?: number;
  consent: boolean;
  verified: boolean;
  /** Вымышленная запись для показа макета. */
  demo?: boolean;
}

// Примеры нужны только для проверки вёрстки: боевую сборку Netlify с ними не пропускаем.
if (site.showSamples && globalThis.process?.env.CONTEXT === 'production') {
  throw new Error('showSamples в site.json включён: примеры нельзя публиковать на боевом сайте.');
}

const raw = {
  site,
  services,
  team,
  faq,
  contacts,
  cases: cases as CaseEntry[],
  reviews: reviews as ReviewEntry[],
  samples: samples as { cases: CaseEntry[]; reviews: ReviewEntry[] },
};
const cache = new Map<Locale, Localized<typeof raw>>();

export const getContent = (locale: Locale) => {
  if (!cache.has(locale)) cache.set(locale, localize(raw, locale));
  return cache.get(locale)!;
};

/** Заменяет slug услуги в записи на саму услугу. Опечатка в slug останавливает сборку. */
const withService = <T extends { id: string; service: string }>(entries: T[], locale: Locale) =>
  entries.map((entry) => {
    const found = services.find((s) => s.slug.uk === entry.service || s.slug.ru === entry.service);
    if (!found) throw new Error(`Запись "${entry.id}": нет услуги со slug "${entry.service}"`);
    return { ...entry, service: getContent(locale).services.find((s) => s.id === found.id)! };
  });

const casesOfKind = (kind: CaseEntry['kind'], locale: Locale) =>
  withService(getContent(locale).cases.filter((c) => c.kind === kind), locale);

// Демо-записи выводятся только при ALLOW_DEMO=true и никогда не считаются настоящими.
const allowDemo = globalThis.process?.env.ALLOW_DEMO === 'true';
const visible = (entry: { demo?: boolean }) => allowDemo || !entry.demo;
const real = (entry: { demo?: boolean }) => !entry.demo;
/** Сайт собран как демо: такие страницы закрываются от поиска. */
export const isDemoBuild = allowDemo && [...cases, ...reviews].some((entry) => !real(entry as { demo?: boolean }));

const verifiedCases = (locale: Locale) =>
  casesOfKind('case', locale)
    .filter((c) => c.verified === true && visible(c))
    .sort((a, b) => b.year! - a.year!);

/** Только настоящие проверенные дела, новые сверху. */
export const publishedCases = (locale: Locale) => verifiedCases(locale).filter(real);

/** Учебные примеры типичных ситуаций, в порядке файла. */
export const illustrativeCases = (locale: Locale) => casesOfKind('illustration', locale);

export type PublishedCase = ReturnType<typeof publishedCases>[number];
export type PublishedReview = ReturnType<typeof publishedReviews>[number];

const verifiedReviews = (locale: Locale) =>
  withService(getContent(locale).reviews.filter((r) => r.verified === true && r.consent === true && visible(r)), locale).sort((a, b) =>
    b.date.localeCompare(a.date),
  );

/** Только настоящие проверенные отзывы с согласия клиента, новые сверху. */
export const publishedReviews = (locale: Locale) => verifiedReviews(locale).filter(real);

/** Что выводить в блоке: настоящие записи (и демо при ALLOW_DEMO) или, при showSamples, примеры. */
export const shownCases = (locale: Locale) =>
  site.showSamples ? withService(getContent(locale).samples.cases, locale) : verifiedCases(locale);
export const shownReviews = (locale: Locale) =>
  site.showSamples ? withService(getContent(locale).samples.reviews, locale) : verifiedReviews(locale);

export type Service = ReturnType<typeof getContent>['services'][number];

/** Значение вида "[ЗАПОЛНИТЬ]" или пустая строка ещё не заменены реальными данными. */
export const isFilled = (value: string) => value !== '' && !value.startsWith('[');

/** (063) 525-07-05 → +380635250705 */
export const telNumber = (phone: string) => `+38${phone.replace(/\D/g, '')}`;
export const telHref = (phone: string) => `tel:${telNumber(phone)}`;
