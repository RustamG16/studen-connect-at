import { Link } from "react-router-dom";
import { Mascot } from "@/components/family/Mascot";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { usePageTitle } from "./usePageTitle";

/** Stand-in until the page is built. */
export default function PagePlaceholder({ title }: { title: string }) {
  usePageTitle(title);
  return (
    <div className="page-shell flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
      <Mascot pose="peek" size={180} />
      <h1 className="type-page">{title}</h1>
      <p className="text-ink-2">{common.placeholder.text}</p>
      <Button variant="outline" asChild>
        <Link to="/">{common.placeholder.home}</Link>
      </Button>
    </div>
  );
}
