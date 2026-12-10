// 4과정 G4 「원과 비례」 교재(N21 신판) 유사문제 생성기. 약속은 4과정 G1~G3 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해 검산하고, 어긋나면 던진다 —
// tools/check-course4.mjs가 모든 유형을 여러 번 돌려 다시 확인한다. 연습 게임은 숫자판이라 답이 숫자 꼴이다(근호가 나오면 제곱을 묻는다).
// 단원: 1 원과 직선 · 2 공통접선과 원주각 · 3 원과 비례 · 4 수열의 합
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, P, gcd, problem, svg, text, line, poly, circle, dot } from "./course3-kit.js?v=20261129i";

const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4g4 검산 실패(${what}): ${v} ≠ ${w}`); };
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; };
const isSq = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; };
const lab = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]];
const flipTrip = () => { const [a, b, c] = sample(TRIP); return Math.random() < 0.5 ? [a, b, c] : [b, a, c]; };
// 활꼴: 반지름 r, 높이 h, 반현 a (a² = 2rh − h²)
const SEGMENTS = (() => { const out = []; for (let r = 3; r <= 30; r += 1) for (let h = 1; h < r; h += 1) { const a = isSq(2 * r * h - h * h); if (a) out.push([r, h, a]); } return out; })();

// ════ 1단원 원과 직선 ════
// 1. 현의 수직이등분선 — 반지름, 현, 중심에서 현까지의 거리, 활꼴
function c4ChordDist({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["chord", "dist"]) : sample(["chord", "dist", "radius", "segment", "segment"]);
  const [a, d, r] = flipTrip();
  const html = (a0, d0, r0) => { const O = P(125, 95), A = P(125 - 70, 95 + 45), B = P(125 + 70, 95 + 45), M = P(125, 140); return svg(250, 185, circle(O, 78, { color: INK, width: 1.8 }) + line(A, B, { color: GREEN, width: 2 }) + line(O, M, { color: MARK, width: 1.6, dash: "5 4" }) + dot(O, 3, INK) + lab(O, "O", 10, -4) + lab(M, "M", 10, 14) + lab(A, "A", -16, 6) + lab(B, "B", 8, 6) + text(100, 118, d0, { size: 13 }) + text(140, 158, a0, { size: 13 }) + text(155, 90, r0, { size: 13 }), "원의 현과 수선"); };
  if (kind === "chord") return problem({ prompt: `반지름이 ${r}인 원의 중심 O에서 현 AB까지의 거리가 ${d}입니다. 현 AB의 길이를 구하세요.`, subtype: "chord-distance", html: html("", `${d}`, `${r}`), answer: String(2 * a), solution: `중심에서 현에 내린 수선은 현을 수직이등분합니다. 반현² = ${r}² − ${d}² = ${r * r - d * d}이므로 반현은 ${a}이고 AB = 2 × ${a} = ${2 * a}입니다.`, family: "chord-length" });
  if (kind === "dist") return problem({ prompt: `반지름이 ${r}인 원에서 길이가 ${2 * a}인 현 AB가 있습니다. 중심 O에서 현 AB까지의 거리를 구하세요.`, subtype: "chord-distance", html: html(`${a}`, "", `${r}`), answer: String(d), solution: `수선의 발 M은 현의 중점이므로 AM = ${a}입니다. OM² = ${r}² − ${a}² = ${r * r - a * a}이므로 OM = ${d}입니다.`, family: "chord-dist" });
  if (kind === "radius") return problem({ prompt: `원의 중심 O에서 길이가 ${2 * a}인 현 AB까지의 거리가 ${d}입니다. 이 원의 반지름을 구하세요.`, subtype: "chord-distance", html: html(`${a}`, `${d}`, ""), answer: String(r), solution: `AM = ${a}, OM = ${d}인 직각삼각형 OAM에서 OA² = ${a}² + ${d}² = ${a * a + d * d}이므로 반지름은 ${r}입니다.`, family: "chord-radius" });
  const [R, h, half] = sample(SEGMENTS);
  guard(half * half + (R - h) ** 2, R * R, "활꼴");
  return problem({ prompt: `원의 일부인 활꼴에서 현의 길이가 ${2 * half}이고 활꼴의 높이(현의 중점에서 호까지의 거리)가 ${h}입니다. 이 원의 반지름을 구하세요.`, subtype: "chord-distance", html: "", answer: String(R), solution: `반지름을 r라 하면 중심에서 현까지의 거리는 r − ${h}입니다. ${half}² + (r − ${h})² = r²을 풀면 ${half * half} + ${h * h} = ${2 * h}r이므로 r = ${R}입니다.`, family: "chord-segment" });
}

// 2. 원 밖의 점에서 그은 접선의 길이 · 맞닿은 두 원과 공통접선
function c4TangentLen({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "point" : sample(["point", "point", "dist", "touch", "perim"]);
  if (kind === "touch") {
    for (let t = 0; t < 100; t += 1) { const R = randomInt(2, 20), r = randomInt(1, R - 1), s = isSq(R * r); if (!s) continue; return problem({ prompt: `반지름이 ${R}, ${r}인 두 원이 외접합니다. 두 원의 공통외접선에서 두 접점 사이의 거리를 구하세요.`, subtype: "tangent-length", html: "", answer: String(2 * s), solution: `중심 사이의 거리는 ${R + r}, 반지름의 차는 ${R - r}이므로 접점 사이의 거리는 √(${R + r}² − ${R - r}²) = √${4 * R * r} = ${2 * s}입니다. (2√(Rr))`, family: "tangent-touch" }); }
    return c4TangentLen({ difficulty: 2 });
  }
  if (kind === "perim") { const t = randomInt(3, 15); return problem({ prompt: `원 밖의 점 P에서 원에 그은 두 접선의 접점을 A, B라 하고, 호 AB 위의 한 점에서 그은 접선이 PA, PB와 만나는 점을 각각 D, E라 합니다. PA = ${t}일 때, 삼각형 PDE의 둘레를 구하세요.`, subtype: "tangent-length", html: "", answer: String(2 * t), solution: `한 점에서 원에 그은 두 접선의 길이는 같습니다. 삼각형 PDE의 둘레 = PD + DE + EP = PD + (DA + EB) + EP = PA + PB = 2 × ${t} = ${2 * t}입니다.`, family: "tangent-perimeter" }); }
  const [r, t, d] = flipTrip();
  guard(r * r + t * t, d * d, "접선");
  if (kind === "dist") return problem({ prompt: `반지름이 ${r}인 원 밖의 점 P에서 원에 그은 접선의 길이가 ${t}입니다. 점 P에서 원의 중심까지의 거리를 구하세요.`, subtype: "tangent-length", html: "", answer: String(d), solution: `접점과 중심을 이은 반지름은 접선에 수직입니다. PO² = ${r}² + ${t}² = ${d * d}이므로 PO = ${d}입니다.`, family: "tangent-dist" });
  return problem({ prompt: `반지름이 ${r}인 원 밖의 점 P에서 원의 중심 O까지의 거리가 ${d}입니다. 점 P에서 원에 그은 접선의 길이를 구하세요.`, subtype: "tangent-length", html: "", answer: String(t), solution: `접점 T에서 ∠PTO = 90°이므로 PT² = PO² − OT² = ${d}² − ${r}² = ${t * t}이고 PT = ${t}입니다.`, family: "tangent-point" });
}

// 3. 원에 외접하는 사각형·삼각형 — 접선의 길이는 같다
function c4CircumQuadSides({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "quad" : sample(["quad", "tri", "quadperim"]);
  if (kind === "quad") { const ab = randomInt(3, 12), cd = randomInt(3, 12), bc = randomInt(2, ab + cd - 2); return problem({ prompt: `사각형 ABCD가 한 원에 외접하고 AB = ${ab}, BC = ${bc}, CD = ${cd}입니다. DA의 길이를 구하세요.`, subtype: "circumscribed", html: "", answer: String(ab + cd - bc), solution: `원에 외접하는 사각형은 마주 보는 두 변의 길이의 합이 같습니다. AB + CD = BC + DA이므로 DA = ${ab} + ${cd} − ${bc} = ${ab + cd - bc}입니다.`, family: "circum-quad" }); }
  if (kind === "quadperim") { const s = randomInt(10, 30); return problem({ prompt: `사각형 ABCD가 원에 외접하고 AB + CD = ${s}입니다. 이 사각형의 둘레를 구하세요.`, subtype: "circumscribed", html: "", answer: String(2 * s), solution: `마주 보는 두 변의 합이 같으므로 BC + DA = AB + CD = ${s}입니다. 둘레 = ${s} + ${s} = ${2 * s}입니다.`, family: "circum-perim" }); }
  for (let t = 0; t < 100; t += 1) {
    const x = randomInt(1, 6), y = randomInt(1, 6), z = randomInt(1, 6);   // 접선의 길이: A에서 x, B에서 y, C에서 z
    const ab = x + y, bc = y + z, ca = z + x;
    return problem({ prompt: `삼각형 ABC의 내접원이 세 변과 만납니다. AB = ${ab}, BC = ${bc}, CA = ${ca}일 때, 꼭짓점 A에서 접점까지의 길이를 구하세요.`, subtype: "circumscribed", html: "", answer: String(x), solution: `A, B, C에서 내접원까지의 접선의 길이를 x, y, z라 하면 x + y = ${ab}, y + z = ${bc}, z + x = ${ca}입니다. 모두 더해 2(x + y + z) = ${ab + bc + ca}이므로 x + y + z = ${(ab + bc + ca) / 2}이고 x = ${(ab + bc + ca) / 2} − ${bc} = ${x}입니다.`, family: "circum-tri" });
  }
  throw new Error("c4CircumQuadSides");
}

// 4. 내접원·방접원의 반지름
const HERON = [[13, 14, 15, 84], [5, 5, 6, 12], [6, 25, 29, 60], [7, 15, 20, 42], [9, 10, 17, 36], [8, 15, 17, 60], [10, 13, 13, 60], [4, 13, 15, 24], [9, 12, 15, 54], [13, 20, 21, 126]];
function c4InCircle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "right" : sample(["right", "general", "ex", "general"]);
  if (kind === "right") { const [a, b, c] = flipTrip(); guard(a * a + b * b, c * c, "직각삼각형"); const r = (a + b - c) / 2; return problem({ prompt: `∠C = 90°인 직각삼각형 ABC에서 BC = ${a}, CA = ${b}, AB = ${c}입니다. 내접원의 반지름을 구하세요.`, subtype: "incircle", html: "", answer: fr(a + b - c, 2), solution: `직각삼각형의 내접원의 반지름은 (두 직각변의 합 − 빗변) ÷ 2입니다. (${a} + ${b} − ${c}) ÷ 2 = ${fr(a + b - c, 2)}입니다.`, family: "incircle-right" }); }
  const [a, b, c, S] = sample(HERON), s = (a + b + c) / 2;
  guard(Math.sqrt(s * (s - a) * (s - b) * (s - c)), S, "헤론");
  if (kind === "general") return problem({ prompt: `삼각형 ABC의 세 변이 BC = ${a}, CA = ${b}, AB = ${c}이고 넓이가 ${S}입니다. 내접원의 반지름을 구하세요.`, subtype: "incircle", html: "", answer: fr(2 * S, a + b + c), solution: `삼각형의 넓이 = (1/2) × r × (세 변의 합)이므로 r = 2 × ${S} ÷ ${a + b + c} = ${fr(2 * S, a + b + c)}입니다.`, family: "incircle-general" });
  return problem({ prompt: `삼각형 ABC의 세 변이 BC = ${a}, CA = ${b}, AB = ${c}이고 넓이가 ${S}입니다. 변 BC에 접하고 변 AB, AC의 연장선에 접하는 방접원의 반지름을 구하세요.`, subtype: "incircle", html: "", answer: fr(S, s - a), solution: `방접원의 반지름 r_a = 넓이 ÷ (s − a)입니다. s = (${a} + ${b} + ${c}) ÷ 2 = ${s}이므로 r_a = ${S} ÷ ${s - a} = ${fr(S, s - a)}입니다.`, family: "excircle" });
}

// ════ 2단원 공통접선과 원주각 ════
// 1. 두 원의 공통외접선·공통내접선의 길이
function c4CommonTangent({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "ext" : sample(["ext", "int", "ext", "dist"]);
  const [x, y, z] = flipTrip();
  if (kind === "ext") { const r = randomInt(1, 8), R = r + x; return problem({ prompt: `반지름이 ${R}, ${r}인 두 원의 중심 사이의 거리가 ${z}입니다. 이 두 원의 공통외접선에서 두 접점 사이의 거리를 구하세요.`, subtype: "common-tangent", html: "", answer: String(y), solution: `접점 사이의 거리² = (중심거리)² − (반지름의 차)² = ${z}² − ${x}² = ${y * y}이므로 ${y}입니다.`, family: "common-ext" }); }
  if (kind === "int") { const r = randomInt(1, Math.max(1, x - 1)), R = x - r; if (R < 1) return c4CommonTangent({ difficulty }); return problem({ prompt: `반지름이 ${R}, ${r}인 두 원의 중심 사이의 거리가 ${z}입니다. 이 두 원의 공통내접선에서 두 접점 사이의 거리를 구하세요.`, subtype: "common-tangent", html: "", answer: String(y), solution: `접점 사이의 거리² = (중심거리)² − (반지름의 합)² = ${z}² − (${R} + ${r})² = ${y * y}이므로 ${y}입니다.`, family: "common-int" }); }
  const r = randomInt(1, 8), R = r + x;
  return problem({ prompt: `반지름이 ${R}, ${r}인 두 원의 공통외접선에서 두 접점 사이의 거리가 ${y}입니다. 두 원의 중심 사이의 거리를 구하세요.`, subtype: "common-tangent", html: "", answer: String(z), solution: `중심 사이의 거리² = ${y}² + (${R} − ${r})² = ${y * y + x * x}이므로 ${z}입니다.`, family: "common-dist" });
}

// 2. 원주각과 중심각, 접현각
function c4InscribedAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "center" : sample(["center", "semi", "tc", "arcs", "inside", "outside"]);
  if (kind === "center") { const x = randomInt(15, 85); return problem({ prompt: `원 O에서 호 AB에 대한 중심각 ∠AOB = ${2 * x}°일 때, 호 AB 위에 있지 않은 원 위의 점 C에 대한 원주각 ∠ACB의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${x}°`, solution: `한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 반입니다. ${2 * x}° ÷ 2 = ${x}°입니다.`, family: "angle-center" }); }
  if (kind === "semi") { const a = randomInt(20, 70); return problem({ prompt: `선분 AB가 원 O의 지름이고 원 위의 점 C에 대하여 ∠CAB = ${a}°입니다. ∠ABC의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${90 - a}°`, solution: `지름에 대한 원주각은 90°이므로 ∠ACB = 90°입니다. ∠ABC = 180° − 90° − ${a}° = ${90 - a}°입니다.`, family: "angle-semi" }); }
  if (kind === "tc") { const m = 2 * randomInt(20, 80); return problem({ prompt: `원 위의 점 A에서의 접선과 현 AB가 이루는 각이 호 AB를 사이에 두고 있습니다. 호 AB의 크기가 ${m}°일 때 접선과 현 AB가 이루는 각의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${m / 2}°`, solution: `접선과 현이 이루는 각(접현각)은 그 각 안에 있는 호에 대한 원주각과 같습니다. ${m}° ÷ 2 = ${m / 2}°입니다.`, family: "angle-tangent-chord" }); }
  if (kind === "arcs") { const [p, q, r] = sample([[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 7], [1, 1, 2]]), t = p + q + r; if (360 % t) return c4InscribedAngle({ difficulty }); const ang = 360 * p / t / 2; return problem({ prompt: `원 위의 세 점 A, B, C가 원을 호 AB : 호 BC : 호 CA = ${p} : ${q} : ${r}로 나눕니다. ∠ACB의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${ang}°`, solution: `호 AB의 크기는 360° × ${p}/${t} = ${360 * p / t}°이고, 원주각 ∠ACB는 그 반인 ${ang}°입니다.`, family: "angle-arcs" }); }
  if (kind === "inside") { const a = 2 * randomInt(20, 70), b = 2 * randomInt(20, 70); return problem({ prompt: `원 안에서 두 현 AC, BD가 점 P에서 만납니다. 호 AB의 크기가 ${a}°, 호 CD의 크기가 ${b}°일 때 ∠APB의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${(a + b) / 2}°`, solution: `두 현이 원 안에서 만나 이루는 각은 (마주 보는 두 호의 합) ÷ 2입니다. (${a}° + ${b}°) ÷ 2 = ${(a + b) / 2}°입니다.`, family: "angle-inside" }); }
  const near = 2 * randomInt(10, 40), far = near + 2 * randomInt(10, 60);
  return problem({ prompt: `원 밖의 점 P에서 원에 그은 두 할선이 원과 만나는 점을 각각 A, B와 C, D라 합니다. 가까운 호 BD의 크기가 ${near}°, 먼 호 AC의 크기가 ${far}°일 때 ∠P의 크기를 구하세요.`, subtype: "inscribed-angle", html: "", answer: `${(far - near) / 2}°`, solution: `원 밖에서 만나 이루는 각은 (먼 호 − 가까운 호) ÷ 2입니다. (${far}° − ${near}°) ÷ 2 = ${(far - near) / 2}°입니다.`, family: "angle-outside" });
}

// 3. 원에 내접하는 사각형
function c4CyclicQuad({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "opp" : sample(["opp", "ext", "tri"]);
  const a = randomInt(50, 110);
  if (kind === "opp") return problem({ prompt: `원에 내접하는 사각형 ABCD에서 ∠A = ${a}°일 때, ∠C의 크기를 구하세요.`, subtype: "cyclic-quad", html: "", answer: `${180 - a}°`, solution: `원에 내접하는 사각형은 마주 보는 두 각의 합이 180°입니다. ∠C = 180° − ${a}° = ${180 - a}°입니다.`, family: "cyclic-opp" });
  if (kind === "ext") return problem({ prompt: `원에 내접하는 사각형 ABCD에서 변 CB를 B 쪽으로 늘인 선 위에 점 E가 있습니다. ∠D = ${a}°일 때 ∠ABE의 크기를 구하세요.`, subtype: "cyclic-quad", html: "", answer: `${a}°`, solution: `∠ABE는 ∠ABC의 외각이고, 내접사각형에서 한 외각은 그 이웃하지 않는 맞은편 내각과 같습니다. ∠ABE = ∠D = ${a}°입니다.`, family: "cyclic-ext" });
  // ∠P를 20° 이상으로 두어 두 연장선이 B·C 너머에서 만나게 한다.
  const d = randomInt(50, Math.min(100, 160 - a));
  return problem({ prompt: `원에 내접하는 사각형 ABCD에서 변 AB의 연장선과 변 DC의 연장선이 점 P에서 만납니다. ∠A = ${a}°, ∠D = ${d}°일 때 ∠P의 크기를 구하세요.`, subtype: "cyclic-quad", html: "", answer: `${180 - a - d}°`, solution: `삼각형 PAD에서 ∠P = 180° − ∠A − ∠D = 180° − ${a}° − ${d}° = ${180 - a - d}°입니다.`, family: "cyclic-tri" });
}

// ════ 3단원 원과 비례 ════
// 1. 방멱 — 두 현, 두 할선, 접선과 할선
function c4PowerPoint({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "chords" : sample(["chords", "secants", "tangent", "chords", "tangent"]);
  const figure = (name) => { const O = P(125, 95); return svg(250, 185, circle(O, 70, { color: INK, width: 1.8 }) + (name === "chords" ? line(P(65, 70), P(185, 130), { color: GREEN, width: 1.8 }) + line(P(75, 135), P(180, 55), { color: MARK, width: 1.8 }) + dot(P(125, 99), 3.5, INK) + lab(P(125, 99), "P", 6, 16) : line(P(240, 95), P(60, 95), { color: GREEN, width: 1.8 }) + line(P(240, 95), P(200, 40), { color: MARK, width: 1.8 }) + lab(P(240, 95), "P", 0, 16)), "방멱의 정리"); };
  if (kind === "chords") { for (let t = 0; t < 100; t += 1) { const a = randomInt(2, 12), b = randomInt(2, 12), c = randomInt(2, 12); if ((a * b) % c || a * b / c === 0) continue; return problem({ prompt: `원 안의 점 P에서 두 현 AB, CD가 만납니다. PA = ${a}, PB = ${b}, PC = ${c}일 때, PD의 길이를 구하세요.`, subtype: "power-point", html: figure("chords"), answer: String(a * b / c), solution: `한 점에서 만나는 두 현에서 PA × PB = PC × PD입니다. ${a} × ${b} = ${c} × PD이므로 PD = ${a * b / c}입니다.`, family: "power-chords" }); } }
  if (kind === "secants") { for (let t = 0; t < 100; t += 1) { const pa = randomInt(2, 8), ab = randomInt(2, 12), pc = randomInt(2, 8), pb = pa + ab; if ((pa * pb) % pc) continue; const pd = pa * pb / pc; if (pd <= pc) continue; return problem({ prompt: `원 밖의 점 P에서 원에 두 할선을 그었더니 각각 점 A, B와 C, D에서 원과 만납니다. (PA < PB, PC < PD) PA = ${pa}, AB = ${ab}, PC = ${pc}일 때, CD의 길이를 구하세요.`, subtype: "power-point", html: figure("secants"), answer: String(pd - pc), solution: `PB = PA + AB = ${pb}이고 PA × PB = PC × PD이므로 ${pa} × ${pb} = ${pc} × PD, PD = ${pd}입니다. CD = PD − PC = ${pd - pc}입니다.`, family: "power-secants" }); } }
  for (let t = 0; t < 200; t += 1) { const a = randomInt(1, 12), b = randomInt(a + 1, 20), s = isSq(a * b); if (!s) continue; return problem({ prompt: `원 밖의 점 P에서 원에 접선을 그어 접점을 T라 하고, 점 P를 지나는 할선이 원과 만나는 점을 A, B라 합니다. (PA < PB) PA = ${a}, PB = ${b}일 때, PT의 길이를 구하세요.`, subtype: "power-point", html: figure("tangent"), answer: String(s), solution: `접선과 할선에서 PT² = PA × PB입니다. PT² = ${a} × ${b} = ${a * b}이므로 PT = ${s}입니다.`, family: "power-tangent" }); }
  return c4PowerPoint({ difficulty: 1 });
}

// 2. 우산정리 — 호의 중점 M에서 MA² = MC × MD
function c4Umbrella({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sq" : sample(["sq", "md"]);
  if (kind === "sq") { const mc = randomInt(2, 9), cd = randomInt(2, 12); return problem({ prompt: `원 위의 호 AB의 중점을 M이라 하고, 점 M을 지나는 직선이 현 AB와 만나는 점을 C, 원과 다시 만나는 점을 D라 합니다. MC = ${mc}, CD = ${cd}일 때, MA²의 값을 구하세요.`, subtype: "umbrella", html: "", answer: String(mc * (mc + cd)), solution: `호 AB의 중점 M에서 MA² = MC × MD입니다. MD = MC + CD = ${mc + cd}이므로 MA² = ${mc} × ${mc + cd} = ${mc * (mc + cd)}입니다.`, family: "umbrella-sq" }); }
  for (let t = 0; t < 100; t += 1) { const ma = randomInt(3, 12), mc = randomInt(2, ma - 1); if ((ma * ma) % mc) continue; const md = ma * ma / mc; return problem({ prompt: `원 위의 호 AB의 중점을 M이라 하고, 점 M을 지나는 직선이 현 AB와 만나는 점을 C, 원과 다시 만나는 점을 D라 합니다. MA = ${ma}, MC = ${mc}일 때, MD의 길이를 구하세요.`, subtype: "umbrella", html: "", answer: String(md), solution: `MA² = MC × MD에서 ${ma * ma} = ${mc} × MD이므로 MD = ${md}입니다.`, family: "umbrella-md" }); }
  return c4Umbrella({ difficulty: 1 });
}

// 3. 톨레미의 정리
function c4Ptolemy({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "tri" : sample(["tri", "trap", "trap"]);
  if (kind === "tri") { const pb = randomInt(2, 12), pc = randomInt(2, 12); return problem({ prompt: `정삼각형 ABC가 원에 내접하고 점 P는 호 BC(점 A를 포함하지 않는 호) 위의 점입니다. PB = ${pb}, PC = ${pc}일 때, PA의 길이를 구하세요.`, subtype: "ptolemy", html: "", answer: String(pb + pc), solution: `사각형 ABPC는 원에 내접하므로 톨레미의 정리에서 PA × BC = AB × PC + AC × PB입니다. AB = AC = BC이므로 PA = PB + PC = ${pb + pc}입니다.`, family: "ptolemy-tri" }); }
  const c = randomInt(3, 10), a = randomInt(2, 8), b = a + randomInt(2, 8);
  return problem({ prompt: `AD // BC인 등변사다리꼴 ABCD가 원에 내접하고 AB = CD = ${c}, AD = ${a}, BC = ${b}입니다. 대각선 AC의 길이의 제곱을 구하세요.`, subtype: "ptolemy", html: "", answer: String(c * c + a * b), solution: `등변사다리꼴의 두 대각선은 길이가 같습니다. 톨레미의 정리에서 AC × BD = AB × CD + AD × BC이므로 AC² = ${c}² + ${a} × ${b} = ${c * c + a * b}입니다.`, family: "ptolemy-trap" });
}

