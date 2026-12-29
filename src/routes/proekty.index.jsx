import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Testimonials from "@/components/site/Testimonials";
import ConsultationForm from "@/components/site/ConsultationForm";
import { IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";

const CRUMBS = [{ label: "Главная", to: "/" }, { label: "Проекты", to: "/proekty" }];

export const Route = createFileRoute("/proekty/")({
  head: () =>
    pageHead({
      title: "Портфолио: дизайн интерьеров и ремонт в Москве | Почерк ремонта",
      description:
        "Реализованные проекты студии Почерк ремонта: квартиры, пентхаусы, офисы, бутики и рестораны в Москве. Площадь, сроки, задачи и решения по каждому объекту.",
      path: "/proekty",
      image: IMAGES.living,
      imageAlt: "Реализованный интерьер квартиры в Москве — портфолио студии «Почерк ремонта»",
      schemas: [breadcrumbSchema(CRUMBS)],
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[CRUMBS[0], { label: "Проекты" }]}
        title="Портфолио: интерьеры, которые мы спроектировали и построили"
        lead="Каждый объект — с реальными сроками, площадью и решениями. Квартиры и дома, офисы, ритейл и рестораны в Москве."
        image={IMAGES.living}
        alt="Гостиная квартиры на Патриарших — проект студии Почерк ремонта"
        chips={["92 отзыва заказчиков", "Гарантия 3 года"]}
      />
      <ProjectGrid />
      <Testimonials />
      <div className="h-16 lg:h-24" />
      <ConsultationForm />
    </SiteShell>
  );
}
