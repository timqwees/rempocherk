import { motion } from "framer-motion";
import { EASE, VIEWPORT } from "./motion";

// The heading itself is observed: the translated inner line is clipped by its
// mask, so observing it directly would never report it as visible.
const LINE = {
  hidden: { y: "105%" },
  shown: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};

export default function MaskHeading({ children, className = "" }) {
  return (
    <motion.h2 className={className} initial="hidden" whileInView="shown" viewport={VIEWPORT}>
      <span className="block overflow-hidden pb-[0.1em]">
        <motion.span className="block" variants={LINE}>
          {children}
        </motion.span>
      </span>
    </motion.h2>
  );
}