// 4과정(N20·N21) 기하 그림 논증 — 원장 2026-12-06 「2과정과 같이 개념 스킬 구현」.
// G1 「삼각형의 성질과 닮음」의 「왜 그럴까」: 두 접선의 길이 · 내심과 각 · 직각삼각형의 사영정리 · 무게중심. 책 열쇠 c4g.
// 장면마다 주장 + 까닭을 쌓고, 「다른 모양으로」로 다른 삼각형·위치에서도 같은 논증이 통함을 본다. 그림 도구는 proof-board.js.
// 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { C, P, add, sub, mul, lerp, mid, dirDeg, polar, clamp, phase } from "../proof-board.js";

const pick = (list, seed) => list[seed % list.length];
const norm = (d) => ((d % 360) + 360) % 360;
function arcSpec(v, p1, p2) {
  const a1 = dirDeg(v, p1), a2 = dirDeg(v, p2);
  let span = norm(a2 - a1), start = a1;
  if (span > 180) { start = a2; span = 360 - span; }
  return { start, span };
}
const bottomNote = (f, text, o = {}) => f.note(P(320, 414), text, o);
const wedgeAt = (f, v, a, b, o) => { const w = arcSpec(v, a, b); return f.wedge(v, w.start, w.span, o); };
const unit = (a, b) => { const d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return P((b.x - a.x) / d, (b.y - a.y) / d); };
const dot = (f, p, name, off, opacity = 1) => f.dot(p, { opacity }).label(add(p, off), name, { opacity });

