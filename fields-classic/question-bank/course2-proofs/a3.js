// 2과정 A3(규칙성과 수열) 그림 논증 — 원장 2026-12-02 「다 진행해」.
// 등차수열의 합(가우스) · 홀수의 합 = 제곱수 · 삼각수와 묶음수열 · 최단거리의 가짓수.
// 「해 보니 그렇다」가 아니라 「왜 반드시 그런가」를 칸·바둑돌·길 그림으로 따진다. 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { phase } from "../proof-board.js";
import { C, P, add, pick, stagger, arrow, rect, COLORS, clamp } from "./alg-kit.js?v=20261202a";

// ── 1. 가우스: 1부터 n까지의 합 ─────────────────────────────
const gauss = {
  id: "gauss-sum",
  unit: "가우스와 등차수열의 합",
  title: "1부터 차례로 더한 합은 왜 (첫 수 + 끝 수) × 개수 ÷ 2일까",
  vary: "다른 개수로",
  params(seed) {
    const n = pick([6, 8, 5, 7], seed), s = Math.min(40, 320 / (n + 1), 270 / n);
    return { n, s, x0: 320 - ((n + 1) * s) / 2, y0: 200 - (n * s) / 2 };
  },
  scenes: [
    { say: (p) => `1부터 ${p.n}까지 더한 값을 칸으로 쌓아 봐요. 첫째 줄에 1칸, 둘째 줄에 2칸, 마지막 줄에는 ${p.n}칸이에요.`, line: (p) => `1 + 2 + … + ${p.n} = 파란 계단의 칸 수`, ms: 2600 },
    { say: "똑같은 계단을 하나 더 만들어 반 바퀴 돌려 빈자리에 끼워요. 주황 계단은 첫째 줄이 가장 길고 마지막 줄이 1칸이에요.", line: "똑같은 계단을 거꾸로 하나 더", why: "반 바퀴 돌려도 칸 수는 그대로", ms: 2600 },
    { say: (p) => `줄마다 파랑과 주황을 더하면 언제나 ${p.n + 1}칸이에요. 파랑이 한 칸 늘 때 주황은 한 칸 줄어서예요.`, line: (p) => `줄마다 ${p.n + 1}칸 = 첫 수 + 끝 수`, why: "파랑이 1 늘면 주황은 1 줄어든다", ms: 2600 },
    { say: (p) => `그러니 두 계단을 합치면 ${p.n}줄이 모두 ${p.n + 1}칸인 직사각형이에요.`, line: (p) => `두 계단 = ${p.n + 1} × ${p.n}`, why: (p) => `${p.n}줄이 모두 ${p.n + 1}칸`, ms: 2200 },
    { say: (p) => `파란 계단은 그 직사각형의 반이에요. (1 + ${p.n}) × ${p.n} ÷ 2 = ${(p.n * (p.n + 1)) / 2}.`, line: (p) => `1 + … + ${p.n} = (1 + ${p.n}) × ${p.n} ÷ 2 = ${(p.n * (p.n + 1)) / 2}`, why: "똑같은 계단 둘 중 하나", ms: 2400 }
  ],
  draw(f, k, p) {
    const { n, s, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    for (let i = 1; i <= n; i += 1) {
      const y = y0 + (i - 1) * s, a = stagger(s0, i - 1, n), b = stagger(s1, i - 1, n), dy = -(1 - b) * 36;
      for (let c = 0; c < i; c += 1) f.poly(rect(x0 + c * s, y, x0 + (c + 1) * s, y + s), { fill: C.blueSoft, stroke: C.blue, w: 1.6, opacity: a });
      for (let c = i; c <= n; c += 1) f.poly(rect(x0 + c * s, y + dy, x0 + (c + 1) * s, y + s + dy), { fill: C.orangeSoft, stroke: C.orange, w: 1.6, opacity: b * (1 - 0.65 * s4) });
      f.label(P(x0 - 18, y + s / 2), String(i), { size: 15, color: C.blue, opacity: a });
      f.label(P(x0 + (n + 1) * s + 18, y + s / 2), String(n + 1 - i), { size: 15, color: C.orange, opacity: b * (1 - s2) });
      f.label(P(x0 + (n + 1) * s + 26, y + s / 2), `= ${n + 1}`, { size: 15, color: C.red, opacity: stagger(s2, i - 1, n) });
    }
    f.poly(rect(x0, y0, x0 + (n + 1) * s, y0 + n * s), { fill: "none", stroke: C.red, w: 3, opacity: s3 });
    f.label(P(x0 + ((n + 1) * s) / 2, y0 - 18), `${n + 1}칸`, { size: 16, color: C.red, opacity: s3 });
    f.label(P(x0 - 52, y0 + (n * s) / 2), `${n}줄`, { size: 16, color: C.red, opacity: s3 });
    if (s4 > 0.3) f.note(P(320, 414), `(1 + ${n}) × ${n} ÷ 2 = ${(n * (n + 1)) / 2}`, { opacity: clamp(s4 * 1.6 - 0.4), color: C.blue });
  }
};

// ── 2. 홀수의 합은 제곱수 ─────────────────────────────────────
const oddSquares = {
  id: "odd-squares",
  unit: "사각수와 제곱수",
  title: "1부터 홀수를 차례로 더하면 왜 제곱수가 될까",
  vary: "다른 크기로",
  params(seed) {
    const n = pick([5, 4, 6, 3], seed), d = Math.min(50, 270 / n);
    return { n, d, x0: 320 - ((n - 1) * d) / 2, yb: 210 + ((n - 1) * d) / 2 };
  },
  scenes: [
    { say: "바둑돌 1개는 한 변이 1인 정사각형이에요.", line: "1 = 1 × 1", ms: 1800 },
    { say: "ㄱ자 모양으로 3개를 둘러 놓으면 한 변이 2인 정사각형이 돼요.", line: "1 + 3 = 2 × 2", why: "가로 1개 + 세로 1개 + 모서리 1개 = 3개", ms: 2400 },
    { say: "한 번 더 두르면 5개, 또 두르면 7개예요. 한 변이 하나 늘 때마다 다음 홀수만큼 늘어요.", line: "두르는 개수 = 1, 3, 5, 7, … 홀수", why: "한 변이 □인 정사각형을 두르면 □ + □ + 1 = 다음 홀수", ms: 3000 },
    { say: (p) => `${p.n}번째까지 두르면 한 변이 ${p.n}인 정사각형이에요. 그래서 1부터 홀수 ${p.n}개의 합은 ${p.n} × ${p.n}이에요.`, line: (p) => `${Array.from({ length: p.n }, (_, i) => 2 * i + 1).join(" + ")} = ${p.n} × ${p.n}`, why: "다 두른 모양이 정사각형", ms: 2400 }
  ],
  draw(f, k, p) {
    const { n, d, x0, yb } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const at = (i, j) => P(x0 + i * d, yb - j * d);
    for (let sh = 1; sh <= n; sh += 1) {
      const show = sh === 1 ? s0 : sh === 2 ? s1 : stagger(s2, sh - 3, n - 2);
      if (show <= 0) continue;
      const col = COLORS[(sh - 1) % COLORS.length];
      for (let i = 0; i < sh; i += 1) for (let j = 0; j < sh; j += 1) if (Math.max(i, j) === sh - 1) f.dot(at(i, j), { r: d * 0.28, fill: col, opacity: show });
      f.label(P(x0 + (n - 1) * d + d * 0.85, yb - (sh - 1) * d), String(2 * sh - 1), { size: 16, color: col, anchor: "start", opacity: show });
    }
    const a = at(0, n - 1), b = at(n - 1, 0), m = d * 0.5;
    f.poly(rect(a.x - m, a.y - m, b.x + m, b.y + m), { fill: "none", stroke: C.red, w: 3, opacity: s3 });
    f.label(P((a.x + b.x) / 2, b.y + m + 20), `한 변 ${n}`, { size: 15, color: C.red, opacity: s3 });
    if (s3 > 0.3) f.note(P(320, 418), `홀수 ${n}개의 합 = ${n} × ${n} = ${n * n}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 3. 삼각수와 묶음수열 ─────────────────────────────────────
const triangular = {
  id: "triangular-pairs",
  unit: "삼각수와 묶음수열",
  title: "삼각수는 왜 (1 + □) × □ ÷ 2일까",
  vary: "다른 삼각수로",
  params(seed) {
    const n = pick([5, 6, 4, 7], seed), d = Math.min(44, 300 / (n + 1), 250 / n);
    return { n, d, x0: 320 - (n * d) / 2, y0: 200 - ((n - 1) * d) / 2 };
  },
  scenes: [
    { say: "바둑돌을 첫째 줄에 1개, 둘째 줄에 2개처럼 한 줄에 하나씩 늘려 쌓은 삼각형이에요. 이 바둑돌의 수를 삼각수라고 해요.", line: (p) => `${p.n}번째 삼각수 = 1 + 2 + … + ${p.n}`, ms: 2600 },
    { say: "똑같은 삼각형을 하나 더 만들어 뒤집어서 오른쪽 빈자리에 붙여요.", line: "똑같은 삼각형을 뒤집어 붙인다", why: "뒤집어도 바둑돌 수는 그대로", ms: 2400 },
    { say: (p) => `줄마다 바둑돌이 ${p.n + 1}개, 줄은 ${p.n}개라서 직사각형이 됐어요.`, line: (p) => `삼각형 둘 = ${p.n + 1} × ${p.n}`, why: (p) => `줄마다 □개 + (${p.n + 1} − □)개 = ${p.n + 1}개`, ms: 2400 },
    { say: (p) => `삼각수는 그 반이에요. (1 + ${p.n}) × ${p.n} ÷ 2 = ${(p.n * (p.n + 1)) / 2}.`, line: (p) => `${p.n}번째 삼각수 = (1 + ${p.n}) × ${p.n} ÷ 2 = ${(p.n * (p.n + 1)) / 2}`, why: "똑같은 삼각형 둘 중 하나", ms: 2400 },
    { say: "1, 2, 2, 3, 3, 3처럼 묶은 수열은 줄마다 한 묶음이에요. 그래서 □번째 묶음이 끝나는 자리는 □번째 삼각수예요.", line: "□번째 묶음이 끝나는 자리 = □번째 삼각수", why: "줄 하나 = 묶음 하나, 쌓인 바둑돌 수 = 지나온 자리 수", ms: 2800 }
  ],
  draw(f, k, p) {
    const { n, d, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    const at = (c, r) => P(x0 + c * d, y0 + r * d);
    for (let r = 0; r < n; r += 1) {
      const a = stagger(s0, r, n), b = stagger(s1, r, n);
      for (let c = 0; c <= r; c += 1) {
        f.dot(at(c, r), { r: d * 0.3, fill: C.blue, opacity: a });
        if (s4 > 0) f.label(at(c, r), String(r + 1), { size: 13, color: C.paper, opacity: s4, halo: false });
      }
      for (let c = r + 1; c <= n; c += 1) f.dot(add(at(c, r), P((1 - b) * 60, 0)), { r: d * 0.3, fill: C.orange, opacity: b * (1 - 0.75 * Math.max(s3, s4)) });
      f.label(add(at(n, r), P(d * 0.55, 0)), `${((r + 1) * (r + 2)) / 2}번째`, { size: 13, color: C.blue, anchor: "start", opacity: s4 });
    }
    const m = d * 0.5;
    f.poly(rect(x0 - m, y0 - m, x0 + n * d + m, y0 + (n - 1) * d + m), { fill: "none", stroke: C.red, w: 3, opacity: s2 * (1 - s4) });
    f.label(P(x0 + (n * d) / 2, y0 - m - 18), `${n + 1}개씩`, { size: 15, color: C.red, opacity: s2 * (1 - s4) });
    f.label(P(x0 - m - 30, y0 + ((n - 1) * d) / 2), `${n}줄`, { size: 15, color: C.red, opacity: s2 * (1 - s4) });
    if (s3 > 0.3) f.note(P(320, 414), `(1 + ${n}) × ${n} ÷ 2 = ${(n * (n + 1)) / 2}`, { opacity: clamp(s3 * 1.6 - 0.4) * (1 - s4), color: C.blue });
    if (s4 > 0.3) f.note(P(320, 414), `1, 2, 2, 3, 3, 3, … 의 ${n}번째 묶음은 ${(n * (n + 1)) / 2}번째 자리에서 끝`, { opacity: clamp(s4 * 1.6 - 0.4), color: C.blue, size: 18 });
  }
};

// ── 4. 최단거리의 가짓수: 갈림길마다 더하기 ────────────────────
const binom = (a, b) => { let r = 1; for (let i = 1; i <= b; i += 1) r = (r * (a - b + i)) / i; return Math.round(r); };
const pathAdd = {
  id: "path-add",
  unit: "최단거리의 가짓수",
  title: "가장 짧은 길의 가짓수는 왜 왼쪽 수와 위 수를 더할까",
  vary: "다른 길로",
  params(seed) {
    const [c, r] = pick([[4, 3], [5, 3], [3, 3], [4, 2]], seed), g = Math.min(84, 400 / c, 250 / r);
    return { c, r, g, x0: 320 - (c * g) / 2, y0: 200 - (r * g) / 2 };
  },
  scenes: [
    { say: "ㄱ에서 ㄴ까지 길을 따라 갈 때, 오른쪽이나 아래로만 가면 가장 짧은 길이에요.", line: "가장 짧은 길 = 오른쪽과 아래로만", ms: 2200 },
    { say: "맨 위 줄과 맨 왼쪽 줄의 점은 꺾지 않고 곧게 가는 길 하나뿐이라 모두 1이에요.", line: "가장자리 점 = 1", why: "곧게 가는 길 하나뿐", ms: 2400 },
    { say: "안쪽 점에 닿기 바로 앞 한 걸음은 왼쪽 점에서 오거나 위 점에서 와요. 두 가지가 겹치지 않으니 두 점의 길 수를 더해요.", line: "한 점에 오는 길 = 왼쪽 점의 길 + 위 점의 길", why: "마지막 한 걸음은 오른쪽 아니면 아래 — 서로 겹치지 않는다", ms: 3000 },
    { say: "같은 방법으로 점마다 왼쪽 수와 위 수를 더해 적어 나가요.", line: "안쪽 점마다 왼쪽 수 + 위 수", ms: 3000 },
    { say: (p) => `ㄴ에 적힌 수가 가장 짧은 길의 가짓수예요. 이 길에서는 ${binom(p.c + p.r, p.r)}가지예요.`, line: (p) => `ㄱ에서 ㄴ까지 ${binom(p.c + p.r, p.r)}가지`, why: "ㄴ에 오는 모든 길을 빠짐없이, 겹치지 않게 셌다", ms: 2200 }
  ],
  draw(f, k, p) {
    const { c, r, g, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    const at = (i, j) => P(x0 + i * g, y0 + j * g);
    for (let j = 0; j <= r; j += 1) f.seg(at(0, j), at(c, j), { stroke: C.soft, w: 3, grow: s0 });
    for (let i = 0; i <= c; i += 1) f.seg(at(i, 0), at(i, r), { stroke: C.soft, w: 3, grow: s0 });
    const fi = 1, fj = 1;
    const inner = [];
    for (let sum = 2; sum <= c + r; sum += 1) for (let i = 1; i <= c; i += 1) { const j = sum - i; if (j >= 1 && j <= r && !(i === fi && j === fj)) inner.push([i, j]); }
    for (let i = 0; i <= c; i += 1) for (let j = 0; j <= r; j += 1) {
      const edge = i === 0 || j === 0;
      let show;
      if (edge) show = i === 0 && j === 0 ? s0 : stagger(s1, i + j - 1, c + r);
      else if (i === fi && j === fj) show = phase(k, 2, 0.55, 1);
      else show = stagger(s3, inner.findIndex(([a, b]) => a === i && b === j), inner.length);
      const end = i === c && j === r;
      f.dot(at(i, j), { r: end ? 7 : 5, fill: end && s4 > 0 ? C.red : C.ink, opacity: s0 });
      if (!(i === 0 && j === 0)) f.label(add(at(i, j), P(15, -15)), String(binom(i + j, i)), { size: 16, color: end ? C.red : i === fi && j === fj ? C.red : C.blue, opacity: show });
    }
    arrow(f, at(fi - 1, fj), at(fi, fj), { color: C.red, grow: phase(k, 2, 0, 0.4), opacity: s2 * (1 - s3) });
    arrow(f, at(fi, fj - 1), at(fi, fj), { color: C.red, grow: phase(k, 2, 0.15, 0.55), opacity: s2 * (1 - s3) });
    f.label(add(at(0, 0), P(-24, -4)), "ㄱ", { size: 18, opacity: s0 }).label(add(at(c, r), P(22, 20)), "ㄴ", { size: 18, opacity: s0 });
    if (s4 > 0.3) f.note(P(320, 414), `ㄱ에서 ㄴ까지 가장 짧은 길 ${binom(c + r, r)}가지`, { opacity: clamp(s4 * 1.6 - 0.4), color: C.red });
  }
};

export const PROOFS = [gauss, oddSquares, triangular, pathAdd];
