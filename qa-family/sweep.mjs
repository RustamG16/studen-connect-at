// Every route at four sizes: screenshot plus layout, console, upload, claim-text and reduced-motion checks.
// node qa-family/sweep.mjs [baseURL] [--route=] [--size=]
import { mkdirSync } from "node:fs";
import path from "node:path";
import * as L from "./lib.mjs";
const { go, has, settle, limit, shut } = L;

const PUBLIC = ["/", "/services", "/bonuses", "/flats", "/flats/sample-f01", "/feed", "/roommates", "/for-realtors", "/for-universities", "/legal-help", "/how-it-works", "/faq", "/contact", "/legal", "/login", "/signup", "/forgot-password", "/no-such-page"];
const PRIVATE = ["/dashboard", "/dashboard/bonuses", "/dashboard/flats", "/dashboard/services", "/dashboard/checklist", "/dashboard/help", "/dashboard/settings", "/dashboard/roommates/profile", "/dashboard/roommates", "/dashboard/roommates/matches", "/dashboard/roommates/group", "/realtor", "/realtor/flats/new", "/realtor/posts", "/realtor/posts/new", "/realtor/flats/:id/edit", "/realtor/posts/:id/edit"];
const SIZES = [[1265, 600], [1440, 780], [1905, 950], [390, 844]];
const BANNED = /completely free|5,000\+|1,200\+|2,400\+|8,640|95% match/i;

mkdirSync(L.SHOTS, { recursive: true });
let browser;
const failures = [];
const fail = (size, route, reason) => { failures.push({ size, route, reason: reason.slice(0, 120) }); console.log(`FAIL ${size} ${route} - ${reason}`); };

