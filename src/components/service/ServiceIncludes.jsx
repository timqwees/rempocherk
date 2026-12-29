import MaskHeading from "@/components/site/MaskHeading";

export default function ServiceIncludes({ name, items }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <MaskHeading className="max-w-[720px] font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.02em]">
          Что входит в услугу «{name}»
        </MaskHeading>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.title} className="rounded-[24px] bg-card p-7">
              <span className="text-[12px] tabular-nums text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-[26px] leading-tight">{item.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-foreground/65">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}