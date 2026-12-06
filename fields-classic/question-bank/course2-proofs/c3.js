// 3과정(N20) 기하 그림 논증 — 2과정 다섯 권에 없는 3과정 성질의 「왜 그럴까」(DESIGN-COURSE3.md 남은 일).
// 반원에 대한 원주각(G2) · 원에 내접하는 사각형(G2) · 사다리꼴 대각선이 만드는 두 삼각형(G4 넓이분할) · 피타고라스의 정리(G3).
// 장면마다 주장 + 까닭을 쌓고, 「다른 …으로」로 다른 모양에서도 같은 논증이 통함을 본다. 그림 도구는 proof-board.js.
// 설명은 새로 쓴 것이다(교재 문장이 아니다).
import { C, P, add, sub, mul, lerp, mid, dirDeg, polar, clamp, phase } from "../proof-board.js";
import { dimArc } from "../length-dim.js?v=20261124h";

const pick = (list, seed) => list[seed % list.length];
const norm = (d) => ((d % 360) + 360) % 360;
// 꼭짓점 v에서 p1, p2 쪽 두 변 사이의 작은 쪽 각
function arcSpec(v, p1, p2) {
  const a1 = dirDeg(v, p1), a2 = dirDeg(v, p2);
  let span = norm(a2 - a1), start = a1;
  if (span > 180) { start = a2; span = 360 - span; }
  return { start, span };
}
const HAND = "'FC Hand','Nanum Pen Script',cursive";
// 길이 = 바깥 곡선 점선 + 끊은 자리 손글씨(스킬 gfield-textbook-design 4-3, 2과정 권과 같은 꼴)
function dimLen(f, a, b, text, { away, off = 16, size = 16, color = C.ink, opacity = 1 } = {}) {
  if (opacity <= 0) return f;
  const l = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l, m = mid(a, b);
  const sg = (m.x - away.x) * nx + (m.y - away.y) * ny >= 0 ? 1 : -1;
  const svg = dimArc(a.x, a.y, b.x, b.y, sg * off, text, { size: size * 1.3, font: HAND, ink: color, color, width: 1.5, dash: "5 4", gap: 3 })
    .replace("<text ", `<text stroke="${C.paper}" stroke-width="5" paint-order="stroke" `);
  return f.raw(`<g class="pf-dim"${opacity < 1 ? ` opacity="${Math.round(opacity * 100) / 100}"` : ""}>${svg}</g>`);
}
const bottomNote = (f, text, o = {}) => f.note(P(320, 414), text, o);

