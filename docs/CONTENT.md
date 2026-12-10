# Content guide

## Restaurant details

Edit `src/content/restaurant.ts` to change:

- phone and `tel:` value;
- address and short address;
- opening hours and Schema.org opening-hours value;
- Yandex Maps URL;
- VK URL.

The same object feeds the home page, footer, mobile actions and structured data, so changes remain consistent.

## Menu

Edit `src/content/menu.ts`. Each category has an `id`, `title` and `items`. Each item has:

```ts
{
  name: "Хачапури по-аджарски",
  description: "Дрожжевое тесто, желток, сыр сулугуни (250 г.)",
  price: "600"
}
```

Keep prices without the currency symbol; the UI adds `₽`. For two serving prices, use a slash, for example `450/700`.

## Images

| Production filename | Type | Section | Desktop use | Mobile use | Object position |
|---|---|---|---|---|---|
| `branding/tvishi-sign.png` | branding/interior | Hero, header, footer | full-bleed and cropped mark | full-bleed and cropped mark | `55% 48%` hero, `50% 57%` mark |
| `interior/dining-room-wide.png` | interior | About, gallery | portrait half-column | full-width portrait | `50% 20%` |
| `interior/table-setting.png` | interior | Atmosphere | tall editorial column | full-width portrait | center |
| `details/lantern-plants.png` | detail | Atmosphere, gallery | small portrait | offset 68% width | center |
| `details/celebration.png` | event | Banquets, gallery | half-page | full-width portrait | center |
| `food/khachapuri-cheese-pull.png` | food | Signature, gallery, menu hero | 60% image plane | full-width | center |
| `food/salad.png` | food | Menu preview | narrow column | full-width | center |
| `food/adjarian-khachapuri.png` | food | Menu preview, delivery | large editorial crop | full-width | `50% 62%` delivery |

Replace an image with the same filename to preserve component code. Keep meaningful alt text current if the subject changes.

## Unsupported or intentionally omitted content

No form, CMS, business-lunch time/price or unconfirmed ordering URL is present. Delivery uses the verified phone channel. The only social link is VK.
