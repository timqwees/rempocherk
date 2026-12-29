import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SERVICE_LIST } from "./servicePages";

export default function ServiceCards() {
  return (
    <section className="pt-20 lg:pt-28">
      <ul className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3 lg:px-12">
        {SERVICE_LIST.map((page) => (
          <li key={page.path}>
            <Link to={page.path} className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[28px] p-7 text-background transition-transform duration-300 hover:-translate-y-0.5 lg:p-9">
              <Image src={page.image} alt={page.alt} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
              <span className="absolute right-7 top-7 grid h-11 w-11 place-items-center rounded-full bg-background text-foreground transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="relative">
                <h2 className="font-display text-[clamp(2rem,3vw,2.8rem)] leading-none">{page.name}</h2>
                <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-background/75">{page.lead}</p>
                <p className="mt-5 text-[13px] text-background/85">{page.price} · {page.term}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}