// ════ 4단원 수열의 합 ════
// 1. 계차수열 — 이웃한 항의 차가 규칙을 이룬다
function c4DiffSeq({ difficulty = 2 }) {
  const a1 = randomInt(1, 9), b1 = randomInt(1, 5), step = randomInt(1, 4), kind = difficulty <= 1 ? "nth" : sample(["nth", "nth", "which"]);
  const b = (k) => b1 + (k - 1) * step;    // k번째 계차
  const terms = [a1]; for (let k = 1; k <= 40; k += 1) terms.push(terms[k - 1] + b(k));
  const list = terms.slice(0, 5).join(", ");
  if (kind === "nth") { const n = randomInt(7, 16); const closed = a1 + (n - 1) * b1 + step * (n - 1) * (n - 2) / 2; guard(terms[n - 1], closed, "계차수열"); return problem({ prompt: `수열 ${list}, ⋯ 에서 이웃한 두 항의 차를 차례로 쓰면 등차수열을 이룹니다. 이 수열의 ${n}번째 항을 구하세요.`, subtype: "difference-sequence", html: "", answer: String(terms[n - 1]), solution: `계차수열은 ${b(1)}, ${b(2)}, ${b(3)}, ⋯로 첫째항 ${b1}, 공차 ${step}인 등차수열입니다. a_${n} = ${a1} + (계차수열의 첫째항부터 ${n - 1}번째 항까지의 합) = ${a1} + ${terms[n - 1] - a1} = ${terms[n - 1]}입니다.`, family: "diff-nth" }); }
  const n = randomInt(6, 14), T = terms[n - 1];
  return problem({ prompt: `수열 ${list}, ⋯ 에서 이웃한 두 항의 차를 차례로 쓰면 등차수열을 이룹니다. 이 수열에서 ${T}는 몇 번째 항인가요?`, subtype: "difference-sequence", html: "", answer: String(n), solution: `계차수열은 ${b(1)}, ${b(2)}, ${b(3)}, ⋯로 첫째항 ${b1}, 공차 ${step}입니다. 항을 차례로 구해 보면 ${terms.slice(0, n).join(", ")}이므로 ${T}는 ${n}번째 항입니다.`, family: "diff-which" });
}

