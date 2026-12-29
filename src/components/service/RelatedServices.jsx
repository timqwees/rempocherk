import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_LIST } from "./servicePages";

export default function RelatedServices({ currentPath, title = "Другие услуги студии" }) {
  const items = SERVICE_LIST.filter((page) => page.path !== currentPath);

  return (
    <section className="pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-none">{title}</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((page) => (
            <li key={page.path}>
              <Link
                to={page.path}
                className="group flex h-full flex-col justify-between gap-10 rounded-[24px] bg-card p-7 transition-colors hover:bg-secondary"
              >
                <span className="font-display text-[24px] leading-tight">{page.name}</span>
                <span className="flex items-center justify-between text-[13px] text-foreground/60">
                  {page.price}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}