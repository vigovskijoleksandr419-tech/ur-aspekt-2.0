// Запускается перед сборкой (prebuild): не даёт случайно опубликовать вымышленные дела и отзывы.
import { readFileSync } from 'node:fs';

const hasDemo = ['cases', 'reviews'].some((name) =>
  JSON.parse(readFileSync(new URL(`../src/content/${name}.json`, import.meta.url), 'utf8')).some((item) => item.demo === true),
);

if (hasDemo && process.env.ALLOW_DEMO !== 'true') {
  console.error('Демо-контент нельзя публиковать на проде: уберите записи demo: true');
  process.exit(1);
}
