"use strict";
// 2026-11-29: 6-2 3단원 예제 1-2·Mission 5·Mission 6 학습 그림 15장(assets/source-6-2-operations-v3/*.png)의 출처를 다시 증명한다.
// 예전 내보내기 페이지(manifest runtimeHashes의 source-6-2-stack-operation-review.html, sha256 6e4af94e…)는 Windows 작업본에만 있었고 사라졌다.
// 다시 만든 같은 이름의 페이지를 감사용 정적 서버로 열어 15장을 증거 폴더에 다시 내보내고, 저장소 그림과 바이트·픽셀로 비교한다.
// 저장소 그림·manifest.json은 읽기만 한다(쓰지 않는다).
//
// 실행(저장소 루트에서):
//   HSE_EVIDENCE_ROOT=/절대/증거/폴더 HSE_CHROMIUM_EXECUTABLE=/크롬/실행파일 HSE_PLAYWRIGHT_PATH=/playwright \
//   [HSE_STACK_OPERATION_BASE_URL=http://127.0.0.1:18961/hselementary/question-bank/] node hselementary/question-bank/audit-evidence/stack-operation/build.cjs
//   BASE_URL이 없으면 audit-static-server.cjs를 포트 HSE_STACK_OPERATION_PORT(기본 18961)로 직접 띄웠다가 끈다.
// 결과: $HSE_EVIDENCE_ROOT/stack-operation/ (또는 HSE_STACK_OPERATION_EVIDENCE_DIR)
//   rerendered/<15장>.png, diff/<파일>-diff.png(차이 있는 화소 표시), reexport-result.json
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto"), zlib = require("node:zlib");
const { spawn } = require("node:child_process");
const assert = require("node:assert/strict");
const { evidenceDir } = require("../../audit-evidence-path.js");
const { compareImages, decodePng, encodePng, TOLERANCE } = require("./compare.cjs");

const bank = path.resolve(__dirname, "..", "..");
const assetRoot = "assets/source-6-2-operations-v3";
const pageFile = "source-6-2-stack-operation-review.html";
const sha = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const textSha = file => sha(fs.readFileSync(path.join(bank, file), "utf8").replaceAll("\r\n", "\n"));

