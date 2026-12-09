import site from '../content/site.json';
import services from '../content/services.json';
import team from '../content/team.json';
import faq from '../content/faq.json';
import reviews from '../content/reviews.json';
import contacts from '../content/contacts.json';

// Новый язык: положить копии JSON в src/content/<код>/, импортировать и добавить сюда.
const dictionaries = {
  ru: { site, services, team, faq, reviews, contacts },
};

export type Locale = keyof typeof dictionaries;

/** Подставляет {name} и {city} из site.json во все строки, чтобы менять их в одном месте. */
const interpolate = <T>(value: T, vars: Record<string, string>): T => {
  if (typeof value === 'string') return value.replace(/\{(name|city)\}/g, (_, key) => vars[key]) as T;
  if (Array.isArray(value)) return value.map((item) => interpolate(item, vars)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, interpolate(v, vars)])) as T;
  }
  return value;
};

export const getContent = (locale?: string) => {
  const dictionary = dictionaries[(locale ?? 'ru') as Locale] ?? dictionaries.ru;
  const { name, city } = dictionary.site;
  return interpolate(dictionary, { name, city });
};

const variantOf = (url: URL) => url.pathname.match(/\/(v[123])(\/|$)/)?.[1];

/** V3 берёт короткие заголовки (titleShort). */
export const heading = (item: { title: string; titleShort?: string }, url: URL) =>
  variantOf(url) === 'v3' ? (item.titleShort ?? item.title) : item.title;

/** V1 берёт более формальные подзаголовки (…Formal). */
export const formal = (url: URL, base: string, formalText?: string) =>
  variantOf(url) === 'v1' ? (formalText ?? base) : base;

/** Значение вида "[ЗАПОЛНИТЬ: …]" ещё не заменено реальными данными. */
export const isFilled = (value: string) => value !== '' && !value.startsWith('[');

/** Пока телефон не заполнен, ссылка ведёт к блоку контактов. */
export const phoneHref = (phone: string, base = '') =>
  isFilled(phone) ? `tel:${phone.replace(/[^\d+]/g, '')}` : `${base}#contacts`;

export const emailHref = (email: string, base = '') =>
  isFilled(email) ? `mailto:${email}` : `${base}#contacts`;
