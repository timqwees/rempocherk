import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import MaskHeading from "./MaskHeading";
import AreaStepper from "./AreaStepper";
import DesignPackageOption from "./DesignPackageOption";
import LeadDialog from "./LeadDialog";
import { DESIGN_PACKAGES, rub } from "./calcData";

export default function DesignCost() {
  const [area, setArea] = useState(64);
  const [pkgId, setPkgId] = useState("full");
  const [open, setOpen] = useState(false);
  const pkg = DESIGN_PACKAGES.find((item) => item.id === pkgId);
  const total = (Number(area) || 0) * pkg.rate;

  return (
    <section id="design-cost" className="pb-20 pt-8 lg:pb-28 lg:pt-12">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <MaskHeading className="max-w-[760px] font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
          Стоимость дизайн-<em className="italic text-primary">проекта</em>
        </MaskHeading>

        <div className="mt-12 grid gap-3 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[28px] bg-card p-6 sm:p-8">
            <p className="text-[12px] text-foreground/55">Площадь</p>
            <div className="mt-3 max-w-[360px]">
              <AreaStepper id="design-area" value={area} onChange={setArea} />
            </div>
            <p className="mt-8 text-[12px] text-foreground/55">Что входит в проект</p>
            <div role="radiogroup" aria-label="Что входит в проект" className="mt-3 space-y-3">
              {DESIGN_PACKAGES.map((item) => (
                <DesignPackageOption key={item.id} pkg={item} checked={item.id === pkgId} onSelect={() => setPkgId(item.id)} />
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[28px] bg-foreground p-6 text-background sm:p-8">
            <div>
              <p className="text-[12px] text-background/55">Ориентировочная стоимость</p>
              <p className="mt-3 font-display text-[clamp(2.8rem,5vw,4.2rem)] leading-none" aria-live="polite">
                {rub(total)}
              </p>
              <p className="mt-3 text-[13px] text-background/60">
                {pkg.name} · {pkg.rate.toLocaleString("ru-RU")} ₽/м² × {Number(area) || 0} м²
              </p>
            </div>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground hover:bg-primary/90"
              >
                Получить точную стоимость
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
              <p className="mt-4 text-[12px] leading-relaxed text-background/50">
                Цифры примерные. Точную стоимость фиксируем в договоре после обмеров.
              </p>
            </div>
          </div>
        </div>
      </div>

      <LeadDialog
        open={open}
        onOpenChange={setOpen}
        title="Точная стоимость проекта"
        description="Оставьте контакты — уточним детали и пришлём расчёт."
        source="Сайт — калькулятор дизайн-проекта"
        defaultMessage={`Дизайн-проект: ${pkg.name}, ${Number(area) || 0} м², ориентир ${rub(total)}`}
      />
    </section>
  );
}