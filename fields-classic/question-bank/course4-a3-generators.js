// 4과정 A3 「제곱근·전개공식·인수분해·이차함수」 교재(N21 신판) 유사문제 생성기. 약속은 4과정 A1·A2 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해(검산) 어긋나면 던진다.
// 단원: 1 제곱근과 무리수 · 2 전개공식과 변형공식 · 3 인수분해 · 4 포물선과 도형의 이동
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, problem as rawProblem } from "./course3-kit.js?v=20261129i";

const tidy = (t) => String(t).replace(/([+−]) 1([xyz])/g, "$1 $2").replace(/(^|[ (,=])-(\d)/g, "$1−$2").replace(/(^|[ (,=])-([xyz])/g, "$1−$2");
const problem = (o) => rawProblem({ ...o, prompt: tidy(o.prompt), solution: tidy(o.solution), answer: tidy(o.answer) });
const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4a3 검산 실패(${what}): ${v} ≠ ${w}`); };
const nz = (lo, hi) => { let v = 0; while (!v) v = randomInt(lo, hi); return v; };
const sgn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
const lead = (v, s = "x") => (v === 1 ? s : v === -1 ? `−${s}` : `${v}${s}`);
const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const sup = (n) => String(n).split("").map((c) => SUP[c] || c).join("");
const NONSQ = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26];

// ════ 1단원 제곱근과 무리수 ════
// 1. 거듭제곱근의 값
function c4RootValue({ difficulty = 2 }) {
  const mk = () => { const n = sample(difficulty <= 1 ? [2, 3] : [2, 3, 4, 5]), b = randomInt(2, n >= 4 ? 3 : 5); return { n, b, v: b ** n }; };
  const A = mk(), B = mk(), neg = A.n % 2 === 1 && difficulty >= 2 && randomInt(0, 1) === 1;
  const a = neg ? -A.b : A.b, na = neg ? -A.v : A.v;
  const op = sample(["×", "+"]);
  const val = op === "×" ? a * B.b : a + B.b;
  guard(a ** A.n, na, "A"); guard(B.b ** B.n, B.v, "B");
  const nm = (n) => ({ 2: "제곱근", 3: "세제곱근", 4: "네제곱근", 5: "다섯제곱근" })[n];
  return problem({ prompt: `${na}의 실수인 ${nm(A.n)}을 a, ${B.v}의 ${nm(B.n)} 중 양수인 것을 b라 할 때, a ${op} b의 값을 구하세요.${A.n % 2 === 0 ? " (a는 양수)" : ""}`, subtype: "root-value", html: "", answer: String(val), solution: `a = ${a}, b = ${B.b}이므로 a ${op} b = ${val}`, family: "c4-root-value" });
}

// 2. x + 1/x 꼴의 값
function c4InverseSum({ difficulty = 2 }) {
  const k = randomInt(3, difficulty <= 1 ? 5 : 8), kind = difficulty <= 1 ? "sq" : sample(["sq", "cube", "quad", "diff"]);
  const s2 = k * k - 2;
  if (kind === "sq") return problem({ prompt: `x + 1/x = ${k}일 때, x² + 1/x²의 값을 구하세요.`, subtype: "inverse-sum", html: "", answer: String(s2), solution: `(x + 1/x)² = x² + 2 + 1/x²이므로 ${k}² − 2 = ${s2}`, family: "c4-inverse-sum" });
  if (kind === "cube") { const v = k ** 3 - 3 * k; return problem({ prompt: `x + 1/x = ${k}일 때, x³ + 1/x³의 값을 구하세요.`, subtype: "inverse-sum", html: "", answer: String(v), solution: `x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = ${k ** 3} − ${3 * k} = ${v}`, family: "c4-inverse-sum" }); }
  if (kind === "quad") { const v = s2 * s2 - 2; return problem({ prompt: `x + 1/x = ${k}일 때, x⁴ + 1/x⁴의 값을 구하세요.`, subtype: "inverse-sum", html: "", answer: String(v), solution: `x² + 1/x² = ${s2}이고 x⁴ + 1/x⁴ = (x² + 1/x²)² − 2 = ${v}`, family: "c4-inverse-sum" }); }
  const d2 = k * k - 4; return problem({ prompt: `x + 1/x = ${k}일 때, (x − 1/x)²의 값을 구하세요.`, subtype: "inverse-sum", html: "", answer: String(d2), solution: `(x − 1/x)² = (x + 1/x)² − 4 = ${k * k} − 4 = ${d2}`, family: "c4-inverse-sum" });
}

// 3. 제곱근표 활용 — 표에 적힌 값(소수 한 자리)을 이용한 정수 답
function c4SqrtTable({ difficulty = 2 }) {
  const [a, r] = sample([[6.25, 2.5], [1.69, 1.3], [2.25, 1.5], [4.84, 2.2], [7.29, 2.7], [3.24, 1.8], [5.76, 2.4], [9.61, 3.1]]);
  guard(Math.sqrt(a), r, "tbl");
  const kind = sample(difficulty <= 1 ? ["up"] : ["up", "up2", "sum"]);
  if (kind === "up") { const v = Math.round(r * 10); return problem({ prompt: `√${a} = ${r}일 때, √${Math.round(a * 100)}의 값을 구하세요.`, subtype: "sqrt-table", html: "", answer: String(v), solution: `√${Math.round(a * 100)} = √(${a} × 100) = 10 × √${a} = ${v}`, family: "c4-sqrt-table" }); }
  if (kind === "up2") { const v = Math.round(r * 100); return problem({ prompt: `√${a} = ${r}일 때, √${Math.round(a * 10000)}의 값을 구하세요.`, subtype: "sqrt-table", html: "", answer: String(v), solution: `√${Math.round(a * 10000)} = 100 × √${a} = ${v}`, family: "c4-sqrt-table" }); }
  const v = Math.round(r * 10) + Math.round(r * 100); return problem({ prompt: `√${a} = ${r}일 때, √${Math.round(a * 100)} + √${Math.round(a * 10000)}의 값을 구하세요.`, subtype: "sqrt-table", html: "", answer: String(v), solution: `10 × ${r} + 100 × ${r} = ${v}`, family: "c4-sqrt-table" });
}

// 4. 분모의 유리화
function c4Denominate({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "one" : sample(["one", "tele", "pair"]);
  if (kind === "one") { const b = sample([1, 2, 3, 4]), n = b * b + sample([1, 2, 3, 5]), k = randomInt(1, 4); const den = n - b * b; const p = k * den; return problem({ prompt: `${p}/(√${n} − ${b})의 분모를 유리화하면 a√${n} + c일 때, a + c의 값을 구하세요.`, subtype: "denominate", html: "", answer: String(k + k * b), solution: `분모·분자에 (√${n} + ${b})를 곱하면 ${p}(√${n} + ${b}) ÷ ${den} = ${k}√${n} + ${k * b}`, family: "c4-denominate" }); }
  if (kind === "tele") { const m = randomInt(2, 7), r = m * m, v = m - 1; let s = 0; for (let i = 1; i < r; i += 1) s += 1 / (Math.sqrt(i) + Math.sqrt(i + 1)); guard(s, v, "tele"); return problem({ prompt: `1/(√1 + √2) + 1/(√2 + √3) + … + 1/(√${r - 1} + √${r})의 값을 구하세요.`, subtype: "denominate", html: "", answer: String(v), solution: `각 항을 유리화하면 √(k+1) − √k이므로 합은 √${r} − √1 = ${v}`, family: "c4-denominate" }); }
  const a = sample([2, 3, 5, 6, 7]), b = sample([1, 2].filter((x) => x * x < a)), d = a - b * b;
  const lhs = 1 / (Math.sqrt(a) + b) + 1 / (Math.sqrt(a) - b), rhs = 2 * Math.sqrt(a) / d; guard(lhs, rhs, "pair");
  return problem({ prompt: `1/(√${a} + ${b}) + 1/(√${a} − ${b}) = p√${a}/q (기약분수 꼴)일 때, p + q의 값을 구하세요. (q > 0)`, subtype: "denominate", html: "", answer: String(2 / gcd(2, d) + d / gcd(2, d)), solution: `통분하면 2√${a} ÷ (${a} − ${b * b}) = 2√${a}/${d}`, family: "c4-denominate" });
}

// 5. 이중근호
function c4DoubleRadical({ difficulty = 2 }) {
  const q = randomInt(1, 5), p = q + randomInt(1, 5), kind = sample(difficulty <= 1 ? ["diff"] : ["diff", "prod", "sum"]);
  const inner = p + q, root = p * q; if (Number.isInteger(Math.sqrt(root))) return c4DoubleRadical({ difficulty }); const minus = randomInt(0, 1) === 1;
  const big = Math.sqrt(p) + (minus ? -Math.sqrt(q) : Math.sqrt(q)); guard(big * big, inner + (minus ? -2 : 2) * Math.sqrt(root), "dr");
  const t = `√(${inner} ${minus ? "−" : "+"} 2√${root})`;
  if (kind === "diff") return problem({ prompt: `${t}을 √m ${minus ? "−" : "+"} √n (m > n)로 나타낼 때, m − n의 값을 구하세요.`, subtype: "double-radical", html: "", answer: String(p - q), solution: `합이 ${inner}, 곱이 ${root}인 두 수는 ${p}와 ${q}이므로 m − n = ${p - q}`, family: "c4-double-radical" });
  if (kind === "prod") return problem({ prompt: `${t}을 √m ${minus ? "−" : "+"} √n (m > n)로 나타낼 때, m × n의 값을 구하세요.`, subtype: "double-radical", html: "", answer: String(root), solution: `곱은 √ 안의 ${root}이에요.`, family: "c4-double-radical" });
  const pp = randomInt(1, 3), v = pp * pp; return problem({ prompt: `${t}을 √m ${minus ? "−" : "+"} √n (m > n)로 나타낼 때, m + n의 값을 구하세요.`, subtype: "double-radical", html: "", answer: String(inner), solution: `${t} = √${p} ${minus ? "−" : "+"} √${q}이므로 m + n = ${inner}`, family: "c4-double-radical" });
}

// 6. 정수부분과 소수부분
function c4IntFrac({ difficulty = 2 }) {
  const n = sample(NONSQ), s = Math.sqrt(n), a = Math.floor(s), kind = difficulty <= 1 ? "same" : sample(["same", "neg"]);
  if (kind === "same") { const v = n - a * a; const b = s - a; guard(b * b + 2 * a * b, v, "ifp"); return problem({ prompt: `√${n}의 정수부분을 a, 소수부분을 b라 할 때, b² + 2ab의 값을 구하세요.`, subtype: "int-frac", html: "", answer: String(v), solution: `b = √${n} − ${a}이므로 b² + 2ab = (b + a)² − a² = ${n} − ${a * a} = ${v}`, family: "c4-int-frac" }); }
  const m = randomInt(a + 2, a + 7), val = m - Math.ceil(s) - (s % 1 === 0 ? 0 : 0); const intPart = Math.floor(m - s), b = m - s - intPart; guard(b + s, m - intPart, "neg");
  return problem({ prompt: `${m} − √${n}의 소수부분을 b라 할 때, b + √${n}의 값을 구하세요.`, subtype: "int-frac", html: "", answer: String(m - intPart), solution: `${m} − √${n}의 정수부분은 ${intPart}이므로 b = ${m} − √${n} − ${intPart}, b + √${n} = ${m - intPart}`, family: "c4-int-frac" });
}

// ════ 2단원 전개공식과 변형공식 ════
// 7. 곱셈 꼴 전개의 간단히
function c4ExpandTele({ difficulty = 2 }) {
  const b = randomInt(2, 4), k = randomInt(difficulty <= 1 ? 0 : 1, 3), e = 2 ** (k + 2);
  const fs = [b + 1, b ** 2 + 1, b ** 4 + 1, b ** 8 + 1, b ** 16 + 1].slice(0, k + 2);
  const label = [`(${b} + 1)`, `(${b}² + 1)`, `(${b}⁴ + 1)`, `(${b}⁸ + 1)`, `(${b}¹⁶ + 1)`].slice(0, k + 2).join("");
  let prod = BigInt(b - 1); for (const f of fs) prod *= BigInt(f);
  if (prod + 1n !== BigInt(b) ** BigInt(e)) throw new Error("c4a3 검산 실패(tele)");
  return problem({ prompt: `(${b} − 1)${label} + 1 = ${b}ⁿ일 때, n의 값을 구하세요.`, subtype: "expand-tele", html: "", answer: String(e), solution: `(a − 1)(a + 1) = a² − 1을 되풀이해 곱하면 ${b}${sup(e)} − 1이고 1을 더하면 ${b}${sup(e)}이에요.`, family: "c4-expand-tele" });
}

// 8. a+b+c, ab+bc+ca와 제곱의 합
function c4SumSquares({ difficulty = 2 }) {
  let a, b, c; do { a = randomInt(-4, 5); b = randomInt(-4, 5); c = randomInt(-4, 5); } while (new Set([a, b, c]).size < 3);
  const s = a + b + c, t = a * b + b * c + c * a, q = a * a + b * b + c * c, kind = difficulty <= 1 ? "sq" : sample(["sq", "t", "diff", "recip"]);
  guard(s * s - 2 * t, q, "sq");
  if (kind === "sq") return problem({ prompt: `a + b + c = ${s}, ab + bc + ca = ${t}일 때, a² + b² + c²의 값을 구하세요.`, subtype: "sum-squares", html: "", answer: String(q), solution: `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)이므로 ${s * s} − ${2 * t} = ${q}`, family: "c4-sum-squares" });
  if (kind === "t") return problem({ prompt: `a + b + c = ${s}, a² + b² + c² = ${q}일 때, ab + bc + ca의 값을 구하세요.`, subtype: "sum-squares", html: "", answer: String(t), solution: `ab + bc + ca = {(a + b + c)² − (a² + b² + c²)} ÷ 2 = (${s * s} − ${q}) ÷ 2 = ${t}`, family: "c4-sum-squares" });
  if (kind === "diff") { const d = q - t; guard(d, ((a - b) ** 2 + (b - c) ** 2 + (c - a) ** 2) / 2, "diff"); return problem({ prompt: `a² + b² + c² = ${q}, ab + bc + ca = ${t}일 때, (a − b)² + (b − c)² + (c − a)²의 값을 구하세요.`, subtype: "sum-squares", html: "", answer: String(2 * d), solution: `(a − b)² + (b − c)² + (c − a)² = 2(a² + b² + c²) − 2(ab + bc + ca) = ${2 * q} − ${2 * t} = ${2 * d}`, family: "c4-sum-squares" }); }
  const pr = a * b * c; if (!pr) return c4SumSquares({ difficulty });
  const rs = (1 / a + 1 / b + 1 / c); guard(rs, t / pr, "recip");
  return problem({ prompt: `abc = ${pr}, ab + bc + ca = ${t}일 때, 1/a + 1/b + 1/c의 값을 구하세요. (기약분수는 분자/분모로 씁니다)`, subtype: "sum-squares", html: "", answer: (() => { const g = gcd(Math.abs(t), Math.abs(pr)) || 1; let n = t / g, d = pr / g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; })(), solution: `1/a + 1/b + 1/c = (ab + bc + ca) ÷ abc = ${t}/${pr}`, family: "c4-sum-squares" });
}

// 9. 세제곱 꼴의 변형
function c4CubeSum({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "two" : sample(["two", "two", "three"]);
  if (kind === "two") { let a, b; do { a = randomInt(-4, 6); b = randomInt(-4, 6); } while (a === b || !a || !b); const s = a + b, p = a * b, v = a ** 3 + b ** 3; guard(s ** 3 - 3 * s * p, v, "cube"); return problem({ prompt: `a + b = ${s}, ab = ${p}일 때, a³ + b³의 값을 구하세요.`, subtype: "cube-sum", html: "", answer: String(v), solution: `a³ + b³ = (a + b)³ − 3ab(a + b) = ${s ** 3} − ${3 * p * s} = ${v}`, family: "c4-cube-sum" }); }
  let a, b, c; do { a = randomInt(-3, 5); b = randomInt(-3, 5); c = randomInt(-3, 5); } while (new Set([a, b, c]).size < 3);
  const s = a + b + c, q = a * a + b * b + c * c, t = a * b + b * c + c * a, v = a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c; guard(s * (q - t), v, "cube3");
  return problem({ prompt: `a + b + c = ${s}, a² + b² + c² = ${q}, ab + bc + ca = ${t}일 때, a³ + b³ + c³ − 3abc의 값을 구하세요.`, subtype: "cube-sum", html: "", answer: String(v), solution: `a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) = ${s} × (${q} − ${t}) = ${v}`, family: "c4-cube-sum" });
}

// 10. 항등변형 — 이차식으로 낮추기
function c4ReduceDegree({ difficulty = 2 }) {
  const m = randomInt(1, 4), n = sample([2, 3, 5, 6, 7]), x = m + Math.sqrt(n), c = randomInt(-6, 8), deg = difficulty <= 1 ? 3 : sample([3, 4]);
  const A = -2 * m, B = m * m - n;   // x² + Ax + B = 0
  const Q = deg === 3 ? [1, randomInt(-3, 3)] : [1, randomInt(-3, 3), randomInt(-3, 3)];
  // P = (x² + Ax + B) * Q + c
  const base = [1, A, B]; const poly = Array(base.length + Q.length - 1).fill(0);
  base.forEach((u, i) => Q.forEach((v, j) => { poly[i + j] += u * v; }));
  poly[poly.length - 1] += c;
  const evalP = (z) => poly.reduce((acc, co) => acc * z + co, 0); guard(evalP(x), c, "reduce");
  const deg0 = poly.length - 1; const term = (co, d) => (co === 0 ? "" : `${co < 0 ? "−" : "+"} ${Math.abs(co) === 1 && d > 0 ? "" : Math.abs(co)}${d === 0 ? "" : d === 1 ? "x" : `x${sup(d)}`}`);
  let expr = poly.map((co, i) => term(co, deg0 - i)).join(" ").trim().replace(/^\+ /, ""); if (expr.startsWith("−")) expr = `−${expr.slice(2)}`;
  return problem({ prompt: `x = ${m} + √${n}일 때, ${expr}의 값을 구하세요.`, subtype: "reduce-degree", html: "", answer: String(c), solution: `x − ${m} = √${n}의 양변을 제곱하면 x² ${sgn(A)}x ${sgn(B)} = 0이에요. 주어진 식을 이 식으로 나눈 나머지가 ${c}예요.`, family: "c4-reduce-degree" });
}

// ════ 3단원 인수분해 ════
// 11. 인수분해와 값
function c4FactorBasic({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "quad" : sample(["quad", "cross", "eval"]);
  if (kind === "quad") { let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q); const s = p + q, t = p * q; return problem({ prompt: `x² ${sgn(s)}x ${sgn(t)}을 (x + p)(x + q)로 인수분해할 때, p² + q²의 값을 구하세요.`, subtype: "factor-basic", html: "", answer: String(p * p + q * q), solution: `합이 ${s}, 곱이 ${t}인 두 수는 ${p}와 ${q}이므로 ${p * p} + ${q * q} = ${p * p + q * q}`, family: "c4-factor-basic" }); }
  if (kind === "cross") { const a = sample([2, 3, 4]), c1 = nz(-5, 5), b = sample([1, 2, 3]), d = nz(-5, 5); if (a * d + b * c1 === 0 || c1 * d === 0) return c4FactorBasic({ difficulty }); const s = a * d + b * c1, t = c1 * d, aa = a * b; return problem({ prompt: `${lead(aa)}² ${sgn(s)}x ${sgn(t)}을 (${lead(a)} + p)(${lead(b)} + q)로 인수분해할 때, p + q의 값을 구하세요.`, subtype: "factor-basic", html: "", answer: String(c1 + d), solution: `(${lead(a)} + ${c1})(${lead(b)} + ${d})를 전개하면 ${aa}x² ${sgn(s)}x ${sgn(t)}이므로 p + q = ${c1 + d}`.replace(`(${lead(a)} + ${c1})(${lead(b)} + ${d})`, `(${lead(a)} ${sgn(c1)})(${lead(b)} ${sgn(d)})`), family: "c4-factor-basic" }); }
  const x = randomInt(3, 12), y = randomInt(1, x - 1), v = x * x - y * y; guard(v, (x + y) * (x - y), "ev");
  return problem({ prompt: `x = ${x}, y = ${y}일 때, x² − y²의 값을 인수분해를 이용해 구하세요.`, subtype: "factor-basic", html: "", answer: String(v), solution: `x² − y² = (x + y)(x − y) = ${x + y} × ${x - y} = ${v}`, family: "c4-factor-basic" });
}

// 12. 치환을 이용한 인수분해
function c4FactorSubst({ difficulty = 2 }) {
  let p, q; do { p = nz(-6, 6); q = nz(-6, 6); } while (p === q); if (p < q) [p, q] = [q, p];
  const a = nz(-3, 3), s = p + q, t = p * q, u = `x² ${sgn(a)}x`.replace("x² + 1x", "x² + x").replace("x² − 1x", "x² − x");
  const kind = difficulty <= 1 ? "diff" : sample(["diff", "prod"]);
  if (kind === "diff") return problem({ prompt: `(${u})² ${sgn(s)}(${u}) ${sgn(t)}을 (${u} + p)(${u} + q) (p > q)로 인수분해할 때, p − q의 값을 구하세요.`, subtype: "factor-subst", html: "", answer: String(p - q), solution: `${u} = A로 놓으면 A² ${sgn(s)}A ${sgn(t)} = (A + ${p})(A + ${q})이므로 p − q = ${p - q}`.replace(/\+ −/g, "− "), family: "c4-factor-subst" });
  return problem({ prompt: `(${u})² ${sgn(s)}(${u}) ${sgn(t)}을 (${u} + p)(${u} + q)로 인수분해할 때, p × q의 값을 구하세요.`, subtype: "factor-subst", html: "", answer: String(t), solution: `A = ${u}로 놓으면 곱이 ${t}, 합이 ${s}인 두 수가 p, q예요.`, family: "c4-factor-subst" });
}

// 13. 복이차식의 인수분해
function c4Biquadratic({ difficulty = 2 }) {
  const m = randomInt(1, 6), k = randomInt(m + 1 > 2 ? 1 : 1, 5), mid = 2 * m - k * k;
  // x⁴ + mid x² + m² = (x² + m)² − k²x² = (x² + kx + m)(x² − kx + m)
  const P = [1, 0, mid, 0, m * m], f = [1, k, m], g = [1, -k, m]; const prod = Array(5).fill(0); f.forEach((u, i) => g.forEach((v, j) => { prod[i + j] += u * v; })); prod.forEach((v, i) => guard(v, P[i], "biquad"));
  const kind = difficulty <= 1 ? "k" : sample(["k", "sum"]);
  const mm = mid === 0 ? "" : ` ${sgn(mid)}x²`;
  if (kind === "k") return problem({ prompt: `x⁴${mm} ${sgn(m * m)}을 (x² + ax + ${m})(x² − ax + ${m})으로 인수분해할 때, 양수 a의 값을 구하세요.`, subtype: "biquadratic", html: "", answer: String(k), solution: `x⁴ + ${2 * m}x² + ${m * m} = (x² + ${m})²에서 x² 항 차이 ${k * k}x²를 빼면 (x² + ${m})² − (${k}x)² = (x² + ${k}x + ${m})(x² − ${k}x + ${m})`, family: "c4-biquadratic" });
  const x = randomInt(1, 3), val = x ** 4 + mid * x * x + m * m; guard(val, (x * x + k * x + m) * (x * x - k * x + m), "bq-val");
  return problem({ prompt: `x⁴${mm} ${sgn(m * m)}을 (x² + ax + ${m})(x² − ax + ${m}) (a > 0)로 인수분해할 때, x = ${x}에서 두 인수 가운데 큰 값은?`, subtype: "biquadratic", html: "", answer: String(x * x + k * x + m), solution: `a = ${k}이므로 x = ${x}일 때 x² + ${k}x + ${m} = ${x * x + k * x + m}이 더 커요.`, family: "c4-biquadratic" });
}

// 14. 인수정리와 나머지
function c4FactorTheorem({ difficulty = 2 }) {
  const r = nz(-3, 3), kind = difficulty <= 1 ? "rem" : sample(["rem", "unknown", "quotient"]);
  const a = nz(-5, 5), b = nz(-6, 6), c = nz(-8, 8), f = (x) => x ** 3 + a * x * x + b * x + c, show = `x³ ${sgn(a)}x² ${sgn(b)}x ${sgn(c)}`;
  if (kind === "rem") return problem({ prompt: `${show}을 x ${sgn(-r)}로 나눈 나머지를 구하세요.`.replace(/x \+ −/g, "x − "), subtype: "factor-theorem", html: "", answer: String(f(r)), solution: `나머지정리에 따라 x = ${r}을 넣으면 ${f(r)}`, family: "c4-factor-theorem" });
  if (kind === "unknown") { const k = nz(-6, 6), g = (x) => x ** 3 + k * x * x + b * x + c, need = -(r ** 3 + b * r + c); if (need % (r * r)) return c4FactorTheorem({ difficulty }); const kk = need / (r * r); guard(r ** 3 + kk * r * r + b * r + c, 0, "ft"); return problem({ prompt: `x³ + kx² ${sgn(b)}x ${sgn(c)}이 x ${sgn(-r)}로 나누어떨어질 때, 상수 k의 값을 구하세요.`.replace(/x \+ −/g, "x − "), subtype: "factor-theorem", html: "", answer: String(kk), solution: `인수정리에 따라 x = ${r}을 넣으면 ${r ** 3} + ${r * r}k ${sgn(b * r)} ${sgn(c)} = 0이므로 k = ${kk}`, family: "c4-factor-theorem" }); }
  // quotient: x³ + a x² + b x + c divisible when c = -(r³+a r²+b r)
  const cc = -(r ** 3 + a * r * r + b * r), q1 = r + a, q0 = r * q1 + b; guard(r * q0 + cc, 0, "syn");
  return problem({ prompt: `x³ ${sgn(a)}x² ${sgn(b)}x ${sgn(cc)}을 x ${sgn(-r)}로 나눈 몫이 x² + px + q일 때, p + q의 값을 구하세요.`.replace(/x \+ −/g, "x − "), subtype: "factor-theorem", html: "", answer: String(q1 + q0), solution: `조립제법으로 나누면 몫이 x² ${sgn(q1)}x ${sgn(q0)}이므로 p + q = ${q1 + q0}`, family: "c4-factor-theorem" });
}

// ════ 4단원 포물선과 도형의 이동 ════
// 15. 점과 직선 사이의 거리
function c4PointLine({ difficulty = 2 }) {
  const [a, b, h] = sample([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]);
  const x0 = randomInt(-5, 5), y0 = randomInt(-5, 5), d = randomInt(1, 5), s = randomInt(0, 1) ? 1 : -1, c = -(a * x0 + b * y0) + s * d * h;
  const val = Math.abs(a * x0 + b * y0 + c) / h; guard(val, d, "pl");
  const line = `${lead(a)} ${sgn(b)}y ${sgn(c)} = 0`.replace(/\+ −/g, "− ");
  if (difficulty <= 1 || randomInt(0, 1) === 0) return problem({ prompt: `점 (${x0}, ${y0})에서 직선 ${line}까지의 거리를 구하세요.`, subtype: "point-line", html: "", answer: String(d), solution: `|${a}×(${x0}) + ${b}×(${y0}) + (${c})| ÷ √(${a}² + ${b}²) = ${d * h} ÷ ${h} = ${d}`, family: "c4-point-line" });
  const c2 = c + s * (randomInt(1, 4) * h), dist = Math.abs(c2 - c) / h;
  return problem({ prompt: `평행한 두 직선 ${line}과 ${lead(a)} ${sgn(b)}y ${sgn(c2)} = 0 사이의 거리를 구하세요.`.replace(/\+ −/g, "− "), subtype: "point-line", html: "", answer: String(dist), solution: `한 직선 위의 점에서 다른 직선까지의 거리와 같고 |${c2} − (${c})| ÷ ${h} = ${dist}`, family: "c4-point-line" });
}

// 16. 이차방정식의 판별식
function c4Discriminant({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "double" : sample(["double", "count", "range"]);
  if (kind === "double") { const a = randomInt(1, 5) * 2; const k = (a * a) / 4; return problem({ prompt: `이차방정식 x² ${sgn(a)}x + k = 0이 중근을 가질 때, 상수 k의 값을 구하세요.`, subtype: "discriminant", html: "", answer: String(k), solution: `판별식 D = ${a}² − 4k = 0이므로 k = ${k}`, family: "c4-discriminant" }); }
  if (kind === "count") { const s = randomInt(2, 7); let cnt = 0; for (let k = 1; k <= 60; k += 1) if (s * s - k > 0) cnt += 1; return problem({ prompt: `이차방정식 x² − ${2 * s}x + k = 0이 서로 다른 두 실근을 갖도록 하는 자연수 k는 모두 몇 개인가요?`, subtype: "discriminant", html: "", answer: String(cnt), solution: `D/4 = ${s}² − k > 0이므로 k < ${s * s}, 자연수 k는 1부터 ${s * s - 1}까지 ${cnt}개`, family: "c4-discriminant" }); }
  const a = randomInt(1, 4) * 2, c = randomInt(1, 8); const top = a * a / 4 - c; let cnt = 0; for (let k = -30; k <= 30; k += 1) if (k * k < 0 || (a * a - 4 * (c + k)) > 0) { if (k > -30 && k < 30) cnt += 1; }
  const lim = a * a / 4 - c; if (lim <= 0) return c4Discriminant({ difficulty });
  return problem({ prompt: `이차방정식 x² ${sgn(a)}x + ${c} + m = 0이 서로 다른 두 실근을 갖도록 하는 정수 m의 최댓값을 구하세요.`, subtype: "discriminant", html: "", answer: String(lim - 1), solution: `D = ${a}² − 4(${c} + m) > 0이므로 m < ${lim}이고 정수 m의 최댓값은 ${lim - 1}`, family: "c4-discriminant" });
}

// 17. 이차함수와 평행이동
function c4VertexTranslate({ difficulty = 2 }) {
  const a = sample([1, 1, 2, -1, -2, 3]), p = nz(-4, 4), q = nz(-6, 6), b = -2 * a * p, c = a * p * p + q, kind = difficulty <= 1 ? "vertex" : sample(["vertex", "move", "yint"]);
  const f = `${lead(a, "x²")} ${sgn(b)}x ${sgn(c)}`.replace(/x² \+ 0x/, "x²");
  const vs = (x) => a * x * x + b * x + c; guard(vs(p), q, "vtx");
  if (kind === "vertex") return problem({ prompt: `이차함수 y = ${f}의 꼭짓점을 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "vertex-translate", html: "", answer: String(p + q), solution: `y = ${a}(x ${sgn(-p)})² ${sgn(q)}이므로 꼭짓점 (${p}, ${q}), p + q = ${p + q}`.replace(/\+ −/g, "− "), family: "c4-vertex-translate" });
  if (kind === "move") { const m = nz(-3, 3), n = nz(-4, 4); return problem({ prompt: `이차함수 y = ${f}의 그래프를 x축의 방향으로 ${m}만큼, y축의 방향으로 ${n}만큼 평행이동한 그래프의 꼭짓점의 좌표를 (u, v)라 할 때, u + v의 값을 구하세요.`, subtype: "vertex-translate", html: "", answer: String(p + m + q + n), solution: `꼭짓점 (${p}, ${q})이 (${p + m}, ${q + n})으로 옮겨져요.`, family: "c4-vertex-translate" }); }
  return problem({ prompt: `이차함수 y = ${f}의 그래프가 y축과 만나는 점의 y좌표를 구하세요.`, subtype: "vertex-translate", html: "", answer: String(c), solution: `x = 0을 넣으면 y = ${c}`, family: "c4-vertex-translate" });
}