// ── 1. 반원에 대한 원주각은 왜 직각일까 ─────────────────────────
const thales = {
  id: "thales-semicircle",
  unit: "G1 · 탈레스의 반원",
  title: "지름을 바라보는 원주각은 왜 90°일까",
  vary: "다른 자리로",
  params(seed) {
    const t = pick([118, 62, 140, 90, 40, 160], seed), O = P(320, 236), R = 150;
    return { t, O, R, A: polar(O, R, 180), B: polar(O, R, 0), Cc: polar(O, R, t) };
  },
  scenes: [
    { say: "선분 ㄱㄴ은 원의 지름이고 ㄷ은 원 위의 점이에요. ㄷ에서 지름의 두 끝을 바라보는 각 ㄱㄷㄴ은 몇 도일까요?", line: "ㄱㄴ은 지름, ㄷ은 원 위의 점", ms: 2200 },
    { say: "중심 ㅇ에서 ㄷ까지 반지름을 그어요. ㅇㄱ, ㅇㄴ, ㅇㄷ은 모두 반지름이라 길이가 같아요.", line: "ㅇㄱ = ㅇㄴ = ㅇㄷ", why: "모두 같은 원의 반지름", ms: 2400 },
    { say: "삼각형 ㅇㄱㄷ은 두 변이 같은 이등변삼각형이에요. 그래서 ㄱ의 각과 ㄷ 쪽의 각이 같아요. 둘 다 ㉠이라 해요.", line: "각 ㅇㄱㄷ = 각 ㅇㄷㄱ = ㉠", why: "이등변삼각형의 두 밑각은 같다", ms: 2600 },
    { say: "삼각형 ㅇㄴㄷ도 이등변삼각형이에요. ㄴ의 각과 ㄷ 쪽의 다른 각이 같아요. 둘 다 ㉡이에요.", line: "각 ㅇㄴㄷ = 각 ㅇㄷㄴ = ㉡", why: "ㅇㄴ = ㅇㄷ(반지름) — 같은 까닭", ms: 2600 },
    { say: "큰 삼각형 ㄱㄴㄷ의 세 각은 ㉠, ㉡, 그리고 ㄷ의 ㉠ + ㉡이에요. 세 각을 더하면 180°이니 (㉠ + ㉡) × 2 = 180°예요.", line: "㉠ + ㉡ = 90°", why: "삼각형 ㄱㄴㄷ의 세 각의 합 = ㉠ + ㉡ + (㉠ + ㉡) = 180°", ms: 2800 },
    { say: "ㄷ의 각은 ㉠ + ㉡이므로 꼭 90°예요. 「다른 자리로」를 눌러 ㄷ을 옮겨 봐도 언제나 직각이에요.", line: "각 ㄱㄷㄴ = 90°", why: "각 ㄱㄷㄴ = ㉠ + ㉡", ms: 2000 }
  ],
  draw(f, k, p) {
    const { O, R, A, B, Cc } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4), s5 = phase(k, 5);
    f.poly([O, A, Cc], { fill: C.greenSoft, stroke: "none", opacity: s2 * (1 - s4) });
    f.poly([O, B, Cc], { fill: C.purpleSoft, stroke: "none", opacity: s3 * (1 - s4) });
    f.poly([A, B, Cc], { fill: C.orangeSoft, stroke: "none", opacity: s4 * (1 - 0.5 * s5) });
    f.circle(O, R, { draw: s0, w: 2.2 });
    f.seg(A, B, { grow: s0, w: 2.4 }).seg(A, Cc, { grow: s0 }).seg(B, Cc, { grow: s0 });
    f.seg(O, Cc, { stroke: C.orange, w: 2.2, dash: "7 6", grow: s1, opacity: s1 });
    f.ticks(O, A, { opacity: s1 }).ticks(O, B, { opacity: s1 }).ticks(O, Cc, { opacity: s1 });
    const wa = arcSpec(A, O, Cc), wc1 = arcSpec(Cc, A, O), wb = arcSpec(B, O, Cc), wc2 = arcSpec(Cc, O, B);
    f.wedge(A, wa.start, wa.span, { r: 34, color: C.green, opacity: s2, label: "㉠", labelR: 54 });
    f.wedge(Cc, wc1.start, wc1.span, { r: 34, color: C.green, opacity: s2 * (1 - s5), label: "㉠", labelR: 54 });
    f.wedge(B, wb.start, wb.span, { r: 34, color: C.purple, opacity: s3, label: "㉡", labelR: 54 });
    f.wedge(Cc, wc2.start, wc2.span, { r: 34, color: C.purple, opacity: s3 * (1 - s5), label: "㉡", labelR: 54 });
    f.right(Cc, A, B, { size: 18, color: C.red, opacity: s5 });
    f.dot(O, { opacity: s0 }).label(add(O, P(0, 20)), "ㅇ", { opacity: s0 });
    f.dot(A, { opacity: s0 }).label(add(A, P(-20, 0)), "ㄱ", { opacity: s0 });
    f.dot(B, { opacity: s0 }).label(add(B, P(20, 0)), "ㄴ", { opacity: s0 });
    f.dot(Cc, { opacity: s0 }).label(polar(O, R + 22, p.t), "ㄷ", { opacity: s0 });
    if (s5 > 0.4) bottomNote(f, "지름을 바라보는 원주각 = 90°", { opacity: clamp(s5 * 2 - 0.8), color: C.red });
  }
};

