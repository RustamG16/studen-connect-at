import { Suspense, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BadgeEuro, Briefcase, CheckSquare, Eye, Home, KeyRound, LayoutGrid, LifeBuoy, LogOut, Megaphone, MoreHorizontal,
  Newspaper, PenSquare, PlusSquare, Settings, Users, type LucideIcon,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { isDemo } from "@/data/store";
import { TEST_MODE } from "@/config";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import RoleSwitch from "./RoleSwitch";
import RouteFade from "./RouteFade";

interface Item {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}
const t = common.app;

const student: Item[] = [
  { to: "/dashboard", label: t.overview, icon: LayoutGrid, end: true },
  { to: "/dashboard/flats", label: t.myFlats, icon: Home },
  { to: "/dashboard/roommates", label: t.roommates, icon: Users },
  { to: "/dashboard/bonuses", label: t.myBonuses, icon: BadgeEuro },
  { to: "/dashboard/services", label: t.services, icon: Briefcase },
  { to: "/dashboard/checklist", label: t.checklist, icon: CheckSquare },
  { to: "/dashboard/help", label: t.help, icon: LifeBuoy },
  { to: "/dashboard/settings", label: t.settings, icon: Settings },
];
const studentExtra: Item[] = [
  { to: "/flats", label: t.browseFlats, icon: KeyRound },
  { to: "/feed", label: t.feed, icon: Newspaper },
];
const studentTabs: Item[] = [
  { to: "/dashboard", label: t.overview, icon: LayoutGrid, end: true },
  { to: "/dashboard/flats", label: t.flats, icon: Home },
  { to: "/dashboard/roommates", label: t.roommates, icon: Users },
  { to: "/dashboard/bonuses", label: t.bonuses, icon: BadgeEuro },
];

const realtor: Item[] = [
  { to: "/realtor", label: t.realtorHome, icon: Home, end: true },
  { to: "/realtor/flats/new", label: t.newFlat, icon: PlusSquare },
  { to: "/realtor/posts", label: t.posts, icon: Megaphone, end: true },
  { to: "/realtor/posts/new", label: t.newPost, icon: PenSquare },
];
const realtorExtra: Item[] = [
  { to: "/flats", label: t.browseFlats, icon: KeyRound },
  { to: "/feed", label: t.feed, icon: Newspaper },
  { to: "/for-realtors", label: common.footer.forRealtors, icon: Briefcase },
];

/** Dashboard and realtor area: sidebar on desktop, bottom tab bar on phones. Pages render content only. */
export default function AppShell({ area }: { area: "student" | "realtor" }) {
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout, setRole } = useAuth();
  const items = area === "student" ? student : realtor;
  const extra = area === "student" ? studentExtra : realtorExtra;
  const tabs = area === "student" ? studentTabs : realtor;
  const moreItems = area === "student" ? [...student.slice(4), ...studentExtra] : realtorExtra;
  const moreActive = moreItems.some((i) => pathname === i.to);

  const signOut = () => {
    setMore(false);
    navigate("/");
    void logout();
  };
  const asStudent = () => {
    setRole("student");
    navigate("/dashboard");
  };

  const link = ({ isActive }: { isActive: boolean }) =>
    cn("flex min-h-10 items-center gap-3 rounded-full px-4 text-sm font-semibold transition-colors", isActive ? "bg-primary text-ink" : "text-ink-2 hover:bg-accent hover:text-ink");
  const list = (group: Item[]) => (
    <ul className="space-y-1">
      {group.map((i) => (
        <li key={i.to}>
          <NavLink to={i.to} end={i.end} className={link}>
            <i.icon className="h-4 w-4 shrink-0" aria-hidden />
            {i.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="m-has-tabbar min-h-screen overflow-x-clip md:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-4 overflow-y-auto border-r border-line bg-surface p-4 md:flex">
        <Logo />
        {TEST_MODE && <RoleSwitch showLabel />}
        <nav aria-label={t.nav} className="flex flex-1 flex-col gap-4">
          {list(items)}
          <div className="border-t border-line pt-4">{list(extra)}</div>
        </nav>
        <div className="border-t border-line pt-3">
          <p className="truncate px-4 text-xs text-ink-2">{user?.email}</p>
          {isDemo && <p className="px-4 pt-1 text-xs text-ink-2">{common.demo.notice}</p>}
          <button type="button" onClick={signOut} className={cn(link({ isActive: false }), "mt-2 w-full")}>
            <LogOut className="h-4 w-4" aria-hidden />
            {common.nav.logout}
          </button>
        </div>
      </aside>

      <header className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 md:hidden">
        <Logo />
        {TEST_MODE && <RoleSwitch />}
      </header>

      <main id="main" className="app-main mx-auto w-full max-w-[1100px] px-4 pb-12 pt-4 md:px-8 md:pt-10">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <RouteFade>
            <Outlet />
          </RouteFade>
        </Suspense>
        {isDemo && <p className="mt-10 text-xs text-ink-2 md:hidden">{common.demo.notice}</p>}
      </main>

      <nav aria-label={t.tabs} className="m-tabbar">
        {tabs.map((i) => (
          <NavLink key={i.to} to={i.to} end={i.end}>
            <i.icon aria-hidden />
            <span>{i.label}</span>
          </NavLink>
        ))}
        <button type="button" onClick={() => setMore(true)} aria-current={moreActive ? "page" : undefined} aria-expanded={more}>
          {area === "student" ? <MoreHorizontal aria-hidden /> : <Eye aria-hidden />}
          <span>{t.more}</span>
        </button>
      </nav>

      <Sheet open={more} onOpenChange={setMore}>
        <SheetContent side="bottom" className="max-h-[85svh] overflow-y-auto rounded-t-3xl" aria-describedby={undefined}>
          <SheetTitle className="mb-3">{t.moreTitle}</SheetTitle>
          <div onClick={() => setMore(false)}>{list(moreItems)}</div>
          <div className="mt-3 space-y-1 border-t border-line pt-3">
            {area === "realtor" && (
              <button type="button" onClick={asStudent} className={cn(link({ isActive: false }), "w-full")}>
                <Eye className="h-4 w-4" aria-hidden />
                {t.viewAsStudent}
              </button>
            )}
            <Link to="/" className={link({ isActive: false })}>
              <Home className="h-4 w-4" aria-hidden />
              {common.nav.home}
            </Link>
            <button type="button" onClick={signOut} className={cn(link({ isActive: false }), "w-full")}>
              <LogOut className="h-4 w-4" aria-hidden />
              {common.nav.logout}
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
