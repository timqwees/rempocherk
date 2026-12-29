import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export default function ArticleCta({ service }) {
  return (
    <aside className="rounded-[28px] bg-foreground p-7 text-background lg:sticky lg:top-28">
      <p className="font-display text-[30px] leading-[1.05]">Нужна консультация по вашему объекту?</p>
      <p className="mt-4 text-[14px] leading-relaxed text-background/70">
        Архитектор студии разберёт задачу, назовёт сроки и вилку бюджета. Первая встреча бесплатно.
      </p>
      <a
        href="#consultation"
        className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary text-[14px] font-medium text-primary-foreground"
      >
        Получить консультацию
      </a>
      <Link
        to={service.to}
        className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-background/10 text-[14px] transition-colors hover:bg-background/20"
      >
        Услуга: {service.label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </aside>
  );
}