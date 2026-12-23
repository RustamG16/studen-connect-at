import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";

const t = appText.match;

/** "Say hello" to a match: their email or phone when they shared one, otherwise a draft without a recipient. */
export default function SayHello({ other, onOpen }: { other: RoommateProfile; onOpen: () => void }) {
  const contact = other.contact?.trim();
  const { data: mine } = useStoreQuery((s) => s.profiles.mine());
  const phone = contact && !contact.includes("@") ? contact.replace(/[^\d+]/g, "") : undefined;
  let button: ReactNode = (
    <MailtoButton variant={contact ? "warm" : "outline"} to={contact ?? ""} subject={t.subject} body={t.body(other.name)} onOpen={onOpen}>{contact ? t.hello : t.helloDraft}</MailtoButton>
  );
  if (phone) {
    button = (
      <Button variant="warm" asChild>
        <a href={`sms:${phone}?body=${encodeURIComponent(t.body(other.name))}`} onClick={onOpen}>
          <MessageSquare aria-hidden />
          {t.hello}
        </a>
      </Button>
    );
  }
  return (
    <div className="flex flex-col gap-2 text-center">
      {button}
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
