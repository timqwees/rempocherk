import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PRIVACY_SECTIONS } from "@/components/site/privacySections";
import { CONTACTS, IMAGES } from "@/components/site/siteData";
import { pageHead } from "@/components/service/pageHead";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Политика конфиденциальности — Почерк ремонта",
      description: "Порядок обработки персональных данных студии «Почерк ремонта».",
      path: "/privacy",
      image: IMAGES.living,
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[880px] px-5 py-16 sm:px-8 lg:py-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-[13px] text-foreground/60 transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        На главную
      </Link>
      <h1 className="mt-10 font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
        Политика конфиденциальности
      </h1>
      <p className="mt-6 text-[13px] text-foreground/50">Редакция от 1 декабря 2026 года</p>
      <ol className="mt-14 divide-y divide-border border-y border-border">
        {PRIVACY_SECTIONS.map((section, index) => (
          <li key={section.title} className="grid gap-3 py-8 sm:grid-cols-[64px_1fr]">
            <span className="font-display text-[27px] leading-none text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-display text-[25px] leading-tight">{section.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/70">{section.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-[14px] text-foreground/70">
        Вопросы по обработке данных:{" "}
        <a href={CONTACTS.emailHref} className="text-primary underline-offset-4 hover:underline">
          {CONTACTS.email}
        </a>
      </p>
    </main>
  );
}