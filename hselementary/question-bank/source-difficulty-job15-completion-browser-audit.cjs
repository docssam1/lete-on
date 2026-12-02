"use strict";

// Independent local-only browser audit of PR #1613's 22 nine-item pools.
// Requires Playwright and a Chromium binary. No production/student service is contacted.
// HSE_PLAYWRIGHT_PATH, HSE_CHROMIUM_EXECUTABLE, HSE_CHROMIUM_ARGS_JSON and
// HSE_AUDIT_OUTPUT are optional portable overrides. --baseline saves the old pools.
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const crypto = require("node:crypto");
const playwrightPath = process.env.HSE_PLAYWRIGHT_PATH
  || (process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
    ? path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, "playwright") : "playwright");
const { chromium } = require(playwrightPath);
const root = path.resolve(__dirname, "../..");
const out = path.resolve(process.env.HSE_AUDIT_OUTPUT
  || path.join(require("node:os").tmpdir(), "hs52-u2-job15-completion"));
const baselineOnly = process.argv.includes("--baseline");
const suffixes = [
  "3-shaded-similar", "6-distance-similar", "20-source-faithful-similar",
  "25-inequality-similar", "35-midpoint-similar", "44-train-similar",
  "46-correction-similar", "47-sum-difference-similar", "48-area-change-similar",
  "49-perimeter-similar", "50-matrix-similar", "51-transport-similar",
  "52-fifths-similar", "53-students-similar", "55-candy-similar",
  "56-marbles-similar", "57-equal-fractions-similar", "58-growth-similar",
  "59-segment-similar", "60-perimeter-change-similar",
  "61-unit-fraction-similar", "62-coprime-fractions-similar"
];
const targets = suffixes.map(s => "5-2-u2-practice-" + s);
const report = {
  targetCount: targets.length, expectedItems: 396, baselineOnly,
  network: { externalRequestsBlocked: 0, attemptedMutations: [] },
  failures: [], browserErrors: [], missingResources: [], screen: [], print: [], uiPrint: [], solutions: []
};
const digest = value => crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
report.inputSha256 = Object.fromEntries(["a", "b", "c"].map(group => {
  const file = "source-difficulty-job15-completion-" + group + ".js";
  return [file, fs.existsSync(path.join(__dirname, file))
    ? crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, file))).digest("hex") : null];
}));
const failures = report.failures;
const check = (condition, message) => { if (!condition) failures.push(message); };
function serve() {
  const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
    ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
    ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf" };
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://localhost");
    let pathname;
    try { pathname = decodeURIComponent(u.pathname); } catch { res.writeHead(400).end(); return; }
    let file = path.resolve(root, "." + pathname);
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    if (!["GET", "HEAD"].includes(req.method)) { res.writeHead(405).end(); return; }
    try {
      if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      const data = fs.readFileSync(file);
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store", "Content-Length": data.length });
      res.end(req.method === "HEAD" ? undefined : data);
    } catch { res.writeHead(404).end("Not found"); }
  });
  server.keepAliveTimeout = 30000;
  return new Promise(resolve => server.listen(0, "127.0.0.1", () =>
    resolve({ server, origin: "http://127.0.0.1:" + server.address().port })));
}
async function prepare(browser, origin, baseline = false) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1, serviceWorkers: "block" });
  await context.route("**/*", route => {
    const req = route.request(), url = new URL(req.url());
    if (!["GET", "HEAD"].includes(req.method())) {
      report.network.attemptedMutations.push({ url: url.origin + url.pathname, method: req.method() });
      return route.abort();
    }
    if (url.origin !== origin) { report.network.externalRequestsBlocked++; return route.abort(); }
    if (baseline && /source-difficulty-job15-completion-[abc]\.js$/.test(url.pathname)) {
      return route.fulfill({ status: 200, contentType: "text/javascript", body: "/* baseline: new data omitted */" });
    }
    return route.continue();
  });
  await context.addInitScript(() => {
    window.print = () => { window.__printAuditCalls = (window.__printAuditCalls || 0) + 1; };
    window.__auditDialogs = [];
    window.alert = value => window.__auditDialogs.push(String(value));
    const session = { name: "인쇄 검수", id: "local-qa-synthetic-only",
      permissions: ["hselementary:grade:5:term:2", "hselementary:student-name:edit"] };
    window.HSELEMENTARY_SESSION = session;
    if (!localStorage.getItem("hse-session")) localStorage.setItem("hse-session", JSON.stringify(session));
    if (!localStorage.getItem("hse-progress-qa-sentinel")) {
      localStorage.setItem("hse-progress-qa-sentinel", JSON.stringify({ studentId: "local-qa-synthetic-only",
        completed: ["5-2-u2-practice-3-shaded-similar:0"], score: 7, attempts: 3 }));
      sessionStorage.setItem("hse-worksheet-qa-sentinel", JSON.stringify({ typeId: "5-2-u2-practice-35-midpoint-similar", pool: 8 }));
    }
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  page.on("pageerror", e => report.browserErrors.push(String(e)));
  page.on("response", r => {
    if (r.status() >= 400 && new URL(r.url()).origin === origin)
      report.missingResources.push({ url: new URL(r.url()).pathname, status: r.status() });
  });
  await page.goto(origin + "/hselementary/question-bank/?audit=1", { waitUntil: "load", timeout: 120000 });
  await page.waitForFunction(() => window.HSE_DIFFICULTY_POOL_API && window.HSE_CURRICULUM && window.HSE_GENERATORS);
  await page.evaluate(() => document.fonts.ready);
  return { page, context };
}
async function storage(page) {
  return page.evaluate(() => ({
    local: Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])),
    session: Object.fromEntries(Object.keys(sessionStorage).sort().map(k => [k, sessionStorage.getItem(k)]))
  }));
}
async function normalSnapshot(page) {
  return page.evaluate(ids => {
    const types = HSE_CURRICULUM.semesters.flatMap(s => s.units.flatMap(u => u.subunits.flatMap(su => su.types)));
    const map = new Map(types.map(t => [t.id, t]));
    const rows = [];
    for (const id of ids) {
      const t = map.get(id);
      if (!t) throw new Error("Missing type " + id);
      for (const seed of [1, 29, 20261202]) for (let v = 0; v < 9; v++) {
        const q = HSE_GENERATORS.generate(t, 1, 0, seed, v);
        if (!q) throw new Error("Missing normal item " + id + "/" + v);
        rows.push({ id, seed, variant: v, prompt: q.prompt, answer: q.answer,
          solution: q.solution, answerVisual: q.answerVisual || "",
          verifiedPoolIndex: q.verifiedPoolIndex, verifiedVariantCount: q.verifiedVariantCount,
          verifiedVariantId: q.verifiedVariantId, structuralFingerprint: q.structuralFingerprint || "" });
      }
    }
    return rows;
  }, targets);
}
async function validatePools(page) {
  return page.evaluate(ids => {
    const types = HSE_CURRICULUM.semesters.flatMap(s => s.units.flatMap(u => u.subunits.flatMap(su => su.types)));
    const map = new Map(types.map(t => [t.id, t]));
    const bad = [], rows = [], normalized = markup => {
      const d = document.createElement("div"); d.innerHTML = markup;
      for (const fraction of [...d.querySelectorAll(".math-fraction")].reverse()) {
        const parts = [...fraction.children].map(e => e.textContent.trim());
        if (parts.length === 2) fraction.replaceWith(parts[0] + "/" + parts[1]);
      }
      d.querySelectorAll("title, desc, script, style").forEach(e => e.remove());
      const visible = d.textContent.replace(/\s+/g, "").trim();
      // Metadata/markup changes must not turn an unchanged problem into a new one.
      // Keep geometric givens, including shaded shapes, for diagrams with no text.
      const geometry = [...d.querySelectorAll("svg")].map(svg =>
        [...svg.querySelectorAll("path,polygon,polyline,line,rect,circle,ellipse")].map(el =>
          [el.tagName, ...["d","points","x","y","x1","y1","x2","y2","cx","cy","r","rx","ry","width","height","transform","fill"]
            .map(key => key + "=" + (el.getAttribute(key) || ""))].join("|")).join(";")).join(";");
      return visible + "|" + geometry;
    };
    for (const id of ids) {
      const t = map.get(id), entry = HSE_DIFFICULTY_POOLS[id];
      if (t.generationMode !== "fixed-verified-pool" || t.verifiedVariantCount !== 9) bad.push(id + ": wrong curriculum");
      const all = new Set();
      for (let v = 0; v < 9; v++) all.add(normalized(HSE_GENERATORS.generate(t, 1, 0, 1, v).prompt));
      for (const [level, difficulty] of [["easy", -1], ["hard", 1]]) {
        if (!entry || entry[level]?.length !== 9) { bad.push(id + "/" + level + ": expected 9"); continue; }
        const answers = new Set();
        for (let v = 0; v < 9; v++) {
          const q = HSE_GENERATORS.generate(t, 1, difficulty, 1, v);
          if (!q || q.difficultyPool !== level || q.verifiedPoolIndex !== v || q.verifiedVariantCount !== 9)
            bad.push(id + "/" + level + "/" + v + ": wrong selection");
          if (!q) continue;
          const key = normalized(q.prompt);
          if (all.has(key)) bad.push(id + "/" + level + "/" + v + ": duplicate rendered content");
          all.add(key); answers.add(String(q.answer));
          const marker = document.createElement("div"); marker.innerHTML = q.prompt;
          const data = marker.querySelector("[data-pool-index]");
          if (!data || Number(data.getAttribute("data-pool-index")) !== v) bad.push(id + "/" + level + "/" + v + ": marker index");
          for (const seed of [29, 20261202]) {
            const again = HSE_GENERATORS.generate(t, 1, difficulty, seed, v);
            // Figure variety may choose a deterministic orientation for each seed;
            // the difficulty source pool itself must remain the same.
            if (!again || again.answer !== q.answer || again.verifiedPoolIndex !== v)
              bad.push(id + "/" + level + "/" + v + ": pool selection changed with seed");
          }
          rows.push({ id, level, variant: v, answer: q.answer, prompt: q.prompt,
            solution: q.solution, answerVisual: q.answerVisual || "" });
        }
        for (const invalid of [-1, 9, 10, 0.5]) {
          if (HSE_GENERATORS.generate(t, 1, difficulty, 1, invalid) !== null)
            bad.push(id + "/" + level + ": invalid variant accepted " + invalid);
        }
      }
    }
    return { bad, rows };
  }, targets);
}
async function layout(page, selector) {
  return page.evaluate(selector => {
    const round = x => Math.round(x * 100) / 100;
    const failures = [], svgLabels = [], items = [...document.querySelectorAll(selector)];
    for (const [i, item] of items.entries()) {
      const r = item.getBoundingClientRect();
      if (!r.width || !r.height) { failures.push({ i, kind: "invisible" }); continue; }
      if (item.scrollWidth > item.clientWidth + 2) failures.push({ i, kind: "horizontal-overflow", scroll: item.scrollWidth, width: item.clientWidth });
      const answer = item.querySelector(".answer-line")?.getBoundingClientRect();
      const prompt = item.querySelector(".question-prompt")?.getBoundingClientRect();
      if (answer && prompt && prompt.bottom > answer.top + 1)
        failures.push({ i, kind: "answer-overlap", promptBottom: round(prompt.bottom), answerTop: round(answer.top) });
      const content = item.querySelector(".question-prompt") || item;
      for (const child of content.querySelectorAll("svg, table, .math-fraction")) {
        const c = child.getBoundingClientRect();
        if (c.width && (c.left < r.left - 2 || c.right > r.right + 2))
          failures.push({ i, kind: "child-outside", tag: child.tagName, left: round(c.left - r.left), right: round(c.right - r.right) });
      }
      for (const svg of content.querySelectorAll("svg")) {
        const sr = svg.getBoundingClientRect(), texts = [...svg.querySelectorAll("text")];
        for (const [j, text] of texts.entries()) {
          const tr = text.getBoundingClientRect();
          if (tr.width && (tr.left < sr.left - 2 || tr.right > sr.right + 2 || tr.top < sr.top - 2 || tr.bottom > sr.bottom + 2))
            failures.push({ i, kind: "svg-text-outside", text: text.textContent });
          for (const other of texts.slice(j + 1)) {
            const or = other.getBoundingClientRect();
            const ox = Math.min(tr.right, or.right) - Math.max(tr.left, or.left);
            const oy = Math.min(tr.bottom, or.bottom) - Math.max(tr.top, or.top);
            if (ox > 1.5 && oy > 1.5) svgLabels.push({ i, text: text.textContent, other: other.textContent, x: round(ox), y: round(oy) });
          }
        }
      }
    }
    return { items: items.length, failures, svgLabels,
      documentOverflow: document.documentElement.scrollWidth > innerWidth + 2 };
  }, selector);
}
async function runUi(page) {
  const problemArticles = [], solutionArticles = [];
  await page.locator("#gradeFilter [data-grade='5']").click();
  await page.locator("#termFilter [data-term='2']").click();
  await page.locator("#unitFilter").selectOption("5-2-u2");
  let previous;
  for (const id of targets) {
    if (previous) await page.locator("#typeList input[data-type-id='" + previous + "']").uncheck();
    await page.locator("#typeList input[data-type-id='" + id + "']").check();
    for (const difficulty of [-1, 1]) {
      const level = difficulty < 0 ? "easy" : "hard";
      await page.locator("#difficultyFilter [data-difficulty='" + difficulty + "']").click();
      await page.locator("#questionCountInput").fill("9");
      await page.locator("#generateButton").click();
      await page.waitForFunction(() => !document.querySelector("#worksheet").hidden);
      const capture = await page.evaluate(() => ({
        counts: [...document.querySelectorAll("#problemView .print-page")].map(x => x.querySelectorAll(".question-item").length),
        classes: [...document.querySelectorAll("#problemView .print-page")].map(x => x.className),
        prompts: [...document.querySelectorAll("#problemView .question-prompt")].map(x => x.innerHTML),
        articles: [...document.querySelectorAll("#problemView .question-item")].map(x => x.outerHTML),
        solutions: [...document.querySelectorAll("#solutionView .solution-item")].map(x => x.outerHTML),
        dialogs: window.__auditDialogs
      }));
      check(JSON.stringify(capture.counts) === "[4,4,1]", id + "/" + level + ": actual UI is not 4,4,1: " + capture.counts);
      check(new Set(capture.prompts).size === 9, id + "/" + level + ": UI duplicate prompts");
      check(!capture.dialogs.length, id + "/" + level + ": alert " + capture.dialogs.join(";"));
      for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        const metrics = await layout(page, "#problemView .question-item");
        report.screen.push({ id, level, width: viewport.width, ...metrics });
        for (const bad of metrics.failures) failures.push(id + "/" + level + "/" + viewport.width + ": " + JSON.stringify(bad));
        check(!metrics.documentOverflow, id + "/" + level + "/" + viewport.width + ": document overflow");
      }
      await page.setViewportSize({ width: 1440, height: 1000 });
      // Exercise the application's own print preparation and rebalancing, too.
      const previousPrintCalls = await page.evaluate(() => window.__printAuditCalls || 0);
      await page.locator("#printMenuButton").click();
      await page.locator("#printMenuList [data-print-mode='problem']").click();
      await page.waitForFunction(previous => (window.__printAuditCalls || 0) > previous, previousPrintCalls);
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.emulateMedia({ media: "print" });
      const printCounts = await page.locator("#problemView .print-page").evaluateAll(ps =>
        ps.map(p => p.querySelectorAll(".question-item").length));
      const printMetrics = await layout(page, "#problemView .question-item");
      const printedArticles = await page.locator("#problemView .question-item").evaluateAll(items => items.map(x => x.outerHTML));
      report.uiPrint.push({ id, level, counts: printCounts, ...printMetrics });
      check(JSON.stringify(printCounts) === "[4,4,1]", id + "/" + level + ": print rebalancing changed4,4,1: " + printCounts);
      for (const bad of printMetrics.failures) failures.push(id + "/" + level + "/print: " + JSON.stringify(bad));
      await page.emulateMedia({ media: "screen" });
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await page.locator("#solutionTab").click();
      for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        const metrics = await layout(page, "#solutionView .solution-item");
        report.solutions.push({ id, level, width: viewport.width, ...metrics });
        for (const bad of metrics.failures) failures.push(id + "/" + level + "/solutions/" + viewport.width + ": " + JSON.stringify(bad));
      }
      await page.setViewportSize({ width: 1440, height: 1000 });
      problemArticles.push(...printedArticles);
      solutionArticles.push(...capture.solutions);
      await page.locator("#backButton").click();
    }
    previous = id;
    console.log("UI", id, "18 items");
  }
  return { problemArticles, solutionArticles };
}
async function combinedPrint(page, articles) {
  await page.evaluate(() => {
    document.querySelector(".bank-layout").hidden = true;
    document.querySelector("#worksheet").hidden = false;
  });
  // Set the real application view: its beforeprint listener follows this state.
  await page.locator("#problemTab").click();
  await page.evaluate(({ problemArticles, solutionArticles }) => {
    document.querySelector(".bank-layout").hidden = true;
    document.querySelector("#worksheet").hidden = false;
    const pages = [];
    for (let i = 0; i < problemArticles.length; i += 4) {
      const section = document.createElement("section");
      section.className = "print-page print-page--paired print-page--four-up";
      section.innerHTML = '<div class="page-label">문제 ' + (i / 4 + 1) + '</div><div class="question-grid"></div>';
      const grid = section.querySelector(".question-grid");
      for (let j = i; j < Math.min(i + 4, problemArticles.length); j++) {
        const d = document.createElement("div"); d.innerHTML = problemArticles[j];
        const a = d.firstElementChild; a.id = "question-" + (j + 1);
        a.querySelector("header b").textContent = j + 1; grid.append(a);
      }
      pages.push(section);
    }
    document.querySelector("#problemView").replaceChildren(...pages);
    document.querySelector("#problemView").hidden = false;
    document.querySelector("#solutionView").hidden = true;
    document.querySelector("#answerKeyView").hidden = true;
    document.body.dataset.printMode = "problem";
    document.querySelector("#worksheetTitle").textContent = "5-2 심화 2단원 보완 396문항";
    document.querySelector("#worksheetMeta").textContent = "22유형 · 쉬움 9문항 + 어려움 9문항 · A4 4문항";
    // This is a print evidence bundle: no extra cover page is counted among the99.
    document.querySelector(".worksheet-head").hidden = true;
    window.__auditSolutions = solutionArticles;
  }, articles);
  const beforeProblemPrint = await page.evaluate(() => window.__printAuditCalls || 0);
  await page.locator("#printMenuButton").click();
  await page.locator("#printMenuList [data-print-mode='problem']").click();
  await page.waitForFunction(n => (window.__printAuditCalls || 0) > n, beforeProblemPrint, { timeout: 120000 });
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.emulateMedia({ media: "print" });
  await page.evaluate(async () => {
    await Promise.all([400, 600, 700].map(w => document.fonts.load(w + ' 14px "HSE Print Serif"', "분수의 곱셈")));
    await document.fonts.ready;
  });
  const metrics = await layout(page, "#problemView .question-item");
  report.print = metrics;
  for (const bad of metrics.failures) failures.push("print: " + JSON.stringify(bad));
  report.printPages = await page.locator("#problemView .print-page").evaluateAll(ps =>
    ps.map(p => ({ count: p.querySelectorAll(".question-item").length,
      height: Math.round(p.getBoundingClientRect().height * 100) / 100,
      headers: [...p.querySelectorAll(".question-item header b")].map(b => {
        const r = b.getBoundingClientRect(), pr = p.getBoundingClientRect();
        return { text: b.textContent, x: r.x - pr.x, y: r.y - pr.y, width: r.width, height: r.height };
      }) })));
  check(report.printPages.length === 99 && report.printPages.every(p => p.count === 4), "Combined print must have99 pages of4");
  report.printFontLoaded = await page.evaluate(() => document.fonts.check('400 14px "HSE Print Serif"', "분수의 곱셈"));
  check(report.printFontLoaded, "Repository print font not loaded");
  await page.pdf({ path: path.join(out, "hs52-u2-22types-396questions.pdf"), format: "A4",
    printBackground: true, preferCSSPageSize: true, tagged: true });
  for (const number of [0, 4, 8, 17, 35, 58, 73, 98]) {
    await page.locator("#problemView .print-page").nth(number).screenshot({ path: path.join(out, "page-" + String(number + 1).padStart(3, "0") + ".png"), timeout: 120000 });
  }
  await page.emulateMedia({ media: "screen" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator("#solutionTab").click();
  await page.evaluate(() => {
    const pages = [];
    for (let i = 0; i < window.__auditSolutions.length; i += 4) {
      const section = document.createElement("section");
      section.className = "print-page answer-page";
      section.innerHTML = '<div class="page-label">정답·풀이 ' + (i / 4 + 1) + '</div><div class="solution-list"></div>';
      const list = section.querySelector(".solution-list");
      for (let j = i; j < Math.min(i + 4, window.__auditSolutions.length); j++) {
        const d = document.createElement("div"); d.innerHTML = window.__auditSolutions[j];
        const a = d.firstElementChild; a.querySelector("header b").textContent = j + 1; list.append(a);
      }
      pages.push(section);
    }
    document.querySelector("#solutionView").replaceChildren(...pages);
    document.querySelector("#solutionView").hidden = false;
    document.querySelector("#problemView").hidden = true;
    document.body.dataset.printMode = "solution";
  });
  const beforeSolutionPrint = await page.evaluate(() => window.__printAuditCalls || 0);
  await page.locator("#printMenuButton").click();
  await page.locator("#printMenuList [data-print-mode='solution']").click();
  await page.waitForFunction(n => (window.__printAuditCalls || 0) > n, beforeSolutionPrint, { timeout: 120000 });
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.emulateMedia({ media: "print" });
  report.solutionPrint = await layout(page, "#solutionView .solution-item");
  for (const bad of report.solutionPrint.failures) failures.push("solution print: " + JSON.stringify(bad));
  await page.pdf({ path: path.join(out, "hs52-u2-22types-396solutions.pdf"), format: "A4",
    printBackground: true, preferCSSPageSize: true, tagged: true });
  await page.emulateMedia({ media: "screen" });
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const { server, origin } = await serve();
  let browser;
  try {
    const launch = { headless: true };
    if (process.env.HSE_CHROMIUM_EXECUTABLE) launch.executablePath = process.env.HSE_CHROMIUM_EXECUTABLE;
    if (process.env.HSE_CHROMIUM_ARGS_JSON) launch.args = JSON.parse(process.env.HSE_CHROMIUM_ARGS_JSON);
    browser = await chromium.launch(launch);
    const before = await prepare(browser, origin, true);
    const baseline = await normalSnapshot(before.page);
    fs.writeFileSync(path.join(out, "normal-baseline.json"), JSON.stringify(baseline, null, 2));
    report.normalBaselineCount = baseline.length;
    report.normalBaselineSha256 = digest(baseline);
    await before.context.close();
    if (!baselineOnly) {
      const after = await prepare(browser, origin);
      const saved = await storage(after.page);
      const current = await normalSnapshot(after.page);
      report.normalAfterSha256 = digest(current);
      check(report.normalBaselineSha256 === report.normalAfterSha256, "Normal problems changed");
      const poolResult = await validatePools(after.page);
      failures.push(...poolResult.bad);
      report.generatedItems = poolResult.rows.length;
      fs.writeFileSync(path.join(out, "generated-items.json"), JSON.stringify(poolResult.rows, null, 2));
      check(poolResult.rows.length === 396, "Expected396 generated items");
      // Continue UI only after data contracts pass, to keep diagnostics focused.
      if (!poolResult.bad.length) {
        const articles = await runUi(after.page);
        fs.writeFileSync(path.join(out, "rendered-articles.json"), JSON.stringify(articles));
        report.studentStoragePreserved = JSON.stringify(saved) === JSON.stringify(await storage(after.page));
        check(report.studentStoragePreserved, "Synthetic student storage changed");
        await combinedPrint(after.page, articles);
      }
      await after.context.close();
    }
    check(report.network.attemptedMutations.length === 0, "Unexpected network mutation attempted");
    check(report.browserErrors.length === 0, "Browser exceptions occurred");
    check(report.missingResources.filter(r => /\.js$|\.css$|\.woff2$/.test(r.url)).length === 0, "Local script/style/font missing");
  } catch (error) {
    failures.push(error.stack || String(error));
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
    report.passed = failures.length === 0;
    fs.writeFileSync(path.join(out, "browser-audit.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ passed: report.passed, baselineOnly, normalCount: report.normalBaselineCount,
      generated: report.generatedItems, printPages: report.printPages?.length, failures, output: out }, null, 2));
    if (failures.length) process.exitCode = 1;
  }
})();
