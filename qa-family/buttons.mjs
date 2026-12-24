// Walks PLAN.md section 10: every page route and every button row. node qa-family/buttons.mjs [baseURL] [--route=] [--size=]
import * as L from "./lib.mjs";
const { go, click, control, need, has, peek, quiet, until, swiped, expectPath, expectText, expectMailto, expectExternal, settle } = L;

const results = [];
const consoleErrors = [];
const SKIP = (why) => Object.assign(new Error(why), { skip: true });
const main = (p) => p.locator("main, #main").first();
const nav = async (p, name, path, from = "/how-it-works") => {
  await go(p, from);
  await click(p, name, await L.menu(p), ["link", "button"]);
  await expectPath(p, path);
};
const from = async (p, route, name, path, scope) => {
  await go(p, route);
  await click(p, name, scope ? scope(p) : main(p), ["link", "button"]);
  await expectPath(p, path);
};
/** Runs every sub-check, then reports all problems of the row at once. */
const all = async (...checks) => {
  const bad = [];
  for (const c of checks) await c().catch((e) => bad.push(e.message.split("\n")[0]));
  if (bad.length) throw new Error(bad.join(" | "));
};

/* Report opens a draft in the visitor's own email app; the address is read, never opened. */
const report = async (p) => {
  await click(p, /^report/i, main(p), ["button"]);
  const href = await expectMailto(p, /open the email/i, p.getByRole("dialog"));
  if (!/^mailto:[^?]+@[^?]+\?subject=Report/.test(href)) throw new Error(`report draft is ${href.slice(0, 80)}`);
  await p.keyboard.press("Escape");
  await p.getByRole("dialog").waitFor({ state: "hidden" });
};

/* ---------- Pages table ---------- */
/* On a phone the flat filters sit behind one "Filters" button. */
const openFilters = async (p) => {
  const button = p.getByRole("button", { name: /^filters/i }).filter({ visible: true }).first();
  if (await peek(p, button)) await button.click();
};
const PUBLIC = ["/", "/services", "/bonuses", "/flats", "/flats/sample-f01", "/feed", "/roommates", "/for-realtors", "/for-universities", "/legal-help", "/how-it-works", "/first-weeks", "/faq", "/contact", "/legal", "/login", "/signup", "/forgot-password"];
const STUDENT = ["/dashboard", "/dashboard/bonuses", "/dashboard/flats", "/dashboard/services", "/dashboard/checklist", "/dashboard/help", "/dashboard/settings", "/dashboard/roommates", "/dashboard/roommates/profile", "/dashboard/roommates/matches", "/dashboard/roommates/group"];
const REALTOR = ["/realtor", "/realtor/flats/new", "/realtor/posts", "/realtor/posts/new"];
const REDIRECTS = [["/housing", "/flats"], ["/find-buddy", "/roommates"], ["/blog", "/feed"], ["/dashboard/buddy", "/dashboard/roommates"], ["/dashboard/documents", "/dashboard/checklist"], ["/dashboard/support", "/dashboard/help"], ["/dashboard/housing", "/dashboard/flats"]];

async function renders(p, route) {
  await go(p, route);
  await expectPath(p, route);
  if (!(await has(p.locator("h1").first(), 5000))) throw new Error("no h1");
  const text = await p.locator("body").innerText();
  if (/page (not found|is being built)/i.test(text)) throw new Error("Not Found or placeholder page");
}
const pageRows = [
  ...PUBLIC.map((r) => [`page ${r}`, false, (p) => renders(p, r)]),
  ...[...STUDENT, ...REALTOR].map((r) => [`page ${r}`, true, (p) => renders(p, r)]),
  ...[...STUDENT, ...REALTOR].map((r) => [`access ${r} signed out`, false, async (p) => { await go(p, r); await expectPath(p, "/login"); }]),
  ["page /realtor/flats/:id/edit", true, async (p) => {
    const title = await L.publishFlat(p);
    await go(p, "/realtor");
    await click(p, /^edit\b/i, main(p));
    await expectPath(p, /^\/realtor\/flats\/[^/]+\/edit/);
    if (!(await p.locator(`input[value="${title}"]`).first().waitFor({ state: "attached" }).then(() => true, () => false))) throw new Error("edit form is not prefilled");
  }],
  ["page /realtor/posts/:id/edit", true, async (p) => {
    await L.writePost(p, null);
    await go(p, "/realtor/posts");
    await click(p, /^edit\b/i, main(p));
    await expectPath(p, /^\/realtor\/posts\/[^/]+\/edit/);
  }],
  ...REDIRECTS.map(([a, b]) => [`redirect ${a} -> ${b}`, a.startsWith("/dashboard"), async (p) => { await go(p, a); await expectPath(p, b); }]),
  ["page * Not Found", false, async (p) => { await go(p, "/no-such-page"); await expectText(p, /not found|does not exist|lost|no such page/i); await need(p, /take me home|go home|back to (the )?(start|home)/i); }],
];

