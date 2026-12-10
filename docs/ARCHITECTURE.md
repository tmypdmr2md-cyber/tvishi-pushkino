# Architecture

## Application

Next.js App Router отдаёт три статически генерируемых маршрута:

- `/` — эмоциональная ресторанная витрина;
- `/menu` — меню из локальных типизированных данных;
- `/privacy` — политика конфиденциальности.

`layout.tsx` отвечает за общую metadata, шрифты, header, footer, мобильные действия и Restaurant JSON-LD. `robots.ts` и `sitemap.ts` генерируют SEO-файлы во время build.

## Components

`Header` и `MenuNavigation` — client components: первый управляет scroll-состоянием и мобильным меню, второй отслеживает активную категорию. Остальная разметка остаётся server-rendered. `Reveal` и `ParallaxImage` изолируют Framer Motion и учитывают `prefers-reduced-motion`; reveal-контент остаётся видимым в исходном HTML и не зависит от успешной гидратации.

## Content flow

`src/content/restaurant.ts` — единственный источник контактных данных. `src/content/menu.ts` — единственный источник меню. Страницы импортируют контент напрямую, без backend, CMS или runtime API.

## Images

Все растровые изображения рендерятся через `next/image`. Исходники сохранены, production-копии организованы в `public/images`. Next.js создаёт responsive AVIF/WebP по запросу.

## Styling

Tailwind CSS подключён через PostCSS. Глобальные токены, editorial-композиции и responsive states находятся в `src/app/globals.css`, чтобы визуальная система оставалась цельной и легко проверялась.
