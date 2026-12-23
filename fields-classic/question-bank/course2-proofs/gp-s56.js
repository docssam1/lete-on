// 지오메트리 Plus STEP 5(삼각형의 중심) · STEP 6(원) 작도 판서.
// 그림은 proof-board.js, 작도 도구(컴퍼스·자·호)는 gp-kit.js. 설명은 새로 쓴 것이다.
import { C, P, add, sub, mul, lerp, mid, clamp, phase, polar, dist, dirDeg, fold, angleAt } from "../proof-board.js";
import { mustC, near, angD, circInt, nm as nmRaw, hit, swing as swingRaw, gauge as gaugeRaw, ruleSeg, relNote, pnote } from "./gp-kit.js";
// 장면이 막 시작하는 순간(앞 장면이 끝난 그림)에는 컴퍼스를 보이지 않는다
const swing = (f, k, t0, t1, o) => { if (k > t0 + 1e-6) swingRaw(f, k, t0, t1, o); };
const gauge = (f, k, t0, t1, c, r, deg) => { if (k > t0 + 1e-6) gaugeRaw(f, k, t0, t1, c, r, deg); };
const nm = (f, p, text, deg, d = 22, o = {}) => nmRaw(f, p, text, deg, d, { size: 26, ...o });

const U5 = "STEP 5 · 삼각형의 중심", U6 = "STEP 6 · 원";
const pick = (list, seed) => list[seed % list.length];

// ── 계산 도구 ──
const cross = (a, b) => a.x * b.y - a.y * b.x;
const dotp = (a, b) => a.x * b.x + a.y * b.y;
const unit = (a, b) => { const d = dist(a, b) || 1; return P((b.x - a.x) / d, (b.y - a.y) / d); };
const vecDeg = (deg) => P(Math.cos(deg * Math.PI / 180), -Math.sin(deg * Math.PI / 180));
// 점 p1에서 방향 d1인 직선과 점 p2에서 방향 d2인 직선의 교점
const meet = (p1, d1, p2, d2) => add(p1, mul(d1, cross(sub(p2, p1), d2) / cross(d1, d2)));
const footOn = (X, A, B) => { const u = unit(A, B); return add(A, mul(u, dotp(sub(X, A), u))); };
const perpDir = (a, b) => { const u = unit(a, b); return P(-u.y, u.x); };
const circumOf = (A, B, Cc) => meet(mid(A, B), perpDir(A, B), mid(B, Cc), perpDir(B, Cc));
const inOf = (A, B, Cc) => { const a = dist(B, Cc), b = dist(Cc, A), c = dist(A, B), s = a + b + c; return P((a * A.x + b * B.x + c * Cc.x) / s, (a * A.y + b * B.y + c * Cc.y) / s); };
const centroid = (...q) => P(q.reduce((s, v) => s + v.x, 0) / q.length, q.reduce((s, v) => s + v.y, 0) / q.length);
const dotAt = (f, p, color, opacity = 1, r = 3.8) => f.dot(p, { r, fill: color, opacity });
// 중심 c, 반지름 r인 원에서 점 X에서 Y까지(짧은 쪽) 지나는 호, 양끝으로 ext°씩 더. fx·fy = 호 위 X·Y의 자리(0~1)
function arcThrough(c, r, X, Y, ext = 16) {
  const a1 = dirDeg(c, X), a2 = a1 + angD(dirDeg(c, Y) - a1), s = Math.sign(a2 - a1) || 1, span = Math.abs(a2 - a1), all = span + 2 * ext;
  return { from: a1 - s * ext, to: a2 + s * ext, fx: ext / all, fy: (ext + span) / all };
}
// 선분 AB의 수직이등분선을 위한 두 호: 앞 절반은 A에서, 뒤 절반은 B에서(반지름 같게). 교점 둘을 돌려준다
function bisectArcs(f, k, t0, t1, A, B, color, o = {}) {
  const L = dist(A, B), r = L * 0.6, tm = (t0 + t1) / 2, ext = o.ext ?? 16, [X, Y] = circInt(A, r, B, r);
  mustC(near(dist(X, A), r, 0.01) && near(dist(X, B), r, 0.01) && near(dist(Y, A), r, 0.01) && near(dist(Y, B), r, 0.01), "수직이등분선 호의 교점");
  const a1 = arcThrough(A, r, X, Y, ext), a2 = arcThrough(B, r, Y, X, ext);
  swing(f, k, t0, tm, { c: A, r, from: a1.from, to: a1.to, color, w: 1.9 });
  swing(f, k, tm, t1, { c: B, r, from: a2.from, to: a2.to, color, w: 1.9, start: { c: A, r, deg: a1.to, fixed: true } });
  dotAt(f, X, color, hit(k, tm, t1, a2.fy, true)); dotAt(f, Y, color, hit(k, tm, t1, a2.fx, true));
  return { X, Y, r };
}
// 두 교점 X, Y를 잇는 수직이등분선 긋기(+ 한가운데 M, 직각, 같은 길이 표시). cover = 선이 닿아야 하는 점들
function bisLine(f, k, t0, t1, A, B, X, Y, color, cover = [], { margin = 32, marks = true } = {}) {
  const M = mid(A, B), u = unit(Y, X), h = dist(X, M);
  let lo = -h - 26, hi = h + 26;
  for (const q of cover) { const t = dotp(sub(q, M), u); lo = Math.min(lo, t - margin); hi = Math.max(hi, t + margin); }
  mustC(near(dist(M, Y), h, 0.01) && near(dotp(sub(B, A), u), 0, 0.01), "수직이등분선");
  ruleSeg(f, k, t0, t1, add(M, mul(u, lo)), add(M, mul(u, hi)), { stroke: color, w: 3.1 });
  const fin = k >= t1 ? 1 : clamp((k - (t0 + (t1 - t0) * 0.8)) * 5 / (t1 - t0));
  if (marks && fin > 0) {
    f.dot(M, { r: 4.2, fill: color, opacity: fin });
    f.ticks(A, M, { n: 2, color, opacity: fin }).ticks(M, B, { n: 2, color, opacity: fin });
    f.right(M, X, B, { size: 13, color, opacity: fin });
  }
  return M;
}
const outName = (f, c, V, text, o = {}) => nm(f, V, text, dirDeg(c, V), 24, o);
const triLines = (f, A, B, Cc, o = {}) => f.poly([A, B, Cc], { fill: "none", stroke: C.ink, w: 3.4, ...o });
const kindOf = (A, B, Cc) => { const m = Math.max(angleAt(A, B, Cc), angleAt(B, A, Cc), angleAt(Cc, A, B)); return m > 90.6 ? "obtuse" : m > 89.4 ? "right" : "acute"; };
const KIND_NAME = { acute: "예각삼각형", right: "직각삼각형", obtuse: "둔각삼각형" };