/* ---------- Buttons table (one entry per row) ---------- */
const rows = [
  ["Menu: logo and links", false, (p) => all(
    () => nav(p, /care4students/i, "/"),
    () => nav(p, /^flats$/i, "/flats"),
    () => nav(p, /^roommates$/i, "/roommates"),
    () => nav(p, /^bonuses$/i, "/bonuses"),
    () => nav(p, /^services/i, "/services"),
    () => nav(p, /legal help/i, "/legal-help"),
  )],
  ["Menu: log in, sign up, dashboard, log out", false, async (p) => {
    await nav(p, /^log ?in$/i, "/login");
    await nav(p, /^sign ?up$/i, "/signup");
    await L.signUp(p);
    await nav(p, /^dashboard$/i, "/dashboard");
    await nav(p, /log ?out/i, "/");
    await go(p, "/dashboard");
    await expectPath(p, "/login");
  }],
  ["Menu: View as Student/Realtor", true, async (p) => { await go(p, "/how-it-works"); await L.switchRole(p, "realtor"); await L.switchRole(p, "student"); }],
  ["Footer: links and email", false, (p) => all(
    ...[[/how it works/i, "/how-it-works"], [/^faq|questions/i, "/faq"], [/^contact/i, "/contact"], [/for realtors/i, "/for-realtors"], [/your first weeks/i, "/first-weeks"], [/^legal( notice)?$/i, "/legal"]]
      .map(([name, path]) => () => from(p, "/services", name, path, (x) => x.locator("footer"))),
    async () => { await go(p, "/services"); await expectMailto(p, /e-?mail|@/i, p.locator("footer")); },
  )],
  ["Home: four entry buttons", false, (p) => all(
    () => from(p, "/", /find a flat/i, "/flats"),
    () => from(p, "/", /find (a )?(roommates?|flatmates?)/i, "/roommates"),
    () => from(p, "/", /check (my )?bonus/i, "/bonuses"),
    () => from(p, "/", /see (our )?services|services and prices/i, "/services"),
  )],
  ["Home and first weeks: button, official links, next pages", false, async (p) => {
    await from(p, "/", /^your first weeks$/i, "/first-weeks");
    await all(
      async () => { for (const link of await main(p).locator('a[href^="http"]').all()) await expectExternal(link, "first weeks link"); },
      () => from(p, "/first-weeks", /find a flat/i, "/flats"),
      () => from(p, "/first-weeks", /find roommates/i, "/roommates"),
      () => from(p, "/first-weeks", /check bonuses/i, "/bonuses"),
      () => from(p, "/first-weeks", /see who can help/i, "/legal-help"),
    );
  }],
  ["Services: start free and ask buttons", false, async (p) => {
    await go(p, "/services");
    await all(
      () => expectMailto(p, /arrival coaching/i),
      () => expectMailto(p, /consulting hour/i),
      () => from(p, "/services", /start free|start for free/i, "/signup"),
    );
  }],
  ["Services: legal cases and partner search", false, (p) => all(
    () => from(p, "/services", /legal (case|help)/i, "/legal-help"),
    () => from(p, "/services", /partner.*(search|realtor)|flat search/i, /^\/for-realtors.*/),
  )],
  ["Bonuses: chips, show results, change answers", false, async (p) => {
    await go(p, "/bonuses");
    for (const group of await main(p).locator("fieldset, [role=radiogroup], [role=group]").all()) {
      const chip = group.locator("button, [role=radio], label").first();
      if (await chip.isVisible().catch(() => false)) await chip.click().catch(() => {});
    }
    await L.fillForm(p, [[/age/i, "22"], [/years/i, "1"]]);
    await click(p, /show (my )?results/i, main(p));
    await expectText(p, /open to you|maybe|usually not open/i);
    await expectText(p, /no grant is guaranteed/i);
    await click(p, /change (my )?answers/i, main(p));
    await need(p, /show (my )?results/i);
    await expectPath(p, "/bonuses");
  }],
  ["Bonuses item: official page, add, ask", false, async (p) => {
    await go(p, "/bonuses");
    await all(
      () => expectExternal(control(main(p), /official (page|site)/i, ["link"]), "Official page"),
      () => from(p, "/bonuses", /ask (about )?this|ask about/i, "/legal-help"),
      async () => {
        await go(p, "/bonuses");
        await click(p, /add to (my )?dashboard/i, main(p));
        await expectPath(p, "/signup");
        await L.signUp(p).catch(() => {});
        await go(p, "/dashboard/bonuses");
        await expectText(p, /steps done/i);
      },
    );
  }],
  ["Flats: search, chips, clear, sort", false, async (p) => {
    await go(p, "/flats");
    await openFilters(p);
    const cards = main(p).locator('a[href*="/flats/"]');
    await cards.first().waitFor();
    const total = await cards.count();
    const search = main(p).getByRole("searchbox").or(main(p).getByLabel(/search/i)).or(main(p).getByPlaceholder(/search/i)).first();
    await search.fill("zzzz-nothing");
    if (!(await until(async () => (await cards.count()) < total))) throw new Error("search does not filter");
    await click(p, /clear( all)?( filters)?|reset/i, main(p));
    if (!(await until(async () => (await cards.count()) === total))) throw new Error("Clear filters does not restore");
    /* City is a drop-down from tablet width up, chips on a phone. */
    const city = main(p).getByLabel(/^city/i).and(main(p).locator("select"));
    if (await peek(p, city)) await city.selectOption("Graz");
    else await click(p, /^graz$/i, main(p));
    if (!(await until(async () => (await cards.count()) < total))) throw new Error("city chip does not filter");
    const sort = main(p).getByLabel(/sort/i).or(control(main(p), /sort/i)).first();
    if (!(await has(sort))) throw new Error("no Sort control");
    if ((await sort.evaluate((e) => e.tagName)) === "SELECT") await sort.selectOption({ index: 1 });
    else { await sort.click(); await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); }
    await expectPath(p, "/flats");
  }],
  ["Flats card: heart and card", false, async (p) => {
    await go(p, "/flats");
    await click(p, /^save flat/i, main(p), ["button"]);
    await expectPath(p, "/signup");
    await L.signUp(p).catch(() => {});
    await go(p, "/flats");
    await need(p, /remove from saved/i, ["button"]);
    await main(p).locator('a[href*="/flats/"]').first().click();
    await expectPath(p, /^\/flats\/[^/?]+/);
  }],
  ["Flat detail: contact, save, group, report, back", true, async (p) => {
    await go(p, "/flats/sample-f01");
    await all(
      () => expectMailto(p, /contact (the )?realtor/i),
      async () => { await click(p, /^save/i, main(p), ["button"]); await need(p, /saved|remove from saved|unsave/i, ["button"]); await expectPath(p, "/flats/sample-f01"); },
      async () => {
        await report(p);
        await expectPath(p, "/flats/sample-f01");
      },
      async () => { await go(p, "/flats/sample-f01"); await click(p, /with my group/i, main(p)); await expectPath(p, "/dashboard/roommates/group"); },
      () => from(p, "/flats/sample-f01", /back to (all )?flats/i, "/flats"),
    );
  }],
  ["Feed: post flat link and report", true, async (p) => {
    await go(p, "/feed");
    await report(p);
    await expectPath(p, "/feed");
    await go(p, "/feed");
    await main(p).locator('a[href*="/flats/"]').first().click();
    await expectPath(p, /^\/flats\/[^/?]+/);
  }],
  ["Roommates public: create my profile", false, async (p) => {
    await from(p, "/roommates", /create (my )?profile/i, /^\/(signup|login)/);
    await L.signUp(p).catch(() => {});
    await expectPath(p, "/dashboard/roommates/profile");
  }],
  ["For realtors: publish first flat, ask pricing", true, async (p) => {
    await go(p, "/for-realtors");
    await all(
      () => expectMailto(p, /ask about (the )?pric/i),
      () => from(p, "/for-realtors", /publish (your )?first flat/i, "/realtor/flats/new"),
    );
  }],
  ["Legal help: union, official links", false, async (p) => {
    await go(p, "/legal-help");
    await all(
      () => expectExternal(main(p).locator('a[href*="oeh.ac.at"]').first(), "Student union advice"),
      async () => {
        const links = await main(p).locator('a[href^="http"]').all();
        if (!links.length) throw new Error("no official links");
        for (const link of links) await expectExternal(link, `link ${await link.getAttribute("href")}`);
      },
    );
  }],
  ["Contact: write to us", false, async (p) => { await go(p, "/contact"); await expectMailto(p, /write to us|e-?mail us/i, main(p)); }],
  ["Login/Signup/Forgot: buttons and return path", false, async (p) => {
    const email = `ret${Date.now()}@example.com`;
    await from(p, "/login", /forgot/i, "/forgot-password");
    await expectText(p, /device|demo|no password|reset/i);
    const send = control(main(p), /send reset link/i, ["button"]);
    if (await peek(p, send)) await expectText(p, /e-?mail/i);
    await L.signUp(p, email);
    await expectPath(p, "/dashboard");
    await nav(p, /log ?out/i, "/");
    await go(p, "/dashboard/settings");
    await expectPath(p, "/login");
    await p.getByLabel(/e-?mail/i).first().fill(email);
    await p.locator("input[type=password]").first().fill("secret123");
    await click(p, /^log ?in$|^sign ?in$/i, main(p), ["button"]);
    await expectPath(p, "/dashboard/settings");
  }],
  ["Dashboard overview: starts, next step, tracker cards", true, async (p) => {
    await all(
      () => from(p, "/dashboard", /^your first weeks$/i, "/first-weeks"),
      () => from(p, "/dashboard", /check (my )?bonus/i, "/bonuses"),
      () => from(p, "/dashboard", /find a flat/i, /^\/(flats|dashboard\/flats)/),
      () => from(p, "/dashboard", /find (a )?(roommates?|flatmates?)/i, /^\/dashboard\/roommates/),
      async () => {
        await go(p, "/bonuses");
        await click(p, /add to (my )?dashboard/i, main(p));
        await go(p, "/dashboard");
        const links = main(p).locator("a[href]").filter({ visible: true });
        await links.first().waitFor().catch(() => {});
        const hrefs = await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")));
        if (!hrefs.length) throw new Error("no next-step button or tracker link");
        for (let i = 0; i < Math.min(hrefs.length, 6); i++) {
          if (/^(https?|mailto):/.test(hrefs[i])) continue;
          await go(p, "/dashboard");
          await links.nth(i).click();
          await settle(p);
          if (L.pathOf(p) === "/dashboard" || /not found/i.test(await p.locator("h1").first().innerText())) throw new Error(`dead link ${hrefs[i]}`);
        }
      },
    );
  }],
  ["Tracker: tick, untick, official, remove", true, async (p) => {
    await go(p, "/bonuses");
    await click(p, /add to (my )?dashboard/i, main(p));
    await go(p, "/dashboard/bonuses");
    const card = main(p).locator("article").first();
    await expectText(p, /0 \/ \d+/);
    await click(p, /mark done/i, card, ["button"]);
    await expectText(p, /1 \/ \d+/);
    await card.locator("summary").click();
    await card.getByRole("checkbox").first().uncheck();
    await expectText(p, /0 \/ \d+/);
    await expectExternal(card.getByRole("link", { name: /official/i }).first(), "Official page");
    await click(p, /remove from dashboard/i, card, ["button"]);
    await L.confirmDialog(p);
    if (await peek(p, main(p).getByText(/steps done/i).first())) throw new Error("tracker still shown after remove");
    await expectPath(p, "/dashboard/bonuses");
  }],
  ["Checklist: tick, where to get it", true, async (p) => {
    await go(p, "/bonuses");
    await click(p, /add to (my )?dashboard/i, main(p));
    await go(p, "/dashboard/checklist");
    const box = main(p).getByRole("checkbox").first();
    await box.click();
    await p.reload();
    await settle(p);
    if (!(await main(p).getByRole("checkbox").first().isChecked())) throw new Error("tick not saved after reload");
    await expectExternal(control(main(p), /where to get/i, ["link"]), "Where to get it");
  }],
  ["Profile steps: next, back, skip, photo add/remove, finish", true, async (p) => {
    await go(p, "/dashboard/roommates/profile");
    const file = main(p).locator("input[type=file]").first();
    await need(p, /add (a )?photo/i).catch(async (e) => { if (!(await file.count())) throw e; });
    const png = await p.screenshot({ clip: { x: 0, y: 0, width: 24, height: 24 } });
    await file.setInputFiles({ name: "qa.png", mimeType: "image/png", buffer: png });
    await click(p, /remove photo/i, main(p), ["button"]);
    const adult = p.getByRole("checkbox", { name: /18/ }).first();
    if (await peek(p, adult)) await adult.check();
    await L.fillForm(p);
    await click(p, /^(next|continue)/i, main(p), ["button"]);
    await click(p, /^back/i, main(p), ["button"]);
    await click(p, /^skip|^next|^continue/i, main(p), ["button"]);
    await L.createProfile(p);
  }],
  ["Swipe: like, pass, undo, drag, keys, report, block, edit", true, async (p) => {
    await L.createProfile(p);
    const who = () => main(p).innerText();
    const changes = async (what, action) => {
      const before = await who();
      await swiped(p, action);
      const keep = L.matchScreen(p);
      if (await peek(p, keep)) await keep.click();
      else if ((await who()) === before) throw new Error(`${what} changed nothing`);
    };
    await changes("Like", () => L.likeBtn(p).click());
    await changes("Pass", () => L.passBtn(p).click());
    await changes("Undo", () => click(p, /^undo/i, main(p), ["button"]));
    await changes("ArrowLeft", () => p.keyboard.press("ArrowLeft"));
    await changes("z", () => p.keyboard.press("z"));
    await changes("ArrowRight", () => p.keyboard.press("ArrowRight"));
    await changes("drag", async () => {
      const box = await L.likeBtn(p).boundingBox();
      const card = await main(p).locator("[data-swipe-card], article").first().boundingBox();
      if (!card || !box) throw new Error("no swipe card for drag");
      const x = card.x + card.width / 2, y = card.y + Math.min(card.height / 2, 200);
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x - 320, y, { steps: 12 });
      await p.mouse.up();
    });
    await report(p);
    await changes("Block", async () => {
      await click(p, /^block/i, main(p), ["button"]);
      if (await peek(p, p.getByRole("alertdialog"))) await L.confirmDialog(p);
    });
    await click(p, /edit (my )?profile/i, main(p));
    await expectPath(p, "/dashboard/roommates/profile");
  }],
  ["End of stack: edit filters, see matches", true, async (p) => {
    await L.createProfile(p);
    for (let i = 0; i < 16 && (await has(L.passBtn(p), 600)); i++) {
      if (!(await L.passBtn(p).isEnabled())) break;
      await swiped(p, () => L.passBtn(p).click());
    }
    await click(p, /see (my )?matches/i, main(p));
    await expectPath(p, "/dashboard/roommates/matches");
    await p.goBack();
    await settle(p);
    await click(p, /edit (my )?(filters|profile)/i, main(p));
    await expectPath(p, "/dashboard/roommates/profile");
  }],
  ["Match screen: say hello, add to group, keep swiping", true, async (p) => {
    await L.createProfile(p);
    await L.likeUntilMatch(p);
    /* A match with no shared contact gets a note, never an email without a recipient. */
    if (await peek(p, p.getByRole("dialog").getByText(/shared no contact details/i))) {
      if (await p.getByRole("dialog").locator('a[href^="mailto:"]').count()) throw new Error("email button without a recipient");
      /* The test profile has no contact either, so the step offered is adding one. */
      await click(p, /add your email or phone/i, p.getByRole("dialog"));
      await expectPath(p, "/dashboard/roommates/profile");
      if (!p.url().includes("step=2")) throw new Error("the contact step is not opened");
      await go(p, "/dashboard/roommates");
      await L.likeUntilMatch(p);
    } else if (/^mailto:\?/.test(await expectMailto(p, /say hello/i))) throw new Error("email without a recipient");
    await L.matchScreen(p).click();
    await expectPath(p, "/dashboard/roommates");
    await L.likeUntilMatch(p);
    await click(p, /add (\w+ )?to (my |the )?group/i);
    await expectPath(p, "/dashboard/roommates/group");
  }],
  ["Flats: Show N flats closes the phone filters", false, async (p) => {
    await go(p, "/flats");
    const show = p.getByRole("button", { name: /^show \d+ flats?$/i });
    if (p.viewportSize().width >= 768) { if (await peek(p, show)) throw new Error("phone button on desktop"); return; }
    await openFilters(p);
    await click(p, /^show \d+ flats?$/i, p, ["button"]);
    await show.waitFor({ state: "hidden" });
    if (await p.getByRole("button", { name: /^filters/i }).first().getAttribute("aria-expanded") !== "false") throw new Error("filters still open");
    await expectPath(p, "/flats");
  }],
  ["Matches: open profile, add, block, report", true, async (p) => {
    await L.createProfile(p);
    await L.likeUntilMatch(p);
    await L.matchScreen(p).click();
    await go(p, "/dashboard/roommates/matches");
    await click(p, /(open|view|see) profile|profile of/i, main(p));
    await p.keyboard.press("Escape");
    await expectPath(p, "/dashboard/roommates/matches");
    /* A match without contact offers a way on from the profile dialog. */
    await click(p, /(open|view|see) profile|profile of/i, main(p));
    const keepLooking = p.getByRole("dialog").getByRole("link", { name: /^keep looking$/i });
    if (await peek(p, keepLooking)) {
      await keepLooking.click();
      await expectPath(p, "/dashboard/roommates");
      await go(p, "/dashboard/roommates/matches");
    } else await p.keyboard.press("Escape");
    await click(p, /add (\w+ )?to (my |the )?group/i, main(p));
    await go(p, "/dashboard/roommates/matches");
    await report(p);
    await click(p, /^block/i, main(p), ["button"]);
    if (await peek(p, p.getByRole("alertdialog"))) await L.confirmDialog(p);
    await expectPath(p, "/dashboard/roommates/matches");
  }],
  ["Group: see flats, remove member, leave", true, async (p) => {
    await L.makeGroup(p);
    await go(p, "/dashboard/roommates/group");
    await click(p, /see flats/i, main(p));
    await expectPath(p, /^\/flats\?(?=.*budget=\d+)(?=.*rooms=\d+)/);
    await go(p, "/dashboard/roommates/group");
    await click(p, /^remove/i, main(p), ["button"]);
    if (await peek(p, p.getByRole("alertdialog"))) await L.confirmDialog(p);
    const leave = control(main(p), /leave (the )?group/i, ["button"]);
    if (!(await has(leave))) throw new Error("no Leave group button (after removing the only member)");
    await leave.click();
    if (await peek(p, p.getByRole("alertdialog"))) await L.confirmDialog(p);
    await expectPath(p, "/dashboard/roommates/group");
  }],
  ["Help: legal help, FAQ, email", true, async (p) => {
    await all(
      () => from(p, "/dashboard/help", /legal help/i, "/legal-help"),
      () => from(p, "/dashboard/help", /faq|questions/i, "/faq"),
      async () => { await go(p, "/dashboard/help"); await expectMailto(p, /e-?mail/i, main(p)); },
    );
  }],
  ["Settings: save, hide, delete profile, delete account, log out", true, async (p) => {
    await L.createProfile(p);
    await go(p, "/dashboard/settings");
    const name = main(p).getByLabel(/name/i).first();
    await name.fill("Renamed Tester");
    await click(p, /^save/i, main(p), ["button"]);
    await p.reload();
    await settle(p);
    if ((await main(p).getByLabel(/name/i).first().inputValue()) !== "Renamed Tester") throw new Error("name not saved");
    await click(p, /hide (my )?(roommate )?profile/i, main(p));
    await click(p, /delete (my )?(roommate )?profile/i, main(p), ["button"]);
    await L.confirmDialog(p);
    await expectPath(p, "/dashboard/settings");
    await click(p, /delete (my )?account/i, main(p), ["button"]);
    await L.confirmDialog(p);
    await expectPath(p, "/");
    await L.signUp(p);
    await go(p, "/dashboard/settings");
    await click(p, /log ?out/i, main(p), ["button"]);
    await expectPath(p, "/");
  }],
  ["Realtor area: publish, edit, first here, posts, remove, view as student", true, async (p) => {
    await go(p, "/realtor");
    await click(p, /publish (a )?flat/i, main(p));
    await expectPath(p, "/realtor/flats/new");
    await click(p, /^cancel/i, main(p));
    await expectPath(p, "/realtor");
    const title = await L.publishFlat(p);
    await go(p, "/realtor");
    await expectText(p, new RegExp(title));
    await click(p, /first here/i, main(p), ["button", "switch", "checkbox"]);
    await click(p, /^edit\b/i, main(p));
    await expectPath(p, /^\/realtor\/flats\/[^/]+\/edit/);
    const id = L.pathOf(p).split("/")[3];
    await click(p, /^save|update|publish/i, main(p), ["button"]);
    await expectPath(p, /^\/(realtor|flats\/[^/]+)$/);
    await go(p, "/realtor");
    const view = main(p).locator(`a[href$="/flats/${id}"]`).first();
    if (!(await has(view))) throw new Error("no link to /flats/:id");
    await click(p, /write (a )?post|new post/i, p);
    await expectPath(p, "/realtor/posts/new");
    const post = await L.writePost(p, title);
    await go(p, "/realtor/posts");
    await expectText(p, new RegExp(post));
    await click(p, /^edit/i, main(p));
    await expectPath(p, /^\/realtor\/posts\/[^/]+\/edit/);
    await click(p, /^cancel/i, main(p));
    await go(p, "/realtor/posts");
    await click(p, /^(remove|delete)/i, main(p), ["button"]);
    await L.confirmDialog(p);
    if (await peek(p, p.getByText(post).first())) throw new Error("post still listed");
    await go(p, "/realtor");
    await click(p, /^(remove|delete)/i, main(p), ["button"]);
    await L.confirmDialog(p);
    if (await peek(p, p.getByText(title).first())) throw new Error("flat still listed");
    await L.switchRole(p, "student");
  }],
  ["Footer: For universities", false, (p) => from(p, "/services", /for universities/i, "/for-universities", (x) => x.locator("footer"))],
  ["For universities: talk to us", false, async (p) => { await go(p, "/for-universities"); await expectMailto(p, /talk to us/i, main(p)); }],
  ["For realtors: start free, ask about Pro and Agency", true, async (p) => {
    await go(p, "/for-realtors");
    await all(
      () => expectMailto(p, /ask about pro\b/i),
      () => expectMailto(p, /ask about agency/i),
      () => from(p, "/for-realtors", /^start free$/i, "/realtor"),
    );
  }],
  ["Flats: How we sort", false, async (p) => {
    await go(p, "/flats");
    await openFilters(p);
    await click(p, /how we sort/i, main(p), ["button"]);
    await expectText(p, /sponsored flats/i);
    await click(p, /how we sort/i, main(p), ["button"]);
    if (await peek(p, p.getByText(/sponsored flats/i).first())) throw new Error("explanation did not close");
    await expectPath(p, "/flats");
  }],
  ["Realtor area: Boost for 7 days", true, async (p) => {
    const title = await L.publishFlat(p, `QA boost ${Date.now()}`);
    await go(p, "/realtor");
    const own = main(p).locator("article").filter({ hasText: title });
    await click(p, /boost for 7 days/i, own, ["button"]);
    await expectText(p, /nothing is charged/i);
    await need(own, /boosted until/i, ["button"]);
    await go(p, "/flats");
    const first = await main(p).locator("article").first().innerText();
    if (!first.includes(title) || !/sponsored/i.test(first)) throw new Error("boosted flat is not first with the Sponsored badge");
  }],
  ["Not Found: take me home", false, (p) => from(p, "/no-such-page", /take me home/i, "/")],
];

