import type { Metadata } from "next";
import "./globals.css";
import { announcementItems } from "./_components/data";
import { AnnouncementStrip } from "./_components/AnnouncementStrip";
import Header from "./_components/Header";
import { Footer } from "./_components/Footer";
import MobileCTA from "./_components/mobile-cta";
import GoogleConsent from "./_components/google-consent";
import GclidStore from "./_components/gclid-store";
import CallTracking from "./_components/call-tracking";

const faviconDataUri = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M16 4C16 4 8 12 8 18.5C8 23.2 11.6 26 16 26C20.4 26 24 23.2 24 18.5C24 12 16 4 16 4Z' fill='%230B6E68' opacity='0.3'/><path d='M20.5 13C20.5 13 18 16 18 18.5C18 21 19.8 22 20.5 22C21.2 22 23 21 23 18.5C23 16 20.5 13 20.5 13Z' fill='%230B6E68'/><path d='M16 20C16 20 14 17 14 15.5C14 14.5 14.8 14 16 14C16 14 17 14.5 17 15.5C17 17 16 20 16 20Z' fill='%230B6E68'/></svg>`;

export const metadata: Metadata = {
  title: {
    default: "GleamClean, Най-добрата фирма за почистване в София | Еко препарати",
    template: "%s | GleamClean София",
  },
  description:
    "GleamClean , Най-добрата фирма за професионално почистване в София. Почистване на домове, офиси, след ремонт със сертифицирани еко препарати. Безплатна консултация и точна оферта до 1 час.",
  icons: {
    icon: faviconDataUri,
  },
  metadataBase: new URL("https://www.gleamclean.bg"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    siteName: "GleamClean",
    title: "GleamClean , Най-добрата фирма за почистване в София",
    description:
      "Професионално почистване на домове и офиси в София с еко препарати. 500+ доволни клиенти, 5+ години опит. Безплатна консултация.",
    images: [{ url: "/gleamclean.webp", width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GleamClean",
  description:
    "Най-добрата фирма за професионално почистване в София. Почистване на домове, офиси, след ремонт със сертифицирани еко препарати Tana Professional. Безплатна консултация и точна оферта до 1 час.",
  image: "https://www.gleamclean.bg/gleamclean.webp",
  telephone: "+359889544664",
  email: "office@gleamclean.bg",
  url: "https://www.gleamclean.bg",
  sameAs: ["https://share.google/0EXEmySlUmPURo8Jx"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "София",
    addressCountry: "BG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.6977,
    longitude: 23.3219,
  },
  areaServed: {
    "@type": "City",
    name: "София",
  },
  priceRange: "€€",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "500",
    bestRating: "5",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги за почистване",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Основно почистване на домове" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: "3", priceCurrency: "EUR", unitText: "кв.м" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Дълбоко почистване с пара" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: "5", priceCurrency: "EUR", unitText: "кв.м" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Почистване на офиси" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: "3", priceCurrency: "EUR", unitText: "кв.м" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Почистване след ремонт" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: "5", priceCurrency: "EUR", unitText: "кв.м" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Абонаментно почистване" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: "60", priceCurrency: "EUR", unitText: "посещение" },
      },
    ],
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "VIVAFARMA SOLUTIONS" },
      reviewBody: "Доволен съм от почистването. Ползвам ги от няколко месеца и качеството на услугата е постоянно.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Ренелина Янкова Тапанска" },
      reviewBody: "Изключително съм доволна от услугите на Gleam Clean. Вече няколко пъти им се доверявам и не са ме разочаровали. Препоръчвам с две ръце.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Антония Янакиева" },
      reviewBody: "Изключително доволна съм и препоръчвам с две ръце. Бързо се отзоваха и си свършиха работата безупречно!",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.fontshare.com" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=chillax@400,500,600,700&f[]=satoshi@400,500,700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css"
        />
        {/* Google Consent Mode v2 + Google Ads tag (AW-17723931278).
             Consent defaults MUST run before any Google tag loads. The Ads
             gtag.js is injected dynamically from here because React hoists
             <script async src> tags to the top of <head>, which would start
             loading gtag.js before the defaults execute.
             The Ads tag runs on its OWN dataLayer (adsDataLayer, via the
             l= param): GTM (GTM-TJQ9V3S7) replaces window.dataLayer when it
             initializes, which strands gtag commands sent through the shared
             layer — verified in browser tests. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',ads_data_redaction:true,url_passthrough:true,wait_for_update:500});
gtag('set', 'ads_data_redaction', true);
window.adsDataLayer=window.adsDataLayer||[];function gtag_ads(){adsDataLayer.push(arguments);}
gtag_ads('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',ads_data_redaction:true,url_passthrough:true,wait_for_update:500});
gtag_ads('set', 'ads_data_redaction', true);
gtag_ads('js', new Date());
gtag_ads('config', 'AW-17723931278');
(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=AW-17723931278&l=adsDataLayer';document.head.appendChild(s);})();`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TJQ9V3S7');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* GTM noscript fallback — only rendered when JavaScript is disabled */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TJQ9V3S7"
            height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe>
        </noscript>
        <Header />
        <AnnouncementStrip items={announcementItems} />
        {children}
        <Footer />
        <MobileCTA />
        <GoogleConsent />
        <GclidStore />
        <CallTracking />
      </body>
    </html>
  );
}
