// Every route at four sizes: screenshot plus layout, console, upload, claim-text and reduced-motion checks.
// node qa-family/sweep.mjs [baseURL]
import { mkdirSync } from "node:fs";
import path from "node:path";
import * as L from "./lib.mjs";
const { go, has, settle } = L;

const PUBLIC = ["/", "/services", "/bonuses", "/flats", "/flats/sample-f01", "/feed", "/roommates", "/for-realtors", "/for-universities", "/legal-help", "/how-it-works", "/faq", "/contact", "/legal", "/login", "/signup", "/forgot-password", "/no-such-page"];
const PRIVATE = ["/dashboard", "/dashboard/bonuses", "/dashboard/flats", "/dashboard/services", "/dashboard/checklist", "/dashboard/help", "/dashboard/settings", "/dashboard/roommates/profile", "/dashboard/roommates", "/dashboard/roommates/matches", "/dashboard/roommates/group", "/realtor", "/realtor/flats/new", "/realtor/posts", "/realtor/posts/new", "/realtor/flats/:id/edit", "/realtor/posts/:id/edit"];
const SIZES = [[1265, 600], [1440, 780], [1905, 950], [390, 844]];
const BANNED = /completely free|5,000\+|1,200\+|2,400\+|8,640|95% match/i;

mkdirSync(L.SHOTS, { recursive: true });
let browser;
const failures = [];
const fail = (size, route, reason) => { failures.push({ size, route, reason: reason.slice(0, 120) }); console.log(`FAIL ${size} ${route} - ${reason}`); };

/** A signed-in state that owns one flat and one post, so the edit routes exist. */
async function seeded(viewport) {
  const { context, page } = await L.open(browser, viewport);
  const ids = {};
  let state;
  try {
    await L.signUp(page);
    state = await context.storageState();
    for (const kind of ["flats", "posts"]) {
      if (kind === "flats") await L.publishFlat(page); else await L.writePost(page, null);
      await go(page, kind === "flats" ? "/realtor" : "/realtor/posts");
      const href = await page.locator(`a[href*="/realtor/${kind}/"][href$="/edit"]`).first().getAttribute("href", { timeout: 3000 }).catch(() => null);
      if (href) ids[kind] = href.match(/\/realtor\/.*$/)[0];
      else {
        await L.click(page, /^edit\b/i, page.locator("main"));
        ids[kind] = L.pathOf(page);
      }
    }
    state = await context.storageState();
  } catch (e) {
    fail(`${viewport.width}x${viewport.height}`, "(setup)", e.message.split("\n")[0]);
  }
  await context.close();
  return { state, ids };
}

async function check(page, errors, size, route, name) {
  // scroll through so reveal-on-scroll content is in the screenshot
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(L.SHOTS, `sweep-${size}-${name}.png`), fullPage: true });
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 1) fail(size, route, `horizontal scroll of ${over}px`);
  const hit = (await page.locator("body").innerText()).match(BANNED);
  if (hit) fail(size, route, `banned text "${hit[0]}"`);
  const files = await page.locator("input[type=file]").count();
  /* Pictures only, and only in two places: the profile photo and the photos of a realtor's flat. No documents. */
  const photoRoute = route === "/dashboard/roommates/profile" || /^\/realtor\/flats\/(new|[^/]+\/edit)$/.test(route);
  if (files && !photoRoute) fail(size, route, "input[type=file] outside the two photo fields");
  if (await page.locator('input[type=file]:not([accept="image/*"])').count()) fail(size, route, "file input that takes more than images");
  for (const e of errors.splice(0)) fail(size, route, `console: ${e.text}`);
}

// One browser per size: in a single long-lived one the renderer ran out of memory at the last size.
for (const [width, height] of SIZES.filter(([w]) => !process.env.QA_WIDTH || `${w}` === process.env.QA_WIDTH)) {
  await browser?.close();
  browser = await L.launch();
  const viewport = { width, height };
  const size = `${width}x${height}`;
  const { state, ids } = await seeded(viewport);
  for (const [routes, st] of [[PUBLIC, undefined], [PRIVATE, state]]) {
    if (routes === PRIVATE && !st) continue;
    const errors = [];
    const { context, page } = await L.open(browser, viewport, { state: st, errors });
    for (let route of routes) {
      const name = route.replace(/^\//, "").replace(/[/:]+/g, "_") || "home";
      if (route.includes(":id")) {
        const real = ids[route.split("/")[2]];
        if (!real) { fail(size, route, "no own item to edit"); continue; }
        route = real;
      }
      try {
        await go(page, route);
        if (L.pathOf(page) !== route) fail(size, route, `landed on ${L.rel(page)}`);
        await check(page, errors, size, route, name);
        console.log(`done ${size} ${route}`);
      } catch (e) {
        fail(size, route, e.message.split("\n")[0]);
      }
    }
    // profile wizard: only the first (photo) step may hold a file input
    if (routes === PRIVATE) {
      try {
        await go(page, "/dashboard/roommates/profile");
        await L.createProfile(page, async (i) => {
          if (i > 1 && (await page.locator("main input[type=file]").count())) fail(size, "/dashboard/roommates/profile", `file input on step ${i}`);
        });
      } catch (e) {
        fail(size, "/dashboard/roommates/profile", e.message.split("\n")[0]);
      }
    }
    await context.close();
  }

  // loader: moving normally, still with reduced motion
  for (const reducedMotion of ["reduce", "no-preference"]) {
    const { context, page } = await L.open(browser, viewport, { reducedMotion });
    await page.goto(L.BASE + "/", { waitUntil: "commit" });
    const art = page.getByRole("status", { name: /loading/i }).locator("svg").first();
    if (!(await has(art, 5000))) fail(size, "/", `loader not found (${reducedMotion})`);
    else {
      try {
        await page.waitForTimeout(150);
        const a = await art.innerHTML();
        await page.waitForTimeout(400);
        const b = await art.innerHTML();
        if (reducedMotion === "reduce" && a !== b) fail(size, "/", "loader moves with prefers-reduced-motion");
        if (reducedMotion === "no-preference" && a === b) fail(size, "/", "loader does not move without reduced motion");
        if (reducedMotion === "reduce") await page.screenshot({ path: path.join(L.SHOTS, `sweep-${size}-loader-still.png`) });
        await settle(page);
      } catch (e) {
        fail(size, "/", `loader check: ${e.message.split("\n")[0]}`);
      }
    }
    await context.close();
  }
}
await browser.close();
console.log(`\n${failures.length} failures; screenshots in ${L.SHOTS}`);
if (failures.length) console.table(failures);
process.exit(failures.length ? 1 : 0);
