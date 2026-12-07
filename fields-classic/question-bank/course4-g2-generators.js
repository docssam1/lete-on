// 4과정 G2 「경우의 수와 확률」 교재(N20 신판) 유사문제 생성기. 약속은 3과정·4과정 G1 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 경우의 수·확률 답은 가능한 경우를 모두 늘어놓아(brute force)
// 직접 센 값이고, 길이·넓이 답은 그림을 만든 좌표에서 다시 재어 어긋나면 던진다(tools/check-course4.mjs가 모든 유형을 여러 번 돌려 다시 확인).
// 단원: 1 피타고라스의 정리와 넓이 · 2 경우의 수와 순열 · 3 파스칼 삼각형과 조합 · 4 확률과 기대값
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, YELLOW, P, lerp, dist, meet, gcd, num, areaOf,
  problem, svg, text, line, poly, circle, dot, fitter } from "./course3-kit.js?v=20261129i";

const LIGHT = "#9aa8a0";
const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-6) throw new Error(`c4g2 검산 실패(${what}): ${v} ≠ ${w}`); };
const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i -= 1) { const j = randomInt(0, i), t = r[i]; r[i] = r[j]; r[j] = t; } return r; };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const comb = (n, r) => { if (r < 0 || r > n) return 0; let v = 1; for (let i = 1; i <= r; i += 1) v = v * (n - r + i) / i; return Math.round(v); };
// 분수: 약분해 「a/b」, 정수면 그대로
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
// 근호 간단히: k√m
const radical = (n) => { let k = 1, m = n; for (let f = 2; f * f <= m; f += 1) while (m % (f * f) === 0) { m /= f * f; k *= f; } return m === 1 ? String(k) : `${k === 1 ? "" : k}√${m}`; };
const isSq = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; };
const mid = (a, b) => lerp(a, b, 0.5);
const lab = (p, t, dx = 0, dy = 0, size = 14) => text(p.x + dx, p.y + dy, t, { size, weight: 700 });

// 글자 놓는 자리: 선·점·다른 글자와 떨어진 가장 가까운 자리를 찾는다(prefer = 먼저 볼 방향(도, 그림 좌표), 없으면 가까운 곳 아무 데나)
const angOf = (p, c) => Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI;
// 직각 표시 경로(그림 좌표): 꼭짓점 v, 두 변 방향 a·b
const rightPath = (v, a, b, s = 9) => { const ua = dist(a, v) || 1, ub = dist(b, v) || 1, q1 = P(v.x + (a.x - v.x) / ua * s, v.y + (a.y - v.y) / ua * s), q3 = P(v.x + (b.x - v.x) / ub * s, v.y + (b.y - v.y) / ub * s), q2 = P(q1.x + q3.x - v.x, q1.y + q3.y - v.y); return `<path d="M ${q1.x.toFixed(1)} ${q1.y.toFixed(1)} L ${q2.x.toFixed(1)} ${q2.y.toFixed(1)} L ${q3.x.toFixed(1)} ${q3.y.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="1.5"/>`; };
function placer(W, H) {
  const segs = [], boxes = [], dots = [];
  const rectSeg = (cx, cy, hw, hh, a, b) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2)); let m = 1e9;
    for (let i = 0; i <= n; i += 1) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; const d = Math.hypot(Math.max(Math.abs(x - cx) - hw, 0), Math.max(Math.abs(y - cy) - hh, 0)); if (d < m) m = d; }
    return m;
  };
  const api = {
    seg(a, b) { segs.push([a, b]); return api; },
    poly(ps) { ps.forEach((q, i) => segs.push([q, ps[(i + 1) % ps.length]])); return api; },
    ring(c, r) { const n = 64; for (let i = 0; i < n; i += 1) { const t0 = i / n * 2 * Math.PI, t1 = (i + 1) / n * 2 * Math.PI; segs.push([P(c.x + r * Math.cos(t0), c.y + r * Math.sin(t0)), P(c.x + r * Math.cos(t1), c.y + r * Math.sin(t1))]); } return api; },
    rmark(v, a, b, s = 9) { const ua = dist(a, v) || 1, ub = dist(b, v) || 1, u = P((a.x - v.x) / ua * s, (a.y - v.y) / ua * s), w = P((b.x - v.x) / ub * s, (b.y - v.y) / ub * s); const q1 = P(v.x + u.x, v.y + u.y), q2 = P(v.x + u.x + w.x, v.y + u.y + w.y), q3 = P(v.x + w.x, v.y + w.y); segs.push([q1, q2], [q2, q3]); return api; },
    dot(q, r = 4) { dots.push([q, r]); return api; },
    label(q, t, { prefer = null, size = 14, color = INK, weight = 700, d0 = 9, d1 = 46, clear = 3.5, cone = 181 } = {}) {
      const hw = Math.max(5, String(t).length * size * 0.31), hh = size * 0.55;
      let best = null;
      for (const cl of [clear, clear * 0.6]) {
        for (let d = d0; d <= d1; d += 1.5) for (let k = 0; k < 36; k += 1) {
          const a = k * 10, cx = q.x + d * Math.cos(a * Math.PI / 180), cy = q.y + d * Math.sin(a * Math.PI / 180);
          const dev = prefer === null ? 0 : Math.abs(((a - prefer) % 360 + 540) % 360 - 180);
          if (dev > cone) continue;
          if (cx - hw < 3 || cx + hw > W - 3 || cy - hh < 3 || cy + hh > H - 3) continue;
          if (boxes.some(([bx, by, bw, bh]) => Math.abs(cx - bx) < hw + bw + 2 && Math.abs(cy - by) < hh + bh + 2)) continue;
          if (dots.some(([c, r]) => Math.hypot(Math.max(Math.abs(c.x - cx) - hw, 0), Math.max(Math.abs(c.y - cy) - hh, 0)) < r + 2)) continue;
          if (segs.some(([s1, s2]) => rectSeg(cx, cy, hw, hh, s1, s2) < cl)) continue;
          const score = d + dev * 0.12;
          if (!best || score < best.score) best = { score, cx, cy };
        }
        if (best) break;
      }
      if (!best) best = { cx: q.x, cy: q.y - d0 };
      boxes.push([best.cx, best.cy, hw, hh]);
      return text(best.cx, best.cy, t, { size, weight, color });
    }
  };
  return api;
}
const perms = (arr) => { if (arr.length <= 1) return [arr.slice()]; const out = []; const seen = new Set(); arr.forEach((x, i) => { if (seen.has(x)) return; seen.add(x); const rest = arr.slice(0, i).concat(arr.slice(i + 1)); perms(rest).forEach((p) => out.push([x, ...p])); }); return out; };
const kperms = (arr, k) => { if (k === 0) return [[]]; const out = []; arr.forEach((x, i) => { kperms(arr.slice(0, i).concat(arr.slice(i + 1)), k - 1).forEach((p) => out.push([x, ...p])); }); return out; };

