// Student, realtor and flats-filter journeys start to end with a screenshot per step. node qa-family/journeys.mjs [baseURL] [--route=] [--size=]; the six journeys run side by side.
import { mkdirSync } from "node:fs";
import path from "node:path";
import * as L from "./lib.mjs";
const { go, click, need, has, swiped, expectPath, expectText, settle } = L;

mkdirSync(L.SHOTS, { recursive: true });
const browser = await L.launch();
const summary = [];

const journeys = [];
function journey(name, viewport, steps) {
  if (L.wantSize(viewport) && L.wantRoute(name, ...steps.map((s) => s[1]))) journeys.push(() => walk(name, viewport, steps));
}
async function walk(name, viewport, steps) {
  const errors = [];
  const { context, page } = await L.open(browser, viewport, { errors });
  const data = {};
  let i = 0, broken = false;
  for (const [label, run] of steps) {
    i++;
    if (broken) { summary.push({ journey: name, step: label, status: "SKIP", reason: "earlier step failed" }); continue; }
    let status = "PASS", reason = "ok";
    try { await run(page, data); }
    catch (e) { status = "FAIL"; reason = `${e.message.split("\n")[0]} (at ${L.rel(page)})`; broken = true; }
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(L.SHOTS, `${name}-${String(i).padStart(2, "0")}-${label.replace(/\W+/g, "-")}.png`) }).catch(() => {});
    summary.push({ journey: name, step: label, status, reason });
    console.log(`${status} ${name} ${i} ${label} - ${reason}`);
  }
  for (const e of errors) summary.push({ journey: name, step: `console ${e.route}`, status: "FAIL", reason: e.text });
  await context.close();
}

const main = (p) => p.locator("main, #main").first();

