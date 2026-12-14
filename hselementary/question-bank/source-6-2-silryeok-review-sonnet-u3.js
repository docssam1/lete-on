// 2026-12-14: 6-2 실력 3단원(공간과 입체) 본책 잠금 문항 재검수 (Sonnet).
// 원본 PDF를 확대해 다시 읽고, 쌓기나무 개수·앞/옆 모양·색칠된 면 수는 코드로 세어 원문 도식과 필기 답을 대조했다.
// 다시 읽어도 도식을 판독하지 못했거나 필기 답과 독립 계산이 다른 문항은 잠금을 유지한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U3 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  /* ---------- 쌓기나무 계산 도우미 (높이 배열: 행은 뒤쪽 → 앞쪽, 열은 왼쪽 → 오른쪽) ---------- */
  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  // 오른쪽 옆에서 보면 왼쪽이 앞쪽이다: 앞쪽 행부터 읽는다.
  const sideView = h => h.map(row => Math.max(...row)).reverse();
  const total = h => h.flat().reduce((a, b) => a + b, 0);
  const exposedFaces = h => {
    const R = h.length, C = h[0].length, freq = [0, 0, 0, 0, 0, 0, 0];
    let faces = 0;
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) {
      for (let level = 1; level <= h[r][c]; level += 1) {
        let n = Number(level === 1) + Number(level === h[r][c]);
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const rr = r + dr, cc = c + dc;
          const other = rr >= 0 && rr < R && cc >= 0 && cc < C ? h[rr][cc] : 0;
          if (other < level) n += 1;
        }
        freq[n] += 1; faces += n;
      }
    }
    return { freq: freq.slice(0, 6), faces };
  };
  const cube = (n, m = n) => Array.from({ length: m }, () => Array(n).fill(n));
  const product = (values, count) => count === 0 ? [[]] : product(values, count - 1).flatMap(rest => values.map(v => [...rest, v]));

  /* ---------- SVG 도우미 ---------- */
  const INK = "#111";
  const text = (x, y, s, size = 15, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${INK}" font-family="inherit">${s}</text>`;
  const svg = (viewBox, label, body, max = 640, id = "") => `<svg viewBox="${viewBox}" role="img" aria-label="${label}"${id ? ` data-sil62u3="${id}"` : ""} xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const P = body => `<p>${body}</p>`;
  const bottomFills = (heights, rows, colOffset = 0, rowOffsetBottom = 0) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - rowOffsetBottom - k, c + colOffset]));
  // 점선 모눈. fills 의 칸은 회색으로 채워 실선으로 두른다. 칸마다 보이지 않는 rect 를 두어 판서가 좌표를 찾게 한다.
  function grid(name, x, y, cols, rows, cell, fills = []) {
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
      s += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    }
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#d9d9d9" stroke="${INK}" stroke-width="1.6"/>`; });
    for (let c = 1; c < cols; c += 1) s += `<path d="M${x + c * cell} ${y}V${y + rows * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    for (let r = 1; r < rows; r += 1) s += `<path d="M${x} ${y + r * cell}H${x + cols * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; });
    s += `<rect x="${x}" y="${y}" width="${cols * cell}" height="${rows * cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    return s;
  }
  // 위에서 본 모양: 칸에 수가 적힌 것(수 있음) 또는 모양만 있는 것.
  function topShape(name, x, y, cells, cell, withNumbers = true) {
    return cells.map(([r, c, v]) => `<rect data-g="${name}" data-r="${r}" data-c="${c}"${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#ececec" stroke="${INK}" stroke-width="1.6"/>`
      + (withNumbers && v != null ? text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, 20) : "")).join("");
  }
  function table(name, x, y, cw, rh, values) {
    let s = "";
    for (let i = 0; i < 6; i += 1) {
      s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + `<rect data-g="${name}" data-c="${i}" x="${x + i * cw}" y="${y + rh}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + text(x + i * cw + cw / 2, y + rh / 2 + 6, i, 18)
        + (values ? text(x + i * cw + cw / 2, y + rh * 1.5 + 6, values[i], 18) : "");
    }
    return s;
  }
  // 등각 투영 쌓기나무(앞 오른쪽 위에서 본 그림). 높이 배열의 행은 뒤 → 앞.
  function isoStack(h, size, ox, oy, tag) {
    const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat());
    const baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="#fff"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="#d4d4d4"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="#ececec"/></g>`).join("");
    return { svg: `<g data-iso="${tag}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }

  /* ---------- 문항별 원문(지문·도식)과 독립 계산 ---------- */
  const entries = {};
  const ANS_FILL = true;

  // 예제 1-3: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 2, 1], [1, 3, 0]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,3,1" || side.join() !== "3,4") throw new Error("3단원 예제 1-3 계산 불일치");
    const body = answered => topShape("top", 30, 30, [[0, 0, 4], [0, 1, 2], [0, 2, 1], [1, 0, 1], [1, 1, 3]], 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 128V110M62 117L68 110L74 117" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 148, "앞", 15)
      + grid("front", 260, 30, 4, 4, 30, answered ? bottomFills(front, 4) : []) + text(320, 175, "앞", 15)
      + grid("side", 440, 30, 4, 4, 30, answered ? bottomFills(side, 4) : []) + text(500, 175, "옆", 15);
    entries["6-2s-u3-e1-example-3"] = {
      prompt: P("오른쪽 그림은 쌓기나무로 쌓은 모양을 위에서 본 모양이다. 각 칸에 쓰여진 수는 그 칸에 쌓아 놓은 쌓기나무의 개수이다. 쌓아 놓은 쌓기나무를 앞, 옆에서 본 모양을 각각 그려라.")
        + svg("0 0 640 195", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-example-3"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 195", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 보면 각 세로줄에서 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 4개(4, 1 중 큰 수), 3개(2, 3 중 큰 수), 1개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄은 1, 3 중 큰 수인 3개, 뒤쪽 줄은 4, 2, 1 중 큰 수인 4개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 3: 층별 모양에서 위·앞·오른쪽 옆에서 본 모양을 그린다.
  (function () {
    const L1 = [[1, 1, 1], [1, 1, 1], [1, 0, 0]], L2 = [[1, 1, 1], [1, 0, 0], [0, 0, 0]], L3 = [[1, 0, 1], [0, 0, 0], [0, 0, 0]];
    const h = L1.map((row, r) => row.map((_, c) => L1[r][c] + L2[r][c] + L3[r][c]));
    const topCells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c] : null).filter(Boolean));
    const front = frontView(h), side = sideView(h);
    if (total(h) !== 13 || front.join() !== "3,2,3" || side.join() !== "1,2,3" || topCells.length !== 7) throw new Error("3단원 Mission 1-3 계산 불일치");
    const cellsOf = layer => layer.flatMap((row, r) => row.map((v, c) => v ? [r, c] : null).filter(Boolean));
    const arrow = x => `<path d="M${x} 150V132M${x - 6} 139L${x} 132L${x + 6} 139" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(x, 170, "앞", 15);
    const body = answered => [["L1", 40, "1층", L1], ["L2", 230, "2층", L2], ["L3", 420, "3층", L3]].map(([name, x, label, layer]) => text(x + 45, 20, label, 15) + grid(name, x, 30, 3, 3, 30, cellsOf(layer)) + arrow(x + 45)).join("")
      + grid("top", 40, 210, 3, 3, 30, answered ? topCells : []) + text(85, 322, "위", 15)
      + grid("front", 230, 210, 3, 3, 30, answered ? bottomFills(front, 3) : []) + text(275, 322, "앞", 15)
      + grid("side", 420, 210, 3, 3, 30, answered ? bottomFills(side, 3) : []) + text(465, 322, "오른쪽 옆", 15);
    entries["6-2s-u3-e1-mission-3"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양을 층별로 나타낸 모양을 보고 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.")
        + svg("0 0 560 335", "층별로 나타낸 쌓기나무 모양과 위·앞·오른쪽 옆에서 본 모양을 그릴 빈 모눈", body(false), 560, "e1-mission-3"),
      answer: "위: 위 두 줄과 아래 줄의 왼쪽 칸, 앞: 왼쪽부터 3칸·2칸·3칸 높이, 오른쪽 옆: 왼쪽부터 1칸·2칸·3칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 560 335", "위, 앞, 오른쪽 옆에서 본 모양", body(true), 560),
      solution: P("1층·2층·3층의 칸을 겹쳐 각 자리의 쌓기나무 수를 구하면 뒤쪽 줄은 3, 2, 3개, 가운데 줄은 2, 1, 1개, 앞쪽 줄은 1개이다.")
        + P("위에서는 쌓기나무가 있는 7칸이 보인다. 앞에서는 줄마다 가장 높은 3, 2, 3개가 보인다. 오른쪽 옆에서는 왼쪽이 앞쪽이므로 1, 2, 3개가 보인다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 4: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 1, 2], [1, 0, 3]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,1,3" || side.join() !== "3,4") throw new Error("3단원 Mission 1-4 계산 불일치");
    const body = answered => topShape("top", 30, 30, [[0, 0, 4], [0, 1, 1], [0, 2, 2], [1, 0, 1], [1, 2, 3]], 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 128V110M62 117L68 110L74 117" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 148, "앞", 15)
      + grid("front", 250, 20, 5, 5, 28, answered ? bottomFills(front, 5) : []) + text(320, 185, "앞", 15)
      + grid("side", 440, 20, 5, 5, 28, answered ? bottomFills(side, 5) : []) + text(510, 185, "옆", 15);
    entries["6-2s-u3-e1-mission-4"] = {
      prompt: P("오른쪽 그림에서 □ 안의 수는 그 곳에 쌓아 올린 쌓기나무의 개수이다. 쌓아 놓은 쌓기나무를 앞, 옆에서 본 모양을 각각 그려라.")
        + svg("0 0 640 200", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-mission-4"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·1칸·3칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서는 세로줄마다 가장 높은 쌓기나무만 보이므로 왼쪽부터 4개(4, 1 중 큰 수), 1개, 3개(2, 3 중 큰 수)이다.")
        + P("오른쪽 옆에서는 왼쪽이 앞쪽이므로 앞쪽 줄 3개(1, 3 중 큰 수), 뒤쪽 줄 4개(4, 1, 2 중 큰 수)이다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 5: 위·옆에서 본 모양과 쌓기나무 16개로 쌓은 모양의 앞에서 본 모양을 그린다.
  (function () {
    const cells = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1], [3, 2], [3, 3]];
    const sideHeights = [1, 2, 3, 1]; // 오른쪽 옆에서 본 모양(왼쪽이 앞쪽). 앞쪽 행(r=3)부터.
    const solutions = [];
    for (const combo of product([1, 2, 3], cells.length)) {
      const h = Array.from({ length: 4 }, () => Array(4).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (total(h) === 16 && sideView(h).join() === sideHeights.join()) solutions.push(h);
    }
    const fronts = new Set(solutions.map(h => frontView(h).join()));
    if (!solutions.length || fronts.size !== 1 || [...fronts][0] !== "3,3,3,1") throw new Error("3단원 Mission 1-5 계산 불일치");
    const front = [3, 3, 3, 1];
    const body = answered => topShape("top", 20, 30, cells.map(([r, c]) => [r, c]), 30, false) + text(80, 175, "위", 15)
      + topShape("sideRef", 200, 60, sideHeights.flatMap((v, c) => Array.from({ length: v }, (_, k) => [3 - k, c])), 30, false) + text(260, 175, "오른쪽 옆", 15)
      + grid("front", 420, 20, 5, 5, 28, answered ? bottomFills(front, 5) : []) + text(490, 185, "앞", 15);
    entries["6-2s-u3-e1-mission-5"] = {
      prompt: P("위와 옆에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 16개일 때, 쌓은 모양의 앞에서 본 모양을 그려보아라.")
        + svg("0 0 640 200", "위에서 본 모양, 오른쪽 옆에서 본 모양과 앞에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-mission-5"),
      answer: "앞에서 본 모양은 왼쪽부터 3칸·3칸·3칸·1칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "앞에서 본 모양", body(true), 640),
      solution: P("오른쪽 옆에서 본 모양은 왼쪽(앞쪽)부터 1, 2, 3, 1칸 높이이다. 맨 앞줄은 3칸 모두 1개, 그 뒤의 한 칸은 2개, 맨 뒤 줄은 2칸 모두 1개이다.")
        + P("셋째 줄의 세 칸에는 가장 높은 3개가 있어야 하고, 전체가 16개이므로 앞의 합 3+2+2=7개를 빼면 셋째 줄은 16−7=9개이다. 세 칸이 모두 3개이다.")
        + P("앞에서는 줄마다 가장 높은 쌓기나무가 보이므로 왼쪽부터 3개, 3개, 3개, 1개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 예제 2-3: 위·앞·오른쪽 옆에서 본 그림이 같아지도록 쌓는 방법의 수.
  (function () {
    const cells = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 2]];
    const frontGiven = [1, 2, 2], sideGiven = [1, 2, 2];
    let ways = 0;
    for (const combo of product([1, 2], cells.length)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === frontGiven.join() && sideView(h).join() === sideGiven.join()) ways += 1;
    }
    if (ways !== 7) throw new Error("3단원 예제 2-3 계산 불일치");
    const body = topShape("top", 30, 20, cells, 36, false) + text(84, 160, "위", 15)
      + topShape("frontRef", 240, 56, bottomFills(frontGiven, 2), 36, false) + text(294, 160, "앞", 15)
      + topShape("sideRef", 440, 56, bottomFills(sideGiven, 2), 36, false) + text(494, 160, "오른쪽 옆", 15);
    entries["6-2s-u3-e2-example-3"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 그림이 다음과 같은 모양이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인가?")
        + svg("0 0 640 175", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "e2-example-3"),
      answer: "7가지",
      solution: P("위에서 본 모양의 일곱 칸 가운데 앞쪽 줄 칸과 왼쪽 두 칸은 앞·옆에서 본 모양 때문에 1개로 정해진다.")
        + P("나머지 네 칸은 1개 또는 2개이고, 가운데·오른쪽 세로줄과 뒤쪽 두 가로줄에 각각 2개인 칸이 하나 이상 있어야 한다. 이런 경우는 모두 7가지이다."),
      contract: "single-value"
    };
  })();

  // 예제 2-4: 위·앞·오른쪽 옆에서 본 모양이 모두 3×3 정사각형일 때 쌓기나무 수의 최대와 최소의 차.
  (function () {
    const sums = [];
    for (const combo of product([1, 2, 3], 9)) {
      const h = [combo.slice(0, 3), combo.slice(3, 6), combo.slice(6, 9)];
      if (frontView(h).every(v => v === 3) && sideView(h).every(v => v === 3)) sums.push(total(h));
    }
    const max = Math.max(...sums), min = Math.min(...sums);
    if (max !== 27 || min !== 15 || max - min !== 12) throw new Error("3단원 예제 2-4 계산 불일치");
    const body = grid("square", 250, 20, 3, 3, 40, Array.from({ length: 9 }, (_, i) => [Math.floor(i / 3), i % 3]));
    entries["6-2s-u3-e2-example-4"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽 그림과 같이 되도록 쌓기나무를 쌓았다. 쌓은 쌓기나무의 개수가 최대일 때와 최소일 때의 개수의 차는 몇 개인가?")
        + svg("0 0 640 155", "위, 앞, 오른쪽 옆에서 본 모양이 모두 같은 3×3 정사각형", body, 640, "e2-example-4"),
      answer: "12개",
      solution: P("위에서 본 모양이 3×3이므로 아홉 칸에 모두 쌓기나무가 있고, 앞과 옆에서 본 모양이 3×3이므로 높이는 최대 3개이다. 가장 많이 쌓으면 3×9=27개이다.")
        + P("가장 적게 쌓으려면 앞·옆에서 줄마다 3개인 칸이 하나씩 있어야 한다. 3개인 칸을 서로 다른 줄에 3군데 두고 나머지 6칸은 1개씩 쌓으면 3×3+6=15개이다. 따라서 차는 27−15=12개이다."),
      contract: "single-value"
    };
  })();

  // Mission 2-1: 위·앞·오른쪽 옆에서 본 모양이 같아지는 쌓기 방법의 수.
  (function () {
    const cells = [[0, 1], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1]];
    const frontGiven = [1, 3, 2], sideGiven = [1, 2, 3];
    let ways = 0;
    for (const combo of product([1, 2, 3], cells.length)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === frontGiven.join() && sideView(h).join() === sideGiven.join()) ways += 1;
    }
    if (ways !== 2) throw new Error("3단원 Mission 2-1 계산 불일치");
    const body = text(85, 20, "위", 15) + topShape("top", 30, 30, cells.map(([r, c]) => [r + 1, c + 1]), 26, false) + grid("topGrid", 30, 30, 4, 5, 26)
      + text(255, 20, "앞", 15) + topShape("frontRef", 200, 30, bottomFills(frontGiven, 5, 1, 1).map(([r, c]) => [r, c]), 26, false) + grid("frontGrid", 200, 30, 4, 5, 26)
      + text(425, 20, "옆", 15) + topShape("sideRef", 370, 30, bottomFills(sideGiven, 5, 1, 1).map(([r, c]) => [r, c]), 26, false) + grid("sideGrid", 370, 30, 4, 5, 26);
    entries["6-2s-u3-e2-mission-1"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같은 모양이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인가?")
        + svg("0 0 540 185", "위, 앞, 옆에서 본 모양", body, 540, "e2-mission-1"),
      answer: "2가지",
      solution: P("위에서 본 모양의 여섯 칸 가운데 앞에서 본 모양의 높이가 1인 줄과 옆에서 본 모양의 높이가 1인 줄에 있는 칸은 1개로 정해진다. 맨 뒤 칸은 3개이다.")
        + P("가운데 줄의 가운데 칸만 1개 또는 2개가 가능하므로 쌓는 방법은 2가지이다."),
      contract: "single-value"
    };
  })();

  // Mission 2-6: 규칙에 따라 쌓은 (5번째) 쌓기나무의 개수.
  (function () {
    const shape = n => ({ column: [n * n, n * (n + 1), n], row: [n, 2 * n, 2 * n * (n + 1), 2 * n * n] });
    const sums = [1, 2, 3, 4, 5].map(n => { const s = shape(n); return s.column[0] + s.column[1] + s.row.reduce((a, b) => a + b, 0); });
    const given = [[1, 2, [1, 2, 4, 2]], [4, 6, [2, 4, 12, 8]], [9, 12, [3, 6, 24, 18]], [16, 20, [4, 8, 40, 32]]];
    given.forEach(([top, middle, row], i) => {
      const s = shape(i + 1);
      if (s.column[0] !== top || s.column[1] !== middle || s.row.join() !== row.join()) throw new Error("3단원 Mission 2-6 규칙 불일치");
    });
    if (sums[4] !== 180) throw new Error("3단원 Mission 2-6 계산 불일치");
    const pieces = [["첫 번째", 30, 20, given[0]], ["두 번째", 330, 20, given[1]], ["세 번째", 30, 190, given[2]], ["네 번째", 330, 190, given[3]]];
    const body = pieces.map(([name, x, y, [top, middle, row]]) => {
      const cw = 36, ch = 30, boxes = [[0, 0, top], [1, 0, middle], [2, 0, row[0]], [2, 1, row[1]], [2, 2, row[2]], [2, 3, row[3]]];
      return boxes.map(([r, c, v]) => `<rect x="${x + c * cw}" y="${y + r * ch}" width="${cw}" height="${ch}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + text(x + c * cw + cw / 2, y + r * ch + 21, v, 17)).join("") + text(x + 72, y + 112, `(${name})`, 14);
    }).join("");
    entries["6-2s-u3-e2-mission-6"] = {
      prompt: P("아래 그림의 □ 안의 수는 각 자리에 쌓아올린 쌓기나무의 개수를 나타낸 것이다. 이와 같은 규칙으로 쌓기나무를 쌓을 때, (5번째)에는 쌓기나무가 모두 몇 개인지 구하여라.")
        + svg("0 0 480 330", "첫 번째부터 네 번째까지 자리마다 쌓은 쌓기나무의 개수", body, 480, "e2-mission-6"),
      answer: "180개",
      solution: P("왼쪽 세로줄은 위에서부터 1, 4, 9, 16 … (제곱수)과 2, 6, 12, 20 … (이웃한 두 수의 곱)이고 맨 아래 칸은 1, 2, 3, 4 … 이다. 아래 가로줄은 n, 2×n, 2×n×(n+1), 2×n×n 이다.")
        + P("5번째는 세로줄이 25, 30, 5이고 가로줄이 5, 10, 60, 50이다. 5가 겹치므로 25+30+5+10+60+50=180개이다."),
      contract: "single-value"
    };
  })();

  // 표를 쓰는 색칠 문항들의 공통 틀.
  const tableAnswer = freq => freq.join(", ");
  const paintSolution = body => body;

  // 예제 3-1: 한 모서리가 쌓기나무 4개인 정육면체.
  (function () {
    const { freq } = exposedFaces(cube(4));
    if (freq.join() !== "8,24,24,8,0,0") throw new Error("3단원 예제 3-1 계산 불일치");
    const iso = isoStack(cube(4), 22, 0, 0, "cube4");
    const body = answered => `<g transform="translate(40 10)">${iso.svg}</g>` + table("table", 290, 70, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-example-1"] = {
      prompt: P("쌓기나무를 이용하여 오른쪽과 같은 정육면체 모양의 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 640 250", "한 모서리에 쌓기나무 4개씩인 정육면체와 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-example-1"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 250", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("한 모서리에 쌓기나무가 4개씩이므로 모두 4×4×4=64개이고, 바닥면을 포함한 여섯 면이 모두 색칠된다.")
        + P("꼭짓점의 쌓기나무는 3면, 모서리의 쌓기나무는 한 모서리에 2개씩 12모서리라 24개로 2면, 면의 쌓기나무는 한 면에 4개씩 6면이라 24개로 1면이 색칠된다. 안쪽 2×2×2=8개는 색칠되지 않는다.")
        + P("0면 8개, 1면 24개, 2면 24개, 3면 8개, 4면 0개, 5면 0개이다."),
      contract: "table"
    };
  })();

  // Mission 3-1: 위에서 본 모양(수)에서 색칠된 면의 수별 개수.
  (function () {
    const h = [[0, 2, 3], [1, 2, 1], [2, 0, 2]];
    const { freq } = exposedFaces(h);
    if (total(h) !== 13 || freq.join() !== "0,0,1,5,4,3") throw new Error("3단원 Mission 3-1 계산 불일치");
    const cells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
    const body = answered => topShape("top", 30, 20, cells, 46) + table("table", 220, 60, 50, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-1"] = {
      prompt: P("오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 수는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 540 175", "위에서 본 쌓기나무 모양과 색칠된 면의 수별 개수를 쓰는 표", body(false), 540, "e3-mission-1"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 540 175", "색칠된 면의 수별 쌓기나무 개수", body(true), 540),
      solution: P("각 칸의 수만큼 쌓기나무를 쌓으면 모두 2+3+1+2+1+2+2=13개이다.")
        + P("쌓기나무마다 바닥면 또는 맨 위의 면, 그리고 이웃한 칸에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다. 0면 0개, 1면 0개, 2면 1개, 3면 5개, 4면 4개, 5면 3개이다."),
      contract: "table"
    };
  })();

  // Mission 3-2: 한 모서리에 쌓기나무 5개인 정육면체.
  (function () {
    const { freq } = exposedFaces(cube(5));
    if (total(cube(5)) !== 125 || freq.join() !== "27,54,36,8,0,0") throw new Error("3단원 Mission 3-2 계산 불일치");
    const iso = isoStack(cube(5), 19, 0, 0, "cube5");
    const body = answered => `<g transform="translate(20 8)">${iso.svg}</g>` + table("table", 270, 60, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-2"] = {
      prompt: P("오른쪽과 같은 정육면체 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 640 235", "한 모서리에 쌓기나무 5개씩인 정육면체와 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-mission-2"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 235", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("한 모서리에 쌓기나무가 5개씩이므로 모두 5×5×5=125개이다.")
        + P("꼭짓점은 8개로 3면, 모서리는 한 모서리에 3개씩 12모서리라 36개로 2면, 면은 한 면에 3×3=9개씩 6면이라 54개로 1면이 색칠된다. 안쪽 3×3×3=27개는 색칠되지 않는다.")
        + P("0면 27개, 1면 54개, 2면 36개, 3면 8개, 4면 0개, 5면 0개이다."),
      contract: "table"
    };
  })();

  // Mission 3-3: 쌓기나무 17개로 쌓은 모양(그림)에서 색칠된 면의 수별 개수.
  (function () {
    const h = [[3, 2, 3], [2, 2, 2], [1, 1, 1]];
    const { freq } = exposedFaces(h);
    if (total(h) !== 17 || freq.join() !== "0,1,7,5,2,2") throw new Error("3단원 Mission 3-3 계산 불일치");
    const iso = isoStack(h, 26, 0, 0, "stack17");
    const body = answered => `<g transform="translate(30 8)">${iso.svg}</g>` + table("table", 270, 130, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-3"] = {
      prompt: P("오른쪽 그림과 같이 쌓기나무 17개를 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.")
        + svg("0 0 640 250", "쌓기나무 17개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-mission-3"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 250", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("그림에서 앞쪽 줄은 1개씩, 가운데 줄은 2개씩, 맨 뒤 줄은 3개, 2개, 3개이므로 3+2+3+2+2+2+1+1+1=17개이다.")
        + P("쌓기나무마다 바닥면 또는 맨 위의 면, 그리고 이웃한 칸에 가려지지 않은 옆면의 수를 세면 0면 0개, 1면 1개, 2면 7개, 3면 5개, 4면 2개, 5면 2개이다."),
      contract: "table"
    };
  })();

  // Mission 3-4: 모서리 5cm인 쌓기나무로 쌓은 모양의 겉넓이.
  (function () {
    const h = [[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]];
    const { faces } = exposedFaces(h);
    if (total(h) !== 15 || faces !== 52 || faces * 25 !== 1300) throw new Error("3단원 Mission 3-4 계산 불일치");
    const cells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
    const body = topShape("top", 30, 20, cells, 46);
    entries["6-2s-u3-e3-mission-4"] = {
      prompt: P("한 모서리의 길이가 5cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)")
        + svg("0 0 260 160", "위에서 본 쌓기나무 모양", body, 260, "e3-mission-4"),
      answer: "1300cm²",
      solution: P("쌓기나무는 모두 3+2+3+4+2+1=15개이고, 위·아래에서 보이는 면은 각각 6개씩 12개이다.")
        + P("옆에서 보이는 면은 앞뒤·왼쪽 오른쪽 방향마다 세어 모두 40개이다. 페인트를 칠한 면은 모두 12+40=52개이고, 한 면의 넓이는 5×5=25(cm²)이므로 52×25=1300(cm²)이다."),
      contract: "single-value"
    };
  })();

  // Mission 3-5: 두 면이 색칠된 쌓기나무가 120개인 정육면체에서 한 면도 색칠되지 않은 쌓기나무의 수.
  (function () {
    const edge = 120 / 12 + 2;
    if (edge !== 12 || (edge - 2) ** 3 !== 1000) throw new Error("3단원 Mission 3-5 계산 불일치");
    entries["6-2s-u3-e3-mission-5"] = {
      prompt: P("작은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었다. 큰 정육면체의 바깥쪽에 노란색 페인트를 칠했을 때, 두 면이 색칠된 쌓기나무는 120개였다. 한 면도 색칠되지 않는 쌓기나무는 모두 몇 개인가?"),
      answer: "1000개",
      solution: P("두 면이 색칠된 쌓기나무는 정육면체의 12개 모서리에서 꼭짓점을 뺀 부분에 있다. 한 모서리에 120÷12=10개씩 있다.")
        + P("한 모서리에 쌓기나무가 양 끝 2개를 더해 12개씩이므로, 한 면도 색칠되지 않는 쌓기나무는 한 모서리에 10개씩인 정육면체 모양이다. 10×10×10=1000개이다."),
      contract: "single-value"
    };
  })();

  /* ---------- 검수 결과 ---------- */
  const U = "확인 필요: 2026-12-14 원본을 크게 확대해 다시 대조했으나, ";
  const reasons = {
    unreadable: `${U}인쇄된 도식(칸별 수·배치)이 낮은 해상도와 필기에 가려 끝내 판독하지 못해 원문 등록을 보류하고 잠금을 유지합니다.`,
    solid: `${U}입체 그림의 쌓기나무 배열과 색칠 위치가 짙은 음영과 필기에 가려 원문 그림을 재구성하지 못해 등록을 보류하고 잠금을 유지합니다.`,
    mismatch: `${U}원문 도식을 읽고 독립 계산했으나 책의 필기 답이 독립 계산과 일치하지 않아 잠금을 유지합니다.`,
    handwriting: `${U}원문 도식은 읽었으나 책의 필기 답이 여러 값으로 겹쳐 쓰이거나 지워져 독립 계산과의 대조를 확정하지 못해 잠금을 유지합니다.`,
    plane: `${U}입체 그림에서 자르는 평면의 세 점과 쌓기나무 배열을 음영과 필기 때문에 확정하지 못해 원문 등록을 보류하고 잠금을 유지합니다.`
  };
  const openReason = "2026-12-14 원본을 확대해 지문·도식을 다시 읽고 쌓기나무 개수·보이는 모양·색칠된 면 수를 코드로 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const rows = [
    ["6-2s-u3-t1", "6-2s-u3-e1-exploration", "unreadable"],
    ["6-2s-u3-t2", "6-2s-u3-e1-example-1", "solid"],
    ["6-2s-u3-t3", "6-2s-u3-e1-example-2", "mismatch"],
    ["6-2s-u3-t4", "6-2s-u3-e1-example-3", "open"],
    ["6-2s-u3-t5", "6-2s-u3-e1-example-4", "solid"],
    ["6-2s-u3-t6", "6-2s-u3-e1-mission-1", "unreadable"],
    ["6-2s-u3-t7", "6-2s-u3-e1-mission-2", "solid"],
    ["6-2s-u3-t8", "6-2s-u3-e1-mission-3", "open"],
    ["6-2s-u3-t9", "6-2s-u3-e1-mission-4", "open"],
    ["6-2s-u3-t10", "6-2s-u3-e1-mission-5", "open"],
    ["6-2s-u3-t11", "6-2s-u3-e1-mission-6", "solid"],
    ["6-2s-u3-t12", "6-2s-u3-e2-exploration", "handwriting"],
    ["6-2s-u3-t14", "6-2s-u3-e2-example-2", "unreadable"],
    ["6-2s-u3-t15", "6-2s-u3-e2-example-3", "open"],
    ["6-2s-u3-t16", "6-2s-u3-e2-example-4", "open"],
    ["6-2s-u3-t17", "6-2s-u3-e2-mission-1", "open"],
    ["6-2s-u3-t18", "6-2s-u3-e2-mission-2", "handwriting"],
    ["6-2s-u3-t19", "6-2s-u3-e2-mission-3", "unreadable"],
    ["6-2s-u3-t20", "6-2s-u3-e2-mission-4", "solid"],
    ["6-2s-u3-t21", "6-2s-u3-e2-mission-5", "handwriting"],
    ["6-2s-u3-t22", "6-2s-u3-e2-mission-6", "open"],
    ["6-2s-u3-t23", "6-2s-u3-e3-exploration", "handwriting"],
    ["6-2s-u3-t24", "6-2s-u3-e3-example-1", "open"],
    ["6-2s-u3-t25", "6-2s-u3-e3-example-2", "solid"],
    ["6-2s-u3-t27", "6-2s-u3-e3-mission-1", "open"],
    ["6-2s-u3-t28", "6-2s-u3-e3-mission-2", "open"],
    ["6-2s-u3-t29", "6-2s-u3-e3-mission-3", "open"],
    ["6-2s-u3-t30", "6-2s-u3-e3-mission-4", "open"],
    ["6-2s-u3-t31", "6-2s-u3-e3-mission-5", "open"],
    ["6-2s-u3-t32", "6-2s-u3-e3-mission-6", "solid"],
    ["6-2s-u3-t33", "6-2s-u3-e4-exploration", "plane"],
    ["6-2s-u3-t34", "6-2s-u3-e4-example-1", "plane"],
    ["6-2s-u3-t35", "6-2s-u3-e4-example-2", "handwriting"],
    ["6-2s-u3-t36", "6-2s-u3-e4-example-3", "solid"],
    ["6-2s-u3-t37", "6-2s-u3-e4-example-4", "solid"],
    ["6-2s-u3-t38", "6-2s-u3-e4-mission-1", "plane"],
    ["6-2s-u3-t39", "6-2s-u3-e4-mission-2", "plane"],
    ["6-2s-u3-t40", "6-2s-u3-e4-mission-3", "plane"],
    ["6-2s-u3-t41", "6-2s-u3-e4-mission-4", "solid"],
    ["6-2s-u3-t42", "6-2s-u3-e4-mission-5", "solid"],
    ["6-2s-u3-t43", "6-2s-u3-e4-mission-6", "solid"]
  ];
  const items = rows.map(([typeId, sourceItemId, kind]) => {
    const open = kind === "open";
    const entry = entries[sourceItemId];
    if (open !== Boolean(entry)) throw new Error(`3단원 소넷 검수: 원문 등록과 판정이 어긋납니다 ${sourceItemId}`);
    return {
      typeId, sourceItemId, candidateTypeId: null,
      sourceReadable: open, verified: open, independent: open,
      handwriting: open ? "match" : (kind === "mismatch" ? "mismatch" : "unclear"),
      contract: entry ? entry.contract : null,
      reason: open ? openReason : reasons[kind]
    };
  });

  const integrityPatch = { itemsDirectlyCompared: 355, lockedItems: 730, independentlyCalculatedItems: 265, fixedOriginalItems: 262, fixedOriginalVerifiedItems: 203 };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 3단원 소넷 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 41 || new Set(items.map(item => item.sourceItemId)).size !== 41) throw new Error("3단원 소넷 검수의 항목 수 또는 중복 오류");
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || type.id !== review.typeId || !type.reviewLocked) throw new Error(`3단원 소넷 검수 잠금 상태 오류: ${review.sourceItemId}`);
      if (!review.verified) { type.reviewReason = review.reason; continue; }
      const entry = entries[review.sourceItemId];
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        prompt: entry.prompt, answer: entry.answer, solution: entry.solution,
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual } : {}),
        resultContract: review.contract, sourceItemId: review.sourceItemId,
        sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true,
        publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = review.reason;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, entries, integrityPatch, apply };
  return api;
});