// ═══════ 1. 외심 ═══════
const onCircle = (p) => { const O = P(p.ox, p.oy); return { A: polar(O, p.R, p.a), B: polar(O, p.R, p.b), Cc: polar(O, p.R, p.c) }; };
const CIRC_COL = { ab: C.blue, bc: C.green, ac: C.orange };
const circumcenter = {
  id: "circumcenter",
  unit: U5,
  title: "외심 — 세 변의 수직이등분선과 외접원",
  vary: "다른 모양으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) {
    return pick([
      { ox: 320, oy: 235, R: 150, a: 215, b: 325, c: 85 },
      { ox: 320, oy: 235, R: 150, a: 200, b: 380, c: 110 },
      { ox: 320, oy: 235, R: 150, a: 160, b: 380, c: 90 },
      { ox: 320, oy: 235, R: 150, a: 235, b: 355, c: 105 },
    ], seed);
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ이 있어요. 세 꼭짓점을 모두 지나는 원을 그리려고 해요. 그 원의 중심은 어디에 있을까요?", line: "삼각형 ㄱㄴㄷ의 세 꼭짓점을 지나는 원의 중심을 찾자", ms: 2600 },
    { say: "먼저 변 ㄱㄴ을 볼게요. 컴퍼스를 ㄱㄴ의 반보다 길게 벌려 ㄱ에서 호를 긋고, 간격을 그대로 두고 ㄴ에서도 호를 그어요. 두 호가 위아래 두 점에서 만나요.", line: "ㄱ, ㄴ에서 같은 반지름의 호 → 교점 둘", why: "반지름이 같아서 두 교점은 ㄱ, ㄴ에서 같은 거리에 있어요", ms: 5400 },
    { say: "두 교점을 이어요. 이 선은 변 ㄱㄴ을 똑같이 둘로 나누고 수직으로 만나요. 이런 선을 수직이등분선이라고 해요.", line: "[[seg:ㄱㄴ]]의 수직이등분선 — 이 선 위의 점은 ㄱ, ㄴ에서 같은 거리", why: "ㄱ이 ㄴ에 꼭 겹치게 접는 선이라서 선 위의 점은 ㄱ, ㄴ에서 같은 거리에 있어요", ms: 3600 },
    { say: "변 ㄴㄷ도 똑같이 해요. ㄴ과 ㄷ에서 같은 반지름의 호를 그어요.", line: "ㄴ, ㄷ에서 같은 반지름의 호 → 교점 둘", why: "이번에도 두 교점은 ㄴ, ㄷ에서 같은 거리", ms: 5000 },
    { say: "두 교점을 이어 변 ㄴㄷ의 수직이등분선을 그어요. 두 수직이등분선이 한 점에서 만나요. 이 점을 ㅇ이라 해요.", line: "두 수직이등분선의 교점 ㅇ", ms: 3600 },
    { say: "ㅇ은 ㄱㄴ의 수직이등분선 위에 있으니 ㅇㄱ과 ㅇㄴ이 같아요. 또 ㄴㄷ의 수직이등분선 위에도 있으니 ㅇㄴ과 ㅇㄷ도 같아요. 그래서 ㅇ에서 세 꼭짓점까지의 거리가 모두 같아요.", line: "[[seg:ㅇㄱ]] = [[seg:ㅇㄴ]] = [[seg:ㅇㄷ]]", why: "ㅇ이 두 수직이등분선 위에 한꺼번에 있어요", ms: 4800 },
    { say: "ㅇ에 바늘을 꽂고 ㅇㄱ만큼 벌려 한 바퀴 돌려요. 세 꼭짓점을 모두 지나는 원이 그려져요. 이 원을 삼각형의 외접원, 중심 ㅇ을 외심이라고 해요.", line: "ㅇ을 중심으로 ㅇㄱ을 반지름으로 하는 원 = 외접원, ㅇ = 외심", why: "ㅇ에서 세 꼭짓점이 같은 거리라서 모두 원 위에 있어요", ms: 4200 },
    { say: "세 번째 변 ㄱㄷ의 수직이등분선은 어떨까요? ㅇㄱ과 ㅇㄷ이 같으니 ㅇ은 ㄱ, ㄷ에서 같은 거리예요. 그래서 이 선도 ㅇ을 지나요. 세 변의 수직이등분선이 한 점에서 만나요.", line: "[[seg:ㄱㄷ]]의 수직이등분선도 ㅇ을 지난다 → 세 수직이등분선은 한 점", why: "[[seg:ㅇㄱ]] = [[seg:ㅇㄷ]]이라 ㅇ은 ㄱ, ㄷ에서 같은 거리", ms: 4200 },
    { say: (p) => { const q = onCircle(p); const kd = kindOf(q.A, q.B, q.Cc); return `이 삼각형은 ${KIND_NAME[kd]}예요. ${kd === "acute" ? "외심이 삼각형 안에 있어요." : kd === "right" ? "외심이 빗변의 한가운데에 있어요." : "외심이 삼각형 바깥에 있어요."} 「다른 모양으로」를 눌러 모양에 따라 외심이 어디로 가는지 확인해 봐요.`; }, line: (p) => { const q = onCircle(p); const kd = kindOf(q.A, q.B, q.Cc); return kd === "acute" ? "예각삼각형: 외심은 삼각형 안" : kd === "right" ? "직각삼각형: 외심은 빗변의 한가운데" : "둔각삼각형: 외심은 삼각형 바깥"; }, ms: 3600 },
  ],
  draw(f, k, p) {
    const { A, B, Cc } = onCircle(p), O = circumOf(A, B, Cc), R = dist(O, A);
    mustC(near(dist(O, B), R, 0.01) && near(dist(O, Cc), R, 0.01) && near(dist(O, P(p.ox, p.oy)), 0, 0.05), "외심");
    const s0 = phase(k, 0);
    triLines(f, A, B, Cc, { draw: clamp(s0 * 1.3) });
    [[A, "ㄱ"], [B, "ㄴ"], [Cc, "ㄷ"]].forEach(([q, t], i) => { dotAt(f, q, C.ink, clamp(s0 * 3 - 1.5 - i * 0.2), 4.5); outName(f, O, q, t, { opacity: clamp(s0 * 3 - 1.5 - i * 0.2) }); });
    // 1~2. 변 ㄱㄴ의 수직이등분선
    if (k >= 1) { const b1 = bisectArcs(f, k, 1, 2, A, B, CIRC_COL.ab); if (k >= 2) bisLine(f, k, 2, 3, A, B, b1.X, b1.Y, CIRC_COL.ab, [O]); }
    // 3~4. 변 ㄴㄷ
    if (k >= 3) { const b2 = bisectArcs(f, k, 3, 4, B, Cc, CIRC_COL.bc); if (k >= 4) bisLine(f, k, 4, 5, B, Cc, b2.X, b2.Y, CIRC_COL.bc, [O]); }
    const o4 = phase(k, 4, 0.78, 1);
    if (o4 > 0) { f.dot(O, { r: 5.5, fill: C.red, opacity: o4 }); nm(f, O, "ㅇ", 305, 24, { color: C.red, opacity: o4 }); }
    // 5. 같은 거리
    const e1 = phase(k, 5, 0, 0.4), e2 = phase(k, 5, 0.5, 0.9);
    [[A, e1], [B, e1], [Cc, e2]].forEach(([q, e]) => { if (e > 0) { f.seg(O, q, { stroke: C.red, w: 2, dash: "6 5", opacity: e }); f.ticks(O, q, { n: 3, color: C.red, opacity: e }); } });
    if (k >= 5.9) relNote(f, 448, [["seg", "ㅇㄱ"], ["t", "="], ["seg", "ㅇㄴ"], ["t", "="], ["seg", "ㅇㄷ"]], { color: C.red, opacity: phase(k, 5, 0.9, 1) * (1 - phase(k, 6, 0, 0.25)) });
    // 6. 외접원
    swing(f, k, 6, 7, { c: O, r: R, from: dirDeg(O, A), to: dirDeg(O, A) + 360, color: C.teal, w: 3 });
    if (k >= 6.9) pnote(f, 448, "ㅇ = 외심, 이 원은 외접원", { color: C.teal, opacity: phase(k, 6, 0.9, 1) * (1 - phase(k, 7, 0, 0.3)) });
    // 7. 세 번째 변
    const m3 = mid(A, Cc), u3 = perpDir(A, Cc);
    mustC(near(dist(O, A), dist(O, Cc), 0.01) && near(dotp(sub(O, m3), unit(A, Cc)), 0, 0.01), "ㄱㄷ의 수직이등분선이 ㅇ을 지난다");
    const t3 = dotp(sub(O, m3), u3), lo3 = Math.min(-30, t3 - 40), hi3 = Math.max(30, t3 + 40), s7 = phase(k, 7, 0, 0.7);
    if (k > 7.0001) {
      f.seg(add(m3, mul(u3, lo3)), add(m3, mul(u3, hi3)), { stroke: CIRC_COL.ac, w: 3, dash: "9 6", grow: clamp(s7 * 1.2), opacity: 0.95 });
      f.dot(m3, { r: 4.2, fill: CIRC_COL.ac, opacity: s7 }); f.right(m3, add(m3, u3), Cc, { size: 13, color: CIRC_COL.ac, opacity: s7 });
      f.ticks(A, m3, { n: 2, color: CIRC_COL.ac, opacity: s7 }).ticks(m3, Cc, { n: 2, color: CIRC_COL.ac, opacity: s7 });
    }
    // 8. 모양에 따라
    const s8 = phase(k, 8);
    if (s8 > 0) {
      f.circle(O, 13, { stroke: C.red, w: 2.6, opacity: s8 });
      const kd = kindOf(A, B, Cc);
      pnote(f, 448, kd === "acute" ? "예각삼각형 — 외심은 안" : kd === "right" ? "직각삼각형 — 외심은 빗변의 한가운데" : "둔각삼각형 — 외심은 바깥", { color: C.red, opacity: s8 });
    }
  },
};

