export const restaurant = {
  name: "Твиши",
  latinName: "TVISHI",
  description:
    "Ресторан грузинской и европейской кухни в Пушкино — для семейных обедов, дружеских встреч и спокойных вечеров.",
  phone: "+7 (985) 887-77-13",
  phoneHref: "tel:+79858877713",
  address: "Московская область, Пушкино, 1-й Некрасовский проезд, 6",
  shortAddress: "Пушкино, 1-й Некрасовский проезд, 6",
  hours: "Ежедневно, 10:00–22:00",
  openingHours: "Mo-Su 10:00-22:00",
  mapUrl: "https://yandex.ru/maps/org/tvishi/81787539761/",
  vkUrl: "https://vk.ru/tvishi_nsk",
  serviceNote:
    "При обслуживании более 6 гостей за одним столиком взимается сервисный сбор 10% от суммы заказа.",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