// ════ 1단원 피타고라스의 정리와 넓이 ════
// 1. 직각삼각형의 변·특수각 직각삼각형·정사각형의 대각선
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]];
function c4PythSide({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "tri" : sample(["tri", "square", "equi", "special"]);
  const A = P(62, 150), B = P(62, 36), C = P(252, 150);
  const rt = (a, b, c) => {
    const pl = placer(300, 190).poly([A, B, C]).rmark(A, B, C, 11);
    const hyp = lerp(B, C, 0.5), nrm = Math.atan2(-(C.x - B.x), C.y - B.y) * 180 / Math.PI;
    return svg(300, 190, poly([A, B, C], { fill: SOFT }) + rightPath(A, B, C, 11)
      + pl.label(lerp(A, B, 0.5), a, { prefer: 180, cone: 30 }) + pl.label(lerp(A, C, 0.5), b, { prefer: 90, cone: 30 }) + pl.label(hyp, c, { prefer: nrm, cone: 30 }), "직각삼각형");
  };
  if (kind === "tri") {
    const [a, b, c] = sample(TRIPLES), which = randomInt(0, 2);
    const given = [`${a}`, `${b}`, `${c}`], show = given.map((v, i) => (i === which ? "?" : `${v} cm`));
    const names = ["세로 변", "가로 변", "빗변"], ans = [a, b, c][which];
    guard(a * a + b * b, c * c, "피타고라스");
    const solution = which === 2 ? `빗변의 제곱은 두 직각변의 제곱의 합과 같습니다. ${a}² + ${b}² = ${a * a + b * b}이므로 빗변은 ${c} cm입니다.`
      : `빗변 ${c}의 제곱에서 다른 변의 제곱을 뺍니다. ${c}² − ${which === 0 ? b : a}² = ${c * c} − ${(which === 0 ? b : a) ** 2} = ${ans * ans}이므로 ${ans} cm입니다.`;
    return problem({ prompt: `직각삼각형에서 직각을 낀 두 변의 길이와 빗변의 길이가 그림과 같습니다. ?로 표시한 ${names[which]}의 길이를 구하세요.`, subtype: "pythagoras", html: rt(show[0], show[1], show[2]), answer: `${ans} cm`, solution, family: "pyth-tri" });
  }
  if (kind === "square") {
    const s = randomInt(3, 12);
    return problem({ prompt: `한 변이 ${s} cm인 정사각형 ABCD의 대각선 AC의 길이를 구하세요.`, subtype: "pythagoras", html: "", answer: `${radical(2 * s * s)} cm`, solution: `대각선은 정사각형을 직각이등변삼각형 둘로 나눕니다. AC² = ${s}² + ${s}² = ${2 * s * s}이므로 AC = ${radical(2 * s * s)} cm입니다. (한 변 × √2)`, family: "pyth-square" });
  }
  if (kind === "equi") {
    const k = randomInt(2, 8), s = 2 * k;
    guard(Math.sqrt(s * s - k * k), k * Math.sqrt(3), "정삼각형 높이");
    return problem({ prompt: `한 변이 ${s} cm인 정삼각형의 높이를 구하세요.`, subtype: "pythagoras", html: "", answer: `${radical(3 * k * k)} cm`, solution: `높이는 밑변을 반으로 나눕니다. 직각삼각형의 빗변이 ${s}, 한 변이 ${k}이므로 높이² = ${s}² − ${k}² = ${s * s - k * k}이고 높이는 ${radical(3 * k * k)} cm입니다. (한 변 × √3 ÷ 2)`, family: "pyth-equi-height" });
  }
  const k = randomInt(2, 9), lo = radical(3 * k * k), hy = 2 * k;
  const parts = [["짧은 변", `${k} cm`], ["긴 변", `${lo} cm`], ["빗변", `${hy} cm`]];
  const ask = randomInt(0, 2), givenI = ask === 0 ? 2 : 0;
  return problem({ prompt: `세 각이 30°, 60°, 90°인 직각삼각형에서 ${parts[givenI][0]}이 ${parts[givenI][1]}일 때, ${parts[ask][0]}의 길이를 구하세요.`, subtype: "pythagoras", html: "", answer: parts[ask][1], solution: `30°, 60°, 90° 직각삼각형의 세 변의 비는 짧은 변 : 긴 변 : 빗변 = 1 : √3 : 2입니다. 짧은 변이 ${k}이면 긴 변은 ${lo}, 빗변은 ${hy}이므로 ${parts[ask][0]}은 ${parts[ask][1]}입니다.`, family: "pyth-special" });
}

// 2. 정삼각형의 넓이 · 일직선 위의 두 정삼각형이 만드는 삼각형
function c4EquilateralArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "area" : sample(["area", "side", "dbe"]);
  if (kind === "area") {
    const k = randomInt(2, 9), s = 2 * k;
    return problem({ prompt: `한 변이 ${s} cm인 정삼각형의 넓이는 □√3 cm²입니다. □에 알맞은 수를 구하세요.`, subtype: "equilateral-area", html: "", answer: `${k * k}`, solution: `높이는 ${radical(3 * k * k)} cm입니다. 넓이 = ${s} × ${radical(3 * k * k)} ÷ 2 = ${k * k}√3 cm²입니다. (한 변이 a인 정삼각형의 넓이는 a² × √3 ÷ 4)`, family: "equi-area" });
  }
  if (kind === "side") {
    const k = randomInt(2, 9);
    return problem({ prompt: `넓이가 ${k * k}√3 cm²인 정삼각형의 한 변의 길이를 구하세요.`, subtype: "equilateral-area", html: "", answer: `${2 * k} cm`, solution: `한 변을 a라 하면 a² × √3 ÷ 4 = ${k * k}√3입니다. a² = ${4 * k * k}이므로 a = ${2 * k} cm입니다.`, family: "equi-side" });
  }
  const s = 2 * randomInt(2, 6), t = 2 * randomInt(1, 5);
  const A = P(30, 150), Bp = P(30 + s * 14, 150), Cp = P(30 + (s + t) * 14, 150);
  const D = P(A.x + (Bp.x - A.x) / 2, 150 - (Bp.x - A.x) * Math.sqrt(3) / 2), E = P(Bp.x + (Cp.x - Bp.x) / 2, 150 - (Cp.x - Bp.x) * Math.sqrt(3) / 2);
  const f = fitter([A, Cp, D, E, P(0, 0)], 300, 170, 24), a = f(A), b = f(Bp), c = f(Cp), d = f(D), e = f(E);
  const html = svg(300, 170, poly([a, b, d], { fill: SOFT }) + poly([b, c, e], { fill: SOFT }) + poly([d, b, e], { fill: YELLOW, color: MARK }) + lab(a, "A", -12, 14) + lab(b, "B", 0, 16) + lab(c, "C", 12, 14) + lab(d, "D", -4, -8) + lab(e, "E", 4, -8), "일직선 위의 두 정삼각형");
  const area2 = s * t * Math.sqrt(3) / 4;
  guard(0.5 * s * t * Math.sin(Math.PI / 3), area2, "삼각형 DBE");
  const coef = s * t / 4;
  if (!Number.isInteger(coef)) return c4EquilateralArea({ difficulty });
  return problem({ prompt: `점 A, B, C는 한 직선 위에 있고 AB = ${s} cm, BC = ${t} cm입니다. 삼각형 DAB와 EBC가 정삼각형일 때, 삼각형 DBE의 넓이는 □√3 cm²입니다. □에 알맞은 수를 구하세요.`, subtype: "equilateral-area", html, answer: `${coef}`, solution: `∠ABD = ∠CBE = 60°이므로 ∠DBE = 180° − 60° − 60° = 60°입니다. BD = ${s}, BE = ${t}이므로 넓이 = ${s} × ${t} × sin 60° ÷ 2 = ${s} × ${t} × √3 ÷ 4 = ${coef}√3 cm²입니다.`, family: "equi-dbe" });
}