// ═══════ 2. 내심 ═══════
const bisInfo = (V, U, W) => {
  const d1 = dirDeg(V, U), d2 = dirDeg(V, W), da = angD(d2 - d1), bis = d1 + da / 2, ang = Math.abs(da);
  const r1 = Math.min(dist(V, U), dist(V, W)) * 0.3, A1 = polar(V, r1, d1), B1 = polar(V, r1, d2), h = r1 * Math.sin(ang * Math.PI / 360), r2 = Math.max(h * 1.35, r1 * 0.55);
  const c = circInt(A1, r2, B1, r2), Pp = dist(c[0], V) > dist(c[1], V) ? c[0] : c[1];
  mustC(near(angleAt(V, U, Pp), angleAt(V, Pp, W), 0.05) && near(dist(Pp, A1), dist(Pp, B1), 0.01), "각의 이등분선");
  const D = meet(V, vecDeg(bis), U, sub(W, U));
  return { d1, d2, da, bis, ang, r1, r2, A1, B1, Pp, D };
};
const INC_COL = [C.blue, C.green, C.orange];
// 각 V의 이등분선: 세 호(꼭짓점에서, 두 변 위 점에서 둘) 후 선 — 한 장면에 호 셋(t0~t1), 다음 장면(t1~t2)에 선
function angleBisector(f, k, t0, t1, V, U, W, color) {
  const I = bisInfo(V, U, W), tt = (j) => t0 + (t1 - t0) * j / 3, a1 = arcThrough(V, I.r1, I.A1, I.B1, 12);
  const a = dirDeg(I.A1, I.Pp), b = dirDeg(I.B1, I.Pp);
  swing(f, k, tt(0), tt(1), { c: V, r: I.r1, from: a1.from, to: a1.to, color, w: 1.9 });
  swing(f, k, tt(1), tt(2), { c: I.A1, r: I.r2, from: a - 22, to: a + 22, color, w: 1.9, start: { c: V, r: I.r1, deg: a1.to, fixed: true } });
  swing(f, k, tt(2), tt(3), { c: I.B1, r: I.r2, from: b + 22, to: b - 22, color, w: 1.9, start: { c: I.A1, r: I.r2, deg: a + 22, fixed: true } });
  dotAt(f, I.A1, color, hit(k, tt(0), tt(1), a1.fx)); dotAt(f, I.B1, color, hit(k, tt(0), tt(1), a1.fy));
  dotAt(f, I.Pp, color, hit(k, tt(2), tt(3), 0.5, true));
  return I;
}
function bisRay(f, k, t0, t1, V, I, color) {
  ruleSeg(f, k, t0, t1, V, I.D, { stroke: color, w: 3.1 });
  const o = k >= t1 ? 1 : clamp((k - (t0 + (t1 - t0) * 0.75)) * 4 / (t1 - t0));
  if (o > 0) {
    const s = I.da > 0 ? [I.d1, I.d1 + I.da / 2] : [I.d2, I.d2 + I.ang / 2];
    f.wedge(V, s[0], I.ang / 2, { r: 30, color, fillOpacity: 0.22, w: 1.6, opacity: o }); f.wedge(V, s[1], I.ang / 2, { r: 30, color, fillOpacity: 0.22, w: 1.6, opacity: o });
  }
}
const TRI_SEEDS = [
  { ax: 110, ay: 370, bx: 520, by: 370, cx: 330, cy: 90 },
  { ax: 150, ay: 380, bx: 500, by: 380, cx: 150, cy: 120 },
  { ax: 100, ay: 380, bx: 520, by: 380, cx: 240, cy: 230 },
  { ax: 130, ay: 380, bx: 490, by: 360, cx: 390, cy: 110 },
];
const triOf = (p) => ({ A: P(p.ax, p.ay), B: P(p.bx, p.by), Cc: P(p.cx, p.cy) });
const incenter = {
  id: "incenter",
  unit: U5,
  title: "내심 — 세 각의 이등분선과 내접원",
  vary: "다른 모양으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) { return pick(TRI_SEEDS, seed); },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ이 있어요. 세 변에 모두 안쪽에서 닿는 원을 그리고 싶어요. 그 원의 중심은 어디일까요?", line: "삼각형의 세 변에 닿는 원의 중심을 찾자", ms: 2600 },
    { say: "각 ㄱ을 반으로 나눠 볼게요. 컴퍼스를 ㄱ에 꽂고 두 변을 지나는 호를 그어요. 그 두 점에서 같은 반지름으로 각의 안쪽에 호를 두 개 그으면 한 점에서 만나요.", line: "ㄱ에서 호 → 두 변 위의 점, 그 두 점에서 같은 반지름의 호 → 교점", why: "두 호가 같은 반지름이라 교점은 두 변 위의 점에서 같은 거리", ms: 7200 },
    { say: "ㄱ에서 그 교점을 지나는 선을 그어 맞은편 변까지 이어요. 이 선이 각 ㄱ을 똑같이 둘로 나눠요. 각을 똑같이 나누는 선을 각의 이등분선이라고 해요.", line: "∠ㄱ의 이등분선", why: "세 변이 같은 두 삼각형이 포개져서 두 각이 같아요", ms: 3600 },
    { say: "각 ㄴ도 똑같이 해요. ㄴ에서 호를 그어 두 변 위의 점을 찾고, 그 점에서 같은 반지름의 호를 두 개 그어요.", line: "∠ㄴ의 이등분선을 같은 방법으로", ms: 7000 },
    { say: "ㄴ에서 그 교점을 지나는 선을 그어요. 두 각의 이등분선이 한 점에서 만나요. 이 점을 ㅇ이라 해요.", line: "두 각의 이등분선의 교점 ㅇ", ms: 3600 },
    { say: "ㅇ에서 변 ㄱㄴ, 변 ㄱㄷ에 수선을 내려요. 수선의 발을 ㅁ, ㅅ이라 해요. ㄱㅇ으로 접으면 ㄱㄴ이 ㄱㄷ에 포개져서 ㅇㅁ이 ㅇㅅ에 꼭 겹쳐요. 그래서 ㅇㅁ과 ㅇㅅ의 길이가 같아요.", line: "각의 이등분선 위의 점은 두 변에서 같은 거리: [[seg:ㅇㅁ]] = [[seg:ㅇㅅ]]", why: "[[line:ㄱㅇ]]로 접으면 ㄱㄴ이 ㄱㄷ에 겹쳐서 수선도 겹쳐요", ms: 5600 },
    { say: "ㅇ은 ㄴ의 이등분선 위에도 있어요. 그러니 변 ㄴㄱ, 변 ㄴㄷ까지의 거리도 같아요. 변 ㄴㄷ에 내린 수선의 발을 ㅂ이라 하면 ㅇㅂ도 같아요. 세 변까지의 거리가 모두 같아요.", line: "[[seg:ㅇㅁ]] = [[seg:ㅇㅂ]] = [[seg:ㅇㅅ]]", why: "ㅇ은 ∠ㄱ의 이등분선 위에도, ∠ㄴ의 이등분선 위에도 있어요", ms: 4800 },
    { say: "ㅇ에 바늘을 꽂고 ㅇㅁ만큼 벌려 한 바퀴 돌려요. 세 변에 한 점씩 닿는 원이 그려져요. 이 원을 내접원, 중심 ㅇ을 내심이라고 해요.", line: "ㅇ을 중심으로 ㅇㅁ을 반지름으로 하는 원 = 내접원, ㅇ = 내심", why: "ㅇ에서 세 변까지의 거리가 같고, 수선의 발에서 변과 닿아요", ms: 4200 },
    { say: "ㅇ은 변 ㄷㄱ, ㄷㄴ까지의 거리도 같으니 ∠ㄷ의 이등분선 위에도 있어요. 세 각의 이등분선이 한 점에서 만나요. 내심은 어떤 삼각형이든 늘 삼각형 안에 있어요.", line: "세 각의 이등분선은 한 점 ㅇ에서 만난다 — 내심은 항상 삼각형 안", why: "[[seg:ㅇㅂ]] = [[seg:ㅇㅅ]]이면 ㅇ은 ∠ㄷ의 이등분선 위", ms: 4000 },
  ],
  draw(f, k, p) {
    const { A, B, Cc } = triOf(p), I = inOf(A, B, Cc), G = centroid(A, B, Cc);
    const Fab = footOn(I, A, B), Fbc = footOn(I, B, Cc), Fca = footOn(I, Cc, A), r = dist(I, Fab);
    mustC(near(dist(I, Fbc), r, 0.01) && near(dist(I, Fca), r, 0.01), "내심에서 세 변까지");
    const s0 = phase(k, 0);
    triLines(f, A, B, Cc, { draw: clamp(s0 * 1.3) });
    [[A, "ㄱ"], [B, "ㄴ"], [Cc, "ㄷ"]].forEach(([q, t], i) => { const o = clamp(s0 * 3 - 1.5 - i * 0.2); dotAt(f, q, C.ink, o, 4.5); outName(f, G, q, t, { opacity: o }); });
    // 1~2. ㄱ의 이등분선
    let I1 = null, I2 = null;
    if (k >= 1) { I1 = angleBisector(f, k, 1, 2, A, B, Cc, INC_COL[0]); if (k >= 2) bisRay(f, k, 2, 3, A, I1, INC_COL[0]); }
    // 3~4. ㄴ의 이등분선
    if (k >= 3) { I2 = angleBisector(f, k, 3, 4, B, Cc, A, INC_COL[1]); if (k >= 4) bisRay(f, k, 4, 5, B, I2, INC_COL[1]); }
    const o4 = phase(k, 4, 0.8, 1);
    if (o4 > 0) { f.dot(I, { r: 5.5, fill: C.red, opacity: o4 }); nm(f, I, "ㅇ", 90, 22, { color: C.red, opacity: o4 }); }
    // 5. ㅇ에서 ㄱㄴ, ㄱㄷ까지
    const s5 = phase(k, 5, 0, 0.35), fl = phase(k, 5, 0.45, 1);
    if (k >= 5) {
      for (const [F, S] of [[Fab, B], [Fca, Cc]]) {
        f.seg(I, F, { stroke: C.red, w: 2.2, dash: "6 5", opacity: s5 }); f.right(F, I, S, { size: 12, color: C.red, opacity: s5 }); f.ticks(I, F, { n: 2, color: C.red, opacity: s5 });
      }
      dotAt(f, Fab, C.red, s5); dotAt(f, Fca, C.red, s5);
      nm(f, Fab, "ㅁ", dirDeg(I, Fab), 22, { color: C.red, opacity: s5 }); nm(f, Fca, "ㅅ", dirDeg(I, Fca), 22, { color: C.red, opacity: s5 });
      mustC(near(dist(fold(Fab, A, I, 1), Fca), 0, 0.05), "ㄱㅇ으로 접으면 ㅇㅁ이 ㅇㅅ에 겹친다");
      if (fl > 0 && k < 6) { const F2 = fold(Fab, A, I, fl); f.poly([A, F2, I], { fill: C.orangeSoft, stroke: C.orange, w: 2, fillOpacity: 0.6, opacity: 1 }); f.dot(F2, { fill: C.orange }); }
    }
    // 6. ㄴㄷ까지
    const s6 = phase(k, 6, 0, 0.5);
    if (k >= 6) {
      f.seg(I, Fbc, { stroke: C.red, w: 2.2, dash: "6 5", opacity: s6 }); f.right(Fbc, I, B, { size: 12, color: C.red, opacity: s6 }); f.ticks(I, Fbc, { n: 2, color: C.red, opacity: s6 });
      dotAt(f, Fbc, C.red, s6); nm(f, Fbc, "ㅂ", dirDeg(I, Fbc), 22, { color: C.red, opacity: s6 });
      if (k >= 6.6) relNote(f, 440, [["seg", "ㅇㅁ"], ["t", "="], ["seg", "ㅇㅂ"], ["t", "="], ["seg", "ㅇㅅ"]], { color: C.red, opacity: phase(k, 6, 0.6, 1) * (1 - phase(k, 7, 0, 0.35)) });
    }
    // 7. 내접원
    swing(f, k, 7, 8, { c: I, r, from: dirDeg(I, Fab), to: dirDeg(I, Fab) + 360, color: C.teal, w: 3 });
    if (k >= 7.9) pnote(f, 440, "ㅇ = 내심, 이 원은 내접원", { color: C.teal, opacity: phase(k, 7, 0.9, 1) * (1 - phase(k, 8, 0, 0.3)) });
    // 8. ㄷ의 이등분선
    if (k > 8.0001) {
      const s8 = phase(k, 8, 0, 0.7), Dc = meet(Cc, unit(Cc, I), A, sub(B, A));
      mustC(near(angleAt(Cc, A, I), angleAt(Cc, I, B), 0.05), "ㄷ의 이등분선이 ㅇ을 지난다");
      f.seg(Cc, Dc, { stroke: INC_COL[2], w: 3, dash: "9 6", grow: clamp(s8 * 1.2) });
      f.circle(I, 13, { stroke: C.red, w: 2.4, opacity: phase(k, 8, 0.6, 1) });
    }
  },
};

