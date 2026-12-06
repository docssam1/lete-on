// GFIELD-authored, item-specific analogous practice linked to 2022 AMC 10B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "12",
    "tags": [
      "custom-operation",
      "absolute-value"
    ],
    "version": {
      "ko": {
        "prompt": "두 실수 a, b에 대하여 연산 ★을 a ★ b = |a − 2b| + b 로 정의한다. x ★ 3 = 7 을 만족하는 모든 실수 x의 합은 얼마인가?",
        "hint": "x ★ 3 에 a = x, b = 3 을 대입해 보세요. 절댓값이 한쪽에 혼자 남도록 정리하면 두 경우로 나뉩니다.",
        "working": "1단계: a = x, b = 3 을 대입하면 |x − 6| + 3 = 7 이다. 2단계: |x − 6| = 4 이므로 x − 6 = 4 또는 x − 6 = −4, 즉 x = 10 또는 x = 2 이다. 3단계: 검산하면 x = 10일 때 |10 − 6| + 3 = 7, x = 2일 때 |2 − 6| + 3 = 7 로 둘 다 성립한다. 따라서 합은 10 + 2 = 12 이다. 답: 12."
      },
      "en": {
        "prompt": "For real numbers a and b, define the operation ★ by a ★ b = |a − 2b| + b. What is the sum of all real numbers x that satisfy x ★ 3 = 7?",
        "hint": "Substitute a = x and b = 3. Isolate the absolute value on one side and split into two cases.",
        "working": "Step 1: With a = x and b = 3 the equation becomes |x − 6| + 3 = 7. Step 2: Then |x − 6| = 4, so x − 6 = 4 or x − 6 = −4, giving x = 10 or x = 2. Step 3: Check: for x = 10, |10 − 6| + 3 = 7; for x = 2, |2 − 6| + 3 = 7. Both work. The sum is 10 + 2 = 12. Answer: 12."
      },
      "zh-Hans": {
        "prompt": "对实数 a、b，定义运算 ★ 为 a ★ b = |a − 2b| + b。满足 x ★ 3 = 7 的所有实数 x 之和是多少？",
        "hint": "把 a = x，b = 3 代入，先把绝对值单独留在一边，再分两种情况讨论。",
        "working": "第1步：代入 a = x，b = 3，得 |x − 6| + 3 = 7。第2步：于是 |x − 6| = 4，所以 x − 6 = 4 或 x − 6 = −4，即 x = 10 或 x = 2。第3步：检验：x = 10 时 |10 − 6| + 3 = 7；x = 2 时 |2 − 6| + 3 = 7，两者都成立。因此和为 10 + 2 = 12。答案：12。"
      }
    }
  },
  {
    "number": 2,
    "answer": "120",
    "tags": [
      "rhombus",
      "pythagorean-theorem",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 13인 마름모의 한 대각선의 길이가 10이다. 이 마름모의 넓이는 얼마인가?",
        "hint": "마름모의 두 대각선은 서로를 수직이등분합니다. 대각선이 만드는 직각삼각형을 찾아 보세요.",
        "working": "1단계: 두 대각선은 수직으로 서로를 이등분하므로, 대각선 반쪽 5와 다른 대각선의 반쪽 h, 그리고 변 13이 직각삼각형을 이룬다. 2단계: 피타고라스 정리에 의해 5² + h² = 13² 이므로 h² = 169 − 25 = 144, h = 12 이다. 따라서 다른 대각선의 길이는 24이다. 3단계: 마름모의 넓이는 (대각선 곱) ÷ 2 = (10 × 24) ÷ 2 = 120 이다. 검산: 네 개의 직각삼각형 넓이 4 × (5 × 12 ÷ 2) = 120 으로 일치한다. 답: 120."
      },
      "en": {
        "prompt": "A rhombus has side length 13, and one of its diagonals has length 10. What is the area of the rhombus?",
        "hint": "The diagonals of a rhombus bisect each other at right angles. Look for the right triangles they form.",
        "working": "Step 1: The diagonals meet at right angles and bisect each other, so half of the given diagonal (5), half of the other diagonal (h), and the side 13 form a right triangle. Step 2: By the Pythagorean theorem, 5² + h² = 13², so h² = 169 − 25 = 144 and h = 12. The other diagonal is 24. Step 3: The area is (product of diagonals) ÷ 2 = (10 × 24) ÷ 2 = 120. Check: four right triangles of area 5 × 12 ÷ 2 = 30 each give 4 × 30 = 120. Answer: 120."
      },
      "zh-Hans": {
        "prompt": "一个菱形的边长为 13，其中一条对角线长为 10。这个菱形的面积是多少？",
        "hint": "菱形的两条对角线互相垂直平分，找出由对角线构成的直角三角形。",
        "working": "第1步：两条对角线互相垂直平分，所以已知对角线的一半 5、另一条对角线的一半 h 与边长 13 构成直角三角形。第2步：由勾股定理，5² + h² = 13²，所以 h² = 169 − 25 = 144，h = 12，另一条对角线长为 24。第3步：菱形面积 = 对角线之积 ÷ 2 = (10 × 24) ÷ 2 = 120。检验：四个直角三角形，每个面积 5 × 12 ÷ 2 = 30，共 4 × 30 = 120。答案：120。"
      }
    }
  },
  {
    "number": 3,
    "answer": "1125",
    "tags": [
      "digits",
      "parity",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "네 자리 양의 정수 중에서 이웃한 두 자리의 숫자의 홀짝이 항상 서로 다른(즉 홀수와 짝수가 번갈아 나타나는) 수는 모두 몇 개인가?",
        "hint": "첫째 자리가 홀수인 경우와 짝수인 경우로 나누세요. 첫째 자리가 짝수일 때는 0이 될 수 없다는 점에 주의하세요.",
        "working": "1단계: 첫째 자리가 홀수인 경우, 자리별로 홀·짝·홀·짝 이어야 한다. 홀수 숫자는 1, 3, 5, 7, 9의 5개, 짝수 숫자는 0, 2, 4, 6, 8의 5개이므로 5 × 5 × 5 × 5 = 625 개이다. 2단계: 첫째 자리가 짝수인 경우, 짝·홀·짝·홀 이어야 한다. 첫째 자리는 0이 될 수 없어 2, 4, 6, 8의 4가지이고 나머지는 각각 5가지이므로 4 × 5 × 5 × 5 = 500 개이다. 3단계: 두 경우는 겹치지 않으므로 625 + 500 = 1125 이다. 답: 1125."
      },
      "en": {
        "prompt": "How many four-digit positive integers have the property that any two adjacent digits have opposite parity (that is, odd and even digits alternate)?",
        "hint": "Split into cases by whether the first digit is odd or even. Remember that the leading digit cannot be 0.",
        "working": "Step 1: If the first digit is odd, the pattern is odd, even, odd, even. There are 5 odd digits (1, 3, 5, 7, 9) and 5 even digits (0, 2, 4, 6, 8), giving 5 × 5 × 5 × 5 = 625 numbers. Step 2: If the first digit is even, the pattern is even, odd, even, odd. The first digit cannot be 0, so it has 4 choices (2, 4, 6, 8), and each other position has 5 choices: 4 × 5 × 5 × 5 = 500 numbers. Step 3: The cases are disjoint, so the total is 625 + 500 = 1125. Answer: 1125."
      },
      "zh-Hans": {
        "prompt": "在四位正整数中，相邻两位数字的奇偶性总是不同（即奇数与偶数交替出现）的数一共有多少个？",
        "hint": "按首位是奇数还是偶数分类。注意首位不能是 0。",
        "working": "第1步：首位为奇数时，数位奇偶依次为奇、偶、奇、偶。奇数字有 1、3、5、7、9 共 5 个，偶数字有 0、2、4、6、8 共 5 个，共 5 × 5 × 5 × 5 = 625 个。第2步：首位为偶数时，依次为偶、奇、偶、奇。首位不能为 0，只有 2、4、6、8 共 4 种，其余各位均有 5 种，共 4 × 5 × 5 × 5 = 500 个。第3步：两类互不重叠，总数为 625 + 500 = 1125。答案：1125。"
      }
    }
  },
  {
    "number": 4,
    "answer": "33",
    "tags": [
      "arithmetic-sequence",
      "unit-conversion"
    ],
    "version": {
      "ko": {
        "prompt": "한 달리기 선수가 첫째 날 1.5 km를 달리고, 그다음 날부터는 매일 전날보다 400 m씩 더 달린다. 10일 동안 달린 거리의 총합은 몇 km인가?",
        "hint": "400 m를 km로 바꾸어 단위를 통일한 뒤, 등차수열의 합 공식을 쓰세요.",
        "working": "1단계: 400 m = 0.4 km 이므로 n째 날의 거리는 aₙ = 1.5 + 0.4(n − 1) km 이다. 2단계: 10째 날은 a₁₀ = 1.5 + 0.4 × 9 = 1.5 + 3.6 = 5.1 km 이다. 3단계: 등차수열의 합은 (항의 수) × (첫째 항 + 끝항) ÷ 2 = 10 × (1.5 + 5.1) ÷ 2 = 5 × 6.6 = 33 이다. 검산: 평균 거리 3.3 km × 10일 = 33 km. 답: 33."
      },
      "en": {
        "prompt": "A runner runs 1.5 km on the first day, and each following day runs 400 m farther than the day before. What is the total distance, in kilometers, run over 10 days?",
        "hint": "Convert 400 m to kilometers first so the units agree, then use the sum formula for an arithmetic sequence.",
        "working": "Step 1: 400 m = 0.4 km, so on day n the distance is aₙ = 1.5 + 0.4(n − 1) km. Step 2: On day 10, a₁₀ = 1.5 + 0.4 × 9 = 1.5 + 3.6 = 5.1 km. Step 3: The sum is (number of terms) × (first + last) ÷ 2 = 10 × (1.5 + 5.1) ÷ 2 = 5 × 6.6 = 33. Check: average daily distance 3.3 km times 10 days is 33 km. Answer: 33."
      },
      "zh-Hans": {
        "prompt": "一名跑步者第一天跑 1.5 公里，之后每天都比前一天多跑 400 米。10 天内他一共跑了多少公里？",
        "hint": "先把 400 米换算成公里，使单位统一，再用等差数列求和公式。",
        "working": "第1步：400 米 = 0.4 公里，所以第 n 天的路程为 aₙ = 1.5 + 0.4(n − 1) 公里。第2步：第 10 天 a₁₀ = 1.5 + 0.4 × 9 = 1.5 + 3.6 = 5.1 公里。第3步：总和 = 项数 × (首项 + 末项) ÷ 2 = 10 × (1.5 + 5.1) ÷ 2 = 5 × 6.6 = 33。检验：平均每天 3.3 公里，10 天共 33 公里。答案：33。"
      }
    }
  },
  {
    "number": 5,
    "answer": "38",
    "tags": [
      "difference-of-squares",
      "radical"
    ],
    "version": {
      "ko": {
        "prompt": "x = 1 ÷ (√10 − 3) 일 때, x² + 1 ÷ x² 의 값은 얼마인가?",
        "hint": "분모를 유리화할 때 합차 공식 (a − b)(a + b) = a² − b² 를 쓰세요. 그러면 x와 1 ÷ x가 모두 간단해집니다.",
        "working": "1단계: 분모를 유리화하면 x = (√10 + 3) ÷ ((√10)² − 3²) = (√10 + 3) ÷ 1 = √10 + 3 이다. 2단계: 따라서 1 ÷ x = √10 − 3 이고, x + 1 ÷ x = 2√10 이다. 3단계: x² + 1 ÷ x² = (x + 1 ÷ x)² − 2 = (2√10)² − 2 = 40 − 2 = 38 이다. 검산: x² = 19 + 6√10, 1 ÷ x² = 19 − 6√10 이므로 합은 38 이다. 답: 38."
      },
      "en": {
        "prompt": "Let x = 1 ÷ (√10 − 3). What is the value of x² + 1 ÷ x²?",
        "hint": "Rationalize the denominator using (a − b)(a + b) = a² − b². Both x and 1 ÷ x then become simple.",
        "working": "Step 1: Rationalizing, x = (√10 + 3) ÷ ((√10)² − 3²) = (√10 + 3) ÷ 1 = √10 + 3. Step 2: Hence 1 ÷ x = √10 − 3, and x + 1 ÷ x = 2√10. Step 3: x² + 1 ÷ x² = (x + 1 ÷ x)² − 2 = (2√10)² − 2 = 40 − 2 = 38. Check: x² = 19 + 6√10 and 1 ÷ x² = 19 − 6√10, whose sum is 38. Answer: 38."
      },
      "zh-Hans": {
        "prompt": "设 x = 1 ÷ (√10 − 3)。求 x² + 1 ÷ x² 的值。",
        "hint": "用平方差公式 (a − b)(a + b) = a² − b² 把分母有理化，这样 x 和 1 ÷ x 都会变得很简单。",
        "working": "第1步：分母有理化，x = (√10 + 3) ÷ ((√10)² − 3²) = (√10 + 3) ÷ 1 = √10 + 3。第2步：于是 1 ÷ x = √10 − 3，x + 1 ÷ x = 2√10。第3步：x² + 1 ÷ x² = (x + 1 ÷ x)² − 2 = (2√10)² − 2 = 40 − 2 = 38。检验：x² = 19 + 6√10，1 ÷ x² = 19 − 6√10，两者之和为 38。答案：38。"
      }
    }
  },
  {
    "number": 6,
    "answer": "10",
    "tags": [
      "prime",
      "factoring"
    ],
    "version": {
      "ko": {
        "prompt": "n² − 10n + 21 이 소수가 되도록 하는 모든 양의 정수 n의 합은 얼마인가?",
        "hint": "먼저 이차식을 인수분해하세요. 두 정수의 곱이 소수가 되려면 둘 중 하나의 절댓값이 1이어야 합니다.",
        "working": "1단계: n² − 10n + 21 = (n − 3)(n − 7) 이다. 소수는 양수이고 약수가 1과 자기 자신뿐이므로, 두 인수 중 하나는 1 또는 −1 이어야 하고 곱은 양수여야 한다. 2단계: n − 3 = 1 이면 n = 4, 곱은 1 × (−3) = −3 으로 소수가 아니다. n − 3 = −1 이면 n = 2, 곱은 (−1)(−5) = 5 로 소수이다. n − 7 = 1 이면 n = 8, 곱은 5 × 1 = 5 로 소수이다. n − 7 = −1 이면 n = 6, 곱은 3 × (−1) = −3 으로 아니다. 3단계: 그 밖의 n은 두 인수의 절댓값이 모두 2 이상이거나 곱이 0 이므로 소수가 아니다. 따라서 n = 2, 8 이고 합은 10 이다. 검산: n = 2일 때 4 − 20 + 21 = 5, n = 8일 때 64 − 80 + 21 = 5. 답: 10."
      },
      "en": {
        "prompt": "What is the sum of all positive integers n for which n² − 10n + 21 is a prime number?",
        "hint": "Factor the quadratic first. A product of two integers can be prime only if one of the factors has absolute value 1.",
        "working": "Step 1: n² − 10n + 21 = (n − 3)(n − 7). A prime is positive with only 1 and itself as divisors, so one factor must be 1 or −1 and the product must be positive. Step 2: If n − 3 = 1, then n = 4 and the product is 1 × (−3) = −3, not prime. If n − 3 = −1, then n = 2 and the product is (−1)(−5) = 5, prime. If n − 7 = 1, then n = 8 and the product is 5 × 1 = 5, prime. If n − 7 = −1, then n = 6 and the product is 3 × (−1) = −3, not prime. Step 3: For every other n, either both factors have absolute value at least 2 or the product is 0, so it is not prime. Thus n = 2 and n = 8, with sum 10. Check: n = 2 gives 4 − 20 + 21 = 5, and n = 8 gives 64 − 80 + 21 = 5. Answer: 10."
      },
      "zh-Hans": {
        "prompt": "使 n² − 10n + 21 为质数的所有正整数 n 的和是多少？",
        "hint": "先把二次式因式分解。两个整数的乘积要是质数，其中一个因数的绝对值必须是 1。",
        "working": "第1步：n² − 10n + 21 = (n − 3)(n − 7)。质数是正数且只有 1 和自身两个约数，所以其中一个因数必须是 1 或 −1，且乘积为正。第2步：若 n − 3 = 1，则 n = 4，乘积为 1 × (−3) = −3，不是质数；若 n − 3 = −1，则 n = 2，乘积为 (−1)(−5) = 5，是质数；若 n − 7 = 1，则 n = 8，乘积为 5 × 1 = 5，是质数；若 n − 7 = −1，则 n = 6，乘积为 3 × (−1) = −3，不是质数。第3步：其他 n 要么两个因数的绝对值都至少为 2，要么乘积为 0，都不是质数。所以 n = 2 或 8，和为 10。检验：n = 2 时 4 − 20 + 21 = 5；n = 8 时 64 − 80 + 21 = 5。答案：10。"
      }
    }
  },
  {
    "number": 7,
    "answer": "203",
    "tags": [
      "vietas-formulas",
      "factor",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "이차방정식 x² − 14x + k = 0 이 서로 다른 두 양의 정수해를 가진다. 가능한 모든 k의 값의 합은 얼마인가?",
        "hint": "근과 계수의 관계로 두 근의 합과 곱을 k와 연결하세요. 합이 14인 서로 다른 양의 정수 쌍을 빠짐없이 나열해 보세요.",
        "working": "1단계: 두 근을 p, q 라 하면 근과 계수의 관계에 의해 p + q = 14, pq = k 이다. 2단계: p < q 인 양의 정수 쌍을 모두 나열하면 (1, 13), (2, 12), (3, 11), (4, 10), (5, 9), (6, 8) 이다. (7, 7)은 서로 다른 근이 아니므로 제외한다. 이때 k = pq 는 13, 24, 33, 40, 45, 48 이며 모두 다르다. 3단계: 합은 13 + 24 + 33 + 40 + 45 + 48 = 203 이다. 검산: 예를 들어 k = 13 이면 x² − 14x + 13 = (x − 1)(x − 13) 이다. 답: 203."
      },
      "en": {
        "prompt": "The quadratic equation x² − 14x + k = 0 has two distinct positive integer roots. What is the sum of all possible values of k?",
        "hint": "Use Vieta's formulas to connect the sum and product of the roots to k. List every pair of distinct positive integers with sum 14.",
        "working": "Step 1: Let the roots be p and q. By Vieta's formulas, p + q = 14 and pq = k. Step 2: List all pairs with p < q: (1, 13), (2, 12), (3, 11), (4, 10), (5, 9), (6, 8). The pair (7, 7) is excluded because the roots must be distinct. The values k = pq are 13, 24, 33, 40, 45, 48, all different. Step 3: Their sum is 13 + 24 + 33 + 40 + 45 + 48 = 203. Check: for k = 13, x² − 14x + 13 = (x − 1)(x − 13). Answer: 203."
      },
      "zh-Hans": {
        "prompt": "二次方程 x² − 14x + k = 0 有两个不相等的正整数根。求 k 所有可能取值的和。",
        "hint": "利用韦达定理把两根之和与两根之积同 k 联系起来，再把和为 14 的互不相等的正整数对一一列出。",
        "working": "第1步：设两根为 p、q，由韦达定理，p + q = 14，pq = k。第2步：列出所有 p < q 的正整数对：(1, 13)、(2, 12)、(3, 11)、(4, 10)、(5, 9)、(6, 8)。(7, 7) 两根相等，舍去。对应的 k = pq 为 13、24、33、40、45、48，互不相同。第3步：它们的和为 13 + 24 + 33 + 40 + 45 + 48 = 203。检验：例如 k = 13 时，x² − 14x + 13 = (x − 1)(x − 13)。答案：203。"
      }
    }
  },
  {
    "number": 8,
    "answer": "40",
    "tags": [
      "multiple",
      "modular-arithmetic",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "1 이상 100 이하의 정수 중에서 4의 배수이거나 5로 나눈 나머지가 3인 수는 모두 몇 개인가?",
        "hint": "두 조건을 각각 센 뒤, 두 조건을 동시에 만족하는 수를 한 번 빼 주세요. 동시에 만족하는 수는 20으로 나눈 나머지로 규칙이 생깁니다.",
        "working": "1단계: 4의 배수는 4, 8, …, 100 으로 25개이다. 2단계: 5로 나눈 나머지가 3인 수는 3, 8, 13, …, 98 이며 (98 − 3) ÷ 5 + 1 = 20개이다. 3단계: 둘을 동시에 만족하는 수는 4의 배수이면서 5로 나눈 나머지가 3인 수이다. 8이 이를 만족하고 4와 5의 최소공배수는 20이므로 n ≡ 8 (mod 20) 이다. 100 이하에서는 8, 28, 48, 68, 88 의 5개이다. 4단계: 포함 배제에 의해 25 + 20 − 5 = 40 이다. 답: 40."
      },
      "en": {
        "prompt": "How many integers from 1 to 100, inclusive, are multiples of 4 or leave a remainder of 3 when divided by 5?",
        "hint": "Count each condition separately, then subtract the numbers satisfying both. Numbers satisfying both follow a pattern modulo 20.",
        "working": "Step 1: Multiples of 4 from 4 to 100 number 25. Step 2: Numbers leaving remainder 3 on division by 5 are 3, 8, 13, …, 98, and there are (98 − 3) ÷ 5 + 1 = 20 of them. Step 3: A number satisfying both is a multiple of 4 with remainder 3 mod 5. Since 8 works and lcm(4, 5) = 20, these are n ≡ 8 (mod 20): 8, 28, 48, 68, 88, which is 5 numbers. Step 4: By inclusion–exclusion the total is 25 + 20 − 5 = 40. Answer: 40."
      },
      "zh-Hans": {
        "prompt": "在 1 到 100（含）的整数中，是 4 的倍数或除以 5 余 3 的数共有多少个？",
        "hint": "分别数出两个条件各自的个数，再减去同时满足两个条件的个数。同时满足的数按模 20 有规律。",
        "working": "第1步：4 的倍数为 4, 8, …, 100，共 25 个。第2步：除以 5 余 3 的数为 3, 8, 13, …, 98，共 (98 − 3) ÷ 5 + 1 = 20 个。第3步：同时满足两个条件的数是 4 的倍数且除以 5 余 3。8 满足，且 4 与 5 的最小公倍数为 20，所以 n ≡ 8 (mod 20)，在 100 以内为 8, 28, 48, 68, 88，共 5 个。第4步：由容斥原理，总数为 25 + 20 − 5 = 40。答案：40。"
      }
    }
  },
  {
    "number": 9,
    "answer": "879",
    "tags": [
      "telescoping",
      "factorial",
      "induction"
    ],
    "version": {
      "ko": {
        "prompt": "S = 1·1! + 2·2! + 3·3! + … + 8·8! 이라 하자. S를 1000으로 나눈 나머지는 얼마인가?",
        "hint": "k·k! 를 (k+1)! 과 k! 의 차로 바꿔 써 보세요. 합에서 대부분의 항이 서로 지워집니다.",
        "working": "1단계: k·k! = ((k+1) − 1)·k! = (k+1)! − k! 입니다.\n2단계: S = Σ(k=1~8) [(k+1)! − k!] = (2!−1!) + (3!−2!) + … + (9!−8!) = 9! − 1! 입니다 (중간 항이 모두 소거됨).\n3단계: 9! = 362880 이므로 S = 362880 − 1 = 362879 이고, 1000으로 나눈 나머지는 879입니다.\n확인: n=2일 때 1·1! + 2·2! = 5 = 3! − 1 이고, 일반적으로 합이 (n+1)! − 1 이면 (n+1)·(n+1)! 을 더해 (n+2)! − 1 이 되므로 귀납법으로도 성립합니다. 답: 879."
      },
      "en": {
        "prompt": "Let S = 1·1! + 2·2! + 3·3! + … + 8·8!. What is the remainder when S is divided by 1000?",
        "hint": "Rewrite k·k! as a difference of (k+1)! and k!. Most terms in the sum will cancel.",
        "working": "Step 1: k·k! = ((k+1) − 1)·k! = (k+1)! − k!.\nStep 2: S = Σ(k=1 to 8) [(k+1)! − k!] = (2!−1!) + (3!−2!) + … + (9!−8!) = 9! − 1!, since all the middle terms cancel.\nStep 3: 9! = 362880, so S = 362880 − 1 = 362879, and the remainder upon division by 1000 is 879.\nCheck: for n = 2, 1·1! + 2·2! = 5 = 3! − 1. In general, if the sum equals (n+1)! − 1, adding (n+1)·(n+1)! gives (n+2)! − 1, so induction confirms the formula. Answer: 879."
      },
      "zh-Hans": {
        "prompt": "设 S = 1·1! + 2·2! + 3·3! + … + 8·8!。S 除以 1000 的余数是多少?",
        "hint": "把 k·k! 改写成 (k+1)! 与 k! 的差,和中大部分项会相互抵消。",
        "working": "第1步:k·k! = ((k+1) − 1)·k! = (k+1)! − k!。\n第2步:S = Σ(k=1 到 8) [(k+1)! − k!] = (2!−1!) + (3!−2!) + … + (9!−8!) = 9! − 1!(中间各项全部抵消)。\n第3步:9! = 362880,所以 S = 362880 − 1 = 362879,除以 1000 的余数为 879。\n检验:n = 2 时 1·1! + 2·2! = 5 = 3! − 1;一般地,若和为 (n+1)! − 1,再加上 (n+1)·(n+1)! 得 (n+2)! − 1,故由归纳法公式成立。答案:879。"
      }
    }
  },
  {
    "number": 10,
    "answer": "23",
    "tags": [
      "mean",
      "median-data",
      "mode",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "다섯 개의 양의 정수로 이루어진 목록의 평균은 12, 중앙값은 10이고, 최빈값은 8 하나뿐이다. 이 목록에서 가장 큰 수가 될 수 있는 값 중 최댓값은 얼마인가?",
        "hint": "합이 60임을 이용하세요. 최빈값 8이 적어도 두 번 나와야 하는데, 중앙값이 10이므로 8이 놓일 수 있는 자리는 제한됩니다.",
        "working": "1단계: 작은 수부터 a ≤ b ≤ c ≤ d ≤ e 라 하면 c = 10 이고 합은 5 × 12 = 60 입니다.\n2단계: 8이 최빈값이므로 적어도 두 번 나옵니다. c = 10 이고 d, e ≥ 10 이므로 8은 a, b 자리에만 올 수 있어 a = b = 8 입니다. 그러면 d + e = 60 − 8 − 8 − 10 = 34 입니다.\n3단계: 8이 유일한 최빈값이므로 다른 값은 두 번 이상 나올 수 없습니다. 따라서 d ≠ 10 (10이 두 번 나오면 안 됨), 즉 d ≥ 11 이고 d ≠ e 입니다. e = 34 − d ≤ 34 − 11 = 23 입니다.\n확인: 8, 8, 10, 11, 23 은 합 60(평균 12), 중앙값 10, 유일한 최빈값 8을 만족합니다. 답: 23."
      },
      "en": {
        "prompt": "A list of five positive integers has mean 12, median 10, and a unique mode, which is 8. What is the largest possible value of the largest integer in the list?",
        "hint": "Use the fact that the sum is 60. The mode 8 must appear at least twice, but the median being 10 limits where the 8s can sit.",
        "working": "Step 1: Write the numbers in order a ≤ b ≤ c ≤ d ≤ e. Then c = 10 and the sum is 5 × 12 = 60.\nStep 2: Since 8 is the mode it appears at least twice. Because c = 10 and d, e ≥ 10, the 8s can only occupy the first two places, so a = b = 8. Then d + e = 60 − 8 − 8 − 10 = 34.\nStep 3: Since 8 is the unique mode, no other value may appear twice. So d ≠ 10 (otherwise 10 would appear twice), meaning d ≥ 11, and d ≠ e. Hence e = 34 − d ≤ 34 − 11 = 23.\nCheck: 8, 8, 10, 11, 23 has sum 60 (mean 12), median 10, and unique mode 8. Answer: 23."
      },
      "zh-Hans": {
        "prompt": "由五个正整数组成的一列数,平均数为 12,中位数为 10,且众数唯一,为 8。这列数中最大的数最大可能是多少?",
        "hint": "利用总和为 60。众数 8 至少出现两次,但中位数为 10,这限制了 8 能出现的位置。",
        "working": "第1步:把数从小到大排成 a ≤ b ≤ c ≤ d ≤ e,则 c = 10,总和为 5 × 12 = 60。\n第2步:8 是众数,至少出现两次。由于 c = 10 且 d, e ≥ 10,8 只能出现在前两个位置,所以 a = b = 8,于是 d + e = 60 − 8 − 8 − 10 = 34。\n第3步:8 是唯一的众数,所以其他数不能出现两次。因此 d ≠ 10(否则 10 出现两次),即 d ≥ 11,且 d ≠ e。所以 e = 34 − d ≤ 34 − 11 = 23。\n检验:8, 8, 10, 11, 23 的总和为 60(平均数 12),中位数 10,唯一众数 8。答案:23。"
      }
    }
  },
  {
    "number": 11,
    "answer": "57",
    "tags": [
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "1번부터 12번까지 번호가 붙은 12명이 있다. 각 사람은 항상 진실만 말하는 사람이거나 항상 거짓만 말하는 사람이다. k번 사람은 \"우리 12명 중 적어도 k명은 거짓말쟁이다\"라고 말했다. 거짓말쟁이들의 번호의 합은 얼마인가?",
        "hint": "거짓말쟁이가 L명이라고 가정하면, 어떤 번호의 말이 참이 되는지 L로 나타내 보세요.",
        "working": "1단계: 거짓말쟁이가 L명이라 하자. k번의 말 \"적어도 k명이 거짓말쟁이\"는 L ≥ k 일 때만 참입니다.\n2단계: 따라서 참인 말은 k = 1, 2, …, L 번의 L개뿐이고, 진실을 말하는 사람은 L명입니다. 전체가 12명이므로 L + L = 12, 즉 L = 6 입니다.\n3단계: 거짓말쟁이는 말이 거짓인 k > 6 인 사람들, 즉 7, 8, 9, 10, 11, 12번이고 번호의 합은 7+8+9+10+11+12 = 57 입니다.\n확인: 1~6번은 L = 6 ≥ k 이므로 참, 7~12번은 6 < k 이므로 거짓이어서 모순이 없습니다. 답: 57."
      },
      "en": {
        "prompt": "Twelve people are labeled 1 through 12. Each person is either a truth-teller who always tells the truth or a liar who always lies. Person k says, \"At least k of the twelve of us are liars.\" What is the sum of the labels of the liars?",
        "hint": "Suppose there are L liars. Express in terms of L which people's statements are true.",
        "working": "Step 1: Let L be the number of liars. Person k's statement \"at least k of us are liars\" is true exactly when L ≥ k.\nStep 2: So the true statements are exactly those of persons 1, 2, …, L, which means there are L truth-tellers. Since there are 12 people in all, L + L = 12, so L = 6.\nStep 3: The liars are the people whose statements are false, namely k > 6: persons 7, 8, 9, 10, 11, 12. Their labels sum to 7+8+9+10+11+12 = 57.\nCheck: persons 1–6 say something true (L = 6 ≥ k) and persons 7–12 say something false (6 < k), so there is no contradiction. Answer: 57."
      },
      "zh-Hans": {
        "prompt": "有 12 个人,编号为 1 到 12。每个人要么是永远说真话的人,要么是永远说假话的人。第 k 号说:“我们这 12 个人中至少有 k 个是说谎者。”说谎者的编号之和是多少?",
        "hint": "设说谎者有 L 人,用 L 表示哪些编号的话是真的。",
        "working": "第1步:设说谎者有 L 人。第 k 号的话“至少有 k 人说谎”当且仅当 L ≥ k 时为真。\n第2步:因此真话恰好是 1, 2, …, L 号说的,说真话的人有 L 个。总共 12 人,所以 L + L = 12,即 L = 6。\n第3步:说谎者是话为假的人,即 k > 6 的人:7, 8, 9, 10, 11, 12 号,编号之和为 7+8+9+10+11+12 = 57。\n检验:1~6 号的话为真(L = 6 ≥ k),7~12 号的话为假(6 < k),没有矛盾。答案:57。"
      }
    }
  },
  {
    "number": 12,
    "answer": "5/8",
    "tags": [
      "dice-probability",
      "complementary-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 6면체 주사위 3개를 동시에 던진다. 나온 세 수의 곱이 4의 배수일 확률은 얼마인가?",
        "hint": "4의 배수가 되는 경우를 바로 세기보다, 4의 배수가 아닌 경우(짝수 눈이 몇 개인지에 따라)를 세어 전체에서 빼 보세요.",
        "working": "1단계: 전체 경우의 수는 6³ = 216 입니다. 곱이 4의 배수가 아닌 경우를 셉니다.\n2단계: (i) 세 수가 모두 홀수이면 곱이 홀수: 3³ = 27 가지. (ii) 짝수가 정확히 하나이고 그 수가 2 또는 6이면 곱은 2 × (홀수) 꼴이라 4의 배수가 아닙니다: 짝수인 주사위 선택 3 × 짝수 눈 2가지 × 나머지 둘이 홀수 3² = 9 → 3·2·9 = 54 가지. (짝수가 하나인데 그 눈이 4이면 4의 배수이고, 짝수가 둘 이상이면 항상 4의 배수입니다.)\n3단계: 4의 배수가 아닌 경우는 27 + 54 = 81 가지이므로, 구하는 확률은 1 − 81/216 = 1 − 3/8 = 5/8 입니다.\n확인: 4의 배수인 경우는 216 − 81 = 135 가지이고 135/216 = 5/8 입니다. 답: 5/8."
      },
      "en": {
        "prompt": "Three fair six-sided dice are rolled. What is the probability that the product of the three numbers rolled is a multiple of 4?",
        "hint": "Instead of counting multiples of 4 directly, count the outcomes that are not multiples of 4 (depending on how many dice show even numbers) and subtract from the total.",
        "working": "Step 1: There are 6³ = 216 equally likely outcomes. Count those whose product is not a multiple of 4.\nStep 2: (i) All three dice odd gives an odd product: 3³ = 27 outcomes. (ii) Exactly one die even and showing 2 or 6 gives a product of the form 2 × (odd), not a multiple of 4: 3 choices for the even die × 2 even values × 3² = 9 odd choices for the other two = 54 outcomes. (If the single even die shows 4 the product is a multiple of 4, and two or more even dice always give a multiple of 4.)\nStep 3: The number of outcomes that are not multiples of 4 is 27 + 54 = 81, so the probability is 1 − 81/216 = 1 − 3/8 = 5/8.\nCheck: the favorable outcomes number 216 − 81 = 135, and 135/216 = 5/8. Answer: 5/8."
      },
      "zh-Hans": {
        "prompt": "同时掷三个均匀的六面骰子。三个点数的乘积是 4 的倍数的概率是多少?",
        "hint": "不要直接数 4 的倍数,而是按偶数点的个数数出乘积不是 4 的倍数的情形,再用总数去减。",
        "working": "第1步:共有 6³ = 216 种等可能结果。先数乘积不是 4 的倍数的结果。\n第2步:(i) 三个骰子都是奇数,乘积为奇数:3³ = 27 种。(ii) 恰有一个偶数且该偶数为 2 或 6,乘积形如 2 × 奇数,不是 4 的倍数:选偶数骰子 3 种 × 偶数点 2 种 × 另两个为奇数 3² = 9 种 = 54 种。(若唯一的偶数是 4,乘积是 4 的倍数;若偶数不少于两个,乘积总是 4 的倍数。)\n第3步:乘积不是 4 的倍数的结果共 27 + 54 = 81 种,所以所求概率为 1 − 81/216 = 1 − 3/8 = 5/8。\n检验:满足条件的结果有 216 − 81 = 135 种,135/216 = 5/8。答案:5/8。"
      }
    }
  },
  {
    "number": 13,
    "answer": "13",
    "tags": [
      "prime",
      "sum-and-difference-of-cubes",
      "digits"
    ],
    "version": {
      "ko": {
        "prompt": "12³ + 13³ 의 가장 큰 소인수의 각 자리 숫자의 합은 얼마인가?",
        "hint": "a³ + b³ = (a + b)(a² − ab + b²) 로 인수분해해 보세요. 큰 수를 직접 계산할 필요가 없습니다.",
        "working": "1단계: 12³ + 13³ = (12 + 13)(12² − 12·13 + 13²) 입니다.\n2단계: 12 + 13 = 25 = 5², 12² − 12·13 + 13² = 144 − 156 + 169 = 157 이므로 12³ + 13³ = 25 × 157 입니다.\n3단계: 157은 소수입니다. √157 < 13 이므로 2, 3, 5, 7, 11로 나누어 보면 되는데, 홀수이고, 각 자리 합 13은 3의 배수가 아니며, 끝자리가 5나 0이 아니고, 157 = 7·22 + 3, 157 = 11·14 + 3 이라 모두 나누어떨어지지 않습니다. 따라서 가장 큰 소인수는 157이고 자리 숫자의 합은 1 + 5 + 7 = 13 입니다.\n확인: 12³ + 13³ = 1728 + 2197 = 3925 = 25 × 157 입니다. 답: 13."
      },
      "en": {
        "prompt": "What is the sum of the digits of the largest prime factor of 12³ + 13³?",
        "hint": "Factor using a³ + b³ = (a + b)(a² − ab + b²). There is no need to work with the large number directly.",
        "working": "Step 1: 12³ + 13³ = (12 + 13)(12² − 12·13 + 13²).\nStep 2: 12 + 13 = 25 = 5², and 12² − 12·13 + 13² = 144 − 156 + 169 = 157, so 12³ + 13³ = 25 × 157.\nStep 3: 157 is prime. Since √157 < 13, it suffices to test 2, 3, 5, 7, 11: 157 is odd, its digit sum 13 is not a multiple of 3, it does not end in 0 or 5, and 157 = 7·22 + 3 and 157 = 11·14 + 3. So the largest prime factor is 157, and its digit sum is 1 + 5 + 7 = 13.\nCheck: 12³ + 13³ = 1728 + 2197 = 3925 = 25 × 157. Answer: 13."
      },
      "zh-Hans": {
        "prompt": "12³ + 13³ 的最大质因数的各位数字之和是多少?",
        "hint": "用 a³ + b³ = (a + b)(a² − ab + b²) 分解因式,不必直接计算大数。",
        "working": "第1步:12³ + 13³ = (12 + 13)(12² − 12·13 + 13²)。\n第2步:12 + 13 = 25 = 5²,12² − 12·13 + 13² = 144 − 156 + 169 = 157,所以 12³ + 13³ = 25 × 157。\n第3步:157 是质数。因为 √157 < 13,只需检验 2, 3, 5, 7, 11:157 是奇数,数字和 13 不是 3 的倍数,末位不是 0 或 5,且 157 = 7·22 + 3,157 = 11·14 + 3,都不能整除。所以最大质因数为 157,各位数字之和为 1 + 5 + 7 = 13。\n检验:12³ + 13³ = 1728 + 2197 = 3925 = 25 × 157。答案:13。"
      }
    }
  },
  {
    "number": 14,
    "answer": "14",
    "tags": [
      "subsets",
      "extremal-argument",
      "pairing-and-grouping"
    ],
    "version": {
      "ko": {
        "prompt": "집합 {1, 2, 3, …, 20}의 부분집합 중에서, 어떤 원소도 다른 원소의 2배가 되지 않는 부분집합이 가질 수 있는 원소의 최대 개수는 얼마인가?",
        "hint": "1부터 20까지의 수를 홀수 m, 2m, 4m, … 꼴의 사슬로 묶어 보세요. 한 사슬 안에서는 이웃한 두 수를 함께 고를 수 없습니다.",
        "working": "1단계: 각 수를 (홀수) × 2의 거듭제곱으로 나타내어 묶으면 사슬은 {1,2,4,8,16}(5개), {3,6,12}(3개), {5,10,20}(3개), {7,14}, {9,18}(각 2개), {11}, {13}, {15}, {17}, {19}(각 1개)입니다. 5+3+3+2+2+5 = 20 으로 모든 수를 한 번씩 포함합니다.\n2단계: 사슬 안에서는 이웃한 두 수가 2배 관계이므로 함께 고를 수 없습니다. 길이 L인 사슬에서 최대로 고를 수 있는 개수는 ⌈L/2⌉ 이므로 3, 2, 2, 1, 1, 그리고 길이 1인 사슬 5개에서 각각 1개입니다.\n3단계: 최대 개수는 3 + 2 + 2 + 1 + 1 + 5 = 14 입니다. 예: {1, 4, 16, 3, 12, 5, 20, 14, 18, 11, 13, 15, 17, 19}.\n확인: 위 14개 중 어떤 수도 다른 수의 2배가 아닙니다(예: 4의 반인 2, 14의 반인 7, 18의 반인 9, 12의 반인 6, 20의 반인 10은 모두 포함되지 않음). 답: 14."
      },
      "en": {
        "prompt": "What is the largest number of elements a subset of {1, 2, 3, …, 20} can have if no element of the subset is equal to twice another element of the subset?",
        "hint": "Group the numbers 1 through 20 into chains of the form m, 2m, 4m, … with m odd. Two neighbors in a chain cannot both be chosen.",
        "working": "Step 1: Write each number as (odd) × (power of 2) and group by the odd part. The chains are {1,2,4,8,16} (5 numbers), {3,6,12} (3), {5,10,20} (3), {7,14} and {9,18} (2 each), and {11}, {13}, {15}, {17}, {19} (1 each). Since 5+3+3+2+2+5 = 20, every number appears exactly once.\nStep 2: Within a chain, neighbors are in a doubling relationship, so no two neighbors can both be chosen. In a chain of length L at most ⌈L/2⌉ elements can be chosen: 3, 2, 2, 1, 1, and 1 from each of the five one-element chains.\nStep 3: The maximum is 3 + 2 + 2 + 1 + 1 + 5 = 14. For example, {1, 4, 16, 3, 12, 5, 20, 14, 18, 11, 13, 15, 17, 19} works.\nCheck: none of these 14 numbers is twice another (the halves 2, 7, 9, 6, 10 of 4, 14, 18, 12, 20 are not in the set). Answer: 14."
      },
      "zh-Hans": {
        "prompt": "在集合 {1, 2, 3, …, 20} 的子集中,若子集中没有任何一个元素等于另一个元素的 2 倍,则这样的子集最多有多少个元素?",
        "hint": "把 1 到 20 按 m, 2m, 4m, …(m 为奇数)分成若干链。链中相邻的两个数不能同时选。",
        "working": "第1步:把每个数写成 (奇数) × (2 的幂),按奇数部分分组,得到链:{1,2,4,8,16}(5 个)、{3,6,12}(3 个)、{5,10,20}(3 个)、{7,14} 和 {9,18}(各 2 个)、{11}、{13}、{15}、{17}、{19}(各 1 个)。5+3+3+2+2+5 = 20,每个数恰出现一次。\n第2步:链中相邻两数是 2 倍关系,不能同时选。长度为 L 的链最多选 ⌈L/2⌉ 个,依次为 3, 2, 2, 1, 1,以及五个单元素链各选 1 个。\n第3步:最大个数为 3 + 2 + 2 + 1 + 1 + 5 = 14。例如 {1, 4, 16, 3, 12, 5, 20, 14, 18, 11, 13, 15, 17, 19} 满足要求。\n检验:这 14 个数中没有一个是另一个的 2 倍(4, 14, 18, 12, 20 的一半 2, 7, 9, 6, 10 都不在集合里)。答案:14。"
      }
    }
  },
  {
    "number": 15,
    "answer": "1770",
    "tags": [
      "arithmetic-sequence",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "등차수열의 첫째항부터 열째항까지의 합이 190이고, 제11항부터 제20항까지의 합이 590이다. 이 수열의 첫째항부터 제30항까지의 합은 얼마인가?",
        "hint": "제11항부터 제20항까지의 각 항은 10칸 앞의 항보다 얼마만큼 클까요? 이를 이용해 공차를 먼저 구해 보세요.",
        "working": "1단계: 첫째항을 a, 공차를 d라 하자. 제11~20항의 각 항은 10칸 앞의 항보다 10d 크므로 590 − 190 = 10 × 10d = 100d, 즉 d = 4 입니다.\n2단계: 첫 10항의 합은 10a + 45d = 10a + 180 = 190 이므로 a = 1 입니다.\n3단계: 제30항은 1 + 29·4 = 117 이므로 S₃₀ = 30/2 · (1 + 117) = 15 × 118 = 1770 입니다.\n확인: 제21~30항의 합은 590 + 400 = 990 이고, 190 + 590 + 990 = 1770 입니다. 답: 1770."
      },
      "en": {
        "prompt": "In an arithmetic sequence, the sum of the first 10 terms is 190 and the sum of the 11th through 20th terms is 590. What is the sum of the first 30 terms?",
        "hint": "Each term from the 11th to the 20th exceeds the term 10 places earlier by the same amount. Use this to find the common difference first.",
        "working": "Step 1: Let the first term be a and the common difference d. Each of terms 11–20 is 10d larger than the term 10 places earlier, so 590 − 190 = 10 × 10d = 100d, giving d = 4.\nStep 2: The first 10 terms sum to 10a + 45d = 10a + 180 = 190, so a = 1.\nStep 3: The 30th term is 1 + 29·4 = 117, so S₃₀ = 30/2 · (1 + 117) = 15 × 118 = 1770.\nCheck: the sum of terms 21–30 is 590 + 400 = 990, and 190 + 590 + 990 = 1770. Answer: 1770."
      },
      "zh-Hans": {
        "prompt": "一个等差数列的前 10 项之和为 190,第 11 项到第 20 项之和为 590。这个数列前 30 项之和是多少?",
        "hint": "第 11 项到第 20 项中的每一项都比 10 个位置之前的项大同样的量。先利用这一点求出公差。",
        "working": "第1步:设首项为 a,公差为 d。第 11~20 项中每一项都比 10 个位置之前的项大 10d,所以 590 − 190 = 10 × 10d = 100d,得 d = 4。\n第2步:前 10 项之和为 10a + 45d = 10a + 180 = 190,所以 a = 1。\n第3步:第 30 项为 1 + 29·4 = 117,所以 S₃₀ = 30/2 · (1 + 117) = 15 × 118 = 1770。\n检验:第 21~30 项之和为 590 + 400 = 990,而 190 + 590 + 990 = 1770。答案:1770。"
      }
    }
  },
  {
    "number": 16,
    "answer": "192",
    "tags": [
      "congruence-geometry",
      "similarity",
      "trapezoid"
    ],
    "version": {
      "ko": {
        "prompt": "사다리꼴 ABCD에서 AB와 CD는 평행하고 AB = 6, CD = 10입니다. 두 대각선 AC와 BD가 점 E에서 만나고 삼각형 ABE의 넓이가 27일 때, 사다리꼴 ABCD 전체의 넓이를 구하세요.",
        "hint": "먼저 삼각형 ABE와 삼각형 CDE가 닮음임을 보이고, 닮음비의 제곱이 넓이비라는 것을 이용하세요. 그다음 나머지 두 삼각형(ADE, BCE)의 넓이도 구해 네 삼각형을 모두 더하세요.",
        "working": "1단계: AB와 CD가 평행하므로 엇각이 같아서 ∠BAE = ∠DCE, ∠ABE = ∠CDE입니다. 두 각이 각각 같으므로 삼각형 ABE와 삼각형 CDE는 닮음입니다(AA 닮음). 닮음비는 AB : CD = 6 : 10 = 3 : 5입니다.\n2단계: 닮은 도형의 넓이비는 닮음비의 제곱이므로 9 : 25입니다. 따라서 삼각형 CDE의 넓이는 27 × 25/9 = 75입니다. (75는 삼각형 CDE 하나의 넓이이지 사다리꼴 전체의 넓이가 아닙니다.)\n3단계: 닮음비에서 BE : ED = AE : EC = 3 : 5입니다. 삼각형 ABE와 삼각형 ADE는 꼭짓점 A에서 직선 BD까지의 높이가 같고 밑변이 각각 BE, ED이므로 넓이비가 3 : 5입니다. 따라서 삼각형 ADE의 넓이는 27 × 5/3 = 45입니다. 같은 방법으로 삼각형 ABE와 삼각형 BCE는 꼭짓점 B에서 직선 AC까지의 높이가 같고 밑변이 AE, EC이므로 삼각형 BCE의 넓이도 45입니다.\n4단계: 사다리꼴은 네 삼각형으로 나뉘므로 전체 넓이는 27 + 75 + 45 + 45 = 192입니다.\n확인: 마주 보는 두 삼각형의 넓이의 곱 45 × 45 = 2025는 27 × 75 = 2025와 같아 계산이 서로 맞습니다. 따라서 답은 192입니다."
      },
      "en": {
        "prompt": "In trapezoid ABCD, AB is parallel to CD, with AB = 6 and CD = 10. The diagonals AC and BD meet at point E, and the area of triangle ABE is 27. Find the area of the whole trapezoid ABCD.",
        "hint": "First show that triangles ABE and CDE are similar, and use the fact that the area ratio is the square of the similarity ratio. Then find the areas of the other two triangles (ADE and BCE) and add all four.",
        "working": "Step 1: Since AB is parallel to CD, alternate angles are equal: angle BAE = angle DCE and angle ABE = angle CDE. Two pairs of equal angles make triangles ABE and CDE similar (AA similarity). The similarity ratio is AB : CD = 6 : 10 = 3 : 5.\nStep 2: The ratio of areas of similar figures is the square of the similarity ratio, so it is 9 : 25. Therefore the area of triangle CDE is 27 × 25/9 = 75. (75 is the area of the single triangle CDE, not of the whole trapezoid.)\nStep 3: The similarity gives BE : ED = AE : EC = 3 : 5. Triangles ABE and ADE have the same height from A to line BD and have bases BE and ED, so their areas are in the ratio 3 : 5. Hence the area of triangle ADE is 27 × 5/3 = 45. In the same way, triangles ABE and BCE have the same height from B to line AC and bases AE and EC, so the area of triangle BCE is also 45.\nStep 4: The trapezoid is split into four triangles, so its area is 27 + 75 + 45 + 45 = 192.\nCheck: The product of the areas of the two side triangles is 45 × 45 = 2025, which equals 27 × 75 = 2025, so the numbers agree. The answer is 192."
      },
      "zh-Hans": {
        "prompt": "在梯形ABCD中，AB平行于CD，AB = 6，CD = 10。两条对角线AC与BD相交于点E，三角形ABE的面积为27。求整个梯形ABCD的面积。",
        "hint": "先说明三角形ABE与三角形CDE相似，并利用面积比等于相似比的平方。然后再求出另外两个三角形（ADE和BCE）的面积，把四个三角形的面积相加。",
        "working": "第1步：因为AB平行于CD，所以内错角相等：∠BAE = ∠DCE，∠ABE = ∠CDE。两组角分别相等，所以三角形ABE与三角形CDE相似（AA相似）。相似比为AB : CD = 6 : 10 = 3 : 5。\n第2步：相似图形的面积比等于相似比的平方，即9 : 25。所以三角形CDE的面积为27 × 25/9 = 75。（75只是三角形CDE一个三角形的面积，不是整个梯形的面积。）\n第3步：由相似得BE : ED = AE : EC = 3 : 5。三角形ABE与三角形ADE从顶点A到直线BD的高相同，底边分别为BE和ED，所以面积比为3 : 5，于是三角形ADE的面积为27 × 5/3 = 45。同理，三角形ABE与三角形BCE从顶点B到直线AC的高相同，底边分别为AE和EC，所以三角形BCE的面积也是45。\n第4步：梯形被分成四个三角形，所以整个梯形的面积为27 + 75 + 45 + 45 = 192。\n检验：两个侧面三角形面积之积45 × 45 = 2025，等于27 × 75 = 2025，数据互相吻合。所以答案是192。"
      }
    }
  },
  {
    "number": 17,
    "answer": "56",
    "tags": [
      "factoring",
      "modular-arithmetic",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "n⁴ − n² 이 36의 배수가 되는 100 이하의 양의 정수 n은 모두 몇 개인가?",
        "hint": "n⁴ − n² = n²(n − 1)(n + 1) 로 인수분해하세요. 36 = 4 × 9 이므로 4의 배수 조건과 9의 배수 조건을 따로 살펴보세요.",
        "working": "1단계: n⁴ − n² = n²(n − 1)(n + 1) 이고 36 = 4 × 9 (서로소)입니다.\n2단계: 4의 배수 조건: n이 짝수이면 n²이 4의 배수이고, n이 홀수이면 (n−1)(n+1)이 연속한 두 짝수의 곱이라 8의 배수입니다. 따라서 4의 배수 조건은 항상 성립합니다.\n3단계: 9의 배수 조건: n이 3의 배수이면 n²이 9의 배수라 성립합니다. 3의 배수가 아니면 n − 1, n + 1 중 정확히 하나만 3의 배수이므로 그 수가 9의 배수여야 하고, 이는 n ≡ 1 또는 8 (mod 9)와 같습니다. 즉 n을 9로 나눈 나머지가 0, 3, 6, 1, 8 중 하나이면 됩니다.\n4단계: 1~99는 9개씩 11묶음이고 묶음마다 5개가 해당하므로 55개, n = 100은 100 ≡ 1 (mod 9)이므로 해당합니다. 합계 56개입니다.\n확인: n = 3 → 9·8 = 72, n = 8 → 64·63 = 4032 = 36·112, n = 10 → 100·99 = 9900 = 36·275 는 성립하고, n = 2 → 12, n = 4 → 240 은 36의 배수가 아닙니다. 답: 56."
      },
      "en": {
        "prompt": "For how many positive integers n ≤ 100 is n⁴ − n² a multiple of 36?",
        "hint": "Factor n⁴ − n² = n²(n − 1)(n + 1). Since 36 = 4 × 9, examine the conditions for divisibility by 4 and by 9 separately.",
        "working": "Step 1: n⁴ − n² = n²(n − 1)(n + 1), and 36 = 4 × 9 with 4 and 9 coprime.\nStep 2: Divisibility by 4: if n is even then n² is a multiple of 4; if n is odd then (n−1)(n+1) is a product of two consecutive even numbers, hence a multiple of 8. So the factor 4 always works.\nStep 3: Divisibility by 9: if 3 | n then 9 | n², fine. Otherwise exactly one of n − 1, n + 1 is a multiple of 3, and that one must be a multiple of 9, i.e. n ≡ 1 or 8 (mod 9). So n mod 9 must be one of 0, 3, 6, 1, 8.\nStep 4: The numbers 1 to 99 form 11 complete blocks of 9, each containing 5 good residues, giving 55. Also n = 100 ≡ 1 (mod 9) works. The total is 56.\nCheck: n = 3 gives 9·8 = 72, n = 8 gives 64·63 = 4032 = 36·112, and n = 10 gives 100·99 = 9900 = 36·275, all multiples of 36, while n = 2 gives 12 and n = 4 gives 240, which are not. Answer: 56."
      },
      "zh-Hans": {
        "prompt": "对于不超过 100 的正整数 n,有多少个使得 n⁴ − n² 是 36 的倍数?",
        "hint": "先分解 n⁴ − n² = n²(n − 1)(n + 1)。因为 36 = 4 × 9,分别考虑被 4 整除和被 9 整除的条件。",
        "working": "第1步:n⁴ − n² = n²(n − 1)(n + 1),且 36 = 4 × 9,4 与 9 互质。\n第2步:被 4 整除:n 为偶数时 n² 是 4 的倍数;n 为奇数时 (n−1)(n+1) 是两个连续偶数之积,是 8 的倍数。所以 4 的条件总成立。\n第3步:被 9 整除:若 3 | n,则 9 | n²,成立。否则 n − 1 与 n + 1 中恰有一个是 3 的倍数,该数必须是 9 的倍数,即 n ≡ 1 或 8 (mod 9)。所以 n 除以 9 的余数必须是 0, 3, 6, 1, 8 之一。\n第4步:1 到 99 恰为 11 个完整的 9 个一组,每组有 5 个满足条件,共 55 个;另外 n = 100 ≡ 1 (mod 9) 也满足。总共 56 个。\n检验:n = 3 时 9·8 = 72,n = 8 时 64·63 = 4032 = 36·112,n = 10 时 100·99 = 9900 = 36·275,都是 36 的倍数;n = 2 时为 12,n = 4 时为 240,都不是。答案:56。"
      }
    }
  },
  {
    "number": 18,
    "answer": "9",
    "tags": [
      "system-of-equations",
      "complementary-counting",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "어떤 학교에 학생이 40명 있습니다. 이 중 정확히 5명은 체스, 수학, 로봇 동아리 어디에도 속하지 않습니다. 체스 동아리는 20명, 수학 동아리는 18명, 로봇 동아리는 14명입니다. 세 동아리 중 정확히 한 곳에만 속한 학생은 22명입니다. 정확히 두 곳에 속한 학생은 모두 몇 명입니까?",
        "hint": "어느 동아리에도 속하지 않은 학생을 빼면 적어도 한 곳에 속한 학생 수를 알 수 있습니다. 또 세 동아리의 인원을 모두 더하면 두 곳에 속한 학생은 두 번, 세 곳에 속한 학생은 세 번 세어집니다.",
        "working": "1단계: 여집합으로 세면 적어도 한 동아리에 속한 학생은 40 − 5 = 35명입니다. 정확히 한 곳, 두 곳, 세 곳에 속한 학생 수를 각각 a, b, c라 하면 a = 22이고 a + b + c = 35이므로 b + c = 13입니다. 2단계: 세 동아리의 인원 합은 20 + 18 + 14 = 52이고, 이는 a + 2b + 3c와 같습니다. 따라서 22 + 2b + 3c = 52, 즉 2b + 3c = 30입니다. 3단계: b = 13 − c를 대입하면 26 − 2c + 3c = 30이므로 c = 4, b = 9입니다. 확인: 22 + 9 + 4 = 35이고 22 + 2·9 + 3·4 = 52입니다. 따라서 정답은 9입니다."
      },
      "en": {
        "prompt": "A school has 40 students. Exactly 5 of them belong to none of the chess, math, and robotics clubs. The chess club has 20 members, the math club has 18 members, and the robotics club has 14 members. Exactly 22 students belong to exactly one of the three clubs. How many students belong to exactly two of the clubs?",
        "hint": "Remove the students in no club to find how many are in at least one club. Then notice that adding the three club sizes counts a student once for each club they belong to.",
        "working": "Step 1: By complementary counting, 40 − 5 = 35 students belong to at least one club. Let a, b, c be the numbers of students in exactly one, two, and three clubs. Then a = 22 and a + b + c = 35, so b + c = 13. Step 2: The club sizes add to 20 + 18 + 14 = 52, and this total equals a + 2b + 3c. So 22 + 2b + 3c = 52, giving 2b + 3c = 30. Step 3: Substitute b = 13 − c: 26 − 2c + 3c = 30, so c = 4 and b = 9. Check: 22 + 9 + 4 = 35 and 22 + 2·9 + 3·4 = 52. The answer is 9."
      },
      "zh-Hans": {
        "prompt": "某学校有40名学生。其中恰有5人不属于国际象棋、数学、机器人这三个社团中的任何一个。国际象棋社有20人,数学社有18人,机器人社有14人。恰好只属于其中一个社团的学生有22人。恰好属于两个社团的学生有多少人?",
        "hint": "先去掉不在任何社团的学生,得到至少参加一个社团的人数。再注意把三个社团的人数相加时,每个学生被计算的次数等于其参加的社团数。",
        "working": "第1步:用补集计数,至少参加一个社团的学生有 40 − 5 = 35 人。设恰属于一个、两个、三个社团的人数分别为 a、b、c,则 a = 22,且 a + b + c = 35,所以 b + c = 13。第2步:三个社团人数之和为 20 + 18 + 14 = 52,它等于 a + 2b + 3c,所以 22 + 2b + 3c = 52,即 2b + 3c = 30。第3步:代入 b = 13 − c,得 26 − 2c + 3c = 30,所以 c = 4,b = 9。检验:22 + 9 + 4 = 35,22 + 2·9 + 3·4 = 52。答案是 9。"
      }
    }
  },
  {
    "number": 19,
    "answer": "20",
    "tags": [
      "process-simulation",
      "casework",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "수직선의 0에서 출발한 말이 있습니다. 말은 6번 움직이며, 매번 정확히 1만큼 오른쪽 또는 왼쪽으로 갑니다. 가능한 2^6 = 64가지 이동 순서 중에서, 1번째부터 6번째 이동 후까지 말이 한 번도 0에 있지 않은 순서는 몇 가지입니까?",
        "hint": "왼쪽과 오른쪽을 바꾸면 양수 쪽에만 머무는 경우와 음수 쪽에만 머무는 경우가 서로 대응합니다. 양수 쪽에만 머무는 경우를 한 칸씩 표로 세어 보세요.",
        "working": "1단계: 0에 다시 오지 않으면 말은 계속 양수에만 있거나 계속 음수에만 있습니다. 좌우 대칭으로 두 경우의 수는 같으므로 계속 양수인 경우를 세어 2배 하면 됩니다. 2단계: 계속 양수일 때 k번 이동 후 각 위치로 가는 방법의 수를 셉니다(0을 밟는 경로는 제외). k=1: 위치1이 1가지. k=2: 위치2가 1가지. k=3: 위치1이 1가지, 위치3이 1가지. k=4: 위치2가 2가지, 위치4가 1가지. k=5: 위치1이 2가지, 위치3이 3가지, 위치5가 1가지. k=6: 위치2가 2+3=5가지, 위치4가 3+1=4가지, 위치6이 1가지. 3단계: 합은 5 + 4 + 1 = 10가지이므로 전체는 2 × 10 = 20가지입니다. 확인: 이는 C(6,3) = 20과 일치합니다. 정답은 20입니다."
      },
      "en": {
        "prompt": "A marker starts at 0 on the number line. In each of 6 moves it moves exactly 1 unit to the right or exactly 1 unit to the left. Of the 2^6 = 64 possible move sequences, how many have the marker not at 0 after any of the moves 1 through 6?",
        "hint": "If the marker never returns to 0, it stays on one side. Reflecting left and right swaps the two sides, so count the sequences that stay positive and then use symmetry.",
        "working": "Step 1: If the marker is never at 0 after the start, it stays entirely positive or entirely negative. Reflection (swapping left and right) shows these two cases have equal counts, so count the all-positive sequences and double. Step 2: Count ways to be at each position after k moves while staying positive. k=1: position 1 in 1 way. k=2: position 2 in 1 way. k=3: position 1 in 1 way, position 3 in 1 way. k=4: position 2 in 2 ways, position 4 in 1 way. k=5: position 1 in 2 ways, position 3 in 3 ways, position 5 in 1 way. k=6: position 2 in 2+3 = 5 ways, position 4 in 3+1 = 4 ways, position 6 in 1 way. Step 3: The total is 5 + 4 + 1 = 10, so the answer is 2 × 10 = 20. Check: this equals C(6,3) = 20. The answer is 20."
      },
      "zh-Hans": {
        "prompt": "数轴上有一枚棋子从0出发。它共移动6次,每次恰好向右或向左移动1个单位。在所有 2^6 = 64 种移动顺序中,有多少种使得棋子在第1次到第6次移动之后都不在0?",
        "hint": "如果棋子不再回到0,它就始终待在同一侧。左右互换会把两侧对应起来,所以先数始终为正的情形,再利用对称性。",
        "working": "第1步:若棋子之后从不在0,则它要么始终为正,要么始终为负。左右对调说明这两种情形个数相同,所以只需数始终为正的,再乘以2。第2步:数出在保持为正的前提下,k次移动后到达各位置的方法数。k=1:位置1有1种。k=2:位置2有1种。k=3:位置1有1种,位置3有1种。k=4:位置2有2种,位置4有1种。k=5:位置1有2种,位置3有3种,位置5有1种。k=6:位置2有2+3=5种,位置4有3+1=4种,位置6有1种。第3步:合计 5 + 4 + 1 = 10,所以答案为 2 × 10 = 20。检验:这与 C(6,3) = 20 一致。答案是 20。"
      }
    }
  },
  {
    "number": 20,
    "answer": "120",
    "tags": [
      "angle-chasing",
      "cyclic-quadrilateral",
      "inscribed-angle"
    ],
    "version": {
      "ko": {
        "prompt": "볼록사각형 ABCD가 원에 내접하고, 대각선 AC와 BD가 점 P에서 만납니다. ∠APB = 105°, ∠BAC = 40°, ∠CAD = 25°일 때, ∠ADC의 크기(도)를 구하시오.",
        "hint": "삼각형 ABP에서 ∠ABP를 먼저 구하세요. 같은 호에 대한 원주각은 같고, 원에 내접하는 사각형의 마주 보는 각의 합은 180°입니다.",
        "working": "1단계: 삼각형 ABP에서 ∠ABP = 180° − 105° − 40° = 35°입니다. 2단계: ∠DBC와 ∠DAC는 모두 호 DC에 대한 원주각이므로 ∠DBC = ∠DAC = 25°입니다. 그러면 ∠ABC = ∠ABD + ∠DBC = 35° + 25° = 60°입니다. 3단계: ABCD가 원에 내접하므로 ∠ADC = 180° − ∠ABC = 180° − 60° = 120°입니다. 확인: 호 BC, CD, DA, AB가 각각 80°, 50°, 70°, 160°로 합이 360°이고, ∠APB = (호 AB + 호 CD)/2 = (160° + 50°)/2 = 105°로 조건과 맞습니다. 정답은 120입니다."
      },
      "en": {
        "prompt": "A convex quadrilateral ABCD is inscribed in a circle, and its diagonals AC and BD meet at P. Given ∠APB = 105°, ∠BAC = 40°, and ∠CAD = 25°, find the measure of ∠ADC in degrees.",
        "hint": "First find ∠ABP from triangle ABP. Inscribed angles on the same arc are equal, and opposite angles of a cyclic quadrilateral add to 180°.",
        "working": "Step 1: In triangle ABP, ∠ABP = 180° − 105° − 40° = 35°. Step 2: ∠DBC and ∠DAC both subtend arc DC, so ∠DBC = ∠DAC = 25°. Hence ∠ABC = ∠ABD + ∠DBC = 35° + 25° = 60°. Step 3: Since ABCD is cyclic, ∠ADC = 180° − ∠ABC = 180° − 60° = 120°. Check: arcs BC, CD, DA, AB measure 80°, 50°, 70°, 160°, which total 360°, and ∠APB = (arc AB + arc CD)/2 = (160° + 50°)/2 = 105°, matching the given data. The answer is 120."
      },
      "zh-Hans": {
        "prompt": "凸四边形 ABCD 内接于圆,对角线 AC 与 BD 相交于点 P。已知 ∠APB = 105°,∠BAC = 40°,∠CAD = 25°,求 ∠ADC 的度数。",
        "hint": "先在三角形 ABP 中求出 ∠ABP。同弧所对的圆周角相等,圆内接四边形的对角之和为180°。",
        "working": "第1步:在三角形 ABP 中,∠ABP = 180° − 105° − 40° = 35°。第2步:∠DBC 与 ∠DAC 都是弧 DC 所对的圆周角,所以 ∠DBC = ∠DAC = 25°。于是 ∠ABC = ∠ABD + ∠DBC = 35° + 25° = 60°。第3步:因为 ABCD 是圆内接四边形,所以 ∠ADC = 180° − ∠ABC = 180° − 60° = 120°。检验:弧 BC、CD、DA、AB 分别为 80°、50°、70°、160°,合计360°,且 ∠APB = (弧AB + 弧CD)/2 = (160° + 50°)/2 = 105°,与已知条件相符。答案是 120。"
      }
    }
  },
  {
    "number": 21,
    "answer": "29",
    "tags": [
      "polynomial",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "실수 계수 다항식 P(x) = x^3 + ax^2 + bx + c를 x − 1로 나눈 나머지는 5, x + 1로 나눈 나머지는 −3, x − 2로 나눈 나머지는 12입니다. P(3)의 값을 구하시오.",
        "hint": "나머지정리에 따라 x − k로 나눈 나머지는 P(k)입니다. 세 조건으로 a, b, c에 대한 연립방정식을 세우세요.",
        "working": "1단계: 나머지정리로 P(1) = 5, P(−1) = −3, P(2) = 12입니다. 이를 식으로 쓰면 a + b + c = 4, a − b + c = −2, 4a + 2b + c = 4입니다. 2단계: 첫째 식에서 둘째 식을 빼면 2b = 6이므로 b = 3입니다. 그러면 a + c = 1이고 4a + c = −2이므로 3a = −3, a = −1, c = 2입니다. 3단계: P(x) = x^3 − x^2 + 3x + 2이므로 P(3) = 27 − 9 + 9 + 2 = 29입니다. 확인: P(1) = 5, P(−1) = −1 − 1 − 3 + 2 = −3, P(2) = 8 − 4 + 6 + 2 = 12로 모두 맞습니다. 정답은 29입니다."
      },
      "en": {
        "prompt": "The polynomial P(x) = x^3 + ax^2 + bx + c has real coefficients. When P(x) is divided by x − 1 the remainder is 5, when divided by x + 1 the remainder is −3, and when divided by x − 2 the remainder is 12. What is P(3)?",
        "hint": "By the Remainder Theorem, the remainder on division by x − k is P(k). Turn the three conditions into a system of equations for a, b, c.",
        "working": "Step 1: By the Remainder Theorem, P(1) = 5, P(−1) = −3, P(2) = 12. These give a + b + c = 4, a − b + c = −2, and 4a + 2b + c = 4. Step 2: Subtracting the second equation from the first gives 2b = 6, so b = 3. Then a + c = 1 and 4a + c = −2, so 3a = −3, giving a = −1 and c = 2. Step 3: P(x) = x^3 − x^2 + 3x + 2, so P(3) = 27 − 9 + 9 + 2 = 29. Check: P(1) = 5, P(−1) = −1 − 1 − 3 + 2 = −3, P(2) = 8 − 4 + 6 + 2 = 12, all as required. The answer is 29."
      },
      "zh-Hans": {
        "prompt": "实系数多项式 P(x) = x^3 + ax^2 + bx + c 除以 x − 1 的余数为5,除以 x + 1 的余数为 −3,除以 x − 2 的余数为12。求 P(3) 的值。",
        "hint": "由余数定理,除以 x − k 的余数就是 P(k)。把三个条件写成关于 a、b、c 的方程组。",
        "working": "第1步:由余数定理,P(1) = 5,P(−1) = −3,P(2) = 12,即 a + b + c = 4,a − b + c = −2,4a + 2b + c = 4。第2步:第一式减第二式得 2b = 6,所以 b = 3。于是 a + c = 1,4a + c = −2,相减得 3a = −3,所以 a = −1,c = 2。第3步:P(x) = x^3 − x^2 + 3x + 2,所以 P(3) = 27 − 9 + 9 + 2 = 29。检验:P(1) = 5,P(−1) = −1 − 1 − 3 + 2 = −3,P(2) = 8 − 4 + 6 + 2 = 12,均符合。答案是 29。"
      }
    }
  },
  {
    "number": 22,
    "answer": "170",
    "tags": [
      "tangent-circles",
      "circle-area",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 3인 원과 반지름이 7인 원이 접합니다. 두 원이 한 점에서만 만나는 것을 접한다고 하며, 두 원이 서로 바깥에서 접하는 경우와 반지름 3인 원이 반지름 7인 원 안에서 접하는 경우, 이렇게 두 가지 경우가 있습니다. 각각의 경우마다, 반지름이 7인 원과 중심이 같고 그 원과는 다른 제3의 원 가운데 반지름이 3인 원에 접하는 것을 생각합니다(바깥에서 접하든 안에서 접하든 모두 포함합니다). 가능한 제3의 원들의 넓이를 서로 다른 값만 모두 더한 뒤 π로 나눈 값을 구하세요.",
        "hint": "반지름 7인 원의 중심을 A, 반지름 3인 원의 중심을 B라 하고 두 중심 사이의 거리 AB를 두 경우에 대해 먼저 구하세요. 제3의 원은 중심이 A이므로, 접하는 조건을 AB와 반지름 r로 식을 세워 보세요.",
        "working": "1단계: 반지름 7인 원의 중심을 A, 반지름 3인 원의 중심을 B라 하고 AB = d라 합니다. 서로 바깥에서 접하면 d = 7 + 3 = 10이고, 작은 원이 큰 원 안에서 접하면 d = 7 − 3 = 4입니다.\n2단계: 제3의 원은 중심이 A이고 반지름이 r입니다. 이 원이 반지름 3인 원에 접하는 방법은 세 가지입니다. 바깥에서 접하면 d = r + 3, 반지름 3인 원을 안에 품고 접하면 d = r − 3, 제3의 원이 반지름 3인 원 안에 들어가 접하면 d = 3 − r입니다.\n3단계(경우 1, d = 10): r + 3 = 10이면 r = 7인데, 이는 처음 주어진 반지름 7인 원 자신이므로 제외합니다. r − 3 = 10이면 r = 13입니다. 3 − r = 10이면 r이 음수가 되어 불가능합니다. 따라서 r = 13입니다.\n4단계(경우 2, d = 4): r + 3 = 4이면 r = 1입니다. r − 3 = 4이면 r = 7인데 이것도 처음 주어진 원 자신이므로 제외합니다. 3 − r = 4이면 r = −1이 되어 불가능합니다. 따라서 r = 1입니다.\n5단계: 가능한 제3의 원은 반지름 13인 원과 반지름 1인 원이고 넓이는 각각 169π와 π로 서로 다릅니다. 합은 170π이므로 π로 나누면 170입니다.\n확인: 반지름 13인 원과 거리 10만큼 떨어진 반지름 3인 원은 13 − 3 = 10이므로 안쪽에서 접합니다. 반지름 1인 원과 거리 4만큼 떨어진 반지름 3인 원은 1 + 3 = 4이므로 바깥에서 접합니다. 답은 170입니다."
      },
      "en": {
        "prompt": "A circle of radius 3 and a circle of radius 7 are tangent. Two circles are tangent when they meet at exactly one point; there are two possible cases: the circles touch from the outside of each other, or the radius-3 circle lies inside the radius-7 circle and touches it. In each case, consider a third circle, different from the radius-7 circle, that has the same center as the radius-7 circle and is tangent to the radius-3 circle (touching from the outside or from the inside both count). Add up the distinct possible areas of the third circle over both cases, and divide the sum by π. What is the result?",
        "hint": "Let A be the center of the radius-7 circle and B the center of the radius-3 circle. First find the distance AB in each of the two cases. The third circle is centered at A, so write the tangency condition using AB and its radius r.",
        "working": "Step 1: Let A be the center of the radius-7 circle, B the center of the radius-3 circle, and d = AB. If the two given circles touch from the outside, d = 7 + 3 = 10. If the small circle lies inside the large one and touches it, d = 7 − 3 = 4.\nStep 2: The third circle has center A and radius r. It can be tangent to the radius-3 circle in three ways: touching from the outside, d = r + 3; enclosing the radius-3 circle and touching it, d = r − 3; or lying inside the radius-3 circle and touching it, d = 3 − r.\nStep 3 (Case 1, d = 10): r + 3 = 10 gives r = 7, which is the given radius-7 circle itself, so it is excluded. r − 3 = 10 gives r = 13. 3 − r = 10 would make r negative, which is impossible. So r = 13.\nStep 4 (Case 2, d = 4): r + 3 = 4 gives r = 1. r − 3 = 4 gives r = 7, which is again the given circle itself, so it is excluded. 3 − r = 4 gives r = −1, which is impossible. So r = 1.\nStep 5: The possible third circles have radius 13 and radius 1, with different areas 169π and π. Their sum is 170π, and dividing by π gives 170.\nCheck: The radius-13 circle and the radius-3 circle at distance 10 satisfy 13 − 3 = 10, so they touch from the inside. The radius-1 circle and the radius-3 circle at distance 4 satisfy 1 + 3 = 4, so they touch from the outside. The answer is 170."
      },
      "zh-Hans": {
        "prompt": "半径为3的圆与半径为7的圆相切。两圆恰好只有一个公共点时称为相切，共有两种情形：两圆互相外切，或者半径为3的圆在半径为7的圆内部与其内切。在每种情形中，考虑与半径为7的圆同心、且不同于该圆的第三个圆，并要求它与半径为3的圆相切（外切或内切都算）。把所有可能的第三个圆的不同面积相加，再除以π，结果是多少？",
        "hint": "设半径为7的圆的圆心为A，半径为3的圆的圆心为B。先分别求出两种情形下的圆心距AB。第三个圆的圆心是A，用AB与它的半径r列出相切的条件。",
        "working": "第1步：设半径为7的圆的圆心为A，半径为3的圆的圆心为B，AB = d。若两个已知圆外切，则d = 7 + 3 = 10；若小圆在大圆内部与其内切，则d = 7 − 3 = 4。\n第2步：第三个圆的圆心为A，半径为r。它与半径为3的圆相切有三种方式：外切时d = r + 3；把半径为3的圆包在里面并相切时d = r − 3；落在半径为3的圆内部并相切时d = 3 − r。\n第3步（情形1，d = 10）：r + 3 = 10得r = 7，但这就是已知的半径为7的圆本身，应排除。r − 3 = 10得r = 13。3 − r = 10会使r为负数，不可能。所以r = 13。\n第4步（情形2，d = 4）：r + 3 = 4得r = 1。r − 3 = 4得r = 7，同样是已知的圆本身，应排除。3 − r = 4得r = −1，不可能。所以r = 1。\n第5步：可能的第三个圆的半径为13和1，面积分别是169π和π，互不相同。它们的和为170π，除以π得170。\n检验：半径为13的圆与相距10的半径为3的圆满足13 − 3 = 10，所以内切；半径为1的圆与相距4的半径为3的圆满足1 + 3 = 4，所以外切。答案是170。"
      }
    }
  },
  {
    "number": 23,
    "answer": "31/72",
    "tags": [
      "geometric-probability",
      "independent-events",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "아나와 벤은 각각 오후 1시부터 2시 사이의 임의의 시각에 서로 독립적으로 카페에 도착하며, 모든 시각은 같은 가능성을 가집니다. 아나가 먼저 도착하면 10분을 기다리고, 벤이 먼저 도착하면 20분을 기다립니다(기다리는 시간 안에 상대가 오지 않으면 떠납니다). 두 사람이 만날 확률을 구하시오.",
        "hint": "도착 시각을 (a, b)로 보고 0 이상 60 이하인 정사각형 위의 점으로 생각하세요. 누가 먼저 오는지에 따라 만나는 조건이 다르니 두 경우로 나누어 넓이를 구하세요.",
        "working": "1단계: 아나와 벤의 도착 시각을 분 단위로 a, b (0 ≤ a, b ≤ 60)라 하면 전체 넓이는 60 × 60 = 3600입니다. 2단계: a ≤ b인 경우(아나가 먼저)는 b − a ≤ 10일 때 만납니다. 이 경우의 전체 넓이는 1800이고, 만나지 못하는 영역은 직각변이 50인 직각이등변삼각형으로 넓이가 1250이므로 만나는 넓이는 550입니다. b < a인 경우(벤이 먼저)는 a − b ≤ 20일 때 만납니다. 만나지 못하는 영역은 직각변이 40인 삼각형으로 넓이 800이므로 만나는 넓이는 1800 − 800 = 1000입니다. 3단계: 확률은 (550 + 1000)/3600 = 1550/3600 = 31/72입니다. 확인: 1550과 3600은 모두 50으로 나뉘어 31/72가 됩니다. 정답은 31/72입니다."
      },
      "en": {
        "prompt": "Ana and Ben each arrive at a cafe at a random time between 1:00 and 2:00 p.m., independently, with all times equally likely. If Ana arrives first she waits 10 minutes; if Ben arrives first he waits 20 minutes (each leaves if the other has not come within that time). What is the probability that they meet?",
        "hint": "Treat the arrival times (a, b) as a point in a 60 by 60 square. The meeting condition depends on who arrives first, so split into two cases and compute areas.",
        "working": "Step 1: Let a and b be the arrival times in minutes, 0 ≤ a, b ≤ 60. The total area is 60 × 60 = 3600. Step 2: Case a ≤ b (Ana first): they meet when b − a ≤ 10. This half of the square has area 1800, and the non-meeting part is a right triangle with legs 50, area 1250, so the meeting area is 550. Case b < a (Ben first): they meet when a − b ≤ 20. The non-meeting part is a right triangle with legs 40, area 800, so the meeting area is 1800 − 800 = 1000. Step 3: The probability is (550 + 1000)/3600 = 1550/3600 = 31/72. Check: dividing numerator and denominator by 50 gives 31/72. The answer is 31/72."
      },
      "zh-Hans": {
        "prompt": "阿娜和本各自在下午1:00到2:00之间的随机时刻独立地到达一家咖啡馆,所有时刻等可能。如果阿娜先到,她等10分钟;如果本先到,他等20分钟(若对方在等待时间内未到,则离开)。两人见面的概率是多少?",
        "hint": "把到达时刻 (a, b) 看成边长为60的正方形内的一点。谁先到决定了见面条件,所以分成两种情形求面积。",
        "working": "第1步:设两人到达时刻(单位:分钟)为 a、b,0 ≤ a, b ≤ 60,总面积为 60 × 60 = 3600。第2步:情形 a ≤ b(阿娜先到):当 b − a ≤ 10 时见面。这一半正方形面积为1800,不见面的部分是直角边为50的直角三角形,面积1250,所以见面的面积为550。情形 b < a(本先到):当 a − b ≤ 20 时见面。不见面的部分是直角边为40的直角三角形,面积800,所以见面的面积为 1800 − 800 = 1000。第3步:概率为 (550 + 1000)/3600 = 1550/3600 = 31/72。检验:分子分母同除以50得 31/72。答案是 31/72。"
      }
    }
  },
  {
    "number": 24,
    "answer": "33",
    "tags": [
      "function",
      "inequality",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "f는 양의 정수에서 양의 정수로 가는 함수이고, 모든 양의 정수 m, n에 대해 f(m + n) ≤ f(m) + f(n)을 만족합니다. f(3) = 7, f(5) = 11일 때, f(15)가 가질 수 있는 가장 큰 값을 구하세요.",
        "hint": "15 = 5 + 5 + 5로 쓰면 f(15)의 위쪽 한계를 알 수 있습니다. 그 한계가 실제로 나오는지 보이려면, 조각의 크기마다 비용을 정하고 합이 n인 분할 중 비용이 가장 작은 것을 f(n)으로 정의해 보세요.",
        "working": "1단계(위쪽 한계): 주어진 부등식을 두 번 쓰면 f(15) ≤ f(10) + f(5) ≤ f(5) + f(5) + f(5) = 11 + 11 + 11 = 33입니다. 따라서 f(15)는 33보다 클 수 없습니다.\n2단계(함수 만들기): 크기가 k인 조각의 비용을 c1 = 100, c2 = 100, c3 = 7, c4 = 26, c5 = 11로 정합니다. 양의 정수 n을 크기 1~5인 조각들의 합으로 나누는 모든 방법(분할)을 생각하고, 각 분할의 비용을 조각 비용의 합으로 정의하여 f(n)을 비용의 최솟값으로 정의합니다. 1만 n개 쓰는 분할이 항상 있으므로 f(n)은 잘 정의되고, 비용이 모두 양의 정수이므로 f(n)은 양의 정수입니다.\n3단계(부등식 확인): m과 n의 최저 비용 분할을 각각 잡아 이어 붙이면 m + n의 분할이 되고 그 비용은 f(m) + f(n)입니다. f(m + n)은 비용의 최솟값이므로 이보다 크지 않습니다. 따라서 f(m + n) ≤ f(m) + f(n)이 항상 성립합니다.\n4단계(f(3) = 7): 3의 분할은 3(비용 7), 2 + 1(비용 200), 1 + 1 + 1(비용 300)뿐입니다. 최솟값은 7이므로 f(3) = 7입니다.\n5단계(f(5) = 11): 조각 1이나 2가 들어가면 비용이 100 이상입니다. 조각 3, 4, 5만으로 합 5를 만드는 방법은 5 하나뿐이고 비용은 11입니다. 따라서 f(5) = 11입니다.\n6단계(f(15) = 33): 조각 1이나 2가 들어간 분할은 비용이 100 이상이므로 33보다 큽니다. 조각 3, 4, 5만 쓰는 분할에서 3이 a개, 4가 b개, 5가 c개라 하면 3a + 4b + 5c = 15입니다. 가능한 경우는 (a, b, c) = (5, 0, 0), (0, 0, 3), (2, 1, 1), (1, 3, 0)이고 비용 7a + 26b + 11c는 각각 35, 33, 51, 85입니다. 최솟값은 33이므로 f(15) = 33입니다.\n확인: 2~6단계의 f는 조건을 모두 만족하며 f(15) = 33이고, 1단계에서 f(15) ≤ 33임을 보였으므로 최댓값은 33입니다."
      },
      "en": {
        "prompt": "Let f be a function from the positive integers to the positive integers such that f(m + n) ≤ f(m) + f(n) for all positive integers m and n. If f(3) = 7 and f(5) = 11, what is the largest possible value of f(15)?",
        "hint": "Writing 15 = 5 + 5 + 5 gives an upper bound for f(15). To show the bound can really be reached, give each piece size a cost and define f(n) as the cheapest way to split n into pieces.",
        "working": "Step 1 (upper bound): Using the given inequality twice, f(15) ≤ f(10) + f(5) ≤ f(5) + f(5) + f(5) = 11 + 11 + 11 = 33. So f(15) can never be larger than 33.\nStep 2 (build a function): Give a piece of size k the cost c1 = 100, c2 = 100, c3 = 7, c4 = 26, c5 = 11. For a positive integer n, consider every way (partition) to write n as a sum of pieces of sizes 1 to 5; the cost of a partition is the sum of its piece costs. Define f(n) to be the smallest cost. The partition made of n ones always exists, so f(n) is well defined, and since all costs are positive integers, f(n) is a positive integer.\nStep 3 (check the inequality): Take a cheapest partition of m and a cheapest partition of n and put them together. This is a partition of m + n with cost f(m) + f(n). Since f(m + n) is the smallest possible cost, f(m + n) ≤ f(m) + f(n) always holds.\nStep 4 (f(3) = 7): The partitions of 3 are 3 (cost 7), 2 + 1 (cost 200), and 1 + 1 + 1 (cost 300). The smallest is 7, so f(3) = 7.\nStep 5 (f(5) = 11): A partition containing a 1 or a 2 costs at least 100. Using only pieces 3, 4, 5, the only way to make 5 is the single piece 5, with cost 11. So f(5) = 11.\nStep 6 (f(15) = 33): A partition containing a 1 or a 2 costs at least 100, which is more than 33. For partitions using only 3, 4, 5 with a threes, b fours, c fives, we need 3a + 4b + 5c = 15. The possibilities are (a, b, c) = (5, 0, 0), (0, 0, 3), (2, 1, 1), (1, 3, 0), with costs 7a + 26b + 11c equal to 35, 33, 51, 85. The smallest is 33, so f(15) = 33.\nCheck: The function from Steps 2 to 6 satisfies every condition and has f(15) = 33, and Step 1 showed f(15) ≤ 33, so the largest possible value is 33."
      },
      "zh-Hans": {
        "prompt": "设f是从正整数到正整数的函数，对所有正整数m、n都有f(m + n) ≤ f(m) + f(n)。若f(3) = 7，f(5) = 11，求f(15)可能取到的最大值。",
        "hint": "把15写成5 + 5 + 5，可以得到f(15)的上界。为了说明这个上界真的能取到，可以给每种大小的小块规定一个费用，把f(n)定义为把n拆成若干小块时的最小总费用。",
        "working": "第1步（上界）：把已知不等式用两次，得f(15) ≤ f(10) + f(5) ≤ f(5) + f(5) + f(5) = 11 + 11 + 11 = 33。所以f(15)不可能大于33。\n第2步（构造函数）：规定大小为k的小块的费用为c1 = 100，c2 = 100，c3 = 7，c4 = 26，c5 = 11。对正整数n，考虑把n写成若干个大小为1到5的小块之和的所有方式（分拆），分拆的费用就是各小块费用之和。定义f(n)为最小费用。由n个1组成的分拆总是存在，所以f(n)有定义；费用都是正整数，所以f(n)是正整数。\n第3步（验证不等式）：取m的一个最小费用分拆和n的一个最小费用分拆，把它们合在一起就是m + n的一个分拆，费用为f(m) + f(n)。而f(m + n)是最小费用，所以f(m + n) ≤ f(m) + f(n)总成立。\n第4步（f(3) = 7）：3的分拆只有3（费用7）、2 + 1（费用200）、1 + 1 + 1（费用300）。最小值是7，所以f(3) = 7。\n第5步（f(5) = 11）：含有1或2的分拆费用至少为100。只用3、4、5时，拼成5的方式只有单块5，费用为11。所以f(5) = 11。\n第6步（f(15) = 33）：含有1或2的分拆费用至少为100，大于33。只用3、4、5的分拆，设有a个3、b个4、c个5，则3a + 4b + 5c = 15。可能的情形为(a, b, c) = (5, 0, 0)、(0, 0, 3)、(2, 1, 1)、(1, 3, 0)，对应的费用7a + 26b + 11c分别为35、33、51、85。最小值是33，所以f(15) = 33。\n检验：第2到第6步构造的f满足全部条件且f(15) = 33，而第1步已证f(15) ≤ 33，所以最大值为33。"
      }
    }
  },
  {
    "number": 25,
    "answer": "169",
    "tags": [
      "modular-arithmetic",
      "number-base",
      "power-of-2"
    ],
    "version": {
      "ko": {
        "prompt": "2026 이하의 양의 정수 n 중에서, 2^n을 7진법으로 나타냈을 때 일의 자리 숫자가 1이고, 5진법으로 나타냈을 때 일의 자리 숫자가 4인 것은 모두 몇 개입니까?",
        "hint": "b진법에서 일의 자리 숫자는 b로 나눈 나머지입니다. 2의 거듭제곱을 7로 나눈 나머지와 5로 나눈 나머지의 주기를 각각 찾아 합치세요.",
        "working": "1단계: 7진법의 일의 자리는 2^n을 7로 나눈 나머지입니다. n = 1, 2, 3, …에서 나머지는 2, 4, 1이 반복되므로 나머지가 1일 조건은 n이 3의 배수일 때입니다. 5진법의 일의 자리는 2^n을 5로 나눈 나머지이며, 2, 4, 3, 1이 반복되므로 나머지가 4일 조건은 n ≡ 2 (mod 4)입니다. 2단계: n ≡ 0 (mod 3)이고 n ≡ 2 (mod 4)이면 n ≡ 6 (mod 12)입니다. 3단계: n = 6, 18, …, 2022이고 (2022 − 6)/12 + 1 = 168 + 1 = 169개입니다(다음 값 2034는 2026보다 큽니다). 확인: 2^6 = 64 = 121(7진법), 224(5진법)로 일의 자리가 각각 1, 4입니다. 정답은 169입니다."
      },
      "en": {
        "prompt": "For how many positive integers n ≤ 2026 does the base-7 representation of 2^n end in the digit 1 and the base-5 representation of 2^n end in the digit 4?",
        "hint": "The last digit in base b is the remainder upon division by b. Find the repeating pattern of 2^n modulo 7 and modulo 5, then combine the two conditions.",
        "working": "Step 1: The last base-7 digit of 2^n is 2^n mod 7. For n = 1, 2, 3, … the remainders repeat 2, 4, 1, so the digit is 1 exactly when 3 divides n. The last base-5 digit is 2^n mod 5, which repeats 2, 4, 3, 1, so the digit is 4 exactly when n ≡ 2 (mod 4). Step 2: n ≡ 0 (mod 3) and n ≡ 2 (mod 4) together give n ≡ 6 (mod 12). Step 3: The valid n are 6, 18, …, 2022, which is (2022 − 6)/12 + 1 = 168 + 1 = 169 values (the next one, 2034, exceeds 2026). Check: 2^6 = 64 = 121 in base 7 and 224 in base 5, ending in 1 and 4 respectively. The answer is 169."
      },
      "zh-Hans": {
        "prompt": "在不超过2026的正整数 n 中,有多少个使得 2^n 的7进制表示以数字1结尾,并且 2^n 的5进制表示以数字4结尾?",
        "hint": "b进制表示的末位数字就是除以 b 的余数。分别找出 2^n 除以7和除以5的余数的周期,再把两个条件合并。",
        "working": "第1步:7进制的末位是 2^n 除以7的余数。当 n = 1, 2, 3, … 时余数按 2, 4, 1 循环,所以末位为1当且仅当 n 是3的倍数。5进制的末位是 2^n 除以5的余数,按 2, 4, 3, 1 循环,所以末位为4当且仅当 n ≡ 2 (mod 4)。第2步:n ≡ 0 (mod 3) 且 n ≡ 2 (mod 4) 合起来得 n ≡ 6 (mod 12)。第3步:满足条件的 n 为 6, 18, …, 2022,共 (2022 − 6)/12 + 1 = 168 + 1 = 169 个(下一个2034超过2026)。检验:2^6 = 64,在7进制中为121,在5进制中为224,末位分别是1和4。答案是 169。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2022 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
