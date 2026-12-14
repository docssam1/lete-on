"use strict";
// 2026-12-13: 6-2 실력 교재 등록·복사 위임 브라우저 감사.
// 실행: HSE_BASE_URL=http://127.0.0.1:8899/hselementary/question-bank/ node source-6-2-silryeok-browser-audit.js
const assert = require("node:assert/strict");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");

async function withServer(run) {
  if (process.env.HSE_BASE_URL) return run(process.env.HSE_BASE_URL);
  const port = 18800 + Math.floor(Math.random() * 100);
  const server = spawn(process.execPath, [path.join(__dirname, "audit-static-server.cjs"), String(port), path.resolve(__dirname, "..", "..")], { stdio: "ignore" });
  await new Promise(resolve => setTimeout(resolve, 600));
  try { return await run(`http://127.0.0.1:${port}/hselementary/question-bank/`); } finally { server.kill(); }
}

withServer(async base => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.HSE_CHROMIUM_EXECUTABLE || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/cdn\.jsdelivr\.net/, route => route.abort());
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 90000 });
    await page.waitForFunction(() => window.HSE_CURRICULUM && window.HSE_GENERATORS && window.HSE_SILRYEOK_DATA?.some(data => data.semesterId === "6-2"), { timeout: 90000 });
    // 2026-12-14 소넷 재검수 다섯 파일(1·2, 3, 4, 5, 6단원)을 한 묶음으로 다룬다. 새 파일이 생기면 이 목록에만 추가한다.
    await page.waitForFunction(keys => keys.every(key => window["HSE_SILRYEOK_SONNET_" + key]?.items), ["U12", "U3", "U4", "U5", "U6"], { timeout: 90000 });
    await page.evaluate(() => {
      window.hseSonnetReviews = ["U12", "U3", "U4", "U5", "U6"].flatMap(key => window["HSE_SILRYEOK_SONNET_" + key]?.items || []);
      window.hseSonnetReviewed = sourceItemId => window.hseSonnetReviews.some(item => item.sourceItemId === sourceItemId);
      window.hseSonnetReleasedItem = sourceItemId => window.hseSonnetReviews.find(item => item.verified && item.sourceItemId === sourceItemId);
    });

    const model = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const datasets = HSE_SILRYEOK_DATA.filter(item => item.semesterId === "6-2");
      const units = semester.units.filter(unit => unit.book === "silryeok");
      const mainEntries = units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types.filter(type => type.sourceSection !== "practice").map(type => ({ unit, type }))));
      const practiceEntries = units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types.filter(type => type.sourceSection === "practice").map(type => ({ unit, type }))));
      const unit1Entries = mainEntries.filter(entry => entry.unit.id === "6-2s-u1");
      const types = unit1Entries.map(entry => entry.type);
      const mainByUnit = units.map(unit => ({ id: unit.id, count: mainEntries.filter(entry => entry.unit.id === unit.id).length }));
      const practiceByUnit = units.map(unit => ({ id: unit.id, count: practiceEntries.filter(entry => entry.unit.id === unit.id).length }));
      const sourceDataUnits = datasets.flatMap(item => item.units);
      const dataByUnit = sourceDataUnits.map(unit => ({ id: unit.id, count: unit.subunits.reduce((n, subunit) => n + subunit.types.length, 0) }));
      const allTypes = semester.units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types));
      const byId = new Map(allTypes.map(type => [type.id, type]));
      const strip = html => { const node = document.createElement("div"); node.innerHTML = String(html ?? ""); return node.textContent.replace(/\s+/g, " ").trim(); };
      const exactType = types.find(type => type.sourceItemId === "6-2s-u1-e1-example-1");
      const exactOriginal = HSE_GENERATORS.textbookOriginal?.(exactType);
      const allReviewItems = [...(HSE_SILRYEOK_BATCH1?.items || []), ...(HSE_SILRYEOK_BATCH2?.items || []), ...(HSE_SILRYEOK_BATCH3?.items || []), ...(HSE_SILRYEOK_BATCH4?.items || []), ...(HSE_SILRYEOK_BATCH5?.items || []), ...(HSE_SILRYEOK_BATCH6?.items || []), ...(HSE_SILRYEOK_BATCH7?.items || []), ...(HSE_SILRYEOK_BATCH8?.items || []), ...(HSE_SILRYEOK_BATCH9?.items || []), ...(HSE_SILRYEOK_BATCH10?.items || []), ...(HSE_SILRYEOK_BATCH11?.items || []), ...(HSE_SILRYEOK_BATCH12?.items || []), ...(HSE_SILRYEOK_BATCH13?.items || []), ...(HSE_SILRYEOK_BATCH14?.items || []), ...(HSE_SILRYEOK_BATCH15?.items || []), ...(HSE_SILRYEOK_BATCH16?.items || []), ...(HSE_SILRYEOK_BATCH17?.items || []), ...(HSE_SILRYEOK_BATCH18?.items || []), ...(HSE_SILRYEOK_BATCH19?.items || []), ...(HSE_SILRYEOK_BATCH20?.items || []), ...(HSE_SILRYEOK_BATCH21?.items || []), ...(HSE_SILRYEOK_BATCH22?.items || [])];
      const reviewItems = [...new Map([...allReviewItems, ...(HSE_SILRYEOK_BATCH23?.items || []), ...(HSE_SILRYEOK_BATCH24?.items || []), ...(HSE_SILRYEOK_BATCH25?.items || []), ...(HSE_SILRYEOK_BATCH26?.items || []), ...(HSE_SILRYEOK_BATCH27?.items || []), ...(HSE_SILRYEOK_BATCH28?.items || []), ...(HSE_SILRYEOK_BATCH29?.items || []), ...(HSE_SILRYEOK_BATCH30?.items || []), ...(HSE_SILRYEOK_BATCH31?.items || []), ...(HSE_SILRYEOK_BATCH32?.items || []), ...(HSE_SILRYEOK_BATCH33?.items || []), ...(HSE_SILRYEOK_BATCH34?.items || []), ...(HSE_SILRYEOK_BATCH35?.items || []), ...(HSE_SILRYEOK_BATCH36?.items || []), ...(HSE_SILRYEOK_BATCH37?.items || []), ...(HSE_SILRYEOK_BATCH38?.items || []), ...(HSE_SILRYEOK_BATCH39?.items || []), ...(HSE_SILRYEOK_SONNET_U3?.items || [])].map(item => [item.sourceItemId, item])).values()];
      const batch14Reviews = HSE_SILRYEOK_BATCH14?.items || [];
      const batch14Released = batch14Reviews.filter(item => item.verified);
      const batch14ReadyCount = batch14Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch15Reviews = HSE_SILRYEOK_BATCH15?.items || [];
      const batch15Released = batch15Reviews.filter(item => item.verified);
      const batch15ReadyCount = batch15Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch16Reviews = HSE_SILRYEOK_BATCH16?.items || [];
      const batch16Released = batch16Reviews.filter(item => item.verified);
      const batch16ReadyCount = batch16Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch17Reviews = HSE_SILRYEOK_BATCH17?.items || [];
      const batch17Released = batch17Reviews.filter(item => item.verified);
      const batch17ReadyCount = batch17Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch18Reviews = HSE_SILRYEOK_BATCH18?.items || [];
      const batch18Released = batch18Reviews.filter(item => item.verified);
      const batch18ReadyCount = batch18Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch19Reviews = HSE_SILRYEOK_BATCH19?.items || [];
      const batch19Released = batch19Reviews.filter(item => item.verified);
      const batch19ReadyCount = batch19Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch20Reviews = HSE_SILRYEOK_BATCH20?.items || [];
      const batch20Released = batch20Reviews.filter(item => item.verified);
      const batch20ReadyCount = batch20Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch21Reviews = HSE_SILRYEOK_BATCH21?.items || [];
      const batch21Released = batch21Reviews.filter(item => item.verified);
      const batch21ReadyCount = batch21Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch22Reviews = HSE_SILRYEOK_BATCH22?.items || [];
      const batch22Released = batch22Reviews.filter(item => item.verified);
      const batch22ReadyCount = batch22Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch23Reviews = HSE_SILRYEOK_BATCH23?.items || [];
      const batch23Released = batch23Reviews.filter(item => item.verified);
      const batch23ReadyCount = batch23Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch25Reviews = HSE_SILRYEOK_BATCH25?.items || [];
      const batch25Released = batch25Reviews.filter(item => item.verified);
      const batch25ReadyCount = batch25Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch26Reviews = HSE_SILRYEOK_BATCH26?.items || [];
      const batch26Released = batch26Reviews.filter(item => item.verified);
      const batch26ReadyCount = batch26Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch27Reviews = HSE_SILRYEOK_BATCH27?.items || [];
      const batch27Released = batch27Reviews.filter(item => item.verified);
      const batch27ReadyCount = batch27Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch28Reviews = HSE_SILRYEOK_BATCH28?.items || [];
      const batch28Released = batch28Reviews.filter(item => item.verified);
      const batch28ReadyCount = batch28Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch29Reviews = HSE_SILRYEOK_BATCH29?.items || [];
      const batch29Released = batch29Reviews.filter(item => item.verified);
      const batch29ReadyCount = batch29Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch30Reviews = HSE_SILRYEOK_BATCH30?.items || [];
      const batch30Released = batch30Reviews.filter(item => item.verified);
      const batch30ReadyCount = batch30Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch31Reviews = HSE_SILRYEOK_BATCH31?.items || [];
      const batch31Released = batch31Reviews.filter(item => item.verified);
      const batch31ReadyCount = batch31Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch32Reviews = HSE_SILRYEOK_BATCH32?.items || [];
      const batch32Released = batch32Reviews.filter(item => item.verified);
      const batch32ReadyCount = batch32Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch33Reviews = HSE_SILRYEOK_BATCH33?.items || [];
      const batch33Released = batch33Reviews.filter(item => item.verified);
      const batch33ReadyCount = batch33Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch34Reviews = HSE_SILRYEOK_BATCH34?.items || [];
      const batch34Released = batch34Reviews.filter(item => item.verified);
      const batch34ReadyCount = batch34Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch35Reviews = HSE_SILRYEOK_BATCH35?.items || [];
      const batch35Released = batch35Reviews.filter(item => item.verified);
      const batch35ReadyCount = batch35Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch37Reviews = HSE_SILRYEOK_BATCH37?.items || [];
      const batch37Released = batch37Reviews.filter(item => item.verified);
      const batch37ReadyCount = batch37Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch38Reviews = HSE_SILRYEOK_BATCH38?.items || [];
      const batch38Released = batch38Reviews.filter(item => item.verified);
      const batch38ReadyCount = batch38Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch39Reviews = HSE_SILRYEOK_BATCH39?.items || [];
      const batch39Released = batch39Reviews.filter(item => item.verified);
      const batch39ReadyCount = batch39Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      const batch40Reviews = HSE_SILRYEOK_BATCH40?.items || [];
      const batch40Released = batch40Reviews.filter(item => item.verified);
      const batch40ReadyCount = batch40Released.filter(review => {
        const type = allTypes.find(candidate => candidate.sourceItemId === review.sourceItemId);
        const original = HSE_GENERATORS.textbookOriginal?.(type);
        return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly === true && original?.sourceExact === true && original.answer && original.solution);
      }).length;
      for (const review of batch40Reviews) {
        const index = reviewItems.findIndex(item => item.sourceItemId === review.sourceItemId);
        if (index >= 0) reviewItems[index] = review;
        else reviewItems.push(review);
      }
      for (const review of window.hseSonnetReviews) {
        const index = reviewItems.findIndex(item => item.sourceItemId === review.sourceItemId);
        if (index >= 0) reviewItems[index] = review;
        else reviewItems.push(review);
      }
      const batchPromptCount = reviewItems.filter(item => HSE_TEXTBOOK_ORIGINALS?.[item.sourceItemId]?.sourceExact === true && HSE_TEXTBOOK_ORIGINALS[item.sourceItemId].prompt).length;
      const lockedBatchWithAnswer = reviewItems.filter(item => !item.verified && HSE_TEXTBOOK_ORIGINALS?.[item.sourceItemId]?.answer).length;
      const exactOriginalReady = Boolean(exactOriginal?.sourceExact === true
        && strip(exactOriginal.prompt).includes("다음 수직선에서 ㉮÷㉯의 값을 구하여라")
        && (exactOriginal.prompt.match(/data-tick-index=/g) || []).length === 11
        && exactOriginal.prompt.includes("㉮") && exactOriginal.prompt.includes("㉯"));
      const failures = [];
      let copied = 0;
      let fixedOriginals = 0;
      const locked = [];
      for (const type of types) {
        if (!/^6-2s-u1-t\d+$/.test(type.id)) failures.push(`${type.id}: unexpected id`);
        if (!type.sourceItemId?.startsWith("6-2s-u1-") || !type.sourceItemLabel || !type.sourceSection || !type.sourcePrintedPage) failures.push(`${type.id}: missing source metadata`);
        if (type.fixedOriginalOnly) {
          fixedOriginals++;
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          if (!original?.sourceExact || !original.prompt || !original.answer || !original.solution) failures.push(`${type.id}: missing fixed textbook original`);
          if (type.copyOfTypeId || HSE_GENERATORS.generate(type, 3, 0, 11, 0)) failures.push(`${type.id}: fixed original delegated or generated a similar`);
          continue;
        }
        const source = byId.get(type.copyOfTypeId);
        if (!source || source.reviewLocked || !type.sourceVerified) {
          locked.push(type.id);
          if (!type.reviewLocked || !type.reviewReason) failures.push(`${type.id}: unavailable copy must be explicitly locked with a reason`);
          if (HSE_GENERATORS.generatorKey(type) || HSE_GENERATORS.generate(type, 3, 0, 11, 0)) failures.push(`${type.id}: locked copy generated`);
          continue;
        }
        copied++;
        if (HSE_GENERATORS.generatorKey(type) !== HSE_GENERATORS.generatorKey(source)) failures.push(`${type.id}: generator key mismatch`);
        for (const offset of [-1, 0, 1]) for (const seed of [11, 29]) {
          const leftRaw = HSE_GENERATORS.generate(type, 3, offset, seed, source.variant ?? 0);
          const rightRaw = HSE_GENERATORS.generate(source, 3, offset, seed, source.variant ?? 0);
          const left = Array.isArray(leftRaw) ? leftRaw[0] : leftRaw;
          const right = Array.isArray(rightRaw) ? rightRaw[0] : rightRaw;
          if (!left || !right || !strip(left.prompt) || left.answer === undefined || left.answer === "") failures.push(`${type.id}/${offset}/${seed}: empty generation`);
          else if (strip(left.prompt) !== strip(right.prompt) || strip(left.answer) !== strip(right.answer)) failures.push(`${type.id}/${offset}/${seed}: copy differs from source`);
        }
      }
      return {
        dataCount: sourceDataUnits.reduce((sum, unit) => sum + unit.subunits.reduce((n, subunit) => n + subunit.types.length, 0), 0),
        runtimeCount: types.length,
        unitIds: units.map(unit => unit.id),
        mainByUnit,
        dataByUnit,
        practiceByUnit,
        practiceCount: practiceEntries.length,
        pendingMainCount: mainEntries.filter(entry => entry.unit.id !== "6-2s-u1" && entry.type.reviewLocked && !HSE_GENERATORS.generatorKey(entry.type) && !HSE_GENERATORS.generate(entry.type, 3, 0, 1, 0)).length,
        pendingPracticeCount: practiceEntries.filter(entry => entry.type.reviewLocked && !entry.type.sourceVerified && !HSE_GENERATORS.generatorKey(entry.type) && !HSE_GENERATORS.generate(entry.type, 3, 0, 1, 0)).length,
        duplicateIds: allTypes.length - new Set(allTypes.map(type => type.id)).size,
        exactOriginalReady,
        batchReviewCount: reviewItems.length,
        batch2ReviewCount: HSE_SILRYEOK_BATCH2?.items.length || 0,
        batch3ReviewCount: HSE_SILRYEOK_BATCH3?.items.length || 0,
        batch4ReviewCount: HSE_SILRYEOK_BATCH4?.items.length || 0,
        batch5ReviewCount: HSE_SILRYEOK_BATCH5?.items.length || 0,
        batch6ReviewCount: HSE_SILRYEOK_BATCH6?.items.length || 0,
        batch7ReviewCount: HSE_SILRYEOK_BATCH7?.items.length || 0,
        batch8ReviewCount: HSE_SILRYEOK_BATCH8?.items.length || 0,
        batch9ReviewCount: HSE_SILRYEOK_BATCH9?.items.length || 0,
        batch10ReviewCount: HSE_SILRYEOK_BATCH10?.items.length || 0,
        batch11ReviewCount: HSE_SILRYEOK_BATCH11?.items.length || 0,
        batch12ReviewCount: HSE_SILRYEOK_BATCH12?.items.length || 0,
        batch13ReviewCount: HSE_SILRYEOK_BATCH13?.items.length || 0,
        batch14ReviewCount: batch14Reviews.length,
        batch14ReleasedCount: batch14Released.length,
        batch14ReadyCount,
        batch15ReviewCount: batch15Reviews.length,
        batch15ReleasedCount: batch15Released.length,
        batch15ReadyCount,
        batch16ReviewCount: batch16Reviews.length,
        batch16ReleasedCount: batch16Released.length,
        batch16ReadyCount,
        batch17ReviewCount: batch17Reviews.length,
        batch17ReleasedCount: batch17Released.length,
        batch17ReadyCount,
        batch18ReviewCount: batch18Reviews.length,
        batch18ReleasedCount: batch18Released.length,
        batch18ReadyCount,
        batch19ReviewCount: batch19Reviews.length,
        batch19ReleasedCount: batch19Released.length,
        batch19ReadyCount,
        batch20ReviewCount: batch20Reviews.length,
        batch20ReleasedCount: batch20Released.length,
        batch20ReadyCount,
        batch21ReviewCount: batch21Reviews.length,
        batch21ReleasedCount: batch21Released.length,
        batch21ReadyCount,
        batch22ReviewCount: batch22Reviews.length,
        batch22ReleasedCount: batch22Released.length,
        batch22ReadyCount,
        batch23ReviewCount: batch23Reviews.length,
        batch23ReleasedCount: batch23Released.length,
        batch23ReadyCount,
        batch25ReviewCount: batch25Reviews.length,
        batch25ReleasedCount: batch25Released.length,
        batch25ReadyCount,
        batch26ReviewCount: batch26Reviews.length,
        batch26ReleasedCount: batch26Released.length,
        batch26ReadyCount,
        batch27ReviewCount: batch27Reviews.length,
        batch27ReleasedCount: batch27Released.length,
        batch27ReadyCount,
        batch28ReviewCount: batch28Reviews.length,
        batch28ReleasedCount: batch28Released.length,
        batch28ReadyCount,
        batch29ReviewCount: batch29Reviews.length,
        batch29ReleasedCount: batch29Released.length,
        batch29ReadyCount,
        batch30ReviewCount: batch30Reviews.length,
        batch30ReleasedCount: batch30Released.length,
        batch30ReadyCount,
        batch31ReviewCount: batch31Reviews.length,
        batch31ReleasedCount: batch31Released.length,
        batch31ReadyCount,
        batch32ReviewCount: batch32Reviews.length,
        batch32ReleasedCount: batch32Released.length,
        batch32ReadyCount,
        batch33ReviewCount: batch33Reviews.length,
        batch33ReleasedCount: batch33Released.length,
        batch33ReadyCount,
        batch34ReviewCount: batch34Reviews.length,
        batch34ReleasedCount: batch34Released.length,
        batch34ReadyCount,
        batch35ReviewCount: batch35Reviews.length,
        batch35ReleasedCount: batch35Released.length,
        batch35ReadyCount,
        batch37ReviewCount: batch37Reviews.length,
        batch37ReleasedCount: batch37Released.length,
        batch37ReadyCount,
        batch38ReviewCount: batch38Reviews.length,
        batch38ReleasedCount: batch38Released.length,
        batch38ReadyCount,
        batch39ReviewCount: batch39Reviews.length,
        batch39ReleasedCount: batch39Released.length,
        batch39ReadyCount,
        batch40ReviewCount: batch40Reviews.length,
        batch40ReleasedCount: batch40Released.length,
        batch40ReadyCount,
        batchPromptCount,
        lockedBatchWithAnswer,
        copied,
        fixedOriginals,
        locked,
        failures
      };
    });
    assert.equal(model.dataCount, 353, "6-2 실력 본문 원장 유형 수");
    assert.equal(model.runtimeCount, 66, "6-2 실력 1단원 런타임 유형 수");
    assert.deepEqual(model.unitIds, ["6-2s-u1", "6-2s-u2", "6-2s-u3", "6-2s-u4", "6-2s-u5", "6-2s-u6"]);
    assert.deepEqual(model.dataByUnit, [{id:"6-2s-u1",count:66},{id:"6-2s-u2",count:69},{id:"6-2s-u3",count:43},{id:"6-2s-u4",count:66},{id:"6-2s-u5",count:65},{id:"6-2s-u6",count:44}]);
    assert.deepEqual(model.mainByUnit, model.dataByUnit, "본문 실력 유형의 데이터/런타임 단원 수 일치");
    assert.deepEqual(model.practiceByUnit, [{id:"6-2s-u1",count:106},{id:"6-2s-u2",count:119},{id:"6-2s-u3",count:68},{id:"6-2s-u4",count:118},{id:"6-2s-u5",count:99},{id:"6-2s-u6",count:71}]);
    assert.equal(model.practiceCount, 581, "확인학습 번호별 색인 수");
    assert.equal(model.pendingMainCount, 107, "checked Unit 6 originals are released while unresolved main items remain locked");
    assert.equal(model.pendingPracticeCount, 551, "directly checked 6-2 practice originals only are released and the rest locked");
    assert.equal(model.duplicateIds, 0);
    assert.equal(model.locked.length, 9, "직접 대조하지 않은 1단원 copy 후보와 확인 필요 항목은 잠금");
    assert.equal(model.copied, 1, "원문·수직선·독립 계산을 대조한 예제 1-1만 복사 생성기 위임");
    assert.equal(model.fixedOriginals, 56, "the 1st-unit copy mismatch items use only checked fixed originals");
    assert.equal(model.batchReviewCount, 398, "thirty-nine review batches' unique entries");
    assert.equal(model.batch2ReviewCount, 25, "second review batch entries");
    assert.equal(model.batch3ReviewCount, 25, "third review batch entries");
    assert.equal(model.batch4ReviewCount, 25, "fourth review batch entries");
    assert.equal(model.batch5ReviewCount, 25, "fifth review batch entries");
    assert.equal(model.batch6ReviewCount, 25, "sixth review batch entries");
    assert.equal(model.batch7ReviewCount, 25, "seventh review batch entries");
    assert.equal(model.batch8ReviewCount, 25, "eighth review batch entries");
    assert.equal(model.batch9ReviewCount, 25, "ninth review batch entries");
    assert.equal(model.batch10ReviewCount, 25, "tenth review batch entries");
    assert.equal(model.batch11ReviewCount, 25, "eleventh review batch entries");
    assert.equal(model.batch12ReviewCount, 25, "twelfth review batch entries");
    assert.equal(model.batch13ReviewCount, 25, "thirteenth review batch entries");
    assert.equal(model.batch14ReviewCount, 25, "fourteenth review batch entries");
    assert.equal(model.batch14ReleasedCount, 8, "fourteenth batch releases eight checked originals");
    assert.equal(model.batch14ReadyCount, 8, "all eight batch 14 originals are registered and released");
    assert.equal(model.batch15ReviewCount, 25, "fifteenth review batch entries");
    assert.equal(model.batch15ReleasedCount, 4, "fifteenth batch releases four checked originals");
    assert.equal(model.batch15ReadyCount, 4, "all four batch 15 released originals are registered");
    assert.equal(model.batch16ReviewCount, 25, "sixteenth review batch entries");
    assert.equal(model.batch16ReleasedCount, 4, "sixteenth batch releases four checked originals");
    assert.equal(model.batch16ReadyCount, 4, "all four batch 16 released originals are registered");
    assert.equal(model.batch17ReviewCount, 25, "seventeenth review batch entries");
    assert.equal(model.batch17ReleasedCount, 3, "seventeenth batch releases three checked originals");
    assert.equal(model.batch17ReadyCount, 3, "all three batch 17 released originals are registered");
    assert.equal(model.batch18ReviewCount, 25, "eighteenth review batch entries");
    assert.equal(model.batch18ReleasedCount, 1, "eighteenth batch releases one checked original");
    assert.equal(model.batch18ReadyCount, 1, "the batch 18 released original is registered");
    assert.equal(model.batch19ReviewCount, 25, "nineteenth review batch entries");
    assert.equal(model.batch19ReleasedCount, 0, "nineteenth batch keeps unresolved items locked");
    assert.equal(model.batch19ReadyCount, 0, "the nineteenth batch registers no unverified original");
    assert.equal(model.batch20ReviewCount, 25, "twentieth batch rechecks the 25 still-locked entries");
    assert.equal(model.batch20ReleasedCount, 0, "twentieth batch keeps all unresolved items locked");
    assert.equal(model.batch20ReadyCount, 0, "the twentieth batch registers no unverified original");
    assert.equal(model.batch21ReviewCount, 25, "twenty-first batch entries");
    assert.equal(model.batch21ReleasedCount, 1, "twenty-first batch releases one independently verified original");
    assert.equal(model.batch21ReadyCount, 1, "the released Unit 3 original is registered");
    assert.equal(model.batch22ReviewCount, 25, "twenty-second batch rechecks 24 holds and adds one new Unit 3 entry");
    assert.equal(model.batch22ReleasedCount, 1, "twenty-second batch releases one independently verified original");
    assert.equal(model.batch22ReadyCount, 1, "the released Unit 3 table original is registered");
    assert.equal(model.batch23ReviewCount, 25, "twenty-third batch rechecks 24 holds and adds the next Unit 3 entry");
    assert.equal(model.batch23ReleasedCount, 0, "twenty-third batch keeps all items pending confirmation");
    assert.equal(model.batch23ReadyCount, 0, "the twenty-third batch registers no unverified original");
    assert.equal(model.batch25ReviewCount, 25, "twenty-fifth batch checks the first 25 locked Unit 4 entries");
    assert.equal(model.batch25ReleasedCount, 15, "the Unit 4 batch releases 15 checked originals");
    assert.equal(model.batch25ReadyCount, 15, "all released Unit 4 originals are registered");
    assert.equal(model.batch26ReviewCount, 25, "twenty-sixth batch rechecks and extends the Unit 4 review");
    assert.equal(model.batch26ReleasedCount, 6, "the second Unit 4 batch releases six checked originals");
    assert.equal(model.batch26ReadyCount, 6, "all six newly released originals are registered");
    assert.equal(model.batch27ReviewCount, 25, "the third Unit 4 review batch contains 25 entries");
    assert.equal(model.batch27ReleasedCount, 5, "the third Unit 4 batch releases five checked originals");
    assert.equal(model.batch27ReadyCount, 5, "all five newly released originals are registered");
    assert.equal(model.batch28ReviewCount, 25, "the fourth Unit 4 review batch contains 25 entries");
    assert.equal(model.batch28ReleasedCount, 1, "the fourth Unit 4 batch releases one checked original");
    assert.equal(model.batch28ReadyCount, 1, "the released fourth-batch original is registered");
    assert.equal(model.batch29ReviewCount, 25, "the fifth Unit 4 batch rechecks 24 holds and adds the next item");
    assert.equal(model.batch29ReleasedCount, 1, "the fifth Unit 4 batch releases one checked original");
    assert.equal(model.batch29ReadyCount, 1, "the released fifth-batch original is registered");
    assert.equal(model.batch30ReviewCount, 25, "the sixth Unit 4 batch rechecks 24 holds and adds the next item");
    assert.equal(model.batch30ReleasedCount, 1, "the sixth Unit 4 batch releases one checked original");
    assert.equal(model.batch30ReadyCount, 1, "the released sixth-batch original is registered");
    assert.equal(model.batch31ReviewCount, 25, "the seventh Unit 4 batch rechecks 24 holds and adds the next item");
    assert.equal(model.batch31ReleasedCount, 1, "the seventh Unit 4 batch releases one checked original");
    assert.equal(model.batch31ReadyCount, 1, "the released seventh-batch original is registered");
    assert.equal(model.batch32ReviewCount, 25, "the eighth Unit 4 batch rechecks 24 holds and adds the next item");
    assert.equal(model.batch32ReleasedCount, 0, "the eighth Unit 4 batch keeps every unresolved item locked");
    assert.equal(model.batch32ReadyCount, 0, "the eighth Unit 4 batch registers no unverified original");
    assert.equal(model.batch33ReviewCount, 25, "the ninth Unit 4 batch rechecks the top 25 locked entries");
    assert.equal(model.batch33ReleasedCount, 0, "the ninth Unit 4 batch keeps all unresolved items locked");
    assert.equal(model.batch33ReadyCount, 0, "the ninth Unit 4 batch registers no unverified original");
    assert.equal(model.batch34ReviewCount, 25, "the first Unit 5 batch processes the top 25 locked entries");
    assert.equal(model.batch34ReleasedCount, 10, "the first Unit 5 batch releases only matching independently checked originals");
    assert.equal(model.batch34ReadyCount, 10, "all ten released Unit 5 originals are registered");
    assert.equal(model.batch35ReviewCount, 25, "the second Unit 5 batch rechecks the held top entries and adds the next locked entries");
    assert.equal(model.batch35ReleasedCount, 0, "the second Unit 5 batch releases no unresolved original");
    assert.equal(model.batch35ReadyCount, 0, "no unchecked Unit 5 original is exposed as ready");
    assert.equal(model.batch37ReviewCount, 25, "thirty-seventh review batch entries");
    assert.equal(model.batch37ReleasedCount, 16, "the first Unit 6 batch releases only matched original answers");
    assert.equal(model.batch37ReadyCount, 16, "all released Unit 6 originals are registered exactly");
    assert.equal(model.batch38ReviewCount, 25, "thirty-eighth review batch rechecks the top 25 locked Unit 6 entries");
    assert.equal(model.batch38ReleasedCount, 1, "the second Unit 6 batch releases only the fully checked original");
    assert.equal(model.batch38ReadyCount, 1, "the one second-batch release has an exact registered original");
    assert.equal(model.batch39ReviewCount, 25, "the third Unit 6 batch rechecks the current top 25 locked entries");
    assert.equal(model.batch39ReleasedCount, 0, "the third Unit 6 batch keeps every unresolved item locked");
    assert.equal(model.batch39ReadyCount, 0, "the third Unit 6 batch exposes no unchecked answer");
    assert.equal(model.batch40ReviewCount, 25, "the fourth Unit 6 batch rechecks the current top 25 locked entries");
    assert.equal(model.batch40ReleasedCount, 0, "the fourth Unit 6 batch keeps every unresolved item locked");
    assert.equal(model.batch40ReadyCount, 0, "the fourth Unit 6 batch exposes no unchecked answer");
    assert.equal(model.batchPromptCount, 307, "readable reviewed originals have exact registered prompts");
    assert.equal(model.lockedBatchWithAnswer, 0, "locked originals do not expose answer values");
    assert.equal(model.exactOriginalReady, true, "예제 1-1 교재 원문 문장·기호·11눈금 수직선 연결");
    assert.deepEqual(model.failures, []);

    await page.click('#gradeFilter [data-grade="6"]');
    await page.click('#termFilter [data-term="2"]');
    await page.waitForTimeout(250);
    assert.equal(await page.locator("#bookFilter").evaluate(element => element.hidden), false, "6-2에서 교재 선택이 보여야 함");
    await page.click('#bookFilter [data-book="silryeok"]');
    await page.waitForTimeout(250);
    for (const toggle of await page.locator("#typeList .tree-unit-toggle").all()) await toggle.click();
    const ui = await page.evaluate(() => ({
      units: [...document.querySelectorAll("#unitFilter option")].slice(1).map(option => option.value),
      rows: [...document.querySelectorAll("#typeList .tree-type")].map(row => row.dataset.previewTypeId),
      difficultyOptions: [...document.querySelectorAll("#compositionDifficulty option")].map(option => option.textContent),
      typeBands: [...new Set([...document.querySelectorAll("#typeList .difficulty-band")].map(element => element.textContent))],
      intro: document.getElementById("bankIntro").textContent
    }));
    assert.deepEqual(ui.units, ["6-2s-u1", "6-2s-u2", "6-2s-u3", "6-2s-u4", "6-2s-u5", "6-2s-u6"]);
    assert.equal(ui.rows.filter(id => /^6-2s-u1-t\d+$/.test(id)).length, 66);
    assert.equal(ui.rows.filter(id => /^6-2s-u1-practice-\d+-original$/.test(id)).length, 106);
    assert(ui.rows.every(id => id.startsWith("6-2s-")));
    assert.deepEqual(ui.difficultyOptions, ["더 쉽게", "그대로", "더 어렵게"]);
    assert.deepEqual(ui.typeBands, ["실력 교재"]);
    assert.match(ui.intro, /실력/);

    await page.locator('#typeList input[data-type-id="6-2s-u1-t6"]').check();
    await page.selectOption("#compositionOriginalCount", "1");
    await page.selectOption("#compositionSimilarCount", "0");
    await page.click("#generateButton");
    await page.waitForFunction(() => !document.getElementById("worksheet").hidden && document.querySelectorAll("#problemView .question-item").length === 1);
    const releasedQuestion = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length
    }));
    assert.equal(releasedQuestion.typeId, "6-2s-u1-t6");
    assert.match(releasedQuestion.prompt, /다음 수직선에서/);
    assert(releasedQuestion.svgCount > 0, "fixed original number line renders in the actual worksheet");
    assert(!releasedQuestion.prompt.includes("24/35"), "answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u1-t6"]').uncheck();
    await page.locator('#typeList input[data-type-id="6-2s-u1-practice-35-original"]').check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u1-practice-35-original");
    const releasedPractice35 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedPractice35.typeId, "6-2s-u1-practice-35-original");
    assert.match(releasedPractice35.prompt, /다음 □ 안에 알맞은 수를 구하여라/);
    assert.match(releasedPractice35.prompt, /85\s*216/);
    assert(!releasedPractice35.prompt.includes("1 2/3"), "practice 35 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u1-practice-35-original"]').uncheck();
    await page.locator('#typeList input[data-type-id="6-2s-u1-practice-36-original"]').check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u1-practice-36-original");
    const releasedPractice36 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      fractionLabels: [...item.querySelectorAll('.question-prompt [role="img"]')].map(node => node.getAttribute("aria-label"))
    }));
    assert.equal(releasedPractice36.typeId, "6-2s-u1-practice-36-original");
    assert.match(releasedPractice36.prompt, /단위분수/);
    for (const label of ["3분의 1", "4분의 1", "5분의 1", "9분의 1", "㉠분의 1"]) assert(releasedPractice36.fractionLabels.includes(label), `practice 36 exact fraction ${label} renders`);
    assert(!releasedPractice36.prompt.includes("180"), "practice 36 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u1-practice-36-original"]').uncheck();
    await page.selectOption("#unitFilter", "6-2s-u2");
    await page.waitForTimeout(250);
    await page.locator('#typeList input[data-type-id="6-2s-u2-t12"]').check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u2-t12");
    const releasedUnit2Original = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length
    }));
    assert.equal(releasedUnit2Original.typeId, "6-2s-u2-t12");
    assert.match(releasedUnit2Original.prompt, /직사각형 ㅁㅂㅅㅇ의 넓이/);
    assert(releasedUnit2Original.svgCount > 0, "Unit 2 exact rectangle diagram renders in the actual worksheet");
    assert(!releasedUnit2Original.prompt.includes("6.4 cm"), "Unit 2 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u2-t12"]').uncheck();
    await page.locator('#typeList input[data-type-id="6-2s-u2-t43"]').check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u2-t43");
    const releasedUnit2Mission = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedUnit2Mission.typeId, "6-2s-u2-t43");
    assert.match(releasedUnit2Mission.prompt, /13\.7로 나눈 몫은 1\.26/);
    assert(!releasedUnit2Mission.prompt.includes("0.822"), "new Unit 2 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u2-t43"]').uncheck();
    await page.locator('#typeList input[data-type-id="6-2s-u2-t51"]').check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u2-t51");
    const releasedUnit2Batch14 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedUnit2Batch14.typeId, "6-2s-u2-t51");
    assert.match(releasedUnit2Batch14.prompt, /벽 1\.5m(?:²|2)를 칠하는 데 페인트 3\.15L가 필요하다/);
    assert(!releasedUnit2Batch14.prompt.includes("58통"), "Unit 2 fixed original answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await page.locator('#typeList input[data-type-id="6-2s-u2-t51"]').uncheck();
    const batch15UiCases = [
      { id: "6-2s-u2-t59", include: "1516명이", answer: "4명" },
      { id: "6-2s-u2-t64", include: "114kg", answer: "47.5kg" },
      { id: "6-2s-u2-t65", include: "6.21m", answer: "13.5m" },
      { id: "6-2s-u2-t66", include: "51.4kg", answer: "약 1.8배" }
    ];
    for (const check of batch15UiCases) {
      const checkbox = page.locator(`#typeList input[data-type-id="${check.id}"]`);
      await checkbox.check();
      await page.click("#generateButton");
      await page.waitForFunction(id => document.querySelector("#problemView .question-item")?.dataset.typeId === id, check.id);
      const rendered = await page.locator("#problemView .question-item").evaluate(item => ({
        typeId: item.dataset.typeId,
        prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
      }));
      assert.equal(rendered.typeId, check.id);
      assert(rendered.prompt.includes(check.include), `${check.id} exact-source prompt renders`);
      assert(!rendered.prompt.includes(check.answer), `${check.id} answer is not exposed in the problem prompt`);
      await page.click("#backButton");
      await checkbox.uncheck();
    }
    const batch16UiCases = [
      { id: "6-2s-u2-t67", include: "두 번째에 튀어 오른 높이의 차가 1.95m", answer: "20m" },
      { id: "6-2s-u2-t68", include: "세로는 가로의 0.2배", answer: "125cm²" },
      { id: "6-2s-u2-t69", include: "4.988km 떨어진 위치에서", answer: "오전 11시 13분" },
      { id: "6-2s-u2-practice-1-original", include: "5.32 ÷ 0.19", answer: "532, 28", blankCount: 2 }
    ];
    for (const check of batch16UiCases) {
      const checkbox = page.locator(`#typeList input[data-type-id="${check.id}"]`);
      await checkbox.check();
      await page.click("#generateButton");
      await page.waitForFunction(id => document.querySelector("#problemView .question-item")?.dataset.typeId === id, check.id);
      const rendered = await page.locator("#problemView .question-item").evaluate(item => ({
        typeId: item.dataset.typeId,
        prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
        answerBlankCount: item.querySelectorAll(".question-prompt [data-source-answer-blank='true']").length
      }));
      assert.equal(rendered.typeId, check.id);
      assert(rendered.prompt.includes(check.include), `${check.id} exact-source prompt renders`);
      assert(!rendered.prompt.includes(check.answer), `${check.id} answer is not exposed in the problem prompt`);
      if (check.blankCount !== undefined) assert.equal(rendered.answerBlankCount, check.blankCount, `${check.id} preserves both source answer blanks`);
      await page.click("#backButton");
      await checkbox.uncheck();
    }
    const batch17PracticeCases = [
      { id: "6-2s-u2-practice-2-original", include: "다음 계산의 몫이 큰 것부터", answer: "㉡ → ㉢ → ㉠ → ㉣" },
      { id: "6-2s-u2-practice-4-original", include: "1.955", answer: "㉠ → ㉡ → ㉢" },
      { id: "6-2s-u2-practice-5-original", include: "2.862 ÷ 1.08", answer: "①, ⑤" }
    ];
    for (const check of batch17PracticeCases) {
      const checkbox = page.locator(`#typeList input[data-type-id="${check.id}"]`);
      await checkbox.check();
      await page.click("#generateButton");
      await page.waitForFunction(id => document.querySelector("#problemView .question-item")?.dataset.typeId === id, check.id);
      const rendered = await page.locator("#problemView .question-item").evaluate(item => ({
        typeId: item.dataset.typeId,
        prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
      }));
      assert.equal(rendered.typeId, check.id);
      assert(rendered.prompt.includes(check.include), `${check.id} exact-source prompt renders`);
      assert(!rendered.prompt.includes(check.answer), `${check.id} answer is not exposed in the problem prompt`);
      await page.click("#backButton");
      await checkbox.uncheck();
    }
    const batch18PracticeSix = page.locator('#typeList input[data-type-id="6-2s-u2-practice-6-original"]');
    await batch18PracticeSix.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u2-practice-6-original");
    const releasedBatch18PracticeSix = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedBatch18PracticeSix.typeId, "6-2s-u2-practice-6-original");
    for (const exactText of ["㉠+㉡+㉢", "1.88 ÷ 0.47", "18.8 ÷ 0.47", "188 ÷ 0.47"]) assert(releasedBatch18PracticeSix.prompt.includes(exactText), `practice 6 exact source ${exactText} renders`);
    assert(!releasedBatch18PracticeSix.prompt.includes("444"), "practice 6 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await batch18PracticeSix.uncheck();
    const batch15Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      return ["6-2s-u2-t60", "6-2s-u2-t61", "6-2s-u2-t62", "6-2s-u2-t63"].map(id => {
        const type = types.find(item => item.id === id);
        return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0));
      });
    });
    assert.deepEqual(batch15Locked, [true, true, true, true], "four Unit 2 examples without a comparable handwritten final answer remain unselectable");
    const batch16Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      return ["6-2s-u2-e1-example-2", "6-2s-u2-e1-example-4", "6-2s-u2-e1-mission-1", "6-2s-u2-e1-mission-3", "6-2s-u2-e1-mission-4", "6-2s-u2-e1-mission-5", "6-2s-u2-e1-mission-6", "6-2s-u2-e2-mission-6", "6-2s-u2-e3-example-1", "6-2s-u2-e3-example-2", "6-2s-u2-e3-example-3", "6-2s-u2-e3-example-4", "6-2s-u2-e3-mission-1", "6-2s-u2-e3-mission-5", "6-2s-u2-e3-mission-6", "6-2s-u2-e4-example-1", "6-2s-u2-e4-example-3", "6-2s-u2-e6-example-1", "6-2s-u2-e6-example-2", "6-2s-u2-e6-example-3", "6-2s-u2-e6-example-4"].map(sourceItemId => {
        const type = types.find(item => item.sourceItemId === sourceItemId);
        if (window.hseSonnetReleasedItem(sourceItemId)) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly);
        return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0));
      });
    });
    assert.equal(batch16Locked.length, 21);
    assert(batch16Locked.every(Boolean), "the 21 previously unresolved Unit 2 items are either released by the 1-2 unit recheck or remain locked");
    const batch17Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const type = types.find(item => item.sourceItemId === "6-2s-u2-practice-3-original");
      return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
        && HSE_TEXTBOOK_ORIGINALS?.[type.sourceItemId]?.sourceExact === true
        && HSE_TEXTBOOK_ORIGINALS[type.sourceItemId].answer === "");
    });
    assert.equal(batch17Locked, true, "practice 3 keeps its exact prompt registered but remains locked without an unambiguous handwritten order");
    const batch18Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      return ["6-2s-u2-practice-7-original", "6-2s-u2-practice-8-original"].map(sourceItemId => {
        const type = types.find(item => item.sourceItemId === sourceItemId);
        return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
          && HSE_TEXTBOOK_ORIGINALS?.[sourceItemId] === undefined);
      });
    });
    assert.deepEqual(batch18Locked, [true, true], "practice 7 and 8 remain untranscribed and unselectable where source values are obscured");
    const batch19Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const type = types.find(item => item.sourceItemId === "6-2s-u2-practice-9-original");
      return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
        && HSE_TEXTBOOK_ORIGINALS?.[type.sourceItemId] === undefined);
    });
    assert.equal(batch19Locked, true, "practice 9 remains untranscribed and unselectable where handwriting obscures a printed value");
    const batch20Locked = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH20?.items || [];
      return reviews.length === 25 && reviews.every(review => {
        if (window.hseSonnetReviewed(review.sourceItemId)) return true;
        const type = types.find(item => item.sourceItemId === review.sourceItemId);
        const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
        return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
          && (review.sourceReadable === false ? original === undefined : original?.sourceExact === true && original.answer === ""));
      });
    });
    assert.equal(batch20Locked, true, "twentieth batch keeps each unresolved source locked and does not expose answers");
    await page.selectOption("#unitFilter", "6-2s-u3");
    const batch21Question = page.locator('#typeList input[data-type-id="6-2s-u3-t13"]');
    await batch21Question.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u3-t13");
    const releasedUnit3Original = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length,
      cubeCounts: [1, 2, 3, 4, 5].map(stage => item.querySelectorAll(`.question-prompt [data-stack-step="${stage}"]`).length),
      labels: [...item.querySelectorAll(".question-prompt svg text")].map(label => label.textContent.trim()),
      labelPositions: [...item.querySelectorAll(".question-prompt svg text")].slice(0, 5).map(label => [label.getAttribute("x"), label.getAttribute("y")])
    }));
    assert.equal(releasedUnit3Original.typeId, "6-2s-u3-t13");
    assert.match(releasedUnit3Original.prompt, /여섯 번째 모양/);
    assert(releasedUnit3Original.svgCount > 0, "Unit 3 exact staircase diagram renders in the actual worksheet");
    assert.deepEqual(releasedUnit3Original.cubeCounts, [1, 3, 6, 10, 15], "Unit 3 staircase cube counts render in the worksheet");
    assert.deepEqual(releasedUnit3Original.labels, ["첫째", "둘째", "셋째", "넷째", "다섯째", "…"], "Unit 3 staircase labels and ellipsis render without added numeric hints");
    assert.deepEqual(releasedUnit3Original.labelPositions, [["33.588", "202"], ["41.383", "202"], ["49.177", "202"], ["56.971", "202"], ["64.765", "202"]], "Unit 3 staircase labels are centered below each connected shape");
    assert(!releasedUnit3Original.prompt.includes("21개"), "Unit 3 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await batch21Question.uncheck();
    const batch21Held = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH21?.items || [];
      const held = reviews.filter(review => review.sourceReadable === false);
      return { total: reviews.length, held: held.length, allLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
        const type = types.find(item => item.sourceItemId === review.sourceItemId);
        return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type)
          && !HSE_GENERATORS.generate(type, 3, 0, 1, 0) && HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId] === undefined);
      }) };
    });
    assert.deepEqual(batch21Held, { total: 25, held: 24, allLocked: true }, "untranscribed Unit 3 diagrams remain locked without invented prompts");
    const batch22Question = page.locator('#typeList input[data-type-id="6-2s-u3-t26"]');
    await batch22Question.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u3-t26");
    const releasedUnit3Table = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length
    }));
    assert.equal(releasedUnit3Table.typeId, "6-2s-u3-t26");
    assert.match(releasedUnit3Table.prompt, /다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로/);
    assert.match(releasedUnit3Table.prompt, /모든 겉면에 페인트를 칠했을 때/);
    assert(releasedUnit3Table.svgCount > 0, "Unit 3 exact height map and response table render in the worksheet");
    assert(!releasedUnit3Table.prompt.includes("0, 2, 5, 7, 5, 1"), "Unit 3 table answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await batch22Question.uncheck();
    const batch22Held = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH22?.items || [];
      const held = reviews.filter(review => review.sourceReadable === false);
      const released = reviews.filter(review => review.verified);
      return {
        total: reviews.length,
        held: held.length,
        released: released.map(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.resultContract === "table");
        }),
        allHeldLocked: held.every(review => {
        if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type)
            && !HSE_GENERATORS.generate(type, 3, 0, 1, 0) && HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId] === undefined);
        })
      };
    });
    assert.deepEqual(batch22Held, { total: 25, held: 24, released: [true], allHeldLocked: true }, "Unit 3 table original releases only after exact diagram and answer checks; unresolved scans remain locked");
    const batch23Held = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH23?.items || [];
      const held = reviews.filter(review => review.sourceReadable === false);
      return {
        total: reviews.length,
        held: held.length,
        allLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type)
            && !HSE_GENERATORS.generate(type, 3, 0, 1, 0) && HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId] === undefined);
        })
      };
    });
    assert.deepEqual(batch23Held, { total: 25, held: 25, allLocked: true }, "unreadable Unit 3 originals remain untranscribed, unanswered, and locked");
    const batch24Held = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH24?.items || [];
      const held = reviews.filter(review => review.sourceReadable === false);
      return {
        total: reviews.length,
        held: held.length,
        allLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === false && !HSE_GENERATORS.generatorKey(type)
            && !HSE_GENERATORS.generate(type, 3, 0, 1, 0) && HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId] === undefined);
        })
      };
    });
    assert.deepEqual(batch24Held, { total: 25, held: 25, allLocked: true }, "the 24th Unit 3 review keeps all unresolved originals untranscribed and locked");
    const batch25State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH25?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const laterRelease = window.hseSonnetReleasedItem(review.sourceItemId) || HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === review.sourceItemId);
          if (laterRelease?.verified) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch25State, { total: 25, released: 15, held: 10, releasedReady: true, heldLocked: true }, "Unit 4 releases only source- and answer-checked originals; all other prompts are answerless and locked");
    const batch26State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH26?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const laterRelease = window.hseSonnetReleasedItem(review.sourceItemId) || HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === review.sourceItemId);
          if (laterRelease?.verified) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch26State, { total: 25, released: 6, held: 19, releasedReady: true, heldLocked: true }, "Unit 4 releases only source- and answer-checked originals; unresolved prompts remain answerless and locked");
    const batch27State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH27?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const laterRelease = window.hseSonnetReleasedItem(review.sourceItemId) || HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === review.sourceItemId);
          if (laterRelease?.verified) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch27State, { total: 25, released: 5, held: 20, releasedReady: true, heldLocked: true }, "Unit 4 releases only source- and answer-checked originals; unresolved prompts remain answerless and locked");
    const batch28State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH28?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const laterRelease = window.hseSonnetReleasedItem(review.sourceItemId) || HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === review.sourceItemId);
          if (laterRelease?.verified) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch28State, { total: 25, released: 1, held: 24, releasedReady: true, heldLocked: true }, "Unit 4 batch four only releases the exact source with matching independent and handwritten answers");
    await page.selectOption("#unitFilter", "6-2s-u4");
    const unit4Example = page.locator('#typeList input[data-type-id="6-2s-u4-t14"]');
    await unit4Example.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t14");
    const releasedUnit4Example = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedUnit4Example.typeId, "6-2s-u4-t14");
    assert(releasedUnit4Example.prompt.includes("35%") && releasedUnit4Example.prompt.includes("10%"), "Unit 4 fixed original preserves the two printed percentage conditions");
    assert(!releasedUnit4Example.prompt.includes("2:3"), "Unit 4 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await unit4Example.uncheck();
    const unit4Diagram = page.locator('#typeList input[data-type-id="6-2s-u4-t20"]');
    await unit4Diagram.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t20");
    const releasedUnit4Diagram = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length,
      squareSize: (() => { const square = item.querySelector(".question-prompt svg rect"); return square ? [square.getAttribute("width"), square.getAttribute("height")] : []; })(),
      overlapPath: item.querySelector('.question-prompt svg path[fill="url(#source62u4dots)"]')?.getAttribute("d"),
      labels: [...item.querySelectorAll(".question-prompt svg text")].map(label => label.textContent.trim())
    }));
    assert.equal(releasedUnit4Diagram.typeId, "6-2s-u4-t20");
    assert(releasedUnit4Diagram.prompt.includes("직각삼각형") && releasedUnit4Diagram.svgCount > 0, "Unit 4 overlap diagram renders in the exact original");
    assert.deepEqual(releasedUnit4Diagram.squareSize, ["82", "82"], "Unit 4 second figure renders with equal square sides");
    assert.equal(releasedUnit4Diagram.overlapPath, "M92 112L108.75 112L174 194L92 194Z", "Unit 4 shaded polygon is the exact triangle-square intersection");
    assert.deepEqual(releasedUnit4Diagram.labels, ["㉮", "㉯"], "Unit 4 overlap labels render without added values");
    assert(!releasedUnit4Diagram.prompt.includes("64%"), "Unit 4 diagram answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await unit4Diagram.uncheck();
    const batch27UiCases = [
      { id: "6-2s-u4-t41", include: "세 사람이 가지고 있는 사탕은 모두 몇 개인가", answer: "126개" },
      { id: "6-2s-u4-t42", include: "세 개의 원이 겹쳐진 곳", answer: "9:30:40", hasSvg: true },
      { id: "6-2s-u4-t43", include: "사과나무가 감나무보다", answer: "14그루" },
      { id: "6-2s-u4-t44", include: "56000원일 때", answer: "259개" },
      { id: "6-2s-u4-t46", include: "구슬 88개를 민우", answer: "48개" }
    ];
    for (const check of batch27UiCases) {
      const checkbox = page.locator(`#typeList input[data-type-id="${check.id}"]`);
      await page.locator("#catalogPanel").evaluate((panel, id) => {
        const target = panel.querySelector(`#typeList input[data-type-id="${CSS.escape(id)}"]`);
        if (!target) throw new Error(`missing Unit 4 review type ${id}`);
        panel.scrollTop += target.getBoundingClientRect().top - panel.getBoundingClientRect().top - 100;
      }, check.id);
      await page.waitForTimeout(100);
      await checkbox.check();
      await page.click("#generateButton");
      await page.waitForFunction(id => document.querySelector("#problemView .question-item")?.dataset.typeId === id, check.id);
      const rendered = await page.locator("#problemView .question-item").evaluate(item => ({
        typeId: item.dataset.typeId,
        prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
        svgCount: item.querySelectorAll(".question-prompt svg").length,
        sourceFigure: (() => {
          const svg = item.querySelector(".question-prompt svg");
          if (!svg) return null;
          return {
            circles: svg.querySelectorAll(":scope > circle").length,
            clipPaths: svg.querySelectorAll("clipPath").length,
            labels: [...svg.querySelectorAll("text")].map(label => label.textContent.trim()),
            denseCommonPattern: svg.querySelector('pattern[id="source62-u4-e4m4-dots"]')?.getAttribute("width") === "2"
          };
        })()
      }));
      assert.equal(rendered.typeId, check.id);
      assert(rendered.prompt.includes(check.include), `${check.id} exact-source prompt renders`);
      assert(!rendered.prompt.includes(check.answer), `${check.id} answer is not exposed in the problem prompt`);
      if (check.hasSvg) {
        assert(rendered.svgCount > 0, `${check.id} source circle diagram renders`);
        assert.deepEqual(rendered.sourceFigure, { circles: 3, clipPaths: 3, labels: ["㉠", "㉡", "㉢"], denseCommonPattern: true }, `${check.id} preserves the three labeled circles and their dark common area`);
      }
      await page.click("#backButton");
      await checkbox.uncheck();
    }
    const batch28Example = page.locator('#typeList input[data-type-id="6-2s-u4-t48"]');
    await batch28Example.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t48");
    const releasedBatch28Example = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim()
    }));
    assert.equal(releasedBatch28Example.typeId, "6-2s-u4-t48");
    assert(releasedBatch28Example.prompt.includes("128개를 사고 12840원을 냈다"), "batch 28 exact-source prompt renders");
    assert(!releasedBatch28Example.prompt.includes("75원"), "batch 28 answer is not exposed in the problem prompt");
    await page.click("#backButton");
    await batch28Example.uncheck();
    const batch29Mission3 = page.locator('#typeList input[data-type-id="6-2s-u4-t52"]');
    await batch29Mission3.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t52");
    const releasedBatch29Mission3 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length,
      svgLabel: item.querySelector(".question-prompt svg")?.getAttribute("aria-label")
    }));
    assert.equal(releasedBatch29Mission3.typeId, "6-2s-u4-t52");
    assert(releasedBatch29Mission3.prompt.includes("선분 ㄴㄹ과 선분 ㄹㄷ의 길이의 비는 2:9") && /176cm(?:²|2)/.test(releasedBatch29Mission3.prompt), "batch 29 exact-source prompt preserves both ratios and the printed area");
    assert.equal(releasedBatch29Mission3.svgCount, 1, "batch 29 source triangle diagram renders once");
    assert.match(releasedBatch29Mission3.svgLabel, /삼각형 ㄱㄴㄷ/);
    assert(!releasedBatch29Mission3.prompt.includes("48cm²"), "batch 29 answer is not exposed in the problem prompt");
    if (process.env.HSE_UNIT4_BATCH5_COMPARE_CAPTURE) {
      await page.locator("#problemView .question-item .question-prompt").screenshot({ path: process.env.HSE_UNIT4_BATCH5_COMPARE_CAPTURE });
    }
    await page.click("#backButton");
    await batch29Mission3.uncheck();
    const batch30Mission6 = page.locator('#typeList input[data-type-id="6-2s-u4-t22"]');
    await batch30Mission6.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t22");
    const releasedBatch30Mission6 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\\s+/g, " ").trim(),
      fractionLabels: [...item.querySelectorAll('.question-prompt [role="img"]')].map(node => node.getAttribute("aria-label"))
    }));
    assert.equal(releasedBatch30Mission6.typeId, "6-2s-u4-t22");
    assert(releasedBatch30Mission6.prompt.includes("남은 돈의 비가 7:3"), "batch 30 exact-source prompt retains the printed remainder ratio");
    assert(releasedBatch30Mission6.fractionLabels.includes("4분의 3"), "batch 30 source preserves the printed 3/4 amount spent");
    assert(releasedBatch30Mission6.fractionLabels.includes("5분의 2"), "batch 30 source preserves the printed 2/5 amount spent");
    assert(!releasedBatch30Mission6.prompt.includes("3/5") && !releasedBatch30Mission6.prompt.includes("28:5"), "batch 30 prompt corrects the old transcription without exposing the answer");
    if (process.env.HSE_UNIT4_BATCH6_COMPARE_CAPTURE) {
      await page.locator("#problemView .question-item .question-prompt").screenshot({ path: process.env.HSE_UNIT4_BATCH6_COMPARE_CAPTURE });
    }
    await page.click("#backButton");
    await batch30Mission6.uncheck();
    const batch30State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH30?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const laterRelease = window.hseSonnetReleasedItem(review.sourceItemId) || HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === review.sourceItemId);
          if (laterRelease?.verified) return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch30State, { total: 25, released: 1, held: 24, unreadable: 13, releasedReady: true, heldLocked: true }, "batch 30 releases only the corrected exact original and holds unresolved sources without answers");
    const batch31State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH31?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        releasedReady: released.every(review => {
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact === true && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch31State, { total: 25, released: 1, held: 24, unreadable: 13, releasedReady: true, heldLocked: true }, "batch 31 releases only the exact original with matching independent and handwritten answers");
    const batch32State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH32?.items || [];
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: reviews.filter(review => review.verified).length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch32State, { total: 25, released: 0, held: 25, unreadable: 14, heldLocked: true }, "batch 32 keeps all unresolved originals locked and does not expose answers");
    const batch33State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH33?.items || [];
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: reviews.filter(review => review.verified).length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable === false ? type.fixedOriginalRegistered === false && original === undefined
              : type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""));
        })
      };
    });
    assert.deepEqual(batch33State, { total: 25, released: 0, held: 25, unreadable: 14, heldLocked: true }, "batch 33 keeps unresolved originals locked and does not expose answers");
    const batch31Mission5 = page.locator('#typeList input[data-type-id="6-2s-u4-t54"]');
    await page.selectOption("#compositionOriginalCount", "1");
    await page.selectOption("#compositionSimilarCount", "0");
    await batch31Mission5.check();
    await page.click("#generateButton");
    await page.waitForFunction(() => document.querySelector("#problemView .question-item")?.dataset.typeId === "6-2s-u4-t54");
    const releasedBatch31Mission5 = await page.locator("#problemView .question-item").evaluate(item => ({
      typeId: item.dataset.typeId,
      prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
      svgCount: item.querySelectorAll(".question-prompt svg").length,
      registeredAnswer: HSE_TEXTBOOK_ORIGINALS?.["6-2s-u4-e5-mission-5"]?.answer
    }));
    assert.equal(releasedBatch31Mission5.typeId, "6-2s-u4-t54");
    assert(releasedBatch31Mission5.prompt.includes("63개를 사고 13500원을 지불했다")
      && releasedBatch31Mission5.prompt.includes("사탕 5개의 가격과 초콜릿 4개의 가격이 같았다"), "batch 31 prompt preserves the exact printed counts and price condition");
    assert.equal(releasedBatch31Mission5.svgCount, 0, "batch 31 text-only source does not gain an invented figure");
    assert.equal(releasedBatch31Mission5.registeredAnswer, "200원");
    assert(!releasedBatch31Mission5.prompt.includes("200원"), "batch 31 answer is not exposed in the problem prompt");
    if (process.env.HSE_UNIT4_BATCH7_COMPARE_CAPTURE) {
      await page.locator("#problemView .question-item .question-prompt").screenshot({ path: process.env.HSE_UNIT4_BATCH7_COMPARE_CAPTURE });
    }
    await page.click("#backButton");
    await batch31Mission5.uncheck();
    const heldUnit4Exploration = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const type = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types)).find(item => item.sourceItemId === "6-2s-u4-e5-exploration");
      const original = HSE_TEXTBOOK_ORIGINALS?.[type?.sourceItemId];
      return Boolean(type?.reviewLocked && type.fixedOriginalRegistered === true && original?.sourceExact === true && original.answer === ""
        && original.prompt.includes("언니가 낸 돈이 15000원일 때") && !original.prompt.includes("150000원")
        && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0));
    });
    assert.equal(heldUnit4Exploration, true, "the two-part Unit 4 exploration remains transcribed but locked because one handwritten response conflicts");
    await page.selectOption("#unitFilter", "6-2s-u5");
    const activeUnit5 = [
      ["6-2s-u5-t5", "11.16m", false], ["6-2s-u5-t6", "45cm", true], ["6-2s-u5-t8", "39.25m", true],
      ["6-2s-u5-t9", "굵은 선으로 표시된 바깥 둘레", true], ["6-2s-u5-t10", "13cm", true], ["6-2s-u5-t17", "20cm", true],
      ["6-2s-u5-t19", "50.24cm", false], ["6-2s-u5-t20", "78.84cm", true], ["6-2s-u5-t21", "9.42cm", true],
      ["6-2s-u5-t24", "정사각형 안에 사분원 2개", true]
    ];
    for (const [typeId, sourceText, expectsDiagram] of activeUnit5) {
      const checkbox = page.locator(`#typeList input[data-type-id="${typeId}"]`);
      await checkbox.check();
      await page.selectOption("#compositionOriginalCount", "1");
      await page.selectOption("#compositionSimilarCount", "0");
      await page.click("#generateButton");
      await page.waitForFunction(expected => document.querySelector("#problemView .question-item")?.dataset.typeId === expected, typeId);
      const rendered = await page.locator("#problemView .question-item").evaluate(item => ({
        typeId: item.dataset.typeId,
        prompt: item.querySelector(".question-prompt")?.textContent.replace(/\s+/g, " ").trim(),
        svgCount: item.querySelectorAll(".question-prompt svg").length,
        sourceAnswer: HSE_TEXTBOOK_ORIGINALS?.[HSE_CURRICULUM.semesters.find(s => s.id === "6-2").units.flatMap(unit => unit.subunits.flatMap(group => group.types)).find(type => type.id === item.dataset.typeId)?.sourceItemId]?.answer
      }));
      assert.equal(rendered.typeId, typeId, `${typeId} selected Unit 5 original renders`);
      assert(rendered.prompt.includes(sourceText), `${typeId} prompt preserves the source wording/data`);
      assert.equal(rendered.svgCount > 0, expectsDiagram, `${typeId} preserves the source diagram/text-only format`);
      assert(rendered.sourceAnswer && !rendered.prompt.includes(rendered.sourceAnswer), `${typeId} answer is held outside the problem prompt`);
      await page.click("#backButton");
      await checkbox.uncheck();
    }
    const batch34State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH34?.items || [];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        })
      };
    });
    assert.deepEqual(batch34State, { total: 25, released: 10, held: 15, unreadable: 10, releasedReady: true, heldLocked: true }, "batch 34 releases only exact originals with matching independent and handwritten answers");
    const batch35State = await page.evaluate(() => {
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const reviews = HSE_SILRYEOK_BATCH35?.items || [];
      const held = reviews.filter(review => !review.verified);
      const trackType = types.find(type => type.sourceItemId === "6-2s-u5-e3-example-3");
      const trackOriginal = HSE_TEXTBOOK_ORIGINALS?.["6-2s-u5-e3-example-3"];
      return {
        total: reviews.length,
        released: reviews.filter(review => review.verified).length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        heldLocked: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수(1~6단원)에서 다시 판독해 연 항목
          const type = types.find(item => item.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        }),
        trackPromptRegisteredWithoutAnswer: Boolean(trackType?.fixedOriginalRegistered && trackOriginal?.sourceExact === true && trackOriginal.answer === ""),
        trackStillLocked: Boolean(trackType?.reviewLocked && trackType.independentAnswerCalculated && !trackType.handwrittenAnswerMatches)
      };
    });
    assert.deepEqual(batch35State, { total: 25, released: 0, held: 25, unreadable: 19, heldLocked: true, trackPromptRegisteredWithoutAnswer: true, trackStillLocked: true }, "batch 35 preserves readable source prompts while holding every unconfirmed answer");
    const batch36State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_BATCH36?.items || [];
      const previous = HSE_SILRYEOK_BATCH35?.items || [];
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      return {
        total: reviews.length,
        held: reviews.filter(review => !review.verified).length,
        released: reviews.filter(review => review.verified).length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        sameOrder: reviews.every((review, index) => review.sourceItemId === previous[index]?.sourceItemId),
        latestReasons: reviews.every(review => review.reason.endsWith("2026-12-13 묶음 3 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.")),
        allLocked: reviews.every(review => {
          if (window.hseSonnetReviewed(review.sourceItemId)) return true;   // 소넷 재검수가 판정·사유를 다시 쓴 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          return Boolean(type?.reviewLocked && !type.sourceVerified && type.reviewReason === review.reason
            && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0));
        }),
        noAnswers: reviews.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return !original || original.answer === "";
        })
      };
    });
    assert.deepEqual(batch36State, { total: 25, held: 25, released: 0, unreadable: 19, sameOrder: true, latestReasons: true, allLocked: true, noAnswers: true }, "batch 36 rechecks the same unresolved Unit 5 entries without exposing answers");
    const batch37State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_BATCH37?.items || [];
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const expectedIds = [
        "6-2s-u6-e1-exploration", "6-2s-u6-e1-example-1", "6-2s-u6-e1-example-2", "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4",
        "6-2s-u6-e1-mission-1", "6-2s-u6-e1-mission-2", "6-2s-u6-e1-mission-3", "6-2s-u6-e1-mission-4", "6-2s-u6-e1-mission-5", "6-2s-u6-e1-mission-6",
        "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-1", "6-2s-u6-e2-example-2", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4",
        "6-2s-u6-e2-mission-1", "6-2s-u6-e2-mission-2", "6-2s-u6-e2-mission-3", "6-2s-u6-e2-mission-4", "6-2s-u6-e2-mission-5", "6-2s-u6-e2-mission-6",
        "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2"
      ];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        ordered: reviews.every((review, index) => review.sourceItemId === expectedIds[index]),
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLockedWithoutAnswers: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        }),
        mismatchCount: reviews.filter(review => review.handwriting === "mismatch").length
      };
    });
    assert.deepEqual(batch37State, { total: 25, released: 16, held: 9, unreadable: 6, ordered: true, releasedReady: true, heldLockedWithoutAnswers: true, mismatchCount: 0 }, "batch 37 only releases source-exact Unit 6 originals with matching independent and handwritten answers");
    const batch38State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_BATCH38?.items || [];
      const previous = (HSE_SILRYEOK_BATCH37?.items || []).filter(review => !review.verified);
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const expectedNewIds = [
        "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4", "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
        "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4", "6-2s-u6-e4-mission-1", "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3"
      ];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        sameOrder: reviews.slice(0, previous.length).every((review, index) => review.sourceItemId === previous[index]?.sourceItemId),
        ordered: reviews.slice(previous.length).every((review, index) => review.sourceItemId === expectedNewIds[index]),
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLockedWithoutAnswers: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const currentReview = (HSE_SILRYEOK_BATCH39?.items || []).find(item => item.sourceItemId === review.sourceItemId) || review;
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (currentReview.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        }),
        mismatchCount: reviews.filter(review => review.handwriting === "mismatch").length
      };
    });
    assert.deepEqual(batch38State, { total: 25, released: 1, held: 24, unreadable: 21, sameOrder: true, ordered: true, releasedReady: true, heldLockedWithoutAnswers: true, mismatchCount: 1 }, "batch 38 rechecks the nine remaining Unit 6 holds and adds sixteen source items, releasing only the fully checked original");
    const batch39State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_BATCH39?.items || [];
      const previous = (HSE_SILRYEOK_BATCH38?.items || []).filter(review => !review.verified);
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const expectedNewIds = ["6-2s-u6-e4-mission-4"];
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        sameOrder: reviews.slice(0, previous.length).every((review, index) => review.sourceItemId === previous[index]?.sourceItemId),
        ordered: reviews.slice(previous.length).every((review, index) => review.sourceItemId === expectedNewIds[index]),
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLockedWithoutAnswers: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (review.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        }),
        mismatchCount: reviews.filter(review => review.handwriting === "mismatch").length
      };
    });
    assert.deepEqual(batch39State, { total: 25, released: 0, held: 25, unreadable: 21, sameOrder: true, ordered: true, releasedReady: true, heldLockedWithoutAnswers: true, mismatchCount: 3 }, "batch 39 rechecks exactly the current top 25 locked Unit 6 items without releasing unresolved sources");
    const batch40State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_BATCH40?.items || [];
      const previous = (HSE_SILRYEOK_BATCH39?.items || []).filter(review => !review.verified);
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        unreadable: reviews.filter(review => review.sourceReadable === false).length,
        sameOrder: reviews.every((review, index) => review.sourceItemId === previous[index]?.sourceItemId),
        ordered: reviews.slice(previous.length).length === 0,
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && !type.reviewLocked && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLockedWithoutAnswers: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          const currentReview = (HSE_SILRYEOK_BATCH40?.items || []).find(item => item.sourceItemId === review.sourceItemId) || review;
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && (currentReview.sourceReadable ? original?.sourceExact === true && original.answer === "" : type.fixedOriginalRegistered === false && original === undefined));
        }),
        mismatchCount: reviews.filter(review => review.handwriting === "mismatch").length
      };
    });
    assert.deepEqual(batch40State, { total: 25, released: 0, held: 25, unreadable: 21, sameOrder: true, ordered: true, releasedReady: true, heldLockedWithoutAnswers: true, mismatchCount: 3 }, "batch 40 rechecks exactly the top 25 still-locked Unit 6 items without exposing unresolved answers");
    const sonnetU12State = await page.evaluate(() => {
      const reviews = HSE_SILRYEOK_SONNET_U12?.items || [];
      const semester = HSE_CURRICULUM.semesters.find(item => item.id === "6-2");
      const types = semester.units.flatMap(unit => unit.subunits.flatMap(group => group.types));
      const released = reviews.filter(review => review.verified);
      const held = reviews.filter(review => !review.verified);
      return {
        total: reviews.length,
        released: released.length,
        held: held.length,
        releasedReady: released.every(review => {
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_GENERATORS.textbookOriginal?.(type);
          return Boolean(type && type.reviewLocked === false && type.fixedOriginalOnly && original?.sourceExact && original.answer && original.solution);
        }),
        heldLockedWithoutAnswers: held.every(review => {
          if (window.hseSonnetReleasedItem(review.sourceItemId)) return true;   // 소넷 재검수에서 다시 판독해 연 항목
          const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
          const original = HSE_TEXTBOOK_ORIGINALS?.[review.sourceItemId];
          return Boolean(type?.reviewLocked && !HSE_GENERATORS.generatorKey(type) && !HSE_GENERATORS.generate(type, 3, 0, 1, 0)
            && original?.sourceExact === true && original.answer === "");
        })
      };
    });
    assert.deepEqual(sonnetU12State, { total: 34, released: 14, held: 20, releasedReady: true, heldLockedWithoutAnswers: true }, "Unit 1-2 locked main items were rechecked: 14 released with exact originals, 20 held without answers");
    assert.deepEqual(errors, []);
    console.log(`6-2 실력 브라우저 감사 통과: 본문 ${model.dataCount}개(검증 복사 ${model.copied} · 고정 원문 ${model.fixedOriginals} · 1단원 잠금 ${model.locked.length} · 2–6단원 잠금 ${model.pendingMainCount}) · 확인학습 색인 ${model.practiceCount}개(잠금 ${model.pendingPracticeCount}) · 검수 원문 ${model.batchReviewCount}개 · 묶음 40 활성 ${batch40State.released} · 잠금 ${batch40State.held}`);
  } finally { await browser.close(); }
}).catch(error => { console.error(error); process.exitCode = 1; });
