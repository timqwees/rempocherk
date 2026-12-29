import { Image } from "@/components/ui/image";
import Breadcrumbs from "@/components/service/Breadcrumbs";
import { formatDate } from "./articles";

export default function ArticleHeader({ article, crumbs }) {
  return (
    <header className="mx-auto w-full max-w-[1360px] px-5 pt-32 sm:px-8 lg:px-12 lg:pt-40">
      <Breadcrumbs items={crumbs} tone="light" />
      <div className="mt-8 flex flex-wrap items-center gap-3 text-[13px] text-foreground/55">
        <span className="rounded-full bg-secondary px-3 py-1 text-foreground">{article.category}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span>· {article.readTime} чтения</span>
        <span>· Редакция студии «Почерк ремонта»</span>
      </div>
      <h1 className="mt-6 max-w-[980px] font-display text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[0.95] tracking-[-0.02em]">
        {article.title}
      </h1>
      <div className="mt-10 aspect-[16/9] overflow-hidden rounded-[32px] bg-card lg:aspect-[21/9]">
        <Image src={article.image} alt={article.title} className="h-full w-full" />
      </div>
    </header>
  );
}