// ═══════ 3. 수심 ═══════
const bigOf = (A, B, Cc) => ({ Rr: add(sub(B, A), Cc), Mm: add(sub(Cc, B), A), Bb: add(sub(A, Cc), B) });   // ㄹ = ㄴ+ㄷ−ㄱ, ㅁ = ㄷ+ㄱ−ㄴ, ㅂ = ㄱ+ㄴ−ㄷ
const orthoOf = (A, B, Cc) => meet(A, perpDir(B, Cc), B, perpDir(Cc, A));
const ALT_COL = [C.purple, C.purple, C.purple];
// 꼭짓점 V에서 변 BC(의 연장선)에 내린 높이. 수심 H까지 길게. 발이 변 밖이면 변의 연장선을 점선으로
function altitude(f, k, t0, t1, V, Bn, Cn, H, color = C.purple) {
  const F = footOn(V, Bn, Cn), u = unit(V, F), tF = dist(V, F), tH = dotp(sub(H, V), u);
  const lo = Math.min(0, tH - 16), hi = Math.max(tF, tH + 16);
  const s = clamp((k - t0) / (t1 - t0)), g = k > t1 ? 1 : s;
  const inSide = dotp(sub(F, Bn), unit(Bn, Cn)) >= 0 && dotp(sub(F, Cn), unit(Cn, Bn)) >= 0;
  if (!inSide && k >= t0) { const nearEnd = dist(F, Bn) < dist(F, Cn) ? Bn : Cn; f.seg(nearEnd, F, { stroke: C.soft, w: 2, dash: "6 5", grow: g }); }
  ruleSeg(f, k, t0, t1, add(V, mul(u, lo)), add(V, mul(u, hi)), { stroke: color, w: 3 });
  const o = k >= t1 ? 1 : clamp((k - (t0 + (t1 - t0) * 0.8)) * 5 / (t1 - t0));
  if (o > 0) f.right(F, V, mid(Bn, Cn), { size: 13, color, opacity: o });
  return F;
}
const orthocenter = {
  id: "orthocenter",
  unit: U5,
  title: "수심 — 세 높이는 왜 한 점에서 만날까",
  vary: "다른 모양으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) {
    return pick([
      { ax: 240, ay: 285, bx: 410, by: 285, cx: 310, cy: 170 },
      { ax: 225, ay: 290, bx: 415, by: 300, cx: 360, cy: 165 },
      { ax: 200, ay: 270, bx: 440, by: 270, cx: 310, cy: 190 },
      { ax: 260, ay: 300, bx: 395, by: 280, cx: 285, cy: 160 },
    ], seed);
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ이 있어요. 꼭짓점에서 맞은편 변에 수직으로 내린 선을 높이라고 해요. 세 높이가 한 점에서 만날지 따져 봐요.", line: "삼각형의 세 높이는 한 점에서 만날까?", ms: 3000 },
    { say: "세 꼭짓점에서 각각 맞은편 변과 평행한 선을 그어요. 세 선이 서로 만나서 큰 삼각형 ㄹㅁㅂ이 생겨요.", line: "꼭짓점마다 맞은편 변과 평행한 선 → 큰 삼각형 ㄹㅁㅂ", ms: 6600 },
    { say: "ㅂㄱㄷㄴ은 마주 보는 변이 서로 평행한 사각형이라서 ㅂㄱ과 ㄴㄷ의 길이가 같아요. ㅁㄱㄴㄷ도 마찬가지라 ㅁㄱ과 ㄴㄷ이 같아요. 그래서 ㄱ은 ㅁㅂ의 한가운데예요. ㄴ, ㄷ도 마찬가지로 큰 삼각형 변의 한가운데예요.", line: "ㄱ, ㄴ, ㄷ은 큰 삼각형 ㄹㅁㅂ의 세 변의 한가운데", why: "마주 보는 변이 평행한 사각형은 마주 보는 변의 길이가 같아요: [[seg:ㅂㄱ]] = [[seg:ㄴㄷ]] = [[seg:ㄱㅁ]]", ms: 7000 },
    { say: "ㄱ에서 변 ㄴㄷ에 높이를 내려요. ㅁㅂ은 ㄴㄷ과 평행하니까 이 높이는 ㅁㅂ과도 수직이에요. 게다가 ㄱ이 ㅁㅂ의 한가운데라서, 이 높이는 ㅁㅂ의 수직이등분선이에요.", line: "ㄱ에서 내린 높이는 [[seg:ㅁㅂ]]의 수직이등분선", why: "높이 ⊥ [[seg:ㄴㄷ]]이고 [[seg:ㅁㅂ]] ∥ [[seg:ㄴㄷ]]이라 높이 ⊥ [[seg:ㅁㅂ]], 그리고 ㄱ은 [[seg:ㅁㅂ]]의 한가운데", ms: 4200 },
    { say: "ㄴ, ㄷ에서 내린 높이도 같은 까닭이에요. ㄴ에서 내린 높이는 ㅂㄹ의 수직이등분선, ㄷ에서 내린 높이는 ㄹㅁ의 수직이등분선이에요.", line: "ㄴ, ㄷ에서 내린 높이도 큰 삼각형 변의 수직이등분선", why: "ㄴ은 [[seg:ㅂㄹ]], ㄷ은 [[seg:ㄹㅁ]]의 한가운데이고 평행한 변에 수직", ms: 5400 },
    { say: "큰 삼각형 ㄹㅁㅂ의 세 변의 수직이등분선은 한 점에서 만나요. 외심 이야기에서 본 것과 같아요. 그러니 삼각형 ㄱㄴㄷ의 세 높이도 한 점에서 만나요. 이 점 ㅎ을 수심이라고 해요.", line: "세 높이는 한 점 ㅎ에서 만난다 → ㅎ = 수심", why: "큰 삼각형의 세 수직이등분선이 한 점(외심)에서 만나요", ms: 4400 },
  ],
  draw(f, k, p) {
    const { A, B, Cc } = triOf(p), { Rr, Mm, Bb } = bigOf(A, B, Cc), H = orthoOf(A, B, Cc), G = centroid(Rr, Mm, Bb);
    mustC(near(dist(mid(Mm, Bb), A), 0, 0.01) && near(dist(mid(Bb, Rr), B), 0, 0.01) && near(dist(mid(Rr, Mm), Cc), 0, 0.01), "ㄱ, ㄴ, ㄷ이 큰 삼각형 변의 한가운데");
    mustC(near(cross(sub(Mm, Bb), sub(B, Cc)), 0, 0.5) && near(cross(sub(Bb, Rr), sub(Cc, A)), 0, 0.5) && near(cross(sub(Rr, Mm), sub(A, B)), 0, 0.5), "큰 삼각형의 변은 맞은편 변과 평행");
    mustC(near(dist(H, Rr), dist(H, Mm), 0.01) && near(dist(H, Mm), dist(H, Bb), 0.01) && near(dotp(sub(H, A), sub(B, Cc)), 0, 0.01) && near(dotp(sub(H, B), sub(Cc, A)), 0, 0.01) && near(dotp(sub(H, Cc), sub(A, B)), 0, 0.01), "수심");
    const s0 = phase(k, 0), cmid = centroid(A, B, Cc);
    // 큰 삼각형과 평행사변형 바탕(작은 삼각형 아래에 먼저)
    const s2a = phase(k, 2, 0, 0.3), s2b = phase(k, 2, 0.32, 0.62), s2c = phase(k, 2, 0.66, 1);
    if (k >= 2 && k < 3) {
      f.poly([Bb, A, Cc, B], { fill: C.orangeSoft, stroke: "none", fillOpacity: 0.7 * s2a * (1 - phase(k, 3, 0, 0.3)), opacity: 1 });
      f.poly([Mm, A, B, Cc], { fill: C.blueSoft, stroke: "none", fillOpacity: 0.7 * s2b * (1 - phase(k, 3, 0, 0.3)), opacity: 1 });
    }
    triLines(f, A, B, Cc, { draw: clamp(s0 * 1.3) });
    [[A, "ㄱ"], [B, "ㄴ"], [Cc, "ㄷ"]].forEach(([q, t], i) => { const o = clamp(s0 * 3 - 1.5 - i * 0.2); dotAt(f, q, C.ink, o, 4.5); nm(f, q, t, dirDeg(cmid, q), 24, { opacity: o }); });
    // 1. 평행선 세 줄 = 큰 삼각형의 세 변
    const sides = [[Bb, Mm, C.blue, 0], [Bb, Rr, C.green, 1], [Rr, Mm, C.orange, 2]];
    sides.forEach(([a, b, col, j]) => { ruleSeg(f, k, 1 + j / 3, 1 + (j + 1) / 3, a, b, { stroke: col, w: 2.8, side: -1 }); });
    const vo = phase(k, 1, 0.88, 1) + (k >= 2 ? 1 : 0);
    if (vo > 0) {
      [[Rr, "ㄹ"], [Mm, "ㅁ"], [Bb, "ㅂ"]].forEach(([q, t]) => { dotAt(f, q, C.ink, clamp(vo), 4); nm(f, q, t, dirDeg(G, q), 24, { opacity: clamp(vo) }); });
    }
    // 2. 같은 길이
    if (k >= 2) {
      const tk = (a, b, n, col, o) => f.ticks(a, b, { n, color: col, opacity: o });
      tk(Bb, A, 2, C.red, s2a); tk(Cc, B, 2, C.red, s2a);
      tk(A, Mm, 2, C.red, s2b);
      tk(B, Rr, 1, C.teal, s2c); tk(Bb, B, 1, C.teal, s2c); tk(A, Cc, 1, C.teal, s2c);
      tk(Cc, Rr, 3, C.purple, s2c); tk(Cc, Mm, 3, C.purple, s2c); tk(A, B, 3, C.purple, s2c);
      if (s2c > 0.5) for (const q of [A, B, Cc]) f.dot(q, { r: 5.5, fill: C.red, opacity: s2c });
    }
    if (k >= 2.62 && k < 3) relNote(f, 448, [["seg", "ㅂㄱ"], ["t", "="], ["seg", "ㄱㅁ"], ["t", "(ㄱ은 ㅁㅂ의 한가운데)"]], { size: 19, color: C.red, opacity: phase(k, 2, 0.62, 0.78) });
    // 3. ㄱ에서의 높이
    if (k >= 3) {
      altitude(f, k, 3, 4, A, B, Cc, H);
      const ob = phase(k, 3, 0.8, 1) + (k >= 4 ? 1 : 0);
      f.right(A, footOn(A, B, Cc), Mm, { size: 13, color: C.purple, opacity: clamp(ob) });
      if (k < 4) relNote(f, 448, [["t", "ㄱㅁ = ㄱㅂ, 높이 ⊥ ㅁㅂ → 높이는 ㅁㅂ의 수직이등분선"]], { size: 18, color: C.purple, opacity: phase(k, 3, 0.7, 0.9) });
    }
    // 4. 나머지 높이
    if (k >= 4) {
      altitude(f, k, 4, 4.5, B, Cc, A, H); altitude(f, k, 4.5, 5, Cc, A, B, H);
      const ob = clamp(phase(k, 4, 0.6, 1) + (k >= 5 ? 1 : 0));
      f.right(B, footOn(B, Cc, A), Rr, { size: 13, color: C.purple, opacity: ob }); f.right(Cc, footOn(Cc, A, B), Mm, { size: 13, color: C.purple, opacity: ob });
    }
    // 5. 수심
    const s5 = phase(k, 5);
    if (s5 > 0) {
      f.circle(H, 13, { stroke: C.red, w: 2.6, opacity: s5 }); f.dot(H, { r: 5.5, fill: C.red, opacity: s5 });
      nm(f, H, "ㅎ", 60, 26, { color: C.red, opacity: s5 });
      pnote(f, 448, "세 높이는 한 점 ㅎ에서 만나요 — 수심", { color: C.red, opacity: s5 });
    }
  },
};

