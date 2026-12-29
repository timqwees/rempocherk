import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

const TONES = {
  dark: { list: "text-background/65", hover: "hover:text-background", current: "text-background" },
  light: { list: "text-foreground/55", hover: "hover:text-foreground", current: "text-foreground" },
};

export default function Breadcrumbs({ items, tone = "dark" }) {
  const t = TONES[tone];
  return (
    <nav aria-label="Хлебные крошки">
      <ol className={"flex flex-wrap items-center gap-1.5 text-[12px] " + t.list}>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className={"transition-colors " + t.hover}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={t.current}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}