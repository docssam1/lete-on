// 4과정 G1 「삼각형의 성질과 닮음」 교재(N20 신판) 유사문제 생성기. 약속은 3과정 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 각·길이는 그림을 만든 좌표에서 다시 재어
// 맞는지 확인하고(생성할 때마다), tools/check-course4.mjs가 모든 유형을 여러 번 돌려 다시 확인한다.
// 단원: 1 삼각형의 외심 · 2 삼각형의 내심 · 3 사영정리와 닮음 · 4 무게중심과 사다리꼴 (닮음 일반은 3과정 G1 유형을 이어 쓴다)
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, YELLOW, P, add, sub, mul, lerp, dist, polar, angleAt, meet, foot, near, gcd, num,
  problem, svg, text, line, poly, circle, dot, fitter, angleMark, rightMark, names, centroid, dim } from "./course3-kit.js?v=20261129i";

const LIGHT = "#9aa8a0";
const TRIPLE3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
const circumcenter = (A, B, C) => {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  const ux = ((A.x ** 2 + A.y ** 2) * (B.y - C.y) + (B.x ** 2 + B.y ** 2) * (C.y - A.y) + (C.x ** 2 + C.y ** 2) * (A.y - B.y)) / d;
  const uy = ((A.x ** 2 + A.y ** 2) * (C.x - B.x) + (B.x ** 2 + B.y ** 2) * (A.x - C.x) + (C.x ** 2 + C.y ** 2) * (B.x - A.x)) / d;
  return P(ux, uy);
};
const incenter = (A, B, C) => {
  const a = dist(B, C), b = dist(C, A), c = dist(A, B), s = a + b + c;
  return P((a * A.x + b * B.x + c * C.x) / s, (a * A.y + b * B.y + c * C.y) / s);
};
const mid = (a, b) => lerp(a, b, 0.5);
const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-6) throw new Error(`c4 좌표 검산 실패(${what}): ${v} ≠ ${w}`); };
// 밑변 BC = (0,0)–(a,0)에 두 밑각 B·C(도)를 가진 삼각형
const triByAngles = (Bd, Cd, a = 10) => {
  const Ad = 180 - Bd - Cd, c = a * Math.sin(Cd * Math.PI / 180) / Math.sin(Ad * Math.PI / 180);
  return { B: P(0, 0), C: P(a, 0), A: polar(P(0, 0), c, Bd) };
};
const labelAt = (p, t, from, k = 14) => { const d = dist(p, from) || 1; return text(p.x + (p.x - from.x) / d * k, p.y + (p.y - from.y) / d * k, t, { size: 14, weight: 700 }); };
const ptText = (f, p, t, from, k = 14) => labelAt(f(p), t, f(from), k);

// 글자 놓는 자리: 선·점·다른 글자와 떨어진 가장 가까운 자리를 찾는다(prefer = 먼저 볼 방향(도, 그림 좌표), 없으면 가까운 곳 아무 데나)
const angOf = (p, c) => Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI;
function placer(W, H) {
  const segs = [], boxes = [], dots = [];
  const rectSeg = (cx, cy, hw, hh, a, b) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2)); let m = 1e9;
    for (let i = 0; i <= n; i += 1) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; const d = Math.hypot(Math.max(Math.abs(x - cx) - hw, 0), Math.max(Math.abs(y - cy) - hh, 0)); if (d < m) m = d; }
    return m;
  };
  const api = {
    seg(a, b) { segs.push([a, b]); return api; },
    poly(ps) { ps.forEach((q, i) => segs.push([q, ps[(i + 1) % ps.length]])); return api; },
    ring(c, r) { const n = 64; for (let i = 0; i < n; i += 1) { const t0 = i / n * 2 * Math.PI, t1 = (i + 1) / n * 2 * Math.PI; segs.push([P(c.x + r * Math.cos(t0), c.y + r * Math.sin(t0)), P(c.x + r * Math.cos(t1), c.y + r * Math.sin(t1))]); } return api; },
    rmark(v, a, b, s = 9) { const ua = dist(a, v) || 1, ub = dist(b, v) || 1, u = P((a.x - v.x) / ua * s, (a.y - v.y) / ua * s), w = P((b.x - v.x) / ub * s, (b.y - v.y) / ub * s); const q1 = P(v.x + u.x, v.y + u.y), q2 = P(v.x + u.x + w.x, v.y + u.y + w.y), q3 = P(v.x + w.x, v.y + w.y); segs.push([q1, q2], [q2, q3]); return api; },
    dot(q, r = 4) { dots.push([q, r]); return api; },
    label(q, t, { prefer = null, size = 14, color = INK, weight = 700, d0 = 9, d1 = 46, clear = 3.5, cone = 181 } = {}) {
      const hw = Math.max(5, String(t).length * size * 0.31), hh = size * 0.55;
      let best = null;
      for (const cl of [clear, clear * 0.6]) {
        for (let d = d0; d <= d1; d += 1.5) for (let k = 0; k < 36; k += 1) {
          const a = k * 10, cx = q.x + d * Math.cos(a * Math.PI / 180), cy = q.y + d * Math.sin(a * Math.PI / 180);
          const dev = prefer === null ? 0 : Math.abs(((a - prefer) % 360 + 540) % 360 - 180);
          if (dev > cone) continue;
          if (cx - hw < 3 || cx + hw > W - 3 || cy - hh < 3 || cy + hh > H - 3) continue;
          if (boxes.some(([bx, by, bw, bh]) => Math.abs(cx - bx) < hw + bw + 2 && Math.abs(cy - by) < hh + bh + 2)) continue;
          if (dots.some(([c, r]) => Math.hypot(Math.max(Math.abs(c.x - cx) - hw, 0), Math.max(Math.abs(c.y - cy) - hh, 0)) < r + 2)) continue;
          if (segs.some(([s1, s2]) => rectSeg(cx, cy, hw, hh, s1, s2) < cl)) continue;
          const score = d + dev * 0.12;
          if (!best || score < best.score) best = { score, cx, cy };
        }
        if (best) break;
      }
      if (!best) best = { cx: q.x, cy: q.y - d0 };
      boxes.push([best.cx, best.cy, hw, hh]);
      return text(best.cx, best.cy, t, { size, weight, color });
    }
  };
  return api;
}

// ════ 1단원 삼각형의 외심 ════
// 1. 외심과 중심각·원주각 — ∠BOC = 2∠A, 이등변삼각형 OBC의 밑각
function c4CircumAngle({ difficulty = 2 }) {
  for (let tries = 0; tries < 80; tries += 1) {
    const A = randomInt(40, 80), B = randomInt(40, 80), C = 180 - A - B;
    if (C < 40 || C > 80) continue;
    const kind = difficulty <= 1 ? sample(["boc", "obc"]) : sample(["boc", "obc", "sum", "arcs"]);
    const O = P(0, 0), top = 90, pB = polar(O, 1, top + 2 * C), pC = polar(O, 1, top + 2 * C + 2 * A), pA = polar(O, 1, top);
    const f = fitter([pA, pB, pC, P(-1, -1), P(1, 1)], 250, 230, 28), a = f(pA), b = f(pB), c = f(pC), o = f(O);
    const rad = dist(f(P(0, 0)), f(P(1, 0)));
    const base = (rays) => {
      const pl = placer(250, 230).ring(o, rad).poly([a, b, c]).dot(o, 3.4); rays.forEach((q) => pl.seg(o, q));
      return svg(250, 230, circle(o, rad, { color: LIGHT, width: 1.4, dash: "5 4" }) + poly([a, b, c], { fill: SOFT }) + rays.map((q) => line(o, q, { color: GREEN, width: 1.6 })).join("") + dot(o, 3.4, MARK)
        + pl.label(o, "O") + [[a, "A"], [b, "B"], [c, "C"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, o), cone: 75 })).join(""), "삼각형과 외접원");
    };
    guard(angleAt(O, pB, pC), 2 * A, "∠BOC"); guard(angleAt(pB, O, pC), 90 - A, "∠OBC");
    if (kind === "boc") return problem({ prompt: `점 O는 삼각형 ABC의 외심이고 ∠A = ${A}°입니다. ∠BOC의 크기를 구하세요.`, subtype: "circumcenter", html: base([b, c]), answer: `${2 * A}°`, solution: `외심에서 두 꼭짓점까지는 모두 원의 반지름이라 같습니다. 호 BC에 대한 중심각 ∠BOC는 원주각 ∠A의 2배이므로 ${A}° × 2 = ${2 * A}°입니다.`, family: "circum-boc" });
    if (kind === "obc") return problem({ prompt: `점 O는 삼각형 ABC의 외심이고 ∠A = ${A}°입니다. ∠OBC의 크기를 구하세요.`, subtype: "circumcenter", html: base([b, c]), answer: `${90 - A}°`, solution: `∠BOC = ${A}° × 2 = ${2 * A}°입니다. 삼각형 OBC는 OB = OC인 이등변삼각형이므로 ∠OBC = (180° − ${2 * A}°) ÷ 2 = ${90 - A}°입니다.`, family: "circum-obc" });
    if (kind === "sum") {
      const x = randomInt(10, 40), y = randomInt(10, 40), z = 90 - x - y;
      if (z < 5) continue;
      return problem({ prompt: `점 O는 삼각형 ABC의 외심입니다. ∠OAB = ${x}°, ∠OBC = ${y}°일 때, ∠OCA의 크기를 구하세요.`, subtype: "circumcenter", html: base([a, b, c]), answer: `${z}°`, solution: `OA = OB = OC이므로 삼각형 OAB, OBC, OCA는 모두 이등변삼각형입니다. 세 삼각형의 밑각 6개를 모으면 삼각형 ABC의 세 각의 합과 같아 ∠OAB + ∠OBC + ∠OCA는 180° ÷ 2 = 90°입니다. ∠OCA = 90° − ${x}° − ${y}° = ${z}°입니다.`, family: "circum-sum" });
    }
    const ratio = [2 * C, 2 * A, 2 * B], g = ratio.reduce(gcd);
    return problem({ prompt: `점 O는 삼각형 ABC의 외심이고 호 AB : 호 BC : 호 CA = ${ratio[0] / g} : ${ratio[1] / g} : ${ratio[2] / g}입니다. ∠BAC의 크기를 구하세요.`, subtype: "circumcenter", html: base([]), answer: `${A}°`, solution: `원 한 바퀴는 360°이고 호의 길이는 중심각에 비례합니다. 호 BC의 중심각은 360° × ${ratio[1] / g} ÷ ${(ratio[0] + ratio[1] + ratio[2]) / g} = ${2 * A}°이므로 원주각 ∠BAC는 ${2 * A}° ÷ 2 = ${A}°입니다.`, family: "circum-arcs" });
  }
  throw new Error("c4CircumAngle");
}

