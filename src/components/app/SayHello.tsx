import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";

const t = appText.match;
const CONTACT_STEP = "/dashboard/roommates/profile?step=2";

/**
 * "Say hello" to a match who shared an email or phone. Without one there is no draft, because it would have no
 * recipient: the student sees what still works. `deckLink` is for places that have no way back to the deck of their own.
 */
export default function SayHello({ other, deckLink }: { other: RoommateProfile; deckLink?: boolean }) {
  const contact = other.contact?.trim();
  const { data: mine } = useStoreQuery((s) => s.profiles.mine());
  const phone = contact && !contact.includes("@") ? contact.replace(/[^\d+]/g, "") : undefined;

  if (!contact)
    return (
      <div className="flex flex-col gap-2 text-center">
        <p className="text-xs text-ink-2">
          {t.noContact}
          {other.isExample && ` ${t.exampleHint}`}
        </p>
        {mine && (
          <div data-no-contact className="flex flex-col gap-2 rounded-2xl bg-accent p-3">
            <p className="text-sm font-bold">{t.nowTitle}</p>
            {mine.contact ? (
              <p className="text-sm">{t.ownShared}</p>
            ) : (
              <>
                <Button variant="warm" asChild><Link to={CONTACT_STEP}>{t.addContact}</Link></Button>
                <p className="text-xs">{t.addContactWhy}</p>
              </>
            )}
            {deckLink && <Button variant={mine.contact ? "warm" : "outline"} asChild><Link to="/dashboard/roommates">{t.keepLooking}</Link></Button>}
          </div>
        )}
      </div>
    );

  return (
    <div className="flex flex-col gap-2 text-center">
      {phone ? (
        <Button variant="warm" asChild>
          <a href={`sms:${phone}?body=${encodeURIComponent(t.body(other.name))}`}>
            <MessageSquare aria-hidden />
            {t.hello}
          </a>
        </Button>
      ) : (
        <MailtoButton variant="warm" to={contact} subject={t.subject} body={t.body(other.name)}>{t.hello}</MailtoButton>
      )}
      <p className="break-words text-xs text-ink-2">
        {`${t.shared(contact)}. ${t.hint}`}
        {other.isExample && ` ${t.exampleHint}`}
      </p>
      {mine && !mine.contact && (
        <p className="text-xs">
          {t.noOwnContact}{" "}
          <Link to={CONTACT_STEP} className="inline-block py-1 font-bold text-primary-text underline underline-offset-4">{t.addContact}</Link>
        </p>
      )}
    </div>
  );
}
