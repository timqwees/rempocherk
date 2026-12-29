import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import MaskHeading from "./MaskHeading";
import ConsultationPoints from "./ConsultationPoints";
import LeadDialog from "./LeadDialog";

export default function StartConsultation() {
  const [open, setOpen] = useState(false);

  return (
    <section id="consultation" className="mx-3 rounded-[32px] bg-foreground py-20 text-background lg:py-28">
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[13px] text-secondary">Не знаете, с чего начать ремонт?</p>
          <MaskHeading className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.02em]">
            Ваш будущий интерьер — наша забота о его <em className="italic text-secondary">реализации</em>
          </MaskHeading>
          <p className="mt-6 max-w-[460px] text-[14px] leading-relaxed text-background/70">
            Расскажите нам о своей квартире и пожеланиях. Мы поможем определиться со стилем
            интерьера, оценить бюджет и составить пошаговый план реализации вашего проекта.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#remont-calc"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground hover:bg-primary/90"
            >
              Рассчитать мой проект
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-12 items-center rounded-full border border-background/30 px-6 text-[14px] font-medium text-background hover:bg-background hover:text-foreground"
            >
              Помогите мне начать
            </button>
          </div>
        </div>

        <ConsultationPoints />
      </div>

      <LeadDialog
        open={open}
        onOpenChange={setOpen}
        title="Помогите мне начать"
        description="Оставьте контакты — перезвоним и договоримся о бесплатной консультации."
        source="Сайт — первая консультация"
      />
    </section>
  );
}