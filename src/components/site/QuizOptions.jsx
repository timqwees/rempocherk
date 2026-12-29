export default function QuizOptions({ options, value, onSelect }) {
  return (
    <div role="radiogroup" className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const checked = value === option.label;
        return (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onSelect(option.label)}
            className={
              "rounded-[20px] border p-5 text-left transition-colors " +
              (checked ? "border-primary bg-primary/[0.06]" : "border-foreground/15 bg-background hover:border-foreground/35")
            }
          >
            <span className="block text-[16px] font-medium">{option.label}</span>
            {option.note && <span className="mt-1 block text-[13px] text-foreground/55">{option.note}</span>}
          </button>
        );
      })}
    </div>
  );
}