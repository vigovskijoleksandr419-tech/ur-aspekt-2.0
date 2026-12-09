# ЮрАспект: новый сайт yuraspekt.zt.ua

Адвокатське об'єднання «Юридичний аспект». Статический сайт на Astro: три дизайна на общем контенте, украинский и русский языки.

## Запуск локально

Нужен Node.js 22 (`.nvmrc`). Если `node` не находится, а лежит в `~/.local/node-22`: `export PATH="$HOME/.local/node-22/bin:$PATH"`.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # сборка в dist/
npm run preview
```

## Два режима

| | Демо (по умолчанию) | Окончательный |
|---|---|---|
| Включается | ничего не задано | `FINAL_VARIANT=v1` (или `v2`, `v3`) |
| Главная | `/v1/`, `/v1/ru/` | `/uk/`, `/ru/` |
| Услуга | `/v1/service/<слаг>/` | `/uk/service/<слаг>/` |
| Политика, спасибо | `/privacy/`, `/ru/privacy/` | `/uk/privacy/`, `/ru/privacy/` |
| `/` | выбор дизайна | редирект на `/uk/` |

Окончательный режим повторяет адреса действующего сайта, см. [docs/url-map.md](docs/url-map.md). Проверить локально: `FINAL_VARIANT=v1 npm run build`.

canonical и hreflang в обоих режимах указывают на окончательные адреса на `yuraspekt.zt.ua`, чтобы три демо-копии не считались дублями. Домен задан в `src/i18n/config.mjs`.

## Три дизайна

| | V1 «Престиж» | V2 «Современный минимализм» | V3 «Тёмный» |
|---|---|---|---|
| Фон и акцент | ivory и почти чёрный, приглушённый зелёный | белый и светло-серый, один зелёный | чёрный, яркий зелёный |
| Шрифты | Cormorant Garamond, Source Sans 3 | Manrope | Oswald, Golos Text |
| Услуги | разлинованная сетка | список без рамок | плитки с заливкой |

У каждого дизайна свои `Layout<n>.astro`, `tokens-v<n>.css` (цвета, шрифты, размеры) и `theme-v<n>.css` (оформление). Порядок секций задан в `src/routes/v<n>.astro`. Шрифты подключаются из пакетов fontsource и отдаются с самого сайта.

Скриншоты главной и страницы услуги (десктоп и телефон): [docs/screenshots/](docs/screenshots/). Превью на странице выбора лежат в `src/assets/previews/`. После заметных изменений дизайна и скриншоты, и превью нужно обновить.

## Где что менять

| Что | Файл в `src/content/` |
|---|---|
| Меню, hero, секции, кейсы, тексты формы, SEO | `site.json` |
| 20 услуг: названия, слаги, иконки, категории, тексты | `services.json` |
| Юристы | `team.json` |
| Общий FAQ, отзывы | `faq.json`, `reviews.json` |
| Email (один раз, здесь), телефоны, адреса, соцсети, Viber, Telegram | `contacts.json` |

Каждый текст задан парой `{ "uk": "…", "ru": "…" }`. Фото лежат в `src/assets/team/` (оттуда Astro делает webp и avif), логотипы в `public/images/logo/`.

Тёмный логотип получен перекрашиванием белого PNG. Перед запуском нужен оригинал в векторе.

## Структура

```
src/
  routes/      маршруты (подключаются в astro.config.mjs в зависимости от режима)
  pages/       404, robots.txt
  layouts/     BaseLayout, SiteLayout, Layout1…3
  components/  секции и блоки без стилей дизайна
  i18n/        настройки адресов, локализация, иконки, фото
  content/     тексты и данные
  styles/      base.css, tokens-v1…v3.css, theme-v1…v3.css
  scripts/     меню, фильтр услуг, карты, плавающие кнопки, появление блоков в V2
public/_redirects   редиректы старых адресов
```

## Как залить на GitHub и подключить Netlify

### 1. GitHub

Репозиторий уже создан локально. Создайте пустой на [github.com/new](https://github.com/new) (без README и .gitignore), затем:

```bash
git remote add origin https://github.com/<ваш-логин>/<репозиторий>.git
git push -u origin main
```

Для копии без папки `.git` сначала: `git init -b main && git add . && git commit -m "chore: initial commit"`.

### 2. Netlify

1. [app.netlify.com](https://app.netlify.com) → **Add new project** (в старом интерфейсе **Add new site**) → **Import an existing project** → **GitHub** → ваш репозиторий.
2. Настройки берутся из `netlify.toml`: ветка `main`, команда `npm run build`, папка `dist`.
3. **Deploy**. Дальше каждый `git push` в `main` публикует сайт.

### 3. Форма и уведомления

1. **Forms** → **Enable form detection**, затем новый деплой: появится форма `consultation`.
2. **Project configuration → Notifications → Form submission notifications** → **Add notification** → **Email notification**, укажите почту.
3. Отправьте тестовую заявку с опубликованного сайта (локально формы не работают).

### 4. Домен yuraspekt.zt.ua

Подключайте домен только после выбора дизайна.

1. **Project configuration → Environment variables** → `FINAL_VARIANT` = `v1`, `v2` или `v3`. Сделайте деплой и проверьте `/uk/` и `/ru/`.
2. Сделайте резервную копию старого сайта.
3. **Domain management** → **Add a domain** → `yuraspekt.zt.ua`.
4. У регистратора или в DNS-панели пропишите записи, которые покажет Netlify. Не трогайте MX-записи, если на домене есть почта.
5. HTTPS выпустится автоматически. Проверьте несколько старых адресов из `docs/url-map.md` и отправьте новый sitemap в Google Search Console.

---

Предыдущий универсальный черновик (без привязки к реальной фирме) сохранён тегом `draft-generic`.
