import { CONTACTS, FAQ, IMAGES, LEGAL, LOGOS, REVIEW_PROFILES, SERVICES, TESTIMONIALS } from "./siteData";

export const SITE_URL = "https://rempocherk.ru";

export const SEO = {
  title: "Дизайн интерьера и ремонт под ключ в Москве — студия Почерк ремонта",
  description:
    "Дизайн-проект интерьера и ремонт квартир под ключ в Москве от 13 000 ₽/м². Смета в договоре, ежедневные фотоотчёты, гарантия 3 года. 92 отзыва, рейтинг 5,0.",
};

const business = {
  "@context": "https://schema.org",
  "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
  "@id": `${SITE_URL}/#studio`,
  name: "Почерк ремонта",
  legalName: LEGAL.name,
  taxID: LEGAL.inn,
  description:
    "Студия дизайна интерьера и ремонта под ключ в Москве: дизайн-проекты, ремонт и комплектация квартир, домов, офисов, бутиков и ресторанов.",
  url: SITE_URL,
  image: IMAGES.living,
  logo: LOGOS.full,
  telephone: CONTACTS.phone,
  email: CONTACTS.email,
  priceRange: "от 4 900 ₽/м²",
  foundingDate: "2021",
  sameAs: [...REVIEW_PROFILES.map((profile) => profile.url), CONTACTS.telegram, "https://pkvartira.ru"],
  knowsAbout: [
    "Дизайн интерьера",
    "Дизайн-проект квартиры",
    "Ремонт квартир под ключ",
    "Авторский надзор",
    "Комплектация интерьера",
    "Дизайн коммерческих помещений",
    "Инженерные системы",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    reviewCount: "92",
  },
  review: TESTIMONIALS.map((item) => ({
    "@type": "Review",
    author: { "@type": "Person", name: item.name },
    reviewBody: item.quote,
    publisher: { "@type": "Organization", name: item.source },
    url: item.url,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACTS.address,
    addressLocality: "Москва",
    addressCountry: "RU",
  },
  geo: { "@type": "GeoCoordinates", latitude: 55.682374, longitude: 37.620376 },
  areaServed: [
    { "@type": "City", name: "Москва" },
    { "@type": "AdministrativeArea", name: "Московская область" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "22:00",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги по дизайну интерьера и ремонту",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.text,
        url: `${SITE_URL}${service.path}`,
      },
      description: service.price,
    })),
  },
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Почерк ремонта",
  inLanguage: "ru-RU",
  publisher: { "@id": `${SITE_URL}/#studio` },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "#faq details p"],
  },
};

export const HOME_SCHEMA_SCRIPTS = [business, website, faq].map((data) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
}));
