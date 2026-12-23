// 문제와 빛 계산을 다른 길로 다시 확인한다: node science-escape/check.mjs
import * as O from "./optics.js";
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
console.log(`확인 ${n}개, 틀린 것 ${bad}개 · 자물쇠별 필요한 줄기 ${O.LOCKS.map((l) => O.need(l.goal))}`); process.exit(bad ? 1 : 0);
