(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_E44 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-example-4";
  const generatorKey = "source52RoundedRangeExample44";
  const originalId = "5-2-u1-e4-example-4-original";
  const originalKey = "source52RoundedRangeExample44Original";
  const years = Object.freeze([2005, 2006, 2007, 2008, 2009, 2010]);
  // The chart form follows the printed source; the plotted values are new synthetic data.
  const pools = Object.freeze([
    Object.freeze({ female: Object.freeze([55, 59, 62, 60, 65, 69]), male: Object.freeze([52, 54, 61, 69, 61, 71]) }),
    Object.freeze({ female: Object.freeze([57, 60, 64, 62, 67, 70]), male: Object.freeze([53, 56, 63, 70, 64, 73]) }),
    Object.freeze({ female: Object.freeze([54, 58, 61, 59, 64, 68]), male: Object.freeze([51, 55, 60, 69, 60, 70]) })
  ]);
  const maleDifficultyDelta = Object.freeze([-1, 0, 1]);
  // 2026-12-02: 원문 유형도 pool 0(원문 그래프)에 같은 그래프 구조의 변형 pool 1·2를 더한다(가상 자료, 독립 Python 검산).
  // 변형은 그래프 차가 가장 큰 해(남자>여자)의 실제 차 범위가 다른 모든 해의 범위보다 위에 있도록 골랐다.
  const originalPools = Object.freeze([
    Object.freeze({ female: Object.freeze([56, 58, 63, 61, 66, 70]), male: Object.freeze([51, 55, 62, 68, 62, 72]) }),
    Object.freeze({ female: Object.freeze([55, 58, 62, 60, 66, 69]), male: Object.freeze([59, 56, 68, 57, 67, 72]) }),
    Object.freeze({ female: Object.freeze([52, 56, 59, 64, 63, 68]), male: Object.freeze([57, 55, 61, 72, 66, 70]) })
  ]);
  // 한 해의 실제 차(절댓값)가 될 수 있는 가장 큰 수: 남자는 반올림(-50~+49), 여자는 버림(0~+99)한 값입니다.
  const actualGapMax = (m, f) => Math.max(Math.abs(m * 100 - 50 - (f * 100 + 99)), Math.abs(m * 100 + 49 - f * 100));
  const fmt = value => Number(value).toLocaleString("en-US");
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // 2026-11-30 원본(p.10 예제 4-4)처럼 표 틀 안의 그래프: 왼쪽 눈금 칸, 물결선, 0 줄, 아래 "인구수/연도" 대각선 칸과 두 줄 연도(화살표).
  const svgY = value => 300 - (value - 50) * 10;
  const svgX = index => 70 + 56 * (index + 1);

  function graphSvg(female, male, highlightYear = null, sourceBased = false) {
    const T = (size, anchor = "start") => `style="font-size:${size}px;font-weight:400;text-anchor:${anchor};fill:#222;stroke:none"`;
    const horizontalGrid = Array.from({ length: 26 }, (_, i) => {
      const value = 50 + i;
      const y = svgY(value);
      const major = value % 5 === 0;
      return `<line x1="70" y1="${y}" x2="440" y2="${y}" style="stroke:#444;stroke-width:${major ? 0.9 : 0.45}"/>${major && value <= 70 ? `<text x="64" y="${y + 5}" class="tick" ${T(15, "end")}>${value}</text>` : ""}`;
    }).join("");
    const verticalGrid = years.map((_, index) => `<line x1="${svgX(index)}" y1="42" x2="${svgX(index)}" y2="350" style="stroke:#444;stroke-width:0.6"/>`).join("");
    const line = values => values.map((value, index) => `${index ? "L" : "M"}${svgX(index)},${svgY(value)}`).join(" ");
    const points = (values, cls) => values.map((value, index) => `<circle class="${cls}-point" cx="${svgX(index)}" cy="${svgY(value)}" r="4.5"/>`).join("");
    const yearLabels = years.map((year, index) => index % 2
      ? `<text x="${svgX(index)}" y="394" class="year" ${T(15, "middle")}>${year}</text><path d="M${svgX(index)} 378V354M${svgX(index) - 3} 360L${svgX(index)} 353L${svgX(index) + 3} 360" style="fill:none;stroke:#222;stroke-width:1"/>`
      : `<text x="${svgX(index)}" y="371" class="year" ${T(15, "middle")}>${year}</text>`).join("");
    const highlightIndex = years.indexOf(highlightYear);
    const highlight = highlightIndex < 0 ? "" : `<rect x="${svgX(highlightIndex) - 14}" y="44" width="28" height="262" class="highlight-band"/><circle cx="${svgX(highlightIndex)}" cy="${svgY(female[highlightIndex])}" r="8" class="highlight-point"/><circle cx="${svgX(highlightIndex)}" cy="${svgY(male[highlightIndex])}" r="8" class="highlight-point"/>`;
    const wave = y => `M10 ${y}q15 -6 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`;
    return `<svg class="source52-e44-graph" viewBox="0 0 450 404" style="width:min(100%,400px)" role="img" aria-label="${esc(`${sourceBased ? "교재 속" : "가상"} 마을의 남녀 인구 그래프. 백 명 단위, 여자는 실선, 남자는 점선. ${years.map((year, index) => `${year}년 여자 ${female[index]}, 남자 ${male[index]}`).join("; ")}.${highlightYear ? ` 풀이에서는 ${highlightYear}년을 강조합니다.` : ""}`)}"><title>${sourceBased ? "어느" : "가상"} 마을의 남녀 인구수</title><desc>세로축은 백 명 단위이며 50부터 75까지 한 칸에 백 명입니다. 여자 인구는 실선, 남자 인구는 점선입니다. 가로축은 2005년부터 2010년까지입니다.${highlightYear ? ` 정답 풀이에서 ${highlightYear}년을 강조했습니다.` : ""}</desc><text x="225" y="26" class="chart-title" ${T(16, "middle")}>${sourceBased ? "어느" : "가상"} 마을의 남녀 인구수</text>${horizontalGrid}${verticalGrid}${highlight}<rect x="10" y="309" width="430" height="14" style="fill:#fff;stroke:none"/><path d="${wave(310)} ${wave(321)}" style="fill:none;stroke:#222;stroke-width:1"/><line x1="70" y1="338" x2="440" y2="338" style="stroke:#444;stroke-width:0.9"/><text x="64" y="343" class="tick" ${T(15, "end")}>0</text><path d="M10 42H440V400H10Z M70 42V400 M10 350H440 M70 350L10 400" style="fill:none;stroke:#222;stroke-width:1.2"/><text x="14" y="60" class="axis-unit" ${T(12)}>(백 명)</text><text x="13" y="367" class="axis-unit" ${T(12)}>인구수</text><text x="67" y="395" class="axis-unit" ${T(12, "end")}>연도</text><path d="${line(female)}" class="female-line"/>${points(female, "female")}<path d="${line(male)}" class="male-line"/>${points(male, "male")}<text x="${svgX(0) - 30}" y="${svgY(female[0]) - 8}" class="series-label" ${T(14)}>여자</text><text x="${svgX(0) - 28}" y="${svgY(male[0]) + 15}" class="series-label" ${T(14)}>남자</text>${yearLabels}<text x="437" y="371" class="axis-unit" ${T(13, "end")}>(년)</text></svg>`;
  }

  function getQuestion(variant = 0, difficultyOffset = 0, original = false) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= (original ? originalPools.length : pools.length) || ![-1, 0, 1].includes(difficultyOffset)) return null;
    if (original) difficultyOffset = 0;
    const itemId = original ? originalId : sourceItemId;
    const female = original ? [...originalPools[variant].female] : [...pools[variant].female];
    const male = original ? [...originalPools[variant].male] : pools[variant].male.map(value => value + maleDifficultyDelta[difficultyOffset + 1]);
    const gaps = male.map((value, index) => Math.abs(value - female[index]));
    const maxGap = Math.max(...gaps);
    const maxYears = years.filter((_, index) => gaps[index] === maxGap);
    if (maxYears.length !== 1) return null;
    const yearIndex = years.indexOf(maxYears[0]);
    const maleShown = male[yearIndex] * 100;
    const femaleShown = female[yearIndex] * 100;
    const minimum = maleShown - 50 - (femaleShown + 99);
    const maximum = maleShown + 49 - femaleShown;
    const lowerExclusive = Math.floor((minimum - 1) / 50) * 50;
    const upperExclusive = Math.ceil((maximum + 1) / 50) * 50;
    const answer = `${fmt(lowerExclusive)}명 초과 ${fmt(upperExclusive)}명 미만`;
    const variantPrompt = `가상 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것입니다. 남녀 인구수의 차가 가장 큰 때의 실제 남녀 인구수의 차는 몇 명 초과 몇 명 미만인가요?`;
    const variantSolution = `<ol><li>${maxYears[0]}년 남자는 ${fmt(maleShown)}명으로 반올림되므로 실제 인구는 ${fmt(maleShown - 50)}~${fmt(maleShown + 49)}명이고, 여자는 ${fmt(femaleShown)}명으로 버림되므로 ${fmt(femaleShown)}~${fmt(femaleShown + 99)}명입니다. 그해 실제 차이는 ${fmt(minimum)}~${fmt(maximum)}명입니다.</li><li>다른 해의 가능한 실제 차이의 최댓값은 ${years.map((year, i) => i === yearIndex ? "" : `${year}년 ${fmt(actualGapMax(male[i], female[i]))}명`).filter(Boolean).join(", ")}입니다. 모두 ${fmt(minimum)}명보다 작으므로 모든 해 중 가장 큰 실제 차이는 ${maxYears[0]}년의 차이이고, ${fmt(minimum)}명 이상 ${fmt(maximum)}명 이하입니다.</li><li>따라서 가장 큰 실제 차이의 범위는 <b>${answer}</b>입니다.</li></ol>`;
    const prompt = original && variant ? variantPrompt : original ? `어느 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것이다. 남녀 인구수의 차가 가장 큰 때의 실제 남녀 인구수의 차는 몇 명 초과 몇 명 미만인가?` : `가상 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것입니다. 그래프에 표시된 남녀 인구수의 차가 가장 큰 해의 실제 남녀 인구수 차는 몇 명 초과 몇 명 미만인가요?`;
    const solution = original && variant ? variantSolution : original ? `<ol><li>2008년 남자는 6,800명으로 반올림되므로 실제 인구는 6,750~6,849명이고, 여자는 6,100명으로 버림되므로 6,100~6,199명입니다. 그해 실제 차이는 551~749명입니다.</li><li>다른 해의 가능한 실제 차이의 최댓값은 2005년부터 차례로 649명, 449명, 249명, 2009년 549명, 2010년 249명입니다. 따라서 모든 해 중 가장 큰 실제 차이는 적어도 551명이고 749명을 넘지 않습니다.</li><li>다른 해의 차이를 각 범위의 작은 쪽으로 정하면, 2008년의 차이를 551명부터 749명까지 하나씩 바꿀 수 있습니다. 그때 전체에서 가장 큰 차이도 각각 가능합니다.</li><li>따라서 가장 큰 실제 차이의 범위는 <b>550명 초과 750명 미만</b>입니다. 2005년의 실제 차이가 2008년보다 커질 수도 있으므로 표시값만 보고 실제 인구 차이가 가장 큰 해를 단정하지 않습니다.</li></ol>` : `<ol><li>세로 눈금은 백 명 단위이므로 각 작은 칸은 100명입니다. 실선은 여자, 점선은 남자 인구를 나타냅니다.</li><li>연도별 그래프 값의 차는 ${gaps.map((gap, i) => `${years[i]}년 ${gap}백 명`).join(", ")}입니다. 가장 큰 차는 ${maxYears[0]}년에 나타납니다.</li><li>${maxYears[0]}년 남자 인구는 그래프에서 ${fmt(maleShown)}명으로 반올림한 값이므로 실제 인구는 ${fmt(maleShown - 50)}명 이상 ${fmt(maleShown + 50)}명 미만입니다. 여자 인구는 ${fmt(femaleShown)}명으로 버림한 값이므로 ${fmt(femaleShown)}명 이상 ${fmt(femaleShown + 100)}명 미만입니다.</li><li>실제 남녀 인구 차의 가장 작은 정수는 ${fmt(maleShown - 50)}-${fmt(femaleShown + 99)}=${fmt(minimum)}명이고, 가장 큰 정수는 ${fmt(maleShown + 49)}-${fmt(femaleShown)}=${fmt(maximum)}명입니다. 따라서 ${fmt(lowerExclusive)}명 초과 ${fmt(upperExclusive)}명 미만입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p>${graphSvg(female, male, null, original && !variant)}</div>`,
      answer, solution: `<div data-source-answer="${itemId}">${solution}</div>`, answerVisual: graphSvg(female, male, original && !variant ? null : maxYears[0], original && !variant), sourceItemId: itemId,
      generator: original ? originalKey : generatorKey, generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { years, female, male, gaps },
      answerModel: original
        ? { displayedMaxYear: maxYears[0], actualMaxYearUndetermined: true, minimum, maximum, lowerExclusive, upperExclusive }
        : { year: maxYears[0], maleShown, femaleShown, minimum, maximum, lowerExclusive, upperExclusive }
    });
  }
  function getOriginal(variant = 0, difficultyOffset = 0) { return getQuestion(variant, difficultyOffset, true); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeE44Installed) return true;
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey);
    const resolves = type => type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey)) && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? type.generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? (type.id === originalId ? getOriginal(variant, difficulty ?? 0) : getQuestion(variant, difficulty ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52RoundedRangeE44Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, years, pools, maleDifficultyDelta, getQuestion, getOriginal, graphSvg, install, publisherKeyVerified: false });
});