/* One browser per size: many contexts in one browser have crashed renderers. */
const browsers = new Map();
const checks = [...pageRows, ...rows].filter(([row, , run]) => L.wantRoute(row, run));
const viewports = [L.DESKTOP, L.PHONE].filter(L.wantSize);
for (const viewport of viewports) browsers.set(viewport, await L.launch());
const states = new Map();
if (checks.some(([, signedIn]) => signedIn))
  await L.pool(viewports.map((viewport) => async () => {
    const size = `${viewport.width}x${viewport.height}`;
    try { states.set(viewport, await L.limit(L.signedInState(browsers.get(viewport), viewport), 90000, "test sign-up")); }
    catch (e) { results.push({ size, row: "test sign-up at /signup", status: "FAIL", reason: e.message.split("\n")[0] }); console.log(`FAIL ${size} test sign-up - ${e.message.split("\n")[0]}`); }
  }));
await L.pool(viewports.flatMap((viewport) => checks.map(([row, signedIn, run]) => async () => {
  const size = `${viewport.width}x${viewport.height}`;
  const state = states.get(viewport);
  const errors = [];
  const t = Date.now();
  let status = "PASS", reason = "ok";
  if (signedIn && !state) { status = "SKIP"; reason = "no signed-in state"; }
  /* A renderer that crashes (memory) says nothing about the page: that row is run once more. */
  else for (let attempt = 1; attempt <= 2; attempt++) {
    errors.length = 0;
    status = "PASS", reason = "ok";
    let context, page;
    try {
      await L.limit((async () => {
        ({ context, page } = await L.open(browsers.get(viewport), viewport, { state: signedIn ? state : undefined, errors }));
        await run(page);
      })(), 120000, "row");
    } catch (e) { status = e.skip ? "SKIP" : "FAIL"; reason = `${e.message.split("\n")[0]} (at ${page ? L.rel(page) : "no page"})`; }
    await L.shut(context);
    if (!/crashed/i.test(reason)) break;
    console.log(`crashed, running again: ${size} ${row}`);
  }
  results.push({ size, row, status, reason });
  console.log(`${status} ${size} ${row} - ${reason} [${((Date.now() - t) / 1000).toFixed(1)}s]`);
  for (const e of errors) consoleErrors.push({ size, ...e });
})));
await Promise.all([...browsers.values()].map((b) => L.shut(b)));

const byRoute = new Map();
for (const e of consoleErrors) {
  if (!byRoute.has(e.route)) byRoute.set(e.route, new Set());
  byRoute.get(e.route).add(e.text);
}
console.log("\n=== Console errors by route ===");
if (!byRoute.size) console.log("none");
for (const [route, texts] of byRoute) console.log(`${route}\n  ${[...texts].join("\n  ")}`);
const failed = results.filter((r) => r.status === "FAIL");
const count = (s) => results.filter((r) => r.status === s).length;
console.log(`\nPASS ${count("PASS")}  FAIL ${failed.length}  SKIP ${count("SKIP")}  console-error routes ${byRoute.size}`);
if (failed.length) console.table(failed.map(({ size, row, reason }) => ({ size, row, reason: reason.slice(0, 100) })));
L.finish(count("PASS"), failed.length + byRoute.size);
