// 3과정 G4 「넓이분할과 도형의 변환」 교재(N20 신판) 유사문제 생성기. 약속은 G1~G3 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다. 넓이의 비·선분의 비는 분수 계산(Q)으로 정확히 구한다.
// 넓이의 비·모래시계·피라미드 닮음·돌려 겹치기처럼 G1에 이미 있는 꼴은 G1 유형을 그대로 쓴다(source-data.js C3_G4_UNITS).
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, YELLOW, P, lerp, dist, gcd, q, QP, qMeet, qArea, ratioText, num, mixedText,
  problem, svg, text, line, poly, dot, fitter, angleMark, rightMark, names, centroid, dim } from "./course3-kit.js?v=20261129i";

const rootParts = (n) => { let a = 1, b = n; for (let k = 2; k * k <= b; k += 1) while (b % (k * k) === 0) { b /= k * k; a *= k; } return [a, b]; };
const rootText = (n, k = 1) => { const [a, b] = rootParts(n); const c = a * k; return b === 1 ? String(c) : `${c === 1 ? "" : c}√${b}`; };
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26]];
const coprime = () => sample([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [2, 5], [3, 5], [5, 2], [4, 5]]);
const frText = (v) => mixedText(q(v));
const LIGHT = "#9aa8a0";
const hasBatchim = (w) => { const c = String(w).charCodeAt(String(w).length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0; };
const numBatchim = (t) => { const m = String(t).match(/(\d+)\D*$/); if (!m) return hasBatchim(t); const d = m[1].replace(/0+$/, ""); if (d.length < m[1].length) return true; return "013678".includes(d.slice(-1)); };
const josaOf = (t, yes, no) => `${t}${(/\d$/.test(String(t)) ? numBatchim(t) : hasBatchim(t)) ? yes : no}`;
const same = (a, b) => (a === b ? a : `${a} = ${b}`);
// 삼각형 그림 틀(수학 좌표) — 꼭짓점 이름과 함께
const triFig = (A, B, C, extra = () => "", { W = 240, H = 200, more = [] } = {}) => {
  const f = fitter([A, B, C, ...more], W, H, 30), a = f(A), b = f(B), c = f(C), g = centroid([a, b, c]);
  return svg(W, H, poly([a, b, c], { fill: SOFT }) + extra(f) + names([[a, "A"], [b, "B"], [c, "C"]], g), "삼각형");
};

// ════ 1단원 등적변형과 넓이분할 ════
// 1. 등적변형 — 평행선으로 꼭짓점을 옮겨도 넓이는 같다
function c3EqualAreaMove({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["inner", "halve"]) : sample(["quad", "halve", "par", "inner", "quad"]);
  if (kind === "quad") {
    for (let tries = 0; tries < 60; tries += 1) {
      const h = 2 * randomInt(2, 4), c = randomInt(5, 9), a1 = randomInt(0, 2), d1 = randomInt(a1 + 2, c + 2), h2 = sample([h, h / 2]);
      const span = c - a1; if (h2 === h / 2 && span % 2) continue;
      const ex = d1 + span * h2 / h;
      const A = P(a1, h), B = P(0, 0), C = P(c, 0), D = P(d1, h2);
      const cross = (p, q1, r) => (q1.x - p.x) * (r.y - p.y) - (q1.y - p.y) * (r.x - p.x);
      const quad = [A, B, C, D], signs = quad.map((p, i) => Math.sign(cross(p, quad[(i + 1) % 4], quad[(i + 2) % 4])));
      if (!signs.every((s) => s === signs[0]) || ex <= c) continue;
      const E = P(ex, 0), area = ex * h / 2;
      const f = fitter([A, B, C, D, E], 250, 190, 30), a = f(A), b = f(B), cc = f(C), d = f(D), e = f(E), g = centroid([a, b, cc, d]);
      const html = svg(250, 190, poly([a, b, cc, d], { fill: SOFT }) + line(cc, e, { color: LIGHT, dash: "5 4" }) + line(a, cc, { color: GREEN, dash: "5 4", width: 1.6 }) + line(d, e, { color: MARK, dash: "5 4", width: 1.6 }) + line(a, e, { color: MARK, width: 1.8 })
        + names([[a, "A"], [b, "B"], [cc, "C"], [d, "D"]], g) + text(e.x, e.y + 16, "E", { size: 14, weight: 700 }), "사각형을 넓이가 같은 삼각형으로");
      return problem({
        prompt: `좌표평면 위의 네 점 A(${a1}, ${h}), B(0, 0), C(${c}, 0), D(${d1}, ${h2})로 된 사각형 ABCD가 있습니다. 꼭짓점 D를 지나 대각선 AC에 평행한 직선이 x축(BC의 연장선)과 만나는 점을 E라 할 때, 점 E의 x좌표와 삼각형 ABE의 넓이를 구하세요.`,
        subtype: "equal-area", html, answer: `E의 x좌표 ${num(ex)}, 넓이 ${num(area)}`,
        solution: `DE ∥ AC이므로 △ACD와 △ACE는 밑변 AC가 같고 높이가 같아 넓이가 같습니다 — 그래서 □ABCD = △ABC + △ACD = △ABC + △ACE = △ABE입니다. D에서 E까지는 AC와 같은 방향으로 내려가므로 높이 ${h2}만큼 내려갈 때 오른쪽으로 ${span} × ${h2} ÷ ${h} = ${num(span * h2 / h)} 갑니다. E의 x좌표 = ${d1} + ${num(span * h2 / h)} = ${num(ex)}, △ABE = ${num(ex)} × ${h} ÷ 2 = ${num(area)}입니다.`,
        family: "eqarea-quad", meta: { ex }
      });
    }
  }
  if (kind === "halve") {
    const [m, n] = sample([[1, 2], [1, 3], [2, 3], [1, 4], [3, 5], [2, 5]]), L = 2 * n * randomInt(1, 3), BQ = q(L * (m + n), 2 * n);
    const A = P(1, 4), B = P(0, 0), C = P(6, 0), Pp = lerp(A, B, m / (m + n)), Qq = lerp(B, C, BQ.v / L);
    const html = triFig(A, B, C, (f) => line(f(Pp), f(Qq), { color: MARK, width: 2.2 }) + dot(f(Pp), 3.4, MARK) + dot(f(Qq), 3.4, MARK) + text(f(Pp).x - 12, f(Pp).y, "P", { size: 14, weight: 700 }) + text(f(Qq).x, f(Qq).y + 16, "Q", { size: 14, weight: 700 }));
    return problem({
      prompt: `삼각형 ABC의 변 AB 위에 AP : PB = ${m} : ${n}인 점 P가 있습니다. 점 P를 지나는 직선이 변 BC와 점 Q에서 만나 삼각형 ABC의 넓이를 이등분합니다. BC = ${L}cm일 때 BQ의 길이를 구하세요.`,
      subtype: "equal-area", html, answer: `${frText(BQ)}cm`,
      solution: `△PBQ = △ABC의 반이어야 합니다. 꼭짓점 B를 함께 쓰는 두 삼각형의 넓이의 비는 (BP × BQ) : (BA × BC)이므로 BP × BQ = BA × BC ÷ 2, BP = BA × ${n}/${m + n}입니다. BQ = BC × ${m + n} ÷ (2 × ${n}) = ${L} × ${m + n} ÷ ${2 * n} = ${frText(BQ)}cm입니다.`,
      family: "eqarea-halve", meta: { m, n }
    });
  }
  if (kind === "par") {
    const [m, n] = coprime(), t = q(m, m + n), frac = q(1).sub(t.mul(t)).div(2), S = frac.d * randomInt(1, 4) * 2;
    const area = frac.mul(S);
    return problem({
      prompt: `넓이가 ${S}㎠인 평행사변형 ABCD에서 변 BC 위에 BP : PC = ${m} : ${n}, 변 DC 위에 DQ : QC = ${m} : ${n}인 점 P, Q를 잡았습니다. 삼각형 APQ의 넓이를 구하세요.`,
      subtype: "equal-area", html: "", answer: `${frText(area)}㎠`,
      solution: `△ABP = 평행사변형 × ${m}/${m + n} ÷ 2, △ADQ도 같고, △PCQ = 평행사변형 × (${n}/${m + n}) × (${n}/${m + n}) ÷ 2입니다. △APQ = ${S} − ${frText(q(S * m, 2 * (m + n)))} × 2 − ${frText(q(S * n * n, 2 * (m + n) * (m + n)))} = ${frText(area)}㎠입니다.`,
      family: "eqarea-par", meta: { m, n }
    });
  }
  // inner: 삼각형 안의 점 — 넓이는 밑변이 같으면 높이의 비
  const [m, n] = coprime(), [p, r] = coprime(), S = (m + n) * (p + r) * randomInt(1, 3), ask = sample(["ebc", "abe"]);
  const ebc = q(S * r, p + r), abe = q(S * m * p, (m + n) * (p + r));
  const A = P(1.5, 5), B = P(0, 0), C = P(6, 0), D = lerp(B, C, m / (m + n)), E = lerp(A, D, p / (p + r));
  const html = triFig(A, B, C, (f) => line(f(A), f(D), { color: GREEN }) + poly([f(E), f(B), f(C)], { fill: "rgba(232,197,88,.35)", color: INK, width: 1.4 }) + text(f(D).x, f(D).y + 16, "D", { size: 14, weight: 700 }) + text(f(E).x + 12, f(E).y - 6, "E", { size: 14, weight: 700 }));
  return problem({
    prompt: `넓이가 ${S}㎠인 삼각형 ABC에서 BD : DC = ${m} : ${n}인 점 D를 BC 위에, AE : ED = ${p} : ${r}인 점 E를 AD 위에 잡았습니다. ${ask === "ebc" ? "삼각형 EBC" : "삼각형 ABE"}의 넓이를 구하세요.`,
    subtype: "equal-area", html, answer: `${frText(ask === "ebc" ? ebc : abe)}㎠`,
    solution: ask === "ebc" ? `△EBC와 △ABC는 밑변 BC가 같고, 높이의 비가 ED : AD = ${r} : ${p + r}입니다. ${S} × ${r} ÷ ${p + r} = ${frText(ebc)}㎠입니다.` : `△ABD = ${S} × ${m}/${m + n} = ${frText(q(S * m, m + n))}, △ABE는 그중 AE : AD = ${p} : ${p + r}만큼이라 ${frText(abe)}㎠입니다.`,
    family: `eqarea-inner-${ask}`, meta: { m, n }
  });
}

// 2. 넓이 분할(닭발 정리) — 꼭짓점을 함께 쓰는 삼각형의 넓이는 두 변의 곱에 비례
function c3CevianArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["two", "centroid"]) : sample(["two", "meet", "centroid", "incenter", "meet"]);
  const A0 = QP(0, 0), B0 = QP(1, 0), C0 = QP(0, 1);
  const pic = (A, B, C) => ({ A, B, C });
  if (kind === "two") {
    const [a, b] = coprime(), [c, d] = coprime(), frac = q(a * c, (a + b) * (c + d)), S = frac.d * randomInt(1, 3), ask = sample(["ade", "rest"]);
    const area = ask === "ade" ? frac.mul(S) : q(S).sub(frac.mul(S));
    const A = P(1.5, 5), B = P(0, 0), C = P(6, 0), D = lerp(A, C, a / (a + b)), E = lerp(A, B, c / (c + d));
    const html = triFig(A, B, C, (f) => poly([f(A), f(D), f(E)], { fill: "rgba(232,197,88,.45)", color: MARK }) + text(f(D).x + 12, f(D).y, "D", { size: 14, weight: 700 }) + text(f(E).x - 12, f(E).y, "E", { size: 14, weight: 700 }));
    return problem({
      prompt: `넓이가 ${S}㎠인 삼각형 ABC에서 AD : DC = ${a} : ${b}, AE : EB = ${c} : ${d}가 되도록 점 D를 AC 위에, 점 E를 AB 위에 잡았습니다. ${ask === "ade" ? "삼각형 ADE" : "사각형 EBCD"}의 넓이를 구하세요.`,
      subtype: "cevian", html, answer: `${frText(area)}㎠`,
      solution: `△ADE와 △ABC는 각 A를 함께 쓰므로 넓이의 비 = (AD × AE) : (AC × AB) = (${a} × ${c}) : (${a + b} × ${c + d})입니다. △ADE = ${S} × ${a * c}/${(a + b) * (c + d)} = ${frText(frac.mul(S))}㎠${ask === "rest" ? `, □EBCD = ${S} − ${frText(frac.mul(S))} = ${frText(area)}㎠` : ""}입니다.`,
      family: `cevian-two-${ask}`, meta: { a, c }
    });
  }
  if (kind === "meet") {
    const [m, n] = coprime(), [p, r] = coprime();
    const E = { x: q(m, m + n), y: q(0) }, D = { x: q(0), y: q(p, p + r) };   // E는 AB 위(AE : EB = m : n), D는 AC 위(AD : DC = p : r)
    const hit = qMeet(B0, D, C0, E), Pq = hit.p;
    const frac = qArea([Pq, B0, C0]).div(q(1, 2)), S = frac.d * randomInt(1, 2) * 2, area = frac.mul(S);
    const A = P(1.5, 5), B = P(0, 0), C = P(6, 0), toPic = (pt) => P(A.x + (B.x - A.x) * pt.x.v + (C.x - A.x) * pt.y.v, A.y + (B.y - A.y) * pt.x.v + (C.y - A.y) * pt.y.v);
    const Ep = toPic(E), Dp = toPic(D), Pp = toPic(Pq);
    const html = triFig(A, B, C, (f) => line(f(B), f(Dp), { color: GREEN }) + line(f(C), f(Ep), { color: GREEN }) + poly([f(Pp), f(B), f(C)], { fill: "rgba(232,197,88,.4)", color: MARK, width: 1.4 }) + text(f(Dp).x + 12, f(Dp).y, "D", { size: 14, weight: 700 }) + text(f(Ep).x - 12, f(Ep).y, "E", { size: 14, weight: 700 }) + text(f(Pp).x, f(Pp).y - 13, "P", { size: 14, weight: 700 }));
    return problem({
      prompt: `넓이가 ${S}㎠인 삼각형 ABC에서 AE : EB = ${m} : ${n}인 점 E를 AB 위에, AD : DC = ${p} : ${r}인 점 D를 AC 위에 잡고 BD와 CE가 만나는 점을 P라 합니다. 삼각형 PBC의 넓이를 구하세요.`,
      subtype: "cevian", html, answer: `${frText(area)}㎠`,
      solution: `지렛대의 원리로 꼭짓점에 무게를 답니다. E에서 균형이 맞으려면 A : B = ${n} : ${m}, D에서 균형이 맞으려면 A : C = ${r} : ${p} — A를 맞추면 A : B : C = ${ratioText(n * r, m * r, n * p)}이고, D에 A와 C의 무게가 모이므로 BP : PD = (A + C) : B = ${ratioText(hit.t, q(1).sub(hit.t))}입니다. △DBC = ${S} × ${r}/${p + r} = ${frText(q(S * r, p + r))}㎠이고 △PBC는 그중 BP : BD = ${ratioText(hit.t, 1)}만큼이라 ${frText(area)}㎠입니다.`,
      family: "cevian-meet", meta: { m, n, p, r, t: hit.t.toString() }
    });
  }
  if (kind === "centroid") {
    const S = 6 * randomInt(2, 12), k = randomInt(1, 5), ask = sample(["gbc", "pieces"]);
    return problem({
      prompt: ask === "gbc" ? `넓이가 ${S}㎠인 삼각형 ABC의 세 중선이 만나는 점(무게중심)을 G라 할 때 삼각형 GBC의 넓이를 구하세요.` : `넓이가 ${S}㎠인 삼각형 ABC의 세 중선을 그으면 삼각형이 작은 삼각형 6개로 나뉩니다. 그중 이웃한 ${k}개를 합한 넓이를 구하세요.`,
      subtype: "cevian", html: "", answer: `${ask === "gbc" ? S / 3 : S / 6 * k}㎠`,
      solution: `세 중선은 삼각형을 넓이가 같은 작은 삼각형 6개로 나눕니다(중선은 넓이를 반으로, 무게중심은 중선을 2 : 1로 나눔). 하나는 ${S} ÷ 6 = ${S / 6}㎠라 ${ask === "gbc" ? `△GBC = 2개 = ${S / 3}` : `${k}개 = ${S / 6 * k}`}㎠입니다.`,
      family: `cevian-centroid-${ask}`, meta: { S }
    });
  }
  // incenter: 내심과 세 꼭짓점 — 높이(내접원의 반지름)가 같아 넓이의 비 = 변의 비
  const [x, y, z] = sample(TRIPLES.slice(0, 7)), S = (x + y + z) * randomInt(1, 3);
  const pick = sample([["IAB", z, "AB"], ["IBC", x, "BC"], ["ICA", y, "CA"]]);
  return problem({
    prompt: `세 변이 BC = ${x}cm, CA = ${y}cm, AB = ${z}cm인 삼각형 ABC의 내심을 I라 합니다. 삼각형 ABC의 넓이를 ${S}㎠라 할 때 삼각형 ${pick[0]}의 넓이를 구하세요.`,
    subtype: "cevian", html: "", answer: `${frText(q(S * pick[1], x + y + z))}㎠`,
    solution: `내심에서 세 변까지의 거리는 모두 내접원의 반지름으로 같습니다. 그래서 △IBC : △ICA : △IAB = ${x} : ${y} : ${z}이고 △${pick[0]} = ${S} × ${pick[1]}/${x + y + z} = ${frText(q(S * pick[1], x + y + z))}㎠입니다.`,
    family: "cevian-incenter", meta: { x }
  });
}

