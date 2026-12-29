import { createFileRoute } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import ArticleCard from "@/components/blog/ArticleCard";
import ConsultationForm from "@/components/site/ConsultationForm";
import { ARTICLES } from "@/components/blog/articles";
import { IMAGES } from "@/components/site/siteData";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";
import { SITE_URL } from "@/components/site/seoSchema";

const CRUMBS = [{ label: "Главная", to: "/" }, { label: "Статьи", to: "/stati" }];

export const Route = createFileRoute("/stati/")({
  head: () =>
    pageHead({
      title: "Статьи о ремонте и дизайне интерьера в Москве | Почерк ремонта",
      description:
        "Экспертные статьи студии Почерк ремонта: цены на ремонт в Москве, состав дизайн-проекта, этапы ремонта под ключ, согласование перепланировки.",
      path: "/stati",
      image: IMAGES.blueprint,
      imageAlt: "Чертежи и образцы материалов — журнал о ремонте и дизайне интерьера",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Журнал студии Почерк ремонта",
          url: `${SITE_URL}/stati`,
          publisher: { "@id": `${SITE_URL}/#studio` },
          blogPost: ARTICLES.map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            url: `${SITE_URL}/stati/${a.slug}`,
            datePublished: a.date,
          })),
        },
        breadcrumbSchema(CRUMBS),
      ],
    }),
  component: ArticlesPage,
});

function ArticlesPage() {
  return (
    <SiteShell>
      <ServiceHero
        crumbs={[CRUMBS[0], { label: "Статьи" }]}
        title="Журнал о ремонте и дизайне интерьера"
        lead="Делимся опытом реальных объектов: цены, сроки, документы и решения, которые работают в московских квартирах."
        image={IMAGES.blueprint}
        alt="Чертежи и образцы материалов на столе архитектора"
        chips={[`${ARTICLES.length} статей`, "Пишут архитекторы студии"]}
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:gap-6 lg:px-12">
          {ARTICLES.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
      <ConsultationForm />
    </SiteShell>
  );
}
