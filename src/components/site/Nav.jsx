import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CONTACTS, NAV_LINKS } from "./siteData";
import BrandLogo from "./BrandLogo";

export default function Nav({ alwaysSolid = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = alwaysSolid || scrolled || open;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={
            "mx-auto flex h-[60px] w-full max-w-[1280px] items-center justify-between gap-6 rounded-full border pl-6 pr-2 backdrop-blur-xl transition-all duration-500 " +
            (solid
              ? "border-foreground/10 bg-background/80 shadow-[0_10px_40px_-12px_rgba(40,25,18,0.25)]"
              : "border-background/20 bg-background/10")
          }
        >
          <a href="/" aria-label="Почерк ремонта — на главную" className="">
            <BrandLogo light={!solid} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  "rounded-full px-4 py-2 text-[13px] transition-colors " +
                  (solid
                    ? "text-foreground/65 hover:bg-foreground/5 hover:text-foreground"
                    : "text-background/80 hover:bg-background/15 hover:text-background")
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#consultation"
              className={
                "hidden h-11 items-center rounded-full px-6 text-[13px] font-medium transition-colors sm:inline-flex " +
                (solid
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-background text-foreground hover:bg-background/90")
              }
            >
              Обсудить проект
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={
                "grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden " +
                (solid ? "text-foreground" : "text-background")
              }
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col bg-foreground px-5 pb-8 pt-5 text-background sm:px-8"
          >
            <div className="flex h-[56px] items-center justify-between">
              <BrandLogo light />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрыть меню"
                autoFocus
                className="grid h-10 w-10 place-items-center text-background"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col" aria-label="Мобильная навигация">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-background/15 py-4 font-display text-[30px] leading-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#consultation"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground"
            >
              Обсудить проект
            </a>

            <div className="mt-auto space-y-1.5 pt-8 text-[13px] text-background/60">
              <a href={CONTACTS.phoneHref} className="block">
                {CONTACTS.phone}
              </a>
              <a href={CONTACTS.emailHref} className="block">
                {CONTACTS.email}
              </a>
              <p>
                {CONTACTS.city} · {CONTACTS.hours}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}