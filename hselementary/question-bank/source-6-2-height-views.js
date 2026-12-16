(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("높이표 생성기에는 HSE_GENERATORS가 필요합니다.");
  const check = (value, message) => { if (!value) throw new Error(message); };
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const expression = value => `<span class="math-inline-expression">${value}</span>`;
  const areaText = value => expression(`${value}cm²`);
  function validate(h) {
    check(Array.isArray(h) && h.length >= 2 && h.length <= 6, "높이표의 행 수가 올바르지 않습니다.");
    check(h.every(row => Array.isArray(row) && row.length === h[0].length && row.length >= 2 && row.length <= 6 && row.every(n => Number.isSafeInteger(n) && n >= 0 && n <= 6)), "높이표의 칸과 높이가 올바르지 않습니다.");
    check(h.flat().some(Boolean), "쌓기나무가 필요합니다.");
  }
  const total = h => h.flat().reduce((s, n) => s + n, 0);
  function views(h) {
    validate(h);
    // Row indices increase toward the front, opposite the world y axis.
    const front = h[0].map((_, x) => Math.max(...h.map(row => row[x])));
    const left = h.map(row => Math.max(...row));
    return { front, back: [...front].reverse(), left, right: [...left].reverse() };
  }
  function exposed(h, bottom = false) {
    validate(h);
    const at = (y, x) => h[y]?.[x] || 0;
    const front = h[0].map(() => 0), back = [...front];
    const left = h.map(() => 0), right = [...left];
    let top = 0;
    h.forEach((row, y) => row.forEach((v, x) => {
      if (v) top++;
      front[x] += Math.max(v - at(y + 1, x), 0);
      back[x] += Math.max(v - at(y - 1, x), 0);
      left[y] += Math.max(v - at(y, x - 1), 0);
      right[y] += Math.max(v - at(y, x + 1), 0);
    }));
    return { top, bottom: bottom ? top : 0, front, back, left, right,
      area: top * (bottom ? 2 : 1) + [...front, ...back, ...left, ...right].reduce((s, n) => s + n, 0) };
  }
  const svg = (id, phase, body, w, height, label) => `<svg class="geometry-diagram source62-height" data-renderer="source62-height-views" data-source-item="${id}" data-phase="${phase}" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const text = (x, y, value, owner, extra = "") => `<text x="${x}" y="${y}" dominant-baseline="middle" data-owner-id="${owner}" ${extra}>${esc(value)}</text>`;
  const badgeSvg = (cx, cy, t) => { const w = Math.max(26, t.length * 15 + 14); return `<rect class="height-badge" x="${cx - w / 2}" y="${cy - 11}" width="${w}" height="22" rx="11"/><text class="height-badge-text" x="${cx}" y="${cy + 1}" dominant-baseline="middle">${esc(t)}</text>`; };
  function heightChart(h, id, phase, hidden = null, directions = false, sourceStyle = false) {
    const c = 32, cols = h[0].length, rows = h.length, left = directions ? 68 : 20, top = directions ? 40 : 20;
    const width = left * 2 + cols * c, height = top * 2 + rows * c;
    const isHidden = (y, x) => hidden && (Array.isArray(hidden[0]) ? hidden : [hidden]).some(([hy,hx]) => hy === y && hx === x);
    const cells = h.map((row, y) => row.map((v, x) => v ? `<rect data-owner-id="cell-${y}-${x}" x="${left + x * c}" y="${top + y * c}" width="${c}" height="${c}" class="height-cell${sourceStyle && isHidden(y,x) ? " height-blank" : ""}"/>${sourceStyle && isHidden(y,x) ? "" : text(left + (x + .5) * c, top + (y + .5) * c, isHidden(y,x) ? "□" : v, `cell-${y}-${x}`)}` : "").join("")).join("");
    const lines = Array.from({ length: cols + 1 }, (_, x) => `<line class="height-grid" x1="${left + x * c}" y1="${top}" x2="${left + x * c}" y2="${top + rows * c}"/>`).join("") + Array.from({ length: rows + 1 }, (_, y) => `<line class="height-grid" x1="${left}" y1="${top + y * c}" x2="${left + cols * c}" y2="${top + y * c}"/>`).join("");
    const labels = directions ? `${text(width / 2, 18, "뒤쪽", "back")}${text(width / 2, height - 18, "앞쪽", "front")}${text(31, height / 2, "왼쪽", "left")}${text(width - 31, height / 2, "오른쪽", "right")}` : "";
    const frame = sourceStyle ? `<rect class="height-frame" x="1" y="1" width="${width - 2}" height="${height - 2}" rx="8"/>` : "";
    return svg(id, phase, frame + cells + lines + labels, width, height, directions ? "앞쪽이 아래에 표시된 바닥 칸별 높이표" : "칸마다 쌓인 쌓기나무 수를 적은 위에서 본 그림");
  }
  function profile(values, label, id, phase, empty = false, rows = null, columns = values.length, badgeLabel = null) {
    const c = 27, n = rows || Math.max(...values), left = 18 + (columns - values.length) * c / 2, top = 14, width = columns * c + 36, height = n * c + 54;
    const cells = empty ? "" : values.map((v, x) => Array.from({ length: v }, (_, z) => `<rect class="height-answer-cell" data-owner-id="${label}-${x}-${z}" x="${left + x * c}" y="${top + (n - z - 1) * c}" width="${c}" height="${c}"/>`).join("")).join("");
    const lines = Array.from({ length: values.length + 1 }, (_, x) => `<line class="height-grid" x1="${left + x * c}" y1="${top}" x2="${left + x * c}" y2="${top + n * c}"/>`).join("") + Array.from({ length: n + 1 }, (_, y) => `<line class="height-grid" x1="${left}" y1="${top + y * c}" x2="${left + values.length * c}" y2="${top + y * c}"/>`).join("");
    return svg(id, phase, cells + lines + (badgeLabel ? badgeSvg(width / 2, height - 16, badgeLabel) : text(width / 2, height - 18, label, label)), width, height, `${label} 모양을 그리는 격자`);
  }
  function rightShape(values, id) {
    const c = 27, n = Math.max(...values), left = 12, top = 8, width = values.length * c + 24, height = n * c + 46;
    const cells = values.map((v, x) => Array.from({ length: v }, (_, z) => `<rect class="height-answer-cell height-footprint-cell" data-owner-id="오른쪽-${x}-${z}" x="${left + x * c}" y="${top + (n - z - 1) * c}" width="${c}" height="${c}"/>`).join("")).join("");
    const cx = width / 2;
    return svg(id, "problem", cells + text(cx - 26, height - 16, "오른쪽", "오른쪽") + badgeSvg(cx + 30, height - 16, "옆"), width, height, "오른쪽 옆에서 본 모양");
  }
  const group = body => `<div class="source62-height-panels">${body}</div>`;
  function footprint(h, id, givenRow = null) {
    const c = 27, left = 12, top = 8, width = h[0].length * c + 24, height = h.length * c + 46;
    const cells = h.map((row,y) => row.map((v,x) => v ? `<rect class="height-answer-cell height-footprint-cell" data-owner-id="floor-${y}-${x}" x="${left+x*c}" y="${top+y*c}" width="${c}" height="${c}"/>${y === givenRow ? text(left+(x+.5)*c,top+(y+.5)*c,v,`given-${y}-${x}`) : ""}` : "").join("")).join("");
    return svg(id,"problem",cells+badgeSvg(left+h[0].length*c/2,height-16,"위"),width,height,"위에서 본 쌓기나무의 바닥 모양");
  }
  const sum = values => values.reduce((s, n) => s + n, 0);
  // Book p.32 예제 1-3 answer is the number only; no added face drawings, just the direction-by-direction sum as text.
  function areaAnswer(f, id) {
    const parts = [f.top, ...[f.front, f.back, f.left, f.right].map(sum)];
    return `<p class="source62-height source62-face-sum" data-source-item="${id}" data-phase="answer">윗면, 앞쪽, 뒤쪽, 왼쪽, 오른쪽을 향한 면의 넓이를 더하면 ${expression(`${parts.join("+")}=${f.area}cm²`)}입니다.</p>`;
  }
  const id1 = "6-2-u3-e1-exploration", id2 = "6-2-u3-e1-example-3", id3 = "6-2-u3-e1-mission-2", id4 = "6-2-u3-e1-mission-4";
  const definitions = freeze([
    { sourceItemId: id1, key: "sourceGrade6SecondSpaceE1HeightViews", kind: "four-views", steps: [2, 4, 5],
      pools: [
        [[0,0,0,0,0,0],[0,0,1,0,0,0],[0,2,3,4,1,0],[1,1,2,2,0,0],[0,0,0,1,0,0],[0,0,0,0,0,0]],
        [[0,1,0,0],[2,3,4,0],[1,2,1,2],[0,0,1,0]],
        [[0,0,1,0],[1,4,3,2],[0,2,2,1],[0,0,1,0]]
      ] },
    { sourceItemId: id2, key: "sourceGrade6SecondSpaceE1ExposedArea", kind: "surface-without-bottom", steps: [1, 3, 4],
      pools: [[[1,3,3],[2,1,2]], [[2,4,2],[1,2,3]], [[3,2,4],[1,3,2]]] },
    { sourceItemId: id3, key: "sourceGrade6SecondSpaceE1Mission2", kind: "front-from-top-right-total", steps: [2,4,5],
      pools: [
        [[1,1,0,0],[3,3,3,0],[0,2,0,0],[0,1,1,1]],
        [[2,2,0,0],[1,1,1,0],[0,3,3,0],[0,0,1,1]],
        [[0,1,1,0],[2,2,2,0],[0,0,3,0],[0,1,1,1]]
      ] },
    { sourceItemId: id4, key: "sourceGrade6SecondSpaceE1Mission4", kind: "two-heights-from-surface", steps: [2,4,5],
      pools: [[[1,3,2],[1,2,2]], [[1,4,2],[1,2,2]], [[1,5,2],[1,2,2]]] }
  ]);
  function build(definition, pool, level) {
    const h = definition.pools[pool].map(row => [...row]);
    validate(h);
    const id = definition.sourceItemId;
    if (definition.kind === "front-from-top-right-total") {
      const v = views(h), count = total(h), floorCount = h.flat().filter(Boolean).length;
      const rowMaxima = h.map(row=>row.filter(Boolean).length > 1 ? Math.max(...row) : 0);
      const givenRow = level === 0 ? rowMaxima.indexOf(Math.max(...rowMaxima)) : null;
      const countCondition = level === 2 ? `위 그림처럼 바닥에 한 층을 놓은 다음 그 위에 ${count-floorCount}개를 더 쌓았습니다.` : `사용한 쌓기나무는 모두 ${count}개입니다.`;
      const scaffold = givenRow === null ? "" : " 위 그림에 적힌 수는 그 칸에 쌓은 쌓기나무의 개수입니다.";
      const heights = h.map(row=>Math.max(...row));
      const terms = h.map((row,y)=>`${row.filter(Boolean).length}×${heights[y]}`).join("+");
      const lead = level === 1 ? `위와 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓았습니다. 사용한 쌓기나무가 ${count}개일 때, 쌓은 모양의 앞에서 본 모양을 그리세요.` : `위와 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓았습니다. ${countCondition}${scaffold} 쌓은 모양의 앞에서 본 모양을 그리세요.`;
      const pad = a => [...a, ...Array(Math.max(0, 5 - a.length)).fill(0)];
      return { prompt: `${lead}${group(footprint(h,id,givenRow)+rightShape(v.right,id))}${profile(pad(Array(v.front.length).fill(0)),"앞",id,"problem",true,5,5,"앞")}`,
        answer: "그림 참조", answerVisual: profile(pad(v.front),"앞",id,"answer",false,5,5,"앞"),
        solution: `${level === 2 ? `바닥 한 층의 ${floorCount}개에 더 쌓은 ${count-floorCount}개를 더하면 모두 ${count}개입니다. ` : ""}위에서 본 각 줄의 칸을 오른쪽 모양의 높이까지 채우면 ${expression(`${terms}=${count}`)}개입니다. 실제 사용한 수와 같으므로 모든 칸이 그 높이까지 차 있습니다. 각 세로줄에서 가장 높은 칸을 앞모양에 나타냅니다.`,
        model: { heights:h, total:count, views:v, givenRow }, design: ["given-height-row", "source-top-right-total", "floor-count-and-added-cubes"][level] };
    }
    if (definition.kind === "two-heights-from-surface") {
      const f = exposed(h,true), unknowns = [[0,1],[1,0]], unitArea = level === 2 ? 4 : 1, target = f.area * unitArea;
      const scaffold = level === 0 ? ` 아래쪽 □에 들어갈 수는 ${h[1][0]}입니다.` : "";
      const baseCount = "위쪽 □가 1 또는 2이고 아래쪽 □가 1이면 윗면 6개, 밑면 6개, 옆면 18개로 모두 30개입니다. 아래쪽 □를 2로 바꾸면 옆면은 20개가 되어 모두 32개입니다. 두 □는 서로 이웃하지 않습니다. 높이가 2를 넘으면 윗면과 밑면의 개수는 같고, 한 층 높아질 때마다 옆면이 4개씩 늘어납니다. ";
      const lowerStep = level === 0 ? "아래쪽 □는 주어진 대로 1입니다. " : `아래쪽 □가 2 이상이면 면의 개수는 32에서 4씩 늘어난 값만 가능합니다. ${f.area}는 4로 나누면 2가 남으므로 아래쪽 □는 1입니다. `;
      return { prompt: `${level === 2 ? "쌓기나무의 한 모서리의 길이는 2cm입니다." : `쌓기나무의 한 면의 넓이는 ${areaText(1)}입니다.`} 그림은 완성된 모양을 위에서 본 그림이며, □ 안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수입니다. 완성된 모양에서 보이는 면의 넓이가 ${areaText(target)}가 되도록 □ 안에 알맞은 수의 합을 구하세요. 단, 바닥에 닿은 면도 보이는 면으로 생각합니다.${scaffold}${heightChart(h,id,"problem",unknowns,false,true)}`,
        answer: String(h[0][1]+h[1][0]), answerVisual: heightChart(h,id,"answer"),
        solution: `${level === 2 ? `한 면의 넓이는 ${expression("2×2=4cm²")}이므로 겉에 드러난 면은 ${expression(`${target}÷4=${f.area}`)}개입니다. ` : ""}${baseCount}${lowerStep}위쪽 □는 ${expression(`(${f.area}-30)÷4+2=${h[0][1]}`)}입니다. 두 수의 합은 ${expression(`${h[0][1]}+1=${h[0][1]+1}`)}입니다.`,
        model: {heights:h, target, unitArea, includeBottom:true, unknowns}, design: ["one-height-given", "source-bottom-included-surface", "edge-to-face-area-and-height"][level] };
    }
    let hidden = null;
    if (level === 2) {
      const maximum = Math.max(...h.flat());
      h.forEach((row, y) => row.forEach((v, x) => { if (!hidden && v === maximum) hidden = [y, x]; }));
    }
    const missingCondition = hidden ? ` 사용한 쌓기나무는 모두 ${total(h)}개입니다.` : "";
    const hiddenStep = hidden ? `□에 쌓인 수는 전체 ${total(h)}개에서 나머지 칸의 ${total(h) - h[hidden[0]][hidden[1]]}개를 빼면 ${h[hidden[0]][hidden[1]]}개입니다. ` : "";
    if (definition.kind === "four-views") {
      const v = views(h), names = { front: "앞쪽", back: "뒤쪽", left: "왼쪽", right: "오른쪽" };
      // 2026-11-25: 쉬움 난이도에서 앞쪽 모양을 미리 칠해 두던 것(원문에 없는 정답 일부)을 빼고, 네 칸 모두 빈칸으로 둔다.
      const known = null;
      const grids = Object.entries(v).map(([direction, values]) => profile(values, names[direction], id, "problem", direction !== known, Math.max(...h.flat()))).join("");
      const answer = "그림 참조";
      return { prompt: `그림의 수는 각 칸에 쌓은 쌓기나무의 개수입니다.${missingCondition} 앞쪽, 뒤쪽, 왼쪽, 오른쪽에서 본 모양을 각각 그리세요.${heightChart(h, id, "problem", hidden, true)}${group(grids)}`,
        answer, solution: `${hiddenStep}같은 방향으로 겹치는 칸 중 가장 높은 칸까지 보입니다. 뒤쪽은 앞쪽의 좌우가 바뀌고, 오른쪽은 왼쪽의 좌우가 바뀝니다.`,
        answerVisual: group(Object.entries(v).map(([direction, values]) => profile(values, names[direction], id, "answer")).join("")),
        model: { heights: h, hidden, total: total(h), views: v }, design: ["front-view-scaffold", "source-four-directions", "missing-height-and-four-directions"][level] };
    }
    const f = exposed(h), sides = f.area - f.top;
    const hint = level === 0 ? ` 보이는 옆면의 넓이의 합은 ${areaText(sides)}입니다.` : "";
    return { prompt: `한 모서리가 1cm인 쌓기나무를 그림과 같이 쌓았습니다. 수는 각 칸에 쌓은 쌓기나무의 개수입니다.${missingCondition}${hint} 밑면을 제외하고 겉에 드러난 면의 넓이를 구하세요.${heightChart(h, id, "problem", hidden)}`,
      answer: `${f.area}cm²`, solution: `${hiddenStep}윗면은 ${areaText(f.top)}입니다. 앞쪽, 뒤쪽, 왼쪽, 오른쪽을 향한 면은 각각 ${[f.front,f.back,f.left,f.right].map(v=>areaText(sum(v))).join(", ")}입니다. 모두 더하면 ${expression(`${[f.top,f.front,f.back,f.left,f.right].map(v=>Array.isArray(v)?sum(v):v).join("+")}=${f.area}cm²`)}입니다. 밑면은 더하지 않습니다.`,
      answerVisual: areaAnswer(f, id), model: { heights: h, hidden, total: total(h), faces: f }, design: ["side-area-given", "source-bottom-excluded", "missing-height-and-exposed-area"][level] };
  }
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const resolve = type => definitions.find(d => type?.sourceItemId === d.sourceItemId || type?.generatorKey === d.key);
  api.generatorKey = type => { const d = resolve(type); return d ? type.reviewLocked ? "" : d.key : previousKey(type); };
  api.generate = (type, rank, offset, seed, variant = 0) => {
    const d = resolve(type);
    if (!d) return previousGenerate(type, rank, offset, seed, variant);
    if (type.reviewLocked) return null;
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    offset ??= 0;
    check([-1,0,1].includes(offset), "난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, pool = variant % 3, item = build(d, pool, level);
    return { ...item, sourceItemId: d.sourceItemId, generator: d.key,
      answerVisual: `<div data-answer-source="${d.sourceItemId}" data-print-weight="compact">${item.answerVisual}</div>`,
      generationMode: "fixed-verified-pool", verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedPoolIndex: pool,
      verifiedVariantId: `${d.sourceItemId}:v${pool}`, variantProvenance: pool === 0 && level === 1 ? "source-values" : "source-structure-variant",
      difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, levelRank: rank, sourceDifficultyRank: 1,
      difficultyDesign: item.design, reasoningSteps: d.steps[level], sourceStepCount: d.steps[1], difficultyStepDelta: d.steps[level] - d.steps[1],
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, model: freeze(item.model) };
  };
  for (const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_HEIGHT_VIEWS = freeze({ definitions, views, exposed, registrationOnly: true });
  if (typeof module !== "undefined") module.exports = window.HSE_SOURCE_GRADE6_HEIGHT_VIEWS;
})();
