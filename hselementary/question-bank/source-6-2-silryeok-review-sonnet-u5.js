// 2026-12-14 (Sonnet): 6-2 실력 5단원 잠긴 본책 55문항 재검수. 원본 확대 재판독 후 21개를 열고 34개는 잠금을 유지한다.
// 이 파일은 원문(HSE_TEXTBOOK_ORIGINALS)과 검수 판정을 함께 싣는다. 기존 review-batch·originals 묶음보다 뒤에 실려 앞의 판정·원문을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U5 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const P = body => `<p>${body}</p>`;
  const n2 = value => Math.round(value * 100) / 100;
  const pol = (cx, cy, r, deg) => [n2(cx + r * Math.cos(deg * Math.PI / 180)), n2(cy - r * Math.sin(deg * Math.PI / 180))];
  const svgBox = (viewBox, label, max, body) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 13, extra = "") => `<text x="${x}" y="${y}" font-size="${size}"${/fill=/.test(extra) ? "" : ' fill="#222"'} stroke="none"${extra}>${s}</text>`;
  const Tm = (x, y, s, size = 13, extra = "") => T(x, y, s, size, ` text-anchor="middle"${extra}`);
  const Te = (x, y, s, size = 13, extra = "") => T(x, y, s, size, ` text-anchor="end"${extra}`);
  const ln = (a, b, c, d, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const cir = (cx, cy, r, fill = "none", extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const pth = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"${extra}/>`;
  // 길이 표시용 점선 호: 두 점 사이를 bulge 만큼 휘어 이은 얇은 점선
  const dim = (x1, y1, x2, y2, bulge) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    return `<path d="M${x1} ${y1}Q${n2(mx - dy / len * bulge)} ${n2(my + dx / len * bulge)} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`;
  };
  const square = (x, y, dx, dy, size = 8) => `<path d="M${x + dx * size} ${y}L${x + dx * size} ${y + dy * size}L${x} ${y + dy * size}" fill="none" stroke="#222" stroke-width="1.2"/>`;
  const rightMark = (P, Q, R, size) => {
    const uq = [(Q[0] - P[0]) / Math.hypot(Q[0] - P[0], Q[1] - P[1]), (Q[1] - P[1]) / Math.hypot(Q[0] - P[0], Q[1] - P[1])], ur = [(R[0] - P[0]) / Math.hypot(R[0] - P[0], R[1] - P[1]), (R[1] - P[1]) / Math.hypot(R[0] - P[0], R[1] - P[1])];
    const a = [n2(P[0] + uq[0] * size), n2(P[1] + uq[1] * size)], b = [n2(a[0] + ur[0] * size), n2(a[1] + ur[1] * size)], c = [n2(P[0] + ur[0] * size), n2(P[1] + ur[1] * size)];
    return `<path d="M${a}L${b}L${c}" fill="none" stroke="#222" stroke-width="1.2"/>`;
  };
  const dark = "#555", light = "#c4c4c4";

  // 예제 1-1: 작은 바퀴가 왼쪽, 큰 바퀴가 오른쪽인 벨트 그림
  const wheel = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#222" stroke-width="5"/>`
    + Array.from({ length: 8 }, (_, k) => { const a = pol(cx, cy, r * .1, k * 45), b = pol(cx, cy, r, k * 45); return ln(a[0], a[1], b[0], b[1], ' stroke-width="3"'); }).join("")
    + `<circle cx="${cx}" cy="${cy}" r="${n2(r * .1)}" fill="#222"/>`;
  const belt = (() => {
    const c1 = [85, 90], r1 = 44, c2 = [265, 90], r2 = 66, d = c2[0] - c1[0], nx = -(r2 - r1) / d, ny = -Math.sqrt(1 - nx * nx);
    const p1u = [n2(c1[0] + r1 * nx), n2(c1[1] + r1 * ny)], p2u = [n2(c2[0] + r2 * nx), n2(c2[1] + r2 * ny)], p1l = [p1u[0], n2(2 * c1[1] - p1u[1])], p2l = [p2u[0], n2(2 * c2[1] - p2u[1])];
    const beltPath = `<path d="M${p1u}L${p2u}A${r2} ${r2} 0 1 1 ${p2l}L${p1l}A${r1} ${r1} 0 0 1 ${p1u}Z" fill="none" stroke="#222" stroke-width="2.4"/>`;
    return svgBox("0 0 350 180", "작은 바퀴가 왼쪽, 큰 바퀴가 오른쪽에 있고 둘을 벨트로 연결한 그림", 350, beltPath + wheel(c1[0], c1[1], r1) + wheel(c2[0], c2[1], r2));
  })();

  // Mission 2(1단원): 연못과 굴렁쇠
  const pond = svgBox("0 0 300 170", "반지름이 표시된 원 모양의 연못과 굴렁쇠를 굴리는 모습", 300,
    cir(165, 82, 58, "none", ' stroke-width="2"') + `<circle cx="165" cy="82" r="2.5" fill="#222"/>` + ln(165, 82, 223, 82, ' stroke-width="1.2"') + Tm(194, 74, "9 m", 14)
    + cir(96, 128, 11, "none", ' stroke-width="2"') + ln(107, 128, 107, 72, ' stroke-width="1.2"'));

  // Mission 2(2단원): 부채꼴 모양 띠 (반지름 10cm, 18cm, 중심각 45°)
  const ringSector = (() => {
    const A = [30, 135], R = 126, r = 70, q1 = pol(A[0], A[1], r, 45), q2 = pol(A[0], A[1], R, 45);
    const body = pth(`M${A[0] + r} ${A[1]}L${A[0] + R} ${A[1]}A${R} ${R} 0 0 0 ${q2}L${q1}A${r} ${r} 0 0 1 ${A[0] + r} ${A[1]}Z`, dark)
      + ln(A[0], A[1], A[0] + R, A[1]) + ln(A[0], A[1], q2[0], q2[1])
      + pth(`M${A[0] + r} ${A[1]}A${r} ${r} 0 0 0 ${q1}`) + pth(`M${A[0] + 38} ${A[1]}A38 38 0 0 0 ${pol(A[0], A[1], 38, 45)}`, "none", ' stroke-width="1"')
      + Tm(A[0] + 56, A[1] - 6, "45°", 12) + Tm(A[0] + r / 2, A[1] + 22, "10 cm", 13) + dim(A[0], A[1] + 6, A[0] + r, A[1] + 6, 6)
      + Tm(A[0] + r + 28, A[1] + 22, "8 cm", 13) + dim(A[0] + r, A[1] + 6, A[0] + R, A[1] + 6, 6)
      + Te(52, 100, "10 cm", 13) + Te(A[0] + 76, 52, "8 cm", 13);
    return svgBox("0 0 200 160", "중심각 45°인 부채꼴에서 안쪽 반지름 10cm 바깥쪽 반지름 18cm 사이의 띠를 색칠한 도형", 250, body);
  })();

  // Mission 6(2단원): 세 원의 중심을 꼭짓점으로 하는 삼각형
  const threeCircles = (() => {
    const V = [[149, 45], [49, 219], [244, 219]], r = 41, wedge = (c, a, b) => {
      let a1 = Math.atan2(c[1] - a[1], a[0] - c[0]) * 180 / Math.PI, a2 = Math.atan2(c[1] - b[1], b[0] - c[0]) * 180 / Math.PI;
      let diff = a2 - a1; while (diff > 180) diff -= 360; while (diff < -180) diff += 360;
      const s = pol(c[0], c[1], r, a1), e = pol(c[0], c[1], r, a1 + diff);
      return `<path d="M${c}L${s}A${r} ${r} 0 0 ${diff > 0 ? 0 : 1} ${e}Z" fill="#fff" stroke="none"/>`;
    };
    const circles = V.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${light}" stroke="none"/>`).join("");
    const whites = wedge(V[0], V[1], V[2]) + wedge(V[1], V[0], V[2]) + wedge(V[2], V[0], V[1]);
    const rims = V.map(c => cir(c[0], c[1], r)).join("");
    const edges = ln(V[0][0], V[0][1], V[1][0], V[1][1]) + ln(V[0][0], V[0][1], V[2][0], V[2][1]) + ln(V[1][0], V[1][1], V[2][0], V[2][1]);
    const dots = V.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="#222"/>`).join("");
    return svgBox("0 0 295 270", "삼각형의 세 꼭짓점을 중심으로 하는 반지름이 같은 세 원", 280, circles + whites + rims + edges + dots);
  })();

  // Mission 2(3단원): 정사각형 안의 원과 사분원 4개
  const circleStar = (() => {
    const x0 = 30, y0 = 25, s = 160, h = s / 2, cx = x0 + h, cy = y0 + h;
    const star = `M${cx} ${y0}A${h} ${h} 0 0 1 ${x0} ${cy}A${h} ${h} 0 0 1 ${cx} ${y0 + s}A${h} ${h} 0 0 1 ${x0 + s} ${cy}A${h} ${h} 0 0 1 ${cx} ${y0}Z`;
    const ring = `M${cx - h} ${cy}A${h} ${h} 0 1 0 ${cx + h} ${cy}A${h} ${h} 0 1 0 ${cx - h} ${cy}Z`;
    return svgBox("0 0 230 225", "한 변이 16cm인 정사각형 ㄱㄴㄷㄹ 안에 원 1개와 사분원 4개를 그리고 색칠한 그림", 230,
      `<path d="${ring}${star}" fill="${light}" fill-rule="evenodd" stroke="none"/>` + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + ln(cx, y0, cx, y0 + s, ' stroke-width="1"') + ln(x0, cy, x0 + s, cy, ' stroke-width="1"') + cir(cx, cy, h) + pth(star)
      + T(14, 22, "ㄱ", 14) + T(x0 + s + 6, 22, "ㄹ", 14) + T(14, y0 + s + 16, "ㄴ", 14) + T(x0 + s + 6, y0 + s + 16, "ㄷ", 14)
      + Tm(cx, y0 + s + 28, "16 cm", 14) + dim(x0 + 4, y0 + s + 8, x0 + s - 4, y0 + s + 8, 9));
  })();

  // Mission 3(3단원): 원의 둘레를 12등분한 점과 색칠한 도형
  const circle12 = (() => {
    const c = [110, 110], r = 80, pts = Array.from({ length: 12 }, (_, k) => pol(c[0], c[1], r, k * 30));
    const body = pth(`M${c[0] - r} ${c[1]}L${c[0] + r} ${c[1]}L${c[0]} ${c[1] - r}A${r} ${r} 0 0 0 ${c[0] - r} ${c[1]}Z`, dark)
      + cir(c[0], c[1], r) + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#222"/>`).join("")
      + `<circle cx="${c[0]}" cy="${c[1]}" r="2.6" fill="#fff" stroke="#222" stroke-width="1"/>`
      + T(c[0] - 4, c[1] - r - 8, "ㄱ", 14) + T(c[0] - r - 18, c[1] + 4, "ㄴ", 14) + T(c[0] + r + 8, c[1] + 4, "ㄷ", 14);
    return svgBox("0 0 220 215", "원의 둘레를 12등분한 점 중 세 점 ㄱ ㄴ ㄷ을 이어 색칠한 도형", 220, body);
  })();

  // Mission 4(3단원): 정사각형의 네 꼭짓점을 중심으로 하는 사분원
  const fourArcs = (() => {
    const x0 = 30, y0 = 20, s = 200;
    const sectors = `M${x0} ${y0}L${x0 + 70} ${y0}A70 70 0 0 1 ${x0} ${y0 + 70}Z`
      + `M${x0 + s} ${y0}L${x0 + 70} ${y0}A130 130 0 0 0 ${x0 + s} ${y0 + 130}Z`
      + `M${x0 + s} ${y0 + s}L${x0 + s} ${y0 + 130}A70 70 0 0 0 ${x0 + 130} ${y0 + s}Z`
      + `M${x0} ${y0 + s}L${x0} ${y0 + 70}A130 130 0 0 1 ${x0 + 130} ${y0 + s}Z`;
    return svgBox("0 0 300 240", "정사각형의 네 꼭짓점을 각각 중심으로 하여 원의 일부를 그리고 가운데를 색칠한 도형", 300,
      `<path d="M${x0} ${y0}H${x0 + s}V${y0 + s}H${x0}Z${sectors}" fill="${dark}" fill-rule="evenodd" stroke="none"/>`
      + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + pth(`M${x0 + 70} ${y0}A70 70 0 0 1 ${x0} ${y0 + 70}`) + pth(`M${x0 + 70} ${y0}A130 130 0 0 1 ${x0 + s} ${y0 + 130}`)
      + pth(`M${x0 + s} ${y0 + 130}A70 70 0 0 1 ${x0 + 130} ${y0 + s}`) + pth(`M${x0} ${y0 + 70}A130 130 0 0 0 ${x0 + 130} ${y0 + s}`)
      + T(x0 + s + 22, y0 + 70, "13 cm", 14) + dim(x0 + s + 6, y0 + 4, x0 + s + 6, y0 + 126, -12)
      + T(x0 + s + 22, y0 + 170, "7 cm", 14) + dim(x0 + s + 6, y0 + 134, x0 + s + 6, y0 + s - 4, -12));
  })();

  // Mission 5(3단원): 중심이 같은 두 원
  const concentric = (() => {
    const c = [105, 100], r1 = 43, r2 = 50;
    return svgBox("0 0 230 200", "중심이 같은 두 원 사이를 색칠한 도형. 안쪽 원의 반지름 8cm, 색칠한 띠의 너비 2cm", 230,
      `<path d="M${c[0] - r2} ${c[1]}A${r2} ${r2} 0 1 0 ${c[0] + r2} ${c[1]}A${r2} ${r2} 0 1 0 ${c[0] - r2} ${c[1]}ZM${c[0] - r1} ${c[1]}A${r1} ${r1} 0 1 0 ${c[0] + r1} ${c[1]}A${r1} ${r1} 0 1 0 ${c[0] - r1} ${c[1]}Z" fill="${light}" fill-rule="evenodd" stroke="none"/>`
      + cir(c[0], c[1], r2) + cir(c[0], c[1], r1) + `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="#222"/>` + ln(c[0], c[1], c[0] + r1, c[1], ' stroke-width="1.2"')
      + Tm(c[0] + 22, c[1] - 4, "8 cm", 13) + T(c[0] + r2 + 6, c[1] - 6, "2 cm", 13));
  })();

  // Mission 1(4단원): 반원을 점 ㄱ을 중심으로 30° 회전
  const rotatedHalf = (() => {
    const A = [30, 190], R = 120, e = pol(A[0], A[1], 2 * R, 30);
    return svgBox("0 0 300 225", "지름이 ㄱㄴ인 반원을 점 ㄱ을 중심으로 30° 회전시킨 도형", 300,
      pth(`M${A}A${R} ${R} 0 0 1 ${e}Z`, light) + pth(`M${A}A${R} ${R} 0 0 1 ${A[0] + 2 * R} ${A[1]}Z`, "#fff")
      + ln(A[0], A[1], e[0], e[1]) + ln(A[0], A[1], A[0] + 2 * R, A[1])
      + pth(`M${A[0] + 40} ${A[1]}A40 40 0 0 0 ${pol(A[0], A[1], 40, 30)}`, "none", ' stroke-width="1"') + T(A[0] + 44, A[1] - 6, "30°", 12)
      + T(A[0] - 12, A[1] + 15, "ㄱ", 14) + T(A[0] + 2 * R + 4, A[1] + 15, "ㄴ", 14)
      + Tm(A[0] + R / 2 + 10, A[1] + 28, "12 cm", 13) + dim(A[0] + 2, A[1] + 9, A[0] + R, A[1] + 9, 7));
  })();

  // Mission 4(4단원): 사분원 안의 반원 2개
  const quarterSemis = (() => {
    const x0 = 80, yb = 225, s = 200;
    return svgBox("0 0 310 250", "반지름이 20cm인 원의 일부분 안에 지름이 20cm인 반원 2개를 그리고 색칠한 도형", 270,
      `<path d="M${x0} ${yb - s}A100 100 0 0 1 ${x0} ${yb}ZM${x0} ${yb}A100 100 0 0 1 ${x0 + s} ${yb}Z" fill="${dark}" fill-rule="evenodd" stroke="none"/>`
      + pth(`M${x0} ${yb - s}A${s} ${s} 0 0 1 ${x0 + s} ${yb}L${x0} ${yb}Z`) + pth(`M${x0} ${yb - s}A100 100 0 0 1 ${x0} ${yb}`) + pth(`M${x0} ${yb}A100 100 0 0 1 ${x0 + s} ${yb}`)
      + square(x0, yb, 1, -1, 9) + Te(x0 - 8, yb - 100, "20 cm", 13) + dim(x0 - 4, yb - s + 4, x0 - 4, yb - 4, -9)
      + Tm(x0 + 100, yb + 20, "20 cm", 13) + dim(x0 + 4, yb + 4, x0 + s - 4, yb + 4, 8));
  })();

  // Mission 1(5단원): 직각삼각형 바깥쪽을 따라 도는 원
  const triangleCircle = (() => {
    const B = [40, 195], C = [240, 195], A = [240, 45], u = [-0.8, 0.6], nrm = [-0.6, -0.8], P = [A[0] + 30 * u[0], A[1] + 30 * u[1]], cc = [n2(P[0] + 25 * nrm[0]), n2(P[1] + 25 * nrm[1])];
    return svgBox("0 0 300 230", "직각삼각형 바깥쪽에서 지름이 2cm인 원이 둘레를 따라 움직이는 그림", 300,
      `<circle cx="${cc[0]}" cy="${cc[1]}" r="25" fill="${light}" stroke="#222" stroke-width="1.5"/>` + pth(`M${A}L${B}L${C}Z`) + square(C[0], C[1], -1, -1, 9)
      + Tm(118, 106, "10 cm", 13) + T(C[0] + 10, 124, "6 cm", 13) + Tm(140, 218, "8 cm", 13) + dim(B[0] + 4, B[1] + 8, C[0] - 4, C[1] + 8, 8));
  })();

  // Mission 2(5단원): 정삼각형 둘레를 도는 원
  const triangleCircle2 = (() => {
    const L = [30, 200], Rr = [230, 200], A = [130, 26.8], d = [0.5, 0.866], nrm = [0.866, -0.5], P = [A[0] + 0.42 * 200 * d[0], A[1] + 0.42 * 200 * d[1]], cc = [n2(P[0] + 33.3 * nrm[0]), n2(P[1] + 33.3 * nrm[1])];
    return svgBox("0 0 300 285", "정삼각형의 바깥쪽 둘레를 따라 반지름이 2cm인 원이 도는 그림", 290,
      pth(`M${A}L${L}L${Rr}Z`) + `<circle cx="${cc[0]}" cy="${cc[1]}" r="33.3" fill="#fff" stroke="#222" stroke-width="1.5"/>` + ln(cc[0], cc[1], n2(P[0]), n2(P[1]), ' stroke-width="1.2"') + `<circle cx="${cc[0]}" cy="${cc[1]}" r="2.5" fill="#222"/>`
      + Te(70, 108, "12 cm", 13) + T(cc[0] + 14, cc[1] + 42, "2 cm", 13));
  })();

  // Mission 4(5단원): 정사각형과 둘레를 도는 원
  const squareCircle = svgBox("0 0 290 280", "한 변이 10cm인 정사각형과 그 오른쪽에 붙은 반지름 3cm인 원을 색칠한 그림", 290,
    `<rect x="90" y="90" width="100" height="100" fill="${dark}" stroke="#222" stroke-width="1.5"/>` + `<circle cx="220" cy="140" r="30" fill="#777" stroke="#222" stroke-width="1.5"/>`
    + Tm(140, 76, "10 cm", 13) + dim(92, 84, 188, 84, -9) + Tm(220, 144, "3 cm", 11, ' fill="#fff"'));

  // 예제 6-1: 원과 직사각형
  const circleRect = svgBox("0 0 260 135", "반지름이 8cm인 원과 직사각형 ㄱㄴㄷㄹ을 겹쳐 놓고 직사각형의 일부를 색칠한 그림", 260,
    `<path d="M60 60L197 60L197 108L60 108Z" fill="#fff" stroke="none"/>` + `<path d="M60 60H108A48 48 0 0 1 60 108Z" fill="#fff" stroke="none"/>`
    + `<path d="M108 60H197V108H60V108A48 48 0 0 0 108 60Z" fill="${dark}" stroke="none"/>`
    + `<rect x="60" y="60" width="137" height="48" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(60, 60, 48) + square(60, 60, 1, 1, 8)
    + Tm(84, 52, "8 cm", 12) + T(38, 64, "ㄱ", 13) + T(42, 124, "ㄴ", 13) + T(202, 124, "ㄷ", 13) + T(202, 66, "ㄹ", 13));

  // 예제 6-3: 직각삼각형과 내접원
  const incircleFigure = (labels, tri) => {
    const [A, B, C] = tri, a = Math.hypot(B[0] - C[0], B[1] - C[1]), b = Math.hypot(A[0] - C[0], A[1] - C[1]), c = Math.hypot(A[0] - B[0], A[1] - B[1]);
    const center = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)], r = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / (a + b + c);
    return { center: [n2(center[0]), n2(center[1])], r: n2(r), body: pth(`M${A}L${B}L${C}Z`) + cir(n2(center[0]), n2(center[1]), n2(r)) };
  };
  const rightIncircle1 = (() => {
    const B = [40, 150], C = [248, 150], A = [70.8, 76.2], fig = incircleFigure(null, [A, B, C]);
    return svgBox("0 0 290 195", "직각삼각형 ㄱㄴㄷ 안에 그릴 수 있는 가장 큰 원을 그린 그림", 290,
      fig.body + rightMark(A, B, C, 9)
      + Te(46, 100, "10 cm", 13) + Tm(172, 94, "24 cm", 13, ' transform="rotate(14 172 94)"') + Tm(144, 176, "26 cm", 13) + dim(B[0] + 4, B[1] + 10, C[0] - 4, C[1] + 10, 8)
      + T(A[0] - 4, A[1] - 8, "ㄱ", 14) + T(24, 164, "ㄴ", 14) + T(C[0] + 6, 164, "ㄷ", 14));
  })();

  // 예제 6-4: 삼각형과 원이 겹침
  const triCircleOverlap = (() => {
    const tip = [134, 100], r = 40, side = 120;
    return svgBox("0 0 190 200", "삼각형과 원이 겹쳐 있는 그림. 삼각형의 한 꼭짓점이 원의 중심에 놓여 있다", 190,
      pth(`M${tip}L30 40L30 160Z`) + cir(tip[0], tip[1], r) + `<circle cx="${tip[0]}" cy="${tip[1]}" r="2.5" fill="#222"/>`);
  })();

  // Mission 1(6단원): 원과 직사각형
  const quarterRect = svgBox("0 0 200 150", "반지름이 9cm인 원과 직사각형이 겹쳐 있고 겹친 사분원이 색칠되어 있는 그림", 230,
    `<path d="M70 75H130A60 60 0 0 1 70 135Z" fill="${dark}" stroke="none"/>` + `<rect x="70" y="75" width="94" height="60" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(70, 75, 60)
    + Tm(94, 90, "9 cm", 11, ' fill="#fff"'));

  // Mission 2(6단원): 원과 부채꼴을 겹침
  const circleSector = (() => {
    const A = [20, 115], R = 300, e1 = pol(A[0], A[1], R, 20), e2 = pol(A[0], A[1], R, -20), c = [220, 115], r = 100;
    const circlePath = `M${c[0] - r} ${c[1]}A${r} ${r} 0 1 0 ${c[0] + r} ${c[1]}A${r} ${r} 0 1 0 ${c[0] - r} ${c[1]}Z`;
    const sectorPath = `M${A}L${e1}A${R} ${R} 0 0 1 ${e2}Z`;
    return svgBox("0 0 340 230", "반지름이 10cm인 원 가와 반지름이 30cm인 부채꼴 나를 겹쳐 놓고 겹치지 않는 부분을 색칠한 그림", 340,
      `<path d="${circlePath}${sectorPath}" fill="${light}" fill-rule="evenodd" stroke="none"/>` + pth(circlePath) + pth(sectorPath)
      + Tm(220, 38, "가", 14) + Tm(52, 120, "나", 14));
  })();

  // Mission 4(6단원): 겹친 두 원
  const twoCircles = (() => {
    const o1 = [95, 90], r1 = 61, o2 = [140, 96], r2 = 45.75, bx = o2[0] + 17.5, by = n2(o2[1] - Math.sqrt(r2 * r2 - 17.5 * 17.5));
    const tag = (x, y, s) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#222" stroke-width="1"/>` + Tm(x, y + 3.5, s, 9);
    return svgBox("0 0 220 180", "원 ㉠과 원 ㉡이 겹쳐 있는 그림", 230, cir(o1[0], o1[1], r1) + cir(o2[0], o2[1], r2) + tag(o1[0], o1[1] - r1, "㉠") + tag(n2(bx), by, "㉡"));
  })();

  // Mission 5(6단원): 직각삼각형과 내접원
  const rightIncircle2 = (() => {
    const B = [30, 225], C = [186, 225], A = [186, 17], fig = incircleFigure(null, [A, B, C]);
    return svgBox("0 0 260 255", "직각삼각형 안에 원을 꼭 맞게 그린 그림. 빗변 10cm 높이 8cm 밑변 6cm", 260,
      fig.body + square(C[0], C[1], -1, -1, 10) + Te(102, 104, "10 cm", 13) + T(C[0] + 10, 124, "8 cm", 13) + Tm(108, 247, "6 cm", 13) + dim(B[0] + 4, B[1] + 9, C[0] - 4, C[1] + 9, 7)
      + T(A[0] - 18, A[1] + 2, "ㄱ", 14) + T(14, 240, "ㄴ", 14) + T(C[0] + 8, 240, "ㄷ", 14));
  })();

  // Mission 6(6단원): 사분원과 직각삼각형
  const quarterTriangle = (() => {
    const B = [75, 160], R = 150, A = [75, 10], base = 47.1 * 5, N = [B[0] + base, B[1]], K = [B[0] + R, B[1]];
    const lx = (45000 / base) / (1 + 22500 / (base * base));
    const Q = [n2(B[0] + lx), n2(B[1] - 150 * (1 - lx / base))];
    return svgBox("0 0 360 190", "반지름이 30cm인 원의 4분의 1과 직각삼각형이 겹쳐 있는 그림", 320,
      pth(`M${A}L${Q}A${R} ${R} 0 0 0 ${A}Z`, light) + pth(`M${Q}A${R} ${R} 0 0 1 ${K}L${N}Z`, light)
      + pth(`M${A}A${R} ${R} 0 0 1 ${K}`) + ln(A[0], A[1], B[0], B[1]) + ln(B[0], B[1], N[0], N[1]) + ln(A[0], A[1], N[0], N[1]) + square(B[0], B[1], 1, -1, 9)
      + Te(B[0] - 8, 90, "30 cm", 13) + dim(B[0] - 4, A[1] + 4, B[0] - 4, B[1] - 4, 8)
      + T(Q[0] + 22, Q[1] - 22, "가", 14) + ln(Q[0] + 22, Q[1] - 26, Q[0] - 6, Q[1] - 8, ' stroke-width="1"')
      + T(K[0] + 26, K[1] - 14, "나", 14) + T(K[0] - 6, K[1] + 18, "ㄱ", 14) + T(N[0] + 2, N[1] + 18, "ㄴ", 14));
  })();

  const answerNote = " 필기 답과 독립 계산이 일치한다.";
  const releasedReason = "원문 PDF의 문장·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const tag = " (6-2 실력 5단원 재검수 2026-12-14)";

  const originals = {
    "6-2s-u5-e1-example-1": {
      prompt: P("오른쪽과 같이 반지름의 각각 20cm, 30cm인 두 바퀴가 있다. 두 바퀴는 길이가 4.32m인 벨트로 연결되어 있다. 두 바퀴의 회전수의 합이 60번일 때, 벨트의 회전수는 몇 번인가? (원주율 : 3.1)") + belt,
      answer: "10 1/3번",
      solution: P("바퀴의 회전수의 비는 반지름의 비의 거꾸로인 3:2이므로 두 바퀴는 각각 36번, 24번 돈다. 반지름이 20cm인 바퀴가 36번 도는 동안 벨트는 20×2×3.1×36=4464cm 움직이고, 벨트의 길이는 432cm이므로 벨트의 회전수는 4464÷432=10 1/3번이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e1-mission-2": {
      prompt: P("해림이는 반지름이 9m인 원 모양의 연못 둘레를 지름이 36cm인 굴렁쇠를 굴려가며 돌려고 한다. 굴렁쇠를 몇 바퀴 굴리면 처음의 자리로 돌아오게 되는가? (원주율 : 3.14)") + pond,
      answer: "50바퀴",
      solution: P("연못의 둘레는 9×2×3.14=56.52m=5652cm이고 굴렁쇠가 한 바퀴 구르는 길이는 36×3.14=113.04cm이다. 따라서 5652÷113.04=50바퀴를 굴려야 한다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-mission-2": {
      prompt: P("다음 도형에서 색칠한 부분의 넓이를 구하여라. (원주율:3.1)") + ringSector,
      answer: "86.8cm²",
      solution: P("색칠한 부분은 반지름이 18cm인 부채꼴에서 반지름이 10cm인 부채꼴을 뺀 것이다. 중심각이 45°이므로 (18×18−10×10)×3.1×45/360=224×3.1×1/8=86.8cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-mission-6": {
      prompt: P("세 원의 반지름은 모두 5cm이고 삼각형의 세 꼭짓점은 각각 세 원의 중심이다. 색칠한 부분의 넓이를 구하여라.(원주율:3.14)") + threeCircles,
      answer: "196.25cm²",
      solution: P("세 원의 넓이의 합은 5×5×3.14×3=235.5cm²이다. 삼각형 안쪽에 들어간 세 부채꼴의 중심각의 합은 삼각형의 세 각의 합인 180°이므로 넓이의 합은 원 반 개인 5×5×3.14÷2=39.25cm²이다. 따라서 색칠한 부분의 넓이는 235.5−39.25=196.25cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-2": {
      prompt: P("다음 그림에서 사각형 ㄱㄴㄷㄹ은 한 변의 길이가 16cm인 정사각형이다. 정사각형 안에 원 1개와 사분원 4개를 그렸을 때, 색칠한 부분의 넓이를 구하여라. (원주율:3.14)") + circleStar,
      answer: "145.92cm²",
      solution: P("가운데 별 모양의 넓이는 정사각형의 넓이에서 사분원 4개(반지름 8cm인 원 1개)의 넓이를 뺀 16×16−8×8×3.14=55.04cm²이다. 원의 넓이는 8×8×3.14=200.96cm²이므로 색칠한 부분의 넓이는 200.96−55.04=145.92cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-3": {
      prompt: P("다음 그림은 반지름이 10cm인 원의 둘레를 12등분하여 점을 찍은 것이다. 12등분한 점 중 세 점을 각각 ㄱ, ㄴ, ㄷ이라 할 때 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3)") + circle12,
      answer: "125cm²",
      solution: P("ㄱ은 ㄴ과 ㄷ의 한가운데 점이므로 색칠한 부분은 반지름이 10cm인 사분원과 밑변과 높이가 10cm인 직각삼각형을 합한 것이다. 사분원의 넓이는 10×10×3×1/4=75cm², 삼각형의 넓이는 10×10÷2=50cm²이므로 75+50=125cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-4": {
      prompt: P("다음 도형은 정사각형의 네 꼭짓점을 각각 원의 중심으로 하여 원의 일부를 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3)") + fourArcs,
      answer: "73cm²",
      solution: P("정사각형의 한 변은 7+13=20cm이므로 넓이는 400cm²이다. 사분원은 반지름이 7cm인 것 2개, 13cm인 것 2개이므로 넓이의 합은 (7×7×2+13×13×2)×3×1/4=327cm²이다. 색칠한 부분의 넓이는 400−327=73cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-5": {
      prompt: P("다음 그림과 같이 중심이 같은 두 원에서 색칠한 부분과 넓이가 같은 원의 지름의 길이를 구하여라. (원주율:3.14)") + concentric,
      answer: "12cm",
      solution: P("색칠한 부분의 넓이는 10×10×3.14−8×8×3.14=113.04cm²이다. 넓이가 113.04cm²인 원의 반지름을 □라 하면 □×□×3.14=113.04에서 □×□=36이므로 □=6cm이다. 따라서 지름은 12cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-1": {
      prompt: P("반지름이 12cm인 반원을 다음 그림과 같이 점 ㄱ을 중심으로 30° 회전시켰을 때, 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + rotatedHalf,
      answer: "150.72cm²",
      solution: P("회전하기 전과 후의 반원이 겹치는 부분을 빼고 생각하면 색칠한 부분의 넓이는 반지름이 24cm이고 중심각이 30°인 부채꼴의 넓이와 같다. 따라서 24×24×3.14×30/360=150.72cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-4": {
      prompt: P("다음 도형은 반지름이 20cm인 원의 일부분 안에 지름이 20cm인 반원 2개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + quarterSemis,
      answer: "200cm²",
      solution: P("반원 하나의 넓이는 10×10×3÷2=150cm²이다. 두 반원이 겹치는 부분은 사분원(10×10×3×1/4=75cm²)에서 직각이등변삼각형(10×10÷2=50cm²)을 뺀 것의 2배이므로 (75−50)×2=50cm²이다. 색칠한 부분은 두 반원에서 겹친 부분을 각각 뺀 것이므로 150+150−50−50=200cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-1": {
      prompt: P("지름이 2cm인 원이 다음 그림과 같이 삼각형의 바깥쪽 둘레를 따라 움직였을 때, 원의 중심이 움직인 거리는 몇 cm인가? (원주율:3.14)") + triangleCircle,
      answer: "30.28cm",
      solution: P("원의 중심은 삼각형의 세 변과 같은 길이 8+6+10=24cm만큼 곧게 움직이고, 세 꼭짓점에서 합쳐 반지름이 1cm인 원의 둘레만큼 호를 그리며 움직인다. 따라서 24+1×2×3.14=30.28cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-2": {
      prompt: P("다음 그림은 한 변의 길이가 12cm인 정삼각형의 둘레를 반지름이 2cm인 원이 돌고 있는 것이다. 원이 정삼각형의 둘레를 한바퀴 돌았을 때, 원이 지나간 곳의 넓이를 구하여라. (원주율:3.1)") + triangleCircle2,
      answer: "193.6cm²",
      solution: P("원은 삼각형의 바깥쪽에 붙어서 돈다. 변을 따라 지나간 부분은 가로 12cm, 세로 4cm(원의 지름)인 직사각형 3개이므로 12×4×3=144cm²이다. 꼭짓점에서는 반지름이 4cm이고 중심각이 120°인 부채꼴 3개가 지나가고, 합치면 반지름이 4cm인 원이므로 4×4×3.1=49.6cm²이다. 따라서 144+49.6=193.6cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-4": {
      prompt: P("다음 그림과 같이 한 변의 길이가 10cm인 정사각형의 둘레를 따라 반지름이 3cm인 원이 돌고 있다. 원이 정사각형의 둘레를 한 바퀴 돌았을 때 원이 지나간 곳의 넓이와 정사각형의 넓이의 차를 구하여라. (원주율:3)") + squareCircle,
      answer: "248cm²",
      solution: P("원이 지나간 곳은 변을 따라 가로 10cm 세로 6cm인 직사각형 4개와 꼭짓점마다 반지름 6cm인 사분원 4개로 나뉜다. 넓이는 10×6×4+6×6×3=348cm²이다. 정사각형의 넓이는 100cm²이므로 차는 348−100=248cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-1": {
      prompt: P("오른쪽 그림에서 반지름이 8cm인 원과 직사각형 ㄱㄴㄷㄹ의 넓이가 같을 때, 색칠한 부분의 넓이는 몇 cm²인가? (원주율: 3)") + circleRect,
      answer: "144cm²",
      solution: P("원의 넓이는 8×8×3=192cm²이므로 직사각형의 넓이도 192cm²이다. 직사각형과 원이 겹친 부분은 사분원이고 넓이는 8×8×3×1/4=48cm²이다. 색칠한 부분은 직사각형에서 겹친 부분을 뺀 것이므로 192−48=144cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-3": {
      prompt: P("오른쪽 그림은 직각삼각형 ㄱㄴㄷ 안에 그릴 수 있는 가장 큰 원을 그린 것이다. 직각삼각형 ㄱㄴㄷ 안에 그린 원의 둘레는 몇 cm인지 구해 보아라. (원주율: 3.14)") + rightIncircle1,
      answer: "25.12cm",
      solution: P("직각삼각형의 넓이는 10×24÷2=120cm²이다. 원의 중심에서 세 변에 이르는 거리(원의 반지름)를 □라 하면 세 변을 밑변으로 하는 삼각형 3개의 넓이의 합이므로 (10+24+26)×□÷2=120에서 □=4cm이다. 따라서 원의 둘레는 4×2×3.14=25.12cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-4": {
      prompt: P("오른쪽 그림과 같이 삼각형과 원이 겹쳐져 있다. 겹쳐진 부분의 넓이는 삼각형 넓이의 1/6이고, 원 넓이의 3/11일 때, (삼각형의 넓이) : (원의 넓이)를 가장 작은 자연수의 비로 나타내어라. (원주율 : 3)").replace("1/6", `<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>`).replace("3/11", `<span class="math-fraction" role="img" aria-label="11분의 3"><span>3</span><span>11</span></span>`) + triCircleOverlap,
      answer: "18:11",
      solution: P("겹쳐진 부분의 넓이를 1로 보면 삼각형의 넓이는 6, 원의 넓이는 11/3이다. 따라서 (삼각형):(원)=6:11/3=18:11이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-1": {
      prompt: P("다음 그림에서 색칠한 부분의 넓이가 직사각형 넓이의 1/2일 때, 직사각형의 가로는 몇 cm인지 구하여라. (원주율:3.14)").replace("1/2", `<span class="math-fraction" role="img" aria-label="2분의 1"><span>1</span><span>2</span></span>`) + quarterRect,
      answer: "14.13cm",
      solution: P("색칠한 부분은 반지름이 9cm인 사분원이므로 넓이는 9×9×3.14×1/4=63.585cm²이다. 이것이 직사각형 넓이의 1/2이므로 직사각형의 넓이는 127.17cm²이다. 세로가 9cm이므로 가로는 127.17÷9=14.13cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-2": {
      prompt: P("가 도형은 반지름이 10cm인 원이고, 나 도형은 반지름이 30cm인 부채꼴이다. 가 도형과 나 도형을 다음 그림과 같이 겹쳐 놓을 때, 겹치지 않는 부분의 넓이가 같다. 부채꼴 나의 중심각의 크기는 몇 도인가? (원주율 : 3)") + circleSector,
      answer: "40°",
      solution: P("겹치지 않는 부분의 넓이가 같으므로 (가 전체의 넓이)=(나 전체의 넓이)이다. 가의 넓이는 10×10×3=300cm²이므로 30×30×3×□/360=300에서 □=40이다. 따라서 중심각은 40°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-4": {
      prompt: P("다음과 같이 원 ㉠과 원 ㉡이 겹쳐 있다. 겹친 부분의 넓이는 원 ㉠의 3/8이고, 원 ㉡의 2/3이며, 원 ㉠의 넓이가 64cm²라면 원 ㉡의 넓이는 몇 cm²인가? (단, 원주율 : 3.14)").replace("3/8", `<span class="math-fraction" role="img" aria-label="8분의 3"><span>3</span><span>8</span></span>`).replace("2/3", `<span class="math-fraction" role="img" aria-label="3분의 2"><span>2</span><span>3</span></span>`) + twoCircles,
      answer: "36cm²",
      solution: P("겹친 부분의 넓이는 64×3/8=24cm²이다. 이것이 원 ㉡의 2/3이므로 원 ㉡의 넓이는 24÷2/3=24×3/2=36cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-5": {
      prompt: P("다음 도형은 직각삼각형 안에 원을 꼭 맞게 그린 것이다. 직각삼각형 안에 그린 원의 원주는 몇 cm인지 구하여라. (원주율:3.14)") + rightIncircle2,
      answer: "12.56cm",
      solution: P("직각삼각형의 넓이는 6×8÷2=24cm²이다. 원의 반지름을 □라 하면 세 변을 밑변으로 하는 삼각형 3개의 넓이의 합이므로 (6+10+8)×□÷2=24에서 □=2cm이다. 따라서 원주는 2×2×3.14=12.56cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-6": {
      prompt: P("반지름이 30cm인 원의 1/4과 직각삼각형이 다음과 같이 겹쳐 있다. 색칠한 부분 가와 나의 넓이가 같다면 선분 ㄱㄴ의 길이는 몇 cm인가? (단, 원주율: 3.14)").replace("1/4", `<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>`) + quarterTriangle,
      answer: "17.1cm",
      solution: P("가와 나의 넓이가 같으므로 (사분원의 넓이)=(직각삼각형의 넓이)이다. 사분원의 넓이는 30×30×3.14×1/4=706.5cm²이므로 직각삼각형의 밑변은 706.5×2÷30=47.1cm이다. 따라서 선분 ㄱㄴ의 길이는 47.1−30=17.1cm이다."),
      resultContract: "single-value"
    }
  };

  const open = (id, contract, note) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: Boolean(note) });
  const hold = (id, readable, independent, handwriting, contract, reason) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: readable, verified: false, independent, handwriting, contract, reason: "확인 필요: " + reason + tag });
  const noWork = "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다.";
  const mismatch = "원문을 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 달라 잠금을 유지합니다.";
  const boxVsLine = "책의 필기 답 상자와 계산 줄이 서로 달라 최종 답을 확정하지 못했습니다.";
  const scribbled = "책의 필기가 겹치고 지저분해 최종 답을 판독하지 못했습니다.";
  const figureHidden = "도형의 인쇄 선·점 이름이 필기에 가려 원문 그림을 확정하지 못했습니다.";

  const items = [
    hold("6-2s-u5-e1-exploration", true, false, "unclear", "explanation", "설명을 쓰는 문항이라 정해진 답 형식이 없어 자동 확인 대상으로 삼지 않습니다."),
    open("6-2s-u5-e1-example-1", "single-value", " 전사 수정: 회전수의 합 단위를 번으로, 반지름 문장을 인쇄된 대로, 그림의 작은 바퀴를 왼쪽·큰 바퀴를 오른쪽으로 바로잡음."),
    hold("6-2s-u5-e1-example-2", false, false, "unclear", null, figureHidden),
    hold("6-2s-u5-e1-example-3", true, true, "mismatch", "ordered-pair", "책의 필기 계산과 독립 계산이 서로 달라 잠금을 유지합니다."),
    open("6-2s-u5-e1-mission-2", "single-value", " 인쇄된 연못 그림의 아이는 옮기지 않고 굴렁쇠와 막대만 남김."),
    hold("6-2s-u5-e1-mission-6", false, false, "unclear", null, "나선 모양 그림의 선과 필기가 겹치고 필기 답 상자가 서로 달라 확정하지 못했습니다."),
    hold("6-2s-u5-e2-exploration", false, false, "unclear", null, "빈칸과 필기 답 상자의 대응을 확정하지 못했습니다."),
    hold("6-2s-u5-e2-example-1", false, false, "unclear", null, noWork),
    hold("6-2s-u5-e2-example-2", false, false, "unclear", null, noWork),
    hold("6-2s-u5-e2-example-3", true, true, "unclear", "single-value", noWork),
    hold("6-2s-u5-e2-example-4", false, false, "unclear", null, noWork),
    open("6-2s-u5-e2-mission-2", "single-value", " 도형의 점선 호는 길이 표시로, 손으로 그린 선은 옮기지 않음."),
    open("6-2s-u5-e2-mission-6", "single-value", " 삼각형 각의 크기는 필기라 옮기지 않고 인쇄된 음영만 옮김."),
    hold("6-2s-u5-e3-exploration", false, false, "unclear", null, "도형 나의 그림이 복잡해 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e3-example-2", false, false, "unclear", null, "초승달 모양 도형의 인쇄 구조와 필기 표시가 겹쳐 확정하지 못했습니다."),
    hold("6-2s-u5-e3-example-3", true, true, "mismatch", "single-value", mismatch),
    hold("6-2s-u5-e3-example-4", false, false, "unclear", null, "도형이 복잡하고 필기가 겹쳐 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e3-mission-1", false, false, "unclear", null, scribbled),
    open("6-2s-u5-e3-mission-2", "single-value", " 사각형 꼭짓점 이름과 길이 표시는 인쇄된 대로, 가운데 별 모양의 선은 인쇄선으로 옮김."),
    open("6-2s-u5-e3-mission-3", "single-value", " 필기로 쓴 길이 50은 옮기지 않음."),
    open("6-2s-u5-e3-mission-4", "single-value", " 인쇄된 길이는 오른쪽 두 개만 옮기고 필기로 쓴 7, 13은 넣지 않음."),
    open("6-2s-u5-e3-mission-5", "single-value", " 구하는 것이 반지름이 아닌 지름임을 바로잡음."),
    hold("6-2s-u5-e3-mission-6", false, false, "unclear", null, "도형이 복잡하고 필기가 겹쳐 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-exploration", false, false, "unclear", null, "그림이 빗금에 덮여 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-example-1", false, true, "match", "single-value", "그림의 점 이름이 짙은 칸에 가려 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-example-2", true, true, "unclear", "single-value", boxVsLine),
    hold("6-2s-u5-e4-example-3", false, false, "unclear", null, scribbled),
    hold("6-2s-u5-e4-example-4", false, false, "unclear", null, scribbled),
    open("6-2s-u5-e4-mission-1", "single-value", " 필기로 쓴 24, 12는 옮기지 않고 인쇄된 12cm와 30°만 옮김."),
    hold("6-2s-u5-e4-mission-2", false, false, "unclear", null, "그림이 불분명하고 필기 답의 형태가 계산 줄과 달라 확정하지 못했습니다."),
    hold("6-2s-u5-e4-mission-3", false, false, "unclear", null, "필기 수와 색칠 부분이 모호해 확정하지 못했습니다."),
    open("6-2s-u5-e4-mission-4", "single-value"),
    hold("6-2s-u5-e4-mission-5", false, false, "unclear", null, "그림이 복잡하고 필기 답 상자가 둘이라 확정하지 못했습니다."),
    hold("6-2s-u5-e4-mission-6", false, false, "unclear", null, "그림이 복잡하고 필기 답 상자가 둘이라 확정하지 못했습니다."),
    hold("6-2s-u5-e5-exploration", true, true, "mismatch", "single-value", mismatch),
    hold("6-2s-u5-e5-example-1", true, true, "unclear", "single-value", boxVsLine),
    hold("6-2s-u5-e5-example-2", false, false, "unclear", null, scribbled),
    hold("6-2s-u5-e5-example-3", false, false, "unclear", null, noWork),
    open("6-2s-u5-e5-mission-1", "single-value", " 필기로 그은 중심선과 바깥 띠는 옮기지 않음."),
    open("6-2s-u5-e5-mission-2", "single-value", " 필기로 그은 바깥 띠와 숫자는 옮기지 않고 인쇄된 12cm, 2cm만 옮김."),
    hold("6-2s-u5-e5-mission-3", false, false, "unclear", null, "그림이 불분명해 원문 그림을 확정하지 못했습니다."),
    open("6-2s-u5-e5-mission-4", "single-value", " 손으로 그린 바깥 둘레선과 연장선은 옮기지 않음."),
    hold("6-2s-u5-e5-mission-5", false, false, "unclear", null, figureHidden),
    hold("6-2s-u5-e5-mission-6", false, false, "unclear", null, "책의 필기 답이 범위 형태로 여러 개 적혀 있어 확정하지 못했습니다."),
    hold("6-2s-u5-e6-exploration", false, false, "unclear", null, noWork),
    open("6-2s-u5-e6-example-1", "single-value", " 필기로 쓴 8, 24는 옮기지 않음."),
    hold("6-2s-u5-e6-example-2", true, true, "unclear", "single-value", noWork),
    open("6-2s-u5-e6-example-3", "single-value", " 필기로 쓴 10cm 표시 동그라미와 안쪽 선은 옮기지 않음."),
    open("6-2s-u5-e6-example-4", "single-value", " 필기 기호와 빗금은 옮기지 않음."),
    open("6-2s-u5-e6-mission-1", "single-value", " 필기 9와 곡선 표시는 옮기지 않음. 그림 안의 흰 글자는 9cm로 읽음."),
    open("6-2s-u5-e6-mission-2", "single-value", " 필기 빗금과 다는 옮기지 않음."),
    hold("6-2s-u5-e6-mission-3", false, false, "unclear", null, "접은 종이의 그림 구조를 확정하지 못했습니다."),
    open("6-2s-u5-e6-mission-4", "single-value"),
    open("6-2s-u5-e6-mission-5", "single-value", " 필기 안쪽 선은 옮기지 않음."),
    open("6-2s-u5-e6-mission-6", "single-value", " 필기 다와 30은 옮기지 않음. 필기 답의 7이 1처럼 꺾여 보여 확대해 읽음.")
  ];

  const integrityPatch = {};

  function apply() {
    if (items.length !== 55 || new Set(items.map(item => item.sourceItemId)).size !== 55) throw new Error("Sonnet U5 검수 묶음은 55개 문항이어야 합니다.");
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet U5 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet U5 잠금 상태 오류: ${review.sourceItemId}`);
      const original = originals[review.sourceItemId];
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...original, sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      }
      else if (root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId]) {
        // 잠긴 문항에 예전 저장 답이 남아 있으면 비워 답이 노출되지 않게 한다.
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = { ...root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId], answer: "", solution: "" };
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.verified ? true : Boolean(type.fixedOriginalRegistered);
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});
