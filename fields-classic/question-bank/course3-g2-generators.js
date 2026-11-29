// 3과정 G2 「원과 사이클로이드」 교재(N20 신판) 유사문제 생성기. 약속은 G1 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다. 원주율이 들어가는 답은 π를 남긴 꼴(「12π」「(50π − 100)」)로 쓴다.
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, YELLOW, PALE, R, P, add, sub, mul, lerp, dist, polar, rot, meet, angleAt, foot, near, gcd, Q, q, num, mixedText,
  problem, svg, text, line, poly, circle, dot, fitter, angleMark, rightMark, tick, nameOut, names, centroid, dim, deg, ringAt, outLabel } from "./course3-kit.js?v=20261129i";

// ── π 글 ──
const piText = (coef) => { coef = q(coef); if (coef.n === 0) return "0"; const c = coef.int ? (coef.n === 1 ? "" : String(coef.n)) : `${coef.n}/${coef.d}`; return `${c}π`; };
const piMinus = (a, b) => { a = q(a); b = q(b); return b.n === 0 ? piText(a) : `(${piText(a)} − ${b.int ? b.n : `${b.n}/${b.d}`})`; };
const arcSvg = (c, r, a1, a2, { color = INK, width = 2, fill = "none", pie = false } = {}) => {   // 그림 좌표, 수학 방향 a1 → a2(반시계)
  const p1 = P(c.x + r * Math.cos(a1 * R), c.y - r * Math.sin(a1 * R)), p2 = P(c.x + r * Math.cos(a2 * R), c.y - r * Math.sin(a2 * R));
  const span = ((a2 - a1) % 360 + 360) % 360, big = span > 180 ? 1 : 0;
  return pie ? `<path d="M ${c.x} ${c.y} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${big} 0 ${p2.x} ${p2.y} Z" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`
    : `<path d="M ${p1.x} ${p1.y} A ${r} ${r} 0 ${big} 0 ${p2.x} ${p2.y}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`;
};
const semicircle = (p, s, toward, away = true, { fill = "none", color = INK, width = 1.8 } = {}) => {
  const m = lerp(p, s, 0.5), rr = dist(p, s) / 2, a0 = Math.atan2(p.y - m.y, p.x - m.x);
  const side = (toward.x - m.x) * -(s.y - p.y) + (toward.y - m.y) * (s.x - p.x) > 0 ? 1 : -1, dir = away ? side : -side;
  const pts = Array.from({ length: 41 }, (_, k) => { const t = a0 + dir * Math.PI * k / 40; return `${(m.x + rr * Math.cos(t)).toFixed(1)},${(m.y + rr * Math.sin(t)).toFixed(1)}`; });
  return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`;
};
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29]];

// ════ 1단원 원과 부채꼴 ════
// 1. 원의 둘레와 넓이(원주율 π)
function c3CircleMeasure({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["basic", "split"]) : sample(["basic", "split", "track", "rope", "cone", "roller", "hexagon", "squares"]);
  const o = P(110, 105);
  if (kind === "basic") {
    const byD = Math.random() < 0.5, r = randomInt(2, 12), ask = difficulty >= 3 ? "both" : sample(["round", "area"]);
    const body = circle(o, 80, { fill: SOFT }) + dot(o) + text(o.x, o.y + (byD ? -14 : 14), "O", { size: 13, weight: 700 }) + (byD ? line(P(o.x - 80, o.y), P(o.x + 80, o.y), { color: GREEN }) + dim(P(o.x - 80, o.y), P(o.x + 80, o.y), P(o.x, o.y - 60), `${2 * r}cm`) : line(o, P(o.x + 80, o.y), { color: GREEN }) + dim(o, P(o.x + 80, o.y), P(o.x + 40, o.y - 40), `${r}cm`));
    const round = piText(2 * r), area = piText(r * r);
    return problem({
      prompt: `${byD ? `지름이 ${2 * r}cm` : `반지름이 ${r}cm`}인 원의 ${ask === "both" ? "둘레와 넓이를 각각" : ask === "round" ? "둘레를" : "넓이를"} 구하세요(원주율은 π).`,
      subtype: "circle", html: svg(220, 210, body, "원"), answer: ask === "both" ? `둘레 ${round}cm, 넓이 ${area}㎠` : ask === "round" ? `${round}cm` : `${area}㎠`,
      solution: `${byD ? `반지름은 ${2 * r} ÷ 2 = ${r}cm입니다. ` : ""}원의 둘레 = 지름 × π = ${2 * r} × π = ${round}cm, 원의 넓이 = π × 반지름 × 반지름 = π × ${r} × ${r} = ${area}㎠입니다.`,
      family: `circle-basic-${ask}`, meta: { r }
    });
  }
  if (kind === "split") {
    const n = sample([2, 3, 4]), parts = Array.from({ length: n }, () => randomInt(1, 4)), R0 = parts.reduce((s, v) => s + v, 0) * randomInt(1, 2);
    const unit = R0 * 2 / parts.reduce((s, v) => s + v, 0), ds = parts.map((v) => v * unit);
    let x = o.x - 90, body = circle(o, 90, { fill: "#fff" }) + line(P(o.x - 90, o.y), P(o.x + 90, o.y), { color: "#9aa8a0", dash: "4 4" });
    const sc = 180 / (2 * R0);
    ds.forEach((d) => { body += circle(P(x + d * sc / 2, o.y), d * sc / 2, { fill: "rgba(230,239,232,.8)", color: GREEN }); x += d * sc; });
    return problem({
      prompt: `반지름이 ${R0}cm인 원 안에, 중심이 모두 큰 원의 한 지름 위에 있는 작은 원 ${n}개를 지름 위에 빈틈없이 나란히 그렸습니다(작은 원의 지름은 ${ds.join("cm, ")}cm). 작은 원 ${n}개의 둘레의 합은 몇 cm인가요?`,
      subtype: "circle", html: svg(220, 210, body, "지름 위의 작은 원들"), answer: `${piText(2 * R0)}cm`,
      solution: `작은 원의 둘레는 (지름) × π이므로 합은 (${ds.join(" + ")}) × π입니다. 작은 원의 지름을 모두 더하면 큰 원의 지름 ${2 * R0}cm이므로 둘레의 합은 ${piText(2 * R0)}cm — 큰 원의 둘레와 같습니다.`,
      family: `circle-split-${n}`, meta: { R0 }
    });
  }
  if (kind === "track") {
    const w = randomInt(1, 4), straight = randomInt(5, 12) * 10, r = randomInt(15, 30);
    return problem({
      prompt: `양 끝이 반원인 운동장 트랙에서 두 사람이 한 바퀴씩 달립니다. 한 사람은 반지름 ${r}m인 안쪽 줄로, 다른 사람은 그보다 ${w}m 바깥 줄로 달리고, 곧은 길은 ${straight}m로 같습니다. 두 사람이 달린 거리의 차는 몇 m인가요?`,
      subtype: "circle", html: "", answer: `${piText(2 * w)}m`,
      solution: `곧은 길은 똑같으므로 차이는 양 끝 반원 두 개 — 원 한 개의 둘레 차이입니다. 2 × π × ${r + w} − 2 × π × ${r} = 2 × π × ${w} = ${piText(2 * w)}m입니다(곧은 길과 안쪽 반지름은 답에 상관없습니다).`,
      family: "circle-track", meta: { w }
    });
  }
  if (kind === "rope") {
    const g = randomInt(5, 60);
    return problem({
      prompt: `둥근 지구의 둘레를 꼭 맞게 감은 끈을 한 곳에서 잘라 ${num(6.28 * g)}cm만큼 이어 붙여 늘였습니다. 늘인 끈이 지구 둘레 어디서나 같은 간격으로 떠 있게 하면 끈과 땅 사이의 틈은 몇 cm인가요? (원주율은 3.14로 계산하세요.)`,
      subtype: "circle", html: "", answer: `${g}cm`,
      solution: `반지름이 틈만큼 늘면 둘레는 2 × 3.14 × (틈)만큼 늘어납니다. 2 × 3.14 × (틈) = ${num(6.28 * g)}이므로 틈 = ${num(6.28 * g)} ÷ 6.28 = ${g}cm입니다 — 지구의 크기와 상관없습니다.`,
      family: "circle-rope", meta: { g }
    });
  }
  if (kind === "cone") {
    const r = randomInt(2, 6), k = randomInt(3, 8), l = r * k;
    return problem({
      prompt: `밑면의 반지름이 ${r}cm이고 꼭짓점에서 밑면 둘레까지의 길이(모선)가 ${l}cm인 고깔을 꼭짓점을 중심으로 바닥에서 굴립니다. 고깔이 몇 바퀴 돌아야 처음 자리로 돌아오나요?`,
      subtype: "circle", html: "", answer: `${k}바퀴`,
      solution: `밑면 둘레가 굴러간 자취는 꼭짓점을 중심으로 반지름 ${l}cm인 원입니다. (큰 원의 둘레) ÷ (밑면의 둘레) = (2 × π × ${l}) ÷ (2 × π × ${r}) = ${l} ÷ ${r} = ${k}바퀴입니다.`,
      family: "circle-cone", meta: { r, l }
    });
  }
  if (kind === "roller") {
    const r = randomInt(2, 8), h = randomInt(10, 40);
    return problem({
      prompt: `반지름이 ${r}cm, 길이가 ${h}cm인 원기둥 모양 롤러에 페인트를 묻혀 한 바퀴 굴렸더니 직사각형 모양 자국이 생겼습니다. 자국의 넓이는 몇 ㎠인가요?`,
      subtype: "circle", html: "", answer: `${piText(2 * r * h)}㎠`,
      solution: `자국의 가로는 롤러가 한 바퀴 구른 거리 = 밑면의 둘레 2 × π × ${r} = ${piText(2 * r)}cm, 세로는 롤러의 길이 ${h}cm입니다. 넓이 = ${piText(2 * r)} × ${h} = ${piText(2 * r * h)}㎠입니다.`,
      family: "circle-roller", meta: { r, h }
    });
  }
  if (kind === "hexagon") {
    const s = randomInt(3, 15), V = Array.from({ length: 6 }, (_, k) => P(o.x + 80 * Math.cos((60 * k) * R), o.y - 80 * Math.sin((60 * k) * R)));
    const body = circle(o, 80, { fill: "#fff" }) + poly(V, { fill: SOFT }) + line(o, V[0], { color: GREEN, dash: "4 4" }) + line(o, V[1], { color: GREEN, dash: "4 4" }) + dot(o) + dim(V[0], V[1], o, `${s}cm`);
    return problem({
      prompt: `원 안에 정육각형을 꼭 맞게 그렸습니다(꼭짓점이 모두 원 위). 정육각형의 한 변이 ${s}cm일 때, 원의 둘레는 몇 cm인가요?`,
      subtype: "circle", html: svg(220, 210, body, "원에 꼭 맞는 정육각형"), answer: `${piText(2 * s)}cm`,
      solution: `원의 중심과 이웃한 두 꼭짓점을 이으면 중심각이 360 ÷ 6 = 60°인 이등변삼각형 — 세 각이 60°라 정삼각형입니다. 그래서 반지름 = 한 변 = ${s}cm, 원의 둘레 = 2 × π × ${s} = ${piText(2 * s)}cm입니다.`,
      family: "circle-hexagon", meta: { s }
    });
  }
  // squares: 한 변 a인 정사각형 안의 가장 큰 원, 그 안의 가장 큰 정사각형 — 원과 안쪽 정사각형 사이
  const a = randomInt(2, 9) * 2, r = a / 2;
  const sq = (h) => [P(o.x - h, o.y - h), P(o.x + h, o.y - h), P(o.x + h, o.y + h), P(o.x - h, o.y + h)];
  const body = poly(sq(85), { fill: "#fff" }) + circle(o, 85, { fill: YELLOW }) + poly([P(o.x, o.y - 85), P(o.x + 85, o.y), P(o.x, o.y + 85), P(o.x - 85, o.y)], { fill: "#fff" }) + dim(sq(85)[3], sq(85)[2], o, `${a}cm`);
  return problem({
    prompt: `한 변이 ${a}cm인 정사각형 안에 가장 큰 원을 그리고, 그 원 안에 가장 큰 정사각형을 그렸습니다. 원 안에서 안쪽 정사각형 밖에 있는 색칠한 부분의 넓이는 몇 ㎠인가요?`,
    subtype: "circle", html: svg(220, 210, body, "정사각형 · 원 · 정사각형"), answer: `${piMinus(r * r, a * a / 2)}㎠`,
    solution: `원의 반지름은 ${a} ÷ 2 = ${r}cm라 원의 넓이는 ${piText(r * r)}㎠입니다. 안쪽 정사각형은 두 대각선이 원의 지름 ${a}cm인 마름모 꼴이라 넓이 = ${a} × ${a} ÷ 2 = ${a * a / 2}㎠입니다. 색칠한 부분 = ${piMinus(r * r, a * a / 2)}㎠입니다.`,
    family: "circle-squares", meta: { a }
  });
}
// 2. 부채꼴의 호의 길이와 넓이(중심각에 정비례)
function c3SectorMeasure({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "basic" : sample(["basic", "basic", "quarter", "ring", "touch", "through"]);
  const o = P(60, 170);
  if (kind === "basic") {
    const r = randomInt(3, 15), th = sample([30, 40, 45, 60, 72, 90, 120, 135, 150]), ask = difficulty >= 3 ? "both" : sample(["arc", "area"]);
    const arc = q(2 * r * th, 360), area = q(r * r * th, 360);
    const c = P(110, 150), body = arcSvg(c, 90, 0, th, { pie: true, fill: SOFT }) + angleMark(c, P(c.x + 1, c.y), P(c.x + Math.cos(th * R), c.y - Math.sin(th * R)), 22, `${th}°`, { color: INK, size: 13 }) + dim(c, P(c.x + 90, c.y), P(c.x + 45, c.y - 30), `${r}cm`);
    return problem({
      prompt: `반지름이 ${r}cm이고 중심각이 ${th}°인 부채꼴의 ${ask === "both" ? "호의 길이와 넓이를 각각" : ask === "arc" ? "호의 길이를" : "넓이를"} 구하세요.`,
      subtype: "sector", html: svg(220, 175, body, "부채꼴"), answer: ask === "both" ? `호 ${piText(arc)}cm, 넓이 ${piText(area)}㎠` : ask === "arc" ? `${piText(arc)}cm` : `${piText(area)}㎠`,
      solution: `부채꼴은 원을 ${th}/360만큼 자른 것입니다. 호의 길이 = 2 × π × ${r} × ${th}/360 = ${piText(arc)}cm, 넓이 = π × ${r} × ${r} × ${th}/360 = ${piText(area)}㎠입니다.`,
      family: `sector-basic-${ask}`, meta: { r, th }
    });
  }
  if (kind === "quarter") {
    const r = randomInt(2, 8) * 2;
    const c = P(40, 170), body = arcSvg(c, 130, 0, 90, { pie: true, fill: YELLOW }) + poly([c, P(c.x + 130, c.y), P(c.x, c.y - 130)], { fill: "#fff" }) + dim(c, P(c.x + 130, c.y), P(c.x + 60, c.y - 60), `${r}cm`) + rightMark(c, P(c.x + 1, c.y), P(c.x, c.y - 1), 10);
    return problem({
      prompt: `반지름이 ${r}cm이고 중심각이 90°인 부채꼴에서 두 반지름의 끝을 이은 선분으로 직각삼각형을 잘라 냈습니다. 남은 색칠한 활꼴의 넓이는 몇 ㎠인가요?`,
      subtype: "sector", html: svg(200, 190, body, "사분원과 활꼴"), answer: `${piMinus(r * r / 4, r * r / 2)}㎠`,
      solution: `사분원의 넓이 = π × ${r} × ${r} ÷ 4 = ${piText(r * r / 4)}㎠, 직각삼각형 = ${r} × ${r} ÷ 2 = ${r * r / 2}㎠입니다. 활꼴 = ${piMinus(r * r / 4, r * r / 2)}㎠입니다.`,
      family: "sector-quarter", meta: { r }
    });
  }
  if (kind === "ring") {
    const r1 = randomInt(2, 6), r2 = r1 + randomInt(2, 6), th = sample([60, 90, 120, 45, 30]);
    const area = q((r2 * r2 - r1 * r1) * th, 360);
    const c = P(40, 170), k = 150 / r2, body = arcSvg(c, r2 * k, 0, th, { pie: true, fill: YELLOW }) + arcSvg(c, r1 * k, 0, th, { pie: true, fill: "#fff" }) + dim(c, P(c.x + r1 * k, c.y), P(c.x + 10, c.y - 30), `${r1}cm`) + dim(P(c.x + r1 * k, c.y), P(c.x + r2 * k, c.y), P(c.x + 40, c.y - 30), `${r2 - r1}cm`) + text(c.x + 16, c.y - 30, `${th}°`, { size: 12 });
    return problem({
      prompt: `중심이 같고 중심각이 ${th}°인 두 부채꼴(반지름 ${r1}cm, ${r2}cm)의 사이에 있는 색칠한 부분의 넓이는 몇 ㎠인가요?`,
      subtype: "sector", html: svg(220, 190, body, "부채꼴 사이의 띠"), answer: `${piText(area)}㎠`,
      solution: `큰 부채꼴 − 작은 부채꼴 = π × (${r2} × ${r2} − ${r1} × ${r1}) × ${th}/360 = π × ${r2 * r2 - r1 * r1} × ${th}/360 = ${piText(area)}㎠입니다.`,
      family: "sector-ring", meta: { r1, r2, th }
    });
  }
  if (kind === "touch") {
    const n = sample([3, 4]), d = randomInt(2, 8) * 2, rr = d / 2, arcDeg = n === 3 ? 300 : 270, len = q(n * arcDeg * d, 360);
    const sc = 30, centers = n === 3 ? [P(80, 150), P(80 + 2 * sc, 150), P(80 + sc, 150 - Math.sqrt(3) * sc)] : [P(80, 150), P(80 + 2 * sc, 150), P(80 + 2 * sc, 150 - 2 * sc), P(80, 150 - 2 * sc)];
    const body = centers.map((c) => circle(c, sc, { fill: SOFT })).join("") + poly(centers, { color: GREEN, dash: "4 4", width: 1.4 });
    void rr;
    return problem({
      prompt: `지름이 ${d}cm인 원 ${n}개를 ${n === 3 ? "서로 맞닿게 세모꼴로" : "서로 맞닿게 네모꼴로(이웃한 원끼리만 닿게)"} 붙였습니다. ${n}개의 원을 둘러싼 바깥 둘레(원의 호만 따라감)의 길이는 몇 cm인가요?`,
      subtype: "sector", html: svg(240, 200, body, "맞닿은 원들"), answer: `${piText(len)}cm`,
      solution: `중심을 이으면 ${n === 3 ? "정삼각형(한 각 60°)" : "정사각형(한 각 90°)"}이고, 원마다 안쪽으로 들어간 ${360 - arcDeg}°를 뺀 ${arcDeg}°의 호가 바깥 둘레가 됩니다. ${n} × π × ${d} × ${arcDeg}/360 = ${piText(len)}cm입니다.`,
      family: `sector-touch-${n}`, meta: { d }
    });
  }
  // through: 반지름 r인 두 원이 서로의 중심을 지남 — 겹친 부분(렌즈)의 둘레 또는 바깥 둘레
  const r = randomInt(3, 15), outer = Math.random() < 0.5;
  const len = outer ? q(2 * 2 * r * 240, 360) : q(2 * 2 * r * 120, 360);
  const c1 = P(85, 100), c2 = P(145, 100), body = circle(c1, 60, { fill: outer ? SOFT : "#fff" }) + circle(c2, 60, { fill: outer ? SOFT : "#fff" }) + dot(c1) + dot(c2) + line(c1, c2, { color: GREEN, dash: "4 4" }) + dim(c1, c2, P(115, 160), `${r}cm`);
  return problem({
    prompt: `반지름이 ${r}cm인 두 원을 서로 상대의 중심을 지나도록 겹쳐 그렸습니다. ${outer ? "두 원을 합친 모양의 바깥 둘레" : "두 원이 겹친 부분의 둘레"}는 몇 cm인가요?`,
    subtype: "sector", html: svg(230, 200, body, "서로의 중심을 지나는 두 원"), answer: `${piText(len)}cm`,
    solution: `두 중심과 두 원이 만나는 한 점을 이으면 세 변이 모두 반지름이라 정삼각형 — 두 교점이 이루는 중심각은 60° × 2 = 120°입니다. ${outer ? `바깥 둘레는 원마다 360 − 120 = 240°의 호 둘: 2 × 2 × π × ${r} × 240/360 = ${piText(len)}cm` : `겹친 부분의 둘레는 원마다 120°의 호 둘: 2 × 2 × π × ${r} × 120/360 = ${piText(len)}cm`}입니다.`,
    family: `sector-through-${outer ? "outer" : "lens"}`, meta: { r }
  });
}
// 3. 다각형의 꼭짓점을 중심으로 한 원들 — 안쪽 부채꼴 중심각의 합 = 다각형의 내각의 합
function c3CentersSectors({ difficulty = 2 }) {
  const n = sample(difficulty <= 1 ? [3, 4] : [3, 4, 5, 6]), r = randomInt(1, 6), outside = difficulty >= 3 && Math.random() < 0.5;
  const sum = (n - 2) * 180, inside = q(r * r * sum, 360), out = q(r * r * n).sub(inside);
  const o = P(150, 140), V = Array.from({ length: n }, (_, k) => P(o.x + 80 * Math.cos((90 + 360 * k / n) * R), o.y - 80 * Math.sin((90 + 360 * k / n) * R))), cr = 80 * Math.sin(Math.PI / n) * 0.8;
  let body = poly(V, { fill: "#fff", color: GREEN });
  V.forEach((v, i) => {
    const a = V[(i + n - 1) % n], b = V[(i + 1) % n], da = Math.atan2(-(a.y - v.y), a.x - v.x) / R, db = Math.atan2(-(b.y - v.y), b.x - v.x) / R;
    let s0 = da, e0 = db; let span = ((e0 - s0) % 360 + 360) % 360; if (span > 180) { [s0, e0] = [db, da]; }
    body += circle(v, cr, { fill: outside ? YELLOW : "#fff", width: 1.4 }) + (outside ? arcSvg(v, cr, s0, e0, { pie: true, fill: "#fff", width: 1.4 }) : arcSvg(v, cr, s0, e0, { pie: true, fill: YELLOW, width: 1.4 })) + dot(v, 2.6);
  });
  const shape = { 3: "삼각형", 4: "사각형", 5: "오각형", 6: "육각형" }[n];
  return problem({
    prompt: `반지름이 ${r}cm인 원 ${n}개의 중심을 이어 ${shape}을 만들었습니다(원끼리는 겹치지 않음). ${outside ? "원 가운데 " + shape + " 밖에 있는" : shape + " 안에 들어간"} 색칠한 부분의 넓이의 합은 몇 ㎠인가요?`,
    subtype: "centers", html: svg(300, 290, body, `원의 중심을 이은 ${shape}`), answer: `${piText(outside ? out : inside)}㎠`,
    solution: `${shape} 안의 부채꼴 ${n}개는 반지름이 같고 중심각의 합이 ${shape}의 내각의 합 180 × (${n} − 2) = ${sum}°입니다. 모으면 π × ${r} × ${r} × ${sum}/360 = ${piText(inside)}㎠${outside ? `이고, 원 ${n}개 넓이 ${piText(r * r * n)}㎠에서 빼면 바깥 부분은 ${piText(out)}㎠` : ""}입니다.`,
    family: `centers-${n}-${outside ? "out" : "in"}`, meta: { n, r }
  });
}
// 4. 도형을 한 점을 중심으로 돌릴 때 지나간 부분(부채꼴로 바꾸기)
function c3RotateSweep({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "semi" : sample(["semi", "right", "segment"]);
  if (kind === "semi") {
    const r = randomInt(2, 9), th = sample([30, 40, 45, 60, 90, 20]), area = q(4 * r * r * th, 360);
    const A = P(40, 160), sc = 70, B = P(A.x + 2 * sc, A.y), B2 = P(A.x + 2 * sc * Math.cos(th * R), A.y - 2 * sc * Math.sin(th * R));
    const semi = (a, b, up) => { const m = lerp(a, b, 0.5); return `<path d="M ${a.x} ${a.y} A ${sc} ${sc} 0 0 ${up} ${b.x} ${b.y} Z" fill="rgba(255,255,255,.6)" stroke="${INK}" stroke-width="2"/>` + dot(m, 2.4); };
    const body = arcSvg(A, 2 * sc, 0, th, { pie: true, fill: YELLOW, color: "none" }) + semi(A, B, 1) + semi(A, B2, 1) + angleMark(A, B, B2, 26, `${th}°`, { color: INK, size: 12 }) + dim(A, B, P(A.x + sc, A.y - 40), `${2 * r}cm`) + nameOut(A, "A", P(A.x + 30, A.y - 10), 13);
    return problem({
      prompt: `지름이 ${2 * r}cm인 반원을 지름의 한 끝 A를 중심으로 ${th}° 돌렸습니다. 돌리기 전과 뒤의 두 반원과 그 사이에 생긴 색칠한 부분의 넓이는 몇 ㎠인가요? (색칠한 부분 = 반원이 지나간 자리에서 처음 반원을 뺀 곳)`,
      subtype: "sweep", html: svg(240, 190, body, "돌린 반원"), answer: `${piText(area)}㎠`,
      solution: `색칠한 부분 = (돌린 반원 + 부채꼴) − 처음 반원입니다. 두 반원은 넓이가 같아 지워지고, 남는 것은 반지름이 지름 ${2 * r}cm이고 중심각이 ${th}°인 부채꼴 = π × ${2 * r} × ${2 * r} × ${th}/360 = ${piText(area)}㎠입니다.`,
      family: "sweep-semi", meta: { r, th }
    });
  }
  if (kind === "right") {
    const [a, b] = sample([[3, 4], [4, 3], [5, 12], [6, 8], [8, 6], [5, 5], [4, 4]]), th = sample([30, 45, 60, 90, 120]);
    const area = q(a * a * th, 360);
    return problem({
      prompt: `∠B = 90°인 직각삼각형 ABC에서 AB = ${a}cm, BC = ${b}cm입니다. 이 삼각형을 꼭짓점 C를 중심으로 ${th}° 돌렸을 때, 변 AB가 지나간 부분의 넓이는 몇 ㎠인가요?`,
      subtype: "sweep", html: "", answer: `${piText(area)}㎠`,
      solution: `C에서 변 AB 위의 점까지 가장 가까운 점은 B(CB ⊥ AB), 가장 먼 점은 A입니다. 그래서 AB가 지나간 곳은 반지름 CA와 CB 사이의 띠 모양 부채꼴 — π × (CA × CA − CB × CB) × ${th}/360입니다. CA × CA − CB × CB = AB × AB = ${a * a}(피타고라스)이므로 넓이 = π × ${a * a} × ${th}/360 = ${piText(area)}㎠입니다.`,
      family: "sweep-right", meta: { a, b, th }
    });
  }
  const r1 = randomInt(1, 6), len = randomInt(2, 8), th = sample([60, 90, 120, 180, 45]), r2 = r1 + len, area = q((r2 * r2 - r1 * r1) * th, 360);
  return problem({
    prompt: `점 O에서 ${r1}cm 떨어진 곳부터 ${r2}cm 떨어진 곳까지 O를 향해 곧게 놓인 막대(길이 ${len}cm)를 O를 중심으로 ${th}° 돌렸습니다. 막대가 지나간 부분의 넓이는 몇 ㎠인가요?`,
    subtype: "sweep", html: "", answer: `${piText(area)}㎠`,
    solution: `막대가 지나간 곳은 반지름 ${r2}cm와 ${r1}cm인 두 부채꼴 사이입니다. π × (${r2 * r2} − ${r1 * r1}) × ${th}/360 = ${piText(area)}㎠입니다.`,
    family: "sweep-segment", meta: { r1, r2, th }
  });
}

// ════ 2단원 사이클로이드 ════
// 5. 굴러가는 원 — 중심이 움직인 거리
function c3RollingCircle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "line" : sample(["line", "around", "around", "plate"]);
  const r = randomInt(1, 6);
  if (kind === "line") {
    const n = randomInt(1, 4);
    return problem({
      prompt: `반지름이 ${r}cm인 원을 곧은 직선 위에서 미끄러지지 않게 ${n}바퀴 굴렸습니다. 원의 중심이 움직인 거리는 몇 cm인가요?`,
      subtype: "roll", html: "", answer: `${piText(2 * r * n)}cm`,
      solution: `미끄러지지 않고 한 바퀴 구르면 원은 둘레 2 × π × ${r}만큼 나아가고 중심도 같은 거리를 직선으로 갑니다. ${n}바퀴면 ${piText(2 * r * n)}cm입니다.`,
      family: "roll-line", meta: { r, n }
    });
  }
  if (kind === "plate") {
    const n = randomInt(1, 3);
    return problem({
      prompt: `반지름이 ${r}cm인 통나무 여러 개 위에 판을 올리고 밀었더니 통나무가 미끄러지지 않고 ${n}바퀴 굴렀습니다. 땅에 대해 판은 몇 cm 움직였나요?`,
      subtype: "roll", html: "", answer: `${piText(4 * r * n)}cm`,
      solution: `통나무의 중심은 땅에 대해 한 바퀴에 2 × π × ${r}만큼 가고, 판은 통나무 맨 위에 닿아 통나무에 대해 또 그만큼 뒤로 밀려 납니다. 그래서 판은 중심의 두 배 — 2 × 2 × π × ${r} × ${n} = ${piText(4 * r * n)}cm 움직입니다.`,
      family: "roll-plate", meta: { r, n }
    });
  }
  const shape = sample(["tri", "rect", "square"]);
  let P0, desc;
  if (shape === "tri") { const [a, b, c] = sample(TRIPLES.slice(0, 6)); P0 = a + b + c; desc = `세 변이 ${a}cm, ${b}cm, ${c}cm인 직각삼각형`; }
  else if (shape === "rect") { const w = randomInt(4, 12), h = randomInt(3, 9); P0 = 2 * (w + h); desc = `가로 ${w}cm, 세로 ${h}cm인 직사각형`; }
  else { const s = randomInt(3, 12); P0 = 4 * s; desc = `한 변이 ${s}cm인 정사각형`; }
  return problem({
    prompt: `반지름이 ${r}cm인 원이 ${desc}의 바깥쪽 둘레에 닿은 채 한 바퀴 돌아 처음 자리로 왔습니다. 원의 중심이 움직인 거리는 몇 cm인가요?`,
    subtype: "roll", html: "", answer: `(${P0} + ${piText(2 * r)})cm`,
    solution: `중심은 각 변을 따라 변의 길이만큼 곧게 가고, 꼭짓점에서는 반지름 ${r}cm인 원을 따라 돕니다. 꼭짓점에서 돈 각을 모두 더하면 바깥각의 합 360°라 원 한 바퀴 둘레 ${piText(2 * r)}cm입니다. 모두 ${P0} + ${piText(2 * r)}cm입니다.`,
    family: `roll-around-${shape}`, meta: { r, P0 }
  });
}
// 6. 원통 묶기 — 곧은 부분 + 원 한 바퀴
function c3BandTie({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["row2", "row3"]) : sample(["row2", "row3", "row4", "tri", "square", "hex"]);
  const r = randomInt(2, 10), d = 2 * r;
  const straight = { row2: 2 * d, row3: 4 * d, row4: 6 * d, tri: 3 * d, square: 4 * d, hex: 6 * d }[kind];
  const desc = { row2: "2개를 한 줄로", row3: "3개를 한 줄로", row4: "4개를 한 줄로", tri: "3개를 세모꼴로 맞닿게", square: "4개를 네모꼴로 맞닿게", hex: "7개를 가운데 1개, 둘레 6개로 맞닿게" }[kind];
  const sc = 16, cs = { row2: [[0, 0], [2, 0]], row3: [[0, 0], [2, 0], [4, 0]], row4: [[0, 0], [2, 0], [4, 0], [6, 0]], tri: [[0, 0], [2, 0], [1, Math.sqrt(3)]], square: [[0, 0], [2, 0], [2, 2], [0, 2]], hex: [[0, 0], ...Array.from({ length: 6 }, (_, k) => [2 * Math.cos(k * Math.PI / 3), 2 * Math.sin(k * Math.PI / 3)])] }[kind];
  const pts = cs.map(([x, y]) => P(x * sc, y * sc)), ext = pts.flatMap((p) => [P(p.x - sc, p.y - sc), P(p.x + sc, p.y + sc)]), f = fitter(ext, 240, 170, 12), body = pts.map((p) => circle(f(p), sc * f.scale, { fill: SOFT, width: 1.6 })).join("");
  return problem({
    prompt: `반지름이 ${r}cm인 원통 ${desc} 세워 놓고, 바깥을 끈으로 팽팽하게 한 바퀴 묶었습니다. 끈의 길이는 몇 cm인가요? (끈의 굵기와 매듭은 생각하지 않습니다.)`,
    subtype: "band", html: svg(240, 170, body, "묶은 원통(위에서 본 모양)"), answer: `(${straight} + ${piText(2 * r)})cm`,
    solution: `끈은 원통 사이에서는 곧게 가고(곧은 부분마다 길이는 지름 ${d}cm), 원통에 닿은 곳에서는 호를 따라 돕니다. 곧은 부분의 합은 ${straight}cm이고, 끈이 꺾여 도는 각을 모두 더하면 한 바퀴 360°라 호의 합은 원 하나의 둘레 ${piText(2 * r)}cm입니다. 끈 = ${straight} + ${piText(2 * r)}cm입니다.`,
    family: `band-${kind}`, meta: { r }
  });
}
// 7. 직사각형을 굴릴 때 한 꼭짓점이 그리는 길
function c3RollingRectangle({ difficulty = 2 }) {
  const [a, b, c] = sample(TRIPLES.slice(0, 7)), turns = difficulty >= 3 ? 2 : 1;
  // 한 바퀴(네 번 90° 굴림) 동안 한 꼭짓점은 반지름 a, c, b의 사분원을 하나씩 그린다(한 번은 받침점이라 움직이지 않음)
  const len = q((a + b + c) * turns, 2);
  return problem({
    prompt: `가로 ${b}cm, 세로 ${a}cm인 직사각형을 직선 위에서 한 꼭짓점을 받침으로 90°씩 미끄러지지 않게 굴려 ${turns === 1 ? "한" : "두"} 바퀴(${4 * turns}번 굴림) 돌렸습니다. 처음에 왼쪽 아래에 있던 꼭짓점이 그린 길의 길이는 몇 cm인가요? (직사각형의 대각선은 ${c}cm)`,
    subtype: "roll-rect", html: "", answer: `${piText(len)}cm`,
    solution: `한 번 굴릴 때 그 꼭짓점은 받침점을 중심으로 사분원(90°)을 그립니다. 네 번 굴리는 동안 받침점까지의 거리는 차례로 가로·대각선·세로가 되고 한 번은 자기가 받침점이라 움직이지 않습니다. 한 바퀴 = 2 × π × (${b} + ${c} + ${a}) ÷ 4 = ${piText(q(a + b + c, 2))}cm${turns === 2 ? `, 두 바퀴면 ${piText(len)}cm` : ""}입니다.`,
    family: `roll-rect-${turns}`, meta: { a, b }
  });
}
// 8. 울타리 꼭짓점에 묶인 송아지가 움직일 수 있는 넓이
function c3TetherArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "rect" : sample(["rect", "rect", "hexagon", "pentagon"]);
  if (kind === "rect") {
    let a, b, L; do { a = randomInt(3, 10); b = randomInt(3, 10); L = randomInt(Math.max(a, b) + 1, a + b); } while (L - a > b || L - b > a);
    const area = q(3 * L * L + (L - a) ** 2 + (L - b) ** 2, 4);
    return problem({
      prompt: `가로 ${a}m, 세로 ${b}m인 직사각형 울타리의 한 바깥 귀퉁이에 길이 ${L}m인 끈으로 송아지를 묶었습니다. 송아지는 울타리 안으로 들어갈 수 없습니다. 송아지가 움직일 수 있는 땅의 넓이는 몇 ㎡인가요?`,
      subtype: "tether", html: "", answer: `${piText(area)}㎡`,
      solution: `귀퉁이에서 울타리 밖으로는 반지름 ${L}m, 중심각 270°(원의 3/4)를 돌 수 있습니다. 끈이 울타리 두 변을 따라 꺾이면 남은 끈 ${L - a}m, ${L - b}m로 사분원을 하나씩 더 그립니다. 넓이 = π × (${L} × ${L} × 3/4 + ${L - a} × ${L - a} ÷ 4 + ${L - b} × ${L - b} ÷ 4) = ${piText(area)}㎡입니다.`,
      family: "tether-rect", meta: { a, b, L }
    });
  }
  const n = kind === "hexagon" ? 6 : 5, s = randomInt(2, 10), L = 2 * s;   // 끈은 한 변의 2배(이웃 꼭짓점에서 한 번만 꺾임)
  const inner = 180 - 360 / n, ext = 360 / n;
  const area = q((360 - inner) * L * L + 2 * ext * (L - s) ** 2, 360);
  return problem({
    prompt: `한 변이 ${s}m인 정${n === 6 ? "육" : "오"}각형 울타리의 한 꼭짓점 바깥에 길이 ${num(L)}m인 끈으로 송아지를 묶었습니다. 송아지가 울타리 밖에서 움직일 수 있는 땅의 넓이는 몇 ㎡인가요?`,
    subtype: "tether", html: "", answer: `${piText(area)}㎡`,
    solution: `꼭짓점에서 바깥으로는 반지름 ${num(L)}m, 중심각 360 − ${inner} = ${360 - inner}°의 부채꼴을 돕니다. 끈이 이웃한 두 꼭짓점에서 꺾이면 남은 끈 ${num(L - s)}m로 바깥각 ${ext}°의 부채꼴을 하나씩 더 그립니다. 넓이 = π × (${num(L * L)} × ${360 - inner}/360 + 2 × ${num((L - s) ** 2)} × ${ext}/360) = ${piText(area)}㎡입니다.`,
    family: `tether-${kind}`, meta: { s, L }
  });
}
// 9. 원이 도형의 둘레를 따라 한 바퀴 돌 때 지나간 넓이
function c3CirclePathArea({ difficulty = 2 }) {
  const shape = sample(difficulty <= 1 ? ["square", "rect"] : ["square", "rect", "tri", "equilateral"]), r = randomInt(1, 3);
  let P0, desc;
  if (shape === "square") { const s = randomInt(4, 12); P0 = 4 * s; desc = `한 변이 ${s}cm인 정사각형`; }
  else if (shape === "rect") { const w = randomInt(5, 14), h = randomInt(4, 10); P0 = 2 * (w + h); desc = `가로 ${w}cm, 세로 ${h}cm인 직사각형`; }
  else if (shape === "tri") { const [a, b, c] = sample(TRIPLES.slice(0, 6)); P0 = a + b + c; desc = `세 변이 ${a}cm, ${b}cm, ${c}cm인 직각삼각형`; }
  else { const s = randomInt(6, 15); P0 = 3 * s; desc = `한 변이 ${s}cm인 정삼각형`; }
  const ask = difficulty >= 3 ? "both" : "area", d = 2 * r;
  return problem({
    prompt: `반지름이 ${r}cm인 원이 ${desc}의 바깥쪽 둘레에 닿은 채 한 바퀴 돌았습니다. ${ask === "both" ? "원의 중심이 움직인 거리와 원이 지나간 부분의 넓이를 각각" : "원이 지나간 부분의 넓이를"} 구하세요.`,
    subtype: "path-area", html: "", answer: ask === "both" ? `거리 (${P0} + ${piText(2 * r)})cm, 넓이 (${P0 * d} + ${piText(d * d)})㎠` : `(${P0 * d} + ${piText(d * d)})㎠`,
    solution: `원이 지나간 곳은 변마다 (변의 길이) × (지름 ${d}cm)인 직사각형과, 꼭짓점마다 반지름 ${d}cm인 부채꼴입니다. 부채꼴의 중심각을 모두 더하면 360°라 원 하나(넓이 π × ${d} × ${d})가 됩니다. 넓이 = ${P0} × ${d} + ${piText(d * d)} = (${P0 * d} + ${piText(d * d)})㎠입니다.${ask === "both" ? ` 중심이 움직인 거리 = ${P0} + ${piText(2 * r)}cm입니다.` : ""}`,
    family: `path-area-${shape}-${ask}`, meta: { r, P0 }
  });
}
// 10. 겹친 두 도형 — 겹치지 않은 두 부분의 넓이의 차는 두 도형의 넓이의 차
function c3EqualAreaShift({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "diff" : sample(["diff", "equal", "equal2"]);
  if (kind === "diff") {
    const a = randomInt(3, 10) * 2, r = a + randomInt(-4, 4) * 2;
    if (r <= 0 || r === a) return c3EqualAreaShift({ difficulty });
    const k = 160 / Math.max(a, r), c = P(30, 175), body = `<rect x="${c.x}" y="${c.y - a * k}" width="${a * k}" height="${a * k}" fill="rgba(230,239,232,.7)" stroke="${INK}" stroke-width="2"/>` + arcSvg(c, r * k, 0, 90, { pie: true, fill: "rgba(255,241,191,.7)" }) + dim(c, P(c.x + a * k, c.y), P(c.x + a * k / 2, c.y - 40), `${a}cm`) + dim(c, P(c.x, c.y - r * k), P(c.x + 40, c.y - r * k / 2), `${r}cm`);
    return problem({
      prompt: `한 변이 ${a}cm인 정사각형과, 그 한 꼭짓점을 중심으로 하는 반지름 ${r}cm의 사분원을 겹쳐 그렸습니다. 정사각형에만 있는 부분과 사분원에만 있는 부분의 넓이의 차는 몇 ㎠인가요?`,
      subtype: "shift", html: svg(220, 195, body, "겹친 정사각형과 사분원"), answer: `${r * r / 4 * Math.PI > a * a ? piMinus(r * r / 4, a * a) : `(${a * a} − ${piText(r * r / 4)})`}㎠`,
      solution: `두 부분에 겹친 부분을 똑같이 더하면 정사각형과 사분원 전체가 됩니다. 그래서 두 부분의 넓이의 차 = 정사각형 − 사분원의 차 = |${a * a} − ${piText(r * r / 4)}|㎠입니다.`,
      family: "shift-diff", meta: { a, r }
    });
  }
  if (kind === "equal") {
    const r = randomInt(2, 9) * 2;
    return problem({
      prompt: `세로가 ${r}cm인 직사각형 ABCD의 꼭짓점 B를 중심으로 반지름 ${r}cm인 사분원을 직사각형과 겹쳐 그렸습니다. 직사각형에만 있는 부분과 사분원에만 있는 부분의 넓이가 같을 때, 직사각형의 가로는 몇 cm인가요?`,
      subtype: "shift", html: "", answer: `${piText(q(r, 4))}cm`,
      solution: `두 부분에 겹친 부분을 더하면 직사각형과 사분원이 되므로, 두 부분이 같으면 직사각형의 넓이 = 사분원의 넓이입니다. ${r} × (가로) = π × ${r} × ${r} ÷ 4이므로 가로 = ${piText(q(r, 4))}cm입니다.`,
      family: "shift-equal", meta: { r }
    });
  }
  const r = randomInt(2, 8);
  return problem({
    prompt: `지름이 ${2 * r}cm인 반원과, 그 지름을 밑변으로 하는 삼각형을 겹쳐 그렸습니다. 반원에만 있는 부분과 삼각형에만 있는 부분의 넓이가 같을 때, 삼각형의 높이는 몇 cm인가요?`,
    subtype: "shift", html: "", answer: `${piText(q(r, 2))}cm`,
    solution: `두 부분이 같으면 반원의 넓이 = 삼각형의 넓이입니다. π × ${r} × ${r} ÷ 2 = ${2 * r} × (높이) ÷ 2이므로 높이 = ${piText(q(r, 2))}cm입니다.`,
    family: "shift-equal2", meta: { r }
  });
}
// 11. 곡선으로 둘러싸인 부분(잎·꽃·귀퉁이)의 넓이
function c3CurvedRegion({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["corner", "leaf"]) : sample(["corner", "leaf", "flower", "semileaf"]);
  const a = randomInt(2, 10) * 2, A2 = a * a;
  const c = P(30, 185), k = 150 / a, S = (x, y) => P(c.x + x * k, c.y - y * k);
  const sq = `<rect x="${c.x}" y="${c.y - a * k}" width="${a * k}" height="${a * k}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  let body = sq, ans, sol;
  if (kind === "corner") {
    body = `<rect x="${c.x}" y="${c.y - a * k}" width="${a * k}" height="${a * k}" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>` + arcSvg(c, a * k, 0, 90, { pie: true, fill: "#fff" });
    ans = `(${A2} − ${piText(A2 / 4)})㎠`;
    sol = `정사각형 ${a} × ${a} = ${A2}㎠에서 사분원 π × ${a} × ${a} ÷ 4 = ${piText(A2 / 4)}㎠를 뺍니다. 색칠한 부분 = ${ans}입니다.`;
  } else if (kind === "leaf") {
    body += arcSvg(c, a * k, 0, 90, { pie: false, color: INK }) + arcSvg(S(a, a), a * k, 180, 270, { color: INK }) + `<path d="M ${S(a, 0).x} ${S(a, 0).y} A ${a * k} ${a * k} 0 0 0 ${S(0, a).x} ${S(0, a).y} A ${a * k} ${a * k} 0 0 0 ${S(a, 0).x} ${S(a, 0).y} Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>`;
    ans = `${piMinus(A2 / 2, A2)}㎠`;
    sol = `잎 모양은 사분원 둘이 겹친 곳입니다. 사분원 둘의 합 − 정사각형 = 2 × π × ${a} × ${a} ÷ 4 − ${A2} = ${ans}입니다.`;
  } else if (kind === "flower") {
    const h = a / 2;
    [[h, 0, 0, 180], [a, h, 90, 270], [h, a, 180, 360], [0, h, 270, 450]].forEach(([x, y, a1, a2]) => { body += arcSvg(S(x, y), h * k, a1, a2, { color: INK, width: 1.6, fill: "rgba(255,241,191,.55)" }); });
    ans = `${piMinus(A2 / 2, A2)}㎠`;
    sol = `정사각형의 네 변을 지름으로 안쪽에 반원 4개를 그리면 꽃잎은 반원끼리 겹친 곳입니다. 반원 4개의 합 − 정사각형 = 4 × π × ${h} × ${h} ÷ 2 − ${A2} = ${ans}입니다.`;
  } else {
    const h = a / 2;
    body += arcSvg(c, a * k, 0, 90, { color: INK }) + arcSvg(S(h, 0), h * k, 0, 180, { color: INK, fill: "#fff" }) + `<path d="M ${S(a, 0).x} ${S(a, 0).y} A ${a * k} ${a * k} 0 0 0 ${S(0, a).x} ${S(0, a).y} L ${c.x} ${c.y} L ${S(a, 0).x} ${S(a, 0).y} Z" fill="rgba(255,241,191,.55)" stroke="none"/>` + arcSvg(S(h, 0), h * k, 0, 180, { color: INK, fill: "#fff" });
    ans = `${piText(A2 / 8)}㎠`;
    sol = `사분원(π × ${a} × ${a} ÷ 4 = ${piText(A2 / 4)})에서 반지름의 반을 지름으로 하는 반원(π × ${h} × ${h} ÷ 2 = ${piText(A2 / 8)})을 빼면 ${ans}입니다.`;
  }
  const words = { corner: "한 꼭짓점을 중심으로 반지름이 한 변인 사분원을 그렸을 때, 사분원 밖의 색칠한 부분", leaf: "마주 보는 두 꼭짓점을 중심으로 반지름이 한 변인 사분원 두 개를 그렸을 때, 두 사분원이 겹친 잎 모양", flower: "네 변을 지름으로 안쪽에 반원 4개를 그렸을 때, 반원끼리 겹친 꽃잎 4장", semileaf: "한 꼭짓점을 중심으로 반지름이 한 변인 사분원을 그리고 그 아래 반지름을 지름으로 반원을 그렸을 때, 사분원 안에서 반원 밖의 색칠한 부분" }[kind];
  return problem({
    prompt: `한 변이 ${a}cm인 정사각형에서 ${words}의 넓이는 몇 ㎠인가요?`,
    subtype: "curved", html: svg(220, 200, body, "곡선으로 둘러싸인 부분"), answer: ans, solution: sol, family: `curved-${kind}`, meta: { a }
  });
}

