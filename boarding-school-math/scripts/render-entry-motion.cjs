"use strict";
// Run from boarding-school-math with Playwright Chromium and Python 3 + Pillow.
const { chromium } = require("playwright");
const { readFileSync, writeFileSync, mkdtempSync, rmSync } = require("node:fs");
const { join } = require("node:path");
const { tmpdir } = require("node:os");
const { execFileSync } = require("node:child_process");

async function render(page, folder, name, background) {
  const file = "assets/entry-" + name;
  await page.setContent(readFileSync(file + ".svg", "utf8"));
  const frames = 112;
  for (let i = 0; i < frames; i++) {
    const png = await page.evaluate(async ({ name, background, t }) => {
      const svg = document.querySelector("svg");
      const set = (id, attr, value) => document.getElementById(id).setAttribute(attr, value);
      if (name === "parabola") {
        // One unit is 24 pixels. This quadratic Bézier from the vertex is exact.
        const dx = 48 * Math.cos(t);
        const x = 106 + dx, y = 150 - dx * dx / 24;
        set("area", "d", "M106 150Q" + (106 + dx / 2) + " 150 " + x + " " + y + "V150Z");
        set("guides", "d", "M106 " + y + "H" + x + "V150");
        set("point", "transform", "translate(" + x + " " + y + ")");
      } else {
        // A traverses the major arc BC. Its angle bisector turns half as far as OA.
        const degrees = 45 * Math.sin(t);
        const a = degrees * Math.PI / 180;
        const point = (112 + 73 * Math.sin(a)) + " " + (96 - 73 * Math.cos(a));
        set("triangle", "d", "M48.78 132.5 " + point + " 175.22 132.5Z");
        set("vertex", "transform", "translate(" + point + ")");
        set("angle", "transform", "rotate(" + degrees / 2 + ")");
      }
      const canvas = document.createElement("canvas");
      canvas.width = 456;
      canvas.height = 384;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const img = new Image();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      await img.decode();
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL().split(",")[1];
    }, {name, background, t: i * 2 * Math.PI / frames});
    writeFileSync(join(folder, String(i).padStart(3, "0") + ".png"), Buffer.from(png, "base64"));
  }
  // A shared palette keeps the unchanged labels and axes stable between frames.
  execFileSync("python3", ["-c", `
from pathlib import Path
from PIL import Image
import sys
files = sorted(Path(sys.argv[1]).glob("*.png"))
palette = Image.open(files[0]).convert("RGB").quantize(colors=128)
frames = [Image.open(f).convert("RGB").quantize(palette=palette, dither=Image.Dither.NONE) for f in files]
# Reserve the exact page colour, even when edge antialiasing quantizes to a near match.
colors = frames[0].getpalette()
bg = 3 * frames[0].getpixel((0, 0))
colors[bg:bg+3] = bytes.fromhex(sys.argv[3][1:])
for frame in frames:
    frame.putpalette(colors)
frames[0].save(sys.argv[2], save_all=True, append_images=frames[1:], loop=0, duration=50, disposal=1, optimize=True)
`, folder, file + ".gif", background]);
}

(async () => {
  const browser = await chromium.launch();
  const dir = mkdtempSync(join(tmpdir(), "gmap-entry-"));
  try {
    const page = await browser.newPage();
    await render(page, dir, "parabola", "#eaf2ff");
    await render(page, dir, "circle", "#153965");
  } finally {
    await browser.close();
    rmSync(dir, { recursive: true, force: true });
  }
})();
