import { SITE_URL } from "@/components/site/seoSchema";

const ld = (data) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.to}`,
    })),
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function pageHead({ title, description, path, image, imageAlt = title, type = "website", schemas = [] }) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Почерк ремонта" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map(ld),
  };
}

export function serviceHead(page) {
  const crumbs = [
    { label: "Главная", to: "/" },
    { label: "Услуги", to: "/uslugi" },
    { label: page.name, to: page.path },
  ];
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.name,
    description: page.metaDescription,
    url: `${SITE_URL}${page.path}`,
    image: page.image,
    provider: { "@id": `${SITE_URL}/#studio` },
    areaServed: [
      { "@type": "City", name: "Москва" },
      { "@type": "AdministrativeArea", name: "Московская область" },
    ],
    offers: { "@type": "Offer", priceCurrency: "RUB", description: page.price },
  };
  return pageHead({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    image: page.image,
    imageAlt: page.h1,
    schemas: [service, breadcrumbSchema(crumbs), faqSchema(page.faq)],
  });
}
