// 산과 탄산 칼슘: 다른 길로 다시 센다 — 거품은 1 g씩 더해 보고, 조각은 한 묶음씩 모두 해 보고, 줄 세우기는 두 병씩 견주고, 닳는 칸은 비가 올 때마다 하나씩 더한다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  const FZ = ["shell", "egg", "marble", "lime"], gas = (g) => { let v = 0; for (let i = 0; i < g; i++) v += 240; return v; }, vin = (g) => { let v = 0; for (let i = 0; i < g; i++) v += 25; return v; }, rain = (k, n) => { let v = 0; for (let i = 0; i < n; i++) v += { marble: 1, lime: 2, granite: 0 }[k]; return v; };
  const combos = (L, goal) => { const out = []; const go = (i, on, s) => { if (i === L.length) { if (on.length && s === goal) out.push(on); return; } go(i + 1, on, s); if (FZ.includes(L[i].k)) go(i + 1, [...on, i], s + L[i].g); }; go(0, [], 0); return out; }, inOrder = (v, o) => o.length === 4 && new Set(o).size === 4 && o.every((x, i) => !i || v[o[i - 1]] < v[x]);
  for (const [k, b] of Object.entries(P.BITS)) { add(); if (b.fizz !== FZ.includes(k)) no("조각", k); }
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) { const r = O.rng(s * 19 + lv), a = P.fizzPuzzle(lv, r), b = P.sourPuzzle(lv, r); add(2);
    const c = combos(a.list, a.G); if (c.length !== 1 || c[0].join() !== a.answer.on.slice().sort((x, y) => x - y).join() || gas(a.G) !== a.goal || a.G > 7 || (lv === 2 && (a.answer.v !== vin(a.G) || !P.CUPS.includes(a.answer.v)))) no("풍선", a, c); if (lv && a.list.filter((x) => !FZ.includes(x.k)).length !== 1) no("안 녹는 조각", a);
    if (!inOrder(b.v, b.answer.order)) no("줄 세우기", b); if (inOrder(b.v, [0, 1, 2, 3])) no("처음부터 맞음", b); if (lv) { const v = [b.v[0]]; for (const q of b.cl) { const n = [], t = P.clueText(q, lv), m = t.match(lv === 1 ? /^(.)는 (.)보다 (\d) (커요|작아요)$/ : /^(.)는 (.)보다 (10+)배 (덜|더) 산성$/); if (!m) { no("단서 글", t); break; } const i = "가나다라".indexOf(m[1]), j = "가나다라".indexOf(m[2]), d = lv === 1 ? +m[3] : m[3].length - 1; void n; v[i] = v[j] + (["커요", "덜"].includes(m[4]) ? d : -d); } if (v.join() !== b.v.join()) no("단서로 푼 숫자", b, v); }
    const Q = P.guardQuiz(lv, 5, r); if (Q.length !== 5) no("돌 문제 수", lv); for (const q of Q) { add(); if (q.type === "one" && (q.a === "fizz") !== ["marble", "lime", "shell", "egg", "coral"].includes(q.k)) no("한 방울", q); if (q.type === "all" && (q.list.length !== 6 || new Set(q.list).size !== 6 || q.list.filter((k) => ["marble", "lime", "shell", "egg", "coral"].includes(k)).sort().join() !== [...q.a].sort().join())) no("모두 고르기", q); if (q.type === "top") { const w = q.list.map((x) => rain(x.k, x.n)), in1 = q.a.map((i) => w[i]), out = w.filter((_, i) => !q.a.includes(String(i))); if (q.a.length !== 2 || Math.min(...in1) <= Math.max(...out)) no("유리집 둘", q, w); } if (q.type === "how" && q.no.includes(q.a)) no("방법", q); } }
  P.LOCKS.forEach((q) => { add(); let n = 0; while (n * q.cup < vin(q.g)) n++; if (n !== q.answer.n || n >= q.max || (q.layer && q.layer[0] * q.layer[1] !== q.g)) no("자물쇠", q, n); });
  const clean = (x) => x.replace(/\s+/g, " "); let hit = 0, all = 0;
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["fizz", "sour", "guard"]) { const p = g[id](O.rng(s * 43)); p.items.forEach(([a, b], i) => { add(); all++; const t = clean(strip(a)), c = clean(strip(b)), k = clean(strip(p.keys[i])); let m; hit++; const bad = (w) => no(w, t, c, k), LQ = Object.fromEntries(Object.values(P.LIQ).map((x) => [x.name, x.p])), NM = Object.fromEntries(Object.entries(P.STONE).map(([x, y]) => [y, x]));
    if ((m = t.match(/ (\d+) g이 식초에 모두 녹으면/))) { if (!k.endsWith(`= ${gas(+m[1])} mL`)) bad("거품"); }
    else if ((m = t.match(/풍선이 (\d+) mL까지 부풀/))) { let x = 0; while (gas(x) < +m[1]) x++; if (!k.endsWith(` ${x} g`)) bad("거꾸로"); }
    else if ((m = t.match(/ (\d+) g과 .* (\d+) g을 식초에 함께/))) { if (!k.endsWith(`= ${gas(+m[1] + +m[2])} mL`)) bad("함께 녹이기"); }
    else if ((m = t.match(/풍선을 (\d+) mL로 불려고/))) { const w = [...k.matchAll(/(\d) g(?=,|$)/g)].reduce((x, y) => x + +y[1], 0); if (gas(w) !== +m[1]) bad("조각 고르기"); }
    else if (/셋을 모두 식초에/.test(t)) { const w = [...k.matchAll(/\((\d) \+ (\d)\)/g)][0]; if (!k.endsWith(`= ${gas(+w[1] + +w[2])} mL`) || !/^(유리구슬은|화강암은|플라스틱 단추는)/.test(k)) bad("안 녹는 것"); }
    else if ((m = t.match(/ (\d+) g을 모두 녹이려면 식초/))) { if (!k.endsWith(`= ${vin(+m[1])} mL`)) bad("식초"); }
    else if ((m = t.match(/^껍데기 (\d) g에 식초를 (\d+) mL만/))) { let x = 0; while (vin(x + 1) <= +m[2]) x++; if (!k.includes(` ${gas(x)} mL, 남은 껍데기 ${+m[1] - x} g`)) bad("모자란 식초"); }
    else if ((m = t.match(/ (\d+) g을 식초에 담갔다가 꺼내 말렸더니 (\d+) g/))) { if (!k.endsWith(`= ${gas(+m[1] - +m[2])} mL`)) bad("줄어든 무게"); }
    else if ((m = t.match(/풍선이 (\d+) mL보다 커지면/))) { let x = 0; while (gas(x) <= +m[1]) x++; if (!k.endsWith(` ${x} g`)) bad("종"); }
    else if ((m = t.match(/한 개는 (\d) g이에요\. 식초 (\d+) mL/))) { let x = 0; while (vin((x + 1) * +m[1]) <= +m[2]) x++; if (!k.endsWith(` ${x}개`)) bad("몇 개"); }
    else if (/^더 산성인 것/.test(t)) { const n = Object.keys(LQ).filter((x) => c.includes(x)).filter((x) => !(x === "순수한 물" && false)).sort((x, y) => LQ[x] - LQ[y]); if (!k.startsWith(n[0])) bad("더 산성"); }
    else if (/^가장 산성인 것부터/.test(t)) { const n = k.split(" (")[0].split(" → "), v = [...b.matchAll(/font-weight="900"[^>]*>([\d.]+)</g)].map((x) => +x[1]); if (v.length !== n.length || n.some((x, j) => j && v["가나다라".indexOf(n[j - 1])] >= v["가나다라".indexOf(x)])) bad("차례"); }
    else if ((m = t.match(/의 숫자는 ([\d.]+)(예요|이에요)/))) { if (!k.endsWith(+m[1] < 7 ? "산성" : +m[1] > 7 ? "염기성" : "가운데") || (+m[1] < 7 && k.endsWith("염기성"))) bad("산성 염기성"); }
    else if ((m = t.match(/^가 병의 숫자는 (\d+)\./))) { const v = { 가: +m[1] }; for (const x of c.matchAll(/([나다라])는 ([가나다])보다 (\d+)(배)? (커요|작아요|덜|더)/g)) { const d = x[4] ? x[3].length - 1 : +x[3]; v[x[1]] = v[x[2]] + (["커요", "덜"].includes(x[5]) ? d : -d); } if (!k.startsWith(`나 ${v.나}, 다 ${v.다}, 라 ${v.라}. ${Object.keys(v).sort((x, y) => v[x] - v[y]).join(" → ")}`)) bad("단서"); }
    else if ((m = t.match(/ ([\d.]+), .* ([\d.]+)\. 두 숫자는/))) { if (!k.includes(`= ${((+m[2] * 10 - +m[1] * 10) / 10).toFixed(1).replace(/\.0$/, "")}, `)) bad("차이"); }
    else if ((m = t.match(/숫자가 (\d), 나는 (\d+)\./))) { let x = 1; for (let j = +m[1]; j < +m[2]; j++) x *= 10; if (!k.endsWith(`${x === 10 ? "10" : `= ${x}`}배`)) bad("몇 배"); }
    else if ((m = t.match(/숫자가 (\d)인 물보다 (\d+)배 (덜|더)/))) { let x = +m[1]; for (let j = 10; j <= +m[2]; j *= 10) x += m[3] === "덜" ? 1 : -1; if (!k.endsWith(`= ${x}`) || x < 1) bad("배로 구한 숫자"); }
    else if ((m = t.match(/^(대리석|석회암) 조각이 산성비를 (\d+)번/))) { if (!k.endsWith(`= ${rain(NM[m[1]], +m[2])}칸`)) bad("닳는 칸"); }
    else if (/^유리집이 하나뿐/.test(t)) { const w = [...c.matchAll(/(대리석|석회암|화강암), (\d+)번/g)].map((x) => [x[1], rain(NM[x[1]], +x[2])]); if (!k.startsWith(`${w.map((x) => x[1]).join("칸, ")}칸. ${w.slice().sort((x, y) => y[1] - x[1])[0][0]}에`)) bad("유리집 하나"); }
    else if ((m = t.match(/^(대리석|석회암) 탑이 산성비를 (\d)번 맞은/))) { if (!k.endsWith(`= ${rain(NM[m[1]], +m[2])}칸`)) bad("씌운 뒤"); }
    else hit--; }); } }
  add(); if (hit < all * 0.55) no("다시 풀어 본 문항이 적음", hit, all);
}
