(function (root, factory) {
  const workbooks = factory();
  if (typeof module === "object" && module.exports) module.exports = workbooks;
  if (root) root.GFIELDContestFoundationsWorkbooks = workbooks;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });
  const text = (value, locale) => value[locale] || value.en;
  const trackLabel = tr("경시 개념 교재", "Contest concept workbook", "竞赛概念练习册");
  const checkLabel = tr("새 문제로 다시 확인하기", "Recheck with new problems", "用新题巩固");
  const hints = {
    congruence: tr("나누는 수의 배수를 빼거나 더해 0 이상, 나누는 수 미만의 나머지로 정리하세요.", "Add or subtract a multiple of the divisor to get a remainder from zero up to one less than the divisor.", "加上或减去除数的倍数，把余数化到0至除数减1之间。"),
    cycles: tr("처음 몇 거듭제곱의 나머지를 써서 반복 길이를 찾고, 지수를 그 길이로 나누세요. 나머지가 0이면 한 주기의 마지막 항입니다.", "List the first few remainders to find the cycle length. Divide the exponent by that length. A remainder of zero points to the last term in the cycle.", "列出前几个幂的余数，找出周期。用指数除以周期长度。余数为0时，取周期的最后一项。"),
    product: tr("먼저 선택 순서를 정하세요. 앞에서 골랐을 때 다음 단계에서 몇 가지가 남는지 생각해 보세요.", "Choose an order for the stages. Count how many choices remain at each stage after the earlier choices.", "先定好每一步的选择顺序，再数清作出前面的选择后，这一步还有多少种选法。"),
    selection: tr("순서를 바꿔도 같은 선택인지 살펴보세요. 같은 선택을 여러 번 셌다면 반복해서 세어진 횟수로 나누세요.", "Check whether changing the order gives the same selection. If so, divide by the number of times each selection was counted.", "检查改变顺序后是否还是同一种选法。如果同一种选法被重复计算，就除以重复计算的次数。"),
    region: tr("가능한 전체 영역과 조건을 만족하는 영역의 넓이를 각각 구하세요.", "Find the area of the full region and the area that meets the condition.", "分别求出整个区域与符合条件的区域的面积。"),
    coordinates: tr("두 값을 좌표로 놓고 조건의 경계선을 그으세요. 반대쪽 영역이 더 간단하면 1에서 그 확률을 빼세요.", "Use the two values as coordinates and draw the boundary. If the complement is easier to measure, subtract its probability from 1.", "把两个数作为坐标，画出条件的边界。若对立事件的区域更容易计算，就用1减去它的概率。"),
    bound: tr("모든 후보에 적용되는 한계를 먼저 구한 뒤, 그 값이 실제로 가능한 예를 찾으세요.", "Find a bound that holds for every candidate, then give a feasible example that attains it.", "先找出对所有候选都成立的界，再找一个满足条件且达到这个界的例子。"),
    balance: tr("합이 고정되어 있으면 가운데 값에서 얼마나 떨어져 있는지 보세요. 정수 조건과 허용 범위를 함께 확인하세요.", "When the sum is fixed, compare distances from the midpoint. Check any integer and domain restrictions.", "和固定时，比较取值到中点的距离，并检查整数条件和允许的范围。"),
    floorBounds: tr("수직선에서 주어진 수의 양옆에 있는 정수를 찾고 어느 끝을 포함하는지 보세요.", "Locate the neighbouring integers on a number line and check which endpoint is included.", "在数轴上找出相邻整数，并检查哪一边的端点包含在内。"),
    integerGroups: tr("함숫값이 같은 정수들을 구간별로 묶은 뒤, 각 구간에 몇 개가 있는지 확인하세요.", "Group inputs that give the same value, then count the integers in each group.", "把函数值相同的整数按区间分组，再数出各组有多少个整数。"),
    repeatedTrials: tr("첫 시행으로 끝나는 경우와 계속하는 경우를 나누세요. 같은 조건에서 다시 시작하면 같은 확률을 쓸 수 있어요.", "Separate the outcomes that end the process from those that continue it. If the same situation returns, reuse its probability.", "把立即结束与继续的情况分开。如果回到相同情形，就可以沿用相同的概率。"),
    probabilityStates: tr("직전 결과나 현재 위치를 표시하세요. 다음 상태로 가는 확률을 곱하고, 같은 곳에 이르는 경로를 더하세요.", "Label the previous outcome or current position. Multiply along transitions and add the separate ways to reach the same state.", "标出上一次结果或当前位置。沿转移路径乘概率，再把到达同一状态的不同路径的概率相加。"),
    trigSigns: tr("제곱의 합으로 크기를 찾고, 단위원에서 사분면에 맞는 부호를 고르세요.", "Find the magnitude using the sum of squares, then use the quadrant to choose the sign.", "用平方和求绝对值，再按所在象限选取符号。"),
    angleSums: tr("필요한 사인과 코사인 값을 먼저 구한 뒤, 각의 합이나 차에 맞는 공식을 쓰세요.", "Find the needed sine and cosine values before using the correct angle sum or difference formula.", "先求所需的正弦与余弦值，再选用相应的和角或差角公式。"),
    sineRule: tr("한 각과 그 맞은편 변을 짝짓고, 같은 비를 다른 각과 변의 짝에 쓰세요.", "Pair each angle with its opposite side and use the same ratio for another pair.", "把每个角与其对边配对，再把相同的比值用于另一组角与边。"),
    cosineRule: tr("끼인각의 양쪽 변과 그 각의 맞은편 변을 표시한 뒤 코사인법칙을 쓰세요.", "Identify the sides around the included angle and the opposite side before using the law of cosines.", "先标出夹角两边与该角的对边，再用余弦定理。"),
    digitValues: tr("각 자리의 숫자에 자릿값을 곱하세요. 숫자의 순서를 바꾸면 어떤 항이 달라지는지 확인하세요.", "Multiply each digit by its place value. Track which terms change when the digits move.", "用每位数字乘该位的位值。交换数字后，检查哪些项发生变化。"),
    numberBases: tr("오른쪽부터 1, b, b² 순으로 자릿값을 쓰세요. 각 자리의 숫자는 0 이상 b 미만입니다.", "From right to left, write the place values 1, b, b² and so on. Every digit is at least 0 and less than b.", "从右到左写出位值1、b、b²等。各位数字都不小于0且小于b。"),
    primeTest: tr("주어진 수의 제곱근 이하인 소수부터 나누어 보세요. 나누어떨어질 때마다 같은 소수가 몇 번 들어가는지 세세요.", "Test prime divisors up to the square root. When a prime divides the number, count how many copies of it occur.", "先用不超过所给数平方根的质数试除。遇到能整除的质数，数清它作为因数出现了几次。"),
    divisorPowers: tr("약수에 넣을 수 있는 각 소인수의 지수를 먼저 쓰고, 선택 수를 곱하세요.", "List the possible exponents of each prime in a divisor, then multiply the counts of choices.", "先列出因数中各个质因数可以取的指数，再把各自的选法数相乘。"),
    factorialFactors: tr("팩토리얼끼리 나눌 때는 공통 인수를 약분하세요. 큰 팩토리얼에서 소인수를 셀 때는 그 소수의 거듭제곱의 배수부터 확인하세요.", "Cancel common factors in a factorial quotient. For a prime in a large factorial, count multiples of its successive powers.", "两个阶乘相除时，先约去公因数。求质因数在大阶乘中的指数时，依次计算它的各次幂有多少个倍数。")
  };
  function exercise(id, strand, answer, prompt, solution, recheck = false, responseFormat = typeof answer === "number" ? "integer" : "decimal-or-fraction") {
    return Object.freeze({ id, section: recheck ? "recheck" : strand, strand, responseFormat, answer, prompt, solution });
  }
  function fractionParts(value) {
    const fraction = /^([+-]?\d{1,8})\s*\/\s*([1-9]\d{0,7})$/.exec(value);
    if (fraction) return [BigInt(fraction[1]), BigInt(fraction[2])];
    const decimal = /^([+-]?)(\d{0,8})\.(\d{1,8})$/.exec(value);
    if (decimal) return [BigInt(decimal[1] + (decimal[2] || "0") + decimal[3]), 10n ** BigInt(decimal[3].length)];
    if (/^[+-]?\d{1,8}$/.test(value)) return [BigInt(value), 1n];
    return null;
  }
  function workbook(clusterId, copy, strands, workbookItems, recheckItems, renderVisual) {
    const pack = Object.freeze({
      ...copy, clusterId, trackLabel, schemaVersion: 1, id: clusterId + "-v1", conceptDelivery: "embedded",
      contentOrigin: "gfield-original-authored-contest-workbook", studentSolutions: true,
      completionKey: "gfield-unit-workbook:" + clusterId + ":v1", strands: Object.freeze(strands),
      workbookItems: Object.freeze(workbookItems), recheckItems: Object.freeze(recheckItems),
      printPlan: Object.freeze({ itemsPerPracticePage: 2 }),
      ui: Object.freeze({ sectionLabels: Object.freeze({ ...strands, recheck: checkLabel }) })
    });
    function evaluateResponse(item, response) {
      const value = String(response).normalize("NFKC").trim().replace(/^−/, "-");
      if (typeof item.answer === "number") return /^[+-]?\d{1,10}$/.test(value) && Number(value) === item.answer;
      const entered = fractionParts(value);
      if (!entered) return false;
      const [numerator, denominator] = fractionParts(item.answer);
      return entered[0] * denominator === numerator * entered[1];
    }
    function validatePack() {
      const items = [...pack.workbookItems, ...pack.recheckItems];
      if (new Set(items.map(item => item.id)).size !== items.length || items.some(item =>
        (typeof item.answer === "number" ? !Number.isSafeInteger(item.answer) : !/^-?\d{1,8}\/[1-9]\d{0,7}$/.test(item.answer)) || !strands[item.strand] ||
        !["ko", "en", "zh-Hans"].every(locale => item.prompt[locale] && item.solution[locale]))) {
        throw new Error("CONTEST_FOUNDATIONS_INVALID_ITEM");
      }
      return true;
    }
    return Object.freeze({
      pack, validatePack, evaluateResponse, renderVisual,
      formatResult: item => String(item.answer),
      hintFor: (item, locale) => text(hints[item.strand], locale),
      solutionFor: (item, locale) => text(item.solution, locale)
    });
  }

  const rem = (number, strand, answer, prompt, solution, recheck) =>
    exercise("rem-" + number, strand, answer, prompt, solution, recheck);
  const count = (number, strand, answer, prompt, solution, recheck) =>
    exercise("count-" + number, strand, answer, prompt, solution, recheck);

  const remainders = workbook("contest-remainders", {
    title: tr("나머지와 합동식", "Remainders and congruences", "余数与同余式"),
    subtitle: tr("큰 수를 작은 나머지로 바꾸어 계산하세요.", "Replace large numbers with small remainders.", "用较小的余数代替大数进行计算。"),
    scopeNotice: tr("나머지를 비교하고, 큰 지수의 계산을 반복되는 나머지로 줄이는 경시 연습입니다.", "Practise comparing remainders and using cycles to handle large exponents.", "练习比较余数，并利用余数的周期处理较大的指数。"),
    conceptPages: [
      { title: tr("같은 나머지를 합동식으로 쓰기", "Write a congruence", "写出同余式"),
        body: tr("양의 정수 m으로 나눈 나머지는 0 이상 m 미만입니다. a와 b의 차가 m의 배수면 두 수의 나머지가 같습니다. 이를 a ≡ b (mod m)으로 씁니다. 덧셈, 뺄셈, 곱셈에서는 각 수를 나머지로 바꿔 계산할 수 있습니다.", "With a positive divisor m, the remainder is from 0 to m − 1. If a − b is a multiple of m, a and b have the same remainder. Write a ≡ b (mod m). You can use these remainders when adding, subtracting or multiplying.", "当除数m为正整数时，余数从0到m−1。若a−b是m的倍数，a和b的余数相同，记作a ≡ b (mod m)。加、减、乘时，可以先用余数替换原来的数。"),
        example: tr("37 ≡ 2 (mod 7), 24 ≡ 3 (mod 7)이므로 37 × 24의 나머지는 2 × 3 = 6입니다. −5도 7을 더하면 2이므로, 7로 나눈 나머지는 2입니다.", "37 ≡ 2 (mod 7) and 24 ≡ 3 (mod 7), so 37 × 24 has remainder 2 × 3 = 6. Adding 7 to −5 gives 2, so −5 also has remainder 2.", "37 ≡ 2 (mod 7)，24 ≡ 3 (mod 7)，所以37 × 24除以7的余数是2 × 3 = 6。−5加7得2，余数也是2。") },
      { title: tr("거듭제곱에서 한 주기 찾기", "Find the repeating cycle of powers", "找出幂的余数周期"),
        body: tr("앞의 나머지에 밑을 곱해 다음 나머지를 구합니다. 같은 나머지가 다시 나오면 그 뒤의 계산도 반복됩니다. 첫 항부터 반복되는 것을 확인한 뒤 지수를 주기의 길이로 나눕니다.", "Multiply the current remainder by the base to find the next one. When a remainder repeats, all later steps repeat too. If the cycle starts at the first power, divide the exponent by the cycle length.", "用当前余数乘底数，求出下一个余数。同一个余数再次出现后，之后的过程也会重复。确认周期从第一次幂开始后，用指数除以周期长度。"),
        example: tr("3의 거듭제곱의 일의 자리는 3, 9, 7, 1의 순서로 반복됩니다. 26을 4로 나눈 나머지가 2이므로 3²⁶의 일의 자리는 두 번째 수인 9입니다.", "Powers of 3 have units digits 3, 9, 7, 1 in a repeating cycle. The remainder of 26 divided by 4 is 2, so the units digit of 3²⁶ is the second entry, 9.", "3的幂的个位数字按3、9、7、1的顺序循环。26除以4余2，所以3²⁶的个位数字是第二个数9。") }
    ],
    teacherObservation: tr("학생에게 음수를 나눴을 때의 나머지를 설명하게 하세요. 지수가 주기의 배수인 예에서 나머지 0을 주기의 어느 항으로 해석하는지도 확인하세요.", "Ask the learner to explain the remainder of a negative integer. Check which entry they use when the exponent is a multiple of the cycle length.", "让学生解释负整数的余数。再给一个指数为周期长度倍数的例子，检查学生能否找到周期中的对应项。"),
    reflection: tr("같은 나머지가 돌아오면", "When a remainder returns", "余数再次出现时"),
    reflectionPrompt: tr("2의 거듭제곱을 5로 나눈 나머지의 주기를 찾아보세요. 같은 나머지가 돌아온 뒤 같은 순서가 반복되는 이유를 설명하세요.", "Find the cycle of remainders for powers of 2 divided by 5. Explain why the same sequence follows when a remainder returns.", "找出2的幂除以5的余数周期。解释为什么某个余数再次出现后，之后的顺序会重复。")
  }, {
    congruence: tr("나머지 계산", "Calculating remainders", "计算余数"),
    cycles: tr("반복되는 나머지", "Repeating remainders", "周期余数")
  }, [
    rem("01", "congruence", 5, tr("197을 12로 나눈 나머지를 구하세요.", "Find the remainder when 197 is divided by 12.", "求197除以12的余数。"), tr("197 = 12 × 16 + 5이므로 나머지는 5입니다.", "197 = 12 × 16 + 5, so the remainder is 5.", "197 = 12 × 16 + 5，所以余数是5。")),
    rem("02", "congruence", 3, tr("−29를 8로 나눈 나머지를 구하세요.", "Find the remainder when −29 is divided by 8.", "求−29除以8的余数。"), tr("−29 = 8 × (−4) + 3입니다. 3은 0 이상 8 미만입니다.", "−29 = 8 × (−4) + 3. The remainder 3 lies between 0 and 7.", "−29 = 8 × (−4) + 3，余数3在0到7之间。")),
    rem("03", "congruence", 7, tr("정수 n을 9로 나눈 나머지가 4일 때, 3n − 5를 9로 나눈 나머지를 구하세요.", "An integer n leaves remainder 4 when divided by 9. Find the remainder of 3n − 5 when divided by 9.", "整数n除以9余4。求3n − 5除以9的余数。"), tr("n을 4로 바꿔 3 × 4 − 5 = 7을 구합니다. 3n − 5와 7의 차는 9의 배수입니다.", "Use 4 in place of n to get 3 × 4 − 5 = 7. The difference from 3n − 5 is a multiple of 9.", "用4代替n，得3 × 4 − 5 = 7。3n − 5与7的差是9的倍数。")),
    rem("04", "congruence", 212, tr("211보다 크고 11로 나누면 나머지가 3인 가장 작은 정수를 구하세요.", "Find the least integer greater than 211 that leaves remainder 3 when divided by 11.", "求大于211且除以11余3的最小整数。"), tr("11 × 19 + 3 = 212입니다. 바로 앞 수 201은 211보다 작으므로 답은 212입니다.", "11 × 19 + 3 = 212. The preceding candidate is 201, so 212 is the least one above 211.", "11 × 19 + 3 = 212。上一个符合余数条件的数是201，所以答案是212。")),
    rem("05", "cycles", 3, tr("7⁴³의 일의 자리를 구하세요.", "Find the units digit of 7⁴³.", "求7⁴³的个位数字。"), tr("일의 자리는 7, 9, 3, 1의 순서로 반복됩니다. 43 = 4 × 10 + 3이므로 세 번째 수인 3입니다.", "The units digits cycle through 7, 9, 3, 1. Since 43 = 4 × 10 + 3, use the third digit, 3.", "个位数字按7、9、3、1循环。43 = 4 × 10 + 3，所以取第三个数3。")),
    rem("06", "cycles", 2, tr("3⁷⁴를 7로 나눈 나머지를 구하세요.", "Find the remainder when 3⁷⁴ is divided by 7.", "求3⁷⁴除以7的余数。"), tr("나머지가 3, 2, 6, 4, 5, 1로 반복됩니다. 74 = 6 × 12 + 2이므로 두 번째 수인 2입니다.", "The remainders cycle through 3, 2, 6, 4, 5, 1. Since 74 = 6 × 12 + 2, use the second entry, 2.", "余数按3、2、6、4、5、1循环。74 = 6 × 12 + 2，所以取第二个数2。")),
    rem("07", "cycles", 0, tr("2³⁹ + 5³⁹를 7로 나눈 나머지를 구하세요.", "Find the remainder when 2³⁹ + 5³⁹ is divided by 7.", "求2³⁹ + 5³⁹除以7的余数。"), tr("2의 나머지는 2, 4, 1로 반복됩니다. 39는 3의 배수이므로 2³⁹의 나머지는 1입니다. 5³ ≡ −1 (mod 7)이고 39 = 3 × 13이므로, 5³⁹의 나머지는 6입니다. 1 + 6 = 7이어서 전체 나머지는 0입니다.", "Powers of 2 give the cycle 2, 4, 1, so 2³⁹ leaves remainder 1. Since 5³ ≡ −1 (mod 7) and 39 = 3 × 13, 5³⁹ leaves remainder 6. Their sum is 7, giving remainder 0.", "2的幂的余数按2、4、1循环，所以2³⁹余1。5³ ≡ −1 (mod 7)，而39 = 3 × 13，所以5³⁹余6。1 + 6 = 7，最终余0。")),
    rem("08", "cycles", 4, tr("4⁵⁸을 9로 나눈 나머지를 구하세요.", "Find the remainder when 4⁵⁸ is divided by 9.", "求4⁵⁸除以9的余数。"), tr("4의 거듭제곱의 나머지는 4, 7, 1로 반복됩니다. 58 = 3 × 19 + 1이므로 답은 4입니다.", "The remainders of powers of 4 repeat as 4, 7, 1. Since 58 = 3 × 19 + 1, the answer is 4.", "4的幂的余数按4、7、1循环。58 = 3 × 19 + 1，所以余数是4。"))
  ], [
    rem("r01", "congruence", 6, tr("−42를 12로 나눈 나머지를 구하세요.", "Find the remainder when −42 is divided by 12.", "求−42除以12的余数。"), tr("−42 = 12 × (−4) + 6이므로 나머지는 6입니다.", "−42 = 12 × (−4) + 6, so the remainder is 6.", "−42 = 12 × (−4) + 6，所以余数是6。"), true),
    rem("r02", "congruence", 2, tr("56 × 37을 9로 나눈 나머지를 구하세요.", "Find the remainder when 56 × 37 is divided by 9.", "求56 × 37除以9的余数。"), tr("56 ≡ 2 (mod 9)이고 37 ≡ 1 (mod 9)이므로 곱의 나머지는 2입니다.", "56 ≡ 2 (mod 9) and 37 ≡ 1 (mod 9), so the product has remainder 2.", "56 ≡ 2 (mod 9)，37 ≡ 1 (mod 9)，所以乘积的余数是2。"), true),
    rem("r03", "cycles", 1, tr("9⁶⁸의 일의 자리를 구하세요.", "Find the units digit of 9⁶⁸.", "求9⁶⁸的个位数字。"), tr("9, 1이 반복됩니다. 68은 짝수이므로 주기의 마지막 수인 1입니다.", "The units digits alternate between 9 and 1. The exponent 68 is even, so use the last digit in the cycle, 1.", "个位数字在9和1之间交替。68是偶数，所以取周期末尾的1。"), true),
    rem("r04", "cycles", 3, tr("3⁴¹을 5로 나눈 나머지를 구하세요.", "Find the remainder when 3⁴¹ is divided by 5.", "求3⁴¹除以5的余数。"), tr("나머지가 3, 4, 2, 1로 반복됩니다. 41을 4로 나눈 나머지가 1이므로 답은 3입니다.", "The remainders repeat as 3, 4, 2, 1. Since 41 leaves remainder 1 when divided by 4, use the first entry, 3.", "余数按3、4、2、1循环。41除以4余1，所以取第一个数3。"), true)
  ]);

  const arrangements = workbook("contest-counting", {
    title: tr("곱의 법칙과 순열·조합", "The product rule, permutations and combinations", "乘法原理、排列与组合"),
    subtitle: tr("선택 단계를 나누고, 순서를 바꿨을 때 같은 경우인지 판단하세요.", "Break a choice into stages and decide whether order matters.", "把选择分成几步，并判断顺序会不会改变结果。"),
    scopeNotice: tr("단계별 선택, 중복 없는 배열, 순서를 따지지 않는 선택을 연습합니다.", "Practise choices in stages, arrangements without repetition and unordered selections.", "练习分步选择、不重复的排列以及不计顺序的选择。"),
    conceptPages: [
      { title: tr("선택 단계를 곱하기", "Multiply the choices at each stage", "各步选法相乘"),
        body: tr("앞에서 어떤 것을 골라도 다음 단계의 선택 수가 같은 경우에는 단계별 선택 수를 곱합니다. 경우마다 선택 수가 달라지면 같은 구조끼리 나눠 각각 센 뒤 더합니다. 여러 자리에 다른 대상을 놓을 때는 앞에서 쓴 대상을 뺍니다.", "When each earlier choice leaves the same number of options for the next stage, multiply the stage counts. If that number varies, split the task into disjoint cases, count each case and add. For distinct objects, remove any object already used.", "如果前一步无论怎样选择，下一步的选法数都相同，就把各步选法数相乘。如果选法数不同，就分成互不重叠的情况分别计算，再相加。排列不同物件时，要排除已用的物件。"),
        example: tr("5명 중 대표와 부대표를 정하면 대표는 5가지, 부대표는 4가지입니다. 역할이 다르므로 5 × 4 = 20가지입니다.", "For a leader and a deputy from five people, there are five choices for leader and four for deputy. The two roles are distinct, so there are 5 × 4 = 20 choices.", "从5人中选出组长和副组长，组长有5种选法，副组长有4种。两个职务不同，所以有5 × 4 = 20种选法。") },
      { title: tr("순서만 다른 경우를 한 묶음으로 세기", "Count each unordered selection once", "同一组选项只数一次"),
        body: tr("순서를 바꾸면 다른 결과인 배열에서는 순서를 그대로 셉니다. 같은 집합이 되면 똑같은 선택으로 셉니다. 서로 다른 r개를 뽑고 순서대로 세었을 때 한 집합이 r!번씩 나오므로 총수를 r!로 나눕니다.", "For an arrangement, changing the order gives a new outcome. For a selection, any order of the same objects gives the same set. Counting r distinct objects in order counts every set r! times, so divide the ordered count by r!.", "排列中，改变顺序就得到不同结果。组合只看选到哪些物件。同一组r个不同物件有r!种顺序，因此用有序的总数除以r!。"),
        example: tr("5명 중 역할이 같은 위원 2명을 뽑으면, 순서대로 세었을 때 한 쌍이 두 번씩 나옵니다. 위원 두 명의 조합은 (5 × 4) ÷ 2 = 10가지입니다.", "For a two-person committee out of five, each pair is counted twice if you choose in order. The number of committees is (5 × 4) ÷ 2 = 10.", "从5人中选2人当委员，顺次选会把每一组数两次。委员组合共有(5 × 4) ÷ 2 = 10种。") }
    ],
    teacherObservation: tr("역할이 다른 두 자리와 같은 위원 두 명을 비교하게 하세요. 순서대로 세었을 때 같은 선택이 몇 번씩 나오는지 설명하게 하세요.", "Compare two distinct roles with two equal committee places. Ask the learner to explain how many times an ordered count repeats each selection.", "比较两个不同职务与两个没有职务之分的委员名额。让学生说明按顺序计算时，同一种选法会被数几次。"),
    reflection: tr("문장 하나가 바꾸는 경우의 수", "How one sentence changes the count", "一句话怎样改变选法数"),
    reflectionPrompt: tr("6명 중 3명을 뽑는 상황을 만드세요. 역할이 같은 때와 세 역할이 다른 때의 경우의 수를 비교하고, 두 답의 비를 설명하세요.", "Invent a situation that selects three people from six. Compare a three-person group with three distinct roles, and explain the ratio between the counts.", "设计一个从6人中选3人的情境，比较组成小组和分配三个不同职务时的选法数，并解释两者的比。")
  }, {
    product: tr("단계별 선택과 배열", "Staged choices and arrangements", "分步选择与排列"),
    selection: tr("순서 없는 선택", "Unordered selections", "不计顺序的选择")
  }, [
    count("01", "product", 30, tr("빵 3종, 속재료 5종, 음료 2종 중 하나씩 고르는 방법은 몇 가지인가요?", "There are 3 breads, 5 fillings and 2 drinks. How many ways can you choose one of each?", "有3种面包、5种馅料和2种饮料。每类各选一种，有多少种选法？"), tr("각 단계에서 선택 수가 3, 5, 2이므로 3 × 5 × 2 = 30가지입니다.", "The three stages have 3, 5 and 2 choices, giving 3 × 5 × 2 = 30.", "三步分别有3、5、2种选法，所以共有3 × 5 × 2 = 30种。")),
    count("02", "product", 48, tr("숫자 0, 1, 2, 3, 4 중 서로 다른 세 개를 써서 만드는 세 자리 자연수는 몇 개인가요?", "How many three-digit positive integers can you make from three different digits chosen from 0, 1, 2, 3 and 4?", "从0、1、2、3、4中选3个不同的数字，可以组成多少个三位正整数？"), tr("백의 자리는 1부터 4까지 4가지입니다. 첫 숫자를 제외하면 십의 자리는 4가지, 두 숫자를 제외하면 일의 자리는 3가지입니다. 4 × 4 × 3 = 48입니다.", "There are 4 choices for the hundreds digit, 4 remaining choices for the tens digit and 3 for the units digit. The total is 4 × 4 × 3 = 48.", "百位有4种选法，十位剩下4种，个位剩下3种，所以共有4 × 4 × 3 = 48个。")),
    count("03", "product", 48, tr("A, B, C, D, E를 한 번씩 쓰고 A와 E가 붙도록 배열하는 방법은 몇 가지인가요?", "How many arrangements use A, B, C, D and E once each, with A and E next to each other?", "A、B、C、D、E各用一次，且A和E相邻，有多少种排列？"), tr("A와 E를 한 덩어리로 보면 배열할 대상이 네 개라 4 × 3 × 2 × 1 = 24가지입니다. 덩어리 안은 AE, EA 두 가지이므로 24 × 2 = 48입니다.", "Treat A and E as one block. The four objects can be arranged in 4 × 3 × 2 × 1 = 24 ways. Each block can be AE or EA, giving 24 × 2 = 48.", "把A和E看作一个整体。4个对象的排列有4 × 3 × 2 × 1 = 24种。整体内部有AE、EA两种，所以共有24 × 2 = 48种。")),
    count("04", "product", 30, tr("학생 6명 중 서로 다른 두 명에게 발표와 기록 역할을 한 가지씩 맡기는 방법은 몇 가지인가요?", "From six students, choose a presenter and a recorder. How many assignments use two different students?", "从6名学生中选出两名不同的学生，一名负责报告，一名负责记录。有多少种分配方法？"), tr("발표 학생을 6가지로 정한 뒤 남은 5명 중 기록 학생을 고릅니다. 6 × 5 = 30가지입니다.", "Choose the presenter in 6 ways and the recorder in 5 remaining ways, giving 6 × 5 = 30.", "先选报告员，有6种选法；再从剩下的5人中选记录员，共有6 × 5 = 30种。")),
    count("05", "selection", 35, tr("서로 다른 책 7권 중 3권을 빌리는 방법은 몇 가지인가요?", "How many ways can you borrow three of seven different books?", "从7本不同的书中借3本，有多少种选法？"), tr("순서대로 세면 7 × 6 × 5 = 210입니다. 같은 책 세 권이 3 × 2 × 1 = 6번씩 세어지므로 210 ÷ 6 = 35가지입니다.", "Ordered choices give 7 × 6 × 5 = 210. Each group of three appears 3 × 2 × 1 = 6 times, so there are 210 ÷ 6 = 35 groups.", "按顺序选有7 × 6 × 5 = 210种。每组书被数了3 × 2 × 1 = 6次，所以有210 ÷ 6 = 35种选法。")),
    count("06", "selection", 60, tr("A팀 5명, B팀 4명 중 각 팀에서 역할이 같은 대표를 2명씩 뽑는 방법은 몇 가지인가요?", "Team A has five people and team B has four. How many ways can you choose two representatives of equal rank from each team?", "A队有5人，B队有4人。每队各选2名不分职务的代表，有多少种选法？"), tr("A팀에서 (5 × 4) ÷ 2 = 10가지, B팀에서 (4 × 3) ÷ 2 = 6가지입니다. 두 팀의 선택을 짝지으면 10 × 6 = 60가지입니다.", "Team A offers (5 × 4) ÷ 2 = 10 pairs and team B offers (4 × 3) ÷ 2 = 6. Pair the choices from the teams to get 10 × 6 = 60.", "A队有(5 × 4) ÷ 2 = 10种，B队有(4 × 3) ÷ 2 = 6种。两队的选法配对，共有10 × 6 = 60种。")),
    count("07", "selection", 35, tr("오른쪽 4번과 위쪽 3번만 이동해 도착하는 경로는 몇 가지인가요?", "How many paths consist of exactly four steps right and three steps up?", "恰好向右走4步、向上走3步，共有多少条路径？"), tr("일곱 자리 중 위로 가는 세 자리만 고르면 나머지는 오른쪽입니다. (7 × 6 × 5) ÷ (3 × 2 × 1) = 35가지입니다.", "Choose the three positions for upward steps. The other four positions are rightward steps. The count is (7 × 6 × 5) ÷ (3 × 2 × 1) = 35.", "从7个位置中选出3个向上走的位置，其余向右走。共有(7 × 6 × 5) ÷ (3 × 2 × 1) = 35条。")),
    count("08", "selection", 50, tr("8명 중 위원 3명을 뽑습니다. 지우와 민서가 둘 다 뽑히는 경우를 제외하면 몇 가지인가요?", "Choose three committee members from eight people. How many committees are possible if Jiwoo and Minseo cannot both be on the committee?", "从8人中选3名委员。若智友和敏书不能同时当选，有多少种选法？"), tr("조건 없이 세 명을 뽑는 방법은 (8 × 7 × 6) ÷ 6 = 56가지입니다. 두 사람이 이미 뽑힌 경우 세 번째 위원은 6가지이므로 56 − 6 = 50가지입니다.", "There are (8 × 7 × 6) ÷ 6 = 56 committees before applying the restriction. Six include both named people, because the third member can be any of the other six. This leaves 56 − 6 = 50.", "任选3人有(8 × 7 × 6) ÷ 6 = 56种。两人同时当选时，第三人有6种选法。去掉这6种，剩下50种。"))
  ], [
    count("r01", "product", 40, tr("티셔츠 5종, 바지 4종, 신발 2종에서 하나씩 고르는 방법은 몇 가지인가요?", "How many outfits use one of five shirts, one of four pairs of trousers and one of two pairs of shoes?", "从5件上衣、4条裤子和2双鞋中各选一样，有多少种搭配？"), tr("5 × 4 × 2 = 40가지입니다.", "There are 5 × 4 × 2 = 40 outfits.", "共有5 × 4 × 2 = 40种搭配。"), true),
    count("r02", "product", 18, tr("0, 1, 2, 3 중 서로 다른 세 숫자로 세 자리 자연수를 만듭니다. 몇 개인가요?", "How many three-digit positive integers can you make from three different digits chosen from 0, 1, 2 and 3?", "从0、1、2、3中选3个不同数字，可以组成多少个三位正整数？"), tr("백의 자리에 0을 쓸 수 없으므로 3가지입니다. 십의 자리는 남은 3가지, 일의 자리는 2가지입니다. 3 × 3 × 2 = 18입니다.", "The first digit has 3 choices because it must be nonzero. There are 3 and 2 choices left for the other positions, giving 3 × 3 × 2 = 18.", "百位有3种选法，十位剩3种，个位剩2种。共有3 × 3 × 2 = 18个。"), true),
    count("r03", "selection", 20, tr("서로 다른 색 6개에서 색 3개를 고르는 방법은 몇 가지인가요?", "How many ways can you select three of six different colours?", "从6种不同颜色中选3种，有多少种选法？"), tr("색 세 가지를 고른 한 묶음은 순서를 바꾸면 6번 나옵니다. (6 × 5 × 4) ÷ 6 = 20입니다.", "Every group of three colours appears in 6 orders. The answer is (6 × 5 × 4) ÷ 6 = 20.", "每组3种颜色有6种顺序，所以共有(6 × 5 × 4) ÷ 6 = 20种选法。"), true),
    count("r04", "selection", 60, tr("A팀 4명과 B팀 5명 중 각 팀에서 2명씩 뽑는 방법은 몇 가지인가요?", "How many ways can you choose two people from team A of four and two people from team B of five?", "A队有4人，B队有5人。每队各选2人，有多少种选法？"), tr("A팀에서 6가지, B팀에서 10가지이므로 6 × 10 = 60가지입니다.", "There are 6 pairs from team A and 10 from team B, giving 6 × 10 = 60.", "A队有6种，B队有10种，所以共有6 × 10 = 60种。"), true)
  ]);

  const geo = (number, strand, answer, prompt, solution, recheck) =>
    exercise("geo-prob-" + number, strand, answer, prompt, solution, recheck);
  const bound = (number, strand, answer, prompt, solution, recheck) =>
    exercise("extrema-" + number, strand, answer, prompt, solution, recheck);

  const areaDiagrams = Object.freeze({
    "geo-prob-01": { shape: "rectangle", label: tr("가로 10, 세로 6인 직사각형 안의 가로 4, 세로 3인 영역", "A 4-by-3 marked region inside a 10-by-6 rectangle", "10×6的长方形中标出4×3的区域") },
    "geo-prob-03": { shape: "disk", label: tr("반지름 6인 원 안의 반지름 3인 동심원", "A radius-3 disk marked inside a radius-6 disk with the same centre", "半径为6的圆内标出半径为3的同心圆") },
    "geo-prob-06": { shape: "triangle", label: tr("한 변이 6인 정사각형의 왼쪽 아래에서 두 직각변이 4인 삼각형", "A square of side 6 with a triangle of legs 4 at its lower left corner", "边长为6的正方形左下角标出两条直角边长为4的三角形") }
  });
  function renderSampleRegion(item, locale) {
    const diagram = areaDiagrams[item.id];
    if (!diagram) return "";
    return '<figure class="contest-region-diagram"><div class="contest-region ' + diagram.shape +
      '" aria-hidden="true"><span></span></div><figcaption>' + text(diagram.label, locale) + '</figcaption></figure>';
  }
  const geometricProbability = workbook("contest-geometric-probability", {
    title: tr("넓이로 구하는 확률", "Finding probability with area", "用面积求概率"),
    subtitle: tr("가능한 결과를 영역으로 나타내고 넓이의 비를 구하세요.", "Draw the possible outcomes as a region and compare areas.", "用区域表示可能的结果，再比较面积。"),
    scopeNotice: tr("점을 고르게 고르는 상황과 두 값을 독립적으로 고르는 상황을 다룹니다. 답은 분수나 정확한 소수로 쓰세요.", "Practise uniform point selection and two independent choices. Give each answer as a fraction or an exact decimal.", "练习在区域内均匀选点和两个独立随机取值的问题。用分数或精确小数作答。"),
    conceptPages: [
      { title: tr("조건을 만족하는 영역의 넓이", "Measure the region that meets the condition", "测量符合条件的区域"),
        body: tr("점을 영역 전체에서 고르게 선택하면 넓이가 같은 부분들의 확률도 같아요. 조건을 만족하는 부분의 넓이를 전체 넓이로 나눕니다. 경계선의 넓이는 0이라 경계선을 포함해도 확률은 같아요.", "A point chosen uniformly gives equal probabilities to parts of equal area. Divide the area that meets the condition by the total area. A boundary line has zero area, so including it leaves the probability unchanged.", "在区域内均匀选点时，面积相同的部分所对应的概率相同。用符合条件的面积除以总面积。边界线的面积为0，把边界计入也不改变概率。"),
        example: tr("반지름 5인 원 안에서 점을 고릅니다. 중심에서 3보다 멀리 있는 영역은 원에서 반지름 3인 원을 뺀 부분입니다. 확률은 (25π − 9π) ÷ 25π = 16/25입니다.", "Choose a point in a disk of radius 5. The points farther than 3 from the centre lie outside the disk of radius 3. The probability is (25π − 9π) ÷ 25π = 16/25.", "在半径为5的圆内选一点。离圆心超过3的点在半径为3的小圆外。概率是(25π − 9π) ÷ 25π = 16/25。") },
      { title: tr("두 선택을 좌표로 나타내기", "Represent two choices by coordinates", "用坐标表示两个随机取值"),
        body: tr("x와 y를 각각 일정한 구간에서 고르게, 서로 독립적으로 고르면 (x, y)는 직사각형에 고르게 놓입니다. 만족해야 하는 식을 경계선으로 그립니다. 제외되는 쪽이 더 간단하면 전체에서 그 넓이를 빼세요.", "Independent uniform choices of x and y from two intervals give a uniform point (x, y) in a rectangle. Use the condition to draw the boundary. If the excluded region is simpler, subtract its area from the total.", "在两个区间内分别独立、均匀地选取x与y，点(x, y)就在一个长方形内均匀分布。用条件画出边界。如果排除的区域更容易求面积，就从总面积中减去它。"),
        example: tr("x와 y를 각각 0부터 4까지 고르면 전체 넓이는 16입니다. x + y ≤ 3인 쪽은 두 직각변이 3인 삼각형이라 넓이가 9/2입니다. 확률은 (9/2) ÷ 16 = 9/32입니다.", "Choose x and y independently from 0 to 4, giving total area 16. For x + y ≤ 3, the region is a right triangle with legs 3, so its area is 9/2. The probability is (9/2) ÷ 16 = 9/32.", "从0到4独立选取x与y，总面积是16。满足x + y ≤ 3的区域是两条直角边长均为3的三角形，面积是9/2。概率是(9/2) ÷ 16 = 9/32。") }
    ],
    teacherObservation: tr("전체 영역, 경계선, 조건을 만족하는 쪽을 학생이 각각 짚도록 하세요. 두 선택이 독립이라는 조건이 그림에 어떻게 반영되는지도 확인하세요.", "Ask the learner to point to the full region, the boundary and the side that meets the condition. Check how the two independent choices appear in the diagram.", "让学生分别指出整个区域、边界和符合条件的一侧，再检查图中怎样体现两次选择相互独立。"),
    reflection: tr("반대쪽을 먼저 세기", "Measure the complement first", "先算对立事件的面积"),
    reflectionPrompt: tr("직사각형 안에서 점을 골라 가장자리와의 거리를 묻는 문제를 만드세요. 조건을 만족하는 영역을 직접 구하는 방법과 반대쪽을 빼는 방법을 비교하세요.", "Write a problem about the distance of a point from the edge of a rectangle. Compare measuring the target region directly with using its complement.", "编一道关于长方形内的点到边缘距离的题。比较直接求目标区域面积和先求对立事件面积的方法。")
  }, {
    region: tr("영역의 넓이 비", "Ratios of areas", "面积之比"),
    coordinates: tr("좌표와 여사건", "Coordinates and complements", "坐标与对立事件")
  }, [
    geo("01", "region", "1/5", tr("가로 10 cm, 세로 6 cm인 카드에서 점을 고르게 고릅니다. 카드 안의 가로 4 cm, 세로 3 cm인 표시 영역에 떨어질 확률은 얼마인가요?", "A point is chosen uniformly from a 10 cm by 6 cm card. What is the probability it lands in a marked 4 cm by 3 cm rectangle inside the card?", "在10厘米×6厘米的卡片上均匀选一点。点落在卡片上4厘米×3厘米的标记长方形内的概率是多少？"), tr("표시 영역 넓이는 4 × 3 = 12이고 전체는 10 × 6 = 60입니다. 확률은 12/60 = 1/5입니다.", "The marked area is 4 × 3 = 12 and the total area is 10 × 6 = 60. The probability is 12/60 = 1/5.", "标记区域面积为4 × 3 = 12，总面积为10 × 6 = 60。概率为12/60 = 1/5。")),
    geo("02", "region", "3/8", tr("한 변이 8인 정사각형에서 점을 고르게 고릅니다. 밑변이 8이고 수직 높이가 6인 내부 삼각형에 속할 확률은 얼마인가요?", "A point is chosen uniformly from a square of side 8. A triangle inside it has base 8 and perpendicular height 6. What is the probability that the point lies inside the triangle?", "在边长为8的正方形内均匀选一点。里面有一个底为8、垂直高为6的三角形。点落在三角形内的概率是多少？"), tr("삼각형 넓이는 8 × 6 ÷ 2 = 24, 정사각형 넓이는 64입니다. 확률은 24/64 = 3/8입니다.", "The triangle has area 8 × 6 ÷ 2 = 24 and the square has area 64. The probability is 24/64 = 3/8.", "三角形面积为8 × 6 ÷ 2 = 24，正方形面积为64。概率为24/64 = 3/8。")),
    geo("03", "region", "1/4", tr("반지름 6인 원 안에서 점을 고르게 고릅니다. 중심에서 거리가 3 이내일 확률은 얼마인가요?", "A point is chosen uniformly from a disk of radius 6. What is the probability that it is at most 3 units from the centre?", "在半径为6的圆内均匀选一点。它离圆心的距离不超过3的概率是多少？"), tr("조건을 만족하는 원의 넓이는 9π, 전체 넓이는 36π입니다. 확률은 9 ÷ 36 = 1/4입니다.", "The inner disk has area 9π and the full disk has area 36π. The probability is 9 ÷ 36 = 1/4.", "小圆面积为9π，大圆面积为36π。概率为9 ÷ 36 = 1/4。")),
    geo("04", "region", "4/9", tr("반지름 6인 원 안에서 점을 고르게 고릅니다. 중심에서 거리가 3 이상 5 이하일 확률은 얼마인가요?", "A point is chosen uniformly from a disk of radius 6. What is the probability that its distance from the centre is between 3 and 5, inclusive?", "在半径为6的圆内均匀选一点。它离圆心的距离在3到5之间（含端点）的概率是多少？"), tr("고리의 넓이는 25π − 9π = 16π입니다. 전체 넓이는 36π이므로 확률은 16/36 = 4/9입니다.", "The ring has area 25π − 9π = 16π. The total area is 36π, so the probability is 16/36 = 4/9.", "圆环面积为25π − 9π = 16π，总面积是36π。概率为16/36 = 4/9。")),
    geo("05", "coordinates", "2/5", tr("가로 10, 세로 8인 판에서 점을 고르게 고릅니다. 가장 가까운 변까지의 거리가 1 이하일 확률은 얼마인가요?", "A point is chosen uniformly from a 10-by-8 board. What is the probability that its distance from the nearest edge is at most 1?", "在长10、宽8的板上均匀选一点。它离最近一条边的距离不超过1的概率是多少？"), tr("네 변에서 1씩 안으로 들어간 직사각형의 넓이는 8 × 6 = 48입니다. 원하는 부분은 전체 80에서 48을 뺀 32이므로 확률은 32/80 = 2/5입니다.", "The inner rectangle one unit away from the edges has area 8 × 6 = 48. The desired area is 80 − 48 = 32, giving 32/80 = 2/5.", "每条边向内缩1，内部长方形的面积为8 × 6 = 48。目标面积为80 − 48 = 32，概率为32/80 = 2/5。")),
    geo("06", "coordinates", "2/9", tr("x와 y를 각각 0부터 6까지 독립적으로 고르게 고릅니다. x + y ≤ 4일 확률은 얼마인가요?", "Choose x and y independently and uniformly from 0 to 6. What is the probability that x + y ≤ 4?", "从0到6独立且均匀地选取x和y。x + y ≤ 4的概率是多少？"), tr("가능한 점은 한 변이 6인 정사각형 안입니다. x + y = 4의 아래쪽 삼각형 넓이는 4 × 4 ÷ 2 = 8이므로 확률은 8/36 = 2/9입니다.", "The possible points form a square of side 6. The triangle below x + y = 4 has area 4 × 4 ÷ 2 = 8, so the probability is 8/36 = 2/9.", "所有可能的点组成边长为6的正方形。x + y = 4下方的三角形面积为4 × 4 ÷ 2 = 8，所以概率为8/36 = 2/9。")),
    geo("07", "coordinates", "7/16", tr("x와 y를 각각 0부터 1까지 독립적으로 고르게 고릅니다. 두 값의 차의 절댓값이 1/4 이하일 확률은 얼마인가요?", "Choose x and y independently and uniformly from 0 to 1. What is the probability that their absolute difference is at most 1/4?", "从0到1独立且均匀地选取x和y。两数之差的绝对值不超过1/4的概率是多少？"), tr("띠의 바깥쪽은 두 직각변이 3/4인 삼각형 두 개입니다. 제외 넓이는 2 × (3/4)² ÷ 2 = 9/16입니다. 확률은 1 − 9/16 = 7/16입니다.", "The complement is two triangles, each with legs 3/4. Their combined area is 2 × (3/4)² ÷ 2 = 9/16. The desired probability is 1 − 9/16 = 7/16.", "带状区域外有两个三角形，每个三角形的两条直角边长为3/4。总排除面积为2 × (3/4)² ÷ 2 = 9/16。所求概率为1 − 9/16 = 7/16。")),
    geo("08", "coordinates", "16/25", tr("두 친구가 약속 시각부터 20분 동안 서로 독립적으로 고르게 도착합니다. 먼저 도착한 친구가 8분간 기다릴 때 만날 확률은 얼마인가요?", "Two friends arrive independently and uniformly over the same 20-minute interval. The first to arrive waits 8 minutes. What is the probability they meet?", "两位朋友在同一个20分钟内独立、均匀地到达。先到的人等8分钟。两人碰面的概率是多少？"), tr("도착 시각의 차가 8을 넘는 부분은 두 직각변이 12인 삼각형 두 개입니다. 제외 넓이는 144, 전체는 400입니다. 확률은 (400 − 144) ÷ 400 = 16/25입니다.", "An arrival gap greater than 8 gives two right triangles with legs 12. The excluded area is 144 and the total is 400. The probability is (400 − 144) ÷ 400 = 16/25.", "到达时间差超过8对应两个直角边长为12的直角三角形。排除面积为144，总面积为400。概率为(400 − 144) ÷ 400 = 16/25。"))
  ], [
    geo("r01", "region", "5/44", tr("가로 11, 세로 8인 직사각형 안에 밑변 5, 수직 높이 4인 삼각형이 있습니다. 직사각형에서 점을 고르게 고를 때 삼각형에 속할 확률은 얼마인가요?", "An 11-by-8 rectangle contains a triangle of base 5 and perpendicular height 4. A point is chosen uniformly from the rectangle. What is the probability it lies inside the triangle?", "长11、宽8的长方形内有一个底为5、垂直高为4的三角形。在长方形内均匀选一点，点落在三角形内的概率是多少？"), tr("삼각형의 넓이는 10, 전체 넓이는 88이므로 확률은 10/88 = 5/44입니다.", "The triangle has area 10 and the rectangle has area 88. The probability is 10/88 = 5/44.", "三角形面积为10，长方形面积为88，所以概率为10/88 = 5/44。"), true),
    geo("r02", "region", "7/16", tr("반지름 8인 원에서 점을 고르게 고릅니다. 중심에서 거리가 6 이상일 확률은 얼마인가요?", "Choose a point uniformly in a disk of radius 8. What is the probability it is at least 6 units from the centre?", "在半径为8的圆内均匀选一点。它离圆心的距离至少为6的概率是多少？"), tr("큰 원에서 반지름 6인 원을 빼면 넓이가 28π입니다. 전체가 64π이므로 확률은 28/64 = 7/16입니다.", "Remove the disk of radius 6 from the disk of radius 8 to get area 28π. The total area is 64π, giving 28/64 = 7/16.", "从大圆中去掉半径为6的小圆，面积为28π。总面积是64π，所以概率为28/64 = 7/16。"), true),
    geo("r03", "coordinates", "9/32", tr("x와 y를 각각 0부터 8까지 독립적으로 고르게 고릅니다. x + y ≥ 10일 확률은 얼마인가요?", "Choose x and y independently and uniformly from 0 to 8. What is the probability that x + y ≥ 10?", "从0到8独立且均匀地选取x和y。x + y ≥ 10的概率是多少？"), tr("경계선은 (2, 8)과 (8, 2)를 지납니다. 오른쪽 위 삼각형 넓이는 6 × 6 ÷ 2 = 18이고, 전체는 64이므로 확률은 18/64 = 9/32입니다.", "The boundary meets the square at (2, 8) and (8, 2). The top-right triangle has area 6 × 6 ÷ 2 = 18. The total is 64, so the probability is 18/64 = 9/32.", "边界经过(2, 8)和(8, 2)。右上角三角形面积为6 × 6 ÷ 2 = 18。总面积为64，所以概率为18/64 = 9/32。"), true),
    geo("r04", "coordinates", "4/7", tr("가로 14, 세로 10인 판에서 점을 고르게 고릅니다. 가장 가까운 변까지의 거리가 2 이하일 확률은 얼마인가요?", "A point is chosen uniformly from a 14-by-10 board. What is the probability that its distance from the nearest edge is at most 2?", "在长14、宽10的板上均匀选一点。它离最近一条边的距离不超过2的概率是多少？"), tr("안쪽 직사각형의 넓이는 10 × 6 = 60이고 전체는 140입니다. 가장자리 쪽 넓이는 80이므로 확률은 80/140 = 4/7입니다.", "The inner rectangle has area 10 × 6 = 60. The total is 140. The strip along the edges has area 80, so the probability is 80/140 = 4/7.", "内部长方形的面积为10 × 6 = 60，总面积为140。靠近边缘的面积为80，所以概率是80/140 = 4/7。"), true)
  ], renderSampleRegion);

  const extrema = workbook("contest-extrema", {
    title: tr("상한·하한과 최댓값·최솟값", "Bounds, maximum and minimum values", "上界、下界、最大值与最小值"),
    subtitle: tr("값이 어디까지 커지거나 작아질 수 있는지, 그 값이 실제로 가능한지 확인하세요.", "Find a bound and check whether an allowed choice attains it.", "找出取值的界，并检查是否有满足条件的取值达到这个界。"),
    scopeNotice: tr("조건에서 값의 범위를 찾고 정수 조건이나 주어진 구간을 확인합니다. 답은 정수로 쓰세요.", "Use the conditions to bound a value, then check the allowed interval or integer restriction. Give each answer as an integer.", "用条件确定取值的界，再检查区间或整数限制。用整数作答。"),
    conceptPages: [
      { title: tr("모든 값에 적용되는 한계와 그 값을 만드는 예", "A bound and an example that attains it", "找出界并举出达到界的例子"),
        body: tr("모든 값이 어떤 수 이하이면 그 수는 상한입니다. 그 상한을 실제로 만드는 값이 있으면 그 상한이 최댓값이에요. 최솟값은 모든 값이 그 수 이상임을 보이고 실제로 그 수가 나오는 경우를 찾습니다.", "An upper bound is at least as large as every possible value. It is the maximum if an allowed choice attains it. To prove a minimum, show that every possible value is at least the proposed value and give a choice that reaches it.", "如果一个数不小于所有可能的值，它就是一个上界。如果有满足条件的取值达到这个上界，它就是最大值。要证明最小值，先证明所有可能的值都不小于它，再举出达到它的例子。"),
        example: tr("x와 y가 0 이상이고 x + y = 9이면 2x + 5y = 45 − 3x ≤ 45입니다. x = 0, y = 9일 때 45가 되므로 최댓값은 45입니다.", "If x and y are nonnegative and x + y = 9, then 2x + 5y = 45 − 3x ≤ 45. The choice x = 0 and y = 9 attains 45, so 45 is the maximum.", "若x、y均为非负数且x + y = 9，则2x + 5y = 45 − 3x ≤ 45。当x = 0、y = 9时等号成立，所以最大值是45。") },
      { title: tr("완전제곱식으로 조건에 맞는 값 찾기", "Complete the square and check allowed values", "配方后检查允许的取值"),
        body: tr("x + y = s일 때 xy = (s ÷ 2)² − (x − s ÷ 2)²입니다. 빼는 제곱이 가장 작을 때 곱이 가장 커져요. x가 정수이거나 범위에 제한이 있으면, 그 조건을 만족하는 값 중 s ÷ 2에 가장 가까운 값을 고릅니다.", "When x + y = s, the product is (s ÷ 2)² − (x − s ÷ 2)². The product is largest when the subtracted square is smallest. With an integer or interval restriction, choose an allowed value of x closest to s ÷ 2.", "当x + y = s时，乘积为(s ÷ 2)² − (x − s ÷ 2)²。减去的平方最小时，乘积最大。如果x必须是整数或受区间限制，就在允许的取值中找最接近s ÷ 2的值。"),
        example: tr("두 양의 정수의 합이 13이면 가운데 값은 6.5입니다. 가장 가까운 허용 정수는 6과 7이므로 곱의 최댓값은 6 × 7 = 42입니다.", "For two positive integers with sum 13, the midpoint is 6.5. The closest allowed integers are 6 and 7, giving a maximum product of 6 × 7 = 42.", "两个正整数的和为13时，中点是6.5。最接近它的整数是6和7，所以乘积的最大值为6 × 7 = 42。") }
    ],
    teacherObservation: tr("학생이 한계를 보인 식과 그 한계에 도달하는 예를 따로 설명하게 하세요. 예가 모든 조건을 만족하는지 확인하세요.", "Ask the learner to explain the bound and give an example that attains it. Check the example against every condition.", "让学生说明怎样得到这个界，再举出达到它的例子，并逐一核对例子是否满足所有条件。"),
    reflection: tr("조건을 바꾸면 최댓값은 어떻게 될까요?", "Change a condition and find the new maximum", "改变条件后求新的最大值"),
    reflectionPrompt: tr("합이 18인 양의 정수 두 개의 곱을 생각해 보세요. 이제 한 수가 6 이하여야 할 때, 최댓값과 그 값을 만드는 두 수를 설명하세요.", "Find the maximum product of two positive integers with sum 18. Then require one number to be at most 6 and explain the new maximum and the pair that attains it.", "求和为18的两个正整数的最大乘积。再加上其中一个数不超过6的条件，说明新的最大值以及达到它的两个数。")
  }, {
    bound: tr("부등식과 가능한 값", "Inequalities and feasible values", "不等式与可行取值"),
    balance: tr("완전제곱식과 허용 범위", "Completing the square and allowed values", "配方与取值范围")
  }, [
    bound("01", "bound", 36, tr("x와 y는 0 이상이고 x + y = 12입니다. 3x + 2y의 최댓값을 구하세요.", "Let x and y be nonnegative with x + y = 12. Find the maximum of 3x + 2y.", "已知x、y均为非负数且x + y = 12。求3x + 2y的最大值。"), tr("3x + 2y = 36 − y ≤ 36입니다. x = 12, y = 0일 때 36이 됩니다.", "Since 3x + 2y = 36 − y ≤ 36, and x = 12 and y = 0 give 36, the maximum is 36.", "3x + 2y = 36 − y ≤ 36。当x = 12、y = 0时等号成立，最大值是36。")),
    bound("02", "bound", 8, tr("2 ≤ x ≤ 7일 때 x² + 4의 최솟값을 구하세요.", "Find the minimum of x² + 4 for 2 ≤ x ≤ 7.", "当2 ≤ x ≤ 7时，求x² + 4的最小值。"), tr("x ≥ 2이므로 x² ≥ 4입니다. x = 2는 주어진 범위에 속하고 x² + 4 = 8이 됩니다.", "Since x ≥ 2, its square is at least 4. The allowed value x = 2 gives x² + 4 = 8.", "因为x ≥ 2，所以x² ≥ 4。取符合条件的x = 2，得到x² + 4 = 8。")),
    bound("03", "bound", 9, tr("n(n + 1) ≤ 100을 만족하는 가장 큰 양의 정수 n을 구하세요.", "Find the largest positive integer n for which n(n + 1) ≤ 100.", "求使n(n + 1) ≤ 100成立的最大正整数n。"), tr("n이 커질수록 두 양의 인수가 모두 커집니다. n = 9이면 90, n = 10이면 110이므로 가장 큰 n은 9입니다.", "Both positive factors increase with n. At n = 9 the product is 90, and at n = 10 it is 110. The largest allowed n is 9.", "n增大时两个正因数都增大。n = 9时乘积为90，n = 10时为110，所以符合条件的最大n是9。")),
    bound("04", "bound", 6, tr("공 41개를 상자에 담습니다. 한 상자에 최대 7개를 넣을 수 있을 때 상자는 적어도 몇 개 필요한가요?", "Pack 41 balls into boxes that each hold at most 7. What is the smallest number of boxes needed?", "把41个球装进盒子，每盒最多装7个。至少需要多少个盒子？"), tr("다섯 상자에는 최대 35개만 들어갑니다. 다섯 상자에 7개씩 넣고 여섯 번째에 6개를 넣으면 41개를 모두 담을 수 있습니다.", "Five boxes hold at most 35 balls. Fill five boxes with 7 each and put the remaining 6 in a sixth box. The minimum is 6 boxes.", "5个盒子最多装35个球。前5个各装7个，第6个装余下的6个，正好装完，所以至少需要6个盒子。")),
    bound("05", "balance", 64, tr("x와 y는 0 이상이고 x + y = 16입니다. xy의 최댓값을 구하세요.", "Let x and y be nonnegative with x + y = 16. Find the maximum of xy.", "已知x、y均为非负数且x + y = 16。求xy的最大值。"), tr("xy = 64 − (x − 8)² ≤ 64입니다. x = y = 8일 때 64가 됩니다.", "The product is 64 − (x − 8)² ≤ 64. The allowed choice x = y = 8 attains 64.", "xy = 64 − (x − 8)² ≤ 64。当x = y = 8时取到64。")),
    bound("06", "balance", 72, tr("두 양의 정수의 합은 17입니다. 두 수의 곱의 최댓값을 구하세요.", "Two positive integers have sum 17. Find the maximum of their product.", "两个正整数的和为17。求它们的乘积的最大值。"), tr("곱은 8.5² − (x − 8.5)²입니다. 8.5에 가장 가까운 정수 8과 9를 쓰면 최댓값 72를 얻습니다.", "The product is 8.5² − (x − 8.5)². The closest integers to 8.5 are 8 and 9, giving the maximum 72.", "乘积为8.5² − (x − 8.5)²。离8.5最近的整数是8和9，所以最大乘积是72。")),
    bound("07", "balance", 6, tr("x가 정수일 때 x² − 9x + 26의 최솟값을 구하세요.", "Find the minimum of x² − 9x + 26 when x is an integer.", "当x为整数时，求x² − 9x + 26的最小值。"), tr("식은 (x − 4.5)² + 5.75입니다. 4.5와 가장 가까운 정수 4와 5에서 제곱이 0.25이므로 최솟값은 6입니다.", "The expression equals (x − 4.5)² + 5.75. At the closest integers, 4 and 5, the square is 0.25, giving a minimum of 6.", "原式为(x − 4.5)² + 5.75。离4.5最近的整数是4和5，此时平方项为0.25，最小值为6。")),
    bound("08", "balance", 66, tr("둘레가 34인 직사각형의 두 변의 길이는 양의 정수입니다. 가로 길이가 3 이상 6 이하일 때 넓이의 최댓값을 구하세요.", "A rectangle has perimeter 34 and positive integer side lengths. Its width is between 3 and 6, inclusive. Find the maximum area.", "一个长方形的周长为34，两边长度均为正整数，宽在3到6之间（含端点）。求面积的最大值。"), tr("두 변의 합은 17입니다. 넓이는 8.5² − (가로 − 8.5)²입니다. 허용된 가로 중 6이 8.5에 가장 가까워 넓이는 6 × 11 = 66입니다.", "The side lengths sum to 17, so the area is 8.5² − (width − 8.5)². The allowed width closest to 8.5 is 6, giving area 6 × 11 = 66.", "两边之和为17，面积为8.5² − (宽 − 8.5)²。允许的宽中6最接近8.5，最大面积为6 × 11 = 66。"))
  ], [
    bound("r01", "bound", 70, tr("x와 y는 0 이상이고 x + y = 10입니다. 4x + 7y의 최댓값을 구하세요.", "Let x and y be nonnegative with x + y = 10. Find the maximum of 4x + 7y.", "已知x、y均为非负数且x + y = 10。求4x + 7y的最大值。"), tr("4x + 7y = 70 − 3x ≤ 70입니다. x = 0, y = 10일 때 70에 도달합니다.", "4x + 7y = 70 − 3x ≤ 70. The choice x = 0 and y = 10 gives 70.", "4x + 7y = 70 − 3x ≤ 70。当x = 0、y = 10时取到70。"), true),
    bound("r02", "bound", 8, tr("n(n − 1) ≥ 50을 만족하는 가장 작은 양의 정수 n을 구하세요.", "Find the smallest positive integer n for which n(n − 1) ≥ 50.", "求使n(n − 1) ≥ 50成立的最小正整数n。"), tr("n이 커지면 n(n − 1)도 커집니다. n = 7에서 42, n = 8에서 56이므로 가장 작은 n은 8입니다.", "The product increases for positive integers n. It is 42 at n = 7 and 56 at n = 8. The smallest allowed n is 8.", "对正整数n，n(n − 1)随n增大而增大。n = 7时为42，n = 8时为56，所以符合条件的最小n是8。"), true),
    bound("r03", "balance", 3, tr("x가 정수일 때 2x² − 14x + 27의 최솟값을 구하세요.", "Find the minimum of 2x² − 14x + 27 for integer x.", "当x为整数时，求2x² − 14x + 27的最小值。"), tr("식은 2(x − 3.5)² + 2.5입니다. 가장 가까운 정수 3과 4에서 최솟값 2 × 0.25 + 2.5 = 3을 얻습니다.", "The expression is 2(x − 3.5)² + 2.5. At the closest integers, 3 and 4, the minimum is 2 × 0.25 + 2.5 = 3.", "原式为2(x − 3.5)² + 2.5。在最接近3.5的整数3和4处，最小值是2 × 0.25 + 2.5 = 3。"), true),
    bound("r04", "balance", 209, tr("x와 y는 양의 정수이고 x + y = 30, x ≤ 11입니다. xy의 최댓값을 구하세요.", "Let x and y be positive integers with x + y = 30 and x ≤ 11. Find the maximum of xy.", "已知x、y为正整数且x + y = 30、x ≤ 11。求xy的最大值。"), tr("xy = 225 − (x − 15)²입니다. 15에 가장 가까운 허용 정수는 11이므로 y = 19, xy = 209입니다.", "The product is 225 − (x − 15)². The allowed integer closest to 15 is 11, so y = 19 and the maximum product is 209.", "xy = 225 − (x − 15)²。允许的整数中11最接近15，此时y = 19，乘积的最大值为209。"), true)
  ]);

  const integerPart = (number, strand, answer, prompt, solution, recheck) =>
    exercise("integer-part-" + number, strand, answer, prompt, solution, recheck, "signed-integer");

  function renderFloorVisual(item, locale) {
    if (item.id !== "integer-part-01") return "";
    const caption = tr("수직선에서 −3.2는 −4와 −3 사이에 있어요.", "On the number line, −3.2 lies between −4 and −3.", "在数轴上，−3.2位于−4与−3之间。");
    return '<figure class="contest-axis-diagram"><div class="contest-integer-axis" aria-hidden="true">' +
      '<div class="contest-axis-ticks">' + ["−5", "−4", "−3", "−2", "−1"].map(label => '<span><b>' + label + '</b></span>').join("") + '</div>' +
      '<b class="contest-axis-point">−3.2</b></div><figcaption>' + text(caption, locale) + '</figcaption></figure>';
  }

  const integerParts = workbook("contest-floor-ceiling", {
    title: tr("바닥 함수와 천장 함수", "Floor and ceiling functions", "向下取整与向上取整函数"),
    subtitle: tr("수직선으로 내림과 올림을 설명하고, 함숫값이 같은 구간을 찾아요.", "Use a number line to round down or up, then find intervals with the same output.", "用数轴解释向下和向上取整，再找出函数值相同的区间。"),
    scopeNotice: tr("정수, 음수, 구간의 양 끝을 확인하세요. 답은 정수로 쓰세요.", "Check integers, negative values and interval endpoints. Give each answer as an integer.", "注意整数、负数和区间的端点。用整数作答。"),
    conceptPages: [
      { title: tr("수직선에서 내림과 올림", "Round down and up on a number line", "在数轴上向下与向上取整"),
        body: tr("바닥 함수 ⌊x⌋는 x 이하인 가장 큰 정수, 천장 함수 ⌈x⌉는 x 이상인 가장 작은 정수예요. 수직선에서 내림은 왼쪽, 올림은 오른쪽의 정수를 찾습니다. x가 정수이면 둘 다 x예요.", "The floor ⌊x⌋ is the greatest integer at or below x. The ceiling ⌈x⌉ is the least integer at or above x. Look left for the floor and right for the ceiling on the number line. If x is an integer, both equal x.", "下取整⌊x⌋是不大于x的最大整数，上取整⌈x⌉是不小于x的最小整数。在数轴上，向左找下取整，向右找上取整。若x是整数，两者都等于x。"),
        example: tr("−2.6은 −3과 −2 사이에 있어요. ⌊−2.6⌋ = −3이고 ⌈−2.6⌉ = −2입니다.", "Since −2.6 lies between −3 and −2, its floor is −3 and its ceiling is −2.", "−2.6在−3与−2之间，所以下取整为−3，上取整为−2。") },
      { title: tr("함숫값이 같은 범위 찾기", "Find the interval for a given value", "求给定函数值对应的区间"),
        body: tr("⌊x⌋ = k이면 k ≤ x < k + 1입니다. ⌈x⌉ = k이면 k − 1 < x ≤ k예요. 같은 함숫값이 나오는 정수들을 묶으면 큰 범위의 합도 짧게 계산할 수 있습니다.", "For ⌊x⌋ = k, the interval is k ≤ x < k + 1. For ⌈x⌉ = k, it is k − 1 < x ≤ k. Group integers with the same output to evaluate a longer sum.", "若⌊x⌋ = k，则k ≤ x < k + 1。若⌈x⌉ = k，则k − 1 < x ≤ k。把函数值相同的整数分组，可以简化较长的求和。"),
        example: tr("⌈n ÷ 3⌉ = 2이면 1 < n ÷ 3 ≤ 2입니다. 따라서 3 < n ≤ 6이고, 가능한 정수는 4, 5, 6입니다.", "If ⌈n ÷ 3⌉ = 2, then 1 < n ÷ 3 ≤ 2. Hence 3 < n ≤ 6 and the possible integers are 4, 5 and 6.", "若⌈n ÷ 3⌉ = 2，则1 < n ÷ 3 ≤ 2，所以3 < n ≤ 6。满足条件的整数是4、5和6。") }
    ],
    teacherObservation: tr("음수에서 내림과 올림을 수직선으로 설명하고, 부등식의 끝값을 하나씩 확인하게 하세요.", "Ask the learner to explain negative floors and ceilings on a number line, then check each endpoint of the inequality.", "让学生用数轴解释对负数的向下和向上取整，再逐一核对不等式的端点。"),
    reflection: tr("한쪽 끝을 포함하는 이유", "Explain why one endpoint is included", "解释为什么只包含一边的端点"),
    reflectionPrompt: tr("⌊n ÷ 4⌋ = 5와 ⌈n ÷ 4⌉ = 5를 만족하는 정수를 각각 찾으세요. 20이 두 조건을 모두 만족하는 이유를 설명하세요.", "List the integers for ⌊n ÷ 4⌋ = 5 and for ⌈n ÷ 4⌉ = 5. Explain why 20 meets both conditions.", "分别列出满足⌊n ÷ 4⌋ = 5与⌈n ÷ 4⌉ = 5的整数，并说明为什么20同时满足两个条件。")
  }, {
    floorBounds: tr("내림·올림과 부등식", "Rounding and inequalities", "取整与不等式"),
    integerGroups: tr("같은 함숫값끼리 묶기", "Group equal outputs", "按相同函数值分组")
  }, [
    integerPart("01", "floorBounds", -4, tr("⌊−3.2⌋를 구하세요.", "Find ⌊−3.2⌋.", "求⌊−3.2⌋。"), tr("−4 ≤ −3.2 < −3입니다. −3.2 이하인 가장 큰 정수는 −4입니다.", "Because −4 ≤ −3.2 < −3, the greatest integer at or below −3.2 is −4.", "因为−4 ≤ −3.2 < −3，不大于−3.2的最大整数是−4。")),
    integerPart("02", "floorBounds", -2, tr("⌈−7/3⌉을 구하세요.", "Find ⌈−7/3⌉.", "求⌈−7/3⌉。"), tr("−3 < −7/3 < −2입니다. −7/3 이상인 가장 작은 정수는 −2입니다.", "Since −3 < −7/3 < −2, the least integer at or above −7/3 is −2.", "因为−3 < −7/3 < −2，不小于−7/3的最小整数是−2。")),
    integerPart("03", "floorBounds", 3, tr("⌊n ÷ 3⌋ = 4를 만족하는 양의 정수 n은 몇 개인가요?", "How many positive integers n satisfy ⌊n ÷ 3⌋ = 4?", "有多少个正整数n满足⌊n ÷ 3⌋ = 4？"), tr("4 ≤ n ÷ 3 < 5이므로 12 ≤ n < 15입니다. 정수 12, 13, 14가 해당합니다.", "The condition gives 4 ≤ n ÷ 3 < 5, or 12 ≤ n < 15. The integers are 12, 13 and 14.", "4 ≤ n ÷ 3 < 5，即12 ≤ n < 15。符合条件的整数是12、13和14。")),
    integerPart("04", "floorBounds", 12, tr("⌈n ÷ 4⌉ = 3을 만족하는 가장 큰 양의 정수 n을 구하세요.", "Find the largest positive integer n satisfying ⌈n ÷ 4⌉ = 3.", "求满足⌈n ÷ 4⌉ = 3的最大正整数n。"), tr("2 < n ÷ 4 ≤ 3이므로 8 < n ≤ 12입니다. 위쪽 끝인 12도 포함합니다.", "The inequality 2 < n ÷ 4 ≤ 3 gives 8 < n ≤ 12. The upper endpoint 12 is included.", "2 < n ÷ 4 ≤ 3，即8 < n ≤ 12。上端点12包含在内。")),
    integerPart("05", "integerGroups", 18, tr("n이 1부터 11까지의 정수일 때, ⌊n ÷ 3⌋의 값을 모두 더하세요.", "Add the values of ⌊n ÷ 3⌋ for the integers n from 1 to 11.", "求n从1取到11时各个⌊n ÷ 3⌋的和。"), tr("1, 2에서는 0입니다. 3–5, 6–8, 9–11에서는 각각 1, 2, 3이 세 번씩 나옵니다. 합은 3 × (1 + 2 + 3) = 18입니다.", "Inputs 1 and 2 give 0. The groups 3–5, 6–8 and 9–11 give 1, 2 and 3 three times each. Their sum is 3 × (1 + 2 + 3) = 18.", "1、2对应0；3至5、6至8、9至11分别得到三个1、三个2和三个3。总和为3 × (1 + 2 + 3) = 18。")),
    integerPart("06", "integerGroups", 15, tr("1부터 30까지의 정수 n 중에서 ⌈n ÷ 5⌉가 홀수인 것은 몇 개인가요?", "For how many integers n from 1 through 30 is ⌈n ÷ 5⌉ odd?", "1至30的整数n中，有多少个使⌈n ÷ 5⌉为奇数？"), tr("결과 1부터 6까지 각각 정수 5개에 해당합니다. 홀수 결과 1, 3, 5에 각각 5개씩 있으므로 15개입니다.", "Each output from 1 through 6 occurs five times. The odd outputs 1, 3 and 5 account for 15 inputs.", "函数值1至6各对应5个整数。奇数结果1、3、5各有5个，共15个。")),
    integerPart("07", "integerGroups", 4, tr("⌊n ÷ 4⌋ + ⌊n ÷ 6⌋ = 5를 만족하는 양의 정수 n은 몇 개인가요?", "How many positive integers n satisfy ⌊n ÷ 4⌋ + ⌊n ÷ 6⌋ = 5?", "有多少个正整数n满足⌊n ÷ 4⌋ + ⌊n ÷ 6⌋ = 5？"), tr("두 항 모두 n이 커질 때 작아지지 않습니다. n = 11에서 합은 3, 12부터 15까지는 3 + 2 = 5, n = 16에서 6입니다. 따라서 4개입니다.", "Neither term decreases as n increases. Their sum is 3 at n = 11, 3 + 2 = 5 from 12 through 15, and 6 at n = 16. There are four inputs.", "n增大时，两项都不会减小。n = 11时和为3，12至15时和为3 + 2 = 5，n = 16时和为6，所以共有4个。")),
    integerPart("08", "integerGroups", 14, tr("1부터 20까지의 정수 n 중 ⌈n ÷ 3⌉ − ⌊n ÷ 3⌋ = 1인 것은 몇 개인가요?", "For how many integers n from 1 through 20 does ⌈n ÷ 3⌉ − ⌊n ÷ 3⌋ = 1?", "1至20的整数n中，有多少个满足⌈n ÷ 3⌉ − ⌊n ÷ 3⌋ = 1？"), tr("n ÷ 3이 정수이면 두 함수의 값이 같고, 정수가 아니면 차가 1입니다. 3의 배수 6개를 빼면 14개입니다.", "The difference is zero at integers and one elsewhere. Remove the six multiples of 3 from the 20 inputs to get 14.", "n ÷ 3为整数时两者差为0，其余情况差为1。去掉6个3的倍数，剩14个。"))
  ], [
    integerPart("r01", "floorBounds", -2, tr("⌊−1/4⌋ + ⌈−5/4⌉를 구하세요.", "Find ⌊−1/4⌋ + ⌈−5/4⌉.", "求⌊−1/4⌋ + ⌈−5/4⌉。"), tr("−1 ≤ −1/4 < 0이므로 첫 항은 −1입니다. −2 < −5/4 ≤ −1이므로 둘째 항도 −1입니다. 합은 −2입니다.", "The first term is −1 since −1 ≤ −1/4 < 0. The second is −1 since −2 < −5/4 ≤ −1. Their sum is −2.", "因为−1 ≤ −1/4 < 0，第一项是−1。因为−2 < −5/4 ≤ −1，第二项也是−1，和为−2。"), true),
    integerPart("r02", "floorBounds", 22, tr("⌈n ÷ 7⌉ = 4인 가장 작은 양의 정수 n을 구하세요.", "Find the smallest positive integer n with ⌈n ÷ 7⌉ = 4.", "求使⌈n ÷ 7⌉ = 4成立的最小正整数n。"), tr("3 < n ÷ 7 ≤ 4이므로 21 < n ≤ 28입니다. 가장 작은 정수는 22입니다.", "The interval is 21 < n ≤ 28, so the smallest integer is 22.", "3 < n ÷ 7 ≤ 4，即21 < n ≤ 28。最小整数为22。"), true),
    integerPart("r03", "integerGroups", 55, tr("n이 1부터 25까지의 정수일 때, ⌊n ÷ 5⌋의 값을 모두 더하세요.", "Add the values of ⌊n ÷ 5⌋ for integers n from 1 to 25.", "求n从1取到25时各个⌊n ÷ 5⌋的和。"), tr("n이 1부터 4까지일 때 함숫값은 0입니다. 함숫값 1, 2, 3, 4는 각각 5번 나옵니다. n = 25에서 함숫값 5가 한 번 더 나옵니다. 합은 5 × (1 + 2 + 3 + 4) + 5 = 55입니다.", "Inputs 1 through 4 give 0. Each output 1 through 4 occurs five times. Input 25 contributes one more 5. The sum is 5 × (1 + 2 + 3 + 4) + 5 = 55.", "输入1至4时结果为0，函数值1至4各出现5次。输入25时再加一个5，总和为5 × (1 + 2 + 3 + 4) + 5 = 55。"), true),
    integerPart("r04", "integerGroups", 24, tr("⌊n ÷ 5⌋ − ⌊n ÷ 10⌋ = 2인 가장 큰 양의 정수 n을 구하세요.", "Find the largest positive integer n with ⌊n ÷ 5⌋ − ⌊n ÷ 10⌋ = 2.", "求使⌊n ÷ 5⌋ − ⌊n ÷ 10⌋ = 2成立的最大正整数n。"), tr("n = 10q + r, 0 ≤ r < 10으로 놓으면 두 값의 차는 q + ⌊r ÷ 5⌋입니다. q가 취할 수 있는 가장 큰 값은 2이고, 이때 r은 0부터 4까지입니다. 가장 큰 n은 24입니다.", "Write n = 10q + r with 0 ≤ r < 10. The difference is q + ⌊r ÷ 5⌋. The largest possible q is 2, when r ranges from 0 to 4, so the largest n is 24.", "设n = 10q + r，0 ≤ r < 10。两项之差为q + ⌊r ÷ 5⌋。最大的q是2，此时r可以是0至4，所以最大的n是24。"), true)
  ], renderFloorVisual);

  const repeat = (number, strand, answer, prompt, solution, recheck) =>
    exercise("repeat-prob-" + number, strand, answer, prompt, solution, recheck);

  function renderTransitionTable(item, locale) {
    if (item.id !== "repeat-prob-07") return "";
    const labels = [
      tr("다음 위치의 확률", "Probabilities for the next location", "下一次所在位置的概率"),
      tr("현재 방", "Current room", "当前房间"), tr("다음 방 A", "Next room A", "下一次到A"), tr("다음 방 B", "Next room B", "下一次到B")
    ].map(label => text(label, locale));
    return '<table class="contest-data-table"><caption>' + labels[0] + '</caption>' +
      '<thead><tr><th scope="col">' + labels[1] + '</th><th scope="col">' + labels[2] + '</th><th scope="col">' + labels[3] + '</th></tr></thead>' +
      '<tbody><tr><th scope="row">A</th><td>50%</td><td>50%</td></tr><tr><th scope="row">B</th><td>25%</td><td>75%</td></tr></tbody></table>';
  }

  const recursiveProbability = workbook("contest-recursive-probability", {
    title: tr("반복 시행과 확률의 점화식", "Repeated trials and probability recurrences", "重复试验与概率递推"),
    subtitle: tr("첫 시행 후에 끝나는 경우와 계속되는 경우를 나누어 확률을 구해요.", "Find a probability by separating the cases after the first trial.", "按第一次试验的结果分类，再求相应的概率。"),
    scopeNotice: tr("계속되는 과정에서 같은 상황이 돌아오거나 현재 상태에 따라 다음 확률이 바뀌는 문제를 풀어요. 답은 분수나 정확한 소수로 쓰세요.", "Practise processes that restart or move between states. Give each answer as a fraction or an exact decimal.", "练习回到初始情形或在不同状态间转移的过程。用分数或精确小数作答。"),
    conceptPages: [
      { title: tr("같은 상황으로 돌아올 때", "When the same situation returns", "回到相同情形时"),
        body: tr("시행이 끝나는 가지와 계속되는 가지를 나눠요. 남은 시행 횟수에 제한이 없고 처음과 조건이 같아지면, 그때의 성공 확률도 처음과 같은 p입니다. 가지를 따라 확률을 곱하고 서로 겹치지 않는 가지들을 더해 p의 식을 세워요.", "Separate the outcomes that end the process from those that continue it. If there is no trial limit and the starting conditions return, the chance of eventual success is again p. Multiply along each branch and add the disjoint branches to get an equation for p.", "分清哪些结果结束过程，哪些使过程继续。若试验次数不设上限，且过程回到相同的初始条件，最终成功的概率仍为p。沿各分支相乘，再把互不重叠的分支相加，列出关于p的方程。"),
        example: tr("공정한 주사위에서 1이면 이기고, 2나 3이면 지고, 4·5·6이면 다시 굴려요. 최종 승리 확률은 p = 1/6 + (1/2)p입니다. 따라서 p = 1/3입니다.", "On a fair die, 1 wins, 2 or 3 loses, and 4, 5 or 6 means roll again. The eventual win probability is p = 1/6 + (1/2)p, so p = 1/3.", "掷一颗均匀的骰子。掷到1获胜，掷到2或3失败，掷到4、5或6重掷。最终获胜的概率满足p = 1/6 + (1/2)p，所以p = 1/3。") },
      { title: tr("현재 상태를 구분하기", "Track the current state", "区分当前状态"),
        body: tr("다음에 일어날 일이 직전 결과나 현재 위치에 달려 있으면, 위치나 직전 결과별로 확률을 나눠 기록하세요. 각 단계에서 새 상태에 이르는 가지의 확률을 더합니다. 시작할 때의 확률을 정한 뒤 다음 단계의 식을 반복해요.", "If the next outcome depends on the previous result or current position, track the probabilities of those states separately. At each step, add the branch probabilities that reach the same new state. Start with the initial probabilities and apply the update repeatedly.", "如果下一步取决于上次结果或当前位置，就分别记录各种状态的概率。每一步，把到达同一新状态的各分支概率相加。从初始概率出发，反复更新。"),
        example: tr("0에서 시작해 매번 반반의 확률로 1칸 또는 2칸 전진해요. i에 정확히 도착할 확률을 pᵢ라 하면 p₀ = 1, p₁ = 1/2입니다. 2에는 1에서 1칸 가거나 0에서 2칸 가면 되므로 p₂ = (1/2)p₁ + (1/2)p₀ = 3/4입니다.", "Start at 0 and independently move one or two spaces with equal probability. Let pᵢ be the probability of landing on i. Then p₀ = 1 and p₁ = 1/2. To land on 2, move one space from 1 or two from 0, so p₂ = (1/2)p₁ + (1/2)p₀ = 3/4.", "从0出发，每次独立地以相同的概率前进1格或2格。设恰好到达i的概率为pᵢ，则p₀ = 1，p₁ = 1/2。到达2可以从1前进1格或从0前进2格，因此p₂ = (1/2)p₁ + (1/2)p₀ = 3/4。") }
    ],
    teacherObservation: tr("시간이 지나면 상태가 달라지는 경우와 처음 상태가 되풀이되는 경우를 학생이 각각 설명하게 하세요. 점화식의 처음 값도 확인하세요.", "Ask the learner to describe when a step changes the state and when it restores the starting state. Check the initial values in each recurrence.", "让学生说明哪些步骤改变状态，哪些使过程回到初始状态，再检查递推的初始值。"),
    reflection: tr("시행 횟수를 제한하면 어떻게 될까요?", "What changes when trials are limited?", "限制试验次数后会怎样？"),
    reflectionPrompt: tr("예제의 주사위 게임을 최대 두 번만 굴려 승부를 내기로 했어요. 첫 번째와 두 번째에서 이기는 경우를 나누어 확률을 구하세요.", "Limit the die game in the example to two rolls. Find the win probability by separating wins on the first and second rolls.", "把例题中的掷骰子游戏限制为最多掷两次。分别计算第一次和第二次获胜的概率，再求总概率。")
  }, {
    repeatedTrials: tr("첫 성공과 반복", "First success and restarts", "首次成功与重来"),
    probabilityStates: tr("상태에 따른 확률", "Probabilities by state", "按状态求概率")
  }, [
    repeat("01", "repeatedTrials", "1/8", tr("공정한 동전을 앞면이 처음 나올 때까지 독립적으로 던집니다. 세 번째에 처음 앞면이 나올 확률은 얼마인가요?", "Flip a fair coin independently until the first head. What is the probability that the first head is on flip three?", "独立地抛一枚均匀的硬币，直到首次出现正面。第三次才首次出现正面的概率是多少？"), tr("뒷면, 뒷면, 앞면이 차례로 나와야 하므로 확률은 1/2 × 1/2 × 1/2 = 1/8입니다.", "The three flips must be tails, tails, heads. Their probability is 1/2 × 1/2 × 1/2 = 1/8.", "三次必须依次为反面、反面、正面，概率为1/2 × 1/2 × 1/2 = 1/8。")),
    repeat("02", "repeatedTrials", "19/27", tr("한 번에 성공할 확률이 1/3인 시행을 세 번 독립적으로 합니다. 한 번 이상 성공할 확률은 얼마인가요?", "A trial succeeds with probability 1/3. In three independent trials, what is the probability of at least one success?", "每次试验成功的概率是1/3。独立进行三次，至少成功一次的概率是多少？"), tr("세 번 모두 실패할 확률은 (2/3)³ = 8/27입니다. 이를 1에서 빼면 19/27입니다.", "The chance of three failures is (2/3)³ = 8/27. Subtract that from 1 to get 19/27.", "三次都失败的概率是(2/3)³ = 8/27，所以至少成功一次的概率是19/27。")),
    repeat("03", "repeatedTrials", "3/5", tr("상자에 빨간 공 1개와 파란 공 2개가 있습니다. 하나를 무작위로 뽑아 돌려놓기를 빨간 공이 처음 나올 때까지 반복합니다. 빨간 공이 홀수 번째에 처음 나올 확률을 구하세요.", "A box contains one red and two blue balls. Draw uniformly with replacement until the first red. Find the probability that the first red appears on an odd draw.", "盒中有1个红球和2个蓝球。每次均匀抽取并放回，直到首次抽到红球。首次抽到红球的次数是奇数的概率是多少？"), tr("첫 번째에 빨간 공을 뽑을 확률은 1/3입니다. 처음 두 번 모두 파란 공이면 다시 같은 문제로 돌아오므로 p = 1/3 + (4/9)p입니다. 이를 풀면 p = 3/5입니다.", "The first draw wins with probability 1/3. Two blue draws return to the same situation, so p = 1/3 + (4/9)p. Solving gives p = 3/5.", "第一次抽到红球的概率为1/3。若前两次都抽到蓝球，就回到相同情形。因此p = 1/3 + (4/9)p，解得p = 3/5。")),
    repeat("04", "repeatedTrials", "2/3", tr("A와 B가 공정한 동전을 번갈아 독립적으로 던집니다. A가 먼저 시작하고, 처음으로 앞면을 던진 사람이 이깁니다. A가 이길 확률을 구하세요.", "A and B alternate independent flips of a fair coin, starting with A. The first person to flip heads wins. Find the probability that A wins.", "A和B轮流独立抛一枚均匀的硬币，A先抛。第一个抛出正面的人获胜。求A获胜的概率。"), tr("A가 즉시 이길 확률은 1/2입니다. 둘 다 뒷면이면 A가 다시 시작하므로 p = 1/2 + (1/4)p입니다. 따라서 p = 2/3입니다.", "A wins immediately with probability 1/2. If both flip tails, the game restarts with A, so p = 1/2 + (1/4)p. Thus p = 2/3.", "A立即获胜的概率为1/2。若两人都抛出反面，就由A重新开始，因此p = 1/2 + (1/4)p，解得p = 2/3。")),
    repeat("05", "probabilityStates", "22/27", tr("초록색이 나올 확률이 1/3인 돌림판을 세 번 독립적으로 돌립니다. 초록색이 연속해서 나오지 않을 확률을 구하세요.", "A spinner lands on green with probability 1/3. Find the probability of no consecutive greens in three independent spins.", "转盘转到绿色的概率为1/3。独立转动三次，求绿色不连续出现的概率。"), tr("연속으로 초록색이 없는 확률을 aₙ이라 놓고 a₀ = a₁ = 1로 시작합니다. 첫 결과가 초록색이 아니거나, 첫 두 결과가 초록색 다음에 다른 색이면 돼요. n ≥ 2에서 aₙ = (2/3)aₙ₋₁ + (2/9)aₙ₋₂이므로 a₂ = 8/9, a₃ = 22/27입니다.", "Let aₙ be the probability of no consecutive greens, with a₀ = a₁ = 1. Start with a non-green result, or start with green followed by a non-green result. For n ≥ 2, aₙ = (2/3)aₙ₋₁ + (2/9)aₙ₋₂, giving a₂ = 8/9 and a₃ = 22/27.", "设aₙ为没有连续出现绿色的概率，a₀ = a₁ = 1。第一转为非绿色，或前两转依次为绿色、非绿色。因此当n ≥ 2时，aₙ = (2/3)aₙ₋₁ + (2/9)aₙ₋₂，得到a₂ = 8/9、a₃ = 22/27。")),
    repeat("06", "probabilityStates", "13/27", tr("말이 0에서 시작합니다. 매번 독립적으로 1/3의 확률로 1칸, 2/3의 확률로 2칸 전진합니다. 3에 정확히 도착할 확률을 구하세요.", "A token starts at 0. Each independent move advances one space with probability 1/3 or two with probability 2/3. Find the probability it lands exactly on 3.", "棋子从0出发。每次独立地以1/3的概率前进1格，以2/3的概率前进2格。求恰好到达3的概率。"), tr("p₀ = 1, p₁ = 1/3입니다. 2에 도착하는 확률은 (1/3)p₁ + (2/3)p₀ = 7/9입니다. 3에는 2에서 1칸 또는 1에서 2칸 가므로 p₃ = (1/3)(7/9) + (2/3)(1/3) = 13/27입니다.", "Start with p₀ = 1 and p₁ = 1/3. Then p₂ = (1/3)p₁ + (2/3)p₀ = 7/9. To reach 3, move one space from 2 or two from 1, so p₃ = (1/3)(7/9) + (2/3)(1/3) = 13/27.", "p₀ = 1，p₁ = 1/3，p₂ = (1/3)p₁ + (2/3)p₀ = 7/9。到达3可以从2前进1格或从1前进2格，因此p₃ = (1/3)(7/9) + (2/3)(1/3) = 13/27。")),
    repeat("07", "probabilityStates", "21/32", tr("로봇이 A방에서 출발합니다. A방에서는 1/2의 확률로 B방으로 가고, B방에서는 1/4의 확률로 A방으로 가요. 나머지 경우에는 같은 방에 머물고, 매번 현재 방을 기준으로 새로 정합니다. 세 번 결정한 뒤 B방에 있을 확률을 구하세요.", "A robot starts in room A. From A it moves to B with probability 1/2. From B it moves to A with probability 1/4. Otherwise it stays, making a fresh random choice from its current room each time. What is the probability it is in B after three choices?", "机器人从A房出发。在A时以1/2的概率去B，在B时以1/4的概率去A，其余情况留在原房间。每次按当前房间重新随机选择。三次选择后在B的概率是多少？"), tr("B방에 있을 확률을 bₙ이라 하면 b₀ = 0입니다. 다음에 B방에 있으려면 A방에서 옮기거나 B방에 머물러야 해요. bₙ₊₁ = (1/2)(1 − bₙ) + (3/4)bₙ = 1/2 + (1/4)bₙ입니다. 따라서 b₁ = 1/2, b₂ = 5/8, b₃ = 21/32입니다.", "Let bₙ be the chance of being in B, with b₀ = 0. The next state B comes from moving from A or staying in B. Thus bₙ₊₁ = (1/2)(1 − bₙ) + (3/4)bₙ = 1/2 + (1/4)bₙ. This gives b₁ = 1/2, b₂ = 5/8 and b₃ = 21/32.", "设bₙ为n次后在B的概率，b₀ = 0。下一次在B可能由A转入，也可能留在B。于是bₙ₊₁ = (1/2)(1 − bₙ) + (3/4)bₙ = 1/2 + (1/4)bₙ，得到b₁ = 1/2、b₂ = 5/8、b₃ = 21/32。")),
    repeat("08", "probabilityStates", "1/4", tr("게임은 A에서 시작합니다. A에서는 1/2의 확률로 B로 가고, 나머지는 탈락합니다. B에서는 1/3의 확률로 이기고, 나머지는 A로 돌아갑니다. 매번 현재 위치에 따라 새로 결정할 때 이길 확률을 구하세요.", "A game starts at A. From A you advance to B with probability 1/2, or lose. From B you win with probability 1/3, or return to A. Each choice is made afresh from the current position. Find the chance of eventually winning.", "游戏从A开始。在A有1/2的概率前往B，否则失败。在B有1/3的概率获胜，否则回到A。每次按当前位置重新随机选择。求最终获胜的概率。"), tr("A와 B에서의 승리 확률을 p와 q라 하면 p = (1/2)q, q = 1/3 + (2/3)p입니다. 대입하면 p = 1/6 + (1/3)p, 따라서 p = 1/4입니다.", "Let p and q be the win probabilities from A and B. Then p = (1/2)q and q = 1/3 + (2/3)p. Substituting gives p = 1/6 + (1/3)p, so p = 1/4.", "设从A和B开始的获胜概率分别为p和q。则p = (1/2)q，q = 1/3 + (2/3)p。代入得p = 1/6 + (1/3)p，所以p = 1/4。"))
  ], [
    repeat("r01", "repeatedTrials", "8/81", tr("서로 독립인 시행에서 성공 확률이 1/3입니다. 네 번째에 처음 성공할 확률을 구하세요.", "Independent trials have success probability 1/3. Find the probability of the first success on trial four.", "每次独立试验的成功概率为1/3。求第四次才首次成功的概率。"), tr("세 번 실패한 다음 성공해야 하므로 (2/3)³ × 1/3 = 8/81입니다.", "Three failures followed by a success have probability (2/3)³ × 1/3 = 8/81.", "先失败三次再成功，概率为(2/3)³ × 1/3 = 8/81。"), true),
    repeat("r02", "repeatedTrials", "3/4", tr("A와 B가 번갈아 독립적으로 시도합니다. A가 먼저 시작합니다. 한 번에 성공할 확률은 A가 1/2, B가 1/3이고 먼저 성공한 사람이 이깁니다. A가 이길 확률을 구하세요.", "A and B alternate independent attempts, starting with A. Their success probabilities are 1/2 and 1/3 respectively. The first to succeed wins. Find the probability A wins.", "A和B轮流独立尝试，A先开始。两人的成功概率分别为1/2和1/3，先成功者获胜。求A获胜的概率。"), tr("A가 바로 성공할 확률은 1/2입니다. 둘 다 실패해 A가 다시 시작할 확률은 (1/2)(2/3) = 1/3입니다. p = 1/2 + (1/3)p이므로 p = 3/4입니다.", "A succeeds at once with probability 1/2. Both fail with probability (1/2)(2/3) = 1/3, returning the turn to A. Solve p = 1/2 + (1/3)p to get p = 3/4.", "A立即成功的概率是1/2。两人都失败、再次轮到A的概率是(1/2)(2/3) = 1/3。解p = 1/2 + (1/3)p，得p = 3/4。"), true),
    repeat("r03", "probabilityStates", "11/16", tr("0에서 시작해 매번 독립적으로, 같은 확률로 1칸이나 2칸 전진합니다. 4에 정확히 도착할 확률을 구하세요.", "Start at 0. Independently move one or two spaces with equal probability on each turn. Find the probability of landing exactly on 4.", "从0出发，每次独立地以相同的概率前进1格或2格。求恰好到达4的概率。"), tr("p₀ = 1, p₁ = 1/2이고, 이후에는 바로 앞 두 위치의 확률을 반씩 더해요. p₂ = 3/4, p₃ = 5/8이므로 p₄ = (1/2)(5/8 + 3/4) = 11/16입니다.", "Start with p₀ = 1 and p₁ = 1/2. After that, average the probabilities for the previous two positions. Then p₂ = 3/4, p₃ = 5/8 and p₄ = (1/2)(5/8 + 3/4) = 11/16.", "p₀ = 1，p₁ = 1/2，此后每个概率为前两个位置概率的平均值。因此p₂ = 3/4、p₃ = 5/8，p₄ = (1/2)(5/8 + 3/4) = 11/16。"), true),
    repeat("r04", "probabilityStates", "21/64", tr("공정한 동전을 여섯 번 독립적으로 던집니다. 앞면이 연속해서 나오지 않을 확률을 구하세요.", "Flip a fair coin independently six times. Find the probability of no consecutive heads.", "独立地抛一枚均匀的硬币六次。求正面不连续出现的概率。"), tr("가능한 나열 수를 cₙ이라 하면 c₀ = 1, c₁ = 2입니다. 첫 결과가 뒷면이거나 앞면 다음에 뒷면이 오므로 n ≥ 2에서 cₙ = cₙ₋₁ + cₙ₋₂입니다. c₂부터 c₆까지 3, 5, 8, 13, 21이므로 확률은 21/64입니다.", "Let cₙ count valid sequences, with c₀ = 1 and c₁ = 2. Start with tails or with heads followed by tails, giving cₙ = cₙ₋₁ + cₙ₋₂ for n ≥ 2. The counts c₂ through c₆ are 3, 5, 8, 13 and 21, so the probability is 21/64.", "设cₙ为符合条件的序列数，c₀ = 1、c₁ = 2。开头为反面，或先正面再反面，所以当n ≥ 2时，cₙ = cₙ₋₁ + cₙ₋₂。c₂至c₆依次为3、5、8、13、21，概率为21/64。"), true)
  ], renderTransitionTable);

  const trig = (number, strand, answer, prompt, solution, recheck) =>
    exercise("trig-identity-" + number, strand, answer, prompt, solution, recheck);

  const trigIdentities = workbook("contest-trig-identities", {
    title: tr("삼각함수의 항등식과 덧셈정리", "Trigonometric identities and angle addition", "三角恒等式与和角公式"),
    subtitle: tr("단위원에서 부호를 정하고, 두 각을 더하거나 뺀 삼각함수 값을 구해요.", "Use the unit circle to choose signs, then find sine and cosine for angle sums and differences.", "用单位圆确定符号，再求和角与差角的正弦和余弦。"),
    scopeNotice: tr("사인·코사인·탄젠트의 관계, 덧셈정리와 두 배 각을 다룹니다. 답은 분수나 정확한 소수로 쓰세요.", "Practise the relationships between sine, cosine and tangent, including sum, difference and double-angle formulas. Give exact fractions or decimals.", "练习正弦、余弦、正切的关系，以及和角、差角与倍角公式。用分数或精确小数作答。"),
    conceptPages: [
      { title: tr("제곱으로 크기를 구하고 사분면으로 부호를 정하기", "Find the magnitude and choose the sign", "先求绝对值，再确定符号"),
        body: tr("단위원의 좌표가 (cos θ, sin θ)이므로 sin² θ + cos² θ = 1입니다. 피타고라스 관계에서는 크기만 얻을 수 있어요. 사분면을 보고 각 좌표의 부호를 정합니다. cos θ가 0이 아니면 tan θ = sin θ ÷ cos θ입니다.", "The point (cos θ, sin θ) lies on the unit circle, so sin² θ + cos² θ = 1. Use the quadrant to choose the coordinate signs after finding their magnitudes. When cos θ is nonzero, tan θ = sin θ ÷ cos θ.", "单位圆上点的坐标为(cos θ, sin θ)，所以sin² θ + cos² θ = 1。用平方关系求出绝对值，再由象限确定坐标的符号。cos θ不为0时，tan θ = sin θ ÷ cos θ。"),
        example: tr("제2사분면에서 sin θ = 5/13이면 cos² θ = 144/169예요. 가로 좌표가 음수이므로 cos θ = −12/13입니다.", "In quadrant II, if sin θ = 5/13 then cos² θ = 144/169. The horizontal coordinate is negative, so cos θ = −12/13.", "在第二象限，若sin θ = 5/13，则cos² θ = 144/169。横坐标为负，所以cos θ = −12/13。") },
      { title: tr("두 각의 합·차와 두 배 각 구하기", "Find angle sums, differences and doubles", "求和角、差角与二倍角"),
        body: tr("sin(α + β) = sin α cos β + cos α sin β이고 cos(α + β) = cos α cos β − sin α sin β입니다. β를 −β로 바꾸면 차의 공식을 얻고, β에 α를 넣으면 두 배 각의 공식을 얻어요.", "Use sin(α + β) = sin α cos β + cos α sin β and cos(α + β) = cos α cos β − sin α sin β. Replacing β with −β gives difference formulas. Setting β equal to α gives double-angle formulas.", "sin(α + β) = sin α cos β + cos α sin β，cos(α + β) = cos α cos β − sin α sin β。把β换成−β可得到差角公式，把β换成α可得到二倍角公式。"),
        example: tr("cos 2θ = cos² θ − sin² θ = 1 − 2sin² θ예요. sin θ = 3/5이면 cos 2θ = 1 − 18/25 = 7/25입니다.", "Since cos 2θ = cos² θ − sin² θ = 1 − 2sin² θ, if sin θ = 3/5 then cos 2θ = 1 − 18/25 = 7/25.", "cos 2θ = cos² θ − sin² θ = 1 − 2sin² θ。若sin θ = 3/5，则cos 2θ = 1 − 18/25 = 7/25。") }
    ],
    teacherObservation: tr("사분면을 확인한 뒤 식의 어느 항에 부호가 붙는지 설명하게 하세요. 덧셈정리에서 두 배 각 공식을 만들어 보게 하세요.", "Ask the learner to justify each sign using the quadrant and derive one double-angle formula from an addition formula.", "让学生说明各项符号怎样由象限决定，并用和角公式推导一个二倍角公式。"),
    reflection: tr("같은 항등식을 두 가지 식으로 나타내기", "Express an identity in two ways", "用两种形式表示同一恒等式"),
    reflectionPrompt: tr("cos 2θ를 sin θ만 써서 나타내고, cos θ만 써서도 나타내세요. 어떤 값이 주어지면 어느 식이 편한지 설명하세요.", "Write cos 2θ first using only sin θ and then using only cos θ. Explain when each form is easier to use.", "分别只用sin θ和只用cos θ表示cos 2θ，并说明已知什么量时哪种形式更方便。")
  }, {
    trigSigns: tr("단위원과 사분면의 부호", "The unit circle and quadrant signs", "单位圆与象限符号"),
    angleSums: tr("합·차와 두 배 각의 공식", "Sum, difference and double-angle formulas", "和角、差角与二倍角公式")
  }, [
    trig("01", "trigSigns", "4/5", tr("θ가 예각이고 sin θ = 3/5입니다. cos θ를 구하세요.", "Angle θ is acute and sin θ = 3/5. Find cos θ.", "θ为锐角，sin θ = 3/5。求cos θ。"), tr("cos² θ = 1 − 9/25 = 16/25입니다. θ가 예각이므로 cos θ = 4/5입니다.", "We have cos² θ = 1 − 9/25 = 16/25. Since θ is acute, cos θ = 4/5.", "cos² θ = 1 − 9/25 = 16/25。θ是锐角，所以cos θ = 4/5。")),
    trig("02", "trigSigns", "5/13", tr("θ가 예각이고 tan θ = 5/12입니다. sin θ를 구하세요.", "Angle θ is acute and tan θ = 5/12. Find sin θ.", "θ为锐角，tan θ = 5/12。求sin θ。"), tr("직각삼각형에서 θ의 맞은편 변을 5, 빗변이 아닌 이웃 변을 12로 놓으면 빗변은 13입니다. 따라서 sin θ = 5/13입니다.", "Use a right triangle with opposite leg 5 and adjacent leg 12. Its hypotenuse is 13, so sin θ = 5/13.", "取一个直角三角形，θ的对边长为5、邻直角边长为12，则斜边长为13，所以sin θ = 5/13。")),
    trig("03", "trigSigns", "15/17", tr("θ의 동경이 제2사분면에 있고 cos θ = −8/17입니다. sin θ를 구하세요.", "The terminal side of θ lies in quadrant II and cos θ = −8/17. Find sin θ.", "θ的终边在第二象限，cos θ = −8/17。求sin θ。"), tr("sin² θ = 1 − 64/289 = 225/289입니다. 제2사분면의 세로 좌표는 양수이므로 sin θ = 15/17입니다.", "Since sin² θ = 1 − 64/289 = 225/289 and the vertical coordinate in quadrant II is positive, sin θ = 15/17.", "sin² θ = 1 − 64/289 = 225/289。第二象限的纵坐标为正，所以sin θ = 15/17。")),
    trig("04", "trigSigns", "16/9", tr("sin θ = 4/5일 때 tan² θ를 구하세요.", "Given sin θ = 4/5, find tan² θ.", "已知sin θ = 4/5，求tan² θ。"), tr("sin² θ = 16/25이므로 cos² θ = 9/25입니다. 두 제곱의 비는 (16/25) ÷ (9/25) = 16/9입니다.", "Since sin² θ = 16/25, cos² θ = 9/25. Their ratio is (16/25) ÷ (9/25) = 16/9.", "sin² θ = 16/25，因此cos² θ = 9/25。二者相除得(16/25) ÷ (9/25) = 16/9。")),
    trig("05", "angleSums", "-119/169", tr("sin θ = 12/13일 때 cos 2θ를 구하세요.", "Given sin θ = 12/13, find cos 2θ.", "已知sin θ = 12/13，求cos 2θ。"), tr("cos 2θ = 1 − 2sin² θ이므로 1 − 288/169 = −119/169입니다.", "Use cos 2θ = 1 − 2sin² θ to get 1 − 288/169 = −119/169.", "用cos 2θ = 1 − 2sin² θ，得1 − 288/169 = −119/169。")),
    trig("06", "angleSums", "24/25", tr("예각 θ에서 cos θ = 4/5일 때 sin 2θ를 구하세요.", "Angle θ is acute and cos θ = 4/5. Find sin 2θ.", "θ为锐角，cos θ = 4/5。求sin 2θ。"), tr("θ가 예각이므로 sin θ = 3/5입니다. sin 2θ = 2sin θ cos θ = 2 × 3/5 × 4/5 = 24/25입니다.", "The acute angle has sin θ = 3/5. Thus sin 2θ = 2sin θ cos θ = 2 × 3/5 × 4/5 = 24/25.", "θ为锐角，所以sin θ = 3/5。因此sin 2θ = 2sin θ cos θ = 2 × 3/5 × 4/5 = 24/25。")),
    trig("07", "angleSums", "56/65", tr("α와 β는 예각입니다. cos α = 3/5, sin β = 5/13일 때 cos(α − β)를 구하세요.", "Acute angles α and β satisfy cos α = 3/5 and sin β = 5/13. Find cos(α − β).", "α与β均为锐角。已知cos α = 3/5、sin β = 5/13，求cos(α − β)。"), tr("sin α = 4/5, cos β = 12/13입니다. cos(α − β) = cos α cos β + sin α sin β = 36/65 + 20/65 = 56/65입니다.", "Here sin α = 4/5 and cos β = 12/13. Thus cos(α − β) = cos α cos β + sin α sin β = 36/65 + 20/65 = 56/65.", "sin α = 4/5，cos β = 12/13。cos(α − β) = cos α cos β + sin α sin β = 36/65 + 20/65 = 56/65。")),
    trig("08", "angleSums", "77/85", tr("예각 α, β에서 sin α = 8/17, sin β = 3/5입니다. sin(α + β)를 구하세요.", "Acute angles α and β satisfy sin α = 8/17 and sin β = 3/5. Find sin(α + β).", "α与β均为锐角。已知sin α = 8/17、sin β = 3/5，求sin(α + β)。"), tr("cos α = 15/17, cos β = 4/5입니다. sin(α + β) = sin α cos β + cos α sin β = 32/85 + 45/85 = 77/85입니다.", "Here cos α = 15/17 and cos β = 4/5. Thus sin(α + β) = sin α cos β + cos α sin β = 32/85 + 45/85 = 77/85.", "cos α = 15/17，cos β = 4/5。sin(α + β) = sin α cos β + cos α sin β = 32/85 + 45/85 = 77/85。"))
  ], [
    trig("r01", "trigSigns", "24/7", tr("θ의 동경이 제3사분면에 있고 cos θ = −7/25입니다. tan θ를 구하세요.", "The terminal side of θ lies in quadrant III and cos θ = −7/25. Find tan θ.", "θ的终边在第三象限，cos θ = −7/25。求tan θ。"), tr("sin² θ = 576/625이고 제3사분면에서 sin θ는 음수이므로 sin θ = −24/25입니다. 두 음수를 나누면 tan θ = 24/7입니다.", "In quadrant III, sin θ is negative, so sin² θ = 576/625 gives sin θ = −24/25. Dividing by cos θ gives tan θ = 24/7.", "sin² θ = 576/625，第三象限的sin θ为负，所以sin θ = −24/25。除以cos θ得tan θ = 24/7。"), true),
    trig("r02", "trigSigns", "40/41", tr("θ가 예각이고 cos θ = 9/41입니다. sin θ를 구하세요.", "Angle θ is acute and cos θ = 9/41. Find sin θ.", "θ为锐角，cos θ = 9/41。求sin θ。"), tr("sin² θ = 1 − 81/1681 = 1600/1681입니다. θ가 예각이므로 sin θ = 40/41입니다.", "Since sin² θ = 1 − 81/1681 = 1600/1681 and θ is acute, sin θ = 40/41.", "sin² θ = 1 − 81/1681 = 1600/1681。θ为锐角，取正值得40/41。"), true),
    trig("r03", "angleSums", "120/169", tr("θ가 예각이고 sin θ = 12/13입니다. sin 2θ를 구하세요.", "Angle θ is acute and sin θ = 12/13. Find sin 2θ.", "θ为锐角，sin θ = 12/13。求sin 2θ。"), tr("cos θ = 5/13입니다. sin 2θ = 2 × 12/13 × 5/13 = 120/169입니다.", "The cosine is 5/13, so sin 2θ = 2 × 12/13 × 5/13 = 120/169.", "cos θ = 5/13，所以sin 2θ = 2 × 12/13 × 5/13 = 120/169。"), true),
    trig("r04", "angleSums", "140/221", tr("α와 β는 예각입니다. cos α = 15/17, sin β = 5/13일 때 cos(α + β)를 구하세요.", "Acute angles α and β satisfy cos α = 15/17 and sin β = 5/13. Find cos(α + β).", "α与β均为锐角。已知cos α = 15/17、sin β = 5/13，求cos(α + β)。"), tr("sin α = 8/17, cos β = 12/13입니다. cos(α + β) = cos α cos β − sin α sin β = 180/221 − 40/221 = 140/221입니다.", "Here sin α = 8/17 and cos β = 12/13. Thus cos(α + β) = cos α cos β − sin α sin β = 180/221 − 40/221 = 140/221.", "sin α = 8/17，cos β = 12/13。cos(α + β) = cos α cos β − sin α sin β = 180/221 − 40/221 = 140/221。"), true)
  ]);

  const triangle = (number, strand, answer, prompt, solution, recheck) =>
    exercise("triangle-rule-" + number, strand, answer, prompt, solution, recheck);

  function renderTriangleRule(item, locale) {
    if (item.id !== "triangle-rule-05") return "";
    const label = tr("삼각형 ABC에서 AB는 8, AC는 7이고 각 A는 60도입니다. 각 A의 맞은편 BC가 변 a입니다.", "In triangle ABC, AB is 8, AC is 7, and angle A is 60 degrees. BC is side a, opposite A.", "三角形ABC中，AB为8，AC为7，角A为60度。角A的对边BC记作a。");
    // The shared figure kit generated the 60-degree mark and the text positions from the exact triangle.
    return `<svg class="contest-triangle-figure" viewBox="0 0 195 158" role="img" aria-label="${text(label, locale)}">
      <path d="M32 128H160L88 31.005Z" stroke="#1e4631" stroke-width="1.45" fill="none"/>
      <path d="M52 128A20 20 0 0 0 42 110.7" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"32_128_0_60","vx":32,"vy":128,"from":0,"to":60}'/>
      <g text-anchor="middle" font-size="12" font-weight="400" fill="#222" stroke="none">
        <text x="59.9" y="115.9" font-size="11" data-angle-label="32_128_0_60">60°</text>
        <text x="23.6" y="139.4">A</text><text x="168.7" y="139.1">B</text><text x="88" y="24.3">C</text>
        <text x="49" y="80.3">7</text><text x="96" y="145.3">8</text><text x="134" y="79.3">a</text>
      </g>
    </svg>`;
  }

  const triangleRules = workbook("contest-triangle-rules", {
    title: tr("사인법칙과 코사인법칙", "Law of sines and law of cosines", "正弦定理与余弦定理"),
    subtitle: tr("주어진 각과 변을 확인하고 삼각형에 맞는 식을 세워요.", "Use the given angles and sides to choose a rule for the triangle.", "辨认已知的角和边，再选用合适的公式。"),
    scopeNotice: tr("각 A, B, C의 맞은편 변의 길이를 각각 a, b, c라고 합니다. 답은 정수나 정확한 분수·소수로 쓰세요.", "Let a, b and c be the lengths of the sides opposite angles A, B and C. Give an integer, fraction or exact decimal.", "角A、B、C的对边长分别记作a、b、c。用整数、分数或精确小数作答。"),
    conceptPages: [
      { title: tr("사인법칙으로 각과 맞은편 변을 연결하기", "Pair opposite angles and sides with the law of sines", "用正弦定理联系角与对边"),
        body: tr("한 삼각형에서 a ÷ sin A = b ÷ sin B = c ÷ sin C = 2R입니다. R은 외접원의 반지름이에요. 한 각의 사인값만 구했다면 같은 사인값을 갖는 보각도 확인하고, 삼각형의 내각의 합을 적용해요.", "In a triangle, a ÷ sin A = b ÷ sin B = c ÷ sin C = 2R, where R is the circumradius. When solving for an angle from its sine, also check the supplementary angle and the angle sum of a triangle.", "在三角形中，a ÷ sin A = b ÷ sin B = c ÷ sin C = 2R，其中R是外接圆半径。由正弦值求角时，还要检查它的补角是否符合三角形内角和。"),
        example: tr("A = 30°, B = 90°, a = 4이면 a ÷ sin A = 8입니다. sin B = 1이므로 b = 8입니다.", "If A = 30°, B = 90° and a = 4, then a ÷ sin A = 8. Since sin B = 1, b = 8.", "若A = 30°、B = 90°、a = 4，则a ÷ sin A = 8。因为sin B = 1，所以b = 8。") },
      { title: tr("코사인법칙에서 끼인각 확인하기", "Identify the included angle in the law of cosines", "在余弦定理中辨认夹角"),
        body: tr("변 b와 c 사이의 각이 A이면, 그 맞은편 변은 a입니다. a² = b² + c² − 2bc cos A예요. 세 변을 알면 식을 cos A에 대해 정리할 수 있습니다. A가 직각이면 cos A = 0이라 피타고라스 정리가 됩니다.", "Angle A lies between sides b and c, so the opposite side is a. The law of cosines gives a² = b² + c² − 2bc cos A. With three sides, rearrange to find cos A. When A is a right angle, cos A is zero and the rule reduces to Pythagoras' theorem.", "角A是边b与c的夹角，边a在它的对面。余弦定理给出a² = b² + c² − 2bc cos A。已知三边时可变形求cos A。A为直角时cos A = 0，公式化为勾股定理。"),
        example: tr("b = 5, c = 8, A = 60°이면 a² = 25 + 64 − 2 × 5 × 8 × 1/2 = 49이므로 a = 7입니다.", "If b = 5, c = 8 and A = 60°, then a² = 25 + 64 − 2 × 5 × 8 × 1/2 = 49, so a = 7.", "若b = 5、c = 8、A = 60°，则a² = 25 + 64 − 2 × 5 × 8 × 1/2 = 49，所以a = 7。") }
    ],
    teacherObservation: tr("계산하기 전에 어떤 각과 변이 짝인지 학생이 짚도록 하세요. 두 각 후보가 나오면 각의 합으로 둘 다 가능한지 확인하게 하세요.", "Ask the learner to point to the angle and side pairs before calculating. If two angles have the same sine, check both against the triangle angle sum.", "先请学生指出各角与对边，再计算。如果有两个角的正弦相同，就用内角和分别检验。"),
    reflection: tr("같은 두 변으로 끼인각 바꾸기", "Change the included angle while keeping two sides fixed", "保持两边不变，改变夹角"),
    reflectionPrompt: tr("b = 5, c = 8을 그대로 두고 각 A를 60°에서 120°로 바꾸세요. 변 a가 왜 길어지는지 코사인법칙으로 설명하세요.", "Keep b = 5 and c = 8, and change A from 60° to 120°. Explain with the law of cosines why side a gets longer.", "保持b = 5和c = 8，把A从60°改为120°。用余弦定理解释为什么边a变长。")
  }, {
    sineRule: tr("각과 맞은편 변", "Angles and opposite sides", "角与对边"),
    cosineRule: tr("끼인각과 세 변", "The included angle and three sides", "夹角与三边")
  }, [
    triangle("01", "sineRule", 14, tr("A = 30°, B = 90°, a = 7입니다. b를 구하세요.", "Given A = 30°, B = 90° and a = 7, find b.", "已知A = 30°、B = 90°、a = 7。求b。"), tr("b = a × sin B ÷ sin A = 7 × 1 ÷ (1/2) = 14입니다.", "Use b = a × sin B ÷ sin A = 7 × 1 ÷ (1/2) = 14.", "b = a × sin B ÷ sin A = 7 × 1 ÷ (1/2) = 14。")),
    triangle("02", "sineRule", 150, tr("A = 45°, B = 60°, a = 10입니다. b²을 구하세요.", "Given A = 45°, B = 60° and a = 10, find b².", "已知A = 45°、B = 60°、a = 10。求b²。"), tr("b = 10 × sin 60° ÷ sin 45°입니다. 제곱하면 b² = 100 × (3/4) ÷ (1/2) = 150입니다.", "Start with b = 10 × sin 60° ÷ sin 45°. Squaring gives b² = 100 × (3/4) ÷ (1/2) = 150.", "由b = 10 × sin 60° ÷ sin 45°，平方得b² = 100 × (3/4) ÷ (1/2) = 150。")),
    triangle("03", "sineRule", 6, tr("B = 30°, b = 6입니다. 이 삼각형의 외접원 반지름을 구하세요.", "Given B = 30° and b = 6, find the circumradius of the triangle.", "已知B = 30°、b = 6。求这个三角形的外接圆半径。"), tr("지름 2R = b ÷ sin B = 6 ÷ (1/2) = 12입니다. 반지름은 6입니다.", "The diameter is 2R = b ÷ sin B = 6 ÷ (1/2) = 12, so the radius is 6.", "直径2R = b ÷ sin B = 6 ÷ (1/2) = 12，因此半径为6。")),
    triangle("04", "sineRule", 2, tr("A = 30°, a = 8, b = 12입니다. 각 B의 크기로 가능한 값은 몇 개인가요?", "Given A = 30°, a = 8 and b = 12, how many values can angle B have?", "已知A = 30°、a = 8、b = 12。角B有多少个可能值？"), tr("sin B = 12 × (1/2) ÷ 8 = 3/4입니다. 예각 해는 30°와 90° 사이이며, 그 보각은 90°와 150° 사이입니다. 둘 다 150°보다 작아 내각 C를 양수로 만들 수 있습니다.", "We find sin B = 12 × (1/2) ÷ 8 = 3/4. The acute angle lies between 30° and 90°, and its supplement between 90° and 150°. Both are below 150°, so each leaves a positive angle C.", "sin B = 12 × (1/2) ÷ 8 = 3/4。锐角解在30°到90°之间，其补角在90°到150°之间。两个值都小于150°，所以都能使角C为正。")),
    triangle("05", "cosineRule", 57, tr("b = 7, c = 8, A = 60°입니다. a²을 구하세요.", "Given b = 7, c = 8 and A = 60°, find a².", "已知b = 7、c = 8、A = 60°。求a²。"), tr("a² = 7² + 8² − 2 × 7 × 8 × cos 60°입니다. cos 60° = 1/2이므로 a² = 49 + 64 − 56 = 57입니다.", "Use a² = 7² + 8² − 2 × 7 × 8 × cos 60°. Since cos 60° = 1/2, a² = 49 + 64 − 56 = 57.", "a² = 7² + 8² − 2 × 7 × 8 × cos 60°。cos 60° = 1/2，所以a² = 49 + 64 − 56 = 57。")),
    triangle("06", "cosineRule", 109, tr("b = 5, c = 7, A = 120°입니다. a²을 구하세요.", "Given b = 5, c = 7 and A = 120°, find a².", "已知b = 5、c = 7、A = 120°。求a²。"), tr("cos 120° = −1/2이므로 a² = 25 + 49 − 2 × 5 × 7 × (−1/2) = 109입니다.", "Use cos 120° = −1/2 to get a² = 25 + 49 − 2 × 5 × 7 × (−1/2) = 109.", "cos 120° = −1/2，所以a² = 25 + 49 − 2 × 5 × 7 × (−1/2) = 109。")),
    triangle("07", "cosineRule", "1/5", tr("a = 7, b = 5, c = 6입니다. cos A를 구하세요.", "Given a = 7, b = 5 and c = 6, find cos A.", "已知a = 7、b = 5、c = 6。求cos A。"), tr("cos A = (b² + c² − a²) ÷ (2bc) = (25 + 36 − 49) ÷ 60 = 1/5입니다.", "Rearrange to get cos A = (b² + c² − a²) ÷ (2bc) = (25 + 36 − 49) ÷ 60 = 1/5.", "变形得cos A = (b² + c² − a²) ÷ (2bc) = (25 + 36 − 49) ÷ 60 = 1/5。")),
    triangle("08", "cosineRule", "-1/10", tr("a = 9, b = 5, c = 7입니다. cos A를 구하세요.", "Given a = 9, b = 5 and c = 7, find cos A.", "已知a = 9、b = 5、c = 7。求cos A。"), tr("cos A = (25 + 49 − 81) ÷ 70 = −7/70 = −1/10입니다. 코사인값이 음수이므로 각 A는 둔각입니다.", "We get cos A = (25 + 49 − 81) ÷ 70 = −7/70 = −1/10. The negative cosine shows that angle A is obtuse.", "cos A = (25 + 49 − 81) ÷ 70 = −7/70 = −1/10。余弦为负，所以角A为钝角。"))
  ], [
    triangle("r01", "sineRule", 108, tr("A = 30°, C = 120°, a = 6입니다. c²을 구하세요.", "Given A = 30°, C = 120° and a = 6, find c².", "已知A = 30°、C = 120°、a = 6。求c²。"), tr("c = 6 × sin 120° ÷ sin 30°입니다. sin 120° = sin 60°이므로 c² = 36 × (3/4) ÷ (1/4) = 108입니다.", "Start with c = 6 × sin 120° ÷ sin 30°. As sin 120° = sin 60°, c² = 36 × (3/4) ÷ (1/4) = 108.", "c = 6 × sin 120° ÷ sin 30°。因为sin 120° = sin 60°，所以c² = 36 × (3/4) ÷ (1/4) = 108。"), true),
    triangle("r02", "sineRule", 50, tr("A = 45°, B = 30°, b = 5입니다. a²을 구하세요.", "Given A = 45°, B = 30° and b = 5, find a².", "已知A = 45°、B = 30°、b = 5。求a²。"), tr("a = 5 × sin 45° ÷ sin 30°입니다. 이를 제곱하면 a² = 25 × (1/2) ÷ (1/4) = 50입니다.", "Use a = 5 × sin 45° ÷ sin 30°. Squaring gives a² = 25 × (1/2) ÷ (1/4) = 50.", "a = 5 × sin 45° ÷ sin 30°。平方得a² = 25 × (1/2) ÷ (1/4) = 50。"), true),
    triangle("r03", "cosineRule", 63, tr("b = 6, c = 9, A = 60°입니다. a²을 구하세요.", "Given b = 6, c = 9 and A = 60°, find a².", "已知b = 6、c = 9、A = 60°。求a²。"), tr("a² = 36 + 81 − 2 × 6 × 9 × (1/2) = 63입니다.", "The law of cosines gives a² = 36 + 81 − 2 × 6 × 9 × (1/2) = 63.", "用余弦定理得a² = 36 + 81 − 2 × 6 × 9 × (1/2) = 63。"), true),
    triangle("r04", "cosineRule", "-1/2", tr("삼각형의 세 변의 길이는 7, 8, 13입니다. 가장 큰 각의 코사인값을 구하세요.", "A triangle has sides 7, 8 and 13. Find the cosine of its largest angle.", "三角形的三边长为7、8、13。求最大角的余弦。"), tr("가장 큰 각은 가장 긴 변 13의 맞은편입니다. 코사인값은 (49 + 64 − 169) ÷ (2 × 7 × 8) = −1/2입니다.", "The largest angle is opposite the longest side 13. Its cosine is (49 + 64 − 169) ÷ (2 × 7 × 8) = −1/2.", "最大角是最长边13所对的角。它的余弦为(49 + 64 − 169) ÷ (2 × 7 × 8) = −1/2。"), true)
  ], renderTriangleRule);

  const digits = (number, strand, answer, prompt, solution, recheck) =>
    exercise("place-value-" + number, strand, answer, prompt, solution, recheck);

  function renderBaseFiveTable(item, locale) {
    if (item.id !== "place-value-05") return "";
    const title = text(tr("5진수 231₅의 자리", "Places in the base-five numeral 231₅", "五进制数231₅的各位"), locale);
    const digit = text(tr("각 자리의 숫자", "Digit", "各位数字"), locale);
    const place = text(tr("자릿값", "Place value", "位值"), locale);
    return '<table class="contest-data-table"><caption>' + title + '</caption><tbody>' +
      '<tr><th scope="row">' + digit + '</th><td>2</td><td>3</td><td>1</td></tr>' +
      '<tr><th scope="row">' + place + '</th><td>5²</td><td>5</td><td>1</td></tr></tbody></table>';
  }

  const placeValues = workbook("contest-place-value", {
    title: tr("자릿값과 진법", "Place value and number bases", "位值与进制"),
    subtitle: tr("자릿값으로 수를 풀어 쓰고, 밑이 달라질 때 각 자리의 값을 구해요.", "Expand numerals by place value and see how the base changes each place.", "按位值展开数，并求底数变化时各位代表的值。"),
    scopeNotice: tr("답을 쓸 때 쉼표를 빼세요. 진법을 바꾸어 쓰는 문제에서는 밑을 나타내는 기호 없이 숫자만 입력하세요.", "Enter answers without commas. For a base conversion, enter just the digits of the new numeral.", "作答时不用千位分隔符。进制转换题只输入转换后的数字，不写进制下标。"),
    conceptPages: [
      { title: tr("자리마다 숫자에 곱하는 수가 달라요", "The multiplier depends on the place", "各位数字要乘对应的位值"),
        body: tr("십진법에서 오른쪽부터 일의 자리, 십의 자리, 백의 자리는 각각 1, 10, 100을 뜻해요. 두 자리 수의 십의 자리 숫자가 t, 일의 자리 숫자가 u이면 그 수는 10t + u입니다. 숫자를 뒤집으면 10u + t예요.", "In base ten the units, tens and hundreds places represent 1, 10 and 100. With tens digit t and units digit u, the number is 10t + u. Reversing the digits gives 10u + t.", "在十进制中，从右往左的个位、十位、百位分别代表1、10、100。十位数字为t、个位数字为u时，原数是10t + u。两位互换后是10u + t。"),
        example: tr("두 자리 수에서 일의 자리 숫자가 십의 자리 숫자보다 2 크면, 뒤집은 수와 원래 수의 차는 9(u − t) = 18입니다.", "If the units digit is two more than the tens digit, the reversed number exceeds the original by 9(u − t) = 18.", "如果个位数字比十位数字大2，把两位数字互换后得到的新数比原数大9(u − t) = 18。") },
      { title: tr("진법이 바뀌면 자릿값도 바뀌어요", "Changing the base changes the place values", "改变进制会改变各位的位值"),
        body: tr("b진법에서 오른쪽부터 자릿값은 1, b, b², b³ 순서입니다. 한 자리에 쓸 수 있는 숫자는 0부터 b − 1까지예요. 십진수를 b진수로 바꿀 때 b로 거듭 나누면 나머지가 일의 자리부터 나옵니다.", "In base b, the places from right to left have values 1, b, b², b³ and so on. Each digit runs from 0 to b − 1. To convert from base ten, divide repeatedly by b. The remainders give the digits from right to left.", "在b进制中，从右到左的位值是1、b、b²、b³等。每位数字可取0至b − 1。把十进制数转换为b进制时，反复除以b，所得余数从最低位起依次给出各位数字。"),
        example: tr("십진수 23을 4로 나누면 몫 5, 나머지 3입니다. 5를 4로 나누면 몫 1, 나머지 1이고, 1을 4로 나누면 몫 0, 나머지 1입니다. 나머지를 역순으로 읽으면 113₄예요.", "Dividing 23 by 4 gives quotient 5 and remainder 3. Dividing 5 by 4 gives quotient 1 and remainder 1. Dividing 1 by 4 gives quotient 0 and remainder 1. Read the remainders backwards to get 113₄.", "23除以4商5余3，5除以4商1余1，1除以4商0余1。把余数倒过来读，得到113₄。") }
    ],
    teacherObservation: tr("학생에게 각 자리에 어떤 수를 곱했는지 말하게 하세요. 변환한 수를 다시 십진수로 풀어 써 검산하게 하세요.", "Ask the learner to name each place multiplier and check a conversion by expanding the new numeral back into base ten.", "让学生说出各位使用的乘数，再把转换所得的数按位展开成十进制数进行检验。"),
    reflection: tr("같은 숫자, 다른 수", "The same digits in different bases", "相同的数字，不同的进制"),
    reflectionPrompt: tr("십진수 21과 4진수 21₄, 5진수 21₅의 크기를 비교하세요. 각 자리 숫자는 같은데 수가 달라지는 이유를 설명하세요.", "Compare 21 in base ten, 21₄ and 21₅. Explain why the value changes even though the digits stay the same.", "比较十进制的21、21₄和21₅的大小，并解释为什么数字相同但数值不同。")
  }, {
    digitValues: tr("십진법의 자릿값", "Place value in base ten", "十进制的位值"),
    numberBases: tr("진법 바꾸기", "Converting between bases", "进制转换")
  }, [
    digits("01", "digitValues", 7000, tr("수 57,402에서 숫자 7이 나타내는 값을 구하세요.", "What value does the digit 7 represent in 57,402?", "在57,402中，数字7代表的值是多少？"), tr("7은 천의 자리 숫자이므로 7 × 1,000 = 7,000입니다.", "The digit 7 is in the thousands place, so it represents 7 × 1,000 = 7,000.", "7在千位，代表7 × 1,000 = 7,000。")),
    digits("02", "digitValues", 47, tr("어떤 두 자리 수의 두 숫자의 합은 11입니다. 두 숫자를 뒤집은 수가 원래 수보다 27 클 때 원래 수를 구하세요.", "A two-digit number has digit sum 11. Reversing its digits increases the number by 27. Find the original number.", "一个两位数的各位数字之和为11。交换两位数字后，新数比原数大27。求原数。"), tr("십의 자리 숫자를 t, 일의 자리 숫자를 u라 두면 t + u = 11이고 9(u − t) = 27입니다. u − t = 3이므로 t = 4, u = 7입니다.", "Let the tens and units digits be t and u. Then t + u = 11 and 9(u − t) = 27. Thus u − t = 3, giving t = 4 and u = 7.", "设十位和个位数字分别为t、u。t + u = 11且9(u − t) = 27，所以u − t = 3，解得t = 4、u = 7。")),
    digits("03", "digitValues", 6, tr("네 자리 수 46d2가 9의 배수입니다. 한 자리 숫자 d를 구하세요.", "The four-digit number 46d2 is a multiple of 9. Find the digit d.", "四位数46d2是9的倍数。求数字d。"), tr("10을 9로 나눈 나머지가 1이므로 수를 9로 나눈 나머지는 각 자리 숫자의 합을 9로 나눈 나머지와 같습니다. 12 + d는 12부터 21 사이이고, 이 범위의 9의 배수는 18뿐이에요. 따라서 d = 6입니다.", "Because 10 leaves remainder 1 on division by 9, the number and its digit sum leave the same remainder. The sum 12 + d lies between 12 and 21. Only 18 is a multiple of 9 in that interval, so d = 6.", "10除以9余1，所以原数和各位数字之和除以9所得余数相同。12 + d在12至21之间，其中9的倍数只有18，所以d = 6。")),
    digits("04", "digitValues", 1332, tr("1, 2, 3을 한 번씩 써서 만들 수 있는 모든 세 자리 수의 합을 구하세요.", "Find the sum of all three-digit numbers that use each of 1, 2 and 3 once.", "把1、2、3各用一次，求能组成的所有三位数之和。"), tr("각 자리에서 1, 2, 3이 각각 두 번씩 나타납니다. 각 자리의 숫자 합은 2 × (1 + 2 + 3) = 12입니다. 따라서 전체 합은 12 × (100 + 10 + 1) = 1,332입니다.", "Each digit appears twice in each place, so the digit sum in each place is 12. The total is 12 × (100 + 10 + 1) = 1,332.", "1、2、3在每一位各出现两次，所以每一位的数字和是12。所有数的和为12 × (100 + 10 + 1) = 1,332。")),
    digits("05", "numberBases", 66, tr("5진수 231₅을 십진수로 나타내세요.", "Write the base-five number 231₅ in base ten.", "把五进制数231₅写成十进制数。"), tr("왼쪽부터 자릿값은 25, 5, 1입니다. 2 × 25 + 3 × 5 + 1 = 66입니다.", "The place values are 25, 5 and 1. Thus 2 × 25 + 3 × 5 + 1 = 66.", "从左到右的位值是25、5、1。2 × 25 + 3 × 5 + 1 = 66。")),
    digits("06", "numberBases", 2211, tr("십진수 76을 3진수로 나타내세요.", "Write the base-ten number 76 in base three.", "把十进制数76写成三进制数。"), tr("76 = 2 × 27 + 2 × 9 + 1 × 3 + 1입니다. 왼쪽부터 각 자리 숫자를 읽으면 2211₃입니다.", "Expand 76 as 2 × 27 + 2 × 9 + 1 × 3 + 1. Reading the place digits gives 2211₃.", "76 = 2 × 27 + 2 × 9 + 1 × 3 + 1。从高位到低位读出各位数字，得到2211₃。")),
    digits("07", "numberBases", 7, tr("b진수 34가 십진수 25와 같습니다. 밑 b를 구하세요.", "The numeral 34 in base b equals 25 in base ten. Find b.", "b进制数34等于十进制数25。求底数b。"), tr("3b + 4 = 25이므로 b = 7입니다. 숫자 3과 4가 모두 7 미만이므로 가능한 진법입니다.", "Solve 3b + 4 = 25 to get b = 7. The digits 3 and 4 are both less than 7, so the base is valid.", "由3b + 4 = 25，得b = 7。数字3和4均小于7，因此这个进制符合条件。")),
    digits("08", "numberBases", 321, tr("두 4진수 203₄와 112₄의 합을 4진수로 나타내세요.", "Add the base-four numerals 203₄ and 112₄. Give the sum in base four.", "求四进制数203₄与112₄之和，并用四进制表示。"), tr("십진수로 각각 35와 22이므로 합은 57입니다. 57 = 3 × 16 + 2 × 4 + 1이므로 4진수로는 321₄입니다.", "Their base-ten values are 35 and 22, giving 57. Since 57 = 3 × 16 + 2 × 4 + 1, the sum in base four is 321₄.", "十进制下这两个数分别为35和22，和为57。57 = 3 × 16 + 2 × 4 + 1，所以四进制结果为321₄。"))
  ], [
    digits("r01", "digitValues", 74, tr("두 자리 수와 숫자의 순서를 뒤집은 수의 합은 121입니다. 원래 수가 뒤집은 수보다 27 클 때 원래 수를 구하세요.", "A two-digit number and its reverse add to 121. The original is 27 greater than the reverse. Find it.", "一个两位数与交换两位后得到的数之和为121。原数比新数大27。求原数。"), tr("십의 자리와 일의 자리 숫자를 각각 t, u라 두면 11(t + u) = 121, 9(t − u) = 27입니다. t + u = 11, t − u = 3에서 t = 7, u = 4입니다.", "Let t and u be the tens and units digits. We have 11(t + u) = 121 and 9(t − u) = 27. Solving t + u = 11 and t − u = 3 gives t = 7 and u = 4.", "设十位、个位数字分别为t、u。11(t + u) = 121，9(t − u) = 27。由t + u = 11和t − u = 3，得t = 7、u = 4。"), true),
    digits("r02", "digitValues", 1477, tr("0, 2, 5를 한 번씩 써서 만들 수 있는 모든 세 자리 수의 합을 구하세요.", "Find the sum of all three-digit numbers that use each of 0, 2 and 5 once.", "把0、2、5各用一次，求能组成的所有三位数之和。"), tr("백의 자리에는 0이 올 수 없습니다. 가능한 수는 205, 250, 502, 520이고 합은 1,477입니다.", "Zero cannot be the hundreds digit. The possible numbers are 205, 250, 502 and 520, with sum 1,477.", "0不能放在百位。符合条件的数是205、250、502、520，和为1,477。"), true),
    digits("r03", "numberBases", 124, tr("6진수 324₆을 십진수로 나타내세요.", "Write the base-six number 324₆ in base ten.", "把六进制数324₆写成十进制数。"), tr("3 × 36 + 2 × 6 + 4 = 124입니다.", "The value is 3 × 36 + 2 × 6 + 4 = 124.", "它的值为3 × 36 + 2 × 6 + 4 = 124。"), true),
    digits("r04", "numberBases", 9, tr("b는 2 이상의 정수입니다. b진수 52의 값이 십진수 44보다 클 때 가능한 가장 작은 b를 구하세요.", "Let b be an integer at least 2. Find the smallest base b in which the numeral 52 has a value greater than 44 in base ten.", "b为不小于2的整数。若b进制数52的值大于十进制数44，求最小的b。"), tr("5b + 2 > 44이므로 b > 8.4입니다. 가장 작은 정수 9는 숫자 5와 2를 모두 쓸 수 있는 밑입니다.", "The inequality is 5b + 2 > 44, or b > 8.4. The smallest integer is 9, and both digits 5 and 2 are allowed in that base.", "5b + 2 > 44，所以b > 8.4。最小整数是9，数字5和2都可用于九进制。"), true)
  ], renderBaseFiveTable);

  const factors = (number, strand, answer, prompt, solution, recheck) =>
    exercise("prime-factor-" + number, strand, answer, prompt, solution, recheck);

  const primeFactors = workbook("contest-prime-factors", {
    title: tr("소수·약수와 팩토리얼", "Primes, divisors and factorials", "质数、因数与阶乘"),
    subtitle: tr("소인수의 지수로 약수의 개수와 팩토리얼 끝의 0을 구해요.", "Use prime exponents to count divisors and explain trailing zeros in factorials.", "用质因数的指数求因数个数和阶乘末尾的零。"),
    scopeNotice: tr("소수 판별, 약수의 개수, 팩토리얼의 곱과 소인수를 연습합니다. 답은 쉼표 없이 정수로 쓰세요.", "Practise testing for primes, counting divisors and using factorials. Enter integers without commas.", "练习质数判定、求因数个数以及阶乘的计算与分解。用整数作答，不写千位分隔符。"),
    conceptPages: [
      { title: tr("소인수분해로 약수 세기", "Use prime factorisation to count divisors", "用分解质因数求因数个数"),
        body: tr("합성수에는 그 수의 제곱근 이하인 소인수가 있어요. 두 인수가 모두 제곱근보다 크면 곱이 원래 수보다 커지기 때문입니다. 소인수분해한 뒤 각 소수의 지수를 0부터 원래 지수까지 골라 약수를 만듭니다. 선택 수를 곱하면 양의 약수의 개수가 되고, 제곱수인 약수는 짝수 지수만 골라 셉니다.", "To test for prime factors, check primes up to the square root. Two factors above the square root would give a product that is too large. Once factored, choose each prime’s exponent from zero up to its original exponent, and multiply the numbers of choices. Use even exponents to count square divisors.", "试除不超过原数平方根的质数。若两个因数都大于平方根，它们的积就会超过原数。分解质因数后，各质因数的指数可从0取到原指数。把各自的选法数相乘即得正因数个数。求完全平方数因数时只选偶数指数。"),
        example: tr("72 = 2³ × 3²입니다. 2의 지수는 4가지, 3의 지수는 3가지입니다. 양의 약수는 4 × 3 = 12개예요.", "Since 72 = 2³ × 3², there are 4 choices for the exponent of 2 and 3 for the exponent of 3. There are 4 × 3 = 12 positive divisors.", "72 = 2³ × 3²。2的指数有4种选法，3的指数有3种选法，所以共有4 × 3 = 12个正因数。") },
      { title: tr("팩토리얼에서 같은 소인수 세기", "Count prime factors in a factorial", "求阶乘中质因数的指数"),
        body: tr("n!은 1부터 n까지의 자연수를 모두 곱한 값입니다. p의 배수는 p를 한 번 이상, p²의 배수는 한 번 더 보탭니다. p³ 이상의 배수도 같은 방식으로 세어요. 이렇게 각 배수의 개수를 더해 지수를 구하는 방법을 레장드르 공식이라고 합니다.", "The factorial n! is the product of the whole numbers from 1 to n. Every multiple of p contributes one copy of p. Every multiple of p² contributes one more. Continue with p³ and higher powers, then add the counts. This is Legendre’s formula for the exponent.", "n!是从1到n的所有正整数的积。p的每个倍数至少提供一个p，p²的每个倍数再提供一个。继续计算p³及更高次幂的倍数，把各个数量相加。这个求指数的方法叫勒让德公式。"),
        example: tr("20!에서 5의 배수는 5, 10, 15, 20 네 개입니다. 25의 배수는 없으므로 5의 지수는 4입니다.", "In 20!, there are four multiples of 5: 5, 10, 15 and 20. There are no multiples of 25, so the exponent of 5 is 4.", "在20!中，5的倍数有5、10、15、20这4个。没有25的倍数，所以5的指数是4。") }
    ],
    teacherObservation: tr("학생이 약수의 지수 0을 포함하는 이유와, 팩토리얼에서 제곱의 배수를 한 번 더 세는 이유를 설명하게 하세요.", "Ask why zero is an allowed exponent in a divisor and why a multiple of p² must contribute a second copy of p.", "让学生解释为什么因数的指数可以为0，以及为什么p²的倍数要再多算一个p。"),
    reflection: tr("끝에 붙는 0과 소인수", "Trailing zeros and prime factors", "末尾的零和质因数"),
    reflectionPrompt: tr("25!과 26!의 끝에 붙는 0의 개수를 비교하세요. 26을 곱하면 그 개수가 바뀌는지 소인수로 설명하세요.", "Compare the numbers of trailing zeros in 25! and 26!. Use prime factors to explain whether multiplying by 26 changes the count.", "比较25!和26!末尾零的个数。用质因数解释乘以26后个数是否改变。")
  }, {
    primeTest: tr("소수와 소인수분해", "Primes and prime factorisation", "质数与分解质因数"),
    divisorPowers: tr("약수의 개수", "Counting divisors", "求因数个数"),
    factorialFactors: tr("팩토리얼과 소인수", "Factorials and prime factors", "阶乘与质因数")
  }, [
    factors("01", "primeTest", 3, tr("70보다 크고 80보다 작은 소수는 몇 개인가요?", "How many primes are greater than 70 and less than 80?", "大于70且小于80的质数有多少个？"), tr("9² = 81이므로 2, 3, 5, 7로 나누어떨어지는지 확인하면 됩니다. 홀수 71, 73, 75, 77, 79 중 75와 77을 제외하면 71, 73, 79가 남습니다.", "As 9² = 81, it is enough to test divisibility by 2, 3, 5 and 7. Of the odd candidates, exclude 75 and 77. The primes are 71, 73 and 79.", "因为9² = 81，只需检查2、3、5、7能否整除。奇数候选71、73、75、77、79中，去掉75和77，留下3个质数。")),
    factors("02", "primeTest", 13, tr("169의 가장 작은 소인수를 구하세요.", "Find the smallest prime divisor of 169.", "求169的最小质因数。"), tr("169 = 13²이고 13은 소수입니다. 따라서 가장 작은 소인수는 13입니다.", "Since 169 = 13² and 13 is prime, its smallest prime divisor is 13.", "169 = 13²，且13为质数，所以最小质因数是13。")),
    factors("03", "divisorPowers", 24, tr("360의 양의 약수는 몇 개인가요?", "How many positive divisors does 360 have?", "360有多少个正因数？"), tr("360 = 2³ × 3² × 5입니다. 약수에서 2, 3, 5의 지수는 각각 4가지, 3가지, 2가지가 가능합니다. 곱하면 24개입니다.", "Factor 360 as 2³ × 3² × 5. Divisors have 4, 3 and 2 choices for the exponents of 2, 3 and 5, giving 24.", "360 = 2³ × 3² × 5。因数中2、3和5的指数分别有4、3、2种选法，相乘得24。")),
    factors("04", "divisorPowers", 9, tr("2⁵ × 3⁴ × 5의 양의 약수 중 제곱수는 몇 개인가요?", "How many positive square divisors does 2⁵ × 3⁴ × 5 have?", "2⁵ × 3⁴ × 5的正因数中，有多少个是完全平方数？"), tr("각 지수는 짝수여야 합니다. 2의 지수는 0, 2, 4이고 3의 지수도 0, 2, 4입니다. 5의 지수는 0만 가능하므로 3 × 3 × 1 = 9개입니다.", "The exponents must all be even. For 2 and 3, the allowed exponents are 0, 2 and 4. For 5, only 0 is allowed. There are 3 × 3 × 1 = 9 choices.", "每个指数都必须是偶数。2和3的指数都可取0、2、4，而5的指数只能取0，共有3 × 3 × 1 = 9个。")),
    factors("05", "factorialFactors", 120, tr("5!의 값을 구하세요.", "Evaluate 5!", "求5!的值。"), tr("5! = 5 × 4 × 3 × 2 × 1이므로 120입니다.", "Multiply 5 × 4 × 3 × 2 × 1 to get 120.", "5! = 5 × 4 × 3 × 2 × 1 = 120。")),
    factors("06", "factorialFactors", 72, tr("9! ÷ 7!을 계산하세요.", "Evaluate 9! ÷ 7!.", "计算9! ÷ 7!。"), tr("9! = 9 × 8 × 7!입니다. 7!을 약분하면 9 × 8 = 72입니다.", "Write 9! as 9 × 8 × 7!. Cancel 7! to get 9 × 8 = 72.", "9! = 9 × 8 × 7!。约去7!，得到9 × 8 = 72。")),
    factors("07", "factorialFactors", 10, tr("25!의 소인수분해에서 3의 지수를 구하세요.", "Find the exponent of 3 in the prime factorisation of 25!.", "求25!分解质因数后3的指数。"), tr("1부터 25까지 3의 배수는 8개이고 9의 배수는 2개입니다. 27의 배수는 없으므로 지수는 8 + 2 = 10입니다.", "From 1 to 25 there are eight multiples of 3 and two multiples of 9. There is no multiple of 27, so the exponent is 8 + 2 = 10.", "1至25中有8个3的倍数、2个9的倍数，没有27的倍数。因此指数为8 + 2 = 10。")),
    factors("08", "factorialFactors", 10, tr("48!을 십진수로 썼을 때 맨 끝에 연속해서 붙는 0은 몇 개인가요?", "How many trailing zeros does 48! have in base ten?", "把48!写成十进制数，它末尾有多少个连续的零？"), tr("끝의 0 하나는 소인수 2와 5의 한 쌍에 해당합니다. 5의 배수 9개와 25의 배수 1개에서 5가 10번 나옵니다. 짝수가 24개라 2는 충분하므로 끝의 0은 10개입니다.", "Each trailing zero needs a pair of factors 2 and 5. The nine multiples of 5 and one multiple of 25 provide ten factors of 5. The 24 even factors give at least as many twos, so there are ten trailing zeros.", "每个末尾零需要一对质因数2和5。9个5的倍数和1个25的倍数共提供10个5。24个偶数至少提供24个2，所以末尾有10个零。"))
  ], [
    factors("r01", "primeTest", 13, tr("221의 가장 작은 소인수를 구하세요.", "Find the smallest prime divisor of 221.", "求221的最小质因数。"), tr("221 = 13 × 17이고 두 수가 모두 소수이므로 가장 작은 소인수는 13입니다.", "Since 221 = 13 × 17 and both factors are prime, the smallest prime divisor is 13.", "221 = 13 × 17，且两个因数都是质数，所以最小质因数是13。"), true),
    factors("r02", "divisorPowers", 32, tr("840의 양의 약수는 몇 개인가요?", "How many positive divisors does 840 have?", "840有多少个正因数？"), tr("840 = 2³ × 3 × 5 × 7이므로 가능한 지수 조합은 4 × 2 × 2 × 2 = 32가지입니다.", "Since 840 = 2³ × 3 × 5 × 7, there are 4 × 2 × 2 × 2 = 32 possible exponent combinations.", "840 = 2³ × 3 × 5 × 7，所以指数的组合共有4 × 2 × 2 × 2 = 32种。"), true),
    factors("r03", "factorialFactors", 1320, tr("12! ÷ 9!을 계산하세요.", "Evaluate 12! ÷ 9!.", "计算12! ÷ 9!。"), tr("9!까지 공통으로 곱해진 부분을 약분하면 12 × 11 × 10 = 1,320입니다.", "Cancel the common factor 9! to get 12 × 11 × 10 = 1,320.", "约去公因数9!后，得到12 × 11 × 10 = 1,320。"), true),
    factors("r04", "factorialFactors", 13, tr("12ᵏ가 30!의 약수가 되도록 하는 가장 큰 정수 k를 구하세요.", "Find the largest integer k for which 12ᵏ divides 30!.", "求使12ᵏ整除30!的最大整数k。"), tr("30!에서 2의 지수는 15 + 7 + 3 + 1 = 26이고 3의 지수는 10 + 3 + 1 = 14입니다. 12 = 2² × 3이므로 k는 13과 14를 모두 넘을 수 없습니다. 답은 13입니다.", "In 30!, the exponent of 2 is 15 + 7 + 3 + 1 = 26, and the exponent of 3 is 10 + 3 + 1 = 14. Each 12 needs two twos and one three, so the largest possible k is 13.", "30!中2的指数为15 + 7 + 3 + 1 = 26，3的指数为10 + 3 + 1 = 14。每个12需要两个2和一个3，因此最大的k是13。"), true)
  ]);

  return Object.freeze({
    "contest-remainders": remainders, "contest-counting": arrangements,
    "contest-geometric-probability": geometricProbability, "contest-extrema": extrema,
    "contest-floor-ceiling": integerParts, "contest-recursive-probability": recursiveProbability,
    "contest-trig-identities": trigIdentities, "contest-triangle-rules": triangleRules,
    "contest-place-value": placeValues, "contest-prime-factors": primeFactors
  });
});
