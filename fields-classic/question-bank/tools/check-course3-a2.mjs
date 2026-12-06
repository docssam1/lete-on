// 3과정 A2 답 다시 셈: node fields-classic/question-bank/tools/check-course3-a2.mjs
// 생성기가 낸 답을 meta·문제 글의 수로 처음부터 다시 구해(긴 나눗셈·하나씩 세기·대입·흉내 내기) 맞는지 본다.
// 생성기와 다른 길로 구한다 — 같은 식을 다시 쓰면 같은 실수를 못 잡는다.
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { COURSE3_A2_GENERATORS: G } = await import(path.join(root, "course3-a2-generators.js"));
const N = Number(process.env.N || 300);
let failures = 0;
const fail = (m) => { failures += 1; if (failures < 30) console.log("FAIL", m); };
const g2 = (x, y) => (y ? g2(y, x % y) : Math.abs(x));
const l2 = (x, y) => (x / g2(x, y)) * y;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const count = (a, b, ok) => range(a, b).filter(ok).length;
const divisors = (n) => range(1, n).filter((d) => n % d === 0);
const near = (a, b) => Math.abs(a - b) < 1e-9;
// 답 글 → 수 목록(−, 대분수 「3 3/19」, 분수 「14/99」)
const vals = (t) => (String(t).replace(/−/g, "-").match(/-?\d+ \d+\/\d+|-?\d+\/\d+|-?\d+(?:\.\d+)?/g) || []).map((x) => {
  const neg = x.startsWith("-"), y = x.replace("-", ""); let v;
  if (y.includes(" ")) { const [w, f] = y.split(" "); const [p, q] = f.split("/"); v = +w + p / q; } else if (y.includes("/")) { const [p, q] = y.split("/"); v = p / q; } else v = +y;
  return neg ? -v : v;
});
const one = (t) => vals(t)[0];
const sameSet = (a, b) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => near(v, [...b].sort((x, y) => x - y)[i]));
// 긴 나눗셈으로 소수 자리를 하나씩 낸다
const digitsOf = (p, d, n) => { const out = []; let r = p % d; for (let i = 0; i < n; i += 1) { r *= 10; out.push(Math.floor(r / d)); r %= d; } return out; };
const onlyTwoFive = (d) => { while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
const reducedDen = (a, d) => d / g2(a, d);
const fill = (shown, a, b) => +shown.replace("□", a).replace("△", b ?? "");
const v5 = (n) => { let c = 0; while (n % 5 === 0) { n /= 5; c += 1; } return c; };
const zerosOf = (n) => range(1, n).reduce((s, k) => s + v5(k), 0);
const vp = (n, p) => range(1, n).reduce((s, k) => { let c = 0; while (k % p === 0) { k /= p; c += 1; } return s + c; }, 0);
const CHECK = {
  // ── 1단원
  "dec-block": (r) => { const { p, d } = r.meta, B = r.answer, L = B.length, ds = digitsOf(p, d, L * 6).join(""); return ds === B.repeat(6) && range(1, L - 1).every((k) => ds.slice(0, L * 6 - k) !== ds.slice(k)); },
  "dec-nth": (r) => { const { p, d, n } = r.meta; return digitsOf(p, d, n)[n - 1] === one(r.answer); },
  "dec-to-frac": (r) => { const { top, len } = r.meta, [a, b] = r.answer.split("/").map(Number); return g2(a, b) === 1 && a * (10 ** len - 1) === top * b; },
  "dec-pre-block": (r) => { const { p, d } = r.meta, k = one(r.answer), R = r.answer.split("순환마디 ")[1], ds = digitsOf(p, d, k + R.length * 6).join("");
    const periodicFrom = (s) => ds.slice(s, s + R.length * 5) === ds.slice(s + R.length, s + R.length * 6);
    return ds.slice(k, k + R.length * 6) === R.repeat(6) && (k === 0 || !periodicFrom(k - 1)); },
  "dec-make-finite": (r) => { const { d } = r.meta; return range(1, 5000).find((a) => onlyTwoFive(reducedDen(a, d))) === one(r.answer); },
  "dec-finite": (r) => { const list = r.meta.list.split(",").map((x) => x.split("/").map(Number)), want = list.filter(([, d]) => onlyTwoFive(d)).map(([p, d]) => `${p}/${d}`); return want.join(", ") === r.answer; },
  "div-11-one": (r) => { const ok = range(0, 9).filter((x) => fill(r.meta.shown, x) % 11 === 0); return ok.length === 1 && ok[0] === one(r.answer); },
  "div-11-count": (r) => { let c = 0; for (let a = 0; a <= 9; a += 1) for (let b = 0; b <= 9; b += 1) if (fill(r.meta.shown, a, b) % 11 === 0) c += 1; return c === one(r.answer); },
  "div-ninetyNine": (r) => { const s = []; for (let a = 0; a <= 9; a += 1) for (let b = 0; b <= 9; b += 1) if (fill(r.meta.shown, a, b) % 99 === 0) s.push(a + b); return s.length === 1 && s[0] === one(r.answer); },
  "div-elevenNine": (r) => { const s = []; for (let a = 0; a <= 9; a += 1) for (let b = 0; b <= 9; b += 1) { const n = fill(r.meta.shown, a, b); if (n % 9 === 0 && n % 11 === 0) s.push(a + b); } return s.length === 1 && s[0] === one(r.answer); },
  "dv-tau": (r) => divisors(r.meta.n).length === one(r.answer),
  "dv-three": (r) => count(1, r.meta.N, (n) => divisors(n).length === 3) === one(r.answer),
  "dv-odd": (r) => { const open = new Array(r.meta.N + 1).fill(false); for (let k = 1; k <= r.meta.N; k += 1) for (let m = k; m <= r.meta.N; m += k) open[m] = !open[m]; return open.filter(Boolean).length === one(r.answer); },
  "dv-four": (r) => count(1, r.meta.N, (n) => divisors(n).length === 4) === one(r.answer),
  "dv-most": (r) => { const { lo, hi } = r.meta, t = range(lo, hi).map((n) => [n, divisors(n).length]), best = Math.max(...t.map((x) => x[1])), [n0, c] = vals(r.answer); return c === best && t.find((x) => x[1] === best)[0] === n0; },
  "dv-abcabc": (r) => { const n = +`${r.meta.abc}${r.meta.abc}`, [m, c] = vals(r.answer); return n === r.meta.abc * m && c === divisors(n).length; },
  "fz-count": (r) => zerosOf(r.meta.n) === one(r.answer),
  "fz-smallest": (r) => range(1, 400).find((n) => zerosOf(n) === r.meta.k) === one(r.answer),
  "fz-nines": (r) => range(1, 400).find((n) => zerosOf(n) === r.meta.k) === one(r.answer),
  "fz-how-many": (r) => count(1, 400, (n) => zerosOf(n) === r.meta.k) === one(r.answer),
  "fz-power": (r) => vp(r.meta.n, r.meta.p) === one(r.answer),
  // ── 2단원
  "glp-productLcm": (r) => { const { A, B } = r.meta, P = A * B, L = l2(A, B), s = []; for (let x = 10; x <= 99; x += 1) for (let y = x; y <= 99; y += 1) if (x * y === P && l2(x, y) === L) s.push([x, y]); const [a, b] = vals(r.answer); return s.length === 1 && s[0][0] === a && s[0][1] === b; },
  "glp-productGcd": (r) => { const { A, B } = r.meta, P = A * B, G0 = g2(A, B), s = []; for (let x = 10; x <= 99; x += 1) for (let y = x; y <= 99; y += 1) if (x * y === P && g2(x, y) === G0) s.push([x, y]); const [a, b] = vals(r.answer); return s.length === 1 && s[0][0] === a && s[0][1] === b; },
  "glp-sum-gcd": (r) => { const { S, G: G0 } = r.meta, s = []; for (let x = 10; x <= 99; x += 1) { const y = S - x; if (y > x && y <= 99 && g2(x, y) === G0) s.push(x, y); } return sameSet(s, vals(r.answer)) && s.join() === vals(r.answer).join(); },
  "glp-diff-lcm": (r) => { const { A, B } = r.meta, D = B - A, L = l2(A, B), s = range(1, 2000).filter((x) => l2(x, x + D) === L); const [a, b] = vals(r.answer); return s.length === 1 && s[0] === a && a + D === b; },
  "glp-gcd-multiple": (r) => { const { base, G: G0, m } = r.meta, s = range(10, 99).filter((x) => g2(base, x) === G0 && (base + x) % m === 0); return s.length === 1 && s[0] === one(r.answer); },
  "glp-frac": (r) => { const { p1, q1, p2, q2 } = r.meta; let best = null; for (let v = 1; v <= 60; v += 1) for (let u = 1; u <= 3000; u += 1) { if ((u * p1) % (v * q1) || (u * p2) % (v * q2)) continue; if (!best || u / v < best) best = u / v; break; } return near(best, one(r.answer)); },
  "lc-meet": (r) => { const ts = r.meta.ts.split(",").map(Number), T = r.meta.T; let first = 0, c = 0; for (let t = 1; t <= T; t += 1) if (ts.every((x) => t % x === 0)) { c += 1; if (!first) first = t; } const [a, b] = vals(r.answer); return first === a && c === b; },
  "lc-lights": (r) => { const { a, a0, b, b0 } = r.meta, L = l2(a + a0, b + b0); let c = 0; for (let t = 0; t < L; t += 1) { const onA = t % (a + a0) < a, onB = t % (b + b0) < b; if (onA && onB) c += 1; } return c === one(r.answer); },
  "lc-rest": (r) => { const { w1, r1, w2, r2 } = r.meta; let c = 0; for (let d = 0; d < 365; d += 1) if (d % (w1 + r1) >= w1 && d % (w2 + r2) >= w2) c += 1; return c === one(r.answer); },
  "lc-gears": (r) => { const t = r.meta.t.split(",").map(Number); for (let teeth = 1; ; teeth += 1) if (t.every((x) => teeth % x === 0)) return teeth / t[0] === one(r.answer); },
  "lc-trains": (r) => { const { a, b, mins } = r.meta; return count(0, mins, (m) => m % a === 0 && m % b === 0) === one(r.answer); },
  "lc-cube": (r) => { const d = r.meta.d.split(",").map(Number), side = range(1, 1000).find((s) => d.every((x) => s % x === 0)), [a, b] = vals(r.answer); return side === a && (side ** 3) / (d[0] * d[1] * d[2]) === b; },
  "lc-groups": (r) => { const g = r.meta.g.split(",").map(Number), { r: rr, lo, hi } = r.meta, s = range(lo + 1, hi - 1).filter((n) => g.every((x) => n % x === rr)); return s.length === 1 && s[0] === one(r.answer); },
  "eu-euclid": (r) => Math.max(...divisors(Math.min(r.meta.A, r.meta.B)).filter((d) => r.meta.A % d === 0)) === one(r.answer),
  "eu-reduce": (r) => { const { A, B } = r.meta, [a, b] = r.answer.split("/").map(Number); return g2(a, b) === 1 && a * A === b * B; },
  "eu-same-rem": (r) => count(2, r.meta.y, (n) => r.meta.x % n === r.meta.y % n) === one(r.answer),
  "eu-with-rem": (r) => { const xs = r.meta.xs.split(",").map(Number), rs = r.meta.rs.split(",").map(Number), s = range(1, 2000).filter((m) => xs.every((x, i) => x % m === rs[i])); return s.length && Math.max(...s) === one(r.answer); },
  "eu-share": (r) => { const it = r.meta.items.split(",").map(Number), k = Math.max(...range(1, it[0]).filter((d) => it.every((x) => x % d === 0))), [a, b] = vals(r.answer); return k === a && it[0] / k === b; },
  "eu-posts": (r) => { const { W, H } = r.meta, g = Math.max(...range(1, Math.min(W, H)).filter((d) => W % d === 0 && H % d === 0)), [a, b] = vals(r.answer); return g === a && 2 * (W + H) / g === b; },
  "eu-fill-box": (r) => { const box = r.meta.box.split(",").map(Number), g = Math.max(...range(1, Math.min(...box)).filter((d) => box.every((x) => x % d === 0))), [a, b] = vals(r.answer); return g === a && box.reduce((s, x) => s * x, 1) / g ** 3 === b; },
  // ── 3단원
  "eq-solve": (r) => { const { a, b, c, d } = r.meta, x = one(r.answer); return a * x + b === c * x + d; },
  "eq-bracket": (r) => { const [a, b, c, d, rhs] = vals(r.prompt.replace(/x/g, "")); const x = one(r.answer); return a * (x + b) - c * (x - d) === rhs; },
  "eq-fraction": (r) => { const { p, r: q0 } = r.meta, rhs = vals(r.prompt.split("=")[1])[0], x = one(r.answer); return near(x / p + x / q0, rhs); },
  "eq-param": (r) => { const { a, s, b } = r.meta, k = one(r.answer); return a * s - k === b; },
  "eq-many": (r) => { const { c, d } = r.meta, [a, b] = vals(r.answer); return [-3, 0, 2, 7].every((x) => a * x + b === c * x + d); },
  "eq-none": (r) => { const { c, d } = r.meta, [a, b] = vals(r.answer); return a === c && b === d && r.answer.includes("≠"); },
  "ew-share": (r) => { const { a, b, left, short } = r.meta, [n, total] = vals(r.answer); return a * n + left === total && b * n - short === total; },
  "ew-bags": (r) => { const { a, b, r: rr } = r.meta, left = vals(r.prompt)[1], [n, total] = vals(r.answer); return b * n + left === total && a * (n - 2) + rr === total && rr > 0 && rr < a; },
  "ew-chain": (r) => { const [m2, k2, m1, k1, S] = vals(r.prompt); const a = one(r.answer), b = (a - k2) / m2, c = (b - k1) / m1; return Number.isInteger(b) && Number.isInteger(c) && a + b + c === S; },
  "ew-angles": (r) => { const { p, d } = r.meta, C = one(r.answer), A = C / p; return A + (A + d) + C === 180; },
  "ew-exchange": (r) => { const { T, give, dc } = r.meta, A = one(r.answer), B = (T - A - dc) / 2; return Number.isInteger(B) && A - give === B + give && A + B + (B + dc) === T; },
  "ew-classes": (r) => { const { d1, d2, d3, total } = r.meta, n = one(r.answer); return n + (n + d1) + (n - d2) + (n + d3) === total; },
  "ew-trees": (r) => { const { g1, g2: gg, more, fewer } = r.meta, L = one(r.answer); return L % g1 === 0 && L % gg === 0 && L / gg + more === L / g1 - fewer; },
  "rs-chase": (r) => { const { v1, v2 } = r.meta, D = vals(r.prompt)[2]; let gap = D, t = 0; while (gap > 0) { gap -= v1 - v2; t += 1; } return gap === 0 && t === one(r.answer); },
  "rs-toward": (r) => { const { v1, v2 } = r.meta, D = vals(r.prompt)[0]; let a = 0, b = D, t = 0; while (a < b) { a += v1; b -= v2; t += 1; } return a === b && t === one(r.answer); },
  "rs-circle": (r) => { const { v1, v2, C } = r.meta, [opp, same] = vals(r.answer); return near((v1 + v2) * opp, C) && near((v1 - v2) * same, C); },
  "rs-boat": (r) => { const { b, w, D } = r.meta, [up, down] = vals(r.answer); return near((b - w) * up, D) && near((b + w) * down, D); },
  "rs-candle": (r) => { const { L1, L2, r1, r2 } = r.meta, t = one(r.answer); return near(L1 * 10 - r1 * t, L2 * 10 - r2 * t) && L1 * 10 - r1 * t > 0; },
  "rs-tanks": (r) => { const { A0, B0, a, b } = r.meta, t = one(r.answer); return A0 + a * t === B0 - b * t && B0 - b * t > 0; },
  "rs-train": (r) => { const { L, Lt, v } = r.meta, t = one(r.answer); return v * t === L + Lt; },
  "rs-save": (r) => { const { A0, B0, a, b } = r.meta; let A = A0, B = B0, m = 0; while (B < A) { A += a; B += b; m += 1; } return A === B && m === one(r.answer); },
  // ── 4단원
  "co-distance": (r) => { const { a, b } = r.meta; return count(a, b - 1, () => true) === one(r.answer); },
  "co-mid": (r) => { const { a, b } = r.meta, m = one(r.answer); return near(m - a, b - m); },
  "co-divide": (r) => { const { a, b, m, n } = r.meta, P = one(r.answer); return near((P - a) * n, (b - P) * m) && P > a && P < b; },
  "co-find-end": (r) => { const { a, b } = r.meta, M = vals(r.prompt)[1], B = one(r.answer); return B === b && near((a + B) / 2, M); },
  "co-equal-gap": (r) => { const { start, g, k, which } = r.meta, end = start + g * k, P = one(r.answer); return near(P, start + (end - start) * which / k); },
  "co-move": (r) => { const { s0, dir, amt } = r.meta; let x = s0; const step = (dir === "양" ? 1 : -1) * Math.sign(amt); for (let i = 0; i < Math.abs(amt); i += 1) x += step; return x === one(r.answer); },
  "ab-solve": (r) => { const { a, b } = r.meta; return sameSet(range(-80, 80).filter((x) => Math.abs(x - a) === b), vals(r.answer)); },
  "ab-count": (r) => { const { n, le } = r.meta; return count(-80, 80, (x) => (le ? Math.abs(x) <= n : Math.abs(x) < n)) === one(r.answer); },
  "ab-min-sum": (r) => { const { a, b } = r.meta; let m = Infinity; for (let x = -100; x <= 100; x += 0.5) m = Math.min(m, Math.abs(x - a) + Math.abs(x - b)); return m === one(r.answer); },
  "ab-min-count": (r) => { const { a, b } = r.meta; return count(-100, 100, (x) => Math.abs(x - a) + Math.abs(x - b) === b - a) === one(r.answer); },
  "ab-nested": (r) => { const { a, b } = r.meta; return sameSet(range(-80, 80).filter((x) => Math.abs(Math.abs(x) - a) === b), vals(r.answer)); },
  "ab-compare": (r) => { const xs = r.meta.xs.split(",").map(Number), far = xs.slice().sort((x, y) => Math.abs(y) - Math.abs(x)); return Math.abs(far[0]) > Math.abs(far[1]) && far[0] === one(r.answer); },
  "ab-range": (r) => { const { a, b, c } = r.meta, k = one(r.answer); return [0.25, 0.5, 0.75].every((t) => { const x = a + (b - a) * t; return near(Math.abs(x - a) + Math.abs(x - b) + Math.abs(x - c), k - x); }); },
  "ab-pair": (r) => { const { k, m } = r.meta, s = range(-60, 60).filter((a) => [k, -k].some((b) => Math.abs(a + b) === m)); return sameSet(s, vals(r.answer)); },
  "ab-gauss": (r) => { const v = r.meta.vals.split(",").map(Number); let s = 0; for (const x of v) { let n = 100; while (n > x) n -= 1; s += n; } return s === one(r.answer); }
};
const seen = new Set();
for (const [name, fn] of Object.entries(G)) for (let i = 0; i < N; i += 1) for (const difficulty of [1, 2, 3]) {
  const r = fn({ difficulty }), check = CHECK[r.meta.family];
  seen.add(r.meta.family);
  if (!check) { fail(`${name} ${r.meta.family}: 다시 셈 규칙 없음`); continue; }
  if (!check(r)) fail(`${name} ${r.meta.family}: ${r.prompt.replace(/<[^>]+>/g, "").slice(0, 110)} | 답 ${r.answer}`);
}
console.log(`다시 셈 유형 ${seen.size}가지`);
if (failures) { console.log(`${failures}개 실패`); process.exit(1); }
console.log("COURSE3_A2_OK");
