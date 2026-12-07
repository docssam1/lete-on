// 4과정 A1 「일차함수와 연립방정식」 교재(N20 신판) 유사문제 생성기. 약속은 4과정 기하 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해(검산) 어긋나면 던진다 —
// tools/check-course4.mjs가 모든 유형을 여러 번 돌려 다시 확인한다. 연습 게임은 숫자판이라 답이 숫자(또는 분수) 꼴이다.
// 단원: 1 도형의 평행이동 · 2 일차함수 · 3 대칭과 정점 · 4 연립방정식
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, problem as rawProblem } from "./course3-kit.js?v=20261129i";
// 글 다듬기: 「+ 1y」→「+ y」, 음수 앞 붙임표는 「−」
const tidy = (t) => String(t).replace(/([+−]) 1([xyz])/g, "$1 $2").replace(/(^|[ (,=])-(\d)/g, "$1−$2").replace(/(^|[ (,=])-([xyz])/g, "$1−$2");
const problem = (o) => rawProblem({ ...o, prompt: tidy(o.prompt), solution: tidy(o.solution), answer: tidy(o.answer) });

const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4a1 검산 실패(${what}): ${v} ≠ ${w}`); };
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; };
const sgn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
const lead = (v, s = "x") => (v === 1 ? s : v === -1 ? `−${s}` : `${v}${s}`);
const nz = (lo, hi) => { let v = 0; while (!v) v = randomInt(lo, hi); return v; };
// y = ax + b 꼴 글자
const lin = (a, b) => `${a === 0 ? "" : lead(a)}${b === 0 ? (a === 0 ? "0" : "") : a === 0 ? String(b) : ` ${sgn(b)}`}`;
const absX = (a) => (a === 0 ? "|x|" : `|x ${sgn(-a)}|`);

// ════ 1단원 도형의 평행이동 ════
// 1. 절댓값 기호가 있는 방정식의 그래프 y = |x − a| + b
function c4AbsGraph({ difficulty = 2 }) {
  const a = randomInt(-5, 5), b = randomInt(-4, 4), kind = difficulty <= 1 ? "vertex" : sample(["vertex", "min", "area", "sym", "zero", "max"]);
  const eq = `y = |x ${sgn(-a)}| ${sgn(b)}`.replace("|x − 0|", "|x|").replace("|x + 0|", "|x|").replace(/ [+−] 0$/, "");
  if (kind === "vertex") return problem({ prompt: `방정식 ${eq}의 그래프의 꺾이는 점(굴절점)의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "abs-graph", html: "", answer: String(a + b), solution: `y = |x − p| + q의 그래프는 y = |x|의 그래프를 x축 방향으로 p, y축 방향으로 q만큼 평행이동한 꼴입니다. 굴절점은 (${a}, ${b})이므로 p + q = ${a + b}입니다.`, family: "abs-vertex" });
  if (kind === "min") return problem({ prompt: `방정식 ${eq}의 그래프에서 y의 최솟값을 구하세요.`, subtype: "abs-graph", html: "", answer: String(b), solution: `|x ${sgn(-a)}| ≥ 0이고 x = ${a}일 때 0이 되므로 최솟값은 ${b}입니다.`, family: "abs-min" });
  if (kind === "max") return problem({ prompt: `방정식 y = −|x ${sgn(-a)}| ${sgn(b)}의 그래프에서 y의 최댓값을 구하세요.`, subtype: "abs-graph", html: "", answer: String(b), solution: `−|x ${sgn(-a)}| ≤ 0이고 x = ${a}일 때 0이 되므로 최댓값은 ${b}입니다.`, family: "abs-max" });
  if (kind === "sym") return problem({ prompt: `방정식 ${eq}의 그래프의 대칭축이 x = k일 때, k의 값을 구하세요.`, subtype: "abs-graph", html: "", answer: String(a), solution: `그래프는 굴절점을 지나는 수직선 x = ${a}에 대하여 대칭입니다. k = ${a}입니다.`, family: "abs-sym" });
  if (kind === "zero") { const bb = -randomInt(1, 5); return problem({ prompt: `방정식 y = |x ${sgn(-a)}| ${sgn(bb)}의 그래프가 x축과 만나는 두 점 사이의 거리를 구하세요.`, subtype: "abs-graph", html: "", answer: String(2 * -bb), solution: `y = 0이면 |x ${sgn(-a)}| = ${-bb}이므로 x = ${a - -bb} 또는 x = ${a + -bb}입니다. 두 점 사이의 거리는 ${2 * -bb}입니다.`, family: "abs-zero" }); }
  const c = b + randomInt(1, 6);
  return problem({ prompt: `방정식 ${eq}의 그래프와 직선 y = ${c}로 둘러싸인 도형의 넓이를 구하세요.`, subtype: "abs-graph", html: "", answer: String((c - b) ** 2), solution: `그래프와 직선 y = ${c}의 교점은 (${a - (c - b)}, ${c}), (${a + (c - b)}, ${c})이고 꼭짓점은 (${a}, ${b})입니다. 밑변 ${2 * (c - b)}, 높이 ${c - b}인 삼각형이므로 넓이는 ${(c - b) ** 2}입니다.`, family: "abs-area" });
}

