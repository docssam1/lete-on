// 2과정 A4(마방진, 복면산과 비) 그림 논증 — 원장 2026-12-02 「다 진행해」.
// 마방진: 한 줄의 합은 왜 모든 수의 합 ÷ 3일까. 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { phase } from "../proof-board.js";
import { C, P, pick, stagger, rect, COLORS, SOFTS, clamp } from "./alg-kit.js?v=20261202a";

const BASE = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
// 돌리기·뒤집기로 다른 배치(마방진은 그대로 마방진)
const turn = (g) => g[0].map((_, c) => g.map((row) => row[c]).reverse());
const magic = {
  id: "magic-line",
  unit: "마방진",
  title: "마방진 한 줄의 합은 왜 모든 수의 합 ÷ 3일까",
  vary: "다른 마방진으로",
  params(seed) {
    const { s, d, t } = pick([{ s: 1, d: 1, t: 0 }, { s: 2, d: 2, t: 1 }, { s: 3, d: 1, t: 2 }, { s: 1, d: 3, t: 3 }], seed);
    let g = BASE; for (let i = 0; i < t; i += 1) g = turn(g);
    const grid = g.map((row) => row.map((m) => s + d * (m - 1)));
    const total = grid.flat().reduce((x, y) => x + y, 0);
    return { grid, total, line: total / 3, cs: 76, x0: 320 - 114 - 40, y0: 74 };
  },
  scenes: [
    { say: "가로, 세로, 대각선으로 세 수를 더한 합이 모두 같은 마방진이에요. 이 같은 합을 한 줄의 합이라고 해요.", line: "가로·세로·대각선의 합이 모두 같다(한 줄의 합)", ms: 2400 },
    { say: "가로 세 줄을 색으로 나누어 봐요. 아홉 칸이 빠짐없이, 한 번씩만 들어가요.", line: "가로 세 줄 = 모든 칸을 한 번씩", why: "가로줄끼리는 겹치는 칸이 없다", ms: 2600 },
    { say: "그래서 가로 세 줄의 합을 모두 더하면 마방진의 모든 수를 더한 것과 같아요.", line: "한 줄의 합 × 3 = 모든 수의 합", why: "세 줄의 합이 모두 한 줄의 합과 같다", ms: 2400 },
    { say: (p) => `모든 수의 합이 ${p.total}이니 한 줄의 합은 ${p.total} ÷ 3 = ${p.line}이에요. 세로줄로 나누어도 같은 결과예요.`, line: (p) => `한 줄의 합 = ${p.total} ÷ 3 = ${p.line}`, why: "모든 수의 합을 줄 수 3으로 나눈다", ms: 2600 }
  ],
  draw(f, k, p) {
    const { grid, total, line, cs, x0, y0 } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    for (let r = 0; r < 3; r += 1) {
      const t = stagger(s1, r, 3);
      f.poly(rect(x0, y0 + r * cs, x0 + 3 * cs, y0 + (r + 1) * cs), { fill: SOFTS[r], stroke: "none", opacity: t });
      for (let c = 0; c < 3; c += 1) {
        f.poly(rect(x0 + c * cs, y0 + r * cs, x0 + (c + 1) * cs, y0 + (r + 1) * cs), { fill: "none", stroke: C.ink, w: 2.2, opacity: s0 });
        f.label(P(x0 + c * cs + cs / 2, y0 + r * cs + cs / 2), String(grid[r][c]), { size: 24, opacity: stagger(s0, r * 3 + c, 9) });
      }
      f.label(P(x0 + 3 * cs + 18, y0 + r * cs + cs / 2), `→ ${s3 > 0.4 ? line : "?"}`, { size: 18, color: COLORS[r], anchor: "start", opacity: t });
    }
    f.label(P(x0 + 3 * cs + 120, y0 + 1.5 * cs), s3 > 0.4 ? `${line} × 3 = ${total}` : "? × 3", { size: 18, color: C.red, anchor: "start", opacity: s2 });
    f.label(P(x0 + 1.5 * cs, y0 + 3 * cs + 30), `모든 수의 합 = ${grid.flat().join(" + ")} = ${total}`, { size: 15, opacity: s2 });
    if (s3 > 0.3) f.note(P(320, 414), `한 줄의 합 = ${total} ÷ 3 = ${line}`, { opacity: clamp(s3 * 1.6 - 0.4), color: C.red });
  }
};

export const PROOFS = [magic];
