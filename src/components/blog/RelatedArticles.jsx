import ArticleCard from "./ArticleCard";
import { ARTICLES } from "./articles";

export default function RelatedArticles({ currentSlug }) {
  const items = ARTICLES.filter((article) => article.slug !== currentSlug).slice(0, 3);
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none">Читайте также</h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}