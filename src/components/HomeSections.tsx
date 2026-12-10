import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import { restaurant } from "@/content/restaurant";

export function HomeSections() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <Image
          src="/images/branding/tvishi-sign.png"
          alt="Фирменная вывеска ресторана Твиши на тёмно-бирюзовой стене"
          fill
          priority
          quality={92}
          sizes="100vw"
          className="hero__image"
        />
        <div className="hero__veil" />
        <div className="shell hero__content">
          <p className="eyebrow hero__eyebrow">TVISHI · Пушкино</p>
          <h1 id="hero-title">Грузинская кухня.<br />Тёплые встречи.<br />В Пушкино.</h1>
          <Link href="/menu" className="button button--gold">
            Посмотреть меню <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <a className="hero__scroll" href="#about" aria-label="Перейти к разделу о ресторане">
          <span /> О ресторане
        </a>
      </section>

      <section id="about" className="section about">
        <div className="shell about__grid">
          <Reveal className="about__copy">
            <p className="eyebrow">О ресторане</p>
            <h2>Здесь собираются<br />за одним столом</h2>
            <p className="body-large">
              Твиши — современный ресторан грузинской и европейской кухни, место для семейных обедов, дружеских встреч и спокойных вечеров.
            </p>
            <Link className="text-link" href="/menu">Познакомиться с меню <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="about__media" delay={0.12}>
            <ParallaxImage
              src="/images/interior/dining-room-wide.png"
              alt="Светлый зал ресторана Твиши с круглыми столами"
              sizes="(max-width: 768px) 100vw, 48vw"
              imageClassName="image-cover image-pos-top"
            />
            <span className="image-note">Камерный зал · Тёплый свет</span>
          </Reveal>
        </div>
      </section>

      <section id="menu-preview" className="section menu-preview">
        <div className="shell">
          <Reveal className="section-heading section-heading--wide">
            <p className="eyebrow">Наше меню</p>
            <h2>Грузия начинается<br />с большого стола</h2>
            <p>Хачапури, хинкали, блюда на мангале и европейская кухня — всё меню собрано на одной странице.</p>
          </Reveal>

          <div className="food-grid">
            <Reveal className="food-grid__main">
              <Link href="/menu#khachapuri" className="image-link">
                <Image src="/images/food/adjarian-khachapuri.png" alt="Хачапури по-аджарски" fill sizes="(max-width: 768px) 100vw, 58vw" className="image-cover" />
                <span>Хачапури <ArrowUpRight size={18} aria-hidden="true" /></span>
              </Link>
            </Reveal>
            <Reveal className="food-grid__side" delay={0.1}>
              <Link href="/menu#salads" className="image-link">
                <Image src="/images/food/salad.png" alt="Салат с креветками, сыром и гранатом" fill sizes="(max-width: 768px) 100vw, 32vw" className="image-cover" />
                <span>Салаты <ArrowUpRight size={18} aria-hidden="true" /></span>
              </Link>
              <Link href="/menu#grill" className="menu-word-link">Мангал <ArrowRight size={21} aria-hidden="true" /></Link>
              <Link href="/menu#khinkali" className="menu-word-link">Хинкали <ArrowRight size={21} aria-hidden="true" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="signature section-dark">
        <div className="signature__image">
          <Image
            src="/images/food/khachapuri-cheese-pull.png"
            alt="Горячий хачапури с тянущимся сыром"
            fill
            sizes="(max-width: 800px) 100vw, 62vw"
            className="image-cover"
          />
        </div>
        <Reveal className="signature__copy">
          <p className="eyebrow">Из кухни</p>
          <h2>Горячее.<br />Прямо к столу.</h2>
          <p>Хачапури выпекаем к вашему заказу — чтобы сыр оставался горячим, а встреча начиналась с аромата свежего теста.</p>
          <Link href="/menu#khachapuri" className="button button--outline">Выбрать хачапури <ArrowRight size={18} aria-hidden="true" /></Link>
        </Reveal>
      </section>

      <section id="atmosphere" className="section atmosphere">
        <div className="shell atmosphere__grid">
          <Reveal className="atmosphere__title">
            <p className="eyebrow">Не только кухня</p>
            <h2>Место, в котором<br />хочется задержаться</h2>
          </Reveal>
          <Reveal className="atmosphere__detail" delay={0.08}>
            <ParallaxImage
              src="/images/details/lantern-plants.png"
              alt="Декоративный фонарь и живые растения в интерьере"
              sizes="(max-width: 768px) 70vw, 27vw"
              imageClassName="image-cover"
            />
          </Reveal>
          <Reveal className="atmosphere__interior" delay={0.14}>
            <ParallaxImage
              src="/images/interior/table-setting.png"
              alt="Сервированный стол в ресторане Твиши"
              sizes="(max-width: 768px) 100vw, 48vw"
              imageClassName="image-cover"
            />
          </Reveal>
          <Reveal className="atmosphere__text">
            <p className="eyebrow">Для всей семьи</p>
            <h3>Большие встречи<br />для маленьких<br />и взрослых.</h3>
            <p>В меню есть отдельный детский раздел, а в зале достаточно спокойно для общего семейного обеда.</p>
          </Reveal>
        </div>
      </section>

      <section id="events" className="events section-dark">
        <div className="events__media">
          <Image src="/images/details/celebration.png" alt="Цветы и бокалы для особенного вечера" fill sizes="(max-width: 800px) 100vw, 50vw" className="image-cover" />
        </div>
        <Reveal className="events__copy">
          <p className="eyebrow">Банкеты и события</p>
          <h2>Особенный вечер<br />начинается здесь</h2>
          <p>Дни рождения, семейные вечера и встречи с близкими. Позвоните — команда ресторана расскажет о доступных вариантах.</p>
          <a className="button button--gold" href={restaurant.phoneHref}><Phone size={18} aria-hidden="true" /> Позвонить</a>
        </Reveal>
      </section>

      <section className="delivery">
        <Image src="/images/food/adjarian-khachapuri.png" alt="Хачапури для заказа домой" fill sizes="100vw" className="image-cover delivery__image" />
        <div className="delivery__veil" />
        <Reveal className="delivery__content">
          <p className="eyebrow">Еда навынос и доставка</p>
          <h2>Твиши<br />у вас дома</h2>
          <p>Уточнить условия и оформить заказ можно по телефону ресторана.</p>
          <a className="button button--light" href={restaurant.phoneHref}><Phone size={18} aria-hidden="true" /> {restaurant.phone}</a>
        </Reveal>
      </section>

      <section className="section gallery" aria-labelledby="gallery-title">
        <div className="shell">
          <Reveal className="gallery__heading">
            <p className="eyebrow">Твиши в деталях</p>
            <h2 id="gallery-title">Тихо. Тепло.<br />По-домашнему.</h2>
          </Reveal>
          <div className="gallery__grid">
            <div className="gallery__item gallery__item--tall"><Image src="/images/interior/dining-room-wide.png" alt="Интерьер ресторана" fill sizes="(max-width: 768px) 65vw, 32vw" className="image-cover" /></div>
            <div className="gallery__item gallery__item--wide"><Image src="/images/food/khachapuri-cheese-pull.png" alt="Хачапури с сыром" fill sizes="(max-width: 768px) 100vw, 48vw" className="image-cover" /></div>
            <div className="gallery__item gallery__item--small"><Image src="/images/details/lantern-plants.png" alt="Деталь интерьера" fill sizes="(max-width: 768px) 45vw, 23vw" className="image-cover" /></div>
            <div className="gallery__item gallery__item--portrait"><Image src="/images/details/celebration.png" alt="Праздничная сервировка" fill sizes="(max-width: 768px) 55vw, 30vw" className="image-cover" /></div>
          </div>
        </div>
      </section>

      <section id="contacts" className="contacts section-dark">
        <div className="shell contacts__grid">
          <Reveal>
            <p className="eyebrow">Контакты</p>
            <h2>До встречи<br />в Твиши</h2>
            <div className="contacts__actions">
              <a href={restaurant.phoneHref} className="button button--gold"><Phone size={18} aria-hidden="true" /> Позвонить</a>
              <a href={restaurant.mapUrl} target="_blank" rel="noreferrer" className="button button--outline"><MapPin size={18} aria-hidden="true" /> Построить маршрут</a>
            </div>
          </Reveal>
          <Reveal className="contacts__details" delay={0.1}>
            <div><MapPin aria-hidden="true" /><span>Адрес</span><a href={restaurant.mapUrl} target="_blank" rel="noreferrer">{restaurant.address}</a></div>
            <div><Phone aria-hidden="true" /><span>Телефон</span><a href={restaurant.phoneHref}>{restaurant.phone}</a></div>
            <div><Clock3 aria-hidden="true" /><span>Режим работы</span><p>{restaurant.hours}</p></div>
            <div className="contacts__social"><span>Мы ВКонтакте</span><a href={restaurant.vkUrl} target="_blank" rel="noreferrer">vk.ru/tvishi_nsk <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
