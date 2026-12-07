"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function parseArgs(argv) {
  const args = {
    selector: ".geometry-diagram",
    output: path.join(os.tmpdir(), "gfield-geometry-layout-audit.json")
  };
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (key === "--url") args.url = argv[++index];
    else if (key === "--selector") args.selector = argv[++index];
    else if (key === "--output") args.output = argv[++index];
    else if (key === "--chrome") args.chrome = argv[++index];
    else if (key === "--playwright") args.playwright = argv[++index];
    else throw new Error(`알 수 없는 옵션: ${key}`);
  }
  if (!args.url) throw new Error("--url이 필요합니다.");
  return args;
}

const args = parseArgs(process.argv.slice(2));
const runtime = path.join(process.env.USERPROFILE || "", ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules");
const { chromium } = require(args.playwright || process.env.HSE_PLAYWRIGHT_PATH || path.join(runtime, "playwright"));

async function inspectProfile(page, profile, selector) {
  await page.setViewportSize(profile.viewport);
  await page.goto(args.url, { waitUntil: "domcontentloaded" });
  await page.locator(selector).first().waitFor({ state: "visible" });
  return page.locator(selector).evaluateAll((svgs, profileName) => {
    const overlaps = (a, b, gap = 0) => a.left - gap < b.right && a.right + gap > b.left && a.top - gap < b.bottom && a.bottom + gap > b.top;
    const inside = (point, rect, gap = 1.5) => point.x >= rect.left - gap && point.x <= rect.right + gap && point.y >= rect.top - gap && point.y <= rect.bottom + gap;
    const screenPoint = (element, x, y) => {
      const point = element.ownerSVGElement.createSVGPoint();
      point.x = x;
      point.y = y;
      return point.matrixTransform(element.getScreenCTM());
    };
    const sampleShape = element => {
      const tag = element.tagName.toLowerCase();
      if (tag === "line") {
        const a = screenPoint(element, Number(element.getAttribute("x1")), Number(element.getAttribute("y1")));
        const b = screenPoint(element, Number(element.getAttribute("x2")), Number(element.getAttribute("y2")));
        return Array.from({ length: 41 }, (_, index) => ({ x: a.x + (b.x - a.x) * index / 40, y: a.y + (b.y - a.y) * index / 40 }));
      }
      if (tag === "path" && typeof element.getTotalLength === "function") {
        const length = element.getTotalLength();
        const count = Math.max(12, Math.ceil(length / 2));
        return Array.from({ length: count + 1 }, (_, index) => {
          const point = element.getPointAtLength(length * index / count);
          return screenPoint(element, point.x, point.y);
        });
      }
      if (tag === "polyline" || tag === "polygon") {
        const points = [...element.points].map(point => screenPoint(element, point.x, point.y));
        const output = [];
        const limit = tag === "polygon" ? points.length : points.length - 1;
        for (let index = 0; index < limit; index += 1) {
          const a = points[index];
          const b = points[(index + 1) % points.length];
          const count = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2));
          for (let step = 0; step <= count; step += 1) output.push({ x: a.x + (b.x - a.x) * step / count, y: a.y + (b.y - a.y) * step / count });
        }
        return output;
      }
      return [];
    };

    return svgs.map((svg, svgIndex) => {
      const failures = [];
      const svgRect = svg.getBoundingClientRect();
      const texts = [...svg.querySelectorAll("text")].filter(text => {
        const style = getComputedStyle(text);
        return style.display !== "none" && style.visibility !== "hidden" && text.getBoundingClientRect().width > 0;
      });
      const shapes = [...svg.querySelectorAll("line,path,polyline,polygon")].filter(shape => !shape.matches("[data-layout-ignore], [data-layout-overlap-ok]"));
      const entries = texts.map(text => ({
        text,
        value: (text.textContent || "").trim(),
        rect: text.getBoundingClientRect(),
        role: text.dataset.layoutRole || [...text.classList].find(name => /label|number|point/.test(name)) || "text"
      }));

      entries.forEach((entry, index) => {
        const rect = entry.rect;
        const fontSize = parseFloat(getComputedStyle(entry.text).fontSize);
        if (rect.left < svgRect.left - 1 || rect.right > svgRect.right + 1 || rect.top < svgRect.top - 1 || rect.bottom > svgRect.bottom + 1) {
          failures.push({ kind: "label-outside-svg", label: entry.value, role: entry.role });
        }
        if (fontSize < 10) failures.push({ kind: "undersized-label", label: entry.value, role: entry.role, fontSize });
        for (let otherIndex = index + 1; otherIndex < entries.length; otherIndex += 1) {
          const other = entries[otherIndex];
          if (overlaps(rect, other.rect, 1)) failures.push({ kind: "label-label-overlap", label: entry.value, other: other.value });
        }
        if (entry.text.matches("[data-layout-overlap-ok]")) return;
        shapes.forEach(shape => {
          if (entry.text.dataset.labelFor && entry.text.dataset.labelFor === shape.id) return;
          if (sampleShape(shape).some(point => inside(point, rect))) {
            failures.push({
              kind: "label-stroke-overlap",
              label: entry.value,
              role: entry.role,
              shape: {
                tag: shape.tagName.toLowerCase(),
                id: shape.id || "",
                className: shape.getAttribute("class") || "",
                hand: shape.dataset.hand || "",
                tick: shape.dataset.tickIndex || ""
              }
            });
          }
        });
      });

      return {
        profile: profileName,
        index: svgIndex,
        className: svg.getAttribute("class") || "",
        ariaLabel: svg.getAttribute("aria-label") || "",
        textCount: entries.length,
        failures
      };
    });
  }, profile.name);
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: args.chrome || process.env.HSE_CHROMIUM_EXECUTABLE || "C:/Program Files/Google/Chrome/Application/chrome.exe"
  });
  const page = await browser.newPage();
  const profiles = [
    { name: "desktop", viewport: { width: 1440, height: 1100 } },
    { name: "mobile-390", viewport: { width: 390, height: 900 } }
  ];
  try {
    const results = [];
    for (const profile of profiles) results.push(...await inspectProfile(page, profile, args.selector));
    const failures = results.flatMap(result => result.failures.map(failure => ({ ...failure, profile: result.profile, svgIndex: result.index, className: result.className })));
    const report = { url: args.url, selector: args.selector, diagrams: results.length, failures, results };
    fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true });
    fs.writeFileSync(args.output, JSON.stringify(report, null, 2));
    if (failures.length) throw new Error(`기하 도식 충돌 ${failures.length}건: ${path.resolve(args.output)}`);
    console.log(`기하 도식 조판 검사 통과: ${results.length}개 렌더 · 충돌 0`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
