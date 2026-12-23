// Shared helpers for the four qa-family scripts.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const ARGS = process.argv.slice(2);
const opt = (name) => ARGS.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
export const BASE = (ARGS.find((a) => /^https?:/.test(a)) || "http://localhost:8080").replace(/\/+$/, "");
/* Git Bash turns "/flats" into "C:/Program Files/Git/flats": undo that. */
export const ROUTE = (opt("route") || process.env.QA_ROUTE || "").replace(/^[A-Za-z]:.*?\/Git(?=\/)/, "");
const SIZE = opt("size") || process.env.QA_SIZE || process.env.QA_WIDTH || "";
export const JOBS = Math.max(1, +(opt("jobs") || process.env.QA_JOBS || 4));
/** Size filter: a width ("390") or "390x844"; empty means all. */
export const wantSize = ({ width, height }) => !SIZE || SIZE === `${width}` || SIZE === `${width}x${height}`;
/**
 * Route filter. "/flats" matches that exact route, a word like "flats" or "swipe" matches any substring.
 * `texts` are the check's name and, if wanted, its source (which holds the routes it visits).
 */
export function wantRoute(...texts) {
  if (!ROUTE) return true;
  const all = texts.map(String).join("\n");
  if (!ROUTE.startsWith("/")) return all.toLowerCase().includes(ROUTE.toLowerCase());
  const esc = ROUTE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[\\s"'\`])${esc}($|[\\s"'\`?])`, "m").test(all);
}
/** Runs the task functions, at most `size` at once. */
export async function pool(tasks, size = JOBS) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, tasks.length) }, async () => {
    while (next < tasks.length) {
      const task = tasks[next++];
      const release = await slot();
      try { await task(); } finally { release(); }
    }
  }));
}
/* Under all.mjs every running check holds one of the slots shared by all scripts; alone there is no limit but --jobs. */
const waiting = new Map();
let asked = 0;
const SHARED = !!(process.send && process.env.QA_SHARED);
if (SHARED) process.on("message", (m) => { waiting.get(m.id)?.(); waiting.delete(m.id); });
async function slot() {
  if (!SHARED) return () => {};
  const id = ++asked;
  await new Promise((done) => { waiting.set(id, done); process.send({ slot: "take", id }); });
  return () => process.send({ slot: "free", id });
}
/** Hard time limit for anything that may never settle (a stalled browser answers no call). */
export function limit(promise, ms, what) {
  let timer;
  const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error(`${what} timed out after ${ms / 1000} s`)), ms); });
  return Promise.race([promise, late]).finally(() => clearTimeout(timer));
}
/** Closing is never worth waiting for: a browser still open is killed when the script exits. */
export const shut = (thing, ms = 5000) => limit(Promise.resolve(thing?.close()), ms, "close").catch(() => {});
/* Last resort for a script run on its own: it always ends. */
const SCRIPT_S = +(process.env.QA_SCRIPT_S || 900);
setTimeout(() => { console.log(`FAIL script still running after ${SCRIPT_S} s, stopped`); process.exit(1); }, SCRIPT_S * 1000).unref();
const started = Date.now();
/** Last line of every script; all.mjs reads it. Nothing checked counts as a failure. */
export function finish(pass, fail) {
  if (!pass && !fail) console.log("Nothing matched the route and size filters.");
  console.log(`TIME ${((Date.now() - started) / 1000).toFixed(1)} s`);
  console.log(`RESULT pass=${pass} fail=${fail}`);
  process.exit(fail || !pass ? 1 : 0);
}
export const DIR = path.dirname(fileURLToPath(import.meta.url));
export const SHOTS = path.join(DIR, "shots");
export const DESKTOP = { width: 1440, height: 780 };
export const PHONE = { width: 390, height: 844 };
const PREFIX = new URL(BASE + "/").pathname.replace(/\/$/, "");

