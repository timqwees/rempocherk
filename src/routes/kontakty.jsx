import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import ContactCards from "@/components/studio/ContactCards";
import Faq from "@/components/site/Faq";
import ConsultationForm from "@/components/site/ConsultationForm";
import { CONTACTS, IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";
import { SITE_URL } from "@/components/site/seoSchema";

const CRUMBS = [{ label: "Главная", to: "/" }, { label: "Контакты", to: "/kontakty" }];

export const Route = createFileRoute("/kontakty")({
  head: () =>
    pageHead({
      title: "Контакты студии Почерк ремонта — дизайн интерьера и ремонт в Москве",
      description: `Телефон ${CONTACTS.phone}, ${CONTACTS.email}. ${CONTACTS.hours}. Бесплатный выезд на объект по Москве и области.`,
      path: "/kontakty",
      image: IMAGES.office,
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/kontakty`,
          about: { "@id": `${SITE_URL}/#studio` },
        },
        breadcrumbSchema(CRUMBS),
      ],
    }),
  component: ContactsPage,
});

function ContactsPage() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[CRUMBS[0], { label: "Контакты" }]}
        title="Контакты студии"
        lead="Позвоните, напишите или оставьте заявку — ответим в течение рабочего дня и договоримся о встрече в студии или на объекте."
        image={IMAGES.office}
        alt="Интерьер офиса, спроектированного студией Почерк ремонта"
        chips={[CONTACTS.phone, CONTACTS.hours]}
      />
      <ContactCards />
      <ConsultationForm />
      <Faq />
    </SiteShell>
  );
}