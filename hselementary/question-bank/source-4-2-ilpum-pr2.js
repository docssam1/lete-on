// 2026-12-20: 일품 4-2 · 확인학습 묶음 pr2 — 교재 PDF 105~115쪽(인쇄 116~126쪽) 2단원 삼각형 확인학습 1~88번.
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u2-p{교재 PDF 쪽}-practice-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf? }
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다. 개수를 세는 문제의 정답·풀이는 그림의 선분을 그대로 읽어 계산한다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};
  const K = root.HSE_FIGURE_KIT;

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const HOLD = "원문 그림·정답을 더 확인해야 합니다.";

  // ---------- SVG 도우미(좌표는 교재 쪽의 pt 좌표를 그대로 쓴다) ----------
  const fig = (x0, y0, x1, y1, body, label, sc = 2.2) => {
    const m = 6, w = x1 - x0 + 2 * m, h = y1 - y0 + 2 * m;
    return `<svg viewBox="${x0 - m} ${y0 - m} ${w} ${h}" style="width:100%;max-width:${Math.round(w * sc)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  };
  const n1 = v => Math.round(v * 100) / 100;
  const S = (segs, w = 1.1, extra = "") => segs.map(([a, b, c, d]) => `<line x1="${n1(a)}" y1="${n1(b)}" x2="${n1(c)}" y2="${n1(d)}" stroke-width="${w}"${extra}/>`).join("");
  const DS = segs => S(segs, 0.9, ' stroke-dasharray="2.4 2.4"');
  const path = (pts, close, w = 1.1, fill = "none") => `<path d="M${pts.map(q => `${n1(q[0])} ${n1(q[1])}`).join("L")}${close ? "Z" : ""}" fill="${fill}" stroke-width="${w}"/>`;
  const PG = (pts, w, fill) => path(pts, true, w, fill);
  const PL = (pts, w) => path(pts, false, w);
  const dots = (pts, r = 1.2) => pts.map(q => `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="${r}" fill="#222" stroke="none"/>`).join("");
  const T = (x, y, s, fs = 9) => K.text(x, y, s, { font: fs });
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const onY = (a, b, y) => lerp(a, b, (y - a[1]) / (b[1] - a[1]));
  const onX = (a, b, x) => lerp(a, b, (x - a[0]) / (b[0] - a[0]));
  const isect = (a, b, c, d) => {
    const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [d[0] - c[0], d[1] - c[1]];
    const det = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((c[0] - a[0]) * d2[1] - (c[1] - a[1]) * d2[0]) / det;
    return [a[0] + d1[0] * t, a[1] + d1[1] * t];
  };
  const sg = (a, b) => [a[0], a[1], b[0], b[1]];
  const edges = (...pts) => pts.slice(0, -1).map((q, i) => sg(q, pts[i + 1]));
  const dirTo = (v, q) => (Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180 / Math.PI + 360) % 360;
  // 각 표시: v 꼭짓점, a·b 두 변 위의 점(또는 방향). 작은 쪽 각에 호를 그린다.
  const AM = (v, a, b, label, o = {}) => {
    const d1 = typeof a === "number" ? a : dirTo(v, a), d2 = typeof b === "number" ? b : dirTo(v, b);
    const span = (d2 - d1 + 360) % 360;
    const [from, to] = span <= 180 ? [d1, d2] : [d2, d1];
    return K.angleMark(Object.assign({ v, from, to, label, font: 8.5, r: 10 }, o));
  };
  const RM = (v, a, b, size = 5) => K.rightMark({ v, a: typeof a === "number" ? a : dirTo(v, a), b: typeof b === "number" ? b : dirTo(v, b), size, width: 0.8 });
  // 꼭짓점 이름: 점에서 (dx,dy)만큼 떨어진 곳
  const V = (q, dx, dy, s, fs = 9) => T(q[0] + dx, q[1] + dy, s, fs);
  // 길이 글자
  const mark = (a, b, nt = 1) => { // 같은 길이 표시(짧은 줄)
    const c = lerp(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    let s = "";
    for (let i = 0; i < nt; i++) {
      const o = (i - (nt - 1) / 2) * 2.4, cx = c[0] + ux * o, cy = c[1] + uy * o;
      s += `<line x1="${n1(cx - uy * 2.6)}" y1="${n1(cy + ux * 2.6)}" x2="${n1(cx + uy * 2.6)}" y2="${n1(cy - ux * 2.6)}" stroke-width="0.9"/>`;
    }
    return s;
  };

  // ---------- 삼각형 개수 세기(그림의 선분을 그대로 읽는다) ----------
  const mergeLines = (segs, tol = 0.8) => {
    const lines = [];
    for (const [x1, y1, x2, y2] of segs) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
      if (L < 1e-6) continue;
      let a = -dy / L, b = dx / L, c = a * x1 + b * y1;
      if (a < 0 || (Math.abs(a) < 1e-9 && b < 0)) { a = -a; b = -b; c = -c; }
      const t1 = x1 * b - y1 * a, t2 = x2 * b - y2 * a, lo = Math.min(t1, t2), hi = Math.max(t1, t2);
      const ln = lines.find(l => Math.abs(l.a - a) < 2e-2 && Math.abs(l.b - b) < 2e-2 && Math.abs(l.c - c) < tol);
      if (ln) ln.iv.push([lo, hi]); else lines.push({ a, b, c, iv: [[lo, hi]] });
    }
    for (const l of lines) {
      l.iv.sort((m, n) => m[0] - n[0]);
      const merged = [l.iv[0].slice()];
      for (const [lo, hi] of l.iv.slice(1)) {
        const last = merged[merged.length - 1];
        if (lo <= last[1] + tol) last[1] = Math.max(last[1], hi); else merged.push([lo, hi]);
      }
      l.iv = merged;
    }
    return lines;
  };
  const trianglesOf = (segs, tol = 0.8, minArea = 1) => {
    const L = mergeLines(segs, tol), out = [];
    const cross = (m, n) => {
      const det = m.a * n.b - m.b * n.a;
      return Math.abs(det) < 1e-3 ? null : [(m.c * n.b - m.b * n.c) / det, (m.a * n.c - m.c * n.a) / det];
    };
    const par = (l, q) => q[0] * l.b - q[1] * l.a;
    const cover = (l, t1, t2) => { const lo = Math.min(t1, t2), hi = Math.max(t1, t2); return l.iv.some(([a, b]) => a - tol <= lo && hi <= b + tol); };
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
      const A = L[i], B = L[j], C = L[k], pab = cross(A, B), pbc = cross(B, C), pac = cross(A, C);
      if (!pab || !pbc || !pac) continue;
      const area = Math.abs((pbc[0] - pab[0]) * (pac[1] - pab[1]) - (pac[0] - pab[0]) * (pbc[1] - pab[1])) / 2;
      if (area < minArea) continue;
      if (cover(A, par(A, pab), par(A, pac)) && cover(B, par(B, pab), par(B, pbc)) && cover(C, par(C, pac), par(C, pbc))) out.push({ v: [pab, pbc, pac], area });
    }
    return out;
  };
  const angleList = t => [0, 1, 2].map(i => {
    const a = t.v[i], b = t.v[(i + 1) % 3], c = t.v[(i + 2) % 3];
    const v1 = [b[0] - a[0], b[1] - a[1]], v2 = [c[0] - a[0], c[1] - a[1]];
    return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)))) * 180 / Math.PI;
  });
  const kindOf = (t, rt = 1.5) => { const m = Math.max(...angleList(t)); return Math.abs(m - 90) <= rt ? "직각" : m < 90 ? "예각" : "둔각"; };
  // 크기별(넓이가 같은 것끼리) 개수
  const bySize = tris => {
    const g = [];
    for (const t of tris.slice().sort((x, y) => x.area - y.area)) {
      const last = g[g.length - 1];
      if (last && t.area < last.area * 1.25) last.n++; else g.push({ area: t.area, n: 1 });
    }
    return g;
  };
  const sizeText = (tris, unitWord = "삼각형") => {
    const g = bySize(tris), names = ["가장 작은", "그 다음으로 작은", "세 번째로 작은", "네 번째로 작은", "다섯 번째로 작은", "여섯 번째로 작은", "일곱 번째로 작은", "여덟 번째로 작은", "아홉 번째로 작은", "열 번째로 작은"];
    return g.map((x, i) => `${names[i] || `${i + 1}번째로 작은`} 크기의 ${unitWord} ${x.n}개`).join(", ");
  };
  // 개수 문제: 그림(svg)·정답·풀이를 한꺼번에 만든다.
  const countSol = (segs, head, kind, filter) => {
    let tris = trianglesOf(segs);
    if (filter) tris = tris.filter(filter);
    const sum = bySize(tris).map(x => x.n).join(" + ");
    return { n: tris.length, tris, html: p(`${head}`) + p(bySize(tris).length > 6 ? `크기가 같은 것끼리 묶어 작은 것부터 차례로 빠짐없이 세어 봅니다.` : `크기가 작은 것부터 차례로 빠짐없이 세면 ${sizeText(tris, kind || "삼각형")}입니다.`) + p(`모두 ${sum}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) };
  };
  const cf = (segs, label, o = {}) => {
    const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]);
    const x0 = Math.min(...xs, ...(o.extraX || [])), x1 = Math.max(...xs, ...(o.extraX || [])), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pd = o.pad || 0;
    return { segs, svg: fig(x0 - pd, y0 - pd, x1 + pd, y1 + pd, (o.pre || "") + (o.stick ? stick(segs, o.stick) : S(segs, o.w || 1.1)) + (o.post || ""), label, o.sc || 2.2) };
  };
  const stick = (segs, pts) => S(segs, 2.2) + dots(pts, 1.9);

  // ---------- 확인학습 등록 ----------
  const GP = "확인학습";
  const add = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u2-p${pdfPage}-practice-${no}`] = Object.assign({
      unit: 2, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GP, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, no, name, copyOf) => {
    R[`4-2i-u2-p${pdfPage}-practice-${no}`] = { unit: 2, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GP, name, copyOf };
  };
  const counting = (pdfPage, no, name, question, built, head, kind, filter, ext = 0.6) => {
    const r = countSol(ext ? built.segs.map(q => extSeg(q, ext)) : built.segs, head, kind, filter);
    add(pdfPage, no, name, p(question) + built.svg, `${r.n}개`, r.html);
    COUNTS[`${pdfPage}-${no}`] = r.n;
    return r;
  };
  const extSeg = ([x1, y1, x2, y2], e = 0.6) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L; return [x1 - ux * e, y1 - uy * e, x2 + ux * e, y2 + uy * e]; };
  const COUNTS = (root.__PR2_COUNTS = {});
  const BIG_Q = "크고 작은 삼각형은 모두 몇 개인가요?";
  const TRI_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  const HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.";
  const HEAD_EQ = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 정삼각형을 모두 셉니다.";
  const shade = (pts, g = "#e4e4e4") => `<path d="M${pts.map(q => `${n1(q[0])} ${n1(q[1])}`).join("L")}Z" fill="${g}" stroke="none"/>`;
  // 한 줄(여러 선분)로 이어진 선을 점 목록으로 선분 목록으로
  const lines = (...ls) => ls.map(l => sg(l[0], l[1]));

  // 예각·직각·둔각 삼각형 개수 문제: 종류별로 센다
  const KIND_HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중에서, 세 각이 모두 예각인 것은 예각삼각형, 한 각이 둔각인 것은 둔각삼각형, 한 각이 직각인 것은 직각삼각형으로 셉니다.";
  const kindsOf = (segs, ext = 0.6) => {
    const tris = trianglesOf(ext ? segs.map(q => extSeg(q, ext)) : segs);
    const by = k => tris.filter(t => kindOf(t) === k);
    return { tris, ac: by("예각"), ob: by("둔각"), rt: by("직각") };
  };
  const kindLine = (tris, word) => tris.length ? p(`${word}은 ${sizeText(tris, word)}이므로 ${bySize(tris).map(x => x.n).join(" + ")}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) : p(`${word}은 없습니다.`);
  const kindCounting = (pdfPage, no, name, question, built, want, ext, answerFn) => {
    const k = kindsOf(built.segs, ext);
    const parts = want.map(w => ({ ac: ["예각삼각형", k.ac], ob: ["둔각삼각형", k.ob], rt: ["직각삼각형", k.rt] }[w]));
    const html = p(KIND_HEAD) + parts.map(([w, t]) => kindLine(t, w)).join("");
    const ans = answerFn ? answerFn(k) : parts.map(([w, t]) => `${w} ${t.length}개`).join(", ");
    add(pdfPage, no, name, p(question) + built.svg, ans.html || ans, answerFn ? html + (ans.extra || "") : html);
    COUNTS[`${pdfPage}-${no}`] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length, all: k.tris.length };
    return k;
  };

  // =====================================================================
  // PDF 105쪽 (인쇄 116쪽) 확인학습 1~8 — 삼각형의 개수 - 분류하기
  // =====================================================================
  {
    const A = [143, 156.8], BL = [102.5, 227], BR = [183.5, 227], TL = [102.5, 180.2], TR = [183.5, 180.2], DB = [143, 250.4];
    const p1 = isect(A, BL, TL, TR), p2 = isect(A, BR, TL, TR), p3 = isect(A, BR, TR, DB), p4 = isect(TR, DB, BL, BR), p5 = isect(TL, DB, BL, BR), p6 = isect(A, BL, TL, DB);
    const segs = [sg(A, BL), sg(A, BR), sg(BL, BR), sg(TL, TR), sg(TL, DB), sg(TR, DB), sg(p1, p4), sg(p2, p5), sg(p3, p6)];
    counting(105, 1, "여섯 꼭짓점 별 모양 도형에서 삼각형의 개수 구하기", "다음 도형에서 " + BIG_Q, cf(segs, "정삼각형 두 개를 거꾸로 겹친 별 모양의 가운데 육각형에 세 대각선을 그은 도형"), HEAD);
  }
  {
    const c = k => [80 + 31.3 * k, 394.5], b = j => [95.65 + 31.3 * j, 367.8], a = i => [111.3 + 31.3 * i, 341.2];
    const segs = [sg(a(0), c(2)), sg(a(1), c(3)), sg(a(2), c(4)), sg(b(0), c(1)), sg(a(2), c(2)), sg(a(1), c(1)), sg(a(0), c(0)), sg(b(3), c(3)), sg(b(0), b(3)), sg(c(0), c(4))];
    counting(105, 2, "삼각형 모양이 이어진 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽에 뾰족한 삼각형 세 개가 나란히 있고 아래쪽에 한 줄 더 이어진 그림"), HEAD);
  }
  {
    const Ap = [137, 515.4], BL = [62.6, 568], BR = [211, 568.5], V = [137, 568.3];
    const L = onY(Ap, BL, 542.3), Rr = onY(Ap, BR, 542.3);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, V), sg(L, Rr), sg(L, [L[0], 568.3]), sg(Rr, [Rr[0], 568.3]), sg(L, V), sg(Rr, V)];
    counting(105, 3, "지붕 모양 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "지붕 모양의 큰 삼각형 안에 가로선, 세로선과 두 개의 비스듬한 선을 그은 그림"), HEAD);
  }
  {
    const Ap = [143.6, 670.6], BL = [99, 744.6], BR = [183.6, 744.6], tip = [140.6, 769.6];
    const l1 = onY(Ap, BL, 695), r1 = onY(Ap, BR, 695), l2 = onY(Ap, BL, 719.6), r2 = onY(Ap, BR, 719.6);
    const LLn = [l2, tip], RLn = [r2, tip], bl = onY(l2, tip, 744.6), br = onY(r2, tip, 744.6);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(l1, r1), sg(l2, r2), sg(l1, br), sg(r1, bl), sg(l2, tip), sg(r2, tip), [156.6, 719.6, 149.6, 732.6], [156.6, 719.6, 162.4, 732.6], [149.6, 732.6, 162.4, 732.6]];
    counting(105, 4, "삼각형 안에 여러 선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "큰 삼각형 안에 가로선과 비스듬한 선들을 긋고 아래쪽에 뾰족한 삼각형이 붙어 있으며 오른쪽 안에 작은 삼각형이 있는 그림"), HEAD);
  }
  {
    const A = [391.6, 157], B = [346, 236], C = [437.6, 236], mAB = lerp(A, B, .5), mAC = lerp(A, C, .5), mBC = lerp(B, C, .5);
    const med = (x, y, z) => [sg(lerp(x, y, .5), lerp(x, z, .5)), sg(lerp(x, y, .5), lerp(y, z, .5)), sg(lerp(x, z, .5), lerp(y, z, .5))];
    const segs = [sg(A, B), sg(A, C), sg(B, C), sg(mAB, mAC), sg(mAB, mBC), sg(mAC, mBC), ...med(A, mAB, mAC), ...med(B, mAB, mBC), ...med(C, mAC, mBC)];
    counting(105, 5, "작은 삼각형을 되풀이해 넣은 큰 삼각형에서 삼각형의 개수 구하기", "다음 도형에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "큰 삼각형을 가운데 점을 이어 나누고 위쪽과 아래 양쪽 삼각형 안에 다시 작은 삼각형을 그린 도형"), HEAD, undefined, undefined, 0);
  }
  {
    const x0 = 348.2, x1 = 452, y0 = 338, y1 = 399.5;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [430, y0, 430, y1], [x0, y0, x1, y1], [x0, y1, x1, y0]];
    counting(105, 6, "직사각형에 대각선과 세로선을 그은 그림에서 삼각형의 개수 구하기", "다음 도형에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "직사각형에 두 대각선과 오른쪽에 세로선 한 개를 그은 도형"), HEAD);
  }
  {
    const LT = [418, 459.4], RT = [510, 461], J = [463.4, 496.4], BT = [463.6, 555], LM = [443, 512.4], RM = [484, 513];
    const segs = [sg(LT, RM), sg(RT, LM), sg(LT, BT), sg(RT, BT), sg(LM, RM), sg(J, BT)];
    const pre = shade([LT, J, LM]) + shade([RT, J, RM]) + shade([LM, [463.5, 512.7], BT]) + shade([RM, [463.5, 512.7], BT]);
    counting(105, 7, "브이(V) 모양 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽이 벌어진 브이 모양 안에 두 선이 가운데에서 만나고 가로선과 세로선이 있는 그림", { pre }), HEAD);
  }
  {
    const X = [447, 505], Xm = 476, rows = [623, 648.6, 674.4, 700.6, 726.4];
    const segs = [[447, 623, 505, 726.4], [505, 623, 447, 726.4], [476, 623, 447.4, 674.4], [476, 623, 505, 674.4], [447.4, 674.4, 476, 726.4], [505, 674.4, 476, 726.4],
      [447, 623, 505, 623], [462, 648.6, 490, 648.6], [447.4, 674.4, 505, 674.4], [462, 700.6, 490, 700.6], [447, 726.4, 505, 726.4]];
    counting(105, 8, "삼각형이 세로로 이어진 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형이 위아래로 이어져 모래시계 두 개를 쌓은 모양의 그림"), HEAD);
  }

  // =====================================================================
  // PDF 106쪽 (인쇄 117쪽) 확인학습 9~16
  // =====================================================================
  {
    const s = 25.3, h = 22.7, cs = [[152.4, 124.4], [190.35, 147.1], [152.4, 169.8]];
    const corners = ([cx, cy]) => [[cx + s, cy], [cx + s / 2, cy + h], [cx - s / 2, cy + h], [cx - s, cy], [cx - s / 2, cy - h], [cx + s / 2, cy - h]];
    const edgeMap = new Map(), key = (a, b) => [a, b].map(q => q.map(v => Math.round(v * 5) / 5).join(",")).sort().join("|");
    const spokes = [];
    cs.forEach(c => { const P = corners(c); P.forEach((q, i) => { const r = P[(i + 1) % 6], k = key(q, r); edgeMap.set(k, { seg: sg(q, r), n: (edgeMap.get(k)?.n || 0) + 1 }); spokes.push(sg(c, q)); }); });
    const segs = [...[...edgeMap.values()].map(e => e.seg), ...spokes];
    const solid = [], dotted = [];
    for (const e of edgeMap.values()) {
      const mid = [(e.seg[0] + e.seg[2]) / 2, (e.seg[1] + e.seg[3]) / 2];
      const isE23 = Math.abs(mid[0] - 171.4) < 1.5 && Math.abs(mid[1] - 158.5) < 1.5;
      (e.n === 1 || isE23 ? solid : dotted).push(e.seg);
    }
    const body = S(solid, 1.4) + DS([...dotted, ...spokes]);
    const fb = fig(126, 102, 216, 193, body, "육각형 세 개가 서로 붙어 있고 각 육각형을 세 대각선으로 나눈 그림", 2.2);
    counting(106, 9, "육각형 세 개를 이어 붙인 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", { segs, svg: fb }, HEAD);
  }
  {
    const Ap = [150, 269.6], L = [115, 354.2], Rr = [231, 354.2], B = [185, 354.2], D = onY(Ap, L, 310.4), Pp = isect(Ap, B, D, Rr);
    const segs = [sg(Ap, L), sg(Ap, B), sg(L, Rr), sg(D, Rr), sg(L, Pp)];
    counting(106, 10, "삼각형 안에 두 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형의 한 꼭짓점에서 밑변으로 선을 긋고 두 선분을 더 그은 그림"), HEAD);
  }
  {
    const L = [90.4, 514.2], T = [166, 455.4], Rb = [239.4, 514.2], Rt = [239.4, 455];
    const segs = [sg(L, T), sg(T, Rb), sg(L, Rt), sg(Rt, Rb), sg(L, Rb), sg(T, [166, 514.2])];
    counting(106, 11, "직각삼각형 모양 안에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "왼쪽 아래 꼭짓점에서 오른쪽으로 두 선분을 긋고 가운데에 세로선이 있는 그림"), HEAD);
  }
  {
    const xs0 = [153, 140.4, 127.8, 115.2, 127.8], cnt = [2, 3, 4, 5, 4], ys = [0, 1, 2, 3, 4].map(r => 623.6 + 22.1 * r);
    const P = cnt.map((c, r) => Array.from({ length: c }, (_, j) => [xs0[r] + 25.2 * j, ys[r]]));
    const segs = P.slice(1).map(r => sg(r[0], r[r.length - 1]));
    for (let i = 0; i < 4; i++) P[i].forEach((q, j) => P[i + 1].forEach((r, k) => { if (Math.abs(Math.abs(q[0] - r[0]) - 12.6) < 0.5 && !(i === 3 && (j === 0 || j === 4))) segs.push(sg(q, r)); }));
    counting(106, 12, "작은 삼각형이 이어진 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 몇 개인가요?", cf(segs, "작은 삼각형이 이어져 큰 삼각형 모양을 이루고 위쪽에 뾰족한 두 개의 꼭짓점이 있는 그림"), HEAD);
  }
  {
    const x0 = 361.6, x1 = 469.6, y0 = 104, y1 = 159;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [415.6, y0, 415.6, y1], [x0, y0, x1, y1], [x0, y1, x1, y0]];
    counting(106, 13, "직사각형에 대각선과 세로선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?", cf(segs, "직사각형에 두 대각선과 가운데 세로선을 그은 그림"), HEAD);
  }
  {
    const A = [407, 271.6], B = [449, 271.6], c = [386, 309.4], m = [428, 308.6], r = [470.6, 308.6], l1 = [365, 346.4], l2 = [407.4, 346.4], l3 = [450, 346.4];
    const segs = [sg(A, B), sg(A, l1), sg(A, l3), sg(B, l2), sg(c, l2), sg(c, r), sg(r, l3), sg(l1, l3)];
    counting(106, 14, "삼각형이 이어 붙은 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 삼각형의 개수를 구하세요.", cf(segs, "작은 삼각형들이 이어 붙은 평행사변형 모양의 그림"), HEAD);
  }
  {
    const A = [391, 450], B = [446, 450], L = [360.4, 493], Rr = [476.4, 493], Dd = [419.4, 538];
    const segs = [sg(A, B), sg(A, L), sg(A, Dd), sg(A, Rr), sg(B, Rr), sg(B, L), sg(B, Dd)];
    counting(106, 15, "별 모양으로 선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽 두 꼭짓점에서 왼쪽, 오른쪽, 아래쪽 꼭짓점으로 선을 그은 그림"), HEAD);
  }
  {
    const ap = 421.7, yb = 730.5, y0 = 655, hw = 42.35, rowY = r => y0 + (yb - y0) * r / 4, lx = r => ap - hw * r / 4, rx = r => ap + hw * r / 4;
    const segs = [[ap, y0, lx(4), yb], [ap, y0, rx(4), yb]];
    for (let r = 1; r <= 4; r++) segs.push([lx(r), rowY(r), rx(r), rowY(r)]);
    const bx = k => lx(4) + (rx(4) - lx(4)) * k / 4;
    for (let k = 1; k <= 3; k++) { segs.push([bx(k), yb, rx(k), rowY(k)]); segs.push([bx(k), yb, lx(4 - k), rowY(4 - k)]); }
    const fixed = segs;
    const dash = ' stroke-dasharray="2 2"';
    const pre = shade([[ap, y0], [lx(4), yb], [rx(4), yb]], "#ececec");
    const arcs = `<path d="M417 655.5Q403 660 410 674.4" stroke-width="0.9"${dash}/><path d="M410 674.4Q396 679 400 693.6" stroke-width="0.9"${dash}/><path d="M400 693.6Q378 700 380.3 730.5" stroke-width="0.9"${dash}/>` + T(401, 661, "3cm", 10) + T(391, 683.5, "3cm", 10) + T(375, 706, "6cm", 10);
    const b = cf(fixed, "한 변이 3cm인 작은 정삼각형 16개를 이어 붙인 큰 정삼각형", { pre, post: arcs, extraX: [360] });
    counting(106, 16, "작은 정삼각형 16개를 붙여 만든 큰 정삼각형에서 삼각형의 개수 구하기", "다음 도형은 모든 변의 길이가 3cm인 삼각형 16개를 겹치지 않게 이어 붙여서 만든 것입니다. 이 도형에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", b, HEAD);
  }

  // =====================================================================
  // PDF 107쪽 (인쇄 118쪽) 확인학습 17~24 — 삼각형의 개수 - 규칙 찾기
  // =====================================================================
  const Q_LINE = "다음 그림에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  {
    const apx = [149.2, 127.5], yb = 194.5, bs = [95.5, 125.3, 150.8, 170.3, 198.7, 231.7];
    const segs = [...bs.map(x => sg(apx, [x, yb])), [bs[0], yb, bs[bs.length - 1], yb]];
    counting(107, 17, "한 꼭짓점에서 밑변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "한 꼭짓점에서 밑변을 향해 선분 4개를 그어 삼각형을 5개로 나눈 그림"), HEAD);
  }
  {
    const apx = [165.8, 278], yb = 340.4, bs = [81.7, 108.8, 128.8, 166, 183.8, 201, 222.7, 240.5];
    const segs = [...bs.map(x => sg(apx, [x, yb])), [bs[0], yb, bs[bs.length - 1], yb]];
    counting(107, 18, "한 꼭짓점에서 밑변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "한 꼭짓점에서 밑변을 향해 선분 6개를 그어 삼각형을 7개로 나눈 그림"), HEAD);
  }
  {
    const apx = [167, 427.5], V = [203.3, 530], BL = [98.8, 535.3], ys = [445.8, 459.7, 473.7, 485.3, 497.2, 509.2, 523.3];
    const pts = ys.map(y => onY(apx, BL, y));
    const segs = [sg(apx, BL), sg(apx, V), sg(BL, V), ...pts.map(q => sg(q, V))];
    counting(107, 19, "한 꼭짓점에서 맞은편 변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "오른쪽 아래 꼭짓점에서 왼쪽 변으로 선분 7개를 그은 삼각형"), HEAD);
  }
  {
    const apx = [153, 638.8], BL = [114.2, 729.2], BR = [211.2, 729.2], hs = [661.3, 683.8, 706.3];
    const segs = [sg(apx, BL), sg(apx, BR), sg(BL, BR), [153, 638.8, 153, 729.2], ...hs.map(y => sg(onY(apx, BL, y), onY(apx, BR, y)))];
    counting(107, 20, "가운데 세로선과 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 꼭짓점에서 밑변으로 세로선을 긋고 가로선 3개를 그은 그림"), HEAD);
  }
  {
    const apx = [449.2, 117.9], BL = [356.4, 194.6], BR = [449.2, 194.6], bs = [376, 394.7, 413.3, 431.4];
    const segs = [sg(apx, BL), sg(apx, BR), sg(BL, BR), ...bs.map(x => sg(apx, [x, 194.6])), sg(onY(apx, BL, 171.9), [449.2, 171.9])];
    counting(107, 21, "직각삼각형에서 한 꼭짓점의 선과 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "직각삼각형의 위쪽 꼭짓점에서 밑변으로 선분 4개를 긋고 가로선 한 개를 그은 그림"), HEAD);
  }
  {
    const Lt = [334.7, 319], Rt = [485.5, 269.2], C = [420, 340.7], xs = [351.8, 372.7, 389.3, 405.5, 422.2, 440.8, 460.5];
    const tops = xs.map(x => onX(Lt, Rt, x)), Lp = onX(Lt, C, 356), Rp = onY(Rt, C, 317);
    const segs = [sg(Lt, Rt), sg(Lt, C), sg(Rt, C), ...tops.map(q => sg(q, C)), sg(Lp, Rp)];
    counting(107, 22, "한 꼭짓점에서 여러 선을 긋고 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "아래쪽 한 점에서 위쪽 변으로 선분 7개를 긋고 비스듬한 가로선 한 개를 그은 삼각형"), HEAD);
  }
  {
    const Ap = [392.6, 426.4], BL = [356.4, 516.9], BR = [447.4, 517.7];
    const P1 = onY(Ap, BL, 456.9), P2 = onY(Ap, BL, 491), Q1 = onY(Ap, BR, 457.4), Q2 = onY(Ap, BR, 488.6);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(P1, BR), sg(P2, BR), sg(Q1, [386.9, 517.3]), sg(Q2, [417.6, 517.5])];
    counting(107, 23, "삼각형 안에 선분 네 개를 그은 그림에서 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 왼쪽 변과 오른쪽 변에서 밑변과 오른쪽 아래 꼭짓점으로 선분 네 개를 그은 그림"), HEAD);
  }
  {
    const Ap = [388.3, 640.3], BL = [348.7, 723], BR = [473, 723], C = onY(Ap, BR, 679);
    const ys = [655.8, 668.7, 680.7, 695, 709.5], bx = [380, 413.8, 434.2, 453.3];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(C, BL), ...ys.map(y => sg(C, onY(Ap, BL, y))), ...bx.map(x => sg(C, [x, 723]))];
    counting(107, 24, "한 점에서 여러 선을 긋고 만든 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 오른쪽 변 위의 한 점에서 왼쪽 변과 밑변으로 선분을 여러 개 그은 그림"), HEAD);
  }

  // =====================================================================
  // PDF 108쪽 (인쇄 119쪽) 확인학습 25~32
  // =====================================================================
  {
    const Ap = [186.1, 111], BL = [134.9, 190.3], BR = [237.7, 190.6];
    const L1 = onY(Ap, BL, 135.6), L2 = onY(Ap, BL, 153.5), L3 = onY(Ap, BL, 169.4), R1 = onY(Ap, BR, 136), R2 = onY(Ap, BR, 153.8), R3 = onY(Ap, BR, 170);
    const O = isect(BL, R2, BR, L2);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, O), sg(L1, O), sg(L3, O), sg(R1, O), sg(R3, O), sg(BL, R2), sg(BR, L2)];
    counting(108, 25, "한 점에서 여러 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형 안의 한 점에서 세 변 위의 점과 꼭짓점으로 선분을 여러 개 그은 그림"), HEAD);
  }
  {
    const Ap = [157.5, 288], BL = [125.2, 362.6], BR = [260.8, 362.6], bs = [147.5, 159.7, 174.2, 202.5, 228.8];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), ...bs.map(x => sg(Ap, [x, 362.6])), sg(onY(Ap, BL, 321), BR)];
    counting(108, 26, "한 꼭짓점에서 여러 선과 비스듬한 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "꼭짓점에서 밑변으로 선분 5개를 긋고 왼쪽 변에서 오른쪽 아래 꼭짓점으로 선분을 하나 더 그은 그림"), HEAD);
  }
  {
    const Ap = [215.5, 478.3], BL = [111.3, 553], BR = [247.5, 553], bs = [137.5, 162.5, 181.2, 195.5, 213, 229.7];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), ...bs.map(x => sg(Ap, [x, 553])), sg(BL, onY(Ap, BR, 511.2))];
    counting(108, 27, "한 꼭짓점에서 여러 선과 비스듬한 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "꼭짓점에서 밑변으로 선분 6개를 긋고 왼쪽 아래 꼭짓점에서 오른쪽 변으로 선분을 하나 그은 그림"), HEAD);
  }
  {
    const Ls = [[150.7, 644.7, 208.6, 719.6], [159, 644.7, 216.9, 719.3], [167.9, 644.7, 225.3, 719.3], [176.4, 644, 233.6, 718.6], [204, 644, 162.1, 724.3], [210, 644, 168.6, 724.3], [217.6, 644, 176, 724.7], [137.4, 655.3, 234.3, 655.3], [138.3, 706.5, 234.3, 706.5]];
    counting(108, 28, "비스듬한 선과 가로선이 엇갈린 그림에서 삼각형의 개수 구하기", Q_LINE, cf(Ls, "오른쪽 아래로 향하는 선 4개와 왼쪽 아래로 향하는 선 3개가 엇갈리고 가로선 2개가 지나는 그림", { pad: 1 }), HEAD, undefined, undefined, 0);
  }
  {
    const Ap = [461.7, 117.3], BL = [360, 190.2], BR = [514.6, 190.2];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, [412.2, 190.2]), sg(Ap, [470.5, 190.2]), sg(onY(Ap, BL, 141.2), onY(Ap, BR, 141.2)), sg(onY(Ap, BL, 165.7), onY(Ap, BR, 165.7))];
    const mk = RM(Ap, BL, BR, 11.7);
    kindCounting(108, 29, "직각삼각형 안에 선을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기", "다음 그림에서 크고 작은 예각삼각형과 둔각삼각형은 몇 개씩 있나요?", cf(segs, "꼭대기 각이 직각인 삼각형에 꼭짓점에서 밑변으로 선분 2개와 가로선 2개를 그은 그림", { post: mk }), ["ac", "ob"], 0.6);
  }
  {
    const Ap = [409.7, 288.3], BL = [362, 358.7], BR = [513.5, 358.7];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, [385, 358.7]), sg(Ap, [408.8, 358.7]), sg(Ap, [457.5, 358.7])];
    const mk = RM(Ap, BL, BR, 7) + RM([408.8, 358.7], 90, 0, 7);
    kindCounting(108, 30, "꼭대기 각이 직각인 삼각형에서 예각삼각형의 개수 구하기", "도형에서 찾을 수 있는 크고 작은 예각삼각형은 모두 몇 개인가요?", cf(segs, "꼭대기 각이 직각이고 꼭짓점에서 밑변으로 선분 3개를 그은 삼각형", { post: mk }), ["ac"], 0.6, k => `${k.ac.length}개`);
  }
  {
    const P1 = [417.7, 486.6], P2 = [496.3, 485.9], BL = [386.3, 545.9], B1 = [421.6, 546.3], B2 = [447.6, 545.4], B3 = [465.4, 545.4];
    const M = isect(BL, P2, P1, [443, 515.4]), F = onY(P1, [427, 524], 524);
    const segs = [sg(P1, P2), sg(P1, BL), sg(P1, M), sg(P1, F), sg(BL, P2), sg(BL, B3), sg(P2, B1), sg(P2, B2), sg(P2, B3)];
    kindCounting(108, 31, "여러 삼각형이 겹친 도형에서 예각삼각형과 둔각삼각형의 개수 비교하기", "다음 도형에서 찾을 수 있는 크고 작은 예각삼각형과 둔각삼각형 중에서 어느 것이 몇 개 더 많은가요?", cf(segs, "위쪽 두 꼭짓점과 아래쪽 점들을 여러 선분으로 이은 도형"), ["ac", "ob"], 0.6,
      k => { const d = k.ac.length - k.ob.length; return d > 0 ? `예각삼각형이 ${d}개 더 많습니다.` : `둔각삼각형이 ${-d}개 더 많습니다.`; });
  }
  {
    const T = [437.1, 683.4], UR = [474, 704.4], LR = [474, 746.3], Bt = [437.1, 767.3], LL = [399.7, 746.3], UL = [399.7, 704.4];
    const segs = [...edges(T, UR, LR, Bt, LL, UL, T), sg(UL, UR), sg(LL, LR), sg(UL, LR), sg(LL, UR)];
    const pre = shade([T, UR, LR, Bt, LL, UL], "#ececec");
    kindCounting(108, 32, "육각형 안의 직사각형에 대각선을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기", "다음은 모든 변의 길이와 모든 내각의 크기가 같은 육각형입니다. 그림에서 선을 따라 그릴 수 있는 예각삼각형과 둔각삼각형의 개수를 각각 구하세요. (단, 가운데 보이는 사각형은 직사각형입니다.)",
      cf(segs, "모든 변의 길이가 같은 육각형의 가운데에 직사각형이 있고 그 두 대각선을 그은 그림", { pre }), ["ac", "ob"], 0.6);
  }

  // =====================================================================
  // PDF 109쪽 (인쇄 120쪽) 확인학습 33~40 — 예각·직각·둔각삼각형
  // =====================================================================
  {
    const x0 = 105.1, x1 = 205.4, y0 = 103.9, y1 = 173.6, ym = 139.6;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [x0, ym, x1, ym], [x0, y0, x1, ym], [x1, y0, x0, ym], [x0, ym, x1, y1], [x0, y1, x1, ym]];
    kindCounting(109, 33, "직사각형에 선을 그은 도형에서 예각삼각형의 개수 구하기", "다음 도형에서 크고 작은 예각삼각형은 모두 몇 개인가요?", cf(segs, "직사각형을 가로 가운데 선으로 나누고 위아래 직사각형에 각각 두 대각선을 그은 도형"), ["ac"], 0.6, k => `${k.ac.length}개`);
  }
  {
    const x0 = 89.6, x1 = 282, y0 = 285.6, y1 = 337.4, Pp = [90, 315.4], T1 = [191.6, y0], B1 = [111.6, y1], B2 = [146, y1], T2 = [215.6, y0], T3 = [232, y0], B3 = [190.2, y1], B4 = [256.6, y1], T4 = [x1, y0];
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), sg(Pp, T1), sg(Pp, B1), sg(B1, T1), sg(T1, B2), sg(T2, B2), sg(T3, B3), sg(T3, B4), sg(T4, B4)];
    kindCounting(109, 34, "직사각형 안에 선을 그은 도형에서 둔각삼각형의 개수 구하기", "다음 직사각형에서 찾을 수 있는 크고 작은 둔각삼각형은 모두 몇 개인가요?", cf(segs, "긴 직사각형 안에 위쪽 변과 아래쪽 변의 점을 이은 선분을 여러 개 그은 도형"), ["ob"], 0.6, k => `${k.ob.length}개`);
  }
  {
    const G = [98, 476], N = [115.1, 542.9], Dd = [193.4, 542.6], Rr = [220.6, 508.9], M = isect(G, Dd, N, Rr);
    const pre = shade([G, N, M], "#ececec") + shade([N, Dd, M], "#ececec") + shade([M, Dd, Rr], "#ececec");
    const body = S([sg(G, N), sg(G, Dd), sg(N, Dd), sg(N, Rr), sg(Rr, Dd)], 1.1) +
      AM(G, N, Dd, "40°", { r: 12 }) + AM(N, Dd, Rr, "18°", { r: 24, labelAt: [140, 526], leader: true }) + AM(Dd, N, G, "35°", { r: 13, labelAt: [176, 537], leader: false }) + AM(Rr, N, Dd, "33°", { r: 12 }) +
      V(G, -9, -3, "ㄱ") + V(N, -6, 8, "ㄴ") + V(Dd, 8, 8, "ㄷ") + V(Rr, 8, -2, "ㄹ") + V(M, 0, -8, "ㅁ");
    add(109, 35, "겹친 두 삼각형에서 예각삼각형과 둔각삼각형의 개수의 차 구하기",
      p("다음 그림에서 예각삼각형과 둔각삼각형의 개수의 차를 구하세요.") + fig(80, 468, 232, 552, pre + body, "삼각형 ㄱㄴㄷ과 삼각형 ㄴㄷㄹ이 겹쳐 있고 각 ㄱ 40°, 각 ㄴ 일부 18°, 각 ㄷ 35°, 각 ㄹ 33°가 표시된 그림", 2.4),
      "3",
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 있는 삼각형은 삼각형 ㄱㄴㅁ, ㄱㄴㄷ, ㄴㄷㅁ, ㅁㄷㄹ, ㄴㄷㄹ의 5개입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ = 180° − 40° − 35° = 105°이므로 둔각삼각형입니다.") +
      p("삼각형 ㄴㄷㅁ에서 각 ㄴㅁㄷ = 180° − 18° − 35° = 127°이므로 둔각삼각형입니다.") +
      p("각 ㄱㄴㅁ = 105° − 18° = 87°이고 각 ㄱㅁㄴ = 180° − 40° − 87° = 53°이므로 삼각형 ㄱㄴㅁ은 예각삼각형입니다.") +
      p("각 ㄷㅁㄹ = 각 ㄱㅁㄴ = 53°(맞꼭지각)이므로 삼각형 ㅁㄷㄹ에서 각 ㅁㄷㄹ = 180° − 53° − 33° = 94°로 둔각삼각형이고, 삼각형 ㄴㄷㄹ은 각 ㄴㄷㄹ = 35° + 94° = 129°로 둔각삼각형입니다.") +
      p("예각삼각형은 1개, 둔각삼각형은 4개이므로 개수의 차는 4 − 1 = 3입니다."));
  }
  {
    const body = `<rect x="2" y="2" width="296" height="46" rx="8" ry="8" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/>` + T(100, 25, "67°", 15) + `<rect x="182" y="14" width="22" height="22" fill="none" stroke="#222" stroke-width="1.1"/>` + T(214, 25, "°", 15);
    add(109, 36, "예각삼각형의 두 각이 67°와 □°일 때 □가 될 수 있는 가장 작은 자연수 구하기",
      p("★Jump★ 다음은 어느 예각삼각형의 두 각의 크기를 나타낸 것입니다. □가 될 수 있는 가장 작은 자연수는 얼마인지 구하세요.") +
      `<svg viewBox="0 0 300 50" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="두 각의 크기 67도와 네모도가 적힌 점선 상자" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222">${body}</svg>`,
      "24",
      p("예각삼각형은 세 각이 모두 90°보다 작아야 합니다.") +
      p("세 각의 합이 180°이므로 나머지 한 각은 180° − 67° − □° = 113° − □°입니다.") +
      p("나머지 한 각이 90°보다 작으려면 113° − □° &lt; 90°이어야 하므로 □° &gt; 23°입니다. 또 □°도 90°보다 작아야 합니다.") +
      p("따라서 □가 될 수 있는 가장 작은 자연수는 24입니다."));
  }
  {
    const Ag = [414.3, 120.7], Nn = [357.9, 197.1], Dd = [450.7, 197.1], H = [414.3, 169.7], F1 = isect(Ag, Nn, Dd, H), F2 = isect(Ag, Dd, Nn, H), F3 = [414.3, 197.1];
    const segs = [sg(Ag, Nn), sg(Ag, Dd), sg(Nn, Dd), sg(Ag, F3), sg(Nn, F2), sg(Dd, F1)];
    const marks = RM(F1, Nn, H, 5) + RM(F2, Ag, H, 5) + RM(F3, Ag, Dd, 5) + V(Ag, 0, -8, "ㄱ") + V(Nn, -8, 5, "ㄴ") + V(Dd, 8, 5, "ㄷ");
    kindCounting(109, 37, "삼각형의 세 꼭짓점에서 마주 보는 변에 수직인 선분을 그은 그림에서 직각삼각형의 개수 구하기", "다음 그림은 삼각형의 각 꼭짓점에서 마주 보는 변과 직각이 되도록 선분을 그은 것입니다. 찾을 수 있는 직각삼각형은 모두 몇 개인가요?", cf(segs, "삼각형 ㄱㄴㄷ의 각 꼭짓점에서 마주 보는 변에 수직인 선분을 세 개 그은 그림", { post: marks, pad: 6 }), ["rt"], 0.6, k => `${k.rt.length}개`);
  }
  {
    const u = 13.6, gx = c => 358.3 + u * c, gy = r => 319.9 + u * r;
    const grid = []; for (let c = 0; c <= 8; c++) grid.push([gx(c), gy(0), gx(c), gy(6)]); for (let r = 0; r <= 6; r++) grid.push([gx(0), gy(r), gx(8), gy(r)]);
    const T0 = [gx(3), gy(1)], L = [gx(1), gy(5)], Rr = [gx(7), gy(5)], P = [gx(2), gy(3)], Q = [gx(5), gy(3)];
    const fsegs = [sg(T0, L), sg(T0, Rr), sg(L, Q), sg(Rr, P), sg(L, Rr), sg(P, Q)];
    const built = { segs: fsegs, svg: fig(gx(0), gy(0), gx(8), gy(6), S(grid, 1.3) + S([sg(T0, L), sg(T0, Rr), sg(L, Q), sg(Rr, P)], 1.5), "정사각형 모눈 위에 삼각형을 그리고 두 꼭짓점에서 마주 보는 변 위의 점으로 선분을 그은 도형", 2.6) };
    kindCounting(109, 38, "모눈종이 위의 도형에서 둔각삼각형의 개수 구하기", "정사각형으로 만들어진 모눈종이에 다음과 같은 도형이 그려져 있습니다. 이 도형에서 선을 따라 그릴 수 있는 둔각삼각형은 모두 몇 개인가요?", built, ["ob"], 0.6, k => `${k.ob.length}개`);
    R["4-2i-u2-p109-practice-38"].solution = R["4-2i-u2-p109-practice-38"].solution.replace(KIND_HEAD, KIND_HEAD + " 이 문제에서는 삼각형의 변과 삼각형 안쪽 선분, 그리고 도형의 점들을 이은 모눈의 가로선 두 줄(맨 아래 줄과 가운데 줄)도 선으로 봅니다.");
  }
  {
    const x0 = 354.3, x1 = 466.1, y0 = 495.7, y1 = 552.4, ym = (y0 + y1) / 2, xm = (x0 + x1) / 2;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [x0, ym, x1, ym], [x0, y0, x1, y1], [x1, y0, x0, y1], [xm, y0, x0, ym], [xm, y0, x1, ym], [xm, y1, x0, ym], [xm, y1, x1, ym]];
    const k = kindsOf(segs, 0.6);
    add(109, 39, "직사각형에 선을 그은 도형에서 예각삼각형·둔각삼각형·직각삼각형의 개수로 식의 값 구하기",
      p("다음 그림에서 선을 따라 그릴 수 있는 예각삼각형의 수를 ㉠, 둔각삼각형의 수를 ㉡, 직각삼각형의 수를 ㉢이라고 할 때, ㉠ + ㉡ − ㉢를 구하세요.") + cf(segs, "직사각형을 가로 가운데 선으로 나누고 위쪽과 아래쪽 변의 가운데 점에서 양쪽 끝으로, 두 대각선을 그은 도형").svg,
      String(k.ac.length + k.ob.length - k.rt.length),
      p(KIND_HEAD) + kindLine(k.ac, "예각삼각형") + kindLine(k.ob, "둔각삼각형") + kindLine(k.rt, "직각삼각형") + p(`㉠ = ${k.ac.length}, ㉡ = ${k.ob.length}, ㉢ = ${k.rt.length}이므로 ㉠ + ㉡ − ㉢ = ${k.ac.length} + ${k.ob.length} − ${k.rt.length} = ${k.ac.length + k.ob.length - k.rt.length}입니다.`));
    COUNTS["109-39"] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length };
  }
  {
    const Ap = [393.7, 662], BL = [344.2, 742.5], BR = [467.5, 742.5], F = [415.5, 742.5];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, F), sg(onY(Ap, BL, 707.5), onY(Ap, BR, 707.5))];
    const k = kindsOf(segs, 0.6);
    add(109, 40, "삼각형 안에 선을 그은 도형에서 예각삼각형과 둔각삼각형의 개수의 차 구하기",
      p("다음 그림에서 찾을 수 있는 예각삼각형과 둔각삼각형의 개수의 차를 구하세요.") + cf(segs, "삼각형의 꼭짓점에서 밑변으로 선분을 긋고 가로선을 한 개 그은 그림").svg,
      String(Math.abs(k.ac.length - k.ob.length)),
      p(KIND_HEAD) + kindLine(k.ac, "예각삼각형") + kindLine(k.ob, "둔각삼각형") + p(`예각삼각형이 ${k.ac.length}개, 둔각삼각형이 ${k.ob.length}개이므로 개수의 차는 ${Math.abs(k.ac.length - k.ob.length)}입니다.`));
    COUNTS["109-40"] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length };
  }

  // =====================================================================
  // PDF 110쪽 (인쇄 121쪽) 확인학습 41~48 — 이등변삼각형 단원 첫머리
  // =====================================================================
  const clockSvg = (hh, mm, label) => {
    const polar = (r, deg) => [50 + r * Math.sin(deg * Math.PI / 180), 50 - r * Math.cos(deg * Math.PI / 180)];
    let b = `<circle cx="50" cy="50" r="38.8" stroke="#8a8a8a" stroke-width="3.6"/><circle cx="50" cy="50" r="36.8" stroke="#222" stroke-width="0.8"/>`;
    for (let i = 0; i < 60; i++) { const a = polar(36.4, i * 6), c = polar(i % 5 === 0 ? 32.2 : 34.4, i * 6); b += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(c[0])}" y2="${n1(c[1])}" stroke="#222" stroke-width="${i % 5 === 0 ? 1 : 0.6}"/>`; }
    for (let h = 1; h <= 12; h++) { const q = polar(25.5, h * 30); b += T(q[0], q[1], String(h), 9.5); }
    const hd = (hh % 12) * 30 + mm * 0.5, md = mm * 6, h1 = polar(19.5, hd), m1 = polar(31, md), h0 = polar(-4, hd), m0 = polar(-4, md);
    b += `<line x1="${n1(h0[0])}" y1="${n1(h0[1])}" x2="${n1(h1[0])}" y2="${n1(h1[1])}" stroke="#222" stroke-width="2.2"/><line x1="${n1(m0[0])}" y1="${n1(m0[1])}" x2="${n1(m1[0])}" y2="${n1(m1[1])}" stroke="#222" stroke-width="1.4"/><circle cx="50" cy="50" r="3" fill="#fff" stroke="#222" stroke-width="1.1"/>`;
    return `<svg viewBox="5 5 90 90" style="width:100%;max-width:200px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  };
  add(110, 41, "시계가 나타내는 시각에서 3시간 50분 뒤 두 바늘이 이루는 각의 종류 구하기",
    p("다음 시계가 나타내는 시각에서 3시간 50분이 지났을 때, 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중에서 어느 것인가요?") + clockSvg(2, 35, "짧은바늘이 2와 3 사이, 긴바늘이 7을 가리키는 시계"),
    "예각",
    p("시계가 나타내는 시각은 2시 35분입니다. 3시간 50분이 지나면 2시 35분 + 3시간 50분 = 6시 25분입니다.") +
    p("6시 25분에 긴바늘은 5를 가리키므로 12에서 25 × 6° = 150°만큼 돌아간 곳에 있습니다. 짧은바늘은 6 × 30° + 25 × 0.5° = 192.5°만큼 돌아간 곳에 있습니다.") +
    p("두 바늘이 이루는 작은 쪽의 각은 192.5° − 150° = 42.5°이므로 90°보다 작은 예각입니다."));
  add(110, 42, "시계가 나타내는 시각보다 35분 뒤 두 바늘이 이루는 각의 종류 구하기",
    p("다음 시계가 나타내는 시각보다 35분 후에 시계의 시침과 분침이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중에서 어느 것인가요?") + clockSvg(3, 35, "짧은바늘이 3과 4 사이, 긴바늘이 7을 가리키는 시계"),
    "예각",
    p("시계가 나타내는 시각은 3시 35분입니다. 35분 후는 4시 10분입니다.") +
    p("4시 10분에 분침은 2를 가리키므로 12에서 10 × 6° = 60°만큼 돌아간 곳에 있습니다. 시침은 4 × 30° + 10 × 0.5° = 125°만큼 돌아간 곳에 있습니다.") +
    p("두 바늘이 이루는 작은 쪽의 각은 125° − 60° = 65°이므로 90°보다 작은 예각입니다."));
  {
    const cx = i => 115 + 12.9 * i, cy = j => 482.2 + 13.3 * j;
    const big = [[1, 1], [2, 2], [4, 0], [6, 1], [8, 0]], nums = ["①", "②", "③", "④", "⑤"], lab = [[122.2, 501.3], [135.3, 514.3], [161.3, 487.7], [187.8, 501.3], [213.3, 487.7]];
    let body = `<rect x="108.3" y="475.5" width="139.7" height="80" rx="5" ry="5" stroke-width="0.9"/>`;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 11; i++) { const isBig = big.some(q => q[0] === i && q[1] === j); body += `<circle cx="${n1(cx(i))}" cy="${n1(cy(j))}" r="${isBig ? 1.9 : 1.1}" fill="#222" stroke="none"/>`; }
    body += `<line x1="${n1(cx(2))}" y1="${n1(cy(5))}" x2="${n1(cx(9))}" y2="${n1(cy(5))}" stroke-width="1.6"/>` + T(cx(2) - 7, cy(5) + 0.5, "ㄱ", 8) + T(cx(9) + 7, cy(5) + 0.5, "ㄴ", 8);
    lab.forEach((q, i) => { body += T(q[0], q[1], nums[i], 9); });
    add(110, 43, "선분과 한 점을 이어 둔각삼각형이 되는 점의 번호 찾기",
      p("주어진 선분 ㄱㄴ과 나머지 한 점을 이어 둔각삼각형을 만들려고 합니다. 몇 번 점과 이어야 하나요?") + fig(104, 470, 252, 560, body, "점판 위에 선분 ㄱㄴ이 그어져 있고 ①부터 ⑤까지 번호가 붙은 다섯 개의 점이 있는 그림", 2.5),
      "①번",
      p("선분 ㄱㄴ의 점 ㄱ에서 바로 위로 올라간 점은 ②번 점이므로 ②번과 이으면 점 ㄱ에서 직각이 되어 직각삼각형입니다.") +
      p("③번, ④번, ⑤번 점은 선분 ㄱㄴ의 양 끝점에서 위로 올라간 자리 사이에 있어서 점 ㄱ, 점 ㄴ에서의 각이 모두 예각이고, 세 점을 이으면 한 각도 둔각이 되지 않아 예각삼각형입니다.") +
      p("①번 점은 점 ㄱ의 왼쪽 위에 있으므로 점 ㄱ에서의 각이 90°보다 큽니다. 따라서 ①번 점과 이어야 둔각삼각형이 됩니다."));
  }
  {
    const Ap = [180.3, 653.6], BL = [107.1, 706.4], BR = [254.3, 706.4], Lp = onY(Ap, BL, 680.3), Rp = onY(Ap, BR, 680.3), Bm = [180.3, 706.4], Mm = [180.3, 680.3];
    const lx = Lp[0], rx = Rp[0];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, Bm), sg(Lp, Rp), [lx, 680.3, lx, 706.4], [rx, 680.3, rx, 706.4], sg(Lp, Bm), sg(Rp, Bm)];
    const mk = RM(Mm, 90, 0, 5) + RM(Lp, 0, 270, 5) + RM(Rp, 180, 270, 5) + RM([lx, 706.4], 90, 0, 5) + RM([rx, 706.4], 90, 0, 5) + RM(Bm, 90, 0, 5);
    kindCounting(110, 44, "지붕 모양 도형에서 직각삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 직각삼각형은 모두 몇 개인가요?", cf(segs, "지붕 모양의 이등변삼각형 안에 가로선, 세로선 세 개와 두 개의 비스듬한 선이 있고 직각 표시가 있는 그림", { post: mk, pad: 2 }), ["rt"], 0.6, k => `${k.rt.length}개`);
  }
  {
    const G = [414.9, 129.7], N = [378.7, 205.4], Dd = [447.3, 206.9], Rr = [449, 135.4];
    Dd[1] = 206.6; Rr[0] = 447.9; Dd[0] = 447.9;
    const body = S([sg(G, N), sg(G, Dd), sg(N, Dd), sg(N, Rr), sg(Rr, Dd)], 1.1) + AM(G, N, Dd, "50°", { r: 9, labelAt: [398, 137], leader: true }) + AM(N, G, Rr, "", { r: 14 }) + RM(Dd, N, Rr, 5) +
      V(G, 1, -7, "ㄱ") + V(N, -6, 7, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 2, -7, "ㄹ");
    add(110, 45, "이등변삼각형 두 개가 겹친 도형에서 각 ㄱㄴㄹ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ은 각각 이등변삼각형입니다. 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(366, 118, 460, 222, body, "삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ이 겹친 도형에서 각 ㄱ이 50°이고 각 ㄷ이 직각", 2.5),
      "20°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형이고, 삼각형 ㄹㄴㄷ은 각 ㄴㄷㄹ이 직각인 이등변삼각형입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ = (180° − 50°) ÷ 2 = 65°입니다.") +
      p("삼각형 ㄹㄴㄷ에서 각 ㄴㄷㄹ = 90°이므로 각 ㄹㄴㄷ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("따라서 각 ㄱㄴㄹ = 65° − 45° = 20°입니다."));
  }
  {
    const G = [354.2, 332], N = [348.3, 364], Dd = [443, 364], Rr = [484.2, 364], M = [484, 322.5];
    const tick = (a, b, nt) => mark(a, b, nt);
    const body = S([sg(G, N), sg(G, Dd), sg(N, Rr), sg(Dd, M), sg(M, Rr)], 1.1) + tick(G, Dd, 1) + tick(N, Dd, 1) + tick(M, Rr, 2) + tick(Dd, Rr, 2) +
      AM(G, N, Dd, "80°", { r: 14 }) + AM(Dd, G, M, "㉠", { r: 12, labelAt: [441.7, 349], circled: true }) + RM(Rr, Dd, M, 5) +
      V(G, -3, -8, "ㄱ") + V(N, -2, 8, "ㄴ") + V(Dd, 0, 8, "ㄷ") + V(Rr, 3, 8, "ㄹ") + V(M, 2, -7, "ㅁ");
    add(110, 46, "이등변삼각형 두 개가 있는 도형에서 각 ㉠의 크기 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 이등변삼각형입니다. 변 ㄴㄷ과 변 ㄷㄹ이 같은 직선 위에 있을 때, 각 ㉠의 크기를 구하세요.") + fig(338, 312, 494, 374, body, "변 ㄴㄷ과 변 ㄷㄹ이 한 직선 위에 있고 삼각형 ㄱㄴㄷ은 변 ㄱㄷ과 변 ㄴㄷ이 같고 각 ㄱ이 80°, 삼각형 ㄷㄹㅁ은 변 ㄷㄹ과 변 ㅁㄹ이 같으며 각 ㄹ이 직각인 그림", 2.6),
      "115°",
      p("풀이 기준: 표시된 같은 길이를 따라 삼각형 ㄱㄴㄷ은 변 ㄱㄷ과 변 ㄴㄷ이 같고, 삼각형 ㄷㄹㅁ은 변 ㄷㄹ과 변 ㅁㄹ이 같으며 각 ㄷㄹㅁ은 직각입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ = 각 ㄱㄴㄷ = 80°이므로 각 ㄱㄷㄴ = 180° − 80° − 80° = 20°입니다.") +
      p("삼각형 ㄷㄹㅁ에서 각 ㅁㄷㄹ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("직선 ㄴㄹ 위에서 각 ㉠ = 180° − 20° − 45° = 115°입니다."));
  }
  {
    const G = [378.1, 481.4], Rr = [474.9, 489.7], N = [424.4, 514.6], Dd = [384.9, 554.3];
    const dN = (a, b) => (Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI + 360) % 360;
    const reflex = K.angleMark({ v: N, from: dN(N, Dd), to: dN(N, G), label: "280°", font: 8.5, r: 9, labelAt: [440, 503], leader: false });
    const body = S([sg(G, Rr), sg(G, N), sg(N, Dd), sg(Rr, Dd)], 1) + AM(G, Rr, N, "30°", { r: 12 }) + reflex + AM(Dd, N, Rr, "", { r: 14 }) +
      V(G, -8, -3, "ㄱ") + V(Rr, 6, -2, "ㄹ") + V(N, -8, 2, "ㄴ") + V(Dd, -6, 7, "ㄷ");
    add(110, 47, "둔각이등변삼각형 두 개로 나뉘는 도형에서 각 ㄴㄷㄹ의 크기 구하기",
      p("다음 도형은 둔각삼각형이면서 이등변삼각형인 두 개의 삼각형으로 나눌 수 있습니다. 각 ㄴㄷㄹ의 크기를 구하세요.") + fig(366, 478, 482, 565, body, "꼭짓점 ㄱ의 각이 30°이고 꼭짓점 ㄴ에서 바깥쪽으로 280°를 이루는 네 꼭짓점 ㄱ, ㄴ, ㄷ, ㄹ의 도형", 2.4),
      "10°",
      p("풀이 기준: 선분 ㄴㄹ을 그어 삼각형 ㄱㄴㄹ과 삼각형 ㄴㄷㄹ의 둔각이등변삼각형 두 개로 나눕니다.") +
      p("삼각형 ㄱㄴㄹ에서 각 ㄴㄱㄹ = 30°이고 변 ㄴㄱ과 변 ㄴㄹ의 길이가 같으므로 각 ㄴㄹㄱ = 30°, 각 ㄱㄴㄹ = 180° − 30° − 30° = 120°입니다.") +
      p("점 ㄴ 둘레의 각 280°에서 각 ㄹㄴㄷ = 280° − 120° = 160°입니다.") +
      p("삼각형 ㄴㄷㄹ은 변 ㄴㄷ과 변 ㄴㄹ의 길이가 같은 이등변삼각형이므로 각 ㄴㄷㄹ = (180° − 160°) ÷ 2 = 10°입니다."));
  }
  {
    const Hk = [425.8, 657.2], Le = [387, 682.5], Re = [468.7, 671.8];
    const pan = (cx, ty, ry) => `<path d="M${cx} ${ty}L${cx - 12} ${ty + 14.5}M${cx} ${ty}L${cx + 12} ${ty + 14.5}" stroke-width="1"/><ellipse cx="${cx}" cy="${ty + 14.5}" rx="12" ry="3.4" fill="#ececec" stroke-width="1"/><path d="M${cx - 7} ${ty + 12}l3 -5h9l2 5z" fill="#777" stroke="none"/>`;
    const body = `<rect x="370" y="653.6" width="109" height="3.2" fill="#9a9a9a" stroke="none"/><line x1="370" y1="653.4" x2="479" y2="653.4" stroke-width="0.9"/>` +
      S([sg(Hk, Le), sg(Hk, Re), sg(Le, Re), [387, 682.5, 387, 711], [468.7, 671.8, 469.2, 700.2]], 1.1) + pan(387, 711) + pan(469.2, 700.2) + `<circle cx="${Hk[0]}" cy="${Hk[1]}" r="1.6" fill="#fff"/>` +
      AM(Hk, 180, Le, "32°", { r: 11, labelAt: [408, 662.5], leader: false }) + AM(Hk, 0, Re, "18°", { r: 11, labelAt: [448, 661], leader: false }) + AM(Le, Hk, Re, "㉠", { r: 11, labelAt: [406, 677], circled: true });
    add(110, 48, "이등변삼각형 모양 옷걸이로 만든 저울에서 ㉠의 크기 구하기",
      p("보라가 과학시간에 이등변삼각형 모양의 옷걸이를 이용하여 만든 저울입니다. ㉠은 몇 도인지 구하세요.") + fig(366, 651, 486, 733, body, "천장에 걸린 이등변삼각형 모양 옷걸이의 양쪽 끝에 접시가 달린 저울. 천장과 옷걸이 왼쪽 변이 이루는 각 32°, 오른쪽 변이 이루는 각 18°, 옷걸이 왼쪽 아래 각이 ㉠", 2.4),
      "25°",
      p("풀이 기준: 옷걸이의 위쪽 꼭짓점을 이루는 두 변의 길이가 같은 이등변삼각형입니다.") +
      p("천장은 일직선이므로 옷걸이의 위쪽 꼭짓점의 각 = 180° − 32° − 18° = 130°입니다.") +
      p("나머지 두 각의 크기는 같으므로 ㉠ = (180° − 130°) ÷ 2 = 25°입니다."));
  }

  // =====================================================================
  // PDF 111쪽 (인쇄 122쪽) 확인학습 49~56 — 이등변삼각형
  // =====================================================================
  {
    const G = [199.7, 129.3], N = [103.9, 199.6], Rr = [178.9, 199.6], Dd = [220, 199.6];
    const body = S([sg(G, N), sg(N, Dd), sg(G, Rr), sg(G, Dd)], 1.1) + mark(N, Rr, 2) + mark(G, Rr, 2) + mark(G, Dd, 2) +
      AM(G, Rr, Dd, "32°", { r: 14 }) + AM(N, Dd, G, "?", { r: 12 }) + V(G, -4, -8, "ㄱ") + V(N, -4, 8, "ㄴ") + V(Rr, 0, 8, "ㄹ") + V(Dd, 4, 8, "ㄷ");
    add(111, 49, "이등변삼각형에서 한 각의 크기를 이용해 각 ㄱㄴㄷ의 크기 구하기",
      p("다음 그림의 삼각형 ㄱㄴㄷ에서 변 ㄱㄷ, 변 ㄱㄹ, 변 ㄴㄹ의 길이는 같고 각 ㄷㄱㄹ의 크기는 32°입니다. 이때, 각 ㄱㄴㄷ의 크기는 몇 도인가요?") + fig(92, 118, 232, 214, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위에 점 ㄹ이 있고 변 ㄱㄷ, 변 ㄱㄹ, 변 ㄴㄹ의 길이가 같으며 각 ㄷㄱㄹ이 32°인 그림", 2.6),
      "37°",
      p("삼각형 ㄱㄹㄷ은 변 ㄱㄹ과 변 ㄱㄷ의 길이가 같은 이등변삼각형이므로 각 ㄱㄹㄷ = (180° − 32°) ÷ 2 = 74°입니다.") +
      p("각 ㄱㄹㄴ = 180° − 74° = 106°입니다.") +
      p("삼각형 ㄱㄴㄹ은 변 ㄹㄴ과 변 ㄹㄱ의 길이가 같은 이등변삼각형이므로 각 ㄱㄴㄹ = (180° − 106°) ÷ 2 = 37°입니다. 따라서 각 ㄱㄴㄷ은 37°입니다."));
  }
  {
    const cx = 153.4, cy = 379.6, r = 41.5, pts = [90, 18, -54, -126, 162].map(a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]);
    const body = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.2"/>` + dots(pts, 1.7);
    add(111, 50, "원 위의 다섯 점으로 만들 수 있는 이등변삼각형의 개수 구하기",
      p("원 위에 다음과 같이 같은 간격으로 5개의 점이 찍혀 있습니다. 세 점을 이어 삼각형을 만들 때, 이등변삼각형은 모두 몇 개 만들 수 있나요? (단, 다른 점을 연결해서 만든 삼각형은 다른 삼각형으로 생각합니다.)") + fig(108, 335, 200, 424, body, "원 위에 같은 간격으로 찍힌 다섯 개의 점", 2.4),
      "10개",
      p("5개의 점 중에서 세 점을 고르는 방법은 모두 5 × 4 × 3 ÷ 6 = 10(가지)이므로 삼각형은 10개 만들 수 있습니다.") +
      p("이웃한 세 점을 고르면 두 변이 같은 간격의 두 점을 잇는 변이므로 길이가 같습니다. 이런 삼각형은 5개입니다.") +
      p("이웃한 두 점과 그 맞은편 점을 고르면, 맞은편 점에서 이웃한 두 점까지의 두 변의 길이가 같습니다. 이런 삼각형도 5개입니다.") +
      p("따라서 만든 삼각형은 모두 이등변삼각형이므로 5 + 5 = 10(개)입니다."));
  }
  {
    const G = [164.9, 493.6], Rr = [210.1, 506], N = [91.1, 549.7], Dd = [195.1, 549.7];
    const body = S([sg(G, N), sg(N, Dd), sg(G, Dd), sg(G, Rr), sg(Rr, Dd)], 1.1) + mark(G, Rr, 2) + mark(Rr, Dd, 2) +
      AM(G, N, Rr, "126°", { r: 12 }) + AM(Rr, G, Dd, "88°", { r: 12 }) + AM(N, Dd, G, "38°", { r: 15 }) + AM(Dd, N, G, "", { r: 12 }) +
      V(G, 0, -8, "ㄱ") + V(N, -7, 5, "ㄴ") + V(Dd, 2, 9, "ㄷ") + V(Rr, 8, -2, "ㄹ");
    add(111, 51, "이등변삼각형이 포함된 사각형에서 각 ㄴㄷㄱ의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄷㄹ은 이등변삼각형입니다. 각 ㄴㄷㄱ의 크기를 구하세요.") + fig(80, 484, 226, 566, body, "사각형 ㄱㄴㄷㄹ에 대각선 ㄱㄷ을 그은 그림. 각 ㄴㄱㄹ이 126°, 각 ㄱㄹㄷ이 88°, 각 ㄱㄴㄷ이 38°이고 변 ㄱㄹ과 변 ㄹㄷ의 길이가 같음", 2.6),
      "62°",
      p("삼각형 ㄱㄷㄹ은 변 ㄱㄹ과 변 ㄹㄷ의 길이가 같은 이등변삼각형이므로 각 ㄹㄱㄷ = (180° − 88°) ÷ 2 = 46°입니다.") +
      p("각 ㄴㄱㄷ = 126° − 46° = 80°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄴㄷㄱ = 180° − 38° − 80° = 62°입니다."));
  }
  {
    const base = 707.4, tris = [[72.6, 60.7, 10], [117.9, 56.1, 20], [170.5, 45.7, 40], [234.1, 28.7, 80]];
    let body = "";
    tris.forEach(([ax, h, deg], i) => {
      const half = h * Math.tan(deg / 2 * Math.PI / 180), A = [ax, base - h], BL = [ax - half, base], BR = [ax + half, base];
      body += S([sg(A, BL), sg(A, BR), sg(BL, BR)], 1.2) + mark(A, BL, 1) + mark(A, BR, 1) + AM(BL, BR, A, "", { r: 6 });
      body += AM(A, BL, BR, `${deg}°`, deg <= 20 ? { r: 7, labelAt: [ax + 12, base - h + 8], leader: true } : { r: 12 });
    });
    add(111, 52, "이등변삼각형 네 개의 표시된 밑각의 크기의 합 구하기",
      p("다음과 같은 이등변삼각형 4개가 있을 때, 표시된 부분의 각도를 모두 합하면 몇 도인가요?") + fig(60, 644, 270, 712, body, "꼭지각이 각각 10°, 20°, 40°, 80°인 이등변삼각형 네 개와 각 삼각형의 왼쪽 밑각에 호 표시", 2.4),
      "285°",
      p("표시된 부분은 각 이등변삼각형의 한 밑각입니다. 이등변삼각형의 두 밑각의 크기는 같습니다.") +
      p("꼭지각이 10°인 삼각형의 밑각 = (180° − 10°) ÷ 2 = 85°, 20°인 삼각형의 밑각 = (180° − 20°) ÷ 2 = 80°, 40°인 삼각형의 밑각 = (180° − 40°) ÷ 2 = 70°, 80°인 삼각형의 밑각 = (180° − 80°) ÷ 2 = 50°입니다.") +
      p("따라서 표시된 각도의 합은 85° + 80° + 70° + 50° = 285°입니다."));
  }
  {
    const G = [359.9, 156.7], Rr = [403.7, 145.4], M = [442.4, 145.6], N = [419.9, 221.7], Su = [460.6, 218.6];
    const Dd = isect(G, [409.1, 172.9], Rr, N), B = onY(M, N, 178.1);
    const body = S([sg(G, N), sg(G, Dd), sg(Rr, N), sg(Rr, M), sg(M, N), sg(B, Su), sg(N, Su)], 1.1) +
      AM(M, Rr, N, "75°", { r: 11 }) + AM(Dd, G, N, "120°", { r: 8, labelAt: [388, 200], leader: true }) + AM(B, N, Su, "50°", { r: 8, labelAt: [454, 191], leader: false }) +
      AM(N, G, Rr, "", { r: 9 }) + AM(N, M, Su, "", { r: 12 }) +
      V(G, -7, -3, "ㄱ") + V(Rr, -6, -6, "ㄹ") + V(M, 8, -3, "ㅁ") + V(N, 0, 9, "ㄴ") + V(Su, 8, 5, "ㅅ") + V(Dd, -9, -5, "ㄷ") + V(B, 8, -2, "ㅂ");
    add(111, 53, "이등변삼각형 세 개가 겹친 도형에서 각 ㄱㄴㅅ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ, 삼각형 ㄹㄴㅁ, 삼각형 ㅂㄴㅅ은 이등변삼각형입니다. 각 ㄱㄴㅅ의 크기를 구하세요. (단, 선분 ㅂㄴ은 선분 ㅂㅅ과 길이가 같습니다.)") + fig(348, 138, 472, 228, body, "세 개의 이등변삼각형 ㄱㄴㄷ, ㄹㄴㅁ, ㅂㄴㅅ이 꼭짓점 ㄴ에서 겹친 도형. 각 ㄱㄷㄴ이 120°, 각 ㄹㅁㄴ이 75°, 각 ㄴㅂㅅ이 50°", 2.4),
      "125°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄷㄱ과 변 ㄷㄴ이 같고, 삼각형 ㄹㄴㅁ은 변 ㄴㄹ과 변 ㄴㅁ이 같으며, 삼각형 ㅂㄴㅅ은 변 ㅂㄴ과 변 ㅂㅅ이 같습니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄷㄴㄱ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("삼각형 ㄹㄴㅁ에서 각 ㄹㄴㅁ = 180° − 75° × 2 = 30°입니다.") +
      p("삼각형 ㅂㄴㅅ에서 각 ㅂㄴㅅ = (180° − 50°) ÷ 2 = 65°입니다.") +
      p("따라서 각 ㄱㄴㅅ = 30° + 30° + 65° = 125°입니다."));
  }
  {
    const Ap = [410.4, 303.4], BL = [356.3, 376.3], BR = [460.9, 378.7], A = [387.7, 334.9], B = [424.1, 324];
    const refl = (pt, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy), fx = a[0] + t * dx, fy = a[1] + t * dy; return [2 * fx - pt[0], 2 * fy - pt[1]]; };
    const Aa = onY(Ap, BL, 334.9), Bb = onY(Ap, BR, 324), Cc = refl(Ap, Aa, Bb);
    const body = shade([Aa, Bb, Cc], "#cfcfcf") + S([sg(BL, Aa), sg(Bb, BR), sg(BL, BR), sg(Aa, Bb), sg(Aa, Cc), sg(Bb, Cc)], 1.1) + DS([sg(Aa, Ap), sg(Bb, Ap)]) +
      AM(Aa, BL, Cc, "100°", { r: 10, labelAt: [392.5, 349.5], leader: false }) + AM(BL, BR, Ap, "55°", { r: 13 }) + AM(Bb, BR, Cc, "㉠", { r: 9, labelAt: [429, 344.5], circled: true });
    add(111, 54, "이등변삼각형 모양 종이를 접었을 때 각 ㉠의 크기 구하기",
      p("이등변삼각형 모양의 종이에서 길이가 같은 두 변 위에 각각 한 점을 잡아 다음 그림과 같이 접었습니다. ㉠의 크기를 구하세요.") + fig(352, 300, 466, 384, body, "이등변삼각형의 위쪽 꼭짓점 부분을 접어 회색 삼각형이 생긴 그림. 왼쪽 밑각 55°, 접힌 부분의 왼쪽 각 100°, 오른쪽 각이 ㉠", 2.4),
      "40°",
      p("풀이 기준: 길이가 같은 두 변 위에 잡은 점을 이은 선을 접는 선으로 보고, 접힌 삼각형은 접기 전 삼각형과 모양과 크기가 같습니다.") +
      p("이등변삼각형의 한 밑각이 55°이므로 꼭지각은 180° − 55° × 2 = 70°입니다.") +
      p("왼쪽 변 위의 점에서 일직선의 각 180° = 100° + (접힌 각) × 2이므로 접힌 각 = (180° − 100°) ÷ 2 = 40°입니다.") +
      p("접기 전 삼각형에서 접는 선과 오른쪽 변이 이루는 각 = 180° − 70° − 40° = 70°입니다.") +
      p("오른쪽 변 위의 점에서 일직선의 각 180° = ㉠ + 70° + 70°이므로 ㉠ = 40°입니다."));
  }
  {
    const wire = (pts, close) => `<path d="M${pts.map(q => `${q[0]} ${q[1]}`).join("L")}${close ? "Z" : ""}" stroke="#222" stroke-width="3" stroke-linejoin="round"/><path d="M${pts.map(q => `${q[0]} ${q[1]}`).join("L")}${close ? "Z" : ""}" stroke="#fff" stroke-width="1.1" stroke-linejoin="round"/>`;
    const dash = ' stroke-dasharray="2.2 2"';
    const body = wire([[368, 500], [349.3, 565], [385.5, 565]], true) + wire([[450, 513.8], [450.5, 566.2], [503, 566.3]], true) +
      `<path d="M368.8 500.3C383 503 392 520 390 540S388 560 385.5 565" stroke-width="0.9"${dash}/><path d="M349.3 565Q367.3 580 385.5 565" stroke-width="0.9"${dash}/><path d="M450 513.8C432 530 432 550 450.5 566" stroke-width="0.9"${dash}/><path d="M450 513.8C475 518 497 535 503 566" stroke-width="0.9"${dash}/>` +
      T(401, 531, "5cm", 11) + T(434, 539, "4cm", 11) + `<circle cx="367.3" cy="573.5" r="5" fill="#fff" stroke="none"/>` + T(367.3, 573.5, "㉠", 10) + `<circle cx="486" cy="532.8" r="5" fill="#fff" stroke="none"/>` + T(486, 532.8, "㉡", 10);
    add(111, 55, "철사로 이등변삼각형 두 개를 만들 때 두 변의 길이의 합 구하기",
      p("길이가 26cm인 철사를 겹치지 않게 모두 사용하여 다음과 같은 이등변삼각형 2개를 만들었습니다. ㉠과 ㉡의 길이의 합은 몇 cm인가요?") + fig(340, 497, 510, 586, body, "철사로 만든 두 이등변삼각형. 왼쪽은 5cm인 두 변과 밑변 ㉠, 오른쪽은 직각을 낀 4cm인 두 변과 빗변 ㉡", 2.4),
      "8cm",
      p("풀이 기준: 왼쪽 삼각형은 5cm로 표시된 변과 길이가 같은 변이 하나 더 있고, 오른쪽 삼각형은 직각을 낀 두 변의 길이가 모두 4cm입니다.") +
      p("왼쪽 삼각형의 세 변의 길이의 합은 5 + 5 + ㉠이고, 오른쪽 삼각형의 세 변의 길이의 합은 4 + 4 + ㉡입니다.") +
      p("철사를 모두 사용했으므로 5 + 5 + ㉠ + 4 + 4 + ㉡ = 26에서 18 + ㉠ + ㉡ = 26입니다.") +
      p("따라서 ㉠ + ㉡ = 26 − 18 = 8(cm)입니다."));
  }
  {
    const G = [415.1, 697.1], N = [383.4, 761.8], Dd = [442.6, 761.8], Rr = [414, 741.4];
    const body = shade([G, Dd, Rr, N], "#cfcfcf") + S([sg(G, N), sg(G, Dd), sg(N, Rr), sg(Rr, Dd), sg(N, Dd)], 1.1) +
      `<path d="M386 765Q413 775 440 765" stroke-width="0.9" stroke-dasharray="2.2 2"/>` + T(412.5, 769.5, "10cm", 11) + V(G, 2, -7, "ㄱ") + V(N, -5, 5, "ㄴ") + V(Dd, 6, 3, "ㄷ") + V(Rr, 0, 7, "ㄹ");
    add(111, 56, "이등변삼각형 두 개로 이루어진 색칠한 도형의 둘레 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ은 각각 이등변삼각형입니다. 삼각형 ㄱㄴㄷ의 둘레가 36cm이고, 삼각형 ㄹㄴㄷ의 둘레가 22cm라면 색칠한 도형의 둘레는 몇 cm인가요?") + fig(372, 690, 452, 780, body, "밑변 ㄴㄷ이 10cm인 이등변삼각형 ㄱㄴㄷ 안에 이등변삼각형 ㄹㄴㄷ이 들어 있고 그 사이를 색칠한 화살촉 모양 도형", 2.4),
      "38cm",
      p("풀이 기준: 두 삼각형 모두 변 ㄴㄷ을 밑변으로 하는 이등변삼각형입니다.") +
      p("삼각형 ㄱㄴㄷ에서 변 ㄱㄴ = 변 ㄱㄷ = (36 − 10) ÷ 2 = 13(cm)입니다.") +
      p("삼각형 ㄹㄴㄷ에서 변 ㄹㄴ = 변 ㄹㄷ = (22 − 10) ÷ 2 = 6(cm)입니다.") +
      p("색칠한 도형의 둘레는 변 ㄱㄴ, 변 ㄱㄷ, 변 ㄹㄴ, 변 ㄹㄷ의 길이의 합이므로 13 + 13 + 6 + 6 = 38(cm)입니다."));
  }

  // =====================================================================
  // PDF 112쪽 (인쇄 123쪽) 확인학습 57~64 — 이등변삼각형 활용, 정삼각형
  // =====================================================================
  const DA = d => `<path d="${d}" fill="none" stroke-width="0.9" stroke-dasharray="2.2 2"/>`;
  {
    const P0 = [118.3, 95], Rr = [245.8, 143.8], L = x => onX(P0, Rr, x);
    const G = L(133.3), Dd = L(201.3), N = [155, 143.5];
    const body = S([sg(P0, Rr), sg([111.7, 143.5], [Rr[0], 143.5]), sg(G, N), sg(N, Dd)], 1.1) +
      DA("M133.3 101.2Q119 124 146 142") + DA("M163 145.5Q192 147.5 199.7 130") +
      AM(Dd, G, N, "40°", { r: 6, labelAt: [184, 126.5], leader: false, font: 7.5 }) + AM(Rr, Dd, N, "20°", { r: 14, labelAt: [224, 138.8], leader: false, font: 7 }) +
      AM(N, G, [100, 143.5], "㉠", { r: 8, labelAt: [141, 153], circled: true, leader: true }) +
      T(113, 122.5, "2cm", 8.5) + T(182, 153, "2cm", 8) + V(G, -6, -3, "ㄱ") + V(N, 4, 8, "ㄴ") + V(Dd, 6, -5, "ㄷ") + V(Rr, 7, 2, "ㄹ");
    add(112, 57, "이등변삼각형의 성질로 각 ㉠의 크기 구하기",
      p("다음 그림에서 ㉠의 각도를 구하세요.") + fig(100, 90, 258, 160, body, "점 ㄱ, ㄷ, ㄹ이 한 직선 위에 있고 점 ㄴ과 ㄹ이 다른 직선 위에 있는 그림. 변 ㄱㄴ과 변 ㄴㄷ은 각각 2cm, 각 ㄱㄷㄴ은 40°, 각 ㄷㄹㄴ은 20°", 2.5),
      "60°",
      p("풀이 기준: ㉠은 점 ㄴ에서 선분 ㄴㄱ과 왼쪽으로 뻗은 직선이 이루는 각입니다.") +
      p("삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ의 길이가 같은 이등변삼각형이므로 각 ㄴㄱㄷ = 각 ㄴㄷㄱ = 40°이고, 각 ㄱㄴㄷ = 180° − 40° × 2 = 100°입니다.") +
      p("각 ㄴㄷㄹ = 180° − 40° = 140°이므로 삼각형 ㄴㄷㄹ에서 각 ㄷㄴㄹ = 180° − 140° − 20° = 20°입니다.") +
      p("일직선의 각은 180°이므로 ㉠ = 180° − 100° − 20° = 60°입니다."));
  }
  {
    const Lo = [250.8, 350.8], Up = [245.8, 284.2], O = [118.7, 329.2];
    const Rr = onX(O, Up, 225.3), N = onX(O, Up, 168.8), Mm = onX(O, Lo, 225.3), Dd = onX(O, Lo, 212);
    const body = S([sg(O, Up), sg(O, Lo), sg(N, Dd), sg(Dd, Rr), sg(Rr, Mm)], 1.1) +
      AM(O, Up, Lo, "28°", { r: 13 }) + AM(Mm, Rr, Lo, "㉠", { r: 8, labelAt: [235, 338.5], circled: true, leader: false }) +
      V(O, -6, 1, "ㄱ") + V(N, -2, -4, "ㄴ") + V(Rr, 2, -6, "ㄹ") + V(Dd, 0, 8, "ㄷ") + V(Mm, 0, 8, "ㅁ");
    add(112, 58, "길이가 같은 선분 네 개로 만들어진 이등변삼각형에서 각 ㉠의 크기 구하기",
      p("다음 그림에서 선분 ㄱㄴ, 선분 ㄴㄷ, 선분 ㄷㄹ, 선분 ㄹㅁ의 길이는 모두 같습니다. ㉠은 몇 도인지 구하세요.") + fig(108, 280, 256, 358, body, "점 ㄱ에서 뻗은 두 직선 위에 점 ㄴ, ㄹ과 점 ㄷ, ㅁ이 있고 선분 ㄴㄷ, ㄷㄹ, ㄹㅁ이 그어진 그림. 각 ㄴㄱㅁ은 28°", 2.5),
      "96°",
      p("풀이 기준: 점 ㄱ, ㄴ, ㄹ은 한 직선 위에 있고 점 ㄱ, ㄷ, ㅁ도 한 직선 위에 있으며, ㉠은 점 ㅁ에서 선분 ㅁㄹ과 직선 ㄱㅁ의 오른쪽 부분이 이루는 각입니다.") +
      p("삼각형 ㄴㄱㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같은 이등변삼각형이므로 각 ㄴㄷㄱ = 28°이고, 각 ㄷㄴㄹ = 28° + 28° = 56°입니다.") +
      p("삼각형 ㄷㄴㄹ은 변 ㄷㄴ과 변 ㄷㄹ이 같은 이등변삼각형이므로 각 ㄷㄹㄴ = 56°이고, 각 ㄴㄷㄹ = 180° − 56° × 2 = 68°입니다.") +
      p("각 ㄹㄷㅁ = 180° − 28° − 68° = 84°이고, 삼각형 ㄷㄹㅁ은 변 ㄹㄷ과 변 ㄹㅁ이 같은 이등변삼각형이므로 각 ㄹㅁㄷ = 84°입니다.") +
      p("따라서 ㉠ = 180° − 84° = 96°입니다."));
  }
  {
    const B = [[144.2, 547], [163.3, 546.3], [183, 546], [202.5, 545.7], [221.7, 545.3]], A = [[153.3, 480], [173.3, 479.7], [192.8, 479.2], [212, 478.7]];
    const segs = [sg(B[0], A[0]), sg(B[4], A[3]), sg(B[0], B[4]), sg(A[0], A[3])];
    for (let i = 0; i < 4; i++) { segs.push(sg(A[i], B[i + 1])); if (i > 0) segs.push(sg(A[i], B[i])); }
    const body = S(segs, 1.1) + DA("M153.3 480Q126 515 144.5 546") + DA("M144.8 548Q146 554 149 555.5") + DA("M163 548Q161.5 554 159 555.5") +
      T(123.5, 513, "15", 8.5) + T(139.5, 513, "cm", 8.5) + T(153.3, 558.5, "4cm", 8.5) + dots([[235.5, 511.7], [239, 511.7], [242.5, 511.7]], 0.9);
    add(112, 59, "같은 이등변삼각형을 이어 붙인 도형의 둘레로 삼각형의 개수 구하기",
      p("다음 그림과 같이 모양과 크기가 같은 이등변삼각형을 여러 개 이어 붙여 사각형 모양을 만들었습니다. 만든 도형의 네 변의 길이의 합이 670cm라면 이등변삼각형 몇 개를 이어 붙인 것인가요?") + fig(112, 474, 250, 566, body, "높이 쪽 변이 15cm이고 밑변이 4cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 사각형 모양 도형", 2.4),
      "160개",
      p("풀이 기준: 만든 도형의 두 옆 변은 각각 15cm이고, 위쪽 변과 아래쪽 변에는 이등변삼각형의 밑변 4cm가 한 개씩 놓입니다.") +
      p("두 옆 변의 길이의 합은 15 + 15 = 30(cm)이므로 위쪽 변과 아래쪽 변의 길이의 합은 670 − 30 = 640(cm)입니다.") +
      p("이등변삼각형 한 개마다 밑변 4cm가 위쪽 또는 아래쪽에 하나씩 놓이므로 이어 붙인 이등변삼각형은 640 ÷ 4 = 160(개)입니다."));
  }
  {
    const Gp = [148.7, 646.7], Rr = [148.7, 675], N = [148.7, 732.5], Dd = [206.2, 732.5], Mm = [148.7 + (732.5 - 646.7) * Math.tan(25 * Math.PI / 180), 732.5];
    const Bb = isect(Gp, Mm, Rr, Dd);
    const body = S([sg(Gp, N), sg(N, Dd), sg(Gp, Mm), sg(Rr, Dd)], 1.1) + RM(N, 90, 0, 5) +
      AM(Gp, N, Mm, "25°", { r: 11, labelAt: [171, 669], leader: true }) + AM(Bb, Rr, Mm, "", { r: 6.5 }) +
      V(Gp, -5, -3, "ㄱ") + V(Rr, -7, 0, "ㄹ") + V(N, -6, 6, "ㄴ") + V(Mm, 0, 8, "ㅁ") + V(Dd, 4, 7, "ㄷ") + V(Bb, 8, -2, "ㅂ");
    add(112, 60, "직각이등변삼각형이 포함된 도형에서 각 ㄹㅂㅁ의 크기 구하기",
      p("선분 ㄹㄴ과 선분 ㄴㄷ의 길이가 같을 때, 각 ㄹㅂㅁ의 크기를 구하세요.") + fig(136, 640, 222, 740, body, "각 ㄴ이 직각인 삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ이 겹쳐진 그림. 각 ㄴㄱㅁ은 25°", 2.6),
      "160°",
      p("풀이 기준: 점 ㄴ에서 각 ㄱㄴㄷ은 직각이고, 점 ㄱ, ㅂ, ㅁ은 한 직선 위에, 점 ㄹ, ㅂ, ㄷ도 한 직선 위에 있습니다.") +
      p("삼각형 ㄹㄴㄷ은 변 ㄴㄹ과 변 ㄴㄷ의 길이가 같은 직각이등변삼각형이므로 각 ㄴㄷㄹ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ = 180° − 90° − 25° = 65°이므로 각 ㅂㅁㄷ = 180° − 65° = 115°입니다.") +
      p("삼각형 ㅂㅁㄷ에서 각 ㅁㅂㄷ = 180° − 115° − 45° = 20°입니다.") +
      p("점 ㄹ, ㅂ, ㄷ이 한 직선 위에 있으므로 각 ㄹㅂㅁ = 180° − 20° = 160°입니다."));
  }
  {
    const eq = (a, b, c) => [a, b, c];
    const gray = "#bdbdbd";
    const Gp = [375, 145], N = [348, 191.6], Dd = [402, 191.6];
    const body = shade([Gp, N, Dd], gray) + S([sg(Gp, N), sg(N, Dd), sg(Dd, Gp)], 1.1) +
      shade([[431.8, 192], [471.4, 171.4], [509.4, 192]], gray) + S([sg([431.8, 192], [471.4, 171.4]), sg([471.4, 171.4], [509.4, 192]), sg([431.8, 192], [509.4, 192])], 1.1) +
      DA("M377 147Q440 157 404 190.5") + T(402, 166, "10cm", 8.5) +
      DA("M474 170Q508 163 509.4 190") + T(494, 177.5, "8cm", 8.5) +
      V(Gp, 0, -5, "ㄱ") + V(N, -5, 3, "ㄴ") + V(Dd, 6, 3, "ㄷ") + V([431.8, 192], -5, 3, "ㅁ") + V([471.4, 171.4], 0, -5, "ㄹ") + V([509.4, 192], 6, 3, "ㅂ");
    add(112, 61, "정삼각형과 이등변삼각형의 둘레가 같을 때 변 ㅁㅂ의 길이 구하기",
      p("정삼각형 ㄱㄴㄷ과 이등변삼각형 ㄹㅁㅂ의 둘레의 길이가 서로 같을 때, 변 ㅁㅂ의 길이를 구하세요.") + fig(336, 138, 522, 200, body, "한 변이 10cm인 정삼각형 ㄱㄴㄷ과, 두 변 ㄹㅁ, ㄹㅂ 가운데 변 ㄹㅂ이 8cm인 이등변삼각형 ㄹㅁㅂ", 2.4),
      "14cm",
      p("풀이 기준: 8cm는 변 ㄹㅂ의 길이이고, 이등변삼각형 ㄹㅁㅂ에서 변 ㄹㅁ과 변 ㄹㅂ의 길이가 같습니다.") +
      p("정삼각형 ㄱㄴㄷ의 둘레는 10 × 3 = 30(cm)입니다.") +
      p("이등변삼각형 ㄹㅁㅂ의 둘레도 30cm이고 변 ㄹㅁ = 변 ㄹㅂ = 8cm이므로 변 ㅁㅂ = 30 − 8 − 8 = 14(cm)입니다."));
  }
  {
    const TL = [388, 294], TR = [494, 294], BL = [361, 339.4], BR = [467.4, 339.4], B1 = [414.2, 339.4], T1 = [440.7, 294];
    const body = shade([TL, TR, BR, BL], "#848484") + S([sg(TL, TR), sg(BL, BR), sg(BL, TL), sg(BR, TR), sg(TL, B1), sg(B1, T1), sg(T1, BR)], 1.1) +
      DA("M386 296Q335 300 361 337") + T(342, 314.4, "4cm", 8.5) + dots([[496.5, 319], [500, 319], [503.5, 319]], 0.9);
    add(112, 62, "정삼각형 20개를 이어 붙여 만든 사각형의 둘레 구하기",
      p("한 변이 4cm인 정삼각형 20개를 그림과 같이 빈틈없이 이어 붙였을 때 생기는 사각형의 둘레의 길이를 구하세요.") + fig(326, 286, 514, 346, body, "한 변이 4cm인 정삼각형을 위아래로 번갈아 빈틈없이 이어 붙여 만든 평행사변형 모양 도형", 2.4),
      "88cm",
      p("풀이 기준: 정삼각형 20개를 위쪽으로 향한 것과 아래쪽으로 향한 것이 번갈아 놓이도록 이어 붙이므로 각각 10개씩입니다.") +
      p("위쪽 변과 아래쪽 변에는 정삼각형의 한 변이 각각 10개씩 놓이므로 4 × 10 = 40(cm)씩입니다.") +
      p("양쪽 옆 변은 정삼각형의 한 변이 한 개씩이므로 4cm씩입니다.") +
      p("따라서 사각형의 둘레는 40 + 40 + 4 + 4 = 88(cm)입니다."));
  }
  {
    const q = (px, py) => [315 + px / 4, 425 + py / 4];
    const eqT = (cx, cy, R, a) => [0, 1, 2].map(i => q(cx + R * Math.cos((a + 120 * i) * Math.PI / 180), cy - R * Math.sin((a + 120 * i) * Math.PI / 180)));
    const tri = pts => S([sg(pts[0], pts[1]), sg(pts[1], pts[2]), sg(pts[2], pts[0])], 1.1);
    const tris = [
      [eqT(106, 176, 96, 90), eqT(119, 135, 96, 50)],
      [eqT(433.7, 160.7, 95, 78), eqT(476.3, 165.7, 95, 90)],
      [eqT(831, 139.3, 96, 90), eqT(773, 133, 95, 23)],
      [[q(96, 345), q(20, 478), q(170, 480)], [q(96, 345), q(258, 413), q(128, 516)]],
      [eqT(469.7, 431.7, 95, 90), eqT(469, 425.3, 95, 12)]
    ];
    const body = tris.map(([a, b]) => tri(a) + tri(b)).join("") +
      T(319, 430, "①", 9) + T(397.5, 430, "②", 9) + T(484, 430, "③", 9) + T(319, 500.5, "④", 9) + T(397.8, 501.5, "⑤", 9);
    add(112, 63, "똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것 찾기",
      p("다음 중 똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것은 어느 것인가요?") + fig(312, 424, 550, 566, body, "삼각형 두 개를 겹쳐 그린 그림 다섯 개 ①부터 ⑤", 2.2),
      "④",
      p("풀이 기준: 겹쳐 그린 두 삼각형의 변의 길이를 견주어 크기가 같은지 살핍니다.") +
      p("①, ②, ③, ⑤는 두 정삼각형의 한 변의 길이가 서로 같고, ④는 두 삼각형의 한 변의 길이가 서로 다릅니다.") +
      p("따라서 똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것은 ④입니다."));
  }
  {
    const N = [372.4, 707], Gp = [401, 658.6], Rr = [483.6, 658.6], Dd = [483.6, 707], F = [401, 707];
    const body = S([sg(N, Gp), sg(Gp, Rr), sg(Rr, Dd), sg(N, Dd)], 1.1) + DS([sg(Gp, F)]) + RM(F, 90, 180, 5) + RM(Dd, 90, 180, 5) + RM(Rr, 270, 180, 5) +
      AM(N, Dd, Gp, "60°", { r: 10, labelAt: [389.5, 703.5], leader: false }) +
      DA("M371.6 705Q358 684 399 658.6") + DA("M401.8 658Q440 634 483.5 657") + T(354, 681, "2cm", 8.5) + T(442, 652.5, "18cm", 8.5) +
      V(Gp, -3, -5, "ㄱ") + V(N, -4, 7, "ㄴ") + V(Rr, 6, -3, "ㄹ") + V(Dd, 6, 8, "ㄷ");
    add(112, 64, "직사각형과 직각삼각형으로 이루어진 사각형에서 변 ㄴㄷ의 길이 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ에서 변 ㄴㄷ의 길이를 구하세요.") + fig(344, 640, 500, 716, body, "변 ㄱㄴ이 2cm, 변 ㄱㄹ이 18cm이고 각 ㄴ이 60°, 각 ㄷ과 각 ㄹ이 직각인 사각형 ㄱㄴㄷㄹ", 2.5),
      "19cm",
      p("풀이 기준: 점 ㄱ에서 변 ㄴㄷ에 수직으로 그은 선분(점선)의 아래 끝을 점 ㅁ이라 합니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄴ = 60°, 각 ㄱㅁㄴ = 90°이므로 각 ㄴㄱㅁ = 30°입니다.") +
      p("삼각형 ㄱㄴㅁ과 똑같은 삼각형을 선분 ㄱㅁ을 따라 뒤집어 붙이면 세 각이 모두 60°인 정삼각형이 되고, 그 한 변은 2cm입니다. 따라서 변 ㄴㅁ은 그 변의 반이므로 1cm입니다.") +
      p("사각형 ㅁㄷㄹㄱ은 직사각형이므로 변 ㅁㄷ = 변 ㄱㄹ = 18cm입니다.") +
      p("따라서 변 ㄴㄷ = 1 + 18 = 19(cm)입니다."));
  }

  // =====================================================================
  // PDF 113쪽 (인쇄 124쪽) 확인학습 65~72 — 정삼각형
  // =====================================================================
  link(113, 65, "직각삼각형을 뒤집어 정삼각형을 만들어 변 ㄱㄷ의 길이 구하기", "4-2s-u2-t43");
  {
    const eqP = (c, R, a) => [0, 1, 2].map(i => [c[0] + R * Math.cos((a + 120 * i) * Math.PI / 180), c[1] - R * Math.sin((a + 120 * i) * Math.PI / 180)]);
    const c0 = [241.6, 308.5], A = eqP(c0, 43.3, 90), B = eqP(c0, 43.3, 44);
    const X = isect(A[0], A[1], B[1], B[0]);
    const tri = t => S([sg(t[0], t[1]), sg(t[1], t[2]), sg(t[2], t[0])], 1.1);
    const body = tri(A) + tri(B) + AM(X, B[1], A[0], "135°", { r: 6.5, labelAt: [212, 281], leader: false });
    add(113, 66, "겹쳐 그린 두 정삼각형에서 각의 개수 구하기",
      p("정삼각형 2개를 겹쳐 그린 오른쪽 그림에서 크기가 45°인 각이 ㄱ개, 75°인 각이 ㄴ개, 105°인 각이 ㄷ개입니다. 이때, ㄱ × ㄴ + ㄷ의 값은 얼마인가요?") + fig(196, 258, 284, 356, body, "크기가 같은 정삼각형 두 개를 겹쳐 그린 별 모양 그림. 한 각이 135°", 2.6),
      "42",
      p("풀이 기준: 두 정삼각형의 변이 만나는 6개의 점에서 한 점마다 생기는 4개의 각을 모두 셉니다. 크기가 같은 두 정삼각형을 겹친 것이므로 꼭짓점 쪽 작은 삼각형 6개는 모두 같은 모양입니다.") +
      p("135°인 점에서는 135°, 45°, 135°, 45°의 각이 생기므로, 작은 삼각형의 꼭지각은 60°이고 한 밑각은 45°이며 다른 밑각은 180° − 60° − 45° = 75°입니다.") +
      p("밑각이 45°인 점이 3개, 75°인 점이 3개이고, 한 점에서 45°인 각이 2개씩이므로 ㄱ = 3 × 2 = 6, 75°인 각은 같은 방법으로 ㄴ = 6입니다.") +
      p("75°인 점에서는 75°, 105°, 75°, 105°의 각이 생기므로 105°인 각은 ㄷ = 3 × 2 = 6입니다.") +
      p("따라서 ㄱ × ㄴ + ㄷ = 6 × 6 + 6 = 42입니다."));
  }
  {
    const ap = [238.7, 440], sx = 25.67, sy = 21.4, P = (r, j) => [ap[0] + (j - r / 2) * sx, ap[1] + r * sy];
    const segs = [];
    for (let r = 0; r < 3; r++) for (let j = 0; j <= r; j++) { segs.push(sg(P(r, j), P(r + 1, j))); segs.push(sg(P(r, j), P(r + 1, j + 1))); }
    for (let r = 1; r <= 3; r++) for (let j = 0; j < r; j++) segs.push(sg(P(r, j), P(r, j + 1)));
    const body = shade([P(0, 0), P(3, 0), P(3, 3)], "#d6d6d6") + S(segs, 1.1) + DA("M238.3 440Q225 443 225 460") + T(218, 447, "6cm", 8);
    add(113, 67, "작은 정삼각형으로 만든 큰 정삼각형에서 모든 정삼각형의 둘레의 합 구하기",
      p("오른쪽 도형은 한 변의 길이가 6cm인 작은 정삼각형을 서로 겹치지 않게 이어 붙여서 만든 큰 정삼각형입니다. 이 도형에서 크고 작은 정삼각형을 모두 찾아 각각의 둘레의 길이를 모두 합하면 몇 cm가 되나요?") + fig(204, 434, 284, 510, body, "한 변이 6cm인 작은 정삼각형 9개를 이어 붙여 만든 큰 정삼각형", 2.6),
      "324cm",
      p("풀이 기준: 한 변이 6cm인 작은 정삼각형 9개로 이루어져 있으므로 큰 정삼각형의 한 변은 18cm입니다.") +
      p("한 변이 6cm인 정삼각형은 9개이고 둘레는 6 × 3 = 18(cm)이므로 18 × 9 = 162(cm)입니다.") +
      p("한 변이 12cm인 정삼각형은 3개이고 둘레는 12 × 3 = 36(cm)이므로 36 × 3 = 108(cm)입니다.") +
      p("한 변이 18cm인 정삼각형은 1개이고 둘레는 18 × 3 = 54(cm)입니다.") +
      p("따라서 모든 정삼각형의 둘레의 합은 162 + 108 + 54 = 324(cm)입니다."));
  }
  {
    const Ap = [160.8, 651], BL = [113.3, 729.7], BR = [207, 729.7], P1 = [135.5, 657.5], P2 = [216.2, 703.3], P3 = [134.2, 748.7];
    const X = isect(BL, Ap, P1, P2), Z = isect(P3, P2, BL, BR);
    const body = S([sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(P1, P2), sg(P2, P3), sg(P3, P1)], 1.1) + RM(X, BL, P2, 5) +
      AM(Z, BL, P2, "㉠", { r: 7, labelAt: [165.5, 721], circled: true, leader: false });
    add(113, 68, "정삼각형 두 개를 한 각이 직각이 되도록 겹쳐 놓았을 때 ㉠의 크기 구하기",
      p("다음은 정삼각형 2개를 한 각이 직각이 되도록 겹쳐 놓은 것입니다. ㉠의 크기를 구하세요.") + fig(104, 644, 224, 756, body, "크기가 같은 정삼각형 두 개를 겹쳐 놓은 그림. 두 삼각형의 변이 한 곳에서 직각을 이루고, ㉠은 큰 삼각형의 밑변과 작은 삼각형의 한 변이 이루는 각", 2.4),
      "150°",
      p("풀이 기준: 직각으로 만나는 두 변은 위쪽 정삼각형의 왼쪽 변과 기울어진 정삼각형의 위쪽 변입니다. ㉠은 위쪽 정삼각형의 밑변과 기울어진 정삼각형의 오른쪽 아래로 향하는 변이 이루는 각 가운데 왼쪽 위의 각입니다.") +
      p("위쪽 정삼각형의 왼쪽 변과 밑변이 이루는 각은 60°이므로, 왼쪽 변을 아래로 연장하면 연장선과 밑변의 오른쪽 부분이 이루는 각은 180° − 60° = 120°입니다.") +
      p("기울어진 정삼각형에서 직각을 이루는 변과 ㉠을 만드는 변은 60°를 이루므로, ㉠을 만드는 변과 위쪽 정삼각형의 왼쪽 변이 이루는 각은 90° − 60° = 30°입니다.") +
      p("두 연장선과 밑변이 이루는 삼각형에서 나머지 한 각 = 180° − 120° − 30° = 30°입니다.") +
      p("㉠은 이 30°와 일직선을 이루므로 ㉠ = 180° − 30° = 150°입니다."));
  }
  {
    const c = [423, 157.3], R = 42.5, H = [0, 1, 2, 3, 4, 5].map(i => [c[0] + R * Math.cos(i * Math.PI / 3), c[1] - R * Math.sin(i * Math.PI / 3)]);
    const body = PG(H, 2.2, "none") + S([sg(H[0], H[3]), sg(H[1], H[4]), sg(H[2], H[5])], 1.1);
    add(113, 69, "정삼각형 6개로 만든 도형의 둘레 구하기",
      p("다음 도형은 세 변의 길이의 합이 45cm인 정삼각형 6개를 붙여서 만든 것입니다. 이 도형의 둘레는 몇 cm인가요?") + fig(376, 108, 470, 208, body, "정삼각형 6개를 붙여 만든 정육각형 모양의 도형", 2.4),
      "90cm",
      p("정삼각형의 한 변의 길이는 45 ÷ 3 = 15(cm)입니다.") +
      p("도형의 둘레는 정삼각형의 한 변 6개의 길이의 합이므로 15 × 6 = 90(cm)입니다."));
  }
  {
    const Gp = [366.7, 313], Rr = [485.8, 312.5], Mm = [424.2, 326.7], N = [381.7, 372.5], Dd = [470, 371.7];
    const body = S([sg(Gp, Mm), sg(Mm, Rr), sg(Gp, N), sg(Rr, Dd), sg(N, Dd), sg(Gp, Dd)], 1.1) + mark(Gp, Mm, 1) + mark(Mm, Rr, 1) + mark(Gp, N, 1) + mark(Rr, Dd, 1) +
      AM(Gp, N, Mm, "60°", { r: 7, labelAt: [379, 323], leader: false, font: 7 }) + AM(Rr, Mm, Dd, "60°", { r: 7, labelAt: [474.5, 325], leader: false, font: 7 }) +
      AM(Mm, Gp, Rr, "150°", { r: 7, labelAt: [425.8, 311.5], leader: false, font: 7.5 }) + AM(N, Gp, Dd, "105°", { r: 8, labelAt: [400, 364], leader: false, font: 7.5 }) +
      V(Gp, -4, -5, "ㄱ") + V(Rr, 6, -5, "ㄹ") + V(Mm, 0, 9, "ㅁ") + V(N, -4, 8, "ㄴ") + V(Dd, 4, 8, "ㄷ");
    add(113, 70, "길이가 같은 네 변과 주어진 각으로 각 ㄱㄷㄴ의 크기 구하기",
      p("변 ㄱㄴ, ㄱㅁ, ㅁㄹ, ㄷㄹ의 길이가 같은 아래 그림에서 각 ㄱㄷㄴ의 크기는 몇 도인가요?") + fig(358, 304, 496, 384, body, "사각형 ㄱㄴㄷㄹ의 위쪽 변이 점 ㅁ에서 아래로 꺾이고 대각선 ㄱㄷ이 그어진 그림. 각 ㄴㄱㅁ 60°, 각 ㄱㅁㄹ 150°, 각 ㅁㄹㄷ 60°, 각 ㄱㄴㄷ 105°", 2.5),
      "30°",
      p("풀이 기준: 변 ㄱㄴ, ㄱㅁ, ㅁㄹ, ㄷㄹ의 길이가 같고, 점 ㄱ에서 60°는 각 ㄴㄱㅁ입니다.") +
      p("삼각형 ㅁㄹㄷ은 변 ㄹㅁ과 변 ㄹㄷ의 길이가 같고 각 ㅁㄹㄷ이 60°이므로 정삼각형입니다. 따라서 변 ㅁㄷ = 변 ㅁㄹ = 변 ㄱㅁ입니다.") +
      p("삼각형 ㅁㄱㄷ은 변 ㅁㄱ과 변 ㅁㄷ의 길이가 같은 이등변삼각형이고, 각 ㄱㅁㄷ = 360° − 150° − 60° = 150°이므로 각 ㅁㄱㄷ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("각 ㄴㄱㄷ = 60° − 15° = 45°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 105° − 45° = 30°입니다."));
  }
  {
    const Ap = [384.2, 496.2], Gk = [351.7, 553.3], Dd = [417, 553.3], C = [449.7, 496.2], A = [426.7, 537], B = [473.7, 537], N = [408.3, 553.3], Rr = [435.8, 553.3], F = [422, 577.3], E = [450.3, 577.5];
    const body = shade([A, B, C], "#d4d4d4") + S([sg(Ap, Gk), sg(Ap, Dd), sg(Gk, Rr), sg(Ap, C), sg(C, A), sg(C, B), sg(A, B), sg(A, Dd), sg(A, E), sg(B, E), sg(N, F), sg(F, Rr), sg(F, E)], 1.1) +
      V(Gk, -2, 8, "ㄱ") + V(N, -4, 8, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 6, 1, "ㄹ");
    add(113, 71, "정삼각형들을 이어 붙인 도형에서 색칠된 삼각형의 한 변의 길이 구하기",
      p("★Jump★ 다음 삼각형은 모두 정삼각형입니다. 선분 ㄱㄹ의 길이가 13cm, 선분 ㄴㄹ의 길이가 4cm일 때, 색칠된 삼각형의 한 변의 길이를 구하세요.") + fig(342, 490, 482, 590, body, "크기가 다른 정삼각형 여러 개를 이어 붙인 그림. 오른쪽 위의 정삼각형이 색칠되어 있고 점 ㄱ, ㄴ, ㄷ, ㄹ은 아래쪽 가로선 위에 있음", 2.4),
      "7cm",
      p("풀이 기준: 위쪽 가로선이 수평이므로 왼쪽 큰 정삼각형의 한 변은 색칠한 삼각형의 한 변과 선분 ㄷㄹ을 한 변으로 하는 작은 정삼각형의 한 변을 더한 길이입니다. 색칠한 삼각형의 한 변을 □cm, 선분 ㄷㄹ을 ○cm라 합니다.") +
      p("선분 ㄴㄹ을 한 변으로 하는 정삼각형과 그 오른쪽 아래의 정삼각형은 한 변이 4cm로 같으므로, 색칠한 삼각형의 왼쪽 아래로 향하는 변은 ○ + 4 = □입니다.") +
      p("선분 ㄱㄷ은 왼쪽 큰 정삼각형의 한 변이므로 □ + ○이고, 선분 ㄱㄹ = ㄱㄷ + ㄷㄹ = □ + ○ + ○ = 13입니다.") +
      p("□ = ○ + 4를 넣으면 ○ + 4 + ○ + ○ = 13이므로 ○ × 3 = 9, ○ = 3입니다.") +
      p("따라서 색칠한 삼각형의 한 변은 □ = 3 + 4 = 7(cm)입니다."));
  }
  {
    const BLp = [363.7, 745.8], P1 = [385.5, 710.8], Ap1 = [405.8, 675.3], V0 = [426.7, 710.8], Ap2 = [448, 675.3], P2 = [468.3, 710.8], BRp = [489.2, 746.3], b1 = [405.5, 745.8], b2 = [447.2, 745.8];
    const body = shade([BLp, P1, Ap1, V0, Ap2, P2, BRp], "#6e6e6e") + PG([BLp, P1, Ap1, V0, Ap2, P2, BRp], 1.1, "none") +
      S([sg(P1, V0), sg(V0, P2), sg(P1, b1), sg(b1, V0), sg(V0, b2), sg(b2, P2), sg(BLp, BRp)], 1.1);
    add(113, 72, "정삼각형 7개로 만든 도형의 둘레 구하기",
      p("다음 도형은 세 변의 길이의 합이 24cm인 정삼각형 7개를 겹치지 않게 이어 붙여서 만든 것입니다. 이 도형의 둘레는 몇 cm인가요?") + fig(356, 668, 498, 752, body, "정삼각형 7개를 이어 붙여 만든 산 두 개 모양의 도형", 2.4),
      "72cm",
      p("정삼각형의 한 변의 길이는 24 ÷ 3 = 8(cm)입니다.") +
      p("도형의 둘레는 아래쪽 변 3개, 왼쪽 산의 왼쪽 변 2개, 두 산 사이에 움푹 들어간 변 2개, 오른쪽 산의 오른쪽 변 2개로 이루어져 있습니다.") +
      p("둘레는 정삼각형의 한 변 3 + 2 + 2 + 2 = 9(개)의 길이의 합이므로 8 × 9 = 72(cm)입니다."));
  }

  // =====================================================================
  // PDF 114쪽 (인쇄 125쪽) 확인학습 73~80 — 이등변삼각형의 활용
  // =====================================================================
  {
    const TL = [222.1, 94.3], TR = [289.4, 94.3], BL = [222.1, 162.1], BR = [289.4, 162.1], Ap = [271.9, 64.5], Q = [255, 94.3], E = [222.6, 149.9];
    const X = isect(TL, BR, Q, E);
    const dot = ' stroke-dasharray="1.2 2.2"';
    const body = S([sg(TL, TR), sg(TR, BR), sg(BR, BL), sg(BL, TL), sg(Ap, Q), sg(Ap, TR)], 1.2) + S([sg(TL, BR), sg(Q, E)], 1.0, dot) +
      AM(X, E, BR, "", { r: 6 }) + V(X, 0, 12, "ㄱ");
    add(114, 73, "정사각형과 정삼각형을 붙여 놓은 그림에서 각 ㄱ의 크기 구하기",
      p("오른쪽 그림은 정사각형과 정삼각형을 붙여 놓은 것입니다. 점선은 정삼각형의 한 변을 연장한 선과 정사각형의 마주 보는 꼭짓점을 연결한 선분일 때, 각 ㄱ은 몇 도인가요?") + fig(214, 60, 296, 168, body, "정사각형의 윗변 위에 정삼각형이 붙어 있고, 정삼각형의 한 변을 연장한 점선과 정사각형의 대각선이 만나는 곳에 각 ㄱ이 표시된 그림", 2.6),
      "75°",
      p("풀이 기준: 정사각형의 왼쪽 위 꼭짓점을 점 ㅅ, 정삼각형의 왼쪽 변을 연장한 선이 정사각형의 윗변과 만나는 점을 점 ㅇ, 두 점선이 만나는 점을 점 ㅈ이라 합니다. 각 ㄱ은 각 ㅅㅈㅇ과 맞꼭지각입니다.") +
      p("점선이 정사각형의 꼭짓점 ㅅ에서 마주 보는 꼭짓점으로 이어지므로 정사각형의 한 각 90°를 반으로 나눈 45°가 각 ㅇㅅㅈ입니다.") +
      p("정삼각형의 한 각은 60°이므로 맞꼭지각인 각 ㅅㅇㅈ은 60°입니다.") +
      p("삼각형 ㅅㅇㅈ에서 각 ㅅㅈㅇ = 180° − 45° − 60° = 75°이고, 각 ㄱ은 이 각과 맞꼭지각이므로 75°입니다."));
  }
  {
    const Lc = [169.8, 332.8], Mc = [174.4, 361.9], Bc = [197.1, 343.1], r = 29.2;
    const Gp = [Lc[0] + Bc[0] - Mc[0], Lc[1] + Bc[1] - Mc[1]], N = [Lc[0] + Mc[0] - Bc[0], Lc[1] + Mc[1] - Bc[1]], Dd = [Mc[0] + Bc[0] - Lc[0], Mc[1] + Bc[1] - Lc[1]];
    const cir = c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke-width="1.1"/>`;
    const body = cir(Lc) + cir(Mc) + cir(Bc) + S([sg(Gp, N), sg(N, Dd), sg(Dd, Gp)], 1.3) +
      V(Gp, 4, -6, "ㄱ") + V(N, -6, 2, "ㄴ") + V(Dd, 4, 7, "ㄷ") + V(Lc, -5, -3, "ㄹ") + V(Mc, 0, 9, "ㅁ") + V(Bc, 6, 0, "ㅂ");
    add(114, 74, "서로의 중심을 지나는 같은 원 3개로 반지름 구하기",
      p("크기가 같은 원 3개를 서로의 원의 중심을 지나도록 겹쳐서 삼각형 ㄱㄴㄷ을 그렸습니다. 삼각형 ㄱㄴㄷ의 세 변의 길이의 합이 36cm일 때 한 원의 반지름은 몇 cm인지 구하세요. (단, 점 ㄹ, 점 ㅁ, 점 ㅂ은 원의 중심입니다.)") + fig(136, 300, 232, 396, body, "크기가 같은 원 세 개가 서로의 중심을 지나도록 겹쳐 있고, 세 원의 바깥쪽 교점 ㄱ, ㄴ, ㄷ을 이은 삼각형 ㄱㄴㄷ", 2.5),
      "6cm",
      p("풀이 기준: 변 ㄱㄴ은 점 ㄹ을, 변 ㄴㄷ은 점 ㅁ을, 변 ㄷㄱ은 점 ㅂ을 지나고, 각 변의 양 끝은 그 점을 중심으로 하는 원 위에 있습니다.") +
      p("변 ㄱㄴ은 점 ㄹ을 중심으로 하는 원의 지름이므로 변 ㄱㄴ = 반지름 × 2입니다. 같은 방법으로 변 ㄴㄷ과 변 ㄷㄱ도 반지름의 2배입니다.") +
      p("삼각형 ㄱㄴㄷ의 세 변의 길이의 합이 36cm이므로 반지름 × 6 = 36(cm)이고, 반지름은 36 ÷ 6 = 6(cm)입니다."));
  }
  {
    const tL = [131.9, 501.4], N1 = [167.4, 523.1], P = [131.9, 544], Q = [152.1, 582.1], M = [188.3, 561.4], N2 = [209, 523.1], tR = [245.4, 501.4], S4 = [245.4, 545], R = [223.6, 582.4];
    const gr = "#bdbdbd", dk = "#4a4a4a";
    const body = shade([tL, N1, P], gr) + shade([N1, N2, M], gr) + shade([N2, tR, S4], gr) + shade([P, N1, M, Q], dk) + shade([N2, M, R, S4], dk) +
      S([sg(tL, N1), sg(N1, N2), sg(N2, tR), sg(tR, S4), sg(S4, R), sg(R, M), sg(M, Q), sg(Q, P), sg(P, tL), sg(N1, P), sg(N1, M), sg(N2, M), sg(N2, S4)], 1.2);
    add(114, 75, "정삼각형과 정사각형 색종이를 이어 붙인 도형의 둘레로 정삼각형의 세 변의 길이의 합 구하기",
      p("다음은 크기가 각각 같은 정삼각형 모양의 색종이와 정사각형 모양 색종이를 겹치지 않게 이어 붙여서 만든 도형입니다. 이 도형의 둘레가 54cm일 때, 정삼각형 모양 색종이의 세 변의 길이의 합을 구하세요.") + fig(126, 496, 252, 588, body, "정삼각형 모양 색종이 3장과 정사각형 모양 색종이 2장을 겹치지 않게 이어 붙인 나비 모양 도형", 2.4),
      "18cm",
      p("풀이 기준: 정삼각형 색종이와 정사각형 색종이의 한 변의 길이는 모두 같습니다.") +
      p("도형의 둘레는 정삼각형의 변 4개와 정사각형의 변 5개, 모두 9개의 같은 길이의 변으로 이루어져 있습니다.") +
      p("한 변의 길이는 54 ÷ 9 = 6(cm)이므로 정삼각형 모양 색종이의 세 변의 길이의 합은 6 × 3 = 18(cm)입니다."));
  }
  {
    const ap1 = [125, 701.7], bl1 = [98.7, 750], br1 = [152, 750], m1 = [112.2, 726.3], m2 = [138.7, 726.3], b1m = [125.3, 750];
    const ux = 26.2, base = i => [171.2 + ux * i, 750], mid = j => [184.3 + ux * j, 726.6], top = j => [197.4 + ux * j, 703];
    const segs = [sg(ap1, bl1), sg(ap1, br1), sg(bl1, br1), sg(m1, m2), sg(m1, b1m), sg(m2, b1m)];
    for (let j = 0; j < 4; j++) { segs.push(sg(base(j), mid(j))); segs.push(sg(mid(j), base(j + 1))); }
    for (let j = 0; j < 3; j++) { segs.push(sg(mid(j), top(j))); segs.push(sg(top(j), mid(j + 1))); }
    segs.push(sg(base(0), base(4)));
    for (let j = 0; j < 3; j++) segs.push(sg(mid(j), mid(j + 1)));
    const body = S(segs, 1.2);
    add(114, 76, "정삼각형 4개로 만든 도형의 둘레를 이용해 정삼각형 10개로 만든 도형의 둘레 구하기",
      p("다음은 크기가 같은 정삼각형 4개와 10개를 각각 겹치지 않게 이어 붙여서 만든 도형입니다. 정삼각형 4개를 이어 붙인 도형의 둘레가 24cm일 때, 정삼각형 10개를 이어 붙인 도형의 둘레를 구하세요.") + fig(92, 696, 282, 756, body, "작은 정삼각형 4개를 이어 붙인 큰 정삼각형과, 작은 정삼각형 10개를 이어 붙인 산 세 개 모양의 도형", 2.4),
      "48cm",
      p("정삼각형 4개를 이어 붙인 도형은 한 변이 정삼각형의 변 2개로 이루어진 큰 정삼각형이므로 둘레는 정삼각형의 변 6개의 길이의 합입니다.") +
      p("정삼각형의 한 변의 길이는 24 ÷ 6 = 4(cm)입니다.") +
      p("정삼각형 10개를 이어 붙인 도형의 둘레는 아래쪽 변 4개와 위쪽의 변 8개로 모두 12개의 변으로 이루어져 있습니다.") +
      p("따라서 둘레는 4 × 12 = 48(cm)입니다."));
  }
  {
    const Ga = [450.3, 140.4], Na = [427.1, 212.1], Da = [473.1, 212.1], Ra = [377.9, 155.7], Ma = isect(Ga, Na, Ra, Da);
    const body = S([sg(Ga, Ra), sg(Ra, Na), sg(Ra, Da), sg(Ga, Na), sg(Ga, Da), sg(Na, Da)], 1.1) + AM(Na, Da, Ga, "72°", { r: 8, labelAt: [440, 205], leader: false }) +
      V(Ga, 1, -5, "가") + V(Ra, -7, 0, "라") + V(Ma, 7, -2, "마") + V(Na, -2, 9, "나") + V(Da, 5, 5, "다");
    add(114, 77, "정삼각형과 이등변삼각형이 만나는 도형에서 각 가마다의 크기 구하기",
      p("다음 그림에서 삼각형 가나라는 정삼각형이고 두 변 가나와 가다의 길이는 같습니다. 이때, 각 가마다는 몇 도인가요?") + fig(368, 132, 484, 224, body, "삼각형 가나라가 정삼각형이고, 점 가에서 나와 다로 선분을 그은 그림. 각 가나다는 72°", 2.5),
      "102°",
      p("풀이 기준: 점 마는 선분 가나와 선분 라다가 만나는 점입니다.") +
      p("삼각형 가나다는 변 가나와 변 가다의 길이가 같은 이등변삼각형이므로 각 가다나 = 각 가나다 = 72°이고, 각 나가다 = 180° − 72° × 2 = 36°입니다.") +
      p("삼각형 가나라는 정삼각형이므로 각 라가나 = 60°이고, 변 라가 = 변 가나 = 변 가다입니다. 각 라가다 = 60° + 36° = 96°이고, 삼각형 가라다는 변 가라와 변 가다가 같은 이등변삼각형이므로 각 가다라 = (180° − 96°) ÷ 2 = 42°입니다.") +
      p("삼각형 가마다에서 각 마가다 = 36°, 각 가다마 = 42°이므로 각 가마다 = 180° − 36° − 42° = 102°입니다."));
  }
  {
    const TL = [393.6, 318.6], TR = [473.6, 318.6], BL = [393.6, 398.3], BR = [473.6, 398.3];
    const nt = [433.6, 350.6], nb = [433.6, 366.3], nl = [425.6, 358.5], nr = [441.6, 358.5];
    const dN = (a, b) => dirTo(a, b);
    const reflex = K.angleMark({ v: nl, from: dN(nl, BL), to: dN(nl, TL), label: "", font: 8.5, r: 6.5, leader: false });
    const body = S([sg(TL, TR), sg(TR, BR), sg(BR, BL), sg(BL, TL), sg(TL, nt), sg(nt, TR), sg(BL, nb), sg(nb, BR), sg(TL, nl), sg(nl, BL), sg(TR, nr), sg(nr, BR)], 1.2) +
      AM(TL, BL, nl, "", { r: 8 }) + reflex + DA("M396.3 326.1L389 331.3") + `<circle cx="384.3" cy="334" r="4.6" fill="#fff" stroke-width="0.8"/>` + T(384.3, 334, "㉠", 6.5) +
      T(433, 382.5, "258°", 9) + DA("M427 360Q431 369 432 376");
    add(114, 78, "정사각형 안에 똑같은 이등변삼각형 4개를 그린 그림에서 ㉠의 크기 구하기",
      p("다음은 정사각형 안에 똑같은 이등변삼각형 4개를 그린 것입니다. ㉠을 구하세요.") + fig(376, 312, 480, 404, body, "정사각형의 네 변을 밑변으로 하는 똑같은 이등변삼각형 4개를 그린 그림. 가운데 오목한 곳의 각이 258°이고 ㉠은 왼쪽 위 꼭짓점의 각", 2.5),
      "39°",
      p("풀이 기준: 258°는 왼쪽 이등변삼각형의 꼭지각 바깥쪽 각이고, ㉠은 정사각형의 왼쪽 변을 밑변으로 하는 이 이등변삼각형의 한 밑각입니다.") +
      p("이등변삼각형의 꼭지각 = 360° − 258° = 102°입니다.") +
      p("㉠ = (180° − 102°) ÷ 2 = 39°입니다."));
  }
  {
    const Gp = [354.7, 491.7], Rr = [441.7, 491.7], N = [354.7, 544.7], Dd = [485, 545], Pp = [398, 544.7];
    const body = S([sg(Gp, Rr), sg(Gp, N), sg(N, Dd), sg(Gp, Pp), sg(Pp, Rr), sg(Rr, Dd)], 1.1) + RM(Gp, 0, 270, 5) + RM(N, 90, 0, 5) +
      mark(Gp, Pp, 2) + mark(Pp, Rr, 2) + mark(Rr, Dd, 2) + AM(Pp, Gp, Rr, "80°", { r: 9, labelAt: [398.3, 531], leader: false }) +
      AM(Rr, Pp, Dd, "", { r: 8 }) + `<circle cx="440.8" cy="507.5" r="5" fill="#fff" stroke-width="0.8"/>` + T(440.8, 507.5, "가", 6.5) +
      V(Gp, -5, -2, "ㄱ") + V(Rr, 5, -4, "ㄹ") + V(N, -5, 5, "ㄴ") + V(Dd, 6, 3, "ㄷ");
    add(114, 79, "길이가 같은 세 선분이 꺾인 도형에서 각 가의 크기 구하기",
      p("다음 도형을 보고 각 가의 크기를 구하세요.") + fig(342, 484, 500, 556, body, "각 ㄴ과 각 ㄱ이 직각인 사각형 안에 길이가 같은 세 선분이 꺾이며 이어진 그림. 아래쪽 꺾인 점의 각이 80°이고 ㉮는 점 ㄹ의 오른쪽 각", 2.5),
      "80°",
      p("풀이 기준: 표시된 세 선분의 길이는 모두 같고, 각 ㄴㄱㄹ과 각 ㄱㄴㄷ은 직각이며, 아래쪽 꺾인 점을 점 ㅅ이라 합니다. 가는 각 ㅅㄹㄷ입니다.") +
      p("삼각형 ㄱㅅㄹ은 변 ㅅㄱ과 변 ㅅㄹ이 같은 이등변삼각형이고 꼭지각이 80°이므로 각 ㅅㄱㄹ = (180° − 80°) ÷ 2 = 50°입니다.") +
      p("각 ㄴㄱㅅ = 90° − 50° = 40°이므로 삼각형 ㄱㄴㅅ에서 각 ㄱㅅㄴ = 180° − 90° − 40° = 50°입니다.") +
      p("일직선의 각 180° = 50° + 80° + 각 ㄹㅅㄷ이므로 각 ㄹㅅㄷ = 50°입니다.") +
      p("삼각형 ㅅㄹㄷ은 변 ㄹㅅ과 변 ㄹㄷ이 같은 이등변삼각형이므로 각 ㄹㄷㅅ = 50°이고, 가 = 180° − 50° × 2 = 80°입니다."));
  }
  {
    const N = [365.8, 698.3], Gp = [422.8, 665.8], Dd = [430, 698.8], Mm = [506.7, 666.7], Rr = [470.3, 699.1], Bb = [520, 700];
    const body = S([sg(N, Gp), sg(Gp, Dd), sg(N, Bb), sg(Gp, Mm), sg(Mm, Rr)], 1.1) +
      AM(N, Dd, Gp, "30°", { r: 12, labelAt: [393.3, 692.5], leader: false }) + AM(Gp, Mm, Dd, "75°", { r: 8, labelAt: [440, 677], leader: false }) +
      AM(Mm, Gp, Rr, "40°", { r: 8, labelAt: [490, 676], leader: false }) + AM(Rr, Mm, Bb, "", { r: 8 }) +
      V(Gp, -2, -5, "ㄱ") + V(Mm, 7, -1, "ㅁ") + V(N, -5, 3, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 0, 8, "ㄹ") + V(Bb, 5, 7, "ㅂ");
    add(114, 80, "이등변삼각형이 포함된 도형에서 각 ㅁㄹㅂ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ은 이등변삼각형입니다. 각 ㅁㄹㅂ의 크기를 구하세요.") + fig(356, 658, 526, 712, body, "삼각형 ㄱㄴㄷ과 위쪽의 선분 ㄱㅁ, 선분 ㅁㄹ을 그은 그림. 각 ㄴ은 30°, 각 ㅁㄱㄷ은 75°, 각 ㄱㅁㄹ은 40°", 2.5),
      "40°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ에서 각 ㄴ이 꼭지각이어서 변 ㄴㄱ = 변 ㄴㄷ입니다.") +
      p("각 ㄴㄱㄷ = 각 ㄴㄷㄱ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("각 ㅁㄱㄷ = 75° = 각 ㄱㄷㄴ으로 엇각이 같으므로 선분 ㄱㅁ과 직선 ㄴㅂ은 평행합니다.") +
      p("평행한 두 직선에서 엇각의 크기는 같으므로 각 ㅁㄹㅂ = 각 ㄱㅁㄹ = 40°입니다."));
  }

  // =====================================================================
  // PDF 115쪽 (인쇄 126쪽) 확인학습 81~88
  // =====================================================================
  {
    const Gp = [162.5, 129.9], N = [113.1, 185.5], Dd = [211.9, 185.5], Rr = [138.1, 157.8], Bb = [187.3, 157.6], Mm = [162.5, 185.4], Oo = [190.9, 185.5], Zz = [199.4, 171.3], T0 = [178.8, 168];
    const body = shade([N, Rr, Mm], "#c4c4c4") + shade([Mm, T0, Oo], "#d6d6d6") + shade([Bb, Zz, T0], "#d6d6d6") + shade([Rr, Bb, T0, Mm], "#5e5e5e") + shade([T0, Oo, Zz], "#5e5e5e") +
      S([sg(N, Rr), sg(Rr, Bb), sg(Bb, Zz), sg(N, Oo), sg(Rr, Mm), sg(Mm, Bb), sg(T0, Oo), sg(T0, Zz), sg(Zz, Oo)], 1.1) + DS([sg(Rr, Gp), sg(Gp, Bb), sg(Zz, Dd), sg(Oo, Dd)]) +
      AM(Mm, Rr, Bb, "", { r: 7 }) + AM(Oo, Mm, T0, "", { r: 6.5 }) + T(176.3, 181.9, "60°", 8) +
      AM(Oo, T0, Zz, "", { r: 6 }) + `<path d="M191.2 178.5Q192 189 198.2 191.6" fill="none" stroke-width="0.8"/>` + T(203, 196, "70°", 8) +
      V(Gp, 0, -4, "ㄱ") + V(Rr, -7, -3, "ㄹ") + V(Bb, 5, -3, "ㅂ") + V(Zz, 6, -2, "ㅈ") + V(T0, -4, -2, "ㅅ") + V(N, -4, 6, "ㄴ") + V(Mm, 0, 7, "ㅁ") + V(Oo, -1, 7, "ㅇ") + V(Dd, 5, 6, "ㄷ");
    add(115, 81, "이등변삼각형 모양 종이를 두 번 접은 그림에서 각 ㄹㅁㅂ의 크기 구하기",
      p("다음 그림과 같이 이등변삼각형 모양의 종이를 2번 접었습니다. 각 ㄹㅁㅂ의 크기를 구하세요.") + fig(104, 122, 222, 204, body, "이등변삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ을 접어 밑변의 점 ㅁ에 닿게 하고, 오른쪽 꼭짓점 ㄷ도 접은 그림. 접힌 부분에 60°와 70°가 표시됨", 2.5),
      "80°",
      p("풀이 기준: 점 ㅅ은 꼭짓점 ㄷ을 접어 닿은 점이고, 60°는 각 ㅁㅇㅅ입니다. 70°는 접는 선 ㅇㅈ이 이루는 각 ㅇㅈㄷ(접기 전 각)으로 읽습니다. 접힌 부분은 접기 전과 모양과 크기가 같습니다.") +
      p("점 ㅇ에서 일직선의 각 180° = 60° + (각 ㅈㅇㄷ) × 2이므로 각 ㅈㅇㄷ = 60°입니다.") +
      p("삼각형 ㅇㅈㄷ에서 각 ㄷ = 180° − 60° − 70° = 50°입니다.") +
      p("삼각형 ㄱㄴㄷ은 이등변삼각형이므로 각 ㄴ = 각 ㄷ = 50°이고, 각 ㄱ = 180° − 50° × 2 = 80°입니다.") +
      p("꼭짓점 ㄱ을 접어 점 ㅁ에 닿게 했으므로 각 ㄹㅁㅂ = 각 ㄹㄱㅂ = 80°입니다."));
  }
  {
    const Gp = [216.4, 300.1], N = [106.4, 361.6], Dd = [216.4, 361.6], Rr = [180, 361.6];
    const body = S([sg(N, Gp), sg(Gp, Dd), sg(N, Dd), sg(Gp, Rr)], 1.1) + RM(Dd, 90, 180, 5) + AM(Gp, N, Rr, "30°", { r: 11, labelAt: [208, 313], leader: false }) + AM(Rr, Gp, Dd, "60°", { r: 9, labelAt: [191, 351], leader: false }) +
      DA("M181 364Q198 371 215.5 364") + T(198.6, 369.5, "6cm", 8) + V(Gp, 3, -5, "ㄱ") + V(N, -5, 3, "ㄴ") + V(Dd, 5, 1, "ㄷ") + V(Rr, -3, 5, "ㄹ");
    add(115, 82, "30°와 60°가 있는 직각삼각형을 이용해 변 ㄴㄷ의 길이 구하기",
      p("다음 그림과 같은 삼각형 ㄱㄴㄷ에서 변 ㄴㄷ의 길이를 구하세요.") + fig(94, 292, 230, 378, body, "각 ㄷ이 직각인 삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위에 점 ㄹ이 있고 선분 ㄱㄹ을 그은 그림. 각 ㄴㄱㄹ은 30°, 각 ㄱㄹㄷ은 60°, 변 ㄹㄷ은 6cm", 2.5),
      "18cm",
      p("풀이 기준: 삼각형 ㄱㄹㄷ에서 각 ㄱㄷㄹ은 직각입니다.") +
      p("삼각형 ㄱㄹㄷ에서 각 ㄹㄱㄷ = 180° − 90° − 60° = 30°입니다. 삼각형 ㄱㄹㄷ을 변 ㄱㄷ을 따라 뒤집어 붙이면 세 각이 모두 60°인 정삼각형이 되므로 변 ㄱㄹ = 6 × 2 = 12(cm)입니다.") +
      p("각 ㄱㄹㄴ = 180° − 60° = 120°이므로 삼각형 ㄱㄴㄹ에서 각 ㄱㄴㄹ = 180° − 120° − 30° = 30°입니다. 각 ㄹㄱㄴ = 각 ㄹㄴㄱ = 30°이므로 변 ㄹㄴ = 변 ㄹㄱ = 12cm입니다.") +
      p("따라서 변 ㄴㄷ = 12 + 6 = 18(cm)입니다."));
  }
  {
    const Gp = [235.6, 457.3], N = [203.1, 512.5], Rr = [269.8, 512.5], Dd = [236, 540.6];
    const body = S([sg(Gp, N), sg(Gp, Rr), sg(N, Rr), sg(N, Dd), sg(Dd, Rr)], 1.1) + DA("M234.5 456.5Q196 468 202 510") + DA("M236.7 456.5Q276 468 270.5 510") +
      T(193, 483, "15cm", 8) + T(281, 483, "15cm", 8) + V(Gp, 2, -5, "ㄱ") + V(N, -7, 2, "ㄴ") + V(Rr, 8, 2, "ㄹ") + V(Dd, 0, 8, "ㄷ");
    add(115, 83, "이등변삼각형과 정삼각형을 붙여 만든 사각형의 둘레로 변 ㄷㄹ의 길이 구하기",
      p("오른쪽 도형은 이등변삼각형과 정삼각형을 겹쳐지지 않게 붙여서 만든 사각형입니다. 이 사각형의 네 변의 길이의 합이 50cm라면 변 ㄷㄹ의 길이는 얼마인가요?") + fig(176, 450, 292, 548, body, "변 ㄱㄴ과 변 ㄱㄹ이 15cm인 이등변삼각형 ㄱㄴㄹ과 정삼각형 ㄴㄷㄹ을 변 ㄴㄹ에서 붙여 만든 사각형 ㄱㄴㄷㄹ", 2.5),
      "10cm",
      p("풀이 기준: 이등변삼각형은 삼각형 ㄱㄴㄹ(변 ㄱㄴ = 변 ㄱㄹ = 15cm), 정삼각형은 삼각형 ㄴㄷㄹ이고, 사각형의 네 변은 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄷㄹ, 변 ㄹㄱ입니다.") +
      p("변 ㄱㄴ과 변 ㄱㄹ의 길이의 합은 15 + 15 = 30(cm)이므로 변 ㄴㄷ과 변 ㄷㄹ의 길이의 합은 50 − 30 = 20(cm)입니다.") +
      p("정삼각형이므로 변 ㄴㄷ = 변 ㄷㄹ이고, 변 ㄷㄹ = 20 ÷ 2 = 10(cm)입니다."));
  }
  {
    const Gp = [103.1, 677.6], Mm = [172.1, 677.6], N = [103.1, 734], Dd = [162.1, 734], Rr = [217.4, 713.9], Bb = [217.1, 733.3];
    const body = S([sg(Gp, Mm), sg(Gp, N), sg(Gp, Dd), sg(Mm, Dd), sg(Mm, Rr), sg(Rr, Dd), sg(N, Bb)], 1.1) + RM(N, 90, 0, 5) +
      mark(Gp, N, 2) + mark(N, Dd, 2) + mark(Mm, Dd, 1) + mark(Mm, Rr, 1) + mark(Rr, Dd, 1) +
      AM(Gp, Mm, Dd, "", { r: 8 }) + AM(Mm, Gp, Dd, "80°", { r: 7, labelAt: [153, 687], leader: false }) + AM(Dd, Rr, Bb, "20°", { r: 9, labelAt: [190, 742], leader: true }) +
      V(Gp, 0, -5, "ㄱ") + V(Mm, 2, -5, "ㅁ") + V(N, -4, 6, "ㄴ") + V(Dd, -1, 6, "ㄷ") + V(Rr, 6, -1, "ㄹ") + V(Bb, 4, 5, "ㅂ");
    add(115, 84, "직각이등변삼각형과 정삼각형이 붙은 도형에서 각 ㄷㄱㅁ의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ은 직각이등변삼각형이고, 삼각형 ㄷㄹㅁ은 정삼각형입니다. 각 ㄷㄱㅁ의 크기를 구하세요.") + fig(94, 664, 232, 752, body, "직각이등변삼각형 ㄱㄴㄷ과 정삼각형 ㄷㄹㅁ이 점 ㄷ에서 만나는 그림. 각 ㄱㅁㄷ은 80°, 각 ㄹㄷㅂ은 20°", 2.5),
      "45°",
      p("풀이 기준: 직각이등변삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같고, 점 ㄴ, ㄷ, ㅂ은 한 직선 위에 있습니다.") +
      p("각 ㄴㄷㄱ = (180° − 90°) ÷ 2 = 45°이고, 정삼각형 ㄷㄹㅁ의 한 각이므로 각 ㅁㄷㄹ = 60°입니다.") +
      p("점 ㄷ에서 일직선의 각 180° = 45° + 각 ㄱㄷㅁ + 60° + 20°이므로 각 ㄱㄷㅁ = 55°입니다.") +
      p("삼각형 ㄱㄷㅁ에서 각 ㄷㄱㅁ = 180° − 80° − 55° = 45°입니다."));
  }
  {
    const Ga = [352.5, 145.8], N = [409.2, 189.2], Dd = [480, 190.8], Rr = [430, 130.3], Mm = [369.2, 189.2], Bb = [429.7, 189.7];
    const Zz = isect(Ga, N, Mm, Rr), Oo = isect(Ga, Dd, Mm, Rr), Ss = isect(Ga, Dd, Rr, Bb);
    const body = S([sg(Ga, N), sg(Ga, Dd), sg(Mm, Rr), sg(Rr, Bb), sg(Mm, Dd)], 1.1) + RM(Bb, 90, 180, 5) +
      AM(N, Ga, Dd, "142°", { r: 8, labelAt: [415, 179.5], leader: false }) + AM(Ss, Rr, Dd, "㉠", { r: 7, labelAt: [439.5, 166.7], circled: true, leader: false }) + AM(Zz, Ga, Rr, "㉡", { r: 7, labelAt: [384.7, 163], circled: true, leader: false }) +
      V(Ga, -5, -1, "ㄱ") + V(Rr, 3, -4, "ㄹ") + V(Mm, -5, 3, "ㅁ") + V(N, 0, 7, "ㄴ") + V(Bb, -1, 7, "ㅂ") + V(Dd, 6, 2, "ㄷ") + V(Ss, -5, -4, "ㅅ") + V(Oo, 8, -1, "ㅇ") + V(Zz, -8, 3, "ㅈ");
    add(115, 85, "이등변삼각형 두 개가 겹친 그림에서 ㉠과 ㉡의 크기의 차 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ은 이등변삼각형입니다. ㉠과 ㉡의 크기의 차를 구하세요.") + fig(342, 124, 496, 204, body, "삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ이 겹친 그림. 각 ㄱㄴㄷ은 142°이고 각 ㄹㅂㅁ은 직각", 2.5),
      "12°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같고(꼭지각 142°), 삼각형 ㄹㅁㅂ은 각 ㄹㅂㅁ이 직각이며 변 ㅂㄹ과 변 ㅂㅁ이 같습니다. ㉠은 각 ㄹㅅㄷ, ㉡은 각 ㄱㅈㄹ입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = (180° − 142°) ÷ 2 = 19°입니다. 삼각형 ㅅㅂㄷ에서 각 ㅂㅅㄷ = 180° − 90° − 19° = 71°이므로 ㉠ = 180° − 71° = 109°입니다.") +
      p("삼각형 ㄹㅁㅂ에서 각 ㄹㅁㅂ = 45°입니다. 각 ㅁㄴㅈ = 180° − 142° = 38°이므로 삼각형 ㅁㄴㅈ에서 각 ㅁㅈㄴ = 180° − 45° − 38° = 97°이고, ㉡은 이 각과 맞꼭지각이므로 97°입니다.") +
      p("따라서 ㉠과 ㉡의 크기의 차는 109° − 97° = 12°입니다."));
  }
  {
    const c = [422.2, 372.7], R = 46.3, pt = a => [c[0] + R * Math.cos(a * Math.PI / 180), c[1] - R * Math.sin(a * Math.PI / 180)];
    const Gp = pt(90), Mm = pt(18), Rr = pt(-54), Dd = pt(-126), N = pt(162);
    const Pp = isect(Gp, Rr, Mm, Dd);
    const body = PG([Gp, Mm, Rr, Dd, N], 1.2, "none") + S([sg(Gp, Dd), sg(Gp, Rr), sg(N, Mm), sg(N, Rr), sg(Dd, Mm)], 1.2) +
      AM(Dd, Gp, Mm, "㉠", { r: 9, labelAt: [406.4, 394.3], circled: true, leader: false }) + AM(Pp, Mm, Rr, "㉡", { r: 7, labelAt: [452.1, 382.1], circled: true, leader: false }) +
      V(Gp, 2, -5, "ㄱ") + V(N, -6, 1, "ㄴ") + V(Mm, 7, -1, "ㅁ") + V(Dd, -5, 7, "ㄷ") + V(Rr, 5, 7, "ㄹ");
    add(115, 86, "정오각형에 대각선을 그어 만든 이등변삼각형에서 ㉠과 ㉡의 크기의 합 구하기",
      p("다음 도형에서 삼각형 ㄱㄴㄷ, 삼각형 ㄴㄷㄹ, 삼각형 ㄷㄹㅁ, 삼각형 ㄹㅁㄱ, 삼각형 ㅁㄱㄴ은 모양과 크기가 같은 이등변삼각형입니다. ㉠과 ㉡의 크기의 합은 몇 도인지 구하세요.") + fig(366, 318, 480, 424, body, "오각형 ㄱㄴㄷㄹㅁ의 모든 대각선을 그은 별 모양 그림. ㉠은 점 ㄷ에서 두 대각선 사이의 각, ㉡은 두 대각선이 만나는 점에서의 각", 2.5),
      "144°",
      p("풀이 기준: 다섯 개의 이등변삼각형이 같으므로 오각형 ㄱㄴㄷㄹㅁ은 변의 길이가 모두 같고 각의 크기도 모두 같은 정오각형입니다. ㉠은 각 ㄱㄷㅁ, ㉡은 대각선 ㄱㄹ과 대각선 ㄷㅁ이 만나는 점에서의 각 가운데 점 ㅁ과 점 ㄹ을 향한 두 선분 사이의 각입니다.") +
      p("정오각형의 한 각은 540° ÷ 5 = 108°이므로 삼각형 ㄱㄴㄷ에서 꼭지각이 108°이고 밑각은 (180° − 108°) ÷ 2 = 36°입니다. 따라서 한 꼭짓점에서 대각선 2개로 나뉜 세 각은 각각 36°이고, ㉠ = 36°입니다.") +
      p("점 ㄷ에서 각 ㅁㄷㄹ = 36°이고 점 ㄹ에서 각 ㄱㄹㄷ = 36° + 36° = 72°입니다. 두 대각선이 만나는 점을 점 ㅅ이라 하면 삼각형 ㄷㅅㄹ에서 각 ㄷㅅㄹ = 180° − 36° − 72° = 72°이므로 ㉡ = 180° − 72° = 108°입니다.") +
      p("따라서 ㉠ + ㉡ = 36° + 108° = 144°입니다."));
  }
  {
    const Gp = [368.8, 512.5], Rr = [433.3, 512.5], N = [368.8, 576.7], Dd = [433.3, 576.7], Mm = [466.2, 521.3], Bb = [498.8, 576.7];
    const body = S([sg(Gp, Rr), sg(Rr, Dd), sg(N, Gp), sg(N, Bb), sg(N, Mm), sg(Mm, Dd), sg(Mm, Bb)], 1.1) + AM(N, Gp, Mm, "", { r: 7 }) +
      V(Gp, -5, -1, "ㄱ") + V(Rr, 6, -1, "ㄹ") + V(Mm, 0, -5, "ㅁ") + V(N, -4, 5, "ㄴ") + V(Dd, 0, 7, "ㄷ") + V(Bb, 6, 3, "ㅂ");
    add(115, 87, "정사각형과 이등변삼각형, 정삼각형이 이어진 도형에서 각 ㄱㄴㅁ의 크기 구하기",
      p("사각형 ㄱㄴㄷㄹ은 정사각형, 삼각형 ㅁㄴㄷ은 이등변삼각형, 삼각형 ㅁㄷㅂ은 정삼각형입니다. 각 ㄱㄴㅁ의 크기는 몇 도인지 구하세요.") + fig(358, 506, 512, 588, body, "정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ을 늘인 직선 위에 점 ㅂ이 있고 정삼각형 ㅁㄷㅂ이 붙은 그림", 2.6),
      "60°",
      p("풀이 기준: 삼각형 ㅁㄴㄷ은 변 ㄷㄴ과 변 ㄷㅁ이 같은 이등변삼각형이고, 점 ㄴ, ㄷ, ㅂ은 한 직선 위에 있습니다.") +
      p("정삼각형 ㅁㄷㅂ의 한 각이 60°이므로 각 ㅁㄷㄴ = 180° − 60° = 120°입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("각 ㄱㄴㅁ = 각 ㄱㄴㄷ − 각 ㅁㄴㄷ = 90° − 30° = 60°입니다."));
  }
  {
    const Gp = [449, 616.9], Rr = [515.9, 616.3], N = [449, 683.3], Dd = [515.9, 682.3], Bb = [486.9, 682.6], Mm = [468.3, 651.1];
    const body = S([sg(Gp, Rr), sg(Rr, Dd), sg(N, Dd), sg(Gp, N), sg(Gp, Bb), sg(N, Mm)], 1.1) +
      V(Gp, -5, -2, "ㄱ") + V(Rr, 5, -1, "ㄹ") + V(Mm, 5, -3, "ㅁ") + V(N, -5, 4, "ㄴ") + V(Bb, 0, 6, "ㅂ") + V(Dd, 5, 3, "ㄷ");
    add(115, 88, "정사각형과 정삼각형이 포함된 도형에서 사각형 ㄱㅂㄷㄹ의 둘레 구하기",
      p("오른쪽 도형에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄱㄴㅁ은 이등변삼각형, 삼각형 ㅁㄴㅂ은 정삼각형입니다. 사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합이 68cm이고, 삼각형 ㄱㄴㅁ의 세 변의 길이의 합이 37cm일 때, 사각형 ㄱㅂㄷㄹ의 네 변의 길이의 합은 몇 cm인가요?") + fig(438, 606, 528, 696, body, "정사각형 ㄱㄴㄷㄹ의 대각선 모양으로 선분 ㄱㅂ을 긋고, 선분 ㄱㅂ 위의 점 ㅁ과 점 ㄴ을 이은 그림", 2.6),
      "61cm",
      p("풀이 기준: 삼각형 ㄱㄴㅁ은 변 ㅁㄱ과 변 ㅁㄴ이 같은 이등변삼각형이고, 점 ㄱ, ㅁ, ㅂ은 한 직선 위에 있으며 점 ㅂ은 변 ㄴㄷ 위에 있습니다.") +
      p("정사각형의 한 변은 68 ÷ 4 = 17(cm)입니다.") +
      p("삼각형 ㄱㄴㅁ의 세 변의 길이의 합이 37cm이므로 변 ㅁㄱ + 변 ㅁㄴ = 37 − 17 = 20(cm)이고, 변 ㅁㄱ = 변 ㅁㄴ이므로 변 ㅁㄴ = 10cm입니다.") +
      p("정삼각형 ㅁㄴㅂ에서 변 ㄴㅂ = 변 ㅁㅂ = 10cm이므로 변 ㄱㅂ = 변 ㄱㅁ + 변 ㅁㅂ = 10 + 10 = 20(cm)이고, 변 ㅂㄷ = 17 − 10 = 7(cm)입니다.") +
      p("사각형 ㄱㅂㄷㄹ의 네 변의 길이의 합은 20 + 7 + 17 + 17 = 61(cm)입니다."));
  }
})(typeof window !== "undefined" ? window : globalThis);
