// 미션 1 「비밀 연구소의 보석 상자」 문제 만들기와 풀이.
// 상자마다 남거나 모자란 수(차)를 보고, 합이 0이 되는 상자끼리 묶을수록 적게 옮긴다 → 최소 횟수 = 안 맞는 상자 수 − 묶음 수.
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const NAMES = ["A", "B", "C", "D"];
const sum = (a) => a.reduce((p, c) => p + c, 0);
/** 최소 횟수와 그 순서 [{from, to, n}] */
export function solve(boxes) {
  const t = sum(boxes) / boxes.length, idx = boxes.map((v, i) => i).filter((i) => boxes[i] !== t);
  let best = null;
  const groups = (rest, acc) => { if (!rest.length) { if (!best || acc.length > best.length) best = acc; return; } const [f, ...o] = rest; for (let m = 0; m < 1 << o.length; m++) { const g = [f, ...o.filter((_, i) => m >> i & 1)]; if (g.length > 1 && sum(g.map((i) => boxes[i] - t)) === 0) groups(rest.filter((i) => !g.includes(i)), [...acc, g]); } };
  groups(idx, []);
  const moves = [];
  for (const g of best || []) { const d = Object.fromEntries(g.map((i) => [i, boxes[i] - t])); for (;;) { const from = g.filter((i) => d[i] > 0).sort((a, b) => d[b] - d[a])[0], to = g.filter((i) => d[i] < 0).sort((a, b) => d[a] - d[b])[0]; if (from === undefined) break; const n = Math.min(d[from], -d[to]); moves.push({ from, to, n }); d[from] -= n; d[to] += n; } }
  return { target: t, total: sum(boxes), min: moves.length, moves };
}
export const LEVELS = ["쉬움", "보통", "어려움"];
export function make(r, lv) {
  const int = (a, b) => a + Math.floor(r() * (b - a + 1));
  for (;;) {
    let t, d;
    if (lv === 0) { t = int(4, 9); if (r() < 0.35) { const x = int(1, Math.min(4, t - 1)); d = [x, -x, 0]; } else { const a = int(1, 3), b = int(1, 3); d = r() < 0.6 ? [a + b, -a, -b] : [-(a + b), a, b]; } }
    else if (lv === 1) { t = 5 * int(3, 7) + (r() < 0.5 ? 0 : int(1, 4)); const a = int(2, 9), b = int(6, 14); d = r() < 0.6 ? [a + b, -a, -b] : [-(a + b), a, b]; }
    else if (r() < 0.5) { t = int(9, 20); const a = int(2, 8), b = int(2, 8); d = [a, -a, b, -b]; }
    else { t = int(12, 20); const a = int(2, 6), b = int(2, 6), c = int(1, 5); d = [a + b + c, -a, -b, -c]; if (r() < 0.4) d = d.map((x) => -x); }
    const o = d.map((x) => [r(), t + x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
    if (o.every((v) => v > 0) && new Set(o).size > 1 && (lv < 2 || new Set(o).size === 4)) return { boxes: o, ...solve(o) };
  }
}
export function problems(lv, count, seed) { const r = rng(seed), seen = new Set(), out = []; for (let i = 0; i < 3000 && out.length < count; i++) { const p = make(r, lv), k = [...p.boxes].sort().join(); if (!seen.has(k)) { seen.add(k); out.push(p); } } return out; }
const ga = (n) => `${n}개`;
/** 열쇠(힌트) 세 개: 전체와 한 상자의 수 → 남고 모자란 수 → 옮기는 순서 */
export function hints(p) {
  const N = p.boxes.length;
  return [
    `보석은 모두 ${p.boxes.join(" + ")} = ${ga(p.total)}예요. 상자가 ${N}개니까 한 상자에 ${ga(p.target)}씩 담아요.`,
    p.boxes.map((v, i) => `${NAMES[i]}는 ${v === p.target ? "딱 맞아요" : v > p.target ? `${ga(v - p.target)} 남아요` : `${ga(p.target - v)} 모자라요`}`).join(". ") + ".",
    p.moves.map((m, i) => `${i + 1}번째: ${NAMES[m.from]}에서 ${NAMES[m.to]}로 ${ga(m.n)}`).join(". ") + "."
  ];
}
