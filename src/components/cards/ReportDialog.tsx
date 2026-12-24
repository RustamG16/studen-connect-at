import { useState, type ReactNode } from "react";
import { Flag } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CONTACT_EMAIL } from "@/config";
import type { ReportReason, ReportTarget } from "@/data/types";
import { common } from "@/i18n/en/common";

const t = common.report;

/** Writes a report as an email draft in the visitor's own email app. Nothing is stored or sent by the site. */
export default function ReportDialog({ targetType, targetId, trigger }: { targetType: ReportTarget; targetId: string; trigger?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>("wrong");
  const [details, setDetails] = useState("");
  const link = targetType === "flat" ? `${window.location.origin}${import.meta.env.BASE_URL}flats/${targetId}` : undefined;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="ghost" size="sm">
            <Flag aria-hidden />
            {t.trigger}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-3xl" data-lenis-prevent>
        <DialogHeader>
          <DialogTitle>{t.titles[targetType]}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-bold">{t.reason}</legend>
            {(Object.keys(t.reasons) as ReportReason[]).map((key) => (
              <label key={key} className="flex min-h-10 items-center gap-3 text-sm">
                <input type="radio" name="reason" checked={reason === key} onChange={() => setReason(key)} className="accent-depth" />
                {t.reasons[key]}
              </label>
            ))}
          </fieldset>
          {reason === "scam" && <p role="status" className="ground-sun rounded-2xl px-4 py-3 text-sm font-semibold">{t.noPay}</p>}
          <label className="block text-sm font-bold">
            {t.details}
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={1000} rows={3} className="mt-1 w-full rounded-xl border border-input bg-surface p-3 font-normal" />
          </label>
          <p className="text-sm text-ink-2">
            {t.hint} {t.noApp} <span className="select-all break-all font-bold text-ink">{CONTACT_EMAIL}</span>
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            {/* Closed a moment later: a link that is gone from the page would not open the email. */}
            <MailtoButton
              subject={t.subjects[targetType]}
              body={t.body({ reason: t.reasons[reason], details: details.trim(), id: targetId, link })}
              onOpen={() => window.setTimeout(() => setOpen(false), 100)}
            >
              {t.open}
            </MailtoButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
