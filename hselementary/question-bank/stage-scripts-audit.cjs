"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const script = path.join(__dirname, "stage-scripts.cjs");
const site = fs.mkdtempSync(path.join(os.tmpdir(), "question-bank-scripts-"));
const dir = path.join(site, "hselementary", "question-bank");
fs.mkdirSync(dir, { recursive: true });
const tag = name => `<script defer src="./${name}?v=1"></script>`;
const html = [tag("a.js"), tag("b.js"), '<script defer src="../../config.js?v=1"></script>', tag("plain.js"), tag("c.js"), tag("d.js"), tag("app.js")].join("\n");
try {
  const code = {
    "a.js": '(() => { sequence.push("a"); throw new Error("probe"); })();',
    "b.js": '(() => { sequence.push("b"); })();',
    "plain.js": 'sequence.push("plain");',
    "c.js": '(() => { sequence.push("c"); })();',
    "d.js": '(() => { sequence.push("d"); })();',
    "app.js": '(() => { sequence.push("app"); })();'
  };
  fs.writeFileSync(path.join(dir, "index.html"), html);
  fs.writeFileSync(path.join(site, "config.js"), 'sequence.push("config");');
  for (const [name, value] of Object.entries(code)) fs.writeFileSync(path.join(dir, name), value);
  const run = () => spawnSync(process.execPath, [script, dir], { encoding: "utf8" });
  assert.equal(run().status, 0);
  const result = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const tags = [...result.matchAll(/<script defer src="([^"?]+)(?:\?[^\"]*)?">/g)].map(m => m[1].replace(/^\.\//, ""));
  assert.equal(tags.length, 5);
  assert.equal(tags[4], "app.js", "the bank UI keeps its own file name so the advisor can leave it out");
  assert.match(tags[0], /^question-bank-scripts\.[a-f0-9]{16}\.js$/);
  assert.equal(tags[1], "../../config.js", "the staged root config remains in source order");
  assert.equal(tags[2], "plain.js", "non-IIFE scripts retain their global semantics");
  const sequence = [], errors = [];
  const context = vm.createContext({ sequence, reportError: e => errors.push(e.message) });
  for (const name of tags) vm.runInContext(fs.readFileSync(path.resolve(dir, name), "utf8"), context);
  assert.deepEqual(sequence, ["a", "b", "config", "plain", "c", "d", "app"]);
  assert.deepEqual(errors, ["probe"], "one failure is reported without stopping the next script");
  assert(fs.existsSync(path.join(dir, "a.js")), "original files remain available");
  fs.writeFileSync(path.join(dir, "index.html"), `${html}\n<script>unsafe()</script>`);
  assert.notEqual(run().status, 0, "inline scripts require explicit review");
  assert.match(fs.readFileSync(path.join(dir, "index.html"), "utf8"), /unsafe\(\)/);
  fs.writeFileSync(path.join(dir, "index.html"), '<script defer src="../../../config.js"></script>');
  assert.notEqual(run().status, 0, "scripts cannot escape the staged site root");
  console.log("PASS: ordered bundles, staged root config, traversal guard and error continuation");
} finally { fs.rmSync(site, { recursive: true, force: true }); }