// 2. 두 현의 연장선이 바깥에서 만나는 각 — ∠P = (먼 호 − 가까운 호) ÷ 2
function c4ChordCross({ difficulty = 2 }) {
  for (let tries = 0; tries < 80; tries += 1) {
    const al = 2 * randomInt(20, 60) + 40, be = 2 * randomInt(8, 24);
    if (al - be < 20 || al > 170) continue;
    const O = P(0, 0), Bp = polar(O, 1, be / 2), Dp = polar(O, 1, -be / 2), Ap = polar(O, 1, 180 - al / 2), Cp = polar(O, 1, 180 + al / 2);
    const Pp = meet(Bp, Ap, Dp, Cp);
    if (!Pp || Pp.x < 1.05 || Pp.x > 6) continue;
    const want = (al - be) / 2;
    guard(angleAt(Pp, Ap, Cp), want, "∠APC");
    const f = fitter([Pp, Ap, Cp, P(-1, -1), P(1, 1)], 270, 220, 26), p = f(Pp), a = f(Ap), b = f(Bp), c = f(Cp), d = f(Dp), o = f(O), r = dist(f(P(0, 0)), f(P(1, 0)));
    const html = svg(270, 220, circle(o, r, { color: INK, width: 1.8 }) + line(p, a) + line(p, c) + line(o, a, { color: GREEN, width: 1.4, dash: "4 3" }) + line(o, c, { color: GREEN, width: 1.4, dash: "4 3" }) + line(o, b, { color: MARK, width: 1.4, dash: "4 3" }) + line(o, d, { color: MARK, width: 1.4, dash: "4 3" })
      + dot(o, 3, INK) + text(o.x + 4, o.y + 14, "O", { size: 13, weight: 700 }) + labelAt(p, "P", o) + labelAt(a, "A", o) + labelAt(b, "B", o) + labelAt(c, "C", o) + labelAt(d, "D", o), "원 밖에서 만나는 두 직선");
    return problem({ prompt: `원 O의 두 현 AB, CD의 연장선이 점 P에서 만납니다. ∠AOC = ${al}°, ∠BOD = ${be}°일 때, ∠BPD의 크기를 구하세요.`, subtype: "chord-cross", html, answer: `${want}°`, solution: `원 밖의 한 점에서 그은 두 직선이 이루는 각은 (먼 쪽 호의 중심각 − 가까운 쪽 호의 중심각) ÷ 2입니다. ∠BPD = (${al}° − ${be}°) ÷ 2 = ${want}°입니다.`, family: "chord-cross" });
  }
  throw new Error("c4ChordCross");
}

// 3. 접선과 접현각 — 두 접선이 이루는 각, 접선과 현이 이루는 각 = 그 호의 원주각
function c4TangentCircle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "pa" : sample(["pa", "tc", "pa", "tc", "two"]);
  const O = P(0, 0);
  if (kind === "pa") {
    const Pd = 2 * randomInt(15, 40) + 20, h = 90 - Pd / 2;
    const A = polar(O, 1, h), B = polar(O, 1, -h), Pp = P(1 / Math.cos(h * Math.PI / 180), 0), C = polar(O, 1, 180);
    guard(angleAt(C, A, B), (180 - Pd) / 2, "∠ACB"); guard(angleAt(Pp, A, B), Pd, "∠APB");
    const f = fitter([Pp, A, B, P(-1, -1), P(1, 1)], 270, 220, 26), o = f(O), a = f(A), b = f(B), p = f(Pp), c = f(C), r = dist(f(P(0, 0)), f(P(1, 0)));
    const ask = sample(["acb", "aob"]);
    const html = svg(270, 220, circle(o, r, { color: INK, width: 1.8 }) + line(p, a) + line(p, b) + line(o, a, { color: LIGHT, dash: "4 3", width: 1.3 }) + line(o, b, { color: LIGHT, dash: "4 3", width: 1.3 }) + (ask === "acb" ? line(c, a, { color: GREEN, width: 1.6 }) + line(c, b, { color: GREEN, width: 1.6 }) + labelAt(c, "C", o) : "")
      + dot(o, 3, INK) + text(o.x + 4, o.y + 14, "O", { size: 13, weight: 700 }) + labelAt(p, "P", o) + labelAt(a, "A", o) + labelAt(b, "B", o) + rightMark(a, p, o, 8) + rightMark(b, p, o, 8), "원 밖의 점에서 그은 두 접선");
    return ask === "acb"
      ? problem({ prompt: `점 A, B는 원 O 밖의 점 P에서 그은 두 접선의 접점입니다. ∠APB = ${Pd}°일 때, 원주 위의 점 C에 대하여 ∠ACB의 크기를 구하세요. (점 C는 P와 반대쪽 큰 호 위에 있습니다.)`, subtype: "tangent", html, answer: `${(180 - Pd) / 2}°`, solution: `접선은 접점을 지나는 반지름에 수직이므로 ∠OAP = ∠OBP = 90°입니다. 사각형 OAPB의 네 각의 합은 360°이므로 ∠AOB = 360° − 90° − 90° − ${Pd}° = ${180 - Pd}°입니다. 원주각 ∠ACB는 중심각의 반이라 ${180 - Pd}° ÷ 2 = ${(180 - Pd) / 2}°입니다.`, family: "tangent-two" })
      : problem({ prompt: `점 A, B는 원 O 밖의 점 P에서 그은 두 접선의 접점입니다. ∠APB = ${Pd}°일 때, ∠AOB의 크기를 구하세요.`, subtype: "tangent", html, answer: `${180 - Pd}°`, solution: `접선은 접점을 지나는 반지름에 수직이므로 ∠OAP = ∠OBP = 90°입니다. 사각형 OAPB의 네 각의 합은 360°이므로 ∠AOB = 360° − 90° − 90° − ${Pd}° = ${180 - Pd}°입니다.`, family: "tangent-aob" });
  }
  // 접선과 현이 이루는 각
  const th = randomInt(25, 70), T = polar(O, 1, 270), A = polar(O, 1, 270 + 2 * th), Bq = polar(O, 1, 120 + randomInt(0, 20)), R1 = P(1.6, -1);
  guard(angleAt(Bq, T, A), th, "원주각");
  const f = fitter([T, A, Bq, R1, P(-1, -1.2), P(1, 1)], 270, 220, 26), o = f(O), t = f(T), a = f(A), b = f(Bq), r1 = f(R1), l2 = f(P(-1.6, -1)), r = dist(f(P(0, 0)), f(P(1, 0)));
  const html = svg(270, 220, circle(o, r, { color: INK, width: 1.8 }) + line(l2, r1) + line(t, a, { color: GREEN, width: 1.8 }) + line(b, t, { color: LIGHT, width: 1.4 }) + line(b, a, { color: LIGHT, width: 1.4 })
    + angleMark(t, r1, a, 24, `${th}°`, { size: 12 }) + dot(t, 3.4, MARK) + labelAt(t, "T", o) + labelAt(a, "A", o) + labelAt(b, "B", o), "접선과 현");
  return problem({ prompt: `직선 l은 원의 접선이고 점 T는 접점입니다. 현 TA와 접선이 이루는 각이 ${th}°일 때, 호 TA를 제외한 원 위의 점 B에 대하여 ∠TBA의 크기를 구하세요.`, subtype: "tangent", html, answer: `${th}°`, solution: `접선과 현이 이루는 각(접현각)은 그 각 안에 있는 호에 대한 원주각과 같습니다. 따라서 ∠TBA = ${th}°입니다. (호 TA의 중심각은 ${2 * th}°이고 원주각은 그 반입니다.)`, family: "tangent-chord" });
}

