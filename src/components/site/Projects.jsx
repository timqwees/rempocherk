import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ImageReveal from "./ImageReveal";
import MaskHeading from "./MaskHeading";
import { PROJECTS } from "./siteData";

// Bento layout on a 4-column grid: one hero tile, then wide and square tiles.
const BENTO = [
  "sm:col-span-2 lg:row-span-2",
  "sm:col-span-2",
  "",
  "",
  "sm:col-span-2",
  "sm:col-span-2",
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <MaskHeading className="font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] lg:col-span-6">
            Избранные <em className="italic text-primary">работы</em>
          </MaskHeading>
          <p className="max-w-[420px] text-[14px] leading-relaxed text-foreground/65 lg:col-span-4 lg:col-start-8 lg:pb-2">
            Портфолио дизайна интерьеров в Москве за последние два года: квартиры, дома,
            офисы, бутики и рестораны с ремонтом под ключ.
          </p>
          <span className="w-fit rounded-full bg-card px-3 py-1 text-[12px] tabular-nums text-foreground/50 lg:col-span-1 lg:col-start-12 lg:mb-2 lg:justify-self-end">
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-12 grid auto-rows-[300px] gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:auto-rows-[280px]">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.slug}
              to="/proekty/$slug"
              params={{ slug: project.slug }}
              className={"group relative block " + (BENTO[index] ?? "")}
            >
              <ImageReveal src={project.image} alt={project.alt} className="h-full w-full" />
              <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />

              <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] tabular-nums text-foreground backdrop-blur">
                {String(index + 1).padStart(2, "0")} · {project.type}
              </span>

              <div className="absolute inset-x-5 bottom-5 text-background">
                <h3 className="font-display text-[clamp(1.4rem,1.9vw,2rem)] leading-tight">{project.title}</h3>
                <p className="mt-1 text-[12px] text-background/70">{project.meta}</p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/proekty"
          className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-foreground px-6 text-[14px] font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Все проекты
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}