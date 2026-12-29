import { useState } from "react";
import ContactDetails from "./ContactDetails";
import LeadForm from "./LeadForm";
import LeadSuccess from "./LeadSuccess";
import MaskHeading from "./MaskHeading";

export default function ConsultationForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="consultation" className="mx-3 rounded-[32px] bg-foreground py-20 text-background lg:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <MaskHeading className="font-display text-[clamp(2.7rem,5.4vw,4.7rem)] leading-[0.95] tracking-[-0.02em]">
              Обсудим ваш <em className="italic text-secondary">объект</em>
            </MaskHeading>
            <p className="mt-5 max-w-[400px] text-[14px] leading-relaxed text-background/70">
              Расскажите о задаче — предложим решение, назовём вилку бюджета и сроки. Первая
              встреча в студии или на объекте бесплатная.
            </p>
            <ContactDetails />
          </div>

          <div className="rounded-[28px] bg-background p-6 text-foreground sm:p-10">
            {sent ? (
              <LeadSuccess onReset={() => setSent(false)} />
            ) : (
              <LeadForm onSuccess={() => setSent(true)} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}