// 3. 대각선이 직교하는 사각형(AB² + CD² = BC² + DA²) · 직사각형 안의 한 점(PA² + PC² = PB² + PD²)
let orthoCache = null;
const orthoSets = () => {
  if (orthoCache) return orthoCache;
  orthoCache = [];
  for (let p = 1; p <= 12; p += 1) for (let q = 1; q <= 12; q += 1) for (let r = 1; r <= 12; r += 1) for (let s = 1; s <= 12; s += 1) {
    if (isSq(p * p + q * q) && isSq(q * q + r * r) && isSq(r * r + s * s) && new Set([p, q, r, s]).size >= 3) orthoCache.push([p, q, r, s]);
  }
  return orthoCache;
};
let rectCache = null;
const rectSets = () => {
  if (rectCache) return rectCache;
  rectCache = [];
  for (let x = 1; x <= 20; x += 1) for (let y = 1; y <= 20; y += 1) for (let a = 1; a <= 20; a += 1) for (let b = 1; b <= 20; b += 1) {
    if (isSq(x * x + y * y) && isSq(a * a + y * y) && isSq(a * a + b * b)) rectCache.push([x, y, a, b]);
  }
  return rectCache;
};
function c4OrthoQuad({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "quad" : sample(["quad", "rect", "quad", "rect"]);
  if (kind === "quad") {
    const [p, q, r, s] = sample(orthoSets());
    const AB = Math.sqrt(p * p + q * q), BC = Math.sqrt(q * q + r * r), CD = Math.sqrt(r * r + s * s), DA2 = s * s + p * p;
    guard(AB * AB + CD * CD - BC * BC, DA2, "직교 사각형");
    const f = fitter([P(-p, 0), P(0, q), P(r, 0), P(0, -s)], 240, 190, 30), o = f(P(0, 0)), ptA = f(P(-p, 0)), ptB = f(P(0, q)), ptC = f(P(r, 0)), ptD = f(P(0, -s));
    const ms = Math.max(4, Math.min(9, 0.5 * Math.min(dist(o, ptA), dist(o, ptB))));
    const pl = placer(240, 190).poly([ptA, ptB, ptC, ptD]).seg(ptA, ptC).seg(ptB, ptD).rmark(o, ptA, ptB, ms).dot(o, 2);
    const html = svg(240, 190, poly([ptA, ptB, ptC, ptD], { fill: SOFT }) + line(ptA, ptC, { color: GREEN, width: 1.6 }) + line(ptB, ptD, { color: GREEN, width: 1.6 }) + rightPath(o, ptA, ptB, ms)
      + pl.label(o, "O", { prefer: 45 }) + [[ptA, "A"], [ptB, "B"], [ptC, "C"], [ptD, "D"]].map(([v, n]) => pl.label(v, n, { prefer: angOf(v, o), cone: 60 })).join(""), "대각선이 직교하는 사각형");
    return problem({ prompt: `사각형 ABCD의 두 대각선 AC, BD가 점 O에서 수직으로 만납니다. AB = ${AB}, BC = ${BC}, CD = ${CD}일 때, DA²의 값을 구하세요.`, subtype: "orthodiagonal", html, answer: String(DA2), solution: `두 대각선이 수직이면 마주 보는 두 변의 제곱의 합이 서로 같습니다. AB² + CD² = BC² + DA²이므로 DA² = ${AB * AB} + ${CD * CD} − ${BC * BC} = ${DA2}입니다.`, family: "ortho-quad" });
  }
  const [x, y, a, b] = sample(rectSets());
  const PA = Math.sqrt(x * x + y * y), PB = Math.sqrt(a * a + y * y), PC = Math.sqrt(a * a + b * b), PD2 = x * x + b * b;
  guard(PA * PA + PC * PC - PB * PB, PD2, "직사각형 안의 점");
  const w = x + a, h = y + b;
  const f = fitter([P(0, 0), P(w, h)], 260, 190, 30), A = f(P(0, h)), Bp = f(P(w, h)), Cp = f(P(w, 0)), D = f(P(0, 0)), Q = f(P(x, h - y)), cen = f(P(w / 2, h / 2));
  const pl = placer(260, 190).poly([A, Bp, Cp, D]).dot(Q, 3.4); [A, Bp, Cp, D].forEach((v) => pl.seg(Q, v));
  const html = svg(260, 190, poly([A, Bp, Cp, D], { fill: SOFT }) + [A, Bp, Cp, D].map((v) => line(Q, v, { color: GREEN, width: 1.4, dash: "4 3" })).join("") + dot(Q, 3.4, MARK)
    + pl.label(Q, "P", { prefer: angOf(Q, cen) + 180 }) + [[A, "A"], [Bp, "B"], [Cp, "C"], [D, "D"]].map(([v, n]) => pl.label(v, n, { prefer: angOf(v, cen), cone: 60 })).join(""), "직사각형 안의 점");
  return problem({ prompt: `직사각형 ABCD의 내부에 점 P가 있습니다. PA = ${PA}, PB = ${PB}, PC = ${PC}일 때, PD²의 값을 구하세요.`, subtype: "orthodiagonal", html, answer: String(PD2), solution: `직사각형 안의 한 점에서는 PA² + PC² = PB² + PD²입니다. PD² = ${PA * PA} + ${PC * PC} − ${PB * PB} = ${PD2}입니다.`, family: "rect-point" });
}

// 4. 등적변형 — 평행선 사이의 삼각형, 사다리꼴 대각선, 평행사변형 안의 점
function c4EqualArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "para" : sample(["trap", "para", "median", "trap"]);
  if (kind === "trap") {
    for (let t = 0; t < 200; t += 1) {
      const x = randomInt(2, 12), y = randomInt(2, 12);
      if ((x * x) % y !== 0 || x === y) continue;
      const z = x * x / y, total = 2 * x + y + z;
      const A = P(70, 40), D = P(170, 40), Bp = P(30, 150), C = P(220, 150), O = meet(A, C, Bp, D), cen = P(125, 95);
      const pl = placer(260, 190).poly([A, D, C, Bp]).seg(A, C).seg(Bp, D).dot(O, 3);
      const html = svg(260, 190, poly([A, D, C, Bp], { fill: SOFT }) + line(A, C, { color: GREEN, width: 1.6 }) + line(Bp, D, { color: GREEN, width: 1.6 }) + dot(O, 3, MARK)
        + pl.label(O, "O", { prefer: 90 }) + [[A, "A"], [D, "D"], [Bp, "B"], [C, "C"]].map(([v, n]) => pl.label(v, n, { prefer: angOf(v, cen), cone: 60 })).join(""), "사다리꼴과 두 대각선");
      return problem({ prompt: `AD // BC인 사다리꼴 ABCD의 두 대각선이 점 O에서 만납니다. △ABO = ${x} cm², △OBC = ${y} cm²일 때, 사다리꼴 ABCD의 넓이를 구하세요.`, subtype: "equal-area", html, answer: `${total} cm²`, solution: `AD // BC이므로 △ABC = △DBC이고, 공통 부분 △OBC를 빼면 △ABO = △DCO = ${x} cm²입니다. AO : OC = ${x} : ${y}이므로 △AOD : △DOC도 ${x} : ${y}이고 △AOD = ${x} × ${x} ÷ ${y} = ${z} cm²입니다. 넓이의 합 = ${x} + ${x} + ${y} + ${z} = ${total} cm²입니다.`, family: "equal-trapezoid" });
    }
  }
  if (kind === "para") {
    const S = 2 * randomInt(10, 40), a = randomInt(2, S / 2 - 2), which = sample(["cd", "da"]);
    const A = P(60, 40), Bp = P(30, 150), C = P(190, 150), D = P(220, 40), Q = P(120, 100), cen = P(125, 95);
    const pl = placer(260, 190).poly([A, Bp, C, D]).dot(Q, 3.4); [A, Bp, C, D].forEach((v) => pl.seg(Q, v));
    const html = svg(260, 190, poly([A, Bp, C, D], { fill: SOFT }) + [A, Bp, C, D].map((v) => line(Q, v, { color: GREEN, width: 1.4, dash: "4 3" })).join("") + dot(Q, 3.4, MARK)
      + pl.label(Q, "P") + [[A, "A"], [Bp, "B"], [C, "C"], [D, "D"]].map(([v, n]) => pl.label(v, n, { prefer: angOf(v, cen), cone: 60 })).join(""), "평행사변형 안의 점");
    if (which === "cd") return problem({ prompt: `넓이가 ${S} cm²인 평행사변형 ABCD의 내부에 점 P가 있고 △PAB = ${a} cm²입니다. △PCD의 넓이를 구하세요.`, subtype: "equal-area", html, answer: `${S / 2 - a} cm²`, solution: `P를 지나 AB에 평행한 선을 그어 보면 △PAB + △PCD는 평행사변형의 넓이의 반입니다. △PCD = ${S} ÷ 2 − ${a} = ${S / 2 - a} cm²입니다.`, family: "equal-para-opp" });
    const b = randomInt(2, S / 2 - 2);
    return problem({ prompt: `넓이가 ${S} cm²인 평행사변형 ABCD의 내부에 점 P가 있고 △PBC = ${b} cm²입니다. △PDA의 넓이를 구하세요.`, subtype: "equal-area", html, answer: `${S / 2 - b} cm²`, solution: `마주 보는 변을 밑변으로 하는 두 삼각형 △PBC와 △PDA의 합은 평행사변형의 반입니다. △PDA = ${S} ÷ 2 − ${b} = ${S / 2 - b} cm²입니다.`, family: "equal-para-opp" });
  }
  for (let t = 0; t < 200; t += 1) {
    const m = randomInt(1, 4), n = randomInt(1, 4), p = randomInt(1, 4), qq = randomInt(1, 4), g = (m + n) * (p + qq);
    const S = g * randomInt(1, 4);
    const abd = S * m / (m + n), bde = abd * qq / (p + qq);
    const A = P(120, 25), Bp = P(30, 150), C = P(220, 150), Dp = lerp(Bp, C, m / (m + n)), E = lerp(A, Dp, p / (p + qq));
    const cen = P(125, 110), pl = placer(260, 185).poly([A, Bp, C]).seg(A, Dp).seg(Bp, E).dot(E, 3.4).dot(Dp, 2);
    const html = svg(260, 185, poly([A, Bp, C], { fill: SOFT }) + line(A, Dp, { color: GREEN, width: 1.6 }) + line(Bp, E, { color: GREEN, width: 1.6 }) + dot(E, 3.4, MARK)
      + pl.label(E, "E", { prefer: 0 }) + pl.label(Dp, "D", { prefer: 90, cone: 75 }) + [[A, "A"], [Bp, "B"], [C, "C"]].map(([v, n]) => pl.label(v, n, { prefer: angOf(v, cen), cone: 60 })).join(""), "삼각형 안의 선분");
    return problem({ prompt: `넓이가 ${S} cm²인 삼각형 ABC의 변 BC 위의 점 D가 BD : DC = ${m} : ${n}이고, 선분 AD 위의 점 E가 AE : ED = ${p} : ${qq}입니다. △BDE의 넓이를 구하세요.`, subtype: "equal-area", html, answer: `${fr(bde * 1, 1)} cm²`, solution: `높이가 같은 삼각형의 넓이의 비는 밑변의 비와 같습니다. △ABD = ${S} × ${m} ÷ ${m + n} = ${abd} cm²이고, △BDE는 △ABD의 ${qq}/${p + qq}이므로 ${abd} × ${qq} ÷ ${p + qq} = ${bde} cm²입니다.`, family: "equal-ratio" });
  }
  return c4EqualArea({ difficulty: 2 });
}

// 5. 사선식(신발끈) 정리 — 좌표로 넓이 구하기
function c4Shoelace({ difficulty = 2 }) {
  for (let tries = 0; tries < 200; tries += 1) {
    const n = difficulty <= 1 ? 3 : sample([3, 3, 4]);
    const pts = [];
    for (let i = 0; i < n; i += 1) pts.push({ x: randomInt(0, 9), y: randomInt(0, 9) });
    // 볼록·꼬이지 않게: 중심각 순으로 정렬
    const cx = pts.reduce((a, p) => a + p.x, 0) / n, cy = pts.reduce((a, p) => a + p.y, 0) / n;
    pts.sort((p, q) => Math.atan2(p.y - cy, p.x - cx) - Math.atan2(q.y - cy, q.x - cx));
    if (new Set(pts.map((p) => `${p.x},${p.y}`)).size < n) continue;
    const cr = pts.map((p, i) => { const q = pts[(i + 1) % n]; return p.x * q.y - q.x * p.y; });
    const a2 = Math.abs(cr.reduce((s, v) => s + v, 0));
    if (a2 < 8) continue;
    if (pts.some((p0, i) => { const p1 = pts[(i + 1) % n], p2 = pts[(i + 2) % n]; return (p1.x - p0.x) * (p2.y - p0.y) - (p2.x - p0.x) * (p1.y - p0.y) === 0; })) continue;
    guard(areaOf(pts.map((p) => P(p.x, p.y))), a2 / 2, "사선식 넓이");
    const nm = ["A", "B", "C", "D"], W = 270, H = 220, f = fitter([P(0, 0), P(10, 10), ...pts.map((p) => P(p.x, p.y))], W, H, 28);
    const q = pts.map((p) => f(P(p.x, p.y))), o = f(P(0, 0));
    const axes = line(o, f(P(10, 0)), { color: LIGHT, width: 1.4 }) + line(o, f(P(0, 10)), { color: LIGHT, width: 1.4 }) + text(f(P(10.3, 0)).x, f(P(10.3, 0)).y, "x", { size: 13, color: LIGHT }) + text(f(P(0, 10.4)).x, f(P(0, 10.4)).y, "y", { size: 13, color: LIGHT });
    const cc = { x: q.reduce((s, p) => s + p.x, 0) / n, y: q.reduce((s, p) => s + p.y, 0) / n };
    const labels = q.map((p, i) => { const d = dist(p, cc) || 1; return text(p.x + (p.x - cc.x) / d * 24, p.y + (p.y - cc.y) / d * 16, `${nm[i]}(${pts[i].x}, ${pts[i].y})`, { size: 12, weight: 700 }); }).join("");
    const html = svg(W, H, axes + poly(q, { fill: SOFT }) + labels, "좌표평면 위의 도형");
    const rows = pts.map((p, i) => { const r = pts[(i + 1) % n]; return `${p.x}×${r.y} − ${r.x}×${p.y}`; });
    const shape = n === 3 ? "삼각형 ABC" : "사각형 ABCD";
    return problem({ prompt: `좌표평면 위의 ${shape}의 꼭짓점이 ${pts.map((p, i) => `${nm[i]}(${p.x}, ${p.y})`).join(", ")}일 때, 넓이를 구하세요.`, subtype: "shoelace", html, answer: a2 % 2 ? `${a2 / 2}` : `${a2 / 2}`, solution: `사선식으로 꼭짓점을 차례로 이어 곱합니다. (${rows.join(") + (")}) = ${cr.reduce((s, v) => s + v, 0)}이고, 넓이는 그 절댓값의 반이므로 ${a2} ÷ 2 = ${a2 / 2}입니다.`, family: n === 3 ? "shoelace-tri" : "shoelace-quad" });
  }
  throw new Error("c4Shoelace");
}