// ── 2. 원에 내접하는 사각형의 마주 보는 각 ─────────────────────
const cyclicQuad = {
  id: "cyclic-quadrilateral",
  unit: "G1 · 탈레스의 반원",
  title: "원에 내접하는 사각형의 마주 보는 두 각은 왜 합이 180°일까",
  vary: "다른 사각형으로",
  params(seed) {
    const s = pick([[205, 290, 30, 120], [190, 300, 350, 96], [215, 275, 30, 131], [180, 255, 330, 81]], seed);   // 중심각이 짝수가 되게(원주각이 자연수)
    const O = P(320, 222), R = 152, [A, B, Cc, D] = s.map((d) => polar(O, R, d));
    const aCen = norm(s[3] - s[1]), cCen = 360 - aCen;   // ㄴ에서 ㄹ까지(ㄷ 쪽) 중심각, ㄹ에서 ㄴ까지(ㄱ 쪽)
    return { s, O, R, A, B, Cc, D, aCen, cCen };
  },
  scenes: [
    { say: "네 꼭짓점이 모두 원 위에 있는 사각형 ㄱㄴㄷㄹ이에요. 마주 보는 두 각 ㄱ과 ㄷ은 어떤 사이일까요?", line: "사각형 ㄱㄴㄷㄹ의 네 꼭짓점이 원 위에 있다", ms: 2200 },
    { say: "중심 ㅇ에서 ㄴ과 ㄹ로 반지름을 그어요. 중심을 한 바퀴 도는 각이 ㉠과 ㉡ 둘로 나뉘어요.", line: "㉠ + ㉡ = 360°", why: "중심 ㅇ을 한 바퀴 도는 각", ms: 2400 },
    { say: "각 ㄱ은 호 ㄴㄷㄹ을 바라보는 원주각이에요. 같은 호를 중심에서 본 각이 ㉠이니 각 ㄱ은 그 반이에요.", line: "각 ㄱ = ㉠ ÷ 2", why: "원주각은 같은 호를 바라보는 중심각의 반(2과정 G5에서 보임)", ms: 2800 },
    { say: "각 ㄷ은 반대쪽 호 ㄹㄱㄴ을 바라봐요. 그 호의 중심각은 ㉡이니 각 ㄷ은 ㉡의 반이에요.", line: "각 ㄷ = ㉡ ÷ 2", why: "같은 까닭 — 원주각은 중심각의 반", ms: 2600 },
    { say: (p) => `더하면 (㉠ + ㉡) ÷ 2 = 360° ÷ 2 = 180°예요. 이 그림에서는 ${p.aCen / 2}° + ${p.cCen / 2}° = 180°. 「다른 사각형으로」 바꿔 봐도 같아요.`, line: "각 ㄱ + 각 ㄷ = 180°", why: "(㉠ + ㉡) ÷ 2 = 360° ÷ 2", ms: 2600 }
  ],
  draw(f, k, p) {
    const { O, R, A, B, Cc, D, s, aCen, cCen } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    f.circle(O, R, { draw: s0, w: 2.2 });
    f.poly([A, B, Cc, D], { draw: s0, w: 2.4, fill: "none" });
    f.seg(O, B, { stroke: C.orange, w: 2, dash: "7 6", grow: s1, opacity: s1 }).seg(O, D, { stroke: C.orange, w: 2, dash: "7 6", grow: s1, opacity: s1 });
    f.wedge(O, s[1], aCen, { r: 30, color: C.blue, fillOpacity: 0.22, opacity: s1 * (1 - 0.5 * s3), label: "㉠", labelR: 48 });
    f.wedge(O, s[3], cCen, { r: 22, color: C.purple, fillOpacity: 0.18, opacity: s1 * (1 - 0.5 * s2), label: "㉡", labelR: 40 });
    const wa = arcSpec(A, B, D), wc = arcSpec(Cc, D, B);
    f.wedge(A, wa.start, wa.span, { r: 34, color: C.blue, opacity: s2, label: s4 > 0.5 ? `${aCen / 2}°` : "㉠÷2", labelR: 62, size: 15 });
    f.wedge(Cc, wc.start, wc.span, { r: 34, color: C.purple, opacity: s3, label: s4 > 0.5 ? `${cCen / 2}°` : "㉡÷2", labelR: 62, size: 15 });
    f.dot(O, { opacity: s0 }).label(add(O, P(14, 16)), "ㅇ", { opacity: s0 });
    [[A, "ㄱ", s[0]], [B, "ㄴ", s[1]], [Cc, "ㄷ", s[2]], [D, "ㄹ", s[3]]].forEach(([q, t, d]) => f.dot(q, { opacity: s0 }).label(polar(O, R + 22, d), t, { opacity: s0 }));
    if (s4 > 0.4) bottomNote(f, "마주 보는 두 각의 합 = 180°", { opacity: clamp(s4 * 2 - 0.8), color: C.red });
  }
};

