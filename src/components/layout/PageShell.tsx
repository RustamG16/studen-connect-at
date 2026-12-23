import { useEffect, type ReactNode } from "react";
import { initSmoothScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import Navbar from "./Navbar";
import Footer from "./Footer";
import RouteFade from "./RouteFade";
import { usePageTitle } from "./usePageTitle";

interface PageShellProps {
  children: ReactNode;
  /** Browser tab title, before "| Care4Students". */
  title?: string;
  /** No top padding: the first section sits under the menu (home hero). */
  flush?: boolean;
  className?: string;
}

/** Frame of every public page: menu, main, footer. */
export default function PageShell({ children, title, flush, className }: PageShellProps) {
  usePageTitle(title);
  useEffect(() => initSmoothScroll(), []);
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main id="main" className={cn("flex-1 pb-8", !flush && "pt-24 md:pt-28", className)}>
        <RouteFade>{children}</RouteFade>
      </main>
      <Footer />
    </div>
  );
}
