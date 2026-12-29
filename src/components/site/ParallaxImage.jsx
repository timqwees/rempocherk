import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function ParallaxImage({ src, alt, className = "", distance = 34 }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [distance, -distance],
  );

  return (
    <div ref={ref} className={"relative overflow-hidden rounded-[24px] " + className}>
      <motion.div className="absolute inset-x-0 -inset-y-12" style={{ y }}>
        <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]">
          <Image src={src} alt={alt} fittingType="fill" className="h-full w-full" />
        </div>
      </motion.div>
    </div>
  );
}