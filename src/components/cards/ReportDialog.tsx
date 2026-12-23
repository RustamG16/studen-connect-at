import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Flag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { isDemo, store } from "@/data/store";
import type { ReportReason, ReportTarget } from "@/data/types";
import { common } from "@/i18n/en/common";
import { saveReturnTo } from "@/lib/intent";

const t = common.report;

/** Saves a report through the store. Signed out it leads to log in first. */
export default function ReportDialog({ targetType, targetId, trigger }: { targetType: ReportTarget; targetId: string; trigger?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>("wrong");
  const [details, setDetails] = useState("");
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();

  const button = trigger ?? (
    <Button variant="ghost" size="sm">
      <Flag aria-hidden />
      {t.trigger}
    </Button>
  );

  if (!isAuthenticated) {
    return (
      <Button variant="ghost" size="sm" asChild>
        <Link to="/login" state={{ from: pathname }} onClick={() => saveReturnTo(pathname)}>
          <Flag aria-hidden />
          {t.signIn}
        </Link>
      </Button>
    );
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await store.reports.add({ targetType, targetId, reason, details: details.trim() || undefined });
      toast.success(isDemo ? t.savedDemo : t.saved);
      setOpen(false);
      setDetails("");
    } catch {
      toast.error(t.failed);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{button}</DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-3xl" data-lenis-prevent>
        <DialogHeader>
          <DialogTitle>{t.titles[targetType]}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-bold">{t.reason}</legend>
            {(Object.keys(t.reasons) as ReportReason[]).map((key) => (
              <label key={key} className="flex min-h-10 items-center gap-3 text-sm">
                <input type="radio" name="reason" checked={reason === key} onChange={() => setReason(key)} className="accent-depth" />
                {t.reasons[key]}
              </label>
            ))}
          </fieldset>
          <label className="block text-sm font-bold">
            {t.details}
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={1000} rows={3} className="mt-1 w-full rounded-xl border border-input bg-surface p-3 font-normal" />
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button type="submit">{t.submit}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
