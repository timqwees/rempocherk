import { Check } from "lucide-react";
import MaskHeading from "@/components/site/MaskHeading";

export default function ServicePrice({ name, price, term, factors }) {
  return (
    <section className="mx-3 rounded-[32px] bg-secondary py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
        <div>
          <MaskHeading className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.95] tracking-[-0.02em]">
            Стоимость: {name.toLowerCase()}
          </MaskHeading>
          <p className="mt-8 font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-none text-primary">{price}</p>
          <p className="mt-3 text-[14px] text-foreground/60">Срок: {term}. Цена фиксируется в договоре.</p>
        </div>
        <div className="rounded-[28px] bg-background p-7 sm:p-9">
          <p className="text-[13px] text-foreground/55">От чего зависит итоговая цена</p>
          <ul className="mt-5 space-y-4">
            {factors.map((factor) => (
              <li key={factor} className="flex items-start gap-3 text-[15px]">
                <Check className="mt-0.5 h-4 w-4 flex-none text-primary" aria-hidden="true" />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}