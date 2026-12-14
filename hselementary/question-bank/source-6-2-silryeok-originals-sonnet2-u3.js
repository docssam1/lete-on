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

  function register() {
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    return api;
  }
  const api = { entries, register };
  return api;
});
