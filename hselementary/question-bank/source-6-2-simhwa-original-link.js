// 2026-12-16: 6-2 심화 원문 유형(개념탐구·예제·Mission)의 「원본 문제」를 학습지에 연결한다.
// 고정 검증 풀의 0번 문항이 교재 원문 수이므로, 난이도 「그대로」에서 0번이 나오는 seed를 결정적으로 찾아 원본으로 돌려준다.
// 유사문제(textbookSimilars)는 건드리지 않는다. 6-2 심화 원문 유형이 아니면 이전 함수에 그대로 넘긴다.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || generators.__simhwa62OriginalLink) return;
  const previousOriginal = generators.textbookOriginal;
  const isSimhwa62Source = type => Boolean(type) && type.book !== "silryeok" && type.book !== "ilpum"
    && typeof type.id === "string" && /^6-2-u\d-e\d-/.test(type.id) && !type.creativePractice
    && type.sourceSection !== "practice" && type.sourceSection !== "creative-practice";
  const cache = new Map();
  const complete = question => question && typeof question.prompt === "string" && question.prompt.trim()
    && question.answer !== undefined && question.answer !== null && String(question.answer).trim()
    && typeof question.solution === "string" && question.solution.trim();
  const SEED_LIMIT = 400;
  const findOriginal = type => {
    for (let seed = 1; seed <= SEED_LIMIT; seed += 1) {
      let question;
      try { question = generators.generate(type, 0, 0, seed, 0); } catch (error) { return null; }
      if (question && question.verifiedPoolIndex === 0) return complete(question) ? question : null;
    }
    return null;
  };
  generators.textbookOriginal = type => {
    if (!isSimhwa62Source(type) || type.reviewLocked || !type.generatorKey && !generators.generatorKey?.(type)) {
      return previousOriginal ? previousOriginal(type) : null;
    }
    const sid = type.sourceItemId || type.id;
    if (!cache.has(type.id)) cache.set(type.id, findOriginal(type));
    const base = cache.get(type.id);
    if (!base) return previousOriginal ? previousOriginal(type) : null;
    return {
      ...base, generationMode: "textbook-original", generator: "textbookOriginal", verifiedPoolIndex: 0,
      sourceExact: true, sourceItemId: sid, typeId: type.id
    };
  };
  Object.defineProperty(generators, "__simhwa62OriginalLink", { value: true });
})(typeof window !== "undefined" ? window : globalThis);