// ════ 2단원 지렛대와 닮음 ════
// 3. 지렛대의 원리로 선분의 비(체바·메넬라우스를 아이 말로)
function c3LeverRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "cevian" : sample(["cevian", "cevian", "menelaus", "median"]);
  const A0 = QP(0, 0), B0 = QP(1, 0), C0 = QP(0, 1);
  if (kind === "cevian" || kind === "median") {
    const [m, n] = kind === "median" ? [1, 1] : coprime(), [p, r] = coprime();
    // D는 BC 위(BD : DC = m : n), E는 AC 위(AE : EC = p : r) — AD와 BE가 O에서 만난다
    const D = { x: q(n, m + n), y: q(m, m + n) }, E = { x: q(0), y: q(p, p + r) };
    const hit = qMeet(A0, D, B0, E), ask = sample(["AO", "BO"]);
    const ao = ratioText(hit.t, q(1).sub(hit.t)), bo = ratioText(hit.u, q(1).sub(hit.u));
    const A = P(1.5, 5), B = P(0, 0), C = P(6, 0), toPic = (pt) => P(A.x + (B.x - A.x) * pt.x.v + (C.x - A.x) * pt.y.v, A.y + (B.y - A.y) * pt.x.v + (C.y - A.y) * pt.y.v);
    const Dp = toPic(D), Ep = toPic(E), Op = toPic(hit.p);
    const html = triFig(A, B, C, (f) => line(f(A), f(Dp), { color: GREEN }) + line(f(B), f(Ep), { color: GREEN }) + dot(f(Op), 3.4, MARK) + text(f(Dp).x, f(Dp).y + 16, "D", { size: 14, weight: 700 }) + text(f(Ep).x + 12, f(Ep).y, "E", { size: 14, weight: 700 }) + text(f(Op).x - 14, f(Op).y + 6, "O", { size: 14, weight: 700 }));
    // 지렛대: B·C에 무게를 달아 D에서 균형 → C·A로 E에서 균형
    const wB = n * p, wC = m * p, wA = r * m;   // B : C = n : m (D에서 균형), A : C = r : p (E에서 균형) → C를 m·p로 맞춤
    const g = gcd(gcd(wA, wB), wC), [ga, gb, gc] = [wA / g, wB / g, wC / g];
    return problem({
      prompt: `삼각형 ABC에서 ${kind === "median" ? "점 D는 BC의 가운데 점이고" : `BD : DC = ${m} : ${n}인 점 D가 BC 위에 있고`}, AE : EC = ${p} : ${r}인 점 E가 AC 위에 있습니다. AD와 BE가 만나는 점을 O라 할 때 ${ask === "AO" ? "AO : OD" : "BO : OE"}를 가장 간단한 자연수의 비로 나타내세요.`,
      subtype: "lever", html, answer: ask === "AO" ? ao : bo,
      solution: `지렛대의 원리로 꼭짓점에 무게를 답니다. D에서 균형이 맞으려면 B : C = ${n} : ${m}, E에서 균형이 맞으려면 A : C = ${r} : ${p} — C를 맞추면 A : B : C = ${ga} : ${gb} : ${gc}입니다. ${ask === "AO" ? `D에는 B와 C의 무게 ${josaOf(gb + gc, "이", "가")} 모이므로 AO : OD = ${same(`${gb + gc} : ${ga}`, ao)}` : `E에는 A와 C의 무게 ${josaOf(ga + gc, "이", "가")} 모이므로 BO : OE = ${same(`${ga + gc} : ${gb}`, bo)}`}입니다.`,
      family: `lever-${kind}-${ask}`, meta: { m, n, p, r, t: hit.t.toString(), u: hit.u.toString() }
    });
  }
  // menelaus: 직선이 AB, AC 위의 E, F를 지나 BC의 연장선과 D에서 만난다
  for (let tries = 0; tries < 50; tries += 1) {
    const [a, b] = coprime(), [c, d] = coprime();   // AE : EB = a : b, AF : FC = c : d
    const ratio = q(b * c, a * d);   // BD/DC = (EB/AE) × (FA/CF)
    if (ratio.n === ratio.d) continue;
    const big = ratio.v > 1;   // D가 C 바깥(BD > DC) 또는 B 바깥
    const L = (Math.abs(ratio.n - ratio.d)) * randomInt(1, 3);
    const outer = big ? q(L).div(ratio.sub(1)) : ratio.mul(L).div(q(1).sub(ratio));   // 바깥쪽 길이: C 바깥이면 CD = BC ÷ (비 − 1), B 바깥이면 BD = 비 × BC ÷ (1 − 비)
    const outerName = big ? "CD" : "BD", side = big ? "C" : "B";
    return problem({
      prompt: `삼각형 ABC의 변 AB 위의 점 E와 변 AC 위의 점 F를 지나는 직선이 변 BC의 연장선과 점 D에서 만납니다. AE : EB = ${a} : ${b}, AF : FC = ${c} : ${d}, BC = ${L}cm일 때 ${outerName}의 길이를 구하세요.`,
      subtype: "lever", html: "", answer: `${frText(outer)}cm`,
      solution: `직선이 세 변(또는 연장선)을 지날 때 (AE/EB) × (BD/DC) × (CF/FA) = 1입니다(지렛대로 따지면 같은 말). BD : DC = (${b}/${a}) × (${c}/${d}) = ${ratioText(ratio, 1)}이므로 D는 ${side} 바깥쪽에 있고, ${outerName} = □라 하면 ${big ? `(${L} + □) : □ = ${ratioText(ratio, 1)}` : `□ : (${L} + □) = ${ratioText(ratio, 1)}`}에서 □ = ${frText(outer)}cm입니다.`,
      family: "lever-menelaus", meta: { a, b, c, d }
    });
  }
  return c3LeverRatio({ difficulty: 1 });
}

