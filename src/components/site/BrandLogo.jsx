import LogoMark from "./LogoMark";

export default function BrandLogo({ light = false, className = "" }) {
  return (
    <span
      className={
        "flex items-center gap-2.5 transition-colors " +
        (light ? "text-background " : "text-foreground ") +
        className
      }
    >
      <LogoMark className="h-9 w-auto shrink-0" />
      <span className="font-heading text-[13px] font-bold uppercase leading-[1.02] tracking-[0.02em]">
        Почерк
        <br />
        ремонта
      </span>
    </span>
  );
}