// 4. 원에 외접하는 사각형 — AB + CD = BC + DA
function c4CircumQuad({ difficulty = 2 }) {
  const t = [randomInt(2, 7), randomInt(2, 7), randomInt(2, 7), randomInt(2, 7)];   // 꼭짓점 A·B·C·D에서 접점까지 길이
  const s = [t[0] + t[1], t[1] + t[2], t[2] + t[3], t[3] + t[0]];   // AB, BC, CD, DA
  const gaps = [95, 85, 95, 85], angs = []; let cur = 20; gaps.forEach((g) => { angs.push(cur); cur += g; });
  const O = P(0, 0), tp = angs.map((a) => polar(O, 1, a));
  const V = tp.map((_, i) => { const a0 = angs[i], a1 = angs[(i + 1) % 4] + (i === 3 ? 360 : 0), m = (a0 + a1) / 2, k = 1 / Math.cos((a1 - a0) / 2 * Math.PI / 180); return polar(O, k, m); });   // V[i] = 접점 i와 i+1 사이 꼭짓점
  const pts = [V[3], V[0], V[1], V[2]];   // A,B,C,D (A는 접점 3과 0 사이)
  const f = fitter([...pts, P(-1, -1), P(1, 1)], 260, 230, 30), q = pts.map(f), o = f(O), r = dist(f(P(0, 0)), f(P(1, 0))), c0 = centroid(q);
  const ask = sample([0, 1, 2, 3]), sideName = ["AB", "BC", "CD", "DA"], opp = (ask + 2) % 4;
  const known = [0, 1, 2, 3].filter((i) => i !== ask);
  const labels = s.map((v, i) => (i === ask ? "?" : `${v}cm`));
  const sideMid = (i) => mid(q[i], q[(i + 1) % 4]);
  const html = svg(260, 230, poly(q, { fill: "none" }) + circle(o, r, { color: GREEN, width: 1.6 }) + names(q.map((p, i) => [p, "ABCD"[i]]), c0, 14)
    + [0, 1, 2, 3].map((i) => { const m = sideMid(i); return text(m.x + (m.x - c0.x) / (dist(m, c0) || 1) * 16, m.y + (m.y - c0.y) / (dist(m, c0) || 1) * 16, labels[i], { size: 12, color: i === ask ? MARK : INK, weight: 700 }); }).join(""), "원에 외접하는 사각형");
  const ans = s[opp] + s[(ask + 2) % 4] === 0 ? 0 : (s[(ask + 1) % 4] + s[(ask + 3) % 4]) - s[opp];
  guard(ans, s[ask], "외접사각형");
  return problem({ prompt: `원이 사각형 ABCD의 네 변에 모두 접합니다. ${known.map((i) => `${sideName[i]} = ${s[i]}cm`).join(", ")}일 때, ${sideName[ask]}의 길이를 구하세요.`, subtype: "circumscribed", html, answer: `${s[ask]}cm`, solution: `한 점에서 원에 그은 두 접선의 길이는 같으므로, 마주 보는 두 변의 길이의 합은 서로 같습니다(AB + CD = BC + DA). ${sideName[ask]} = ${s[(ask + 1) % 4]} + ${s[(ask + 3) % 4]} − ${s[opp]} = ${s[ask]}cm입니다.`, family: "circumscribed-quad" });
}

// 5. 지름의 두 끝에서 그은 두 현이 만나는 각 — ∠APB = 90° + (호 CD) ÷ 2
function c4DiameterChords() {
  for (let tries = 0; tries < 60; tries += 1) {
    const th = 2 * randomInt(10, 35);
    const O = P(0, 0), A = P(-1, 0), B = P(1, 0), Cc = polar(O, 1, 90 - th / 2), Dd = polar(O, 1, 90 + th / 2);
    const Pp = meet(A, Cc, B, Dd);
    guard(angleAt(Pp, A, B), 90 + th / 2, "∠APB"); guard(angleAt(O, Cc, Dd), th, "∠COD");
    const f = fitter([A, B, Cc, Dd, Pp, P(0, 1), P(0, -1)], 270, 200, 26), a = f(A), b = f(B), c = f(Cc), d = f(Dd), p = f(Pp), o = f(O), r = dist(f(P(0, 0)), f(P(1, 0)));
    const pl = placer(270, 200).ring(o, r).seg(a, b).seg(a, c).seg(b, d).seg(o, c).seg(o, d).dot(o, 3).dot(p, 3);
    const html = svg(270, 200, circle(o, r, { color: INK, width: 1.8 }) + line(a, b, { color: LIGHT }) + line(a, c) + line(b, d) + line(o, c, { color: GREEN, dash: "4 3", width: 1.3 }) + line(o, d, { color: GREEN, dash: "4 3", width: 1.3 })
      + dot(o, 3, INK) + pl.label(o, "O", { prefer: 90 }) + pl.label(p, "P", { prefer: 90 }) + [[a, "A"], [b, "B"], [c, "C"], [d, "D"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, o), cone: 75 })).join(""), "지름과 두 현");
    return problem({ prompt: `선분 AB는 원 O의 지름입니다. A에서 그은 현 AC와 B에서 그은 현 BD가 점 P에서 만나고 ∠COD = ${th}°일 때, ∠APB의 크기를 구하세요.`, subtype: "chord-cross", html, answer: `${90 + th / 2}°`, solution: `∠APB는 호 AB(반원, 180°)와 호 CD(${th}°)를 바라보는 두 원주각의 합과 같습니다 — 반원의 원주각 90° + ${th}° ÷ 2 = ${90 + th / 2}°입니다.`, family: "diameter-chords" });
  }
  throw new Error("c4DiameterChords");
}

// ════ 2단원 삼각형의 내심 ════
const triFigure = (A, B, C, extra, W = 260, H = 210, more = []) => {
  const f = fitter([A, B, C, ...more], W, H, 30), a = f(A), b = f(B), c = f(C), g = centroid([a, b, c]);
  return { f, a, b, c, g, svg: (inner, bare = false) => svg(W, H, poly([a, b, c], { fill: SOFT }) + inner + (bare ? "" : names([[a, "A"], [b, "B"], [c, "C"]], g)), "삼각형") };
};
// 6. 내심과 각 — ∠BIC = 90° + ∠A ÷ 2
function c4IncenterAngle({ difficulty = 2 }) {
  for (let tries = 0; tries < 60; tries += 1) {
    const Ad = 2 * randomInt(20, 45), Bd = randomInt(40, 80), Cd = 180 - Ad - Bd;
    if (Cd < 30 || Cd > 90) continue;
    const { A, B, C } = triByAngles(Bd, Cd), I = incenter(A, B, C);
    guard(angleAt(I, B, C), 90 + Ad / 2, "∠BIC");
    const t = triFigure(A, B, C, "", 260, 210, [I]), i = t.f(I);
    const kind = difficulty <= 1 ? "bic" : sample(["bic", "a", "iab"]);
    const pl = placer(260, 210).poly([t.a, t.b, t.c]).seg(i, t.a).seg(i, t.b).seg(i, t.c).dot(i, 3.4);
    const lines = line(i, t.a, { color: GREEN, width: 1.5 }) + line(i, t.b, { color: GREEN, width: 1.5 }) + line(i, t.c, { color: GREEN, width: 1.5 }) + dot(i, 3.4, MARK) + pl.label(i, "I") + [[t.a, "A"], [t.b, "B"], [t.c, "C"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, t.g), cone: 75 })).join("");
    if (kind === "bic") return problem({ prompt: `점 I는 삼각형 ABC의 내심이고 ∠A = ${Ad}°입니다. ∠BIC의 크기를 구하세요.`, subtype: "incenter", html: t.svg(lines, true), answer: `${90 + Ad / 2}°`, solution: `내심은 세 각의 이등분선의 교점이므로 ∠IBC = ∠B ÷ 2, ∠ICB = ∠C ÷ 2입니다. ∠BIC = 180° − (∠B + ∠C) ÷ 2 = 180° − (180° − ${Ad}°) ÷ 2 = 90° + ${Ad}° ÷ 2 = ${90 + Ad / 2}°입니다.`, family: "incenter-bic" });
    if (kind === "a") return problem({ prompt: `점 I는 삼각형 ABC의 내심이고 ∠BIC = ${90 + Ad / 2}°입니다. ∠A의 크기를 구하세요.`, subtype: "incenter", html: t.svg(lines, true), answer: `${Ad}°`, solution: `내심 I에서 ∠BIC = 90° + ∠A ÷ 2입니다. ∠A ÷ 2 = ${90 + Ad / 2}° − 90° = ${Ad / 2}°이므로 ∠A = ${Ad}°입니다.`, family: "incenter-a" });
    return problem({ prompt: `점 I는 삼각형 ABC의 내심입니다. ∠ABC = ${Bd}°, ∠ACB = ${Cd}°일 때, ∠AIB의 크기를 구하세요.`, subtype: "incenter", html: t.svg(lines, true), answer: `${num(angleAt(I, A, B))}°`, solution: `∠AIB = 90° + ∠C ÷ 2 = 90° + ${Cd}° ÷ 2 = ${90 + Cd / 2}°입니다. (∠IAB = ${Ad / 2}°, ∠IBA = ${Bd / 2}°이므로 180° − ${Ad / 2}° − ${Bd / 2}°로 구해도 같습니다.)`, family: "incenter-aib" });
  }
  throw new Error("c4IncenterAngle");
}

