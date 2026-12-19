// 2026-12-20: 일품 4-2 소단원 틀. 데이터 파일(source-4-2-ilpum-*.js)이 window.HSE_ILPUM42["4-2i-uU-pP-section-N"] = { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold? } 를 채운다.
// 이 파일은 데이터 파일 뒤, app.js 앞에서 실행되어 4-2 학기에 book: "ilpum" 단원(항목이 있는 단원만)을 만든다.
// 단원 id 는 4-1 일품과 같은 모양(4-2i-u1), 유형 id 는 항목 키 그대로. 본책은 개념탐구 제목(group)별, 확인학습은 단원 끝 「확인학습」 한 묶음.
// 교재 PDF 쪽(pdfPage)의 인쇄 쪽은 본책 기준 PDF쪽 + 5(항목의 printedPage 를 우선한다). 유사문제는 없다(고정 원문만).
(function (root) {
  "use strict";
  const registry = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};
  const generators = root.HSE_GENERATORS;
  const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "4-2");
  if (!generators || !semester || generators.__ilpum42 || semester.units.some(unit => unit.book === "ilpum")) return;

  const previousKey = generators.generatorKey.bind(generators);
  const previousGenerate = generators.generate.bind(generators);
  const previousOriginal = generators.textbookOriginal;
  const previousSimilars = generators.textbookSimilars;
  const UNIT_NAMES = { 1: "분수의 덧셈과 뺄셈", 2: "삼각형", 3: "소수의 덧셈과 뺄셈", 4: "사각형", 5: "꺾은선그래프", 6: "다각형" };
  const SECTION_RANK = { exploration: 0, example: 1, mission: 2, practice: 3 };
  const HOLD_REASON = "원문 그림·정답을 더 확인해야 합니다.";
  const idPattern = /^4-2i-u(\d)-p(\d+)-(exploration|example|mission|practice)-(\d+(?:-\d+)?)$/;
  const complete = item => item && typeof item.prompt === "string" && item.prompt.trim()
    && item.answer !== undefined && item.answer !== null && String(item.answer).trim()
    && typeof item.solution === "string" && item.solution.trim();
  // copyOf: 실력 4-2 등 이미 열린 유형과 같은 문제면 그 유형의 원문·유사문제·풀이를 그대로 쓴다(4-1 일품의 copyOfTypeId 와 같은 방식).
  const typeFor = id => { for (const unit of semester.units) for (const group of unit.subunits) for (const type of group.types) if (type.id === id) return type; return null; };
  const linkedOf = type => { const id = registry[type.id]?.copyOf; const original = id && typeFor(id); return original && !original.reviewLocked && original.sourceVerified !== false && previousKey(original) ? original : null; };
  const isIlpum42 = type => Boolean(type) && type.book === "ilpum" && typeof type.id === "string" && idPattern.test(type.id) && registry[type.id] !== undefined;
  const entryFor = type => {
    if (registry[type.id]?.copyOf) return null;
    const item = registry[type.id];
    return isIlpum42(type) && !type.reviewLocked && complete(item) && !item.hold ? item : null;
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
    const unitId = `4-2i-u${unitNumber}`;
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
            generationMode: held ? "review-locked" : linked ? original.generationMode : "fixed-textbook-original",
            verifiedVariantCount: linked && !held ? original.verifiedVariantCount : 0, verifiedVariantTarget: linked && !held ? original.verifiedVariantTarget ?? original.verifiedVariantCount ?? 0 : 0,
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
    if (!isIlpum42(typeOrName)) return previousKey(typeOrName);
    const original = linkedOf(typeOrName);
    return original ? previousKey(original) : registry[typeOrName.id]?.copyOf ? "" : "fixed-textbook-original";
  };
  generators.generate = (type, ...rest) => {
    if (!isIlpum42(type)) return previousGenerate(type, ...rest);
    const original = linkedOf(type);
    return original ? relabel(previousGenerate(original, ...rest), type) : null;
  };
  generators.textbookOriginal = type => {
    if (!isIlpum42(type)) return previousOriginal ? previousOriginal(type) : null;
    const linkedType = linkedOf(type);
    if (linkedType) {
      const made = (previousOriginal && previousOriginal(linkedType)) || previousGenerate(linkedType, 2, 0, 20261220, 0);
      return relabel(made, type);
    }
    const item = entryFor(type);
    if (!item) return null;
    const id = type.sourceItemId || type.id;
    const wrap = body => `<div class="ilpum42-original" data-source-item-id="${id}" data-pool-index="0">${body}</div>`;
    return {
      prompt: wrap(item.prompt), answer: item.answer, solution: wrap(item.solution),
      ...(item.answerVisual ? { answerVisual: item.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      generator: "textbookOriginal", generationMode: "textbook-original", verifiedPoolIndex: 0,
      sourceStructurePreserved: true, sourceExact: true, publisherAnswerVerified: false, officialAnswerVerified: false,
      independentAnswerVerified: true
    };
  };
  generators.textbookSimilars = type => {
    if (!isIlpum42(type)) return previousSimilars ? previousSimilars(type) : [];
    const original = linkedOf(type);
    return original && previousSimilars ? (previousSimilars(original) || []).map(question => relabel(question, type)) : [];
  };
  Object.defineProperty(generators, "__ilpum42", { value: true });
})(typeof window !== "undefined" ? window : globalThis);
