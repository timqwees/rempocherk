import { CalendarCheck, FileSignature, ShieldCheck, Eye } from "lucide-react";
import MaskHeading from "./MaskHeading";
import { STATS } from "./siteData";

const ITEMS = [
  { icon: ShieldCheck, title: "Гарантия 3 года", text: "На все работы, прописана в договоре; на пакет «Премиум» — 5 лет. При передаче — инструкция по эксплуатации инженерии." },
  { icon: FileSignature, title: "Фиксированная смета", text: "Смета закрепляется в договоре и не меняется без письменного согласования с вами." },
  { icon: Eye, title: "Авторский надзор", text: "Автор проекта ведёт объект до сдачи и отвечает за соответствие чертежам." },
  { icon: CalendarCheck, title: "Фотоотчёт каждый день", text: "Фото и видео со стройки в мессенджере, приёмка скрытых работ по чек-листу и оплата по этапам." },
];

export default function Guarantees() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <MaskHeading className="font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.02em]">
            Гарантии и <em className="italic text-primary">ответственность</em>
          </MaskHeading>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-[12px] leading-snug text-foreground/55">{stat.label}</dt>
                <dd className="font-display text-[34px] leading-none">{stat.value}{stat.suffix}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-[24px] bg-card p-7">
              <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-8 font-display text-[24px] leading-tight">{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-foreground/65">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}