// 7. 내접원과 접선의 길이 — 세 변이 x+y, y+z, z+x
function c4IncircleTangent({ difficulty = 2 }) {
  for (let tries = 0; tries < 60; tries += 1) {
    const x = randomInt(2, 7), y = randomInt(2, 7), z = randomInt(2, 7);
    const a = y + z, b = z + x, c = x + y;
    if (a + b <= c || b + c <= a || a + c <= b) continue;
    const B = P(0, 0), C = P(a, 0), Ax = (a * a + c * c - b * b) / (2 * a), A = P(Ax, Math.sqrt(c * c - Ax * Ax)), I = incenter(A, B, C);
    const r = Math.abs((A.y * a) / (a + b + c));
    const t = triFigure(A, B, C, "", 270, 220, [P(I.x, I.y - r)]), i = t.f(I), rr = dist(t.f(P(0, 0)), t.f(P(0, 1))) * r / 1;
    const D = foot(I, B, C), E = foot(I, C, A), F = foot(I, A, B);
    const dd = t.f(D), ee = t.f(E), ff = t.f(F);
    const sc = dist(t.f(P(0, 0)), t.f(P(1, 0)));
    const lines = circle(i, r * sc, { color: GREEN, width: 1.6 }) + dot(dd, 3, MARK) + dot(ee, 3, MARK) + dot(ff, 3, MARK) + labelAt(dd, "D", i, 12) + labelAt(ee, "E", i, 12) + labelAt(ff, "F", i, 12);
    guard(dist(A, F), x, "AF"); guard(dist(B, D), y, "BD");
    const kind = difficulty <= 1 ? "lens" : sample(["lens", "xyz"]);
    const html = t.svg(lines);
    if (kind === "lens") return problem({ prompt: `삼각형 ABC의 내접원이 변 BC, CA, AB와 만나는 점을 각각 D, E, F라 합니다. AB = ${c}cm, BC = ${a}cm, CA = ${b}cm일 때, AF의 길이를 구하세요.`, subtype: "incircle", html, answer: `${x}cm`, solution: `한 점에서 원에 그은 두 접선의 길이는 같으므로 AF = AE = x, BF = BD = y, CD = CE = z라 하면 AB = x + y = ${c}, BC = y + z = ${a}, CA = z + x = ${b}입니다. 세 식을 모두 더하면 2(x + y + z) = ${a + b + c}이므로 x + y + z = ${(a + b + c) / 2}이고, AF = x = ${(a + b + c) / 2} − BC = ${(a + b + c) / 2} − ${a} = ${x}cm입니다.`, family: "incircle-af" });
    return problem({ prompt: `삼각형 ABC의 내접원이 변 BC, CA, AB와 만나는 점을 각각 D, E, F라 합니다. AF = ${x}cm, BD = ${y}cm, CE = ${z}cm일 때, 삼각형 ABC의 둘레의 길이를 구하세요.`, subtype: "incircle", html, answer: `${2 * (x + y + z)}cm`, solution: `접선의 길이가 같으므로 AF = AE = ${x}cm, BF = BD = ${y}cm, CD = CE = ${z}cm입니다. 둘레는 (AF + BD + CE) × 2 = (${x} + ${y} + ${z}) × 2 = ${2 * (x + y + z)}cm입니다.`, family: "incircle-perimeter" });
  }
  throw new Error("c4IncircleTangent");
}

// 8. 내접원의 반지름과 넓이 — S = r(a + b + c) ÷ 2, 직각삼각형은 r = (두 직각변 − 빗변) ÷ 2
function c4IncircleRadius({ difficulty = 2 }) {
  const [p, q, h] = sample(TRIPLE3), k = sample([1, 1, 2]), legs = [p * k, q * k], hyp = h * k;
  const r = (legs[0] + legs[1] - hyp) / 2, area = legs[0] * legs[1] / 2, s = legs[0] + legs[1] + hyp;
  const B = P(0, 0), C = P(legs[0], 0), A = P(0, legs[1]);
  const t = triFigure(A, B, C, "", 250, 210), I = incenter(A, B, C), i = t.f(I), sc = dist(t.f(P(0, 0)), t.f(P(1, 0)));
  guard(r * s / 2, area, "S=rs/2");
  const html = t.svg(circle(i, r * sc, { color: GREEN, width: 1.6 }) + rightMark(t.b, t.a, t.c, 9) + dot(i, 3.2, MARK) + text(i.x + 10, i.y + 8, "I", { size: 14, weight: 700 }));
  const kind = difficulty <= 1 ? "r" : sample(["r", "area", "len"]);
  const head = `∠B = 90°인 직각삼각형 ABC에 원 I가 내접합니다.`;
  if (kind === "r") return problem({ prompt: `${head} AB = ${legs[1]}cm, BC = ${legs[0]}cm, CA = ${hyp}cm일 때, 내접원의 반지름의 길이를 구하세요.`, subtype: "incircle", html, answer: `${num(r)}cm`, solution: `삼각형의 넓이 = (둘레 × r) ÷ 2입니다. 넓이는 ${legs[0]} × ${legs[1]} ÷ 2 = ${area}, 둘레는 ${s}이므로 ${area} = ${s} × r ÷ 2, r = ${area} × 2 ÷ ${s} = ${num(r)}cm입니다. (직각삼각형은 r = (${legs[0]} + ${legs[1]} − ${hyp}) ÷ 2로도 구합니다.)`, family: "incircle-r" });
  if (kind === "area") return problem({ prompt: `${head} 내접원의 반지름이 ${num(r)}cm이고 둘레가 ${s}cm일 때, 삼각형 ABC의 넓이를 구하세요.`, subtype: "incircle", html, answer: `${num(area)}cm²`, solution: `삼각형의 넓이 = (둘레 × 내접원의 반지름) ÷ 2 = ${s} × ${num(r)} ÷ 2 = ${num(area)}cm²입니다.`, family: "incircle-area" });
  return problem({ prompt: `${head} BC = ${legs[0]}cm이고 내접원의 반지름이 ${num(r)}cm, 삼각형 ABC의 넓이가 ${num(area)}cm²일 때, 둘레의 길이를 구하세요.`, subtype: "incircle", html, answer: `${s}cm`, solution: `넓이 = 둘레 × r ÷ 2이므로 둘레 = 넓이 × 2 ÷ r = ${num(area)} × 2 ÷ ${num(r)} = ${s}cm입니다.`, family: "incircle-perimeter2" });
}

