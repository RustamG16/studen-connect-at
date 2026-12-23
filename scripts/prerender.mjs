// Run after "vite build" (npm run build:site). Writes dist/<route>/index.html for every public route, plus
// dist/sitemap.xml and dist/404.html, so GitHub Pages answers direct links with 200 and real text.
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch, limit, quiet } from "../qa-family/lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = (file) => readFile(path.join(ROOT, file), "utf8");

/* The live address has one home, src/siteUrl.ts (vite.config.ts takes its base path from it). */
const SITE_URL = (await source("src/siteUrl.ts")).match(/SITE_URL = "([^"]+)"/)?.[1];
/*
 * The public routes are the keys of seoDescriptions (src/i18n/en/seo.ts): a route of App.tsx without an entry there
 * is marked noindex by the app and gets no file here. Patterns such as /flats/:id are left out.
 */
const ROUTES = [...(await source("src/i18n/en/seo.ts")).matchAll(/^\s*"(\/[^":]*)":/gm)].map((m) => m[1]);
if (!SITE_URL || !ROUTES.includes("/")) throw new Error("site address or route list not found in src");
/** Sample flat pages (/flats/:id) are taken from the links on these pages, so no id is written down twice. */
const FLAT_LINK = /\/flats\/(sample-[\w-]+)$/;

const DIST = path.join(ROOT, "dist");
const BASE = new URL(SITE_URL).pathname;
const TYPES = {
  ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
};

/* The empty app page as vite built it. On a second run index.html is already a snapshot, 404.html still is not. */
let shell = await readFile(path.join(DIST, "index.html"), "utf8");
/* 404.html is the shell plus noindex: the app-only and unknown addresses it answers are not for search results. */
const NOINDEX = '<meta name="robots" content="noindex">';
if (shell.includes("data-prerender")) shell = (await readFile(path.join(DIST, "404.html"), "utf8")).replace(NOINDEX, "");
if (!shell.includes('<div id="root"></div>')) throw new Error("dist has no empty app page: run vite build first");

/* Every address that is not a file gets the empty shell, so a snapshot is never built on top of a snapshot. */
const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const file = path.join(DIST, decodeURIComponent(pathname.slice(BASE.length)));
  if (pathname.startsWith(BASE) && file.startsWith(DIST + path.sep) && path.extname(file) && path.extname(file) !== ".html" && existsSync(file)) {
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    return res.end(await readFile(file));
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(shell);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;

/*
 * Visitors with JavaScript never see the snapshot: it is hidden until React's first render clears #root, so they get
 * the same loader and page as before. Readers without JavaScript see it.
 */
const HIDE = '<script>document.documentElement.setAttribute("data-js","")</script>' +
  "<style>[data-prerender]{display:contents}html[data-js] [data-prerender]{display:none}</style>";

const started = Date.now();
const browser = await launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 780 }, reducedMotion: "reduce" });
await context.addInitScript(() => sessionStorage.setItem("c4s-loader-seen", "1"));
/* Nothing outside this build may end up in a snapshot (no database, no third party). */
await context.route((url) => url.origin !== origin, (route) => route.abort());
context.setDefaultTimeout(20000);

const flats = new Set();
async function snapshot(route) {
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(origin + BASE + route.slice(1), { waitUntil: "domcontentloaded" });
  await page.locator("#root h1").first().waitFor().catch((e) => {
    throw new Error(`${route}: no h1 appeared. ${errors.join(" | ")}\n${e.message}`);
  });
  await limit(page.evaluate(() => document.fonts.ready.then(() => {})), 10000, "fonts");
  await quiet(page, 300, 8000);
  const at = new URL(page.url()).pathname.slice(BASE.length - 1).replace(/(.)\/$/, "$1");
  if (at !== route) throw new Error(`${route} ended on ${at}`);
  if (errors.length) throw new Error(`${route} console errors:\n${errors.join("\n")}`);
  for (const href of await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")))) {
    const id = href.split(/[?#]/)[0].match(FLAT_LINK)?.[1];
    if (id) flats.add(`/flats/${id}`);
  }
  const result = await page.evaluate(([hide, shellStyles]) => {
    const root = document.getElementById("root");
    /* A closed accordion renders no answer. Put in the ones the page itself states in its FAQPage data. */
    const faq = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => JSON.parse(s.textContent)).find((d) => d["@type"] === "FAQPage");
    for (const { name, acceptedAnswer } of faq?.mainEntity ?? []) {
      const button = [...root.querySelectorAll("button[aria-controls]")].find((b) => b.textContent.trim() === name);
      const answer = button && document.getElementById(button.getAttribute("aria-controls"));
      if (!answer || answer.textContent) continue;
      answer.removeAttribute("hidden");
      answer.removeAttribute("class");
      answer.textContent = acceptedAnswer.text;
    }
    const wrap = document.createElement("div");
    wrap.setAttribute("data-prerender", "");
    wrap.append(...root.childNodes);
    root.append(wrap);
    /* What scripts put beside #root (the flat page's contact bar) would stand there twice once React runs. */
    [...document.body.children].filter((el) => el !== root && el.tagName !== "SCRIPT").forEach((el) => el.remove());
    /* Styles that scripts injected while running come back on their own. */
    [...document.head.querySelectorAll("style")].slice(shellStyles).forEach((s) => s.remove());
    document.head.insertAdjacentHTML("beforeend", hide);
    document.documentElement.removeAttribute("class");
    document.documentElement.removeAttribute("style");
    return {
      html: "<!DOCTYPE html>\n" + document.documentElement.outerHTML,
      noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
      h1: document.querySelector("h1").textContent.trim(),
    };
  }, [HIDE, (shell.match(/<style[\s>]/g) ?? []).length]);
  await page.close();
  const dir = path.join(DIST, route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), result.html);
  console.log(`${route.padEnd(24)} ${(Buffer.byteLength(result.html) / 1024).toFixed(0).padStart(4)} kB  ${result.h1}`);
  return result;
}

const sitemap = [];
try {
  /* First: app-only routes (dashboard and so on) keep loading through the 404 fallback. */
  await writeFile(path.join(DIST, "404.html"), shell.replace("</head>", `${NOINDEX}</head>`));
  const add = async (route) => {
    const { noindex } = await snapshot(route);
    /* The trailing slash is the address GitHub Pages answers without a redirect. */
    if (!noindex) sitemap.push(SITE_URL + (route === "/" ? "" : `${route.slice(1)}/`));
  };
  for (const route of ROUTES) await add(route);
  for (const route of [...flats].sort()) await add(route);
} finally {
  await browser.close().catch(() => {});
  server.close();
}

await writeFile(
  path.join(DIST, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemap.map((u) => `  <url><loc>${u}</loc></url>\n`).join("") + "</urlset>\n",
);
/* The Sitemap line needs the full address, so it is added here and not written into public/robots.txt. */
const robots = (await readFile(path.join(DIST, "robots.txt"), "utf8")).replace(/\s*^Sitemap:.*$/gm, "").trimEnd();
await writeFile(path.join(DIST, "robots.txt"), `${robots}\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log(`prerendered ${ROUTES.length + flats.size} pages (${flats.size} sample flats), sitemap ${sitemap.length} addresses, ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(0);
