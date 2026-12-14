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

  function register() {
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    return api;
  }
  const api = { entries, register };
  return api;
});