// ═══════ 4. 방심과 오일러 직선(소개) ═══════
const excenterEuler = {
  id: "excenter-euler",
  unit: U5,
  title: "방심과 오일러 직선 — 이런 것도 있다",
  vary: "다른 모양으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) {
    return pick([
      { ax: 564, ay: 318, bx: 314, by: 125, cx: 266, cy: 272 },
      { ax: 593, ay: 240, bx: 283, by: 146, cx: 262, cy: 305 },
      { ax: 560, ay: 246, bx: 268, by: 168, cx: 252, cy: 322 },
      { ax: 584, ay: 170, bx: 303, by: 155, cx: 319, cy: 331 },
    ], seed);
  },
  scenes: [
    { say: "삼각형에는 외심, 내심, 수심 말고도 흥미로운 점이 더 있어요. 이번에는 증명하지 않고 이런 것도 있다는 것만 소개할게요. 먼저 삼각형 ㄱㄴㄷ이에요.", line: "삼각형의 또 다른 특별한 점들을 구경하자 (소개)", ms: 3000 },
    { say: "한 각의 이등분선과, 다른 두 꼭짓점의 바깥쪽 각을 반으로 나누는 선 둘이 한 점에서 만나요. 이 점 ㅅ을 방심이라고 해요. 바깥쪽 각은 한 변을 길게 늘여서 생기는 각이에요.", line: "∠ㄱ의 이등분선 + ∠ㄴ, ∠ㄷ의 바깥쪽 각의 이등분선이 한 점 ㅅ에서 만난다 → ㅅ = 방심", why: "각의 이등분선 위의 점은 두 변에서 같은 거리라서 내심과 같은 방법으로 알 수 있어요", ms: 5800 },
    { say: "ㅅ에서 세 직선까지의 거리가 같아요. ㅅ을 중심으로 그 거리만큼 원을 그리면, 변 ㄴㄷ과 나머지 두 변의 연장선에 한 점씩 닿아요. 이 원이 방심원이에요.", line: "방심원: 변 ㄴㄷ과 두 변의 연장선에 닿는 원", why: "ㅅ에서 변 ㄴㄷ, ㄱㄴ의 연장선, ㄱㄷ의 연장선까지의 거리가 같아요", ms: 4200 },
    { say: "이번에는 다른 세 점이에요. 세 변의 수직이등분선이 만나는 외심 ㅇ, 꼭짓점과 맞은편 변의 한가운데를 이은 세 선(중선)이 만나는 무게중심 ㅈ, 세 높이가 만나는 수심 ㅎ을 찍어 봐요.", line: "외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ", ms: 5600 },
    { say: "세 점 ㅇ, ㅈ, ㅎ이 한 직선 위에 놓여요! 이 직선을 오일러 직선이라고 해요. 삼각형이 어떤 모양이든(정삼각형이 아니면) 늘 그래요.", line: "ㅇ, ㅈ, ㅎ은 한 직선 위에 있다 — 오일러 직선", ms: 4200 },
    { say: "더 놀라운 것이 있어요. ㅇㅈ의 길이와 ㅈㅎ의 길이의 비는 늘 1 대 2예요. 이것도 증명은 하지 않고 소개만 해요.", line: "[[seg:ㅇㅈ]] : [[seg:ㅈㅎ]] = 1 : 2", ms: 4400 },
  ],
  draw(f, k, p) {
    const { A, B, Cc } = triOf(p), G0 = centroid(A, B, Cc), a = dist(B, Cc), b = dist(Cc, A), c = dist(A, B);
    const I = inOf(A, B, Cc), Ia = P((-a * A.x + b * B.x + c * Cc.x) / (-a + b + c), (-a * A.y + b * B.y + c * Cc.y) / (-a + b + c));
    const Fbc = footOn(Ia, B, Cc), Fab = footOn(Ia, A, B), Fac = footOn(Ia, A, Cc), ra = dist(Ia, Fbc);
    mustC(near(dist(Ia, Fab), ra, 0.01) && near(dist(Ia, Fac), ra, 0.01), "방심에서 세 직선까지의 거리");
    mustC(near(angleAt(A, B, Ia), angleAt(A, Ia, Cc), 0.05), "ㄱ의 이등분선이 ㅅ을 지난다");
    const O = circumOf(A, B, Cc), H = orthoOf(A, B, Cc), Gc = centroid(A, B, Cc), Rr = dist(O, A);
    mustC(near(dist(Gc, add(O, mul(sub(H, O), 1 / 3))), 0, 0.01) && near(cross(sub(H, O), sub(Gc, O)), 0, 0.5), "오일러 직선");
    mustC(a < b && a < c, "ㄱ의 맞은편 변이 가장 짧다(방심원이 종이 안에 들어오게)");
    const s0 = phase(k, 0), ex = k < 3 ? 1 : 1 - phase(k, 3, 0, 0.45), eu = k < 3 ? 0 : clamp(phase(k, 3, 0.3, 0.8) + (k >= 4 ? 1 : 0));
    triLines(f, A, B, Cc, { draw: clamp(s0 * 1.3) });
    [[A, "ㄱ"], [B, "ㄴ"], [Cc, "ㄷ"]].forEach(([q, t], i) => { const o = clamp(s0 * 3 - 1.5 - i * 0.2); dotAt(f, q, C.ink, o, 4.5); outName(f, G0, q, t, { opacity: o }); });
    // 1. 방심
    if (k > 1.0001 && ex > 0) {
      const s1 = phase(k, 1, 0, 0.3), s2 = phase(k, 1, 0.3, 0.6), s3 = phase(k, 1, 0.6, 0.95);
      // 변의 연장선(바깥쪽 각을 만든다)
      const eB = add(B, mul(unit(A, B), 70)), eC = add(Cc, mul(unit(A, Cc), 70));
      f.seg(B, eB, { stroke: C.soft, w: 2, dash: "6 5", grow: s1, opacity: ex }); f.seg(Cc, eC, { stroke: C.soft, w: 2, dash: "6 5", grow: s1, opacity: ex });
      // ㄱ의 안쪽 이등분선: ㄱ에서 ㅅ까지
      const ln = (V, W, col, g) => f.seg(V, W, { stroke: col, w: 3, grow: g, opacity: ex });
      ln(A, Ia, INC_COL[0], s2);
      // 바깥쪽 각과 그 이등분선
      for (const [V, Ext, W, g, col] of [[B, eB, Cc, s3, INC_COL[1]], [Cc, eC, B, s3, INC_COL[2]]]) {
        const d1 = dirDeg(V, Ext), da = angD(dirDeg(V, W) - d1), st = da > 0 ? d1 : d1 + da;
        f.wedge(V, st, Math.abs(da), { r: 30, color: col, fillOpacity: 0.2, w: 1.6, opacity: s3 * ex });
        mustC(near(angleAt(V, Ext, Ia), angleAt(V, Ia, W), 0.05), "바깥쪽 각의 이등분선이 ㅅ을 지난다");
        const dir = unit(V, Ia), back = add(V, mul(dir, -36));
        ln(back, add(Ia, mul(dir, 24)), col, g);
      }
      const od = phase(k, 1, 0.92, 1) + (k >= 2 ? 1 : 0);
      f.dot(Ia, { r: 5.5, fill: C.red, opacity: clamp(od) * ex }); nm(f, Ia, "ㅅ", dirDeg(G0, Ia), 24, { color: C.red, opacity: clamp(od) * ex });
    }
    // 2. 방심원
    if (k >= 2 && ex > 0) {
      swing(f, k, 2, 3, { c: Ia, r: ra, from: dirDeg(Ia, Fbc), to: dirDeg(Ia, Fbc) + 360, color: C.teal, w: 3 });
      const so = phase(k, 2, 0.85, 1) + (k >= 3 ? 1 : 0);
      for (const [F, S] of [[Fbc, Cc], [Fab, A], [Fac, A]]) { f.seg(Ia, F, { stroke: C.red, w: 2, dash: "6 5", opacity: clamp(so) * ex }); f.right(F, Ia, S, { size: 11, color: C.red, opacity: clamp(so) * ex }); f.dot(F, { r: 3.8, fill: C.red, opacity: clamp(so) * ex }); }
      if (k < 3) pnote(f, 448, "ㅅ = 방심, 이 원은 방심원", { color: C.teal, opacity: phase(k, 2, 0.85, 1) });
    }
    // 3~5. 외심·무게중심·수심, 오일러 직선
    if (k >= 3) {
      const d3 = phase(k, 3, 0.3, 1) + (k >= 4 ? 1 : 0), dm = clamp(d3);
      f.circle(O, Rr, { stroke: C.soft, w: 1.6, dash: "5 5", opacity: 0.8 * dm });
      for (const [V, W] of [[A, mid(B, Cc)], [B, mid(Cc, A)], [Cc, mid(A, B)]]) f.seg(V, W, { stroke: C.soft, w: 1.6, dash: "5 5", opacity: 0.8 * dm });
      for (const [V, Bn, Cn] of [[A, B, Cc], [B, Cc, A], [Cc, A, B]]) f.seg(V, footOn(V, Bn, Cn), { stroke: C.soft, w: 1.6, dash: "5 5", opacity: 0.8 * dm });
      const pts3 = [[O, "ㅇ", C.blue, 0.05], [Gc, "ㅈ", C.green, 0.4], [H, "ㅎ", C.purple, 0.7]];
      pts3.forEach(([q, t, col, at]) => { const o = clamp(phase(k, 3, at, at + 0.28) + (k >= 4 ? 1 : 0)); f.dot(q, { r: 5.5, fill: col, opacity: o }); nm(f, q, t, 25, 24, { color: col, opacity: o }); });
      if (k >= 4) {
        const u = unit(O, H), l0 = add(O, mul(u, -34)), l1 = add(H, mul(u, 34));
        ruleSeg(f, k, 4, 4.8, l0, l1, { stroke: C.red, w: 3.2 });
        const fin = phase(k, 4, 0.7, 1);
        if (fin > 0 && k < 5) pnote(f, 448, "ㅇ, ㅈ, ㅎ은 한 직선 위 — 오일러 직선", { color: C.red, opacity: fin });
        if (k >= 5) {
          const m23 = lerp(O, H, 2 / 3), s5 = phase(k, 5, 0, 0.5);
          f.ticks(O, Gc, { n: 1, color: C.red, opacity: s5 }); f.ticks(Gc, m23, { n: 1, color: C.red, opacity: s5 }); f.ticks(m23, H, { n: 1, color: C.red, opacity: s5 });
          f.dot(m23, { r: 3.8, fill: C.red, opacity: s5 });
          const nrm0 = P(-u.y, u.x), nrm = dotp(nrm0, P(0.9, -0.42)) > 0 ? mul(nrm0, -1) : nrm0, side = (v) => add(v, mul(nrm, 24));
          f.label(side(mid(O, Gc)), "1", { size: 22, font: "plain", color: C.red, opacity: s5 });
          f.label(side(mid(Gc, H)), "2", { size: 22, font: "plain", color: C.red, opacity: s5 });
          relNote(f, 448, [["seg", "ㅇㅈ"], ["t", ":"], ["seg", "ㅈㅎ"], ["t", "= 1 : 2"]], { size: 21, color: C.red, opacity: phase(k, 5, 0.4, 1) });
        }
      }
    }
  },
};

