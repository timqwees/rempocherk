import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS, CONTACTS, LEGAL } from "./siteData";
import { SERVICE_LIST } from "@/components/service/servicePages";
import LogoFull from "./LogoFull";

export default function Footer() {
  return (
    <footer className="mx-3 mb-3 mt-3 rounded-[32px] bg-foreground text-background">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div>
            <LogoFull />
            <p className="mt-5 max-w-[340px] text-[13px] leading-relaxed text-background/60">
              Дизайн интерьера и ремонт квартир, офисов и коммерческих пространств в Москве.
            </p>
          </div>

          <a
            href="#consultation"
            className="group inline-flex h-12 w-fit shrink-0 items-center whitespace-nowrap gap-3 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Обсудить проект
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="grid gap-8 border-t border-background/15 py-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="text-[12px] text-background/45">Услуги</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LIST.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-[13px] text-background/70 transition-colors hover:text-background"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] text-background/45">Разделы</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#consultation"
                  className="text-[13px] text-background/70 transition-colors hover:text-background"
                >
                  Консультация
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] text-background/45">Контакты</p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-background/70">
              <li>
                <a href={CONTACTS.phoneHref} className="transition-colors hover:text-background">
                  {CONTACTS.phone}
                </a>
              </li>
              <li>
                <a href={CONTACTS.emailHref} className="transition-colors hover:text-background">
                  {CONTACTS.email}
                </a>
              </li>
              <li>
                <a href={CONTACTS.mapHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-background">
                  {CONTACTS.city}, {CONTACTS.address}
                </a>
              </li>
              <li className="flex gap-4">
                <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-background">Telegram</a>
                <a href={CONTACTS.whatsapp} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-background">WhatsApp</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] text-background/45">Часы работы</p>
            <p className="mt-4 text-[13px] leading-relaxed text-background/70">
              {CONTACTS.hours}
            </p>
          </div>

          <div>
            <p className="text-[12px] text-background/45">Выезд</p>
            <p className="mt-4 text-[13px] leading-relaxed text-background/70">
              {CONTACTS.note}. Работаем с объектами в Москве и Московской области.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-background/15 py-6 text-[12px] text-background/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 «Почерк ремонта». {LEGAL.name}, ОГРН {LEGAL.ogrn}, ИНН {LEGAL.inn}
          </p>
          <Link to="/privacy" className="transition-colors hover:text-background">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}