// Runs all four scripts and prints a result table. node qa-family/all.mjs [baseURL] [--route=] [--size=]
import { spawn } from "node:child_process";
import { mkdirSync, createWriteStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const LOGS = path.join(DIR, "shots");
mkdirSync(LOGS, { recursive: true });
const started = Date.now();

const table = [];
async function run(name) {
  const log = path.join(LOGS, `${name}.log`);
  const out = createWriteStream(log);
  const t = Date.now();
  let text = "";
  const code = await new Promise((done) => {
    const child = spawn(process.execPath, [path.join(DIR, `${name}.mjs`), ...process.argv.slice(2)], { stdio: ["ignore", "pipe", "pipe"] });
    for (const stream of [child.stdout, child.stderr])
      stream.on("data", (d) => {
        text += d;
        out.write(d);
      });
    /* A hung browser must not hang the run: stop this script (our own child) after 15 minutes. */
    const stop = setTimeout(() => { console.log(`${name}: FAIL no result after 900 s, stopped`); child.kill(); }, 900000);
    child.on("close", (c) => { clearTimeout(stop); done(c); });
  });
  out.end();
  for (const line of text.split("\n")) if (line.startsWith("FAIL")) console.log(`${name}: ${line}`);
  const [, pass, fail] = text.match(/RESULT pass=(\d+) fail=(\d+)/) ?? [null, "?", "?"];
  table.push({ script: name, pass, fail, seconds: +((Date.now() - t) / 1000).toFixed(1), exit: code, log: path.relative(process.cwd(), log) });
  console.log(`${name} finished: exit ${code}`);
}
/* a11y measures motion and focus, so it runs alone; the other three run side by side. */
await run("a11y");
await Promise.all(["buttons", "sweep", "journeys"].map(run));
console.table(table);
console.log(`TOTAL ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(table.some((r) => r.exit !== 0) ? 1 : 0);