// ════ 2단원 경우의 수와 순열 ════
// 6. 도로망에서 같은 지점을 한 번만 지나는 길의 수
function c4Routes({ difficulty = 2 }) {
  for (let tries = 0; tries < 200; tries += 1) {
    const n = difficulty <= 1 ? 4 : sample([4, 5, 5]), names = "ABCDE".slice(0, n).split("");
    const pairs = []; for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) pairs.push([i, j]);
    const edges = shuffle(pairs).slice(0, randomInt(n + 1, Math.min(pairs.length, n + 3)));
    const adj = names.map(() => []); edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const paths = []; const dfs = (u, seen, path) => { if (u === n - 1) { paths.push(path.map((i) => names[i]).join("→")); return; } adj[u].forEach((v) => { if (!seen.has(v)) dfs(v, new Set([...seen, v]), [...path, v]); }); };
    dfs(0, new Set([0]), [0]);
    if (paths.length < 3 || paths.length > 12) continue;
    const pos = names.map((_, i) => { const t = (i / (n - 1)) * Math.PI; return P(40 + (i * 180) / (n - 1), 95 + (i % 2 ? -40 : 40) * (i === 0 || i === n - 1 ? 0 : 1)); });
    const html = svg(260, 190, edges.map(([a, b]) => line(pos[a], pos[b], { color: INK, width: 1.8 })).join("") + pos.map((p, i) => circle(p, 12, { color: INK, width: 1.6, fill: "#ffffff" }) + text(p.x - 5, p.y + 5, names[i], { size: 14, weight: 700 })).join(""), "도로망");
    return problem({ prompt: `${n}개의 지점 ${names.join(", ")}를 잇는 도로망이 그림과 같습니다. 같은 지점을 두 번 이상 지나지 않고 A에서 ${names[n - 1]}까지 가는 방법은 모두 몇 가지인가요?`, subtype: "counting", html, answer: `${paths.length}가지`, solution: `빠짐없이 차례로 적어 봅니다. ${paths.join(", ")}로 모두 ${paths.length}가지입니다.`, family: "route-count" });
  }
  throw new Error("c4Routes");
}

// 7. 동전으로 돈을 지불하는 방법의 수 · 지불할 수 있는 금액의 수
function c4CoinPay({ difficulty = 2 }) {
  const [v1, v2, v3] = sample([[100, 50, 10], [10, 5, 1], [500, 100, 50], [50, 10, 5]]);
  const a = randomInt(1, 3), b = randomInt(1, 3), c = randomInt(1, 4);
  const ways = (a + 1) * (b + 1) * (c + 1) - 1;
  const sums = new Set(); for (let i = 0; i <= a; i += 1) for (let j = 0; j <= b; j += 1) for (let k = 0; k <= c; k += 1) if (i + j + k > 0) sums.add(i * v1 + j * v2 + k * v3);
  const ask = difficulty <= 1 ? "ways" : sample(["ways", "amount"]);
  const own = `${v1}원짜리 ${a}개, ${v2}원짜리 ${b}개, ${v3}원짜리 ${c}개`;
  if (ask === "ways") return problem({ prompt: `${own}가 있습니다. 이 동전 중에서 일부를 내어 돈을 지불하는 방법은 모두 몇 가지인가요? (0원을 내는 경우는 뺍니다)`, subtype: "counting", html: "", answer: `${ways}가지`, solution: `${v1}원짜리는 0~${a}개로 ${a + 1}가지, ${v2}원짜리는 ${b + 1}가지, ${v3}원짜리는 ${c + 1}가지입니다. 곱하면 ${(a + 1) * (b + 1) * (c + 1)}가지이고 아무것도 내지 않는 경우 1가지를 빼면 ${ways}가지입니다.`, family: "coin-ways" });
  return problem({ prompt: `${own}가 있습니다. 이 동전을 적당히 섞어서 지불할 수 있는 금액은 모두 몇 가지인가요? (0원은 뺍니다)`, subtype: "counting", html: "", answer: `${sums.size}가지`, solution: `동전을 내는 방법은 ${ways}가지이지만, 서로 다른 방법이 같은 금액이 되기도 합니다. 금액을 작은 것부터 빠짐없이 적어 같은 것을 한 번만 세면 ${sums.size}가지입니다.`, family: "coin-amount" });
}

// 8. 이웃한 구역은 다른 색으로 칠하는 방법의 수
function c4ColorCount({ difficulty = 2 }) {
  const shapes = [
    { name: "일렬로 이어진 네 구역", n: 4, edges: [[0, 1], [1, 2], [2, 3]], pos: [P(30, 90), P(95, 90), P(160, 90), P(225, 90)] },
    { name: "한가운데 구역과 그것을 둘러싼 세 구역", n: 4, edges: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]], pos: [P(130, 90), P(130, 30), P(190, 135), P(70, 135)] },
    { name: "고리 모양으로 이어진 네 구역", n: 4, edges: [[0, 1], [1, 2], [2, 3], [3, 0]], pos: [P(80, 40), P(180, 40), P(180, 140), P(80, 140)] },
    { name: "한가운데 구역과 그것을 둘러싼 네 구역", n: 5, edges: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]], pos: [P(130, 90), P(130, 25), P(200, 90), P(130, 155), P(60, 90)] }
  ];
  const sh = difficulty <= 1 ? shapes[sample([0, 2])] : sample(shapes);
  const k = randomInt(sh.n === 5 ? 4 : 3, 5), nm = "ABCDE".slice(0, sh.n).split("");
  let count = 0; const col = Array(sh.n).fill(0);
  const rec = (i) => { if (i === sh.n) { count += 1; return; } for (let c = 0; c < k; c += 1) { if (sh.edges.every(([a, b]) => !((a === i && b < i && col[b] === c) || (b === i && a < i && col[a] === c)))) { col[i] = c; rec(i + 1); } } };
  rec(0);
  const html = svg(260, 180, sh.edges.map(([a, b]) => line(sh.pos[a], sh.pos[b], { color: INK, width: 1.8 })).join("") + sh.pos.map((p, i) => circle(p, 13, { color: INK, width: 1.6, fill: "#ffffff" }) + text(p.x - 5, p.y + 5, nm[i], { size: 14, weight: 700 })).join(""), "이웃 관계");
  return problem({ prompt: `${sh.name}이 있고, 그림에서 선으로 이어진 두 구역은 서로 이웃합니다. 서로 다른 ${k}가지 색 중에서 골라 칠하는데 이웃한 구역은 다른 색으로 칠합니다. (같은 색을 여러 번 써도 됩니다) 칠하는 방법은 모두 몇 가지인가요?`, subtype: "counting", html, answer: `${count}가지`, solution: `구역 ${nm[0]}부터 차례로 칠하며 이웃한 구역에 쓴 색을 빼고 고를 수 있는 색의 수를 곱합니다. 가능한 방법을 모두 세면 ${count}가지입니다.`, family: "color-count" });
}

// 9. 숫자 카드로 만든 수 — 개수·짝수·몇 번째 수
function c4DigitNumbers({ difficulty = 2 }) {
  const withZero = Math.random() < 0.5, pool = withZero ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 7];
  const k = difficulty <= 1 ? 3 : sample([3, 4]), digits = shuffle(pool).slice(0, k + 1).sort((a, b) => a - b);
  const nums = kperms(digits, k).filter((p) => p[0] !== 0).map((p) => Number(p.join(""))).sort((a, b) => a - b);
  const kind = difficulty <= 1 ? "count" : sample(["count", "even", "rank", "kth", "greater"]);
  const set = digits.join(", ");
  if (kind === "count") return problem({ prompt: `숫자 ${set} 중에서 서로 다른 ${k}개를 골라 ${k}자리 수를 만듭니다. 만들 수 있는 ${k}자리 수는 모두 몇 개인가요?`, subtype: "permutation", html: "", answer: `${nums.length}개`, solution: `${withZero ? "맨 앞자리에는 0이 올 수 없습니다. " : ""}자리마다 고를 수 있는 숫자의 수를 곱해 구하면 ${nums.length}개입니다.`, family: "digits-count" });
  if (kind === "even") { const ev = nums.filter((v) => v % 2 === 0); return problem({ prompt: `숫자 ${set} 중에서 서로 다른 ${k}개를 골라 ${k}자리 수를 만듭니다. 짝수는 모두 몇 개인가요?`, subtype: "permutation", html: "", answer: `${ev.length}개`, solution: `짝수는 일의 자리가 0, 2, 4, 6 중 하나입니다. 일의 자리를 먼저 정하고 나머지 자리를 채워 세면 ${ev.length}개입니다.`, family: "digits-even" }); }
  if (kind === "greater") { const lim = sample(nums.slice(Math.floor(nums.length / 3), Math.floor(nums.length * 2 / 3))), g = nums.filter((v) => v > lim); return problem({ prompt: `숫자 ${set} 중에서 서로 다른 ${k}개를 골라 ${k}자리 수를 만듭니다. ${lim}보다 큰 수는 모두 몇 개인가요?`, subtype: "permutation", html: "", answer: `${g.length}개`, solution: `${k}자리 수 전체는 ${nums.length}개이고 ${lim} 이하의 수는 ${nums.length - g.length}개입니다. 따라서 ${lim}보다 큰 수는 ${g.length}개입니다.`, family: "digits-greater" }); }
  if (kind === "rank") { const t = sample(nums), r = nums.indexOf(t) + 1; return problem({ prompt: `숫자 ${set} 중에서 서로 다른 ${k}개를 골라 ${k}자리 수를 만들어 작은 수부터 차례로 늘어놓습니다. ${t}는 몇 번째 수인가요?`, subtype: "permutation", html: "", answer: `${r}번째`, solution: `앞자리부터 ${t}보다 작은 수가 몇 개인지 셉니다. ${t}보다 작은 수가 ${r - 1}개이므로 ${r}번째입니다.`, family: "digits-rank" }); }
  const r = randomInt(5, Math.min(25, nums.length)), v = nums[r - 1];
  return problem({ prompt: `숫자 ${set} 중에서 서로 다른 ${k}개를 골라 ${k}자리 수를 만들어 작은 수부터 차례로 늘어놓습니다. ${r}번째 수는 무엇인가요?`, subtype: "permutation", html: "", answer: String(v), solution: `맨 앞자리가 같은 수가 몇 개씩인지 세어 ${r}번째가 어디에 들어가는지 찾습니다. 작은 수부터 ${r}번째 수는 ${v}입니다.`, family: "digits-kth" });
}