// 9. 내심을 지나 밑변에 평행한 선분 — PQ = BP + CQ
function c4IncenterParallel() {
  for (let tries = 0; tries < 5000; tries += 1) {
    const a = randomInt(6, 16), b = randomInt(6, 16), c = randomInt(6, 16);
    if (a + b <= c || b + c <= a || a + c <= b) continue;
    const pq = a * (b + c) / (a + b + c);
    if (Math.abs(pq - Math.round(pq)) > 1e-9 || pq < 2) continue;
    const B = P(0, 0), C = P(a, 0), Ax = (a * a + c * c - b * b) / (2 * a), A = P(Ax, Math.sqrt(c * c - Ax * Ax)), I = incenter(A, B, C);
    const Pp = meet(B, A, I, P(I.x + 1, I.y)), Qq = meet(C, A, I, P(I.x + 1, I.y));
    guard(dist(Pp, Qq), pq, "PQ"); guard(dist(B, Pp) + dist(C, Qq), pq, "BP+CQ");
    const t = triFigure(A, B, C, "", 270, 210), i = t.f(I), p = t.f(Pp), q = t.f(Qq);
    const pl = placer(270, 210).poly([t.a, t.b, t.c]).seg(p, q).dot(i, 3.4).dot(p, 3).dot(q, 3);
    const html = t.svg(line(p, q, { color: MARK, width: 2 }) + dot(i, 3.4, MARK) + pl.label(i, "I", { prefer: 90 }) + [[p, "P"], [q, "Q"], [t.a, "A"], [t.b, "B"], [t.c, "C"]].map(([r, n]) => pl.label(r, n, { prefer: angOf(r, t.g), cone: 75 })).join(""), true);
    return problem({ prompt: `삼각형 ABC에서 AB = ${c}cm, BC = ${a}cm, CA = ${b}cm입니다. 내심 I를 지나 BC에 평행한 직선이 AB, AC와 만나는 점을 각각 P, Q라 할 때, 선분 PQ의 길이를 구하세요.`, subtype: "incenter", html, answer: `${pq}cm`, solution: `PQ ∥ BC이므로 ∠PIB = ∠IBC(엇각)이고 BI는 ∠B의 이등분선이라 ∠PBI = ∠PIB — 삼각형 PBI는 이등변삼각형이라 PI = PB입니다. 같은 방법으로 QI = QC이므로 PQ = BP + CQ입니다. 삼각형 APQ와 ABC는 닮음이고 삼각형 APQ의 둘레는 AB + AC = ${c + b}cm, 삼각형 ABC의 둘레는 ${a + b + c}cm이므로 PQ = ${a} × ${c + b} ÷ ${a + b + c} = ${pq}cm입니다.`, family: "incenter-parallel" });
  }
  throw new Error("c4IncenterParallel");
}

// 10. 외심과 내심의 각 — ∠BOC = 2∠A, ∠BIC = 90° + ∠A ÷ 2
function c4CircumIncenter() {
  for (let tries = 0; tries < 80; tries += 1) {
    const Ad = 2 * randomInt(20, 40), g = gcd(4 * Ad, 180 + Ad), m = 4 * Ad / g, n = (180 + Ad) / g;
    if (Ad >= 90 || m > 12 || n > 12) continue;
    const Bd = randomInt(45, 80), Cd = 180 - Ad - Bd;
    if (Cd < 35 || Cd > 85) continue;
    const { A, B, C } = triByAngles(Bd, Cd), O = circumcenter(A, B, C), I = incenter(A, B, C);
    guard(angleAt(O, B, C) / angleAt(I, B, C), 2 * Ad / (90 + Ad / 2), "비");
    const R0 = dist(O, A), t = triFigure(A, B, C, "", 270, 220, [O, I, P(O.x - R0, O.y - R0), P(O.x + R0, O.y + R0)]), o = t.f(O), i = t.f(I), r = dist(o, t.a);
    const pl = placer(270, 220).ring(o, r).poly([t.a, t.b, t.c]).seg(o, t.b).seg(o, t.c).seg(i, t.b).seg(i, t.c).dot(o, 3).dot(i, 3);
    const html = t.svg(circle(o, r, { color: LIGHT, width: 1.4, dash: "5 4" }) + line(o, t.b, { color: GREEN, width: 1.3 }) + line(o, t.c, { color: GREEN, width: 1.3 }) + line(i, t.b, { color: MARK, width: 1.3 }) + line(i, t.c, { color: MARK, width: 1.3 }) + dot(o, 3, GREEN) + dot(i, 3, MARK)
      + pl.label(o, "O", { color: GREEN, prefer: 90 }) + pl.label(i, "I", { color: MARK, prefer: -90 }) + [[t.a, "A"], [t.b, "B"], [t.c, "C"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, t.g), cone: 75 })).join(""), true);
    return problem({ prompt: `삼각형 ABC의 외심을 O, 내심을 I라 합니다. ∠BOC : ∠BIC = ${m} : ${n}일 때, ∠A의 크기를 구하세요.`, subtype: "incenter", html, answer: `${Ad}°`, solution: `∠A = x라 하면 ∠BOC = 2x, ∠BIC = 90° + x ÷ 2입니다. 2x : (90° + x ÷ 2) = ${m} : ${n}에서 2x × ${n} = (90° + x ÷ 2) × ${m}, 이를 풀면 x = ${Ad}°입니다. (확인: ∠BOC = ${2 * Ad}°, ∠BIC = ${90 + Ad / 2}°, 비는 ${m} : ${n}입니다.)`, family: "circum-incenter" });
  }
  throw new Error("c4CircumIncenter");
}

// ════ 3단원 사영정리와 닮음 ════
// 11. 접선과 할선 — PT² = PA × PB
function c4TangentSecant({ difficulty = 2 }) {
  for (let tries = 0; tries < 200; tries += 1) {
    const m = randomInt(2, 9), n = randomInt(2, 12), t2 = m * (m + n);
    const t = Math.round(Math.sqrt(t2));
    if (t * t !== t2) continue;
    const Pp = P(0, 0), A = P(m, 0), B = P(m + n, 0), k = randomInt(Math.max(2, Math.floor(n / 2)), n + 2), cx = (2 * m + n) / 2, O = P(cx, k), rad = Math.sqrt((n / 2) ** 2 + k * k);
    const dO = dist(Pp, O), tangent = Math.sqrt(dO * dO - rad * rad);
    guard(tangent, t, "접선 길이");
    const ang = Math.atan2(O.y - Pp.y, O.x - Pp.x) - Math.asin(rad / dO);
    const Tt = P(tangent * Math.cos(ang), tangent * Math.sin(ang));
    const f = fitter([Pp, B, Tt, P(O.x - rad, O.y - rad), P(O.x + rad, O.y + rad)], 280, 210, 26), p = f(Pp), a = f(A), b = f(B), tt = f(Tt), o = f(O), sc = dist(f(P(0, 0)), f(P(1, 0)));
    const pl = placer(280, 210).ring(o, rad * sc).seg(p, b).seg(p, tt).dot(a, 3).dot(b, 3).dot(tt, 3.4).dot(p, 2);
    const html = svg(280, 210, circle(o, rad * sc, { color: INK, width: 1.8 }) + line(p, b) + line(p, tt, { color: MARK, width: 1.8 }) + dot(a, 3, INK) + dot(b, 3, INK) + dot(tt, 3.4, MARK)
      + pl.label(p, "P", { prefer: angOf(p, o) + 180, cone: 100 }) + pl.label(a, "A", { prefer: 90, cone: 100 }) + pl.label(b, "B", { prefer: 90, cone: 100 }) + pl.label(tt, "T", { prefer: angOf(tt, o), cone: 80 }), "접선과 할선");
    const kind = difficulty <= 1 ? "pt" : sample(["pt", "pb", "pa"]);
    if (kind === "pt") return problem({ prompt: `원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PA = ${m}cm, AB = ${n}cm일 때, PT의 길이를 구하세요.`, subtype: "tangent-secant", html, answer: `${t}cm`, solution: `접선과 할선에서는 PT² = PA × PB입니다. PB = ${m} + ${n} = ${m + n}이므로 PT² = ${m} × ${m + n} = ${t2}, PT = ${t}cm입니다.`, family: "tangent-secant-pt" });
    if (kind === "pb") return problem({ prompt: `원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PT = ${t}cm, PA = ${m}cm일 때, AB의 길이를 구하세요.`, subtype: "tangent-secant", html, answer: `${n}cm`, solution: `PT² = PA × PB에서 ${t * t} = ${m} × PB이므로 PB = ${t * t / m}cm입니다. AB = PB − PA = ${t * t / m} − ${m} = ${n}cm입니다.`, family: "tangent-secant-ab" });
    return problem({ prompt: `원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PT = ${t}cm, AB = ${n}cm일 때, PA의 길이를 구하세요.`, subtype: "tangent-secant", html, answer: `${m}cm`, solution: `PA = x라 하면 PT² = PA × PB에서 ${t * t} = x × (x + ${n})입니다. x가 자연수일 때 x × (x + ${n}) = ${t * t}인 값은 x = ${m}입니다. (${m} × ${m + n} = ${t * t})`, family: "tangent-secant-pa" });
  }
  throw new Error("c4TangentSecant");
}