// 2. 규칙으로 늘어놓은 모양의 개수
function c4SeqPattern({ difficulty = 2 }) {
  const shapes = [
    { name: "바둑돌을 정육각형 모양으로 한 변에 n개씩", f: (n) => 3 * n * (n - 1) + 1, rec: (k) => 6 * k },
    { name: "성냥개비로 정삼각형을 한 줄로 n개 이어 붙인 모양의 성냥개비", f: (n) => 2 * n + 1, rec: () => 2 },
    { name: "정사각형을 한 줄로 n개 이어 붙인 모양의 성냥개비", f: (n) => 3 * n + 1, rec: () => 3 },
    { name: "n단 계단 모양에 쌓은 정사각형 블록", f: (n) => n * (n + 1) / 2, rec: (k) => k + 1 },
    { name: "한 변에 n개씩 바둑돌을 놓은 속이 찬 정사각형", f: (n) => n * n, rec: (k) => 2 * k + 1 },
  ];
  const s = sample(difficulty <= 1 ? shapes.slice(1, 4) : shapes), n = randomInt(7, 14);
  let v = s.f(1); for (let k = 1; k < n; k += 1) v += s.rec(k);
  guard(v, s.f(n), "규칙");
  const first = [1, 2, 3, 4].map(s.f).join(", ");
  return problem({ prompt: `${s.name}의 수를 n = 1, 2, 3, 4일 때 차례로 세면 ${first}입니다. 같은 규칙으로 n = ${n}일 때의 수를 구하세요.`, subtype: "sequence-pattern", html: "", answer: String(s.f(n)), solution: `이웃한 항의 차를 구해 규칙을 찾으면 ${[1, 2, 3].map((k) => s.rec(k)).join(", ")}, ⋯입니다. 첫째항에 ${n - 1}번째 차까지 더하면 ${s.f(n)}입니다.`, family: "pattern-count" });
}

