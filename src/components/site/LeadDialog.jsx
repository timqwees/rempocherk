import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import LeadForm from "./LeadForm";
import LeadSuccess from "./LeadSuccess";

export default function LeadDialog({ open, onOpenChange, title, description, source, defaultMessage, minimal = false }) {
  const [sent, setSent] = useState(false);

  const handleOpenChange = (next) => {
    if (!next) setSent(false);
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-[28px] bg-background p-6 sm:max-w-[560px] sm:p-8">
        {sent ? (
          <LeadSuccess onReset={() => setSent(false)} />
        ) : (
          <>
            <DialogHeader className="text-left">
              <DialogTitle className="font-display text-[32px] font-normal leading-tight">{title}</DialogTitle>
              {description && (
                <DialogDescription className="text-[14px] leading-relaxed text-foreground/65">
                  {description}
                </DialogDescription>
              )}
            </DialogHeader>
            <LeadForm
              key={defaultMessage}
              source={source}
              defaultMessage={defaultMessage}
              minimal={minimal}
              onSuccess={() => setSent(true)}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
