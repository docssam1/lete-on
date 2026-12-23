"use strict";
// 2026-11-29: 4-1 실력 교재 감사(브라우저).
// - 교재 고르기: 4-1에서만 보이고, 심화·실력 단원이 서로 섞이지 않는다. 난이도 이름·문제지 머리글이 교재를 따른다.
// - 실력 유형: id가 겹치지 않고, 데이터(source-4-1-silryeok-data.js)와 화면 유형 수가 같다.
// - 심화를 복사한 유형: 세 난이도 × 시드 2개에서 문제·답이 나오고, 복사한 심화 유형과 같은 문제를 낸다(생성기 위임 확인).
// - 실력 전용 검증 3문항(pool) 유형: 세 문항이 모두 다르고, 문제·답·풀이가 비어 있지 않으며 깨진 글자가 없다. pool[0]만 원문(sourceExact).
// - 잠근 유형: 생성되지 않고 화면에서 '검수 대기'로 선택할 수 없다.
// 사용: HSE_BASE_URL=http://127.0.0.1:<포트>/hselementary/question-bank/ node source-4-1-silryeok-browser-audit.js
//       (없으면 audit-static-server.cjs를 잠시 띄운다)
const assert = require("node:assert/strict");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");

async function withServer(run) {
  if (process.env.HSE_BASE_URL) return run(process.env.HSE_BASE_URL);
  const port = 18700 + Math.floor(Math.random() * 200);
  const server = spawn(process.execPath, [path.join(__dirname, "audit-static-server.cjs"), String(port), path.resolve(__dirname, "..", "..")], { stdio: "ignore" });
  await new Promise(resolve => setTimeout(resolve, 600));
  try { return await run(`http://127.0.0.1:${port}/hselementary/question-bank/`); } finally { server.kill(); }
}

