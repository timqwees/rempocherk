import { OBJECT_TYPES } from "./siteData";

export default function ObjectTypePicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="text-[12px] text-foreground/55">Тип объекта</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {OBJECT_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            aria-pressed={value === type}
            className={
              "rounded-full border px-4 py-2 text-[13px] font-medium transition-colors " +
              (value === type
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-foreground/60 hover:border-foreground/50 hover:text-foreground")
            }
          >
            {type}
          </button>
        ))}
      </div>
    </fieldset>
  );
}