// 3. 여러 가지 수열의 합
function c4SeqSum({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "k2" : sample(["k2", "kk1", "kk2", "tele", "nested", "k3"]);
  const n = randomInt(4, 12);
  const sum = (f) => { let s = 0; for (let k = 1; k <= n; k += 1) s += f(k); return s; };
  if (kind === "k2") { const v = sum((k) => k * k); guard(v, n * (n + 1) * (2 * n + 1) / 6, "k²"); return problem({ prompt: `1² + 2² + 3² + ⋯ + ${n}²의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: String(v), solution: `제곱의 합 공식 n(n + 1)(2n + 1) ÷ 6에 n = ${n}을 넣으면 ${n} × ${n + 1} × ${2 * n + 1} ÷ 6 = ${v}입니다.`, family: "sum-k2" }); }
  if (kind === "kk1") { const v = sum((k) => k * (k + 1)); guard(v, n * (n + 1) * (n + 2) / 3, "k(k+1)"); return problem({ prompt: `1 × 2 + 2 × 3 + 3 × 4 + ⋯ + ${n} × ${n + 1}의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: String(v), solution: `k(k + 1) = k² + k이므로 합은 n(n + 1)(2n + 1) ÷ 6 + n(n + 1) ÷ 2 = n(n + 1)(n + 2) ÷ 3입니다. ${n} × ${n + 1} × ${n + 2} ÷ 3 = ${v}입니다.`, family: "sum-kk1" }); }
  if (kind === "kk2") { const v = sum((k) => k * (k + 2)); guard(v, n * (n + 1) * (2 * n + 1) / 6 + n * (n + 1), "k(k+2)"); return problem({ prompt: `1 × 3 + 2 × 4 + 3 × 5 + ⋯ + ${n} × ${n + 2}의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: String(v), solution: `k(k + 2) = k² + 2k이므로 합은 ${n * (n + 1) * (2 * n + 1) / 6} + 2 × ${n * (n + 1) / 2} = ${v}입니다.`, family: "sum-kk2" }); }
  if (kind === "tele") { const v = n / (n + 1); let s = 0; for (let k = 1; k <= n; k += 1) s += 1 / (k * (k + 1)); guard(s, v, "분수 합"); return problem({ prompt: `1/(1 × 2) + 1/(2 × 3) + 1/(3 × 4) + ⋯ + 1/(${n} × ${n + 1})의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: fr(n, n + 1), solution: `1/(k(k + 1)) = 1/k − 1/(k + 1)로 나누면 이웃한 항이 지워져 1 − 1/${n + 1} = ${fr(n, n + 1)}입니다.`, family: "sum-tele" }); }
  if (kind === "nested") { let tot = 0, run = 0; for (let k = 1; k <= n; k += 1) { run += k; tot += run; } guard(tot, n * (n + 1) * (n + 2) / 6, "누적 합"); return problem({ prompt: `1 + (1 + 2) + (1 + 2 + 3) + ⋯ + (1 + 2 + 3 + ⋯ + ${n})의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: String(tot), solution: `k번째 괄호는 k(k + 1) ÷ 2입니다. 모두 더하면 n(n + 1)(n + 2) ÷ 6 = ${n} × ${n + 1} × ${n + 2} ÷ 6 = ${tot}입니다.`, family: "sum-nested" }); }
  const v = sum((k) => k ** 3); guard(v, (n * (n + 1) / 2) ** 2, "k³");
  return problem({ prompt: `1³ + 2³ + 3³ + ⋯ + ${n}³의 값을 구하세요.`, subtype: "sequence-sum", html: "", answer: String(v), solution: `세제곱의 합은 (1 + 2 + ⋯ + n)²과 같습니다. (${n} × ${n + 1} ÷ 2)² = ${n * (n + 1) / 2}² = ${v}입니다.`, family: "sum-k3" });
}

export const COURSE4_G4_GENERATORS = plainText({
  c4ChordDist, c4TangentLen, c4CircumQuadSides, c4InCircle,
  c4CommonTangent, c4InscribedAngle, c4CyclicQuad,
  c4PowerPoint, c4Umbrella, c4Ptolemy,
  c4DiffSeq, c4SeqPattern, c4SeqSum
});
export const COURSE4_G4_TYPE_ROWS = [
  ["c4-chord-dist", "geometry", "원과 직선", "현의 수직이등분선", "c4ChordDist"],
  ["c4-tangent-len", "geometry", "원과 직선", "접선의 길이", "c4TangentLen"],
  ["c4-circum-quad-sides", "geometry", "원과 직선", "원에 외접하는 사각형·삼각형", "c4CircumQuadSides"],
  ["c4-incircle", "geometry", "원과 직선", "내접원과 방접원의 반지름", "c4InCircle"],
  ["c4-common-tangent", "geometry", "공통접선과 원주각", "공통접선의 길이", "c4CommonTangent"],
  ["c4-inscribed-angle", "geometry", "공통접선과 원주각", "원주각과 접현각", "c4InscribedAngle"],
  ["c4-cyclic-quad", "geometry", "공통접선과 원주각", "원에 내접하는 사각형", "c4CyclicQuad"],
  ["c4-power-point", "geometry", "원과 비례", "방멱의 정리", "c4PowerPoint"],
  ["c4-umbrella", "geometry", "원과 비례", "우산정리", "c4Umbrella"],
  ["c4-ptolemy", "geometry", "원과 비례", "톨레미의 정리", "c4Ptolemy"],
  ["c4-diff-seq", "pattern", "수열의 합", "계차수열", "c4DiffSeq"],
  ["c4-seq-pattern", "pattern", "수열의 합", "규칙으로 늘어놓은 모양의 개수", "c4SeqPattern"],
  ["c4-seq-sum", "pattern", "수열의 합", "여러 가지 수열의 합", "c4SeqSum"]
];
export const COURSE4_G4_GUIDES = Object.freeze({
  "c4-chord-dist": "중심에서 현에 내린 수선은 현을 수직이등분 — 반지름² = 반현² + 거리².",
  "c4-tangent-len": "접점의 반지름은 접선에 수직 — 접선² = (중심거리)² − 반지름². 한 점에서 그은 두 접선의 길이는 같다.",
  "c4-circum-quad-sides": "원에 외접하는 사각형은 마주 보는 두 변의 합이 같다. 삼각형은 꼭짓점에서 접점까지 길이 x, y, z로 놓는다.",
  "c4-incircle": "직각삼각형 r = (두 직각변의 합 − 빗변) ÷ 2, 일반 r = 2S ÷ 둘레, 방접원 r_a = S ÷ (s − a).",
  "c4-common-tangent": "외접선² = (중심거리)² − (R − r)², 내접선² = (중심거리)² − (R + r)².",
  "c4-inscribed-angle": "원주각 = 중심각의 반, 접현각 = 그 호의 원주각, 원 안의 각 = (두 호의 합) ÷ 2, 원 밖의 각 = (먼 호 − 가까운 호) ÷ 2.",
  "c4-cyclic-quad": "내접사각형은 마주 보는 각의 합이 180°, 한 외각은 맞은편 내각과 같다.",
  "c4-power-point": "두 현·두 할선 PA × PB = PC × PD, 접선과 할선 PT² = PA × PB.",
  "c4-umbrella": "호 AB의 중점 M에서 MA² = MC × MD.",
  "c4-ptolemy": "원에 내접하는 사각형은 AC × BD = AB × CD + AD × BC.",
  "c4-diff-seq": "이웃한 항의 차(계차)를 구하고 a_n = a_1 + (계차의 합).",
  "c4-seq-pattern": "이웃한 항의 차로 규칙을 찾아 첫째항에 차를 더해 간다.",
  "c4-seq-sum": "Σk = n(n+1)/2, Σk² = n(n+1)(2n+1)/6, Σk³ = (n(n+1)/2)². 분수 합은 1/(k(k+1)) = 1/k − 1/(k+1)."
});
