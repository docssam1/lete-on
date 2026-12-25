// 2026-12-14: 6-2 실력 3단원 확인학습 2차 재검수(Sonnet). 실력 PDF 109·112쪽을 확대해 직접 읽은 문항만 원문 고정으로 등록한다.
// 심화·경시 답지의 같은 번호 문항은 지문·그림이 실력과 같을 때만 근거로 썼다(확인학습 8번만 같은 문제로 확인).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U3_ORIGINALS = api;
  api.register();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const INK = "#111";
  const text = (x, y, s, size = 15, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${INK}" font-family="inherit">${s}</text>`;
  const svg = (viewBox, label, body, max = 640, id = "") => `<svg viewBox="${viewBox}" role="img" aria-label="${label}"${id ? ` data-sil62u3b="${id}"` : ""} xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const P = body => `<p>${body}</p>`;
  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  const sideView = h => h.map(row => Math.max(...row)).reverse();
  const total = h => h.flat().reduce((a, b) => a + b, 0);
  const bottomFills = (heights, rows) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - k, c]));
  function grid(name, x, y, cols, rows, cell, fills = []) {
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) s += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#d9d9d9" stroke="${INK}" stroke-width="1.6"/>`; });
    for (let c = 1; c < cols; c += 1) s += `<path d="M${x + c * cell} ${y}V${y + rows * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    for (let r = 1; r < rows; r += 1) s += `<path d="M${x} ${y + r * cell}H${x + cols * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; });
    return s + `<rect x="${x}" y="${y}" width="${cols * cell}" height="${rows * cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  }
  function topShape(name, x, y, cells, cell, fillColor = "#ececec") {
    return cells.map(([r, c, v]) => `<rect data-g="${name}" data-r="${r}" data-c="${c}"${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${fillColor}" stroke="${INK}" stroke-width="1.6"/>`
      + (v != null ? text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, 20) : "")).join("");
  }
  const entries = {};
  const product = (values, count) => count === 0 ? [[]] : product(values, count - 1).flatMap(rest => values.map(v => [...rest, v]));

  // 확인학습 3번: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 3, 1], [3, 2, 0], [1, 0, 0]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,3,1" || side.join() !== "1,3,4") throw new Error("확인학습 3번 계산 불일치");
    const cells = [[0, 0, 4], [0, 1, 3], [0, 2, 1], [1, 0, 3], [1, 1, 2], [2, 0, 1]];
    const body = answered => topShape("top", 30, 30, cells, 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 178V160M62 167L68 160L74 167" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 198, "앞", 15)
      + grid("front", 260, 30, 4, 4, 30, answered ? bottomFills(front, 4) : []) + text(320, 175, "앞", 15)
      + grid("side", 440, 30, 4, 4, 30, answered ? bottomFills(side, 4) : []) + text(500, 175, "옆", 15);
    entries["6-2s-u3-practice-3-original"] = {
      prompt: P("다음 그림에서 □ 안의 수는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 그려 보아라.")
        + svg("0 0 640 215", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p3"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 1칸·3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 215", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 4개(4, 3, 1 중 큰 수), 3개(3, 2 중 큰 수), 1개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄은 1개, 가운데 줄은 3개(3, 2 중 큰 수), 뒤쪽 줄은 4개(4, 3, 1 중 큰 수)이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 8번: 위·앞에서 본 모양과 쌓기나무 24개로 쌓은 모양의 옆에서 본 모양을 그린다.
  (function () {
    const topCells = [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2], [3, 2], [3, 3], [3, 4], [4, 1], [4, 2]];
    const frontHeights = [4, 1, 4, 2, 2];
    const sides = new Set();
    for (const combo of product([1, 2, 3, 4], topCells.length)) {
      const h = Array.from({ length: 5 }, () => Array(5).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (total(h) === 24 && frontView(h).join() === frontHeights.join()) sides.add(sideView(h).join());
    }
    if (sides.size !== 1 || [...sides][0] !== "4,4,4,1,1") throw new Error("확인학습 8번 계산 불일치");
    const side = [4, 4, 4, 1, 1];
    const body = answered => topShape("top", 20, 20, topCells.map(([r, c]) => [r, c]), 30, "#d9d9d9") + text(95, 195, "위", 15)
      + grid("front", 220, 50, 5, 4, 30, bottomFills(frontHeights, 4)) + text(295, 195, "앞", 15)
      + grid("side", 420, 20, 5, 5, 30, answered ? bottomFills(side, 5) : []) + text(495, 195, "오른쪽 옆", 15);
    entries["6-2s-u3-practice-8-original"] = {
      prompt: P("위와 앞에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 24개일 때, 쌓은 모양의 옆에서 본 모양을 그려 보시오.")
        + svg("0 0 640 210", "위에서 본 모양, 앞에서 본 모양과 옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p8"),
      answer: "옆에서 본 모양은 왼쪽부터 4칸·4칸·4칸·1칸·1칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 210", "오른쪽 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 본 높이가 1인 둘째 세로줄의 네 칸은 쌓기나무가 1개씩이다. 높이가 2인 넷째·다섯째 세로줄은 각각 한 칸이므로 2개씩이다.")
        + P("첫째 줄은 한 칸이라 4개이다. 남은 24−4−4−4 = 12개가 셋째 세로줄 세 칸에 있으므로 이 세 칸은 모두 4개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 가로줄부터 가장 높은 수는 4, 4, 4, 1, 1이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 29번: 규칙에 따라 쌓은 모양을 위에서 본 모양의 수로 나타낸 것에서 12번째 쌓기나무의 수.
  (function () {
    const nth = n => [[n, n + 2, 0], [0, 2 * n, 3], [0, 1, 2]];
    const sums = [1, 2, 3, 4].map(n => total(nth(n)));
    if (sums.join() !== "12,16,20,24" || total(nth(12)) !== 56) throw new Error("확인학습 29번 계산 불일치");
    const figure = (name, x, n, label) => {
      const g = nth(n);
      const cells = g.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
      return topShape(name, x, 20, cells, 32, "#fff") + text(x + 48, 140, label, 15);
    };
    const body = [["f1", 20, 1, "첫째"], ["f2", 180, 2, "둘째"], ["f3", 340, 3, "셋째"], ["f4", 500, 4, "넷째"]].map(a => figure(...a)).join("") + text(626, 80, "…", 20);
    entries["6-2s-u3-practice-29-original"] = {
      prompt: P("규칙에 따라 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 12번째에 올 모양의 쌓기나무는 몇 개인지 구해 보아라.")
        + svg("0 0 650 155", "위에서 본 모양에 수를 쓴 첫째부터 넷째 모양", body, 650, "p29"),
      answer: "56개",
      solution: P("각 모양의 쌓기나무 수를 더하면 첫째 12개, 둘째 16개, 셋째 20개, 넷째 24개로 4개씩 늘어난다.")
        + P("12번째는 첫째보다 11번 늘어나므로 12+4×11 = 56개이다."),
      contract: "single-value"
    };
  })();

  // ---- 확인학습 9~12번: 위에서 본 모양(수)을 보고 앞·옆에서 본 모양을 그린다 ----
  const dimsOf = cells => [Math.max(...cells.map(c => c[0])) + 1, Math.max(...cells.map(c => c[1])) + 1];
  const heightsOf = cells => { const [R, C] = dimsOf(cells); const h = Array.from({ length: R }, () => Array(C).fill(0)); cells.forEach(([r, c, v]) => { h[r][c] = v; }); return h; };
  function topDir(name, x, y, cells, cell) {
    const [R, C] = dimsOf(cells), ex = x + C * cell, ey = y + R * cell;
    return topShape(name, x, y, cells, cell)
      + `<path d="M${ex + 30} ${y + cell / 2}H${ex + 6}M${ex + 13} ${y + cell / 2 - 6}L${ex + 6} ${y + cell / 2}L${ex + 13} ${y + cell / 2 + 6}" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(ex + 46, y + cell / 2 + 5, "옆", 15)
      + `<path d="M${x + cell / 2} ${ey + 30}V${ey + 8}M${x + cell / 2 - 6} ${ey + 15}L${x + cell / 2} ${ey + 8}L${x + cell / 2 + 6} ${ey + 15}" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(x + cell / 2, ey + 48, "앞", 15);
  }
  // part: {label, cells:[r,c,v], views:["front"|"side"]}
  function viewsItem(id, no, intro, parts, viewBoxH, rowGap, gsize = 4) {
    const GC = gsize, GR = gsize, CELL = 28;
    const views = part => { const h = heightsOf(part.cells); return { front: frontView(h), side: sideView(h) }; };
    const body = answered => parts.map((part, i) => {
      const y0 = 8 + i * rowGap, v = views(part), name = k => `${k}${i + 1}`;
      let s = part.label ? text(14, y0 + 16, part.label, 15) : "";
      s += topDir(name("top"), 40, y0 + 24, part.cells, 34);
      part.views.forEach((k, j) => {
        const x = 250 + j * 190;
        s += grid(name(k), x, y0 + 14, GC, GR, CELL, answered ? bottomFills(v[k], GR) : []) + text(x + GC * CELL / 2, y0 + 14 + GR * CELL + 20, k === "front" ? "앞" : "오른쪽 옆", 15);
      });
      return s;
    }).join("");
    const kor = k => (k === "front" ? "앞에서 본 모양" : "옆에서 본 모양");
    const answer = parts.map(part => { const v = views(part); return part.views.map(k => `${part.label ? part.label + " " : ""}${kor(k)}은 왼쪽부터 ${v[k].join("칸·")}칸 높이`).join(", "); }).join(" / ") + " (정답 그림 참고)";
    const solution = parts.map(part => {
      const v = views(part), hasF = part.views.includes("front"), hasS = part.views.includes("side");
      return (hasF ? P(`${part.label ? part.label + " " : ""}앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${v.front.join("개, ")}개이다.`) : "")
        + (hasS ? P(`${part.label ? part.label + " " : ""}오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수는 ${v.side.join("개, ")}개이다.`) : "");
    }).join("");
    entries[`6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(`0 0 640 ${viewBoxH}`, "위에서 본 모양과 그릴 빈 모눈", body(false), 640, id),
      answer,
      answerVisual: svg(`0 0 640 ${viewBoxH}`, "앞·옆에서 본 모양", body(true), 640),
      solution, contract: "multi-view-drawing"
    };
  }
  viewsItem("p9", 9, "□ 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그려 보아라.", [
    { label: "(1)", cells: [[0, 0, 3], [0, 1, 2], [1, 0, 1], [1, 1, 4]], views: ["front", "side"] },
    { label: "(2)", cells: [[0, 0, 3], [1, 0, 1], [1, 1, 2], [2, 0, 2], [2, 1, 1]], views: ["front", "side"] }
  ], 340, 165);
  viewsItem("p10", 10, "왼쪽은 쌓기나무를 쌓은 후 위에서 본 그림이다. 완성된 모양의 앞에서 본 모양을 그려 보아라.", [
    { label: "", cells: [[0, 0, 2], [0, 1, 3], [0, 2, 1], [1, 1, 1], [1, 2, 2]], views: ["front"] }
  ], 190, 165, 5);
  viewsItem("p11", 11, "오른쪽 쌓기나무를 쌓은 후 위에서 본 그림을 보고 완성된 모양의 앞과 옆에서 본 모양을 각각 그려 보아라.", [
    { label: "", cells: [[0, 1, 1], [0, 2, 3], [1, 0, 2], [1, 1, 3], [1, 2, 1], [2, 2, 1]], views: ["front", "side"] }
  ], 190, 180);
  viewsItem("p12", 12, "왼쪽 쌓기나무를 쌓은 후 위에서 본 그림을 보고 완성된 모양의 옆에서 본 모양을 그려 보아라.", [
    { label: "(1)", cells: [[0, 0, 2], [0, 2, 1], [1, 0, 1], [1, 1, 2], [1, 2, 3]], views: ["side"] },
    { label: "(2)", cells: [[0, 0, 1], [0, 1, 3], [1, 1, 2], [1, 2, 1], [2, 2, 2]], views: ["side"] }
  ], 350, 170, 5);

  // ---- 확인학습 16번: 위·앞·옆에서 본 모양에서 쌓기나무를 가장 적게 쓸 때 위에서 본 모양의 수 ----
  (function () {
    const front = [3, 1, 2], side = [2, 3]; // side: 왼쪽이 앞쪽
    const topCells = [[0, 0], [1, 0], [1, 1], [1, 2]];
    // 칸마다 가능한 최댓값, 줄·세로줄 조건을 모두 채우는 최솟값 탐색
    let best = null;
    const rowsOf = r => topCells.filter(c => c[0] === r);
    for (const combo of product([1, 2, 3], topCells.length)) {
      const h = Array.from({ length: 2 }, () => Array(3).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      const sideNow = [Math.max(...h[1]), Math.max(...h[0])];
      if (frontView(h).join() === front.join() && sideNow.join() === side.join()) { const t = total(h); if (!best || t < best.t) best = { t, h, n: 1 }; else if (t === best.t) best.n += 1; }
    }
    if (!best || best.t !== 7 || best.n !== 1 || best.h[0][0] !== 3 || best.h[1].join() !== "1,1,2") throw new Error("확인학습 16번 계산 불일치");
    const body = answered => {
      let s = "";
      s += grid("front", 30, 30, 3, 3, 34, bottomFills(front, 3)) + text(81, 160, "앞", 15);
      s += grid("side", 230, 30, 3, 3, 34, bottomFills(side, 3)) + text(281, 160, "오른쪽 옆", 15);
      s += `<path d="M345 80H372M365 74L372 80L365 86" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
      s += topShape("top", 410, 40, topCells.map(([r, c]) => [r, c, answered ? best.h[r][c] : null]), 40, "#fff") + text(470, 40 - 8, "위", 15);
      s += `<path d="M430 168V146M424 153L430 146L436 153" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(430, 188, "앞", 15);
      return s;
    };
    entries["6-2s-u3-practice-16-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 위, 앞, 옆(오른쪽)에서 본 모양이다. 쌓기나무를 가장 적게 사용할 때, 위에서 본 모양의 각 칸에 쌓여 있는 쌓기나무의 개수를 써라.")
        + svg("0 0 640 200", "앞·옆에서 본 모양과 수를 써넣을 위에서 본 모양", body(false), 640, "p16"),
      answer: "위에서 본 모양의 뒤쪽 칸 3개, 앞쪽 줄은 왼쪽부터 1개, 1개, 2개 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "쌓기나무 수를 쓴 위에서 본 모양", body(true), 640),
      solution: P("옆에서 보면 뒤쪽 줄은 3개, 앞쪽 줄은 2개가 보인다. 뒤쪽 줄은 한 칸뿐이므로 그 칸에 3개이다.")
        + P("앞에서 본 모양에서 가운데 세로줄은 1개, 오른쪽 세로줄은 2개이므로 앞쪽 줄의 가운데 칸은 1개, 오른쪽 칸은 2개이다. 왼쪽 세로줄의 3개는 뒤쪽 칸이 채우므로 앞쪽 줄의 왼쪽 칸은 가장 적게 1개를 쌓는다."),
      contract: "diagram"
    };
  })();

  // ---- 확인학습 20번: 위·앞·옆에서 본 모양과 똑같이 쌓는 데 필요한 쌓기나무 수 ----
  (function () {
    const topCells = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1]];
    const front = [1, 3, 3], side = [1, 3, 2]; // 옆: 왼쪽이 앞쪽(아래 줄)
    const h = Array.from({ length: 3 }, () => Array(3).fill(0));
    topCells.forEach(([r, c]) => { h[r][c] = Math.min(front[c], [2, 3, 1][r]); });
    if (total(h) !== 10 || frontView(h).join() !== front.join() || sideView(h).join() !== side.join()) throw new Error("확인학습 20번 계산 불일치");
    const body = [["top", 30, topCells, "위"], ["front", 230, bottomCells3(front), "앞"], ["side", 430, bottomCells3(side), "오른쪽 옆"]]
      .map(([n, x, cells, lab]) => grid(n, x, 30, 3, 3, 50, cells) + text(x + 75, 205, lab, 15)).join("");
    entries["6-2s-u3-practice-20-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 위, 앞, 옆(오른쪽)에서 본 모양이다. 똑같은 모양으로 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 640 220", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p20"),
      answer: "10개",
      solution: P("앞에서 본 높이는 왼쪽부터 1, 3, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 3, 2개이다.")
        + P("위에서 본 모양의 칸마다 쌓기나무 수를 정하면 뒤쪽 줄은 1, 2개, 가운데 줄은 3, 3개, 앞쪽 줄은 1개이다. 모두 1+2+3+3+1 = 10개이다."),
      contract: "single-value"
    };
    function bottomCells3(heights) { return bottomFills(heights, 3); }
  })();

  // ---- 확인학습 21번: 위·앞·옆에서 본 모양대로 쌓는 방법의 수 ----
  (function () {
    const topCells = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
    const front = [2, 1, 3], side = [2, 3, 2]; // 옆: 왼쪽이 앞쪽(아래 줄)
    let count = 0;
    for (const combo of product([1, 2, 3], 7)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) count += 1;
    }
    if (count !== 6) throw new Error("확인학습 21번 계산 불일치");
    const body = grid("top", 30, 30, 3, 3, 40, topCells) + text(90, 190, "(위)", 15)
      + grid("front", 230, 30, 3, 3, 40, bottomFills(front, 3)) + text(290, 190, "(앞)", 15)
      + grid("side", 430, 30, 3, 3, 40, bottomFills(side, 3)) + text(490, 190, "(오른쪽 옆)", 15);
    entries["6-2s-u3-practice-21-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같이 되도록 쌓기나무를 쌓으려고 한다. 만들 수 있는 방법은 모두 몇 가지인가?")
        + svg("0 0 640 205", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p21"),
      answer: "6가지",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 3개, 옆에서 본 높이는 앞쪽 줄부터 2, 3, 2개이다. 뒤쪽 한 칸은 2개, 가운데 세로줄의 두 칸은 1개씩, 가운데 줄 오른쪽 칸은 3개로 정해진다.")
        + P("앞쪽 줄의 왼쪽·오른쪽 칸은 1개 또는 2개인데 둘 다 1개이면 앞쪽 줄에서 2개가 보이지 않으므로 3가지이다. 가운데 줄의 왼쪽 칸은 1개 또는 2개로 2가지이다. 따라서 3×2 = 6가지이다."),
      contract: "single-value"
    };
  })();

  // ---- 확인학습 22번: 위에서 본 모양에서 2층과 3층의 쌓기나무 수의 차 ----
  (function () {
    const A = [[0, 0, 2], [0, 1, 3], [1, 1, 2], [1, 2, 4], [2, 0, 1], [2, 1, 4], [2, 2, 3], [2, 3, 2], [3, 2, 2], [3, 3, 1]];
    const Bc = [[0, 0, 4], [0, 1, 3], [0, 2, 2], [1, 2, 2], [1, 3, 1], [2, 2, 1], [3, 1, 3], [3, 2, 1], [3, 3, 3]];
    const second = A.filter(c => c[2] >= 2).length, third = Bc.filter(c => c[2] >= 3).length;
    if (second !== 8 || third !== 4) throw new Error("확인학습 22번 계산 불일치");
    const body = text(22, 22, "가", 17) + topShape("a", 40, 34, A, 44, "#fff") + text(358, 22, "나", 17) + topShape("b", 376, 34, Bc, 44, "#fff");
    entries["6-2s-u3-practice-22-original"] = {
      prompt: P("다음은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양이다. 각 칸의 숫자는 그 칸에 쌓은 쌓기나무의 개수일 때, 가의 2층, 나의 3층에 놓인 쌓기나무의 개수의 차는 몇 개인가?")
        + svg("0 0 640 230", "위에서 본 모양 가와 나", body, 640, "p22"),
      answer: "4개",
      solution: P("2층에 쌓기나무가 놓이려면 그 칸의 수가 2 이상이어야 한다. 가에서 2 이상인 칸은 8칸이므로 2층에는 8개가 있다.")
        + P("3층은 그 칸의 수가 3 이상이어야 한다. 나에서 3 이상인 칸은 4칸이므로 3층에는 4개가 있다. 차는 8−4 = 4개이다."),
      contract: "single-value"
    };
  })();

  // ---- 겉면을 칠한 정육면체·직육면체를 등분한 문항(확인학습 48·49·50번) ----
  // 등각 투영 격자 입체(가로 a, 세로 b, 높이 c칸). 앞·오른쪽·위 세 면에 격자를 그린다.
  function gridCube(a, b, c, size, ox, oy, tag) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, base = oy + b * d + c * size;
    const v = (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size];
    const P3 = pts => pts.map(p => v(...p).map(n => n.toFixed(1)).join(",")).join(" ");
    const face = (pts, fill) => `<polygon points="${P3(pts)}" fill="${fill}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
    let s = face([[0, 0, 0], [a, 0, 0], [a, 0, c], [0, 0, c]], "#fff") + face([[a, 0, 0], [a, b, 0], [a, b, c], [a, 0, c]], "#ececec") + face([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]], "#fff");
    const line = (p, q) => `<path d="M${v(...p).map(n => n.toFixed(1)).join(" ")}L${v(...q).map(n => n.toFixed(1)).join(" ")}" stroke="${INK}" stroke-width="0.8" fill="none"/>`;
    for (let i = 1; i < a; i += 1) s += line([i, 0, 0], [i, 0, c]) + line([i, 0, c], [i, b, c]);
    for (let k = 1; k < c; k += 1) s += line([0, 0, k], [a, 0, k]) + line([a, 0, k], [a, b, k]);
    for (let j = 1; j < b; j += 1) s += line([a, j, 0], [a, j, c]) + line([0, j, c], [a, j, c]);
    return `<g data-gc="${tag}" data-a="${a}" data-b="${b}" data-c="${c}" data-size="${size}" data-ox="${ox}" data-base="${base.toFixed(2)}">${s}</g>`;
  }
  const paintCounts = (a, b, c) => {
    const inner = x => Math.max(0, x - 2);
    return {
      zero: inner(a) * inner(b) * inner(c),
      one: 2 * (inner(a) * inner(b) + inner(a) * inner(c) + inner(b) * inner(c)),
      two: 4 * (inner(a) + inner(b) + inner(c))
    };
  };
  (function () {
    const n = paintCounts(10, 10, 10);
    if (n.zero !== 512 || n.one !== 384 || n.zero + n.one !== 896) throw new Error("확인학습 48번 계산 불일치");
    entries["6-2s-u3-practice-48-original"] = {
      prompt: P("겉면이 모두 파란색으로 칠해진 정육면체를 다음 그림과 같이 가로, 세로, 높이를 모두 10등분 하여 작은 정육면체를 1000개 만들었다. 잘라져서 생긴 작은 정육면체 중에서 한 면만 파랗게 색칠된 것과 한 면도 색칠되지 않은 것을 합하면 모두 몇 개인가?")
        + svg("0 0 320 300", "가로, 세로, 높이를 모두 10등분 한 정육면체", gridCube(10, 10, 10, 15, 20, 4, "g48"), 320, "p48"),
      answer: "896개",
      solution: P("한 면만 색칠된 작은 정육면체는 한 면의 가장자리를 뺀 (10−2)×(10−2) = 64개씩 6개 면이므로 64×6 = 384개이다.")
        + P("한 면도 색칠되지 않은 작은 정육면체는 안쪽의 8×8×8 = 512개이다. 따라서 384+512 = 896개이다."),
      contract: "single-value"
    };
    const m = paintCounts(5, 5, 5);
    if (m.two !== 36) throw new Error("확인학습 49번 계산 불일치");
    entries["6-2s-u3-practice-49-original"] = {
      prompt: P("쌓기나무 125개로 한 면이 쌓기나무 25개인 정육면체를 완성하였다. 완성된 정육면체의 겉면에 파란색 물감을 모두 칠하였을 때 2개의 면에 색이 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 260 190", "쌓기나무 125개로 만든 정육면체", gridCube(5, 5, 5, 20, 20, 6, "g49"), 260, "p49"),
      answer: "36개",
      solution: P("2개의 면에 색이 칠해진 쌓기나무는 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 한 모서리에 5−2 = 3개씩이고 모서리가 12개이므로 3×12 = 36개이다."),
      contract: "single-value"
    };
    const q = paintCounts(3, 4, 5);
    if (q.zero !== 6 || q.one !== 22) throw new Error("확인학습 50번 계산 불일치");
    entries["6-2s-u3-practice-50-original"] = {
      prompt: P("정육면체의 겉면에 페인트를 칠한 후 가로로 3등분, 세로로 4등분, 높이로 5등분 하였다. 이때, 생겨난 작은 직육면체들 중에서 어느 면에도 페인트가 칠해지지 않은 직육면체의 개수와 한 면에만 페인트가 칠해진 직육면체의 개수를 각각 구하여라.")
        + svg("0 0 300 230", "가로 3등분, 세로 4등분, 높이 5등분 한 입체", gridCube(3, 4, 5, 26, 20, 6, "g50"), 300, "p50"),
      answer: "안 칠해진 것 6개, 한 면만 칠해진 것 22개",
      solution: P("어느 면에도 칠해지지 않은 것은 안쪽의 (3−2)×(4−2)×(5−2) = 1×2×3 = 6개이다.")
        + P("한 면에만 칠해진 것은 각 면의 가장자리를 뺀 부분이다. 위·아래 면 (3−2)×(4−2)=2개씩 2면, 앞·뒤 면 (3−2)×(5−2)=3개씩 2면, 옆 두 면 (4−2)×(5−2)=6개씩 2면이므로 4+6+12 = 22개이다."),
      contract: "ordered-pair"
    };
  })();

  // ---- 확인학습 36·37번: 규칙에 따라 쌓은 모양을 위에서 본 그림(수)의 합 ----
  (function () {
    const fig36 = n => [[0, 1, 2 * n - 1], [0, 2, 1], [1, 0, 2 * n], [1, 1, 3], [1, 2, n], [1, 3, 4 * n]];
    const sums36 = [1, 2, 3, 4].map(n => fig36(n).reduce((a, c) => a + c[2], 0));
    if (sums36.join() !== "12,21,30,39") throw new Error("확인학습 36번 계산 불일치");
    const body36 = [1, 2, 3].map((n, i) => topShape(`f${n}`, 20 + i * 190, 30, fig36(n), 38, "#fff")).join("") + text(612, 95, "……", 22);
    entries["6-2s-u3-practice-36-original"] = {
      prompt: P("규칙에 따라 쌓기나무를 쌓은 후 위에서 본 그림 위에 □ 안에 있는 수만큼 쌓기나무를 쌓으려고 한다. 네 번째에 올 모양을 만들기 위해서는 쌓기나무가 몇 개 필요한가?")
        + svg("0 0 650 120", "위에서 본 그림 위에 쌓을 쌓기나무의 수를 쓴 첫째부터 셋째 모양", body36, 650, "p36"),
      answer: "39개",
      solution: P("첫째 모양은 1+1+2+3+1+4 = 12개, 둘째 모양은 3+1+4+3+2+8 = 21개, 셋째 모양은 5+1+6+3+3+12 = 30개로 9개씩 늘어난다.")
        + P("네 번째 모양은 셋째보다 9개 더 필요하므로 30+9 = 39개이다."),
      contract: "single-value"
    };
    const fig37 = n => [[0, 0, 3 * n], [0, 1, 3], [1, 0, n], [1, 1, 2 * n + 2]];
    const sums37 = [1, 2, 3, 4, 5].map(n => fig37(n).reduce((a, c) => a + c[2], 0));
    if (sums37.join() !== "11,17,23,29,35") throw new Error("확인학습 37번 계산 불일치");
    const body37 = [1, 2, 3, 4].map((n, i) => topShape(`f${n}`, 20 + i * 150, 20, fig37(n), 44, "#fff")).join("") + text(628, 70, "……", 22);
    entries["6-2s-u3-practice-37-original"] = {
      prompt: P("규칙에 따라 쌓기나무를 쌓은 후 위에서 본 그림 위에 □ 안에 있는 수만큼 쌓기나무를 쌓으려고 한다. 다섯 번째에 올 모양을 만들기 위해서는 쌓기나무가 몇 개 필요한가?")
        + svg("0 0 660 125", "위에서 본 그림 위에 쌓을 쌓기나무의 수를 쓴 첫째부터 넷째 모양", body37, 660, "p37"),
      answer: "35개",
      solution: P("첫째 모양은 3+3+1+4 = 11개, 둘째 모양은 6+3+2+6 = 17개, 셋째 모양은 9+3+3+8 = 23개, 넷째 모양은 12+3+4+10 = 29개로 6개씩 늘어난다."),
      contract: "single-value"
    };
    entries["6-2s-u3-practice-37-original"].solution += P("다섯 번째 모양은 넷째보다 6개 더 필요하므로 29+6 = 35개이다.");
  })();


  // ---- 등각(입체) 쌓기나무 그림이 있는 확인학습(2026-12-14 3차) ----
  // 등각 투영 쌓기나무. 높이 배열의 행은 뒤 → 앞, 열은 왼쪽 → 오른쪽. 앞은 왼쪽 아래, 옆(오른쪽)은 오른쪽 아래에서 본다.
  function isoStack(h, size, ox, oy, tag, dark) {
    const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat());
    const baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => { const dk = dark && dark.has(`${R - 1 - y},${x},${z}`); return `<g data-cube="true"${dk ? ' data-dark="1"' : ""} stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="${dk ? "#6a6a6a" : "#fff"}"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="${dk ? "#3a3a3a" : "#d4d4d4"}"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="${dk ? "#505050" : "#ececec"}"/></g>`; }).join("");
    return { svg: `<g data-iso="${tag}" data-rows="${R}" data-cols="${C}" data-size="${size}" data-ox="${ox}" data-base="${baseY.toFixed(2)}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }
  // 칠해진 면 수: 바닥에 닿는 면을 칠하면(bottom) 맨 아래 쌓기나무도 한 면이 더 칠해진다.
  function paintFaces(h, bottom) {
    const R = h.length, C = h[0].length, at = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? h[r][c] : 0);
    const faces = [], freq = [0, 0, 0, 0, 0, 0, 0];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 1; z <= h[r][c]; z += 1) {
      let n = z === h[r][c] ? 1 : 0;
      if (bottom && z === 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (at(r + dr, c + dc) < z) n += 1; });
      faces.push({ r, c, z, n }); freq[n] += 1;
    }
    return { faces, freq: freq.slice(0, 6) };
  }
  function faceTable(name, x, y, cw, rh, values) {
    let s = "";
    for (let i = 0; i < 6; i += 1) {
      s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + `<rect data-g="${name}" data-c="${i}" x="${x + i * cw}" y="${y + rh}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + text(x + i * cw + cw / 2, y + rh / 2 + 6, i, 18)
        + (values ? text(x + i * cw + cw / 2, y + rh * 1.5 + 6, values[i], 18) : "");
    }
    return s;
  }
  const arrowUp = (x, y, len = 22) => `<path d="M${x} ${y}V${y - len}M${x - 6} ${y - len + 7}L${x} ${y - len}L${x + 6} ${y - len + 7}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const arrowDown = (x, y, len = 22) => `<path d="M${x} ${y}V${y + len}M${x - 6} ${y + len - 7}L${x} ${y + len}L${x + 6} ${y + len - 7}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const arrowLeft = (x, y, len = 24) => `<path d="M${x} ${y}H${x - len}M${x - len + 7} ${y - 6}L${x - len} ${y}L${x - len + 7} ${y + 6}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const cellsOf = h => h.flatMap((row, r) => row.map((v, c) => (v ? [r, c] : null)).filter(Boolean));

  // 위·앞·옆에서 본 모양을 모두 그리는 문항(쌓기나무 그림 + 빈 모눈 3개). 확인학습 1·5번.
  function stackViews(id, no, intro, h, opt) {
    const size = opt.size, iso = isoStack(h, size, 30, 40, id, opt.dark), n = opt.grid, cell = opt.cell, hv = opt.after || h;
    const top = cellsOf(hv).map(([r, c]) => [r + opt.topShift[0], c + opt.topShift[1]]);
    const front = frontView(hv), side = sideView(hv);
    if (iso.count !== opt.cubes || total(h) !== opt.cubes) throw new Error(`확인학습 ${no}번 쌓기나무 수 불일치`);
    const gx = [250, 250 + n * cell + 36, 250 + 2 * (n * cell + 36)];
    const body = answered => iso.svg
      + arrowDown(32, 18, 20) + text(32, 14, "위", 15)
      + text(24, 40 + iso.height - 4, "앞", 15) + text(30 + iso.width + 4, 40 + iso.height - 4, "옆", 15)
      + grid("top", gx[0], 24, n, n, cell, answered ? top : []) + text(gx[0] + n * cell / 2, 24 + n * cell + 22, "위", 15)
      + grid("front", gx[1], 24, n, n, cell, answered ? bottomFills(front, n) : []) + text(gx[1] + n * cell / 2, 24 + n * cell + 22, "앞", 15)
      + grid("side", gx[2], 24, n, n, cell, answered ? bottomFills(side, n) : []) + text(gx[2] + n * cell / 2, 24 + n * cell + 22, "옆", 15);
    const H = Math.max(40 + iso.height + 8, 24 + n * cell + 34);
    const vb = `0 0 ${gx[2] + n * cell + 20} ${Math.ceil(H)}`;
    entries[opt.key || `6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(vb, "쌓기나무로 쌓은 모양과 위·앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 700, id),
      answer: opt.answer,
      answerVisual: svg(vb, "위, 앞, 옆에서 본 모양", body(true), 700),
      solution: opt.solution(front, side),
      contract: "multi-view-drawing"
    };
    return { iso, front, side };
  }
  (function () {
    const h = [[0, 0, 2], [3, 1, 2], [1, 0, 1]];
    stackViews("p1", 1, "왼쪽 그림은 쌓기나무 10개로 만든 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", h,
      { size: 26, grid: 4, cell: 28, cubes: 10, topShift: [1, 0],
        answer: "위에서 본 모양은 뒤쪽 줄 오른쪽 1칸, 가운데 줄 3칸, 앞쪽 줄 양 끝 2칸, 앞에서 본 모양은 왼쪽부터 3칸·1칸·2칸 높이, 옆에서 본 모양은 왼쪽부터 1칸·3칸·2칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("위에서 보면 쌓기나무가 놓인 6칸이 보인다. 뒤쪽 줄은 오른쪽 1칸, 가운데 줄은 3칸 모두, 앞쪽 줄은 양 끝 2칸이다.")
          + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${f.join("개, ")}개이다.`)
          + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 쌓기나무는 ${s.join("개, ")}개이다.`) });
  })();
  (function () {
    const h = [[1, 1, 0], [1, 3, 1], [1, 2, 0]];
    stackViews("p5", 5, "오른쪽 그림은 쌓기나무 10개를 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라. (단, 바닥에 닿는 면의 개수는 7개다.)", h,
      { size: 26, grid: 5, cell: 24, cubes: 10, topShift: [1, 1],
        answer: "위에서 본 모양은 7칸, 앞에서 본 모양은 왼쪽부터 1칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 2칸·3칸·1칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("바닥에 닿는 면이 7개이므로 쌓기나무가 놓인 자리는 7칸이고, 위에서 보면 7칸이 보인다.")
          + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${f.join("개, ")}개이다.`)
          + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 ${s.join("개, ")}개이다.`) });
  })();

  // 확인학습 15번: 쌓기나무로 쌓은 모양과 1층 모양을 보고 2층·3층 모양을 그린다.
  (function () {
    const h = [[3, 2, 1], [0, 1, 0]];
    const layer = k => cellsOf(h.map(row => row.map(v => (v >= k ? 1 : 0))));
    if (total(h) !== 7 || layer(1).length !== 4 || layer(2).length !== 2 || layer(3).length !== 1) throw new Error("확인학습 15번 계산 불일치");
    const iso = isoStack(h, 28, 30, 30, "iso15"), cell = 34, gx = [250, 380, 510], gy = 56;
    const body = answered => iso.svg + text(24, 30 + iso.height - 4, "앞", 15)
      + [["l1", "1층", layer(1)], ["l2", "2층", answered ? layer(2) : []], ["l3", "3층", answered ? layer(3) : []]].map(([name, lab, cells], i) =>
        text(gx[i] + 1.5 * cell, gy - 12, lab, 15) + grid(name, gx[i], gy, 3, 2, cell, cells) + arrowUp(gx[i] + 1.5 * cell, gy + 2 * cell + 34, 20) + text(gx[i] + 1.5 * cell, gy + 2 * cell + 52, "앞", 15)).join("");
    const vb = `0 0 640 ${Math.ceil(Math.max(30 + iso.height + 8, gy + 2 * cell + 62))}`;
    entries["6-2s-u3-practice-15-original"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양과 1층 모양을 보고 2층과 3층 모양을 각각 그려라.")
        + svg(vb, "쌓기나무로 쌓은 모양, 1층 모양과 2층·3층 모양을 그릴 빈 모눈", body(false), 640, "p15"),
      answer: "2층은 뒤쪽 줄 왼쪽 2칸, 3층은 뒤쪽 줄 맨 왼쪽 1칸 (정답 그림 참고)",
      answerVisual: svg(vb, "2층과 3층 모양", body(true), 640),
      solution: P("1층 모양은 뒤쪽 줄에 3칸, 앞쪽 줄 가운데에 1칸이다. 뒤쪽 줄의 쌓기나무는 왼쪽부터 3개, 2개, 1개 쌓여 있다.")
        + P("2층에는 쌓기나무가 2개 이상 쌓인 칸, 곧 뒤쪽 줄 왼쪽 2칸이 있고, 3층에는 3개 쌓인 맨 왼쪽 1칸만 있다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 18번: 쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[2, 1], [0, 1], [3, 1]];
    const front = frontView(h), side = sideView(h);
    if (total(h) !== 8 || front.join() !== "3,1" || side.join() !== "3,1,2") throw new Error("확인학습 18번 계산 불일치");
    const iso = isoStack(h, 28, 40, 40, "iso18");
    const topX = 250, topY = 46, tc = 24, fx = 380, sx = 500, gy = 44, gc = 30;
    const body = answered => iso.svg + arrowDown(34, 22, 18) + text(34, 16, "위", 15) + text(24, 40 + iso.height - 4, "앞", 15) + text(40 + iso.width + 8, 40 + iso.height - 4, "옆", 15)
      + topShape("top", topX, topY, cellsOf(h).map(([r, c]) => [r, c]), tc, "#d9d9d9") + text(topX + tc, topY - 12, "위", 15)
      + arrowUp(topX + tc, topY + 3 * tc + 36, 20) + text(topX + tc, topY + 3 * tc + 52, "앞", 15)
      + arrowLeft(topX + 2 * tc + 36, topY + 1.5 * tc, 20) + text(topX + 2 * tc + 48, topY + 1.5 * tc + 5, "옆", 15)
      + grid("front", fx, gy, 2, 3, gc, answered ? bottomFills(front, 3) : []) + text(fx + gc, gy + 3 * gc + 22, "앞", 15)
      + grid("side", sx, gy, 3, 3, gc, answered ? bottomFills(side, 3) : []) + text(sx + 1.5 * gc, gy + 3 * gc + 22, "옆", 15);
    const vb = `0 0 640 ${Math.ceil(Math.max(40 + iso.height + 8, topY + 3 * tc + 62))}`;
    entries["6-2s-u3-practice-18-original"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 앞, 옆에서 본 모양을 각각 그려라.")
        + svg(vb, "쌓기나무로 쌓은 모양, 위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p18"),
      answer: "앞에서 본 모양은 왼쪽부터 3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·1칸·2칸 높이 (정답 그림 참고)",
      answerVisual: svg(vb, "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("위에서 본 모양의 칸마다 쌓기나무 수를 구하면 뒤쪽 줄은 2개, 1개, 가운데 줄은 오른쪽 1개, 앞쪽 줄은 3개, 1개이다.")
        + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${front.join("개, ")}개이다.`)
        + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 ${side.join("개, ")}개이다.`),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 43·45번: 직육면체 모양으로 쌓은 쌓기나무에서 한 면·두 면이 색칠된 개수(바닥면 포함).
  const cuboidPaint = (a, b, c) => {
    const faces = [];
    for (let x = 0; x < a; x += 1) for (let y = 0; y < b; y += 1) for (let z = 0; z < c; z += 1) faces.push((x === 0) + (x === a - 1) + (y === 0) + (y === b - 1) + (z === 0) + (z === c - 1));
    return n => faces.filter(f => f === n).length;
  };
  (function () {
    const n = cuboidPaint(4, 2, 3);
    if (n(1) !== 4 || n(2) !== 12 || n(3) !== 8 || n(0) !== 0) throw new Error("확인학습 43번 계산 불일치");
    entries["6-2s-u3-practice-43-original"] = {
      prompt: P("다음 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 부분이 한 면과 두 면인 쌓기나무의 개수를 각각 구하여라.")
        + svg("0 0 260 190", "가로 4개, 세로 2개, 높이 3개로 쌓은 직육면체", gridCube(4, 2, 3, 24, 30, 6, "g43"), 260, "p43"),
      answer: "한 면 4개, 두 면 12개",
      solution: P("가로 4개, 세로 2개, 높이 3개이다. 한 면만 칠해진 것은 각 면의 가장자리를 뺀 안쪽 칸인데, 앞·뒤 면에서 (4−2)×(3−2) = 2개씩 모두 4개이고 나머지 면은 0개이다.")
        + P("두 면이 칠해진 것은 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 가로 모서리 4개에서 (4−2)×4 = 8개, 높이 모서리 4개에서 (3−2)×4 = 4개, 세로 모서리는 (2−2)×4 = 0개이므로 8+4 = 12개이다."),
      contract: "ordered-pair"
    };
    const m = cuboidPaint(5, 3, 3);
    if (m(1) !== 14 || m(2) !== 20 || m(3) !== 8) throw new Error("확인학습 45번 계산 불일치");
    entries["6-2s-u3-practice-45-original"] = {
      prompt: P("쌓기나무 45개로 다음과 같은 직육면체 모양을 만든 후, 바닥면을 포함한 모든 겉면에 색을 칠하였다. 한 면과 두 면이 색칠된 쌓기나무는 각각 몇 개인가?")
        + svg("0 0 300 200", "가로 5개, 세로 3개, 높이 3개로 쌓은 직육면체", gridCube(5, 3, 3, 22, 24, 6, "g45"), 300, "p45"),
      answer: "한 면 14개, 두 면 20개",
      solution: P("가로 5개, 세로 3개, 높이 3개이므로 5×3×3 = 45개이다. 한 면만 칠해진 것은 각 면의 가장자리를 뺀 안쪽 칸이다. 위·아래 면은 (5−2)×(3−2) = 3개씩, 앞·뒤 면은 (5−2)×(3−2) = 3개씩, 양옆 면은 (3−2)×(3−2) = 1개씩이므로 3×2+3×2+1×2 = 14개이다.")
        + P("두 면이 칠해진 것은 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 가로 모서리 4개에서 (5−2)×4 = 12개, 세로 모서리 4개에서 (3−2)×4 = 4개, 높이 모서리 4개에서 (3−2)×4 = 4개이므로 12+4+4 = 20개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 46·47번: 쌓기나무 모양에서 색칠된 면의 수가 같은 쌓기나무의 개수 표(바닥면 포함).
  function paintTableItem(no, id, intro, h, size, ox, answerFreq, label, solution, key) {
    const { freq } = paintFaces(h, true), iso = isoStack(h, size, ox, 16, id);
    if (freq.join() !== answerFreq.join() || iso.count !== total(h)) throw new Error(`확인학습 ${no}번 계산 불일치`);
    const tx = 20 + iso.width + ox + 40, W = Math.max(640, tx + 6 * 52 + 12), ty = 40 + iso.height / 2 - 40;
    const body = answered => iso.svg + faceTable("table", tx, ty, 52, 38, answered ? freq : null);
    const vb = `0 0 ${W} ${Math.ceil(iso.height + 40)}`;
    entries[key || `6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(vb, label, body(false), W, id),
      answer: freq.join(", "),
      answerVisual: svg(vb, "색칠된 면의 수별 쌓기나무 개수", body(true), W),
      solution: solution(freq),
      contract: "table"
    };
  }
  paintTableItem(46, "p46", "오른쪽 그림과 같이 13개의 쌓기나무를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[4, 2], [3, 2], [0, 2]], 26, 20, [0, 0, 4, 5, 3, 1], "쌓기나무 13개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("층별로 세면 1층 5개, 2층 5개, 3층 2개, 4층 1개로 모두 13개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다. 1층은 3, 3, 3, 2, 4면, 2층은 2, 2, 3, 2, 4면, 3층은 3, 4면, 4층은 5면이다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));
  paintTableItem(47, "p47", "다음 그림과 같이 쌓기나무를 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]], 20, 30, [1, 9, 4, 16, 4, 1], "5×5, 3×3, 1개 모양으로 쌓은 쌓기나무와 색칠된 면의 수별 개수를 쓰는 표",
    f => P("1층은 5×5 = 25개, 2층은 3×3 = 9개, 3층은 1개로 모두 35개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));


  /* ===== 본책(개념탐구·예제) 2차 해제: 평면으로 자른 쌓기나무, 구멍 뚫기, 네 방향에서 본 모양 ===== */
  const cutCells = (dims, P3) => {
    const [a, b, c] = P3, sub = (u, v) => u.map((x, i) => x - v[i]);
    const u = sub(b, a), v = sub(c, a), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const f = p => n[0] * (p[0] - a[0]) + n[1] * (p[1] - a[1]) + n[2] * (p[2] - a[2]);
    const cells = [];
    for (let x = 0; x < dims[0]; x += 1) for (let y = 0; y < dims[1]; y += 1) for (let z = 0; z < dims[2]; z += 1) {
      let mn = Infinity, mx = -Infinity;
      for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) { const val = f([x + dx, y + dy, z + dz]); mn = Math.min(mn, val); mx = Math.max(mx, val); }
      if (mn < 0 && mx > 0) cells.push([x, y, z]);
    }
    return { cells, n, a };
  };
  // 비스듬히 본 직육면체(앞면 a×h, 윗면 a×b, 오른쪽 면 b×h). 점 (x,y,z): x 오른쪽, y 뒤쪽, z 위쪽.
  const oblique = (ox, oy, s, dx, dy) => (x, y, z) => [ox + s * x + dx * y, oy - s * z - dy * y];
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.6"${extra}/>`;
  const seg = (p, q, dash = false, w = 2) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="${INK}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ""} fill="none"/>`;
  function obliqueBox(P3d, a, b, h, tag) {
    let s = poly([P3d(0, 0, h), P3d(a, 0, h), P3d(a, b, h), P3d(0, b, h)], "#fff") + poly([P3d(a, 0, 0), P3d(a, b, 0), P3d(a, b, h), P3d(a, 0, h)], "#e6e6e6") + poly([P3d(0, 0, 0), P3d(a, 0, 0), P3d(a, 0, h), P3d(0, 0, h)], "#fff");
    const thin = (p, q) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#555" stroke-width="1" fill="none"/>`;
    for (let i = 1; i < a; i += 1) s += thin(P3d(i, 0, 0), P3d(i, 0, h)) + thin(P3d(i, 0, h), P3d(i, b, h));
    for (let k = 1; k < h; k += 1) s += thin(P3d(0, 0, k), P3d(a, 0, k)) + thin(P3d(a, 0, k), P3d(a, b, k));
    for (let j = 1; j < b; j += 1) s += thin(P3d(0, j, h), P3d(a, j, h)) + thin(P3d(a, j, 0), P3d(a, j, h));
    return s;
  }
  const dot = (tag, p, label, lx, ly) => `<circle data-pt="${tag}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="${INK}"/>` + text(p[0] + lx, p[1] + ly, label, 16);
  const circled = n => "①②③④⑤⑥⑦⑧⑨"[n - 1];

  // 개념탐구 4: 쌓기나무 8개 정육면체를 삼각형 평면으로 자른 예와, 3×2×2 직육면체에서 A·B·C 를 지나는 평면.
  (function () {
    const small = cutCells([2, 2, 2], [[0, 0, 2], [2, 2, 2], [2, 0, 0]]), big = cutCells([3, 2, 2], [[0, 0, 2], [3, 2, 2], [3, 0, 0]]);
    const perLayer = (r, d) => Array.from({ length: d }, (_, k) => r.cells.filter(c => c[2] === k).length);
    if (small.cells.length !== 4 || perLayer(small, 2).join() !== "1,3" || big.cells.length !== 7 || perLayer(big, 2).join() !== "2,5") throw new Error("3단원 개념탐구 4 계산 불일치");
    // 작은 그림(예시)
    const ps = oblique(20, 130, 40, 20, 16);
    const exCube = obliqueBox(ps, 2, 2, 2, "ex") + seg(ps(0, 0, 2), ps(2, 2, 2), false, 2.4) + seg(ps(0, 0, 2), ps(2, 0, 0), false, 2.4) + seg(ps(2, 2, 2), ps(2, 0, 0), false, 2.4);
    // 층별 위에서 본 모양: 해당 층의 아래·위 경계에서 평면이 지나는 선을 그린다.
    const traceLines = (res, layer, ox, oy, cell, dimX, dimY) => {
      const { n, a } = res; let out = "";
      for (const z of [layer, layer + 1]) {
        const pts = [], kk = n[0] * (0 - a[0]) + n[2] * (z - a[2]);
        // n0*(x-a0)+n1*(y-a1)+n2*(z-a2)=0 → y = a1 - (n0*(x-a0)+n2*(z-a2))/n1
        const yAt = x => a[1] - (n[0] * (x - a[0]) + n[2] * (z - a[2])) / n[1];
        for (const x of [0, dimX]) { const y = yAt(x); if (y >= -1e-9 && y <= dimY + 1e-9) pts.push([x, y]); }
        for (const y of [0, dimY]) { const x = a[0] + (-n[1] * (y - a[1]) - n[2] * (z - a[2])) / n[0]; if (x >= -1e-9 && x <= dimX + 1e-9) pts.push([x, y]); }
        const uniq = pts.filter((q, i) => pts.findIndex(r => Math.abs(r[0] - q[0]) < 1e-6 && Math.abs(r[1] - q[1]) < 1e-6) === i);
        if (uniq.length >= 2) out += seg([ox + uniq[0][0] * cell, oy + (dimY - uniq[0][1]) * cell], [ox + uniq[1][0] * cell, oy + (dimY - uniq[1][1]) * cell], false, 1.8);
      }
      return out;
    };
    const layerPanel = (res, layer, ox, oy, mark) => {
      let g = "";
      for (let x = 0; x < 2; x += 1) for (let y = 0; y < 2; y += 1) g += `<rect x="${ox + x * 40}" y="${oy + (1 - y) * 40}" width="40" height="40" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`;
      g += traceLines(res, layer, ox, oy, 40, 2, 2);
      let k = mark;
      res.cells.filter(c => c[2] === layer).forEach(c => { g += text(ox + c[0] * 40 + 20, oy + (1 - c[1]) * 40 + 26, circled(k), 15); k += 1; });
      return g;
    };
    const pb = oblique(360, 200, 56, 28, 22);
    const bigBox = obliqueBox(pb, 3, 2, 2, "big") + seg(pb(0, 0, 2), pb(3, 2, 2), false, 2.4) + seg(pb(0, 0, 2), pb(3, 0, 0), false, 2.4) + seg(pb(3, 2, 2), pb(3, 0, 0), false, 2.4)
      + dot("A", pb(3, 2, 2), "A", 8, -6) + dot("B", pb(0, 0, 2), "B", -16, -2) + dot("C", pb(3, 0, 0), "C", 4, 20);
    const body = exCube
      + text(235, 30, "2층 단면 → 위에서 본 모습", 13) + layerPanel(small, 1, 195, 40, 1) + text(265, 158, "1층 단면 → 위에서 본 모습", 13) + layerPanel(small, 0, 225, 165, 4);
    entries["6-2s-u3-e4-exploration"] = {
      prompt: P("다음은 쌓기나무 8개로 만든 정육면체를 삼각형을 포함한 평면으로 자를 때, 잘린 쌓기나무의 개수를 나타낸 그림이다. 이와 같은 방법으로 오른쪽 그림에서 A, B, C 세 점을 통과하는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?")
        + svg("0 0 640 290", "쌓기나무 8개 정육면체를 삼각형 평면으로 자른 예와, 가로 3·세로 2·높이 2인 쌓기나무 직육면체의 세 점 A, B, C", `<g data-iso="e4x-ex">${body}</g><g data-iso="e4x-big">${bigBox}</g><g data-geo="360,200,56,28,22"></g>`, 640, "e4-exploration"),
      answer: "7개",
      solution: P("직육면체는 가로 3개, 세로 2개, 높이 2개이다. 점 B는 앞면 왼쪽 위, 점 C는 앞면 오른쪽 아래, 점 A는 뒤쪽 오른쪽 위 꼭짓점이다.")
        + P("2층에서 잘린 쌓기나무는 5개이고, 1층에서 잘린 쌓기나무는 2개이다. 따라서 잘린 쌓기나무는 모두 5+2 = 7개이다."),
      contract: "single-value"
    };
  })();

  // 예제 4-1: 4×4×4 정육면체를 가·나·다·라 를 지나는 평면으로 자른다.
  (function () {
    const r = cutCells([4, 4, 4], [[0, 1, 0], [4, 1, 0], [0, 4, 4]]);
    if (r.cells.length !== 24) throw new Error("3단원 예제 4-1 계산 불일치");
    const ox = 330, oy = 30, s = 34, I = (u, v, w) => [ox + s * (u - v), oy + (s / 2) * (u + v) + w * s * 1.25];
    let g = poly([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], "#fff") + poly([I(0, 4, 0), I(4, 4, 0), I(4, 4, 4), I(0, 4, 4)], "#eee") + poly([I(4, 0, 0), I(4, 4, 0), I(4, 4, 4), I(4, 0, 4)], "#d8d8d8");
    const thin = (p, q) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#555" stroke-width="1" fill="none"/>`;
    for (let i = 1; i < 4; i += 1) g += thin(I(i, 0, 0), I(i, 4, 0)) + thin(I(0, i, 0), I(4, i, 0)) + thin(I(i, 4, 0), I(i, 4, 4)) + thin(I(0, 4, i), I(4, 4, i)) + thin(I(4, i, 0), I(4, i, 4)) + thin(I(4, 0, i), I(4, 4, i));
    g += seg(I(0, 1, 0), I(4, 1, 0), false, 2.4) + seg(I(0, 1, 0), I(0, 4, 4), true, 2.2) + seg(I(4, 1, 0), I(4, 4, 4), true, 2.2) + seg(I(0, 4, 4), I(4, 4, 4), true, 2.2)
      + dot("ga", I(0, 1, 0), "가", -22, -4) + dot("na", I(4, 1, 0), "나", 8, 6) + dot("da", I(0, 4, 4), "다", -26, 6) + dot("ra", I(4, 4, 4), "라", 4, 22) + `<g data-geo="330,30,34"></g>`;
    entries["6-2s-u3-e4-example-1"] = {
      prompt: P("오른쪽 그림과 같이 크기가 같은 정육면체 모양의 쌓기나무를 쌓아 입체도형을 만들었다. 작은 정육면체의 꼭짓점 가, 나, 다, 라 네 곳을 지나는 평면으로 잘랐을 때, 잘려진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 640 372", "한 모서리에 쌓기나무 4개씩 쌓은 정육면체와 네 꼭짓점 가, 나, 다, 라", g, 640, "e4-example-1"),
      answer: "24개",
      solution: P("쌓기나무는 한 모서리에 4개씩 쌓았다. 가와 나는 윗면에서 같은 쪽 끝으로부터 한 칸 떨어진 변 위에 있고, 다와 라는 아랫면 모서리의 끝에 있다.")
        + P("자른 면은 왼쪽에서 오른쪽까지 모양이 같으므로 한 줄에서 잘린 쌓기나무를 센다. 한 줄에서 잘린 쌓기나무는 6개이고 줄이 4개이므로 6×4 = 24개이다."),
      contract: "single-value"
    };
  })();

  // 예제 4-3: 5×5×5 정육면체의 색칠한 부분을 반대편까지 모두 뺄 때 남는 쌓기나무.
  (function () {
    const front = [[1, 3], [2, 2], [3, 1]];            // [x, z]  (앞면 칸의 위치)
    const right = [[2, 3], [2, 2], [1, 1], [3, 1]];    // [y(앞→뒤), z]
    const top = [[2, 1], [1, 2], [2, 2], [3, 2]];      // [x, y(앞→뒤)]
    const rem = new Set();
    front.forEach(([x, z]) => { for (let y = 0; y < 5; y += 1) rem.add([x, y, z].join()); });
    right.forEach(([y, z]) => { for (let x = 0; x < 5; x += 1) rem.add([x, y, z].join()); });
    top.forEach(([x, y]) => { for (let z = 0; z < 5; z += 1) rem.add([x, y, z].join()); });
    if (rem.size !== 42 || 125 - rem.size !== 83) throw new Error("3단원 예제 4-3 계산 불일치");
    const s = 40, P3d = oblique(30, 250, s, 20, 16), dark = "#444";
    let g = "";
    const cellFace = (pts, fill, extra) => poly(pts, fill, extra);
    for (let x = 0; x < 5; x += 1) for (let y = 0; y < 5; y += 1) {
      const d = top.some(t => t[0] === x && t[1] === y);
      g += cellFace([P3d(x, y, 5), P3d(x + 1, y, 5), P3d(x + 1, y + 1, 5), P3d(x, y + 1, 5)], d ? dark : "#fff", d ? ` data-dark="top-${x}-${y}"` : "");
    }
    for (let y = 0; y < 5; y += 1) for (let z = 0; z < 5; z += 1) {
      const d = right.some(t => t[0] === y && t[1] === z);
      g += cellFace([P3d(5, y, z), P3d(5, y + 1, z), P3d(5, y + 1, z + 1), P3d(5, y, z + 1)], d ? dark : "#d8d8d8", d ? ` data-dark="right-${y}-${z}"` : "");
    }
    for (let x = 0; x < 5; x += 1) for (let z = 0; z < 5; z += 1) {
      const d = front.some(t => t[0] === x && t[1] === z);
      g += cellFace([P3d(x, 0, z), P3d(x + 1, 0, z), P3d(x + 1, 0, z + 1), P3d(x, 0, z + 1)], d ? dark : "#fff", d ? ` data-dark="front-${x}-${z}"` : "");
    }
    const centers = [...front.map(([x, z]) => ["front", x, z, P3d(x + .5, 0, z + .5)]), ...right.map(([y, z]) => ["right", y, z, P3d(5, y + .5, z + .5)]), ...top.map(([x, y]) => ["top", x, y, P3d(x + .5, y + .5, 5)])];
    g += centers.map(([f, a1, b1, q]) => `<circle data-ctr="${f}-${a1}-${b1}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1" fill="none"/>`).join("");
    g += `<g data-cubeinfo="5x5x5"></g>`;
    entries["6-2s-u3-e4-example-3"] = {
      prompt: P("오른쪽 그림과 같이 크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었다. 색칠한 부분의 쌓기나무를 반대편 끝까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 420 300", "한 모서리에 쌓기나무 5개씩 쌓은 정육면체와 앞면·오른쪽 면·윗면의 색칠한 부분", g, 420, "e4-example-3"),
      answer: "83개",
      solution: P("쌓기나무는 한 모서리에 5개씩이므로 모두 5×5×5 = 125개이다.")
        + P("색칠한 부분을 반대편까지 뺀 쌓기나무는 아래층부터 4개, 15개, 9개, 10개, 4개로 모두 42개이다. 따라서 남아 있는 쌓기나무는 125−42 = 83개이다."),
      contract: "single-value"
    };
  })();

  // 개념탐구 1: 위에서 본 모양(수)에서 앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양을 그린다.
  (function () {
    const h = Array.from({ length: 6 }, () => Array(6).fill(0));
    [[1, 2, 1], [2, 1, 2], [2, 2, 3], [2, 3, 4], [2, 4, 1], [3, 0, 1], [3, 1, 1], [3, 2, 2], [3, 3, 2], [4, 3, 1]].forEach(([r, c, v]) => { h[r][c] = v; });
    const trim = a => { let i = 0, j = a.length; while (i < j && a[i] === 0) i += 1; while (j > i && a[j - 1] === 0) j -= 1; return a.slice(i, j); };
    const frontV = trim(frontView(h)), backV = [...frontV].reverse();
    const rightV = trim(sideView(h)), leftV = [...rightV].reverse();
    if (frontV.join() !== "1,2,3,4,1" || backV.join() !== "1,4,3,2,1" || leftV.join() !== "1,4,2,1" || rightV.join() !== "1,2,4,1") throw new Error("3단원 개념탐구 1 계산 불일치");
    const cells = [];
    h.forEach((row, r) => row.forEach((v, c) => { if (v) cells.push([r, c, v]); }));
    const fills = v => bottomFills(v, 5);
    const body = answered => topShape("top", 60, 40, cells, 28, "#d9d9d9") + text(144, 30, "뒤쪽", 14) + text(144, 232, "앞쪽", 14) + text(30, 132, "왼쪽", 13) + text(262, 132, "오른쪽", 13)
      + grid("view-front", 300, 30, 6, 5, 24, answered ? fills(frontV) : []) + text(372, 175, "앞쪽", 14)
      + grid("view-back", 480, 30, 6, 5, 24, answered ? fills(backV) : []) + text(552, 175, "뒤쪽", 14)
      + grid("view-left", 300, 205, 6, 5, 24, answered ? fills(leftV) : []) + text(372, 350, "왼쪽", 14)
      + grid("view-right", 480, 205, 6, 5, 24, answered ? fills(rightV) : []) + text(552, 350, "오른쪽", 14);
    entries["6-2s-u3-e1-exploration"] = {
      prompt: P("오른쪽 그림은 쌓기나무로 만든 입체도형을 위에서 본 모양을 그린 후, 그 위에 쌓은 쌓기나무의 개수를 적은 것이다. 이 입체도형을 각각 앞쪽, 뒤쪽, 왼쪽, 오른쪽에서 보았을 때의 모양을 그려라.")
        + svg("0 0 640 365", "위에서 본 모양과 앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-exploration"),
      answer: "앞쪽 1·2·3·4·1칸, 뒤쪽 1·4·3·2·1칸, 왼쪽 1·4·2·1칸, 오른쪽 1·2·4·1칸 높이",
      answerVisual: svg("0 0 640 365", "앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양", body(true), 640),
      solution: P("앞쪽에서는 세로줄마다 가장 높은 쌓기나무만 보이므로 왼쪽부터 1, 2, 3, 4, 1개이다. 뒤쪽에서 보면 좌우가 바뀌어 1, 4, 3, 2, 1개이다.")
        + P("오른쪽에서는 앞쪽 가로줄부터 가장 높은 수를 읽으면 1, 2, 4, 1개이고, 왼쪽에서는 뒤쪽 가로줄부터 읽어 1, 4, 2, 1개이다."),
      contract: "multi-view-drawing"
    };
  })();

  /* ===== 3차(2026-12-14, 새 판정 규칙): 위·앞에서 본 모양으로 옆 모양 그리기(확인학습 2·4, 예제 1-2), 앞 모양 경우의 수(6), 계단 모양 칠한 면(44) ===== */
  function sideDrawItem(no, id, intro, topCells, frontH, sideAns, label, solutionText) {
    const n = topCells.length ? 3 : 3;
    const body = answered => topShape("top", 30, 30, topCells, 38, "#fff") + text(87, 172, "(위)", 15)
      + topShape("front", 230, 30, frontH.flatMap((hh, c) => Array.from({ length: hh }, (_, k) => [2 - k, c])), 38, "#fff") + text(287, 172, "(앞)", 15)
      + grid("side", 430, 30, n, 3, 38, answered ? bottomFills(sideAns, 3) : []) + text(487, 172, "(오른쪽 옆)", 15);
    entries[`6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg("0 0 640 190", label, body(false), 640, id),
      answer: `오른쪽 옆에서 본 모양은 왼쪽부터 ${sideAns.join("칸·")}칸 높이 (정답 그림 참고)`,
      answerVisual: svg("0 0 640 190", "오른쪽 옆에서 본 모양", body(true), 640),
      solution: solutionText,
      contract: "multi-view-drawing"
    };
  }
  (function () {
    // 2번
    const top2 = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 2]], h2 = [[0, 2, 1], [3, 2, 1], [0, 0, 1]];
    if (total(h2) !== 10 || frontView(h2).join() !== "3,2,1" || sideView(h2).join() !== "1,3,2") throw new Error("확인학습 2번 계산 불일치");
    sideDrawItem(2, "p2", "쌓기나무 10개로 만든 모양을 위와 앞에서 본 모양이다. 이 모양의 오른쪽 옆에서 본 모양을 그려 보아라.", top2, [3, 2, 1], [1, 3, 2],
      "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈",
      P("앞에서 본 모양의 셋째 세로줄은 높이가 1이므로 그 줄의 세 칸에는 1개씩 3개이고, 첫째 세로줄은 한 칸이므로 3개이다. 남은 10−3−3 = 4개가 둘째 세로줄의 두 칸에 놓이는데 높이가 2이므로 2개씩이다.")
      + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 3개, 2개이다."));
    // 4번
    const top4 = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1]], h4 = [[3, 1, 0], [0, 1, 2], [0, 1, 0]];
    if (frontView(h4).join() !== "3,1,2" || sideView(h4).join() !== "1,2,3") throw new Error("확인학습 4번 계산 불일치");
    sideDrawItem(4, "p4", "아래 그림은 쌓기나무를 쌓아 놓고 위, 앞에서 본 모양을 그려 놓은 것이다. 이 입체도형을 오른쪽 옆에서 본 모양을 그려 보아라.", top4, [3, 1, 2], [1, 2, 3],
      "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈",
      P("앞에서 본 모양의 높이가 왼쪽부터 3, 1, 2이므로 첫째 줄의 한 칸은 3개, 둘째 줄의 세 칸은 1개씩, 셋째 줄의 한 칸은 2개이다.")
      + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 2개, 3개이다."));
    // 예제 1-2 (6-2s-u3-e1-example-2): 11개
    const h12 = [[0, 0, 0, 0], [0, 1, 3, 2], [0, 1, 3, 0], [0, 1, 0, 0]];
    if (total(h12) !== 11 || frontView(h12).join() !== "0,1,3,2" || sideView(h12).join() !== "1,3,3,0") throw new Error("3단원 예제 1-2 계산 불일치");
    const topC = cellsOf(h12), fillsOf = (hh, rows) => bottomFills(hh, rows);
    const body12 = answered => grid("top", 30, 30, 4, 4, 36, topC) + text(102, 192, "위", 15)
      + grid("front", 230, 30, 4, 4, 36, fillsOf([0, 1, 3, 2], 4)) + text(302, 192, "앞", 15)
      + grid("side", 430, 30, 4, 4, 36, answered ? fillsOf([1, 3, 3, 0], 4) : []) + text(502, 192, "옆(오른쪽)", 15);
    entries["6-2s-u3-e1-example-2"] = {
      prompt: P("오른쪽 그림은 쌓기나무 11개로 쌓은 모양을 위와 앞에서 본 모양이다. 이 모양을 오른쪽 옆에서 본 모양을 그려라.")
        + svg("0 0 640 210", "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈", body12(false), 640, "e1-ex2"),
      answer: "오른쪽 옆에서 본 모양은 왼쪽부터 1칸·3칸·3칸·0칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 210", "오른쪽 옆에서 본 모양", body12(true), 640),
      solution: P("앞에서 본 높이가 왼쪽부터 0, 1, 3, 2이다. 첫째 세로줄(위에서 본 모양의 세 칸)은 1개씩 3개, 셋째 세로줄은 한 칸이므로 2개이다. 남은 11−3−2 = 6개가 둘째 세로줄의 두 칸에 놓이는데 높이가 3이므로 3개씩이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 3개, 3개, 0개이므로 왼쪽 첫 칸 1층, 둘째·셋째 칸 3층이고 맨 오른쪽 칸은 비어 있다."),
      contract: "multi-view-drawing"
    };
  })();
  // 확인학습 6번: 앞에서 본 모양의 가짓수
  (function () {
    let count = 0;
    for (const a of [1, 2, 3]) for (const b of [1, 2, 3]) for (const c of [1, 2, 3]) if (Math.max(a, b, c) === 3) count += 1;
    if (count !== 19) throw new Error("확인학습 6번 계산 불일치");
    const body = topShape("top", 30, 60, [[0, 0], [0, 1], [0, 2]], 38, "#d9d9d9") + text(87, 130, "위", 16)
      + topShape("side", 230, 20, [[0, 0], [1, 0], [2, 0]], 38, "#d9d9d9") + text(249, 160, "옆", 16);
    entries["6-2s-u3-practice-6-original"] = {
      prompt: P("위에서 본 모양과 옆에서 본 모양이 다음과 같은 입체도형이 있다. 입체도형의 앞에서 본 모양이 될 수 있는 그림은 모두 몇 가지인가?")
        + svg("0 0 360 175", "가로 3칸 한 줄로 이루어진 위에서 본 모양과 세로 3칸으로 이루어진 옆에서 본 모양", body, 360, "p6"),
      answer: "19가지",
      solution: P("위에서 본 모양이 가로 한 줄 3칸이므로 앞에서 본 모양은 세로줄 3개이고, 옆에서 본 높이가 3칸이므로 줄마다 높이는 1, 2, 3 중 하나이며 가장 높은 줄은 3이다.")
        + P("줄마다 높이를 정하는 방법은 3×3×3 = 27가지이고, 이 중 높이 3인 줄이 하나도 없는 경우는 2×2×2 = 8가지이다. 따라서 27−8 = 19가지이다."),
      contract: "single-value"
    };
  })();
  // 확인학습 44번: 계단 모양에서 바닥 면을 뺀 겉면을 색칠할 때 세 면·두 면 색칠된 쌓기나무 수의 차
  (function () {
    const h = [[5, 4, 3, 2, 1]], { faces } = paintFaces(h, false);
    const f3 = faces.filter(x => x.n === 3).length, f2 = faces.filter(x => x.n === 2).length;
    // paintFaces 는 앞·뒤 면(행 방향 이웃 없음)을 이웃 높이 0 으로 보므로 두 면이 항상 더해진다.
    if (f3 !== 4 || f2 !== 6) throw new Error("확인학습 44번 계산 불일치");
    const iso = isoStack(h, 36, 20, 16, "p44");
    entries["6-2s-u3-practice-44-original"] = {
      prompt: P("오른쪽과 같은 모양의 바닥에 있는 면을 제외한 겉면에 색칠을 하였다. 세 면에 색이 칠해진 쌓기나무의 수와 두 면에 색이 칠해진 쌓기나무의 수의 차는 몇 개인가?(단, 바닥에 닿은 면의 개수는 5개다.)")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 30)}`, "쌓기나무를 높이 5, 4, 3, 2, 1로 한 줄 계단 모양으로 쌓은 모양", iso.svg, 360, "p44"),
      answer: "2개",
      solution: P("쌓기나무는 한 줄로 5, 4, 3, 2, 1개씩 쌓았고 바닥에 닿은 면은 칠하지 않는다. 앞·뒤 면은 모든 쌓기나무가 칠해진다.")
        + P("첫째 줄의 아래 4개는 왼쪽 옆면이 더해져 세 면이 칠해지므로 세 면이 칠해진 것은 4개이다. 둘째 줄의 아래 3개, 셋째 줄의 아래 2개, 넷째 줄의 아래 1개는 앞·뒤 면만 칠해지므로 두 면이 칠해진 것은 3+2+1 = 6개이다.")
        + P("두 면과 세 면이 칠해진 쌓기나무 수의 차는 6−4 = 2개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 40번: 12cm 정육면체를 2cm×3cm×4cm 직육면체로 자를 때 0면·1면 칠해진 개수의 차
  (function () {
    const a = 12 / 2, b = 12 / 3, c = 12 / 4;
    const zero = (a - 2) * (b - 2) * (c - 2), one = 2 * ((a - 2) * (b - 2) + (a - 2) * (c - 2) + (b - 2) * (c - 2));
    if (zero !== 8 || one !== 28) throw new Error("확인학습 40번 계산 불일치");
    entries["6-2s-u3-practice-40-original"] = {
      prompt: P("한 모서리가 12cm인 정육면체 모양의 나무의 겉면을 색칠한 후 각 모서리를 가로로 2cm, 세로로 3cm, 높이로 4cm씩 잘랐다. 만들어진 작은 직육면체에서 어느 면에도 색칠되지 않은 직육면체의 개수와 한 면에만 색칠되어 있는 직육면체의 개수의 차를 구하여라."),
      answer: "20개",
      solution: P("가로는 12÷2 = 6개, 세로는 12÷3 = 4개, 높이는 12÷4 = 3개로 잘리므로 작은 직육면체는 모두 6×4×3 = 72개이다.")
        + P("어느 면에도 색칠되지 않은 것은 겉에 닿지 않는 안쪽 부분으로 (6−2)×(4−2)×(3−2) = 8개이다.")
        + P("한 면에만 색칠된 것은 각 면의 가장자리를 뺀 안쪽 칸이다. 앞·뒤 면은 (6−2)×(3−2) = 4개씩, 위·아래 면은 (6−2)×(4−2) = 8개씩, 양옆 면은 (4−2)×(3−2) = 2개씩이므로 4×2+8×2+2×2 = 28개이다.")
        + P("두 개수의 차는 28−8 = 20개이다."),
      contract: "single-value"
    };
  })();


  /* ===== 2026-12-14 4차: 그림 다시 판독(규칙: 지문 조건 + 인쇄 그림으로 구조가 하나로 정해지는 문항) ===== */
  // 임의 좌표(소수 가능)의 쌓기나무 목록을 등각으로 그린다. 좌표: x 오른쪽 아래, y 뒤쪽(오른쪽 위), z 위. data-iso 는 isoStack 과 같은 규약.
  function isoFree(cubes, size, ox, oy, tag, R, C, maxH, board) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const sorted = cubes.slice().sort((a, b) => a.z - b.z || b.y - a.y || a.x - b.x);
    let body = board ? `<polygon points="${face(board)}" fill="#f4f4f4" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>` : "";
    body += sorted.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="#fff"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="#d4d4d4"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="#ececec"/></g>`).join("");
    return { svg: `<g data-iso="${tag}" data-rows="${R}" data-cols="${C}" data-size="${size}" data-ox="${ox}" data-base="${baseY.toFixed(2)}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }
  const stairH = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => Math.max(0, n - r - c)));
  // 모서리를 위로 둔 계단(위층부터 1, 3, 6, 10, …개). 높이 N-(x+y). 책 그림은 위쪽 몇 층만 그린 것이다.
  const stairFaces = (n, bottom) => paintFaces(stairH(n), bottom);

  // 확인학습 53번: 가운데 맞춤 피라미드(1×1, 2×2, 3×3, …) 5층에서 한 면도 칠해지지 않은 쌓기나무
  (function () {
    const layers = k => Array.from({ length: k * k }, (_, i) => ({ x: (3 - k) / 2 + (i % k), y: (3 - k) / 2 + Math.floor(i / k), z: 3 - k }));
    const cubes = [1, 2, 3].flatMap(layers);
    const iso = isoFree(cubes, 40, 44, 24, "p53", 3, 3, 3, [[-0.55, -0.55, 0], [3.55, -0.55, 0], [3.55, 3.55, 0], [-0.55, 3.55, 0]]);
    let n0 = 0;
    for (let k = 1; k <= 5; k += 1) n0 += Math.max(0, k - 2) ** 2;
    if (n0 !== 14 || iso.count !== 14) throw new Error("확인학습 53번 계산 불일치");
    const vb = `0 0 ${Math.ceil(iso.width + 90)} ${Math.ceil(iso.height + 80)}`;
    entries["6-2s-u3-practice-53-original"] = {
      prompt: P("오른쪽 그림과 같은 방법으로 판 위에 정육면체 모양의 쌓기나무를 5층까지 쌓은 후 판에 닿는 부분을 제외한 모든 겉면에 파란색 페인트를 칠하였다. 한 면도 파란색 페인트가 칠해지지 않은 쌓기나무는 몇 개인가?")
        + svg(vb, "판 위에 쌓기나무를 위에서부터 1개, 2×2개, 3×3개로 가운데를 맞추어 쌓은 모양", iso.svg, 340, "p53"),
      answer: "14개",
      solution: P("위층부터 1×1, 2×2, 3×3, 4×4, 5×5개로 각 층은 아래층의 가운데에 놓인다.")
        + P("한 면도 칠해지지 않으려면 위·아래·옆이 모두 다른 쌓기나무나 판에 닿아 있어야 한다. 각 층의 가장자리 쌓기나무는 옆면이 드러나므로, 가장자리를 뺀 안쪽 쌓기나무만 해당한다.")
        + P("각 층의 안쪽은 1층(1×1)과 2층(2×2)은 0개, 3층 1×1 = 1개, 4층 2×2 = 4개, 5층 3×3 = 9개이다. 따라서 1+4+9 = 14개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 54번: 모서리를 위로 둔 계단 10층, 한 면 3mL, 바닥면 제외 → 0.825L
  (function () {
    const f10 = stairFaces(10, false), total10 = f10.faces.length, painted = f10.faces.reduce((a, b) => a + b.n, 0);
    if (total10 !== 220 || painted !== 275) throw new Error("확인학습 54번 계산 불일치");
    const h = stairH(4), iso = isoStack(h, 36, 24, 20, "p54");
    if (iso.count !== 20) throw new Error("확인학습 54번 그림 쌓기나무 수 불일치");
    entries["6-2s-u3-practice-54-original"] = {
      prompt: P("오른쪽 그림과 같은 방법으로 쌓기나무를 10층까지 쌓은 후 모든 겉면에 페인트를 칠하였다. 쌓기나무의 한 면을 칠하는데 3mL의 페인트가 사용된다면 페인트는 모두 몇 L 필요한가? (단, 바닥에 닿은 면은 칠하지 않는다.)")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 위에서부터 1개, 3개, 6개, 10개로 계단 모양으로 쌓은 그림", iso.svg, 320, "p54"),
      answer: "0.825L",
      solution: P("층마다 쌓기나무는 위에서부터 1, 3, 6, 10, …개이고, 위에서 내려다보면 계단의 칸이 10층까지 1+2+3+…+10 = 55칸이다.")
        + P("비스듬한 계단 겉면은 위·앞·옆에서 보이는 면이 각각 55개이고, 뒤쪽 세로 벽 두 개의 겉면이 각각 55개이다. 바닥에 닿는 면은 칠하지 않으므로 칠하는 면은 모두 55×5 = 275개이다.")
        + P("페인트는 275×3 = 825mL 필요하고, 825mL = 0.825L이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 41번: 56개(=1+3+6+10+15+21) 계단, 바닥면 포함 모든 겉면 → 3면 칠해진 쌓기나무
  (function () {
    const h = stairH(6), pf = paintFaces(h, true);
    if (pf.faces.length !== 56 || pf.freq[3] !== 7) throw new Error("확인학습 41번 계산 불일치");
    const iso = isoStack(h, 30, 24, 20, "p41");
    entries["6-2s-u3-practice-41-original"] = {
      prompt: P("오른쪽 그림과 같이 56개의 쌓기나무를 쌓고 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 3개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무 56개를 위에서부터 1개, 3개, 6개, …로 6층 계단 모양으로 쌓은 그림", iso.svg, 340, "p41"),
      answer: "7개",
      solution: P("위층부터 1, 3, 6, 10, 15, 21개로 6층이면 모두 56개이다. 바닥면도 칠한다.")
        + P("비스듬한 계단 겉면의 쌓기나무는 위·앞·옆 세 면이 칠해지지만, 뒤쪽 벽에 닿은 것은 한 면이 더 칠해지고 바닥에 닿은 것도 한 면이 더 칠해진다. 뒤쪽 벽에도 바닥에도 닿지 않은 계단 겉면의 쌓기나무는 6개이다.")
        + P("맨 아래 뒤쪽 모서리의 쌓기나무는 바닥과 뒤쪽 벽 두 면으로 세 면이 칠해진다. 따라서 6+1 = 7개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 30번: 8층 계단에서 위·앞·옆 어느 방향에서도 보이지 않는 쌓기나무
  (function () {
    const n = 8, h = stairH(n), all = total(h);
    const visible = new Set();
    for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) for (let z = 0; z < h[r][c]; z += 1) {
      const dist = r + c + z; if (dist === n - 1) visible.add(`${r},${c},${z}`);
    }
    if (all !== 120 || visible.size !== 36 || all - visible.size !== 84) throw new Error("확인학습 30번 계산 불일치");
    const iso = isoStack(stairH(4), 30, 20, 20, "p30");
    const size = 30, d = size / 2, hh = Math.sqrt(3) * size / 2, baseY = 20 + 4 * d + 4 * size;
    const labels = [[8, 3, 0], [7, 2, 1], [6, 1, 2], [5, 0, 3]].map(([k, z, c]) => {
      // 그 층의 오른쪽 끝 쌓기나무(열 c, 맨 뒤 줄이 아닌 r=0 기준 열)의 오른쪽 면 가운데에서 선을 긋는다.
      const x = 20 + (c + 1 + 3.5) * hh, y = baseY + (c + 1 - 3.5) * d - (z + 0.5) * size;
      const x2 = 20 + 8 * hh + 22;
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}H${x2.toFixed(1)}" stroke="${INK}" stroke-width="1.2" fill="none"/>` + text(x2 + 22, y + 5, `${k}층`, 15);
    }).join("");
    const labW = Math.ceil(20 + 8 * hh + 22 + 50);
    entries["6-2s-u3-practice-30-original"] = {
      prompt: P("오른쪽 그림과 같은 규칙으로 쌓기나무를 8층까지 쌓았다. 위, 앞, 옆의 세 방향에서 보았을 때 어느 방향에서도 보이지 않는 쌓기나무는 모두 몇 개인지 구해 보아라.")
        + svg(`0 0 ${labW} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 위에서부터 1개, 3개, 6개, 10개로 계단 모양으로 쌓은 그림(8층, 7층, 6층, 5층)", iso.svg + labels, 380, "p30"),
      answer: "84개",
      solution: P("층마다 쌓기나무는 위에서부터 1, 3, 6, 10, 15, 21, 28, 36개이므로 8층이면 모두 120개이다.")
        + P("위, 앞, 옆에서 보이는 쌓기나무는 비스듬한 계단 겉면에 있는 쌓기나무로, 세 방향에서 똑같이 1+2+3+…+8 = 36개이다.")
        + P("어느 방향에서도 보이지 않는 쌓기나무는 120−36 = 84개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 39번: 5×5×5 정육면체 겉면 칠 → 두 면이 칠해진 쌓기나무
  (function () {
    const pc = paintCounts(5, 5, 5);
    if (pc.two !== 36) throw new Error("확인학습 39번 계산 불일치");
    entries["6-2s-u3-practice-39-original"] = {
      prompt: P("오른쪽과 같은 정육면체 모양의 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 2개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 260 210", "한 모서리에 쌓기나무 5개씩 쌓은 정육면체", gridCube(5, 5, 5, 20, 20, 6, "g39"), 260, "p39"),
      answer: "36개",
      solution: P("한 모서리에 쌓기나무가 5개씩이다. 두 면이 칠해진 쌓기나무는 모서리에서 양 끝의 꼭짓점 쌓기나무를 뺀 가운데 쌓기나무이다.")
        + P("한 모서리에 5−2 = 3개씩이고 정육면체의 모서리는 12개이므로 3×12 = 36개이다."),
      contract: "single-value"
    };
  })();

  /* ===== 6차(2026-12-15): 사용자가 원본을 직접 보고 정한 읽기·수치로 여는 확인학습 17문항 ===== */
  // 칸 격자(위·앞·옆에서 본 모양 공용). filled: [r, c, v?]. dash 이면 빈 칸을 점선으로 그린다.
  function cellGrid(name, x, y, cols, rows, cell, filled, opt = {}) {
    const fill = opt.fill || "#fff", key = new Set(filled.map(([r, c]) => `${r},${c}`)), map = new Map(filled.map(([r, c, v]) => [`${r},${c}`, v]));
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
      const on = key.has(`${r},${c}`), v = map.get(`${r},${c}`);
      if (!on && !opt.dash) continue;
      s += `<rect data-g="${name}" data-r="${r}" data-c="${c}"${on ? ' data-f="1"' : ""}${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${on ? fill : "#fff"}" stroke="${on ? INK : "#777"}" stroke-width="${on ? 1.8 : 1}"${on ? "" : ' stroke-dasharray="3 3"'}/>`;
      if (on && v != null) s += text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, Math.round(cell * 0.55));
    }
    return s;
  }
  const heightCells = (h, base = 0) => h.flatMap((row, r) => row.map((v, c) => (v > base ? [r, c, v] : null)).filter(Boolean));
  const ringed = (x, y, s, tag = "", r = 12, size = 14) => `<circle${tag ? ` data-lab="${tag}"` : ""} cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + text(x, y + 5, s, size);
  const roundBox = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  const grids3 = h => ({ front: frontView(h), side: sideView(h) });
  const heightsGrid = (cells, rows, cols, values) => { const h = Array.from({ length: rows }, () => Array(cols).fill(0)); cells.forEach(([r, c], i) => { h[r][c] = values[i]; }); return h; };
  // 위·앞·(오른쪽 옆)에서 본 모양에서 쌓기나무 개수의 가능한 값을 모두 구한다. 칸 값은 1..maxH.
  function viewSolutions(topCells, rows, cols, front, side, maxH) {
    const sols = [];
    for (const combo of product(Array.from({ length: maxH }, (_, i) => i + 1), topCells.length)) {
      const h = heightsGrid(topCells, rows, cols, combo);
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) sols.push({ h, n: total(h) });
    }
    return sols;
  }
  // 등각 입체 아래에 놓는 바닥 격자. cells: [x, y](x 오른쪽 아래, y 뒤), drops: 점선을 내릴 꼭짓점 [a, b].
  function isoFloor(iso, size, gapZ, cells, drops, ox, baseY) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, v = (a, b, z = 0) => [ox + (a + b) * hh, baseY + (a - b) * d - z * size];
    const pts = ps => ps.map(p => v(p[0], p[1], -gapZ).map(n => n.toFixed(1)).join(",")).join(" ");
    let s = "";
    cells.forEach(([x, y]) => { s += `<polygon data-fl="1" points="${pts([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]])}" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`; });
    drops.forEach(([a, b]) => { const [x0, y0] = v(a, b, 0), [x1, y1] = v(a, b, -gapZ); s += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}V${y1.toFixed(1)}" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 4" fill="none"/>`; });
    return s;
  }

  // 확인학습 13번: 위에서 본 모양(칸 수는 학생 필기라 비움)과 앞·옆에서 본 모양이 되도록 쌓는 방법
  (function () {
    const topCells = [[0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], front = [2, 1, 3], side = [3, 2, 1];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3);
    if (sols.length !== 2 || sols.some(s => s.h[0][1] !== 1 || s.h[1][0] !== 2 || s.h[2][2] !== 3 || s.h[1][1] !== 1)) throw new Error("확인학습 13번 계산 불일치");
    const c = 34, body = cellGrid("top", 30, 24, 3, 3, c, topCells.map(([r, k]) => [r, k]))
      + cellGrid("front", 190, 24, 3, 3, c, bottomFills(front, 3)) + cellGrid("side", 350, 24, 3, 3, c, bottomFills(side, 3))
      + text(81, 150, "&lt;위&gt;", 14) + text(241, 150, "&lt;앞&gt;", 14) + text(401, 150, "&lt;옆&gt;", 14);
    entries["6-2s-u3-practice-13-original"] = {
      prompt: P("쌓기나무를 쌓아 만든 입체도형을 위, 앞, 오른쪽 옆에서 본 모양이 다음 그림과 같다. 이와 같이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지가 있는가?")
        + svg("0 0 480 165", "위, 앞, 오른쪽 옆에서 본 모양", body, 480, "p13"),
      answer: "2가지",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 3, 2, 1개이다.")
        + P("오른쪽 세로줄은 위에서 본 모양에서 한 칸뿐이므로 그 칸에 3개, 가운데 세로줄은 높이가 1개이므로 세 칸 모두 1개씩이다. 가운뎃줄의 높이가 2개이므로 그 줄의 왼쪽 칸이 2개이다.")
        + P("맨 앞줄 왼쪽 칸은 왼쪽 세로줄의 높이가 2개이므로 1개 또는 2개가 가능하다. 따라서 쌓는 방법은 2가지이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 17번: 위에서 본 모양(수)을 보고 앞과 옆에서 본 모양이 같은 것
  (function () {
    const shapes = [
      ["a", "㉮", [[0, 1, 3], [1, 0, 2], [1, 1, 3], [1, 2, 1], [2, 1, 2]]],
      ["b", "㉯", [[0, 0, 1], [1, 0, 2], [1, 1, 2], [1, 2, 1], [2, 0, 2]]],
      ["c", "㉰", [[0, 1, 1], [1, 0, 2], [1, 1, 2], [2, 0, 3], [2, 1, 3]]]
    ];
    const info = shapes.map(([k, lab, cells]) => { const h = heightsGrid(cells, 3, 3, cells.map(x => x[2])); return { k, lab, cells, ...grids3(h) }; });
    const same = info.filter(s => s.front.join() === s.side.join());
    if (same.length !== 1 || same[0].lab !== "㉯") throw new Error("확인학습 17번 계산 불일치");
    const cs = 34, X = [50, 255, 460], Y = 52;
    let body = "";
    shapes.forEach(([k, lab, cells], i) => {
      const x = X[i];
      body += ringed(x - 24, 30, lab, `p17-${k}`, 12, 15) + `<rect x="${x + 24}" y="14" width="60" height="28" fill="#d9d9d9" stroke="${INK}" stroke-width="1.5"/>` + text(x + 54, 34, "위", 16)
        + cellGrid(`t${k}`, x, Y + 8, 3, 3, cs, cells.map(([r, c, v]) => [r, c, v]), { fill: "#cfcfcf" })
        + `<path d="M${x + 3 * cs + 30} ${Y + 8 + 1.5 * cs}H${x + 3 * cs + 8}M${x + 3 * cs + 15} ${Y + 8 + 1.5 * cs - 5}L${x + 3 * cs + 8} ${Y + 8 + 1.5 * cs}L${x + 3 * cs + 15} ${Y + 8 + 1.5 * cs + 5}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(x + 3 * cs + 46, Y + 8 + 1.5 * cs, "옆", "", 13, 14)
        + `<path d="M${x + 1.5 * cs} ${Y + 8 + 3 * cs + 36}V${Y + 8 + 3 * cs + 8}M${x + 1.5 * cs - 5} ${Y + 8 + 3 * cs + 15}L${x + 1.5 * cs} ${Y + 8 + 3 * cs + 8}L${x + 1.5 * cs + 5} ${Y + 8 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(x + 1.5 * cs, Y + 8 + 3 * cs + 50, "앞", "", 13, 14);
    });
    entries["6-2s-u3-practice-17-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 완성된 모양을 각각 앞과 옆에서 보았을 때 모양이 서로 같은 것의 기호를 써라.")
        + svg("0 0 640 292", "위에서 본 모양에 쌓기나무의 수를 쓴 세 가지 모양 ㉮, ㉯, ㉰", body, 640, "p17"),
      answer: "㉯",
      solution: P(`㉮는 앞에서 보면 왼쪽부터 ${info[0].front.join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[0].side.join("개, ")}개로 서로 다르다.`)
        + P(`㉯는 앞에서 보면 왼쪽부터 ${info[1].front.join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[1].side.join("개, ")}개로 서로 같다.`)
        + P(`㉰는 앞에서 보면 왼쪽부터 ${info[2].front.filter(Boolean).join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[2].side.join("개, ")}개로 서로 다르다. 따라서 모양이 서로 같은 것은 ㉯이다.`),
      contract: "single-value"
    };
  })();

  // 확인학습 19번: 쌓기나무 60개로 같은 모양을 몇 개 만들 수 있는지
  (function () {
    const h = [[0, 3, 2], [2, 2, 1], [0, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽. 위에서 본 마름모의 칸 (i, j) = h[j][i]
    const cells = []; h.forEach((row, r) => row.forEach((v, c) => { if (v) cells.push([c, r, v]); }));
    if (total(h) !== 12 || cells.length !== 6 || 60 / total(h) !== 5) throw new Error("확인학습 19번 계산 불일치");
    const iso = isoStack(h, 40, 24, 20, "p19"), q = 24, tx = 360, ty = 56;
    const P2 = (i, j) => [tx + (i - j) * q, ty + (i + j) * q];
    let dia = "";
    for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) {
      const on = h[j][i] > 0, pts = [P2(i, j), P2(i + 1, j), P2(i + 1, j + 1), P2(i, j + 1)].map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
      dia += `<polygon data-g="dia" data-i="${i}" data-j="${j}"${on ? ' data-f="1"' : ""} points="${pts}" fill="${on ? "#cfcfcf" : "#fff"}" stroke="${on ? INK : "#666"}" stroke-width="${on ? 1.8 : 1.2}"${on ? "" : ' stroke-dasharray="3 3"'} stroke-linejoin="round"/>`;
    }
    const body = iso.svg + roundBox(262, 16, 200, 250) + dia + text(362, 244, "위에서 본 모양", 17);
    entries["6-2s-u3-practice-19-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양과 위에서 본 모양이다. 쌓기나무 60개로 다음과 같은 모양을 모두 몇 개 만들 수 있는지 구해 보아라.")
        + svg(`0 0 480 ${Math.ceil(Math.max(iso.height + 40, 280))}`, "쌓기나무로 쌓은 모양과 위에서 본 모양", body, 480, "p19"),
      answer: "5개",
      solution: P("위에서 본 모양에서 쌓기나무가 놓인 칸은 6칸이다. 칸마다 쌓인 쌓기나무는 3개, 2개, 2개, 2개, 1개, 2개이다.")
        + P("한 모양을 만드는 데 쌓기나무가 3+2+2+2+1+2 = 12개 필요하다. 쌓기나무 60개로 만들 수 있는 모양은 60÷12 = 5개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 23번: 십자(+) 모양 계단, 어느 방향에서도 보이지 않는 쌓기나무
  (function () {
    const arms = k => 10 - k; // k층(아래부터 1)의 팔 길이 = 10-k
    const has = new Set(); for (let k = 1; k <= 10; k += 1) { const L = arms(k); for (let t = -L; t <= L; t += 1) { has.add(`${t},0,${k}`); has.add(`0,${t},${k}`); } }
    let hidden = 0; for (const key of has) { const [x, y, k] = key.split(",").map(Number); if ([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]].every(([a, b, c]) => has.has(`${x + a},${y + b},${k + c}`))) hidden += 1; }
    if (hidden !== 9) throw new Error("확인학습 23번 계산 불일치");
    if (has.size !== [1, 5, 9, 13, 17, 21, 25, 29, 33, 37].reduce((a, b) => a + b, 0)) throw new Error("확인학습 23번 개수 불일치");
    const cubes = []; for (let z = 0; z < 3; z += 1) { const L = 2 - z; for (let t = -L; t <= L; t += 1) { cubes.push({ x: 2 + t, y: 2, z }); if (t !== 0) cubes.push({ x: 2, y: 2 + t, z }); } }
    const size = 34, ox = 20, oy = 10, iso = isoFree(cubes, size, ox, oy, "p23", 5, 5, 3);
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + 5 * d + 3 * size, V = (x, y, z) => [ox + (x + y) * hh, baseY + (x - y) * d - z * size];
    const x2 = ox + 9 * hh + 14;
    const labels = [[10, 2, 0], [9, 1, 1], [8, 0, 2]].map(([n, z, arm]) => { const [x, y] = V(3 + (2 - z), 2.5, z + 0.5); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}H${x2.toFixed(1)}" stroke="${INK}" stroke-width="1.3" fill="none"/>` + `<text data-lay="${n}" x="${(x2 + 22).toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="17" text-anchor="middle" fill="${INK}" font-family="inherit">${n}층</text>`; }).join("");
    entries["6-2s-u3-practice-23-original"] = {
      prompt: P("다음과 같은 규칙으로 쌓기나무를 10층까지 쌓았다. 어느 방향에서도 보이지 않는 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면은 보이지 않는 면이다.)")
        + svg(`0 0 ${Math.ceil(x2 + 130)} ${Math.ceil(iso.height + 30)}`, "쌓기나무를 십자(+) 모양으로 위층일수록 한 칸씩 줄여 쌓은 그림(10층, 9층, 8층)", iso.svg + labels, 520, "p23"),
      answer: "9개",
      solution: P("각 층은 가운데 쌓기나무 한 개에서 네 방향으로 팔이 뻗은 십자 모양이고, 한 층 올라갈 때마다 팔이 한 칸씩 짧아진다. 10층은 1개, 9층은 5개, 8층은 9개이다.")
        + P("팔에 있는 쌓기나무는 양옆이 비어 있어 옆에서 보이고, 맨 위층은 위에서 보인다. 가운데 줄의 쌓기나무는 사방이 팔로 둘러싸이고 위에도 쌓기나무가 있어 보이지 않는다.")
        + P("보이지 않는 쌓기나무는 1층부터 9층까지 가운데 쌓기나무 한 개씩이므로 모두 9개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 24번: 준서(위에서 본 모양)와 민아(층별 모양)의 2층 이상 쌓기나무
  (function () {
    const jun = [[0, 1, 2], [1, 0, 1], [1, 1, 2], [1, 2, 2], [2, 1, 2], [2, 2, 1]];
    const mina = [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]], [[0, 0], [0, 1]]];
    const junAbove = jun.reduce((a, c) => a + c[2], 0) - jun.length, minaAbove = mina[1].length + mina[2].length;
    if (junAbove !== 4 || minaAbove !== 7 || mina[0].length !== 6) throw new Error("확인학습 24번 계산 불일치");
    const cs = 30, y0 = 56;
    let body = roundBox(14, 14, 196, 214) + `<rect x="72" y="22" width="60" height="26" fill="#d9d9d9" stroke="${INK}" stroke-width="1.5"/>` + text(102, 42, "위", 16)
      + cellGrid("top", 32, y0 + 6, 3, 3, cs, jun.map(([r, c, v]) => [r, c, v]), { fill: "#cfcfcf" })
      + `<path d="M${32 + 3 * cs + 30} ${y0 + 6 + 1.5 * cs}H${32 + 3 * cs + 8}M${32 + 3 * cs + 15} ${y0 + 6 + 1.5 * cs - 5}L${32 + 3 * cs + 8} ${y0 + 6 + 1.5 * cs}L${32 + 3 * cs + 15} ${y0 + 6 + 1.5 * cs + 5}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(32 + 3 * cs + 46, y0 + 6 + 1.5 * cs, "옆", "", 13, 14)
      + `<path d="M${32 + 1.5 * cs} ${y0 + 6 + 3 * cs + 40}V${y0 + 6 + 3 * cs + 8}M${32 + 1.5 * cs - 5} ${y0 + 6 + 3 * cs + 15}L${32 + 1.5 * cs} ${y0 + 6 + 3 * cs + 8}L${32 + 1.5 * cs + 5} ${y0 + 6 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + text(32 + 1.5 * cs, y0 + 6 + 3 * cs + 58, "앞", 15)
      + text(112, 252, "준서", 16) + roundBox(234, 14, 388, 214) + text(428, 252, "민아", 16);
    mina.forEach((cells, i) => {
      const x = 256 + i * 124;
      body += `<rect x="${x + 10}" y="22" width="56" height="24" fill="#d9d9d9" stroke="${INK}" stroke-width="1.4"/>` + text(x + 38, 40, `${i + 1}층`, 15)
        + cellGrid(`l${i + 1}`, x, y0 + 6, 3, 3, cs, cells.map(([r, c]) => [r, c]), { fill: "#cfcfcf", dash: true })
        + `<path d="M${x + 1.5 * cs} ${y0 + 6 + 3 * cs + 40}V${y0 + 6 + 3 * cs + 8}M${x + 1.5 * cs - 5} ${y0 + 6 + 3 * cs + 15}L${x + 1.5 * cs} ${y0 + 6 + 3 * cs + 8}L${x + 1.5 * cs + 5} ${y0 + 6 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + text(x + 1.5 * cs, y0 + 6 + 3 * cs + 58, "앞", 15);
    });
    entries["6-2s-u3-practice-24-original"] = {
      prompt: P("준서와 민아는 각각 쌓기나무로 모양을 만들었다. 준서는 쌓은 모양을 위에서 본 모양에 수를 썼고, 민아는 쌓은 모양을 층별로 나타내었다. 2층 이상에 쌓인 쌓기나무는 누가 몇 개 더 많은지 구해 보아라.")
        + svg("0 0 640 320", "준서가 위에서 본 모양에 수를 쓴 것과 민아가 층별로 나타낸 모양", body, 640, "p24"),
      answer: "민아가 3개 더 많다",
      solution: P("준서가 쌓은 쌓기나무는 모두 2+1+2+2+2+1 = 10개이고 1층에 놓인 쌓기나무는 놓인 칸 수인 6개이므로 2층 이상에는 10−6 = 4개가 있다.")
        + P("민아는 2층에 5개, 3층에 2개이므로 2층 이상에 5+2 = 7개가 있다.")
        + P("따라서 민아가 7−4 = 3개 더 많다."),
      contract: "single-value"
    };
  })();

  // 확인학습 25번: 위·앞·옆에서 본 모양에서 필요한 쌓기나무는 적어도 몇 개
  (function () {
    const topCells = [[0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], front = [4, 2, 3], side = [4, 3, 1];
    const sols = viewSolutions(topCells, 3, 3, front, side, 4);
    const best = Math.min(...sols.map(s => s.n));
    if (best !== 14) throw new Error("확인학습 25번 계산 불일치");
    const cs = 36, gy = 30, body = cellGrid("top", 40, gy + cs, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 210, gy, 3, 4, cs, bottomFills(front, 4), { fill: "#cfcfcf" }) + cellGrid("side", 380, gy, 3, 4, cs, bottomFills(side, 4), { fill: "#cfcfcf" })
      + text(94, gy + 4 * cs + 24, "위", 16) + text(264, gy + 4 * cs + 24, "앞", 16) + text(434, gy + 4 * cs + 24, "옆(오른쪽)", 16);
    entries["6-2s-u3-practice-25-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같이 되도록 쌓기나무를 쌓으려고 한다. 이와 같은 모양을 만들기 위해 쌓기나무는 적어도 몇 개 필요한가?")
        + svg("0 0 520 220", "위, 앞, 오른쪽 옆에서 본 모양", body, 520, "p25"),
      answer: "14개",
      solution: P("앞에서 본 높이는 왼쪽부터 4, 2, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 4, 3, 1개이다.")
        + P("맨 앞줄 오른쪽 칸은 3개, 맨 앞줄 왼쪽 칸은 4개(앞줄 높이 4개, 가운데 세로줄은 2개 이하)이다. 가운뎃줄 왼쪽 칸은 3개, 맨 뒷줄 칸은 1개이다.")
        + P("가운데 세로줄은 높이가 2개이므로 그 줄의 칸 둘 중 한 칸은 2개, 나머지는 적게 1개를 쌓는다. 적어도 4+3+3+1+(2+1) = 14개가 필요하다."),
      contract: "single-value"
    };
  })();

  // 확인학습 26번: 3×2×4 직육면체에서 빼낸 쌓기나무
  (function () {
    const h = [[4, 2, 3], [2, 1, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽
    if (3 * 2 * 4 !== 24 || total(h) !== 12) throw new Error("확인학습 26번 계산 불일치");
    const left = gridCube(3, 2, 4, 30, 20, 30, "g26"), size = 30, ox = 270, oy = 24, iso = isoStack(h, size, ox, oy, "p26");
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + 2 * d + 4 * size;
    const floorBase = baseY, gap = 1.8;
    const floor = isoFloor(iso, size, gap, [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [2, 0], [2, 1], [3, 2]], ox, floorBase);
    const body = left + `<path d="M205 150H236M227 143L236 150L227 157" stroke="${INK}" stroke-width="2" fill="none"/>` + iso.svg + floor;
    entries["6-2s-u3-practice-26-original"] = {
      prompt: P("아래 왼쪽 그림과 같은 직육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?")
        + svg(`0 0 ${Math.ceil(ox + 5 * hh + 24)} ${Math.ceil(floorBase + gap * size + 3 * d + 20)}`, "3×2×4 직육면체와 쌓기나무를 빼낸 오른쪽 모양", body, 560, "p26"),
      answer: "12개",
      solution: P("처음 직육면체는 가로 3개, 세로 2개, 높이 4개이므로 쌓기나무가 3×2×4 = 24개이다.")
        + P("남은 모양은 위에서 본 칸마다 4개, 2개, 3개, 2개, 1개이므로 4+2+3+2+1 = 12개이다.")
        + P("빼낸 쌓기나무는 24−12 = 12개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 27번: 위·앞·옆에서 본 모양(5×5 격자)과 똑같이 만드는 데 필요한 쌓기나무
  (function () {
    const topCells = [[1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [3, 0], [4, 0]], front = [2, 1, 1, 2, 0], side = [1, 2, 1, 2, 0];
    const sols = viewSolutions(topCells, 5, 5, front, side, 2);
    if (sols.length !== 1 || sols[0].n !== 9) throw new Error("확인학습 27번 계산 불일치");
    const cs = 32, gy = 40, body = cellGrid("top", 30, gy, 5, 5, cs, topCells, { fill: "#cfcfcf", dash: true }) + cellGrid("front", 250, gy, 5, 5, cs, bottomFills(front, 5), { fill: "#cfcfcf", dash: true }) + cellGrid("side", 450, gy, 5, 5, cs, bottomFills(side, 5), { fill: "#cfcfcf", dash: true })
      + ringed(110, 22, "위", "", 12, 14) + ringed(330, 22, "앞", "", 12, 14) + ringed(530, 22, "옆", "", 12, 14);
    entries["6-2s-u3-practice-27-original"] = {
      prompt: P("쌓기나무를 위, 앞, 오른쪽 옆에서 본 모양이다. 똑같은 모양을 만들기 위해 필요한 쌓기나무의 수를 구하여라.")
        + svg("0 0 640 252", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p27"),
      answer: "9개",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 1, 2개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 2, 1, 2개이다.")
        + P("위에서 본 모양의 줄마다 가장 높은 칸이 옆에서 본 높이가 되고 세로줄마다 가장 높은 칸이 앞에서 본 높이가 되도록 수를 정하면 앞쪽 줄부터 1 / 2 / 1, 1 / 1, 1, 2이다.")
        + P("모두 1+2+1+1+1+1+2 = 9개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 28번: 위·앞·옆에서 본 모양에서 가장 많을 때와 가장 적을 때
  (function () {
    const topCells = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], front = [3, 2, 3], side = [3, 3, 3];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3), mx = Math.max(...sols.map(s => s.n)), mn = Math.min(...sols.map(s => s.n));
    if (mx !== 21 || mn !== 15) throw new Error("확인학습 28번 계산 불일치");
    const cs = 38, gy = 30, body = cellGrid("top", 30, gy, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 220, gy, 3, 3, cs, bottomFills(front, 3), { fill: "#cfcfcf" }) + cellGrid("side", 410, gy, 3, 3, cs, bottomFills(side, 3), { fill: "#cfcfcf" })
      + text(87, gy + 3 * cs + 26, "위", 16) + text(277, gy + 3 * cs + 26, "앞", 16) + text(467, gy + 3 * cs + 26, "옆", 16);
    entries["6-2s-u3-practice-28-original"] = {
      prompt: P("쌓기나무를 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 다음과 같을 때, 사용된 쌓기나무의 개수가 가장 많을 때와 가장 적을 때의 개수를 각각 구하여라.")
        + svg("0 0 560 200", "위, 앞, 오른쪽 옆에서 본 모양", body, 560, "p28"),
      answer: "가장 많을 때 21개, 가장 적을 때 15개",
      solution: P("앞에서 본 높이는 왼쪽부터 3, 2, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 3, 3, 3개이다.")
        + P("가장 많을 때는 칸마다 세로줄의 높이만큼 쌓는다. 왼쪽 세로줄 2칸에 3개씩, 가운데 세로줄 3칸에 2개씩, 오른쪽 세로줄 3칸에 3개씩이므로 6+6+9 = 21개이다.")
        + P("가장 적을 때는 각 줄의 가장 높은 칸이 3개가 되도록 3개인 칸을 3칸, 가운데 세로줄에 2개인 칸을 1칸 놓고 나머지 4칸은 1개씩 쌓는다. 9+2+4 = 15개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 32번: 규칙에 따라 정육면체에서 모서리 쪽 계단 모양을 뺀 쌓기나무
  const craterH = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => n - Math.min(c, r))); // r 0=뒤, c 0=왼쪽. 앞-오른쪽 모서리 쪽을 판다.
  (function () {
    if ([1, 2, 3, 4, 5].map(n => total(craterH(n))).join() !== "1,7,22,50,95") throw new Error("확인학습 32번 계산 불일치");
    const size = 26, parts = [1, 2, 3].map(n => craterH(n)), dims = parts.map((h, i) => ({ h, iso: isoStack(h, size, 0, 0, `p32-${i}`) }));
    const bottom = 30 + isoStack(craterH(4), size, 0, 0, "p32-t").height, xs = [20, 120, 260];
    const figs = dims.map((o, i) => { const iso = isoStack(o.h, size, xs[i], bottom - o.iso.height, `p32-${["a", "b", "c"][i]}`); return iso; });
    const names = ["첫째", "둘째", "셋째"], body = figs.map((f, i) => f.svg + text(xs[i] + dims[i].iso.width / 2, bottom + 26, names[i], 16)).join("") + text(400, bottom - 30, "……", 22);
    entries["6-2s-u3-practice-32-original"] = {
      prompt: P("다음과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 규칙을 찾아보고 5번째 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg(`0 0 640 ${Math.ceil(bottom + 62)}`, "첫째 1개, 둘째, 셋째 모양으로 쌓기나무를 쌓은 규칙", body, 640, "p32"),
      answer: "95개",
      solution: P("첫째는 1개이다. 둘째는 한 모서리가 2개인 정육면체(2×2×2 = 8개)에서 모서리 쪽 1개를 뺀 모양이므로 8−1 = 7개이다.")
        + P("셋째는 한 모서리가 3개인 정육면체(27개)에서 모서리 쪽 계단 모양 1+4 = 5개를 뺀 모양이므로 27−5 = 22개이다. 넷째는 64−(1+4+9) = 50개이다.")
        + P("n번째 모양은 n×n×n 개에서 1, 1+4, 1+4+9, …처럼 제곱수를 차례로 더한 수를 뺀다. 5번째는 125−(1+4+9+16) = 125−30 = 95개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 33번: 위·앞·옆에서 본 모양(4×4)에서 사용된 쌓기나무 수
  (function () {
    const topCells = [[0, 2], [0, 3], [1, 2], [2, 0], [2, 1], [2, 2], [2, 3], [3, 1]], front = [1, 2, 4, 2], side = [1, 4, 3, 1];
    const sols = viewSolutions(topCells, 4, 4, front, side, 4);
    if (sols.length !== 1 || sols[0].n !== 15) throw new Error("확인학습 33번 계산 불일치");
    const cs = 30, gy = 30, X = [34, 214, 394], body = [roundBox(14, 12, 160, 172), roundBox(194, 12, 160, 172), roundBox(374, 12, 160, 172)].join("")
      + cellGrid("top", X[0] + 5, gy, 4, 4, cs, topCells) + cellGrid("front", X[1] + 5, gy, 4, 4, cs, bottomFills(front, 4)) + cellGrid("side", X[2] + 5, gy, 4, 4, cs, bottomFills(side, 4))
      + text(X[0] + 65, 170, "위", 15) + text(X[1] + 65, 170, "앞", 15) + text(X[2] + 65, 170, "옆", 15);
    entries["6-2s-u3-practice-33-original"] = {
      prompt: P("쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이다. 사용된 쌓기나무의 개수를 구하여라.")
        + svg("0 0 550 196", "위, 앞, 오른쪽 옆에서 본 모양", body, 550, "p33"),
      answer: "15개",
      solution: P("앞에서 본 높이는 왼쪽부터 1, 2, 4, 2개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 4, 3, 1개이다.")
        + P("위에서 본 모양의 앞쪽 줄부터 세면 맨 앞줄은 1개, 둘째 줄은 1+2+4+2 = 9개, 셋째 줄은 3개, 맨 뒷줄은 1+1 = 2개이다.")
        + P("모두 1+9+3+2 = 15개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 34번: 보이는 모양을 보고 필요한 쌓기나무가 가장 적은 경우와 가장 많은 경우
  (function () {
    const h = [[0, 3, 1], [0, 2, 0], [1, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽
    if (total(h) !== 9) throw new Error("확인학습 34번 계산 불일치");
    const iso = isoStack(h, 34, 20, 20, "p34");
    entries["6-2s-u3-practice-34-original"] = {
      prompt: P("다음 모양을 만들려고 한다. 필요한 쌓기나무가 가장 적은 경우와 가장 많은 경우의 쌓기나무의 수를 차례로 구하여라.")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 쌓은 모양", iso.svg, 360, "p34"),
      answer: "가장 적은 경우 9개, 가장 많은 경우 13개",
      solution: P("그림에서 보이는 쌓기나무를 줄마다 세면 1+2+2+3+1 = 9개이다. 가장 적은 경우는 보이는 쌓기나무만 쓰는 경우이므로 9개이다.")
        + P("가장 많은 경우는 앞쪽 쌓기나무에 가려 보이지 않는 곳에도 쌓기나무를 놓는 경우이다. 왼쪽 뒤쪽 줄에 1개, 1개, 2개를 더 놓을 수 있으므로 9+4 = 13개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 35번: 위·앞·옆에서 본 모양에서 가장 많이 쓸 때와 가장 적게 쓸 때의 합
  (function () {
    const topCells = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 0]], front = [3, 2, 1], side = [2, 2, 3];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3), mx = Math.max(...sols.map(s => s.n)), mn = Math.min(...sols.map(s => s.n));
    if (mx !== 12 || mn !== 10) throw new Error("확인학습 35번 계산 불일치");
    const cs = 38, gy = 30, body = cellGrid("top", 30, gy, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 210, gy, 3, 3, cs, bottomFills(front, 3), { fill: "#cfcfcf" }) + cellGrid("side", 390, gy, 3, 3, cs, bottomFills(side, 3), { fill: "#cfcfcf" })
      + text(87, gy + 3 * cs + 26, "위", 16) + text(267, gy + 3 * cs + 26, "앞", 16) + text(447, gy + 3 * cs + 26, "옆(오른쪽)", 16);
    entries["6-2s-u3-practice-35-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 개수의 합을 구하여라.")
        + svg("0 0 540 200", "위, 앞, 오른쪽 옆에서 본 모양", body, 540, "p35"),
      answer: "22개",
      solution: P("앞에서 본 높이는 왼쪽부터 3, 2, 1개이고, 옆에서 본 높이는 앞쪽 줄부터 2, 2, 3개이다.")
        + P("가장 많이 쓸 때는 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 쌓는다. 3+2+2+2+1+2 = 12개이다.")
        + P("가장 적게 쓸 때는 3개, 2개, 1개가 꼭 필요한 칸에 쌓고 나머지는 1개씩 쌓는다. 3+2+1+2+1+1 = 10개이다. 합은 12+10 = 22개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 38번: 쌓기나무를 모두 써서 만들 수 있는 가장 큰 정육면체와 남는 쌓기나무
  (function () {
    const h = [[0, 1, 1, 2], [1, 2, 2, 4], [1, 2, 3, 3], [2, 4, 5, 4]]; // 행: 뒤→앞(맨 아래 행이 왼쪽 앞줄), 열: 왼쪽→오른쪽
    if (total(h) !== 37) throw new Error("확인학습 38번 계산 불일치");
    const k = [1, 2, 3, 4, 5].filter(n => n ** 3 <= 37).pop();
    if (k !== 3 || 37 - 27 !== 10) throw new Error("확인학습 38번 정육면체 계산 불일치");
    const size = 24, ox = 30, oy = 20, iso = isoStack(h, size, ox, oy, "p38"), d = size / 2, baseY = oy + 4 * d + 5 * size;
    const floor = isoFloor(iso, size, 1.6, Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]), [[0, 0], [4, 0], [4, 4]], ox, baseY);
    entries["6-2s-u3-practice-38-original"] = {
      prompt: P("오른쪽과 같은 입체도형에 쌓여 있는 쌓기나무를 사용하여 정육면체 모양을 만들려고 한다. 가장 큰 정육면체를 만들면 몇 개의 쌓기나무가 남는가?")
        + svg(`0 0 ${Math.ceil(iso.width + 70)} ${Math.ceil(baseY + 1.6 * size + 4 * d + 14)}`, "바닥이 4×4 칸이고 칸마다 쌓기나무를 쌓은 입체도형", iso.svg + floor, 300, "p38"),
      answer: "10개",
      solution: P("칸마다 쌓인 쌓기나무를 줄마다 더하면 2+4+5+4 = 15개, 1+2+3+3 = 9개, 1+2+2+4 = 9개, 0+1+1+2 = 4개이므로 모두 15+9+9+4 = 37개이다.")
        + P("한 모서리가 3개인 정육면체는 3×3×3 = 27개, 한 모서리가 4개인 정육면체는 4×4×4 = 64개가 필요하다. 37개로 만들 수 있는 가장 큰 정육면체는 27개를 쓴다.")
        + P("남는 쌓기나무는 37−27 = 10개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 42번: 위에서 본 모양(수)의 겉면(바닥면 포함)을 칠했을 때 색칠된 면의 수별 쌓기나무
  (function () {
    const h = [[4, 3, 1, 0], [3, 2, 2, 1], [0, 1, 2, 1], [0, 0, 0, 1]];
    const { freq } = paintFaces(h, true);
    if (freq.join() !== "0,2,7,4,6,2" || total(h) !== 21) throw new Error("확인학습 42번 계산 불일치");
    const cs = 38, body = text(96, 18, "위", 16) + cellGrid("top", 24, 28, 4, 4, cs, heightCells(h), { fill: "#cfcfcf", dash: true }) + faceTable("table", 232, 68, 52, 40, null);
    entries["6-2s-u3-practice-42-original"] = {
      prompt: P("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 560 200", "위에서 본 모양에 쌓기나무의 수를 쓴 그림과 색칠된 면의 수별 개수를 쓰는 표", body, 560, "p42"),
      answer: freq.join(", "),
      answerVisual: svg("0 0 560 200", "색칠된 면의 수별 쌓기나무의 개수", body.replace(faceTable("table", 232, 68, 52, 40, null), faceTable("table", 232, 68, 52, 40, freq)), 560),
      solution: P("위에서 본 모양의 수는 그 칸에 쌓은 쌓기나무의 개수이므로 1층 11개, 2층 6개, 3층 3개, 4층 1개로 모두 21개이다. 바닥면도 칠한다.")
        + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세어 색칠된 면의 수를 구한다.")
        + P(`0면 ${freq[0]}개, 1면 ${freq[1]}개, 2면 ${freq[2]}개, 3면 ${freq[3]}개, 4면 ${freq[4]}개, 5면 ${freq[5]}개이다.`),
      contract: "table"
    };
  })();

  // 확인학습 51번: 1층과 나머지 층으로 나눌 때 페인트가 칠해져 있지 않은 면의 넓이
  (function () {
    const h = [[0, 0, 2], [1, 1, 2], [3, 2, 0], [3, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽 (x 열, y 뒤쪽)
    const upper = h.flat().filter(v => v >= 2).length;
    if (upper !== 6 || total(h) !== 16 || h.flat().filter(Boolean).length !== 8) throw new Error("확인학습 51번 계산 불일치");
    const size = 30, ox = 24, oy = 14, iso = isoStack(h, size, ox, oy, "p51"), hh = Math.sqrt(3) * size / 2, d = size / 2, R = 4, baseY = oy + R * d + 3 * size;
    const V = (x, y, z) => [ox + (x + y) * hh, baseY + (x - y) * d - z * size];
    // 굵은 선: 1층과 나머지 층 사이의 보이는 옆면 경계(2층 이상 기둥의 아랫면 둘레 중 드러난 변)
    let thick = "";
    const at = (x, y) => { const r = R - 1 - y; return r >= 0 && r < R && x >= 0 && x < 3 ? h[r][x] : 0; };
    for (let y = 0; y < R; y += 1) for (let x = 0; x < 3; x += 1) if (at(x, y) >= 2) {
      if (at(x, y - 1) < 2) thick += `M${V(x, y, 1).map(n => n.toFixed(1)).join(" ")}L${V(x + 1, y, 1).map(n => n.toFixed(1)).join(" ")}`;
      if (at(x + 1, y) < 2) thick += `M${V(x + 1, y, 1).map(n => n.toFixed(1)).join(" ")}L${V(x + 1, y + 1, 1).map(n => n.toFixed(1)).join(" ")}`;
    }
    const gap = 1.7, floor = isoFloor(iso, size, gap, h.flatMap((row, r) => row.map((v, c) => (v ? [c, R - 1 - r] : null)).filter(Boolean)), [[0, 0], [2, 0], [2, 2], [3, 2], [3, 4]], ox, baseY);
    const body = iso.svg + `<path data-thick="1" d="${thick}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>` + floor;
    entries["6-2s-u3-practice-51-original"] = {
      prompt: P("오른쪽은 한 모서리가 1cm인 정육면체 모양의 쌓기나무를 쌓아서 붙인 모양이다. 겉면에 모두 빨간색 페인트를 칠한 다음 굵은 선을 따라 1층과 나머지 층으로 나누었다. 이때 페인트가 칠해져 있지 않은 면의 넓이의 합은 몇 cm²인가?")
        + svg(`0 0 ${Math.ceil(ox + 7 * hh + 110)} ${Math.ceil(baseY + gap * size + 4 * d + 16)}`, "쌓기나무를 쌓아 붙인 모양과 굵은 선, 바닥 격자", body, 400, "p51"),
      answer: "12cm²",
      solution: P("굵은 선을 따라 나누면 1층의 윗면 중 2층 이상이 놓여 있던 부분과 나머지 층의 아랫면 중 1층 위에 붙어 있던 부분에는 페인트가 칠해져 있지 않다.")
        + P("2층 이상에 쌓기나무가 있는 칸은 6칸이므로 1층의 윗면은 6cm², 나머지 층의 아랫면도 6cm²이다.")
        + P("페인트가 칠해져 있지 않은 면의 넓이의 합은 6+6 = 12cm²이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 52번: 쌓기나무 14개, 바닥면을 포함한 모든 면에 칠한 뒤 색칠된 면의 수별 개수
  paintTableItem(52, "p52", "다음 그림과 같이 쌓기나무 14개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[2, 4, 3], [1, 2, 1], [0, 1, 0]], 30, 24, [0, 2, 1, 4, 5, 2], "쌓기나무 14개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("위에서 본 모양의 칸마다 쌓은 쌓기나무는 뒤쪽 줄이 2, 4, 3개, 가운뎃줄이 1, 2, 1개, 앞줄 가운데가 1개로 모두 14개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));







// @@4CHA-BEGIN

  /* ================= 2026-12-15 4차: 사용자 결정 반영(본책 3단원) ================= */
  const isoDims = (h, size) => { const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat()); return { R, C, hh, d, maxH, w: (R + C) * hh, ht: R * d + C * d + maxH * size }; };
  const isoAt = (h, size, ox, bottom, tag, dark) => isoStack(h, size, ox, bottom - isoDims(h, size).ht, tag, dark);
  const planCells = (h, nums) => h.flatMap((row, r) => row.map((v, c) => (v ? [r, c, nums ? v : null] : null)).filter(Boolean));
  const topPlan = (name, x, y, h, cell, nums) => topShape(name, x, y, planCells(h, nums), cell)
    + arrowUp(x + h[0].length * cell / 2, y + h.length * cell + 34, 22) + text(x + h[0].length * cell / 2, y + h.length * cell + 50, "앞", 14);
  const sameJoin = (a, b) => a.join() === b.join();

  // 예제 1-1: 쌓기나무 그림을 보고 위에서 본 모양의 칸마다 쌓인 쌓기나무의 수를 쓴다.
  (function () {
    const h = [[0, 3, 2], [0, 1, 2], [3, 1, 0]], size = 34, iso = isoAt(h, size, 24, 236, "t2");
    if (iso.count !== 12 || total(h) !== 12) throw new Error("예제 1-1 계산 불일치");
    const body = nums => iso.svg + text(20, 250, "앞", 15) + topPlan("top", 330, 56, h, 42, nums) + text(393, 44, "위", 15);
    entries["6-2s-u3-e1-example-1"] = {
      prompt: P("오른쪽 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 각 칸에 쌓인 쌓기나무의 개수를 써라.")
        + svg("0 0 520 262", "쌓기나무로 쌓은 모양과 위에서 본 모양(수를 쓸 빈 칸)", body(false), 520, "t2"),
      answer: "뒷줄은 3개·2개, 가운뎃줄은 1개·2개, 앞줄은 3개·1개 (정답 그림 참고)",
      answerVisual: svg("0 0 520 262", "위에서 본 모양에 칸마다 쌓인 쌓기나무의 수", body(true), 520),
      solution: P("위에서 본 모양의 칸마다 그 자리에 쌓인 쌓기나무를 센다.")
        + P("뒷줄은 가운데 3개, 오른쪽 2개이고, 가운뎃줄은 가운데 1개, 오른쪽 2개이다. 앞줄은 왼쪽 3개, 가운데 1개이다."),
      contract: "diagram"
    };
  })();

  // 예제 1-4: 색칠한 쌓기나무 3개를 빼낸 뒤 위·앞·오른쪽 옆에서 본 모양
  (function () {
    const full = [[0, 0, 2], [2, 3, 2], [0, 0, 2]], dark = new Set(["1,1,2", "1,2,1", "2,2,1"]);
    const after = full.map((row, r) => row.map((v, c) => v - [...dark].filter(k => k.startsWith(`${r},${c},`)).length));
    if (total(full) !== 11 || total(after) !== 8 || !sameJoin(frontView(after), [2, 2, 2]) || !sameJoin(sideView(after), [1, 2, 2])) throw new Error("예제 1-4 계산 불일치");
    stackViews("t5", 0, "오른쪽은 쌓기나무 11개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.", full,
      { key: "6-2s-u3-e1-example-4", dark, after, size: 30, grid: 3, cell: 30, cubes: 11, topShift: [0, 0],
        answer: "위: 오른쪽 세로줄 3칸과 가운뎃줄 왼쪽 2칸(모두 5칸), 앞: 왼쪽부터 2칸·2칸·2칸 높이, 오른쪽 옆: 왼쪽부터 1칸·2칸·2칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("색칠한 쌓기나무 3개를 빼내면 남은 쌓기나무는 11−3 = 8개이고, 칸마다 뒷줄 오른쪽 2개, 가운뎃줄 2개·2개·1개, 앞줄 오른쪽 1개이다.")
          + P("위에서 보면 쌓기나무가 놓인 5칸이 보인다. 앞에서 보면 세로줄마다 가장 높은 쌓기나무는 " + f.join("개, ") + "개이다.")
          + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 " + s.join("개, ") + "개이다.") });
  })();

  // Mission 1(개념탐구 1): 가와 나에 필요한 쌓기나무의 수의 차
  (function () {
    const ha = [[0, 3, 0], [2, 3, 3], [1, 2, 0]], hb = [[3, 2, 3], [2, 1, 1]];
    if (total(ha) !== 14 || total(hb) !== 12 || total(ha) - total(hb) !== 2) throw new Error("Mission 1-1 계산 불일치");
    const size = 24, a = isoAt(ha, size, 34, 196, "t6a"), b = isoAt(hb, size, 360, 196, "t6b"), cell = 30;
    const body = nums => text(14, 60, "가", 17) + a.svg + text(34, 214, "앞", 14) + topPlan("top-a", 200, 70, ha, cell, nums)
      + text(340, 60, "나", 17) + b.svg + text(360, 214, "앞", 14) + topPlan("top-b", 510, 70, hb, cell, nums);
    entries["6-2s-u3-e1-mission-1"] = {
      prompt: P("주어진 모양과 똑같이 쌓기나무를 쌓으려고 한다. 위에서 본 그림에 각 자리에 쌓인 쌓기나무의 개수를 세어 가에 필요한 쌓기나무의 개수는 나에 필요한 쌓기나무의 개수보다 몇 개 더 많은지 구하여라.")
        + svg("0 0 640 230", "가와 나 쌓기나무 모양과 위에서 본 모양", body(false), 640, "t6"),
      answer: "2개",
      solution: P("위에서 본 모양의 칸마다 쌓인 쌓기나무를 센다. 가는 3+2+3+3+1+2 = 14개이고, 나는 3+2+3+2+1+1 = 12개이다.")
        + P("가에 필요한 쌓기나무는 나보다 14−12 = 2개 더 많다."),
      contract: "single-value"
    };
  })();

  // Mission 2(개념탐구 1): 쌓기나무 15개로 쌓은 모양의 위·앞·옆에서 본 모양
  (function () {
    const h = [[3, 2, 2], [0, 2, 1], [2, 2, 1]];
    if (total(h) !== 15 || !sameJoin(frontView(h), [3, 2, 2]) || !sameJoin(sideView(h), [2, 2, 3])) throw new Error("Mission 1-2 계산 불일치");
    stackViews("t7", 0, "오른쪽 그림은 쌓기나무 15개로 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.", h,
      { key: "6-2s-u3-e1-mission-2", size: 30, grid: 3, cell: 30, cubes: 15, topShift: [0, 0],
        answer: "위: 가운뎃줄 왼쪽만 비고 모두 8칸, 앞: 왼쪽부터 3칸·2칸·2칸 높이, 옆: 왼쪽부터 2칸·2칸·3칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("위에서 보면 쌓기나무가 놓인 자리가 가운뎃줄 왼쪽만 빼고 8칸 보인다.")
          + P("앞에서 보면 세로줄마다 가장 높은 쌓기나무는 " + f.join("개, ") + "개이다.")
          + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 " + s.join("개, ") + "개이다.") });
  })();

  // Mission 6(개념탐구 1): 쌓기나무 1개를 빼내도 앞과 옆에서 본 모양이 달라지지 않는 곳
  (function () {
    const h = [[3, 4, 1], [0, 2, 2], [0, 2, 1]], names = [["ㄴ", "ㄱ", "ㅂ"], [null, "ㄷ", "ㄹ"], [null, "ㅁ", "ㅅ"]];
    const f0 = frontView(h), s0 = sideView(h), keep = [];
    h.forEach((row, r) => row.forEach((v, c) => {
      if (!v) return;
      const g = h.map(x => x.slice()); g[r][c] -= 1;
      if (sameJoin(frontView(g), f0) && sameJoin(sideView(g), s0)) keep.push(names[r][c]);
    }));
    if (keep.join("") !== "ㅂㄷㅅ") throw new Error("Mission 1-6 계산 불일치");
    const size = 28, ox = 40, oy = 20, iso = isoStack(h, size, ox, oy, "t11"), m = isoDims(h, size), base = oy + m.R * m.d + m.maxH * size;
    const v = (x, y, z) => [ox + (x + y) * m.hh, base + (x - y) * m.d - z * size];
    const rings = h.map((row, r) => row.map((n, c) => { if (!n) return ""; const [px, py] = v(c + 0.5, m.R - 1 - r + 0.5, n); return ringed(px, py, names[r][c], "t11-" + names[r][c], 11, 13); }).join("")).join("");
    const gap = 1.8, floor = isoFloor(iso, size, gap, Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)]), [[0, 0], [3, 0], [3, 3]], ox, base);
    const fy = base + gap * size;
    const body = iso.svg + rings + floor + text(ox - 8, fy + 14, "앞", 15) + text(ox + 6 * m.hh + 8, fy + 14, "옆", 15);
    entries["6-2s-u3-e1-mission-6"] = {
      prompt: P("쌓기나무로 만든 다음 모양에서 쌓기나무 1개를 빼내려고 한다. 쌓기나무를 빼내어도 앞과 옆에서 본 모양이 달라지지 않는 곳의 기호를 모두 써라.")
        + svg(`0 0 ${Math.ceil(ox + 7 * m.hh)} ${Math.ceil(fy + 3 * m.d + 26)}`, "기호가 쓰여 있는 쌓기나무 모양과 바닥 모눈", body, 330, "t11"),
      answer: "ㄷ, ㅂ, ㅅ",
      solution: P("칸마다 쌓인 쌓기나무는 뒷줄이 ㄴ 3개, ㄱ 4개, ㅂ 1개, 가운뎃줄이 ㄷ 2개, ㄹ 2개, 앞줄이 ㅁ 2개, ㅅ 1개이다.")
        + P("앞에서 본 높이는 3, 4, 2칸이고 오른쪽 옆에서 본 높이는 앞쪽부터 2, 2, 4칸이다.")
        + P("쌓기나무를 1개 빼도 보이는 높이가 변하지 않는 곳은 같은 높이의 칸이 앞·옆 두 줄에 함께 있는 곳이다. ㄷ, ㅂ, ㅅ이다."),
      contract: "ordered-pair"
    };
  })();

  // 예제 2-2: 가와 나의 2층에 쌓인 쌓기나무의 개수의 합
  (function () {
    const ha = [[2, 2, 2], [0, 2, 0], [2, 1, 1]], hb = [[0, 2, 2], [2, 2, 2], [1, 1, 0]];
    const l2 = h => h.flat().filter(v => v >= 2).length;
    if (planCells(ha).length !== 7 || planCells(hb).length !== 7 || l2(ha) !== 5 || l2(hb) !== 5) throw new Error("예제 2-2 계산 불일치");
    const size = 24, a = isoAt(ha, size, 20, 190, "t14a"), b = isoAt(hb, size, 330, 190, "t14b"), cell = 28;
    const body = text(14, 70, "가", 17) + a.svg + text(20, 208, "앞", 14) + topPlan("top-a", 180, 70, ha, cell, false)
      + text(318, 70, "나", 17) + b.svg + text(330, 208, "앞", 14) + topPlan("top-b", 490, 70, hb, cell, false);
    entries["6-2s-u3-e2-example-2"] = {
      prompt: P("가와 나의 2층에 쌓인 쌓기나무의 개수의 합을 구해 보아라.")
        + svg("0 0 640 232", "가와 나 쌓기나무 모양과 위에서 본 모양", body, 640, "t14"),
      answer: "10개",
      solution: P("2층에 쌓인 쌓기나무는 쌓기나무가 2개 이상 쌓인 자리마다 1개씩이다. 가는 2개 이상 쌓인 자리가 5곳, 나도 5곳이다.")
        + P("2층에 쌓인 쌓기나무의 합은 5+5 = 10개이다."),
      contract: "single-value"
    };
  })();

  // Mission 2(개념탐구 2): 규칙에 따라 쌓은 도형의 다섯 번째에 필요한 쌓기나무
  (function () {
    const blk = n => Array.from({ length: 2 * n }, (_, r) => Array.from({ length: 2 * n }, (_, c) => (r < n || c < n ? n : 0)));
    const size = 15, xs = [16, 112, 262], names = ["첫 번째", "두 번째", "세 번째"], bottom = 168;
    const figs = [1, 2, 3].map((n, i) => isoAt(blk(n), size, xs[i], bottom, "t18-" + n));
    if (figs.map(f => f.count).join() !== "3,24,81") throw new Error("Mission 2-2 계산 불일치");
    const body = figs.map((f, i) => f.svg + text(xs[i] + isoDims(blk(i + 1), size).w / 2, bottom + 20, names[i], 14)).join("");
    entries["6-2s-u3-e2-mission-2"] = {
      prompt: P("어떤 규칙에 따라 아래와 같이 쌓기나무로 도형을 만든다. 다섯 번째 도형을 만드는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 460 190", "ㄱ자로 놓은 3개의 정육면체 덩어리를 첫 번째, 두 번째, 세 번째로 쌓은 모양", body, 460, "t18"),
      answer: "375개",
      solution: P("첫 번째 모양은 한 모서리가 1개인 정육면체 3개, 두 번째 모양은 한 모서리가 2개인 정육면체 3개, 세 번째 모양은 한 모서리가 3개인 정육면체 3개를 ㄱ자로 붙인 것이다.")
        + P("쌓기나무는 첫 번째 3×1×1×1 = 3개, 두 번째 3×2×2×2 = 24개, 세 번째 3×3×3×3 = 81개이다. 다섯 번째 모양은 3×5×5×5 = 375개이다."),
      contract: "single-value"
    };
  })();

  // Mission 3(개념탐구 2): 가와 나에서 3층에 쌓인 쌓기나무의 개수의 차
  (function () {
    const ga = [[2, 4, 3, 2], [3, 3, 3, 2], [3, 0, 1, 0], [3, 0, 0, 0]], na = [[0, 3, 0, 0], [0, 3, 2, 0], [4, 2, 3, 1], [0, 2, 3, 0]];
    const l3 = h => h.flat().filter(v => v >= 3).length;
    if (planCells(ga).length !== 11 || planCells(na).length !== 9 || l3(ga) !== 7 || l3(na) !== 5) throw new Error("Mission 2-3 계산 불일치");
    const cell = 32, body = nums => text(20, 50, "가", 17) + topShape("top-a", 40, 70, planCells(ga, nums), cell) + arrowUp(40 + 2 * cell, 70 + 4 * cell + 36, 22) + text(40 + 2 * cell, 70 + 4 * cell + 52, "앞", 14) + arrowLeft(40 + 4 * cell + 44, 70 + 1.5 * cell, 24) + text(40 + 4 * cell + 56, 70 + 1.5 * cell + 5, "옆", 14, "start")
      + text(300, 50, "나", 17) + topShape("top-b", 320, 70, planCells(na, nums), cell) + arrowUp(320 + 2 * cell, 70 + 4 * cell + 36, 22) + text(320 + 2 * cell, 70 + 4 * cell + 52, "앞", 14) + arrowLeft(320 + 4 * cell + 44, 70 + 2.5 * cell, 24) + text(320 + 4 * cell + 56, 70 + 2.5 * cell + 5, "옆", 14, "start");
    entries["6-2s-u3-e2-mission-3"] = {
      prompt: P("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 가와 나에서 3층에 쌓인 쌓기나무의 개수의 차를 구하여라.")
        + svg("0 0 560 290", "가와 나 쌓기나무를 위에서 본 모양과 칸마다 쌓인 쌓기나무의 수", body(true), 560, "t19"),
      answer: "2개",
      solution: P("3층에 쌓인 쌓기나무는 3개 이상 쌓인 자리마다 1개씩이다. 가는 3개 이상 쌓인 자리가 7곳이고, 나는 5곳이다.")
        + P("3층에 쌓인 쌓기나무의 개수의 차는 7−5 = 2개이다."),
      contract: "single-value"
    };
  })();

  // Mission 4(개념탐구 2): 정육면체에서 쌓기나무 몇 개를 빼낸 모양
  (function () {
    const h = [[0, 0, 0, 0], [0, 2, 4, 2], [2, 2, 2, 1], [1, 0, 0, 0]]; // 행: 뒤→앞
    if (total(h) !== 16 || 4 * 4 * 4 - total(h) !== 48) throw new Error("Mission 2-4 계산 불일치");
    const left = gridCube(4, 4, 4, 20, 16, 30, "g20"), size = 24, ox = 290, oy = 24, iso = isoStack(h, size, ox, oy, "t20"), m = isoDims(h, size);
    const baseY = oy + m.R * m.d + m.maxH * size, gap = 1.8;
    const cells = h.flatMap((row, r) => row.map((v, c) => (v ? [c, m.R - 1 - r] : null)).filter(Boolean));
    const floor = `<g data-fl-gap="${gap}">` + isoFloor(iso, size, gap, cells, [[0, 0], [1, 1], [2, 1], [3, 1], [4, 1], [4, 3]], ox, baseY) + "</g>";
    const body = left + `<path d="M222 150H254M246 143L254 150L246 157" stroke="${INK}" stroke-width="2" fill="none"/>` + iso.svg + floor;
    entries["6-2s-u3-e2-mission-4"] = {
      prompt: P("왼쪽 그림과 같은 정육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?")
        + svg(`0 0 ${Math.ceil(ox + 8 * m.hh + 24)} ${Math.ceil(baseY + gap * size + 5 * m.d + 12)}`, "4×4×4 정육면체와 쌓기나무를 빼낸 오른쪽 모양", body, 600, "t20"),
      answer: "48개",
      solution: P("처음 정육면체는 한 모서리에 쌓기나무가 4개씩이므로 4×4×4 = 64개이다.")
        + P("남은 모양은 칸마다 1개, 2개, 2개, 2개, 2개, 1개, 2개, 4개이므로 1+2+2+2+2+1+2+4 = 16개이다.")
        + P("빼낸 쌓기나무는 64−16 = 48개이다."),
      contract: "single-value"
    };
  })();

  // Mission 5(개념탐구 2): 가려진 칸이 있을 때 가장 많이·가장 적게 쌓은 쌓기나무의 수의 차
  (function () {
    const h = [[0, 1, 2, 1], [1, 1, 2, 2], [2, 2, 2, 2], [1, 2, 2, 2]]; // 행: 뒤→앞. 가장 많이 쌓은 경우
    const R = h.length, C = h[0].length;
    // 보이지 않는 칸: 보는 방향(오른쪽·앞·위)에 2층이 있는 1층 칸
    const hidden = []; h.forEach((row, r) => row.forEach((v, c) => { if (v === 1 && r + 1 < R && c + 1 < C && h[r + 1][c + 1] === 2) hidden.push([r, c]); }));
    const second = h.flat().filter(v => v === 2).length;
    if (second !== 10 || hidden.join(";") !== "0,1;1,0;1,1" || total(h) !== 25 || total(h) - hidden.length !== 22) throw new Error("Mission 2-5 계산 불일치");
    const size = 32, iso = isoStack(h, size, 20, 20, "t21"), m = isoDims(h, size);
    entries["6-2s-u3-e2-mission-5"] = {
      prompt: P("다음 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않을 수 있다. 쌓기나무가 가장 많이 쌓여 있는 경우와 가장 적게 쌓여 있는 경우의 개수의 차를 구하여라.")
        + svg(`0 0 ${Math.ceil(m.w + 40) + 130} ${Math.ceil(m.ht + 40)}`, "1층 위에 2층을 쌓았고 맨 뒤 모서리가 파인 쌓기나무 모양", iso.svg
          // 판서에서 위에서 본 1층을 그릴 빈자리(보이지 않음)
          + h.flatMap((row, r) => row.map((_, c) => `<rect data-g="plan" data-r="${r}" data-c="${c}" x="${Math.ceil(m.w + 50) + c * 27}" y="${Math.round((m.ht + 40 - 108) / 2) + r * 27}" width="27" height="27" fill="none" stroke="none"/>`)).join(""), 520, "t21"),
      answer: "3개",
      solution: P("2층에 쌓은 쌓기나무는 10개이다. 1층에는 2층 아래에 10개, 왼쪽 끝과 오른쪽 끝에 1개씩 2개가 반드시 있어야 하므로 가장 적게 쌓은 경우는 10+12 = 22개이다.")
        + P("2층에 가려져 보이지 않는 1층 칸은 3개이다. 이 칸에 모두 쌓으면 가장 많이 쌓은 경우이므로 22+3 = 25개이다.")
        + P("가장 많을 때와 가장 적을 때의 차는 25−22 = 3개이다."),
      contract: "single-value"
    };
  })();

  // 개념탐구 3: 34개의 쌓기나무, 바닥면을 포함한 모든 겉면을 칠할 때 색칠된 면의 수별 개수
  paintTableItem(0, "t23", "34개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.",
    [[4, 4, 4, 4], [4, 3, 2, 2], [3, 2, 1, 1]], 26, 20, [1, 7, 11, 11, 4, 0], "쌓기나무 34개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("위에서 본 칸마다 쌓은 쌓기나무는 뒷줄 4개씩 4칸, 가운뎃줄 4개, 3개, 2개, 2개, 앞줄 3개, 2개, 1개, 1개로 모두 34개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`), "6-2s-u3-e3-exploration");

  // 예제 3-2: 1층 10개, 2층 5개, 3층 1개, 바닥을 칠하지 않을 때 10×㉮+㉯. 원본은 앞면이 정사각형인 빗각 그림이다.
  function obliqueStack(h, s, dx, dy, ox, oy, tag) {
    const R = h.length, C = h[0].length, maxH = Math.max(...h.flat()), base = oy + maxH * s + R * dy;
    const v = (x, y, z) => `${(ox + x * s + y * dx).toFixed(1)},${(base - z * s - y * dy).toFixed(1)}`;
    const face = pts => `<polygon points="${pts.map(p => v(...p)).join(" ")}" fill="#fff"/>`;
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">`
      + face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])
      + face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])
      + face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]]) + "</g>").join("");
    return { svg: `<g data-oblq='${JSON.stringify({ tag, h, s, dx, dy, ox, base })}'>${body}</g>`, w: C * s + R * dx, ht: maxH * s + R * dy };
  }
  (function () {
    const h = [[0, 0, 1, 0, 0, 0], [2, 3, 2, 0, 0, 0], [2, 1, 1, 1, 1, 2]];
    const { freq } = paintFaces(h, false), floor = k => h.flat().filter(v => v >= k).length;
    if (floor(1) !== 10 || floor(2) !== 5 || floor(3) !== 1 || freq[4] !== 3 || freq[3] !== 4 || 10 * freq[4] + freq[3] !== 34) throw new Error(`예제 3-2 계산 불일치 ${freq}`);
    const fig = obliqueStack(h, 40, 32, 20, 20, 20, "t25");
    entries["6-2s-u3-e3-example-2"] = {
      prompt: P("오른쪽 그림은 쌓기나무를 1층에 10개, 2층에 5개, 3층에 1개를 쌓아 만든 입체도형이다. 이 도형의 겉면을 모두 색칠할 때, 면 4개가 색칠된 쌓기나무는 ㉮개, 면 3개가 색칠된 쌓기나무는 ㉯개이다. 이때, 10×㉮+㉯의 값을 구하여라. (단, 바닥 부분은 색칠하지 않는다.)")
        + svg(`0 0 ${Math.ceil(fig.w + 40)} ${Math.ceil(fig.ht + 40)}`, "1층 10개, 2층 5개, 3층 1개로 쌓은 입체도형", fig.svg, 400, "t25"),
      answer: "34",
      solution: P("바닥을 칠하지 않으므로 쌓기나무마다 맨 위의 면과 이웃한 쌓기나무에 가려지지 않은 옆면만 칠해진다.")
        + P("면 4개가 칠해진 쌓기나무는 3개, 면 3개가 칠해진 쌓기나무는 4개이므로 ㉮ = 3, ㉯ = 4이다.")
        + P("10×㉮+㉯ = 10×3+4 = 34이다."),
      contract: "single-value"
    };
  })();

  // Mission 6(개념탐구 3): 쌓기나무 47개를 접착제로 붙일 때 접착제를 바른 면의 수
  (function () {
    const h = [[4, 4, 4, 3], [4, 4, 3, 3], [4, 3, 3, 2], [2, 2, 2, 0]];
    let pairs = 0; h.forEach((row, r) => row.forEach((v, c) => { if (v) pairs += v - 1; for (let z = 1; z <= v; z += 1) { if (c + 1 < 4 && h[r][c + 1] >= z) pairs += 1; if (r + 1 < 4 && h[r + 1][c] >= z) pairs += 1; } }));
    if (total(h) !== 47 || pairs !== 97) throw new Error(`Mission 3-6 계산 불일치 ${pairs}`);
    const size = 30, iso = isoStack(h, size, 20, 16, "t32"), m = isoDims(h, size);
    entries["6-2s-u3-e3-mission-6"] = {
      prompt: P("정육면체 모양의 쌓기나무 47개를 다음과 같이 접착제로 붙여서 만들었다. 면끼리 맞닿은 두 면 중 한 면에만 접착제를 발랐다면 접착제를 바른 면은 모두 몇 개인가?")
        + svg(`0 0 ${Math.ceil(m.w + 40)} ${Math.ceil(m.ht + 32)}`, "쌓기나무 47개를 붙여서 만든 입체도형", iso.svg, 360, "t32"),
      answer: "97개",
      solution: P("위아래로 맞닿은 면은 쌓기나무가 놓인 15칸마다 (높이−1)개씩이므로 47−15 = 32개이다.")
        + P("좌우로 맞닿은 면은 층마다 세면 33개, 앞뒤로 맞닿은 면은 32개이다. 맞닿은 면의 수는 32+33+32 = 97개이다.")
        + P("맞닿은 두 면 중 한 면에만 접착제를 발랐으므로 접착제를 바른 면은 97개이다."),
      contract: "single-value"
    };
  })();

  /* ================= 4차 2회: 자른 쌓기나무·구멍 뚫기(층별 단면) ================= */
  const prFn = pr => pr[0] === "iso"
    ? ((size, ox, base) => { const hh = Math.sqrt(3) * size / 2, d = size / 2; return (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size]; })(pr[1], pr[2], pr[3])
    : ((ox, oy, s, dx, dy) => (x, y, z) => [ox + s * x + dx * y, oy - s * z - dy * y])(pr[1], pr[2], pr[3], pr[4], pr[5]);
  const makePr = (cfg, [X, Y, Z], left, top) => {
    if (cfg.k === "iso") {
      const hh = Math.sqrt(3) * cfg.size / 2, d = cfg.size / 2;
      return { arr: ["iso", cfg.size, left, top + Y * d + Z * cfg.size], w: (X + Y) * hh, h: (X + Y) * d + Z * cfg.size };
    }
    return { arr: ["cab", left, top + Z * cfg.s + Y * cfg.dy, cfg.s, cfg.dx, cfg.dy], w: X * cfg.s + Y * cfg.dx, h: Z * cfg.s + Y * cfg.dy };
  };
  const inList = list => (a, b) => (list || []).some(t => t[0] === a && t[1] === b);
  const boxFig = (v, [X, Y, Z], o = {}) => {
    const cellPoly = (pts, fill) => `<polygon points="${pts.map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="#666" stroke-width="0.9" stroke-linejoin="round"/>`;
    const dT = o.dTop || (() => false), dR = o.dRight || (() => false), dF = o.dFront || (() => false), D = "#3a3a3a";
    let s = "";
    for (let x = 0; x < X; x += 1) for (let y = 0; y < Y; y += 1) s += cellPoly([v(x, y, Z), v(x + 1, y, Z), v(x + 1, y + 1, Z), v(x, y + 1, Z)], dT(x, y) ? D : "#fff");
    for (let y = 0; y < Y; y += 1) for (let z = 0; z < Z; z += 1) s += cellPoly([v(X, y, z), v(X, y + 1, z), v(X, y + 1, z + 1), v(X, y, z + 1)], dR(y, z) ? "#4a4a4a" : "#e6e6e6");
    for (let x = 0; x < X; x += 1) for (let z = 0; z < Z; z += 1) s += cellPoly([v(x, 0, z), v(x + 1, 0, z), v(x + 1, 0, z + 1), v(x, 0, z + 1)], dF(x, z) ? D : "#fff");
    return s + poly([v(0, 0, Z), v(X, 0, Z), v(X, Y, Z), v(0, Y, Z)], "none") + poly([v(X, 0, 0), v(X, Y, 0), v(X, Y, Z), v(X, 0, Z)], "none") + poly([v(0, 0, 0), v(X, 0, 0), v(X, 0, Z), v(0, 0, Z)], "none");
  };
  const ghostPanels = (n, x0, y0, X, Y, cell, perRow, gapx, visible) => {
    let s = "";
    for (let k = 0; k < n; k += 1) {
      const px = x0 + (k % perRow) * (X * cell + gapx), py = y0 + Math.floor(k / perRow) * (Y * cell + 34);
      for (let r = 0; r < Y; r += 1) for (let c = 0; c < X; c += 1) s += `<rect data-g="lay${k}" data-r="${r}" data-c="${c}" x="${px + c * cell}" y="${py + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${visible ? "#333" : "none"}" stroke-width="1.2"/>`;
      if (visible) s += text(px + X * cell / 2, py + Y * cell + 18, `${Z_LABEL(n, k)}층`, 14);
    }
    return s;
  };
  const Z_LABEL = (n, k) => n - k;
  function solidItem(cfg) {
    const { dims, key, id, intro, label, spec, panels, answer, solution } = cfg, [X, Y] = dims, left = cfg.left || 20, top = 24;
    const m = makePr(cfg.pr, dims, left, top), v = prFn(m.arr);
    const n = cfg.layers || dims[2], pw = X * panels.cell, perRow = Math.min(n, panels.perRow || n), rows = Math.ceil(n / perRow), colStep = pw + (panels.gapx || 14);
    const right = panels.side === "right";
    const x0 = right ? left + (cfg.figW || m.w) + 50 : 20, y0 = right ? 40 : top + m.h + 30;
    const W = Math.ceil(Math.max(left + (cfg.figW || m.w) + 24, x0 + perRow * colStep)), H = Math.ceil(Math.max(top + m.h + 20, y0 + rows * (Y * panels.cell + 34)));
    const body = cfg.figure(v, m, left)
      + ghostPanels(n, x0, y0, X, Y, panels.cell, perRow, panels.gapx || 14, !!panels.visible)
      + `<g data-spec='${JSON.stringify(Object.assign({ dims, proj: m.arr, n }, spec))}'></g>`;
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, body, Math.min(W, 640), id),
      answer, solution: solution.map(P).join(""), contract: cfg.contract || "single-value"
    };
  }
  const edgesFig = (v, edges) => edges.map(([p, q, dash]) => seg(v(...p), v(...q), !!dash, 2.6)).join("");
  const dotsFig = (v, dots) => dots.map(([tag, p, lab, lx, ly]) => dot(tag, v(...p), lab, lx, ly)).join("");

  // 개념탐구 4 Mission 1(t38): 3×4×2
  solidItem({
    key: "6-2s-u3-e4-mission-1", id: "t38", dims: [3, 4, 2], pr: { k: "iso", size: 34 }, layers: 2, panels: { cell: 22, side: "right", gapx: 26 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 직육면체 모양을 만들어 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?",
    label: "가로 3개, 세로 4개, 높이 2개로 쌓은 직육면체와 세 점 A, B, C",
    figure: v => boxFig(v, [3, 4, 2]) + edgesFig(v, [[[0, 0, 2], [3, 4, 2]], [[0, 0, 2], [3, 0, 0]], [[3, 0, 0], [3, 4, 2]]]) + dotsFig(v, [["A", [0, 0, 2], "A", -16, -4], ["B", [3, 0, 0], "B", 2, 18], ["C", [3, 4, 2], "C", 6, -6]]),
    spec: { mode: "cut", P3: [[0, 0, 2], [3, 0, 0], [3, 4, 2]], plane: [[0, 0, 2], [3, 0, 0], [3, 4, 2]], label: "잘린 쌓기나무" },
    answer: "12개",
    solution: ["쌓기나무는 가로 3개, 세로 4개, 높이 2개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "2층에서는 9개, 1층에서는 3개의 쌓기나무가 잘린다. 따라서 모두 9+3 = 12개이다."]
  });

  // Mission 2(t39): 4×5×4
  solidItem({
    key: "6-2s-u3-e4-mission-2", id: "t39", dims: [4, 5, 4], pr: { k: "iso", size: 26 }, panels: { cell: 16, perRow: 4, gapx: 18 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 직육면체 모양을 만들어 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?",
    label: "가로 4개, 세로 5개, 높이 4개로 쌓은 직육면체와 세 점 A, B, C",
    figure: v => boxFig(v, [4, 5, 4]) + edgesFig(v, [[[0, 0, 4], [4, 5, 4]], [[0, 0, 4], [4, 0, 0]], [[4, 0, 0], [4, 5, 4]]]) + dotsFig(v, [["B", [0, 0, 4], "B", -16, -4], ["A", [4, 5, 4], "A", 6, -6], ["C", [4, 0, 0], "C", 2, 18]]),
    spec: { mode: "cut", P3: [[0, 0, 4], [4, 0, 0], [4, 5, 4]], plane: [[0, 0, 4], [4, 0, 0], [4, 5, 4]], label: "잘린 쌓기나무" },
    answer: "26개",
    solution: ["쌓기나무는 가로 4개, 세로 5개, 높이 4개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "위층부터 잘린 쌓기나무는 11개, 8개, 5개, 2개이므로 모두 11+8+5+2 = 26개이다."]
  });

  // Mission 3(t40): 4×6×4, 네 점
  solidItem({
    key: "6-2s-u3-e4-mission-3", id: "t40", left: 44, dims: [4, 6, 4], pr: { k: "iso", size: 24 }, panels: { cell: 16, perRow: 4, gapx: 18 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 직육면체를 만들었다. 네 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 잘려지는 쌓기나무는 모두 몇 개인가?",
    label: "가로 4개, 세로 6개, 높이 4개로 쌓은 직육면체와 네 점 가, 나, 다, 라",
    figure: v => boxFig(v, [4, 6, 4]) + edgesFig(v, [[[4, 0, 0], [4, 6, 4]], [[0, 0, 0], [4, 0, 0]], [[0, 6, 4], [4, 6, 4]], [[0, 0, 0], [0, 6, 4], 1]])
      + dotsFig(v, [["ra", [4, 0, 0], "라", 4, 18], ["na", [4, 6, 4], "나", 6, -6], ["da", [0, 0, 0], "다", -22, 14], ["ga", [0, 6, 4], "가", -4, -8]]),
    spec: { mode: "cut", P3: [[0, 0, 0], [4, 0, 0], [4, 6, 4]], plane: [[0, 0, 0], [4, 0, 0], [4, 6, 4], [0, 6, 4]], label: "잘린 쌓기나무" },
    answer: "32개",
    solution: ["쌓기나무는 가로 4개, 세로 6개, 높이 4개이다. 자르는 면은 한 방향으로 모양이 같으므로, 층마다 위에서 본 모양에 평면이 지나가는 자리를 센다.", "한 층에서 잘린 쌓기나무는 8개이고 4층이므로 모두 8×4 = 32개이다."]
  });

  // Mission 4(t41): 오른쪽 면 6칸 × 왼쪽 면 5칸 × 4층, 색칠된 부분을 반대편까지 빼낸다.
  (function () {
    const holes = { front: [1, 2, 3].flatMap(x => [[x, 1], [x, 2]]), right: [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2]], top: [1, 2].flatMap(x => [1, 2, 3, 4].map(y => [x, y])) };
    solidItem({
      key: "6-2s-u3-e4-mission-4", id: "t41", dims: [5, 6, 4], pr: { k: "iso", size: 26 }, panels: { cell: 14, perRow: 4, gapx: 14 },
      intro: "쌓기나무를 여러 개 쌓아서 다음과 같이 직육면체 모양을 만들었다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?",
      label: "왼쪽 면 5칸, 오른쪽 면 6칸, 4층으로 쌓은 직육면체와 색칠된 부분",
      figure: v => boxFig(v, [5, 6, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "빼낸 쌓기나무", after: { kind: "remain", total: 120 } },
      answer: "56개",
      solution: ["쌓기나무는 한 층에 5×6 = 30개씩 4층이므로 모두 120개이다.", "층마다 위에서 본 모양에서 색칠한 줄이 지나가는 자리를 표시하고 빼낸 쌓기나무를 센다. 위층부터 8개, 22개, 26개, 8개이므로 빼낸 쌓기나무는 모두 64개이다.", "남아 있는 쌓기나무는 120−64 = 56개이다."]
    });
  })();

  // Mission 6(t43): 4×4×4 구멍 뚫기
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[1, 4], [3, 3], [2, 2], [3, 1], [4, 1]]), top: one([[2, 3], [3, 3], [2, 1]]), right: one([[1, 2], [3, 3], [4, 4], [2, 1]]) };
    solidItem({
      key: "6-2s-u3-e4-mission-6", id: "t43", dims: [4, 4, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 14 },
      intro: "다음 그림과 같이 64개의 작은 정육면체를 쌓았다. 색칠한 면을 송곳으로 반대편까지 수직으로 구멍을 뚫었을 때, 구멍이 뚫리는 작은 정육면체는 모두 몇 개인가?",
      label: "한 모서리에 4개씩 쌓은 정육면체와 앞면·윗면·오른쪽 면의 색칠한 칸",
      figure: v => boxFig(v, [4, 4, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "뚫리는 쌓기나무" },
      answer: "38개",
      solution: ["층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 센다.", "위층부터 뚫리는 쌓기나무는 10개, 8개, 8개, 12개이므로 모두 10+8+8+12 = 38개이다."]
    });
  })();

  // p55: 8×8×8을 한 꼭짓점 둘레의 세 이웃 꼭짓점을 지나는 면으로 자른다.
  (function () {
    const size = 16, dims = [8, 8, 8], left2 = 20 + 8 * 2 * Math.sqrt(3) * size / 2 + 50;
    solidItem({
      key: "6-2s-u3-practice-55-original", id: "p55", dims, pr: { k: "iso", size }, left: left2, figW: 8 * 2 * Math.sqrt(3) * size / 2, layers: 8, panels: { cell: 10, perRow: 4, gapx: 14 },
      intro: "[그림 1]은 한 모서리의 길이가 1cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?",
      label: "[그림 1] 한 모서리 8개인 정육면체와 [그림 2] 한 꼭짓점 둘레를 자르는 면",
      figure: (v, m, left) => {
        const v0 = prFn(["iso", size, 20, m.arr[3]]);
        return boxFig(v0, dims) + text(20 + 8 * Math.sqrt(3) * size / 2, m.arr[3] + 8 * size / 2 + 22, "[그림 1]", 15)
          + boxFig(v, dims) + `<polygon points="${[v(0, 0, 8), v(8, 8, 8), v(8, 0, 0)].map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="#8a8a8a" fill-opacity="0.55" stroke="${INK}" stroke-width="2.2"/>`
          + text(left + 8 * Math.sqrt(3) * size / 2, m.arr[3] + 8 * size / 2 + 22, "[그림 2]", 15);
      },
      spec: { mode: "cut", P3: [[0, 0, 8], [8, 8, 8], [8, 0, 0]], plane: [[0, 0, 8], [8, 8, 8], [8, 0, 0]], label: "잘린 정육면체" },
      answer: "64개",
      solution: ["자르는 면은 한 꼭짓점에 이웃한 세 꼭짓점을 지나는 면이다. 층마다 위에서 본 모양에서 이 면이 지나가는 자리를 표시하고 센다.", "위층부터 잘린 작은 정육면체는 15개, 13개, 11개, 9개, 7개, 5개, 3개, 1개이므로 모두 64개이다."]
    });
  })();

  // p56: 4×2×2
  solidItem({
    key: "6-2s-u3-practice-56-original", id: "p56", dims: [4, 2, 2], pr: { k: "iso", size: 34 }, layers: 2, panels: { cell: 22, side: "right", gapx: 26 },
    intro: "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?",
    label: "앞면 4칸, 옆면 2칸, 2층으로 쌓은 직육면체와 세 점 가, 나, 다",
    figure: v => boxFig(v, [4, 2, 2]) + edgesFig(v, [[[0, 0, 2], [4, 2, 2]], [[0, 0, 2], [4, 0, 0]], [[4, 0, 0], [4, 2, 2]]]) + dotsFig(v, [["ga", [0, 0, 2], "가", -22, -4], ["da", [4, 0, 0], "다", 2, 18], ["na", [4, 2, 2], "나", 6, -6]]),
    spec: { mode: "cut", P3: [[0, 0, 2], [4, 0, 0], [4, 2, 2]], plane: [[0, 0, 2], [4, 0, 0], [4, 2, 2]], label: "잘린 쌓기나무" },
    answer: "8개",
    solution: ["쌓기나무는 앞면 4개, 옆면 2개, 높이 2개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "윗층에서는 6개, 아랫층에서는 2개가 잘리므로 모두 6+2 = 8개이다."]
  });

  // p57: 4×4×4, 층별 단면 모눈(원본에 인쇄)
  solidItem({
    key: "6-2s-u3-practice-57-original", id: "p57", dims: [4, 4, 4], pr: { k: "iso", size: 26 }, panels: { cell: 22, perRow: 4, gapx: 18, visible: true }, contract: "table",
    intro: "쌓기나무 64개로 만든 정육면체를 꼭짓점 A, B, C를 통과하는 평면으로 잘랐다. 단면의 위에서 본 모양을 각 층별로 나타내고, 잘린 쌓기나무의 개수를 구하여라.",
    label: "한 모서리에 4개씩 쌓은 정육면체와 세 꼭짓점 A, B, C, 층별로 위에서 본 빈 모눈",
    figure: v => boxFig(v, [4, 4, 4]) + edgesFig(v, [[[0, 0, 4], [4, 4, 4]], [[0, 0, 4], [4, 0, 0]], [[4, 0, 0], [4, 4, 4]]]) + dotsFig(v, [["B", [0, 0, 4], "B", -16, -4], ["A", [4, 4, 4], "A", 6, -6], ["C", [4, 0, 0], "C", 2, 18]]),
    spec: { mode: "cut", P3: [[0, 0, 4], [4, 0, 0], [4, 4, 4]], plane: [[0, 0, 4], [4, 0, 0], [4, 4, 4]], label: "잘린 쌓기나무" },
    answer: "16개",
    solution: ["층마다 위에서 본 모양에 평면이 지나가는 자리를 칠한다.", "위층부터 잘린 쌓기나무는 7개, 5개, 3개, 1개이므로 모두 7+5+3+1 = 16개이다."]
  });

  // p61: 가로 5 × 뒤로 5줄 × 4층, 어두운 쌓기나무 중 잘린 것. 원본에는 자르는 선이 없다.
  (function () {
    const Lc = [[1, 2], [2, 2], [2, 3], [2, 4], [3, 4], [4, 1], [4, 2], [4, 3], [4, 4]], front = Lc.map(([c, r]) => [c - 1, 4 - r]);
    const dark = new Set(front.map(q => q.join())), cut = front.filter(([x, z]) => 4 * x + 5 * z < 20 && 4 * (x + 1) + 5 * (z + 1) > 20);
    if (cut.length !== 3 || cut.length * 5 !== 15) throw new Error("확인학습 61번 계산 불일치");
    solidItem({
      key: "6-2s-u3-practice-61-original", id: "p61", left: 44, dims: [5, 5, 4], pr: { k: "iso", size: 28 }, panels: { cell: 20, perRow: 4, gapx: 16 },
      intro: "크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개인가? (단, 한 면에 있는 어두운 색 쌓기나무는 반대편 끝까지 모두 어두운 색이다.)",
      label: "왼쪽 면 5칸, 오른쪽 면 5칸, 4층으로 쌓은 직육면체와 어두운 색 쌓기나무, 네 점 가, 나, 다, 라",
      figure: v => {
        const L = (tag, p, lx, ly) => text(v(...p)[0] + lx, v(...p)[1] + ly, tag, 23);
        return boxFig(v, [5, 5, 4], { dFront: (x, z) => dark.has([x, z].join()), dTop: x => x === 3 })
          + L("가", [0, 5, 4], 0, -9) + L("나", [0, 0, 4], -17, 4) + L("다", [5, 0, 0], 0, 24) + L("라", [5, 5, 0], 18, 10);
      },
      spec: { mode: "cutdark", holes: { front }, P3: [[0, 5, 4], [0, 0, 4], [5, 0, 0]], plane: [[0, 5, 4], [0, 0, 4], [5, 0, 0], [5, 5, 0]], label: "어두운 것 중 잘린 쌓기나무" },
      answer: "15개",
      solution: ["어두운 색 쌓기나무는 왼쪽 면의 어두운 칸에서 반대편 끝까지 모두 어두운 색이다.", "자르는 면은 뒤로 놓인 5줄에서 모양이 모두 같다. 한 줄마다 잘린 어두운 색 쌓기나무는 3개이다.", "줄이 5개이므로 어두운 색 쌓기나무 중 잘린 것은 3×5 = 15개이다."]
    });
  })();

  // p62: 5×5×5, 한 칸 10cm, 구멍을 뚫고 남은 입체도형의 부피
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[1, 4], [2, 4], [2, 3], [2, 2], [4, 4], [4, 3], [4, 2], [5, 3]]), top: one([[4, 4], [5, 4], [4, 3], [4, 2], [1, 4], [1, 3], [1, 2]]), right: one([[1, 5], [1, 4], [1, 3], [1, 2], [2, 2], [4, 5], [4, 4], [4, 3], [5, 4]]) };
    solidItem({
      key: "6-2s-u3-practice-62-original", id: "p62", dims: [5, 5, 5], pr: { k: "cab", s: 30, dx: 18, dy: 14 }, panels: { cell: 14, perRow: 5, gapx: 10 },
      intro: "다음 그림의 입체도형은 한 모서리의 길이가 50cm인 정육면체이고, 각각의 면에는 그림과 같이 각 모서리를 10cm마다 5등분하였다. 색칠한 부분을 화살표 방향으로 각각 반대측까지 구멍을 뚫어 놓았을 때, 남아 있는 입체도형의 부피는 몇 cm³인가?",
      label: "한 모서리 50cm 정육면체의 앞면·윗면·오른쪽 면에 색칠한 칸",
      figure: v => {
        const arrow = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), hd = 7, l = [q[0] - hd * Math.cos(a - 0.45), q[1] - hd * Math.sin(a - 0.45)], r = [q[0] - hd * Math.cos(a + 0.45), q[1] - hd * Math.sin(a + 0.45)]; return `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}M${l[0].toFixed(1)} ${l[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${r[0].toFixed(1)} ${r[1].toFixed(1)}" stroke="${INK}" stroke-width="2" fill="none"/>`; };
        const t = v(2.5, 5, 5), r = v(5, 2.5, 2.5), f = v(2.5, 0, 0);
        return boxFig(v, [5, 5, 5], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }) + arrow([t[0], t[1] - 30], [t[0], t[1] - 6]) + arrow([r[0] + 44, r[1]], [r[0] + 14, r[1]]) + arrow([f[0], f[1] + 30], [f[0], f[1] + 8]);
      },
      spec: { mode: "hole", holes, label: "뚫린 정육면체", after: { kind: "volume", total: 125 } },
      answer: "43000cm³",
      solution: ["한 칸은 한 모서리가 10cm인 정육면체이므로 부피가 1000cm³이고, 모두 5×5×5 = 125칸이다.", "층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 뚫린 칸을 센다. 뚫린 칸은 모두 82칸이다.", "남은 칸은 125−82 = 43칸이므로 남아 있는 입체도형의 부피는 43×1000 = 43000cm³이다."]
    });
  })();

  // p63: 5×5×5, 검은색 쌓기나무의 수
  (function () {
    const X5 = [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]];
    solidItem({
      key: "6-2s-u3-practice-63-original", id: "p63", dims: [5, 5, 5], pr: { k: "cab", s: 30, dx: 18, dy: 14 }, panels: { cell: 14, perRow: 5, gapx: 10 },
      intro: "다음 그림과 같이 쌓기나무 125개로 큰 정육면체를 만들었다. 겉면에 검은색 쌓기나무가 있는 줄의 쌓기나무는 반대편 끝까지 모두 검은색이다. 125개의 쌓기나무 중 검은색 쌓기나무는 모두 몇 개인가?",
      label: "한 모서리에 5개씩 쌓은 정육면체와 앞면·윗면·오른쪽 면의 검은색 쌓기나무",
      figure: v => boxFig(v, [5, 5, 5], { dFront: inList(X5), dRight: inList(X5), dTop: inList(X5) }),
      spec: { mode: "dark", holes: { front: X5, right: X5, top: X5 }, label: "검은 쌓기나무" },
      answer: "57개",
      solution: ["검은색 줄은 앞에서 뒤로, 위에서 아래로, 왼쪽에서 오른쪽으로 지나간다. 층마다 위에서 본 모양에서 검은색 쌓기나무의 자리를 표시하고 센다.", "위층부터 검은색 쌓기나무는 5개, 17개, 13개, 17개, 5개이므로 모두 57개이다."]
    });
  })();

  // p64: 5×3×4
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[3, 3], [3, 2], [4, 2]]), top: one([[2, 2], [3, 2], [4, 2]]), right: one([[2, 3]]) };
    solidItem({
      key: "6-2s-u3-practice-64-original", id: "p64", dims: [5, 3, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 12 },
      intro: "쌓기나무로 만든 다음 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?",
      label: "가로 5개, 세로 3개, 높이 4개로 쌓은 직육면체와 색칠된 쌓기나무",
      figure: v => boxFig(v, [5, 3, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "덜어 낸 쌓기나무", after: { kind: "remain", total: 60 } },
      answer: "40개",
      solution: ["쌓기나무는 가로 5개, 세로 3개, 높이 4개이므로 모두 5×3×4 = 60개이다.", "층마다 위에서 본 모양에서 색칠한 줄이 지나가는 자리를 표시하고 덜어 낸 쌓기나무를 센다. 덜어 낸 쌓기나무는 모두 20개이다.", "남아 있는 쌓기나무는 60−20 = 40개이다."]
    });
  })();

  // p66: 4×4×4, 구멍이 뚫린 쌓기나무
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { top: one([[3, 4], [2, 3], [3, 2]]), front: one([[1, 3], [3, 2], [2, 1]]), right: one([[2, 4], [1, 3], [3, 2], [4, 1]]) };
    solidItem({
      key: "6-2s-u3-practice-66-original", id: "p66", dims: [4, 4, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 14 },
      intro: "쌓기나무 64개를 사용하여 다음과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인지 구하여라.",
      label: "한 모서리에 4개씩 쌓은 정육면체와 색칠된 10개의 면",
      figure: v => boxFig(v, [4, 4, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "구멍이 뚫린 쌓기나무" },
      answer: "31개",
      solution: ["층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 센다.", "위층부터 구멍이 뚫린 쌓기나무는 6개, 10개, 7개, 8개이므로 모두 6+10+7+8 = 31개이다."]
    });
  })();

  // p67: 5×5×5 체스판 무늬
  solidItem({
    key: "6-2s-u3-practice-67-original", id: "p67", dims: [5, 5, 5], pr: { k: "iso", size: 26 }, panels: { cell: 14, perRow: 5, gapx: 10 },
    intro: "작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 다음과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?",
    label: "두 가지 색의 쌓기나무를 번갈아 쌓은 5×5×5 정육면체",
    figure: v => boxFig(v, [5, 5, 5], { dTop: (x, y) => (x + y + 4) % 2 === 1, dRight: (y, z) => (4 + y + z) % 2 === 1, dFront: (x, z) => (x + z) % 2 === 1 }),
    spec: { mode: "check", label: "밝은 색 쌓기나무" },
    answer: "63개",
    solution: ["모서리의 쌓기나무는 밝은 색이고, 밝은 색과 어두운 색이 번갈아 놓인다. 층마다 밝은 색 쌓기나무를 센다.", "아래층부터 13개, 12개, 13개, 12개, 13개이므로 어두운 색이 아닌 쌓기나무는 모두 13+12+13+12+13 = 63개이다."]
  });

  /* ================= 4차 3회: 쌓기나무 1개 더 쌓기, 유리 상자, 최소 개수, 맞닿은 쌓기나무 ================= */
  const rot90 = m => m[0].map((_, c) => m.map(r => r[c]).reverse());
  const trimM = m => {
    const rs = m.map((r, i) => (r.some(v => v) ? i : -1)).filter(i => i >= 0), cs = m[0].map((_, j) => (m.some(r => r[j]) ? j : -1)).filter(j => j >= 0);
    return rs.length ? m.slice(rs[0], rs[rs.length - 1] + 1).map(r => r.slice(cs[0], cs[cs.length - 1] + 1)) : [[0]];
  };
  const shapeKey = m => { let t = trimM(m), best = null; for (let i = 0; i < 4; i += 1) { const k = JSON.stringify(t); if (best === null || k < best) best = k; t = rot90(t); } return best; };
  const extClasses = h => {
    const R = h.length, C = h[0].length, g = Array.from({ length: R + 2 }, (_, r) => Array.from({ length: C + 2 }, (_, c) => (h[r - 1] && h[r - 1][c - 1]) || 0)), cl = {};
    for (let r = 0; r < R + 2; r += 1) for (let c = 0; c < C + 2; c += 1) {
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (g[r + a] && g[r + a][c + b] || 0) >= 1);
      if (g[r][c] >= 1 || nb) { const m = g.map(x => x.slice()); m[r][c] += 1; const k = shapeKey(m); (cl[k] = cl[k] || []).push([r, c]); }
    }
    return cl;
  };
  function extItem(key, id, intro, label, h, size, want, answer, solution) {
    if (Object.keys(extClasses(h)).length !== want) throw new Error(`${id} 새 모양 수 불일치`);
    const R = h.length, C = h[0].length, d = isoDims(h, size), cell = 28, bottom = 24 + d.ht, iso = isoStack(h, size, 24, 24, id);
    const px = 24 + d.w + 60, py = 30, pr = R + 2, pc = C + 2;
    let ghost = "";
    for (let r = 0; r < pr; r += 1) for (let c = 0; c < pc; c += 1) ghost += `<rect data-g="plan" data-r="${r}" data-c="${c}" x="${px + c * cell}" y="${py + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    const W = Math.ceil(px + pc * cell + 20), H = Math.ceil(Math.max(d.ht + 48, py + pr * cell + 20));
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, iso.svg + ghost + `<g data-ext='${JSON.stringify({ h })}'></g>`, Math.min(W, 640), id),
      answer, solution: solution.map(P).join(""), contract: "single-value"
    };
  }
  extItem("6-2s-u3-e4-example-2", "t35", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 본다.)",
    "쌓기나무 3개를 한 줄로 붙여 쌓은 모양", [[1, 1, 1]], 34, 6, "6가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "한 줄의 끝에 이어 붙이면 1가지, 옆에 붙이면 ㄱ자 모양 2가지와 ㅗ자 모양 1가지, 위에 얹으면 끝에 얹는 것 1가지와 가운데에 얹는 것 1가지이다. 모두 6가지이다."]);
  extItem("6-2s-u3-e4-mission-5", "t42", "다음 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 4개를 ㅗ자로 쌓은 모양", [[0, 1, 0], [1, 1, 1]], 34, 12, "12가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "바닥 옆에 붙이는 모양은 8가지, 쌓기나무 위에 얹는 모양은 4가지이므로 모두 12가지이다."]);
  extItem("6-2s-u3-practice-58-original", "p58", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 5개를 쌓아 만든 모양", [[2, 1], [1, 1]], 36, 11, "11가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "만들 수 있는 새로운 모양은 모두 11가지이다."]);
  extItem("6-2s-u3-practice-59-original", "p59", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 4개를 ㄱ자로 쌓은 모양", [[1, 0, 0], [1, 1, 1]], 34, 13, "13가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "만들 수 있는 서로 다른 모양은 모두 13가지이다."]);
  extItem("6-2s-u3-practice-60-original", "p60", "쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "바닥에 3개를 한 줄로 놓고 왼쪽 끝 앞에 1개, 가운데 위에 1개를 더 쌓은 쌓기나무 5개 모양", [[1, 2, 1], [1, 0, 0]], 34, 13, "13가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "바닥 옆에 붙이는 모양은 9가지, 쌓기나무 위에 얹는 모양은 4가지이므로 모두 9+4 = 13가지이다."]);

  // p31: 위·앞·옆에서 본 모양에서 필요한 쌓기나무의 최소 개수
  (function () {
    const topC = [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]], front = [2, 1, 3], side = [2, 3, 1]; // side: 앞쪽 줄부터
    let best = Infinity;
    const vals = topC.map(() => [1, 2, 3]), combos = vals.reduce((a, v) => a.flatMap(x => v.map(y => [...x, y])), [[]]);
    combos.forEach(cv => {
      const h = Array.from({ length: 3 }, () => [0, 0, 0]); topC.forEach(([r, c], i) => { h[r][c] = cv[i]; });
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) best = Math.min(best, cv.reduce((a, b) => a + b, 0));
    });
    if (best !== 8) throw new Error("확인학습 31번 계산 불일치");
    const cell = 30, gx = [30, 190, 350], y0 = 30;
    const view = (name, x, fills) => roundBox(x - 14, y0 - 14, 3 * cell + 28, 3 * cell + 28) + grid(name, x, y0, 3, 3, cell, fills);
    const frontFills = front.flatMap((hgt, c) => Array.from({ length: hgt }, (_, k) => [2 - k, c])), sideFills = side.flatMap((hgt, c) => Array.from({ length: hgt }, (_, k) => [2 - k, c]));
    const body = view("top", gx[0], topC) + view("front", gx[1], frontFills) + view("side", gx[2], sideFills)
      + text(gx[0] + 45, y0 + 3 * cell + 40, "위", 15) + text(gx[1] + 45, y0 + 3 * cell + 40, "앞", 15) + text(gx[2] + 45, y0 + 3 * cell + 40, "옆", 15);
    entries["6-2s-u3-practice-31-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓으려고 한다. 필요한 쌓기나무는 최소한 몇 개인가?")
        + svg("0 0 480 190", "위, 앞, 오른쪽 옆에서 본 모양", body, 480, "p31"),
      answer: "8개",
      solution: P("위에서 본 모양은 5칸이므로 칸마다 쌓기나무가 적어도 1개씩 있다.")
        + P("앞에서 본 높이는 왼쪽부터 2칸, 1칸, 3칸이고 오른쪽 옆에서 본 높이는 앞쪽 줄부터 2칸, 3칸, 1칸이다.")
        + P("왼쪽 줄 앞칸에 2개, 오른쪽 줄의 가운데 칸에 3개를 쌓고 나머지 칸은 1개씩 쌓으면 모양이 모두 맞는다. 필요한 쌓기나무는 최소 2+1+1+3+1 = 8개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 유리 상자: t37(3×3×4), p68(3×2×3). 두 방향에서 본 모양으로 어두운 상자를 정하고 다른 방향의 모양을 그린다.
  function glassItem(cfg) {
    const { key, id, intro, label, dims, size, boxes, answer, solution, letters, topLabel, frontLabel, ansLabel, grids } = cfg, [X, Y, Z] = dims;
    const m = makePr({ k: "iso", size }, dims, 30, 24), v = prFn(m.arr), cell = 24;
    const L = (tag, p, lx, ly) => text(v(...p)[0] + lx, v(...p)[1] + ly, tag, 15);
    const fig = boxFig(v, dims)
      + L("A", [0, Y, Z], -2, -8) + L("B", [0, 0, Z], -14, 0) + L("C", [X, 0, Z], 12, -6) + L("D", [X, Y, Z], 12, 2)
      + L("E", [0, 0, 0], -14, 14) + L("F", [X, 0, 0], 0, 20) + L("G", [X, Y, 0], 12, 14);
    const gx = Math.ceil(30 + m.w + 70), gy = 40, gap = 56;
    const tx = gx, fx = gx + X * cell + gap, ax = fx + X * cell + gap;
    const topDark = [...new Set(boxes.map(([x, d]) => `${Y - 1 - d},${x}`))].map(s => s.split(",").map(Number)); // 위에서 본 모양: 행 = 뒤→앞
    const frontDark = [...new Set(boxes.map(([x, , r]) => `${r},${x}`))].map(s => s.split(",").map(Number));
    const body = fig
      + grid("top", tx, gy, X, Y, cell, topDark) + text(tx + X * cell / 2, gy - 10, topLabel, 14) + text(tx - 10, gy + 14, "A", 13) + text(tx + X * cell + 10, gy + 14, "D", 13) + text(tx - 10, gy + Y * cell + 6, "B", 13) + text(tx + X * cell + 10, gy + Y * cell + 6, "C", 13)
      + grid("front", fx, gy, X, Z, cell, frontDark) + text(fx + X * cell / 2, gy - 10, frontLabel, 14) + text(fx - 10, gy + 14, "B", 13) + text(fx + X * cell + 10, gy + 14, "C", 13) + text(fx - 10, gy + Z * cell + 6, "E", 13) + text(fx + X * cell + 10, gy + Z * cell + 6, "F", 13)
      + roundBox(ax - 12, gy - 12, Y * cell + 24, Z * cell + 24) + grid("ans", ax, gy, Y, Z, cell, []) + text(ax + Y * cell / 2, gy + Z * cell + 28, ansLabel, 14);
    const H = Math.ceil(Math.max(m.h + 70, gy + Z * cell + 44)), W = Math.ceil(ax + Y * cell + 24);
    const ansBody = body + [...new Set(boxes.map(([x, d, r]) => `${r},${d}`))].map(s => { const [r, c] = s.split(",").map(Number); return `<rect x="${ax + c * cell}" y="${gy + r * cell}" width="${cell}" height="${cell}" fill="#bdbdbd" stroke="${INK}" stroke-width="1.6"/>`; }).join("");
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, body + `<g data-spec='${JSON.stringify({ mode: "glass", dims, boxes, top: "top", front: "front", ans: "ans", X, Y, Z })}'></g>`, Math.min(W, 640), id),
      answer, answerVisual: svg(`0 0 ${W} ${H}`, ansLabel, ansBody, Math.min(W, 640)), solution: solution.map(P).join(""), contract: "diagram"
    };
  }
  // boxes: [x(왼→오), 앞에서 몇 칸 뒤(0=앞), 위에서 몇째 층(0=맨 위)]
  glassItem({
    key: "6-2s-u3-e4-example-4", id: "t37", dims: [3, 3, 4], size: 26, topLabel: "위", frontLabel: "앞", ansLabel: "CFGD의 정면",
    boxes: [[0, 2, 1], [0, 2, 3], [1, 1, 0], [1, 1, 2], [2, 0, 0], [2, 0, 3]],
    intro: "정육면체 모양의 36개의 투명한 유리 상자로 오른쪽 그림과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.",
    label: "36개의 투명한 유리 상자로 만든 직육면체, 위에서 본 모양, 앞에서 본 모양과 그릴 빈 모눈",
    answer: "어두운 칸 6개 (정답 그림 참고)",
    solution: ["위에서 본 모양은 어두운 상자가 대각선으로 3줄 있고, 앞에서 본 모양은 어두운 칸이 1층 가운데·오른쪽, 2층 왼쪽, 3층 가운데, 4층 양쪽 끝이다.", "왼쪽 줄에는 어두운 상자가 뒤쪽에, 가운데 줄에는 가운데에, 오른쪽 줄에는 앞쪽에 있으므로 어두운 상자의 위치가 하나로 정해진다.", "CFGD의 정면에서 보면 왼쪽이 앞쪽이다. 위에서부터 1층은 앞쪽·가운데, 2층은 뒤쪽, 3층은 가운데, 4층은 앞쪽·뒤쪽이 어둡다."]
  });
  glassItem({
    key: "6-2s-u3-practice-68-original", id: "p68", dims: [3, 2, 3], size: 30, topLabel: "(가)", frontLabel: "(나)", ansLabel: "CFGD의 정면",
    boxes: [[0, 0, 0], [1, 1, 1], [1, 1, 2], [2, 1, 1]],
    intro: "크기가 같은 정육면체 모양의 투명한 유리상자 18개로 오른쪽 그림과 같이 직육면체를 만들었다. 이 중에서 적당히 몇 개의 유리상자를 빼내고 같은 크기의 검은색 상자로 바꾸어 넣었다. 이 직육면체 위에서 직사각형 ABCD를 내려다 보았을 때의 모양을 (가), 이 직육면체를 정사각형 BEFC의 정면에서 보았을 때의 모양을 (나)라고 하면 (가)와 (나)는 아래와 같다. 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때의 모양을 그려라.",
    label: "18개의 투명한 유리상자로 만든 직육면체, (가), (나)와 그릴 빈 모눈",
    answer: "검은 칸 3개 (정답 그림 참고)",
    solution: ["(가)에서 검은색 상자는 앞줄 첫째 칸과 뒷줄 둘째·셋째 칸에 있고, (나)에서 검은색 칸은 1층 첫째, 2층 둘째·셋째, 3층 둘째이다.", "첫째 줄의 검은색 상자는 앞쪽 맨 위에, 둘째·셋째 줄의 검은색 상자는 뒤쪽에 있어 위치가 하나로 정해진다.", "CFGD의 정면에서 보면 왼쪽이 앞쪽이다. 위에서부터 1행은 왼쪽, 2행은 오른쪽, 3행은 오른쪽 칸이 검은색이다."]
  });

  // p65: 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무의 수
  (function () {
    const colored = [[2, 0, 3], [0, 0, 0], [2, 2, 1], [2, 3, 0], [1, 3, 3], [0, 1, 3], [1, 1, 3]], dims = [3, 4, 4], key = c => c.join();
    const cset = new Set(colored.map(key)), adj = new Set();
    colored.forEach(([x, y, z]) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([a, b, c]) => { const q = [x + a, y + b, z + c]; if (q[0] >= 0 && q[0] < 3 && q[1] >= 0 && q[1] < 4 && q[2] >= 0 && q[2] < 4 && !cset.has(key(q))) adj.add(key(q)); }));
    if (adj.size !== 20) throw new Error("확인학습 65번 계산 불일치");
    solidItem({
      key: "6-2s-u3-practice-65-original", id: "p65", dims, pr: { k: "iso", size: 30 }, panels: { cell: 22, perRow: 4, gapx: 16 },
      intro: "쌓기나무를 쌓아 직육면체 모양을 만들었다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무는 모두 몇 개인가? (단, 색칠된 쌓기나무는 제외하고, 한 개의 쌓기나무는 한 번만 센다.)",
      label: "가로 3개, 세로 4개, 높이 4개로 쌓은 직육면체와 색칠된 쌓기나무 7개",
      figure: v => boxFig(v, dims, { dTop: (x, y) => cset.has(key([x, y, 3])), dFront: (x, z) => cset.has(key([x, 0, z])), dRight: (y, z) => cset.has(key([2, y, z])) }),
      spec: { mode: "adj", colored, label: "맞닿은 쌓기나무" },
      answer: "20개",
      solution: ["쌓기나무는 가로 3개, 세로 4개, 높이 4개이다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무를 층마다 위에서 본 모양에 표시하고 센다.", "위층부터 맞닿은 쌓기나무는 7개, 5개, 4개, 4개이므로 모두 7+5+4+4 = 20개이다. 색칠된 쌓기나무는 세지 않고, 한 개는 한 번만 센다."]
    });
  })();
// @@4CHA-END

  // ---- 2026-12-16 5차: 개념탐구 2(쌓기나무의 개수), 확인학습 7·14번 ----
  // 개념탐구 2: 보이는 쌓기나무(그림)와 뒤쪽에 가려져 보이지 않을 수 있는 칸. 높이 배열의 행은 뒤 → 앞, 열은 왼쪽 → 오른쪽.
  // 코드로 전수 확인: 5×5 자리에서 같은 그림이 보이는 모든 쌓기 방법의 개수는 11~18개(가려진 칸은 뒤쪽 6칸, 최대 7개 추가).
  const T12_BASE = [[0, 0, 0, 0], [0, 0, 2, 2], [0, 2, 3, 0], [0, 2, 0, 0]];
  const T12_CAP = [[1, 1, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]];
  (function () {
    const sum = a => a.flat().reduce((x, y) => x + y, 0);
    const max = T12_BASE.map((row, r) => row.map((v, c) => v + T12_CAP[r][c]));
    if (sum(T12_BASE) !== 11 || sum(T12_CAP) !== 7 || sum(max) !== 18) throw new Error("개념탐구 2 계산 불일치");
    const iso = isoStack(T12_BASE, 34, 30, 24, "t12");
    const w = 640, hgt = 168;  // 그림 위쪽의 빈 격자 부분은 잘라내고, 오른쪽 빈 곳은 판서 그림 자리
    entries["6-2s-u3-e2-exploration"] = {
      prompt: P("오른쪽 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않을 수 있다. 사용된 쌓기나무의 개수가 될 수 있는 자연수를 모두 구하여라.")
        + svg(`0 78 ${w} ${hgt}`, "세 개의 기둥(가운데가 가장 높음)과 그 뒤 낮은 두 칸이 보이는 쌓기나무 모양", iso.svg, w, "t12"),
      answer: "11, 12, 13, 14, 15, 16, 17, 18",
      solution: P("그림에서 보이는 쌓기나무는 2+2+3+2+2 = 11개이다. 뒤쪽의 앞 기둥에 가려져 보이지 않는 자리에는 가려지는 만큼 더 쌓을 수 있고, 가장 많이 쌓으면 모두 7개를 더 쌓는다. 따라서 가장 적을 때는 11개, 가장 많을 때는 11+7 = 18개이고, 가려진 자리에 1개씩 늘려 가며 쌓으면 그 사이의 개수도 모두 가능하다. 사용된 쌓기나무의 개수가 될 수 있는 수는 11, 12, 13, 14, 15, 16, 17, 18이다."),
      contract: "finite-set"
    };
  })();

  // 확인학습 7번: 쌓기나무 6개 + ①②③ 자리에 1·2·1개 더 쌓은 모양을 앞에서 본 모양
  (function () {
    const h = [[3, 0, 0], [1, 0, 0], [2, 0, 0]];       // 처음 쌓은 6개(뒤 → 앞)
    const after = [[3, 2, 0], [1, 1, 1], [2, 0, 0]];   // ① 1개, ② 2개, ③ 1개를 더 쌓은 뒤
    const front = frontView(after);
    if (total(h) !== 6 || total(after) !== 10 || front.join() !== "3,2,1") throw new Error("확인학습 7번 계산 불일치");
    const size = 34, ox = 26, oy = 40, n = 5, cell = 30, gx = 330, gy = 40;
    const iso = isoStack(h, size, ox, oy, "p7");
    const R = 3, hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + R * d + 3 * size;
    const v = (x, y) => [ox + (x + y) * hh, baseY + (x - y) * d];
    const tile = (x, y, no) => {
      const pts = [v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)].map(p => p.map(q => q.toFixed(1)).join(",")).join(" ");
      const [cx, cy] = v(x + .5, y + .5);
      return `<polygon points="${pts}" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>` + text(cx.toFixed(1), (cy + 5).toFixed(1), no, 15);
    };
    const body = answered => iso.svg + tile(1, 1, "①") + tile(1, 2, "②") + tile(2, 1, "③")
      + text(26, 40 + iso.height + 8, "앞", 15) + text(ox + iso.width + 14, 40 + iso.height + 8, "옆", 15)
      + grid("front", gx, gy, n, n, cell, answered ? bottomFills(front, n) : []) + text(gx + n * cell / 2, gy - 10, "앞", 15);
    const vb = `0 0 ${gx + n * cell + 30} ${Math.ceil(40 + iso.height + 24)}`;
    entries["6-2s-u3-practice-7-original"] = {
      prompt: P("다음 그림은 쌓기나무 6개를 쌓아 만든 모양이다. 쌓기나무를 ①번 자리에 1개, ②번 자리에 2개, ③번 자리에 1개를 더 쌓았다. 쌓은 모양을 앞에서 본 모양을 그려 보아라.")
        + svg(vb, "쌓기나무 6개로 만든 모양, 바닥의 ①②③ 자리, 앞에서 본 모양을 그릴 빈 모눈", body(false), 640, "p7"),
      answer: "앞에서 본 모양은 왼쪽부터 3층·2층·1층 (정답 그림 참고)",
      answerVisual: svg(vb, "앞에서 본 모양: 왼쪽부터 3층, 2층, 1층", body(true), 640),
      solution: P("처음 쌓은 6개에 ①번 자리 1개, ②번 자리 2개, ③번 자리 1개를 더 쌓으면 모두 10개이다. 앞에서 보면 세로줄마다 가장 높게 쌓인 쌓기나무만 보인다. 왼쪽 줄은 3층, 가운데 줄은 ②번 자리의 2층, 오른쪽 줄은 ③번 자리의 1층이므로 왼쪽부터 3층, 2층, 1층이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 14번: 위 2×2, 앞·옆이 모두 2칸×3층인 쌓기나무 모양이 몇 가지인가(돌려서 같은 것은 한 가지)
  (function () {
    const rot = m => [m[2], m[0], m[3], m[1]];
    const cfgs = [];
    for (const m of product([1, 2, 3], 4)) if (Math.max(m[0], m[1]) === 3 && Math.max(m[2], m[3]) === 3 && Math.max(m[0], m[2]) === 3 && Math.max(m[1], m[3]) === 3) cfgs.push(m);
    const canon = m => { const all = []; let x = m; for (let k = 0; k < 4; k += 1) { all.push(x.join("")); x = rot(x); } return all.sort()[0]; };
    const classes = new Set(cfgs.map(canon));
    if (cfgs.length !== 17 || classes.size !== 6) throw new Error("확인학습 14번 계산 불일치");
    const cell = 44, topX = 20, topY = 36, fx = 190, sx = 330;
    // 본 모양 그림: 칸 선이 모두 실선인 직사각형(2칸 × 층 수)
    const solid = (name, x, y, cols, rows) => {
      let q = "";
      for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) q += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
      return q;
    };
    const body = solid("top14", topX, topY, 2, 2) + text(topX + cell, topY + 3 * cell + 20, "위", 15)
      + solid("front14", fx, topY, 2, 3) + text(fx + cell, topY + 3 * cell + 20, "앞", 15)
      + arrowLeft(sx - 14, topY + 1.5 * cell, 26)
      + solid("side14", sx, topY, 2, 3) + text(sx + cell, topY + 3 * cell + 20, "옆", 15);
    entries["6-2s-u3-practice-14-original"] = {
      prompt: P("쌓기나무를 차곡차곡 쌓은 입체를 위, 앞, 오른쪽 옆에서 본 모양이 각각 다음과 같다. 쌓기나무를 쌓은 모양이 다른 것은 모두 몇 가지인가? (단, 돌려 놓아 같은 것은 한 가지로 본다.)")
        + svg(`0 0 ${sx + 2 * cell + 20} ${topY + 3 * cell + 150}`, "위에서 본 2×2칸 모양, 앞에서 본 2칸 3층 모양, 오른쪽 옆에서 본 2칸 3층 모양", body, 560, "p14"),
      answer: "6가지",
      solution: P("앞에서 본 모양과 옆에서 본 모양이 모두 2칸 3층이므로 위에서 본 2×2칸에 쌓은 수는 1, 2, 3 중 하나이고 앞쪽 줄·뒤쪽 줄·왼쪽 줄·오른쪽 줄마다 3이 적어도 하나 있어야 한다. 이런 쌓는 방법은 17가지이다. 돌려서 같은 것끼리 묶으면 3이 대각선 두 곳일 때 나머지 두 칸이 1·1, 2·2, 1·2인 3가지, 3이 세 곳일 때 나머지 한 칸이 1 또는 2인 2가지, 네 칸이 모두 3인 1가지로 모두 6가지이다."),
      contract: "single-value"
    };
  })();

  function register() {
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    return api;
  }
  const api = { entries, register };
  return api;
});
