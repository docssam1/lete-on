// GFIELD-authored, item-specific analogous practice linked to 2022 AMC 12A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "47/14",
    "tags": [
      "continued-fraction",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "3 + 1/(2 + 1/(1 + 1/4)) 의 값을 기약분수로 나타내시오.",
        "hint": "가장 안쪽의 1 + 1/4 부터 계산하고, 바깥쪽으로 한 겹씩 풀어 나가세요. 분수의 역수를 취하는 단계를 잊지 마세요.",
        "working": "1단계: 가장 안쪽부터 계산하면 1 + 1/4 = 5/4 이다. 2단계: 2 + 1/(5/4) = 2 + 4/5 = 14/5 이다. 3단계: 3 + 1/(14/5) = 3 + 5/14 = 42/14 + 5/14 = 47/14 이다. 47과 14는 서로소이므로 기약분수이다. 답: 47/14."
      },
      "en": {
        "prompt": "Evaluate 3 + 1/(2 + 1/(1 + 1/4)) and write the result as a fraction in lowest terms.",
        "hint": "Start with the innermost expression 1 + 1/4 and work outward one layer at a time. Remember to take the reciprocal at each layer.",
        "working": "Step 1: Innermost first: 1 + 1/4 = 5/4. Step 2: Then 2 + 1/(5/4) = 2 + 4/5 = 14/5. Step 3: Finally 3 + 1/(14/5) = 3 + 5/14 = 42/14 + 5/14 = 47/14. Since 47 and 14 share no common factor, the fraction is in lowest terms. Answer: 47/14."
      },
      "zh-Hans": {
        "prompt": "计算 3 + 1/(2 + 1/(1 + 1/4))，并把结果写成最简分数。",
        "hint": "先算最里面的 1 + 1/4，再由内向外一层一层地算，每一层都要取倒数。",
        "working": "第1步：先算最里层：1 + 1/4 = 5/4。第2步：2 + 1/(5/4) = 2 + 4/5 = 14/5。第3步：3 + 1/(14/5) = 3 + 5/14 = 42/14 + 5/14 = 47/14。因为 47 与 14 互质，所以这是最简分数。答案：47/14。"
      }
    }
  },
  {
    "number": 2,
    "answer": "7",
    "tags": [
      "system-of-equations",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y가 y = 2x − 5 와 3x + 2y = 18 을 모두 만족한다. x + y 의 값은 얼마인가?",
        "hint": "첫 번째 식을 두 번째 식의 y 자리에 대입하면 x에 대한 일차방정식 하나가 됩니다.",
        "working": "1단계: y = 2x − 5 를 3x + 2y = 18 에 대입하면 3x + 2(2x − 5) = 18 이다. 2단계: 7x − 10 = 18 이므로 7x = 28, x = 4 이다. 3단계: y = 2·4 − 5 = 3 이다. 검산: 3·4 + 2·3 = 12 + 6 = 18 이 성립한다. 따라서 x + y = 4 + 3 = 7 이다. 답: 7."
      },
      "en": {
        "prompt": "Real numbers x and y satisfy both y = 2x − 5 and 3x + 2y = 18. What is the value of x + y?",
        "hint": "Substitute the first equation in place of y in the second equation. This leaves a single linear equation in x.",
        "working": "Step 1: Substitute y = 2x − 5 into 3x + 2y = 18 to get 3x + 2(2x − 5) = 18. Step 2: Then 7x − 10 = 18, so 7x = 28 and x = 4. Step 3: y = 2·4 − 5 = 3. Check: 3·4 + 2·3 = 12 + 6 = 18, which holds. So x + y = 4 + 3 = 7. Answer: 7."
      },
      "zh-Hans": {
        "prompt": "实数 x、y 同时满足 y = 2x − 5 和 3x + 2y = 18。x + y 的值是多少？",
        "hint": "把第一个方程代入第二个方程中 y 的位置，就得到一个关于 x 的一元一次方程。",
        "working": "第1步：把 y = 2x − 5 代入 3x + 2y = 18，得 3x + 2(2x − 5) = 18。第2步：化简得 7x − 10 = 18，所以 7x = 28，x = 4。第3步：y = 2·4 − 5 = 3。检验：3·4 + 2·3 = 12 + 6 = 18，成立。因此 x + y = 4 + 3 = 7。答案：7。"
      }
    }
  },
  {
    "number": 3,
    "answer": "180",
    "tags": [
      "area",
      "tiling",
      "rectangle"
    ],
    "version": {
      "ko": {
        "prompt": "가로 12피트, 세로 15피트인 직사각형 바닥을 빈틈과 겹침 없이 타일로 덮으려 한다. 타일은 모두 가로 8인치, 세로 18인치인 직사각형이다. 필요한 타일은 모두 몇 장인가? (1피트 = 12인치)",
        "hint": "단위를 인치로 통일한 뒤, 바닥의 넓이를 타일 한 장의 넓이로 나누어 보세요. 실제로 빈틈 없이 깔 수 있는지도 변의 길이로 확인해 보세요.",
        "working": "1단계: 바닥은 12피트 = 144인치, 15피트 = 180인치이므로 넓이는 144 × 180 = 25920 제곱인치이다. 2단계: 타일 한 장의 넓이는 8 × 18 = 144 제곱인치이므로 25920 ÷ 144 = 180 이다. 3단계: 검산: 144 ÷ 8 = 18줄, 180 ÷ 18 = 10줄이 정확히 나누어떨어지므로 18 × 10 = 180장으로 빈틈 없이 깔 수 있다. 답: 180."
      },
      "en": {
        "prompt": "A rectangular floor measures 12 feet by 15 feet and is to be covered with tiles with no gaps or overlaps. Each tile is a rectangle 8 inches by 18 inches. How many tiles are needed? (1 foot = 12 inches)",
        "hint": "Convert everything to inches, then divide the area of the floor by the area of one tile. Also check with side lengths that the tiles really fit without gaps.",
        "working": "Step 1: The floor is 12 ft = 144 in by 15 ft = 180 in, so its area is 144 × 180 = 25920 square inches. Step 2: One tile has area 8 × 18 = 144 square inches, so 25920 ÷ 144 = 180. Step 3: Check: 144 ÷ 8 = 18 and 180 ÷ 18 = 10 are whole numbers, so a grid of 18 × 10 = 180 tiles fits exactly. Answer: 180."
      },
      "zh-Hans": {
        "prompt": "一块长 12 英尺、宽 15 英尺的长方形地面要用瓷砖铺满，不留空隙也不重叠。每块瓷砖都是 8 英寸 × 18 英寸的长方形。一共需要多少块瓷砖？（1 英尺 = 12 英寸）",
        "hint": "先把单位统一为英寸，再用地面面积除以一块瓷砖的面积。还要用边长检验瓷砖确实能无缝铺满。",
        "working": "第1步：地面为 12 英尺 = 144 英寸，15 英尺 = 180 英寸，面积为 144 × 180 = 25920 平方英寸。第2步：一块瓷砖面积为 8 × 18 = 144 平方英寸，所以 25920 ÷ 144 = 180。第3步：检验：144 ÷ 8 = 18，180 ÷ 18 = 10，都能整除，因此按 18 × 10 = 180 块整齐排列恰好铺满。答案：180。"
      }
    }
  },
  {
    "number": 4,
    "answer": "120",
    "tags": [
      "least-common-multiple",
      "greatest-common-divisor",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "두 양의 정수 a, b의 최대공약수는 12이고 최소공배수는 360이다. a = 36 일 때, b의 값은 얼마인가?",
        "hint": "두 수의 곱은 최대공약수와 최소공배수의 곱과 같습니다. 구한 값이 조건에 맞는지는 소인수분해로 확인해 보세요.",
        "working": "1단계: 두 수의 곱 = 최대공약수 × 최소공배수 이므로 36·b = 12 × 360 = 4320 이다. 2단계: b = 4320 ÷ 36 = 120 이다. 3단계: 검산: 36 = 2²·3², 120 = 2³·3·5 이므로 최대공약수는 2²·3 = 12, 최소공배수는 2³·3²·5 = 360 으로 조건에 맞는다. 답: 120."
      },
      "en": {
        "prompt": "Two positive integers a and b have greatest common divisor 12 and least common multiple 360. If a = 36, what is b?",
        "hint": "The product of two numbers equals the product of their GCD and LCM. Then verify your value using prime factorizations.",
        "working": "Step 1: The product of two numbers equals GCD × LCM, so 36·b = 12 × 360 = 4320. Step 2: Therefore b = 4320 ÷ 36 = 120. Step 3: Check: 36 = 2²·3² and 120 = 2³·3·5, so the GCD is 2²·3 = 12 and the LCM is 2³·3²·5 = 360, as required. Answer: 120."
      },
      "zh-Hans": {
        "prompt": "两个正整数 a、b 的最大公约数为 12，最小公倍数为 360。若 a = 36，则 b 等于多少？",
        "hint": "两个数的乘积等于它们的最大公约数与最小公倍数的乘积。求出后可以用质因数分解来检验。",
        "working": "第1步：两数之积 = 最大公约数 × 最小公倍数，所以 36·b = 12 × 360 = 4320。第2步：b = 4320 ÷ 36 = 120。第3步：检验：36 = 2²·3²，120 = 2³·3·5，所以最大公约数为 2²·3 = 12，最小公倍数为 2³·3²·5 = 360，符合条件。答案：120。"
      }
    }
  },
  {
    "number": 5,
    "answer": "33",
    "tags": [
      "lattice-point",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 x좌표와 y좌표가 모두 양의 정수인 점 (x, y) 중 직선 4x + 7y = 100 위에 있는 모든 점을 생각한다. 이 점들의 x좌표의 합은 얼마인가?",
        "hint": "y를 하나 정하면 x가 정수인지 바로 확인할 수 있습니다. 조건을 만족하는 y의 규칙을 찾으면 x좌표들이 등차수열을 이룹니다.",
        "working": "1단계: 4x = 100 − 7y 에서 100 − 7y 가 4의 배수여야 하므로 y는 4의 배수이다. y = 4k 로 놓으면 x = 25 − 7k 이다. 2단계: x > 0, y > 0 이므로 k = 1, 2, 3 이고 점은 (18, 4), (11, 8), (4, 12) 이다. 3단계: x좌표 18, 11, 4 는 공차 −7인 등차수열이므로 합은 3·(18 + 4)/2 = 33 이다. 검산: 4·18 + 7·4 = 72 + 28 = 100 이다. 답: 33."
      },
      "en": {
        "prompt": "Consider all points (x, y) in the coordinate plane with both x and y positive integers that lie on the line 4x + 7y = 100. What is the sum of the x-coordinates of these points?",
        "hint": "Once y is chosen, you can check whether x is an integer. The valid values of y follow a pattern, and the resulting x-coordinates form an arithmetic sequence.",
        "working": "Step 1: From 4x = 100 − 7y, the number 100 − 7y must be a multiple of 4, so y is a multiple of 4. Write y = 4k; then x = 25 − 7k. Step 2: With x > 0 and y > 0 we get k = 1, 2, 3, giving the points (18, 4), (11, 8), (4, 12). Step 3: The x-coordinates 18, 11, 4 form an arithmetic sequence with common difference −7, so their sum is 3·(18 + 4)/2 = 33. Check: 4·18 + 7·4 = 72 + 28 = 100. Answer: 33."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，考虑直线 4x + 7y = 100 上所有横、纵坐标都是正整数的点 (x, y)。这些点的横坐标之和是多少？",
        "hint": "确定 y 之后就能判断 x 是否为整数。找出 y 的取值规律，这些点的横坐标会构成等差数列。",
        "working": "第1步：由 4x = 100 − 7y，知 100 − 7y 必须是 4 的倍数，所以 y 是 4 的倍数。设 y = 4k，则 x = 25 − 7k。第2步：由 x > 0，y > 0 得 k = 1, 2, 3，对应的点为 (18, 4)、(11, 8)、(4, 12)。第3步：横坐标 18, 11, 4 是公差为 −7 的等差数列，和为 3·(18 + 4)/2 = 33。检验：4·18 + 7·4 = 72 + 28 = 100。答案：33。"
      }
    }
  },
  {
    "number": 6,
    "answer": "8",
    "tags": [
      "mean",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 세 양의 정수의 평균이 5이고, 세 수는 모두 9 이하이다. 이런 세 수의 조합 {a, b, c}는 순서를 구분하지 않을 때 모두 몇 가지인가?",
        "hint": "평균이 5이므로 세 수의 합이 정해집니다. 가장 작은 수 a = 1, 2, 3, … 로 경우를 나누어 나머지 두 수의 가능한 쌍을 세어 보세요.",
        "working": "1단계: 합은 3 × 5 = 15 이고, a < b < c ≤ 9 로 놓는다. 2단계: a = 1 이면 b + c = 14 → (5, 9), (6, 8) 로 2가지. a = 2 이면 b + c = 13 → (4, 9), (5, 8), (6, 7) 로 3가지. a = 3 이면 b + c = 12 → (4, 8), (5, 7) 로 2가지. a = 4 이면 b + c = 11 → (5, 6) 으로 1가지. a ≥ 5 이면 b + c ≤ 10 인데 b ≥ 6, c ≥ 7 이어야 하므로 불가능하다. 3단계: 합하면 2 + 3 + 2 + 1 = 8 이다. 검산: 예를 들어 {1, 5, 9} 는 합 15, 모두 9 이하이다. 답: 8."
      },
      "en": {
        "prompt": "Three distinct positive integers have mean 5, and each is at most 9. How many such sets {a, b, c} are there, where order does not matter?",
        "hint": "The mean fixes the sum of the three numbers. Split into cases by the smallest number a = 1, 2, 3, … and count the possible pairs for the other two.",
        "working": "Step 1: The sum is 3 × 5 = 15. Write the numbers as a < b < c ≤ 9. Step 2: If a = 1, then b + c = 14: (5, 9), (6, 8), 2 sets. If a = 2, then b + c = 13: (4, 9), (5, 8), (6, 7), 3 sets. If a = 3, then b + c = 12: (4, 8), (5, 7), 2 sets. If a = 4, then b + c = 11: (5, 6), 1 set. If a ≥ 5, then b ≥ 6 and c ≥ 7 would make the sum at least 18, which is too large, so no sets. Step 3: The total is 2 + 3 + 2 + 1 = 8. Check: {1, 5, 9} has sum 15 and every number is at most 9. Answer: 8."
      },
      "zh-Hans": {
        "prompt": "三个互不相同的正整数的平均数为 5，且每个数都不超过 9。不考虑顺序，这样的三元组 {a, b, c} 共有多少个？",
        "hint": "平均数确定了三个数的和。按最小的数 a = 1, 2, 3, … 分类，数出另外两个数的可能搭配。",
        "working": "第1步：三数之和为 3 × 5 = 15，设 a < b < c ≤ 9。第2步：a = 1 时 b + c = 14：(5, 9)、(6, 8)，共 2 个；a = 2 时 b + c = 13：(4, 9)、(5, 8)、(6, 7)，共 3 个；a = 3 时 b + c = 12：(4, 8)、(5, 7)，共 2 个；a = 4 时 b + c = 11：(5, 6)，共 1 个；a ≥ 5 时 b ≥ 6，c ≥ 7，和至少为 18，不可能。第3步：总数为 2 + 3 + 2 + 1 = 8。检验：{1, 5, 9} 的和为 15，且每个数都不超过 9。答案：8。"
      }
    }
  },
  {
    "number": 7,
    "answer": "28",
    "tags": [
      "graph-theory",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "네 마을 A, B, C, D 사이에 다음과 같은 도로만 있다: A와 B 사이 3개, B와 C 사이 4개, C와 D 사이 2개, A와 C 사이 2개. (그 외의 두 마을 사이에는 도로가 없다.) 같은 마을을 두 번 지나지 않고 A에서 D까지 가는 경로는 모두 몇 가지인가? (서로 다른 도로를 쓰면 다른 경로로 센다.)",
        "hint": "먼저 마을의 방문 순서(예: A → B → C → D)로 경우를 나눈 뒤, 각 경우에서 구간마다 고를 수 있는 도로의 수를 곱하세요.",
        "working": "1단계: 마을을 중복 없이 거쳐 A에서 D로 가는 순서는 A → B → C → D 와 A → C → D 두 가지뿐이다. (B에는 A, C로만 연결되어 있어 A → C → B 로 가면 D에 갈 수 없다.) 2단계: A → B → C → D 는 3 × 4 × 2 = 24 가지, A → C → D 는 2 × 2 = 4 가지이다. 3단계: 합하면 24 + 4 = 28 이다. 답: 28."
      },
      "en": {
        "prompt": "Four towns A, B, C, D are joined only by these roads: 3 roads between A and B, 4 roads between B and C, 2 roads between C and D, and 2 roads between A and C. (No other pair of towns has a road.) How many routes go from A to D without visiting any town twice? (Routes that use different roads count as different.)",
        "hint": "First split by the order of towns visited (for example A → B → C → D), then multiply the number of road choices for each leg.",
        "working": "Step 1: The only ways to go from A to D without repeating a town are A → B → C → D and A → C → D. (Town B connects only to A and C, so going A → C → B leads nowhere new.) Step 2: A → B → C → D has 3 × 4 × 2 = 24 routes, and A → C → D has 2 × 2 = 4 routes. Step 3: The total is 24 + 4 = 28. Answer: 28."
      },
      "zh-Hans": {
        "prompt": "四个城镇 A、B、C、D 之间只有以下道路：A 与 B 之间有 3 条，B 与 C 之间有 4 条，C 与 D 之间有 2 条，A 与 C 之间有 2 条。（其余任意两个城镇之间没有道路。）从 A 到 D、且不重复经过任何城镇的路线共有多少条？（使用的道路不同就算不同的路线。）",
        "hint": "先按经过城镇的顺序（例如 A → B → C → D）分类，再把每一段可选道路的条数相乘。",
        "working": "第1步：不重复经过城镇，从 A 到 D 的顺序只有 A → B → C → D 和 A → C → D 两种。（B 只与 A、C 相连，所以走 A → C → B 之后无法到达 D。）第2步：A → B → C → D 有 3 × 4 × 2 = 24 条，A → C → D 有 2 × 2 = 4 条。第3步：总数为 24 + 4 = 28。答案：28。"
      }
    }
  },
  {
    "number": 8,
    "answer": "2",
    "tags": [
      "exponent",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "모든 항이 양수인 등비수열의 제3항이 2⁵ = 32 이고 제6항이 2¹¹ = 2048 이다. 이 수열의 첫째항은 얼마인가?",
        "hint": "제6항은 제3항에 공비를 세 번 곱한 값입니다. 2의 거듭제곱으로 나타내면 공비를 쉽게 구할 수 있습니다.",
        "working": "1단계: 공비를 r 라 하면 제6항 = 제3항 × r³ 이므로 2¹¹ = 2⁵ · r³ 이고, r³ = 2⁶ 이다. 2단계: r > 0 이므로 r = 2² = 4 이다. 3단계: 제3항 = a·r² 이므로 a · 16 = 32, a = 2 이다. 검산: 2, 8, 32, 128, 512, 2048 이므로 제3항은 32, 제6항은 2048 이다. 답: 2."
      },
      "en": {
        "prompt": "A geometric sequence of positive terms has third term 2⁵ = 32 and sixth term 2¹¹ = 2048. What is the first term?",
        "hint": "The sixth term is the third term multiplied by the common ratio three times. Writing everything as powers of 2 makes the ratio easy to find.",
        "working": "Step 1: Let r be the common ratio. Then sixth term = third term × r³, so 2¹¹ = 2⁵ · r³ and r³ = 2⁶. Step 2: Since r > 0, r = 2² = 4. Step 3: The third term is a·r², so a · 16 = 32 and a = 2. Check: the terms 2, 8, 32, 128, 512, 2048 have third term 32 and sixth term 2048. Answer: 2."
      },
      "zh-Hans": {
        "prompt": "一个各项均为正数的等比数列，第 3 项为 2⁵ = 32，第 6 项为 2¹¹ = 2048。它的首项是多少？",
        "hint": "第 6 项等于第 3 项再乘以三次公比。把各项都写成 2 的幂，公比就很容易求出。",
        "working": "第1步：设公比为 r，则第 6 项 = 第 3 项 × r³，即 2¹¹ = 2⁵ · r³，所以 r³ = 2⁶。第2步：因为 r > 0，所以 r = 2² = 4。第3步：第 3 项为 a·r²，所以 a · 16 = 32，a = 2。检验：数列 2, 8, 32, 128, 512, 2048 中第 3 项为 32，第 6 项为 2048。答案：2。"
      }
    }
  },
  {
    "number": 9,
    "answer": "26",
    "tags": [
      "truth-tellers-and-liars",
      "logical-deduction",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "섬 주민 8명에게 1번부터 8번까지 번호가 붙어 있습니다. 각 주민은 항상 진실만 말하는 사람이거나 항상 거짓만 말하는 사람입니다. k번 주민은 \"우리 8명 중 거짓말쟁이는 적어도 k명이다\"라고 말합니다. 거짓말쟁이인 주민들의 번호를 모두 더한 값을 구하시오.",
        "hint": "거짓말쟁이의 수를 L이라 두면, k번 주민의 말이 참이 되는 k의 범위는 L로 정해집니다. 그러면 진실을 말하는 사람이 몇 명인지도 L로 나타낼 수 있습니다.",
        "working": "1) 거짓말쟁이의 수를 L이라 합니다. k번 주민의 말은 L ≥ k일 때만 참이므로, 진실을 말하는 사람은 정확히 k = 1, 2, ..., L번이고 나머지는 거짓말쟁이입니다. 따라서 진실을 말하는 사람은 L명입니다.\n2) 전체가 8명이므로 L + L = 8, 즉 L = 4입니다.\n3) 검산: 1~4번은 \"적어도 k명\"(k ≤ 4)이 참이므로 진실을 말하고, 5~8번은 \"적어도 5, 6, 7, 8명\"이 거짓이므로 거짓말쟁이입니다. 실제 거짓말쟁이는 4명으로 일치합니다. 따라서 5 + 6 + 7 + 8 = 26입니다."
      },
      "en": {
        "prompt": "Eight islanders are numbered 1 through 8. Each islander is either a truth-teller (always honest) or a liar (always lies). Islander k says: \"At least k of the eight of us are liars.\" Find the sum of the numbers of all the liars.",
        "hint": "Let L be the number of liars. For which k is the statement of islander k true? Use this to count the truth-tellers in terms of L.",
        "working": "1) Let L be the number of liars. Islander k's statement is true exactly when L ≥ k, so the truth-tellers are exactly islanders 1, 2, ..., L and everyone else is a liar. Hence there are L truth-tellers.\n2) There are 8 islanders in total, so L + L = 8, giving L = 4.\n3) Check: islanders 1–4 say \"at least k\" with k ≤ 4, which is true; islanders 5–8 claim at least 5, 6, 7, 8 liars, which is false, so they are liars. That is exactly 4 liars, consistent. The sum is 5 + 6 + 7 + 8 = 26."
      },
      "zh-Hans": {
        "prompt": "八位岛民编号为1到8。每人要么是说真话者(永远诚实),要么是说谎者(永远说谎)。第k号岛民说:“我们八个人中至少有k个说谎者。”求所有说谎者的编号之和。",
        "hint": "设说谎者人数为L,先判断第k号岛民的话在什么条件下为真,再用L表示说真话者的人数。",
        "working": "1) 设说谎者有L人。第k号岛民的话当且仅当L ≥ k时为真,所以说真话者恰好是1, 2, ..., L号,其余都是说谎者。因此说真话者有L人。\n2) 总共8人,故L + L = 8,得L = 4。\n3) 检验:1~4号所说“至少k个”(k ≤ 4)为真,是说真话者;5~8号声称至少有5, 6, 7, 8个说谎者,为假,所以是说谎者。恰有4个说谎者,与假设一致。编号之和为5 + 6 + 7 + 8 = 26。"
      }
    }
  },
  {
    "number": 10,
    "answer": "108",
    "tags": [
      "arrangements-with-restrictions",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "숫자 1, 2, 3, 4, 5, 6을 각각 한 번씩 모두 사용하여 여섯 자리 수를 만듭니다. 이웃한 두 자리에 홀수 숫자가 함께 오지 않고, 맨 앞자리 숫자가 1이 아닌 수는 모두 몇 개입니까?",
        "hint": "먼저 홀수 세 개가 놓일 수 있는 자리의 조합을 세고, 곱의 법칙으로 숫자를 채우는 방법을 셉니다. 그 뒤 맨 앞자리가 1인 경우를 따로 빼 줍니다.",
        "working": "1) 여섯 자리 중 서로 이웃하지 않는 세 자리를 홀수 자리로 고르는 방법은 {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6}번째 자리의 4가지입니다. 각각 홀수 1, 3, 5를 3! = 6가지, 짝수 2, 4, 6을 3! = 6가지로 배치하므로 4 × 36 = 144개입니다.\n2) 맨 앞자리가 1인 경우: 첫째 자리가 홀수 자리여야 하므로 자리 조합은 {1,3,5}, {1,3,6}, {1,4,6}의 3가지입니다. 1은 첫째 자리에 고정되고 나머지 홀수 두 개는 2!가지, 짝수는 3!가지이므로 3 × 2 × 6 = 36개입니다.\n3) 구하는 개수는 144 − 36 = 108입니다."
      },
      "en": {
        "prompt": "The digits 1, 2, 3, 4, 5, 6 are each used exactly once to form a six-digit number. How many such numbers have no two odd digits adjacent and do not begin with the digit 1?",
        "hint": "First count the possible sets of positions for the three odd digits, then use the multiplication principle to fill them in. Afterward, remove the arrangements that begin with 1.",
        "working": "1) The three odd digits must occupy pairwise non-adjacent positions among six. The possible position sets are {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6}: 4 sets. For each, the odd digits can be arranged in 3! = 6 ways and the even digits in 3! = 6 ways, giving 4 × 36 = 144 numbers.\n2) Numbers starting with 1: position 1 must be an odd position, so the position set is {1,3,5}, {1,3,6}, or {1,4,6}: 3 sets. Digit 1 is fixed there, the other two odd digits go in 2! ways, and the evens in 3! ways: 3 × 2 × 6 = 36.\n3) The answer is 144 − 36 = 108."
      },
      "zh-Hans": {
        "prompt": "将数字1, 2, 3, 4, 5, 6各用一次组成一个六位数。有多少个这样的六位数,满足任意两个奇数数字都不相邻,且首位数字不是1?",
        "hint": "先数出三个奇数数字可以占据的位置组合,再用乘法原理填数字,最后减去首位为1的情形。",
        "working": "1) 三个奇数数字必须占据六个位置中两两不相邻的三个位置,可选位置组合为{1,3,5}, {1,3,6}, {1,4,6}, {2,4,6},共4种。每种情形下奇数排列有3! = 6种,偶数排列有3! = 6种,共4 × 36 = 144个。\n2) 首位为1的情形:第1位必须是奇数位置,位置组合为{1,3,5}, {1,3,6}, {1,4,6},共3种。数字1固定在首位,其余两个奇数有2!种排法,偶数有3!种排法:3 × 2 × 6 = 36个。\n3) 所求个数为144 − 36 = 108。"
      }
    }
  },
  {
    "number": 11,
    "answer": "9",
    "tags": [
      "logarithm",
      "absolute-value"
    ],
    "version": {
      "ko": {
        "prompt": "방정식 |log₃ x| + |log₃ (x/9)| = 4를 만족하는 모든 양의 실수 x의 곱을 구하시오.",
        "hint": "t = log₃ x로 놓으면 두 번째 로그는 t − 2가 됩니다. 절댓값 안의 부호가 바뀌는 t = 0과 t = 2를 기준으로 구간을 나누어 보세요.",
        "working": "1) t = log₃ x라 하면 log₃(x/9) = t − 2이므로 방정식은 |t| + |t − 2| = 4입니다.\n2) t ≥ 2이면 2t − 2 = 4, t = 3. 0 ≤ t < 2이면 좌변은 항상 2이므로 해가 없습니다. t < 0이면 −t + (2 − t) = 4, t = −1.\n3) 따라서 x = 3³ = 27 또는 x = 3⁻¹ = 1/3입니다. (검산: t = 3일 때 3 + 1 = 4, t = −1일 때 1 + 3 = 4.) 곱은 27 × 1/3 = 9입니다."
      },
      "en": {
        "prompt": "Find the product of all positive real numbers x satisfying |log₃ x| + |log₃ (x/9)| = 4.",
        "hint": "Let t = log₃ x, so the second logarithm becomes t − 2. Split into cases at t = 0 and t = 2, where the absolute values change sign.",
        "working": "1) Let t = log₃ x. Then log₃(x/9) = t − 2, and the equation becomes |t| + |t − 2| = 4.\n2) If t ≥ 2: 2t − 2 = 4, so t = 3. If 0 ≤ t < 2: the left side equals 2, so there is no solution. If t < 0: −t + (2 − t) = 4, so t = −1.\n3) Thus x = 3³ = 27 or x = 3⁻¹ = 1/3. (Check: t = 3 gives 3 + 1 = 4; t = −1 gives 1 + 3 = 4.) The product is 27 · 1/3 = 9."
      },
      "zh-Hans": {
        "prompt": "求满足方程 |log₃ x| + |log₃ (x/9)| = 4 的所有正实数x的乘积。",
        "hint": "令t = log₃ x,则第二个对数变为t − 2。以绝对值内符号改变的t = 0和t = 2为界分段讨论。",
        "working": "1) 令t = log₃ x,则log₃(x/9) = t − 2,方程化为|t| + |t − 2| = 4。\n2) 若t ≥ 2:2t − 2 = 4,得t = 3。若0 ≤ t < 2:左边恒为2,无解。若t < 0:−t + (2 − t) = 4,得t = −1。\n3) 所以x = 3³ = 27或x = 3⁻¹ = 1/3。(检验:t = 3时3 + 1 = 4;t = −1时1 + 3 = 4。)乘积为27 × 1/3 = 9。"
      }
    }
  },
  {
    "number": 12,
    "answer": "7",
    "tags": [
      "3d-geometry",
      "median-geometry",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "직육면체의 한 꼭짓점 O에서 만나는 세 모서리의 길이가 OX = 3, OY = 4, OZ = 12이고, X, Y, Z는 각 모서리의 O가 아닌 쪽 끝점입니다. M이 선분 YZ의 중점일 때, 삼각형 XYZ의 중선 XM의 길이를 구하시오.",
        "hint": "세 점 X, Y, Z 사이의 거리는 직각삼각형 OXY, OXZ, OYZ에서 피타고라스 정리로 구할 수 있습니다. 그다음 삼각형 XYZ에서 ∠Y의 코사인을 구하고, 삼각형 XYM에 코사인 법칙을 적용해 보세요.",
        "working": "1) XY = √(3² + 4²) = 5, XZ = √(3² + 12²) = √153, YZ = √(4² + 12²) = √160입니다.\n2) 삼각형 XYZ에서 cos∠Y = (XY² + YZ² − XZ²)/(2·XY·YZ) = (25 + 160 − 153)/(2·5·√160) = 32/(10√160)입니다.\n3) YM = √160/2이므로 삼각형 XYM에 코사인 법칙을 쓰면 XM² = 25 + 40 − 2·5·(√160/2)·32/(10√160) = 65 − 16 = 49입니다. 따라서 XM = 7입니다. (검산: X = (3,0,0), M = (0,2,6)이면 XM = √(9 + 4 + 36) = 7.)"
      },
      "en": {
        "prompt": "Three edges of a rectangular box meet at a vertex O, with OX = 3, OY = 4, OZ = 12, where X, Y, Z are the endpoints of these edges other than O. Let M be the midpoint of segment YZ. Find the length of the median XM of triangle XYZ.",
        "hint": "The distances among X, Y, Z come from the Pythagorean theorem in right triangles OXY, OXZ, OYZ. Then find the cosine of angle Y in triangle XYZ and apply the law of cosines in triangle XYM.",
        "working": "1) XY = √(3² + 4²) = 5, XZ = √(3² + 12²) = √153, YZ = √(4² + 12²) = √160.\n2) In triangle XYZ, cos∠Y = (XY² + YZ² − XZ²)/(2·XY·YZ) = (25 + 160 − 153)/(2·5·√160) = 32/(10√160).\n3) With YM = √160/2, the law of cosines in triangle XYM gives XM² = 25 + 40 − 2·5·(√160/2)·32/(10√160) = 65 − 16 = 49, so XM = 7. (Check: X = (3,0,0), M = (0,2,6) gives XM = √(9 + 4 + 36) = 7.)"
      },
      "zh-Hans": {
        "prompt": "一个长方体的三条棱交于顶点O,长度分别为OX = 3, OY = 4, OZ = 12,其中X, Y, Z是这三条棱除O之外的端点。设M为线段YZ的中点,求三角形XYZ的中线XM的长。",
        "hint": "X, Y, Z两两之间的距离可在直角三角形OXY, OXZ, OYZ中用勾股定理求得。再求三角形XYZ中∠Y的余弦,并对三角形XYM使用余弦定理。",
        "working": "1) XY = √(3² + 4²) = 5,XZ = √(3² + 12²) = √153,YZ = √(4² + 12²) = √160。\n2) 在三角形XYZ中,cos∠Y = (XY² + YZ² − XZ²)/(2·XY·YZ) = (25 + 160 − 153)/(2·5·√160) = 32/(10√160)。\n3) 因YM = √160/2,在三角形XYM中用余弦定理:XM² = 25 + 40 − 2·5·(√160/2)·32/(10√160) = 65 − 16 = 49,故XM = 7。(检验:X = (3,0,0),M = (0,2,6),XM = √(9 + 4 + 36) = 7。)"
      }
    }
  },
  {
    "number": 13,
    "answer": "60",
    "tags": [
      "area",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면 위의 두 점 A = (1, 1), B = (7, 9)와 한 점 C가 있어 CA = CB = 13입니다. 삼각형 ABC의 넓이를 구하시오.",
        "hint": "거리 공식으로 AB의 길이를 구하면 삼각형 ABC는 이등변삼각형입니다. 꼭짓점 C에서 AB에 내린 높이를 피타고라스 정리로 구해 보세요.",
        "working": "1) 거리 공식으로 AB = √((7 − 1)² + (9 − 1)²) = √(36 + 64) = 10입니다.\n2) CA = CB = 13이므로 C에서 AB에 내린 수선의 발은 AB의 중점이고, 높이는 √(13² − 5²) = √144 = 12입니다.\n3) 넓이는 (1/2)·10·12 = 60입니다. (조건을 만족하는 C는 두 개이지만 높이가 같으므로 넓이는 모두 60입니다.)"
      },
      "en": {
        "prompt": "In the coordinate plane, let A = (1, 1) and B = (7, 9), and let C be a point with CA = CB = 13. Find the area of triangle ABC.",
        "hint": "Use the distance formula to find AB, which makes triangle ABC isosceles. Then find the height from C to AB using the Pythagorean theorem.",
        "working": "1) By the distance formula, AB = √((7 − 1)² + (9 − 1)²) = √(36 + 64) = 10.\n2) Since CA = CB = 13, the foot of the perpendicular from C to AB is the midpoint of AB, and the height is √(13² − 5²) = √144 = 12.\n3) The area is (1/2)·10·12 = 60. (There are two such points C, but both give the same height, so the area is 60 either way.)"
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,点A = (1, 1),B = (7, 9),点C满足CA = CB = 13。求三角形ABC的面积。",
        "hint": "先用距离公式求AB,可知三角形ABC是等腰三角形。再用勾股定理求从C到AB的高。",
        "working": "1) 由距离公式,AB = √((7 − 1)² + (9 − 1)²) = √(36 + 64) = 10。\n2) 因CA = CB = 13,从C向AB作垂线,垂足为AB的中点,高为√(13² − 5²) = √144 = 12。\n3) 面积为(1/2)·10·12 = 60。(满足条件的C有两个,但高相同,故面积都是60。)"
      }
    }
  },
  {
    "number": 14,
    "answer": "98",
    "tags": [
      "logarithm",
      "sum-and-difference-of-cubes"
    ],
    "version": {
      "ko": {
        "prompt": "양의 실수 x, y (x > y)가 log₂(x + y) = 3이고 log₂(x³ + y³) = 3 + log₂ 19를 만족합니다. x³ − y³의 값을 구하시오.",
        "hint": "로그의 정의로 x + y와 x³ + y³의 값을 먼저 구하세요. 합의 세제곱 공식 x³ + y³ = (x + y)³ − 3xy(x + y)로 xy를 얻고, 차의 세제곱 인수분해를 이용합니다.",
        "working": "1) x + y = 2³ = 8, x³ + y³ = 8·19 = 152입니다.\n2) x³ + y³ = (x + y)³ − 3xy(x + y)이므로 152 = 512 − 24xy, 즉 xy = 15입니다.\n3) (x − y)² = 64 − 60 = 4이고 x > y이므로 x − y = 2입니다. x² + xy + y² = (x + y)² − xy = 64 − 15 = 49이므로 x³ − y³ = (x − y)(x² + xy + y²) = 2·49 = 98입니다. (검산: x = 5, y = 3이면 125 − 27 = 98.)"
      },
      "en": {
        "prompt": "Positive real numbers x and y with x > y satisfy log₂(x + y) = 3 and log₂(x³ + y³) = 3 + log₂ 19. Find the value of x³ − y³.",
        "hint": "Convert both logarithmic equations to find x + y and x³ + y³. Use x³ + y³ = (x + y)³ − 3xy(x + y) to get xy, then factor the difference of cubes.",
        "working": "1) x + y = 2³ = 8 and x³ + y³ = 8·19 = 152.\n2) Since x³ + y³ = (x + y)³ − 3xy(x + y), we get 152 = 512 − 24xy, so xy = 15.\n3) (x − y)² = 64 − 60 = 4 and x > y, so x − y = 2. Also x² + xy + y² = (x + y)² − xy = 64 − 15 = 49. Therefore x³ − y³ = (x − y)(x² + xy + y²) = 2·49 = 98. (Check: x = 5, y = 3 gives 125 − 27 = 98.)"
      },
      "zh-Hans": {
        "prompt": "正实数x, y (x > y)满足log₂(x + y) = 3且log₂(x³ + y³) = 3 + log₂ 19。求x³ − y³的值。",
        "hint": "先由对数定义求出x + y与x³ + y³,再用x³ + y³ = (x + y)³ − 3xy(x + y)求xy,最后对立方差因式分解。",
        "working": "1) x + y = 2³ = 8,x³ + y³ = 8·19 = 152。\n2) 由x³ + y³ = (x + y)³ − 3xy(x + y),得152 = 512 − 24xy,所以xy = 15。\n3) (x − y)² = 64 − 60 = 4,且x > y,故x − y = 2。又x² + xy + y² = (x + y)² − xy = 64 − 15 = 49,所以x³ − y³ = (x − y)(x² + xy + y²) = 2·49 = 98。(检验:x = 5, y = 3时,125 − 27 = 98。)"
      }
    }
  },
  {
    "number": 15,
    "answer": "105",
    "tags": [
      "vietas-formulas",
      "volume"
    ],
    "version": {
      "ko": {
        "prompt": "직육면체의 12개 모서리의 길이의 합이 60이고, 대각선(공간대각선)의 길이가 √83이며, 세 모서리 길이의 세제곱의 합이 495입니다. 이 직육면체의 부피를 구하시오.",
        "hint": "세 모서리 길이를 a, b, c라 하고 a + b + c, ab + bc + ca, abc를 비에트의 공식에서의 기본 대칭식으로 생각하세요. 제곱합과 세제곱합을 이 기본 대칭식으로 표현할 수 있습니다.",
        "working": "1) a + b + c = 60/4 = 15이고 a² + b² + c² = 83입니다. 따라서 ab + bc + ca = (15² − 83)/2 = 71입니다.\n2) a³ + b³ + c³ = (a + b + c)³ − 3(a + b + c)(ab + bc + ca) + 3abc이므로 495 = 3375 − 3·15·71 + 3abc = 180 + 3abc입니다.\n3) abc = 105이므로 부피는 105입니다. (검산: 세 모서리는 x³ − 15x² + 71x − 105 = 0의 근 3, 5, 7이고 3·5·7 = 105.)"
      },
      "en": {
        "prompt": "A rectangular box has total edge length 60, space diagonal √83, and the sum of the cubes of its three edge lengths equal to 495. Find its volume.",
        "hint": "Let the edge lengths be a, b, c and treat a + b + c, ab + bc + ca, abc as the elementary symmetric sums from Vieta's formulas. Express the sum of squares and the sum of cubes in terms of them.",
        "working": "1) a + b + c = 60/4 = 15 and a² + b² + c² = 83, so ab + bc + ca = (15² − 83)/2 = 71.\n2) Using a³ + b³ + c³ = (a + b + c)³ − 3(a + b + c)(ab + bc + ca) + 3abc, we get 495 = 3375 − 3·15·71 + 3abc = 180 + 3abc.\n3) Thus abc = 105, so the volume is 105. (Check: the edges are the roots of x³ − 15x² + 71x − 105 = 0, namely 3, 5, 7, and 3·5·7 = 105.)"
      },
      "zh-Hans": {
        "prompt": "一个长方体的12条棱长之和为60,体对角线长为√83,且三条棱长的立方和为495。求它的体积。",
        "hint": "设三条棱长为a, b, c,把a + b + c, ab + bc + ca, abc看作韦达定理中的基本对称式,用它们表示平方和与立方和。",
        "working": "1) a + b + c = 60/4 = 15,a² + b² + c² = 83,所以ab + bc + ca = (15² − 83)/2 = 71。\n2) 由a³ + b³ + c³ = (a + b + c)³ − 3(a + b + c)(ab + bc + ca) + 3abc,得495 = 3375 − 3·15·71 + 3abc = 180 + 3abc。\n3) 所以abc = 105,体积为105。(检验:三条棱长是x³ − 15x² + 71x − 105 = 0的根3, 5, 7,且3·5·7 = 105。)"
      }
    }
  },
  {
    "number": 16,
    "answer": "1189",
    "tags": [
      "triangular-number",
      "perfect-square",
      "recursion"
    ],
    "version": {
      "ko": {
        "prompt": "n번째 삼각수를 Tₙ = n(n + 1)/2라 합니다. Tₙ이 완전제곱수가 되는 양의 정수 n을 작은 것부터 n₁ < n₂ < n₃ < ...라 하면 n₁ = 1, n₂ = 8이고 모든 k에 대해 nₖ₊₂ = 6nₖ₊₁ − nₖ + 2가 성립한다고 합니다. T_{n₅} = s²을 만족하는 양의 정수 s를 구하시오.",
        "hint": "점화식을 이용해 n₃, n₄, n₅를 차례로 구합니다. n₅와 n₅ + 1이 각각 어떤 수의 제곱의 꼴과 그 배수의 꼴로 쓰이는지 살펴보세요.",
        "working": "1) n₃ = 6·8 − 1 + 2 = 49, n₄ = 6·49 − 8 + 2 = 288, n₅ = 6·288 − 49 + 2 = 1681입니다.\n2) T₁₆₈₁ = 1681·1682/2 = 1681·841입니다.\n3) 1681 = 41², 841 = 29²이므로 T_{n₅} = (41·29)² = 1189²입니다. 따라서 s = 1189입니다. (검산: T₄₉ = 1225 = 35², T₂₈₈ = 41616 = 204²처럼 앞의 항들도 제곱수입니다.)"
      },
      "en": {
        "prompt": "Let Tₙ = n(n + 1)/2 be the nth triangular number. Let n₁ < n₂ < n₃ < ... be the positive integers n for which Tₙ is a perfect square. It is known that n₁ = 1, n₂ = 8, and nₖ₊₂ = 6nₖ₊₁ − nₖ + 2 for every k. Find the positive integer s such that T_{n₅} = s².",
        "hint": "Use the recursion to compute n₃, n₄, n₅ in turn. Then look at how n₅ and (n₅ + 1)/2 can be written as perfect squares.",
        "working": "1) n₃ = 6·8 − 1 + 2 = 49, n₄ = 6·49 − 8 + 2 = 288, n₅ = 6·288 − 49 + 2 = 1681.\n2) T₁₆₈₁ = 1681·1682/2 = 1681·841.\n3) Since 1681 = 41² and 841 = 29², T_{n₅} = (41·29)² = 1189². So s = 1189. (Check: earlier terms are squares too, e.g. T₄₉ = 1225 = 35² and T₂₈₈ = 41616 = 204².)"
      },
      "zh-Hans": {
        "prompt": "设Tₙ = n(n + 1)/2为第n个三角形数。把使Tₙ为完全平方数的正整数n从小到大排列为n₁ < n₂ < n₃ < ...,已知n₁ = 1,n₂ = 8,且对所有k有nₖ₊₂ = 6nₖ₊₁ − nₖ + 2。求使T_{n₅} = s²成立的正整数s。",
        "hint": "用递推式依次算出n₃, n₄, n₅,再观察n₅与(n₅ + 1)/2能否分别写成平方数的形式。",
        "working": "1) n₃ = 6·8 − 1 + 2 = 49,n₄ = 6·49 − 8 + 2 = 288,n₅ = 6·288 − 49 + 2 = 1681。\n2) T₁₆₈₁ = 1681·1682/2 = 1681·841。\n3) 因1681 = 41²,841 = 29²,所以T_{n₅} = (41·29)² = 1189²,即s = 1189。(检验:前面各项也是平方数,如T₄₉ = 1225 = 35²,T₂₈₈ = 41616 = 204²。)"
      }
    }
  },
  {
    "number": 17,
    "answer": "8",
    "tags": [
      "trigonometric-identity",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "구간 0 ≤ x < 2π에서 방정식 sin x + sin 2x + sin 3x + sin 4x = 0을 만족하는 실수 x는 모두 몇 개입니까?",
        "hint": "sin x와 sin 4x, sin 2x와 sin 3x를 각각 합차 공식으로 곱의 꼴로 바꾸어 보세요. 공통 인수가 나타나면 인수마다 경우를 나누어 해를 세고, 겹치는 해가 없는지 확인합니다.",
        "working": "1) sin x + sin 4x = 2 sin(5x/2) cos(3x/2), sin 2x + sin 3x = 2 sin(5x/2) cos(x/2)이므로 좌변은 2 sin(5x/2)[cos(3x/2) + cos(x/2)] = 4 sin(5x/2) cos x cos(x/2)입니다.\n2) 경우 나누기: sin(5x/2) = 0이면 x = 2kπ/5 (k = 0, 1, 2, 3, 4)로 5개. cos x = 0이면 x = π/2, 3π/2로 2개. cos(x/2) = 0이면 x = π로 1개입니다.\n3) 세 경우의 해는 서로 겹치지 않습니다(예를 들어 x = π에서 sin(5π/2) = 1, cos π = −1). 따라서 5 + 2 + 1 = 8개입니다."
      },
      "en": {
        "prompt": "How many real numbers x in the interval 0 ≤ x < 2π satisfy sin x + sin 2x + sin 3x + sin 4x = 0?",
        "hint": "Pair sin x with sin 4x and sin 2x with sin 3x, and use sum-to-product identities. Once a common factor appears, split into cases by factor and check that the solution sets do not overlap.",
        "working": "1) sin x + sin 4x = 2 sin(5x/2) cos(3x/2) and sin 2x + sin 3x = 2 sin(5x/2) cos(x/2), so the left side equals 2 sin(5x/2)[cos(3x/2) + cos(x/2)] = 4 sin(5x/2) cos x cos(x/2).\n2) Cases: sin(5x/2) = 0 gives x = 2kπ/5 for k = 0, 1, 2, 3, 4 (5 solutions); cos x = 0 gives x = π/2, 3π/2 (2 solutions); cos(x/2) = 0 gives x = π (1 solution).\n3) The three solution sets are disjoint (for example at x = π we have sin(5π/2) = 1 and cos π = −1). The total is 5 + 2 + 1 = 8."
      },
      "zh-Hans": {
        "prompt": "在区间0 ≤ x < 2π内,有多少个实数x满足sin x + sin 2x + sin 3x + sin 4x = 0?",
        "hint": "把sin x与sin 4x、sin 2x与sin 3x分别配对,用和差化积公式。出现公因式后按因式分情形讨论,并检查各情形的解是否重复。",
        "working": "1) sin x + sin 4x = 2 sin(5x/2) cos(3x/2),sin 2x + sin 3x = 2 sin(5x/2) cos(x/2),所以左边 = 2 sin(5x/2)[cos(3x/2) + cos(x/2)] = 4 sin(5x/2) cos x cos(x/2)。\n2) 分情形:sin(5x/2) = 0时x = 2kπ/5 (k = 0, 1, 2, 3, 4),共5个;cos x = 0时x = π/2, 3π/2,共2个;cos(x/2) = 0时x = π,共1个。\n3) 三类解互不重合(例如x = π时sin(5π/2) = 1,cos π = −1)。总数为5 + 2 + 1 = 8。"
      }
    }
  },
  {
    "number": 18,
    "answer": "61",
    "tags": [
      "transformation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "X, Y, D를 각각 y축, x축, 직선 y = x에 대한 좌표평면의 대칭이동이라 하자. 점 P = (3, 1)에서 시작하여 {X, Y, D}에서 (중복을 허용하여) 하나씩 고른 변환 5개를 차례로 적용한다. 이렇게 만든 변환의 열 중 마지막 점이 (1, 3)이 되는 것은 모두 몇 가지인가?",
        "hint": "점이 있을 수 있는 위치는 (±3, ±1), (±1, ±3)의 8곳뿐입니다. 한 단계씩 각 위치에 도달하는 열의 수를 세고, 짝수 번째와 홀수 번째 단계에서 가능한 위치가 서로 다르다는 점에 주목하세요.",
        "working": "1) (3,1)이 움직일 수 있는 점은 8개이다. A=(3,1), E=(−3,−1), B′=(−1,3), C′=(1,−3), A′=(1,3)이라 하자. 세 변환은 모두 대칭이동이므로 짝수 번 적용한 뒤에는 {A, E, B′, C′} 중 한 점, 홀수 번 적용한 뒤에는 나머지 네 점 중 한 점에 있다.\n2) 단계별 개수: 2단계 후 A:3, E:2, B′:2, C′:2 (합 9), 4단계 후 A:21, E:20, B′:20, C′:20 (합 81).\n3) 마지막 5번째 단계에서 (1,3)에 도달하는 경우는 A에서 D, B′=(−1,3)에서 X, C′=(1,−3)에서 Y를 적용할 때뿐이다. 따라서 21 + 20 + 20 = 61.\n4) 검산: 5단계 후 네 점의 개수는 61, 61, 61, 60이고 합은 243 = 3⁵이다. 답: 61."
      },
      "en": {
        "prompt": "Let X, Y, and D be the reflections of the coordinate plane across the y-axis, the x-axis, and the line y = x, respectively. Starting at the point P = (3, 1), a sequence of five maps, each chosen from {X, Y, D} (repetition allowed), is applied one after another. How many such sequences end at the point (1, 3)?",
        "hint": "The point can only ever be at one of 8 positions, (±3, ±1) or (±1, ±3). Track how many sequences reach each position after each step, and notice which positions are possible after an even or an odd number of steps.",
        "working": "1) The orbit of (3,1) has 8 points. Let A=(3,1), E=(−3,−1), B′=(−1,3), C′=(1,−3), A′=(1,3). All three maps are reflections, so after an even number of steps the point is in {A, E, B′, C′}, and after an odd number of steps it is in the other four points.\n2) Counts by step: after 2 steps A:3, E:2, B′:2, C′:2 (total 9); after 4 steps A:21, E:20, B′:20, C′:20 (total 81).\n3) On the fifth step, (1,3) is reached only from A by D, from B′=(−1,3) by X, and from C′=(1,−3) by Y. So the count is 21 + 20 + 20 = 61.\n4) Check: after 5 steps the four reachable points have counts 61, 61, 61, 60, which sum to 243 = 3⁵. Answer: 61."
      },
      "zh-Hans": {
        "prompt": "设 X、Y、D 分别是坐标平面关于 y 轴、x 轴和直线 y = x 的反射变换。从点 P = (3, 1) 出发,依次施行五个变换,每个变换都从 {X, Y, D} 中选取(允许重复)。问有多少种这样的变换序列,最终到达点 (1, 3)?",
        "hint": "这个点只可能出现在 (±3, ±1)、(±1, ±3) 这 8 个位置。逐步统计到达每个位置的序列数,并注意偶数步和奇数步之后可能的位置不同。",
        "working": "1) (3,1) 的轨道共有 8 个点。记 A=(3,1),E=(−3,−1),B′=(−1,3),C′=(1,−3),A′=(1,3)。三个变换都是反射,所以偶数步之后点在 {A, E, B′, C′} 中,奇数步之后点在另外四个点中。\n2) 各步计数:2 步后 A:3,E:2,B′:2,C′:2(共 9);4 步后 A:21,E:20,B′:20,C′:20(共 81)。\n3) 第五步到达 (1,3) 只有三种途径:从 A 施行 D,从 B′=(−1,3) 施行 X,从 C′=(1,−3) 施行 Y。因此共 21 + 20 + 20 = 61 种。\n4) 验算:5 步后四个可达点的计数为 61、61、61、60,总和 243 = 3⁵。答案:61。"
      }
    }
  },
  {
    "number": 19,
    "answer": "80",
    "tags": [
      "permutations",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "1, 2, …, 11의 순열 (p₁, p₂, …, p₁₁) 중에서 모든 i에 대하여 |pᵢ − i| ≤ 1이고 p₆ ≠ 6인 것은 모두 몇 개인가?",
        "hint": "조건 |pᵢ − i| ≤ 1을 만족하는 순열은 어떤 모양일지 작은 n으로 직접 나열해 보고, n개일 때의 개수가 어떤 규칙으로 늘어나는지 찾아보세요. 그다음 6이 제자리에 있지 않으려면 어떻게 되어야 하는지 생각하세요.",
        "working": "1) |pᵢ − i| ≤ 1이면 순열은 제자리에 있는 원소와 서로 이웃한 두 원소의 맞바꿈으로만 이루어진다. n개일 때의 개수를 a(n)이라 하면 n이 제자리에 있거나 n−1과 맞바꿈이므로 a(n) = a(n−1) + a(n−2)이다. a(0..5) = 1, 1, 2, 3, 5, 8이다.\n2) p₆ ≠ 6이면 6은 5 또는 7과 맞바꿈된다. (5, 6)을 맞바꾸면 왼쪽 {1,2,3,4}는 a(4) = 5, 오른쪽 {7,…,11}은 a(5) = 8이므로 40가지이다.\n3) (6, 7)을 맞바꾸면 왼쪽 {1,…,5}는 a(5) = 8, 오른쪽 {8,…,11}은 a(4) = 5이므로 40가지이다. 두 경우는 겹치지 않으므로 합은 80이다.\n4) 검산: a(11) = 144이고 6이 제자리인 경우는 a(5)·a(5) = 64이므로 144 − 64 = 80. 답: 80."
      },
      "en": {
        "prompt": "Let (p₁, p₂, …, p₁₁) be a permutation of 1, 2, …, 11 such that |pᵢ − i| ≤ 1 for every i and p₆ ≠ 6. How many such permutations are there?",
        "hint": "Try small n by hand to see what permutations with |pᵢ − i| ≤ 1 look like, and find the rule by which their number grows with n. Then think about what p₆ ≠ 6 forces.",
        "working": "1) If |pᵢ − i| ≤ 1 for all i, the permutation consists only of fixed points and swaps of two adjacent entries. Let a(n) be the count for n elements; n is either fixed or swapped with n−1, so a(n) = a(n−1) + a(n−2). Thus a(0..5) = 1, 1, 2, 3, 5, 8.\n2) p₆ ≠ 6 means 6 is swapped with 5 or with 7. Swapping (5,6): the left block {1,2,3,4} gives a(4) = 5 and the right block {7,…,11} gives a(5) = 8, so 40 permutations.\n3) Swapping (6,7): the left block {1,…,5} gives a(5) = 8 and the right block {8,…,11} gives a(4) = 5, so 40 permutations. The cases are disjoint, so the total is 80.\n4) Check: a(11) = 144 and the permutations fixing 6 number a(5)·a(5) = 64, so 144 − 64 = 80. Answer: 80."
      },
      "zh-Hans": {
        "prompt": "设 (p₁, p₂, …, p₁₁) 是 1, 2, …, 11 的一个排列,满足对每个 i 都有 |pᵢ − i| ≤ 1,并且 p₆ ≠ 6。这样的排列共有多少个?",
        "hint": "先对较小的 n 手工列举,看看满足 |pᵢ − i| ≤ 1 的排列是什么样子,并找出个数随 n 增长的规律。然后想一想 p₆ ≠ 6 意味着什么。",
        "working": "1) 若对所有 i 有 |pᵢ − i| ≤ 1,则排列只由不动点和相邻两项的互换组成。设 n 个元素时的个数为 a(n),n 要么不动,要么与 n−1 互换,所以 a(n) = a(n−1) + a(n−2)。于是 a(0..5) = 1, 1, 2, 3, 5, 8。\n2) p₆ ≠ 6 说明 6 与 5 或 7 互换。若互换 (5,6),左边 {1,2,3,4} 有 a(4) = 5 种,右边 {7,…,11} 有 a(5) = 8 种,共 40 个。\n3) 若互换 (6,7),左边 {1,…,5} 有 a(5) = 8 种,右边 {8,…,11} 有 a(4) = 5 种,共 40 个。两种情形不重叠,总数为 80。\n4) 验算:a(11) = 144,而 6 不动的排列有 a(5)·a(5) = 64 个,所以 144 − 64 = 80。答案:80。"
      }
    }
  },
  {
    "number": 20,
    "answer": "98",
    "tags": [
      "coordinate-geometry",
      "trapezoid",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "이등변사다리꼴의 네 꼭짓점이 포물선 y = x² 위에 있고, 평행한 두 변은 x축과 평행하다. 이 사다리꼴의 두 대각선은 서로 수직이고, 넓이는 49이다. 한 대각선의 길이의 제곱은 얼마인가?",
        "hint": "포물선 y = x²의 수평인 현은 y축에 대해 대칭이므로 꼭짓점을 (±p, p²), (±q, q²) (0 < p < q)로 놓을 수 있습니다. 두 대각선의 기울기를 구해 수직 조건(기울기의 곱이 −1)을 쓰고, 마지막에는 길이가 아니라 길이의 제곱을 구하세요.",
        "working": "1) 꼭짓점을 (−p, p²), (p, p²), (−q, q²), (q, q²) (0 < p < q)로 놓는다. 밑변의 길이는 2p, 2q이고 높이는 q² − p²이다.\n2) 대각선 중 (−p, p²)과 (q, q²)를 잇는 선분의 기울기는 (q² − p²)/(q + p) = q − p이고, 다른 대각선 (p, p²)과 (−q, q²)를 잇는 선분의 기울기는 −(q − p)이다. 두 대각선이 수직이면 기울기의 곱이 −1이므로 −(q − p)² = −1, 즉 q − p = 1이다.\n3) 넓이는 (2p + 2q)/2 · (q² − p²) = (p + q)(q² − p²) = (p + q)²(q − p) = (p + q)² = 49이므로 p + q = 7이다. 따라서 p = 3, q = 4이고 꼭짓점은 (±3, 9), (±4, 16)이다.\n4) 대각선은 (−3, 9)에서 (4, 16)까지이므로 가로 성분은 p + q = 7, 세로 성분은 q² − p² = 7 · 1 = 7이다. 대각선 길이의 제곱은 7² + 7² = 98이다. 검산: 넓이 (6 + 8)/2 · 7 = 49이고, 두 대각선의 기울기는 1과 −1이어서 곱이 −1이다. 답: 98."
      },
      "en": {
        "prompt": "The four vertices of an isosceles trapezoid lie on the parabola y = x², and its two parallel sides are horizontal. The diagonals of the trapezoid are perpendicular to each other, and its area is 49. What is the square of the length of a diagonal?",
        "hint": "A horizontal chord of y = x² is symmetric about the y-axis, so the vertices can be written (±p, p²) and (±q, q²) with 0 < p < q. Find the slopes of the two diagonals and use the perpendicularity condition (the product of the slopes is −1). At the end, find the square of the length, not the length itself.",
        "working": "1) Let the vertices be (−p, p²), (p, p²), (−q, q²), (q, q²) with 0 < p < q. The bases have lengths 2p and 2q, and the height is q² − p².\n2) The diagonal joining (−p, p²) and (q, q²) has slope (q² − p²)/(q + p) = q − p, and the other diagonal, joining (p, p²) and (−q, q²), has slope −(q − p). Perpendicular diagonals have slopes whose product is −1, so −(q − p)² = −1 and q − p = 1.\n3) The area is (2p + 2q)/2 · (q² − p²) = (p + q)(q² − p²) = (p + q)²(q − p) = (p + q)² = 49, so p + q = 7. Hence p = 3 and q = 4, and the vertices are (±3, 9) and (±4, 16).\n4) A diagonal runs from (−3, 9) to (4, 16). Its horizontal component is p + q = 7 and its vertical component is q² − p² = 7 · 1 = 7, so the square of its length is 7² + 7² = 98. Check: the area is (6 + 8)/2 · 7 = 49, and the diagonal slopes are 1 and −1, whose product is −1. Answer: 98."
      },
      "zh-Hans": {
        "prompt": "一个等腰梯形的四个顶点都在抛物线 y = x² 上，它的两条平行边是水平的。该梯形的两条对角线互相垂直，面积为 49。求一条对角线长度的平方。",
        "hint": "抛物线 y = x² 的水平弦关于 y 轴对称，因此顶点可设为 (±p, p²)、(±q, q²)，其中 0 < p < q。先求出两条对角线的斜率，再利用垂直条件（斜率之积为 −1）。最后要求的是长度的平方，而不是长度本身。",
        "working": "1) 设顶点为 (−p, p²)、(p, p²)、(−q, q²)、(q, q²)，0 < p < q。两底长分别为 2p 和 2q，高为 q² − p²。\n2) 连接 (−p, p²) 与 (q, q²) 的对角线斜率为 (q² − p²)/(q + p) = q − p，另一条对角线连接 (p, p²) 与 (−q, q²)，斜率为 −(q − p)。两条对角线垂直，说明斜率之积为 −1，即 −(q − p)² = −1，所以 q − p = 1。\n3) 面积为 (2p + 2q)/2 · (q² − p²) = (p + q)(q² − p²) = (p + q)²(q − p) = (p + q)² = 49，故 p + q = 7。于是 p = 3，q = 4，顶点为 (±3, 9)、(±4, 16)。\n4) 对角线从 (−3, 9) 到 (4, 16)，水平分量为 p + q = 7，竖直分量为 q² − p² = 7 · 1 = 7，所以对角线长度的平方为 7² + 7² = 98。验算：面积 (6 + 8)/2 · 7 = 49，两条对角线的斜率分别为 1 和 −1，乘积为 −1。答案：98。"
      }
    }
  },
  {
    "number": 21,
    "answer": "64/21",
    "tags": [
      "roots-of-unity",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "z⁶ = 1을 만족하는 여섯 개의 복소수를 z₁, z₂, …, z₆이라 하자. 이때 1/(2 − z₁) + 1/(2 − z₂) + ⋯ + 1/(2 − z₆)의 값을 구하시오.",
        "hint": "P(x) = x⁶ − 1 = (x − z₁)(x − z₂)⋯(x − z₆)으로 쓰고, P′(x)/P(x)를 근으로 표현하면 어떤 합이 되는지 생각해 보세요.",
        "working": "1) P(x) = x⁶ − 1 = ∏(x − zₖ)이므로 곱의 미분법으로 P′(x)/P(x) = Σ 1/(x − zₖ)이다.\n2) 한편 P′(x)/P(x) = 6x⁵/(x⁶ − 1)이다.\n3) x = 2를 대입하면 Σ 1/(2 − zₖ) = 6·32/(64 − 1) = 192/63 = 64/21이다.\n4) 검산: z = 1일 때 1, z = −1일 때 1/3, 켤레쌍 e^(±iπ/3)의 합은 1, 켤레쌍 e^(±2iπ/3)의 합은 5/7이므로 1 + 1/3 + 1 + 5/7 = 64/21. 답: 64/21."
      },
      "en": {
        "prompt": "Let z₁, z₂, …, z₆ be the six complex numbers satisfying z⁶ = 1. Find the value of 1/(2 − z₁) + 1/(2 − z₂) + ⋯ + 1/(2 − z₆).",
        "hint": "Write P(x) = x⁶ − 1 = (x − z₁)(x − z₂)⋯(x − z₆). What sum over the roots does P′(x)/P(x) equal?",
        "working": "1) Since P(x) = x⁶ − 1 = ∏(x − zₖ), the product rule gives P′(x)/P(x) = Σ 1/(x − zₖ).\n2) Directly, P′(x)/P(x) = 6x⁵/(x⁶ − 1).\n3) Setting x = 2 gives Σ 1/(2 − zₖ) = 6·32/(64 − 1) = 192/63 = 64/21.\n4) Check: z = 1 gives 1, z = −1 gives 1/3, the conjugate pair e^(±iπ/3) gives 1 together, and the pair e^(±2iπ/3) gives 5/7 together; 1 + 1/3 + 1 + 5/7 = 64/21. Answer: 64/21."
      },
      "zh-Hans": {
        "prompt": "设 z₁, z₂, …, z₆ 是满足 z⁶ = 1 的六个复数。求 1/(2 − z₁) + 1/(2 − z₂) + ⋯ + 1/(2 − z₆) 的值。",
        "hint": "把 P(x) = x⁶ − 1 写成 (x − z₁)(x − z₂)⋯(x − z₆)。想一想 P′(x)/P(x) 用根表示时等于什么和式。",
        "working": "1) 因为 P(x) = x⁶ − 1 = ∏(x − zₖ),由乘积求导法则得 P′(x)/P(x) = Σ 1/(x − zₖ)。\n2) 另一方面,P′(x)/P(x) = 6x⁵/(x⁶ − 1)。\n3) 取 x = 2,得 Σ 1/(2 − zₖ) = 6·32/(64 − 1) = 192/63 = 64/21。\n4) 验算:z = 1 贡献 1,z = −1 贡献 1/3,共轭对 e^(±iπ/3) 合计贡献 1,共轭对 e^(±2iπ/3) 合计贡献 5/7;1 + 1/3 + 1 + 5/7 = 64/21。答案:64/21。"
      }
    }
  },
  {
    "number": 22,
    "answer": "28",
    "tags": [
      "complex-number",
      "trapezoid",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "복소평면에서 A = 0, B = 10, C = z + 4, D = z라 하자. 단 Im(z) > 0이며, 따라서 ABCD는 AB ∥ DC인 사다리꼴이다. ABCD의 둘레의 길이가 24일 때, ABCD의 넓이의 최댓값을 구하시오.",
        "hint": "두 다리의 길이는 각각 |z|와 |z − 6|입니다. 둘레 조건은 z가 어떤 곡선 위에 있다는 뜻일까요? 그 곡선에서 Im(z)의 최댓값을 찾으세요.",
        "working": "1) AB = 10, CD = 4이고, AD = |z|, BC = |z + 4 − 10| = |z − 6|이다. 둘레가 24이므로 14 + |z| + |z − 6| = 24, 즉 |z| + |z − 6| = 10이다.\n2) 이는 두 초점 0과 6, 장축의 길이 2a = 10인 타원이다. a = 5, c = 3이므로 단반경 b = √(25 − 9) = 4이다. 따라서 Im(z) ≤ 4이고, 등호는 z = 3 + 4i일 때 성립한다.\n3) 넓이는 (10 + 4)/2 · Im(z) = 7·Im(z) ≤ 28이다.\n4) 검산: z = 3 + 4i이면 |z| = 5, |z − 6| = |−3 + 4i| = 5이므로 둘레 24, 높이 4, 넓이 28. 답: 28."
      },
      "en": {
        "prompt": "In the complex plane, let A = 0, B = 10, C = z + 4, and D = z, where Im(z) > 0, so that ABCD is a trapezoid with AB ∥ DC. If the perimeter of ABCD is 24, what is the maximum possible area of ABCD?",
        "hint": "The legs have lengths |z| and |z − 6|. What curve does the perimeter condition place z on? Find the largest possible Im(z) on that curve.",
        "working": "1) AB = 10 and CD = 4, while AD = |z| and BC = |z + 4 − 10| = |z − 6|. The perimeter is 24, so 14 + |z| + |z − 6| = 24, i.e. |z| + |z − 6| = 10.\n2) This is an ellipse with foci 0 and 6 and major axis 2a = 10. So a = 5, c = 3, and the semi-minor axis is b = √(25 − 9) = 4. Hence Im(z) ≤ 4, with equality at z = 3 + 4i.\n3) The area is (10 + 4)/2 · Im(z) = 7·Im(z) ≤ 28.\n4) Check: for z = 3 + 4i, |z| = 5 and |z − 6| = |−3 + 4i| = 5, so the perimeter is 24, the height is 4, and the area is 28. Answer: 28."
      },
      "zh-Hans": {
        "prompt": "在复平面上,设 A = 0,B = 10,C = z + 4,D = z,其中 Im(z) > 0,因此 ABCD 是 AB ∥ DC 的梯形。若 ABCD 的周长为 24,求 ABCD 面积的最大可能值。",
        "hint": "两条腰的长度分别是 |z| 和 |z − 6|。周长条件说明 z 落在什么曲线上?在该曲线上求 Im(z) 的最大值。",
        "working": "1) AB = 10,CD = 4,AD = |z|,BC = |z + 4 − 10| = |z − 6|。周长为 24,所以 14 + |z| + |z − 6| = 24,即 |z| + |z − 6| = 10。\n2) 这是焦点为 0 和 6、长轴 2a = 10 的椭圆。于是 a = 5,c = 3,半短轴 b = √(25 − 9) = 4。因此 Im(z) ≤ 4,当 z = 3 + 4i 时取等号。\n3) 面积为 (10 + 4)/2 · Im(z) = 7·Im(z) ≤ 28。\n4) 验算:z = 3 + 4i 时,|z| = 5,|z − 6| = |−3 + 4i| = 5,周长为 24,高为 4,面积为 28。答案:28。"
      }
    }
  },
  {
    "number": 23,
    "answer": "1176",
    "tags": [
      "least-common-multiple",
      "prime-factorization",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "n + 1이 2, 3, 4, …, 10으로 모두 나누어떨어지고 n이 13으로 나누어떨어지는 가장 작은 양의 정수를 n이라 하자. n의 서로 다른 소인수들의 합을 구하시오.",
        "hint": "n + 1은 2부터 10까지의 최소공배수의 배수입니다. n + 1 = L·m으로 놓고, 13으로 나눈 나머지를 이용해 m을 구하세요.",
        "working": "1) lcm(2, 3, …, 10) = 2³·3²·5·7 = 2520이므로 n = 2520m − 1 (m은 양의 정수)이다.\n2) 2520 = 13·193 + 11이므로 2520 ≡ 11 (mod 13)이다. 13 | n이면 11m ≡ 1 (mod 13)이다. 11·6 = 66 = 5·13 + 1이므로 m ≡ 6 (mod 13)이고, 가장 작은 양의 정수는 m = 6이다.\n3) n = 2520·6 − 1 = 15119 = 13·1163이다. 1163은 √1163 < 35이고 31 이하의 어떤 소수로도 나누어떨어지지 않으므로 소수이다.\n4) 서로 다른 소인수의 합은 13 + 1163 = 1176이다. 검산: n + 1 = 15120 = 2520·6은 2부터 10까지 모두로 나누어떨어진다. 답: 1176."
      },
      "en": {
        "prompt": "Let n be the smallest positive integer such that n + 1 is divisible by each of 2, 3, 4, …, 10 and n is divisible by 13. Find the sum of the distinct prime factors of n.",
        "hint": "n + 1 must be a multiple of lcm(2, 3, …, 10). Write n + 1 = L·m and use arithmetic modulo 13 to find m.",
        "working": "1) lcm(2, 3, …, 10) = 2³·3²·5·7 = 2520, so n = 2520m − 1 for a positive integer m.\n2) Since 2520 = 13·193 + 11, we have 2520 ≡ 11 (mod 13). The condition 13 | n becomes 11m ≡ 1 (mod 13). Because 11·6 = 66 = 5·13 + 1, m ≡ 6 (mod 13), and the smallest positive choice is m = 6.\n3) n = 2520·6 − 1 = 15119 = 13·1163. Since √1163 < 35 and no prime up to 31 divides 1163, it is prime.\n4) The sum of the distinct prime factors is 13 + 1163 = 1176. Check: n + 1 = 15120 = 2520·6 is divisible by every integer from 2 to 10. Answer: 1176."
      },
      "zh-Hans": {
        "prompt": "设 n 是满足下列条件的最小正整数:n + 1 能被 2, 3, 4, …, 10 中的每一个整除,且 n 能被 13 整除。求 n 的所有不同质因数之和。",
        "hint": "n + 1 必须是 2 到 10 的最小公倍数的倍数。设 n + 1 = L·m,再利用模 13 的运算求出 m。",
        "working": "1) lcm(2, 3, …, 10) = 2³·3²·5·7 = 2520,所以 n = 2520m − 1(m 为正整数)。\n2) 因为 2520 = 13·193 + 11,所以 2520 ≡ 11 (mod 13)。13 | n 等价于 11m ≡ 1 (mod 13)。由 11·6 = 66 = 5·13 + 1 得 m ≡ 6 (mod 13),最小正整数解为 m = 6。\n3) n = 2520·6 − 1 = 15119 = 13·1163。由于 √1163 < 35,且 31 以内的质数都不能整除 1163,所以 1163 是质数。\n4) 不同质因数之和为 13 + 1163 = 1176。验算:n + 1 = 15120 = 2520·6 能被 2 到 10 的每个数整除。答案:1176。"
      }
    }
  },
  {
    "number": 24,
    "answer": "1320",
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "A, B, C, D, E, F, G 일곱 사람이 한 줄로 선다. A와 B가 서로 이웃하지 않고, C가 줄의 양 끝 어느 쪽에도 서지 않으며, D가 E보다 왼쪽에 서는 방법은 모두 몇 가지인가?",
        "hint": "D와 E는 순서만 중요하므로 대칭을 이용하세요. 그다음 C의 위치 조건을 만족하는 전체 경우에서 A, B가 이웃하는 경우를 빼세요.",
        "working": "1) D와 E를 서로 바꾸는 것은 D가 E의 왼쪽인 배열과 오른쪽인 배열 사이의 일대일 대응이다(나머지 조건은 D, E와 무관). 따라서 D–E 조건을 무시하고 센 수 N의 절반이 답이다.\n2) C가 양 끝이 아닌 경우: C의 자리 5가지, 나머지 6명의 배열 6! = 720이므로 5·720 = 3600가지.\n3) 이 중 A, B가 이웃하는 경우: A, B가 이웃하는 전체는 2·6! = 1440가지이고, 그중 C가 한쪽 끝인 경우는 (끝 2가지) × (나머지 6자리에서 이웃한 자리쌍 5가지) × (A, B 순서 2) × 4! = 2·5·2·24 = 480가지이다. 그러므로 C가 끝이 아니면서 A, B가 이웃하는 경우는 1440 − 480 = 960가지.\n4) N = 3600 − 960 = 2640이고 답은 2640/2 = 1320이다. 답: 1320."
      },
      "en": {
        "prompt": "Seven people A, B, C, D, E, F, G stand in a row. In how many ways can they stand so that A and B are not next to each other, C is not at either end of the row, and D stands somewhere to the left of E?",
        "hint": "D and E matter only through their order, so use symmetry. Then count arrangements satisfying C's restriction and subtract those where A and B are adjacent.",
        "working": "1) Swapping D and E is a bijection between valid arrangements with D left of E and those with D right of E (the other conditions do not involve D or E). So the answer is half of the count N obtained by ignoring the D–E condition.\n2) C not at an end: 5 positions for C and 6! = 720 arrangements of the others, giving 5·720 = 3600.\n3) Among these, count A, B adjacent. All arrangements with A, B adjacent: 2·6! = 1440. Of those, C at an end: 2 end choices × 5 adjacent position pairs among the other 6 spots × 2 orders of A, B × 4! = 480. So with C not at an end and A, B adjacent: 1440 − 480 = 960.\n4) N = 3600 − 960 = 2640, and the answer is 2640/2 = 1320. Answer: 1320."
      },
      "zh-Hans": {
        "prompt": "A、B、C、D、E、F、G 七个人站成一排。要使 A 与 B 不相邻,C 不站在排的两端,并且 D 站在 E 的左边(不一定紧挨),共有多少种站法?",
        "hint": "D 和 E 只有先后顺序起作用,可以利用对称性。然后在 C 的位置限制下计数,再减去 A、B 相邻的情形。",
        "working": "1) 交换 D 与 E 是「D 在 E 左边」与「D 在 E 右边」的合法排法之间的一一对应(其余条件与 D、E 无关)。因此答案是不考虑 D–E 条件时所得总数 N 的一半。\n2) C 不在两端:C 有 5 个位置,其余 6 人排列 6! = 720 种,共 5·720 = 3600 种。\n3) 其中 A、B 相邻的情形:A、B 相邻的全部排法为 2·6! = 1440 种,其中 C 在某一端的有 (2 个端点) × (其余 6 个位置中相邻位置对 5 个) × (A、B 的顺序 2) × 4! = 480 种。所以 C 不在两端且 A、B 相邻的有 1440 − 480 = 960 种。\n4) N = 3600 − 960 = 2640,答案为 2640/2 = 1320。答案:1320。"
      }
    }
  },
  {
    "number": 25,
    "answer": "18",
    "tags": [
      "incircle-incenter-and-inradius",
      "pythagorean-triple",
      "factor-counting"
    ],
    "version": {
      "ko": {
        "prompt": "변의 길이가 모두 정수이고 내접원의 반지름이 30인 직각삼각형은 서로 합동이 아닌 것이 모두 몇 개인가?",
        "hint": "직각삼각형의 내접원 반지름 r은 두 직각변 a, b와 빗변 c로 r = (a + b − c)/2로 쓸 수 있습니다. c = a + b − 2r을 피타고라스 정리에 대입하면 (a − 2r)(b − 2r)이 어떤 수와 같아지는지 살펴보세요.",
        "working": "1) 직각을 낀 두 변을 a, b, 빗변을 c라 하면 직각 꼭짓점에서 접점까지의 거리가 r이므로 r = (a + b − c)/2이고, c = a + b − 60이다. c² = a² + b²에 대입하면 (a + b − 60)² = a² + b², 즉 ab − 60(a + b) + 1800 = 0이므로 (a − 60)(b − 60) = 1800이다.\n2) c > a에서 b > 60, c > b에서 a > 60이므로 a − 60, b − 60은 모두 양수이다. 따라서 1800의 양의 약수쌍 {d, 1800/d} 하나마다 a = 60 + d, b = 60 + 1800/d, c = a + b − 60인 정수 직각삼각형이 정확히 하나씩 대응한다.\n3) 1800 = 2³·3²·5²의 약수는 4·3·3 = 36개이고, 1800은 완전제곱수가 아니므로 순서 없는 약수쌍은 36/2 = 18개이다.\n4) 검산: d = 1이면 변이 61, 1860, 1861이고 61² + 1860² = 1861²이다. 답: 18."
      },
      "en": {
        "prompt": "How many noncongruent right triangles with integer side lengths have an inscribed circle of radius 30?",
        "hint": "For a right triangle with legs a, b and hypotenuse c, the inradius is r = (a + b − c)/2. Substitute c = a + b − 2r into the Pythagorean theorem and see what (a − 2r)(b − 2r) must equal.",
        "working": "1) Let the legs be a, b and the hypotenuse c. The tangent lengths from the right-angle vertex equal r, so r = (a + b − c)/2 and c = a + b − 60. Substituting into c² = a² + b² gives (a + b − 60)² = a² + b², i.e. ab − 60(a + b) + 1800 = 0, so (a − 60)(b − 60) = 1800.\n2) From c > a we get b > 60, and from c > b we get a > 60, so both a − 60 and b − 60 are positive. Hence each unordered pair of positive divisors {d, 1800/d} of 1800 gives exactly one integer right triangle with a = 60 + d, b = 60 + 1800/d, c = a + b − 60.\n3) 1800 = 2³·3²·5² has 4·3·3 = 36 divisors and is not a perfect square, so there are 36/2 = 18 unordered pairs.\n4) Check: d = 1 gives sides 61, 1860, 1861, and 61² + 1860² = 1861². Answer: 18."
      },
      "zh-Hans": {
        "prompt": "有多少个互不全等、三边长均为整数且内切圆半径为 30 的直角三角形?",
        "hint": "设直角三角形的两条直角边为 a、b,斜边为 c,则内切圆半径 r = (a + b − c)/2。把 c = a + b − 2r 代入勾股定理,看看 (a − 2r)(b − 2r) 等于什么。",
        "working": "1) 设两条直角边为 a、b,斜边为 c。直角顶点到切点的距离等于 r,所以 r = (a + b − c)/2,即 c = a + b − 60。代入 c² = a² + b² 得 (a + b − 60)² = a² + b²,即 ab − 60(a + b) + 1800 = 0,所以 (a − 60)(b − 60) = 1800。\n2) 由 c > a 得 b > 60,由 c > b 得 a > 60,所以 a − 60 与 b − 60 都是正数。于是 1800 的每一对无序正因数 {d, 1800/d} 恰好对应一个整数直角三角形:a = 60 + d,b = 60 + 1800/d,c = a + b − 60。\n3) 1800 = 2³·3²·5² 有 4·3·3 = 36 个因数,且 1800 不是完全平方数,所以无序因数对共 36/2 = 18 对。\n4) 验算:d = 1 时三边为 61、1860、1861,且 61² + 1860² = 1861²。答案:18。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2022 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