// 10. 일렬로 세우기·원탁에 앉히기
function c4Arrange({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "adjacent" : sample(["adjacent", "apart", "ends", "round", "roundPair"]);
  const m = randomInt(2, 4), w = randomInt(2, 3), n = m + w;
  const people = [...Array(m).keys()].map((i) => `M${i}`).concat([...Array(w).keys()].map((i) => `W${i}`));
  const all = kperms(people, n);
  if (kind === "adjacent") { const cnt = all.filter((p) => { const idx = p.map((x, i) => (x[0] === "W" ? i : -1)).filter((i) => i >= 0); return idx[idx.length - 1] - idx[0] === w - 1; }).length; return problem({ prompt: `남학생 ${m}명, 여학생 ${w}명을 일렬로 세웁니다. 여학생 ${w}명이 모두 이웃하게 서는 방법은 모두 몇 가지인가요?`, subtype: "arrangement", html: "", answer: `${cnt}가지`, solution: `여학생 ${w}명을 한 묶음으로 보면 (${m} + 1)명을 세우는 방법은 ${fact(m + 1)}가지이고, 묶음 안에서 여학생이 서는 방법이 ${fact(w)}가지입니다. ${fact(m + 1)} × ${fact(w)} = ${cnt}가지입니다.`, family: "arrange-adjacent" }); }
  if (kind === "apart") { const cnt = all.filter((p) => p.every((x, i) => !(x[0] === "W" && i > 0 && p[i - 1][0] === "W"))).length; return problem({ prompt: `남학생 ${m}명, 여학생 ${w}명을 일렬로 세웁니다. 여학생끼리는 서로 이웃하지 않게 서는 방법은 모두 몇 가지인가요?`, subtype: "arrangement", html: "", answer: `${cnt}가지`, solution: `남학생 ${m}명을 먼저 세우면 ${fact(m)}가지이고, 그 사이사이와 양 끝 ${m + 1}곳 중에서 여학생이 설 ${w}곳을 골라 세웁니다. ${fact(m)} × ${m + 1}P${w} = ${cnt}가지입니다.`, family: "arrange-apart" }); }
  if (kind === "ends") { const cnt = all.filter((p) => p[0][0] === "M" && p[n - 1][0] === "M").length; return problem({ prompt: `남학생 ${m}명, 여학생 ${w}명을 일렬로 세웁니다. 양 끝에 모두 남학생이 서는 방법은 모두 몇 가지인가요?`, subtype: "arrangement", html: "", answer: `${cnt}가지`, solution: `양 끝에 설 남학생을 먼저 정하면 ${m}P2 = ${m * (m - 1)}가지이고, 나머지 ${n - 2}명을 가운데에 세우는 방법이 ${fact(n - 2)}가지입니다. ${m * (m - 1)} × ${fact(n - 2)} = ${cnt}가지입니다.`, family: "arrange-ends" }); }
  const t = randomInt(5, 7), seats = [...Array(t).keys()];
  const rot = kperms(seats.slice(1), t - 1).map((p) => [0, ...p]);   // 0번 사람을 0번 자리에 고정
  if (kind === "round") { return problem({ prompt: `${t}명이 원탁에 둘러앉는 방법은 모두 몇 가지인가요? (돌려서 같아지는 것은 같은 방법입니다)`, subtype: "arrangement", html: "", answer: `${rot.length}가지`, solution: `한 사람의 자리를 정해 두고 나머지 ${t - 1}명을 앉히면 됩니다. (${t} − 1)! = ${rot.length}가지입니다.`, family: "arrange-round" }); }
  const cnt = rot.filter((p) => { const pos = p.map((_, person) => p.indexOf(person)); return (pos[1] - pos[0] + t) % t === 1 || (pos[0] - pos[1] + t) % t === 1; }).length;
  return problem({ prompt: `부모님을 포함한 ${t}명이 원탁에 둘러앉을 때, 부모님이 서로 이웃해서 앉는 방법은 모두 몇 가지인가요? (돌려서 같아지는 것은 같은 방법입니다)`, subtype: "arrangement", html: "", answer: `${cnt}가지`, solution: `부모님을 한 묶음으로 보면 (${t} − 1)명이 원탁에 앉는 방법은 ${fact(t - 2)}가지이고, 묶음 안에서 부모님이 앉는 순서가 2가지입니다. ${fact(t - 2)} × 2 = ${cnt}가지입니다.`, family: "arrange-round-pair" });
}

// 11. 숫자 카드로 만든 수들의 합
function c4CardSum({ difficulty = 2 }) {
  const rep = difficulty >= 2 && Math.random() < 0.4;
  if (rep) {
    const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 2).sort((a, b) => a - b), n = 3;
    let sum = 0; for (const a of d) for (const b of d) for (const c of d) sum += a * 100 + b * 10 + c;
    const per = 4, tot = d[0] + d[1];
    return problem({ prompt: `숫자 ${d.join(", ")}를 여러 번 써서 만들 수 있는 세 자리 수를 모두 더하면 얼마인가요? (같은 숫자를 여러 번 써도 됩니다)`, subtype: "digit-sum", html: "", answer: String(sum), solution: `각 자리에는 두 숫자가 모두 ${per}번씩 옵니다. 한 자리에서 숫자의 합은 (${d[0]} + ${d[1]}) × ${per} = ${tot * per}이고, 백·십·일의 자리를 모두 더하면 ${tot * per} × 111 = ${sum}입니다.`, family: "card-sum-repeat" });
  }
  const k = difficulty <= 1 ? 3 : sample([3, 4]), zero = difficulty >= 2 && Math.random() < 0.35;
  const pool = zero ? shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k - 1).concat([0]) : shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k);
  const digits = pool.sort((a, b) => a - b);
  const nums = kperms(digits, k).filter((p) => p[0] !== 0).map((p) => Number(p.join("")));
  const sum = nums.reduce((a, b) => a + b, 0);
  if (!zero) {
    const ds = digits.reduce((a, b) => a + b, 0), ones = "1".repeat(k);
    guard(ds * fact(k - 1) * Number(ones), sum, "카드 합");
    return problem({ prompt: `숫자 카드 ${digits.join(", ")}를 한 번씩만 써서 만들 수 있는 ${k}자리 수를 모두 더하면 얼마인가요?`, subtype: "digit-sum", html: "", answer: String(sum), solution: `각 자리에 어떤 카드든 ${fact(k - 1)}번씩 옵니다. 한 자리의 합은 (${digits.join(" + ")}) × ${fact(k - 1)} = ${ds * fact(k - 1)}이므로 모든 자리를 더하면 ${ds * fact(k - 1)} × ${ones} = ${sum}입니다.`, family: "card-sum" });
  }
  return problem({ prompt: `숫자 카드 ${digits.join(", ")}를 한 번씩만 써서 만들 수 있는 ${k}자리 수를 모두 더하면 얼마인가요? (맨 앞자리에는 0이 올 수 없습니다)`, subtype: "digit-sum", html: "", answer: String(sum), solution: `만들 수 있는 ${k}자리 수는 ${nums.length}개입니다. 맨 앞자리에 0이 올 수 없으니 자리마다 각 카드가 몇 번 나오는지 세어 (카드 × 나온 횟수 × 자리값)을 모두 더하면 ${sum}입니다.`, family: "card-sum-zero" });
}

// ════ 3단원 파스칼 삼각형과 조합 ════
// 12. 같은 것이 있는 순열
function c4MultisetPerm({ difficulty = 2 }) {
  const words = [["A", "A", "B", "B", "C"], ["A", "A", "A", "B", "C"], ["A", "A", "B", "B", "C", "C"], ["1", "1", "1", "4", "4"], ["A", "A", "A", "B", "B", "C"], ["A", "A", "B", "C", "D", "D"]];
  const w = sample(difficulty <= 1 ? words.slice(0, 2) : words);
  const all = perms(w), kind = difficulty <= 1 ? "all" : sample(["all", "order", "apart"]);
  const label = w.join(", ");
  if (kind === "all") return problem({ prompt: `${label}를 모두 한 번씩 써서 일렬로 나열하는 방법은 모두 몇 가지인가요?`, subtype: "multiset-permutation", html: "", answer: `${all.length}가지`, solution: `전체를 모두 다른 것으로 보면 ${w.length}! = ${fact(w.length)}가지이고, 같은 것끼리 바꾼 경우를 같다고 보므로 같은 것의 개수의 팩토리얼로 나눕니다. 모두 ${all.length}가지입니다.`, family: "multiset-all" });
  if (kind === "order") { const a = "A", b = w.find((x) => x !== "A"), cnt = all.filter((p) => p.indexOf(a) < p.indexOf(b) && p.lastIndexOf(a) < p.indexOf(b)).length; return problem({ prompt: `${label}를 모두 한 번씩 써서 일렬로 나열할 때, ${a}가 모두 ${b}보다 앞에 오는 방법은 모두 몇 가지인가요?`, subtype: "multiset-permutation", html: "", answer: `${cnt}가지`, solution: `${a}와 ${b}가 서는 자리만 먼저 정하고 나머지 문자를 채웁니다. 조건에 맞는 경우를 세면 ${cnt}가지입니다.`, family: "multiset-order" }); }
  const cnt = all.filter((p) => p.every((x, i) => !(i > 0 && p[i - 1] === x))).length;
  return problem({ prompt: `${label}를 모두 한 번씩 써서 일렬로 나열할 때, 같은 문자끼리는 이웃하지 않게 나열하는 방법은 모두 몇 가지인가요?`, subtype: "multiset-permutation", html: "", answer: `${cnt}가지`, solution: `같은 문자가 이웃하는 경우를 빼면서 세어 보면 같은 문자끼리 이웃하지 않는 경우는 ${cnt}가지입니다.`, family: "multiset-apart" });
}

