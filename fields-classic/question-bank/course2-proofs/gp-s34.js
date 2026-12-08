// 지오메트리 Plus STEP 3·4 작도 판서 — 넓이로 길이 찾기(STEP 3) · 닮음(STEP 4)
// 컴퍼스는 길이를 재어 옮기고, 모든 점은 원·직선의 교점으로 계산한다. 관계는 mustC로 확인한다.
import { C, P, add, sub, mul, lerp, mid, clamp, ease, phase, polar, dist, dirDeg, fold, angleAt } from "../proof-board.js";
import { U_C, mustC, near, angD, circInt, nm, pt, hit, swing, gauge, ruleSeg, tipAt, relNote, pnote } from "./gp-kit.js";

const pick = (list, seed) => list[seed % list.length];
const U_3 = "STEP 3 · 넓이로 길이 찾기";
const U_4 = "STEP 4 · 닮음";
const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
const triArea = (a, b, c) => Math.abs(cross(a, b, c)) / 2;
// 지금 장면 번호(마지막 장면 끝에서도 마지막 장면)
const sceneOf = (k, n) => Math.min(Math.floor(k + 1e-9), n - 1);

// ── 1. 넓이가 같은 삼각형으로 바꾸기 ──
const equalAreaTriangle = {
  id: "equal-area-triangle",
  unit: U_3,
  title: "넓이가 같은 삼각형으로 바꾸기",
  vary: "다른 삼각형으로",
  morph: true,
  params(seed) {
    return { b: pick([180, 150, 190, 160], seed), tl: pick([0, 6, -7, 10], seed), gx: pick([60, 100, 40, 90], seed), h: pick([120, 130, 110, 125], seed), sx: pick([70, -110, 100, -100], seed) };
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ이 있어요. 밑변 ㄴㄷ은 그대로 두고 꼭짓점 ㄱ만 옮겼을 때 넓이가 어떻게 되는지 알아볼게요.", line: "꼭짓점 ㄱ을 옮겨도 넓이가 같은 삼각형을 만들자", ms: 3000 },
    { say: "먼저 ㄱ을 지나고 선분 ㄴㄷ과 평행한 직선을 그릴 거예요. 컴퍼스로 선분 ㄴㄷ의 길이를 재어, 점 ㄱ을 중심으로 호를 그어요.", line: "ㄱ을 중심으로 [[seg:ㄴㄷ]]만큼 호", why: "벌린 간격이 [[seg:ㄴㄷ]]의 길이예요", ms: 4200 },
    { say: "이번에는 선분 ㄴㄱ의 길이를 재어, 점 ㄷ을 중심으로 호를 그어요. 두 호가 만나는 점이 ㄹ이에요.", line: "ㄷ을 중심으로 [[seg:ㄴㄱ]]만큼 호 → 교점 ㄹ", why: "[[seg:ㄱㄹ]] = [[seg:ㄴㄷ]], [[seg:ㄷㄹ]] = [[seg:ㄴㄱ]]", ms: 4600 },
    { say: "마주 보는 변의 길이가 각각 같은 사각형 ㄴㄷㄹㄱ에서는 마주 보는 변이 평행해요. 자로 ㄱ과 ㄹ을 지나는 직선 ℓ을 그어요.", line: "직선 ℓ = 직선 ㄱㄹ, ℓ ∥ [[seg:ㄴㄷ]]", why: "마주 보는 두 쌍의 변의 길이가 각각 같으면 마주 보는 변은 평행해요", ms: 4200 },
    { say: "꼭짓점 ㄱ을 직선 ℓ 위에서 ㅈ으로 옮겨 볼게요. 밑변 ㄴㄷ은 그대로이고 삼각형 ㅈㄴㄷ이 새로 생겨요.", line: "ㄱ을 ℓ 위의 ㅈ으로 옮긴 삼각형 ㅈㄴㄷ", ms: 4200 },
    { say: "ㄱ에서 밑변까지, ㅈ에서 밑변까지 높이를 점선으로 그어요. 평행한 두 직선 사이의 거리는 어디서나 같아서 두 높이가 같아요.", line: "삼각형 ㄱㄴㄷ과 삼각형 ㅈㄴㄷ은 높이가 같다", why: "평행한 두 직선 사이의 거리는 어디서나 같아요", ms: 4600 },
    { say: "두 삼각형은 밑변 ㄴㄷ도 같고 높이도 같아요. 삼각형의 넓이는 밑변 × 높이 ÷ 2라서 넓이가 같아요.", line: "△ㄱㄴㄷ = △ㅈㄴㄷ (넓이)", why: "넓이 = 밑변 × 높이 ÷ 2, 밑변과 높이가 모두 같아요", ms: 4200 }
  ],
  draw(f, k, p) {
    const { b, tl, gx, h, sx } = p, Nn = P(175, 350);
    const at = (a, hh) => polar(polar(Nn, a, tl), hh, tl + 90);
    const Dd = at(b, 0), Gg = at(gx, h), Zz = at(gx + sx, h), rg = dist(Nn, Gg), ag = dirDeg(Nn, Gg);
    const exp = at(gx + b, h), cand = circInt(Gg, b, Dd, rg), Rr = dist(cand[0], exp) < dist(cand[1], exp) ? cand[0] : cand[1];
    const Fg = at(gx, 0), Fz = at(gx + sx, 0);
    mustC(dist(Rr, exp) < 0.05 && near(dist(Gg, Rr), b, 0.05) && near(dist(Dd, Rr), rg, 0.05), "평행사변형 ㄴㄷㄹㄱ");
    mustC(near(angD(dirDeg(Gg, Rr) - tl), 0, 0.05) && (Math.abs(sx) < 0.5 || near(angD(dirDeg(Gg, Zz) - tl - (sx < 0 ? 180 : 0)), 0, 0.05)), "ℓ ∥ ㄴㄷ");
    mustC(near(Math.abs(cross(Nn, Dd, Gg)) / b, h, 0.05) && near(Math.abs(cross(Nn, Dd, Zz)) / b, h, 0.05) && near(triArea(Gg, Nn, Dd), triArea(Zz, Nn, Dd), 0.5), "높이가 같아 넓이가 같다");
    const sc = sceneOf(k, 7);
    // 넓이 칠하기(맨 아래)
    if (k > 6) {
      const fa = phase(k, 6, 0, 0.5) * 0.2;
      f.poly([Gg, Nn, Dd], { fill: C.blue, fillOpacity: fa, stroke: "none", w: 0 });
      f.poly([Zz, Nn, Dd], { fill: C.orange, fillOpacity: fa, stroke: "none", w: 0 });
    }
    // 밑변의 연장(발이 밑변 밖일 때)
    if (k > 5) {
      const lo = Math.min(0, gx, gx + sx) - 12, hi = Math.max(b, gx, gx + sx) + 12;
      f.seg(at(lo, 0), at(hi, 0), { stroke: C.soft, w: 1.6, dash: "5 4", opacity: phase(k, 5, 0, 0.3) });
    }
    // 직선 ℓ
    const aMin = Math.min(gx, gx + sx) - 90, aMax = Math.max(gx + b, gx + sx) + 90;
    const Ls = at(aMin, h), Le = at(aMax, h);
    ruleSeg(f, k, 3, 4, Ls, Le, { stroke: C.red, w: 2.8 });
    if (k > 3.9) nm(f, Le, "ℓ", 80, 20, { color: C.red, opacity: clamp((k - 3.9) * 8) });
    // 컴퍼스 호
    swing(f, k, 1, 2, { c: Gg, r: b, from: tl - 22, to: tl + 22, color: C.green, start: { c: Nn, r: b, deg: tl } });
    swing(f, k, 2, 3, { c: Dd, r: rg, from: ag - 22, to: ag + 22, color: C.purple, start: { c: Nn, r: rg, deg: ag } });
    if (k > 2) {
      const e = hit(k, 2, 3, 0.5, true), fade = 1 - phase(k, 3, 0, 0.6) * 0.5;
      pt(f, Rr, "ㄹ", tl + 40, { op: e, color: C.purple, d: 24 });
      f.seg(Gg, Rr, { stroke: C.soft, w: 1.8, dash: "5 4", opacity: e * fade });
      f.seg(Dd, Rr, { stroke: C.soft, w: 1.8, dash: "5 4", opacity: e * fade });
      f.ticks(Gg, Rr, { n: 1, color: C.green, opacity: e * fade }).ticks(Nn, Dd, { n: 1, color: C.green, opacity: e * fade });
      f.ticks(Dd, Rr, { n: 2, color: C.purple, opacity: e * fade }).ticks(Nn, Gg, { n: 2, color: C.purple, opacity: e * fade });
    }
    // 옮기는 꼭짓점
    const t4 = phase(k, 4, 0.1, 0.85), V = k >= 4 ? lerp(Gg, Zz, t4) : Gg;
    const s0 = phase(k, 0), moved = k >= 4, op0 = moved ? 0.85 : 1;
    const col0 = k >= 5 ? C.blue : C.ink, base = k >= 5 ? C.blue : C.ink;
    f.seg(Nn, Gg, { stroke: col0, w: 2.8, grow: clamp(s0 * 1.4), dash: moved ? "6 4" : undefined, opacity: op0 });
    f.seg(Gg, Dd, { stroke: col0, w: 2.8, grow: clamp(s0 * 1.4 - 0.2), dash: moved ? "6 4" : undefined, opacity: op0 });
    if (moved) {
      f.seg(V, Nn, { stroke: C.orange, w: 3, opacity: 1 });
      f.seg(V, Dd, { stroke: C.orange, w: 3, opacity: 1 });
    }
    f.seg(Nn, Dd, { stroke: base, w: k >= 5 ? 4 : 2.8, grow: clamp(s0 * 1.4) });
    pt(f, Nn, "ㄴ", 235, { op: clamp(s0 * 3), d: 22 }); pt(f, Dd, "ㄷ", 310, { op: clamp(s0 * 3 - 0.3), d: 22 });
    pt(f, Gg, "ㄱ", 100, { op: clamp(s0 * 3 - 0.6), color: C.blue, d: 22 });
    if (moved) {
      const q = k > 4 ? clamp((k - 4.85) * 8) : 0;
      pt(f, Zz, "ㅈ", 100, { op: q, color: C.orange, d: 22 });
      if (k < 4.85 && k >= 4) f.dot(V, { r: 6, fill: C.orange });
    }
    // 높이
    if (k > 5) {
      const g = phase(k, 5, 0, 0.6), g2 = phase(k, 5, 0.3, 0.9);
      f.seg(Gg, Fg, { stroke: C.blue, w: 2.4, dash: "6 4", grow: g });
      f.seg(Zz, Fz, { stroke: C.orange, w: 2.4, dash: "6 4", grow: g2 });
      f.right(Fg, Gg, polar(Fg, 30, tl), { opacity: g, size: 12, color: C.blue });
      f.right(Fz, Zz, polar(Fz, 30, tl), { opacity: g2, size: 12, color: C.orange });
      f.ticks(Gg, Fg, { n: 2, color: C.blue, opacity: g }).ticks(Zz, Fz, { n: 2, color: C.orange, opacity: g2 });
      nm(f, mid(Gg, Fg), "높이", sx > 0 ? tl + 180 : tl, 30, { color: C.blue, opacity: g, size: 18 });
      nm(f, mid(Zz, Fz), "높이", sx > 0 ? tl : tl + 180, 30, { color: C.orange, opacity: g2, size: 18 });
      nm(f, Fg, "ㅁ", 270 + tl, 20, { opacity: g, size: 18 }); nm(f, Fz, "ㅂ", 270 + tl, 20, { opacity: g2, size: 18 });
    }
    // 아래 한 줄
    if (sc === 3 && k > 3.6) relNote(f, 420, [["t", "ℓ ∥"], ["seg", "ㄴㄷ"]], { color: C.red, opacity: phase(k, 3, 0.6, 1) });
    if (sc === 6) relNote(f, 420, [["t", "△ㄱㄴㄷ = △ㅈㄴㄷ (넓이)"]], { color: C.red, opacity: phase(k, 6, 0.4, 1) });
  }
};

