import { useState } from "react";
import { PROJECTS } from "@/components/site/siteData";
import ProjectCard from "./ProjectCard";
import { PROJECT_TYPES } from "./projectDetails";

export default function ProjectGrid() {
  const [type, setType] = useState("Все");
  const items = type === "Все" ? PROJECTS : PROJECTS.filter((project) => project.type === type);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Тип объекта">
          {PROJECT_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              aria-pressed={type === item}
              className={
                "rounded-full px-4 py-2 text-[13px] transition-colors " +
                (type === item ? "bg-foreground text-background" : "bg-card text-foreground/70 hover:bg-secondary")
              }
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <ProjectCard key={project.slug} project={project} className="aspect-[4/5]" />
          ))}
        </div>
      </div>
    </section>
  );
}