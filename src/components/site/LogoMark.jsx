import { MARK_ACCENT, MARK_SWOOSH, MARK_VIEWBOX, MARK_WALLS } from "./logoPaths";

// Walls follow the text color (currentColor), the swoosh stays terracotta.
export default function LogoMark({ className = "" }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <path d={MARK_WALLS} fill="currentColor" />
      <path d={MARK_SWOOSH} fill={MARK_ACCENT} />
    </svg>
  );
}