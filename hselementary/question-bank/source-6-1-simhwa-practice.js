// 2026-12-17: 6-1 심화 「확인학습 원문」 소단원 틀.
// 데이터 파일(source-6-1-simhwa-practice-p*.js)이 window.HSE_SIMHWA61_PRACTICE["6-1-uU-practice-N"] = { unit, number, page, name, prompt, answer, solution, answerVisual?, hold? } 를 채운다.
// 이 파일은 데이터 파일 뒤, app.js 앞에서 실행되어 항목이 있는 단원에 「확인학습 원문」 소단원을 「창작 연습」 앞에 넣는다.
// page는 PDF 쪽(스캔 파일의 쪽)이며 교재 인쇄 쪽은 PDF쪽 + 8이다(6-1심화.pdf 채점본 기준). 유사문제는 없다(고정 원문만).
(function (root) {
  "use strict";
  const registry = root.HSE_SIMHWA61_PRACTICE = root.HSE_SIMHWA61_PRACTICE || {};
  const generators = root.HSE_GENERATORS;
  const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-1");
  if (!generators || !semester || generators.__simhwa61Practice) return;

  const idPattern = /^6-1-u(\d)-practice-(\d+)$/;
  const complete = item => item && typeof item.prompt === "string" && item.prompt.trim()
    && item.answer !== undefined && item.answer !== null && String(item.answer).trim()
    && typeof item.solution === "string" && item.solution.trim();
  const isPracticeType = type => Boolean(type) && typeof type.id === "string" && idPattern.test(type.id)
    && type.sourceSection === "practice" && type.book !== "silryeok" && type.book !== "ilpum";
  const entryFor = type => {
    const item = registry[type.id];
    return isPracticeType(type) && !type.reviewLocked && complete(item) ? item : null;
  };

  for (let unitNo = 1; unitNo <= 6; unitNo += 1) {
    const unit = semester.units.find(item => item.number === unitNo && item.book !== "silryeok" && item.book !== "ilpum");
    if (!unit || unit.subunits.some(group => group.id === `${unit.id}-practice`)) continue;
    const entries = Object.entries(registry)
      .map(([id, item]) => ({ id, item, match: idPattern.exec(id) }))
      .filter(entry => entry.match && Number(entry.match[1]) === unitNo && entry.item)
      .sort((left, right) => Number(left.match[2]) - Number(right.match[2]));
    if (!entries.length) continue;
    const types = entries.map(({ id, item }, index) => {
      const number = Number(item.number) || Number(idPattern.exec(id)[2]);
      const held = Boolean(item.hold);
      const page = Number(item.page);
      return {
        id, number: index + 1, typeNumber: number,
        name: item.name || `확인학습 ${number}번`, label: item.name || `확인학습 ${number}번`,
        difficultyBand: 0, sourceTier: "advanced",
        sourceItemId: id, sourceItemLabel: `확인학습 ${number}번`, sourceSection: "practice",
        sourcePdfPage: page, sourcePrintedPage: page + 8,
        sourceVerified: !held, publisherAnswerVerified: false, independentAnswerVerified: !held,
        reviewLocked: held, reviewReason: item.hold || "",
        fixedOriginalOnly: true,
        generationMode: held ? "review-locked" : "fixed-textbook-original",
        verifiedVariantCount: 0, verifiedVariantTarget: 0,
        answerVisualRequired: Boolean(item.answerVisual), answerVisualStatus: held ? "locked" : item.answerVisual ? "verified" : "not-required",
        problemVisualRequired: false
      };
    });
    const legacyIndex = unit.subunits.findIndex(group => group.id === `${unit.id}-legacy-generated`);
    const group = { id: `${unit.id}-practice`, number: 0, name: "확인학습 원문", types };
    if (legacyIndex >= 0) unit.subunits.splice(legacyIndex, 0, group); else unit.subunits.push(group);
    unit.subunits.forEach((subunit, index) => { subunit.number = index + 1; });
  }

  const previousKey = generators.generatorKey.bind(generators);
  const previousGenerate = generators.generate.bind(generators);
  const previousOriginal = generators.textbookOriginal;
  const previousSimilars = generators.textbookSimilars;
  generators.generatorKey = typeOrName => isPracticeType(typeOrName) ? "fixed-textbook-original" : previousKey(typeOrName);
  generators.generate = (type, ...rest) => isPracticeType(type) ? null : previousGenerate(type, ...rest);
  generators.textbookOriginal = type => {
    if (!isPracticeType(type)) return previousOriginal ? previousOriginal(type) : null;
    const item = entryFor(type);
    if (!item) return null;
    const id = type.sourceItemId || type.id;
    const wrap = body => `<div class="source6-original" data-source-item-id="${id}" data-pool-index="0">${body}</div>`;
    return {
      prompt: wrap(item.prompt), answer: item.answer, solution: wrap(item.solution),
      ...(item.answerVisual ? { answerVisual: item.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      generator: "textbookOriginal", generationMode: "textbook-original", verifiedPoolIndex: 0,
      sourceStructurePreserved: true, sourceExact: true, publisherAnswerVerified: false, officialAnswerVerified: false
    };
  };
  generators.textbookSimilars = type => isPracticeType(type) ? [] : previousSimilars ? previousSimilars(type) : [];
  Object.defineProperty(generators, "__simhwa61Practice", { value: true });
})(typeof window !== "undefined" ? window : globalThis);
