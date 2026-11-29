// 3과정 A2 「순환소수와 수직선좌표」 교재(N20 신판) 유사문제 생성기. 약속은 A1 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다. 대수 문제는 글로만 낸다. 개수·가장 작은 수는 직접 하나씩 세어 답을 낸다(검사기가 다시 센다).
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, lcm, q, num, mixedText, problem as kitProblem } from "./course3-kit.js?v=20261129i";

// 음수는 빼기 기호(−)로 쓴다 — 붙임표(-)는 화면·인쇄에서 짧게 보인다.
const neg = (t) => String(t).replace(/(^|[^\w])-(\d)/g, "$1−$2");
const problem = (o) => kitProblem({ ...o, prompt: neg(o.prompt), answer: neg(o.answer), solution: neg(o.solution) });
const coef = (k) => (k === 1 ? "x" : k === -1 ? "−x" : `${k}x`);

const frText = (v) => { v = q(v); return v.n < 0 ? `−${mixedText(q(-v.n, v.d))}` : mixedText(v); };   // 음수 대분수는 「−2 1/2」
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const countIf = (a, b, ok) => range(a, b).filter(ok).length;
const isPrime = (n) => { if (n < 2) return false; for (let k = 2; k * k <= n; k += 1) if (n % k === 0) return false; return true; };
const factor = (n) => { const f = []; for (let p = 2; p * p <= n; p += 1) { let e = 0; while (n % p === 0) { n /= p; e += 1; } if (e) f.push([p, e]); } if (n > 1) f.push([n, 1]); return f; };
const factorText = (n) => factor(n).map(([p, e]) => (e === 1 ? `${p}` : `${p}^${e}`)).join(" × ");
const tau = (n) => factor(n).reduce((s, [, e]) => s * (e + 1), 1);
const zeros = (n) => { let z = 0; for (let p = 5; p <= n; p *= 5) z += Math.floor(n / p); return z; };
// 분수 p/d의 소수: [정수부, 앞부분(안 되풀이), 순환마디]
function decimalOf(p, d) {
  const whole = Math.floor(p / d); let r = p % d; const digits = [], seen = new Map();
  while (r !== 0 && !seen.has(r)) { seen.set(r, digits.length); r *= 10; digits.push(Math.floor(r / d)); r %= d; }
  if (r === 0) return { whole, pre: digits.join(""), rep: "" };
  const at = seen.get(r); return { whole, pre: digits.slice(0, at).join(""), rep: digits.slice(at).join("") };
}
const decText = ({ whole, pre, rep }, times = 2) => `${whole}.${pre}${rep.repeat(times)}…`;
const nthDigit = ({ pre, rep }, n) => (n <= pre.length ? +pre[n - 1] : +rep[(n - pre.length - 1) % rep.length]);

// ════ 1단원 유한소수와 순환소수 ════
function c3RepeatingDecimal({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["block", "finite"]) : sample(["block", "nth", "toFrac", "finite", "makeFinite", "preBlock"]);
  if (kind === "block" || kind === "nth") {
    const d = sample([7, 11, 13, 27, 37, 41, 33, 21, 99, 999]), p = sample(range(1, d - 1).filter((x) => gcd(x, d) === 1)), dec = decimalOf(p, d);
    if (kind === "block") return problem({
      prompt: `${p}/${d}를 소수로 나타내면 소수점 아래에서 같은 숫자의 묶음이 끝없이 되풀이됩니다. 되풀이되는 묶음(순환마디)을 구하세요.`, subtype: "decimal", html: "",
      answer: dec.rep, solution: `${p} ÷ ${d}를 계속 나누면 나머지가 처음 나머지로 돌아올 때부터 같은 몫이 되풀이됩니다. ${p}/${d} = ${decText(dec)}이므로 순환마디는 ${dec.rep}입니다.`,
      family: "dec-block", meta: { p, d }
    });
    const n = randomInt(30, 300);
    return problem({
      prompt: `${p}/${d}를 소수로 나타낼 때 소수점 아래 ${n}번째 자리의 숫자를 구하세요.`, subtype: "decimal", html: "",
      answer: `${nthDigit(dec, n)}`, solution: `${p}/${d} = ${decText(dec)}로 순환마디 ${dec.rep}(${dec.rep.length}자리)가 되풀이됩니다. ${n} ÷ ${dec.rep.length}의 나머지가 ${n % dec.rep.length}이므로 ${n % dec.rep.length ? `순환마디의 ${n % dec.rep.length}번째 숫자` : "나누어떨어져 순환마디의 마지막 숫자"} ${nthDigit(dec, n)}입니다.`,
      family: "dec-nth", meta: { p, d, n }
    });
  }
  if (kind === "toFrac") {
    const len = sample([1, 2, 3]), den = 10 ** len - 1, top = randomInt(1, den - 1), g = gcd(top, den), block = String(top).padStart(len, "0");
    return problem({
      prompt: `소수점 바로 아래부터 같은 숫자 묶음 ${block}이 끝없이 되풀이되는 소수 0.${block.repeat(3)}…를 기약분수로 나타내세요.`, subtype: "decimal", html: "",
      answer: `${top / g}/${den / g}`, solution: `이 수를 □라 하면 ${10 ** len} × □ = ${block}.${block.repeat(2)}…이고, 빼면 ${den} × □ = ${top}입니다. □ = ${top}/${den}${g > 1 ? ` = ${top / g}/${den / g}` : ""}입니다(순환마디가 ${len}자리면 분모가 ${"9".repeat(len)}).`,
      family: "dec-to-frac", meta: { top, len }
    });
  }
  if (kind === "preBlock") {
    const d = sample([6, 12, 15, 22, 30, 44, 55, 66, 14, 28]), p = sample(range(1, d - 1).filter((x) => gcd(x, d) === 1)), dec = decimalOf(p, d);
    if (!dec.rep || !dec.pre) return c3RepeatingDecimal({ difficulty });
    return problem({
      prompt: `${p}/${d}를 소수로 나타내면 소수점 아래 처음 몇 자리는 되풀이되지 않고 그 뒤부터 같은 묶음이 되풀이됩니다. 되풀이되지 않는 자리의 수와 순환마디를 구하세요.`, subtype: "decimal", html: "",
      answer: `${dec.pre.length}자리, 순환마디 ${dec.rep}`, solution: `${p}/${d} = ${decText(dec)}입니다. 분모 ${d} = ${factorText(d)}에서 2와 5가 처음 몇 자리를 만들고, 나머지 소인수가 순환마디를 만듭니다.`,
      family: "dec-pre-block", meta: { p, d }
    });
  }
  if (kind === "makeFinite") {
    const k = sample([3, 7, 9, 11, 21, 33]), m = randomInt(1, 3), e = randomInt(0, 2), d = 2 ** m * 5 ** e * k;
    return problem({
      prompt: `분수 a/${d}를 소수로 나타내면 유한소수가 됩니다. 이런 자연수 a 가운데 가장 작은 수를 구하세요.`, subtype: "decimal", html: "",
      answer: `${k}`, solution: `기약분수의 분모에 2와 5 말고 다른 소인수가 있으면 유한소수가 될 수 없습니다. ${d} = ${factorText(d)}에서 ${factorText(k)} 부분을 약분해 없애야 하므로 a는 ${k}의 배수 — 가장 작은 a = ${k}입니다.`,
      family: "dec-make-finite", meta: { d, k }
    });
  }
  const list = [], ans = [];
  while (list.length < 5) {
    const d = randomInt(6, 60), p = randomInt(1, d - 1);
    if (gcd(p, d) !== 1 || list.some((x) => x[1] === d)) continue;
    list.push([p, d]);
  }
  list.forEach(([p, d]) => { const fs = factor(d).map(([x]) => x); if (fs.every((x) => x === 2 || x === 5)) ans.push(`${p}/${d}`); });
  if (!ans.length) return c3RepeatingDecimal({ difficulty });
  return problem({
    prompt: `다음 기약분수 가운데 유한소수로 나타낼 수 있는 것을 모두 고르세요. ${list.map(([p, d]) => `${p}/${d}`).join(", ")}`, subtype: "decimal", html: "",
    answer: ans.join(", "), solution: `기약분수의 분모를 소인수분해해 2와 5뿐이면 유한소수, 다른 소인수가 있으면 순환소수입니다. ${list.map(([p, d]) => `${d} = ${factorText(d)}`).join(", ")} — 그래서 ${ans.join(", ")}입니다.`,
    family: "dec-finite", meta: { list: list.map(([p, d]) => `${p}/${d}`).join(",") }
  });
}

