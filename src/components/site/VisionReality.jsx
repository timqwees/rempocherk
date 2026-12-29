import BeforeAfter from "./BeforeAfter";
import MaskHeading from "./MaskHeading";
import Reveal from "./Reveal";

const BEFORE =
  "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/385c890e46e9966da84aaee333e58c6b_generated_image.png";
const AFTER =
  "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/f7ec5e22ce8db9515b31c2dc5b305099_generated_image.png";

const FACTS = [
  { value: "1:1", label: "Визуализация и готовый объект совпадают до розетки" },
  { value: "40+", label: "Листов рабочей документации на квартиру" },
  { value: "60 м²+", label: "Квартиры, дома, офисы, бутики и рестораны" },
];

export default function VisionReality() {
  return (
    <section id="vision" className="py-12 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-card p-6 lg:col-span-4 lg:p-8">
          <div>
            <MaskHeading className="font-display text-[clamp(2.3rem,3.6vw,3.4rem)] leading-[0.95] tracking-[-0.02em]">
              Проект, который <em className="italic text-primary">совпадает</em> с реальностью
            </MaskHeading>
            <p className="mt-5 text-[14px] leading-relaxed text-foreground/65">
              Сначала строим объект в 3D, затем на площадке. Потяните ползунок и сравните
              визуализацию с готовой гостиной.
            </p>
          </div>

          <dl className="grid gap-5">
            {FACTS.map((fact) => (
              <div key={fact.value} className="flex flex-row-reverse items-baseline justify-end gap-4 border-t border-foreground/10 pt-4">
                <dt className="text-[12px] leading-snug text-foreground/55">{fact.label}</dt>
                <dd className="w-[5.5rem] shrink-0 font-display text-[2rem] leading-none">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal className="lg:col-span-8">
          <BeforeAfter before={BEFORE} after={AFTER} className="lg:aspect-auto lg:h-full lg:min-h-[520px]" />
        </Reveal>
      </div>
    </section>
  );
}