// Shared helpers for buttons.mjs, journeys.mjs and sweep.mjs.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

export const BASE = (process.argv[2] || "http://localhost:8080").replace(/\/+$/, "");
export const DIR = path.dirname(fileURLToPath(import.meta.url));
export const SHOTS = path.join(DIR, "shots");
export const DESKTOP = { width: 1440, height: 780 };
export const PHONE = { width: 390, height: 844 };
const PREFIX = new URL(BASE + "/").pathname.replace(/\/$/, "");

/** Bundled Chromium if installed, else the machine's Chrome or Edge. */
export const launch = () => chromium.launch().catch(() => chromium.launch({ channel: "chrome" })).catch(() => chromium.launch({ channel: "msedge" }));
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** New context + page. Console errors land in `errors` as {route, text}. Supabase is blocked: tests are on-device only. */
export async function open(browser, viewport, { state, errors = [], reducedMotion = "no-preference" } = {}) {
  const context = await browser.newContext({ viewport, storageState: state, reducedMotion, hasTouch: false });
  await context.route(/\.supabase\.co\//, (route) => {
    errors.push({ route: "(network)", text: "Supabase request blocked: run the server without VITE_SUPABASE_* keys" });
    return route.abort();
  });
  context.setDefaultTimeout(6000);
  const page = await context.newPage();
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

export async function settle(page) {
  await page.getByRole("status", { name: /loading/i }).waitFor({ state: "hidden", timeout: 10000 }).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await page.locator("h1, main, #main").first().waitFor({ timeout: 6000 }).catch(() => {});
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
  await page.waitForTimeout(250);
  return c;
}
export async function expectPath(page, expected, timeout = 6000) {
  const ok = (p) => (expected instanceof RegExp ? expected.test(p) : p === expected);
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (ok(expected instanceof RegExp ? rel(page) : pathOf(page))) return;
    await sleep(100);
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
  if (await has(name, 800)) await name.fill("Test Student");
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
  await context.close();
  return state;
}
/** The menu as the user sees it: opens the burger on a phone. */
export async function menu(page) {
  const burger = page.getByRole("button", { name: /open menu/i });
  if (await has(burger, 800)) await burger.click();
  return page.locator("header").first();
}
export async function switchRole(page, role) {
  const re = role === "realtor" ? /^realtor$/i : /^student$/i;
  let group = page.getByRole("group", { name: /view as/i }).filter({ visible: true }).first();
  if (!(await has(group, 800))) {
    await menu(page);
    group = page.getByRole("group", { name: /view as/i }).filter({ visible: true }).first();
  }
  if (await has(group, 2000)) await group.getByRole("button", { name: re }).click();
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
  if (await has(adult, 500)) await adult.check();
}
/** Six-step roommate profile, no photo. `onStep(i)` runs before each step is left. */
export async function createProfile(page, onStep) {
  if (pathOf(page) !== "/dashboard/roommates/profile") await go(page, "/dashboard/roommates/profile");
  for (let i = 1; i <= 10; i++) {
    await tickAdult(page);
    await fillForm(page);
    const city = control(page.locator("main"), /^klagenfurt$/i, ["radio", "button"]);
    if (await has(city, 300)) await city.click();
    if (onStep) await onStep(i);
    const finish = control(page, /^finish|save (my )?profile|^done$/i, ["button"]);
    if (await has(finish, 400)) {
      await finish.click();
      await expectPath(page, "/dashboard/roommates");
      await settle(page);
      return i;
    }
    const next = control(page, /^(next|continue)\b/i, ["button"]);
    if (await has(next, 400)) await next.click();
    else await click(page, /^skip\b/i, page, ["button"]);
    await page.waitForTimeout(250);
  }
  throw new Error("profile: no Finish button after 10 steps");
}
export const likeBtn = (page) => control(page, /^like\b/i, ["button"]);
export const passBtn = (page) => control(page, /^pass\b/i, ["button"]);
export const matchScreen = (page) => control(page, /keep swiping/i, ["button", "link"]);
export async function likeUntilMatch(page, useKeys = false) {
  for (let i = 0; i < 12; i++) {
    if (await has(matchScreen(page), 900)) return;
    if (useKeys) await page.keyboard.press("ArrowRight");
    else await (await need(page, /^like\b/i, ["button"])).click();
    await page.waitForTimeout(500);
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
  if (await has(cls, 300)) await cls.click();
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
  await page.waitForTimeout(400);
}
