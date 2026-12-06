(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_PERIMETER_MISSION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-2-perimeter";
  const generatorKey = "source52ApplicationMissionTwoPerimeter";
  const originalId = "5-2-u1-e3-mission-2-perimeter-original";
  const originalKey = "source52ApplicationMissionTwoPerimeterOriginal";
  // Synthetic dimensions preserve the source's overall-height/overall-width perimeter structure.
  const pools = [{ height: 22, width: 40 }, { height: 26, width: 54 }, { height: 30, width: 60 }];
  const offsets = [-2, 0, 2];
  // 2026-12-02: 원문 유형도 pool 0(원문 24mm·48mm)에 같은 ㄱ자 구조의 변형 pool 1·2를 더한다(독립 Python 검산).
  const originalPools = [{ height: 24, width: 48 }, { height: 36, width: 57 }, { height: 27, width: 65 }];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const cmMm = mm => `${Math.floor(mm / 10)}cm${mm % 10 ? ` ${mm % 10}mm` : ""}`;

  function diagram(height, width) {
    return `<svg class="geometry-diagram source52-l-perimeter" data-source52-l-perimeter="true" data-total-height-mm="${height}" data-total-width-mm="${width}" role="img" aria-label="ㄱ자 모양 도형. 전체 세로 ${esc(cmMm(height))}, 전체 가로 ${width}밀리미터" viewBox="30 30 460 260" xmlns="http://www.w3.org/2000/svg"><path d="M170 60V230H460V140H250V60Z" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="miter"/><path class="svg-dimension-arc" d="M170 60Q118 145 170 230M170 230Q315 282 460 230" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="50" y="125" width="102" height="28" style="fill:#fff;stroke:none"/><text x="150" y="146" style="font-size:20px;font-weight:400;text-anchor:end;fill:#111;stroke:none">${esc(cmMm(height))}</text><rect x="272" y="243" width="86" height="28" style="fill:#fff;stroke:none"/><text x="315" y="264" style="font-size:20px;font-weight:400;text-anchor:middle;fill:#111;stroke:none">${width}mm</text></svg>`;
  }

  function build(variant, difficultyOffset, original = false) {
    const delta = offsets[difficultyOffset + 1];
    const height = original ? originalPools[variant].height : pools[variant].height + delta;
    const width = original ? originalPools[variant].width : pools[variant].width + 2 * delta;
    const itemId = original ? originalId : sourceItemId;
    const perimeterMm = 2 * (height + width);
    const answerCm = Math.round(perimeterMm / 10);
    const support = difficultyOffset === -1 ? `<p class="source52-perimeter-hint">도움말: 안쪽 선분과 바깥쪽 선분의 길이를 각각 더해 전체 가로·세로와 비교해 보세요.</p>` : "";
    const extra = difficultyOffset === 1 ? `<p>둘레를 mm로 먼저 구한 다음, 자연수 cm로 어림한 방법을 설명하세요.</p>` : "";
    const prompt = `<div class="source52-perimeter-question"><p>아래 그림과 같은 도형의 둘레는 약 몇 cm인지 자연수로 ${original && variant ? "나타내세요." : "나타내어라."}</p>${diagram(height, width)}${extra}${support}</div>`;
    const solution = `<div class="source52-perimeter-solution"><ol><li>ㄱ자 도형의 위쪽과 안쪽 가로 선분을 더하면 아래쪽의 전체 가로 ${width}mm와 같습니다. 오른쪽과 안쪽 세로 선분을 더하면 왼쪽의 전체 세로 ${height}mm와 같습니다.</li><li>둘레는 (${width}+${height})×2 = ${perimeterMm}mm입니다.</li><li>${perimeterMm}mm = ${perimeterMm / 10}cm이므로 가장 가까운 자연수 cm로 나타내면 ${answerCm}cm입니다.</li></ol></div>`;
    return {
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer: `${answerCm}cm`, solution, sourceItemId: itemId, generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["guided-perimeter", "source-perimeter", "explain-rounding"][difficultyOffset + 1],
      reasoningSteps: 2 + difficultyOffset + 1, sourceStructurePreserved: true,
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { totalHeightMm: height, totalWidthMm: width },
      answerModel: { perimeterMm, exactCm: perimeterMm / 10, roundedCm: answerCm }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }
  function getOriginal(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= originalPools.length || ![-1,0,1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant,0,true));
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey))); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionTwoInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, levelRank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? (type.id === originalId ? getOriginal(variant, difficultyOffset ?? 0) : getQuestion(variant, difficultyOffset ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52ApplicationMissionTwoInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, originalPools, offsets, getQuestion, getOriginal, resolves, install, publisherKeyVerified: false });
});