// 12. 직각삼각형의 사영정리 — AB² = BH × BC, AH² = BH × HC, AB × AC = BC × AH
function c4Projection({ difficulty = 2 }) {
  const [a, b] = sample([[3, 4], [3, 4], [4, 3], [5, 12], [12, 5]]), k = a === 3 || a === 4 ? sample([1, 2]) : 1, c5 = a === 3 || a === 4 ? 5 : 13;
  const BH = a * a * k, HC = b * b * k, BC = BH + HC, AH = a * b * k, AB = a * c5 * k, AC = b * c5 * k;
  guard(AB * AB, BH * BC, "사영"); guard(AH * AH, BH * HC, "높이"); guard(AB * AC, BC * AH, "곱");
  const Bp = P(0, 0), Cp = P(BC, 0), Hp = P(BH, 0), Ap = P(BH, AH);
  const t = triFigure(Ap, Bp, Cp, "", 270, 200), h = t.f(Hp);
  const html = t.svg(line(t.a, h, { color: GREEN, width: 1.7 }) + rightMark(t.a, t.b, t.c, 9) + rightMark(h, t.a, t.c, 8) + text(h.x + 1, h.y + 15, "H", { size: 14, weight: 700 }));
  const kinds = difficulty <= 1 ? ["ab", "ah"] : ["ab", "ah", "ac", "ahprod"];
  const kind = sample(kinds);
  const head = `∠A = 90°인 직각삼각형 ABC에서 꼭짓점 A에서 변 BC에 내린 수선의 발을 H라 합니다.`;
  if (kind === "ab") return problem({ prompt: `${head} BH = ${BH}cm, HC = ${HC}cm일 때, AB의 길이를 구하세요.`, subtype: "projection", html, answer: `${AB}cm`, solution: `사영정리 AB² = BH × BC에서 BC = ${BH} + ${HC} = ${BC}이므로 AB² = ${BH} × ${BC} = ${AB * AB}, AB = ${AB}cm입니다.`, family: "projection-ab" });
  if (kind === "ah") return problem({ prompt: `${head} BH = ${BH}cm, HC = ${HC}cm일 때, AH의 길이를 구하세요.`, subtype: "projection", html, answer: `${AH}cm`, solution: `직각삼각형 ABH와 CAH는 닮음이라 AH² = BH × HC입니다. AH² = ${BH} × ${HC} = ${AH * AH}, AH = ${AH}cm입니다.`, family: "projection-ah" });
  if (kind === "ac") return problem({ prompt: `${head} AB = ${AB}cm, BH = ${BH}cm일 때, HC의 길이를 구하세요.`, subtype: "projection", html, answer: `${HC}cm`, solution: `AB² = BH × BC에서 ${AB * AB} = ${BH} × BC이므로 BC = ${BC}cm입니다. HC = BC − BH = ${BC} − ${BH} = ${HC}cm입니다.`, family: "projection-hc" });
  return problem({ prompt: `${head} AB = ${AB}cm, AC = ${AC}cm, BC = ${BC}cm일 때, AH의 길이를 구하세요.`, subtype: "projection", html, answer: `${AH}cm`, solution: `삼각형 ABC의 넓이를 두 가지로 쓰면 AB × AC ÷ 2 = BC × AH ÷ 2이므로 AH = AB × AC ÷ BC = ${AB} × ${AC} ÷ ${BC} = ${AH}cm입니다.`, family: "projection-ah2" });
}

// ════ 4단원 무게중심과 사다리꼴 ════
// 13. 무게중심 — 중선을 꼭짓점 쪽에서 2 : 1로 나눈다, 직각삼각형은 빗변의 중점이 외심
function c4CentroidRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "median" : sample(["median", "right", "gm"]);
  if (kind === "right") {
    const gc = 2 * randomInt(1, 6), cm = gc * 3 / 2, ab = gc * 3;
    const C = P(0, 0), A = P(2 * cm * 0.6, 0), B = P(0, 2 * cm * 0.8), M = mid(A, B), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3);
    guard(dist(C, G), gc, "GC"); guard(dist(A, B), ab, "AB");
    const f = fitter([A, B, C], 250, 210, 30), a = f(A), b = f(B), c = f(C), g = f(G), m = f(M), cc = centroid([a, b, c]);
    const pl = placer(250, 210).poly([a, b, c]).seg(c, m).rmark(c, a, b, 9).dot(g, 3.4).dot(m, 2);
    const html = svg(250, 210, poly([a, b, c], { fill: SOFT }) + line(c, m, { color: GREEN, width: 1.8 }) + rightMark(c, a, b, 9) + dot(g, 3.4, MARK) + pl.label(g, "G") + pl.label(m, "M", { prefer: angOf(m, cc), cone: 75 }) + [[a, "A"], [b, "B"], [c, "C"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, cc), cone: 75 })).join(""), "직각삼각형의 무게중심");
    return problem({ prompt: `점 G는 ∠C = 90°인 직각삼각형 ABC의 무게중심입니다. CG = ${gc}cm일 때, 빗변 AB의 길이를 구하세요.`, subtype: "centroid", html, answer: `${ab}cm`, solution: `AB의 중점을 M이라 하면 무게중심은 중선 CM을 꼭짓점 쪽에서 2 : 1로 나누므로 CM = CG × 3 ÷ 2 = ${cm}cm입니다. 직각삼각형에서 빗변의 중점은 세 꼭짓점에서 같은 거리에 있으므로 AB = CM × 2 = ${ab}cm입니다.`, family: "centroid-right" });
  }
  const A = P(1.5, 5), B = P(0, 0), C = P(7, 0), M = mid(B, C), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3);
  const f = fitter([A, B, C], 250, 210, 30), a = f(A), b = f(B), c = f(C), m = f(M), g = f(G), cc = centroid([a, b, c]);
  const pl = placer(250, 210).poly([a, b, c]).seg(a, m).dot(g, 3.4).dot(m, 2);
  const html = svg(250, 210, poly([a, b, c], { fill: SOFT }) + line(a, m, { color: GREEN, width: 1.8 }) + dot(g, 3.4, MARK) + pl.label(g, "G") + pl.label(m, "M", { prefer: 90, cone: 75 }) + [[a, "A"], [b, "B"], [c, "C"]].map(([q, n]) => pl.label(q, n, { prefer: angOf(q, cc), cone: 75 })).join(""), "무게중심");
  const md = 3 * randomInt(2, 8);
  if (kind === "median") return problem({ prompt: `점 G는 삼각형 ABC의 무게중심이고 M은 변 BC의 중점입니다. AM = ${md}cm일 때, AG의 길이를 구하세요.`, subtype: "centroid", html, answer: `${md * 2 / 3}cm`, solution: `무게중심은 중선을 꼭짓점 쪽에서 2 : 1로 나눕니다. AG = AM × 2 ÷ 3 = ${md} × 2 ÷ 3 = ${md * 2 / 3}cm입니다.`, family: "centroid-median" });
  const gm = randomInt(2, 9);
  return problem({ prompt: `점 G는 삼각형 ABC의 무게중심이고 M은 변 BC의 중점입니다. GM = ${gm}cm일 때, AM의 길이를 구하세요.`, subtype: "centroid", html, answer: `${gm * 3}cm`, solution: `AG : GM = 2 : 1이므로 AG = ${gm * 2}cm이고 AM = AG + GM = ${gm * 2} + ${gm} = ${gm * 3}cm입니다.`, family: "centroid-gm" });
}

// 14. 무게중심과 넓이 — 중선이 넓이를 이등분, 무게중심은 세 삼각형(각 S÷3)과 여섯 삼각형(각 S÷6)으로 나눈다
function c4CentroidArea({ difficulty = 2 }) {
  const S = 6 * randomInt(3, 16), kind = difficulty <= 1 ? "gbc" : sample(["gbc", "gbm", "quad", "pa"]);
  const A = P(1.5, 5), B = P(0, 0), C = P(7, 0), M = mid(B, C), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3), N = mid(A, C), Lp = mid(A, B);
  const f = fitter([A, B, C], 260, 210, 30), a = f(A), b = f(B), c = f(C), g = f(G), m = f(M), n = f(N), l = f(Lp), cc = centroid([a, b, c]);
  const shade = { gbc: [g, b, c], gbm: [g, b, m], quad: [g, m, c, n], pa: [g, a, l] }[kind];
  const pl = placer(260, 210).poly([a, b, c]).seg(a, m).seg(b, n).seg(c, l).dot(g, 3.2).dot(m, 2).dot(n, 2).dot(l, 2);
  const html = svg(260, 210, poly([a, b, c], { fill: "none" }) + poly(shade, { fill: YELLOW, color: MARK, width: 1.8 }) + line(a, m, { color: GREEN, width: 1.4 }) + line(b, n, { color: GREEN, width: 1.4 }) + line(c, l, { color: GREEN, width: 1.4 }) + dot(g, 3.2, MARK)
    + pl.label(g, "G", { size: 13 }) + [[m, "M"], [n, "N"], [l, "L"]].map(([q, t]) => pl.label(q, t, { size: 13, prefer: angOf(q, cc), cone: 75 })).join("") + [[a, "A"], [b, "B"], [c, "C"]].map(([q, t]) => pl.label(q, t, { prefer: angOf(q, cc), cone: 75 })).join(""), "무게중심과 넓이");
  const body = { gbc: [`삼각형 GBC`, S / 3, `무게중심 G는 삼각형 ABC를 넓이가 같은 세 삼각형(GAB, GBC, GCA)으로 나눕니다. 삼각형 GBC = ${S} ÷ 3 = ${S / 3}cm²입니다.`],
    gbm: [`삼각형 GBM(M은 BC의 중점)`, S / 6, `삼각형 GBC = ${S} ÷ 3 = ${S / 3}cm²이고, 중점 M은 이 삼각형의 넓이를 반으로 나누므로 삼각형 GBM = ${S / 3} ÷ 2 = ${S / 6}cm²입니다.`],
    quad: [`사각형 GMCN(M, N은 각각 BC, CA의 중점)`, S / 3, `사각형 GMCN은 삼각형 GMC와 GCN으로 이루어지고 각각 ${S} ÷ 6 = ${S / 6}cm²이므로 합은 ${S / 3}cm²입니다.`],
    pa: [`삼각형 GAL(L은 AB의 중점)`, S / 6, `삼각형 GAB = ${S} ÷ 3 = ${S / 3}cm²이고 중점 L이 반으로 나누므로 삼각형 GAL = ${S / 6}cm²입니다.`] }[kind];
  return problem({ prompt: `점 G는 넓이가 ${S}cm²인 삼각형 ABC의 무게중심이고, M, N, L은 각각 BC, CA, AB의 중점입니다. 색칠한 ${body[0]}의 넓이를 구하세요.`, subtype: "centroid", html, answer: `${num(body[1])}cm²`, solution: body[2], family: `centroid-area-${kind}` });
}

