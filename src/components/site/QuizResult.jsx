import { Check } from "lucide-react";
import { rub } from "./calcData";

export default function QuizResult({ total, onReset }) {
  return (
    <div role="status" className="rounded-[24px] bg-secondary/50 p-8 sm:p-10">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mt-6 text-[13px] text-foreground/60">Предварительная стоимость работ</p>
      <p className="mt-2 font-display text-[clamp(2.6rem,5vw,4rem)] leading-none">от {rub(total)}</p>
      <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-foreground/70">
        Перезвоним в течение рабочего дня, уточним детали и подготовим точную смету. Чистовые
        материалы и мебель считаются отдельно.
      </p>
      <button type="button" onClick={onReset} className="mt-6 text-[13px] font-medium text-foreground/60 underline-offset-4 hover:text-foreground hover:underline">
        Пройти расчёт заново
      </button>
    </div>
  );
}