// ── 1. 한 점에서 원에 그은 두 접선의 길이는 왜 같을까 ─────────────
const tangentLengths = {
  id: "tangent-lengths",
  unit: "G1 · 삼각형의 외심",
  title: "한 점에서 원에 그은 두 접선의 길이는 왜 같을까",
  vary: "다른 자리로",
  params(seed) {
    const R = pick([95, 80, 110, 90], seed), dist = pick([230, 260, 215, 290], seed + 1), O = P(250, 236), Pp = P(O.x + dist, O.y);
    const h = Math.acos(R / dist) * 180 / Math.PI;   // 점 ㅇ에서 본 ㅍ 방향과 접점 방향의 사이각
    return { R, O, Pp, A: polar(O, R, h), B: polar(O, R, -h) };
  },
  scenes: [
    { say: "원 밖의 점 ㅍ에서 원에 두 접선을 그었어요. 접점은 ㄱ과 ㄴ이에요. ㅍㄱ과 ㅍㄴ의 길이는 같을까요?", line: "ㅍㄱ = ㅍㄴ ?", ms: 2400 },
    { say: "중심 ㅇ에서 접점까지 반지름을 그어요. 접선은 접점을 지나는 반지름에 수직이라 두 각이 모두 직각이에요.", line: "각 ㅇㄱㅍ = 각 ㅇㄴㅍ = 90°", why: "접선 ⊥ 접점의 반지름", ms: 2800 },
    { say: "ㅇㅍ를 이어 직각삼각형 둘을 보세요. 빗변 ㅇㅍ는 둘이 함께 쓰고, ㅇㄱ과 ㅇㄴ은 같은 원의 반지름이라 길이가 같아요.", line: "ㅇㅍ는 공통, ㅇㄱ = ㅇㄴ", why: "반지름은 모두 같다", ms: 3000 },
    { say: "직각삼각형에서 빗변과 다른 한 변이 같으면 합동이에요. 그래서 삼각형 ㅇㄱㅍ와 ㅇㄴㅍ는 합동이고 대응하는 변 ㅍㄱ과 ㅍㄴ도 같아요.", line: "△ㅇㄱㅍ ≡ △ㅇㄴㅍ → ㅍㄱ = ㅍㄴ", why: "직각삼각형의 RHS 합동", ms: 3200 }
  ],
  draw(f, k, p) {
    const { R, O, Pp, A, B } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([O, A, Pp], { fill: C.greenSoft, stroke: "none", opacity: s2 * (1 - 0.4 * s3) });
    f.poly([O, B, Pp], { fill: C.purpleSoft, stroke: "none", opacity: s2 * (1 - 0.4 * s3) });
    f.circle(O, R, { draw: s0, w: 2.2 });
    f.seg(Pp, A, { grow: s0, w: 2.4 }).seg(Pp, B, { grow: s0, w: 2.4 });
    f.seg(O, A, { stroke: C.orange, w: 2.2, dash: "7 6", grow: s1, opacity: s1 }).seg(O, B, { stroke: C.orange, w: 2.2, dash: "7 6", grow: s1, opacity: s1 });
    f.right(A, O, Pp, { size: 16, color: C.red, opacity: s1 }).right(B, O, Pp, { size: 16, color: C.red, opacity: s1 });
    f.seg(O, Pp, { stroke: C.blue, w: 2.2, dash: "7 6", grow: s2, opacity: s2 });
    f.ticks(O, A, { opacity: s2 }).ticks(O, B, { opacity: s2 });
    f.ticks(Pp, A, { n: 2, color: C.red, opacity: s3 }).ticks(Pp, B, { n: 2, color: C.red, opacity: s3 });
    dot(f, O, "ㅇ", P(-6, 20), s0); dot(f, Pp, "ㅍ", P(20, 4), s0); dot(f, A, "ㄱ", P(0, -18), s0); dot(f, B, "ㄴ", P(0, 20), s0);
    if (s3 > 0.4) bottomNote(f, "ㅍㄱ = ㅍㄴ", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 2. 내심에서 본 각 BIC는 왜 90° + A÷2일까 ─────────────────────
const incenterAngle = {
  id: "incenter-angle",
  unit: "G1 · 삼각형의 내심",
  title: "내심에서 본 각 ㅂㅇㅅ은 왜 90° + (꼭지각의 반)일까",
  vary: "다른 삼각형으로",
  params(seed) {
    const [a, b] = pick([[64, 58], [80, 50], [48, 76], [100, 40], [56, 62]], seed), c = 180 - a - b;
    const B = P(130, 360), Cc = P(520, 360), len = 390 * Math.sin(c * Math.PI / 180) / Math.sin(a * Math.PI / 180);
    const Ap = polar(B, len, b);
    const sa = Math.hypot(Cc.x - B.x, Cc.y - B.y), sb = Math.hypot(Ap.x - Cc.x, Ap.y - Cc.y), sc = len, s = sa + sb + sc;
    const I = P((sa * Ap.x + sb * B.x + sc * Cc.x) / s, (sa * Ap.y + sb * B.y + sc * Cc.y) / s);
    return { a, b, c, A: Ap, B, C: Cc, I };
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ의 두 각 ㄴ과 ㄷ을 이등분한 선이 만나는 점이 내심 ㅇ이에요. 각 ㄴㅇㄷ은 몇 도일까요?", line: "각 ㄴㅇㄷ = ?", ms: 2600 },
    { say: "각 ㄴ의 반을 ㉠, 각 ㄷ의 반을 ㉡이라 해요. 그러면 각 ㄴ = ㉠ × 2, 각 ㄷ = ㉡ × 2예요.", line: "각 ㄴ = ㉠ × 2, 각 ㄷ = ㉡ × 2", why: "이등분선은 각을 똑같이 둘로 나눈다", ms: 2800 },
    { say: "삼각형 ㄱㄴㄷ의 세 각의 합은 180°라 꼭지각 ㄱ + ㉠ × 2 + ㉡ × 2 = 180°예요. ㉠ + ㉡은 90° − (꼭지각의 반)이에요.", line: "㉠ + ㉡ = 90° − ㄱ ÷ 2", why: "세 각의 합 180°에서 ㉠ × 2 + ㉡ × 2 = 180° − ㄱ", ms: 3200 },
    { say: "삼각형 ㅇㄴㄷ의 세 각의 합도 180°라서 각 ㄴㅇㄷ = 180° − (㉠ + ㉡) = 180° − 90° + ㄱ ÷ 2예요.", line: "각 ㄴㅇㄷ = 90° + ㄱ ÷ 2", why: "삼각형 ㅇㄴㄷ의 세 각의 합 = 180°", ms: 3000 }
  ],
  draw(f, k, p) {
    const { A, B, C: Cc, I, a } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([B, I, Cc], { fill: C.orangeSoft, stroke: "none", opacity: s3 });
    f.poly([A, B, Cc], { fill: C.greenSoft, stroke: C.ink, w: 2.4, opacity: 1 });
    f.seg(B, I, { stroke: C.green, w: 2.2, grow: s0 }).seg(Cc, I, { stroke: C.purple, w: 2.2, grow: s0 });
    dot(f, A, "ㄱ", P(0, -18)); dot(f, B, "ㄴ", P(-18, 14)); dot(f, Cc, "ㄷ", P(18, 14)); dot(f, I, "ㅇ", P(0, -18), s0);
    wedgeAt(f, B, Cc, I, { r: 40, color: C.green, opacity: s1, label: "㉠", labelR: 62 }); wedgeAt(f, B, I, A, { r: 40, color: C.green, opacity: s1, label: "㉠", labelR: 62 });
    wedgeAt(f, Cc, B, I, { r: 40, color: C.purple, opacity: s1, label: "㉡", labelR: 62 }); wedgeAt(f, Cc, I, A, { r: 40, color: C.purple, opacity: s1, label: "㉡", labelR: 62 });
    wedgeAt(f, A, B, Cc, { r: 34, color: C.red, opacity: s2, label: "ㄱ", labelR: 56 });
    wedgeAt(f, I, B, Cc, { r: 28, color: C.orange, fillOpacity: 0.35, opacity: s3, label: `${90 + a / 2}°`, labelR: 54, size: 15 });
    if (s3 > 0.4) bottomNote(f, "각 ㄴㅇㄷ = 90° + ㄱ ÷ 2", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 3. 직각삼각형의 사영정리 AB² = BH × BC ─────────────────────
const projection = {
  id: "projection-theorem",
  unit: "G1 · 사영정리와 닮음",
  title: "직각삼각형의 사영정리 ㄱㄴ² = ㄴㅎ × ㄴㄷ는 왜 성립할까",
  vary: "다른 직각삼각형으로",
  params(seed) {
    const BH = pick([110, 90, 150, 70], seed), HC = pick([240, 260, 180, 280], seed), B = P(80, 360), H = P(80 + BH, 360), Cc = P(80 + BH + HC, 360), h = Math.sqrt(BH * HC);
    return { B, H, C: Cc, A: P(H.x, 360 - h) };
  },
  scenes: [
    { say: "각 ㄱ이 직각인 삼각형 ㄱㄴㄷ에서 ㄱ에서 밑변에 내린 수선의 발을 ㅎ이라 해요. ㄱㄴ의 제곱은 어떻게 쓸 수 있을까요?", line: "ㄱㄴ² = ?", ms: 2800 },
    { say: "큰 삼각형 ㄱㄴㄷ와 작은 삼각형 ㅎㄴㄱ를 보세요. 둘 다 직각이 하나 있고 ㄴ의 각은 함께 쓰는 각이에요.", line: "각 ㄴ 공통, 직각이 하나씩", why: "각 ㄱ = 각 ㅎ = 90°", ms: 3000 },
    { say: "두 각이 같으니 두 삼각형은 닮음이에요. 대응하는 변끼리 비를 쓰면 ㄴㄱ : ㄴㄷ = ㄴㅎ : ㄴㄱ이에요.", line: "ㄴㄱ : ㄴㄷ = ㄴㅎ : ㄴㄱ", why: "두 각이 같으면 닮음(AA)", ms: 3000 },
    { say: "안쪽 두 항의 곱과 바깥쪽 두 항의 곱은 같아요. 그래서 ㄱㄴ² = ㄴㅎ × ㄴㄷ이에요.", line: "ㄱㄴ² = ㄴㅎ × ㄴㄷ", why: "비례식에서 안쪽의 곱 = 바깥쪽의 곱", ms: 2800 }
  ],
  draw(f, k, p) {
    const { A, B, H, C: Cc } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([A, B, Cc], { fill: C.greenSoft, stroke: C.ink, w: 2.4 });
    f.poly([A, B, H], { fill: C.orangeSoft, stroke: C.orange, w: 2.4, opacity: s1 });
    f.seg(A, H, { stroke: C.blue, w: 2.2, dash: "7 6", grow: s0, opacity: s0 });
    f.right(A, B, Cc, { size: 18, color: C.red, opacity: 1 }).right(H, A, Cc, { size: 16, color: C.red, opacity: s0 });
    wedgeAt(f, B, Cc, A, { r: 38, color: C.green, opacity: s1, label: "㉠", labelR: 60 });
    dot(f, A, "ㄱ", P(0, -18)); dot(f, B, "ㄴ", P(-16, 14)); dot(f, Cc, "ㄷ", P(16, 14)); dot(f, H, "ㅎ", P(0, 20), s0);
    f.seg(B, A, { stroke: C.red, w: 3.6, opacity: s2 * (1 - 0.3 * s3) }); f.seg(B, Cc, { stroke: C.purple, w: 3.6, opacity: s2 * (1 - 0.3 * s3) }); f.seg(B, H, { stroke: C.orange, w: 3.6, opacity: s2 * (1 - 0.3 * s3) });
    if (s3 > 0.4) bottomNote(f, "ㄱㄴ² = ㄴㅎ × ㄴㄷ", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 4. 무게중심은 왜 중선을 2 : 1로 나눌까 ──────────────────────
const centroidRatio = {
  id: "centroid-ratio",
  unit: "G1 · 무게중심과 사다리꼴",
  title: "무게중심은 왜 중선을 2 : 1로 나눌까",
  vary: "다른 삼각형으로",
  params(seed) {
    const A = pick([P(250, 80), P(180, 90), P(330, 70), P(220, 100)], seed), B = P(110, 350), Cc = P(520, 350);
    const L = mid(A, B), N = mid(A, Cc), M = mid(B, Cc);
    const G = P((A.x + B.x + Cc.x) / 3, (A.y + B.y + Cc.y) / 3);
    return { A, B, C: Cc, L, N, M, G };
  },
  scenes: [
    { say: "삼각형 ㄱㄴㄷ에서 변 ㄱㄴ과 ㄱㄷ의 가운데 점을 ㄹ, ㅁ이라 하고 중선 ㄴㅁ, ㄷㄹ이 만나는 점을 ㅈ이라 해요. ㅈ은 ㄴㅁ을 어떻게 나눌까요?", line: "ㄴㅈ : ㅈㅁ = ?", ms: 3000 },
    { say: "가운데 점 ㄹ과 ㅁ을 이어요. 두 변의 가운데 점을 이은 선분은 남은 변과 평행하고 길이가 반이에요.", line: "ㄹㅁ ∥ ㄴㄷ, ㄹㅁ = ㄴㄷ ÷ 2", why: "중점연결정리", ms: 3000 },
    { say: "삼각형 ㅈㄹㅁ과 삼각형 ㅈㄷㄴ은 엇각이 같아 닮음이고 닮음비는 ㄹㅁ : ㄴㄷ = 1 : 2예요.", line: "△ㅈㄹㅁ ∽ △ㅈㄷㄴ, 닮음비 1 : 2", why: "ㄹㅁ ∥ ㄴㄷ이라 엇각이 같다", ms: 3200 },
    { say: "그래서 ㅈㅁ : ㅈㄴ = 1 : 2예요. 무게중심은 중선을 꼭짓점 쪽에서 2 : 1로 나눠요. 다른 중선도 같아요.", line: "ㄴㅈ : ㅈㅁ = 2 : 1", why: "닮은 삼각형의 대응하는 변의 비", ms: 3000 }
  ],
  draw(f, k, p) {
    const { A, B, C: Cc, L, N, M, G } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([G, L, N], { fill: C.greenSoft, stroke: "none", opacity: s2 });
    f.poly([G, B, Cc], { fill: C.orangeSoft, stroke: "none", opacity: s2 });
    f.poly([A, B, Cc], { fill: "none", stroke: C.ink, w: 2.4 });
    f.seg(B, N, { stroke: C.blue, w: 2.2, grow: s0 }).seg(Cc, L, { stroke: C.purple, w: 2.2, grow: s0 });
    f.seg(L, N, { stroke: C.red, w: 2.6, grow: s1, opacity: s1 });
    f.ticks(A, L, { opacity: s1 }).ticks(L, B, { opacity: s1 }).ticks(A, N, { n: 2, opacity: s1 }).ticks(N, Cc, { n: 2, opacity: s1 });
    dot(f, A, "ㄱ", P(0, -18)); dot(f, B, "ㄴ", P(-16, 14)); dot(f, Cc, "ㄷ", P(16, 14)); dot(f, L, "ㄹ", P(-16, -6), s0); dot(f, N, "ㅁ", P(16, -6), s0); dot(f, G, "ㅈ", P(0, 18), s0);
    if (s3 > 0.2) { f.seg(G, N, { stroke: C.green, w: 4.4, opacity: s3 }); f.seg(B, G, { stroke: C.orange, w: 4.4, opacity: s3 }); f.label(lerp(G, N, 0.5), "1", { color: C.green, opacity: s3 }); f.label(lerp(B, G, 0.5), "2", { color: C.orange, opacity: s3 }); }
    if (s3 > 0.4) bottomNote(f, "ㄴㅈ : ㅈㅁ = 2 : 1", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

export const PROOFS = [tangentLengths, incenterAngle, projection, centroidRatio];