export const COURSE4_A3_GENERATORS = Object.freeze({ c4RootValue, c4InverseSum, c4SqrtTable, c4Denominate, c4DoubleRadical, c4IntFrac, c4ExpandTele, c4SumSquares, c4CubeSum, c4ReduceDegree, c4FactorBasic, c4FactorSubst, c4Biquadratic, c4FactorTheorem, c4PointLine, c4Discriminant, c4VertexTranslate });
export const COURSE4_A3_TYPE_ROWS = [
  ["c4-root-value", "number", "제곱근과 무리수", "거듭제곱근의 값", "c4RootValue"],
  ["c4-inverse-sum", "number", "제곱근과 무리수", "x + 1/x의 값", "c4InverseSum"],
  ["c4-sqrt-table", "number", "제곱근과 무리수", "제곱근표 활용", "c4SqrtTable"],
  ["c4-denominate", "number", "제곱근과 무리수", "분모의 유리화", "c4Denominate"],
  ["c4-double-radical", "number", "제곱근과 무리수", "이중근호", "c4DoubleRadical"],
  ["c4-int-frac", "number", "제곱근과 무리수", "정수부분과 소수부분", "c4IntFrac"],
  ["c4-expand-tele", "number", "전개공식과 변형공식", "곱셈공식의 되풀이", "c4ExpandTele"],
  ["c4-sum-squares", "number", "전개공식과 변형공식", "세 수의 합과 제곱의 합", "c4SumSquares"],
  ["c4-cube-sum", "number", "전개공식과 변형공식", "세제곱의 합", "c4CubeSum"],
  ["c4-reduce-degree", "number", "전개공식과 변형공식", "항등변형 — 차수 낮추기", "c4ReduceDegree"],
  ["c4-factor-basic", "number", "인수분해", "인수분해의 기본", "c4FactorBasic"],
  ["c4-factor-subst", "number", "인수분해", "치환하여 인수분해", "c4FactorSubst"],
  ["c4-biquadratic", "number", "인수분해", "복이차식의 인수분해", "c4Biquadratic"],
  ["c4-factor-theorem", "number", "인수분해", "인수정리와 조립제법", "c4FactorTheorem"],
  ["c4-point-line", "number", "포물선과 도형의 이동", "점과 직선 사이의 거리", "c4PointLine"],
  ["c4-discriminant", "number", "포물선과 도형의 이동", "판별식과 근의 개수", "c4Discriminant"],
  ["c4-vertex-translate", "number", "포물선과 도형의 이동", "이차함수와 평행이동", "c4VertexTranslate"]
];
export const COURSE4_A3_GUIDES = Object.freeze({
  "c4-root-value": "n제곱근은 n번 곱해 그 수가 되는 수 — 짝수 제곱근은 ±, 홀수 제곱근은 부호가 그대로.",
  "c4-inverse-sum": "x + 1/x = k이면 x² + 1/x² = k² − 2, x³ + 1/x³ = k³ − 3k.",
  "c4-sqrt-table": "√(100a) = 10√a, √(a/100) = √a ÷ 10 — 소수점을 두 칸 옮기면 근호 값은 한 칸.",
  "c4-denominate": "분모가 √a + √b이면 분자·분모에 √a − √b를 곱한다. 연속한 항은 앞뒤가 지워진다.",
  "c4-double-radical": "√(a + b ± 2√(ab)) = √a ± √b — 합이 a + b, 곱이 ab인 두 수를 찾는다.",
  "c4-int-frac": "소수부분 = 그 수 − 정수부분. 곱해서 √를 없애는 방향으로 식을 세운다.",
  "c4-expand-tele": "(a − 1)(a + 1) = a² − 1, 다시 (a² − 1)(a² + 1) = a⁴ − 1 … 차례로 묶는다.",
  "c4-sum-squares": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca).",
  "c4-cube-sum": "a³ + b³ = (a + b)³ − 3ab(a + b), a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).",
  "c4-reduce-degree": "x = m + √n이면 (x − m)² = n에서 이차식을 얻어, 그 식으로 주어진 식을 나눈 나머지만 남긴다.",
  "c4-factor-basic": "합과 곱으로 두 수를 찾는다. 차는 제곱의 차 공식 a² − b² = (a + b)(a − b).",
  "c4-factor-subst": "같은 덩어리를 문자 하나로 바꾸어 인수분해한 뒤 되돌려 놓는다.",
  "c4-biquadratic": "x⁴ + ax² + b² = (x² + b)² − (kx)² 꼴로 만들어 제곱의 차로 푼다.",
  "c4-factor-theorem": "f(x)를 x − r로 나눈 나머지는 f(r). 나누어떨어지면 f(r) = 0.",
  "c4-point-line": "점 (x₀, y₀)과 직선 ax + by + c = 0 사이의 거리 = |ax₀ + by₀ + c| ÷ √(a² + b²).",
  "c4-discriminant": "D = b² − 4ac — D > 0 서로 다른 두 실근, D = 0 중근, D < 0 실근 없음.",
  "c4-vertex-translate": "y = a(x − p)² + q의 꼭짓점은 (p, q). x축으로 m, y축으로 n 옮기면 (p + m, q + n)."
});
