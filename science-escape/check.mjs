// 문제와 빛 계산을 다른 길로 다시 확인한다: node science-escape/check.mjs
import * as O from "./optics.js";
import * as G from "./gravity.js";
import * as F from "./fall.js";
import * as P from "./party.js";
import * as Q from "./quiz.js";
let bad = 0, n = 0; const no = (...a) => { bad++; if (bad < 12) console.log("문제", ...a); };
// 1. 반사: 들어온 각 = 나간 각(거울 면의 기울기를 수치로 재서 확인), 오목은 초점에 모이고 볼록은 초점에서 퍼진다
for (const kind of ["flat", "concave", "convex"]) for (const f of O.FS) for (let y = -1.9; y <= 1.9; y += 0.19) {
  const b = O.bounce(kind, f, y), h = 1e-5, tx = (O.mirrorX(kind, f, y + h) - O.mirrorX(kind, f, y - h)) / (2 * h), l = Math.hypot(tx, 1), t = [tx / l, 1 / l]; n++;
  if (Math.abs(t[0] * 1 - (t[0] * b.dx + t[1] * b.dy)) > 1e-6) no("접선 성분", kind, f, y); if (Math.abs(Math.hypot(b.dx, b.dy) - 1) > 1e-9 || b.dx > -0.2) no("방향", kind, f, y, b);
  const F = kind === "concave" ? -f : f; if (kind !== "flat" && Math.abs((F - b.x) * b.dy - (0 - b.y) * b.dx) > 1e-6) no("초점", kind, f, y);
  if (kind === "convex" && b.dy * y < 0) no("볼록인데 모임", f, y);
}
// 2. 초점에 두면 모든 줄기, 한 칸(0.5) 벗어나면 과녁 온도가 모자란다
for (const f of O.FS) { const ys = O.rayYs(8, 1.9); n++; if (O.hits("concave", f, ys, -f) !== 8) no("모임", f); for (const g of [...O.FS, 1, 4.5]) if (g !== f && O.heat(O.hits("concave", f, ys, -g)) >= 100) no("벗어났는데 뜨겁다", f, g, O.hits("concave", f, ys, -g)); for (const k of ["flat", "convex"]) if (O.heat(O.hits(k, f, ys, -f)) >= 35) no(k, "로도 녹는다", f); }
// 3. 게임
for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 700; s++) {
  const q = O.mirrorPuzzle(lv, O.rng(s * 7 + lv)); n++; if (O.trace(q).lit) no("처음부터 켜짐", lv, s); if (!O.trace(q, q.answer).lit) no("답이 안 켜짐", lv, s);
  const cells = [...q.mirrors.map((m) => `${m.x},${m.y}`), ...q.crates.map(String), String(q.goal)]; if (new Set(cells).size !== cells.length) no("겹친 칸", lv, s);
  const z = O.shapeQuiz(lv, 5, O.rng(s)); n += 5; if (z.length !== 5 || z.some((v) => !O.MIRRORS[v.a])) no("퀴즈", lv, s);
  for (const v of O.focusPuzzle(lv, 5, O.rng(s))) { n++; if (lv < 2 && v.f === v.at) no("처음부터 맞음", v); if (lv === 2 && !(O.heat(v.min) >= v.goal && O.heat(v.min - 1) < v.goal)) no("최소 조각", v); if (lv === 1 && !O.FS.includes(v.at)) no("초점을 못 맞춤", v); }
}
for (const l of O.LOCKS) { n++; if (O.need(l.goal) > 16) no("자물쇠가 너무 뜨겁다", l); }
// 4. 렌즈: 나란한 빛은 초점에 모이고(볼록) 앞쪽 초점에서 퍼진다(오목). 네모 병 · 빈 병(평평)은 녹이지 못한다
{ const S = O.SETS.lens; for (const f of O.FS) { const ys = O.rayYs(8, S.half); for (const y of ys) { n++; const v = O.bounce("l-convex", f, y), c = O.bounce("l-concave", f, y); if (Math.abs((f - v.x) * v.dy - (0 - v.y) * v.dx) > 1e-9 || v.dx <= 0) no("볼록 렌즈", f, y); if (Math.abs((-f - c.x) * c.dy - (0 - c.y) * c.dx) > 1e-9 || c.dy * y < 0) no("오목 렌즈", f, y); } n++; if (O.hits("l-convex", f, ys, f, 0, S.r) !== 8) no("렌즈 모임", f); for (const g of [...O.FS, 1, 4.5]) if (g !== f && O.heat(O.hits("l-convex", f, ys, g, 0, S.r)) >= 100) no("렌즈 초점 밖인데 뜨겁다", f, g); for (const k of ["l-flat", "l-concave"]) if (O.heat(O.hits(k, f, ys, f, 0, S.r)) >= 35) no(k, "로도 녹는다", f); }
  for (const f of [2.5, 3, 3.5]) { n++; if (![2, 4.5, 4].some((v) => Math.abs(v - f) >= 1 && !O.hits("l-convex", f, O.rayYs(8, S.half), v, 0, S.r))) no("물건 미션의 처음 자리가 없다", f); }
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 400; s++) { const z = O.shapeQuiz(lv, 5, O.rng(s), S); n += 5; if (z.length !== 5 || z.some((v) => !S.names[v.a])) no("렌즈 퀴즈", lv, s); } }
// 5. 물속으로 꺾기: 스넬 법칙을 빛이 지나는 시간이 가장 짧은 길(페르마)로 다시 확인하고, 답은 하나뿐이다
for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 500; s++) { const q = O.bendPuzzle(lv, O.rng(s * 11 + lv)), p = O.diveAt(q, q.answer), A = q.ctl === "lamp" ? { d: q.d, lamp: O.SPOTS[q.answer] } : { d: O.DEPTHS[q.answer], lamp: q.lamp }, T = (x) => Math.hypot(x - A.lamp, O.LAMP - A.d) + O.WATER * Math.hypot(p.x - x, A.d); n++; if (T(p.x0) > T(p.x0 - 1e-3) + 1e-12 || T(p.x0) > T(p.x0 + 1e-3) + 1e-12) no("꺾임", q); if (p.x >= p.dry) no("거꾸로 꺾임", q); const all = Array.from({ length: q.ctl === "lamp" ? 9 : 5 }, (_, v) => v).filter((v) => O.diveHit(q, v)); if (all.length !== 1 || all[0] !== q.answer || q.start === q.answer) no("답이 하나가 아님", q, all); }
// 6. 중력: 무게는 끌어당기는 힘에 비례(3 kg = 지구 30 N), 답이 있고 하나뿐(또는 가장 적은 추), 공은 운동식으로 다시 날려 본다
for (const [p, v] of Object.entries(G.PLACES)) { n++; if (Math.abs(v.per - 30 * v.k) > 1e-9) no("무게 비율", p); }
for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 600; s++) {
  const q = G.weighPuzzle(lv, O.rng(s * 13 + lv)); n++; if (G.weigh(q.answer.place, q.answer.n) !== q.goal || q.goal > G.MAX) no("무게 답", q); if (lv === 0 && (G.weigh(q.place, q.n) === q.goal || G.FOUR.filter((p) => G.weigh(p, q.n) === q.goal).length !== 1)) no("장소 답이 하나가 아님", q); if (lv === 1 && Array.from({ length: 11 }, (_, i) => i).filter((k) => G.weigh(q.place, k) === q.goal).length !== 1) no("추 답이 하나가 아님", q);
  if (lv === 2) { let best = 99; for (const p of ["earth", "moon", "jupiter"]) for (let k = 1; k <= 10; k++) if (G.weigh(p, k) === q.goal) best = Math.min(best, k); if (best !== q.need) no("가장 적은 추", q, best); }
  for (const z of G.massQuiz(lv, 5, O.rng(s))) { n++; if (z.type === "spring" && z.a !== (G.weigh(z.to, z.n) < G.weigh(z.from, z.n) ? "less" : "more")) no("무게 변화", z); if (z.type === "balance" && z.a !== (z.l * G.PLACES[z.to].per > z.r * G.PLACES[z.to].per ? "left" : z.l === z.r ? "level" : "right")) no("양팔저울", z); if (z.type === "guess" && (z.list.length !== 3 || z.list.filter((p) => G.weigh(p, z.n) === G.weigh(z.a, z.n)).length !== 1)) no("장소 맞히기", z); }
  const w = G.swingPuzzle(lv, O.rng(s * 5 + lv)), e = w.answer; n++; if (lv < 2 ? G.reach(w.place, e) !== w.flag : G.reach(w.place, w.force) !== G.reach(w.place, e)) no("공치기 답", w); if (w.start === w.answer) no("처음부터 맞음", w);
}
for (const p of ["earth", "moon", "jupiter"]) for (let e = 1; e <= 12; e++) { const g0 = 10 * G.PLACES[p].k, v = Math.sqrt(e * 10) * Math.SQRT1_2; let x = 0, y = 0, u = v, t = 0; const dt = 1e-4; while (y >= 0) { x += v * dt; y += u * dt - g0 * dt * dt / 2; u -= g0 * dt; t += dt; } n++; if (Math.abs(x - G.reach(p, e)) > 0.02 * Math.max(1, G.reach(p, e) / 10) || Math.abs(t - G.airtime(p, e)) > 0.01) no("공이 간 거리", p, e, x, G.reach(p, e)); }
for (const g of [55, 65, 70, 75, 85]) { let best = 99; for (let b = 0; b <= 5; b++) for (let k = 0; k <= 10; k++) if (20 * b + 5 * k === g) best = Math.min(best, b + k); n++; if (best !== G.fewest(g, ["moon"], true)) no("자물쇠 추", g, best); }
// 7. 무중력: 눈금 = 질량 × (10 + 빨라지는 정도), 답이 하나뿐(또는 가장 적은 추), 지구 둘레의 길은 끌어당기는 힘을 조금씩 더해 다시 날려 본다
for (const [k, m] of Object.entries(F.MOVES)) { n++; if (m.per !== 3 * (10 + m.a)) no("움직이는 저울", k); }
for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 600; s++) {
  const q = F.liftPuzzle(lv, O.rng(s * 17 + lv)); n++; if (F.reads(q.answer.move, q.answer.n) !== q.goal || q.goal > F.MAX) no("승강기 답", q); if (lv === 0 && (F.reads(q.move, q.n) === q.goal || F.FOUR.filter((m) => F.reads(m, q.n) === q.goal).length !== 1)) no("움직임 답이 하나가 아님", q); if (lv === 1 && Array.from({ length: 10 }, (_, i) => i).filter((k) => F.reads(q.move, k) === q.goal).length !== 1) no("추 답", q); if (lv === 2) { let best = 99; for (const m of F.FOUR) for (let k = 1; k <= 9; k++) if (F.reads(m, k) === q.goal) best = Math.min(best, k); if (best !== q.need) no("가장 적은 추", q, best); }
  for (const z of F.boxQuiz(lv, 5, O.rng(s))) { n++; if (z.type === "see" && (z.a === "float") !== ["drop", "toss"].includes(z.state)) no("상자 속", z); if (z.type === "guess" && (z.list.length !== 3 || new Set(z.list).size !== 3 || !z.list.includes(z.a))) no("상자 맞히기", z); if (z.type === "story" && (!F.feelsOf(z.a).includes(z.a) || F.feelsOf(z.a).includes("zero") && F.feelsOf(z.a).includes("less"))) no("이야기 보기", z); }
  const w = F.orbitPuzzle(lv, O.rng(s * 7 + lv)); n++; const good = lv < 2 ? F.SPEEDS.filter((v) => F.flight(w.lane, v).type === "round") : F.LANES.map((l, i) => [F.flight(l, w.v).type, i]).filter((x) => x[0] === "round").map((x) => x[1]); if (good.length !== 1 || good[0] !== w.answer || w.start === w.answer) no("둘레 돌기 답", w, good);
}
for (const lane of F.LANES) for (const v of F.SPEEDS) { const f = F.flight(lane, v), mu = F.MU / F.RE ** 3; let x = 0, y = f.r, u = v / F.RE, w = 0, low = 9, far = 0, hit = false, t = 0; const dt = 4, acc = (a, b) => { const d = Math.hypot(a, b) ** 3; return [-mu * a / d, -mu * b / d]; }; let [ax, ay] = acc(x, y), turn = 0, last = Math.atan2(x, y); while (t < 200000 && far < 60 && turn < Math.PI * 2) { u += ax * dt / 2; w += ay * dt / 2; x += u * dt; y += w * dt; [ax, ay] = acc(x, y); u += ax * dt / 2; w += ay * dt / 2; const d = Math.hypot(x, y); low = Math.min(low, d); far = Math.max(far, d); const a = Math.atan2(x, y); let da = a - last; if (da < -Math.PI) da += Math.PI * 2; turn += da; last = a; t += dt; if (d < 1) { hit = true; break; } } n++; const seen = hit ? "fall" : far >= 60 ? "away" : far - low < 0.01 ? "round" : "oval"; if (seen !== f.type) no("길의 모양", lane, v, seen, f.type); if (hit) { const [a, b] = f.at(f.end); if (Math.hypot(a - x, b - y) > 0.02) no("떨어진 자리", lane, v, a - x, b - y); } if (seen === "round" && Math.abs(t / 60 - F.minutes(lane)) > 1.5) no("한 바퀴 시간", lane, t / 60, F.minutes(lane)); }
// 8. 과학 섬: 문제의 보기 · 추리 문제의 답이 하나뿐인지 글만 읽고 다시 풀기 · 길 · 등대 열쇠 사건 · 저장한 상태에서 같은 수가 나오는지
for (const z of P.ZONES) { if (Q.ASK[z].length !== 16) no("문제 수", z); for (const [lv, t, a, w, why] of Q.ASK[z]) { n++; if (![0, 1, 2].includes(lv) || w.length !== 3 || new Set([a, ...w]).size !== 4 || !why || /까닭/.test(t + why)) no("탐구 문제", t); } for (let lv = 0; lv < 3; lv++) { const used = []; for (let s = 1; s <= 12; s++) { const q = Q.askOne(z, lv, O.rng(s * 31), used); n++; if (!q.list.includes(q.a) || q.list.length !== 4) no("보기", q); used.push(q.id); } } }
const WHO = ["번쩍이", "보글이", "새싹이"], SUN = { "서쪽으로 길게": "아침", "북쪽으로 짧게": "한낮", "동쪽으로 길게": "저녁" }, perm = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
for (let s = 1; s <= 900; s++) for (const [k, f] of Object.entries(Q.PUZZLES)) for (const lv of [0, 1]) {
  const q = f(O.rng(s * 7 + lv), lv); n++; if (!q.list.includes(q.a) || new Set(q.list).size !== q.list.length) no("추리 보기", q);
  if (k === "truth") { const want = /한 명만/.test(q.t) ? 1 : 2, says = (x, [w, t]) => (/^나는 안/.test(t) ? x !== w : / 안 먹었어/.test(t) || /는 안/.test(t) ? x !== WHO.find((v) => t.startsWith(v)) : x === WHO.find((v) => t.startsWith(v))), fit = WHO.filter((x) => q.clue.filter((c) => says(x, c)).length === want); if (fit.length !== 1 || fit[0] !== q.a) no("참말 문제", q, fit); }
  if (k === "order") { const at = ["첫째", "둘째", "셋째", "넷째"].findIndex((w) => q.t.includes(w)), fit = perm(q.list).filter((p) => q.clue.every(([, t]) => { const [a, b] = t.match(/(빨강|파랑|노랑|초록) 차/g); return b ? p.indexOf(a) < p.indexOf(b) : /첫째/.test(t) ? p[0] !== a : p.at(-1) !== a; })); if (fit.length !== 1 || fit[0][at] !== q.a) no("차례 문제", q, fit); }
  if (k === "powder") { const head = q.table[0], fit = q.table.slice(1).filter((r) => q.clue.every(([t, v]) => r[head.findIndex((c) => c && t.startsWith(c.slice(0, 3)))] === v)); if (fit.length !== 1 || fit[0][0] !== q.a) no("가루 문제", q, fit); }
  if (k === "shadow" && SUN[q.clue[0][1].replace(" 뻗어 있어요.", "")] !== q.a) no("그림자 문제", q);
}
for (const v of Object.values(P.NODES)) { n++; if (!v.next.length || v.next.some((x) => !P.NODES[x])) no("길", v); const seen = new Set([v.id]), go = [v.id]; while (go.length) for (const x of P.NODES[go.pop()].next) if (!seen.has(x)) { seen.add(x); go.push(x); } if (seen.size !== Object.keys(P.NODES).length) no("갈 수 없는 칸", v.id); }
for (let s = 1; s <= 600; s++) { const S = P.newGame({ seed: s }); n++; S.clues = [1, 1, 1]; if (P.fits(S).length !== 1 || P.fits(S)[0].id !== S.case.thief) no("범인이 하나가 아님", s); for (const c of [[1, 1, 0], [1, 0, 1], [0, 1, 1]]) { S.clues = c; if (P.fits(S).length < 2) no("단서 둘로 끝남", s); } const a = P.dice(S)(), T = JSON.parse(JSON.stringify(S)); if (P.again(T, T.step)() !== a || P.dice(T)() !== P.dice(S)() || !P.valid(T)) no("이어서 하기", s); }
console.log(`확인 ${n}개, 틀린 것 ${bad}개 · 자물쇠별 필요한 줄기 ${O.LOCKS.map((l) => O.need(l.goal))}`); process.exit(bad ? 1 : 0);
