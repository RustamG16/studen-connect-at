import { CONTACT_EMAIL } from "@/config";

export interface MailParts {
  subject: string;
  body: string;
  /** Defaults to the Care4Students address. */
  to?: string;
}

/** A link that opens the visitor's own email app. Nothing is sent by the site. */
export function mailtoHref({ subject, body, to = CONTACT_EMAIL }: MailParts): string {
  return `mailto:${encodeURIComponent(to).replace("%40", "@")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