/* Regression: after a filter or sort, result cards once stayed at opacity 0 (scroll reveal with stale positions). */
const badCards = (p, onScreenOnly) => p.evaluate((onScreenOnly) => [...document.querySelectorAll("main [data-flip-id]")].flatMap((card) => {
  const box = card.getBoundingClientRect();
  if (onScreenOnly && (box.bottom <= 0 || box.top >= innerHeight)) return [];
  let opacity = 1, hidden = false;
  for (let el = card; el; el = el.parentElement) {
    const style = getComputedStyle(el);
    opacity *= +style.opacity;
    hidden ||= style.display === "none" || style.visibility === "hidden";
  }
  return opacity < 0.999 || hidden || box.width < 1 || box.height < 1 ? [`${card.dataset.flipId} opacity ${opacity.toFixed(2)} box ${Math.round(box.width)}x${Math.round(box.height)}`] : [];
}), onScreenOnly);
/* First what is on screen without touching the scroll position, then every card once it has been scrolled to. */
async function cardsShown(p, { empty = false } = {}) {
  await p.waitForTimeout(2000);
  const count = await p.locator("main [data-flip-id]").count();
  if (empty ? count : !count) throw new Error(`${count} result cards, expected ${empty ? "none" : "some"}`);
  const fail = (bad, when) => { if (bad.length) throw new Error(`${when}: ${bad.length} of ${count} cards not visible: ${bad[0]}`); };
  fail(await badCards(p, true), "on screen after 2 s");
  for (const card of await p.locator("main [data-flip-id]").all()) { await card.scrollIntoViewIfNeeded(); await p.waitForTimeout(100); }
  await p.waitForTimeout(800);
  fail(await badCards(p, false), "after scrolling to each");
  await p.evaluate(() => scrollTo(0, 0));
}
/* Phone: chips behind the Filters button. Wider: selects. */
async function pickCity(p, city) {
  if (p.viewportSize().width >= 768) return main(p).getByRole("combobox", { name: /^city/i }).selectOption(city);
  const chip = main(p).getByRole("group", { name: /^city$/i }).getByRole("button", { name: city });
  if (!(await chip.isVisible())) await click(p, /^filters/i, main(p), ["button"]);
  await chip.click();
}
async function pickSort(p, value) {
  const sort = main(p).getByRole("combobox", { name: /^sort/i });
  if (!(await sort.isVisible())) await click(p, /^filters/i, main(p), ["button"]);
  await sort.selectOption(value);
}
const search = (p, text) => main(p).getByRole("searchbox").fill(text);
for (const viewport of [L.DESKTOP, L.PHONE]) {
  const w = viewport.width;
  journey(`student-${w}`, viewport, [
    ["sign up", (p) => L.signUp(p)],
    ["roommate profile 6 steps no photo", async (p) => {
      const steps = await L.createProfile(p, (i) => p.screenshot({ path: path.join(L.SHOTS, `student-${w}-profile-step${i}.png`) }));
      if (steps !== 6) throw new Error(`profile has ${steps} steps, expected 6`);
    }],
    ["swipe with buttons", async (p) => {
      const pass = await need(p, /^pass\b/i, ["button"]);
      await swiped(p, () => pass.click());
    }],
    ["undo once", async (p) => {
      const before = await main(p).innerText();
      await swiped(p, () => click(p, /^undo/i, main(p), ["button"]));
      if ((await main(p).innerText()) === before) throw new Error("undo changed nothing");
    }],
    ["swipe with keyboard", async (p) => {
      const before = await main(p).innerText();
      await swiped(p, () => p.keyboard.press("ArrowLeft"));
      if ((await main(p).innerText()) === before) throw new Error("ArrowLeft changed nothing");
    }],
    ["swipe by drag, then keyboard undo", async (p) => {
      const card = p.locator("[data-top]").first();
      const box = await card.boundingBox();
      if (!box) throw new Error("no swipe card to drag");
      const before = await card.innerText();
      const x = box.x + box.width / 2, y = box.y + Math.min(box.height / 2, 200);
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x - 320, y, { steps: 12 });
      await p.screenshot({ path: path.join(L.SHOTS, `student-${w}-drag-tilt.png`) });
      await swiped(p, () => p.mouse.up());
      if ((await card.innerText()) === before) throw new Error("drag changed nothing");
      await swiped(p, () => p.keyboard.press("z"));
      if ((await card.innerText()) !== before) throw new Error("Z did not bring the card back");
    }],
    ["reach a match", (p) => L.likeUntilMatch(p, true)],
    ["add to group", async (p) => {
      await click(p, /add (\w+ )?to (my |the )?group/i);
      await go(p, "/dashboard/roommates/group");
      await need(p, /see flats/i);
    }],
    ["flats for our group", async (p) => {
      await click(p, /see flats/i, main(p));
      await expectPath(p, /^\/flats\?(?=.*budget=\d+)(?=.*rooms=\d+)/);
      await settle(p);
    }],
  ]);

  const stamp = `${Date.now()}`.slice(-6);
  journey(`realtor-${w}`, viewport, [
    ["sign up", (p) => L.signUp(p)],
    ["switch to realtor", async (p) => { await go(p, "/how-it-works"); await L.switchRole(p, "realtor"); }],
    ["publish flat with energy details", async (p, d) => { d.flat = await L.publishFlat(p, `QA journey flat ${stamp}`); }],
    ["write linked post", async (p, d) => { d.post = await L.writePost(p, d.flat, `QA journey post ${stamp}`); }],
    ["switch to student", (p) => L.switchRole(p, "student")],
    ["flat on flats board", async (p, d) => { await go(p, "/flats"); await expectText(p, d.flat); }],
    ["post on feed", async (p, d) => {
      await go(p, "/feed");
      await expectText(p, d.post);
      const link = main(p).getByRole("link", { name: new RegExp(d.flat) }).first();
      if (!(await has(link))) throw new Error("post does not link to the flat");
      await link.click();
      await expectPath(p, /^\/flats\/[^/?]+/);
      await expectText(p, d.flat);
    }],
  ]);
  /* Every step loads the page anew and does not scroll before the change: a card that was once scrolled into view
     stays visible, which would hide the bug. */
  const change = (from, act, options) => async (p) => {
    await go(p, from);
    await act(p);
    await cardsShown(p, options);
  };
  journey(`flats-filters-${w}`, viewport, [
    ["cards on load", change("/flats", async () => {})],
    ["filter by city", change("/flats", async (p) => { await pickCity(p, "Graz"); await expectPath(p, /city=Graz/); })],
    ["change sort", change("/flats", async (p) => { await pickSort(p, "rent-asc"); await expectPath(p, /sort=rent-asc/); })],
    ["clear filters", change("/flats?city=Graz", (p) => click(p, /^clear filters/i, main(p), ["button"]))],
    ["type a search", change("/flats", async (p) => { await search(p, "Graz"); await expectPath(p, /q=Graz/); })],
    ["sort the search", change("/flats?q=a", (p) => pickSort(p, "rent-desc"))],
    ["search with no result", change("/flats", (p) => search(p, "zzzz"), { empty: true })],
    ["clear the search", change("/flats?q=zzzz", (p) => search(p, ""))],
  ]);
}
await L.pool(journeys);
await browser.close();
const failed = summary.filter((r) => r.status === "FAIL");
const passed = summary.filter((r) => r.status === "PASS").length;
console.log(`\nPASS ${passed}  FAIL ${failed.length}  screenshots in ${L.SHOTS}`);
if (failed.length) console.table(failed.map((r) => ({ ...r, reason: r.reason.slice(0, 100) })));
L.finish(passed, failed.length);
