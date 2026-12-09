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

export const getContent = (locale?: string) =>
  dictionaries[(locale ?? 'ru') as Locale] ?? dictionaries.ru;

/** Значение вида "[ЗАПОЛНИТЬ: …]" ещё не заменено реальными данными. */
export const isFilled = (value: string) => value !== '' && !value.startsWith('[');

/** Пока телефон не заполнен, ссылка ведёт к блоку контактов. */
export const phoneHref = (phone: string, base = '') =>
  isFilled(phone) ? `tel:${phone.replace(/[^\d+]/g, '')}` : `${base}#contacts`;

export const emailHref = (email: string, base = '') =>
  isFilled(email) ? `mailto:${email}` : `${base}#contacts`;