// ═══════ 5. 원의 중심 찾기 ═══════
const circleCenter = {
  id: "circle-center",
  unit: U6,
  title: "원의 중심 찾기",
  vary: "다른 원으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) {
    return pick([
      { R: 150, a: 200, b: 315, c: 430 },
      { R: 158, a: 150, b: 290, c: 400 },
      { R: 145, a: 230, b: 330, c: 470 },
      { R: 152, a: 170, b: 260, c: 380 },
    ], seed);
  },
  scenes: [
    { say: "원이 하나 있는데 중심이 어디인지 표시가 지워졌어요. 원 위에 점 ㄱ, ㄴ, ㄷ을 잡고, 자와 컴퍼스로 중심을 찾아봐요.", line: "중심을 모르는 원에서 중심을 찾자", ms: 3000 },
    { say: "ㄱ과 ㄴ, ㄴ과 ㄷ을 선분으로 이어요. 원 위의 두 점을 이은 선분을 현이라고 해요.", line: "현 ㄱㄴ, 현 ㄴㄷ", ms: 2800 },
    { say: "현 ㄱㄴ의 양 끝 ㄱ, ㄴ에서 같은 반지름으로 호를 그어요. 두 호가 위아래 두 점에서 만나요.", line: "ㄱ, ㄴ에서 같은 반지름의 호 → 교점 둘", why: "두 교점은 ㄱ, ㄴ에서 같은 거리", ms: 5000 },
    { say: "두 교점을 이은 선은 현 ㄱㄴ의 수직이등분선이에요. 중심은 ㄱ, ㄴ에서 같은 거리(반지름)에 있으니 이 선 위에 있어요.", line: "중심은 [[seg:ㄱㄴ]]의 수직이등분선 위에 있다", why: "중심에서 ㄱ, ㄴ까지는 둘 다 반지름이라서 같은 거리", ms: 3600 },
    { say: "현 ㄴㄷ에도 똑같이 해요. ㄴ, ㄷ에서 같은 반지름의 호를 그어요.", line: "ㄴ, ㄷ에서 같은 반지름의 호 → 교점 둘", ms: 5000 },
    { say: "두 교점을 이어 현 ㄴㄷ의 수직이등분선을 그어요. 중심은 이 선 위에도 있어요. 그러니 두 선이 만나는 점 ㅇ이 중심이에요.", line: "중심은 [[seg:ㄴㄷ]]의 수직이등분선 위에도 있다 → 두 선의 교점 ㅇ", why: "두 직선은 한 점에서만 만나서 그 점이 중심", ms: 3800 },
    { say: "ㅇㄱ, ㅇㄴ, ㅇㄷ을 그어 보면 길이가 모두 같아요. ㅇ에서 원 위의 세 점까지 같은 거리라는 뜻이에요.", line: "[[seg:ㅇㄱ]] = [[seg:ㅇㄴ]] = [[seg:ㅇㄷ]]", why: "ㅇ은 두 수직이등분선 위에 한꺼번에 있어요", ms: 3600 },
    { say: "정말 중심이 맞는지 확인해요. ㅇ에 바늘을 꽂고 ㅇㄱ만큼 벌려서 한 바퀴 돌리면, 처음 원과 꼭 겹쳐요.", line: "ㅇ을 중심으로 ㅇㄱ을 반지름으로 한 원이 처음 원과 겹친다 → ㅇ = 원의 중심", ms: 4200 },
  ],
  draw(f, k, p) {
    const O = P(320, 232), { R } = p, A = polar(O, R, p.a), B = polar(O, R, p.b), Cc = polar(O, R, p.c);
    const Oc = circumOf(A, B, Cc);
    mustC(near(dist(Oc, O), 0, 0.05), "세 점을 지나는 원의 중심");
    const s0 = phase(k, 0);
    f.circle(O, R, { stroke: C.ink, w: 3, draw: clamp(s0 * 1.3) });
    [[A, "ㄱ"], [B, "ㄴ"], [Cc, "ㄷ"]].forEach(([q, t], i) => { const o = clamp(s0 * 3 - 1.5 - i * 0.25); dotAt(f, q, C.ink, o, 4.5); outName(f, O, q, t, { opacity: o }); });
    // 1. 현
    ruleSeg(f, k, 1, 1.5, A, B, { stroke: C.ink, w: 2.6 }); ruleSeg(f, k, 1.5, 2, B, Cc, { stroke: C.ink, w: 2.6 });
    // 2~3. 현 ㄱㄴ
    const cov = [O];
    if (k >= 2) { const b1 = bisectArcs(f, k, 2, 3, A, B, C.blue); if (k >= 3) bisLine(f, k, 3, 4, A, B, b1.X, b1.Y, C.blue, cov, { margin: R + 12 }); }
    // 4~5. 현 ㄴㄷ
    if (k >= 4) { const b2 = bisectArcs(f, k, 4, 5, B, Cc, C.green); if (k >= 5) bisLine(f, k, 5, 6, B, Cc, b2.X, b2.Y, C.green, cov, { margin: R + 12 }); }
    const o5 = phase(k, 5, 0.8, 1);
    if (o5 > 0) { f.dot(Oc, { r: 5.5, fill: C.red, opacity: o5 }); nm(f, Oc, "ㅇ", 305, 24, { color: C.red, opacity: o5 }); }
    // 6. 같은 거리
    const e = phase(k, 6, 0, 0.7);
    mustC(near(dist(Oc, A), R, 0.01) && near(dist(Oc, B), R, 0.01) && near(dist(Oc, Cc), R, 0.01), "ㅇ에서 세 점까지");
    for (const q of [A, B, Cc]) if (e > 0) { f.seg(Oc, q, { stroke: C.red, w: 2, dash: "6 5", opacity: e }); f.ticks(Oc, q, { n: 3, color: C.red, opacity: e }); }
    if (k >= 6.6) relNote(f, 448, [["seg", "ㅇㄱ"], ["t", "="], ["seg", "ㅇㄴ"], ["t", "="], ["seg", "ㅇㄷ"]], { color: C.red, opacity: phase(k, 6, 0.6, 1) * (1 - phase(k, 7, 0, 0.3)) });
    // 7. 컴퍼스로 확인
    swing(f, k, 7, 8, { c: Oc, r: R, from: dirDeg(Oc, A), to: dirDeg(Oc, A) + 360, color: C.red, w: 3 });
    if (k >= 7.9) pnote(f, 448, "원과 꼭 겹쳐요 — ㅇ이 중심", { color: C.red, opacity: phase(k, 7, 0.9, 1) });
  },
};

