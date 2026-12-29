import { Check, MessageCircle, Send } from "lucide-react";
import { CONTACTS } from "./siteData";

export default function LeadSuccess({ onReset }) {
  return (
    <div role="status" className="flex min-h-[420px] flex-col items-start justify-center rounded-[24px] bg-secondary/50 p-8 sm:p-10">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-[34px] leading-tight">Заявка отправлена</h3>
      <p className="mt-3 max-w-[360px] text-[14px] leading-relaxed text-foreground/70">
        Перезвоним в течение рабочего дня, уточним детали и предложим удобное время встречи.
        Не хотите ждать — напишите нам сразу:
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <a href={CONTACTS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-medium text-primary-foreground hover:bg-primary/90">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
        </a>
        <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-background px-5 text-[13px] font-medium ring-1 ring-border hover:bg-background/70">
          <Send className="h-4 w-4" aria-hidden="true" /> Telegram
        </a>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 text-[13px] font-medium text-foreground/60 underline-offset-4 hover:text-foreground hover:underline"
      >
        Отправить ещё одну заявку
      </button>
    </div>
  );
}