// ════ 3단원 대칭변환 ════
// 4. 대칭변환으로 가장 짧은 길(점을 접어 옮기기)
function c3ReflectPath({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["axis", "wall"]) : sample(["axis", "twoAxes", "angle", "wall", "bridge"]);
  if (kind === "axis") {
    for (let tries = 0; tries < 80; tries += 1) {
      const [x, y, z] = sample(TRIPLES.slice(0, 5)), a2 = randomInt(1, y - 1), b2 = y - a2, a1 = randomInt(0, 4), b1 = a1 + x;
      if (b2 < 1) continue;
      const px = q(a1).add(q(x * a2, y));
      const f = fitter([P(a1, a2), P(b1, b2), P(a1, -a2), P(0, 0)], 240, 200, 26), A = f(P(a1, a2)), B = f(P(b1, b2)), A2 = f(P(a1, -a2)), Pp = f(P(px.v, 0));
      const html = svg(240, 200, line(f(P(-0.5, 0)), f(P(b1 + 1, 0)), { color: INK, width: 1.4 }) + line(A, Pp, { color: MARK }) + line(Pp, B, { color: MARK }) + line(A2, Pp, { color: LIGHT, dash: "5 4" }) + line(A, A2, { color: LIGHT, dash: "2 4", width: 1.2 })
        + dot(A) + dot(B) + dot(Pp, 3.4, MARK) + text(A.x - 12, A.y - 6, "A", { size: 14, weight: 700 }) + text(B.x + 12, B.y - 6, "B", { size: 14, weight: 700 }) + text(A2.x - 14, A2.y, "A′", { size: 14, weight: 700 }) + text(Pp.x, Pp.y + 16, "P", { size: 14, weight: 700 }), "x축 위의 점 P");
      return problem({
        prompt: `좌표평면 위의 두 점 A(${a1}, ${a2}), B(${b1}, ${b2})와 x축 위를 움직이는 점 P가 있습니다. AP + PB가 가장 작을 때의 값과 그때 점 P의 x좌표를 구하세요.`,
        subtype: "reflect", html, answer: `가장 작은 값 ${z}, P의 x좌표 ${frText(px)}`,
        solution: `A를 x축에 대칭이동한 점 A′(${a1}, −${a2})를 잡으면 AP = A′P라 AP + PB = A′P + PB이고, A′, P, B가 한 직선 위일 때 가장 짧습니다. A′B는 가로 ${x}, 세로 ${a2} + ${b2} = ${josaOf(y, "이라", "라")} ${z}입니다. P는 A′B를 세로 ${a2} : ${b2}로 나눈 자리라 x좌표 = ${a1} + ${x} × ${a2}/${y} = ${frText(px)}입니다.`,
        family: "reflect-axis", meta: { a1, a2, b1, b2 }
      });
    }
  }
  if (kind === "twoAxes") {
    const [x, y, z] = sample(TRIPLES.slice(0, 6)), a1 = randomInt(1, x - 1), b1 = x - a1, a2 = randomInt(1, y - 1), b2 = y - a2;
    return problem({
      prompt: `제1사분면 위의 두 점 A(${a1}, ${a2}), B(${b1}, ${b2})가 있습니다. x축 위의 점 P와 y축 위의 점 Q를 잡아 A → P → Q → B로 갈 때, AP + PQ + QB가 가장 작은 값을 구하세요.`,
      subtype: "reflect", html: "", answer: `${z}`,
      solution: `A를 x축에 대칭이동한 A′(${a1}, −${a2}), B를 y축에 대칭이동한 B′(−${b1}, ${b2})를 잡으면 AP + PQ + QB = A′P + PQ + QB′ ≥ A′B′입니다. A′B′는 가로 ${a1} + ${b1} = ${x}, 세로 ${a2} + ${b2} = ${josaOf(y, "이라", "라")} ${z}입니다.`,
      family: "reflect-two-axes", meta: { a1, a2, b1, b2 }
    });
  }
  if (kind === "angle") {
    const [ang, k] = sample([[30, 1], [45, 2], [60, 3]]), d = randomInt(3, 12);
    const ans = { 30: String(d), 45: rootText(2, d), 60: rootText(3, d) }[ang];
    return problem({
      prompt: `∠XOY = ${ang}°인 두 반직선 OX, OY 사이에 OP = ${d}cm인 점 P가 있습니다. OX 위의 점 Q와 OY 위의 점 R을 잡을 때, 삼각형 PQR의 둘레의 길이가 가장 작은 값을 구하세요.`,
      subtype: "reflect", html: "", answer: `${ans}cm`,
      solution: `P를 OX, OY에 각각 대칭이동한 점 P′, P″를 잡으면 둘레 = P′Q + QR + RP″ ≥ P′P″입니다. OP′ = OP″ = ${d}이고 ∠P′OP″ = 2 × ${ang}° = ${2 * ang}°라 ${ang === 30 ? `△OP′P″는 정삼각형 — P′P″ = ${d}` : ang === 45 ? `직각이등변삼각형의 빗변 — P′P″ = ${rootText(2, d)}` : `꼭지각 120°인 이등변삼각형의 밑변 — P′P″ = ${rootText(3, d)}`}cm입니다.`,
      family: `reflect-angle-${ang}`, meta: { d, k }
    });
  }
  if (kind === "wall") {
    const [x, y, z] = sample(TRIPLES.slice(0, 7)), a = randomInt(1, y - 1), c = y - a, bp = q(x * a, y);
    const html = (() => {
      const A = P(0, a), B = P(0, 0), C = P(x, 0), D = P(x, c), Pp = P(bp.v, 0), f = fitter([A, B, C, D], 250, 170, 30);
      return svg(250, 170, line(f(B), f(C), { width: 1.6 }) + line(f(A), f(B)) + line(f(C), f(D)) + line(f(A), f(Pp), { color: MARK }) + line(f(Pp), f(D), { color: MARK }) + rightMark(f(B), f(A), f(C)) + rightMark(f(C), f(D), f(B)) + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(D), "D"]], f(P(x / 2, y / 3))) + text(f(Pp).x, f(Pp).y + 16, "P", { size: 14, weight: 700 }), "벽 사이의 가장 짧은 길");
    })();
    return problem({
      prompt: `AB ⊥ BC, DC ⊥ BC이고 AB = ${a}cm, DC = ${c}cm, BC = ${x}cm입니다(A, D는 BC의 같은 쪽). 점 P가 BC 위를 움직일 때 AP + PD가 가장 작은 값과 그때 BP의 길이를 구하세요.`,
      subtype: "reflect", html, answer: `가장 작은 값 ${z}cm, BP ${frText(bp)}cm`,
      solution: `D를 BC에 대칭이동한 D′를 잡으면 AP + PD = AP + PD′ ≥ AD′입니다. AD′는 가로 ${x}, 세로 ${a} + ${c} = ${y}인 직각삼각형의 빗변이라 ${z}cm이고, P는 이 선분이 BC와 만나는 점이라 BP : PC = ${a} : ${c}, BP = ${x} × ${a}/${y} = ${frText(bp)}cm입니다.`,
      family: "reflect-wall", meta: { a, c }
    });
  }
  const [x, y, z] = sample(TRIPLES.slice(0, 6)), w = randomInt(1, 5) * 10, h1 = randomInt(1, y - 1) * 100, h2 = y * 100 - h1;
  return problem({
    prompt: `폭이 ${w}m인 곧은 강이 있습니다. 집은 강 아래쪽 강둑에서 ${h1}m, 학교는 강 위쪽 강둑에서 ${h2}m 떨어져 있고, 강둑 방향으로는 ${x * 100}m 떨어져 있습니다. 강둑에 수직인 다리를 하나 놓아 집에서 학교까지 가장 짧게 가려고 할 때 그 거리를 구하세요.`,
    subtype: "reflect", html: "", answer: `${z * 100 + w}m`,
    solution: `다리 길이 ${w}m는 어디에 놓아도 같으므로, 학교를 강 폭만큼 강 쪽으로 옮겨(평행이동) 강이 없다고 생각합니다. 그러면 가로 ${x * 100}m, 세로 ${h1} + ${h2} = ${y * 100}m인 직각삼각형의 빗변 ${z * 100}m가 가장 짧고, 다리를 더해 ${z * 100 + w}m입니다.`,
    family: "reflect-bridge", meta: { w }
  });
}

