(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e1-mission-5";
  const key = "source52ClosedTapeRingLengthPage43Mission5";
  const pools = Object.freeze([
    { pieceCount: 12, pieceLengthTenths: 53, overlapTenths: 7 },
    { pieceCount: 14, pieceLengthTenths: 48, overlapTenths: 5 },
    { pieceCount: 18, pieceLengthTenths: 37, overlapTenths: 4 }
  ].map(Object.freeze));
  const fmtTenths = value => {
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError("0 이상의 정확한 소수 첫째 자리까지만 사용할 수 있습니다.");
    return value % 10 === 0 ? String(value / 10) : `${Math.floor(value / 10)}.${value % 10}`;
  };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!pool || !Number.isSafeInteger(pool.pieceCount) || pool.pieceCount < 3
      || !Number.isSafeInteger(pool.pieceLengthTenths) || pool.pieceLengthTenths <= 0
      || !Number.isSafeInteger(pool.overlapTenths) || pool.overlapTenths <= 0
      || pool.overlapTenths >= pool.pieceLengthTenths) {
      throw new TypeError("테이프 수·길이·겹친 길이를 확인해 주세요.");
    }
    const joinedCount = pool.pieceCount;
    const separateLengthTenths = joinedCount * pool.pieceLengthTenths;
    const overlapTotalTenths = joinedCount * pool.overlapTenths;
    const answerTenths = separateLengthTenths - overlapTotalTenths;
    if (![separateLengthTenths, overlapTotalTenths, answerTenths].every(Number.isSafeInteger) || answerTenths <= 0) {
      throw new RangeError("정확히 계산할 수 있는 양수 길이만 사용할 수 있습니다.");
    }
    return Object.freeze({
      pieceCount: pool.pieceCount,
      pieceLength: fmtTenths(pool.pieceLengthTenths),
      overlap: fmtTenths(pool.overlapTenths),
      joinedCount,
      separateLength: fmtTenths(separateLengthTenths),
      overlapTotal: fmtTenths(overlapTotalTenths),
      answerTenths,
      answer: fmtTenths(answerTenths)
    });
  }

  // 원본 43쪽 Mission 5 그림: 가는 띠 세 장이 겹친 곳(색칠)과 길이 점선 호, ···, 화살표, 원통 모양 고리.
  function diagram(result, showJoinCount = false) {
    const arc = (x1, y1, x2, y2, bulge) => `<path class="dimension-arc" d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + bulge} ${x2} ${y2}" fill="none" stroke="#55524d" stroke-width="1" stroke-dasharray="4 3"/>`;
    const pieceW = 124, over = 18, y0 = 60, h = 13;
    const xs = [16, 16 + pieceW - over, 16 + 2 * (pieceW - over)];
    const pieces = xs.map((x, i) => `<path d="M${x} ${y0}H${x + pieceW}V${y0 + h}H${x}Z" class="source52-u4-p43-m5-piece" style="fill:#fff;stroke:#191511;stroke-width:1.2"/>`).join("");
    const blocks = xs.slice(1).map(x => `<path d="M${x} ${y0}H${x + over}V${y0 + h}H${x}Z" class="source52-u4-p43-m5-overlap-block" style="fill:#c8c8c8;stroke:#191511;stroke-width:1"/>`).join("");
    const overArcs = xs.slice(1).map(x => arc(x, y0 + h + 2, x + over, y0 + h + 2, 14)).join("");
    const overLabels = xs.slice(1).map(x => `<text x="${x + over / 2}" y="${y0 + h + 30}" text-anchor="middle" class="source52-u4-p43-m5-overlap-label">${result.overlap}cm</text>`).join("");
    const cx = 455, cy = 58, rx = 52, ry = 19, bh = 22;
    const count = showJoinCount ? result.joinedCount : 3;
    const seams = Array.from({ length: count }, (_, index) => {
      const angle = showJoinCount ? (Math.PI * 2 * index) / count + 0.35 : [0.75, 1.75, 2.75][index];
      const x = cx + Math.cos(angle) * rx, y = cy + Math.sin(angle) * ry;
      const front = Math.sin(angle) > 0;
      const yb = front ? y + bh : y + 7;
      return `<line class="source52-u4-p43-m5-seam" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yb.toFixed(1)}" style="stroke:#191511;stroke-width:1"/><rect class="source52-u4-p43-m5-overlap" x="${(x - 3).toFixed(1)}" y="${y.toFixed(1)}" width="6" height="${(yb - y).toFixed(1)}" style="fill:#c8c8c8;stroke:#191511;stroke-width:.8"/>`;
    }).join("");
    return `<svg class="source52-u4-p43-m5-diagram" viewBox="0 0 520 ${showJoinCount ? 150 : 118}" role="img" aria-label="길이 ${result.pieceLength}센티미터인 종이테이프를 ${result.overlap}센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리${showJoinCount ? `, 겹친 곳 ${result.joinedCount}곳` : ", 이음 일부만 표시"}"><g class="source52-u4-p43-m5-strip">${pieces}${blocks}${arc(16, y0 - 2, 16 + pieceW, y0 - 2, -26)}<text x="${16 + pieceW / 2}" y="${y0 - 18}" text-anchor="middle" class="source52-u4-p43-m5-label">${result.pieceLength}cm</text>${overArcs}${overLabels}<text x="${xs[2] + pieceW + 16}" y="${y0 + h - 2}" text-anchor="middle" class="source52-u4-p43-m5-dots" style="fill:#191511">···</text><path d="M372 62H384V57L394 66.5L384 76V71H372Z" style="fill:#9a9a9a"/></g><g class="source52-u4-p43-m5-ring"><path d="M${cx - rx} ${cy + bh}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy + bh}" style="fill:none;stroke:#191511;stroke-width:1"/><path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy + bh}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy + bh}Z" style="fill:#fff;stroke:#191511;stroke-width:1.2"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none;stroke:#191511;stroke-width:1.2"/>${seams}${showJoinCount ? `<text x="${cx}" y="138" text-anchor="middle" class="source52-u4-p43-m5-label">겹친 곳 ${result.joinedCount}곳</text>` : ""}</g></svg>`;
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex], result = calculate(pool);
    const visual = diagram(result);
    const prompt = `<div class="source52-u4-p43-m5-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>길이가 ${result.pieceLength}cm인 종이테이프 ${result.pieceCount}장을 ${result.overlap}cm씩 겹치게 이어 고리 모양의 띠 하나를 만들었습니다. 띠의 길이는 얼마인가요?</p>${visual}</div>`;
    const solution = `<div class="source52-u4-p43-m5-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>고리에서는 마지막 테이프와 첫 번째 테이프도 이어지므로 겹치는 곳은 ${result.pieceCount}곳입니다.</li><li>테이프를 겹치지 않고 놓은 전체 길이는 ${result.pieceCount}×${result.pieceLength}=${result.separateLength}cm입니다.</li><li>겹친 부분의 길이는 ${result.pieceCount}×${result.overlap}=${result.overlapTotal}cm입니다.</li><li>띠의 길이는 ${result.separateLength}−${result.overlapTotal}=${result.answer}cm입니다.</li></ol><p class="source52-u4-p43-m5-answer"><strong>답: ${result.answer}cm</strong></p></div>`;
    return Object.freeze({
      prompt, answer: `${result.answer}cm`, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset, solutionPageWeight: 2,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { ...pool, answerModel: result }, answerModel: result,
      answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", answerVisual: diagram(result, true),
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-tenths-closed-loop-overlap-count"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission5Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission5Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, fmtTenths, calculate, diagram, build, generate, belongs, resolves, install });
});