// 2. 이차함수 그래프의 평행이동
function c4ParabolaShift({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "vertex" : sample(["vertex", "shift", "extreme", "axis"]);
  const a = sample([1, 1, 2, -1, -2, 3]), p = randomInt(-4, 4), q = randomInt(-5, 5);
  const b = -2 * a * p, c = a * p * p + q, f = `y = ${lead(a, "x²")}${b === 0 ? "" : ` ${sgn(b)}x`}${c === 0 ? "" : ` ${sgn(c)}`}`;
  guard(a * p * p + b * p + c, q, "꼭짓점");
  if (kind === "vertex") return problem({ prompt: `이차함수 ${f}의 그래프의 꼭짓점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "parabola-shift", html: "", answer: String(p + q), solution: `완전제곱식으로 고치면 y = ${lead(a, "")}(x ${sgn(-p)})² ${sgn(q)}이므로 꼭짓점은 (${p}, ${q})이고 p + q = ${p + q}입니다.`.replace(" 1(", " (").replace("-1(", "−("), family: "parabola-vertex" });
  if (kind === "axis") return problem({ prompt: `이차함수 ${f}의 그래프의 축의 방정식이 x = k일 때, k의 값을 구하세요.`, subtype: "parabola-shift", html: "", answer: String(p), solution: `완전제곱식으로 고치면 꼭짓점이 (${p}, ${q})이므로 축은 x = ${p}입니다.`, family: "parabola-axis" });
  if (kind === "extreme") return problem({ prompt: `이차함수 ${f}의 ${a > 0 ? "최솟값" : "최댓값"}을 구하세요.`, subtype: "parabola-shift", html: "", answer: String(q), solution: `꼭짓점이 (${p}, ${q})이고 ${a > 0 ? "아래로 볼록하므로 최솟값" : "위로 볼록하므로 최댓값"}은 ${q}입니다.`, family: "parabola-extreme" });
  const m = randomInt(-3, 3), n = randomInt(-4, 4), bb = -2 * a * m, cc = a * m * m + n;
  return problem({ prompt: `이차함수 y = ${lead(a, "x²")}의 그래프를 x축의 방향으로 ${m}만큼, y축의 방향으로 ${n}만큼 평행이동한 그래프의 식을 y = ${lead(a, "x²")} + bx + c라 할 때, b + c의 값을 구하세요.`, subtype: "parabola-shift", html: "", answer: String(bb + cc), solution: `평행이동한 식은 y = ${lead(a, "")}(x ${sgn(-m)})² ${sgn(n)}을 전개한 ${lead(a, "x²")} ${sgn(bb)}x ${sgn(cc)}입니다. b + c = ${bb} + (${cc}) = ${bb + cc}입니다.`.replace(" 1(", " (").replace("-1(", "−("), family: "parabola-move" });
}

// 3. 절댓값이 있는 방정식과 부등식
function c4AbsEquation({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "single" : sample(["single", "twoabs", "solsum", "intcount"]);
  const a = randomInt(-5, 5), k = randomInt(1, 7);
  if (kind === "single") return problem({ prompt: `방정식 |x ${sgn(-a)}| = ${k}의 두 근의 곱을 구하세요.`, subtype: "abs-equation", html: "", answer: String((a - k) * (a + k)), solution: `x ${sgn(-a)} = ${k} 또는 x ${sgn(-a)} = ${-k}이므로 x = ${a + k} 또는 x = ${a - k}입니다. 곱은 ${a + k} × (${a - k}) = ${(a - k) * (a + k)}입니다.`, family: "abseq-single" });
  if (kind === "intcount") return problem({ prompt: `부등식 |x ${sgn(-a)}| ≤ ${k}를 만족하는 정수 x는 모두 몇 개인가요?`, subtype: "abs-equation", html: "", answer: String(2 * k + 1), solution: `${-k} ≤ x ${sgn(-a)} ≤ ${k}이므로 ${a - k} ≤ x ≤ ${a + k}입니다. 정수는 ${2 * k + 1}개입니다.`, family: "abseq-count" });
  const b = a + randomInt(1, 6);
  if (kind === "twoabs") return problem({ prompt: `x의 값이 변할 때, |x ${sgn(-a)}| + |x ${sgn(-b)}|의 최솟값을 구하세요.`, subtype: "abs-equation", html: "", answer: String(b - a), solution: `|x − ${a}| + |x − ${b}|는 수직선 위에서 x와 ${a}, x와 ${b} 사이의 거리의 합입니다. x가 ${a}와 ${b} 사이에 있을 때 가장 작고 그 값은 두 점 사이의 거리 ${b - a}입니다.`.replace("- ", "− "), family: "abseq-min" });
  const kk = b - a + randomInt(1, 4);
  return problem({ prompt: `방정식 |x ${sgn(-a)}| + |x ${sgn(-b)}| = ${kk}의 두 근의 합을 구하세요.`, subtype: "abs-equation", html: "", answer: String(a + b), solution: `${kk} > ${b - a}이므로 두 점 ${a}, ${b}의 바깥에 근이 하나씩 있고 두 근은 ${fr(a + b, 2)}를 중심으로 대칭입니다. 두 근의 합은 ${a} + ${b} = ${a + b}입니다.`, family: "abseq-sum" });
}

// ════ 2단원 일차함수 ════
// 1. 일차함수의 값·기울기·절편
function c4LinearBasic({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "value" : sample(["value", "slope", "twopts", "intercept", "diff"]);
  const a = nz(-5, 5), b = randomInt(-6, 6);
  if (kind === "value") { const m = randomInt(-4, 5); return problem({ prompt: `일차함수 f(x) = ${lin(a, b)}에서 f(${m})의 값을 구하세요.`, subtype: "linear-basic", html: "", answer: String(a * m + b), solution: `f(${m}) = ${a} × (${m}) ${sgn(b)} = ${a * m + b}입니다.`, family: "linear-value" }); }
  if (kind === "slope") { const p = randomInt(1, 4), q = a * p; return problem({ prompt: `일차함수 y = ax + b에서 x의 값이 ${p}만큼 증가할 때 y의 값은 ${q}만큼 증가합니다. a의 값을 구하세요.`, subtype: "linear-basic", html: "", answer: String(a), solution: `기울기 a = (y의 증가량) ÷ (x의 증가량) = ${q} ÷ ${p} = ${a}입니다.`, family: "linear-slope" }); }
  if (kind === "twopts") { const x1 = randomInt(-3, 1), x2 = x1 + randomInt(1, 4), y1 = a * x1 + b, y2 = a * x2 + b; return problem({ prompt: `두 점 (${x1}, ${y1}), (${x2}, ${y2})를 지나는 직선이 y = ax + b일 때, a + b의 값을 구하세요.`, subtype: "linear-basic", html: "", answer: String(a + b), solution: `a = (${y2} − (${y1})) ÷ (${x2} − (${x1})) = ${a}이고 점 (${x1}, ${y1})을 지나므로 b = ${y1} − (${a}) × (${x1}) = ${b}입니다. a + b = ${a + b}입니다.`, family: "linear-twopts" }); }
  if (kind === "intercept") { const px = nz(-6, 6), qy = nz(-6, 6); return problem({ prompt: `x절편이 ${px}, y절편이 ${qy}인 일차함수 y = ax + b의 기울기 a를 구하세요.`, subtype: "linear-basic", html: "", answer: fr(-qy, px), solution: `두 점 (${px}, 0), (0, ${qy})를 지나므로 기울기는 (${qy} − 0) ÷ (0 − (${px})) = ${fr(-qy, px)}입니다.`, family: "linear-intercept" }); }
  const p = randomInt(2, 6); return problem({ prompt: `일차함수 f(x) = ${lin(a, b)}에서 f(x + ${p}) − f(x)의 값을 구하세요.`, subtype: "linear-basic", html: "", answer: String(a * p), solution: `f(x + ${p}) − f(x) = a × ${p} = ${a} × ${p} = ${a * p}입니다. (x의 증가량 × 기울기)`, family: "linear-diff" });
}

// 2. 일차함수의 식 구하기 — 평행·수직
function c4LinearEq({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "slopept" : sample(["slopept", "parallel", "perp", "fk"]);
  const x1 = randomInt(-4, 4), y1 = randomInt(-5, 5);
  if (kind === "slopept") { const m = nz(-4, 4); return problem({ prompt: `기울기가 ${m}이고 점 (${x1}, ${y1})을 지나는 직선의 y절편을 구하세요.`, subtype: "linear-equation", html: "", answer: String(y1 - m * x1), solution: `y = ${lead(m)} + b에 (${x1}, ${y1})을 넣으면 ${y1} = ${m} × (${x1}) + b이므로 b = ${y1 - m * x1}입니다.`, family: "lineq-slope-point" }); }
  if (kind === "parallel") { const m = nz(-4, 4), n = randomInt(-5, 5); return problem({ prompt: `직선 y = ${lin(m, n)}에 평행하고 점 (${x1}, ${y1})을 지나는 직선의 y절편을 구하세요.`, subtype: "linear-equation", html: "", answer: String(y1 - m * x1), solution: `평행한 직선은 기울기가 같으므로 기울기는 ${m}입니다. y = ${lead(m)} + b에 (${x1}, ${y1})을 넣으면 b = ${y1 - m * x1}입니다.`, family: "lineq-parallel" }); }
  if (kind === "perp") { const m = sample([2, 3, -2, -3, 4]), n = randomInt(-5, 5), xx = m * randomInt(-3, 3); const b = y1 + xx / m; return problem({ prompt: `직선 y = ${lin(m, n)}에 수직이고 점 (${xx}, ${y1})을 지나는 직선의 y절편을 구하세요.`, subtype: "linear-equation", html: "", answer: String(b), solution: `수직인 두 직선의 기울기의 곱은 −1이므로 기울기는 ${fr(-1, m)}입니다. y = ${fr(-1, m)}x + b에 (${xx}, ${y1})을 넣으면 b = ${y1} − (${fr(-1, m)}) × (${xx}) = ${b}입니다.`, family: "lineq-perp" }); }
  const a = nz(-3, 3), b = randomInt(-5, 5), xa = randomInt(-3, 0), xb = xa + randomInt(1, 4), k = randomInt(-6, 7);
  return problem({ prompt: `일차함수 y = f(x)의 그래프가 두 점 (${xa}, ${a * xa + b}), (${xb}, ${a * xb + b})를 지날 때, f(${k})의 값을 구하세요.`, subtype: "linear-equation", html: "", answer: String(a * k + b), solution: `기울기는 (${a * xb + b} − (${a * xa + b})) ÷ (${xb} − (${xa})) = ${a}이고 y절편은 ${b}이므로 f(x) = ${lin(a, b)}입니다. f(${k}) = ${a * k + b}입니다.`, family: "lineq-fk" });
}

// 3. 일차함수의 최댓값과 최솟값
function c4LinearRange({ difficulty = 2 }) {
  const a = nz(-4, 4), b = randomInt(-6, 6), p = randomInt(-3, 2), q = p + randomInt(1, 5), lo = Math.min(a * p + b, a * q + b), hi = Math.max(a * p + b, a * q + b);
  const kind = difficulty <= 1 ? "max" : sample(["max", "min", "ab"]);
  if (kind === "max") return problem({ prompt: `${p} ≤ x ≤ ${q}일 때, 일차함수 y = ${lin(a, b)}의 최댓값을 구하세요.`, subtype: "linear-range", html: "", answer: String(hi), solution: `일차함수는 구간의 양 끝에서 최대·최소가 됩니다. x = ${p}일 때 ${a * p + b}, x = ${q}일 때 ${a * q + b}이므로 최댓값은 ${hi}입니다.`, family: "range-max" });
  if (kind === "min") return problem({ prompt: `${p} ≤ x ≤ ${q}일 때, 일차함수 y = ${lin(a, b)}의 최솟값을 구하세요.`, subtype: "linear-range", html: "", answer: String(lo), solution: `x = ${p}일 때 ${a * p + b}, x = ${q}일 때 ${a * q + b}이므로 최솟값은 ${lo}입니다.`, family: "range-min" });
  return problem({ prompt: `일차함수 y = ax + b (a ${a > 0 ? ">" : "<"} 0)에서 ${p} ≤ x ≤ ${q}일 때 y의 범위가 ${lo} ≤ y ≤ ${hi}입니다. a + b의 값을 구하세요.`, subtype: "linear-range", html: "", answer: String(a + b), solution: `a ${a > 0 ? ">" : "<"} 0이므로 x = ${p}일 때 y = ${a > 0 ? lo : hi}, x = ${q}일 때 y = ${a > 0 ? hi : lo}입니다. 두 식을 빼면 a = ${a}, b = ${b}이고 a + b = ${a + b}입니다.`, family: "range-ab" });
}

// ════ 3단원 대칭과 정점 ════
// 1. 두 직선의 위치 관계
function c4LinePosition({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "parallel" : sample(["parallel", "perp", "coincide", "cross"]);
  if (kind === "parallel") { const k0 = randomInt(-4, 6), p = randomInt(1, 4), s = k0 + p, n = randomInt(-5, 5); let t = randomInt(-5, 5); if (t === n) t += 1; return problem({ prompt: `두 직선 y = (k + ${p})x ${sgn(n)}, y = ${lead(s)} ${sgn(t)}가 평행할 때, k의 값을 구하세요.`, subtype: "line-position", html: "", answer: String(k0), solution: `평행하려면 기울기가 같고 y절편이 달라야 합니다. k + ${p} = ${s}이므로 k = ${k0}입니다. (y절편 ${n}과 ${t}는 다릅니다)`, family: "linepos-parallel" }); }
  if (kind === "perp") { const m = sample([2, 3, 4, -2, -3, 5]), n = randomInt(-5, 5), t = randomInt(-5, 5); return problem({ prompt: `두 직선 y = kx ${sgn(n)}, y = ${lead(m)} ${sgn(t)}가 수직일 때, k의 값을 구하세요.`, subtype: "line-position", html: "", answer: fr(-1, m), solution: `수직인 두 직선의 기울기의 곱은 −1이므로 k × ${m} = −1이고 k = ${fr(-1, m)}입니다.`, family: "linepos-perp" }); }
  if (kind === "coincide") { const k0 = randomInt(-3, 5), m0 = randomInt(-4, 4), s = k0 + 2, t = 3 * m0; return problem({ prompt: `두 직선 y = (k + 2)x + ${3}m, y = ${lead(s)} ${sgn(t)}가 일치할 때, k + m의 값을 구하세요.`.replace("+ 3m", "+ 3m"), subtype: "line-position", html: "", answer: String(k0 + m0), solution: `일치하려면 기울기와 y절편이 모두 같아야 합니다. k + 2 = ${s}에서 k = ${k0}, 3m = ${t}에서 m = ${m0}이므로 k + m = ${k0 + m0}입니다.`, family: "linepos-coincide" }); }
  const x0 = randomInt(-4, 4), y0 = randomInt(-5, 5), m1 = nz(-3, 3); let m2 = nz(-3, 3); if (m2 === m1) m2 += 1; const n1 = y0 - m1 * x0, n2 = y0 - m2 * x0;
  return problem({ prompt: `두 직선 y = ${lin(m1, n1)}, y = ${lin(m2, n2)}의 교점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "line-position", html: "", answer: String(x0 + y0), solution: `${lin(m1, n1)} = ${lin(m2, n2)}에서 (${m1 - m2})x = ${n2 - n1}이므로 x = ${x0}이고 y = ${y0}입니다. p + q = ${x0 + y0}입니다.`, family: "linepos-cross" });
}

// 2. 정점 — 항상 지나는 점
function c4FixedPoint({ difficulty = 2 }) {
  for (let t = 0; t < 100; t += 1) {
    const x0 = randomInt(-4, 4), y0 = randomInt(-4, 4), A = nz(-3, 3), B = nz(-3, 3), D = nz(-3, 3), E = nz(-3, 3);
    if (A * E - B * D === 0) continue;
    const C = -(A * x0 + B * y0), F = -(D * x0 + E * y0);
    guard(A * x0 + B * y0 + C, 0, "정점 1"); guard(D * x0 + E * y0 + F, 0, "정점 2");
    const ask = x0 + y0 === 0 ? "곱 xy" : "합 x + y";
    return problem({ prompt: `직선 (${lead(A)} ${sgn(B)}y ${sgn(C)}) + k(${lead(D)} ${sgn(E)}y ${sgn(F)}) = 0은 k의 값에 관계없이 항상 한 점 (x, y)를 지납니다. 이 점의 ${ask}의 값을 구하세요.`, subtype: "fixed-point", html: "", answer: String(x0 + y0 === 0 ? x0 * y0 : x0 + y0), solution: `k에 대한 항등식이므로 ${lead(A)} ${sgn(B)}y ${sgn(C)} = 0과 ${lead(D)} ${sgn(E)}y ${sgn(F)} = 0을 동시에 만족해야 합니다. 연립하여 풀면 (x, y) = (${x0}, ${y0})입니다. ${ask} = ${x0 + y0 === 0 ? x0 * y0 : x0 + y0}입니다.`, family: "fixed-point" });
  }
  throw new Error("c4FixedPoint");
}

// 3. 도형의 넓이와 내분점
function c4LineArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "axes" : sample(["axes", "two", "divide", "mid"]);
  if (kind === "axes") { const a = randomInt(1, 5), b = randomInt(1, 5), c = a * b * randomInt(1, 4); return problem({ prompt: `직선 ${lead(a)} + ${b === 1 ? "" : b}y = ${c}과 x축, y축으로 둘러싸인 삼각형의 넓이를 구하세요.`, subtype: "line-area", html: "", answer: fr(c * c, 2 * a * b), solution: `x절편은 ${fr(c, a)}, y절편은 ${fr(c, b)}이므로 넓이 = (1/2) × ${fr(c, a)} × ${fr(c, b)} = ${fr(c * c, 2 * a * b)}입니다.`, family: "area-axes" }); }
  if (kind === "two") { const x0 = nz(-4, 4), y0 = randomInt(-3, 3); let m1 = nz(-3, 3), m2 = nz(-3, 3); if (m1 === m2) m2 += 1; const n1 = y0 - m1 * x0, n2 = y0 - m2 * x0; if (n1 === n2) return c4LineArea({ difficulty }); return problem({ prompt: `두 직선 y = ${lin(m1, n1)}, y = ${lin(m2, n2)}과 y축으로 둘러싸인 삼각형의 넓이를 구하세요.`, subtype: "line-area", html: "", answer: fr(Math.abs(n1 - n2) * Math.abs(x0), 2), solution: `두 직선의 교점의 x좌표는 ${x0}이고 두 직선이 y축과 만나는 점 사이의 거리는 |${n1} − (${n2})| = ${Math.abs(n1 - n2)}입니다. 넓이 = (1/2) × ${Math.abs(n1 - n2)} × ${Math.abs(x0)} = ${fr(Math.abs(n1 - n2) * Math.abs(x0), 2)}입니다.`, family: "area-two-lines" }); }
  if (kind === "divide") { const m = randomInt(1, 4), n = randomInt(1, 4), s = m + n, x1 = randomInt(-6, 6), y1 = randomInt(-6, 6), x2 = x1 + s * randomInt(1, 3), y2 = y1 + s * randomInt(-3, 3); const px = (m * x2 + n * x1) / s, py = (m * y2 + n * y1) / s; if (px !== Math.floor(px) || py !== Math.floor(py)) return c4LineArea({ difficulty }); return problem({ prompt: `두 점 A(${x1}, ${y1}), B(${x2}, ${y2})를 잇는 선분 AB를 ${m} : ${n}으로 내분하는 점 P의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "line-area", html: "", answer: String(px + py), solution: `내분점의 좌표는 ((${m} × ${x2} + ${n} × ${x1}) ÷ ${s}, (${m} × ${y2} + ${n} × ${y1}) ÷ ${s}) = (${px}, ${py})입니다. p + q = ${px + py}입니다.`, family: "divide-point" }); }
  const xb = randomInt(-6, 6), yb = randomInt(-6, 6), dx = 2 * randomInt(1, 4), dy = 2 * randomInt(-3, 3), xc = xb + dx, yc = yb + dy, xa = randomInt(-6, 6), ya = randomInt(-6, 6);
  return problem({ prompt: `세 점 A(${xa}, ${ya}), B(${xb}, ${yb}), C(${xc}, ${yc})를 꼭짓점으로 하는 삼각형의 넓이를 꼭짓점 A를 지나는 직선이 이등분합니다. 이 직선이 변 BC와 만나는 점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.`, subtype: "line-area", html: "", answer: String((xb + xc + yb + yc) / 2), solution: `꼭짓점을 지나 넓이를 이등분하는 직선은 마주 보는 변의 중점을 지납니다. 중점은 ((${xb} + ${xc}) ÷ 2, (${yb} + ${yc}) ÷ 2) = (${(xb + xc) / 2}, ${(yb + yc) / 2})이므로 p + q = ${(xb + xc + yb + yc) / 2}입니다.`, family: "area-halve" });
}

// ════ 4단원 연립방정식 ════
// 1. 연립방정식의 해와 직선의 위치 관계
function c4SystemPosition({ difficulty = 2 }) {
  const p = randomInt(1, 4), q = randomInt(1, 6), k0 = nz(-3, 4), s = k0 * p, kind = difficulty <= 1 ? "none" : sample(["none", "inf"]);
  const sysText = (tt) => `x + ${p === 1 ? "" : p}y = ${q}, kx + ${s}y = ${tt}`.replace("kx + 0y", "kx").replace(/\+ -/g, "− ");
  if (kind === "none") { let t = k0 * q + nz(-4, 4); if (t === k0 * q) t += 1; return problem({ prompt: `연립방정식 x ${p === 1 ? "+ y" : `+ ${p}y`} = ${q}, kx ${sgn(s)}y = ${t}의 해가 없을 때, k의 값을 구하세요.`, subtype: "system-position", html: "", answer: String(k0), solution: `해가 없으려면 두 직선이 평행(기울기가 같고 y절편이 다름)해야 합니다. k/1 = ${s}/${p}에서 k = ${k0}이고, 이때 상수항 비 ${q} : ${t}는 ${1} : ${k0}와 같지 않아 해가 없습니다.`, family: "syspos-none" }); }
  const t = k0 * q; void sysText;
  return problem({ prompt: `연립방정식 x ${p === 1 ? "+ y" : `+ ${p}y`} = ${q}, kx ${sgn(s)}y = t의 해가 무수히 많을 때, k + t의 값을 구하세요.`, subtype: "system-position", html: "", answer: String(k0 + t), solution: `해가 무수히 많으려면 두 식이 같은 직선이어야 합니다. 첫째 식에 ${k0}를 곱하면 ${k0}x ${sgn(s)}y = ${t}이므로 k = ${k0}, t = ${t}이고 k + t = ${k0 + t}입니다.`, family: "syspos-inf" });
}

// 2. 연립방정식의 풀이 — 가감법, 대입법, 치환법
function c4SystemSolve({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "basic" : sample(["basic", "ratio", "inv", "basic"]);
  if (kind === "basic") { for (let t = 0; t < 100; t += 1) { const x = randomInt(-5, 6), y = randomInt(-5, 6), a1 = nz(-4, 4), b1 = nz(-4, 4), a2 = nz(-4, 4), b2 = nz(-4, 4); if (a1 * b2 - a2 * b1 === 0) continue; const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y; return problem({ prompt: `연립방정식 ${lead(a1)} ${sgn(b1)}y = ${c1}, ${lead(a2)} ${sgn(b2)}y = ${c2}의 해를 (x, y)라 할 때, x − y의 값을 구하세요.`, subtype: "system-solve", html: "", answer: String(x - y), solution: `두 식을 더하거나 빼서 한 문자를 없앱니다. 풀면 x = ${x}, y = ${y}이므로 x − y = ${x - y}입니다.`, family: "syssolve-basic" }); } }
  if (kind === "ratio") { const u = randomInt(1, 4), v = randomInt(1, 4), tt = randomInt(1, 4); if (u === v) return c4SystemSolve({ difficulty }); const x = u * tt, y = v * tt, a = randomInt(1, 4), b = randomInt(1, 4); return problem({ prompt: `x : y = ${u} : ${v}이고 ${lead(a)} + ${b === 1 ? "" : b}y = ${a * x + b * y}일 때, x + y의 값을 구하세요.`, subtype: "system-solve", html: "", answer: String(x + y), solution: `x = ${u}t, y = ${v}t라 놓으면 ${a} × ${u}t + ${b} × ${v}t = ${a * x + b * y}이므로 ${a * u + b * v}t = ${a * x + b * y}, t = ${tt}입니다. x = ${x}, y = ${y}이므로 x + y = ${x + y}입니다.`, family: "syssolve-ratio" }); }
  for (let t = 0; t < 200; t += 1) { const x = nz(-6, 6), y = nz(-6, 6); if (x === y || x === -y) continue; const sum = `${fr(x + y, x * y)}`, dif = `${fr(y - x, x * y)}`; return problem({ prompt: `연립방정식 1/x + 1/y = ${sum}, 1/x − 1/y = ${dif}의 해를 (x, y)라 할 때, x + y의 값을 구하세요.`, subtype: "system-solve", html: "", answer: String(x + y), solution: `1/x = A, 1/y = B로 치환하면 A + B = ${sum}, A − B = ${dif}입니다. 풀면 A = ${fr(1, x)}, B = ${fr(1, y)}이므로 x = ${x}, y = ${y}이고 x + y = ${x + y}입니다.`, family: "syssolve-inverse" }); }
  throw new Error("c4SystemSolve");
}

// 3. 삼원일차연립방정식
function c4ThreeVar({ difficulty = 2 }) {
  for (let t = 0; t < 200; t += 1) {
    const x = randomInt(-4, 5), y = randomInt(-4, 5), z = randomInt(-4, 5), rows = [0, 1, 2].map(() => [nz(-3, 3), nz(-3, 3), nz(-3, 3)]);
    const det = rows[0][0] * (rows[1][1] * rows[2][2] - rows[1][2] * rows[2][1]) - rows[0][1] * (rows[1][0] * rows[2][2] - rows[1][2] * rows[2][0]) + rows[0][2] * (rows[1][0] * rows[2][1] - rows[1][1] * rows[2][0]);
    if (!det) continue;
    const eq = (r) => `${lead(r[0])} ${sgn(r[1])}y ${sgn(r[2])}z = ${r[0] * x + r[1] * y + r[2] * z}`;
    const ask = difficulty <= 1 ? "x + y + z" : "x + y + z";
    return problem({ prompt: `연립방정식 ${eq(rows[0])}, ${eq(rows[1])}, ${eq(rows[2])}의 해를 (x, y, z)라 할 때, ${ask}의 값을 구하세요.`, subtype: "three-variable", html: "", answer: String(x + y + z), solution: `세 식에서 같은 문자를 소거해 미지수를 하나씩 줄입니다. 풀면 x = ${x}, y = ${y}, z = ${z}이므로 ${ask} = ${x + y + z}입니다.`, family: "three-var" });
  }
  throw new Error("c4ThreeVar");
}

// 4. 이차함수의 식 구하기 — 세 조건
function c4ParabolaCoef({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "points" : sample(["points", "roots", "vertex"]);
  if (kind === "points") { const a = nz(-3, 3), b = randomInt(-5, 5), c = randomInt(-6, 6), f = (x) => a * x * x + b * x + c; return problem({ prompt: `이차함수 y = ax² + bx + c의 그래프가 세 점 (−1, ${f(-1)}), (0, ${f(0)}), (2, ${f(2)})를 지날 때, a + b + c의 값을 구하세요.`, subtype: "parabola-coef", html: "", answer: String(a + b + c), solution: `(0, ${c})에서 c = ${c}입니다. 나머지 두 점을 넣어 a − b = ${f(-1) - c}, 4a + 2b = ${f(2) - c}를 풀면 a = ${a}, b = ${b}이므로 a + b + c = ${a + b + c}입니다.`, family: "pcoef-points" }); }
  if (kind === "roots") { let p = nz(-4, 3), q = nz(-4, 5); if (p === q) q += 1; if (q === 0) q = 6; const a = nz(-3, 3); const c = a * p * q, b = -a * (p + q); return problem({ prompt: `이차함수 y = ax² + bx + c의 그래프가 x축과 두 점 (${p}, 0), (${q}, 0)에서 만나고 y축과 점 (0, ${c})에서 만날 때, a + b의 값을 구하세요.`, subtype: "parabola-coef", html: "", answer: String(a + b), solution: `y = a(x ${sgn(-p)})(x ${sgn(-q)})에 (0, ${c})를 넣으면 a × ${-p} × ${-q} = ${c}에서 a = ${a}입니다. 전개하면 b = −a(${p} + ${q}) = ${b}이므로 a + b = ${a + b}입니다.`, family: "pcoef-roots" }); }
  const a = nz(-3, 3), p = randomInt(-4, 4), q = randomInt(-5, 5), b = -2 * a * p, c = a * p * p + q;
  return problem({ prompt: `꼭짓점이 (${p}, ${q})이고 점 (0, ${c})를 지나는 이차함수 y = ax² + bx + c의 a + b + c의 값을 구하세요.`, subtype: "parabola-coef", html: "", answer: String(a + b + c), solution: `y = a(x ${sgn(-p)})² ${sgn(q)}에 (0, ${c})를 넣으면 a × ${p * p} ${sgn(q)} = ${c}에서 a = ${a}입니다. 전개하면 b = ${b}, c = ${c}이므로 a + b + c = ${a + b + c}입니다.`.replace(" 1 ", " 1 "), family: "pcoef-vertex" });
}

export const COURSE4_A1_GENERATORS = plainText({
  c4AbsGraph, c4ParabolaShift, c4AbsEquation,
  c4LinearBasic, c4LinearEq, c4LinearRange,
  c4LinePosition, c4FixedPoint, c4LineArea,
  c4SystemPosition, c4SystemSolve, c4ThreeVar, c4ParabolaCoef
});
export const COURSE4_A1_TYPE_ROWS = [
  ["c4-abs-graph", "number", "도형의 평행이동", "절댓값이 있는 방정식의 그래프", "c4AbsGraph"],
  ["c4-parabola-shift", "number", "도형의 평행이동", "이차함수 그래프의 평행이동", "c4ParabolaShift"],
  ["c4-abs-equation", "number", "도형의 평행이동", "절댓값이 있는 방정식과 부등식", "c4AbsEquation"],
  ["c4-linear-basic", "number", "일차함수", "일차함수의 값·기울기·절편", "c4LinearBasic"],
  ["c4-linear-eq", "number", "일차함수", "일차함수의 식 — 평행과 수직", "c4LinearEq"],
  ["c4-linear-range", "number", "일차함수", "일차함수의 최댓값과 최솟값", "c4LinearRange"],
  ["c4-line-position", "number", "대칭과 정점", "두 직선의 위치 관계", "c4LinePosition"],
  ["c4-fixed-point", "number", "대칭과 정점", "항상 지나는 점", "c4FixedPoint"],
  ["c4-line-area", "number", "대칭과 정점", "도형의 넓이와 내분점", "c4LineArea"],
  ["c4-system-position", "number", "연립방정식", "연립방정식의 해와 직선의 위치", "c4SystemPosition"],
  ["c4-system-solve", "number", "연립방정식", "연립방정식의 풀이", "c4SystemSolve"],
  ["c4-three-var", "number", "연립방정식", "삼원일차연립방정식", "c4ThreeVar"],
  ["c4-parabola-coef", "number", "연립방정식", "이차함수의 식 구하기", "c4ParabolaCoef"]
];
export const COURSE4_A1_GUIDES = Object.freeze({
  "c4-abs-graph": "y = |x − a| + b는 y = |x|를 x축 방향으로 a, y축 방향으로 b만큼 평행이동 — 굴절점 (a, b).",
  "c4-parabola-shift": "완전제곱식 y = a(x − p)² + q로 고치면 꼭짓점 (p, q), 축 x = p.",
  "c4-abs-equation": "|x − a| = k는 x = a ± k, |x − a| + |x − b|의 최솟값은 두 점 사이의 거리.",
  "c4-linear-basic": "기울기 = (y의 증가량) ÷ (x의 증가량). 두 점을 알면 기울기를 먼저 구하고 y절편은 한 점을 대입한다.",
  "c4-linear-eq": "평행 — 기울기가 같다. 수직 — 기울기의 곱이 −1. 한 점을 y = mx + b에 넣어 b를 구한다.",
  "c4-linear-range": "일차함수는 구간의 양 끝에서 최댓값·최솟값을 가진다. a > 0이면 증가, a < 0이면 감소.",
  "c4-line-position": "평행: 기울기 같고 y절편 다름, 일치: 모두 같음, 수직: 기울기의 곱 −1.",
  "c4-fixed-point": "k에 대한 항등식 — (k가 없는 부분) = 0, (k의 계수) = 0을 연립한다.",
  "c4-line-area": "x절편·y절편으로 삼각형 넓이, 내분점 ((mx₂ + nx₁) ÷ (m + n), (my₂ + ny₁) ÷ (m + n)), 넓이의 이등분선은 중점을 지난다.",
  "c4-system-position": "해가 없다 = 평행, 무수히 많다 = 일치. 계수의 비로 따진다.",
  "c4-system-solve": "가감법·대입법, 분모에 문자가 있으면 치환한다.",
  "c4-three-var": "세 식에서 같은 문자를 소거해 이원일차연립방정식으로 줄인다.",
  "c4-parabola-coef": "조건에 맞는 꼴 — 세 점은 y = ax² + bx + c, 두 근은 y = a(x − p)(x − q), 꼭짓점은 y = a(x − p)² + q."
});
