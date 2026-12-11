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
    selection: tr("순서를 바꿔도 같은 선택인지 살펴보세요. 같은 선택을 여러 번 셌다면 반복해서 세어진 횟수로 나누세요.", "Check whether changing the order gives the same selection. If so, divide by the number of times each selection was counted.", "检查改变顺序后是否还是同一种选法。如果同一种选法被重复计算，就除以重复计算的次数。")
  };
  function exercise(id, strand, answer, prompt, solution, recheck = false) {
    return Object.freeze({ id, section: recheck ? "recheck" : strand, strand, responseFormat: "integer", answer, prompt, solution });
  }
  function workbook(clusterId, copy, strands, workbookItems, recheckItems) {
    const pack = Object.freeze({
      ...copy, clusterId, trackLabel, schemaVersion: 1, id: clusterId + "-v1", conceptDelivery: "embedded",
      contentOrigin: "gfield-original-authored-contest-workbook", studentSolutions: true,
      completionKey: "gfield-unit-workbook:" + clusterId + ":v1", strands: Object.freeze(strands),
      workbookItems: Object.freeze(workbookItems), recheckItems: Object.freeze(recheckItems),
      printPlan: Object.freeze({ itemsPerPracticePage: 2 }),
      ui: Object.freeze({ sectionLabels: Object.freeze({ ...strands, recheck: checkLabel }) })
    });
    function evaluateResponse(item, response) {
      const value = String(response).normalize("NFKC").trim();
      return /^\+?\d{1,10}$/.test(value) && Number(value) === item.answer;
    }
    function validatePack() {
      const items = [...pack.workbookItems, ...pack.recheckItems];
      if (new Set(items.map(item => item.id)).size !== items.length || items.some(item =>
        !Number.isSafeInteger(item.answer) || item.answer < 0 || !strands[item.strand] ||
        !["ko", "en", "zh-Hans"].every(locale => item.prompt[locale] && item.solution[locale]))) {
        throw new Error("CONTEST_FOUNDATIONS_INVALID_ITEM");
      }
      return true;
    }
    return Object.freeze({
      pack, validatePack, evaluateResponse,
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

  return Object.freeze({ "contest-remainders": remainders, "contest-counting": arrangements });
});