// 15. 사다리꼴의 두 변의 중점을 이은 선분
function c4TrapezoidMidline({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "mid" : sample(["mid", "perp", "diag"]);
  const a = 2 * randomInt(2, 6), b = a + 2 * randomInt(2, 7);
  if (kind === "perp") {
    const phi = sample([50, 60, 70, 110]), Pp = P(b / 2 + (b / 2) * Math.cos(phi * Math.PI / 180), (b / 2) * Math.sin(phi * Math.PI / 180)), s = a / b;
    const B = P(0, 0), C = P(b, 0), A = lerp(Pp, B, s), D = lerp(Pp, C, s);
    guard(dist(A, D), a, "AD"); guard(angleAt(Pp, B, C), 90, "직각");
    const E = mid(A, D), F = mid(B, C);
    guard(dist(E, F), (b - a) / 2, "EF");
    const fit = fitter([A, B, C, D], 270, 200, 30), p = fit(A), q = fit(B), r = fit(C), s2 = fit(D), e = fit(E), ff = fit(F), cc = centroid([p, q, r, s2]);
    const html = svg(270, 200, poly([p, q, r, s2], { fill: SOFT }) + line(e, ff, { color: MARK, width: 1.8 }) + dot(e, 3, MARK) + dot(ff, 3, MARK) + text(e.x, e.y - 13, "E", { size: 14, weight: 700 }) + text(ff.x, ff.y + 15, "F", { size: 14, weight: 700 }) + names([[p, "A"], [q, "B"], [r, "C"], [s2, "D"]], cc), "∠B + ∠C = 90°인 사다리꼴");
    return problem({ prompt: `AD ∥ BC인 사다리꼴 ABCD에서 ∠B + ∠C = 90°이고 AD = ${a}cm, BC = ${b}cm입니다. E, F가 각각 AD, BC의 중점일 때, 선분 EF의 길이를 구하세요.`, subtype: "trapezoid", html, answer: `${(b - a) / 2}cm`, solution: `AB와 DC를 연장해 만나는 점을 P라 하면 ∠B + ∠C = 90°이므로 ∠P = 90°입니다. 직각삼각형 PBC에서 PF는 빗변의 중점까지의 길이라 PF = BC ÷ 2 = ${b / 2}cm, 직각삼각형 PAD에서 PE = AD ÷ 2 = ${a / 2}cm입니다. P, E, F는 한 직선 위에 있으므로 EF = PF − PE = ${b / 2} − ${a / 2} = ${(b - a) / 2}cm입니다.`, family: "trapezoid-perp" });
  }
  const h = randomInt(3, 6), Bp = P(0, 0), Cp = P(b, 0), Ap = P(randomInt(0, 3), h), Dp = P(Ap.x + a, h), E = mid(Ap, Bp), Fq = mid(Dp, Cp);
  const fit = fitter([Ap, Bp, Cp, Dp], 270, 190, 30), p = fit(Ap), q = fit(Bp), r = fit(Cp), s2 = fit(Dp), e = fit(E), ff = fit(Fq), cc = centroid([p, q, r, s2]);
  if (kind === "mid") {
    const html = svg(270, 190, poly([p, q, r, s2], { fill: SOFT }) + line(e, ff, { color: MARK, width: 1.8 }) + dot(e, 3, MARK) + dot(ff, 3, MARK) + text(e.x - 12, e.y, "E", { size: 14, weight: 700 }) + text(ff.x + 12, ff.y, "F", { size: 14, weight: 700 }) + names([[p, "A"], [q, "B"], [r, "C"], [s2, "D"]], cc), "사다리꼴의 중점연결");
    return problem({ prompt: `AD ∥ BC인 사다리꼴 ABCD에서 E, F는 각각 변 AB, DC의 중점입니다. AD = ${a}cm, BC = ${b}cm일 때, EF의 길이를 구하세요.`, subtype: "trapezoid", html, answer: `${(a + b) / 2}cm`, solution: `대각선 AC를 그어 EF와 만나는 점을 G라 하면 삼각형 ABC에서 EG = BC ÷ 2 = ${b / 2}cm, 삼각형 CDA에서 GF = AD ÷ 2 = ${a / 2}cm입니다. EF = ${b / 2} + ${a / 2} = ${(a + b) / 2}cm입니다. (사다리꼴의 두 변의 중점을 이은 선분은 윗변과 아랫변의 합의 반입니다.)`, family: "trapezoid-mid" });
  }
  const G1 = lerp(E, Fq, 0), html = svg(270, 190, poly([p, q, r, s2], { fill: SOFT }) + line(p, r, { color: GREEN, width: 1.4 }) + line(q, s2, { color: GREEN, width: 1.4 }) + line(e, ff, { color: MARK, width: 1.8, dash: "4 3" }) + names([[p, "A"], [q, "B"], [r, "C"], [s2, "D"]], cc), "사다리꼴의 대각선과 중점연결");
  const Eq = mid(Ap, Bp), Fq2 = mid(Dp, Cp);
  const X = meet(Ap, Cp, Eq, Fq2), Y = meet(Bp, Dp, Eq, Fq2);
  guard(dist(X, Y), (b - a) / 2, "대각선 사이");
  return problem({ prompt: `AD ∥ BC인 사다리꼴 ABCD에서 변 AB, DC의 중점을 지나는 선분 EF가 대각선 AC, BD와 만나는 점을 각각 X, Y라 합니다. AD = ${a}cm, BC = ${b}cm일 때, XY의 길이를 구하세요.`, subtype: "trapezoid", html, answer: `${(b - a) / 2}cm`, solution: `삼각형 ABC에서 EX = BC ÷ 2 = ${b / 2}cm이고 삼각형 ABD에서 EY = AD ÷ 2 = ${a / 2}cm입니다. X와 Y는 같은 직선 EF 위에 있으므로 XY = EX − EY = ${b / 2} − ${a / 2} = ${(b - a) / 2}cm입니다.`, family: "trapezoid-diag" });
}

// 16. 좌표평면 위의 무게중심 — G = ((x₁+x₂+x₃)÷3, (y₁+y₂+y₃)÷3)
function c4CentroidCoord({ difficulty = 2 }) {
  for (let tries = 0; tries < 400; tries += 1) {
    const pts = [P(randomInt(0, 3), randomInt(0, 2)), P(randomInt(5, 9), randomInt(0, 3)), P(randomInt(1, 8), randomInt(5, 9))];
    const sx = pts.reduce((a, p) => a + p.x, 0), sy = pts.reduce((a, p) => a + p.y, 0);
    if (sx % 3 || sy % 3) continue;
    const area2 = Math.abs((pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) - (pts[2].x - pts[0].x) * (pts[1].y - pts[0].y));
    if (area2 < 8) continue;
    const G = P(sx / 3, sy / 3), kind = difficulty <= 1 ? "g" : sample(["g", "missing", "sum"]);
    const W = 280, H = 230, f = fitter([P(0, 0), P(10, 10), ...pts], W, H, 30), sc = dist(f(P(0, 0)), f(P(1, 0))), o = f(P(0, 0));
    const q = pts.map(f), g = f(G), nm = ["A", "B", "C"], cc = centroid(q);
    const axes = line(o, f(P(10, 0)), { color: LIGHT, width: 1.4 }) + line(o, f(P(0, 10)), { color: LIGHT, width: 1.4 }) + text(f(P(10.4, 0)).x, f(P(10.4, 0)).y, "x", { size: 13, color: LIGHT }) + text(f(P(0, 10.5)).x, f(P(0, 10.5)).y, "y", { size: 13, color: LIGHT });
    const coordLabels = (hide = -1) => q.map((p, i) => text(p.x + (p.x - cc.x) / (dist(p, cc) || 1) * 26, p.y + (p.y - cc.y) / (dist(p, cc) || 1) * 18, i === hide ? `${nm[i]}( ? )` : `${nm[i]}(${pts[i].x}, ${pts[i].y})`, { size: 12, weight: 700 })).join("");
    const hideI = kind === "missing" ? randomInt(0, 2) : -1;
    const html = svg(W, H, axes + poly(q, { fill: SOFT }) + (kind === "missing" ? "" : "") + dot(g, 3.4, MARK) + text(g.x + 10, g.y + 9, "G", { size: 13, weight: 700, color: MARK }) + coordLabels(hideI), "좌표평면 위의 삼각형");
    if (kind === "g") { const ax = sample(["x", "y"]); return problem({ prompt: `좌표평면 위의 세 점 A(${pts[0].x}, ${pts[0].y}), B(${pts[1].x}, ${pts[1].y}), C(${pts[2].x}, ${pts[2].y})로 이루어진 삼각형 ABC의 무게중심 G의 ${ax}좌표를 구하세요.`, subtype: "centroid-coord", html, answer: `${G[ax]}`, solution: `무게중심의 ${ax}좌표는 세 꼭짓점의 ${ax}좌표를 더해 3으로 나눈 값입니다. ${ax} = (${pts.map((p) => p[ax]).join(" + ")}) ÷ 3 = ${G[ax]}입니다. (G(${G.x}, ${G.y}))`, family: "centroid-coord-g" }); }
    if (kind === "missing") {
      const k = hideI, others = [0, 1, 2].filter((i) => i !== k), ax = sample(["x", "y"]), sum = ax === "x" ? sx : sy, Gv = G[ax];
      return problem({ prompt: `삼각형 ABC의 무게중심이 G(${G.x}, ${G.y})이고 ${others.map((i) => `${nm[i]}(${pts[i].x}, ${pts[i].y})`).join(", ")}일 때, 점 ${nm[k]}의 ${ax}좌표를 구하세요.`, subtype: "centroid-coord", html, answer: `${pts[k][ax]}`, solution: `세 꼭짓점의 ${ax}좌표의 합은 ${Gv} × 3 = ${sum}입니다. ${nm[k]}의 ${ax}좌표 = ${sum} − ${others.map((i) => pts[i][ax]).join(" − ")} = ${pts[k][ax]}입니다.`, family: "centroid-coord-missing" });
    }
    return problem({ prompt: `좌표평면 위의 삼각형 ABC의 세 꼭짓점이 A(${pts[0].x}, ${pts[0].y}), B(${pts[1].x}, ${pts[1].y}), C(${pts[2].x}, ${pts[2].y})일 때, 무게중심 G의 x좌표와 y좌표의 합을 구하세요.`, subtype: "centroid-coord", html, answer: `${G.x + G.y}`, solution: `G(${G.x}, ${G.y})이므로 x좌표와 y좌표의 합은 ${G.x} + ${G.y} = ${G.x + G.y}입니다. (x = (${pts.map((p) => p.x).join(" + ")}) ÷ 3, y = (${pts.map((p) => p.y).join(" + ")}) ÷ 3)`, family: "centroid-coord-sum" });
  }
  throw new Error("c4CentroidCoord");
}

export const COURSE4_G1_GENERATORS = plainText({
  c4CircumAngle, c4ChordCross, c4TangentCircle, c4CircumQuad, c4DiameterChords,
  c4IncenterAngle, c4IncircleTangent, c4IncircleRadius, c4IncenterParallel, c4CircumIncenter,
  c4TangentSecant, c4Projection, c4CentroidRatio, c4CentroidArea, c4CentroidCoord, c4TrapezoidMidline
});
export const COURSE4_G1_TYPE_ROWS = [
  ["c4-circum-angle", "geometry", "삼각형의 외심", "외심과 중심각·원주각", "c4CircumAngle"],
  ["c4-chord-cross", "geometry", "삼각형의 외심", "원 밖에서 만나는 두 직선의 각", "c4ChordCross"],
  ["c4-tangent-circle", "geometry", "삼각형의 외심", "접선과 접현각", "c4TangentCircle"],
  ["c4-circumscribed-quad", "geometry", "삼각형의 외심", "원에 외접하는 사각형", "c4CircumQuad"],
  ["c4-diameter-chords", "geometry", "삼각형의 외심", "지름의 두 끝에서 그은 두 현", "c4DiameterChords"],
  ["c4-incenter-angle", "geometry", "삼각형의 내심", "내심과 각", "c4IncenterAngle"],
  ["c4-incircle-tangent", "geometry", "삼각형의 내심", "내접원과 접선의 길이", "c4IncircleTangent"],
  ["c4-incircle-radius", "geometry", "삼각형의 내심", "내접원의 반지름과 넓이", "c4IncircleRadius"],
  ["c4-incenter-parallel", "geometry", "삼각형의 내심", "내심을 지나 밑변에 평행한 선분", "c4IncenterParallel"],
  ["c4-circum-incenter", "geometry", "삼각형의 내심", "외심과 내심의 각", "c4CircumIncenter"],
  ["c4-tangent-secant", "geometry", "사영정리와 닮음", "접선과 할선", "c4TangentSecant"],
  ["c4-projection", "geometry", "사영정리와 닮음", "직각삼각형의 사영정리", "c4Projection"],
  ["c4-centroid-ratio", "geometry", "무게중심과 사다리꼴", "무게중심과 중선의 비", "c4CentroidRatio"],
  ["c4-centroid-area", "geometry", "무게중심과 사다리꼴", "무게중심과 넓이", "c4CentroidArea"],
  ["c4-centroid-coord", "geometry", "무게중심과 사다리꼴", "좌표평면 위의 무게중심", "c4CentroidCoord"],
  ["c4-trapezoid-midline", "geometry", "무게중심과 사다리꼴", "사다리꼴의 중점연결", "c4TrapezoidMidline"]
];
export const COURSE4_G1_GUIDES = Object.freeze({
  "c4-circum-angle": "외심에서 세 꼭짓점까지의 거리가 같아 만들어진 이등변삼각형의 밑각을 따라갑니다. 중심각은 원주각의 2배.",
  "c4-chord-cross": "원 밖에서 만난 각은 (먼 호의 중심각 − 가까운 호의 중심각) ÷ 2.",
  "c4-tangent-circle": "접선은 접점의 반지름에 수직, 접선과 현이 이루는 각은 그 호의 원주각과 같습니다.",
  "c4-circumscribed-quad": "한 점에서 원에 그은 두 접선의 길이는 같다 — 마주 보는 두 변의 합이 서로 같습니다.",
  "c4-diameter-chords": "반원의 원주각은 90° — 두 현이 만난 각은 두 호의 원주각을 더합니다.",
  "c4-incenter-angle": "내심은 각의 이등분선의 교점 — ∠BIC = 90° + ∠A ÷ 2.",
  "c4-incircle-tangent": "접선의 길이가 같아 세 변이 x + y, y + z, z + x — 세 식을 더해 x + y + z를 먼저 구합니다.",
  "c4-incircle-radius": "넓이 = 둘레 × 내접원의 반지름 ÷ 2. 직각삼각형은 r = (두 직각변의 합 − 빗변) ÷ 2.",
  "c4-incenter-parallel": "내심을 지나는 평행선은 PQ = BP + CQ. 닮음으로 비를 세워도 됩니다.",
  "c4-circum-incenter": "∠BOC = 2∠A, ∠BIC = 90° + ∠A ÷ 2를 비에 넣어 ∠A를 구합니다.",
  "c4-tangent-secant": "접선과 할선에서는 PT² = PA × PB.",
  "c4-projection": "직각삼각형의 높이를 내려 만든 세 삼각형은 닮음 — AB² = BH × BC, AH² = BH × HC.",
  "c4-centroid-ratio": "무게중심은 중선을 꼭짓점 쪽에서 2 : 1로 나눕니다. 직각삼각형에서는 빗변의 중점이 세 꼭짓점에서 같은 거리.",
  "c4-centroid-area": "무게중심은 삼각형을 넓이가 같은 세 삼각형(또는 여섯 삼각형)으로 나눕니다.",
  "c4-centroid-coord": "무게중심의 좌표는 세 꼭짓점의 x좌표끼리, y좌표끼리 더해 3으로 나눈 값입니다.",
  "c4-trapezoid-midline": "사다리꼴의 두 변의 중점을 이은 선분 = (윗변 + 아랫변) ÷ 2, 두 대각선 사이 구간 = (아랫변 − 윗변) ÷ 2."
});
