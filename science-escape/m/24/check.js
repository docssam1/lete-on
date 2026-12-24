// 높이와 공기층: 다른 길로 다시 센다 — 이불을 한 장씩 지나며 줄기를 하나씩 지우고, 햇볕 통은 1분씩 채우고, 비행은 모든 나누기를 하나씩 해 본다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  /** 줄기 S개를 위에서부터 이불을 지나 h km까지 내려보낸다 */
  const fall = (S, h, snow) => { const L = Array(S).fill(1); for (let km = 10; km > h; km--) L.pop(); let n = 0; L.forEach((_, i) => { n++; if (snow && i % 2) n++; }); return n; }, speed = (h, snow, hat) => { let v = 10; for (let i = 0; i < h; i++) v++; if (snow) v += Math.floor(v / 2); return hat ? v / 2 : v; }, PER = { "남쪽 길": 4, "가운데 길": 5, "북쪽 길": 6 }, PK = { south: 4, mid: 5, north: 6 }, sum = (p, t) => { let v = 0; for (let i = 0; i < t; i++) v += p; return v; };
  /* 이불 수는 실제 공기의 양(높이 8 km마다 e배쯤 줄어드는 꼴, 5.5 km에 절반)과 한 장 안에서 맞는다 */
  for (const [h, n] of P.HIGH) { add(); const real = 10 * 0.5 ** (h / 5.5); if (Math.abs(real - n) > 1) no("공기 이불 수", h, n, real); }
  const tries = (now, D) => { const out = [], go = (j, used) => { if (j === D.length) { out.push([...used]); return; } now.forEach((v, c) => { if (!used.includes(c) && v + D[j] <= 100) go(j + 1, [...used, c]); }); }; go(0, []); return out; }, kmOf = (t) => (t === "바닷가" ? 0 : Number(t.split(" ")[0])), rateOf = (t) => { const m = t.match(/(바닷가|\d km) (풀밭|눈밭)/); return speed(kmOf(m[1]), m[2] === "눈밭"); };
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 300; s++) { const r = O.rng(s * 13 + lv), a = P.airPuzzle(lv, r); add(2); const ok = []; for (let h = 0; h <= 5; h++) for (const g of lv === 2 ? [false, true] : [false]) if (fall(a.S, h, g) === a.goal) ok.push(`${h}${g}`); if (ok.length !== 1 || ok[0] !== `${a.answer.h}${a.answer.g === "snow"}`) no("공기 이불", a, ok);
    const f = P.flightPuzzle(lv, r), w = tries(f.now, f.flights.map((x) => sum(PK[x.path], x.hours))); if (w.length !== 1 || w[0].join() !== f.answer.to.join() || f.now.some((v) => v < 5 || v > 98) || f.now.length !== (lv === 2 ? 4 : 3)) no("비행 나누기", f, w);
    const Q = P.sunQuiz(lv, 5, r); if (Q.length !== 5) no("문제 수", lv, s); for (const q of Q) { add();
      if (q.type === "stop") { let v = 0, m = 0; while (v < q.T && m < 99) { const p = m < q.parts[0].to || q.parts.length === 1 ? q.parts[0] : q.parts[1]; v += speed(p.h, p.g === "snow", p.hat); m++; } if (v !== q.T || m !== q.answer.m || m > 33 || Math.abs(P.filled(q, m) - v) > 1e-9) no("그늘로", q, v, m); }
      if (q.type === "place") { const L = q.list.map((p, i) => [speed(p.h, p.g === "snow"), i]).sort((x, y) => (q.slow ? x[0] - y[0] : y[0] - x[0])); if (L[0][1] !== Number(q.a) || L[0][0] === L[1][0]) no("빨리 차는 곳", q); }
      if (q.type === "gear" && (q.list.length !== 6 || new Set(q.list).size !== 6 || q.list.filter((k) => P.GEAR[k].ok).sort().join() !== [...q.a].sort().join())) no("챙길 것", q); } }
  for (const q of P.LOCKQ) { add(); const ok = []; for (let b = 0; b <= 10; b++) if (fall(q.S, 10 - b, q.snow) === q.goal) ok.push(b); if (ok.join() !== String(q.answer.b)) no("자물쇠", q, ok); }
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["airlayer", "sunsafe", "flight"]) { const p = g[id](O.rng(s * 41)); p.items.forEach(([a, b], i) => { add(); const t = strip(a), c = strip(b), k = strip(p.keys[i]); let m;
    if ((m = t.match(/^(바닷가|\d km 높이)에 서 있어요/))) { if (!k.endsWith(`= ${fall(20, kmOf(m[1]))}줄기`)) no("닿는 줄기", t, k); }
    else if ((m = t.match(/해에서 (\d+)줄기가 와서 (\d+)줄기가 닿았어요/))) { const h = Number(k.match(/높이 (\d) km/)[1]); if (fall(+m[1], h) !== +m[2]) no("높이", t, k); }
    else if (/자외선이 더 많이 닿는 곳/.test(t)) { const [x, y] = [...c.matchAll(/[가나], (바닷가|\d km)/g)].map((z) => fall(20, kmOf(z[1]))); if (k !== `${x > y ? "가" : "나"}, ${Math.abs(x - y)}줄기 더`) no("견주기", c, k); }
    else if ((m = t.match(/^(바닷가|\d km)에서 (\d) km까지 올라갔어요/))) { const u = fall(20, kmOf(m[1])), v = fall(20, +m[2]); if (k !== `${v - u}장 줄고, ${v}줄기`) no("올라가기", t, k); }
    else if ((m = t.match(/해에서 (\d+)줄기가 와요\. (바닷가|\d km 높이)에서는/))) { if (!k.endsWith(`= ${fall(+m[1], kmOf(m[2]))}줄기`)) no("줄기", t, k); }
    else if ((m = t.match(/^(바닷가|\d km 높이)의 눈밭이에요\. 해에서 (\d+)줄기/))) { if (!k.endsWith(`모두 ${fall(+m[2], kmOf(m[1]), true)}줄기`)) no("눈밭", t, k); }
    else if ((m = t.match(/해에서 (\d+)줄기가 와요\. (\d+) km 하늘과/))) { const n = Number(c.match(new RegExp(`(?:^|\\D)${m[2]} km (\\d)장`))[1]); if (!k.endsWith(`차이 ${10 - n}줄기`) || !k.includes(`= ${m[1] - n},`)) no("하늘과 바닷가", t, k); }
    else if ((m = t.match(/해에서 (\d+)줄기가 오는 날, 눈밭에 선 얼굴에 모두 (\d+)줄기/))) { const h = Number(k.match(/높이 (\d) km/)[1]), ok = [0, 1, 2, 3, 4, 5].filter((x) => fall(+m[1], x, true) === +m[2]); if (ok.join() !== String(h)) no("눈밭 높이", t, k, ok); }
    else if ((m = t.match(/20줄기가 와요\. (바닷가|\d km) 눈밭과 (바닷가|\d km) 풀밭/))) { const u = fall(20, kmOf(m[1]), true), v = fall(20, kmOf(m[2])); if (!k.endsWith(`${u > v ? "눈밭" : "풀밭"}이 ${Math.abs(u - v)}줄기 더`)) no("눈밭과 풀밭", t, k); }
    else if ((m = t.match(/^(.+)에서는 1분에 (\d+)칸씩 차요\. (\d+)칸이 되는/))) { let v = 0, x = 0; while (v < +m[3]) { v += rateOf(m[1]); x++; } if (rateOf(m[1]) !== +m[2] || v !== +m[3] || !k.endsWith(`= ${x}분`)) no("몇 분", t, k); }
    else if (/가장 빨리 차는 곳에/.test(t)) { const L = [...c.matchAll(/([가나다]),? ((?:바닷가|\d km) (?:풀밭|눈밭))/g)].map((z) => [rateOf(z[2]), z[1]]).sort((x, y) => y[0] - x[0]); if (L.length !== 3 || !k.startsWith(`${L[0][1]}.`) || L[0][0] === L[1][0]) no("가장 빨리", c, k); }
    else if ((m = t.match(/^1분에 (\d+)칸씩 차는 곳에서 (\d+)분/))) { if (!k.endsWith(`= ${sum(+m[1], +m[2])}칸`)) no("몇 칸", t, k); }
    else if ((m = t.match(/^(.+)이에요\. 1분에 몇 칸씩 차고, (\d+)칸은/))) { const v = rateOf(m[1]); if (k !== `1분에 ${v}칸, ${m[2]} ÷ ${v} = ${m[2] / v}분` || m[2] % v) no("빠르기와 시간", t, k); }
    else if ((m = t.match(/^1분에 (\d+)칸씩 차는 곳이에요\. 챙 넓은 모자.* (\d+)칸은 몇 분/))) { if (!k.endsWith(`= ${m[2] / (m[1] / 2)}분`) || m[2] % (m[1] / 2)) no("모자", t, k); }
    else if ((m = t.match(/^(.+)에서 (\d+)분 논 다음 (.+)으로 옮겼어요\. 처음부터 몇 분 뒤에 (\d+)칸/))) { let v = 0, x = 0; while (v < +m[4]) { v += x < +m[2] ? rateOf(m[1]) : rateOf(m[3]); x++; } if (v !== +m[4] || !k.endsWith(`모두 ${x}분`)) no("옮기기", t, k, v, x); }
    else if ((m = t.match(/통은 (\d+)칸이에요\. 가는 (.+), 나는 (.+)이에요\. 어느/))) { const u = m[1] / rateOf(m[2]), v = m[1] / rateOf(m[3]); if (!k.endsWith(`${u < v ? "가" : "나"}가 ${Math.abs(u - v)}분 먼저`) || u % 1 || v % 1) no("먼저 차는 곳", t, k); }
    else if ((m = t.match(/^(남쪽 길|가운데 길|북쪽 길)로 (\d+)시간 비행했어요/))) { if (!k.endsWith(`= ${sum(PER[m[1]], +m[2])}칸`)) no("비행 칸", t, k); }
    else if ((m = t.match(/^지금까지 (\d+)칸을 받았어요/))) { if (!k.endsWith(`= ${100 - m[1]}칸`)) no("남은 자리", t, k); }
    else if ((m = t.match(/^지금까지 (\d+)칸이에요\. (\d+)칸 비행을 하나 더/))) { const v = +m[1] + +m[2]; if (!k.endsWith(`= ${v}칸, ${v > 100 ? "넘어요" : "안 넘어요"}`)) no("하나 더", t, k); }
    else if (/^비행 셋에서 받은/.test(t)) { const v = [...c.matchAll(/비행 (\d+)칸/g)].reduce((x, z) => x + +z[1], 0); if (k !== `모두 ${v}칸, ${v > 100 ? "넘어요" : "안 넘어요"}`) no("셋 더하기", c, k); }
    else if (/^비행을 한 사람에 하나씩/.test(t)) { const now = [...b.matchAll(/font-size="11.5"[^>]*>(\d+)<\/text>/g)].map((z) => +z[1]), D = lv === 1 ? [...c.matchAll(/\d번 (\d+)칸/g)].map((z) => +z[1]) : [...c.matchAll(/\d번 (남쪽|가운데|북쪽) (\d+)시간/g)].map((z) => sum(PER[`${z[1]} 길`], +z[2])), w = tries(now, D); if (D.length !== now.length || w.length !== 1 || k !== w[0].map((x, j) => `${j + 1}번 ${"가나다라"[x]}`).join(", ")) no("종이 비행 나누기", c, k, now, D, w); }
    else if ((m = t.match(/^지금까지 (\d+)칸이에요\. (남쪽 길|가운데 길|북쪽 길)\(1시간에 (\d)칸\)/))) { let x = 0; while (+m[1] + sum(PER[m[2]], x + 1) <= 100) x++; if (!k.endsWith(`이라 ${x}시간`) || PER[m[2]] !== +m[3]) no("가장 길게", t, k); }
    else if ((m = t.match(/^똑같이 (\d+)시간 비행했어요\. (.+ 길)과 (.+ 길)은/))) { if (!k.endsWith(`${Math.abs(sum(PER[m[2]], +m[1]) - sum(PER[m[3]], +m[1]))}칸 차이`)) no("길 차이", t, k); }
    else if ((m = t.match(/^지금까지 (\d+)칸이에요\. (.+ 길) (\d+)시간 비행을 몇 번/))) { let x = 0, v = +m[1]; while (v + sum(PER[m[2]], +m[3]) <= 100) { v += sum(PER[m[2]], +m[3]); x++; } if (!k.endsWith(`이라 ${x}번`)) no("몇 번", t, k); }
    else if ((m = t.match(/^지금까지 (\d+)칸이에요\. 갈 때는 (.+ 길) (\d+)시간, 올 때는 (.+ 길) (\d+)시간/))) { const v = +m[1] + sum(PER[m[2]], +m[3]) + sum(PER[m[4]], +m[5]); if (!k.endsWith(`= ${v}칸, ${v > 100 ? "넘어요" : "안 넘어요"}`)) no("갔다 오기", t, k); }
    else if (!/자외선을 막아 주는 것에|맞는 말일까요/.test(t)) no("모르는 문항", t); }); } }
}
