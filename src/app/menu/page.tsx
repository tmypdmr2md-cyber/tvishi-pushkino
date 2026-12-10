import type { Metadata } from "next";
import Image from "next/image";
import { MenuNavigation } from "@/components/MenuNavigation";
import { menuCategories } from "@/content/menu";
import { restaurant } from "@/content/restaurant";

export const metadata: Metadata = {
  title: "Меню",
  description: "Полное меню ресторана Твиши: грузинская и европейская кухня, напитки и детское меню.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <main className="menu-page">
      <section className="menu-hero">
        <Image
          src="/images/food/khachapuri-cheese-pull.png"
          alt="Хачапури в ресторане Твиши"
          fill
          priority
          sizes="100vw"
          className="image-cover"
        />
        <div className="menu-hero__veil" />
        <div className="shell menu-hero__content">
          <p className="eyebrow">Твиши · Кухня</p>
          <h1>Меню</h1>
          <p>Грузинская щедрость и европейская классика. Цены указаны в рублях.</p>
        </div>
      </section>

      <MenuNavigation categories={menuCategories} />

      <div className="shell menu-list">
        {menuCategories.map((category, index) => (
          <section id={category.id} key={category.id} className="menu-category">
            <div className="menu-category__number">{String(index + 1).padStart(2, "0")}</div>
            <div className="menu-category__content">
              <h2>{category.title}</h2>
              <div className="menu-category__items">
                {category.items.map((item) => (
                  <article className="menu-item" key={`${category.id}-${item.name}`}>
                    <div>
                      <h3>{item.name}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>
                    <span>{item.price} ₽</span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
        <p className="menu-note">{restaurant.serviceNote}</p>
      </div>
    </main>
  );
}
