import { motion, useTransform } from "framer-motion";
import { STAGES } from "./roomTimeline";
import { scrollAtStageEnd } from "./walkthroughPath";

function Segment({ progress, from, to, label }) {
  const scaleX = useTransform(progress, [from, to], [0, 1]);
  return (
    <li className="flex-1">
      <span className="block h-[2px] overflow-hidden rounded-full bg-background/20">
        <motion.span style={{ scaleX }} className="block h-full origin-left bg-background" />
      </span>
      <span className="mt-2 hidden text-[11px] text-background/55 sm:block">{label}</span>
    </li>
  );
}

export default function WalkthroughProgress({ progress }) {
  return (
    <ol className="flex w-full gap-2 sm:w-[420px]" aria-label="Этапы ремонта">
      {STAGES.map((stage, index) => (
        <Segment
          key={stage.label}
          progress={progress}
          from={index === 0 ? 0 : scrollAtStageEnd(STAGES[index - 1].end)}
          to={scrollAtStageEnd(stage.end)}
          label={stage.short}
        />
      ))}
    </ol>
  );
}