// 2과정 A1(양팔저울과 규칙찾기) 그림 논증 — 원장 2026-12-02 「다 진행해」.
// 양팔저울과 바꾸어 넣기 · 가로수 심기(간격 수와 나무 수). 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { phase } from "../proof-board.js";
import { C, P, pick, stagger, scale, item, tree, COLORS, clamp } from "./alg-kit.js?v=20261202a";

const many = (n, w) => `${w} ${n}개`;

// ── 1. 양팔저울과 바꾸어 넣기 ─────────────────────────────────
const balanceSwap = {
  id: "balance-swap",
  unit: "양팔저울과 바꾸어 넣기",
  title: "저울 위의 물건을 같은 무게로 바꾸어 넣어도 왜 평형일까",
  vary: "다른 저울로",
  params(seed) { return pick([{ a: 2, b: 1 }, { a: 3, b: 1 }, { a: 2, b: 2 }, { a: 3, b: 2 }], seed); },
  scenes: [
    { say: (p) => `저울 ㉠은 동그라미 ${p.a}개와 세모 하나가 평형이에요. 평형인 저울은 양쪽 무게가 같다는 식과 같아요.`, line: (p) => `㉠ ${many(p.a, "○")} = △`, why: "평형이면 양쪽 무게가 같다", ms: 2400 },
    { say: (p) => `저울 ㉡은 세모 하나와 동그라미 ${p.b}개가 네모 하나와 평형이에요. 네모는 동그라미 몇 개의 무게일까요?`, line: (p) => `㉡ △ + ${many(p.b, "○")} = □`, ms: 2400 },
    { say: (p) => `저울 ㉡의 세모를 내리고 그 자리에 동그라미 ${p.a}개를 올려요. 세모와 동그라미 ${p.a}개는 무게가 같으니 저울은 그대로 평형이에요.`, line: (p) => `${many(p.a + p.b, "○")} = □`, why: (p) => `△ 자리에 같은 무게(${many(p.a, "○")})를 넣었다 — 저울 ㉠`, ms: 3200 },
    { say: (p) => `그래서 네모 하나는 동그라미 ${p.a + p.b}개의 무게예요. 모르는 것을 아는 것으로 바꾸어 넣으면 한 가지로만 셀 수 있어요.`, line: (p) => `□ = ${many(p.a + p.b, "○")}`, why: "물어보는 모양(○)으로 모두 바꾸어 센다", ms: 2400 }
  ],
  draw(f, k, p) {
    const { a, b } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const top = scale(f, 320, 62, { opacity: s0 });
    if (top) {
      for (let j = 0; j < a; j += 1) item(f, "o", top(0, j, a), { opacity: stagger(s0, j, a + 1) });
      item(f, "t", top(1, 0, 1), { opacity: stagger(s0, a, a + 1) });
      f.label(P(92, 62), "㉠", { size: 20, opacity: s0 });
    }
    const bot = scale(f, 320, 238, { opacity: s1 });
    if (bot) {
      const out = phase(k, 2, 0, 0.45), inn = phase(k, 2, 0.4, 1), n2 = a + b;
      // 처음엔 △ + ○ b개, 바꾼 뒤엔 ○ (a + b)개 — 같은 접시에서 자리를 다시 고른다
      item(f, "t", bot(0, 0, 1 + b), { opacity: s1 * (1 - out) });
      for (let j = 0; j < b; j += 1) {
        const from = bot(0, j + 1, 1 + b), to = bot(0, a + j, n2), t = inn;
        item(f, "o", P(from.x + (to.x - from.x) * t, from.y), { opacity: stagger(s1, j, b + 1) });
      }
      for (let j = 0; j < a; j += 1) item(f, "o", bot(0, j, n2), { opacity: stagger(inn, j, a) });
      item(f, "s", bot(1, 0, 1), { opacity: stagger(s1, b, b + 1) });
      f.label(P(92, 238), "㉡", { size: 20, opacity: s1 });
      if (out > 0 && out < 1) f.label(P(220, 196), "△ = " + many(a, "○"), { size: 15, color: C.red, opacity: Math.sin(out * Math.PI) });
    }
    if (s3 > 0.3) f.note(P(320, 414), `□ = ${many(a + b, "○")}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

// ── 2. 가로수 심기: 간격 수와 나무 수 ───────────────────────────
const treeGaps = {
  id: "tree-gaps",
  unit: "가로수 심기",
  title: "길 처음과 끝에 나무를 심으면 왜 간격 수보다 한 그루가 많을까",
  vary: "다른 길로",
  params(seed) {
    const s = pick([{ n: 6, d: 5 }, { n: 5, d: 4 }, { n: 4, d: 6 }, { n: 7, d: 3 }], seed);
    return { ...s, L: s.n * s.d, x0: 90, x1: 550, y: 128, cx: 320, cy: 306, R: 78 };
  },
  scenes: [
    { say: (p) => `곧은 길 ${p.L}미터에 ${p.d}미터 간격으로 처음부터 끝까지 나무를 심어요. 간격은 ${p.L} ÷ ${p.d} = ${p.n}개예요.`, line: (p) => `간격 수 = ${p.L} ÷ ${p.d} = ${p.n}`, ms: 2400 },
    { say: "간격마다 왼쪽 끝 나무 하나를 짝 지어 같은 색으로 칠해요.", line: "간격 하나 ↔ 나무 하나", why: "간격마다 왼쪽 끝에 나무가 하나씩", ms: 2800 },
    { say: (p) => `짝을 다 지으면 길 끝의 나무 한 그루가 남아요. 그래서 나무는 간격 수보다 하나 많은 ${p.n + 1}그루예요.`, line: (p) => `곧은 길: 나무 = 간격 수 + 1 = ${p.n + 1}그루`, why: "길 끝 나무는 짝이 될 간격이 없다", ms: 2400 },
    { say: (p) => `둥근 연못 둘레라면 마지막 간격의 끝이 처음 나무로 돌아와요. 남는 나무가 없으니 나무는 간격 수와 같은 ${p.n}그루예요.`, line: (p) => `닫힌 길: 나무 = 간격 수 = ${p.n}그루`, why: "끝 나무가 곧 첫 나무 — 같은 나무를 두 번 세지 않는다", ms: 3000 }
  ],
  draw(f, k, p) {
    const { n, d, L, x0, x1, y, cx, cy, R } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const X = (i) => x0 + ((x1 - x0) * i) / n;
    f.seg(P(x0, y), P(x1, y), { stroke: C.soft, w: 7, grow: s0 });
    for (let i = 0; i <= n; i += 1) f.seg(P(X(i), y - 6), P(X(i), y + 6), { stroke: C.ink, w: 2, opacity: stagger(s0, i, n + 1) });
    f.label(P((x0 + x1) / 2, y + 40), `${L}m`, { size: 17, opacity: s0 * (1 - s1) });
    f.label(P((X(0) + X(1)) / 2, y + 24), `${d}m`, { size: 15, color: C.blue, opacity: s0 });
    for (let i = 0; i < n; i += 1) {
      const t = stagger(s1, i, n), col = COLORS[i % 2 ? 1 : 0];
      f.seg(P(X(i) + 4, y + 14), P(X(i + 1) - 4, y + 14), { stroke: col, w: 5, opacity: t });
      tree(f, P(X(i), y - 8), { opacity: Math.max(stagger(s0, i, n + 1) * 0.35, t), color: t > 0 ? col : C.green });
    }
    tree(f, P(X(n), y - 8), { opacity: Math.max(s0 * 0.35, s2), color: s2 > 0 ? C.red : C.green });
    f.label(P(X(n), y - 56), "남는 1그루", { size: 15, color: C.red, opacity: s2 });
    // 둥근 연못
    if (s3 > 0) {
      f.circle(P(cx, cy), R - 22, { fill: C.blueSoft, stroke: C.blue, w: 2, opacity: s3 });
      for (let i = 0; i < n; i += 1) {
        const a0 = 90 - (360 * i) / n, a1 = 90 - (360 * (i + 1)) / n, t = stagger(s3, i, n), col = COLORS[i % 2 ? 1 : 0];
        f.arcPath(P(cx, cy), R, a0 - 4, a1 + 4, { stroke: col, w: 5, draw: t, opacity: t });
        const q = P(cx + R * Math.cos((a0 * Math.PI) / 180), cy - R * Math.sin((a0 * Math.PI) / 180));
        tree(f, P(q.x, q.y + 10), { opacity: t, color: col });
      }
    }
    if (s3 > 0.6) f.label(P(cx + R + 70, cy), `나무 ${n}그루`, { size: 16, color: C.red, opacity: clamp(s3 * 2.5 - 1.5) });
  }
};

export const PROOFS = [balanceSwap, treeGaps];
