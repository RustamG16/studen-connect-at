import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "@/config";
import { sisterSite } from "@/data/family";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";

const links = [
  { to: "/how-it-works", label: common.footer.howItWorks },
  { to: "/first-weeks", label: common.footer.firstWeeks },
  { to: "/faq", label: common.footer.faq },
  { to: "/contact", label: common.footer.contact },
  { to: "/for-realtors", label: common.footer.forRealtors },
  { to: "/for-universities", label: common.footer.forUniversities },
  { to: "/legal", label: common.footer.legal },
];

export default function Footer() {
  return (
    <footer className="on-dark rounded-stack-top relative z-20 -mt-8 bg-depth pb-10 pt-16 text-white md:pt-20">
      <div className="page-shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-none tracking-tight">{common.brand}</p>
            <p className="type-lead mt-4 max-w-md text-white/80">{common.footer.line}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-1.5 text-white/80">
              {common.family.footer}
              <a href={sisterSite.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4">
                {sisterSite.name}
                <span className="sr-only"> {publicText.shared.newTab}</span>
              </a>
            </p>
          </div>
          <nav aria-label={common.footer.links}>
            <ul className="grid grid-cols-2 gap-x-10 md:grid-cols-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="flex min-h-10 items-center text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/85 md:flex-row md:justify-between">
          <p>{common.footer.info}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-white">
            {common.footer.email}: {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
