import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : "playwright");
const base = (process.env.GFIELD_BASE_URL || "http://127.0.0.1:8774").replace(/\/$/, "");
const browser = await chromium.launch({ headless: true });
const errors = [];

async function open({ level = 1, problemIndex = 0, touch = false } = {}) {
  const context = await browser.newContext({
    serviceWorkers: "block",
    viewport: touch ? { width: 844, height: 390 } : { width: 1180, height: 790 },
    hasTouch: touch,
    isMobile: touch
  });
  await context.addInitScript(({ level, problemIndex }) => {
    localStorage.setItem("gfield-language", "ko");
    localStorage.setItem("gfield-audio-muted", "true");
    localStorage.setItem("gfield-profile", JSON.stringify({
      progress: { copyBuild: { levelIndex: level - 1, problemIndex } }
    }));
  }, { level, problemIndex });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/geometry/games/copy-build/?level=${level}`, { waitUntil: "domcontentloaded" });
  const canvas = page.locator("#buildCanvas canvas");
  await canvas.waitFor();
  await page.locator("#viewTop")[touch ? "tap" : "click"]();
  const box = await canvas.boundingBox();
  return { context, page, canvas, center: { x: box.x + box.width / 2, y: box.y + box.height / 2 } };
}

async function stock(page) {
  return Number((await page.locator("#woodPileCount").textContent()).slice(1));
}

try {
  const wood = await open();
  const { page, center } = wood;
  assert.match(await page.locator("#guideMessage").textContent(), /칸을 눌러/);
  assert.equal(await stock(page), 4);
  assert.equal(await page.locator(".pile-cubes > span:not([hidden])").count(), 4);
  const boardBefore = await wood.canvas.screenshot();
  await page.mouse.click(center.x, center.y);
  assert.equal(await stock(page), 3);
  assert.equal(await page.locator(".pile-cubes > span:not([hidden])").count(), 3);
  assert.notDeepEqual(await wood.canvas.screenshot(), boardBefore, "renderer did not show the newly placed cube");
  await page.mouse.click(center.x, center.y);
  assert.equal(await stock(page), 2, "tap on an occupied cell must stack, not start a drag");

  const pile = await page.locator("#cubePile").boundingBox();
  await page.mouse.move(center.x, center.y);
  await page.mouse.down();
  await page.mouse.move(pile.x + pile.width / 2, pile.y + pile.height / 2, { steps: 6 });
  await page.mouse.up();
  assert.equal(await stock(page), 3, "returning the top cube restores one item");

  for (let i = 0; i < 4; i += 1) await page.mouse.click(center.x, center.y);
  assert.equal(await stock(page), 0, "extra taps must not consume nonexistent cubes");
  assert.equal(await page.locator(".pile-cubes > span:not([hidden])").count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem("gfield-rewarded-games")), null);
  await page.locator("#resetBuild").click();
  assert.equal(await stock(page), 4, "clearing the board restores the tray");
  await wood.context.close();

  const color = await open({ touch: true, problemIndex: 5 });
  const colorButtons = color.page.locator("#colorTray button:not([hidden])");
  const inventoryBefore = await colorButtons.allTextContents();
  assert.equal(await color.page.locator("#colorTray button.active").count(), 0);
  await color.page.touchscreen.tap(color.center.x, color.center.y);
  assert.deepEqual(await colorButtons.allTextContents(), inventoryBefore, "color tap requires a selection");
  const button = colorButtons.last();
  const colorKey = await button.getAttribute("data-cube-color");
  const count = color.page.locator(`#colorTray button[data-cube-color="${colorKey}"] strong`);
  const startingColor = Number((await count.textContent()).slice(1));
  assert(startingColor > 0);
  await button.tap();
  assert.equal(await button.getAttribute("aria-pressed"), "true");
  assert.equal(Number((await count.textContent()).slice(1)), startingColor, "selection does not debit stock");
  await color.page.touchscreen.tap(color.center.x, color.center.y);
  assert.equal(Number((await count.textContent()).slice(1)), startingColor - 1, "first touch uses exactly one selected color");
  await color.context.close();

  const levelTwo = await open({ level: 2, touch: true });
  const start = await stock(levelTwo.page);
  assert.equal(start, 6, "level 2 opens with the full wood supply");
  assert.match(await levelTwo.page.locator("#handStatus").textContent(), /끌어다 놓아요/);
  const levelTwoTray = await levelTwo.page.locator("#cubePile").boundingBox();
  const levelTwoSource = { x: levelTwoTray.x + levelTwoTray.width / 2, y: levelTwoTray.y + levelTwoTray.height / 2 };
  const touchInput = await levelTwo.context.newCDPSession(levelTwo.page);
  const dragLevelTwoCube = async (target) => {
    await touchInput.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [levelTwoSource] });
    for (let step = 1; step <= 8; step += 1) {
      const x = levelTwoSource.x + (target.x - levelTwoSource.x) * step / 8;
      const y = levelTwoSource.y + (target.y - levelTwoSource.y) * step / 8;
      await touchInput.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] });
    }
    await touchInput.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  await levelTwo.page.touchscreen.tap(levelTwo.center.x, levelTwo.center.y);
  assert.equal(await stock(levelTwo.page), start, "a bare board tap must not build");
  await levelTwo.page.touchscreen.tap(levelTwoSource.x, levelTwoSource.y);
  await levelTwo.page.touchscreen.tap(levelTwo.center.x, levelTwo.center.y);
  assert.equal(await stock(levelTwo.page), start, "tapping the tray then board must not build in level 2");
  await dragLevelTwoCube({ x: 3, y: 3 });
  assert.equal(await stock(levelTwo.page), start, "dropping outside the board must not charge the tray");
  await dragLevelTwoCube(levelTwo.center);
  assert.equal(await stock(levelTwo.page), start - 1, "a valid level 2 drag uses one cube");
  await levelTwo.page.touchscreen.tap(levelTwo.center.x, levelTwo.center.y);
  assert.equal(await stock(levelTwo.page), start - 1, "tapping an occupied square must not stack or return a cube");
  await dragLevelTwoCube(levelTwo.center);
  assert.equal(await stock(levelTwo.page), start - 2, "another drag stacks a second cube");
  assert.equal(await levelTwo.page.locator(".pile-cubes > span:not([hidden])").count(), start - 2);
  await levelTwo.page.locator("#resetBuild").tap();
  assert.equal(await stock(levelTwo.page), start, "level 2 reset restores the supply");
  await levelTwo.context.close();

  const levelThree = await open({ level: 3 });
  const levelThreeStock = await stock(levelThree.page);
  await levelThree.page.mouse.click(levelThree.center.x, levelThree.center.y);
  assert.equal(await stock(levelThree.page), levelThreeStock, "level 3 keeps tray-first wood placement");
  await levelThree.context.close();

  const colorDrag = await open({ level: 2, problemIndex: 5 });
  const dragButton = colorDrag.page.locator("#colorTray button:not([hidden])").first();
  const dragKey = await dragButton.getAttribute("data-cube-color");
  const dragCount = colorDrag.page.locator(`#colorTray button[data-cube-color="${dragKey}"] strong`);
  const beforeDrag = Number((await dragCount.textContent()).slice(1));
  await dragButton.click();
  await colorDrag.page.mouse.click(colorDrag.center.x, colorDrag.center.y);
  assert.equal(Number((await dragCount.textContent()).slice(1)), beforeDrag, "tapping a level 2 color does not enable tap placement");
  const trayBox = await dragButton.boundingBox();
  const mouse = colorDrag.page.mouse;
  await mouse.move(trayBox.x + trayBox.width / 2, trayBox.y + trayBox.height / 2);
  await mouse.down();
  await mouse.move(colorDrag.center.x, colorDrag.center.y, { steps: 10 });
  await mouse.up();
  assert.equal(Number((await dragCount.textContent()).slice(1)), beforeDrag - 1, "color drag still places one cube");
  await colorDrag.context.close();

  assert.deepEqual(errors, []);
  console.log("Level 1 wood and color taps, Level 2 drag-only wood and color, stock conservation and Level 3 wood guard verified.");
} finally {
  await browser.close();
}
