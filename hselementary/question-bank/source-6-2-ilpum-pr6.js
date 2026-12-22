// 2026-12-21: 일품 6-2 확인학습 묶음 pr6 — 6단원 원기둥, 원뿔, 구. PDF 170~177쪽(인쇄 176~183쪽) 확인학습 1~60번. (177쪽이 마지막 쪽: 60번 뒤에 문항 없음)
// 키: 6-2i-u6-p{교재 PDF 쪽}-practice-{번호}. 답지가 없어 모든 문항을 직접 풀고 다른 방법으로 한 번 더 검산했다.
// 그림: 검정·회색만, 글자 stroke 없음·굵기 400, 숨은 모서리 점선, 보이는 모서리 실선, 면은 불투명(흰색·옅은 회색 채움).
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  const f = n => Math.round(n * 100) / 100;
  const p = s => `<p>${s}</p>`;
  const INK = "#222";
  const sv = (w, h, label, body, max) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max || w}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const T = (x, y, s, fs = 13, anchor = "middle") => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="${anchor}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const L = (x1, y1, x2, y2, w = 1.4, dash = "") => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${INK}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const PL = (pts, w = 1.4, fill = "none", dash = "", close = false) => `<${close ? "polygon" : "polyline"} points="${pts.map(q => f(q[0]) + "," + f(q[1])).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const PG = (pts, fill = "#fff", w = 1.4, dash = "") => PL(pts, w, fill, dash, true);
  const E = (cx, cy, rx, ry, fill = "none", w = 1.4, dash = "") => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${INK}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const C = (cx, cy, r, fill = "#fff", w = 1.4) => E(cx, cy, r, r, fill, w);
  // 아래쪽 반타원: 앞(실선) / 뒤(점선)
  const front = (cx, cy, rx, ry, w = 1.4) => `<path d="M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 0 ${f(cx + rx)} ${f(cy)}" fill="none" stroke="${INK}" stroke-width="${w}"/>`;
  const back = (cx, cy, rx, ry, w = 1) => `<path d="M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-dasharray="3 3"/>`;
  const Q = (a, b, off, w = 1, dash = "3 3") => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return `<path d="M${f(a[0])} ${f(a[1])}Q${f(mx + dy / l * off * 2)} ${f(my - dx / l * off * 2)} ${f(b[0])} ${f(b[1])}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-dasharray="${dash}"/>`; };
  const lead = (a, b) => `<path d="M${f(a[0])} ${f(a[1])}Q${f((a[0] + b[0]) / 2)} ${f(b[1])} ${f(b[0])} ${f(b[1])}" fill="none" stroke="${INK}" stroke-width=".9"/>`;
  const dot = (x, y, r = 2) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${INK}" stroke="none"/>`;
  const rt = (x, y, dx, dy, s = 7) => `<path d="M${f(x + dx * s)} ${f(y)}L${f(x + dx * s)} ${f(y + dy * s)}L${f(x)} ${f(y + dy * s)}" fill="none" stroke="${INK}" stroke-width=".9"/>`;
  // 원기둥: 윗면 중심 (cx,ty), 반지름 rx, 타원 ry, 높이 h
  const cyl = (cx, ty, rx, ry, h, o = {}) => PG([[cx - rx, ty], [cx - rx, ty + h], [cx + rx, ty + h], [cx + rx, ty]], "#f2f2f2", 0) +
    back(cx, ty + h, rx, ry) + L(cx - rx, ty, cx - rx, ty + h) + L(cx + rx, ty, cx + rx, ty + h) + front(cx, ty + h, rx, ry) + E(cx, ty, rx, ry, "#fff");
  // 원뿔: 꼭짓점 (cx,ty), 밑면 중심 (cx,by)
  const cone = (cx, ty, by, rx, ry, o = {}) => PG([[cx, ty], [cx - rx, by], [cx + rx, by]], "#f2f2f2", 0) + back(cx, by, rx, ry) +
    L(cx, ty, cx - rx, by) + L(cx, ty, cx + rx, by) + front(cx, by, rx, ry);
  const rect = (x, y, w, h, fill = "#f2f2f2", sw = 1.4) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const G = "확인학습";
  const put = (pdf, no, name, prompt, answer, solution, extra) => {
    R[`6-2i-u6-p${pdf}-practice-${no}`] = Object.assign({ unit: 6, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer, solution }, extra || {});
  };
  const copy = (pdf, no, name, copyOf) => {
    R[`6-2i-u6-p${pdf}-practice-${no}`] = { unit: 6, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: G, name, copyOf };
  };
  const hold = (pdf, no, name, prompt) => {
    R[`6-2i-u6-p${pdf}-practice-${no}`] = { unit: 6, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer: "-", solution: "-", hold: true };
  };
  const cm = "cm", cm2 = "cm²";
  const net = (cx0, ry0, rw, rh, r, o = {}) => ""; // 자리 표시(사용하지 않음)
  // 전개도 그림: 직사각형(x,y,w,h) 위·아래에 원
  const netFig = (W, H, rc, labels, circ) => {
    // rc=[x,y,w,h], circ=[[cx,cy,r],[cx,cy,r]]
    return rect(rc[0], rc[1], rc[2], rc[3]) + circ.map(c => C(c[0], c[1], c[2], "#f2f2f2")).join("") + labels;
  };

  // ===== PDF 170쪽 (인쇄 176쪽): 확인학습 1~8 · 1. 원기둥 =====
  copy(170, 1, "철사 1.4m로 만든 원기둥 모양 틀의 높이", "6-2-u6-practice-1");

  // 2. 입체도형 여섯 개
  const gallery = (items, W, H, cols) => {
    let b = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`;
    return sv(W, H, "입체도형 모음", b + items, 460);
  };
  // 각기둥: 바닥 중심(cx, cy), 가로 반지름 rx, 세로 반지름(깊이) ry, 높이 h. 평면 꼭짓점 각도 목록(앞쪽이 +y).
  const prism = (cx, cy, rx, ry, h, angs, shade) => {
    const V = angs.map(a => [cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)]);
    const n = V.length;
    let out = "";
    // 숨은 모서리(뒤쪽 꼭짓점의 세로선과 뒤쪽 아래 모서리)
    const front = i => { const j = (i + 1) % n; return (V[i][1] + V[j][1]) / 2 > cy + 0.01; };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (!front(i)) out += L(V[i][0], V[i][1] + h, V[j][0], V[j][1] + h, 0.9, "3 3");
      const prev = (i + n - 1) % n;
      if (!front(i) && !front(prev)) out += L(V[i][0], V[i][1], V[i][0], V[i][1] + h, 0.9, "3 3");
    }
    for (let i = 0; i < n; i++) {
      if (!front(i)) continue;
      const j = (i + 1) % n;
      out += PG([V[i], V[j], [V[j][0], V[j][1] + h], [V[i][0], V[i][1] + h]], shade[i % shade.length]);
    }
    out += PG(V, "#fff");
    return out;
  };
  const g2 = (() => {
    let b = "";
    // 가: 직육면체(정육면체)
    b += T(24, 28, "가", 14) + prism(70, 74, 36, 12, 52, [270, 0, 90, 180], ["#e6e6e6", "#f2f2f2", "#d8d8d8", "#f2f2f2"]);
    b += T(180, 28, "나", 14) + cyl(206, 42, 30, 9, 64);
    b += T(330, 28, "다", 14) + PG([[337, 42], [371, 42], [394, 104], [314, 104]], "#f2f2f2", 0) + back(354, 104, 40, 9) + L(337, 42, 314, 104) + L(371, 42, 394, 104) + front(354, 104, 40, 9) + E(354, 42, 17, 5, "#fff");
    b += T(24, 142, "라", 14) + PG([[56, 166], [118, 166], [118, 214], [56, 214]], "#f2f2f2", 0) + L(56, 166, 118, 166) + L(56, 214, 118, 214) + `<path d="M118 166A9 24 0 0 1 118 214" fill="none" stroke="${INK}" stroke-width="1.4"/>` + `<path d="M118 166A9 24 0 0 0 118 214" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>` + E(56, 190, 9, 24, "#fff");
    // 마: 삼각기둥(세워 놓은 모양): 평면 꼭짓점 뒤, 앞왼쪽, 앞오른쪽
    b += T(180, 142, "마", 14) + prism(226, 186, 30, 14, 46, [90, 210, 330], ["#f2f2f2", "#d8d8d8", "#e6e6e6"]);
    // 바: 육각기둥
    b += T(330, 142, "바", 14) + prism(366, 178, 30, 12, 50, [0, 60, 120, 180, 240, 300], ["#e6e6e6", "#f2f2f2", "#d8d8d8"]);
    return gallery(b, 440, 250);
  })();
  put(170, 2, "여러 입체도형 중 원기둥 모두 찾기",
    p("다음 중 원기둥을 모두 찾아 쓰세요.") + g2,
    "나, 라",
    p("원기둥은 위와 아래의 면이 서로 평행하고 합동인 원이며, 옆면이 굽은 면인 입체도형입니다.") +
    p("가는 직육면체, 다는 위아래 원의 크기가 다른 입체도형, 마는 삼각기둥, 바는 육각기둥입니다.") +
    p("나는 세워 놓은 원기둥, 라는 눕혀 놓은 원기둥이므로 원기둥은 나, 라입니다."));

  // 3. 전개도 둘레 96, 높이 12
  const cylFig = (rx, h, label, o = {}) => {
    const W = 200, ry = rx * 0.32, ty = 24, cx = 70;
    return sv(W, ty + h + ry + 22, "원기둥", cyl(cx, ty, rx, ry, h) + Q([cx + rx, ty], [cx + rx, ty + h], 12) + T(cx + rx + 34, ty + h / 2 + 5, label, 14) + (o.extra || ""), 200);
  };
  put(170, 3, "원기둥 전개도의 둘레가 96cm일 때 밑면의 반지름",
    p("오른쪽 원기둥의 전개도의 둘레가 96cm일 때 밑면의 반지름은 몇 cm인가요? (원주율: 3)") + cylFig(26, 74, "12 cm"),
    "3cm",
    p("전개도의 둘레는 (한 밑면의 둘레) × 4 + (높이) × 2입니다.") +
    p("높이가 12cm이므로 (한 밑면의 둘레) × 4 = 96 − 12 × 2 = 72(cm)이고, 한 밑면의 둘레는 72 ÷ 4 = 18(cm)입니다.") +
    p("(지름) × 3 = 18이므로 지름은 6cm이고, 반지름은 6 ÷ 2 = 3(cm)입니다."));

  // 4. 전개도 한 밑면의 둘레 31, 옆면 세로 8
  const netH = (rw, rh, cr, hlab, o = {}) => {
    const W = 330, x0 = 40, y0 = 20 + cr * 2;
    const cx1 = o.c1 ?? x0 + cr + 10, cx2 = o.c2 ?? x0 + rw - cr - 10;
    const body = C(cx1, y0 - cr, cr, "#f2f2f2") + C(cx2, y0 + rh + cr, cr, "#f2f2f2") + rect(x0, y0, rw, rh) + Q([x0 + rw, y0], [x0 + rw, y0 + rh], 9) + T(x0 + rw + 34, y0 + rh / 2 + 5, hlab, 14);
    return sv(W, y0 + rh + cr * 2 + 14, "원기둥의 전개도", body, 330);
  };
  put(170, 4, "원기둥 전개도에서 한 밑면의 둘레가 31cm일 때 전개도의 둘레",
    p("다음 원기둥의 전개도에서 한 밑면의 둘레는 31cm입니다. 전개도의 둘레는 몇 cm인가요?") + netH(220, 42, 22, "8 cm", { c1: 70, c2: 220 }),
    "140cm",
    p("전개도의 가로는 한 밑면의 둘레와 같은 31cm이고 세로는 8cm입니다. 전개도의 둘레는 직사각형의 둘레와 두 밑면의 둘레를 더한 것입니다.") +
    p("직사각형의 둘레: (31 + 8) × 2 = 78(cm)") + p("두 밑면의 둘레: 31 × 2 = 62(cm)") + p("전개도의 둘레: 78 + 62 = 140(cm)"));

  // 5. 3cm, 7cm 원기둥과 전개도 빈칸
  const blank = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`;
  const f5 = (() => {
    const b = cyl(46, 70, 24, 8, 60) + lead([60, 66], [86, 52]) + T(104, 56, "3 cm", 13) + Q([70, 70], [70, 130], 9) + T(100, 104, "7 cm", 13) + `<path d="M120 100h22" stroke="${INK}" stroke-width="2.4"/><path d="M142 94l8 6-8 6z" fill="${INK}"/>` +
      C(255, 56, 22, "#f2f2f2") + rect(160, 78, 190, 56) + blank(175, 90, 110, 32) + C(255, 156, 22, "#f2f2f2") +
      blank(283, 22, 28, 28) + T(331, 42, "cm", 13) + blank(362, 92, 28, 28) + T(408, 112, "cm", 13) + L(350, 78, 358, 78, 0.8) + Q([350, 78], [350, 134], 7);
    return sv(430, 190, "원기둥과 원기둥의 전개도", b, 430);
  })();
  put(170, 5, "원기둥과 전개도를 보고 빈칸 채우기(밑면 반지름 3cm, 높이 7cm)",
    p("원기둥과 원기둥의 전개도를 보고 □ 안에 알맞은 수를 써 넣으세요. (원주율: 3.14)") + f5,
    "원 옆 칸 3, 옆면 안쪽 칸 18.84, 옆면 오른쪽 칸 7",
    p("원 옆의 칸은 밑면의 반지름이므로 3입니다.") +
    p("옆면의 세로는 원기둥의 높이와 같으므로 오른쪽 칸은 7입니다.") +
    p("옆면의 가로는 밑면의 둘레와 같으므로 3 × 2 × 3.14 = 18.84, 안쪽 칸은 18.84입니다."),
    { });

  // 6. 높이 구하기
  const f6 = (() => {
    const cx = 80, ty = 40, rx = 40, ry = 12, h = 100;
    const b = cyl(cx, ty, rx, ry, h) + L(cx - rx, ty, cx + rx, ty, 1.2) + dot(cx, ty) + dot(cx, ty + h) + L(cx - rx, ty + h, cx + rx, ty + h, 1, "3 3") +
      L(cx - rx, ty, cx + rx, ty + h, 1, "3 3") + T(cx - 12, ty + 50, "10 cm", 12) + lead([cx + 8, ty - ry + 3], [cx + 52, 20]) + T(cx + 72, 24, "6 cm", 13) + Q([cx + rx, ty], [cx + rx, ty + h], 12) + T(cx + rx + 38, ty + 55, "8 cm", 13);
    return sv(230, 170, "원기둥", b, 230);
  })();
  put(170, 6, "원기둥에서 높이 찾기(6cm, 8cm, 10cm 중)",
    p("오른쪽 원기둥에서 높이는 몇 cm인가요?") + f6,
    "8cm",
    p("원기둥의 높이는 두 밑면 사이의 거리입니다. 그림에서 두 밑면 사이의 거리를 나타내는 길이는 8cm입니다.") +
    p("6cm는 밑면의 지름, 10cm는 아랫면의 한 끝에서 윗면의 반대쪽 끝까지 비스듬히 잰 길이이므로 높이가 아닙니다.") +
    p("따라서 높이는 8cm입니다."),
    {});

  // 7. 5cm, 15cm
  const f7 = (() => {
    const b = cyl(40, 62, 22, 7, 64) + lead([54, 58], [78, 44]) + T(96, 48, "5 cm", 13) + Q([62, 62], [62, 126], 9) + T(92, 98, "15 cm", 13) + `<path d="M118 100h22" stroke="${INK}" stroke-width="2.4"/><path d="M140 94l8 6-8 6z" fill="${INK}"/>` +
      blank(160, 90, 46, 34) + T(226, 112, "cm", 13) + Q([232, 78], [232, 134], -8) + rect(236, 78, 190, 56) + blank(344, 92, 56, 32) + T(412, 113, "cm", 12, "start") + C(300, 56, 20, "#f2f2f2") + T(340, 38, "5 cm", 13) + lead([316, 52], [334, 42]) + C(400, 156, 20, "#f2f2f2");
    return sv(440, 190, "원기둥과 원기둥의 전개도", b, 440);
  })();
  put(170, 7, "원기둥과 전개도를 보고 빈칸 채우기(밑면 반지름 5cm, 높이 15cm)",
    p("원기둥과 원기둥의 전개도를 보고 □ 안에 알맞은 수를 써 넣으세요. (원주율: 3.14)") + f7,
    "왼쪽 칸 15, 옆면 안쪽 칸 31.4",
    p("전개도에서 옆면의 세로는 원기둥의 높이와 같으므로 왼쪽 칸은 15입니다.") +
    p("옆면의 가로는 밑면의 둘레와 같습니다. 밑면의 반지름이 5cm이므로 5 × 2 × 3.14 = 31.4, 옆면 안쪽 칸은 31.4입니다."));

  // 8. 말
  put(170, 8, "원기둥의 전개도에 대해 잘못 설명한 사람",
    p("원기둥의 전개도에 대해 잘못 설명한 사람을 모두 찾으세요.") +
    `<div style="border:1px solid #222;border-radius:8px;padding:10px 16px;margin:10px auto;max-width:420px;line-height:1.8"><div>재호: 옆면의 가로는 한 밑면의 둘레와 같아.</div><div>인영: 옆면의 세로는 원기둥의 높이와 같아.</div><div>민주: 원 1개와 직사각형 1개로 이루어져 있어.</div></div>`,
    "민주",
    p("재호: 옆면의 가로는 한 밑면의 둘레와 같습니다. (옳음)") + p("인영: 옆면의 세로는 원기둥의 높이와 같습니다. (옳음)") +
    p("민주: 원기둥의 전개도는 밑면인 원 2개와 옆면인 직사각형 1개로 이루어져 있으므로 잘못 설명했습니다.") + p("따라서 잘못 설명한 사람은 민주입니다."));

  // ===== PDF 171쪽 (인쇄 177쪽): 확인학습 9~16 =====
  put(171, 9, "원기둥 전개도에서 한 밑면의 둘레 20cm, 높이 14cm일 때 전개도의 둘레",
    p("오른쪽 원기둥의 전개도에서 한 밑면의 둘레가 20cm입니다. 전개도의 둘레는 몇 cm인가요?") + netH(190, 70, 22, "14 cm", { c1: 180, c2: 80 }),
    "108cm",
    p("직사각형의 가로는 한 밑면의 둘레와 같은 20cm, 세로는 14cm입니다.") +
    p("직사각형의 둘레: (20 + 14) × 2 = 68(cm)") + p("두 밑면의 둘레: 20 × 2 = 40(cm)") + p("전개도의 둘레: 68 + 40 = 108(cm)"));

  const f10 = (() => {
    const x0 = 80, y0 = 30, w = 44, h = 190;
    const b = rect(x0, y0, w, h) + C(x0 - 20, y0 + h - 30, 24, "#f2f2f2") + C(x0 + w + 20, y0 + h - 30, 24, "#f2f2f2") + rect(x0, y0, w, h) +
      T(x0 + w / 2, y0 - 8, "7 cm", 13) + L(x0, y0 - 3, x0 + w, y0 - 3, 0.9, "3 3") + lead([x0 + w - 6, y0 + 80], [x0 + w + 50, y0 + 62]) + T(x0 + w + 66, y0 + 66, "25 cm", 13);
    return sv(230, y0 + h + 14, "원기둥의 전개도", b, 230);
  })();
  put(171, 10, "원기둥 전개도의 가로 7cm 세로 25cm일 때 전개도의 둘레",
    p("오른쪽 원기둥의 전개도에서 전개도의 둘레는 몇 cm인가요?") + f10,
    "114cm",
    p("두 원이 직사각형의 긴 변에 붙어 있으므로 25cm는 밑면의 둘레이고, 7cm는 원기둥의 높이입니다.") +
    p("직사각형의 둘레: (25 + 7) × 2 = 64(cm)") + p("두 밑면의 둘레: 25 × 2 = 50(cm)") + p("전개도의 둘레: 64 + 50 = 114(cm)"),
    {});

  const f11 = (() => {
    const x0 = 46, y0 = 70, w = 220, h = 40;
    const b = C(110, 50, 26, "#f2f2f2") + L(110, 50, 136, 50, 1.2) + dot(110, 50) + lead([128, 40], [160, 24]) + T(180, 28, "6 cm", 13) + C(236, 130, 26, "#f2f2f2") + rect(x0, y0, w, h) + Q([x0, y0], [x0, y0 + h], -8) + T(22, y0 + h / 2 + 5, "8 cm", 13);
    return sv(300, 170, "원기둥의 전개도", b, 300);
  })();
  put(171, 11, "원기둥 전개도에서 밑면 반지름 6cm, 높이 8cm일 때 전개도의 둘레",
    p("오른쪽 원기둥의 전개도에서 전개도의 둘레는 몇 cm인가요? (원주율: 3)") + f11,
    "160cm",
    p("한 밑면의 둘레는 6 × 2 × 3 = 36(cm)입니다. 직사각형의 가로는 36cm, 세로는 8cm입니다.") +
    p("직사각형의 둘레: (36 + 8) × 2 = 88(cm)") + p("두 밑면의 둘레: 36 × 2 = 72(cm)") + p("전개도의 둘레: 88 + 72 = 160(cm)"));

  const f12 = (() => {
    const x0 = 40, y0 = 70, w = 220, h = 40;
    const b = C(200, 50, 26, "#f2f2f2") + lead([216, 40], [244, 24]) + T(268, 28, "7 cm", 13) + C(100, 130, 26, "#f2f2f2") + rect(x0, y0, w, h);
    return sv(320, 170, "원기둥의 전개도", b, 300);
  })();
  put(171, 12, "원기둥 전개도의 둘레가 194cm, 밑면 반지름 7cm일 때 높이",
    p("오른쪽 원기둥의 전개도의 둘레는 194cm입니다. 이 전개도를 접어 만들어지는 원기둥의 높이는 몇 cm인가요? (원주율: " + `<span class="math-mixed-number" role="img" aria-label="3과 7분의 1"><span>3</span><span class="math-fraction"><span>1</span><span>7</span></span></span>` + ")") + f12,
    "9cm",
    p("풀이 기준: 7cm는 밑면의 반지름입니다.") +
    p("한 밑면의 둘레는 " + "7 × 2 × " + `<span class="math-mixed-number" role="img" aria-label="3과 7분의 1"><span>3</span><span class="math-fraction"><span>1</span><span>7</span></span></span>` + " = 44(cm)입니다. (지름 14cm의 3배는 42cm, 지름의 7분의 1은 2cm이므로 42 + 2 = 44)") +
    p("전개도의 둘레 = (밑면의 둘레) × 4 + (높이) × 2이므로 44 × 4 + (높이) × 2 = 194, 176 + (높이) × 2 = 194입니다.") +
    p("(높이) × 2 = 18이므로 높이는 18 ÷ 2 = 9(cm)입니다."));

  // 13. 가로로 놓은 롤러
  const f13 = (() => {
    const cy = 90, x0 = 80, x1 = 170, ry = 34, ex = 12;
    const b = `<path d="M${x0} ${cy - ry}H${x1}V${cy + ry}H${x0}" fill="#f2f2f2" stroke="none"/>` + L(x0, cy - ry, x1, cy - ry) + L(x0, cy + ry, x1, cy + ry) +
      `<path d="M${x0} ${cy - ry}A${ex} ${ry} 0 0 0 ${x0} ${cy + ry}" fill="none" stroke="${INK}" stroke-width="1.4"/>` + E(x1, cy, ex, ry, "#fff") + L(x1, cy, x1, cy - 0, 1) + dot(x1, cy, 1.8) + L(x1, cy, x1 + 0.1, cy - ry, 1.2) +
      `<path d="M${x0 - 10} ${cy}H${x0 - 34}V${cy - 54}H${x0 + 10}V${cy - 96}" fill="none" stroke="${INK}" stroke-width="5"/>` + lead([x1 + 4, cy - 14], [x1 + 38, cy - 40]) + T(x1 + 58, cy - 36, "7 cm", 13) + Q([x0, cy + ry + 6], [x1, cy + ry + 6], -8) + T(x0 + 45, cy + ry + 34, "9 cm", 13);
    return sv(260, 190, "원기둥 모양의 롤러", b, 260);
  })();
  put(171, 13, "원기둥 모양 롤러로 칠한 넓이가 7912.8cm²일 때 굴린 바퀴 수",
    p("오른쪽과 같은 원기둥 모양의 롤러에 페인트를 묻혀 몇 바퀴 굴렸더니 페인트가 칠해진 부분의 넓이가 7912.8cm²였습니다. 롤러를 적어도 몇 바퀴 굴렸나요? (단, 원주율: 3.14)") + f13,
    "20바퀴",
    p("풀이 기준: 7cm는 밑면의 반지름, 9cm는 롤러의 폭입니다.") +
    p("롤러가 한 바퀴 구르면 옆면의 넓이만큼 칠해집니다. 옆면의 넓이는 (7 × 2 × 3.14) × 9 = 43.96 × 9 = 395.64(cm²)입니다.") +
    p("칠해진 넓이가 7912.8cm²이므로 7912.8 ÷ 395.64 = 20(바퀴)입니다.") + p("따라서 롤러를 적어도 20바퀴 굴렸습니다."));

  const f14 = (() => {
    const cx = 100, ty = 70, rx = 34, ry = 10, h = 100;
    const b = cyl(cx, ty, rx, ry, h) + `<path d="M${cx} ${ty}V${ty - 40}H${cx + 60}V${ty + 70}H${cx + 110}" fill="none" stroke="${INK}" stroke-width="5"/>` + Q([cx - rx, ty], [cx - rx, ty + h], -12) + T(cx - rx - 28, ty + h / 2 + 4, "12 cm", 12) + lead([cx + 22, ty + h + 6], [cx + 56, ty + h + 14]) + T(cx + 76, ty + h + 18, "5 cm", 13);
    return sv(290, ty + h + 36, "원기둥 모양의 롤러", b, 290);
  })();
  put(171, 14, "원기둥 모양 롤러를 7바퀴 굴렸을 때 칠해진 넓이",
    p("오른쪽과 같은 원기둥 모양의 롤러에 페인트를 묻혀 7바퀴 굴렸습니다. 페인트가 칠해진 부분의 넓이는 몇 cm²인지 구하세요. (원주율: 3.14)") + f14,
    "2637.6cm²",
    p("풀이 기준: 5cm는 밑면의 반지름, 12cm는 롤러의 높이(폭)입니다.") +
    p("롤러를 한 바퀴 굴렸을 때 칠해지는 넓이는 옆면의 넓이와 같습니다. (5 × 2 × 3.14) × 12 = 31.4 × 12 = 376.8(cm²)") +
    p("7바퀴 굴렸으므로 376.8 × 7 = 2637.6(cm²)입니다."));

  const rr = (pts, r) => { const n = pts.length; let d = ""; for (let i = 0; i < n; i++) { const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n]; const u = [p0[0] - p1[0], p0[1] - p1[1]], v = [p2[0] - p1[0], p2[1] - p1[1]]; const lu = Math.hypot(...u), lv = Math.hypot(...v); const a1 = [p1[0] + u[0] / lu * r, p1[1] + u[1] / lu * r], a2 = [p1[0] + v[0] / lv * r, p1[1] + v[1] / lv * r]; d += (i ? "L" : "M") + f(a1[0]) + " " + f(a1[1]) + "Q" + f(p1[0]) + " " + f(p1[1]) + " " + f(a2[0]) + " " + f(a2[1]); } return d + "Z"; };
  const rpoly = (pts, r, fill) => `<path d="${rr(pts, r)}" fill="${fill}" stroke="${INK}" stroke-width="1.4"/>`;
  const f15 = (() => {
    // 반지름 2인 원기둥 4개(2줄×2개)를 포장지로 둘러싼 모양: 곧은 면 4곳 + 둥근 모서리 4곳, 윗면에 풀 4개의 원이 보인다.
    const r = 2, Hh = 10, s = 13, k = 0.38, th = 0.42, cx = 118, by = 186;
    const rot = (x, y) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
    const P = (x, y, z) => { const [X, Y] = rot(x, y); return [cx + X * s, by - z * s - Y * k * s]; };
    // 둘러싼 선(밑면): 모서리 원의 중심 (±r,±r), 바깥쪽 1/4 원을 차례로 잇는다(바깥 법선 각도 a).
    const ring = []; const C4 = [[r, -r, -90], [r, r, 0], [-r, r, 90], [-r, -r, 180]];
    C4.forEach(([x, y, a0]) => { for (let i = 0; i <= 18; i++) { const a = (a0 + i * 5) * Math.PI / 180; ring.push({ x: x + r * Math.cos(a), y: y + r * Math.sin(a), a }); } });
    const pts = z => ring.map(q => P(q.x, q.y, z));
    // 보이는 옆면: 바깥 법선이 앞(-y 방향, 회전 후)을 향하는 부분
    const facing = ring.map(q => { const [, ny] = rot(Math.cos(q.a), Math.sin(q.a)); return ny < 0; });
    const pl = a => a.map(p => f(p[0]) + "," + f(p[1])).join(" ");
    let b = "", front = [];
    const n = ring.length;
    // 앞쪽 연속 구간 찾기
    let st = facing.findIndex((v, i) => v && !facing[(i + n - 1) % n]);
    for (let i = 0; i < n; i++) { const j = (st + i) % n; if (!facing[j]) break; front.push(j); }
    for (let t = 0; t < front.length - 1; t++) {
      const i = front[t], j = front[t + 1], q = ring[i];
      const [nx, ny] = rot(Math.cos(q.a), Math.sin(q.a));
      const lum = Math.max(0, Math.min(1, 0.55 * (-ny) + 0.45 * (-nx) + 0.35));
      const g = Math.round(140 + 110 * lum), col = `rgb(${g},${g},${g})`;
      b += `<polygon points="${pl([P(q.x, q.y, Hh), P(ring[j].x, ring[j].y, Hh), P(ring[j].x, ring[j].y, 0), P(q.x, q.y, 0)])}" fill="${col}" stroke="${col}" stroke-width=".6"/>`;
    }
    const top = pts(Hh);
    b += `<polygon points="${pl(top)}" fill="#d9d9d9" stroke="${INK}" stroke-width="1.4"/>`;
    // 풀 4개의 윗면 원
    [[r, -r], [r, r], [-r, r], [-r, -r]].forEach(([x, y]) => { const c = []; for (let i = 0; i < 36; i++) { const a = i * 10 * Math.PI / 180; c.push(P(x + r * 0.96 * Math.cos(a), y + r * 0.96 * Math.sin(a), Hh)); } b += `<polygon points="${pl(c)}" fill="none" stroke="#555" stroke-width=".9"/>`; });
    // 테두리: 양 끝 세로선과 아래 앞쪽 곡선
    const L0 = front[0], L1 = front[front.length - 1];
    const bot = front.map(i => P(ring[i].x, ring[i].y, 0));
    b += `<polyline points="${pl(bot)}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
    b += `<path d="M${pl([P(ring[L0].x, ring[L0].y, Hh)])}L${pl([P(ring[L0].x, ring[L0].y, 0)])}M${pl([P(ring[L1].x, ring[L1].y, Hh)])}L${pl([P(ring[L1].x, ring[L1].y, 0)])}" stroke="${INK}" stroke-width="1.4"/>`;
    // 별 무늬
    const xl = bot[0][0], xr = bot[bot.length - 1][0], yb = x => bot.reduce((m, q) => (Math.abs(q[0] - x) < Math.abs(m[0] - x) ? q : m))[1];
    [[0.14, 0.2], [0.26, 0.52], [0.12, 0.84], [0.7, 0.22], [0.84, 0.52], [0.68, 0.86]].forEach(([u, v]) => {
      const x = xl + u * (xr - xl), y = yb(x) - Hh * s * (1 - v);
      b += T(x, y + 5, "★", 15);
    });
    // 2 cm(모서리 원의 반지름), 10 cm(높이)
    const tr = P(ring[L1].x, ring[L1].y, Hh), br = P(ring[L1].x, ring[L1].y, 0);
    const corner = P(r + r * Math.cos(-0.6), -r + r * Math.sin(-0.6), Hh);
    b += lead([tr[0] - 4, tr[1] - 6], [tr[0] + 20, tr[1] - 24]) + T(tr[0] + 42, tr[1] - 20, "2 cm", 13);
    b += Q([tr[0] + 3, tr[1]], [br[0] + 3, br[1]], 9) + T(br[0] + 32, (tr[1] + br[1]) / 2 + 4, "10 cm", 13);
    return sv(260, 210, "원기둥 모양의 풀 4개를 포장지로 둥글게 둘러싼 모양", b, 260);
  })();
  put(171, 15, "원기둥 모양의 풀 4개를 포장지로 둘러쌌을 때 포장지의 넓이",
    p("오른쪽 그림과 같이 밑면의 반지름이 2cm이고 높이가 10cm인 원기둥 모양의 풀 4개를 포장지로 겹쳐진 부분 없이 둘러쌌습니다. 사용한 포장지의 넓이는 몇 cm²인가요? (원주율: 3.14)") + f15,
    "285.6cm²",
    p("풀이 기준: 풀 4개는 그림의 윗면처럼 2개씩 2줄(정사각형 모양)로 놓여 있습니다.") +
    p("포장지가 둘러싼 길이(밑면을 둘러싼 선의 길이)는 곧은 부분 4곳과 둥근 부분입니다. 곧은 부분은 한 곳이 지름 4cm와 같으므로 4 × 4 = 16(cm)입니다.") +
    p("둥근 부분 4곳을 모으면 반지름 2cm인 원의 둘레와 같으므로 2 × 2 × 3.14 = 12.56(cm)입니다.") +
    p("둘러싼 길이는 16 + 12.56 = 28.56(cm)이고, 높이가 10cm이므로 포장지의 넓이는 28.56 × 10 = 285.6(cm²)입니다."));

  const f16 = (() => {
    const x0 = 40, y0 = 20, w = 110, h = 170;
    const b = rect(x0, y0, w, h, "#fff") + T(x0 - 10, y0 - 4, "ㄱ", 12) + T(x0 + w + 12, y0 - 4, "ㄹ", 12) + T(x0 - 10, y0 + h + 12, "ㄴ", 12) + T(x0 + w + 12, y0 + h + 12, "ㄷ", 12) +
      Q([x0 + w, y0], [x0 + w, y0 + h], 10) + T(x0 + w + 40, y0 + h / 2 + 4, "9 cm", 13) + Q([x0, y0 + h], [x0 + w, y0 + h], -8) + T(x0 + w / 2, y0 + h + 24, "6 cm", 13);
    return sv(250, 230, "직사각형 ㄱㄴㄷㄹ", b, 250);
  })();
  put(171, 16, "원기둥의 옆면을 펼친 직사각형(6cm×9cm)에서 가능한 전개도의 둘레 중 가장 큰 것",
    p("오른쪽 직사각형 ㄱㄴㄷㄹ은 어느 원기둥의 옆면을 펼쳐 놓은 것입니다. 이때, 가능한 원기둥의 전개도의 둘레 중 가장 큰 것을 구하세요. (원주율: 3.14)") + f16,
    "48cm",
    p("옆면의 가로가 밑면의 둘레, 세로가 높이입니다. 직사각형의 두 변 6cm, 9cm 중 어느 쪽을 밑면의 둘레로 하느냐에 따라 두 가지 전개도가 가능합니다.") +
    p("① 밑면의 둘레 6cm, 높이 9cm: 전개도의 둘레 = 6 × 4 + 9 × 2 = 24 + 18 = 42(cm)") +
    p("② 밑면의 둘레 9cm, 높이 6cm: 전개도의 둘레 = 9 × 4 + 6 × 2 = 36 + 12 = 48(cm)") +
    p("따라서 가장 큰 둘레는 48cm입니다."));

  // ===== PDF 172쪽 (인쇄 178쪽): 확인학습 17~24 · 2. 원뿔 =====
  const g17 = (() => {
    let b = "";
    b += T(30, 28, "가", 14) + cone(66, 38, 100, 30, 9);
    b += T(190, 28, "나", 14) + PG([[168, 44], [226, 44], [236, 100], [158, 100]], "#f2f2f2", 0) + E(197, 44, 29, 8, "#fff") + L(168, 44, 158, 100) + L(226, 44, 236, 100) + back(197, 100, 39, 9) + front(197, 100, 39, 9);
    b += T(330, 28, "다", 14) + cyl(366, 44, 30, 9, 58);
    b += T(30, 148, "라", 14) + PG([[40, 166], [104, 166], [104, 220], [40, 220]], "#f2f2f2", 0) + L(40, 166, 104, 166) + L(40, 220, 104, 220) + `<path d="M104 166A10 27 0 0 1 104 220" fill="none" stroke="${INK}" stroke-width="1.4"/>` + E(40, 193, 10, 27, "#fff");
    b += T(190, 148, "마", 14) + PG([[170, 222], [200, 160], [230, 222]], "#d8d8d8");
    b += T(330, 148, "바", 14) + PG([[340, 168], [396, 168], [368, 222]], "#f2f2f2", 0) + L(340, 168, 368, 222) + L(396, 168, 368, 222) + E(368, 168, 28, 8, "#fff");
    return gallery(b, 440, 250);
  })();
  put(172, 17, "여러 입체도형 중 원뿔 모두 찾기",
    p("다음에서 원뿔을 찾아 기호를 모두 쓰세요.") + g17,
    "가, 바",
    p("원뿔은 밑면이 원이고 옆면이 굽은 면이며, 뾰족한 꼭짓점이 하나 있는 입체도형입니다.") +
    p("가와 바는 밑면이 원이고 꼭짓점이 1개인 원뿔입니다(바는 거꾸로 놓은 원뿔). 나는 꼭짓점이 없고 위아래 원의 크기가 다르며, 다와 라는 원기둥이고, 마는 입체도형이 아니라 평면도형(삼각형)입니다.") +
    p("따라서 원뿔은 가, 바입니다."));

  put(172, 18, "원뿔에 대한 바른 설명 찾기",
    p("원뿔에 대한 바른 설명을 찾아보세요.") +
    `<div style="margin:6px 0 6px 12px;line-height:1.8"><div>① 높이를 잴 수 없다.</div><div>② 꼭짓점은 1개이다.</div><div>③ 모선은 1개다.</div><div>④ 밑면의 모양은 원이고 2개다.</div><div>⑤ 모선의 길이는 어느 곳을 재느냐에 따라 다르다.</div></div>`,
    "②",
    p("① 원뿔의 높이는 꼭짓점에서 밑면에 수직으로 내린 선분의 길이로 잴 수 있습니다.") + p("② 원뿔의 꼭짓점은 1개입니다. (옳음)") +
    p("③ 모선은 꼭짓점과 밑면의 둘레 위의 점을 이은 선분으로 셀 수 없이 많습니다.") + p("④ 밑면은 원 1개입니다.") + p("⑤ 모선의 길이는 어느 곳을 재어도 모두 같습니다.") + p("따라서 바른 설명은 ②입니다."),
    { similarOf: "6-2s-u6-practice-26-original" });

  const f19 = (() => {
    const ax = 30, ay = 90, ex = 200, rx = 14, ry = 54;
    const arcx = y => ex - rx * Math.sqrt(1 - ((y - ay) / ry) ** 2);
    const b = E(ex, ay, rx, ry, "none") + L(ax, ay, ex, ay - ry) + L(ax, ay, arcx(ay - 28), ay - 28) + L(ax, ay, ex + rx, ay + 2) + L(ax, ay, ex, ay + ry) +
      Q([ax + 2, ay + 4], [ex, ay + ry + 6], -14) + T(100, ay + 80, "15 cm", 13);
    return sv(250, 190, "원뿔 모양의 철사 틀", b, 250);
  })();
  put(172, 19, "철사 1.5m로 만든 원뿔 모양 틀에서 밑면의 둘레",
    p("길이가 1.5m인 철사를 모두 사용하여 오른쪽과 같은 원뿔 모양을 만들었습니다. 밑면의 둘레는 몇 cm인지 구하세요.") + f19,
    "90cm",
    p("풀이 기준: 그림에는 꼭짓점에서 밑면의 둘레로 이은 모선 4개와 밑면의 둘레가 있고, 모선은 모두 15cm입니다.") +
    p("1.5m = 150cm입니다. 모선 4개의 길이의 합은 15 × 4 = 60(cm)입니다.") +
    p("밑면의 둘레는 150 − 60 = 90(cm)입니다."),
    { similarOf: "6-2s-u6-practice-24-original" });

  copy(172, 20, "원뿔의 전개도에서 부채꼴의 중심각의 크기 순서", "6-2-u6-practice-26");

  const f21 = (() => {
    const O = [150, 20], Rr = 120, th = 96, a0 = 90 - th / 2, a1 = 90 + th / 2;
    const P = a => [O[0] + Rr * Math.cos(a * Math.PI / 180), O[1] + Rr * Math.sin(a * Math.PI / 180)];
    const A = P(a0), B = P(a1), cc = [O[0] + (Rr + 36) * Math.cos(35 * Math.PI / 180), O[1] + (Rr + 36) * Math.sin(35 * Math.PI / 180)];
    const b = `<path d="M${f(O[0])} ${f(O[1])}L${f(A[0])} ${f(A[1])}A${Rr} ${Rr} 0 0 1 ${f(B[0])} ${f(B[1])}Z" fill="#f2f2f2" stroke="${INK}" stroke-width="1.4"/>` + C(cc[0], cc[1], 36, "#fff") + dot(cc[0], cc[1], 2) + L(cc[0], cc[1], cc[0] + 36, cc[1], 1.2, "3 3") +
      Q(O, A, -9) + T((O[0] + A[0]) / 2 + 36, (O[1] + A[1]) / 2 - 6, "15 cm", 13) + lead([cc[0] + 30, cc[1] + 4], [cc[0] + 62, cc[1] + 22]) + T(cc[0] + 82, cc[1] + 26, "4 cm", 13);
    return sv(400, 230, "원뿔의 전개도", b, 400);
  })();
  put(172, 21, "원뿔의 전개도에서 모선 15cm, 밑면의 반지름 4cm일 때 부채꼴의 중심각",
    p("다음 그림은 원뿔의 전개도입니다. 부채꼴의 중심각의 크기를 구하세요. (원주율: 3.1)") + f21,
    "96°",
    p("부채꼴의 반지름은 모선의 길이인 15cm이고, 부채꼴의 호의 길이는 밑면의 둘레와 같습니다.") +
    p("밑면의 둘레는 4 × 2 × 3.1 = 24.8(cm)입니다. 반지름이 15cm인 원의 둘레는 15 × 2 × 3.1 = 93(cm)입니다.") +
    p("부채꼴은 이 원의 24.8 ÷ 93 = 4/15이므로 중심각은 360° × 4/15 = 96°입니다.".replace("4/15", "(분수 4 / 15)")),
    { similarOf: "6-2-u6-e2-mission-3" });

  const f22 = (() => {
    const cx = 110, ty = 24, by = 150, rx = 50, ry = 14;
    const b = cone(cx, ty, by, rx, ry) + L(cx, ty, cx, by, 1, "3 3") + L(cx, by, cx + rx, by, 1, "3 3") + dot(cx, by, 1.8) + rt(cx, by, 1, -1, 7) +
      lead([cx - 4, 90], [cx - 40, 56]) + T(cx - 62, 60, "12 cm", 13) + Q([cx, ty], [cx + rx, by], 12) + T(cx + rx + 28, 74, "13 cm", 13) + lead([cx + 30, by + ry - 2], [cx + 62, by + 30]) + T(cx + 82, by + 34, "5 cm", 13);
    return sv(260, 210, "원뿔", b, 260);
  })();
  put(172, 22, "원뿔을 위, 앞, 옆에서 보았을 때 보이는 모양의 넓이의 합",
    p("오른쪽 원뿔을 위, 앞, 옆에서 보았을 때 보이는 모양의 넓이의 합은 몇 cm²인가요? (원주율: 3.1)") + f22,
    "197.5cm²",
    p("풀이 기준: 5cm는 밑면의 반지름, 12cm는 높이, 13cm는 모선의 길이입니다.") +
    p("위에서 보면 반지름이 5cm인 원입니다. 넓이는 5 × 5 × 3.1 = 77.5(cm²)") +
    p("앞에서 보면 밑변이 5 × 2 = 10(cm), 높이가 12cm인 삼각형입니다. 넓이는 10 × 12 ÷ 2 = 60(cm²)") +
    p("옆에서 보아도 앞에서 본 모양과 같은 삼각형이므로 60cm²입니다.") + p("넓이의 합은 77.5 + 60 + 60 = 197.5(cm²)입니다."),
    { similarOf: "6-2-u6-practice-22" });

  const f23 = (() => {
    const O = [150, 36], Rr = 110, a1 = 16.4 * Math.PI / 180;
    const Bp = [O[0] + Rr * Math.cos(a1), O[1] + Rr * Math.sin(a1)], Ap = [O[0] - Rr, O[1]];
    const cc = [O[0] + 160 * Math.cos(125 * Math.PI / 180), O[1] + 160 * Math.sin(125 * Math.PI / 180)];
    const b = `<path d="M${f(O[0])} ${f(O[1])}L${f(Ap[0])} ${f(Ap[1])}A${Rr} ${Rr} 0 0 0 ${f(Bp[0])} ${f(Bp[1])}Z" fill="#d8d8d8" stroke="${INK}" stroke-width="1.4"/>` + C(cc[0], cc[1], 50, "#d8d8d8") +
      T(Ap[0] - 8, Ap[1] - 6, "ㄴ", 12) + T(O[0] - 4, O[1] - 8, "ㄱ", 12) + T(Bp[0] + 12, Bp[1] + 12, "ㄷ", 12) + Q(O, Bp, -8) + T(O[0] + 62, O[1] - 2, "11 cm", 13);
    return sv(310, 260, "원뿔의 전개도", b, 310);
  })();
  put(172, 23, "원뿔 전개도에서 밑면의 둘레 31.4cm일 때 전개도의 둘레",
    p("오른쪽 원뿔의 전개도에서 밑면의 둘레는 31.4cm입니다. 전개도의 둘레는 몇 cm인가요?") + f23,
    "84.8cm",
    p("전개도의 둘레는 옆면(부채꼴)의 호, 부채꼴의 반지름 2개, 밑면(원)의 둘레로 이루어져 있습니다.") +
    p("부채꼴의 호의 길이는 밑면의 둘레와 같으므로 31.4cm입니다. 부채꼴의 반지름은 모선의 길이인 11cm입니다.") +
    p("전개도의 둘레는 31.4 + 11 × 2 + 31.4 = 84.8(cm)입니다."),
    { similarOf: "6-2s-u6-practice-25-original" });

  copy(172, 24, "원뿔의 굵은 선을 따라 개미가 움직인 거리", "6-2-u6-practice-31");

  // ===== PDF 173쪽 (인쇄 179쪽): 확인학습 25~32 =====
  const f25 = (() => {
    const y = 80, rx = 14, ry = 40;
    const b = E(95, y, rx, ry) + E(255, y, rx, ry) + L(20, y, 95, y - ry) + L(20, y, 95, y + ry) + L(95, y - ry, 255, y - ry) + L(95, y + ry, 255, y + ry) + L(95, y, 255, y) +
      L(335, y, 255, y - ry) + L(335, y, 255, y + ry) + Q([262, y + ry + 4], [335, y + 4], 12) + T(318, y + 40, "15 cm", 13) + Q([98, y + ry + 6], [252, y + ry + 6], -10) + T(175, y + ry + 32, "24 cm", 13);
    return sv(360, 160, "원뿔 2개와 원기둥 1개를 붙인 철사 틀", b, 360);
  })();
  put(173, 25, "원뿔 2개와 원기둥 1개를 붙인 모양의 철사 길이로 원뿔의 밑면의 반지름 구하기",
    p("철사를 사용하여 다음과 같이 크기가 같은 원뿔 2개와 원기둥 1개를 붙인 모양을 만들었습니다. 사용한 철사의 길이가 219.92cm라면 원뿔의 밑면의 반지름은 몇 cm인가요? (단, 원주율: 3.14)") + f25,
    "7cm",
    p("풀이 기준: 그림의 철사는 원뿔의 모선 4개(15cm), 원기둥의 옆에 있는 선 3개(24cm), 밑면의 둘레 2개입니다.") +
    p("모선 4개: 15 × 4 = 60(cm), 원기둥의 선 3개: 24 × 3 = 72(cm)입니다.") +
    p("밑면의 둘레 2개의 길이의 합은 219.92 − 60 − 72 = 87.92(cm)이므로 한 밑면의 둘레는 87.92 ÷ 2 = 43.96(cm)입니다.") +
    p("(반지름) × 2 × 3.14 = 43.96이므로 반지름은 43.96 ÷ 6.28 = 7(cm)입니다."),
    { similarOf: "6-2-u6-e2-mission-2" });

  const f26 = (() => {
    const b = cyl(70, 24, 15, 5, 100) + Q([55, 24 + 100 + 4], [85, 24 + 100 + 4], -6) + T(70, 24 + 100 + 30, "6 cm", 13) + Q([55, 24], [55, 124], -10) + T(30, 80, "20 cm", 13) +
      cone(240, 50, 120, 45, 12) + L(240, 50, 240, 120, 1, "3 3") + L(240, 120, 285, 120, 1, "3 3") + dot(240, 120, 1.8) + rt(240, 120, 1, -1, 6) + T(212, 62, "12 cm", 12) + Q([240, 50], [285, 120], 10) + T(298, 80, "15 cm", 13) + lead([270, 130], [300, 142]) + T(318, 146, "9 cm", 13);
    return sv(340, 175, "원기둥과 원뿔", b, 340);
  })();
  put(173, 26, "원기둥·원뿔의 길이를 긴 것부터 차례로 쓰기",
    p("다음 그림을 보고 길이가 긴 것부터 차례로 기호를 쓰세요.") + f26 +
    `<div style="background:#eee;padding:8px 14px;margin:6px auto;max-width:420px;line-height:1.8"><span style="display:inline-block;width:49%">㉠ 원기둥의 높이</span><span style="display:inline-block;width:49%">㉡ 원기둥의 밑면의 지름</span><span style="display:inline-block;width:49%">㉢ 원뿔의 높이</span><span style="display:inline-block;width:49%">㉣ 원뿔의 모선의 길이</span><span style="display:inline-block;width:49%">㉤ 원뿔의 밑면의 지름</span></div>`,
    "㉠, ㉤, ㉣, ㉢, ㉡",
    p("풀이 기준: 원기둥의 6cm는 밑면의 지름, 원뿔의 9cm는 밑면의 반지름입니다.") +
    p("㉠ 원기둥의 높이 = 20cm, ㉡ 원기둥의 밑면의 지름 = 6cm") + p("㉢ 원뿔의 높이 = 12cm, ㉣ 원뿔의 모선의 길이 = 15cm, ㉤ 원뿔의 밑면의 지름 = 9 × 2 = 18(cm)") +
    p("긴 것부터 쓰면 20 > 18 > 15 > 12 > 6이므로 ㉠, ㉤, ㉣, ㉢, ㉡입니다."));

  const f27 = (() => {
    const O = [150, 140], Rr = 80, ang = [[0, 90], [90, 150], [150, 210], [210, 360]];
    const P = (a, r = Rr) => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] - r * Math.sin(a * Math.PI / 180)];
    let b = C(O[0], O[1], Rr, "#fff");
    const shade = [["#d0d0d0", 0], ["#f2f2f2", 1], ["#d0d0d0", 2], ["#f2f2f2", 3]];
    ang.forEach((a, i) => { const s = P(a[0]), e = P(a[1]); b += `<path d="M${O[0]} ${O[1]}L${f(s[0])} ${f(s[1])}A${Rr} ${Rr} 0 ${a[1] - a[0] > 180 ? 1 : 0} 0 ${f(e[0])} ${f(e[1])}Z" fill="${shade[i][0]}" stroke="${INK}" stroke-width="1.4"/>`; });
    ang.forEach(a => { const r2 = Rr * (a[1] - a[0]) / 360, m = (a[0] + a[1]) / 2, c = P(m, Rr + r2); b += C(c[0], c[1], r2, "#fff"); });
    b += dot(O[0], O[1], 2) + Q(O, P(0), -9) + T(O[0] + 44, O[1] + 24, "8 cm", 13);
    return sv(300, 320, "원을 네 부분으로 자른 그림", b, 300);
  })();
  put(173, 27, "반지름 8cm인 원을 네 부분으로 잘라 만든 원뿔 4개의 밑면의 둘레의 합",
    p("인순이는 반지름이 8cm인 원을 네 부분으로 잘라 크고 작은 4개의 원뿔의 옆면으로 사용하였더니 꼭 맞았습니다. 원의 둘레는 (지름의 길이) × 3.14로 계산한다면, 인순이가 만든 원뿔 4개의 밑면의 둘레의 길이의 합은 몇 cm인가요?") + f27,
    "50.24cm",
    p("원뿔의 옆면인 부채꼴의 호의 길이는 그 원뿔의 밑면의 둘레와 같습니다.") +
    p("네 부채꼴의 호를 모두 이으면 처음 원의 둘레가 되므로, 밑면의 둘레의 합은 반지름이 8cm인 원의 둘레와 같습니다.") + p("따라서 (8 × 2) × 3.14 = 50.24(cm)입니다."),
    { similarOf: "6-2-u6-e2-mission-4" });

  const f28 = (() => {
    const cx = 120, ty = 24, by = 140, rx = 60, ry = 16;
    const b = PG([[cx, ty], [cx - rx, by], [cx + rx, by]], "#f2f2f2", 0) + PG([[cx, ty], [cx + rx, by], [cx, by + 1], [cx, by]].slice(0, 3), "#d8d8d8", 0) + cone(cx, ty, by, rx, ry) +
      L(cx, ty, cx, by, 1, "3 3") + L(cx, by, cx + rx, by, 1, "3 3") + dot(cx, by, 1.8) + rt(cx, by, 1, -1, 7) + lead([cx - 28, 82], [cx - 64, 50]) + T(cx - 84, 54, "8 cm", 13) + Q([cx, ty], [cx + rx, by], 12) + T(cx + rx + 22, 72, "10 cm", 13) + lead([cx + 28, by + ry + 1], [cx + 60, by + 34]) + T(cx + 80, by + 38, "6 cm", 13);
    return sv(280, 200, "원뿔", b, 280);
  })();
  put(173, 28, "원뿔을 앞에서 본 모양의 둘레와 넓이",
    p("다음 원뿔에서 앞에서 본 모양의 둘레와 넓이를 각각 구하세요.") + f28,
    "둘레 32cm, 넓이 48cm²",
    p("풀이 기준: 6cm는 밑면의 반지름, 8cm는 높이, 10cm는 모선의 길이입니다.") +
    p("원뿔을 앞에서 보면 밑변이 6 × 2 = 12(cm), 나머지 두 변이 모선 10cm, 높이가 8cm인 이등변삼각형입니다.") +
    p("둘레: 12 + 10 + 10 = 32(cm)") + p("넓이: 12 × 8 ÷ 2 = 48(cm²)"),
    { similarOf: "6-2-u6-practice-19" });

  // ===== 3. 원기둥과 원뿔의 겉넓이 =====
  const netBox = (rw, rh, cr, o = {}) => {
    const x0 = 30, y0 = 20 + cr * 2, W = rw + 120;
    const cx1 = x0 + cr + 12, cx2 = x0 + rw - cr - 12;
    const b = C(o.c1 ?? cx1 + 40, y0 - cr, cr, "#f2f2f2") + C(o.c2 ?? cx2 - 40, y0 + rh + cr, cr, "#f2f2f2") + rect(x0, y0, rw, rh) + (o.inside ? T(x0 + rw / 2, y0 + rh / 2 + 5, o.inside, 13) : "") + Q([x0 + rw, y0], [x0 + rw, y0 + rh], 8) + T(x0 + rw + 30, y0 + rh / 2 + 5, o.right, 13);
    return sv(W, y0 + rh + cr * 2 + 12, "원기둥의 전개도", b, W);
  };
  put(173, 29, "옆면의 넓이가 219.8cm²인 원기둥 전개도에서 높이 7cm일 때 겉넓이",
    p("오른쪽 원기둥의 전개도에서 옆면의 넓이는 219.8cm²입니다. 이 전개도를 접어 만든 원기둥의 겉넓이는 몇 cm²인가요? (원주율: 3.14)") + netBox(210, 42, 24, { right: "7 cm" }),
    "376.8cm²",
    p("옆면의 가로는 밑면의 둘레이고 세로는 높이 7cm이므로, 밑면의 둘레는 219.8 ÷ 7 = 31.4(cm)입니다.") +
    p("(지름) × 3.14 = 31.4이므로 지름은 10cm, 반지름은 5cm입니다.") +
    p("밑면 한 개의 넓이는 5 × 5 × 3.14 = 78.5(cm²)이므로 겉넓이는 78.5 × 2 + 219.8 = 157 + 219.8 = 376.8(cm²)입니다."),
    { similarOf: "6-2s-u6-practice-57-original" });

  put(173, 30, "전개도가 가로 18.6cm, 세로 5cm인 원기둥의 겉넓이",
    p("전개도가 오른쪽과 같은 원기둥의 겉넓이는 몇 cm²인지 구하세요. (원주율: 3.1)") + netBox(210, 42, 24, { right: "5 cm", inside: "18.6 cm" }),
    "148.8cm²",
    p("옆면의 가로 18.6cm는 밑면의 둘레이므로 (지름) × 3.1 = 18.6, 지름은 6cm, 반지름은 3cm입니다.") +
    p("옆면의 넓이: 18.6 × 5 = 93(cm²)") + p("두 밑면의 넓이: 3 × 3 × 3.1 × 2 = 55.8(cm²)") + p("겉넓이: 93 + 55.8 = 148.8(cm²)"),
    { similarOf: "6-2s-u6-practice-57-original" });

  const f31 = (() => {
    const cx = 80, ty = 40, rx = 40, ry = 12, h = 100;
    const b = cyl(cx, ty, rx, ry, h) + dot(cx, ty, 2) + L(cx, ty, cx + rx, ty, 1.4) + lead([cx + 30, ty - 4], [cx + 62, ty - 20]) + T(cx + 84, ty - 16, "4 cm", 13);
    return sv(230, ty + h + 30, "원기둥", b, 230);
  })();
  put(173, 31, "겉넓이가 326.56cm²이고 밑면의 반지름이 4cm인 원기둥의 높이",
    p("오른쪽 원기둥의 겉넓이가 326.56cm²일 때 원기둥의 높이를 구하세요. (원주율: 3.14)") + f31,
    "9cm",
    p("두 밑면의 넓이: 4 × 4 × 3.14 × 2 = 100.48(cm²)") + p("옆면의 넓이: 326.56 − 100.48 = 226.08(cm²)") +
    p("옆면의 가로는 밑면의 둘레 4 × 2 × 3.14 = 25.12(cm)이므로 높이는 226.08 ÷ 25.12 = 9(cm)입니다."),
    { similarOf: "6-2s-u6-practice-61-original" });

  const f32 = (() => {
    const O = [100, 70], k = 28.3, Hh = 130;
    const A = [O[0] - k, O[1] - k], B = [O[0] + k, O[1] - k];
    const b = PG([A, O, [O[0], O[1] + Hh], [A[0], A[1] + Hh]], "#f2f2f2") + PG([O, B, [B[0], B[1] + Hh], [O[0], O[1] + Hh]], "#c8c8c8") +
      `<path d="M${f(A[0])} ${f(A[1])}A40 40 0 0 1 ${f(B[0])} ${f(B[1])}L${O[0]} ${O[1]}Z" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` + `<path d="M${O[0] - 7} ${O[1] - 7}L${O[0]} ${O[1] - 14}L${O[0] + 7} ${O[1] - 7}" fill="none" stroke="${INK}" stroke-width=".9"/>` +
      lead([B[0] - 2, B[1] + 40], [B[0] + 34, B[1] + 28]) + T(B[0] + 56, B[1] + 32, "4 cm", 13) + Q([A[0] - 2, A[1]], [A[0] - 2, A[1] + Hh], -10) + T(A[0] - 48, A[1] + 70, "13 cm", 13);
    return sv(240, 240, "원기둥의 일부분", b, 240);
  })();
  put(173, 32, "원기둥의 1/4 모양 입체도형의 겉넓이",
    p("오른쪽 입체도형은 원기둥의 일부분입니다. 겉넓이는 몇 cm²인가요? (원주율: 3.14)") + f32,
    "210.76cm²",
    p("풀이 기준: 윗면과 아랫면은 반지름 4cm인 원의 4분의 1(중심각 90°)인 부채꼴이고, 높이는 13cm입니다.") +
    p("윗면과 아랫면의 넓이의 합: 4 × 4 × 3.14 ÷ 4 × 2 = 25.12(cm²)") +
    p("굽은 옆면의 넓이: (4 × 2 × 3.14) ÷ 4 × 13 = 6.28 × 13 = 81.64(cm²)") +
    p("직사각형 모양의 옆면 2개: 4 × 13 × 2 = 104(cm²)") + p("겉넓이: 25.12 + 81.64 + 104 = 210.76(cm²)입니다."),
    { similarOf: "6-2-u6-practice-51" });

  // ===== PDF 174쪽 (인쇄 180쪽): 확인학습 33~40 =====
  const f33 = (() => {
    const b = C(197, 50, 36, "#f2f2f2") + rect(20, 86, 230, 66) + C(72, 188, 36, "#f2f2f2") + L(197, 14, 197, 152, 1.4) + L(72, 188, 108, 188, 1.4) + dot(72, 188, 2) +
      `<path d="M199 14Q238 84 199 152" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="4 3"/>` +
      lead([228, 62], [262, 34]) + T(286, 34, "11 cm", 13) + lead([98, 206], [130, 226]) + T(150, 230, "3 cm", 13);
    return sv(310, 240, "원기둥의 전개도", b, 310);
  })();
  put(174, 33, "전개도를 접어 만든 원기둥의 겉넓이(반지름 3cm, 11cm는 위 원의 지름과 옆면의 세로를 합한 길이)",
    p("오른쪽 원기둥의 전개도를 접어 만들 수 있는 원기둥의 겉넓이는 몇 cm²인지 구하세요. (원주율: 3.14)") + f33,
    "150.72cm²",
    p("풀이 기준: 11cm는 위쪽 원의 맨 위에서 옆면의 아래쪽 끝까지(원의 지름 + 옆면의 세로)를 나타낸 길이이고, 3cm는 아래쪽 원의 반지름입니다.") +
    p("원의 지름은 3 × 2 = 6(cm)이므로 옆면의 세로, 즉 원기둥의 높이는 11 − 6 = 5(cm)입니다.") +
    p("두 밑면의 넓이: 3 × 3 × 3.14 × 2 = 56.52(cm²)") + p("옆면의 넓이: (3 × 2 × 3.14) × 5 = 18.84 × 5 = 94.2(cm²)") + p("겉넓이: 56.52 + 94.2 = 150.72(cm²)"));

  const oblique = (x0, y0, u) => (x, y, z) => [x0 + x * u + y * 0.5 * u, y0 - z * u - y * 0.32 * u];
  const f34 = (() => {
    const P = oblique(30, 250, 7.6), s = 20;
    const b = PG([P(0, 0, s), P(s, 0, s), P(s, s, s), P(0, s, s)], "#fff") + PG([P(0, 0, 0), P(s, 0, 0), P(s, 0, s), P(0, 0, s)], "#a8a8a8") + PG([P(s, 0, 0), P(s, s, 0), P(s, s, s), P(s, 0, s)], "#5e5e5e") +
      L(...P(0, 0, 17.6), ...P(s, 0, 17.6), 1.2) +
      `<path d="M${f(P(0, 0, 0)[0] - 2)} ${f(P(0, 0, 0)[1] + 8)}Q${f(P(0, 0, 0)[0] + 8)} ${f(P(0, 0, 0)[1] + 20)} ${f(P(0, 0, 0)[0] + 14)} ${f(P(0, 0, 0)[1] + 22)}" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>` +
      `<path d="M${f(P(s, 0, 0)[0] - 10)} ${f(P(s, 0, 0)[1] + 22)}Q${f(P(s, 0, 0)[0] + 2)} ${f(P(s, 0, 0)[1] + 16)} ${f(P(s, 0, 0)[0] + 6)} ${f(P(s, 0, 0)[1] + 6)}" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>` +
      T(P(10, 0, 0)[0], P(10, 0, 0)[1] + 34, "20 cm", 14);
    return sv(260, 300, "정육면체 모양의 상자", b, 260);
  })();
  put(174, 34, "정육면체 모양의 상자 안에 꼭 맞는 원기둥의 겉넓이",
    p("오른쪽 정육면체 모양의 상자 안에 꼭 맞는 원기둥을 넣었습니다. 넣은 원기둥의 겉넓이는 몇 cm²인가요? (원주율: 3) (단, 상자의 두께는 생각하지 않습니다.)") + f34,
    "1800cm²",
    p("원기둥이 정육면체 모양의 상자에 꼭 맞으므로 원기둥의 높이는 20cm, 밑면의 지름은 20cm, 반지름은 10cm입니다.") +
    p("두 밑면의 넓이: 10 × 10 × 3 × 2 = 600(cm²)") + p("옆면의 넓이: (10 × 2 × 3) × 20 = 60 × 20 = 1200(cm²)") + p("겉넓이: 600 + 1200 = 1800(cm²)"));

  const f35 = (() => {
    const cx = 90, ty = 50, rx = 46, ry = 15, h = 100, t1 = 30 * Math.PI / 180, t2 = 150 * Math.PI / 180;
    const Pt = (t, z = 0) => [cx + rx * Math.cos(t), ty + ry * Math.sin(t) + z];
    const P1 = Pt(t1), P2 = Pt(t2), P1b = Pt(t1, h), P2b = Pt(t2, h), Cb = [cx, ty + h];
    const body = `<path d="M${cx - rx} ${ty}V${ty + h}A${rx} ${ry} 0 0 0 ${f(P2b[0])} ${f(P2b[1])}L${cx} ${ty + h}L${f(P1b[0])} ${f(P1b[1])}A${rx} ${ry} 0 0 0 ${cx + rx} ${ty + h}V${ty}Z" fill="#f2f2f2" stroke="none"/>`;
    const b = body + PG([[cx, ty], P1, P1b, Cb], "#cfcfcf") + PG([[cx, ty], P2, P2b, Cb], "#a8a8a8") +
      L(cx - rx, ty, cx - rx, ty + h) + L(cx + rx, ty, cx + rx, ty + h) +
      `<path d="M${cx - rx} ${ty + h}A${rx} ${ry} 0 0 0 ${f(P2b[0])} ${f(P2b[1])}M${f(P1b[0])} ${f(P1b[1])}A${rx} ${ry} 0 0 0 ${cx + rx} ${ty + h}" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
      `<path d="M${f(P2[0])} ${f(P2[1])}A${rx} ${ry} 0 1 1 ${f(P1[0])} ${f(P1[1])}L${cx} ${ty}Z" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` +
      L(cx, ty, cx, ty + h, 1.4) +
      lead([cx + 26, ty - 8], [cx + 62, ty - 26]) + T(cx + 82, ty - 22, "2 cm", 13) + Q([cx + rx + 8, ty - 2], [cx + rx + 8, ty + h - 6], 14) + T(cx + rx + 44, ty + 54, "5 cm", 13) +
      `<path d="M${f(P2b[0] + 4)} ${f(P2b[1] + 8)}Q${cx} ${ty + h + 26} ${f(P1b[0] - 4)} ${f(P1b[1] + 8)}" fill="none" stroke="${INK}" stroke-width="1"/>` + T(cx, ty + h + 40, "120°", 13);
    return sv(280, 200, "원기둥의 일부분", b, 280);
  })();
  put(174, 35, "원기둥의 1/3을 잘라 낸 입체도형의 겉넓이",
    p("오른쪽 입체도형은 원기둥의 " + `<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span>` + "만큼을 잘라 낸 것입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3)") + f35,
    "76cm²",
    p("풀이 기준: 2cm는 밑면의 반지름, 5cm는 높이이고, 잘라 낸 부분의 중심각은 120°입니다.") +
    p("남은 부분은 원기둥의 " + `<span class="math-fraction" role="img" aria-label="3분의 2"><span>2</span><span>3</span></span>` + "(중심각 240°)입니다.") +
    p("윗면과 아랫면: 2 × 2 × 3 × 2 = 24(cm²)이고 이것의 " + `<span class="math-fraction" role="img" aria-label="3분의 2"><span>2</span><span>3</span></span>` + "이므로 16cm²") +
    p("굽은 옆면: (2 × 2 × 3) × 5 = 60(cm²)이고 이것의 " + `<span class="math-fraction" role="img" aria-label="3분의 2"><span>2</span><span>3</span></span>` + "이므로 40cm²") +
    p("잘라 낸 면은 가로 2cm(반지름), 세로 5cm(높이)인 직사각형 2개이므로 2 × 5 × 2 = 20(cm²)") + p("겉넓이: 16 + 40 + 20 = 76(cm²)"),
    { similarOf: "6-2-u6-e4-mission-2" });

  const f36 = (() => {
    const P = oblique(60, 200, 12.5), s = 9;
    const arc = n => Array.from({ length: n + 1 }, (_, i) => { const th = (Math.PI / 2) * (1 - i / n); return [s * Math.cos(th), s * Math.sin(th)]; });
    const A = arc(16), toP = z => A.map(q => P(q[0], q[1], z));
    const topPts = [P(s, 0, s), P(s, s, s), P(0, s, s)].concat(toP(s).slice(1, -1).reverse()).concat([P(s, 0, s)]);
    const arcTop = toP(s), arcBot = toP(0);
    const cubeDash = [[[0, 0, 0], [s, 0, 0]], [[0, 0, 0], [0, s, 0]], [[0, 0, 0], [0, 0, s]], [[0, 0, s], [s, 0, s]], [[0, 0, s], [0, s, s]], [[s, 0, s], [s, 0, 0]]];
    let b = cubeDash.map(e => L(...P(...e[0]), ...P(...e[1]), 1, "3 3")).join("");
    b += PG([P(s, 0, 0), P(s, s, 0), P(s, s, s), P(s, 0, s)], "#555") + PG(arcBot.concat(arcTop.slice().reverse()), "#8a8a8a") + PL(topPts, 1.4, "#fff", "", true) +
      PL(arcTop, 1.4) + PL(arcBot, 1.4);
    b += lead([P(s, 0, 0)[0] + 2, P(s, 0, 0)[1] - 6], [P(s, 0, 0)[0] + 38, P(s, 0, 0)[1] - 4]) + T(P(s, 0, 0)[0] + 62, P(s, 0, 0)[1] - 2, "9 cm", 13);
    return sv(300, 240, "정육면체에서 원기둥의 일부를 잘라 낸 입체도형", b, 300);
  })();
  put(174, 36, "정육면체에서 원기둥의 일부를 잘라 낸 입체도형의 겉넓이",
    p("오른쪽 입체도형은 한 모서리가 9cm인 정육면체에서 원기둥의 일부를 잘라 낸 것입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3)") + f36,
    "324cm²",
    p("풀이 기준: 잘라 낸 부분은 밑면의 반지름이 9cm이고 높이가 9cm인 원기둥의 " + `<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>` + "입니다.") +
    p("윗면과 아랫면은 각각 (정사각형 − 부채꼴)이므로 한 면의 넓이는 9 × 9 − 9 × 9 × 3 ÷ 4 = 81 − 60.75 = 20.25(cm²), 두 면은 40.5cm²입니다.") +
    p("정육면체의 옆면 중 남은 2개의 면은 9 × 9 = 81(cm²)씩 2개이므로 162cm²입니다.") +
    p("굽은 면의 넓이: (9 × 2 × 3) ÷ 4 × 9 = 13.5 × 9 = 121.5(cm²)") + p("겉넓이: 40.5 + 162 + 121.5 = 324(cm²)"),
    { similarOf: "6-2s-u6-practice-66-original" });

  const f37 = (() => {
    const cx = 70, ty = 40, rx = 40, ry = 12, h = 100;
    const b = cyl(cx, ty, rx, ry, h) + dot(cx, ty, 2) + L(cx, ty, cx + rx, ty, 1.2, "3 3") + lead([cx + 8, ty], [cx + 80, ty - 14]) + T(cx + 106, ty - 10, "8 cm", 13) + Q([cx + rx + 2, ty], [cx + rx + 2, ty + h], 12) + blank(cx + rx + 26, ty + 40, 46, 36) + T(cx + rx + 100, ty + 64, "cm", 13);
    return sv(290, ty + h + 30, "원기둥", b, 290);
  })();
  put(174, 37, "밑면의 반지름 8cm, 겉넓이 1256cm²인 원기둥의 높이",
    p("오른쪽 그림에서 밑면의 반지름의 길이가 8cm, 겉넓이가 1256cm²일 때, 원기둥의 높이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") + f37,
    "17cm",
    p("두 밑면의 넓이: 8 × 8 × 3.14 × 2 = 401.92(cm²)") + p("옆면의 넓이: 1256 − 401.92 = 854.08(cm²)") +
    p("옆면의 가로는 밑면의 둘레 8 × 2 × 3.14 = 50.24(cm)이므로 높이는 854.08 ÷ 50.24 = 17(cm)입니다."),
    { similarOf: "6-2s-u6-practice-61-original" });

  const f38 = (() => {
    const b = rect(60, 20, 150, 78, "#9a9a9a") + Q([60, 20], [60, 98], -8) + T(24, 64, "9 cm", 13);
    return sv(240, 120, "원기둥을 앞에서 본 모양", b, 240);
  })();
  put(174, 38, "밑면의 넓이가 251.1cm²이고 앞에서 본 모양이 가로 18cm, 세로 9cm인 원기둥의 겉넓이",
    p("어떤 원기둥의 한 밑면의 넓이는 251.1cm²입니다. 이 원기둥을 앞에서 본 모양이 다음과 같을 때 이 원기둥의 겉넓이는 몇 cm²인가요? (원주율: 3.1)") + f38,
    "1004.4cm²",
    p("풀이 기준: 9cm는 앞에서 본 직사각형의 세로, 곧 원기둥의 높이입니다.") +
    p("(반지름) × (반지름) × 3.1 = 251.1이므로 (반지름) × (반지름) = 81, 반지름은 9cm입니다.") +
    p("두 밑면의 넓이: 251.1 × 2 = 502.2(cm²)") + p("옆면의 넓이: (9 × 2 × 3.1) × 9 = 55.8 × 9 = 502.2(cm²)") + p("겉넓이: 502.2 + 502.2 = 1004.4(cm²)"),
    { similarOf: "6-2-u6-practice-50" });

  const f39 = (() => {
    const cx = 120, ty = 24, by = 140, rx = 66, ry = 17;
    const b = cone(cx, ty, by, rx, ry) + L(cx, ty, cx, by, 1, "3 3") + L(cx, by, cx + rx, by, 1, "3 3") + dot(cx, by, 1.8) + rt(cx, by, 1, -1, 7) + lead([cx - 4, 84], [cx - 44, 50]) + T(cx - 64, 46, "12 cm", 13) + Q([cx, ty], [cx + rx, by], 14) + T(cx + rx + 6, 82, "15 cm", 13) + lead([cx + 30, by + ry - 2], [cx + 60, by + 34]) + T(cx + 82, by + 38, "9 cm", 13);
    return sv(290, 200, "원뿔", b, 290);
  })();
  put(174, 39, "밑면의 반지름 9cm, 높이 12cm, 모선 15cm인 원뿔의 겉넓이",
    p("다음 원뿔에서 밑면의 반지름의 길이는 9cm, 높이는 12cm, 모선의 길이는 15cm일 때, 이 원뿔의 겉넓이를 구하세요. (원주율: 3.1)") + f39,
    "669.6cm²",
    p("밑면의 넓이: 9 × 9 × 3.1 = 251.1(cm²)") + p("옆면의 넓이는 (모선) × (밑면의 반지름) × (원주율)이므로 15 × 9 × 3.1 = 418.5(cm²)") + p("겉넓이: 251.1 + 418.5 = 669.6(cm²)"),
    { similarOf: "6-2s-u6-practice-67-original" });

  const f40 = (() => {
    const cx = 110, rx = 44, ry = 12, cty = 100, h = 66, ap = 42;
    const b = cyl(cx, cty, rx, ry, h) + PG([[cx, ap], [cx - rx, cty], [cx + rx, cty]], "#d8d8d8", 0) + back(cx, cty, rx, ry) + L(cx, ap, cx - rx, cty) + L(cx, ap, cx + rx, cty) + E(cx, cty, rx, ry, "none") + L(cx, ap, cx, cty, 1, "3 3") + L(cx, cty, cx + rx, cty, 1, "3 3") + dot(cx, cty, 1.8) + rt(cx, cty, 1, -1, 6) +
      `<path d="M${cx - rx + 6} ${cty - 26}Q${cx - 30} ${ap - 4} ${cx} ${ap}" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>` + `<path d="M44 54h28" stroke="${INK}" stroke-width="1"/><path d="M80 54l-9-4 2 4-2 4z" fill="${INK}" stroke="none"/>` + T(6, 59, "5 cm", 13, "start") +
      lead([cx + 8, 70], [cx + 40, 44]) + T(cx + 58, 40, "4 cm", 13) + lead([cx + 24, 82], [cx + 62, 70]) + T(cx + 82, 70, "3 cm", 13) + Q([cx + rx + 3, cty], [cx + rx + 3, cty + h], 11) + T(cx + rx + 34, cty + 40, "5 cm", 13);
    return sv(270, 200, "원기둥과 원뿔을 붙인 입체도형", b, 270);
  })();
  put(174, 40, "밑면이 합동인 원기둥과 원뿔을 붙여 만든 입체도형의 겉넓이",
    p("다음은 밑면이 합동인 원기둥과 원뿔을 붙여서 만든 입체도형입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3.1)") + f40,
    "167.4cm²",
    p("풀이 기준: 원뿔의 높이 4cm, 밑면의 반지름 3cm, 모선 5cm이고 원기둥의 높이는 5cm입니다.") +
    p("겉넓이는 (원뿔의 옆면) + (원기둥의 옆면) + (원기둥의 아랫면)입니다. 원뿔의 밑면과 원기둥의 윗면은 붙어 있어 겉넓이에 들어가지 않습니다.") +
    p("원뿔의 옆면: 5 × 3 × 3.1 = 46.5(cm²)") + p("원기둥의 옆면: (3 × 2 × 3.1) × 5 = 18.6 × 5 = 93(cm²)") + p("원기둥의 아랫면: 3 × 3 × 3.1 = 27.9(cm²)") + p("겉넓이: 46.5 + 93 + 27.9 = 167.4(cm²)"),
    { similarOf: "6-2s-u6-practice-67-original" });

  // ===== PDF 175쪽 (인쇄 181쪽): 확인학습 41~48 =====
  const f41 = (() => {
    const cx = 100, cy = 100, rx = 70, ry = 18, h = 84;
    const b = PG([[cx, cy - h], [cx - rx, cy], [cx + rx, cy]], "#e6e6e6", 0) + PG([[cx, cy + h], [cx - rx, cy], [cx + rx, cy]], "#f2f2f2", 0) +
      back(cx, cy, rx, ry) + L(cx, cy - h, cx - rx, cy) + L(cx, cy - h, cx + rx, cy) + L(cx, cy + h, cx - rx, cy) + L(cx, cy + h, cx + rx, cy) + front(cx, cy, rx, ry) +
      Q([cx, cy - h], [cx + rx, cy], 12) + T(cx + rx + 40, cy - 42, "3 cm", 14) + Q([cx + rx, cy], [cx, cy + h], 12) + T(cx + rx + 40, cy + 54, "3 cm", 14);
    return sv(290, 210, "두 원뿔의 밑면을 붙인 입체도형", b, 290);
  })();
  put(175, 41, "모선 3cm인 합동인 두 원뿔을 붙인 입체도형의 겉넓이가 9cm²일 때 원뿔의 밑면의 반지름",
    p("오른쪽 도형은 모선의 길이가 3cm인 합동인 두 원뿔의 밑면을 붙여서 만든 것입니다. 이 입체도형의 겉넓이가 9cm²일 때, 붙이기 전 원뿔의 밑면의 반지름의 길이는 몇 cm인가요? (단, 원주율: 3)") + f41,
    "0.5cm",
    p("붙인 입체도형의 겉넓이는 두 원뿔의 옆면의 넓이의 합입니다. 밑면은 붙어 있어서 겉넓이에 들어가지 않습니다.") +
    p("원뿔 한 개의 옆면의 넓이는 (모선) × (밑면의 반지름) × (원주율) = 3 × (반지름) × 3 = 9 × (반지름)입니다.") +
    p("두 원뿔의 옆면의 넓이의 합은 9 × (반지름) × 2 = 18 × (반지름) = 9이므로 반지름은 9 ÷ 18 = 0.5(cm)입니다."));

  const f42 = (() => {
    const cx = 150, ty = 24, by = 124, rx = 80, ry = 20;
    const b = cone(cx, ty, by, rx, ry) + L(cx, ty, cx, by, 1, "3 3") + L(cx - rx, by, cx + rx, by, 1, "3 3") + dot(cx, by, 1.8) + rt(cx, by, 1, -1, 7) +
      lead([cx - 58, by - 24], [cx - 94, by - 50]) + T(cx - 128, by - 52, "60°", 13) + lead([cx - 20, by + ry - 1], [cx - 40, by + 34]) + T(cx - 70, by + 38, "18 cm", 13);
    return sv(300, 190, "원뿔", b, 300);
  })();
  put(175, 42, "밑면과 모선이 이루는 각이 60°이고 한 길이가 18cm인 원뿔의 겉넓이",
    p("다음 원뿔의 겉넓이를 구하세요. (단, 원주율: 3)") + f42,
    "729cm²",
    p("풀이 기준: 18cm는 밑면의 지름입니다(그림의 점선은 밑면의 지름을 나타냅니다).") +
    p("원뿔의 밑면의 지름을 지나게 자른 단면은 이등변삼각형이고 밑각이 60°이므로 세 각이 모두 60°인 정삼각형입니다. 따라서 모선의 길이는 밑면의 지름과 같은 18cm입니다.") +
    p("밑면의 반지름은 18 ÷ 2 = 9(cm)이므로 밑면의 넓이는 9 × 9 × 3 = 243(cm²)입니다.") +
    p("옆면의 넓이는 (모선) × (밑면의 반지름) × (원주율) = 18 × 9 × 3 = 486(cm²)입니다.") + p("겉넓이: 243 + 486 = 729(cm²)"));

  const f43 = (() => {
    const cx = 130, ty = 24, by = 116, rx = 90, ry = 20;
    const b = cone(cx, ty, by, rx, ry) + dot(cx, by, 2.2) + L(cx, by, cx + rx, by, 1.4) + Q([cx, ty], [cx + rx, by], 14) + T(cx + rx + 14, 60, "10 cm", 14, "start") + lead([cx + 30, by + ry - 2], [cx + 54, by + 40]) + T(cx + 76, by + 44, "6 cm", 14);
    return sv(290, 190, "원뿔 모양의 통", b, 290);
  })();
  put(175, 43, "원기둥 모양 통에 필요한 페인트로 원뿔 모양 통에 필요한 페인트의 양 구하기",
    p("밑면의 반지름이 20cm이고, 높이가 60cm인 원기둥 모양의 통의 겉면을 모두 색칠하는 데 2512mL의 페인트가 필요합니다. 다음 그림과 같은 원뿔 모양의 통의 겉면을 모두 색칠하는 데 필요한 페인트는 몇 mL인가요? (단, 원주율: 3.14)") + f43,
    "75.36mL",
    p("풀이 기준: 6cm는 밑면의 반지름, 10cm는 모선의 길이입니다.") +
    p("원기둥 모양의 통의 겉넓이: 20 × 20 × 3.14 × 2 + (20 × 2 × 3.14) × 60 = 2512 + 7536 = 10048(cm²)") +
    p("10048cm²를 칠하는 데 2512mL가 필요하므로 1mL로는 10048 ÷ 2512 = 4(cm²)를 칠할 수 있습니다.") +
    p("원뿔 모양의 통의 겉넓이: 6 × 6 × 3.14 + 10 × 6 × 3.14 = 113.04 + 188.4 = 301.44(cm²)") + p("필요한 페인트의 양: 301.44 ÷ 4 = 75.36(mL)"));

  const f44 = (() => {
    const A = [155, 20], Lp = [30, 222], F = [165, 270], Rp = [300, 318], d = [135, 48], pv = [95, -85];
    const ell = (t0, t1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const th = (t0 + (t1 - t0) * i / n) * Math.PI; return [F[0] + d[0] * Math.cos(th) + pv[0] * Math.sin(th), F[1] + d[1] * Math.cos(th) + pv[1] * Math.sin(th)]; });
    const solid = ell(0, 0.55), dash = ell(0.55, 1);
    const tx = (x, y, str, fs = 21) => T(x, y, str, fs);
    const b = `<g transform="scale(.64)">` + PL([A].concat(solid), 0, "#dcdcdc", "", true) + PG([A, Lp, Rp], "#fff", 2) + PG([A, F, Rp], "#c4c4c4", 2) + PL(solid, 2) + PL(dash, 1.6, "none", "6 6") +
      L(A[0], A[1], F[0], F[1], 2) + `<path d="M${F[0] - 16} ${F[1]}V${F[1] - 16}H${F[0]}" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
      `<path d="M${A[0]} ${A[1]}Q18 70 ${Lp[0] + 4} ${Lp[1] - 8}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 6"/>` +
      `<path d="M${F[0]} ${F[1] + 2}Q${F[0] + 4} ${F[1] + 26} ${F[0] + 14} ${F[1] + 36}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 5"/><path d="M${F[0] + 60} ${F[1] + 58}L${Rp[0] - 6} ${Rp[1] + 8}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="5 5"/>` +
      tx(26, 112, "5 cm", 24) + tx(70, 190, "4 cm", 24) + tx(F[0] + 36, F[1] + 64, "3 cm", 24) + `</g>`;
    return sv(230, 235, "원뿔을 반으로 자른 입체도형", b, 260);
  })();
  put(175, 44, "높이가 4cm인 원뿔을 꼭짓점에서 반으로 자른 입체도형의 겉넓이",
    p("다음 그림은 높이가 4cm인 원뿔을 원뿔의 꼭짓점에서 반으로 자른 입체도형입니다. 이 입체도형의 겉넓이를 구하세요. (단, 원주율: 3)") + f44,
    "48cm²",
    p("풀이 기준: 3cm는 밑면의 반지름, 4cm는 높이, 5cm는 모선의 길이입니다.") +
    p("원뿔의 옆면의 절반: 5 × 3 × 3 ÷ 2 = 22.5(cm²)") + p("밑면의 절반(반원): 3 × 3 × 3 ÷ 2 = 13.5(cm²)") +
    p("잘라 낸 면은 밑변이 3 × 2 = 6(cm), 높이가 4cm인 삼각형이므로 6 × 4 ÷ 2 = 12(cm²)") + p("겉넓이: 22.5 + 13.5 + 12 = 48(cm²)"));

  // ===== 4. 여러 가지 회전체 =====
  const f45 = (() => {
    const AX = (x1, y1, x2, y2) => L(x1, y1, x2, y2, 1.4);
    let b = T(20, 24, "①", 14) + cyl(110, 40, 38, 11, 76) + AX(110, 14, 110, 148);
    b += T(300, 24, "②", 14) + PG([[250, 90], [330, 50], [410, 90], [330, 130]], "#fff", 1.4) + E(330, 90, 12, 40, "#f2f2f2", 1.2) + AX(330, 10, 330, 168);
    b += T(20, 200, "③", 14) + `<path d="M64 214Q98 252 68 292L140 292Q120 252 144 214Z" fill="#f2f2f2" stroke="none"/><path d="M64 214Q98 252 68 292M144 214Q110 252 140 292" fill="none" stroke="${INK}" stroke-width="1.4"/>` + E(104, 214, 40, 9, "#fff") + front(104, 292, 36, 8) + back(104, 292, 36, 8) + front(104, 252, 20, 5) + back(104, 252, 20, 5) + AX(104, 196, 104, 306);
    b += T(300, 200, "④", 14) + `<path d="M300 224L388 258L300 292Z" fill="#f2f2f2" stroke="none"/>` + L(300, 224, 388, 258) + L(300, 292, 388, 258) + E(300, 258, 12, 34, "#fff", 1.4) + AX(264, 258, 416, 258);
    b += T(20, 350, "⑤", 14) + C(110, 410, 52, "#fff") + back(110, 410, 52, 14) + front(110, 410, 52, 14) + AX(72, 470, 148, 350);
    return sv(440, 500, "여러 가지 회전체와 회전축", b, 420);
  })();
  put(175, 45, "회전축을 잘못 나타낸 회전체 찾기",
    p("다음 회전체 중에서 회전축을 잘못 나타낸 것은 어느 것인가요?") + f45,
    "②",
    p("회전축은 회전체를 만들 때 평면도형이 도는 중심이 되는 직선으로, 회전체의 두 끝(또는 밑면의 중심)을 지나야 합니다.") +
    p("①, ③은 위와 아래 원의 중심을 지나는 직선, ④는 원뿔의 꼭짓점과 밑면의 중심을 지나는 직선, ⑤는 구의 중심을 지나는 직선이므로 바르게 나타냈습니다.") +
    p("②는 두 원뿔의 꼭짓점을 잇는 가로 방향의 직선이 회전축이어야 하는데, 이와 수직인 세로 방향의 직선을 나타냈으므로 잘못 나타냈습니다."));

  hold(175, 46, "회전체를 보고 돌리기 전의 평면도형 그리기",
    p("아래 오른쪽 회전체는 어떤 평면도형을 한 직선을 축으로 하여 한 번 돌려 얻은 것입니다. 왼쪽에 돌리기 전의 평면도형을 그려 보세요."));

  const f47 = (() => {
    const cx = 110, ty = 30, rt1 = 44, rb = 80, ry1 = 12, ry2 = 20, h = 130;
    const b = PG([[cx - rt1, ty], [cx - rb, ty + h], [cx + rb, ty + h], [cx + rt1, ty]], "#e6e6e6", 0) + back(cx, ty + h, rb, ry2) + L(cx - rt1, ty, cx - rb, ty + h) + L(cx + rt1, ty, cx + rb, ty + h) + front(cx, ty + h, rb, ry2) + E(cx, ty, rt1, ry1, "#fff");
    return sv(240, 210, "회전체", b, 240);
  })();
  put(175, 47, "원뿔대를 회전축을 품은 평면으로 자른 단면의 모양",
    p("다음 회전체를 회전축을 품은 평면으로 자른 단면은 어떤 도형인가요?") + f47,
    "사다리꼴(등변사다리꼴)",
    p("이 회전체는 윗면과 아랫면이 크기가 다른 원인 원뿔대입니다.") +
    p("회전축을 품은 평면으로 자르면 회전축을 중심으로 좌우가 대칭이고, 위와 아래의 변이 서로 평행하며 길이가 다르고 나머지 두 변의 길이가 같은 도형이 생깁니다. 따라서 단면은 (등변)사다리꼴입니다."),
    { similarOf: "6-2-u6-e3-exploration-2" });

  hold(175, 48, "회전체를 회전축을 품은 평면으로 자른 단면 그리기",
    p("다음 회전체를 회전축을 품은 평면으로 자른 단면을 그려 보세요."));

  // ===== PDF 176쪽 (인쇄 182쪽): 확인학습 49~56 =====
  hold(176, 49, "구를 앞에서 본 모양의 둘레와 넓이",
    p("다음 구를 앞에서 본 모양의 둘레는 몇 cm이고, 넓이는 몇 cm²인지 각각 구하세요. (원주율: 3)"));

  const f50 = (() => {
    const cx = 100, ty = 30, rx = 54, ry = 14, h = 70, tip = 62;
    const b = PG([[cx - rx, ty + h], [cx, ty + h + tip], [cx + rx, ty + h]], "#d8d8d8") + PG([[cx - rx, ty], [cx - rx, ty + h], [cx + rx, ty + h], [cx + rx, ty]], "#f2f2f2", 0) + back(cx, ty + h, rx, ry) + L(cx - rx, ty, cx - rx, ty + h) + L(cx + rx, ty, cx + rx, ty + h) + front(cx, ty + h, rx, ry) + E(cx, ty, rx, ry, "#e6e6e6") + L(cx - rx, ty + h, cx, ty + h + tip) + L(cx + rx, ty + h, cx, ty + h + tip) +
      Q([cx + rx + 2, ty], [cx + rx + 2, ty + h], 11) + T(cx + rx + 40, ty + 40, "7 cm", 13) + lead([cx + 40, ty + h + 14], [cx + 80, ty + h + 28]) + T(cx + 104, ty + h + 32, "8 cm", 13) + lead([cx - 22, ty + h + 34], [cx - 52, ty + h + 60]) + T(cx - 72, ty + h + 70, "5 cm", 13);
    return sv(250, 220, "원기둥과 원뿔을 붙인 회전체", b, 250);
  })();
  put(176, 50, "회전체를 만든 가장 작은 평면도형의 넓이(원기둥 7cm, 지름 8cm, 모선 5cm)",
    p("다음은 어떤 평면도형의 한 변을 축으로 하여 한 번 돌려 얻은 회전체입니다. 돌리기 전의 가장 작은 평면도형의 넓이는 몇 cm²인가요?") + f50,
    "34cm²",
    p("풀이 기준: 8cm는 밑면의 지름, 7cm는 원기둥의 높이, 5cm는 원뿔의 모선의 길이입니다. (반지름 4cm, 모선 5cm이므로 원뿔의 높이는 3cm입니다.)") +
    p("회전체는 회전축을 품은 평면으로 자르면 좌우가 대칭이므로, 돌리기 전의 가장 작은 평면도형은 단면의 반쪽입니다.") +
    p("그 반쪽은 가로 4cm, 세로 7cm인 직사각형과 밑변 4cm, 높이 3cm인 직각삼각형을 이어 붙인 모양입니다.") +
    p("직사각형의 넓이: 4 × 7 = 28(cm²), 직각삼각형의 넓이: 4 × 3 ÷ 2 = 6(cm²)") + p("따라서 넓이는 28 + 6 = 34(cm²)입니다."),
    { similarOf: "6-2-u6-e3-example-3" });

  copy(176, 51, "직사각형을 돌려 만든 회전체를 회전축에 수직인 평면으로 자른 단면의 둘레", "6-2s-u6-practice-46-original");
  copy(176, 52, "원뿔대를 회전축을 품은 평면으로 자른 단면의 넓이", "6-2s-u6-practice-48-original");

  const f53 = (() => {
    const cx = 130, ty = 34, rx = 52, ry = 14, h = 110;
    const b = cyl(cx, ty, rx, ry, h) + E(cx, ty, 8, 3, "#fff", 1) + L(cx - 8, ty, cx - 8, ty + h, 1, "3 3") + L(cx + 8, ty, cx + 8, ty + h, 1, "3 3") + back(cx, ty + h, 8, 3) +
      lead([cx + 26, ty - 8], [cx + 54, ty - 22]) + T(cx + 72, ty - 22, "10 cm", 13) + Q([cx - rx - 2, ty], [cx - rx - 2, ty + h], -10) + T(cx - rx - 38, ty + 60, "12 cm", 13) + lead([cx + 4, ty + h + 10], [cx + 36, ty + h + 26]) + T(cx + 56, ty + h + 30, "2 cm", 13);
    return sv(300, ty + h + 42, "가운데에 구멍이 뚫린 원기둥", b, 300);
  })();
  put(176, 53, "가운데에 구멍이 뚫린 원기둥을 회전축을 품은 평면으로 자른 단면의 넓이",
    p("다음 회전체를 회전축을 품은 평면으로 자른 단면의 넓이는 몇 cm²인가요?") + f53,
    "96cm²",
    p("풀이 기준: 10cm는 원기둥의 밑면의 지름, 2cm는 가운데 구멍의 지름, 12cm는 높이입니다.") +
    p("회전축을 품은 평면으로 자른 단면은 가운데 구멍 때문에 가로 (10 − 2) ÷ 2 = 4(cm), 세로 12cm인 직사각형 2개가 됩니다.") +
    p("넓이는 4 × 12 × 2 = 96(cm²)입니다. (큰 직사각형 10 × 12 = 120(cm²)에서 구멍 부분 2 × 12 = 24(cm²)를 빼도 120 − 24 = 96(cm²)입니다.)"),
    { similarOf: "6-2-u6-e3-example-3" });

  const f54 = (() => {
    const b = rect(70, 34, 110, 130, "#9a9a9a") + L(180, 20, 180, 190, 1.4) + `<path d="M168 20c0-9 24-9 24 0" fill="none" stroke="${INK}" stroke-width="1.2"/><path d="M168 20l-2-5M168 20l5-1" stroke="${INK}" stroke-width="1.2"/>` + Q([70, 34], [70, 164], -10) + T(30, 104, "9 cm", 13) + Q([70, 168], [180, 168], -6) + T(125, 192, "8 cm", 13);
    return sv(250, 205, "직사각형과 회전축", b, 250);
  })();
  put(176, 54, "직사각형을 돌린 회전체의 두 단면의 넓이의 차",
    p("다음 평면도형을 회전축을 중심으로 하여 한 번 돌려 회전체를 만들었습니다. 만든 회전체를 회전축을 품은 평면으로 자른 단면의 넓이와 회전축에 수직인 평면으로 자른 단면의 넓이의 차를 구하세요. (원주율: 3)") + f54,
    "48cm²",
    p("만든 회전체는 밑면의 반지름이 8cm이고 높이가 9cm인 원기둥입니다.") +
    p("회전축을 품은 평면으로 자른 단면은 가로 8 × 2 = 16(cm), 세로 9cm인 직사각형이므로 넓이는 16 × 9 = 144(cm²)입니다.") +
    p("회전축에 수직인 평면으로 자른 단면은 반지름이 8cm인 원이므로 넓이는 8 × 8 × 3 = 192(cm²)입니다.") + p("두 넓이의 차: 192 − 144 = 48(cm²)"),
    { similarOf: "6-2-u6-e4-mission-1" });

  copy(176, 55, "직각삼각형을 두 변을 축으로 돌린 회전체의 단면의 둘레의 차", "6-2s-u6-practice-51-original");

  put(176, 56, "세로가 가로의 6/11인 직사각형을 돌린 회전체의 단면의 넓이로 직사각형의 둘레 구하기",
    p("세로가 가로의 " + `<span class="math-fraction" role="img" aria-label="11분의 6"><span>6</span><span>11</span></span>` + "인 직사각형의 가로를 회전축으로 하여 한 번 돌려 회전체를 만들었습니다. 이 회전체를 회전축을 품은 평면으로 자른 단면의 넓이가 528cm²일 때, 돌리기 전 직사각형의 둘레는 몇 cm인가요?"),
    "68cm",
    p("가로를 축으로 돌린 회전체는 원기둥이고, 회전축을 품은 평면으로 자른 단면은 가로가 직사각형의 가로, 세로가 직사각형의 세로의 2배인 직사각형입니다.") +
    p("가로를 11칸, 세로를 6칸이라 하면 단면은 가로 11칸, 세로 6 × 2 = 12(칸)인 직사각형이므로 11 × 12 = 132(칸)의 넓이입니다.") +
    p("132칸의 넓이가 528cm²이므로 한 칸의 넓이는 528 ÷ 132 = 4(cm²)이고, 한 칸의 한 변은 2cm입니다. (2 × 2 = 4)") +
    p("직사각형의 가로는 11 × 2 = 22(cm), 세로는 6 × 2 = 12(cm)이므로 둘레는 (22 + 12) × 2 = 68(cm)입니다."),
    { similarOf: "6-2-u6-e3-mission-4" });

  // ===== PDF 177쪽 (인쇄 183쪽): 확인학습 57~60 =====
  const f57 = (() => {
    const cx = 90, ty = 34, rx = 58, ry = 16, h = 116;
    const b = cyl(cx, ty, rx, ry, h) + E(cx, ty, 34, 9, "#fff", 1.2) + dot(cx, ty, 1.8) + L(cx, ty, cx + 34, ty, 1, "3 3") + lead([cx + 30, ty + 6], [cx + 74, ty + 24]) + T(cx + 120, ty + 26, "10 cm", 13) + Q([cx + rx + 3, ty + 40], [cx + rx + 3, ty + h], 10) + T(cx + rx + 40, ty + 80, "22 cm", 13) + lead([cx + rx - 4, ty + h + 8], [cx + rx + 22, ty + h + 20]) + T(cx + rx + 46, ty + h + 24, "4 cm", 13);
    return sv(280, ty + h + 40, "가운데에 구멍이 뚫린 원기둥", b, 280);
  })();
  put(177, 57, "속이 빈 원기둥의 두 단면의 넓이의 차",
    p("다음 회전체를 회전축을 품은 평면으로 잘랐을 때 생기는 단면의 넓이와 회전축에 수직인 평면으로 잘랐을 때 생기는 단면의 넓이의 차를 구하세요. (원주율: 3)") + f57,
    "8cm²",
    p("풀이 기준: 10cm는 가운데 구멍의 지름, 4cm는 원기둥의 두께(바깥 반지름 − 구멍의 반지름), 22cm는 높이입니다.") +
    p("구멍의 반지름은 10 ÷ 2 = 5(cm), 바깥쪽 반지름은 5 + 4 = 9(cm)입니다.") +
    p("회전축을 품은 평면으로 자른 단면: 가로 4cm, 세로 22cm인 직사각형 2개이므로 4 × 22 × 2 = 176(cm²)") +
    p("회전축에 수직인 평면으로 자른 단면: 바깥 원에서 구멍의 원을 뺀 모양이므로 9 × 9 × 3 − 5 × 5 × 3 = 243 − 75 = 168(cm²)") + p("두 넓이의 차: 176 − 168 = 8(cm²)"),
    { similarOf: "6-2-u6-e4-mission-1" });

  copy(177, 58, "쌍원뿔을 회전축을 품은 평면으로 자른 단면 그리기와 넓이", "6-2s-u6-practice-54-original");

  const f59 = (() => {
    const ax = 150, top = [150, 44], bl = [30, 170], br = [150, 170], yl = 107;
    const xl = 150 - 120 * (yl - 24) / (150 - 24);
    const b = PG([top, bl, br], "#d8d8d8") + L(ax, 26, ax, 214, 1.4) + L(10, yl, 196, yl, 1.1, "6 3") + `<path d="M141 26c0-7 18-7 18 0" fill="none" stroke="${INK}" stroke-width="1.1"/>` + T(ax + 2, 12, "(가)", 12, "middle") + T(10, yl - 6, "(나)", 12, "start") +
      rt(ax, yl, -1, 1, 6) + rt(ax, br[1], -1, -1, 6) + T(ax + 26, 78, "3 cm", 12) + T(ax + 26, 144, "3 cm", 12) + T(90, 188, "6 cm", 12);
    return sv(230, 225, "직각삼각형과 회전축", b, 230);
  })();
  put(177, 59, "직각삼각형을 돌린 회전체를 축에 수직이고 직선 (나)를 품은 평면으로 자른 단면의 넓이",
    p("오른쪽 직각삼각형을 직선 (가)를 회전축으로 하여 1회전시켜 만든 회전체를 직선 (가)에 수직이고 직선 (나)를 품은 평면으로 자른 단면의 넓이를 구하시오. (원주율: 3.1)") + f59,
    "27.9cm²",
    p("풀이 기준: 직선 (나)는 직각삼각형의 높이를 3cm와 3cm로 나누는 선분입니다(밑변 6cm, 높이 6cm).") +
    p("(나)에서 자른 단면은 회전축에 수직이므로 원이고, 그 반지름은 (나)에서 빗변까지의 거리입니다. 위쪽의 작은 직각삼각형은 높이가 3cm인 직각이등변삼각형이므로 반지름은 3cm입니다.") +
    p("단면의 넓이: 3 × 3 × 3.1 = 27.9(cm²)"),
    { similarOf: "6-2-u6-e3-exploration-3" });

  put(177, 60, "반지름과 높이가 같은 원기둥과 원뿔의 단면의 넓이의 비",
    p("밑면의 반지름과 높이가 서로 같은 원기둥과 원뿔이 있습니다. 회전축을 품은 평면으로 잘랐을 때 생기는 원기둥의 단면의 넓이는 원뿔의 단면의 넓이의 몇 배인가요? (원주율: 3.1)"),
    "2배",
    p("밑면의 반지름과 높이를 모두 □cm라고 하면, 원기둥의 단면은 가로 □ × 2, 세로 □인 직사각형이므로 넓이는 □ × 2 × □입니다.") +
    p("원뿔의 단면은 밑변 □ × 2, 높이 □인 삼각형이므로 넓이는 □ × 2 × □ ÷ 2입니다.") +
    p("직사각형의 넓이는 같은 밑변·높이인 삼각형의 넓이의 2배이므로 원기둥의 단면의 넓이는 원뿔의 단면의 넓이의 2배입니다. (예: 반지름과 높이가 모두 10cm이면 200 ÷ 100 = 2)"),
    { similarOf: "6-2-u6-e3-mission-4" });
  // 유사문제 연결(생성기·검증 문항 묶음이 있는 심화 유형 위주). 같은 문제(copyOf) 항목에도 유사문제용으로 함께 붙인다.
  const SIM = {
    1: "6-2-u6-e1-exploration-1", 3: "6-2-u6-e1-example-1", 4: "6-2-u6-e1-example-1", 9: "6-2-u6-e1-example-1", 10: "6-2-u6-e1-example-1", 11: "6-2-u6-e1-example-1", 12: "6-2-u6-e1-example-1",
    13: "6-2-u6-e1-mission-2", 14: "6-2-u6-e1-example-2", 15: "6-2-u6-e1-mission-5",
    19: "6-2-u6-e2-exploration-1", 20: "6-2-u6-e2-example-1", 21: "6-2-u6-e2-mission-3", 24: "6-2-u6-e2-example-3", 25: "6-2-u6-e2-mission-2", 27: "6-2-u6-e2-mission-4",
    32: "6-2-u6-e4-example-2", 34: "6-2-u6-e4-exploration-1", 35: "6-2-u6-e4-mission-2", 36: "6-2-u6-e4-mission-3",
    47: "6-2-u6-e3-exploration-2", 50: "6-2-u6-e3-example-3", 51: "6-2-u6-e4-mission-1", 52: "6-2-u6-e3-example-3", 53: "6-2-u6-e3-example-3", 54: "6-2-u6-e4-mission-1",
    55: "6-2-u6-e4-mission-1", 56: "6-2-u6-e3-mission-4", 57: "6-2-u6-e4-mission-1", 58: "6-2-u6-e3-example-3", 59: "6-2-u6-e3-exploration-3", 60: "6-2-u6-e3-mission-4"
  };
  Object.keys(R).forEach(k => {
    const m = /^6-2i-u6-p\d+-practice-(\d+)$/.exec(k);
    if (!m) return;
    delete R[k].similarOf;
    if (SIM[m[1]]) R[k].similarOf = SIM[m[1]];
  });
})();