// 13. 바둑판 모양 길의 최단 경로
function c4GridPath({ difficulty = 2 }) {
  const w = randomInt(3, 6), h = randomInt(3, 5), kind = difficulty <= 1 ? "plain" : sample(["plain", "via", "block"]);
  const cell = 34, ox = 30, oy = 30, X = (i) => ox + i * cell, Y = (j) => oy + (h - j) * cell;
  const paths = (a, b, blocked) => { const dp = Array.from({ length: w + 1 }, () => Array(h + 1).fill(0)); dp[0][0] = 1; for (let i = 0; i <= w; i += 1) for (let j = 0; j <= h; j += 1) { if (i === 0 && j === 0) continue; if (blocked && blocked(i, j)) { dp[i][j] = 0; continue; } dp[i][j] = (i > 0 ? dp[i - 1][j] : 0) + (j > 0 ? dp[i][j - 1] : 0); } return dp; };
  const grid = (extra = "") => { let g = ""; for (let i = 0; i <= w; i += 1) g += line(P(X(i), Y(0)), P(X(i), Y(h)), { color: LIGHT, width: 1.4 }); for (let j = 0; j <= h; j += 1) g += line(P(X(0), Y(j)), P(X(w), Y(j)), { color: LIGHT, width: 1.4 }); return svg(ox * 2 + w * cell, oy * 2 + h * cell, g + extra + lab(P(X(0), Y(0)), "A", -12, 16) + lab(P(X(w), Y(h)), "B", 6, -8), "바둑판 모양 길"); };
  if (kind === "plain") { const v = comb(w + h, w); guard(paths(0, 0)[w][h], v, "최단 경로"); return problem({ prompt: `가로 ${w}칸, 세로 ${h}칸의 바둑판 모양 길이 있습니다. A에서 B까지 오른쪽이나 위쪽으로만 가는 최단 경로는 모두 몇 가지인가요?`, subtype: "grid-path", html: grid(), answer: `${v}가지`, solution: `오른쪽으로 ${w}번, 위로 ${h}번 가는 순서를 늘어놓는 방법의 수와 같습니다. ${w + h}칸 중 오른쪽으로 갈 ${w}칸을 고르면 ${w + h}C${w} = ${v}가지입니다.`, family: "grid-plain" }); }
  if (kind === "via") { const px = randomInt(1, w - 1), py = randomInt(1, h - 1), v = comb(px + py, px) * comb(w - px + h - py, w - px); return problem({ prompt: `가로 ${w}칸, 세로 ${h}칸의 바둑판 모양 길이 있습니다. A에서 B까지 오른쪽이나 위쪽으로만 가는 최단 경로 중에서 점 P(A에서 오른쪽으로 ${px}칸, 위로 ${py}칸 간 곳)를 지나는 경로는 모두 몇 가지인가요?`, subtype: "grid-path", html: grid(dot(P(X(px), Y(py)), 5, MARK) + lab(P(X(px), Y(py)), "P", 8, -8)), answer: `${v}가지`, solution: `A에서 P까지 ${comb(px + py, px)}가지, P에서 B까지 ${comb(w - px + h - py, w - px)}가지이므로 곱하면 ${v}가지입니다.`, family: "grid-via" }); }
  const bx = randomInt(1, w - 1), by = randomInt(1, h - 1), blocked = (i, j) => i === bx && j === by, v = paths(0, 0, blocked)[w][h];
  return problem({ prompt: `가로 ${w}칸, 세로 ${h}칸의 바둑판 모양 길에서 점 Q(A에서 오른쪽으로 ${bx}칸, 위로 ${by}칸 간 곳)는 공사 중이라 지날 수 없습니다. A에서 B까지 오른쪽이나 위쪽으로만 가는 최단 경로는 모두 몇 가지인가요?`, subtype: "grid-path", html: grid(circle(P(X(bx), Y(by)), 7, { color: MARK, width: 2, fill: "#ffffff" }) + lab(P(X(bx), Y(by)), "Q", 10, -8)), answer: `${v}가지`, solution: `전체 ${comb(w + h, w)}가지에서 Q를 지나는 ${comb(bx + by, bx) * comb(w - bx + h - by, w - bx)}가지를 뺍니다. ${comb(w + h, w)} − ${comb(bx + by, bx) * comb(w - bx + h - by, w - bx)} = ${v}가지입니다.`, family: "grid-block" });
}

// 14. 조합 — 대표 뽑기, 선분·삼각형의 개수
function c4Choose({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["rep", "pair"]) : sample(["rep", "pair", "mix", "line", "tri"]);
  if (kind === "rep") { const n = randomInt(6, 12), r = randomInt(2, 4); return problem({ prompt: `${n}명의 학생 중에서 대표 ${r}명을 뽑는 방법은 모두 몇 가지인가요?`, subtype: "combination", html: "", answer: `${comb(n, r)}가지`, solution: `${n}명 중에서 순서 없이 ${r}명을 고르는 방법이므로 ${n}C${r} = ${comb(n, r)}가지입니다.`, family: "choose-rep" }); }
  if (kind === "pair") { const n = randomInt(6, 11); return problem({ prompt: `${n}명의 학생 중에서 반장 1명과 부반장 1명을 뽑는 방법의 수와 대표 2명을 뽑는 방법의 수의 차를 구하세요.`, subtype: "combination", html: "", answer: String(n * (n - 1) - comb(n, 2)), solution: `반장·부반장은 순서가 있어 ${n}P2 = ${n * (n - 1)}가지, 대표 2명은 ${n}C2 = ${comb(n, 2)}가지입니다. 차는 ${n * (n - 1)} − ${comb(n, 2)} = ${n * (n - 1) - comb(n, 2)}입니다.`, family: "choose-pair" }); }
  if (kind === "mix") { const m = randomInt(3, 6), w = randomInt(3, 5), r = randomInt(2, 3), v = comb(m + w, r) - comb(m, r); return problem({ prompt: `남학생 ${m}명, 여학생 ${w}명 중에서 ${r}명을 뽑을 때, 여학생이 적어도 1명 포함되는 방법은 모두 몇 가지인가요?`, subtype: "combination", html: "", answer: `${v}가지`, solution: `전체 ${m + w}C${r} = ${comb(m + w, r)}가지에서 남학생만 뽑는 ${m}C${r} = ${comb(m, r)}가지를 뺍니다. ${comb(m + w, r)} − ${comb(m, r)} = ${v}가지입니다.`, family: "choose-mix" }); }
  const n = randomInt(5, 9);
  if (kind === "line") { const k = randomInt(3, 4); return problem({ prompt: `한 평면 위에 점이 ${n}개 있습니다. 이 중 ${k}개의 점은 한 직선 위에 있고 나머지는 어느 세 점도 한 직선 위에 있지 않습니다. 두 점을 이어 만들 수 있는 서로 다른 직선은 모두 몇 개인가요?`, subtype: "combination", html: "", answer: `${comb(n, 2) - comb(k, 2) + 1}개`, solution: `두 점을 고르는 방법은 ${n}C2 = ${comb(n, 2)}가지입니다. 한 직선 위의 ${k}개 점에서 고른 ${comb(k, 2)}가지는 모두 같은 직선이므로 1개로 세어야 합니다. ${comb(n, 2)} − ${comb(k, 2)} + 1 = ${comb(n, 2) - comb(k, 2) + 1}개입니다.`, family: "choose-line" }); }
  const k = randomInt(3, Math.min(5, n - 1)), v = comb(n, 3) - comb(k, 3);
  return problem({ prompt: `한 평면 위에 점이 ${n}개 있습니다. 이 중 ${k}개의 점은 한 직선 위에 있고, 나머지는 어느 세 점도 한 직선 위에 있지 않습니다. 세 점을 이어 만들 수 있는 삼각형은 모두 몇 개인가요?`, subtype: "combination", html: "", answer: `${v}개`, solution: `세 점을 고르는 방법은 ${n}C3 = ${comb(n, 3)}가지입니다. 한 직선 위의 세 점은 삼각형이 되지 않으므로 ${k}C3 = ${comb(k, 3)}가지를 뺍니다. ${comb(n, 3)} − ${comb(k, 3)} = ${v}개입니다.`, family: "choose-triangle" });
}

