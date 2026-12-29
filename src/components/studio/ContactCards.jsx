import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CONTACTS } from "@/components/site/siteData";

const CARDS = [
  { icon: Phone, label: "Телефон", value: CONTACTS.phone, href: CONTACTS.phoneHref },
  { icon: Mail, label: "Почта", value: CONTACTS.email, href: CONTACTS.emailHref },
  { icon: Clock, label: "Часы работы", value: CONTACTS.hours },
  { icon: MapPin, label: "Офис и шоурум", value: `Москва, ${CONTACTS.address}`, href: CONTACTS.mapHref, note: CONTACTS.metro },
];

export default function ContactCards() {
  return (
    <section className="py-16 lg:py-24">
      <ul className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {CARDS.map(({ icon: Icon, label, value, href, note }) => (
          <li key={label} className="flex min-h-[200px] flex-col justify-between rounded-[24px] bg-card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
              <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="mt-8">
              <p className="text-[12px] text-foreground/50">{label}</p>
              {href ? (
                <a href={href} className="mt-1 block text-[17px] transition-colors hover:text-primary">
                  {value}
                </a>
              ) : (
                <p className="mt-1 text-[17px]">{value}</p>
              )}
              {note && <p className="mt-2 text-[13px] text-foreground/55">{note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}