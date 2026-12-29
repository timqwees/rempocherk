import LogoMark from "./LogoMark";

export default function LogoFull({ className = "" }) {
  return (
    <span className={"flex items-center gap-5 " + className} aria-label="Почерк ремонта — дизайн и ремонт квартир">
      <LogoMark className="h-[clamp(4.5rem,8vw,6.5rem)] w-auto shrink-0" />
      <span className="font-heading uppercase">
        <span className="block text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[0.95] tracking-[-0.01em]">
          Почерк
          <br />
          ремонта
        </span>
        <span className="mt-2 block text-[clamp(0.65rem,1vw,0.85rem)] font-medium tracking-[0.18em] opacity-70">
          Дизайн и ремонт квартир
        </span>
      </span>
    </span>
  );
}