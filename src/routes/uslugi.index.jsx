import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import ServiceCards from "@/components/service/ServiceCards";
import Guarantees from "@/components/site/Guarantees";
import ConsultationForm from "@/components/site/ConsultationForm";
import { IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";

const TITLE = "Услуги: дизайн интерьера и ремонт под ключ в Москве | Почерк ремонта";
const DESCRIPTION =
  "Все услуги студии Почерк ремонта: дизайн-проекты квартир и домов, ремонт под ключ, комплектация и дизайн коммерческих помещений в Москве. Цены и сроки.";

export const Route = createFileRoute("/uslugi/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/uslugi",
      image: IMAGES.blueprint,
      imageAlt: "Чертежи и образцы материалов — услуги дизайна и ремонта в Москве",
      schemas: [breadcrumbSchema([{ label: "Главная", to: "/" }, { label: "Услуги", to: "/uslugi" }])],
    }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[{ label: "Главная", to: "/" }, { label: "Услуги" }]}
        title="Услуги студии: дизайн интерьера и ремонт в Москве"
        lead="Проектируем, строим и комплектуем квартиры, дома и коммерческие пространства одной командой — с фиксированной сметой и гарантией 3 года."
        image={IMAGES.blueprint}
        alt="Чертежи и образцы материалов студии Почерк ремонта"
      />
      <ServiceCards />
      <Guarantees />
      <ConsultationForm />
    </SiteShell>
  );
}
