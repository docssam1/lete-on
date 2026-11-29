// 3과정 A3 답 다시 셈: node fields-classic/question-bank/tools/check-course3-a3.mjs
// 생성기가 낸 답을 meta·문제 글의 수로 다른 길(대입·하루씩 흉내 내기·하나씩 찾기·픽의 정리)로 다시 구해 맞는지 본다.
// 다시 셈 규칙이 없는 꼴이 나오면 실패한다(A1 「배·감·귤」 오류는 규칙이 없어 못 잡았다).
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { COURSE3_A3_GENERATORS: G } = await import(path.join(root, "course3-a3-generators.js"));
const N = Number(process.env.N || 300);
let failures = 0;
const fail = (m) => { failures += 1; if (failures < 30) console.log("FAIL", m); };
const near = (a, b) => Math.abs(a - b) < 1e-7;
const gcd = (x, y) => (y ? gcd(y, x % y) : Math.abs(x));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// 수 하나: 「−3 1/2」「−9/4」「12」「0.75」
const F = (t) => { t = String(t).trim().replace(/−/g, "-"); const neg = t.startsWith("-"); t = t.replace(/^-/, ""); let v; if (/^\d+ \d+\/\d+$/.test(t)) { const [w, f] = t.split(" "); const [p, q] = f.split("/"); v = +w + p / q; } else if (/^\d+\/\d+$/.test(t)) { const [p, q] = t.split("/"); v = p / q; } else v = +t; return neg ? -v : v; };
// 답 글 안의 수들
const vals = (t) => (String(t).replace(/−/g, "-").match(/-?\d+ \d+\/\d+|-?\d+\/\d+|-?\d+(?:\.\d+)?/g) || []).map(F);
const one = (t) => vals(t)[0];
// 「y = 3/4x − 9/4」 → [기울기, y절편]
const lineOf = (t) => { const s = t.replace(/−/g, "-").replace(/^y = /, ""); let m = s.match(/^(-?[\d/]*)x(?: ([+-]) ([\d/]+))?$/); if (m) { const c = m[1] === "" ? 1 : m[1] === "-" ? -1 : F(m[1]); const n = m[2] ? (m[2] === "-" ? -1 : 1) * F(m[3]) : 0; return [c, n]; } m = s.match(/^(-?[\d/]+)$/); return m ? [0, F(m[1])] : null; };
// 「7시 56 4/11분」 → [시, 분]
const times = (t) => [...String(t).matchAll(/(\d+)시 ([\d /]+?)분/g)].map((m) => [+m[1], F(m[2])]);
const angleBetween = (h, m) => { const d = Math.abs(((6 * m) - (30 * h + m / 2)) % 360); return Math.min(d, 360 - d); };
const ahead = (h, m) => ((6 * m - (30 * h + m / 2)) % 360 + 360) % 360;   // 분침이 시침보다 앞선 각
const ratioIn = (t) => { const m = t.match(/(\d+) : (\d+)(?:가|이) 되/); return m ? [+m[1], +m[2]] : null; };
const promptNum = (r, re) => F(r.prompt.match(re)[1]);
// 하루씩 흉내 내기: 처음 양 S, 하루에 g씩 늘고 c씩 줄임 → 바닥나는 날
const simulate = (S, g, c) => { let x = S, d = 0; while (x > 1e-9 && d < 100000) { x += g - c; d += 1; } return d; };
// 픽의 정리로 넓이: 경계 위·안의 격자점
const pickArea = (pts) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); let I = 0, B = 0;
  const onSeg = (p, a, b) => (p[0] - a[0]) * (b[1] - a[1]) === (p[1] - a[1]) * (b[0] - a[0]) && Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  for (let x = Math.min(...xs); x <= Math.max(...xs); x += 1) for (let y = Math.min(...ys); y <= Math.max(...ys); y += 1) {
    const p = [x, y]; if ([0, 1, 2].some((i) => onSeg(p, pts[i], pts[(i + 1) % 3]))) { B += 1; continue; }
    const s = [0, 1, 2].map((i) => Math.sign(cross(pts[i], pts[(i + 1) % 3], p))); if (s.every((v) => v > 0) || s.every((v) => v < 0)) I += 1;
  }
  return I + B / 2 - 1;
};
const CHECK = {
  // ── 1단원
  "cp-profit": (r) => { const { C, p, d } = r.meta, S = C * (100 + p) / 100 * (100 - d) / 100, g = S - C; return one(r.answer) === Math.abs(g) && r.answer.includes(g >= 0 ? "이익" : "손해"); },
  "cp-find-cost": (r) => { const { p, m, k } = r.meta, x = one(r.answer); return near(x * (100 + p) / 100 - k, x * (100 + m) / 100); },
  "cp-find-cost-loss": (r) => CHECK["cp-find-cost"](r),
  "cp-markup-rate": (r) => { const { d, m } = r.meta, rate = one(r.answer); return near((100 + rate) * (100 - d) / 100, 100 + m); },
  "cp-bulk": (r) => { const { N: n, T, s, p } = r.meta; return near(one(r.answer) * (n - s), T * (100 + p) / 100); },
  "pc-simple": (r) => { const { r: rr, up } = r.meta, now = promptNum(r, /올해 (\d+)명/); return near(one(r.answer) * (100 + (up ? rr : -rr)) / 100, now); },
  "pc-last-year": (r) => pcCheck(r, false), "pc-two-groups": (r) => pcCheck(r, false), "pc-this-year": (r) => pcCheck(r, true),
  // ── 2단원
  "as-go-return": (r) => { const { v1, v2 } = r.meta; return near(2 / (1 / v1 + 1 / v2), one(r.answer)); },
  "as-same-total": (r) => { const { v1, v2 } = r.meta, T = promptNum(r, /모두 ([\d /]+)시간/), d = one(r.answer); return near(d / v1 + d / v2, T); },
  "as-late-early": (r) => { const { v1, v2, t1, t2 } = r.meta, d = one(r.answer); return near((d / v1) * 60 - t1, (d / v2) * 60 + t2); },
  "as-walk-run": (r) => { const { vw, vr, D } = r.meta, T = promptNum(r, /모두 ([\d /]+)시간/), w = one(r.answer); return near(w / vw + (D - w) / vr, T); },
  "as-three": (r) => { const vs = r.meta.vs.split(",").map(Number); return near(3 / vs.reduce((s, v) => s + 1 / v, 0), one(r.answer)); },
  "st-stride": (r) => { const { n1, n2, k1, k2, vB } = r.meta; return near(vB * (k1 / n1) / (k2 / n2), one(r.answer)); },
  "st-bridges": (r) => { const { L1, L2, t1, t2 } = r.meta, [x, v] = vals(r.answer); return L1 + x === v * t1 && L2 + x === v * t2; },
  "st-tunnel": (r) => { const { x, v, L } = r.meta; let hidden = 0; for (let t = 0; t <= 100000; t += 1) { const head = v * t, tail = head - x; if (tail > 0 && head < L) hidden += 1; if (tail > L) break; } return Math.abs(hidden - one(r.answer)) <= 1; },
  "st-interval": (r) => { const { v, t1, t2 } = r.meta, [V, gap] = vals(r.answer); const G1 = (V - v) * t1 / 60, G2 = (V + v) * t2 / 60; return near(G1, G2) && near(G1 / V * 60, gap); },
  "ng-cows": (r) => ngCheck(r), "ng-pumps": (r) => ngCheck(r), "ng-windows": (r) => ngCheck(r),
  "ng-keep": (r) => { const { a, d1, b, d2 } = r.meta, g = (b * d2 - a * d1) / (d2 - d1), S = a * d1 - g * d1, k = one(r.answer); return simulate(S, g, k) >= 100000 && simulate(S, g, k + 1) < 100000; },
  // ── 3단원
  "pr-equal-products": (r) => { const { p, r: rr, s } = r.meta, [x, y, z] = vals(r.answer); return p * x === rr * y && rr * y === s * z && gcd(gcd(x, y), z) === 1; },
  "pr-lcm-given": (r) => { const { p, r: rr, s, k } = r.meta; for (let x = 1; x < 5000; x += 1) { const y = p * x / rr, z = p * x / s; if (Number.isInteger(y) && Number.isInteger(z) && gcd(gcd(x, y), z) === k) { let L = 1; for (const v of [x, y, z]) L = L / gcd(L, v) * v; return L === one(r.answer); } } return false; },
  "pr-two-relations": (r) => { const { a, b, c, d } = r.meta, [x, y, z] = vals(r.answer); return a * x === b * y && c * y === d * z && gcd(gcd(x, y), z) === 1; },
  "pr-solve": (r) => { const { p, m, s, r: rr, n, t } = r.meta, a = one(r.answer); return (p * a + m) * t === (rr * a + n) * s; },
  "pr-ab-ratio": (r) => { const { u, v, w } = r.meta, R = r.prompt.match(/= (\d+) : (\d+)일 때/), [A, B] = vals(r.answer); return (u * A + v * B) * +R[2] === (A - w * B) * +R[1] && gcd(A, B) === 1; },
  "pw-trees": (r) => { const { p, r: rr, k } = r.meta, [X, Y] = ratioIn(r.prompt), [h1, h2] = vals(r.answer); return h1 * rr === h2 * p && (h1 + k) * Y === (h2 + k) * X; },
  "pw-money": (r) => { const { p, r: rr, spend } = r.meta, [X, Y] = ratioIn(r.prompt), M = one(r.answer), d = M * rr / p; return near((M - spend) * Y, d * X); },
  "pw-mix-ratio": (r) => { const { m1, n1, m2, n2 } = r.meta, [c1, c2] = [...r.prompt.matchAll(/(\d+)%/g)].map((x) => +x[1]), [a, b] = vals(r.answer); return near((m1 * a + n1 * b) / (m1 + n1), c1) && near((m2 * a + n2 * b) / (m2 + n2), c2); },
  "pw-schools": (r) => { const { pct, inA, outB } = r.meta, [X, Y] = ratioIn(r.prompt), B = one(r.answer), A = B * pct / 100; return near((A + inA) * Y, (B - outB) * X); },
  "wr-together": (r) => { const { a, b } = r.meta; return near(one(r.answer) * (1 / a + 1 / b), 1); },
  "wr-partial": (r) => { const { a, b, x } = r.meta; return near(x / a + one(r.answer) / b, 1); },
  "wr-find-other": (r) => { const { a, T } = r.meta; return near(T * (1 / a + 1 / one(r.answer)), 1); },
  "wr-fill-drain": (r) => { const { a, b } = r.meta; return near(one(r.answer) * (1 / a - 1 / b), 1); },
  "wr-people": (r) => { const { n1, h1, d1, n2, h2 } = r.meta; return n2 * h2 * one(r.answer) === n1 * h1 * d1; },
  "wr-three": (r) => { const t = r.meta.t.split(",").map(Number); return near(one(r.answer) * t.reduce((s, v) => s + 1 / v, 0), 1); },
  "ck-angle-at": (r) => { const { h, m } = r.meta; return near(angleBetween(h, m), one(r.answer)); },
  "ck-overlap": (r) => { const [[h, m]] = times(r.answer); const first = range(0, 659).find((k) => near(ahead(h, k / 11), 0) || near(ahead(h, k / 11), 360)); return h === r.meta.h && near(first / 11, m); },
  "ck-opposite": (r) => { const [[h, m]] = times(r.answer); const hit = range(0, 659).filter((k) => near(angleBetween(h, k / 11), 180)); return hit.length === 1 && near(hit[0] / 11, m); },
  "ck-angle-times": (r) => { const { h, th } = r.meta, hit = range(0, 659).filter((k) => near(angleBetween(h, k / 11), th)).map((k) => k / 11), got = times(r.answer).map((x) => x[1]); return hit.length === got.length && hit.every((v, i) => near(v, got[i])); },
  "ck-ahead": (r) => { const { h, th } = r.meta, first = range(0, 659).find((k) => near(ahead(h, k / 11), th)); const [[, m]] = times(r.answer); return first !== undefined && near(first / 11, m); },
  // ── 4단원
  "cpl-reflect": (r) => { const { a, b, how } = r.meta, [x, y] = vals(r.answer), mx = (a + x) / 2, my = (b + y) / 2; return how === "x축" ? x === a && my === 0 : how === "y축" ? y === b && mx === 0 : how === "원점" ? mx === 0 && my === 0 : x === b && y === a; },
  "cpl-move": (r) => { const { a, b, p, r: rr, sym } = r.meta; let x = a, y = b; for (let i = 0; i < Math.abs(p); i += 1) x += Math.sign(p); for (let i = 0; i < Math.abs(rr); i += 1) y += Math.sign(rr); const want = sym === "x축" ? [x, -y] : [-x, y]; return vals(r.answer).join() === want.join(); },
  "cpl-param-sym": (r) => { const { k, c, how, Qx, Qy } = r.meta, [a, b] = vals(r.answer), Px = k * a - 1, Py = b + c; return how === "x축" ? Px === Qx && Py === -Qy : how === "y축" ? Px === -Qx && Py === Qy : Px === -Qx && Py === -Qy; },
  "cpl-area": (r) => { const v = r.meta.pts.split(",").map(Number), pts = [[v[0], v[1]], [v[2], v[3]], [v[4], v[5]]]; return near(pickArea(pts), one(r.answer)); },
  "cpl-quadrant": (r) => { const { a, b, fx, fy } = r.meta, ev = (e) => ({ "−a": -a, "ab": a * b, "b": b, "a − b": a - b, "−b": -b }[e]), X = ev(fx), Y = ev(fy), qd = X > 0 ? (Y > 0 ? 1 : 4) : (Y > 0 ? 2 : 3); return one(r.answer) === qd; },
  "le-two-points": (r) => lineThrough(r), "le-graph": (r) => lineThrough(r),
  "le-slope-point": (r) => { const { m, x1, y1 } = r.meta, L = lineOf(r.answer); return L && near(L[0], F(m)) && near(L[0] * x1 + L[1], y1); },
  "le-intercepts": (r) => { const { p, r: rr } = r.meta, L = lineOf(r.answer); return L && near(L[0] * p + L[1], 0) && near(L[1], rr); },
  "le-triangle": (r) => { const { p, r: rr } = r.meta; return near(pickArea([[0, 0], [p, 0], [0, rr]]), one(r.answer)); },
  "le-collinear": (r) => { const { x1, y1, x2, y2, x3 } = r.meta, k = one(r.answer); return (x2 - x1) * (k - y1) === (y2 - y1) * (x3 - x1); },
  "pg-direct": (r) => { const { x0, y0, x1 } = r.meta; return near(one(r.answer) * x0, F(y0) * x1); },
  "pg-inverse": (r) => { const { x0, y0, x1 } = r.meta; return near(one(r.answer) * x1, x0 * y0); },
  "pg-point-on": (r) => { const { k } = r.meta; let c = 0; for (let x = -Math.abs(k); x <= Math.abs(k); x += 1) for (let y = -Math.abs(k); y <= Math.abs(k); y += 1) if (x * y === k) c += 1; return c === one(r.answer); },
  "pg-meet": (r) => { const { p, r: rr } = r.meta, [X, Y, a, k] = vals(r.answer); return !(X === p && Y === rr) && near(Y, a * X) && near(X * Y, k) && near(rr, a * p) && p * rr === k; },
  "pg-rect-area": (r) => { const { k } = r.meta, [A1, A2] = vals(r.answer); return A1 === Math.abs(k) && A2 === Math.abs(k); }
};
function pcCheck(r, thisYear) {
  const { a, b } = r.meta, T = promptNum(r, /모두 (\d+)명이었/), dlt = promptNum(r, /모두 (\d+)명 (?:늘|줄)/) * (r.prompt.includes("명 늘었") ? 1 : -1);
  const sols = range(0, T).filter((x) => near(a * x - b * (T - x), 100 * dlt));
  if (sols.length !== 1) return false;
  return one(r.answer) === (thisYear ? sols[0] * (100 + a) / 100 : sols[0]);
}
function ngCheck(r) {
  const { a, d1, b, d2, c } = r.meta, g = (b * d2 - a * d1) / (d2 - d1), S = a * d1 - g * d1;
  // 처음 양·느는 양이 두 경우를 그대로 흉내 내는지부터
  if (simulate(S, g, a) !== d1 || simulate(S, g, b) !== d2) return false;
  return simulate(S, g, c) === one(r.answer);
}
function lineThrough(r) {
  const { x1, y1, x2, y2 } = r.meta, L = lineOf(r.answer);
  return L && near(L[0] * x1 + L[1], y1) && near(L[0] * x2 + L[1], y2);
}
const seen = new Set();
for (const [name, fn] of Object.entries(G)) for (let i = 0; i < N; i += 1) for (const difficulty of [1, 2, 3]) {
  const r = fn({ difficulty }), check = CHECK[r.meta.family];
  seen.add(r.meta.family);
  if (!check) { fail(`${name} ${r.meta.family}: 다시 셈 규칙 없음`); continue; }
  if (!check(r)) fail(`${name} ${r.meta.family}: ${r.prompt.replace(/<[^>]+>/g, "").slice(0, 120)} | 답 ${r.answer}`);
}
console.log(`다시 셈 유형 ${seen.size}가지`);
if (failures) { console.log(`${failures}개 실패`); process.exit(1); }
console.log("COURSE3_A3_OK");
