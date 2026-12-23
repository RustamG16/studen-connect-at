// Keyboard only, reduced motion and GSAP motion checks. node qa-family/a11y.mjs [baseURL]
import * as L from "./lib.mjs";
const { go, has, settle } = L;
const bad = [];
const ok = (cond, what) => { console.log(`${cond ? "PASS" : "FAIL"} ${what}`); if (!cond) bad.push(what); };
const browser = await L.launch();

/** Tabs through the page; every stop must be on screen and look different from its unfocused state. */
async function tabThrough(page, label, max = 220) {
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
  const seen = new Set();
  const invisible = [];
  let stops = 0;
  for (let i = 0; i < max; i++) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(60);
    const r = await page.evaluate(async () => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      if (!el.dataset.qaId) el.dataset.qaId = String(Math.random());
      const styles = (n) => { if (!n) return ""; const c = getComputedStyle(n); return [c.outlineStyle, c.outlineWidth, c.boxShadow, c.borderColor, c.backgroundColor, c.textDecorationLine].join("|"); };
      const snap = () => [styles(el), styles(el.parentElement), styles(el.closest("label"))].join("#");
      const c = getComputedStyle(el);
      const on = snap();
      const outline = c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0;
      el.blur();
      await new Promise((r) => setTimeout(r, 250));
      const off = snap();
      el.focus({ focusVisible: true });
      const box = el.getBoundingClientRect();
      return { id: el.dataset.qaId, name: `${el.tagName.toLowerCase()} ${(el.getAttribute("aria-label") || el.textContent || el.getAttribute("type") || "").trim().slice(0, 30)}`, visible: outline || on !== off, size: box.width > 0 && box.height > 0 };
    });
    if (!r) continue;
    if (seen.has(r.id)) break;
    seen.add(r.id);
    stops++;
    if (!r.visible || !r.size) invisible.push(r.name);
  }
  ok(stops > 3 && !invisible.length, `${label}: ${stops} tab stops${invisible.length ? `, no visible focus on: ${[...new Set(invisible)].join("; ")}` : ", focus visible on all"}`);
}

