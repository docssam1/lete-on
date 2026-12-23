// 연산 게임 세 가지의 문제 만들기(원장 2026-12-23 「3,4,5,6 수로 가르기 연습 · 두 보석의 수를 같게 만들기(차이의 절반) · 몇 개 더 많게 가르기」).
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1)), pick = (r, a) => a[Math.floor(r() * a.length)];
export const GAMES = [
  { id: "split", name: "똑같이 가르기", note: "3, 4, 5, 6으로 나눠요", trick: "한 바퀴에 상자 수만큼 써요. 몇 바퀴인지 세면 한 상자의 수예요.",
    /** n개로 똑같이: { n, each, total } — 한 바퀴 안에 3·4·5·6이 고루 나오게 차례(k)를 받는다 */
    make(r, lv, k = 0) { const n = [3, 4, 5, 6][k % 4], each = lv === 0 ? int(r, 2, 8) : lv === 1 ? int(r, 4, 11) : int(r, 8, 15); return { n, each, total: n * each, key: `${n}x${each}` }; } },
  { id: "even", name: "두 상자 같게 만들기", note: "차이의 절반을 주고받아요", trick: "두 수의 차이를 구하고, 그 절반만 옮겨요.",
    make(r, lv) { const h = lv === 0 ? int(r, 1, 4) : lv === 1 ? int(r, 3, 9) : int(r, 7, 14), low = lv === 0 ? int(r, 2, 7) : lv === 1 ? int(r, 5, 18) : int(r, 13, 36), flip = r() < 0.5; return { a: flip ? low + 2 * h : low, b: flip ? low : low + 2 * h, half: h, diff: 2 * h, same: low + h, key: `${low}-${h}-${flip}` }; } },
  { id: "more", name: "몇 개 더 많게 가르기", note: "더 많은 만큼 먼저 담아요", trick: "더 많아야 할 만큼 먼저 담고, 남은 것을 둘로 똑같이 나눠요.",
    make(r, lv) { const k = lv === 0 ? int(r, 1, 4) : lv === 1 ? int(r, 3, 9) : int(r, 6, 16), low = lv === 0 ? int(r, 2, 6) : lv === 1 ? int(r, 5, 14) : int(r, 12, 24), big = pick(r, [0, 1]); return { k, low, high: low + k, total: 2 * low + k, rest: 2 * low, big, key: `${low}-${k}-${big}` }; } }
];
export const gameById = (id) => GAMES.find((g) => g.id === id) || null;
export function gameProblems(id, lv, count, r) { const g = gameById(id), out = [], seen = new Set(); for (let i = 0; i < 4000 && out.length < count; i++) { const p = g.make(r, lv, out.length); if (seen.has(p.key)) continue; seen.add(p.key); out.push(p); } return out; }
