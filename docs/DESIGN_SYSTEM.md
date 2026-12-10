# Design system

## Direction

Contemporary restaurant + editorial design + quiet luxury. Фотография ведёт повествование, интерфейс остаётся спокойным и не имитирует национальный декор.

## Colors

| Token | Value | Usage |
|---|---:|---|
| Deep teal | `#0A2E2C` | header, footer, editorial sections |
| Teal | `#0E4A47` | branded surfaces |
| Gold | `#C79A4A` | lines, labels, primary CTA |
| Champagne | `#E6D1A3` | hover and secondary accents |
| Ivory | `#F5F1E8` | main background and text on dark |
| Stone | `#D8CEC0` | image placeholders and support surfaces |
| Ink | `#191B1A` | main text |
| Olive | `#66725D` | secondary text |

## Typography

- Display: Cormorant Garamond, weights 400–600.
- UI/body: Manrope, weights 400–700.
- Large headings use tight line height and restrained negative tracking.

## Layout

- Container: up to 1480 px.
- Desktop side gutters: 40 px; tablet 24 px; mobile 16–20 px.
- Section spacing: 92–168 px desktop, 72–88 px mobile.
- Radius is limited to action pills; photography stays mostly square/editorial.

## Motion

- Hero opacity/scale entrance.
- Reveal: content is visible in server-rendered HTML; after hydration it receives a subtle 12 px / 550 ms entrance transition. This keeps the interface usable if client-side JavaScript or `IntersectionObserver` is unavailable.
- Large photography: subtle ±18 px scroll parallax.
- Image hover: 1.035 scale.
- `prefers-reduced-motion` disables non-essential motion.

## Breakpoints

- Desktop layout: above 1100 px.
- Tablet adjustments: 801–1100 px.
- Mobile composition: 800 px and below.
- Compact mobile controls: 480 px and below.
