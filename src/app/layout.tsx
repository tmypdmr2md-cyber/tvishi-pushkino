import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileActions } from "@/components/MobileActions";
import { restaurant, siteUrl } from "@/content/restaurant";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Твиши — ресторан грузинской и европейской кухни в Пушкино",
    template: "%s | Твиши",
  },
  description:
    "Твиши — ресторан грузинской и европейской кухни в Пушкино. Хинкали, хачапури, блюда на мангале, европейская кухня и уютная атмосфера.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Твиши",
    title: "Твиши — ресторан грузинской и европейской кухни в Пушкино",
    description: restaurant.description,
    images: [{ url: "/images/branding/tvishi-wordmark.png", width: 2172, height: 724, alt: "Твиши" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Твиши — ресторан в Пушкино",
    description: restaurant.description,
    images: ["/images/branding/tvishi-wordmark.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2e2c",
  width: "device-width",
  initialScale: 1,
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  image: `${siteUrl}/images/branding/tvishi-wordmark.png`,
  url: siteUrl,
  telephone: restaurant.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1-й Некрасовский проезд, 6",
    addressLocality: "Пушкино",
    addressRegion: "Московская область",
    addressCountry: "RU",
  },
  openingHours: restaurant.openingHours,
  servesCuisine: ["Грузинская", "Европейская"],
  sameAs: [restaurant.vkUrl],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Перейти к содержанию</a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <MobileActions />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
