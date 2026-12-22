(function () {
  "use strict";

  const localeIndex = { ko: 0, en: 1, "zh-Hans": 2 };
  const mod = (n, m) => ((n % m) + m) % m;
  const choose = (n, k) => {
    if (k < 0 || k > n) return 0;
    let value = 1;
    for (let i = 1; i <= k; i += 1) value = value * (n - i + 1) / i;
    return Math.round(value);
  };
  const exactFraction = (numerator, denominator) => {
    const divisor = gcd(Math.abs(numerator), Math.abs(denominator));
    const n = numerator / divisor, d = denominator / divisor;
    return d === 1 ? String(n) : `${n}/${d}`;
  };
  const tr = (locale, lines) => lines[localeIndex[locale] ?? 0];
  const output = (locale, stem, steps, answer, skillId, seed, _difficulty, diagram) => ({
    locale, stem: tr(locale, stem), steps: steps.map((line) => tr(locale, line)),
    answer, skillId, seed, ...(diagram ? { diagram } : {})
  });
  const val = (seed, min, span) => min + mod(seed * 7 + Math.floor(seed / 3) * 5, span);

  const generators = {
    maxProduct(seed, locale, difficulty, id) {
      const sum = 12 + 2 * val(seed, 0, 8), answer = (sum / 2) ** 2;
      return output(locale, [
        `양수 x, y의 합이 ${sum}입니다. xy의 최댓값을 구하시오.`,
        `Positive numbers x and y have sum ${sum}. Find the maximum value of xy.`,
        `正数 x、y 的和为 ${sum}。求 xy 的最大值。`
      ], [
        [`(x−y)² ≥ 0이므로 (x+y)² ≥ 4xy입니다.`, `Since (x−y)² ≥ 0, (x+y)² ≥ 4xy.`, `因为 (x−y)² ≥ 0，所以 (x+y)² ≥ 4xy。`],
        [`4xy ≤ ${sum}² = ${sum * sum}이므로 xy ≤ ${answer}입니다.`, `Thus 4xy ≤ ${sum}² = ${sum * sum}, so xy ≤ ${answer}.`, `因此 4xy ≤ ${sum}² = ${sum * sum}，所以 xy ≤ ${answer}。`],
        [`x=y=${sum / 2}일 때 등호가 성립하므로 최댓값은 ${answer}입니다.`, `Equality holds at x=y=${sum / 2}, so the maximum is ${answer}.`, `当 x=y=${sum / 2} 时等号成立，因此最大值为 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    distanceSum(seed, locale, difficulty, id) {
      const a = val(seed, 1, 8), b = a + val(seed + 2, 4, 9), answer = b - a;
      return output(locale, [
        `실수 x에 대하여 |x−${a}|+|x−${b}|의 최솟값을 구하시오.`,
        `For real x, find the minimum of |x−${a}|+|x−${b}|.`,
        `对实数 x，求 |x−${a}|+|x−${b}| 的最小值。`
      ], [
        [`|x−${a}|과 |x−${b}|는 수직선에서 ${a}, ${b}까지의 거리입니다.`, `The terms are the distances from x to ${a} and ${b} on the number line.`, `两项分别表示数轴上 x 到 ${a} 和 ${b} 的距离。`],
        [`두 거리의 합은 두 점 사이 거리 ${b}−${a} 이상입니다.`, `The sum of the distances is at least the distance ${b}−${a} between the points.`, `两段距离之和至少等于两点间距离 ${b}−${a}。`],
        [`${a}≤x≤${b}에서 등호가 성립하므로 최솟값은 ${answer}입니다.`, `Equality holds for ${a}≤x≤${b}, so the minimum is ${answer}.`, `当 ${a}≤x≤${b} 时等号成立，因此最小值为 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    floorCeil(seed, locale, difficulty, id) {
      const a = val(seed, 2, 11), b = val(seed + 1, 2, 11), c = val(seed + 2, 2, 11);
      const answer = a + b + 1 + c;
      return output(locale, [
        `⌊${a}.6⌋+⌈${b}.2⌉+⌊${c}.9⌋의 값을 구하시오.`,
        `Find the value of ⌊${a}.6⌋+⌈${b}.2⌉+⌊${c}.9⌋.`,
        `求 ⌊${a}.6⌋+⌈${b}.2⌉+⌊${c}.9⌋ 的值。`
      ], [
        [`⌊${a}.6⌋=${a}, ⌈${b}.2⌉=${b + 1}, ⌊${c}.9⌋=${c}입니다.`, `⌊${a}.6⌋=${a}, ⌈${b}.2⌉=${b + 1}, and ⌊${c}.9⌋=${c}.`, `⌊${a}.6⌋=${a}，⌈${b}.2⌉=${b + 1}，⌊${c}.9⌋=${c}。`],
        [`따라서 식은 ${a}+${b + 1}+${c}입니다.`, `So the expression becomes ${a}+${b + 1}+${c}.`, `所以原式化为 ${a}+${b + 1}+${c}。`],
        [`값은 ${answer}입니다.`, `The value is ${answer}.`, `结果为 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    polynomialDifference(seed, locale, difficulty, id) {
      const a = val(seed, 1, 5), b = val(seed + 1, 1, 8), m = val(seed + 2, 3, 5), n = val(seed + 3, 1, 2);
      const x = m + n, y = n, answer = a * (x * x - y * y) + b * (x - y);
      const aTerm = a === 1 ? "t²" : `${a}t²`, bTerm = b === 1 ? "t" : `${b}t`;
      return output(locale, [
        `P(t)=${aTerm}+${bTerm}+c에서 c는 상수입니다. P(${x})−P(${y})를 구하시오.`,
        `Let P(t)=${aTerm}+${bTerm}+c, where c is constant. Find P(${x})−P(${y}).`,
        `设 P(t)=${aTerm}+${bTerm}+c，其中 c 为常数。求 P(${x})−P(${y})。`
      ], [
        [`P(${x})=${a * x * x}+${b * x}+c=${a * x * x + b * x}+c입니다.`, `P(${x})=${a * x * x}+${b * x}+c=${a * x * x + b * x}+c.`, `P(${x})=${a * x * x}+${b * x}+c=${a * x * x + b * x}+c。`],
        [`P(${y})=${a * y * y}+${b * y}+c=${a * y * y + b * y}+c이므로 c가 소거됩니다.`, `P(${y})=${a * y * y}+${b * y}+c=${a * y * y + b * y}+c, so c cancels.`, `P(${y})=${a * y * y}+${b * y}+c=${a * y * y + b * y}+c，因此 c 抵消。`],
        [`차는 ${answer}입니다.`, `The difference is ${answer}.`, `差为 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    roots(seed, locale, difficulty, id) {
      const sum = val(seed, 5, 8), product = 1 + val(seed + 2, 0, Math.max(2, Math.floor(sum * sum / 4) - 1)), answer = sum * sum - 2 * product;
      return output(locale, [
        `이차방정식 x²−${sum}x+${product}=0의 두 근을 r, s라 할 때 r²+s²를 구하시오.`,
        `The roots of x²−${sum}x+${product}=0 are r and s. Find r²+s².`,
        `方程 x²−${sum}x+${product}=0 的两根为 r、s。求 r²+s²。`
      ], [
        [`근과 계수의 관계에서 r+s=${sum}, rs=${product}입니다.`, `By Vieta's formulas, r+s=${sum} and rs=${product}.`, `由根与系数的关系，r+s=${sum}，rs=${product}。`],
        [`r²+s²=(r+s)²−2rs입니다.`, `Use r²+s²=(r+s)²−2rs.`, `利用 r²+s²=(r+s)²−2rs。`],
        [`${sum}²−2×${product}=${answer}입니다.`, `${sum}²−2×${product}=${answer}.`, `${sum}²−2×${product}=${answer}。`]
      ], answer, id, seed, difficulty);
    },
    recurrence(seed, locale, difficulty, id) {
      const a = val(seed, 1, 4), b = val(seed + 1, 1, 4), n = val(seed + 2, 5, 4);
      const seq = [a, b]; while (seq.length < n) seq.push(seq.at(-1) + seq.at(-2));
      const answer = seq[n - 1];
      return output(locale, [
        `수열은 a₁=${a}, a₂=${b}, aₙ₊₂=aₙ₊₁+aₙ으로 정합니다. a${n}을 구하시오.`,
        `A sequence is defined by a₁=${a}, a₂=${b}, and aₙ₊₂=aₙ₊₁+aₙ. Find a${n}.`,
        `数列满足 a₁=${a}，a₂=${b}，且 aₙ₊₂=aₙ₊₁+aₙ。求 a${n}。`
      ], [
        [`앞의 두 항에서 시작해 바로 전 두 항을 더합니다.`, `Start with the first two terms and add the previous two each time.`, `从前两项开始，每次将前两项相加。`],
        [`항을 차례로 쓰면 ${seq.join(", ")}입니다.`, `The terms through the requested one are ${seq.join(", ")}.`, `依次得到 ${seq.join("、")}。`],
        [`따라서 a${n}=${answer}입니다.`, `Therefore a${n}=${answer}.`, `因此 a${n}=${answer}。`]
      ], answer, id, seed, difficulty);
    },
    oddTriples(seed, locale, difficulty, id) {
      const pairs = val(seed, 4, 4), top = pairs * 2;
      const answer = pairs * choose(pairs, 2) + choose(pairs, 3);
      return output(locale, [
        `1부터 ${top}까지의 정수 중 서로 다른 세 수를 고릅니다. 합이 홀수인 선택은 몇 가지입니까?`,
        `Choose three distinct integers from 1 to ${top}. How many choices have an odd sum?`,
        `从 1 到 ${top} 选三个不同的整数。和为奇数的选法有多少种？`
      ], [
        [`홀수 ${pairs}개와 짝수 ${pairs}개가 있습니다. 합이 홀수이려면 홀수를 한 개 또는 세 개 골라야 합니다.`, `There are ${pairs} odd and ${pairs} even integers. An odd sum requires one or three odd choices.`, `共有 ${pairs} 个奇数和 ${pairs} 个偶数。和为奇数时，所选奇数个数为一或三。`],
        [`홀수 한 개와 짝수 두 개를 고르는 수는 ${pairs}·C(${pairs},2)=${pairs * choose(pairs, 2)}입니다.`, `One odd and two even choices give ${pairs}·C(${pairs},2)=${pairs * choose(pairs, 2)}.`, `选一个奇数和两个偶数有 ${pairs}·C(${pairs},2)=${pairs * choose(pairs, 2)} 种。`],
        [`세 홀수를 고르는 수는 C(${pairs},3)=${choose(pairs, 3)}이므로 합계는 ${answer}입니다.`, `Three odd choices give C(${pairs},3)=${choose(pairs, 3)}, for a total of ${answer}.`, `选三个奇数有 C(${pairs},3)=${choose(pairs, 3)} 种，总数为 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    gridPaths(seed, locale, difficulty, id) {
      const right = val(seed, 3, 5), up = val(seed + 1, 2, 4), answer = choose(right + up, right);
      return output(locale, [
        `격자에서 오른쪽으로 ${right}칸, 위로 ${up}칸 이동합니다. 최단 경로는 몇 개입니까?`,
        `On a grid, move ${right} steps right and ${up} steps up. How many shortest paths are there?`,
        `在方格中向右走 ${right} 格、向上走 ${up} 格。最短路线有多少条？`
      ], [
        [`최단 경로는 모두 ${right + up}번 이동하며, 오른쪽 이동 ${right}번의 위치를 고릅니다.`, `A shortest path has ${right + up} moves. Choose the ${right} positions for the right moves.`, `最短路线共走 ${right + up} 步，从中选择 ${right} 步向右。`],
        [`경로 수는 C(${right + up},${right})입니다.`, `The count is C(${right + up},${right}).`, `路线数为 C(${right + up},${right})。`],
        [`C(${right + up},${right})=${answer}이므로 ${answer}개입니다.`, `C(${right + up},${right})=${answer}, so there are ${answer} paths.`, `C(${right + up},${right})=${answer}，所以共有 ${answer} 条。`]
      ], answer, id, seed, difficulty);
    },
    permutations(seed, locale, difficulty, id) {
      const n = val(seed, 5, 4), answer = 2 * factorial(n - 2);
      return output(locale, [
        `서로 다른 ${n}명이 원탁에 앉습니다. 두 사람 A, B가 이웃하도록 하는 배열은 몇 가지입니까?`,
        `${n} distinct people sit around a circular table. How many arrangements have A and B adjacent?`,
        `${n} 人围坐圆桌。要求 A、B 相邻，有多少种排法？`
      ], [
        [`A와 B를 한 묶음으로 보면 ${n - 1}개의 대상이 원탁에 놓입니다.`, `Treat A and B as one block, leaving ${n - 1} objects around the table.`, `把 A、B 看作一组，圆桌上共有 ${n - 1} 个对象。`],
        [`원순열은 회전이 같은 배열이므로 묶음 배열은 (${n - 2})!가지입니다.`, `Up to rotation, the blocks can be arranged in (${n - 2})! ways.`, `旋转相同视为一种，因此这些对象有 (${n - 2})! 种排法。`],
        [`묶음 안에서 A, B의 순서가 2가지이므로 답은 2(${n - 2})! = ${answer}입니다.`, `A and B can switch places, giving 2(${n - 2})! = ${answer}.`, `组内 A、B 可交换，答案为 2(${n - 2})! = ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    triangleAngles(seed, locale, difficulty, id) {
      const a = 38 + 2 * val(seed, 0, 11), b = 42 + 2 * val(seed + 1, 0, 10), answer = 180 - a - b;
      return output(locale, [
        `삼각형의 두 내각의 크기가 ${a}°와 ${b}°입니다. 나머지 내각의 크기를 구하시오.`,
        `Two interior angles of a triangle measure ${a}° and ${b}°. Find the third angle.`,
        `三角形的两个内角分别为 ${a}° 和 ${b}°。求第三个内角。`
      ], [
        [`삼각형의 내각의 합은 180°입니다.`, `The interior angles of a triangle sum to 180°.`, `三角形内角和为 180°。`],
        [`나머지 각은 180°−${a}°−${b}°입니다.`, `The remaining angle is 180°−${a}°−${b}°.`, `第三个角为 180°−${a}°−${b}°。`],
        [`따라서 ${answer}°입니다.`, `Therefore it is ${answer}°.`, `因此为 ${answer}°。`]
      ], answer, id, seed, difficulty);
    },
    trapezoidMidsegment(seed, locale, difficulty, id) {
      const a = val(seed, 4, 12), rawB = val(seed + 1, 5, 14), adjustedB = rawB + mod(a - rawB, 2);
      const b = adjustedB === a ? adjustedB + 2 : adjustedB, answer = (a + b) / 2;
      return output(locale, [
        `사다리꼴의 두 밑변의 길이가 ${a}와 ${b}입니다. 두 옆변의 중점을 잇는 선분의 길이를 구하시오.`,
        `A trapezoid has base lengths ${a} and ${b}. Find the length of the segment joining the midpoints of its legs.`,
        `梯形的两底边长为 ${a} 和 ${b}。求连接两腰中点的线段长度。`
      ], [
        [`사다리꼴의 중점선 길이는 두 밑변 길이의 평균입니다.`, `A trapezoid's midsegment is the average of its base lengths.`, `梯形中位线的长度等于两底边长度的平均值。`],
        [`(${a}+${b})÷2=${answer}입니다.`, `(${a}+${b})÷2=${answer}.`, `(${a}+${b})÷2=${answer}。`],
        [`따라서 길이는 ${answer}입니다.`, `The length is ${answer}.`, `所以长度为 ${answer}。`]
      ], answer, id, seed, difficulty, { kind: "trapezoidMidsegment", a, b });
    },
    coordinateSlope(seed, locale, difficulty, id) {
      const dx = val(seed, 2, 5), k = val(seed + 1, 1, 4), ell = val(seed + 2, 1, 4), dy = dx * k;
      const answer = -k * ell;
      return output(locale, [
        `직선 ℓ₁은 A(0,0), B(${dx},${dy})를 지나고, 직선 ℓ₂는 C(0,${ell}), D(1,0)을 지납니다. 두 직선의 기울기 곱을 구하시오.`,
        `Line ℓ₁ passes through A(0,0), B(${dx},${dy}); line ℓ₂ passes through C(0,${ell}), D(1,0). Find the product of their slopes.`,
        `直线 ℓ₁ 经过 A(0,0)、B(${dx},${dy})，直线 ℓ₂ 经过 C(0,${ell})、D(1,0)。求两直线斜率的乘积。`
      ], [
        [`기울기는 각각 Δy/Δx로 계산합니다.`, `Compute each slope as Δy/Δx.`, `分别用 Δy/Δx 计算斜率。`],
        [`m₁=${dy}/${dx}=${k}, m₂=(0−${ell})/(1−0)=−${ell}입니다.`, `m₁=${dy}/${dx}=${k}, m₂=(0−${ell})/(1−0)=−${ell}.`, `m₁=${dy}/${dx}=${k}，m₂=(0−${ell})/(1−0)=−${ell}。`],
        [`곱은 ${k}×(−${ell})=${answer}입니다.`, `Their product is ${k}×(−${ell})=${answer}.`, `乘积为 ${k}×(−${ell})=${answer}。`]
      ], answer, id, seed, difficulty, { kind: "coordinateSlope", dx, dy, ell });
    },
    powerRemainder(seed, locale, difficulty, id) {
      const base = val(seed, 2, 7), exp = val(seed + 1, 3, 7), rawDivisor = val(seed + 2, 5, 7);
      const divisor = rawDivisor === base ? rawDivisor + 1 : rawDivisor;
      let residue = 1; for (let i = 0; i < exp; i += 1) residue = residue * base % divisor;
      const residueList = [];
      let listValue = 1;
      for (let i = 1; i <= exp; i += 1) { listValue = listValue * base % divisor; residueList.push(listValue); }
      return output(locale, [
        `나눗셈 ${base}^${exp} ÷ ${divisor}에서 나머지를 구하시오.`,
        `Find the remainder when ${base}^${exp} is divided by ${divisor}.`,
        `求 ${base}^${exp} 除以 ${divisor} 的余数。`
      ], [
        [`${base}¹부터 ${base}^${exp}까지 차례로 나눈 나머지는 ${residueList.join(", ")}입니다.`, `The successive remainders from ${base}¹ through ${base}^${exp} are ${residueList.join(", ")}.`, `从 ${base}¹ 到 ${base}^${exp} 依次得到的余数为 ${residueList.join("、")}。`],
        [`나머지가 반복되는 주기를 살펴 ${exp}제곱에 해당하는 값을 읽습니다.`, `Use the repeating remainder pattern to identify the value at exponent ${exp}.`, `观察余数的循环规律，读出指数为 ${exp} 时的余数。`],
        [`${base}^${exp}≡${residue} (mod ${divisor})이므로 나머지는 ${residue}입니다.`, `${base}^${exp}≡${residue} (mod ${divisor}), so the remainder is ${residue}.`, `${base}^${exp}≡${residue} (mod ${divisor})，所以余数为 ${residue}。`]
      ], residue, id, seed, difficulty);
    },
    gcdLcm(seed, locale, difficulty, id) {
      const a = 12 + 2 * val(seed, 0, 7), rawB = 18 + 3 * val(seed + 1, 0, 5);
      const b = rawB === a ? rawB + 3 : rawB, g = gcd(a, b), answer = a * b / g;
      return output(locale, [
        `두 수 ${a}, ${b}의 최소공배수를 구하시오.`, `Find the least common multiple of ${a} and ${b}.`, `求 ${a} 和 ${b} 的最小公倍数。`
      ], [
        [`두 수를 소인수분해하거나 최대공약수를 먼저 구합니다.`, `Factor the numbers or first find their greatest common divisor.`, `先分解质因数，或先求最大公约数。`],
        [`최대공약수는 ${g}입니다.`, `Their greatest common divisor is ${g}.`, `它们的最大公约数为 ${g}。`],
        [`최소공배수=${a}×${b}÷${g}=${answer}입니다.`, `LCM=${a}×${b}÷${g}=${answer}.`, `最小公倍数=${a}×${b}÷${g}=${answer}。`]
      ], answer, id, seed, difficulty);
    },
    gridRectangles(seed, locale, difficulty, id) {
      const rows = val(seed, 2, 5), cols = val(seed + 1, 3, 5);
      const answer = choose(rows + 1, 2) * choose(cols + 1, 2);
      return output(locale, [
        `${rows}행 ${cols}열의 격자에서 변이 격자선과 나란한 직사각형은 모두 몇 개입니까?`,
        `How many rectangles with sides along the grid lines are in a ${rows}-by-${cols} grid?`,
        `${rows} 行 ${cols} 列的方格中，边与网格线平行的矩形共有多少个？`
      ], [
        [`가로 경계선 ${rows + 1}개 중 2개, 세로 경계선 ${cols + 1}개 중 2개를 고릅니다.`, `Choose 2 of ${rows + 1} horizontal grid lines and 2 of ${cols + 1} vertical grid lines.`, `从 ${rows + 1} 条横线中选 2 条，从 ${cols + 1} 条竖线中选 2 条。`],
        [`선택한 가로선과 세로선이 직사각형 하나를 정합니다.`, `Each such choice determines one rectangle.`, `每组横线和竖线唯一确定一个矩形。`],
        [`C(${cols + 1},2)×C(${rows + 1},2)=${answer}개입니다.`, `C(${cols + 1},2)×C(${rows + 1},2)=${answer}.`, `C(${cols + 1},2)×C(${rows + 1},2)=${answer}。`]
      ], answer, id, seed, difficulty, { kind: "gridRectangles", rows, cols });
    },
    sequenceCount(seed, locale, difficulty, id) {
      const first = val(seed, 1, 5), step = val(seed + 1, 2, 5), last = first + step * val(seed + 2, 7, 12);
      const answer = (last - first) / step + 1;
      return output(locale, [
        `${first}에서 시작하여 ${step}씩 커지는 수열에서 ${last} 이하인 항은 모두 몇 개입니까?`,
        `A sequence starts at ${first} and increases by ${step}. How many terms are at most ${last}?`,
        `数列从 ${first} 开始，每次增加 ${step}。不超过 ${last} 的项共有多少个？`
      ], [
        [`n번째 항은 ${first}+${step}(n−1)입니다.`, `The nth term is ${first}+${step}(n−1).`, `第 n 项为 ${first}+${step}(n−1)。`],
        [`${first}+${step}(n−1)≤${last}를 풀면 n−1≤${(last - first) / step}입니다.`, `Solving ${first}+${step}(n−1)≤${last} gives n−1≤${(last - first) / step}.`, `解 ${first}+${step}(n−1)≤${last}，得 n−1≤${(last - first) / step}。`],
        [`따라서 항의 개수는 ${answer}개입니다.`, `Therefore there are ${answer} terms.`, `因此共有 ${answer} 项。`]
      ], answer, id, seed, difficulty);
    },
    cyclicAngle(seed, locale, difficulty, id) {
      const a = 55 + 5 * val(seed, 0, 12), answer = 180 - a;
      return output(locale, [
        `원에 내접하는 사각형에서 한 내각의 크기가 ${a}°입니다. 이 각의 맞은편 내각의 크기를 구하시오.`,
        `In a cyclic quadrilateral, one interior angle measures ${a}°. Find the opposite interior angle.`,
        `圆内接四边形的一个内角为 ${a}°。求它的对角。`
      ], [
        [`원에 내접하는 사각형의 맞은편 내각은 서로 보각입니다.`, `Opposite angles of a cyclic quadrilateral are supplementary.`, `圆内接四边形的对角互补。`],
        [`두 각의 합은 180°이므로 맞은편 각은 180°−${a}°입니다.`, `The angles sum to 180°, so the opposite angle is 180°−${a}°.`, `两角之和为 180°，所以对角为 180°−${a}°。`],
        [`답은 ${answer}°입니다.`, `The answer is ${answer}°.`, `答案为 ${answer}°。`]
      ], answer, id, seed, difficulty);
    },
    digitDifference(seed, locale, difficulty, id) {
      const a = val(seed, 1, 8), rawB = val(seed + 1, 1, 9);
      const b = a + 1 + mod(rawB - a - 1, 9 - a), original = 10 * a + b, reversed = 10 * b + a;
      const answer = reversed - original;
      return output(locale, [
        `십의 자리 숫자가 ${a}, 일의 자리 숫자가 ${b}인 두 자리 수에서, 각 자리 숫자를 바꾼 수에서 원래 수를 뺀 값을 구하시오.`,
        `A two-digit number has tens digit ${a} and ones digit ${b}. Find the reversed number minus the original number.`,
        `一个两位数的十位数字为 ${a}，个位数字为 ${b}。求交换数字后的数减去原数。`
      ], [
        [`원래 수는 10×${a}+${b}=${original}입니다.`, `The original number is 10×${a}+${b}=${original}.`, `原数为 10×${a}+${b}=${original}。`],
        [`자리를 바꾼 수는 10×${b}+${a}=${reversed}입니다.`, `The reversed number is 10×${b}+${a}=${reversed}.`, `交换后的数为 10×${b}+${a}=${reversed}。`],
        [`차는 ${reversed}−${original}=${answer}입니다.`, `The difference is ${reversed}−${original}=${answer}.`, `差为 ${reversed}−${original}=${answer}。`]
      ], answer, id, seed, difficulty);
    },
    diophantine(seed, locale, difficulty, id) {
      const a = 2 + val(seed, 0, 4), b = 3 + val(seed + 1, 0, 5), x0 = val(seed + 2, 1, 4), y0 = val(seed + 3, 1, 4);
      const total = a * x0 + b * y0, solutions = [];
      for (let x = 1; x < total / a; x += 1) for (let y = 1; y < total / b; y += 1) if (a * x + b * y === total) solutions.push([x, y]);
      return output(locale, [
        `양의 정수 x, y가 ${a}x+${b}y=${total}을 만족합니다. 가능한 순서쌍 (x,y)는 몇 개입니까?`,
        `Positive integers x and y satisfy ${a}x+${b}y=${total}. How many ordered pairs (x,y) are possible?`,
        `正整数 x、y 满足 ${a}x+${b}y=${total}。有多少个有序数对 (x,y)？`
      ], [
        [`x≥1이므로 ${b}y≤${total}−${a}입니다. 가능한 양의 정수 y를 확인합니다.`, `Since x≥1, ${b}y≤${total}−${a}. Check the possible positive integers y.`, `因为 x≥1，所以 ${b}y≤${total}−${a}。逐一检查可能的正整数 y。`],
        [`각 y에 대해 x=(${total}−${b}y)/${a}가 양의 정수인지 확인합니다.`, `For each y, check whether x=(${total}−${b}y)/${a} is a positive integer.`, `对每个 y 检查 x=(${total}−${b}y)/${a} 是否为正整数。`],
        [`가능한 순서쌍은 ${solutions.map(([x, y]) => `(${x},${y})`).join(", ")}이므로 ${solutions.length}개입니다.`, `The possible pairs are ${solutions.map(([x, y]) => `(${x},${y})`).join(", ")}, so there are ${solutions.length}.`, `可行数对为 ${solutions.map(([x, y]) => `(${x},${y})`).join("、")}，共 ${solutions.length} 个。`]
      ], solutions.length, id, seed, difficulty);
    },
    reciprocalBound(seed, locale, difficulty, id) {
      const sum = 4 + 4 * val(seed, 0, 4), answer = exactFraction(4, sum);
      const answerText = answer;
      return output(locale, [
        `양수 x, y의 합이 ${sum}입니다. 1/x+1/y의 최솟값을 구하시오.`,
        `Positive numbers x and y have sum ${sum}. Find the minimum of 1/x+1/y.`,
        `正数 x、y 的和为 ${sum}。求 1/x+1/y 的最小值。`
      ], [
        [`1/x+1/y=(x+y)/(xy)=${sum}/(xy)입니다.`, `1/x+1/y=(x+y)/(xy)=${sum}/(xy).`, `1/x+1/y=(x+y)/(xy)=${sum}/(xy)。`],
        [`x+y가 일정할 때 xy≤(${sum}/2)²=${(sum / 2) ** 2}입니다.`, `For fixed x+y, xy≤(${sum}/2)²=${(sum / 2) ** 2}.`, `当 x+y 固定时，xy≤(${sum}/2)²=${(sum / 2) ** 2}。`],
        [`따라서 최솟값은 ${answerText}이고 x=y=${sum / 2}일 때 성립합니다.`, `Thus the minimum is ${answerText}, attained at x=y=${sum / 2}.`, `因此最小值为 ${answerText}，在 x=y=${sum / 2} 时取得。`]
      ], answer, id, seed, difficulty);
    },
    digitDivisibility(seed, locale, difficulty, id) {
      const hundreds = val(seed, 1, 8);
      let tens = val(seed + 1, 0, 9);
      if ((hundreds + tens) % 9 === 0) tens = (tens + 1) % 10;
      const digit = mod(9 - hundreds - tens, 9);
      return output(locale, [
        `세 자리 수 ${hundreds}${tens}□가 9의 배수입니다. □에 들어갈 숫자를 구하시오. (□는 0부터 8까지입니다.)`,
        `The three-digit number ${hundreds}${tens}□ is divisible by 9. Find □, where □ is a digit from 0 to 8.`,
        `三位数 ${hundreds}${tens}□ 是 9 的倍数。求 □ 中的数字，且 □ 为 0 到 8 之间的数字。`
      ], [
        [`9의 배수는 각 자리 숫자의 합이 9의 배수입니다.`, `A number is divisible by 9 exactly when its digit sum is divisible by 9.`, `一个数能被 9 整除，当且仅当各位数字之和能被 9 整除。`],
        [`${hundreds}+${tens}+□가 9의 배수여야 합니다.`, `${hundreds}+${tens}+□ must be a multiple of 9.`, `${hundreds}+${tens}+□ 必须是 9 的倍数。`],
        [`□=${digit}이면 자리 숫자의 합이 ${hundreds + tens + digit}이므로 답은 ${digit}입니다.`, `With □=${digit}, the digit sum is ${hundreds + tens + digit}, so the digit is ${digit}.`, `当 □=${digit} 时，各位数字之和为 ${hundreds + tens + digit}，所以答案为 ${digit}。`]
      ], digit, id, seed, difficulty);
    },
    similarityArea(seed, locale, difficulty, id) {
      const scale = val(seed, 2, 5), area = val(seed + 1, 2, 7), answer = area * scale * scale;
      return output(locale, [
        `두 닮은 도형의 대응하는 길이의 비가 1:${scale}입니다. 작은 도형의 넓이가 ${area}일 때 큰 도형의 넓이를 구하시오.`,
        `Two similar figures have corresponding side ratio 1:${scale}. The smaller figure has area ${area}. Find the larger area.`,
        `两个相似图形的对应边长之比为 1:${scale}。小图形面积为 ${area}，求大图形面积。`
      ], [
        [`닮은 도형의 넓이의 비는 대응하는 길이의 비의 제곱입니다.`, `The area ratio of similar figures is the square of the side-length ratio.`, `相似图形的面积比等于对应边长比的平方。`],
        [`넓이의 비는 1:${scale * scale}입니다.`, `The area ratio is 1:${scale * scale}.`, `面积比为 1:${scale * scale}。`],
        [`큰 도형의 넓이는 ${area}×${scale * scale}=${answer}입니다.`, `The larger area is ${area}×${scale * scale}=${answer}.`, `大图形面积为 ${area}×${scale * scale}=${answer}。`]
      ], answer, id, seed, difficulty);
    },
    parityInvariant(seed, locale, difficulty, id) {
      const start = 20 + val(seed, 0, 20), answer = start % 2;
      return output(locale, [
        `정수 ${start}에서 시작해 한 번에 2를 더하거나 뺍니다. 17번 시행한 뒤 얻는 수는 짝수입니까, 홀수입니까? 짝수이면 0, 홀수이면 1로 답하시오. (각 시행은 독립적으로 선택할 수 있습니다.)`,
        `Start with ${start}. At each move, add or subtract 2. After 17 moves, is the result even or odd? Answer 0 for even and 1 for odd.`,
        `从 ${start} 开始，每次加 2 或减 2。进行 17 次后，结果是偶数还是奇数？偶数答 0，奇数答 1。`
      ], [
        [`2를 더하거나 빼도 짝홀성은 바뀌지 않습니다.`, `Adding or subtracting 2 does not change parity.`, `加 2 或减 2 都不改变奇偶性。`],
        [`처음 수 ${start}의 짝홀성은 시행을 거쳐도 바뀌지 않습니다.`, `The parity of ${start} stays the same after every move.`, `${start} 的奇偶性在操作后保持不变。`],
        [answer ? `홀수이므로 답은 ${answer}입니다.` : `짝수이므로 답은 ${answer}입니다.`, answer ? `It is odd, so the answer is ${answer}.` : `It is even, so the answer is ${answer}.`, answer ? `结果为奇数，所以答案是 ${answer}。` : `结果为偶数，所以答案是 ${answer}。`]
      ], answer, id, seed, difficulty);
    },
    altitudeCoordinate(seed, locale, difficulty, id) {
      const u = val(seed, 2, 6), v = val(seed + 1, 1, 4), answer = exactFraction(u * u, v);
      const answerText = answer;
      return output(locale, [
        `삼각형의 꼭짓점이 A(0,0), B(${2 * u},0), C(${u},${v})입니다. A에서 직선 BC에 내린 수선의 방정식에서 x=${u}일 때 y좌표를 구하시오.`,
        `A triangle has vertices A(0,0), B(${2 * u},0), and C(${u},${v}). Find the y-coordinate on the line through A perpendicular to BC when x=${u}.`,
        `三角形顶点为 A(0,0)、B(${2 * u},0)、C(${u},${v})。求过 A 且垂直于 BC 的直线在 x=${u} 处的 y 坐标。`
      ], [
        [`BC의 기울기는 (${v}−0)/(${u}−${2 * u})=−${v}/${u}입니다.`, `The slope of BC is (${v}−0)/(${u}−${2 * u})=−${v}/${u}.`, `BC 的斜率为 (${v}−0)/(${u}−${2 * u})=−${v}/${u}。`],
        [`A에서 BC에 내린 높이의 기울기는 ${u}/${v}입니다.`, `The altitude from A has slope ${u}/${v}.`, `从 A 向 BC 作高线的斜率为 ${u}/${v}。`],
        [`높이의 식은 y=(${u}/${v})x이므로 x=${u}일 때 y=${answerText}입니다.`, `The altitude is y=(${u}/${v})x, so at x=${u}, y=${answerText}.`, `高线方程为 y=(${u}/${v})x，因此 x=${u} 时 y=${answerText}。`]
      ], answer, id, seed, difficulty, { kind: "altitudeCoordinate", u, v });
    },
    squareMultiplier(seed, locale, difficulty, id) {
      const a = val(seed, 1, 4), b = val(seed + 1, 1, 4), needA = a % 2, needB = b % 2;
      const answer = (needA ? 2 : 1) * (needB ? 3 : 1);
      const value = (2 ** a) * (3 ** b), finalValue = value * answer;
      return output(locale, [
        `N=2^${a}×3^${b}입니다. N에 곱하여 완전제곱수가 되게 하는 가장 작은 양의 정수를 구하시오.`,
        `Let N=2^${a}×3^${b}. Find the least positive integer that can be multiplied by N to make a perfect square.`,
        `设 N=2^${a}×3^${b}。求乘以 N 后能使结果成为完全平方数的最小正整数。`
      ], [
        [`완전제곱수의 소인수분해에서 모든 소인수의 지수는 짝수입니다.`, `Every prime exponent in the factorization of a perfect square is even.`, `完全平方数的质因数分解中，各质因数的指数都是偶数。`],
        [`2의 지수 ${a}가 홀수이면 2를, 3의 지수 ${b}가 홀수이면 3을 한 번씩 곱합니다.`, `Multiply by 2 if exponent ${a} is odd, and by 3 if exponent ${b} is odd.`, `若 2 的指数 ${a} 为奇数，就乘以 2；若 3 的指数 ${b} 为奇数，就乘以 3。`],
        [`곱할 수는 ${answer}이고 N×${answer}=${finalValue}=${Math.sqrt(finalValue)}²입니다.`, `The multiplier is ${answer}, and N×${answer}=${finalValue}=${Math.sqrt(finalValue)}².`, `所乘的数为 ${answer}，且 N×${answer}=${finalValue}=${Math.sqrt(finalValue)}²。`]
      ], answer, id, seed, difficulty);
    },
    complementPairs(seed, locale, difficulty, id) {
      const n = val(seed, 7, 8), k = 2, total = choose(n, k), excluded = choose(n - 3, k), answer = total - excluded;
      return output(locale, [
        `1부터 ${n}까지의 정수 중 서로 다른 두 수를 고릅니다. 적어도 한 수가 ${n - 2} 이상인 선택은 몇 가지입니까?`,
        `Choose two distinct integers from 1 to ${n}. How many choices contain at least one number at least ${n - 2}?`,
        `从 1 到 ${n} 选两个不同的整数。至少有一个数不小于 ${n - 2} 的选法有多少种？`
      ], [
        [`전체 선택은 C(${n},2)=${total}가지입니다.`, `There are C(${n},2)=${total} total choices.`, `全部选法有 C(${n},2)=${total} 种。`],
        [`조건을 만족하지 않는 경우는 {1,…,${n - 3}}에서 두 수를 고르는 C(${n - 3},2)=${excluded}가지입니다.`, `The complement chooses both numbers from 1 through ${n - 3}, giving C(${n - 3},2)=${excluded}.`, `不满足条件时，两个数都从 1 到 ${n - 3} 中选，有 C(${n - 3},2)=${excluded} 种。`],
        [`따라서 ${total}−${excluded}=${answer}가지입니다.`, `Therefore ${total}−${excluded}=${answer}.`, `所以 ${total}−${excluded}=${answer} 种。`]
      ], answer, id, seed, difficulty);
    },
    triangleSideCount(seed, locale, difficulty, id) {
      const a = val(seed, 4, 7), b = val(seed + 1, 8, 9), low = Math.abs(a - b) + 1, high = a + b - 1;
      return output(locale, [
        `두 변의 길이가 ${a}, ${b}인 삼각형에서 나머지 한 변의 길이는 양의 정수입니다. 가능한 길이의 최댓값을 구하시오.`,
        `Two sides of a triangle have lengths ${a} and ${b}. The third side has a positive integer length. Find its maximum possible length.`,
        `三角形两边长为 ${a} 和 ${b}，第三边长为正整数。求第三边的最大可能长度。`
      ], [
        [`삼각형 부등식에 따라 |${a}−${b}|<x<${a}+${b}입니다.`, `The triangle inequality gives |${a}−${b}|<x<${a}+${b}.`, `由三角形不等式，|${a}−${b}|<x<${a}+${b}。`],
        [`x는 ${low} 이상 ${high} 이하인 정수입니다.`, `The integer x ranges from ${low} through ${high}.`, `整数 x 的范围是 ${low} 到 ${high}。`],
        [`따라서 최댓값은 ${high}입니다.`, `Therefore the maximum is ${high}.`, `因此最大值为 ${high}。`]
      ], high, id, seed, difficulty);
    },
    pigeonhole(seed, locale, difficulty, id) {
      const objects = val(seed, 17, 18), boxes = val(seed + 1, 4, 7), remainder = objects % boxes, answer = Math.ceil(objects / boxes);
      return output(locale, [
        `서로 다른 ${objects}개의 물건을 ${boxes}개의 상자에 나누어 넣습니다. 어떻게 나누어도 가장 많이 들어간 상자에 반드시 들어 있는 물건 수의 최솟값을 구하시오.`,
        `${objects} distinct objects are placed in ${boxes} boxes. Regardless of the distribution, find the least guaranteed number in the fullest box.`,
        `将 ${objects} 件不同物品放入 ${boxes} 个盒子。无论如何分配，求物品最多的盒子中至少保证有多少件。`
      ], [
        [`각 상자에 ${Math.floor(objects / boxes)}개씩 넣으면 나머지는 ${remainder}개입니다.`, `Dividing ${objects} by ${boxes} gives quotient ${Math.floor(objects / boxes)} and remainder ${remainder}.`, `${objects} 除以 ${boxes}，商为 ${Math.floor(objects / boxes)}，余数为 ${remainder}。`],
        [remainder ? `나머지가 있으므로 적어도 한 상자에는 ${Math.floor(objects / boxes) + 1}개 이상 들어갑니다.` : `나머지가 0이므로 적어도 한 상자에는 ${Math.floor(objects / boxes)}개 이상 들어갑니다.`, remainder ? `Because a remainder remains, at least one box has ${Math.floor(objects / boxes) + 1} or more.` : `With no remainder, at least one box has ${Math.floor(objects / boxes)} or more.`, remainder ? `因为有余数，至少有一个盒子放有 ${Math.floor(objects / boxes) + 1} 件。` : `余数为 0 时，至少有一个盒子放有 ${Math.floor(objects / boxes)} 件。`],
        [`따라서 적어도 한 상자에는 ${answer}개가 들어갑니다.`, `Therefore at least one box contains ${answer} objects.`, `因此至少有一个盒子放有 ${answer} 件物品。`]
      ], answer, id, seed, difficulty);
    },
    coloringCycle(seed, locale, difficulty, id) {
      const n = 5 + val(seed, 0, 5), answer = n % 2 === 0 ? 2 : 0;
      return output(locale, [
        `정${n}각형의 서로 구별되는 꼭짓점들을 빨강과 파랑으로 칠합니다. 이웃한 꼭짓점의 색이 항상 다르게 칠하는 방법은 몇 가지입니까?`,
        `Color the distinct vertices of a regular ${n}-gon red or blue so adjacent vertices always have different colors. How many colorings are possible?`,
        `将正${n}边形的各个顶点涂成红色或蓝色，要求相邻顶点颜色不同。有多少种涂法？`
      ], [
        [`한 꼭짓점의 색을 정하면 이웃 꼭짓점들은 번갈아 반대 색이어야 합니다.`, `Once one vertex is chosen, adjacent vertices must alternate colors.`, `确定一个顶点的颜色后，相邻顶点必须交替使用另一种颜色。`],
        [n % 2 ? `${n}은 홀수라 한 바퀴 돌아 처음 꼭짓점에 도달할 때 색이 맞지 않습니다.` : `${n}은 짝수이므로 마지막 꼭짓점과 첫 꼭짓점도 서로 다른 색이 됩니다.`, n % 2 ? `${n} is odd, so alternating colors conflict when the cycle closes.` : `Since ${n} is even, the last and first vertices have different colors.`, n % 2 ? `${n} 是奇数，交替涂色一圈后无法与起点颜色衔接。` : `因为 ${n} 是偶数，最后一个顶点与第一个顶点颜色不同。`],
        [n % 2 ? `조건을 만족하는 방법은 ${answer}가지입니다.` : `첫 꼭짓점을 빨강 또는 파랑으로 정할 수 있어 ${answer}가지입니다.`, n % 2 ? `There are ${answer} valid colorings.` : `The first vertex can be red or blue, giving ${answer} colorings.`, n % 2 ? `满足条件的涂法有 ${answer} 种。` : `第一个顶点可选红色或蓝色，因此共有 ${answer} 种。`]
      ], answer, id, seed, difficulty);
    },
    tangentLength(seed, locale, difficulty, id) {
      const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
      const [radius, tangent, distance] = triples[mod(seed, triples.length)];
      return output(locale, [
        `원 O의 반지름은 ${radius}입니다. 원 밖의 점 P에서 그은 접선의 접점을 T라 하고 OP=${distance}라 할 때 PT의 길이를 구하시오.`,
        `A circle centered at O has radius ${radius}. A tangent from external point P touches the circle at T. If OP=${distance}, find PT.`,
        `圆 O 的半径为 ${radius}。从圆外点 P 引切线，切点为 T。已知 OP=${distance}，求 PT。`
      ], [
        [`접점 T에서 반지름 OT와 접선 PT는 수직입니다.`, `At the point of tangency T, OT is perpendicular to PT.`, `在切点 T 处，半径 OT 与切线 PT 垂直。`],
        [`직각삼각형 OPT에서 PT²=OP²−OT²=${distance}²−${radius}²=${tangent * tangent}입니다.`, `In right triangle OPT, PT²=OP²−OT²=${distance}²−${radius}²=${tangent * tangent}.`, `在直角三角形 OPT 中，PT²=OP²−OT²=${distance}²−${radius}²=${tangent * tangent}。`],
        [`따라서 PT=${tangent}입니다.`, `Therefore PT=${tangent}.`, `因此 PT=${tangent}。`]
      ], tangent, id, seed, difficulty);
    }
  };

  function factorial(n) { let result = 1; for (let i = 2; i <= n; i += 1) result *= i; return result; }
  function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
  const routes = {
    algebra: "maxProduct", absolute: "distanceSum", lines: "coordinateSlope", number: "squareMultiplier",
    remainder: "powerRemainder", geometry: "similarityArea", tangent: "tangentLength",
    counting: "oddTriples", complement: "complementPairs",
    "algebra.floor-ceiling": "floorCeil", "algebra.polynomial-identity": "polynomialDifference",
    "algebra.quadratic-root-relations": "roots", "algebra.recurrence": "recurrence",
    "algebra.reciprocal-sum-lower-bound": "reciprocalBound", "algebra.symmetric-expression-extrema": "maxProduct",
    "counting.colorings": "coloringCycle", "counting.extremal": "pigeonhole", "counting.invariant": "parityInvariant",
    "counting.paths": "gridPaths", "counting.permutations": "permutations", "counting.pigeonhole": "pigeonhole",
    "counting.sequence-count": "sequenceCount", "counting.grid-rectangle-pairs": "gridRectangles",
    "geometry.cyclic-quadrilateral": "cyclicAngle", "geometry.length-extrema": "triangleSideCount",
    "geometry.triangle-angle": "triangleAngles", "geometry.triangle-similarity-extra": "similarityArea",
    "geometry.trapezoid-midsegments": "trapezoidMidsegment", "geometry.orthocenter-altitude": "altitudeCoordinate",
    "geometry.circle-tangent-extra": "tangentLength", "geometry.coordinate": "coordinateSlope",
    "number.digits": "digitDifference", "number.diophantine": "diophantine", "number.divisibility": "digitDivisibility",
    "number.gcd-lcm": "gcdLcm", "number.powers": "powerRemainder"
  };

  window.GFIELDKMOBank = {
    generate(skillId, seed = 0, locale = "ko") {
      const safeSeed = Number.isInteger(seed) && seed >= 0 ? seed : 0;
      if (!Object.hasOwn(localeIndex, locale)) throw new RangeError("Unsupported KMO locale: " + locale);
      if (!Object.hasOwn(routes, skillId)) throw new RangeError("Unknown KMO skill: " + skillId);
      const generator = generators[routes[skillId]];
      return generator(safeSeed, locale, 0, skillId);
    },
    skillIds: Object.keys(routes)
  };
}());