async function startServer() {
  if (process.env.HSE_STACK_OPERATION_BASE_URL) return { base: new URL(process.env.HSE_STACK_OPERATION_BASE_URL), stop() {} };
  const port = Number(process.env.HSE_STACK_OPERATION_PORT || 18961);
  const child = spawn(process.execPath, [path.join(bank, "audit-static-server.cjs"), String(port), path.resolve(bank, "..", "..")], { stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((resolve, reject) => {
    child.once("error", reject); child.once("exit", code => reject(new Error(`static server exited ${code}`)));
    child.stdout.on("data", chunk => { if (String(chunk).includes("audit static server")) resolve(); });
  });
  return { base: new URL(`http://127.0.0.1:${port}/hselementary/question-bank/`), stop() { child.kill(); } };
}

async function main() {
  const out = evidenceDir("HSE_STACK_OPERATION_EVIDENCE_DIR", "stack-operation");
  const manifestBytes = fs.readFileSync(path.join(bank, assetRoot, "manifest.json"));
  const manifest = JSON.parse(manifestBytes);
  assert.equal(manifest.assets.length, 15);
  const executable = process.env.HSE_CHROMIUM_EXECUTABLE;
  assert(executable && fs.existsSync(executable), "Set HSE_CHROMIUM_EXECUTABLE");
  const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");
  fs.mkdirSync(path.join(out, "rerendered"), { recursive: true }); fs.mkdirSync(path.join(out, "diff"), { recursive: true });
  const runtimeFiles = ["source-6-2-stack-models.js", "source-6-2-stack-renderer.mjs", "source-6-2-stack-operations.js", pageFile];
  const runtimeHashes = Object.fromEntries(runtimeFiles.map(file => [file, textSha(file)]));
  const server = await startServer();
  // 예전 내보내기와 같은 조건: 소프트웨어 WebGL(SwiftShader), 화면 배율 1, 창 1280×1000.
  const browser = await chromium.launch({ headless: true, executablePath: executable, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const rows = [], errors = [];
  let fontSource = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1 });
    page.on("pageerror", error => errors.push(error.message));
    // 감사용 서버와, 앱(styles.css)과 같은 Pretendard 웹 글꼴(jsDelivr)만 받는다.
    const fontOrigin = "https://cdn.jsdelivr.net", fontRequests = [];
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin === server.base.origin) return route.continue();
      if (url.origin === fontOrigin && url.pathname.startsWith("/gh/orioncactus/pretendard@v1.3.9/")) { fontRequests.push(url.pathname); return route.continue(); }
      return route.abort("blockedbyclient");
    });
    await page.goto(new URL(pageFile, server.base).href, { waitUntil: "load" });
    await page.waitForFunction(() => window.operationReview?.ready, null, { timeout: 30000 });
    const plan = await page.evaluate(() => window.operationReview.plan);
    assert.deepEqual(plan.map(p => p.file).sort(), manifest.assets.map(a => a.file).sort(), "Page plan must name the same 15 files as the manifest");
    for (const asset of manifest.assets) {
      const result = await page.evaluate(file => window.operationReview.render(file), asset.file);
      assert.equal(result.sourceItemId, asset.sourceItemId); assert.equal(result.variant, asset.variant); assert.equal(result.phase, asset.phase);
      const bytes = Buffer.from(result.dataUrl.slice("data:image/png;base64,".length), "base64");
      fs.writeFileSync(path.join(out, "rerendered", asset.file), bytes);
      const repoBytes = fs.readFileSync(path.join(bank, assetRoot, asset.file));
      assert.equal(sha(repoBytes), asset.sha256, `Repository PNG changed: ${asset.file}`);
      const textBoxes = [
        ...result.directions.map(d => ({ kind: "direction", name: d.name, cx: d.left * 2, cy: d.top * 2, chars: [...d.name].length, fontSize: manifest.exportSettings.directionFontSize * 2 })),
        ...result.annotations.map(a => ({ kind: "annotation", name: a.text, cell: a.cell.join(","), cx: a.left * 2, cy: a.top * 2, chars: 1, fontSize: manifest.exportSettings.annotationFontSize * 2 }))
      ];
      const comparison = compareImages(decodePng(repoBytes), decodePng(bytes), textBoxes);
      if (comparison.diffImage) fs.writeFileSync(path.join(out, "diff", asset.file.replace(/\.png$/, "-diff.png")), encodePng(comparison.diffImage));
      delete comparison.diffImage;
      rows.push({ file: asset.file, sourceItemId: asset.sourceItemId, variant: asset.variant, phase: asset.phase,
        repoSha256: asset.sha256, rerenderedSha256: sha(bytes), rerenderedByteLength: bytes.length, byteIdentical: bytes.equals(repoBytes),
        glyphPixels: { manifest: asset.glyphPixels, rerendered: result.glyphPixels }, heights: result.heights, markedCells: result.markedCells, textBoxes, ...comparison });
      console.log(`${asset.file}: ${bytes.equals(repoBytes) ? "byte-identical" : `diff ${(comparison.diffRatio * 100).toFixed(3)}% max ${comparison.maxChannelDiff} geometry ${comparison.geometry.unmatchedInk} text-shift ${comparison.text.maxCentroidShift.toFixed(1)}px`} ${comparison.withinTolerance ? "OK" : "OUT OF TOLERANCE"}`);
    }
    assert.deepEqual(errors, []);
    assert(fontRequests.some(p => p.endsWith(".css")) && fontRequests.some(p => /Pretendard-Regular\.woff2?$/.test(p)), "Pretendard 400 must come from the same CDN stylesheet as styles.css");
    fontSource = [...new Set(fontRequests)];
  } finally { await browser.close(); server.stop(); }
  const result = {
    schemaVersion: 1, generatedAt: new Date().toISOString(), purpose: "Re-export the 15 V3 operation PNGs with the rebuilt export page and compare with the repository PNGs.",
    platform: `${process.platform}-${process.arch}`, chromium: path.basename(executable),
    lostPage: { file: pageFile, manifestSha256: manifest.runtimeHashes[pageFile], note: "Original export page existed only in a Windows worktree and is lost; the rebuilt page has a different hash." },
    rebuiltPageSha256: runtimeHashes[pageFile], runtimeHashes, manifestSha256: sha(manifestBytes), exportSettings: manifest.exportSettings, cameraDirection: manifest.cameraDirection,
    fontSource,
    tolerance: TOLERANCE, byteIdentical: rows.filter(r => r.byteIdentical).length, withinTolerance: rows.filter(r => r.withinTolerance).length, rows,
    status: rows.every(r => r.withinTolerance) ? "passed" : "failed"
  };
  fs.writeFileSync(path.join(out, "reexport-result.json"), JSON.stringify(result, null, 2) + "\n");
  console.log(`${result.status.toUpperCase()}: ${result.byteIdentical}/15 byte-identical, ${result.withinTolerance}/15 within tolerance -> ${path.join(out, "reexport-result.json")}`);
  if (result.status !== "passed") process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
