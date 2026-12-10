import site from '../content/site.json';
import services from '../content/services.json';
import team from '../content/team.json';
import faq from '../content/faq.json';
import reviews from '../content/reviews.json';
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

/** Запись reviews.json. Пока файл пуст, TypeScript не может вывести поля сам. */
type Text = string | { uk: string; ru: string };
export interface ReviewEntry {
  name: Text;
  service: Text;
  text: Text;
  date: string;
  consent: boolean;
  verified: boolean;
}

const raw = { site, services, team, faq, reviews: reviews as ReviewEntry[], contacts };
const cache = new Map<Locale, Localized<typeof raw>>();

export const getContent = (locale: Locale) => {
  if (!cache.has(locale)) cache.set(locale, localize(raw, locale));
  return cache.get(locale)!;
};

/** Публикуются только проверенные отзывы с согласия клиента. */
export const publishedReviews = (locale: Locale) => getContent(locale).reviews.filter((r) => r.verified === true && r.consent === true);

export type Service = ReturnType<typeof getContent>['services'][number];

/** V3 показывает на карточках короткие названия, V1 — формальные подзаголовки. */
export const cardTitle = (s: Service, variant: string) => (variant === 'v3' ? s.titleShort : s.title);
export const cardSubtitle = (s: Service, variant: string) => (variant === 'v1' ? s.subtitleFormal : s.subtitle);

/** Значение вида "[ЗАПОЛНИТЬ]" или пустая строка ещё не заменены реальными данными. */
export const isFilled = (value: string) => value !== '' && !value.startsWith('[');

/** (063) 525-07-05 → +380635250705 */
export const telNumber = (phone: string) => `+38${phone.replace(/\D/g, '')}`;
export const telHref = (phone: string) => `tel:${telNumber(phone)}`;
