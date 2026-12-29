import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import { PROCESS } from "./siteData";

export default function ProcessSteps() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-20">
      <div className="absolute inset-x-0 top-0 hidden h-px bg-background/15 lg:block" />
      <motion.div
        className="absolute inset-x-0 top-0 hidden h-px origin-left bg-secondary lg:block"
        style={{ scaleX }}
      />
      <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((step, index) => (
          <li key={step.number} className="border-t border-background/20 pt-6 lg:border-t-0 lg:pt-8">
            <Reveal delay={index * 0.08}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/60 font-display text-[18px] tabular-nums text-secondary">
                {step.number}
              </span>
              <h3 className="mt-6 font-display text-[23px] leading-tight">{step.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-background/65">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}