// ═══════ 6. 원 밖의 점에서 접선 긋기 ═══════
const tangentFrom = {
  id: "tangent-from-point",
  unit: U6,
  title: "원 밖의 점에서 접선 긋기",
  vary: "다른 점으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) { return pick([{ R: 85, d: 250, phi: 12 }, { R: 80, d: 235, phi: -18 }, { R: 92, d: 260, phi: 28 }, { R: 76, d: 225, phi: 4 }], seed); },
  scenes: [
    { say: "원 ㅇ과, 원 밖의 점 ㅍ이 있어요. 점 ㅍ에서 이 원에 닿는 직선을 그어 볼게요. 원과 딱 한 점에서만 만나는 직선을 접선, 닿는 점을 접점이라고 해요.", line: "원 밖의 점 ㅍ에서 원에 접선을 긋자", ms: 4000 },
    { say: "먼저 중심 ㅇ과 점 ㅍ을 선분으로 이어요.", line: "선분 ㅇㅍ", ms: 2000 },
    { say: "선분 ㅇㅍ의 한가운데를 찾아요. ㅇ과 ㅍ에서 같은 반지름의 호를 그어요. 두 호가 위아래 두 점에서 만나요.", line: "ㅇ, ㅍ에서 같은 반지름의 호 → 교점 둘", why: "두 교점은 ㅇ, ㅍ에서 같은 거리", ms: 5000 },
    { say: "두 교점을 이은 선이 ㅇㅍ과 만나는 점이 한가운데 ㅁ이에요.", line: "수직이등분선과 [[seg:ㅇㅍ]]이 만나는 점 ㅁ = [[seg:ㅇㅍ]]의 중점", why: "수직이등분선은 선분을 똑같이 둘로 나눠요", ms: 3400 },
    { say: "ㅁ에 바늘을 꽂고 ㅁㅇ만큼 벌려 원을 그려요. ㅇㅍ이 이 원의 지름이에요. 이 원이 처음 원과 두 점에서 만나요. 그 점을 ㅈ, ㅊ이라 해요.", line: "ㅁ을 중심으로 [[seg:ㅇㅍ]]을 지름으로 하는 원 → 처음 원과의 교점 ㅈ, ㅊ", ms: 5200 },
    { say: "자로 ㅍ과 ㅈ, ㅍ과 ㅊ을 이어요. 이 두 선이 접선이에요.", line: "직선 ㅍㅈ, 직선 ㅍㅊ", ms: 3400 },
    { say: "왜 접선일까요? 작은 원 위에 점 ㅌ을 잡고 ㅇㅌ, ㅍㅌ을 이어 보세요. ㅌ이 어디에 있든 ∠ㅇㅌㅍ는 90°예요. 지름의 양 끝을 원 위의 점에서 바라본 각(지름 위의 원주각)은 늘 90°이기 때문이에요.", line: "지름 [[seg:ㅇㅍ]] 위의 원주각: ∠ㅇㅌㅍ = 90°", why: "원 위에서 호의 양 끝을 바라본 각을 원주각이라 하고, 지름 위의 원주각은 90°예요", ms: 5800 },
    { say: "ㅌ이 ㅈ에 오면 ∠ㅇㅈㅍ = 90°예요. ㅇㅈ는 처음 원의 반지름이고, ㅍㅈ는 그 반지름에 수직이에요. 반지름 끝에서 수직으로 만나는 직선은 원에 한 점에서만 닿아요. 그래서 ㅍㅈ는 접선이에요. ㅍㅊ도 같아요.", line: "∠ㅇㅈㅍ = ∠ㅇㅊㅍ = 90° → ㅍㅈ, ㅍㅊ는 접선", why: "반지름과 수직인 직선은 원에 한 점에서만 닿아요", ms: 5000 },
    { say: "두 접선의 길이도 같아요. 직선 ㅇㅍ으로 접으면 ㅈ이 ㅊ에 꼭 겹쳐요. ㅇㅈ = ㅇㅊ(반지름)이고 ㅇㅍ은 공통이라서 그래요.", line: "접선의 길이 [[seg:ㅍㅈ]] = [[seg:ㅍㅊ]]", why: "[[line:ㅇㅍ]]로 접으면 ㅈ이 ㅊ에 겹쳐요", ms: 4600 },
  ],
  draw(f, k, p) {
    const O = P(190, 238), { R, d, phi } = p, Pp = polar(O, d, phi), Mm = mid(O, Pp), rm = d / 2, u = unit(O, Pp);
    const js = circInt(O, R, Mm, rm), J = cross(u, sub(js[0], O)) < 0 ? js[0] : js[1], Kk = J === js[0] ? js[1] : js[0];
    mustC(near(dist(Mm, J), rm, 0.01) && near(dist(O, J), R, 0.01) && near(dotp(sub(J, O), sub(J, Pp)), 0, 0.5) && near(dotp(sub(Kk, O), sub(Kk, Pp)), 0, 0.5) && near(dist(Pp, J), dist(Pp, Kk), 0.01), "접선");
    const s0 = phase(k, 0);
    f.circle(O, R, { stroke: C.ink, w: 3, draw: clamp(s0 * 1.3) });
    dotAt(f, O, C.ink, clamp(s0 * 2 - 0.5), 4.5); nm(f, O, "ㅇ", 235, 22, { opacity: clamp(s0 * 2 - 0.5) });
    dotAt(f, Pp, C.ink, clamp(s0 * 2 - 0.7), 4.5); nm(f, Pp, "ㅍ", 20, 24, { opacity: clamp(s0 * 2 - 0.7) });
    // 1. ㅇㅍ
    ruleSeg(f, k, 1, 2, O, Pp, { stroke: C.ink, w: 2.4 });
    // 2~3. 한가운데
    if (k >= 2) {
      const b = bisectArcs(f, k, 2, 3, O, Pp, C.blue);
      if (k >= 3) {
        const uu = unit(b.Y, b.X);
        ruleSeg(f, k, 3, 4, add(Mm, mul(uu, -42)), add(Mm, mul(uu, 42)), { stroke: C.blue, w: 2.4 });
        const fin = k >= 4 ? 1 : clamp((k - 3.7) * 5);
        if (fin > 0) { f.dot(Mm, { r: 4.8, fill: C.red, opacity: fin }); nm(f, Mm, "ㅁ", dirDeg(Mm, b.X) + 40, 22, { color: C.red, opacity: fin }); f.right(Mm, b.X, Pp, { size: 12, color: C.blue, opacity: fin }); f.ticks(O, Mm, { n: 2, color: C.blue, opacity: fin }).ticks(Mm, Pp, { n: 2, color: C.blue, opacity: fin }); }
      }
    }
    // 4. 작은 원
    swing(f, k, 4, 5, { c: Mm, r: rm, from: dirDeg(Mm, Pp), to: dirDeg(Mm, Pp) + 360, color: C.green, w: 2.6 });
    const o4 = phase(k, 4, 0.7, 0.95) + (k >= 5 ? 1 : 0);
    if (o4 > 0) { const o = clamp(o4); dotAt(f, J, C.red, o, 5); dotAt(f, Kk, C.red, o, 5); nm(f, J, "ㅈ", dirDeg(O, J), 24, { color: C.red, opacity: o }); nm(f, Kk, "ㅊ", dirDeg(O, Kk), 24, { color: C.red, opacity: o }); }
    // 5. 접선
    const ext = (q) => add(q, mul(unit(Pp, q), 34));
    ruleSeg(f, k, 5, 5.5, Pp, ext(J), { stroke: C.purple, w: 3.2 }); ruleSeg(f, k, 5.5, 6, Pp, ext(Kk), { stroke: C.purple, w: 3.2 });
    // 6. 원주각 90°
    if (k > 6.0001) {
      const s6 = phase(k, 6, 0.1, 0.95), th = dirDeg(Mm, Pp), tj = dirDeg(Mm, J), dl = angD(tj - th), sg = Math.sign(dl) || 1, away = 34 + (Math.abs(dl) - 34) * s6;
      const T = k >= 7 ? J : polar(Mm, rm, th + sg * away);
      if (k < 7) {
        mustC(near(angleAt(T, O, Pp), 90, 0.05), "지름 위의 원주각은 90°");
        f.seg(T, O, { stroke: C.orange, w: 2.2, dash: "6 5" }); f.seg(T, Pp, { stroke: C.orange, w: 2.2, dash: "6 5" });
        f.right(T, O, Pp, { size: 14, color: C.red }); dotAt(f, T, C.orange, 1, 5); nm(f, T, "ㅌ", dirDeg(Mm, T), 24, { color: C.orange });
        pnote(f, 448, "ㅌ이 어디에 있어도 ∠ㅇㅌㅍ = 90°", { color: C.red, opacity: clamp(phase(k, 6, 0.1, 0.4)) });
      }
    }
    // 7. 접점에서 직각
    if (k >= 7) {
      const s7 = phase(k, 7, 0, 0.6);
      for (const [q, S] of [[J, Pp], [Kk, Pp]]) { f.seg(O, q, { stroke: C.red, w: 2.4, dash: "6 5", opacity: s7 }); f.right(q, O, S, { size: 13, color: C.red, opacity: s7 }); }
      if (k < 8) pnote(f, 448, "반지름 ㅇㅈ ⊥ 접선 ㅍㅈ", { color: C.red, opacity: phase(k, 7, 0.5, 0.9) });
    }
    // 8. 길이가 같다
    if (k >= 8) {
      const eq = phase(k, 8, 0, 0.35), fl = phase(k, 8, 0.4, 1);
      f.ticks(Pp, J, { n: 2, color: C.orange, opacity: eq }).ticks(Pp, Kk, { n: 2, color: C.orange, opacity: eq });
      f.ticks(O, J, { n: 1, color: C.red, opacity: eq }).ticks(O, Kk, { n: 1, color: C.red, opacity: eq });
      mustC(near(dist(fold(J, O, Pp, 1), Kk), 0, 0.05), "ㅇㅍ으로 접으면 ㅈ이 ㅊ에 겹친다");
      if (fl > 0) { const J2 = fold(J, O, Pp, fl); f.poly([O, J2, Pp], { fill: C.orangeSoft, stroke: C.orange, w: 2.2, fillOpacity: 0.55 }); f.dot(J2, { fill: C.orange }); }
      if (fl > 0.6) relNote(f, 448, [["seg", "ㅍㅈ"], ["t", "="], ["seg", "ㅍㅊ"]], { color: C.red, opacity: phase(k, 8, 0.7, 1) });
    }
  },
};