withServer(async base => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.HSE_CHROMIUM_EXECUTABLE || undefined });
  try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route(/cdn\.jsdelivr\.net/, route => route.abort());
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 90000 });
  // 유형 행(.tree-type)은 단원을 펼친 뒤에만 생긴다. 첫 렌더의 접힌 상태에서
  // 준비 조건으로 기다리면 데이터가 모두 로드돼도 영원히 나타나지 않는다.
  await page.waitForFunction(() => window.HSE_CURRICULUM && window.HSE_GENERATORS && (window.HSE_SILRYEOK_41_DATA || window.HSE_SILRYEOK_DATA) && document.querySelector("#typeList .tree-unit"), { timeout: 90000 });

  const model = await page.evaluate(() => {
    const G = window.HSE_GENERATORS, datasets = [window.HSE_SILRYEOK_41_DATA, ...(window.HSE_SILRYEOK_DATA || [])].filter(Boolean), curriculum = window.HSE_CURRICULUM;
    const all = curriculum.semesters.flatMap(s => s.units.flatMap(u => u.subunits.flatMap(g => g.types.map(t => ({ t, s, u })))));
    const ids = all.map(x => x.t.id);
    const byId = new Map(all.map(x => [x.t.id, x.t]));
    const silUnits = curriculum.semesters.flatMap(s => s.units.filter(u => u.book === "silryeok").map(u => ({ semester: s.id, id: u.id })));
    const dataEntries = datasets.flatMap(data => data.units.flatMap(u => u.subunits.flatMap(g => g.types.map(type => ({ data, type })))));
    const dataTypes = dataEntries.map(entry => entry.type);
    const dataSemesters = datasets.map(data => data.semesterId);
    const sil = all.filter(x => x.u.book === "silryeok").map(x => x.t);
    const dataIds = new Set(dataTypes.map(type => type.id));
    const runtimePractice = sil.filter(type => !dataIds.has(type.id));
    const strip = html => { const d = document.createElement("div"); d.innerHTML = String(html ?? ""); return d.textContent.replace(/\s+/g, " ").trim(); };
    const copy = [], locked = [], pooled = [], practice = [], problems = [];
    for (const type of sil) {
      if (type.book !== "silryeok") problems.push(`${type.id}: book`);
      if (type.reviewLocked) {
        locked.push(type.id);
        if (G.generatorKey(type)) problems.push(`${type.id}: locked type has a generator key`);
        if (G.generate(type, 3, 0, 1, 0)) problems.push(`${type.id}: locked type generated`);
        continue;
      }
      if (!dataIds.has(type.id)) {
        practice.push(type.id);
        if (!/^4-1s-u[1-4]-practice-\d+-original$/.test(type.id) || type.sourceSection !== "practice" || type.sourceVerified !== true || type.generationMode !== "fixed-verified-pool") {
          problems.push(`${type.id}: unsupported runtime practice type`);
          continue;
        }
        if (!Number.isInteger(type.verifiedVariantCount) || type.verifiedVariantCount < 1) problems.push(`${type.id}: invalid verified variant count`);
        if (!G.generatorKey(type) || G.generatorKey(type) !== type.generatorKey) problems.push(`${type.id}: runtime practice generator key`);
        for (let variant = 0; variant < (type.verifiedVariantCount || 0); variant++) {
          const q = G.generate(type, 3, 0, 5, variant), x = Array.isArray(q) ? q[0] : q;
          if (!x || !strip(x.prompt) || !strip(x.answer) || !strip(x.solution)) { problems.push(`${type.id}/v${variant}: empty`); continue; }
          if (/undefined|NaN|\$\{|\[object/.test(strip(x.prompt) + strip(x.answer) + strip(x.solution))) problems.push(`${type.id}/v${variant}: broken text`);
          if (x.sourceExact !== (variant === 0)) problems.push(`${type.id}/v${variant}: sourceExact`);
        }
        continue;
      }
      if (type.silryeokPoolKey) {
        pooled.push(type.id);
        if (G.generatorKey(type) !== type.silryeokPoolKey) problems.push(`${type.id}: pool key`);
        const seen = new Set();
        for (const variant of [0, 1, 2]) {
          const q = G.generate(type, 3, 0, 5, variant), x = Array.isArray(q) ? q[0] : q;
          if (!x || !strip(x.prompt) || !strip(x.answer) || !strip(x.solution)) { problems.push(`${type.id}/v${variant}: empty`); continue; }
          if (/undefined|NaN|\$\{|\[object/.test(strip(x.prompt) + strip(x.answer) + strip(x.solution))) problems.push(`${type.id}/v${variant}: broken text`);
          if (x.sourceExact !== (variant === 0 && !x.sourceReconstructed)) problems.push(`${type.id}/v${variant}: sourceExact`);
          if (x.sourceReconstructed && !x.sourceReconstructionNote) problems.push(`${type.id}/v${variant}: 재구성 사유 없음`);
          seen.add(String(x.prompt).replace(/data-pool-index="\d+"/g, "")); // 그림만 다른 문항도 서로 다른 문항으로 본다
        }
        if (seen.size !== 3) problems.push(`${type.id}: three pool prompts must differ`);
        continue;
      }
      const source = byId.get(type.copyOfTypeId);
      if (!source || source.reviewLocked || source.book === "silryeok") { problems.push(`${type.id}: bad copy source ${type.copyOfTypeId}`); continue; }
      // 2026-11-30: 심화 4-1 6단원 개념탐구 3·5 중 심화 원문으로 바뀐 유형(source-4-1-u6-simhwa.js)은 실력 쪽이 옛(실력 원문) 생성기를 계속 쓴다.
      //   그 경우 심화 유형과 같은 문제가 아니라 "심화의 새 3문항과 다른 문제"를 내는지 본다.
      const replacedSimhwa = (window.HSE_SIMHWA41_U6_REPLACED || []).includes(source.id);
      if (replacedSimhwa) {
        copy.push(type.id);
        for (const seed of [11, 29]) {
          const a = G.generate(type, 3, 0, seed, source.variant ?? 0), b = G.generate(source, 3, 0, seed, 0);
          const x = Array.isArray(a) ? a[0] : a, y = Array.isArray(b) ? b[0] : b;
          if (!x || !strip(x.prompt) || x.answer === undefined || x.answer === "") problems.push(`${type.id}/${seed}: empty`);
          else if (y && strip(x.prompt) === strip(y.prompt)) problems.push(`${type.id}/${seed}: 실력 복사가 바뀐 심화 문제를 냄`);
        }
        continue;
      }
      if (G.generatorKey(type) !== G.generatorKey(source)) problems.push(`${type.id}: generator key differs from ${source.id}`);
      copy.push(type.id);
      for (const offset of [-1, 0, 1]) for (const seed of [11, 29]) {
        const variant = type.generationMode === "fixed-verified-pool" ? 0 : source.variant ?? 0;
        const a = G.generate(type, 3, offset, seed, variant), b = G.generate(source, 3, offset, seed, variant);
        const x = Array.isArray(a) ? a[0] : a, y = Array.isArray(b) ? b[0] : b;
        if (!x || !strip(x.prompt) || x.answer === undefined || x.answer === "") problems.push(`${type.id}/${offset}/${seed}: empty`);
        else if (strip(x.prompt) !== strip(y && y.prompt) || strip(x.answer) !== strip(y && y.answer)) problems.push(`${type.id}/${offset}/${seed}: differs from ${source.id}`);
        if (/undefined|NaN|\$\{/.test(strip(x && x.prompt) + strip(x && x.answer))) problems.push(`${type.id}/${offset}/${seed}: broken text`);
      }
    }
    return {
      duplicateIds: ids.length - new Set(ids).size, silUnits, dataSemesters, dataTypes: dataTypes.length, silTypes: sil.length,
      dataCopy: dataEntries.filter(entry => entry.type.copyOfTypeId && (entry.data.semesterId !== "6-2" || entry.type.copyVerified === true)).length,
      copyCandidatesPending: dataEntries.filter(entry => entry.data.semesterId === "6-2" && entry.type.copyOfTypeId && entry.type.copyVerified !== true).length,
      copy: copy.length, locked: locked.length, pooled: pooled.length, practice: practice.length,
      runtimePractice: runtimePractice.length, invalidRuntimePractice: runtimePractice.filter(type => {
        const checked41 = /^4-1s-u[1-4]-practice-\d+-original$/.test(type.id) && type.sourceSection === "practice" && type.sourceVerified === true && type.generationMode === "fixed-verified-pool";
        const pending62 = /^6-2s-u[1-6]-practice-\d+-original$/.test(type.id) && type.sourceSection === "practice" && type.sourceVerified === false && type.reviewLocked === true && type.generationMode === "review-locked" && Boolean(type.reviewReason);
        return !checked41 && !pending62;
      }).map(type => type.id),
      on41: { total: sil.filter(t => t.id.startsWith("4-1s-")).length, ready: [...copy, ...pooled, ...practice].filter(id => id.startsWith("4-1s-")).length, locked: locked.filter(id => id.startsWith("4-1s-")).length }, problems: problems.slice(0, 20), problemCount: problems.length,
      simhwa41: all.filter(x => x.s.id === "4-1" && !x.u.book && x.t.sourceItemId).length
    };
  });
  assert.equal(model.duplicateIds, 0, "type ids must be unique");
  assert(model.silUnits.length >= 1 && model.silUnits.every(u => model.dataSemesters.includes(u.semester)), "실력 단원은 실력 데이터가 있는 학기에만 있다");
  assert.equal(model.silTypes, model.dataTypes + model.runtimePractice, "실력 화면 유형 수 = 실력 데이터 파일 + 원문 확인학습 런타임 유형");
  assert.deepEqual(model.invalidRuntimePractice, [], "런타임 확인학습은 검증된 4-1 문항 또는 잠금 상태의 6-2 원문 색인이어야 한다");
  assert.equal(model.copy, model.dataCopy, "데이터에서 복사로 표시한 유형은 모두 생성 가능해야 한다");
  assert.equal(model.copy + model.pooled + model.practice + model.locked, model.silTypes);
  assert.equal(model.simhwa41, 329, "심화 4-1 원문 유형 329개는 그대로");
  assert.deepEqual(model.problems, [], `${model.problemCount} problems`);

  // 화면: 교재 고르기와 목록
  const ui = await page.evaluate(() => ({ bookHidden: document.getElementById("bookFilter").hidden, simhwaRows: document.querySelectorAll("#typeList .tree-type").length, difficultyOptions: [...document.querySelectorAll("#compositionDifficulty option")].map(option => option.textContent) }));
  assert.equal(ui.bookHidden, false, "4-1에서는 교재 고르기가 보인다");
  assert.deepEqual(ui.difficultyOptions, ["더 쉽게", "그대로", "더 어렵게"]);
  await page.click('#bookFilter [data-book="silryeok"]');
  await page.waitForTimeout(300);
  for (const toggle of await page.locator("#typeList .tree-unit-toggle").all()) await toggle.click();
  const sil = await page.evaluate(() => {
    const rows = [...document.querySelectorAll("#typeList .tree-type")];
    return {
      rows: rows.length, ids: rows.map(r => r.dataset.previewTypeId),
      readyBoxes: rows.filter(r => !r.querySelector("input[data-type-id]").disabled).length,
      pending: rows.filter(r => r.querySelector(".tree-type-state").textContent === "검수 대기").length,
      difficultyOptions: [...document.querySelectorAll("#compositionDifficulty option")].map(option => option.textContent),
      typeBands: [...new Set([...document.querySelectorAll("#typeList .difficulty-band")].map(element => element.textContent))],
      units: [...document.querySelectorAll("#unitFilter option")].slice(1).map(o => o.value)
    };
  });
  assert.equal(sil.rows, model.on41.total, "4-1 실력 화면에는 4-1 실력 유형만");
  assert(sil.ids.every(id => id.startsWith("4-1s-")), "4-1 실력 화면에는 4-1 실력 유형만(심화 섞이지 않음)");
  assert(sil.units.every(id => id.startsWith("4-1s-")), "대단원 목록도 4-1 실력 단원만");
  assert.equal(sil.readyBoxes, model.on41.ready);
  assert.equal(sil.pending, model.on41.locked);
  assert.deepEqual(sil.difficultyOptions, ["더 쉽게", "그대로", "더 어렵게"]);
  assert.deepEqual(sil.typeBands, ["실력 교재"]);
  await page.evaluate(() => document.querySelector("#typeList input.tree-group-check").click());
  await page.click("#generateButton");
  await page.locator("#worksheet:not([hidden])").waitFor({ state: "visible" });
  const sheet = await page.evaluate(() => ({ meta: document.getElementById("worksheetMeta").textContent, items: document.querySelectorAll("#problemView .question-item").length, broken: [...document.querySelectorAll("#problemView .question-item")].filter(e => /undefined|NaN|\$\{/.test(e.innerText)).length }));
  assert.match(sheet.meta, /^실력 문제은행 · 유사문제 난이도 그대로 · \d+문항/);
  assert(sheet.items > 0 && sheet.broken === 0);
  // 6-2에도 실력이 연결되었으므로 교재 선택과 해당 학기 유형만 확인한다.
  await page.click("#backButton");
  await page.click('#gradeFilter [data-grade="6"]');
  await page.click('#termFilter [data-term="2"]');
  await page.waitForTimeout(300);
  const other = await page.evaluate(() => ({ hidden: document.getElementById("bookFilter").hidden, difficultyOptions: [...document.querySelectorAll("#compositionDifficulty option")].map(option => option.textContent) }));
  assert.equal(other.hidden, false, "6-2에는 실력 교재 선택이 보인다");
  assert.deepEqual(other.difficultyOptions, ["더 쉽게", "그대로", "더 어렵게"]);
  await page.click('#bookFilter [data-book="silryeok"]');
  await page.waitForTimeout(300);
  for (const toggle of await page.locator("#typeList .tree-unit-toggle").all()) await toggle.click();
  const sil62 = await page.evaluate(() => ({
    difficultyOptions: [...document.querySelectorAll("#compositionDifficulty option")].map(option => option.textContent),
    typeBands: [...new Set([...document.querySelectorAll("#typeList .difficulty-band")].map(element => element.textContent))],
    units: [...document.querySelectorAll("#unitFilter option")].slice(1).map(o => o.value),
    rows: [...document.querySelectorAll("#typeList .tree-type")].map(r => r.dataset.previewTypeId),
    practiceRows: [...document.querySelectorAll("#typeList .tree-type")].filter(r => /^6-2s-u[1-6]-practice-\d+-original$/.test(r.dataset.previewTypeId)).length
  }));
  assert.deepEqual(sil62.difficultyOptions, ["더 쉽게", "그대로", "더 어렵게"]);
  assert.deepEqual(sil62.typeBands, ["실력 교재"]);
  assert(sil62.units.length > 0 && sil62.units.every(id => id.startsWith("6-2s-")), "6-2 실력 단원만 표시");
  assert(sil62.rows.length > 0 && sil62.rows.every(id => id.startsWith("6-2s-")), "6-2 실력 유형만 표시");
  assert.equal(sil62.rows.length, 934, "6-2 실력 본문과 확인학습 전체 유형 수");
  assert.equal(sil62.practiceRows, 581, "6-2 실력 확인학습 문항 수");
  assert.deepEqual(errors, []);
  console.log(`4-1 실력 교재 감사 통과: 실력 유형 ${model.silTypes}개(심화 복사 ${model.copy} · 실력 검증 풀 ${model.pooled} · 런타임 확인학습 ${model.practice} · 검수 대기 ${model.locked}) · 복사 유형 세 난이도 × 시드 2 위임 일치 · 교재 고르기·문제지 머리글 확인`);
  } finally { await browser.close(); }
}).catch(error => { console.error(error); process.exitCode = 1; });
