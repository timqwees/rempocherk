import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { formatDate } from "./articles";

export default function ArticleCard({ article }) {
  return (
    <Link to="/stati/$slug" params={{ slug: article.slug }} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-card">
        <Image
          src={article.image}
          alt={article.title}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-center gap-3 text-[12px] text-foreground/55">
        <span className="rounded-full bg-secondary px-3 py-1 text-foreground">{article.category}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span>· {article.readTime}</span>
      </div>
      <h3 className="mt-3 font-display text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.05] transition-colors group-hover:text-primary">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-foreground/60">{article.description}</p>
    </Link>
  );
}