// 11·99·9·8의 배수 판정
function c3DivisibilityTest({ difficulty = 2 }) {
  for (let tries = 0; tries < 200; tries += 1) {
    const kind = difficulty <= 1 ? "eleven" : sample(["eleven", "ninetyNine", "elevenNine", "count11"]);
    const len = randomInt(5, 7), digits = Array.from({ length: len }, (_, i) => (i === 0 ? randomInt(1, 9) : randomInt(0, 9)));
    if (kind === "count11") {
      const pos = randomInt(1, len - 1), shown = digits.map((x, i) => (i === pos ? "□" : x)).join("");
      const ok = range(0, 9).filter((x) => { const n = +digits.map((y, i) => (i === pos ? x : y)).join(""); return n % 11 === 0; });
      if (ok.length !== 1) continue;
      return problem({
        prompt: `${len}자리 수 ${shown}가 11의 배수가 되도록 □에 알맞은 숫자를 구하세요.`, subtype: "divisibility", html: "",
        answer: `${ok[0]}`, solution: `11의 배수는 (홀수째 자리 숫자의 합) − (짝수째 자리 숫자의 합)이 0이거나 11의 배수입니다. □ = ${ok[0]}일 때 ${+digits.map((y, i) => (i === pos ? ok[0] : y)).join("")} ÷ 11로 나누어떨어집니다.`,
        family: "div-11-one", meta: { shown }
      });
    }
    const p1 = randomInt(1, len - 2), p2 = randomInt(p1 + 1, len - 1), shown = digits.map((x, i) => (i === p1 ? "□" : i === p2 ? "△" : x)).join("");
    const test = kind === "eleven" ? (n) => n % 11 === 0 : kind === "ninetyNine" ? (n) => n % 99 === 0 : (n) => n % 99 === 0;
    const sols = [];
    for (let a = 0; a <= 9; a += 1) for (let b = 0; b <= 9; b += 1) { const n = +digits.map((y, i) => (i === p1 ? a : i === p2 ? b : y)).join(""); if (test(n)) sols.push([a, b]); }
    if (kind === "eleven") {
      const sums = [...new Set(sols.map(([a, b]) => a + b))];
      if (!sols.length || sols.length > 10) continue;
      return problem({
        prompt: `${len}자리 수 ${shown}가 11의 배수가 되도록 □, △에 숫자를 넣는 방법은 모두 몇 가지인가요?`, subtype: "divisibility", html: "",
        answer: `${sols.length}가지`, solution: `홀수째 자리와 짝수째 자리 숫자의 합의 차가 0 또는 11의 배수가 되는 (□, △)를 모두 찾으면 ${sols.map(([a, b]) => `(${a}, ${b})`).join(", ")}로 ${sols.length}가지입니다.`,
        family: "div-11-count", meta: { shown }
      });
    }
    if (sols.length !== 1) continue;
    return problem({
      prompt: `${len}자리 수 ${shown}가 ${kind === "ninetyNine" ? "99의 배수" : "9의 배수이면서 11의 배수"}일 때 □ + △의 값을 구하세요.`, subtype: "divisibility", html: "",
      answer: `${sols[0][0] + sols[0][1]}`, solution: `${kind === "ninetyNine" ? "99의 배수는 일의 자리부터 두 자리씩 끊어 더한 합이 99의 배수입니다." : "9의 배수이면서 11의 배수면 99의 배수 — 9로는 각 자리 숫자의 합, 11로는 홀짝 자리 합의 차를 봅니다."} 맞는 것은 □ = ${sols[0][0]}, △ = ${sols[0][1]}뿐이라 합은 ${sols[0][0] + sols[0][1]}입니다.`,
      family: `div-${kind}`, meta: { shown }
    });
  }
  return c3DivisibilityTest({ difficulty: 1 });
}

// 약수의 개수
function c3DivisorCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "tau" : sample(["tau", "three", "odd", "abcabc", "four", "most"]);
  if (kind === "tau") {
    const ps = sample([[2, 3], [2, 5], [3, 5], [2, 3, 5], [2, 7], [3, 7]]), n = ps.reduce((s, p) => s * p ** randomInt(1, 3), 1);
    if (n > 5000) return c3DivisorCount({ difficulty });
    return problem({
      prompt: `${n}의 약수는 모두 몇 개인가요?`, subtype: "divisor", html: "",
      answer: `${tau(n)}개`, solution: `${n} = ${factorText(n)}입니다. 약수는 각 소인수를 0번부터 그 지수만큼 고르는 방법이라 ${factor(n).map(([, e]) => `(${e} + 1)`).join(" × ")} = ${tau(n)}개입니다.`,
      family: "dv-tau", meta: { n }
    });
  }
  if (kind === "three" || kind === "odd") {
    const N = sample([100, 200, 500, 1000]), c = kind === "three" ? countIf(1, N, (n) => tau(n) === 3) : countIf(1, N, (n) => tau(n) % 2 === 1);
    return problem({
      prompt: kind === "three" ? `1부터 ${N}까지의 자연수 가운데 약수가 꼭 3개인 수는 몇 개인가요?` : `1부터 ${N}까지 번호가 붙은 문이 모두 닫혀 있습니다. 1번 사람이 1의 배수 번호 문을, 2번 사람이 2의 배수 번호 문을, …, ${N}번 사람이 ${N}의 배수 번호 문을 차례로 열려 있으면 닫고 닫혀 있으면 엽니다. 끝나고 열려 있는 문은 몇 개인가요?`,
      subtype: "divisor", html: "", answer: `${c}개`,
      solution: kind === "three" ? `약수가 3개인 수는 (소수) × (소수) 꼴입니다(1, 소수, 그 제곱). ${N} 이하에서 소수의 제곱은 ${range(2, Math.floor(Math.sqrt(N))).filter(isPrime).map((p) => p * p).join(", ")} — ${c}개입니다.` : `문 하나는 그 번호의 약수만큼 손을 탑니다. 약수의 개수가 홀수인 문만 열려 있고, 그런 수는 제곱수(1, 4, 9, …)입니다. ${N} 이하의 제곱수는 ${c}개입니다.`,
      family: `dv-${kind}`, meta: { N }
    });
  }
  if (kind === "abcabc") {
    const abc = randomInt(101, 999), n = abc * 1001, t = tau(n);
    return problem({
      prompt: `여섯 자리 수 ${abc}${abc}는 세 자리 수 ${abc}에 어떤 수를 곱한 것입니다. 그 수를 구하고, ${abc}${abc}의 약수의 개수를 구하세요.`, subtype: "divisor", html: "",
      answer: `1001, ${t}개`, solution: `${abc}${abc} = ${abc} × 1000 + ${abc} = ${abc} × 1001이고 1001 = 7 × 11 × 13입니다. ${abc}${abc} = ${factorText(n)}이므로 약수는 ${factor(n).map(([, e]) => `(${e} + 1)`).join(" × ")} = ${t}개입니다.`,
      family: "dv-abcabc", meta: { abc }
    });
  }
  if (kind === "four") {
    const N = sample([20, 30, 40, 50]), list = range(1, N).filter((n) => tau(n) === 4);
    return problem({
      prompt: `1부터 ${N}까지의 자연수 가운데 약수가 꼭 4개인 수는 몇 개인가요?`, subtype: "divisor", html: "",
      answer: `${list.length}개`, solution: `약수가 4개이면 (서로 다른 두 소수의 곱) 또는 (소수의 세제곱)입니다. ${N} 이하에서 ${list.join(", ")} — ${list.length}개입니다.`,
      family: "dv-four", meta: { N }
    });
  }
  const lo = sample([10, 20, 50]), hi = lo === 10 ? 99 : lo === 20 ? 60 : 99, best = Math.max(...range(lo, hi).map(tau)), n0 = range(lo, hi).find((n) => tau(n) === best);
  return problem({
    prompt: `${lo}부터 ${hi}까지의 자연수 가운데 약수가 가장 많은 수들 중 가장 작은 수를 구하고, 그 약수의 개수를 쓰세요.`, subtype: "divisor", html: "",
    answer: `${n0}, ${best}개`, solution: `약수의 개수는 소인수분해의 (지수 + 1)들의 곱이라 작은 소수를 여러 번 쓰는 수가 많습니다. ${n0} = ${factorText(n0)}의 약수는 ${best}개이고, 이 범위에서 더 많은 수는 없습니다.`,
    family: "dv-most", meta: { lo, hi }
  });
}

