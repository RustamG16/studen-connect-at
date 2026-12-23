import logo from "@/assets/logo-256.webp";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { seoDescriptions } from "@/i18n/en/seo";
import { byMode } from "@/lib/byMode";
import { SITE_URL } from "@/siteUrl";

/* Head tags and structured data for one route. */

/* With the trailing slash: the address GitHub Pages answers without a redirect, the same as in sitemap.xml. */
const absolute = (path: string) => new URL(path.replace(/^\/(.*?)\/?$/, "$1/").replace(/^\/$/, ""), SITE_URL).href;

function setTag(tag: "meta" | "link", key: "name" | "property" | "rel", id: string, value?: string) {
  let el = document.head.querySelector(`${tag}[${key}="${id}"]`);
  if (value === undefined) return el?.remove();
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key, id);
    document.head.appendChild(el);
  }
  el.setAttribute(tag === "link" ? "href" : "content", value);
}

function structuredData(route: string, title: string): object[] {
  if (route === "/") {
    const site = { "@context": "https://schema.org", name: common.brand, url: SITE_URL };
    return [
      { ...site, "@type": "WebSite" },
      { ...site, "@type": "Organization", logo: new URL(logo, SITE_URL).href },
    ];
  }
  /* A single flat is a third-level page and an example: no markup. */
  if (route === "/flats/:id") return [];
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: common.pageTitles.home, item: SITE_URL },
      { "@type": "ListItem", position: 2, name: title, item: absolute(route) },
    ],
  };
  if (route !== "/faq") return [crumbs];
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: publicText.faq.groups.flatMap((group) =>
      group.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a.map(byMode).join(" ") } })),
    ),
  };
  return [faq, crumbs];
}

function write(title: string, description: string, url?: string, robots?: string, data: object[] = []) {
  setTag("meta", "name", "description", description);
  setTag("meta", "name", "robots", robots);
  setTag("link", "rel", "canonical", url);
  setTag("meta", "property", "og:title", title);
  setTag("meta", "property", "og:description", description);
  setTag("meta", "property", "og:url", url);
  setTag("meta", "property", "og:type", "website");
  setTag("meta", "name", "twitter:card", "summary");
  document.head.querySelectorAll("script[data-seo]").forEach((el) => el.remove());
  for (const block of data) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seo = "";
    script.textContent = JSON.stringify(block).replace(/</g, "\\u003c");
    document.head.appendChild(script);
  }
}

/** Sets the tags of the page at `pathname` and returns the cleanup back to the site defaults. */
export function applyPageMeta(pathname: string, title: string | undefined, fullTitle: string) {
  const path = pathname.replace(/(.)\/+$/, "$1").toLowerCase();
  const route = /^\/flats\/[^/]+$/.test(path) ? "/flats/:id" : path;
  const description = seoDescriptions[route];
  /* A single flat is an example while in preparation: its title must not turn up in search results as a real offer. */
  const robots = route === "/flats/:id" ? "noindex" : undefined;
  if (description) write(fullTitle, description, absolute(path), robots, structuredData(route, title ?? common.brand));
  else write(fullTitle, seoDescriptions["/"], undefined, "noindex");
  return () => write(common.brand, seoDescriptions["/"]);
}