/* The newest headless shell already on this machine, for when this Playwright version's own build is not installed. */
function localShell() {
  const root = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(process.env.LOCALAPPDATA || "", "ms-playwright");
  const build = (d) => +d.split("-")[1];
  try {
    return readdirSync(root).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort((a, b) => build(b) - build(a))
      .map((d) => path.join(root, d, "chrome-headless-shell-win64", "chrome-headless-shell.exe")).find(existsSync);
  } catch { return undefined; }
}
/** Playwright's own headless shell, else an older one on disk (much lighter than full Chrome), else Chrome or Edge. */
export const launch = () => {
  const start = (o) => chromium.launch({ timeout: 30000, ...o });
  const shell = localShell();
  return start({}).catch((e) => (shell ? start({ executablePath: shell }) : Promise.reject(e)))
    .catch(() => start({ channel: "chrome" })).catch(() => start({ channel: "msedge" }));
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/*
 * Email and phone links must never reach the computer: Windows would open the owner's mail app. The click is cancelled
 * before the browser acts on it (the page's own handlers still run) and the address lands on window.__blockedMailto.
 * Covers anchors (the only way the site does it) and window.open, not an assignment to location.
 */
function noExternalLinks() {
  const external = /^\s*(mailto|tel):/i;
  window.__blockedMailto = [];
  for (const type of ["click", "auxclick"]) window.addEventListener(type, (e) => {
    const href = e.composedPath().find((el) => el.matches?.("a[href], area[href]"))?.getAttribute("href");
    if (!href || !external.test(href)) return;
    e.preventDefault();
    window.__blockedMailto.push(href);
  }, true);
  const openWindow = window.open;
  window.open = function (url, ...rest) {
    if (!external.test(String(url ?? ""))) return openWindow.call(this, url, ...rest);
    window.__blockedMailto.push(String(url));
    return null;
  };
}

/**
 * New context + page. Console errors land in `errors` as {route, text}. Supabase is blocked: tests are on-device only.
 * The brand loader is marked as already seen (the app's own once-per-tab key); `loader: true` keeps it, for its own test.
 */
export async function open(browser, viewport, { state, errors = [], reducedMotion = "no-preference", loader = false } = {}) {
  const context = await limit(browser.newContext({ viewport, storageState: state, reducedMotion, hasTouch: false }), 30000, "new context");
  if (!loader) await context.addInitScript(() => { try { sessionStorage.setItem("c4s-loader-seen", "1"); } catch { /* about:blank */ } });
  await context.route(/\.supabase\.co\//, (route) => {
    errors.push({ route: "(network)", text: "Supabase request blocked: run the server without VITE_SUPABASE_* keys" });
    return route.abort();
  });
  await context.addInitScript(noExternalLinks);
  context.setDefaultTimeout(6000);
  context.setDefaultNavigationTimeout(30000);
  const page = await limit(context.newPage(), 30000, "new page");
  const watch = (p) => {
    p.on("console", (m) => m.type() === "error" && errors.push({ route: rel(p), text: m.text().slice(0, 300) }));
    p.on("pageerror", (e) => errors.push({ route: rel(p), text: String(e.message).slice(0, 300) }));
  };
  watch(page);
  return { context, page, errors };
}

/** Current path without the base prefix, with query. */
export function rel(page) {
  try {
    const u = new URL(page.url());
    let p = u.pathname;
    if (PREFIX && p.startsWith(PREFIX)) p = p.slice(PREFIX.length) || "/";
    return (p.length > 1 ? p.replace(/\/$/, "") : p) + u.search;
  } catch {
    return page.url();
  }
}
export const pathOf = (page) => rel(page).split("?")[0];

/**
 * Resolves once no element or text has been added or removed for `ms` (looping video and tweens do not count).
 * Network idle is not used: pages with looping clips never reach it.
 */
export async function quiet(page, ms = 150, max = 3000) {
  const wait = () => limit(page.evaluate(([ms, max]) => new Promise((done) => {
    const end = () => { seen.disconnect(); clearTimeout(idle); clearTimeout(cap); done(); };
    const seen = new MutationObserver(() => { clearTimeout(idle); idle = setTimeout(end, ms); });
    seen.observe(document.body, { childList: true, subtree: true, characterData: true });
    let idle = setTimeout(end, ms);
    const cap = setTimeout(end, max);
  }), [ms, max]), max + 10000, "page quiet");
  /* A navigation throws the page away mid-wait: wait again on the new one. */
  await wait().catch(() => page.waitForLoadState("domcontentloaded").then(wait).catch(() => {}));
}
/** Is an optional thing there now? Waits for the page to stop changing instead of for a fixed time-out. */
export async function peek(page, locator) {
  await quiet(page);
  return locator.isVisible().catch(() => false);
}
export async function until(check, timeout = 3000) {
  const end = Date.now() + timeout;
  while (!(await check())) {
    if (Date.now() > end) return false;
    await sleep(50);
  }
  return true;
}
/** Runs a swipe action and waits until the top card has been replaced and has finished flying in. */
export async function swiped(page, action) {
  const before = await page.$("[data-top]");
  await action();
  if (before) await page.waitForFunction((el) => !el.isConnected, before, { timeout: 3000 }).catch(() => {});
  await page.waitForFunction(() => [null, undefined, "", "1"].includes(document.querySelector("[data-top]")?.style.opacity), null, { timeout: 2000 }).catch(() => {});
  await quiet(page);
}
export async function settle(page) {
  await page.getByRole("status", { name: /loading/i }).waitFor({ state: "hidden", timeout: 10000 }).catch(() => {});
  await page.locator("h1, main, #main").first().waitFor({ timeout: 10000 }).catch(() => {});
  await limit(page.evaluate(() => document.fonts.ready.then(() => {})), 10000, "fonts").catch(() => {});
  await quiet(page);
}
export async function go(page, route) {
  await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
  await settle(page);
}