// n!의 끝자리 0
function c3FactorialZeros({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "count" : sample(["count", "smallest", "nines", "power", "howMany"]);
  if (kind === "count") {
    const n = randomInt(20, 300);
    return problem({
      prompt: `${n}!(1부터 ${n}까지의 자연수를 모두 곱한 수)을 계산하면 끝자리에 0이 몇 개 연속하나요?`, subtype: "factorial", html: "",
      answer: `${zeros(n)}개`, solution: `끝의 0은 2 × 5 한 쌍마다 하나이고, 5가 2보다 적으므로 곱 안의 5의 개수를 셉니다. ${[5, 25, 125].filter((p) => p <= n).map((p) => `${n} ÷ ${p}의 몫 ${Math.floor(n / p)}`).join(", ")}를 더해 ${zeros(n)}개입니다.`,
      family: "fz-count", meta: { n }
    });
  }
  if (kind === "smallest" || kind === "nines" || kind === "howMany") {
    for (let tries = 0; tries < 80; tries += 1) {
      const k = randomInt(6, 60), list = range(1, 300).filter((n) => zeros(n) === k);
      if (kind === "howMany") return problem({
        prompt: `n!의 끝자리에 연속하는 0이 정확히 ${k}개가 되는 자연수 n은 모두 몇 개인가요?`, subtype: "factorial", html: "",
        answer: `${list.length}개`, solution: list.length ? `0의 개수는 n이 5의 배수가 될 때마다 늘어납니다. 0이 ${k}개인 n은 ${list[0]}부터 ${list[list.length - 1]}까지 ${list.length}개입니다.` : `0의 개수는 25의 배수에서 한꺼번에 2개 이상 늘어 ${k}개가 되는 n은 없습니다 — 0개입니다.`,
        family: "fz-how-many", meta: { k }
      });
      if (!list.length) continue;
      return problem({
        prompt: kind === "smallest" ? `n!을 계산했을 때 끝자리에 연속하는 0이 ${k}개였습니다. 가장 작은 n을 구하세요.` : `(n! − 1)을 계산했을 때 끝자리에 연속하는 9가 ${k}개였습니다. 가장 작은 n을 구하세요.`, subtype: "factorial", html: "",
        answer: `${list[0]}`, solution: `${kind === "nines" ? `n!의 끝의 0이 ${k}개면 n! − 1의 끝은 9가 ${k}개입니다. ` : ""}5의 개수를 세어 보면 ${list[0] - 1}!까지는 ${zeros(list[0] - 1)}개, ${list[0]}!에서 처음으로 ${k}개가 되므로 n = ${list[0]}입니다.`,
        family: `fz-${kind}`, meta: { k }
      });
    }
  }
  const p = sample([2, 3, 7]), n = randomInt(10, 60);
  let e = 0; for (let x = p; x <= n; x *= p) e += Math.floor(n / x);
  return problem({
    prompt: `${n}!을 ${p}로 계속 나눌 때, 몇 번까지 나누어떨어지나요?`, subtype: "factorial", html: "",
    answer: `${e}번`, solution: `1부터 ${n}까지에서 ${p}의 배수, ${p * p}의 배수, … 의 개수를 더합니다: ${(() => { const out = []; for (let x = p; x <= n; x *= p) out.push(`${n} ÷ ${x}의 몫 ${Math.floor(n / x)}`); return out.join(", "); })()} — 합 ${e}번입니다.`,
    family: "fz-power", meta: { p, n }
  });
}

// ════ 2단원 최대공약수와 최소공배수 ════
function c3GcdLcmPair({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "productLcm" : sample(["productLcm", "productGcd", "sumGcd", "diffLcm", "gcdMultiple", "fracMultiply"]);
  for (let tries = 0; tries < 300; tries += 1) {
    const G = randomInt(2, 15), a = randomInt(1, 12), b = randomInt(a + 1, 15);
    if (gcd(a, b) !== 1) continue;
    const A = G * a, B = G * b, L = G * a * b;
    if (kind === "productLcm" || kind === "productGcd") {
      if (A < 10 || B > 99) continue;
      const pairs = range(10, 99).flatMap((x) => range(x, 99).map((y) => [x, y])).filter(([x, y]) => x * y === A * B && (kind === "productLcm" ? lcm(x, y) === L : gcd(x, y) === G));
      if (pairs.length !== 1) continue;
      return problem({
        prompt: `두 자리 자연수 A, B(A < B)의 곱이 ${A * B}이고 ${kind === "productLcm" ? `최소공배수가 ${L}` : `최대공약수가 ${G}`}입니다. A와 B를 구하세요.`, subtype: "gcdlcm", html: "",
        answer: `A = ${A}, B = ${B}`, solution: `(최대공약수) × (최소공배수) = A × B입니다. ${kind === "productLcm" ? `최대공약수 = ${A * B} ÷ ${L} = ${G}` : `최소공배수 = ${A * B} ÷ ${G} = ${L}`}이고 A = ${G} × □, B = ${G} × △(서로소)에서 □ × △ = ${a * b}, 두 자리가 되는 짝은 □ = ${a}, △ = ${b}뿐이라 A = ${A}, B = ${B}입니다.`,
        family: `glp-${kind}`, meta: { A, B }
      });
    }
    if (kind === "sumGcd") {
      if (A < 10 || B > 99) continue;
      const S = A + B, pairs = range(10, 99).flatMap((x) => range(x + 1, 99).map((y) => [x, y])).filter(([x, y]) => x + y === S && gcd(x, y) === G);
      if (!pairs.length || pairs.length > 3) continue;
      return problem({
        prompt: `두 자리 자연수 A, B(A < B)의 합이 ${S}이고 최대공약수가 ${G}입니다. 이런 (A, B)를 모두 구하세요.`, subtype: "gcdlcm", html: "",
        answer: pairs.map(([x, y]) => `(${x}, ${y})`).join(", "), solution: `A = ${G} × □, B = ${G} × △(□, △는 서로소)라 하면 □ + △ = ${S / G}입니다. 서로소이고 A, B가 두 자리가 되는 짝을 찾으면 ${pairs.map(([x, y]) => `(${x}, ${y})`).join(", ")}입니다.`,
        family: "glp-sum-gcd", meta: { S, G }
      });
    }
    if (kind === "diffLcm") {
      const D = B - A, pairs = range(1, 400).filter((x) => lcm(x, x + D) === L).map((x) => [x, x + D]);
      if (pairs.length !== 1 || L > 400) continue;
      return problem({
        prompt: `두 자연수 A, B(A < B)의 차가 ${D}이고 최소공배수가 ${L}입니다. A와 B를 구하세요.`, subtype: "gcdlcm", html: "",
        answer: `A = ${A}, B = ${B}`, solution: `최대공약수 G는 두 수의 차 ${D}의 약수입니다. A = G × □, B = G × △, 최소공배수 G × □ × △ = ${L}, G × (△ − □) = ${D}를 함께 만족하는 것은 G = ${G}, □ = ${a}, △ = ${b} — A = ${A}, B = ${B}입니다.`,
        family: "glp-diff-lcm", meta: { A, B }
      });
    }
    if (kind === "gcdMultiple") {
      const base = G * a, m = sample([7, 11, 13, 17]), list = range(10, 99).filter((x) => gcd(base, x) === G && (base + x) % m === 0);
      if (list.length !== 1) continue;
      return problem({
        prompt: `${base}와 두 자리 자연수 N의 최대공약수가 ${G}이고, ${base} + N이 ${m}의 배수입니다. N을 구하세요.`, subtype: "gcdlcm", html: "",
        answer: `${list[0]}`, solution: `최대공약수가 ${G}이려면 N은 ${G}의 배수이고 N ÷ ${G}는 ${base / G}와 서로소여야 합니다. ${base} + N이 ${m}의 배수가 되는 두 자리 ${G}의 배수 가운데 이 조건을 만족하는 것은 ${list[0]}뿐입니다.`,
        family: "glp-gcd-multiple", meta: { base, G, m }
      });
    }
    // fracMultiply: 두 분수 p1/q1, p2/q2 어느 것에 곱해도 자연수가 되는 가장 작은 분수 = lcm(q1,q2)/gcd(p1,p2)
    const q1 = randomInt(4, 20), p1 = randomInt(2, 30), q2 = randomInt(4, 20), p2 = randomInt(2, 30);
    if (gcd(p1, q1) !== 1 || gcd(p2, q2) !== 1 || q1 === q2 || gcd(p1, p2) < 2) continue;
    const Lq = lcm(q1, q2), Gp = gcd(p1, p2), ans = q(Lq, Gp);
    return problem({
      prompt: `두 분수 ${p1}/${q1}, ${p2}/${q2}의 어느 것에 곱해도 자연수가 되는 분수 가운데 가장 작은 분수를 구하세요.`, subtype: "gcdlcm", html: "",
      answer: frText(ans), solution: `곱해서 자연수가 되려면 곱하는 분수의 분자는 두 분모 ${q1}, ${q2}의 공배수, 분모는 두 분자 ${p1}, ${p2}의 공약수여야 합니다. 가장 작으려면 (최소공배수 ${Lq}) ÷ (최대공약수 ${Gp}) = ${frText(ans)}입니다.`,
      family: "glp-frac", meta: { p1, q1, p2, q2 }
    });
  }
  return c3GcdLcmPair({ difficulty: 1 });
}

// 최소공배수로 다시 만나기(주기)
function c3LcmCycle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "meet" : sample(["meet", "lights", "rest", "gears", "trains", "cube", "groups"]);
  if (kind === "cube") {
    const d = [randomInt(2, 9), randomInt(2, 9), randomInt(2, 9)], side = lcm(lcm(d[0], d[1]), d[2]);
    if (side > 60 || new Set(d).size < 2) return c3LcmCycle({ difficulty });
    const count = (side / d[0]) * (side / d[1]) * (side / d[2]);
    return problem({
      prompt: `가로 ${d[0]}cm, 세로 ${d[1]}cm, 높이 ${d[2]}cm인 직육면체 벽돌을 같은 방향으로 빈틈없이 쌓아 되도록 작은 정육면체를 만들려고 합니다. 정육면체의 한 모서리와 필요한 벽돌의 수를 구하세요.`, subtype: "lcm", html: "",
      answer: `${side}cm, ${count}개`, solution: `정육면체의 한 모서리는 ${d.join(", ")}의 공배수여야 하고 가장 작게는 최소공배수 ${side}cm입니다. 벽돌은 가로로 ${side / d[0]}개, 세로로 ${side / d[1]}개, 높이로 ${side / d[2]}개라 ${side / d[0]} × ${side / d[1]} × ${side / d[2]} = ${count}개입니다.`,
      family: "lc-cube", meta: { d: d.join(",") }
    });
  }
  if (kind === "groups") {
    const g = [randomInt(3, 6), randomInt(4, 8), randomInt(5, 9)], L = lcm(lcm(g[0], g[1]), g[2]), r = randomInt(1, Math.min(...g) - 1);
    const lo = randomInt(2, 6) * 10, hi = lo + randomInt(4, 9) * 10, list = range(lo, hi).filter((n) => g.every((x) => n % x === r));
    if (list.length !== 1 || new Set(g).size < 3) return c3LcmCycle({ difficulty });
    return problem({
      prompt: `어느 모임의 사람들이 ${g[0]}명씩, ${g[1]}명씩, ${g[2]}명씩 짝을 지어 보았더니 언제나 ${r}명이 남았습니다. 사람은 ${lo}명보다 많고 ${hi}명보다 적습니다. 모두 몇 명인가요?`, subtype: "lcm", html: "",
      answer: `${list[0]}명`, solution: `남는 ${r}명을 빼면 ${g.join(", ")}의 공배수 — ${L}의 배수입니다. 그래서 사람 수는 ${L} × □ + ${r}이고, ${lo}명보다 많고 ${hi}명보다 적은 것은 ${list[0]}명입니다.`,
      family: "lc-groups", meta: { g: g.join(","), r, lo, hi }
    });
  }
  if (kind === "meet") {
    const ts = [randomInt(3, 12), randomInt(4, 15), randomInt(6, 20)].map((x) => x * sample([1, 2])), L = lcm(lcm(ts[0], ts[1]), ts[2]);
    if (L > 600) return c3LcmCycle({ difficulty });
    const T = randomInt(15, 40) * 60;
    return problem({
      prompt: `원 둘레를 같은 방향으로 도는 세 점 A, B, C가 한 바퀴를 도는 데 각각 ${ts[0]}초, ${ts[1]}초, ${ts[2]}초 걸립니다. 세 점이 출발점 P를 동시에 지난 뒤 처음으로 다시 P에서 함께 만나는 것은 몇 초 뒤인가요? 또 ${T / 60}분 동안(처음 출발은 빼고) P를 동시에 지나는 것은 몇 번인가요?`, subtype: "lcm", html: "",
      answer: `${L}초 뒤, ${Math.floor(T / L)}번`, solution: `세 점이 P에 오는 때는 각자 한 바퀴 시간의 배수이므로 함께 오는 때는 ${ts.join(", ")}의 최소공배수 ${L}초마다입니다. ${T}초 동안은 ${T} ÷ ${L}의 몫 ${Math.floor(T / L)}번입니다.`,
      family: "lc-meet", meta: { ts: ts.join(","), T }
    });
  }
  if (kind === "lights") {
    const a = randomInt(3, 12), a0 = randomInt(2, 8), b = randomInt(3, 12), b0 = randomInt(2, 8), pa = a + a0, pb = b + b0, L = lcm(pa, pb);
    if (L > 200) return c3LcmCycle({ difficulty });
    let both = 0; for (let t = 0; t < L; t += 1) if (t % pa < a && t % pb < b) both += 1;
    return problem({
      prompt: `전구 A는 ${a}초 켜졌다가 ${a0}초 꺼지기를, 전구 B는 ${b}초 켜졌다가 ${b0}초 꺼지기를 되풀이합니다. 두 전구를 동시에 켠 뒤 처음 ${L}초 동안 두 전구가 함께 켜져 있는 시간은 모두 몇 초인가요?`, subtype: "lcm", html: "",
      answer: `${both}초`, solution: `A는 ${pa}초, B는 ${pb}초마다 같은 모양이 되풀이되어 ${L}초(최소공배수)가 지나면 처음과 같아집니다. 그 안에서 1초씩 짚어 두 전구가 모두 켜진 초를 세면 ${both}초입니다.`,
      family: "lc-lights", meta: { a, a0, b, b0 }
    });
  }
  if (kind === "rest") {
    const w1 = randomInt(3, 6), r1 = randomInt(1, 2), w2 = randomInt(2, 7), r2 = randomInt(1, 3), p1 = w1 + r1, p2 = w2 + r2, L = lcm(p1, p2), D = 365;
    let both = 0; for (let d = 0; d < D; d += 1) if (d % p1 >= w1 && d % p2 >= w2) both += 1;
    let per = 0; for (let d = 0; d < L; d += 1) if (d % p1 >= w1 && d % p2 >= w2) per += 1;
    return problem({
      prompt: `갑은 ${w1}일 일하고 ${r1}일 쉬고, 을은 ${w2}일 일하고 ${r2}일 쉽니다. 두 사람이 같은 날 일을 시작했다면 그날부터 ${D}일 동안 두 사람이 함께 쉬는 날은 모두 며칠인가요?`, subtype: "lcm", html: "",
      answer: `${both}일`, solution: `갑은 ${p1}일, 을은 ${p2}일마다 같은 차례가 되풀이되어 ${L}일마다 처음과 같아집니다. ${L}일 안에서 함께 쉬는 날은 ${per}일이고, ${D}일 = ${L} × ${Math.floor(D / L)} + ${D % L}일이라 ${per} × ${Math.floor(D / L)} + (남은 ${D % L}일 안의 함께 쉬는 날) = ${both}일입니다.`,
      family: "lc-rest", meta: { w1, r1, w2, r2 }
    });
  }
  if (kind === "gears") {
    const t = [randomInt(12, 40), randomInt(12, 40), randomInt(12, 40)], L = lcm(lcm(t[0], t[1]), t[2]);
    if (L > 2000) return c3LcmCycle({ difficulty });
    return problem({
      prompt: `톱니 수가 ${t[0]}개, ${t[1]}개, ${t[2]}개인 톱니바퀴 A, B, C가 차례로 맞물려 돌고 있습니다. 처음 맞물린 톱니끼리 다시 동시에 맞물리려면 A는 적어도 몇 바퀴 돌아야 하나요?`, subtype: "lcm", html: "",
      answer: `${L / t[0]}바퀴`, solution: `맞물려 지나간 톱니 수는 세 바퀴 모두 같습니다. 그 수가 ${t.join(", ")}의 공배수여야 하므로 가장 적게는 최소공배수 ${L}개 — A는 ${L} ÷ ${t[0]} = ${L / t[0]}바퀴입니다.`,
      family: "lc-gears", meta: { t: t.join(",") }
    });
  }
  const a = randomInt(6, 20), b = randomInt(8, 25), L = lcm(a, b), h = randomInt(7, 9), endH = h + randomInt(4, 8), mins = (endH - h) * 60, cnt = Math.floor(mins / L) + 1;
  return problem({
    prompt: `어느 역에서 전철은 오전 ${h}시부터 ${a}분마다, 기차는 오전 ${h}시부터 ${b}분마다 떠납니다. 오전 ${h}시부터 ${endH > 12 ? `오후 ${endH - 12}시` : `오전 ${endH}시`}까지 전철과 기차가 동시에 떠나는 것은 몇 번인가요(${h}시 정각 포함)?`, subtype: "lcm", html: "",
    answer: `${cnt}번`, solution: `동시에 떠나는 때는 ${a}와 ${b}의 최소공배수 ${L}분마다입니다. ${mins}분 동안 0분, ${L}분, …으로 ${mins} ÷ ${L}의 몫 ${Math.floor(mins / L)}에 처음 한 번을 더해 ${cnt}번입니다.`,
    family: "lc-trains", meta: { a, b, mins }
  });
}

// 유클리드 호제법과 최대공약수 활용
function c3EuclidGcd({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "euclid" : sample(["euclid", "reduce", "sameRem", "withRem", "share", "posts", "fillBox"]);
  if (kind === "fillBox") {
    const g = randomInt(3, 12), m = [randomInt(2, 7), randomInt(2, 7), randomInt(2, 7)];
    if (gcd(gcd(m[0], m[1]), m[2]) !== 1) return c3EuclidGcd({ difficulty });
    const box = m.map((x) => x * g);
    return problem({
      prompt: `가로 ${box[0]}cm, 세로 ${box[1]}cm, 높이 ${box[2]}cm인 상자를 같은 크기의 정육면체 벽돌로 빈틈없이 채우려고 합니다. 벽돌을 되도록 크게 할 때 벽돌의 한 모서리와 필요한 벽돌의 수를 구하세요.`, subtype: "euclid", html: "",
      answer: `${g}cm, ${m[0] * m[1] * m[2]}개`, solution: `벽돌의 한 모서리는 ${box.join(", ")}을 모두 나누어야 하고 가장 크게는 최대공약수 ${g}cm입니다. 벽돌은 ${m[0]} × ${m[1]} × ${m[2]} = ${m[0] * m[1] * m[2]}개입니다.`,
      family: "eu-fill-box", meta: { box: box.join(",") }
    });
  }
  if (kind === "euclid" || kind === "reduce") {
    for (let tries = 0; tries < 50; tries += 1) {
      const g = randomInt(7, 41), a = randomInt(10, 60), b = randomInt(10, 60);
      if (gcd(a, b) !== 1 || a === b) continue;
      const A = g * Math.max(a, b), B = g * Math.min(a, b), steps = [];
      let x = A, y = B; while (y) { steps.push(`${x} = ${y} × ${Math.floor(x / y)} + ${x % y}`); [x, y] = [y, x % y]; }
      return kind === "euclid" ? problem({
        prompt: `유클리드 호제법으로 ${A}와 ${B}의 최대공약수를 구하세요.`, subtype: "euclid", html: "",
        answer: `${g}`, solution: `큰 수를 작은 수로 나눈 나머지로 바꾸기를 되풀이합니다: ${steps.join(", ")}. 나누어떨어질 때 나눈 수 ${g}가 최대공약수입니다.`,
        family: "eu-euclid", meta: { A, B }
      }) : problem({
        prompt: `${B}/${A}를 기약분수로 나타내세요.`, subtype: "euclid", html: "",
        answer: `${Math.min(a, b)}/${Math.max(a, b)}`, solution: `유클리드 호제법으로 최대공약수를 구하면 ${steps.join(", ")} — ${g}입니다. 분자·분모를 ${g}로 나누어 ${Math.min(a, b)}/${Math.max(a, b)}입니다.`,
        family: "eu-reduce", meta: { A, B }
      });
    }
  }
  if (kind === "sameRem") {
    const g = randomInt(6, 30), x = randomInt(100, 400), d = g * randomInt(2, 9), y = x + d, divs = range(2, d).filter((n) => d % n === 0);
    return problem({
      prompt: `${x}와 ${y}를 어떤 자연수 n(2 이상)으로 나눈 나머지가 같습니다. 이런 n은 모두 몇 개인가요?`, subtype: "euclid", html: "",
      answer: `${divs.length}개`, solution: `나머지가 같으면 두 수의 차 ${y} − ${x} = ${d}가 n으로 나누어떨어집니다. ${d} = ${factorText(d)}의 약수 가운데 2 이상인 것은 ${divs.join(", ")} — ${divs.length}개입니다.`,
      family: "eu-same-rem", meta: { x, y }
    });
  }
  if (kind === "withRem") {
    for (let tries = 0; tries < 80; tries += 1) {
      const n = randomInt(6, 25), rs = [randomInt(1, n - 1), randomInt(1, n - 1), randomInt(1, n - 1)], ks = [randomInt(3, 9), randomInt(4, 10), randomInt(5, 12)], xs = ks.map((k, i) => n * k + rs[i]);
      const g = xs.reduce((s, x, i) => gcd(s, x - rs[i]), 0), cands = range(Math.max(...rs) + 1, 500).filter((m) => xs.every((x, i) => x % m === rs[i]));
      if (cands.length !== 1) continue;
      return problem({
        prompt: `어떤 자연수로 ${xs[0]}을 나누면 ${rs[0]}이 남고, ${xs[1]}을 나누면 ${rs[1]}가 남고, ${xs[2]}를 나누면 ${rs[2]}가 남습니다. 이런 수 가운데 가장 큰 수를 구하세요.`, subtype: "euclid", html: "",
        answer: `${cands[0]}`, solution: `나머지를 빼면 ${xs.map((x, i) => x - rs[i]).join(", ")}이 모두 나누어떨어집니다. 그 최대공약수는 ${g}이고, 나누는 수는 나머지 ${Math.max(...rs)}보다 커야 하므로 ${cands[0]}입니다.`,
        family: "eu-with-rem", meta: { xs: xs.join(","), rs: rs.join(",") }
      });
    }
  }
  if (kind === "share") {
    const g = randomInt(6, 20), ms = [randomInt(3, 9), randomInt(3, 9), randomInt(3, 9)], items = ms.map((m) => m * g);
    if (gcd(gcd(ms[0], ms[1]), ms[2]) !== 1) return c3EuclidGcd({ difficulty });
    return problem({
      prompt: `공책 ${items[0]}권, 연필 ${items[1]}자루, 지우개 ${items[2]}개를 남김없이 되도록 많은 학생에게 똑같이 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있고, 한 학생이 공책을 몇 권 받나요?`, subtype: "euclid", html: "",
      answer: `${g}명, 공책 ${ms[0]}권`, solution: `학생 수는 ${items.join(", ")}의 공약수여야 하고 되도록 많아야 하므로 최대공약수 ${g}명입니다. 공책은 ${items[0]} ÷ ${g} = ${ms[0]}권씩입니다.`,
      family: "eu-share", meta: { items: items.join(",") }
    });
  }
  const g = randomInt(4, 20), a = randomInt(3, 9), b = randomInt(2, 8);
  if (gcd(a, b) !== 1) return c3EuclidGcd({ difficulty });
  const W = g * a, H = g * b;
  return problem({
    prompt: `가로 ${W}m, 세로 ${H}m인 직사각형 땅의 둘레에 같은 간격으로 말뚝을 박으려고 합니다. 네 모퉁이에는 반드시 박고 말뚝 수는 되도록 적게 할 때, 말뚝 사이의 간격과 말뚝의 수를 구하세요.`, subtype: "euclid", html: "",
    answer: `${g}m, ${2 * (a + b)}개`, solution: `모퉁이에 박으려면 간격이 ${W}와 ${H}의 공약수여야 하고, 말뚝이 적으려면 간격이 가장 커야 하므로 최대공약수 ${g}m입니다. 둘레 ${2 * (W + H)}m를 ${g}m씩 나누면 말뚝 ${2 * (a + b)}개입니다(둘레가 닫힌 고리라 간격 수 = 말뚝 수).`,
    family: "eu-posts", meta: { W, H }
  });
}

// ════ 3단원 상대속도와 따라잡기 ════
const signed = (v) => (v < 0 ? `(−${-v})` : `${v}`);
const xMinus = (a) => (a < 0 ? `x + ${-a}` : a === 0 ? "x" : `x − ${a}`);
function c3LinearEquation({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "solve" : sample(["solve", "bracket", "fraction", "param", "condition"]);
  const x = randomInt(-9, 12);
  if (kind === "solve") {
    let a = randomInt(2, 9), c = randomInt(1, 9); if (a === c) c += 1;
    const b = randomInt(-15, 15), d = a * x + b - c * x;
    return problem({
      prompt: `방정식 ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${c}x ${d < 0 ? "−" : "+"} ${Math.abs(d)}을 푸세요.`, subtype: "equation", html: "",
      answer: `x = ${x}`, solution: `양변에서 ${coef(c)}를 빼고 ${signed(b)}를 빼면(등식의 성질) ${coef(a - c)} = ${d - b}${a - c === 1 ? "" : `, 양변을 ${signed(a - c)}로 나누어 x = ${x}`}입니다.`,
      family: "eq-solve", meta: { a, b, c, d, x }
    });
  }
  if (kind === "bracket") {
    const a = randomInt(2, 6), b = randomInt(1, 9), c = randomInt(2, 6), d = randomInt(1, 9);
    if (a === c) return c3LinearEquation({ difficulty });
    const rhs = a * (x + b) - c * (x - d);
    return problem({
      prompt: `방정식 ${a}(x + ${b}) − ${c}(x − ${d}) = ${rhs}을 푸세요.`, subtype: "equation", html: "",
      answer: `x = ${x}`, solution: `괄호를 풀면(분배법칙) ${a}x + ${a * b} − ${c}x + ${c * d} = ${rhs}, ${coef(a - c)} = ${rhs - a * b - c * d}${a - c === 1 ? "" : `, x = ${x}`}입니다.`,
      family: "eq-bracket", meta: { a, b, c, d, x }
    });
  }
  if (kind === "fraction") {
    const p = sample([2, 3, 4, 5]), r = sample([3, 4, 6]), xx = p * r * randomInt(-2, 3);
    const rhs = q(xx, p).add(q(xx, r));
    if (!rhs.int) return c3LinearEquation({ difficulty });
    return problem({
      prompt: `방정식 x/${p} + x/${r} = ${rhs.n}을 푸세요.`, subtype: "equation", html: "",
      answer: `x = ${xx}`, solution: `양변에 ${lcm(p, r)}를 곱하면 ${lcm(p, r) / p}x + ${lcm(p, r) / r}x = ${rhs.n * lcm(p, r)}, ${lcm(p, r) / p + lcm(p, r) / r}x = ${rhs.n * lcm(p, r)}, x = ${xx}입니다.`,
      family: "eq-fraction", meta: { p, r, xx }
    });
  }
  if (kind === "param") {
    const a = randomInt(2, 7), s = randomInt(-5, 8), b = randomInt(1, 9), k = a * s - b;
    return problem({
      prompt: `x에 관한 방정식 ${a}x − k = ${b}의 해가 x = ${s}일 때 k의 값을 구하세요.`, subtype: "equation", html: "",
      answer: `k = ${k}`, solution: `해를 넣으면 ${a} × ${signed(s)} − k = ${b}, k = ${a * s} − ${b} = ${k}입니다.`,
      family: "eq-param", meta: { a, s, b }
    });
  }
  const c = randomInt(2, 8), d = randomInt(1, 9), which = sample(["many", "none"]);
  return problem({
    prompt: `x에 관한 방정식 ax + b = ${c}x + ${d}의 해가 ${which === "many" ? "무수히 많을" : "없을"} 때 a, b의 조건을 구하세요.`, subtype: "equation", html: "",
    answer: which === "many" ? `a = ${c}, b = ${d}` : `a = ${c}, b ≠ ${d}`,
    solution: `옮기면 (a − ${c})x = ${d} − b입니다. ${which === "many" ? `x에 어떤 수를 넣어도 맞으려면 0 × x = 0 — a = ${c}, b = ${d}` : `해가 없으려면 0 × x = (0이 아닌 수) — a = ${c}, b ≠ ${d}`}입니다.`,
    family: `eq-${which}`, meta: { c, d }
  });
}

// 일차방정식의 활용(나누어 주기·미지수 정하기)
function c3EquationWord({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "share" : sample(["share", "bags", "chain", "angles", "exchange", "classes", "trees"]);
  if (kind === "trees") {
    const [g1, g2] = sample([[3, 4], [4, 5], [4, 6], [5, 6], [2, 3], [6, 8]]), k = randomInt(4, 12), L = lcm(g1, g2) * k, more = randomInt(2, 9), fewer = L / g1 - L / g2 - more;
    if (fewer < 1) return c3EquationWord({ difficulty });
    return problem({
      prompt: `둥근 연못 둘레에 같은 간격으로 나무를 심으려고 합니다. ${g2}m 간격으로 심으면 나무가 ${more}그루 남고, ${g1}m 간격으로 심으면 ${fewer}그루 모자랍니다. 연못의 둘레는 몇 m인가요?`, subtype: "word", html: "",
      answer: `${L}m`, solution: `둘레를 x m라 하면 둘레가 닫힌 고리라 심는 나무 수 = 둘레 ÷ 간격입니다. 가진 나무는 x/${g2} + ${more} = x/${g1} − ${fewer}, 양변에 ${lcm(g1, g2)}를 곱해 풀면 x = ${L}입니다.`,
      family: "ew-trees", meta: { g1, g2, more, fewer }
    });
  }
  if (kind === "share") {
    const n = randomInt(5, 20), a = randomInt(3, 8), b = a + randomInt(1, 3), left = randomInt(1, 15), total = a * n + left, short = b * n - total;
    if (short <= 0) return c3EquationWord({ difficulty });
    return problem({
      prompt: `사탕을 친구들에게 ${a}개씩 나누어 주면 ${left}개가 남고, ${b}개씩 나누어 주면 ${short}개가 모자랍니다. 친구들은 몇 명이고 사탕은 몇 개인가요?`, subtype: "word", html: "",
      answer: `${n}명, ${total}개`, solution: `친구를 x명이라 하면 사탕은 ${a}x + ${left} = ${b}x − ${short}입니다. ${b - a}x = ${left + short}, x = ${n}명, 사탕은 ${a} × ${n} + ${left} = ${total}개입니다.`,
      family: "ew-share", meta: { n, a, b, left, short }
    });
  }
  if (kind === "bags") {
    const n = randomInt(5, 14), a = randomInt(6, 12), r = randomInt(1, a - 1), total = a * (n - 2) + r, b = a - randomInt(1, 3), left = total - b * n;
    if (left < 1) return c3EquationWord({ difficulty });
    return problem({
      prompt: `구슬을 주머니에 ${b}개씩 넣으면 구슬 ${left}개가 남습니다. ${a}개씩 넣으면 빈 주머니가 하나 남고, 마지막으로 넣은 주머니에는 ${r}개만 들어갑니다. 주머니와 구슬은 각각 몇 개인가요?`, subtype: "word", html: "",
      answer: `주머니 ${n}개, 구슬 ${total}개`, solution: `주머니를 x개라 하면 구슬은 ${b}x + ${left}개입니다. ${a}개씩 넣으면 가득 찬 주머니가 x − 2개, ${r}개 든 주머니가 1개라 ${a}(x − 2) + ${r}개입니다. ${b}x + ${left} = ${a}x − ${2 * a - r}에서 ${a - b}x = ${left + 2 * a - r}, x = ${n} — 주머니 ${n}개, 구슬 ${total}개입니다.`,
      family: "ew-bags", meta: { n, a, b, r }
    });
  }
  if (kind === "chain") {
    const c = randomInt(2, 12), m1 = randomInt(2, 4), k1 = randomInt(1, 6), m2 = randomInt(2, 3), k2 = randomInt(1, 6), b = m1 * c + k1, a = m2 * b + k2, S = a + b + c;
    return problem({
      prompt: `세 수 가, 나, 다가 있습니다. 가는 나의 ${m2}배보다 ${k2} 크고, 나는 다의 ${m1}배보다 ${k1} 큽니다. 세 수의 합이 ${S}일 때 가는 얼마인가요?`, subtype: "word", html: "",
      answer: `${a}`, solution: `가장 작은 다를 x로 두면(미지수는 가장 작은 것으로) 나 = ${m1}x + ${k1}, 가 = ${m2}(${m1}x + ${k1}) + ${k2} = ${m1 * m2}x + ${m2 * k1 + k2}입니다. 합 ${1 + m1 + m1 * m2}x + ${k1 + m2 * k1 + k2} = ${S}, x = ${c}, 가 = ${a}입니다.`,
      family: "ew-chain", meta: { a, b, c }
    });
  }
  if (kind === "angles") {
    const p = randomInt(2, 3), d = randomInt(2, 12) * 2, rest = 180 - d;
    if (rest % (p + 2)) return c3EquationWord({ difficulty });
    const x = rest / (p + 2);
    return problem({
      prompt: `삼각형 ABC에서 ∠B는 ∠A보다 ${d}° 크고, ∠C는 ∠A의 ${p}배입니다. ∠C의 크기를 구하세요.`, subtype: "word", html: "",
      answer: `${p * x}°`, solution: `기준이 되는 ∠A를 x°로 두면 ∠B = x + ${d}, ∠C = ${p}x입니다. 세 각의 합 ${p + 2}x + ${d} = 180, x = ${x}, ∠C = ${p * x}°입니다.`,
      family: "ew-angles", meta: { p, d }
    });
  }
  if (kind === "exchange") {
    const B = randomInt(6, 20), give = randomInt(2, 6), A = B + 2 * give, dc = sample([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]), C = B + dc, T = A + B + C;
    return problem({
      prompt: `구슬 ${T}개를 세 사람 A, B, C가 나누어 가졌습니다. A가 B에게 ${give}개를 주면 두 사람의 구슬 수가 같아지고, C는 B보다 ${dc >= 0 ? `${dc}개 많습니다` : `${-dc}개 적습니다`}. A가 가진 구슬은 몇 개인가요?`, subtype: "word", html: "",
      answer: `${A}개`, solution: `B를 x개로 두면, 주고받은 뒤 같아지려면 처음 차가 ${give} × 2 = ${2 * give}개이므로 A = x + ${2 * give}, C = ${dc >= 0 ? `x + ${dc}` : `x − ${-dc}`}입니다. 3x + ${2 * give + dc} = ${T}, x = ${B}, A = ${A}개입니다.`,
      family: "ew-exchange", meta: { T, give, B, dc }
    });
  }
  const n = randomInt(25, 40), d1 = randomInt(1, 4), d2 = randomInt(1, 4), d3 = randomInt(1, 4), total = n + (n + d1) + (n - d2) + (n + d3);
  return problem({
    prompt: `한 학년 학생 ${total}명이 네 반으로 나뉘어 있습니다. 2반은 1반보다 ${d1}명 많고, 3반은 1반보다 ${d2}명 적고, 4반은 1반보다 ${d3}명 많습니다. 1반은 몇 명인가요?`, subtype: "word", html: "",
    answer: `${n}명`, solution: `1반을 x명으로 두면 x + (x + ${d1}) + (x − ${d2}) + (x + ${d3}) = ${total}, 4x + ${d1 - d2 + d3} = ${total}, x = ${n}명입니다.`,
    family: "ew-classes", meta: { n, d1, d2, d3, total }
  });
}

// 상대속도와 따라잡기
function c3RelativeSpeed({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["chase", "toward"]) : sample(["chase", "toward", "circle", "boat", "candle", "tanks", "head", "save"]);
  if (kind === "save") {
    const t = randomInt(3, 12), a = randomInt(3, 9) * 1000, b = a + randomInt(1, 4) * 500, A0 = randomInt(10, 40) * 1000, B0 = A0 - (b - a) * t;
    if (B0 < 0) return c3RelativeSpeed({ difficulty });
    return problem({
      prompt: `가은이는 저금통에 ${A0}원이 있고 지금부터 한 달에 ${a}원씩, 나은이는 ${B0}원이 있고 한 달에 ${b}원씩 저금합니다. 두 사람의 저금액이 같아지는 것은 몇 달 뒤인가요?`, subtype: "speed", html: "",
      answer: `${t}달 뒤`, solution: `처음 차 ${A0 - B0}원이 한 달마다 ${b} − ${a} = ${b - a}원씩 줄어듭니다(따라잡기와 같은 생각). ${A0 - B0} ÷ ${b - a} = ${t}달입니다.`,
      family: "rs-save", meta: { A0, B0, a, b }
    });
  }
  if (kind === "chase" || kind === "toward") {
    const v1 = randomInt(5, 15) * 10, v2 = randomInt(3, 12) * 10, t = randomInt(3, 15);
    if (kind === "chase" && v1 <= v2) return c3RelativeSpeed({ difficulty });
    const D = kind === "chase" ? (v1 - v2) * t : (v1 + v2) * t;
    return problem({
      prompt: kind === "chase" ? `동생이 1분에 ${v2}m씩 걸어 출발한 뒤 동생보다 ${D}m 뒤에서 형이 1분에 ${v1}m씩 같은 방향으로 따라갑니다. 형이 동생을 따라잡는 것은 몇 분 뒤인가요?` : `${D}m 떨어진 두 사람이 마주 보고 동시에 출발해 한 사람은 1분에 ${v1}m, 다른 사람은 1분에 ${v2}m씩 걷습니다. 두 사람이 만나는 것은 몇 분 뒤인가요?`,
      subtype: "speed", html: "", answer: `${t}분 뒤`,
      solution: kind === "chase" ? `같은 방향이면 1분마다 사이가 ${v1} − ${v2} = ${v1 - v2}m씩 줄어듭니다(상대속도). ${D} ÷ ${v1 - v2} = ${t}분입니다.` : `마주 보면 1분마다 ${v1} + ${v2} = ${v1 + v2}m씩 가까워집니다. ${D} ÷ ${v1 + v2} = ${t}분입니다.`,
      family: `rs-${kind}`, meta: { v1, v2, t }
    });
  }
  if (kind === "circle") {
    const v1 = randomInt(6, 15) * 10, v2 = randomInt(3, 9) * 10, C = v1 > v2 ? lcm(v1 + v2, v1 - v2) * sample([1, 2]) : 0, same = q(C, v1 - v2 || 1), opp = q(C, v1 + v2);
    if (v1 <= v2 || C > 6000) return c3RelativeSpeed({ difficulty });
    return problem({
      prompt: `둘레가 ${C}m인 호수의 한 지점에서 형은 1분에 ${v1}m, 동생은 1분에 ${v2}m의 빠르기로 동시에 출발합니다. 반대 방향으로 걸으면 몇 분 뒤에, 같은 방향으로 걸으면 몇 분 뒤에 처음 만나나요?`, subtype: "speed", html: "",
      answer: `반대 방향 ${frText(opp)}분 뒤, 같은 방향 ${frText(same)}분 뒤`, solution: `반대 방향이면 두 사람이 걸은 거리의 합이 둘레 ${C}m일 때: ${C} ÷ (${v1} + ${v2}) = ${frText(opp)}분. 같은 방향이면 형이 동생보다 한 바퀴(${C}m) 더 걸었을 때: ${C} ÷ (${v1} − ${v2}) = ${frText(same)}분입니다.`,
      family: "rs-circle", meta: { v1, v2, C }
    });
  }
  if (kind === "boat") {
    const b = randomInt(8, 20), w = randomInt(1, 4), D = lcm(b - w, b + w) * randomInt(1, 2);
    const up = q(D, b - w), down = q(D, b + w);
    return problem({
      prompt: `잔잔한 물에서 시속 ${b}km로 가는 배가 시속 ${w}km로 흐르는 강의 두 지점(${num(D)}km 떨어짐)을 한 번 오갑니다. 올라갈 때와 내려올 때 걸리는 시간을 각각 구하세요.`, subtype: "speed", html: "",
      answer: `올라갈 때 ${frText(up)}시간, 내려올 때 ${frText(down)}시간`, solution: `거슬러 올라갈 때는 시속 ${b} − ${w} = ${b - w}km, 내려올 때는 시속 ${b} + ${w} = ${b + w}km입니다. ${num(D)} ÷ ${b - w} = ${frText(up)}시간, ${num(D)} ÷ ${b + w} = ${frText(down)}시간입니다.`,
      family: "rs-boat", meta: { b, w, D }
    });
  }
  if (kind === "candle") {
    const t = randomInt(3, 12), r1 = randomInt(1, 3), r2 = r1 + randomInt(1, 3), L1 = r1 * t + randomInt(3, 12), L2 = L1 + (r2 - r1) * t;   // 같아질 때 두 양초 모두 남아 있게(L1 > r1 × t)
    return problem({
      prompt: `길이가 ${L1}cm인 양초는 1분에 ${r1}mm씩, ${L2}cm인 양초는 1분에 ${r2}mm씩 탑니다. 두 양초에 동시에 불을 붙이면 몇 분 뒤에 길이가 같아지나요?`, subtype: "speed", html: "",
      answer: `${t * 10}분 뒤`, solution: `두 양초의 차 ${L2 - L1}cm = ${(L2 - L1) * 10}mm가 1분에 ${r2} − ${r1} = ${r2 - r1}mm씩 줄어듭니다(따라잡기와 같은 생각). ${(L2 - L1) * 10} ÷ ${r2 - r1} = ${t * 10}분입니다.`,
      family: "rs-candle", meta: { L1, L2, r1, r2 }
    });
  }
  if (kind === "tanks") {
    const t = randomInt(3, 15), a = randomInt(2, 6), b = randomInt(1, 5), A0 = randomInt(10, 60), B0 = A0 + (a + b) * t;
    return problem({
      prompt: `물탱크 A에는 ${A0}L, B에는 ${B0}L가 들어 있습니다. 지금부터 A에는 1분에 ${a}L씩 물을 넣고, B에서는 1분에 ${b}L씩 물을 뺍니다. 두 물탱크의 물의 양이 같아지는 것은 몇 분 뒤인가요?`, subtype: "speed", html: "",
      answer: `${t}분 뒤`, solution: `차 ${B0 - A0}L가 1분마다 ${a} + ${b} = ${a + b}L씩 줄어듭니다(한쪽은 늘고 한쪽은 줆 = 마주 보고 다가가기). ${B0 - A0} ÷ ${a + b} = ${t}분입니다.`,
      family: "rs-tanks", meta: { A0, B0, a, b }
    });
  }
  const L = randomInt(10, 40) * 10, Lt = randomInt(10, 30) * 10, v = randomInt(10, 30), t = (L + Lt) / v;
  if (!Number.isInteger(t)) return c3RelativeSpeed({ difficulty });
  return problem({
    prompt: `길이가 ${Lt}m인 기차가 초속 ${v}m로 길이가 ${L}m인 다리를 건넙니다. 기차 머리가 다리에 들어서서 꼬리가 다리를 완전히 빠져나올 때까지 몇 초 걸리나요?`, subtype: "speed", html: "",
    answer: `${t}초`, solution: `머리가 들어설 때부터 꼬리가 나올 때까지 기차는 다리 길이 + 기차 길이 = ${L} + ${Lt} = ${L + Lt}m를 갑니다. ${L + Lt} ÷ ${v} = ${t}초입니다.`,
    family: "rs-train", meta: { L, Lt, v }
  });
}

// ════ 4단원 수직선좌표와 절댓값 ════
function c3CoordinateLine({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["distance", "midpoint", "move"]) : sample(["distance", "midpoint", "divide", "findEnd", "equalGap", "move"]);
  if (kind === "move") {
    const s0 = randomInt(-9, 9), dir = sample(["양", "음"]), amt = sample([-1, 1]) * randomInt(2, 9), end = s0 + (dir === "양" ? amt : -amt);
    return problem({
      prompt: `수직선 위의 ${s0}에서 ${dir}의 방향으로 ${amt}만큼 간 점의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: `${end}`, solution: `${amt < 0 ? `${dir}의 방향으로 ${amt}만큼 가는 것은 반대쪽(${dir === "양" ? "음" : "양"}의 방향)으로 ${-amt}만큼 가는 것입니다. ` : ""}${dir === "양" ? "양의 방향은 더하기" : "음의 방향은 빼기"}라 ${s0} ${dir === "양" ? "+" : "−"} ${signed(amt)} = ${end}입니다.`,
      family: "co-move", meta: { s0, dir, amt }
    });
  }
  const a = randomInt(-15, 10), b = a + randomInt(3, 20);
  if (kind === "distance") return problem({
    prompt: `수직선 위의 두 점 A(${a}), B(${b}) 사이의 거리를 구하세요.`, subtype: "coord", html: "",
    answer: `${b - a}`, solution: `두 점 사이의 거리는 큰 수에서 작은 수를 뺀 값(차의 절댓값)입니다. ${b} − ${signed(a)} = ${b - a}입니다.`,
    family: "co-distance", meta: { a, b }
  });
  if (kind === "midpoint") return problem({
    prompt: `수직선 위의 두 점 A(${a}), B(${b})의 한가운데 점 M의 좌표를 구하세요.`, subtype: "coord", html: "",
    answer: frText(q(a + b, 2)), solution: `M = (${a} + ${b}) ÷ 2 = ${a + b} ÷ 2 = ${frText(q(a + b, 2))}입니다(A에서 거리의 반만큼 오른쪽).`,
    family: "co-mid", meta: { a, b }
  });
  if (kind === "divide") {
    const [m, n] = sample([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4]]), p = q(a * n + b * m, m + n);
    return problem({
      prompt: `수직선 위의 두 점 A(${a}), B(${b})를 이은 선분 위에 AP : PB = ${m} : ${n}인 점 P가 있습니다. P의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: frText(p), solution: `AB = ${b - a}를 ${m} : ${n}으로 나누면 AP = ${b - a} × ${m}/${m + n} = ${frText(q((b - a) * m, m + n))}입니다. P = ${a} + ${frText(q((b - a) * m, m + n))} = ${frText(p)}입니다.`,
      family: "co-divide", meta: { a, b, m, n }
    });
  }
  if (kind === "findEnd") {
    const M = q(a + b, 2);
    if (!M.int) return c3CoordinateLine({ difficulty });
    return problem({
      prompt: `수직선 위의 점 A(${a})와 점 B의 한가운데 점이 M(${M.n})입니다. 점 B의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: `${b}`, solution: `A에서 M까지 ${M.n} − ${signed(a)} = ${M.n - a}만큼 가고, M에서 같은 만큼 더 가면 B입니다. B = ${M.n} + ${M.n - a} = ${b}입니다.`,
      family: "co-find-end", meta: { a, b }
    });
  }
  const k = randomInt(3, 6), g = randomInt(2, 5), start = a, pts = range(0, k).map((i) => start + g * i), which = randomInt(1, k - 1);
  return problem({
    prompt: `수직선 위의 점 ${start}과 점 ${pts[k]} 사이를 ${k}등분하는 점들을 왼쪽부터 차례로 P₁, P₂, …라 할 때 P${"₀₁₂₃₄₅₆₇₈₉"[which]}의 좌표를 구하세요.`, subtype: "coord", html: "",
    answer: `${pts[which]}`, solution: `한 칸 = (${pts[k]} − ${signed(start)}) ÷ ${k} = ${g}입니다. P${"₀₁₂₃₄₅₆₇₈₉"[which]} = ${start} + ${g} × ${which} = ${pts[which]}입니다.`,
    family: "co-equal-gap", meta: { start, g, k, which }
  });
}

function c3AbsoluteValue({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["solve", "count"]) : sample(["solve", "count", "minSum", "minCount", "nested", "compare", "range", "pair", "gauss"]);
  if (kind === "range") {
    const a = randomInt(-4, 3), b = a + randomInt(2, 6), c = b + randomInt(1, 5);
    // a < x < b일 때 |x − a| + |x − b| + |x − c| = (x − a) + (b − x) + (c − x) = −x + (b + c − a)
    const k = b + c - a;
    return problem({
      prompt: `${a} < x < ${b}일 때 |${xMinus(a)}| + |${xMinus(b)}| + |${xMinus(c)}|를 간단히 하세요.`, subtype: "abs", html: "",
      answer: `${k} − x`, solution: `x가 ${a}보다 크므로 |${xMinus(a)}| = ${xMinus(a)}, ${b}보다 작으므로 |${xMinus(b)}| = ${b} − x, ${c}보다도 작으므로 |${xMinus(c)}| = ${c} − x입니다. 모두 더하면 ${k} − x입니다.`,
      family: "ab-range", meta: { a, b, c }
    });
  }
  if (kind === "pair") {
    const k = randomInt(2, 8), m = randomInt(1, 12), list = [...new Set([k, -k].flatMap((b) => [m - b, -m - b]))].sort((x, y) => x - y);
    return problem({
      prompt: `정수 a, b에 대하여 |b| = ${k}, |a + b| = ${m}일 때 a가 될 수 있는 수를 모두 구하세요.`, subtype: "abs", html: "",
      answer: list.join(", "), solution: `b = ${k} 또는 −${k}, a + b = ${m} 또는 −${m}입니다. 네 경우를 모두 따지면 a = ${m} − ${k}, −${m} − ${k}, ${m} + ${k}, −${m} + ${k} — ${list.join(", ")}입니다.`,
      family: "ab-pair", meta: { k, m }
    });
  }
  if (kind === "gauss") {
    const vals = [randomInt(-30, 30) / 10, randomInt(-30, 30) / 10, randomInt(10, 60) / 10].map((v) => (Number.isInteger(v) ? v + 0.5 : v));
    if (new Set(vals).size < 3) return c3AbsoluteValue({ difficulty });
    const fl = vals.map(Math.floor), sum = fl.reduce((s, v) => s + v, 0);
    return problem({
      prompt: `[a]는 a보다 크지 않은 가장 큰 정수입니다(예: [2.3] = 2, [−1.5] = −2). [${vals[0]}] + [${vals[1]}] + [${vals[2]}]의 값을 구하세요.`, subtype: "abs", html: "",
      answer: `${sum}`, solution: `수직선에서 그 수 바로 왼쪽(또는 그 자리)의 정수를 찾습니다: [${vals[0]}] = ${fl[0]}, [${vals[1]}] = ${fl[1]}, [${vals[2]}] = ${fl[2]}. 합은 ${sum}입니다.`,
      family: "ab-gauss", meta: { vals: vals.join(",") }
    });
  }
  if (kind === "solve") {
    const a = randomInt(-8, 8), b = randomInt(1, 12);
    return problem({
      prompt: `|${xMinus(a)}| = ${b}을 만족하는 x를 모두 구하세요.`, subtype: "abs", html: "",
      answer: `x = ${a - b}, ${a + b}`, solution: `|${xMinus(a)}|는 수직선에서 x와 ${a} 사이의 거리입니다. ${a}에서 ${b}만큼 떨어진 점은 ${a} − ${b} = ${a - b}와 ${a} + ${b} = ${a + b}입니다.`,
      family: "ab-solve", meta: { a, b }
    });
  }
  if (kind === "count") {
    const n = randomInt(2, 12), le = sample([true, false]), c = countIf(-50, 50, (x) => (le ? Math.abs(x) <= n : Math.abs(x) < n));
    return problem({
      prompt: `|x| ${le ? "≤" : "<"} ${n}을 만족하는 정수 x는 모두 몇 개인가요?`, subtype: "abs", html: "",
      answer: `${c}개`, solution: `|x|는 0에서 x까지의 거리입니다. ${le ? `−${n}부터 ${n}까지` : `−${n - 1}부터 ${n - 1}까지`}의 정수라 ${c}개입니다.`,
      family: "ab-count", meta: { n, le }
    });
  }
  if (kind === "minSum" || kind === "minCount") {
    const a = randomInt(-10, 5), b = a + randomInt(3, 15);
    return kind === "minSum" ? problem({
      prompt: `|${xMinus(a)}| + |${xMinus(b)}|가 가장 작을 때의 값을 구하세요.`, subtype: "abs", html: "",
      answer: `${b - a}`, solution: `이 식은 x에서 ${a}까지의 거리와 ${b}까지의 거리의 합입니다. x가 ${a}와 ${b} 사이에 있으면 두 거리의 합은 언제나 ${b} − ${signed(a)} = ${b - a}로 가장 작습니다.`,
      family: "ab-min-sum", meta: { a, b }
    }) : problem({
      prompt: `|${xMinus(a)}| + |${xMinus(b)}| = ${b - a}을 만족하는 정수 x는 모두 몇 개인가요?`, subtype: "abs", html: "",
      answer: `${b - a + 1}개`, solution: `두 점 ${a}, ${b}까지의 거리의 합이 두 점 사이의 거리 ${b - a}와 같으려면 x가 두 점 사이(양 끝 포함)에 있어야 합니다. ${a}부터 ${b}까지의 정수는 ${b - a + 1}개입니다.`,
      family: "ab-min-count", meta: { a, b }
    });
  }
  if (kind === "nested") {
    const a = randomInt(1, 6), b = randomInt(1, 6), sols = range(-40, 40).filter((x) => Math.abs(Math.abs(x) - a) === b);
    return problem({
      prompt: `||x| − ${a}| = ${b}를 만족하는 x를 모두 구하세요.`, subtype: "abs", html: "",
      answer: `x = ${sols.join(", ")}`, solution: `바깥 절댓값을 먼저 풀면 |x| − ${a} = ${b} 또는 −${b}, 곧 |x| = ${a + b}${a - b >= 0 ? ` 또는 |x| = ${a - b}` : `(|x| = ${a - b}는 음수라 안 됨)`}입니다. 그래서 x = ${sols.join(", ")}입니다.`,
      family: "ab-nested", meta: { a, b }
    });
  }
  const xs = [...new Set(Array.from({ length: 9 }, () => randomInt(-12, 12)))].slice(0, 5), far = xs.reduce((m, x) => (Math.abs(x) > Math.abs(m) ? x : m), xs[0]);
  if (xs.filter((x) => Math.abs(x) === Math.abs(far)).length > 1) return c3AbsoluteValue({ difficulty });
  return problem({
    prompt: `다음 수 가운데 수직선에서 0에서 가장 멀리 있는 수는 무엇인가요? ${xs.join(", ")}`, subtype: "abs", html: "",
    answer: `${far}`, solution: `0에서의 거리는 절댓값입니다: ${xs.map((x) => `|${x}| = ${Math.abs(x)}`).join(", ")}. 가장 큰 것은 ${far}입니다.`,
    family: "ab-compare", meta: { xs: xs.join(",") }
  });
}

export const COURSE3_A2_GENERATORS = plainText({
  c3RepeatingDecimal, c3DivisibilityTest, c3DivisorCount, c3FactorialZeros,
  c3GcdLcmPair, c3LcmCycle, c3EuclidGcd,
  c3LinearEquation, c3EquationWord, c3RelativeSpeed,
  c3CoordinateLine, c3AbsoluteValue
});
export const COURSE3_A2_TYPE_ROWS = [
  ["c3-repeating-decimal", "number", "소수", "유한소수와 순환소수", "c3RepeatingDecimal"],
  ["c3-divisibility-test", "number", "배수판정", "11·99의 배수 판정", "c3DivisibilityTest"],
  ["c3-divisor-count", "number", "약수", "약수의 개수", "c3DivisorCount"],
  ["c3-factorial-zeros", "number", "약수", "n!의 끝자리 0과 소인수의 개수", "c3FactorialZeros"],
  ["c3-gcd-lcm-pair", "number", "최대공약수와 최소공배수", "곱·합·차로 두 수 찾기", "c3GcdLcmPair"],
  ["c3-lcm-cycle", "number", "최대공약수와 최소공배수", "최소공배수로 다시 만나기", "c3LcmCycle"],
  ["c3-euclid-gcd", "number", "최대공약수와 최소공배수", "유클리드 호제법과 최대공약수 활용", "c3EuclidGcd"],
  ["c3-linear-equation", "number", "방정식", "등식의 성질과 일차방정식", "c3LinearEquation"],
  ["c3-equation-word", "number", "방정식", "일차방정식의 활용과 미지수 정하기", "c3EquationWord"],
  ["c3-relative-speed", "number", "방정식", "상대속도와 따라잡기", "c3RelativeSpeed"],
  ["c3-coordinate-line", "number", "수직선", "수직선좌표와 내분점", "c3CoordinateLine"],
  ["c3-absolute-value", "number", "수직선", "절댓값과 절댓값이 있는 방정식", "c3AbsoluteValue"]
];
export const COURSE3_A2_GUIDES = Object.freeze({
  "c3-repeating-decimal": "기약분수의 분모에 2와 5만 있으면 유한소수, 다른 소인수가 있으면 순환소수 — 순환마디가 n자리면 분모 99…9.",
  "c3-divisibility-test": "11의 배수: 홀수째·짝수째 자리 합의 차가 11의 배수, 99의 배수: 두 자리씩 끊은 합이 99의 배수.",
  "c3-divisor-count": "소인수분해의 (지수 + 1)을 모두 곱하면 약수의 개수 — 약수가 홀수 개인 수는 제곱수.",
  "c3-factorial-zeros": "n!의 끝의 0은 곱 안의 5의 개수 — n ÷ 5, n ÷ 25, n ÷ 125 …의 몫을 더합니다.",
  "c3-gcd-lcm-pair": "A = G × □, B = G × △(□, △ 서로소) — 최대공약수 × 최소공배수 = A × B.",
  "c3-lcm-cycle": "되풀이 주기가 다른 것들은 주기의 최소공배수마다 처음과 같아집니다.",
  "c3-euclid-gcd": "큰 수를 작은 수로 나눈 나머지로 바꾸어도 최대공약수는 같습니다 — 나누어떨어질 때 나눈 수.",
  "c3-linear-equation": "등식의 양변에 같은 수를 더하고 빼고 곱하고 나누어도 등식 — x 항은 한쪽, 수는 다른 쪽으로.",
  "c3-equation-word": "같은 양을 두 가지로 나타내 등호로 잇고, 미지수는 가장 작은(기준이 되는) 양으로 잡습니다.",
  "c3-relative-speed": "같은 방향이면 빠르기의 차, 마주 보면 빠르기의 합으로 거리가 줄어듭니다.",
  "c3-coordinate-line": "두 점 사이의 거리 = 큰 좌표 − 작은 좌표, 가운데 점 = 두 좌표의 합 ÷ 2.",
  "c3-absolute-value": "|x − a|는 x와 a 사이의 거리 — 거리로 그려 보면 방정식·최솟값이 보입니다."
});