// 5. 각의 이등분선·접기로 만든 이등변삼각형과 직각삼각형
function c3BisectorFold({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["area", "perp"]) : sample(["area", "foldAD", "perp", "line", "foldC"]);
  if (kind === "area") {
    const L = randomInt(6, 20), x = randomInt(2, 8);
    return problem({
      prompt: `∠A = 90°인 직각삼각형 ABC에서 ∠B의 이등분선이 AC와 만나는 점을 D라 합니다. BC = ${L}cm, AD = ${x}cm일 때 삼각형 BDC의 넓이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${num(L * x / 2)}㎠`,
      solution: `D에서 BC에 수선 DE를 내리면 △ABD를 BD로 접은 모양이 △EBD라 DE = DA = ${x}cm(각의 이등분선 위의 점은 두 변까지 거리가 같음)입니다. △BDC = BC × DE ÷ 2 = ${L} × ${x} ÷ 2 = ${num(L * x / 2)}㎠입니다.`,
      family: "bisector-area", meta: { L, x }
    });
  }
  if (kind === "foldAD") {
    const [a, b, c] = sample(TRIPLES.slice(0, 8)), ab = a, ac = b, bc = c, AD = q(ac * ac - (bc - ab) ** 2, 2 * ac);
    return problem({
      prompt: `∠A = 90°인 직각삼각형 ABC에서 AB = ${ab}cm, AC = ${ac}cm, BC = ${bc}cm입니다. ∠B의 이등분선이 AC와 만나는 점을 D라 할 때 AD의 길이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${frText(AD)}cm`,
      solution: `△ABD를 BD로 접으면 A는 BC 위의 점 E에 옵니다: BE = AB = ${ab}, EC = ${bc} − ${ab} = ${bc - ab}, DE = AD = □, ∠DEC = 90°. 직각삼각형 DEC에서 DC × DC = □ × □ + ${bc - ab} × ${bc - ab}, DC = ${ac} − □이므로 ${ac * ac} − ${2 * ac} × □ = ${(bc - ab) ** 2}, □ = ${frText(AD)}cm입니다.`,
      family: "bisector-fold-ad", meta: { a: ab, b: ac }
    });
  }
  if (kind === "perp") {
    const s = randomInt(5, 15), S = s * randomInt(2, Math.floor(s / 2));   // 넓이는 두 변이 수직일 때(s × s ÷ 2)보다 클 수 없다
    return problem({
      prompt: `AB = AC = ${s}cm인 이등변삼각형 ABC의 넓이가 ${S}㎠입니다. 밑변 BC 위를 움직이는 점 P에서 AB, AC에 내린 수선의 발을 각각 Q, R이라 할 때 PQ + PR의 길이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${frText(q(2 * S, s))}cm`,
      solution: `AP를 그으면 △ABC = △ABP + △APC = ${s} × PQ ÷ 2 + ${s} × PR ÷ 2 = ${s} × (PQ + PR) ÷ 2입니다. PQ + PR = ${S} × 2 ÷ ${s} = ${frText(q(2 * S, s))}cm — P가 어디에 있어도 같습니다.`,
      family: "bisector-perp", meta: { s }
    });
  }
  if (kind === "line") {
    const ce = randomInt(3, 12), bd = ce + randomInt(2, 12);
    return problem({
      prompt: `∠A = 90°이고 AB = AC인 직각이등변삼각형 ABC의 꼭짓점 A를 지나 변 BC와 만나는 직선 l을 긋고, B, C에서 직선 l에 내린 수선의 발을 각각 D, E라 합니다. BD = ${bd}cm, CE = ${ce}cm일 때 DE의 길이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${bd - ce}cm`,
      solution: `△ABD와 △CAE에서 AB = CA, ∠ADB = ∠CEA = 90°, ∠BAD = 90° − ∠CAE = ∠ACE라 두 삼각형은 합동(A를 중심으로 90° 돌린 모양)입니다. AD = CE = ${ce}, AE = BD = ${bd}이므로 DE = AE − AD = ${bd} − ${ce} = ${bd - ce}cm입니다.`,
      family: "bisector-line", meta: { bd, ce }
    });
  }
  const [a, b, c] = sample(TRIPLES.slice(0, 8));   // AC = a, BC = b, AB = c (∠C = 90°)
  return problem({
    prompt: `∠C = 90°인 직각삼각형 ABC에서 AC = ${a}cm, BC = ${b}cm, AB = ${c}cm입니다. BC 위의 점 D와 A를 잇는 선분 AD를 접는 선으로 접었더니 점 C가 AB 위의 점 E에 왔습니다. 삼각형 BED의 둘레의 길이를 구하세요.`,
    subtype: "bisector", html: "", answer: `${b + c - a}cm`,
    solution: `접은 모양이라 DE = DC, AE = AC = ${a}입니다. △BED의 둘레 = BD + DE + EB = BD + DC + (AB − AE) = ${b} + (${c} − ${a}) = ${b + c - a}cm입니다.`,
    family: "bisector-fold-c", meta: { a, b, c }
  });
}

