import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { destinations, mapHeight, mapWidth, mapPoint, spawn, villageRoad, walkingSpeed } from "./village-map.mjs";

const base = (process.env.GFIELD_BASE_URL || "http://127.0.0.1:8774").replace(/\/$/, "");
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : "playwright");
const browser = await chromium.launch({ headless: true });
const screenshots = process.env.GFIELD_SCREENSHOTS;
const entryUrl = `${base}/geometry/world-map/?enter=1`;
const errors = [];

async function open(options) {
  const context = await browser.newContext({ serviceWorkers: "block", ...options });
  await context.addInitScript(() => {
    localStorage.setItem("gfield-profile", JSON.stringify({ name: "Map QA", setupComplete: true }));
    localStorage.setItem("gfield-audio-muted", "true");
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (/\/geometry\/world-map\//.test(response.url()) && response.status() >= 400) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.goto(entryUrl, { waitUntil: "domcontentloaded" });
  await page.locator("#intro").waitFor({ state: "detached" });
  assert.equal(await page.locator("#mapLandmarks button").count(), destinations.length);
  assert.equal(await page.locator("canvas, #world3d").count(), 0);
  assert.equal(await page.locator(".map-stage > img").evaluate((node) => node.naturalWidth), mapWidth);
  return { context, page };
}

const readWalker = (page) => page.locator(".walker.selected").evaluate((node, [width, height]) => ({
  x: Number(node.dataset.x) * width / 100,
  y: Number(node.dataset.y) * height / 100,
  moving: node.classList.contains("moving")
}), [mapWidth, mapHeight]);
const readPatrols = (page) => page.locator(".npc-walker").evaluateAll((nodes) => nodes.map((node) => ({
  x: Number(node.dataset.x), y: Number(node.dataset.y), facing: node.dataset.facing,
  moving: node.classList.contains("moving"), character: node.dataset.character
})));

const readFacing = (page) => page.locator(".walker.selected").evaluate((node) => ({
  direction: node.dataset.facing,
  scale: Number(getComputedStyle(node).getPropertyValue("--walker-face"))
}));

async function setDestination(page, id, { touch = false } = {}) {
  await page.locator("#placeMenu summary")[touch ? "tap" : "click"]();
  await page.locator(`[data-destination="${id}"]`)[touch ? "tap" : "click"]();
  await page.locator(`#placePrompt[data-place="${id}"]`).waitFor();
}

try {
  for (const place of destinations) {
    const target = mapPoint(place.arrival);
    const route = villageRoad.route(spawn, target);
    assert(villageRoad.distance(route.at(-1), target) < .01, place.id);
    if (place.arrival[0] > 1254) assert(route.some(({ x }) => Math.abs(x - mapPoint([1190, 435]).x) < .01));
    if (place.href) {
      const response = await fetch(new URL(place.href, entryUrl), { method: "HEAD" });
      assert(response.ok, `${place.id}: ${response.status}`);
    }
  }

  const { context, page } = await open({ viewport: { width: 1440, height: 810 } });
  const initialPatrols = await readPatrols(page);
  assert.equal(new Set(initialPatrols.map(({ character }) => character)).size, 3);
  if (screenshots) await page.screenshot({ path: join(screenshots, "geometry-village-desktop.png") });
  const current = page.locator(".river-current").first();
  const offset = () => current.evaluate((node) => getComputedStyle(node).strokeDashoffset);
  const before = await offset();
  await page.waitForFunction((start) => getComputedStyle(document.querySelector(".river-current")).strokeDashoffset !== start, before);
  await page.locator("#origamiStudio").click({ position: { x: 90, y: 148 } });
  await page.locator('#placePrompt[data-place="origamiStudio"]').waitFor();
  const first = await readWalker(page);
  const then = performance.now();
  await page.waitForTimeout(650);
  const now = await readWalker(page);
  const speed = (first.x - now.x) / ((performance.now() - then) / 1000);
  assert(now.moving && speed > 65 && speed < walkingSpeed + 12, `walking speed ${speed}`);
  assert.deepEqual(await readFacing(page), { direction: "left", scale: 1 });
  (await readPatrols(page)).forEach((patrol, index) => {
    const start = initialPatrols[index];
    assert(patrol.moving && Math.hypot(patrol.x - start.x, patrol.y - start.y) > .6);
  });

  // Redirect while walking, then verify the avatar crosses the artwork's bridge.
  await setDestination(page, "spatialDistrict");
  await page.waitForFunction(() => document.querySelector(".walker.selected").dataset.facing === "right");
  assert.deepEqual(await readFacing(page), { direction: "right", scale: -1 });
  const workshopPatrol = page.locator(".npc-walker").nth(1);
  await page.waitForFunction(() => !document.querySelectorAll(".npc-walker")[1].classList.contains("moving"));
  const resting = await workshopPatrol.getAttribute("data-x");
  await page.waitForTimeout(180);
  assert.equal(await workshopPatrol.getAttribute("data-x"), resting);
  await page.waitForFunction(() => {
    const npc = document.querySelectorAll(".npc-walker")[1];
    return npc.classList.contains("moving") && npc.dataset.facing === "left";
  });
  await page.waitForFunction((width) => Number(document.querySelector(".walker.selected").dataset.x) * width / 100 >= 1170, mapWidth, { timeout: 11000 });
  const crossing = await readWalker(page);
  assert(crossing.x < 1240 && Math.abs(crossing.y - 435) < 6, JSON.stringify(crossing));
  if (screenshots) await page.screenshot({ path: join(screenshots, "geometry-village-bridge.png") });
  await page.waitForFunction(() => !document.querySelector(".walker.selected").classList.contains("moving"));
  assert(Math.abs((await readWalker(page)).x - 1518) < 1);
  await Promise.all([page.waitForURL("**/geometry/solid-vista/"), page.locator("#enterPlace").click()]);
  await context.close();

  const mobile = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const mobilePage = mobile.page;
  const touch = await mobile.context.newCDPSession(mobilePage);
  const origin = await readWalker(mobilePage);
  const stillPatrols = await readPatrols(mobilePage);
  const mapLeft = () => mobilePage.locator(".map-stage").evaluate((node) => node.getBoundingClientRect().left);
  const left = await mapLeft();
  await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 330, y: 615 }] });
  await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 100, y: 615 }] });
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  assert((await mapLeft()) < left - 100, "touch drag should pan");
  assert.deepEqual(await readWalker(mobilePage), origin, "panning should not walk");
  assert.deepEqual(await readPatrols(mobilePage), stillPatrols, "patrols should respect reduced motion");
  assert.equal(await mobilePage.locator(".river-current").first().evaluate((node) => getComputedStyle(node).animationName), "none");
  const names = new Set();
  for (const lang of ["ko", "zh", "ja", "en"]) {
    await mobilePage.locator(`.map-toolbar [data-lang="${lang}"]`).tap();
    await setDestination(mobilePage, "coordinateDistrict", { touch: true });
    await mobilePage.waitForFunction((x) => Math.abs(Number(document.querySelector(".walker.selected").dataset.x) - x) < .01, mapPoint([1475, 528]).x);
    names.add(await mobilePage.locator("#placePromptName").textContent());
    assert.equal((await readWalker(mobilePage)).moving, false);
    const toolbar = await mobilePage.locator(".map-toolbar").boundingBox();
    const map = await mobilePage.locator("#placeMenu summary").boundingBox();
    assert(map.x + map.width < toolbar.x);
    await mobilePage.waitForFunction(() => {
      const label = document.querySelector("#coordinateDistrict span").getBoundingClientRect();
      return label.left >= 0 && label.right <= innerWidth;
    }, null, { timeout: 2500 });
  }
  assert.equal(names.size, 4);
  await mobilePage.locator("#enterPlace").tap();
  await mobilePage.locator("#roadmapModal").waitFor();
  assert.equal(await mobilePage.locator("#roadmapStages .roadmap-stage").count(), 6);
  await mobilePage.locator("#roadmapClose").tap();
  if (screenshots) await mobilePage.screenshot({ path: join(screenshots, "geometry-village-mobile.png") });
  await mobile.context.close();

  const landscape = await open({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  await landscape.page.locator("#placeMenu summary").tap();
  if (screenshots) await landscape.page.screenshot({ path: join(screenshots, "geometry-village-landscape.png") });
  await landscape.context.close();
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ landmarks: destinations.length, locales: names.size, desktop: true, portrait: true, landscape: true, bridge: true, patrols: initialPatrols.length, patrolPauseAndTurn: true, leftAndRightFacing: true, approximateWalkPxPerSecond: Math.round(speed) }));
} finally {
  await browser.close();
}