// 15. 파스칼의 삼각형
function c4Pascal({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "value" : sample(["value", "sum", "hockey", "next"]);
  const row = (n) => Array.from({ length: n + 1 }, (_, k) => comb(n, k));
  const tri = (hide) => { let g = ""; for (let n = 0; n <= 5; n += 1) row(n).forEach((v, k) => { const x = 130 + (k - n / 2) * 34, y = 22 + n * 28; g += text(x - 6, y + 5, hide && hide[0] === n && hide[1] === k ? "?" : String(v), { size: 15, weight: 700, color: hide && hide[0] === n && hide[1] === k ? MARK : INK }); }); return svg(260, 175, g, "파스칼의 삼각형"); };
  if (kind === "value") { const n = randomInt(6, 12), k = randomInt(2, Math.floor(n / 2)); return problem({ prompt: `파스칼의 삼각형에서 위에서 ${n + 1}번째 줄(${n}행)의 왼쪽에서 ${k + 1}번째 수(${k}열)를 구하세요. (위에서 첫째 줄이 0행, 맨 왼쪽이 0열입니다)`, subtype: "pascal", html: tri(null), answer: String(comb(n, k)), solution: `${n}행 ${k}열의 수는 ${n}C${k}입니다. ${n}C${k} = ${comb(n, k)}입니다. (바로 위 두 수를 더해서 내려가도 같습니다)`, family: "pascal-value" }); }
  if (kind === "sum") { const n = randomInt(4, 10); return problem({ prompt: `파스칼의 삼각형에서 ${n}행에 있는 모든 수의 합을 구하세요. (첫째 줄이 0행입니다)`, subtype: "pascal", html: tri(null), answer: String(2 ** n), solution: `한 줄 아래로 내려갈 때마다 합이 2배가 됩니다. 0행의 합이 1이므로 ${n}행의 합은 2^${n} = ${2 ** n}입니다.`, family: "pascal-sum" }); }
  if (kind === "hockey") { const k = randomInt(1, 3), n = randomInt(k + 3, k + 6); let s = 0; for (let i = k; i <= n; i += 1) s += comb(i, k); guard(s, comb(n + 1, k + 1), "하키 스틱"); return problem({ prompt: `${k}C${k} + ${k + 1}C${k} + ${k + 2}C${k} + ⋯ + ${n}C${k}의 값을 구하세요.`, subtype: "pascal", html: "", answer: String(s), solution: `파스칼의 삼각형에서 같은 열의 수를 위에서부터 이어 더하면 그 끝 수의 오른쪽 아래 수와 같아집니다. ${k}C${k} + ⋯ + ${n}C${k} = ${n + 1}C${k + 1} = ${s}입니다.`, family: "pascal-hockey" }); }
  const n = randomInt(5, 9), k = randomInt(1, n - 1); return problem({ prompt: `${n}C${k} = ${comb(n, k)}, ${n}C${k + 1} = ${comb(n, k + 1)}일 때, ${n + 1}C${k + 1}의 값을 구하세요.`, subtype: "pascal", html: "", answer: String(comb(n + 1, k + 1)), solution: `파스칼의 삼각형에서 아랫줄의 수는 바로 위 두 수의 합입니다. ${n + 1}C${k + 1} = ${n}C${k} + ${n}C${k + 1} = ${comb(n, k)} + ${comb(n, k + 1)} = ${comb(n + 1, k + 1)}입니다.`, family: "pascal-next" });
}

// 16. 중복조합 — 해의 개수, 중복을 허락해 뽑기
function c4MultiChoose({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "solution" : sample(["solution", "positive", "pick"]);
  if (kind === "solution") { const n = randomInt(4, 9), v = comb(n + 2, 2); let cnt = 0; for (let x = 0; x <= n; x += 1) for (let y = 0; x + y <= n; y += 1) cnt += 1; guard(cnt, v, "해의 개수"); return problem({ prompt: `x + y + z = ${n}을 만족하는 음이 아닌 정수 x, y, z의 순서쌍 (x, y, z)는 모두 몇 개인가요?`, subtype: "multichoose", html: "", answer: `${v}개`, solution: `${n}개의 ○와 칸막이 2개를 늘어놓는 방법의 수와 같습니다. ${n + 2}개 중 칸막이 2개의 자리를 고르면 ${n + 2}C2 = ${v}개입니다.`, family: "multi-solution" }); }
  if (kind === "positive") { const n = randomInt(6, 11), v = comb(n - 1, 2); let cnt = 0; for (let x = 1; x <= n; x += 1) for (let y = 1; x + y < n; y += 1) cnt += 1; guard(cnt, v, "양의 정수 해"); return problem({ prompt: `x + y + z = ${n}을 만족하는 양의 정수 x, y, z의 순서쌍 (x, y, z)는 모두 몇 개인가요?`, subtype: "multichoose", html: "", answer: `${v}개`, solution: `x, y, z가 모두 1 이상이므로 먼저 하나씩 나누어 주고 남은 ${n - 3}을 음이 아닌 정수 세 개로 나누면 됩니다. ${n - 3 + 2}C2 = ${v}개입니다.`, family: "multi-positive" }); }
  const t = randomInt(3, 5), r = randomInt(3, 5), v = comb(t + r - 1, r);
  return problem({ prompt: `숫자 카드 1부터 ${t}까지가 한 장씩 있습니다. 중복을 허락하여 ${r}개를 뽑아 작거나 같은 순서로 늘어놓는 방법은 모두 몇 가지인가요? (뽑은 순서는 생각하지 않습니다)`, subtype: "multichoose", html: "", answer: `${v}가지`, solution: `서로 다른 ${t}가지에서 중복을 허락해 ${r}개를 뽑는 경우의 수는 ${t}H${r} = ${t + r - 1}C${r} = ${v}가지입니다.`, family: "multi-pick" });
}

// ════ 4단원 확률과 기대값 ════
// 17. 확률의 기본
function c4ProbBasic({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["dice", "balls"]) : sample(["dice", "balls", "cards", "balls2"]);
  if (kind === "dice") {
    const s1 = randomInt(3, 6), s2 = randomInt(7, 10);
    const all = []; for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) all.push(a + b);
    const mode = sample(["or", "multiple"]);
    if (mode === "or") { const c = all.filter((v) => v === s1 || v === s2).length; return problem({ prompt: `서로 다른 주사위 2개를 동시에 던질 때, 나오는 눈의 합이 ${s1} 또는 ${s2}가 될 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(c, 36), solution: `전체 경우는 36가지입니다. 합이 ${s1}인 경우 ${all.filter((v) => v === s1).length}가지, 합이 ${s2}인 경우 ${all.filter((v) => v === s2).length}가지로 모두 ${c}가지이므로 확률은 ${fr(c, 36)}입니다.`, family: "prob-dice-or" }); }
    const k = sample([3, 4, 5]), c = all.filter((v) => v % k === 0).length; return problem({ prompt: `서로 다른 주사위 2개를 동시에 던질 때, 나오는 눈의 합이 ${k}의 배수일 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(c, 36), solution: `전체 경우는 36가지입니다. 합이 ${k}의 배수인 경우를 모두 세면 ${c}가지이므로 확률은 ${fr(c, 36)}입니다.`, family: "prob-dice-multiple" });
  }
  if (kind === "balls") { const w = randomInt(2, 6), b = randomInt(2, 5), n = w + b, ans = fr(w, n); return problem({ prompt: `주머니에 흰 공 ${w}개, 검은 공 ${b}개가 들어 있습니다. 공 1개를 꺼낼 때 흰 공일 확률을 구하세요.`, subtype: "probability", html: "", answer: ans, solution: `전체 ${n}개 중 흰 공이 ${w}개이므로 확률은 ${ans}입니다.`, family: "prob-balls" }); }
  if (kind === "balls2") {
    const r = randomInt(2, 5), bl = randomInt(2, 5), n = r + bl, cnt = comb(r, 2) + comb(bl, 2), ans = fr(cnt, comb(n, 2));
    return problem({ prompt: `주머니에 빨간 공 ${r}개, 파란 공 ${bl}개가 들어 있습니다. 한꺼번에 2개를 꺼낼 때 두 공의 색이 같을 확률을 구하세요.`, subtype: "probability", html: "", answer: ans, solution: `전체 경우는 ${n}C2 = ${comb(n, 2)}가지입니다. 둘 다 빨간 공 ${comb(r, 2)}가지, 둘 다 파란 공 ${comb(bl, 2)}가지로 모두 ${cnt}가지이므로 확률은 ${ans}입니다.`, family: "prob-balls-same" });
  }
  const lim = sample([20, 30, 40]), cards = [1, 2, 3, 4, 5].slice(0, 4);
  const all = kperms(cards, 2).map((p) => p[0] * 10 + p[1]), c = all.filter((v) => v >= lim).length;
  return problem({ prompt: `1, 2, 3, 4의 숫자가 하나씩 적힌 카드 4장에서 2장을 뽑아 두 자리 수를 만듭니다. 이 수가 ${lim} 이상일 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(c, all.length), solution: `만들 수 있는 두 자리 수는 ${all.length}가지입니다. ${lim} 이상인 수는 ${c}가지이므로 확률은 ${fr(c, all.length)}입니다.`, family: "prob-cards" });
}

// 18. 여사건의 확률 — 적어도 하나
function c4ProbComplement({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "coin" : sample(["coin", "dice", "shoot"]);
  if (kind === "coin") { const n = randomInt(3, 5); return problem({ prompt: `동전 ${n}개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(2 ** n - 1, 2 ** n), solution: `모두 뒷면이 나올 확률은 1/${2 ** n}이므로 적어도 한 개가 앞면일 확률은 1 − 1/${2 ** n} = ${fr(2 ** n - 1, 2 ** n)}입니다.`, family: "prob-comp-coin" }); }
  if (kind === "dice") { let c = 0; for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) if (a * b % 2 === 0) c += 1; const m = sample([3, 4]); const cnt = (() => { let k = 0; for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) if (a >= m || b >= m) k += 1; return k; })(); return problem({ prompt: `서로 다른 주사위 2개를 던질 때, 적어도 하나는 ${m} 이상의 눈이 나올 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(cnt, 36), solution: `둘 다 ${m - 1} 이하일 확률은 (${m - 1}/6) × (${m - 1}/6) = ${fr((m - 1) ** 2, 36)}입니다. 따라서 구하는 확률은 1 − ${fr((m - 1) ** 2, 36)} = ${fr(cnt, 36)}입니다.`, family: "prob-comp-dice" }); }
  const [a1, a2] = sample([[1, 3], [1, 4], [2, 5], [2, 3], [3, 4]]), [b1, b2] = sample([[1, 2], [1, 5], [3, 5], [2, 7]]);
  const pm = (1 - a1 / a2) * (1 - b1 / b2), den = a2 * b2, miss = (a2 - a1) * (b2 - b1);
  guard(pm, miss / den, "여사건");
  return problem({ prompt: `명중률이 각각 ${a1}/${a2}, ${b1}/${b2}인 두 사람이 한 표적을 동시에 한 번씩 쏩니다. 표적에 적어도 한 사람이 맞힐 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(den - miss, den), solution: `두 사람이 모두 못 맞힐 확률은 (1 − ${a1}/${a2}) × (1 − ${b1}/${b2}) = ${fr(miss, den)}입니다. 구하는 확률은 1 − ${fr(miss, den)} = ${fr(den - miss, den)}입니다.`, family: "prob-comp-shoot" });
}

