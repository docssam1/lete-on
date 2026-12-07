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

// ── 5. 두 점을 이은 선분의 수 n(n − 1) ÷ 2 (G2 경우의 수) ──────────
const pairCount = {
  id: "pair-count",
  unit: "G2 · 경우의 수와 조합",
  title: "원 위의 점을 둘씩 이은 선분은 왜 n(n − 1) ÷ 2개일까",
  vary: "점의 수를 바꿔서",
  params(seed) {
    const n = pick([5, 6, 4, 7], seed), O = P(320, 220), R = 150, names = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ"];
    const pts = Array.from({ length: n }, (_, i) => polar(O, R, -90 + (360 / n) * i));
    return { n, O, pts, names };
  },
  scenes: [
    { say: "원 위에 점이 n개 있어요. 두 점씩 이으면 선분이 모두 몇 개 생길까요?", line: "선분의 수 = ?", ms: 2600 },
    { say: "한 점 ㄱ에서 나머지 점으로 선분을 그어 보세요. 나머지는 n − 1개라 n − 1개의 선분이 나와요.", line: "한 점에서 n − 1개", why: "자기 자신과는 잇지 않아요", ms: 3000 },
    { say: "모든 점에서 같은 방법으로 그으면 n × (n − 1)개예요. 그런데 ㄱㄴ은 ㄱ에서도, ㄴ에서도 한 번씩 센 거예요.", line: "n × (n − 1) = 선분 수의 두 배", why: "선분마다 양 끝에서 두 번 세었어요", ms: 3200 },
    { say: "모든 선분을 두 번씩 셌으니 2로 나누면 돼요. 선분의 수는 n(n − 1) ÷ 2예요.", line: "n(n − 1) ÷ 2", why: "순서를 따지지 않는 경우의 수", ms: 2800 }
  ],
  draw(f, k, p) {
    const { n, O, pts, names } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.circle(O, 150, { draw: s0, w: 1.8, stroke: "#9aa8a0" });
    for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) f.seg(pts[i], pts[j], { stroke: s3 > 0.2 ? C.green : C.blue, w: 1.8, opacity: Math.max(0.45 * s2, s3), grow: Math.max(s2, s3) });
    for (let j = 1; j < n; j += 1) f.seg(pts[0], pts[j], { stroke: C.red, w: 3, grow: s1, opacity: s1 * (1 - 0.6 * s2) });
    pts.forEach((q, i) => dot(f, q, names[i], polar(P(0, 0), 22, -90 + (360 / n) * i), s0));
    if (s3 > 0.4) bottomNote(f, `${n}개의 점 → ${n * (n - 1) / 2}개의 선분`, { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 6. 30°·60°·90° 삼각형의 변의 비 1 : √3 : 2 (G3 삼각비) ──────────
const specialTriangle = {
  id: "special-triangle",
  unit: "G3 · 무리수와 삼각비",
  title: "30°, 60°, 90° 삼각형의 세 변은 왜 1 : √3 : 2일까",
  vary: "다른 크기로",
  params(seed) {
    const u = pick([100, 80, 120, 90], seed), M = P(320, 372);
    return { u, A: P(M.x, M.y - Math.sqrt(3) * u), B: P(M.x - u, M.y), C: P(M.x + u, M.y), M };
  },
  scenes: [
    { say: "정삼각형 ㄱㄴㄷ은 세 변이 같고 세 각이 모두 60°예요. 한 변의 길이를 2라고 둘게요.", line: "세 변 2, 세 각 60°", ms: 2800 },
    { say: "꼭짓점 ㄱ에서 밑변에 수선을 그어 발을 ㅁ이라 해요. 이 선은 밑변을 반으로 나누고 꼭지각도 반으로 나눠요.", line: "ㄴㅁ = 1, 각 ㄴㄱㅁ = 30°", why: "정삼각형의 이등변 성질", ms: 3200 },
    { say: "직각삼각형 ㄱㄴㅁ은 각이 30°, 60°, 90°이고 빗변은 2, 짧은 변은 1이에요.", line: "빗변 2, 짧은 변 1", why: "빗변은 정삼각형의 한 변", ms: 3000 },
    { say: "피타고라스 정리로 높이는 √(2² − 1²) = √3이에요. 세 변의 비는 1 : √3 : 2예요.", line: "1 : √3 : 2", why: "높이² = 4 − 1 = 3", ms: 3000 }
  ],
  draw(f, k, p) {
    const { A, B, C: Cc, M } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([A, B, M], { fill: C.greenSoft, stroke: "none", opacity: s2 });
    f.poly([A, B, Cc], { fill: "none", stroke: C.ink, w: 2.4 });
    f.seg(A, M, { stroke: C.blue, w: 2.4, dash: "7 6", grow: s1, opacity: s1 });
    f.right(M, A, Cc, { size: 16, color: C.red, opacity: s1 });
    wedgeAt(f, A, B, Cc, { r: 36, color: C.green, opacity: s0, label: "60°", labelR: 58 });
    wedgeAt(f, B, A, Cc, { r: 34, color: C.green, opacity: s0, label: "60°", labelR: 56 });
    f.ticks(B, M, { opacity: s1 }).ticks(M, Cc, { opacity: s1 });
    dot(f, A, "ㄱ", P(0, -18)); dot(f, B, "ㄴ", P(-16, 14)); dot(f, Cc, "ㄷ", P(16, 14)); dot(f, M, "ㅁ", P(0, 20), s1);
    if (s2 > 0.2) { f.label(lerp(B, A, 0.5), "2", { color: C.red, opacity: s2, size: 20 }); f.label(lerp(B, M, 0.5), "1", { color: C.orange, opacity: s2, size: 20 }); }
    if (s3 > 0.2) f.label(lerp(A, M, 0.5), "√3", { color: C.purple, opacity: s3, size: 20 });
    if (s3 > 0.4) bottomNote(f, "변의 비 1 : √3 : 2", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 7. 현의 곱 PA × PB = PC × PD (G4 원과 비례) ─────────────────────
const chordPower = {
  id: "chord-power",
  unit: "G4 · 원과 비례",
  title: "원 안에서 만나는 두 현의 곱은 왜 같을까",
  vary: "다른 현으로",
  params(seed) {
    const O = P(320, 226), R = 150, set = pick([[200, 330, 260, 100], [215, 345, 280, 130], [190, 320, 250, 60], [205, 335, 270, 110]], seed);
    const [a, b, c, d] = set, A = polar(O, R, a), B = polar(O, R, b), Cc = polar(O, R, c), D = polar(O, R, d);
    const x1 = A.x, y1 = A.y, x2 = B.x, y2 = B.y, x3 = Cc.x, y3 = Cc.y, x4 = D.x, y4 = D.y;
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    return { O, R, A, B, C: Cc, D, Pp: P(x1 + t * (x2 - x1), y1 + t * (y2 - y1)) };
  },
  scenes: [
    { say: "원 안에서 두 현 ㄱㄴ과 ㄷㄹ이 점 ㅍ에서 만나요. ㅍㄱ × ㅍㄴ과 ㅍㄷ × ㅍㄹ은 어떤 관계일까요?", line: "ㅍㄱ × ㅍㄴ ? ㅍㄷ × ㅍㄹ", ms: 3000 },
    { say: "ㄱ과 ㄷ, ㄴ과 ㄹ을 이어 삼각형 ㅍㄱㄷ와 ㅍㄹㄴ을 만들어요.", line: "△ㅍㄱㄷ, △ㅍㄹㄴ", ms: 2600 },
    { say: "같은 호에 대한 원주각이라 각 ㄱ과 각 ㄹ이 같고, 맞꼭지각이라 각 ㄱㅍㄷ와 각 ㄹㅍㄴ도 같아요. 두 각이 같으니 닮음이에요.", line: "각 ㄱ = 각 ㄹ, 맞꼭지각 → △ㅍㄱㄷ ∽ △ㅍㄹㄴ", why: "원주각과 맞꼭지각", ms: 3400 },
    { say: "닮음비에서 ㅍㄱ : ㅍㄹ = ㅍㄷ : ㅍㄴ이에요. 안쪽 곱과 바깥쪽 곱이 같으니 ㅍㄱ × ㅍㄴ = ㅍㄷ × ㅍㄹ이에요.", line: "ㅍㄱ × ㅍㄴ = ㅍㄷ × ㅍㄹ", why: "비례식에서 안쪽의 곱 = 바깥쪽의 곱", ms: 3200 }
  ],
  draw(f, k, p) {
    const { O, R, A, B, C: Cc, D, Pp } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly([Pp, A, Cc], { fill: C.greenSoft, stroke: "none", opacity: s1 });
    f.poly([Pp, D, B], { fill: C.orangeSoft, stroke: "none", opacity: s1 });
    f.circle(O, R, { draw: 1, w: 2.2 });
    f.seg(A, B, { w: 2.4, grow: s0 }).seg(Cc, D, { w: 2.4, grow: s0 });
    f.seg(A, Cc, { stroke: C.blue, w: 2.2, grow: s1, opacity: s1 }).seg(D, B, { stroke: C.purple, w: 2.2, grow: s1, opacity: s1 });
    if (s2 > 0.1) { wedgeAt(f, A, Cc, B, { r: 30, color: C.green, opacity: s2 }); wedgeAt(f, D, B, Cc, { r: 30, color: C.green, opacity: s2 }); wedgeAt(f, Pp, A, Cc, { r: 26, color: C.red, opacity: s2 }); wedgeAt(f, Pp, D, B, { r: 26, color: C.red, opacity: s2 }); }
    const out = (q) => { const u = unit(O, q); return P(u.x * 20, u.y * 20); };
    dot(f, A, "ㄱ", out(A)); dot(f, B, "ㄴ", out(B)); dot(f, Cc, "ㄷ", out(Cc)); dot(f, D, "ㄹ", out(D)); dot(f, Pp, "ㅍ", P(14, -12));
    if (s3 > 0.4) bottomNote(f, "ㅍㄱ × ㅍㄴ = ㅍㄷ × ㅍㄹ", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

export const PROOFS = [tangentLengths, incenterAngle, projection, centroidRatio, pairCount, specialTriangle, chordPower];
