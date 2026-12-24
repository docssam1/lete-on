// 얼음 알갱이: 다른 길로 다시 센다 — 크기는 1분마다 4 μm씩 더해 보고, 젓기는 한 번씩 반으로 나눠 보고, 고르기는 아홉 가지를 모두 해 본다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  const PER = { 냉동실: 40, "급속 냉동고": 10, "액체 질소": 1 }, COIN = { 냉동실: 1, "급속 냉동고": 3, "액체 질소": 9 }, NM = { freezer: "냉동실", blast: "급속 냉동고", nitro: "액체 질소" }, mins = (n, cm) => { let m = 0; for (let i = 0; i < cm; i++) m += PER[n]; return m; }, grow = (m) => { let v = 0; for (let i = 0; i < m; i++) v += 4; return v; }, sz = (n, cm) => grow(mins(n, cm)), nine = Object.keys(PER).flatMap((n) => [1, 2, 3].map((cm) => ({ n, cm, s: sz(n, cm) })));
  const halves = (s, g = 0) => { const L = [s]; for (let v = s; ;) { v = v / 2; L.push(v); if (v < 50 || L.length > 14) return L; v += g; } }, best = (lim) => nine.filter((x) => x.s < lim).sort((a, b) => COIN[a.n] - COIN[b.n] || b.cm - a.cm)[0], state = (s) => (s < 50 ? "탱탱해요" : s < 150 ? "조금 물러요" : "흐물흐물해요");
  if (new Set(nine.map((x) => x.s)).size !== 9) no("알갱이 크기가 겹침");
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) { const r = O.rng(s * 17 + lv), a = P.quickPuzzle(lv, r), b = P.stirPuzzle(lv, r); add(2);
    if (lv < 2) { const ok = nine.filter((x) => x.s === a.goal); if (ok.length !== 1 || ok[0].n !== NM[a.answer.k] || ok[0].cm !== a.answer.cm) no("목표 알갱이", a); } else { const w = best(a.goal); if (w.n !== NM[a.answer.k] || w.cm !== a.answer.cm || nine.some((x) => x.s === a.goal)) no("싸고 두껍게", a, w); }
    const h = halves(b.s, b.grow); if (h.length - 1 !== b.answer.n || b.answer.n < 1 || (lv === 2 && (h.some((v) => !Number.isInteger(v)) || halves(b.s).length >= h.length))) no("젓는 수", b, h);
    const Q = P.thawQuiz(lv, 5, r); if (Q.length !== 5) no("녹이기 문제 수", lv); for (const q of Q) { add(); if (q.type === "how" && q.a !== q.k) no("얼린 방법", q); if (q.type === "after" && (q.a === "soft") !== (sz(NM[q.k], 1) >= 150)) no("녹은 모습", q); if (q.type === "pair") { const S = q.list.map((x) => sz(NM[x.k], x.cm)); if (new Set(S).size !== 3 || q.answer.pairs.length !== 3 || new Set(q.answer.pairs.map((v) => v[1])).size !== 3 || q.answer.pairs.some(([i, j]) => q.ways[j] !== i) || q.list.some((x, i) => x.s !== S[i])) no("짝", q); } if (q.type === "order") { const S = q.answer.order.map((i) => sz(NM[q.list[i].k], q.list[i].cm)); if (S.length !== 4 || new Set(q.answer.order).size !== 4 || S.some((v, i) => i && v <= S[i - 1])) no("즙의 차례", q, S); } }
    if (lv === 0 && !["freezer", "blast", "nitro"].every((k) => Q.some((q) => q.type === "how" && q.k === k))) no("세 방법이 다 나오지 않음", Q); }
  P.LOCKS.forEach((q) => { add(); if (halves(q.s, q.grow).length - 1 !== q.answer.n) no("자물쇠", q); });
  const RX = "(냉동실|급속 냉동고|액체 질소)", clean = (x) => x.replace(/\s+/g, " "); let hit = 0;
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["quick", "stir", "thaw"]) { const p = g[id](O.rng(s * 41)); p.items.forEach(([a, b], i) => { add(); const t = clean(strip(a)), c = clean(strip(b)), k = clean(strip(p.keys[i])); let m; hit++; const bad = (w) => no(w, t, c, k);
    if ((m = t.match(new RegExp(`^${RX}(?:에서|로) (\\d) cm 두께로 얼려요`)))) { if (!k.endsWith(`= ${mins(m[1], +m[2])}분, 4 × ${mins(m[1], +m[2])} = ${sz(m[1], +m[2])} μm`)) bad("시간과 크기"); }
    else if (/더 작은 아이스크림은/.test(t)) { const [x, y] = [...c.matchAll(new RegExp(`[가나], ${RX} (\\d) cm`, "g"))].map((v) => sz(v[1], +v[2])); if (!k.startsWith(x < y ? "가" : "나")) bad("더 작은 것"); }
    else if (/이 아이스크림은 어떨까요/.test(t)) { const v = +b.match(/>(\d+)\sμm</)[1]; if (!k.startsWith(v < 50 ? "사르르" : "서걱")) bad("혀"); }
    else if ((m = t.match(/^알갱이가 (\d+) μm로 자랐어요/))) { const w = nine.find((x) => x.s === +m[1]); if (!k.endsWith(`= ${mins(w.n, w.cm)}분, ${w.n} ${w.cm} cm`)) bad("거꾸로"); }
    else if ((m = t.match(new RegExp(`^${RX} (\\d) cm와 ${RX} (\\d) cm`)))) { if (!k.endsWith(`= ${sz(m[1], +m[2]) - sz(m[3], +m[4])} μm`)) bad("차이"); }
    else if ((m = t.match(new RegExp(`^${RX}에서 (\\d) cm를 얼리는 동안`)))) { if (!k.endsWith(` ${mins(m[1], +m[2])}번`)) bad("몇 번 얼리기"); }
    else if ((m = t.match(/^알갱이를 (\d+) μm보다 작게 만들어요/))) { const w = best(+m[1]); if (!k.startsWith(`${w.n}에서 ${w.cm} cm`)) bad("가장 싸게"); }
    else if ((m = t.match(new RegExp(`^반죽 (\\d+) cm를 (\\d) cm씩 나누어, ${RX}`)))) { if (!k.includes(`= ${mins(m[3], +m[1])}분,`) || !k.endsWith(`= ${sz(m[3], +m[2])} μm`)) bad("나누어 얼리기"); }
    else if ((m = t.match(/^급속 냉동고에서 (?:딸기의 )?알갱이를 (\d+) μm보다 작게/))) { let n = 0; while (sz("급속 냉동고", n + 1) < +m[1]) n++; if (!new RegExp(`${n} ?(cm|겹)`).test(k)) bad("가장 두껍게"); }
    else if ((m = t.match(/^(\d+) μm 알갱이를 (\d)번 저었어요/))) { const L = [+m[1]]; for (let q = 0; q < +m[2]; q++) L.push(L[q] / 2); if (k !== L.join(" → ")) bad("젓기"); }
    else if ((m = t.match(/^한 번 저었더니 알갱이가 (\d+) μm/))) { if (!k.endsWith(`= ${+m[1] + +m[1]} μm`)) bad("젓기 전"); }
    else if ((m = t.match(/^(\d+) μm 알갱이를 50 μm보다 작게/))) { const h = halves(+m[1]); if (k !== `${h.join(" → ")}, ${h.length - 1}번`) bad("적어도 몇 번"); }
    else if ((m = t.match(/^(\d)번 저었더니 알갱이가 (\d+) μm/))) { let v = +m[2]; for (let q = 0; q < +m[1]; q++) v += v; if (!k.endsWith(`, ${v} μm`)) bad("처음 크기"); }
    else if (/어느 아이스크림의 알갱이가 더 작을까요/.test(t)) { const [x, y] = [...c.matchAll(/(\d+) μm, (\d)번/g)].map((v) => { let q = +v[1]; for (let j = 0; j < +v[2]; j++) q /= 2; return q; }); if (!k.startsWith(x < y ? "가" : "나") || !k.includes(`가는 ${x} μm, 나는 ${y} μm`)) bad("견주기"); }
    else if ((m = t.match(/쉬는 동안 (\d+) μm씩 자라요\. (\d+) μm를 (\d)번/))) { let v = +m[2]; for (let q = 0; q < +m[3]; q++) { if (q) v += +m[1]; v /= 2; } if (!k.endsWith(`마지막은 ${v} μm`)) bad("다시 자라기"); }
    else if ((m = t.match(/^(\d+) μm 알갱이예요\. 저으면 반이 되고, 다음에 젓기 전에 (\d+) μm/))) { const h = halves(+m[1], +m[2]); if (!k.endsWith(`${h.length - 1}번`)) bad("자라며 젓기"); }
    else if ((m = t.match(/^반죽 (\d+) mL의 알갱이가 (\d+) μm예요.*공기가 (\d+) mL/))) { if (!k.endsWith(`= ${+m[1] + (halves(+m[2]).length - 1) * +m[3]} mL`)) bad("공기"); }
    else if ((m = t.match(/알갱이가 (\d+) μm예요\. 녹으면/)) && !k.startsWith(state(+m[1]))) bad("녹은 모습");
    else if (/즙이 더 많이 나올 딸기는/.test(t)) { const [x, y] = [...b.matchAll(/>(\d+)\sμm</g)].map((v) => +v[1]); if (!k.startsWith(x > y ? "가" : "나")) bad("즙이 많은 것"); }
    else if ((m = t.match(new RegExp(`^딸기를 ${RX}(?:에서|로) (\\d)겹`)))) { const v = sz(m[1], +m[2]); if (!k.endsWith(`= ${v} μm, ${state(v)}`)) bad("겹"); }
    else if (/즙이 적게 나올 것부터/.test(t)) { const L = [...c.matchAll(new RegExp(`([가나다라]) ${RX} (\\d)겹`, "g"))].map((v) => [v[1], sz(v[2], +v[3])]).sort((x, y) => x[1] - y[1]); if (L.length < 3 || !k.startsWith(`${L.map((x) => x[0]).join(" → ")} (`)) bad("차례"); }
    else if ((m = t.match(new RegExp(`${RX} (\\d)겹으로 얼린 딸기 (\\d)개`)))) { if (!k.endsWith(`= ${sz(m[1], +m[2]) / 80 * +m[3]} mL`)) bad("즙의 양"); }
    else if (!/빨리 언 것부터|어떻게 얼린 딸기|벽은 어떻게|이유와 함께|녹으면 어떻게/.test(t)) bad("검사하지 않은 문항"); }); } }
  if (hit < 3000) no("탐구지 문항 수", hit);
}
