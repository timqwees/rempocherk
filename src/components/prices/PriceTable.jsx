import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export default function PriceTable({ group }) {
  return (
    <section className="rounded-[28px] bg-card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-none">{group.title}</h2>
        <Link
          to={group.to}
          aria-label={`Подробнее: ${group.title}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background transition-colors hover:bg-secondary"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <table className="mt-6 w-full text-left">
        <tbody className="divide-y divide-border">
          {group.rows.map((row) => (
            <tr key={row.name}>
              <td className="py-4 pr-4">
                <p className="text-[15px]">{row.name}</p>
                <p className="mt-1 text-[13px] text-foreground/55">{row.note}</p>
              </td>
              <td className="whitespace-nowrap py-4 text-right text-[15px] font-medium text-primary tabular-nums">
                {row.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}