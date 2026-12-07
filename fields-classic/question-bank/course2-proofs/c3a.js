// 3과정(N20) 대수 그림 논증 — 원장 2026-12-02 「만들어」(2과정 대수 논증에 이어).
// 책 열쇠 c3a(꾸러미에서 ["c3a/<id>", 제목]). 칸·구슬·막대·수직선으로 「왜 반드시 그런가」를 따진다.
// 설명은 새로 쓴 것이다(교재 문장이 아니다). 분수는 빗금 대신 위아래(alg-kit frac) · 글은 「□분의 □」.
import { phase, rot } from "../proof-board.js";
import { C, P, add, pick, stagger, arrow, rect, COLORS, SOFTS, clamp, lerp } from "./alg-kit.js?v=20261202a";

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a / gcd(a, b)) * b;

// ── 1. 몫과 나머지가 같은 수 ───────────────────────────────────
const qrEqual = {
  id: "qr-equal",
  unit: "A1 · 나눗셈의 몫과 나머지",
  title: "몫과 나머지가 같은 수는 왜 (나누는 수 + 1)의 배수일까",
  vary: "다른 수로",
  params(seed) {
    const { d, q } = pick([{ d: 4, q: 3 }, { d: 5, q: 2 }, { d: 3, q: 2 }, { d: 6, q: 4 }], seed);
    const g = 40;
    return { d, q, N: d * q + q, g, x0: 320 - (d * g) / 2, y0: 96 };
  },
  scenes: [
    { say: (p) => `${p.N}개를 ${p.d}개씩 묶으면 ${p.q}묶음이 되고 ${p.q}개가 남아요. 몫도 ${p.q}, 나머지도 ${p.q}예요.`, line: (p) => `${p.N} ÷ ${p.d} = ${p.q} … ${p.q}`, ms: 2600 },
    { say: "남은 구슬의 수가 묶음의 수와 같아요. 그래서 묶음마다 하나씩 나누어 줄 수 있어요.", line: "남은 □개를 □묶음에 하나씩", why: "몫(묶음 수)과 나머지가 같다", ms: 2800 },
    { say: (p) => `그러면 묶음마다 ${p.d + 1}개씩, 모두 ${p.q}묶음이에요. 이런 수는 언제나 ${p.d + 1}의 배수예요.`, line: (p) => `수 = ${p.d} × □ + □ = ${p.d + 1} × □`, why: "묶음마다 하나씩 더 들어갔다", ms: 2400 },
    { say: (p) => `나머지는 나누는 수 ${p.d}보다 작아야 하니 □는 1부터 ${p.d - 1}까지예요. 그래서 이런 수는 모두 ${p.d - 1}개예요.`, line: (p) => `□ = 1, 2, …, ${p.d - 1} → ${p.d - 1}개`, why: (p) => `나머지는 ${p.d}보다 작다`, ms: 2600 }
  ],
  draw(f, k, p) {
    const { d, q, N, g, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const row = (r) => y0 + r * 48;
    for (let r = 0; r < q; r += 1) {
      for (let c = 0; c < d; c += 1) f.dot(P(x0 + c * g, row(r)), { r: 13, fill: C.blue, opacity: stagger(s0, r * d + c, q * d) });
      const from = P(x0 + r * g, row(q) + 34), to = P(x0 + d * g, row(r)), t = stagger(s1, r, q);
      f.dot(lerp(from, to, t), { r: 13, fill: C.orange, opacity: s0 });
      f.poly(rect(x0 - 22, row(r) - 21, x0 + d * g + (t > 0.95 ? 22 : -18), row(r) + 21), { fill: "none", stroke: t > 0.95 ? C.red : C.soft, w: 2, opacity: Math.max(s0 * 0.7, s2) });
      f.label(P(x0 + d * g + 60, row(r)), `${d + 1}개`, { size: 15, color: C.red, opacity: s2 });
    }
    f.label(P(x0 - 54, row(q) + 34), `나머지 ${q}`, { size: 15, color: C.orange, opacity: s0 * (1 - s1) });
    if (s3 > 0) {
      const xs = Array.from({ length: d - 1 }, (_, i) => `${d + 1} × ${i + 1}`).join(",  ");
      f.label(P(320, row(q) + 92), xs, { size: 15, color: C.blue, opacity: s3 });
    }
    if (s2 > 0.3) f.note(P(320, 418), `${N} = ${d + 1} × ${q}`, { opacity: clamp(s2 * 1.6 - 0.4) * (1 - s3), color: C.red });
    if (s3 > 0.3) f.note(P(320, 418), `이런 수는 모두 ${d - 1}개`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 2. 지렛대: 두 모둠을 합친 평균 ────────────────────────────
const lever = {
  id: "lever-balance",
  unit: "A1 · 지렛대의 원리와 평균·농도",
  title: "두 모둠을 합친 평균은 왜 사람 수의 거꾸로 비 자리에 있을까",
  vary: "다른 모둠으로",
  params(seed) {
    const s = pick([{ a1: 60, n1: 3, a2: 80, n2: 2 }, { a1: 70, n1: 1, a2: 90, n2: 3 }, { a1: 50, n1: 2, a2: 80, n2: 1 }, { a1: 72, n1: 3, a2: 84, n2: 1 }], seed);
    const m = (s.a1 * s.n1 + s.a2 * s.n2) / (s.n1 + s.n2), lo = s.a1 - 8, hi = s.a2 + 8;
    return { ...s, m, X: (v) => 90 + ((v - lo) / (hi - lo)) * 460, y: 250 };
  },
  scenes: [
    { say: (p) => `점수를 막대 위의 자리로, 사람 수를 구슬 무게로 놓아요. ㄱ모둠 ${p.n1}명의 평균은 ${p.a1}점, ㄴ모둠 ${p.n2}명의 평균은 ${p.a2}점이에요.`, line: (p) => `ㄱ ${p.n1}명 평균 ${p.a1} · ㄴ ${p.n2}명 평균 ${p.a2}`, ms: 2600 },
    { say: (p) => `두 모둠을 합친 평균 ${p.m}점에 받침점을 놓으면 막대가 수평이 돼요. 평균보다 높은 점수와 낮은 점수가 꼭 맞먹기 때문이에요.`, line: (p) => `합친 평균 = (${p.a1} × ${p.n1} + ${p.a2} × ${p.n2}) ÷ ${p.n1 + p.n2} = ${p.m}`, why: "점수의 합 = 평균 × 사람 수", ms: 2800 },
    { say: (p) => `받침점에서 ㄱ까지 ${p.m - p.a1}, ㄴ까지 ${p.a2 - p.m}이에요. 거리 × 사람 수가 양쪽이 같아요.`, line: (p) => `${p.m - p.a1} × ${p.n1} = ${p.a2 - p.m} × ${p.n2}`, why: "평균보다 모자란 점수의 합 = 넘친 점수의 합", ms: 2800 },
    { say: "그래서 받침점까지의 거리의 비는 사람 수의 거꾸로 비예요. 사람이 많은 쪽 평균에 더 가까워요. 두 소금물을 섞을 때도 같아요.", line: (p) => `거리의 비 ${p.m - p.a1} : ${p.a2 - p.m} = ${p.n2} : ${p.n1}`, why: "거리 × 무게가 같으면 거리는 무게의 거꾸로 비", ms: 2800 }
  ],
  draw(f, k, p) {
    const { a1, n1, a2, n2, m, X, y } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.seg(P(X(a1) - 30, y), P(X(a2) + 30, y), { stroke: C.ink, w: 6, grow: s0 });
    const stack = (x, n, col, o) => { for (let i = 0; i < n; i += 1) f.dot(P(x, y - 22 - i * 26), { r: 12, fill: col, opacity: stagger(o, i, n) }); };
    stack(X(a1), n1, C.blue, s0); stack(X(a2), n2, C.orange, s0);
    f.label(P(X(a1), y + 26), String(a1), { size: 16, color: C.blue, opacity: s0 }).label(P(X(a2), y + 26), String(a2), { size: 16, color: C.orange, opacity: s0 });
    f.label(P(X(a1), y - 34 - n1 * 26), `ㄱ ${n1}명`, { size: 15, color: C.blue, opacity: s0 }).label(P(X(a2), y - 34 - n2 * 26), `ㄴ ${n2}명`, { size: 15, color: C.orange, opacity: s0 });
    const fx = X(m);
    f.poly([P(fx, y + 5), P(fx + 20, y + 44), P(fx - 20, y + 44)], { fill: C.redSoft, stroke: C.red, w: 2.4, opacity: s1 });
    f.label(P(fx, y + 64), `${m}`, { size: 17, color: C.red, opacity: s1 });
    f.seg(P(X(a1), y + 92), P(fx, y + 92), { stroke: C.blue, w: 4, grow: s2 }).seg(P(fx, y + 108), P(X(a2), y + 108), { stroke: C.orange, w: 4, grow: s2 });
    f.label(P((X(a1) + fx) / 2, y + 80), `${m - a1}`, { size: 15, color: C.blue, opacity: s2 }).label(P((fx + X(a2)) / 2, y + 124), `${a2 - m}`, { size: 15, color: C.orange, opacity: s2 });
    if (s3 > 0.3) f.note(P(320, 418), `${m - a1} : ${a2 - m} = ${n2} : ${n1}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 3. 약수의 개수: 표로 세기 ─────────────────────────────────
const sup = (n) => String(n).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
const divisorGrid = {
  id: "divisor-grid",
  unit: "A2 · 소인수분해로 약수의 개수 세기",
  title: "약수의 개수는 왜 (지수 + 1)들의 곱일까",
  vary: "다른 수로",
  params(seed) {
    const { a, b } = pick([{ a: 3, b: 2 }, { a: 2, b: 2 }, { a: 4, b: 1 }, { a: 2, b: 3 }], seed);
    const cw = 70, ch = 46;
    return { a, b, N: 2 ** a * 3 ** b, cw, ch, x0: 320 - ((b + 1) * cw) / 2 + 30, y0: 112 };
  },
  scenes: [
    { say: (p) => `${p.N}을 소인수분해하면 2를 ${p.a}번, 3을 ${p.b}번 곱한 수예요.`, line: (p) => `${p.N} = 2${sup(p.a)} × 3${sup(p.b)}`, ms: 2200 },
    { say: (p) => `약수는 2를 0번부터 ${p.a}번까지, 3을 0번부터 ${p.b}번까지 골라 곱한 수예요. 2를 고르는 줄과 3을 고르는 칸으로 표를 만들어요.`, line: "약수 = (2를 몇 번) × (3을 몇 번)", why: "약수에는 2와 3 말고 다른 소인수가 들어갈 수 없다", ms: 2800 },
    { say: "칸마다 두 수를 곱해 적으면 칸 하나가 약수 하나예요. 고른 횟수가 다르면 곱도 달라서 겹치는 약수가 없어요.", line: "표의 칸 하나 = 약수 하나", why: "소인수분해는 한 가지뿐 — 다른 고르기는 다른 수", ms: 3000 },
    { say: (p) => `칸의 수는 줄 ${p.a + 1}개 × 칸 ${p.b + 1}개예요. 지수에 1을 더하는 이유는 0번 고르는 것도 있어서예요.`, line: (p) => `약수의 개수 = (${p.a} + 1) × (${p.b} + 1) = ${(p.a + 1) * (p.b + 1)}`, why: "0번부터 지수 번까지 = 지수 + 1가지", ms: 2600 }
  ],
  draw(f, k, p) {
    const { a, b, N, cw, ch, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.label(P(320, 56), `${N} = ${Array(a).fill("2").concat(Array(b).fill("3")).join(" × ")}`, { size: 18, opacity: s0 * (1 - 0.6 * s1) });
    for (let j = 0; j <= b; j += 1) f.label(P(x0 + j * cw + cw / 2, y0 - 18), String(3 ** j), { size: 16, color: C.orange, opacity: stagger(s1, j, b + 1) });
    for (let i = 0; i <= a; i += 1) f.label(P(x0 - 28, y0 + i * ch + ch / 2), String(2 ** i), { size: 16, color: C.blue, opacity: stagger(s1, i, a + 1) });
    f.label(P(x0 - 28, y0 - 18), "×", { size: 18, opacity: s1 });
    let n = 0;
    for (let i = 0; i <= a; i += 1) for (let j = 0; j <= b; j += 1) {
      const t = stagger(s2, n, (a + 1) * (b + 1)); n += 1;
      f.poly(rect(x0 + j * cw, y0 + i * ch, x0 + (j + 1) * cw, y0 + (i + 1) * ch), { fill: t > 0 ? C.purpleSoft : "none", stroke: C.ink, w: 1.6, opacity: Math.max(s1, t) });
      f.label(P(x0 + j * cw + cw / 2, y0 + i * ch + ch / 2), String(2 ** i * 3 ** j), { size: 15, opacity: t });
    }
    f.label(P(x0 + (b + 1) * cw + 40, y0 + ((a + 1) * ch) / 2), `${a + 1}줄`, { size: 15, color: C.blue, anchor: "start", opacity: s3 });
    f.label(P(x0 + ((b + 1) * cw) / 2, y0 + (a + 1) * ch + 22), `${b + 1}칸`, { size: 15, color: C.orange, opacity: s3 });
    if (s3 > 0.3) f.note(P(320, 418), `(${a} + 1) × (${b} + 1) = ${(a + 1) * (b + 1)}개`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 4. 1부터 n까지 곱의 끝자리 0 ──────────────────────────────
const factorialFives = {
  id: "factorial-fives",
  unit: "A2 · n!의 끝자리 0의 개수",
  title: "1부터 차례로 곱한 수의 끝자리 0은 왜 5의 개수만큼일까",
  vary: "다른 수로",
  params(seed) { const n = pick([30, 27, 26, 34], seed); return { n, q1: Math.floor(n / 5), q2: Math.floor(n / 25), x0: 100, y0: 92, cw: 44, ch: 52 }; },
  scenes: [
    { say: (p) => `1부터 ${p.n}까지 모두 곱한 수의 끝에 0이 몇 개 붙을까요? 끝자리 0 하나는 10, 곧 2 × 5 한 쌍에서 생겨요.`, line: "끝자리 0 하나 = 2 × 5 한 쌍", ms: 2400 },
    { say: "2는 짝수마다 들어 있어 5보다 훨씬 많아요. 그래서 짝을 짓는 데 모자라는 것은 언제나 5예요.", line: "0의 개수 = 곱 속 5의 개수", why: "짝수는 2개마다, 5의 배수는 5개마다 — 2가 늘 더 많다", ms: 2800 },
    { say: (p) => `5의 배수마다 5가 하나씩 들어 있어요. ${p.n} ÷ 5의 몫이 ${p.q1}이니 5가 ${p.q1}개예요.`, line: (p) => `5의 배수: ${p.n} ÷ 5의 몫 = ${p.q1}`, ms: 2600 },
    { say: (p) => `25는 5 × 5라서 5가 둘이에요. 25의 배수에서 하나씩 더 세면 모두 ${p.q1 + p.q2}개예요.`, line: (p) => `+ 25의 배수: ${p.n} ÷ 25의 몫 = ${p.q2} → 0이 ${p.q1 + p.q2}개`, why: "25의 배수는 5를 두 개 품는다", ms: 2600 }
  ],
  draw(f, k, p) {
    const { n, q1, q2, x0, y0, cw, ch } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    for (let v = 1; v <= n; v += 1) {
      const c = (v - 1) % 10, r = Math.floor((v - 1) / 10), cx = x0 + c * cw, cy = y0 + r * ch;
      f.poly(rect(cx, cy, cx + cw - 4, cy + ch - 6), { fill: v % 5 === 0 && s2 > 0 ? C.orangeSoft : C.paper, stroke: C.line, w: 1.4, opacity: stagger(s0, v - 1, n, 0.5) });
      f.label(P(cx + (cw - 4) / 2, cy + 20), String(v), { size: 14, opacity: stagger(s0, v - 1, n, 0.5) });
      if (v % 2 === 0) f.dot(P(cx + 9, cy + ch - 16), { r: 4.5, fill: C.blue, opacity: s1 * (1 - 0.5 * s2) });
      if (v % 5 === 0) f.dot(P(cx + 22, cy + ch - 16), { r: 6, fill: C.orange, opacity: s2 });
      if (v % 25 === 0) f.dot(P(cx + 33, cy + ch - 16), { r: 6, fill: C.red, opacity: s3 });
    }
    const rows = Math.ceil(n / 10), by = y0 + rows * ch + 26;
    f.label(P(x0, by), `2: ${Math.floor(n / 2)}개 이상`, { size: 15, color: C.blue, anchor: "start", opacity: s1 });
    f.label(P(x0 + 200, by), `5: ${q1}개`, { size: 15, color: C.orange, anchor: "start", opacity: s2 });
    f.label(P(x0 + 300, by), `+ ${q2}개`, { size: 15, color: C.red, anchor: "start", opacity: s3 });
    if (s3 > 0.3) f.note(P(320, 418), `끝자리 0은 ${q1} + ${q2} = ${q1 + q2}개`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 5. 유클리드 호제법: 정사각형 덜어 내기 ─────────────────────
function euclidSteps(a, b) {
  const steps = []; let x = 0, y = 0, w = a, h = b;
  while (w > 0 && h > 0) {
    const s = Math.min(w, h), sq = [];
    if (w >= h) { const n = Math.floor(w / h); for (let i = 0; i < n; i += 1) sq.push([x + i * s, y, s]); x += n * s; w -= n * s; steps.push({ s, sq, n, big: w + n * s, rem: w }); }
    else { const n = Math.floor(h / w); for (let i = 0; i < n; i += 1) sq.push([x, y + i * s, s]); y += n * s; h -= n * s; steps.push({ s, sq, n, big: h + n * s, rem: h }); }
  }
  return steps;
}
const euclid = {
  id: "euclid-squares",
  unit: "A2 · 유클리드 호제법",
  title: "나머지로 계속 나누면 왜 최대공약수가 나올까",
  vary: "다른 직사각형으로",
  params(seed) {
    const [a, b] = pick([[15, 6], [14, 10], [16, 6], [21, 9]], seed), u = Math.min(420 / a, 250 / b);
    return { a, b, u, g: gcd(a, b), x0: 320 - (a * u) / 2, y0: 90, steps: euclidSteps(a, b) };
  },
  scenes: [
    { say: (p) => `가로 ${p.a}, 세로 ${p.b}인 직사각형이에요. 이 직사각형을 빈틈없이 채우는 가장 큰 정사각형의 한 변이 두 수의 최대공약수예요.`, line: (p) => `${p.a}과 ${p.b}의 최대공약수 = 빈틈없이 채우는 가장 큰 정사각형`, ms: 2800 },
    { say: (p) => `한 변이 ${p.b}인 정사각형을 덜어 낼 수 있는 만큼 덜어 내요. 이것이 ${p.a}을 ${p.b}로 나누는 일이에요.`, line: (p) => `${p.a} = ${p.b} × ${p.steps[0].n} + ${p.steps[0].rem}`, why: "같은 정사각형을 몇 개 덜어 냈나 = 몫, 남은 폭 = 나머지", ms: 2800 },
    { say: "남은 직사각형에서 또 가장 큰 정사각형을 덜어 내요. 나머지로 다시 나누는 것과 같아요.", line: "남은 직사각형에서 되풀이 = 나머지로 계속 나누기", why: "두 수를 나누는 수는 나머지도 나눈다 — 공약수가 그대로 남는다", ms: 3200 },
    { say: (p) => `남김없이 딱 맞은 마지막 정사각형의 한 변 ${p.g}가 최대공약수예요. 이 정사각형으로 처음 직사각형 전체를 빈틈없이 채울 수 있어요.`, line: (p) => `최대공약수 = ${p.g}`, why: "마지막 정사각형은 앞의 모든 정사각형을 나누고, 그래서 처음 두 변도 나눈다", ms: 2800 }
  ],
  draw(f, k, p) {
    const { a, b, u, g, x0, y0, steps } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const R = (x, y, w, h) => rect(x0 + x * u, y0 + y * u, x0 + (x + w) * u, y0 + (y + h) * u);
    f.poly(R(0, 0, a, b), { fill: C.paper, stroke: C.ink, w: 2.6, draw: s0 });
    f.label(P(x0 + (a * u) / 2, y0 - 16), String(a), { size: 16, opacity: s0 }).label(P(x0 - 18, y0 + (b * u) / 2), String(b), { size: 16, opacity: s0 });
    steps.forEach((st, si) => {
      const show = si === 0 ? s1 : stagger(s2, si - 1, Math.max(1, steps.length - 1));
      st.sq.forEach(([x, y, s], j) => {
        const t = stagger(show, j, st.sq.length);
        f.poly(R(x, y, s, s), { fill: SOFTS[si % SOFTS.length], stroke: COLORS[si % COLORS.length], w: 2.2, opacity: t });
        if (s * u > 30) f.label(P(x0 + (x + s / 2) * u + 14, y0 + (y + s / 2) * u - 14), String(s), { size: 15, color: COLORS[si % COLORS.length], opacity: t });
      });
    });
    if (s3 > 0) for (let x = g; x < a; x += g) f.seg(P(x0 + x * u, y0), P(x0 + x * u, y0 + b * u), { stroke: C.red, w: 1.2, dash: "4 4", opacity: s3 * 0.8 });
    if (s3 > 0) for (let y = g; y < b; y += g) f.seg(P(x0, y0 + y * u), P(x0 + a * u, y0 + y * u), { stroke: C.red, w: 1.2, dash: "4 4", opacity: s3 * 0.8 });
    if (s3 > 0.3) f.note(P(320, 418), `${a}과 ${b}의 최대공약수 = ${g}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 6. 절댓값 두 개의 합 ─────────────────────────────────────
const absDistance = {
  id: "abs-distance",
  unit: "A2 · 절댓값이 있는 방정식",
  title: "|x − a| + |x − b|는 왜 x가 a와 b 사이일 때 가장 작을까",
  vary: "다른 두 점으로",
  params(seed) { const [a, b] = pick([[-2, 4], [1, 6], [-3, 2], [0, 5]], seed); return { a, b, X: (v) => 320 + v * 34 - ((a + b) / 2) * 34, y: 170 }; },
  scenes: [
    { say: "|x − a|는 수직선에서 x와 a 사이의 거리예요. 그래서 |x − a| + |x − b|는 x에서 두 점까지 거리의 합이에요.", line: "|x − a| = x와 a 사이의 거리", ms: 2400 },
    { say: (p) => `x가 두 점 사이에 있으면 두 거리를 이어 붙인 것이 꼭 ${p.a}에서 ${p.b}까지예요. 합은 ${p.b - p.a}로 늘 같아요.`, line: (p) => `사이에 있으면 합 = ${p.b} − (${p.a}) = ${p.b - p.a}`, why: "두 거리를 이으면 두 점 사이 거리", ms: 2800 },
    { say: "x가 바깥으로 나가면 두 점 사이를 지나고도 바깥으로 나간 거리를 두 번 더 가요. 그래서 합이 더 커져요.", line: (p) => `바깥이면 합 = ${p.b - p.a} + 바깥 거리 × 2`, why: "두 거리 모두 바깥으로 나간 만큼 길어진다", ms: 2800 },
    { say: (p) => `그래서 가장 작은 값은 ${p.b - p.a}이고, x가 ${p.a}와 ${p.b} 사이(끝 포함)일 때예요.`, line: (p) => `가장 작은 값 = ${p.b - p.a}`, why: "사이에서는 늘 같고, 바깥은 더 크다", ms: 2400 }
  ],
  draw(f, k, p) {
    const { a, b, X, y } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const lo = a - 4, hi = b + 4;
    f.seg(P(X(lo), y), P(X(hi), y), { stroke: C.ink, w: 2.4, grow: s0 });
    for (let v = lo; v <= hi; v += 1) { f.seg(P(X(v), y - 5), P(X(v), y + 5), { stroke: C.ink, w: 1.4, opacity: s0 }); f.label(P(X(v), y + 22), v < 0 ? `−${-v}` : String(v), { size: 13, color: v === a || v === b ? C.red : C.ink, opacity: s0 }); }
    f.dot(P(X(a), y), { r: 7, fill: C.red, opacity: s0 }).dot(P(X(b), y), { r: 7, fill: C.red, opacity: s0 });
    // x가 움직인다: 처음 a 왼쪽 → 사이 → b 오른쪽 → 사이
    const xL = a - 2, xM = a + (b - a) * 0.35, xR = b + 2.5;
    let xv = xL;
    if (k >= 1) xv = xL + (xM - xL) * s1; if (k >= 2) xv = xM + (xR - xM) * s2; if (k >= 3) xv = xR + (xM - xR) * s3;
    const px = X(xv);
    f.dot(P(px, y - 40), { r: 8, fill: C.purple, opacity: s0 }).label(P(px, y - 62), "x", { size: 18, color: C.purple, opacity: s0 });
    f.seg(P(px, y - 32), P(px, y), { stroke: C.purple, w: 1.4, dash: "3 3", opacity: s0 });
    f.seg(P(px, y + 52), P(X(a), y + 52), { stroke: C.blue, w: 5, opacity: s0 }).seg(P(px, y + 70), P(X(b), y + 70), { stroke: C.orange, w: 5, opacity: s0 });
    f.label(P((px + X(a)) / 2, y + 88), `${Math.abs(xv - a).toFixed(1).replace(/\.0$/, "")}`, { size: 13, color: C.blue, opacity: s0 });
    f.label(P((px + X(b)) / 2, y + 104), `${Math.abs(xv - b).toFixed(1).replace(/\.0$/, "")}`, { size: 13, color: C.orange, opacity: s0 });
    const sum = Math.abs(xv - a) + Math.abs(xv - b);
    f.label(P(320, y + 150), `거리의 합 = ${sum.toFixed(1).replace(/\.0$/, "")}`, { size: 18, color: sum <= b - a + 1e-6 ? C.green : C.red, opacity: s0 });
    f.seg(P(X(a), y), P(X(b), y), { stroke: C.green, w: 6, opacity: s3 });
    if (s3 > 0.3) f.note(P(320, 418), `가장 작은 값 = ${b - a}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.green });
  }
};

// ── 7. 따라잡기: 상대속도 ────────────────────────────────────
const catchUp = {
  id: "catch-up",
  unit: "A3 · 상대속도",
  title: "같은 방향으로 가면 왜 빠르기의 차만큼 가까워질까",
  vary: "다른 빠르기로",
  params(seed) {
    const s = pick([{ D: 300, va: 80, vb: 50 }, { D: 240, va: 70, vb: 40 }, { D: 200, va: 90, vb: 50 }, { D: 360, va: 100, vb: 60 }], seed);
    const diff = s.va - s.vb, T = s.D / diff, end = s.va * T;
    return { ...s, diff, T, X: (v) => 80 + (v / end) * 470 };
  },
  scenes: [
    { say: (p) => `파랑은 처음 자리에서, 주황은 ${p.D}미터 앞에서 같은 방향으로 함께 출발해요. 파랑은 1분에 ${p.va}미터, 주황은 ${p.vb}미터 가요.`, line: (p) => `처음 간격 ${p.D}m`, ms: 2400 },
    { say: (p) => `1분 뒤 파랑은 ${p.va}미터, 주황은 ${p.vb}미터 갔어요. 둘 다 앞으로 가니 간격은 차이인 ${p.diff}미터만 줄어요.`, line: (p) => `1분마다 간격이 ${p.va} − ${p.vb} = ${p.diff}m 준다`, why: "같은 방향이면 더 간 만큼만 가까워진다", ms: 2800 },
    { say: (p) => `2분 뒤에도 또 ${p.diff}미터 줄어요. 간격은 1분마다 똑같이 줄어요.`, line: (p) => `2분 뒤 간격 = ${p.D} − ${p.diff} × 2 = ${p.D - p.diff * 2}m`, ms: 2400 },
    { say: (p) => `간격 ${p.D}미터가 1분에 ${p.diff}미터씩 줄어 없어지는 때가 따라잡는 때예요. ${p.D} ÷ ${p.diff} = ${p.T}분이에요.`, line: (p) => `따라잡는 시간 = ${p.D} ÷ ${p.diff} = ${p.T}분`, why: "줄어드는 양이 일정하다", ms: 2600 }
  ],
  draw(f, k, p) {
    const { D, va, vb, diff, T, X } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const rows = [[0, 96, s0], [1, 176, s1], [2, 256, s2], [T, 346, s3]];
    rows.forEach(([t, y, o]) => {
      if (o <= 0) return;
      const pa = va * t, pb = D + vb * t;
      f.seg(P(X(0), y), P(X(va * T), y), { stroke: C.line, w: 4, opacity: o });
      f.label(P(42, y), `${t}분`, { size: 15, opacity: o });
      if (pb > pa) { f.seg(P(X(pa), y - 18), P(X(pb), y - 18), { stroke: C.red, w: 3, opacity: o }); f.label(P((X(pa) + X(pb)) / 2, y - 32), `${pb - pa}m`, { size: 14, color: C.red, opacity: o }); }
      f.dot(P(X(pa), y), { r: 10, fill: C.blue, opacity: o }).dot(P(X(pb), y), { r: pb === pa ? 6 : 10, fill: C.orange, opacity: o });
    });
    if (s3 > 0.3) f.note(P(320, 418), `${D} ÷ (${va} − ${vb}) = ${T}분`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 8. 일의 양: 전체를 최소공배수로 ───────────────────────────
const workLcm = {
  id: "work-lcm",
  unit: "A3 · 일의 양과 최소공배수",
  title: "일의 양 문제에서 왜 전체를 최소공배수로 둘까",
  vary: "다른 두 관으로",
  params(seed) {
    const [pA, pB] = pick([[10, 15], [12, 6], [4, 12], [6, 3]], seed), L = lcm(pA, pB), a = L / pA, b = L / pB;
    return { pA, pB, L, a, b, T: L / (a + b), x0: 80, w: 480, y: 210 };
  },
  scenes: [
    { say: (p) => `물통을 ㄱ관 혼자 ${p.pA}시간, ㄴ관 혼자 ${p.pB}시간에 채워요. 함께 틀면 몇 시간 걸릴까요?`, line: (p) => `ㄱ 혼자 ${p.pA}시간, ㄴ 혼자 ${p.pB}시간`, ms: 2400 },
    { say: (p) => `물통을 ${p.pA}과 ${p.pB}의 최소공배수인 ${p.L}칸으로 나누어요. 그러면 한 시간에 ㄱ관은 ${p.a}칸, ㄴ관은 ${p.b}칸을 채워요. 둘 다 나누어떨어져요.`, line: (p) => `전체 ${p.L}칸 → ㄱ 한 시간 ${p.a}칸, ㄴ 한 시간 ${p.b}칸`, why: "최소공배수는 두 시간으로 모두 나누어떨어진다", ms: 3000 },
    { say: (p) => `함께 틀면 한 시간에 ${p.a} + ${p.b} = ${p.a + p.b}칸씩 차요.`, line: (p) => `함께 한 시간에 ${p.a + p.b}칸`, why: "한 시간에 하는 양은 더한다", ms: 3000 },
    { say: (p) => `${p.L}칸을 한 시간에 ${p.a + p.b}칸씩 채우니 ${p.L} ÷ ${p.a + p.b} = ${p.T}시간이에요.`, line: (p) => `${p.L} ÷ ${p.a + p.b} = ${p.T}시간`, why: "전체 칸 ÷ 한 시간에 채우는 칸", ms: 2400 }
  ],
  draw(f, k, p) {
    const { pA, pB, L, a, b, T, x0, w, y } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), cw = w / L;
    f.poly(rect(x0, y, x0 + w, y + 54), { fill: C.paper, stroke: C.ink, w: 2.4, opacity: s0 });
    for (let i = 1; i < L; i += 1) f.seg(P(x0 + i * cw, y), P(x0 + i * cw, y + 54), { stroke: C.line, w: 1, opacity: s1 });
    // 한 시간 몫(위)
    f.poly(rect(x0, y - 70, x0 + a * cw, y - 44), { fill: C.blueSoft, stroke: C.blue, w: 2, opacity: s1 * (1 - s3 * 0.5) });
    f.poly(rect(x0, y - 36, x0 + b * cw, y - 10), { fill: C.orangeSoft, stroke: C.orange, w: 2, opacity: s1 * (1 - s3 * 0.5) });
    f.label(P(x0 + a * cw + 12, y - 57), `ㄱ 1시간 ${a}칸`, { size: 14, color: C.blue, anchor: "start", opacity: s1 });
    f.label(P(x0 + b * cw + 12, y - 23), `ㄴ 1시간 ${b}칸`, { size: 14, color: C.orange, anchor: "start", opacity: s1 });
    // 함께 채우기: 시간마다 ㄱ a칸 + ㄴ b칸
    for (let h = 0; h < T; h += 1) {
      const t = stagger(s2, h, T), base = h * (a + b);
      f.poly(rect(x0 + base * cw, y, x0 + (base + a) * cw, y + 54), { fill: C.blue, stroke: "none", fillOpacity: 0.55, opacity: t });
      f.poly(rect(x0 + (base + a) * cw, y, x0 + (base + a + b) * cw, y + 54), { fill: C.orange, stroke: "none", fillOpacity: 0.55, opacity: t });
      f.seg(P(x0 + (base + a + b) * cw, y - 4), P(x0 + (base + a + b) * cw, y + 58), { stroke: C.red, w: 2, opacity: t });
      f.label(P(x0 + (base + (a + b) / 2) * cw, y + 76), `${h + 1}시간`, { size: 13, color: C.red, opacity: t });
    }
    f.label(P(x0 + w / 2, y + 112), `전체 ${L}칸 (${pA}과 ${pB}의 최소공배수)`, { size: 15, opacity: s1 });
    if (s3 > 0.3) f.note(P(320, 418), `${L} ÷ (${a} + ${b}) = ${T}시간`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 9. 2배씩 느는 수의 합(하노이 탑) ───────────────────────────
const doubling = {
  id: "doubling-sum",
  unit: "A4 · 하노이 탑과 2배씩 느는 수의 합",
  title: "1 + 2 + 4 + 8 + …은 왜 다음 수보다 1 작을까",
  vary: "다른 개수로",
  params(seed) { const n = pick([4, 5, 3, 4], seed); const w = Math.min(30, 440 / 2 ** n); return { n, w, x0: 320 - (2 ** n * w) / 2, y0: 70 }; },
  scenes: [
    { say: (p) => `1, 2, 4, 8처럼 두 배씩 늘어나는 수 ${p.n}개를 더해요. 하노이 탑에서 원판 ${p.n}개를 옮기는 횟수도 이 합이에요.`, line: (p) => `${Array.from({ length: p.n }, (_, i) => 2 ** i).join(" + ")} = ?`, ms: 2600 },
    { say: "빨간 칸 하나를 맨 앞의 1과 붙여 보세요. 1 + 1 = 2로, 다음 줄 2와 길이가 같아졌어요.", line: "1 + 1 = 2", why: "빨간 칸 하나를 더했다", ms: 2400 },
    { say: "이제 2와 2를 붙이면 4, 4와 4를 붙이면 8이에요. 줄을 하나씩 붙일 때마다 길이가 두 배가 돼요.", line: "하나 더하면 계속 두 배가 된다", why: "늘 같은 길이 둘을 붙인다", ms: 3200 },
    { say: (p) => `다 붙이면 ${2 ** p.n}칸이에요. 빨간 칸 하나를 더했으니 처음 합은 ${2 ** p.n} − 1 = ${2 ** p.n - 1}이에요.`, line: (p) => `합 = ${2 ** p.n} − 1 = ${2 ** p.n - 1}`, why: "더했던 빨간 칸 하나를 다시 뺀다", ms: 2600 }
  ],
  draw(f, k, p) {
    const { n, w, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), h = 26;
    const cells = (x, y, cnt, col, soft, o) => { for (let i = 0; i < cnt; i += 1) f.poly(rect(x + i * w, y, x + (i + 1) * w, y + h), { fill: soft, stroke: col, w: 1.4, opacity: o }); };
    for (let r = 0; r < n; r += 1) {
      const y = y0 + r * (h + 12);
      cells(x0, y, 2 ** r, COLORS[r % COLORS.length], SOFTS[r % SOFTS.length], stagger(s0, r, n) * (1 - 0.6 * Math.max(s2 > 0 ? stagger(s2, r - 1, n - 1) : 0, r === 0 ? s1 : 0)));
      f.label(P(x0 - 18, y + h / 2), String(2 ** r), { size: 14, color: COLORS[r % COLORS.length], anchor: "end", opacity: stagger(s0, r, n) });
    }
    // 아래 쌓인 줄: 빨간 칸 1 + 1 → 2, 그다음 줄마다 붙여 두 배
    const by = y0 + n * (h + 12) + 34;
    f.poly(rect(x0, by, x0 + w, by + h), { fill: C.redSoft, stroke: C.red, w: 2, opacity: s1 });
    if (s1 > 0) cells(x0 + w, by, 1, COLORS[0], SOFTS[0], phase(k, 1, 0.4, 1));
    for (let r = 1; r < n; r += 1) {
      const t = stagger(s2, r - 1, n - 1);
      cells(x0 + 2 ** r * w, by, 2 ** r, COLORS[r % COLORS.length], SOFTS[r % SOFTS.length], t);
      f.label(P(x0 + 2 ** (r + 1) * w + 8, by + h + 16), String(2 ** (r + 1)), { size: 13, color: C.red, opacity: t * (r === n - 1 ? 1 : 1 - stagger(s2, r, n - 1)) });
    }
    f.label(P(x0 + 2 * w + 8, by + h + 16), "2", { size: 13, color: C.red, opacity: phase(k, 1, 0.4, 1) * (1 - (n > 1 ? stagger(s2, 0, n - 1) : 0)) });
    if (s3 > 0.3) f.note(P(320, 418), `${Array.from({ length: n }, (_, i) => 2 ** i).join(" + ")} = ${2 ** n} − 1`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red, size: 18 });
  }
};

// ── 10. 계단 오르기와 피보나치 ────────────────────────────────
const fibStairs = {
  id: "fib-stairs",
  unit: "A4 · 계단 오르기와 피보나치 수열",
  title: "계단을 오르는 방법의 수는 왜 앞의 두 수의 합일까",
  vary: "다른 계단으로",
  params(seed) {
    const n = pick([7, 6, 8, 5], seed), F = [0, 1, 2]; for (let i = 3; i <= n; i += 1) F[i] = F[i - 1] + F[i - 2];
    const sw = Math.min(62, 470 / n), sh = Math.min(38, 290 / n);
    return { n, F, sw, sh, x0: 320 - (n * sw) / 2, yb: 384, focus: Math.min(4, n) };
  },
  scenes: [
    { say: "계단을 한 번에 한 칸 또는 두 칸씩 올라요. 몇째 칸까지 오르는 방법은 몇 가지일까요?", line: "한 번에 1칸 또는 2칸", ms: 2200 },
    { say: "첫째 칸은 한 칸 오르는 1가지, 둘째 칸은 한 칸씩 두 번 또는 두 칸 한 번으로 2가지예요.", line: "1칸째 1가지 · 2칸째 2가지", ms: 2400 },
    { say: (p) => `${p.focus}째 칸에 닿기 바로 전에는 ${p.focus - 1}째 칸에서 한 칸, 또는 ${p.focus - 2}째 칸에서 두 칸 올라왔어요. 두 경우는 겹치지 않으니 더해요.`, line: "□째 칸 = (□ − 1)째 칸 + (□ − 2)째 칸", why: "마지막 한 걸음은 1칸 아니면 2칸 — 겹치지 않는다", ms: 3000 },
    { say: (p) => `같은 방법으로 앞의 두 수를 더해 나가면 ${p.n}째 칸은 ${p.F[p.n]}가지예요.`, line: (p) => `${p.n}째 칸 = ${p.F[p.n]}가지`, why: "1, 2, 3, 5, 8 … 앞의 두 수의 합(피보나치)", ms: 2600 }
  ],
  draw(f, k, p) {
    const { n, F, sw, sh, x0, yb, focus } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const top = (i) => P(x0 + (i - 0.5) * sw, yb - i * sh);
    for (let i = 1; i <= n; i += 1) {
      f.poly(rect(x0 + (i - 1) * sw, yb - i * sh, x0 + i * sw, yb), { fill: C.line, stroke: C.ink, w: 1.6, opacity: stagger(s0, i - 1, n) });
      const show = i <= 2 ? s1 : i <= focus ? (i === focus ? phase(k, 2, 0.5, 1) : s2) : stagger(s3, i - focus - 1, n - focus);
      f.label(add(top(i), P(0, 18)), String(F[i]), { size: 17, color: i === focus ? C.red : C.blue, opacity: show });
    }
    f.label(P(x0 - 26, yb - 10), "땅", { size: 14, opacity: s0 });
    // 마지막 한 걸음: (□ − 1)째 칸에서 한 칸 뛰기(초록), (□ − 2)째 칸에서 두 칸 뛰기(보라)
    const hop = (a, b, h, color, grow, opacity) => {
      if (opacity <= 0 || grow <= 0) return;
      const c = P((a.x + b.x) / 2, Math.min(a.y, b.y) - h), m = Math.max(2, Math.round(24 * grow)), pts = [];
      for (let i = 0; i <= m; i += 1) { const t = (i / 24), u = 1 - t; pts.push(P(u * u * a.x + 2 * u * t * c.x + t * t * b.x, u * u * a.y + 2 * u * t * c.y + t * t * b.y)); }
      f.path(pts, { stroke: color, w: 2.6, opacity });
      if (grow > 0.95) arrow(f, pts[pts.length - 3], pts[pts.length - 1], { color, opacity, head: 11 });
    };
    const land = add(top(focus), P(-sw * 0.12, -4));
    hop(add(top(focus - 1), P(0, -4)), land, 22, C.green, phase(k, 2, 0, 0.45), s2 * (1 - s3));
    if (focus >= 2) hop(add(top(focus - 2), P(0, -4)), add(land, P(-4, 0)), 54, C.purple, phase(k, 2, 0.2, 0.7), s2 * (1 - s3));
    f.label(add(top(focus - 1), P(4, -40)), "1칸", { size: 14, color: C.green, opacity: phase(k, 2, 0.3, 0.6) * (1 - s3) });
    if (focus >= 2) f.label(add(top(focus - 2), P(sw * 0.6, -66)), "2칸", { size: 14, color: C.purple, opacity: phase(k, 2, 0.5, 0.8) * (1 - s3) });
    if (s3 > 0.3) f.note(P(320, 418), `1, 2, ${F.slice(3, n + 1).join(", ")}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 11. 직사각형의 넓이를 이등분하는 직선 ─────────────────────
function clipHalf(poly, O, ang, side) {
  const d = P(Math.cos(ang), -Math.sin(ang)), s = (q) => side * ((q.x - O.x) * d.y - (q.y - O.y) * d.x), out = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], sa = s(a), sb = s(b);
    if (sa >= 0) out.push(a);
    if ((sa >= 0) !== (sb >= 0)) out.push(lerp(a, b, sa / (sa - sb)));
  });
  return out;
}
const rectCenter = {
  id: "rect-center",
  unit: "A4 · 넓이를 이등분하는 직선",
  title: "직사각형의 가운데 점을 지나는 직선은 왜 넓이를 반으로 나눌까",
  vary: "다른 직선으로",
  params(seed) {
    const ang = pick([25, 62, 140, 105], seed) * Math.PI / 180, W = 360, Hh = 220, O = P(320, 220);
    const box = rect(O.x - W / 2, O.y - Hh / 2, O.x + W / 2, O.y + Hh / 2);
    return { ang, O, box, A: clipHalf(box, O, ang, 1), B: clipHalf(box, O, ang, -1) };
  },
  scenes: [
    { say: "직사각형의 두 대각선이 만나는 점이 가운데 점 ㅇ이에요.", line: "두 대각선이 만나는 점 = 가운데 점 ㅇ", ms: 2200 },
    { say: "ㅇ을 지나는 직선으로 직사각형을 두 조각으로 잘라요.", line: "ㅇ을 지나는 직선으로 자른다", ms: 2200 },
    { say: "한 조각을 ㅇ을 중심으로 반 바퀴 돌려 보세요. 다른 조각과 꼭 겹쳐요. 직사각형은 가운데 점에서 반 바퀴 돌려도 제자리이기 때문이에요.", line: "한 조각을 ㅇ에서 반 바퀴 → 다른 조각과 꼭 겹친다", why: "직사각형은 가운데 점에 대해 반 바퀴 돌려도 제자리, 자른 직선도 제자리", ms: 3400 },
    { say: "두 조각이 꼭 겹치니 넓이가 같아요. 그래서 가운데 점을 지나는 직선은 어느 방향이든 넓이를 반으로 나눠요.", line: "가운데 점을 지나는 직선은 넓이를 이등분", why: "꼭 겹치는 두 도형은 넓이가 같다", ms: 2400 }
  ],
  draw(f, k, p) {
    const { ang, O, box, A, B } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    f.poly(box, { fill: C.paper, stroke: C.ink, w: 2.6, draw: s0 });
    f.seg(box[0], box[2], { stroke: C.soft, w: 1.6, dash: "6 5", grow: s0, opacity: 1 - 0.6 * s1 }).seg(box[1], box[3], { stroke: C.soft, w: 1.6, dash: "6 5", grow: s0, opacity: 1 - 0.6 * s1 });
    f.poly(A, { fill: C.blueSoft, stroke: C.blue, w: 2, opacity: s1 });
    f.poly(B, { fill: C.orangeSoft, stroke: C.orange, w: 2, opacity: s1 });
    const L = Math.min(180 / Math.max(1e-6, Math.abs(Math.cos(ang))), 110 / Math.max(1e-6, Math.abs(Math.sin(ang)))) + 26, d = P(Math.cos(ang) * L, -Math.sin(ang) * L);
    f.seg(P(O.x - d.x, O.y - d.y), P(O.x + d.x, O.y + d.y), { stroke: C.red, w: 2.6, grow: s1, opacity: s1 });
    const turn = s2 * (1 - s3);
    if (s2 > 0) f.poly(A.map((q) => rot(q, O, 180 * s2)), { fill: C.blue, stroke: C.blue, w: 2, fillOpacity: 0.28, opacity: 1 - 0.4 * s3 });
    f.dot(O, { r: 6, fill: C.red, opacity: s0 }).label(P(O.x + 16, O.y + 18), "ㅇ", { size: 18, color: C.red, opacity: s0 });
    if (turn > 0) f.label(P(O.x, O.y - 130), "반 바퀴", { size: 15, color: C.blue, opacity: Math.sin(turn * Math.PI) });
    if (s3 > 0.3) f.note(P(320, 414), "두 조각의 넓이가 같다", { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

export const PROOFS = [qrEqual, lever, divisorGrid, factorialFives, euclid, absDistance, catchUp, workLcm, doubling, fibStairs, rectCenter];