const ROLES = ["link", "button", "tab", "radio", "checkbox", "switch", "menuitem"];
/** First visible control whose accessible name matches. */
export function control(scope, name, roles = ROLES) {
  let loc = scope.getByRole(roles[0], { name });
  for (const r of roles.slice(1)) loc = loc.or(scope.getByRole(r, { name }));
  return loc.filter({ visible: true }).first();
}
export async function has(locator, timeout = 2500) {
  return locator.waitFor({ state: "visible", timeout }).then(() => true, () => false);
}
export async function need(scope, name, roles, timeout = 5000) {
  const c = control(scope, name, roles);
  if (!(await has(c, timeout))) throw new Error(`no visible control ${name}`);
  return c;
}
export async function click(page, name, scope = page, roles) {
  const c = await need(scope, name, roles);
  await c.click();
  await quiet(page, 200);
  return c;
}
export async function expectPath(page, expected, timeout = 6000) {
  const ok = (p) => (expected instanceof RegExp ? expected.test(p) : p === expected);
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (ok(expected instanceof RegExp ? rel(page) : pathOf(page))) return;
    await sleep(50);
  }
  throw new Error(`URL is ${rel(page)}, expected ${expected}`);
}
export async function expectText(page, re, timeout = 5000) {
  if (!(await has(page.getByText(re).filter({ visible: true }).first(), timeout))) throw new Error(`text ${re} not shown`);
}
/** Email-app button: check the href, never click it. */
export async function expectMailto(page, name, scope = page) {
  const c = await need(scope, name, ["link", "button"]);
  const href = await c.getAttribute("href");
  if (!href?.startsWith("mailto:")) throw new Error(`${name}: href is ${href}, expected mailto:`);
  return href;
}
export const OFFICIAL = /(^|\.)(oeh\.ac\.at|oehunigraz\.at|oeh\.univie\.ac\.at|univie\.ac\.at|aau\.at|uni-graz\.at|tuwien\.at|stipendium\.at|oesterreich\.gv\.at|wien\.gv\.at|bmf\.gv\.at|mietervereinigung\.at|arbeiterkammer\.at|klimaticket\.at|wko\.at|jusline\.at|gdpr-info\.eu|wienerlinien\.at|ris\.bka\.gv\.at|land-oberoesterreich\.gv\.at|mieterschutzwien\.at|oead\.at)$/i;
export async function expectExternal(locator, what = "external link") {
  if (!(await has(locator, 5000))) throw new Error(`${what} not found`);
  const [href, target] = [await locator.getAttribute("href"), await locator.getAttribute("target")];
  if (!/^https:\/\//.test(href || "")) throw new Error(`${what}: href ${href}`);
  if (!OFFICIAL.test(new URL(href).hostname)) throw new Error(`${what}: host ${new URL(href).hostname} is not on the official list`);
  if (target !== "_blank") throw new Error(`${what}: target is ${target}`);
}

/* ---------- account, menu ---------- */
let n = 0;
export async function signUp(page, email = `qa${Date.now()}${n++}@example.com`) {
  await go(page, "/signup");
  const name = page.getByLabel(/name/i).filter({ visible: true }).first();
  if (await peek(page, name)) await name.fill("Test Student");
  await page.getByLabel(/e-?mail/i).filter({ visible: true }).first().fill(email);
  for (const box of await page.locator("input[type=password]").all()) if (await box.isVisible()) await box.fill("secret123");
  for (const box of await page.getByRole("checkbox").all()) if (await box.isVisible()) await box.check().catch(() => {});
  await click(page, /create (my |an )?account|sign ?up|register/i, page.locator("main, #main, body").first(), ["button"]);
  await page.waitForURL((u) => !/\/signup/.test(u.pathname), { timeout: 6000 }).catch(() => {});
  if (/\/signup/.test(pathOf(page))) throw new Error("sign up did not leave /signup");
  await settle(page);
  return email;
}
export async function signedInState(browser, viewport) {
  const { context, page } = await open(browser, viewport);
  await signUp(page);
  const state = await context.storageState();
  await shut(context);
  return state;
}
/** The menu as the user sees it: opens the burger on a phone. */
export async function menu(page) {
  const burger = page.getByRole("button", { name: /open menu/i });
  if (await peek(page, burger)) await burger.click();
  return page.locator("header").first();
}
export async function switchRole(page, role) {
  const re = role === "realtor" ? /^realtor$/i : /^student$/i;
  let group = page.getByRole("group", { name: /view as/i }).filter({ visible: true }).first();
  if (!(await peek(page, group))) {
    await menu(page);
    group = page.getByRole("group", { name: /view as/i }).filter({ visible: true }).first();
  }
  if (await peek(page, group)) await group.getByRole("button", { name: re }).click();
  else if (role === "student") {
    // phone realtor area: "More" sheet holds "View as student"
    await click(page, /^more$/i);
    await click(page, /view as student/i);
  } else throw new Error("no View as control");
  await expectPath(page, role === "realtor" ? "/realtor" : "/dashboard");
  await settle(page);
}

/* ---------- forms ---------- */
const VALUES = [
  [/e-?mail/i, "realtor@example.com"], [/phone/i, "+43 000 000000"], [/address|street/i, "Example street 1, 9020 Klagenfurt"],
  [/company|agency|firm/i, "QA Example Homes"], [/age\b/i, "22"], [/budget/i, "450"], [/deposit/i, "900"], [/costs|charges|utilit/i, "90"],
  [/rent/i, "400"], [/size|area|m²|square/i, "40"], [/rooms/i, "2"], [/hwb/i, "55"], [/eeb/i, "100"], [/fgee/i, "0.9"],
  [/district/i, "Waidmannsdorf"], [/city|town/i, "Klagenfurt"], [/university/i, "University of Klagenfurt"],
  [/about|description|body|text|message|detail/i, "Test text written by the QA script."], [/title|headline/i, "QA test title"],
  [/name|trader/i, "Test Student"], [/year/i, "1"],
];
const labelOf = (el) =>
  el.evaluate((e) => [...(e.labels || [])].map((l) => l.textContent).join(" ") || e.getAttribute("aria-label") ||
    document.getElementById(e.getAttribute("aria-labelledby"))?.textContent || e.getAttribute("placeholder") || e.name || e.id || "");

/** Fills every visible empty field by its label. `override` is a list of [regex, value]. */
export async function fillForm(page, override = [], scope = page.locator("main, #main, body").first()) {
  const rules = [...override, ...VALUES];
  const pick = (label) => rules.find(([re]) => re.test(label))?.[1];
  for (const el of await scope.locator("input, textarea, select, [role=combobox]").all()) {
    if (!(await el.isVisible().catch(() => false)) || !(await el.isEnabled().catch(() => false))) continue;
    const { tag, type } = await el.evaluate((e) => ({ tag: e.tagName, type: e.type }));
    const label = await labelOf(el).catch(() => "");
    if (["file", "checkbox", "radio", "hidden", "submit", "search", "url"].includes(type)) continue;
    if (tag === "SELECT") {
      const opts = await el.locator("option").evaluateAll((os) => os.filter((o) => o.value && !o.disabled).map((o) => [o.value, o.textContent]));
      const want = pick(label);
      const hit = opts.find(([v, t]) => want && (v === want || t.includes(want))) || opts[0];
      if (hit) await el.selectOption(hit[0]);
    } else if (tag === "BUTTON") {
      await el.click();
      const want = pick(label);
      let opt = page.getByRole("option", { name: want ? new RegExp(want, "i") : /./ }).first();
      if (!(await has(opt, 700))) opt = page.getByRole("option").first();
      if (await has(opt, 700)) await opt.click();
      else await page.keyboard.press("Escape");
    } else if (type === "date") {
      if (!(await el.inputValue())) await el.fill("2027-03-01");
    } else if (type === "month") {
      if (!(await el.inputValue())) await el.fill("2027-03");
    } else if (!(await el.inputValue().catch(() => "x"))) {
      await el.fill(pick(label) ?? (type === "number" ? "1" : "Test"));
    }
  }
}
async function tickAdult(page) {
  const adult = page.getByRole("checkbox", { name: /18/ }).first();
  if (await peek(page, adult)) await adult.check();
}
/** Six-step roommate profile, no photo. `onStep(i)` runs before each step is left. */
export async function createProfile(page, onStep) {
  if (pathOf(page) !== "/dashboard/roommates/profile") await go(page, "/dashboard/roommates/profile");
  /* The wizard renders after the store answers; its "Step n of 6" line says which step is on screen. */
  const where = page.locator("main form p[aria-live]");
  await where.waitFor();
  for (let i = 1; i <= 10; i++) {
    await tickAdult(page);
    /* No contact: a typed one without the tick stops the step (journeys.mjs checks that on its own). */
    await fillForm(page, [[/for your matches/i, ""]]);
    const city = control(page.locator("main"), /^klagenfurt$/i, ["radio", "button"]);
    if (await peek(page, city)) await city.click();
    if (onStep) await onStep(i);
    const finish = control(page, /^finish|save (my )?profile|^done$/i, ["button"]);
    if (await peek(page, finish)) {
      await finish.click();
      await expectPath(page, "/dashboard/roommates");
      await settle(page);
      return i;
    }
    const next = control(page, /^(next|continue)\b/i, ["button"]);
    const text = () => where.innerText();
    const before = await text();
    if (await next.isVisible()) await next.click();
    else await click(page, /^skip\b/i, page, ["button"]);
    await until(async () => (await text()) !== before);
    await quiet(page);
  }
  throw new Error("profile: no Finish button after 10 steps");
}
export const likeBtn = (page) => control(page, /^like\b/i, ["button"]);
export const passBtn = (page) => control(page, /^pass\b/i, ["button"]);
export const matchScreen = (page) => control(page, /keep swiping/i, ["button", "link"]);
export async function likeUntilMatch(page, useKeys = false) {
  for (let i = 0; i < 12; i++) {
    if (await peek(page, matchScreen(page))) return;
    const like = useKeys ? null : await need(page, /^like\b/i, ["button"]);
    await swiped(page, () => (like ? like.click() : page.keyboard.press("ArrowRight")));
  }
  if (!(await has(matchScreen(page), 1000))) throw new Error("no match after 12 likes");
}
export async function makeGroup(page) {
  await createProfile(page);
  await likeUntilMatch(page);
  await click(page, /add (\w+ )?to (my |the )?group/i);
}
export async function publishFlat(page, title = `QA flat ${Date.now()}`) {
  if (pathOf(page) !== "/realtor/flats/new") await go(page, "/realtor/flats/new");
  /* The form renders after the store answers: filling earlier would fill nothing. */
  await page.locator("main form input").first().waitFor();
  await fillForm(page, [[/title/i, title]]);
  const cls = control(page.locator("main"), /^B$/, ["radio", "button"]);
  if (await peek(page, cls)) await cls.click();
  await click(page, /^publish|save( flat)?$/i, page.locator("main"), ["button"]);
  await page.waitForURL((u) => !/\/flats\/new/.test(u.pathname), { timeout: 6000 }).catch(() => {});
  if (pathOf(page) === "/realtor/flats/new") throw new Error("publish flat: form did not submit");
  await settle(page);
  return title;
}
export async function writePost(page, flatTitle, title = `QA post ${Date.now()}`) {
  await go(page, "/realtor/posts/new");
  /* The form renders after the store answers: filling earlier would fill nothing. */
  await page.locator("main form input").first().waitFor();
  await fillForm(page, [[/title|headline/i, title]]);
  if (flatTitle) {
    const esc = new RegExp(flatTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const box = control(page, esc, ["checkbox", "button", "switch", "option"]);
    if (await has(box, 2000)) await box.click();
    else {
      const sel = page.locator("main select").filter({ hasText: flatTitle }).first();
      if (!(await sel.count())) throw new Error("write post: cannot link the published flat");
      const value = await sel.locator("option", { hasText: flatTitle }).getAttribute("value");
      await sel.selectOption(value);
    }
  }
  await click(page, /^publish|^post\b|save( post)?$/i, page.locator("main"), ["button"]);
  await page.waitForURL((u) => !/\/posts\/new/.test(u.pathname), { timeout: 6000 }).catch(() => {});
  if (pathOf(page) === "/realtor/posts/new") throw new Error("write post: form did not submit");
  await settle(page);
  return title;
}
export async function confirmDialog(page) {
  const dialog = page.getByRole("alertdialog").or(page.getByRole("dialog")).first();
  if (!(await has(dialog, 3000))) throw new Error("no confirm dialog");
  await dialog.getByRole("button", { name: /confirm|delete|remove|leave|block|yes/i }).last().click();
  await dialog.waitFor({ state: "hidden", timeout: 3000 }).catch(() => {});
  await quiet(page, 200);
}
