const ITEMS = [
  "Дизайн-проект",
  "Инженерия",
  "Ремонт под ключ",
  "Комплектация",
  "Авторский надзор",
  "Коммерческие интерьеры",
];

export default function CapabilitiesMarquee() {
  return (
    <div
      className="overflow-hidden border-b border-foreground/10 bg-foreground py-5"
      aria-hidden="true"
    >
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-8 font-display text-[26px] leading-none text-background/85">
                  {item}
                </span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}