"use strict";
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "algebra1-print");
let chromium;
try { ({ chromium } = require("playwright")); }
catch (_) { ({ chromium } = require(path.resolve(root, "../../../boarding-school/boarding-school-math/node_modules/playwright"))); }
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".woff2": "font/woff2" };
function startServer() {
  const server = http.createServer((request, response) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
    catch (_) { response.writeHead(400).end("Bad request"); return; }
    const file = path.resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403).end("Forbidden"); return; }
    fs.readFile(file, (error, body) => {
      if (error) { response.writeHead(error.code === "ENOENT" ? 404 : 500).end("Not found"); return; }
      response.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" }).end(body);
    });
  });
  return new Promise(resolve => server.listen(0, "127.0.0.1", () => resolve(server)));
}
async function renderPdf(browser, url, target) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  try { await page.waitForFunction(() => document.querySelectorAll("#workbook-pages > .print-page").length === 38, null, { timeout: 90000 }); } catch (error) { console.error("PDF render diagnostic", url, await page.locator("body").innerText().catch(() => "body unavailable")); throw error; }
  await page.emulateMedia({ media: "print" });
  const pageCount = await page.locator("#workbook-pages > .print-page").count();
  if (pageCount !== 38) throw new Error(`${path.basename(target)} has ${pageCount} rendered pages, expected 38`);
  const localeKey = new URL(url).searchParams.get("locale") === "zh-Hans" ? "zhHans" : new URL(url).searchParams.get("locale");
  const visiblePrompt = await page.locator(".challenge-prompt").first().innerText();
  const expectedPrompt = await page.evaluate(key => window.GFIELDAlgebra1Advanced[0].locales[key].prompt, localeKey);
  const normalize = value => value.replace(/\s+/g, "").replace(/[，,。.!?]/g, "");
  if (!normalize(visiblePrompt).includes(normalize(expectedPrompt).slice(0, 24))) throw new Error(`${path.basename(target)} prompt language/content mismatch`);
  const hasTeacherSolution = await page.locator(".challenge-solution").count() > 0;
  if (hasTeacherSolution !== (new URL(url).searchParams.get("edition") === "teacher")) throw new Error(`${path.basename(target)} has the wrong solution edition`);
  await page.pdf({ path: target, format: "A4", printBackground: true, preferCSSPageSize: true, margin: { top: "0", right: "0", bottom: "0", left: "0" } });
  await page.close();
  const pdf = fs.readFileSync(target);
  const filePageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  if (filePageCount !== 38) throw new Error(`${path.basename(target)} has ${filePageCount} PDF pages, expected 38`);
  return { pageCount: filePageCount, bytes: pdf.length };
}
async function main() {
  fs.mkdirSync(output, { recursive: true });
  const server = await startServer();
  const address = server.address();
  const browser = await chromium.launch({ headless: true });
  try {
    for (const locale of ["ko", "en", "zh-Hans"]) {
      for (const edition of ["student", "teacher"]) {
        const suffix = locale === "zh-Hans" ? "zh-sg" : locale;
        const url = `http://127.0.0.1:${address.port}/algebra1-workbook.html?view=practice&material=challenge&locale=${locale}&edition=${edition}`;
        const target = path.join(output, `algebra1-challenge-${suffix}-${edition}.pdf`);
        const result = await renderPdf(browser, url, target);
        console.log(`${path.basename(target)} · ${result.pageCount} pages · ${result.bytes} bytes`);
      }
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
