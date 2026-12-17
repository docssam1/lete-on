// 2026-12-17: 6-1 심화 확인학습 원문 데이터 (작업 묶음 p8). 항목 형식과 규칙은 source-6-1-simhwa-practice.js 머리말을 본다.
// 1단원 확인학습 1~8번(채점본 스캔 56쪽 = 인쇄 64쪽), 2단원 확인학습 1~8번(깨끗한 판 69쪽 = 인쇄 69쪽; 채점본에는 이 쪽이 빠져 있음. page 61 → 인쇄 69).
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA61_PRACTICE = root.HSE_SIMHWA61_PRACTICE || {};
  const p = t => `<p>${t}</p>`;
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mx = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n, d)}</span>`;
  const box = t => `<div style="border:1.5px solid #222;border-radius:6px;padding:10px 16px;margin:8px auto;max-width:92%;text-align:center">${t}</div>`;
  const sq = '<span style="display:inline-block;width:.8em;height:.8em;border:1.2px solid #222;vertical-align:-.1em"></span>';
  // 2x2 행렬 모양 기호(큰 세로선)
  const det = (a, b, c, d, gap) => `<span style="display:inline-grid;grid-template-columns:auto auto;gap:${gap || "6px 22px"};align-items:center;justify-items:center;border-left:1.5px solid #222;border-right:1.5px solid #222;padding:2px 12px;vertical-align:middle">${[a, b, c, d].map(v => `<span>${v}</span>`).join("")}</span>`;
  const card = n => `<span style="display:inline-block;border:2px solid #555;border-radius:5px;background:#eee;padding:2px 10px;margin:0 2px;font-weight:700;font-size:1.15em">${n}</span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (vb, label, body, maxw) => `<svg viewBox="${vb}" style="width:100%;max-width:${maxw}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const S = "stroke:#222;stroke-width:3;fill:none;stroke-linejoin:round";
  const D = "stroke:#222;stroke-width:2.4;fill:none;stroke-dasharray:9 7";
  const ln = (x1, y1, x2, y2, st) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${st || S}"/>`;
  const pl = (pts, st) => `<polyline points="${pts.map(q => q.join(",")).join(" ")}" style="${st || S}"/>`;
  const pg = (pts, st) => `<polygon points="${pts.map(q => q.join(",")).join(" ")}" style="${st}"/>`;
  const tx = (x, y, t, sz, a) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" font-size="${sz || 40}" fill="#222" style="font-family:inherit">${t}</text>`;

  // ---------------- 1단원 분수의 나눗셈 ----------------
  P["6-1-u1-practice-1"] = {
    unit: 1, number: 1, page: 56,
    name: "분수 나눗셈 계산",
    prompt: p("다음을 계산하세요.") + p(`(1) ${ff(8, 9)} ÷ 6`) + p(`(2) ${mx(3, 3, 8)} ÷ 9`) + p(`(3) ${ff(4, 9)} ÷ 4 × 18`) + p(`(4) ${mx(1, 3, 4)} ÷ 14 × 12`),
    answer: `(1) ${ff(4, 27)} (2) ${ff(3, 8)} (3) 2 (4) ${mx(1, 1, 2)}`,
    solution: p(`(1) ${ff(8, 9)} ÷ 6 = ${ff(8, 9)} × ${ff(1, 6)} = ${ff(4, 27)}`) + p(`(2) ${mx(3, 3, 8)} ÷ 9 = ${ff(27, 8)} × ${ff(1, 9)} = ${ff(3, 8)}`) + p(`(3) 앞에서부터 계산합니다. ${ff(4, 9)} ÷ 4 = ${ff(1, 9)}, ${ff(1, 9)} × 18 = 2`) + p(`(4) ${mx(1, 3, 4)} ÷ 14 = ${ff(7, 4)} × ${ff(1, 14)} = ${ff(1, 8)}, ${ff(1, 8)} × 12 = ${mx(1, 1, 2)}`)
  };
  P["6-1-u1-practice-2"] = {
    unit: 1, number: 2, page: 56,
    name: "기호의 값으로 식 계산",
    prompt: p(`㉠ = ${mx(4, 3, 8)}, ㉡ = 25, ㉢ = 7일 때, ${ff("㉠", "㉡")} × ㉢의 값을 구하세요.`),
    answer: mx(1, 9, 40),
    solution: p(`${ff("㉠", "㉡")} = ${mx(4, 3, 8)} ÷ 25 = ${ff(35, 8)} × ${ff(1, 25)} = ${ff(7, 40)}입니다.`) + p(`${ff(7, 40)} × 7 = ${ff(49, 40)} = ${mx(1, 9, 40)}`)
  };
  P["6-1-u1-practice-3"] = {
    unit: 1, number: 3, page: 56,
    name: "분수의 합을 20으로 나누기",
    prompt: p("다음을 계산하세요.") + p(`( ${ff(1, 12)} + ${ff(1, 20)} + ${ff(1, 30)} + …… + ${ff(1, 132)} + ${ff(1, 156)} ) ÷ 20`),
    answer: ff(1, 78),
    solution: p(`분모가 12 = 3×4, 20 = 4×5, 30 = 5×6, …, 156 = 12×13이므로 ${ff(1, 12)} = ${ff(1, 3)} − ${ff(1, 4)}, ${ff(1, 20)} = ${ff(1, 4)} − ${ff(1, 5)}처럼 나타냅니다.`) + p(`더하면 가운데가 모두 사라져 ${ff(1, 3)} − ${ff(1, 13)} = ${ff(10, 39)}이고, ${ff(10, 39)} ÷ 20 = ${ff(1, 78)}입니다.`)
  };
  P["6-1-u1-practice-4"] = {
    unit: 1, number: 4, page: 56,
    name: "계산 결과가 큰 순서",
    prompt: p("다음 중 계산 결과가 가장 큰 것부터 차례로 기호를 쓰세요. (단, " + sq + "는 같은 분수이다.)") +
      box(`<div style="display:grid;grid-template-columns:auto auto;justify-content:center;gap:14px 44px;text-align:left"><span>㉠ ${sq} × ${ff(1, 3)} ÷ 3</span><span>㉡ ${sq} ÷ 12 × 2</span><span>㉢ ${sq} × ${ff(2, 5)} ÷ 4</span><span>㉣ ${sq} ÷ 6 × ${ff(3, 7)}</span></div>`),
    answer: "㉡, ㉠, ㉢, ㉣",
    solution: p(`${sq}에 곱하는 수로 바꿉니다. ㉠ ${ff(1, 3)} × ${ff(1, 3)} = ${ff(1, 9)}, ㉡ ${ff(1, 12)} × 2 = ${ff(1, 6)}, ㉢ ${ff(2, 5)} × ${ff(1, 4)} = ${ff(1, 10)}, ㉣ ${ff(1, 6)} × ${ff(3, 7)} = ${ff(1, 14)}`) + p(`같은 수 ${sq}에 곱하는 수가 클수록 결과가 크므로 ${ff(1, 6)} > ${ff(1, 9)} > ${ff(1, 10)} > ${ff(1, 14)}, 즉 ㉡, ㉠, ㉢, ㉣ 순서입니다.`)
  };
  P["6-1-u1-practice-5"] = {
    unit: 1, number: 5, page: 56,
    name: "수 카드로 만든 나눗셈의 몫",
    prompt: p("아래의 5장의 수 카드 중 4장을 골라 한 번씩만 사용하여 (대분수) ÷ (자연수)를 만들려고 합니다. 만들 수 있는 나눗셈의 몫이 가장 클 때와 가장 작을 때의 몫을 각각 기약분수로 나타내세요.") +
      `<p style="text-align:center">${card(2)}, ${card(3)}, ${card(4)}, ${card(5)}, ${card(6)}</p>`,
    answer: `가장 클 때 ${mx(3, 2, 5)}, 가장 작을 때 ${ff(13, 30)}`,
    solution: p(`몫이 가장 크려면 나누는 수를 가장 작은 2로 하고, 남은 3, 4, 5, 6으로 가장 큰 대분수 ${mx(6, 4, 5)}를 만듭니다. ${mx(6, 4, 5)} ÷ 2 = ${ff(34, 5)} × ${ff(1, 2)} = ${mx(3, 2, 5)}`) +
      p(`몫이 가장 작으려면 나누는 수를 가장 큰 6으로 하고, 남은 2, 3, 4, 5로 가장 작은 대분수 ${mx(2, 3, 5)}를 만듭니다. ${mx(2, 3, 5)} ÷ 6 = ${ff(13, 5)} × ${ff(1, 6)} = ${ff(13, 30)}`)
  };
  P["6-1-u1-practice-6"] = {
    unit: 1, number: 6, page: 56,
    name: "약속에 따라 □ 구하기",
    prompt: p(`${det("ㄱ", "ㄴ", "ㄷ", "ㄹ", "0 16px")} = ㄱ × ㄹ − ㄴ × ㄷ 이라고 약속할 때, ${sq} 안에 알맞은 수를 구하세요.`) +
      box(`${det("5", mx(1, 1, 4), ff(1, 10), sq)} × 3 = ${ff(3, 4)}`),
    answer: ff(3, 40),
    solution: p(`약속에 따라 ${det("5", mx(1, 1, 4), ff(1, 10), sq)} = 5 × ${sq} − ${mx(1, 1, 4)} × ${ff(1, 10)} = 5 × ${sq} − ${ff(1, 8)}입니다.`) + p(`(5 × ${sq} − ${ff(1, 8)}) × 3 = ${ff(3, 4)}이므로 5 × ${sq} − ${ff(1, 8)} = ${ff(3, 4)} ÷ 3 = ${ff(1, 4)}, 5 × ${sq} = ${ff(3, 8)}, ${sq} = ${ff(3, 8)} ÷ 5 = ${ff(3, 40)}입니다.`)
  };
  P["6-1-u1-practice-7"] = {
    unit: 1, number: 7, page: 56,
    name: "약속 ★, △의 값",
    prompt: p("가 ★ 나 = 가 ÷ 나, 가 △ 나 = 가 + (나 ÷ 3)이라고 약속할 때, 다음의 값을 구하세요.") + box(`( ${mx(9, 3, 11)} ★ 6 ) △ ( ${mx(8, 4, 7)} ★ 5 )`),
    answer: mx(2, 9, 77),
    solution: p(`${mx(9, 3, 11)} ★ 6 = ${ff(102, 11)} ÷ 6 = ${ff(17, 11)}, ${mx(8, 4, 7)} ★ 5 = ${ff(60, 7)} ÷ 5 = ${ff(12, 7)}입니다.`) + p(`${ff(17, 11)} △ ${ff(12, 7)} = ${ff(17, 11)} + (${ff(12, 7)} ÷ 3) = ${ff(17, 11)} + ${ff(4, 7)} = ${ff(119, 77)} + ${ff(44, 77)} = ${ff(163, 77)} = ${mx(2, 9, 77)}`)
  };
  P["6-1-u1-practice-8"] = {
    unit: 1, number: 8, page: 56,
    name: "몫이 0.05보다 큰 것의 개수",
    prompt: p("다음 중 나눗셈의 몫이 0.05보다 큰 것은 모두 몇 개인가요?") + `<p style="text-align:center">${ff(4, 25)} ÷ 2, ${ff(5, 25)} ÷ 3, ${ff(6, 25)} ÷ 4, ……, ${ff(23, 25)} ÷ 21, ${ff(24, 25)} ÷ 22</p>`,
    answer: "6개",
    solution: p(`식은 ${ff("(▲ + 2)", 25)} ÷ ▲ 꼴이고 ▲는 2부터 22까지입니다. 0.05 = ${ff(1, 20)}입니다.`) + p(`${ff("(▲ + 2)", 25)} ÷ ▲ > ${ff(1, 20)}에서 20 × (▲ + 2) > 25 × ▲, 40 > 5 × ▲, 즉 ▲ < 8입니다. ▲ = 2, 3, 4, 5, 6, 7이므로 6개입니다. (▲ = 8이면 ${ff(10, 25)} ÷ 8 = 0.05로 같습니다.)`)
  };

  // ---------------- 2단원 각기둥과 각뿔 (인쇄 69쪽) ----------------
  const fig1 = svg("700 430 500 590", "삼각기둥의 모서리를 잘라 만든 전개도", [
    pl([[728, 577], [797, 452], [868, 577]]), ln(728, 577, 868, 577, D),
    pl([[868, 577], [1160, 577], [1160, 873], [1013, 873]]), pl([[728, 577], [728, 873], [1013, 873]]),
    ln(868, 577, 868, 873, D), ln(1013, 577, 1013, 873, D), ln(1013, 873, 1160, 873, D),
    pl([[1013, 873], [1090, 998], [1160, 873]])
  ].join(""), 240);
  const gray = "stroke:#222;stroke-width:3;fill:#e6e6e6;stroke-linejoin:round";
  const fig3 = svg("740 430 460 500", "삼각기둥의 전개도", [
    pg([[765, 577], [903, 577], [1045, 577], [1045, 717], [903, 717], [765, 717]], "fill:#e6e6e6;stroke:none"),
    pg([[765, 577], [834, 457], [903, 577]], "fill:#e6e6e6;stroke:none"),
    pg([[903, 717], [1045, 717], [978, 833]], "fill:#e6e6e6;stroke:none"),
    pg([[1045, 717], [978, 833], [1094, 900], [1161, 784]], "fill:#e6e6e6;stroke:none"),
    pl([[765, 577], [765, 717], [903, 717]]), pl([[903, 577], [1045, 577], [1045, 717]]),
    pl([[765, 577], [834, 457], [903, 577]]), ln(765, 577, 903, 577, D), ln(903, 577, 903, 717, D), ln(903, 717, 1045, 717, D),
    pl([[903, 717], [978, 833]]), ln(1045, 717, 978, 833, D), pl([[978, 833], [1094, 900], [1161, 784], [1045, 717]])
  ].join(""), 240);
  const hexTop = [[742, 1635], [692, 1548], [742, 1462], [842, 1462], [892, 1548], [842, 1635]];
  const hexBot = [[1142, 1838], [1092, 1925], [1142, 2011], [1242, 2011], [1292, 1925], [1242, 1838]];
  const fig4 = svg("630 1440 680 600", "육각기둥의 전개도", [
    pg(hexTop, gray), pg(hexBot, gray),
    pg([[642, 1635], [1242, 1635], [1242, 1838], [642, 1838]], gray),
    ...[742, 842, 942, 1042, 1142].map(x => ln(x, 1635, x, 1838, D)),
    ln(742, 1635, 842, 1635, D), ln(1142, 1838, 1242, 1838, D),
    tx(792, 1565, "6", 44), tx(1192, 1935, "㉣", 44),
    ...[["1", 692], ["7", 792], ["4", 892], ["㉠", 992], ["㉡", 1092], ["㉢", 1192]].map(([t, x]) => tx(x, 1750, t, 44))
  ].join(""), 300);
  const TH = "stroke:#222;stroke-width:4.5;fill:none;stroke-linejoin:round";
  const fig5 = svg("30 40 800 940", "밑면이 정육각형인 각기둥을 잘라 사각기둥 2개를 만든 그림", [
    pg([[195, 58], [718, 620], [718, 950], [195, 385]], "fill:#bdbdbd;fill-opacity:.55;stroke:none"),
    pg([[255, 342], [355, 452], [355, 780], [255, 665]], "fill:#d4d4d4;stroke:none"),
    pg([[555, 452], [662, 335], [662, 665], [555, 780]], "fill:#d4d4d4;stroke:none"),
    pg([[355, 452], [555, 452], [555, 780], [355, 780]], "fill:#f6f6f6;stroke:none"),
    pg([[355, 232], [555, 232], [662, 335], [555, 452], [355, 452], [255, 342]], "fill:#fafafa;stroke:none"),
    ln(355, 232, 555, 452, TH),
    ln(195, 58, 195, 385, TH), ln(195, 58, 355, 232, TH), ln(555, 452, 718, 620, TH), ln(718, 620, 718, 950, TH), ln(555, 780, 718, 950, TH), ln(195, 385, 262, 452, TH),
    pl([[355, 232], [555, 232], [662, 335], [555, 452], [355, 452], [255, 342], [355, 232]], TH),
    ln(255, 342, 255, 665, TH), ln(355, 452, 355, 780, TH), ln(555, 452, 555, 780, TH), ln(662, 335, 662, 665, "stroke:#222;stroke-width:2;fill:none"),
    pl([[255, 665], [355, 780], [555, 780]], TH),
    ln(355, 232, 355, 560, D), ln(555, 232, 555, 560, D),
    pl([[255, 665], [355, 560], [555, 560], [662, 665], [555, 780]], D), ln(355, 560, 555, 780, D),
    `<path d="M247 352 Q145 510 252 662" style="stroke:#222;stroke-width:2;fill:none;stroke-dasharray:7 6"/>`,
    ln(562, 228, 603, 228, "stroke:#222;stroke-width:2;stroke-dasharray:5 4"), ln(668, 275, 668, 335, "stroke:#222;stroke-width:2;stroke-dasharray:5 4"),
    tx(610, 262, "5cm", 46, "start"), tx(230, 525, "8cm", 46, "end")
  ].join(""), 300);
  const TK = "stroke:#222;stroke-width:4.5;fill:none;stroke-linejoin:round";
  const fig8 = svg("40 20 720 840", "밑면이 정팔각형인 팔각기둥", [
    pl([[75, 95], [222, 38], [397, 65], [498, 155]], TK), ln(498, 155, 498, 705, TK), pl([[498, 275], [375, 335], [200, 310], [75, 215]], TK),
    ln(75, 95, 75, 640, TK), ln(200, 310, 205, 745, TK), ln(375, 335, 378, 775, TK),
    pl([[75, 640], [205, 745], [378, 775], [498, 705]], TK),
    pl([[75, 525], [232, 482], [402, 515], [498, 595]], D), ln(222, 38, 232, 482, D), ln(397, 65, 402, 515, D),
    `<path d="M503 278 Q655 490 503 702" style="stroke:#222;stroke-width:2;fill:none;stroke-dasharray:7 6"/>`,
    `<path d="M386 772 Q440 808 500 712" style="stroke:#222;stroke-width:2;fill:none;stroke-dasharray:7 6"/>`,
    tx(592, 510, "8cm", 48, "start"), tx(440, 835, "2cm", 48, "start")
  ].join(""), 250);

  P["6-1-u2-practice-1"] = {
    unit: 2, number: 1, page: 61,
    name: "전개도에서 자른 모서리의 수",
    prompt: p("다음 그림은 삼각기둥의 모서리 몇 개를 잘라 만든 전개도입니다. 자른 모서리는 몇 개인가요?") + fig1,
    answer: "5개",
    solution: p("삼각기둥의 모서리는 모두 3 × 3 = 9개입니다. 전개도에서 점선으로 이어진 모서리(옆면끼리 2개, 밑면과 옆면 2개)는 4개입니다.") + p("자르지 않고 남은 모서리가 4개이므로 자른 모서리는 9 − 4 = 5(개)입니다.")
  };
  P["6-1-u2-practice-2"] = {
    unit: 2, number: 2, page: 61,
    name: "모서리 수와 꼭짓점 수의 곱",
    prompt: p("보기에서 설명하는 입체도형의 모서리의 수와 꼭짓점의 수의 곱을 구하세요.") +
      `<div style="border:2px solid #444;border-radius:10px;padding:10px 16px;margin:8px auto;max-width:92%"><div style="font-weight:700;margin-bottom:4px">보기</div><div>• 옆면의 모양은 직사각형입니다.</div><div>• 밑면은 도형의 안쪽에 있는 각의 크기의 합이 540°인 다각형입니다.</div><div>• 밑면과 옆면은 수직으로 만납니다.</div></div>`,
    answer: "150",
    solution: p("밑면의 안쪽 각의 크기의 합이 540°인 다각형은 (□ − 2) × 180° = 540°에서 □ = 5, 즉 오각형입니다. 옆면이 직사각형이고 밑면과 수직이므로 오각기둥입니다.") + p("오각기둥의 모서리는 5 × 3 = 15(개), 꼭짓점은 5 × 2 = 10(개)이므로 15 × 10 = 150입니다.")
  };
  P["6-1-u2-practice-3"] = {
    unit: 2, number: 3, page: 61,
    name: "삼각기둥의 모든 모서리 길이의 합",
    prompt: p("다음 삼각기둥의 전개도에서 옆면은 한 변의 길이가 5cm인 정사각형이고, 밑면은 정삼각형입니다. 이 전개도를 접어서 삼각기둥을 만들었을 때, 이 삼각기둥의 모든 모서리의 길이의 합은 얼마인가요?") + fig3,
    answer: "45cm",
    solution: p("옆면이 한 변 5cm인 정사각형이므로 높이(옆면의 모서리)가 5cm이고, 정삼각형의 한 변도 5cm입니다. 따라서 삼각기둥의 모서리 9개의 길이가 모두 5cm입니다.") + p("모서리의 길이의 합은 5 × 9 = 45(cm)입니다. (밑면의 모서리 6개 30cm + 높이 모서리 3개 15cm)")
  };
  P["6-1-u2-practice-4"] = {
    unit: 2, number: 4, page: 61,
    name: "마주 보는 면의 수로 식 계산",
    prompt: p("다음 육각기둥의 전개도에서 마주 보는 면에 있는 두 수의 합이 9가 되도록 수를 써넣은 후 전개도를 접어서 육각기둥을 만들었습니다. ㉠ × ㉢ ÷ ㉡ + ㉣의 값을 구하세요.") + fig4,
    answer: "23",
    solution: p("육각기둥의 옆면 6개 중 마주 보는 면은 3칸 떨어져 있습니다. 1과 ㉠, 7과 ㉡, 4와 ㉢이 마주 보므로 ㉠ = 8, ㉡ = 2, ㉢ = 5입니다. 두 밑면이 마주 보므로 6과 ㉣에서 ㉣ = 3입니다.") + p("㉠ × ㉢ ÷ ㉡ + ㉣ = 8 × 5 ÷ 2 + 3 = 20 + 3 = 23")
  };
  P["6-1-u2-practice-5"] = {
    unit: 2, number: 5, page: 61,
    name: "사각기둥 옆면을 굴린 넓이",
    prompt: p("밑면이 정육각형인 각기둥을 다음 그림과 같이 잘라 사각기둥 2개를 만들었습니다. 이 사각기둥 1개의 옆면을 8바퀴 굴렸을 때, 각기둥이 굴러간 부분의 넓이를 구하세요.") + fig5,
    answer: "1600cm²",
    solution: p("정육각형을 마주 보는 두 꼭짓점을 이어 자르면 사다리꼴이 됩니다. 사다리꼴의 변은 5cm 세 개와 5 × 2 = 10cm 한 개입니다.") + p("한 바퀴 굴러간 넓이는 옆면의 넓이 (5 + 5 + 5 + 10) × 8 = 200(cm²)입니다. 8바퀴 굴렸으므로 200 × 8 = 1600(cm²)입니다.")
  };
  P["6-1-u2-practice-6"] = {
    unit: 2, number: 6, page: 61,
    name: "면·모서리·꼭짓점 수의 합으로 모서리 수",
    prompt: p("다음을 만족하는 각기둥의 모서리의 수를 구하세요.") + box("(면의 수) + (모서리의 수) + (꼭짓점의 수) = 38(개)"),
    answer: "18개",
    solution: p("밑면의 변의 수를 □라고 하면 면은 □ + 2개, 모서리는 □ × 3개, 꼭짓점은 □ × 2개입니다.") + p("(□ + 2) + □ × 3 + □ × 2 = □ × 6 + 2 = 38에서 □ = 6이므로 육각기둥입니다. 모서리의 수는 6 × 3 = 18(개)입니다.")
  };
  P["6-1-u2-practice-7"] = {
    unit: 2, number: 7, page: 61,
    name: "이어 붙인 입체도형의 면·모서리·꼭짓점 수의 곱",
    prompt: p("옆면의 모양과 크기가 같은 삼각기둥, 사각기둥, 오각기둥이 있습니다. 삼각기둥의 한 옆면에 사각기둥의 옆면을 이어 붙이고, 사각기둥의 한 옆면에 오각기둥의 옆면을 이어 붙여서 만든 입체도형의 면의 수와 모서리의 수, 꼭짓점의 수의 곱을 구하세요."),
    answer: "3840",
    solution: p("풀이 기준: 이어 붙이면 세 기둥의 밑면이 같은 평면에 놓여 서로 이어지므로 한 개의 면으로 셉니다.") + p("이어 붙인 입체도형은 밑면이 (3 + 4 + 5 − 4) = 8각형인 팔각기둥 모양입니다. 면은 8 + 2 = 10(개), 모서리는 8 × 3 = 24(개), 꼭짓점은 8 × 2 = 16(개)입니다.") + p("10 × 24 × 16 = 3840")
  };
  P["6-1-u2-practice-8"] = {
    unit: 2, number: 8, page: 61,
    name: "철사로 만들 수 있는 팔각기둥 모양의 수",
    prompt: p("철사를 이용하여 다음과 같이 밑면이 정다각형인 팔각기둥 모양을 만들려고 합니다. 철사의 길이가 500cm라면, 팔각기둥 모양은 최대 몇 개 만들 수 있나요?") + fig8,
    answer: "5개",
    solution: p("팔각기둥의 모서리는 밑면의 모서리 8 × 2 = 16(개)가 2cm씩, 옆면의 모서리 8개가 8cm씩입니다.") + p("한 개를 만드는 데 2 × 16 + 8 × 8 = 32 + 64 = 96(cm)가 필요합니다. 500 ÷ 96 = 5 … 20이므로 최대 5개를 만들 수 있습니다.")
  };
})(typeof window !== "undefined" ? window : globalThis);
