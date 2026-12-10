"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/navigation";
import { restaurant } from "@/content/restaurant";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <header className={`site-header ${solid ? "site-header--solid" : ""} ${open ? "site-header--open" : ""}`}>
      <div className="site-header__inner">
        <Link href="/" className="brand-mark" aria-label="Твиши — на главную">
          <Image
            src="/images/branding/tvishi-wordmark.png"
            alt="Твиши"
            fill
            sizes="104px"
            className="brand-mark__image"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="header-phone" href={restaurant.phoneHref}>
          {restaurant.phone}
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav aria-label="Мобильная навигация">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__contact">
          <a href={restaurant.phoneHref} onClick={() => setOpen(false)}>
            <Phone size={18} aria-hidden="true" /> {restaurant.phone}
          </a>
          <p>{restaurant.shortAddress}</p>
        </div>
      </div>
    </header>
  );
}
