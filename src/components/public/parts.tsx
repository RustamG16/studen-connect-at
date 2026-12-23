import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { ExternalLink as ExternalIcon } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { publicText } from "@/i18n/en/public";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/** A button that opens another site in a new tab, and says so to screen readers. */
export function ExternalButton({ href, children, ...button }: { href: string; children: ReactNode } & Pick<ButtonProps, "variant" | "size" | "className">) {
  return (
    <Button {...button} asChild>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ExternalIcon aria-hidden />
        <span className="sr-only">{publicText.shared.newTab}</span>
      </a>
    </Button>
  );
}

/** Same-page jumps that also work with smooth scrolling and move keyboard focus along. */
export function jumpTo(id: string) {
  scrollToElement(`#${id}`, -96);
  document.getElementById(id)?.focus({ preventScroll: true });
}

export function JumpNav({ label, items, className }: { label: string; items: { id: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label={label} className={cn("inline-flex max-w-full flex-wrap gap-1 rounded-3xl bg-accent p-1", className)}>
      {items.map((item) => (
        <button key={item.id} type="button" onClick={() => jumpTo(item.id)} className="min-h-11 rounded-full px-4 text-sm font-bold text-ink transition-colors hover:bg-card">
          {item.label}
        </button>
      ))}
    </nav>
  );
}

/** Opens a page at its #section once the lazy page is there. */
export function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => jumpTo(hash.slice(1)), 250);
    return () => window.clearTimeout(timer);
  }, [hash]);
}
