import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function ProjectCard({ project, className = "" }) {
  return (
    <Link
      to="/proekty/$slug"
      params={{ slug: project.slug }}
      className={"group relative block overflow-hidden rounded-[24px] bg-card " + className}
    >
      <Image
        src={project.image}
        alt={project.alt}
        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] text-foreground backdrop-blur">
        {project.type}
      </span>
      <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="absolute inset-x-5 bottom-5 text-background">
        <h3 className="font-display text-[clamp(1.4rem,1.9vw,2rem)] leading-tight">{project.title}</h3>
        <p className="mt-1 text-[12px] text-background/70">{project.meta}</p>
      </div>
    </Link>
  );
}