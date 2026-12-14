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
    }
  };

  return { originals };
});
