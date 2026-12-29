export default function DesignPackageOption({ pkg, checked, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className={
        "flex w-full items-start gap-4 rounded-[22px] border p-5 text-left transition-colors " +
        (checked ? "border-primary bg-primary/[0.06]" : "border-foreground/15 hover:border-foreground/35")
      }
    >
      <span
        className={
          "mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border " +
          (checked ? "border-primary" : "border-foreground/30")
        }
        aria-hidden="true"
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-display text-[24px] leading-tight">
            {pkg.name}
            {pkg.hint && <span className="text-foreground/50"> ({pkg.hint})</span>}
          </span>
          <span className="text-[14px] font-medium text-primary">
            {pkg.rate.toLocaleString("ru-RU")} ₽/м²
          </span>
        </span>
        <span className="mt-1.5 block text-[13px] leading-relaxed text-foreground/60">{pkg.what}</span>
        <span className="mt-2 block text-[12px] text-foreground/45">Срок: {pkg.weeks}</span>
      </span>
    </button>
  );
}