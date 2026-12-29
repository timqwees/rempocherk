import HeroSlider from "./HeroSlider";
import { STATS } from "./siteData";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Почерк ремонта — дизайн интерьера и ремонт в Москве"
      className="relative p-3"
    >
      <HeroSlider />

      <div>
        <dl className="mx-auto grid w-full grid-cols-2 gap-3 pt-3 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={
                "flex flex-col-reverse justify-end rounded-[24px] p-6 lg:p-8 " +
                (index === 0 ? "bg-primary text-primary-foreground [&_dt]:text-primary-foreground/70 [&_span]:text-primary-foreground" : "bg-card")
              }
            >
              <dt className="mt-2 max-w-[180px] text-[12px] leading-snug text-foreground/55">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(2.3rem,3.5vw,3.2rem)] leading-none">
                {stat.value}
                <span className="text-primary">{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}