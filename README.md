# TVISHI

Production-сайт ресторана «Твиши» в Пушкино. Главная страница знакомит с кухней и интерьером, `/menu` содержит полное меню из исходного PDF, `/privacy` — политику конфиденциальности.

## Stack

- Next.js 16, App Router, React 19, TypeScript
- Tailwind CSS 4 и дизайн-токены в `globals.css`
- Framer Motion для reveal и мягкого параллакса
- Lucide React для интерфейсных иконок
- Next Image для responsive AVIF/WebP

Требуется Node.js 20 или новее.

## Project structure

```text
src/app/          маршруты, metadata, robots, sitemap
src/components/   layout, motion и секции интерфейса
src/content/      меню, контакты и навигация
public/images/    production-изображения с понятными именами
docs/             архитектура, дизайн, контент и deployment
deployment/       пример Nginx reverse proxy
```

## Local development

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
npm run start
```

## Docker

```bash
docker compose up --build
```

Сайт будет доступен на `http://localhost:3000`. Dockerfile использует multi-stage build, standalone output, непривилегированного пользователя и healthcheck.

## Content

Контакты, часы работы, карта и VK находятся в `src/content/restaurant.ts`. Навигация — в `src/content/navigation.ts`.

Перед production-развёртыванием задайте канонический URL:

```bash
cp .env.example .env.local
# NEXT_PUBLIC_SITE_URL=https://example.com
```

## Menu

`src/content/menu.ts` содержит типизированные категории и блюда, перенесённые из `Меню Твиши.pdf`. Для обновления цены измените поле `price`; знак рубля добавляется компонентом.

## Updating images

Изображения находятся в `public/images/{branding,interior,food,details}`. Сохраняйте существующие понятные имена или обновляйте пути в компонентах. Исходные файлы в корне и папке `картинки` не удаляются.

## Deployment

Подробная инструкция для local, Docker, Ubuntu, Nginx и HTTPS — в `docs/DEPLOYMENT.md`.
# tvishi-pushkino
# tvishi-pushkino
