import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Image } from "@/components/ui/image";

const LABEL = "absolute top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] text-foreground backdrop-blur";

export default function BeforeAfter({ before, after, className = "" }) {
  const [position, setPosition] = useState(50);

  return (
    <div className={"relative aspect-[4/3] w-full select-none overflow-hidden rounded-[28px] bg-card sm:aspect-[16/9] " + className}>
      <Image src={after} alt="Готовый интерьер гостиной" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before} alt="3D-визуализация той же гостиной" className="h-full w-full" />
      </div>

      <span className={LABEL + " left-4"}>Проект</span>
      <span className={LABEL + " right-4"}>Реализация</span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-px bg-background"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-xl">
          <MoveHorizontal className="h-5 w-5" strokeWidth={1.5} />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Сравнить проект и реализацию"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}