// ── 3. 사다리꼴의 대각선이 만드는 두 삼각형 ───────────────────
const trapezoidDiag = {
  id: "trapezoid-diagonals",
  unit: "G1 · 사다리꼴의 넓이",
  title: "사다리꼴의 대각선이 만드는 양옆 두 삼각형은 왜 넓이가 같을까",
  vary: "다른 사다리꼴로",
  params(seed) {
    const s = pick([{ top: 150, off: 70, bot: 330, h: 200 }, { top: 90, off: 150, bot: 360, h: 190 }, { top: 210, off: 30, bot: 300, h: 180 }, { top: 120, off: 40, bot: 380, h: 210 }], seed);
    const x0 = 320 - s.bot / 2, B = P(x0, 330), Cc = P(x0 + s.bot, 330), A = P(x0 + s.off, 330 - s.h), D = P(x0 + s.off + s.top, 330 - s.h);
    // 대각선 ㄱㄷ과 ㄴㄹ의 만나는 점
    const t = s.bot / (s.top + s.bot), M = lerp(A, Cc, s.top / (s.top + s.bot));
    return { ...s, A, B, Cc, D, M, t };
  },
  scenes: [
    { say: "윗변 ㄱㄹ과 아랫변 ㄴㄷ이 나란한 사다리꼴 ㄱㄴㄷㄹ이에요.", line: "ㄱㄹ ∥ ㄴㄷ", why: "사다리꼴", ms: 2000 },
    { say: "두 대각선 ㄱㄷ과 ㄴㄹ을 긋고, 만나는 점을 ㅁ이라 해요. 양옆의 두 삼각형 ㄱㄴㅁ과 ㄹㄷㅁ의 넓이를 견주어 봐요.", line: "대각선이 ㅁ에서 만난다", ms: 2400 },
    { say: "삼각형 ㄱㄴㄷ은 밑변이 ㄴㄷ이고, 높이는 ㄱ에서 아랫변까지의 거리예요.", line: "삼각형 ㄱㄴㄷ = ㄴㄷ × 높이 ÷ 2", ms: 2400 },
    { say: "삼각형 ㄹㄴㄷ도 밑변이 ㄴㄷ이에요. ㄱ과 ㄹ은 아랫변과 나란한 윗변 위에 있으니 높이가 같아요.", line: "삼각형 ㄹㄴㄷ = 삼각형 ㄱㄴㄷ", why: "밑변이 같고, 나란한 두 선 사이의 거리는 어디서나 같다", ms: 2800 },
    { say: "두 삼각형에서 똑같이 아래 삼각형 ㅁㄴㄷ을 빼면 양옆에 남는 두 삼각형도 넓이가 같아요. 「다른 사다리꼴로」 바꿔 봐도 같아요.", line: "삼각형 ㄱㄴㅁ = 삼각형 ㄹㄷㅁ", why: "같은 넓이에서 같은 삼각형 ㅁㄴㄷ을 뺐다", ms: 2800 }
  ],
  draw(f, k, p) {
    const { A, B, Cc, D, M } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    const footA = P(A.x, B.y), footD = P(D.x, B.y);
    f.poly([A, B, Cc], { fill: C.greenSoft, stroke: "none", opacity: s2 * (1 - s4) });
    f.poly([D, B, Cc], { fill: C.purpleSoft, stroke: "none", opacity: s3 * (1 - s4) * 0.9 });
    f.poly([M, B, Cc], { fill: C.paper, stroke: "none", opacity: s4 });
    f.poly([A, B, M], { fill: C.greenSoft, stroke: "none", opacity: s4 });
    f.poly([D, Cc, M], { fill: C.purpleSoft, stroke: "none", opacity: s4 });
    f.poly([A, B, Cc, D], { draw: s0, w: 2.4, fill: "none" });
    f.seg(A, Cc, { grow: s1, w: 2 }).seg(B, D, { grow: s1, w: 2 });
    f.seg(A, footA, { stroke: C.green, w: 2, dash: "6 5", grow: s2, opacity: s2 * (1 - s4) }).right(footA, A, Cc, { opacity: s2 * (1 - s4), size: 12 });
    f.seg(D, footD, { stroke: C.purple, w: 2, dash: "6 5", grow: s3, opacity: s3 * (1 - s4) }).right(footD, D, B, { opacity: s3 * (1 - s4), size: 12 });
    [[A, "ㄱ", P(-16, -10)], [B, "ㄴ", P(-16, 12)], [Cc, "ㄷ", P(16, 12)], [D, "ㄹ", P(16, -10)]].forEach(([q, t, d]) => f.dot(q, { opacity: s0 }).label(add(q, d), t, { opacity: s0 }));
    f.dot(M, { opacity: s1 }).label(add(M, P(0, 22)), "ㅁ", { opacity: s1 });
    if (s4 > 0.4) bottomNote(f, "양옆 두 삼각형의 넓이가 같다", { opacity: clamp(s4 * 2 - 0.8), color: C.red });
  }
};

