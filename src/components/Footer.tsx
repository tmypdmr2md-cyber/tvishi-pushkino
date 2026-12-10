import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/content/navigation";
import { restaurant } from "@/content/restaurant";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div>
          <div className="footer__brand">
            <Image
              src="/images/branding/tvishi-wordmark.png"
              alt="Твиши"
              fill
              sizes="240px"
              className="footer__brand-image"
            />
          </div>
          <p className="footer__tagline">Ресторан грузинской<br />и европейской кухни</p>
        </div>

        <nav className="footer__nav" aria-label="Навигация в подвале">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="footer__contacts">
          <a href={restaurant.phoneHref}>{restaurant.phone}</a>
          <a href={restaurant.mapUrl} target="_blank" rel="noreferrer">
            {restaurant.shortAddress} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <span>{restaurant.hours}</span>
          <a href={restaurant.vkUrl} target="_blank" rel="noreferrer">
            ВКонтакте <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="shell footer__bottom">
        <span>© {new Date().getFullYear()} TVISHI</span>
        <Link href="/privacy">Политика конфиденциальности</Link>
      </div>
    </footer>
  );
}
