// GFIELD-authored item-specific practice linked to 2024 AMC 12A questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "whole-number-operations"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "1013³ − 1009³ − 12 · 1011² 의 값을 구하시오.",
        "hint": "1013 = 1011 + 2, 1009 = 1011 − 2 로 쓰고 두 세제곱을 전개했을 때 1011³ 항과 1011의 홀수 차수 항이 어떻게 되는지 살펴보세요.",
        "working": "단계 1: a = 1011 로 놓으면 1013 = a + 2, 1009 = a − 2 이고 1011² = a² 이다. 구하는 값은 (a + 2)³ − (a − 2)³ − 12a² 이다.\n단계 2: 전개하면 (a + 2)³ = a³ + 6a² + 12a + 8 이고 (a − 2)³ = a³ − 6a² + 12a − 8 이다.\n단계 3: 두 식을 빼면 a³ 항과 12a 항이 사라지고 (a + 2)³ − (a − 2)³ = 12a² + 16 이다.\n단계 4: 여기서 12a² 을 빼면 16 만 남는다. 따라서 답은 16 이다.\n검산: a = 3 을 넣으면 5³ − 1³ − 12 · 9 = 125 − 1 − 108 = 16 으로, a 의 값과 상관없이 16 임을 확인할 수 있다."
      },
      "en": {
        "prompt": "Find the value of 1013³ − 1009³ − 12 · 1011².",
        "hint": "Write 1013 = 1011 + 2 and 1009 = 1011 − 2, then see what happens to the 1011³ term and the odd-degree terms after expanding the two cubes.",
        "working": "Step 1: Let a = 1011. Then 1013 = a + 2, 1009 = a − 2 and 1011² = a². The expression is (a + 2)³ − (a − 2)³ − 12a².\nStep 2: Expand: (a + 2)³ = a³ + 6a² + 12a + 8 and (a − 2)³ = a³ − 6a² + 12a − 8.\nStep 3: Subtracting, the a³ and 12a terms cancel, so (a + 2)³ − (a − 2)³ = 12a² + 16.\nStep 4: Subtracting 12a² leaves 16. The answer is 16.\nCheck: with a = 3 we get 5³ − 1³ − 12 · 9 = 125 − 1 − 108 = 16, confirming the result does not depend on a."
      },
      "zh-Hans": {
        "prompt": "求 1013³ − 1009³ − 12 · 1011² 的值。",
        "hint": "把 1013 写成 1011 + 2,1009 写成 1011 − 2,展开两个立方后观察 1011³ 项和奇次项的变化。",
        "working": "步骤 1:设 a = 1011,则 1013 = a + 2,1009 = a − 2,1011² = a²。原式为 (a + 2)³ − (a − 2)³ − 12a²。\n步骤 2:展开得 (a + 2)³ = a³ + 6a² + 12a + 8,(a − 2)³ = a³ − 6a² + 12a − 8。\n步骤 3:两式相减,a³ 项与 12a 项相消,得 (a + 2)³ − (a − 2)³ = 12a² + 16。\n步骤 4:再减去 12a²,只剩 16。所以答案是 16。\n检验:取 a = 3,得 5³ − 1³ − 12 · 9 = 125 − 1 − 108 = 16,说明结果与 a 的取值无关。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "system-of-equations",
      "substitution"
    ],
    "answer": "750",
    "version": {
      "ko": {
        "prompt": "어떤 택시의 요금은 기본요금 없이 1km당 p센트와 대기 1분당 q센트의 합이며, p와 q는 일정하다. 12km를 달리며 20분 대기하면 요금이 1000센트이고, 8km를 달리며 35분 대기하면 요금이 1100센트이다. 9km를 달리며 15분 대기할 때의 요금은 몇 센트인가?",
        "hint": "요금 식 12p + 20q = 1000 과 8p + 35q = 1100 에서 p의 계수를 24로 맞춘 뒤 변끼리 빼서 q부터 구하세요.",
        "working": "단계 1: 조건을 식으로 쓰면 12p + 20q = 1000 … ①, 8p + 35q = 1100 … ② 이다.\n단계 2: ①에 2, ②에 3을 곱하면 24p + 40q = 2000, 24p + 105q = 3300 이다.\n단계 3: 두 식을 빼면 65q = 1300 이므로 q = 20 이다.\n단계 4: ①에 대입하면 12p + 400 = 1000 이므로 p = 50 이다.\n단계 5: 9km, 15분 대기의 요금은 9 · 50 + 15 · 20 = 450 + 300 = 750 센트이다.\n검산: ②에 넣으면 8 · 50 + 35 · 20 = 400 + 700 = 1100 으로 맞다. 요금이 모두 양수이고 p, q 도 양수이므로 문제의 모형과 모순이 없다. 답은 750 이다."
      },
      "en": {
        "prompt": "A taxi fare has no base charge: it is p cents per kilometre plus q cents per minute of waiting, with p and q constant. A trip of 12 km with 20 minutes of waiting costs 1000 cents, and a trip of 8 km with 35 minutes of waiting costs 1100 cents. How many cents does a trip of 9 km with 15 minutes of waiting cost?",
        "hint": "Write 12p + 20q = 1000 and 8p + 35q = 1100, scale both so the coefficient of p becomes 24, and subtract to find q first.",
        "working": "Step 1: The conditions give 12p + 20q = 1000 (1) and 8p + 35q = 1100 (2).\nStep 2: Multiply (1) by 2 and (2) by 3: 24p + 40q = 2000 and 24p + 105q = 3300.\nStep 3: Subtracting gives 65q = 1300, so q = 20.\nStep 4: Substituting into (1): 12p + 400 = 1000, so p = 50.\nStep 5: The requested fare is 9 · 50 + 15 · 20 = 450 + 300 = 750 cents.\nCheck: in (2), 8 · 50 + 35 · 20 = 400 + 700 = 1100, as required. Both rates are positive, so the model is consistent. The answer is 750."
      },
      "zh-Hans": {
        "prompt": "某出租车的收费没有起步价,按每公里 p 分加上等待每分钟 q 分计算,p、q 为常数。行驶 12 公里并等待 20 分钟,费用为 1000 分;行驶 8 公里并等待 35 分钟,费用为 1100 分。行驶 9 公里并等待 15 分钟,费用是多少分?",
        "hint": "列出 12p + 20q = 1000 和 8p + 35q = 1100,把 p 的系数都化为 24,相减先求 q。",
        "working": "步骤 1:由条件得 12p + 20q = 1000 ……①,8p + 35q = 1100 ……②。\n步骤 2:①×2、②×3,得 24p + 40q = 2000,24p + 105q = 3300。\n步骤 3:两式相减得 65q = 1300,所以 q = 20。\n步骤 4:代入①:12p + 400 = 1000,所以 p = 50。\n步骤 5:所求费用为 9 · 50 + 15 · 20 = 450 + 300 = 750 分。\n检验:代入②,8 · 50 + 35 · 20 = 400 + 700 = 1100,符合。两个单价都为正,模型自洽。答案是 750。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "optimization",
      "bounding-to-limit-cases"
    ],
    "answer": "22",
    "version": {
      "ko": {
        "prompt": "50보다 작은 양의 홀수 몇 개를 (같은 수를 여러 번 써도 된다) 더해서 합이 1000이 되게 하려고 한다. 필요한 수의 개수의 최솟값을 구하시오.",
        "hint": "가장 큰 항 49만 쓸 때의 한계로 개수의 하한을 구한 뒤, 홀수 개의 홀수를 더하면 합이 홀수인지 짝수인지 따져 보세요.",
        "working": "단계 1: 각 항은 홀수이고 49 이하이므로 k개의 합은 최대 49k 이다. 49k ≥ 1000 이어야 하므로 k ≥ 21 이다 (49 · 20 = 980 < 1000).\n단계 2: k = 21 이면 홀수 21개의 합은 홀수인데 1000은 짝수이므로 불가능하다. 즉 홀수 개의 홀수의 합은 항상 홀수이므로 k는 짝수여야 한다.\n단계 3: 따라서 k ≥ 22 이다.\n단계 4: k = 22 가 가능함을 보인다. 49를 20개 쓰면 980이고, 남은 20을 홀수 두 개 9와 11로 채우면 합이 980 + 20 = 1000 이다.\n검산: 항은 모두 홀수이고 50보다 작으며 개수는 20 + 2 = 22 이다. 따라서 최솟값은 22 이다."
      },
      "en": {
        "prompt": "Positive odd integers less than 50 (repeats allowed) are added to make a total of 1000. What is the least number of terms needed?",
        "hint": "Use the largest allowed term 49 to get a lower bound on the count, then check whether an odd number of odd terms can have an even sum.",
        "working": "Step 1: Each term is odd and at most 49, so k terms sum to at most 49k. We need 49k ≥ 1000, so k ≥ 21 (since 49 · 20 = 980 < 1000).\nStep 2: If k = 21, the sum of 21 odd numbers is odd, but 1000 is even, so this is impossible. In general an odd count of odd terms gives an odd sum, so k must be even.\nStep 3: Hence k ≥ 22.\nStep 4: k = 22 works: twenty copies of 49 give 980, and the remaining 20 can be filled by the two odd terms 9 and 11, for a total of 980 + 20 = 1000.\nCheck: all terms are odd and below 50, and there are 20 + 2 = 22 terms. The minimum is 22."
      },
      "zh-Hans": {
        "prompt": "把若干个小于 50 的正奇数(可重复使用)相加,使和为 1000。至少需要多少个数?",
        "hint": "先用最大的项 49 估计个数的下界,再判断奇数个奇数相加的和是奇数还是偶数。",
        "working": "步骤 1:每一项都是奇数且不超过 49,所以 k 项之和至多为 49k。需要 49k ≥ 1000,故 k ≥ 21(因为 49 · 20 = 980 < 1000)。\n步骤 2:若 k = 21,则 21 个奇数之和是奇数,而 1000 是偶数,不可能。一般地,奇数个奇数之和为奇数,所以 k 必须是偶数。\n步骤 3:因此 k ≥ 22。\n步骤 4:k = 22 可以取到:20 个 49 之和为 980,再用两个奇数 9 和 11 补足 20,总和为 980 + 20 = 1000。\n检验:各项均为奇数且小于 50,共 20 + 2 = 22 项。所以最小值是 22。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "prime-factorization",
      "factorial"
    ],
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "n!이 5408로 나누어떨어지는 가장 작은 양의 정수 n을 구하시오.",
        "hint": "5408을 소인수분해한 뒤, 가장 큰 소수의 지수를 n! 이 처음으로 채우는 n이 어디인지 먼저 찾아보세요.",
        "working": "단계 1: 5408 = 2⁵ · 13² 이다 (32 · 169 = 5408).\n단계 2: n! 에 13이 두 번 들어 있으려면 13의 배수가 적어도 두 개 있어야 한다. 13의 배수는 13, 26, … 이므로 n ≥ 26 이어야 한다. n ≤ 25이면 13의 지수는 최대 1이다.\n단계 3: n = 26 에서 2의 지수는 13 + 6 + 3 + 1 = 23 ≥ 5 이다.\n단계 4: 13의 지수는 26!에서 2이므로 2⁵ · 13² 이 26!의 약수이다.\n검산: 25!에는 13이 한 번뿐이므로 5408로 나누어떨어지지 않고, 26!은 나누어떨어진다. 따라서 답은 26 이다."
      },
      "en": {
        "prompt": "Find the least positive integer n such that n! is divisible by 5408.",
        "hint": "Factor 5408 first, then find where n! first contains the largest prime factor often enough.",
        "working": "Step 1: 5408 = 2⁵ · 13² (since 32 · 169 = 5408).\nStep 2: For n! to contain 13 twice, it needs at least two multiples of 13 among 1, …, n. These are 13, 26, …, so n ≥ 26. For n ≤ 25 the exponent of 13 is at most 1.\nStep 3: At n = 26 the exponent of 2 is 13 + 6 + 3 + 1 = 23 ≥ 5.\nStep 4: The exponent of 13 in 26! is 2, so 2⁵ · 13² divides 26!.\nCheck: 25! has only one factor of 13 and is not divisible by 5408, while 26! is. The answer is 26."
      },
      "zh-Hans": {
        "prompt": "求最小的正整数 n,使得 n! 能被 5408 整除。",
        "hint": "先分解 5408,再找出 n! 首次含有足够多个最大素因数的位置。",
        "working": "步骤 1:5408 = 2⁵ · 13²(因为 32 · 169 = 5408)。\n步骤 2:要使 n! 含有两个因数 13,1 到 n 中至少要有两个 13 的倍数。这些倍数是 13、26、……,所以 n ≥ 26。当 n ≤ 25 时,13 的指数至多为 1。\n步骤 3:n = 26 时,2 的指数为 13 + 6 + 3 + 1 = 23 ≥ 5。\n步骤 4:26! 中 13 的指数为 2,所以 2⁵ · 13² 整除 26!。\n检验:25! 只含一个因数 13,不能被 5408 整除,而 26! 可以。答案是 26。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "mean",
      "linear-equation"
    ],
    "answer": "20",
    "version": {
      "ko": {
        "prompt": "어느 학급 45명의 시험 평균은 75점이다. 여학생 전체의 평균은 80점이고 남학생 전체의 평균은 71점이다. 이 학급의 여학생은 몇 명인가?",
        "hint": "전체 점수의 합을 두 가지로 표현하세요. 여학생 수를 g라 하면 남학생은 45 − g명입니다.",
        "working": "단계 1: 전체 점수의 합은 45 · 75 = 3375 이다.\n단계 2: 여학생 수를 g, 남학생 수를 45 − g 라 하면 점수의 합은 80g + 71(45 − g) 이다.\n단계 3: 방정식 80g + 71(45 − g) = 3375 를 정리하면 9g + 3195 = 3375 이다.\n단계 4: 따라서 9g = 180, g = 20 이다.\n검산: 남학생은 25명이고 합은 80 · 20 + 71 · 25 = 1600 + 1775 = 3375 이며 평균은 3375 ÷ 45 = 75 이다. 답은 20 이다."
      },
      "en": {
        "prompt": "A class of 45 students has a mean test score of 75. The girls' mean score is 80 and the boys' mean score is 71. How many girls are in the class?",
        "hint": "Express the total of all scores in two ways. If there are g girls, there are 45 − g boys.",
        "working": "Step 1: The total of all scores is 45 · 75 = 3375.\nStep 2: Let g be the number of girls, so there are 45 − g boys. The total is also 80g + 71(45 − g).\nStep 3: Solve 80g + 71(45 − g) = 3375, which simplifies to 9g + 3195 = 3375.\nStep 4: Thus 9g = 180 and g = 20.\nCheck: there are 25 boys, and 80 · 20 + 71 · 25 = 1600 + 1775 = 3375, giving mean 3375 ÷ 45 = 75. The answer is 20."
      },
      "zh-Hans": {
        "prompt": "某班 45 名学生的考试平均分为 75 分。全体女生的平均分是 80 分,全体男生的平均分是 71 分。这个班有多少名女生?",
        "hint": "用两种方式表示全班总分。设女生有 g 人,则男生有 45 − g 人。",
        "working": "步骤 1:全班总分为 45 · 75 = 3375。\n步骤 2:设女生有 g 人,则男生有 45 − g 人,总分也等于 80g + 71(45 − g)。\n步骤 3:解方程 80g + 71(45 − g) = 3375,化简得 9g + 3195 = 3375。\n步骤 4:所以 9g = 180,g = 20。\n检验:男生有 25 人,80 · 20 + 71 · 25 = 1600 + 1775 = 3375,平均分为 3375 ÷ 45 = 75。答案是 20。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "factor",
      "optimization",
      "casework"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "세 정수 a, b, c가 abc = 198을 만족한다. a + b + c가 가질 수 있는 양의 값 중 가장 작은 값을 구하시오.",
        "hint": "곱이 양수가 되는 부호 배치는 어떤 것들인가요? 음수가 두 개인 경우 양수 인수 p가 얼마나 커야 합이 양수가 될 수 있는지 부터 따져 보세요.",
        "working": "1단계: abc = 198 > 0이므로 0인 인수는 없고, 세 수가 모두 양수이거나 음수가 정확히 두 개이다(음수 세 개이면 곱이 음수). 모두 양수이면 합은 3 이상이므로 2보다 작아질 수 없다.\n2단계: 음수가 두 개인 경우 p, −u, −v (p, u, v는 양의 정수, p·u·v = 198)로 놓고 S = p − u − v를 본다.\n3단계: p ≤ 9이면 uv = 198 ÷ p ≥ 22이므로 산술·기하평균 부등식으로 u + v ≥ 2√22 > 9 ≥ p. 따라서 S < 0이어서 양의 값이 될 수 없다.\n4단계: p ≥ 10이고 p는 198의 약수이므로 p ∈ {11, 18, 22, 33, 66, 99, 198}이고 uv는 각각 18, 11, 9, 6, 3, 2, 1이다.\n5단계: 경우별 S를 계산한다. p=11: (u,v)=(1,18),(2,9),(3,6) → −8, −2, 2. p=18: (1,11) → 6. p=22: (1,9),(3,3) → 12, 16. p=33: (1,6),(2,3) → 26, 28. p=66: 62. p=99: 96. p=198: 196.\n6단계: 양의 값은 2, 6, 12, 16, 26, 28, … 이므로 가장 작은 값은 2이고 1은 나오지 않는다.\n검산: 11 × (−3) × (−6) = 198이고 합은 11 − 3 − 6 = 2이다. 답은 2."
      },
      "en": {
        "prompt": "Integers a, b, c satisfy abc = 198. Find the smallest possible positive value of a + b + c.",
        "hint": "Which sign patterns make the product positive? For the pattern with two negatives, ask how large the positive factor p must be before the sum can even be positive.",
        "working": "Step 1: Since abc = 198 > 0, no factor is 0, and either all three are positive or exactly two are negative (three negatives would give a negative product). If all are positive, the sum is at least 3, so it cannot beat 2.\nStep 2: For two negatives write p, −u, −v with p, u, v positive integers and p·u·v = 198; let S = p − u − v.\nStep 3: If p ≤ 9 then uv = 198 ÷ p ≥ 22, so by AM–GM u + v ≥ 2√22 > 9 ≥ p. Hence S < 0 and no positive value arises.\nStep 4: So p ≥ 10 and p divides 198: p ∈ {11, 18, 22, 33, 66, 99, 198}, with uv = 18, 11, 9, 6, 3, 2, 1 respectively.\nStep 5: Compute S for each. p=11: (u,v)=(1,18),(2,9),(3,6) give −8, −2, 2. p=18: (1,11) gives 6. p=22: (1,9),(3,3) give 12, 16. p=33: (1,6),(2,3) give 26, 28. p=66: 62. p=99: 96. p=198: 196.\nStep 6: The positive values are 2, 6, 12, 16, 26, 28, …, so the smallest is 2 and 1 never occurs.\nCheck: 11 × (−3) × (−6) = 198 and the sum is 11 − 3 − 6 = 2. The answer is 2."
      },
      "zh-Hans": {
        "prompt": "整数 a、b、c 满足 abc = 198。求 a + b + c 可取的最小正值。",
        "hint": "哪些符号搭配能使乘积为正？在有两个负数的情形中，先考虑正因数 p 至少要多大，和才可能为正。",
        "working": "第1步：因为 abc = 198 > 0，所以没有因数为 0，且三数全为正，或恰有两个为负（三个负数的积为负）。若全为正，则和至少为 3，不可能小于 2。\n第2步：恰有两个负数时，设三数为 p、−u、−v（p、u、v 为正整数，p·u·v = 198），记 S = p − u − v。\n第3步：若 p ≤ 9，则 uv = 198 ÷ p ≥ 22，由均值不等式 u + v ≥ 2√22 > 9 ≥ p，故 S < 0，不会出现正值。\n第4步：因此 p ≥ 10 且 p 是 198 的因数：p ∈ {11, 18, 22, 33, 66, 99, 198}，对应 uv = 18, 11, 9, 6, 3, 2, 1。\n第5步：逐一计算 S。p=11：(u,v)=(1,18),(2,9),(3,6) 得 −8, −2, 2。p=18：(1,11) 得 6。p=22：(1,9),(3,3) 得 12, 16。p=33：(1,6),(2,3) 得 26, 28。p=66：62。p=99：96。p=198：196。\n第6步：正值有 2, 6, 12, 16, 26, 28, …，最小为 2，且 1 不会出现。\n检验：11 × (−3) × (−6) = 198，和为 11 − 3 − 6 = 2。答案为 2。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "vector",
      "median-geometry",
      "symmetry"
    ],
    "answer": "205",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 ∠A = 90°, AB = 6, AC = 8이다. 변 BC를 40등분하는 점을 B에서 C 방향으로 P₀ = B, P₁, P₂, …, P₄₀ = C라 하자. 벡터 AP₀ + AP₁ + … + AP₄₀의 길이를 구하시오.",
        "hint": "BC의 중점 M을 기준으로 Pₖ와 짝이 되는 점은 어느 점인가요? 짝끼리의 합이 어떤 벡터의 몇 배가 되는지, 그리고 짝이 없는 점이 있는지 살펴보세요.",
        "working": "1단계: 피타고라스 정리로 BC = 10이다. M을 BC의 중점이라 하면 M = P₂₀이다.\n2단계: Pₖ와 P₄₀₋ₖ는 M에 대해 대칭이므로 AP_k + AP_(40−k) = 2·AM (벡터)이다.\n3단계: k = 0, 1, …, 19의 20쌍이 각각 2AM을 주고, 짝이 없는 P₂₀ = M이 AM을 준다. 따라서 합은 20 × 2AM + AM = 41·AM이다.\n4단계: 직각삼각형에서 빗변의 중점은 세 꼭짓점에서 같은 거리에 있으므로 AM = BC ÷ 2 = 5이다.\n5단계: 합 벡터의 길이는 41 × 5 = 205이다.\n검산: 점이 41개(홀수)이므로 가운데 점 하나가 남는 것을 확인했고, 쌍 20개 × 2 + 1 = 41개가 맞다. 답은 205."
      },
      "en": {
        "prompt": "In triangle ABC, ∠A = 90°, AB = 6 and AC = 8. Points P₀ = B, P₁, P₂, …, P₄₀ = C divide side BC into 40 equal parts, in order from B to C. Find the length of the vector AP₀ + AP₁ + … + AP₄₀.",
        "hint": "Relative to the midpoint M of BC, which point is the partner of Pₖ? Look at what each pair contributes, and whether any point is left without a partner.",
        "working": "Step 1: By the Pythagorean theorem BC = 10. Let M be the midpoint of BC; then M = P₂₀.\nStep 2: Pₖ and P₄₀₋ₖ are symmetric about M, so the vectors satisfy AP_k + AP_(40−k) = 2·AM.\nStep 3: The pairs k = 0, 1, …, 19 are 20 pairs, each giving 2AM, and the unpaired point P₂₀ = M gives AM. The total is 20 × 2AM + AM = 41·AM.\nStep 4: In a right triangle the midpoint of the hypotenuse is equidistant from all three vertices, so AM = BC ÷ 2 = 5.\nStep 5: The length of the sum is 41 × 5 = 205.\nCheck: there are 41 points (an odd number), so exactly one middle point is unpaired, and 20 × 2 + 1 = 41 accounts for all of them. The answer is 205."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，∠A = 90°，AB = 6，AC = 8。点 P₀ = B，P₁，P₂，…，P₄₀ = C 从 B 到 C 依次把边 BC 分成 40 等份。求向量 AP₀ + AP₁ + … + AP₄₀ 的长度。",
        "hint": "以 BC 的中点 M 为中心，Pₖ 的配对点是哪一个？看看每一对贡献什么向量，以及是否有点没有配对。",
        "working": "第1步：由勾股定理 BC = 10。设 M 为 BC 的中点，则 M = P₂₀。\n第2步：Pₖ 与 P₄₀₋ₖ 关于 M 对称，所以向量满足 AP_k + AP_(40−k) = 2·AM。\n第3步：k = 0, 1, …, 19 共 20 对，每对贡献 2AM；没有配对的 P₂₀ = M 贡献 AM。总和为 20 × 2AM + AM = 41·AM。\n第4步：直角三角形斜边的中点到三个顶点的距离相等，故 AM = BC ÷ 2 = 5。\n第5步：和向量的长度为 41 × 5 = 205。\n检验：共 41 个点（奇数），恰有中间一个点没有配对，20 × 2 + 1 = 41 与点数吻合。答案为 205。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "logarithm",
      "trigonometry",
      "bounding-to-limit-cases"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "구간 0 < x < 60π에서 방정식 log₇(sin x) + log₇(sin(x/5)) = 0을 만족하는 실수 x는 모두 몇 개인가?",
        "hint": "두 로그가 정의되려면 두 사인 값이 모두 양수여야 합니다. 로그의 합을 곱으로 바꾸면 두 값의 곱이 얼마가 되어야 하고, 각 값의 최댓값은 얼마인가요?",
        "working": "1단계: 로그가 정의되려면 sin x > 0, sin(x/5) > 0이어야 한다. 로그의 합은 log₇(sin x · sin(x/5)) = 0이므로 sin x · sin(x/5) = 1이다.\n2단계: 두 인수는 모두 (0, 1] 안에 있으므로 곱이 1이려면 둘 다 1이어야 한다.\n3단계: sin x = 1이면 x = π/2 + 2πk (k는 정수), sin(x/5) = 1이면 x = 5π/2 + 10πm (m은 정수)이다.\n4단계: 두 조건이 동시에 성립하려면 π/2 + 2πk = 5π/2 + 10πm, 즉 k = 1 + 5m이다. 따라서 해는 x = 5π/2 + 10πm이다.\n5단계: 0 < 5π/2 + 10πm < 60π에서 −1/4 < m < 5.75이므로 m = 0, 1, 2, 3, 4, 5의 6개이다.\n검산: x = π/2에서는 sin(π/10) < 1이라 곱이 1이 되지 않으므로 제외되는 것이 맞고, m = 5일 때 x = 52.5π < 60π, m = 6이면 62.5π로 범위를 벗어난다. 답은 6."
      },
      "en": {
        "prompt": "How many real numbers x in the interval 0 < x < 60π satisfy log₇(sin x) + log₇(sin(x/5)) = 0?",
        "hint": "Both logarithms need positive sine values. After combining the logs into one, what must the product of the two sines equal, and what is the largest each sine can be?",
        "working": "Step 1: For the logs to exist we need sin x > 0 and sin(x/5) > 0. The equation becomes log₇(sin x · sin(x/5)) = 0, so sin x · sin(x/5) = 1.\nStep 2: Both factors lie in (0, 1], so their product equals 1 only if both equal 1.\nStep 3: sin x = 1 gives x = π/2 + 2πk (k an integer); sin(x/5) = 1 gives x = 5π/2 + 10πm (m an integer).\nStep 4: Both hold at once when π/2 + 2πk = 5π/2 + 10πm, i.e. k = 1 + 5m. So the solutions are x = 5π/2 + 10πm.\nStep 5: From 0 < 5π/2 + 10πm < 60π we get −1/4 < m < 5.75, so m = 0, 1, 2, 3, 4, 5: six values.\nCheck: x = π/2 is excluded because sin(π/10) < 1 makes the product less than 1. For m = 5, x = 52.5π < 60π, while m = 6 gives 62.5π, out of range. The answer is 6."
      },
      "zh-Hans": {
        "prompt": "在区间 0 < x < 60π 内，有多少个实数 x 满足 log₇(sin x) + log₇(sin(x/5)) = 0？",
        "hint": "两个对数要有意义，两个正弦值都必须为正。把对数的和合并后，两个正弦值的乘积应等于多少？每个正弦值最大是多少？",
        "working": "第1步：对数有意义要求 sin x > 0 且 sin(x/5) > 0。方程化为 log₇(sin x · sin(x/5)) = 0，即 sin x · sin(x/5) = 1。\n第2步：两个因数都在 (0, 1] 内，所以乘积等于 1 当且仅当两者都等于 1。\n第3步：sin x = 1 给出 x = π/2 + 2πk（k 为整数）；sin(x/5) = 1 给出 x = 5π/2 + 10πm（m 为整数）。\n第4步：两者同时成立需 π/2 + 2πk = 5π/2 + 10πm，即 k = 1 + 5m。所以解为 x = 5π/2 + 10πm。\n第5步：由 0 < 5π/2 + 10πm < 60π 得 −1/4 < m < 5.75，所以 m = 0, 1, 2, 3, 4, 5，共 6 个。\n检验：x = π/2 不是解，因为 sin(π/10) < 1，乘积小于 1。m = 5 时 x = 52.5π < 60π，m = 6 时 x = 62.5π 超出范围。答案为 6。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "difference-of-squares",
      "perfect-square",
      "optimization"
    ],
    "answer": "908",
    "version": {
      "ko": {
        "prompt": "n + 56과 n − 259가 모두 완전제곱수가 되는 양의 정수 n 중 가장 큰 값을 1000으로 나눈 나머지를 구하시오.",
        "hint": "n + 56 = a², n − 259 = b²로 놓으면 a² − b²는 얼마인가요? 이를 인수분해한 두 인수의 홀짝은 어떻게 되고, 어느 쌍에서 a가 가장 커질까요?",
        "working": "1단계: n + 56 = a², n − 259 = b² (a > b ≥ 0인 정수)로 놓으면 a² − b² = 315이다.\n2단계: (a − b)(a + b) = 315에서 u = a − b, v = a + b라 하면 uv = 315이고 u ≤ v이다. 315는 홀수이므로 u, v는 모두 홀수이고, 따라서 a = (u + v)/2, b = (v − u)/2는 정수이다.\n3단계: n = a² − 56은 a가 클수록 크므로 a를 최대로 만든다. (u − 1)(v − 1) ≥ 0에서 u + v ≤ uv + 1 = 316이므로 a ≤ 158이다.\n4단계: 등호는 u = 1, v = 315일 때 성립하며 a = 158, b = 157이다.\n5단계: n = 158² − 56 = 24964 − 56 = 24908이다.\n검산: 157² + 259 = 24649 + 259 = 24908이다. 24908을 1000으로 나눈 나머지는 908이다. 답은 908."
      },
      "en": {
        "prompt": "Find the remainder when the largest positive integer n for which both n + 56 and n − 259 are perfect squares is divided by 1000.",
        "hint": "Set n + 56 = a² and n − 259 = b². What is a² − b²? What can you say about the parity of the two factors, and which factor pair makes a largest?",
        "working": "Step 1: Let n + 56 = a² and n − 259 = b² with integers a > b ≥ 0. Then a² − b² = 315.\nStep 2: Write (a − b)(a + b) = 315 with u = a − b, v = a + b, so uv = 315 and u ≤ v. Since 315 is odd, u and v are both odd, so a = (u + v)/2 and b = (v − u)/2 are integers.\nStep 3: n = a² − 56 grows with a, so maximize a. From (u − 1)(v − 1) ≥ 0 we get u + v ≤ uv + 1 = 316, so a ≤ 158.\nStep 4: Equality holds for u = 1, v = 315, giving a = 158 and b = 157.\nStep 5: n = 158² − 56 = 24964 − 56 = 24908.\nCheck: 157² + 259 = 24649 + 259 = 24908. The remainder of 24908 on division by 1000 is 908. The answer is 908."
      },
      "zh-Hans": {
        "prompt": "求使 n + 56 与 n − 259 都是完全平方数的最大正整数 n 除以 1000 的余数。",
        "hint": "设 n + 56 = a²，n − 259 = b²，则 a² − b² 等于多少？分解出的两个因数奇偶性如何？取哪一组因数时 a 最大？",
        "working": "第1步：设 n + 56 = a²，n − 259 = b²（a > b ≥ 0 为整数），则 a² − b² = 315。\n第2步：令 u = a − b，v = a + b，则 uv = 315 且 u ≤ v。因为 315 是奇数，u、v 都是奇数，所以 a = (u + v)/2，b = (v − u)/2 都是整数。\n第3步：n = a² − 56 随 a 增大而增大，故要使 a 最大。由 (u − 1)(v − 1) ≥ 0 得 u + v ≤ uv + 1 = 316，所以 a ≤ 158。\n第4步：当 u = 1，v = 315 时取等号，此时 a = 158，b = 157。\n第5步：n = 158² − 56 = 24964 − 56 = 24908。\n检验：157² + 259 = 24649 + 259 = 24908。24908 除以 1000 的余数是 908。答案为 908。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "trigonometric-identity",
      "right-triangle"
    ],
    "answer": "180",
    "version": {
      "ko": {
        "prompt": "변의 길이가 5, 12, 13인 직각삼각형에서 큰 예각을 α라 하고, 두 직각변의 길이가 119, 120인 직각삼각형에서 큰 예각을 β라 하자. 2α + β의 크기를 도(°) 단위로 구하시오.",
        "hint": "sin 2α의 값을 먼저 구해 보세요. 사인 값이 같다고 해서 각이 같다고 할 수 있으려면 어떤 구간에 있어야 하는지, 2α가 그 구간에 있는지 확인하세요.",
        "working": "1단계: 5-12-13 삼각형에서 큰 예각 α의 대변은 12이므로 sin α = 12/13, cos α = 5/13이다. tan α = 12/5 > 1이므로 α > 45°이고 90° < 2α < 180°이다.\n2단계: sin 2α = 2 × 12/13 × 5/13 = 120/169이다. (cos 2α = (25 − 144)/169 = −119/169 < 0으로 2α가 둔각임과 일치한다.)\n3단계: 119² + 120² = 14161 + 14400 = 28561 = 169²이므로 빗변은 169이고, 큰 예각 β의 대변은 120이므로 sin β = 120/169이다.\n4단계: sin 2α = sin β이므로 2α = β 또는 2α = 180° − β이다.\n5단계: β는 예각이고 2α는 둔각이므로 2α = β는 불가능하다. 따라서 2α = 180° − β이다.\n6단계: 2α + β = 180°이다.\n검산: α ≈ 67.38°, β ≈ 45.24°이므로 2α + β ≈ 134.76° + 45.24° = 180°이다. 답은 180."
      },
      "en": {
        "prompt": "A right triangle has side lengths 5, 12, 13, and α is its larger acute angle. Another right triangle has legs 119 and 120, and β is its larger acute angle. Find the degree measure of 2α + β.",
        "hint": "Compute sin 2α first. Equal sines imply equal angles only on a certain interval; check whether 2α lies in it.",
        "working": "Step 1: In the 5-12-13 triangle the larger acute angle α is opposite 12, so sin α = 12/13 and cos α = 5/13. Since tan α = 12/5 > 1, α > 45°, hence 90° < 2α < 180°.\nStep 2: sin 2α = 2 × 12/13 × 5/13 = 120/169. (Also cos 2α = (25 − 144)/169 = −119/169 < 0, consistent with 2α being obtuse.)\nStep 3: 119² + 120² = 14161 + 14400 = 28561 = 169², so the hypotenuse is 169. The larger acute angle β is opposite 120, so sin β = 120/169.\nStep 4: Since sin 2α = sin β, either 2α = β or 2α = 180° − β.\nStep 5: β is acute but 2α is obtuse, so 2α = β is impossible. Therefore 2α = 180° − β.\nStep 6: Hence 2α + β = 180°.\nCheck: α ≈ 67.38° and β ≈ 45.24°, so 2α + β ≈ 134.76° + 45.24° = 180°. The answer is 180."
      },
      "zh-Hans": {
        "prompt": "一个直角三角形的边长为 5、12、13，α 是它较大的锐角。另一个直角三角形的两条直角边为 119 和 120，β 是它较大的锐角。求 2α + β 的度数。",
        "hint": "先求 sin 2α。正弦值相等只在某个区间内才能推出角相等，检查 2α 是否在该区间内。",
        "working": "第1步：在 5-12-13 三角形中，较大锐角 α 的对边是 12，所以 sin α = 12/13，cos α = 5/13。因为 tan α = 12/5 > 1，所以 α > 45°，从而 90° < 2α < 180°。\n第2步：sin 2α = 2 × 12/13 × 5/13 = 120/169。（又 cos 2α = (25 − 144)/169 = −119/169 < 0，与 2α 为钝角一致。）\n第3步：119² + 120² = 14161 + 14400 = 28561 = 169²，所以斜边为 169。较大锐角 β 的对边是 120，故 sin β = 120/169。\n第4步：由 sin 2α = sin β，得 2α = β 或 2α = 180° − β。\n第5步：β 是锐角而 2α 是钝角，所以 2α = β 不可能，因此 2α = 180° − β。\n第6步：于是 2α + β = 180°。\n检验：α ≈ 67.38°，β ≈ 45.24°，所以 2α + β ≈ 134.76° + 45.24° = 180°。答案为 180。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "number-base",
      "modular-arithmetic",
      "counting-integers-in-a-range"
    ],
    "answer": "449",
    "version": {
      "ko": {
        "prompt": "숫자 1, 3, 2, 0을 이 순서대로 나열한 것을 b진법 수로 읽습니다. 이 수가 b진법 표기로 올바른 정수 b ≤ 1000 중에서, 그 값이 20의 배수가 되는 b는 모두 몇 개입니까?",
        "hint": "값을 연속한 세 정수의 곱으로 고쳐 쓰고, 4의 배수 조건과 5의 배수 조건을 따로 따져 보세요. 사용된 가장 큰 숫자가 b의 최솟값을 정한다는 점도 잊지 마세요.",
        "working": "1단계: 1320₍b₎ = b³ + 3b² + 2b = b(b + 1)(b + 2)입니다. 숫자 3이 쓰이므로 b ≥ 4일 때만 올바른 표기입니다.\n2단계: 20 = 4 × 5이고 4와 5는 서로소이므로, 곱이 4의 배수이면서 5의 배수일 때 20의 배수입니다.\n3단계: 5의 조건: 연속한 세 정수 b, b+1, b+2 중 하나가 5의 배수일 때이므로 b ≡ 0, 4, 3 (mod 5)입니다.\n4단계: 4의 조건: b ≡ 0 (mod 4)이면 b와 b+2가 모두 짝수이고 b가 4의 배수입니다. b ≡ 2이면 b+2가 4의 배수, b ≡ 3이면 b+1이 4의 배수입니다. b ≡ 1이면 b와 b+2는 홀수이고 b+1 ≡ 2 (mod 4)라 2가 한 번만 들어가 실패합니다. 따라서 b ≡ 0, 2, 3 (mod 4)입니다.\n5단계: 중국인의 나머지 정리에 의해 mod 20에서 가능한 나머지는 3 × 3 = 9개입니다(0, 3, 4, 8, 10, 14, 15, 18, 19). 1부터 1000까지는 20개씩 50묶음이므로 450개입니다.\n6단계: 경계 처리: b = 1, 2, 3은 올바른 표기가 아니므로 제외해야 합니다. 이 중 조건을 만족하는 것은 b = 3 (3·4·5 = 60)뿐입니다(b = 1은 6, b = 2는 24). 따라서 450 − 1 = 449입니다.\n7단계: 검산: b = 4는 4·5·6 = 120으로 20의 배수이고, b = 5는 5·6·7 = 210으로 20의 배수가 아닙니다(5 ≡ 1 mod 4). 위 규칙과 일치합니다. 답은 449입니다."
      },
      "en": {
        "prompt": "The digits 1, 3, 2, 0, written in this order, are read as a numeral in base b. Among the integers b ≤ 1000 for which this is a valid base-b numeral, for how many is its value a multiple of 20?",
        "hint": "Rewrite the value as a product of three consecutive integers and test divisibility by 4 and by 5 separately. Remember that the largest digit used sets the smallest allowed base.",
        "working": "Step 1: 1320 in base b equals b³ + 3b² + 2b = b(b + 1)(b + 2). The digit 3 appears, so the numeral is valid only for b ≥ 4.\nStep 2: Since 20 = 4 × 5 with 4 and 5 coprime, the product must be divisible by both 4 and 5.\nStep 3: Divisibility by 5: one of the consecutive integers b, b+1, b+2 must be a multiple of 5, so b ≡ 0, 4, 3 (mod 5).\nStep 4: Divisibility by 4: if b ≡ 0 (mod 4), b and b+2 are even and b is a multiple of 4. If b ≡ 2, then b+2 is a multiple of 4. If b ≡ 3, then b+1 is a multiple of 4. If b ≡ 1, then b and b+2 are odd and b+1 ≡ 2 (mod 4), so only one factor of 2 appears and it fails. Hence b ≡ 0, 2, 3 (mod 4).\nStep 5: By the Chinese Remainder Theorem there are 3 × 3 = 9 admissible residues mod 20 (0, 3, 4, 8, 10, 14, 15, 18, 19). The integers 1 to 1000 form exactly 50 blocks of 20, giving 450.\nStep 6: Edge case: b = 1, 2, 3 are not valid bases for this numeral and must be removed. Among them only b = 3 was counted (3·4·5 = 60); b = 1 gives 6 and b = 2 gives 24. So the count is 450 − 1 = 449.\nStep 7: Check: b = 4 gives 4·5·6 = 120, a multiple of 20, while b = 5 gives 5·6·7 = 210, not a multiple of 20 (5 ≡ 1 mod 4), matching the rules. The answer is 449."
      },
      "zh-Hans": {
        "prompt": "把数字 1、3、2、0 按此顺序排成一个 b 进制数。在使它成为合法 b 进制数的整数 b ≤ 1000 中,有多少个 b 使该数的值是 20 的倍数?",
        "hint": "把这个值改写成三个连续整数的乘积,再分别检验能否被 4 和 5 整除。别忘了所用的最大数字决定了 b 的最小取值。",
        "working": "第 1 步:b 进制的 1320 等于 b³ + 3b² + 2b = b(b + 1)(b + 2)。其中出现数字 3,所以只有 b ≥ 4 时才是合法的写法。\n第 2 步:20 = 4 × 5,且 4 与 5 互素,所以乘积必须同时被 4 和 5 整除。\n第 3 步:被 5 整除:连续三个整数 b、b+1、b+2 中必须有一个是 5 的倍数,故 b ≡ 0、4、3(mod 5)。\n第 4 步:被 4 整除:若 b ≡ 0(mod 4),则 b 与 b+2 都是偶数且 b 是 4 的倍数;若 b ≡ 2,则 b+2 是 4 的倍数;若 b ≡ 3,则 b+1 是 4 的倍数;若 b ≡ 1,则 b 与 b+2 为奇数,b+1 ≡ 2(mod 4),只含一个因数 2,不满足。因此 b ≡ 0、2、3(mod 4)。\n第 5 步:由中国剩余定理,模 20 共有 3 × 3 = 9 个可行余数(0、3、4、8、10、14、15、18、19)。1 到 1000 恰好是 50 组 20 个整数,共 450 个。\n第 6 步:边界情形:b = 1、2、3 不是合法进制,必须去掉。其中只有 b = 3 被算进去了(3·4·5 = 60);b = 1 得 6,b = 2 得 24。所以个数为 450 − 1 = 449。\n第 7 步:检验:b = 4 时 4·5·6 = 120 是 20 的倍数;b = 5 时 5·6·7 = 210 不是 20 的倍数(5 ≡ 1 mod 4),与上述规则一致。答案是 449。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "geometric-sequence",
      "factor",
      "optimization"
    ],
    "answer": "960",
    "version": {
      "ko": {
        "prompt": "양의 정수 x, 600, y가 이 순서대로 등비수열을 이루고 x < 600 < y < 1000입니다. 가능한 y의 최댓값을 구하시오.",
        "hint": "등비수열에서 가운데 항의 제곱은 양 끝 항의 곱과 같습니다. 그러면 x와 y는 어떤 수의 약수 쌍이 됩니까?",
        "working": "1단계: 등비수열이므로 600/x = y/600, 즉 xy = 600² = 360000 = 2⁶ · 3² · 5⁴입니다.\n2단계: 반대로 360000의 양의 약수 x를 잡고 y = 360000/x로 두면 x, 600, y는 등비수열이 됩니다. 따라서 x는 360000의 약수이고 x < 600이면 충분합니다.\n3단계: y < 1000은 x > 360과 같습니다(x = 360이면 y = 1000이 되어 제외). y를 크게 하려면 360보다 큰 약수 x 중 가장 작은 것을 찾으면 됩니다.\n4단계: 360000의 약수는 2, 3, 5 외의 소인수를 갖지 않습니다. 361부터 374까지를 소인수분해하면 361 = 19², 362 = 2·181, 363 = 3·11², 364 = 4·7·13, 365 = 5·73, 366 = 6·61, 367(소수), 368 = 16·23, 369 = 9·41, 370 = 10·37, 371 = 7·53, 372 = 12·31, 373(소수), 374 = 2·11·17이므로 모두 약수가 아닙니다.\n5단계: 375 = 3 · 5³은 360000의 약수이고(360000 ÷ 375 = 960), 375 < 600이므로 조건을 만족합니다. 따라서 가장 작은 x는 375, 최대 y는 960입니다.\n6단계: 검산: 375 × 960 = 360000 = 600²이고 공비는 600/375 = 8/5 = 960/600으로 같습니다. 답은 960입니다."
      },
      "en": {
        "prompt": "The positive integers x, 600, y form a geometric sequence in this order, with x < 600 < y < 1000. Find the largest possible value of y.",
        "hint": "In a geometric sequence the square of the middle term equals the product of the end terms. What does that say about x and y as divisors?",
        "working": "Step 1: Since the sequence is geometric, 600/x = y/600, so xy = 600² = 360000 = 2⁶ · 3² · 5⁴.\nStep 2: Conversely, any positive divisor x of 360000 with y = 360000/x makes x, 600, y a geometric sequence. So we need x to be a divisor of 360000 with x < 600.\nStep 3: The condition y < 1000 is equivalent to x > 360 (x = 360 would give y = 1000, which is excluded). To make y as large as possible, find the smallest divisor of 360000 greater than 360.\nStep 4: Every divisor of 360000 has no prime factor other than 2, 3, 5. Factor 361 through 374: 361 = 19², 362 = 2·181, 363 = 3·11², 364 = 4·7·13, 365 = 5·73, 366 = 6·61, 367 (prime), 368 = 16·23, 369 = 9·41, 370 = 10·37, 371 = 7·53, 372 = 12·31, 373 (prime), 374 = 2·11·17. None is a divisor.\nStep 5: 375 = 3 · 5³ divides 360000 (360000 ÷ 375 = 960) and 375 < 600, so it is allowed. The smallest x is 375 and the largest y is 960.\nStep 6: Check: 375 × 960 = 360000 = 600², and the ratios 600/375 and 960/600 both equal 8/5. The answer is 960."
      },
      "zh-Hans": {
        "prompt": "正整数 x、600、y 依此顺序构成等比数列,且 x < 600 < y < 1000。求 y 的最大可能值。",
        "hint": "等比数列中,中间项的平方等于两端项的乘积。这说明 x 与 y 是哪个数的一对约数?",
        "working": "第 1 步:因为是等比数列,600/x = y/600,即 xy = 600² = 360000 = 2⁶ · 3² · 5⁴。\n第 2 步:反过来,任取 360000 的正约数 x,令 y = 360000/x,则 x、600、y 成等比数列。所以只需 x 是 360000 的约数且 x < 600。\n第 3 步:y < 1000 等价于 x > 360(x = 360 会得到 y = 1000,被排除)。要使 y 最大,就要找大于 360 的最小约数 x。\n第 4 步:360000 的约数只含素因数 2、3、5。分解 361 到 374:361 = 19²,362 = 2·181,363 = 3·11²,364 = 4·7·13,365 = 5·73,366 = 6·61,367(素数),368 = 16·23,369 = 9·41,370 = 10·37,371 = 7·53,372 = 12·31,373(素数),374 = 2·11·17,都不是约数。\n第 5 步:375 = 3 · 5³ 整除 360000(360000 ÷ 375 = 960),且 375 < 600,符合条件。所以最小的 x 是 375,最大的 y 是 960。\n第 6 步:检验:375 × 960 = 360000 = 600²,公比 600/375 与 960/600 都等于 8/5。答案是 960。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "function",
      "symmetry"
    ],
    "answer": "198",
    "version": {
      "ko": {
        "prompt": "함수 f(x) = x⁴ − 16x³ + 76x² − 96x의 그래프는 어떤 수직선에 대하여 대칭입니다. 점 P = (−1, f(−1))을 그 직선에 대하여 대칭이동한 점을 Q = (p, q)라 할 때, p + q의 값을 구하시오.",
        "hint": "대칭축이 x = h이면 네 근도 h를 중심으로 짝지어집니다. x³의 계수로부터 네 근의 평균을 구하면 h를 알 수 있습니다.",
        "working": "1단계: 그래프가 직선 x = h에 대하여 대칭이면 네 근이 h를 중심으로 짝을 이루므로 근의 평균이 h입니다. 근의 합은 16이므로 h = 16/4 = 4입니다.\n2단계: 확인: x = 4 + t로 놓으면 u = x² − 8x = t² − 16이고, f(x) = u(u + 12) = (t² − 16)(t² − 4)입니다. 이는 t에 대한 짝함수이므로 f(4 + t) = f(4 − t)이고 축은 x = 4가 맞습니다. (상수가 아닌 다항함수는 서로 다른 두 수직 대칭축을 가질 수 없으므로 축은 하나뿐입니다.)\n3단계: f(−1): u = 1 + 8 = 9이므로 f(−1) = 9 · 21 = 189입니다. 따라서 P = (−1, 189)입니다.\n4단계: 수직선에 대한 대칭이동은 높이를 바꾸지 않고 x좌표를 2 · 4 − (−1) = 9로 옮깁니다. 따라서 Q = (9, 189)입니다.\n5단계: 검산: x = 9에서 u = 81 − 72 = 9이므로 f(9) = 9 · 21 = 189이고 Q는 그래프 위에 있습니다.\n6단계: p + q = 9 + 189 = 198입니다."
      },
      "en": {
        "prompt": "The graph of f(x) = x⁴ − 16x³ + 76x² − 96x is symmetric about a vertical line. The point P = (−1, f(−1)) is reflected in that line to the point Q = (p, q). Find p + q.",
        "hint": "If the axis is x = h, the four roots pair up around h. The coefficient of x³ gives the mean of the roots, which tells you h.",
        "working": "Step 1: If the graph is symmetric about x = h, the four roots pair up around h, so their mean is h. The sum of the roots is 16, so h = 16/4 = 4.\nStep 2: Check: put x = 4 + t. Then u = x² − 8x = t² − 16 and f(x) = u(u + 12) = (t² − 16)(t² − 4). This is even in t, so f(4 + t) = f(4 − t) and the axis is x = 4. (A non-constant polynomial cannot have two different vertical axes of symmetry, so this axis is the only one.)\nStep 3: For f(−1): u = 1 + 8 = 9, so f(−1) = 9 · 21 = 189. Thus P = (−1, 189).\nStep 4: Reflection in a vertical line keeps the height and sends the x-coordinate to 2 · 4 − (−1) = 9. So Q = (9, 189).\nStep 5: Check: at x = 9, u = 81 − 72 = 9 and f(9) = 9 · 21 = 189, so Q lies on the graph.\nStep 6: p + q = 9 + 189 = 198."
      },
      "zh-Hans": {
        "prompt": "函数 f(x) = x⁴ − 16x³ + 76x² − 96x 的图像关于某条竖直直线对称。点 P = (−1, f(−1)) 关于这条直线的对称点为 Q = (p, q)。求 p + q 的值。",
        "hint": "若对称轴为 x = h,则四个根也围绕 h 两两配对。由 x³ 的系数可得四个根的平均值,也就是 h。",
        "working": "第 1 步:若图像关于直线 x = h 对称,则四个根围绕 h 配对,所以根的平均值就是 h。根的和为 16,故 h = 16/4 = 4。\n第 2 步:验证:令 x = 4 + t,则 u = x² − 8x = t² − 16,f(x) = u(u + 12) = (t² − 16)(t² − 4)。它是 t 的偶函数,所以 f(4 + t) = f(4 − t),对称轴确为 x = 4。(非常数多项式不可能有两条不同的竖直对称轴,所以轴是唯一的。)\n第 3 步:计算 f(−1):u = 1 + 8 = 9,所以 f(−1) = 9 · 21 = 189。于是 P = (−1, 189)。\n第 4 步:关于竖直直线的反射保持高度不变,并把横坐标变为 2 · 4 − (−1) = 9。所以 Q = (9, 189)。\n第 5 步:检验:x = 9 时 u = 81 − 72 = 9,f(9) = 9 · 21 = 189,Q 确在图像上。\n第 6 步:p + q = 9 + 189 = 198。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "arithmetic-sequence",
      "system-of-equations"
    ],
    "answer": "464",
    "version": {
      "ko": {
        "prompt": "4행 4열 표의 행은 위에서 아래로 1~4행, 열은 왼쪽에서 오른쪽으로 1~4열입니다. 각 행과 각 열의 네 수는 각각 순서대로 등차수열을 이룹니다. 2행 1열의 수는 15, 1행 3열의 수는 21, 3행 4열의 수는 46, 4행 2열의 수는 34입니다. 표에 있는 16개 수의 합을 구하시오.",
        "hint": "각 행이 등차수열이므로 i행의 j열 수를 p(i) + q(i)·j로 쓸 수 있습니다. 열도 등차수열이라는 조건이 p와 q에 어떤 제약을 주는지 생각해 보세요.",
        "working": "1단계: i행 j열의 수를 a(i, j)라 하자. 각 행이 등차수열이므로 a(i, j) = p(i) + q(i)·j입니다. 1열과 2열의 값 p(i) + q(i), p(i) + 2q(i)가 i에 대해 등차수열이므로 두 식의 차 q(i)도 i의 일차식이고, 따라서 p(i)도 일차식입니다. 그러므로 a(i, j) = A + Bi + Cj + Dij로 쓸 수 있습니다(반대로 이 꼴이면 모든 행·열이 등차수열입니다).\n2단계: 주어진 네 값으로 식을 세웁니다. A + 2B + C + 2D = 15, A + B + 3C + 3D = 21, A + 3B + 4C + 12D = 46, A + 4B + 2C + 8D = 34.\n3단계: 첫 식을 나머지 식에서 빼면 −B + 2C + D = 6, B + 3C + 10D = 31, 2B + C + 6D = 19입니다. 첫 식에서 D = 6 + B − 2C이고, 이를 대입하면 11B − 17C = −29, 8B − 11C = −17입니다.\n4단계: 첫 식에 11, 둘째 식에 17을 곱해 C를 소거하면 15B = 30이므로 B = 2, C = 3, D = 2, A = 15 − 4 − 3 − 4 = 4입니다. 네 식 모두 만족하며(예: 4 + 6 + 12 + 24 = 46) 해가 유일합니다.\n5단계: 합 = Σ(A + Bi + Cj + Dij) = 16A + 4B(1+2+3+4) + 4C(1+2+3+4) + D(1+2+3+4)² = 64 + 80 + 120 + 200 = 464입니다.\n6단계: 검산: 표의 중심 (i, j) = (2.5, 2.5)의 값은 4 + 5 + 7.5 + 12.5 = 29이고, 16 × 29 = 464로 일치합니다. 답은 464입니다."
      },
      "en": {
        "prompt": "A 4 by 4 table has rows 1 to 4 from top to bottom and columns 1 to 4 from left to right. The four numbers in each row, and the four in each column, each form an arithmetic sequence in order. The entry in row 2, column 1 is 15; in row 1, column 3 is 21; in row 3, column 4 is 46; and in row 4, column 2 is 34. Find the sum of all 16 entries.",
        "hint": "Since each row is arithmetic, write the entry in row i, column j as p(i) + q(i)·j. What does the column condition force on p and q?",
        "working": "Step 1: Let a(i, j) be the entry in row i, column j. Each row is arithmetic, so a(i, j) = p(i) + q(i)·j. The values in columns 1 and 2, p(i) + q(i) and p(i) + 2q(i), are arithmetic in i, so their difference q(i) is linear in i, and hence p(i) is linear too. Therefore a(i, j) = A + Bi + Cj + Dij. (Conversely, any entries of this form make every row and column arithmetic.)\nStep 2: Use the four given entries: A + 2B + C + 2D = 15, A + B + 3C + 3D = 21, A + 3B + 4C + 12D = 46, A + 4B + 2C + 8D = 34.\nStep 3: Subtracting the first equation from the others gives −B + 2C + D = 6, B + 3C + 10D = 31, 2B + C + 6D = 19. From the first, D = 6 + B − 2C. Substituting gives 11B − 17C = −29 and 8B − 11C = −17.\nStep 4: Multiply the second by 17 and the first by 11 and subtract (eliminating C): 15B = 30, so B = 2, C = 3, D = 2, A = 15 − 4 − 3 − 4 = 4. All four equations hold (for example 4 + 6 + 12 + 24 = 46) and the solution is unique.\nStep 5: Sum = Σ(A + Bi + Cj + Dij) = 16A + 4B(1+2+3+4) + 4C(1+2+3+4) + D(1+2+3+4)² = 64 + 80 + 120 + 200 = 464.\nStep 6: Check: the value at the table's center (i, j) = (2.5, 2.5) is 4 + 5 + 7.5 + 12.5 = 29, and 16 × 29 = 464 agrees. The answer is 464."
      },
      "zh-Hans": {
        "prompt": "一个 4 行 4 列的表,行从上到下为第 1 至 4 行,列从左到右为第 1 至 4 列。每一行的四个数以及每一列的四个数,依次都构成等差数列。第 2 行第 1 列的数是 15,第 1 行第 3 列的数是 21,第 3 行第 4 列的数是 46,第 4 行第 2 列的数是 34。求表中 16 个数的总和。",
        "hint": "因为每行是等差数列,可把第 i 行第 j 列的数写成 p(i) + q(i)·j。列也是等差数列这一条件会对 p 和 q 施加什么限制?",
        "working": "第 1 步:设第 i 行第 j 列的数为 a(i, j)。每行是等差数列,所以 a(i, j) = p(i) + q(i)·j。第 1 列与第 2 列的数 p(i) + q(i)、p(i) + 2q(i) 关于 i 成等差,故它们的差 q(i) 是 i 的一次式,于是 p(i) 也是 i 的一次式。因此 a(i, j) = A + Bi + Cj + Dij。(反过来,这种形式保证每行每列都是等差数列。)\n第 2 步:用四个已知数列方程:A + 2B + C + 2D = 15,A + B + 3C + 3D = 21,A + 3B + 4C + 12D = 46,A + 4B + 2C + 8D = 34。\n第 3 步:用其余三式分别减去第一式,得 −B + 2C + D = 6,B + 3C + 10D = 31,2B + C + 6D = 19。由第一个得 D = 6 + B − 2C,代入后得 11B − 17C = −29 和 8B − 11C = −17。\n第 4 步:第二式乘 17，再减去第一式乘 11,消去 C,得 15B = 30,所以 B = 2,C = 3,D = 2,A = 15 − 4 − 3 − 4 = 4。四个方程都成立(例如 4 + 6 + 12 + 24 = 46),且解唯一。\n第 5 步:总和 = Σ(A + Bi + Cj + Dij) = 16A + 4B(1+2+3+4) + 4C(1+2+3+4) + D(1+2+3+4)² = 64 + 80 + 120 + 200 = 464。\n第 6 步:检验:表中心 (i, j) = (2.5, 2.5) 处的值为 4 + 5 + 7.5 + 12.5 = 29,而 16 × 29 = 464,吻合。答案是 464。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "complex-number",
      "polynomial"
    ],
    "answer": "450",
    "version": {
      "ko": {
        "prompt": "x³ − 4x² + 7x − 10 = 0의 세 근(중근 포함)을 p, q, r라 할 때, (p² − 2p + 10)(q² − 2q + 10)(r² − 2r + 10)의 값을 구하시오.",
        "hint": "p² − 2p + 10 = (p − 1)² + 9는 복소수 범위에서 두 일차식의 곱으로 인수분해됩니다. 그 두 일차식은 다항식에 어떤 두 값을 대입하는 것과 연결됩니까?",
        "working": "1단계: f(x) = x³ − 4x² + 7x − 10 = (x − p)(x − q)(x − r)이고, z = 1 + 3i로 두면 p² − 2p + 10 = (p − 1)² + 9 = (p − z)(p − z̄)입니다.\n2단계: 세 근에 대해 곱하면 ∏(p − z) = (−1)³ f(z) = −f(z), ∏(p − z̄) = −f(z̄)이므로 구하는 값은 f(z) f(z̄)입니다.\n3단계: z² = 1 + 6i − 9 = −8 + 6i, z³ = (−8 + 6i)(1 + 3i) = −26 − 18i입니다.\n4단계: f(z) = (−26 − 18i) − 4(−8 + 6i) + 7(1 + 3i) − 10 = (−26 + 32 + 7 − 10) + (−18 − 24 + 21)i = 3 − 21i입니다.\n5단계: 계수가 실수이므로 f(z̄) = 3 + 21i (켤레복소수)입니다. 따라서 값은 (3 − 21i)(3 + 21i) = 9 + 441 = 450입니다.\n6단계: 어림 검산: 실근은 약 2.77이고 그 인수는 약 12.1입니다. 나머지 켤레복소근 한 쌍의 인수 곱은 약 37이며, 12.1 × 37 ≈ 448로 450과 오차 범위에서 일치합니다. 답은 450입니다."
      },
      "en": {
        "prompt": "Let p, q, r be the roots (counted with multiplicity) of x³ − 4x² + 7x − 10 = 0. Find (p² − 2p + 10)(q² − 2q + 10)(r² − 2r + 10).",
        "hint": "p² − 2p + 10 = (p − 1)² + 9 splits into two linear factors over the complex numbers. Which two input values for the polynomial do those factors correspond to?",
        "working": "Step 1: Let f(x) = x³ − 4x² + 7x − 10 = (x − p)(x − q)(x − r) and z = 1 + 3i. Then p² − 2p + 10 = (p − 1)² + 9 = (p − z)(p − z̄).\nStep 2: Multiplying over the three roots, ∏(p − z) = (−1)³ f(z) = −f(z) and ∏(p − z̄) = −f(z̄), so the requested value is f(z) f(z̄).\nStep 3: z² = 1 + 6i − 9 = −8 + 6i and z³ = (−8 + 6i)(1 + 3i) = −26 − 18i.\nStep 4: f(z) = (−26 − 18i) − 4(−8 + 6i) + 7(1 + 3i) − 10 = (−26 + 32 + 7 − 10) + (−18 − 24 + 21)i = 3 − 21i.\nStep 5: The coefficients are real, so f(z̄) = 3 + 21i (the conjugate). The value is (3 − 21i)(3 + 21i) = 9 + 441 = 450.\nStep 6: Rough check: the real root is about 2.77, giving a factor of about 12.1; the complex-conjugate pair contributes a product of about 37; 12.1 × 37 ≈ 448, consistent with 450 within rounding. The answer is 450."
      },
      "zh-Hans": {
        "prompt": "设 p、q、r 是方程 x³ − 4x² + 7x − 10 = 0 的三个根(重根按重数计)。求 (p² − 2p + 10)(q² − 2q + 10)(r² − 2r + 10) 的值。",
        "hint": "p² − 2p + 10 = (p − 1)² + 9 在复数范围内可分解为两个一次因式。这两个因式对应于把哪两个值代入多项式?",
        "working": "第 1 步:设 f(x) = x³ − 4x² + 7x − 10 = (x − p)(x − q)(x − r),并令 z = 1 + 3i。则 p² − 2p + 10 = (p − 1)² + 9 = (p − z)(p − z̄)。\n第 2 步:对三个根相乘,∏(p − z) = (−1)³ f(z) = −f(z),∏(p − z̄) = −f(z̄),所以所求值为 f(z) f(z̄)。\n第 3 步:z² = 1 + 6i − 9 = −8 + 6i,z³ = (−8 + 6i)(1 + 3i) = −26 − 18i。\n第 4 步:f(z) = (−26 − 18i) − 4(−8 + 6i) + 7(1 + 3i) − 10 = (−26 + 32 + 7 − 10) + (−18 − 24 + 21)i = 3 − 21i。\n第 5 步:系数为实数,所以 f(z̄) = 3 + 21i(共轭)。所求值为 (3 − 21i)(3 + 21i) = 9 + 441 = 450。\n第 6 步:粗略检验:实根约为 2.77,对应因子约 12.1;一对共轭复根的因子之积约为 37;12.1 × 37 ≈ 448,在舍入误差内与 450 一致。答案是 450。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "basic-probability",
      "multiset-permutations"
    ],
    "answer": "389",
    "version": {
      "ko": {
        "prompt": "서로 구별되는 12개의 자리를, 이름이 붙은 세 모둠에 4개씩 나누었다. 빨간 토큰 3개, 흰 토큰 2개, 파란 토큰 1개, 검은 토큰 6개를 각 자리에 하나씩 놓는다. 같은 색의 토큰끼리는 구별하지 않으며, 가능한 모든 배치는 같은 확률로 일어난다. 빨간 토큰 3개가 모두 한 모둠에, 흰 토큰 2개가 모두 다른 한 모둠에, 파란 토큰이 나머지 모둠에 놓일 확률을 기약분수 m/n으로 나타낼 때, m+n을 구하여라.",
        "hint": "전체 배치 수는 빨간색, 흰색, 파란색 토큰의 자리를 차례로 고르면 구할 수 있다. 조건에 맞는 배치는 먼저 세 모둠에 빨간색·흰색·파란색의 역할을 하나씩 배정한 뒤, 각 모둠 안에서 해당 색의 자리를 고른다. 남은 자리는 모두 검은색이다.",
        "working": "1. 빨간 토큰의 자리 3개를 고르고, 남은 자리에서 흰 토큰의 자리 2개와 파란 토큰의 자리 1개를 차례로 고른다. 전체 배치 수는 C(12,3)·C(9,2)·C(7,1)=220·36·7이다. 나머지 자리는 모두 검은 토큰으로 채워진다.\n2. 세 모둠에 빨간색·흰색·파란색의 역할을 배정하는 방법은 3!=6가지이다.\n3. 역할을 고정하면 빨간색 모둠에서는 4자리 중 3자리, 흰색 모둠에서는 4자리 중 2자리, 파란색 모둠에서는 4자리 중 1자리를 고른다. 따라서 조건에 맞는 배치 수는 6·C(4,3)·C(4,2)·C(4,1)=6·4·6·4이다.\n4. 구하는 확률은 (6·4·6·4)/(220·36·7)=4/385이다. 이는 기약분수이므로 m+n=4+385=389이다."
      },
      "en": {
        "prompt": "Twelve distinct seats are divided into three labelled groups of four. Place 3 indistinguishable red tokens, 2 indistinguishable white tokens, 1 blue token, and 6 indistinguishable black tokens in the seats, one token per seat. Every placement is equally likely. Find the probability that all three red tokens occupy one group, both white tokens occupy a different group, and the blue token occupies the remaining group. If this probability is m/n in lowest terms, find m+n.",
        "hint": "Count all placements by choosing the red positions, then the white positions, then the blue position. For favourable placements, first assign the red, white, and blue roles to the three groups, then choose the appropriate positions within each group. All remaining positions are black.",
        "working": "1. Choose the three red positions, then the two white positions from the remaining seats, then the blue position. The total number of placements is C(12,3)·C(9,2)·C(7,1)=220·36·7. All remaining positions are black.\n2. Assign the red, white, and blue roles to the three labelled groups in 3!=6 ways.\n3. For each assignment, choose three of four positions for red, two of four for white, and one of four for blue. The favourable count is therefore 6·C(4,3)·C(4,2)·C(4,1)=6·4·6·4.\n4. The required probability is (6·4·6·4)/(220·36·7)=4/385. This fraction is in lowest terms, so m+n=4+385=389."
      },
      "zh-Hans": {
        "prompt": "12个不同的座位分成三个有编号的组，每组4个座位。将3枚红色棋子、2枚白色棋子、1枚蓝色棋子和6枚黑色棋子放在这些座位上，每个座位放一枚。同色棋子不作区分，所有可能的摆放方式等可能出现。求以下事件的概率：3枚红色棋子全在同一组，2枚白色棋子全在另一组，而蓝色棋子在剩下的一组。若此概率写成最简分数m/n，求m+n。",
        "hint": "计算所有摆法时，依次选择红色、白色和蓝色棋子的位置。计算符合条件的摆法时，先将三个组分别指定为红色组、白色组和蓝色组，再在各组内选择相应棋子的位置。其余位置都放黑色棋子。",
        "working": "1. 先选红色棋子的3个位置，再从剩下的位置中选白色棋子的2个位置，最后选蓝色棋子的1个位置。所有摆法共有C(12,3)·C(9,2)·C(7,1)=220·36·7种，其余位置都放黑色棋子。\n2. 将三个有编号的组分别指定为红色组、白色组和蓝色组，共有3!=6种方法。\n3. 对于每一种指定方式，红色组从4个位置中选3个，白色组从4个位置中选2个，蓝色组从4个位置中选1个。因此，符合条件的摆法共有6·C(4,3)·C(4,2)·C(4,1)=6·4·6·4种。\n4. 所求概率为(6·4·6·4)/(220·36·7)=4/385。这已是最简分数，所以m+n=4+385=389。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "system-of-equations",
      "factoring",
      "casework"
    ],
    "answer": "53",
    "version": {
      "ko": {
        "prompt": "정수 x, y, z 가 다음 세 식을 모두 만족합니다.\nx² + yz = 32,\ny² + zx = 25,\nz² + xy = 10.\nx² + y² + z² 의 값을 구하시오.",
        "hint": "처음 두 식을 빼면 인수분해되어 (x − y)(x + y − z) 꼴이 됩니다. 이 곱이 소수 7 이 되는 정수 짝을 모두 나열하고, 각 경우를 세 번째 식과 첫 번째 식으로 확인하세요.",
        "working": "단계 1: 첫째 식에서 둘째 식을 빼면 x² − y² + yz − zx = (x − y)(x + y) − z(x − y) = (x − y)(x + y − z) = 7 입니다.\n단계 2: 7 은 소수이므로 x − y 는 1, 7, −1, −7 중 하나이고, 그에 따라 x + y − z 는 각각 7, 1, −7, −1 입니다.\n단계 3: (x − y, x + y − z) = (7, 1) 이면 x = y + 7, z = 2y + 6 입니다. 셋째 식에 대입하면 5y² + 31y + 36 = 10, 즉 (y + 1)(5y + 26) = 0 이고 정수해는 y = −1 입니다. 이때 (x, y, z) = (6, −1, 4) 이며 첫째 식은 36 − 4 = 32, 둘째 식은 1 + 24 = 25, 셋째 식은 16 − 6 = 10 으로 모두 성립합니다.\n단계 4: (−7, −1) 이면 x = y − 7, z = 2y − 6 이고, 셋째 식은 5y² − 31y + 36 = 10, 즉 (y − 1)(5y − 26) = 0 이므로 y = 1 입니다. (x, y, z) = (−6, 1, −4) 이고 세 식을 모두 만족합니다. 이는 위 해의 부호를 모두 바꾼 것입니다.\n단계 5: (1, 7) 이면 x = y + 1, z = 2y − 6 이고 셋째 식은 5y² − 23y + 26 = 0 이므로 y = 2 또는 13/5 입니다. 정수해 y = 2 는 (3, 2, −2) 인데 첫째 식에서 9 − 4 = 5 ≠ 32 이므로 탈락합니다. (−1, −7) 이면 x = y − 1, z = 2y + 6 이고 y = −2 또는 −13/5 입니다. y = −2 는 (−3, −2, 2) 인데 역시 첫째 식에서 5 ≠ 32 이므로 탈락합니다.\n단계 6: 정수해는 (6, −1, 4) 와 (−6, 1, −4) 뿐이고, 두 경우 모두 x² + y² + z² = 36 + 1 + 16 = 53 입니다."
      },
      "en": {
        "prompt": "Integers x, y and z satisfy all three equations\nx² + yz = 32,\ny² + zx = 25,\nz² + xy = 10.\nFind x² + y² + z².",
        "hint": "Subtracting the first two equations gives a product of the form (x − y)(x + y − z). List every integer pair whose product is the prime 7, then test each case against the third and first equations.",
        "working": "Step 1: Subtract the second equation from the first: x² − y² + yz − zx = (x − y)(x + y) − z(x − y) = (x − y)(x + y − z) = 7.\nStep 2: Since 7 is prime, x − y is one of 1, 7, −1, −7, and then x + y − z is 7, 1, −7, −1 respectively.\nStep 3: If (x − y, x + y − z) = (7, 1), then x = y + 7 and z = 2y + 6. The third equation becomes 5y² + 31y + 36 = 10, i.e. (y + 1)(5y + 26) = 0, so the integer solution is y = −1. Then (x, y, z) = (6, −1, 4), and the three equations give 36 − 4 = 32, 1 + 24 = 25 and 16 − 6 = 10, all correct.\nStep 4: If (−7, −1), then x = y − 7 and z = 2y − 6. The third equation becomes 5y² − 31y + 36 = 10, i.e. (y − 1)(5y − 26) = 0, so y = 1. Then (x, y, z) = (−6, 1, −4), which satisfies all three equations. It is the sign-reversed copy of the previous solution.\nStep 5: If (1, 7), then x = y + 1 and z = 2y − 6, and the third equation gives 5y² − 23y + 26 = 0, so y = 2 or 13/5. The integer y = 2 gives (3, 2, −2), but the first equation then reads 9 − 4 = 5 ≠ 32, so it is rejected. If (−1, −7), then x = y − 1 and z = 2y + 6, giving y = −2 or −13/5. The integer y = −2 gives (−3, −2, 2), and again the first equation gives 5 ≠ 32, so it is rejected.\nStep 6: The only integer solutions are (6, −1, 4) and (−6, 1, −4). Both give x² + y² + z² = 36 + 1 + 16 = 53."
      },
      "zh-Hans": {
        "prompt": "整数 x、y、z 同时满足\nx² + yz = 32,\ny² + zx = 25,\nz² + xy = 10。\n求 x² + y² + z² 的值。",
        "hint": "把前两个方程相减,可分解为 (x − y)(x + y − z) 的形式。列出乘积为素数 7 的所有整数组合,再把每种情形代入第三个方程和第一个方程检验。",
        "working": "步骤 1:第一式减第二式:x² − y² + yz − zx = (x − y)(x + y) − z(x − y) = (x − y)(x + y − z) = 7。\n步骤 2:7 是素数,所以 x − y 只能取 1、7、−1、−7,对应 x + y − z 分别为 7、1、−7、−1。\n步骤 3:若 (x − y, x + y − z) = (7, 1),则 x = y + 7,z = 2y + 6。代入第三式得 5y² + 31y + 36 = 10,即 (y + 1)(5y + 26) = 0,整数解为 y = −1。此时 (x, y, z) = (6, −1, 4),三式分别为 36 − 4 = 32、1 + 24 = 25、16 − 6 = 10,全部成立。\n步骤 4:若 (−7, −1),则 x = y − 7,z = 2y − 6。第三式化为 5y² − 31y + 36 = 10,即 (y − 1)(5y − 26) = 0,故 y = 1。此时 (x, y, z) = (−6, 1, −4),满足全部三式,它是上一个解各数变号后的结果。\n步骤 5:若 (1, 7),则 x = y + 1,z = 2y − 6,第三式得 5y² − 23y + 26 = 0,y = 2 或 13/5。整数 y = 2 给出 (3, 2, −2),但第一式左边为 9 − 4 = 5 ≠ 32,舍去。若 (−1, −7),则 x = y − 1,z = 2y + 6,得 y = −2 或 −13/5。整数 y = −2 给出 (−3, −2, 2),第一式同样得到 5 ≠ 32,舍去。\n步骤 6:整数解只有 (6, −1, 4) 与 (−6, 1, −4),两者都有 x² + y² + z² = 36 + 1 + 16 = 53。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "transformation",
      "trigonometry"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "가로와 세로의 길이가 각각 1 과 1 + √2 인 직사각형 모양의 카드가 있습니다. 카드 1 을 탁자 위에 놓고, 카드 2 는 카드 1 을 그 중심을 기준으로 반시계 방향으로 35° 회전한 위치에 놓습니다. 카드 3 은 카드 2 를 같은 중심을 기준으로 다시 반시계 방향으로 35° 회전한 위치에, 이와 같은 방식으로 계속 놓습니다. 카드 n 의 꼭짓점 중 하나가 카드 1 의 어떤 꼭짓점과 같은 위치에 오는 가장 작은 n ≥ 2 를 구하시오.",
        "hint": "직사각형의 네 꼭짓점은 대각선의 교점을 중심으로 하는 한 원 위에 있습니다. 짧은 변에 대한 원주각을 tan 로 구한 뒤 중심각을 두 배로 하여, 꼭짓점들의 방향각을 적어 보세요.",
        "working": "단계 1: 직사각형의 대각선은 길이가 같고 서로를 이등분하므로 네 꼭짓점은 중심 O 를 중심으로 하는 원 위에 있고, 모든 회전은 O 를 중심으로 하므로 이 원을 보존합니다.\n단계 2: 한 대각선과 긴 변이 이루는 각을 θ 라 하면 tan θ = 1/(1 + √2) = √2 − 1 입니다. tan 22.5° = (1 − cos 45°)/sin 45° = √2 − 1 이므로 θ = 22.5° 이고, 짧은 변에 대한 중심각은 2θ = 45° 입니다.\n단계 3: 카드 1 의 꼭짓점의 방향각은 22.5°, 157.5°, 202.5°, 337.5° 로 놓을 수 있습니다. 이웃한 꼭짓점의 사이각은 45° 와 135° 가 번갈아 나타납니다.\n단계 4: 이 네 방향각끼리의 차(360° 를 법으로)는 0°, 45°, 135°, 180°, 225°, 315° 입니다. 따라서 카드 k + 1 의 꼭짓점 하나가 카드 1 의 꼭짓점과 겹치는 것은 35k 를 360 으로 나눈 나머지가 이 집합에 속할 때이고, 이는 35k 를 180 으로 나눈 나머지가 0, 45, 135 중 하나라는 것과 같습니다.\n단계 5: k = 1, …, 8 에 대해 35k = 35, 70, 105, 140, 175, 210, 245, 280 이고, 180 으로 나눈 나머지는 35, 70, 105, 140, 175, 30, 65, 100 이어서 어느 것도 0, 45, 135 가 아닙니다. k = 9 이면 35 × 9 = 315 이고 315 mod 180 = 135 이므로 성립합니다.\n단계 6: 검산: 카드 10 은 카드 1 을 315° 회전한 것이므로 방향각 22.5° 의 꼭짓점이 22.5° + 315° = 337.5° 로 가고, 이는 카드 1 의 꼭짓점입니다. 따라서 n = k + 1 = 10 입니다."
      },
      "en": {
        "prompt": "A card is a rectangle with side lengths 1 and 1 + √2. Card 1 lies on a table. Card 2 is card 1 rotated 35° counterclockwise about its centre. Card 3 is card 2 rotated 35° counterclockwise about the same centre, and the pattern continues in this way. Find the smallest n ≥ 2 for which some vertex of card n is at the same location as some vertex of card 1.",
        "hint": "The four vertices lie on a circle centred at the intersection of the diagonals. Use tan to find the angle the diagonal makes with the short side's end, double it to get a central angle, and list the direction angles of the vertices.",
        "working": "Step 1: The diagonals of a rectangle are equal and bisect each other, so all four vertices lie on a circle centred at the centre O. Every rotation is about O, so it preserves this circle.\nStep 2: Let θ be the angle between a diagonal and a long side. Then tan θ = 1/(1 + √2) = √2 − 1. Since tan 22.5° = (1 − cos 45°)/sin 45° = √2 − 1, θ = 22.5°, and the central angle subtending the short side is 2θ = 45°.\nStep 3: The vertices of card 1 can be placed at direction angles 22.5°, 157.5°, 202.5° and 337.5° about O. Consecutive vertices are separated alternately by 45° and 135°.\nStep 4: The differences between these four direction angles (mod 360°) are 0°, 45°, 135°, 180°, 225° and 315°. So a vertex of card k + 1 coincides with a vertex of card 1 exactly when 35k mod 360 lies in this set, which is equivalent to 35k mod 180 being 0, 45 or 135.\nStep 5: For k = 1, …, 8 we get 35k = 35, 70, 105, 140, 175, 210, 245, 280, with remainders mod 180 of 35, 70, 105, 140, 175, 30, 65, 100, none of which is 0, 45 or 135. For k = 9, 35 × 9 = 315 and 315 mod 180 = 135, so it works.\nStep 6: Check: card 10 is card 1 rotated 315°, so the vertex at 22.5° goes to 22.5° + 315° = 337.5°, which is a vertex of card 1. Hence n = k + 1 = 10."
      },
      "zh-Hans": {
        "prompt": "一张卡片是边长分别为 1 和 1 + √2 的长方形。卡片 1 放在桌面上,卡片 2 是把卡片 1 绕其中心逆时针旋转 35° 得到的,卡片 3 是把卡片 2 绕同一中心再逆时针旋转 35° 得到的,依此类推。求最小的 n ≥ 2,使得卡片 n 的某个顶点与卡片 1 的某个顶点位置重合。",
        "hint": "长方形四个顶点都在以对角线交点为圆心的圆上。先用 tan 求出对角线与长边所成的角,再加倍得到短边所对的圆心角,然后写出各顶点的方向角。",
        "working": "步骤 1:长方形的对角线相等且互相平分,所以四个顶点在以中心 O 为圆心的圆上。所有旋转都以 O 为中心,因此这个圆保持不变。\n步骤 2:设对角线与长边所成的角为 θ,则 tan θ = 1/(1 + √2) = √2 − 1。由 tan 22.5° = (1 − cos 45°)/sin 45° = √2 − 1 得 θ = 22.5°,短边所对的圆心角为 2θ = 45°。\n步骤 3:卡片 1 的顶点可设在相对于 O 的方向角 22.5°、157.5°、202.5°、337.5° 处,相邻顶点的夹角交替为 45° 和 135°。\n步骤 4:这四个方向角两两之差(模 360°)构成集合 {0°, 45°, 135°, 180°, 225°, 315°}。因此卡片 k + 1 的某个顶点与卡片 1 的某个顶点重合,当且仅当 35k 模 360 属于该集合,等价于 35k 模 180 的余数为 0、45 或 135。\n步骤 5:k = 1, …, 8 时,35k = 35, 70, 105, 140, 175, 210, 245, 280,模 180 的余数依次为 35, 70, 105, 140, 175, 30, 65, 100,没有一个是 0、45 或 135。k = 9 时 35 × 9 = 315,315 除以 180 余 135,满足条件。\n步骤 6:检验:卡片 10 是卡片 1 旋转 315° 得到的,方向角 22.5° 的顶点转到 22.5° + 315° = 337.5°,正是卡片 1 的一个顶点。所以 n = k + 1 = 10。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "cyclic-quadrilateral",
      "law-of-cosines",
      "ptolemys-theorem"
    ],
    "answer": "174",
    "version": {
      "ko": {
        "prompt": "원에 내접하는 사각형 ABCD 에서 AD = 8, CD = 7, BC = 7 이고 ∠ADC = 120° 입니다. 대각선 BD 의 길이를 기약분수 m/n 으로 나타낼 때, m + n 의 값을 구하시오.",
        "hint": "먼저 ∠ADC 가 120° 인 삼각형 ACD 에서 AC 를 구하세요. 그다음 내접사각형의 마주 보는 각의 합을 이용해 AB 를 구하고, 톨레미의 정리에서 곱해지는 두 쌍의 마주 보는 변을 확인하세요.",
        "working": "단계 1: 삼각형 ACD 에 코사인법칙을 적용하면 AC² = 8² + 7² − 2·8·7·cos 120° = 64 + 49 + 56 = 169 이므로 AC = 13 입니다.\n단계 2: ABCD 가 원에 내접하므로 ∠ABC = 180° − 120° = 60° 입니다.\n단계 3: AB = x 라 하고 삼각형 ABC 에 코사인법칙을 쓰면 169 = x² + 7² − 2·x·7·cos 60° = x² − 7x + 49 입니다. 따라서 x² − 7x − 120 = 0 이고 (x − 15)(x + 8) = 0 이며 길이는 양수이므로 AB = 15 입니다.\n단계 4: 톨레미의 정리에서 AC·BD = AB·CD + BC·DA 입니다. 마주 보는 변의 쌍은 (AB, CD) 와 (BC, DA) 입니다.\n단계 5: 13·BD = 15·7 + 7·8 = 105 + 56 = 161 이므로 BD = 161/13 입니다.\n단계 6: 검산: 내접사각형의 대각선 공식 BD² = (AB·CD + BC·DA)(AB·BC + CD·DA)/(AB·DA + BC·CD) = 161·161/(120 + 49) = 161²/169 이므로 BD = 161/13 으로 일치합니다. 161 = 7 × 23 은 13 과 서로소이므로 m + n = 161 + 13 = 174 입니다."
      },
      "en": {
        "prompt": "Cyclic quadrilateral ABCD has AD = 8, CD = 7, BC = 7 and ∠ADC = 120°. The length of diagonal BD is m/n in lowest terms. Find m + n.",
        "hint": "First find AC from triangle ACD, which has the 120° angle. Then use the opposite-angle property of a cyclic quadrilateral to find AB, and identify the two pairs of opposite sides that Ptolemy's theorem multiplies.",
        "working": "Step 1: Apply the law of cosines in triangle ACD: AC² = 8² + 7² − 2·8·7·cos 120° = 64 + 49 + 56 = 169, so AC = 13.\nStep 2: Since ABCD is cyclic, ∠ABC = 180° − 120° = 60°.\nStep 3: Let AB = x. The law of cosines in triangle ABC gives 169 = x² + 7² − 2·x·7·cos 60° = x² − 7x + 49. Hence x² − 7x − 120 = 0, i.e. (x − 15)(x + 8) = 0. A length is positive, so AB = 15.\nStep 4: Ptolemy's theorem gives AC·BD = AB·CD + BC·DA. The pairs of opposite sides are (AB, CD) and (BC, DA).\nStep 5: 13·BD = 15·7 + 7·8 = 105 + 56 = 161, so BD = 161/13.\nStep 6: Check with the cyclic-quadrilateral diagonal formula BD² = (AB·CD + BC·DA)(AB·BC + CD·DA)/(AB·DA + BC·CD) = 161·161/(120 + 49) = 161²/169, so BD = 161/13, which agrees. Since 161 = 7 × 23 is coprime to 13, m + n = 161 + 13 = 174."
      },
      "zh-Hans": {
        "prompt": "圆内接四边形 ABCD 中,AD = 8,CD = 7,BC = 7,且 ∠ADC = 120°。对角线 BD 的长度化为最简分数 m/n,求 m + n 的值。",
        "hint": "先在含 120° 角的三角形 ACD 中求出 AC。再利用圆内接四边形对角互补求出 AB,并找出托勒密定理中相乘的两组对边。",
        "working": "步骤 1:在三角形 ACD 中用余弦定理:AC² = 8² + 7² − 2·8·7·cos 120° = 64 + 49 + 56 = 169,所以 AC = 13。\n步骤 2:因为 ABCD 内接于圆,所以 ∠ABC = 180° − 120° = 60°。\n步骤 3:设 AB = x,在三角形 ABC 中用余弦定理:169 = x² + 7² − 2·x·7·cos 60° = x² − 7x + 49。于是 x² − 7x − 120 = 0,即 (x − 15)(x + 8) = 0,长度为正,故 AB = 15。\n步骤 4:由托勒密定理,AC·BD = AB·CD + BC·DA,两组对边为 (AB, CD) 与 (BC, DA)。\n步骤 5:13·BD = 15·7 + 7·8 = 105 + 56 = 161,所以 BD = 161/13。\n步骤 6:检验:用圆内接四边形的对角线公式 BD² = (AB·CD + BC·DA)(AB·BC + CD·DA)/(AB·DA + BC·CD) = 161·161/(120 + 49) = 161²/169,得 BD = 161/13,结果一致。161 = 7 × 23 与 13 互质,所以 m + n = 161 + 13 = 174。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "geometric-probability",
      "area-ratio"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC의 변 AB와 AC 위에서 각각 점 P와 Q를 서로 독립적으로 균등하게 선택한다. 삼각형 APQ의 넓이가 삼각형 ABC의 넓이의 절반보다 작을 확률을 p라 하자. k/8<p<(k+1)/8을 만족하는 정수 k를 구하여라.",
        "hint": "x=AP/AB, y=AQ/AC로 놓으면 두 삼각형의 넓이의 비는 xy이다. 단위 정사각형에서 xy≥1/2인 영역의 넓이를 먼저 생각하라. 곡선 y=1/(2x)의 볼록성을 이용하여 이 넓이를 한 삼각형의 넓이와 한 정사각형의 넓이 사이에 끼울 수 있다.",
        "working": "1. x=AP/AB, y=AQ/AC로 놓으면 x와 y는 각각 [0,1]에서 독립적으로 균등하게 분포한다. 두 삼각형은 끼인각 A가 같으므로 넓이의 비는 [APQ]/[ABC]=(AP·AQ)/(AB·AC)=xy이다. 따라서 p는 단위 정사각형에서 xy<1/2인 영역의 넓이이다.\n2. 여사건 xy≥1/2인 영역은 오른쪽 위의 작은 정사각형 1/2≤x≤1, 1/2≤y≤1 안에서 곡선 y=1/(2x) 위쪽에 있다. 이 작은 정사각형의 넓이는 1/4이다.\n3. 곡선은 엄밀히 볼록하므로 두 점 (1/2,1), (1,1/2)를 잇는 선분보다 그 사이에서 엄밀히 아래에 있다. 따라서 여사건 영역은 이 선분 위쪽의 직각삼각형을 포함하며 그보다 넓다. 그 삼각형의 넓이는 (1/2)·(1/2)·(1/2)=1/8이다. 한편 곡선 아래쪽에도 양의 넓이가 남으므로 여사건 영역의 넓이 q는 1/8<q<1/4이다.\n4. p=1−q이므로 3/4<p<7/8, 즉 6/8<p<7/8이다. 따라서 k=6이다. 경계 곡선의 넓이는 0이므로 경계 포함 여부는 확률에 영향을 주지 않는다."
      },
      "en": {
        "prompt": "In triangle ABC, points P and Q are chosen independently and uniformly from sides AB and AC, respectively. Let p be the probability that the area of triangle APQ is less than half the area of triangle ABC. Find the integer k such that k/8<p<(k+1)/8.",
        "hint": "Set x=AP/AB and y=AQ/AC, so the area ratio is xy. First consider the complementary region xy≥1/2 in the unit square. Use the convexity of y=1/(2x) to bound its area between the area of a triangle and the area of a square.",
        "working": "1. Set x=AP/AB and y=AQ/AC. These coordinates are independent and uniform on [0,1]. Since the triangles share included angle A, their area ratio is [APQ]/[ABC]=(AP·AQ)/(AB·AC)=xy. Thus p is the area where xy<1/2 in the unit square.\n2. The complementary region xy≥1/2 lies above y=1/(2x) inside the upper-right square 1/2≤x≤1, 1/2≤y≤1. This smaller square has area 1/4.\n3. The curve is strictly convex, so between its endpoints (1/2,1) and (1,1/2), it lies strictly below their chord. The complementary region therefore contains, and has greater area than, the right triangle above that chord. This triangle has area (1/2)·(1/2)·(1/2)=1/8. A positive-area part of the smaller square also lies below the curve, so the complementary area q satisfies 1/8<q<1/4.\n4. Since p=1−q, we obtain 3/4<p<7/8, or 6/8<p<7/8. Hence k=6. The boundary curves have area zero, so including or excluding them does not affect the probability."
      },
      "zh-Hans": {
        "prompt": "在三角形ABC中，分别在边AB和AC上独立、均匀地随机选取点P和Q。设三角形APQ的面积小于三角形ABC面积的一半的概率为p。求满足k/8<p<(k+1)/8的整数k。",
        "hint": "设x=AP/AB，y=AQ/AC，则两个三角形的面积比为xy。先考虑单位正方形中满足xy≥1/2的补事件区域。利用曲线y=1/(2x)的严格凸性，将该区域的面积夹在一个三角形的面积与一个正方形的面积之间。",
        "working": "1. 设x=AP/AB，y=AQ/AC，则x和y在[0,1]上独立、均匀分布。两个三角形的夹角A相同，因此面积比为[APQ]/[ABC]=(AP·AQ)/(AB·AC)=xy。所以p等于单位正方形内满足xy<1/2的区域面积。\n2. 补事件xy≥1/2对应的区域位于右上角小正方形1/2≤x≤1、1/2≤y≤1内，并在曲线y=1/(2x)的上方。这个小正方形的面积为1/4。\n3. 曲线严格凸，因此在端点(1/2,1)与(1,1/2)之间，曲线严格位于连接两端点的弦的下方。补事件区域包含弦上方的直角三角形，而且面积严格较大。该三角形的面积为(1/2)·(1/2)·(1/2)=1/8。另一方面，小正方形中曲线下方的部分也有正面积，因此补事件区域的面积q满足1/8<q<1/4。\n4. 由p=1−q，得3/4<p<7/8，即6/8<p<7/8。因此k=6。边界曲线的面积为0，所以是否包括边界不会影响概率。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "recursion",
      "sum-of-first-n-squares",
      "bounding-to-limit-cases"
    ],
    "answer": "640",
    "version": {
      "ko": {
        "prompt": "수열 a₁ = 5/2 이고, n ≥ 2 에서 aₙ = aₙ₋₁ + 2 − 1/(2n(n − 1)) 이다. S = a₁² + a₂² + ⋯ + a₄₀² 이라 할 때, S 이하인 최대 정수를 1000으로 나눈 나머지를 구하시오.",
        "hint": "점화식의 마지막 항은 1/(n − 1) − 1/n 꼴로 쪼개집니다. 닫힌 식을 얻어 제곱하면 정수 부분과 아주 작은 부분으로 나뉘는데, 작은 부분이 0과 1 사이 어디에 있는지 위아래로 조이세요.",
        "working": "1단계: 1/(2n(n − 1)) = (1/2)(1/(n − 1) − 1/n) 이므로 k = 2부터 n까지 더하면 합이 소거되어 aₙ = 5/2 + 2(n − 1) − (1/2)(1 − 1/n) = 2n + 1/(2n) 이다. n = 1 에서도 5/2 로 성립한다.\n2단계: 제곱하면 aₙ² = 4n² + 2 + 1/(4n²) 이다.\n3단계: n = 1부터 40까지 더하면 Σ4n² = 4·(40·41·81)/6 = 88560, Σ2 = 80 이므로 정수 부분은 88640 이다. 나머지는 R/4, 여기서 R = 1 + 1/4 + 1/9 + ⋯ + 1/1600 이다.\n4단계: R > 1 이다. 또 k ≥ 2 에서 1/k² < 1/(k(k − 1)) = 1/(k − 1) − 1/k 이므로 R < 1 + (1 − 1/40) < 2 이다. 따라서 R/4 는 1/4 과 1/2 사이이다.\n5단계: 88640.25 < S < 88640.5 이므로 S 이하인 최대 정수는 88640 이고, 1000으로 나눈 나머지는 640 이다.\n검산: 실제 값은 S ≈ 88640.405 로 범위 안에 있다. R/4 > 0 이므로 정수 부분 아래로 내려가지 않고, 1 미만이므로 88641 에도 이르지 않는다."
      },
      "en": {
        "prompt": "Let a₁ = 5/2 and, for n ≥ 2, aₙ = aₙ₋₁ + 2 − 1/(2n(n − 1)). Let S = a₁² + a₂² + ⋯ + a₄₀². Find the remainder when the greatest integer not exceeding S is divided by 1000.",
        "hint": "The last term of the recurrence splits as a difference of the form 1/(n − 1) − 1/n. After finding the closed form and squaring, the sum is an integer plus a small piece. Trap that small piece between two bounds.",
        "working": "Step 1: 1/(2n(n − 1)) = (1/2)(1/(n − 1) − 1/n). Summing the recurrence from k = 2 to n telescopes to aₙ = 5/2 + 2(n − 1) − (1/2)(1 − 1/n) = 2n + 1/(2n). The formula also gives 5/2 at n = 1.\nStep 2: Squaring gives aₙ² = 4n² + 2 + 1/(4n²).\nStep 3: Summing over n = 1 to 40: Σ4n² = 4·(40·41·81)/6 = 88560 and Σ2 = 80, so the integer part is 88640. The rest is R/4, where R = 1 + 1/4 + 1/9 + ⋯ + 1/1600.\nStep 4: R > 1. Also, for k ≥ 2, 1/k² < 1/(k(k − 1)) = 1/(k − 1) − 1/k, so R < 1 + (1 − 1/40) < 2. Hence R/4 lies strictly between 1/4 and 1/2.\nStep 5: Since 88640.25 < S < 88640.5, the greatest integer not exceeding S is 88640. Its remainder on division by 1000 is 640.\nCheck: the true value is S ≈ 88640.405, inside the interval. R/4 > 0 keeps S above 88640, and R/4 < 1 keeps it below 88641."
      },
      "zh-Hans": {
        "prompt": "设 a₁ = 5/2，且当 n ≥ 2 时，aₙ = aₙ₋₁ + 2 − 1/(2n(n − 1))。令 S = a₁² + a₂² + ⋯ + a₄₀²。求不超过 S 的最大整数除以 1000 的余数。",
        "hint": "递推式的最后一项可以拆成 1/(n − 1) − 1/n 的形式。求出通项并平方后，和等于一个整数加上一小部分，请用上下界把这一小部分夹住。",
        "working": "第 1 步：1/(2n(n − 1)) = (1/2)(1/(n − 1) − 1/n)。把递推式从 k = 2 加到 n，各项相消，得 aₙ = 5/2 + 2(n − 1) − (1/2)(1 − 1/n) = 2n + 1/(2n)。n = 1 时该式也给出 5/2。\n第 2 步：平方得 aₙ² = 4n² + 2 + 1/(4n²)。\n第 3 步：对 n = 1 到 40 求和：Σ4n² = 4·(40·41·81)/6 = 88560，Σ2 = 80，所以整数部分是 88640。剩下的部分是 R/4，其中 R = 1 + 1/4 + 1/9 + ⋯ + 1/1600。\n第 4 步：R > 1。又当 k ≥ 2 时，1/k² < 1/(k(k − 1)) = 1/(k − 1) − 1/k，所以 R < 1 + (1 − 1/40) < 2。因此 R/4 严格介于 1/4 与 1/2 之间。\n第 5 步：由 88640.25 < S < 88640.5 知，不超过 S 的最大整数是 88640，除以 1000 的余数为 640。\n检验：S 的实际值约为 88640.405，在该区间内。R/4 > 0 使 S 不会低于 88640，R/4 < 1 使 S 不会达到 88641。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "graph-theory",
      "casework"
    ],
    "answer": "38",
    "version": {
      "ko": {
        "prompt": "가로 6칸, 세로 3칸으로 이루어진 직사각형 격자가 있다. 각 칸은 단위 정사각형이며, 가운데 행의 여섯 칸을 모두 표시하였다. 이 문제에서 고리란 격자 안에서 격자선을 따라 움직이는 닫힌 경로로, 출발점으로 돌아오는 마지막 순간을 제외하고는 어떤 꼭짓점도 두 번 방문하지 않는 것을 말한다. 사용하는 변들의 집합이 같으면 같은 고리로 센다. 표시된 각 칸의 네 변 중 정확히 한 변을 포함하는 고리는 모두 몇 개인가?",
        "hint": "가운데 행을 위아래로 가로지르는 세로 변이 없는 경우부터 세어라. 그런 변이 있으면, 양 끝에서 방향을 바꿀 경우 표시된 칸에 변이 두 개 생기므로 세로 경로가 격자의 맨 위와 맨 아래까지 이어져야 한다. 가능한 왼쪽·오른쪽 세로 경로를 고른 뒤, 아직 변이 정해지지 않은 각 칸에서 윗변과 아랫변 중 하나를 선택하라.",
        "working": "1. 가운데 행을 가로지르는 세로 변이 없다면 고리는 그 행의 위쪽 또는 아래쪽에 놓인다. 표시된 여섯 칸에 각각 한 변을 주려면 위쪽 한 행 전체의 테두리 또는 아래쪽 한 행 전체의 테두리를 따라야 한다. 따라서 이 경우는 2개이다.\n2. 가운데 행을 가로지르는 세로 변이 있으면, 그 변에 인접한 표시된 칸은 이미 필요한 한 변을 얻는다. 세로 변의 위쪽 끝이나 아래쪽 끝에서 가로로 꺾으면 인접한 표시된 칸에 두 번째 변이 생긴다. 따라서 세로 경로는 곧게 이어져 격자의 맨 위와 맨 아래에 닿는다.\n3. 하나의 단순한 고리에서 이러한 세로 경로는 왼쪽과 오른쪽 경계 역할을 한다. 세로 경로 바깥쪽의 표시된 칸은 그 경로 자체와 인접한 한 칸만 변을 얻을 수 있으므로, 왼쪽 경로는 가장 왼쪽의 두 세로 격자선 중 하나, 오른쪽 경로는 가장 오른쪽의 두 세로 격자선 중 하나여야 한다. 네 가지 조합에서 아직 변을 얻지 못한 표시된 칸의 수는 각각 4, 3, 3, 2개이다.\n4. 아직 변이 정해지지 않은 각 칸에서는 윗변과 아랫변 중 하나를 독립적으로 고를 수 있다. 선택을 마치면 위아래 띠 안에서 이 변들과 두 세로 경로를 연결하는 방법은 하나로 정해지며, 하나의 단순한 고리를 이룬다. 따라서 전체 개수는 2+2^4+2·2^3+2^2=38이다."
      },
      "en": {
        "prompt": "A rectangular grid has 6 columns and 3 rows of unit squares. Mark all six squares in the middle row. A loop is a closed path along grid edges that stays inside the grid and visits no vertex more than once, except for returning to its starting vertex at the end. Two loops count as the same if they use the same edges. How many loops contain exactly one of the four sides of each marked square?",
        "hint": "First count loops with no vertical edge crossing the middle row. If such an edge is present, turning at either endpoint would give a marked square a second side, so the vertical path must continue to the top and bottom boundaries. Choose the possible left and right vertical paths, then choose the top or bottom side of each marked square whose side is not yet determined.",
        "working": "1. If no vertical edge crosses the middle row, the loop lies above or below that row. To supply exactly one side to each of the six marked squares, it must trace the boundary of the entire upper row or the entire lower row. This gives 2 loops.\n2. If a vertical edge crosses the middle row, every marked square adjacent to it already has its required side. Turning horizontally at either endpoint would give an adjacent marked square a second side. Thus the vertical path continues straight to both the top and bottom boundaries.\n3. In one simple loop, these full-height paths serve as the left and right boundaries. Outside either path, only the marked square immediately adjacent to the path can receive a side from it. Consequently, the left path must use one of the two leftmost vertical grid lines, and the right path one of the two rightmost. These four choices leave respectively 4, 3, 3, or 2 marked squares without an assigned side.\n4. Each unassigned square independently contributes its top or bottom side. These choices uniquely determine the connecting paths in the upper and lower strips and produce one simple loop. Hence the total is 2+2^4+2·2^3+2^2=38."
      },
      "zh-Hans": {
        "prompt": "一个长方形方格网由6列、3行单位正方形组成。将中间一行的6个方格全部标记。闭合路径沿方格边行进，始终位于方格网内，且除最后回到起点外，不重复经过任何顶点。若两条闭合路径使用的边完全相同，就视为同一条。每个被标记方格的四条边中，恰好有一条属于该闭合路径。这样的闭合路径共有多少条？",
        "hint": "先计算没有竖直边穿过中间一行的情况。如果存在这样的竖直边，那么在它的任一端转向都会使某个被标记方格出现第二条边，所以竖直路径必须一直延伸至方格网的顶部和底部。选定左右两条竖直路径后，再为尚未确定边的方格选择上边或下边。",
        "working": "1. 如果没有竖直边穿过中间一行，闭合路径就位于该行的上方或下方。要使6个被标记方格各提供恰好一条边，路径必须沿最上面一整行或最下面一整行的外边界行进。这一类共有2条。\n2. 如果有一条竖直边穿过中间一行，与它相邻的被标记方格就已经有了所需的一条边。在该竖直边的上端或下端横向转弯，都会使相邻的某个被标记方格出现第二条边。因此，这段竖直路径必须向上、向下直达方格网边界。\n3. 在一条不重复顶点的闭合路径中，这样的全高竖直路径构成左右边界。位于任一竖直路径外侧的被标记方格中，只有紧邻该路径的一个方格能从它取得一条边。因此，左侧路径只能位于最左边的两条竖直格线上，右侧路径只能位于最右边的两条竖直格线上。这四种组合分别留下4、3、3、2个尚未确定边的被标记方格。\n4. 每个尚未确定边的方格都可以独立选择上边或下边。选定后，上下两条带状区域内的连接路径便唯一确定，并形成一条不重复顶点的闭合路径。因此总数为2+2^4+2·2^3+2^2=38。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "trigonometric-identity",
      "factoring"
    ],
    "answer": "371",
    "version": {
      "ko": {
        "prompt": "T₁ = tan²(π/7), T₂ = tan²(2π/7), T₃ = tan²(3π/7) 라 할 때, T₁² + T₂² + T₃² 의 값을 구하시오.",
        "hint": "u = kπ/7 이면 sin 7u = 0 입니다. (cos u + i sin u)⁷ 의 허수부를 전개하고 cos⁷u 로 나눈 뒤, tan u ≠ 0 이므로 tan u 로도 나누어 보세요.",
        "working": "1단계: u = kπ/7 (k = 1, 2, 3) 이라 하면 sin 7u = 0 이고, 0 < u < π/2 이므로 cos u ≠ 0 이다. 드무아브르 정리에 의해 (cos u + i sin u)⁷ 의 허수부는 7cos⁶u sin u − 35cos⁴u sin³u + 21cos²u sin⁵u − sin⁷u = 0 이다.\n2단계: cos⁷u 로 나누고 t = tan u 라 하면 7t − 35t³ + 21t⁵ − t⁷ = 0 이다. t ≠ 0 이므로 t 로 나누고 T = t² 라 하면 T³ − 21T² + 35T − 7 = 0 이다.\n3단계: tan 은 (0, π/2) 에서 증가하고 양수이며 π/7 < 2π/7 < 3π/7 < π/2 이므로 0 < T₁ < T₂ < T₃ 로 서로 다르다. 3차방정식의 서로 다른 근 3개이므로 T₁, T₂, T₃ 가 근의 전부이다.\n4단계: 근과 계수의 관계에서 T₁ + T₂ + T₃ = 21, T₁T₂ + T₂T₃ + T₃T₁ = 35 이다. 따라서 T₁² + T₂² + T₃² = 21² − 2·35 = 441 − 70 = 371 이다.\n검산: tan(π/7) ≈ 0.4816, tan(2π/7) ≈ 1.2540, tan(3π/7) ≈ 4.3813 이므로 T 값은 약 0.2319, 1.5726, 19.196 이고 합이 약 21.00, 제곱의 합이 약 371.0 이다."
      },
      "en": {
        "prompt": "Let T₁ = tan²(π/7), T₂ = tan²(2π/7) and T₃ = tan²(3π/7). Find the value of T₁² + T₂² + T₃².",
        "hint": "If u = kπ/7 then sin 7u = 0. Expand the imaginary part of (cos u + i sin u)⁷, divide by cos⁷u, and divide by tan u as well since tan u ≠ 0.",
        "working": "Step 1: Let u = kπ/7 for k = 1, 2, 3. Then sin 7u = 0, and cos u ≠ 0 because 0 < u < π/2. By De Moivre's theorem the imaginary part of (cos u + i sin u)⁷ is 7cos⁶u sin u − 35cos⁴u sin³u + 21cos²u sin⁵u − sin⁷u = 0.\nStep 2: Divide by cos⁷u and put t = tan u: 7t − 35t³ + 21t⁵ − t⁷ = 0. Since t ≠ 0, divide by t and set T = t² to get T³ − 21T² + 35T − 7 = 0.\nStep 3: The tangent is positive and increasing on (0, π/2), and π/7 < 2π/7 < 3π/7 < π/2, so 0 < T₁ < T₂ < T₃ are distinct. A cubic has at most three roots, so T₁, T₂, T₃ are exactly its roots.\nStep 4: By Vieta's formulas, T₁ + T₂ + T₃ = 21 and T₁T₂ + T₂T₃ + T₃T₁ = 35. Hence T₁² + T₂² + T₃² = 21² − 2·35 = 441 − 70 = 371.\nCheck: tan(π/7) ≈ 0.4816, tan(2π/7) ≈ 1.2540 and tan(3π/7) ≈ 4.3813, so the T values are about 0.2319, 1.5726 and 19.196. They sum to about 21.00 and their squares to about 371.0."
      },
      "zh-Hans": {
        "prompt": "设 T₁ = tan²(π/7)，T₂ = tan²(2π/7)，T₃ = tan²(3π/7)。求 T₁² + T₂² + T₃² 的值。",
        "hint": "若 u = kπ/7，则 sin 7u = 0。展开 (cos u + i sin u)⁷ 的虚部，除以 cos⁷u，再因 tan u ≠ 0 而除以 tan u。",
        "working": "第 1 步：令 u = kπ/7（k = 1, 2, 3），则 sin 7u = 0，且因 0 < u < π/2 而 cos u ≠ 0。由棣莫弗定理，(cos u + i sin u)⁷ 的虚部为 7cos⁶u sin u − 35cos⁴u sin³u + 21cos²u sin⁵u − sin⁷u = 0。\n第 2 步：除以 cos⁷u 并令 t = tan u，得 7t − 35t³ + 21t⁵ − t⁷ = 0。因 t ≠ 0，除以 t 并令 T = t²，得 T³ − 21T² + 35T − 7 = 0。\n第 3 步：正切在 (0, π/2) 上为正且递增，而 π/7 < 2π/7 < 3π/7 < π/2，所以 0 < T₁ < T₂ < T₃ 互不相同。三次方程至多有三个根，故 T₁、T₂、T₃ 恰是它的全部根。\n第 4 步：由韦达定理，T₁ + T₂ + T₃ = 21，T₁T₂ + T₂T₃ + T₃T₁ = 35。所以 T₁² + T₂² + T₃² = 21² − 2·35 = 441 − 70 = 371。\n检验：tan(π/7) ≈ 0.4816，tan(2π/7) ≈ 1.2540，tan(3π/7) ≈ 4.3813，故各 T 值约为 0.2319、1.5726、19.196，和约为 21.00，平方和约为 371.0。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "3d-geometry",
      "herons-formula"
    ],
    "answer": "1575",
    "version": {
      "ko": {
        "prompt": "한 사면체의 네 면이 모두 서로 합동이며, 각 면은 세 변의 길이가 서로 다른 양의 정수 a<b<c인 삼각형이다. 이러한 사면체의 전체 겉넓이의 최솟값을 S라 할 때, S²을 구하여라.",
        "hint": "네 면이 합동인 부등변삼각형이면 마주 보는 모서리의 길이가 같다. 길이가 c인 모서리를 공유하는 두 면을 펼쳐 평행사변형을 만들고, 두 대각선의 길이를 비교하여 a²+b²>c²을 보여라. 정수 조건으로 가장 작은 후보를 찾은 뒤, 다른 후보의 넓이는 가장 큰 각을 이용해 비교하고, 헤론의 공식으로 계산하라.",
        "working": "1. 각 면에 길이 a, b, c가 하나씩 있으므로 사면체에서 마주 보는 모서리의 길이는 같다. 길이가 c인 모서리를 공유하는 두 면을 평면 위에 펼치면 변의 길이가 a, b이고 한 대각선의 길이가 c인 평행사변형이 된다. 다른 대각선의 길이를 D라 하면 D²=2a²+2b²−c²이다. 이 두 면을 접어 부피가 양수인 사면체로 만들면 다른 대각선의 양 끝점 사이 거리가 엄밀히 줄어들어, 마주 보는 모서리의 길이 c가 된다. 따라서 D>c이고, a²+b²>c²이다. 즉 각 면은 예각삼각형이다.\n2. c≥b+1이므로 a²>c²−b²≥2b+1이다. 또한 b≥a+1이므로 a²>2a+3이어야 하며, 이는 양의 정수 a≤3에서는 불가능하다. 따라서 a≥4이다. a=4, b=5이면 c≥6이고 c²<16+25=41이므로 c=6만 가능하다.\n3. 나머지 후보는 모두 a≥4, b≥6이다. 가장 큰 각을 γ라 하면 60°≤γ<90°이므로 한 면의 넓이 K는 K=ab·sinγ/2≥4·6·(√3/2)/2=6√3이다. 한편 변의 길이가 4, 5, 6인 삼각형의 넓이는 헤론의 공식으로 15√7/4이다. (6√3)²=108>1575/16=(15√7/4)²이므로 나머지 후보의 넓이는 모두 더 크다.\n4. 변의 길이가 √(5/2), √(27/2), √(45/2)인 직육면체에서 서로 모서리로 연결되지 않는 네 꼭짓점을 고른다. 이 네 점 사이의 거리는 마주 보는 쌍별로 4, 5, 6이므로 원하는 사면체가 실제로 존재한다. 한 면의 반둘레는 15/2이고, 넓이는 √((15/2)·(7/2)·(5/2)·(3/2))=15√7/4이다. 따라서 최소 겉넓이는 S=4·(15√7/4)=15√7이고 S²=1575이다."
      },
      "en": {
        "prompt": "A tetrahedron has four congruent faces, each a triangle with three distinct positive integer side lengths a<b<c. If S is the minimum possible total surface area of such a tetrahedron, find S².",
        "hint": "Four congruent scalene faces force opposite edges to have equal lengths. Unfold the two faces sharing an edge of length c into a parallelogram, and compare its diagonals to prove a²+b²>c². Use the integer constraints to find the smallest candidate, bound the areas of all other candidates using their largest angle, and apply Heron’s formula.",
        "working": "1. Every face has one edge of each length a, b, and c, so opposite edges of the tetrahedron have equal lengths. Unfold two faces sharing an edge of length c into a parallelogram with side lengths a and b and one diagonal of length c. If the other diagonal has length D, then D²=2a²+2b²−c². Folding the faces into a nondegenerate tetrahedron strictly decreases the distance between the endpoints of this other diagonal until it becomes the opposite edge, of length c. Hence D>c, giving a²+b²>c². Thus each face is acute.\n2. Since c≥b+1, we have a²>c²−b²≥2b+1. Also b≥a+1, so a²>2a+3, which is impossible for positive integers a≤3. Therefore a≥4. If a=4 and b=5, then c≥6 and c²<16+25=41, forcing c=6.\n3. Every other candidate has a≥4 and b≥6. Its largest angle γ satisfies 60°≤γ<90°, so its face area K satisfies K=ab·sinγ/2≥4·6·(√3/2)/2=6√3. Heron’s formula gives area 15√7/4 for a 4–5–6 triangle. Since (6√3)²=108>1575/16=(15√7/4)², every other candidate has larger area.\n4. To realize the 4–5–6 faces, take four alternating vertices of a rectangular box with edge lengths √(5/2), √(27/2), and √(45/2). Their pairwise distances give opposite edge pairs of lengths 4, 5, and 6. The face semiperimeter is 15/2, and Heron’s formula gives √((15/2)·(7/2)·(5/2)·(3/2))=15√7/4. Thus S=4·(15√7/4)=15√7, and S²=1575."
      },
      "zh-Hans": {
        "prompt": "一个四面体的四个面全等，每个面都是三边长度为互不相同的正整数a<b<c的三角形。设这类四面体的最小总表面积为S，求S²。",
        "hint": "四个全等的不等边三角形会使四面体的对棱等长。将共用长度为c的棱的两个面展开成平行四边形，比较两条对角线，证明a²+b²>c²。再利用整数条件找出最小候选，借助最大角估计其余候选的面积，最后使用海伦公式。",
        "working": "1. 每个面各有一条长度为a、b、c的边，因此四面体的对棱等长。将共用长度为c的棱的两个面展开，得到邻边长为a和b、其中一条对角线长为c的平行四边形。设另一条对角线长为D，则D²=2a²+2b²−c²。把两面折成体积为正的四面体时，这条对角线两端点的距离严格缩短，最终成为长度为c的对棱。因此D>c，得到a²+b²>c²，即每个面都是锐角三角形。\n2. 因为c≥b+1，所以a²>c²−b²≥2b+1。又因为b≥a+1，所以a²>2a+3，而正整数a≤3都不满足此式。因此a≥4。当a=4、b=5时，c≥6且c²<16+25=41，所以只能有c=6。\n3. 其余候选都满足a≥4、b≥6。设最大角为γ，则60°≤γ<90°，所以每个面的面积K满足K=ab·sinγ/2≥4·6·(√3/2)/2=6√3。由海伦公式，边长为4、5、6的三角形面积为15√7/4。由于(6√3)²=108>1575/16=(15√7/4)²，其余候选的面积都更大。\n4. 取一个棱长分别为√(5/2)、√(27/2)、√(45/2)的长方体，选取其中两两不由长方体棱直接相连的四个顶点。它们构成的四面体的三组对棱长度分别为4、5、6，因此该候选确实可以实现。每个面的半周长为15/2，由海伦公式，面积为√((15/2)·(7/2)·(5/2)·(3/2))=15√7/4。因此S=4·(15√7/4)=15√7，S²=1575。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "function",
      "casework"
    ],
    "answer": "324",
    "version": {
      "ko": {
        "prompt": "정수 a, b, c, d를 각각 −3부터 3까지의 정수 중에서 고르되, (c,d)≠(0,0)이라 하자. 함수 f(x)=(ax+b)/(cx+d)의 정의역은 cx+d≠0인 모든 실수 x이며, 그 그래프를 G라 한다. G가 직선 y=x에 대하여 대칭이 되도록 하는 순서 있는 네 정수 (a,b,c,d)는 몇 개인가?",
        "hint": "직선 y=x에 대한 반사는 x와 y를 맞바꾼다. c=0이면 직선의 대칭성을 조사하라. c≠0이면 먼저 ad=bc인 상수함수의 경우를 제외한 뒤, 분모를 없앤 방정식과 x, y를 바꾼 방정식을 비교하라. 마지막으로 d=−a인 경우를 세되 bc=−a²인 퇴화 경우를 빼야 한다.",
        "working": "1. c=0이면 d≠0이고 그래프는 직선 y=(a/d)x+b/d이다. y=x에 대하여 대칭인 비수직 직선은 y=x 자체와 기울기가 −1인 직선들이다. y=x는 a=d≠0, b=0으로 6가지이고, 기울기 −1인 경우는 a=−d≠0에 b를 자유롭게 골라 6·7=42가지이다. 합계는 48가지이다.\n2. 이제 c≠0이라 하자. ad=bc이면 그래프는 한 점이 빠진 수평선이므로 반사한 수직선과 같을 수 없다. ad≠bc이면 분모를 없애 얻는 F(x,y)=cxy+dy−ax−b=0은 원래 그래프를 정확히 나타낸다. 실제로 x=−d/c를 대입하면 F=(ad−bc)/c≠0이므로 제외된 x값에서 점이 추가되지 않는다. 또한 F(x,y)−F(y,x)=(a+d)(y−x)이다. 이 그래프는 y=x 밖의 점을 가지므로 대칭이라면 a+d=0이어야 한다. 반대로 d=−a이면 방정식 자체가 x와 y를 바꾸어도 같으므로 대칭이다.\n3. d=−a, c≠0을 만족하는 선택은 a, b가 각각 7가지, c가 6가지이므로 7·7·6=294가지이다. 이 중 ad=bc, 즉 bc=−a²인 경우를 뺀다. a=0이면 b=0이고 c는 6가지이다. |a|=1, 2, 3일 때에는 각각 가능한 (b,c)가 (1,−1), (−1,1); (2,−2), (−2,2); (3,−3), (−3,3)이다. 각 경우 a의 부호가 2가지이므로 제외할 수는 6+4+4+4=18가지이다.\n4. 따라서 c≠0인 경우는 294−18=276가지이며, 전체는 48+276=324가지이다."
      },
      "en": {
        "prompt": "Integers a, b, c, and d are each chosen from −3 through 3, with (c,d)≠(0,0). Let G be the graph of f(x)=(ax+b)/(cx+d), whose domain consists of all real x with cx+d≠0. How many ordered quadruples (a,b,c,d) make G symmetric about the line y=x?",
        "hint": "Reflection in y=x swaps x and y. When c=0, classify the symmetric lines. When c≠0, first exclude the constant-function cases ad=bc, then compare the denominator-cleared equation with its swapped equation. Count the cases d=−a, removing the degenerate cases bc=−a².",
        "working": "1. If c=0, then d≠0 and the graph is the line y=(a/d)x+b/d. The nonvertical lines invariant under reflection in y=x are y=x itself and all lines of slope −1. The first gives a=d≠0 and b=0, for 6 choices. Slope −1 gives a=−d≠0 with any b, for 6·7=42 choices. This case contributes 48.\n2. Now suppose c≠0. If ad=bc, the graph is a horizontal line with one point removed, so it cannot equal its vertical reflection. If ad≠bc, clearing the denominator gives exactly the graph F(x,y)=cxy+dy−ax−b=0: at the excluded value x=−d/c, F=(ad−bc)/c≠0, so no extra point is introduced. Also F(x,y)−F(y,x)=(a+d)(y−x). The graph has points off y=x, so symmetry requires a+d=0. Conversely, if d=−a, the equation is unchanged by swapping x and y, proving symmetry.\n3. With d=−a and c≠0, there are 7·7·6=294 choices for a, b, and c. Remove those with ad=bc, equivalently bc=−a². For a=0, we need b=0, giving 6 choices of c. For |a|=1, 2, and 3, the respective possible pairs (b,c) are (1,−1), (−1,1); (2,−2), (−2,2); and (3,−3), (−3,3). Including the two signs of a gives 4 exclusions for each absolute value, hence 6+4+4+4=18 exclusions.\n4. The case c≠0 contributes 294−18=276. The total is 48+276=324."
      },
      "zh-Hans": {
        "prompt": "整数a、b、c、d分别从−3至3的整数中选取，且(c,d)≠(0,0)。设G为函数f(x)=(ax+b)/(cx+d)的图像，其定义域为所有满足cx+d≠0的实数x。使G关于直线y=x对称的有序四元组(a,b,c,d)共有多少个？",
        "hint": "关于y=x的反射会交换x和y。当c=0时，先判断哪些直线具有这种对称性。当c≠0时，先排除ad=bc的常值情形，再比较去分母后的方程与交换x、y后的方程。最后计算d=−a的情况，并扣除bc=−a²的退化情况。",
        "working": "1. 若c=0，则d≠0，图像为直线y=(a/d)x+b/d。关于y=x对称的非竖直直线只有y=x本身及所有斜率为−1的直线。前者要求a=d≠0、b=0，共6种；后者要求a=−d≠0，而b任取，共6·7=42种。因此这一类共有48种。\n2. 现设c≠0。若ad=bc，图像是一条缺少一个点的水平直线，不可能与其反射所得的竖直图像相同。若ad≠bc，去分母后得到的F(x,y)=cxy+dy−ax−b=0恰好表示原图像：代入被排除的x=−d/c，得到F=(ad−bc)/c≠0，所以没有引入额外的点。此外，F(x,y)−F(y,x)=(a+d)(y−x)。图像上存在不在y=x上的点，因此对称性要求a+d=0。反过来，若d=−a，交换x和y后方程不变，所以图像确实对称。\n3. 在d=−a、c≠0的条件下，a、b各有7种选择，c有6种，共7·7·6=294种。扣除ad=bc，即bc=−a²的情况。当a=0时，必须b=0，c有6种选择。当|a|=1、2、3时，相应的(b,c)分别只能是(1,−1)、(−1,1)；(2,−2)、(−2,2)；以及(3,−3)、(−3,3)。计入a的正负两种取值，每个绝对值各需扣除4种，因此共扣除6+4+4+4=18种。\n4. c≠0的情况共有294−18=276种。总数为48+276=324。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2024 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
