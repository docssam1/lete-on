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
    groupedSums: tr("같은 합을 이루는 짝이나 반복되는 부호를 찾아보세요.", "Look for equal pair sums or a repeating pattern of signs.", "找出和相同的数对或重复的正负号。"),
    limitedChoices: tr("겹치지 않는 묶음마다 최대 몇 개를 고를 수 있는지 확인하고, 그만큼 고르는 실제 예를 만들어 보세요.", "Find how many choices each disjoint group allows, then exhibit choices reaching your bound.", "先求每组最多能选几个，再给出达到上界的选法。"),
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
    factorialFactors: tr("팩토리얼끼리 나눌 때는 공통 인수를 약분하세요. 큰 팩토리얼에서 소인수를 셀 때는 그 소수의 거듭제곱의 배수부터 확인하세요.", "Cancel common factors in a factorial quotient. For a prime in a large factorial, count multiples of its successive powers.", "两个阶乘相除时，先约去公因数。求质因数在大阶乘中的指数时，依次计算它的各次幂有多少个倍数。"),
    solidDimensions: tr("어떤 길이가 서로 수직인지 표시하고, 필요한 값이 길이인지 부피인지 확인하세요.", "Identify the perpendicular dimensions and check whether you need a length or a volume.", "找出相互垂直的长度，再确认所求的是长度还是体积。"),
    curvedSolids: tr("구·반구·원뿔 중 해당하는 부피 공식을 고르세요. 구의 단면에서는 중심부터 자르는 평면까지의 수선에 주목하세요.", "Choose the volume formula for the sphere, hemisphere or cone. For a sphere’s slice, look at the perpendicular from the centre to the cutting plane.", "选用球、半球或圆锥相应的体积公式。求球的截面时，先找球心到截平面的垂线。"),
    netsAndFaces: tr("전개도를 접었을 때 붙는 모서리와 마주 보는 면을 확인하세요.", "Track which edges meet and which faces end up opposite when the net folds.", "观察展开图折起时哪些棱相接、哪些面相对。"),
    coordinateMoves: tr("이동을 차례대로 쓰고, 거꾸로 풀 때는 마지막 이동부터 되돌리세요.", "List the moves in order. To work backwards, undo the last move first.", "按次序写出每步变换。逆推时先撤销最后一步。"),
    figureSymmetry: tr("축이나 중심을 표시하고, 옮긴 칸이나 꼭짓점이 어디에 놓이는지 확인하세요.", "Mark the axis or centre and track where each cell or vertex lands.", "标出对称轴或中心，检查每个格子或顶点移到哪里。"),
    interiorExteriorAngles: tr("삼각형, 직선 또는 한 점 둘레 중 어떤 각의 합을 쓸지 확인하세요.", "Decide whether to add angles in a triangle, on a straight line, or around a point.", "判断要用三角形内角和、直线上的角度和，还是周角。"),
    equalSideAngles: tr("길이가 같은 변에 표시하고, 각 변의 맞은편 각을 찾으세요.", "Mark the equal sides and find the angles opposite them.", "标出等长的边，再找各边所对的角。"),
    eulerCounts: tr("각 모서리는 두 면에 속합니다. 꼭짓점, 모서리, 면을 구분해 V − E + F = 2에 넣으세요.", "Each edge belongs to two faces. Distinguish vertices, edges and faces before using V − E + F = 2.", "每条棱属于两个面。区分顶点、棱、面，再代入V − E + F = 2。")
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
        body: tr("n!은 1부터 n까지의 자연수를 모두 곱한 값입니다. p의 배수는 p를 한 번 이상, p²의 배수는 한 번 더 보탭니다. p³ 이상의 배수도 같은 방식으로 세어요. 이렇게 각 배수의 개수를 더해 지수를 구하는 방법을 르장드르의 공식이라고 합니다.", "The factorial n! is the product of the whole numbers from 1 to n. Every multiple of p contributes one copy of p. Every multiple of p² contributes one more. Continue with p³ and higher powers, then add the counts. This is Legendre’s formula for the exponent.", "n!是从1到n的所有正整数的积。p的每个倍数至少提供一个p，p²的每个倍数再提供一个。继续计算p³及更高次幂的倍数，把各个数量相加。这个求指数的方法叫勒让德公式。"),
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

  const solids = (number, strand, answer, prompt, solution, recheck) =>
    exercise("solid-measure-" + number, strand, answer, prompt, solution, recheck);

  function renderSphereSlice(item, locale) {
    if (item.id !== "solid-measure-08") return "";
    const label = tr("중심을 지나는 평면에서 본 구입니다. 구의 중심에서 자르는 평면까지의 수선 길이는 5, 구의 반지름은 13, 단면 원의 반지름은 x입니다.", "An axial view through the centre of the sphere. The perpendicular distance to the cutting plane is 5, the sphere radius is 13, and the radius of the slice is x.", "过球心的轴截面。球心到截平面的垂直距离为5，球的半径为13，截面圆的半径为x。");
    // The shared figure kit generated the right-angle mark at the slice centre.
    return `<svg class="contest-sphere-slice" viewBox="0 0 160 145" role="img" aria-label="${text(label, locale)}">
      <circle cx="80" cy="74" r="52" fill="none" stroke="#1e4631" stroke-width="1.45"/>
      <path d="M32 54H80" fill="none" stroke="#2f6b4a" stroke-dasharray="3 3"/>
      <path d="M80 54H128L80 74Z" fill="#e9f0e7" stroke="#1e4631" stroke-width="1.45"/>
      <path d="M86 54L86 60L80 60" fill="none" stroke="#222" stroke-width="0.9" stroke-linejoin="miter"/>
      <circle cx="80" cy="74" r="2" fill="#1e4631"/>
      <g text-anchor="middle" font-size="12" font-weight="400" fill="#222" stroke="none">
        <text x="70" y="66">5</text><text x="108" y="77">13</text><text x="104" y="46">x</text>
      </g>
    </svg>`;
  }

  const solidMeasurements = workbook("contest-solid-measurement", {
    title: tr("입체도형의 부피와 구의 단면", "Volumes of solids and slices of a sphere", "立体图形的体积与球的截面"),
    subtitle: tr("입체에서 서로 수직인 길이를 찾고, 알맞은 부피나 단면의 넓이를 구해요.", "Find perpendicular dimensions and use them to calculate a volume or cross-sectional area.", "找出互相垂直的长度，再计算体积或截面面积。"),
    scopeNotice: tr("부피, 공간대각선, 구를 자른 평면의 단면을 다룹니다. 물음에서 요구하는 값의 수치만 쓰세요.", "Practise volumes, space diagonals and plane slices through spheres. Enter the requested numerical value without units.", "练习体积、空间对角线和过球的平面截面。只输入所求的数值，不写单位。"),
    conceptPages: [
      { title: tr("높이, 대각선, 부피를 구분하기", "Distinguish height, diagonals and volume", "区分高、对角线与体积"),
        body: tr("직육면체의 공간대각선은 밑면 대각선과 높이가 이루는 직각삼각형의 빗변이에요. 부피는 기둥이면 밑넓이와 수직 높이의 곱, 뿔이면 그 3분의 1입니다. 닮은 입체에서 대응하는 길이가 k배이면 부피는 세 방향으로 늘어나 k³배가 돼요.", "A box’s space diagonal is the hypotenuse of a right triangle formed by a base diagonal and the height. A prism’s volume is base area times perpendicular height. A pyramid has a third of that volume. Scaling all lengths by k multiplies the volume by k³.", "长方体的底面对角线和高组成直角三角形，空间对角线是它的斜边。棱柱体积等于底面积乘垂直高，棱锥体积是它的三分之一。相似立体的对应长度变为k倍时，体积变为k³倍。"),
        example: tr("가로 3, 세로 4, 높이 12인 직육면체에서 밑면 대각선의 길이는 5예요. 공간대각선은 5² + 12² = 13²이므로 13입니다. 부피는 3 × 4 × 12 = 144입니다.", "A box of dimensions 3, 4 and 12 has base diagonal 5. Since 5² + 12² = 13², the space diagonal is 13. The volume is 3 × 4 × 12 = 144.", "长、宽、高为3、4、12的长方体，底面对角线长为5。由5² + 12² = 13²得空间对角线长为13。体积为3 × 4 × 12 = 144。") },
      { title: tr("구의 부피와 평면으로 자른 원", "Sphere volumes and circular slices", "球的体积与圆形截面"),
        body: tr("반지름 r인 구의 부피는 (4/3)πr³이고 반구의 부피는 그 절반입니다. 구의 중심에서 d만큼 떨어진 평면으로 구를 자르면, 0 ≤ d < r일 때 단면은 원이에요. 단면의 반지름을 x라 하면 d, x, r이 직각삼각형을 이루므로 x² = r² − d²입니다.", "A sphere of radius r has volume (4/3)πr³. A hemisphere has half that volume. A slice at distance d from the centre is a circle when 0 ≤ d < r. If its radius is x, the lengths d, x and r form a right triangle, so x² = r² − d².", "半径为r的球体积为(4/3)πr³，半球体积是它的一半。当0 ≤ d < r时，离球心距离d的平面截球所得截面是圆。若截面半径为x，则d、x、r组成直角三角形，所以x² = r² − d²。"),
        example: tr("반지름 5인 구를 중심에서 4 떨어진 평면으로 자르면 단면의 반지름은 √(25 − 16) = 3, 넓이는 9π입니다.", "A plane 4 units from the centre of a sphere of radius 5 cuts a circle of radius √(25 − 16) = 3, with area 9π.", "用离球心距离4的平面截半径为5的球，截面半径为√(25 − 16) = 3，面积为9π。") }
    ],
    teacherObservation: tr("그림에서 높이와 기울어진 선분을 구분하게 하세요. 공식을 쓰기 전에 부피 단위 또는 넓이 단위를 확인하세요.", "Ask the learner to distinguish perpendicular heights from sloping edges and to check whether the answer needs square or cubic units.", "让学生区分垂直高与斜线，再检查答案应使用面积单位还是体积单位。"),
    reflection: tr("구의 한가운데와 가장자리에서 자르기", "Compare slices near the centre and the edge", "比较球心附近与边缘附近的截面"),
    reflectionPrompt: tr("반지름 5인 구에서 단면을 만드는 평면이 중심에서 0, 3, 4만큼 떨어져 있을 때 단면의 넓이를 비교하세요.", "In a sphere of radius 5, compare the cross-sectional areas at distances 0, 3 and 4 from the centre.", "对半径为5的球，比较截平面离球心0、3、4时的截面面积。")
  }, {
    solidDimensions: tr("직육면체·뿔과 닮은 입체", "Boxes, pyramids and similar solids", "长方体、棱锥与相似立体"),
    curvedSolids: tr("구·반구·원뿔과 단면", "Spheres, hemispheres, cones and slices", "球、半球、圆锥与截面")
  }, [
    solids("01", "solidDimensions", 192, tr("모서리 길이가 6인 정육면체의 한 꼭짓점 부분에서 가로 2, 세로 3, 높이 4인 직육면체를 잘라 냅니다. 남은 입체의 부피는 얼마인가요?", "From one corner of a cube of side 6, cut out a box measuring 2 by 3 by 4. What volume remains?", "从棱长为6的正方体的一个顶角处切去长、宽、高为2、3、4的长方体。剩余体积是多少？"), tr("정육면체의 부피에서 잘라 낸 부분의 부피를 뺍니다. 6³ − 2 × 3 × 4 = 216 − 24 = 192입니다.", "Subtract the box’s volume from the cube’s volume: 6³ − 2 × 3 × 4 = 216 − 24 = 192.", "从正方体体积中减去切掉部分的体积：6³ − 2 × 3 × 4 = 216 − 24 = 192。")),
    solids("02", "solidDimensions", 48, tr("모서리 길이가 4인 정육면체의 공간대각선 길이를 제곱한 값을 구하세요.", "A cube has side length 4. Find the square of its space diagonal.", "正方体的棱长为4。求它的空间对角线长度的平方。"), tr("밑면 대각선 길이의 제곱은 4² + 4² = 32입니다. 공간대각선 길이의 제곱은 32 + 4² = 48입니다.", "The square of the base diagonal is 4² + 4² = 32. Add the square of the height to get 32 + 4² = 48.", "底面对角线长度的平方为4² + 4² = 32。再加上高的平方，得到32 + 4² = 48。")),
    solids("03", "solidDimensions", 250, tr("닮은 두 직육면체의 대응하는 모서리 길이의 비가 작은 것부터 3 : 5입니다. 작은 것의 부피가 54일 때 큰 것의 부피를 구하세요.", "Two similar boxes have corresponding side lengths in the ratio 3 to 5, small to large. The smaller volume is 54. Find the larger volume.", "两个相似长方体对应棱长之比为3比5（小比大）。小长方体的体积为54，求大长方体的体积。"), tr("길이의 확대 비율은 5/3이므로 부피는 (5/3)³배가 됩니다. 54 × 125/27 = 250입니다.", "The length scale factor is 5/3, so the volume scale factor is (5/3)³. Then 54 × 125/27 = 250.", "长度扩大为5/3倍，体积扩大为(5/3)³倍，所以54 × 125/27 = 250。")),
    solids("04", "solidDimensions", 72, tr("삼각뿔의 밑면은 두 직각변의 길이가 6과 8인 직각삼각형입니다. 삼각뿔의 수직 높이가 9일 때 부피를 구하세요.", "A triangular pyramid has a right triangular base with legs 6 and 8, and perpendicular height 9. Find its volume.", "一个三棱锥的底面是两条直角边分别长6和8的直角三角形，垂直高为9。求体积。"), tr("밑면의 넓이는 6 × 8 ÷ 2 = 24입니다. 삼각뿔의 부피는 24 × 9 ÷ 3 = 72입니다.", "The base area is 6 × 8 ÷ 2 = 24. The volume is 24 × 9 ÷ 3 = 72.", "底面积为6 × 8 ÷ 2 = 24，所以三棱锥的体积是24 × 9 ÷ 3 = 72。")),
    solids("05", "curvedSolids", 36, tr("반지름이 3인 구의 부피를 π로 나눈 값을 구하세요.", "Find the volume of a sphere of radius 3 divided by π.", "求半径为3的球的体积除以π所得的值。"), tr("구의 부피는 (4/3)π × 3³ = 36π입니다. π로 나누면 36입니다.", "The volume is (4/3)π × 3³ = 36π. Dividing by π gives 36.", "球的体积为(4/3)π × 3³ = 36π。除以π得36。")),
    solids("06", "curvedSolids", 144, tr("반지름이 6인 반구의 부피를 π로 나눈 값을 구하세요.", "Find the volume of a hemisphere of radius 6 divided by π.", "求半径为6的半球的体积除以π所得的值。"), tr("반구의 부피는 구 부피의 절반이므로 (2/3)π × 6³ = 144π입니다. π로 나누면 144입니다.", "The hemisphere has half the sphere’s volume, so its volume is (2/3)π × 6³ = 144π. Dividing by π gives 144.", "半球的体积是球体积的一半，因此为(2/3)π × 6³ = 144π。除以π得144。")),
    solids("07", "curvedSolids", 24, tr("밑면의 반지름이 3이고 높이가 8인 원뿔의 부피를 π로 나눈 값을 구하세요.", "Find the volume of a cone of base radius 3 and height 8 divided by π.", "圆锥的底面半径为3，高为8。求它的体积除以π所得的值。"), tr("원뿔의 부피는 밑넓이와 높이의 곱의 3분의 1입니다. 9π × 8 ÷ 3 = 24π를 π로 나누면 24입니다.", "A cone has a third of the product of its base area and height. Its volume is 9π × 8 ÷ 3 = 24π, which gives 24 when divided by π.", "圆锥体积为底面积乘高的三分之一，等于9π × 8 ÷ 3 = 24π。除以π得24。")),
    solids("08", "curvedSolids", 12, tr("반지름이 13인 구를 중심에서 거리가 5인 평면으로 자릅니다. 단면인 원의 반지름은 얼마인가요?", "A sphere of radius 13 is cut by a plane 5 units from its centre. Find the radius of the circular slice.", "用离球心距离5的平面截半径为13的球。求圆形截面的半径。"), tr("구의 중심, 단면의 중심, 단면 둘레 위의 점을 이으면 직각삼각형입니다. 단면의 반지름의 제곱은 13² − 5² = 144이므로 반지름은 12입니다.", "The sphere centre, slice centre and a point on the slice circumference form a right triangle. The slice radius squared is 13² − 5² = 144, so the radius is 12.", "球心、截面圆心以及截面圆周上的点组成直角三角形。截面半径的平方是13² − 5² = 144，所以半径为12。"))
  ], [
    solids("r01", "solidDimensions", 7, tr("가로 2, 세로 3, 높이 6인 직육면체의 공간대각선 길이를 구하세요.", "Find the space diagonal of a box measuring 2 by 3 by 6.", "求长、宽、高为2、3、6的长方体的空间对角线长度。"), tr("공간대각선 길이의 제곱은 2² + 3² + 6² = 49입니다. 길이는 7입니다.", "The square of the space diagonal is 2² + 3² + 6² = 49, so the length is 7.", "空间对角线长度的平方为2² + 3² + 6² = 49，所以长为7。"), true),
    solids("r02", "solidDimensions", 216, tr("모서리 길이가 8인 정육면체의 여섯 면에서 각각 두께 1만큼을 안쪽으로 깎아 냅니다. 남은 정육면체의 부피를 구하세요.", "Each face of a cube of side 8 is moved 1 unit inward by cutting away the outside. Find the volume of the remaining cube.", "把棱长为8的正方体的六个面分别向内削去1的厚度。求剩下的正方体体积。"), tr("마주 보는 두 면에서 각각 1씩 깎았으므로 새 모서리 길이는 8 − 2 = 6입니다. 남은 부피는 6³ = 216입니다.", "Each pair of opposite faces moves in by a total of 2, leaving side length 8 − 2 = 6. The remaining volume is 6³ = 216.", "一对相对的面共缩进2，剩下的棱长为8 − 2 = 6，所以体积为6³ = 216。"), true),
    solids("r03", "curvedSolids", 156, tr("반지름이 5인 구에서 중심이 같은 반지름 2인 구 모양의 공간을 파냈습니다. 남은 입체의 부피를 π로 나눈 값을 구하세요.", "A spherical cavity of radius 2 is removed from the centre of a sphere of radius 5. Find the remaining volume divided by π.", "在半径为5的球中挖去一个半径为2的同心球形空腔。求剩余体积除以π所得的值。"), tr("두 구의 부피 차를 π로 나누면 (4/3)(5³ − 2³) = (4/3) × 117 = 156입니다.", "Subtract the inner sphere’s volume and divide by π to get (4/3)(5³ − 2³) = (4/3) × 117 = 156.", "从外球体积中减去内球体积，再除以π，得到(4/3)(5³ − 2³) = (4/3) × 117 = 156。"), true),
    solids("r04", "curvedSolids", 81, tr("반지름이 15인 구를 중심에서 거리가 12인 평면으로 자릅니다. 단면의 넓이를 π로 나눈 값은 얼마인가요?", "A sphere of radius 15 is cut by a plane 12 units from its centre. Find the area of the slice divided by π.", "用离球心距离12的平面截半径为15的球。求截面面积除以π所得的值。"), tr("단면 원의 반지름을 제곱하면 15² − 12² = 81입니다. 단면의 넓이는 81π이므로 π로 나눈 값은 81입니다.", "The square of the slice radius is 15² − 12² = 81. The area is 81π, so the answer is 81.", "截面圆半径的平方为15² − 12² = 81。截面面积为81π，除以π得81。"), true)
  ], renderSphereSlice);

  const polyhedron = (number, strand, answer, prompt, solution, recheck) =>
    exercise("polyhedron-" + number, strand, answer, prompt, solution, recheck);

  const cubeNetFaces = Object.freeze([[1, 0, 1], [2, 1, 0], [3, 1, 1], [4, 2, 1], [5, 3, 1], [6, 1, 2]]);
  function renderPolyhedronFigure(item, locale) {
    if (item.id === "polyhedron-01") {
      const label = tr("가운데 가로줄에 1, 3, 4, 5가 왼쪽부터 있습니다. 3의 바로 위가 2, 바로 아래가 6입니다.", "The horizontal row is 1, 3, 4, 5 from left to right. Face 2 is directly above 3 and face 6 is directly below 3.", "横排从左到右是1、3、4、5。3的正上方是2，正下方是6。");
      const cells = cubeNetFaces.map(([value, col, row]) => {
        const x = 10 + col * 28;
        const y = 10 + row * 28;
        return `<rect x="${x}" y="${y}" width="28" height="28" fill="#e9f0e7" stroke="#1e4631"/><text x="${x + 14}" y="${y + 18}" stroke="none">${value}</text>`;
      }).join("");
      return `<svg class="contest-cube-net" viewBox="0 0 132 104" role="img" aria-label="${text(label, locale)}"><g text-anchor="middle" font-size="12" fill="#222">${cells}</g></svg>`;
    }
    if (item.id === "polyhedron-07") {
      const label = tr("정사각형의 두 대각선이 중앙의 한 점에서 만납니다.", "The two diagonals of the square meet at its centre.", "正方形的两条对角线在中心相交。");
      return `<svg class="contest-euler-diagram" viewBox="0 0 125 104" role="img" aria-label="${text(label, locale)}"><path d="M20 10H104V94H20ZM20 10L104 94M104 10L20 94" fill="none" stroke="#1e4631" stroke-width="1.45"/><circle cx="62" cy="52" r="2" fill="#1e4631"/></svg>`;
    }
    return "";
  }

  const polyhedronWorkbook = workbook("contest-polyhedron", {
    title: tr("전개도와 오일러의 다면체 공식", "Nets and Euler’s polyhedron formula", "展开图与欧拉多面体公式"),
    subtitle: tr("면 사이의 관계를 살펴보고, 꼭짓점·모서리·면의 개수를 구해요.", "Use the way faces fit together to count vertices, edges and faces.", "利用面的连接关系，计算顶点、棱和面的个数。"),
    scopeNotice: tr("전개도를 접어 생기는 면과 볼록다면체의 모서리를 다룹니다. 답은 정수로 쓰세요.", "Practise folding nets and counting edges of convex polyhedra. Give integer answers.", "练习折叠展开图以及数出凸多面体的棱。用整数作答。"),
    conceptPages: [
      { title: tr("전개도에서 접혀 만나는 부분", "Find what meets when a net folds", "辨认展开图折起后相接的部分"),
        body: tr("전개도를 접으면 면의 변 두 개가 만나 모서리 하나가 됩니다. 접기 전의 변과 접은 뒤의 모서리를 구분하세요. 원뿔의 옆면을 펼친 부채꼴에서 반지름은 모선의 길이, 호의 길이는 밑면 원의 둘레입니다.", "A polyhedron’s edge joins two sides of its net when it folds. Track which sides meet. In a cone’s net, the sector’s radius is the slant height and its arc length is the circumference of the base.", "多面体展开图的两条边折起后相接，成为一条棱。要辨认哪些边相接。在圆锥展开图中，侧面扇形的半径是母线长，弧长等于底面圆的周长。"),
        example: tr("정육면체 전개도가 정사각형 6개로 이루어져요. 각 면의 변을 세면 24개지만, 접은 뒤에는 두 변이 모서리 하나를 이루므로 모서리는 12개입니다.", "A cube net has six squares. Counting four sides per square gives 24 sides. After folding, they pair up along 12 edges.", "正方体展开图由6个正方形组成。每个正方形有4条边，共数到24条边。折起后两条边合成一条棱，所以有12条棱。") },
      { title: tr("꼭짓점과 모서리, 면의 관계", "The relationship between vertices, edges and faces", "顶点、棱与面之间的关系"),
        body: tr("볼록다면체에서 꼭짓점 V, 모서리 E, 면 F의 개수는 V − E + F = 2를 만족해요. 연결된 평면 그림에서도 같은 식을 쓰되 그림 바깥쪽 영역을 F에 넣습니다. 선이 교차하면 교점을 꼭짓점으로 세고, 그 점에서 선을 여러 변으로 나누세요.", "For a convex polyhedron, the vertex, edge and face counts satisfy V − E + F = 2. The same equation holds for a connected planar drawing when F includes the outside region. Count intersections as vertices and split each line there into separate edges.", "凸多面体的顶点数V、棱数E和面数F满足V − E + F = 2。这个等式也适用于连通的平面图，但F要包括外部区域。把交点计为顶点，并把线在交点处分成不同的边。"),
        example: tr("면이 모두 삼각형이면 각 모서리는 두 면에 속하므로 3F = 2E입니다. 예를 들어 V = 6이면 6 − 3F ÷ 2 + F = 2이므로 F = 8입니다.", "When all faces are triangles, every edge is shared by two faces, so 3F = 2E. For V = 6, the equation 6 − 3F ÷ 2 + F = 2 gives F = 8.", "若每个面都是三角形，由于每条棱由两个面共用，得3F = 2E。例如V = 6时，由6 − 3F ÷ 2 + F = 2得到F = 8。") }
    ],
    teacherObservation: tr("학생이 접히기 전의 변과 접은 뒤의 모서리를 나누어 설명하게 하세요. 평면 그림을 셀 때 바깥쪽 영역도 포함하는지 확인하세요.", "Ask the learner to distinguish sides of a net from edges of the folded solid, and to include the outside region when using the planar formula.", "让学生区分展开图的边与立体的棱，并检查使用平面图公式时是否计入外部区域。"),
    reflection: tr("그림에 대각선을 하나 더 그리면", "Add a diagonal to the drawing", "在图中再画一条对角线"),
    reflectionPrompt: tr("정사각형에 대각선을 하나 그린 경우와 두 개 그린 경우에 꼭짓점, 변, 안쪽 영역의 개수를 각각 세고 비교하세요.", "Draw one diagonal of a square, then add the other diagonal. Compare the vertex, edge and bounded-region counts in the two drawings.", "先在正方形中画一条对角线，再画另一条。比较两种图的顶点数、边数和内部区域数。")
  }, {
    netsAndFaces: tr("전개도와 면의 관계", "Nets and face relationships", "展开图与面的关系"),
    eulerCounts: tr("꼭짓점·모서리·면 세기", "Count vertices, edges and faces", "数顶点、棱和面")
  }, [
    polyhedron("01", "netsAndFaces", 4, tr("그림과 같은 전개도를 정육면체로 접습니다. 1번 면과 마주 보는 면은 몇 번인가요?", "Fold the net shown into a cube. Which numbered face is opposite face 1?", "把图中的展开图折成正方体，与1号面相对的是几号面？"), tr("3번 면을 바닥으로 놓으면 1번과 4번은 3번의 왼쪽과 오른쪽에서 위로 접힙니다. 두 면은 서로 마주 보므로 4번입니다.", "Use face 3 as the base. Faces 1 and 4 fold up from its left and right edges, so they are opposite. The answer is 4.", "以3号面为底，1号和4号分别从左边与右边向上折起，因此它们相对。答案是4号。")),
    polyhedron("02", "netsAndFaces", 216, tr("밑면의 반지름이 3이고 모선의 길이가 5인 원뿔이 있습니다. 옆면을 펼친 부채꼴의 중심각은 몇 도인가요?", "A cone has base radius 3 and slant height 5. Find the angle in degrees of the sector that forms its curved surface.", "圆锥底面半径为3，母线长为5。将侧面展开成扇形，求圆心角的度数。"), tr("부채꼴의 호는 밑면의 둘레와 같아 6π입니다. 반지름이 5인 원의 둘레 10π 중 3/5에 해당하므로 중심각은 360° × 3/5 = 216°입니다.", "The sector arc is the base circumference, 6π. That is 3/5 of the full circumference 10π at radius 5, so the angle is 360° × 3/5 = 216°.", "扇形弧长等于底面圆的周长6π，占半径为5的整圆周长10π的3/5，所以圆心角为360° × 3/5 = 216°。")),
    polyhedron("03", "netsAndFaces", 12, tr("정사각형 6개로 이루어진 정육면체의 전개도를 접습니다. 정육면체의 모서리는 몇 개인가요?", "Fold a net of six squares into a cube. How many edges does the cube have?", "把由6个正方形组成的展开图折成正方体。正方体有多少条棱？"), tr("각 정사각형에는 변이 4개 있어 6 × 4 = 24개입니다. 모서리 하나에 두 면의 변이 오므로 24 ÷ 2 = 12개입니다.", "The six squares have 6 × 4 = 24 sides in total. Two sides meet at each edge, so there are 24 ÷ 2 = 12 edges.", "6个正方形共有6 × 4 = 24条边。两条边相接形成一条棱，所以有24 ÷ 2 = 12条棱。")),
    polyhedron("04", "netsAndFaces", 24, tr("모서리마다 작은 정육면체 4개가 놓인 큰 정육면체를 만듭니다. 바깥의 여섯 면을 모두 칠한 뒤 분리합니다. 정확히 두 면만 칠해진 작은 정육면체는 몇 개인가요?", "A large cube is made from small cubes, four along each edge. Paint its six outside faces, then separate the cubes. How many small cubes have exactly two painted faces?", "用小正方体拼成一个大正方体，每条棱有4个小正方体。将外面6个面涂色后拆开。恰有两个面涂色的小正方体有多少个？"), tr("모서리 위에 있으면서 양 끝의 꼭짓점에 닿지 않는 작은 정육면체만 두 면이 칠해집니다. 12개 모서리마다 4 − 2 = 2개씩 있어 24개입니다.", "Each edge contributes the cubes between its two corners. Those have exactly two painted faces. The 12 edges contribute 12 × (4 − 2) = 24 cubes.", "边棱上去掉两端顶角的小正方体恰有两个面涂色。12条棱各有4 − 2 = 2个，共24个。")),
    polyhedron("05", "eulerCounts", 12, tr("정팔면체는 삼각형 면 8개로 이루어집니다. 모서리는 몇 개인가요?", "A regular octahedron has eight triangular faces. How many edges does it have?", "正八面体有8个三角形面。一共有多少条棱？"), tr("각 면의 변을 세면 8 × 3 = 24개입니다. 모서리 하나를 인접한 두 면에서 세었으므로 24 ÷ 2 = 12개입니다.", "Counting the sides of all faces gives 8 × 3 = 24. Each edge is counted twice, so there are 24 ÷ 2 = 12 edges.", "各三角形面的边共数到8 × 3 = 24条。每条棱被数了两次，所以有24 ÷ 2 = 12条。")),
    polyhedron("06", "eulerCounts", 7, tr("볼록다면체에 꼭짓점이 10개, 모서리가 15개 있습니다. 면은 몇 개인가요?", "A convex polyhedron has 10 vertices and 15 edges. How many faces does it have?", "一个凸多面体有10个顶点、15条棱。它有多少个面？"), tr("오일러 공식에 넣으면 10 − 15 + F = 2입니다. 따라서 F = 7입니다.", "Euler’s formula gives 10 − 15 + F = 2. Thus F = 7.", "代入欧拉公式，10 − 15 + F = 2，得F = 7。")),
    polyhedron("07", "eulerCounts", 4, tr("정사각형에 그림과 같이 두 대각선을 그립니다. 정사각형 안쪽은 몇 개의 영역으로 나뉘나요?", "Draw both diagonals of the square as shown. How many regions are inside the square?", "如图，在正方形中画出两条对角线。正方形内部被分成多少个区域？"), tr("정사각형의 네 꼭짓점과 두 대각선의 교점을 합하면 V = 5입니다. 정사각형의 변 4개와 교점에서 나뉜 대각선 조각 4개를 합하면 E = 8입니다. F = 2 − 5 + 8 = 5에는 바깥쪽 영역도 포함되므로 안쪽은 4개입니다.", "There are four corners and one intersection, giving V = 5. The perimeter has four edges and the split diagonals add four, so E = 8. Euler’s formula gives F = 2 − 5 + 8 = 5 including the outside region. There are four inside regions.", "4个角和1个交点共给出V = 5。正方形的4条边与两条对角线分成的4条边共给出E = 8。由欧拉公式得F = 2 − 5 + 8 = 5，包含外部区域，所以内部有4个区域。")),
    polyhedron("08", "eulerCounts", 14, tr("어떤 볼록다면체에는 꼭짓점이 9개 있고 면은 모두 삼각형입니다. 면은 몇 개인가요?", "A convex polyhedron has 9 vertices and every face is a triangle. How many faces does it have?", "一个凸多面体有9个顶点，每个面都是三角形。它有多少个面？"), tr("각 삼각형은 모서리 3개에 닿고 각 모서리는 두 면에 닿으므로 3F = 2E입니다. 9 − 3F ÷ 2 + F = 2를 풀면 F = 14입니다.", "Each face has three edges and every edge is counted twice, so 3F = 2E. Solve 9 − 3F ÷ 2 + F = 2 to get F = 14.", "每个三角形有3条棱，每条棱属于2个面，所以3F = 2E。解9 − 3F ÷ 2 + F = 2得F = 14。"))
  ], [
    polyhedron("r01", "netsAndFaces", 94, tr("가로 3, 세로 4, 높이 5인 직육면체의 겉넓이를 구하세요.", "Find the surface area of a box with dimensions 3, 4 and 5.", "求长、宽、高为3、4、5的长方体的表面积。"), tr("마주 보는 두 면의 넓이가 같아요. 겉넓이는 2 × (3 × 4 + 4 × 5 + 3 × 5) = 94입니다.", "Opposite faces have equal areas. The surface area is 2 × (3 × 4 + 4 × 5 + 3 × 5) = 94.", "相对的面面积相等。表面积为2 × (3 × 4 + 4 × 5 + 3 × 5) = 94。"), true),
    polyhedron("r02", "netsAndFaces", 54, tr("모서리마다 작은 정육면체 5개가 놓인 큰 정육면체를 만듭니다. 여섯 겉면을 칠한 뒤 분리하면, 정확히 한 면만 칠해진 작은 정육면체는 몇 개인가요?", "A large cube has five small cubes along each edge. Paint all its outside faces, then separate the cubes. How many small cubes have exactly one painted face?", "一个大正方体由小正方体拼成，每条棱有5个。将六个外表面涂色后拆开。恰有一个面涂色的小正方体有多少个？"), tr("각 면에서 모서리에 놓인 작은 정육면체를 제외하면 한 줄에 5 − 2 = 3개씩, 3줄이 남습니다. 전체 여섯 면에서 6 × 3² = 54개입니다.", "On each face, remove the outer rows and columns that touch the edges. The middle has 3 × 3 cubes. Across the six faces there are 6 × 3² = 54 cubes.", "每个面去掉接触棱的外圈，留下3 × 3个小正方体。六个面共有6 × 3² = 54个。"), true),
    polyhedron("r03", "eulerCounts", 8, tr("어떤 볼록다면체에는 꼭짓점이 10개 있고 면은 모두 사각형입니다. 면의 개수를 구하세요.", "A convex polyhedron has 10 vertices and only quadrilateral faces. Find the number of faces.", "一个凸多面体有10个顶点，每个面都是四边形。求面的个数。"), tr("각 면의 모서리를 합하면 4F이고, 모서리마다 두 번씩 세므로 4F = 2E입니다. 따라서 10 − 2F + F = 2이고 면은 8개입니다.", "Counting face edges gives 4F = 2E, so E = 2F. Euler’s formula becomes 10 − 2F + F = 2, giving F = 8.", "把各面的边相加，每条棱被数两次，所以4F = 2E。代入10 − 2F + F = 2，得F = 8。"), true),
    polyhedron("r04", "eulerCounts", 11, tr("정오각형에 대각선을 모두 긋습니다. 내부 교점에서는 대각선이 두 개씩 만납니다. 정오각형 안쪽은 몇 영역으로 나뉘나요?", "Draw all diagonals of a regular pentagon. Exactly two diagonals meet at each interior intersection. How many regions are inside the pentagon?", "画出正五边形的所有对角线。每个内部交点恰有两条对角线相交。五边形内部有多少个区域？"), tr("대각선 5개는 각각 다른 대각선 2개와 안쪽에서 만납니다. 교점을 두 번씩 셌으므로 내부 교점은 5개입니다. V = 5 + 5 = 10이고, E = 5 + 5 × 3 = 20입니다. 바깥쪽을 빼면 안쪽 영역은 20 − 10 + 1 = 11개입니다.", "Each of the five diagonals crosses two others inside, so there are five intersections. Thus V = 5 + 5 = 10 and E = 5 + 5 × 3 = 20. The number of bounded regions is 20 − 10 + 1 = 11.", "5条对角线各与另两条在内部相交，每个交点被数两次，所以有5个交点。V = 5 + 5 = 10，E = 5 + 5 × 3 = 20。去掉外部区域，内部区域数为20 − 10 + 1 = 11。"), true)
  ], renderPolyhedronFigure);

  const move = (number, strand, answer, prompt, solution, recheck) =>
    exercise("figure-move-" + number, strand, answer, prompt, solution, recheck);

  function renderSymmetryGrid(item, locale) {
    if (item.id !== "figure-move-05") return "";
    const label = tr("위에서 첫째 줄의 왼쪽 첫째 칸과 둘째 줄의 왼쪽 둘째 칸이 칠해진 3행 5열 격자입니다.", "Three rows and five columns. The first cell of the top row and the second cell of the middle row are shaded.", "这是3行5列的方格。从左数，第一行第1格和第二行第2格已涂色。");
    return `<svg class="contest-symmetry-grid" viewBox="0 0 150 100" role="img" aria-label="${text(label, locale)}">
      <rect x="15" y="14" width="24" height="24" fill="#7ea78c"/><rect x="39" y="38" width="24" height="24" fill="#7ea78c"/>
      <path d="M15 14H135V86H15ZM39 14V86M63 14V86M87 14V86M111 14V86M15 38H135M15 62H135" fill="none" stroke="#1e4631" stroke-width="1.2"/>
    </svg>`;
  }

  const figureTransformations = workbook("contest-figure-transformations", {
    title: tr("평행이동·회전·대칭이동", "Translations, rotations and reflections", "平移、旋转与反射"),
    subtitle: tr("대응하는 점을 표시하고, 도형이 어떻게 옮겨지는지 한 단계씩 확인해요.", "Mark corresponding points and track each move in order.", "标出对应点，按次序跟踪图形的每次变换。"),
    scopeNotice: tr("좌표 변환, 여러 이동의 순서와 도형의 대칭을 연습합니다. 물음에서 요구하는 수만 쓰세요.", "Practise coordinate transformations, their order, and symmetry of figures. Enter only the requested number.", "练习坐标变换、变换次序和图形的对称。只填写所求的数。"),
    conceptPages: [
      { title: tr("이동을 한 단계씩 나타내기", "Track one move at a time", "逐步记录每次变换"),
        body: tr("평행이동은 모든 점에 같은 이동량을 더해요. 직선에 대칭인 두 점은 그 직선에서 수직으로 같은 거리에 있어요. 회전할 때는 각 점과 회전 중심 사이의 거리가 그대로입니다. 원래 위치를 찾으려면 마지막 이동부터 거꾸로 적용해요.", "A translation adds the same displacement to every point. A point and its reflection are at equal perpendicular distances from the mirror line. A rotation preserves each point’s distance to its centre. To recover the start, undo the last move first.", "平移给每个点加上相同的位移。一个点和它的反射像到对称轴的垂直距离相同。旋转保持各点到旋转中心的距离。要找回原位置，先撤销最后一步变换。"),
        example: tr("점 (5, 2)를 (2, 1)을 중심으로 90° 반시계 방향으로 회전해요. 중심에서 점까지의 이동량 (3, 1)을 (−1, 3)으로 돌린 뒤 중심 좌표를 더하면 (1, 4)입니다.", "Rotate (5, 2) 90° anticlockwise about (2, 1). The displacement (3, 1) from the centre turns into (−1, 3). Add the centre to get (1, 4).", "把(5, 2)绕(2, 1)逆时针旋转90°。相对旋转中心的位移(3, 1)变为(−1, 3)。加上中心坐标，得到(1, 4)。") },
      { title: tr("옮긴 도형이 원래 도형과 겹치는지 확인하기", "Check which moves preserve the figure", "检查变换后的图形是否与原图重合"),
        body: tr("대칭이 되는지 확인하려면 도형의 테두리와 안쪽 표시를 모두 비교해요. 격자에서 가로축·세로축 대칭을 모두 만들려면 한 칸을 각 축에 따로 대칭이동한 칸과 두 축에 차례로 대칭이동한 칸을 확인해요. 축 위에 있는 칸은 같은 자리에 남을 수 있습니다.", "Check the outline and every mark inside it. For both horizontal and vertical grid symmetry, find the images after each reflection and after both. A cell lying on an axis may stay in place.", "检查图形的外框和内部记号。要让方格同时关于横轴和纵轴对称，找出每格分别反射一次和依次反射两次的位置。在对称轴上的格子可能留在原处。"),
        example: tr("가운데 가로축과 세로축을 가진 5행 5열 격자에서 맨 위 왼쪽 칸의 대응 칸은 나머지 세 모서리 칸입니다. 가운데 칸은 두 축 위에 있으므로 추가로 칠할 칸이 없어요.", "In a 5-by-5 grid, the top-left cell matches the other three corner cells. The centre lies on both axes, so it adds no new cells.", "在5×5的方格中，左上角的一格对应其余三个角格。中心格位于两条对称轴上，因此无需另涂格子。") }
    ],
    teacherObservation: tr("좌표를 계산하기 전에 대칭축 또는 회전 중심을 표시하게 하세요. 여러 이동을 거꾸로 적용할 때는 각 단계의 순서를 확인하세요.", "Have students mark the axis or centre before calculating coordinates. Ask them to name the order in which they undo the moves.", "让学生先标出对称轴或旋转中心，再计算坐标。请他们说出撤销各步变换的次序。"),
    reflection: tr("이동의 순서를 바꾸면", "Change the order of the moves", "交换变换的次序"),
    reflectionPrompt: tr("점 (1, 2)를 오른쪽으로 3만큼 평행이동한 뒤 y축에 대칭이동한 결과를 구하세요. 두 이동의 순서를 바꿔 결과를 비교하세요.", "Translate (1, 2) three units to the right, then reflect it in the y-axis. Reverse the order and compare the two results.", "把(1, 2)向右平移3个单位，再关于y轴反射。交换两步的次序，比较所得结果。")
  }, {
    coordinateMoves: tr("좌표와 이동의 순서", "Coordinates and order of moves", "坐标与变换次序"),
    figureSymmetry: tr("도형의 대칭과 반복", "Symmetry and repetition", "图形的对称与重复")
  }, [
    move("01", "coordinateMoves", 7, tr("점 (−3, 2)를 직선 x = 2에 대하여 대칭이동합니다. 옮긴 점의 x좌표를 구하세요.", "Reflect (−3, 2) in the line x = 2. Find the x-coordinate of the image.", "把点(−3, 2)关于直线x = 2反射。求像的x坐标。"), tr("원래 점은 직선보다 왼쪽으로 5만큼 떨어져 있습니다. 옮긴 점은 오른쪽으로 같은 거리만큼 떨어져 있으므로 x좌표는 2 + 5 = 7입니다.", "The point is five units to the left of the line. Its image is five units to the right, so x = 2 + 5 = 7.", "原来的点位于直线左边5个单位，像在右边5个单位，所以x = 2 + 5 = 7。")),
    move("02", "coordinateMoves", 2, tr("점 (5, 1)을 (2, −1)을 중심으로 90° 반시계 방향으로 회전합니다. 옮긴 점의 두 좌표의 합을 구하세요.", "Rotate (5, 1) 90° anticlockwise about (2, −1). Find the sum of the image coordinates.", "把(5, 1)绕(2, −1)逆时针旋转90°。求像的两个坐标之和。"), tr("중심에서 점까지의 이동량 (3, 2)를 (−2, 3)으로 돌립니다. 중심을 더하면 (0, 2)이므로 좌표의 합은 2입니다.", "Rotate the displacement (3, 2) to (−2, 3). Adding the centre gives (0, 2), so the sum is 2.", "把相对中心的位移(3, 2)旋转为(−2, 3)。加上中心坐标得(0, 2)，所以坐标之和为2。")),
    move("03", "coordinateMoves", -4, tr("점을 오른쪽으로 4, 아래로 2만큼 평행이동한 뒤 직선 y = −x에 대하여 대칭이동했더니 (5, −3)이 되었습니다. 처음 점의 두 좌표의 합을 구하세요.", "Translate a point four units right and two units down, then reflect it in y = −x to reach (5, −3). Find the sum of the original coordinates.", "将一个点向右平移4个单位、向下平移2个单位，再关于y = −x反射，得到(5, −3)。求原来两个坐标之和。"), tr("대칭이동을 되돌리면 (5, −3)이 (3, −5)로 바뀝니다. 여기서 왼쪽으로 4, 위로 2만큼 이동하면 (−1, −3)이므로 합은 −4입니다.", "Undo the reflection to get (3, −5). Then move four units left and two up to (−1, −3). The sum is −4.", "先撤销反射，得到(3, −5)。再向左平移4个单位、向上平移2个单位，得到(−1, −3)，坐标和是−4。")),
    move("04", "coordinateMoves", 10, tr("한 점을 직선 x = −2, x = 3에 차례로 대칭이동합니다. 최종 x좌표에서 처음 x좌표를 뺀 값을 구하세요.", "Reflect a point first in x = −2 and then in x = 3. Subtract the original x-coordinate from the final one.", "将一个点先关于x = −2反射，再关于x = 3反射。求最终x坐标减去原x坐标的值。"), tr("처음 x좌표를 x라고 하면 첫 단계는 −4 − x입니다. 다음 단계는 6 − (−4 − x) = x + 10입니다. 처음보다 10 커집니다.", "Starting with x, the first image has coordinate −4 − x. The second is 6 − (−4 − x) = x + 10. The increase is 10.", "原x坐标为x，第一次反射后为−4 − x，第二次为6 − (−4 − x) = x + 10，所以增加10。")),
    move("05", "figureSymmetry", 4, tr("가운데 가로선과 세로선이 모두 대칭축이 되도록 칸을 더 칠합니다. 최소 몇 칸을 더 칠해야 하나요?", "Shade more cells so that both centre lines are symmetry axes. What is the least number of extra cells to shade?", "再涂一些格子，使中间的横线和竖线都是对称轴。最少还要涂几格？"), tr("맨 위 왼쪽 칸은 나머지 세 모서리 칸과 대응합니다. 가운데 줄의 칸은 가로축 위에 있고 세로축으로 대칭인 칸만 하나 더 필요합니다. 합은 3 + 1 = 4입니다.", "The top-left cell needs the other three corners. The cell in the middle row lies on the horizontal axis and needs one more cell across the vertical axis. That gives 3 + 1 = 4.", "左上角格需要补涂其他三个角格。中间一行的已涂格在横轴上，只需补涂其竖轴对称格。共需3 + 1 = 4格。")),
    move("06", "figureSymmetry", 4, tr("직사각형 종이를 가로와 세로의 가운데 선을 따라 한 번씩 접습니다. 접은 종이의 안쪽에 구멍 하나를 뚫으면, 완전히 펼쳤을 때 구멍은 몇 개인가요?", "Fold a rectangle once along each centre line. Punch one hole strictly inside the folded piece. How many holes are visible after unfolding?", "沿长方形的横向和纵向中线各折一次，在折好的纸内部打一个孔。完全展开后有几个孔？"), tr("첫 번째로 펼치면 구멍과 그 대칭인 구멍 두 개가 됩니다. 나머지 접힌 선에서도 두 구멍이 한 번씩 대칭이동하므로 모두 4개입니다.", "The first unfolding gives the original hole and its mirror image. The second reflects both holes, giving four altogether.", "第一次展开得到原孔和它的对称孔。第二次展开时两个孔各自再得到一个对称孔，所以共有4个。")),
    move("07", "figureSymmetry", 120, tr("표시가 없는 정삼각형을 중심에서 회전해 처음 도형에 포갭니다. 0°보다 큰 가장 작은 회전각은 몇 도인가요?", "Rotate an unmarked equilateral triangle about its centre so it matches its original position. Find the smallest positive angle in degrees.", "将没有记号的等边三角形绕中心旋转，使它与原图重合。最小的正旋转角是多少度？"), tr("가장 가까운 다른 꼭짓점까지 회전하면 처음으로 포개집니다. 꼭짓점 세 개가 한 바퀴를 같은 간격으로 나누므로 360° ÷ 3 = 120°입니다.", "The first match sends a vertex to its neighbouring vertex. The three vertices divide the full turn equally, so the angle is 360° ÷ 3 = 120°.", "最先重合时，每个顶点移到相邻顶点。三个顶点把一整圈平均分，因此旋转角为360° ÷ 3 = 120°。")),
    move("08", "figureSymmetry", -7, tr("x축에 대칭이동한 뒤 원점 중심으로 90° 반시계 방향으로 회전하는 두 이동을 한 번의 동작으로 정합니다. 점 (2, −7)에 49번 동작을 적용한 뒤 x좌표를 구하세요.", "One operation reflects a point in the x-axis and then rotates it 90° anticlockwise about the origin. After 49 operations on (2, −7), find the x-coordinate.", "把关于x轴反射再绕原点逆时针旋转90°看作一次操作。对(2, −7)操作49次后，求x坐标。"), tr("한 번 적용하면 (x, y) → (x, −y) → (y, x)입니다. 두 번이면 처음으로 돌아옵니다. 49번은 한 번 적용한 것과 같으므로 x좌표는 −7입니다.", "One operation takes (x, y) to (x, −y), then to (y, x). Two operations restore the start. The odd count 49 gives the same result as one operation, so x = −7.", "一次操作使(x, y)变为(x, −y)，再变为(y, x)。两次回到原位。49是奇数，结果相当于一次，所以x = −7。"))
  ], [
    move("r01", "coordinateMoves", -3, tr("점 (0, 5)를 (3, 1)을 중심으로 180° 회전합니다. 옮긴 점의 y좌표를 구하세요.", "Rotate (0, 5) 180° about (3, 1). Find the y-coordinate of the image.", "把(0, 5)绕(3, 1)旋转180°。求像的y坐标。"), tr("원래 점은 중심보다 4만큼 위에 있습니다. 옮긴 점은 중심에서 4만큼 아래이므로 y좌표는 1 − 4 = −3입니다.", "The original point is four units above the centre. Its image is four below, so y = 1 − 4 = −3.", "原来的点在中心上方4个单位，像在下方4个单位。所以y = 1 − 4 = −3。"), true),
    move("r02", "coordinateMoves", -5, tr("점 (8, −3)을 x축, y축에 차례로 대칭이동합니다. 마지막 점의 두 좌표의 합을 구하세요.", "Reflect (8, −3) first in the x-axis and then in the y-axis. Find the sum of the final coordinates.", "把(8, −3)先关于x轴反射，再关于y轴反射。求最后两个坐标之和。"), tr("x축으로 대칭이동하면 (8, 3), y축으로 대칭이동하면 (−8, 3)입니다. 좌표의 합은 −5입니다.", "The first image is (8, 3), and the second is (−8, 3). The sum is −5.", "第一次反射得到(8, 3)，第二次得到(−8, 3)。坐标之和为−5。"), true),
    move("r03", "figureSymmetry", 2, tr("5행 7열 격자에서 맨 위 줄의 가운데 칸과 가운데 줄의 왼쪽 둘째 칸을 칠했습니다. 가운데 가로축·세로축에 모두 대칭이 되려면 최소 몇 칸을 더 칠해야 하나요?", "In a grid with five rows and seven columns, shade the middle cell in the top row and the second cell from the left in the middle row. How many extra cells are needed for both axes of symmetry?", "在5行7列的方格中涂上第一行的中间格和中间一行左起第2格。要同时关于两条中线对称，最少还需涂几格？"), tr("맨 위의 칸은 맨 아래 줄의 가운데 칸과 대응합니다. 가운데 줄의 왼쪽 둘째 칸은 오른쪽 둘째 칸과 대응합니다. 두 칸을 더 칠하면 됩니다.", "The top cell matches the middle cell in the bottom row. The other matches the second cell from the right in the middle row. Add two cells.", "第一行中间格对应最后一行中间格，另一格对应中间一行右起第2格。因此再涂两格。"), true),
    move("r04", "figureSymmetry", 120, tr("정육각형의 꼭짓점에 빨강과 초록 표시를 번갈아 합니다. 중심에서 회전할 때 색까지 처음과 일치하는 가장 작은 양의 회전각을 도 단위로 구하세요.", "Mark the vertices of a regular hexagon alternately red and green. Find the smallest positive rotation, in degrees, that preserves the colours.", "将正六边形的顶点交替标成红色和绿色。求使各位置的颜色都不变的最小正旋转角，单位为度。"), tr("꼭짓점 하나를 건너가는 60° 회전은 색을 바꿉니다. 두 꼭짓점만큼 돌아가야 같은 색에 도달하므로 120°입니다.", "A turn of 60° moves each vertex to the next, which has a different colour. Moving two places gives the first match, at 120°.", "旋转60°会移到颜色不同的相邻顶点。移动两个顶点的位置才首次重合，所以为120°。"), true)
  ], renderSymmetryGrid);

  const triangleAngle = (number, strand, answer, prompt, solution, recheck) =>
    exercise("triangle-angle-" + number, strand, answer, prompt, solution, recheck);

  function renderTriangleVertexAngle(item, locale) {
    if (item.id !== "triangle-angle-05") return "";
    const label = tr("꼭짓점 A가 위에 있고 B와 C가 아래에 있습니다. 두 변 AB와 AC의 길이가 같고 각 A는 40도입니다.", "Triangle ABC has A at the top. Sides AB and AC have equal lengths, and angle A is 40 degrees.", "三角形ABC的顶点A在上方，AB与AC等长，∠A为40度。");
    return `<svg class="contest-triangle-angles" viewBox="0 0 148 130" role="img" aria-label="${text(label, locale)}">
      <path d="M74 16L42.339 103H105.661Z" fill="#e9f0e7" stroke="#1e4631" stroke-width="1.3"/>
      <path d="M54.4 57.9l7.5 2.7m23.7 0 7.5-2.7" fill="none" stroke="#1e4631" stroke-width="1.25"/>
      <path d="M67.2 34.8A20 20 0 0 0 80.8 34.8" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"74_16_250_290","vx":74,"vy":16,"from":250,"to":290}'/><text x="74" y="50.9" text-anchor="middle" font-size="10" font-weight="400" fill="#222" stroke="none" data-angle-label="74_16_250_290">40°</text>
      <g fill="#222" stroke="none" font-size="12" font-weight="400" text-anchor="middle">
        <text x="74" y="12">A</text><text x="39" y="118">B</text><text x="109" y="118">C</text>
      </g>
    </svg>`;
  }

  const triangleAngles = workbook("contest-triangle-angles", {
    title: tr("삼각형의 내각·외각과 이등변삼각형", "Triangle angles and isosceles triangles", "三角形的内角、外角与等腰三角形"),
    subtitle: tr("어떤 각을 더할지 표시하고, 길이가 같은 두 변에서 같은 각을 찾아요.", "Mark the angles that add together, and find equal angles from equal sides.", "标出要相加的角，并由等长的边找出相等的角。"),
    scopeNotice: tr("각의 크기를 도 단위로 구합니다. 답에는 숫자만 쓰세요.", "Find each angle in degrees. Enter the number only.", "以度为单位求角的大小。回答时只填数字。"),
    conceptPages: [
      { title: tr("어떤 각의 합을 쓸지 정하기", "Choose the angle sum that fits", "选择适用的角度和"),
        body: tr("삼각형의 세 내각의 합은 180°예요. 한 변을 연장하여 만든 외각과 이웃한 내각의 합도 180°여서, 그 외각의 크기는 나머지 두 내각의 합과 같아요. 한 점 둘레를 빈틈없이 채운 각은 합이 360°입니다.", "A triangle’s interior angles sum to 180°. When a side is extended, the exterior angle and its adjacent interior angle also sum to 180°. So that exterior angle equals the sum of the other two interior angles. Angles around a point sum to 360°.", "三角形的三个内角和为180°。延长一边所得的外角与相邻内角的和也是180°，所以这个外角等于另外两个内角之和。围绕一点的角度和为360°。"),
        example: tr("외각이 124°이고 그 외각과 이웃하지 않은 내각 하나가 57°라면, 다른 내각은 124° − 57° = 67°입니다.", "If an exterior angle is 124° and one non-adjacent interior angle is 57°, the other is 124° − 57° = 67°.", "如果一个外角是124°，与它不相邻的一个内角为57°，另一个就是124° − 57° = 67°。") },
      { title: tr("같은 길이의 변과 그 맞은편 각 찾기", "Match equal sides with equal opposite angles", "找出等边所对的等角"),
        body: tr("이등변삼각형에서 길이가 같은 두 변의 맞은편에 놓인 각의 크기는 같아요. 꼭지각을 알면 180°에서 꼭지각을 빼고 2로 나눠 밑각을 구합니다. 세 변이 모두 같은 정삼각형은 세 내각이 각각 60°입니다.", "In an isosceles triangle, the angles opposite the equal sides are equal. Subtract the vertex angle from 180° and halve the remainder to find each base angle. In an equilateral triangle all three angles are 60°.", "等腰三角形的两条等长边所对的角相等。用180°减去顶角，再将余下的角度除以2，就得到每个底角。等边三角形的三个内角各为60°。"),
        example: tr("회전 중심에서 원래 점과 옮긴 점까지의 거리가 같아요. 두 선분이 50°를 이루면 이등변삼각형의 두 밑각은 각각 (180° − 50°) ÷ 2 = 65°입니다.", "A point and its rotated image are equally far from the rotation centre. If those two segments make 50°, each base angle of the isosceles triangle is (180° − 50°) ÷ 2 = 65°.", "一个点和它的旋转像到旋转中心的距离相同。若这两条线段夹角为50°，等腰三角形的每个底角是(180° − 50°) ÷ 2 = 65°。") }
    ],
    teacherObservation: tr("각의 이름을 세 글자로 읽게 하세요. 합이 180°인 이유가 삼각형의 내각인지, 직선 위의 이웃한 각인지 확인하세요.", "Have learners name angles with three letters. Ask why the angles total 180° in each step.", "让学生用三个字母读出角名，并说明每一步中角度和为180°的依据。"),
    reflection: tr("각의 위치를 바꾸면", "Change the position of the given angle", "改变已知角的位置"),
    reflectionPrompt: tr("이등변삼각형의 꼭지각이 48°일 때와 밑각 하나가 48°일 때를 그려 나머지 각을 비교하세요.", "Sketch an isosceles triangle with vertex angle 48°, and another with a base angle of 48°. Compare the remaining angles.", "分别画出顶角为48°与一个底角为48°的等腰三角形，比较其余各角。")
  }, {
    interiorExteriorAngles: tr("내각·외각과 각의 합", "Interior and exterior angle sums", "内角和外角的度数"),
    equalSideAngles: tr("이등변삼각형과 정삼각형", "Isosceles and equilateral triangles", "等腰与等边三角形")
  }, [
    triangleAngle("01", "interiorExteriorAngles", 59, tr("삼각형의 두 내각이 48°와 73°입니다. 나머지 내각은 몇 도인가요?", "Two interior angles of a triangle are 48° and 73°. Find the third angle in degrees.", "三角形的两个内角是48°和73°。求第三个内角的度数。"), tr("세 내각의 합은 180°이므로 180° − 48° − 73° = 59°입니다.", "Subtract the given angles from 180° to get 59°.", "内角和为180°，所以180° − 48° − 73° = 59°。")),
    triangleAngle("02", "interiorExteriorAngles", 83, tr("삼각형의 한 외각이 134°입니다. 이 외각과 이웃하지 않은 두 내각 중 하나는 51°입니다. 다른 하나는 몇 도인가요?", "A triangle has an exterior angle of 134°. One of the two non-adjacent interior angles is 51°. Find the other angle in degrees.", "三角形的一个外角为134°。与此不相邻的两个内角中有一个为51°。求另一个角的度数。"), tr("외각은 이웃하지 않은 두 내각의 합입니다. 134° − 51° = 83°입니다.", "The exterior angle equals the sum of the two non-adjacent interior angles. Subtract 51° from 134° to get 83°.", "外角等于两个不相邻内角之和，所以134° − 51° = 83°。")),
    triangleAngle("03", "interiorExteriorAngles", 60, tr("한 점에서 뻗은 세 반직선이 점 둘레를 세 각으로 나눕니다. 각의 크기가 (x + 10)°, (2x)°, (3x − 10)°일 때 x를 구하세요.", "Three rays from a point form three angles around it, measuring (x + 10)°, (2x)° and (3x − 10)°. Find x.", "从一点出发的三条射线把点周围分为三个角，分别为(x + 10)°、(2x)°和(3x − 10)°。求x。"), tr("한 점 둘레의 각을 합하면 360°입니다. 세 식을 더하면 6x = 360이므로 x = 60입니다.", "Angles around a point total 360°. Adding the three expressions gives 6x = 360, so x = 60.", "围绕一点的角度和为360°。三式相加得6x = 360，所以x = 60。")),
    triangleAngle("04", "interiorExteriorAngles", 73, tr("삼각형 ABC에서 ∠A = 58°, ∠C = 44°입니다. ∠A의 이등분선이 변 BC와 만나는 점을 D라 할 때 ∠ADB는 몇 도인가요?", "In triangle ABC, ∠A = 58° and ∠C = 44°. The bisector of ∠A meets BC at D. Find ∠ADB in degrees.", "在三角形ABC中，∠A = 58°，∠C = 44°。∠A的角平分线交BC于D。求∠ADB的度数。"), tr("∠B = 180° − 58° − 44° = 78°이고 ∠BAD = 29°입니다. 삼각형 ABD에서 ∠ADB = 180° − 78° − 29° = 73°입니다.", "First, ∠B = 78° and ∠BAD = 29°. In triangle ABD, ∠ADB = 180° − 78° − 29° = 73°.", "∠B = 180° − 58° − 44° = 78°，而∠BAD = 29°。在三角形ABD中，∠ADB = 180° − 78° − 29° = 73°。")),
    triangleAngle("05", "equalSideAngles", 70, tr("그림에서 AB = AC이고 ∠BAC = 40°입니다. ∠ABC는 몇 도인가요?", "In the diagram, AB = AC and ∠BAC = 40°. Find ∠ABC in degrees.", "图中AB = AC，∠BAC = 40°。求∠ABC的度数。"), tr("같은 길이의 두 변 AB와 AC의 맞은편 각이 같아요. ∠ABC와 ∠ACB를 더하면 180° − 40° = 140°이므로 각각 70°입니다.", "Angles ABC and ACB are opposite equal sides, so they are equal. Their sum is 180° − 40° = 140°, giving 70° each.", "∠ABC和∠ACB是等长边所对的角，所以相等。它们的和为180° − 40° = 140°，各为70°。")),
    triangleAngle("06", "equalSideAngles", 76, tr("이등변삼각형의 밑각과 이웃한 외각이 128°입니다. 꼭지각은 몇 도인가요?", "An exterior angle adjacent to the base angle of an isosceles triangle is 128°. Find the vertex angle in degrees.", "等腰三角形中，与一个底角相邻的外角是128°。求顶角的度数。"), tr("밑각은 180° − 128° = 52°이고 두 밑각이 같아요. 꼭지각은 180° − 52° − 52° = 76°입니다.", "Each base angle is 180° − 128° = 52°. The vertex angle is 180° − 52° − 52° = 76°.", "每个底角是180° − 128° = 52°，所以顶角是180° − 52° − 52° = 76°。")),
    triangleAngle("07", "equalSideAngles", 22, tr("정삼각형 ABC에서 반직선 AD가 ∠BAC 안에 있고 ∠BAD = 38°입니다. ∠DAC는 몇 도인가요?", "In equilateral triangle ABC, ray AD lies inside ∠BAC and ∠BAD = 38°. Find ∠DAC in degrees.", "在等边三角形ABC中，射线AD位于∠BAC内，且∠BAD = 38°。求∠DAC的度数。"), tr("정삼각형이므로 ∠BAC = 60°입니다. 따라서 ∠DAC = 60° − 38° = 22°입니다.", "An equilateral triangle has ∠BAC = 60°. Therefore ∠DAC = 60° − 38° = 22°.", "等边三角形的∠BAC = 60°，所以∠DAC = 60° − 38° = 22°。")),
    triangleAngle("08", "equalSideAngles", 44, tr("점 P를 중심 O에서 32° 회전하여 Q를 얻습니다. 반직선 PR이 ∠OPQ 안에 있고 ∠OPR = 30°입니다. ∠RPQ는 몇 도인가요?", "Rotate P through 32° about O to obtain Q. Ray PR lies inside ∠OPQ with ∠OPR = 30°. Find ∠RPQ in degrees.", "将点P绕O旋转32°得到Q。射线PR在∠OPQ内部，且∠OPR = 30°。求∠RPQ的度数。"), tr("OP = OQ이고 ∠POQ = 32°이므로 ∠OPQ = (180° − 32°) ÷ 2 = 74°입니다. 30°를 빼면 ∠RPQ = 44°입니다.", "Since OP = OQ and ∠POQ = 32°, ∠OPQ = (180° − 32°) ÷ 2 = 74°. Subtract 30° to get ∠RPQ = 44°.", "因为OP = OQ且∠POQ = 32°，所以∠OPQ = (180° − 32°) ÷ 2 = 74°。再减30°得到∠RPQ = 44°。"))
  ], [
    triangleAngle("r01", "interiorExteriorAngles", 68, tr("삼각형의 두 내각이 49°와 63°일 때 나머지 내각은 몇 도인가요?", "A triangle has angles of 49° and 63°. Find the third angle in degrees.", "三角形的两个内角为49°和63°。求第三个内角的度数。"), tr("180° − 49° − 63° = 68°입니다.", "The missing angle is 180° − 49° − 63° = 68°.", "所求的角为180° − 49° − 63° = 68°。"), true),
    triangleAngle("r02", "interiorExteriorAngles", 122, tr("삼각형에서 한 외각과 이웃하지 않은 내각의 크기가 55°와 67°입니다. 외각은 몇 도인가요?", "The two interior angles non-adjacent to an exterior angle are 55° and 67°. Find the exterior angle in degrees.", "与三角形的一个外角不相邻的两个内角为55°和67°。求此外角的度数。"), tr("외각은 두 내각의 합인 55° + 67° = 122°입니다.", "The exterior angle is 55° + 67° = 122°.", "外角等于55° + 67° = 122°。"), true),
    triangleAngle("r03", "equalSideAngles", 34, tr("이등변삼각형의 한 밑각이 73°이면 꼭지각은 몇 도인가요?", "One base angle of an isosceles triangle is 73°. Find the vertex angle in degrees.", "等腰三角形的一个底角是73°。求顶角的度数。"), tr("밑각이 두 개이므로 꼭지각은 180° − 2 × 73° = 34°입니다.", "Both base angles equal 73°, so the vertex angle is 180° − 2 × 73° = 34°.", "两个底角都是73°，所以顶角是180° − 2 × 73° = 34°。"), true),
    triangleAngle("r04", "equalSideAngles", 58, tr("이등변삼각형의 밑각 하나와 이웃한 외각이 119°입니다. 꼭지각은 몇 도인가요?", "An exterior angle next to a base angle of an isosceles triangle is 119°. Find the vertex angle in degrees.", "等腰三角形的一个底角所邻的外角是119°。求顶角的度数。"), tr("밑각 하나는 180° − 119° = 61°입니다. 꼭지각은 180° − 2 × 61° = 58°입니다.", "Each base angle is 180° − 119° = 61°. The vertex angle is 180° − 2 × 61° = 58°.", "每个底角是180° − 119° = 61°，所以顶角是180° − 2 × 61° = 58°。"), true)
  ], renderTriangleVertexAngle);

  const paired = (number, strand, answer, prompt, solution, recheck) =>
    exercise("pairing-" + number, strand, answer, prompt, solution, recheck);

  const pairingWorkbook = workbook("contest-pairing", {
    title: tr("짝을 지어 계산하고 경우 세기", "Pairing terms and counting choices", "配对计算与数选法"),
    subtitle: tr("같은 합이 나오는 짝을 찾고, 선택할 수 있는 개수의 한계를 설명해요.", "Find pairs with the same sum and explain how pairing limits the number of choices.", "找出和相同的数对，并说明配对怎样限制可选数量。"),
    scopeNotice: tr("합을 계산하거나, 주어진 조건에서 가능한 최대·최소 개수를 구합니다. 답은 정수로 쓰세요.", "Find sums or the greatest or least count allowed by the conditions. Give integer answers.", "求和，或求条件允许的最大、最小个数。用整数作答。"),
    conceptPages: [
      { title: tr("계산할 항을 겹치지 않게 묶기", "Group terms without overlap", "把各项分成互不重叠的组"),
        body: tr("일정한 간격으로 늘어나는 수는 처음과 끝, 두 번째와 끝에서 두 번째를 묶으면 쌍의 합이 같아요. 항의 개수가 홀수이면 가운데 수가 하나 남습니다. 부호가 섞이면 같은 값이 반대 부호로 나오는지, 일정한 항마다 부호가 반복되는지 살펴봐요.", "For equally spaced numbers, pair the first with the last and the second with the second last. Each pair has the same sum. An odd number of terms leaves a middle term. For signed terms, check for equal magnitudes with opposite signs or for repeating groups of signs.", "等差排列时，把首项与末项、第二项与倒数第二项配对，每对的和都相同。项数为奇数时，中间会剩下一项。有正负号时，检查是否有数值相同但符号相反的项，或符号是否分组重复。"),
        example: tr("1부터 18까지는 합이 19인 아홉 쌍이므로 합이 171입니다. 1부터 19까지는 합이 20인 아홉 쌍과 가운데 수 10이므로 합이 190입니다.", "The sum from 1 to 18 is nine pairs of 19, giving 171. From 1 to 19 there are nine pairs of 20 and a middle term of 10, giving 190.", "1至18可组成9对，每对和为19，所以总和为171。1至19组成9对，每对和为20，再加中间的10，总和为190。") },
      { title: tr("함께 고를 수 없는 두 수 찾기", "Pair numbers that cannot both be chosen", "配对不能同时选取的数"),
        body: tr("조건을 어기는 두 수를 한 쌍으로 묶으세요. 서로 겹치지 않는 쌍에서 하나씩만 고를 수 있다면 쌍의 개수가 상한입니다. 상한까지 고르는 실제 예를 만들어 확인하세요. 세 수가 앞뒤로 이어지는 경우에는 가운데 하나를 고르는 경우와 양 끝을 고르는 경우를 비교합니다.", "Pair numbers that would break the condition together. If the pairs are disjoint and each contributes at most one number, the number of pairs is an upper bound. Exhibit a choice that reaches it. In a chain of three where neighbours conflict, compare picking the middle with picking both ends.", "把同时选取就会违反条件的两个数配成一对。如果各对互不重叠，且每对最多选一个，配对数就是上界。再给出达到这个上界的选法。三个数连成一列且相邻两数不能同选时，比较选中间一个与选两端的情形。"),
        example: tr("1부터 16까지 두 수의 합이 17이면 함께 고를 수 없다고 해요. (1, 16)부터 (8, 9)까지 여덟 쌍이므로 최대 여덟 개입니다. 실제로 1부터 8까지를 고르면 조건을 지킬 수 있어요.", "From 1 to 16, suppose two numbers summing to 17 cannot both be chosen. The eight pairs from (1, 16) through (8, 9) allow at most eight choices. Taking 1 to 8 reaches that limit.", "从1至16选数，和为17的两个数不能同选。从(1, 16)到(8, 9)共有8对，所以最多选8个。选1至8就能达到上界。") }
    ],
    teacherObservation: tr("짝을 두 번 세거나 가운데 항을 빠뜨리지 않는지 확인하세요. 상한을 구한 뒤 실제로 가능한 선택을 설명하게 하세요.", "Check that learners count each pair once and keep any middle term. After finding a bound, ask for a choice that reaches it.", "检查学生是否把每一对只数一次，并保留中间项。求出上界后，请学生给出达到它的选法。"),
    reflection: tr("한 쌍의 합이 유지되는 이유", "Why each pair keeps the same sum", "每对的和为何不变"),
    reflectionPrompt: tr("2, 5, 8, …, 26을 양 끝에서부터 짝지어 합을 구하세요. 가운데 항을 어떻게 처리했는지 설명하세요.", "Pair the numbers 2, 5, 8, …, 26 from the ends and find the sum. Explain how you handled the middle term.", "把2、5、8、…、26从两端开始配对求和。说明怎样处理中间项。")
  }, {
    groupedSums: tr("항을 묶어 합 구하기", "Group terms to find sums", "分组求和"),
    limitedChoices: tr("함께 고를 수 있는 개수", "How many can be chosen together", "可同时选取的个数")
  }, [
    paired("01", "groupedSums", 595, tr("1부터 34까지 모든 자연수의 합을 구하세요.", "Find the sum of the whole numbers from 1 to 34.", "求1至34的所有自然数之和。"), tr("1과 34, 2와 33처럼 묶으면 각 쌍의 합은 35입니다. 17쌍이므로 35 × 17 = 595입니다.", "Pair 1 with 34, 2 with 33, and so on. Each of the 17 pairs sums to 35, giving 595.", "依次把1与34、2与33配对。17对的和各为35，总和为595。")),
    paired("02", "groupedSums", 84, tr("1 + 2 − 3 + 4 + 5 − 6 + … + 22 + 23 − 24를 계산하세요.", "Evaluate 1 + 2 − 3 + 4 + 5 − 6 + … + 22 + 23 − 24.", "计算1 + 2 − 3 + 4 + 5 − 6 + … + 22 + 23 − 24。"), tr("세 항씩 묶으면 각 묶음의 합은 0, 3, 6, …, 21입니다. 3 × (0 + 1 + … + 7) = 84입니다.", "Group three terms at a time. The group sums are 0, 3, 6, …, 21, giving 3 × (0 + 1 + … + 7) = 84.", "每三个项分一组，各组和为0、3、6、…、21。总和是3 × (0 + 1 + … + 7) = 84。")),
    paired("03", "groupedSums", 0, tr("g(x) = x(1 − x)일 때, g(1/11) − g(2/11) + g(3/11) − … + g(9/11) − g(10/11)을 계산하세요.", "Let g(x) = x(1 − x). Evaluate g(1/11) − g(2/11) + g(3/11) − … + g(9/11) − g(10/11).", "设g(x) = x(1 − x)。计算g(1/11) − g(2/11) + g(3/11) − … + g(9/11) − g(10/11)。"), tr("g(x) = g(1 − x)이므로 첫 항의 함수값과 마지막 항의 함수값이 같고 부호는 반대입니다. 두 번째와 끝에서 두 번째도 같은 방식으로 짝을 지으면 모든 쌍의 합이 0입니다.", "Because g(x) = g(1 − x), the first and last function values match and their signs are opposite. Pairing inwards from the ends makes every pair sum to zero.", "因为g(x) = g(1 − x)，首尾两项的函数值相同，符号相反。从两端依次配对，每对的和都是0。")),
    paired("04", "groupedSums", 306, tr("1부터 36까지 나열하고 4의 배수에만 음의 부호를 붙입니다. 그 결과를 모두 더한 값을 구하세요.", "List the numbers from 1 to 36 and give only the multiples of 4 negative signs. Find the sum.", "列出1至36，只给4的倍数加上负号。求所有项的和。"), tr("부호를 바꾸기 전 합은 666입니다. 4의 배수들의 합은 4 × (1 + … + 9) = 180입니다. +180을 −180으로 바꾸려면 360을 빼야 하므로 306입니다.", "The positive sum is 666. The multiples of 4 total 4 × (1 + … + 9) = 180. To change +180 to −180, subtract 360, giving 306.", "全取正时的总和是666。4的倍数之和是4 × (1 + … + 9) = 180。将+180改为−180需减360，得到306。")),
    paired("05", "limitedChoices", 12, tr("1부터 24까지 수를 고릅니다. 고른 서로 다른 두 수의 합이 25가 되지 않도록 할 때 최대 몇 개를 고를 수 있나요?", "Choose numbers from 1 to 24. What is the greatest number you can choose if no two distinct choices may add to 25?", "从1至24选数。选出的任意两个不同的数相加不能等于25。最多能选几个？"), tr("합이 25인 열두 쌍 (1, 24), …, (12, 13)에서 한 개씩만 고를 수 있습니다. 1부터 12까지는 어떤 두 수의 합도 25가 되지 않으므로 12개가 가능합니다.", "Each of the twelve pairs (1, 24), …, (12, 13) contributes at most one choice. Taking 1 to 12 attains twelve.", "(1, 24)、…、(12, 13)组成12对，每对最多选一个。选1至12可达到12个。")),
    paired("06", "limitedChoices", 8, tr("1부터 15까지 수를 고릅니다. 고른 두 수 중 큰 수에서 작은 수를 뺀 값이 7이 되지 않게 하려면 최대 몇 개를 고를 수 있나요?", "Choose numbers from 1 to 15. How many can you choose if no two chosen numbers have a difference of 7?", "从1至15选数。若所选任意两数之差不能为7，最多能选几个？"), tr("(1, 8, 15)에서는 양 끝 두 개까지, (2, 9)부터 (7, 14)까지의 여섯 쌍에서는 각각 한 개까지 고를 수 있습니다. 1부터 7까지와 15를 고르면 8개가 가능합니다.", "At most two come from (1, 8, 15), and at most one from each of (2, 9) through (7, 14). Taking 1 to 7 and 15 gives eight.", "(1, 8, 15)最多选两端的两个。从(2, 9)到(7, 14)的六对各最多选一个。选1至7与15可得8个。")),
    paired("07", "limitedChoices", 15, tr("상자에 빨간 구슬 8개, 파란 구슬 4개, 초록 구슬 11개가 있습니다. 보지 않고 한 개씩 꺼내고 되넣지 않습니다. 같은 색 구슬을 적어도 6개 얻으려면 최소 몇 개를 꺼내야 하나요?", "A box contains 8 red, 4 blue and 11 green beads. Draw without looking or replacing any bead. How many draws guarantee at least six beads of one colour?", "盒中有8颗红珠、4颗蓝珠和11颗绿珠。不看盒内，每次抽一颗且不放回。至少抽多少颗才能保证某种颜色至少有6颗？"), tr("빨강 5개, 파랑 4개, 초록 5개를 꺼낸 14개까지는 같은 색이 6개가 아닐 수 있습니다. 그다음 한 개는 빨강이나 초록이므로 15개면 항상 됩니다.", "You can draw 5 red, 4 blue and 5 green without six of one colour. The next bead must be red or green, so 15 draws suffice.", "抽出5红、4蓝、5绿共14颗时，仍未必有同色6颗。下一颗只能是红珠或绿珠，所以15次一定足够。")),
    paired("08", "limitedChoices", 9, tr("1부터 18까지 수를 고릅니다. 고른 수 두 개를 더한 값이 또 고른 수가 되는 경우가 없어야 합니다. 같은 수를 두 번 더하는 경우도 포함합니다. 최대 몇 개를 고를 수 있나요?", "Choose numbers from 1 to 18. No sum of two chosen numbers may also be chosen, even if the two numbers are equal. What is the greatest possible number of choices?", "从1至18选数。任意两个所选数之和不能也是所选数，包括把同一个所选数加两次的情况。最多能选几个？"), tr("k개를 골랐을 때 가장 작은 수를 m이라 합시다. 나머지 수에서 m을 빼면 서로 다른 양의 정수 k − 1개가 나옵니다. 차가 고른 수라면 그 차에 m을 더한 결과도 골랐으므로 조건을 어깁니다. 두 묶음이 겹치지 않아 2k − 1 ≤ 18, 따라서 k ≤ 9입니다. 10부터 18까지 고르면 조건을 지킵니다.", "With k chosen numbers, let m be the smallest. Subtract m from the other choices to get k − 1 distinct positive differences. None can be chosen, because adding m would give another choice. The groups are disjoint, so 2k − 1 ≤ 18 and k ≤ 9. Taking 10 to 18 works.", "设共选k个数，最小的为m。其余各数减去m得到k − 1个互不相同的正整数。任一差若被选中，加上m后也被选中，违反条件。因此两组不重合，2k − 1 ≤ 18，即k ≤ 9。选10至18可达到上界。"))
  ], [
    paired("r01", "groupedSums", 120, tr("3 + 5 + 7 + … + 21을 계산하세요.", "Evaluate 3 + 5 + 7 + … + 21.", "计算3 + 5 + 7 + … + 21。"), tr("3과 21, 5와 19처럼 합이 24인 다섯 쌍으로 묶으면 24 × 5 = 120입니다.", "Pair 3 and 21, then 5 and 19, and so on. The five pairs give 24 × 5 = 120.", "依次配对3与21、5与19等。五对各为24，总和为24 × 5 = 120。"), true),
    paired("r02", "groupedSums", -15, tr("1 − 2 + 3 − 4 + … + 29 − 30을 계산하세요.", "Evaluate 1 − 2 + 3 − 4 + … + 29 − 30.", "计算1 − 2 + 3 − 4 + … + 29 − 30。"), tr("처음부터 두 항씩 묶으면 합이 −1인 쌍이 15개입니다. 전체 합은 −15입니다.", "Group adjacent terms in pairs of sum −1. There are 15 pairs, so the total is −15.", "相邻两项依次配对，每对和为−1。一共15对，总和为−15。"), true),
    paired("r03", "limitedChoices", 7, tr("1부터 12까지에서 차가 5인 두 수를 함께 고르지 않습니다. 최대 몇 개를 고를 수 있나요?", "Choose from 1 to 12 without choosing two numbers whose difference is 5. Find the greatest possible number of choices.", "从1至12选数，差为5的两个数不能同选。最多能选几个？"), tr("(1, 6, 11)과 (2, 7, 12)에서는 최대 둘씩, (3, 8), (4, 9), (5, 10)에서는 최대 하나씩입니다. 1부터 5까지와 11, 12를 고르면 7개가 가능합니다.", "Take at most two each from (1, 6, 11) and (2, 7, 12), and at most one each from (3, 8), (4, 9) and (5, 10). Taking 1 to 5 together with 11 and 12 gives seven.", "(1, 6, 11)与(2, 7, 12)各最多选两个，(3, 8)、(4, 9)、(5, 10)各最多选一个。选1至5及11、12可得7个。"), true),
    paired("r04", "limitedChoices", 3, tr("표시한 구슬 14개와 표시하지 않은 구슬 6개를 주머니 10개에 두 개씩 나누어 넣습니다. 표시한 구슬이 두 개 들어 있는 주머니 수의 최댓값과 최솟값의 차를 구하세요.", "Put 14 marked beads and 6 unmarked beads into 10 bags, two beads in each bag. Find the difference between the greatest and least possible numbers of bags with two marked beads.", "把14颗有记号的珠子和6颗没有记号的珠子放进10个袋子，每袋两颗。求装有两颗有记号珠子的袋数的最大值与最小值之差。"), tr("표시한 구슬끼리 두 개씩 모으면 최대 7주머니입니다. 표시한 구슬을 주머니마다 하나씩 먼저 넣으면 남은 4개만 다른 표시 구슬과 함께 들어가므로 최소 4주머니입니다. 차는 3입니다.", "Pair all marked beads together to reach the maximum of seven bags. For the minimum, put one marked bead in every bag first. The remaining four marked beads make exactly four bags with two. The difference is three.", "有记号的珠子两两放在一起，最多得到7袋。要使袋数最少，先给每个袋子放一颗有记号的珠子，剩余4颗恰好使4袋各有两颗。两者之差是3。"), true)
  ]);

  return Object.freeze({
    "contest-remainders": remainders, "contest-counting": arrangements,
    "contest-geometric-probability": geometricProbability, "contest-extrema": extrema,
    "contest-floor-ceiling": integerParts, "contest-recursive-probability": recursiveProbability,
    "contest-trig-identities": trigIdentities, "contest-triangle-rules": triangleRules,
    "contest-place-value": placeValues, "contest-prime-factors": primeFactors,
    "contest-solid-measurement": solidMeasurements, "contest-polyhedron": polyhedronWorkbook,
    "contest-figure-transformations": figureTransformations, "contest-triangle-angles": triangleAngles,
    "contest-pairing": pairingWorkbook
  });
});
