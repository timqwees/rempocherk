import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export default function ServiceRow({ service, index, active, onEnter }) {
  const dimmed = active !== null && active !== index;

  return (
    <Link
      to={service.path}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={
        "group grid gap-3 border-t border-foreground/15 py-9 transition-opacity duration-500 lg:grid-cols-[56px_1.1fr_1.3fr_200px] lg:items-center lg:gap-8 lg:py-11 " +
        (dimmed ? "lg:opacity-35" : "opacity-100")
      }
    >
      <span className="text-[12px] tabular-nums text-foreground/40">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="transition-transform duration-500 ease-out lg:group-hover:translate-x-4">
        <h3 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[0.95] tracking-[-0.015em] transition-colors duration-300 group-hover:text-primary">
          {service.title}
        </h3>
        <p className="mt-3 text-[12px] text-foreground/45">{service.term}</p>
      </div>

      <p className="max-w-[460px] text-[14px] leading-relaxed text-foreground/65">
        {service.text}
      </p>

      <div className="flex items-center justify-between gap-4 lg:justify-end">
        <span className="whitespace-nowrap text-[15px] font-medium tabular-nums">{service.price}</span>
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}