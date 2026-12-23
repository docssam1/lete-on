// node number-escape/check.mjs — 문제마다 「최소 몇 번」을 다른 길(가능한 옮기기를 넓게 다 해 보기)로 다시 찾고, 풀이대로 옮기면 모두 같아지는지 본다.
import { problems, hints, solve, rng } from "./gems.js";
import { GAMES, gameProblems } from "./games.js";
let bad = 0, n = 0; const fail = (m) => { bad++; console.log("✕", m); };
function brute(b) { // 한 번에 한 상자에서 다른 상자로 아무 개수나 — 너비 우선으로 끝까지
  const t = b.reduce((x, y) => x + y) / b.length, done = (s) => s.every((v) => v === t); let lay = [b], seen = new Set([b.join()]);
  for (let d = 0; d < 5; d++) { if (lay.some(done)) return d; const nx = []; for (const s of lay) for (let i = 0; i < s.length; i++) for (let j = 0; j < s.length; j++) if (i !== j) for (let k = 1; k <= s[i]; k++) { const c = [...s]; c[i] -= k; c[j] += k; if (done(c)) return d + 1; const q = c.join(); if (!seen.has(q)) { seen.add(q); nx.push(c); } } lay = nx; if (lay.length > 60000) return null; }
  return null;
}
const mins = {};
for (const lv of [0, 1, 2]) for (let s = 1; s <= 40; s++) for (const p of problems(lv, 12, s * 7919)) {
  n++; const b = [...p.boxes]; p.moves.forEach((m) => { b[m.from] -= m.n; b[m.to] += m.n; if (b[m.from] < 0) fail("모자란 상자에서 꺼냄 " + p.boxes); });
  if (!b.every((v) => v === p.target)) fail("풀이가 안 맞음 " + p.boxes); if (!Number.isInteger(p.target)) fail("똑같이 못 나눔 " + p.boxes); if (hints(p).length !== 3) fail("힌트");
  (mins[lv] ||= new Set()).add(p.min);
  if (s <= 4 && p.boxes.length === 3) { const q = brute(p.boxes); if (q !== p.min) fail(`최소 ${p.min} ≠ ${q}: ${p.boxes}`); }
}
for (const b of [[1, 5, 2, 4], [6, 1, 3, 2], [5, 5, 1, 1], [7, 2, 2, 1]]) if (brute(b) !== solve(b).min) fail("네 상자 " + b);
for (const g of GAMES) for (const lv of [0, 1, 2]) { let most = 0; for (let s = 1; s <= 60; s++) { const list = gameProblems(g.id, lv, 12, rng(s * 977)); most = Math.max(most, list.length); if (list.length < 5) fail(`${g.id} ${lv} 문제가 ${list.length}개뿐`); for (const p of list) { n++;
  if (g.id === "split" && (Array.from({ length: p.n }, () => p.each).reduce((a, b) => a + b, 0) !== p.total || ![3, 4, 5, 6].includes(p.n))) fail("가르기 " + p.key);
  if (g.id === "even") { const [hi, lo] = [Math.max(p.a, p.b), Math.min(p.a, p.b)]; let k = 0; while (hi - k !== lo + k) k++; if (k !== p.half || hi - lo !== p.diff || hi - k !== p.same) fail("같게 만들기 " + p.key); }
  if (g.id === "more") { const ok = []; for (let x = 0; x <= p.total; x++) if (p.total - x - x === p.k) ok.push(x); if (ok.length !== 1 || ok[0] !== p.low || p.low + p.high !== p.total) fail("더 많게 " + p.key); } } } if (most < 8) fail(`${g.id} ${lv} 가짓수 ${most}`); }
console.log(`문제 ${n}개, 틀린 것 ${bad}개, 최소 횟수 갈래`, Object.fromEntries(Object.entries(mins).map(([k, v]) => [k, [...v].sort()]))); process.exit(bad ? 1 : 0);
