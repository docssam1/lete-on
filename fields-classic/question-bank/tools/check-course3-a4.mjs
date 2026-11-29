// 3과정 A4 답 다시 셈: node fields-classic/question-bank/tools/check-course3-a4.mjs
// 생성기가 낸 답을 다른 길(길을 하나씩 늘어놓기·원판을 실제로 옮기기·큰 수(BigInt)로 셈·여러 값을 넣어 보기·격자 점으로 넓이 재기)로
// 다시 구해 맞는지 본다. 다시 셈 규칙이 없는 꼴이 나오면 실패한다.
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { COURSE3_A4_GENERATORS: G } = await import(path.join(root, "course3-a4-generators.js"));
const N = Number(process.env.N || 200);
let failures = 0;
const fail = (m) => { failures += 1; if (failures < 30) console.log("FAIL", m); };
const near = (a, b, e = 1e-7) => Math.abs(a - b) < e;
const gcd = (x, y) => (y ? gcd(y, x % y) : Math.abs(x));
const F = (t) => { t = String(t).trim().replace(/−/g, "-"); const neg = t.startsWith("-"); t = t.replace(/^-/, ""); let v; if (/^\d+ \d+\/\d+$/.test(t)) { const [w, f] = t.split(" "); const [p, q] = f.split("/"); v = +w + p / q; } else if (/^\d+\/\d+$/.test(t)) { const [p, q] = t.split("/"); v = p / q; } else v = +t; return neg ? -v : v; };
const vals = (t) => (String(t).replace(/−/g, "-").match(/-?\d+ \d+\/\d+|-?\d+\/\d+|-?\d+(?:\.\d+)?/g) || []).map(F);
const one = (t) => vals(t)[0];
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
const supNum = (t) => +[...String(t)].filter((c) => c in SUP).map((c) => SUP[c]).join("");
// 길을 하나씩 늘어놓아 세기(되부름)
const paths = (n, steps, bad = new Set()) => (n === 0 ? 1 : n < 0 || bad.has(n) ? 0 : steps.reduce((s, k) => s + paths(n - k, steps, bad), 0));
// 하노이: 원판을 실제로 옮기며 센다
const hanoi = (n) => { let c = 0; const move = (k, a, b, t) => { if (!k) return; move(k - 1, a, t, b); c += 1; move(k - 1, t, b, a); }; move(n, 0, 2, 1); return c; };
// 「x² + 9x + 20」 → 값을 구하는 함수
const polyOf = (t) => { const m = t.replace(/−/g, "-").match(/^x² (?:([+-]) (\d*)x)?\s*(?:([+-]) (\d+))?$/); if (!m) return null; const p = m[1] ? (m[1] === "-" ? -1 : 1) * (m[2] === "" ? 1 : +m[2]) : 0, c = m[3] ? (m[3] === "-" ? -1 : 1) * +m[4] : 0; return (x) => x * x + p * x + c; };
// 넓이를 격자 점으로 재기: 직사각형 안에서 y > m(x − px) + py 인 쪽의 점 비율
const halfByGrid = (x0, y0, w, h, m, px, py) => { let up = 0, all = 0; for (let i = 0; i < 300; i += 1) for (let j = 0; j < 300; j += 1) { const x = x0 + (i + 0.5) * w / 300, y = y0 + (j + 0.5) * h / 300; all += 1; if (y > m * (x - px) + py) up += 1; } return up / all; };
const shoelace = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const CHECK = {
  "fb-stairs": (r) => paths(r.meta.n, [1, 2]) === one(r.answer),
  "fb-sums": (r) => paths(r.meta.n, [1, 2]) === one(r.answer),
  "fb-three": (r) => paths(r.meta.n, [1, 2, 3]) === one(r.answer),
  "fb-broken": (r) => paths(r.meta.n, [1, 2], new Set([r.meta.b])) === one(r.answer),
  "fb-board": (r) => paths(r.meta.n - 1, [1, 2]) === one(r.answer),
  "gs-hanoi": (r) => hanoi(r.meta.n) === one(r.answer),
  "gs-powers": (r) => { let s = 0; for (let k = 0; k <= r.meta.n; k += 1) s += 2 ** k; return s === one(r.answer); },
  "gs-pascal": (r) => { let row = [1], s = 1; for (let k = 1; k <= r.meta.n; k += 1) { row = [1, ...row.slice(1).map((v, i) => v + row[i]), 1]; s += row.reduce((a, b) => a + b, 0); } return s === one(r.answer); },
  "gs-halves": (r) => { let s = 0, piece = 1; for (let k = 0; k < r.meta.n; k += 1) { piece /= 2; s += piece; } return near(s, one(r.answer)); },
  "gs-triple": (r) => { let s = 0; for (let k = 1; k <= r.meta.n; k += 1) s += 3 ** k; return s === one(r.answer); },
  "uf-split": (r) => { const { n } = r.meta, b = one(r.answer); return n * (n + 1) + n * b === (n + 1) * b && b > n + 1; },
  "uf-two": (r) => { const { a } = r.meta, s = r.prompt.match(/^(\d+)\/(\d+)/), [, b] = r.answer.match(/1\/(\d+)/).map(Number); return near(1 / a + 1 / b, s[1] / s[2]) && b > a; },
  "uf-count": (r) => { const { n } = r.meta; let c = 0; for (let a = 1; a <= 4 * n; a += 1) for (let b = a; b <= n * (n + 1); b += 1) if (n * (a + b) === a * b) c += 1; return c === one(r.answer); },
  "uf-odd": (r) => { const { n } = r.meta, [, a, b] = r.answer.match(/1\/(\d+) \+ 1\/(\d+)/).map(Number); const first = [...Array(100).keys()].map((x) => x + 1).find((x) => 1 / x < 2 / n); return near(1 / a + 1 / b, 2 / n) && a === first && a !== b; },
  "ex-simplify": (r) => { const { m, n, k } = r.meta; return Math.pow(2, m) * Math.pow(2, n) / Math.pow(2, k) === Math.pow(2, supNum(r.answer)); },
  "ex-same-base": (r) => { const { a, b, c } = r.meta; return (2n ** BigInt(a)) ** BigInt(b) * 4n ** BigInt(c) === 2n ** BigInt(one(r.answer)); },
  "ex-digits": (r) => { const { a, b } = r.meta; return String(2n ** BigInt(a) * 5n ** BigInt(b)).length === one(r.answer); },
  "ex-solve": (r) => { const { b, k } = r.meta, total = +r.prompt.match(/= (\d+)[을를]/)[1]; const xs = [...Array(30).keys()].filter((x) => x >= 1 && b ** (x + k) + b ** x === total); return xs.length === 1 && xs[0] === one(r.answer); },
  "ex-last-digit": (r) => { const { b, n } = r.meta; let d = 1; for (let i = 0; i < n; i += 1) d = (d * b) % 10; return d === one(r.answer); },
  "ex-factor-pick": (r) => { const { N: n } = r.meta, sols = []; for (let a = 1; 5 ** a <= n; a += 1) for (let b = 1; 5 ** a * (3 * b + 1) <= n; b += 1) if (5 ** a * (3 * b + 1) === n) sols.push(a + b); return sols.length === 1 && sols[0] === one(r.answer); },
  "ef-expand": (r) => { const { a, b } = r.meta, f = polyOf(r.answer); return f && [-3, 0, 2, 7].every((x) => f(x) === (x + a) * (x + b)); },
  "ef-factor": (r) => { const { a, b } = r.meta, roots = [...r.answer.replace(/−/g, "-").matchAll(/\(x ([+-]) (\d+)\)/g)].map((m) => (m[1] === "-" ? -1 : 1) * +m[2]); return roots.length === 2 && [-3, 0, 2, 7].every((x) => (x + roots[0]) * (x + roots[1]) === x * x + (a + b) * x + a * b); },
  "ef-diff-squares": (r) => { const { m, d } = r.meta; return (m + d) * (m - d) === one(r.answer); },
  "ef-natural": (r) => { const { a, b, c } = r.meta; let n = 0; for (let x = 1; x <= 400; x += 1) for (let y = 1; y <= 400; y += 1) if (x * y - a * x - b * y === c) n += 1; return n === one(r.answer); },
  "ev-ratio": (r) => { const { p, r: rr, u, v, w } = r.meta, x = p * 3, y = rr * 3; return near((u * x + v * y) / (x - w * y), one(r.answer)); },
  "ev-ab-one": (r) => [2, 5, 0.25, 7].every((a) => near(1 / (1 + a) + 1 / (1 + 1 / a), one(r.answer))),
  "ev-plus-inverse": (r) => { const { k } = r.meta, x = (k + Math.sqrt(k * k - 4)) / 2; return near(x * x + 1 / (x * x), one(r.answer), 1e-6); },
  "ev-triple": (r) => { const { p, r: rr, s } = r.meta, [x, y, z] = [p * 2, rr * 2, s * 2]; return near((x + y + z) / (x - y + z), one(r.answer)); },
  "ev-solve-for": (r) => { const { a, b, c, t } = r.meta, y = vals(r.answer).slice(-1)[0]; return a * t + b * y === c; },
  "er-sum": (r) => { const k = F(r.meta.k), bs = r.meta.bs.split(",").map(Number), as = bs.map((b) => b * k); return near(as.reduce((s, v) => s + v, 0) / bs.reduce((s, v) => s + v, 0), one(r.answer)); },
  "er-cyclic": (r) => { const ex = r.meta.pos ? [2, 3, 5] : [1, 2, -3], [x, y, z] = ex, ks = [x / (y + z), y / (z + x), z / (x + y)]; if (r.meta.pos) { return near(F(r.answer), 0.5) && near((x + y + z) / (2 * (x + y + z)), 0.5); } return ks.every((k) => near(k, -1)) && near(F(r.answer), -1); },
  "er-pair-sums": (r) => { const s = r.meta.s.split(",").map(Number), [x, y, z] = vals(r.answer); const a = [x + y, y + z, z + x]; return a[0] * s[1] === a[1] * s[0] && a[1] * s[2] === a[2] * s[1] && gcd(gcd(x, y), z) === 1; },
  "er-weighted": (r) => { const k = F(r.meta.k), { m, n } = r.meta, b = 3, d = 7, a = k * b, c = k * d; return near((m * a + n * c) / (m * b + n * d), one(r.answer)); },
  "sp-divide": (r) => { const A = r.meta.A.split(",").map(Number), B = r.meta.B.split(",").map(Number), { m, n } = r.meta, [x, y] = vals(r.answer); const d1 = Math.hypot(x - A[0], y - A[1]), d2 = Math.hypot(B[0] - x, B[1] - y), cross = (x - A[0]) * (B[1] - A[1]) - (y - A[1]) * (B[0] - A[0]); return near(cross, 0) && near(d1 * n, d2 * m); },
  "sp-centroid": (r) => { const v = r.meta.pts.split(",").map(Number), [ax, ay, bx, by, cx, cy] = v, [gx, gy] = vals(r.answer), mx = (bx + cx) / 2, my = (by + cy) / 2; return near(ax + (mx - ax) * 2 / 3, gx) && near(ay + (my - ay) * 2 / 3, gy); },
  "sp-find-end": (r) => { const A = r.meta.A.split(",").map(Number), M = r.meta.M.split(",").map(Number), [x, y] = vals(r.answer); return (A[0] + x) / 2 === M[0] && (A[1] + y) / 2 === M[1]; },
  "sp-similar": (r) => { const { a, b, t } = r.meta; return near(one(r.answer) * a, b * t); },
  "ab-triangle-o": (r) => { const { a, b, c } = r.meta, m = F(r.answer); // 선 y = mx와 변 AB의 만나는 점 → 넓이 비교
    const tt = (0 - m * a) / ((m * b - m * a) - c), X = a + (b - a) * tt, Y = c * tt; return near(shoelace([[0, 0], [a, 0], [X, Y]]), shoelace([[0, 0], [a, 0], [b, c]]) / 2, 1e-6); },
  "ab-rect-center": (r) => { const { x0, y0, w, h } = r.meta; return near(halfByGrid(x0, y0, w, h, F(r.answer), 0, 0), 0.5, 0.01); },
  "ab-rect-through": (r) => { const { x0, y0, w, h, px, py } = r.meta; return near(halfByGrid(x0, y0, w, h, F(r.answer), px, py), 0.5, 0.01); },
  "ab-polygon-area": (r) => { const v = r.meta.pts.split(",").map(Number), pts = [[v[0], v[1]], [v[2], v[3]], [v[4], v[5]], [v[6], v[7]]]; return near(shoelace(pts), one(r.answer)); }
};
const seen = new Set();
for (const [name, fn] of Object.entries(G)) for (let i = 0; i < N; i += 1) for (const difficulty of [1, 2, 3]) {
  const r = fn({ difficulty }), check = CHECK[r.meta.family];
  seen.add(r.meta.family);
  if (!check) { fail(`${name} ${r.meta.family}: 다시 셈 규칙 없음`); continue; }
  if (!check(r)) fail(`${name} ${r.meta.family}: ${r.prompt.replace(/<[^>]+>/g, "").slice(0, 120)} | 답 ${r.answer}`);
}
console.log(`다시 셈 유형 ${seen.size}가지`);
if (failures) { console.log(`${failures}개 실패`); process.exit(1); }
console.log("COURSE3_A4_OK");
