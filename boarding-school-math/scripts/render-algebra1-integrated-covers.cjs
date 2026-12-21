"use strict";
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const output = process.env.GFIELD_COVER_OUTPUT_DIR || path.resolve(root, "..", ".tmp", "algebra1-integrated-covers");
let chromium;
try { ({ chromium } = require("playwright")); }
catch (_) { ({ chromium } = require(path.resolve(root, "../../../boarding-school/boarding-school-math/node_modules/playwright"))); }
function mime(file) { return file.endsWith(".html") ? "text/html; charset=utf-8" : file.endsWith(".js") ? "text/javascript; charset=utf-8" : "text/plain; charset=utf-8"; }
(async function () {
  fs.mkdirSync(output, { recursive: true });
  const server = http.createServer((request, response) => {
    const file = path.resolve(root, "." + decodeURIComponent(new URL(request.url, "http://localhost").pathname));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { response.writeHead(404).end("Not found"); return; }
    response.writeHead(200, { "Content-Type": mime(file) }); fs.createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    for (const locale of ["ko", "en", "zh-Hans"]) {
      for (const edition of ["student", "teacher"]) {
        const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
        const url = `http://127.0.0.1:${server.address().port}/algebra1-integrated-cover.html?locale=${locale}&edition=${edition}`;
        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.emulateMedia({ media: "print" });
        const title = await page.locator("h1").innerText();
        if (title !== "Algebra 1" || !(await page.locator("#unit-list .unit").count() === 5)) throw new Error(`Cover not ready ${locale} ${edition}`);
        const filename = `algebra1-integrated-cover-${locale}-${edition}.pdf`;
        await page.pdf({ path: path.join(output, filename), format: "A4", printBackground: true, preferCSSPageSize: true, margin: { top: "0", right: "0", bottom: "0", left: "0" } });
        console.log(filename);
        await page.close();
      }
    }
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
