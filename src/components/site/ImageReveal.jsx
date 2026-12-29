import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { EASE, VIEWPORT } from "./motion";

export default function ImageReveal({ src, alt, className = "" }) {
  return (
    <motion.div
      className={"relative overflow-hidden rounded-[24px] bg-card " + className}
      initial={{ opacity: 0, clipPath: "inset(16% 0% 0% 0% round 24px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <div className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]">
          <Image src={src} alt={alt} fittingType="fill" className="h-full w-full" />
        </div>
      </motion.div>
    </motion.div>
  );
}