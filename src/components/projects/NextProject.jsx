import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function NextProject({ project }) {
  return (
    <section className="pb-16 lg:pb-24">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/proekty/$slug"
          params={{ slug: project.slug }}
          className="group grid items-center gap-6 rounded-[28px] bg-card p-3 sm:grid-cols-[220px_1fr_auto] sm:pr-8"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-[20px]">
            <Image
              src={project.image}
              alt={project.alt}
              className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="px-3 sm:px-0">
            <p className="text-[12px] text-foreground/50">Следующий проект</p>
            <p className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none">{project.title}</p>
            <p className="mt-2 text-[13px] text-foreground/55">{project.meta}</p>
          </div>
          <span className="mx-3 mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:translate-x-1 sm:m-0">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}