// 2026-12-16: 6-2 심화 6단원(원기둥, 원뿔, 구) 확인학습 원문 1~64번 (교재 141~148쪽 스캔 = 인쇄 143~150쪽).
// 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다. 그림은 원본을 보고 SVG로 새로 그렸고 학생 필기는 넣지 않았다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};

  // ---------- 표기 도우미 ----------
  const ff = (nn, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${nn}"><span>${nn}</span><span>${d}</span></span>`;
  const mx = (w, nn, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${nn}"><span>${w}</span>${ff(nn, d)}</span>`;
  const n = v => String(Math.round(v * 10000) / 10000);
  const f = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };

  // ---------- 그림 도우미 ----------
  const S = "stroke:#222;stroke-width:1.4px";
  const S2 = "stroke:#222;stroke-width:1.8px";
  const DIM = "fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3";
  const DASH = "stroke:#222;stroke-width:1px;stroke-dasharray:3 3";
  const FL = "#ececec", FM = "#d2d2d2", FD = "#b4b4b4", FK = "#8e8e8e";
  const svg = (w, h, label, body, mw) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${mw || 340}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit">${t}</text>`;
  const line = (x1, y1, x2, y2, st) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="${st || S}"/>`;
  const dot = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r || 2.6}" style="fill:#222"/>`;
  const circ = (x, y, r, st) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="${st || "fill:none;" + S}"/>`;
  const ell = (x, y, a, b, st) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" style="${st || "fill:none;" + S}"/>`;
  const ellFront = (cx, cy, a, b, st) => `<path d="M${f(cx - a)} ${f(cy)}A${f(a)} ${f(b)} 0 0 0 ${f(cx + a)} ${f(cy)}" style="fill:none;${st || S}"/>`;
  const ellBack = (cx, cy, a, b, st) => `<path d="M${f(cx - a)} ${f(cy)}A${f(a)} ${f(b)} 0 0 1 ${f(cx + a)} ${f(cy)}" style="fill:none;${st || S}"/>`;
  const pth = (d, st) => `<path d="${d}" style="${st || "fill:none;" + S}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(p => f(p[0]) + "," + f(p[1])).join(" ")}" style="${st || "fill:none;" + S}"/>`;
  const pl = (pts, st) => `<polyline points="${pts.map(p => f(p[0]) + "," + f(p[1])).join(" ")}" style="${st || "fill:none;" + S}"/>`;
  // 직각 표시: 꼭짓점 (x,y)에서 가로 방향 sx, 세로 방향 sy(±1)
  const ra = (x, y, sx, sy, s) => { s = s || 7; return `<path d="M${f(x + sx * s)} ${f(y)}L${f(x + sx * s)} ${f(y + sy * s)}L${f(x)} ${f(y + sy * s)}" style="fill:none;stroke:#222;stroke-width:1px"/>`; };
  // 선분 (x1,y1)-(x2,y2)에 걸친 점선 치수 호. b>0이면 진행 방향의 왼쪽으로 부풀고, 라벨은 호 바깥에 둔다.
  function dim(x1, y1, x2, y2, b, label, gap) {
    gap = gap === undefined ? 5 : gap;
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, mx_ = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const cx = mx_ + nx * 2 * b, cy = my + ny * 2 * b, sg = b < 0 ? -1 : 1, ux = nx * sg, uy = ny * sg, px = mx_ + nx * b + ux * gap, py = my + ny * b + uy * gap;
    const anchor = ux > 0.5 ? "start" : ux < -0.5 ? "end" : "middle", ty = uy > 0.5 ? py + 11 : uy < -0.5 ? py - 2 : py + 4.5;
    return `<path d="M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}" style="${DIM}"/>` + (label ? T(px, ty, label, anchor) : "");
  }
  // 직선 치수선(양끝 짧은 눈금)
  function dimL(x1, y1, x2, y2, off, label) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * off, ny = dx / L * off;
    const ax = x1 + nx, ay = y1 + ny, bx = x2 + nx, by = y2 + ny;
    return line(ax, ay, bx, by, "stroke:#55524d;stroke-width:1px") + line(x1, y1, ax, ay, "stroke:#55524d;stroke-width:.8px;stroke-dasharray:2 2") + line(x2, y2, bx, by, "stroke:#55524d;stroke-width:.8px;stroke-dasharray:2 2")
      + (label ? T((ax + bx) / 2 + nx * 0.4, (ay + by) / 2 + ny * 0.4 + (ny > 0 ? 10 : -2), label) : "");
  }
  // 원기둥 겨냥도(옆면 불투명, 뒤쪽 아랫선 점선)
  const cyl = (cx, ty, a, b, H, o) => {
    o = o || {}; const by = ty + H;
    let s = pth(`M${f(cx - a)} ${f(ty)}L${f(cx - a)} ${f(by)}A${f(a)} ${f(b)} 0 0 0 ${f(cx + a)} ${f(by)}L${f(cx + a)} ${f(ty)}Z`, `fill:${o.fill || FL};${S}`);
    if (!o.noBack) s += ellBack(cx, by, a, b, DASH);
    return s + ell(cx, ty, a, b, `fill:${o.top || "#f7f7f7"};${S}`);
  };
  // 원뿔 겨냥도: 꼭짓점 (cx,ty), 밑면 중심 (cx,ty+H)
  const cone = (cx, ty, a, b, H, o) => {
    o = o || {}; const by = ty + H;
    return pth(`M${f(cx)} ${f(ty)}L${f(cx - a)} ${f(by)}A${f(a)} ${f(b)} 0 0 0 ${f(cx + a)} ${f(by)}Z`, `fill:${o.fill || FL};${S}`) + ellBack(cx, by, a, b, DASH);
  };
  // 부채꼴: 중심 (cx,cy), 반지름 r, 시작각·끝각(도, 화면 기준 시계 방향이 +, 0도는 오른쪽)
  const sector = (cx, cy, r, a0, a1, st) => {
    const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const A = p(a0), B = p(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 1 : 0;
    return pth(`M${f(cx)} ${f(cy)}L${f(A[0])} ${f(A[1])}A${f(r)} ${f(r)} 0 ${large} ${sweep} ${f(B[0])} ${f(B[1])}Z`, st || `fill:${FM};${S}`);
  };
  const add = (num, page, name, prompt, answer, solution, extra) => {
    P["6-2-u6-practice-" + num] = Object.assign({ unit: 6, number: num, page, name, prompt, answer, solution }, extra || {});
  };
  const pp = (text, fig) => `<p>${text}</p>${fig || ""}`;
  const HOLD = "원문 그림·정답을 더 확인해야 합니다.";

  // =============== 141쪽 (인쇄 143쪽) 1. 원기둥 1~8 ===============
  // 1
  (() => {
    const cx = 110, a = 88, b = 24, top = 34, H = 102, bot = top + H;
    let s = ell(cx, top, a, b, "fill:none;" + S2) + ell(cx, bot, a, b, "fill:none;" + S2);
    [[-1, 0], [-0.62, -1], [-0.33, 1], [0.34, 1], [0.56, -1], [1, 0]].forEach(([u, side]) => { const x = cx + a * u, dy = side * b * Math.sqrt(1 - u * u); s += line(x, top + dy, x, bot + dy, S2); });
    add(1, 141, "철사로 만든 원기둥 틀의 높이",
      pp("길이가 1.4m인 철사를 모두 사용하여 오른쪽과 같은 원기둥 모양을 만들었다. 한 밑면의 둘레가 46cm이면 높이는 몇 cm인가? (단, 철사를 이은 부분의 길이는 생각하지 않는다.)",
        svg(220, f(bot + b + 12), "철사로 만든 원기둥 모양의 틀: 위아래 둥근 철사 2개와 세로 철사 6개", s, 230)),
      "8 cm",
      "<p>1.4 m = 140 cm이고, 위·아래 밑면의 둘레에 쓴 철사는 46×2=92 (cm)입니다.</p><p>세로 철사의 길이의 합은 140−92=48 (cm)이고, 세로 철사는 6개이므로 높이는 48÷6=8 (cm)입니다.</p>");
  })();

  // 2
  add(2, 141, "원기둥의 전개도가 아닌 이유",
    pp("오른쪽 그림이 원기둥의 전개도가 아닌 이유를 써라.",
      svg(360, 305, "위아래에 원이 있고 가운데가 평행사변형인 그림", circ(95, 50, 50, `fill:${FL};${S}`) + poly([[25, 100], [338, 100], [278, 200], [25, 200]], `fill:${FL};${S}`) + circ(100, 250, 50, `fill:${FL};${S}`), 230)),
    "예시 답: 옆면이 직사각형이 아니라 평행사변형이기 때문입니다.",
    "<p>원기둥의 전개도에서 옆면은 가로가 밑면의 둘레와 같고 세로가 높이인 직사각형이어야 합니다.</p><p>그림의 옆면은 직사각형이 아니라 평행사변형이므로 원기둥의 전개도가 아닙니다.</p>");

  // 3
  add(3, 141, "조건을 모두 만족하는 원기둥의 밑면의 반지름과 높이",
    pp("주어진 조건을 모두 만족하는 원기둥의 밑면의 반지름과 높이는 각각 몇 cm인지 구하여라. (원주율: 3)")
    + `<div style="border:1px solid #222;padding:8px 14px;margin:8px 0;line-height:1.7"><div>• 원기둥의 높이는 밑면의 지름의 2배이다.</div><div>• 전개도에서 옆면의 둘레는 60cm이다.</div></div>`,
    "반지름 3 cm, 높이 12 cm",
    "<p>밑면의 지름을 □ cm라 하면 높이는 □×2 cm입니다. 옆면은 가로가 밑면의 둘레(3×□ cm), 세로가 높이(□×2 cm)인 직사각형입니다.</p><p>직사각형의 둘레는 (3×□+□×2)×2=60이므로 □×5=30, □=6입니다.</p><p>따라서 밑면의 지름이 6 cm이므로 반지름은 3 cm, 높이는 6×2=12 (cm)입니다.</p>");

  // 4
  (() => {
    const x0 = 62, y0 = 76, W = 316, h = W / 3;
    let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${f(W)}" style="fill:${FM};${S}"/>` + line(x0, y0 + h, x0 + W, y0 + h) + line(x0, y0 + 2 * h, x0 + W, y0 + 2 * h)
      + circ(x0 + 73, y0 + h / 2, h / 2 - 1, `fill:${FM};${S}`) + circ(x0 + 250, y0 + 2.5 * h, h / 2 - 1, `fill:${FM};${S}`)
      + pth(`M${x0} ${y0 - 4}Q${x0 + W / 2} ${y0 - 26} ${x0 + W} ${y0 - 4}`, DIM) + T(x0 + W / 2, y0 - 12, "60 cm");
    add(4, 141, "정사각형 안에 그린 전개도로 만든 원기둥의 높이",
      pp("정사각형 안에 오른쪽 그림과 같이 원기둥의 전개도를 그렸다. 그린 전개도로 만들어지는 원기둥의 높이는 몇 cm인가? (원주율: 3)",
        svg(440, f(y0 + W + 10), "한 변이 60 cm인 정사각형 안에 위쪽 왼쪽에 원, 아래쪽 오른쪽에 원, 가운데에 옆면을 그린 원기둥의 전개도", s, 250)),
      "20 cm",
      "<p>옆면의 가로는 정사각형의 한 변과 같은 60 cm이고, 이것이 밑면의 둘레입니다. 밑면의 지름은 60÷3=20 (cm)입니다.</p><p>정사각형의 세로 60 cm는 (밑면의 지름)+(높이)+(밑면의 지름)과 같으므로 높이는 60−20−20=20 (cm)입니다.</p>");
  })();

  // 5
  (() => {
    const x0 = 50, y0 = 45, W = 280, H = 245, hb = H * 16 / 43, hm = H * 11 / 43, r = W * 16 / 50.24 / 2;
    let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:#fff;${S}"/>`
      + `<rect x="${x0}" y="${f(y0 + hb)}" width="${W}" height="${f(hm)}" style="fill:${FM};${S}"/>`
      + circ(x0 + W / 2, y0 + hb / 2, r, `fill:${FM};${S}`) + circ(x0 + W / 2, y0 + H - hb / 2, r, `fill:${FM};${S}`)
      + pth(`M${x0 + W + 2} ${y0 + 2}Q${x0 + W + 56} ${y0 + H / 2} ${x0 + W + 2} ${y0 + H - 2}`, DIM) + T(x0 + W + 36, y0 + H / 2 + 5, "43 cm", "start", 15)
      + pth(`M${x0 + 2} ${y0 + H + 2}Q${x0 + W / 2} ${y0 + H + 42} ${x0 + W - 2} ${y0 + H + 2}`, DIM) + T(x0 + W / 2, y0 + H + 22, "50.24 cm", "middle", 15);
    add(5, 141, "전개도를 잘라내고 남은 종이의 넓이",
      pp("오른쪽 그림과 같이 직사각형 모양의 종이에 원기둥의 전개도를 그렸다. 전개도를 잘라내고 남은 종이의 넓이를 구하여라. (원주율: 3.14)",
        svg(470, f(y0 + H + 50), "가로 50.24 cm, 세로 43 cm인 직사각형 종이에 위쪽 원, 가운데 옆면, 아래쪽 원을 그린 원기둥의 전개도", s, 270)),
      "1205.76 cm²",
      "<p>옆면의 가로 50.24 cm는 밑면의 둘레이므로 지름은 50.24÷3.14=16 (cm), 반지름은 8 cm입니다. 종이의 세로 43 cm는 16+(높이)+16이므로 높이는 11 cm입니다.</p><p>종이 전체의 넓이는 50.24×43=2160.32 (cm²), 옆면의 넓이는 50.24×11=552.64 (cm²), 밑면 2개의 넓이는 8×8×3.14×2=401.92 (cm²)입니다.</p><p>남은 종이의 넓이는 2160.32−552.64−401.92=1205.76 (cm²)입니다.</p>");
  })();

  // 6
  (() => {
    const cx = 105, ty = 52, a = 72, b = 22, H = 150, y1 = 112, y2 = 146;
    let s = cyl(cx, ty, a, b, H, { fill: "#f2f2f2" }) + ellBack(cx, y1, a, b, DASH)
      + pth(`M${cx - a} ${y1}A${a} ${b} 0 0 0 ${cx + a} ${y1}L${cx + a} ${y2}A${a} ${b} 0 0 1 ${cx - a} ${y2}Z`, `fill:${FK};${S}`)
      + pth(`M${cx - a} ${y1}A${a} ${b} 0 0 1 ${cx + a} ${y1}`, `fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 3`)
      + line(cx, ty, cx + a, ty, "stroke:#222;stroke-width:1.2px") + dot(cx, ty) + T(cx + a - 6, ty - 8, "8 cm", "middle", 14)
      + dim(cx + a, y1, cx + a, y2, -15, "5 cm", 4);
    add(6, 141, "원기둥 가운데에 붙이는 색종이의 넓이",
      pp("오른쪽 그림과 같이 원기둥의 가운데에 폭이 5cm인 색종이를 겹치지 않게 붙이려고 한다. 필요한 색종이의 넓이를 구하여라. (원주율: 3.14)",
        svg(250, f(ty + H + b + 12), "밑면의 반지름이 8 cm인 원기둥의 가운데에 폭이 5 cm인 띠를 붙인 그림", s, 230)),
      "251.2 cm²",
      "<p>색종이는 가로가 밑면의 둘레, 세로가 폭 5 cm인 직사각형 모양입니다.</p><p>밑면의 둘레는 8×2×3.14=50.24 (cm)이므로 색종이의 넓이는 50.24×5=251.2 (cm²)입니다.</p>");
  })();

  // 7
  (() => {
    const x0 = 28, y0 = 124, W = 272, H = 130, r = 50;
    let s = circ(100, y0 - r + 2, r, `fill:${FL};${S}`) + `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:${FL};${S}"/>` + circ(252, y0 + H + r - 2, r, `fill:${FL};${S}`)
      + line(150, 40, 168, 34, "stroke:#222;stroke-width:1px") + T(172, 38, "한 밑면의 둘레", "start", 15) + T(172, 62, "31.4 cm", "start", 15)
      + pth(`M${x0 + W + 2} ${y0 + 2}Q${x0 + W + 40} ${y0 + H / 2} ${x0 + W + 2} ${y0 + H - 2}`, DIM) + T(x0 + W + 14, y0 + H / 2 + 5, "15 cm", "start", 15);
    add(7, 141, "롤러가 바닥을 모두 칠하려면 굴려야 하는 바퀴 수",
      pp("오른쪽 원기둥의 전개도를 접어 원기둥 모양의 롤러를 만들었다. 이 롤러에 물감을 묻혀 세로가 15cm이고 넓이가 7065cm²인 직사각형 모양의 바닥을 모두 칠하려고 한다. 롤러는 적어도 몇 바퀴 굴려야 하는가? (단, 롤러가 지나간 부분에는 모두 물감이 묻어 있고, 원주율은 3.14로 계산한다.)",
        svg(400, f(y0 + H + 2 * r), "한 밑면의 둘레가 31.4 cm이고 옆면의 세로가 15 cm인 원기둥의 전개도", s, 270)),
      "15바퀴",
      "<p>롤러가 한 바퀴 굴러서 칠하는 부분은 가로가 밑면의 둘레 31.4 cm, 세로가 15 cm인 직사각형입니다. 그 넓이는 31.4×15=471 (cm²)입니다.</p><p>바닥의 넓이가 7065 cm²이므로 7065÷471=15 (바퀴) 굴려야 합니다.</p>");
  })();

  // 8
  (() => {
    const a = 36, b = 11;
    let s = cyl(86, 70, a, b, 80) + dim(86 - a, 70, 86 - a, 150, 14, "8 cm", 4) + T(86, 176, "가", "middle", 15)
      + cyl(206, 30, a, b, 120) + dim(206 - a, 30, 206 - a, 150, 14, "12 cm", 4) + T(206, 176, "나", "middle", 15);
    add(8, 141, "두 원기둥에서 밑면의 둘레가 더 긴 것과 그 차",
      pp("오른쪽 그림과 같이 높이가 각각 8cm, 12cm인 원기둥 가, 나가 있다. 이 원기둥을 펼쳤을 때, 옆면의 넓이가 168cm²로 같다면 한 밑면의 둘레는 어느 것이 몇 cm 더 긴지 구하여라. (원주율: 3.14)",
        svg(280, 186, "높이가 8 cm인 원기둥 가와 높이가 12 cm인 원기둥 나", s, 260)),
      "가, 7 cm",
      "<p>원기둥의 옆면의 넓이는 (밑면의 둘레)×(높이)입니다.</p><p>가의 밑면의 둘레는 168÷8=21 (cm), 나의 밑면의 둘레는 168÷12=14 (cm)입니다.</p><p>따라서 가의 밑면의 둘레가 21−14=7 (cm) 더 깁니다.</p>");
  })();

  // 볼록 껍질·기둥 도우미 (밑면이 볼록 도형인 기둥을 위에서 아래로 겹쳐 그린다)
  const hullOf = pts => {
    const p = pts.slice().sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = []; p.forEach(q => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    const up = []; p.slice().reverse().forEach(q => { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); });
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };
  const ellPts = (cx, cy, a, b) => { const r = []; for (let k = 0; k < 72; k += 1) { const t = k * 5 * Math.PI / 180; r.push([cx + a * Math.cos(t), cy + b * Math.sin(t)]); } return r; };
  const prism = (hull, H, fill) => {
    let s = "";
    for (let t = H; t > 0; t -= 2) s += poly(hull.map(q => [q[0], q[1] + t]), `fill:${fill};stroke:${fill};stroke-width:1px`);
    const xs = hull.map(q => q[0]), L = hull[xs.indexOf(Math.min(...xs))], R = hull[xs.indexOf(Math.max(...xs))];
    s += poly(hull.map(q => [q[0], q[1] + H]), `fill:${fill};${S}`) + line(L[0], L[1], L[0], L[1] + H) + line(R[0], R[1], R[0], R[1] + H);
    return s;
  };
  // 묶음(원기둥을 cols×rows로 맞닿게 붙임): x1 = 첫 열 중심, cy = 첫 행 윗면 중심
  const bundle = (cols, rows, a, b, H, x1, cy, fill) => {
    const xs = []; for (let i = 0; i < cols; i += 1) xs.push(x1 + 2 * a * i);
    const yf = cy + 2 * b * (rows - 1), xn = xs[cols - 1];
    let d = `M${f(x1 - a)} ${f(yf)}L${f(x1 - a)} ${f(yf + H)}`;
    xs.forEach(x => { d += `A${f(a)} ${f(b)} 0 0 0 ${f(x + a)} ${f(yf + H)}`; });
    d += `L${f(xn + a)} ${f(cy)}Z`;
    let s = pth(d, `fill:${fill || FD};${S}`) + `<rect x="${f(x1 - a)}" y="${f(cy)}" width="${f(2 * a * cols)}" height="${f(yf - cy)}" style="fill:${fill || FD};stroke:none"/>`;
    s += line(x1 - a, cy, x1 - a, yf + H, S) + line(xn + a, cy, xn + a, yf + H, S);
    for (let j = 0; j < rows; j += 1) xs.forEach(x => { s += ell(x, cy + 2 * b * j, a, b, `fill:#f2f2f2;${S}`); });
    return { s, xs, yf, xn };
  };

  // =============== 142쪽 (인쇄 144쪽) 9~16 ===============
  // 9
  (() => {
    const xl = 40, xr = 230, R = 32, e = 11, cy = 70;
    let s = `<path d="M${xr} ${cy - R}L${xl} ${cy - R}A${e} ${R} 0 0 0 ${xl} ${cy + R}L${xr} ${cy + R}Z" style="fill:${FD};${S}"/>` + ell(xr, cy, e, R, `fill:#f4f4f4;${S}`)
      + pth(`M${xl} ${cy}L${xl - 28} ${cy}L${xl - 28} ${cy + R + 34}L${xl + 50} ${cy + R + 34}L${xl + 50} ${cy + R + 50}`, "fill:none;stroke:#222;stroke-width:3px;stroke-linejoin:round")
      + `<rect x="${xl + 41}" y="${cy + R + 50}" width="18" height="44" rx="5" style="fill:#666;${S}"/>`
      + line(xr, cy, xr, cy - R, "stroke:#222;stroke-width:1.2px") + dot(xr, cy, 2.4) + T(xr + 8, cy - R - 10, "3 cm", "start", 14)
      + dim(xl, cy - R, xr, cy - R, -16, "18 cm", 3);
    add(9, 142, "롤러가 지나간 벽의 넓이",
      pp("오른쪽과 같은 원기둥 모양의 롤러가 있다. 이 롤러에 페인트를 묻혀 벽에 대고 한 방향으로 7바퀴 굴렸다. 페인트가 묻은 벽의 넓이를 구하여라. (원주율: 3)",
        svg(280, f(cy + R + 100), "길이가 18 cm이고 끝면의 반지름이 3 cm인 원기둥 모양의 롤러", s, 290)),
      "2268 cm²",
      "<p>롤러가 한 바퀴 굴러 지나가는 벽은 가로가 롤러의 밑면의 둘레, 세로가 롤러의 길이 18 cm인 직사각형입니다.</p><p>밑면의 둘레는 3×2×3=18 (cm)이므로 한 바퀴에 18×18=324 (cm²)를 칠합니다.</p><p>7바퀴 굴렸으므로 페인트가 묻은 벽의 넓이는 324×7=2268 (cm²)입니다.</p>");
  })();

  // 10
  (() => {
    const a = 44, b = 16, H = 150, x1 = 66, cy = 40;
    const bd = bundle(2, 2, a, b, H, x1, cy, FD);
    const xe = x1 + 2 * a + a;
    let s = bd.s;
    // 위에서 본 1/4 표시와 반지름
    s += line(x1 + 2 * a, cy, x1 + 2 * a + a, cy, "stroke:#222;stroke-width:1.2px") + dot(x1 + 2 * a, cy, 2.4) + T(xe + 6, cy - 10, "5 cm", "start", 14)
      + dim(xe, cy + 2 * b, xe, cy + 2 * b + H, -16, "12 cm", 4);
    add(10, 142, "원기둥 4개를 맞닿게 붙여 옆면을 감싼 포장지의 넓이",
      pp("밑면의 반지름이 5cm이고 높이가 12cm인 원기둥 4개가 있다. 이 원기둥 4개를 오른쪽 그림과 같이 맞닿게 붙여서 옆면을 포장지로 감싸서 붙이려고 한다. 필요한 포장지의 넓이는 몇 cm²인가? (단, 겹쳐서 붙이는 부분은 생각하지 않으며, 원주율은 3.1로 계산한다.)",
        svg(270, f(cy + 2 * b + H + b + 8), "밑면의 반지름이 5 cm이고 높이가 12 cm인 원기둥 4개를 두 개씩 두 줄로 맞닿게 붙인 그림", s, 260)),
      "852 cm²",
      "<p>포장지는 4개의 밑면 둘레를 한 바퀴 감싸는 길이에 높이 12 cm를 곱한 넓이입니다.</p><p>둘레는 곡선 부분 5×2×3.1=31 (cm)와 직선 부분 5×2×4=40 (cm)을 더한 71 cm입니다.</p><p>따라서 필요한 포장지의 넓이는 71×12=852 (cm²)입니다.</p>");
  })();

  // 11
  (() => {
    const A = [120, 96], Pn = [76, 142], Q = [206, 108], dy = 112;
    let s = poly([A, Pn, [Pn[0], Pn[1] + dy], [A[0], A[1] + dy]], `fill:${FM};${S}`);
    s += pth(`M${Pn[0]} ${Pn[1]}Q150 156 ${Q[0]} ${Q[1]}L${Q[0]} ${Q[1] + dy}Q150 ${156 + dy} ${Pn[0]} ${Pn[1] + dy}Z`, `fill:${FD};${S}`);
    s += pth(`M${A[0]} ${A[1]}L${Q[0]} ${Q[1]}`, S) + pth(`M${A[0]} ${A[1]}L${Pn[0]} ${Pn[1]}Q150 156 ${Q[0]} ${Q[1]}Z`, `fill:#f2f2f2;${S}`) + dot(A[0], A[1], 2.4)
      + pth(`M${A[0]} ${A[1] + dy}L${Q[0]} ${Q[1] + dy}`, DASH) + line(A[0], A[1], A[0], A[1] + dy, DASH)
      + ra(A[0], A[1], 1, 1, 8)
      + dim(A[0], A[1], Pn[0], Pn[1], -10, "8 cm", 3) + dim(A[0], A[1], Q[0], Q[1], 9, "8 cm", 3) + dim(Q[0], Q[1], Q[0], Q[1] + dy, -14, "11 cm", 4);
    s += T(278, 178, "→", "middle", 26);
    const o = 0; // 전개도 좌표
    const X = v => v + o;
    let n1 = pth(`M${X(458)} 20A82 82 0 0 0 ${X(376)} 102L${X(376)} 215A82 82 0 0 0 ${X(458)} 297L${X(458)} 215L${X(660)} 215L${X(660)} 102L${X(458)} 102Z`, `fill:${FL};${S}`)
      + line(X(458), 20, X(458), 297) + line(X(376), 102, X(458), 102, DASH) + line(X(376), 215, X(458), 215, DASH) + line(X(538), 102, X(538), 215, DASH)
      + ra(X(458), 102, -1, -1, 13) + ra(X(458), 215, -1, 1, 13)
      + dim(X(376), 102, X(458), 102, 8, "8 cm", 3) + dim(X(458), 215, X(458), 297, -9, "8 cm", 3);
    // 전개도를 줄여서(0.8배) 오른쪽에 배치
    s += `<g transform="translate(0 6) scale(.8)">${n1}</g>`;
    add(11, 142, "원기둥을 4분의 1로 자른 입체도형의 전개도의 넓이",
      pp(`다음은 원기둥을 ${ff(1, 4)}로 자른 입체도형과 입체도형의 전개도이다. 전개도의 넓이는 몇 cm²인지 구하여라. (원주율: 3)`,
        svg(540, 256, "밑면이 반지름 8 cm인 사분원이고 높이가 11 cm인 입체도형과 그 전개도", s, 470)),
      "404 cm²",
      "<p>전개도는 밑면 2개(반지름 8 cm인 원의 4분의 1)와 옆면으로 이루어져 있습니다.</p><p>밑면 2개의 넓이는 8×8×3×¼×2=96 (cm²)입니다. 옆면은 직사각형 두 개(8×11=88 (cm²)씩)와 굽은 면(가로 8×2×3×¼=12 (cm), 세로 11 cm)이므로 88×2+12×11=308 (cm²)입니다.</p><p>따라서 전개도의 넓이는 96+308=404 (cm²)입니다.</p>");
  })();

  // 12
  (() => {
    const a = 38, b = 22, H = 110, cx = 230, cy = 60, ctr = [[-1.0, 0], [-0.5, -0.866], [0.5, -0.866], [1.0, 0], [0.5, 0.866], [-0.5, 0.866]].map(([u, v]) => [cx + 2 * a * u, cy + 2 * b * v]);
    let pts = []; ctr.forEach(c => { pts = pts.concat(ellPts(c[0], c[1], a, b)); });
    const hull = hullOf(pts);
    let s = prism(hull, H, "#dedede");
    // 겹쳐진 부분(폭 1.5cm 띠)
    const yMax = x => { let m = -1e9; for (let i = 0; i < hull.length; i += 1) { const A = hull[i], B = hull[(i + 1) % hull.length]; if ((A[0] - x) * (B[0] - x) <= 0 && A[0] !== B[0]) { const y = A[1] + (B[1] - A[1]) * (x - A[0]) / (B[0] - A[0]); if (y > m) m = y; } } return m; };
    const w = 1.5 * a / 3, sx = cx + 2 * a - 10, ys = yMax(sx + w / 2);
    s += `<rect x="${f(sx)}" y="${f(ys - 2)}" width="${f(w)}" height="${H + 2}" style="fill:${FK};stroke:#222;stroke-width:1px"/>`;
    s += poly(hull, `fill:#f2f2f2;${S}`) + ctr.map(c => ell(c[0], c[1], a, b, `fill:#fafafa;${S}`)).join("");
    s += line(cx, cy - 2 * b * 0.866 - b, cx, cy + 2 * b * 0.866 + b, "stroke:#222;stroke-width:1px");
    s += dim(sx, ys + H, sx + w, ys + H, 8, "1.5 cm", 2);
    add(12, 142, "원기둥 모양의 캔 6개를 두른 포장지의 넓이",
      pp("밑면의 반지름이 3cm이고 높이가 11cm인 원기둥 모양의 캔 6개를 오른쪽 그림과 같이 옆면을 포장지로 두르려고 한다. 겹쳐진 부분의 폭이 1.5cm일 때 필요한 포장지의 넓이는 몇 cm²인지 구하여라. (원주율: 3.14)",
        svg(460, f(cy + 2 * b * 0.866 + b + H + 40), "원기둥 모양의 캔 6개를 둥글게 맞닿게 놓고 옆면을 포장지로 두른 그림. 겹쳐진 부분의 폭이 1.5 cm", s, 340)),
      "619.74 cm²",
      "<p>캔 6개를 둘러싸는 둘레는 직선 부분 3×2×6=36 (cm)와 곡선 부분(밑면의 둘레) 3×2×3.14=18.84 (cm)를 더한 54.84 cm입니다.</p><p>겹쳐진 부분의 폭 1.5 cm를 더하면 포장지의 가로는 54.84+1.5=56.34 (cm)이고 세로는 11 cm입니다.</p><p>필요한 포장지의 넓이는 56.34×11=619.74 (cm²)입니다.</p>");
  })();

  // 13
  (() => {
    const xl = 80, xr = 410, cy = 134, rx = 22, ry = 62;
    let s = `<path d="M${xl} ${cy - ry}L${xr} ${cy - ry}A${rx} ${ry} 0 0 1 ${xr} ${cy + ry}L${xl} ${cy + ry}Z" style="fill:${FD};${S}"/>` + ell(xl, cy, rx, ry, `fill:#f4f4f4;${S}`)
      + line(xl, cy, xl, cy + ry, "stroke:#222;stroke-width:1.2px") + dot(xl, cy, 2.4) + line(xl - 4, cy + ry - 4, xl - 22, cy + ry + 22, "stroke:#222;stroke-width:1px") + T(xl - 24, cy + ry + 38, "3 cm", "middle", 15)
      + dim(xl, cy - ry, xr, cy - ry, -16, "15 cm", 3);
    add(13, 142, "나무 도막이 바닥을 지나간 자리의 넓이",
      pp(`다음 그림과 같은 원기둥 모양의 나무 도막이 있다. 이 나무 도막을 바닥에 4바퀴 반 굴렸을 때, 나무 도막이 바닥을 지나간 자리의 넓이는 몇 cm²인가? (원주율: ${mx(3, 1, 7)})`,
        svg(470, 250, "길이가 15 cm이고 밑면의 반지름이 3 cm인 원기둥 모양의 나무 도막", s, 330)),
      `${ff(8910, 7)} cm² (= ${mx(1272, 6, 7)} cm²)`,
      `<p>나무 도막이 한 바퀴 굴러 지나간 자리는 가로가 밑면의 둘레, 세로가 길이 15 cm인 직사각형입니다.</p><p>밑면의 둘레는 3×2×${ff(22, 7)}=${ff(132, 7)} (cm)이므로 한 바퀴에 ${ff(132, 7)}×15=${ff(1980, 7)} (cm²)입니다.</p><p>4바퀴 반은 4.5바퀴이므로 ${ff(1980, 7)}×4.5=${ff(8910, 7)} (cm²)입니다.</p>`);
  })();

  // 14
  (() => {
    const cx = 100, top = 40, a = 54, eb = 15, hp = 216, N = 3, bot = top + hp;
    let s = pth(`M${cx - a} ${top}L${cx - a} ${bot}A${a} ${eb} 0 0 0 ${cx + a} ${bot}L${cx + a} ${top}Z`, `fill:${FL};${S}`) + ellBack(cx, bot, a, eb, DASH) + ell(cx, top, a, eb, `fill:#f7f7f7;${S}`);
    const steps = 72 * N, pts = [];
    for (let i = 0; i <= steps; i += 1) { const p = i / steps * 2 * Math.PI * N; pts.push([cx - a * Math.cos(p), top + hp * i / steps + eb * Math.sin(p), Math.sin(p) >= -1e-9]); }
    let run = [pts[0]], cur = pts[1][2];
    const flush = fr => { if (run.length > 1) s += `<polyline points="${run.map(q => f(q[0]) + "," + f(q[1])).join(" ")}" style="fill:none;stroke:#222;stroke-width:${fr ? 2 : 1.1}px;${fr ? "" : "stroke-dasharray:3 3;"}"/>`; };
    for (let i = 1; i < pts.length; i += 1) { if (pts[i][2] !== cur && i < pts.length - 1) { run.push(pts[i]); flush(cur); run = [pts[i]]; cur = pts[i][2]; } else run.push(pts[i]); }
    flush(cur);
    s += T(cx - a - 6, top + 4, "ㄱ", "end", 14) + T(cx - a - 6, bot + 4, "ㄴ", "end", 14) + dim(cx + a, top, cx + a, bot, -22, "60 cm", 4);
    // 정답 그림: 전개도와 철사가 지나간 자리
    const k = 1.35, W = 94.2 * k, Hh = 60 * k, rr = 15 * k, ox = 24, oy = 16 + rr * 2;
    let v = circ(ox + W * 0.5, oy - rr, rr, `fill:${FM};${S}`) + `<rect x="${ox}" y="${oy}" width="${f(W)}" height="${f(Hh)}" style="fill:${FL};${S}"/>` + circ(ox + W * 0.5, oy + Hh + rr, rr, `fill:${FM};${S}`);
    for (let j = 0; j < 3; j += 1) v += line(ox, oy + Hh * j / 3, ox + W, oy + Hh * (j + 1) / 3, "stroke:#1d4ed8;stroke-width:2.4px");
    for (let j = 1; j < 3; j += 1) v += dot(ox, oy + Hh * j / 3, 2.4) + dot(ox + W, oy + Hh * j / 3, 2.4);
    v += dot(ox, oy, 2.4) + dot(ox + W, oy + Hh, 2.4) + T(ox - 6, oy + 4, "ㄱ", "end", 13) + T(ox + W + 6, oy + Hh + 4, "ㄴ", "start", 13)
      + dim(ox, oy + Hh, ox + W, oy + Hh, 12, "94.2 cm", 3) + dim(ox + W, oy, ox + W, oy + Hh, -14, "60 cm", 4);
    add(14, 142, "원기둥에 감은 철사가 지나간 자리를 전개도에 나타내기",
      pp("오른쪽 그림과 같이 밑면의 반지름이 15cm, 높이가 60cm인 원기둥에 일정한 간격으로 철사를 팽팽하게 3바퀴 감았다. 이 원기둥의 전개도를 그리고 철사가 지나간 자리를 전개도에 나타내어라.",
        svg(220, f(bot + eb + 14), "밑면의 반지름이 15 cm, 높이가 60 cm인 원기둥에 철사를 3바퀴 감은 그림", s, 220)),
      "전개도 옆면의 직사각형(가로 94.2 cm, 세로 60 cm)에 위에서 아래로 내려가는 평행한 선분 3개를 그린다. (그림 참조)",
      "<p>원기둥의 전개도에서 옆면은 가로가 밑면의 둘레 15×2×3.14=94.2 (cm), 세로가 높이 60 cm인 직사각형이고, 위·아래에 밑면인 원이 하나씩 붙습니다.</p><p>철사를 일정한 간격으로 3바퀴 감았으므로 한 바퀴에 60÷3=20 (cm)씩 내려갑니다. 한 바퀴는 옆면의 가로 전체를 지나므로 왼쪽 위 꼭짓점에서 오른쪽으로 20 cm 내려가는 선분을 그리고, 이어서 같은 모양의 선분 2개를 이어 그립니다.</p><p>따라서 옆면에 서로 평행한 선분 3개를 이어서 그린 모양이 됩니다.</p>",
      { answerVisual: svg(330, f(oy + Hh + 2 * rr + 26), "옆면의 직사각형에 평행한 선분 3개가 그려진 원기둥의 전개도", v, 340) });
  })();

  // 15
  (() => {
    const x0 = 35, y0 = 178, W = 337, Hh = 120, ax = 195, ay = 95, r = 83, rad = Math.PI / 180;
    const sx = t => ax + r * Math.cos(t * rad), sy = t => ay + r * Math.sin(t * rad);
    const ay2 = y0 + Hh + (y0 - ay);
    const up = `M${ax} ${ay}L${ax} ${ay + r}A${r} ${r} 0 0 0 ${f(sx(-60))} ${f(sy(-60))}Z`;
    const dn = `M${ax} ${ay2}L${ax} ${ay2 - r}A${r} ${r} 0 0 1 ${f(sx(-60))} ${f(ay2 + (ay - sy(-60)))}Z`;
    let s = pth(up, `fill:${FL};${S}`) + pth(dn, `fill:${FL};${S}`) + `<rect x="${x0}" y="${y0}" width="${W}" height="${Hh}" style="fill:#fff;${S}"/>`
      + line(115, y0, 115, y0 + Hh, DASH) + line(72, y0 + Hh - 5, 72, y0 + Hh + 5) + line(78, y0 + Hh - 5, 78, y0 + Hh + 5) + line(152, y0 + Hh - 5, 152, y0 + Hh + 5) + line(158, y0 + Hh - 5, 158, y0 + Hh + 5)
      + dim(x0, y0, ax, y0, -14, "10cm", 3) + dim(ax, y0, ax, y0 + Hh, -16, "8cm", 4)
      + pth(`M${ax} ${ay + 22}A22 22 0 0 0 ${f(ax + 11)} ${f(ay - 19)}`, "fill:none;stroke:#222;stroke-width:1px") + line(ax + 22, ay + 16, 292, ay + 16, "stroke:#222;stroke-width:1px") + T(322, ay + 21, "150°", "middle", 15)
      + pth(`M${ax} ${ay2 - 22}A22 22 0 0 1 ${f(ax + 11)} ${f(ay2 + 19)}`, "fill:none;stroke:#222;stroke-width:1px") + line(ax + 22, ay2 - 16, 292, ay2 - 16, "stroke:#222;stroke-width:1px") + T(322, ay2 - 11, "150°", "middle", 15);
    add(15, 142, "전개도 둘레의 길이",
      pp("오른쪽 그림은 어느 입체도형의 전개도이다. 이 전개도 둘레의 길이는 몇 cm인가? (원주율: 3.14)",
        svg(380, f(ay2 + 16), "가로 10 cm와 높이 8 cm인 직사각형의 위와 아래에 중심각이 150°인 부채꼴이 하나씩 붙은 전개도", s, 300)),
      `${ff(325, 3)} cm (= ${mx(108, 1, 3)} cm)`,
      `<p>이 입체도형은 밑면이 중심각 150°인 부채꼴인 기둥입니다. 전개도에서 직사각형의 왼쪽 10 cm는 부채꼴의 반지름 두 개를 합한 길이이므로 부채꼴의 반지름은 5 cm입니다.</p><p>부채꼴의 호의 길이는 5×2×3.14×${ff(150, 360)}=${ff(157, 12)} (cm)이고, 이것이 직사각형 오른쪽 부분의 가로입니다.</p><p>전개도의 둘레는 직사각형의 둘레와 부채꼴 2개의 둘레를 더한 것입니다. 직사각형의 둘레는 (10+${ff(157, 12)})×2+8×2이고 부채꼴 하나의 둘레는 5+5+${ff(157, 12)}이므로 모두 (10+${ff(157, 12)})×4+16=${ff(325, 3)} (cm)입니다.</p>`);
  })();

  // 16
  (() => {
    const a = 24, b = 8, H = 50;
    const g1 = bundle(6, 1, a, b, H, 40, 40, FD), g2 = bundle(3, 2, a, b, H, 40, 40, FD);
    let s = g1.s + line(g1.xs[3], 40, g1.xs[3] + a, 40, "stroke:#222;stroke-width:1.2px") + dot(g1.xs[3], 40, 2.2) + T(g1.xs[3] + a / 2, 31, "3 cm", "middle", 12)
      + dim(g1.xn + a, 40, g1.xn + a, 40 + H, -14, "12 cm", 3) + T((40 - a + g1.xn + a) / 2, 40 + H + b + 24, "가 방법", "middle", 14);
    const ox = 360;
    s += `<g transform="translate(${ox} 0)">` + g2.s + line(g2.xs[2], 40, g2.xs[2] + a, 40, "stroke:#222;stroke-width:1.2px") + dot(g2.xs[2], 40, 2.2) + T(g2.xs[2] + a / 2 + 4, 31, "3 cm", "start", 12)
      + dim(g2.xn + a, 40 + 2 * b, g2.xn + a, 40 + 2 * b + H, -14, "12 cm", 3) + T((40 - a + g2.xn + a) / 2, 40 + 2 * b + H + b + 24, "나 방법", "middle", 14) + `</g>`;
    add(16, 142, "두 가지 방법으로 감싼 포장지의 넓이의 차",
      pp("밑면의 반지름이 3cm이고 높이가 12cm인 원기둥 6개가 있다. 이 원기둥 6개를 다음 그림과 같이 맞닿게 붙여서 가 방법과 나 방법으로 각각 옆면을 포장지로 감싸서 붙이려고 한다. 가 방법으로 감쌀 때와 나 방법으로 감쌀 때 필요한 포장지의 넓이의 차를 구하여라. (단, 겹쳐서 붙이는 부분은 생각하지 않으며, 원주율은 3.14로 계산한다.)",
        svg(640, f(40 + 2 * b + H + b + 36), "원기둥 6개를 한 줄로 붙인 가 방법과 두 줄 세 칸으로 붙인 나 방법", s, 560)),
      "288 cm²",
      "<p>가 방법의 둘레는 직선 부분 3×2×5×2=60 (cm)와 곡선 부분 3×2×3.14=18.84 (cm)를 더한 78.84 cm이므로 포장지의 넓이는 78.84×12=946.08 (cm²)입니다.</p><p>나 방법의 둘레는 직선 부분 (3×2×2)×2+(3×2)×2=36 (cm)와 곡선 부분 18.84 cm를 더한 54.84 cm이므로 포장지의 넓이는 54.84×12=658.08 (cm²)입니다.</p><p>두 포장지의 넓이의 차는 946.08−658.08=288 (cm²)입니다.</p>");
  })();

  // =============== 143쪽 (인쇄 145쪽) 2. 원뿔 17~24 ===============
  // 17
  (() => {
    const ax = 186, ay = 46, cx = 192, cy = 290, a = 122, b = 22, W = "stroke:#222;stroke-width:2.6px";
    let s = ell(cx, cy, a, b, "fill:none;" + W)
      + line(ax, ay, cx - a, cy - 2, W) + line(ax, ay, cx - 32, cy + b - 1, W) + line(ax, ay, cx + 30, cy - b + 2, W) + line(ax, ay, cx + a, cy - 2, W)
      + line(cx, cy, cx + a, cy, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + dot(cx, cy, 2.6)
      + T(ax + 14, ay - 4, "ㄱ", "start", 16) + T(cx - a - 22, cy + 8, "ㄴ", "middle", 16) + T(cx - 32, cy + b + 22, "ㄷ", "middle", 16) + T(cx + 46, cy - b - 4, "ㅁ", "middle", 16) + T(cx + a + 20, cy - 2, "ㄹ", "middle", 16)
      + line(cx + 80, cy + 8, cx + 96, cy + 34, "stroke:#222;stroke-width:1px") + T(cx + 98, cy + 52, "5 cm", "start", 15);
    add(17, 143, "철사로 만든 원뿔 모양의 모선의 길이",
      pp("철사 75cm를 겹치지 않게 모두 사용하여 오른쪽과 같은 원뿔 모양을 만들었다. 선분 ㄱㄷ의 길이는 몇 cm인지 구하여라. (원주율: 3.1)",
        svg(380, 372, "철사로 밑면의 원과 꼭짓점 ㄱ에서 밑면의 점 ㄴ, ㄷ, ㅁ, ㄹ까지 이은 모선 4개로 만든 원뿔 모양. 밑면의 반지름은 5 cm", s, 280)),
      "11 cm",
      "<p>밑면의 둘레에 쓴 철사의 길이는 5×2×3.1=31 (cm)입니다.</p><p>모선은 선분 ㄱㄴ, ㄱㄷ, ㄱㅁ, ㄱㄹ로 4개이고 길이가 모두 같습니다. 모선에 쓴 철사의 길이는 75−31=44 (cm)이므로 선분 ㄱㄷ의 길이는 44÷4=11 (cm)입니다.</p>");
  })();

  // 18
  (() => {
    const cx = 175, ay = 36, by = 160, a = 112, b = 26;
    let s = cone(cx, ay, a, b, by - ay, { fill: FM }) + line(cx, ay, cx, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + ra(cx, by, 1, -1, 8)
      + line(cx, by, cx + a, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + dot(cx, by, 2.2)
      + T(70, 44, "8 cm", "middle", 16) + pth(`M96 50Q125 70 ${cx - 5} 100`, "fill:none;stroke:#222;stroke-width:1px")
      + dim(cx, ay, cx + a, by, -16, "10 cm", 4)
      + T(cx + 60, by + b + 38, "6 cm", "middle", 16) + pth(`M${cx + 60} ${by + b + 24}Q${cx + 60} ${by + b + 6} ${cx + 40} ${by + 6}`, "fill:none;stroke:#222;stroke-width:1px");
    add(18, 143, "원뿔의 모선의 길이와 모선의 수",
      pp("오른쪽 원뿔에서 모선은 몇 cm이고, 모선의 수는 몇 개인가?",
        svg(360, 244, "높이가 8 cm, 모선이 10 cm, 밑면의 반지름이 6 cm인 원뿔", s, 290)),
      "모선의 길이 10 cm, 모선의 수는 셀 수 없이 많다.",
      "<p>원뿔의 꼭짓점과 밑면의 둘레 위의 한 점을 이은 선분을 모선이라고 합니다. 그림에서 모선의 길이는 10 cm입니다.</p><p>밑면의 둘레 위의 점은 셀 수 없이 많으므로 모선의 수도 셀 수 없이 많습니다.</p>");
  })();

  // 19
  (() => {
    const cx = 160, ay = 20, by = 190, a = 120, b = 28;
    let s = cone(cx, ay, a, b, by - ay, { fill: FM }) + line(cx, ay, cx, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + ra(cx, by, 1, -1, 9)
      + line(cx, by, cx + a, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + dot(cx, by, 2.6)
      + T(cx + a + 30, by + b + 26, "16 cm", "middle", 16) + pth(`M${cx + a + 6} ${by + b + 14}Q${cx + a - 14} ${by + b + 4} ${cx + a - 26} ${by + b - 4}`, "fill:none;stroke:#222;stroke-width:1px");
    add(19, 143, "원뿔의 높이와 모선의 길이의 차",
      pp("오른쪽 원뿔을 앞에서 본 모양의 넓이는 480cm²이고, 둘레는 100cm이다. 이 원뿔의 높이와 모선의 길이의 차를 구하여라.",
        svg(340, 262, "밑면의 반지름이 16 cm인 원뿔", s, 290)),
      "4 cm",
      "<p>밑면의 반지름이 16 cm이므로 지름은 32 cm입니다. 앞에서 본 모양은 밑변이 32 cm인 이등변삼각형입니다.</p><p>삼각형의 넓이가 480 cm²이므로 높이는 480×2÷32=30 (cm)입니다. 둘레가 100 cm이므로 모선의 길이는 (100−32)÷2=34 (cm)입니다.</p><p>따라서 높이와 모선의 길이의 차는 34−30=4 (cm)입니다.</p>");
  })();

  // 20
  (() => {
    const A = [205, 38], R = 158, k = Math.PI / 180, a0 = 14.6, a1 = 165.4;
    const P = t => [A[0] + R * Math.cos(t * k), A[1] + R * Math.sin(t * k)];
    const r = P(a0), l = P(a1), cc = [120, 248], rr = 70;
    const s = pth(`M${A[0]} ${A[1]}L${f(r[0])} ${f(r[1])}A${R} ${R} 0 0 1 ${f(l[0])} ${f(l[1])}Z`, `fill:${FD};${S}`) + circ(cc[0], cc[1], rr, `fill:${FD};${S}`);
    add(20, 143, "원뿔의 모선과 밑면을 펼친 그림에서 모선의 길이",
      pp("오른쪽 그림은 원뿔의 한 모선과 밑면인 원을 잘라서 펼쳐 놓은 것이다. 이 그림의 전체 둘레는 84.8cm이고 밑면의 둘레는 30.5cm이다. 원뿔의 모선의 길이는 몇 cm인가?",
        svg(400, 330, "부채꼴 모양의 옆면과 그 호에 맞닿은 원 모양의 밑면을 펼쳐 놓은 그림", s, 250)),
      "11.9 cm",
      "<p>부채꼴의 호의 길이는 밑면의 둘레와 같은 30.5 cm입니다.</p><p>그림의 전체 둘레는 (밑면의 원의 둘레 30.5 cm)+(부채꼴의 호 30.5 cm)+(모선 2개)이므로 모선 2개의 길이의 합은 84.8−30.5−30.5=23.8 (cm)입니다.</p><p>따라서 모선의 길이는 23.8÷2=11.9 (cm)입니다.</p>");
  })();

  // 21
  (() => {
    const x0 = 50, y0 = 20, S1 = 220, cx = x0 + S1 / 2, cy = y0 + S1 / 2;
    let s = `<rect x="${x0}" y="${y0}" width="${S1}" height="${S1}" style="fill:#fff;${S}"/>` + circ(cx, cy, S1 / 2, "fill:none;" + S)
      + pth(`M${cx} ${cy}L${cx} ${y0 + S1}A${S1 / 2} ${S1 / 2} 0 0 0 ${x0 + S1} ${cy}Z`, `fill:${FM};${S}`) + line(cx, y0, cx, y0 + S1) + line(x0, cy, x0 + S1, cy);
    const sx = 372, sy = 180, sd = 58;
    s += `<rect x="${sx}" y="${sy}" width="${sd}" height="${sd}" style="fill:#fff;${S}"/>` + circ(sx + sd / 2, sy + sd / 2, sd / 2, `fill:${FL};${S}`) + dim(sx, sy, sx, sy + sd, 7, "5 cm", 3);
    add(21, 143, "정사각형 종이로 만든 원뿔의 모선의 길이",
      pp("다음 그림과 같이 크기가 다른 두 개의 정사각형 모양의 종이 위에 도형을 그린 후 색칠한 부분을 오려서 원뿔의 전개도를 만들었다. 전개도로 만든 원뿔의 모선의 길이를 구하여라.",
        svg(470, 252, "큰 정사각형에 꼭 맞는 원을 네 등분해 한 부분을 색칠한 그림과 한 변이 5 cm인 작은 정사각형에 꼭 맞는 원", s, 400)),
      "10 cm",
      "<p>작은 정사각형에 꼭 맞는 원이 원뿔의 밑면이므로 밑면의 지름은 5 cm이고 둘레는 5×(원주율) cm입니다.</p><p>색칠한 부분은 큰 원의 ¼이므로 부채꼴의 호의 길이는 큰 원의 둘레의 ¼입니다. 이것이 밑면의 둘레와 같으므로 큰 원의 둘레는 5×(원주율)×4=20×(원주율) (cm), 큰 원의 지름은 20 cm입니다.</p><p>모선의 길이는 부채꼴의 반지름, 곧 큰 원의 반지름이므로 20÷2=10 (cm)입니다.</p>");
  })();

  // 22
  (() => {
    const cx = 170, ay = 22, by = 214, a = 108, b = 24;
    let s = cone(cx, ay, a, b, by - ay, { fill: FM }) + line(cx, ay, cx, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3") + ra(cx, by, 1, -1, 9)
      + line(cx - a, by, cx + a, by, "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3")
      + dim(cx, ay, cx - a, by, 20, "", 0) + T(cx - a - 44, by / 2 + 22, "16 cm", "middle", 16)
      + line(cx, by + b + 34, cx, by + b + 6, "stroke:#222;stroke-width:1.2px") + `<path d="M${cx - 4} ${by + b + 12}L${cx} ${by + b + 4}L${cx + 4} ${by + b + 12}Z" style="fill:#222"/>` + T(cx, by + b + 52, "14 cm", "middle", 16);
    add(22, 143, "원뿔을 위, 앞, 옆에서 본 모양의 둘레의 합",
      pp("오른쪽 원뿔을 위, 앞, 오른쪽 옆에서 본 모양의 둘레의 합을 구하여라. (원주율: 3.14)",
        svg(340, 296, "밑면의 지름이 14 cm이고 모선의 길이가 16 cm인 원뿔", s, 280)),
      "135.96 cm",
      "<p>위에서 본 모양은 지름이 14 cm인 원이므로 둘레는 14×3.14=43.96 (cm)입니다.</p><p>앞에서 본 모양과 오른쪽 옆에서 본 모양은 모두 밑변이 14 cm이고 나머지 두 변이 모선(16 cm)인 이등변삼각형이므로 둘레는 각각 14+16+16=46 (cm)입니다.</p><p>둘레의 합은 43.96+46+46=135.96 (cm)입니다.</p>");
  })();

  // 23
  (() => {
    const ox = 215, oy = 200, R = 168;
    let s = circ(ox, oy, R, `fill:none;stroke:#222;stroke-width:1.2px;stroke-dasharray:5 4`)
      + pth(`M${ox} ${oy}L78 ${oy - 33}L78 ${oy + 33}Z`, `fill:${FD};${S}`) + ell(70, oy, 22, 35, `fill:${FL};${S}`) + dot(ox, oy, 3.4) + T(ox + 14, oy + 5, "ㅇ", "start", 16);
    add(23, 143, "원뿔을 굴려 만든 도형에서 모선의 길이",
      pp("오른쪽 그림은 밑면의 둘레의 길이가 94.2cm인 원뿔을 평면 위에서 굴려서 만든 도형이다. 원뿔은 점 ㅇ을 중심으로 3회전하여 처음의 위치에 돌아왔을 때, 모선의 길이는 몇 cm인가? (단, 원주율: 3.14)",
        svg(420, 392, "원뿔의 꼭짓점을 중심으로 평면 위에서 굴려 점선으로 된 원을 그린 그림", s, 270)),
      "45 cm",
      "<p>원뿔이 점 ㅇ을 중심으로 3바퀴 돌아 처음 자리로 오면, 점선으로 된 원의 둘레는 밑면의 둘레의 3배입니다. 그 길이는 94.2×3=282.6 (cm)입니다.</p><p>점선으로 된 원의 반지름이 원뿔의 모선의 길이이므로 모선의 길이는 282.6÷3.14÷2=45 (cm)입니다.</p>");
  })();

  // 24
  (() => {
    const FD2 = "#bdbdbd";
    let s = circ(93, 128, 30, `fill:${FD2};${S}`) + `<rect x="42" y="156" width="183" height="73" style="fill:${FD2};${S}"/>` + circ(182, 259, 30, `fill:${FD2};${S}`)
      + line(42, 156, 70, 176, DASH) + line(225, 156, 197, 176, DASH) + T(133, 198, "12.56cm", "middle", 16)
      + line(228, 156, 244, 176, DASH) + line(228, 229, 244, 209, DASH) + T(262, 198, "5cm", "start", 16);
    const A = [463, 35], R = 251, k = Math.PI / 180, e0 = 69.5, e1 = 110.5, P = t => [A[0] + R * Math.cos(t * k), A[1] + R * Math.sin(t * k)], r = P(e0), l = P(e1);
    s += pth(`M${A[0]} ${A[1]}L${f(r[0])} ${f(r[1])}A${R} ${R} 0 0 1 ${f(l[0])} ${f(l[1])}Z`, `fill:${FD2};${S}`) + circ(463, 316, 30, `fill:${FD2};${S}`);
    add(24, 143, "원기둥과 원뿔의 전개도의 둘레가 같을 때 모선의 길이",
      pp("다음은 밑면의 크기가 같은 원기둥과 원뿔의 전개도이다. 두 전개도의 둘레가 같을 때, 원뿔의 모선의 길이를 구하여라. (원주율: 3.14)",
        svg(600, 352, "옆면이 가로 12.56 cm, 세로 5 cm인 직사각형인 원기둥의 전개도와 원뿔의 전개도", s, 480)),
      "17.56 cm",
      "<p>원기둥의 전개도에서 옆면의 가로는 밑면의 둘레 12.56 cm입니다. 전개도의 둘레는 (옆면의 가로 12.56 cm가 2번)+(옆면의 세로 5 cm가 2번)+(밑면의 둘레 12.56 cm가 2번)이므로 12.56×4+5×2=60.24 (cm)입니다.</p><p>원뿔의 전개도의 둘레는 (밑면의 둘레 12.56 cm)+(부채꼴의 호의 길이 12.56 cm)+(모선 2개)입니다. 이 값이 60.24 cm이므로 모선 2개의 길이의 합은 60.24−12.56−12.56=35.12 (cm)입니다.</p><p>따라서 모선의 길이는 35.12÷2=17.56 (cm)입니다.</p>");
  })();

  // 화살촉: (x,y)가 끝, ang는 화살이 향하는 방향(도, 화면 기준 시계 방향 +, 0도 = 오른쪽)
  const ah = (x, y, ang, s) => { s = s || 7; const k = Math.PI / 180, p = d => [x - s * Math.cos((ang + d) * k), y - s * Math.sin((ang + d) * k)]; const A = p(22), B = p(-22); return `<polygon points="${f(x)},${f(y)} ${f(A[0])},${f(A[1])} ${f(B[0])},${f(B[1])}" style="fill:#222"/>`; };
  const DL = "stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3";
  const TH = "stroke:#222;stroke-width:1px";

  // =============== 144쪽 (인쇄 146쪽) 25~32 ===============
  // 25
  (() => {
    const ox = 205, oy = 165;
    let s = ell(ox, oy, 162, 125, `fill:none;stroke:#222;stroke-width:1.2px;stroke-dasharray:5 4`)
      + pth(`M${ox} ${oy}L70 ${oy - 40}L70 ${oy + 40}Z`, `fill:${FD};${S}`) + ell(62, oy, 15, 41, `fill:${FL};${S}`)
      + line(62, oy, 62, oy - 41, "stroke:#222;stroke-width:1.2px") + dot(62, oy, 2.2) + T(128, 92, "8cm", "middle", 16) + pth(`M100 98Q78 106 66 ${oy - 40}`, `fill:none;${TH}`) + dot(ox, oy, 3.4);
    add(25, 144, "원뿔의 옆면을 전개도로 나타냈을 때 부채꼴의 중심각",
      pp("밑면의 반지름의 길이가 8cm인 원뿔은 원뿔의 꼭짓점을 중심으로 하여 3바퀴 돌면 오른쪽 그림과 같은 점선으로 된 원을 그리며 처음 장소로 돌아온다고 한다. 이때, 원뿔의 옆면을 전개도로 나타내면 그 중심각의 크기는 몇 도가 되는가? (원주율: 3.14)",
        svg(380, 310, "꼭짓점을 중심으로 평면 위에서 굴러 점선으로 된 원을 그리는 원뿔. 밑면의 반지름은 8 cm", s, 300)),
      "120°",
      "<p>원뿔이 꼭짓점을 중심으로 3바퀴 돌아 처음 자리로 돌아오므로, 점선으로 된 원의 둘레는 밑면의 둘레의 3배입니다.</p><p>밑면의 둘레는 8×2×3.14이므로 점선 원의 반지름(=모선의 길이)을 □라 하면 □×2×3.14=8×2×3.14×3, □=24 (cm)입니다.</p><p>전개도에서 부채꼴의 중심각은 360°×(밑면의 반지름÷모선의 길이)=360°×8÷24=120°입니다.</p>");
  })();

  // 26
  (() => {
    let s = `<rect x="8" y="8" width="684" height="232" rx="10" style="fill:#fafafa;stroke:#999;stroke-width:1.2px"/>`;
    const cn = (cx, ay, by, a, b, sl, rd, slPos, rdPos, mark) => {
      let t = cone(cx, ay, a, b, by - ay, { fill: FM }) + dot(cx, by, 2.2) + line(cx, by, cx - a, by, DL) + dim(cx, ay, cx - a, by, 10, "", 0);
      return t;
    };
    // ㉠
    s += T(52, 42, "㉠", "middle", 16) + cn(150, 96, 172, 52, 12, 9, 6) + T(78, 128, "9cm", "middle", 14) + T(62, 180, "6cm", "middle", 14) + line(80, 174, 99, 172, TH);
    // ㉡
    s += T(240, 42, "㉡", "middle", 16) + cn(372, 110, 164, 98, 18, 12, 10) + T(292, 122, "12cm", "middle", 14) + T(398, 204, "10cm", "middle", 14) + line(390, 190, 376, 170, TH);
    // ㉢
    s += T(536, 42, "㉢", "middle", 16) + cn(590, 52, 174, 32, 10, 18, 4) + T(528, 118, "18cm", "middle", 14) + T(612, 220, "4cm", "middle", 14) + line(606, 206, 596, 180, TH);
    add(26, 144, "원뿔의 전개도에서 부채꼴의 중심각이 큰 순서",
      pp("다음 3개의 원뿔 중 전개도를 펼쳤을 때, 부채꼴의 중심각의 크기가 큰 것부터 순서대로 그 기호를 써라. (원주율: 3)",
        svg(700, 248, "㉠은 모선 9 cm, 밑면의 반지름 6 cm, ㉡은 모선 12 cm, 밑면의 반지름 10 cm, ㉢은 모선 18 cm, 밑면의 반지름 4 cm인 세 원뿔", s, 560)),
      "㉡, ㉠, ㉢",
      "<p>원뿔의 전개도에서 부채꼴의 중심각은 360°×(밑면의 반지름÷모선의 길이)입니다.</p><p>㉠은 360°×6÷9=240°, ㉡은 360°×10÷12=300°, ㉢은 360°×4÷18=80°입니다.</p><p>중심각이 큰 것부터 쓰면 ㉡, ㉠, ㉢입니다.</p>");
  })();

  // 27
  (() => {
    const yt = 22, yb = 272;
    let s = line(108, yt, 405, yt, DL) + line(292, yb, 405, yb, DL)
      + cone(108, yt, 75, 22, yb - yt, { fill: FM }) + dot(110, yb, 2.6) + line(110, yb, 185, yb, DL) + T(88, 206, "6cm", "middle", 16) + pth(`M104 214Q130 224 150 ${yb - 12}`, `fill:none;${TH}`)
      + cone(290, yt, 50, 15, yb - yt, { fill: FD }) + dot(292, yb, 2.6) + line(292, yb, 342, yb, DL) + T(378, 330, "4cm", "middle", 16) + pth(`M350 322Q335 312 324 ${yb + 8}`, `fill:none;${TH}`)
      + line(372, yt, 372, yb, "stroke:#222;stroke-width:1.2px") + ah(372, yt, -90) + ah(372, yb, 90) + T(392, 154, "20cm", "start", 17)
      + T(110, 346, "가", "middle", 18) + T(292, 346, "나", "middle", 18);
    add(27, 144, "원뿔 모양의 모자를 씌웠을 때 전체 높이(1)",
      pp("다음 그림과 같이 원뿔 모양의 모자 가, 나가 있다. 나 모자를 가 모자 위에 씌웠을 때, 전체 높이를 구하여라.",
        svg(480, 360, "높이가 모두 20 cm이고 밑면의 반지름이 각각 6 cm, 4 cm인 원뿔 모양의 모자 가와 나", s, 360)),
      `${ff(80, 3)} cm (= ${mx(26, 2, 3)} cm)`,
      `<p>가 모자는 꼭짓점에서 아래로 20 cm 내려가면 밑면의 반지름이 6 cm이므로, 반지름이 4 cm인 곳은 꼭짓점에서 20×4÷6=${ff(40, 3)} (cm) 아래에 있습니다.</p><p>나 모자의 밑면(반지름 4 cm)이 가 모자의 그 자리에 닿으므로, 나 모자의 꼭짓점은 가 모자의 꼭짓점보다 20−${ff(40, 3)}=${ff(20, 3)} (cm) 위에 있습니다.</p><p>따라서 전체 높이는 20+${ff(20, 3)}=${ff(80, 3)} (cm)입니다.</p>`);
  })();

  // 28
  (() => {
    const k = 7;
    const gaco = (cx, ay, a, b, h, col) => cone(cx, ay, a, b, h, { fill: col || FM });
    let s = T(40, 38, "가", "middle", 17) + gaco(170, 30, 77, 20, 112) + line(170, 30, 170, 142, DL) + ra(170, 142, 1, -1, 9) + dot(170, 142, 2.2)
      + T(112, 38, "16 cm", "middle", 15) + pth(`M140 42Q150 60 166 88`, `fill:none;${TH}`) + T(222, 200, "10 cm", "middle", 15) + pth(`M214 188Q205 172 196 ${142 + 6}`, `fill:none;${TH}`)
      + T(340, 38, "나", "middle", 17) + gaco(470, 30, 38, 11, 112) + line(470, 30, 470, 142, DL) + ra(470, 142, 1, -1, 8) + dot(470, 142, 2.2)
      + T(412, 40, "16 cm", "middle", 15) + pth(`M438 46Q450 60 466 88`, `fill:none;${TH}`) + T(510, 200, "5 cm", "middle", 15) + pth(`M506 188Q498 170 488 ${142 + 4}`, `fill:none;${TH}`);
    // 화살표
    s += line(236, 222, 262, 250, TH) + ah(262, 250, 50) + line(450, 222, 424, 250, TH) + ah(424, 250, 130);
    // 다: 가 모자 위에 나 모자를 씌운 모양
    const cx = 340, yBase = 440, ay = yBase - 112, a2y = ay - 56;
    s += T(296, 372, "다", "middle", 17) + gaco(cx, ay, 77, 20, 112) + cone(cx, a2y, 35, 10, 112, { fill: FL });
    add(28, 144, "원뿔 모양의 모자 두 개를 씌웠을 때 다의 높이",
      pp("다음 그림과 같이 원뿔 모양의 모자 가와 나가 있다. 가 모자 위에 나 모자를 씌웠을 때, 다의 높이는 몇 cm인가?",
        svg(540, 470, "높이가 모두 16 cm이고 밑면의 반지름이 각각 10 cm, 5 cm인 원뿔 모양의 모자 가와 나, 가 위에 나를 씌운 다", s, 420)),
      "24 cm",
      "<p>가 모자는 꼭짓점에서 아래로 16 cm 내려가면 밑면의 반지름이 10 cm이므로, 반지름이 5 cm인 곳은 꼭짓점에서 16÷2=8 (cm) 아래에 있습니다.</p><p>나 모자의 밑면(반지름 5 cm)이 가 모자의 그 자리에 닿으므로, 나 모자의 꼭짓점은 가 모자의 꼭짓점보다 16−8=8 (cm) 위에 있습니다.</p><p>따라서 다의 높이는 16+8=24 (cm)입니다.</p>");
  })();

  // 29
  (() => {
    const A = [195, 22], R = 180, k = Math.PI / 180, e0 = 29.3, e1 = 150.7, P = t => [A[0] + R * Math.cos(t * k), A[1] + R * Math.sin(t * k)], r = P(e0), l = P(e1);
    const s = pth(`M${A[0]} ${A[1]}L${f(r[0])} ${f(r[1])}A${R} ${R} 0 0 1 ${f(l[0])} ${f(l[1])}Z`, `fill:${FL};${S}`) + circ(192, 264, 62, `fill:#fff;${S}`);
    add(29, 144, "원뿔을 펼친 그림에서 모선의 길이",
      pp("오른쪽 그림은 원뿔을 펼쳐 놓은 것이다. 전체의 둘레가 39.98cm이고 밑면의 둘레가 10.99cm일 때, 원뿔의 모선의 길이는 몇 cm인가?",
        svg(390, 340, "부채꼴 모양의 옆면과 그 호에 맞닿은 원 모양의 밑면을 펼쳐 놓은 그림", s, 250)),
      "9 cm",
      "<p>부채꼴의 호의 길이는 밑면의 둘레와 같은 10.99 cm입니다.</p><p>전체 둘레는 (호의 길이 10.99 cm)+(밑면의 둘레 10.99 cm)+(모선 2개)이므로 모선 2개의 길이의 합은 39.98−10.99−10.99=18 (cm)입니다.</p><p>따라서 모선의 길이는 18÷2=9 (cm)입니다.</p>");
  })();

  // 30
  (() => {
    const cx = 215, ay = 12, by = 250, a = 150, b = 34, cyy = 131;
    let s = line(cx, ay, cx, by, DL) + cone(cx, ay, a, b, by - ay, { fill: FM }) + ell(cx, cyy, 75, 17, `fill:#f2f2f2;${S}`)
      + poly([[62, 154], [122, 108], [405, 108], [345, 154]], "fill:none;stroke:#222;stroke-width:1.2px")
      + line(cx, ay, cx, by, DL) + line(cx, by, cx + a, by, DL) + dot(cx, by, 2.2)
      + dim(cx, ay, cx - 75, cyy, 12, "5cm", 3) + dim(cx - 75, cyy, cx - a, by, 12, "5cm", 3)
      + T(cx + 36, 70, "4cm", "start", 15) + T(cx + 36, 196, "4cm", "start", 15) + T(cx + 86, by + 34, "6cm", "middle", 15);
    add(30, 144, "밑면과 평행하게 자른 원뿔에서 작은 원뿔의 밑면의 둘레",
      pp("오른쪽 그림과 같이 원뿔을 밑면과 평행하게 잘랐더니 윗부분에 작은 원뿔이 생겼다. 이 작은 원뿔의 밑면의 둘레를 구하여라. (원주율: 3.14)",
        svg(430, 300, "밑면과 평행한 평면으로 잘린 원뿔. 윗부분의 높이 4 cm, 아랫부분의 높이 4 cm, 밑면의 반지름 6 cm", s, 320)),
      "18.84 cm",
      "<p>큰 원뿔의 높이는 4+4=8 (cm)이고 밑면의 반지름은 6 cm입니다. 작은 원뿔의 높이는 4 cm로 큰 원뿔의 높이의 ½입니다.</p><p>두 원뿔은 모양이 같고 크기만 다르므로 작은 원뿔의 밑면의 반지름도 큰 원뿔의 ½인 3 cm입니다.</p><p>따라서 작은 원뿔의 밑면의 둘레는 3×2×3.14=18.84 (cm)입니다.</p>");
  })();

  // 31
  (() => {
    const cx = 230, ay = 38, cy = 262, a = 145, b = 34, TK = "stroke:#222;stroke-width:5px;stroke-linecap:round";
    const fx = cx + 55, fy = cy + b * Math.sqrt(1 - (55 / a) ** 2);
    let s = cone(cx, ay, a, b, cy - ay, { fill: FL }) + line(cx, ay, cx, cy, DL) + ra(cx - 1, cy, -1, -1, 9) + line(cx - a, cy, cx, cy, DL) + circ(cx + 22, cy, 5, "fill:#fff;" + S)
      + line(cx, ay, cx - a + 2, cy - 2, TK) + line(cx, ay, fx, fy, TK)
      + T(cx + 12, ay - 6, "ㄱ", "start", 15) + T(fx + 6, fy + 24, "ㄷ", "middle", 15)
      + pth(`M${cx - a + 58} ${cy - 2}A58 58 0 0 0 ${f(cx - a + 58 * Math.cos(Math.atan2(cy - ay, a) ))} ${f(cy - 58 * Math.sin(Math.atan2(cy - ay, a)))}`, "fill:none;stroke:#222;stroke-width:1px")
      + T(cx - a + 78, cy - 22, "60°", "start", 16) + T(cx - a - 30, cy + 62, "9 cm", "middle", 16) + pth(`M${cx - a + 4} ${cy + 52}Q${cx - a + 50} ${cy + 50} ${cx - 70} ${cy + 12}`, "fill:none;stroke:#222;stroke-width:1px");
    add(31, 144, "원뿔의 모선을 따라 올라갔다 내려온 개미가 움직인 거리",
      pp("오른쪽과 같은 원뿔의 굵은 선에 꿀을 발라 놓았더니 개미가 꿀을 먹으면서 굵은 선을 따라 올라갔다가 내려왔다. 개미가 움직인 거리는 몇 cm인가? (단, 개미의 크기는 무시한다.)",
        svg(420, 340, "밑면의 반지름이 9 cm인 원뿔에서 꼭짓점 ㄱ과 밑면의 두 점을 잇는 굵은 모선 2개. 밑면의 지름과 모선이 이루는 각이 60°", s, 300)),
      "36 cm",
      "<p>밑면의 지름과 모선, 그리고 다른 모선으로 이루어진 삼각형에서, 밑면의 한 끝에서 모선과 밑면의 지름이 이루는 각이 60°이고 꼭짓점 ㄱ에서 밑면에 내린 높이와 반지름이 직각을 이룹니다. 밑면의 반지름 9 cm와 모선은 한 각이 60°인 직각삼각형의 변이므로, 모선의 길이는 반지름의 2배인 18 cm입니다.</p><p>개미는 굵은 선인 모선 2개를 지나갔으므로 움직인 거리는 18×2=36 (cm)입니다.</p>");
  })();

  // 32
  (() => {
    const hh = 115, yt = 42, yb = yt + hh, kk = hh / 15;
    const cones = [[110, 5, "가"], [250, 3, "나"], [372, 2, "다"]];
    let s = line(110, yt, 440, yt, DL) + line(110, yb, 440, yb, DL);
    cones.forEach(([cx, r, nm]) => {
      const a = r * kk, b = a * 0.28;
      s += cone(cx, yt, a, b, hh, { fill: FM }) + dot(cx, yb, 2) + line(cx, yb, cx + a, yb, DL) + T(cx, yt + hh * 0.62, nm, "middle", 16)
        + line(cx + a * 0.6, yb + 26, cx + a * 0.55, yb + b + 3, TH) + ah(cx + a * 0.55, yb + 3, -80, 5) + T(cx + a * 0.6, yb + 40, r + "cm", "middle", 15);
    });
    s += line(432, yt, 432, yb, "stroke:#222;stroke-width:1.2px") + ah(432, yt, -90) + ah(432, yb, 90) + T(444, (yt + yb) / 2 + 6, "15cm", "start", 16);
    // 쌓은 모양: 가 위에 나, 나 위에 다
    const cx = 560, apex = 30, k2 = kk, aY = 2 * 0 + 0;
    const yA = apex + 11 * k2, yB = yA + 0; // 가의 꼭짓점 높이: 전체 26cm 중 위에서 11cm
    const apG = apex + 11 * k2, baseG = apG + hh;     // 가
    const apN = apex + 5 * k2, baseN = apN + hh;       // 나: 가 꼭짓점 위로 6cm
    const apD = apex, baseD = apD + hh;                // 다
    s += cone(cx, apG, 5 * k2, 5 * k2 * 0.28, hh, { fill: FL }) + cone(cx, apN, 3 * k2, 3 * k2 * 0.28, hh, { fill: FL }) + cone(cx, apD, 2 * k2, 2 * k2 * 0.28, hh, { fill: FL })
      + T(cx, baseG - 14, "가", "middle", 14) + T(cx, baseN - 12, "나", "middle", 13) + T(cx, baseD - 10, "다", "middle", 12);
    add(32, 144, "원뿔 모양의 종이 모자 3개를 차례로 씌웠을 때의 높이",
      pp("왼쪽 그림과 같이 높이는 모두 15cm로 같고 밑면의 반지름의 길이는 다른 원뿔 모양의 종이 모자를 3개 만들었다. 오른쪽 그림과 같이 가 모자 위에 나 모자를, 나 모자 위에 다 모자를 씌웠을 때의 높이는 몇 cm인가? (단, 종이의 두께는 무시한다.)",
        svg(640, 238, "높이가 모두 15 cm이고 밑면의 반지름이 각각 5 cm, 3 cm, 2 cm인 원뿔 모양의 모자 가, 나, 다와 가 위에 나, 나 위에 다를 씌운 모양", s, 560)),
      "26 cm",
      "<p>가 모자에서 반지름이 3 cm인 곳은 가의 꼭짓점에서 15×3÷5=9 (cm) 아래입니다. 나 모자를 씌우면 나의 꼭짓점은 가의 꼭짓점보다 15−9=6 (cm) 위에 있습니다.</p><p>나 모자에서 반지름이 2 cm인 곳은 나의 꼭짓점에서 15×2÷3=10 (cm) 아래이므로, 다 모자를 씌우면 다의 꼭짓점은 나의 꼭짓점보다 15−10=5 (cm) 위에 있습니다.</p><p>따라서 전체 높이는 15+6+5=26 (cm)입니다.</p>");
  })();

  // 회전 화살표(축 위쪽에 작게 그린 회전 표시)
  const spin = (x, y) => pth(`M${f(x - 11)} ${f(y)}A11 4.5 0 1 1 ${f(x + 11)} ${f(y)}`, "fill:none;stroke:#222;stroke-width:1px") + ah(x + 11, y, 90, 5);
  const axisLine = (x, y0, y1) => line(x, y0, x, y1, "stroke:#222;stroke-width:1.3px");
  const blankBox = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" style="fill:#fff;stroke:#777;stroke-width:1px;stroke-dasharray:3 3"/>`;
  const rightArrow = (x, y) => `<polygon points="${x},${y - 5} ${x + 13},${y - 5} ${x + 13},${y - 10} ${x + 26},${y} ${x + 13},${y + 10} ${x + 13},${y + 5} ${x},${y + 5}" style="fill:#fff;stroke:#555;stroke-width:1px"/>`;

  // =============== 145쪽 (인쇄 147쪽) 3. 여러 가지 회전체 33~40 ===============
  // 33
  (() => {
    const ax = 150, sc = 1.7;
    const y0 = 62, h = 81 * sc * 0.82;
    const P = [[ax - 12 * sc - 0, y0], [ax - 12 * sc - 33 * sc, y0], [ax - 12 * sc - 49 * sc, y0 + h], [ax - 12 * sc, y0 + h]];
    // 평면도형: 오른쪽 변이 축에서 12만큼 떨어진 사다리꼴(윗변 33, 아랫변 49)
    const pl0 = poly([[ax - 12 * sc, y0], [ax - 45 * sc, y0], [ax - 61 * sc, y0 + h], [ax - 12 * sc, y0 + h]], `fill:${FK};${S}`);
    let s = pl0 + axisLine(ax, y0 - 28, y0 + h + 28) + spin(ax - 1, y0 - 34) + rightArrow(ax + 40, y0 + h / 2) + blankBox(ax + 78, y0 - 34, 130, h + 76);
    // 정답 그림
    const cx = 100, Rt = 45 * sc * 0.9, Rb = 61 * sc * 0.9, r = 12 * sc * 0.9, hh = 74 * sc * 0.82 * 0.9, ty = 50, by = ty + hh, k = 0.26;
    let v = pth(`M${f(cx - Rt)} ${ty}L${f(cx - Rb)} ${by}A${f(Rb)} ${f(Rb * k)} 0 0 0 ${f(cx + Rb)} ${by}L${f(cx + Rt)} ${ty}Z`, `fill:${FM};${S}`)
      + ellBack(cx, by, Rb, Rb * k, DASH) + ell(cx, ty, Rt, Rt * k, `fill:${FL};${S}`) + ell(cx, ty, r, r * k, `fill:${FD};${S}`)
      + line(cx - r, ty, cx - r, by, DASH) + line(cx + r, ty, cx + r, by, DASH) + ellFront(cx, by, r, r * k, DASH);
    add(33, 145, "평면도형을 회전시켜 만든 입체도형의 겨냥도 (원뿔대에 구멍이 뚫린 모양)",
      pp("다음 평면도형을 회전축을 중심으로 1회전시켰을 때 만들어지는 입체도형의 겨냥도를 그려 보아라.",
        svg(370, f(y0 + h + 40), "회전축에서 떨어져 있는 사다리꼴 모양의 평면도형과 겨냥도를 그릴 빈 칸", s, 340)),
      "축에서 떨어진 부분 때문에 가운데에 구멍이 뚫린 원뿔대 모양의 입체도형이다. (그림 참조)",
      "<p>평면도형이 회전축에서 떨어져 있으므로 회전시키면 가운데에 원기둥 모양의 구멍이 생깁니다.</p><p>사다리꼴의 윗변이 짧고 아랫변이 길어 위쪽이 좁고 아래쪽이 넓은 원뿔대가 되고, 가운데에는 위아래로 뚫린 구멍이 있는 모양입니다.</p>",
      { answerVisual: svg(200, f(by + Rb * k + 18), "가운데에 구멍이 뚫린 원뿔대 모양의 겨냥도", v, 240) });
  })();

  // 34
  (() => {
    const ax = 120, sc = 1.55, ty = 46, hh = 107 * sc * 0.8, gap = 22 * sc * 0.8, wd = 49 * sc * 0.8, my = ty + hh / 2;
    let s = poly([[ax - gap, ty], [ax - gap, ty + hh], [ax - gap - wd, my]], `fill:${FK};${S}`) + axisLine(ax, ty - 26, ty + hh + 26) + spin(ax - 1, ty - 32) + rightArrow(ax + 40, my) + blankBox(ax + 78, ty - 30, 130, hh + 60);
    // 정답: 쌍원뿔(구멍)
    const cx = 100, r = gap, R = gap + wd, k = 0.28, hh2 = hh * 0.9, t2 = 30, m2 = t2 + hh2 / 2, b2 = t2 + hh2;
    let v = pth(`M${f(cx - r)} ${t2}L${f(cx - R)} ${m2}L${f(cx - r)} ${b2}A${f(r)} ${f(r * k)} 0 0 0 ${f(cx + r)} ${b2}L${f(cx + R)} ${m2}L${f(cx + r)} ${t2}Z`, `fill:${FM};${S}`)
      + ellBack(cx, m2, R, R * k, DASH) + ellFront(cx, m2, R, R * k, S) + ell(cx, t2, r, r * k, `fill:${FD};${S}`)
      + line(cx - r, t2, cx - r, b2, DASH) + line(cx + r, t2, cx + r, b2, DASH) + ellFront(cx, b2, r, r * k, DASH);
    add(34, 145, "평면도형을 회전시켜 만든 입체도형의 겨냥도 (쌍원뿔에 구멍이 뚫린 모양)",
      pp("다음 평면도형을 회전축을 중심으로 1회전 시켰을 때 만들어지는 입체도형의 겨냥도를 그려 보아라.",
        svg(340, f(ty + hh + 44), "회전축에서 떨어져 있는 삼각형 모양의 평면도형과 겨냥도를 그릴 빈 칸", s, 340)),
      "가운데에 원기둥 모양의 구멍이 뚫린, 원뿔 2개를 맞붙인 모양의 입체도형이다. (그림 참조)",
      "<p>삼각형의 한 변이 회전축과 나란하지만 축에서 떨어져 있으므로, 회전시키면 가운데에 원기둥 모양의 구멍이 생깁니다.</p><p>삼각형의 뾰족한 꼭짓점이 가장 멀리 있어서 위아래가 좁고 가운데가 가장 넓은, 원뿔 2개를 맞붙인 모양이 됩니다.</p>",
      { answerVisual: svg(200, f(b2 + R * k + 12), "가운데에 구멍이 뚫린, 원뿔 2개를 맞붙인 모양의 겨냥도", v, 240) });
  })();

  // 35
  (() => {
    const x0 = 24, y0 = 18, u = 11, W = 21 * u, H = 15 * u;
    let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:${FL};${S}"/>`
      + dim(x0 + W, y0, x0 + W, y0 + H, -14, "15 cm", 4) + dim(x0, y0 + H, x0 + W, y0 + H, 14, "21 cm", 4);
    add(35, 145, "직사각형을 가로·세로를 기준으로 돌려 만든 입체도형을 앞에서 본 넓이의 비",
      pp("오른쪽 직사각형을 가로와 세로를 각각 기준으로 한 바퀴씩 돌려 입체도형 2개를 만들었다. 두 입체도형의 앞에서 본 모양의 넓이의 비를 간단한 자연수의 비로 나타내어라.",
        svg(360, f(y0 + H + 40), "가로 21 cm, 세로 15 cm인 직사각형", s, 300)),
      "1 : 1",
      "<p>가로 21 cm를 기준으로 돌리면 밑면의 반지름이 15 cm, 높이가 21 cm인 원기둥이 되고, 앞에서 본 모양은 가로 15×2=30 (cm), 세로 21 cm인 직사각형이므로 넓이는 30×21=630 (cm²)입니다.</p><p>세로 15 cm를 기준으로 돌리면 밑면의 반지름이 21 cm, 높이가 15 cm인 원기둥이 되고, 앞에서 본 모양은 가로 21×2=42 (cm), 세로 15 cm인 직사각형이므로 넓이는 42×15=630 (cm²)입니다.</p><p>두 넓이의 비는 630 : 630=1 : 1입니다.</p>");
  })();

  // 36
  (() => {
    const ax = 300, u = 31, y0 = 62;
    const Y = c => y0 + c * u, X = d => ax - d * u;
    let s = poly([[ax, Y(0)], [X(3), Y(0)], [X(2), Y(1.4)], [X(8), Y(3.45)], [X(3), Y(6.8)], [ax, Y(6.8)]], `fill:${FK};${S}`)
      + axisLine(ax, y0 - 30, Y(6.8) + 26) + T(ax, y0 - 40, "가", "middle", 16) + spin(ax + 22, y0 - 30)
      + line(X(2), Y(1.4), ax, Y(1.4), DASH) + line(X(8), Y(3.45), ax, Y(3.45), DASH) + line(X(3), Y(6.8), ax, Y(6.8), DASH)
      + ra(ax, Y(0), -1, 1, 8) + ra(ax, Y(1.4), -1, 1, 8) + ra(ax, Y(3.45), -1, 1, 8) + ra(ax, Y(6.8), -1, -1, 8)
      + T(X(1.5), Y(0) - 8, "3 cm", "middle", 15) + T(X(1), Y(1.4) + 20, "2 cm", "middle", 15) + T(X(4), Y(3.45) + 6, "8 cm", "middle", 15)
      + T(X(6.6), Y(5.5), "5 cm", "middle", 15) + T(X(1.5), Y(6.8) + 20, "3 cm", "middle", 15)
      + pth(`M${f(X(8))} ${f(Y(3.45))}Q${f(X(8.2))} ${f(Y(5.3))} ${f(X(6.6) + 6)} ${f(Y(5.8))}`, DIM);
    add(36, 145, "회전체를 축에 수직으로 잘랐을 때 단면의 넓이의 차",
      pp("오른쪽 평면도형을 직선 가를 회전축으로 하여 한 번 돌려서 회전체를 얻었다. 이 회전체를 회전축에 수직인 평면으로 잘랐을 때 생기는 단면이 가장 클 때와 가장 작을 때의 넓이의 차를 구하여라. (원주율: 3.1)",
        svg(360, f(Y(6.8) + 44), "직선 가를 회전축으로 하는 평면도형. 위쪽 변 3 cm, 오목한 곳 2 cm, 가장 먼 꼭짓점 8 cm, 아래쪽 변 3 cm, 비스듬한 변 5 cm", s, 340)),
      "186 cm²",
      "<p>회전축에 수직인 평면으로 자른 단면은 원이고, 그 반지름은 회전축에서 평면도형의 가장자리까지의 거리입니다.</p><p>가장 큰 단면은 반지름이 8 cm인 원이므로 넓이가 8×8×3.1=198.4 (cm²)이고, 가장 작은 단면은 반지름이 2 cm인 원이므로 넓이가 2×2×3.1=12.4 (cm²)입니다.</p><p>따라서 넓이의 차는 198.4−12.4=186 (cm²)입니다.</p>");
  })();

  // 37
  (() => {
    const ax = 190, ytop = 24, ybot = 252, r = 40, rw = 100, rh = 74, ry = 138;
    let s = `<path d="M${ax} ${ry - 2 * r}A${r} ${r} 0 0 0 ${ax} ${ry}Z" style="fill:${FK};${S}"/>` + `<rect x="${ax - rw}" y="${ry}" width="${rw}" height="${rh}" style="fill:${FK};${S}"/>`
      + axisLine(ax, ytop, ybot) + T(ax + 14, ytop + 8, "ㄱ", "start", 16) + T(ax + 14, ybot - 2, "ㄴ", "start", 16) + spin(ax - 1, ytop + 14);
    // 정답: 원기둥 위에 구
    const cx = 110, R = 90, h = 62, b = 22, ty = 150, by = ty + h, sr = 36;
    let v = pth(`M${cx - R} ${ty}L${cx - R} ${by}A${R} ${b} 0 0 0 ${cx + R} ${by}L${cx + R} ${ty}Z`, `fill:${FM};${S}`) + ellBack(cx, by, R, b, DASH) + ell(cx, ty, R, b, `fill:${FL};${S}`)
      + circ(cx, ty - sr, sr, `fill:#f7f7f7;${S}`) + pth(`M${cx - sr} ${ty - sr}A${sr} ${sr * 0.3} 0 0 0 ${cx + sr} ${ty - sr}`, `fill:none;${S}`) + pth(`M${cx - sr} ${ty - sr}A${sr} ${sr * 0.3} 0 0 1 ${cx + sr} ${ty - sr}`, `fill:none;${DASH}`);
    add(37, 145, "반원과 직사각형을 회전시켜 만든 입체도형의 겨냥도",
      pp("오른쪽 평면도형을 직선 ㄱㄴ을 축으로 하여 1회전 시켰을 때 얻어지는 입체도형의 겨냥도를 그려라.",
        svg(300, 276, "직선 ㄱㄴ을 축으로 하는 평면도형. 직사각형 위에 반원이 올려져 있다", s, 250)),
      "원기둥 위에 구가 올려져 있는 모양의 입체도형이다. (그림 참조)",
      "<p>반원을 지름이 놓인 직선을 축으로 회전시키면 구가 되고, 직사각형을 한 변을 축으로 회전시키면 원기둥이 됩니다.</p><p>반원이 직사각형의 윗변 위에서 축과 만나는 한 점에 닿아 있으므로, 원기둥 위에 구가 올려져 있는 모양이 됩니다.</p>",
      { answerVisual: svg(230, f(by + b + 14), "원기둥 위에 구가 올려져 있는 모양의 겨냥도", v, 260) });
  })();

  // 38
  (() => {
    const k = 1.75, ox = 30, oy = 34, Pg = { g: [37, 0], r: [95, 0], d: [95, 65], n: [0, 65] };
    const Q = p => [ox + p[0] * k, oy + p[1] * k];
    const [g, r, d, n] = [Q(Pg.g), Q(Pg.r), Q(Pg.d), Q(Pg.n)];
    let s = poly([g, r, d, n], `fill:${FM};${S}`) + T(g[0] - 4, g[1] - 8, "ㄱ", "end", 15) + T(r[0] + 6, r[1] - 8, "ㄹ", "start", 15) + T(d[0] + 6, d[1] + 16, "ㄷ", "start", 15) + T(n[0] - 4, n[1] + 16, "ㄴ", "end", 15)
      + rightArrow(r[0] + 58, (g[1] + n[1]) / 2);
    const bx = 250;
    const cap = (x, t1) => `<rect x="${x}" y="190" width="152" height="52" style="fill:#fff;stroke:#555;stroke-width:1px"/>` + T(x + 76, 210, "변 " + t1 + "을 회전축으로 하여", "middle", 11.5) + T(x + 76, 228, "1회전 시켜 만든 회전체", "middle", 11.5);
    const box = x => `<rect x="${x}" y="16" width="152" height="174" style="fill:#fff;stroke:#555;stroke-width:1px"/>`;
    s += box(bx) + cap(bx, "ㄹㄷ") + box(bx + 166) + cap(bx + 166, "ㄴㄷ");
    // 정답 1: 원뿔대
    const c1 = bx + 76, Rt = 58 * 0.8, Rb = 95 * 0.8, H1 = 65 * 0.8, t1 = 50, b1 = t1 + H1, kk = 0.28;
    let v = box(bx) + cap(bx, "ㄹㄷ")
      + pth(`M${f(c1 - Rt)} ${t1}L${f(c1 - Rb)} ${b1}A${f(Rb)} ${f(Rb * kk)} 0 0 0 ${f(c1 + Rb)} ${b1}L${f(c1 + Rt)} ${t1}Z`, `fill:${FM};${S}`) + ellBack(c1, b1, Rb, Rb * kk, DASH) + ell(c1, t1, Rt, Rt * kk, `fill:${FL};${S}`);
    // 정답 2: 원뿔 + 원기둥 (가로로 누운 모양)
    const bx2 = bx + 166, x0 = bx2 + 14, cy = 103, Rr = 65 * 0.62, xe = 0.28 * Rr, x1 = x0 + 37 * 0.62 * 1.0 + 8, x2 = x1 + 58 * 0.62 + 6;
    v += box(bx2) + cap(bx2, "ㄴㄷ")
      + pth(`M${f(x0)} ${cy}L${f(x1)} ${f(cy - Rr)}L${f(x2)} ${f(cy - Rr)}A${f(xe)} ${f(Rr)} 0 0 1 ${f(x2)} ${f(cy + Rr)}L${f(x1)} ${f(cy + Rr)}Z`, `fill:${FM};${S}`)
      + pth(`M${f(x1)} ${f(cy - Rr)}A${f(xe)} ${f(Rr)} 0 0 0 ${f(x1)} ${f(cy + Rr)}`, `fill:none;${S}`) + pth(`M${f(x1)} ${f(cy - Rr)}A${f(xe)} ${f(Rr)} 0 0 1 ${f(x1)} ${f(cy + Rr)}`, `fill:none;${DASH}`)
      + ell(x2, cy, xe, Rr, `fill:${FL};${S}`);
    add(38, 145, "사다리꼴의 두 변을 회전축으로 하여 만든 회전체의 겨냥도",
      pp("사다리꼴 ㄱㄴㄷㄹ이 있다. 변 ㄹㄷ과 변 ㄴㄷ을 각각 회전축으로 하여 1회전시켜 만든 회전체의 겨냥도를 그려 보아라.",
        svg(560, 250, "사다리꼴 ㄱㄴㄷㄹ과 겨냥도를 그릴 빈 칸 두 개", s, 560)),
      "변 ㄹㄷ을 축으로 하면 원뿔대, 변 ㄴㄷ을 축으로 하면 원뿔과 원기둥을 붙인 모양의 입체도형이다. (그림 참조)",
      "<p>변 ㄹㄷ은 사다리꼴의 높이에 해당하는 변이므로 이 변을 축으로 돌리면 윗면이 좁고 아랫면이 넓은 원뿔대가 됩니다.</p><p>변 ㄴㄷ은 사다리꼴의 아랫변이므로 이 변을 축으로 돌리면, 꼭짓점 ㄱ에서 아랫변에 내린 수선을 경계로 왼쪽은 원뿔, 오른쪽은 원기둥이 됩니다.</p>",
      { answerVisual: svg(560, 250, "변 ㄹㄷ을 축으로 한 원뿔대와 변 ㄴㄷ을 축으로 한 원뿔과 원기둥을 붙인 모양의 겨냥도", v, 560) });
  })();

  // 39
  (() => {
    const ax = 230, u = 24, ytop = 36, ybot = ytop + 8 * u, lx = ax - 6 * u;
    let s = poly([[ax, ytop], [ax, ybot], [lx, ybot]], `fill:${FL};${S}`) + axisLine(ax, ytop - 22, ybot + 22) + spin(ax - 1, ytop - 28) + ra(ax, ybot, -1, -1, 9)
      + dim(ax, ytop, ax, ybot, -12, "", 0) + T(ax + 18, (ytop + ybot) / 2 + 6, "8 cm", "start", 17) + T((lx + ax) / 2, ybot + 22, "6 cm", "middle", 17);
    add(39, 145, "직각삼각형을 90° 돌려 만든 입체도형의 옆면의 넓이",
      pp("오른쪽 직각삼각형을 한 변을 기준으로 한 바퀴 돌려 만든 입체도형의 옆면의 넓이는 180cm²이다. 오른쪽 직각삼각형을 한 변을 기준으로 90° 돌려 만든 입체도형의 옆면의 넓이는 몇 cm²인지 구하여라.",
        svg(340, f(ybot + 38), "밑변이 6 cm이고 높이가 8 cm인 직각삼각형과 높이 쪽 변인 회전축", s, 300)),
      "93 cm²",
      "<p>한 바퀴 돌린 원뿔의 옆면의 넓이가 180 cm²이고, 밑면의 반지름 6 cm, 모선 10 cm이므로 (원주율)×6×10=180에서 원주율은 3입니다.</p><p>90° 돌리면 원뿔의 ¼이므로 곡면의 넓이는 180÷4=45 (cm²)입니다.</p><p>이때 옆면에는 처음 위치와 90° 돌린 위치의 직각삼각형 2개도 포함되므로 (6×8÷2)×2=48 (cm²)를 더합니다.</p><p>따라서 옆면의 넓이는 45+48=93 (cm²)입니다.</p>");
  })();

  // 40
  (() => {
    const x0 = 56, y0 = 48, W = 220, H = 140, mx_ = x0 + W / 2, my_ = y0 + H / 2;
    let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:${FL};${S}"/>`
      + poly([[mx_, y0], [x0 + W, my_], [mx_, y0 + H], [x0, my_]], "fill:none;stroke:#222;stroke-width:1.8px") + line(mx_, y0, mx_, y0 + H, "stroke:#222;stroke-width:1.8px") + line(x0, my_, x0 + W, my_, "stroke:#222;stroke-width:1.8px")
      + T(x0 - 10, y0 - 4, "ㄱ", "end", 15) + T(mx_, y0 - 8, "ㅇ", "middle", 15) + T(x0 + W + 10, y0 - 4, "ㄹ", "start", 15) + T(x0 - 12, my_ + 5, "ㅁ", "end", 15) + T(x0 + W + 12, my_ + 5, "ㅅ", "start", 15)
      + T(x0 - 10, y0 + H + 18, "ㄴ", "end", 15) + T(mx_, y0 + H + 20, "ㅂ", "middle", 15) + T(x0 + W + 10, y0 + H + 18, "ㄷ", "start", 15);
    add(40, 145, "직사각형의 한가운데 점을 이은 선분을 축으로 돌려 얻는 서로 다른 입체도형의 수",
      pp("오른쪽 그림은 직사각형의 각 변 한가운데 점을 이어 선을 그은 것이다. 선분 하나를 선택하여 그 선분을 회전축으로 하여 한 번 돌려 얻을 수 있는 서로 다른 입체도형은 모두 몇 가지인가? (단, 돌리거나 뒤집어서 모양이 같은 것은 한 가지로 생각한다.)",
        svg(360, 232, "직사각형 ㄱㄴㄷㄹ의 각 변의 한가운데 점 ㅇ, ㅁ, ㅂ, ㅅ을 이어 그린 그림", s, 320)),
      "5가지",
      "<p>회전축으로 고를 수 있는 선분은 직사각형의 변 4개, 가운데를 지나는 선분 ㅇㅂ과 ㅁㅅ, 마름모의 변 4개입니다.</p><p>세로 변(ㄱㄴ, ㄹㄷ)을 축으로 돌린 입체도형이 1가지, 가로 변(ㄱㄹ, ㄴㄷ)을 축으로 돌린 입체도형이 1가지, 선분 ㅇㅂ을 축으로 돌린 입체도형이 1가지, 선분 ㅁㅅ을 축으로 돌린 입체도형이 1가지입니다.</p><p>마름모의 변 4개(ㅇㅁ, ㅁㅂ, ㅂㅅ, ㅅㅇ)를 축으로 돌린 입체도형은 돌리거나 뒤집으면 모두 같은 모양이므로 1가지입니다.</p><p>따라서 서로 다른 입체도형은 모두 4+1=5 (가지)입니다.</p>");
  })();

  // =============== 146쪽 (인쇄 148쪽) 41~48 ===============
  // 41
  (() => {
    const u = 40, x0 = 54, y0 = 54;
    let s = `<rect x="${x0}" y="${y0}" width="${4 * u}" height="${u}" style="fill:#fff;${S2}"/>` + `<rect x="${x0 + 2 * u}" y="${y0 - u}" width="${u}" height="${u}" style="fill:#fff;${S2}"/>` + `<rect x="${x0 + u}" y="${y0 + u}" width="${u}" height="${u}" style="fill:#fff;${S2}"/>`
      + [1, 2, 3].map(i => line(x0 + i * u, y0, x0 + i * u, y0 + u, DASH)).join("") + line(x0 + 2 * u, y0, x0 + 3 * u, y0, DASH) + line(x0 + u, y0 + u, x0 + 2 * u, y0 + u, DASH)
      + T(x0 + 2 * u - 4, y0 - u - 6, "ㅁ", "end", 14) + T(x0 + 3 * u + 4, y0 - u - 6, "ㅂ", "start", 14)
      + T(x0 - 8, y0 - 2, "ㄱ", "end", 14) + T(x0 + 4 * u + 8, y0 - 2, "ㄹ", "start", 14) + T(x0 - 8, y0 + u + 12, "ㄴ", "end", 14) + T(x0 + 4 * u + 8, y0 + u + 12, "ㄷ", "start", 14)
      + T(x0 + u - 4, y0 + 2 * u + 16, "ㅅ", "end", 14) + T(x0 + 2 * u + 4, y0 + 2 * u + 16, "ㅇ", "start", 14);
    add(41, 146, "정육면체의 전개도를 회전시켜 얻은 입체도형을 자른 단면의 넓이",
      pp("한 모서리가 3cm인 오른쪽 정육면체의 전개도를 선분 ㅁㅇ을 회전축으로 하여 한 번 돌려 입체도형을 만들었다. 이 입체도형을 회전축을 품은 평면으로 자른 단면의 넓이를 구하여라. (원주율: 3.14)",
        svg(330, 232, "한 변이 3 cm인 정사각형 6개로 이루어진 정육면체의 전개도. 선분 ㅁㅇ은 가운데 세로선", s, 280)),
      "72 cm²",
      "<p>전개도는 한 변이 3 cm인 정사각형 6개입니다. 선분 ㅁㅇ을 축으로 돌리면, 가운데 가로로 놓인 정사각형 4개는 축 양쪽으로 2개씩 있어서 반지름이 6 cm이고 높이가 3 cm인 원기둥 모양이 되고, 위쪽과 아래쪽의 정사각형은 반지름이 3 cm이고 높이가 3 cm인 원기둥 모양이 됩니다.</p><p>회전축을 품은 평면으로 자른 단면은 가운데 직사각형 12×3=36 (cm²)와 위·아래 직사각형 6×3=18 (cm²) 2개로 이루어집니다.</p><p>따라서 단면의 넓이는 36+18+18=72 (cm²)입니다.</p>");
  })();

  // 42
  (() => {
    const u = 14, ax = 220, cy = 90;
    let s = `<rect x="${ax - 12 * u}" y="${cy - 3 * u}" width="${6 * u}" height="${6 * u}" style="fill:${FK};${S}"/>`
      + axisLine(ax, 8, 170) + T(ax, 18, "(가)", "middle", 13) + spin(ax - 1, 30).replace(/y=/g, "y=") + line(ax - 12 * u - 26, cy, ax + 24, cy, "stroke:#222;stroke-width:1px") + T(ax - 12 * u - 30, cy + 4, "(나)", "end", 13)
      + ra(ax, cy, -1, -1, 8) + dim(ax - 6 * u, cy, ax, cy, -8, "6cm", 4) + dim(ax - 12 * u, cy + 3 * u, ax - 6 * u, cy + 3 * u, 8, "6cm", 4);
    add(42, 146, "정사각형을 회전시켜 만든 회전체를 축에 수직인 평면으로 자른 단면의 넓이",
      pp("다음 그림과 같이 한 변의 길이가 6cm인 정사각형을 직선 (가)를 회전축으로 하여 1회전시켜 만든 회전체를 직선 (가)에 수직이고 직선 (나)를 품은 평면으로 자른 단면의 넓이를 구하여라. (원주율: 3.14)",
        svg(300, 186, "직선 (가)에서 6 cm 떨어진 한 변이 6 cm인 정사각형과, (가)에 수직인 직선 (나)", s, 320)),
      "339.12 cm²",
      "<p>정사각형은 회전축에서 6 cm 떨어져 있고, 가장 먼 변은 회전축에서 6+6=12 (cm) 떨어져 있습니다. 따라서 회전체는 가운데에 구멍이 뚫린 원기둥입니다.</p><p>(나)를 품고 회전축에 수직인 평면으로 자른 단면은 바깥 반지름이 12 cm, 안쪽 반지름이 6 cm인 도넛 모양입니다.</p><p>단면의 넓이는 12×12×3.14−6×6×3.14=452.16−113.04=339.12 (cm²)입니다.</p>");
  })();

  // 43
  (() => {
    const u = 28, ax = 210, y0 = 40, yM = y0 + 3 * u, yB = y0 + 6 * u;
    let s = poly([[ax, y0], [ax, yB], [ax - 6 * u, yB]], `fill:${FK};${S}`) + axisLine(ax, y0 - 22, yB + 22) + T(ax - 2, y0 - 30, "(가)", "middle", 13) + spin(ax + 1, y0 - 24)
      + line(ax - 6 * u - 40, yM, ax + 40, yM, "stroke:#222;stroke-width:1px") + T(ax - 6 * u - 44, yM + 4, "(나)", "end", 13)
      + ra(ax, yM, -1, -1, 8) + ra(ax, yB, -1, -1, 8)
      + dim(ax, y0, ax, yM, -10, "3 cm", 4) + dim(ax, yM, ax, yB, -10, "3 cm", 4) + dim(ax - 6 * u, yB, ax, yB, 9, "6 cm", 3);
    add(43, 146, "직각삼각형을 회전시켜 만든 회전체를 축에 수직인 평면으로 자른 단면의 넓이",
      pp("오른쪽 직각삼각형을 직선 (가)를 회전축으로 하여 1회전 시켜 만든 회전체를 직선 (가)에 수직이고 직선 (나)를 품은 평면으로 자른 단면의 넓이를 구하시오. (원주율: 3.14)",
        svg(340, 246, "직선 (가)에 한 변이 놓인 직각삼각형. 위쪽 3 cm, 아래쪽 3 cm, 밑변 6 cm이고, (가)에 수직인 직선 (나)가 중간 높이를 지난다", s, 320)),
      "28.26 cm²",
      "<p>직각삼각형의 한 변이 회전축 위에 있으므로 회전체는 원뿔입니다. 직선 (나)는 높이를 반으로 나누는 곳(꼭짓점에서 3 cm)을 지납니다.</p><p>그곳에서 삼각형의 폭은 밑변 6 cm의 절반인 3 cm이므로, 단면은 반지름이 3 cm인 원입니다.</p><p>단면의 넓이는 3×3×3.14=28.26 (cm²)입니다.</p>",
      { hold: HOLD });
  })();

  // 44
  (() => {
    const u = 26, y0 = 34;
    const ax1 = 120, H = 6 * u;
    let s = `<rect x="${ax1 - 2 * u}" y="${y0}" width="${2 * u}" height="${H}" style="fill:${FK};${S}"/>` + axisLine(ax1, y0 - 18, y0 + H + 18) + T(ax1, y0 - 24, "가", "middle", 15) + spin(ax1 + 14, y0 - 22)
      + T(ax1 - 2 * u - 6, y0 - 4, "ㄱ", "end", 13) + T(ax1 + 10, y0 - 4, "ㄹ", "start", 13) + T(ax1 - 2 * u - 6, y0 + H + 14, "ㄴ", "end", 13) + T(ax1 + 10, y0 + H + 14, "ㄷ", "start", 13)
      + T(ax1 - u, y0 - 12, "2 cm", "middle", 14) + dim(ax1 - 2 * u, y0, ax1 - 2 * u, y0 + H, 14, "6 cm", 4);
    const ax2 = 350, h2 = 4 * u, xb = ax2 - 4 * u, xm = ax2 - 2 * u;
    s += poly([[xm, y0 + 28], [ax2, y0 + 28], [ax2, y0 + 28 + h2], [xb, y0 + 28 + h2]], `fill:${FK};${S}`) + axisLine(ax2, y0 - 18, y0 + H + 18) + T(ax2, y0 - 24, "나", "middle", 15) + spin(ax2 + 14, y0 - 22)
      + T(xm - 6, y0 + 22, "ㅁ", "end", 13) + T(ax2 + 10, y0 + 22, "ㅇ", "start", 13) + T(xb - 6, y0 + 28 + h2 + 14, "ㅂ", "end", 13) + T(ax2 + 10, y0 + 28 + h2 + 14, "ㅅ", "start", 13)
      + dim(ax2, y0 + 28, ax2, y0 + 28 + h2, -10, "4 cm", 4) + T((xb + ax2) / 2, y0 + 28 + h2 + 24, "4 cm", "middle", 14);
    add(44, 146, "두 도형을 돌려 만든 회전체의 단면의 넓이가 같을 때 변의 길이",
      pp("다음 사각형 ㄱㄴㄷㄹ과 사다리꼴 ㅁㅂㅅㅇ을 직선 가와 직선 나를 회전축으로 하여 각각 한 번씩 돌려서 회전체를 얻었다. 이 두 회전체를 회전축을 품은 평면으로 잘랐더니 그 단면의 넓이가 서로 같았다. 사다리꼴 ㅁㅂㅅㅇ에서 변 ㅁㅇ의 길이는 몇 cm인가?",
        svg(440, f(y0 + H + 40), "직선 가에 한 변이 놓인 직사각형 ㄱㄴㄷㄹ(가로 2 cm, 세로 6 cm)과 직선 나에 한 변이 놓인 사다리꼴 ㅁㅂㅅㅇ(변 ㅇㅅ 4 cm, 변 ㅂㅅ 4 cm)", s, 400)),
      "2 cm",
      "<p>직사각형 ㄱㄴㄷㄹ을 돌리면 밑면의 반지름이 2 cm, 높이가 6 cm인 원기둥이 됩니다. 회전축을 품은 평면으로 자른 단면은 가로 4 cm, 세로 6 cm인 직사각형이므로 넓이는 4×6=24 (cm²)입니다.</p><p>사다리꼴 ㅁㅂㅅㅇ을 돌린 회전체의 단면은 사다리꼴과 그 대칭인 사다리꼴을 붙인 모양으로, 윗변이 (변 ㅁㅇ)×2, 아랫변이 4×2=8 (cm), 높이가 4 cm인 사다리꼴입니다.</p><p>변 ㅁㅇ을 □ cm라 하면 (□×2+8)×4÷2=24이므로 □×2+8=12, □=2입니다.</p>");
  })();

  // 45
  (() => {
    const k = 8, ax = 190, y0 = 34, Q = [ax, y0 + 20 * k], G = [ax - 19.2 * k, y0 + 5.6 * k], F = [ax - 9.6 * k, y0 + 12.8 * k], M = [(G[0] + Q[0]) / 2, (G[1] + Q[1]) / 2];
    const ang = Math.atan2(Q[1] - G[1], Q[0] - G[0]) * 180 / Math.PI;
    let s = `<g transform="translate(${f(M[0])} ${f(M[1])}) rotate(${f(ang)})"><path d="M-${12 * k} 0A${12 * k} ${3.4 * k} 0 0 1 ${12 * k} 0" style="fill:none;${DASH}"/><path d="M-${12 * k} 0A${12 * k} ${3.4 * k} 0 0 0 ${12 * k} 0" style="fill:${FL};${S}"/></g>`
      + poly([[ax, y0], G, Q], "fill:none;stroke:#222;stroke-width:1.6px") + axisLine(ax, y0 - 20, Q[1] + 26) + spin(ax + 1, y0 - 14)
      + line(ax, y0, F[0], F[1], DASH) + (() => { const ux = (G[0] - Q[0]) / 24, uy = (G[1] - Q[1]) / 24, vx = (ax - F[0]) / 16, vy = (y0 - F[1]) / 16; return pl([[F[0] + ux * 9, F[1] + uy * 9], [F[0] + ux * 9 + vx * 9, F[1] + uy * 9 + vy * 9], [F[0] + vx * 9, F[1] + vy * 9]], "fill:none;stroke:#222;stroke-width:1px"); })()
      + dot(G[0], G[1], 2.4) + T(G[0] - 8, G[1] - 4, "ㄱ", "end", 14)
      + dim(G[0], G[1], ax, y0, -14, "", 3) + T(ax - 8 * k, y0 - 12, "20 cm", "middle", 14) + T(F[0] + 20, F[1] - 22, "16 cm", "start", 14) + dim(G[0], G[1], Q[0], Q[1], 12, "24 cm", 4);
    add(45, 146, "원뿔의 한 모선을 축으로 돌릴 때 점이 움직인 거리",
      pp("오른쪽과 같이 원뿔의 한 모선을 회전축으로 하여 한 번 돌렸을 때, 점 ㄱ이 움직인 거리는 몇 cm인가? (원주율: 3.1)",
        svg(300, f(Q[1] + 44), "모선의 길이가 20 cm, 높이가 16 cm, 밑면의 지름이 24 cm인 원뿔. 한 모선이 회전축이고 점 ㄱ은 밑면의 둘레 위의 점", s, 300)),
      "119.04 cm",
      "<p>점 ㄱ은 회전축에서 일정한 거리를 두고 한 바퀴 도는 원을 그립니다. 그 원의 반지름은 점 ㄱ에서 회전축(모선)까지의 거리입니다.</p><p>꼭짓점, 회전축 위의 밑면의 점, 점 ㄱ을 이은 삼각형에서 밑변을 지름 24 cm로 보면 높이가 16 cm이므로 넓이는 24×16÷2=192 (cm²)입니다. 같은 삼각형에서 밑변을 모선 20 cm로 보면 높이는 192×2÷20=19.2 (cm)입니다.</p><p>따라서 점 ㄱ이 움직인 거리는 19.2×2×3.1=119.04 (cm)입니다.</p>");
  })();

  // 46
  (() => {
    const u = 22, ax = 150, y0 = 54;
    let s = `<rect x="${ax - 3 * u}" y="${y0}" width="${3 * u}" height="${8 * u}" style="fill:${FK};${S}"/>` + axisLine(ax, y0 - 8, y0 + 8 * u + 14) + T(ax, y0 - 22, "가", "middle", 17) + spin(ax + 1, y0 - 14)
      + dim(ax - 3 * u, y0, ax - 3 * u, y0 + 8 * u, 16, "8 cm", 4) + dim(ax - 3 * u, y0 + 8 * u, ax, y0 + 8 * u, 8, "3 cm", 3);
    add(46, 146, "직사각형을 일부분만 돌려 얻은 입체도형의 겉넓이",
      pp("오른쪽 직사각형을 직선 가를 회전축으로 하여 한 번 돌리는 데 2분이 걸린다. 같은 빠르기로 20초 동안 돌려 얻는 입체도형의 겉넓이는 몇 cm²인가? (원주율: 3.14)",
        svg(260, f(y0 + 8 * u + 40), "직선 가에 한 변이 놓인 가로 3 cm, 세로 8 cm인 직사각형", s, 240)),
      "82.54 cm²",
      "<p>2분은 120초이므로 20초 동안 돌리면 한 바퀴의 20÷120=1/6만큼, 곧 60° 돌립니다.</p><p>얻는 입체도형은 원기둥(밑면의 반지름 3 cm, 높이 8 cm)의 1/6 조각입니다. 옆면의 곡면은 3×2×3.14×8÷6=25.12 (cm²), 위·아래 부채꼴 모양의 밑면 2개는 3×3×3.14÷6×2=9.42 (cm²)입니다.</p><p>자른 면은 가로 3 cm, 세로 8 cm인 직사각형 2개이므로 3×8×2=48 (cm²)입니다.</p><p>따라서 겉넓이는 25.12+9.42+48=82.54 (cm²)입니다.</p>");
  })();

  // 47
  (() => {
    const u = 15.5, ax = 160, y0 = 40, yb = y0 + 12 * u;
    let s = poly([[ax, y0], [ax + 5 * u, y0], [ax, yb], [ax - 5 * u, yb]], `fill:${FK};${S}`) + axisLine(ax, y0 - 20, yb + 22) + spin(ax - 1, y0 - 14)
      + ra(ax, y0, 1, 1, 8) + ra(ax, yb, 1, -1, 8) + T(ax + 2.5 * u, y0 - 8, "5 cm", "middle", 14)
      + dim(ax, y0, ax, yb, 12, "", 4) + T(ax - 5 * u - 6, y0 + 6 * u + 4, "12 cm", "end", 14) + dim(ax + 5 * u, y0, ax, yb, -16, "13 cm", 4);
    add(47, 146, "평행사변형을 회전시켜 만든 회전체를 축을 품은 평면으로 자른 단면의 넓이",
      pp("오른쪽 평행사변형을 회전축을 중심으로 하여 한 번 돌려 얻는 회전체를 회전축을 품은 평면으로 잘랐을 때 생기는 단면의 넓이는 몇 cm²인가?",
        svg(320, f(yb + 40), "회전축 위에 위쪽 꼭짓점과 아래쪽 꼭짓점이 있고 윗변 5 cm, 높이 12 cm, 옆의 변 13 cm인 평행사변형", s, 280)),
      "90 cm²",
      "<p>평행사변형은 회전축의 양쪽에 걸쳐 있습니다. 회전축을 품은 평면으로 자른 단면은 이 평행사변형과, 그것을 회전축을 기준으로 뒤집은 도형을 합친 것입니다.</p><p>평행사변형의 넓이는 5×12=60 (cm²)이고 뒤집은 도형의 넓이도 60 cm²입니다. 두 도형이 겹치는 부분은 밑변이 12 cm(회전축)이고 높이가 5 cm인 두 삼각형을 합친 마름모 모양으로, 넓이는 12×5÷2=30 (cm²)입니다.</p><p>따라서 단면의 넓이는 60+60−30=90 (cm²)입니다.</p>");
  })();

  // 48
  (() => {
    const u = 15, ox = 70, oy = 40, ax = ox + 5 * u, yb = oy + 8 * u, Py = oy + 2 * u;
    let s = poly([[ox, oy], [ox, yb], [ox + 20 * u, yb]], `fill:${FL};${S}`) + axisLine(ax, oy - 22, yb + 26) + T(ax, oy - 28, "가", "middle", 17)
      + ra(ox, yb, 1, -1, 9) + line(ax, Py, ax + 5 * u, Py, DASH) + ra(ax + 5 * u, Py, -1, 1, 8) + line(ax + 5 * u, Py, ax + 5 * u, Py + 2 * u * 1, DASH)
      + T(ax + 2.5 * u, Py - 6, "5cm", "middle", 14) + T(ax + 5 * u + 6, Py + u + 6, "2cm", "start", 14)
      + dim(ox, oy, ox, yb, 14, "8cm", 4) + T(ax - 6, (Py + yb) / 2 + 5, "6cm", "end", 14)
      + dim(ax, yb, ox + 20 * u, yb, -10, "15cm", 3).replace(/<text/, "<text") + dim(ox, yb, ox + 20 * u, yb, 14, "20cm", 5);
    add(48, 146, "직각삼각형을 회전시켜 만든 회전체를 축을 품은 평면으로 자른 단면의 넓이",
      pp("다음 직각삼각형을 직선 가를 회전축으로 하여 한 번 돌려 얻은 입체도형을 회전축을 품은 평면으로 자른 단면의 넓이를 구하여라.",
        svg(420, f(yb + 56), "밑변 20 cm, 높이 8 cm인 직각삼각형. 회전축 가는 높이의 변에서 5 cm 떨어진 곳에서 밑변과 수직으로 만난다", s, 420)),
      "110 cm²",
      "<p>회전축 가는 직각삼각형의 밑변을 왼쪽 5 cm, 오른쪽 15 cm로 나눕니다. 축 오른쪽 삼각형은 밑변 15 cm, 높이 6 cm입니다. 축 왼쪽의 도형은 윗변 8 cm, 아랫변 6 cm, 높이 5 cm인 사다리꼴입니다.</p><p>단면은 축을 기준으로 왼쪽 도형과 오른쪽 도형을 서로 반대쪽에 그려 합친 모양입니다. 축에서 5 cm 안쪽에서는 사다리꼴이 삼각형을 모두 덮으므로 사다리꼴만 세고, 5 cm 바깥쪽은 삼각형의 남은 부분만 셉니다.</p><p>축의 한쪽 넓이는 (6+8)×5÷2=35 (cm²)와 삼각형의 남은 부분 10×4÷2=20 (cm²)를 더한 55 cm²이므로, 단면의 넓이는 55×2=110 (cm²)입니다.</p>");
  })();

  // =============== 147쪽 (인쇄 149쪽) 4. 원기둥과 원뿔의 겉넓이 49~56 ===============
  // 49
  (() => {
    const cx = 130, ty = 40, a = 80, b = 22, H = 120, by = ty + H, hr = 20, hb = 5.5;
    let s = cyl(cx, ty, a, b, H, { fill: FM }) + ell(cx, ty, hr, hb, `fill:${FK};${S}`) + line(cx - hr, ty, cx - hr, by, DASH) + line(cx + hr, ty, cx + hr, by, DASH) + ell(cx, by, hr, hb, `fill:none;${DASH}`)
      + line(cx, ty, cx + 30, ty - 20, "stroke:#222;stroke-width:1px") + T(cx + 32, ty - 24, "2 cm", "start", 15) + dot(cx, ty, 2) + dot(cx, by, 2.4) + line(cx, by, cx + a * 0.72, by + b * 0.7, "stroke:#222;stroke-width:1.2px") + T(cx + a * 0.8, by + 28, "8 cm", "start", 15)
      + dim(cx + a, ty, cx + a, by, -16, "12 cm", 6);
    add(49, 147, "가운데에 구멍이 뚫린 원기둥의 겉넓이",
      pp("오른쪽 입체도형의 겉넓이는 몇 cm²인가? (원주율: 3.1)",
        svg(330, f(by + b + 40), "밑면의 반지름이 8 cm, 높이가 12 cm인 원기둥의 가운데에 반지름이 2 cm인 구멍이 위아래로 뚫린 입체도형", s, 330)),
      "1116 cm²",
      "<p>위·아래 밑면은 반지름 8 cm인 원에서 반지름 2 cm인 구멍을 뺀 모양이므로 두 밑면의 넓이의 합은 (8×8×3.1−2×2×3.1)×2=(198.4−12.4)×2=372 (cm²)입니다.</p><p>바깥쪽 옆면의 넓이는 8×2×3.1×12=595.2 (cm²), 구멍의 안쪽 옆면의 넓이는 2×2×3.1×12=148.8 (cm²)입니다.</p><p>겉넓이는 372+595.2+148.8=1116 (cm²)입니다.</p>");
  })();

  // 50
  (() => {
    const x0 = 24, y0 = 20, W = 200, H = 110;
    let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:#fff;${S}"/>`
      + [[x0, y0, 1, 1], [x0 + W, y0, -1, 1], [x0, y0 + H, 1, -1], [x0 + W, y0 + H, -1, -1]].map(c => ra(c[0], c[1], c[2], c[3], 9)).join("") + dim(x0 + W, y0, x0 + W, y0 + H, -16, "11 cm", 5);
    add(50, 147, "앞에서 본 모양과 밑면의 넓이로 구하는 원기둥의 겉넓이",
      pp("오른쪽 도형은 어떤 원기둥을 앞에서 본 모양이다. 이 원기둥의 한 밑면의 넓이가 310cm²일 때 원기둥의 모든 면의 넓이의 합은 몇 cm²인지 구하여라. (원주율: 3.1)",
        svg(330, 150, "높이가 11 cm인 직사각형 모양의 앞에서 본 모양", s, 330)),
      "1302 cm²",
      "<p>한 밑면의 넓이가 310 cm²이므로 (반지름)×(반지름)×3.1=310에서 (반지름)×(반지름)=100, 반지름은 10 cm입니다. 앞에서 본 모양의 세로가 높이이므로 높이는 11 cm입니다.</p><p>두 밑면의 넓이의 합은 310×2=620 (cm²), 옆면의 넓이는 10×2×3.1×11=682 (cm²)입니다.</p><p>원기둥의 모든 면의 넓이의 합은 620+682=1302 (cm²)입니다.</p>");
  })();

  // 51
  (() => {
    const cx = 150, ty = 52, a = 84, b = 27, H = 130, d = 8 / 17 * H, by = ty + H;
    const Rr = [cx + a, ty], Fp = [cx, ty + b], C = [cx, ty], C2 = [cx, ty + d], R2 = [cx + a, ty + d], F2 = [cx, ty + b + d];
    let s = cyl(cx, ty, a, b, H, { fill: FM, noBack: true })
      + pth(`M${C[0]} ${C[1]}L${Rr[0]} ${Rr[1]}A${a} ${b} 0 0 1 ${Fp[0]} ${Fp[1]}Z`, `fill:#fff;stroke:none`)
      + poly([C, Rr, R2, C2], `fill:${FK};${S}`) + poly([C, Fp, F2, C2], `fill:${FD};${S}`)
      + pth(`M${C2[0]} ${C2[1]}L${R2[0]} ${R2[1]}A${a} ${b} 0 0 1 ${F2[0]} ${F2[1]}Z`, `fill:${FL};${S}`) + dot(cx, ty, 2.2)
      + pth(`M${cx - 26} ${ty}A26 9 0 1 1 ${cx + 2} ${ty + 9}`, "fill:none;stroke:#222;stroke-width:1px") + T(cx - 38, ty - 8, "270°", "end", 14)
      + line(cx, ty, cx + a, ty, DASH) + T(cx + a - 10, ty - 22, "11 cm", "start", 15) + pth(`M${cx + a - 8} ${ty - 14}L${cx + a * 0.6} ${ty - 2}`, TH)
      + dim(cx - a, ty, cx - a, by, 18, "17 cm", 6) + dim(R2[0], R2[1], cx + a, by, -14, "9 cm", 5);
    add(51, 147, "원기둥의 일부분인 입체도형의 겉넓이",
      pp("오른쪽 입체도형은 밑면의 반지름이 11cm이고 높이가 17cm인 원기둥의 일부분이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3)",
        svg(340, f(by + b + 14), "밑면의 반지름이 11 cm, 높이가 17 cm인 원기둥의 한쪽 부분을 중심각 90°만큼 위에서 파내어 남은 높이가 9 cm인 입체도형", s, 320)),
      "1892 cm²",
      "<p>원기둥 전체의 겉넓이는 11×11×3×2+11×2×3×17=726+1122=1848 (cm²)입니다.</p><p>위에서 ¼을 파내도 윗면은 줄어든 만큼 파낸 바닥면이 생겨서 밑면과 윗면의 넓이의 합은 변하지 않습니다. 파낸 높이는 17−9=8 (cm)입니다.</p><p>옆면은 파낸 부분만큼 11×2×3×8÷4=132 (cm²) 줄고, 파낸 곳의 직사각형 모양의 벽 2개가 11×8=88 (cm²)씩 생깁니다.</p><p>따라서 겉넓이는 1848−132+88×2=1892 (cm²)입니다.</p>");
  })();

  // 52
  (() => {
    const cx = 130, bot = 218;
    const lv = [[27 * 3 / 3 * 3, 60], [54, 40], [27, 20]]; // 반지름 비 3:2:1
    const R = [81, 54, 27], Hh = [54, 36, 18];
    let s = "", y = bot;
    for (let i = 0; i < 3; i += 1) { const a = R[i], b = a * 0.27, h = Hh[i]; s += cyl(cx, y - h, a, b, h, { fill: [FM, FL, FD][i] }); y -= h; }
    add(52, 147, "높이와 반지름이 다른 원기둥 모양의 블록 3개를 쌓은 입체도형의 겉넓이",
      pp("오른쪽 그림과 같이 높이가 각각 3cm, 6cm, 9cm이고 밑면 반지름의 길이의 비가 1 : 2 : 3인 원기둥 모양의 블록 3개로 입체도형을 만들었다. 가장 큰 원기둥의 한 밑면의 넓이가 254.34cm²일 때, 이 입체도형의 겉넓이를 구하여라. (원주율: 3.14)",
        svg(260, 250, "위에서부터 높이가 3 cm, 6 cm, 9 cm이고 밑면의 반지름의 비가 1 : 2 : 3인 원기둥 3개를 가운데를 맞추어 쌓은 입체도형", s, 230)),
      "1299.96 cm²",
      "<p>가장 큰 원기둥의 밑면의 넓이가 254.34 cm²이므로 (반지름)×(반지름)×3.14=254.34에서 반지름은 9 cm입니다. 반지름의 비가 1 : 2 : 3이므로 세 원기둥의 반지름은 위에서부터 3 cm, 6 cm, 9 cm입니다.</p><p>위에서 본 넓이와 아래에서 본 넓이는 각각 가장 큰 밑면의 넓이와 같으므로 254.34×2=508.68 (cm²)입니다.</p><p>옆면의 넓이는 (3×2×3.14×3)+(6×2×3.14×6)+(9×2×3.14×9)=56.52+226.08+508.68=791.28 (cm²)입니다.</p><p>겉넓이는 508.68+791.28=1299.96 (cm²)입니다.</p>");
  })();

  // 53
  (() => {
    const u = 38, ax = 200, y0 = 40;
    const cells = [[2, 0], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [1, 3]];
    let s = cells.map(([c, r]) => `<rect x="${ax - (3 - c) * u}" y="${y0 + r * u}" width="${u}" height="${u}" style="fill:${FM};${S}"/>`).join("") + axisLine(ax, y0 - 22, y0 + 4 * u + 24) + spin(ax + 1, y0 - 14);
    add(53, 147, "정사각형을 이어 붙인 도형을 돌려 얻은 입체도형의 겉넓이",
      pp("오른쪽 도형은 한 변이 3cm인 정사각형을 겹치지 않게 이어 붙여서 만든 것이다. 이 도형을 회전축을 중심으로 하여 한 번 돌려 얻은 입체도형의 겉넓이를 구하여라. (원주율: 3.1)",
        svg(290, f(y0 + 4 * u + 46), "한 변이 3 cm인 정사각형 7개를 이어 붙인 계단 모양의 도형과 오른쪽 변에 놓인 회전축", s, 260)),
      "1004.4 cm²",
      "<p>정사각형의 한 변이 3 cm이므로 회전축에서 정사각형까지의 거리는 3 cm, 6 cm, 9 cm 구간으로 나뉩니다. 맨 위 줄부터 반지름이 3 cm, 6 cm, 9 cm, 안쪽이 비어 있는 6 cm인 원기둥 모양이 쌓여 있으며 높이는 모두 3 cm입니다.</p><p>위에서 본 넓이는 9×9×3.1=251.1 (cm²), 아래에서 본 넓이도 251.1 cm²입니다. 옆면은 (3+6+9+6+3)×2×3.1×3=502.2 (cm²)입니다.</p><p>겉넓이는 251.1+251.1+502.2=1004.4 (cm²)입니다.</p>",
      { hold: HOLD });
  })();

  // 54
  (() => {
    const k = 0.48, X = v => 12 + v * k, Y = v => 4 + (v - 88) * k;
    const P = (x, y) => f(X(x)) + " " + f(Y(y));
    const Rf = 191, Cf = [306, 395], Cb = [431, 255];
    const hull = [];
    for (let t = 0; t <= 180; t += 6) { const a = t * Math.PI / 180; hull.push([Cf[0] + Rf * Math.cos(a), Cf[1] + Rf * Math.sin(a)]); }
    for (let t = 180; t >= 0; t -= 6) { const a = t * Math.PI / 180; hull.push([Cb[0] + Rf * Math.cos(a), Cb[1] + Rf * Math.sin(a)]); }
    const hl = hullOf(hull);
    const tr = pts => pts.map(p => [X(p[0]), Y(p[1])]);
    let s = poly(tr(hl), `fill:${FD};${S}`)
      + poly(tr([[497, 228], [622, 88], [622, 255], [497, 395]]), `fill:${FK};${S}`)
      + poly(tr([[115, 395], [497, 395], [622, 255], [240, 255]]), `fill:${FL};${S}`)
      + `<path d="M${P(115, 395)}A${Rf * k} ${Rf * k} 0 0 0 ${P(497, 395)}Z" style="fill:${FM};${S}"/>`
      + `<path d="M${P(330, 395)}L${P(497, 395)}L${P(497, 228)}A${167 * k} ${167 * k} 0 0 0 ${P(330, 395)}Z" style="fill:${FL};${S}"/>`
      + `<path d="M${P(497, 228)}L${P(622, 88)}A${167 * k} ${167 * k} 0 0 0 ${P(455, 255)}L${P(330, 395)}A${167 * k} ${167 * k} 0 0 1 ${P(497, 228)}Z" style="fill:${FM};${S}"/>`
      + `<path d="M${P(497, 395)}L${P(622, 255)}" style="${DASH}"/><path d="M${P(240, 255)}L${P(497, 255)}" style="${DASH}"/>`
      + ra(X(115), Y(395), 1, -1, 7) + ra(X(240), Y(255), 1, 1, 7);
    s += dim(X(115), Y(395), X(240), Y(255), -8, "11 cm", 3) + dim(X(115), Y(395), X(330), Y(395), 14, "9 cm", 4) + dim(X(455), Y(255), X(622), Y(255), 14, "7 cm", 4) + dim(X(622), Y(88), X(622), Y(255), -14, "7 cm", 4);
    add(54, 147, "반원기둥 위에 사분원기둥이 붙은 입체도형에 페인트를 칠한 넓이",
      pp("오른쪽 그림과 같은 입체도형의 겉면에 페인트를 칠하였다. 페인트를 칠한 부분의 넓이를 구하여라. (원주율: 3.1)",
        svg(380, 330, "평면 위의 폭이 16 cm, 길이가 11 cm인 반원기둥의 윗면 오른쪽에 반지름이 7 cm인 사분원기둥이 올려진 입체도형", s, 360)),
      "842.5 cm²",
      "<p>아래의 반원기둥은 밑면의 반지름이 16÷2=8 (cm), 길이가 11 cm입니다. 앞뒤 반원 2개의 넓이는 8×8×3.1=198.4 (cm²), 굽은 옆면은 8×2×3.1÷2×11=272.8 (cm²)입니다. 윗면은 16×11=176 (cm²)에서 위에 올려진 부분의 밑면 7×11=77 (cm²)을 뺀 99 cm²가 칠해집니다.</p><p>위의 사분원기둥은 반지름이 7 cm이고 길이가 11 cm입니다. 앞뒤 사분원 2개의 넓이는 7×7×3.1÷4×2=75.95 (cm²), 굽은 옆면은 7×2×3.1÷4×11=119.35 (cm²), 옆의 직사각형 면은 7×11=77 (cm²)입니다.</p><p>칠한 부분의 넓이는 198.4+272.8+99+75.95+119.35+77=842.5 (cm²)입니다.</p>");
  })();

  // 55
  (() => {
    const s0 = 8.4, R = 12 * s0, ri = 4 * s0, H = 15 * s0, k = 0.3, th = -20 * Math.PI / 180, cx = 180, cz = 60;
    const pr = (X, Y, Z) => [cx + X * Math.cos(th) + Y * Math.sin(th), cz + k * (-X * Math.sin(th) + Y * Math.cos(th)) + (H - Z)];
    const arc = (r, p0, p1, Z) => { const o = []; const n = Math.max(2, Math.round(Math.abs(p1 - p0) / 6)); for (let i = 0; i <= n; i += 1) { const a = (p0 + (p1 - p0) * i / n) * Math.PI / 180; o.push(pr(r * Math.cos(a), r * Math.sin(a), Z)); } return o; };
    const rev = a => a.slice().reverse();
    let s = "";
    // 안쪽 옆면(구멍): φ 160+..360
    s += poly(arc(ri, 160, 360, H).concat(rev(arc(ri, 160, 360, 0))), `fill:#555;${S}`);
    // 바깥 옆면 (φ 90~160)
    s += poly(arc(R, 90, 160, H).concat(rev(arc(R, 90, 160, 0))), `fill:#6d6d6d;${S}`);
    // 자른 면 A (φ=90, X=0, Y: ri..R)
    s += poly([pr(0, ri, H), pr(0, R, H), pr(0, R, 0), pr(0, ri, 0)], `fill:#e4e4e4;${S}`);
    // 자른 면 B (φ=0, Y=0, X: ri..R)
    s += poly([pr(ri, 0, H), pr(R, 0, H), pr(R, 0, 0), pr(ri, 0, 0)], `fill:#f1f1f1;${S}`);
    // 윗면
    s += poly(arc(R, 90, 360, H).concat(rev(arc(ri, 90, 360, H))), `fill:${FM};${S}`);
    // 치수
    const t1 = pr(-R, 0, H), t2 = pr(-ri, 0, H), t3 = pr(ri, 0, H), t4 = pr(R, 0, H);
    s += line(t1[0], t1[1] - 20, t2[0], t2[1] - 20, DASH) + T((t1[0] + t2[0]) / 2, t1[1] - 26, "8 cm", "middle", 14)
      + line(t2[0], t2[1] - 20, t3[0], t3[1] - 20, DASH) + T((t2[0] + t3[0]) / 2, t1[1] - 26, "8 cm", "middle", 14)
      + line(t3[0], t3[1] - 20, t4[0], t4[1] - 20, DASH) + T((t3[0] + t4[0]) / 2, t1[1] - 26, "8 cm", "middle", 14);
    const l0 = pr(-R, 0, H), l1 = pr(-R, 0, 0);
    s += dim(l0[0], l0[1], l1[0], l1[1], 18, "15 cm", 5);
    add(55, 147, "원기둥에서 중심이 같은 원기둥을 파낸 입체도형의 일부분의 겉넓이",
      pp("오른쪽 도형은 원기둥에서 중심이 같은 원기둥 1개를 파내어 만든 입체도형의 일부분이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3)",
        svg(380, 270, "높이가 15 cm이고 바깥 반지름이 12 cm, 안쪽 구멍의 반지름이 4 cm인 원기둥 모양의 통에서 ¼을 잘라 낸 입체도형", s, 360)),
      "1896 cm²",
      "<p>위에서 본 도형은 바깥 반지름 8+4=12 (cm), 안쪽 반지름 4 cm인 도넛 모양의 ¾입니다. 안쪽 구멍의 지름이 8 cm이므로 안쪽 반지름은 4 cm이고, 도넛의 폭은 8 cm입니다.</p><p>위·아래 면의 넓이의 합은 (12×12×3−4×4×3)×¾×2=576 (cm²)입니다. 바깥 옆면은 12×2×3×15×¾=810 (cm²), 안쪽 옆면은 4×2×3×15×¾=270 (cm²)입니다.</p><p>잘라 낸 곳의 면은 가로 8 cm, 세로 15 cm인 직사각형 2개이므로 8×15×2=240 (cm²)입니다.</p><p>겉넓이는 576+810+270+240=1896 (cm²)입니다.</p>");
  })();

  // 56
  (() => {
    const cx = 160, ty = 36, a = 100, b = 27, H = 100, by = ty + H;
    const holes = [[80, 0, 30], [60, 30, 50], [40, 50, 60]];
    let s = cyl(cx, ty, a, b, H, { fill: "#fff", noBack: true }) + ellBack(cx, by, a, b, DASH) + ell(cx, ty, a, b, `fill:#fff;${S}`);
    holes.forEach(([r, t, bt], i) => {
      const rb = r * 0.27;
      if (i === 0) s += ell(cx, ty, r, rb, `fill:none;${S}`);
      else s += ellFront(cx, ty + t, r, rb, DASH) + ellBack(cx, ty + t, r, rb, DASH);
      s += line(cx - r, ty + t, cx - r, ty + bt, DASH) + line(cx + r, ty + t, cx + r, ty + bt, DASH) + ellFront(cx, ty + bt, r, rb, DASH);
    });
    add(56, 147, "단계로 파낸 원기둥의 겉넓이",
      pp("오른쪽 그림은 밑면의 반지름이 10cm이고, 높이가 10cm인 원기둥에서 밑면의 반지름이 8cm, 높이가 3cm인 원기둥 모양으로 파내고, 또, 밑면의 반지름이 6cm, 높이가 2cm인 원기둥 모양, 밑면의 반지름이 4cm, 높이가 1cm인 원기둥 모양으로 각각 파낸 도형이다. 이 도형의 겉넓이를 구하여라. (원주율: 3.1)",
        svg(330, f(by + b + 14), "밑면의 반지름이 10 cm, 높이가 10 cm인 원기둥의 위쪽 가운데를 반지름 8 cm·깊이 3 cm, 반지름 6 cm·깊이 2 cm, 반지름 4 cm·깊이 1 cm인 원기둥 모양으로 차례로 파낸 도형", s, 320)),
      "1488 cm²",
      "<p>처음 원기둥의 겉넓이는 10×10×3.1×2+10×2×3.1×10=620+620=1240 (cm²)입니다.</p><p>파낸 부분은 위에서 본 넓이가 줄어드는 만큼 바닥면이 새로 생기므로 위쪽과 아래쪽 면의 넓이의 합은 변하지 않고, 파낸 곳의 옆면만 늘어납니다.</p><p>늘어나는 옆면의 넓이는 8×2×3.1×3+6×2×3.1×2+4×2×3.1×1=148.8+74.4+24.8=248 (cm²)입니다.</p><p>따라서 도형의 겉넓이는 1240+248=1488 (cm²)입니다.</p>");
  })();

  // 호 위의 점 배열 (중심 c, 반지름 r, 각도 p0→p1(도), 수학 좌표: y 위쪽)
  const arcPts = (cx, cy, r, p0, p1, n) => { const o = []; n = n || Math.max(4, Math.round(Math.abs(p1 - p0) / 6)); for (let i = 0; i <= n; i += 1) { const a = (p0 + (p1 - p0) * i / n) * Math.PI / 180; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; };

  // =============== 148쪽 (인쇄 150쪽) 57~64 ===============
  // 57
  (() => {
    const u = 16, ax = 230, y0 = 40;
    let s = `<rect x="${ax - 8 * u}" y="${y0}" width="${8 * u}" height="${12 * u}" style="fill:${FK};${S}"/>` + axisLine(ax, y0 - 22, y0 + 12 * u + 22) + spin(ax - 1, y0 - 16)
      + T(ax + 8, y0 - 24, "ㄱ", "start", 14) + T(ax + 8, y0 + 12 * u + 24, "ㄴ", "start", 14)
      + dim(ax - 8 * u, y0, ax, y0, -8, "8 cm", 3) + dim(ax - 8 * u, y0, ax - 8 * u, y0 + 12 * u, 22, "12 cm", 5);
    add(57, 148, "회전체를 6등분한 입체도형의 옆면의 넓이",
      pp("오른쪽 평면도형을 회전축을 중심으로 하여 한 번 돌려 입체도형을 만들었다. 이 입체도형을 회전축을 품은 평면으로 잘라서 6개의 똑같은 입체도형을 나눌 때, 한 입체도형의 옆면의 넓이를 구하여라. (원주율: 3.14)",
        svg(320, f(y0 + 12 * u + 40), "회전축에 한 변이 놓인 가로 8 cm, 세로 12 cm인 직사각형", s, 300)),
      "292.48 cm²",
      "<p>직사각형을 돌리면 밑면의 반지름이 8 cm, 높이가 12 cm인 원기둥이 되고, 이것을 6개로 똑같이 나눈 한 조각은 중심각이 60°인 부채꼴 모양의 밑면을 가진 기둥입니다.</p><p>굽은 옆면의 넓이는 8×2×3.14×12÷6=100.48 (cm²)이고, 잘라 낸 면은 가로 8 cm, 세로 12 cm인 직사각형 2개이므로 8×12×2=192 (cm²)입니다.</p><p>한 입체도형의 옆면의 넓이는 100.48+192=292.48 (cm²)입니다.</p>");
  })();

  // 58
  (() => {
    const u = 12.5, ax = 210, y0 = 44, hh = 7 * u;
    const A = [[ax - 4 * u, y0], [ax - 2 * u, y0], [ax - 2 * u, y0 + hh], [ax - 7 * u, y0 + hh]];
    let s = poly(A, `fill:${FM};${S}`) + axisLine(ax, y0 - 22, y0 + hh + 20) + spin(ax - 1, y0 - 18)
      + line(ax - 2 * u, y0, ax, y0, DASH) + line(ax - 2 * u, y0 + hh, ax, y0 + hh, DASH) + ra(ax - 2 * u, y0, 1, 1, 7) + ra(ax - 2 * u, y0 + hh, 1, -1, 7)
      + T(A[0][0] - 6, A[0][1] - 4, "ㄱ", "end", 14) + T(A[3][0] - 6, A[3][1] + 12, "ㄴ", "end", 14) + T(ax + 8, y0 + 4, "ㄹ", "start", 14) + T(ax + 8, y0 + hh + 14, "ㄷ", "start", 14)
      + dim(ax - 4 * u, y0, ax, y0, -10, "4 cm", 3) + dim(ax - 7 * u, y0 + hh, ax - 2 * u, y0 + hh, 10, "5 cm", 3) + dim(ax - 2 * u, y0 + hh, ax, y0 + hh, 10, "2 cm", 3)
      + T(A[0][0] - 36, y0 + hh / 2 + 4, "7 cm", "middle", 14) + dim(ax - 2 * u, y0, ax - 2 * u, y0 + hh, -7, "", 0);
    const bx = 430, B = [[bx - 7 * u, y0], [bx, y0], [bx, y0 + hh], [bx - 4 * u, y0 + hh]];
    s += poly(B, `fill:${FM};${S}`) + axisLine(bx, y0 - 22, y0 + hh + 20) + spin(bx - 1, y0 - 18) + ra(bx, y0, -1, 1, 7) + ra(bx, y0 + hh, -1, -1, 7)
      + T(B[0][0] - 6, B[0][1] - 4, "ㅁ", "end", 14) + T(bx + 8, y0 + 4, "ㅇ", "start", 14) + T(B[3][0] - 6, B[3][1] + 14, "ㅂ", "end", 14) + T(bx + 8, y0 + hh + 14, "ㅅ", "start", 14);
    add(58, 148, "합동인 두 평면도형을 돌려 만든 입체도형의 겉넓이의 차",
      pp("다음 두 평면도형을 각각 회전축을 중심으로 1회전 시켜 입체도형을 만들었다. 사각형 ㄱㄴㄷㄹ과 사각형 ㅁㅂㅅㅇ이 합동일 때, 두 입체도형의 겉넓이의 차를 구하여라. (원주율: 3.14)",
        svg(520, f(y0 + hh + 48), "회전축에서 2 cm 떨어진 사다리꼴 ㄱㄴㄷㄹ(윗변 4 cm, 아랫변 5 cm, 높이 7 cm)과 회전축에 한 변이 놓인 합동인 사다리꼴 ㅁㅂㅅㅇ", s, 520)),
      "62.8 cm²",
      "<p>두 사다리꼴은 합동이므로 비스듬한 변을 돌려 만든 옆면의 넓이는 서로 같습니다.</p><p>사각형 ㄱㄴㄷㄹ을 돌린 입체도형은 가운데가 뚫려 있어서, 윗면과 아랫면은 반지름이 4 cm와 2 cm, 7 cm와 2 cm인 도넛 모양(4×4×3.14−2×2×3.14=37.68, 7×7×3.14−2×2×3.14=141.3)이고, 뚫린 곳의 안쪽 옆면(2×2×3.14×7=87.92)이 더 있습니다. 이 세 면의 넓이의 합은 266.9 cm²입니다.</p><p>사각형 ㅁㅂㅅㅇ을 돌린 입체도형의 윗면과 아랫면은 반지름이 7 cm와 4 cm인 원(7×7×3.14=153.86, 4×4×3.14=50.24)이므로 두 면의 넓이의 합은 204.1 cm²입니다.</p><p>따라서 겉넓이의 차는 266.9−204.1=62.8 (cm²)입니다.</p>");
  })();

  // 59
  (() => {
    const u = 10, cx = 150, x1 = cx - 5.8 * u, x2 = cx + 5.8 * u, ft = 24, fb = ft + 10 * u, ay = fb + 110;
    const st = arcPts(cx, ay, 6 * u, -165, -15, 30).map(p => [p[0], p[1]]);
    // 위에서 본 모양: 꼭짓점(cx, ay), 반지름 6, 중심각 150° (위쪽이 호)
    const pts = [[cx, ay]].concat(arcPts(cx, ay, 6 * u, 195, 345, 30).map(p => [p[0], p[1]]));
    let s = `<rect x="${f(x1)}" y="${ft}" width="${f(x2 - x1)}" height="${10 * u}" style="fill:${FL};${S}"/>` + line(cx, ft, cx, fb, S)
      + dim(x2, ft, x2, fb, -10, "10cm", 4) + T(x1 - 28, ft + 52, "(정면)", "middle", 14) + T(x1 - 28, ay - 28, "(위)", "middle", 14)
      + poly(pts, `fill:${FL};${S}`)
      + line(x1, fb, x1, ay - 6 * u * Math.cos(75 * Math.PI / 180), DASH) + line(cx, fb, cx, ay - 6 * u, DASH) + line(x2, fb, x2, ay - 6 * u * Math.cos(75 * Math.PI / 180), DASH)
      + T(cx, ay - 8, "150°", "middle", 13) + T(x2 + 6, ay + 14, "6cm", "start", 14);
    add(59, 148, "정면과 위에서 본 모양으로 알 수 있는 기둥의 겉넓이",
      pp("오른쪽 그림은 기둥 모양의 입체도형을 정면과 위에서 본 모양이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3.14)",
        svg(330, f(ay + 36), "정면에서 본 모양은 높이 10 cm인 직사각형이고, 위에서 본 모양은 반지름 6 cm, 중심각 150°인 부채꼴", s, 320)),
      "371.2 cm²",
      "<p>위에서 본 모양이 반지름 6 cm, 중심각 150°인 부채꼴이므로 이 입체도형은 밑면이 부채꼴이고 높이가 10 cm인 기둥입니다.</p><p>두 밑면의 넓이의 합은 6×6×3.14×150/360×2=94.2 (cm²)입니다. 부채꼴의 호의 길이는 6×2×3.14×150/360=15.7 (cm)이므로 옆면의 넓이는 (15.7+6+6)×10=277 (cm²)입니다.</p><p>겉넓이는 94.2+277=371.2 (cm²)입니다.</p>");
  })();

  // 60
  (() => {
    const cx = 130, ty = 36, a = 62, b = 17, H = 144, by = ty + H;
    let s = cyl(cx, ty, a, b, H, { fill: FM, noBack: true }) + ell(cx, ty, a, b, `fill:${FL};${S}`)
      + line(cx - a, ty, cx + a, ty, "stroke:#222;stroke-width:1.8px") + line(cx, ty - b, cx, ty + b, "stroke:#222;stroke-width:1.8px") + line(cx, ty + b, cx, by + b, "stroke:#222;stroke-width:3px;stroke-linecap:butt")
      + line(cx - a, by, cx + a, by, DASH) + ellBack(cx, by, a, b, DASH) + line(cx, by - b, cx, by + b, DASH)
      + dot(cx, ty, 2.2) + T(cx - a - 8, ty - 22, "5 cm", "end", 15) + pth(`M${cx - a - 6} ${ty - 18}L${cx - a * 0.45} ${ty - 4}`, TH) + dim(cx - a, ty, cx - a, by, 20, "12 cm", 6);
    add(60, 148, "원기둥을 4등분한 도형 4개의 겉넓이의 합",
      pp("오른쪽 입체도형은 원기둥을 4등분한 것이다. 이때, 나뉘어진 도형 4개의 겉넓이의 합을 구하여라. (원주율: 3)",
        svg(300, f(by + b + 14), "밑면의 반지름이 5 cm, 높이가 12 cm인 원기둥을 회전축을 품은 두 평면으로 4등분한 그림", s, 280)),
      "990 cm²",
      "<p>4등분하기 전 원기둥의 밑면의 반지름은 5 cm, 높이는 12 cm입니다. 4조각의 위·아래 면의 넓이의 합은 원기둥의 두 밑면의 넓이의 합과 같으므로 5×5×3×2=150 (cm²)입니다.</p><p>4조각의 굽은 옆면의 넓이의 합은 원기둥의 옆면의 넓이와 같으므로 5×2×3×12=360 (cm²)입니다.</p><p>잘라 낸 면은 가로 5 cm, 세로 12 cm인 직사각형이 조각마다 2개씩, 모두 8개이므로 5×12×8=480 (cm²)입니다.</p><p>겉넓이의 합은 150+360+480=990 (cm²)입니다.</p>");
  })();

  // 61
  (() => {
    const u = 11.5, dx = 0.5 * u, dy = 0.42 * u, X0 = 50, Y0 = 232;
    const P = (x, y, z) => [X0 + x * u + y * dx, Y0 - z * u - y * dy];
    const arcp = (cx, cy, r, p0, p1, z) => arcPts(cx, cy, r, p0, p1, 14).map(p => P(p[0], p[1], z));
    // 밑면 경계: 앞쪽 모서리(0,0)와 (10,0)의 호만 앞면으로 보임
    const boundary = z => arcp(0, 0, 5, 0, 90, z).concat(arcp(0, 10, 5, 270, 360, z)).concat(arcp(10, 10, 5, 180, 270, z)).concat(arcp(10, 0, 5, 90, 180, z));
    // 위에서 본 별 모양 (시작: (5,0) → 0,5 ...)
    const topB = z => arcp(0, 0, 5, 0, 90, z).concat(arcp(0, 10, 5, -90, 0, z)).concat(arcp(10, 10, 5, 180, 270, z).reverse().reverse()).concat(arcp(10, 0, 5, 90, 180, z));
    const box = (z0, z1) => [[0, 0], [10, 0], [10, 10], [0, 10]];
    let s = "";
    const wire = `stroke:#222;stroke-width:1px;stroke-dasharray:3 3`;
    // 바깥 직육면체(점선)
    const B0 = [[0, 0], [10, 0], [10, 10], [0, 10]].map(p => P(p[0], p[1], 0)), B1 = [[0, 0], [10, 0], [10, 10], [0, 10]].map(p => P(p[0], p[1], 15));
    s += poly(B0, `fill:none;${wire}`) + poly(B1, `fill:none;${wire}`) + [0, 1, 2, 3].map(i => line(B0[i][0], B0[i][1], B1[i][0], B1[i][1], wire)).join("");
    // 굽은 옆면: 앞쪽 두 호(코너 (0,0), (10,0))를 앞에서 보이게, 뒤 호는 점선 외곽만
    const arcFace = (cx, cy, p0, p1) => { const t = arcp(cx, cy, 5, p0, p1, 15), b = arcp(cx, cy, 5, p0, p1, 0); return poly(t.concat(b.slice().reverse()), `fill:${FD};${S}`); };
    s += arcFace(0, 10, 270, 360) + arcFace(10, 10, 180, 270) + arcFace(0, 0, 0, 90) + arcFace(10, 0, 90, 180);
    // 윗면(별 모양)
    const star = arcp(0, 0, 5, 0, 90, 15).concat(arcp(10, 0, 5, 90, 180, 15).reverse().reverse());
    // 별 모양 경계 순서: (5,0)->(0,5)[코너(0,0)], (0,5)->(5,10)[코너(0,10)], (5,10)->(10,5)[코너(10,10)], (10,5)->(5,0)[코너(10,0)]
    const st = arcp(0, 0, 5, 0, 90, 15).concat(arcp(0, 10, 5, -90, 0, 15)).concat(arcp(10, 10, 5, 180, 270, 15).slice().reverse().reverse()).concat(arcp(10, 0, 5, 90, 180, 15));
    s += poly(arcp(0, 0, 5, 0, 90, 15).concat(arcp(0, 10, 5, 270, 360, 15)).concat(arcp(10, 10, 5, 180, 270, 15)).concat(arcp(10, 0, 5, 90, 180, 15)), `fill:${FL};${S}`);
    const c = P(0, 0, 15);
    s += dim(P(10, 0, 0)[0], P(10, 0, 0)[1], P(10, 0, 15)[0], P(10, 0, 15)[1], -14, "15 cm", 5) + T(P(5, 0, 0)[0], P(5, 0, 0)[1] + 18, "10 cm", "middle", 14) + T(P(10, 5, 0)[0] + 18, P(10, 5, 0)[1] + 14, "10 cm", "start", 14)
      + line(P(0, 0, 15)[0], P(0, 0, 15)[1], P(5, 0, 15)[0], P(5, 0, 15)[1], "stroke:#222;stroke-width:1.4px") + T(P(2.5, 0, 15)[0] - 4, P(2.5, 0, 15)[1] - 8, "5 cm", "middle", 14);
    add(61, 148, "정사각형에서 사분원을 잘라 낸 모양을 밑면으로 하는 기둥의 겉넓이",
      pp(`오른쪽 입체도형의 밑면은 정사각형에서 반지름이 5cm인 원의 ${ff(1, 4)}만큼씩 겹치지 않게 4번 잘라낸 모양이다. 이 입체도형의 겉넓이는 몇 cm²인가? (원주율: 3.14)`,
        svg(330, 270, "한 변이 10 cm인 정사각형의 네 모서리에서 반지름이 5 cm인 원의 4분의 1씩을 잘라 낸 모양을 밑면으로 하고 높이가 15 cm인 기둥", s, 330)),
      "514 cm²",
      "<p>밑면은 한 변이 10 cm인 정사각형에서 반지름이 5 cm인 사분원 4개를 잘라 낸 모양입니다. 사분원 4개는 반지름이 5 cm인 원 1개와 같으므로 밑면 한 개의 넓이는 10×10−5×5×3.14=21.5 (cm²)이고, 두 밑면의 넓이의 합은 43 cm²입니다.</p><p>옆면의 가로는 밑면의 둘레이고, 호 4개의 길이의 합은 5×2×3.14=31.4 (cm)입니다. 옆면의 넓이는 31.4×15=471 (cm²)입니다.</p><p>겉넓이는 43+471=514 (cm²)입니다.</p>");
  })();

  // 62
  (() => {
    const u = 22, ax = 250, y0 = 52;
    const Pp = [[0, 0], [5, 0], [5, 10], [3, 10], [3, 7], [2, 7], [2, 3], [0, 3]].map(p => [ax - p[0] * u, y0 + (10 - p[1]) * u]);
    let s = poly(Pp, `fill:${FM};${S}`) + axisLine(ax, y0 - 30, y0 + 10 * u + 26) + T(ax, y0 - 38, "가", "middle", 17) + spin(ax + 1, y0 - 26)
      + [[0, 0, 1, -1], [5, 0, -1, -1]].map(c => "").join("")
      + ra(ax - 5 * u, y0, 1, 1, 7) + ra(ax - 3 * u, y0, -1, 1, 7) + ra(ax - 3 * u, y0 + 3 * u, 1, -1, 7) + ra(ax - 2 * u, y0 + 3 * u, 1, 1, 7) + ra(ax - 2 * u, y0 + 7 * u, 1, -1, 7)
      + ra(ax - 5 * u, y0 + 10 * u, 1, -1, 7) + ra(ax, y0 + 10 * u, -1, -1, 7) + ra(ax, y0 + 7 * u, -1, 1, 7)
      + dim(ax - 5 * u, y0, ax - 3 * u, y0, -10, "2 cm", 3) + dim(ax - 5 * u, y0, ax - 5 * u, y0 + 10 * u, 22, "10 cm", 5) + dim(ax - 5 * u, y0 + 10 * u, ax, y0 + 10 * u, 10, "5 cm", 3)
      + dim(ax, y0 + 7 * u, ax, y0 + 10 * u, -12, "3 cm", 5) + T(ax + 32, y0 + 2.2 * u, "3 cm", "start", 14) + pth(`M${f(ax + 30)} ${f(y0 + 2.2 * u - 4)}Q${f(ax - 2 * u)} ${f(y0 + 2.2 * u - 30)} ${f(ax - 3 * u + 3)} ${f(y0 + 1.6 * u)}`, `fill:none;${TH}`)
      + T(ax + 32, y0 + 4.3 * u, "1 cm", "start", 14) + pth(`M${f(ax + 30)} ${f(y0 + 4.3 * u - 4)}Q${f(ax - 1.2 * u)} ${f(y0 + 4.3 * u - 28)} ${f(ax - 2.5 * u + 2)} ${f(y0 + 3 * u + 3)}`, `fill:none;${TH}`);
    add(62, 148, "계단 모양의 평면도형을 회전시켜 만든 입체도형의 겉넓이",
      pp("오른쪽 평면도형을 직선 가를 회전축으로 하여 한 번 돌려 얻은 입체도형의 겉넓이를 구하여라. (원주율: 3)",
        svg(380, f(y0 + 10 * u + 46), "직선 가를 회전축으로 하는 평면도형. 높이 10 cm, 밑변 5 cm, 윗변 2 cm이고 오른쪽이 계단 모양으로 들어간 도형", s, 340)),
      "552 cm²",
      "<p>평면도형을 돌리면 반지름이 5 cm이고 높이가 10 cm인 원기둥의 위쪽에, 반지름이 3 cm이고 깊이가 3 cm인 구멍과 그 아래 반지름이 2 cm이고 깊이가 4 cm인 구멍이 파인 모양이 됩니다.</p><p>위에서 보이는 면(윗면의 고리 모양, 계단 모양의 면, 구멍의 바닥)을 모두 합하면 반지름 5 cm인 원 하나의 넓이와 같으므로 5×5×3=75 (cm²)이고, 아래쪽 밑면도 75 cm²입니다.</p><p>바깥쪽 옆면은 5×2×3×10=300 (cm²), 구멍의 옆면은 3×2×3×3=54 (cm²)와 2×2×3×4=48 (cm²)입니다.</p><p>겉넓이는 75+75+300+54+48=552 (cm²)입니다.</p>");
  })();

  // 63
  (() => {
    const u = 12, X0 = 72, Y0 = 240, ex = 5.0, ey = 4.2;
    const P = (x, y, d) => [X0 + x * u + d * ex, Y0 - y * u - d * ey];
    const topFront = arcPts(2, 10, 2, 180, 0, 15).concat(arcPts(6, 10, 2, 180, 360, 15).map(p => p)); // 앞면 윗선: 왼쪽 볼록, 오른쪽 오목
    // 앞면 윤곽 (x,y): (0,0) → (0,10) → 볼록 반원(2,10) 위쪽 → (4,10) → 오목 반원(6,10) 아래쪽 → (8,10) → (8,0) → 아래 오목 반원(4,0) 위쪽(안쪽)
    const prof = [[0, 0], [0, 10]].concat(arcPts(2, 10, 2, 180, 0, 15)).concat(arcPts(6, 10, 2, 180, 360, 15)).concat([[8, 10], [8, 0]]).concat(arcPts(4, 0, 4, 0, 180, 30));
    const front = prof.map(p => P(p[0], p[1], 0)), back = prof.map(p => P(p[0], p[1], 9));
    let s = "";
    // 오른쪽 옆면
    s += poly([P(8, 0, 0), P(8, 10, 0), P(8, 10, 9), P(8, 0, 9)], `fill:${FD};${S}`);
    // 위쪽 굽은 면: 윗선을 앞에서 뒤로 쓸어 만든 면
    const topLine = arcPts(2, 10, 2, 180, 0, 15).concat(arcPts(6, 10, 2, 180, 360, 15));
    s += poly(topLine.map(p => P(p[0], p[1], 0)).concat(topLine.slice().reverse().map(p => P(p[0], p[1], 9))), `fill:${FM};${S}`);
    // 앞면
    s += poly(front, `fill:${FL};${S}`);
    // 아래 오목한 터널 안쪽(뒤쪽으로 보이는 곡면): 점선으로 뒤쪽 호 표시
    s += poly(arcPts(4, 0, 4, 0, 180, 30).map(p => P(p[0], p[1], 9)), "fill:none;" + DASH);
    s += dim(P(0, 0, 0)[0], P(0, 0, 0)[1], P(0, 10, 0)[0], P(0, 10, 0)[1], -14, "10 cm", 5) + dim(P(0, 0, 0)[0], P(0, 0, 0)[1], P(8, 0, 0)[0], P(8, 0, 0)[1], 14, "8 cm", 5)
      + dim(P(8, 0, 0)[0], P(8, 0, 0)[1], P(8, 0, 9)[0], P(8, 0, 9)[1], 12, "9 cm", 5) + T(P(2, 12, 0)[0] - 16, P(2, 12, 0)[1] + 2, "4 cm", "end", 14);
    add(63, 148, "단면이 곡선으로 이루어진 기둥의 겉넓이",
      pp("오른쪽 입체도형의 겉넓이를 구하여라. (원주율: 3)",
        svg(360, 300, "앞면이 가로 8 cm, 세로 10 cm인 직사각형에서 아래쪽 가운데가 지름 8 cm인 반원 모양으로 파이고, 위쪽은 왼쪽이 반지름 2 cm의 반원만큼 볼록하며 오른쪽이 같은 크기만큼 오목한 모양이고 앞뒤 길이가 9 cm인 기둥", s, 320)),
      "508 cm²",
      "<p>이 입체도형은 앞면의 모양이 밑면인 기둥이고, 높이(앞뒤 길이)는 9 cm입니다.</p><p>밑면의 넓이는 8×10=80 (cm²)에 위쪽 왼쪽의 볼록한 반원 2×2×3÷2=6 (cm²)을 더하고, 위쪽 오른쪽의 오목한 반원 6 cm²와 아래쪽의 반원 4×4×3÷2=24 (cm²)를 빼면 80+6−6−24=56 (cm²)입니다. 두 밑면의 넓이의 합은 112 cm²입니다.</p><p>밑면의 둘레는 양옆의 변 10+10=20 (cm), 위쪽의 곡선 2×2×3÷2×2=12 (cm), 아래쪽의 곡선 4×2×3÷2=12 (cm)를 더한 44 cm이므로 옆면의 넓이는 44×9=396 (cm²)입니다.</p><p>겉넓이는 112+396=508 (cm²)입니다.</p>");
  })();

  // 64
  (() => {
    const u = 15, X0 = 70, Y0 = 220, ex = 5.2, ey = 3.4;
    const P = (x, y, d) => [X0 + x * u + d * ex, Y0 - y * u - d * ey];
    const prof = [[0, 0], [0, 8], [4, 8], [4, 4], [8, 4]].concat(arcPts(12, 4, 4, 180, 270, 12)).concat([[12, 0]]);
    const prof2 = [[0, 0], [0, 8], [4, 8], [4, 4], [8, 4]].concat(arcPts(12, 4, 4, 180, 270, 12)).concat([[12, 0]]);
    const front = prof.map(p => P(p[0], p[1], 0));
    let s = "";
    // 위쪽 면들: 위 계단 윗면, 가운데 윗면
    s += poly([P(0, 8, 0), P(4, 8, 0), P(4, 8, 6), P(0, 8, 6)], `fill:${FM};${S}`);
    s += poly([P(4, 8, 0), P(4, 4, 0), P(4, 4, 6), P(4, 8, 6)], `fill:${FD};${S}`);
    s += poly([P(4, 4, 0), P(8, 4, 0), P(8, 4, 6), P(4, 4, 6)], `fill:${FM};${S}`);
    // 오목한 곡면 (뒤로 쓸어 만든 면)
    const arc0 = arcPts(12, 4, 4, 180, 270, 12);
    s += poly(arc0.map(p => P(p[0], p[1], 0)).concat(arc0.slice().reverse().map(p => P(p[0], p[1], 6))), `fill:${FD};${S}`);
    s += poly([P(12, 0, 0), P(12, 0, 6), P(12, 4, 6), P(12, 4, 0)].slice(0, 0), "fill:none");
    // 바닥 오른쪽 옆면
    s += poly([P(12, 0, 0), P(12, 0, 6), P(12, 4, 6)].slice(0, 0), "fill:none");
    // 앞면
    s += poly(front, `fill:${FL};${S}`);
    s += dim(P(0, 0, 0)[0], P(0, 0, 0)[1], P(0, 8, 0)[0], P(0, 8, 0)[1], -14, "8 cm", 5) + dim(P(0, 0, 0)[0], P(0, 0, 0)[1], P(12, 0, 0)[0], P(12, 0, 0)[1], 14, "12 cm", 5)
      + dim(P(12, 0, 0)[0], P(12, 0, 0)[1], P(12, 0, 6)[0], P(12, 0, 6)[1], 10, "6 cm", 4) + T(P(2, 8, 0)[0], P(2, 8, 0)[1] + 18, "4 cm", "middle", 13) + T(P(4, 6, 0)[0] + 18, P(4, 6, 0)[1] + 4, "4 cm", "start", 13) + T(P(6, 4, 0)[0], P(6, 4, 0)[1] + 16, "4 cm", "middle", 13);
    add(64, 148, "입체도형에서 페인트를 칠한 부분의 넓이 (바닥면 포함)",
      pp("오른쪽 입체도형의 겉면에 페인트를 칠했다. 페인트를 칠한 부분의 넓이는 몇 cm²인가? (단, 바닥면도 페인트를 칠하며, 원주율은 3으로 계산한다.)",
        svg(370, 270, "앞면이 높이 8 cm, 아래 12 cm인 ㄴ자 모양이고 오른쪽 끝이 반지름 4 cm의 사분원만큼 오목하게 파인, 앞뒤 길이가 6 cm인 입체도형", s, 320)),
      "332 cm²",
      "<p>이 입체도형은 앞면의 모양이 밑면인 기둥이고, 높이(앞뒤 길이)는 6 cm입니다.</p><p>밑면의 넓이는 4×8+8×4=64 (cm²)에서 반지름 4 cm인 사분원 4×4×3÷4=12 (cm²)를 뺀 52 cm²이므로 두 밑면의 넓이의 합은 104 cm²입니다.</p><p>밑면의 둘레는 8+4+4+4+(4×2×3÷4=6)+12=38 (cm)이므로 옆면의 넓이는 38×6=228 (cm²)입니다.</p><p>페인트를 칠한 부분의 넓이는 104+228=332 (cm²)입니다.</p>");
  })();
})(window);