// ── 2. 길이가 √2, √3, √5인 선분 ──
const sqrtSegments = {
  id: "sqrt-segments",
  unit: U_3,
  title: "길이 √2, √3, √5인 선분 그리기",
  vary: "다른 크기로",
  morph: true,
  params(seed) { return { u: pick([100, 110, 95, 112], seed), ox: pick([80, 100, 90, 70], seed), y0: pick([340, 335, 345, 338], seed) }; },
  scenes: [
    { say: "수직선 위에 점 ㅇ을 0으로 하고, 오른쪽으로 길이 1만큼 간 곳을 1이라고 해요. 이 길이 1을 자로 삼아 볼게요.", line: "길이 1을 기준으로 삼는다", ms: 3000 },
    { say: "수직선의 1에서 자로 위쪽으로 수직인 직선을 그어요. 컴퍼스로 길이 1을 재어 그 직선 위에 점 ㄱ을 찍어요.", line: "1에서 수직으로 길이 1만큼 → 점 ㄱ", why: "컴퍼스 간격이 ㅇ에서 1까지의 길이 1이에요", ms: 5000 },
    { say: "ㅇ과 ㄱ을 이어요. 직각삼각형에서 빗변을 제곱한 수는 나머지 두 변을 각각 제곱해 더한 수와 같아요. 이것을 피타고라스 정리라고 해요. 그래서 선분 ㅇㄱ의 제곱은 1 + 1 = 2예요.", line: "[[seg:ㅇㄱ]]² = 1² + 1² = 2", why: "피타고라스 정리: 빗변² = 나머지 두 변의 제곱의 합", ms: 5400 },
    { say: "컴퍼스를 ㅇ에 꽂고 선분 ㅇㄱ만큼 벌려, 수직선과 만나도록 호를 그어요. 만나는 점이 제곱하면 2가 되는 길이 √2예요.", line: "ㅇ에서 [[seg:ㅇㄱ]]만큼 호 → 수직선 위의 √2", why: "같은 호 위의 점은 ㅇ에서 거리가 같아요", ms: 4600 },
    { say: "√2가 놓인 곳에서 다시 수직인 직선을 긋고, 컴퍼스로 길이 1을 재어 점 ㄴ을 찍어요.", line: "√2에서 수직으로 길이 1만큼 → 점 ㄴ", ms: 5000 },
    { say: "ㅇ과 ㄴ을 이으면 새 직각삼각형이 생겨요. 빗변의 제곱은 2 + 1 = 3이에요.", line: "[[seg:ㅇㄴ]]² = (√2)² + 1² = 3", why: "피타고라스 정리", ms: 4200 },
    { say: "같은 방법으로 선분 ㅇㄴ만큼 호를 그어 수직선에 옮겨요. 만나는 점이 √3이에요.", line: "ㅇ에서 [[seg:ㅇㄴ]]만큼 호 → 수직선 위의 √3", ms: 4200 },
    { say: "이제 2를 찾아요. 길이 1을 재어 1에서 오른쪽으로 호를 그으면 수직선 위의 2에 놓여요.", line: "1에서 오른쪽으로 길이 1만큼 → 2", ms: 4200 },
    { say: "2에서 수직으로 길이 1만큼 올라가 점 ㄷ을 찍어요.", line: "2에서 수직으로 길이 1만큼 → 점 ㄷ", ms: 5000 },
    { say: "ㅇ과 ㄷ을 이은 선분의 제곱은 2² + 1² = 5예요. 이 길이만큼 호를 그어 수직선에 옮기면 √5가 놓여요.", line: "[[seg:ㅇㄷ]]² = 2² + 1² = 5 → 수직선 위의 √5", why: "피타고라스 정리", ms: 6000 },
    { say: "길이 1만 있으면 컴퍼스와 자로 √2, √3, √5인 선분을 모두 그릴 수 있어요.", line: "√2, √3, √5를 수직선 위에 찍었다", ms: 3600 }
  ],
  draw(f, k, p) {
    const { u, ox, y0 } = p, O = P(ox, y0), A = P(ox + u, y0);
    const above = (c, r, x) => P(x, c.y - Math.sqrt(Math.max(r * r - (x - c.x) ** 2, 0)));
    const Bb = above(A, u, A.x), r2 = dist(O, Bb), X2 = P(O.x + r2, y0);
    const Cc = above(X2, u, X2.x), r3 = dist(O, Cc), X3 = P(O.x + r3, y0);
    const P2 = P(O.x + 2 * u, y0), Dd = above(P2, u, P2.x), r5 = dist(O, Dd), X5 = P(O.x + r5, y0);
    mustC(near(r2, Math.SQRT2 * u, 0.05) && near(r3, Math.sqrt(3) * u, 0.05) && near(r5, Math.sqrt(5) * u, 0.05), "√2 √3 √5");
    mustC(near(dist(X2, X3) + dist(O, X2), r3, 0.5) && near(dist(O, P2), 2 * u, 0.05), "수직선의 점");
    const sc = sceneOf(k, 11), s0 = phase(k, 0), tail = 1.32 * u;
    const lineEnd = P(O.x + 2.236 * u + 85, y0), dg = (a) => Math.atan2(-(a.y - O.y), a.x - O.x) * 180 / Math.PI;
    // 직각삼각형 색(맨 아래)
    if (k > 2.3) f.poly([O, A, Bb], { fill: C.orange, fillOpacity: 0.16 * phase(k, 2, 0.3, 1), stroke: "none", w: 0 });
    if (k > 5.3) f.poly([O, X2, Cc], { fill: C.purple, fillOpacity: 0.14 * phase(k, 5, 0.3, 1), stroke: "none", w: 0 });
    if (k > 9.3) f.poly([O, P2, Dd], { fill: C.red, fillOpacity: 0.12 * phase(k, 9, 0.3, 1), stroke: "none", w: 0 });
    // 수직선과 눈금
    f.seg(P(O.x - 40, y0), lineEnd, { stroke: C.ink, w: 2.4, grow: clamp(s0 * 1.5) });
    const tickAt = (pp, op) => f.seg(P(pp.x, y0 - 7), P(pp.x, y0 + 7), { stroke: C.ink, w: 2, opacity: op });
    tickAt(O, clamp(s0 * 3)); tickAt(A, clamp(s0 * 3 - 0.6));
    nm(f, O, "0", 270, 24, { opacity: clamp(s0 * 3) }); nm(f, O, "ㅇ", 135, 20, { opacity: clamp(s0 * 3) });
    nm(f, A, "1", 270, 24, { opacity: clamp(s0 * 3 - 0.6) });
    if (k > 0.5) f.seg(O, A, { stroke: C.green, w: 5, opacity: phase(k, 0, 0.5, 1) });
    f.dot(O, { r: 4.5 });
    // 컴퍼스로 길이 1을 재어 수직 위로 한 점 찍기
    const lift = (i, c, Pt, name, col, nameDeg) => {
      ruleSeg(f, k, i, i + 0.45, c, P(c.x, c.y - tail), { stroke: C.soft, w: 1.8 });
      swing(f, k, i + 0.45, i + 1, { c, r: u, from: 68, to: 112, color: C.green, start: { c: O, r: u, deg: 0 } });
      const e = hit(k, i + 0.45, i + 1, 0.5, true);
      if (e > 0) { f.seg(c, Pt, { stroke: C.green, w: 3.4, opacity: e }); pt(f, Pt, name, nameDeg, { op: e, color: C.green, d: 22 }); f.right(c, O, Pt, { opacity: e, size: 14 }); }
    };
    lift(1, A, Bb, "ㄱ", C.orange, 45);
    lift(4, X2, Cc, "ㄴ", C.purple, 45);
    lift(8, P2, Dd, "ㄷ", C.red, 45);
    // 빗변
    f.seg(O, Bb, { stroke: C.orange, w: 3.4, grow: phase(k, 2, 0, 0.55) });
    f.seg(O, Cc, { stroke: C.purple, w: 3.4, grow: phase(k, 5, 0, 0.55) });
    f.seg(O, Dd, { stroke: C.red, w: 3.4, grow: phase(k, 9, 0, 0.35) });
    // 호로 수직선에 옮기기
    const arcTo = (i, t0, t1, r, top, col) => swing(f, k, i + t0, i + t1, { c: O, r, from: dg(top), to: -6, color: col, start: { c: O, r, deg: dg(top), fixed: true } });
    arcTo(3, 0, 1, r2, Bb, C.orange); arcTo(6, 0, 1, r3, Cc, C.purple); arcTo(9, 0.35, 1, r5, Dd, C.red);
    const lab = (X, text, col, e) => { if (e > 0) { f.dot(X, { r: 5, fill: col, opacity: e }); tickAt(X, e); nm(f, X, text, 270, 25, { color: col, opacity: e, size: 22 }); } };
    lab(X2, "√2", C.orange, hit(k, 3, 4, 0.9, true)); lab(X3, "√3", C.purple, hit(k, 6, 7, 0.9, true)); lab(X5, "√5", C.red, hit(k, 9.35, 10, 0.9, true));
    // 2 표시
    swing(f, k, 7, 8, { c: A, r: u, from: -22, to: 22, color: C.green, start: { c: O, r: u, deg: 0 } });
    if (k > 7) { const e = hit(k, 7, 8, 0.5, true); tickAt(P2, e); f.dot(P2, { r: 5, fill: C.green, opacity: e }); nm(f, P2, "2", 270, 25, { color: C.green, opacity: e, size: 22 }); }
    // 아래 한 줄
    const note = (t, col) => relNote(f, 420, [["t", t]], { color: col, opacity: phase(k, sc, 0.45, 1) });
    if (sc === 2) note("1² + 1² = 2", C.orange);
    if (sc === 5) note("(√2)² + 1² = 3", C.purple);
    if (sc === 9) note("2² + 1² = 5", C.red);
    if (sc === 10) note("√2 · √3 · √5", C.ink);
  }
};

