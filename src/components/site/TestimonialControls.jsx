import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "./siteData";

const BUTTON =
  "flex h-12 w-12 items-center justify-center rounded-full border border-background/25 transition-colors duration-300 hover:border-background hover:bg-background hover:text-foreground";

export default function TestimonialControls({ current, onChange }) {
  const total = TESTIMONIALS.length;
  const go = (step) => onChange((current + step + total) % total);

  return (
    <div>
      <div className="flex gap-2">
        {TESTIMONIALS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onChange(index)}
            aria-label={`Отзыв ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
            className="relative h-8 flex-1"
          >
            <span className="absolute inset-x-0 top-1/2 h-px bg-background/20" />
            <span
              className={
                "absolute left-0 top-1/2 h-px bg-secondary transition-all duration-700 " +
                (index === current ? "w-full" : "w-0")
              }
            />
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="font-display text-[28px] tabular-nums leading-none">
          {String(current + 1).padStart(2, "0")}
          <span className="text-background/35"> / {String(total).padStart(2, "0")}</span>
        </span>
        <div className="flex gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Предыдущий отзыв" className={BUTTON}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Следующий отзыв" className={BUTTON}>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}