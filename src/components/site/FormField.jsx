const INPUT =
  "mt-2 w-full rounded-2xl border bg-muted/50 px-4 py-3.5 text-[15px] transition-colors focus:bg-background text-foreground placeholder:text-foreground/35 focus:border-primary focus:outline-none";

export default function FormField({ id, label, error, multiline = false, ...props }) {
  const errorId = error ? `${id}-error` : undefined;
  const Control = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={id} className="text-[12px] text-foreground/55">
        {label}
      </label>
      <Control
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={errorId}
        className={
          INPUT +
          (multiline ? " resize-none" : "") +
          (error ? " border-destructive" : " border-foreground/20")
        }
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-2 text-[11px] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}