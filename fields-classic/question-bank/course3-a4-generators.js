// 3과정 A4 「하노이탑과 직선의 방정식」 교재(N20 신판) 유사문제 생성기. 약속은 A1~A3 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다. 대수 문제는 글로만 낸다. 셈은 분수(Q)로 정확히 하고,
// 답은 tools/check-course3-a4.mjs가 다른 길(하나씩 늘어놓기·대입·하나씩 찾기)로 다시 센다.
// 번분수·부분분수(A1)와 직선의 방정식·좌표평면(A3)은 그 유형을 이어 쓴다(source-data.js C3_A4_UNITS).
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, lcm, q, mixedText, problem as kitProblem } from "./course3-kit.js?v=20261129i";

const neg = (t) => String(t).replace(/(^|[^\w])-(\d)/g, "$1−$2");
const problem = (o) => kitProblem({ ...o, prompt: neg(o.prompt), answer: neg(o.answer), solution: neg(o.solution) });
const frText = (v) => { v = q(v); return v.n < 0 ? `−${mixedText(q(-v.n, v.d))}` : mixedText(v); };
const fr = (v) => { v = q(v); const s = v.n < 0 ? "−" : ""; const n = Math.abs(v.n); return v.d === 1 ? `${s}${n}` : `${s}${n}/${v.d}`; };
const sg = (v) => (q(v).n < 0 ? `(${fr(v)})` : fr(v));
const pt = (x, y) => `(${fr(x)}, ${fr(y)})`;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const sup = (n) => String(n).split("").map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]).join("");   // 2⁵ — mathText가 지수로 그림
const pw = (b, e) => `${b}${sup(e)}`;
// x² + px + q 글로(계수 1·0 처리)
const poly2 = (p, c, v = "x") => `${v}² ${p < 0 ? "−" : "+"} ${Math.abs(p) === 1 ? "" : Math.abs(p)}${v} ${c < 0 ? "−" : "+"} ${Math.abs(c)}`.replace(/ [+−] 0x/, "").replace(/ [+−] 0$/, "");

// ════ 1단원 하노이 탑과 수열의 합 ════
// 계단 오르기·징검다리 = 피보나치
function c3FibonacciCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "stairs" : sample(["stairs", "three", "sums", "broken", "board"]);
  const ways = (n, steps, bad = new Set()) => { const w = [1]; for (let i = 1; i <= n; i += 1) w[i] = bad.has(i) ? 0 : steps.reduce((s, k) => s + (i - k >= 0 ? w[i - k] : 0), 0); return w[n]; };
  if (kind === "stairs" || kind === "sums") {
    const n = randomInt(5, 12), w = ways(n, [1, 2]);
    return problem({
      prompt: kind === "stairs" ? `계단을 한 번에 한 칸 또는 두 칸씩 오릅니다. ${n}번째 계단까지 오르는 방법은 모두 몇 가지인가요?` : `${n}을 1과 2의 합으로 나타내는 방법은 모두 몇 가지인가요? (더하는 차례가 다르면 다른 방법으로 셉니다. 예: 1 + 2와 2 + 1)`, subtype: "sequence", html: "",
      answer: `${w}가지`, solution: `${kind === "stairs" ? `n번째 계단에는 (n − 1)번째에서 한 칸 또는 (n − 2)번째에서 두 칸 올라 옵니다` : `맨 끝에 더한 수가 1이면 남은 합은 n − 1, 2이면 n − 2입니다`}. 그래서 방법의 수는 앞의 두 수의 합 — 1, 2, 3, 5, 8, …로 이어져 ${n}번째는 ${w}가지입니다.`,
      family: `fb-${kind}`, meta: { n }
    });
  }
  if (kind === "three") {
    const n = randomInt(5, 10), w = ways(n, [1, 2, 3]);
    return problem({
      prompt: `계단을 한 번에 한 칸, 두 칸 또는 세 칸씩 오릅니다. ${n}번째 계단까지 오르는 방법은 모두 몇 가지인가요?`, subtype: "sequence", html: "",
      answer: `${w}가지`, solution: `n번째 계단에는 (n − 1), (n − 2), (n − 3)번째에서 옵니다. 그래서 방법의 수는 앞의 세 수의 합 — 1, 2, 4, 7, 13, …로 이어져 ${n}번째는 ${w}가지입니다.`,
      family: "fb-three", meta: { n }
    });
  }
  if (kind === "broken") {
    const n = randomInt(7, 12), b = randomInt(2, n - 2), w = ways(n, [1, 2], new Set([b]));
    return problem({
      prompt: `징검다리 돌이 1번부터 ${n}번까지 놓여 있습니다. 강가(0번 자리)에서 출발해 한 번에 돌 한 개 또는 두 개씩 건너뛰며 ${n}번 돌까지 가는데, ${b}번 돌은 깨져서 밟을 수 없습니다. 가는 방법은 모두 몇 가지인가요?`, subtype: "sequence", html: "",
      answer: `${w}가지`, solution: `각 돌까지 가는 방법의 수는 바로 앞 두 돌의 방법 수의 합입니다. 다만 ${b}번 돌은 0가지로 두고 이어 더하면 ${n}번 돌은 ${w}가지입니다.`,
      family: "fb-broken", meta: { n, b }
    });
  }
  const n = randomInt(6, 12), w = ways(n - 1, [1, 2]);
  return problem({
    prompt: `말판의 1번 칸에서 출발해 ${n}번 칸까지 갑니다. 주사위 대신 1 또는 2가 적힌 카드를 뽑아 그 수만큼 칸을 옮깁니다. ${n}번 칸에 꼭 맞게 도착하는 카드의 차례는 모두 몇 가지인가요?`, subtype: "sequence", html: "",
    answer: `${w}가지`, solution: `1번 칸에서 ${n}번 칸까지는 ${n - 1}칸입니다. ${n - 1}을 1과 2의 합으로 나타내는 방법의 수와 같아 1, 2, 3, 5, …로 이어 ${w}가지입니다.`,
    family: "fb-board", meta: { n }
  });
}