// 6. 각의 이등분선의 성질과 중점연결정리
function c3BisectorRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "midline"]) : sample(["ratio", "area", "midline", "perpMid", "midArea"]);
  if (kind === "ratio" || kind === "area") {
    // 세 변이 삼각형이 되게: AB = k·u, AC = k·v, BC = (u + v)·w, k(v − u) < BC < k(u + v) → BD = u·w
    let u, v, k, w;
    do { [u, v] = sample([[1, 2], [2, 3], [1, 3], [3, 4], [2, 5], [3, 5], [4, 5]]); k = randomInt(2, 5); w = randomInt(1, k - 1); } while (!((u + v) * w > k * (v - u)));
    const b = k * u, c = k * v, L = (u + v) * w, BD = q(L * b, b + c);
    if (kind === "ratio") return problem({
      prompt: `삼각형 ABC에서 AB = ${b}cm, AC = ${c}cm, BC = ${L}cm입니다. ∠A의 이등분선이 BC와 만나는 점을 D라 할 때 BD의 길이를 구하세요.`,
      subtype: "bisector", html: triFig(P(1.6, 4.2), P(0, 0), P(6, 0), (f) => line(f(P(1.6, 4.2)), f(P(6 * b / (b + c), 0)), { color: GREEN }) + text(f(P(6 * b / (b + c), 0)).x, f(P(0, 0)).y + 16, "D", { size: 14, weight: 700 })),
      answer: `${frText(BD)}cm`,
      solution: `B를 AD에 대칭이동하면 AC 위의 점 B′에 오고(AB′ = AB), △ABD와 △ADC는 D에서 AB, AC까지의 거리가 같아 넓이의 비 = AB : AC = ${b} : ${c}입니다. 높이가 같은 두 삼각형이라 BD : DC도 ${b} : ${c} — BD = ${L} × ${b}/${b + c} = ${frText(BD)}cm입니다.`,
      family: "bisector-ratio", meta: { b, c }
    });
    const S = (b + c) * randomInt(1, 4);
    return problem({
      prompt: `삼각형 ABC에서 AB = ${b}cm, AC = ${c}cm이고 넓이는 ${S}㎠입니다. ∠A의 이등분선이 BC와 만나는 점을 D라 할 때 삼각형 ABD의 넓이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${frText(q(S * b, b + c))}㎠`,
      solution: `D에서 AB, AC까지의 거리가 같으므로 △ABD : △ADC = AB : AC = ${b} : ${c}입니다. △ABD = ${S} × ${b}/${b + c} = ${frText(q(S * b, b + c))}㎠입니다.`,
      family: "bisector-area-ratio", meta: { b, c }
    });
  }
  if (kind === "midline" || kind === "midArea") {
    const L = 2 * randomInt(3, 15), S = 4 * randomInt(3, 20);
    return kind === "midline" ? problem({
      prompt: `삼각형 ABC에서 변 AB, AC의 가운데 점을 각각 M, N이라 합니다. BC = ${L}cm일 때 MN의 길이를 구하고, MN과 BC의 관계를 쓰세요.`,
      subtype: "bisector", html: "", answer: `${L / 2}cm, MN ∥ BC`,
      solution: `△AMN과 △ABC는 각 A를 함께 쓰고 AM : AB = AN : AC = 1 : 2라 닮음(피라미드 닮음)입니다. 그래서 MN ∥ BC이고 MN = BC ÷ 2 = ${L / 2}cm입니다(중점연결정리).`,
      family: "bisector-midline", meta: { L }
    }) : problem({
      prompt: `넓이가 ${S}㎠인 삼각형 ABC에서 세 변의 가운데 점을 이어 삼각형을 4개로 나누었습니다. 가운데 삼각형의 넓이를 구하세요.`,
      subtype: "bisector", html: "", answer: `${S / 4}㎠`,
      solution: `세 변의 가운데 점을 이은 선분은 모두 남은 변의 반(중점연결정리)이라, 네 삼각형은 모두 합동입니다. 가운데 삼각형 = ${S} ÷ 4 = ${S / 4}㎠입니다.`,
      family: "bisector-mid-area", meta: { S }
    });
  }
  const b = randomInt(4, 12), c = b + 2 * randomInt(1, 5);
  return problem({
    prompt: `삼각형 ABC에서 AB = ${b}cm, AC = ${c}cm입니다. 꼭짓점 B에서 ∠A의 이등분선에 내린 수선의 발을 H, 변 BC의 가운데 점을 M이라 할 때 HM의 길이를 구하세요.`,
    subtype: "bisector", html: "", answer: `${(c - b) / 2}cm`,
    solution: `BH를 늘여 AC와 만나는 점을 E라 하면, BE를 AH로 접은 모양이라 AE = AB = ${b}, H는 BE의 가운데 점입니다. EC = ${c} − ${b} = ${c - b}이고, H와 M은 BE, BC의 가운데 점이라 HM = EC ÷ 2 = ${(c - b) / 2}cm입니다(중점연결정리).`,
    family: "bisector-perp-mid", meta: { b, c }
  });
}

