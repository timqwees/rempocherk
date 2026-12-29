import { useEffect, useState } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { CONTACTS } from "./siteData";

const LINKS = [
  { label: "Позвонить", href: CONTACTS.phoneHref, Icon: Phone },
  { label: "WhatsApp", href: CONTACTS.whatsapp, Icon: MessageCircle, external: true },
  { label: "Telegram", href: CONTACTS.telegram, Icon: Send, external: true },
];

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open &&
        LINKS.map(({ label, href, Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-background px-4 text-[13px] font-medium text-foreground shadow-lg ring-1 ring-border transition-colors hover:bg-secondary"
          >
            <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
            {label}
          </a>
        ))}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Закрыть контакты" : "Связаться с нами"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl hover:bg-primary/90"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
      </button>
    </div>
  );
}