// ── 3. 선분을 똑같이 나누기 ──
const KN = { 3: "세", 4: "네", 5: "다섯" };
const divideSegment = {
  id: "divide-segment",
  unit: U_4,
  title: "선분을 셋·다섯으로 똑같이 나누기",
  vary: "다른 등분으로",
  morph: false,
  params(seed) {
    return { n: pick([3, 5, 3, 5], seed), d: pick([78, 52, 80, 50], seed), ax: pick([130, 150, 120, 140], seed), ay: pick([345, 335, 350, 340], seed), L: pick([340, 330, 340, 335], seed), tl: pick([0, -5, 6, -3], seed), ray: pick([38, 32, 46, 34], seed) };
  },
  scenes: [
    { say: (p) => `선분 ㄱㄴ이 있어요. 눈금 없이 컴퍼스와 자만으로 이 선분을 ${p.n}등분, 곧 ${KN[p.n] || p.n} 칸으로 똑같이 나눠 볼게요.`, line: (p) => `선분 [[seg:ㄱㄴ]]을 ${p.n}등분하자`, ms: 3200 },
    { say: "ㄱ에서 선분 ㄱㄴ과 다른 방향으로 비스듬한 반직선을 그어요.", line: "ㄱ에서 비스듬한 반직선", ms: 3000 },
    { say: (p) => `컴퍼스를 적당히 벌려요. 그 간격 그대로 반직선 위에 ㄱ부터 차례로 ${p.n}번 옮기며 점을 찍어요.`, line: (p) => `같은 간격으로 ${p.n}번 옮겨 점을 찍는다`, why: "간격을 바꾸지 않았으니 이웃한 점 사이의 길이는 모두 같아요", ms: 6400 },
    { say: "마지막 점을 ㄷ이라 하고 자로 ㄷ과 ㄴ을 이어요.", line: "마지막 점 ㄷ과 ㄴ을 잇는다", ms: 3000 },
    { say: "나머지 점마다 선분 ㄷㄴ과 평행한 선을 그어 선분 ㄱㄴ과 만나게 해요.", line: "ㄷㄴ과 평행한 선을 점마다 긋는다", why: "평행선을 같은 방향으로 밀어 가며 그은 거예요", ms: 5200 },
    { say: (p) => `평행한 선들은 반직선 위의 같은 간격을 선분 ㄱㄴ 위에도 똑같이 옮겨 줘요. 평행선이 만드는 선분의 길이 비가 같기 때문이에요. 그래서 선분 ㄱㄴ이 ${p.n}칸으로 똑같이 나뉘었어요.`, line: (p) => `[[seg:ㄱㄴ]]을 ${p.n}등분 완성`, why: "평행선이 두 반직선을 자르면 한쪽이 같은 간격일 때 다른 쪽도 같은 간격이에요", ms: 5200 }
  ],
  draw(f, k, p) {
    const { n, d, ax, ay, L, tl, ray } = p, A = P(ax, ay), B = polar(A, L, tl);
    const Pi = (i) => polar(A, d * i, ray), Qi = (i) => lerp(A, B, i / n);
    const Dd = Pi(n);
    mustC(near(dist(Pi(1), Pi(n)) , d * (n - 1), 0.05), "같은 간격");
    for (let i = 1; i < n; i += 1) {
      mustC(near(cross(P(0, 0), sub(Pi(i), Qi(i)), sub(Dd, B)), 0, 0.5), "평행");
      mustC(near(dist(A, Qi(i)), (i * L) / n, 0.05) && near(dist(Pi(i - 1), Pi(i)), d, 0.05), "똑같이 나뉨");
    }
    const sc = sceneOf(k, 6), s0 = phase(k, 0);
    f.seg(A, B, { stroke: C.ink, w: 3.6, grow: clamp(s0 * 1.4) });
    pt(f, A, "ㄱ", 205, { op: clamp(s0 * 3) }); pt(f, B, "ㄴ", 340, { op: clamp(s0 * 3 - 0.5) });
    // 1. 반직선
    const rayEnd = polar(A, d * n + 55, ray);
    ruleSeg(f, k, 1, 2, A, rayEnd, { stroke: C.ink, w: 2.6 });
    if (k > 1.85) tipAt(f, A, rayEnd, C.ink, clamp((k - 1.85) * 8));
    // 2. 같은 간격 옮기기
    for (let i = 1; i <= n; i += 1) {
      const t0 = 2 + (i - 1) / n, t1 = 2 + i / n, pi = Pi(i);
      swing(f, k, t0, t1, { c: Pi(i - 1), r: d, from: ray - 16, to: ray + 16, color: C.green, start: i > 1 ? { c: Pi(i - 2), r: d, deg: ray } : undefined });
      const e = hit(k, t0, t1, 0.5, i > 1);
      if (i < n && e > 0) f.dot(pi, { r: 4.5, fill: C.green, opacity: e });
      if (e > 0) f.ticks(Pi(i - 1), pi, { n: 1, color: C.green, opacity: k > 3 ? 0.55 : e });
    }
    // 3. 마지막 점 ㄷ
    if (k > 2 + 0.88) pt(f, Dd, "ㄷ", ray + 70, { op: hit(k, 2 + (n - 1) / n, 3, 0.5, true), color: C.red, d: 22 });
    ruleSeg(f, k, 3, 4, Dd, B, { stroke: C.red, w: 3 });
    // 4. 평행선
    for (let j = 0; j < n - 1; j += 1) {
      const i = n - 1 - j, t0 = 4 + j / (n - 1), t1 = 4 + (j + 1) / (n - 1);
      ruleSeg(f, k, t0, t1, Pi(i), Qi(i), { stroke: C.blue, w: 2.6 });
      if (k >= t1 - 0.02) f.dot(Qi(i), { r: 4.5, fill: C.blue, opacity: clamp((k - t1 + 0.02) * 14) });
    }
    // 5. 똑같이 나뉨
    if (k > 5) {
      const g = phase(k, 5, 0, 0.5);
      for (let i = 1; i <= n; i += 1) f.ticks(Qi(i - 1), Qi(i), { n: 1, color: C.orange, opacity: g, len: 10 });
      f.seg(A, B, { stroke: C.orange, w: 4.2, opacity: g });
    }
    if (sc === 5) relNote(f, 420, [["seg", "ㄱㄴ"], ["t", `을 ${n}등분`]], { color: C.orange, opacity: phase(k, 5, 0.5, 1) });
  }
};