// ════ 4단원 회전변환 ════
// 7. 60° 회전 — 페르마 점, 정삼각형·정사각형 안의 점
function c3FermatRotation({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["viviani", "fermatAngle"]) : sample(["fermat", "eq345", "square123", "viviani", "fermatAngle"]);
  if (kind === "fermat") {
    let a, b;
    do { a = randomInt(2, 9); b = randomInt(2, 9); } while ((() => { const c2 = a * a + b * b - a * b, c = Math.sqrt(c2); return Math.acos((b * b + c2 - a * a) / (2 * b * c)) * 180 / Math.PI >= 120 || Math.acos((a * a + c2 - b * b) / (2 * a * c)) * 180 / Math.PI >= 120; })());   // 세 각이 모두 120°보다 작게(페르마 점이 안쪽)
    const s = a * a + b * b + a * b;
    return problem({
      prompt: `삼각형 ABC에서 BC = ${a}cm, AC = ${b}cm, ∠C = 60°입니다. 삼각형 안의 점 F에 대하여 AF + BF + CF가 가장 작은 값을 구하세요.`,
      subtype: "rotation", html: "", answer: `${rootText(s)}cm`,
      solution: `C를 중심으로 △CFA를 60° 돌리면 CF = FF′(정삼각형 CFF′), AF = A′F′이 되어 AF + BF + CF = BF + FF′ + F′A′ ≥ BA′입니다(A′는 AC를 한 변으로 바깥에 그린 정삼각형의 꼭짓점). ∠BCA′ = 60° + 60° = 120°라 BA′ × BA′ = ${a * a} + ${b * b} + ${a} × ${b} = ${s}(120°를 끼고 마주 보는 변), BA′ = ${rootText(s)}cm입니다.`,
      family: "fermat-min", meta: { a, b }
    });
  }
  if (kind === "eq345") {
    const k = randomInt(1, 4);
    return problem({
      prompt: `정삼각형 ABC의 안쪽에 PA = ${3 * k}, PB = ${4 * k}, PC = ${5 * k}인 점 P가 있습니다. ∠APB의 크기를 구하세요.`,
      subtype: "rotation", html: "", answer: "150°",
      solution: `B를 중심으로 △BPA를 60° 돌려 A가 C에 오게 하면 P는 P′로 갑니다. BP = BP′이고 ∠PBP′ = 60°라 △BPP′는 정삼각형(PP′ = ${4 * k}), P′C = PA = ${3 * k}입니다. △PP′C의 세 변 ${3 * k}, ${4 * k}, ${5 * k}는 직각삼각형이라 ∠PP′C = 90°, ∠APB = ∠CP′B = 60° + 90° = 150°입니다.`,
      family: "fermat-345", meta: { k }
    });
  }
  if (kind === "square123") {
    const k = randomInt(1, 5);
    return problem({
      prompt: `정사각형 ABCD의 안쪽에 PA = ${k}, PB = ${2 * k}, PC = ${3 * k}인 점 P가 있습니다. ∠APB의 크기를 구하세요.`,
      subtype: "rotation", html: "", answer: "135°",
      solution: `B를 중심으로 △BPA를 90° 돌려 A가 C에 오게 하면 P는 P′로 갑니다. △BPP′는 직각이등변삼각형이라 PP′ × PP′ = ${2 * k} × ${2 * k} × 2 = ${8 * k * k}, P′C = PA = ${k}입니다. ${8 * k * k} + ${k * k} = ${9 * k * k} = PC × PC라 ∠PP′C = 90°, ∠APB = ∠CP′B = 45° + 90° = 135°입니다.`,
      family: "fermat-square", meta: { k }
    });
  }
  if (kind === "viviani") {
    const s = 2 * randomInt(1, 8);
    return problem({
      prompt: `한 변이 ${s}cm인 정삼각형의 안쪽 한 점에서 세 변에 내린 수선의 길이를 모두 더하면 몇 cm인가요?`,
      subtype: "rotation", html: "", answer: `${rootText(3, s / 2)}cm`,
      solution: `점과 세 꼭짓점을 이으면 정삼각형이 세 삼각형으로 나뉩니다. 넓이 = ${s} × (세 수선의 합) ÷ 2 = ${s} × (높이) ÷ 2라 세 수선의 합 = 정삼각형의 높이 = ${s / 2} × √3 = ${rootText(3, s / 2)}cm입니다(점이 어디에 있어도 같습니다).`,
      family: "fermat-viviani", meta: { s }
    });
  }
  return problem({
    prompt: `세 각이 모두 120°보다 작은 삼각형 ABC에서, 세 꼭짓점까지의 거리의 합이 가장 작은 점(페르마 점) F를 잡았습니다. ∠AFB의 크기를 구하세요.`,
    subtype: "rotation", html: "", answer: "120°",
    solution: `△AFC를 C 중심으로 60° 돌려 AF + BF + CF를 한 꺾은선 B-F-F′-A′로 펴면, 가장 짧을 때 이 선이 곧아야 해서 ∠BFC = 180° − 60° = 120°입니다. 같은 까닭으로 세 각 ∠AFB, ∠BFC, ∠CFA가 모두 120°입니다.`,
    family: "fermat-angle", meta: {}
  });
}

