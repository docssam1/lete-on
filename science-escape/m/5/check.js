// 전파와 금속: 다른 길로 다시 센다 — 전파는 하나씩 걸어가게 하고(짝수 번째만 수건을 지난다), 구멍은 물결을 반으로 접어 하나씩 대 본다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  /** 한 줄로 선 전파가 수건을 지날 때마다 둘에 하나씩 빠진다 */
  const thin = (a) => a.filter((_, i) => i % 2 === 0), walk = (N, t, metal) => { let a = Array.from({ length: N }, (_, i) => i); for (let i = 0; i < t; i++) a = thin(a); if (!metal) return { hit: a.length, back: 0, soak: N - a.length }; for (let i = 0; i < t; i++) a = thin(a); return { hit: 0, back: a.length, soak: N - a.length }; }, W = { glass: [0], t1: [1], t2: [2], t3: [3], metal: [0, true] };
  const goes = (h, w) => { let half = 0; while (half + half < w) half += 0.5; return h >= half; }, HS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) { const r = O.rng(s * 13 + lv), a = P.wavePuzzle(lv, r), b = P.meshPuzzle(lv, r); add(2);
    if (lv < 2) { const ok = Object.keys(W).filter((k) => walk(a.N, ...W[k])[a.ask] === a.goal && !(a.ask === "soak" && !walk(a.N, ...W[k]).soak)); if (ok.length !== 1 || ok[0] !== a.answer.w) no("전파 판", a, ok); }
    else { const T = Array.from({ length: a.max + 1 }, (_, i) => i), ok = T.filter((t) => (a.ask === "few" ? walk(a.N, t).hit <= a.goal : walk(a.N, t, true).back === a.goal)); if (ok[0] !== a.answer.t || a.answer.t < 1 || (a.ask === "echo" && ok.length !== 1)) no("전파 수건", a, ok); }
    if (lv < 2) { const ok = HS.filter((h) => goes(h, b.w) === (b.goal === "open")), v = b.goal === "open" ? ok[0] : ok.at(-1); if (v !== b.answer.h) no("구멍", b, ok); } else { const ok = HS.filter((h) => goes(h, b.s) && !goes(h, b.w)); if (ok.length !== 1 || ok[0] !== b.answer.h || b.s >= b.w) no("두 물결", b, ok); }
    const quiz = P.dishQuiz(lv, 5, r); for (const q of quiz) { add(); if (q.type === "one" && (q.a === "yes") !== P.DISHES[q.dish].ok) no("그릇", q); if (q.type === "all" && (q.list.length !== 5 || q.list.filter((k) => !P.DISHES[k].ok).sort().join() !== [...q.a].sort().join())) no("그릇 모두", q); if (q.type === "place" && (q.list.length !== 5 || q.list.filter((k) => P.PLACES[k].cut).sort().join() !== [...q.a].sort().join())) no("곳 모두", q); if (q.type === "say" && !P.FATE[q.a]) no("이야기", q); } if (lv === 0 && new Set(quiz.map((q) => q.dish)).size !== 5) no("같은 그릇이 두 번"); }
  for (const [t0, per, goal, a] of [[10, 10, 70, 60], [8, 6, 65, 100]]) { add(); let t = t0, s = 0; while (t < goal) { t += per; s += 10; } if (s !== a || P.needSec(t0, per, goal) !== a || P.rice(t0, per, a) !== t) no("데우는 시간", t0, per, s); }
  const cm = (x) => (x.match(/\d+(?= cm)/g) || []).map(Number);
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["wave", "mesh"]) { const p = g[id](O.rng(s * 41)); p.items.forEach(([a, body], i) => { add(); const t = strip(a), k = strip(p.keys[i]), b = strip(body); let m;
    if ((m = t.match(/^전파 (\d+)개를 쏘았어요\. 젖은 수건은 (\d)장/))) { if (!k.endsWith(`, ${walk(+m[1], +m[2]).hit}개`)) no("닿은 수", t, k); }
    else if ((m = t.match(/^전파 (\d+)개를 쏘았어요\. 젖은 수건 (\d)장에 스며든/))) { if (!k.endsWith(`= ${walk(+m[1], +m[2]).soak}개`)) no("스며든 수", t, k); }
    else if ((m = t.match(/^젖은 수건 (\d)장을 지나 전화기에 (\d+)개/))) { let N = 1; while (walk(N, +m[1]).hit < +m[2] || N % 2 ** +m[1]) N++; if (!k.endsWith(`, ${N}개`)) no("쏜 수", t, k, N); }
    else if ((m = t.match(/^전파 (\d+)개를 쏘았더니 전화기에 (\d+)개/))) { let c = 0; while (walk(+m[1], c).hit > +m[2]) c++; if (!k.endsWith(`, ${c}장`)) no("수건 수", t, k); }
    else if ((m = t.match(/^가는 전파 (\d+)개에 수건 (\d)장, 나는 전파 (\d+)개에 수건 (\d)장/))) { const x = walk(+m[1], +m[2]).hit, y = walk(+m[3], +m[4]).hit; if (k !== `가 ${x}개, 나 ${y}개, ${x > y ? "가" : "나"}에 ${Math.abs(x - y)}개 더`) no("두 전화기", t, k); }
    else if ((m = t.match(/^전파 (\d+)개가 젖은 수건 (\d)장을 지나 금속판/))) { if (!k.endsWith(`, ${walk(+m[1], +m[2], true).back}개`)) no("되돌아온 수", t, k); }
    else if ((m = t.match(/^전파 (\d+)개를 쏘아요\. 전화기에 (\d+)개까지만/))) { let c = 0; while (walk(+m[1], c).hit > +m[2]) c++; if (!k.endsWith(`적어도 ${c}장`)) no("가장 적은 수건", t, k); }
    else if ((m = t.match(/^금속판 앞에 젖은 수건 (\d)장이 있어요\. 전파 (\d+)개/))) { if (!k.endsWith(`= ${walk(+m[2], +m[1], true).soak}개`)) no("튕기며 스며든 수", t, k); }
    else if ((m = t.match(/1초에 전파 (\d+)개를 보내요\. 젖은 수건 (\d)장을 지나서 (\d)초/))) { let v = 0; for (let i = 0; i < +m[3]; i++) v += walk(+m[1], +m[2]).hit; if (!k.endsWith(`= ${v}개`)) no("몇 초 동안", t, k); }
    else if ((m = t.match(/^물결 (\d+) cm가 구멍 (\d) cm인/))) { if (!k.endsWith(goes(+m[2], +m[1]) ? "지나가요" : "튕겨 나와요")) no("구멍 지나기", t, k); }
    else if ((m = t.match(/^물결 (\d+) cm를 막는 구멍에 모두/))) { const v = cm(b).filter((h) => !goes(h, +m[1])); if (v.join() !== cm(k.split("작은")[1]).join()) no("막는 구멍", t, b, k); }
    else if ((m = t.match(/^물결 (\d+) cm를 막아야/))) { if (cm(k).at(-1) !== [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((h) => !goes(h, +m[1])).at(-1)) no("가장 큰 구멍", t, k); }
    else if ((m = t.match(/^물결 (\d+) cm를 보내/))) { if (cm(k).at(-1) !== HS.find((h) => goes(h, +m[1]))) no("가장 작은 구멍", t, k); }
    else if ((m = t.match(/^구멍이 (\d) cm인 그물이에요/))) { const v = cm(b).filter((w) => goes(+m[1], w)); if (v.join() !== cm(k.split("지나가요.")[1]).join()) no("지나가는 물결", t, b, k); }
    else if ((m = t.match(/^긴 물결 (\d+) cm는 막고, 짧은 물결 (\d+) cm/))) { const v = HS.filter((h) => goes(h, +m[2]) && !goes(h, +m[1])); if (v.length !== 1 || cm(k).at(-1) !== v[0]) no("두 물결 구멍", t, k); }
    else if ((m = t.match(/^구멍이 (\d) cm인 금속 새장/))) { let w = 1; while (goes(+m[1], w)) w++; if (cm(k).at(-1) !== w) no("새장", t, k); }
    else if ((m = t.match(/^물결 (\d+) cm를 막는 그물의 구멍이 (\d) mm/))) { if (!k.endsWith(`= ${m[1] * 10 / m[2]}배`) || (m[1] * 10) % m[2]) no("몇 배", t, k); }
    else if ((m = t.match(/^구멍 (\d) cm인 그물을 지나고, 구멍 (\d) cm/))) { const v = cm(b).filter((w) => goes(+m[1], w) && !goes(+m[2], w)); if (v.join() !== cm(k.split("까지인")[1]).join()) no("두 그물", t, b, k); }
    else if (id === "mesh") no("모르는 꼴", t); }); } }
}
