import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { STAGES, stageAt } from "./roomTimeline";
import { renovationAt } from "./walkthroughPath";
import WalkthroughProgress from "./WalkthroughProgress";
import { EASE } from "./motion";

const WalkthroughModel = lazy(() => import("./WalkthroughModel"));

export default function ScrollWorld() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [stage, setStage] = useState(0);
  // The 3D starts preparing as soon as the page is idle (or earlier, if the visitor scrolls close),
  // so it is fully ready before the section comes into view.
  const near = useInView(sectionRef, { once: true, margin: "1500px 0px" });
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const done = () => setIdle(true);
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(done, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(done, 800);
    return () => clearTimeout(id);
  }, []);
  const ready = near || idle;

  useMotionValueEvent(scrollYProgress, "change", (p) => setStage(stageAt(renovationAt(p))));
  const item = STAGES[stage];

  return (
    <section ref={sectionRef} id="walkthrough" aria-label="3D-прогулка по квартире" className="relative h-[460vh]">
      <div className="sticky top-0 h-[100svh] p-3">
        <div className="relative h-full overflow-hidden rounded-[32px] bg-foreground text-background">
          <Suspense fallback={null}>
            {ready && <WalkthroughModel progress={scrollYProgress} />}
          </Suspense>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-foreground/40" />

          <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto w-full max-w-[1360px] px-5 pt-24 sm:px-8 lg:px-12">
            <h2 className="max-w-[640px] font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.95] tracking-[-0.02em]">
              Прогулка по квартире <em className="italic text-secondary">до ремонта и после</em>
            </h2>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-5 pb-8 sm:px-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:px-12">
            <div className="min-h-[120px] max-w-[460px]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="text-[12px] tabular-nums text-background/55">
                    {String(stage + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none">{item.label}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-background/75">{item.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <WalkthroughProgress progress={scrollYProgress} />
          </div>
        </div>
      </div>
    </section>
  );
}