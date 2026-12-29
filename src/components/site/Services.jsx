import { useState } from "react";
import { useMotionValue } from "framer-motion";
import MaskHeading from "./MaskHeading";
import Reveal from "./Reveal";
import ServicePreview from "./ServicePreview";
import ServiceRow from "./ServiceRow";
import { SERVICES } from "./siteData";

export default function Services() {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  return (
    <section id="services" className="pb-20 pt-8 lg:pb-28 lg:pt-12">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <MaskHeading className="max-w-[620px] font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
            Цены на дизайн и <em className="italic text-primary">ремонт</em>
          </MaskHeading>
          <Reveal className="max-w-[420px] text-[14px] leading-relaxed text-foreground/65 lg:pb-2">
            Цены для бюджета выше среднего: премиальные материалы, инженерия и авторский
            надзор уже включены в работу.
          </Reveal>
        </div>

        <div
          className="relative mt-14 border-b border-foreground/15"
          onMouseMove={handleMove}
          onMouseLeave={() => setActive(null)}
        >
          <ServicePreview x={x} y={y} active={active} />
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.title}
              service={service}
              index={index}
              active={active}
              onEnter={() => setActive(index)}
            />
          ))}
        </div>

        <p className="mt-6 max-w-[760px] text-[12px] leading-relaxed text-foreground/50">
          Итоговая смета фиксируется в договоре после обмеров. Стоимость зависит от площади,
          состояния объекта и уровня отделки.
        </p>
      </div>
    </section>
  );
}