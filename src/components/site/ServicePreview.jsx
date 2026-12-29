import { motion, useSpring } from "framer-motion";
import { Image } from "@/components/ui/image";
import { EASE } from "./motion";
import { SERVICES } from "./siteData";

const SPRING = { stiffness: 180, damping: 22, mass: 0.6 };

export default function ServicePreview({ x, y, active }) {
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);
  const visible = active !== null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="relative aspect-[4/5] w-[280px] overflow-hidden rounded-[24px] bg-card shadow-2xl"
        style={{ x: "-50%", y: "-50%" }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.7, rotate: visible ? -3 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {SERVICES.map((service, index) => (
          <div
            key={service.title}
            className={
              "absolute inset-0 transition-opacity duration-500 " +
              (active === index ? "opacity-100" : "opacity-0")
            }
          >
            <Image src={service.image} alt="" fittingType="fill" className="h-full w-full" />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}