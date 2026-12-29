import { Minus, Plus } from "lucide-react";

const MIN = 15;
const MAX = 1000;
const clamp = (value) => Math.min(MAX, Math.max(MIN, value));

export default function AreaStepper({ id, value, onChange }) {
  const step = (delta) => onChange(clamp((Number(value) || MIN) + delta));
  const button =
    "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-secondary";

  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => step(-5)} aria-label="Меньше на 5 м²" className={button}>
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <label htmlFor={id} className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-foreground/20 px-4">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={MIN}
          max={MAX}
          value={value}
          onChange={(event) => onChange(event.target.value === "" ? "" : Number(event.target.value))}
          onBlur={() => onChange(clamp(Number(value) || MIN))}
          className="w-20 bg-transparent text-center font-display text-[26px] leading-none focus:outline-none"
        />
        <span className="text-[14px] text-foreground/55">м²</span>
      </label>
      <button type="button" onClick={() => step(5)} aria-label="Больше на 5 м²" className={button}>
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}