// ════ 3단원 삼각형의 외심과 내심 ════
const triFig = (A, B, C, extra = "", label = "삼각형") => { const f = fitter([A, B, C], 260, 220), c = f(centroid([A, B, C])); return { f, c, frame: (more = "") => svg(260, 220, poly([f(A), f(B), f(C)], { fill: "#fff" }) + more + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], c) + extra, label) }; };
const triFromAngles = (A, B) => { const Cang = 180 - A - B, a = Math.sin(A * R), b = Math.sin(B * R); const Bp = P(0, 0), Cp = P(a, 0), Ap = polar(Bp, Math.sin(Cang * R), B); void b; return [Ap, Bp, Cp]; };
const circum = (A, B, C) => { const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y)); const ux = ((A.x ** 2 + A.y ** 2) * (B.y - C.y) + (B.x ** 2 + B.y ** 2) * (C.y - A.y) + (C.x ** 2 + C.y ** 2) * (A.y - B.y)) / d, uy = ((A.x ** 2 + A.y ** 2) * (C.x - B.x) + (B.x ** 2 + B.y ** 2) * (A.x - C.x) + (C.x ** 2 + C.y ** 2) * (B.x - A.x)) / d; return P(ux, uy); };
const incenter = (A, B, C) => { const a = dist(B, C), b = dist(C, A), c = dist(A, B), s = a + b + c; return P((a * A.x + b * B.x + c * C.x) / s, (a * A.y + b * B.y + c * C.y) / s); };
// 12. 외심과 각
function c3CircumcenterAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "center" : sample(["center", "base", "sum"]);
  let A0, B0; do { A0 = randomInt(10, 17) * 5; B0 = randomInt(10, 17) * 5; } while (180 - A0 - B0 <= 20 || 180 - A0 - B0 >= 90);
  const [A, B, C] = triFromAngles(A0, B0), O = circum(A, B, C), C0 = 180 - A0 - B0, { f, frame } = triFig(A, B, C);
  const segs = line(f(O), f(A), { color: GREEN }) + line(f(O), f(B), { color: GREEN }) + line(f(O), f(C), { color: GREEN }) + dot(f(O)) + text(f(O).x + 10, f(O).y - 8, "O", { size: 13, weight: 700 });
  if (kind === "center") {
    const ans = 2 * A0;
    if (!near(angleAt(O, B, C), ans, 1e-6)) return c3CircumcenterAngle({ difficulty });
    return problem({
      prompt: `점 O는 삼각형 ABC의 외심(세 꼭짓점에서 같은 거리에 있는 점)입니다. ∠BAC = ${A0}°일 때, ∠BOC는 몇 도인가요?`,
      subtype: "circumcenter", html: frame(segs + angleMark(f(A), f(B), f(C), 20, `${A0}°`, { color: INK, size: 12 }) + angleMark(f(O), f(B), f(C), 16, "?")), answer: deg(ans),
      solution: `OA = OB = OC라 세 삼각형 OAB, OBC, OCA는 모두 이등변삼각형입니다. AO를 늘여 보면 ∠BOC는 두 이등변삼각형의 바깥각의 합으로 ∠BAC의 2배가 됩니다(외접원의 중심각 = 원주각의 2배). ∠BOC = 2 × ${A0} = ${ans}°입니다.`,
      family: "circum-center", meta: { A0 }
    });
  }
  if (kind === "base") {
    const ans = 90 - A0;
    if (!near(angleAt(B, O, C), ans, 1e-6)) return c3CircumcenterAngle({ difficulty });
    return problem({
      prompt: `점 O는 삼각형 ABC의 외심입니다. ∠BAC = ${A0}°일 때, ∠OBC는 몇 도인가요?`,
      subtype: "circumcenter", html: frame(segs + angleMark(f(A), f(B), f(C), 20, `${A0}°`, { color: INK, size: 12 }) + angleMark(f(B), f(O), f(C), 26, "?")), answer: deg(ans),
      solution: `∠BOC = 2 × ${A0} = ${2 * A0}°이고 OB = OC라 △OBC는 이등변삼각형입니다. ∠OBC = (180 − ${2 * A0}) ÷ 2 = ${ans}°입니다.`,
      family: "circum-base", meta: { A0 }
    });
  }
  // sum: ∠OAB + ∠OBC + ∠OCA = 90°
  const x = 90 - A0 + 0, oab = 90 - C0, obc = 90 - A0, oca = 90 - B0;
  void x;
  if (!near(angleAt(A, O, B), oab, 1e-6) || !near(angleAt(C, O, A), oca, 1e-6)) return c3CircumcenterAngle({ difficulty });
  return problem({
    prompt: `점 O는 삼각형 ABC의 외심입니다. ∠OAB = ${oab}°, ∠OCA = ${oca}°일 때, ∠OBC는 몇 도인가요?`,
    subtype: "circumcenter", html: frame(segs + angleMark(f(A), f(O), f(B), 22, `${oab}°`, { color: INK, size: 11 }) + angleMark(f(C), f(A), f(O), 22, `${oca}°`, { color: INK, size: 11 }) + angleMark(f(B), f(O), f(C), 26, "?")), answer: deg(obc),
    solution: `OA = OB = OC라 이등변삼각형 세 개의 밑각이 ∠OAB = ∠OBA = ●, ∠OBC = ∠OCB = ▲, ∠OCA = ∠OAC = ■입니다. 삼각형의 세 각의 합 2 × (● + ▲ + ■) = 180°이므로 ● + ▲ + ■ = 90°, ∠OBC = 90 − ${oab} − ${oca} = ${obc}°입니다.`,
    family: "circum-sum", meta: { A0, B0 }
  });
}
// 13. 직각삼각형의 외심 = 빗변의 가운데 점
function c3CircumcenterRight({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "length" : sample(["length", "angle", "area"]);
  const [a, b, c] = sample(TRIPLES), B = P(0, 0), C = P(a, 0), A = P(0, b), M = lerp(A, C, 0.5), { f, frame } = triFig(A, B, C);
  const base = line(f(B), f(M), { color: GREEN }) + rightMark(f(B), f(A), f(C), 9) + dot(f(M)) + nameOut(f(M), "M", f(B), 13);
  if (kind === "length") return problem({
    prompt: `∠B = 90°인 직각삼각형 ABC에서 AB = ${b}cm, BC = ${a}cm, AC = ${c}cm입니다. 점 M이 빗변 AC의 가운데 점일 때, 선분 BM은 몇 cm인가요?`,
    subtype: "circum-right", html: frame(base + tick(f(A), f(M)) + tick(f(M), f(C))), answer: `${num(c / 2)}cm`,
    solution: `직각삼각형의 외심은 빗변의 가운데 점입니다(지름 위의 원주각이 90°라 빗변이 외접원의 지름). 그래서 MA = MB = MC = ${c} ÷ 2 = ${num(c / 2)}cm입니다.`,
    family: "circum-right-length", meta: { c }
  });
  if (kind === "angle") {
    const Cang = Math.round(Math.atan2(b, a) / R * 1000) / 1000, x = randomInt(4, 14) * 5;
    void Cang;
    // ∠C = x로 새로 그린다
    const C2 = P(1, 0), A2 = P(0, Math.tan(x * R)), M2 = lerp(A2, C2, 0.5), g = triFig(A2, B, C2);
    const ans = 180 - 2 * x;
    if (!near(angleAt(M2, B, C2), ans, 1e-6)) return c3CircumcenterRight({ difficulty });
    return problem({
      prompt: `∠B = 90°인 직각삼각형 ABC에서 ∠C = ${x}°이고 점 M은 빗변 AC의 가운데 점입니다. ∠BMC는 몇 도인가요?`,
      subtype: "circum-right", html: g.frame(line(g.f(B), g.f(M2), { color: GREEN }) + rightMark(g.f(B), g.f(A2), g.f(C2), 9) + nameOut(g.f(M2), "M", g.f(B), 13) + angleMark(g.f(C2), g.f(B), g.f(A2), 22, `${x}°`, { color: INK, size: 12 }) + angleMark(g.f(M2), g.f(B), g.f(C2), 16, "?")), answer: deg(ans),
      solution: `M은 외심이라 MB = MC — △MBC는 이등변삼각형이고 ∠MBC = ∠C = ${x}°입니다. ∠BMC = 180 − 2 × ${x} = ${ans}°입니다.`,
      family: "circum-right-angle", meta: { x }
    });
  }
  return problem({
    prompt: `∠B = 90°인 직각삼각형 ABC에서 AB = ${b}cm, BC = ${a}cm입니다. 빗변 AC의 가운데 점을 M이라 할 때, 삼각형 MBC의 넓이는 몇 ㎠인가요?`,
    subtype: "circum-right", html: frame(base + `<polygon points="${f(M).x},${f(M).y} ${f(B).x},${f(B).y} ${f(C).x},${f(C).y}" fill="rgba(255,241,191,.7)" stroke="none"/>`), answer: `${num(a * b / 4)}㎠`,
    solution: `BM은 삼각형 ABC를 밑변 AM = MC인 두 삼각형으로 나누므로 넓이가 반씩입니다. △MBC = ${b} × ${a} ÷ 2 ÷ 2 = ${num(a * b / 4)}㎠입니다.`,
    family: "circum-right-area", meta: { a, b }
  });
}
// 14. 내심과 각 — ∠BIC = 90° + ∠A의 반
function c3IncenterAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "bic" : sample(["bic", "back", "half"]);
  let A0, B0; do { A0 = randomInt(8, 22) * 4; B0 = randomInt(8, 20) * 4; } while (180 - A0 - B0 < 24);
  const [A, B, C] = triFromAngles(A0, B0), I = incenter(A, B, C), { f, frame } = triFig(A, B, C);
  const segs = line(f(I), f(B), { color: GREEN }) + line(f(I), f(C), { color: GREEN }) + line(f(I), f(A), { color: GREEN, dash: "4 4" }) + dot(f(I)) + text(f(I).x, f(I).y - 12, "I", { size: 13, weight: 700 });
  if (kind === "bic") {
    const ans = 90 + A0 / 2;
    if (!near(angleAt(I, B, C), ans, 1e-6)) return c3IncenterAngle({ difficulty });
    return problem({
      prompt: `점 I는 삼각형 ABC의 내심(세 변에서 같은 거리에 있는 점, 세 각의 이등분선이 만나는 점)입니다. ∠BAC = ${A0}°일 때, ∠BIC는 몇 도인가요?`,
      subtype: "incenter", html: frame(segs + angleMark(f(A), f(B), f(C), 20, `${A0}°`, { color: INK, size: 12 }) + angleMark(f(I), f(B), f(C), 14, "?")), answer: deg(ans),
      solution: `∠IBC + ∠ICB = (∠B + ∠C) ÷ 2 = (180 − ${A0}) ÷ 2 = ${(180 - A0) / 2}°입니다. ∠BIC = 180 − ${(180 - A0) / 2} = ${ans}° — 곧 90 + ${A0} ÷ 2입니다.`,
      family: "incenter-bic", meta: { A0 }
    });
  }
  if (kind === "back") {
    const bic = 90 + A0 / 2;
    return problem({
      prompt: `점 I는 삼각형 ABC의 내심이고 ∠BIC = ${bic}°입니다. ∠BAC는 몇 도인가요?`,
      subtype: "incenter", html: frame(segs + angleMark(f(I), f(B), f(C), 14, `${bic}°`, { color: INK, size: 11 }) + angleMark(f(A), f(B), f(C), 20, "?")), answer: deg(A0),
      solution: `∠BIC = 90 + ∠A ÷ 2이므로 ∠A ÷ 2 = ${bic} − 90 = ${bic - 90}°, ∠A = ${A0}°입니다.`,
      family: "incenter-back", meta: { A0 }
    });
  }
  const ibc = B0 / 2, ica = (180 - A0 - B0) / 2, ans = 90 - ibc - ica;
  if (!near(angleAt(A, I, B), ans, 1e-6)) return c3IncenterAngle({ difficulty });
  return problem({
    prompt: `점 I는 삼각형 ABC의 내심입니다. ∠IBC = ${ibc}°, ∠ICA = ${ica}°일 때, ∠IAB는 몇 도인가요?`,
    subtype: "incenter", html: frame(segs + angleMark(f(B), f(I), f(C), 26, `${ibc}°`, { color: INK, size: 11 }) + angleMark(f(C), f(A), f(I), 26, `${ica}°`, { color: INK, size: 11 }) + angleMark(f(A), f(B), f(I), 24, "?")), answer: deg(ans),
    solution: `내심은 세 각을 똑같이 나누므로 ∠A, ∠B, ∠C의 반을 모두 더하면 180 ÷ 2 = 90°입니다. ∠IAB = 90 − ${ibc} − ${ica} = ${ans}°입니다.`,
    family: "incenter-half", meta: { A0, B0 }
  });
}
// 15. 내접원의 반지름과 접선의 길이
function c3IncircleRadius({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["area", "right"]) : sample(["area", "right", "tangent", "tangent"]);
  if (kind === "right") {
    const [a, b, c] = sample(TRIPLES), r = (a + b - c) / 2;
    const B = P(0, 0), C = P(a, 0), A = P(0, b), I = incenter(A, B, C), { f, frame } = triFig(A, B, C);
    if (!near(I.x, r, 1e-9)) return c3IncircleRadius({ difficulty });
    return problem({
      prompt: `세 변이 ${a}cm, ${b}cm, ${c}cm인 직각삼각형의 내접원의 반지름은 몇 cm인가요?`,
      subtype: "incircle", html: frame(circle(f(I), r * f.scale, { color: GREEN, width: 1.6 }) + rightMark(f(B), f(A), f(C), 9) + dot(f(I))), answer: `${num(r)}cm`,
      solution: `직각 꼭짓점에서 내접원까지의 두 접선 길이는 반지름 r과 같고(정사각형이 생김), 다른 두 꼭짓점에서는 접선 길이끼리 같습니다. 빗변 = (${a} − r) + (${b} − r)이므로 r = (${a} + ${b} − ${c}) ÷ 2 = ${num(r)}cm입니다.`,
      family: "incircle-right", meta: { a, b, c }
    });
  }
  if (kind === "tangent") {
    let a, b, c; do { a = randomInt(5, 15); b = randomInt(5, 15); c = randomInt(5, 15); } while (a + b <= c || a + c <= b || b + c <= a || (a + b + c) % 2);
    const s = (a + b + c) / 2;
    return problem({
      prompt: `삼각형 ABC에서 BC = ${a}cm, CA = ${b}cm, AB = ${c}cm이고 내접원이 변 AB에 닿는 점을 D라 합니다. 선분 AD는 몇 cm인가요?`,
      subtype: "incircle", html: "", answer: `${s - a}cm`,
      solution: `한 점에서 원에 그은 두 접선의 길이는 같습니다. A, B, C에서의 접선 길이를 x, y, z라 하면 x + y = ${c}, y + z = ${a}, z + x = ${b}이고 세 식을 더해 반으로 나누면 x + y + z = ${s}입니다. AD = x = ${s} − ${a} = ${s - a}cm입니다.`,
      family: "incircle-tangent", meta: { a, b, c }
    });
  }
  const p = randomInt(10, 30) * 2, r = randomInt(2, 6), S = p * r / 2;
  return problem({
    prompt: `둘레가 ${p}cm인 삼각형의 넓이가 ${S}㎠입니다. 이 삼각형의 내접원의 반지름은 몇 cm인가요?`,
    subtype: "incircle", html: "", answer: `${r}cm`,
    solution: `내심 I와 세 꼭짓점을 이으면 삼각형은 높이가 모두 반지름 r인 삼각형 셋으로 나뉩니다. 넓이 = (세 변의 합) × r ÷ 2 = ${p} × r ÷ 2 = ${S}이므로 r = ${S} × 2 ÷ ${p} = ${r}cm입니다.`,
    family: "incircle-area", meta: { p, r }
  });
}
// 16. 방심(바깥각의 이등분선이 만나는 점)과 식으로 나타낸 각
function c3ExcenterAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "ex" : sample(["ex", "mix", "mix", "expr"]);
  const A0 = randomInt(8, 25) * 4;
  if (kind === "expr") {
    const k = sample([2, 3]);
    return problem({
      prompt: `삼각형 ABC에서 ∠B와 ∠C를 각각 ${k}등분한 선 가운데 변 BC에 가장 가까운 두 선이 만나는 점을 P라 합니다. ∠A = ${A0}°일 때, ∠BPC는 몇 도인가요?`,
      subtype: "excenter", html: "", answer: deg(180 - (180 - A0) / k),
      solution: `∠PBC + ∠PCB = (∠B + ∠C) ÷ ${k} = (180 − ${A0}) ÷ ${k} = ${num((180 - A0) / k)}°이므로 ∠BPC = 180 − ${num((180 - A0) / k)} = ${num(180 - (180 - A0) / k)}°입니다.`,
      family: `excenter-expr-${k}`, meta: { A0 }
    });
  }
  if (kind === "mix") return problem({
    prompt: `삼각형 ABC에서 ∠B의 이등분선과 ∠C의 바깥각의 이등분선이 점 D에서 만납니다. ∠A = ${A0}°일 때, ∠BDC는 몇 도인가요?`,
    subtype: "excenter", html: "", answer: deg(A0 / 2),
    solution: `∠C의 바깥각 = ∠A + ∠B이고 그 반이 ∠DCE(E는 BC를 늘인 쪽)입니다. 삼각형 DBC의 바깥각으로 보면 ∠DCE = ∠DBC + ∠BDC, 곧 (∠A + ∠B) ÷ 2 = ∠B ÷ 2 + ∠BDC입니다. 그래서 ∠BDC = ∠A ÷ 2 = ${A0 / 2}°입니다.`,
    family: "excenter-mix", meta: { A0 }
  });
  return problem({
    prompt: `삼각형 ABC에서 ∠B와 ∠C의 바깥각의 이등분선이 점 J에서 만납니다(J는 변 BC 바깥쪽). ∠A = ${A0}°일 때, ∠BJC는 몇 도인가요?`,
    subtype: "excenter", html: "", answer: deg(90 - A0 / 2),
    solution: `B, C에서의 바깥각은 각각 180 − ∠B, 180 − ∠C이고 그 반이 ∠JBC, ∠JCB입니다. ∠JBC + ∠JCB = (360 − ∠B − ∠C) ÷ 2 = (180 + ${A0}) ÷ 2 = ${90 + A0 / 2}°이므로 ∠BJC = 180 − ${90 + A0 / 2} = ${90 - A0 / 2}° — 곧 90 − ∠A ÷ 2입니다.`,
    family: "excenter-ex", meta: { A0 }
  });
}
// 17. 접선의 길이 — 원 밖의 한 점에서 그은 두 접선
function c3TangentLength({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "angle" : sample(["angle", "quad"]);
  if (kind === "angle") {
    const t = randomInt(8, 30) * 4, o = P(150, 110), r = 60, d = r / Math.sin(t / 2 * R), Pp = P(o.x - d, o.y);
    const A = P(o.x + r * Math.cos((180 - (90 - t / 2)) * R), o.y - r * Math.sin((180 - (90 - t / 2)) * R)), B = P(A.x, 2 * o.y - A.y);
    const body = circle(o, r, { fill: "#fff" }) + line(Pp, A) + line(Pp, B) + line(o, A, { color: GREEN }) + line(o, B, { color: GREEN }) + dot(o) + rightMark(A, Pp, o, 8) + rightMark(B, Pp, o, 8)
      + angleMark(Pp, A, B, 28, `${t}°`, { color: INK, size: 12 }) + angleMark(o, A, B, 18, "?") + text(Pp.x - 12, Pp.y, "P", { size: 14, weight: 700 }) + text(A.x, A.y - 12, "A", { size: 14, weight: 700 }) + text(B.x, B.y + 14, "B", { size: 14, weight: 700 }) + text(o.x + 12, o.y, "O", { size: 13, weight: 700 });
    if (Pp.x < 24) return c3TangentLength({ difficulty });
    return problem({
      prompt: `원 밖의 점 P에서 원 O에 그은 두 접선이 원과 점 A, B에서 만납니다. ∠APB = ${t}°일 때, ∠AOB는 몇 도인가요?`,
      subtype: "tangent", html: svg(260, 220, body, "원 밖의 점에서 그은 두 접선"), answer: deg(180 - t),
      solution: `접선은 접점을 지나는 반지름과 수직이라 ∠OAP = ∠OBP = 90°입니다. 사각형 OAPB의 네 각의 합은 360°이므로 ∠AOB = 360 − 90 − 90 − ${t} = ${180 - t}°입니다.`,
      family: "tangent-angle", meta: { t }
    });
  }
  const ab = randomInt(5, 15), cd = randomInt(5, 15), bc = randomInt(5, 15), da = ab + cd - bc;
  if (da < 3) return c3TangentLength({ difficulty });
  return problem({
    prompt: `원에 외접하는 사각형 ABCD(네 변이 모두 원에 닿음)에서 AB = ${ab}cm, BC = ${bc}cm, CD = ${cd}cm입니다. 변 DA는 몇 cm인가요?`,
    subtype: "tangent", html: "", answer: `${da}cm`,
    solution: `각 꼭짓점에서 원에 그은 두 접선의 길이는 같습니다. 꼭짓점마다의 접선 길이를 a, b, c, d라 하면 AB + CD = a + b + c + d = BC + DA입니다. DA = ${ab} + ${cd} − ${bc} = ${da}cm입니다.`,
    family: "tangent-quad", meta: { ab, bc, cd }
  });
}

// ════ 4단원 히포크라테스의 초승달 ════
// 18. 피타고라스의 정리로 길이 구하기
function c3PythagorasLength({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["hyp", "leg"]) : sample(["hyp", "leg", "rect", "fold", "ratio"]);
  const [a, b, c] = sample(TRIPLES), B = P(0, 0), C = P(a, 0), A = P(0, b);
  if (kind === "hyp" || kind === "leg") {
    const hyp = kind === "hyp", { f, frame } = triFig(A, B, C);
    const body = rightMark(f(B), f(A), f(C), 10) + dim(f(B), f(C), f(centroid([A, B, C])), `${a}cm`) + (hyp ? dim(f(A), f(B), f(centroid([A, B, C])), `${b}cm`) + dim(f(A), f(C), f(centroid([A, B, C])), "?") : dim(f(A), f(C), f(centroid([A, B, C])), `${c}cm`) + dim(f(A), f(B), f(centroid([A, B, C])), "?"));
    return problem({
      prompt: hyp ? `∠B = 90°인 직각삼각형 ABC에서 BC = ${a}cm, AB = ${b}cm일 때, 빗변 AC는 몇 cm인가요?` : `∠B = 90°인 직각삼각형 ABC에서 BC = ${a}cm, 빗변 AC = ${c}cm일 때, 변 AB는 몇 cm인가요?`,
      subtype: "pythagoras", html: frame(body), answer: `${hyp ? c : b}cm`,
      solution: `피타고라스의 정리: (빗변) × (빗변) = (한 변) × (한 변) + (다른 변) × (다른 변). ${hyp ? `AC × AC = ${a * a} + ${b * b} = ${c * c}이고 곱해서 ${c * c}이 되는 같은 두 수는 ${c}이라 AC = ${c}cm` : `AB × AB = ${c * c} − ${a * a} = ${b * b}이라 AB = ${b}cm`}입니다.`,
      family: `pyth-${kind}`, meta: { a, b, c }
    });
  }
  if (kind === "rect") return problem({
    prompt: `가로 ${a}cm, 세로 ${b}cm인 직사각형의 대각선은 몇 cm인가요?`,
    subtype: "pythagoras", html: "", answer: `${c}cm`,
    solution: `대각선은 가로와 세로를 두 변으로 하는 직각삼각형의 빗변입니다. ${a * a} + ${b * b} = ${c * c}이므로 대각선 = ${c}cm입니다.`,
    family: "pyth-rect", meta: { a, b }
  });
  if (kind === "ratio") {
    const [p, qq, rr] = sample([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = randomInt(2, 6);
    return problem({
      prompt: `직각삼각형의 두 변(직각을 낀 변)의 길이의 비가 ${p} : ${qq}이고 빗변이 ${rr * k}cm입니다. 짧은 변은 몇 cm인가요?`,
      subtype: "pythagoras", html: "", answer: `${p * k}cm`,
      solution: `두 변을 ${p}칸, ${qq}칸이라 하면 빗변은 ${p * p} + ${qq * qq} = ${rr * rr}에서 ${rr}칸입니다. 한 칸 = ${rr * k} ÷ ${rr} = ${k}cm이므로 짧은 변 = ${p} × ${k} = ${p * k}cm입니다.`,
      family: "pyth-ratio", meta: { p, k }
    });
  }
  // fold: 직사각형 ABCD(가로 w, 세로 h)의 꼭짓점 D를 변 BC 위로 접어 올림 — 접는 선이 A를 지날 때 BE·EC 구하기
  const [x, h, w] = sample(TRIPLES.slice(0, 8));   // AB = h, AE = AD = w, BE = x(피타고라스)
  return problem({
    prompt: `가로 AD = ${w}cm, 세로 AB = ${h}cm인 직사각형 ABCD를 꼭짓점 A를 지나는 선으로 접었더니 꼭짓점 D가 변 BC 위의 점 E에 닿았습니다. 선분 EC는 몇 cm인가요?`,
    subtype: "pythagoras", html: "", answer: `${w - x}cm`,
    solution: `접어도 길이는 그대로라 AE = AD = ${w}cm입니다. 직각삼각형 ABE에서 BE × BE = ${w * w} − ${h * h} = ${x * x}이라 BE = ${x}cm, EC = ${w} − ${x} = ${w - x}cm입니다.`,
    family: "pyth-fold", meta: { w, h }
  });
}
// 19. 세 변 위의 정사각형과 기울어진 정사각형
function c3PythagorasSquares({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sides" : sample(["sides", "tilted", "tilted2"]);
  if (kind === "sides") {
    const s1 = randomInt(4, 40), s2 = randomInt(4, 40), ask = sample(["hyp", "leg"]);
    return problem({
      prompt: ask === "hyp" ? `직각삼각형의 직각을 낀 두 변 위에 그린 정사각형의 넓이가 ${s1}㎠, ${s2}㎠입니다. 빗변 위에 그린 정사각형의 넓이는 몇 ㎠인가요?` : `직각삼각형의 빗변 위에 그린 정사각형의 넓이가 ${s1 + s2}㎠, 한 변 위에 그린 정사각형의 넓이가 ${s1}㎠입니다. 나머지 변 위에 그린 정사각형의 넓이는 몇 ㎠인가요?`,
      subtype: "pyth-squares", html: "", answer: `${ask === "hyp" ? s1 + s2 : s2}㎠`,
      solution: `피타고라스의 정리는 넓이로 보면 「빗변 위의 정사각형 = 두 변 위의 정사각형의 합」입니다. ${ask === "hyp" ? `${s1} + ${s2} = ${s1 + s2}㎠` : `${s1 + s2} − ${s1} = ${s2}㎠`}입니다.`,
      family: `pyth-sq-${ask}`, meta: { s1, s2 }
    });
  }
  const a = randomInt(1, 7), b = a + randomInt(1, 6), back = kind === "tilted2";
  const o = P(30, 30), k = 160 / (a + b), S = (x, y) => P(o.x + x * k, o.y + y * k), n = a + b;
  const inner = [S(a, 0), S(n, a), S(b, n), S(0, b)];
  const body = poly([S(0, 0), S(n, 0), S(n, n), S(0, n)], { fill: "#fff" }) + poly(inner, { fill: YELLOW }) + dim(S(0, 0), S(a, 0), S(n / 2, n / 2), `${a}cm`) + dim(S(a, 0), S(n, 0), S(n / 2, n / 2), `${b}cm`);
  return problem({
    prompt: back
      ? `한 변이 ${n}cm인 정사각형의 네 변을 ${a}cm와 ${b}cm로 같은 방향으로 나눈 점을 이어 기울어진 정사각형을 만들었습니다. 바깥 정사각형에서 기울어진 정사각형을 뺀 네 삼각형의 넓이의 합은 몇 ㎠인가요?`
      : `한 변이 ${n}cm인 정사각형의 네 변을 ${a}cm와 ${b}cm로 같은 방향으로 나눈 점을 이어 기울어진 정사각형을 만들었습니다. 기울어진 정사각형의 넓이는 몇 ㎠인가요?`,
    subtype: "pyth-squares", html: svg(220, 220, body, "기울어진 정사각형"), answer: `${back ? 2 * a * b : a * a + b * b}㎠`,
    solution: `바깥 정사각형 ${n} × ${n} = ${n * n}㎠에서 귀퉁이의 직각삼각형 네 개(각 ${a} × ${b} ÷ 2 = ${num(a * b / 2)}㎠, 합 ${2 * a * b}㎠)를 빼면 기울어진 정사각형 = ${a * a + b * b}㎠ — 곧 ${a} × ${a} + ${b} × ${b}입니다.${back ? ` 묻는 것은 네 삼각형의 합 ${2 * a * b}㎠입니다.` : ""}`,
    family: `pyth-tilted${back ? "-back" : ""}`, meta: { a, b }
  });
}
// 20. 직각삼각형의 빗변에 내린 수선
function c3RightAltitude({ difficulty = 2 }) {
  const [a, b, c] = sample(TRIPLES), kind = difficulty <= 1 ? "height" : sample(["height", "segment", "segment"]);
  const h = q(a * b, c), seg = q(a * a, c);
  const B = P(0, 0), C = P(c, 0), D = P(a * a / c, 0), A = P(a * a / c, a * b / c), { f, frame } = triFig(A, B, C);
  const body = line(f(A), f(D), { color: GREEN }) + rightMark(f(A), f(B), f(C), 9) + rightMark(f(D), f(A), f(C), 7) + nameOut(f(D), "D", f(A), 13);
  return problem({
    prompt: kind === "height"
      ? `∠A = 90°인 직각삼각형 ABC에서 AB = ${a}cm, AC = ${b}cm, BC = ${c}cm입니다. A에서 BC에 내린 수선 AD는 몇 cm인가요?`
      : `∠A = 90°인 직각삼각형 ABC에서 AB = ${a}cm, BC = ${c}cm입니다. A에서 BC에 내린 수선의 발을 D라 할 때, 선분 BD는 몇 cm인가요?`,
    subtype: "right-altitude", html: frame(body), answer: `${mixedText(kind === "height" ? h : seg)}cm`,
    solution: kind === "height"
      ? `넓이를 두 가지로 셉니다: ${a} × ${b} ÷ 2 = ${c} × AD ÷ 2이므로 AD = ${a} × ${b} ÷ ${c} = ${mixedText(h)}cm입니다.`
      : `△DBA와 △ABC는 ∠B를 함께 쓰는 직각삼각형이라 닮음 — BD : BA = BA : BC입니다. BD = ${a} × ${a} ÷ ${c} = ${mixedText(seg)}cm입니다.`,
    family: `right-alt-${kind}`, meta: { a, b, c }
  });
}
// 21. 히포크라테스의 초승달 — 두 초승달의 넓이의 합 = 직각삼각형의 넓이
function c3HippocratesLune({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "triangle" : sample(["triangle", "triangle", "isosceles", "grid"]);
  if (kind === "grid") {
    const a = randomInt(2, 6), b = randomInt(2, 6);
    return problem({
      prompt: `모눈 위에 직각을 낀 두 변이 ${a}칸, ${b}칸인 직각삼각형을 그리고(한 칸은 1cm), 세 변을 지름으로 반원을 그려 히포크라테스의 초승달 두 개를 만들었습니다. 두 초승달의 넓이의 합은 몇 ㎠인가요?`,
      subtype: "lune", html: "", answer: `${num(a * b / 2)}㎠`,
      solution: `두 변 위의 반원의 합 = 빗변 위의 반원(피타고라스의 정리를 반원 넓이로)입니다. 두 초승달 = (두 작은 반원 + 삼각형) − 빗변 위의 반원 = 삼각형이므로 ${a} × ${b} ÷ 2 = ${num(a * b / 2)}㎠입니다.`,
      family: "lune-grid", meta: { a, b }
    });
  }
  if (kind === "isosceles") {
    const r = randomInt(2, 9) * 2;
    return problem({
      prompt: `반지름이 ${r}cm이고 중심각이 90°인 부채꼴의 두 반지름의 끝을 이은 현을 지름으로 바깥쪽에 반원을 그렸습니다. 반원에서 부채꼴과 겹치지 않는 초승달 모양의 넓이는 몇 ㎠인가요?`,
      subtype: "lune", html: "", answer: `${r * r / 2}㎠`,
      solution: `현의 길이를 c라 하면 c × c = ${r} × ${r} + ${r} × ${r}입니다. 반원의 넓이 = π × (c ÷ 2) × (c ÷ 2) ÷ 2 = π × ${r * r * 2} ÷ 8 = ${piText(q(r * r, 4))}로 사분원의 넓이와 같습니다. 그래서 초승달 = 반원 − 활꼴 = 사분원 − 활꼴 = 직각삼각형 = ${r} × ${r} ÷ 2 = ${r * r / 2}㎠입니다.`,
      family: "lune-isosceles", meta: { r }
    });
  }
  const [a, b, c] = sample(TRIPLES.slice(0, 7)), area = a * b / 2;
  const B = P(0, 0), C = P(c, 0), A = P(a * a / c, a * b / c), mAB = lerp(A, B, 0.5), mAC = lerp(A, C, 0.5);
  const out = (m, r0, from) => { const d = dist(m, from); return P(m.x + (m.x - from.x) / d * r0, m.y + (m.y - from.y) / d * r0); };
  const f = fitter([B, C, P(c / 2, c / 2), out(mAB, a / 2, C), out(mAC, b / 2, B)], 280, 230);
  const body = semicircle(f(A), f(B), f(C), true, { fill: YELLOW }) + semicircle(f(A), f(C), f(B), true, { fill: YELLOW }) + semicircle(f(B), f(C), f(A), false, { fill: "#fff" }) + poly([f(A), f(B), f(C)], { fill: "#fff" })
    + rightMark(f(A), f(B), f(C), 8) + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], f(centroid([A, B, C]))) + dim(f(A), f(B), f(centroid([A, B, C])), `${a}cm`) + dim(f(A), f(C), f(centroid([A, B, C])), `${b}cm`);
  return problem({
    prompt: `∠A = 90°인 직각삼각형 ABC(AB = ${a}cm, AC = ${b}cm)의 세 변을 지름으로 반원을 그렸습니다. 색칠한 두 초승달 모양의 넓이의 합은 몇 ㎠인가요?`,
    subtype: "lune", html: svg(280, 230, body, "히포크라테스의 초승달"), answer: `${num(area)}㎠`,
    solution: `피타고라스의 정리에서 ${a * a} + ${b * b} = ${c * c}이라 두 변 위의 반원 넓이의 합 = 빗변 위의 반원 넓이입니다. 그림 전체 = 두 작은 반원 + 삼각형 = 빗변 위의 반원 + 두 초승달이므로, 두 초승달 = 삼각형 = ${a} × ${b} ÷ 2 = ${num(area)}㎠입니다(π가 사라집니다).`,
    family: "lune-triangle", meta: { a, b }
  });
}

export const COURSE3_G2_GENERATORS = plainText({
  c3CircleMeasure, c3SectorMeasure, c3CentersSectors, c3RotateSweep,
  c3RollingCircle, c3BandTie, c3RollingRectangle, c3TetherArea, c3CirclePathArea, c3EqualAreaShift, c3CurvedRegion,
  c3CircumcenterAngle, c3CircumcenterRight, c3IncenterAngle, c3IncircleRadius, c3ExcenterAngle, c3TangentLength,
  c3PythagorasLength, c3PythagorasSquares, c3RightAltitude, c3HippocratesLune
});
export const COURSE3_G2_TYPE_ROWS = [
  ["c3-circle-measure", "geometry", "원", "원의 둘레와 넓이(π)", "c3CircleMeasure"],
  ["c3-sector-measure", "geometry", "원", "부채꼴의 호의 길이와 넓이", "c3SectorMeasure"],
  ["c3-centers-sectors", "geometry", "원", "다각형의 꼭짓점에 그린 원과 부채꼴의 합", "c3CentersSectors"],
  ["c3-rotate-sweep", "geometry", "원", "돌린 도형이 지나간 넓이", "c3RotateSweep"],
  ["c3-rolling-circle", "geometry", "사이클로이드", "굴러가는 원의 중심이 간 거리", "c3RollingCircle"],
  ["c3-band-tie", "geometry", "사이클로이드", "원통을 묶은 끈의 길이", "c3BandTie"],
  ["c3-rolling-rectangle", "geometry", "사이클로이드", "굴린 직사각형의 꼭짓점이 그린 길", "c3RollingRectangle"],
  ["c3-tether-area", "geometry", "사이클로이드", "울타리에 묶인 송아지가 움직이는 넓이", "c3TetherArea"],
  ["c3-circle-path-area", "geometry", "사이클로이드", "도형 둘레를 도는 원이 지나간 넓이", "c3CirclePathArea"],
  ["c3-equal-area-shift", "geometry", "곡선 넓이", "겹친 두 도형의 남은 부분의 넓이의 차", "c3EqualAreaShift"],
  ["c3-curved-region", "geometry", "곡선 넓이", "곡선으로 둘러싸인 부분의 넓이", "c3CurvedRegion"],
  ["c3-circumcenter-angle", "geometry", "외심과 내심", "외심과 각", "c3CircumcenterAngle"],
  ["c3-circumcenter-right", "geometry", "외심과 내심", "직각삼각형의 외심(빗변의 가운데 점)", "c3CircumcenterRight"],
  ["c3-incenter-angle", "geometry", "외심과 내심", "내심과 각", "c3IncenterAngle"],
  ["c3-incircle-radius", "geometry", "외심과 내심", "내접원의 반지름과 접선의 길이", "c3IncircleRadius"],
  ["c3-excenter-angle", "geometry", "외심과 내심", "바깥각의 이등분선과 식으로 나타낸 각", "c3ExcenterAngle"],
  ["c3-tangent-length", "geometry", "외심과 내심", "원 밖의 점에서 그은 접선", "c3TangentLength"],
  ["c3-pythagoras-length", "geometry", "피타고라스", "피타고라스의 정리로 길이 구하기", "c3PythagorasLength"],
  ["c3-pythagoras-squares", "geometry", "피타고라스", "세 변 위의 정사각형과 기울어진 정사각형", "c3PythagorasSquares"],
  ["c3-right-altitude", "geometry", "피타고라스", "직각삼각형의 빗변에 내린 수선", "c3RightAltitude"],
  ["c3-hippocrates-lune", "geometry", "피타고라스", "히포크라테스의 초승달", "c3HippocratesLune"]
];
export const COURSE3_G2_GUIDES = Object.freeze({
  "c3-circle-measure": "원의 둘레 = 지름 × π, 넓이 = π × 반지름 × 반지름 — π를 남겨 두고 셉니다.",
  "c3-sector-measure": "부채꼴은 원의 (중심각)/360 — 호의 길이도 넓이도 중심각에 정비례합니다.",
  "c3-centers-sectors": "다각형 안의 부채꼴들의 중심각의 합은 다각형의 내각의 합입니다.",
  "c3-rotate-sweep": "돌린 도형과 처음 도형은 넓이가 같아 지워지고, 남는 것은 부채꼴(또는 두 부채꼴 사이)입니다.",
  "c3-rolling-circle": "미끄러지지 않고 한 바퀴 구르면 둘레만큼 나아가고, 꼭짓점에서 도는 각의 합은 360°입니다.",
  "c3-band-tie": "끈 = 곧은 부분(지름의 몇 배) + 원 한 바퀴의 둘레입니다.",
  "c3-rolling-rectangle": "한 번 굴릴 때마다 꼭짓점은 받침점을 중심으로 사분원을 그립니다(반지름: 가로·대각선·세로).",
  "c3-tether-area": "끈이 울타리에 걸려 꺾일 때마다 남은 끈으로 작은 부채꼴이 이어 붙습니다.",
  "c3-circle-path-area": "지나간 넓이 = 변마다 (변 × 지름)인 직사각형 + 꼭짓점의 부채꼴들(모으면 원 하나).",
  "c3-equal-area-shift": "두 부분에 겹친 부분을 똑같이 더하면 두 도형 전체 — 차는 두 도형의 넓이의 차입니다.",
  "c3-curved-region": "곡선 부분은 부채꼴·반원에서 삼각형·정사각형을 빼거나 더해 만듭니다.",
  "c3-circumcenter-angle": "OA = OB = OC라 이등변삼각형이 셋 — ∠BOC = 2∠A, 세 밑각의 합 = 90°입니다.",
  "c3-circumcenter-right": "직각삼각형의 외심은 빗변의 가운데 점 — 세 꼭짓점까지 모두 빗변의 반입니다.",
  "c3-incenter-angle": "내심은 세 각을 이등분하는 점 — ∠BIC = 90° + ∠A ÷ 2입니다.",
  "c3-incircle-radius": "넓이 = (세 변의 합) × 반지름 ÷ 2, 한 점에서 그은 두 접선의 길이는 같습니다.",
  "c3-excenter-angle": "바깥각의 이등분선은 바깥각의 반 — 삼각형의 바깥각 관계로 식을 세웁니다.",
  "c3-tangent-length": "접선 ⊥ 반지름, 원 밖의 점에서 그은 두 접선의 길이는 같습니다.",
  "c3-pythagoras-length": "빗변 × 빗변 = 한 변 × 한 변 + 다른 변 × 다른 변(3·4·5, 5·12·13 …).",
  "c3-pythagoras-squares": "빗변 위의 정사각형 = 두 변 위의 정사각형의 합 — 기울어진 정사각형은 귀퉁이 삼각형을 빼서 셉니다.",
  "c3-right-altitude": "넓이를 두 가지로 세면 수선의 길이, 한 각을 함께 쓰는 닮음이면 빗변의 조각이 나옵니다.",
  "c3-hippocrates-lune": "두 변 위의 반원의 합 = 빗변 위의 반원 — 그래서 두 초승달의 합 = 직각삼각형입니다."
});