/** A signed-in state that owns one flat and one post, so the edit routes exist. */
async function seeded(browser, viewport) {
  const ids = {};
  let state, context;
  try {
    await limit((async () => {
    let page;
    ({ context, page } = await L.open(browser, viewport));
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
    })(), 150000, "test data setup");
  } catch (e) {
    fail(`${viewport.width}x${viewport.height}`, "(setup)", e.message.split("\n")[0]);
  }
  await shut(context);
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

const wanted = (route) => L.wantRoute(route);
const WIZARD = "/dashboard/roommates/profile";
let passed = 0;

async function visit(size, viewport, route) {
  const { state, ids } = PRIVATE.includes(route) ? await seed(size, viewport) : { ids: {} };
  if (PRIVATE.includes(route) && !state) return fail(size, route, "no signed-in state");
  const name = route.replace(/^\//, "").replace(/[/:]+/g, "_") || "home";
  let target = route;
  if (route.includes(":id")) {
    target = ids[route.split("/")[2]];
    if (!target) return fail(size, route, "no own item to edit");
  }
  const before = failures.length;
  /* A stalled browser says nothing about the page: that visit is run once more, in a fresh browser. */
  for (let attempt = 1; attempt <= 2; attempt++) {
    const errors = [];
    let context, stalled = false;
    try {
      await limit((async () => {
        let page;
        ({ context, page } = await L.open(await browserFor(size), viewport, { state, errors }));
        await go(page, target);
        if (L.pathOf(page) !== target) fail(size, target, `landed on ${L.rel(page)}`);
        await check(page, errors, size, target, name);
      })(), 60000, "visit");
    } catch (e) {
      stalled = /timed out|Timeout \d+ms|closed|crashed/i.test(e.message);
      if (stalled && attempt === 1) console.log(`stalled, running again: ${size} ${target} - ${e.message.split("\n")[0]}`);
      else fail(size, target, e.message.split("\n")[0]);
    }
    await shut(context);
    if (!stalled) break;
    if (attempt === 1) drop(size);
  }
  if (!failures.slice(before).some((f) => f.size === size && f.route === target)) passed++;
  console.log(`done ${size} ${target}`);
}

/* Profile wizard: only the first (photo) step may hold a file input. */
async function wizard(size, viewport) {
  const { state } = await seed(size, viewport);
  if (!state) return fail(size, WIZARD, "no signed-in state");
  let bad = false, context;
  try {
    await limit((async () => {
      let page;
      ({ context, page } = await L.open(await browserFor(size), viewport, { state }));
      await go(page, WIZARD);
      await L.createProfile(page, async (i) => {
        if (i > 1 && (await page.locator("main input[type=file]").count())) { bad = true; fail(size, WIZARD, `file input on step ${i}`); }
      });
    })(), 120000, "profile wizard");
    if (!bad) passed++;
  } catch (e) {
    fail(size, WIZARD, e.message.split("\n")[0]);
  }
  await shut(context);
  console.log(`done ${size} ${WIZARD} steps`);
}

/* The brand loader: shows the name, moves normally, stands still with reduced motion, then goes away. */
async function loader(viewport, size, reducedMotion) {
  let context;
  try {
    await limit((async () => {
    let page;
    ({ context, page } = await L.open(await browserFor(size), viewport, { reducedMotion, loader: true }));
    /* In this test only, the loader's 1.4 s timer is stretched, so a busy machine cannot miss it. */
    await context.addInitScript(() => {
      const later = window.setTimeout.bind(window);
      window.setTimeout = (fn, ms, ...rest) => later(fn, ms === 1400 ? 6000 : ms, ...rest);
    });
    await page.goto(L.BASE + "/", { waitUntil: "commit" });
    const status = page.getByRole("status", { name: /loading/i });
    const art = status.locator("svg").first();
    if (!(await has(art, 30000))) throw new Error(`loader not found (${reducedMotion})`);
    if (!/Care4Students/.test(await status.innerText())) throw new Error("loader does not show the name Care4Students");
    await page.waitForTimeout(150);
    const a = await art.innerHTML();
    /* Still: unchanged after a while. Moving: changes within a few seconds. */
    if (reducedMotion === "reduce") await page.waitForTimeout(600);
    else await L.until(async () => (await art.innerHTML()) !== a, 3000);
    const b = await art.innerHTML();
    if (reducedMotion === "reduce" && a !== b) throw new Error("loader moves with prefers-reduced-motion");
    if (reducedMotion === "no-preference" && a === b) throw new Error("loader does not move without reduced motion");
    if (reducedMotion === "reduce") await page.screenshot({ path: path.join(L.SHOTS, `sweep-${size}-loader-still.png`) });
    await status.waitFor({ state: "hidden", timeout: 15000 });
    await settle(page);
    })(), 90000, "loader test");
    passed++;
  } catch (e) {
    fail(size, "/", `loader check: ${e.message.split("\n")[0]}`);
  }
  await shut(context);
}

/* One browser per size (a single long-lived one ran out of memory), opened when first needed and closed with its last check. */
const sizes = SIZES.map(([width, height]) => ({ width, height })).filter(L.wantSize);
const publicRoutes = PUBLIC.filter(wanted);
const privateRoutes = PRIVATE.filter(wanted);
const browsers = new Map(), seeds = new Map(), left = new Map();
function browserFor(size) {
  if (!browsers.has(size)) browsers.set(size, L.launch());
  return browsers.get(size);
}
function drop(size) {
  const old = browsers.get(size);
  browsers.delete(size);
  old?.then((b) => shut(b), () => {});
}
function seed(size, viewport) {
  if (!seeds.has(size)) seeds.set(size, browserFor(size).then((b) => seeded(b, viewport)).catch((e) => { fail(size, "(setup)", e.message.split("\n")[0]); return { ids: {} }; }));
  return seeds.get(size);
}
const tasks = sizes.flatMap((viewport) => {
  const size = `${viewport.width}x${viewport.height}`;
  const own = [
    /* The loader lasts 1.4 s, so its test runs first. */
    ...(wanted("/") ? ["reduce", "no-preference"].map((motion) => () => loader(viewport, size, motion)) : []),
    ...[...publicRoutes, ...privateRoutes].map((route) => () => visit(size, viewport, route)),
    ...(wanted(WIZARD) ? [() => wizard(size, viewport)] : []),
  ];
  left.set(size, own.length);
  return own.map((run) => async () => {
    try { await run(); }
    catch (e) { fail(size, "(check)", e.message.split("\n")[0]); }
    left.set(size, left.get(size) - 1);
    if (!left.get(size)) drop(size);
  });
});
await L.pool(tasks);
console.log(`\n${passed} passed, ${failures.length} failures; screenshots in ${L.SHOTS}`);
if (failures.length) console.table(failures);
L.finish(passed, failures.length);