// ═══════ 7. 정육각형·정사각형을 원에 그리기 ═══════
const hexSquare = {
  id: "inscribed-hexagon-square",
  unit: U6,
  title: "정육각형·정사각형을 원에 그리기",
  vary: "다른 원으로",
  morph: true,
  width: 640,
  height: 470,
  params(seed) { return pick([{ R: 150, rot: 90 }, { R: 140, rot: 60 }, { R: 145, rot: 20 }, { R: 150, rot: 150 }], seed); },
  scenes: [
    { say: "원 ㅇ과 원 위의 점 ㄱ이 있어요. 컴퍼스를 이 원의 반지름만큼 벌려서 정육각형을 그려 봐요.", line: "반지름으로 정육각형을 그리자", ms: 2600 },
    { say: "컴퍼스를 반지름만큼 벌려 ㄱ에 꽂고, 원과 만나도록 양쪽에 호를 그어요. 만나는 점이 ㄴ, ㅂ이에요.", line: "ㄱ에서 반지름만큼 호 → 원 위의 점 ㄴ, ㅂ", why: "컴퍼스를 벌린 간격(반지름)이 그대로라서 [[seg:ㄱㄴ]] = [[seg:ㄱㅂ]] = 반지름", ms: 6000 },
    { say: "간격을 그대로 두고 ㄴ과 ㅂ에서 각각 호를 그어요. 새로 만나는 점이 ㄷ, ㅁ이에요.", line: "ㄴ, ㅂ에서 같은 간격의 호 → 점 ㄷ, ㅁ", ms: 6000 },
    { say: "ㄷ에서 호를 그으면 ㄹ에 닿아요. ㅁ에서 그은 호도 같은 ㄹ을 지나요. 여섯 점이 딱 맞게 원을 한 바퀴 돌아요.", line: "ㄷ, ㅁ에서 호 → 점 ㄹ (딱 맞게 한 바퀴)", why: "여섯 번째 호가 처음 점과 어긋나지 않아요: 한 바퀴를 같은 간격으로 6번 나눈 것", ms: 6000 },
    { say: "여섯 점을 차례로 이어요. 정육각형 ㄱㄴㄷㄹㅁㅂ이에요.", line: "여섯 점을 이어 정육각형 ㄱㄴㄷㄹㅁㅂ", ms: 3200 },
    { say: "왜 정육각형일까요? ㅇ과 두 이웃한 점을 이으면, 세 변이 모두 반지름이라서 정삼각형이에요. 정삼각형의 각은 60°이고 이런 삼각형이 6개 모여 한 바퀴(360°)를 이뤄요. 그래서 한 변의 길이는 반지름과 같고, 여섯 변이 모두 같아요.", line: "정삼각형 6개: 한 변 = 반지름, 60° × 6 = 360°", why: "[[seg:ㅇㄱ]] = [[seg:ㅇㄴ]] = [[seg:ㄱㄴ]]이면 세 변이 같은 정삼각형", ms: 6800 },
    { say: "이번에는 정사각형을 그려요. 지름 ㄱㄹ에 수직인 지름을 그으면 돼요. ㄱ, ㄹ에서 같은 반지름의 호를 그어요. 반지름보다 길게 벌려야 해요.", line: "ㄱ, ㄹ에서 같은 반지름의 호 → 교점 둘", why: "두 교점은 ㄱ, ㄹ에서 같은 거리", ms: 5200 },
    { say: "두 교점을 이은 선은 ㄱㄹ의 수직이등분선이에요. 원의 중심 ㅇ을 지나서, 원과 두 점에서 만나요. 그 점을 ㅅ, ㅈ이라 해요.", line: "[[seg:ㄱㄹ]]에 수직인 지름 → 원 위의 점 ㅅ, ㅈ", why: "지름의 중점은 중심 ㅇ이고, 수직이등분선은 그 점을 지나요", ms: 3600 },
    { say: "ㄱ, ㅅ, ㄹ, ㅈ을 차례로 이어요. 두 지름은 길이가 같고, 서로 수직이고, 한가운데 ㅇ에서 만나요. 이런 네 점을 이은 사각형은 정사각형이에요.", line: "정사각형 ㄱㅅㄹㅈ: 대각선이 같은 길이, 수직, 서로를 이등분", why: "[[seg:ㅇㄱ]] = [[seg:ㅇㅅ]] = [[seg:ㅇㄹ]] = [[seg:ㅇㅈ]]이고 두 대각선이 수직", ms: 5000 },
  ],
  draw(f, k, p) {
    const O = P(320, 228), { R, rot } = p, V = Array.from({ length: 6 }, (_, i) => polar(O, R, rot + 60 * i)), NAME = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ"];
    mustC(V.every((q, i) => near(dist(q, V[(i + 1) % 6]), R, 0.01)), "정육각형의 한 변 = 반지름");
    const S = [V[0], polar(O, R, rot + 90), V[3], polar(O, R, rot + 270)], SN = ["ㄱ", "ㅅ", "ㄹ", "ㅈ"];
    mustC(near(dist(S[0], S[1]), dist(S[1], S[2]), 0.01) && near(angleAt(S[1], S[0], S[2]), 90, 0.05), "정사각형");
    const s0 = phase(k, 0), dim = k >= 6 ? 1 - 0.65 * phase(k, 6, 0, 0.4) : 1;
    f.circle(O, R, { stroke: C.ink, w: 3, draw: clamp(s0 * 1.3) });
    dotAt(f, O, C.ink, clamp(s0 * 2 - 0.5), 4.5); nm(f, O, "ㅇ", 200, 22, { opacity: clamp(s0 * 2 - 0.5) });
    // 점 ㄱ
    dotAt(f, V[0], C.ink, clamp(s0 * 2 - 0.7), 4.5); nm(f, V[0], "ㄱ", rot, 24, { opacity: clamp(s0 * 2 - 0.7) });
    // 1~3. 호 여섯 개(점 ㄴ·ㅂ → ㄷ·ㅁ → ㄹ)
    const arcAt = (c, X, ext = 20) => ({ from: dirDeg(c, X) - ext, to: dirDeg(c, X) + ext });
    const plan = [
      { c: V[0], X: V[1], t0: 1.2, t1: 1.6, col: C.green, st: { c: O, r: R, deg: dirDeg(O, V[0]), fixed: true } },
      { c: V[0], X: V[5], t0: 1.6, t1: 2, col: C.green, prev: 0 },
      { c: V[1], X: V[2], t0: 2, t1: 2.5, col: C.blue, prev: 1 },
      { c: V[5], X: V[4], t0: 2.5, t1: 3, col: C.blue, prev: 2 },
      { c: V[2], X: V[3], t0: 3, t1: 3.5, col: C.orange, prev: 3 },
      { c: V[4], X: V[3], t0: 3.5, t1: 4, col: C.orange, prev: 4 },
    ];
    gauge(f, k, 1, 1.2, O, R, dirDeg(O, V[0]));
    const specs = plan.map((a) => ({ ...a, ...arcAt(a.c, a.X) }));
    specs.forEach((a, i) => {
      const prev = a.prev != null ? specs[a.prev] : null, st = a.st || { c: prev.c, r: R, deg: prev.to, fixed: true };
      if (k < 6) swing(f, k, a.t0, a.t1, { c: a.c, r: R, from: a.from, to: a.to, color: a.col, w: 1.9, start: st });
      else f.arcPath(a.c, R, a.from, a.to, { stroke: a.col, w: 1.9, opacity: 0.9 * dim });
      if (i > 0) { const o = hit(k, a.t0, a.t1, 0.5, true); dotAt(f, a.X, a.col, o, 4.2); if (i !== 5) nm(f, a.X, NAME[V.indexOf(a.X)], rot + 60 * V.indexOf(a.X), 24, { opacity: o }); else nm(f, a.X, "ㄹ", rot + 180, 24, { opacity: o }); }
      else { const o = hit(k, a.t0, a.t1, 0.5, true); dotAt(f, a.X, a.col, o, 4.2); nm(f, a.X, "ㄴ", rot + 60, 24, { opacity: o }); }
    });
    // ㅂ, ㅁ 이름
    const sb = hit(k, 1.6, 2, 0.5, true); nm(f, V[5], "ㅂ", rot + 300, 24, { opacity: sb });
    // 4. 정육각형
    const s4 = phase(k, 4);
    if (k >= 4) f.poly(V, { fill: "none", stroke: C.ink, w: 3.4, draw: k >= 5 ? 1 : clamp(s4 * 1.2), opacity: dim < 1 ? Math.max(dim, 0.35) : 1 });
    // 5. 정삼각형 여섯
    if (k >= 5 && k < 6.3) {
      const s5 = phase(k, 5, 0, 0.5), s5b = phase(k, 5, 0.5, 1), fade = k >= 6 ? 1 - phase(k, 6, 0, 0.3) : 1;
      for (let i = 0; i < 6; i += 1) {
        const o = (i < 2 ? s5 : s5b) * fade;
        f.poly([O, V[i], V[(i + 1) % 6]], { fill: i % 2 ? C.blueSoft : C.orangeSoft, stroke: "none", fillOpacity: 0.7 * o, opacity: 1 });
        f.seg(O, V[i], { stroke: C.red, w: 1.9, dash: "5 4", opacity: o }); f.ticks(O, V[i], { n: 1, color: C.red, opacity: o }); f.ticks(V[i], V[(i + 1) % 6], { n: 1, color: C.red, opacity: o });
      }
      if (k < 6) pnote(f, 448, "정삼각형 6개 → 한 변 = 반지름", { color: C.red, opacity: s5b });
    }
    // 6~7. 수직인 지름
    if (k >= 6) {
      f.seg(V[0], V[3], { stroke: C.soft, w: 1.8, dash: "6 5", opacity: phase(k, 6, 0, 0.3) });
      const b = bisectArcs(f, k, 6, 7, V[0], V[3], C.purple);
      if (k >= 7) {
        bisLine(f, k, 7, 8, V[0], V[3], b.X, b.Y, C.purple, [S[1], S[3]], { margin: 22, marks: false });
        const o7 = k >= 8 ? 1 : clamp((k - 7.75) * 5);
        f.right(O, S[1], V[3], { size: 13, color: C.purple, opacity: o7 });
        for (const i of [1, 3]) { dotAt(f, S[i], C.purple, o7, 5); nm(f, S[i], SN[i], rot + 90 * i, 24, { color: C.purple, opacity: o7 }); }
      }
    }
    // 8. 정사각형
    if (k >= 8) {
      const s8 = phase(k, 8);
      f.poly(S, { fill: C.purpleSoft, stroke: C.purple, w: 3.4, fillOpacity: 0.28 * s8, draw: clamp(s8 * 1.3) });
      for (const q of S) { f.seg(O, q, { stroke: C.purple, w: 2, dash: "5 4", opacity: s8 }); f.ticks(O, q, { n: 1, color: C.purple, opacity: s8 }); }
      f.right(O, S[1], S[2], { size: 13, color: C.purple, opacity: s8 });
      pnote(f, 448, "정사각형 ㄱㅅㄹㅈ", { color: C.purple, opacity: phase(k, 8, 0.6, 1) });
    }
  },
};

export const S56 = [circumcenter, incenter, orthocenter, excenterEuler, circleCenter, tangentFrom, hexSquare];
