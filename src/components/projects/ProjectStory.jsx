import { Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const ROWS = (p) => [
  { label: "Локация", value: p.location },
  { label: "Площадь", value: p.area },
  { label: "Год", value: p.year },
  { label: "Срок реализации", value: p.duration },
];

export default function ProjectStory({ project }) {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <aside className="lg:col-span-4">
          <dl className="divide-y divide-border rounded-[24px] bg-card px-6">
            {ROWS(project).map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-4 text-[14px]">
                <dt className="text-foreground/55">{row.label}</dt>
                <dd className="text-right">{row.value}</dd>
              </div>
            ))}
            <div className="py-4">
              <dt className="text-[14px] text-foreground/55">Услуги</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span key={service} className="rounded-full bg-secondary px-3 py-1 text-[12px]">
                    {service}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>

        <div className="space-y-12 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none">Задача</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-foreground/75">{project.challenge}</p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none">Решение</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-foreground/75">{project.solution}</p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-3">
            {project.facts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5 rounded-[20px] bg-card p-5 text-[14px] leading-snug">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}