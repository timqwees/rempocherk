import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import PriceTable from "@/components/prices/PriceTable";
import Guarantees from "@/components/site/Guarantees";
import Faq from "@/components/site/Faq";
import ConsultationForm from "@/components/site/ConsultationForm";
import { PRICE_FAQ, PRICE_GROUPS } from "@/components/prices/pricesData";
import { IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, faqSchema, pageHead } from "@/components/service/pageHead";

const CRUMBS = [{ label: "Главная", to: "/" }, { label: "Цены", to: "/ceny" }];

export const Route = createFileRoute("/ceny")({
  head: () =>
    pageHead({
      title: "Цены на дизайн интерьера и ремонт в Москве | Почерк ремонта",
      description:
        "Стоимость дизайн-проекта от 2 900 ₽/м², ремонта под ключ от 8 000 ₽/м², комплектации 8–12%. Прозрачные цены студии Почерк ремонта, фиксированная смета в договоре.",
      path: "/ceny",
      image: IMAGES.kitchen,
      imageAlt: "Кухня-гостиная с индивидуальной мебелью — дизайн интерьера в Москве",
      schemas: [breadcrumbSchema(CRUMBS), faqSchema(PRICE_FAQ)],
    }),
  component: PricesPage,
});

function PricesPage() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[CRUMBS[0], { label: "Цены" }]}
        title="Цены на дизайн и ремонт в Москве"
        lead="Открытые расценки на 2026 год. Точную смету фиксируем в договоре после дизайн-проекта — она не меняется без вашего согласия."
        image={IMAGES.kitchen}
        alt="Кухня-гостиная с дубовыми фасадами — проект студии Почерк ремонта"
        chips={["Дизайн от 2 900 ₽/м²", "Ремонт от 8 000 ₽/м²"]}
      />
      <div className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
        {PRICE_GROUPS.map((group) => (
          <PriceTable key={group.title} group={group} />
        ))}
      </div>
      <Guarantees />
      <Faq items={PRICE_FAQ} title="Вопросы о стоимости" />
      <ConsultationForm />
    </SiteShell>
  );
}
