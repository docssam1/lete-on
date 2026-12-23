// 2026-12-21: 일품 6-2 소단원 틀(일품 4-2 틀을 6-2용으로 고침). 데이터 파일(source-6-2-ilpum-*.js)이 window.HSE_ILPUM62["6-2i-uU-pP-section-N"] = { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf?, similarOf?, similars? } 를 채운다.
// 일품 6-2 는 출판사 답지가 없다. 답·풀이는 직접 풀어 만든다(independentAnswerVerified). copyOf = 실력·심화 6-2 의 같은 문제(원문·답·풀이·유사문제를 그대로 씀).
// similarOf = 실력·심화 6-2 의 비슷한 문제 유형 id. 원문·답·풀이는 일품 것을 쓰고, 유사문제만 그 유형의 원문·유사문제·생성기에서 가져온다.
// 이 파일은 데이터 파일 뒤, app.js 바로 앞(실력·심화 6-2 확인학습 유형이 모두 만들어진 뒤)에서 실행되어 6-2 학기에 book: "ilpum" 단원(항목이 있는 단원만)을 만든다.
// 단원 id 는 4-2 일품과 같은 모양(6-2i-u1), 유형 id 는 항목 키 그대로. 본책은 개념탐구 제목(group)별, 확인학습은 단원 끝 「확인학습」 한 묶음.
// 인쇄 쪽은 항목의 printedPage(쪽 아래 숫자를 직접 읽은 값)를 쓴다. 유사문제는 copyOf·similarOf 로 연결한 유형에서만 나온다.
(function (root) {
  "use strict";
  const registry = root.HSE_ILPUM62 = root.HSE_ILPUM62 || {};
  const generators = root.HSE_GENERATORS;
  const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
  if (!generators || !semester || generators.__ilpum62 || semester.units.some(unit => unit.book === "ilpum")) return;

  const previousKey = generators.generatorKey.bind(generators);
  const previousGenerate = generators.generate.bind(generators);
  const previousOriginal = generators.textbookOriginal;
  const previousSimilars = generators.textbookSimilars;
  const UNIT_NAMES = { 1: "분수의 나눗셈", 2: "소수의 나눗셈", 3: "공간과 입체", 4: "비례식과 비례배분", 5: "원의 넓이", 6: "원기둥, 원뿔, 구" };
  const SECTION_RANK = { exploration: 0, example: 1, mission: 2, practice: 3 };
  const HOLD_REASON = "원문 그림·정답을 더 확인해야 합니다.";
  const idPattern = /^6-2i-u(\d)-p(\d+)-(exploration|example|mission|practice)-(\d+(?:-\d+)?)$/;
  const complete = item => item && typeof item.prompt === "string" && item.prompt.trim()
    && item.answer !== undefined && item.answer !== null && String(item.answer).trim()
    && typeof item.solution === "string" && item.solution.trim();
  // copyOf: 실력·심화 6-2 의 이미 열린 유형과 같은 문제면 그 유형의 원문·유사문제·풀이를 그대로 쓴다(4-1·4-2 일품의 copyOfTypeId 와 같은 방식).
  const typeFor = id => { for (const unit of semester.units) for (const group of unit.subunits) for (const type of group.types) if (type.id === id) return type; return null; };
  const linkedOf = type => { const id = registry[type.id]?.copyOf; const original = id && typeFor(id); return original && !original.reviewLocked && original.sourceVerified !== false && previousKey(original) ? original : null; };
  // similarOf: 일품 원문은 그대로 두고 유사문제만 실력·심화의 비슷한 유형에서 가져온다.
  const similarOf = type => { const id = registry[type.id]?.similarOf; const other = id && typeFor(id); return other && !other.reviewLocked && other.sourceVerified !== false && previousKey(other) ? other : null; };
  const isIlpum62 = type => Boolean(type) && type.book === "ilpum" && typeof type.id === "string" && idPattern.test(type.id) && registry[type.id] !== undefined;
  const entryFor = type => {
    if (registry[type.id]?.copyOf) return null;
    const item = registry[type.id];
    return isIlpum62(type) && !type.reviewLocked && complete(item) && !item.hold ? item : null;
  };
  const numberKey = text => String(text).split("-").map(Number);
  const compareEntries = (a, b) => a.pdfPage - b.pdfPage || SECTION_RANK[a.section] - SECTION_RANK[b.section]
    || (() => { const x = numberKey(a.no), y = numberKey(b.no); for (let i = 0; i < Math.max(x.length, y.length); i += 1) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; })();

  const entries = Object.entries(registry).map(([id, item]) => {
    const match = idPattern.exec(id);
    return match && item ? { id, item, unit: Number(match[1]), pdfPage: Number(match[2]), section: match[3], no: match[4] } : null;
  }).filter(Boolean);

  const units = [];
  for (const unitNumber of [...new Set(entries.map(entry => entry.unit))].sort((a, b) => a - b)) {
    const unitId = `6-2i-u${unitNumber}`;
    const unitEntries = entries.filter(entry => entry.unit === unitNumber).sort(compareEntries);
    const groups = [];
    for (const entry of unitEntries) {
      const groupName = entry.section === "practice" ? "확인학습" : entry.item.group || "본책";
      let group = groups.find(item => item.name === groupName);
      if (!group) groups.push(group = { name: groupName, entries: [] });
      group.entries.push(entry);
    }
    // 확인학습은 단원 맨 끝 묶음.
    groups.sort((a, b) => Number(a.name === "확인학습") - Number(b.name === "확인학습"));
    units.push({
      id: unitId, number: unitNumber, name: UNIT_NAMES[unitNumber] || `${unitNumber}단원`, book: "ilpum",
      subunits: groups.map((group, groupIndex) => ({
        id: `${unitId}-s${groupIndex + 1}`, number: groupIndex + 1, name: group.name,
        types: group.entries.map(({ id, item, section, pdfPage }, order) => {
          const original = item.copyOf ? typeFor(item.copyOf) : null;
          const linked = Boolean(original) && !original.reviewLocked && original.sourceVerified !== false;
          // copyOf 와 similarOf 를 함께 쓰면 원문·답·풀이는 copyOf, 유사문제는 similarOf 에서 온다(같은 문제 유형에 유사문제가 없을 때).
          const similar = item.similarOf ? typeFor(item.similarOf) : null;
          const borrows = Boolean(similar) && !similar.reviewLocked && similar.sourceVerified !== false;
          const held = Boolean(item.hold) || (item.copyOf ? !linked : !complete(item));
          const label = item.label || (section === "exploration" ? `개념탐구 ${item.number}` : section === "example" ? `예제 ${item.number}` : section === "mission" ? `Mission ${item.number}` : `확인학습 ${item.number}번`);
          return {
            id, book: "ilpum", sourceTier: "ilpum", number: order + 1,
            name: item.name || label, label: item.name || label, difficultyBand: 0,
            sourceItemId: id, sourceItemLabel: label, sourceSection: section,
            sourcePrintedPage: item.printedPage, sourcePdfPage: pdfPage,
            sourceVerified: !held, publisherKeyVerified: false, independentAnswerVerified: !held,
            sourceMeta: { figurePalette: "monochrome", keyBook: "ilpum" },
            reviewLocked: held, reviewReason: held ? HOLD_REASON : "",
            fixedOriginalOnly: true,
            ...(linked && !held ? { copyOfTypeId: original.id, copyRelation: "same" } : {}),
            ...(borrows && !held ? { similarOfTypeId: similar.id, similarRelation: "similar" } : {}),
            generationMode: held ? "review-locked" : borrows ? similar.generationMode : linked ? original.generationMode : "fixed-textbook-original",
            verifiedVariantCount: held ? 0 : borrows ? similar.verifiedVariantCount : linked ? original.verifiedVariantCount : 0,
            verifiedVariantTarget: held ? 0 : borrows ? similar.verifiedVariantTarget ?? similar.verifiedVariantCount ?? 0 : linked ? original.verifiedVariantTarget ?? original.verifiedVariantCount ?? 0 : 0,
            answerVisualRequired: linked ? Boolean(original.answerVisualRequired) : Boolean(item.answerVisual), answerVisualStatus: held ? "locked" : linked ? original.answerVisualStatus || "not-required" : item.answerVisual ? "verified" : "not-required",
            problemVisualRequired: false
          };
        })
      }))
    });
  }
  semester.units.push(...units);

  const relabel = (question, type) => question && ({ ...question, typeId: type.id, sourceItemId: type.sourceItemId || type.id });
  generators.generatorKey = typeOrName => {
    if (!isIlpum62(typeOrName)) return previousKey(typeOrName);
    const original = similarOf(typeOrName) || linkedOf(typeOrName);
    return original ? previousKey(original) : registry[typeOrName.id]?.copyOf ? "" : "fixed-textbook-original";
  };
  generators.generate = (type, ...rest) => {
    if (!isIlpum62(type)) return previousGenerate(type, ...rest);
    const original = similarOf(type) || linkedOf(type);
    return original ? relabel(previousGenerate(original, ...rest), type) : null;
  };
  generators.textbookOriginal = type => {
    if (!isIlpum62(type)) return previousOriginal ? previousOriginal(type) : null;
    const linkedType = linkedOf(type);
    if (linkedType) {
      const made = (previousOriginal && previousOriginal(linkedType)) || previousGenerate(linkedType, 2, 0, 20261221, 0);
      return relabel(made, type);
    }
    const item = entryFor(type);
    if (!item) return null;
    const id = type.sourceItemId || type.id;
    const wrap = body => `<div class="ilpum62-original" data-source-item-id="${id}" data-pool-index="0">${body}</div>`;
    return {
      prompt: wrap(item.prompt), answer: item.answer, solution: wrap(item.solution),
      ...(item.answerVisual ? { answerVisual: item.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      generator: "textbookOriginal", generationMode: "textbook-original", verifiedPoolIndex: 0,
      sourceStructurePreserved: true, sourceExact: true, publisherAnswerVerified: false, officialAnswerVerified: false,
      independentAnswerVerified: true
    };
  };
  // similars: 일품 항목에 직접 만든 유사문제 [{ prompt, answer, solution, answerVisual? }] (실력·심화에 비슷한 유형이 없을 때). 빌려 온 유사문제보다 먼저 쓴다.
  const ownSimilars = type => {
    const item = registry[type.id];
    if (!item || item.hold || !Array.isArray(item.similars)) return [];
    const id = type.sourceItemId || type.id;
    return item.similars.filter(complete).map((entry, index) => ({
      prompt: `<div class="ilpum62-similar" data-source-item-id="${id}" data-pool-index="${index + 1}">${entry.prompt}</div>`,
      answer: entry.answer, solution: `<div class="ilpum62-similar" data-source-item-id="${id}" data-pool-index="${index + 1}">${entry.solution}</div>`,
      ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      generator: "textbookSimilar", generationMode: "textbook-similar", verifiedPoolIndex: index + 1,
      independentAnswerVerified: true
    }));
  };
  generators.textbookSimilars = type => {
    if (!isIlpum62(type)) return previousSimilars ? previousSimilars(type) : [];
    const own = ownSimilars(type);
    const other = similarOf(type);
    if (!other) {
      const original = linkedOf(type);
      return [...own, ...(original && previousSimilars ? (previousSimilars(original) || []).map(question => relabel(question, type)) : [])];
    }
    // 비슷한 문제 유형의 원문도 이 일품 문항의 유사문제로 쓴다(교재가 달라 원문이 겹치지 않음).
    const safe = fn => { try { return fn(); } catch (error) { return null; } };
    const otherOriginal = previousOriginal ? safe(() => previousOriginal(other)) : null;
    const otherSimilars = previousSimilars ? safe(() => previousSimilars(other)) || [] : [];
    return [...own, ...[otherOriginal, ...otherSimilars].filter(Boolean).map(question => relabel(question, type))];
  };
  Object.defineProperty(generators, "__ilpum62", { value: true });
})(typeof window !== "undefined" ? window : globalThis);
