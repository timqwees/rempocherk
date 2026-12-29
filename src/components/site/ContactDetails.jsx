import { CONTACTS } from "./siteData";

const LINK = "font-display text-[27px] leading-none transition-colors hover:text-secondary";

const ITEMS = [
  { term: "Телефон", content: <a href={CONTACTS.phoneHref} className={LINK}>{CONTACTS.phone}</a> },
  { term: "Почта", content: <a href={CONTACTS.emailHref} className={LINK}>{CONTACTS.email}</a> },
  { term: "Студия", content: `${CONTACTS.city} · ${CONTACTS.hours}`, small: true },
  { term: "Выезд", content: CONTACTS.note, small: true },
];

export default function ContactDetails() {
  return (
    <dl className="mt-10 space-y-6 border-t border-background/20 pt-8">
      {ITEMS.map((item) => (
        <div key={item.term}>
          <dt className="text-[12px] text-background/50">{item.term}</dt>
          <dd className={"mt-1 " + (item.small ? "text-sm text-background/85" : "")}>
            {item.content}
          </dd>
        </div>
      ))}
    </dl>
  );
}