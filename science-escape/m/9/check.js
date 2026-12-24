// 떨림과 소리: 다른 길로 다시 센다 — 빗살과 홈을 하나씩 세고, 노래는 모든 깔기를 다 해 보고, 높낮이는 떨리는 부분의 길이로 견준다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  const teeth = (d, v) => { let n = 0; for (let c = 0; c < v; c++) for (let i = 0; i < d; i++) n++; return n; }, holes = (cm, s) => { let n = 0; for (let x = s; x <= cm; x += s) n++; return n; }, RANK = { len: (v) => -v, load: (v) => v, thick: (v) => -v, glass: (v) => -v, bottle: (v) => v - 6, straw: (v) => -v };
  for (const k in P.KIND) { const D = P.KIND[k]; for (const a of D.vals) for (const b of D.vals) { add(); if (a === b) continue; if ((P.fOf(k, a) > P.fOf(k, b)) !== (RANK[k](a) > RANK[k](b)) || P.fOf(k, a) < 100 || P.fOf(k, a) > 620) no("높낮이 모형 값", k, a, b); if (P.higher(k, a, b) !== (RANK[k](a) > RANK[k](b) ? "l" : "r")) no("높은 쪽", k, a, b); } }
  for (const s of P.SPACES) for (const v of [6, 12]) { add(); if (holes(v * 100, s) !== P.shakes(s, v)) no("홈 세기", s, v); }
  const zs = Object.values(P.ZONES); zs.forEach((z, i) => { add(); if (z.f < z.a || z.f > z.b || (i && zs[i - 1].b >= z.a)) no("소리 칸", z); });
  P.LOCKS.forEach((q) => { add(); const ok = []; for (const s of q.two ? ["thin", "thick"] : ["thick"]) for (const L of P.LENS) { const base = s === "thin" ? 200 : 100; if (Math.abs(base * 60 / L - q.goal) < 1e-9) ok.push([L, s]); } ok.sort((a, b) => b[0] - a[0]); const a = P.lockAnswer(q); if (!ok.length || ok[0][0] !== a.L || ok[0][1] !== a.s || (ok[1] && ok[1][0] === ok[0][0]) || (q.two && ok.length !== 2)) no("자물쇠", q, ok); }); for (const L of P.LENS) { add(); if (P.pluck(L) % 1 || P.pluck(L, "thin") % 1) no("줄 떨림", L); }
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) {
    const r = O.rng(s * 19 + lv), a = P.combPuzzle(lv, r); add(2);
    if (lv === 0 && (P.inZone(a.zone, a.answer.f) !== 0 || Object.keys(P.ZONES).filter((z) => P.inZone(z, a.answer.f) === 0).length !== 1 || (a.d === 5 && a.zone === "hi"))) no("빗 소리 칸", a); if (lv === 1 && (teeth(a.d, a.v) !== a.N || a.answer.v !== a.v)) no("빗 빠르기", a);
    if (lv === 2) { const ok = a.list.flatMap((d) => [10, 20, 30, 40, 50, 60].filter((v) => teeth(d, v) === a.N).map((v) => [d, v])).sort((x, y) => x[1] - y[1]); if (ok.length < 2 || ok[0][0] !== a.answer.d || ok[0][1] !== a.answer.v || ok[0][1] === ok[1][1]) no("가장 천천히", a, ok); }
    for (const i of [0, 1]) { const g = P.groovePuzzle(lv, r, i), n = g.tray.length; let hit = []; for (let c = 0; c < n ** 4; c++) { const q = [0, 1, 2, 3].map((k) => Math.floor(c / n ** k) % n); if (q.every((j, k) => { const t = g.tray[j], x = g.song[k]; return holes(g.v * 100, t.s) === x.f && (x.t === null || g.v * x.t === t.len); })) hit.push(q); } add(); if (hit.length !== 1 || hit[0].join() !== g.answer.seq.join()) no("길 깔기", g, hit.length); }
    const z = P.pitchQuiz(lv, 5, r); add(); if (z.length !== 5) no("높낮이 문제 수", z.length); for (const q of z) { add();
      if (q.type === "one") { const w = q.loud ? "same" : RANK[q.k](q.a) > RANK[q.k](q.b) ? "l" : "r"; if (w !== q.right || (!q.loud && q.a === q.b)) no("어느 쪽", q); }
      if (q.type === "order") { const v = q.answer.order.map((i) => RANK[q.k](q.list[i])); if (v.length !== 4 || v.some((x, i) => i && x <= v[i - 1])) no("차례", q); }
      if (q.type === "all") { const w = q.list.filter((x) => x.n > q.ref).map((x) => x.id); if (w.join() !== q.right.join() || q.list.length !== 6 || !q.list.some((x) => x.n === q.ref)) no("물결 고르기", q); }
      if (q.type === "match") { const ok = q.list.filter((l) => l * q.F === 60 * q.f0); if (ok.length !== 1 || String(ok[0]) !== q.right || q.F % 1) no("줄 길이", q); }
      if (q.type === "duo") { const lo = q.list.indexOf(Math.min(...q.list)), hi = q.list.indexOf(Math.max(...q.list)); if (q.right.join() !== `hit${lo},blow${hi}`) no("두드리기와 불기", q); }
      if (q.type === "twist") { const s = q.want === "높은" ? 1 : -1, win = q.list.filter((x) => q.list.every((y) => s * (y.L - x.L) >= 0 && s * (x.w - y.w) >= 0 && s * (y.r - x.r) >= 0)); if (win.length !== 1 || q.list[+q.right] !== win[0] || new Set(q.list.map((x) => JSON.stringify(x))).size !== 4) no("섞인 줄", q); } }
  }
  const waves = (h) => [...String(h).matchAll(/aria-label="물결 (\d+)번"/g)].map((m) => +m[1]), names = (k, t) => ({ len: /(\d+) cm 줄/g, glass: /물 (\d)칸/g, bottle: /물 (\d)칸/g, straw: /(\d+) cm/g })[k] && [...t.matchAll({ len: /(\d+) cm 줄/g, glass: /물 (\d)칸/g, bottle: /물 (\d)칸/g, straw: /(\d+) cm/g }[k])].map((m) => +m[1]), kindOf = (t) => (/튕기는 줄/.test(t) ? "len" : /두드리는 컵/.test(t) ? "glass" : /부는 병/.test(t) ? "bottle" : "straw");
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["comb", "groove", "pitch"]) { const p = g[id](O.rng(s * 41)); p.items.forEach(([a, b], i) => { add(); const t = strip(a), c = strip(b), k = strip(p.keys[i]), W = waves(b); let m; const bad = (n) => no(n, t, k);
    if ((m = t.match(/^1 cm에 빗살이 (\d+)개인 빗이에요\. 1초에 (\d+) cm/))) { if (!k.endsWith(`= ${teeth(+m[1], +m[2])}번`)) bad("빗 떨림"); }
    else if (/물결을 세어 봐요/.test(t)) { if (W.length !== 2 || k !== `${W[0] > W[1] ? "가" : "나"}. ${W[0]}번과 ${W[1]}번`) bad("물결 견주기"); }
    else if ((m = t.match(/^같은 빗을 가는 1초에 (\d+) cm, 나는 1초에 (\d+)/))) { if (k[0] !== (+m[1] > +m[2] ? "가" : "나")) bad("빠른 쪽"); }
    else if ((m = t.match(/물결이 (\d+)번 나왔어요\. 2배/))) { if (W[0] !== +m[1] || !k.includes(`물결 ${+m[1] + +m[1]}번`)) bad("물결 그리기"); }
    else if ((m = t.match(/^1초에 (\d+)번 떨리는 소리를 내려고 해요\. 1 cm에 빗살이 (\d+)개/))) { let v = 0; while (v * m[2] < +m[1]) v++; if (!k.endsWith(`= ${v} cm`)) bad("긁는 빠르기"); }
    else if ((m = t.match(/^빗살 (\d+)개를 (\d)초 동안/))) { const q = +k.match(/= (\d+)번/)[1]; if (q * m[2] !== +m[1]) bad("1초에 튕긴 수"); }
    else if (/^0\.1초 동안의 물결/.test(t)) { let n = 0; for (let j = 0; j < 10; j++) n += W[0]; if (!k.startsWith(`0.1초에 ${W[0]}번`) || !k.endsWith(`= ${n}번`)) bad("0.1초 물결"); }
    else if ((m = t.match(/^길이가 (\d+) cm이고 1 cm에 빗살이 (\d+)개인 빗을 끝까지 긁는 데 (\d)초/))) { if (+k.match(/= (\d+)번$/)[1] * m[3] !== teeth(+m[2], +m[1])) bad("끝까지 긁기"); }
    else if ((m = t.match(/^가 빗은 1 cm에 (\d+)개, 1초에 (\d+) cm 긁어요\. 나 빗은 1 cm에 (\d+)개, 1초에 (\d+)/))) { const x = teeth(+m[1], +m[2]), y = teeth(+m[3], +m[4]); if (!k.startsWith(`${x > y ? "가" : "나"} 쪽이 ${x > y ? x - y : y - x}번`)) bad("두 빗"); }
    else if ((m = t.match(/^1 cm에 빗살이 (\d+)개인 빗을 1초에 (\d+) cm 긁었어요\. 1 cm에 (\d+)개/))) { if (+k.match(/= (\d+) cm$/)[1] * m[3] !== teeth(+m[1], +m[2])) bad("같은 높이"); }
    else if (/^같은 빠르기로 달려요\. 어느 길/.test(t)) { const x = [...b.matchAll(/M([\d.]+) 45\.6v14/g)].map((q) => +q[1]), cut = x.findIndex((q, j) => j && q < x[j - 1]), d1 = x[1] - x[0], d2 = x[cut + 1] - x[cut]; if (k[0] !== (d1 < d2 ? "가" : "나")) bad("좁은 길"); }
    else if ((m = t.match(/^홈 사이가 가 (\d) cm, 나 (\d) cm, 다 (\d) cm인 길/))) { const o = ["가", "나", "다"].sort((x, y) => m["가나다".indexOf(y) + 1] - m["가나다".indexOf(x) + 1]); if (k !== o.join(", ")) bad("낮은 길 차례"); }
    else if ((m = t.match(/^홈 사이가 (\d) cm가 되게/))) { const o = []; for (let x = 0; x <= 12; x += +m[1]) o.push(x); if (k !== `${o.join(", ")} cm 자리에 그려요`) bad("홈 그리기"); }
    else if ((m = t.match(/가 (\d) cm, 나 (\d) cm, 다 (\d) cm인 길을 노래에 맞게/))) { const H = [...b.matchAll(/<rect x="(\d+)" y="([\d.]+)" width="36"/g)].map((q) => 80 - q[2]), o = [1, 2, 3].sort((x, y) => m[y] - m[x]), hs = [...new Set(H)].sort((x, y) => x - y); if (H.length !== 4 || hs.length !== 3 || k !== H.map((h) => "가나다"[o[hs.indexOf(h)] - 1]).join(", ")) bad("노래에 맞는 길"); }
    else if ((m = t.match(/^홈 사이가 (\d) cm인 길을 1초에 (\d+) m로/))) { if (!k.endsWith(`= ${holes(m[2] * 100, +m[1])}번`)) bad("바퀴 떨림"); }
    else if ((m = t.match(/^1초에 (\d+) m로 달릴 때 (\d+)번 떨리는/))) { const x = +k.match(/= (\d) cm$/)[1]; if (holes(m[1] * 100, x) !== +m[2]) bad("홈 사이 구하기"); }
    else if ((m = t.match(/^홈 사이가 (\d) cm이고 길이가 (\d+) m인/))) { if (!k.endsWith(`= ${holes(m[2] * 100, +m[1])}칸`)) bad("홈 칸 수"); }
    else if ((m = t.match(/^1초에 12 m로 달려요\. (\d+)번 떨리는 소리를 (\d)초/))) { const q = k.match(/= (\d) cm, .*= (\d+) m$/); if (holes(1200, +q[1]) !== +m[1] || +q[2] / 12 !== +m[2]) bad("소리와 길이"); }
    else if ((m = t.match(/홈 사이가 (\d) cm인 곳을 1초에 (\d+) m로 달리면/))) { const x = holes(1200, +m[1]), y = holes(m[2] * 100, +m[1]); if (k !== `${x}번이 ${y}번으로 바뀌어요. ${y > x ? y - x : x - y}번 ${y > x ? "더" : "덜"} 떨려요`) bad("다른 빠르기"); }
    else if ((m = t.match(/달리면 (\d+)초 동안 들리는 노래예요\. 1초에 (\d+) m/))) { const q = +k.match(/= (\d+)초/)[1]; if (q * m[2] !== 12 * m[1] || !k.endsWith(+m[2] > 12 ? "높아져요" : "낮아져요")) bad("노래 시간"); }
    else if ((m = t.match(/홈 사이 (\d) cm인 길 (\d+) m와 (\d) cm인 길 (\d+) m를/))) { if (!k.endsWith(`= ${holes(m[2] * 100, +m[1]) + holes(m[4] * 100, +m[3])}번`)) bad("이은 길"); }
    else if ((m = t.match(/^홈 사이 (\d+) cm인 길이 1초에 (\d+)번 떨렸어요\..*떨림이 (\d)배/))) { const q = +k.match(/= (\d) cm$/)[1]; if (holes(1200, +m[1]) !== +m[2] || holes(1200, q) !== m[2] * m[3]) bad("몇 배 길"); }
    else if (/더 높은 소리는 어느 쪽일까요/.test(t) && /가는 .*나는/.test(t) && /(줄|컵|병|피리)(이에요|예요)\./.test(t)) { const q = kindOf(t), v = names(q, t); if (v.length !== 2 || k[0] !== (RANK[q](v[0]) > RANK[q](v[1]) ? "가" : "나")) bad("높은 쪽"); }
    else if (/가장 높은 소리와 가장 큰 소리/.test(t)) { const hi = "가나다"[W.indexOf(Math.max(...W))], sw = [...b.matchAll(/<path d="(M10\.0 [^"]+)"/g)].map((q) => { const y = [...q[1].matchAll(/[ML][\d.]+ ([\d.]+)/g)].map((z) => +z[1]); return Math.max(...y) - Math.min(...y); }); if (W.length !== 3 || !k.startsWith(`높은 소리 ${hi}, 큰 소리 ${"가나다"[sw.indexOf(Math.max(...sw))]}`)) bad("높고 큰 소리"); }
    else if ((m = t.match(/^(숟가락으로 두드리는 컵|입으로 부는 병)에 물이 (\d)칸 있어요\. 더 (높은|낮은)/))) { const more = m[1].includes("병") === (m[3] === "높은"); if (k !== `${m[2]}칸보다 물을 ${more ? "많이" : "적게"} 그려요`) bad("물 그리기"); }
    else if (/^줄에서 더 높은 소리/.test(t)) { const good = ["줄을 짧게 하기", "줄을 더 팽팽하게 하기", "더 가는 줄로 바꾸기"], all = [...good, "줄을 세게 튕기기", "줄을 느슨하게 하기", "더 굵은 줄로 바꾸기", "줄을 길게 하기"].filter((x) => c.includes(x)); if (all.length !== 4 || k.split(", ").sort().join() !== all.filter((x) => good.includes(x)).sort().join()) bad("방법 고르기"); }
    else if (/낮은 소리부터 차례대로 번호/.test(t)) { const q = kindOf(t), v = names(q, k).map(RANK[q]), h = names(q, c); if (v.length !== 4 || h.length !== 4 || v.some((x, j) => j && x <= v[j - 1])) bad("낮은 차례"); }
    else if ((m = t.match(/물이 가는 (\d)칸, 나는 (\d)칸 있어요/))) { if (k !== `두드릴 때 ${+m[1] < +m[2] ? "가" : "나"}, 불 때 ${+m[1] < +m[2] ? "나" : "가"}`) bad("병 둘"); }
    else if ((m = t.match(/^(\d+) cm 줄이 1초에 (\d+)번 떨려요\. 같은 줄을 (\d+) cm로/))) { if (+k.match(/= (\d+)번$/)[1] * m[3] !== m[1] * m[2]) bad("짧게 누르기"); }
    else if (/^추의 수만 다른 줄/.test(t)) { if (k[0] !== c.match(/(가|나|다) 추 3개/)[1]) bad("추 많은 줄"); }
    else if (/^굵기만 다른 줄/.test(t)) { if (k[0] !== c.match(/(가|나|다) 가는 줄/)[1]) bad("가는 줄"); }
    else if ((m = t.match(/^(\d+) cm 줄이 1초에 (\d+)번 떨려요\. 1초에 (\d+)번 떨리게/))) { if (+k.match(/= (\d+) cm$/)[1] * m[3] !== m[1] * m[2]) bad("몇 cm로 누를까"); }
    else if ((m = t.match(/^가장 (높은|낮은) 소리가 나는 줄을 골라요/))) { const v = [...c.matchAll(/(가|나|다|라) (\d+) cm, 추 (\d)개, (가는|굵은) 줄/g)].map((q) => [q[1], (+q[2] < 45 ? 1 : 0) + (+q[3] > 2 ? 1 : 0) + (q[4] === "가는" ? 1 : 0)]), w = m[1] === "높은" ? 3 : 0, ok = v.filter((q) => q[1] === w); if (v.length !== 4 || ok.length !== 1 || ok[0][0] !== k[0]) bad("섞인 줄 고르기"); }
    else if ((m = t.match(/^가는 0\.1초에 (\d+)번, 나는 1초에 (\d+)번/))) { const x = m[1] * 10 - m[2]; if (!k.startsWith(`${x > 0 ? "가" : "나"} 쪽이 ${x > 0 ? x : -x}번`)) bad("0.1초와 1초"); }
    else if ((m = t.match(/^가 줄은 (\d+) cm에서 1초에 (\d+)번 떨려요\. 가 줄을 (\d+) cm로 누른 소리와 1초에 (\d+)번/))) { if (k[0] !== (m[1] * m[2] / m[3] > +m[4] ? "가" : "나")) bad("누른 줄과 소리"); }
    else no("다시 풀지 않은 문항", id, t); }); } }
}
