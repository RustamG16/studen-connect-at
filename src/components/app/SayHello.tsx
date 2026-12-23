import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";

const t = appText.match;

/** "Say hello" to a match who shared an email or phone. Without one there is only a note: no draft without a recipient. */
export default function SayHello({ other }: { other: RoommateProfile }) {
  const contact = other.contact?.trim();
  const { data: mine } = useStoreQuery((s) => s.profiles.mine());
  const phone = contact && !contact.includes("@") ? contact.replace(/[^\d+]/g, "") : undefined;
  return (
    <div className="flex flex-col gap-2 text-center">
      {phone && (
        <Button variant="warm" asChild>
          <a href={`sms:${phone}?body=${encodeURIComponent(t.body(other.name))}`}>
            <MessageSquare aria-hidden />
            {t.hello}
          </a>
        </Button>
      )}
      {contact && !phone && (
        <MailtoButton variant="warm" to={contact} subject={t.subject} body={t.body(other.name)}>{t.hello}</MailtoButton>
      )}
      <p className="break-words text-xs text-ink-2">
        {contact ? `${t.shared(contact)}. ${t.hint}` : t.noContact}
        {other.isExample && ` ${t.exampleHint}`}
      </p>
      {mine && !mine.contact && (
        <p className="text-xs">
          {t.noOwnContact}{" "}
          <Link to="/dashboard/roommates/profile?step=2" className="inline-block py-1 font-bold text-primary-text underline underline-offset-4">{t.addContact}</Link>
        </p>
      )}
    </div>
  );
}