// 하노이 탑과 같은 비로 늘어나는 수의 합
function c3GeometricSum({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "hanoi" : sample(["hanoi", "powers", "pascal", "halves", "triple"]);
  if (kind === "hanoi") {
    const n = randomInt(4, 10), moves = 2 ** n - 1;
    return problem({
      prompt: `하노이 탑에서 원판 ${n}개를 한 기둥에서 다른 기둥으로 모두 옮기려고 합니다. 큰 원판은 작은 원판 위에 놓을 수 없고 한 번에 한 개씩 옮길 때, 적어도 몇 번 옮겨야 하나요?`, subtype: "sequence", html: "",
      answer: `${moves}번`, solution: `원판 n개를 옮기려면 위의 n − 1개를 옆으로 옮기고, 맨 아래를 한 번 옮기고, 다시 n − 1개를 그 위로 옮깁니다. 그래서 횟수는 (앞의 횟수) × 2 + 1 — 1, 3, 7, 15, …로 ${n}개면 2${sup(n)} − 1 = ${moves}번입니다.`,
      family: "gs-hanoi", meta: { n }
    });
  }
  if (kind === "powers") {
    const n = randomInt(5, 12), S = 2 ** (n + 1) - 1;
    return problem({
      prompt: `1 + 2 + 2² + 2³ + ⋯ + ${pw(2, n)}의 값을 구하세요.`, subtype: "sequence", html: "",
      answer: `${S}`, solution: `이 합을 S라 하면 2S = 2 + 2² + ⋯ + ${pw(2, n + 1)}입니다. 2S − S에서 가운데가 모두 지워져 S = ${pw(2, n + 1)} − 1 = ${S}입니다.`,
      family: "gs-powers", meta: { n }
    });
  }
  if (kind === "pascal") {
    const n = randomInt(4, 10), S = 2 ** (n + 1) - 1;
    return problem({
      prompt: `파스칼 삼각형의 0행(맨 위의 1)부터 ${n}행까지에 있는 수를 모두 더하면 얼마인가요?`, subtype: "sequence", html: "",
      answer: `${S}`, solution: `파스칼 삼각형의 각 행의 합은 1, 2, 4, 8, …로 2배씩 늘어 k행의 합은 2의 k제곱입니다. 0행부터 ${n}행까지는 1 + 2 + ⋯ + ${pw(2, n)} = ${pw(2, n + 1)} − 1 = ${S}입니다.`,
      family: "gs-pascal", meta: { n }
    });
  }
  if (kind === "halves") {
    const n = randomInt(4, 10), S = q(1).sub(q(1, 2 ** n));
    return problem({
      prompt: `넓이가 1인 정사각형을 반으로 나누어 한쪽을 색칠하고, 남은 반을 다시 반으로 나누어 한쪽을 색칠하기를 되풀이합니다. ${n}번 색칠했을 때 색칠한 부분의 넓이는 모두 얼마인가요?`, subtype: "sequence", html: "",
      answer: frText(S), solution: `색칠한 넓이는 1/2 + 1/4 + ⋯ + 1/${2 ** n}이고, 색칠하지 않고 남은 부분은 마지막 조각 1/${2 ** n}과 같습니다. 그래서 1 − 1/${2 ** n} = ${frText(S)}입니다.`,
      family: "gs-halves", meta: { n }
    });
  }
  const n = randomInt(3, 7), S = (3 ** (n + 1) - 3) / 2;
  return problem({
    prompt: `3 + 3² + 3³ + ⋯ + ${pw(3, n)}의 값을 구하세요.`, subtype: "sequence", html: "",
    answer: `${S}`, solution: `이 합을 S라 하면 3S = 3² + ⋯ + ${pw(3, n + 1)}입니다. 3S − S = ${pw(3, n + 1)} − 3이라 2S = ${3 ** (n + 1) - 3}, S = ${S}입니다.`,
    family: "gs-triple", meta: { n }
  });
}

// 단위분수(분자가 1인 분수)로 나타내기
function c3UnitFraction({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "split" : sample(["split", "two", "count", "odd"]);
  if (kind === "split") {
    const n = randomInt(2, 15);
    return problem({
      prompt: `1/${n}을 서로 다른 두 단위분수의 합 1/a + 1/b(a < b)로 나타내려고 합니다. a = ${n + 1}일 때 b를 구하세요.`, subtype: "fraction", html: "",
      answer: `${n * (n + 1)}`, solution: `1/${n} − 1/${n + 1} = (${n + 1} − ${n}) ÷ (${n} × ${n + 1}) = 1/${n * (n + 1)}입니다. 그래서 1/${n} = 1/${n + 1} + 1/${n * (n + 1)}, b = ${n * (n + 1)}입니다.`,
      family: "uf-split", meta: { n }
    });
  }
  if (kind === "two") {
    for (let tries = 0; tries < 200; tries += 1) {
      const a = randomInt(2, 12), b = randomInt(a + 1, 40), s = q(1, a).add(q(1, b));
      if (s.n === 1) continue;
      return problem({
        prompt: `${fr(s)}을 서로 다른 두 단위분수의 합으로 나타낼 때, 더 큰 단위분수의 분모가 ${a}입니다. 다른 단위분수를 구하세요.`, subtype: "fraction", html: "",
        answer: `1/${b}`, solution: `${fr(s)} − 1/${a}를 통분하면 ${fr(s.sub(q(1, a)))}입니다. 그래서 다른 단위분수는 1/${b}입니다.`,
        family: "uf-two", meta: { a, b }
      });
    }
  }
  if (kind === "count") {
    const n = sample([2, 3, 4, 5, 6, 8, 10, 12]), pairs = range(n + 1, 2 * n).filter((a) => (n * a) % (a - n) === 0);
    return problem({
      prompt: `1/${n} = 1/a + 1/b를 만족하는 자연수 a, b(a ≤ b)의 짝은 모두 몇 가지인가요?`, subtype: "fraction", html: "",
      answer: `${pairs.length}가지`, solution: `a는 ${n}보다 크고 ${2 * n}보다 크지 않습니다(a ≤ b이므로 1/a ≥ 1/${2 * n}). a = ${n + 1}부터 ${2 * n}까지 넣어 b = ${n}a ÷ (a − ${n})가 자연수인 것을 찾으면 ${pairs.map((a) => `(${a}, ${n * a / (a - n)})`).join(", ")} — ${pairs.length}가지입니다.`,
      family: "uf-count", meta: { n }
    });
  }
  const n = randomInt(2, 12) * 2 + 1, a = (n + 1) / 2, b = n * a;
  return problem({
    prompt: `2/${n}을 서로 다른 두 단위분수의 합으로 나타내세요. (작은 쪽 분모가 가장 작게)`, subtype: "fraction", html: "",
    answer: `1/${a} + 1/${b}`, solution: `2/${n}보다 작은 단위분수 가운데 가장 큰 것은 1/${a}입니다. 2/${n} − 1/${a} = ${fr(q(2, n).sub(q(1, a)))}이므로 2/${n} = 1/${a} + 1/${b}입니다.`,
    family: "uf-odd", meta: { n }
  });
}

// ════ 2단원 지수의 법칙 ════
function c3ExponentLaw({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "simplify" : sample(["simplify", "sameBase", "digits", "solve", "lastDigit", "factorPick"]);
  if (kind === "simplify") {
    const b = sample([2, 3, 5, 7, "a", "x"]), m = randomInt(2, 7), n = randomInt(2, 6), k = randomInt(1, m + n - 1), e = m + n - k;
    return problem({
      prompt: `${pw(b, m)} × ${pw(b, n)} ÷ ${pw(b, k)}을 ${b}의 거듭제곱 하나로 나타내세요.`, subtype: "power", html: "",
      answer: pw(b, e), solution: `밑이 같은 거듭제곱의 곱은 지수를 더하고, 나눗셈은 지수를 뺍니다: ${m} + ${n} − ${k} = ${e}이라 ${pw(b, e)}입니다.`,
      family: "ex-simplify", meta: { m, n, k }
    });
  }
  if (kind === "sameBase") {
    const a = randomInt(2, 5), b = randomInt(2, 4), c = randomInt(1, 4), x = a * b + 2 * c;
    return problem({
      prompt: `(${pw(2, a)})${sup(b)} × ${pw(4, c)}을 2의 거듭제곱 하나로 나타내면 2의 □제곱입니다. □에 알맞은 수를 구하세요.`, subtype: "power", html: "",
      answer: `${x}`, solution: `(${pw(2, a)})${sup(b)} = 2의 ${a} × ${b} = ${a * b}제곱, ${pw(4, c)} = (2²)${sup(c)} = 2의 ${2 * c}제곱입니다. 곱하면 지수를 더해 ${a * b} + ${2 * c} = ${x}입니다.`,
      family: "ex-same-base", meta: { a, b, c }
    });
  }
  if (kind === "digits") {
    const a = randomInt(5, 25), b = randomInt(5, 25), m = Math.min(a, b), rest = a > b ? 2 ** (a - b) : 5 ** (b - a), d = String(rest).length + m;
    if (rest > 1e12) return c3ExponentLaw({ difficulty });
    return problem({
      prompt: `${pw(2, a)} × ${pw(5, b)}은 몇 자리 수인가요?`, subtype: "power", html: "",
      answer: `${d}자리`, solution: `2 × 5 = 10을 ${m}번 묶으면 ${pw(10, m)}이고, 남는 것은 ${a > b ? pw(2, a - b) : a < b ? pw(5, b - a) : "1"} = ${rest}입니다. ${rest} × ${pw(10, m)}은 ${rest} 뒤에 0이 ${m}개 붙은 수라 ${String(rest).length} + ${m} = ${d}자리입니다.`,
      family: "ex-digits", meta: { a, b }
    });
  }
  if (kind === "solve") {
    const b = sample([2, 3]), x = randomInt(1, 8), k = randomInt(1, 3), total = b ** (x + k) + b ** x;
    return problem({
      prompt: `${b}의 (x + ${k})제곱 + ${b}의 x제곱 = ${total}을 만족하는 자연수 x를 구하세요.`, subtype: "power", html: "",
      answer: `${x}`, solution: `${b}의 x제곱으로 묶으면 ${b}의 x제곱 × (${pw(b, k)} + 1) = ${b}의 x제곱 × ${b ** k + 1} = ${total}입니다. ${b}의 x제곱 = ${total / (b ** k + 1)} = ${pw(b, x)}이라 x = ${x}입니다.`,
      family: "ex-solve", meta: { b, k, x }
    });
  }
  if (kind === "lastDigit") {
    const b = sample([2, 3, 7, 8]), n = randomInt(20, 150), cyc = [1, 2, 3, 4].map((e) => (b ** e) % 10), last = cyc[(n - 1) % 4];
    return problem({
      prompt: `${pw(b, n)}의 일의 자리 숫자를 구하세요.`, subtype: "power", html: "",
      answer: `${last}`, solution: `${b}의 거듭제곱의 일의 자리는 ${cyc.join(", ")}가 4개씩 되풀이됩니다. ${n} ÷ 4의 나머지가 ${n % 4}${n % 4 ? "" : "(나누어떨어짐 = 넷째)"}이므로 ${last}입니다.`,
      family: "ex-last-digit", meta: { b, n }
    });
  }
  // 5의 a제곱 × (3b + 1) = N 꼴: 자연수 a, b 찾기
  for (let tries = 0; tries < 200; tries += 1) {
    const a = randomInt(1, 4), b = randomInt(1, 12), N = 5 ** a * (3 * b + 1);
    if ((3 * b + 1) % 5 === 0) continue;
    // 답이 하나뿐인지 하나씩 찾아 확인(1625 = 5³ × 13 = 5 × 325처럼 두 가지가 되는 수는 버림)
    let sols = 0; for (let x = 1; 5 ** x <= N; x += 1) if (N % 5 ** x === 0 && (N / 5 ** x - 1) % 3 === 0 && N / 5 ** x > 1) sols += 1;
    if (sols !== 1) continue;
    return problem({
      prompt: `자연수 a, b에 대하여 5의 a제곱 × (3b + 1) = ${N}일 때 a + b의 값을 구하세요.`, subtype: "power", html: "",
      answer: `${a + b}`, solution: `${N}을 5의 거듭제곱과 나머지로 나누어 보면 3b + 1 꼴(3으로 나누어 1이 남는 수)이 되는 것은 ${N} = ${pw(5, a)} × ${3 * b + 1}뿐입니다. 그래서 a = ${a}, 3b + 1 = ${3 * b + 1}에서 b = ${b}, a + b = ${a + b}입니다.`,
      family: "ex-factor-pick", meta: { a, b, N }
    });
  }
  return c3ExponentLaw({ difficulty: 1 });
}

// ════ 3단원 가비의 리 ════
function c3ExpandFactor({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "expand" : sample(["expand", "factor", "diffSquares", "natural"]);
  const nz = () => sample([-1, 1]) * randomInt(1, 9);
  if (kind === "expand") {
    const a = nz(), b = nz();
    return problem({
      prompt: `다음 식을 전개하세요: (x ${a < 0 ? "−" : "+"} ${Math.abs(a)})(x ${b < 0 ? "−" : "+"} ${Math.abs(b)})`, subtype: "algebra", html: "",
      answer: poly2(a + b, a * b), solution: `분배법칙으로 x × x + x × ${sg(b)} + ${sg(a)} × x + ${sg(a)} × ${sg(b)} = ${poly2(a + b, a * b)}입니다.`,
      family: "ef-expand", meta: { a, b }
    });
  }
  if (kind === "factor") {
    const a = nz(), b = nz(), [u, v] = a < b ? [a, b] : [b, a];
    if (a + b === 0) return c3ExpandFactor({ difficulty });
    return problem({
      prompt: `${poly2(a + b, a * b)}을 인수분해하세요.`, subtype: "algebra", html: "",
      answer: `(x ${u < 0 ? "−" : "+"} ${Math.abs(u)})(x ${v < 0 ? "−" : "+"} ${Math.abs(v)})`, solution: `곱이 ${a * b}, 합이 ${a + b}인 두 수는 ${u}와 ${v}입니다. 그래서 (x ${u < 0 ? "−" : "+"} ${Math.abs(u)})(x ${v < 0 ? "−" : "+"} ${Math.abs(v)})입니다.`,
      family: "ef-factor", meta: { a, b }
    });
  }
  if (kind === "diffSquares") {
    const m = randomInt(3, 9) * 10, d = randomInt(1, 9);
    return problem({
      prompt: `곱셈 공식을 써서 ${m + d} × ${m - d}을 계산하세요.`, subtype: "algebra", html: "",
      answer: `${(m + d) * (m - d)}`, solution: `(a + b)(a − b) = a² − b²이므로 ${m + d} × ${m - d} = ${m}² − ${d}² = ${m * m} − ${d * d} = ${(m + d) * (m - d)}입니다.`,
      family: "ef-diff-squares", meta: { m, d }
    });
  }
  // xy − ax − by = c → (x − b)(y − a) = c + ab, 자연수 해의 개수
  for (let tries = 0; tries < 200; tries += 1) {
    const a = randomInt(1, 6), b = randomInt(1, 6), c = randomInt(1, 30), K = c + a * b, sols = [];
    for (let x = b + 1; x <= K + b; x += 1) { const den = x - b; if ((c + a * x) % den === 0) sols.push([x, (c + a * x) / den]); }
    if (!sols.length || sols.length > 8) continue;
    return problem({
      prompt: `xy − ${a === 1 ? "" : a}x − ${b === 1 ? "" : b}y = ${c}을 만족하는 자연수 x, y의 짝은 모두 몇 가지인가요?`, subtype: "algebra", html: "",
      answer: `${sols.length}가지`, solution: `양변에 ${a * b}를 더하면 (x − ${b})(y − ${a}) = ${K}입니다. ${K}의 약수로 두 괄호를 나누고(괄호 값이 음수이면 x, y가 자연수가 아님) 찾으면 ${sols.map(([x, y]) => `(${x}, ${y})`).join(", ")} — ${sols.length}가지입니다.`,
      family: "ef-natural", meta: { a, b, c }
    });
  }
  return c3ExpandFactor({ difficulty: 1 });
}

// 등식의 변형과 식의 값
function c3ExpressionValue({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "ratio" : sample(["ratio", "abOne", "plusInverse", "triple", "solveFor"]);
  if (kind === "ratio") {
    for (let tries = 0; tries < 200; tries += 1) {
      const p = randomInt(1, 7), r = randomInt(1, 7), u = randomInt(1, 4), v = randomInt(1, 4), w = randomInt(1, 3);
      if (gcd(p, r) !== 1 || p === r || p - w * r === 0) continue;
      const val = q(u * p + v * r, p - w * r);
      return problem({
        prompt: `x : y = ${p} : ${r}일 때 (${u === 1 ? "" : u}x + ${v === 1 ? "" : v}y) ÷ (x − ${w === 1 ? "" : w}y)의 값을 구하세요.`, subtype: "algebra", html: "",
        answer: frText(val), solution: `x = ${p}k, y = ${r}k로 두면 (${u * p}k + ${v * r}k) ÷ (${p}k − ${w * r}k) = ${u * p + v * r} ÷ ${sg(p - w * r)} = ${frText(val)}입니다(k는 약분되어 사라짐).`,
        family: "ev-ratio", meta: { p, r, u, v, w }
      });
    }
  }
  if (kind === "abOne") {
    const a = sample([2, 3, 4, 5, 1 / 2, 1 / 3]), A = q(a < 1 ? 1 : a, a < 1 ? Math.round(1 / a) : 1), B = q(A.d, A.n);
    return problem({
      prompt: `ab = 1일 때 1/(1 + a) + 1/(1 + b)의 값을 구하세요.`, subtype: "algebra", html: "",
      answer: "1", solution: `두 번째 분수의 분자·분모에 a를 곱하면 a/(a + ab) = a/(a + 1)입니다. 그래서 1/(1 + a) + a/(1 + a) = (1 + a)/(1 + a) = 1입니다(예: a = ${fr(A)}, b = ${fr(B)}로 넣어 봐도 1).`,
      family: "ev-ab-one", meta: { a: fr(A) }
    });
  }
  if (kind === "plusInverse") {
    const k = randomInt(3, 9);
    return problem({
      prompt: `x + 1/x = ${k}일 때 x² + 1/x²의 값을 구하세요.`, subtype: "algebra", html: "",
      answer: `${k * k - 2}`, solution: `(x + 1/x)² = x² + 2 × x × 1/x + 1/x² = x² + 2 + 1/x²입니다. 그래서 x² + 1/x² = ${k}² − 2 = ${k * k - 2}입니다.`,
      family: "ev-plus-inverse", meta: { k }
    });
  }
  if (kind === "triple") {
    for (let tries = 0; tries < 200; tries += 1) {
      const [p, r, s] = [randomInt(1, 6), randomInt(1, 6), randomInt(1, 6)], den = p - r + s;
      if (den === 0 || new Set([p, r, s]).size < 3) continue;
      const val = q(p + r + s, den);
      return problem({
        prompt: `x : y : z = ${p} : ${r} : ${s}일 때 (x + y + z) ÷ (x − y + z)의 값을 구하세요.`, subtype: "algebra", html: "",
        answer: frText(val), solution: `x = ${p}k, y = ${r}k, z = ${s}k로 두면 ${p + r + s}k ÷ ${sg(den)}k = ${frText(val)}입니다.`,
        family: "ev-triple", meta: { p, r, s }
      });
    }
  }
  // 등식을 한 문자에 관하여 풀어 값 구하기: ax + by = c에서 y를 x로 나타낸 뒤 x = t일 때 y
  for (let tries = 0; tries < 200; tries += 1) {
    const a = randomInt(1, 6), b = randomInt(2, 6), t = randomInt(-5, 8), y = randomInt(-5, 8), c = a * t + b * y;
    return problem({
      prompt: `${a === 1 ? "" : a}x + ${b}y = ${c}을 y에 관하여 푼 식을 쓰고, x = ${t}일 때 y의 값을 구하세요.`, subtype: "algebra", html: "",
      answer: `y = (${c} − ${a === 1 ? "" : a}x) ÷ ${b}, y = ${y}`, solution: `${a === 1 ? "" : a}x를 오른쪽으로 옮기고 양변을 ${b}로 나누면 y = (${c} − ${a === 1 ? "" : a}x) ÷ ${b}입니다. x = ${t}을 넣으면 y = (${c} − ${a * t}) ÷ ${b} = ${y}입니다.`.replace(/− -(\d)/g, "+ $1"),
      family: "ev-solve-for", meta: { a, b, c, t }
    });
  }
  return c3ExpressionValue({ difficulty: 1 });
}

// 가비의 리: a/b = c/d = e/f = k이면 (a + c + e)/(b + d + f) = k
function c3EqualRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sum" : sample(["sum", "cyclic", "pairSums", "weighted"]);
  if (kind === "sum") {
    const k = q(randomInt(2, 7), randomInt(2, 5)), bs = [1, 2, 3].map(() => k.d * randomInt(1, 4)), as = bs.map((b) => k.mul(b));
    if (k.int || new Set(bs).size < 3) return c3EqualRatio({ difficulty });
    return problem({
      prompt: `${as.map((a, i) => `${fr(a)}/${bs[i]}`).join(" = ")}입니다. (${as.map(fr).join(" + ")}) ÷ (${bs.join(" + ")})의 값을 구하세요.`, subtype: "ratio", html: "",
      answer: frText(k), solution: `세 분수가 모두 같은 값 k라 하면 분자는 분모 × k입니다. 분자끼리 더한 것도 분모끼리 더한 것 × k — 그래서 (분자의 합) ÷ (분모의 합) = k = ${frText(k)}입니다(가비의 리).`,
      family: "er-sum", meta: { k: fr(k), bs: bs.join(",") }
    });
  }
  if (kind === "cyclic") {
    const pos = sample([true, false]);
    return problem({
      prompt: `세 수 x, y, z에 대하여 x/(y + z) = y/(z + x) = z/(x + y) = k입니다. ${pos ? "x, y, z가 모두 양수일 때" : "x + y + z = 0일 때"} k의 값을 구하세요.`, subtype: "ratio", html: "",
      answer: pos ? "1/2" : "−1", solution: pos ? `가비의 리로 k = (x + y + z) ÷ (2(x + y + z)) = 1/2입니다(x + y + z가 0이 아니므로 나눌 수 있음).` : `x + y + z = 0이면 y + z = −x이므로 x/(y + z) = x/(−x) = −1입니다. 그래서 k = −1입니다(이때는 가비의 리로 나눌 수 없음).`,
      family: "er-cyclic", meta: { pos }
    });
  }
  if (kind === "pairSums") {
    for (let tries = 0; tries < 300; tries += 1) {
      const t = randomInt(1, 4), x0 = randomInt(1, 9), y0 = randomInt(1, 9), z0 = randomInt(1, 9), s1 = x0 + y0, s2 = y0 + z0, s3 = z0 + x0, g0 = gcd(gcd(s1, s2), s3);
      if (new Set([s1, s2, s3]).size < 3) continue;
      const g1 = gcd(gcd(x0, y0), z0);
      return problem({
        prompt: `(x + y) : (y + z) : (z + x) = ${s1 / g0} : ${s2 / g0} : ${s3 / g0}일 때 x : y : z를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
        answer: `${x0 / g1} : ${y0 / g1} : ${z0 / g1}`, solution: `x + y = ${s1 / g0}k, y + z = ${s2 / g0}k, z + x = ${s3 / g0}k로 두고 세 식을 더하면 2(x + y + z) = ${(s1 + s2 + s3) / g0}k입니다. x + y + z = ${frText(q(s1 + s2 + s3, 2 * g0))}k에서 각 짝의 합을 빼면 x : y : z = ${x0 / g1} : ${y0 / g1} : ${z0 / g1}입니다.`,
        family: "er-pair-sums", meta: { s: [s1 / g0, s2 / g0, s3 / g0].join(",") }
      });
    }
  }
  const k = q(randomInt(2, 9), randomInt(1, 4)), [m, n] = [randomInt(2, 5), randomInt(2, 5)];
  if (k.v === 1 || m === n) return c3EqualRatio({ difficulty });
  return problem({
    prompt: `a/b = c/d = ${frText(k)}일 때 (${m}a + ${n}c) ÷ (${m}b + ${n}d)의 값을 구하세요.`, subtype: "ratio", html: "",
    answer: frText(k), solution: `a = ${frText(k)} × b, c = ${frText(k)} × d이므로 ${m}a + ${n}c = ${frText(k)} × (${m}b + ${n}d)입니다. 그래서 값은 ${frText(k)}입니다(분자·분모에 같은 수를 곱해 더해도 비는 그대로).`,
    family: "er-weighted", meta: { k: fr(k), m, n }
  });
}

// ════ 4단원 직선의 방정식 ════
// 내분점·무게중심·닮음
function c3SectionPoint({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "divide" : sample(["divide", "centroid", "findEnd", "similar"]);
  const c = () => randomInt(-6, 8);
  if (kind === "divide") {
    const [m, n] = sample([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), A = [c(), c()], B = [c(), c()], Px = q(n * A[0] + m * B[0], m + n), Py = q(n * A[1] + m * B[1], m + n);
    if (A[0] === B[0] && A[1] === B[1]) return c3SectionPoint({ difficulty });
    return problem({
      prompt: `두 점 A${pt(...A)}, B${pt(...B)}를 이은 선분 AB를 ${m} : ${n}으로 나누는 점 P의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: pt(Px, Py), solution: `A에서 B로 가는 동안 x는 ${B[0] - A[0]}, y는 ${B[1] - A[1]}만큼 변합니다. P는 그 ${m}/${m + n}만큼 간 자리라 x = ${A[0]} + ${sg(B[0] - A[0])} × ${m}/${m + n} = ${fr(Px)}, y = ${A[1]} + ${sg(B[1] - A[1])} × ${m}/${m + n} = ${fr(Py)}입니다(닮은 삼각형의 비).`,
      family: "sp-divide", meta: { A: A.join(","), B: B.join(","), m, n }
    });
  }
  if (kind === "centroid") {
    const P3 = [[c(), c()], [c(), c()], [c(), c()]], gx = q(P3[0][0] + P3[1][0] + P3[2][0], 3), gy = q(P3[0][1] + P3[1][1] + P3[2][1], 3);
    return problem({
      prompt: `세 점 A${pt(...P3[0])}, B${pt(...P3[1])}, C${pt(...P3[2])}를 꼭짓점으로 하는 삼각형의 무게중심의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: pt(gx, gy), solution: `무게중심은 세 꼭짓점 좌표의 평균입니다(중선을 2 : 1로 나누는 점). x = (${P3.map((p) => p[0]).join(" + ")}) ÷ 3 = ${fr(gx)}, y = (${P3.map((p) => p[1]).join(" + ")}) ÷ 3 = ${fr(gy)}입니다.`.replace(/\+ -(\d)/g, "− $1"),
      family: "sp-centroid", meta: { pts: P3.flat().join(",") }
    });
  }
  if (kind === "findEnd") {
    const A = [c(), c()], M = [c(), c()], B = [2 * M[0] - A[0], 2 * M[1] - A[1]];
    return problem({
      prompt: `선분 AB의 한가운데 점이 M${pt(...M)}이고 A${pt(...A)}입니다. 점 B의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: pt(...B), solution: `A에서 M까지 간 만큼 M에서 한 번 더 가면 B입니다: x = ${M[0]} + (${M[0]} − ${sg(A[0])}) = ${B[0]}, y = ${M[1]} + (${M[1]} − ${sg(A[1])}) = ${B[1]}입니다.`,
      family: "sp-find-end", meta: { A: A.join(","), M: M.join(",") }
    });
  }
  // 원점 O와 점 D(a, b)를 이은 선분 위에서 x좌표가 t인 점의 y좌표(닮음)
  const a = randomInt(2, 9) * sample([1, -1]), b = randomInt(2, 9), t = randomInt(1, Math.abs(a) - 1) * Math.sign(a), y = q(b * t, a);
  return problem({
    prompt: `원점 O와 점 D(${a}, ${b})를 이은 선분 위에 x좌표가 ${t}인 점 P가 있습니다. P의 y좌표를 구하세요.`, subtype: "coord", html: "",
    answer: fr(y), solution: `O, P, D에서 x축에 내린 수선이 만드는 두 직각삼각형은 닮음입니다. (P의 y좌표) : ${b} = ${sg(t)} : ${sg(a)}이므로 y = ${b} × ${sg(t)} ÷ ${sg(a)} = ${fr(y)}입니다.`,
    family: "sp-similar", meta: { a, b, t }
  });
}

// 넓이를 이등분하는 직선
function c3AreaBisectLine({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "triangleO" : sample(["triangleO", "rectCenter", "polygonArea", "rectThrough"]);
  if (kind === "triangleO") {
    const a = randomInt(3, 10), b = randomInt(1, 9), c = randomInt(2, 9), Mx = q(a + b, 2), My = q(c, 2), m = My.div(Mx);
    return problem({
      prompt: `세 점 O(0, 0), A(${a}, 0), B(${b}, ${c})를 꼭짓점으로 하는 삼각형 OAB의 넓이를 원점을 지나는 직선 y = mx가 이등분합니다. m의 값을 구하세요.`, subtype: "line", html: "",
      answer: fr(m), solution: `꼭짓점 O를 지나는 직선이 넓이를 반으로 나누려면 마주 보는 변 AB의 한가운데 점 ${pt(Mx, My)}을 지나야 합니다(밑변이 반, 높이가 같음). 기울기 m = ${fr(My)} ÷ ${fr(Mx)} = ${fr(m)}입니다.`,
      family: "ab-triangle-o", meta: { a, b, c }
    });
  }
  if (kind === "rectCenter" || kind === "rectThrough") {
    const x0 = randomInt(1, 6), y0 = randomInt(1, 6), w = randomInt(2, 8), h = randomInt(2, 8), C = [q(2 * x0 + w, 2), q(2 * y0 + h, 2)];
    if (kind === "rectCenter") {
      const m = C[1].div(C[0]);
      return problem({
        prompt: `네 꼭짓점이 (${x0}, ${y0}), (${x0 + w}, ${y0}), (${x0 + w}, ${y0 + h}), (${x0}, ${y0 + h})인 직사각형의 넓이를 원점을 지나는 직선 y = mx가 이등분합니다. m의 값을 구하세요.`, subtype: "line", html: "",
        answer: fr(m), solution: `직사각형(평행사변형)의 넓이를 이등분하는 직선은 모두 두 대각선이 만나는 가운데 점 ${pt(...C)}을 지납니다. 원점과 이으면 기울기 m = ${fr(C[1])} ÷ ${fr(C[0])} = ${fr(m)}입니다.`,
        family: "ab-rect-center", meta: { x0, y0, w, h }
      });
    }
    const P0 = [randomInt(-4, 0), randomInt(-4, 0)], m = C[1].sub(P0[1]).div(C[0].sub(P0[0])), b0 = q(P0[1]).sub(m.mul(P0[0]));
    return problem({
      prompt: `네 꼭짓점이 (${x0}, ${y0}), (${x0 + w}, ${y0}), (${x0 + w}, ${y0 + h}), (${x0}, ${y0 + h})인 직사각형의 넓이를 점 ${pt(...P0)}을 지나는 직선이 이등분합니다. 이 직선의 기울기를 구하세요.`, subtype: "line", html: "",
      answer: fr(m), solution: `넓이를 이등분하려면 직사각형의 가운데 점 ${pt(...C)}을 지나야 합니다. 두 점을 잇는 기울기 = (${fr(C[1])} − ${sg(P0[1])}) ÷ (${fr(C[0])} − ${sg(P0[0])}) = ${fr(m)}입니다.`,
      family: "ab-rect-through", meta: { x0, y0, w, h, px: P0[0], py: P0[1], b: fr(b0) }
    });
  }
  // 사다리꼴(또는 사각형) 넓이 — 좌표로
  const a = randomInt(4, 10), b = randomInt(1, a - 1), c = randomInt(b + 1, a + 3), h = randomInt(2, 7), pts = [[0, 0], [a, 0], [c, h], [b, h]];
  const area = q((a + (c - b)) * h, 2);
  return problem({
    prompt: `네 점 O(0, 0), A(${a}, 0), B(${c}, ${h}), C(${b}, ${h})를 차례로 이은 사각형 OABC의 넓이를 구하세요.`, subtype: "line", html: "",
    answer: frText(area), solution: `OA와 CB가 모두 x축에 나란하므로 사다리꼴입니다. 아랫변 ${a}, 윗변 ${c} − ${b} = ${c - b}, 높이 ${h}라 넓이는 (${a} + ${c - b}) × ${h} ÷ 2 = ${frText(area)}입니다.`,
    family: "ab-polygon-area", meta: { pts: pts.flat().join(",") }
  });
}

export const COURSE3_A4_GENERATORS = plainText({
  c3FibonacciCount, c3GeometricSum, c3UnitFraction, c3ExponentLaw,
  c3ExpandFactor, c3ExpressionValue, c3EqualRatio, c3SectionPoint, c3AreaBisectLine
});
export const COURSE3_A4_TYPE_ROWS = [
  ["c3-fibonacci-count", "number", "수열", "계단 오르기와 피보나치 수열", "c3FibonacciCount"],
  ["c3-geometric-sum", "number", "수열", "하노이 탑과 2배씩 느는 수의 합", "c3GeometricSum"],
  ["c3-unit-fraction", "number", "수열", "단위분수로 나타내기", "c3UnitFraction"],
  ["c3-exponent-law", "number", "지수", "지수의 법칙", "c3ExponentLaw"],
  ["c3-expand-factor", "number", "식", "식의 전개와 인수분해", "c3ExpandFactor"],
  ["c3-expression-value", "number", "식", "등식의 변형과 식의 값", "c3ExpressionValue"],
  ["c3-equal-ratio", "number", "식", "비례식과 가비의 리", "c3EqualRatio"],
  ["c3-section-point", "number", "좌표평면", "닮음과 내분점", "c3SectionPoint"],
  ["c3-area-bisect-line", "number", "좌표평면", "넓이를 이등분하는 직선", "c3AreaBisectLine"]
];
export const COURSE3_A4_GUIDES = Object.freeze({
  "c3-fibonacci-count": "n번째까지 오는 방법 = (n − 1)번째 + (n − 2)번째 — 앞의 두 수를 더해 이어 갑니다.",
  "c3-geometric-sum": "합을 S로 두고 2S(3S)를 만들어 빼면 가운데가 모두 지워집니다 — 1 + 2 + ⋯ + 2의 n제곱 = 2의 (n + 1)제곱 − 1.",
  "c3-unit-fraction": "1/n − 1/(n + 1) = 1/(n(n + 1)) — 단위분수를 더 작은 단위분수 둘로 쪼갭니다.",
  "c3-exponent-law": "밑이 같으면 곱은 지수의 덧셈, 나눗셈은 뺄셈, 거듭제곱의 거듭제곱은 곱셈입니다.",
  "c3-expand-factor": "(x + a)(x + b) = x² + (a + b)x + ab — 인수분해는 곱이 ab, 합이 a + b인 두 수 찾기.",
  "c3-expression-value": "비가 주어지면 x = pk, y = rk로 두어 k를 약분합니다. (x + 1/x)² = x² + 2 + 1/x².",
  "c3-equal-ratio": "a/b = c/d = k이면 (a + c)/(b + d) = k — 분자끼리, 분모끼리 더해도 같은 값(가비의 리).",
  "c3-section-point": "선분을 m : n으로 나누는 점은 x, y가 각각 m/(m + n)만큼 간 자리 — 닮은 삼각형의 비입니다.",
  "c3-area-bisect-line": "삼각형은 꼭짓점과 마주 보는 변의 한가운데를, 직사각형·평행사변형은 가운데 점을 지나는 직선이 넓이를 이등분합니다."
});
