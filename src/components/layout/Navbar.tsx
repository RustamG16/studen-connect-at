import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ExternalLink, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { TEST_MODE } from "@/config";
import { sisterSite } from "@/data/family";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { setScrollLocked } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import RoleSwitch from "./RoleSwitch";

const SCROLL_ON = 80;
const SCROLL_OFF = 40;

const links = [
  { to: "/flats", label: common.nav.flats },
  { to: "/roommates", label: common.nav.roommates },
  { to: "/bonuses", label: common.nav.bonuses },
  { to: "/services", label: common.nav.services },
  { to: "/legal-help", label: common.nav.legalHelp },
];

/** Floating pill. Clear over the light home hero; depth glass after 80 px (and on every other page). */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > SCROLL_ON);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout, role } = useAuth();
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const dark = scrolled || pathname !== "/";
  const dashboard = role === "realtor" ? "/realtor" : "/dashboard";

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled((was) => window.scrollY > (was ? SCROLL_OFF : SCROLL_ON)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menu.current?.contains(target) && !toggle.current?.contains(target)) setOpen(false);
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const signOut = () => {
    setOpen(false);
    navigate("/");
    void logout();
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition-colors",
      dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5",
      isActive && (dark ? "bg-black/20 text-white" : "bg-ink/10"),
    );

  return (
    <header className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4", dark && "on-dark")}>
      <a href="#main" className="pointer-events-auto sr-only rounded-full bg-warm px-4 py-2 text-sm font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10 focus:px-5 focus:py-3">
        {common.nav.skip}
      </a>
      <div className="nav-shell pointer-events-auto">
        <nav aria-label={common.nav.main} className="relative isolate flex items-center justify-between gap-3 rounded-full py-1.5 pl-3 pr-2 md:pl-4">
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 rounded-full border shadow-lg backdrop-blur-xl transition-opacity duration-300",
              "border-white/15 bg-depth/[0.97]",
              dark ? "opacity-100" : "opacity-0",
            )}
          />
          <Logo className={dark ? "text-white" : "text-ink"} nameClassName="lg:max-[1179px]:sr-only" />

          <div className="hidden items-center lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <a href={sisterSite.url} target="_blank" rel="noopener noreferrer" className={cn(linkClass({ isActive: false }), "hidden items-center gap-1.5 wide:inline-flex")}>
              {common.family.menu}
              <ExternalLink aria-hidden className="h-3.5 w-3.5" />
              <span className="sr-only">
                {sisterSite.name} {publicText.shared.newTab}
              </span>
            </a>
            {TEST_MODE && <RoleSwitch dark={dark} />}
            {isAuthenticated ? (
              <>
                <Button variant="warm" size="sm" asChild>
                  <Link to={dashboard}>{common.nav.dashboard}</Link>
                </Button>
                <button type="button" onClick={signOut} className={linkClass({ isActive: false })}>
                  {common.nav.logout}
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  {common.nav.login}
                </NavLink>
                <Button variant="warm" size="sm" asChild>
                  <Link to="/signup">{common.nav.signup}</Link>
                </Button>
              </>
            )}
          </div>

          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? common.nav.closeMenu : common.nav.openMenu}
            className={cn("flex h-11 w-11 items-center justify-center rounded-full lg:hidden", dark ? "text-white" : "text-ink")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" ref={menu} data-lenis-prevent className="on-dark mt-2 max-h-[calc(100svh-6rem)] animate-in fade-in slide-in-from-top-2 overflow-y-auto rounded-3xl border border-white/15 bg-depth p-3 text-white shadow-lg lg:hidden">
            <ul>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => cn("flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold", isActive && "bg-white/15")}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a href={sisterSite.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 rounded-2xl px-4 text-sm font-semibold text-white/85">
              {common.family.menu} {sisterSite.name}
              <ExternalLink aria-hidden className="h-4 w-4" />
              <span className="sr-only">{publicText.shared.newTab}</span>
            </a>
            <div className="mt-3 flex flex-col gap-3 border-t border-white/15 px-1 pt-3">
              {TEST_MODE && <RoleSwitch dark showLabel onSwitch={() => setOpen(false)} className="px-3" />}
              {isAuthenticated ? (
                <>
                  <Button variant="warm" asChild>
                    <Link to={dashboard}>{common.nav.dashboard}</Link>
                  </Button>
                  <Button variant="pill-light" onClick={signOut}>
                    {common.nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="warm" asChild>
                    <Link to="/signup">{common.nav.signup}</Link>
                  </Button>
                  <Button variant="pill-light" asChild>
                    <Link to="/login">{common.nav.login}</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
