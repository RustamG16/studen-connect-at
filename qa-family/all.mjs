// Runs the wording test and the four browser scripts and prints a result table. node qa-family/all.mjs [baseURL] [--route=] [--size=]
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, createWriteStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const LOGS = path.join(DIR, "shots");
mkdirSync(LOGS, { recursive: true });
const started = Date.now();

const table = [];
/* A script that gives no result in this time is stopped with its browsers. */
const GUARD_S = +(process.env.QA_GUARD_S || 900);
/* Checks running at once over all scripts together: more browsers pages than this stalls the machine. */
const SLOTS = +(process.env.QA_SLOTS || 6);
let used = 0;
const queue = [];
const grant = () => {
  while (used < SLOTS && queue.length) {
    const { child, id, held } = queue.shift();
    if (!child.connected) continue;
    used++;
    held.add(id);
    child.send({ id }, () => {});
  }
};
/* The script and the browsers it started. */
const stopTree = (child) => {
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else child.kill("SIGKILL");
};
async function run(name) {
  const log = path.join(LOGS, `${path.basename(name)}.log`);
  const out = createWriteStream(log);
  const t = Date.now();
  let text = "";
  const code = await new Promise((done) => {
    const child = spawn(process.execPath, [path.resolve(DIR, `${name}.mjs`), ...process.argv.slice(2)], {
      stdio: ["ignore", "pipe", "pipe", "ipc"],
      env: { ...process.env, QA_SHARED: "1" },
    });
    const held = new Set();
    child.on("message", (m) => {
      if (m.slot === "take") queue.push({ child, id: m.id, held });
      else if (held.delete(m.id)) used--;
      grant();
    });
    /* A script that ends or dies gives its slots back. */
    child.on("exit", () => { used -= held.size; held.clear(); grant(); });
    for (const stream of [child.stdout, child.stderr])
      stream.on("data", (d) => {
        text += d;
        out.write(d);
      });
    /* A hung browser must not hang the run: stop this script (our own child) after GUARD_S seconds. */
    const stop = setTimeout(() => {
      text += `\nFAIL no result after ${GUARD_S} s, stopped\n`;
      out.write(`FAIL no result after ${GUARD_S} s, stopped\n`);
      stopTree(child);
    }, GUARD_S * 1000);
    child.on("close", (c) => { clearTimeout(stop); done(c); });
  });
  out.end();
  for (const line of text.split("\n")) if (line.startsWith("FAIL")) console.log(`${name}: ${line}`);
  const [, pass, fail] = text.match(/RESULT pass=(\d+) fail=(\d+)/) ?? [null, "?", "?"];
  table.push({ script: name, pass, fail, seconds: +((Date.now() - t) / 1000).toFixed(1), exit: code, log: path.relative(process.cwd(), log) });
  console.log(`${name} finished: exit ${code}`);
}
/* a11y measures motion and focus, so it runs alone; the other three run side by side. QA_SCRIPTS replaces the list. */
if (process.env.QA_SCRIPTS) await Promise.all(process.env.QA_SCRIPTS.split(",").map(run));
else {
  await run("wording.test"); // no browser, under a second
  await run("a11y");
  await Promise.all(["buttons", "sweep", "journeys"].map(run));
}
console.table(table);
console.log(`TOTAL ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(table.some((r) => r.exit !== 0) ? 1 : 0);
