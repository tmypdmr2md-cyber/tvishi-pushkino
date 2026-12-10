"use client";

import { useEffect, useState } from "react";
import type { MenuCategory } from "@/content/menu";

export function MenuNavigation({ categories }: { categories: MenuCategory[] }) {
  const [active, setActive] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.2, 0.5] },
    );

    categories.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav className="menu-nav" aria-label="Категории меню">
      <div className="shell menu-nav__track">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className={active === category.id ? "is-active" : ""}
          >
            {category.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
