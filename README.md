# ЮрАспект: сайт юридической фирмы

Статический сайт на Astro: три варианта дизайна на общем контенте.

| Адрес | Что там |
|---|---|
| `/` | выбор варианта |
| `/v1/`, `/v2/`, `/v3/` | три дизайна |
| `/privacy/`, `/thanks/`, `404` | служебные страницы |

## Запуск локально

Нужен Node.js 22 (версия указана в `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # сборка в dist/
npm run preview   # посмотреть сборку
```

Если пишет `command not found: node`, а Node лежит в `~/.local/node-22`:

```bash
export PATH="$HOME/.local/node-22/bin:$PATH"
```

## Где что менять

| Что | Файл |
|---|---|
| Название, город, меню, hero, этапы, кейсы, тексты формы, SEO | `src/content/site.json` |
| Практики | `src/content/services.json` |
| Юристы | `src/content/team.json` |
| Вопросы и ответы | `src/content/faq.json` |
| Отзывы | `src/content/reviews.json` |
| Телефон, email, адрес, реквизиты, соцсети | `src/content/contacts.json` |
| Фото | `src/assets/team/` (имена файлов не менять) |
| Картинка для соцсетей, 1200×630 | `public/images/og/og-default.jpg` |

Значения в квадратных скобках считаются незаполненными: телефон и email не становятся ссылками `tel:` и `mailto:`, а телефон, email и адрес не попадают в разметку schema.org.

### Добавить язык

1. Скопировать JSON в `src/content/uk/` и перевести.
2. Добавить словарь `uk` в `src/lib/content.ts`.
3. Добавить `'uk'` в `i18n.locales` в `astro.config.mjs`.
4. Создать страницы в `src/pages/uk/`.

При этом нужно ещё сделать зависящими от языка ссылки на `/privacy/` и `/thanks/` и значение `og:locale`.

## Дизайны

| Вариант | Идея | Шрифты | Файлы |
|---|---|---|---|
| V1 «Классика / Престиж» | синий, латунь, тёплый белый; симметрия и тонкие линии | Cormorant Garamond, Inter | `theme-v1.css`, `tokens-v1.css` |
| V2 «Современный минимализм» | белый и изумрудный; крупный гротеск, появление блоков при прокрутке | Manrope | `theme-v2.css`, `tokens-v2.css` |
| V3 «Смелый / Корпоративный» | графит и лайм; асимметрия, номера секций | Sofia Sans Extra Condensed, Golos Text | `theme-v3.css`, `tokens-v3.css` |

Стили лежат в `src/styles/`, порядок секций задаётся в `src/pages/v*/index.astro`, порядок пунктов меню в `src/layouts/Layout*.astro`. Шрифты установлены из fontsource и отдаются с вашего домена, иконки из Lucide.

Скриншоты: `docs/screenshots/` (`*-desktop`, `*-mobile` целиком, `*-first` только первый экран). Они сняты до замены текстов и сами не обновляются.

## Как залить на GitHub и подключить Netlify

### 1. Репозиторий на GitHub

Git-репозиторий в проекте уже создан. Если начинаете из копии без папки `.git`:

```bash
git init -b main
git add .
git commit -m "chore: initial commit"
```

Создайте на [github.com/new](https://github.com/new) пустой репозиторий (без README и .gitignore), затем:

```bash
git remote add origin https://github.com/<ваш-логин>/<репозиторий>.git
git push -u origin main
```

Или одной командой через GitHub CLI:

```bash
gh auth login
gh repo create <репозиторий> --private --source=. --remote=origin --push
```

### 2. Netlify

1. [app.netlify.com](https://app.netlify.com) → **Add new project** (в старом интерфейсе **Add new site**) → **Import an existing project**.
2. Выберите **GitHub**, разрешите доступ и укажите репозиторий.
3. Настройки подтянутся из `netlify.toml`, проверьте:
   - Branch to deploy: `main`
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Нажмите **Deploy**. Дальше каждый `git push` в `main` публикует сайт сам.

### 3. Домен

1. В проекте Netlify: **Domain management** → **Add a domain**.
2. Пропишите у регистратора DNS-записи, которые покажет Netlify (или переведите домен на Netlify DNS).
3. Сертификат HTTPS выпустится автоматически.
4. Запустите **Deploys → Trigger deploy**: canonical, sitemap и Open Graph возьмут новый домен.

### 4. Форма и уведомления

1. В проекте откройте **Forms** → **Enable form detection**.
2. Сделайте новый деплой: форма `consultation` появится в списке.
3. **Project configuration → Notifications → Form submission notifications** → **Add notification** → **Email notification**, укажите почту.
4. Отправьте тестовую заявку с опубликованного сайта. Локально Netlify Forms не работают.

Поле `variant` в заявке показывает, с какого варианта дизайна она пришла.
