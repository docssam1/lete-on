// 2과정 A2(복제수와 님게임) 그림 논증 — 원장 2026-12-02 「다 진행해」.
// 달력과 요일: 왜 7로 나눈 나머지만큼만 요일을 옮길까. 사각수(홀수의 합)는 A3 논증(a3/odd-squares)을 함께 쓴다.
// 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { phase } from "../proof-board.js";
import { C, P, pick, stagger, arrow, rect, clamp } from "./alg-kit.js?v=20261202a";

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];
const calendar = {
  id: "calendar-sevens",
  unit: "달력과 요일",
  title: "며칠 뒤의 요일은 왜 7로 나눈 나머지로 알 수 있을까",
  vary: "다른 달로",
  params(seed) {
    const s = pick([{ first: 2, a: 3, N: 16 }, { first: 5, a: 8, N: 15 }, { first: 0, a: 2, N: 18 }, { first: 3, a: 1, N: 24 }], seed);
    const q = Math.floor(s.N / 7), r = s.N % 7, cw = 64, ch = 46, x0 = 320 - (7 * cw) / 2, y0 = 74;
    const pos = (d) => { const i = s.first + d - 1; return { col: i % 7, row: Math.floor(i / 7) }; };
    return { ...s, q, r, cw, ch, x0, y0, pos, rows: Math.ceil((s.first + 31) / 7) };
  },
  scenes: [
    { say: "달력은 한 줄에 7일씩 놓여요. 한 줄의 끝 다음 날은 다음 줄 맨 앞이에요.", line: "달력 한 줄 = 7일", ms: 2400 },
    { say: (p) => `${p.a}일과 같은 세로 줄을 따라 내려가 봐요. 한 칸 내려갈 때마다 꼭 7일 뒤이고, 요일은 그대로예요.`, line: "같은 요일의 날짜는 7씩 차이", why: "한 줄 7일을 다 지나야 같은 요일이 다시 온다", ms: 2600 },
    { say: (p) => `${p.a}일에서 ${p.N}일 뒤를 찾아요. ${p.N}을 7로 나누면 몫이 ${p.q}, 나머지가 ${p.r}예요. 7일 묶음 ${p.q}개는 같은 요일로 ${p.q}줄 내려가고, 나머지 ${p.r}일만 옆으로 가요.`, line: (p) => `${p.N}일 뒤 = ${p.q}줄 아래 + ${p.r}칸 옆`, why: (p) => `${p.N} ÷ 7 = ${p.q} … ${p.r}`, ms: 3400 },
    { say: (p) => `그래서 요일은 나머지 ${p.r}만큼만 옮겨요. ${p.a}일이 ${DAYS[p.pos(p.a).col]}요일이면 ${p.a + p.N}일은 ${DAYS[p.pos(p.a + p.N).col]}요일이에요.`, line: (p) => `요일은 나머지 ${p.r}만큼만 옮긴다`, why: "7일 묶음은 요일을 바꾸지 않는다", ms: 2400 }
  ],
  draw(f, k, p) {
    const { a, N, q, r, cw, ch, x0, y0, pos, rows } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const cell = (d) => { const { col, row } = pos(d); return { x: x0 + col * cw, y: y0 + row * ch }; };
    const center = (d) => { const c = cell(d); return P(c.x + cw / 2, c.y + ch / 2); };
    DAYS.forEach((w, i) => f.label(P(x0 + i * cw + cw / 2, y0 - 18), w, { size: 16, color: i === 0 ? C.red : i === 6 ? C.blue : C.ink, opacity: s0 }));
    for (let j = 0; j <= rows; j += 1) f.seg(P(x0, y0 + j * ch), P(x0 + 7 * cw, y0 + j * ch), { stroke: C.line, w: 1.6, opacity: s0 });
    for (let i = 0; i <= 7; i += 1) f.seg(P(x0 + i * cw, y0), P(x0 + i * cw, y0 + rows * ch), { stroke: C.line, w: 1.6, opacity: s0 });
    // 같은 요일 줄
    const col = pos(a).col;
    for (let d = a - 7 * Math.floor((a - 1) / 7); d <= 31; d += 7) {
      const c = cell(d);
      f.poly(rect(c.x + 2, c.y + 2, c.x + cw - 2, c.y + ch - 2), { fill: C.blueSoft, stroke: "none", opacity: s1 * (1 - 0.6 * s2) });
    }
    for (let d = 1; d <= 31; d += 1) f.label(center(d), String(d), { size: 14, color: pos(d).col === col && s1 > 0.5 ? C.blue : C.ink, opacity: stagger(s0, d - 1, 31, 0.5) });
    // a일 → q줄 아래 → r칸 옆
    const A = center(a), D = center(a + 7 * q), E = center(a + N);
    f.circle(A, 17, { stroke: C.red, w: 2.6, opacity: s2 });
    arrow(f, P(A.x - 22, A.y), P(D.x - 22, D.y), { color: C.blue, grow: phase(k, 2, 0, 0.5), opacity: s2 });
    for (let m = 1; m <= q; m += 1) f.label(P(A.x + 22, A.y + (m - 0.5) * ch), "+7", { size: 13, color: C.blue, anchor: "start", opacity: phase(k, 2, 0.3, 0.6) });
    if (r > 0) arrow(f, P(D.x, D.y + 23), P(E.x, E.y + 23), { color: C.red, grow: phase(k, 2, 0.5, 0.9), opacity: s2 });
    if (r > 0) f.label(P(E.x + 22, E.y + 23), `+${r}칸`, { size: 14, color: C.red, anchor: "start", opacity: phase(k, 2, 0.7, 1) });
    f.circle(E, 17, { stroke: C.red, w: 3, opacity: s3 });
    if (s3 > 0.3) f.note(P(320, 418), `${a}일 ${DAYS[pos(a).col]}요일 → ${N}일 뒤 ${a + N}일 ${DAYS[pos(a + N).col]}요일`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red, size: 18 });
  }
};

export const PROOFS = [calendar];
