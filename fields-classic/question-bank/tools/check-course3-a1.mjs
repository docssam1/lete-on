// 3과정 A1 답 다시 셈: node fields-classic/question-bank/tools/check-course3-a1.mjs
// 생성기가 낸 답을 문제 글·meta의 수로 처음부터 다시 구해(하나씩 세기·섞어 보기) 맞는지 본다.
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { COURSE3_A1_GENERATORS: G } = await import(path.join(root, "course3-a1-generators.js"));
const N = Number(process.env.N || 300);
let failures = 0;
const fail = (m) => { failures += 1; if (failures < 30) console.log("FAIL", m); };
// 답 글 → 수(대분수 「7 3/5」·분수 「3/4」·소수)
const val = (t) => { t = String(t).replace(/[^\d./ ]/g, " ").trim().split(/\s+(?=\d+\/)|\s+/).join(" "); const m = t.match(/^(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?$|^(\d+)\/(\d+)$/); if (!m) return NaN; return m[1] !== undefined ? +m[1] + (m[2] ? m[2] / m[3] : 0) : m[4] / m[5]; };
const nums = (s) => (String(s).match(/\d+(?:\.\d+)?/g) || []).map(Number);
const near = (a, b) => Math.abs(a - b) < 1e-9;
const count = (a, b, ok) => { let c = 0; for (let n = a; n <= b; n += 1) if (ok(n)) c += 1; return c; };
const first = (a, ok) => { for (let n = a; n < 1e6; n += 1) if (ok(n)) return n; return null; };
const CHECK = {
  "qr-count": (r) => count(1, 5000, (n) => Math.floor(n / r.meta.d) === n % r.meta.d) === val(r.answer),
  "qr-above": (r) => count(r.meta.low + 1, 5000, (n) => Math.floor(n / r.meta.d) === n % r.meta.d) === val(r.answer),
  "qr-two-digit": (r) => { const { dd, m, r: rr } = r.meta; const l = []; for (let n = 10; n <= 99; n += 1) if (Math.floor(n / dd) === n % dd && n % m === rr) l.push(n); return l.length === 1 && l[0] === val(r.answer); },
  "rem-upto": (r) => count(1, r.meta.N, (n) => n % r.meta.d === r.meta.r) === val(r.answer),
  "rem-between": (r) => count(r.meta.a, r.meta.b, (n) => n % r.meta.d === r.meta.r) === val(r.answer),
  "rem-both": (r) => count(1, r.meta.N, (n) => n % r.meta.a === r.meta.rr && n % r.meta.b === r.meta.rr) === val(r.answer),
  "crt-short": (r) => { const { a, b, k } = r.meta; return first(1, (n) => n % a === a - k && n % b === b - k) === val(r.answer); },
  "crt-fourDigit": (r) => { const { a, b, k } = r.meta; return first(1000, (n) => n % a === a - k && n % b === b - k) === val(r.answer); },
  "crt-not": (r) => { const { a, b, ra, rb } = r.meta; return count(1, 100, (n) => n % a !== ra && n % b !== rb) === val(r.answer); },
  "crtd-smallest": (r) => { const { a, b, ra, rb } = r.meta; return first(1, (n) => n % a === ra && n % b === rb) === val(r.answer); },
  "crtd-nth": (r) => { const { a, b, ra, rb, k } = r.meta; let c = 0; for (let n = 1; ; n += 1) if (n % a === ra && n % b === rb && ++c === k) return n === val(r.answer); },
  "crtd-shift": (r) => { const { x, y } = r.meta; return first(1, (n) => (n + x) % y === 0 && (n + y) % x === 0) === val(r.answer); },
  "crtd-three": (r) => { const { a, b, c, ra, rb, rc } = r.meta; return first(1, (n) => n % a === ra && n % b === rb && n % c === rc) === val(r.answer); },
  "skip-called": (r) => { const { N: n, s, start } = r.meta; const seen = new Set(); let p = start; while (!seen.has(p)) { seen.add(p); p = ((p - 1 + s) % n) + 1; } return seen.size === val(r.answer); },
  "skip-missed": (r) => { const { N: n, s, start } = r.meta; const seen = new Set(); let p = start; while (!seen.has(p)) { seen.add(p); p = ((p - 1 + s) % n) + 1; } return n - seen.size === val(r.answer); },
  "pf-consec": (r) => { const { s, e } = r.meta; let t = 0; for (let k = s; k <= e; k += 1) t += 1 / (k * (k + 1)); return near(t, val(r.answer)); },
  "pf-nform": (r) => CHECK["pf-consec"](r),
  "pf-step": (r) => { const { d, s, k } = r.meta; let t = 0; for (let i = 0; i < k; i += 1) t += 1 / ((s + d * i) * (s + d * (i + 1))); return near(t, val(r.answer)); },
  "pf-alt": (r) => { const { k } = r.meta; let t = 0; for (let i = 1; i <= k; i += 1) t += (i % 2 ? 1 : -1) * (2 * i + 1) / (i * (i + 1)); return near(t, val(r.answer)); },
  "pf-triple": (r) => { const { e } = r.meta; let t = 0; for (let i = 1; i <= e; i += 1) t += 2 / (i * (i + 1) * (i + 2)); return near(t, val(r.answer)); },
  "nl-between": (r) => { const { a, b, n, k } = r.meta; return near(a + (b - a) * k / n, val(r.answer)); },
  "nl-outside": (r) => CHECK["nl-between"](r),
  "nl-ratio": (r) => { const { a, b, m, n } = r.meta; return near(a + (b - a) * m / (m + n), val(r.answer)); },
  "conc-mix": (r) => { const { p1, p2, w1, w2 } = r.meta; return near((p1 * w1 + p2 * w2) / (w1 + w2), val(r.answer)); },
  "conc-target": (r) => { const [p1, p2, mid, T] = nums(r.prompt); const x = val(r.answer); return near((p1 * x + p2 * (T - x)) / T, mid); },
  "conc-add-more": (r) => { const [p2, w1, p1, mid] = nums(r.prompt); const x = val(r.answer); return near((p2 * w1 + p1 * x) / (w1 + x), mid); },
  "conc-water": (r) => { const { p, t, w } = r.meta; return near(w * p / (w + val(r.answer)), t); },
  "conc-evaporate": (r) => { const { p, t, w } = r.meta; return near(w * p / (w - val(r.answer)), t); },
  "conc-add-salt": (r) => { const { p, t, w } = r.meta; const x = val(r.answer); return near((w * p / 100 + x) / (w + x) * 100, t); },
  "conc-scoop": (r) => { const { W, out, p, r: rr } = r.meta; return near((p * (W - out) + rr * out) / W, val(r.answer)); },
  "lev-combined": (r) => { const [nb, a, ng, b] = nums(r.prompt); return near((nb * a + ng * b) / (nb + ng), val(r.answer)); },
  "lev-find-avg": (r) => { const [tot, all, nb, a] = nums(r.prompt); const ng = tot - nb, b = val(r.answer); return near((nb * a + ng * b) / tot, all); },
  "lev-find-count": (r) => { const [a, b, all, tot] = nums(r.prompt); const ng = val(r.answer); return near(((tot - ng) * a + ng * b) / tot, all); },
  "lev-pass-fail": (r) => { const [N0, pass, fail, all] = nums(r.prompt); const x = val(r.answer); return near((x * pass + (N0 - x) * fail) / N0, all); },
  "lev-seesaw": (r) => { const [w1, w2, L] = nums(r.prompt); const d = val(r.answer); return near(w1 * d, w2 * (L - d)); },
  "avg-next": (r) => { const { n, avg, up } = r.meta; return near((avg * n + val(r.answer)) / (n + 1), avg + up); },
  "avg-target": (r) => { const { n, avg, goal } = r.meta; return near((avg * n + val(r.answer)) / (n + 1), goal); },
  "gl-lcm": (r) => { const [A, B] = nums(r.answer); const { a, b } = r.meta; const g = (x, y) => (y ? g(y, x % y) : x); return A * b === B * a && A * B / g(A, B) === nums(r.prompt).slice(-1)[0]; }
};
for (const [name, fn] of Object.entries(G)) for (let i = 0; i < N; i += 1) for (const difficulty of [1, 2, 3]) {
  const r = fn({ difficulty }), check = CHECK[r.meta.family];
  if (check && !check(r)) fail(`${name} ${r.meta.family}: ${r.prompt.replace(/<[^>]+>/g, "").slice(0, 110)} | 답 ${r.answer}`);
}
const covered = new Set(Object.keys(CHECK));
console.log(`다시 셈 유형 ${covered.size}가지`);
if (failures) { console.log(`${failures}개 실패`); process.exit(1); }
console.log("COURSE3_A1_OK");
