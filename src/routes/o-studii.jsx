import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import About from "@/components/site/About";
import StudioTeam from "@/components/studio/StudioTeam";
import Process from "@/components/site/Process";
import Guarantees from "@/components/site/Guarantees";
import Testimonials from "@/components/site/Testimonials";
import ConsultationForm from "@/components/site/ConsultationForm";
import { IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";

const CRUMBS = [{ label: "Главная", to: "/" }, { label: "О студии", to: "/o-studii" }];

export const Route = createFileRoute("/o-studii")({
  head: () =>
    pageHead({
      title: "О студии Почерк ремонта — архитекторы, инженеры и строители в Москве",
      description:
        "Студия дизайна интерьера и ремонта Почерк ремонта: 92 отзыва на 2ГИС, Яндекс Картах и Профи.ру, рейтинг 5,0, гарантия 3 года по договору. Команда, реквизиты и принципы работы.",
      path: "/o-studii",
      image: IMAGES.blueprint,
      schemas: [breadcrumbSchema(CRUMBS)],
    }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[CRUMBS[0], { label: "О студии" }]}
        title="Студия, которая проектирует и строит сама"
        lead="Создаём интерьеры квартир, домов и коммерческих пространств в Москве и области. Замер, смета, закупка, стройка и контроль — один подрядчик и один договор."
        image={IMAGES.blueprint}
        alt="Рабочие чертежи и образцы материалов в студии Почерк ремонта"
        chips={["92 отзыва", "Рейтинг 5,0", "Гарантия 3 года"]}
      />
      <About />
      <StudioTeam />
      <Guarantees />
      <Process />
      <div className="h-3" />
      <Testimonials />
      <div className="h-16 lg:h-24" />
      <ConsultationForm />
    </SiteShell>
  );
}