/** Opens a dialog by keyboard; checks trap, Escape and focus return. */
async function dialog(page, label, name, scope = page.locator("main")) {
  const trigger = scope.getByRole("button", { name }).filter({ visible: true }).first();
  if (!(await has(trigger))) return ok(false, `${label}: trigger not found`);
  await trigger.focus();
  await page.keyboard.press("Enter");
  const box = page.locator('[role="dialog"], [role="alertdialog"]').first();
  if (!(await has(box))) return ok(false, `${label}: dialog did not open from the keyboard`);
  let trapped = true;
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press(i < 8 ? "Tab" : "Shift+Tab");
    if (!(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"],[role="alertdialog"]')))) trapped = false;
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  const closed = !(await box.isVisible().catch(() => false));
  const back = await trigger.evaluate((e) => e === document.activeElement).catch(() => false);
  ok(trapped && closed && back, `${label}: trap ${trapped}, Escape closes ${closed}, focus returns ${back}`);
}

for (const viewport of [L.DESKTOP]) {
  const { context, page } = await L.open(browser, viewport);
  for (const r of ["/", "/services", "/bonuses", "/flats", "/flats/sample-f01", "/login"]) { await go(page, r); await page.waitForTimeout(900); await tabThrough(page, `keyboard ${r}`); }
  await L.signUp(page);
  await L.createProfile(page);
  for (const r of ["/dashboard", "/dashboard/roommates", "/dashboard/roommates/profile", "/realtor/flats/new"]) {
    if (r.startsWith("/realtor")) { await go(page, "/how-it-works"); await L.switchRole(page, "realtor"); }
    await go(page, r);
    await page.waitForTimeout(900);
    await tabThrough(page, `keyboard ${r}`);
  }
  await go(page, "/how-it-works");
  await L.switchRole(page, "student");
  await go(page, "/flats/sample-f01");
  await dialog(page, "report dialog", /^report/i);
  await go(page, "/dashboard/roommates");
  await page.waitForTimeout(800);
  await dialog(page, "block dialog", /^block/i);
  const who = () => page.locator("[data-top]").innerText();
  await page.evaluate(() => document.activeElement?.blur());
  const first = await who();
  await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(800);
  const second = await who();
  await page.keyboard.press("z"); await page.waitForTimeout(800);
  ok(first !== second && (await who()) === first, "swipe deck: left passes, Z brings the card back");
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(1500);
  const match = page.getByRole("dialog");
  ok(await has(match), "swipe deck: right likes, match dialog opens");
  let trapped = true;
  for (let i = 0; i < 8; i++) { await page.keyboard.press("Tab"); if (!(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')))) trapped = false; }
  await page.keyboard.press("Escape"); await page.waitForTimeout(600);
  const where = await page.evaluate(() => document.activeElement === document.body ? "body" : document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.slice(0, 30));
  ok(trapped && !(await match.isVisible().catch(() => false)) && where !== "body", `match dialog: trap ${trapped}, Escape closes, focus lands on "${where}"`);
  await context.close();
}
{
  const { context, page } = await L.open(browser, L.PHONE);
  await go(page, "/how-it-works");
  // The phone menu is a disclosure, not a modal: it opens by Enter, Tab enters it, Escape closes it and focus returns.
  const burger = page.getByRole("button", { name: /open menu/i });
  await burger.focus();
  await page.keyboard.press("Enter");
  const panel = page.locator("#mobile-menu");
  const opened = await has(panel);
  await page.keyboard.press("Tab");
  const inside = await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu"));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const back = await burger.evaluate((e) => e === document.activeElement).catch(() => false);
  ok(opened && inside && !(await panel.isVisible()) && back, `phone menu: opens ${opened}, Tab enters ${inside}, Escape closes, focus returns ${back}`);
  await context.close();
}

/* GSAP motion: transforms change over time when motion is on, never with reduced motion. */
for (const reducedMotion of ["no-preference", "reduce"]) {
  const on = reducedMotion === "no-preference";
  const { context, page, errors } = await L.open(browser, L.DESKTOP, { reducedMotion });
  const moved = () => page.evaluate(() => [...document.querySelectorAll("main *")].filter((e) => e.style.transform && e.style.transform !== "none" || e.style.translate && e.style.translate !== "none" || (e.style.opacity && +e.style.opacity < 1)).length);
  await go(page, "/");
  await page.waitForTimeout(150);
  const entering = await moved();
  await page.waitForTimeout(1800);
  ok(on ? entering > 0 : entering === 0, `${reducedMotion}: home entrance/reveal styles (${entering})`);
  const section = page.locator("main section.z-10").first();
  const y = () => section.evaluate((e) => getComputedStyle(e).transform);
  const before = await y();
  await section.scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 500); await page.waitForTimeout(1500);
  const after = await y();
  ok(on ? before !== after : before === "none" && after === "none", `${reducedMotion}: stacked section slides (${before} -> ${after})`);
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1200);
  const btn = page.getByRole("link", { name: /find a flat/i }).first();
  const b = await btn.boundingBox();
  await page.mouse.move(b.x + 5, b.y + 5, { steps: 5 }); await page.waitForTimeout(600);
  const pulled = await btn.evaluate((e) => e.parentElement.style.transform || e.parentElement.style.translate);
  ok(on ? !!pulled : !pulled, `${reducedMotion}: magnetic button (${pulled || "still"})`);
  const videos = await page.locator("video").count();
  ok(on ? videos > 0 : videos === 0, `${reducedMotion}: ${videos} autoplaying clips on home`);
  await go(page, "/flats"); await page.waitForTimeout(1200);
  await page.locator("main select").first().selectOption("Graz"); await page.waitForTimeout(80);
  const flip = await page.evaluate(() => [...document.querySelectorAll("[data-flip-id]")].filter((e) => e.style.transform && e.style.transform !== "none" || e.style.translate && e.style.translate !== "none" || e.style.opacity && +e.style.opacity < 1).length);
  ok(on ? flip > 0 : flip === 0, `${reducedMotion}: Flip on flat filters (${flip} cards moving)`);
  await L.signUp(page);
  await go(page, "/bonuses");
  await page.getByRole("button", { name: /add to (my )?dashboard/i }).first().click(); await page.waitForTimeout(500);
  await go(page, "/dashboard/bonuses"); await page.waitForTimeout(900);
  await page.getByRole("button", { name: /mark done/i }).first().click(); await page.waitForTimeout(90);
  const pop = await page.evaluate(() => [...document.querySelectorAll("[data-done-item]")].filter((e) => e.style.opacity || e.style.transform || e.style.scale).length);
  ok(on ? pop > 0 : pop === 0, `${reducedMotion}: tracker tick pops (${pop})`);
  await L.createProfile(page);
  await page.waitForTimeout(800);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(on ? 650 : 400);
  const dialogBox = page.getByRole("dialog");
  if (await has(dialogBox)) {
    const clips = await dialogBox.locator("video").count();
    ok(clips === 0, `${reducedMotion}: match screen shows the still picture, clips ${clips}`);
    await page.keyboard.press("Escape");
  } else ok(false, `${reducedMotion}: no match screen`);
  await page.waitForTimeout(500);
  const card = page.locator("[data-top]");
  const c = await card.boundingBox();
  await page.mouse.move(c.x + c.width / 2, c.y + 150); await page.mouse.down(); await page.mouse.move(c.x + c.width / 2 - 90, c.y + 150, { steps: 8 });
  const tilt = await card.evaluate((e) => ({ t: e.style.transform || e.style.rotate, stamp: e.querySelector("[data-pass]").style.opacity }));
  await page.mouse.up();
  ok(!!tilt.t && +tilt.stamp > 0, `${reducedMotion}: drag follows the pointer with stamp (usable)`);
  ok(!errors.length, `${reducedMotion}: console ${errors.length ? errors[0].text : "clean"}`);
  await context.close();
}
await browser.close();
console.log(`\n${bad.length} failures`);
process.exit(bad.length ? 1 : 0);
