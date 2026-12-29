import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import Breadcrumbs from "./Breadcrumbs";

export default function ServiceHero({ crumbs, title, lead, image, alt, chips = [] }) {
  return (
    <section className="relative mx-3 mt-3 flex min-h-[640px] items-end overflow-hidden rounded-[32px] bg-foreground text-background lg:min-h-[78vh]">
      <Image src={image} alt={alt} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/55 to-foreground/20" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[1360px] px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14"
      >
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 max-w-[900px] font-display text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.92] tracking-[-0.025em]">
          {title}
        </h1>
        <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed text-background/80">{lead}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#consultation"
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Рассчитать стоимость
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          {chips.map((chip) => (
            <span key={chip} className="rounded-full bg-background/15 px-4 py-2.5 text-[13px] backdrop-blur-md">
              {chip}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}