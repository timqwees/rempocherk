import { ArrowUpRight } from "lucide-react";
import ParallaxImage from "./ParallaxImage";
import { DIRECTIONS } from "./siteData";

export default function Directions() {
  return (
    <section id="directions" aria-label="Направления" className="pb-12 lg:pb-16">
      <div className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {DIRECTIONS.map((item, index) => (
          <article
            key={item.title}
            className={
              "group relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[28px] p-6 text-background lg:p-8 " +
              (index === 0 ? "lg:col-span-7" : "lg:col-span-5")
            }
          >
            <ParallaxImage src={item.image} alt={item.alt} className="!absolute inset-0 !rounded-none bg-card" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />

            <span className="absolute left-6 top-6 rounded-full bg-background/15 px-3 py-1 text-[11px] tabular-nums backdrop-blur-md lg:left-8 lg:top-8">
              {item.number}
            </span>
            <a
              href="#consultation"
              aria-label={`Обсудить: ${item.title}`}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-background text-foreground transition-transform duration-500 group-hover:rotate-45 lg:right-8 lg:top-8"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="relative">
              <h3 className="font-display text-[clamp(2rem,3vw,2.8rem)] leading-none">{item.title}</h3>
              <p className="mt-3 max-w-[480px] text-[14px] leading-relaxed text-background/75">{item.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.points.map((point) => (
                  <li key={point} className="rounded-full bg-background/15 px-3.5 py-1.5 text-[12px] backdrop-blur-md">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}