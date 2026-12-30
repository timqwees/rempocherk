import { useEffect, useState } from "react";
import LeadDialog from "./LeadDialog";

const LEAD_HASH = "#consultation";

export default function GlobalLeadDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target instanceof Element ? event.target.closest(`a[href="${LEAD_HASH}"]`) : null;
      if (!target) return;

      event.preventDefault();
      setOpen(true);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <LeadDialog
      open={open}
      onOpenChange={setOpen}
      title="Получить расчёт стоимости"
      description="Оставьте ваши контактные данные — наш специалист свяжется с вами и рассчитает стоимость работ."
      source="Сайт — получить расчёт стоимости"
      minimal
    />
  );
}
