// 2026-12-14 (Sonnet 2차): 6-2 실력 5단원 확인학습 원문. 실력 책 원본(126~138쪽 필기본)을 직접 읽어 옮긴 문항만 싣는다.
// 필기로 쓴 숫자·표시(손으로 적은 14, 40, 10 등)는 옮기지 않았다. 판정은 source-6-2-silryeok-review-sonnet2-u5.js 가 한다.
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U5_ORIGINALS = api.originals;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const P = body => `<p>${body}</p>`;
  const n2 = value => Math.round(value * 100) / 100;
  const pol = (cx, cy, r, deg) => [n2(cx + r * Math.cos(deg * Math.PI / 180)), n2(cy - r * Math.sin(deg * Math.PI / 180))];
  const svgBox = (viewBox, label, max, body) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 13, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" ${/fill=/.test(extra) ? "" : ' fill="#222"'} stroke="none"${extra}>${s}</text>`;
  const Tm = (x, y, s, size = 13) => T(x, y, s, size, ' text-anchor="middle"');
  const ln = (a, b, c, d, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const cir = (cx, cy, r, fill = "none", extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const pth = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"${extra}/>`;
  const dim = (x1, y1, x2, y2, bulge) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    return `<path d="M${x1} ${y1}Q${n2(mx - dy / len * bulge)} ${n2(my + dx / len * bulge)} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`;
  };
  const dark = "#555", light = "#c4c4c4";

  // 확인학습 9: 반지름 5cm, 호 6.28cm 인 부채꼴의 중심각
  const fig9 = (() => {
    const C = [60, 165], R = 130, a1 = 62, a2 = -10, p1 = pol(C[0], C[1], R, a1), p2 = pol(C[0], C[1], R, a2);
    const mark = pol(C[0], C[1], 34, a2 + 36);
    return svgBox("0 0 330 220", "중심각을 물음표로 표시한 부채꼴. 반지름 5cm, 호의 길이 6.28cm", 330,
      pth(`M${C}L${p1}A${R} ${R} 0 0 1 ${p2}Z`) + dim(C[0] - 4, C[1] - 2, p1[0] - 6, p1[1] + 2, -14) + Tm(34, 105, "5cm", 14)
      + `<path d="M${pol(C[0], C[1], 28, a2)}A28 28 0 0 0 ${pol(C[0], C[1], 28, a1)}" fill="none" stroke="#222" stroke-width="1.2"/>` + T(mark[0] + 10, mark[1] + 6, "?", 14)
      + `<path d="M${pol(C[0], C[1], R + 9, a1)}A${R + 9} ${R + 9} 0 0 1 ${pol(C[0], C[1], R + 9, a2)}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>` + T(p1[0] + 42, p1[1] + 30, "6.28cm", 14));
  })();

  // 확인학습 10: 큰 원의 지름 위에 놓인 작은 원 3개
  const fig10 = (() => {
    const cy = 110, big = cir(150, cy, 100), a = cir(98.5, cy, 48.5), b = cir(177, cy, 30), c = cir(228.5, cy, 21.5);
    return svgBox("0 0 300 220", "큰 원의 지름 위에 중심이 놓인 작은 원 3개가 서로 맞닿아 있는 그림", 300, big + a + b + c + ln(50, cy, 250, cy, ' stroke-width="1.3"'));
  })();

  // 확인학습 35: 가로 20cm, 세로 11.4cm 직사각형
  const fig35 = svgBox("0 0 330 190", "가로 20cm 세로 11.4cm인 직사각형", 330,
    `<rect x="30" y="20" width="200" height="114" fill="${light}" stroke="#222" stroke-width="1.5"/>`
    + dim(236, 22, 236, 132, -12) + T(252, 82, "11.4 cm", 14) + dim(32, 142, 228, 142, 10) + Tm(130, 172, "20 cm", 14));

  // 확인학습 37: 반지름 9cm, 중심각 30° 인 부채꼴
  const fig37 = (() => {
    const A = [20, 175], R = 270, e = pol(A[0], A[1], R, 30);
    return svgBox("0 0 330 220", "중심각이 30°이고 반지름이 9cm인 부채꼴", 330,
      pth(`M${A}L${e}A${R} ${R} 0 0 1 ${A[0] + R} ${A[1]}Z`, dark) + dim(A[0] + 4, A[1] - 8, e[0] - 4, e[1] - 4, -16) + Tm(150, 74, "9 cm", 15)
      + dim(A[0] + 4, A[1] + 8, A[0] + R - 4, A[1] + 8, 12) + Tm(150, 210, "9 cm", 15)
      + `<path d="M${A[0] + 70} ${A[1]}A70 70 0 0 0 ${pol(A[0], A[1], 70, 30)}" fill="none" stroke="#fff" stroke-width="1.5"/>` + T(A[0] + 74, A[1] - 12, "30°", 13, ' fill="#fff"'));
  })();

  // 확인학습 44: 지름을 한 변으로 하는 직각이등변삼각형이 원 안에 있는 그림
  const fig44 = (() => {
    const c = [130, 125], r = 90;
    return svgBox("0 0 260 235", "지름 18cm인 원 안에 지름을 밑변으로 하는 직각이등변삼각형을 그린 그림", 260,
      cir(c[0], c[1], r, dark) + pth(`M${c[0] - r} ${c[1]}L${c[0]} ${c[1] - r}L${c[0] + r} ${c[1]}Z`, "#fff") + ln(c[0] - r, c[1], c[0] + r, c[1], ' stroke-width="1.2"')
      + `<path d="M${c[0] - 9} ${c[1] - r + 13}L${c[0]} ${c[1] - r + 22}L${c[0] + 9} ${c[1] - r + 13}" fill="none" stroke="#222" stroke-width="1.2"/>`
      + `<rect x="${c[0] - 32}" y="${c[1] - 20}" width="64" height="18" fill="#fff" stroke="none"/>` + Tm(c[0], c[1] - 6, "18 cm", 14));
  })();

  // 확인학습 48: 세로 20cm 직사각형 안에 원 8개
  const fig48 = (() => {
    const x0 = 20, y0 = 20, d = 80, w = d * 4, h = d * 2;
    const circles = Array.from({ length: 8 }, (_, k) => cir(x0 + d / 2 + d * (k % 4), y0 + d / 2 + d * Math.floor(k / 4), d / 2, "#fff")).join("");
    return svgBox("0 0 400 215", "가로로 4개씩 두 줄로 놓인 같은 원 8개가 직사각형에 맞닿아 있는 그림. 세로 20cm", 400,
      `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${dark}" stroke="#222" stroke-width="1.5"/>` + circles
      + dim(x0 + w + 6, y0 + 2, x0 + w + 6, y0 + h - 2, -14) + T(x0 + w + 22, y0 + h / 2 + 5, "20 cm", 14));
  })();

  // 확인학습 52: 두 직사각형
  const fig52 = svgBox("0 0 400 240", "가로 30cm 세로 20cm인 직사각형과 가로 30cm 세로 40cm인 직사각형", 400,
    `<rect x="60" y="140" width="120" height="80" fill="#fff" stroke="#222" stroke-width="1.5"/>` + dim(54, 142, 54, 218, 10) + T(4, 186, "20 cm", 13)
    + dim(62, 226, 178, 226, 8) + Tm(120, 238, "30 cm", 13)
    + `<rect x="270" y="12" width="120" height="160" fill="#fff" stroke="#222" stroke-width="1.5"/>` + dim(264, 14, 264, 170, 12) + T(214, 98, "40 cm", 13)
    + dim(272, 178, 388, 178, 8) + Tm(330, 192, "30 cm", 13));

  // 확인학습 53: 정사각형, 그 안의 가장 큰 원, 원 안의 가장 큰 정사각형
  const fig53 = (() => {
    const x0 = 30, y0 = 20, s = 160, c = [x0 + s / 2, y0 + s / 2], r = s / 2;
    const h = n2(r / Math.SQRT2), inner = `M${n2(c[0] - h)} ${n2(c[1] - h)}L${n2(c[0] + h)} ${n2(c[1] - h)}L${n2(c[0] + h)} ${n2(c[1] + h)}L${n2(c[0] - h)} ${n2(c[1] + h)}Z`;
    return svgBox("0 0 280 215", "한 변이 8cm인 정사각형 안에 가장 큰 원을 그리고 그 원 안에 가장 큰 정사각형을 그린 그림", 280,
      `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(c[0], c[1], r, light) + pth(inner, "#fff")
      + dim(x0 + s + 8, y0 + 2, x0 + s + 8, y0 + s - 2, -14) + T(x0 + s + 24, y0 + s / 2 + 5, "8cm", 14));
  })();

  // 확인학습 55: 직사각형 안에 같은 원 4개
  const fig55 = (() => {
    const x0 = 20, y0 = 40, d = 80, w = d * 4;
    const circles = Array.from({ length: 4 }, (_, k) => cir(x0 + d / 2 + d * k, y0 + d / 2, d / 2, "#fff")).join("");
    return svgBox("0 0 360 150", "가로 56cm인 직사각형 안에 같은 원 4개가 가로로 나란히 맞닿아 있는 그림", 360,
      `<rect x="${x0}" y="${y0}" width="${w}" height="${d}" fill="${dark}" stroke="#222" stroke-width="1.5"/>` + circles + dim(x0 + 2, y0 - 8, x0 + w - 2, y0 - 8, -10) + Tm(x0 + w / 2, y0 - 24, "56 cm", 14));
  })();

  // ---- 2차 2회분: 확인학습 1, 4, 5, 8, 11~22, 24~32 ----
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222" stroke="none"/>`;
  const rmark = (x, y, sx, sy, s = 9) => `<path d="M${x + sx * s} ${y}L${x + sx * s} ${y + sy * s}L${x} ${y + sy * s}" fill="none" stroke="#222" stroke-width="1"/>`;
  const dsh = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`;
  const mid = "#9a9a9a";

  const fig1 = (() => {
    const A = pol(100, 95, 70, 125), B = pol(100, 95, 70, -55);
    return svgBox("0 0 420 190", "지름이 18cm인 원 (1)과 반지름이 7cm인 원 (2)", 420,
      T(6, 100, "(1)", 14) + cir(100, 95, 70) + ln(A[0], A[1], B[0], B[1]) + dot(100, 95) + dsh(`M${A[0]} ${A[1]}Q137 69 ${B[0]} ${B[1]}`) + Tm(76, 128, "18 cm", 14)
      + T(236, 100, "(2)", 14) + cir(330, 100, 54) + ln(330, 100, 384, 100) + dot(330, 100) + Tm(358, 92, "7 cm", 13));
  })();

  const fig4 = svgBox("0 0 330 235", "가로가 반지름 3개, 세로가 반지름 2개인 직사각형 안에 서로의 중심을 지나는 두 원을 그린 그림", 330,
    `<rect x="30" y="20" width="270" height="180" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(120, 110, 90, mid) + cir(210, 110, 90, mid)
    + ln(120, 110, 210, 110, ' stroke-width="1.2"') + dot(120, 110) + dot(210, 110)
    + Tm(14, 16, "ㄱ", 13) + Tm(14, 222, "ㄴ", 13) + Tm(316, 222, "ㄷ", 13) + Tm(316, 16, "ㄹ", 13));

  const fig5 = (() => {
    const out = "M55 40H355A45 45 0 0 1 355 130H55A45 45 0 0 1 55 40Z", inn = "M55 55H355A30 30 0 0 1 355 115H55A30 30 0 0 1 55 55Z";
    return svgBox("0 0 410 185", "가로로 곧은 부분 100m인 달리기 트랙. 바깥 트랙 폭 5m, 안쪽 트랙의 폭 20m", 410,
      `<path d="${out}${inn}" fill="#d8d8d8" fill-rule="evenodd" stroke="#222" stroke-width="1.5"/>` + Tm(205, 26, "출발선", 13) + ln(205, 30, 205, 55, ' stroke-width="1.2"')
      + dsh("M55 40V130") + dsh("M355 40V130") + T(60, 52, "5 m", 11) + T(60, 90, "20 m", 12) + dsh("M55 138Q205 160 355 138") + Tm(205, 170, "100 m", 13));
  })();

  const fig8 = (() => {
    const c = [130, 115], r = 90, v = [0, 60, 120, 180, 240, 300].map(a => pol(c[0], c[1], r, a));
    return svgBox("0 0 260 230", "원 안에 정육각형을 그리고 중심에서 위쪽 두 꼭짓점까지 선을 그은 그림", 260,
      cir(c[0], c[1], r) + pth(`M${v.map(p => p.join(" ")).join("L")}Z`) + ln(c[0], c[1], v[1][0], v[1][1]) + ln(c[0], c[1], v[2][0], v[2][1]) + dot(c[0], c[1]));
  })();

  const fig11 = svgBox("0 0 300 250", "반지름 20cm인 사분원 안에 반원 1개를 그린 그림", 300,
    pth("M110 50A80 80 0 0 1 110 210L270 210A160 160 0 0 0 110 50Z", mid) + ln(110, 50, 110, 210) + dsh("M110 50A80 80 0 0 0 110 210") + dot(110, 130) + rmark(110, 210, 1, -1, 10)
    + Tm(80, 134, "20 cm", 13) + dsh("M110 218Q190 238 270 218") + Tm(190, 246, "20 cm", 13));

  const fig12 = svgBox("0 0 360 185", "한 직선 위에 중심이 있고 서로 맞닿은 세 원. 가장 왼쪽 원의 반지름은 7cm, 중심 사이는 12cm와 8cm", 360,
    cir(90, 90, 77) + cir(222, 90, 55) + cir(310, 90, 33) + ln(90, 90, 310, 90, ' stroke-width="1.3"') + ln(90, 90, 90, 13, ' stroke-width="1.3"')
    + dot(90, 90) + dot(222, 90) + dot(310, 90) + T(14, 16, "7 cm", 13) + dsh("M90 98Q156 122 222 98") + Tm(156, 172, "12 cm", 13) + dsh("M222 98Q266 114 310 98") + Tm(266, 150, "8 cm", 13));

  const fig13 = svgBox("0 0 360 270", "정사각형 안에 반원 2개를 그린 그림. 정사각형의 한 변은 20cm", 360,
    pth("M120 20H320V220A100 100 0 0 0 220 120A100 100 0 0 0 120 20Z", "#444") + `<rect x="120" y="20" width="200" height="200" fill="none" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M120 20A100 100 0 0 1 120 220" fill="none" stroke="#222" stroke-width="1.5"/>` + `<path d="M120 220A100 100 0 0 1 320 220" fill="none" stroke="#222" stroke-width="1.5"/>`
    + dsh("M120 20A100 100 0 0 0 120 220") + dot(120, 120) + dot(220, 220) + Tm(76, 126, "20 cm", 14) + dsh("M122 228Q220 246 318 228") + Tm(220, 262, "20 cm", 14));

  const fig14 = svgBox("0 0 380 290", "한 변이 32cm인 정사각형 안에 반원과 사분원을 그린 그림", 380,
    pth("M130 26A112 112 0 0 1 130 250A224 224 0 0 0 354 26Z", mid) + `<rect x="130" y="26" width="224" height="224" fill="none" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M130 26A112 112 0 0 1 130 250" fill="none" stroke="#222" stroke-width="1.5"/>` + dsh("M130 26A112 112 0 0 0 130 250") + dot(130, 138)
    + Tm(242, 14, "32 cm", 14) + Tm(80, 142, "32 cm", 14) + dsh("M132 258Q242 276 352 258") + Tm(242, 284, "32 cm", 14));

  const fig15 = svgBox("0 0 300 190", "지름이 □cm인 반원 모양이 양쪽에 붙은 모양. 가로 31.4cm", 300,
    pth("M60 30H186A50 50 0 0 0 186 130H60A50 50 0 0 1 60 30Z", light) + ln(60, 30, 60, 130, ' stroke-width="1.3"') + dsh("M186 30A50 50 0 0 1 186 130") + ln(186, 30, 186, 130, ' stroke-width="1" stroke-dasharray="3 3"')
    + dot(60, 80) + dot(186, 80) + rmark(60, 30, 1, 1) + rmark(60, 130, 1, -1) + rmark(186, 30, -1, 1) + rmark(186, 130, -1, -1)
    + `<rect x="202" y="66" width="34" height="28" fill="#fff" stroke="#222" stroke-width="1.2"/>` + T(242, 86, "cm", 13) + dsh("M62 140Q123 158 184 140") + Tm(123, 172, "31.4 cm", 13));

  const fig16 = svgBox("0 0 290 225", "한 변이 10cm인 정사각형 안에 사분원 2개를 그려 만든 잎 모양", 290,
    pth("M20 200A180 180 0 0 0 200 20A180 180 0 0 0 20 200Z", "#666") + `<rect x="20" y="20" width="180" height="180" fill="none" stroke="#222" stroke-width="1.5"/>`
    + dsh("M206 22Q222 110 206 198") + T(226, 114, "10 cm", 13));

  const fig17 = (() => {
    const C1 = [100, 100], C2 = [185, 100], r = 85, x = 142.5, yy = 26.4;
    return svgBox("0 0 300 200", "반지름이 5cm인 두 원이 서로의 중심을 지나며 겹친 그림. 오른쪽 원에서 겹친 부분을 뺀 초승달 모양이 색칠되어 있다", 300,
      `<path d="M${x} ${yy}A${r} ${r} 0 1 1 ${x} ${200 - yy}A${r} ${r} 0 0 0 ${x} ${yy}Z" fill="#777" stroke="#222" stroke-width="1.5"/>` + cir(100, 100, r) + cir(185, 100, r) + dot(100, 100) + dot(185, 100));
  })();

  const fig18 = svgBox("0 0 220 220", "밑면이 같은 둥근기둥 모양의 보온병 4개를 2줄로 세워 끈으로 한 바퀴 묶은 그림", 220,
    `<rect x="30" y="30" width="160" height="160" rx="40" ry="40" fill="none" stroke="#222" stroke-width="1.5"/>`
    + [[70, 70], [150, 70], [70, 150], [150, 150]].map(p => cir(p[0], p[1], 40, "#777") + dot(p[0], p[1])).join(""));

  const fig19 = (() => {
    const cs = [80, 140, 200, 260].map(x => cir(x, 100, 60)).join(""), y1 = 48.04, y2 = 151.96;
    const top = (x0) => `<path d="M${x0 - 30} ${y1}A60 60 0 0 1 ${x0 + 30} ${y1}A60 60 0 0 0 ${x0} 100A60 60 0 0 0 ${x0 - 30} ${y1}Z" fill="#888" stroke="#222" stroke-width="1.3"/>`;
    const bot = (x0) => `<path d="M${x0 - 30} ${y2}A60 60 0 0 0 ${x0 + 30} ${y2}A60 60 0 0 1 ${x0} 100A60 60 0 0 1 ${x0 - 30} ${y2}Z" fill="#888" stroke="#222" stroke-width="1.3"/>`;
    return svgBox("0 0 340 200", "반지름이 6cm인 원 4개를 중심이 일정한 간격으로 겹쳐 놓고 가운데 곡선 삼각형 모양 4곳을 색칠한 그림", 340,
      top(140) + top(200) + bot(140) + bot(200) + cs + [80, 140, 200, 260].map(x => dot(x, 100)).join(""));
  })();

  const fig20 = svgBox("0 0 400 240", "정사각형 1개와 직사각형 1개를 붙인 선대칭도형에서 아래쪽 양끝의 사분원 2개를 잘라낸 도형", 400,
    `<path d="M50 210H350A60 60 0 0 1 290 150H230V90H170V150H110A60 60 0 0 1 50 210Z" fill="${light}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>`
    + dsh("M50 150H110") + dsh("M50 150V210") + dsh("M290 150H350") + dsh("M350 150V210") + rmark(50, 150, 1, 1) + rmark(350, 150, -1, 1) + rmark(230, 150, 1, -1, 8)
    + Tm(140, 145, "6 cm", 12) + Tm(200, 84, "6 cm", 12) + T(236, 122, "6 cm", 12) + Tm(260, 145, "6 cm", 12) + T(358, 184, "6 cm", 12));

  const fig21 = (() => {
    const cs = [[132, 86], [96, 148], [168, 148], [60, 210], [132, 210], [204, 210]].map(p => cir(p[0], p[1], 36)).join("");
    return svgBox("0 0 300 260", "단면이 같은 원기둥 6개를 삼각형 모양으로 쌓아 끈으로 묶은 그림 (위에서 본 모양)", 300,
      `<path d="M100.9 67.9L28.9 191.9A36 36 0 0 0 60 246L204 246A36 36 0 0 0 235.1 191.9L163.1 67.9A36 36 0 0 0 100.9 67.9Z" fill="none" stroke="#222" stroke-width="2"/>` + cs);
  })();

  const fig22 = svgBox("0 0 200 280", "반지름이 4cm인 원기둥 6개를 두 줄에 세 개씩 세워 끈으로 묶은 그림 (위에서 본 모양)", 200,
    `<rect x="20" y="20" width="160" height="240" rx="40" ry="40" fill="none" stroke="#222" stroke-width="2"/>`
    + [60, 140].flatMap(x => [60, 140, 220].map(y => cir(x, y, 40, light))).join(""));

  const fig24 = svgBox("0 0 330 200", "사다리꼴의 네 꼭짓점을 중심으로 반지름 4cm인 부채꼴 4개를 그린 그림", 330,
    `<path d="M50 30H170L260 150H50Z" fill="none" stroke="#222" stroke-width="1.5"/>`
    + pth("M110 30A60 60 0 0 0 206 78L224 102A60 60 0 0 0 200 150L110 150A60 60 0 0 0 50 90A60 60 0 0 0 110 30Z", mid)
    + `<path d="M50 30H170L260 150H50Z" fill="none" stroke="#222" stroke-width="1.5"/>` + rmark(50, 30, 1, 1) + rmark(50, 150, 1, -1)
    + Tm(110, 22, "8 cm", 13) + T(8, 96, "8 cm", 13) + Tm(155, 176, "14 cm", 13) + T(222, 76, "10 cm", 13) + T(176, 22, "4 cm", 13) + T(266, 142, "4 cm", 13));

  const fig25 = (() => {
    const c = [170, 110], h = 63.64;
    return svgBox("0 0 290 225", "한 변이 12cm인 정사각형 안에 가장 큰 원을 그리고 그 원 안에 정사각형을 그린 그림", 290,
      `<rect x="80" y="20" width="180" height="180" fill="${dark}" stroke="#222" stroke-width="1.5"/>` + cir(c[0], c[1], 90, "#fff")
      + `<rect x="${n2(c[0] - h)}" y="${n2(c[1] - h)}" width="${n2(2 * h)}" height="${n2(2 * h)}" fill="#333" stroke="#222" stroke-width="1.5"/>` + dsh("M74 22Q62 110 74 198") + T(14, 116, "12 cm", 14));
  })();

  const fig26 = (() => {
    const c = [130, 130], P = pol(130, 130, 90, 60), Q = pol(130, 130, 90, 180), a = pol(130, 130, 26, 60), b = pol(130, 130, 26, 180);
    return svgBox("0 0 260 240", "원에서 중심각 120°인 부채꼴 부분을 잘라내고 남은 도형", 260,
      pth(`M130 130L${P}A90 90 0 1 1 ${Q}Z`, "#444") + `<path d="M${b}A26 26 0 0 1 ${a}" fill="none" stroke="#222" stroke-width="1.3"/>` + Tm(120, 96, "120°", 13));
  })();

  const fig27 = (() => {
    const A = [70, 55], D = [180, 55], B = [60, 160], C = [225, 160], P = [A, D, C, B];
    const circles = P.map(p => cir(p[0], p[1], 28, mid)).join(""), ring = P.map(p => cir(p[0], p[1], 28)).join("");
    return svgBox("0 0 280 225", "사다리꼴의 네 꼭짓점을 중심으로 반지름이 3cm인 원 4개를 그린 그림. 사다리꼴 바깥쪽 부분이 색칠되어 있다", 280,
      circles + `<path d="M70 55L180 55L225 160L60 160Z" fill="#fff" stroke="#222" stroke-width="1.5"/>` + ring + P.map(p => dot(p[0], p[1])).join("") + ln(60, 160, 60, 188, ' stroke-width="1.2"') + T(68, 202, "3 cm", 13));
  })();

  const fig28 = (() => {
    const O = [150, 150], L = pol(150, 150, 130, 30), a = pol(150, 150, 26, 30);
    return svgBox("0 0 340 185", "중심이 ㅇ이고 반지름이 12cm인 원의 일부. 중심각 ㄱㅇㄴ은 150°이고 활꼴 부분이 색칠되어 있다", 340,
      pth(`M20 150A130 130 0 0 1 ${L}Z`, light) + ln(20, 150, 150, 150) + ln(150, 150, L[0], L[1]) + dsh(`M${L}A130 130 0 0 1 280 150`) + dsh("M150 150H280")
      + `<path d="M124 150A26 26 0 0 1 ${a}" fill="none" stroke="#222" stroke-width="1.2"/>` + Tm(104, 143, "150°", 11) + T(6, 164, "ㄱ", 13) + T(L[0] + 8, L[1] - 2, "ㄴ", 13) + T(144, 170, "ㅇ", 13) + T(214, 138, "12 cm", 13));
  })();

  const fig29 = svgBox("0 0 360 130", "반지름이 5cm인 원을 잘게 잘라 붙여 직사각형을 만드는 그림", 360,
    cir(60, 65, 45, light) + ln(60, 65, 105, 65) + dot(60, 65) + Tm(86, 58, "5cm", 12) + Tm(135, 70, "⇨", 22) + `<rect x="170" y="40" width="160" height="50" fill="${light}" stroke="#222" stroke-width="1.5"/>`);

  const fig30 = svgBox("0 0 200 200", "넓이가 379.94cm²인 원", 200, cir(100, 100, 90, "#d6d6d6") + Tm(100, 95, "넓이", 15) + Tm(100, 118, "379.94cm²", 14));

  const fig31 = svgBox("0 0 250 220", "컴퍼스로 원을 그리는 그림", 250,
    cir(110, 118, 85) + dot(110, 118) + T(104, 140, "o", 13) + ln(176, 30, 110, 118, ' stroke-width="2"') + ln(176, 30, 192, 118, ' stroke-width="2"') + `<circle cx="176" cy="26" r="5" fill="#fff" stroke="#222" stroke-width="1.5"/>`);

  const fig32 = svgBox("0 0 240 220", "중심이 같은 두 원", 240, cir(120, 110, 100) + cir(120, 110, 67) + dot(120, 110));


  // ---- 3차: 확인학습 33, 34, 38, 39, 41, 43, 45, 46, 50, 51 ----
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const add2 = (a, b) => [n2(a[0] + b[0]), n2(a[1] + b[1])];
  const off = (deg, len) => [n2(len * Math.cos(deg * Math.PI / 180)), n2(-len * Math.sin(deg * Math.PI / 180))];
  const polyD = v => `M${v.map(p => p.join(" ")).join("L")}Z`;

  const fig33 = (() => {
    const P = [150, 150], s = 84, r = 70, at = (a, deg, len) => add2(a, off(deg, len));
    const q1 = at(P, 108, s), q3 = at(P, 198, s), q2 = add2(q1, off(198, s));
    const pv = [P]; [0, 72, 144, 216].forEach(d => pv.push(at(pv[pv.length - 1], d, s)));
    const hv = [P]; [0, -60, -120, -180, -240].forEach(d => hv.push(at(hv[hv.length - 1], d, s)));
    const sec = (a0, a1) => `M${P}L${at(P, a0, r)}A${r} ${r} 0 0 0 ${at(P, a1, r)}Z`;
    const fillSec = (a0, a1) => `<path d="${sec(a0, a1)}" fill="${light}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>`;
    return svgBox("0 0 300 310", "한 점에서 만나는 정사각형, 정오각형, 정육각형과 그 안의 색칠한 부채꼴 3개. 부채꼴의 반지름은 5cm", 300,
      pth(polyD([P, q1, q2, q3]), "#fff") + pth(polyD(pv), "#fff") + pth(polyD(hv), "#fff")
      + fillSec(108, 198) + fillSec(0, 108) + fillSec(-120, 0)
      + dsh(`M${P}L${at(P, 62, r)}`) + T(at(P, 62, 38)[0] + 4, at(P, 62, 38)[1] - 2, "5cm", 12));
  })();

  const fig34 = (() => {
    const u = 20, m = (x, y) => [20 + (x + 4) * u, 20 + (4 - y) * u];
    const quarter = (c, p0, p1, rad) => `<path d="M${m(...c)}L${m(...p0)}A${rad * u} ${rad * u} 0 0 0 ${m(...p1)}Z" fill="${light}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>`;
    const sq = m(0, 2), sq2 = m(2, 0), mc = m(1, 1);
    return svgBox("0 0 320 240", "한 변이 2cm인 정사각형의 각 변에 반지름이 2cm, 4cm, 6cm, 8cm인 사분원 4개를 차례로 붙여 만든 도형", 320,
      quarter([0, 2], [2, 2], [0, 4], 2) + quarter([0, 0], [0, 4], [-4, 0], 4) + quarter([2, 0], [-4, 0], [2, -6], 6) + quarter([2, 2], [2, -6], [10, 2], 8)
      + `<rect x="${sq[0]}" y="${sq[1]}" width="${n2(sq2[0] - sq[0])}" height="${n2(sq2[1] - sq[1])}" fill="${light}" stroke="#222" stroke-width="1.5"/>` + Tm(mc[0], mc[1] + 4, "2cm", 11));
  })();

  const fig39 = (() => {
    const u = 3.4, m = (x, y) => [n2(122 + x * u), n2(258 - y * u)], h = 20 / Math.SQRT2;
    const A = m(0, 0), B = m(50, 0), C = m(0, 50), a1 = m(0, 30), H1 = m(h, 50 - h), H2 = m(50 - h, h), b1 = m(30, 0);
    const shaded = `M${a1}A${20 * u} ${20 * u} 0 0 0 ${H1}L${H2}A${20 * u} ${20 * u} 0 0 0 ${b1}A${30 * u} ${30 * u} 0 0 0 ${a1}Z`;
    const dc = (c, rad) => `<circle cx="${c[0]}" cy="${c[1]}" r="${rad * u}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`;
    return svgBox("0 0 380 380", "직각이등변삼각형의 세 꼭짓점을 중심으로 반지름 20cm, 30cm, 20cm인 원의 일부분을 그린 그림", 380,
      dc(C, 20) + dc(B, 20) + dc(A, 30) + `<path d="${shaded}" fill="${mid}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>` + pth(`M${A}L${B}L${C}Z`) + rmark(A[0], A[1], 1, -1, 9)
      + T(A[0] - 6, n2((C[1] + a1[1]) / 2) + 4, "20 cm", 12, ' text-anchor="end"') + T(A[0] - 6, n2((a1[1] + A[1]) / 2) + 4, "30 cm", 12, ' text-anchor="end"')
      + Tm(m(15, 0)[0], A[1] + 18, "30 cm", 12) + Tm(m(40, 0)[0], A[1] + 18, "20 cm", 12));
  })();

  const fig41 = svgBox("0 0 260 120", "가운데는 직사각형이고 양쪽 끝이 반원인 트랙 모양의 땅. 폭 12m, 곧은 부분 28m", 260,
    `<path d="M60 20H200A30 30 0 0 1 200 80H60A30 30 0 0 1 60 20Z" fill="${mid}" stroke="#222" stroke-width="1.5"/>` + dsh("M60 20V80") + dsh("M200 20V80")
    + T(66, 54, "12 m", 12, ' fill="#fff"') + dsh("M60 88Q130 108 200 88") + Tm(130, 114, "28 m", 12));

  const fig43 = (() => {
    const ox = 30, oy = 20, s = 170, c = [ox + 85, oy + 85], r = 85;
    return svgBox("0 0 270 240", "한 변이 12cm인 정사각형 안에 원을 그리고, 원 안에 네 꼭짓점이 정사각형 변의 가운데에 닿는 마름모를 그린 그림", 270,
      `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(c[0], c[1], r, light)
      + pth(polyD([[c[0], oy], [ox + s, c[1]], [c[0], oy + s], [ox, c[1]]]), "#fff")
      + rmark(ox, oy, 1, 1) + rmark(ox + s, oy, -1, 1) + rmark(ox, oy + s, 1, -1) + rmark(ox + s, oy + s, -1, -1)
      + dim(ox + s + 8, oy + 2, ox + s + 8, oy + s - 2, -12) + T(ox + s + 26, c[1] + 5, "12 cm", 13) + dim(ox + 2, oy + s + 8, ox + s - 2, oy + s + 8, -10) + Tm(c[0], oy + s + 40, "12 cm", 13));
  })();

  const fig45 = (() => {
    const ox = 50, oy = 30, u = 22, m = (x, y) => [ox + x * u, oy + (10 - y) * u];
    const T_ = m(4, 10), R = m(10, 6), Bt = m(6, 0), L = m(0, 4), c = m(5, 5), rad = Math.sqrt(13) * u;
    const inner = polyD([T_, R, Bt, L]);
    return svgBox("0 0 330 285", "한 변이 10cm인 정사각형의 각 변을 4cm와 6cm로 나누는 점을 이어 만든 작은 정사각형과, 그 안에 꼭 맞는 원", 330,
      `<rect x="${ox}" y="${oy}" width="${10 * u}" height="${10 * u}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + `<path d="${inner}" fill="${light}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>` + cir(c[0], c[1], n2(rad), "#fff")
      + Tm(m(2, 10)[0], oy - 8, "4cm", 12) + Tm(m(7, 10)[0], oy - 8, "6cm", 12)
      + T(ox + 10 * u + 8, m(10, 8)[1] + 4, "4cm", 12) + T(ox + 10 * u + 8, m(10, 3)[1] + 4, "6cm", 12)
      + Tm(m(3, 0)[0], oy + 10 * u + 18, "6cm", 12) + Tm(m(8, 0)[0], oy + 10 * u + 18, "4cm", 12)
      + T(ox - 8, m(0, 7)[1] + 4, "6cm", 12, ' text-anchor="end"') + T(ox - 8, m(0, 2)[1] + 4, "4cm", 12, ' text-anchor="end"'));
  })();

  const fig46 = (() => {
    const ox = 70, oy = 20, u = 14, s = 12 * u, rr = 6 * u, c = [ox + rr, oy + rr];
    const corners = [[ox, oy], [ox + s, oy], [ox, oy + s], [ox + s, oy + s]];
    return svgBox("0 0 270 215", "한 변이 12cm인 정사각형 안에 원과, 네 꼭짓점을 중심으로 하는 원의 일부분을 그린 그림", 270,
      `<defs><clipPath id="clip46"><circle cx="${c[0]}" cy="${c[1]}" r="${rr}"/></clipPath></defs>`
      + `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="${mid}" stroke="#222" stroke-width="1.5"/>`
      + `<g clip-path="url(#clip46)">` + corners.map(p => cir(p[0], p[1], rr, "#fff")).join("") + `</g>` + cir(c[0], c[1], rr)
      + `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + dim(ox - 8, oy + 2, ox - 8, oy + s - 2, 12) + T(ox - 22, c[1] + 5, "12 cm", 13, ' text-anchor="end"'));
  })();

  const fig50 = (() => {
    const c = [135, 115], R = 108, ri = 54, bump = 27;
    return svgBox("0 0 270 260", "반지름이 12cm인 큰 원의 가운데에 반지름 6cm인 작은 원이 있고, 지름의 양쪽 끝에 반원이 아래로 붙어 있는 그림", 270,
      `<path d="M${c[0] - R} ${c[1]}A${R} ${R} 0 0 1 ${c[0] + R} ${c[1]}Z" fill="${dark}"/>`
      + `<path d="M${c[0] - ri} ${c[1]}A${ri} ${ri} 0 0 0 ${c[0] + ri} ${c[1]}Z" fill="${dark}"/>` + `<path d="M${c[0] - ri} ${c[1]}A${ri} ${ri} 0 0 1 ${c[0] + ri} ${c[1]}Z" fill="#fff"/>`
      + `<path d="M${c[0] - R} ${c[1]}A${bump} ${bump} 0 0 0 ${c[0] - ri} ${c[1]}Z" fill="${dark}" stroke="#222" stroke-width="1.5"/>`
      + `<path d="M${c[0] + ri} ${c[1]}A${bump} ${bump} 0 0 0 ${c[0] + R} ${c[1]}Z" fill="${dark}" stroke="#222" stroke-width="1.5"/>`
      + cir(c[0], c[1], R) + cir(c[0], c[1], ri) + ln(c[0] - R, c[1], c[0] + R, c[1], ' stroke-width="1.3"') + dot(c[0], c[1]) + dot(c[0] - ri - bump, c[1]) + dot(c[0] + ri + bump, c[1])
      + Tm(c[0] + 27, c[1] - 8, "6 cm", 12, ' fill="#fff"'));
  })();

  const fig51 = (() => {
    const ox = 30, oy = 45, u = 6.5, s = 30 * u, rr = 5 * u, cs = [[15, 15], [15, 25], [15, 5], [5, 15], [25, 15]];
    return svgBox("0 0 260 260", "한 변이 30cm인 정사각형 안에 크기가 같은 원 5개를 십자 모양으로 그린 그림", 260,
      `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="${mid}" stroke="#222" stroke-width="1.5"/>` + cs.map(p => cir(ox + p[0] * u, oy + (30 - p[1]) * u, rr, "#fff")).join("")
      + dim(ox + 2, oy - 8, ox + s - 2, oy - 8, -8) + Tm(ox + s / 2, oy - 26, "30 cm", 13));
  })();

  // ---- 4차: 확인학습 54, 56, 64, 70~78 ----
  const fig54 = svgBox("0 0 400 290", "가로 30cm 세로 20cm인 직사각형 안에 크고 작은 반원을 그려 만든 태극 모양", 400,
    `<rect x="60" y="40" width="285" height="190" fill="none" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M60 135A95 95 0 0 1 250 135L155 135A47.5 47.5 0 0 0 60 135Z" fill="${light}" stroke="none"/>`
    + `<path d="M155 135A95 95 0 0 0 345 135A47.5 47.5 0 0 1 250 135Z" fill="${light}" stroke="none"/>`
    + `<path d="M60 135A95 95 0 0 1 250 135M155 135A47.5 47.5 0 0 0 60 135M155 135A95 95 0 0 0 345 135M345 135A47.5 47.5 0 0 1 250 135" fill="none" stroke="#222" stroke-width="1.5"/>`
    + dsh("M60 135H345") + dim(54, 40, 54, 230, 16) + Tm(22, 140, "20 cm", 13) + dim(60, 236, 345, 236, 22) + Tm(202, 272, "30 cm", 13));

  const fig56 = svgBox("0 0 340 300", "한 변이 10cm인 정사각형 안에 원, 원 안의 정사각형, 꼭짓점이 중심인 사분원 4개를 그린 그림", 340,
    `<rect x="60" y="30" width="240" height="240" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(180, 150, 120)
    + `<path d="M180 30L300 150L180 270L60 150Z" fill="none" stroke="#222" stroke-width="1.5"/>`
    + ["M180 30A120 120 0 0 1 60 150Z", "M180 30A120 120 0 0 0 300 150Z", "M300 150A120 120 0 0 0 180 270Z", "M180 270A120 120 0 0 0 60 150Z"].map(d => `<path d="${d}" fill="${mid}" stroke="#222" stroke-width="1.5"/>`).join("")
    + ln(60, 150, 300, 150, ' stroke-width="1"') + ln(180, 30, 180, 270, ' stroke-width="1"') + dot(180, 150) + Tm(30, 156, "10 cm", 13));

  const fig64 = svgBox("0 0 300 200", "지름이 10cm인 반원 안에 꼭대기에서 지름의 양 끝과 한가운데로 선을 그은 그림", 300,
    `<path d="M50 150A100 100 0 0 1 150 50Z" fill="${dark}"/>` + `<path d="M150 50L150 150L250 150Z" fill="${dark}"/>`
    + `<path d="M50 150A100 100 0 0 1 250 150Z" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(50, 150, 250, 150) + ln(150, 50, 150, 150, ' stroke-width="1.3"')
    + ln(50, 150, 150, 50, ' stroke-width="1.3"') + ln(150, 50, 250, 150, ' stroke-width="1.3"') + rmark(150, 150, -1, -1, 10)
    + dim(50, 158, 150, 158, 10) + Tm(100, 188, "5 cm", 13) + dim(150, 158, 250, 158, 10) + Tm(200, 188, "5 cm", 13));

  const fig70 = svgBox("0 0 330 310", "한 변이 12cm인 정사각형과 그 바깥쪽에 붙어 있는 반지름 3cm인 원", 330,
    `<rect x="90" y="80" width="144" height="144" fill="${light}" stroke="#222" stroke-width="1.5"/>`
    + `<circle cx="270" cy="152" r="36" fill="${light}" stroke="#222" stroke-width="1.5"/>` + ln(270, 152, 306, 152, ' stroke-width="1.2"') + dot(270, 152) + T(274, 144, "3 cm", 12)
    + dim(92, 232, 232, 232, 12) + Tm(162, 262, "12 cm", 13));

  const fig71 = (() => {
    const arrow = `<path d="M204 94L196 80M196 80L195 87M196 80L202 83" fill="none" stroke="#222" stroke-width="1.2"/>`;
    return svgBox("0 0 340 290", "한 변이 30cm인 정삼각형과 그 오른쪽 변 바깥쪽에 붙어 있는 반지름 5cm인 원", 340,
      `<path d="M80 215L260 215L170 59.1Z" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>` + cir(254.5, 145.4, 30) + dot(254.5, 145.4)
      + ln(254.5, 145.4, 228.5, 160.4, ' stroke-width="1.2"') + T(268, 106, "5 cm", 13) + arrow
      + dim(78, 213, 168, 57, -16) + Tm(64, 130, "30 cm", 13));
  })();

  const fig72 = svgBox("0 0 380 260", "세 변이 12cm, 16cm, 20cm인 직각삼각형과 꼭대기 바깥쪽에 닿아 있는 반지름 4cm인 원", 380,
    `<path d="M146.4 84.8L60 200L300 200Z" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>` + cir(99, 68, 48)
    + `<path d="M140.4 92.8L148.4 98.8L154.4 90.8" fill="none" stroke="#222" stroke-width="1"/>`
    + dim(146.4, 84.8, 60, 200, 16) + Tm(58, 126, "12 cm", 13) + dim(146.4, 84.8, 300, 200, -16) + Tm(272, 124, "16 cm", 13)
    + dim(60, 202, 300, 202, 20) + Tm(180, 240, "20 cm", 13));

  const fig73 = svgBox("0 0 340 260", "윗변 6cm, 아랫변 11cm, 두 옆변 8cm인 사다리꼴의 왼쪽 위 꼭짓점에 닿아 있는 지름 2cm인 원", 340,
    `<path d="M110 48L230 48L280 200L60 200Z" fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>` + `<circle cx="96" cy="34" r="20" fill="${light}" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M86 96L78 122M78 122L77 113M78 122L84 116" fill="none" stroke="#222" stroke-width="1.2"/>`
    + dim(110, 44, 230, 44, -14) + Tm(172, 30, "6 cm", 13) + dim(110, 48, 60, 200, 14) + Tm(118, 122, "8 cm", 13)
    + dim(230, 48, 280, 200, -14) + Tm(230, 122, "8 cm", 13) + dim(60, 204, 280, 204, 16) + Tm(170, 238, "11 cm", 13));

  const fig74 = svgBox("0 0 240 240", "한 꼭짓점에 누름못이 꽂혀 있는 정사각형", 240,
    `<rect x="40" y="40" width="160" height="160" fill="none" stroke="#222" stroke-width="4"/>`
    + `<circle cx="208" cy="198" r="6" fill="#222"/><path d="M212 194L222 184" stroke="#222" stroke-width="3"/>`);

  const fig75 = svgBox("0 0 400 300", "가로 4m, 세로 3m인 직사각형 창고의 왼쪽 아래 모퉁이에 5m 줄로 강아지가 묶여 있는 그림", 400,
    `<rect x="150" y="72" width="104" height="78" fill="#fff" stroke="#222" stroke-width="1.5"/>` + ln(20, 180, 380, 180, ' stroke-width="1.2"')
    + dim(154, 72, 154, 148, -12) + T(162, 116, "3m", 13) + dim(150, 156, 254, 156, 8) + Tm(202, 172, "4m", 13)
    + `<g fill="#fff" stroke="#222" stroke-width="1.3"><ellipse cx="84" cy="142" rx="20" ry="16"/><circle cx="98" cy="114" r="12"/><ellipse cx="88" cy="106" rx="4" ry="8" fill="#222"/><ellipse cx="108" cy="106" rx="4" ry="8" fill="#222"/>`
    + `<path d="M70 156L70 170M96 156L96 170"/><path d="M64 142Q48 134 52 120" fill="none"/></g>` + `<circle cx="96" cy="112" r="1.6" fill="#222"/><circle cx="103" cy="112" r="1.6" fill="#222"/>`
    + `<path d="M104 126Q122 160 150 150" fill="none" stroke="#222" stroke-width="1.2"/>` + T(110, 160, "5m", 13));

  const fig76 = svgBox("0 0 400 340", "한 변이 5cm인 정사각형 종이의 오른쪽 아래 꼭짓점에 실로 연필이 연결되어 있는 그림", 400,
    `<rect x="130" y="110" width="80" height="80" fill="#a8a8a8" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M210 190c8-12 16-12 22 0s14 12 22 0 12-8 18-12" fill="none" stroke="#222" stroke-width="1.2"/>`
    + `<path d="M268 186L292 150L300 156L276 192Z" fill="#fff" stroke="#222" stroke-width="1.3"/><path d="M268 186L276 192L266 196Z" fill="#222"/>`
    + dim(130, 196, 210, 196, 8) + Tm(170, 222, "5 cm", 13));

  const fig77 = svgBox("0 0 420 190", "가로 30m, 세로 5m인 직사각형 울타리의 왼쪽 아래 모퉁이에 소가 8m 끈으로 매여 있는 그림", 420,
    `<rect x="80" y="60" width="240" height="40" fill="#a8a8a8" stroke="#222" stroke-width="1.5"/>` + dim(76, 60, 76, 100, 10) + Tm(40, 84, "5 m", 13)
    + dim(80, 106, 320, 106, 14) + Tm(200, 138, "30 m", 13)
    + `<g fill="${mid}" stroke="#222" stroke-width="1.2"><rect x="32" y="118" width="30" height="16" rx="5"/><circle cx="28" cy="124" r="5"/></g><path d="M38 134V142M56 134V142" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M62 122Q76 118 72 108Q70 102 80 100" fill="none" stroke="#222" stroke-width="1.2"/>` + ln(92, 148, 74, 114, ' stroke-width="1"') + T(94, 162, "8 m", 13));

  const fig78 = svgBox("0 0 430 160", "가로 8cm, 세로 6cm, 대각선 10cm인 직사각형 ㄱㄴㄷㄹ이 직선 가 위에 놓여 있는 그림", 430,
    ln(10, 110, 400, 110, ' stroke-width="1.2"') + T(408, 114, "가", 14) + `<path d="M30 110V38H126V110" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(30, 110, 126, 38, ' stroke-width="1.5"')
    + `<path d="M18 52Q14 22 40 20M40 20L33 17M40 20L35 26" fill="none" stroke="#222" stroke-width="1.2"/>`
    + T(16, 36, "ㄴ", 13) + T(122, 30, "ㄷ", 13) + T(12, 126, "ㄱ", 13) + T(128, 126, "ㄹ", 13)
    + dim(30, 110, 126, 38, -14) + T(38, 66, "10 cm", 11) + dim(132, 38, 132, 110, -12) + Tm(172, 78, "6 cm", 13) + dim(30, 116, 126, 116, 14) + Tm(78, 146, "8 cm", 13));

  // ---- 3차: 확인학습 57~63, 65~69 (인쇄 점무늬 색칠만 그림, 필기 칠·빗금은 옮기지 않음) ----
  const fig57 = (() => {
    const C = [150, 150], R = 120, r = 60, cs = [[210, 150], [150, 90], [90, 150], [150, 210]];
    const defs = cs.map((c, i) => `<clipPath id="u5c57${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${r}"/></clipPath>`).join("");
    const petals = cs.map((c, i) => `<g clip-path="url(#u5c57${i})"><circle cx="${cs[(i + 1) % 4][0]}" cy="${cs[(i + 1) % 4][1]}" r="${r}" fill="${mid}" stroke="none"/></g>`).join("");
    return svgBox("0 0 300 300", "반지름이 10cm인 큰 원 안에 반지름이 5cm인 작은 원 4개를 그린 그림. 작은 원 밖의 빈 부분과 작은 원끼리 겹친 부분을 색칠함", 300,
      `<defs>${defs}</defs>` + cir(C[0], C[1], R, mid) + cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="#fff" stroke="none"/>`).join("") + petals + cs.map(c => cir(c[0], c[1], r)).join("") + cir(C[0], C[1], R));
  })();

  const fig58 = (() => {
    const s0 = 30, s = 240, c = [150, 150];
    return svgBox("0 0 340 300", "한 변이 10cm인 정사각형 안에 원이 있고, 원 안에 변의 가운데를 이은 정사각형과 가로·세로 가운데 선이 있는 그림", 340,
      `<path d="M30 150L150 30L150 150Z" fill="${mid}"/><path d="M150 150L270 150L150 270Z" fill="${mid}"/>`
      + `<path d="M150 30A120 120 0 0 1 270 150Z" fill="${mid}"/><path d="M30 150A120 120 0 0 0 150 270Z" fill="${mid}"/>`
      + `<rect x="${s0}" y="${s0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(c[0], c[1], 120)
      + `<path d="M150 30L270 150L150 270L30 150Z" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(30, 150, 270, 150, ' stroke-width="1.2"') + ln(150, 30, 150, 270, ' stroke-width="1.2"')
      + dim(278, 32, 278, 268, 12) + T(294, 156, "10 cm", 13));
  })();

  const fig59 = (() => {
    const r = 50, cs = [[60, 60], [160, 60], [260, 60], [110, 154], [210, 154]];
    const seg = (cx, cy, q) => {
      const t = [cx, cy - r], rt = [cx + r, cy], b = [cx, cy + r], l = [cx - r, cy];
      const pair = { tr: [t, rt], br: [rt, b], bl: [b, l], tl: [l, t] }[q];
      return `<path d="M${pair[0]}A${r} ${r} 0 0 1 ${pair[1]}Z" fill="${dark}" stroke="none"/>`;
    };
    const dia = (cx, cy) => `<path d="M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z"`;
    const shade = [["tl", "tr", "br", "bl"], null, ["tl", "tr", "br", "bl"], ["tr", "bl"], ["tl", "br"]];
    let body = "";
    cs.forEach((c, i) => {
      body += cir(c[0], c[1], r, "#fff");
      if (i === 1) body += dia(c[0], c[1]) + ` fill="${dark}" stroke="none"/>`;
      else shade[i].forEach(q => { body += seg(c[0], c[1], q); });
      body += dia(c[0], c[1]) + ` fill="none" stroke="#222" stroke-width="1.5"/>` + cir(c[0], c[1], r);
    });
    return svgBox("0 0 320 225", "지름이 같은 원 5개가 위에 3개, 아래에 2개 맞닿아 있고, 원마다 안에 꼭 맞는 정사각형이 있는 그림. 일부 조각을 색칠함", 320,
      body + ln(10, 60, 110, 60, ' stroke-width="1"') + Tm(60, 76, "20 cm", 12));
  })();

  const fig60 = (() => {
    const left = "M60 20A110 110 0 0 1 60 240Z", bottom = "M60 240A110 110 0 0 1 280 240Z";
    return svgBox("0 0 340 300", "한 변이 20cm인 정사각형 안에 왼쪽 변과 아래쪽 변을 지름으로 하는 반원 2개를 그린 그림", 340,
      `<defs><clipPath id="u5c60"><path d="${left}"/></clipPath></defs>`
      + `<rect x="60" y="20" width="220" height="220" fill="${mid}" stroke="none"/>` + `<path d="${left}" fill="#fff"/><path d="${bottom}" fill="#fff"/>`
      + `<g clip-path="url(#u5c60)"><path d="${bottom}" fill="${mid}"/></g>`
      + `<path d="M60 20A110 110 0 0 1 60 240" fill="none" stroke="#222" stroke-width="1.5"/><path d="M60 240A110 110 0 0 1 280 240" fill="none" stroke="#222" stroke-width="1.5"/>`
      + `<rect x="60" y="20" width="220" height="220" fill="none" stroke="#222" stroke-width="1.5"/>` + dot(60, 130) + dot(170, 240)
      + rmark(60, 20, 1, 1, 9) + rmark(280, 20, -1, 1, 9) + rmark(280, 240, -1, -1, 9)
      + dim(52, 22, 52, 238, 14) + Tm(24, 136, "20 cm", 13) + dim(62, 248, 278, 248, 14) + Tm(170, 286, "20 cm", 13));
  })();

  const fig61 = (() => {
    const seg = "M50 270A240 240 0 0 1 290 30Z";
    return svgBox("0 0 360 320", "직각을 낀 두 변이 4cm인 사분원 안에 반원 2개를 그린 그림. 사분원의 현과 두 반원의 호가 한 점에서 만남", 360,
      `<defs><clipPath id="u5c61"><path d="M290 30A120 120 0 0 0 290 270Z"/></clipPath></defs>`
      + `<path d="${seg}" fill="${mid}"/>` + `<path d="M290 30A120 120 0 0 0 170 150Z" fill="#fff"/><path d="M50 270A120 120 0 0 1 170 150Z" fill="#fff"/>`
      + `<g clip-path="url(#u5c61)"><path d="M50 270A120 120 0 0 1 290 270Z" fill="${mid}"/></g>`
      + `<path d="M50 270A240 240 0 0 1 290 30" fill="none" stroke="#222" stroke-width="1.5"/><path d="M290 30A120 120 0 0 0 290 270" fill="none" stroke="#222" stroke-width="1.5"/>`
      + `<path d="M50 270A120 120 0 0 1 290 270" fill="none" stroke="#222" stroke-width="1.5"/>`
      + ln(290, 30, 290, 270) + ln(50, 270, 290, 270) + ln(50, 270, 290, 30, ' stroke-width="1.2"') + dot(290, 150) + dot(170, 270)
      + dim(300, 32, 300, 268, 12) + T(318, 156, "4 cm", 13) + dim(52, 280, 288, 280, 12) + Tm(170, 312, "4 cm", 13));
  })();

  const fig62 = (() => {
    const r = 100, cs = [[160, 110], [110, 196.6], [210, 196.6]];
    const defs = cs.map((c, i) => `<clipPath id="u5c62${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${r}"/></clipPath>`).join("");
    const lens = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => `<g clip-path="url(#u5c62${a})"><circle cx="${cs[b][0]}" cy="${cs[b][1]}" r="${r}" fill="${mid}" stroke="none"/></g>`).join("");
    const triple = `<g clip-path="url(#u5c620)"><g clip-path="url(#u5c621)"><circle cx="${cs[2][0]}" cy="${cs[2][1]}" r="${r}" fill="#fff" stroke="none"/></g></g>`;
    return svgBox("0 0 320 310", "지름이 10cm인 원 3개가 서로 다른 원의 중심을 지나도록 겹쳐 있는 그림. 두 원에만 속한 부분 3곳을 색칠함", 320,
      `<defs>${defs}</defs>` + lens + triple + cs.map(c => cir(c[0], c[1], r)).join(""));
  })();

  const fig63 = (() => {
    const semi = "M40 30A160 160 0 0 0 360 30Z";
    return svgBox("-24 0 424 240", "가로가 세로의 2배인 직사각형 안에, 윗변을 지름으로 하는 반원과 윗변의 가운데를 꼭짓점으로 하는 직각이등변삼각형을 겹쳐 놓은 그림", 400,
      `<defs><clipPath id="u5c63"><path d="M200 30L40 190L360 190Z"/></clipPath></defs>`
      + `<rect x="40" y="30" width="320" height="160" fill="${mid}" stroke="none"/>` + `<path d="${semi}" fill="#fff"/><path d="M200 30L40 190L360 190Z" fill="#fff"/>`
      + `<g clip-path="url(#u5c63)"><path d="${semi}" fill="${mid}"/></g>`
      + `<rect x="40" y="30" width="320" height="160" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(200, 30, 40, 190) + ln(200, 30, 360, 190)
      + `<path d="M40 30A160 160 0 0 0 360 30" fill="none" stroke="#222" stroke-width="1.5"/>`
      + dim(34, 32, 34, 188, 16) + Tm(2, 116, "4cm", 13) + dsh("M44 204Q100 218 160 218") + dsh("M240 218Q300 218 356 204"));
  })();

  const fig65 = (() => {
    const D = [200, 300], N = [116, 300], G = [76.8, 113], N2 = [200, 216], G2 = [387, 176.8];
    return svgBox("40 90 400 260", "삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 시계 방향으로 돌린 그림. 처음 삼각형과 돌린 삼각형, 점 ㄱ과 점 ㄴ이 그린 호", 400,
      `<path d="M${G}L${N}A84 84 0 0 1 ${N2}L${G2}A224 224 0 0 0 ${G}Z" fill="${mid}"/>`
      + pth(`M${G}L${N}L${D}Z`, "none") + pth(`M${G2}L${N2}L${D}Z`, "none")
      + `<path d="M${N}A84 84 0 0 1 ${N2}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="3 3"/>`
      + `<path d="M${G}A224 224 0 0 1 ${G2}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + Tm(G[0] - 10, G[1] - 2, "ㄱ", 14) + Tm(N[0] - 10, N[1] + 16, "ㄴ", 14) + Tm(D[0] + 12, D[1] + 16, "ㄷ", 14)
      + Tm(158, 322, "3 cm", 13) + Tm(150, 215, "8 cm", 13));
  })();

  const fig66 = (() => {
    const N = [40, 280], A = [200, 120], Dd = [266.3, 53.7], Gg = [360, 280];
    return svgBox("0 0 400 345", "지름이 16cm인 반원을 점 ㄴ을 중심으로 45° 돌린 그림. 처음 반원과 돌린 반원의 호 사이, 점 ㄷ에서 점 ㄱ까지 그린 호 안쪽을 색칠함", 400,
      `<path d="M${A}L${Dd}A320 320 0 0 1 ${Gg}A160 160 0 0 0 ${A}Z" fill="${dark}"/>`
      + `<path d="M40 280A160 160 0 0 1 360 280" fill="none" stroke="#222" stroke-width="1.5"/>` + `<path d="M40 280A160 160 0 0 1 ${Dd}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + ln(40, 280, 360, 280) + ln(40, 280, Dd[0], Dd[1]) + `<path d="M${Dd}A320 320 0 0 1 ${Gg}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="3 3"/>`
      + `<path d="M76 280A36 36 0 0 0 65.5 254.5" fill="none" stroke="#222" stroke-width="1.2"/>` + T(80, 272, "45°", 12)
      + Tm(26, 296, "ㄴ", 14) + Tm(372, 296, "ㄱ", 14) + Tm(278, 46, "ㄷ", 14) + dim(40, 292, 360, 292, 16) + Tm(200, 334, "16 cm", 13));
  })();

  const fig67 = (() => {
    return svgBox("0 0 440 320", "지름이 8cm인 반원을 2cm만큼 아래로 옮겨 그린 그림. 처음 반원의 호와 옮긴 반원의 호 사이를 색칠함", 440,
      `<path d="M40 60L40 140A160 160 0 0 0 360 140L360 60A160 160 0 0 1 40 60Z" fill="${mid}"/>`
      + `<path d="M40 60A160 160 0 0 0 360 60" fill="none" stroke="#222" stroke-width="1.5"/>` + `<path d="M40 140A160 160 0 0 0 360 140" fill="none" stroke="#222" stroke-width="1.5"/>`
      + ln(40, 60, 360, 60) + ln(40, 60, 40, 140) + ln(360, 60, 360, 140) + ln(40, 140, 360, 140, ' stroke-width="1"') + dot(200, 60)
      + dim(40, 50, 360, 50, -16) + Tm(200, 30, "8 cm", 13) + dim(370, 62, 370, 138, 12) + T(388, 104, "2 cm", 13));
  })();

  const fig68 = (() => {
    const P = [100, 300], Q = [360.4, 300], Dg = [360.4, 197.1], TL = [100, 197.1], S2 = [10.9, 248.5], D2 = [141.1, 23.0], Q2 = [230.2, 74.5];
    return svgBox("0 0 400 345", "대각선이 20cm인 직사각형을 한 꼭짓점을 중심으로 60° 돌린 그림. 돌린 직사각형과 대각선이 지나간 부채꼴 부분 중 처음 직사각형 밖을 색칠함", 400,
      `<path d="M${P}L${S2}L${D2}A280 280 0 0 1 ${Dg}Z" fill="${mid}"/>` + `<rect x="100" y="197.1" width="260.4" height="102.9" fill="#fff" stroke="#222" stroke-width="1.5"/>`
      + pth(`M${P}L${Q2}L${D2}L${S2}Z`) + ln(P[0], P[1], Dg[0], Dg[1], ' stroke-width="1.3"') + ln(P[0], P[1], D2[0], D2[1], ' stroke-width="1.3"')
      + `<path d="M${D2}A280 280 0 0 1 ${Dg}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + `<path d="M140 300A40 40 0 0 0 120 265.4" fill="none" stroke="#222" stroke-width="1.2"/>` + T(146, 292, "60°", 12) + T(262, 270, "20 cm", 13));
  })();

  const fig69 = (() => {
    const A = [150, 50], L = [86, 196.6], Rr = [214, 196.6], c = [211.3, 110.5];
    return svgBox("0 0 360 250", "한 변이 10cm, 10cm, 8cm인 삼각형과 그 옆에 있는 지름 4cm인 원을 그린 그림", 360,
      `<rect x="5" y="5" width="350" height="240" rx="12" fill="none" stroke="#999" stroke-width="1.2"/>`
      + pth(`M${A}L${L}L${Rr}Z`) + cir(c[0], c[1], 32) + ln(c[0] - 32, c[1], c[0] + 32, c[1], ' stroke-width="1.2"') + T(c[0] + 38, c[1] - 14, "4 cm", 13)
      + T(34, 128, "10 cm", 13) + T(136, 146, "10 cm", 12) + Tm(150, 216, "8 cm", 13));
  })();

  // ---- 4차: 확인학습 79, 80, 82, 83 ----
  const fig79 = svgBox("0 0 460 120", "반지름이 10cm인 원이 직선 위를 굴러간 자리를 나타낸 그림. 길쭉한 직사각형의 양 끝에 원의 반이 붙어 있고 바깥쪽 반원을 색칠함", 460,
    `<path d="M60 35A25 25 0 0 0 60 85Z" fill="${dark}"/><path d="M400 35A25 25 0 0 1 400 85Z" fill="${dark}"/>`
    + ln(60, 35, 400, 35) + ln(60, 85, 400, 85) + `<path d="M60 35A25 25 0 0 0 60 85" fill="none" stroke="#222" stroke-width="1.5"/><path d="M60 35A25 25 0 0 1 60 85" fill="none" stroke="#222" stroke-width="1.2"/>`
    + `<path d="M400 35A25 25 0 0 1 400 85" fill="none" stroke="#222" stroke-width="1.5"/><path d="M400 35A25 25 0 0 0 400 85" fill="none" stroke="#222" stroke-width="1.2"/>`
    + dot(60, 60) + dot(400, 60) + ln(30, 26, 58, 58, ' stroke-width="1"') + T(4, 22, "10 cm", 13));

  const fig80 = (() => {
    const L = [60, 200], R = [312, 200], Tp = [234.6, 83.3];
    return svgBox("0 0 340 250", "세 변이 15cm, 10cm, 18cm인 삼각형과, 왼쪽 변 바깥에 맞닿아 있는 반지름 2cm인 원을 그린 그림", 340,
      pth(`M${L}L${Tp}L${R}Z`) + cir(98.5, 140.5, 28)
      + dim(L[0], L[1], Tp[0], Tp[1], 14) + T(150, 156, "15cm", 13) + dim(Tp[0], Tp[1], R[0], R[1], -16) + T(272, 138, "10cm", 13) + dim(L[0], L[1] + 4, R[0], R[1] + 4, 12) + Tm(186, 238, "18cm", 13));
  })();

  const fig82 = (() => {
    const N = [20, 100], D = [228, 100], M = [436, 100], G = [197.2, 26.2], H = [258.8, 173.8];
    const rm = (p, a, b) => {
      const ua = [(a[0] - p[0]), (a[1] - p[1])], ub = [(b[0] - p[0]), (b[1] - p[1])], la = Math.hypot(...ua), lb = Math.hypot(...ub);
      const x = [p[0] + ua[0] / la * 9, p[1] + ua[1] / la * 9], y = [x[0] + ub[0] / lb * 9, x[1] + ub[1] / lb * 9], z = [p[0] + ub[0] / lb * 9, p[1] + ub[1] / lb * 9];
      return `<path d="M${n2(x[0])} ${n2(x[1])}L${n2(y[0])} ${n2(y[1])}L${n2(z[0])} ${n2(z[1])}" fill="none" stroke="#222" stroke-width="1"/>`;
    };
    return svgBox("0 0 460 320", "직각삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 180° 돌린 삼각형 ㄷㄹㅁ을 점 ㄴ, ㄷ, ㅁ이 한 직선 위에 오도록 그린 그림", 460,
      pth(`M${N}L${G}L${D}Z`) + pth(`M${D}L${H}L${M}Z`) + ln(N[0], N[1], M[0], M[1], ' stroke-width="1.2"') + rm(G, N, D) + rm(H, D, M)
      + Tm(G[0] + 12, G[1] - 6, "ㄱ", 14) + Tm(N[0] - 6, N[1] + 16, "ㄴ", 14) + Tm(D[0] + 10, D[1] + 18, "ㄷ", 14) + Tm(H[0] - 12, H[1] + 18, "ㄹ", 14) + Tm(M[0] + 8, M[1] + 16, "ㅁ", 14)
      + dim(N[0], N[1] - 2, G[0], G[1] + 2, -14) + Tm(96, 46, "12 cm", 13) + dim(G[0] + 4, G[1] + 2, D[0] + 2, D[1] - 2, -12) + T(222, 60, "5 cm", 13)
      + dim(N[0], N[1] + 4, D[0], D[1] + 4, -12) + Tm(124, 134, "13 cm", 13));
  })();

  const fig83 = (() => {
    const B = [60, 180], C = [180, 180], A = [120, 76];
    return svgBox("0 0 520 215", "한 변이 3cm인 정삼각형 ABC가 직선 위에 놓여 있고, 점 A에서 오른쪽 아래로 향하는 화살표가 있는 그림", 520,
      ln(20, 180, 400, 180, ' stroke-width="1.5"') + pth(`M${B}L${A}L${C}Z`) + `<path d="M138 64Q184 54 206 94" fill="none" stroke="#222" stroke-width="1.3"/><path d="M198 92L207 98L208 87" fill="none" stroke="#222" stroke-width="1.3"/>`
      + dim(B[0], B[1], A[0], A[1], -14) + T(12, 132, "3cm", 13) + Tm(A[0], A[1] - 12, "A", 15) + Tm(B[0] - 8, B[1] + 20, "B", 15) + Tm(C[0] + 6, C[1] + 20, "C", 15));
  })();

  // ---- 6차: 확인학습 84~99 (인쇄 점무늬 색칠만 그림, 필기는 옮기지 않음) ----
  const hatchDefs = id => `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.2"/></pattern>`;
  const sq = (p, a, b) => { // 직각 표시: 꼭짓점 p, 두 방향 a, b
    const ua = [a[0] - p[0], a[1] - p[1]], ub = [b[0] - p[0], b[1] - p[1]], la = Math.hypot(...ua), lb = Math.hypot(...ub);
    const x = [p[0] + ua[0] / la * 9, p[1] + ua[1] / la * 9], z = [p[0] + ub[0] / lb * 9, p[1] + ub[1] / lb * 9], y = [x[0] + ub[0] / lb * 9, x[1] + ub[1] / lb * 9];
    return `<path d="M${n2(x[0])} ${n2(x[1])}L${n2(y[0])} ${n2(y[1])}L${n2(z[0])} ${n2(z[1])}" fill="none" stroke="#222" stroke-width="1"/>`;
  };
  const dot0 = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222" stroke="none"/>`;
  const dsl = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="1.1" stroke-dasharray="3 3"/>`;
  const strk = (d, fill = "none", w = 1.5) => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="${w}" stroke-linejoin="round"/>`;

  const fig84 = svgBox("0 0 400 240", "직사각형 ㄱㄴㄷㄹ의 왼쪽 변을 지름으로 하는 반원이 바깥에, 오른쪽 변을 지름으로 하는 반원이 안쪽에 있고 대각선 ㄱㄷ이 그어진 그림", 400,
    `<defs>${hatchDefs("u5h84")}<clipPath id="u5c84"><path d="M110 40L335 190L110 190Z"/></clipPath></defs>`
    + strk("M110 40A75 75 0 0 0 110 190Z", mid, 1.2) + strk("M110 40L335 40L335 190Z", mid, 1.2)
    + strk("M335 40A75 75 0 0 0 335 190Z", "#fff", 1.2) + `<g clip-path="url(#u5c84)"><path d="M335 40A75 75 0 0 0 335 190Z" fill="url(#u5h84)" stroke="none"/></g>`
    + strk("M335 40A75 75 0 0 0 335 190", "none", 1.5) + strk("M110 40L335 40L335 190L110 190Z") + ln(110, 40, 335, 190, ' stroke-width="1.3"')
    + Tm(104, 34, "ㄱ", 14) + Tm(104, 212, "ㄴ", 14) + Tm(342, 212, "ㄷ", 14) + Tm(342, 34, "ㄹ", 14)
    + Tm(66, 120, "㉠", 15) + Tm(205, 78, "㉡", 15) + Tm(307, 181, "㉢", 13) + dsl(345, 40, 345, 190) + T(352, 120, "24 cm", 13));

  const fig85 = svgBox("0 -60 460 230", "가로로 긴 직사각형의 윗변 위에 중심이 있고 아랫변에 닿는 원이 겹쳐 있는 그림. 직사각형 중 원 밖의 왼쪽 부분이 ㉮, 오른쪽 부분이 ㉯", 460,
    strk("M30 50L400 50L400 150L30 150Z", mid, 1.5) + `<circle cx="150" cy="50" r="100" fill="#fff" stroke="none"/>`
    + `<path d="M30 50L400 50L400 150L30 150Z" fill="none" stroke="#222" stroke-width="1.5"/>` + `<path d="M50 50A100 100 0 0 1 250 50" fill="none" stroke="#222" stroke-width="1.5"/><path d="M250 50A100 100 0 0 1 50 50" fill="none" stroke="#222" stroke-width="1.5"/>`
    + dsl(50, 50, 250, 50) + dot0(150, 50)
    + Tm(18, 46, "ㄱ", 14) + Tm(18, 168, "ㄴ", 14) + Tm(150, 168, "ㄷ", 14) + Tm(406, 168, "ㄹ", 14) + Tm(406, 40, "ㅁ", 14) + Tm(50, 40, "ㅅ", 14) + Tm(250, 40, "ㅂ", 14)
    + Tm(40, 22, "5 cm", 12) + Tm(100, 68, "10 cm", 12) + Tm(62, 118, "㉮", 14) + Tm(352, 108, "㉯", 14) + dsl(414, 50, 414, 150) + T(420, 104, "10 cm", 12));

  const fig86 = svgBox("0 0 320 240", "반지름이 3cm인 원과 반지름 6cm인 원의 일부인 부채꼴이 겹쳐 있고 겹친 부분이 색칠된 그림", 320,
    `<defs><clipPath id="u5c86"><circle cx="215" cy="118" r="75"/></clipPath></defs>`
    + strk("M150 30L60.6 150.4A150 150 0 0 0 243.2 147.5Z", "#fff", 1.5) + `<g clip-path="url(#u5c86)"><path d="M150 30L60.6 150.4A150 150 0 0 0 243.2 147.5Z" fill="${mid}" stroke="none"/></g>`
    + cir(215, 118, 75) + `<path d="M150 30L60.6 150.4A150 150 0 0 0 243.2 147.5Z" fill="none" stroke="#222" stroke-width="1.5"/>`
    + Tm(110, 114, "㉮", 14) + Tm(258, 98, "㉯", 14) + Tm(200, 124, "㉰", 14));

  const fig87 = svgBox("0 0 340 220", "지름 위의 한 점 ㅇ에서 반원의 호 위의 점 ㄴ까지 선을 그은 모양으로, 큰 반원 안에 작은 반원이 겹쳐 있는 그림. ㅇ에서 작은 반원의 왼쪽 끝까지 4cm, 오른쪽 끝까지 8cm", 340,
    strk("M26 170A144 144 0 0 1 314 170Z", light, 1.5) + strk("M98 170A108 108 0 0 1 314 170Z", light, 1.5) + ln(170, 170, 198.1, 28.8, ' stroke-width="1.3"')
    + `<path d="M186 170A16 16 0 0 0 172.9 154.3" fill="none" stroke="#222" stroke-width="1"/>` + dot0(170, 170)
    + Tm(20, 188, "ㄱ", 14) + Tm(320, 188, "ㄷ", 14) + Tm(206, 22, "ㄴ", 14) + Tm(170, 188, "ㅇ", 12)
    + dsl(98, 197, 168, 197) + dsl(172, 197, 314, 197) + Tm(133, 214, "4 cm", 12) + Tm(243, 214, "8 cm", 12) + Tm(65, 120, "㉮", 15) + Tm(262, 118, "㉯", 15));

  const fig88 = svgBox("0 0 360 150", "직사각형 모양의 방 한쪽 모서리에 원 모양의 로봇 청소기가 놓여 있는 그림", 360,
    strk("M20 20L340 20L340 130L20 130Z", light, 1.5) + `<circle cx="42" cy="42" r="22" fill="#333" stroke="#222" stroke-width="1.2"/>`);

  const fig89 = svgBox("0 0 330 290", "한 변이 12cm인 정사각형 안에 왼쪽 변을 지름으로 하는 반원과, 왼쪽 두 꼭짓점을 중심으로 하는 사분원의 호 2개가 그려져 있고 호가 만나는 곳 양쪽이 색칠된 그림", 330,
    strk("M20 30A240 240 0 0 1 227.8 150A240 240 0 0 1 20 270Z", mid, 1.2) + strk("M20 30A120 120 0 0 1 20 270Z", "#fff", 1.2)
    + strk("M227.8 150A240 240 0 0 0 260 30L260 270A240 240 0 0 0 227.8 150Z", mid, 1.2)
    + strk("M20 30L260 30L260 270L20 270Z") + strk("M260 30A240 240 0 0 1 20 270", "none", 1.5) + strk("M20 30A240 240 0 0 1 260 270", "none", 1.5) + strk("M20 30A120 120 0 0 1 20 270", "none", 1.5)
    + dot0(20, 150) + dsl(20, 20, 260, 20) + Tm(140, 14, "12 cm", 13) + Tm(172, 156, "가", 14) + Tm(247, 156, "나", 12));

  const fig90 = svgBox("0 0 330 285", "직각삼각형과 부채꼴(사분원)을 겹친 그림. 직각의 꼭짓점에서 선을 그어 ㉠ 각을 만들고 ㉮, ㉯ 부분이 색칠됨. 한 변이 20cm", 330,
    strk("M50 30L50 250L130.5 110.5Z", mid, 1.2) + strk("M130.5 110.5L270 250A220 220 0 0 0 160 59.5Z", mid, 1.2)
    + strk("M50 30L50 250L270 250Z") + strk("M50 30A220 220 0 0 1 270 250", "none", 1.5) + ln(50, 250, 160, 59.5, ' stroke-width="1.3"')
    + `<path d="M50 228A22 22 0 0 1 61 231" fill="none" stroke="#222" stroke-width="1"/>`
    + dim(50, 30, 50, 250, 16) + dim(50, 250, 270, 250, 16) + T(2, 150, "20cm", 13) + Tm(160, 280, "20cm", 13) + Tm(66, 160, "㉮", 14) + Tm(212, 160, "㉯", 14) + Tm(63, 215, "㉠", 13) + sq([50, 250], [50, 30], [270, 250]));

  const fig91 = svgBox("0 0 380 250", "밑변이 28cm인 직각삼각형의 밑변을 지름으로 하는 반원을 겹쳐 놓은 그림. 빗변 왼쪽 위 반원 부분이 가, 삼각형에서 반원 밖 부분이 나이고 높이는 □cm", 380,
    strk("M30 200A130 130 0 0 1 202.6 77.2Z", mid, 1.2) + strk("M202.6 77.2L290 15L290 200A130 130 0 0 0 202.6 77.2Z", mid, 1.2)
    + strk("M30 200A130 130 0 0 1 290 200", "none", 1.5) + strk("M30 200L290 200L290 15Z") + sq([290, 200], [290, 15], [30, 200])
    + dsl(30, 212, 290, 212) + Tm(160, 232, "28 cm", 13) + dsl(300, 15, 300, 200)
    + `<rect x="310" y="96" width="14" height="14" fill="#fff" stroke="#222" stroke-width="1.3"/>` + T(328, 108, "cm", 13)
    + Tm(300, 218, "ㄷ", 14) + Tm(92, 152, "가", 14) + Tm(255, 90, "나", 14));

  const fig92 = svgBox("0 0 440 230", "직사각형(가로 50과 7분의 2cm, 세로 28cm)과 원이 겹쳐 있고 겹친 부분이 색칠된 그림", 440,
    `<defs><clipPath id="u5c92"><rect x="40" y="40" width="270" height="140"/></clipPath></defs>`
    + `<g clip-path="url(#u5c92)"><circle cx="335" cy="110" r="70" fill="${mid}" stroke="none"/></g>` + strk("M40 40L310 40L310 180L40 180Z") + cir(335, 110, 70)
    + dim(40, 40, 310, 40, -18) + Tm(175, 22, "50 2/7 cm", 13) + dim(40, 40, 40, 180, 18) + Tm(2, 114, "28cm", 12).replace('text-anchor="middle"', ''));

  const fig93 = svgBox("0 0 270 230", "지름이 16cm인 반원과 반지름이 16cm인 부채꼴이 한쪽 끝을 공유하며 겹쳐 있고 색칠된 부분 ㉠, ㉡이 있는 그림", 270,
    strk("M40 190A80 80 0 0 1 120 110Z", mid, 1.2) + strk("M120 110L153.1 76.9A160 160 0 0 1 200 190A80 80 0 0 0 120 110Z", mid, 1.2)
    + strk("M40 190A80 80 0 0 1 200 190", "none", 1.5) + strk("M40 190L153.1 76.9A160 160 0 0 1 200 190", "none", 1.5) + ln(40, 190, 200, 190, ' stroke-width="1.5"')
    + dot0(120, 190) + `<path d="M68 190A28 28 0 0 0 59.8 170.2" fill="none" stroke="#222" stroke-width="1"/>` + Tm(86, 178, "㉮", 13)
    + dsl(40, 200, 200, 200) + Tm(120, 222, "16 cm", 13) + T(122, 150, "16 cm", 12) + Tm(65, 140, "㉠", 13) + Tm(160, 100, "㉡", 13));

  const fig94 = svgBox("-75 0 500 225", "직사각형 ㄱㄴㄷㄹ의 왼쪽 아래 꼭짓점 ㄴ을 중심으로 하는 반지름 4cm인 원이 겹쳐 있고 겹친 부분이 색칠된 그림", 500,
    strk("M30 120L30 20A100 100 0 0 1 130 120Z", mid, 1.2) + strk("M30 20L400 20L400 120L30 120Z") + cir(30, 120, 100) + dot0(30, 120)
    + Tm(20, 14, "ㄱ", 14) + Tm(412, 14, "ㄹ", 14) + Tm(412, 140, "ㄷ", 14) + Tm(16, 140, "ㄴ", 14) + Tm(130, 138, "ㅁ", 14)
    + dsl(30, 148, 130, 148) + Tm(80, 166, "4 cm", 13));

  const fig95 = svgBox("0 0 340 220", "높이가 21cm인 직사각형 ㄱㄴㄷㄹ에 대각선 ㄱㄷ과, ㄷ을 중심으로 하는 사분원의 호가 있고 ㉮, ㉯ 부분이 색칠된 그림", 340,
    strk("M50 30L286 30A150 150 0 0 0 159.4 99.5Z", mid, 1.2) + strk("M159.4 99.5A150 150 0 0 0 136 180L286 180Z", mid, 1.2)
    + strk("M50 30L286 30L286 180L50 180Z") + ln(50, 30, 286, 180, ' stroke-width="1.3"') + strk("M286 30A150 150 0 0 0 136 180", "none", 1.5)
    + Tm(42, 24, "ㄱ", 14) + Tm(42, 200, "ㄴ", 14) + Tm(294, 200, "ㄷ", 14) + Tm(294, 24, "ㄹ", 14)
    + dsl(40, 30, 40, 180) + T(2, 110, "21cm", 12) + Tm(190, 60, "㉮", 14) + Tm(178, 166, "㉯", 14));

  const fig96 = svgBox("0 0 330 220", "큰 원과 작은 원이 겹쳐 있고 겹친 부분 ㉯가 색칠된 그림. 큰 원에서 겹친 부분을 뺀 곳이 ㉮, 작은 원에서 겹친 부분을 뺀 곳이 ㉰", 330,
    `<defs><clipPath id="u5c96"><circle cx="190" cy="110" r="63"/></clipPath></defs>` + `<g clip-path="url(#u5c96)"><circle cx="110" cy="110" r="85" fill="${mid}" stroke="none"/></g>`
    + cir(110, 110, 85) + cir(190, 110, 63) + Tm(62, 116, "㉮", 14) + Tm(160, 116, "㉯", 13) + Tm(226, 116, "㉰", 14));

  const fig97 = svgBox("0 0 300 210", "직각삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ(6cm)을 지름으로 하는 반원이 겹쳐 있고, 삼각형에서 반원 밖 부분이 ㉮, 반원에서 삼각형 밖 부분이 ㉯인 그림", 300,
    strk("M30 180A100 100 0 0 1 152 82.4Z", mid, 1.2) + strk("M152 82.4L230 20L230 180A100 100 0 0 0 152 82.4Z", mid, 1.2)
    + strk("M30 180A100 100 0 0 1 230 180", "none", 1.5) + strk("M30 180L230 180L230 20Z") + sq([230, 180], [230, 20], [30, 180]) + dot0(130, 180)
    + Tm(22, 198, "ㄴ", 14) + Tm(240, 198, "ㄷ", 14) + Tm(238, 16, "ㄱ", 14) + dsl(30, 192, 230, 192) + Tm(130, 208, "6 cm", 13) + Tm(88, 134, "㉯", 14) + Tm(212, 100, "㉮", 14));

  const fig98 = svgBox("0 0 370 245", "높이가 10cm인 직각삼각형과 반지름이 10cm인 원의 4분의 1인 도형이 겹쳐 있는 그림. 부채꼴에서 삼각형 밖 부분이 가, 삼각형에서 부채꼴 밖 부분이 나", 370,
    strk("M40 40A160 160 0 0 1 185.1 132.5Z", mid, 1.2) + strk("M185.1 132.5L291 200L200 200A160 160 0 0 0 185.1 132.5Z", mid, 1.2)
    + strk("M40 40A160 160 0 0 1 200 200", "none", 1.5) + strk("M40 40L40 200L291 200Z") + sq([40, 200], [40, 40], [291, 200])
    + dsl(30, 40, 30, 200) + T(0, 126, "10cm", 12) + Tm(200, 220, "ㄱ", 14) + Tm(296, 220, "ㄴ", 14) + Tm(128, 94, "가", 14) + Tm(236, 193, "나", 12));

  const fig99 = svgBox("-30 0 370 270", "세 변이 18cm, 24cm, 30cm인 직각삼각형 안에 원이 꼭 맞게 들어 있고 원 밖의 삼각형 부분이 색칠된 그림", 340,
    strk("M40 60L40 240L280 240Z", mid, 1.5) + `<circle cx="100" cy="180" r="60" fill="#fff" stroke="#222" stroke-width="1.5"/>` + sq([40, 240], [40, 60], [280, 240])
    + dim(40, 60, 40, 240, 12) + Tm(0, 154, "18 cm", 12) + dim(40, 240, 280, 240, 14) + Tm(160, 266, "24 cm", 13) + dim(40, 60, 280, 240, -14) + T(190, 110, "30 cm", 13));

  // ---- 7차(본책 잠금 재검수): 인쇄 점무늬 색칠만 그림, 필기·펜 빗금은 옮기지 않음 ----
  const rectB = (x, y, w, h, fill = "#fff") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#222" stroke-width="1.2"/>`;
  const beltPathB = (cs, r) => {
    const c0 = [cs.reduce((s, p) => s + p[0], 0) / cs.length, cs.reduce((s, p) => s + p[1], 0) / cs.length], seg = [];
    for (let i = 0; i < cs.length; i++) {
      const P = cs[i], Q = cs[(i + 1) % cs.length], L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
      let nx = (Q[1] - P[1]) / L, ny = -(Q[0] - P[0]) / L;
      if (nx * ((P[0] + Q[0]) / 2 - c0[0]) + ny * ((P[1] + Q[1]) / 2 - c0[1]) < 0) { nx = -nx; ny = -ny; }
      seg.push([[n2(P[0] + r * nx), n2(P[1] + r * ny)], [n2(Q[0] + r * nx), n2(Q[1] + r * ny)]]);
    }
    return seg.map((s, i) => `${i ? `A${r} ${r} 0 0 1 ${s[0]}` : `M${s[0]}`}L${s[1]}`).join("") + `A${r} ${r} 0 0 1 ${seg[0][0]}Z`;
  };

  // 예제 1-3: 가(세 원이 일렬) 나(세 원이 삼각형 모양)를 끈으로 묶은 그림
  const figB4 = svgBox("0 0 440 150", "반지름이 같은 원 3개를 가는 한 줄로, 나는 삼각형 모양으로 끈이 감싼 그림", 440,
    `<defs>${hatchDefs("u5b4")}</defs>` + T(10, 24, "가", 15) + T(255, 24, "나", 15)
    + `<path d="M52 58H140A22 22 0 0 1 140 102H52A22 22 0 0 1 52 58Z" fill="#fff" stroke="#222" stroke-width="1.5"/>`
    + [52, 96, 140].map(x => `<circle cx="${x}" cy="80" r="22" fill="url(#u5b4)" stroke="#222" stroke-width="1.5"/>`).join("")
    + `<path d="${beltPathB([[330, 52], [352, 90.1], [308, 90.1]], 22)}" fill="#fff" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/>`
    + [[330, 52], [308, 90.1], [352, 90.1]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="22" fill="url(#u5b4)" stroke="#222" stroke-width="1.5"/>`).join(""));

  // 개념탐구 2: 원을 잘라 붙여 직사각형을 만드는 그림
  const figB12 = (() => {
    const spokes = (cx, cy, r, k) => Array.from({ length: k }, (_, i) => { const p = pol(cx, cy, r, i * 360 / k); return `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#222" stroke-width=".8"/>`; }).join("");
    const zig = Array.from({ length: 19 }, (_, i) => `${i ? "L" : "M"}${118 + i * 6} ${i % 2 ? 36 : 76}`).join("");
    const arrow = (x, y) => `<path d="M${x} ${y}h14m-5 -4l5 4l-5 4" fill="none" stroke="#222" stroke-width="1.3"/>`;
    return svgBox("0 0 670 130", "원을 한없이 잘게 잘라 붙이면 직사각형이 되는 과정과, 반지름 4cm인 원으로 만든 직사각형의 세로와 가로에 빈 칸이 있는 그림", 600,
      `<defs>${hatchDefs("u5b12")}</defs>` + cir(55, 56, 38, "#d8d8d8") + spokes(55, 56, 38, 28) + arrow(100, 56)
      + `<path d="${zig}L226 76Z" fill="#d0d0d0" stroke="#222" stroke-width="1"/>` + arrow(232, 56)
      + rectB(256, 36, 100, 40, "#bdbdbd")
      + cir(430, 56, 34, "url(#u5b12)") + `<line x1="430" y1="56" x2="460" y2="56" stroke="#222" stroke-width="1"/>` + T(436, 74, "4cm", 11)
      + arrow(480, 56) + rectB(508, 36, 90, 40, "url(#u5b12)") + rectB(604, 46, 22, 20) + T(631, 61, "cm", 11)
      + rectB(528, 94, 50, 20) + T(582, 109, "cm", 11)
      + `<path d="M508 80Q553 98 598 80" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`);
  })();

  // 예제 2-2: 정사각형 네 꼭짓점이 중심인 원 4개
  const figB14 = svgBox("0 0 260 240", "정사각형의 네 꼭짓점을 중심으로 하는 같은 크기의 원 4개를 그리고 정사각형 바깥쪽 원 부분을 색칠한 그림", 260,
    `<defs>${hatchDefs("u5b14")}</defs>` + [[60, 60], [200, 60], [60, 180], [200, 180]].map(c => cir(c[0], c[1], 44, "url(#u5b14)")).join("")
    + rectB(60, 60, 140, 120) + [[60, 60], [200, 60], [60, 180], [200, 180]].map(c => cir(c[0], c[1], 44)).join(""));

  // 예제 2-3: 정사각형 안의 원 9개 (3줄)
  const figB15 = svgBox("0 0 200 200", "정사각형 안에 크기가 같은 원 9개가 3줄로 꼭 맞게 들어 있는 그림", 200,
    `<defs>${hatchDefs("u5b15")}</defs>` + rectB(10, 10, 180, 180)
    + [0, 1, 2].flatMap(i => [0, 1, 2].map(j => cir(40 + 60 * j, 40 + 60 * i, 30, "url(#u5b15)"))).join(""));

  // 예제 2-4: 과녁판
  const figB16 = svgBox("0 0 330 250", "지름 22cm인 과녁판. 바깥 흰 고리가 3점(너비 3cm), 점무늬 고리가 4점, 가운데 원이 5점(반지름 6cm)인 그림", 300,
    `<defs>${hatchDefs("u5b16")}</defs>` + cir(130, 125, 110, "#fff") + cir(130, 125, 80, "#9a9a9a") + cir(130, 125, 60, "#e4e4e4")
    + T(130, 30, "3점", 14, ' text-anchor="middle"') + T(112, 112, "5점", 14, ' text-anchor="middle"')
    + `<line x1="130" y1="125" x2="240" y2="125" stroke="#222" stroke-width="2"/><circle cx="130" cy="125" r="2.5" fill="#222"/>` + T(140, 148, "6cm", 13)
    + `<path d="M222 130L258 156" fill="none" stroke="#222" stroke-width="1"/>` + T(262, 162, "3cm", 13));

  // 예제 3-3: 트랙 모양
  const figB26 = svgBox("0 0 440 190", "곧은 부분이 100cm인 트랙 모양에서 폭 10cm인 테두리(바깥 둘레와 안쪽 도형 사이)를 색칠한 그림", 440,
    `<defs>${hatchDefs("u5b26")}</defs>`
    + `<path d="M70 12.5H320A62.5 62.5 0 0 1 320 137.5H70A62.5 62.5 0 0 1 70 12.5Z" fill="url(#u5b26)" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M70 37.5H320A37.5 37.5 0 0 1 320 112.5H70A37.5 37.5 0 0 1 70 37.5Z" fill="#fff" stroke="#222" stroke-width="1.5"/>`
    + dsh("M70 12.5V137.5") + dsh("M320 12.5V137.5") + dot0(70, 75) + dot0(320, 75)
    + T(74, 31, "10cm", 12) + T(74, 131, "10cm", 12) + T(78, 79, "30cm", 13)
    + `<path d="M70 142Q195 182 320 142" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>` + Tm(195, 175, "100cm", 13));

  // 미션 2(개념탐구 4): 반원을 45° 돌린 그림
  const figB40 = svgBox("0 -10 330 280", "반지름 11cm인 반원을 한 끝점 ㄴ을 중심으로 45° 돌린 그림. 돌린 반원과 처음 반원의 바깥쪽에 생긴 부분을 색칠함", 330,
    `<defs>${hatchDefs("u5b40")}</defs>`
    + `<path d="M162 98L216.7 43.3A264 264 0 0 0 294 230A132 132 0 0 0 162 98Z" fill="url(#u5b40)" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M30 230A132 132 0 0 1 294 230" fill="none" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M30 230A132 132 0 0 1 216.7 43.3" fill="none" stroke="#222" stroke-width="1.5"/>`
    + ln(30, 230, 294, 230) + ln(30, 230, 216.7, 43.3) + dsh("M162 230V98") + sq([162, 230], [162, 98], [30, 230]) + dot0(162, 230)
    + `<path d="M62 230A32 32 0 0 0 52.6 207.4" fill="none" stroke="#222" stroke-width="1.1"/>` + T(66, 220, "45°", 12)
    + T(16, 252, "ㄴ", 14) + T(156, 90, "ㄹ", 14) + dim(162, 238, 294, 238, -10) + Tm(228, 264, "11cm", 13));

  // 예제 5-3: 직사각형 울타리와 소
  const figB48 = svgBox("0 0 260 190", "가로 6m, 세로 4m인 직사각형 울타리(점무늬)와 소 그림", 260,
    `<defs>${hatchDefs("u5b48")}</defs>` + rectB(20, 24, 180, 120, "url(#u5b48)")
    + `<path d="M20 20Q110 -2 200 20" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>` + Tm(110, 14, "6m", 13)
    + `<path d="M206 24Q228 84 206 144" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>` + T(222, 90, "4m", 13)
    + `<g fill="#fff" stroke="#222" stroke-width="1.3"><ellipse cx="170" cy="166" rx="22" ry="11"/><ellipse cx="146" cy="162" rx="8" ry="7"/><path d="M156 177v10M166 177v10M178 177v10M188 177v10"/></g><circle cx="144" cy="161" r="1.5" fill="#222"/>`);

  // 예제 6-2: 직사각형과 사분원
  const figB57 = svgBox("-14 20 252 250", "밑변 ㄴㄷ이 40cm인 직사각형 ㄱㄴㄷㄹ과 ㄴ을 중심으로 ㄷ을 지나는 사분원. 직사각형 위로 나온 부분과 직사각형 안에서 호 바깥 부분을 색칠한 그림", 252,
    `<defs>${hatchDefs("u5b57")}</defs>`
    + `<path d="M20 73L20 40A180 180 0 0 1 123.9 73Z" fill="url(#u5b57)" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M123.9 73L200 73L200 220A180 180 0 0 0 123.9 73Z" fill="url(#u5b57)" stroke="#222" stroke-width="1.5"/>`
    + rectB(20, 73, 180, 147, "none") + `<path d="M20 40A180 180 0 0 1 200 220" fill="none" stroke="#222" stroke-width="1.5"/>`
    + sq([20, 73], [20, 220], [200, 73]) + sq([20, 220], [20, 73], [200, 220]) + sq([200, 220], [20, 220], [200, 73])
    + T(0, 78, "ㄱ", 14) + T(204, 68, "ㄹ", 14) + T(2, 238, "ㄴ", 14) + T(204, 238, "ㄷ", 14)
    + dim(20, 244, 200, 244, -12) + Tm(110, 268, "40cm", 13));

  // ---- 8차: 사용자 결정으로 구조를 정한 문항 그림 (2026-12-15). 필기·빗금 손글씨는 옮기지 않고 인쇄 구조만 그림 ----
  const hatchU8 = id => `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.2"/></pattern>`;
  const dotU8 = id => `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="0.8" fill="#222"/><circle cx="4" cy="4" r="0.8" fill="#222"/></pattern>`;
  const stk = (d, fill = "none", w = 1.5, extra = "") => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
  const lbl = (x, y, s, size = 13, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" fill="#222" stroke="none" text-anchor="${anchor}" paint-order="stroke" style="stroke:#fff;stroke-width:3px;stroke-linejoin:round">${s}</text>`;
  const thin = (a, b, c, d, w = 1.1, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="${w}"${extra}/>`;

  // 확인학습 81: 4m·5m 정사각형 우리가 꼭짓점에서 맞닿아 있고 그 꼭짓점에 염소가 매여 있음
  const fig81 = (() => {
    const O = [120, 90], a = 56, b = 70;
    return svgBox("0 0 300 220", "한 꼭짓점에서 맞닿은 정사각형 우리 두 개. 왼쪽 위 우리의 한 변은 4m, 오른쪽 아래 우리의 한 변은 5m이며 맞닿은 꼭짓점에 염소가 매여 있음", 300,
      `<rect x="${O[0] - a}" y="${O[1] - a}" width="${a}" height="${a}" fill="${dark}" stroke="#222" stroke-width="1.5"/>`
      + `<rect x="${O[0]}" y="${O[1]}" width="${b}" height="${b}" fill="${dark}" stroke="#222" stroke-width="1.5"/>`
      + dot0(O[0], O[1]) + dim(O[0] - a, O[1] - a - 6, O[0], O[1] - a - 6, -8) + Tm(O[0] - a / 2, O[1] - a - 20, "4 m", 13) + Tm(O[0] - a - 22, O[1] - a / 2 + 5, "4 m", 13)
      + Tm(O[0] + b + 26, O[1] + b / 2 + 5, "5 m", 13) + Tm(O[0] + b / 2, O[1] + b + 20, "5 m", 13));
  })();

  // Mission 6(개념탐구 1): 한 변 2cm 정사각형의 꼭짓점을 차례로 중심으로 하는 사분원 4개를 이은 도형
  const figM6 = (() => {
    const s = 22, ox = 4 * s + 26, oy = 2 * s + 24, X = (x, y) => [n2(ox + s * x), n2(oy - s * y)];
    const p = (x, y) => X(x, y).join(" ");
    const shape = `M${p(2, 0)}L${p(10, 0)}A${8 * s} ${8 * s} 0 0 1 ${p(2, -8)}A${6 * s} ${6 * s} 0 0 1 ${p(-4, -2)}A${4 * s} ${4 * s} 0 0 1 ${p(0, 2)}A${2 * s} ${2 * s} 0 0 1 ${p(2, 0)}Z`;
    return svgBox("0 0 360 270", "한 변이 2cm인 정사각형의 꼭짓점을 차례로 중심으로 하여 사분원 4개를 이어 만든 소용돌이 모양 도형. 가운데 정사각형은 흰색이고 나머지를 색칠함", 360,
      `<defs>${hatchU8("u5m6")}</defs>` + stk(shape, "url(#u5m6)")
      + `<rect x="${ox}" y="${oy}" width="${2 * s}" height="${2 * s}" fill="#fff" stroke="#222" stroke-width="1.4"/>`
      + [[[0, 0], [2, 0]], [[0, 0], [0, 2]], [[0, -2], [0, 2]], [[0, -2], [-4, -2]], [[2, -2], [-4, -2]], [[2, -2], [2, -8]], [[2, 0], [2, -8]], [[2, 0], [10, 0]]].map(([a, b]) => thin(...X(...a), ...X(...b), 1.1)).join("")
      + dim(ox + 2 * s, oy + 3, ox + 2 * s, oy + 2 * s - 3, -12) + lbl(ox + 2 * s + 32, oy + s + 7, "2cm", 21));
  })();

  // 예제 1-2(t3): 한 변 3cm 정사각형 ㄱㄴㄷㄹ에 원의 일부분을 이은 도형
  const figT3 = (() => {
    const s = 18, ox = 46, oy = 30 + 6 * s, X = (x, y) => [n2(ox + s * x), n2(oy - s * y)];
    const p = (x, y) => X(x, y).join(" ");
    const shape = `M${p(0, -9)}L${p(0, 3)}A${3 * s} ${3 * s} 0 0 1 ${p(3, 6)}A${6 * s} ${6 * s} 0 0 1 ${p(9, 0)}A${9 * s} ${9 * s} 0 0 1 ${p(0, -9)}Z`;
    return svgBox("0 0 240 330", "한 변이 3cm인 정사각형 ㄱㄴㄷㄹ에 사분원 3개를 이어 만든 도형. 정사각형 안은 흰색이고 나머지를 색칠함", 240,
      `<defs>${hatchU8("u5t3")}</defs>` + stk(shape, "url(#u5t3)")
      + `<path d="M${p(0, 3)}L${p(3, 3)}L${p(3, 0)}L${p(0, 0)}Z" fill="#fff" stroke="#222" stroke-width="1.4"/>`
      + thin(...X(0, 0), ...X(9, 0), 1.3) + thin(...X(3, 6), ...X(3, 0), 1.3)
      + lbl(ox - 13, oy - 3 * s, "ㄱ", 19) + lbl(ox - 13, oy + 17, "ㄴ", 19) + Tm(ox + 3 * s - 13, oy - 6, "ㄷ", 19) + Tm(ox + 3 * s - 13, oy - 3 * s + 20, "ㄹ", 19)
      + Tm(ox + 3 * s, oy - 6 * s - 7, "ㅁ", 19) + Tm(ox + 9 * s + 14, oy + 6, "ㅂ", 19) + Tm(ox - 13, oy + 9 * s + 14, "ㅅ", 19)
      + dim(ox - 2, oy - 3 * s + 3, ox - 2, oy - 3, 24) + lbl(ox - 28, oy - 1.5 * s + 5, "3cm", 16));
  })();

  // 예제 2-1(t13): 원 안팎의 정육각형
  const figT13 = (() => {
    const c = [135, 128], Ro = 108, ri = Ro * Math.sqrt(3) / 2;
    const out = [0, 60, 120, 180, 240, 300].map(d => pol(c[0], c[1], Ro, d)), inn = [90, 30, 330, 270, 210, 150].map(d => pol(c[0], c[1], ri, d));
    const dsh2 = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#222" stroke-width="1" stroke-dasharray="4 3"/>`;
    return svgBox("0 0 270 262", "원 밖의 정육각형과 원 안의 정육각형. 점 ㄱ, ㄷ은 바깥 정육각형의 윗변의 양 끝이고 점 ㄴ, ㄹ은 안쪽 정육각형의 이웃한 두 꼭짓점이며 ㅇ은 원의 중심", 270,
      pth(polyD(out)) + cir(c[0], c[1], n2(ri)) + pth(polyD(inn)) + out.map(v => dsh2(c, v)).join("") + inn.map(v => dsh2(c, v)).join("")
      + dot(c[0], c[1]) + Tm(out[2][0] - 4, out[2][1] - 8, "ㄱ", 14) + Tm(inn[0][0], inn[0][1] - 7, "ㄴ", 14) + Tm(out[1][0] + 4, out[1][1] - 8, "ㄷ", 14) + Tm(inn[1][0] + 14, inn[1][1] + 4, "ㄹ", 14) + Tm(c[0] + 8, c[1] + 17, "ㅇ", 14));
  })();

  // 개념탐구 3(t23): (가) 원 안의 마름모, (나) 반원 3개
  const figT23 = (() => {
    const ca = [100, 112], ra = 80, s = 9, by = 196, lc = 330, rc = 474, mx = 402;
    return svgBox("0 0 580 232", "(가) 지름 14cm인 원 안에 두 대각선이 14cm인 마름모를 그리고 마름모 밖의 원 부분을 색칠함. (나) 반지름 8cm인 반원 2개가 나란히 있고 그 위에 반원 1개가 얹힌 그림에서 두 반원 사이의 뾰족한 부분을 색칠함", 580,
      `<defs>${hatchU8("u5t23")}</defs>` + T(20, 24, "(가)", 14) + T(250, 24, "(나)", 14)
      + cir(ca[0], ca[1], ra, "url(#u5t23)") + pth(`M${ca[0]} ${ca[1] - ra}L${ca[0] + ra} ${ca[1]}L${ca[0]} ${ca[1] + ra}L${ca[0] - ra} ${ca[1]}Z`, "#fff")
      + ln(ca[0] - ra, ca[1], ca[0] + ra, ca[1], ' stroke-width="1.1"') + ln(ca[0], ca[1] - ra, ca[0], ca[1] + ra, ' stroke-width="1.1"') + lbl(ca[0] + 4, ca[1] + 22, "14 cm", 13)
      + stk(`M${lc} ${by - 8 * s}L${rc} ${by - 8 * s}A${8 * s} ${8 * s} 0 0 0 ${mx} ${by}A${8 * s} ${8 * s} 0 0 0 ${lc} ${by - 8 * s}Z`, "url(#u5t23)", 1.2)
      + stk(`M${lc} ${by - 8 * s}A${8 * s} ${8 * s} 0 0 1 ${rc} ${by - 8 * s}`) + stk(`M${lc - 8 * s} ${by}A${8 * s} ${8 * s} 0 0 1 ${mx} ${by}A${8 * s} ${8 * s} 0 0 1 ${rc + 8 * s} ${by}`)
      + thin(lc - 8 * s, by, rc + 8 * s, by, 1.5) + thin(lc, by - 8 * s, lc, by, 1, ' stroke-dasharray="3 3"') + thin(rc, by - 8 * s, rc, by, 1, ' stroke-dasharray="3 3"')
      + dot(mx, by - 8 * s) + dsh(`M${mx} ${by - 8 * s}L${rc} ${by - 8 * s}`) + lbl(mx + 36, by - 8 * s - 12, "8 cm", 13));
  })();

  // 예제 3-2(t25): 큰 원 안의 초승달과 작은 반원
  const figT25 = (() => {
    const c = [170, 168], R = 150, k = R / 20, x0 = c[0] - R, x1 = c[0] + R;
    const a32 = x0 + 32 * k, rs = (x1 - a32) / 2;
    return svgBox("0 0 340 340", "큰 원의 지름 위에서 왼쪽 끝부터 지름 32cm인 반원을 아래쪽에 그리고, 지름의 오른쪽 끝에 가장 작은 반원을 위쪽에 붙인 그림. 큰 원의 아래쪽 반원 중 작은 반원 밖의 부분과 가장 작은 반원을 색칠함", 340,
      `<defs>${hatchU8("u5t25")}</defs>` + cir(c[0], c[1], R) + stk(`M${x0} ${c[1]}A${R} ${R} 0 0 0 ${x1} ${c[1]}L${a32} ${c[1]}A${(a32 - x0) / 2} ${(a32 - x0) / 2} 0 0 1 ${x0} ${c[1]}Z`, "url(#u5t25)", 1.5)
      + stk(`M${a32} ${c[1]}A${rs} ${rs} 0 0 1 ${x1} ${c[1]}Z`, "url(#u5t25)", 1.5) + thin(x0, c[1], x1, c[1], 1.5) + dot(c[0], c[1])
      + dim(x0 + 2, c[1] - 4, a32 - 2, c[1] - 4, -22) + lbl((x0 + a32) / 2, c[1] - 28, "32 cm", 14));
  })();

  // 예제 3-4(t27): 겹친 두 원
  const figT27 = (() => {
    const c = [190, 176], R = 134, r = n2(R / Math.SQRT2), sc = [c[0] - R / 2, c[1] - R / 2], L = [c[0] - R, c[1]], Tp = [c[0], c[1] - R];
    return svgBox("0 0 360 340", "크기가 다른 두 원이 겹친 그림. 작은 원은 큰 원의 중심과 왼쪽 끝점, 위쪽 끝점을 지나며 작은 원의 지름은 30cm. 큰 원 밖의 초승달 모양만 색칠함", 360,
      `<defs>${hatchU8("u5t27")}</defs>`
      + `<path d="M${L[0]} ${L[1]}A${r} ${r} 0 0 1 ${Tp[0]} ${Tp[1]}A${R} ${R} 0 0 0 ${L[0]} ${L[1]}Z" fill="url(#u5t27)" stroke="none"/>`
      + cir(c[0], c[1], R) + cir(sc[0], sc[1], r) + thin(c[0] - R, c[1], c[0] + R, c[1], 1.3) + thin(c[0], c[1] - R, c[0], c[1] + R, 1.3) + thin(...L, ...Tp, 1.3)
      + dot(c[0], c[1]) + dot(sc[0], sc[1]) + dim(L[0], L[1], Tp[0], Tp[1], 46)
      + `<path d="M140 217Q153 175 141 130" fill="none" stroke="#222" stroke-width="1.1"/><path d="M139 125L146 134L139 136Z" fill="#222" stroke="none"/>`
      + lbl(134, 233, "30 cm", 15));
  })();

  // Mission 1(t28): 태극 모양 도형
  const figT28 = (() => {
    const c = [150, 170], R = 150, x = c[0];
    return svgBox("0 0 330 340", "지름이 큰 원 안에 위쪽 반원(왼쪽으로 볼록, 흰색)과 아래쪽 가장 작은 반원(오른쪽으로 볼록)을 이어 만든 태극 모양. 큰 원의 왼쪽 반원에서 위쪽 반원을 뺀 부분과 가장 작은 반원을 색칠함", 330,
      `<defs>${hatchU8("u5t28")}</defs>` + cir(c[0], c[1], R)
      + stk(`M${x} ${c[1] - R}A${R} ${R} 0 0 0 ${x} ${c[1] + R}Z`, "url(#u5t28)", 1.5) + stk(`M${x} ${c[1] - R}A${100} ${100} 0 0 0 ${x} ${c[1] + 50}Z`, "#fff", 1.5)
      + stk(`M${x} ${c[1] + 50}A${50} ${50} 0 0 1 ${x} ${c[1] + R}Z`, "url(#u5t28)", 1.5) + cir(c[0], c[1], R, "none")
      + thin(x, c[1] - R, x, c[1] + R, 1.5) + dot(c[0], c[1]) + dim(x + 6, c[1] - R + 2, x + 6, c[1] + 50 - 2, -22) + lbl(x + 48, c[1] - 30, "20 cm", 14));
  })();

  // Mission 6(t33): 반지름 4cm 원 9개
  const figT33 = (() => {
    const r = 36, cs = [48, 120, 192], sq = (cs[2] - cs[0]);
    const circles = (list, fill) => list.map(([i, j]) => cir(cs[i], cs[j], r, fill)).join("");
    return svgBox("0 0 240 240", "반지름이 4cm인 원 9개를 3줄 3칸으로 붙인 도형. 네 모서리의 원과 가운데 원, 원 사이의 틈을 색칠하고 변 가운데의 원 4개는 색칠하지 않음", 240,
      `<defs>${hatchU8("u5t33")}</defs>` + `<rect x="${cs[0]}" y="${cs[0]}" width="${sq}" height="${sq}" fill="url(#u5t33)" stroke="none"/>`
      + circles([[1, 0], [0, 1], [2, 1], [1, 2]], "#fff") + circles([[0, 0], [2, 0], [0, 2], [2, 2], [1, 1]], "url(#u5t33)")
      + `<path d="M${cs[0]} ${cs[0]}H${cs[2]}V${cs[2]}H${cs[0]}Z" fill="none" stroke="none"/>`);
  })();

  // 개념탐구 4(t34): 정사각형 안의 반원과 사분원
  const figT34 = (() => {
    const s = 14, x0 = 30, y0 = 20, S = 17 * s, TL = [x0, y0], TR = [x0 + S, y0], BL = [x0, y0 + S], BR = [x0 + S, y0 + S], r = S / 2;
    const lower = `M${BL}L${BR}L${TR}Z`, upper = `M${BL}L${TL}L${TR}Z`;
    const semi = `M${TL}A${r} ${r} 0 0 0 ${TR}Z`, quad = `M${TR}L${TL}A${S} ${S} 0 0 0 ${BR}Z`;
    return svgBox("0 0 300 310", "한 변이 17cm인 정사각형 안에 윗변을 지름으로 하는 반원과 오른쪽 위 꼭짓점을 중심으로 하는 사분원을 그리고 대각선을 그은 그림. 세 부분을 색칠함", 300,
      `<defs>${hatchU8("u5t34")}<clipPath id="u5t34lo"><path d="${lower}"/></clipPath><clipPath id="u5t34up"><path d="${upper}"/></clipPath></defs>`
      + `<path d="${lower}" fill="url(#u5t34)" stroke="none"/>` + `<g clip-path="url(#u5t34lo)"><path d="${quad}" fill="#fff" stroke="none"/></g>`
      + `<g clip-path="url(#u5t34up)"><path d="${quad}" fill="url(#u5t34)" stroke="none"/><path d="${semi}" fill="#fff" stroke="none"/></g>`
      + `<g clip-path="url(#u5t34lo)"><path d="${semi}" fill="url(#u5t34)" stroke="none"/></g>`
      + `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="#222" stroke-width="1.5"/>` + stk(`M${TL}A${r} ${r} 0 0 0 ${TR}`) + stk(`M${TL}A${S} ${S} 0 0 0 ${BR}`) + thin(...BL, ...TR, 1.5)
      + dim(x0 + 2, y0 + S + 8, x0 + S - 2, y0 + S + 8, 12) + Tm(x0 + S / 2, y0 + S + 38, "17 cm", 14));
  })();

  // Mission 5(t53): 직사각형 굴리기
  const figT53 = (() => {
    const s = 28, Ag = [44, 150], Bn = [44, 150 - 3 * s], Cd = [44 + 4 * s, 150 - 3 * s], Dr = [44 + 4 * s, 150];
    return svgBox("0 0 460 200", "직선 가 위에 놓인 직사각형 ㄱㄴㄷㄹ. 가로 4cm, 세로 3cm, 대각선 ㄱㄷ 5cm", 380,
      ln(14, 150, 450, 150, ' stroke-width="1.5"') + pth(`M${Ag}L${Bn}L${Cd}L${Dr}Z`) + thin(...Ag, ...Cd, 1.5) + rmark(Dr[0], Dr[1], -1, -1, 10)
      + Tm(Ag[0] - 8, Ag[1] + 18, "ㄱ", 14) + Tm(Bn[0] - 10, Bn[1] - 4, "ㄴ", 14) + Tm(Cd[0] + 4, Cd[1] - 6, "ㄷ", 14) + Tm(Dr[0] + 8, Dr[1] + 18, "ㄹ", 14)
      + Tm((Ag[0] + Dr[0]) / 2, 176, "4 cm", 13) + T(Dr[0] + 8, 150 - 1.5 * s + 4, "3 cm", 13) + lbl(78, 110, "5 cm", 13) + T(430, 140, "가", 14));
  })();

  // 개념탐구 6(t55): 작은 원 4개와 큰 원
  const figT55 = (() => {
    const c = [130, 130], k = 8, r = 5 * k, d = 5 * k, bigR = 10 * k, ctr = [[d, d], [-d, d], [d, -d], [-d, -d]].map(([x, y]) => [c[0] + x, c[1] - y]);
    return svgBox("0 0 260 260", "크기가 같은 작은 원 4개가 서로 맞닿아 있고 큰 원이 이 원들과 겹쳐 있는 그림. 큰 원 밖으로 나온 작은 원의 부분은 빗금, 큰 원 안에서 작은 원들 밖의 부분은 점무늬로 칠함", 260,
      `<defs>${hatchU8("u5t55h")}${dotU8("u5t55d")}<clipPath id="u5t55c"><circle cx="${c[0]}" cy="${c[1]}" r="${bigR}"/></clipPath></defs>`
      + ctr.map(p => cir(p[0], p[1], r, "url(#u5t55h)")).join("") + cir(c[0], c[1], bigR, "url(#u5t55d)")
      + `<g clip-path="url(#u5t55c)">${ctr.map(p => cir(p[0], p[1], r, "#fff")).join("")}</g>`
      + cir(c[0], c[1], bigR, "none") + ctr.map(p => cir(p[0], p[1], r, "none")).join(""));
  })();
  const legendHatch = `<span role="img" aria-label="빗금 무늬 칸" style="display:inline-block;width:14px;height:14px;vertical-align:-3px;border:1.2px solid #222;background:repeating-linear-gradient(135deg,#222 0 1.2px,#fff 1.2px 5px)"></span>`;
  const legendDot = `<span role="img" aria-label="점무늬 칸" style="display:inline-block;width:14px;height:14px;vertical-align:-3px;border:1.2px solid #222;background:radial-gradient(#222 0.9px,#fff 1.1px) 0 0/4px 4px"></span>`;

  // Mission 3(t62): 접은 종이
  const figT62 = (() => {
    const s = 14, x0 = 30, y0 = 38, S = 18 * s;
    const A = [x0, y0], Bp = [x0 + S, y0], Cp = [x0 + S, y0 + S], Dp = [x0, y0 + S], q = 3 * s;
    const P = [[x0 + q, y0], [x0 + S, y0 + q], [x0 + S - q, y0 + S], [x0, y0 + S - q]];
    const refl = (pt, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy); const fx = a[0] + t * dx, fy = a[1] + t * dy; return [n2(2 * fx - pt[0]), n2(2 * fy - pt[1])]; };
    const corners = [[A, P[0], P[3]], [Bp, P[1], P[0]], [Cp, P[2], P[1]], [Dp, P[3], P[2]]];
    const tris = corners.map(([v, a, b]) => `M${refl(v, a, b)}L${a}L${b}Z`);
    const mid = [x0 + S / 2, y0 + S / 2];
    return svgBox("0 0 320 320", "한 변이 18cm인 정사각형 종이의 각 꼭짓점에서 3cm 떨어진 점을 이어 접은 그림. 접힌 부분이 검게 보이고 가운데에 가장 작은 정사각형이 생김", 320,
      `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="#222" stroke-width="1.1" stroke-dasharray="3 3"/>`
      + pth(`M${P.map(p => p.join(" ")).join("L")}Z`, "#fff") + tris.map(d => `<path d="${d}" fill="${dark}" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>`).join("")
      + cir(mid[0], mid[1], 6 * s)
      + dim(x0, y0 - 6, x0 + q, y0 - 6, -6) + Tm(x0 + q / 2, y0 - 14, "3 cm", 12) + dim(x0 - 8, y0, x0 - 8, y0 + S, 10) + Tm(x0 - 22, y0 + S / 2 + 5, "18 cm", 13).replace('text-anchor="middle"', 'text-anchor="middle" transform="rotate(-90 ' + (x0 - 22) + " " + (y0 + S / 2) + ')"'));
  })();

  // ---- 6차(2026-12-16): 사용자 결정으로 연 5단원 문항 그림. 필기·학생 표시는 옮기지 않고 인쇄 구조만 그린다 ----
  const G6 = "#c9c9c9", D6 = "#8a8a8a", K6 = "#555";
  const ps = (d, fill = "none", w = 1.5, extra = "") => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
  const pf = (d, fill) => `<path d="${d}" fill="${fill}" stroke="none"/>`;
  const L6 = (x1, y1, x2, y2, w = 1.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="${w}"/>`;
  const rot90 = (x, y, k, c) => { let a = x - c, b = y - c; for (let i = 0; i < k; i++) [a, b] = [-b, a]; return [n2(a + c), n2(b + c)]; };

  // 개념탐구 1: 원 안의 정육각형, 원을 둘러싼 정사각형
  const figE1 = (() => {
    const r = 62, c1 = [95, 90], c2 = [265, 90];
    const hex = [0, 60, 120, 180, 240, 300].map(d => pol(c1[0], c1[1], r, d));
    return svgBox("0 0 360 180", "원 안에 정육각형과 세 대각선을 그린 그림과, 정사각형 안에 꼭 맞는 원과 중심을 지나는 가로·세로선을 그린 그림", 360,
      cir(c1[0], c1[1], r) + ps(polyD(hex)) + L6(...hex[0], ...hex[3]) + L6(...hex[1], ...hex[4]) + L6(...hex[2], ...hex[5])
      + `<rect x="${c2[0] - r}" y="${c2[1] - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(c2[0], c2[1], r)
      + L6(c2[0], c2[1] - r, c2[0], c2[1] + r) + L6(c2[0] - r, c2[1], c2[0] + r, c2[1]));
  })();

  // 예제 4-1: 사다리꼴 ㄱㄴㄷㄹ을 점 ㄴ을 중심으로 60° 돌린 그림
  const figT35 = (() => {
    const s = 24, ox = 100, oy = 262, X = (x, y) => [n2(ox + s * x), n2(oy - s * y)], q = Math.sqrt(3) / 2;
    const rot = (x, y) => [x * 0.5 - y * q, x * q + y * 0.5];
    const g = [1.4, 5.2], h = [5.5, 5.2], nn = [0, 0], d = [10, 0];
    const g2 = rot(...g), h2 = rot(...h), d2 = rot(...d);
    const p = pt => X(...pt).join(" ");
    const outline = `M${p(nn)}L${p(g2)}L${p(h2)}L${p(d2)}A${10 * s} ${10 * s} 0 0 1 ${p(d)}Z`;
    const box = (pt, ch, dx, dy) => { const a = X(...pt); return `<rect x="${a[0] + dx}" y="${a[1] + dy}" width="20" height="20" fill="#fff" stroke="#222" stroke-width="1"/>` + Tm(a[0] + dx + 10, a[1] + dy + 15, ch, 13); };
    return svgBox("0 0 360 300", "사다리꼴 ㄱㄴㄷㄹ을 점 ㄴ을 중심으로 60° 돌린 그림. 처음 사다리꼴 밖의 돌린 부분과 부채꼴 부분을 색칠함. 밑변 ㄴㄷ은 10cm", 360,
      ps(outline, G6) + ps(`M${p(nn)}L${p(d)}L${p(h)}L${p(g)}Z`, "#fff") + L6(...X(...nn), ...X(...d2), 1.5)
      + box(g, "ㄱ", -24, -34) + box(h, "ㄹ", 6, -34)
      + Tm(ox - 12, oy + 18, "ㄴ", 14) + Tm(ox + 10 * s + 12, oy + 18, "ㄷ", 14)
      + `<path d="M${ox + 36} ${oy}A36 36 0 0 0 ${n2(ox + 18)} ${n2(oy - 31.2)}" fill="none" stroke="#222" stroke-width="1.2"/>` + T(ox + 42, oy - 12, "60°", 13)
      + dim(ox, oy + 10, ox + 10 * s, oy + 10, 12) + Tm(ox + 5 * s, oy + 40, "10cm", 14));
  })();

  // 예제 4-2: 반지름 5cm 반원을 지름의 한 끝점을 중심으로 45° 돌린 그림
  const figT36 = (() => {
    const s = 22, ox = 30, oy = 215, X = (x, y) => [n2(ox + s * x), n2(oy - s * y)], k = Math.SQRT1_2;
    const A = X(0, 0), B = X(10, 0), O = X(5, 0), Tp = X(5, 5), A2 = X(10 - 10 * k, 10 * k), M = X(10 - 5 * k, 5 * k), R = 5 * s;
    const left = `M${A}A${10 * s} ${10 * s} 0 0 1 ${A2}L${Tp}A${R} ${R} 0 0 0 ${A}Z`;
    const right = `M${Tp}A${R} ${R} 0 0 1 ${B}Z`;
    return svgBox("0 0 300 260", "지름 10cm인 반원을 지름의 오른쪽 끝점을 중심으로 45° 돌린 그림. 돌린 반원의 지름이 처음 반원의 꼭대기를 지남", 300,
      ps(left, D6) + ps(right, D6)
      + ps(`M${A}A${R} ${R} 0 0 1 ${B}`) + L6(...A, ...B) + L6(...B, ...A2) + ps(`M${A2}A${R} ${R} 0 0 1 ${B}`) + ps(`M${A}A${10 * s} ${10 * s} 0 0 1 ${A2}`)
      + L6(...A, ...Tp, 1.3) + L6(...Tp, ...B, 1.3) + dsl(O[0], O[1], Tp[0], Tp[1]) + dot0(O[0], O[1])
      + `<path d="M${B[0] - 44} ${B[1]}A44 44 0 0 1 ${n2(B[0] - 44 * k)} ${n2(B[1] - 44 * k)}" fill="none" stroke="#222" stroke-width="1.2"/>` + T(B[0] - 86, B[1] - 14, "45°", 13)
      + dim(A[0], A[1] + 10, B[0], B[1] + 10, 14) + Tm(O[0], A[1] + 42, "10cm", 14));
  })();

  // 예제 4-3: 한 변 16cm 정사각형, 네 꼭짓점을 중심으로 하는 사분원 4개
  const figT37 = (() => {
    const s = 15, ox = 30, oy = 20, rr = Math.sqrt(128), R = rr * s, X = (x, y) => [n2(ox + s * x), n2(oy + s * y)], c = 8;
    let shade = "", arcs = "";
    for (let k = 0; k < 4; k++) {
      const a = rot90(16 - rr, 0, k, c), o = rot90(8, 8, k, c), b = rot90(rr, 0, k, c);
      shade += pf(`M${X(...a)}A${R} ${R} 0 0 0 ${X(...o)}A${R} ${R} 0 0 0 ${X(...b)}Z`, G6);
      arcs += `<path d="M${X(...rot90(rr, 0, k, c))}A${R} ${R} 0 0 1 ${X(...rot90(0, rr, k, c))}" fill="none" stroke="#222" stroke-width="1.5"/>`;
    }
    return svgBox("0 0 290 285", "한 변이 16cm인 정사각형 ㄱㄴㄷㄹ의 네 꼭짓점을 중심으로 하는 사분원 4개를 그린 그림. 변의 가운데에 모인 잎 모양 4개를 색칠함", 290,
      shade + `<rect x="${ox}" y="${oy}" width="${16 * s}" height="${16 * s}" fill="none" stroke="#222" stroke-width="1.5"/>` + arcs
      + dsl(ox, oy, ox + 16 * s, oy + 16 * s) + dsl(ox + 16 * s, oy, ox, oy + 16 * s)
      + Tm(ox - 12, oy + 4, "ㄱ", 14) + Tm(ox + 16 * s + 12, oy + 4, "ㄹ", 14) + Tm(ox - 12, oy + 16 * s + 14, "ㄴ", 14) + Tm(ox + 16 * s + 12, oy + 16 * s + 14, "ㄷ", 14));
  })();

  // 예제 4-4: 반지름 10cm 원 3개가 서로의 중심을 지나게 겹친 그림
  const figT38 = (() => {
    const r = 64, c1 = [130, 88], c2 = [98, 143.4], c3 = [162, 143.4];
    const cc = (c, extra) => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" ${extra}/>`;
    const defs = `<defs><clipPath id="u5t38a">${cc(c1, "")}</clipPath><clipPath id="u5t38b">${cc(c2, "")}</clipPath><clipPath id="u5t38c">${cc(c3, "")}</clipPath></defs>`;
    const lens = (a, b) => `<g clip-path="url(#u5t38${a})">${cc({ b: c2, c: c3 }[b], `fill="${K6}" stroke="none"`)}</g>`;
    return svgBox("0 0 260 215", "반지름이 같은 원 3개가 각각 다른 원의 중심을 지나도록 겹친 그림. 두 원만 겹친 부분 3조각을 색칠하고 세 원이 모두 겹친 가운데는 칠하지 않음", 260,
      defs + lens("a", "b") + lens("a", "c") + `<g clip-path="url(#u5t38b)">${cc(c3, `fill="${K6}" stroke="none"`)}</g>`
      + `<g clip-path="url(#u5t38a)"><g clip-path="url(#u5t38b)">${cc(c3, 'fill="#fff" stroke="none"')}</g></g>`
      + cc(c1, 'fill="none" stroke="#222" stroke-width="1.5"') + cc(c2, 'fill="none" stroke="#222" stroke-width="1.5"') + cc(c3, 'fill="none" stroke="#222" stroke-width="1.5"')
      + L6(c1[0] - r, c1[1], c1[0] + r, c1[1], 1.5) + dot0(c1[0], c1[1]) + T(104, 62, "60°", 13) + T(190, 152, "60°", 13));
  })();

  // Mission 3 (63쪽): 가로 12cm, 세로 6cm 직사각형 안의 반지름 3cm 원 2개와 대각선
  const figT41 = (() => {
    const s = 24, ox = 30, oy = 24, W = 12 * s, H = 6 * s, r = 3 * s;
    const c1 = [ox + r, oy + r], c2 = [ox + 3 * r, oy + r];
    const cc = (c, extra) => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" ${extra}/>`;
    return svgBox("0 0 380 215", "가로 12cm, 세로 6cm인 직사각형 안에 반지름 3cm인 원 2개가 맞닿아 있고 대각선이 그어진 그림. 대각선 위쪽의 원 부분과 대각선 아래쪽의 원 밖 부분을 색칠함", 380,
      `<defs><clipPath id="u5t41"><polygon points="${ox},${oy + H} ${ox},${oy} ${ox + W},${oy}"/></clipPath></defs>`
      + `<polygon points="${ox},${oy + H} ${ox + W},${oy + H} ${ox + W},${oy}" fill="${G6}" stroke="none"/>`
      + cc(c1, 'fill="#fff" stroke="none"') + cc(c2, 'fill="#fff" stroke="none"')
      + `<g clip-path="url(#u5t41)">${cc(c1, `fill="${G6}" stroke="none"`)}${cc(c2, `fill="${G6}" stroke="none"`)}</g>`
      + `<rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="none" stroke="#222" stroke-width="1.5"/>` + cc(c1, 'fill="none" stroke="#222" stroke-width="1.5"') + cc(c2, 'fill="none" stroke="#222" stroke-width="1.5"')
      + L6(ox, oy + H, ox + W, oy, 1.5) + L6(c1[0], c1[1], ox + 2 * r, c1[1], 1.3) + L6(ox + 2 * r, c1[1], c2[0], c2[1], 1.3) + dot0(c1[0], c1[1]) + dot0(c2[0], c2[1])
      + Tm(ox + 1.4 * r, oy + r - 6, "3cm", 13) + Tm(ox + 2.6 * r, oy + r + 18, "3cm", 13)
      + dim(ox, oy + H + 8, ox + W, oy + H + 8, 12) + Tm(ox + W / 2, oy + H + 42, "12cm", 14) + dim(ox + W + 8, oy + 2, ox + W + 8, oy + H - 2, -12) + T(ox + W + 24, oy + H / 2 + 5, "6cm", 14));
  })();

  // Mission 5 (63쪽): 위 반원 + 아래 직사각형 안의 사분원 2개
  const figT43 = (() => {
    const L = 60, Rt = 236, top = 110, bot = 198, cx = 148, r = 88;
    const centre = `M${L} ${top}L${Rt} ${top}A${r} ${r} 0 0 0 ${cx} ${bot}A${r} ${r} 0 0 0 ${L} ${top}Z`;
    return svgBox("0 0 300 250", "가로 4cm, 세로 2cm인 직사각형 위에 지름 4cm인 반원을 붙인 그림. 직사각형 아래 두 꼭짓점을 중심으로 하는 반지름 2cm 사분원 2개를 뺀 가운데 부분과 위 반원을 색칠함", 300,
      ps(`M${L} ${top}A${r} ${r} 0 0 1 ${Rt} ${top}Z`, K6) + ps(centre, K6)
      + `<rect x="${L}" y="${top}" width="${Rt - L}" height="${bot - top}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/>`
      + L6(L, top, Rt, top, 1.6)
      + `<path d="M${L + 9} ${top}V${top + 9}H${L}M${Rt - 9} ${top}V${top + 9}H${Rt}M${L + 9} ${bot}V${bot - 9}H${L}M${Rt - 9} ${bot}V${bot - 9}H${Rt}" fill="none" stroke="#222" stroke-width="1.2"/>`
      + T(cx - 17, 72, "4cm", 14, ' fill="#fff"') + dim(L - 8, top + 2, L - 8, bot - 2, 16) + Tm(26, 160, "2cm", 14));
  })();

  // Mission 6 (63쪽): 한 변 10cm 정사각형, 꼭짓점이 중심인 사분원 4개, 모서리 쪽 조각 색칠
  const figT44 = (() => {
    const s = 28, ox = 62, oy = 25, rr = Math.sqrt(50), R = rr * s, a = 10 - rr, X = (x, y) => [n2(ox + s * x), n2(oy + s * y)], c = 5;
    let shade = "", arcs = "";
    for (let k = 0; k < 4; k++) {
      const p0 = rot90(0, 0, k, c), p1 = rot90(a, 0, k, c), o = rot90(5, 5, k, c), p2 = rot90(0, a, k, c);
      shade += pf(`M${X(...p0)}L${X(...p1)}A${R} ${R} 0 0 0 ${X(...o)}A${R} ${R} 0 0 0 ${X(...p2)}Z`, G6);
      arcs += `<path d="M${X(...rot90(rr, 0, k, c))}A${R} ${R} 0 0 1 ${X(...rot90(0, rr, k, c))}" fill="none" stroke="#222" stroke-width="1.5"/>`;
    }
    return svgBox("0 0 360 335", "한 변이 10cm인 정사각형의 네 꼭짓점을 중심으로 하는 사분원 4개를 그린 그림. 정사각형의 네 모서리 쪽 조각을 색칠함", 360,
      shade + `<rect x="${ox}" y="${oy}" width="${10 * s}" height="${10 * s}" fill="none" stroke="#222" stroke-width="1.5"/>` + arcs
      + dim(ox - 10, oy + 2, ox - 10, oy + 10 * s - 2, 18) + Tm(ox - 44, oy + 5 * s + 5, "10cm", 14));
  })();

  // 개념탐구 5: 변이 24·7·15·20인 사각형을 따라 반지름 2cm 원이 한 바퀴
  const figT45 = (() => {
    const s = 11, ox = 46, oy = 250, X = (x, y) => [ox + s * x, oy - s * y];
    const V = [[0, 7], [12, 16], [24, 0], [0, 0]].map(pt => X(...pt));
    const off = d => {
      const n = V.length, nrm = [];
      for (let i = 0; i < n; i++) { const a = V[i], b = V[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); nrm.push([dy / len, -dx / len]); }
      let path = "";
      for (let i = 0; i < n; i++) {
        const pv = nrm[(i + n - 1) % n], cu = nrm[i], v = V[i];
        path += (i === 0 ? "M" : "L") + n2(v[0] + d * pv[0]) + " " + n2(v[1] + d * pv[1]) + "A" + d + " " + d + " 0 0 1 " + n2(v[0] + d * cu[0]) + " " + n2(v[1] + d * cu[1]);
      }
      return path + "Z";
    };
    const cm = [V[1][0] + 0.3 * (V[2][0] - V[1][0]) + 22 * 0.8, V[1][1] + 0.3 * (V[2][1] - V[1][1]) - 22 * 0.6];
    return svgBox("0 0 380 300", "변의 길이가 24cm, 7cm, 15cm, 20cm인 사각형의 바깥쪽 둘레를 따라 반지름 2cm인 원이 한 바퀴 움직이는 그림. 아래 왼쪽 꼭짓점은 직각", 380,
      ps(off(44), "none", 1.5) + ps(off(22), "none", 1.1, ' stroke-dasharray="4 3"')
      + ps(`M${V.map(v => v.join(" ")).join("L")}Z`, "none", 1.8)
      + cir(n2(cm[0]), n2(cm[1]), 22, "#fff") + dot0(n2(cm[0]), n2(cm[1]))
      + `<path d="M${ox + 12} ${oy}V${oy - 12}H${ox}" fill="none" stroke="#222" stroke-width="1.2"/>`
      + Tm(112, 150, "15cm", 14) + T(246, 190, "20cm", 14) + T(54, 222, "7cm", 14) + Tm(178, 240, "24cm", 14));
  })();

  // 예제 5-1: 반지름 4cm 원이 10·8·20·8·10 길 위를 굴러감
  const figT46 = (() => {
    const s = 9, ox = 60, y0 = 84, y1 = 156, r = 36;
    return svgBox("0 0 480 215", "반지름 4cm인 원이 왼쪽 끝에서 출발해 가로 10cm, 세로 8cm, 가로 20cm, 세로 8cm, 가로 10cm인 길을 따라 굴러가는 그림", 480,
      ps(`M${ox - 40} ${y0}H${ox + 10 * s}V${y1}H${ox + 30 * s}V${y0}H${ox + 40 * s + 40}`, "none", 1.8)
      + cir(ox, y0 - r, r, "#fff") + dot0(ox, y0 - r) + L6(ox, y0 - r, ox - r, y0 - r, 1.3) + Tm(ox - 18, y0 - r - 6, "4cm", 11)
      + cir(ox + 40 * s, y0 - r, r, "#fff") + dot0(ox + 40 * s, y0 - r)
      + dim(ox, y0 + 8, ox + 10 * s, y0 + 8, 8) + Tm(ox + 5 * s, y0 + 32, "10cm", 12)
      + Tm(ox + 10 * s + 26, (y0 + y1) / 2 + 4, "8cm", 12) + Tm(ox + 30 * s - 26, (y0 + y1) / 2 + 4, "8cm", 12)
      + dim(ox + 10 * s, y1 + 8, ox + 30 * s, y1 + 8, 12) + Tm(ox + 20 * s, y1 + 38, "20cm", 12)
      + dim(ox + 30 * s, y0 + 8, ox + 40 * s, y0 + 8, 8) + Tm(ox + 35 * s, y0 + 32, "10cm", 12));
  })();

  // 예제 5-2: 직각삼각형 ㄱㄴㄷ을 직선 위에서 화살표 방향으로 굴림
  const figT47 = (() => {
    const s = 38, ox = 50, oy = 225, h = 3 * Math.sqrt(3) * s;
    const N = [ox, oy], Dd = [ox + 3 * s, oy], Gg = [ox + 3 * s, n2(oy - h)];
    return svgBox("0 0 260 270", "점 ㄷ이 직각이고 ㄱㄴ이 6cm, ㄴㄷ이 3cm, 각 ㄴ이 60°인 직각삼각형 ㄱㄴㄷ이 직선 위에 놓여 있고 오른쪽 화살표 방향으로 굴러가는 그림", 260,
      L6(10, oy, 240, oy, 1.5) + ps(`M${N}L${Dd}L${Gg}Z`, "none", 1.8)
      + `<path d="M${Dd[0] - 10} ${oy}V${oy - 10}H${Dd[0]}" fill="none" stroke="#222" stroke-width="1.2"/>`
      + `<path d="M${ox + 30} ${oy}A30 30 0 0 0 ${ox + 15} ${n2(oy - 26)}" fill="none" stroke="#222" stroke-width="1.2"/>` + T(ox + 36, oy - 12, "60°", 13)
      + Tm(Gg[0] + 2, Gg[1] - 8, "ㄱ", 14) + Tm(N[0] - 10, oy + 18, "ㄴ", 14) + Tm(Dd[0] + 12, oy + 18, "ㄷ", 14)
      + T(ox + 4, oy - h / 2 - 8, "6cm", 14) + dim(ox, oy + 8, Dd[0], oy + 8, 10) + Tm(ox + 1.5 * s, oy + 40, "3cm", 14)
      + L6(196, oy - 22, 236, oy - 22, 2.2) + `<path d="M228 ${oy - 29}L238 ${oy - 22}L228 ${oy - 15}" fill="none" stroke="#222" stroke-width="2"/>`);
  })();

  // Mission 3 (65쪽): 반지름 1cm 원이 직각으로 굽은 길을 따라 ㄱ에서 ㄴ까지
  const figT51 = (() => {
    const s = 40, ox = 70, oy = 150;
    return svgBox("0 0 460 200", "반지름 1cm인 원이 점 ㄱ에서 출발해 바닥 2cm, 벽 2cm, 위 4cm, 벽 2cm, 바닥 2cm인 좌우 대칭 길을 따라 점 ㄴ까지 굴러가는 그림", 460,
      ps(`M${ox - 60} ${oy}H${ox + 2 * s}V${oy - 2 * s}H${ox + 6 * s}V${oy}H${ox + 9.5 * s}`, "none", 1.8)
      + cir(ox, oy - s, s, "#fff") + dot0(ox, oy - s) + L6(ox, oy - s, ox + s, oy - s, 1.3) + Tm(ox + 20, oy - s - 6, "1cm", 11) + Tm(ox - 15, oy - s - 14, "ㄷ", 13)
      + `<path d="M${ox + 2 * s - 10} ${oy}V${oy - 10}H${ox + 2 * s}M${ox + 6 * s + 10} ${oy}V${oy - 10}H${ox + 6 * s}" fill="none" stroke="#222" stroke-width="1.2"/>`
      + dim(ox, oy + 8, ox + 2 * s, oy + 8, 10) + Tm(ox + s, oy + 36, "2cm", 12) + dim(ox + 6 * s, oy + 8, ox + 8 * s, oy + 8, 10) + Tm(ox + 7 * s, oy + 36, "2cm", 12)
      + dim(ox + 2 * s, oy - 2 * s - 8, ox + 6 * s, oy - 2 * s - 8, -10) + Tm(ox + 4 * s, oy - 2 * s - 24, "4cm", 12)
      + Tm(ox + 2 * s + 30, oy - s + 4, "2cm", 12) + Tm(ox + 6 * s - 30, oy - s + 4, "2cm", 12)
      + Tm(ox, oy + 34, "ㄱ", 14) + Tm(ox + 8 * s, oy + 34, "ㄴ", 14));
  })();

  // Mission 6 (65쪽): 8m×5m 울타리 한 꼭짓점에 10m 끈으로 양을 묶음
  const figT54 = (() => {
    const x0 = 200, y0 = 215, s = 17, W = 8 * s, H = 5 * s, r10 = 10 * s, r5 = 5 * s, r2 = 2 * s;
    const sheep = `<ellipse cx="165" cy="200" rx="13" ry="8" fill="#fff" stroke="#222" stroke-width="1.2"/><circle cx="150" cy="197" r="5" fill="#333" stroke="none"/>`
      + L6(158, 207, 158, 214, 1.2) + L6(172, 207, 172, 214, 1.2);
    return svgBox("0 0 400 420", "가로 8m, 세로 5m인 직사각형 울타리의 왼쪽 아래 꼭짓점에 10m 끈으로 양이 묶여 있는 그림. 양은 울타리 안으로 들어갈 수 없음", 400,
      `<rect x="${x0}" y="${y0 - H}" width="${W}" height="${H}" fill="#fff" stroke="#222" stroke-width="1.6"/>`
      + sheep + T(x0 + W + 8, y0 - H / 2 + 5, "5m", 14)
      + dim(x0, y0 + 8, x0 + W, y0 + 8, 8) + Tm(x0 + W / 2, y0 + 40, "8 m", 14));
  })();

  // 확인학습 23: 반지름 12cm 반원 5개를 이웃 반원의 중심을 지나게 겹친 그림
  const fig23 = (() => {
    let body = L6(20, 85, 380, 85, 1.5);
    for (let k = 0; k < 5; k++) { const cx = 80 + 60 * k; body += `<path d="M${cx - 60} 85A60 60 0 0 1 ${cx + 60} 85" fill="none" stroke="#222" stroke-width="1.5"/>`; }
    return svgBox("0 0 400 100", "같은 반원 5개를 한 줄로 놓되 각 반원이 이웃한 반원의 중심을 지나도록 겹친 그림. 반지름 12cm", 400, body);
  })();

  // 확인학습 36: 변이 모두 4cm인 칠각형의 꼭짓점을 중심으로 한 같은 원 7개
  const fig36 = (() => {
    const R = 4 / (2 * Math.sin(Math.PI / 7)) * 22, r = 44, cc = [150, 150];
    const V = [0, 1, 2, 3, 4, 5, 6].map(k => pol(cc[0], cc[1], R, 90 + k * 360 / 7));
    const circ = (v, extra) => `<circle cx="${v[0]}" cy="${v[1]}" r="${r}" ${extra}/>`;
    return svgBox("0 0 300 300", "변의 길이가 모두 4cm인 칠각형의 일곱 꼭짓점을 각각 중심으로 하여 크기가 같은 원 7개를 그린 그림. 이웃한 원은 서로 맞닿음", 300,
      `<defs><clipPath id="u5p36"><polygon points="${V.map(v => v.join(",")).join(" ")}"/></clipPath></defs>`
      + `<g clip-path="url(#u5p36)">${V.map(v => circ(v, `fill="${G6}" stroke="none"`)).join("")}</g>`
      + V.map(v => circ(v, 'fill="none" stroke="#222" stroke-width="1.3"')).join("") + ps(polyD(V), "none", 1.8));
  })();

  // 확인학습 40: 원 안팎의 정육각형
  const fig40 = (() => {
    const c = [150, 155], Ro = 100, ri = Ro * Math.sqrt(3) / 2;
    const out = [90, 30, 330, 270, 210, 150].map(d => pol(c[0], c[1], Ro, d)), inn = [60, 0, 300, 240, 180, 120].map(d => pol(c[0], c[1], ri, d));
    return svgBox("0 0 300 280", "원 밖의 정육각형과 원 안의 정육각형. 점 ㄴ, ㄹ은 바깥 정육각형의 이웃한 두 꼭짓점이고 점 ㄱ, ㄷ은 안쪽 정육각형의 이웃한 두 꼭짓점이며 ㅇ은 원의 중심", 300,
      ps(polyD(out)) + cir(c[0], c[1], n2(ri)) + ps(polyD(inn))
      + L6(c[0], c[1], ...inn[5], 1.3) + L6(c[0], c[1], ...inn[0], 1.3) + L6(c[0], c[1], ...out[0], 1.3) + L6(c[0], c[1], ...out[1], 1.3) + dot0(c[0], c[1])
      + Tm(out[0][0], out[0][1] - 8, "ㄴ", 14) + Tm(inn[5][0] - 14, inn[5][1] - 6, "ㄱ", 14) + Tm(inn[0][0] + 14, inn[0][1] - 6, "ㄷ", 14) + Tm(out[1][0] + 14, out[1][1] - 4, "ㄹ", 14) + Tm(c[0] + 8, c[1] + 16, "ㅇ", 14));
  })();

  // 확인학습 42: 트랙
  const fig42 = (() => {
    const cy = 75, x1 = 75, x2 = 339, ro = 55, ri = 33;
    const stad = (r, extra) => `<path d="M${x1} ${cy - r}H${x2}A${r} ${r} 0 0 1 ${x2} ${cy + r}H${x1}A${r} ${r} 0 0 1 ${x1} ${cy - r}Z" ${extra}/>`;
    return svgBox("0 0 410 175", "가운데가 직사각형이고 양쪽 끝이 반원인 트랙 모양. 안쪽 폭 30m, 곧은 부분 120m, 트랙의 너비 10m", 410,
      stad(ro, `fill="${K6}" stroke="#222" stroke-width="1.5"`) + stad(ri, 'fill="#fff" stroke="#222" stroke-width="1.5"')
      + dsl(x1, cy - ri, x1, cy + ri) + dsl(x2, cy - ri, x2, cy + ri) + T(x1 + 6, cy + 5, "30m", 13)
      + T(x1 + 70, cy - ri - 6, "10m", 12, ' text-anchor="middle" fill="#fff"') + T(x1 + 70, cy + ri + 17, "10m", 12, ' text-anchor="middle" fill="#fff"')
      + dim(x1, cy + ro + 6, x2, cy + ro + 6, 10) + Tm((x1 + x2) / 2, cy + ro + 36, "120m", 14));
  })();

  // 확인학습 47: 마름모 안의 지름 6cm 원 4개
  const fig47 = (() => {
    const c = [170, 100], s = 10;
    const cs = [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, y]) => cir(c[0] + x * s, c[1] + y * s, 3 * s, "#fff"));
    return svgBox("0 0 340 200", "두 대각선이 16cm, 30cm인 마름모 안에 지름 6cm인 크기가 같은 원 4개를 2개씩 두 줄로 서로 맞닿게 그린 그림. 마름모에서 원과 원 사이 빈틈까지 뺀 나머지를 색칠함", 340,
      ps(`M20 100L170 20L320 100L170 180Z`, K6) + `<rect x="${c[0] - 3 * s}" y="${c[1] - 3 * s}" width="${6 * s}" height="${6 * s}" fill="#fff" stroke="none"/>` + cs.join(""));
  })();

  // 확인학습 49: 큰 원과 지름 위의 반원 4개
  const fig49 = (() => {
    const s = 14, y = 190, gx = 20, nx = gx + 12 * s, dx = gx + 20 * s, rx = gx + 24 * s, R = 12 * s;
    const left = `M${gx} ${y}A${6 * s} ${6 * s} 0 0 1 ${nx} ${y}A${6 * s} ${6 * s} 0 0 0 ${rx} ${y}A${R} ${R} 0 0 1 ${gx} ${y}Z`;
    const mid = `M${gx} ${y}A${10 * s} ${10 * s} 0 0 1 ${dx} ${y}A${2 * s} ${2 * s} 0 0 0 ${rx} ${y}A${6 * s} ${6 * s} 0 0 1 ${nx} ${y}A${6 * s} ${6 * s} 0 0 0 ${gx} ${y}Z`;
    const right = `M${gx} ${y}A${R} ${R} 0 0 1 ${rx} ${y}A${2 * s} ${2 * s} 0 0 1 ${dx} ${y}A${10 * s} ${10 * s} 0 0 0 ${gx} ${y}Z`;
    const tag = (x, yy, ch) => `<circle cx="${x}" cy="${yy}" r="10" fill="#fff" stroke="#222" stroke-width="1"/>` + Tm(x, yy + 5, ch, 12);
    return svgBox("0 0 380 380", "지름 24cm인 큰 원의 지름 위에 점 ㄱ, ㄴ, ㄷ, ㄹ이 있고(ㄱㄴ 12cm, ㄴㄷ 8cm, ㄷㄹ 4cm) 지름 위에 반원 4개를 그려 큰 원을 ㉮, ㉯, ㉰ 세 부분으로 나눈 그림", 380,
      ps(left, "#ececec") + ps(mid, "#b5b5b5") + ps(right, "#7a7a7a")
      + cir(gx + R, y, R) + L6(gx, y, rx, y, 1.3)
      + Tm(gx - 10, y - 8, "ㄱ", 14) + Tm(nx, y - 8, "ㄴ", 14) + Tm(dx, y + 20, "ㄷ", 14) + Tm(rx + 10, y - 8, "ㄹ", 14)
      + tag(120, 290, "㉮") + tag(210, 90, "㉯") + tag(332, 165, "㉰"));
  })();

  const originals = {
    "6-2s-u5-practice-2-original": {
      prompt: P("원주가 긴 것부터 차례로 기호를 써라. (원주율 : 3.14)") + `<div><p>㉠ 지름이 10cm인 원</p><p>㉡ 반지름이 5.5cm인 원</p><p>㉢ 원주가 29.83cm인 원</p></div>`,
      answer: "㉡, ㉠, ㉢",
      solution: P("㉠의 원주는 10×3.14=31.4cm, ㉡의 원주는 5.5×2×3.14=34.54cm, ㉢의 원주는 29.83cm이다. 원주가 긴 것부터 차례로 쓰면 ㉡, ㉠, ㉢이다."),
      resultContract: "ordered-list"
    },
    "6-2s-u5-practice-3-original": {
      prompt: P("지름이 12.5cm인 원 모양의 접시를 몇 바퀴 굴렸더니 움직인 거리가 157cm였다. 접시를 몇 바퀴 굴린 것인가? (원주율 : 3.14)"),
      answer: "4바퀴",
      solution: P("접시가 한 바퀴 구르는 거리는 원주와 같으므로 12.5×3.14=39.25cm이다. 157÷39.25=4이므로 접시를 4바퀴 굴렸다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-6-original": {
      prompt: P("민수는 둘레가 1.57km인 공원을 굴렁쇠를 굴리며 한 바퀴 돌았다. 굴렁쇠를 500바퀴 굴렸다면 굴렁쇠의 지름은 몇 cm인가? (원주율 : 3.14)"),
      answer: "100cm",
      solution: P("1.57km=157000cm이므로 굴렁쇠 한 바퀴의 길이, 곧 원주는 157000÷500=314cm이다. 지름은 314÷3.14=100cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-9-original": {
      prompt: P("다음 부채꼴은 반지름이 5cm, 호의 길이가 6.28cm이다. 중심각의 크기는 몇 도인가? (원주율 : 3.14)") + fig9,
      answer: "72°",
      solution: P("반지름이 5cm인 원의 원주는 5×2×3.14=31.4cm이다. 호의 길이 6.28cm는 원주의 6.28÷31.4=1/5이므로 중심각은 360°×1/5=72°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-10-original": {
      prompt: P("원주가 10cm인 큰 원 안에 작은 원 3개가 들어 있는데 작은 원의 중심은 모두 큰 원의 지름 위에 있다고 한다. 작은 원들의 원주의 합은 몇 cm인가? (원주율 : 3.14)") + fig10,
      answer: "10cm",
      solution: P("작은 원 3개의 지름을 모두 더하면 큰 원의 지름과 같다. 원주는 지름×3.14이므로 작은 원들의 원주의 합은 큰 원의 원주와 같은 10cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-35-original": {
      prompt: P("다음 그림과 같은 직사각형과 둘레가 같은 원의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig35,
      answer: "314cm²",
      solution: P("직사각형의 둘레는 (20+11.4)×2=62.8cm이다. 원의 지름은 62.8÷3.14=20cm, 반지름은 10cm이므로 원의 넓이는 10×10×3.14=314cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-37-original": {
      prompt: P("다음은 반지름이 9cm인 원의 일부이다. 이 도형의 넓이는 몇 cm²인가? (원주율 : 3)") + fig37,
      answer: "20 1/4cm²",
      solution: P("반지름이 9cm이고 중심각이 30°인 부채꼴이므로 넓이는 9×9×3×30/360=81/4=20 1/4cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-44-original": {
      prompt: P("다음 그림은 원의 내부에 지름을 한 변으로 하는 직각이등변삼각형을 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3)") + fig44,
      answer: "162cm²",
      solution: P("원의 지름이 18cm이므로 반지름은 9cm이고 원의 넓이는 9×9×3=243cm²이다. 삼각형은 밑변이 18cm, 높이가 9cm이므로 넓이는 18×9÷2=81cm²이다. 색칠한 부분은 243−81=162cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-48-original": {
      prompt: P("다음 그림과 같이 20cm인 직사각형 안에 크기가 같은 원 8개를 서로 맞닿게 그렸다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig48,
      answer: "172cm²",
      solution: P("세로에 원이 2개 놓여 있으므로 원의 지름은 20÷2=10cm이고, 가로에는 원이 4개이므로 직사각형의 가로는 40cm이다. 직사각형의 넓이는 40×20=800cm², 원 8개의 넓이는 5×5×3.14×8=628cm²이므로 색칠한 부분은 800−628=172cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-52-original": {
      prompt: P("다음 두 직사각형에서 오려낼 수 있는 가장 큰 원을 ㉮, ㉯라고 할 때, ㉮, ㉯의 넓이의 차를 구하여라. (원주율 : 3.14)") + fig52,
      answer: "392.5cm²",
      solution: P("오려낼 수 있는 가장 큰 원의 지름은 직사각형의 짧은 변의 길이와 같다. 첫째 직사각형에서는 지름 20cm, 반지름 10cm이므로 넓이는 10×10×3.14=314cm²이고, 둘째 직사각형에서는 지름 30cm, 반지름 15cm이므로 넓이는 15×15×3.14=706.5cm²이다. 두 넓이의 차는 706.5−314=392.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-53-original": {
      prompt: P("한 변의 길이가 8cm인 정사각형에 들어가는 가장 큰 원을 그리고, 그 안에 가장 큰 정사각형을 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig53,
      answer: "18.24cm²",
      solution: P("원의 지름은 8cm이므로 반지름은 4cm이고 원의 넓이는 4×4×3.14=50.24cm²이다. 원 안의 정사각형의 대각선은 원의 지름 8cm와 같으므로 넓이는 8×8÷2=32cm²이다. 색칠한 부분은 50.24−32=18.24cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-55-original": {
      prompt: P("직사각형 안에 똑같은 원 4개를 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig55,
      answer: "168.56cm²",
      solution: P("가로 56cm에 원 4개가 놓여 있으므로 원의 지름은 56÷4=14cm이고 세로도 14cm이다. 한 칸의 정사각형 넓이는 14×14=196cm², 원의 넓이는 7×7×3.14=153.86cm²이므로 한 칸의 색칠한 부분은 196−153.86=42.14cm²이다. 4칸이므로 42.14×4=168.56cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-1-original": {
      prompt: P("다음 그림에서 원주는 각각 몇 cm인가? (원주율 : 3.14)") + fig1,
      answer: "(1) 56.52cm　(2) 43.96cm",
      solution: P("(1) 지름이 18cm이므로 원주는 18×3.14=56.52cm이다. (2) 반지름이 7cm이므로 지름은 14cm이고 원주는 14×3.14=43.96cm이다."),
      resultContract: "multi-part"
    },
    "6-2s-u5-practice-4-original": {
      prompt: P("직사각형 ㄱㄴㄷㄹ의 둘레는 60cm이다. 색칠한 부분의 둘레는 몇 cm인가? (원주율 : 3)") + fig4,
      answer: "48cm",
      solution: P("두 원은 서로의 중심을 지나므로 직사각형의 가로는 반지름 3개, 세로는 반지름 2개이다. 둘레가 반지름 10개의 길이와 같은 60cm이므로 반지름은 6cm이다. 원 한 개의 원주는 6×2×3=36cm이고, 색칠한 부분의 둘레는 두 원의 원주의 합 72cm에서 겹쳐진 호 24cm(원주의 1/3씩 2개)를 뺀 72−24=48cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-5-original": {
      prompt: P("다음과 같은 트랙에서 민석이는 바깥 트랙으로, 동훈이는 안쪽 트랙으로 한 바퀴 달릴 때 두 사람이 달린 거리의 차는 몇 m인가? (원주율 : 3.14)") + fig5,
      answer: "31.4m",
      solution: P("민석이가 달린 거리는 100×2+30×3.14=294.2m이고, 동훈이가 달린 거리는 100×2+20×3.14=262.8m이다. 두 거리의 차는 294.2−262.8=31.4m이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-8-original": {
      prompt: P("다음 그림과 같이 원 안에 정육각형을 그렸다. 원의 반지름이 5cm일 때, 원주는 육각형의 둘레의 길이보다 몇 cm 더 긴가? (원주율 : 3.14)") + fig8,
      answer: "1.4cm",
      solution: P("정육각형의 한 변은 원의 반지름 5cm와 같으므로 둘레는 5×6=30cm이다. 원주는 5×2×3.14=31.4cm이다. 따라서 31.4−30=1.4cm 더 길다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-11-original": {
      prompt: P("오른쪽 그림은 반지름이 20cm인 사분원 안에 반원 1개를 그린 것이다. 색칠한 부분의 둘레는 몇 cm인가? (원주율 : 3.14)") + fig11,
      answer: "82.8cm",
      solution: P("사분원의 호의 길이는 20×2×3.14÷4=31.4cm, 반원의 호의 길이는 20×3.14÷2=31.4cm이다. 곧은 부분은 20cm이므로 색칠한 부분의 둘레는 31.4+31.4+20=82.8cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-12-original": {
      prompt: P("다음은 세 원을 붙여 놓은 것이다. 이 도형 전체의 둘레를 구하여라. (원주율 : 3.14)") + fig12,
      answer: "94.2cm",
      solution: P("가운데 원의 반지름은 12−7=5cm, 오른쪽 원의 반지름은 8−5=3cm이다. 도형 전체의 둘레는 세 원의 원주의 합이므로 (7+5+3)×2×3.14=94.2cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-13-original": {
      prompt: P("오른쪽 그림은 정사각형 안에 반원 2개를 그린 것이다. 색칠한 부분의 둘레의 길이를 구하여라. (원주율 : 3.14)") + fig13,
      answer: "71.4cm",
      solution: P("두 반원은 정사각형의 한가운데에서 만나므로 색칠한 부분의 굽은 선은 반지름 10cm인 원의 1/4인 호 2개이다. 굽은 선의 길이는 10×2×3.14÷4×2=31.4cm이고 곧은 선은 20+20=40cm이므로 둘레는 40+31.4=71.4cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-14-original": {
      prompt: P("오른쪽 그림은 정사각형 안에 반원과 사분원을 각각 1개씩 그린 것이다. 색칠한 부분의 둘레의 길이를 구하여라. (원주율 : 3.14)") + fig14,
      answer: "132.48cm",
      solution: P("반원의 호의 길이는 32×3.14÷2=50.24cm이고 사분원의 호의 길이는 32×2×3.14÷4=50.24cm이다. 위쪽 곧은 선이 32cm이므로 둘레는 50.24+50.24+32=132.48cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-15-original": {
      prompt: P("지름이 45cm인 원을 만들었던 노끈을 모두 사용하여 다음과 같은 모양을 만들었다. □ 안에 알맞은 수를 써넣어라. (원주율 : 3.14)") + fig15,
      answer: "25",
      solution: P("노끈의 길이는 45×3.14=141.3cm이다. 곧은 선 2개는 31.4×2=62.8cm이므로 굽은 선의 길이는 141.3−62.8=78.5cm이다. 굽은 선은 지름이 □cm인 원의 원주와 같으므로 □=78.5÷3.14=25이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-16-original": {
      prompt: P("다음은 정사각형 안에 사분원 2개를 그린 것이다. 색칠된 부분의 둘레를 구하여라. (원주율 : 3.14)") + fig16,
      answer: "31.4cm",
      solution: P("색칠된 부분의 둘레는 반지름이 10cm인 사분원의 호 2개이다. 호 하나의 길이는 10×2×3.14÷4=15.7cm이므로 둘레는 15.7×2=31.4cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-17-original": {
      prompt: P("다음 그림과 같이 반지름이 5cm인 두 원이 서로의 중심을 지나고 있다. 색칠한 부분의 둘레의 길이는 몇 cm인가? (원주율 : 3.14)") + fig17,
      answer: "31.4cm",
      solution: P("두 원의 중심과 두 원이 만나는 점을 이으면 한 변이 5cm인 정삼각형이 되어 겹친 부분의 호는 중심각이 120°이다. 색칠한 부분의 둘레는 오른쪽 원의 바깥 호(원주의 2/3)와 왼쪽 원의 안쪽 호(원주의 1/3)를 합한 것으로 원 한 개의 원주와 같다. 따라서 5×2×3.14=31.4cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-18-original": {
      prompt: P("오른쪽 그림과 같이 밑면의 지름이 7cm인 둥근기둥 모양의 보온병 4개를 끈으로 1바퀴 돌려 묶었다. 사용한 끈의 길이는 몇 cm인가? (단, 끈을 묶는 매듭의 길이는 생각하지 않고, 원주율은 3으로 계산한다.)") + fig18,
      answer: "49cm",
      solution: P("곧은 부분은 지름 7cm인 길이가 4곳이므로 7×4=28cm이다. 굽은 부분을 모두 모으면 지름 7cm인 원 한 바퀴이므로 7×3=21cm이다. 끈의 길이는 28+21=49cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-19-original": {
      prompt: P("다음 그림과 같이 반지름이 6cm인 원 4개를 겹쳐 놓았다. 색칠한 부분의 둘레는 몇 cm인가? (원주율 : 3.14)") + fig19,
      answer: "75.36cm",
      solution: P("색칠한 곳은 4군데이고 각각 중심각이 60°인 호 3개로 둘러싸여 있다. 호 한 개의 길이는 6×2×3.14÷6=6.28cm이고 호는 모두 12개이므로 둘레는 6.28×12=75.36cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-20-original": {
      prompt: P("다음은 직사각형 1개와 정사각형 1개를 붙여서 만든 선대칭도형에서 사분원 2개를 잘라내어 만든 것이다. 이 도형의 둘레는 몇 cm인가? (원주율 : 3.14)") + fig20,
      answer: "78.84cm",
      solution: P("곧은 선은 정사각형의 세 변 6×3=18cm, 직사각형 윗변에 남은 6+6=12cm, 아랫변 6+18+6=30cm로 모두 60cm이다. 굽은 선은 반지름 6cm인 사분원의 호 2개이므로 6×2×3.14÷2=18.84cm이다. 둘레는 60+18.84=78.84cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-21-original": {
      prompt: P("다음 그림과 같이 단면의 크기가 모두 같고 반지름이 10cm인 6개의 원기둥을 끈으로 묶으려고 한다. 원기둥을 묶는 데 필요한 끈의 최소 길이를 구하여라. (단, 매듭을 짓는 데 필요한 끈은 생각하지 않는다.) (원주율 : 3.14)") + fig21,
      answer: "182.8cm",
      solution: P("곧은 선은 3군데이고 한 군데의 길이는 지름 2개인 20×2=40cm이므로 40×3=120cm이다. 굽은 선을 모두 모으면 원 한 바퀴이므로 20×3.14=62.8cm이다. 끈의 최소 길이는 120+62.8=182.8cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-22-original": {
      prompt: P("오른쪽 그림처럼 반지름의 길이가 4cm인 원기둥 6개를 묶을 때, 필요한 끈의 최소 길이는? (단, 매듭의 길이는 생각하지 않는다.) (원주율 : 3.1)") + fig22,
      answer: "72.8cm",
      solution: P("곧은 선은 가로 방향 2곳이 8cm씩 16cm, 세로 방향 2곳이 16cm씩 32cm로 모두 48cm이다. 굽은 선을 모으면 원 한 바퀴이므로 4×2×3.1=24.8cm이다. 끈의 최소 길이는 48+24.8=72.8cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-24-original": {
      prompt: P("다음은 사다리꼴 안에 각 꼭짓점을 중심으로 하는 부채꼴 4개를 그린 것이다. 색칠한 부분의 둘레를 구하여라. (원주율 : 3.1)") + fig24,
      answer: "32.8cm",
      solution: P("사다리꼴의 네 각의 합은 360°이므로 네 부채꼴의 호를 모으면 반지름 4cm인 원 한 바퀴가 되어 4×2×3.1=24.8cm이다. 곧은 선은 아랫변 14−4−4=6cm와 오른쪽 변 10−4−4=2cm를 합한 8cm이다. 둘레는 24.8+8=32.8cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-25-original": {
      prompt: P("큰 정사각형의 한 변은 12cm이고 원 안의 사각형도 정사각형이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3)") + fig25,
      answer: "108cm²",
      solution: P("원의 반지름은 6cm이므로 원의 넓이는 6×6×3=108cm²이고 큰 정사각형의 넓이는 12×12=144cm²이다. 원 밖의 색칠한 부분은 144−108=36cm²이다. 원 안의 정사각형은 대각선이 12cm이므로 넓이가 12×12÷2=72cm²이다. 색칠한 부분의 넓이는 36+72=108cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-26-original": {
      prompt: P("반지름이 8cm인 원의 일부를 잘라낸 도형이다. 이 도형의 넓이는 몇 cm²인가? (원주율 : 3)") + fig26,
      answer: "128cm²",
      solution: P("원 전체의 넓이는 8×8×3=192cm²이다. 잘라낸 부분의 중심각이 120°이므로 잘라낸 부분의 넓이는 192×120/360=64cm²이다. 남은 도형의 넓이는 192−64=128cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-27-original": {
      prompt: P("다음 그림은 사다리꼴의 네 꼭짓점을 각각 원의 중심으로 하여 반지름이 3cm인 원을 그린 것이다. 색칠한 부분의 넓이의 합은 몇 cm²인가? (원주율 : 3.1)") + fig27,
      answer: "83.7cm²",
      solution: P("네 원의 넓이의 합은 3×3×3.1×4=111.6cm²이다. 사다리꼴 안에 들어 있는 부분은 네 각의 합이 360°이므로 원 1개의 넓이 3×3×3.1=27.9cm²와 같다. 색칠한 부분의 넓이의 합은 111.6−27.9=83.7cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-28-original": {
      prompt: P("다음 그림의 부채꼴에서 색칠한 부분의 넓이를 구하여라. (원주율 : 3)") + fig28,
      answer: "144cm²",
      solution: P("부채꼴 ㄱㅇㄴ의 넓이는 12×12×3×150/360=180cm²이다. 삼각형 ㄱㅇㄴ은 밑변 ㄱㅇ이 12cm이고, 각 ㄴㅇ(밑변의 연장선)이 30°이므로 높이가 12의 절반인 6cm이다. 삼각형의 넓이는 12×6÷2=36cm²이다. 색칠한 부분의 넓이는 180−36=144cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-29-original": {
      prompt: P("반지름이 5cm인 원을 한없이 잘게 잘라 붙여 직사각형을 만들었다. 만든 직사각형의 둘레는 몇 cm인가? (원주율 : 3.1)") + fig29,
      answer: "41cm",
      solution: P("직사각형의 세로는 원의 반지름 5cm이고 가로는 원주의 반 5×2×3.1÷2=15.5cm이다. 직사각형의 둘레는 (15.5+5)×2=41cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-30-original": {
      prompt: P("넓이가 379.94cm²인 원이 있다. 이 원의 둘레의 길이는 몇 cm인가? (원주율 : 3.14)") + fig30,
      answer: "69.08cm",
      solution: P("(반지름)×(반지름)=379.94÷3.14=121이므로 반지름은 11cm이다. 둘레는 11×2×3.14=69.08cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-31-original": {
      prompt: P("오른쪽 그림과 같이 컴퍼스를 사용하여 넓이가 50.24cm²인 원을 그리려고 한다. 연필심과 컴퍼스의 침 사이의 간격이 몇 cm가 되도록 벌려야 하는가? (원주율 : 3.14)") + fig31,
      answer: "4cm",
      solution: P("(반지름)×(반지름)=50.24÷3.14=16이므로 반지름은 4cm이다. 컴퍼스는 반지름만큼 벌려야 하므로 4cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-32-original": {
      prompt: P("오른쪽 그림과 같이 중심이 같고 반지름이 각각 ㉠cm, ㉡cm인 두 원이 있다. 두 원의 둘레의 차는 31.4cm이고, 넓이의 차는 392.5cm²이다. ㉠과 ㉡이 자연수일 때, ㉠×㉡의 값은 얼마인가? (원주율 : 3.14)") + fig32,
      answer: "150",
      solution: P("둘레의 차가 31.4cm이므로 두 반지름의 차는 31.4÷3.14÷2=5cm이다. 넓이의 차가 392.5cm²이므로 (큰 반지름×큰 반지름)−(작은 반지름×작은 반지름)=392.5÷3.14=125이고, 이는 (두 반지름의 합)×(두 반지름의 차)와 같으므로 두 반지름의 합은 125÷5=25cm이다. 따라서 반지름은 15cm와 10cm이고 ㉠×㉡=15×10=150이다."),
      resultContract: "single-value"
    }    ,
    "6-2s-u5-practice-33-original": {
      prompt: P("오른쪽 그림에서 한 변의 길이가 같은 정사각형, 정오각형, 정육각형이 서로 겹치지 않게 한 점에서 만나고 있다. 이때 색칠한 부채꼴의 넓이를 구하여라. (원주율 : 3.1)") + fig33,
      answer: "68 11/24cm²",
      solution: P(`정사각형의 한 각은 90°, 정오각형의 한 각은 180°×3÷5=108°, 정육각형의 한 각은 180°×4÷6=120°이다. 세 부채꼴의 중심각의 합은 90°+108°+120°=318°이다. 반지름이 5cm이므로 색칠한 부채꼴의 넓이는 5×5×3.1×318/360=${M(68, 11, 24)}cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-34-original": {
      prompt: P("다음은 정사각형의 각 변에 크기가 다른 사분원 4개를 붙여서 만든 도형이다. 색칠한 도형의 넓이를 구하여라. (원주율 : 3.14)") + fig34,
      answer: "98.2cm²",
      solution: P("정사각형의 한 변이 2cm이므로 사분원의 반지름은 차례로 2cm, 4cm(2+2), 6cm(2+4), 8cm(2+6)이다. 사분원 4개의 넓이의 합은 (2×2+4×4+6×6+8×8)×3.14÷4=120×3.14÷4=94.2cm²이다. 정사각형의 넓이는 2×2=4cm²이므로 도형의 넓이는 94.2+4=98.2cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-38-original": {
      prompt: P("다음은 사다리꼴 안에 각 꼭짓점을 중심으로 하는 부채꼴 4개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.1)") + fig24,
      answer: "38.4cm²",
      solution: P("사다리꼴의 넓이는 (8+14)×8÷2=88cm²이다. 부채꼴 4개는 반지름이 4cm로 같고 네 각의 합이 360°이므로 원 1개와 같아 넓이는 4×4×3.1=49.6cm²이다. 색칠한 부분의 넓이는 88−49.6=38.4cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-39-original": {
      prompt: P("한 각이 직각인 이등변삼각형 안에 다음 그림과 같이 각 꼭짓점을 중심으로 하는 원의 일부분을 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig39,
      answer: "229.5cm²",
      solution: P("직각이등변삼각형의 두 변의 길이는 20+30=50cm이므로 넓이는 50×50÷2=1250cm²이다. 나머지 두 각은 45°씩이므로 반지름 20cm인 부채꼴 2개의 넓이의 합은 20×20×3.14×90/360=314cm²이다. 직각 꼭짓점의 사분원의 넓이는 30×30×3.14÷4=706.5cm²이다. 색칠한 부분의 넓이는 1250−314−706.5=229.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-41-original": {
      prompt: P("다음 그림과 같은 트랙 모양의 땅의 넓이는 몇 m²인가? (원주율 : 3.14)") + fig41,
      answer: "449.04m²",
      solution: P("가운데 직사각형의 넓이는 28×12=336m²이다. 양쪽의 반원 2개는 지름이 12m인 원 1개와 같으므로 넓이는 6×6×3.14=113.04m²이다. 땅의 넓이는 336+113.04=449.04m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-43-original": {
      prompt: P("다음 도형에서 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig43,
      answer: "41.04cm²",
      solution: P("원의 지름은 정사각형의 한 변과 같은 12cm이므로 원의 넓이는 6×6×3.14=113.04cm²이다. 원 안의 마름모는 두 대각선이 모두 원의 지름 12cm이므로 넓이는 12×12÷2=72cm²이다. 색칠한 부분의 넓이는 113.04−72=41.04cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-45-original": {
      prompt: P("한 변이 10cm인 정사각형 안에 다음 그림과 같이 정사각형을 그린 후, 작은 정사각형에 꼭 맞는 원을 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.1)") + fig45,
      answer: "11.7cm²",
      solution: P("바깥 정사각형에서 직각삼각형 4개를 빼면 작은 정사각형의 넓이는 10×10−4×6÷2×4=52cm²이다. 작은 정사각형의 한 변이 원의 지름이므로 (지름)×(지름)=52이고, (반지름)×(반지름)=52÷4=13이다. 원의 넓이는 13×3.1=40.3cm²이다. 색칠한 부분의 넓이는 52−40.3=11.7cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-46-original": {
      prompt: P("다음과 같이 한 변의 길이가 12cm인 정사각형 안에 원과 원의 일부분을 그렸다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.1)") + fig46,
      answer: "64.8cm²",
      solution: P("정사각형의 네 귀퉁이에 있는 색칠한 부분은 한 곳이 6×6−6×6×3.1÷4=36−27.9=8.1cm²이므로 네 곳은 8.1×4=32.4cm²이다. 가운데 별 모양은 정사각형에서 반지름 6cm인 사분원 4개(원 1개)를 뺀 넓이이므로 12×12−6×6×3.1=144−111.6=32.4cm²이다. 색칠한 부분의 넓이는 32.4+32.4=64.8cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-50-original": {
      prompt: P("다음 그림에서 가장 큰 원의 반지름이 12cm일 때 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig50,
      answer: "254.34cm²",
      solution: P("가운데 작은 원의 위쪽 빈 반원과 아래쪽 색칠한 반원은 크기가 같으므로, 이 둘을 합치면 큰 원의 위쪽 반원 12×12×3.14÷2=226.08cm²와 같다. 양옆 반원의 지름은 12−6=6cm이므로 반지름이 3cm이고, 반원 2개는 원 1개와 같아 넓이는 3×3×3.14=28.26cm²이다. 색칠한 부분의 넓이는 226.08+28.26=254.34cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-51-original": {
      prompt: P("다음 그림은 정사각형 안에 크기가 같은 원 5개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig51,
      answer: "507.5cm²",
      solution: P("세로로 놓인 원 3개의 지름의 합이 정사각형의 한 변 30cm이므로 원의 지름은 30÷3=10cm, 반지름은 5cm이다. 원 5개의 넓이는 5×5×3.14×5=392.5cm²이다. 색칠한 부분의 넓이는 30×30−392.5=507.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-54-original": {
      prompt: P("다음 도형은 직사각형 안에 크고 작은 반원을 그려서 만든 도형이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig54,
      answer: "235.5cm²",
      solution: P("큰 반원(반지름 10cm)의 넓이는 10×10×3.14÷2=157cm², 작은 반원(반지름 5cm)의 넓이는 5×5×3.14÷2=39.25cm²이다. 위쪽 색칠한 부분은 157−39.25=117.75cm²이고 아래쪽 색칠한 부분도 같은 크기이므로 색칠한 부분의 넓이는 117.75×2=235.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-56-original": {
      prompt: P("다음은 한 변의 길이가 10cm인 정사각형 안에 원과 정사각형, 사분원을 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig56,
      answer: "28.5cm²",
      solution: P("사분원의 반지름은 10÷2=5cm이다. 사분원의 넓이는 5×5×3.14÷4=19.625cm²이고 그 안의 직각이등변삼각형의 넓이는 5×5÷2=12.5cm²이다. 색칠한 부분 한 곳은 19.625−12.5=7.125cm²이고 네 곳이므로 7.125×4=28.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-64-original": {
      prompt: P("다음 그림에서 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig64,
      answer: "19.625cm²",
      solution: P("왼쪽의 색칠한 활꼴과 오른쪽의 빈 활꼴은 크기가 같으므로 색칠한 부분의 넓이는 오른쪽 사분원의 넓이와 같다. 반지름이 5cm이므로 5×5×3.14÷4=19.625cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-70-original": {
      prompt: P("다음 그림과 같이 한 변의 길이가 12cm인 정사각형의 바깥쪽 둘레를 따라 반지름이 3cm인 원이 돌고 있다. 원이 정사각형의 둘레를 따라 한 바퀴 돌았을 때, 원이 지나간 부분의 넓이를 구하여라. (단, 원주율 : 3.1)") + fig70,
      answer: "399.6cm²",
      solution: P("원의 지름이 3×2=6cm이므로 원이 지나간 부분은 정사각형 바깥쪽의 폭 6cm인 길이다. 곧은 부분은 12×6=72cm²가 4개이므로 288cm²이다. 네 모퉁이의 부채꼴을 모으면 반지름 6cm인 원 1개이므로 6×6×3.1=111.6cm²이다. 따라서 288+111.6=399.6cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-71-original": {
      prompt: P("다음 그림과 같이 한 변이 30cm인 정삼각형의 둘레에 반지름이 5cm인 원이 한 바퀴 돌아서 처음 위치로 돌아올 때 원이 지나가는 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig71,
      answer: "1214cm²",
      solution: P("원의 지름이 5×2=10cm이므로 지나간 길의 폭은 10cm이다. 곧은 부분은 30×10=300cm²가 3개이므로 900cm²이다. 세 모퉁이의 부채꼴을 모으면 반지름 10cm인 원 1개이므로 10×10×3.14=314cm²이다. 따라서 900+314=1214cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-72-original": {
      prompt: P("다음 그림과 같이 세 변이 12cm, 16cm, 20cm인 직각삼각형의 둘레에서 반지름이 4cm인 원이 한 바퀴 돌아서 처음 위치로 돌아올 때 원의 중심이 움직인 거리는 몇 cm인가? (원주율 : 3.1)") + fig72,
      answer: "72.8cm",
      solution: P("원의 중심은 직각삼각형의 변과 나란히 같은 길이만큼 움직이므로 곧은 부분은 12+16+20=48cm이다. 세 모퉁이의 호를 모으면 반지름 4cm인 원의 둘레이므로 4×2×3.1=24.8cm이다. 원의 중심이 움직인 거리는 48+24.8=72.8cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-73-original": {
      prompt: P("지름이 2cm인 원이 다음 그림과 같이 사각형의 바깥쪽 둘레를 따라 한 바퀴 움직였을 때, 원이 지나가는 부분의 넓이는 몇 cm²인가? (단, 원주율 : 3)") + fig73,
      answer: "78cm²",
      solution: P("원의 지름이 2cm이므로 지나간 길의 폭은 2cm이다. 사각형의 둘레는 6+8+11+8=33cm이므로 곧은 부분의 넓이는 33×2=66cm²이다. 네 모퉁이의 부채꼴을 모으면 반지름 2cm인 원 1개이므로 2×2×3=12cm²이다. 따라서 66+12=78cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-74-original": {
      prompt: P("다음 그림과 같이 정사각형의 한 꼭짓점에 누름 못을 꽂은 후 정사각형을 한 바퀴 돌렸다. 정사각형이 지나간 부분의 넓이가 530.66cm²이면 정사각형의 넓이는 몇 cm²인가? (단, 원주율 : 3.14)") + fig74,
      answer: "84.5cm²",
      solution: P("정사각형이 지나간 부분은 누름 못을 중심으로 하고 반지름이 정사각형의 대각선인 원이다. (대각선)×(대각선)×3.14=530.66이므로 (대각선)×(대각선)=530.66÷3.14=169이다. 정사각형은 대각선이 같은 마름모이므로 넓이는 169÷2=84.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-75-original": {
      prompt: P("다음 그림과 같이 평평한 풀밭에 밑면이 가로 4m, 세로 3m인 직사각형 모양의 창고가 있다. 창고의 한 모퉁이에 말뚝을 박아서 길이가 5m인 줄의 한 끝을 말뚝에 묶고, 다른 한 끝은 강아지에게 묶었다. 이때, 강아지가 움직일 수 있는 풀밭의 넓이는 몇 m²인가? (단, 창고 안으로는 강아지가 들어갈 수 없다. 원주율 : 3.14)") + fig75,
      answer: "62.8m²",
      solution: P("줄이 묶인 모퉁이에서 창고 밖으로 움직일 수 있는 부분은 반지름 5m인 원의 3/4이므로 5×5×3.14×3/4=58.875m²이다. 줄이 창고의 세로 3m를 따라 돌아가면 5−3=2m가 남아 반지름 2m인 사분원 2×2×3.14÷4=3.14m²를 더 움직일 수 있다. 가로 4m를 따라 돌아가면 5−4=1m가 남아 반지름 1m인 사분원 1×1×3.14÷4=0.785m²를 더 움직일 수 있다. 따라서 58.875+3.14+0.785=62.8m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-76-original": {
      prompt: P("다음 그림과 같이 한 변이 5cm인 정사각형 모양의 종이의 한 꼭짓점에 연필이 연결되어 있다. 종이를 제외한 곳에 연필이 닿을 수 있는 부분의 넓이는 몇 cm²인가? (단, 종이 끝에서 연필까지의 실의 길이는 8cm이다. 원주율 : 3.1)") + fig76,
      answer: "162.75cm²",
      solution: P("종이를 제외한 곳에서 연필이 닿을 수 있는 부분은 반지름 8cm인 원의 3/4이므로 8×8×3.1×3/4=148.8cm²이다. 실이 종이의 두 변을 따라 돌아가면 8−5=3cm가 남아 반지름 3cm인 사분원이 2개 더 생기므로 3×3×3.1÷4×2=13.95cm²이다. 따라서 148.8+13.95=162.75cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-77-original": {
      prompt: P("직사각형 모양인 울타리의 한 꼭짓점에 소 한 마리가 8m의 끈으로 매여 있다. 이 소가 풀을 뜯어 먹기 위해 움직일 수 있는 범위의 넓이는 몇 m²인가? (단, 울타리 안으로는 소가 들어갈 수 없다. 원주율 : 3)") + fig77,
      answer: "150.75m²",
      solution: P("울타리 밖에서 움직일 수 있는 부분은 반지름 8m인 원의 3/4이므로 8×8×3×3/4=144m²이다. 끈이 짧은 변 5m를 따라 돌아가면 8−5=3m가 남아 반지름 3m인 사분원 3×3×3÷4=6.75m²를 더 움직일 수 있다. 긴 변 30m는 끈보다 길어 더 돌아갈 수 없다. 따라서 144+6.75=150.75m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-78-original": {
      prompt: P("다음 그림과 같이 가로, 세로, 대각선이 8cm, 6cm, 10cm인 직사각형 ㄱㄴㄷㄹ이 있다. 이 직사각형을 직선 가 위에서 한 바퀴 굴렸을 때 점 ㄱ이 움직인 거리는 몇 cm인가? (원주율 : 3.14)") + fig78,
      answer: "37.68cm",
      solution: P("점 ㄱ은 먼저 ㄹ을 중심으로 반지름 8cm인 사분원의 호, 다음에 ㄷ을 중심으로 반지름 10cm인 사분원의 호, 마지막으로 ㄴ을 중심으로 반지름 6cm인 사분원의 호를 그리며 움직인다. 8×2×3.14÷4=12.56cm, 10×2×3.14÷4=15.7cm, 6×2×3.14÷4=9.42cm이므로 12.56+15.7+9.42=37.68cm이다."),
      resultContract: "single-value"
    }
    ,
    "6-2s-u5-practice-57-original": {
      prompt: P("오른쪽 그림은 반지름이 10cm인 큰 원 안에 반지름이 5cm인 작은 원 4개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig57,
      answer: "114cm²",
      solution: P("큰 원의 넓이는 10×10×3.14=314cm²이다. 작은 원 4개의 넓이의 합도 5×5×3.14×4=314cm²로 큰 원과 같다. 작은 원끼리 겹친 꽃잎 모양이 있는 만큼 작은 원이 덮은 부분이 줄어들고, 그만큼 작은 원 밖의 빈 부분이 생기므로 작은 원 밖의 빈 부분의 넓이는 꽃잎 모양의 넓이와 같다. 꽃잎 한 개는 (반지름 5cm 사분원−직각이등변삼각형)×2=(5×5×3.14÷4−5×5÷2)×2=14.25cm²이므로 꽃잎 4개는 57cm²이다. 색칠한 부분은 꽃잎과 빈 부분이므로 57×2=114cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-58-original": {
      prompt: P("오른쪽 그림과 같이 한 변의 길이가 10cm인 정사각형 안에 원과 정사각형을 그렸을 때, 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig58,
      answer: "39.25cm²",
      solution: P("원의 반지름은 5cm이다. 원을 가운데 선으로 나눈 사분원 4개는 각각 직각이등변삼각형 1개와 활꼴 1개로 이루어져 있다. 색칠한 부분은 삼각형 2개와 활꼴 2개이므로 사분원 2개, 즉 원의 반과 같다. 따라서 5×5×3.14÷2=39.25cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-59-original": {
      prompt: P("다음 도형은 원과 정사각형을 겹쳐서 나타낸 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (단, 원주율 : 3.1)") + fig59,
      answer: "530cm²",
      solution: P("정사각형의 대각선이 원의 지름 20cm이므로 반지름은 10cm이고 원 1개의 넓이는 10×10×3.1=310cm²이다. 정사각형의 넓이는 20×20÷2=200cm²이다. 원에서 정사각형을 뺀 활꼴 4개의 넓이는 310−200=110cm²이므로 활꼴 하나는 110÷4=27.5cm²이다. 색칠한 활꼴은 맨 위 가장자리의 두 원에 4개씩 8개, 아래쪽 두 원에 2개씩 4개로 모두 12개이고 색칠한 정사각형은 1개이다. 따라서 27.5×12+200=530cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-60-original": {
      prompt: P("다음은 정사각형 안에 반원 2개를 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3)") + fig60,
      answer: "200cm²",
      solution: P("반원의 반지름은 10cm이므로 반원 1개의 넓이는 10×10×3÷2=150cm²이다. 두 반원이 겹친 부분은 (10×10×3÷4−10×10÷2)×2=50cm²이다. 정사각형에서 두 반원이 덮은 부분을 뺀 오른쪽 위 부분은 20×20−(150+150−50)=150cm²이다. 색칠한 부분은 이 부분과 겹친 부분이므로 150+50=200cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-61-original": {
      prompt: P("다음은 사분원 안에 반원 2개를 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인지 구하여라. (원주율 : 3.14)") + fig61,
      answer: "4.56cm²",
      solution: P("사분원의 현을 그으면 현 바깥쪽 활꼴의 넓이는 4×4×3.14÷4−4×4÷2=4.56cm²이다. 이 활꼴 안에 반원의 호가 만드는 작은 활꼴 2개가 있고, 각각의 넓이는 2×2×3.14÷4−2×2÷2=1.14cm²이다. 따라서 활꼴에서 색칠한 부분은 4.56−1.14×2=2.28cm²이다. 두 반원이 겹친 부분은 1.14×2=2.28cm²이다. 색칠한 부분은 2.28+2.28=4.56cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-62-original": {
      prompt: P("지름이 10cm인 원 3개가 다음과 같이 겹쳐 있다. 색칠한 부분의 넓이는 몇 cm²인지 구하여라. (단, 원주율 : 3)") + fig62,
      answer: "37.5cm²",
      solution: P("그림에서 세 원은 각각 다른 두 원의 중심을 지나므로 세 원의 중심을 이으면 한 변이 5cm인 정삼각형이다. 색칠한 한 조각은 (정삼각형+활꼴 2개)에서 활꼴 1개를 뺀 것이므로 정삼각형+활꼴 1개와 같고, 이는 반지름 5cm, 중심각 60°인 부채꼴이다. 한 조각의 넓이는 5×5×3×60/360=12.5cm²이므로 세 조각의 넓이는 12.5×3=37.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-63-original": {
      prompt: P("다음 그림은 직사각형 안에 반원과 직각이등변삼각형을 겹쳐 놓은 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig63,
      answer: "16cm²",
      solution: P("직각이등변삼각형의 높이가 4cm이므로 밑변은 8cm이고, 반원은 지름 8cm(반지름 4cm)이다. 삼각형과 반원이 겹친 부분은 반지름 4cm, 중심각 90°인 부채꼴이므로 4×4×3.14÷4=12.56cm²이다. 직사각형은 8×4=32cm², 삼각형은 8×4÷2=16cm², 반원은 4×4×3.14÷2=25.12cm²이다. 삼각형과 반원이 모두 덮지 않은 부분은 32−(16+25.12−12.56)=3.44cm²이다. 색칠한 부분은 12.56+3.44=16cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-65-original": {
      prompt: P("삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 하여 시계 방향으로 90° 회전시켰다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3)") + fig65,
      answer: "41.25cm²",
      solution: P("색칠한 부분은 (점 ㄱ이 그린 부채꼴+회전한 삼각형)−(처음 삼각형+점 ㄴ이 그린 부채꼴)이다. 처음 삼각형과 회전한 삼각형은 같으므로 색칠한 부분의 넓이는 반지름 8cm인 사분원에서 반지름 3cm인 사분원을 뺀 것과 같다. 8×8×3÷4−3×3×3÷4=48−6.75=41.25cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-66-original": {
      prompt: P("다음 도형은 지름이 16cm인 반원을 점 ㄴ을 중심으로 45°만큼 회전시킨 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + fig66,
      answer: "18.24cm²",
      solution: P("색칠한 부분은 반지름 16cm, 중심각 45°인 부채꼴에서 처음 반원이 차지한 부분을 뺀 것이다. 부채꼴의 넓이는 16×16×3.14×45/360=100.48cm²이다. 처음 반원에서 부채꼴 안에 있는 부분은 반지름 8cm인 사분원과 두 변이 8cm인 직각이등변삼각형이므로 8×8×3.14÷4+8×8÷2=50.24+32=82.24cm²이다. 색칠한 부분은 100.48−82.24=18.24cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-67-original": {
      prompt: P("다음 그림은 지름이 8cm인 반원을 2cm만큼 아래로 평행이동시켜 그린 것이다. 색칠한 부분의 넓이를 구하여라. (단, 원주율 : 3.1)") + fig67,
      answer: "16cm²",
      solution: P("반원을 아래로 2cm 옮겼으므로 호의 모든 점이 아래로 2cm씩 움직였다. 색칠한 부분을 세로로 잘라 보면 가로 8cm 어디에서나 세로 길이가 2cm이므로 색칠한 부분은 가로 8cm, 세로 2cm인 직사각형과 넓이가 같다. 따라서 8×2=16cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-68-original": {
      prompt: P("대각선의 길이가 20cm인 직사각형을 다음 그림과 같이 60° 회전시켰을 때, 색칠한 부분의 넓이를 구하여라. (원주율 : 3)") + fig68,
      answer: "200cm²",
      solution: P("처음 직사각형과 회전한 직사각형은 넓이가 같으므로, 색칠한 부분은 대각선이 그린 부채꼴과 넓이가 같다. 부채꼴의 반지름은 대각선 20cm이고 중심각은 60°이므로 20×20×3×60/360=200cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-69-original": {
      prompt: P("오른쪽 그림과 같이 지름이 4cm인 원이 삼각형의 둘레를 한 바퀴 돌 때, 원이 지나간 부분을 그리고, 원이 지나간 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig69,
      answer: "162.24cm²",
      solution: P("원의 지름이 4cm이므로 원이 지나간 길의 폭은 4cm이다. 삼각형의 둘레는 10+10+8=28cm이므로 곧은 부분의 넓이는 28×4=112cm²이다. 세 모퉁이의 부채꼴을 모으면 반지름 4cm인 원 1개이므로 4×4×3.14=50.24cm²이다. 따라서 112+50.24=162.24cm²이다."),
      resultContract: "single-value"
    }
    ,
    "6-2s-u5-practice-79-original": {
      prompt: P("반지름이 10cm인 원이 있다. 이 원이 직선 위에서 3바퀴 굴러 이동하였다. 이때, 원이 지나간 자리의 넓이는 몇 cm²인가? (단, 원주율 : 3)") + fig79,
      answer: "3900cm²",
      solution: P("원이 한 바퀴 구르면 원주만큼 가므로 10×2×3=60cm이고, 3바퀴 구르면 60×3=180cm 간다. 원이 지나간 자리는 가로 180cm, 세로 20cm인 직사각형과 양 끝의 반원 2개(원 1개)이다. 직사각형의 넓이는 180×20=3600cm²이고 원의 넓이는 10×10×3=300cm²이다. 따라서 3600+300=3900cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-80-original": {
      prompt: P("다음 그림과 같이 반지름이 2cm인 원이 삼각형의 변을 따라 바깥쪽을 미끄러지지 않게 한 바퀴 돌아 처음의 위치에 왔다. 원이 지나간 부분의 넓이를 구하여라. (단, 원주율 : 3.14)") + fig80,
      answer: "222.24cm²",
      solution: P("원의 반지름이 2cm이므로 지름은 4cm이고 지나간 길의 폭은 4cm이다. 삼각형의 둘레는 15+10+18=43cm이므로 곧은 부분의 넓이는 43×4=172cm²이다. 세 모퉁이의 부채꼴을 모으면 반지름 4cm인 원 1개이므로 4×4×3.14=50.24cm²이다. 따라서 172+50.24=222.24cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-82-original": {
      prompt: P("다음 그림과 같이 직각삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 180° 회전시켰더니 삼각형 ㄷㄹㅁ이 되었다. 이때, 변 ㄱㄴ이 지나는 부분의 넓이는 몇 cm²인지 구하여라. (원주율 : 3.14)") + fig82,
      answer: "226.08cm²",
      solution: P("변 ㄱㄴ 위의 점 중 점 ㄷ에서 가장 가까운 점은 ㄱ(5cm)이고 가장 먼 점은 ㄴ(13cm)이다. 180° 회전하면 반지름 13cm인 반원에서 반지름 5cm인 반원을 뺀 부분을 지난다. 13×13×3.14÷2−5×5×3.14÷2=265.33−39.25=226.08cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-83-original": {
      prompt: P("정삼각형 ABC를 직선 위에서 화살표 방향으로 1바퀴 굴렸을 때 점 A가 움직인 거리는 몇 cm인가? (단, 원주율 : 3.14)") + fig83,
      answer: "12.56cm",
      solution: P("정삼각형을 한 바퀴 굴리면 세 꼭짓점을 차례로 중심으로 120°씩 세 번 돌아간다. 점 A는 점 C를 중심으로 돌 때와 점 B를 중심으로 돌 때 반지름 3cm, 중심각 120°인 호를 그리고, 점 A 자신이 중심일 때는 움직이지 않는다. 호 한 개의 길이는 3×2×3.14÷3=6.28cm이므로 점 A가 움직인 거리는 6.28×2=12.56cm이다."),
      resultContract: "single-value"
    }    ,
    "6-2s-u5-practice-84-original": {
      prompt: P("직사각형 ㄱㄴㄷㄹ에서 선분 ㄱㄴ과 선분 ㄷㄹ을 지름으로 하는 반원을 그린 것이다. ㉠ 부분과 ㉢ 부분의 넓이의 합은 ㉡ 부분의 넓이와 같다. 선분 ㄱㄹ의 길이를 구하여라. (원주율 : 3)") + fig84,
      answer: "36cm",
      solution: P("두 반원의 지름은 모두 24cm이므로 반지름은 12cm이고, 반원 하나의 넓이는 12×12×3÷2=216cm²이다. 삼각형 ㄱㄹㄷ의 넓이는 (오른쪽 반원 중 대각선 윗부분)+㉡이고, 오른쪽 반원은 ㉢과 대각선 윗부분으로 나뉘므로 ㉠+㉢=㉡에서 ㉠+(오른쪽 반원)=삼각형 ㄱㄹㄷ이다. 따라서 삼각형 ㄱㄹㄷ의 넓이는 216+216=432cm²이고, 24×(선분 ㄱㄹ)÷2=432이므로 선분 ㄱㄹ은 432×2÷24=36cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-85-original": {
      prompt: P("다음은 직사각형과 원을 겹쳐놓은 것이다. ㉯의 넓이는 ㉮의 넓이의 2배일 때, 선분 ㅁㅂ은 몇 cm인가? (원주율 : 3.14)") + fig85,
      answer: "12.15cm",
      solution: P("원의 반지름과 직사각형의 세로가 10cm이므로 직사각형 안에 있는 원의 반은 10×10×3.14÷2=157cm²이다. ㉮는 가로 5+10=15cm, 세로 10cm인 직사각형에서 원의 4분의 1(78.5cm²)을 뺀 것이므로 150−78.5=71.5cm²이다. ㉯는 ㉮의 2배이므로 143cm²이다. ㉯에 원의 4분의 1을 더하면 143+78.5=221.5cm²이고 이것은 세로 10cm인 직사각형의 넓이이므로 가로는 22.15cm이다. 22.15−10=12.15cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-86-original": {
      prompt: P(`반지름이 3cm인 원과 반지름이 6cm인 원의 ${F(5, 24)}인 도형이 겹쳐져 있다. ㉮부분의 넓이가 ㉯부분의 넓이의 ${F(3, 4)}일 때, 겹쳐진 부분 ㉰의 넓이를 구하여라.(원주율 : 3)`) + fig86,
      answer: "9cm²",
      solution: P("부채꼴의 넓이는 6×6×3×5/24=22.5cm²이고 원의 넓이는 3×3×3=27cm²이다. 겹친 부분을 ㉰라 하면 ㉮=22.5−㉰, ㉯=27−㉰이다. 22.5−㉰=(27−㉰)×3/4=20.25−㉰×3/4이므로 22.5−20.25=㉰−㉰×3/4, 2.25=㉰×1/4이다. 따라서 ㉰=9cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-87-original": {
      prompt: P("다음 그림과 같이 두 개의 반원이 겹쳐 있다. ㉮ 부분과 ㉯ 부분의 넓이가 같을 때, 부채꼴 ㄱㅇㄴ의 중심각의 크기를 구하여라. (원주율 : 3.14)") + fig87,
      answer: "101.25°",
      solution: P("㉮와 ㉯의 넓이가 같으므로 겹친 부분을 더하면 부채꼴 ㄱㅇㄴ의 넓이와 작은 반원의 넓이가 같다. 작은 반원의 지름은 4+8=12cm이므로 넓이는 6×6×3.14÷2=56.52cm²이다. 부채꼴의 반지름은 8cm이므로 8×8×3.14×(중심각)/360=56.52이다. 따라서 중심각은 56.52×360÷200.96=101.25°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-88-original": {
      prompt: P("지름이 50cm인 원 모양의 로봇 청소기를 사용하여 직사각형 모양의 방을 청소하려고 한다. 방에서 청소기가 닿지 않는 부분의 넓이는 몇 cm²인가? (원주율 : 3)") + fig88,
      answer: "625cm²",
      solution: P("청소기의 반지름은 25cm이다. 방의 한 모서리에서 청소기가 닿지 않는 부분은 한 변이 25cm인 정사각형에서 반지름이 25cm인 사분원을 뺀 부분이다. 25×25−25×25×3÷4=625−468.75=156.25cm²이고 모서리가 4개이므로 156.25×4=625cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-89-original": {
      prompt: P("다음 그림은 한 변의 길이가 12cm인 정사각형 안에 지름이 12cm인 반원과 반지름이 12cm인 원의 일부 2개를 그린 것이다. 가와 나의 넓이의 차는 몇 cm²인가? (원주율 : 3.14)") + fig89,
      answer: "25.56cm²",
      solution: P("가에서 반지름이 12cm인 사분원 2개를 겹쳐 놓고 보면, (사분원 2개의 넓이)−(정사각형의 넓이)는 (가+반원)−나와 같다. 사분원 2개는 12×12×3.14÷4×2=226.08cm²이고 정사각형은 12×12=144cm²이므로 가+반원−나=82.08cm²이다. 반원의 넓이는 6×6×3.14÷2=56.52cm²이므로 가−나=82.08−56.52=25.56cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-90-original": {
      prompt: P("다음 그림에서 ㉮ 부분과 ㉯ 부분의 넓이가 같을 때, 각 ㉠의 크기를 구하여라. (단, 원주율 : 3)") + fig90,
      answer: "30°",
      solution: P("직각삼각형의 넓이는 20×20÷2=200cm²이다. ㉮와 ㉯가 같으므로 삼각형 안의 ㉮를 빼고 보면, 직각삼각형의 넓이와 부채꼴 중 ㉠ 바깥쪽 부분의 넓이가 같다. 반지름 20cm인 원의 넓이는 20×20×3=1200cm²이므로 200은 원의 6분의 1이고 그 중심각은 60°이다. 따라서 ㉠=90°−60°=30°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-91-original": {
      prompt: P(`직각삼각형과 반원을 겹쳐놓은 것이다. 가와 나 부분의 넓이가 같을 때, 삼각형의 높이를 구하여라. (단, 원주율 : ${M(3, 1, 7)})`) + fig91,
      answer: "22cm",
      solution: P("가와 나의 넓이가 같으므로 겹친 부분을 더하면 반원의 넓이와 삼각형의 넓이가 같다. 반원의 넓이는 14×14×22/7÷2=308cm²이다. 삼각형의 넓이는 28×(높이)÷2=308이므로 높이는 308×2÷28=22cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-92-original": {
      prompt: P(`다음 그림과 같이 직사각형과 원이 겹쳐져 있다. 겹쳐진 부분의 넓이는 직사각형의 넓이의 ${F(1, 7)}이고, 원의 넓이의 ${F(1, 4)}이다. 원의 지름을 구하여라. (단, 원주율 : ${M(3, 1, 7)})`) + fig92,
      answer: "32cm",
      solution: P("직사각형의 넓이는 50 2/7×28=1408cm²이므로 겹쳐진 부분의 넓이는 1408÷7=201 1/7cm²이다. 원의 넓이는 겹쳐진 부분의 4배이므로 201 1/7×4=804 4/7cm²이다. 원의 반지름을 □cm라 하면 □×□×22/7=804 4/7이므로 □×□=256이고 □=16이다. 따라서 원의 지름은 32cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-93-original": {
      prompt: P("다음은 지름과 반지름이 각각 16cm인 반원과 부채꼴을 겹쳐 놓은 것이다. 색칠한 부분 ㉠과 ㉡의 넓이가 같을 때, 각 ㉮의 크기를 구하여라. (원주율 : 3.14)") + fig93,
      answer: "45°",
      solution: P("㉠과 ㉡의 넓이가 같으므로 겹친 부분을 더하면 반원의 넓이와 부채꼴의 넓이가 같다. 반원의 넓이는 8×8×3.14÷2=100.48cm²이다. 부채꼴의 반지름은 16cm이므로 16×16×3.14×(각 ㉮)/360=100.48이다. 따라서 각 ㉮=100.48×360÷803.84=45°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-94-original": {
      prompt: P(`다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형이고, 점 ㄴ은 원의 중심이다. 직사각형과 원이 겹쳐진 부분은 직사각형 넓이의 ${F(5, 24)}라고 할 때, 선분 ㅁㄷ의 길이를 구하여라. (단, 원주율 : 3.1)`) + fig94,
      answer: "10.88cm",
      solution: P("겹쳐진 부분은 반지름 4cm인 원의 4분의 1이므로 4×4×3.1÷4=12.4cm²이다. 직사각형의 넓이는 12.4÷5×24=59.52cm²이다. 직사각형의 세로가 4cm이므로 가로(선분 ㄴㄷ)는 59.52÷4=14.88cm이다. 따라서 선분 ㅁㄷ=14.88−4=10.88cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-95-original": {
      prompt: P(`다음 직사각형 ㄱㄴㄷㄹ에서 색칠한 부분 ㉮와 ㉯의 넓이는 같다. 변 ㄱㄹ의 길이를 구하여라. (단, 원주율 : ${M(3, 1, 7)})`) + fig95,
      answer: "33cm",
      solution: P("㉮와 ㉯의 넓이가 같으므로 삼각형 ㄱㄹㄷ의 넓이는 반지름이 21cm인 사분원의 넓이와 같다. 사분원의 넓이는 21×21×22/7÷4=346.5cm²이다. 삼각형 ㄱㄹㄷ의 넓이는 (변 ㄱㄹ)×21÷2=346.5이므로 변 ㄱㄹ은 346.5×2÷21=33cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-96-original": {
      prompt: P(`다음 그림에서 두 원의 겹쳐진 부분 ㉯의 넓이는 큰 원의 넓이의 ${F(1, 9)}이고, 작은 원의 넓이의 ${F(1, 5)}이다. 큰 원에서 겹치는 부분을 제외한 ㉮ 부분의 넓이가 52cm²라고 할 때, 작은 원에서 겹치는 부분을 제외한 ㉰ 부분의 넓이를 구하여라. (원주율 : 3.14)`) + fig96,
      answer: "26cm²",
      solution: P("㉮는 큰 원에서 겹친 부분을 뺀 것이므로 큰 원의 넓이의 8/9이다. 큰 원의 넓이의 1/9은 52÷8=6.5cm²이고 이것이 겹쳐진 부분 ㉯의 넓이이다. 작은 원의 넓이는 겹쳐진 부분의 5배이므로 6.5×5=32.5cm²이다. 따라서 ㉰=32.5−6.5=26cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-97-original": {
      prompt: P("오른쪽 그림과 같이 한 변이 6cm인 직각삼각형 ㄱㄴㄷ과 지름이 6cm인 반원을 겹쳐 놓았다. ㉮ 부분의 넓이가 ㉯ 부분보다 6.42cm² 더 넓을 때, 선분 ㄱㄷ의 길이는 몇 cm인지 구하여라. (원주율 : 3.14)") + fig97,
      answer: "6.85cm",
      solution: P("㉮−㉯의 값은 겹친 부분을 각각 더해도 변하지 않으므로 (삼각형의 넓이)−(반원의 넓이)=6.42cm²이다. 반원의 넓이는 3×3×3.14÷2=14.13cm²이므로 삼각형의 넓이는 14.13+6.42=20.55cm²이다. 6×(선분 ㄱㄷ)÷2=20.55이므로 선분 ㄱㄷ은 20.55×2÷6=6.85cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-98-original": {
      prompt: P(`다음 그림은 높이가 10cm인 직각삼각형과 반지름이 10cm인 원의 ${F(1, 4)}인 도형을 겹쳐 놓은 것이다. 가 부분의 넓이와 나 부분의 넓이가 같을 때, 선분 ㄱㄴ의 길이를 구하여라. (원주율 : 3.14)`) + fig98,
      answer: "5.7cm",
      solution: P("가와 나의 넓이가 같으므로 겹친 부분을 더하면 삼각형의 넓이와 부채꼴(원의 4분의 1)의 넓이가 같다. 부채꼴의 넓이는 10×10×3.14÷4=78.5cm²이다. 삼각형의 밑변은 78.5×2÷10=15.7cm이다. 이 밑변에서 부채꼴의 반지름 10cm를 빼면 선분 ㄱㄴ=15.7−10=5.7cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-99-original": {
      prompt: P("다음 그림과 같이 직각삼각형 안에 원이 꼭 맞게 들어가도록 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig99,
      answer: "102.96cm²",
      solution: P("직각삼각형의 직각을 낀 두 변은 18cm, 24cm이므로 넓이는 18×24÷2=216cm²이다. 원의 반지름은 (18+24−30)÷2=6cm이므로 원의 넓이는 6×6×3.14=113.04cm²이다. 따라서 색칠한 부분의 넓이는 216−113.04=102.96cm²이다."),
      resultContract: "single-value"
    }
    ,
    "6-2s-u5-e1-example-3": {
      prompt: P("반지름이 10cm인 원기둥 모양의 통 3개를 다음과 같이 2가지 방법으로 끈으로 묶으려고 한다. 끈은 가와 나 중 어느 쪽이 몇 cm 더 필요한가? (단, 끈을 묶는 매듭은 생각하지 않는다.) (원주율 : 3.14)") + figB4,
      answer: "(가), 20cm",
      solution: P("(가)는 곧은 부분이 20×2×2=80cm이고 굽은 부분은 원 한 바퀴인 10×2×3.14=62.8cm이므로 80+62.8=142.8cm이다. (나)는 곧은 부분이 20×3=60cm이고 굽은 부분이 원 한 바퀴인 62.8cm이므로 60+62.8=122.8cm이다. 따라서 (가)가 142.8−122.8=20cm 더 필요하다."),
      resultContract: "multi-part"
    },
    "6-2s-u5-e2-exploration": {
      prompt: P("다음 그림과 같이 원을 합동인 부채꼴로 한없이 잘게 잘라 붙이면 원의 넓이는 직사각형의 넓이와 같아진다. 반지름의 길이가 4cm인 원을 이와 같은 방법으로 잘라 붙여 직사각형을 만들었을 때, □ 안에 알맞은 수를 써 넣어라. (원주율: 3.14)") + figB12,
      answer: "세로 4cm, 가로 12.56cm",
      solution: P("직사각형의 세로는 원의 반지름과 같으므로 4cm이다. 직사각형의 가로는 원주의 반이므로 4×2×3.14÷2=12.56cm이다. (확인: 원의 넓이 4×4×3.14=50.24cm²이고 4×12.56=50.24cm²로 같다.)"),
      resultContract: "multi-part"
    },
    "6-2s-u5-e2-example-2": {
      prompt: P("오른쪽은 정사각형의 네 꼭짓점을 각각 원의 중심으로 하여 반지름이 3cm인 원을 4개 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인지 구하여라. (원주율: 3.14)") + figB14,
      answer: "84.78cm²",
      solution: P("정사각형의 각 꼭짓점은 90°이므로 원 하나에서 정사각형 안에 있는 부분은 원의 4분의 1이고 색칠한 부분은 원의 4분의 3이다. 원 하나의 넓이는 3×3×3.14=28.26cm²이므로 색칠한 부분은 28.26×3/4×4=28.26×3=84.78cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-example-3": {
      prompt: P("오른쪽 정사각형의 넓이는 144cm²이다. 이 정사각형 안에 그림과 같이 크기가 같은 원 9개를 그렸다면 그린 원 9개의 넓이의 합은 모두 몇 cm²인가? (원주율:3)") + figB15,
      answer: "108cm²",
      solution: P("정사각형의 넓이가 144cm²이므로 한 변은 12cm이다. 한 변에 원이 3개씩 들어 있으므로 원의 지름은 12÷3=4cm이고 반지름은 2cm이다. 원 하나의 넓이는 2×2×3=12cm²이므로 원 9개의 넓이의 합은 12×9=108cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-example-4": {
      prompt: P("연우네 가족은 과녁 맞히기 놀이를 하려고 한다. 지름이 22cm인 원 모양의 과녁판을 오른쪽과 같이 그렸다. 과녁판에서 4점인 부분의 넓이를 구하여라. (원주율:3.1)") + figB16,
      answer: "86.8cm²",
      solution: P("과녁판의 반지름은 22÷2=11cm이고 3점인 부분의 너비가 3cm이므로 4점 부분의 바깥 원의 반지름은 11−3=8cm이다. 5점인 가운데 원의 반지름은 6cm이다. 4점인 부분의 넓이는 8×8×3.1−6×6×3.1=198.4−111.6=86.8cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-example-3": {
      prompt: P("오른쪽 트랙 모양의 도형에서 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3.14)") + figB26,
      answer: "3256cm²",
      solution: P("바깥 도형은 가로 100cm, 세로 30+10+10=50cm인 직사각형과 반지름 25cm인 원으로 이루어져 있고, 안쪽 도형은 가로 100cm, 세로 30cm인 직사각형과 반지름 15cm인 원으로 이루어져 있다. 색칠한 부분의 넓이는 (100×50−100×30)+(25×25−15×15)×3.14=2000+400×3.14=2000+1256=3256cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-2": {
      prompt: P(`다음 도형은 반지름이 11cm인 반원을 점 ㄴ을 중심으로 45°만큼 회전시킨 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율: 3)`) + figB40,
      answer: "30 1/4cm²",
      solution: P(`색칠한 부분은 반지름이 22cm이고 중심각이 45°인 부채꼴에서 직각이등변삼각형(밑변 11cm, 높이 11cm)과 반지름 11cm인 사분원을 뺀 것이다. 부채꼴은 22×22×3×45/360=181.5cm², 삼각형은 11×11÷2=60.5cm², 사분원은 11×11×3÷4=90.75cm²이므로 181.5−60.5−90.75=30.25=30 ${F(1, 4)}cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-example-3": {
      prompt: P("풀밭에 오른쪽 그림과 같이 가로가 6m, 세로가 4m인 직사각형 모양으로 울타리를 치고 울타리의 한 귀퉁이에 길이가 8m인 줄로 소를 묶어 두었다. 이 소가 풀을 뜯을 수 있는 풀밭의 넓이는 최대 몇 m²인가? (단, 울타리 안으로는 소가 들어갈 수 없다. 원주율:3.1)") + figB48,
      answer: "164.3m²",
      solution: P("묶은 귀퉁이에서 반지름 8m인 원의 4분의 3을 갈 수 있다: 8×8×3.1×3/4=148.8m². 가로 6m 쪽 모서리를 돌면 남은 줄 8−6=2m로 사분원: 2×2×3.1/4=3.1m². 세로 4m 쪽 모서리를 돌면 남은 줄 8−4=4m로 사분원: 4×4×3.1/4=12.4m². 모두 더하면 148.8+3.1+12.4=164.3m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-2": {
      prompt: P("오른쪽 도형에서 색칠한 두 부분의 넓이가 같을 때 선분 ㄱㄴ은 몇 cm인지 구하여라. (원주율: 3.14)") + figB57,
      answer: "31.4cm",
      solution: P("색칠한 두 부분의 넓이가 같으므로 (사분원의 넓이)=(직사각형 ㄱㄴㄷㄹ의 넓이)이다. 사분원의 넓이는 40×40×3.14÷4=1256cm²이다. 직사각형의 넓이가 1256cm²이고 가로가 40cm이므로 선분 ㄱㄴ=1256÷40=31.4cm이다."),
      resultContract: "single-value"
    }
    ,
    "6-2s-u5-practice-81-original": {
      prompt: P("다음 그림과 같이 정사각형 모양인 염소 우리의 한 꼭짓점에 염소 한 마리가 6m의 끈으로 매여 있다. 이 염소가 움직일 수 있는 범위의 넓이는 몇 m²인가? (단, 우리 안으로는 들어갈 수 없고 염소의 길이는 생각하지 않는다. 또, 원주율은 3으로 계산한다.)") + fig81,
      answer: "30.75m²",
      solution: P("두 우리는 꼭짓점에서만 맞닿아 있어 염소는 반대쪽으로 건너갈 수 없다. 오른쪽 위에서 반지름 6m인 사분원 6×6×3÷4=27m²를 움직일 수 있다. 4m 우리의 위쪽 모퉁이를 돌면 끈이 6−4=2m 남아 반지름 2m인 사분원 2×2×3÷4=3m²가 더 생기고, 5m 우리의 오른쪽 모퉁이를 돌면 끈이 6−5=1m 남아 반지름 1m인 사분원 1×1×3÷4=0.75m²가 더 생긴다. 따라서 27+3+0.75=30.75m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e1-mission-6": {
      prompt: P("다음 그림은 한 변이 2cm인 정사각형의 둘레에 원의 1/4인 모양을 이어 만든 것이다. 색칠한 부분의 둘레를 구하여라. (원주율: 3 1/7)").replace("1/4", F(1, 4)).replace("3 1/7", M(3, 1, 7)) + figM6,
      answer: "47 3/7cm",
      solution: P(`정사각형의 꼭짓점을 차례로 중심으로 반지름이 2cm, 4cm, 6cm, 8cm인 사분원의 호가 이어진다. 호의 길이의 합은 (2+4+6+8)×2×${M(3, 1, 7)}÷4=${F(220, 7)}=${M(31, 3, 7)}cm이다. 마지막 호의 끝에서 처음 점까지 곧은 선이 8cm이다. 가운데 정사각형은 색칠하지 않았으므로 네 변 2×4=8cm도 둘레이다. 따라서 둘레는 ${M(31, 3, 7)}+8+8=${M(47, 3, 7)}cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e1-example-2": {
      prompt: P("오른쪽 그림은 한 변이 3cm인 정사각형 ㄱㄴㄷㄹ에 원의 일부분을 이어서 만든 것이다. 색칠한 부분의 둘레는 몇 cm인가? (원주율 : 3.14)") + figT3,
      answer: "46.26cm",
      solution: P("호는 모두 사분원이다. 호 ㄱㅁ은 반지름 3cm, 호 ㅁㅂ은 반지름 6cm, 호 ㅂㅅ은 반지름 9cm이다. 호의 길이의 합은 (3+6+9)×2×3.14÷4=28.26cm이다. 곧은 선 ㄴㅅ은 9cm이다. 정사각형 ㄱㄴㄷㄹ은 색칠하지 않았으므로 세 변 ㄱㄹ, ㄹㄷ, ㄷㄴ의 길이 3×3=9cm도 둘레이다(변 ㄱㄴ은 색칠한 부분에 닿지 않는다). 따라서 둘레는 28.26+9+9=46.26cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-example-1": {
      prompt: P("오른쪽 도형에서 삼각형 ㄴㅇㄹ의 넓이가 24cm²이고, 삼각형 ㄱㅇㄷ의 넓이는 32cm²이다. 원 안의 정육각형의 넓이와 원 밖의 정육각형의 넓이를 구하여 원의 넓이가 얼마인지 초과와 미만을 사용하여 어림하여 보아라.") + figT13,
      answer: "144cm² 초과 192cm² 미만",
      solution: P("정육각형은 중심 ㅇ에서 꼭짓점을 이은 합동인 삼각형 6개로 나뉜다. 원 안의 정육각형은 24×6=144cm²이고, 원 밖의 정육각형은 32×6=192cm²이다. 원은 안쪽 정육각형보다 크고 바깥쪽 정육각형보다 작으므로 원의 넓이는 144cm² 초과 192cm² 미만이다."),
      resultContract: "multi-part"
    },
    "6-2s-u5-e3-exploration": {
      prompt: P("색칠한 부분의 넓이를 구했을 때, 가는 나보다 몇 cm² 더 큰가? (원주율:3.14)") + figT23,
      answer: "28.34cm²",
      solution: P("(가)는 지름 14cm인 원의 넓이 7×7×3.14=153.86cm²에서 마름모의 넓이 14×14÷2=98cm²를 뺀 55.86cm²이다. (나)는 두 반원의 중심 사이에 있는 직사각형 16×8=128cm²에서 사분원 2개(반지름 8cm인 원의 반)의 넓이 8×8×3.14÷2=100.48cm²를 뺀 27.52cm²이다. 따라서 가는 나보다 55.86−27.52=28.34cm² 더 크다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-example-2": {
      prompt: P(`오른쪽 도형에서 가장 작은 반원의 지름은 큰 원의 지름의 ${F(1, 5)}이다. 색칠한 부분의 넓이를 구하여라. (원주율:3.14)`) + figT25,
      answer: "251.2cm²",
      solution: P("지름 32cm는 큰 원의 지름의 4/5이므로 큰 원의 지름은 40cm, 가장 작은 반원의 지름은 8cm이다. 색칠한 부분은 큰 원의 아래쪽 반원 20×20×3.14÷2=628cm²에서 지름 32cm인 반원 16×16×3.14÷2=401.92cm²를 뺀 초승달 모양 226.08cm²와, 가장 작은 반원 4×4×3.14÷2=25.12cm²를 더한 것이다. 따라서 226.08+25.12=251.2cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-example-4": {
      prompt: P("크기가 다른 원 2개가 오른쪽 그림과 같이 겹쳐져 있다. 작은 원의 지름이 30cm일 때, 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + figT27,
      answer: "225cm²",
      solution: P("작은 원은 큰 원의 중심과 왼쪽 점, 위쪽 점을 지난다. 두 반지름이 이루는 각이 90°이므로 두 점을 잇는 선분이 작은 원의 지름 30cm이다. 큰 원의 (반지름)×(반지름)은 직각이등변삼각형의 넓이의 2배로 30×30÷2=450이다. 큰 원 밖의 초승달 모양은 작은 반원 15×15×3.14÷2=353.25cm²에서 큰 원의 부채꼴(450×3.14÷4=353.25)과 삼각형(225)의 차인 활꼴 128.25cm²를 뺀 225cm²이다. 작은 원의 나머지 부분은 색칠하지 않았으므로 색칠한 부분의 넓이는 225cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-1": {
      prompt: P(`다음 도형에서 가장 작은 반원의 지름은 큰 원의 지름의 ${F(1, 3)}이다. 색칠한 부분의 넓이를 구하여라. (원주율:3.14)`) + figT28,
      answer: "235.5cm²",
      solution: P("20cm는 큰 원의 지름의 2/3이므로 큰 원의 지름은 30cm, 가운데 반원의 지름은 20cm, 가장 작은 반원의 지름은 10cm이다. 색칠한 부분은 큰 원의 왼쪽 반원 15×15×3.14÷2=353.25cm²에서 지름 20cm인 반원 10×10×3.14÷2=157cm²를 빼고, 지름 10cm인 반원 5×5×3.14÷2=39.25cm²를 더한 것이다. 따라서 353.25−157+39.25=235.5cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-6": {
      prompt: P("다음은 반지름이 4cm인 원 9개를 붙여서 만든 도형이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + figT33,
      answer: "306.24cm²",
      solution: P("네 모서리 원의 중심을 이은 정사각형은 한 변이 16cm이고 넓이는 256cm²이다. 이 정사각형 안에서 변 가운데 원의 절반 4개(원 2개)는 색칠하지 않으므로 4×4×3.14×2=100.48cm²를 뺀다. 정사각형 밖에 있는 모서리 원의 4분의 3 네 개(원 3개)는 색칠한 부분이므로 4×4×3.14×3=150.72cm²를 더한다. 따라서 256−100.48+150.72=306.24cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-exploration": {
      prompt: P("오른쪽은 한 변의 길이가 17cm인 정사각형 안에 정사각형의 한 변을 지름으로 하는 반원과 정사각형의 한 변을 반지름으로 하는 원의 일부분을 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + figT34,
      answer: "72.25cm²",
      solution: P("색칠한 세 조각을 옮겨 붙이면 큰 삼각형의 반이 되는 삼각형(밑변이 17cm, 높이가 17÷2cm)이 된다. 따라서 색칠한 부분의 넓이는 17×(17÷2)÷2=72.25cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-5": {
      prompt: P("다음 그림과 같이 가로, 세로, 대각선이 4cm, 3cm, 5cm인 직사각형 ㄱㄴㄷㄹ이 있다. 이 직사각형을 직선 가 위에서 한 바퀴 굴렸을 때 점 ㄱ이 움직인 거리는 몇 cm인가? (원주율:3)") + figT53,
      answer: "18cm",
      solution: P("직사각형을 한 바퀴 굴리면 네 번 돌아 눕는다. 점 ㄱ은 한 번은 중심이 되어 움직이지 않고, 나머지 세 번은 반지름이 4cm, 5cm, 3cm인 사분원의 호를 그린다. 따라서 (4+5+3)×2×3÷4=6+7.5+4.5=18cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-exploration": {
      prompt: P(`크기가 같은 작은 원의 반지름은 5cm이고 ${legendHatch} 부분과 ${legendDot}의 넓이는 같다. 큰 원의 반지름을 구하여라. (원주율 : 3.14)`) + figT55,
      answer: "10cm",
      solution: P("빗금 친 부분과 점무늬 부분의 넓이가 같으므로 큰 원의 넓이는 작은 원 4개의 넓이의 합과 같다. 작은 원 4개의 넓이는 5×5×3.14×4=314cm²이다. 큰 원의 (반지름)×(반지름)×3.14=314이므로 (반지름)×(반지름)=100이고 큰 원의 반지름은 10cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-3": {
      prompt: P("다음 그림과 같이 한 변의 길이가 18cm인 정사각형 모양의 종이의 각 꼭짓점에서 3cm 떨어진 곳에 점을 찍고 각 점을 잇는 선을 따라 접었다. 이때 생긴 가장 작은 정사각형 안에 들어갈 수 있는 가장 큰 원의 둘레는 몇 cm인가? (원주율: 3.14)") + figT62,
      answer: "37.68cm",
      solution: P("꼭짓점에서 3cm 떨어진 점을 이으면 모서리에 짧은 변이 3cm, 긴 변이 18−3=15cm인 직각삼각형 4개가 생긴다. 이 삼각형을 접어 넣으면 가운데에 가장 작은 정사각형이 생기고 그 한 변은 15−3=12cm이다. 이 정사각형 안에 들어갈 수 있는 가장 큰 원의 지름은 12cm이므로 둘레는 12×3.14=37.68cm이다."),
      resultContract: "single-value"
    }
    ,
    "6-2s-u5-e1-exploration": {
      prompt: P("다음 그림을 보고 원주율의 크기가 3보다 크고 4보다 작은 이유도 설명해 보아라.") + figE1,
      answer: "예시 답: 원 안의 정육각형의 둘레는 지름의 3배이고 원을 둘러싼 정사각형의 둘레는 지름의 4배이다. 원의 둘레는 그 사이이므로 원주율은 3보다 크고 4보다 작다.",
      solution: P("(예시 답) 원 안의 정육각형은 한 변이 원의 반지름과 같으므로 둘레가 반지름의 6배, 곧 지름의 3배이다. 원을 둘러싼 정사각형은 한 변이 원의 지름과 같으므로 둘레가 지름의 4배이다. 원의 둘레는 정육각형의 둘레보다 길고 정사각형의 둘레보다 짧으므로 지름의 3배보다 길고 4배보다 짧다. 따라서 원주율은 3보다 크고 4보다 작다. 설명하는 문제여서 정해진 답이 없고, 위 내용은 예시 답이다."),
      resultContract: "multi-part-open-response"
    },
    "6-2s-u5-e4-example-1": {
      prompt: P("오른쪽 그림은 사다리꼴 ㄱㄴㄷㄹ을 점 ㄴ을 중심으로 60° 회전시킨 것이다. 색칠한 부분의 넓이를 구하여라. (원주율:3.14)") + figT35,
      answer: "52 1/3cm²",
      solution: P(`사다리꼴을 점 ㄴ을 중심으로 60° 돌렸으므로 처음 사다리꼴과 돌린 사다리꼴은 모양과 넓이가 같다. 두 사다리꼴이 겹친 부분을 빼면 색칠한 부분은 반지름이 ㄴㄷ=10cm이고 중심각이 60°인 부채꼴과 넓이가 같다. 따라서 10×10×3.14×${F(60, 360)}=${F(157, 3)}=${M(52, 1, 3)}cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-example-2": {
      prompt: P("오른쪽 그림은 반원의 지름의 한 끝점을 중심으로 반원을 45°만큼 회전시킨 것이다. 색칠된 부분의 넓이를 구하여라. (원주율 : 3.14)") + figT36,
      answer: "14 1/4cm²",
      solution: P(`돌린 반원의 지름이 처음 반원의 꼭대기 점을 지난다. 색칠한 부분은 반지름 10cm, 중심각 45°인 부채꼴에서 가운데 삼각형(밑변 10cm, 높이 5cm)을 뺀 것과 같다. 처음 반원 위쪽의 활 모양 두 개는 크기가 같아 한쪽을 옮겨도 넓이가 변하지 않는다. 부채꼴의 넓이는 10×10×3.14×${F(45, 360)}=39.25cm², 삼각형의 넓이는 10×5÷2=25cm²이다. 따라서 39.25−25=14.25=${M(14, 1, 4)}cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-example-3": {
      prompt: P("오른쪽 그림과 같이 한 변이 16cm인 정사각형의 네 꼭짓점에서 사분원 4개를 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + figT37,
      answer: "145.92cm²",
      solution: P("사분원의 반지름은 정사각형의 한 꼭짓점에서 중심까지의 거리이므로 (반지름)×(반지름)=8×8+8×8=128이다. 색칠한 잎 모양 한 개는 사분원에서 직각이등변삼각형을 뺀 것과 같다. 사분원의 넓이는 128×3.14÷4=100.48cm², 삼각형의 넓이는 128÷2=64cm²이므로 잎 모양 한 개는 100.48−64=36.48cm²이다. 잎 모양이 4개이므로 36.48×4=145.92cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-example-4": {
      prompt: P("반지름이 10cm인 원 3개를 오른쪽과 같이 각 원의 중심을 지나도록 겹쳐 놓았다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3)") + figT38,
      answer: "150cm²",
      solution: P(`색칠한 부분은 두 원만 겹친 조각 3개이다. 두 원이 겹친 부분에서 세 원이 모두 겹친 가운데 부분을 빼면 한 조각이 남고, 그 넓이는 반지름 10cm, 중심각 60°인 부채꼴의 넓이와 같다. 한 조각은 10×10×3×${F(60, 360)}=50cm²이므로 색칠한 부분은 50×3=150cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-3": {
      prompt: P("다음 그림과 같이 가로가 12cm, 세로가 6cm인 직사각형 안에 반지름이 3cm인 원이 2개 들어 있다. 이때, 색칠한 부분의 넓이는 몇 cm²인가? (원주율 : 3.14)") + figT41,
      answer: "36cm²",
      solution: P("직사각형의 대각선은 두 원이 맞닿은 점(직사각형의 중심)을 지나고, 두 원은 그 점에 대해 점대칭이다. 그래서 대각선 위쪽의 원 부분은 대각선 아래쪽의 반대편 원 부분과 넓이가 같다. 색칠한 부분은 대각선 아래쪽 전체 넓이와 같아져 직사각형의 절반이다. 따라서 12×6÷2=36cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-5": {
      prompt: P("다음 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + figT43,
      answer: "8cm²",
      solution: P("위 반원은 지름이 4cm이므로 반지름 2cm이고 넓이는 2×2×3.1÷2=6.2cm²이다. 아래 직사각형(4cm×2cm=8cm²)에서 반지름 2cm인 사분원 2개(2×2×3.1÷4×2=6.2cm²)를 빼면 색칠한 가운데 부분은 8−6.2=1.8cm²이다. 따라서 6.2+1.8=8cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-6": {
      prompt: P("다음 그림은 정사각형 안에 각 꼭짓점을 중심으로 하는 4개의 사분원을 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3)") + figT44,
      answer: "50cm²",
      solution: P("사분원의 반지름은 한 꼭짓점에서 정사각형의 중심까지의 거리이므로 (반지름)×(반지름)=5×5+5×5=50이다. 흰 잎 모양 한 개는 사분원(50×3÷4=37.5cm²)에서 직각이등변삼각형(50÷2=25cm²)을 뺀 12.5cm²이고, 4개의 넓이는 50cm²이다. 색칠한 부분은 정사각형(10×10=100cm²)에서 잎 모양 4개를 뺀 100−50=50cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-exploration": {
      prompt: P("반지름이 2cm인 원이 오른쪽 그림과 같이 사각형의 바깥쪽 둘레를 따라 한 바퀴 움직였을 때, 원의 중심이 움직인 거리는 몇 cm인가? 또, 원이 지나가는 부분의 넓이는 몇 cm²인가? (원주율:3.14)") + figT45,
      answer: "(1) 78.56cm　(2) 314.24cm²",
      solution: P("사각형의 둘레는 24+7+15+20=66cm이다. 원의 중심은 둘레에서 2cm 떨어진 곳을 지나며, 곧은 부분의 합은 66cm이고 네 모퉁이의 호를 모으면 반지름 2cm인 원 한 바퀴이므로 2×2×3.14=12.56cm이다. (1) 중심이 움직인 거리는 66+12.56=78.56cm이다. (2) 원이 지나가는 곳은 폭이 4cm인 띠이므로 곧은 부분은 66×4=264cm²이고, 네 모퉁이의 부채꼴을 모으면 반지름 4cm인 원이 되어 4×4×3.14=50.24cm²이다. 따라서 264+50.24=314.24cm²이다."),
      resultContract: "multi-part"
    },
    "6-2s-u5-e5-example-1": {
      prompt: P("반지름이 4cm인 원을 오른쪽 그림과 같은 길을 따라 굴렸다. 원의 중심이 지나간 거리의 길이를 구하여라. (원주율:3)") + figT46,
      answer: "52cm",
      solution: P("원의 중심은 길에서 4cm 떨어진 곳을 지난다. 곧은 부분은 10cm, 벽을 따라 내려오는 4cm(8−4), 바닥의 12cm(20−4−4), 벽을 따라 올라가는 4cm, 10cm로 모두 10+4+12+4+10=40cm이다. 볼록한 모서리 2곳에서는 반지름 4cm인 사분원의 호를 지나므로 4×2×3÷4×2=12cm이다. 따라서 40+12=52cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-example-2": {
      prompt: P("오른쪽 그림과 같은 삼각형 ㄱㄴㄷ을 직선 위에서 화살표 방향으로 1바퀴 굴렸을 때, 점 ㄴ이 움직인 거리는 몇 cm인가? (원주율: 3)") + figT47,
      answer: "19.5cm",
      solution: P(`삼각형은 각 ㄴ이 60°, 각 ㄷ이 90°인 직각삼각형이고 ㄱㄴ=6cm, ㄴㄷ=3cm이다. 오른쪽으로 1바퀴 굴리면 먼저 점 ㄷ을 중심으로 90°, 다음에 점 ㄱ을 중심으로 150°(180°−30°) 돌고, 점 ㄴ을 중심으로 돌 때는 점 ㄴ이 움직이지 않는다. 점 ㄴ이 그리는 호는 반지름 3cm, 중심각 90°인 호 3×2×3×${F(90, 360)}=4.5cm와 반지름 6cm, 중심각 150°인 호 6×2×3×${F(150, 360)}=15cm이다. 따라서 4.5+15=19.5cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-3": {
      prompt: P("반지름이 1cm인 원이 아래의 그림과 같이 직각으로 굽어진 선을 따라, 미끄러지지 않고 회전하여 움직이고 있다. 원이 점 ㄱ에서 점 ㄴ까지 움직일 때, 원의 중심 ㄷ이 움직인 거리를 구하여라. (원주율:3)") + figT51,
      answer: "11cm",
      solution: P("원의 중심은 길에서 1cm 떨어진 곳을 지난다. 곧은 부분은 바닥 1cm(2−1), 벽 1cm(2−1), 위 4cm, 벽 1cm, 바닥 1cm로 1+1+4+1+1=8cm이다. 볼록한 모서리 2곳에서는 반지름 1cm인 사분원의 호를 지나므로 1×2×3÷4×2=3cm이다. 따라서 8+3=11cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-6": {
      prompt: P("다음 그림과 같이 직사각형 모양의 울타리의 한 꼭짓점에 길이가 10m인 끈으로 양 한 마리를 묶어 놓았다. 이 양이 움직일 수 있는 범위의 넓이는 몇 m²인지 구하여라. (단, 양은 울타리 안으로 들어갈 수 없고 양의 크기는 생각하지 않는다.) (원주율:3)") + figT54,
      answer: "246.75m²",
      solution: P("끈의 길이가 10m이므로 묶인 꼭짓점을 중심으로 반지름 10m인 원의 4분의 3(10×10×3×3÷4=225m²)을 움직일 수 있다. 위쪽 모퉁이를 돌면 끈이 10−5=5m 남아 반지름 5m인 사분원 5×5×3÷4=18.75m²가 더해지고, 오른쪽 모퉁이를 돌면 끈이 10−8=2m 남아 반지름 2m인 사분원 2×2×3÷4=3m²가 더해진다. 따라서 225+18.75+3=246.75m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-7-original": {
      prompt: P("길이가 125.6cm인 철사로 만들 수 있는 가장 큰 원의 지름의 길이를 구하여라. (원주율 : 3.14)"),
      answer: "40cm",
      solution: P("철사로 만들 수 있는 가장 큰 원의 원주는 철사의 길이 125.6cm와 같다. 지름은 원주÷원주율이므로 125.6÷3.14=40cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-23-original": {
      prompt: P("반지름이 12cm인 반원 5개를 다음 그림과 같이 겹쳐 놓았을 때 생기는 도형의 둘레는 몇 cm인가? (원주율 :3.14)") + fig23,
      answer: "159.92cm",
      solution: P(`밑변의 길이는 24+12×4=72cm이다. 이웃한 반원은 서로의 중심을 지나므로 겹치는 두 호의 교점에서 중심각이 60°이다. 그래서 양 끝의 반원은 120°씩, 가운데 세 반원은 60°씩 도형의 둘레에 들어간다. 호의 중심각의 합은 120×2+60×3=420°이므로 호의 길이는 24×3.14×${F(420, 360)}=87.92cm이다. 따라서 둘레는 72+87.92=159.92cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-36-original": {
      prompt: P("한 변의 길이가 모두 4cm인 칠각형의 각 꼭짓점을 원의 중심으로 하여 크기가 같은 원을 그렸다. 이때, 칠각형 내부에 있는 부채꼴들의 넓이의 합을 구하여라. (원주율 : 3.14)") + fig36,
      answer: "31.4cm²",
      solution: P(`이웃한 원이 서로 맞닿으므로 원의 반지름은 4÷2=2cm이다. 칠각형 내부에 있는 부채꼴들의 중심각의 합은 칠각형의 내각의 합 180°×(7−2)=900°이다. 따라서 넓이의 합은 2×2×3.14×${F(900, 360)}=31.4cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-40-original": {
      prompt: P("삼각형 ㄱㅇㄷ의 넓이가 18cm²이고, 삼각형 ㄴㅇㄹ의 넓이가 24cm²일 때, 원의 넓이를 초과와 미만을 사용하여 어림하여 나타내어라.") + fig40,
      answer: "108cm² 초과 144cm² 미만",
      solution: P("정육각형은 중심 ㅇ에서 꼭짓점을 이은 합동인 삼각형 6개로 나뉜다. 원 안의 정육각형은 18×6=108cm²이고, 원 밖의 정육각형은 24×6=144cm²이다. 원은 안쪽 정육각형보다 크고 바깥쪽 정육각형보다 작으므로 원의 넓이는 108cm² 초과 144cm² 미만이다."),
      resultContract: "multi-part"
    },
    "6-2s-u5-practice-42-original": {
      prompt: P("다음 그림과 같은 트랙의 넓이를 구하여라. (원주율 : 3.1)") + fig42,
      answer: "3640m²",
      solution: P("120m는 트랙의 곧은 부분의 길이이다. 안쪽 반지름은 30÷2=15m이고 트랙의 너비가 10m이므로 바깥쪽 반지름은 25m이다. 양 끝의 반원을 합치면 원이 되어 바깥 원에서 안쪽 원을 뺀 넓이는 (25×25−15×15)×3.1=400×3.1=1240m²이다. 곧은 부분의 넓이는 (10+10)×120=2400m²이다. 따라서 1240+2400=3640m²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-47-original": {
      prompt: P("한 변이 17cm이고 두 대각선의 길이가 16cm, 30cm인 마름모 안에 지름이 6cm인 크기가 같은 4개의 원을 다음 그림과 같이 그렸다. 색칠한 부분의 넓이를 구하여라. (원주율 : 3.14)") + fig47,
      answer: "119.22cm²",
      solution: P("마름모의 넓이는 16×30÷2=240cm²이다. 지름이 6cm인 원 4개는 2개씩 두 줄로 맞닿아 있어 가운데에 한 변이 6cm인 정사각형 모양의 빈틈이 생긴다. 이 빈틈은 6×6−3×3×3.14=7.74cm²이고, 원 4개의 넓이는 3×3×3.14×4=113.04cm²이다. 색칠하지 않은 부분은 113.04+7.74=120.78cm²이므로 색칠한 부분은 240−120.78=119.22cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-practice-49-original": {
      prompt: P("다음 그림과 같이 원을 그리고 원의 지름 위에 4개의 크고 작은 반원들을 그렸다. 선분 ㄱㄴ, 선분 ㄴㄷ, 선분 ㄷㄹ의 길이가 각각 12cm, 8cm, 4cm일 때, ㉮, ㉯, ㉰의 넓이는 몇 cm²인지 각각 구하여라. (원주율 : 3.14)") + fig49,
      answer: "㉮ 226.08cm²　㉯ 150.72cm²　㉰ 75.36cm²",
      solution: P("큰 원의 지름은 12+8+4=24cm이다. ㉮는 위쪽 반원(지름 ㄱㄴ, 6×6×3.14÷2=56.52cm²)과, 큰 원의 아래쪽 반원(12×12×3.14÷2=226.08cm²)에서 아래쪽 작은 반원(지름 ㄴㄹ, 56.52cm²)을 뺀 부분의 합이므로 56.52+226.08−56.52=226.08cm²이다. 지름 ㄱㄷ인 위쪽 반원(10×10×3.14÷2=157cm²)과 지름 ㄷㄹ인 아래쪽 반원(2×2×3.14÷2=6.28cm²)으로 이루어진 두 번째 곡선의 왼쪽은 157+226.08−6.28=376.8cm²이므로 ㉯는 376.8−226.08=150.72cm²이다. 큰 원의 넓이는 12×12×3.14=452.16cm²이므로 ㉰는 452.16−376.8=75.36cm²이다."),
      resultContract: "multi-part"
    }
  };

  return { originals };
});
