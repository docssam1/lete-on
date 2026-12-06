// GFIELD-authored item-specific practice linked to 2025 AMC 12B questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "floor-and-ceiling-functions"
    ],
    "answer": "84",
    "version": {
      "ko": {
        "prompt": "1 ≤ n ≤ 100인 정수 n 중에서 ⌈n/6⌉ − ⌊n/6⌋ = 1을 만족하는 n은 모두 몇 개입니까? (⌈x⌉는 x 이상인 최소 정수, ⌊x⌋는 x 이하인 최대 정수)",
        "hint": "n/6이 정수일 때와 정수가 아닐 때 올림과 내림의 차가 각각 얼마인지 먼저 따져 보세요.",
        "working": "1단계: n/6이 정수이면 ⌈n/6⌉ = ⌊n/6⌋이므로 차는 0입니다. 따라서 n이 6의 배수이면 조건을 만족하지 않습니다.\n2단계: n/6이 정수가 아니면 n/6은 두 연속한 정수 사이에 있으므로 올림은 내림보다 정확히 1 큽니다. 차는 1입니다.\n3단계: 따라서 조건은 'n이 6의 배수가 아니다'와 같습니다.\n4단계: 1부터 100까지 6의 배수는 ⌊100/6⌋ = 16개입니다 (6, 12, …, 96).\n5단계: 100 − 16 = 84입니다.\n검산: n = 6이면 1 − 1 = 0이라 제외, n = 7이면 2 − 1 = 1이라 포함, n = 100이면 17 − 16 = 1이라 포함입니다. 경계값이 모두 위 규칙과 맞습니다."
      },
      "en": {
        "prompt": "How many integers n with 1 ≤ n ≤ 100 satisfy ⌈n/6⌉ − ⌊n/6⌋ = 1? (⌈x⌉ is the least integer at least x; ⌊x⌋ is the greatest integer at most x.)",
        "hint": "Decide what the difference between the ceiling and the floor is when n/6 is an integer and when it is not.",
        "working": "Step 1: If n/6 is an integer, then ⌈n/6⌉ = ⌊n/6⌋, so the difference is 0. Multiples of 6 therefore fail.\nStep 2: If n/6 is not an integer, it lies strictly between two consecutive integers, so the ceiling exceeds the floor by exactly 1. The difference is 1.\nStep 3: So the condition is equivalent to 'n is not a multiple of 6'.\nStep 4: The multiples of 6 from 1 to 100 number ⌊100/6⌋ = 16 (6, 12, …, 96).\nStep 5: 100 − 16 = 84.\nCheck: n = 6 gives 1 − 1 = 0, excluded; n = 7 gives 2 − 1 = 1, included; n = 100 gives 17 − 16 = 1, included. The boundary cases agree with the rule."
      },
      "zh-Hans": {
        "prompt": "满足 1 ≤ n ≤ 100 且 ⌈n/6⌉ − ⌊n/6⌋ = 1 的整数 n 共有多少个?(⌈x⌉ 表示不小于 x 的最小整数,⌊x⌋ 表示不大于 x 的最大整数。)",
        "hint": "先分别判断当 n/6 是整数和不是整数时,上取整与下取整之差是多少。",
        "working": "第1步:若 n/6 是整数,则 ⌈n/6⌉ = ⌊n/6⌋,差为 0,所以 6 的倍数不满足条件。\n第2步:若 n/6 不是整数,则它严格位于两个相邻整数之间,上取整恰好比下取整大 1,差为 1。\n第3步:因此条件等价于“n 不是 6 的倍数”。\n第4步:1 到 100 中 6 的倍数有 ⌊100/6⌋ = 16 个(6, 12, …, 96)。\n第5步:100 − 16 = 84。\n检验:n = 6 时差为 1 − 1 = 0,排除;n = 7 时为 2 − 1 = 1,保留;n = 100 时为 17 − 16 = 1,保留。边界情形都与规则一致。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "units-digit",
      "pattern-recognition",
      "summation"
    ],
    "answer": "256",
    "version": {
      "ko": {
        "prompt": "k = 1, 2, …, 50에 대해 7^k의 일의 자리 숫자를 모두 더한 값은 얼마입니까?",
        "hint": "7의 거듭제곱의 일의 자리는 몇 번마다 반복되는지 찾아 한 주기의 합을 이용하세요.",
        "working": "1단계: 일의 자리만 따라가면 7¹ → 7, 7² = 49 → 9, 7³ → 3, 7⁴ → 1이고, 7⁵는 1×7이므로 다시 7입니다. 주기는 4이고 한 주기는 7, 9, 3, 1입니다.\n2단계: 한 주기의 합은 7 + 9 + 3 + 1 = 20입니다.\n3단계: 50 = 4 × 12 + 2이므로 완전한 주기가 12번, 남는 항이 2개입니다.\n4단계: 남는 항은 k = 49, 50이며 주기의 처음부터 다시 시작하므로 일의 자리가 7, 9입니다. 합은 16입니다.\n5단계: 전체 합은 12 × 20 + 16 = 256입니다.\n검산: 처음 4개의 합 20과 처음 8개의 합 40이 규칙과 맞고, 남는 항이 주기의 끝이 아니라 처음 항들이라는 점을 확인했습니다."
      },
      "en": {
        "prompt": "What is the sum of the units digits of 7^k for k = 1, 2, …, 50?",
        "hint": "Find how often the units digits of powers of 7 repeat, then use the sum over one full cycle.",
        "working": "Step 1: Track only units digits: 7¹ → 7, 7² = 49 → 9, 7³ → 3, 7⁴ → 1, and 7⁵ ends in 1×7, so 7 again. The period is 4 with cycle 7, 9, 3, 1.\nStep 2: One cycle sums to 7 + 9 + 3 + 1 = 20.\nStep 3: 50 = 4 × 12 + 2, so there are 12 complete cycles and 2 leftover terms.\nStep 4: The leftover terms are k = 49 and 50, which restart the cycle, so their units digits are 7 and 9, summing to 16.\nStep 5: Total = 12 × 20 + 16 = 256.\nCheck: the first 4 terms sum to 20 and the first 8 to 40, consistent with the rule; the leftover terms are the beginning of the cycle, not the end."
      },
      "zh-Hans": {
        "prompt": "对 k = 1, 2, …, 50,把 7^k 的个位数字全部相加,和是多少?",
        "hint": "找出 7 的幂的个位数字每隔几项重复一次,再利用一个周期内的和。",
        "working": "第1步:只看个位:7¹ → 7,7² = 49 → 9,7³ → 3,7⁴ → 1,7⁵ 的个位等于 1×7 的个位,又是 7。周期为 4,循环为 7, 9, 3, 1。\n第2步:一个周期的和是 7 + 9 + 3 + 1 = 20。\n第3步:50 = 4 × 12 + 2,所以有 12 个完整周期,另有 2 个剩余项。\n第4步:剩余项为 k = 49 和 50,它们从周期开头重新开始,个位数字为 7 和 9,和为 16。\n第5步:总和 = 12 × 20 + 16 = 256。\n检验:前 4 项之和为 20,前 8 项之和为 40,与规律一致;剩余项对应的是周期的开头而不是结尾。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "complex-number"
    ],
    "answer": "650",
    "version": {
      "ko": {
        "prompt": "i² = −1일 때, |(1 + 2i)(3 − i)(2 + 3i)|²의 값을 구하세요.",
        "hint": "곱의 절댓값은 절댓값의 곱과 같고, a + bi의 절댓값의 제곱은 a² + b²입니다. 직접 전개해서 확인도 해 보세요.",
        "working": "1단계: |z|² = a² + b² (z = a + bi)이고 |zw| = |z||w|이므로 |zw|² = |z|²|w|²입니다.\n2단계: |1 + 2i|² = 1 + 4 = 5, |3 − i|² = 9 + 1 = 10, |2 + 3i|² = 4 + 9 = 13입니다.\n3단계: 따라서 구하는 값은 5 × 10 × 13 = 650입니다.\n검산(직접 전개): (1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 5 + 5i입니다. (5 + 5i)(2 + 3i) = 10 + 15i + 10i + 15i² = −5 + 25i입니다. 이때 |−5 + 25i|² = 25 + 625 = 650으로 일치합니다. 허수부가 음수인 인수(3 − i)가 있어도 제곱합은 부호와 무관합니다."
      },
      "en": {
        "prompt": "With i² = −1, find the value of |(1 + 2i)(3 − i)(2 + 3i)|².",
        "hint": "The modulus of a product is the product of the moduli, and |a + bi|² = a² + b². Then confirm by expanding directly.",
        "working": "Step 1: For z = a + bi, |z|² = a² + b², and |zw| = |z||w|, so |zw|² = |z|²|w|².\nStep 2: |1 + 2i|² = 1 + 4 = 5, |3 − i|² = 9 + 1 = 10, |2 + 3i|² = 4 + 9 = 13.\nStep 3: The value is 5 × 10 × 13 = 650.\nCheck by direct expansion: (1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 5 + 5i. Then (5 + 5i)(2 + 3i) = 10 + 15i + 10i + 15i² = −5 + 25i, and |−5 + 25i|² = 25 + 625 = 650. The negative imaginary part in 3 − i does not matter, since squares remove signs."
      },
      "zh-Hans": {
        "prompt": "已知 i² = −1,求 |(1 + 2i)(3 − i)(2 + 3i)|² 的值。",
        "hint": "乘积的模等于各模之积,且 |a + bi|² = a² + b²。再用直接展开的方法验证。",
        "working": "第1步:对 z = a + bi,|z|² = a² + b²,且 |zw| = |z||w|,所以 |zw|² = |z|²|w|²。\n第2步:|1 + 2i|² = 1 + 4 = 5,|3 − i|² = 9 + 1 = 10,|2 + 3i|² = 4 + 9 = 13。\n第3步:所求值为 5 × 10 × 13 = 650。\n直接展开检验:(1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 5 + 5i。再算 (5 + 5i)(2 + 3i) = 10 + 15i + 10i + 15i² = −5 + 25i,而 |−5 + 25i|² = 25 + 625 = 650,结果一致。3 − i 中虚部为负并不影响结果,因为平方会消去符号。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "number-base",
      "linear-equation"
    ],
    "answer": "153",
    "version": {
      "ko": {
        "prompt": "양의 정수 N을 5진법으로 쓰면 세 자리 수 xyz이고, 7진법으로 쓰면 zyx입니다. 이런 N을 모두 더한 값(십진법)을 구하세요.",
        "hint": "두 표현을 십진법 식으로 세워 같다고 놓고 정리한 뒤, 5진법·7진법에서 각 자릿수가 가질 수 있는 범위를 적용하세요.",
        "working": "1단계: 25x + 5y + z = 49z + 7y + x에서 24x = 48z + 2y, 즉 12x = 24z + y입니다.\n2단계: 따라서 y = 12(x − 2z)입니다. 5진법이므로 0 ≤ y ≤ 4이고 y는 12의 배수이므로 y = 0이며, x = 2z입니다.\n3단계: 맨 앞 자릿수이므로 x ≥ 1, z ≥ 1이고, x = 2z ≤ 4이므로 z = 1 또는 2입니다. z = 3이면 x = 6이 되어 5진법 자릿수를 넘습니다.\n4단계: z = 1이면 (x, y, z) = (2, 0, 1)이고 N = 25×2 + 1 = 51입니다. 7진법 102 = 49 + 2 = 51로 맞습니다.\n5단계: z = 2이면 (4, 0, 2)이고 N = 25×4 + 2 = 102입니다. 7진법 204 = 98 + 4 = 102로 맞습니다.\n6단계: 합은 51 + 102 = 153입니다.\n검산: y가 0이 아닌 경우는 12의 배수 제약으로 모두 배제되었고, 두 해 모두 양쪽 진법의 자릿수 범위 안에 있습니다."
      },
      "en": {
        "prompt": "A positive integer N is written xyz in base five (a three-digit numeral) and zyx in base seven. Find the sum, in base ten, of all such N.",
        "hint": "Write both numerals as base-ten expressions, set them equal, simplify, then apply the allowed digit ranges in base five and base seven.",
        "working": "Step 1: 25x + 5y + z = 49z + 7y + x gives 24x = 48z + 2y, so 12x = 24z + y.\nStep 2: Hence y = 12(x − 2z). In base five 0 ≤ y ≤ 4, and y is a multiple of 12, so y = 0 and x = 2z.\nStep 3: Leading digits force x ≥ 1 and z ≥ 1, and x = 2z ≤ 4, so z = 1 or 2. z = 3 would give x = 6, not a base-five digit.\nStep 4: z = 1 gives (x, y, z) = (2, 0, 1) and N = 25×2 + 1 = 51. In base seven, 102 = 49 + 2 = 51, which matches.\nStep 5: z = 2 gives (4, 0, 2) and N = 25×4 + 2 = 102. In base seven, 204 = 98 + 4 = 102, which matches.\nStep 6: The sum is 51 + 102 = 153.\nCheck: every case with y ≠ 0 is excluded by the multiple-of-12 restriction, and both solutions have digits within the range for both bases."
      },
      "zh-Hans": {
        "prompt": "正整数 N 在五进制中写成三位数 xyz,在七进制中写成 zyx。求所有这样的 N 之和(用十进制表示)。",
        "hint": "把两个数字都写成十进制表达式并令其相等,化简后再结合五进制和七进制中各位数字的取值范围。",
        "working": "第1步:由 25x + 5y + z = 49z + 7y + x 得 24x = 48z + 2y,即 12x = 24z + y。\n第2步:所以 y = 12(x − 2z)。在五进制中 0 ≤ y ≤ 4,而 y 是 12 的倍数,故 y = 0,且 x = 2z。\n第3步:首位数字要求 x ≥ 1,z ≥ 1,且 x = 2z ≤ 4,所以 z = 1 或 2。z = 3 会使 x = 6,不是五进制数字。\n第4步:z = 1 时 (x, y, z) = (2, 0, 1),N = 25×2 + 1 = 51。七进制 102 = 49 + 2 = 51,吻合。\n第5步:z = 2 时 (4, 0, 2),N = 25×4 + 2 = 102。七进制 204 = 98 + 4 = 102,吻合。\n第6步:和为 51 + 102 = 153。\n检验:y ≠ 0 的情形都被“12 的倍数”这一限制排除,两个解的数字在两种进制中都合法。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "diophantine-equation",
      "modular-arithmetic"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "7x + 11y = 300을 만족하는 양의 정수 순서쌍 (x, y)가 있습니다. 이들 중 x + y의 최댓값을 구하세요.",
        "hint": "식을 mod 11로 줄여 x의 나머지를 정한 다음, y가 양수가 되도록 x의 범위를 제한하세요.",
        "working": "1단계: mod 11로 보면 7x ≡ 300 ≡ 3 (mod 11)입니다 (300 = 297 + 3).\n2단계: 7 × 8 = 56 ≡ 1 (mod 11)이므로 양변에 8을 곱하면 x ≡ 24 ≡ 2 (mod 11)입니다.\n3단계: y > 0이므로 7x < 300, 즉 x ≤ 42입니다. 따라서 x = 2, 13, 24, 35입니다.\n4단계: 각각 y = (300 − 7x)/11 = 26, 19, 12, 5이며 모두 양의 정수입니다. x + y는 28, 32, 36, 40입니다.\n5단계: x가 11 커지면 y는 7 줄어 x + y는 4씩 증가하므로 x가 가장 큰 쌍이 최댓값을 줍니다. 최댓값은 40입니다.\n검산: 7×35 + 11×5 = 245 + 55 = 300입니다. 다음 x = 46은 7x = 322 > 300이라 y가 음수가 되어 불가능합니다."
      },
      "en": {
        "prompt": "There are positive integer pairs (x, y) satisfying 7x + 11y = 300. Find the greatest possible value of x + y.",
        "hint": "Reduce the equation modulo 11 to fix the residue of x, then use y > 0 to bound x.",
        "working": "Step 1: Modulo 11, 7x ≡ 300 ≡ 3 (mod 11) since 300 = 297 + 3.\nStep 2: Because 7 × 8 = 56 ≡ 1 (mod 11), multiplying by 8 gives x ≡ 24 ≡ 2 (mod 11).\nStep 3: y > 0 requires 7x < 300, so x ≤ 42. Thus x = 2, 13, 24, 35.\nStep 4: Then y = (300 − 7x)/11 = 26, 19, 12, 5, all positive integers, and x + y = 28, 32, 36, 40.\nStep 5: Increasing x by 11 decreases y by 7, so x + y rises by 4 each time; the pair with the largest x gives the maximum, which is 40.\nCheck: 7×35 + 11×5 = 245 + 55 = 300. The next candidate x = 46 gives 7x = 322 > 300, making y negative, so it is invalid."
      },
      "zh-Hans": {
        "prompt": "存在若干正整数对 (x, y) 满足 7x + 11y = 300。求其中 x + y 的最大值。",
        "hint": "先对方程取模 11 确定 x 的余数,再用 y > 0 限定 x 的范围。",
        "working": "第1步:模 11 得 7x ≡ 300 ≡ 3 (mod 11)(因为 300 = 297 + 3)。\n第2步:由于 7 × 8 = 56 ≡ 1 (mod 11),两边乘以 8 得 x ≡ 24 ≡ 2 (mod 11)。\n第3步:y > 0 要求 7x < 300,即 x ≤ 42,所以 x = 2, 13, 24, 35。\n第4步:对应 y = (300 − 7x)/11 = 26, 19, 12, 5,均为正整数,x + y 依次为 28, 32, 36, 40。\n第5步:x 每增加 11,y 减少 7,x + y 增加 4,所以 x 最大的一组给出最大值 40。\n检验:7×35 + 11×5 = 245 + 55 = 300。下一个候选 x = 46 时 7x = 322 > 300,y 为负,不合要求。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "place-value",
      "divisibility",
      "modular-arithmetic"
    ],
    "answer": "56",
    "version": {
      "ko": {
        "prompt": "한 가게에서 똑같은 머그잔 45개를 팔고, 잔 하나의 가격은 센트 단위의 자연수입니다. 계산대에는 총액이 센트 단위의 다섯 자리 수로 표시되는데, 그 수는 만, 천, 백, 십, 일의 자리 숫자가 차례로 a, b, a, b, a입니다(a ≠ 0). 두 자리 수 10a + b의 값을 구하시오.",
        "hint": "총액을 a와 b의 식으로 쓴 뒤 45 = 5 × 9로 나누어, 5로 나눈 나머지와 9로 나눈 나머지를 따로 따져 보세요.",
        "working": "1단계: 총액(센트)은 10101a + 1010b입니다. 잔 하나가 자연수 센트이므로 이 수는 45의 배수이고, 45 = 5 × 9이며 5와 9는 서로소이므로 5의 배수이면서 9의 배수여야 합니다.\n2단계: 5의 배수 조건에서 10101a + 1010b ≡ a (mod 5)입니다. 첫 자리 a는 0이 아닌 숫자이므로 a = 5입니다.\n3단계: 9의 배수 조건은 자릿수의 합 3a + 2b가 9의 배수라는 뜻입니다. a = 5를 넣으면 15 + 2b ≡ 0, 즉 2b ≡ 3 (mod 9)이고 양변에 5를 곱하면 b ≡ 15 ≡ 6 (mod 9)입니다.\n4단계: b는 한 자리 숫자이므로 b = 6뿐입니다(다음 후보 15는 숫자가 아닙니다). 따라서 총액은 56565센트이고 10a + b = 56입니다.\n5단계: 검산: 56565 ÷ 45 = 1257이므로 잔 하나는 1257센트(12.57달러)이며 자연수입니다. 자릿수 합 27은 9의 배수이고 끝자리는 5입니다."
      },
      "en": {
        "prompt": "A shop sells 45 identical mugs, each at the same price of a whole number of cents. The register shows the total as a five-digit number of cents whose digits, from the ten-thousands place to the units place, are a, b, a, b, a (with a ≠ 0). Find the value of the two-digit number 10a + b.",
        "hint": "Write the total in terms of a and b, then use 45 = 5 × 9 and examine the remainders modulo 5 and modulo 9 separately.",
        "working": "Step 1: The total in cents is 10101a + 1010b. Each mug costs a whole number of cents, so this is a multiple of 45. Since 45 = 5 × 9 with 5 and 9 coprime, it must be divisible by both 5 and 9.\nStep 2: Modulo 5, 10101a + 1010b ≡ a. The leading digit a is nonzero, so divisibility by 5 forces a = 5.\nStep 3: Divisibility by 9 means the digit sum 3a + 2b is a multiple of 9. With a = 5 this is 15 + 2b ≡ 0, i.e. 2b ≡ 3 (mod 9); multiplying by 5 gives b ≡ 15 ≡ 6 (mod 9).\nStep 4: b is a single digit, so b = 6 is the only possibility (the next candidate, 15, is not a digit). The total is 56565 cents and 10a + b = 56.\nStep 5: Check: 56565 ÷ 45 = 1257, so each mug costs 1257 cents, a whole number. The digit sum 27 is a multiple of 9 and the last digit is 5."
      },
      "zh-Hans": {
        "prompt": "一家商店出售 45 个完全相同的马克杯，每个杯子的价格是整数分。收银机显示的总价（以分为单位）是一个五位数，从万位到个位的数字依次为 a, b, a, b, a（a ≠ 0）。求两位数 10a + b 的值。",
        "hint": "先把总价用 a、b 表示，再利用 45 = 5 × 9，分别考虑模 5 和模 9 的余数。",
        "working": "第 1 步：总价（分）为 10101a + 1010b。每个杯子的价格是整数分，所以它是 45 的倍数；45 = 5 × 9 且 5、9 互质，故它必须同时被 5 和 9 整除。\n第 2 步：模 5 时，10101a + 1010b ≡ a。首位 a 不为 0，所以被 5 整除迫使 a = 5。\n第 3 步：被 9 整除等价于数字和 3a + 2b 是 9 的倍数。代入 a = 5 得 15 + 2b ≡ 0，即 2b ≡ 3 (mod 9)，两边乘以 5 得 b ≡ 15 ≡ 6 (mod 9)。\n第 4 步：b 是一位数字，所以只能 b = 6（下一个候选 15 不是数字）。总价为 56565 分，10a + b = 56。\n第 5 步：检验：56565 ÷ 45 = 1257，每个杯子 1257 分，是整数。数字和 27 是 9 的倍数，末位为 5。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "telescoping",
      "logarithm"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "S = Σ [log₃((n+2)/n)] / [(log₃ n)(log₃(n+2))]이며, 합은 n = 3, 5, 7, …, 241(3 이상 241 이하의 홀수 n 전부)에 대해 취합니다. S를 기약분수 p/q로 나타낼 때 p + q의 값을 구하시오.",
        "hint": "분자를 log₃(n+2) − log₃ n으로 쓰면 각 항이 1/(log₃ n) − 1/(log₃(n+2)) 꼴이 됩니다. n이 2씩 늘어나므로 어떤 항끼리 소거되는지 보세요.",
        "working": "1단계: 분자 log₃((n+2)/n) = log₃(n+2) − log₃ n입니다. u = log₃ n, v = log₃(n+2)라 하면 (v − u)/(uv) = 1/u − 1/v이고, n ≥ 3이므로 u, v는 0이 아닙니다.\n2단계: 따라서 각 항은 1/(log₃ n) − 1/(log₃(n+2))입니다.\n3단계: n이 3, 5, 7, …로 2씩 증가하므로 각 항에서 빼는 1/(log₃(n+2))는 바로 다음 항에서 더하는 1/(log₃(n+2))와 같아 서로 상쇄됩니다. 첫 항의 1/(log₃ 3)과 마지막 항(n = 241)의 −1/(log₃ 243)만 남습니다.\n4단계: log₃ 3 = 1이고 3⁵ = 243이므로 log₃ 243 = 5입니다. S = 1 − 1/5 = 4/5입니다.\n5단계: 4/5는 이미 기약이므로 p + q = 9입니다. 점검: n = 3, 5, 7만 써 보면 1/log₃3 − 1/log₃5, 1/log₃5 − 1/log₃7, 1/log₃7 − 1/log₃9의 가운데 항이 소거됩니다. 짝수 n은 합에 없으므로 2씩 이어지는 사슬이 끊기지 않습니다."
      },
      "en": {
        "prompt": "Let S = Σ [log₃((n+2)/n)] / [(log₃ n)(log₃(n+2))], where the sum runs over n = 3, 5, 7, …, 241 (all odd n from 3 to 241). When S is written as a fraction p/q in lowest terms, find p + q.",
        "hint": "Write the numerator as log₃(n+2) − log₃ n, so each term becomes 1/(log₃ n) − 1/(log₃(n+2)). Since n increases by 2, look at which pieces cancel.",
        "working": "Step 1: The numerator log₃((n+2)/n) equals log₃(n+2) − log₃ n. With u = log₃ n and v = log₃(n+2), (v − u)/(uv) = 1/u − 1/v, and u, v are nonzero because n ≥ 3.\nStep 2: Each term is therefore 1/(log₃ n) − 1/(log₃(n+2)).\nStep 3: Because n moves 3, 5, 7, … in steps of 2, the subtracted piece 1/(log₃(n+2)) of one term is exactly the added piece of the next term. Only the first added piece 1/(log₃ 3) and the last subtracted piece (n = 241) −1/(log₃ 243) survive.\nStep 4: log₃ 3 = 1 and 3⁵ = 243, so log₃ 243 = 5. Hence S = 1 − 1/5 = 4/5.\nStep 5: 4/5 is already in lowest terms, so p + q = 9. Check: writing out n = 3, 5, 7 gives 1/log₃3 − 1/log₃5, 1/log₃5 − 1/log₃7, 1/log₃7 − 1/log₃9, where the middle pieces cancel. Even n are not in the sum, so the chain with step 2 is unbroken."
      },
      "zh-Hans": {
        "prompt": "设 S = Σ [log₃((n+2)/n)] / [(log₃ n)(log₃(n+2))]，求和遍历 n = 3, 5, 7, …, 241（即 3 到 241 之间的所有奇数 n）。把 S 写成最简分数 p/q，求 p + q 的值。",
        "hint": "把分子写成 log₃(n+2) − log₃ n，则每一项变成 1/(log₃ n) − 1/(log₃(n+2))。因为 n 每次增加 2，观察哪些部分相互抵消。",
        "working": "第 1 步：分子 log₃((n+2)/n) = log₃(n+2) − log₃ n。令 u = log₃ n，v = log₃(n+2)，则 (v − u)/(uv) = 1/u − 1/v；由于 n ≥ 3，u、v 都不为 0。\n第 2 步：于是每一项等于 1/(log₃ n) − 1/(log₃(n+2))。\n第 3 步：n 依次取 3, 5, 7, …，每次增加 2，所以一项中减去的 1/(log₃(n+2)) 恰好是下一项中加上的部分。只剩第一项的 1/(log₃ 3) 和最后一项（n = 241）的 −1/(log₃ 243)。\n第 4 步：log₃ 3 = 1，3⁵ = 243，所以 log₃ 243 = 5。因此 S = 1 − 1/5 = 4/5。\n第 5 步：4/5 已是最简分数，所以 p + q = 9。检验：写出 n = 3, 5, 7 三项 1/log₃3 − 1/log₃5、1/log₃5 − 1/log₃7、1/log₃7 − 1/log₃9，中间部分相互抵消。偶数 n 不在求和范围内，步长为 2 的链条没有断开。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "vietas-formulas",
      "polynomial",
      "radical"
    ],
    "answer": "91",
    "version": {
      "ko": {
        "prompt": "정수 a, b에 대하여 최고차항 계수가 1인 삼차다항식 x³ + ax² + bx + 14가 3 + 2√2를 근으로 가집니다. a − b의 값을 구하시오.",
        "hint": "정수 계수 다항식이 3 + 2√2를 근으로 가지면 켤레인 3 − 2√2도 근입니다. 이 두 근의 합과 곱으로 이차식을 만든 뒤 세 근의 곱에 비에타의 정리를 쓰세요.",
        "working": "1단계: 계수가 정수이므로 3 + 2√2를 대입하면 (유리수) + (유리수)·√2 꼴이 되고 둘 다 0이어야 합니다. √2의 부호를 바꿔도 같은 식이 0이므로 3 − 2√2도 근입니다.\n2단계: 두 근의 합은 6, 곱은 9 − 8 = 1이므로 이 두 근은 x² − 6x + 1의 근입니다.\n3단계: 세 번째 근을 r이라 하면 비에타의 정리에서 세 근의 곱은 −14입니다. 1 · r = −14이므로 r = −14입니다.\n4단계: (x² − 6x + 1)(x + 14) = x³ + 14x² − 6x² − 84x + x + 14 = x³ + 8x² − 83x + 14입니다. 따라서 a = 8, b = −83이고 a − b = 91입니다.\n5단계: 검산: 세 근의 합은 6 + (−14) = −8 = −a이고, 두 근씩 곱한 합은 1 + (−14)(6) = −83 = b이며 상수항은 14로 주어진 것과 같습니다."
      },
      "en": {
        "prompt": "For integers a and b, the monic cubic x³ + ax² + bx + 14 has 3 + 2√2 as a root. Find a − b.",
        "hint": "A polynomial with integer coefficients that has 3 + 2√2 as a root also has the conjugate 3 − 2√2. Build the quadratic from these two roots, then use Vieta's formula for the product of all three roots.",
        "working": "Step 1: The coefficients are integers, so substituting 3 + 2√2 gives (rational) + (rational)·√2, and both parts must be 0. Flipping the sign of √2 gives the same expression, so 3 − 2√2 is also a root.\nStep 2: These two roots have sum 6 and product 9 − 8 = 1, so they are the roots of x² − 6x + 1.\nStep 3: Let the third root be r. By Vieta's formulas the product of the three roots is −14, so 1 · r = −14 and r = −14.\nStep 4: (x² − 6x + 1)(x + 14) = x³ + 14x² − 6x² − 84x + x + 14 = x³ + 8x² − 83x + 14. So a = 8, b = −83 and a − b = 91.\nStep 5: Check: the sum of the roots is 6 + (−14) = −8 = −a, the sum of pairwise products is 1 + (−14)(6) = −83 = b, and the constant term is 14 as given."
      },
      "zh-Hans": {
        "prompt": "设 a、b 为整数，首项系数为 1 的三次多项式 x³ + ax² + bx + 14 有一个根为 3 + 2√2。求 a − b 的值。",
        "hint": "整系数多项式若有根 3 + 2√2，则其共轭 3 − 2√2 也是根。先用这两个根构造二次式，再对三个根的乘积使用韦达定理。",
        "working": "第 1 步：系数为整数，代入 3 + 2√2 得到（有理数）+（有理数）·√2，两部分都必须为 0。把 √2 的符号取反，表达式仍为 0，所以 3 − 2√2 也是根。\n第 2 步：这两个根之和为 6，之积为 9 − 8 = 1，所以它们是 x² − 6x + 1 的根。\n第 3 步：设第三个根为 r。由韦达定理，三个根之积为 −14，即 1 · r = −14，所以 r = −14。\n第 4 步：(x² − 6x + 1)(x + 14) = x³ + 14x² − 6x² − 84x + x + 14 = x³ + 8x² − 83x + 14。所以 a = 8，b = −83，a − b = 91。\n第 5 步：检验：三根之和 6 + (−14) = −8 = −a，两两之积之和 1 + (−14)(6) = −83 = b，常数项为 14，与题设一致。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "modular-exponentiation",
      "digits"
    ],
    "answer": "36",
    "version": {
      "ko": {
        "prompt": "2^(12^12)의 마지막 두 자리를 두 자리 수로 나타내면 얼마입니까? (즉, 2^(12^12)을 100으로 나눈 나머지)",
        "hint": "2^k의 끝 두 자리를 k = 2부터 차례로 써 보면 일정한 길이로 반복됩니다. k = 1은 그 반복에 들어가는지 확인하고, 지수 12^12를 반복 길이로 나눈 나머지를 구하세요.",
        "working": "1단계: 2^k의 끝 두 자리는 k = 2, 3, …, 21에서 04, 08, 16, 32, 64, 28, 56, 12, 24, 48, 96, 92, 84, 68, 36, 72, 44, 88, 76, 52입니다. 다음 2^22는 52 × 2 = 104의 끝 두 자리 04로 2^2와 같으므로 k = 2부터 20개씩 반복됩니다.\n2단계: k = 1의 02는 이 반복에 들어 있지 않으므로(02는 목록에 없음) 반복은 k ≥ 2에서만 성립합니다.\n3단계: 지수 N = 12^12는 2 이상입니다. N mod 20을 구하면, N은 4의 배수이고 12 ≡ 2 (mod 5)에서 2^12 = 4096 ≡ 1 (mod 5)이므로 N ≡ 0 (mod 4), N ≡ 1 (mod 5)를 만족하는 16 (mod 20)입니다.\n4단계: N ≥ 2이고 N ≡ 16 (mod 20)이므로 2^N은 2^16과 끝 두 자리가 같습니다. 2^16 = 65536이므로 끝 두 자리는 36입니다.\n5단계: 검산: 목록에서 k = 16에 해당하는 값도 36이고, 36 = 65536 mod 100입니다. 답은 36입니다."
      },
      "en": {
        "prompt": "What are the last two digits of 2^(12^12), written as a two-digit number? (That is, the remainder when 2^(12^12) is divided by 100.)",
        "hint": "List the last two digits of 2^k starting at k = 2; they repeat with a fixed period. Check whether k = 1 belongs to that cycle, then reduce the exponent 12^12 modulo the period.",
        "working": "Step 1: The last two digits of 2^k for k = 2, 3, …, 21 are 04, 08, 16, 32, 64, 28, 56, 12, 24, 48, 96, 92, 84, 68, 36, 72, 44, 88, 76, 52. Then 2^22 ends in the last two digits of 52 × 2 = 104, namely 04, the same as 2^2. So the pattern repeats every 20 powers starting at k = 2.\nStep 2: The value 02 at k = 1 does not appear in the cycle, so the repetition is only valid for k ≥ 2.\nStep 3: The exponent N = 12^12 is at least 2. Find N mod 20: N is a multiple of 4, and since 12 ≡ 2 (mod 5), 12^12 ≡ 2^12 = 4096 ≡ 1 (mod 5). The residue mod 20 that is 0 mod 4 and 1 mod 5 is 16.\nStep 4: Since N ≥ 2 and N ≡ 16 (mod 20), 2^N has the same last two digits as 2^16 = 65536, which is 36.\nStep 5: Check: the entry for k = 16 in the list is also 36, and 36 = 65536 mod 100. The answer is 36."
      },
      "zh-Hans": {
        "prompt": "2^(12^12) 的末两位数字（写成两位数）是多少？（即 2^(12^12) 除以 100 的余数。）",
        "hint": "从 k = 2 开始列出 2^k 的末两位，它们按固定周期重复。检查 k = 1 是否属于这个循环，再把指数 12^12 对周期取余。",
        "working": "第 1 步：k = 2, 3, …, 21 时 2^k 的末两位依次为 04, 08, 16, 32, 64, 28, 56, 12, 24, 48, 96, 92, 84, 68, 36, 72, 44, 88, 76, 52。接下来 2^22 的末两位是 52 × 2 = 104 的末两位 04，与 2^2 相同。所以从 k = 2 起每 20 个幂重复一次。\n第 2 步：k = 1 时的 02 不在循环中，所以这个重复只对 k ≥ 2 成立。\n第 3 步：指数 N = 12^12 不小于 2。求 N mod 20：N 是 4 的倍数；又 12 ≡ 2 (mod 5)，12^12 ≡ 2^12 = 4096 ≡ 1 (mod 5)。模 20 下满足模 4 余 0、模 5 余 1 的剩余是 16。\n第 4 步：因为 N ≥ 2 且 N ≡ 16 (mod 20)，所以 2^N 与 2^16 = 65536 的末两位相同，即 36。\n第 5 步：检验：列表中 k = 16 对应的一项也是 36，且 36 = 65536 mod 100。答案为 36。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "special-right-triangle",
      "coordinate-geometry",
      "median-geometry"
    ],
    "answer": "48",
    "version": {
      "ko": {
        "prompt": "직각삼각형 ABC에서 ∠C = 90°, ∠B = 60°이고 BC = 10입니다. 점 H는 C에서 빗변 AB에 내린 수선의 발이고, M은 변 AC의 중점입니다. 선분 BM과 선분 CH가 점 P에서 만날 때, CP²의 값을 구하시오.",
        "hint": "C를 원점으로, B를 x축 위에 놓고 A를 y축 위에 놓은 뒤, 30°-60°-90° 삼각형의 변의 비로 좌표를 정하세요. 두 직선의 방정식을 연립하면 P가 나옵니다.",
        "working": "1단계: ∠B = 60°이므로 AC = BC·√3 = 10√3이다. C = (0, 0), B = (10, 0), A = (0, 10√3)으로 놓으면 M = (0, 5√3)이다.\n2단계: 직선 AB의 기울기는 −√3이므로 C를 지나 AB에 수직인 CH는 기울기 1/√3이고, 식은 y = x/√3이다.\n3단계: 직선 BM은 (10, 0)과 (0, 5√3)을 지나므로 y = 5√3(1 − x/10) = (√3/2)(10 − x)이다.\n4단계: 두 직선의 방정식을 연립하면 x/√3 = (√3/2)(10 − x)이므로 2x = 3(10 − x), x = 6이다. 따라서 P = (6, 2√3)이고 CP² = 6² + (2√3)² = 48이다.\n5단계: 검산: AB의 방정식은 y = √3(10 − x)이다. CH와 만나면 x = 7.5, H = (7.5, 2.5√3)이므로 CH² = 56.25 + 18.75 = 75이다. CP = 4√3, PH = √3이므로 CP + PH = 5√3 = CH이고, P의 x좌표 6은 0과 7.5 사이여서 P는 선분 CH 위에 있다."
      },
      "en": {
        "prompt": "In right triangle ABC, ∠C = 90°, ∠B = 60° and BC = 10. Point H is the foot of the perpendicular from C to the hypotenuse AB, and M is the midpoint of side AC. Segments BM and CH meet at P. Find CP².",
        "hint": "Place C at the origin, B on the x-axis and A on the y-axis, using the 30°-60°-90° side ratios for the coordinates. Solving the two line equations gives P.",
        "working": "Step 1: Since ∠B = 60°, AC = BC·√3 = 10√3. Set C = (0, 0), B = (10, 0), and A = (0, 10√3), so M = (0, 5√3).\nStep 2: Line AB has slope −√3, so the perpendicular CH through C has slope 1/√3 and equation y = x/√3.\nStep 3: Line BM passes through (10, 0) and (0, 5√3), so its equation is y = 5√3(1 − x/10) = (√3/2)(10 − x).\nStep 4: Solving x/√3 = (√3/2)(10 − x) gives 2x = 3(10 − x), so x = 6. Thus P = (6, 2√3) and CP² = 6² + (2√3)² = 48.\nStep 5: Check: AB has equation y = √3(10 − x). Its intersection with CH is H = (7.5, 2.5√3), so CH² = 56.25 + 18.75 = 75. Also CP = 4√3 and PH = √3, so CP + PH = 5√3 = CH. Since P's x-coordinate 6 is between 0 and 7.5, P lies on segment CH."
      },
      "zh-Hans": {
        "prompt": "在直角三角形 ABC 中，∠C = 90°，∠B = 60°，BC = 10。点 H 是从 C 向斜边 AB 所作垂线的垂足，M 是边 AC 的中点。线段 BM 与线段 CH 相交于点 P。求 CP² 的值。",
        "hint": "把 C 放在原点，B 放在 x 轴上，A 放在 y 轴上，用 30°-60°-90° 三角形的边长比确定坐标。联立两条直线的方程即可得到 P。",
        "working": "第 1 步：因为 ∠B = 60°，所以 AC = BC·√3 = 10√3。取 C = (0, 0)，B = (10, 0)，A = (0, 10√3)，则 M = (0, 5√3)。\n第 2 步：直线 AB 的斜率为 −√3，所以过 C 且垂直于 AB 的 CH 斜率为 1/√3，方程为 y = x/√3。\n第 3 步：直线 BM 经过 (10, 0) 和 (0, 5√3)，方程为 y = 5√3(1 − x/10) = (√3/2)(10 − x)。\n第 4 步：联立 x/√3 = (√3/2)(10 − x)，得 2x = 3(10 − x)，x = 6。于是 P = (6, 2√3)，CP² = 36 + 12 = 48。\n第 5 步：检验：直线 AB 经过 A = (0, 10√3) 和 B = (10, 0)，方程为 y = √3(10 − x)。令 x/√3 = √3(10 − x)，得 x = 7.5，H = (7.5, 2.5√3)，所以 CH² = 56.25 + 18.75 = 75。又 CP = 4√3，PH = √3，两者之和 5√3 = CH；P 的横坐标 6 在 0 与 7.5 之间，说明 P 在线段 CH 上。答案是 48。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "basic-probability",
      "symmetry"
    ],
    "answer": "82",
    "version": {
      "ko": {
        "prompt": "학생 12명을 무작위로 3명씩 4개 모둠(각 모둠에는 서로 다른 교실이 배정됨)으로 나눕니다. 그중 특정한 세 학생 아라, 보람, 찬호가 서로 모두 다른 모둠에 들어갈 확률을 기약분수 m/n으로 나타낼 때, m+n의 값을 구하십시오.",
        "hint": "12개의 자리를 모두 같은 가능성으로 채운다고 보고, 세 학생을 한 명씩 차례로 배치하십시오. 앞사람이 이미 차지한 모둠에 남아 있는 빈자리 수를 세면 됩니다.",
        "working": "1단계: 12개 자리(4개 모둠 × 3자리)에 학생이 무작위로 배정되므로, 한 사람씩 차례로 자리를 정해도 대칭성에 의해 확률은 같습니다.\n2단계: 아라는 어느 자리든 상관없습니다. 이제 남은 자리는 11개이고, 그중 아라의 모둠에 남은 자리는 2개, 다른 모둠의 자리는 9개입니다. 보람이 다른 모둠에 들어갈 확률은 9/11입니다.\n3단계: 보람까지 배치하면 남은 자리는 10개입니다. 그중 아라의 모둠에 2개, 보람의 모둠에 2개가 남아 있으므로 찬호가 두 모둠 모두와 다른 모둠에 들어갈 자리는 10−4=6개이고, 확률은 6/10입니다.\n4단계: 곱하면 (9/11)(6/10)=54/110=27/55입니다.\n5단계: 검산: 27과 55는 서로소이므로 기약분수입니다. 따라서 m+n=27+55=82입니다."
      },
      "en": {
        "prompt": "Twelve students are randomly divided into 4 groups of 3, each group having its own distinct room. Three particular students, Ana, Ben and Cy, are among the twelve. The probability that all three end up in three different groups equals m/n in lowest terms. Find m+n.",
        "hint": "Treat the 12 seats as equally likely for each student and place the three students one at a time. Count how many open seats remain outside the groups already occupied.",
        "working": "Step 1: The 12 seats (4 groups × 3) are filled at random, so by symmetry we may place the three students one after another without changing the probability.\nStep 2: Ana can sit anywhere. Of the 11 remaining seats, 2 are in her group and 9 are elsewhere. So Ben avoids Ana's group with probability 9/11.\nStep 3: After Ben is placed, 10 seats remain. Two are left in Ana's group and two in Ben's group, so 10−4=6 seats are in neither group. Cy avoids both with probability 6/10.\nStep 4: Multiply: (9/11)(6/10)=54/110=27/55.\nStep 5: Check: 27 and 55 are coprime, so the fraction is in lowest terms. Hence m+n=27+55=82."
      },
      "zh-Hans": {
        "prompt": "十二名学生被随机分成4个小组,每组3人,各组使用不同的教室。其中有三名特定的学生:安娜、阿本和小张。这三人分别在三个不同小组的概率化为最简分数 m/n,求 m+n 的值。",
        "hint": "把12个座位看作对每名学生等可能,然后逐个安排这三名学生。数一数在已被占用的小组之外还剩多少个空位。",
        "working": "第1步:12个座位(4组×每组3个)被随机填满,由对称性,我们可以逐个安排这三名学生而不改变概率。\n第2步:安娜可以坐任何位置。剩下的11个座位中,有2个在她的小组里,9个在其他小组。所以阿本不与安娜同组的概率是 9/11。\n第3步:安排好阿本后还剩10个座位,其中安娜的小组剩2个,阿本的小组剩2个,因此既不在安娜组也不在阿本组的座位有 10−4=6 个。小张避开两组的概率是 6/10。\n第4步:相乘得 (9/11)(6/10)=54/110=27/55。\n第5步:检验:27与55互素,分数已是最简。所以 m+n=27+55=82。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "area",
      "arc"
    ],
    "answer": "126",
    "version": {
      "ko": {
        "prompt": "점 O에 고정된 길이 14 cm의 막대가 O에서 아래로 늘어져 있고, 막대의 끝점 P는 연직 아래 방향에서 좌우로 각각 30°까지 흔들리며 호를 그립니다. P에는 가느다란 깃대가 항상 연직 위쪽으로 9 cm 붙어 있습니다. 막대가 한쪽 끝에서 다른 쪽 끝까지 흔들리는 동안 깃대가 쓸고 지나간 영역의 넓이는 몇 cm²입니까?",
        "hint": "O를 원점으로 놓고 P의 가로 좌표가 어디서 어디까지 변하는지, 그리고 각 가로 좌표에서 깃대가 만드는 세로 선분의 길이가 얼마인지 보십시오.",
        "working": "1단계: O를 원점, 연직 아래를 −y 방향으로 잡으면 P=(14 sinθ, −14 cosθ), −30°≤θ≤30°입니다.\n2단계: P의 가로 좌표는 −14 sin30°=−7에서 14 sin30°=7까지 변하므로 쓸린 영역의 가로 폭은 14 cm입니다.\n3단계: 이 구간에서 sinθ가 증가하므로 P의 가로 좌표는 θ와 함께 단조 증가합니다. 따라서 각 x(−7≤x≤7)에는 P가 정확히 한 번 대응하며 서로 다른 깃대 위치가 겹치지 않습니다.\n4단계: 깃대는 항상 연직이고 길이 9이므로, 각 x에서 영역의 세로 단면은 길이 9인 선분입니다.\n5단계: 이 단면들을 세로로만 밀어 정렬하면(카발리에리 원리) 가로 14, 세로 9인 직사각형과 넓이가 같습니다. 넓이=14×9=126.\n6단계: 검산: 호의 양 끝에서 깃대가 다른 쪽 깃대와 겹치지 않고, 가로 폭 14는 현의 길이 2·14·sin30°와 같습니다. 답은 126 cm²입니다."
      },
      "en": {
        "prompt": "A rod of length 14 cm is pivoted at point O and hangs below it. Its free end P swings along an arc from 30° to the left of straight down to 30° to the right. A thin flag pole is attached at P and always points straight up, extending 9 cm above P. As the rod swings from one extreme to the other, what is the area, in cm², of the region swept out by the pole?",
        "hint": "Place O at the origin. Find how far the horizontal coordinate of P ranges, and what length the pole cuts out on each vertical line.",
        "working": "Step 1: Put O at the origin with straight down along −y. Then P=(14 sinθ, −14 cosθ) for −30°≤θ≤30°.\nStep 2: The x-coordinate of P runs from −14 sin30°=−7 to 14 sin30°=7, so the swept region is 14 cm wide.\nStep 3: On this interval sinθ is increasing, so x is strictly increasing in θ. Each x-value in [−7,7] is reached by P exactly once, so no two pole positions overlap.\nStep 4: The pole is always vertical with length 9, so every vertical slice of the region at a given x is a segment of length 9.\nStep 5: Sliding the slices vertically into a line-up (Cavalieri) gives a 14 by 9 rectangle of equal area: 14×9=126.\nStep 6: Check: the width 14 equals the chord 2·14·sin30°, and each x has a single slice of length 9. The area is 126 cm²."
      },
      "zh-Hans": {
        "prompt": "一根长14厘米的杆固定在点O处并向下垂挂,其自由端P沿圆弧摆动,从竖直向下偏左30°摆到偏右30°。P处装有一根细旗杆,始终竖直向上,比P高出9厘米。杆从一个极端位置摆到另一个极端位置的过程中,旗杆扫过的区域面积是多少平方厘米?",
        "hint": "把O放在原点,先求P的横坐标的变化范围,再看在每条竖直线上旗杆截出的线段有多长。",
        "working": "第1步:以O为原点,竖直向下为 −y 方向,则 P=(14 sinθ, −14 cosθ),−30°≤θ≤30°。\n第2步:P的横坐标从 −14 sin30°=−7 变到 14 sin30°=7,所以扫过区域的宽度是14厘米。\n第3步:在该范围内 sinθ 递增,故横坐标随θ严格递增,[−7,7]中每个x恰好被P经过一次,不同位置的旗杆不会重叠。\n第4步:旗杆始终竖直且长为9,因此区域在每个x处的竖直截面都是长为9的线段。\n第5步:把这些截面沿竖直方向平移对齐(祖暅原理/卡瓦列里原理),得到14×9的矩形,面积相同:14×9=126。\n第6步:检验:宽度14等于弦长 2·14·sin30°,且每个x只对应一条长为9的截面。面积为126平方厘米。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "graph-theory",
      "multiplication-principle"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "가로 3칸, 세로 2칸으로 이루어진 직사각형 평면도에 방 6개(한 변 길이가 같은 정사각형)가 있습니다. 각 방을 빨강, 파랑, 초록 세 색 중 하나로 칠하되 세 색을 각각 정확히 두 번씩 사용하고, 벽(변)을 공유하는 두 방은 서로 다른 색이 되게 합니다. 꼭짓점에서만 만나는 방은 벽을 공유하지 않는 것으로 봅니다. 가능한 칠하는 방법은 모두 몇 가지입니까? (방은 위치로 구별합니다.)",
        "hint": "먼저 같은 색이 될 수 있는 두 방의 짝(벽을 공유하지 않는 짝)을 모두 찾고, 6개 방을 그런 짝 세 개로 나누는 방법을 센 다음 색을 배정하십시오.",
        "working": "1단계: 윗줄을 a1,a2,a3, 아랫줄을 b1,b2,b3이라 합니다. 벽을 공유하는 쌍은 a1a2,a2a3,b1b2,b2b3,a1b1,a2b2,a3b3의 7개이고, 전체 15쌍 중 나머지 8쌍이 같은 색이 될 수 있습니다: a1a3,b1b3,a1b2,a1b3,a2b1,a2b3,a3b1,a3b2.\n2단계: 같은 색 두 방이 한 짝이므로, 6개 방을 위 8쌍만으로 이루어진 세 짝으로 나누는 방법을 셉니다.\n3단계: a2의 짝은 b1 또는 b3뿐입니다. a2–b1이면 남은 a1,a3,b2,b3에서 b2의 짝은 a1 또는 a3입니다. b2–a1이면 a3–b3인데 이는 벽을 공유하므로 불가능하고, b2–a3이면 a1–b3으로 가능합니다. 따라서 {a2b1,a3b2,a1b3} 하나입니다.\n4단계: a2–b3이면 남은 a1,a3,b1,b2에서 b2–a1이면 a3–b1로 가능하고, b2–a3이면 a1–b1은 벽을 공유하여 불가능합니다. 따라서 {a2b3,a1b2,a3b1} 하나입니다.\n5단계: 짝 나누기는 2가지이고, 각각에 세 색을 세 짝에 배정하는 방법이 3!=6가지입니다. 곱셈 원리로 2×6=12가지입니다.\n6단계: 검산: 두 가지 짝 나누기는 서로 좌우 대칭이고, 각 짝이 모두 벽을 공유하지 않음을 다시 확인했습니다. 답은 12입니다."
      },
      "en": {
        "prompt": "A floor plan is a rectangle made of 6 equal square rooms in 2 rows of 3. Each room is painted red, blue or green so that each colour is used exactly twice, and any two rooms sharing a wall have different colours. Rooms that touch only at a corner do not share a wall. In how many ways can the rooms be painted? (Rooms are distinguished by position.)",
        "hint": "First list the pairs of rooms that may share a colour (pairs not sharing a wall), count the ways to split the six rooms into three such pairs, then assign the colours.",
        "working": "Step 1: Label the top row a1,a2,a3 and the bottom row b1,b2,b3. The 7 wall-sharing pairs are a1a2,a2a3,b1b2,b2b3,a1b1,a2b2,a3b3. Of the 15 pairs, the other 8 may share a colour: a1a3,b1b3,a1b2,a1b3,a2b1,a2b3,a3b1,a3b2.\nStep 2: Each colour occupies one pair, so count the ways to split the six rooms into three pairs from these 8.\nStep 3: a2 can only pair with b1 or b3. If a2–b1, then among a1,a3,b2,b3 room b2 pairs with a1 or a3. b2–a1 forces a3–b3, which share a wall: invalid. b2–a3 forces a1–b3: valid. This gives {a2b1,a3b2,a1b3}.\nStep 4: If a2–b3, then among a1,a3,b1,b2: b2–a1 forces a3–b1: valid; b2–a3 forces a1–b1, which share a wall: invalid. This gives {a2b3,a1b2,a3b1}.\nStep 5: There are 2 pairings, and for each the three colours can be assigned to the three pairs in 3!=6 ways. By the multiplication principle the total is 2×6=12.\nStep 6: Check: the two pairings are mirror images, and every pair used shares no wall. The answer is 12."
      },
      "zh-Hans": {
        "prompt": "一张平面图是由6个相同的正方形房间组成的矩形,分成2行、每行3间。每个房间涂成红、蓝、绿三种颜色之一,使每种颜色恰好用两次,并且共用一面墙的两个房间颜色不同。仅在角上相接的房间不算共用墙。共有多少种涂法?(房间按位置区分。)",
        "hint": "先列出可以同色的房间对(不共墙的对),数出把六个房间分成三个这样的对的方法数,再分配颜色。",
        "working": "第1步:把上面一行记为 a1,a2,a3,下面一行记为 b1,b2,b3。共墙的对有7个:a1a2,a2a3,b1b2,b2b3,a1b1,a2b2,a3b3。在全部15对中,其余8对可以同色:a1a3,b1b3,a1b2,a1b3,a2b1,a2b3,a3b1,a3b2。\n第2步:每种颜色占一对,所以数一数用这8对把六个房间分成三对的方法数。\n第3步:a2 只能与 b1 或 b3 配对。若 a2–b1,则在 a1,a3,b2,b3 中 b2 与 a1 或 a3 配对:b2–a1 则 a3–b3 共墙,不行;b2–a3 则 a1–b3,可行。得到 {a2b1,a3b2,a1b3}。\n第4步:若 a2–b3,则在 a1,a3,b1,b2 中:b2–a1 则 a3–b1,可行;b2–a3 则 a1–b1 共墙,不行。得到 {a2b3,a1b2,a3b1}。\n第5步:共有2种配对方式,每种把三种颜色分给三对有 3!=6 种方法。由乘法原理,总数为 2×6=12。\n第6步:检验:两种配对互为左右镜像,且每一对都不共墙。答案为12。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "mean",
      "arithmetic-sequence",
      "bounding-to-limit-cases"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "양의 정수로 이루어진 수열 x₁>x₂>…>xₙ(순감소)이 있고, 4 이상 n 이하인 모든 k에 대해 처음 k개 항의 평균이 80−k입니다. 이 조건을 만족하는 수열이 존재할 때 n의 최댓값을 구하십시오.",
        "hint": "처음 k개 항의 합 Sₖ=k(80−k)에서 xₖ=Sₖ−Sₖ₋₁을 구하되, 이 식이 성립하는 k의 범위를 조심하십시오. 그다음 처음 네 항이 실제로 존재할 수 있는지 확인하십시오.",
        "working": "1단계: 4≤k≤n에서 Sₖ=k(80−k)입니다.\n2단계: 5≤k≤n이면 Sₖ와 Sₖ₋₁이 모두 위 식을 따르므로 xₖ=k(80−k)−(k−1)(81−k)=81−2k입니다.\n3단계: xₖ≥1이려면 81−2k≥1, 즉 k≤40입니다. x₄₁=−1<0이므로 n≤40입니다.\n4단계: n=40이 가능한지 확인합니다. x₅=71, x₆=69,…,x₄₀=1은 순감소하는 양의 정수입니다. 처음 네 항은 합이 S₄=4×76=304이고 x₄>x₅=71이어야 하므로, 가능한 최소 합은 72+73+74+75=294≤304입니다.\n5단계: 예를 들어 (x₁,x₂,x₃,x₄)=(85,74,73,72)이면 합이 304이고 85>74>73>72>71입니다. 이때 4≤k≤40의 평균 조건이 모두 만족됩니다.\n6단계: 검산: 평균이 k=4에서 76=80−4이고, 이후 항은 합 차로 정해지므로 모든 k에서 일치합니다. 답은 40입니다."
      },
      "en": {
        "prompt": "A strictly decreasing sequence x₁>x₂>…>xₙ of positive integers has the property that, for every k with 4≤k≤n, the mean of its first k terms equals 80−k. Given that such a sequence exists, find the largest possible value of n.",
        "hint": "Use the sums Sₖ=k(80−k) to get xₖ=Sₖ−Sₖ₋₁, but be careful about which k this formula is valid for. Then check that the first four terms can really be chosen.",
        "working": "Step 1: For 4≤k≤n we have Sₖ=k(80−k).\nStep 2: For 5≤k≤n both Sₖ and Sₖ₋₁ follow this formula, so xₖ=k(80−k)−(k−1)(81−k)=81−2k.\nStep 3: Positivity needs 81−2k≥1, i.e. k≤40. Since x₄₁=−1<0, n≤40.\nStep 4: Check n=40 is attainable. x₅=71, x₆=69,…,x₄₀=1 are strictly decreasing positive integers. The first four terms must sum to S₄=4×76=304 and satisfy x₄>x₅=71, so their smallest possible sum is 72+73+74+75=294≤304.\nStep 5: For instance (x₁,x₂,x₃,x₄)=(85,74,73,72) sums to 304 and 85>74>73>72>71. Then every mean condition for 4≤k≤40 holds.\nStep 6: Check: the mean at k=4 is 76=80−4, and later terms are determined by successive sum differences, so all k agree. The answer is 40."
      },
      "zh-Hans": {
        "prompt": "一个由正整数组成的严格递减数列 x₁>x₂>…>xₙ,对每个满足 4≤k≤n 的k,前k项的平均数都等于 80−k。已知这样的数列存在,求n的最大可能值。",
        "hint": "用前k项之和 Sₖ=k(80−k) 得 xₖ=Sₖ−Sₖ₋₁,但要注意这个公式成立的k的范围。然后检验前四项确实可以取到。",
        "working": "第1步:当 4≤k≤n 时,Sₖ=k(80−k)。\n第2步:当 5≤k≤n 时,Sₖ 与 Sₖ₋₁ 都满足该式,所以 xₖ=k(80−k)−(k−1)(81−k)=81−2k。\n第3步:要使 xₖ≥1,需 81−2k≥1,即 k≤40。因为 x₄₁=−1<0,所以 n≤40。\n第4步:验证 n=40 可达。x₅=71,x₆=69,…,x₄₀=1 是严格递减的正整数。前四项之和必须为 S₄=4×76=304,并且 x₄>x₅=71,所以它们的最小可能和为 72+73+74+75=294≤304。\n第5步:例如取 (x₁,x₂,x₃,x₄)=(85,74,73,72),和为304,且 85>74>73>72>71。这样 4≤k≤40 的平均数条件全部成立。\n第6步:检验:k=4 时平均数为 76=80−4,之后各项由和的差确定,故所有k都吻合。答案为40。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "volume",
      "similarity",
      "ratio-and-proportion"
    ],
    "answer": "196",
    "version": {
      "ko": {
        "prompt": "위가 뚫린 물탱크는 원뿔대 모양(직원뿔의 윗부분을 잘라 낸 모양)입니다. 아래 밑면의 반지름은 4 dm, 위 입구의 반지름은 10 dm이고 옆면은 곧은 면입니다. 빈 탱크에 일정한 비율로 물을 채우는데, 수면이 반지름 6 dm인 원이 되었을 때 38분이 지났습니다. 그때부터 탱크가 가득 찰 때까지 몇 분이 더 걸립니까?",
        "hint": "원뿔대의 옆면을 아래로 연장해 꼭짓점까지 만들면, 수면의 반지름이 r일 때 물의 부피는 반지름 r인 원뿔의 부피에서 바닥 쪽 작은 원뿔의 부피를 뺀 값입니다.",
        "working": "1단계: 옆면을 꼭짓점까지 연장하면 꼭짓점에서 단면까지의 거리는 단면의 반지름에 비례하고, 닮은 원뿔의 부피는 반지름의 세제곱에 비례합니다.\n2단계: 반지름 4, 6, 10인 원뿔의 부피를 c·4³=64c, c·6³=216c, c·10³=1000c로 둡니다.\n3단계: 반지름 4인 바닥 아래쪽 원뿔은 실제 탱크에 없으므로, 물의 부피는 r에서 r³−64에 비례합니다.\n4단계: 지금까지 찬 물은 216−64=152, 전체 용량은 1000−64=936, 남은 부피는 936−152=784입니다.\n5단계: 유입 속도가 일정하므로 시간은 부피에 비례합니다. 남은 시간=38×784/152=38×98/19=196분입니다.\n6단계: 검산: 152:784=19:98이고 38=2×19이므로 남은 시간은 2×98=196입니다. 답은 196입니다."
      },
      "en": {
        "prompt": "An open water tank is a frustum of a right circular cone (a cone with its tip cut off). Its bottom circle has radius 4 dm, its open top has radius 10 dm, and its sides are straight. It is filled from empty at a constant rate. When the water surface is a circle of radius 6 dm, 38 minutes have passed. How many more minutes are needed to fill the tank to the brim?",
        "hint": "Extend the sloping sides down to the apex. When the surface has radius r, the water volume is the cone of radius r minus the small cone below the actual base.",
        "working": "Step 1: Extend the sides to the apex. Distance from the apex is proportional to the section radius, and volumes of similar cones are proportional to the cube of the radius.\nStep 2: Let cones of radius 4, 6, 10 have volumes 64c, 216c, 1000c.\nStep 3: The cone of radius 4 below the actual base is not part of the tank, so the water volume at surface radius r is proportional to r³−64.\nStep 4: Water so far is 216−64=152, capacity is 1000−64=936, so the remaining volume is 936−152=784.\nStep 5: The flow is constant, so time is proportional to volume. Remaining time =38×784/152=38×98/19=196 minutes.\nStep 6: Check: 152:784=19:98 and 38=2×19, so the remaining time is 2×98=196. The answer is 196."
      },
      "zh-Hans": {
        "prompt": "一个敞口水箱是圆锥台形(把圆锥顶端截去后的立体)。底部圆的半径是4分米,敞口的半径是10分米,侧面是平直的。水箱从空开始以恒定速率注水,当水面是半径6分米的圆时,已经过去38分钟。从那时起还需要多少分钟才能把水箱注满?",
        "hint": "把倾斜的侧面向下延长到圆锥顶点。水面半径为r时,水的体积等于半径为r的圆锥体积减去实际底面下方的小圆锥体积。",
        "working": "第1步:把侧面延长到顶点,从顶点到截面的距离与截面半径成正比,相似圆锥的体积与半径的立方成正比。\n第2步:设半径为4、6、10的圆锥体积分别为 64c、216c、1000c。\n第3步:实际底面下方半径为4的小圆锥不属于水箱,所以水面半径为r时水的体积与 r³−64 成正比。\n第4步:目前的水量为 216−64=152,总容量为 1000−64=936,剩余体积为 936−152=784。\n第5步:注水速率恒定,时间与体积成正比。剩余时间 =38×784/152=38×98/19=196 分钟。\n第6步:检验:152:784=19:98,而 38=2×19,所以剩余时间为 2×98=196。答案为196。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "clock",
      "trigonometric-identity"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "연속적으로 움직이는 12시간제 아날로그 시계가 정확히 오전 1시 정각을 가리키고 있다. 이로부터 77시간 30분이 지난 순간, 시침과 분침이 이루는 예각을 θ라 하자. tan²θ + cot²θ의 값을 구하시오.",
        "hint": "시계는 12시간마다 같은 모양이 되므로 77시간을 12로 나눈 나머지부터 구해 시각을 정하세요. 그다음 시침은 1분에 0.5°, 분침은 1분에 6° 움직인다는 점으로 각을 계산하고, tan(x/2) = (1 − cos x)/sin x를 쓰세요.",
        "working": "1단계: 12시간마다 시계 모양이 반복된다. 77 = 6·12 + 5이므로 77시간 30분 후는 오전 1시에서 5시간 30분 후와 같은 모양, 즉 6시 30분이다.\n2단계: 12시 방향에서 시계 방향으로 재면 분침은 30·6° = 180°, 시침은 6·30° + 30·0.5° = 195°이다. 두 침의 차는 15°이고 180° 미만이므로 예각 θ = 15°이다(시침이 6시를 지나 반 시간 동안 15° 더 간 것과도 일치).\n3단계: 반각 공식 tan(x/2) = (1 − cos x)/sin x에 x = 30°를 넣으면 tan 15° = (1 − √3/2)/(1/2) = 2 − √3.\n4단계: cot 15° = 1/(2 − √3) = 2 + √3이다. 따라서 tan 15° + cot 15° = 4이고, tan²θ + cot²θ = (tan θ + cot θ)² − 2 = 16 − 2 = 14.\n5단계: 검산: (2 − √3)² = 7 − 4√3, (2 + √3)² = 7 + 4√3이므로 합은 14. 만약 반사각 345°를 θ로 잘못 잡아도 tan²과 cot² 값이 같아 결과는 같지만, 예각 15°가 올바른 해석이다."
      },
      "en": {
        "prompt": "A 12-hour analog clock with continuously moving hands shows exactly 1:00 a.m. After a further 77 hours and 30 minutes, let θ be the acute angle between the hour hand and the minute hand. Find tan²θ + cot²θ.",
        "hint": "The clock face repeats every 12 hours, so reduce 77 hours modulo 12 to find the time shown. Then use 0.5° per minute for the hour hand and 6° per minute for the minute hand, and apply tan(x/2) = (1 − cos x)/sin x.",
        "working": "Step 1: The face repeats every 12 hours. Since 77 = 6·12 + 5, adding 77 h 30 min gives the same picture as adding 5 h 30 min to 1:00, namely 6:30.\nStep 2: Measuring clockwise from twelve, the minute hand is at 30·6° = 180° and the hour hand is at 6·30° + 30·0.5° = 195°. They differ by 15°, which is less than 180°, so the acute angle is θ = 15° (matching the hour hand being half an hour, or 15°, past the six).\nStep 3: With the half-angle identity tan(x/2) = (1 − cos x)/sin x and x = 30°: tan 15° = (1 − √3/2)/(1/2) = 2 − √3.\nStep 4: cot 15° = 1/(2 − √3) = 2 + √3. So tan 15° + cot 15° = 4, and tan²θ + cot²θ = (tan θ + cot θ)² − 2 = 16 − 2 = 14.\nStep 5: Check: (2 − √3)² = 7 − 4√3 and (2 + √3)² = 7 + 4√3, which sum to 14. Using the reflex angle 345° instead would give the same squares, but the acute angle 15° is the intended reading."
      },
      "zh-Hans": {
        "prompt": "一个指针连续转动的12小时制模拟时钟恰好显示凌晨1:00。再经过77小时30分钟后，设时针与分针所成的锐角为θ。求 tan²θ + cot²θ 的值。",
        "hint": "钟面每12小时重复一次，先把77小时对12取余来确定时刻。然后用时针每分钟转0.5°、分针每分钟转6°来算角度，并使用 tan(x/2) = (1 − cos x)/sin x。",
        "working": "第1步：钟面每12小时重复一次。因为 77 = 6·12 + 5，所以再过77小时30分钟与在1:00基础上加5小时30分钟的钟面相同，即6:30。\n第2步：从12点方向顺时针量，分针在 30·6° = 180°，时针在 6·30° + 30·0.5° = 195°。两针相差15°，小于180°，所以锐角 θ = 15°（与时针过6点后走了半小时即15°相符）。\n第3步：用半角公式 tan(x/2) = (1 − cos x)/sin x，取 x = 30°，得 tan 15° = (1 − √3/2)/(1/2) = 2 − √3。\n第4步：cot 15° = 1/(2 − √3) = 2 + √3。于是 tan 15° + cot 15° = 4，tan²θ + cot²θ = (tan θ + cot θ)² − 2 = 16 − 2 = 14。\n第5步：检验：(2 − √3)² = 7 − 4√3，(2 + √3)² = 7 + 4√3，和为14。若误取优角345°，平方后结果相同，但题意应取锐角15°。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "burnsides-lemma",
      "casework"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "정육각형의 여섯 꼭짓점을 각각 빨강, 초록, 파랑 중 한 색으로 칠하되 이웃한 두 꼭짓점은 서로 다른 색이어야 한다. 정육각형을 공간에서 회전하거나 뒤집어서 겹쳐지는 두 칠하기는 같은 것으로 본다. 서로 다른 칠하기는 모두 몇 가지인가?",
        "hint": "먼저 이웃한 꼭짓점이 다른 색인 칠하기의 총수를 구한 뒤, 정육각형의 대칭 12개(회전 6개, 뒤집기 6개) 각각에 대해 변하지 않는 칠하기의 수를 세어 평균을 내세요. 변의 중점을 지나는 대칭축은 이웃한 두 꼭짓점을 맞바꾸는 점에 주목하세요.",
        "working": "1단계: 먼저 꼭짓점 6개를 일렬로 놓은 경로를 색칠합니다. 첫 꼭짓점은 3가지, 나머지 다섯 꼭짓점은 바로 앞 색과 다른 두 색 중에서 고르므로 3·2⁵ = 96가지입니다. 이제 양 끝 색이 같은 경우를 뺍니다. 첫 색을 A로 고정하고, m개의 변을 지난 뒤 끝 색이 A인 경우를 aₘ, 특정한 다른 색 B인 경우를 bₘ이라 두면 a₀=1, b₀=0이고 aₘ₊₁=2bₘ, bₘ₊₁=aₘ+bₘ입니다. 따라서 a₁부터 a₅는 0, 2, 2, 6, 10이고, 첫 색을 3가지로 정할 수 있으므로 양 끝이 같은 경로 색칠은 3·10=30가지입니다. 그러므로 육각형의 올바른 색칠은 96−30=66가지입니다.\n2단계: 회전. 60° 또는 300° 회전에서 변하지 않으려면 6개가 모두 같은 색이어야 하므로 불가능 → 각 0. 120°, 240° 회전은 두 색이 번갈아 나오는 형태(주기 2)라 3·2 = 6가지씩. 180° 회전은 주기 3이며 v0, v1, v2가 서로 달라야 하므로 3! = 6가지. 회전의 합 = 66 + 0 + 6 + 6 + 6 + 0 = 84.\n3단계: 뒤집기. 변의 중점을 지나는 축 3개는 이웃한 두 꼭짓점을 서로 맞바꾸므로 그 둘이 같은 색이어야 해서 불가능 → 0. 마주 보는 꼭짓점을 지나는 축 3개는 v0=a, v1=v5=b, v2=v4=c, v3=d로 놓으면 조건이 a≠b, b≠c, c≠d뿐이므로 b 3가지, a 2가지, c 2가지, d 2가지로 24가지씩, 합 72.\n4단계: 번사이드 보조정리: (84 + 72)/12 = 156/12 = 13.\n5단계: 검산: 두 색만 쓰는 형태 3가지, 한 색을 세 번 쓰는 (3,2,1) 형태 6가지, (2,2,2) 형태 4가지, 합 13으로 일치한다."
      },
      "en": {
        "prompt": "Each of the six vertices of a regular hexagon is coloured red, green or blue so that no two adjacent vertices have the same colour. Two colourings are regarded as the same if one can be turned into the other by rotating or flipping the hexagon in space. How many different colourings are there?",
        "hint": "First count all colourings with adjacent vertices different, then for each of the 12 symmetries of the hexagon (6 rotations, 6 reflections) count the colourings it leaves unchanged and average. Notice what a reflection through edge midpoints does to a pair of adjacent vertices.",
        "working": "Step 1: First colour the six vertices as a path. There are 3 choices for the first vertex and 2 choices for each of the next five, giving 3·2⁵ = 96. Now subtract the cases where the two endpoints have the same colour. Fix the first colour as A; let aₘ count paths whose last colour is A after m edges, and bₘ count paths whose last colour is one specified other colour B. Then a₀=1, b₀=0, and aₘ₊₁=2bₘ, bₘ₊₁=aₘ+bₘ. This gives a₁ through a₅ as 0, 2, 2, 6, 10. There are 3 choices for the first colour, so 3·10=30 paths have matching endpoints. Thus the hexagon has 96−30=66 proper colourings.\nStep 2: Rotations. A rotation by 60° or 300° would need all six vertices the same colour, impossible, so 0 each. Rotations by 120° and 240° force period 2 (two colours alternating): 3·2 = 6 each. The 180° rotation forces period 3, so v0, v1, v2 must be pairwise different (v2 is adjacent to v3 = v0): 3! = 6. Rotation total: 66 + 0 + 6 + 6 + 6 + 0 = 84.\nStep 3: Reflections. The 3 axes through edge midpoints swap two adjacent vertices, forcing equal colours, so 0. The 3 axes through opposite vertices give v0=a, v1=v5=b, v2=v4=c, v3=d with only the conditions a≠b, b≠c, c≠d: 3·2·2·2 = 24 each, total 72.\nStep 4: Burnside's lemma: (84 + 72)/12 = 156/12 = 13.\nStep 5: Check by structure: 3 patterns use only two colours, 6 patterns use colour counts (3,2,1), and 4 patterns use counts (2,2,2), totalling 13, which agrees."
      },
      "zh-Hans": {
        "prompt": "正六边形的六个顶点各涂红、绿、蓝三色之一，使相邻两个顶点颜色不同。若一种涂法经空间中的旋转或翻转后能与另一种重合，则视为同一种。不同的涂法共有多少种？",
        "hint": "先数出相邻顶点颜色不同的涂法总数，再对正六边形的12个对称（6个旋转、6个翻转）分别数出保持不变的涂法个数，取平均。注意过边中点的对称轴会把一对相邻顶点互换。",
        "working": "第1步：先把六个顶点看成一条路径来涂色。第一个顶点有3种选择，后面五个顶点各有两种选择，因此共有 3·2⁵ = 96 种。再减去首尾颜色相同的情况。固定首顶点颜色为 A；令 aₘ 表示走过 m 条边后末端为 A 的路径数，bₘ 表示末端为某个指定的另一种颜色 B 的路径数。初值为 a₀=1、b₀=0，且 aₘ₊₁=2bₘ，bₘ₊₁=aₘ+bₘ。于是 a₁ 到 a₅ 依次为 0、2、2、6、10。首顶点有3种颜色选择，所以首尾同色的路径有 3·10=30 种。因此六边形上的合规涂法有 96−30=66 种。\n第2步：旋转。转60°或300°要求六个顶点同色，不可能，各为0。转120°和240°要求周期为2（两种颜色交替），各 3·2 = 6。转180°要求周期为3，且 v0、v1、v2 两两不同（v2 与 v3 = v0 相邻），共 3! = 6。旋转总和：66 + 0 + 6 + 6 + 6 + 0 = 84。\n第3步：翻转。过边中点的3条轴会互换一对相邻顶点，要求其同色，故为0。过对顶点的3条轴：设 v0=a，v1=v5=b，v2=v4=c，v3=d，条件只有 a≠b，b≠c，c≠d，共 3·2·2·2 = 24，每条轴24种，合计72。\n第4步：伯恩赛德引理：(84 + 72)/12 = 156/12 = 13。\n第5步：检验：只用两种颜色的有3种，颜色数为(3,2,1)的有6种，为(2,2,2)的有4种，合计13，吻合。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "expected-value",
      "geometric-distribution"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "공정한 정육면체 주사위를 눈 1, 2, 3이 각각 한 번 이상 나올 때까지 반복해서 던진다. 던지는 횟수의 기댓값을 구하시오.",
        "hint": "한 번 던져 성공할 확률이 p인 사건을 기다리는 기댓값은 E = 1 + (1−p)E에서 1/p입니다. 이미 나온 목표 눈이 다시 나오는 것은 진전이 아님에 유의하며 '새로운 목표 눈이 처음 나올 때까지'를 세 단계로 나누세요.",
        "working": "1단계: 성공 확률 p인 시행을 처음 성공할 때까지 반복하는 기댓값을 E라 하면, 한 번 던진 뒤 실패하면 같은 상황이 다시 시작되므로 E = 1 + (1−p)E, 즉 E = 1/p.\n2단계: 첫 번째 단계: 아직 아무 목표 눈도 못 봤으므로 1, 2, 3 중 아무거나 나오면 진전이다. p = 3/6 = 1/2, 기댓값 2.\n3단계: 두 번째 단계: 목표 눈 하나를 얻었으므로 남은 두 개 중 하나가 나와야 한다. 이미 나온 눈이나 4, 5, 6은 진전이 아니다. p = 2/6 = 1/3, 기댓값 3.\n4단계: 세 번째 단계: 남은 눈 하나만 필요하므로 p = 1/6, 기댓값 6.\n5단계: 기댓값의 선형성에 의해 총합은 2 + 3 + 6 = 11.\n6단계: 검산: 6/3 + 6/2 + 6/1 = 11. 어느 목표 눈이 먼저 나오는지는 각 단계의 확률에 영향을 주지 않는다."
      },
      "en": {
        "prompt": "A fair six-sided die is rolled repeatedly until each of the faces 1, 2 and 3 has appeared at least once. Find the expected number of rolls.",
        "hint": "Waiting for an event of probability p per roll has expectation 1/p, from E = 1 + (1−p)E. Split the process into three stages, each ending when a new target face first appears; a repeat of an already-seen target face is not progress.",
        "working": "Step 1: If a trial succeeds with probability p and we repeat until the first success, the expectation E satisfies E = 1 + (1−p)E, because after a failure the same situation restarts. Hence E = 1/p.\nStep 2: Stage 1: no target face has been seen, so any of 1, 2, 3 is progress. p = 3/6 = 1/2, expectation 2.\nStep 3: Stage 2: one target is in hand, so we need one of the other two. A repeat of the seen face or a 4, 5, 6 is not progress. p = 2/6 = 1/3, expectation 3.\nStep 4: Stage 3: only one target face remains, so p = 1/6, expectation 6.\nStep 5: By linearity of expectation the total is 2 + 3 + 6 = 11.\nStep 6: Check: 6/3 + 6/2 + 6/1 = 11. Which target face appears first does not change the stage probabilities."
      },
      "zh-Hans": {
        "prompt": "反复掷一枚均匀的六面骰子，直到点数1、2、3每个至少出现一次为止。求掷骰次数的期望值。",
        "hint": "每次成功概率为p的事件，其等待次数的期望为1/p（由 E = 1 + (1−p)E 得到）。把过程分成三个阶段，每个阶段在新的目标点数首次出现时结束；已经出现过的目标点数再次出现不算进展。",
        "working": "第1步：若每次试验成功概率为p，重复直到首次成功，则期望E满足 E = 1 + (1−p)E（失败后情形重新开始），所以 E = 1/p。\n第2步：第一阶段：尚未见到任何目标点数，1、2、3中任一个都算进展。p = 3/6 = 1/2，期望为2。\n第3步：第二阶段：已得到一个目标点数，还需要另外两个之一。已见过的点数或4、5、6都不算进展。p = 2/6 = 1/3，期望为3。\n第4步：第三阶段：只差一个目标点数，p = 1/6，期望为6。\n第5步：由期望的线性性，总期望为 2 + 3 + 6 = 11。\n第6步：检验：6/3 + 6/2 + 6/1 = 11。哪个目标点数先出现不影响各阶段的概率。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "diophantine-equation",
      "modular-arithmetic",
      "counting-integers-in-a-range"
    ],
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "두 수열 a_k = 17k + 4 (k = 0, 1, 2, …)와 b_m = 23m + 9 (m = 0, 1, 2, …)가 있다. 1 이상 9999 이하의 정수 중 두 수열에 모두 나타나는 수는 몇 개인가?",
        "hint": "17k + 4 = 23m + 9를 17k − 23m = 5로 바꾸고, 23을 법으로 17의 역원을 구해 k의 합동식을 얻으세요. 공통 항들이 공차 17·23인 등차수열을 이룬다는 점을 이용해 범위 안의 개수를 세세요.",
        "working": "1단계: 공통 값이면 17k + 4 = 23m + 9, 즉 17k − 23m = 5.\n2단계: 17·19 = 323 = 14·23 + 1이므로 17의 23에 대한 역원은 19이다. 17k ≡ 5 (mod 23)에서 k ≡ 95 ≡ 3 (mod 23), 따라서 k = 3 + 23t.\n3단계: 그러면 m = (17k − 5)/23 = 2 + 17t이다. k, m이 모두 0 이상이려면 t ≥ 0이다(t = −1이면 k < 0). 공통 값은 17(3 + 23t) + 4 = 55 + 391t.\n4단계: 55 + 391t ≤ 9999에서 t ≤ 9944/391 ≈ 25.4이므로 t = 0, 1, …, 25. 즉 26개.\n5단계: 검산: t = 0이면 55 = 17·3 + 4 = 23·2 + 9. t = 25이면 9830 = 17·578 + 4 = 23·427 + 9이고, t = 26이면 10221 > 9999이다. 모든 공통 값이 1 이상이므로 하한 조건도 만족한다."
      },
      "en": {
        "prompt": "Consider the sequences a_k = 17k + 4 for k = 0, 1, 2, … and b_m = 23m + 9 for m = 0, 1, 2, …. How many integers from 1 to 9999 inclusive appear in both sequences?",
        "hint": "Turn 17k + 4 = 23m + 9 into 17k − 23m = 5, find the inverse of 17 modulo 23 to get a congruence for k, and note that the common terms form an arithmetic progression with difference 17·23. Then count how many lie in the range.",
        "working": "Step 1: A common value satisfies 17k + 4 = 23m + 9, i.e. 17k − 23m = 5.\nStep 2: Since 17·19 = 323 = 14·23 + 1, the inverse of 17 modulo 23 is 19. From 17k ≡ 5 (mod 23) we get k ≡ 95 ≡ 3 (mod 23), so k = 3 + 23t.\nStep 3: Then m = (17k − 5)/23 = 2 + 17t. Both k and m must be nonnegative, which requires t ≥ 0 (t = −1 gives k < 0). The common values are 17(3 + 23t) + 4 = 55 + 391t.\nStep 4: 55 + 391t ≤ 9999 gives t ≤ 9944/391 ≈ 25.4, so t = 0, 1, …, 25: that is 26 values.\nStep 5: Check: t = 0 gives 55 = 17·3 + 4 = 23·2 + 9. t = 25 gives 9830 = 17·578 + 4 = 23·427 + 9, while t = 26 gives 10221 > 9999. Every common value is at least 55, so the lower bound is satisfied."
      },
      "zh-Hans": {
        "prompt": "有两个数列：a_k = 17k + 4（k = 0, 1, 2, …）和 b_m = 23m + 9（m = 0, 1, 2, …）。在1到9999（含）的整数中，同时出现在两个数列里的数有多少个？",
        "hint": "把 17k + 4 = 23m + 9 化为 17k − 23m = 5，求17模23的逆元，得到k的同余式，并利用公共项构成公差为17·23的等差数列这一点来数范围内的个数。",
        "working": "第1步：公共值满足 17k + 4 = 23m + 9，即 17k − 23m = 5。\n第2步：因为 17·19 = 323 = 14·23 + 1，所以17模23的逆元是19。由 17k ≡ 5 (mod 23) 得 k ≡ 95 ≡ 3 (mod 23)，故 k = 3 + 23t。\n第3步：于是 m = (17k − 5)/23 = 2 + 17t。k、m都需非负，故 t ≥ 0（t = −1时k < 0）。公共值为 17(3 + 23t) + 4 = 55 + 391t。\n第4步：由 55 + 391t ≤ 9999 得 t ≤ 9944/391 ≈ 25.4，所以 t = 0, 1, …, 25，共26个。\n第5步：检验：t = 0时 55 = 17·3 + 4 = 23·2 + 9；t = 25时 9830 = 17·578 + 4 = 23·427 + 9；t = 26时 10221 > 9999。所有公共值都不小于55，下界也满足。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "random-walk",
      "recursive-probability",
      "system-of-equations"
    ],
    "answer": "115",
    "version": {
      "ko": {
        "prompt": "위치 0, 1, 2, 3, 4, 5가 있고 말 하나가 위치 0에서 출발한다. 위치 0에서는 확률 1/3로 위치 1로 이동하고, 나머지 확률로는 사라진다. 위치 1, 2, 3, 4 각각에서는 확률 1/2로 오른쪽으로 한 칸, 확률 1/4로 왼쪽으로 한 칸 이동하고, 확률 1/4로 사라진다. 위치 5에 도달하면 멈춘다. 이 말이 결국 위치 5에 도달할 확률이 기약분수 m/n일 때, m + n을 구하시오.",
        "hint": "pₙ을 위치 n에서 출발해 5에 도달할 확률이라 하고 p₅ = 1, 사라지면 0으로 둡니다. p₁ = x로 놓고 각 위치의 점화식으로 p₂, p₃, p₄, p₅를 x로 차례로 표현한 뒤 p₅ = 1로 x를 정하세요.",
        "working": "1단계: p₅ = 1이고 사라지는 경우의 기여는 0이다. 위치 0: p₀ = p₁/3. 위치 1~4: pₙ = (1/2)pₙ₊₁ + (1/4)pₙ₋₁, 즉 4pₙ = 2pₙ₊₁ + pₙ₋₁.\n2단계: p₁ = x로 두면 p₀ = x/3. n = 1: 4x = 2p₂ + x/3 → p₂ = 11x/6.\n3단계: n = 2: 4p₂ = 2p₃ + x → 22x/3 − x = 2p₃ → p₃ = 19x/6. n = 3: 4p₃ = 2p₄ + p₂ → 76x/6 − 11x/6 = 2p₄ → p₄ = 65x/12.\n4단계: n = 4: 4p₄ = 2·1 + p₃ → 65x/3 − 19x/6 = 2 → 111x/6 = 2 → x = 12/111 = 4/37.\n5단계: p₀ = x/3 = 4/111. 이는 기약분수이므로 m + n = 4 + 111 = 115.\n6단계: 검산: p₁ = 12/111, p₂ = 22/111, p₃ = 38/111, p₄ = 65/111로 모든 식이 성립한다(예: 4p₄ = 260/111 = 2 + 38/111). 사라지는 경우를 '되돌아가는' 경우로 오해하지 않도록 주의."
      },
      "en": {
        "prompt": "A token starts at position 0 on the positions 0, 1, 2, 3, 4, 5. From position 0 it moves to position 1 with probability 1/3 and otherwise disappears. From each of positions 1, 2, 3, 4 it moves one step right with probability 1/2, one step left with probability 1/4, and disappears with probability 1/4. It stops once it reaches position 5. The probability that it eventually reaches position 5 is m/n in lowest terms. Find m + n.",
        "hint": "Let pₙ be the probability of reaching 5 from position n, with p₅ = 1 and disappearance contributing 0. Set p₁ = x, use the recurrences to express p₂, p₃, p₄, p₅ in terms of x in turn, and then use p₅ = 1 to find x.",
        "working": "Step 1: p₅ = 1 and disappearing contributes 0. At position 0: p₀ = p₁/3. At positions 1–4: pₙ = (1/2)pₙ₊₁ + (1/4)pₙ₋₁, i.e. 4pₙ = 2pₙ₊₁ + pₙ₋₁.\nStep 2: Let p₁ = x, so p₀ = x/3. For n = 1: 4x = 2p₂ + x/3, giving p₂ = 11x/6.\nStep 3: For n = 2: 4p₂ = 2p₃ + x gives 22x/3 − x = 2p₃, so p₃ = 19x/6. For n = 3: 4p₃ = 2p₄ + p₂ gives 76x/6 − 11x/6 = 2p₄, so p₄ = 65x/12.\nStep 4: For n = 4: 4p₄ = 2·1 + p₃, so 65x/3 − 19x/6 = 2, i.e. 111x/6 = 2 and x = 12/111 = 4/37.\nStep 5: p₀ = x/3 = 4/111, which is in lowest terms, so m + n = 4 + 111 = 115.\nStep 6: Check: p₁ = 12/111, p₂ = 22/111, p₃ = 38/111, p₄ = 65/111 satisfy every equation (for instance 4p₄ = 260/111 = 2 + 38/111). Disappearing must not be treated as a step back."
      },
      "zh-Hans": {
        "prompt": "在位置0、1、2、3、4、5上，一个棋子从位置0出发。在位置0时，它以1/3的概率移到位置1，否则消失。在位置1、2、3、4中的每一处，它以1/2的概率向右移一格，以1/4的概率向左移一格，以1/4的概率消失。一旦到达位置5就停止。棋子最终到达位置5的概率化为最简分数 m/n，求 m + n。",
        "hint": "设 pₙ 为从位置n出发最终到达5的概率，p₅ = 1，消失的情形贡献0。令 p₁ = x，用递推关系依次把 p₂、p₃、p₄、p₅ 用x表示，再由 p₅ = 1 解出x。",
        "working": "第1步：p₅ = 1，消失的情形贡献0。位置0：p₀ = p₁/3。位置1～4：pₙ = (1/2)pₙ₊₁ + (1/4)pₙ₋₁，即 4pₙ = 2pₙ₊₁ + pₙ₋₁。\n第2步：令 p₁ = x，则 p₀ = x/3。n = 1：4x = 2p₂ + x/3，得 p₂ = 11x/6。\n第3步：n = 2：4p₂ = 2p₃ + x，即 22x/3 − x = 2p₃，得 p₃ = 19x/6。n = 3：4p₃ = 2p₄ + p₂，即 76x/6 − 11x/6 = 2p₄，得 p₄ = 65x/12。\n第4步：n = 4：4p₄ = 2·1 + p₃，即 65x/3 − 19x/6 = 2，也就是 111x/6 = 2，x = 12/111 = 4/37。\n第5步：p₀ = x/3 = 4/111，已是最简分数，所以 m + n = 4 + 111 = 115。\n第6步：检验：p₁ = 12/111，p₂ = 22/111，p₃ = 38/111，p₄ = 65/111 满足所有方程（例如 4p₄ = 260/111 = 2 + 38/111）。注意不要把“消失”当作“退一步”。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "law-of-cosines",
      "triangle-area",
      "triangle-inequality"
    ],
    "answer": "180",
    "version": {
      "ko": {
        "prompt": "서로 합동이 아닌 두 삼각형이 있다. 두 삼각형 모두 두 변의 길이가 4와 7이고, 넓이가 같다. 각 삼각형의 나머지 한 변의 길이는 양의 정수이다. 이 공통 넓이의 제곱을 구하여라.",
        "hint": "넓이가 (1/2)·4·7·sin(끼인각)이므로, 넓이가 같고 합동이 아니려면 두 끼인각의 합이 얼마여야 하는지부터 정하세요. 그러면 두 제3변의 제곱의 합이 바로 나옵니다.",
        "working": "1단계: 넓이 = (1/2)(4)(7) sin θ = 14 sin θ. sin 값이 같은 두 끼인각은 같거나 서로 보각(합 180°)이다. 같은 각이면 두 삼각형이 합동이므로, 합동이 아니려면 두 각 θ, 180°−θ여야 하고 cos 값은 부호만 반대이다.\n2단계: 제3변을 x, y라 하면 코사인법칙에서 x² = 65 − 56cos θ, y² = 65 + 56cos θ. 더하면 x² + y² = 130.\n3단계: 삼각형 부등식에서 3 < x, y < 11이다. 130 ≡ 2 (mod 8)이고 제곱수의 8로 나눈 나머지는 0, 1, 4뿐이므로 둘 다 홀수여야 한다(나머지 1+1). 범위 안의 홀수 5, 7, 9의 제곱 25, 49, 81 중 합이 130인 쌍은 49 + 81뿐이다. 경계 (3, 11)은 3² + 11² = 130이지만 4와 7로 만든 삼각형이 찌그러져 버리므로(3 = 7−4, 11 = 7+4) 제외한다.\n4단계: x = 7이면 49 = 65 − 56cos θ에서 cos θ = 2/7. y² = 65 + 16 = 81로 y = 9가 되어 일치한다. cos θ ≠ 0이므로 x ≠ y이고 두 삼각형은 합동이 아니다.\n5단계: sin²θ = 1 − 4/49 = 45/49. 넓이² = 196 · 45/49 = 180.\n검산: 넓이 = 6√5이고 제곱은 180. 다른 쪽 삼각형도 같은 sin θ를 가지므로 넓이가 같다."
      },
      "en": {
        "prompt": "Two non-congruent triangles each have two sides of lengths 4 and 7, and they have equal area. The third side of each triangle has a positive integer length. Find the square of their common area.",
        "hint": "The area is (1/2)·4·7·sin(included angle). Decide what the two included angles must add up to when the areas match but the triangles differ, and a relation between the two third sides follows immediately.",
        "working": "Step 1: Area = (1/2)(4)(7) sin θ = 14 sin θ. Two angles with equal sine are equal or supplementary. Equal angles would give congruent triangles, so the angles are θ and 180° − θ, and their cosines differ only in sign.\nStep 2: Let the third sides be x and y. The law of cosines gives x² = 65 − 56 cos θ and y² = 65 + 56 cos θ. Adding: x² + y² = 130.\nStep 3: The triangle inequality gives 3 < x, y < 11. Since 130 ≡ 2 (mod 8) and square residues mod 8 are only 0, 1, 4, both lengths must be odd (residues 1 + 1). Among the odd values 5, 7, 9 the squares 25, 49, 81 contain exactly one pair summing to 130: 49 + 81. The boundary pair (3, 11) also has 3² + 11² = 130 but is excluded, because 3 = 7 − 4 and 11 = 7 + 4 would make the triangle degenerate.\nStep 4: With x = 7, 49 = 65 − 56 cos θ gives cos θ = 2/7. Then y² = 65 + 16 = 81, so y = 9, consistent. Since cos θ ≠ 0 we have x ≠ y, so the triangles are not congruent.\nStep 5: sin²θ = 1 − 4/49 = 45/49, so area² = 196 · 45/49 = 180.\nCheck: the area is 6√5, whose square is 180. The other triangle has the same sin θ, hence the same area."
      },
      "zh-Hans": {
        "prompt": "有两个互不全等的三角形,每个三角形都有两边长为4和7,且两者面积相等。每个三角形的第三边长都是正整数。求它们公共面积的平方。",
        "hint": "面积等于 (1/2)·4·7·sin(夹角)。先确定:面积相等而三角形不同时,两个夹角之和必须是多少,由此马上得到两条第三边的关系。",
        "working": "第1步:面积 = (1/2)(4)(7) sin θ = 14 sin θ。正弦值相等的两个角,要么相等,要么互补。角相等则两三角形全等,所以两角为 θ 与 180° − θ,它们的余弦值只差一个符号。\n第2步:设两条第三边为 x、y。由余弦定理得 x² = 65 − 56cos θ,y² = 65 + 56cos θ。相加得 x² + y² = 130。\n第3步:由三角形不等式,3 < x, y < 11。因为 130 ≡ 2 (mod 8),而平方数模8只能是 0、1、4,所以两边必须都是奇数(余数 1+1)。在奇数 5、7、9 中,平方 25、49、81 里只有 49 + 81 = 130。边界组合 (3, 11) 虽然也满足 3² + 11² = 130,但 3 = 7 − 4、11 = 7 + 4 会使三角形退化,必须排除。\n第4步:取 x = 7,则 49 = 65 − 56cos θ,得 cos θ = 2/7。于是 y² = 65 + 16 = 81,y = 9,与前面一致。因 cos θ ≠ 0,故 x ≠ y,两三角形不全等。\n第5步:sin²θ = 1 − 4/49 = 45/49,面积² = 196 · 45/49 = 180。\n检验:面积为 6√5,平方为 180。另一三角形的 sin θ 相同,所以面积相等。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "complex-number",
      "triangle-area",
      "optimization"
    ],
    "answer": "100",
    "version": {
      "ko": {
        "prompt": "복소수 z에 대하여 복소평면의 세 점 3z + 7 − i, (1 + 2i)z + 7 − i, (1 − 2i)z + 7 − i가 삼각형의 세 꼭짓점이고, |2z − 3 + 4i| = 5를 만족한다. 이 삼각형의 넓이의 최댓값을 구하여라.",
        "hint": "세 점에 z를 곱하고 같은 수를 더하는 변환이 넓이를 어떻게 바꾸는지 먼저 보세요. 더하는 상수는 넓이에 영향이 없습니다. 그러면 |z|의 최댓값만 구하면 됩니다.",
        "working": "1단계: 꼭짓점 3, 1 + 2i, 1 − 2i가 이루는 기준 삼각형은 x = 1 위의 세로 밑변 길이 4, 꼭짓점 3까지의 높이 2이므로 넓이 4이다.\n2단계: 모든 점에 z를 곱하면 길이가 |z|배, 넓이가 |z|²배가 된다. 같은 상수 7 − i를 더하는 것은 평행이동이라 넓이가 변하지 않는다. 따라서 넓이 = 4|z|².\n3단계: 조건 |2z − 3 + 4i| = 5는 |z − (3 − 4i)/2| = 5/2, 즉 중심 (3 − 4i)/2, 반지름 5/2인 원이다. 중심의 크기는 5/2이다.\n4단계: 원점에서 가장 먼 원 위의 점은 원점과 중심을 잇는 직선 위에서 중심 너머에 있으며, 그때 |z| = 5/2 + 5/2 = 5이다. 그 점은 z = 3 − 4i이다. 반대로 원점도 이 원 위에 있어서(중심 거리 = 반지름) z = 0이면 삼각형이 한 점으로 무너지고 넓이는 0이다. 따라서 최댓값 쪽은 원점이 아니라 가장 먼 점이다.\n5단계: 최대 넓이 = 4 · 25 = 100.\n검산: z = 3 − 4i이면 |2z − 3 + 4i| = |3 − 4i| = 5로 조건을 만족하고, 넓이는 4|3 − 4i|² = 100이다."
      },
      "en": {
        "prompt": "For a complex number z, the points 3z + 7 − i, (1 + 2i)z + 7 − i and (1 − 2i)z + 7 − i are the vertices of a triangle in the complex plane, and |2z − 3 + 4i| = 5. Find the maximum possible area of the triangle.",
        "hint": "See how multiplying three points by z and then adding the same number changes the area. The added constant does not matter, so only the largest possible |z| has to be found.",
        "working": "Step 1: The base triangle with vertices 3, 1 + 2i, 1 − 2i has a vertical side of length 4 on the line x = 1 and its third vertex 2 units away, so its area is 4.\nStep 2: Multiplying every point by z scales lengths by |z| and area by |z|². Adding the same constant 7 − i is a translation and leaves area unchanged. So area = 4|z|².\nStep 3: |2z − 3 + 4i| = 5 means |z − (3 − 4i)/2| = 5/2: a circle with centre (3 − 4i)/2, whose modulus is 5/2, and radius 5/2.\nStep 4: The point of the circle farthest from the origin lies on the line through the origin and the centre, beyond the centre, so max |z| = 5/2 + 5/2 = 5, attained at z = 3 − 4i. The origin lies on this circle, but z = 0 is excluded because the three points would coincide and would not form a triangle; it does not affect the maximum.\nStep 5: Maximum area = 4 · 25 = 100.\nCheck: for z = 3 − 4i, |2z − 3 + 4i| = |3 − 4i| = 5, so the condition holds, and the area is 4|3 − 4i|² = 100."
      },
      "zh-Hans": {
        "prompt": "设复数 z 使得复平面上的三点 3z + 7 − i、(1 + 2i)z + 7 − i、(1 − 2i)z + 7 − i 是一个三角形的三个顶点,并且 |2z − 3 + 4i| = 5。求这个三角形面积的最大值。",
        "hint": "先看把三个点同乘 z、再加上同一个数,会如何改变面积。所加的常数不影响面积,于是只需求 |z| 的最大值。",
        "working": "第1步:基准三角形的顶点 3、1 + 2i、1 − 2i:在直线 x = 1 上有一条长为 4 的竖直边,第三个顶点到它的距离为 2,所以面积为 4。\n第2步:每个点同乘 z,长度放大 |z| 倍,面积放大 |z|² 倍;再加同一个常数 7 − i 只是平移,面积不变。所以面积 = 4|z|²。\n第3步:|2z − 3 + 4i| = 5 即 |z − (3 − 4i)/2| = 5/2,是圆心为 (3 − 4i)/2(模为 5/2)、半径为 5/2 的圆。\n第4步:圆上离原点最远的点在原点与圆心连线上、圆心的另一侧,故 |z| 最大为 5/2 + 5/2 = 5,在 z = 3 − 4i 取得。特殊情形:原点本身在此圆上(圆心到原点的距离等于半径),z = 0 时三角形退化,面积为 0,那是最小值而非最大值。\n第5步:最大面积 = 4 · 25 = 100。\n检验:z = 3 − 4i 时 |2z − 3 + 4i| = |3 − 4i| = 5,条件成立,面积为 4|3 − 4i|² = 100。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "modular-arithmetic",
      "divisibility",
      "sum-of-factors"
    ],
    "answer": "365",
    "version": {
      "ko": {
        "prompt": "2 이상 100 이하의 정수 m 중에서 다음 조건을 만족하는 것을 모두 찾아 그 합을 구하여라. k = 0, 1, 2, …, m − 1에 대해 181k를 m으로 나눈 나머지를 차례로 쓰면 각 나머지가 바로 앞의 것보다 항상 더 크다.",
        "hint": "나머지는 0부터 m − 1까지의 값뿐이고, 그런 값을 m개 순서대로 늘어놓아야 한다는 점을 보세요. 그러면 k = 1일 때의 나머지가 무엇이어야 하는지 정해집니다.",
        "working": "1단계: k = 0, …, m − 1에 대해 m개의 나머지가 있고, 가능한 값은 0, 1, …, m − 1의 m가지뿐이다. 순증가하려면 서로 다르므로 나머지는 정확히 0, 1, 2, …, m − 1이어야 한다.\n2단계: 특히 k = 1의 나머지는 1이어야 하므로 181 ≡ 1 (mod m), 즉 m은 180의 약수이다.\n3단계: 거꾸로 m이 180의 약수이면 181k ≡ k (mod m)이고, 0 ≤ k ≤ m − 1이므로 나머지는 k 자체라서 순증가한다. m = 2도 0, 1로 성립한다.\n4단계: 180 = 2² × 3² × 5이므로 약수의 합은 (1 + 2 + 4)(1 + 3 + 9)(1 + 5) = 7 × 13 × 6 = 546.\n5단계: 범위 2 ≤ m ≤ 100에서 1과 180을 제외해야 한다(90은 100 이하라서 포함). 따라서 합 = 546 − 1 − 180 = 365.\n검산: 약수 2, 3, 4, 5, 6, 9, 10, 12, 15, 18, 20, 30, 36, 45, 60, 90을 직접 더하면 365이다."
      },
      "en": {
        "prompt": "Find the sum of all integers m with 2 ≤ m ≤ 100 for which the following holds: when the remainders of 181k upon division by m are listed for k = 0, 1, 2, …, m − 1, every remainder is strictly larger than the one before it.",
        "hint": "The remainders can only take the values 0 through m − 1, and there are exactly m of them in the list. Use that to decide what the remainder at k = 1 must be.",
        "working": "Step 1: There are m remainders (k = 0, …, m − 1) and only m possible values 0, 1, …, m − 1. Strict increase forces them to be distinct, so the list is exactly 0, 1, 2, …, m − 1.\nStep 2: In particular the remainder at k = 1 is 1, so 181 ≡ 1 (mod m), i.e. m divides 180.\nStep 3: Conversely, if m divides 180 then 181k ≡ k (mod m), and for 0 ≤ k ≤ m − 1 the remainder is k itself, which is strictly increasing. m = 2 works with 0, 1.\nStep 4: 180 = 2² × 3² × 5, so the sum of its divisors is (1 + 2 + 4)(1 + 3 + 9)(1 + 5) = 7 × 13 × 6 = 546.\nStep 5: The range 2 ≤ m ≤ 100 removes the divisors 1 and 180 (90 stays). Sum = 546 − 1 − 180 = 365.\nCheck: adding the divisors 2, 3, 4, 5, 6, 9, 10, 12, 15, 18, 20, 30, 36, 45, 60, 90 directly gives 365."
      },
      "zh-Hans": {
        "prompt": "求所有满足 2 ≤ m ≤ 100 的整数 m 之和,其中 m 需满足:对 k = 0, 1, 2, …, m − 1,依次写出 181k 除以 m 的余数,每个余数都严格大于前一个余数。",
        "hint": "余数只能取 0 到 m − 1 这些值,而列表里恰好有 m 个余数。据此判断 k = 1 时的余数必须是多少。",
        "working": "第1步:k = 0, …, m − 1 共有 m 个余数,可取的值只有 0, 1, …, m − 1 共 m 个。严格递增意味着互不相同,所以这个列表恰好是 0, 1, 2, …, m − 1。\n第2步:特别地,k = 1 时的余数为 1,故 181 ≡ 1 (mod m),即 m 整除 180。\n第3步:反过来,若 m 整除 180,则 181k ≡ k (mod m),当 0 ≤ k ≤ m − 1 时余数就是 k 本身,严格递增。m = 2 时余数为 0, 1,也成立。\n第4步:180 = 2² × 3² × 5,约数之和为 (1 + 2 + 4)(1 + 3 + 9)(1 + 5) = 7 × 13 × 6 = 546。\n第5步:范围 2 ≤ m ≤ 100 要去掉约数 1 和 180(90 保留)。和 = 546 − 1 − 180 = 365。\n检验:直接把约数 2, 3, 4, 5, 6, 9, 10, 12, 15, 18, 20, 30, 36, 45, 60, 90 相加,结果为 365。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "trigonometry",
      "logarithm",
      "counting-intersections"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "방정식 log₂ x + sin(πx) = 0을 만족하는 양의 실수 x는 모두 몇 개인가?",
        "hint": "sin(πx)는 −1과 1 사이이므로 log₂ x도 그 범위에 있어야 합니다. 먼저 x의 범위를 좁힌 다음, 구간마다 두 함수의 증감과 오목·볼록을 비교해 근의 개수를 세세요.",
        "working": "1단계: log₂ x = −sin(πx)이므로 −1 ≤ log₂ x ≤ 1, 즉 1/2 ≤ x ≤ 2이다. 이 범위 밖에서는 x < 1/2이면 log₂ x < −1 ≤ −sin(πx)이므로 해가 없고, x > 2이면 log₂ x > 1 ≥ −sin(πx)이므로 역시 해가 없다. h(x) = log₂ x + sin(πx)로 둔다.\n2단계: 구간 [1/2, 1]. sin(πx)와 log₂ x는 모두 이 구간에서 오목이므로 h도 오목이다. h(1/2) = −1 + 1 = 0, h(1) = 0 + 0 = 0이고 h(3/4) = sin(3π/4) + log₂(3/4) ≈ 0.707 − 0.415 > 0이다. 두 끝점에서 0인 엄격한 오목함수는 그 사이에서 양수이므로 이 구간의 근은 x = 1/2과 x = 1 둘뿐이다.\n3단계: 구간 (1, 3/2]. u = x − 1 ∈ (0, 1/2]라 하면 sin(πx) = −sin(πu) ≤ −2u(오목이므로 sin(πu) ≥ 2u). 한편 log₂(1 + u) < 2u이다(2^(2u) > 1 + u: v = 2u일 때 2^v ≥ 1 + v ln 2 > 1 + v/2). 따라서 h < 0이고 근이 없다.\n4단계: 구간 [3/2, 2]. sin(πx)는 −1에서 0으로 증가하고 log₂ x도 증가하므로 h는 순증가한다. h(3/2) = −1 + log₂ 1.5 ≈ −0.415 < 0, h(2) = 1 > 0이므로 근이 정확히 하나 있다(약 1.715).\n5단계: x = 1은 2단계에서만 센다. 총 근의 개수 = 1/2, 1, 그리고 (3/2, 2) 안의 근 하나 = 3.\n검산: h(1/2) = h(1) = 0이고 h(1.7) ≈ −0.043, h(1.72) ≈ +0.013이므로 세 번째 근이 1.7과 1.72 사이에 있다."
      },
      "en": {
        "prompt": "How many positive real numbers x satisfy log₂ x + sin(πx) = 0?",
        "hint": "Since sin(πx) lies between −1 and 1, log₂ x must too. Narrow the range of x first, then on each piece compare how the two functions rise, fall and bend to count the roots.",
        "working": "Step 1: The equation says log₂ x = −sin(πx), so −1 ≤ log₂ x ≤ 1, i.e. 1/2 ≤ x ≤ 2. Outside: if x < 1/2 then log₂ x < −1 ≤ −sin(πx), and if x > 2 then log₂ x > 1 ≥ −sin(πx), so there are no solutions. Let h(x) = log₂ x + sin(πx).\nStep 2: On [1/2, 1] both sin(πx) and log₂ x are concave, so h is concave. h(1/2) = −1 + 1 = 0, h(1) = 0 + 0 = 0, and h(3/4) = sin(3π/4) + log₂(3/4) ≈ 0.707 − 0.415 > 0. A strictly concave function that vanishes at both endpoints is positive strictly between them, so the only roots here are x = 1/2 and x = 1.\nStep 3: On (1, 3/2], put u = x − 1 ∈ (0, 1/2]. Then sin(πx) = −sin(πu) ≤ −2u (by concavity, sin(πu) ≥ 2u), while log₂(1 + u) < 2u (equivalent to 2^(2u) > 1 + u; with v = 2u, 2^v ≥ 1 + v ln 2 > 1 + v/2). So h < 0 and there is no root.\nStep 4: On [3/2, 2], sin(πx) increases from −1 to 0 and log₂ x also increases, so h is strictly increasing. h(3/2) = −1 + log₂ 1.5 ≈ −0.415 < 0 and h(2) = 1 > 0, so there is exactly one root (about 1.715).\nStep 5: x = 1 is counted only once, in Step 2. Total roots: 1/2, 1, and one in (3/2, 2), so 3.\nCheck: h(1/2) = h(1) = 0, and h(1.7) ≈ −0.043 while h(1.72) ≈ +0.013, so the third root lies between 1.7 and 1.72."
      },
      "zh-Hans": {
        "prompt": "满足 log₂ x + sin(πx) = 0 的正实数 x 一共有多少个?",
        "hint": "因为 sin(πx) 介于 −1 和 1 之间,所以 log₂ x 也必须如此。先缩小 x 的范围,再在每一段上比较两个函数的增减与凹凸,来数根的个数。",
        "working": "第1步:方程即 log₂ x = −sin(πx),所以 −1 ≤ log₂ x ≤ 1,即 1/2 ≤ x ≤ 2。范围之外:x < 1/2 时 log₂ x < −1 ≤ −sin(πx);x > 2 时 log₂ x > 1 ≥ −sin(πx),均无解。记 h(x) = log₂ x + sin(πx)。\n第2步:在 [1/2, 1] 上 sin(πx) 与 log₂ x 都是凹函数,所以 h 是凹函数。h(1/2) = −1 + 1 = 0,h(1) = 0 + 0 = 0,h(3/4) = sin(3π/4) + log₂(3/4) ≈ 0.707 − 0.415 > 0。两端点处为 0 的严格凹函数在两端点之间严格为正,所以此段的根只有 x = 1/2 和 x = 1。\n第3步:在 (1, 3/2] 上令 u = x − 1 ∈ (0, 1/2]。则 sin(πx) = −sin(πu) ≤ −2u(由凹性 sin(πu) ≥ 2u),而 log₂(1 + u) < 2u(等价于 2^(2u) > 1 + u;令 v = 2u,则 2^v ≥ 1 + v ln 2 > 1 + v/2)。所以 h < 0,此段无根。\n第4步:在 [3/2, 2] 上 sin(πx) 由 −1 增到 0,log₂ x 也递增,所以 h 严格递增。h(3/2) = −1 + log₂ 1.5 ≈ −0.415 < 0,h(2) = 1 > 0,故恰有一个根(约 1.715)。\n第5步:x = 1 只在第2步计一次。根共有 1/2、1,以及 (3/2, 2) 内的一个,共 3 个。\n检验:h(1/2) = h(1) = 0,且 h(1.7) ≈ −0.043,h(1.72) ≈ +0.013,所以第三个根在 1.7 与 1.72 之间。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "equilateral-triangle",
      "transformation",
      "circle"
    ],
    "answer": "49",
    "version": {
      "ko": {
        "prompt": "점 O를 공통 중심으로 하는 세 개의 동심원의 반지름이 3, 5, 8이다. 정삼각형의 세 꼭짓점이 각각 서로 다른 원 위에 하나씩 놓여 있다. 이 정삼각형의 한 변의 길이를 s라 할 때 s²을 구하여라.",
        "hint": "반지름 3인 원 위의 꼭짓점을 중심으로 60° 회전시켜 다른 두 꼭짓점이 서로 겹치게 해 보세요. O의 상이 생기는데, 3 + 5 = 8이라는 사실이 그 상의 위치를 정해 줍니다.",
        "working": "1단계: 반지름 3, 5, 8인 원 위의 꼭짓점을 각각 P, Q, R이라 하자. P를 중심으로 60° 회전하여 Q를 R로 보낸다(정삼각형이므로 가능하다). O의 상을 O′이라 한다.\n2단계: PO = PO′ = 3이고 ∠OPO′ = 60°이므로 삼각형 POO′은 한 변이 3인 정삼각형이고 OO′ = 3. 또 회전은 길이를 보존하므로 RO′ = QO = 5.\n3단계: OO′ + O′R = 3 + 5 = 8 = OR이므로 삼각형 부등식이 등호이다. 즉 O′은 선분 OR 위에 있다(그렇지 않으면 OR < 8이 되어 모순).\n4단계: O′은 O와 R 사이에 있고 ∠PO′O = 60°이므로 ∠PO′R = 180° − 60° = 120°.\n5단계: 삼각형 PO′R에서 PO′ = 3, O′R = 5이므로 코사인법칙으로 s² = PR² = 3² + 5² − 2 · 3 · 5 · cos 120° = 9 + 25 + 15 = 49.\n검산: s = 7. O가 외접원 위의 호 PQ 위에 놓인 경우 톨레미 정리에서 OR · s = (OP + OQ) · s, 곧 8 = 3 + 5가 성립해 일관된다. 그리고 3² + 5² + 3 · 5 = 49로 PQ = 7도 확인된다."
      },
      "en": {
        "prompt": "Three concentric circles centred at a point O have radii 3, 5 and 8. An equilateral triangle has one vertex on each circle. Let s be its side length. Find s².",
        "hint": "Rotate by 60° about the vertex on the radius-3 circle so that the other two vertices swap roles. This produces an image of O, and the fact that 3 + 5 = 8 pins down where that image sits.",
        "working": "Step 1: Call the vertices on the circles of radius 3, 5, 8 P, Q, R. Rotate about P through 60° so that Q goes to R (possible since PQR is equilateral). Let O′ be the image of O.\nStep 2: PO = PO′ = 3 and the angle between them is 60°, so triangle POO′ is equilateral and OO′ = 3. The rotation preserves lengths, so RO′ = QO = 5.\nStep 3: OO′ + O′R = 3 + 5 = 8 = OR, so the triangle inequality is an equality: O′ lies on segment OR (otherwise OR would be shorter than 8).\nStep 4: Since O′ lies between O and R and ∠PO′O = 60°, we get ∠PO′R = 180° − 60° = 120°.\nStep 5: In triangle PO′R with PO′ = 3 and O′R = 5, the law of cosines gives s² = PR² = 3² + 5² − 2 · 3 · 5 · cos 120° = 9 + 25 + 15 = 49.\nCheck: s = 7. With O on the arc PQ of the circumcircle, Ptolemy gives OR · s = (OP + OQ) · s, i.e. 8 = 3 + 5, which is consistent. Also 3² + 5² + 3 · 5 = 49 confirms PQ = 7."
      },
      "zh-Hans": {
        "prompt": "以点 O 为公共圆心的三个同心圆,半径分别为 3、5、8。一个正三角形的三个顶点分别落在这三个圆上,每圆一个。设其边长为 s,求 s²。",
        "hint": "以半径为3的圆上的那个顶点为中心旋转60°,使另外两个顶点互换位置。这会得到 O 的像点,而 3 + 5 = 8 这个事实决定了该像点的位置。",
        "working": "第1步:记半径为 3、5、8 的圆上的顶点分别为 P、Q、R。以 P 为中心旋转 60°,使 Q 变到 R(因为 PQR 是正三角形,这是可行的)。设 O 的像为 O′。\n第2步:PO = PO′ = 3,夹角为 60°,所以三角形 POO′ 是正三角形,OO′ = 3。旋转保持长度,所以 RO′ = QO = 5。\n第3步:OO′ + O′R = 3 + 5 = 8 = OR,三角形不等式取等号,所以 O′ 在线段 OR 上(否则 OR 会小于 8)。\n第4步:O′ 在 O 与 R 之间,且 ∠PO′O = 60°,所以 ∠PO′R = 180° − 60° = 120°。\n第5步:在三角形 PO′R 中,PO′ = 3,O′R = 5,由余弦定理 s² = PR² = 3² + 5² − 2 · 3 · 5 · cos 120° = 9 + 25 + 15 = 49。\n检验:s = 7。O 位于外接圆的弧 PQ 上时,由托勒密定理 OR · s = (OP + OQ) · s,即 8 = 3 + 5,一致。另外 3² + 5² + 3 · 5 = 49,也验证了 PQ = 7。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2025 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
