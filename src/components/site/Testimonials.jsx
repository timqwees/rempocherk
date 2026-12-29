import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MaskHeading from "./MaskHeading";
import TestimonialControls from "./TestimonialControls";
import { EASE } from "./motion";
import { TESTIMONIALS } from "./siteData";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const item = TESTIMONIALS[current];

  return (
    <section id="testimonials" aria-label="Отзывы заказчиков" className="mx-3 overflow-hidden rounded-[32px] bg-foreground py-20 text-background lg:py-28">
      <div className="mx-auto grid w-full max-w-[1360px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <div>
            <MaskHeading className="font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
              Отзывы <em className="italic text-secondary">заказчиков</em>
            </MaskHeading>
            <p className="mt-6 max-w-[340px] text-[14px] leading-relaxed text-background/65">
              92 отзыва на 2ГИС, Яндекс Картах, Профи.ру, YouDo, Отзовике и Авито. Каждый — со
              ссылкой на источник.
            </p>
          </div>
          <TestimonialControls current={current} onChange={setCurrent} />
        </div>

        <div aria-live="polite" className="relative min-h-[380px] lg:col-span-7 lg:col-start-6 lg:min-h-[440px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-16 font-display text-[220px] leading-none text-primary/40 lg:-left-10 lg:-top-24 lg:text-[300px]"
          >
            “
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={current}
              className="relative"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <blockquote className="font-display text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.18] tracking-[-0.01em]">
                {item.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 text-[13px]">
                <span className="h-px w-10 bg-secondary" aria-hidden="true" />
                <span>
                  <span className="font-medium">{item.name}</span>
                  <span className="ml-3 text-background/55">{item.project}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 text-secondary underline-offset-4 hover:underline"
                  >
                    Отзыв на {item.source}
                  </a>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}