// ── 4. 피타고라스의 정리 — 네 삼각형 다시 놓기 ────────────────
const pythagoras = {
  id: "pythagoras-rearrange",
  unit: "G2 · 히포크라테스의 초승달",
  title: "피타고라스의 정리는 왜 맞을까",
  vary: "다른 직각삼각형으로",
  params(seed) {
    const [a, b] = pick([[96, 160], [70, 186], [120, 136], [84, 172]], seed), s = a + b, X = 340 - s / 2, Y = 200 - s / 2 + 6;
    const at = (x, y) => P(X + x, Y + y);
    // 처음 배치: 큰 정사각형 네 귀퉁이의 직각삼각형, 가운데에 기울어진 정사각형(한 변 c)
    const T = [[[0, 0], [a, 0], [0, b]], [[a, 0], [s, 0], [s, a]], [[s, a], [s, s], [b, s]], [[b, s], [0, s], [0, b]]];
    // 다시 놓기: 모두 평행이동만 — 왼쪽 위 a×a, 오른쪽 아래 b×b 정사각형이 빈다
    const shift = [[0, a], [0, 0], [-b, 0], [a, -b]];
    return { a, b, s, at, T, shift };
  },
  scenes: [
    { say: "두 짧은 변이 a, b이고 빗변이 c인 직각삼각형이에요. 이 삼각형 네 개로 따져 봐요.", line: "짧은 변 a, b · 빗변 c", ms: 2200 },
    { say: "한 변이 a + b인 큰 정사각형의 네 귀퉁이에 삼각형을 놓으면 가운데에 기울어진 사각형이 빕니다. 네 변이 모두 c이고, 네 각이 모두 직각이라 정사각형이에요.", line: "가운데 빈칸 = c × c", why: "네 변은 모두 빗변 c · 꼭짓점에서 직각삼각형의 두 예각(합 90°)과 빈칸의 각이 일직선 180°를 이룬다", ms: 3200 },
    { say: "같은 네 삼각형을 밀어서 두 직사각형으로 모아 놓아요. 그러면 빈칸이 한 변 a인 정사각형과 한 변 b인 정사각형으로 바뀌어요.", line: "빈칸 = a × a + b × b", why: "삼각형을 밀기만 했으니 모양·넓이는 그대로", ms: 3200 },
    { say: "큰 정사각형도 같고 빼낸 네 삼각형도 같으니 남은 빈칸의 넓이도 같아요. 「다른 직각삼각형으로」 바꿔 봐도 늘 같아요.", line: "c × c = a × a + b × b", why: "같은 큰 정사각형 − 같은 네 삼각형", ms: 2600 }
  ],
  draw(f, k, p) {
    const { a, b, s, at, T, shift } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const box = [at(0, 0), at(s, 0), at(s, s), at(0, s)];
    f.poly(box, { draw: clamp(s1 * 1.5), w: 2.4, fill: "none" });
    // 빈칸 색칠
    f.poly([at(a, 0), at(s, a), at(b, s), at(0, b)], { fill: C.orangeSoft, stroke: C.orange, w: 2, opacity: s1 * (1 - s2) });
    f.poly([at(0, 0), at(a, 0), at(a, a), at(0, a)], { fill: C.greenSoft, stroke: C.green, w: 2, opacity: s2 });
    f.poly([at(a, a), at(s, a), at(s, s), at(a, s)], { fill: C.purpleSoft, stroke: C.purple, w: 2, opacity: s2 });
    T.forEach((tri, i) => {
      const show = i === 0 ? s0 : s1, mv = s2;
      const pts = tri.map(([x, y]) => at(x + shift[i][0] * mv, y + shift[i][1] * mv));
      f.poly(pts, { fill: C.blueSoft, stroke: C.blue, w: 2, opacity: show });
    });
    // 첫 삼각형의 세 변 길이(바깥 곡선 점선)
    const g0 = at(a / 3, b / 3), t0 = T[0].map(([x, y]) => at(x, y));
    dimLen(f, t0[0], t0[1], "a", { away: g0, opacity: s0 * (1 - s1) });
    dimLen(f, t0[0], t0[2], "b", { away: g0, opacity: s0 * (1 - s1) });
    dimLen(f, t0[1], t0[2], "c", { away: at(0, 0), opacity: s0 * (1 - s1) });
    f.right(t0[0], t0[1], t0[2], { opacity: s0 * (1 - s1), size: 13 });
    f.label(at(s / 2, s / 2), "c × c", { opacity: s1 * (1 - s2), color: C.orange, size: 19 });
    f.label(at(a / 2, a / 2), "a × a", { opacity: s2, color: C.green, size: 18 });
    f.label(at(a + b / 2, a + b / 2), "b × b", { opacity: s2, color: C.purple, size: 18 });
    if (s3 > 0.4) bottomNote(f, "c × c = a × a + b × b", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

export const PROOFS = [thales, cyclicQuad, trapezoidDiag, pythagoras];
