import MaskHeading from "./MaskHeading";
import ProcessSteps from "./ProcessSteps";

export default function Process() {
  return (
    <section id="process" className="mx-3 rounded-[32px] bg-foreground py-20 text-background lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <MaskHeading className="max-w-[720px] font-display text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.02em] lg:col-span-7">
            Что мы берём на себя на каждом <em className="italic text-secondary">этапе</em> проекта
          </MaskHeading>
          <p className="max-w-[420px] text-[14px] leading-relaxed text-background/70 lg:col-span-4 lg:col-start-9">
            От первого знакомства до передачи ключей — вы всегда знаете, что происходит на
            объекте, сколько это стоит и когда будет готово.
          </p>
        </div>

        <ProcessSteps />
      </div>
    </section>
  );
}