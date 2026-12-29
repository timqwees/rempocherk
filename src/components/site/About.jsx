import ParallaxImage from "./ParallaxImage";
import MaskHeading from "./MaskHeading";
import { IMAGES } from "./siteData";

const PRINCIPLES = [
  {
    title: "Проект, а не картинка",
    text: "Каждая визуализация подкреплена чертежами, узлами и ведомостями — по ним работают подрядчики и принимается объект.",
  },
  {
    title: "Прозрачный бюджет",
    text: "Смета разбита по разделам и фиксируется в договоре. Изменения согласуются письменно, до закупки.",
  },
  {
    title: "Свой почерк",
    text: "Не копируем тренды: работаем с пропорциями, тёплым светом и тактильностью материалов — под конкретного заказчика и его привычки.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ParallaxImage
              src={IMAGES.blueprint}
              alt="Чертежи, образцы материалов и макет на бетонном столе"
              className="aspect-[4/5] bg-card"
            />
            <p className="mt-4 text-[12px] text-foreground/45">
              Проектная документация студии: 42 листа на квартиру 124 м²
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <MaskHeading className="font-display text-[clamp(2.5rem,4.7vw,4.1rem)] leading-[0.95] tracking-[-0.02em]">
              «Почерк ремонта» — студия дизайна и ремонта в Москве
            </MaskHeading>
            <p className="mt-5 max-w-[520px] text-[14px] leading-relaxed text-foreground/65">
              Мы начинали с частных интерьеров и выросли в команду из архитекторов, инженеров,
              дизайнеров и технадзора. Сегодня ведём объекты от 60 м² до штаб-квартир в деловом
              центре — и отвечаем за результат целиком, а не за отдельный этап.
            </p>

            <div className="mt-10 border-t border-foreground/15">
              {PRINCIPLES.map((item) => (
                <div key={item.title} className="border-b border-foreground/15 py-6">
                  <h3 className="font-display text-[23px] leading-tight">{item.title}</h3>
                  <p className="mt-2 max-w-[480px] text-[14px] leading-relaxed text-foreground/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}