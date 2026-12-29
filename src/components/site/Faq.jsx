import { Plus } from "lucide-react";
import MaskHeading from "./MaskHeading";
import { FAQ } from "./siteData";

export default function Faq({ items = FAQ, title = "Вопросы о дизайне и ремонте" }) {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <MaskHeading className="font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
              {title}
            </MaskHeading>
            <p className="mt-5 max-w-[300px] text-[14px] leading-relaxed text-foreground/65">
              Не нашли ответ? Напишите в форме ниже — вернёмся с деталями в течение рабочего
              дня.
            </p>
          </div>

          <div className="border-t border-foreground/15">
            {items.map((item) => (
              <details key={item.q} className="group border-b border-foreground/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[22px] leading-snug transition-colors group-hover:text-primary sm:text-[25px]">
                    {item.q}
                  </span>
                  <Plus
                    className="mt-1 h-4 w-4 flex-none text-primary transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[620px] pb-7 pr-8 text-[14px] leading-relaxed text-foreground/65">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}