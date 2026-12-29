import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import MaskHeading from "@/components/site/MaskHeading";
import { PROJECTS } from "@/components/site/siteData";

export default function ServiceProjects({ types }) {
  const projects = PROJECTS.filter((project) => types.includes(project.type)).slice(0, 3);

  return (
    <section className="pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <MaskHeading className="font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.02em]">
          Реализованные проекты
        </MaskHeading>
        <ul className="mt-12 grid gap-3 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title}>
              <Link to="/proekty/$slug" params={{ slug: project.slug }} className="group block">
              <div className="aspect-[4/5] overflow-hidden rounded-[24px] bg-card">
                <Image
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-display text-[24px] leading-tight">{project.title}</h3>
              <p className="mt-1 text-[13px] text-foreground/55">{project.meta}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}