// 8. 각 따라가기(이등변삼각형·정사각형·정삼각형)
function c3AngleChase({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["dae", "isoBD"]) : sample(["dae", "isoBD", "squareIn", "squareOut", "isoExt"]);
  if (kind === "dae") {
    const A = 2 * randomInt(45, 70);   // ∠A가 가장 큰 각이어야 D, E가 BC 위에 온다 — 90° 이상으로
    return problem({
      prompt: `삼각형 ABC에서 ∠BAC = ${A}°입니다. 변 BC 위에 BD = BA, CE = CA가 되도록 점 D, E를 잡을 때 ∠DAE의 크기를 구하세요.`,
      subtype: "chase", html: "", answer: `${90 - A / 2}°`,
      solution: `△BAD는 BA = BD인 이등변삼각형이라 ∠BAD = (180° − ∠B) ÷ 2, 같은 방법으로 ∠CAE = (180° − ∠C) ÷ 2입니다. ∠DAE = ∠BAD + ∠CAE − ∠BAC = 180° − (∠B + ∠C) ÷ 2 − ${A}° = 180° − ${(180 - A) / 2}° − ${A}° = ${90 - A / 2}°입니다.`,
      family: "chase-dae", meta: { A }
    });
  }
  if (kind === "isoBD") {
    const x = 2 * randomInt(5, 26);
    return problem({
      prompt: `AB = AC이고 ∠A = ${x}°인 이등변삼각형 ABC의 변 AC 위에 BD = BC가 되는 점 D를 잡았습니다. ∠ABD의 크기를 구하세요.`,
      subtype: "chase", html: "", answer: `${90 - 3 * x / 2}°`,
      solution: `∠B = ∠C = (180° − ${x}°) ÷ 2 = ${(180 - x) / 2}°입니다. △BCD는 BD = BC라 ∠BDC = ∠C = ${(180 - x) / 2}°, ∠DBC = 180° − ${180 - x}° = ${x}°입니다. ∠ABD = ${(180 - x) / 2}° − ${x}° = ${90 - 3 * x / 2}°입니다.`,
      family: "chase-iso-bd", meta: { x }
    });
  }
  if (kind === "squareIn" || kind === "squareOut") {
    const inside = kind === "squareIn", ask = sample(["AED", "EAB"]);
    const ans = inside ? (ask === "AED" ? 150 : 75) : (ask === "AED" ? 30 : 15);
    return problem({
      prompt: `정사각형 ABCD의 변 BC를 한 변으로 하는 정삼각형 EBC를 정사각형의 ${inside ? "안쪽" : "바깥쪽"}에 그렸습니다. ${ask === "AED" ? "∠AED" : "∠EAB"}의 크기를 구하세요.`,
      subtype: "chase", html: "", answer: `${ans}°`,
      solution: inside ? `BA = BC = BE라 △BAE는 이등변삼각형이고 ∠ABE = 90° − 60° = 30°, ∠BAE = ∠BEA = (180° − 30°) ÷ 2 = 75°입니다. 같은 방법으로 ∠CED = 75°이므로 ∠AED = 360° − 75° − 75° − 60° = 150°입니다.`
        : `BA = BC = BE라 △BAE는 이등변삼각형이고 ∠ABE = 90° + 60° = 150°, ∠BAE = ∠BEA = (180° − 150°) ÷ 2 = 15°입니다. 같은 방법으로 ∠CED = 15°이므로 ∠AED = 60° − 15° − 15° = 30°입니다.`,
      family: `chase-square-${inside ? "in" : "out"}-${ask}`, meta: {}
    });
  }
  const x = 4 * randomInt(5, 20);
  return problem({
    prompt: `AB = AC이고 ∠A = ${x}°인 이등변삼각형 ABC에서, 변 BC를 C 쪽으로 늘인 직선 위에 CD = CA인 점 D를 잡았습니다. ∠ADB의 크기를 구하세요.`,
    subtype: "chase", html: "", answer: `${num((180 - x) / 4)}°`,
    solution: `∠ACB = (180° − ${x}°) ÷ 2 = ${(180 - x) / 2}°이고, △CAD는 CA = CD인 이등변삼각형이라 바깥각 ∠ACB = ∠CAD + ∠CDA = 2 × ∠ADB입니다. ∠ADB = ${(180 - x) / 2}° ÷ 2 = ${num((180 - x) / 4)}°입니다.`,
    family: "chase-iso-ext", meta: { x }
  });
}

