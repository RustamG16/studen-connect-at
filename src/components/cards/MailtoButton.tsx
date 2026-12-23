import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { mailtoHref, type MailParts } from "@/lib/mailto";

type MailtoButtonProps = MailParts &
  Pick<ButtonProps, "variant" | "size" | "className"> & {
    children: ReactNode;
    /** E.g. note a service request. Must not claim anything was sent. */
    onOpen?: () => void;
  };

/** Opens the visitor's email app with the text filled in. */
export default function MailtoButton({ subject, body, to, children, onOpen, ...button }: MailtoButtonProps) {
  return (
    <Button {...button} asChild>
      <a href={mailtoHref({ subject, body, to })} title={common.mail.hint} onClick={onOpen}>
        <Mail aria-hidden />
        {children}
      </a>
    </Button>
  );
}
