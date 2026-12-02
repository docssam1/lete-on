// 2과정 A5(소인수분해와 비) 그림 논증 — 원장 2026-12-02 「다 진행해」.
// 포함과 배제(두 번 센 것 빼기) · 부분분수(쪼개면 가운데가 지워진다). 설명은 새로 쓴 것이다(교재 문장이 아니다).
// 분수는 빗금 대신 위아래로 쓴다(그림은 alg-kit frac, 글은 「6분의 1」).
import { phase } from "../proof-board.js";
import { C, P, pick, stagger, frac, rect, clamp } from "./alg-kit.js?v=20261202a";

// ── 1. 포함과 배제 ────────────────────────────────────────────
const L = P(255, 222), RR = P(385, 222), RAD = 116, BOX = [80, 66, 560, 384];
const inL = (q) => Math.hypot(q.x - L.x, q.y - L.y) < RAD - 14, inR = (q) => Math.hypot(q.x - RR.x, q.y - RR.y) < RAD - 14;
const nearEdge = (q, c) => Math.abs(Math.hypot(q.x - c.x, q.y - c.y) - RAD) < 14;
function seats(where, anchor, n) {
  const out = [];
  for (let y = BOX[1] + 20; y <= BOX[3] - 16; y += 26) for (let x = BOX[0] + 20; x <= BOX[2] - 20; x += 26) {
    const q = P(x, y);
    if (nearEdge(q, L) || nearEdge(q, RR)) continue;
    if (where(q)) out.push(q);
  }
  return out.sort((a, b) => Math.hypot(a.x - anchor.x, a.y - anchor.y) - Math.hypot(b.x - anchor.x, b.y - anchor.y)).slice(0, n);
}
const twoCircles = {
  id: "two-circles-count",
  unit: "포함과 배제",
  title: "적어도 하나를 셀 때 왜 겹친 부분을 한 번 뺄까",
  vary: "다른 반으로",
  params(seed) {
    const s = pick([{ a: 5, b: 3, c: 4, d: 3 }, { a: 4, b: 2, c: 6, d: 2 }, { a: 6, b: 4, c: 3, d: 2 }, { a: 3, b: 3, c: 5, d: 4 }], seed);
    return {
      ...s, A: s.a + s.b, B: s.c + s.b, N: s.a + s.b + s.c + s.d,
      pa: seats((q) => inL(q) && !inR(q), P(205, 222), s.a), pb: seats((q) => inL(q) && inR(q), P(320, 222), s.b),
      pc: seats((q) => inR(q) && !inL(q), P(435, 222), s.c), pd: seats((q) => !inL(q) && !inR(q) && !nearEdge(q, L) && !nearEdge(q, RR), P(320, 372), s.d)
    };
  },
  scenes: [
    { say: (p) => `우리 반 ${p.N}명 가운데 줄넘기를 하는 학생은 ${p.A}명, 수영을 하는 학생은 ${p.B}명이에요. 바둑돌 하나가 학생 한 명이에요.`, line: (p) => `줄넘기 ${p.A}명, 수영 ${p.B}명, 전체 ${p.N}명`, ms: 2600 },
    { say: (p) => `줄넘기 원 안을 세고, 수영 원 안을 또 세어 더해요. 가운데 겹친 ${p.b}명은 두 번 세어졌어요.`, line: (p) => `${p.A} + ${p.B} = ${p.A + p.B}`, why: (p) => `겹친 ${p.b}명을 두 번 셌다`, ms: 3000 },
    { say: (p) => `두 번 센 ${p.b}명을 한 번 빼면, 줄넘기나 수영을 적어도 하나 하는 학생 수예요.`, line: (p) => `적어도 하나 = ${p.A} + ${p.B} − ${p.b} = ${p.A + p.B - p.b}`, why: "두 번 센 것을 한 번 빼면 모두 한 번씩", ms: 2600 },
    { say: (p) => `둘 다 하지 않는 학생은 전체에서 적어도 하나 하는 학생을 빼요. ${p.N} − ${p.A + p.B - p.b} = ${p.d}명이에요.`, line: (p) => `둘 다 아님 = ${p.N} − ${p.A + p.B - p.b} = ${p.d}`, why: "전체 = 적어도 하나 + 둘 다 아님", ms: 2400 }
  ],
  draw(f, k, p) {
    const s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const cl = phase(k, 1, 0, 0.45), cr = phase(k, 1, 0.45, 0.9);
    f.poly(rect(...BOX), { fill: "none", stroke: C.soft, w: 2, opacity: s0 });
    f.circle(L, RAD, { fill: C.blueSoft, fillOpacity: 0.35 + 0.4 * cl * (1 - cr), stroke: C.blue, w: 2.6, draw: s0 });
    f.circle(RR, RAD, { fill: C.greenSoft, fillOpacity: 0.35 + 0.4 * cr * (1 - s2), stroke: C.green, w: 2.6, draw: s0 });
    f.label(P(L.x - 40, BOX[1] + 22), "줄넘기", { size: 16, color: C.blue, opacity: s0 }).label(P(RR.x + 40, BOX[1] + 22), "수영", { size: 16, color: C.green, opacity: s0 });
    const all = [...p.pa, ...p.pb, ...p.pc, ...p.pd];
    p.pa.forEach((q, i) => f.dot(q, { r: 9, fill: C.blue, opacity: stagger(s0, i, all.length) }));
    p.pb.forEach((q, i) => f.dot(q, { r: 9, fill: C.purple, opacity: stagger(s0, p.a + i, all.length) }));
    p.pc.forEach((q, i) => f.dot(q, { r: 9, fill: C.green, opacity: stagger(s0, p.a + p.b + i, all.length) }));
    p.pd.forEach((q, i) => f.dot(q, { r: 9, fill: C.soft, opacity: stagger(s0, p.a + p.b + p.c + i, all.length) }));
    // 두 번 센 표시
    // 겹친 학생: 두 원을 다 세면 「2번」, 한 번 빼면 「1번」
    p.pb.forEach((q) => f.label(P(q.x + 12, q.y - 13), s2 > 0.5 ? "1번" : "2번", { size: 12, color: C.red, opacity: cr }));
    f.label(P(L.x + 22, BOX[1] + 22), `${p.A}명`, { size: 16, color: C.blue, opacity: cl });
    f.label(P(RR.x + 92, BOX[1] + 22), `${p.B}명`, { size: 16, color: C.green, opacity: cr });
    p.pd.forEach((q) => f.circle(q, 14, { stroke: C.red, w: 2, opacity: s3 }));
    if (s3 > 0.3) f.note(P(320, 418), `${p.N} − (${p.A} + ${p.B} − ${p.b}) = ${p.d}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
    else if (s2 > 0.3) f.note(P(320, 418), `${p.A} + ${p.B} − ${p.b} = ${p.A + p.B - p.b}`, { opacity: clamp(s2 * 1.6 - 0.4), color: C.red });
  }
};

// ── 2. 부분분수: 쪼개서 지우기 ─────────────────────────────────
const X = (v) => 70 + v * 500, Y = 252;
const PIECE = [null, "#2f6fe0", "#f39a1e", "#2f9e5f", "#8e5bd8"];
const telescoping = {
  id: "telescoping",
  unit: "부분분수",
  title: "이웃한 두 수의 곱이 분모인 분수를 더하면 왜 처음과 끝만 남을까",
  vary: "다른 개수로",
  params(seed) { return { n: pick([4, 3, 2], seed) }; },
  scenes: [
    { say: "0에서 1까지의 수직선에 1, 2분의 1, 3분의 1, 4분의 1처럼 점을 찍어요.", line: "점: 1, 2분의 1, 3분의 1, …", ms: 2400 },
    { say: "2분의 1과 3분의 1 사이의 길이는 2분의 1 − 3분의 1 = 6분의 1이에요. 6은 이웃한 두 수 2와 3의 곱이에요.", line: "2분의 1 − 3분의 1 = (2 × 3)분의 1", why: "이웃한 두 점 사이 = 이웃한 두 수의 곱 분의 1", ms: 2800 },
    { say: "다른 조각도 마찬가지예요. 조각들을 이어 붙이면 가운데 점은 한 조각의 끝이자 다음 조각의 시작이라 지워져요.", line: (p) => `(1 × 2)분의 1 + … + (${p.n} × ${p.n + 1})분의 1 = 1 − ${p.n + 1}분의 1`, why: "가운데 점은 빼고 더하기를 한 번씩 — 지워진다", ms: 3200 },
    { say: (p) => `처음 1과 끝 ${p.n + 1}분의 1만 남으니 합은 1 − ${p.n + 1}분의 1 = ${p.n + 1}분의 ${p.n}이에요.`, line: (p) => `합 = ${p.n + 1}분의 ${p.n}`, why: "이어 붙인 조각 = 1에서 끝 점까지의 길이", ms: 2400 }
  ],
  draw(f, k, p) {
    const { n } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.seg(P(X(0), Y), P(X(1), Y), { stroke: C.ink, w: 2.6, grow: s0 });
    f.seg(P(X(0), Y - 8), P(X(0), Y + 8), { stroke: C.ink, w: 2, opacity: s0 }).label(P(X(0), Y + 30), "0", { size: 15, opacity: s0 });
    for (let kk = 1; kk <= n + 1; kk += 1) {
      const x = X(1 / kk), t = stagger(s0, kk - 1, n + 1), low = kk % 2 === 0;
      f.seg(P(x, Y - 8), P(x, Y + 8), { stroke: C.ink, w: 2, opacity: t });
      if (kk === 1) f.label(P(x, Y + 30), "1", { size: 15, opacity: t });
      else {
        const ly = Y + (low ? 80 : 40);
        if (low) f.seg(P(x, Y + 10), P(x, ly - 24), { stroke: C.soft, w: 1.4, opacity: t });
        frac(f, P(x, ly), 1, kk, { size: 13, opacity: t });
      }
    }
    // 조각들(1번째 조각 = 1과 2분의 1 사이)
    const HL = [0, 170, 170, 112, 64];
    for (let kk = 1; kk <= n; kk += 1) {
      const a = X(1 / (kk + 1)), b = X(1 / kk), show = kk === 2 ? Math.max(s1, s2) : s2 > 0 ? stagger(s2, kk === 1 ? 0 : kk - 1, n) : 0;
      f.poly(rect(a + 1, Y - 30, b - 1, Y - 12), { fill: PIECE[kk], stroke: PIECE[kk], w: 1, fillOpacity: 0.55, opacity: show });
      const cx = kk === 4 ? (a + b) / 2 - 30 : (a + b) / 2, ly = HL[kk];
      if (kk >= 3) f.seg(P((a + b) / 2, Y - 32), P(cx, ly + 22), { stroke: PIECE[kk], w: 1.4, opacity: show });
      frac(f, P(cx, ly), 1, `${kk} × ${kk + 1}`, { size: 13, color: PIECE[kk], opacity: show });
    }
    // 조각 둘(2번째): 2분의 1 − 3분의 1 식
    if (s1 > 0 && s2 < 1) {
      const o = s1 * (1 - s2);
      frac(f, P(400, 112), 1, 2, { size: 14, opacity: o }); f.label(P(428, 112), "−", { size: 16, opacity: o });
      frac(f, P(456, 112), 1, 3, { size: 14, opacity: o }); f.label(P(484, 112), "=", { size: 16, opacity: o });
      frac(f, P(514, 112), 1, 6, { size: 14, color: C.orange, opacity: o });
    }
    // 남는 것: 1에서 끝 점까지
    f.seg(P(X(1 / (n + 1)), Y), P(X(1), Y), { stroke: C.red, w: 6, opacity: s3 });
    f.seg(P(X(0), Y), P(X(1 / (n + 1)), Y), { stroke: C.soft, w: 6, opacity: s3 });
    if (s3 > 0.3) {
      const o = clamp(s3 * 1.6 - 0.4);
      f.note(P(250, 402), "합 = 1 −", { opacity: o, color: C.red });
      frac(f, P(318, 402), 1, n + 1, { size: 16, color: C.red, opacity: o });
      f.note(P(352, 402), "=", { opacity: o, color: C.red });
      frac(f, P(384, 402), n, n + 1, { size: 16, color: C.red, opacity: o });
    }
  }
};

export const PROOFS = [twoCircles, telescoping];
