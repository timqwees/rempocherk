import Faq from "@/components/site/Faq";
import Guarantees from "@/components/site/Guarantees";
import ConsultationForm from "@/components/site/ConsultationForm";
import SiteShell from "./SiteShell";
import ServiceHero from "./ServiceHero";
import ServiceIncludes from "./ServiceIncludes";
import ServicePrice from "./ServicePrice";
import ServiceProjects from "./ServiceProjects";
import RelatedServices from "./RelatedServices";

export default function ServicePage({ page }) {
  const crumbs = [
    { label: "Главная", to: "/" },
    { label: "Услуги", to: "/uslugi" },
    { label: page.name },
  ];

  return (
    <SiteShell>
      <ServiceHero
        crumbs={crumbs}
        title={page.h1}
        lead={page.lead}
        image={page.image}
        alt={page.alt}
        chips={[page.price, `Срок ${page.term}`]}
      />
      <ServiceIncludes name={page.name} items={page.includes} />
      <ServicePrice name={page.name} price={page.price} term={page.term} factors={page.factors} />
      <Guarantees />
      <ServiceProjects types={page.projectTypes} />
      <Faq items={page.faq} title={`Вопросы: ${page.name.toLowerCase()}`} />
      <RelatedServices currentPath={page.path} />
      <ConsultationForm />
    </SiteShell>
  );
}