// 19. 독립시행의 확률(같은 일을 여러 번 되풀이)
function c4ProbRepeat({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "quiz" : sample(["quiz", "hit"]);
  if (kind === "quiz") { const n = randomInt(3, 5), r = randomInt(Math.ceil(n / 2), n - 1); let c = 0; for (let k = r; k <= n; k += 1) c += comb(n, k); return problem({ prompt: `○, × 중 하나를 고르는 문제 ${n}개에 아무렇게나 답을 쓸 때, ${r}문제 이상 맞힐 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(c, 2 ** n), solution: `답을 쓰는 방법은 모두 2^${n} = ${2 ** n}가지입니다. ${r}문제 이상 맞히는 경우는 ${Array.from({ length: n - r + 1 }, (_, i) => `${n}C${r + i}`).join(" + ")} = ${c}가지이므로 확률은 ${fr(c, 2 ** n)}입니다.`, family: "prob-repeat-quiz" }); }
  const n = randomInt(3, 5), r = randomInt(1, n - 1), a = sample([[1, 2], [1, 3], [2, 3]]), p = a[0], d = a[1];
  const num_ = comb(n, r) * p ** r * (d - p) ** (n - r), den = d ** n;
  return problem({ prompt: `한 번 쏘아 표적을 맞힐 확률이 ${p}/${d}인 사람이 ${n}번 쏠 때, 정확히 ${r}번 맞힐 확률을 구하세요.`, subtype: "probability", html: "", answer: fr(num_, den), solution: `${n}번 중 맞히는 ${r}번을 고르는 방법이 ${n}C${r} = ${comb(n, r)}가지이고, 각각의 확률은 (${p}/${d})^${r} × (${d - p}/${d})^${n - r}입니다. 곱하면 ${comb(n, r)} × ${p ** r * (d - p) ** (n - r)}/${den} = ${fr(num_, den)}입니다.`, family: "prob-repeat-hit" });
}

// 20. 기대값
function c4Expectation({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "dice" : sample(["dice", "lottery", "game"]);
  if (kind === "dice") { const k = sample([1, 2, 5, 10]), sum = 21 * k; return problem({ prompt: `주사위 1개를 던져 나온 눈의 수의 ${k === 1 ? "" : `${k}배`}만큼 상금(원)을 받는다고 합니다. 상금의 기대값을 구하세요.`, subtype: "expectation", html: "", answer: `${fr(sum, 6)}원`, solution: `눈의 수는 1부터 6까지 확률이 모두 1/6입니다. 기대값 = (1 + 2 + 3 + 4 + 5 + 6) × ${k} ÷ 6 = ${sum} ÷ 6 = ${fr(sum, 6)}원입니다.`, family: "expect-dice" }); }
  if (kind === "lottery") { const n = 100, a = randomInt(1, 2), b = randomInt(3, 6), pa = [1000, 2000, 5000][randomInt(0, 2)], pb = [100, 200, 500][randomInt(0, 2)], tot = (a * pa + b * pb); return problem({ prompt: `제비 ${n}개 중에 ${pa}원짜리 ${a}개, ${pb}원짜리 ${b}개가 들어 있고 나머지는 상금이 없습니다. 제비 1개를 뽑을 때 받을 상금의 기대값을 구하세요.`, subtype: "expectation", html: "", answer: `${fr(tot, n)}원`, solution: `기대값 = ${pa} × ${a}/${n} + ${pb} × ${b}/${n} + 0 × (나머지) = ${a * pa}/${n} + ${b * pb}/${n} = ${fr(tot, n)}원입니다.`, family: "expect-lottery" }); }
  const coins = randomInt(2, 3), win = randomInt(3, 6) * 100;
  return problem({ prompt: `동전 ${coins}개를 동시에 던져 모두 앞면이 나오면 ${win}원을 받고, 그렇지 않으면 아무것도 받지 못합니다. 받을 상금의 기대값을 구하세요.`, subtype: "expectation", html: "", answer: `${fr(win, 2 ** coins)}원`, solution: `모두 앞면이 나올 확률은 1/${2 ** coins}입니다. 기대값 = ${win} × 1/${2 ** coins} = ${fr(win, 2 ** coins)}원입니다.`, family: "expect-coins" });
}

export const COURSE4_G2_GENERATORS = plainText({
  c4PythSide, c4EquilateralArea, c4OrthoQuad, c4EqualArea, c4Shoelace,
  c4Routes, c4CoinPay, c4ColorCount, c4DigitNumbers, c4Arrange, c4CardSum,
  c4MultisetPerm, c4GridPath, c4Choose, c4Pascal, c4MultiChoose,
  c4ProbBasic, c4ProbComplement, c4ProbRepeat, c4Expectation
});
export const COURSE4_G2_TYPE_ROWS = [
  ["c4-pyth-side", "geometry", "피타고라스의 정리와 넓이", "피타고라스의 정리와 특수각 직각삼각형", "c4PythSide"],
  ["c4-equilateral-area", "geometry", "피타고라스의 정리와 넓이", "정삼각형의 높이와 넓이", "c4EquilateralArea"],
  ["c4-ortho-quad", "geometry", "피타고라스의 정리와 넓이", "대각선이 직교하는 사각형·직사각형 안의 점", "c4OrthoQuad"],
  ["c4-equal-area", "geometry", "피타고라스의 정리와 넓이", "등적변형과 넓이의 비", "c4EqualArea"],
  ["c4-shoelace", "geometry", "피타고라스의 정리와 넓이", "사선식 — 좌표로 넓이 구하기", "c4Shoelace"],
  ["c4-routes", "logic", "경우의 수와 순열", "도로망에서 길의 수 세기", "c4Routes"],
  ["c4-coin-pay", "logic", "경우의 수와 순열", "동전으로 돈 지불하기", "c4CoinPay"],
  ["c4-color-count", "logic", "경우의 수와 순열", "이웃한 구역 다른 색으로 칠하기", "c4ColorCount"],
  ["c4-digit-numbers", "logic", "경우의 수와 순열", "숫자 카드로 수 만들기", "c4DigitNumbers"],
  ["c4-arrange", "logic", "경우의 수와 순열", "일렬로 세우기·원탁에 앉히기", "c4Arrange"],
  ["c4-card-sum", "logic", "경우의 수와 순열", "숫자 카드로 만든 수의 합", "c4CardSum"],
  ["c4-multiset-perm", "logic", "파스칼 삼각형과 조합", "같은 것이 있는 순열", "c4MultisetPerm"],
  ["c4-grid-path", "logic", "파스칼 삼각형과 조합", "바둑판 모양 길의 최단 경로", "c4GridPath"],
  ["c4-choose", "logic", "파스칼 삼각형과 조합", "조합 — 대표 뽑기와 선분·삼각형의 수", "c4Choose"],
  ["c4-pascal", "logic", "파스칼 삼각형과 조합", "파스칼의 삼각형", "c4Pascal"],
  ["c4-multi-choose", "logic", "파스칼 삼각형과 조합", "중복조합", "c4MultiChoose"],
  ["c4-prob-basic", "logic", "확률과 기대값", "확률의 기본", "c4ProbBasic"],
  ["c4-prob-complement", "logic", "확률과 기대값", "여사건의 확률", "c4ProbComplement"],
  ["c4-prob-repeat", "logic", "확률과 기대값", "같은 시행을 되풀이할 때의 확률", "c4ProbRepeat"],
  ["c4-expectation", "logic", "확률과 기대값", "기대값", "c4Expectation"]
];
export const COURSE4_G2_GUIDES = Object.freeze({
  "c4-pyth-side": "빗변² = 두 직각변²의 합. 30°·60°·90°는 1 : √3 : 2, 45°·45°·90°는 1 : 1 : √2.",
  "c4-equilateral-area": "한 변이 a인 정삼각형 — 높이 a√3/2, 넓이 a²√3/4.",
  "c4-ortho-quad": "대각선이 수직이면 AB² + CD² = BC² + DA². 직사각형 안의 점 P에서는 PA² + PC² = PB² + PD².",
  "c4-equal-area": "평행선 사이의 삼각형은 밑변이 같으면 넓이가 같다 — 높이가 같은 삼각형의 넓이의 비는 밑변의 비.",
  "c4-shoelace": "꼭짓점을 차례로 (앞 x × 뒤 y − 뒤 x × 앞 y)를 더해 절댓값의 반.",
  "c4-routes": "빠짐없이, 겹치지 않게 — 차례로 갈래를 따라가며 적어 센다.",
  "c4-coin-pay": "동전마다 쓰는 개수(0개 포함)를 곱하고 아무것도 안 내는 1가지를 뺀다. 금액은 같은 합이 겹치지 않게 센다.",
  "c4-color-count": "정한 구역부터 차례로, 이웃에 쓴 색을 뺀 선택지 수를 곱한다.",
  "c4-digit-numbers": "맨 앞자리 0 금지 — 조건이 있는 자리를 먼저 정한다.",
  "c4-arrange": "붙어 앉아야 하면 묶음으로, 떨어져야 하면 나머지를 먼저 세우고 사이에 끼운다. 원탁은 한 사람을 고정해 (n − 1)!.",
  "c4-card-sum": "각 자리에서 어떤 숫자가 몇 번 오는지 세어, 자릿값을 곱해 더한다.",
  "c4-multiset-perm": "같은 것이 있으면 n!을 같은 것의 팩토리얼로 나눈다.",
  "c4-grid-path": "오른쪽 w번, 위 h번의 순서 — (w + h)C(w). 지나야 할 점은 곱하고, 못 지나는 점은 빼 준다.",
  "c4-choose": "순서가 있으면 순열(P), 순서가 없으면 조합(C). 「적어도 하나」는 전체에서 한 명도 없는 경우를 뺀다.",
  "c4-pascal": "아랫줄의 수는 바로 위 두 수의 합 — n행 k열은 nCk, 한 줄의 합은 2^n.",
  "c4-multi-choose": "x + y + z = n의 음이 아닌 해는 ○ n개와 칸막이 2개의 배열 — (n + 2)C2.",
  "c4-prob-basic": "확률 = 일어나는 경우의 수 ÷ 모든 경우의 수 — 빠짐없이 센다.",
  "c4-prob-complement": "「적어도 하나」는 1 − (하나도 일어나지 않을 확률).",
  "c4-prob-repeat": "n번 중 r번이면 nCr × p^r × (1 − p)^(n − r).",
  "c4-expectation": "기대값 = (받는 값 × 그 확률)을 모두 더한 값."
});
