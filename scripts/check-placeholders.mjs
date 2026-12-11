// Запускается перед сборкой (prebuild): не даёт опубликовать сайт с незаполненными заглушками [ЗАПОЛНИТЬ].
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../src/content/', import.meta.url);
const found = [];
for (const file of readdirSync(dir).filter((name) => name.endsWith('.json'))) {
  readFileSync(new URL(file, dir), 'utf8')
    .split('\n')
    .forEach((line, index) => {
      if (line.includes('[ЗАПОЛНИТЬ')) found.push(`  src/content/${file}:${index + 1}`);
    });
}

if (found.length > 0) {
  const list = found.join('\n');
  if (process.env.ALLOW_DEMO === 'true') {
    console.warn(`Внимание: в данных остались заглушки [ЗАПОЛНИТЬ] (${found.length}). Для демо это допустимо, для прода нет:\n${list}`);
  } else {
    console.error(`Нельзя публиковать на проде: в данных остались заглушки [ЗАПОЛНИТЬ] (${found.length}):\n${list}`);
    process.exit(1);
  }
}
