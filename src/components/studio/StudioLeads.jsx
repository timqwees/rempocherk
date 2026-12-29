import { CONTACTS } from "@/components/site/siteData";

const LEADS = [
  {
    name: "Владимир Соболев",
    role: "Руководитель проектов",
    phone: `${CONTACTS.phone}, доб. 1`,
    href: CONTACTS.phoneHref,
    photo: "https://pkvartira.ru/public/assets/images/about/team/1.jpg",
  },
  {
    name: "Семён Серебренников",
    role: "Сметчик, замер",
    phone: "+7 (495) 473-17-38",
    href: "tel:+74954731738",
    photo: "https://pkvartira.ru/public/assets/images/about/team/2.jpg",
  },
];

export default function StudioLeads() {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
      {LEADS.map((lead) => (
        <li key={lead.name} className="flex items-center gap-5 rounded-[24px] bg-background p-5">
          <img src={lead.photo} alt={`${lead.name} — ${lead.role.toLowerCase()}`} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" />
          <div>
            <p className="text-[16px] font-medium">{lead.name}</p>
            <p className="text-[13px] text-foreground/60">{lead.role}</p>
            <a href={lead.href} className="mt-1 inline-block text-[13px] text-primary hover:underline">
              {lead.phone}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}