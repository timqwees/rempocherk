import MaskHeading from "@/components/site/MaskHeading";
import Reveal from "@/components/site/Reveal";
import StudioLeads from "./StudioLeads";

const TEAM = [
  { count: "01", title: "Дизайнеры", text: "Ведут проект от брифа до авторского надзора и отвечают за соответствие чертежам." },
  { count: "02", title: "Инженеры", text: "Бесплатный замер, проверка стен и инженерных систем, электрика и сантехника по нормам СП." },
  { count: "03", title: "Прорабы и мастера", text: "Ведут объект каждый день и присылают фото- и видеоотчёты в мессенджер." },
  { count: "04", title: "Снабжение", text: "Закупка, доставка и подъём материалов с отчётом по чекам — вам не нужно ездить по магазинам." },
  { count: "05", title: "Сметчики", text: "Смета в трёх вариантах за 24 часа после замера, итог фиксируется в договоре." },
];

export default function StudioTeam() {
  return (
    <section className="mx-3 rounded-[32px] bg-card py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <MaskHeading className="font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em] lg:col-span-7">
            Одна команда — <em className="italic text-primary">весь ремонт</em>
          </MaskHeading>
          <p className="max-w-[420px] text-[14px] leading-relaxed text-foreground/65 lg:col-span-4 lg:col-start-9">
            Все этапы — проектирование, инженерия, стройка и комплектация — внутри студии.
            Ответственность за результат не делится между подрядчиками.
          </p>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TEAM.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.06} className="h-full rounded-[24px] bg-background p-6">
                <p className="font-display text-[56px] leading-none text-primary tabular-nums">{item.count}</p>
                <h3 className="mt-6 text-[15px] font-medium">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-foreground/60">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <StudioLeads />
      </div>
    </section>
  );
}