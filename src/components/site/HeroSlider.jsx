import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { EASE } from "./motion";
import { SLIDES } from "./siteData";

const AUTOPLAY_MS = 6800;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, { stiffness: 110, damping: 26, mass: 0.8 });
  const depthY = useSpring(pointerY, { stiffness: 110, damping: 26, mass: 0.8 });
  const textX = useTransform(depthX, (value) => value * -0.4);
  const textY = useTransform(depthY, (value) => value * -0.3);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageShift = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentShift = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, next]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") prev();
  };

  const handlePointerMove = (event) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 26);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 20);
  };

  const slide = SLIDES[index];

  return (
    <div
      ref={sectionRef}
      role="region"
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Избранные проекты студии Почерк ремонта"
      onPointerMove={handlePointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[calc(100svh-24px)] min-h-[640px] w-full overflow-hidden rounded-[32px] bg-foreground"
    >
      {SLIDES.map((item, itemIndex) => (
        <motion.div
          key={item.image}
          className="absolute inset-0"
          aria-hidden={itemIndex !== index}
          initial={false}
          animate={{ opacity: itemIndex === index ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.div className="absolute inset-0" style={{ y: imageShift }}>
            <motion.div className="absolute -inset-10" style={{ x: depthX, y: depthY }}>
              <motion.div
                className="h-full w-full"
                initial={false}
                animate={{ scale: itemIndex === index ? 1.03 : 1.12 }}
                transition={{
                  duration: itemIndex === index ? 8 : 1.8,
                  ease: "linear",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fittingType="fill"
                  className="h-full w-full"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground via-foreground/30 to-foreground/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-foreground/75 via-transparent to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/3 hidden w-px bg-background/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-2/3 hidden w-px bg-background/10 lg:block"
      />

      <div className="absolute inset-0 z-10 flex flex-col justify-end">
        <motion.div
          style={{ y: contentShift, opacity: contentOpacity }}
          className="mx-auto w-full max-w-[1360px] px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12"
        >
          <h1 className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-background/85 sm:text-[12px]">
            Дизайн интерьера и ремонт под ключ в Москве
          </h1>
          <motion.div
            key={index}
            style={{ x: textX, y: textY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center gap-3 text-[12px] text-background/75">
              <span className="h-1 w-1 rounded-full bg-secondary" aria-hidden="true" />
              {slide.eyebrow}
            </div>

            <h2 className="mt-5 font-display text-[clamp(2.9rem,7.4vw,7rem)] leading-[0.9] tracking-[-0.025em] text-background">
              {slide.lines.map((line, lineIndex) => {
                const isLast = lineIndex === slide.lines.length - 1;
                const words = line.split(" ");
                const tail = words.pop();
                return (
                  <motion.span
                    key={line}
                    className="block"
                    initial={{ opacity: 0, y: "0.3em" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * lineIndex, duration: 0.8, ease: EASE }}
                  >
                    {isLast ? (words.length ? `${words.join(" ")} ` : null) : line}
                    {isLast ? <em className="italic">{tail}</em> : null}
                  </motion.span>
                );
              })}
            </h2>

            <div className="mt-8 grid gap-6 border-t border-background/20 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="max-w-[430px] text-[14px] leading-relaxed text-background/75">
                  {slide.note}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href="#consultation"
                    className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
                  >
                    {slide.cta}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#projects"
                    className="text-[13px] text-background/70 underline decoration-background/30 underline-offset-4 transition-colors hover:text-background hover:decoration-background"
                  >
                    Смотреть проекты
                  </a>
                </div>
              </div>

              {SLIDES.length > 1 && <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="flex items-center gap-2">
                  {SLIDES.map((item, itemIndex) => (
                    <button
                      key={item.image}
                      type="button"
                      onClick={() => setIndex(itemIndex)}
                      aria-label={`Слайд ${itemIndex + 1}: ${item.eyebrow}`}
                      aria-current={itemIndex === index ? "true" : undefined}
                      className="group h-6 w-9"
                    >
                      <span
                        className={
                          "block h-px w-full transition-colors " +
                          (itemIndex === index
                            ? "bg-background"
                            : "bg-background/30 group-hover:bg-background/70")
                        }
                      />
                    </button>
                  ))}
                </div>

                <span className="text-[12px] tabular-nums text-background/60">
                  {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Предыдущий слайд"
                    className="grid h-11 w-11 place-items-center rounded-full border border-background/30 text-background transition-colors hover:bg-background hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Следующий слайд"
                    className="grid h-11 w-11 place-items-center rounded-full border border-background/30 text-background transition-colors hover:bg-background hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}