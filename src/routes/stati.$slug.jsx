import { createFileRoute, notFound } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ArticleHeader from "@/components/blog/ArticleHeader";
import ArticleBody from "@/components/blog/ArticleBody";
import ArticleCta from "@/components/blog/ArticleCta";
import RelatedArticles from "@/components/blog/RelatedArticles";
import ConsultationForm from "@/components/site/ConsultationForm";
import { getArticle } from "@/components/blog/articles";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";
import { SITE_URL } from "@/components/site/seoSchema";

const crumbsFor = (a) => [
  { label: "Главная", to: "/" },
  { label: "Статьи", to: "/stati" },
  { label: a.title, to: `/stati/${a.slug}` },
];

export const Route = createFileRoute("/stati/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData: a }) =>
    a
      ? pageHead({
          title: `${a.title} | Почерк ремонта`,
          description: a.description,
          path: `/stati/${a.slug}`,
          image: a.image,
          imageAlt: a.title,
          type: "article",
          schemas: [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: a.title,
              description: a.description,
              image: [a.image],
              datePublished: a.date,
              dateModified: a.date,
              inLanguage: "ru-RU",
              mainEntityOfPage: `${SITE_URL}/stati/${a.slug}`,
              author: { "@type": "Organization", name: "Почерк ремонта", url: SITE_URL },
              publisher: { "@id": `${SITE_URL}/#studio` },
            },
            breadcrumbSchema(crumbsFor(a)),
          ],
        })
      : {},
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const crumbs = crumbsFor(article);

  return (
    <SiteShell solidNav>
      <article>
        <ArticleHeader article={article} crumbs={[crumbs[0], crumbs[1], { label: article.title }]} />
        <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-24">
          <div className="lg:col-span-8">
            <ArticleBody article={article} />
          </div>
          <div className="lg:col-span-4">
            <ArticleCta service={article.service} />
          </div>
        </div>
      </article>
      <RelatedArticles currentSlug={article.slug} />
      <ConsultationForm />
    </SiteShell>
  );
}