export const COURSE3_G4_GENERATORS = plainText({
  c3EqualAreaMove, c3CevianArea, c3LeverRatio, c3ReflectPath, c3BisectorFold, c3BisectorRatio, c3FermatRotation, c3AngleChase
});
export const COURSE3_G4_TYPE_ROWS = [
  ["c3-equal-area-move", "geometry", "넓이분할", "등적변형 — 평행선으로 옮겨도 같은 넓이", "c3EqualAreaMove"],
  ["c3-cevian-area", "geometry", "넓이분할", "꼭짓점을 함께 쓰는 삼각형의 넓이(넓이 분할)", "c3CevianArea"],
  ["c3-lever-ratio", "geometry", "지렛대와 닮음", "지렛대의 원리로 선분의 비", "c3LeverRatio"],
  ["c3-reflect-path", "geometry", "대칭변환", "대칭이동으로 가장 짧은 길", "c3ReflectPath"],
  ["c3-bisector-fold", "geometry", "대칭변환", "각의 이등분선·접기로 만든 이등변삼각형", "c3BisectorFold"],
  ["c3-bisector-ratio", "geometry", "대칭변환", "각의 이등분선의 성질과 중점연결정리", "c3BisectorRatio"],
  ["c3-fermat-rotation", "geometry", "회전변환", "60°·90° 회전과 페르마 점", "c3FermatRotation"],
  ["c3-angle-chase", "geometry", "회전변환", "이등변삼각형·정사각형의 각 따라가기", "c3AngleChase"]
];
export const COURSE3_G4_GUIDES = Object.freeze({
  "c3-equal-area-move": "밑변이 같고 평행선 사이에 있는 삼각형은 넓이가 같습니다 — 꼭짓점을 평행선을 따라 옮겨 모양을 바꿉니다.",
  "c3-cevian-area": "한 각을 함께 쓰는 두 삼각형의 넓이의 비 = 그 각을 낀 두 변의 곱의 비입니다.",
  "c3-lever-ratio": "꼭짓점에 무게를 달아 각 점에서 균형을 맞추면, 선분의 비는 무게의 거꾸로 비입니다.",
  "c3-reflect-path": "직선 위를 들렀다 가는 길은 한 점을 그 직선에 접어 옮기면 곧은 선 하나가 됩니다.",
  "c3-bisector-fold": "각의 이등분선으로 접으면 합동 — 이등분선 위의 점에서 두 변까지의 거리가 같습니다.",
  "c3-bisector-ratio": "각의 이등분선은 마주 보는 변을 두 변의 비로 나누고, 두 변의 가운데 점을 이은 선분은 남은 변의 반입니다.",
  "c3-fermat-rotation": "한 점을 꼭짓점 중심으로 60°(정사각형은 90°) 돌리면 흩어진 세 길이가 한 삼각형에 모입니다.",
  "c3-angle-chase": "같은 길이를 찾아 이등변삼각형을 만들고, 밑각·바깥각으로 각을 따라갑니다."
});
