// 부력: 다른 길로 다시 센다 — 물 1 mL씩 넘치게 해서 저울 눈금을 줄이고, 짐은 하나씩 올려 본다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  const lift = (W, mL) => { let w = W; for (let i = 0; i < mL; i++) w -= 1; return w; }, swim = (total, V) => { let v = 0; while (v < V && v < total) v++; return v < V; }, all = (a) => a.reduce((o, x) => o.concat(o.map((s) => [...s, x])), [[]]), S = (a) => { let t = 0; for (const x of a) t += x; return t; };
  const VOL = { iron: 25, stone: 75, glass: 80, clay: 110, snake: 110, eraser: 150, mango: 190 }, dens = { iron: [7, 9], stone: [2.4, 3], glass: [2.3, 2.8], clay: [1.6, 2.1], snake: [1.6, 2.1], eraser: [1.1, 1.6], mango: [1, 1.1] };
  for (const k in VOL) { add(); const d = 200 / P.THINGS[k].V; if (P.THINGS[k].V !== VOL[k] || d < dens[k][0] || d > dens[k][1]) no("물건의 부피", k, d); }
  for (const s of P.SHIPS) { add(); if (s.S >= s.V) no("빈 배가 가라앉음", s); }
  P.LOCKS.forEach((q) => { add(); let k = 0, v = q.V0; while (v <= q.W + q.key) { v += q.up; k++; } if (k !== P.minWide(q) || k < 1 || k > P.KMAX || q.V0 + q.up * (k - 1) === q.W + q.key || q.W / q.V0 < 7 || q.W / q.V0 > 8.5) no("자물쇠", q, k); });
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) { const r = O.rng(s * 17 + lv), a = P.dunkPuzzle(lv, r); add(2); const N = [1, 2, 3, 4, 5, 6];
    if (lv < 2) { const ok = [0, ...N].filter((n) => lift(a.W, a.per * n) === a.g && a.per * n === a.c); if (ok.length !== 1 || ok[0] !== a.answer.n || a.g <= 0) no("담그기", a); } else { const ok = a.list.flatMap((b) => N.filter((n) => lift(b.W, b.per * n) === a.g && b.per * n === a.c).map((n) => b.id + n)); if (ok.length !== 1 || ok[0] !== a.answer.b + a.answer.n || a.list.some((b) => b.W <= 6 * b.per)) no("블록과 깊이", a, ok); }
    const h = P.hullPuzzle(lv, r); if (lv === 0) { const ok = all(h.list).filter((x) => h.S + S(x) === h.goal); if (ok.length !== 1 || ok[0].join() !== h.answer.on.join() || !swim(h.S + S(h.list), h.V)) no("빨간 선", h); } else if (lv === 1) { const ok = all(h.list).filter((x) => swim(h.S + S(x), h.V)), top = Math.max(...ok.map(S)), b = ok.filter((x) => S(x) === top); if (b.length !== 1 || b[0].join() !== h.answer.on.join() || all(h.list).some((x) => h.S + S(x) === h.V)) no("가장 무거운 짐", h); } else { const ok = P.SHIPS.filter((x) => swim(x.S + S(h.load), x.V)).sort((x, y) => x.V - y.V); if (ok[0].id !== h.answer.ship || S(h.load) !== h.C) no("가장 작은 배", h); }
    const z = P.scaleQuiz(lv, 5, r); if (z.length !== 5) no("물속 저울 문제 수"); for (const q of z) { add(); const w = (o) => lift(o.W, o.V), side = (x, y) => (x > y ? "l" : x < y ? "r" : "same");
      if (q.type === "one" && (q.a !== side(w(q.l), w(q.r)) || q.l.W !== q.r.W)) no("한 쌍", q); if (q.type === "all" && (q.list.filter((k) => lift(200, VOL[k]) < lift(200, VOL[q.ref])).join() !== q.a.join() || !q.a.length || q.a.length === q.list.length)) no("모두 고르기", q); if (q.type === "order") { const v = q.answer.order.map((i) => lift(200, VOL[q.list[i]])); if (v.length !== 4 || v.some((x, i) => i && x >= v[i - 1])) no("차례", q); } if (q.type === "flip" && (q.a !== side(w(q.l), w(q.r)) || q.a === "same" || q.l.W <= q.r.W)) no("뒤집기", q); if (q.type === "mate") { const ok = q.list.filter((o) => w(o) === w(q.l)); if (ok.length !== 1 || ok[0].key !== q.a) no("짝", q); } } }
  const num = (t) => [...t.matchAll(/\d+/g)].map((m) => +m[0]);
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["dunk", "scales", "hull"]) { const p = g[id](O.rng(s * 43)); p.items.forEach(([a, b], i) => { add(); const t = strip(a), c = strip(b), k = strip(p.keys[i]); let m; const bad = (n) => no(n, t, k);
    if ((m = t.match(/^블록이 (\d)칸 잠겼어요\. 한 칸에 물이 (\d+)/))) { if (!k.endsWith(`= ${m[1] * m[2]} mL`)) bad("넘친 물"); }
    else if ((m = t.match(/물 밖에서 (\d+) g이던 블록을 담갔더니 물이 (\d+)/))) { if (!k.endsWith(`= ${lift(+m[1], +m[2])} g`)) bad("눈금"); }
    else if ((m = t.match(/한 칸이 (\d+) mL인 가를 (\d)칸, 한 칸이 (\d+) mL인 나를 (\d)칸/))) { if (k[0] !== (m[1] * m[2] > m[3] * m[4] ? "가" : "나")) bad("더 넘친 쪽"); }
    else if ((m = t.match(/눈금이 (\d+) g에서 (\d+) g으로/))) { if (!k.includes(`= ${m[1] - m[2]} mL`)) bad("컵 색칠"); }
    else if ((m = t.match(/^물 밖에서 (\d+) g인 블록이에요\. 한 칸에 (\d+) mL씩 넘쳐요\. (\d)칸/))) { if (!k.endsWith(`= ${lift(+m[1], m[2] * m[3])} g`)) bad("눈금 셈"); }
    else if ((m = t.match(/^(\d+) g 블록의 저울 눈금이 (\d+) g이 되게.*한 칸에 (\d+)/))) { let n = 0; while (lift(+m[1], n * m[3]) > +m[2]) n++; if (!k.endsWith(`= ${n}칸`)) bad("칸 수"); }
    else if ((m = t.match(/돌멩이는 물 밖에서 (\d+) g, 물속에 모두 담그면 (\d+)/))) { if (!k.endsWith(`= ${m[1] - m[2]} mL`)) bad("돌 부피"); }
    else if ((m = t.match(/저울 눈금은 (\d+) g, 넘친 물은 (\d+)/))) { if (!k.endsWith(`= ${+m[1] + +m[2]} g`)) bad("물 밖 무게"); }
    else if ((m = t.match(/^(\d)칸 담갔을 때 저울은 (\d+) g이었어요\. 한 칸에 (\d+) mL씩 넘쳐요\. (\d)칸 더/))) { if (!k.includes(`= ${lift(+m[2], m[3] * m[4])} g, 물 밖`) || !k.endsWith(`= ${+m[2] + m[3] * m[1]} g`)) bad("더 담그기"); }
    else if ((m = t.match(/부피가 (\d+) mL이고 물 밖에서 (\d+) g인/))) { const w = m[2] - m[1], d = m[2] / m[1]; if (!k.includes(`= ${w} g, 처음의 ${d}분의 ${d - 1}`)) bad("몇 분의 몇"); }
    else if (/둘 다 200 g이라 수평이에요/.test(t)) { const [x, y] = [...c.matchAll(/([가-힣 ]+) (\d+) mL/g)].map((v) => [v[1].trim(), +v[2]]); if (!k.startsWith(`${x[1] < y[1] ? x[0] : y[0]}.`)) bad("내려가는 쪽"); }
    else if ((m = t.match(/^(.+?)[은는] (\d+) mL, (.+?)[은는] (\d+) mL예요\. 무게는 같아요/))) { if (!k.startsWith(`${+m[2] < +m[4] ? m[1] : m[3]} 쪽`)) bad("막대 그리기"); }
    else if ((m = t.match(/가는 물을 (\d+) mL, 나는 (\d+) mL 밀어내요/))) { if (k[0] !== (+m[1] > +m[2] ? "가" : "나")) bad("더 떠받쳐지는 쪽"); }
    else if ((m = t.match(/^200 g짜리 (.+?) (\d+) mL와 (.+?) (\d+) mL예요/))) { if (k !== `${m[1]} 200 − ${m[2]} = ${lift(200, +m[2])} g, ${m[3]} 200 − ${m[4]} = ${lift(200, +m[4])} g`) bad("물속 무게"); }
    else if (/무거운 것부터 차례대로/.test(t)) { const v = k.split(", ").map((n) => +c.match(new RegExp(`${n} (\\d+) mL`))[1]); if (v.length !== 4 || v.some((x, j) => j && x <= v[j - 1])) bad("무거운 차례"); }
    else if ((m = t.match(/^왼쪽에 (\d+) g에 (\d+) mL인 블록을 달았어요\. 오른쪽 블록은 (\d+) g에 (\d+)/))) { const x = m[1] - m[2], y = m[3] - m[4]; if (k !== `왼쪽이 ${x - y} g. ${x} g과 ${y} g`) bad("차이"); }
    else if ((m = t.match(/^(\d+) g에 (\d+) mL인 블록과 물속에서 수평/))) { const ok = [...c.matchAll(/(가|나|다) (\d+) g, (\d+) mL/g)].filter((v) => v[2] - v[3] === m[1] - m[2]); if (ok.length !== 1 || k[0] !== ok[0][1]) bad("수평 짝"); }
    else if ((m = t.match(/^가는 (\d+) g에 (\d+) mL, 나는 (\d+) g에 (\d+) mL/))) { const x = m[1] - m[2], y = m[3] - m[4]; if (!k.startsWith(`물 밖 ${+m[1] > +m[3] ? "가" : "나"}, 물속 ${x > y ? "가" : "나"}.`)) bad("물 밖과 물속"); }
    else if ((m = t.match(/^(\d+) g 배에 (.+) 짐을 실었어요\. 배가 밀어낸/))) { if (!k.endsWith(`= ${+m[1] + S(num(m[2]))} mL`)) bad("밀어낸 물"); }
    else if ((m = t.match(/모두 (\d+) g이에요\. 물 표면이 닿는/))) { if (!k.startsWith(`${m[1]} 눈금`)) bad("물 표면"); }
    else if ((m = t.match(/^물을 (\d+) mL까지 밀어낼 수 있는 배예요\. 배와 짐이 모두 (\d+)/))) { if (!k.startsWith(swim(+m[2], +m[1]) ? "떠요" : "가라앉아요")) bad("뜰까"); }
    else if ((m = t.match(/^빈 배는 (\d+) g이에요\. 짐 (.+)을 실었어요\. 빨간 선 (\d+)/))) { if (!k.endsWith(`= ${m[3] - m[1] - S(num(m[2]))} g`)) bad("더 실을 짐"); }
    else if ((m = t.match(/^배는 (\d+) g이고 물을 (\d+) mL까지 밀어낼 수 있어요\. 짐 (.+)을 실으면/))) { const w = +m[1] + S(num(m[3])); if (!k.endsWith(`= ${w} g, ${swim(w, +m[2]) ? "떠요" : "가라앉아요"}`)) bad("실으면"); }
    else if ((m = t.match(/^(\d+) g 배가 물을 (\d+) mL까지.*50 g짜리/))) { let n = 0; while (swim(+m[1] + 50 * (n + 1), +m[2])) n++; if (!k.endsWith(`이라 ${n}개`)) bad("상자 수"); }
    else if ((m = t.match(/^배 (\d+) g, 밀어낼 수 있는 물 (\d+) mL/))) { const top = Math.max(...all(num(c)).filter((x) => swim(+m[1] + S(x), +m[2])).map(S)); if (!k.endsWith(`= ${top} g`)) bad("가장 무거운 짐"); }
    else if ((m = t.match(/^짐 (.+)을 띄울 수 있는 가장 작은 배/))) { const w = S(num(m[1])), ok = [...c.matchAll(/(작은 배|중간 배|아주 큰 배|큰 배) (\d+) g, (\d+) mL/g)].filter((v) => swim(w + +v[2], +v[3])).sort((x, y) => x[3] - y[3]); if (!k.startsWith(`${ok[0][1]}.`)) bad("작은 배"); }
    else if ((m = t.match(/가로 (\d+) cm, 세로 (\d+) cm, 높이 (\d+) cm인 쇠상자 배의 무게는 (\d+)/))) { let n = 0; while (swim(+m[4] + 50 * (n + 1), m[1] * m[2] * m[3])) n++; if (!k.endsWith(`이라 ${n}개`)) bad("쇠상자"); }
    else if ((m = t.match(/^(\d+) g 쇠판이 처음에는 물을 (\d+) mL 밀어내요\. 한 번 넓게 펼 때마다 (\d+)/))) { let n = 0, v = +m[2]; while (!swim(+m[1], v)) { v += +m[3]; n++; } if (!k.endsWith(`= ${v}이라 ${n}번`)) bad("쇠판 펴기"); }
    else no("다시 풀지 않은 문항", id, t); }); } }
}
