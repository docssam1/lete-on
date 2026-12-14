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
    const size = opt.size, iso = isoStack(h, size, 30, 40, id), n = opt.grid, cell = opt.cell;
    const top = cellsOf(h).map(([r, c]) => [r + opt.topShift[0], c + opt.topShift[1]]);
    const front = frontView(h), side = sideView(h);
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
    entries[`6-2s-u3-practice-${no}-original`] = {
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
  function paintTableItem(no, id, intro, h, size, ox, answerFreq, label, solution) {
    const { freq } = paintFaces(h, true), iso = isoStack(h, size, ox, 16, id);
    if (freq.join() !== answerFreq.join() || iso.count !== total(h)) throw new Error(`확인학습 ${no}번 계산 불일치`);
    const tx = 20 + iso.width + ox + 40, W = Math.max(640, tx + 6 * 52 + 12), ty = 40 + iso.height / 2 - 40;
    const body = answered => iso.svg + faceTable("table", tx, ty, 52, 38, answered ? freq : null);
    const vb = `0 0 ${W} ${Math.ceil(iso.height + 40)}`;
    entries[`6-2s-u3-practice-${no}-original`] = {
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

  function register() {
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    return api;
  }
  const api = { entries, register };
  return api;
});
