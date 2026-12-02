// 2026-12-02 5-2 심화 3단원(합동과 대칭) 앞쪽 유형: 원문 한 문제만 나오던 유형에 같은 구조의 고정 문항 pool 1·2를 더한다(6학년 변형과 같은 방식).
// - pool 0(원문)은 원래 생성기가 내는 문항을 그대로 쓰고 verifiedVariantCount만 1→3으로 알린다.
// - pool 1·2는 source-5-2-u3a-variants-*.js 가 HSE_U3A_VARIANTS.add(유형 id, [pool1, pool2])로 등록한다.
//   문항: { prompt, answer, solution, answerVisual? } — prompt·solution은 원문 문항 바깥 <div>(클래스·data 속성) 안쪽 HTML.
// - source-figure-variety.js 가 pool 1·2 그림을 돌리고 뒤집으므로 글자는 그림 안 <text>로 쓰고 SVG는 viewBox가 있는 평범한 구조로 둔다.
// 이 파일은 원문 생성기 파일들 뒤, 실력 복사(source-4-1-silryeok.js)·난이도 묶음·그림 변형보다 앞에 불러온다.
(function (root) {
  "use strict";
  const registry = root.HSE_U3A_VARIANTS = root.HSE_U3A_VARIANTS || { items: Object.create(null), installed: false };

  registry.add = function add(ids, pools) {
    if (!Array.isArray(pools) || pools.length !== 2) throw new Error("pool 1·2 두 문항이 필요합니다");
    for (const id of [].concat(ids)) registry.items[id] = pools;
  };

  function rewrap(baseHtml, inner, index) {
    const match = /^(\s*<div\b[^>]*>)([\s\S]*)(<\/div>\s*)$/.exec(String(baseHtml || ""));
    if (!match) return inner;
    const open = match[1].replace(/data-pool-index="\d+"/, `data-pool-index="${index}"`);
    return open + inner + match[3];
  }

  function install(target) {
    const generators = target && target.HSE_GENERATORS;
    if (!generators || typeof generators.generate !== "function") return false;
    if (registry.installed) return true;
    const previous = generators.generate.bind(generators);
    generators.generate = function (type, rank, difficulty, seed, variant) {
      const entry = type && registry.items[type.id];
      if (!entry) return previous(type, rank, difficulty, seed, variant);
      const raw = Number(variant);
      if (!Number.isSafeInteger(raw) || raw < 0) return previous(type, rank, difficulty, seed, variant);
      const index = raw % 3;
      const base = previous(type, rank, difficulty, seed, 0);
      if (!base || typeof base !== "object") return base;
      if (index === 0) return { ...base, verifiedVariantCount: 3, verifiedVariantTarget: 3 };
      const item = entry[index - 1];
      const next = {
        ...base,
        prompt: rewrap(base.prompt, item.prompt, index),
        solution: rewrap(base.solution, item.solution, index),
        answer: String(item.answer),
        verifiedPoolIndex: index,
        verifiedVariantCount: 3,
        verifiedVariantTarget: 3,
        sourceExact: false,
        variantProvenance: "source-structure-similar"
      };
      for (const key of ["variant", "variantIndex", "poolIndex"]) if (key in base) next[key] = index;
      if (base.verifiedVariantId) next.verifiedVariantId = `${base.sourceItemId}:v${index}`;
      if ("answerVisual" in base || item.answerVisual) next.answerVisual = item.answerVisual || "";
      if ("answerKeyVisual" in base) next.answerKeyVisual = item.answerKeyVisual || next.answerVisual || "";
      if (item.extra) Object.assign(next, item.extra);
      return next;
    };
    registry.installed = true;
    return true;
  }
  registry.install = install;
  install(root);
})(typeof window !== "undefined" ? window : globalThis);
