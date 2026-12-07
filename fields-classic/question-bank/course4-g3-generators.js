// 4과정 G3 「무리수와 삼각비」 교재(N20 신판) 유사문제 생성기. 약속은 4과정 G1·G2 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해(검산) 어긋나면 던진다 —
// tools/check-course4.mjs가 모든 유형을 여러 번 돌려 다시 확인한다.
// 단원: 1 무리수와 인수분해 · 2 삼각비 · 3 사인법칙과 코사인법칙 · 4 파푸스의 정리와 입체도형
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, P, gcd, problem, svg, text, line, poly, circle, dot } from "./course3-kit.js?v=20261129i";

const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4g3 검산 실패(${what}): ${v} ≠ ${w}`); };
const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i -= 1) { const j = randomInt(0, i), t = r[i]; r[i] = r[j]; r[j] = t; } return r; };
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; };
const sqf = (n) => { let k = 1, m = n; for (let f = 2; f * f <= m; f += 1) while (m % (f * f) === 0) { m /= f * f; k *= f; } return { k, m }; };
const radical = (n) => { const { k, m } = sqf(n); return m === 1 ? String(k) : `${k === 1 ? "" : k}√${m}`; };
const rt = (k, m) => (k === 0 ? "0" : m === 1 ? String(k) : `${k === 1 ? "" : k === -1 ? "−" : k}√${m}`);
const isSq = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; };
const lab = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const NONSQ = [2, 3, 5, 6, 7, 10, 11, 13];
const sgn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);

// ════ 1단원 무리수와 인수분해 ════
// 1. 이중근호 — √(p ± 2√q) = √a ± √b
function c4DoubleRoot({ difficulty = 2 }) {
  for (let t = 0; t < 200; t += 1) {
    const a = randomInt(2, 12), b = randomInt(1, a - 1), q = a * b, p = a + b;
    if (isSq(q) || p > 20) continue;
    const kind = difficulty <= 1 ? "amb" : sample(["amb", "square", "diff", "amb"]);
    const plus = `√(${p} + 2√${q})`, minus = `√(${p} − 2√${q})`;
    guard((Math.sqrt(a) + Math.sqrt(b)) ** 2, p + 2 * Math.sqrt(q), "이중근호");
    if (kind === "amb") return problem({ prompt: `${plus}를 간단히 하면 √a + √b (a > b)입니다. a − b의 값을 구하세요.`, subtype: "double-root", html: "", answer: String(a - b), solution: `합이 ${p}, 곱이 ${q}인 두 수는 ${a}와 ${b}입니다. √(${p} + 2√${q}) = √${a} + √${b}이므로 a = ${a}, b = ${b}이고 a − b = ${a - b}입니다.`, family: "double-root-amb" });
    if (kind === "square") return problem({ prompt: `(${plus} + ${minus})²의 값을 구하세요.`, subtype: "double-root", html: "", answer: String(4 * a), solution: `${plus} = √${a} + √${b}, ${minus} = √${a} − √${b}이므로 합은 2√${a}이고 제곱하면 4 × ${a} = ${4 * a}입니다.`, family: "double-root-square" });
    return problem({ prompt: `${plus} − ${minus}의 값을 구하세요.`, subtype: "double-root", html: "", answer: radical(4 * b), solution: `${plus} = √${a} + √${b}, ${minus} = √${a} − √${b}입니다. 차는 2√${b} = ${radical(4 * b)}입니다.`, family: "double-root-diff" });
  }
  throw new Error("c4DoubleRoot");
}

// 2. 분모의 유리화
function c4Rationalize({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "minus" : sample(["minus", "plus", "telescope", "minus"]);
  if (kind === "telescope") {
    const n = sample([3, 8, 15, 24, 35]), s = Math.sqrt(n + 1);
    let v = 0; for (let k = 1; k <= n; k += 1) v += 1 / (Math.sqrt(k) + Math.sqrt(k + 1));
    guard(v, s - 1, "합");
    return problem({ prompt: `1/(√1 + √2) + 1/(√2 + √3) + 1/(√3 + √4) + ⋯ + 1/(√${n} + √${n + 1})의 값을 구하세요.`, subtype: "rationalize", html: "", answer: String(s - 1), solution: `각 항을 유리화하면 1/(√k + √(k+1)) = √(k+1) − √k입니다. 이웃한 항이 서로 지워져 남는 것은 √${n + 1} − √1 = ${s} − 1 = ${s - 1}입니다.`, family: "rationalize-telescope" });
  }
  for (let t = 0; t < 100; t += 1) {
    const p = sample(NONSQ), q = sample(NONSQ);
    if (p <= q) continue;
    const d = p - q, k = randomInt(1, 4), c = d * k;
    if (kind === "minus") {
      guard(c / (Math.sqrt(p) - Math.sqrt(q)), k * (Math.sqrt(p) + Math.sqrt(q)), "유리화");
      return problem({ prompt: `${c}/(√${p} − √${q})의 분모를 유리화하면 a√${p} + b√${q}입니다. a + b의 값을 구하세요.`, subtype: "rationalize", html: "", answer: String(2 * k), solution: `분모와 분자에 (√${p} + √${q})를 곱하면 분모가 ${p} − ${q} = ${d}가 됩니다. ${c}(√${p} + √${q}) ÷ ${d} = ${k}√${p} + ${k}√${q}이므로 a + b = ${2 * k}입니다.`, family: "rationalize-minus" });
    }
    guard(c / (Math.sqrt(p) + Math.sqrt(q)), k * (Math.sqrt(p) - Math.sqrt(q)), "유리화");
    return problem({ prompt: `${c}/(√${p} + √${q})의 분모를 유리화하면 a√${p} − b√${q}입니다. a + b의 값을 구하세요.`, subtype: "rationalize", html: "", answer: String(2 * k), solution: `분모와 분자에 (√${p} − √${q})를 곱하면 분모가 ${p} − ${q} = ${d}가 됩니다. ${c}(√${p} − √${q}) ÷ ${d} = ${k}√${p} − ${k}√${q}이므로 a + b = ${2 * k}입니다.`, family: "rationalize-plus" });
  }
  throw new Error("c4Rationalize");
}

// 3. 곱셈공식의 변형 — 합과 곱으로 식의 값 구하기
function c4ProductFormula({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sq" : sample(["sq", "cube", "diffsq", "inv", "recip", "sq"]);
  if (kind === "recip") {
    const k = randomInt(3, 9);
    guard((k * k - 2) + 2, k * k, "역수");
    const ask = sample(["sq", "cube"]);
    if (ask === "sq") return problem({ prompt: `x + 1/x = ${k}일 때, x² + 1/x²의 값을 구하세요.`, subtype: "product-formula", html: "", answer: String(k * k - 2), solution: `(x + 1/x)² = x² + 2 + 1/x²이므로 x² + 1/x² = ${k}² − 2 = ${k * k - 2}입니다.`, family: "formula-recip-sq" });
    return problem({ prompt: `x + 1/x = ${k}일 때, x³ + 1/x³의 값을 구하세요.`, subtype: "product-formula", html: "", answer: String(k ** 3 - 3 * k), solution: `(x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x)이므로 x³ + 1/x³ = ${k}³ − 3 × ${k} = ${k ** 3 - 3 * k}입니다.`, family: "formula-recip-cube" });
  }
  const s = randomInt(2, 9), p = randomInt(1, 12);
  if (kind === "sq") return problem({ prompt: `x + y = ${s}, xy = ${p}일 때, x² + y²의 값을 구하세요.`, subtype: "product-formula", html: "", answer: String(s * s - 2 * p), solution: `(x + y)² = x² + 2xy + y²이므로 x² + y² = ${s}² − 2 × ${p} = ${s * s - 2 * p}입니다.`, family: "formula-sq" });
  if (kind === "cube") return problem({ prompt: `x + y = ${s}, xy = ${p}일 때, x³ + y³의 값을 구하세요.`, subtype: "product-formula", html: "", answer: String(s ** 3 - 3 * s * p), solution: `x³ + y³ = (x + y)³ − 3xy(x + y) = ${s}³ − 3 × ${p} × ${s} = ${s ** 3 - 3 * s * p}입니다.`, family: "formula-cube" });
  if (kind === "diffsq") { const pp = randomInt(1, Math.floor(s * s / 4)); return problem({ prompt: `x + y = ${s}, xy = ${pp}일 때, (x − y)²의 값을 구하세요.`, subtype: "product-formula", html: "", answer: String(s * s - 4 * pp), solution: `(x − y)² = (x + y)² − 4xy = ${s}² − 4 × ${pp} = ${s * s - 4 * pp}입니다.`, family: "formula-diffsq" }); }
  return problem({ prompt: `x + y = ${s}, xy = ${p}일 때, x/y + y/x의 값을 구하세요.`, subtype: "product-formula", html: "", answer: fr(s * s - 2 * p, p), solution: `x/y + y/x = (x² + y²)/xy입니다. x² + y² = ${s}² − 2 × ${p} = ${s * s - 2 * p}이므로 값은 ${fr(s * s - 2 * p, p)}입니다.`, family: "formula-recip-sum" });
}

// 4. 인수분해와 이차방정식 — 인수분해, 근의 공식
function c4QuadSolve({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "bigger" : sample(["bigger", "frac", "double", "disc", "surd", "bigger", "surd"]);
  if (kind === "bigger") {
    const r1 = randomInt(-7, 7), r2 = randomInt(-7, 7);
    if (r1 === r2 || r1 === 0 || r2 === 0) return c4QuadSolve({ difficulty });
    const b = -(r1 + r2), c = r1 * r2;
    return problem({ prompt: `이차방정식 x² ${sgn(b)}x ${sgn(c)} = 0의 두 근 중 큰 근을 구하세요.`, subtype: "quadratic", html: "", answer: String(Math.max(r1, r2)), solution: `곱이 ${c}, 합이 ${-b}인 두 수를 찾아 (x ${sgn(-r1)})(x ${sgn(-r2)}) = 0으로 인수분해합니다. 두 근은 ${r1}, ${r2}이므로 큰 근은 ${Math.max(r1, r2)}입니다.`, family: "quad-bigger" });
  }
  if (kind === "frac") {
    const m = randomInt(2, 4), n = randomInt(1, 7), k = randomInt(1, 5), l = randomInt(1, 7);
    if (gcd(m, n) !== 1 || n * k === m * l || (n === 0)) return c4QuadSolve({ difficulty });
    const A = m * k, B = -(m * l + n * k), C = n * l, big = n / m > l / k ? fr(n, m) : fr(l, k), bigV = Math.max(n / m, l / k);
    guard(A * bigV * bigV + B * bigV + C, 0, "분수 근");
    return problem({ prompt: `이차방정식 ${A}x² ${sgn(B)}x ${sgn(C)} = 0의 두 근 중 큰 근을 구하세요.`, subtype: "quadratic", html: "", answer: big, solution: `${A}x² ${sgn(B)}x ${sgn(C)} = (${m}x − ${n})(${k}x − ${l})로 인수분해됩니다. 두 근은 ${fr(n, m)}, ${fr(l, k)}이므로 큰 근은 ${big}입니다.`, family: "quad-frac" });
  }
  if (kind === "double") { const k = randomInt(1, 8); return problem({ prompt: `이차방정식 x² ${sgn(-2 * k)}x ${sgn(k * k)} = 0의 중근을 구하세요.`, subtype: "quadratic", html: "", answer: String(k), solution: `x² ${sgn(-2 * k)}x ${sgn(k * k)} = (x − ${k})² = 0이므로 중근은 ${k}입니다.`, family: "quad-double" }); }
  if (kind === "disc") { const a = randomInt(1, 4), b = randomInt(-9, 9), c = randomInt(-6, 6); if (!b || !c) return c4QuadSolve({ difficulty }); return problem({ prompt: `이차방정식 ${a === 1 ? "" : a}x² ${sgn(b)}x ${sgn(c)} = 0의 판별식 b² − 4ac의 값을 구하세요.`, subtype: "quadratic", html: "", answer: String(b * b - 4 * a * c), solution: `a = ${a}, b = ${b}, c = ${c}이므로 b² − 4ac = ${b * b} − 4 × ${a} × (${c}) = ${b * b - 4 * a * c}입니다.`, family: "quad-disc" }); }
  for (let t = 0; t < 100; t += 1) {
    const b = randomInt(1, 6), c = randomInt(-6, 2), n = b * b - c;
    if (n <= 0 || isSq(n) || sqf(n).k > 1) continue;
    return problem({ prompt: `이차방정식 x² ${sgn(2 * b)}x ${sgn(c)} = 0의 해가 x = m ± √n일 때, m + n의 값을 구하세요. (n은 자연수)`, subtype: "quadratic", html: "", answer: String(-b + n), solution: `일차항의 계수가 2 × ${b}로 짝수이므로 x = −${b} ± √(${b}² − (${c})) = −${b} ± √${n}입니다. m = ${-b}, n = ${n}이므로 m + n = ${-b + n}입니다.`, family: "quad-surd" });
  }
  throw new Error("c4QuadSolve");
}

// ════ 2단원 삼각비 ════
const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const triFig = (a, b, c, ang) => { const A = P(30, 150), B = P(210, 150), C = P(30, 150 - 120 * a / b); return svg(250, 190, poly([A, B, C], { fill: SOFT }) + `<path d="M 30 130 L 50 130 L 50 150" fill="none" stroke="${INK}" stroke-width="1.5"/>` + lab(A, "C", -14, 16) + lab(B, "B", 10, 14) + lab(C, "A", -2, -10) + text(120, 168, `${b}`, { size: 14, weight: 700 }) + text(14, 100, `${a}`, { size: 14, weight: 700 }) + text(130, 90, `${c}`, { size: 14, weight: 700 }), "직각삼각형"); };
// 1. 삼각비 정의
function c4TrigRatio({ difficulty = 2 }) {
  const [a0, b0, c0] = sample(TRIP), m = difficulty <= 1 ? 1 : randomInt(1, 2), [a, b, c] = [a0 * m, b0 * m, c0 * m];
  guard(a * a + b * b, c * c, "삼각비");
  const kind = difficulty <= 1 ? sample(["sin", "cos", "tan"]) : sample(["sin", "cos", "tan", "sum", "prod"]);
  const base = `직각삼각형 ABC에서 ∠C = 90°, BC = ${b}, CA = ${a}, AB = ${c}입니다. `;
  const html = triFig(a, b, c);
  // 각 A: 마주 보는 변 BC = b, 이웃한 변 CA = a
  if (kind === "sin") return problem({ prompt: `${base}sin A의 값을 구하세요.`, subtype: "trig-ratio", html, answer: fr(b, c), solution: `sin A = (각 A의 맞은편 변) ÷ 빗변 = BC ÷ AB = ${b}/${c}${fr(b, c) !== `${b}/${c}` ? ` = ${fr(b, c)}` : ""}입니다.`, family: "trig-sin" });
  if (kind === "cos") return problem({ prompt: `${base}cos A의 값을 구하세요.`, subtype: "trig-ratio", html, answer: fr(a, c), solution: `cos A = (각 A에 이웃한 변) ÷ 빗변 = CA ÷ AB = ${a}/${c}${fr(a, c) !== `${a}/${c}` ? ` = ${fr(a, c)}` : ""}입니다.`, family: "trig-cos" });
  if (kind === "tan") return problem({ prompt: `${base}tan A의 값을 구하세요.`, subtype: "trig-ratio", html, answer: fr(b, a), solution: `tan A = (맞은편 변) ÷ (이웃한 변) = BC ÷ CA = ${b}/${a}${fr(b, a) !== `${b}/${a}` ? ` = ${fr(b, a)}` : ""}입니다.`, family: "trig-tan" });
  if (kind === "sum") return problem({ prompt: `${base}sin A + cos A의 값을 구하세요.`, subtype: "trig-ratio", html, answer: fr(a + b, c), solution: `sin A = ${b}/${c}, cos A = ${a}/${c}이므로 합은 ${a + b}/${c} = ${fr(a + b, c)}입니다.`, family: "trig-sum" });
  return problem({ prompt: `${base}sin A × cos A의 값을 구하세요.`, subtype: "trig-ratio", html, answer: fr(a * b, c * c), solution: `sin A = ${b}/${c}, cos A = ${a}/${c}이므로 곱은 ${a * b}/${c * c} = ${fr(a * b, c * c)}입니다.`, family: "trig-prod" });
}

// 2. 특수각의 삼각비 — 정확한 값으로 계산
const SPECIAL = { "sin 30°": [1, 2, 1], "cos 30°": [1, 2, 3], "tan 30°": [1, 3, 3], "sin 45°": [1, 2, 2], "cos 45°": [1, 2, 2], "tan 45°": [1, 1, 1], "sin 60°": [1, 2, 3], "cos 60°": [1, 2, 1], "tan 60°": [1, 1, 3] };
const SP_VALUE = { "sin 30°": 0.5, "cos 30°": Math.sqrt(3) / 2, "tan 30°": Math.sqrt(3) / 3, "sin 45°": Math.SQRT1_2, "cos 45°": Math.SQRT1_2, "tan 45°": 1, "sin 60°": Math.sqrt(3) / 2, "cos 60°": 0.5, "tan 60°": Math.sqrt(3) };
// 값 = n/d × √r (n=분자 계수)
const mulV = ([n1, d1, r1], [n2, d2, r2]) => (r1 === 1 ? [n1 * n2, d1 * d2, r2] : r2 === 1 ? [n1 * n2, d1 * d2, r1] : r1 === r2 ? [n1 * n2 * r1, d1 * d2, 1] : null);
function c4TrigSpecial({ difficulty = 2 }) {
  const classA = ["sin 30°", "cos 30°", "tan 30°", "sin 60°", "cos 60°", "tan 60°", "tan 45°"], classB = ["sin 45°", "cos 45°", "sin 30°", "cos 60°", "tan 45°"], rat = ["sin 30°", "cos 60°", "tan 45°"];
  for (let t = 0; t < 200; t += 1) {
    const pool = sample([classA, classB]), x = sample(pool), y = sample(pool), z = sample(rat), op = sample(["+", "−"]);
    const prod = mulV(SPECIAL[x], SPECIAL[y]);
    if (!prod || prod[2] !== 1) continue;
    const zv = SPECIAL[z], pn = prod[0] * zv[1], zn = zv[0] * prod[1], den = prod[1] * zv[1], num = op === "+" ? pn + zn : pn - zn;
    if (num === 0) continue;
    const val = SP_VALUE[x] * SP_VALUE[y] + (op === "+" ? 1 : -1) * SP_VALUE[z];
    guard(val, num / den, "특수각");
    return problem({ prompt: `${x} × ${y} ${op} ${z}의 값을 구하세요.`, subtype: "trig-special", html: "", answer: fr(num, den), solution: `${x} = ${fmtV(SPECIAL[x])}, ${y} = ${fmtV(SPECIAL[y])}, ${z} = ${fmtV(zv)}입니다. 곱은 ${fr(prod[0], prod[1])}이고 ${op === "+" ? "더하면" : "빼면"} ${fr(num, den)}입니다.`, family: "trig-special" });
  }
  throw new Error("c4TrigSpecial");
}
const fmtV = ([n, d, r]) => { if (r === 1) return fr(n, d); const k = fr(n, d); return k === "1" ? `√${r}` : k.includes("/") ? `(${k.split("/")[0] === "1" ? "" : k.split("/")[0]}√${r})/${k.split("/")[1]}` : `${k}√${r}`; };

// 3. 삼각비 사이의 관계
function c4TrigIdentity({ difficulty = 2 }) {
  const [a0, b0, c] = sample(TRIP), a = Math.min(a0, b0), b = Math.max(a0, b0);   // sin θ = a/c, cos θ = b/c (θ < 45°)
  const kind = difficulty <= 1 ? "sc" : sample(["sc", "diff", "tan", "inv"]);
  if (kind === "sc") return problem({ prompt: `0° < θ < 90°이고 sin θ + cos θ = ${fr(a + b, c)}일 때, sin θ × cos θ의 값을 구하세요.`, subtype: "trig-identity", html: "", answer: fr(a * b, c * c), solution: `(sin θ + cos θ)² = sin²θ + cos²θ + 2 sin θ cos θ = 1 + 2 sin θ cos θ입니다. (${fr(a + b, c)})² = 1 + 2 sin θ cos θ이므로 sin θ cos θ = ${fr(a * b, c * c)}입니다.`, family: "identity-sc" });
  if (kind === "diff") return problem({ prompt: `0° < θ < 45°이고 sin θ × cos θ = ${fr(a * b, c * c)}일 때, cos θ − sin θ의 값을 구하세요.`, subtype: "trig-identity", html: "", answer: fr(b - a, c), solution: `(cos θ − sin θ)² = 1 − 2 sin θ cos θ = 1 − ${fr(2 * a * b, c * c)} = ${fr(c * c - 2 * a * b, c * c)}입니다. 0° < θ < 45°이므로 cos θ > sin θ이고 값은 ${fr(b - a, c)}입니다.`, family: "identity-diff" });
  if (kind === "tan") return problem({ prompt: `0° < θ < 90°이고 tan θ = ${fr(a, b)}일 때, sin θ의 값을 구하세요.`, subtype: "trig-identity", html: "", answer: fr(a, c), solution: `밑변 ${b}, 높이 ${a}인 직각삼각형을 그리면 빗변은 √(${a}² + ${b}²) = ${c}입니다. sin θ = ${a}/${c}${fr(a, c) !== `${a}/${c}` ? ` = ${fr(a, c)}` : ""}입니다.`, family: "identity-tan" });
  return problem({ prompt: `0° < θ < 90°이고 sin θ + cos θ = ${fr(a + b, c)}일 때, tan θ + 1/tan θ의 값을 구하세요.`, subtype: "trig-identity", html: "", answer: fr(c * c, a * b), solution: `tan θ + 1/tan θ = (sin²θ + cos²θ)/(sin θ cos θ) = 1/(sin θ cos θ)입니다. (sin θ + cos θ)² = 1 + 2 sin θ cos θ에서 sin θ cos θ = ${fr(a * b, c * c)}이므로 값은 ${fr(c * c, a * b)}입니다.`, family: "identity-inv" });
}

// 4. 삼각비의 활용 — 높이와 거리
function c4TrigHeight({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["45", "slope"]) : sample(["45", "30", "60", "two", "slope"]);
  const fig = (angLab, base) => { const O = P(40, 150), T = P(190, 150), U = P(190, 40); return svg(250, 190, line(O, T, { color: INK, width: 1.8 }) + line(T, U, { color: GREEN, width: 3 }) + line(O, U, { color: MARK, width: 1.6, dash: "5 4" }) + `<path d="M 190 135 L 175 135 L 175 150" fill="none" stroke="${INK}" stroke-width="1.4"/>` + lab(O, angLab, 30, -4) + lab(O, "관측점", -6, 22) + lab(U, "꼭대기", -22, -8) + text(100, 168, base, { size: 14, weight: 700 }), "올려다본각과 높이"); };
  if (kind === "45") { const d = randomInt(4, 40); return problem({ prompt: `탑에서 ${d} m 떨어진 곳에서 탑의 꼭대기를 올려다본 각이 45°입니다. (눈높이는 생각하지 않습니다) 탑의 높이는 몇 m인가요?`, subtype: "trig-height", html: fig("45°", `${d} m`), answer: `${d} m`, solution: `tan 45° = 1이므로 높이 = ${d} × tan 45° = ${d} m입니다.`, family: "height-45" }); }
  if (kind === "30") { const k = randomInt(2, 12), d = 3 * k; return problem({ prompt: `탑에서 ${d} m 떨어진 곳에서 탑의 꼭대기를 올려다본 각이 30°입니다. (눈높이는 생각하지 않습니다) 탑의 높이는 □√3 m입니다. □에 알맞은 수를 구하세요.`, subtype: "trig-height", html: fig("30°", `${d} m`), answer: `${k}`, solution: `높이 = ${d} × tan 30° = ${d} × √3/3 = ${rt(k, 3)} m입니다.`, family: "height-30" }); }
  if (kind === "60") { const d = randomInt(2, 15); return problem({ prompt: `탑에서 ${d} m 떨어진 곳에서 탑의 꼭대기를 올려다본 각이 60°입니다. (눈높이는 생각하지 않습니다) 탑의 높이는 □√3 m입니다. □에 알맞은 수를 구하세요.`, subtype: "trig-height", html: fig("60°", `${d} m`), answer: `${d}`, solution: `높이 = ${d} × tan 60° = ${d} × √3 = ${rt(d, 3)} m입니다.`, family: "height-60" }); }
  if (kind === "two") { const k = randomInt(2, 9), d = 2 * k; guard(d / (Math.sqrt(3) - 1), k * (Math.sqrt(3) + 1), "두 지점 높이"); return problem({ prompt: `일직선 위의 두 지점 A, B에서 같은 쪽 탑의 꼭대기를 올려다본 각이 각각 30°, 45°입니다. 두 지점 사이의 거리가 ${d} m일 때, 탑의 높이는 (□√3 + □) m입니다. □에 알맞은 같은 수를 구하세요. (눈높이는 생각하지 않습니다)`, subtype: "trig-height", html: "", answer: `${k}`, solution: `탑의 높이를 h라 하면 45° 지점은 탑에서 h, 30° 지점은 h√3만큼 떨어져 있습니다. h√3 − h = ${d}이므로 h = ${d}/(√3 − 1) = ${k}(√3 + 1) = ${rt(k, 3)} + ${k} m입니다.`, family: "height-two" }); }
  const L = 2 * randomInt(3, 15);
  return problem({ prompt: `경사각이 30°인 비탈길을 ${L} m 올라갔습니다. 높이는 몇 m 올라갔나요?`, subtype: "trig-height", html: "", answer: `${L / 2} m`, solution: `높이 = ${L} × sin 30° = ${L} × 1/2 = ${L / 2} m입니다.`, family: "height-slope" });
}

// 5. 삼각형의 넓이 = (1/2) ab sin C
function c4TriangleAreaSin({ difficulty = 2 }) {
  for (let t = 0; t < 100; t += 1) {
    const a = randomInt(3, 14), b = randomInt(3, 14), C = difficulty <= 1 ? sample([30, 90, 150]) : sample([30, 45, 60, 90, 120, 135, 150]);
    if ((a * b) % 4) continue;
    const s = [30, 150].includes(C) ? [1, 1] : [45, 135].includes(C) ? [1, 2] : [60, 120].includes(C) ? [1, 3] : [4, 1];
    const area = C === 90 ? String(a * b / 2) : s[1] === 1 ? fr(a * b, 4) : `${a * b / 4}√${s[1]}`;
    const exp = C === 90 ? "1" : s[1] === 1 ? "1/2" : `√${s[1]}/2`;
    return problem({ prompt: `삼각형 ABC에서 AB = ${a}, AC = ${b}, ∠A = ${C}°일 때, 넓이를 구하세요.`, subtype: "triangle-area-sin", html: "", answer: area, solution: `넓이 = (1/2) × ${a} × ${b} × sin ${C}°입니다. sin ${C}° = ${exp}이므로 ${C === 90 ? `${a} × ${b} ÷ 2` : `${a * b} ÷ 2 × ${exp}`} = ${area}입니다.`, family: "area-sin" });
  }
  throw new Error("c4TriangleAreaSin");
}

// ════ 3단원 사인법칙과 코사인법칙 ════
const SINV = { 30: [1, 2, 1], 45: [1, 2, 2], 60: [1, 2, 3], 90: [1, 1, 1] };
const textOfExact = (n, d, r) => { const num = n * (r === 1 ? 1 : 1); return r === 1 ? fr(n, d) : (() => { const g = gcd(Math.abs(n), d) || 1; const nn = n / g, dd = d / g; return dd === 1 ? rt(nn, r) : `${rt(nn, r)}/${dd}`; })(); };
void textOfExact;
// 1. 사인법칙 — 변의 길이, 외접원의 반지름
function c4SineLaw({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "side" : sample(["side", "side", "radius"]);
  for (let t = 0; t < 300; t += 1) {
    const A = sample([30, 45, 60]), B = sample([30, 45, 60, 90]);
    if (A === B || A + B >= 180) continue;
    const a = randomInt(2, 18);
    if (kind === "radius") {
      // R = a / (2 sin A)
      const [n, d, r] = SINV[A];
      // 2 sin A = 2n/d √r  →  R = a d / (2 n √r) = a d √r / (2 n r)
      const num = a * d, den = 2 * n * r, g = gcd(num, den), k = num / g, dd = den / g;
      if (dd !== 1) continue;
      guard(a / (2 * Math.sin(A * Math.PI / 180)), r === 1 ? k : k * Math.sqrt(r), "외접원");
      return problem({ prompt: `삼각형 ABC에서 BC = ${a}, ∠A = ${A}°일 때, 외접원의 반지름 R에 대하여 R²의 값을 구하세요.`, subtype: "sine-law", html: "", answer: String(k * k * r), solution: `사인법칙 a/sin A = 2R에서 R = ${a} ÷ (2 sin ${A}°) = ${rt(k, r)}입니다. R² = ${k * k * r}입니다.`, family: "sine-radius" });
    }
    // b = a sin B / sin A
    const [nA, dA, rA] = SINV[A], [nB, dB, rB] = SINV[B];
    // (nB/dB)√rB ÷ ((nA/dA)√rA) = (nB dA)/(dB nA) × √(rB/rA)
    const M = rA === rB ? 1 : rA === 1 ? rB : rB === 1 ? rA : rA * rB;
    // √rB/√rA = √rB √rA / rA
    const extra = rA;   // 분모 유리화로 나오는 1/rA (√rA를 곱해 rA로 나눔)
    const num = a * nB * dA, den = dB * nA * (rA === 1 ? 1 : extra);
    const g = gcd(num, den), k = num / g, dd = den / g;
    if (dd !== 1) continue;
    const exact = a * Math.sin(B * Math.PI / 180) / Math.sin(A * Math.PI / 180);
    const m = rA === rB ? 1 : M;
    guard(exact, k * Math.sqrt(m), "사인법칙");
    return problem({ prompt: `삼각형 ABC에서 ∠A = ${A}°, ∠B = ${B}°, BC = ${a}일 때, CA²의 값을 구하세요.`, subtype: "sine-law", html: "", answer: String(k * k * m), solution: `사인법칙 BC/sin A = CA/sin B에서 CA = ${a} × sin ${B}° ÷ sin ${A}° = ${rt(k, m)}입니다. CA² = ${k * k * m}입니다.`, family: "sine-side" });
  }
  throw new Error("c4SineLaw");
}

// 2. 코사인법칙
function c4CosineLaw({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "c2" : sample(["c2", "c", "cos", "angle"]);
  if (kind === "cos") {
    for (let t = 0; t < 200; t += 1) {
      const a = randomInt(3, 12), b = randomInt(3, 12), c = randomInt(Math.abs(a - b) + 1, a + b - 1);
      const num = a * a + b * b - c * c, den = 2 * a * b;
      return problem({ prompt: `삼각형 ABC에서 BC = ${a}, CA = ${b}, AB = ${c}일 때, cos C의 값을 구하세요.`, subtype: "cosine-law", html: "", answer: fr(num, den), solution: `코사인법칙으로 cos C = (BC² + CA² − AB²) ÷ (2 × BC × CA) = (${a * a} + ${b * b} − ${c * c}) ÷ ${den} = ${fr(num, den)}입니다.`, family: "cosine-cos" });
    }
  }
  if (kind === "angle") {
    const [x, y, z, ang] = sample([[3, 5, 7, 120], [7, 8, 13, 120], [5, 8, 7, 60], [3, 8, 7, 60], [5, 16, 19, 120]]);
    const cosv = ang === 120 ? -1 / 2 : 1 / 2;
    guard((x * x + y * y - z * z) / (2 * x * y), cosv, "각");
    return problem({ prompt: `세 변의 길이가 ${x}, ${y}, ${z}인 삼각형에서 길이가 ${z}인 변의 맞은편 각의 크기를 구하세요.`, subtype: "cosine-law", html: "", answer: `${ang}°`, solution: `cos θ = (${x}² + ${y}² − ${z}²) ÷ (2 × ${x} × ${y}) = ${fr(x * x + y * y - z * z, 2 * x * y)}입니다. cos θ = ${ang === 120 ? "−1/2" : "1/2"}인 각은 ${ang}°입니다.`, family: "cosine-angle" });
  }
  const a = randomInt(2, 12), b = randomInt(2, 12), C = sample([60, 120, 90]), cs = C === 60 ? 1 : C === 120 ? -1 : 0;
  const c2 = a * a + b * b - cs * a * b;
  guard(a * a + b * b - 2 * a * b * Math.cos(C * Math.PI / 180), c2, "코사인법칙");
  const exp = C === 90 ? "0" : C === 60 ? "1/2" : "−1/2";
  const core = `삼각형 ABC에서 BC = ${a}, CA = ${b}, ∠C = ${C}°일 때, `;
  if (kind === "c2" || isSq(c2) === 0 && kind !== "c") return problem({ prompt: `${core}AB²의 값을 구하세요.`, subtype: "cosine-law", html: "", answer: String(c2), solution: `코사인법칙에서 AB² = ${a}² + ${b}² − 2 × ${a} × ${b} × cos ${C}°입니다. cos ${C}° = ${exp}이므로 AB² = ${a * a + b * b} ${cs === 1 ? `− ${a * b}` : cs === -1 ? `+ ${a * b}` : ""} = ${c2}입니다.`, family: "cosine-c2" });
  return problem({ prompt: `${core}AB의 길이를 구하세요.`, subtype: "cosine-law", html: "", answer: radical(c2), solution: `AB² = ${a}² + ${b}² − 2 × ${a} × ${b} × cos ${C}° = ${c2}입니다. 따라서 AB = ${radical(c2)}입니다.`, family: "cosine-c" });
}

// 3. 헤론의 공식 — 넓이·내접원·외접원·높이
const HERON = [[13, 14, 15, 84], [5, 5, 6, 12], [6, 25, 29, 60], [7, 15, 20, 42], [9, 10, 17, 36], [8, 15, 17, 60], [10, 13, 13, 60], [4, 13, 15, 24], [9, 12, 15, 54], [13, 20, 21, 126], [17, 25, 28, 210]];
function c4Heron({ difficulty = 2 }) {
  const [a, b, c, S] = sample(HERON), s = (a + b + c) / 2;
  guard(Math.sqrt(s * (s - a) * (s - b) * (s - c)), S, "헤론");
  const html = svg(240, 170, poly([P(30, 140), P(200, 140), P(110, 25)], { fill: SOFT }) + lab(P(30, 140), "A", -12, 14) + lab(P(200, 140), "B", 12, 14) + lab(P(110, 25), "C", 0, -10), "삼각형");
  const sides = `삼각형 ABC의 세 변이 BC = ${a}, CA = ${b}, AB = ${c}입니다. `;
  const kind = difficulty <= 1 ? "area" : sample(["area", "r", "R", "h", "sin"]);
  const hs = `s = (${a} + ${b} + ${c}) ÷ 2 = ${s}, 넓이 = √(${s} × ${s - a} × ${s - b} × ${s - c}) = ${S}`;
  if (kind === "area") return problem({ prompt: `${sides}넓이를 구하세요.`, subtype: "heron", html, answer: String(S), solution: `헤론의 공식에서 ${hs}입니다.`, family: "heron-area" });
  if (kind === "r") return problem({ prompt: `${sides}내접원의 반지름을 구하세요.`, subtype: "heron", html, answer: fr(2 * S, a + b + c), solution: `${hs}입니다. 넓이 = r × (둘레) ÷ 2이므로 r = 2 × ${S} ÷ ${a + b + c} = ${fr(2 * S, a + b + c)}입니다.`, family: "heron-inradius" });
  if (kind === "R") return problem({ prompt: `${sides}외접원의 반지름을 구하세요.`, subtype: "heron", html, answer: fr(a * b * c, 4 * S), solution: `${hs}입니다. R = (세 변의 곱) ÷ (4 × 넓이) = ${a * b * c} ÷ ${4 * S} = ${fr(a * b * c, 4 * S)}입니다.`, family: "heron-circumradius" });
  if (kind === "h") { const big = Math.max(a, b, c); return problem({ prompt: `${sides}길이가 ${big}인 변을 밑변으로 할 때의 높이를 구하세요.`, subtype: "heron", html, answer: fr(2 * S, big), solution: `${hs}입니다. 높이 = 2 × 넓이 ÷ 밑변 = ${2 * S} ÷ ${big} = ${fr(2 * S, big)}입니다.`, family: "heron-height" }); }
  return problem({ prompt: `${sides}sin A의 값을 구하세요. (∠A는 CA와 AB 사이의 각)`, subtype: "heron", html, answer: fr(2 * S, b * c), solution: `${hs}입니다. 넓이 = (1/2) × ${b} × ${c} × sin A이므로 sin A = ${2 * S} ÷ ${b * c} = ${fr(2 * S, b * c)}입니다.`, family: "heron-sin" });
}

// ════ 4단원 파푸스의 정리와 입체도형 ════
// 1. 파푸스의 중선정리 — AB² + AC² = 2(AM² + BM²)
function c4Median({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sum" : sample(["sum", "am", "am"]);
  if (kind === "sum") { const AM = randomInt(3, 9), BM = randomInt(2, 8); return problem({ prompt: `삼각형 ABC에서 M은 변 BC의 중점입니다. AM = ${AM}, BM = ${BM}일 때, AB² + AC²의 값을 구하세요.`, subtype: "median", html: "", answer: String(2 * (AM * AM + BM * BM)), solution: `파푸스의 중선정리에서 AB² + AC² = 2(AM² + BM²) = 2(${AM * AM} + ${BM * BM}) = ${2 * (AM * AM + BM * BM)}입니다.`, family: "median-sum" }); }
  const a = 2 * randomInt(2, 8), b = randomInt(3, 14), c = randomInt(Math.abs(b - a) + 1, a + b - 1);
  const num = 2 * b * b + 2 * c * c - a * a;
  return problem({ prompt: `삼각형 ABC에서 M은 변 BC의 중점이고 BC = ${a}, CA = ${b}, AB = ${c}입니다. AM²의 값을 구하세요.`, subtype: "median", html: "", answer: fr(num, 4), solution: `파푸스의 중선정리에서 AB² + AC² = 2(AM² + BM²)입니다. ${c * c} + ${b * b} = 2(AM² + ${(a / 2) ** 2})이므로 AM² = ${fr(num, 4)}입니다.`, family: "median-am" });
}

// 2. 스튜어트의 정리
function c4Stewart({ difficulty = 2 }) {
  const m = randomInt(1, 6), n = randomInt(1, 6), b = randomInt(3, 12), c = randomInt(3, 12);
  const num = b * b * m + c * c * n, den = m + n, ans = num / den - m * n;
  const A = P(110, 28), B = P(25, 150), C = P(215, 150), D = P(25 + 190 * m / (m + n), 150);
  const html = svg(250, 185, poly([A, B, C], { fill: SOFT }) + line(A, D, { color: GREEN, width: 1.8 }) + dot(D, 3.4, MARK) + lab(A, "A", 0, -10) + lab(B, "B", -12, 14) + lab(C, "C", 12, 14) + lab(D, "P", 0, 16), "스튜어트의 정리");
  return problem({ prompt: `삼각형 ABC의 변 BC 위의 점 P가 BP = ${m}, PC = ${n}이고 AB = ${c}, AC = ${b}입니다. AP²의 값을 구하세요.`, subtype: "stewart", html, answer: fr(num - m * n * den, den), solution: `스튜어트의 정리에서 AB² × PC + AC² × BP = BC × (AP² + BP × PC)입니다. ${c * c} × ${n} + ${b * b} × ${m} = ${den} × (AP² + ${m * n})이므로 AP² = ${fr(num, den)} − ${m * n} = ${fr(num - m * n * den, den)}입니다.`, family: "stewart" });
}

// 3. 입체도형 겉면의 최단 거리
function c4ShortestPath({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "box" : sample(["box", "cone", "box"]);
  if (kind === "box") {
    const a = randomInt(2, 8), b = randomInt(2, 8), c = randomInt(2, 8), opts = [(a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a], best = Math.min(...opts);
    return problem({ prompt: `가로 ${a}, 세로 ${b}, 높이 ${c}인 직육면체의 한 꼭짓점 A에서 겉면을 따라 가장 멀리 있는 꼭짓점 B까지 가는 가장 짧은 길이를 d라 할 때, d²의 값을 구하세요.`, subtype: "shortest-path", html: "", answer: String(best), solution: `전개도에서 두 면을 이어 붙이면 d² = (두 모서리의 합)² + (나머지 모서리)²입니다. 세 가지 경우 ${opts.join(", ")} 중 가장 작은 ${best}입니다.`, family: "path-box" });
  }
  const [r, l] = sample([[4, 12], [3, 12], [2, 12], [5, 20], [3, 18], [4, 16]]);
  const theta = 360 * r / l;
  if (theta > 180) return c4ShortestPath({ difficulty: 2 });
  const chord = 2 * l * Math.sin(theta * Math.PI / 360);
  const expr = theta === 120 ? rt(l, 3) : theta === 90 ? rt(l, 2) : theta === 60 ? String(l) : theta === 180 ? String(2 * l) : null;
  if (!expr) return c4ShortestPath({ difficulty: 2 });
  guard(chord, theta === 120 ? l * Math.sqrt(3) : theta === 90 ? l * Math.SQRT2 : theta === 60 ? l : 2 * l, "원뿔 최단");
  return problem({ prompt: `모선의 길이가 ${l}, 밑면의 반지름이 ${r}인 원뿔이 있습니다. 모선 위의 한 점에서 출발해 옆면을 한 바퀴 돌아 처음 점으로 돌아오는 가장 짧은 길이를 구하세요.`, subtype: "shortest-path", html: "", answer: expr, solution: `옆면의 전개도는 반지름 ${l}인 부채꼴이고 중심각은 360° × ${r}/${l} = ${theta}°입니다. 가장 짧은 길은 부채꼴의 두 반지름 끝을 잇는 선분이므로 2 × ${l} × sin ${theta / 2}° = ${expr}입니다.`, family: "path-cone" });
}

// 4. 피타고라스의 정리와 입체도형 — 대각선, 정사면체의 높이
const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [4, 4, 7, 9], [1, 4, 8, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [4, 8, 8, 12]];
function c4SolidDiag({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "cuboid" : sample(["cuboid", "cube", "tetra", "cuboid"]);
  if (kind === "cuboid") { const [a, b, c, d] = sample(QUADS); guard(a * a + b * b + c * c, d * d, "대각선"); return problem({ prompt: `가로, 세로, 높이가 ${a}, ${b}, ${c}인 직육면체의 대각선의 길이를 구하세요.`, subtype: "solid-diagonal", html: "", answer: String(d), solution: `직육면체의 대각선 = √(${a}² + ${b}² + ${c}²) = √${a * a + b * b + c * c} = ${d}입니다.`, family: "solid-cuboid" }); }
  if (kind === "cube") { const a = randomInt(2, 10); return problem({ prompt: `한 모서리의 길이가 ${a}인 정육면체의 대각선의 길이를 구하세요.`, subtype: "solid-diagonal", html: "", answer: rt(a, 3), solution: `정육면체의 대각선 = √(${a}² + ${a}² + ${a}²) = ${a}√3입니다.`, family: "solid-cube" }); }
  const k = randomInt(1, 5), a = 3 * k;
  guard(Math.sqrt(a * a - (a / Math.sqrt(3)) ** 2), a * Math.sqrt(6) / 3, "정사면체 높이");
  return problem({ prompt: `한 모서리의 길이가 ${a}인 정사면체의 높이를 구하세요.`, subtype: "solid-diagonal", html: "", answer: rt(k, 6), solution: `꼭대기에서 밑면에 내린 수선의 발은 밑면 정삼각형의 무게중심이고, 그 거리는 한 변 × √3/3 = ${rt(k, 3)}입니다. 높이² = ${a}² − (${rt(k, 3)})² = ${a * a - 3 * k * k}이므로 높이 = ${rt(k, 6)}입니다.`, family: "solid-tetra" });
}

export const COURSE4_G3_GENERATORS = plainText({
  c4DoubleRoot, c4Rationalize, c4ProductFormula, c4QuadSolve,
  c4TrigRatio, c4TrigSpecial, c4TrigIdentity, c4TrigHeight, c4TriangleAreaSin,
  c4SineLaw, c4CosineLaw, c4Heron,
  c4Median, c4Stewart, c4ShortestPath, c4SolidDiag
});
export const COURSE4_G3_TYPE_ROWS = [
  ["c4-double-root", "number", "무리수와 인수분해", "이중근호", "c4DoubleRoot"],
  ["c4-rationalize", "number", "무리수와 인수분해", "분모의 유리화", "c4Rationalize"],
  ["c4-product-formula", "number", "무리수와 인수분해", "곱셈공식의 변형", "c4ProductFormula"],
  ["c4-quad-solve", "number", "무리수와 인수분해", "인수분해와 이차방정식의 근", "c4QuadSolve"],
  ["c4-trig-ratio", "geometry", "삼각비", "삼각비의 정의", "c4TrigRatio"],
  ["c4-trig-special", "geometry", "삼각비", "특수각의 삼각비", "c4TrigSpecial"],
  ["c4-trig-identity", "geometry", "삼각비", "삼각비 사이의 관계", "c4TrigIdentity"],
  ["c4-trig-height", "geometry", "삼각비", "삼각비의 활용 — 높이와 거리", "c4TrigHeight"],
  ["c4-triangle-area-sin", "geometry", "삼각비", "두 변과 끼인각으로 넓이", "c4TriangleAreaSin"],
  ["c4-sine-law", "geometry", "사인법칙과 코사인법칙", "사인법칙", "c4SineLaw"],
  ["c4-cosine-law", "geometry", "사인법칙과 코사인법칙", "코사인법칙", "c4CosineLaw"],
  ["c4-heron", "geometry", "사인법칙과 코사인법칙", "헤론의 공식", "c4Heron"],
  ["c4-median", "geometry", "파푸스의 정리와 입체도형", "파푸스의 중선정리", "c4Median"],
  ["c4-stewart", "geometry", "파푸스의 정리와 입체도형", "스튜어트의 정리", "c4Stewart"],
  ["c4-shortest-path", "geometry", "파푸스의 정리와 입체도형", "입체도형 겉면의 최단 거리", "c4ShortestPath"],
  ["c4-solid-diagonal", "geometry", "파푸스의 정리와 입체도형", "피타고라스의 정리와 입체도형", "c4SolidDiag"]
];
export const COURSE4_G3_GUIDES = Object.freeze({
  "c4-double-root": "합이 p, 곱이 q인 두 수 a, b를 찾으면 √(p ± 2√q) = √a ± √b (a > b).",
  "c4-rationalize": "분모의 (√a − √b)에는 (√a + √b)를 곱한다 — 분모가 a − b로 유리수가 된다.",
  "c4-product-formula": "x² + y² = (x + y)² − 2xy, x³ + y³ = (x + y)³ − 3xy(x + y). x + 1/x가 주어지면 제곱·세제곱한다.",
  "c4-quad-solve": "인수분해가 되면 (x − p)(x − q) = 0, 안 되면 근의 공식 x = (−b ± √(b² − 4ac)) ÷ 2a. 일차항 계수가 2b'이면 x = −b' ± √(b'² − ac).",
  "c4-trig-ratio": "sin = 맞은편 ÷ 빗변, cos = 이웃한 변 ÷ 빗변, tan = 맞은편 ÷ 이웃한 변.",
  "c4-trig-special": "30°, 45°, 60°의 삼각비 값을 외워 두고 곱·합을 약분해 정리한다.",
  "c4-trig-identity": "sin²θ + cos²θ = 1, tan θ = sin θ ÷ cos θ — (sin θ ± cos θ)²을 전개한다.",
  "c4-trig-height": "높이 = 거리 × tan(올려본각). 두 지점이면 높이를 h로 두고 두 거리를 h로 나타낸다.",
  "c4-triangle-area-sin": "넓이 = (1/2) × ab × sin(끼인각). 둔각이면 sin(180° − θ)와 같다.",
  "c4-sine-law": "a/sin A = b/sin B = c/sin C = 2R.",
  "c4-cosine-law": "c² = a² + b² − 2ab cos C. 세 변을 알면 cos C = (a² + b² − c²) ÷ 2ab.",
  "c4-heron": "s = (a + b + c) ÷ 2, 넓이 = √(s(s − a)(s − b)(s − c)). r = 2S ÷ 둘레, R = abc ÷ 4S.",
  "c4-median": "AB² + AC² = 2(AM² + BM²) — M은 BC의 중점.",
  "c4-stewart": "b² m + c² n = a(d² + mn) — 변 위의 점 P가 a를 m : n으로 나눌 때 AP = d.",
  "c4-shortest-path": "겉면을 펼쳐 한 평면으로 만들고 두 점을 곧게 잇는다. 직육면체는 펼치는 방법 세 가지를 비교한다.",
  "c4-solid-diagonal": "직육면체의 대각선 = √(가로² + 세로² + 높이²), 정사면체의 높이 = 한 모서리 × √6 ÷ 3."
});