// ── 4. 2배로 닮은 도형 그리기 ──
const doubleSimilar = {
  id: "double-similar",
  unit: U_4,
  title: "2배로 닮은 도형 그리기",
  vary: "다른 삼각형으로",
  morph: true,
  params(seed) {
    return [
      { ox: 120, oy: 340, ax: 40, ay: -110, bx: 120, by: -40, cx: 150, cy: -130 },
      { ox: 140, oy: 330, ax: 30, ay: -90, bx: 140, by: -30, cx: 110, cy: -140 },
      { ox: 250, oy: 300, ax: -90, ay: 30, bx: 80, by: 30, cx: 0, cy: -70 },
      { ox: 110, oy: 310, ax: 60, ay: -60, bx: 130, by: 20, cx: 160, cy: -100 }
    ][seed % 4];
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ과 점 ㅇ이 있어요. 모양은 같고 크기만 다른 도형을 서로 닮은 도형이라고 해요. 점 ㅇ을 중심으로 2배 큰 닮은 삼각형을 그려 볼게요.", line: "점 ㅇ을 중심으로 2배 닮은 삼각형을 그리자", ms: 3800 },
    { say: "점 ㅇ에서 삼각형의 꼭짓점 ㄱ, ㄴ, ㄷ을 각각 지나는 반직선을 그어요.", line: "ㅇ에서 ㄱ, ㄴ, ㄷ을 지나는 반직선", ms: 4200 },
    { say: "컴퍼스로 선분 ㅇㄱ의 길이를 재어요. 점 ㄱ에 바늘을 꽂고 반직선과 만나도록 호를 그어요. 만나는 점이 ㅁ이에요.", line: "ㄱ을 중심으로 [[seg:ㅇㄱ]]만큼 호 → 점 ㅁ", why: "[[seg:ㄱㅁ]] = [[seg:ㅇㄱ]]라서 [[seg:ㅇㅁ]]는 [[seg:ㅇㄱ]]의 2배", ms: 4600 },
    { say: "ㄴ에서도 같은 방법으로 선분 ㅇㄴ의 길이만큼 호를 그어 점 ㅂ을 찍어요.", line: "ㄴ을 중심으로 [[seg:ㅇㄴ]]만큼 호 → 점 ㅂ", why: "[[seg:ㅇㅂ]]는 [[seg:ㅇㄴ]]의 2배", ms: 4600 },
    { say: "ㄷ에서도 선분 ㅇㄷ의 길이만큼 호를 그어 점 ㅅ을 찍어요.", line: "ㄷ을 중심으로 [[seg:ㅇㄷ]]만큼 호 → 점 ㅅ", why: "[[seg:ㅇㅅ]]는 [[seg:ㅇㄷ]]의 2배", ms: 4600 },
    { say: "자로 ㅁ, ㅂ, ㅅ을 이어 삼각형 ㅁㅂㅅ을 완성해요.", line: "삼각형 ㅁㅂㅅ을 그린다", ms: 4200 },
    { say: "ㅇ에서 각 꼭짓점까지의 거리가 모두 2배라서 ㄱㄴ, ㄴㄷ, ㄷㄱ에 대응하는 변도 모두 2배예요. 닮은 도형에서 대응하는 변의 길이의 비를 닮음비라고 해요. 닮음비는 1 : 2예요.", line: "닮음비 = [[seg:ㄱㄴ]] : [[seg:ㅁㅂ]] = 1 : 2", why: "꼭짓점까지의 거리가 모두 2배면 변의 길이도 모두 2배예요", ms: 5200 },
    { say: "삼각형 ㅁㅂㅅ 안에는 삼각형 ㄱㄴㄷ과 똑같은 삼각형이 4개 들어가요. 길이가 2배이면 넓이는 4배예요. 넓이비는 1 : 4예요.", line: "넓이비 = 1 : 4", why: "가로도 2배, 세로도 2배라서 넓이는 2 × 2 = 4배", ms: 5600 }
  ],
  draw(f, k, p) {
    const O = P(p.ox, p.oy), V = [add(O, P(p.ax, p.ay)), add(O, P(p.bx, p.by)), add(O, P(p.cx, p.cy))];
    const names = ["ㄱ", "ㄴ", "ㄷ"], bigNames = ["ㅁ", "ㅂ", "ㅅ"], degs = V.map((v) => dirDeg(O, v)), rr = V.map((v) => dist(O, v));
    const W = V.map((v, i) => polar(v, rr[i], degs[i]));
    for (let i = 0; i < 3; i += 1) {
      mustC(near(dist(O, W[i]), 2 * rr[i], 0.05) && near(dist(V[i], W[i]), rr[i], 0.05), "ㅇ에서 2배");
      const j = (i + 1) % 3;
      mustC(near(dist(W[i], W[j]), 2 * dist(V[i], V[j]), 0.1), "변이 2배");
      mustC(near(cross(P(0, 0), sub(W[j], W[i]), sub(V[j], V[i])), 0, 0.5), "대응하는 변은 평행");
    }
    const M = [0, 1, 2].map((i) => mid(W[i], W[(i + 1) % 3]));
    mustC(near(dist(M[0], M[1]) + dist(M[1], M[2]) + dist(M[2], M[0]), dist(V[0], V[1]) + dist(V[1], V[2]) + dist(V[2], V[0]), 0.2), "가운데 삼각형은 ㄱㄴㄷ과 같은 크기");
    const sc = sceneOf(k, 8), s0 = phase(k, 0), cols = [C.orange, C.purple, C.teal];
    // 칠하기(맨 아래)
    if (k > 5.5) f.poly(W, { fill: C.orange, fillOpacity: 0.12 * phase(k, 5, 0.5, 1), stroke: "none", w: 0 });
    if (k > 0) f.poly(V, { fill: C.blue, fillOpacity: 0.14 * s0, stroke: "none", w: 0 });
    // 반직선
    const rayEnd = (i) => polar(O, rr[i] * 2.25, degs[i]);
    for (let i = 0; i < 3; i += 1) ruleSeg(f, k, 1 + i / 3, 1 + (i + 1) / 3, O, rayEnd(i), { stroke: C.soft, w: 2 });
    // 삼각형 ㄱㄴㄷ
    for (let i = 0; i < 3; i += 1) f.seg(V[i], V[(i + 1) % 3], { stroke: C.blue, w: 3, grow: clamp(s0 * 1.5 - i * 0.15) });
    f.dot(O, { r: 5, fill: C.ink, opacity: clamp(s0 * 3) });
    nm(f, O, "ㅇ", 215, 22, { opacity: clamp(s0 * 3) });
    for (let i = 0; i < 3; i += 1) pt(f, V[i], names[i], degs[i] + (i === 2 ? 25 : -25) + 180 * 0, { op: clamp(s0 * 3 - 0.4), color: C.blue, d: 22 });
    // 2, 3, 4. 컴퍼스로 2배 점 찍기
    for (let i = 0; i < 3; i += 1) {
      const t0 = 2 + i, t1 = 3 + i;
      swing(f, k, t0, t1, { c: V[i], r: rr[i], from: degs[i] - 20, to: degs[i] + 20, color: cols[i], start: { c: O, r: rr[i], deg: degs[i] } });
      const e = hit(k, t0, t1, 0.5, true);
      if (e > 0) {
        f.seg(V[i], W[i], { stroke: cols[i], w: 3.4, opacity: e });
        f.ticks(O, V[i], { n: 1, color: cols[i], opacity: e }).ticks(V[i], W[i], { n: 1, color: cols[i], opacity: e });
        pt(f, W[i], bigNames[i], degs[i] + 28, { op: e, color: cols[i], d: 24 });
      }
    }
    // 5. 삼각형 ㅁㅂㅅ
    for (let i = 0; i < 3; i += 1) ruleSeg(f, k, 5 + i / 3, 5 + (i + 1) / 3, W[i], W[(i + 1) % 3], { stroke: C.orange, w: 3.2 });
    // 6. 닮음비
    if (k > 6) {
      const g = phase(k, 6, 0, 0.6);
      for (let i = 0; i < 3; i += 1) {
        const j = (i + 1) % 3;
        f.ticks(V[i], V[j], { n: 1, color: C.blue, opacity: g, len: 11 }); f.ticks(W[i], W[j], { n: 2, color: C.orange, opacity: g, len: 11 });
      }
    }
    // 7. 넓이 4배
    if (k > 7) {
      const g = phase(k, 7, 0, 0.6);
      for (let i = 0; i < 3; i += 1) f.seg(M[i], M[(i + 1) % 3], { stroke: C.red, w: 2.4, dash: "6 4", grow: g });
      const cen = (a, b, c) => P((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3);
      const q = phase(k, 7, 0.4, 1);
      [cen(W[0], M[0], M[2]), cen(W[1], M[1], M[0]), cen(W[2], M[2], M[1]), cen(M[0], M[1], M[2])].forEach((c, i) => f.label(c, String(i + 1), { size: 19, color: C.red, opacity: q, font: "plain" }));
    }
    if (sc === 6) relNote(f, 420, [["seg", "ㄱㄴ"], ["t", ":"], ["seg", "ㅁㅂ"], ["t", "= 1 : 2"]], { color: C.red, opacity: phase(k, 6, 0.5, 1) });
    if (sc === 7) relNote(f, 420, [["t", "닮음비 1 : 2 · 넓이비 1 : 4"]], { color: C.red, opacity: phase(k, 7, 0.55, 1) });
  }
};

export const S34 = [equalAreaTriangle, sqrtSegments, divideSegment, doubleSimilar];
