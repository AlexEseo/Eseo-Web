# Eseo-Web

Лендинг ESEO. Vite + React, Tailwind CSS v4, shadcn/ui, Motion.

## Где что менять

- **Тексты, ссылки, картинки** — `src/content/site.json`
- **Цвета, шрифты, отступы, анимации** — `src/styles/tokens.css`
- **Правила дизайна** — `DESIGN.md`
- **Витрина компонентов** — страница `/styleguide`

## Команды

Один раз после скачивания проекта:

```bash
npm install
```

Открыть сайт на своём компьютере (адрес появится в терминале):

```bash
npm run dev
```

Проверить, что в коде нет цветов и размеров вне токенов:

```bash
npm run check:design
```

Собрать сайт для загрузки на хостинг:

```bash
npm run build
```

## Публикация (GitHub Pages)

Сайт публикуется сам: при каждом пуше в ветку `main` GitHub собирает его и выкладывает на GitHub Pages
(файл `.github/workflows/deploy.yml`). Адрес сайта — `new.eseoads.com` — задаётся файлом `public/CNAME`;
в DNS домена для него стоит CNAME-запись `new` → `alexeseo.github.io`.
