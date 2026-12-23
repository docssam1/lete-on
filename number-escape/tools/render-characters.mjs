// 입체 캐릭터를 그림으로 찍는다(ui · pick · wide를 붙이면 그 이름으로 시작하는 것만): node number-escape/tools/render-characters.mjs → assets/ch-<이름>[-표정].webp (캐릭터를 고치면 다시 돌린다)
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");
const root = path.resolve(import.meta.dirname, "../.."), out = path.join(root, "number-escape/assets");
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (q.url === "/") { s.setHeader("content-type", "text/html"); return s.end("<body></body>"); } fs.readFile(f, (e, b) => { s.setHeader("content-type", f.endsWith("js") ? "text/javascript" : "application/octet-stream"); e ? (s.statusCode = 404, s.end()) : s.end(b); }); }).listen(0);
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ reducedMotion: "reduce" }); p.on("pageerror", (e) => console.log("ERR", e.message));
await p.goto(`http://localhost:${srv.address().port}/`);
const shots = await p.evaluate(async (only) => {
  globalThis.__KEEP_BUFFER = true; const { createStage, buildCharacter } = await import("/number-escape/char3d.js"); const res = {};
  const cv = document.createElement("canvas"), st = createStage(cv, { dpr: 1 }); st.frame(720, 960);
  for (const k of only ? [] : ["key"]) for (const m of ["", "happy", "oops", "sleep"]) {
    const c = buildCharacter(k, k === "key" ? { color: 0x35a23c } : {}); c.setMood(m); c.root.rotation.y = -0.16; st.scene.add(c.root); st.render();
    const o = document.createElement("canvas"); o.width = 360; o.height = 480; const x = o.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(cv, 0, 0, 360, 480);
    res[k + (m ? "-" + m : "")] = o.toDataURL("image/webp", 0.9); st.scene.remove(c.root);
  }
  await new FontFace("Pretendard Escape", "url(/number-escape/assets/pretendard-var.woff2)", { weight: "100 700" }).load().then((f) => document.fonts.add(f));
  const { createLab } = await import("/number-escape/lab3d.js"); for (const [n, k, w, h, th = 0] of [["crate", "crate", 560, 400], ["gem-0", "gem", 200, 200, 0], ["gem-1", "gem", 200, 200, 1], ["gem-2", "gem", 200, 200, 2], ["tile", "tile", 320, 256]].filter(([n]) => !only || n.startsWith(only))) { const lab = createLab(); const d = document.createElement("div"); d.style.cssText = "width:640px;height:480px"; document.body.append(d); lab.attach(d); lab.view("work", true); lab.theme(th); lab.render(); res[n] = lab.still(k, w, h); lab.destroy(); d.remove(); }
  { const lab = createLab(), d = document.createElement("div"); d.style.cssText = "width:640px;height:480px"; document.body.append(d); lab.attach(d); for (const [n, k, w, h] of [["pick-case-book", "case", 760, 560], ["pick-mission", "game", 760, 560], ["pick-split", "g-split", 760, 560], ["pick-even", "g-even", 760, 560], ["pick-more", "g-more", 760, 560], ["pick-sheet", "sheet", 760, 560], ["wide-mission", "w-mission", 1500, 352], ["wide-split", "w-split", 1500, 352], ["wide-even", "w-even", 1500, 352], ["wide-more", "w-more", 1500, 352], ["ui-plate", "plate", 900, 700], ["ui-screen", "screen", 900, 420], ["ui-paper", "paper", 700, 500], ["ui-frame", "frame", 760, 760], ["ui-key-cream", "key-cream", 320, 220], ["ui-key-green", "key-green", 320, 220], ["ui-key-yellow", "key-yellow", 320, 220], ["ui-key-off", "key-off", 320, 220]].filter(([n]) => !only || n.startsWith(only))) res[n] = lab.part(k, w, h); lab.destroy(); }
  { const { buildTower } = await import("/number-escape/tower3d.js"), lab = createLab({ tower: buildTower }), d = document.createElement("div"); d.style.cssText = "width:640px;height:480px"; document.body.append(d); lab.attach(d); for (const [n, k, w, h] of [["pick-case-story", "case", 760, 560], ["pick-lamp", "g-mission", 760, 560], ["wide-lamp", "w-mission", 1500, 352]].filter(([n]) => !only || n.startsWith(only))) res[n] = lab.part(k, w, h); lab.destroy(); }
  return res;
}, process.argv[2] || "");
for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(out, `${/^key/.test(k) ? "ch-" : ""}${k}.webp`), Buffer.from(v.split(",")[1], "base64"));
console.log(Object.keys(shots).length, "장"); await b.close(); srv.close();
