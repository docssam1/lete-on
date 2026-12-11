// GFIELD-authored item-specific analogous practice linked to 2022 AIME II questions.
// Three locale versions preserve the official solution method unless a better rigorous route is justified.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "197",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 1 ≤ a < b ≤ 150 인 정수 a, b 에 대하여 a/b < 7/19 를 만족하는 분수 a/b 가운데 값이 가장 큰 것을 구하고, 그 분수를 기약분수 A/B 로 나타낼 때 A + B 의 값을 구하시오.",
        "hint": "7/19 와의 차는 (7b − 19a)/(19b) 입니다. 분자 7b − 19a 는 양의 정수이므로 먼저 이 값이 1 이 될 수 있는지 살펴보세요.",
        "working": "1단계: 7/19 − a/b = k/(19b) 이고 k = 7b − 19a 는 양의 정수입니다. 차가 가장 작은 분수가 가장 큰 분수입니다.\n2단계: k = 1 이 가능한 조건은 7b ≡ 1 (mod 19) 입니다. 7 × 11 = 77 = 4 × 19 + 1 이므로 b ≡ 11 (mod 19) 이고, b ≤ 150 인 b 는 11, 30, 49, 68, 87, 106, 125, 144 입니다.\n3단계: k = 1 이면 차는 1/(19b) 이므로 b 가 클수록 작습니다. 가장 큰 b = 144 에서 19a = 7 × 144 − 1 = 1007 이므로 a = 53 이고 차는 1/2736 입니다.\n4단계: k ≥ 2 이면 차는 2/(19b) 이상이고 b ≤ 150 이므로 2/2850 = 1/1425 이상입니다. 이는 1/2736 보다 크므로 k = 1, b = 144 가 최적입니다.\n5단계: 53 은 소수이고 144 의 약수가 아니므로 53/144 는 기약분수입니다. 따라서 A + B = 53 + 144 = 197 입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Among all fractions a/b with integers 1 ≤ a < b ≤ 150 and a/b < 7/19, find the one with the greatest value. Writing it in lowest terms as A/B, find A + B.",
        "hint": "The gap to 7/19 equals (7b − 19a)/(19b). The numerator 7b − 19a is a positive integer, so first check whether it can equal 1.",
        "working": "Step 1: 7/19 − a/b = k/(19b) where k = 7b − 19a is a positive integer. The fraction with the smallest gap is the largest fraction.\nStep 2: k = 1 requires 7b ≡ 1 (mod 19). Since 7 × 11 = 77 = 4 × 19 + 1, we need b ≡ 11 (mod 19), so b ≤ 150 gives b = 11, 30, 49, 68, 87, 106, 125, 144.\nStep 3: With k = 1 the gap is 1/(19b), which shrinks as b grows. For the largest b = 144, 19a = 7 × 144 − 1 = 1007, so a = 53 and the gap is 1/2736.\nStep 4: If k ≥ 2, the gap is at least 2/(19b) ≥ 2/2850 = 1/1425, which is larger than 1/2736. So k = 1, b = 144 is optimal.\nStep 5: 53 is prime and does not divide 144, so 53/144 is in lowest terms. Hence A + B = 53 + 144 = 197."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在所有满足整数 1 ≤ a < b ≤ 150 且 a/b < 7/19 的分数 a/b 中,求值最大的那个分数。把它写成最简分数 A/B,求 A + B 的值。",
        "hint": "它与 7/19 的差为 (7b − 19a)/(19b)。分子 7b − 19a 是正整数,先看它能否等于 1。",
        "working": "第1步:7/19 − a/b = k/(19b),其中 k = 7b − 19a 是正整数。差最小的分数就是最大的分数。\n第2步:k = 1 要求 7b ≡ 1 (mod 19)。因为 7 × 11 = 77 = 4 × 19 + 1,所以 b ≡ 11 (mod 19),在 b ≤ 150 内 b 取 11、30、49、68、87、106、125、144。\n第3步:k = 1 时差为 1/(19b),b 越大差越小。取最大的 b = 144,则 19a = 7 × 144 − 1 = 1007,a = 53,差为 1/2736。\n第4步:若 k ≥ 2,差至少为 2/(19b) ≥ 2/2850 = 1/1425,比 1/2736 大,所以最优解是 k = 1、b = 144。\n第5步:53 是质数且不整除 144,故 53/144 已是最简分数。所以 A + B = 53 + 144 = 197。"
      }
    },
    "tags": [
      "fraction",
      "divisibility",
      "optimization"
    ]
  },
  {
    "number": 2,
    "answer": "137",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 네 명의 학생 A, B, C, D 가 같은 문제를 서로 독립적으로 풉니다. 각자 문제를 맞힐 확률은 A 가 2/3, B 가 1/2, C 가 2/5, D 가 1/4 입니다. 적어도 두 명이 문제를 맞혔다는 것을 알 때, A 가 문제를 맞혔을 조건부확률을 서로소인 양의 정수 m, n 에 대하여 m/n 으로 나타낼 때 m + n 의 값을 구하시오.",
        "hint": "학생마다 odds p/(1 − p) 를 생각하면, 맞힌 학생들의 집합마다 확률은 (공통 상수) × (그 집합의 odds 의 곱) 이 됩니다. 공통 상수는 약분으로 사라집니다.",
        "working": "1단계: 학생별 odds p/(1 − p) 는 A 가 2, B 가 1, C 가 2/3, D 가 1/3 입니다. 맞힌 학생의 집합 S 의 확률은 (네 명이 모두 틀릴 확률) × (S 의 odds 의 곱) 이므로 공통 상수는 비율 계산에서 약분됩니다.\n2단계: 정확히 두 명이 맞힌 경우의 odds 곱의 합은 2 + 4/3 + 2/3 + 2/3 + 1/3 + 2/9 = 47/9 입니다.\n3단계: 정확히 세 명이 맞힌 경우는 4/3 + 2/3 + 4/9 + 2/9 = 24/9, 네 명 모두 맞힌 경우는 4/9 입니다. 따라서 적어도 두 명이 맞힌 경우의 합은 (47 + 24 + 4)/9 = 75/9 입니다.\n4단계: A 가 맞히고 적어도 두 명이 맞힌 경우는 A 의 odds 2 에 나머지 B, C, D 중 한 명 이상이 맞힌 경우의 합을 곱한 것입니다. 나머지의 odds 는 1, 2/3, 1/3 이므로 한 명은 2, 두 명은 2/3 + 1/3 + 2/9 = 11/9, 세 명은 2/9 이고 합은 31/9 입니다. 곱하면 62/9 입니다.\n5단계: 조건부확률은 62/9 를 75/9 로 나눈 값 62/75 이고 62 와 75 는 서로소입니다. 따라서 m + n = 62 + 75 = 137 입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Four students A, B, C, D independently attempt the same problem. The probabilities that they solve it are 2/3 for A, 1/2 for B, 2/5 for C, and 1/4 for D. Given that at least two of them solve it, the conditional probability that A solves it equals m/n for relatively prime positive integers m and n. Find m + n.",
        "hint": "Give each student the odds p/(1 − p). The probability of any set of solvers is a common constant times the product of the odds in that set, and the constant cancels in the ratio.",
        "working": "Step 1: The odds p/(1 − p) are 2 for A, 1 for B, 2/3 for C, 1/3 for D. The probability that exactly the set S solves is (probability all four fail) × (product of odds in S), so the common constant cancels in the ratio.\nStep 2: Sum of odds products over sets of exactly two solvers: 2 + 4/3 + 2/3 + 2/3 + 1/3 + 2/9 = 47/9.\nStep 3: Exactly three solvers: 4/3 + 2/3 + 4/9 + 2/9 = 24/9. All four: 4/9. So the total for at least two solvers is (47 + 24 + 4)/9 = 75/9.\nStep 4: For A solving with at least two solvers overall, multiply A's odds 2 by the sum over nonempty sets of solvers among B, C, D. Their odds are 1, 2/3, 1/3: singles give 2, pairs give 2/3 + 1/3 + 2/9 = 11/9, the triple gives 2/9, total 31/9. Times 2 gives 62/9.\nStep 5: The conditional probability is 62/9 divided by 75/9, which is 62/75, and gcd(62, 75) = 1. Hence m + n = 62 + 75 = 137."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：四名学生 A、B、C、D 独立地做同一道题,他们做对的概率分别为:A 是 2/3,B 是 1/2,C 是 2/5,D 是 1/4。已知至少有两人做对,则 A 做对的条件概率等于 m/n,其中 m、n 为互质的正整数。求 m + n。",
        "hint": "给每名学生赋予赔率 p/(1 − p)。任一做对集合的概率等于公共常数乘以该集合中赔率之积,公共常数在作比时约去。",
        "working": "第1步:各人的赔率 p/(1 − p) 为 A:2,B:1,C:2/3,D:1/3。恰好集合 S 的人做对的概率为(四人全错的概率)×(S 中赔率之积),所以公共常数在比值中约去。\n第2步:恰好两人做对时,赔率积之和为 2 + 4/3 + 2/3 + 2/3 + 1/3 + 2/9 = 47/9。\n第3步:恰好三人做对:4/3 + 2/3 + 4/9 + 2/9 = 24/9;四人全对:4/9。所以至少两人做对的总和为 (47 + 24 + 4)/9 = 75/9。\n第4步:A 做对且至少两人做对时,用 A 的赔率 2 乘以 B、C、D 中至少一人做对的各情形之和。B、C、D 的赔率为 1、2/3、1/3:一人做对之和为 2,两人做对之和为 2/3 + 1/3 + 2/9 = 11/9,三人做对为 2/9,总和 31/9,乘以 2 得 62/9。\n第5步:条件概率为 62/9 除以 75/9,即 62/75,且 gcd(62, 75) = 1。故 m + n = 62 + 75 = 137。"
      }
    },
    "tags": [
      "conditional-probability",
      "independent-events",
      "casework"
    ]
  },
  {
    "number": 3,
    "answer": "378",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 밑면이 한 변의 길이가 12 인 정사각형인 정사각뿔이 있습니다. 반지름이 3 인 구가 밑면과 네 옆면에 모두 접합니다. 밑면에 평행하고 이 구의 가장 높은 점에서 구에 접하는 평면으로 정사각뿔을 자를 때, 밑면과 이 평면 사이에 있는 입체(뿔대)의 부피를 구하시오.",
        "hint": "꼭짓점과 마주 보는 두 밑변의 중점을 지나는 단면은 이등변삼각형이고, 구의 중심이 있는 이 평면에서 구의 단면은 삼각형의 내접원입니다.",
        "working": "1단계: 위 단면은 밑변 12, 높이 h, 두 변의 길이 s = √(36 + h²) 인 이등변삼각형이고, 옆면은 이 단면에 수직이므로 구의 단면인 반지름 3 의 원이 이 삼각형의 내접원입니다.\n2단계: 내접원의 반지름 = (넓이)/(반둘레) 이므로 6h/(6 + s) = 3, 즉 6 + s = 2h 입니다. 제곱하면 36 + h² = 4h² − 24h + 36 이므로 3h² = 24h, h = 8 이고 s = 10 입니다.\n3단계: 정사각뿔의 부피는 1/3 × 144 × 8 = 384 입니다.\n4단계: 구의 중심 높이는 3 이므로 가장 높은 점의 높이는 6 이고, 이 높이에서 자른 위쪽 작은 뿔의 높이는 8 − 6 = 2, 닮음비는 2/8 = 1/4 이므로 밑면의 한 변은 3 입니다. 작은 뿔의 부피는 1/3 × 9 × 2 = 6 입니다.\n5단계: 뿔대의 부피는 384 − 6 = 378 입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: A regular square pyramid has a square base with side length 12. A sphere of radius 3 is tangent to the base and to all four lateral faces. The pyramid is cut by the plane parallel to the base that touches the sphere at its highest point. Find the volume of the solid between the base and this plane (the frustum).",
        "hint": "The cross-section through the apex and the midpoints of two opposite base edges is an isosceles triangle, and in this plane the sphere appears as the triangle's inscribed circle.",
        "working": "Step 1: That cross-section is an isosceles triangle with base 12, height h, and equal sides s = √(36 + h²). The lateral faces through the base edges are perpendicular to this plane, so the sphere's great circle of radius 3 is the incircle of the triangle.\nStep 2: Inradius = (area)/(semiperimeter), so 6h/(6 + s) = 3, i.e. 6 + s = 2h. Squaring gives 36 + h² = 4h² − 24h + 36, so 3h² = 24h, h = 8 and s = 10.\nStep 3: The pyramid's volume is 1/3 × 144 × 8 = 384.\nStep 4: The sphere's center is at height 3, so its highest point is at height 6. The small pyramid above this height has height 8 − 6 = 2, similarity ratio 2/8 = 1/4, base side 3, and volume 1/3 × 9 × 2 = 6.\nStep 5: The frustum's volume is 384 − 6 = 378."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一个正四棱锥的底面是边长为 12 的正方形。一个半径为 3 的球与底面及四个侧面都相切。用平行于底面、且在球的最高点与球相切的平面截这个棱锥,求底面与该平面之间的立体(棱台)的体积。",
        "hint": "过顶点和底面两条对边中点的截面是等腰三角形,在这个平面里球的截面就是该三角形的内切圆。",
        "working": "第1步:该截面是底边为 12、高为 h、两腰为 s = √(36 + h²) 的等腰三角形。含底边的侧面与此截面垂直,所以球的大圆(半径 3)就是这个三角形的内切圆。\n第2步:内切圆半径 = (面积)/(半周长),所以 6h/(6 + s) = 3,即 6 + s = 2h。平方得 36 + h² = 4h² − 24h + 36,故 3h² = 24h,h = 8,s = 10。\n第3步:棱锥体积为 1/3 × 144 × 8 = 384。\n第4步:球心高度为 3,最高点高度为 6。该高度以上的小棱锥高为 8 − 6 = 2,相似比 2/8 = 1/4,底边为 3,体积为 1/3 × 9 × 2 = 6。\n第5步:棱台体积为 384 − 6 = 378。"
      }
    },
    "tags": [
      "pyramid",
      "sphere",
      "volume"
    ]
  },
  {
    "number": 4,
    "answer": "70",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 1 이 아닌 양의 실수 x, y, z 가 log_x(yz) = 9/2, log_y(zx) = 8/3, log_z(xy) = 5/6 과 x² × y³ × z = 2^190 을 모두 만족합니다. log_2(z²/(xy)) 의 값을 구하시오.",
        "hint": "u = log_2 x, v = log_2 y, w = log_2 z 로 두고 각 식을 u, v, w 의 일차식으로 바꾸세요. 세 식에 S = u + v + w 를 넣으면 u, v, w 가 모두 S 의 배수로 표현됩니다.",
        "working": "1단계: u = log_2 x, v = log_2 y, w = log_2 z, S = u + v + w 로 둡니다. 첫 식은 (v + w)/u = 9/2 이므로 (S − u)/u = 9/2, 즉 S/u = 11/2 이고 u = 2S/11 입니다.\n2단계: 같은 방법으로 (w + u)/v = 8/3 에서 S/v = 11/3, v = 3S/11 이고, (u + v)/w = 5/6 에서 S/w = 11/6, w = 6S/11 입니다. (세 값의 합이 S 이므로 모순이 없고 S 는 이 식들만으로는 정해지지 않습니다.)\n3단계: x² × y³ × z = 2^190 의 로그는 2u + 3v + w = 190 이고, (4 + 9 + 6) × S/11 = 19S/11 = 190 이므로 S = 110 입니다.\n4단계: u = 20, v = 30, w = 60 이고 모두 양수이므로 x, y, z 는 1 보다 큰 값으로 존재합니다. 세 식을 검산하면 90/20 = 9/2, 80/30 = 8/3, 50/60 = 5/6 입니다.\n5단계: log_2(z²/(xy)) = 2w − u − v = 120 − 20 − 30 = 70 입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Positive real numbers x, y, z, none equal to 1, satisfy log_x(yz) = 9/2, log_y(zx) = 8/3, log_z(xy) = 5/6, and x² × y³ × z = 2^190. Find the value of log_2(z²/(xy)).",
        "hint": "Let u = log_2 x, v = log_2 y, w = log_2 z. Each equation becomes linear in u, v, w; using S = u + v + w expresses all three as multiples of S.",
        "working": "Step 1: Let u = log_2 x, v = log_2 y, w = log_2 z and S = u + v + w. The first equation says (v + w)/u = 9/2, i.e. (S − u)/u = 9/2, so S/u = 11/2 and u = 2S/11.\nStep 2: Similarly (w + u)/v = 8/3 gives S/v = 11/3, v = 3S/11, and (u + v)/w = 5/6 gives S/w = 11/6, w = 6S/11. These sum to S, so they are consistent but do not fix S.\nStep 3: Taking log base 2 of x² × y³ × z = 2^190 gives 2u + 3v + w = 190, i.e. (4 + 9 + 6) × S/11 = 19S/11 = 190, so S = 110.\nStep 4: Then u = 20, v = 30, w = 60, all positive, so x, y, z exist and exceed 1. Check: 90/20 = 9/2, 80/30 = 8/3, 50/60 = 5/6.\nStep 5: log_2(z²/(xy)) = 2w − u − v = 120 − 20 − 30 = 70."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：不等于 1 的正实数 x、y、z 满足 log_x(yz) = 9/2,log_y(zx) = 8/3,log_z(xy) = 5/6,且 x² × y³ × z = 2^190。求 log_2(z²/(xy)) 的值。",
        "hint": "设 u = log_2 x,v = log_2 y,w = log_2 z。每个方程都化为 u、v、w 的一次式;引入 S = u + v + w 后,三者都能表示成 S 的倍数。",
        "working": "第1步:设 u = log_2 x,v = log_2 y,w = log_2 z,S = u + v + w。第一个方程为 (v + w)/u = 9/2,即 (S − u)/u = 9/2,所以 S/u = 11/2,u = 2S/11。\n第2步:同理 (w + u)/v = 8/3 得 S/v = 11/3,v = 3S/11;(u + v)/w = 5/6 得 S/w = 11/6,w = 6S/11。三者之和恰为 S,相容,但仅由这三个方程不能确定 S。\n第3步:对 x² × y³ × z = 2^190 取以 2 为底的对数得 2u + 3v + w = 190,即 (4 + 9 + 6) × S/11 = 19S/11 = 190,所以 S = 110。\n第4步:于是 u = 20,v = 30,w = 60,均为正数,故 x、y、z 存在且都大于 1。验算:90/20 = 9/2,80/30 = 8/3,50/60 = 5/6。\n第5步:log_2(z²/(xy)) = 2w − u − v = 120 − 20 − 30 = 70。"
      }
    },
    "tags": [
      "logarithm",
      "algebraic-manipulation"
    ]
  },
  {
    "number": 5,
    "answer": "158",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: p² − q² = 480 을 만족하는 소수의 순서쌍 (p, q) 를 모두 찾았을 때, 각 순서쌍에 대한 p + q 의 값을 모두 더한 합을 구하시오.",
        "hint": "p² − q² = (p − q)(p + q) 이고 두 인수의 홀짝이 같아야 합니다. 480 이 짝수이므로 두 인수가 모두 짝수인 경우만 가능합니다.",
        "working": "1단계: (p − q)(p + q) = 480 입니다. 두 인수의 합 2p 는 짝수이므로 두 인수는 홀짝이 같고, 곱이 짝수이므로 둘 다 짝수입니다. p − q = 2d, p + q = 2e 로 두면 d × e = 120, d < e 이고 p = d + e, q = e − d 입니다.\n2단계: (d, e) 는 (1, 120), (2, 60), (3, 40), (4, 30), (5, 24), (6, 20), (8, 15), (10, 12) 의 8가지이고 (p, q) 는 차례로 (121, 119), (62, 58), (43, 37), (34, 26), (29, 19), (26, 14), (23, 7), (22, 2) 입니다.\n3단계: 짝수인 소수는 2 뿐인데 (22, 2) 는 p = 22 가 합성수라 탈락하고, (62, 58), (34, 26), (26, 14) 도 짝수여서 탈락합니다. 121 = 11² 이므로 (121, 119) 도 탈락합니다.\n4단계: 남는 것은 (43, 37), (29, 19), (23, 7) 이고 모두 두 수가 소수입니다. 검산하면 1849 − 1369 = 480, 841 − 361 = 480, 529 − 49 = 480 입니다.\n5단계: p + q 는 각각 80, 48, 30 이므로 합은 158 입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find all ordered pairs (p, q) of prime numbers satisfying p² − q² = 480. Find the sum of p + q taken over all such pairs.",
        "hint": "Write p² − q² = (p − q)(p + q). The two factors have the same parity, and since 480 is even, both factors must be even.",
        "working": "Step 1: (p − q)(p + q) = 480. The two factors add to 2p, which is even, so they have the same parity; their product is even, so both are even. Write p − q = 2d and p + q = 2e. Then d × e = 120, d < e, p = d + e, q = e − d.\nStep 2: The pairs (d, e) are (1, 120), (2, 60), (3, 40), (4, 30), (5, 24), (6, 20), (8, 15), (10, 12), giving (p, q) = (121, 119), (62, 58), (43, 37), (34, 26), (29, 19), (26, 14), (23, 7), (22, 2).\nStep 3: An even prime must equal 2, so (62, 58), (34, 26), (26, 14), (22, 2) fail because p is even and larger than 2. Also 121 = 11² so (121, 119) fails.\nStep 4: The remaining pairs are (43, 37), (29, 19), (23, 7), all of prime numbers. Check: 1849 − 1369 = 480, 841 − 361 = 480, 529 − 49 = 480.\nStep 5: The sums p + q are 80, 48, 30, which total 158."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：找出所有满足 p² − q² = 480 的质数有序对 (p, q)。求所有这样的数对中 p + q 的总和。",
        "hint": "p² − q² = (p − q)(p + q),两个因数奇偶性相同。因为 480 是偶数,所以两个因数都必须是偶数。",
        "working": "第1步:(p − q)(p + q) = 480。两因数之和 2p 为偶数,故奇偶性相同;乘积为偶数,故都是偶数。设 p − q = 2d,p + q = 2e,则 d × e = 120,d < e,p = d + e,q = e − d。\n第2步:(d, e) 共 8 组:(1, 120)、(2, 60)、(3, 40)、(4, 30)、(5, 24)、(6, 20)、(8, 15)、(10, 12),对应 (p, q) = (121, 119)、(62, 58)、(43, 37)、(34, 26)、(29, 19)、(26, 14)、(23, 7)、(22, 2)。\n第3步:偶质数只有 2,所以 (62, 58)、(34, 26)、(26, 14)、(22, 2) 因 p 为大于 2 的偶数而被排除;又 121 = 11²,(121, 119) 也被排除。\n第4步:剩下 (43, 37)、(29, 19)、(23, 7),每组两数都是质数。验算:1849 − 1369 = 480,841 − 361 = 480,529 − 49 = 480。\n第5步:p + q 分别为 80、48、30,总和为 158。"
      }
    },
    "tags": [
      "prime",
      "parity",
      "casework"
    ]
  },
  {
    "number": 6,
    "answer": "663",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각수 1, 3, 6, 10, 15, 21, 28, 36, 45, 55에 대하여 실수 x의 함수 f(x)를 f(x) = |x−1| + |x−3| + |x−6| + |x−10| + |x−15| + |x−21| + |x−28| + |x−36| + |x−45| + |x−55| 로 정의한다. m이 f(x)의 최솟값일 때, 부등식 f(x) ≤ m + 50을 만족하는 모든 정수 x의 합을 구하시오.",
        "hint": "f는 기울기가 (x보다 작거나 같은 점의 개수) − (x보다 큰 점의 개수)인 구간별 일차함수이고 볼록합니다. 열 개 점의 한가운데에서 최솟값이 생기며, 거기서 양쪽으로 기울기를 따라가며 f의 값이 200이 되는 곳을 찾으세요.",
        "working": "1) 점이 10개이므로 5번째 점 15와 6번째 점 21 사이에서 기울기가 5−5=0입니다. 따라서 15 ≤ x ≤ 21에서 f가 최소이고 m = (21+28+36+45+55) − (1+3+6+10+15) = 185 − 35 = 150입니다. 따라서 m + 50 = 200입니다.\n2) 오른쪽으로 갑니다. 구간 [21,28]의 기울기는 6−4=2이므로 f(28)=150+14=164입니다. 구간 [28,36]의 기울기는 7−3=4이므로 f(36)=164+32=196입니다. 구간 [36,45]의 기울기는 8−2=6이므로 f(37)=196+6=202입니다. 즉 f(36)=196 ≤ 200이고 f(37)=202 > 200입니다. 직접 계산해도 f(36)=35+33+30+26+21+15+8+0+9+19=196입니다.\n3) 왼쪽으로 갑니다. 구간 [10,15]의 기울기는 4−6=−2이므로 f(10)=150+10=160입니다. 구간 [6,10]의 기울기는 3−7=−4이므로 f(6)=160+16=176입니다. 구간 [3,6]의 기울기는 2−8=−6이므로 f(3)=176+18=194입니다. 구간 [1,3]의 기울기는 1−9=−8이므로 f(2)=194+8=202입니다. 즉 f(3)=194 ≤ 200이고 f(2)=202 > 200입니다.\n4) f는 볼록함수이므로 f(x) ≤ 200인 x의 집합은 구간입니다. 정수로는 3, 4, …, 36이 해이고 모두 34개입니다. 합은 (3+36) × 34 / 2 = 663입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: For the triangular numbers 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, define the function f(x) = |x−1| + |x−3| + |x−6| + |x−10| + |x−15| + |x−21| + |x−28| + |x−36| + |x−45| + |x−55| for real x. Let m be the minimum value of f(x). Find the sum of all integers x satisfying f(x) ≤ m + 50.",
        "hint": "f is piecewise linear and convex, and its slope is (the number of listed points less than or equal to x) − (the number of listed points greater than x). The minimum occurs in the middle of the ten points. From there, follow the slopes outward to find where f reaches 200.",
        "working": "1) There are 10 points, so between the 5th point 15 and the 6th point 21 the slope is 5−5=0. Hence f is minimal for 15 ≤ x ≤ 21, and m = (21+28+36+45+55) − (1+3+6+10+15) = 185 − 35 = 150. So m + 50 = 200.\n2) Move right. On [21,28] the slope is 6−4=2, so f(28)=150+14=164. On [28,36] the slope is 7−3=4, so f(36)=164+32=196. On [36,45] the slope is 8−2=6, so f(37)=196+6=202. Thus f(36)=196 ≤ 200 and f(37)=202 > 200. A direct check gives f(36)=35+33+30+26+21+15+8+0+9+19=196.\n3) Move left. On [10,15] the slope is 4−6=−2, so f(10)=150+10=160. On [6,10] the slope is 3−7=−4, so f(6)=160+16=176. On [3,6] the slope is 2−8=−6, so f(3)=176+18=194. On [1,3] the slope is 1−9=−8, so f(2)=194+8=202. Thus f(3)=194 ≤ 200 and f(2)=202 > 200.\n4) Since f is convex, the set where f(x) ≤ 200 is an interval. The integer solutions are 3, 4, …, 36, which is 34 integers. Their sum is (3+36) × 34 / 2 = 663."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对三角形数 1, 3, 6, 10, 15, 21, 28, 36, 45, 55,定义实数 x 的函数 f(x) = |x−1| + |x−3| + |x−6| + |x−10| + |x−15| + |x−21| + |x−28| + |x−36| + |x−45| + |x−55|。设 m 为 f(x) 的最小值。求所有满足 f(x) ≤ m + 50 的整数 x 之和。",
        "hint": "f 是分段线性的凸函数,其斜率等于(不大于 x 的点的个数)减去(大于 x 的点的个数)。最小值出现在这十个点的正中间。从那里沿着斜率向两侧走,找出 f 的值达到 200 的位置。",
        "working": "1) 共有 10 个点,在第 5 个点 15 与第 6 个点 21 之间斜率为 5−5=0。因此 15 ≤ x ≤ 21 时 f 取最小值,m = (21+28+36+45+55) − (1+3+6+10+15) = 185 − 35 = 150。所以 m + 50 = 200。\n2) 向右走。在 [21,28] 上斜率为 6−4=2,所以 f(28)=150+14=164。在 [28,36] 上斜率为 7−3=4,所以 f(36)=164+32=196。在 [36,45] 上斜率为 8−2=6,所以 f(37)=196+6=202。即 f(36)=196 ≤ 200,而 f(37)=202 > 200。直接计算也得 f(36)=35+33+30+26+21+15+8+0+9+19=196。\n3) 向左走。在 [10,15] 上斜率为 4−6=−2,所以 f(10)=150+10=160。在 [6,10] 上斜率为 3−7=−4,所以 f(6)=160+16=176。在 [3,6] 上斜率为 2−8=−6,所以 f(3)=176+18=194。在 [1,3] 上斜率为 1−9=−8,所以 f(2)=194+8=202。即 f(3)=194 ≤ 200,而 f(2)=202 > 200。\n4) 因为 f 是凸函数,所以满足 f(x) ≤ 200 的 x 的集合是一个区间。整数解为 3, 4, …, 36,共 34 个,它们的和为 (3+36) × 34 / 2 = 663。"
      }
    },
    "tags": [
      "inequality",
      "absolute-value",
      "optimization"
    ]
  },
  {
    "number": 7,
    "answer": "300",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 점 O에서 시작하는 두 반직선이 각을 이루고 있다. 원 ω1, ω2, ω3, ω4는 모두 이 두 반직선에 접하고, O에서 가까운 순서대로 놓여 있으며, k = 1, 2, 3에 대하여 ωk와 ωk+1은 서로 외접한다. ω1의 반지름은 3이고 ω2의 반지름은 12이다. ω2의 중심과 ω4의 중심 사이의 거리를 구하시오.",
        "hint": "두 반직선에 모두 접하는 원의 중심은 각의 이등분선 위에 있습니다. ω1의 중심에서 반직선에 평행한 선을 그어 직각삼각형을 만들면 각의 절반의 사인값을 구할 수 있습니다. O를 중심으로 하는 닮음변환으로 ω1을 ω2로 보내는 비가 이후에도 반복됩니다.",
        "working": "1) 각의 절반을 α라 하자. 반지름이 r인 원이 두 반직선에 접하면 그 중심은 이등분선 위에서 O로부터 r/sin α 만큼 떨어져 있다. ω1, ω2의 중심을 C1, C2라 하면 C1C2 = r1 + r2 = 15이고, 또 C1C2 = (r2 − r1)/sin α = 9/sin α 이다. 따라서 sin α = 9/15 = 3/5이다.\n2) 같은 이유로 O를 중심으로 하는 닮음변환(닮음비 r2/r1 = 4)이 ω1을 ω2로 보낸다. 이 닮음변환은 모든 것을 이등분선과 두 반직선 위에 그대로 두므로, (ω1, ω2)의 외접 관계를 (ω2, ω3)의 외접 관계로 보낸다. 따라서 ω3의 반지름은 48이다. 같은 방법으로 ω4의 반지름은 192이다. (식으로는 r2/r1 = (1+sin α)/(1−sin α) = (8/5)/(2/5) = 4이다.)\n3) O에서 각 중심까지의 거리는 r/sin α = 5r/3이다. 따라서 OC2 = 5 × 12 / 3 = 20이고 OC4 = 5 × 192 / 3 = 320이다.\n4) 두 중심은 모두 이등분선 위에서 O와 같은 쪽에 있으므로 C2C4 = 320 − 20 = 300이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Two rays starting at a point O form an angle. Circles ω1, ω2, ω3, ω4 are each tangent to both rays, lie in this order moving away from O, and for k = 1, 2, 3 the circles ωk and ωk+1 are externally tangent. The radius of ω1 is 3 and the radius of ω2 is 12. Find the distance between the center of ω2 and the center of ω4.",
        "hint": "The center of a circle tangent to both rays lies on the angle bisector. Drawing a line through the center of ω1 parallel to a ray gives a right triangle from which you can find the sine of half the angle. The ratio of similarity centered at O taking ω1 to ω2 repeats for the later circles.",
        "working": "1) Let α be half the angle. A circle of radius r tangent to both rays has its center on the bisector at distance r/sin α from O. Let C1 and C2 be the centers of ω1 and ω2. Then C1C2 = r1 + r2 = 15, and also C1C2 = (r2 − r1)/sin α = 9/sin α. Hence sin α = 9/15 = 3/5.\n2) The homothety (similarity) centered at O with ratio r2/r1 = 4 takes ω1 to ω2. It keeps the bisector and both rays fixed, so it takes the externally tangent pair (ω1, ω2) to an externally tangent pair (ω2, ω3). Hence the radius of ω3 is 48, and likewise the radius of ω4 is 192. (Equivalently, r2/r1 = (1+sin α)/(1−sin α) = (8/5)/(2/5) = 4.)\n3) The distance from O to a center is r/sin α = 5r/3. So OC2 = 5 × 12 / 3 = 20 and OC4 = 5 × 192 / 3 = 320.\n4) Both centers lie on the bisector on the same side of O, so C2C4 = 320 − 20 = 300."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：从点 O 出发的两条射线构成一个角。圆 ω1、ω2、ω3、ω4 都与这两条射线相切,并且按远离 O 的顺序依次排列;对 k = 1, 2, 3,圆 ωk 与 ωk+1 外切。ω1 的半径为 3,ω2 的半径为 12。求 ω2 的圆心与 ω4 的圆心之间的距离。",
        "hint": "与两条射线都相切的圆,其圆心在角平分线上。过 ω1 的圆心作射线的平行线,得到一个直角三角形,由此可求出半角的正弦值。以 O 为中心、把 ω1 变为 ω2 的相似变换的比,会对后面的圆重复出现。",
        "working": "1) 设半角为 α。半径为 r 且与两条射线相切的圆,其圆心在平分线上,到 O 的距离为 r/sin α。设 ω1、ω2 的圆心为 C1、C2,则 C1C2 = r1 + r2 = 15,同时 C1C2 = (r2 − r1)/sin α = 9/sin α。所以 sin α = 9/15 = 3/5。\n2) 以 O 为中心、相似比为 r2/r1 = 4 的位似(相似)变换把 ω1 变为 ω2。它保持平分线和两条射线不变,因此把外切的一对 (ω1, ω2) 变为外切的一对 (ω2, ω3)。所以 ω3 的半径为 48,同理 ω4 的半径为 192。(也可由 r2/r1 = (1+sin α)/(1−sin α) = (8/5)/(2/5) = 4 得到。)\n3) O 到各圆心的距离为 r/sin α = 5r/3。所以 OC2 = 5 × 12 / 3 = 20,OC4 = 5 × 192 / 3 = 320。\n4) 两个圆心都在平分线上且在 O 的同一侧,所以 C2C4 = 320 − 20 = 300。"
      }
    },
    "tags": [
      "tangent-circles",
      "tangent-line",
      "similarity"
    ]
  },
  {
    "number": 8,
    "answer": "137",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 2 ≤ n ≤ 1000인 정수 n에 대하여 g(n) = ⌈n/2⌉ × ⌊n/2⌋ 라 하자. g(n)이 36의 배수가 되는 정수 n은 모두 몇 개인가?",
        "hint": "n이 짝수일 때와 홀수일 때로 나누세요. 홀수일 때는 ⌈n/2⌉와 ⌊n/2⌋가 연속한 두 정수이므로 서로소입니다. 따라서 4와 9로 나누어떨어지는 조건을 각각 한쪽 인수에 배정해 mod 36의 나머지를 찾을 수 있습니다.",
        "working": "1) n = 2m(짝수)이면 g(n) = m × m = m²이다. m²이 36의 배수일 필요충분조건은 m이 6의 배수인 것(각 소인수의 지수가 2배가 되므로 2와 3이 각각 m에 한 번 이상 들어 있어야 함)이다. 즉 n이 12의 배수이다. 2 ≤ n ≤ 1000에서 12의 배수는 12, 24, …, 996으로 83개이다.\n2) n = 2m + 1(홀수)이면 ⌈n/2⌉ = m + 1, ⌊n/2⌋ = m이므로 g(n) = m(m+1)이고, 3 ≤ n ≤ 999이므로 1 ≤ m ≤ 499이다. m과 m+1은 서로소이므로 4와 9 각각이 두 인수 중 한쪽에 통째로 들어 있어야 한다. 4에 대해서는 m ≡ 0 또는 3 (mod 4), 9에 대해서는 m ≡ 0 또는 8 (mod 9)이다.\n3) 중국인의 나머지 정리로 mod 36의 나머지를 구하면 (0,0) → 0, (0,8) → 8, (3,0) → 27, (3,8) → 35이다. 즉 m ≡ 0, 8, 27, 35 (mod 36)이다. (예: m=8이면 n=17이고 9 × 8 = 72 = 36 × 2.)\n4) 1 ≤ m ≤ 468에는 36개씩 묶음이 13개 있고 각 묶음에 해당 나머지가 4개씩 있으므로 52개이다. 469 ≤ m ≤ 499의 나머지는 1, 2, …, 31이고 이 중 8과 27이 해당하므로 2개이다. 홀수 n은 54개이다.\n5) 따라서 전체는 83 + 54 = 137개이다."
      },
      "en": {
        "prompt": "GFIELD original problem: For an integer n with 2 ≤ n ≤ 1000, let g(n) = ⌈n/2⌉ × ⌊n/2⌋. For how many such integers n is g(n) divisible by 36?",
        "hint": "Split into the cases n even and n odd. For odd n, the numbers ⌈n/2⌉ and ⌊n/2⌋ are consecutive integers and hence coprime, so the conditions for 4 and for 9 can each be assigned to one factor, giving residues modulo 36.",
        "working": "1) If n = 2m is even, then g(n) = m × m = m². m² is divisible by 36 exactly when m is divisible by 6 (exponents of the primes 2 and 3 in m² are doubled, so each must appear in m at least once). That means n is a multiple of 12. Among 2 ≤ n ≤ 1000 the multiples of 12 are 12, 24, …, 996, which is 83 numbers.\n2) If n = 2m + 1 is odd, then ⌈n/2⌉ = m + 1 and ⌊n/2⌋ = m, so g(n) = m(m+1), with 3 ≤ n ≤ 999, i.e. 1 ≤ m ≤ 499. Since m and m+1 are coprime, the full factor 4 and the full factor 9 must each lie in one of the two factors. For 4: m ≡ 0 or 3 (mod 4). For 9: m ≡ 0 or 8 (mod 9).\n3) By the Chinese Remainder Theorem the residues modulo 36 are (0,0) → 0, (0,8) → 8, (3,0) → 27, (3,8) → 35. So m ≡ 0, 8, 27, 35 (mod 36). (Example: m=8 gives n=17 and 9 × 8 = 72 = 36 × 2.)\n4) For 1 ≤ m ≤ 468 there are 13 full blocks of 36 consecutive integers, each containing these 4 residues once, giving 52. For 469 ≤ m ≤ 499 the residues are 1, 2, …, 31, of which 8 and 27 qualify, giving 2. So there are 54 odd values of n.\n5) The total is 83 + 54 = 137."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对满足 2 ≤ n ≤ 1000 的整数 n,令 g(n) = ⌈n/2⌉ × ⌊n/2⌋。问有多少个这样的整数 n 使得 g(n) 能被 36 整除?",
        "hint": "把 n 分成偶数和奇数两种情况。n 为奇数时,⌈n/2⌉ 与 ⌊n/2⌋ 是相邻的两个整数,因此互素,所以被 4 整除和被 9 整除的条件可以分别分配给其中一个因子,从而得到模 36 的余数。",
        "working": "1) 若 n = 2m 为偶数,则 g(n) = m × m = m²。m² 能被 36 整除当且仅当 m 能被 6 整除(m² 中素数 2 和 3 的指数都是 m 中的两倍,所以 m 中它们各至少出现一次)。也就是 n 是 12 的倍数。在 2 ≤ n ≤ 1000 中,12 的倍数为 12, 24, …, 996,共 83 个。\n2) 若 n = 2m + 1 为奇数,则 ⌈n/2⌉ = m + 1,⌊n/2⌋ = m,所以 g(n) = m(m+1),且 3 ≤ n ≤ 999,即 1 ≤ m ≤ 499。由于 m 与 m+1 互素,因子 4 与因子 9 必须各自整个落在其中一个因子里。对 4:m ≡ 0 或 3 (mod 4)。对 9:m ≡ 0 或 8 (mod 9)。\n3) 由中国剩余定理,模 36 的余数为 (0,0) → 0,(0,8) → 8,(3,0) → 27,(3,8) → 35。所以 m ≡ 0, 8, 27, 35 (mod 36)。(例:m=8 时 n=17,9 × 8 = 72 = 36 × 2。)\n4) 当 1 ≤ m ≤ 468 时,恰有 13 个完整的 36 连续整数块,每块含这 4 个余数各一次,共 52 个。当 469 ≤ m ≤ 499 时,余数为 1, 2, …, 31,其中 8 和 27 符合,共 2 个。所以奇数 n 共 54 个。\n5) 总数为 83 + 54 = 137。"
      }
    },
    "tags": [
      "floor-and-ceiling-functions",
      "divisibility",
      "modular-arithmetic"
    ]
  },
  {
    "number": 9,
    "answer": "176",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 원 위에 점 10개 P0, P1, …, P9가 이 순서대로 놓여 있고, 아래에서 그리는 선분 중 어떤 세 개도 원 안의 한 점에서 만나지 않도록 점들이 잡혀 있다. 볼록 십각형의 변 10개 PkPk+1(첨자는 mod 10)을 모두 그리고, 대각선 PiPj 중 j − i ≡ ±2 (mod 10)인 '짧은 대각선'을 제외한 나머지 대각선을 모두 그린다. (짧은 대각선은 그리지 않는다.) 이렇게 그린 선분들이 십각형의 내부를 여러 영역으로 나눈다. 영역은 모두 몇 개인가?",
        "hint": "교점의 개수를 먼저 세세요. 두 현이 내부에서 만나는 것은 네 끝점이 원 위에서 번갈아 놓일 때이고, 이는 네 점을 고르는 것과 일대일로 대응합니다. 그 두 현이 모두 그려져 있는지 확인한 뒤 오일러 공식 V − E + F = 2를 쓰세요.",
        "working": "1) 그려진 현의 수: 점 10개를 잇는 현은 C(10,2) = 45개이고, 이 중 변이 10개, 짧은 대각선이 10개이므로 그려진 대각선은 45 − 10 − 10 = 25개이다.\n2) 내부 교점의 수: 원 위의 네 점 A, B, C, D(원 둘레 순서)를 고르면 현 AC와 BD가 정확히 한 번 만나고, 이것이 교점과 일대일로 대응한다. 총 C(10,4) = 210개의 네 점 집합이 있다. 두 현이 모두 그려져 있으려면 AC와 BD가 짧은 대각선이 아니어야 한다. AC가 짧다는 것은 A, B, C가 연속한 세 꼭짓점이거나 C, D, A가 연속한 세 꼭짓점이라는 뜻이고, BD도 마찬가지이다. 따라서 네 점 중에 연속한 세 꼭짓점이 들어 있으면 제외해야 한다.\n3) 연속한 세 꼭짓점을 포함하는 네 점 집합의 수: 연속한 네 점이면 10개이고, 연속한 세 점(10가지)에 이웃하지 않는 네 번째 점(세 점과 그 양옆 2점을 뺀 5개)을 더한 것이 10 × 5 = 50개이다. 합하여 60개이다. 따라서 교점은 210 − 60 = 150개이다.\n4) 오일러 공식: 꼭짓점 V = 10 + 150 = 160이다. 간선은 변 10개, 그려진 대각선 25개이고 교점마다 두 현이 각각 쪼개지므로 간선이 2개씩 늘어 E = 10 + 25 + 2 × 150 = 335이다. 그래프는 연결되어 있으므로 V − E + F = 2에서 F = 2 − 160 + 335 = 177이고, 바깥 영역 1개를 빼면 내부 영역은 176개이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Ten points P0, P1, …, P9 lie on a circle in this order, positioned so that no three of the segments drawn below meet at one point inside the circle. Draw all 10 sides PkPk+1 (indices mod 10) of the convex decagon, and also every diagonal PiPj except the 'short' diagonals, where a diagonal is short if j − i ≡ ±2 (mod 10). (Short diagonals are not drawn.) The drawn segments cut the interior of the decagon into regions. How many regions are there?",
        "hint": "Count the interior intersection points first. Two chords meet inside exactly when their four endpoints alternate around the circle, which corresponds one-to-one to choosing four points. Check that both chords are actually drawn, then use Euler's formula V − E + F = 2.",
        "working": "1) Drawn chords: there are C(10,2) = 45 chords among the 10 points, of which 10 are sides and 10 are short diagonals, so the drawn diagonals number 45 − 10 − 10 = 25.\n2) Interior intersections: for four points A, B, C, D in circular order, chords AC and BD cross exactly once, and this gives a one-to-one correspondence with intersection points. There are C(10,4) = 210 four-point sets. The crossing exists only if both AC and BD are drawn, i.e. neither is a short diagonal. AC is short exactly when A, B, C are three consecutive vertices or C, D, A are three consecutive vertices; similarly for BD. So we must exclude four-point sets containing three consecutive vertices of the decagon.\n3) Four-point sets containing three consecutive vertices: 10 sets of four consecutive vertices, plus a run of exactly three (10 choices) with a fourth vertex not adjacent to the run (10 − 3 − 2 = 5 choices), giving 10 × 5 = 50. The total is 60. Hence there are 210 − 60 = 150 interior intersection points.\n4) Euler's formula: V = 10 + 150 = 160. Each crossing splits two chords, adding 2 edges, so E = 10 + 25 + 2 × 150 = 335. The graph is connected, so V − E + F = 2 gives F = 2 − 160 + 335 = 177. Removing the outer face leaves 176 regions inside."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：圆上依次有 10 个点 P0, P1, …, P9,其位置使得下面所画的线段中任意三条都不会在圆内交于同一点。画出凸十边形的全部 10 条边 PkPk+1(下标按 mod 10),并画出所有对角线 PiPj 中除了“短对角线”以外的对角线,其中满足 j − i ≡ ±2 (mod 10) 的对角线称为短对角线。(短对角线不画。)所画线段把十边形内部分成若干区域。共有多少个区域?",
        "hint": "先数内部交点的个数。两条弦在内部相交,当且仅当它们的四个端点在圆周上交错排列,这与选取四个点一一对应。确认这两条弦都被画出之后,再使用欧拉公式 V − E + F = 2。",
        "working": "1) 画出的弦数:10 个点之间共有 C(10,2) = 45 条弦,其中 10 条是边,10 条是短对角线,所以画出的对角线有 45 − 10 − 10 = 25 条。\n2) 内部交点数:对圆周顺序排列的四个点 A, B, C, D,弦 AC 与 BD 恰好相交一次,这与交点一一对应。四点组共有 C(10,4) = 210 个。只有当 AC 与 BD 都被画出(都不是短对角线)时才有交点。AC 是短对角线当且仅当 A, B, C 是连续三个顶点,或者 C, D, A 是连续三个顶点;BD 同理。因此要排除包含十边形连续三个顶点的四点组。\n3) 包含连续三个顶点的四点组:四个顶点连续的有 10 组;恰有一段三连续(10 种)加上不与这段相邻的第四个点(10 − 3 − 2 = 5 种),共 10 × 5 = 50 组。合计 60 组。因此内部交点共 210 − 60 = 150 个。\n4) 欧拉公式:V = 10 + 150 = 160。每个交点使两条弦各被分开一次,边数增加 2,所以 E = 10 + 25 + 2 × 150 = 335。图是连通的,由 V − E + F = 2 得 F = 2 − 160 + 335 = 177,去掉外部区域 1 个,内部共有 176 个区域。"
      }
    },
    "tags": [
      "counting-regions",
      "eulers-polyhedron-formula",
      "graph-theory",
      "counting-intersections"
    ]
  },
  {
    "number": 10,
    "answer": "819",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 음이 아닌 정수 n에 대하여 o(n)을 파스칼 삼각형의 n번째 줄, 즉 C(n,0), C(n,1), …, C(n,n) 중 홀수인 수의 개수라 하자. (맨 위의 1이 있는 줄을 0번째 줄이라 한다.) o(0) + o(1) + o(2) + … + o(75)의 값을 구하시오.",
        "hint": "mod 2에서 (1+x)² = 1 + x²임을 이용하면 (1+x)^n을 mod 2로 n의 이진 표현의 1들에 대한 곱으로 쓸 수 있습니다. o(n)은 n의 이진수에서 1의 개수 s(n)에 대해 2^s(n)입니다. 그 뒤 0부터 2^k − 1까지의 합을 이용해 구간을 나누세요.",
        "working": "1) 계수를 mod 2로 보면 (1+x)² = 1 + 2x + x² ≡ 1 + x²이므로 (1+x)^(2^j) ≡ 1 + x^(2^j)이다. n = 2^(j1) + 2^(j2) + … + 2^(js)(이진 표현, s = s(n)개의 1)라 하면 (1+x)^n ≡ (1 + x^(2^j1)) × … × (1 + x^(2^js))이다. 우변을 전개하면 서로 다른 지수의 항 2^s개가 나오고(이진 표현이 유일하므로 같은 항이 겹치지 않음) 계수가 모두 1이다. 따라서 o(n) = 2^s(n)이다.\n2) 0 ≤ n ≤ 2^k − 1이면 n의 이진 자릿수는 k자리이고 각 자리가 독립적으로 0 또는 1이므로 합은 (1+2)^k = 3^k이다. 따라서 n = 0, 1, …, 63의 합은 3^6 = 729이다.\n3) 64 ≤ n ≤ 75이면 n = 64 + m (0 ≤ m ≤ 11)이고 s(n) = 1 + s(m)이므로 o(n) = 2 × o(m)이다. m = 0, 1, …, 11의 2^s(m)은 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8이고 합은 45이다. 따라서 이 구간의 합은 2 × 45 = 90이다.\n4) 전체는 729 + 90 = 819이다."
      },
      "en": {
        "prompt": "GFIELD original problem: For a nonnegative integer n, let o(n) be the number of odd integers among C(n,0), C(n,1), …, C(n,n), the entries of row n of Pascal's triangle. (The row containing the single 1 at the top is row 0.) Find the value of o(0) + o(1) + o(2) + … + o(75).",
        "hint": "Use (1+x)² = 1 + x² modulo 2 to write (1+x)^n modulo 2 as a product over the 1s in the binary expansion of n. Then o(n) equals 2^s(n), where s(n) is the number of 1s in the binary form of n. Split the range using the sum over 0 to 2^k − 1.",
        "working": "1) Working modulo 2 on the coefficients, (1+x)² = 1 + 2x + x² ≡ 1 + x², so (1+x)^(2^j) ≡ 1 + x^(2^j). If n = 2^(j1) + 2^(j2) + … + 2^(js) is the binary expansion (with s = s(n) ones), then (1+x)^n ≡ (1 + x^(2^j1)) × … × (1 + x^(2^js)). Expanding gives 2^s terms with distinct exponents (binary expansions are unique, so no terms merge), each with coefficient 1. Hence o(n) = 2^s(n).\n2) For 0 ≤ n ≤ 2^k − 1, n has k binary digits, each independently 0 or 1, so the sum is (1+2)^k = 3^k. Thus the sum for n = 0, 1, …, 63 is 3^6 = 729.\n3) For 64 ≤ n ≤ 75 write n = 64 + m with 0 ≤ m ≤ 11. Then s(n) = 1 + s(m), so o(n) = 2 × o(m). The values 2^s(m) for m = 0, 1, …, 11 are 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8, with sum 45. So this part contributes 2 × 45 = 90.\n4) The total is 729 + 90 = 819."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对非负整数 n,令 o(n) 为帕斯卡三角形第 n 行,即 C(n,0), C(n,1), …, C(n,n) 中奇数的个数。(最上面只有一个 1 的那一行称为第 0 行。)求 o(0) + o(1) + o(2) + … + o(75) 的值。",
        "hint": "利用模 2 下 (1+x)² = 1 + x²,可把 (1+x)^n 在模 2 下写成对 n 的二进制表示中各个 1 的乘积。于是 o(n) 等于 2^s(n),其中 s(n) 是 n 的二进制中 1 的个数。再利用 0 到 2^k − 1 的和把范围拆开。",
        "working": "1) 对系数取模 2,(1+x)² = 1 + 2x + x² ≡ 1 + x²,所以 (1+x)^(2^j) ≡ 1 + x^(2^j)。设 n = 2^(j1) + 2^(j2) + … + 2^(js) 为二进制表示(共 s = s(n) 个 1),则 (1+x)^n ≡ (1 + x^(2^j1)) × … × (1 + x^(2^js))。展开后得到 2^s 项,指数互不相同(二进制表示唯一,所以没有同类项合并),系数都是 1。因此 o(n) = 2^s(n)。\n2) 当 0 ≤ n ≤ 2^k − 1 时,n 有 k 个二进制位,每位独立地取 0 或 1,所以和为 (1+2)^k = 3^k。因此 n = 0, 1, …, 63 的和为 3^6 = 729。\n3) 当 64 ≤ n ≤ 75 时,令 n = 64 + m(0 ≤ m ≤ 11)。则 s(n) = 1 + s(m),所以 o(n) = 2 × o(m)。m = 0, 1, …, 11 对应的 2^s(m) 为 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8,和为 45。所以这一段的贡献为 2 × 45 = 90。\n4) 总和为 729 + 90 = 819。"
      }
    },
    "tags": [
      "combinations",
      "summation",
      "pascals-triangle"
    ]
  },
  {
    "number": 11,
    "answer": "270",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면에서 O=(0, 0)이고, 반직선 OX는 x축의 양의 부분, 반직선 OY는 직선 y = 3x/4 위의 x > 0인 부분이다. 각 XOY의 이등분선을 l이라 하자. 점 A=(30, 0)과 B=(10, 0)을 l에 대하여 대칭이동한 점을 각각 A', B'이라 하고, l 위의 점 P=(30, 10)을 잡는다. 오각형 A P A' B' B의 넓이를 구하시오.",
        "hint": "tan∠XOY = 3/4이므로 반각 공식으로 이등분선의 기울기를 구한 뒤, 두 점의 대칭점을 구하고 신발끈 공식을 쓴다.",
        "working": "1) tan∠XOY = 3/4이고 반각 t = tan(∠XOY/2)는 2t/(1 - t²) = 3/4를 만족한다. 이는 3t² + 8t - 3 = 0이므로 t = 1/3(양수). 따라서 l: y = x/3이고 P=(30, 10)은 l 위에 있다.\n2) l의 방향벡터는 (3, 1)이다. A=(30, 0)의 l 위 정사영은 (30×3/10)(3, 1) = (27, 9)이므로 A' = 2(27, 9) - (30, 0) = (24, 18)이다.\n3) B=(10, 0)의 정사영은 (3×3, 3×1) = (9, 3)이므로 B' = 2(9, 3) - (10, 0) = (8, 6)이다.\n4) 꼭짓점을 반시계 방향으로 A(30, 0), P(30, 10), A'(24, 18), B'(8, 6), B(10, 0)로 놓고 신발끈 공식을 쓴다. 각 항 x_i y_(i+1) - x_(i+1) y_i는 300, 300, 0, -60, 0이고 합은 540이다.\n5) 넓이 = 540/2 = 270이다. (확인: 연꼴 O A P A'의 넓이 300에서 삼각형 O B B'의 넓이 (1/2)×10×6 = 30을 뺀 값과 같다.)"
      },
      "en": {
        "prompt": "GFIELD original problem: In the coordinate plane, O = (0, 0). Ray OX is the positive x-axis, and ray OY is the part of the line y = 3x/4 with x > 0. Let l be the bisector of angle XOY. Let A' and B' be the reflections of A = (30, 0) and B = (10, 0) across l, and let P = (30, 10), which lies on l. Find the area of pentagon A P A' B' B.",
        "hint": "Since tan∠XOY = 3/4, use the half-angle relation to find the slope of l, then reflect the two points and apply the shoelace formula.",
        "working": "1) tan∠XOY = 3/4, and t = tan(∠XOY/2) satisfies 2t/(1 - t²) = 3/4, i.e. 3t² + 8t - 3 = 0, so t = 1/3 (positive). Hence l: y = x/3, and P = (30, 10) lies on l.\n2) A direction vector of l is (3, 1). The projection of A = (30, 0) onto l is (30×3/10)(3, 1) = (27, 9), so A' = 2(27, 9) - (30, 0) = (24, 18).\n3) The projection of B = (10, 0) is (3×3, 3×1) = (9, 3), so B' = 2(9, 3) - (10, 0) = (8, 6).\n4) Take the vertices counterclockwise: A(30, 0), P(30, 10), A'(24, 18), B'(8, 6), B(10, 0). The terms x_i y_(i+1) - x_(i+1) y_i are 300, 300, 0, -60, 0, summing to 540.\n5) Area = 540/2 = 270. (Check: kite O A P A' has area 300; subtract triangle O B B' with area (1/2)×10×6 = 30.)"
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在坐标平面上,O = (0, 0)。射线OX是x轴正半轴,射线OY是直线 y = 3x/4 上 x > 0 的部分。设l为∠XOY的角平分线。设A' 、B' 分别是点 A = (30, 0) 与 B = (10, 0) 关于l的对称点,并取l上的点 P = (30, 10)。求五边形 A P A' B' B 的面积。",
        "hint": "由 tan∠XOY = 3/4,用半角关系求出l的斜率,再求两点的对称点,最后用鞋带公式。",
        "working": "1) tan∠XOY = 3/4,设 t = tan(∠XOY/2),则 2t/(1 - t²) = 3/4,即 3t² + 8t - 3 = 0,取正根 t = 1/3。所以 l: y = x/3,点 P = (30, 10) 在l上。\n2) l 的方向向量为 (3, 1)。A = (30, 0) 在l上的投影为 (30×3/10)(3, 1) = (27, 9),所以 A' = 2(27, 9) - (30, 0) = (24, 18)。\n3) B = (10, 0) 的投影为 (3×3, 3×1) = (9, 3),所以 B' = 2(9, 3) - (10, 0) = (8, 6)。\n4) 按逆时针取顶点 A(30, 0)、P(30, 10)、A'(24, 18)、B'(8, 6)、B(10, 0)。各项 x_i y_(i+1) - x_(i+1) y_i 依次为 300、300、0、-60、0,和为 540。\n5) 面积 = 540/2 = 270。(验证:筝形 O A P A' 的面积为 300,减去三角形 O B B' 的面积 (1/2)×10×6 = 30,同样得 270。)"
      }
    },
    "tags": [
      "angle-bisector",
      "transformation",
      "coordinate-geometry",
      "shoelace-formula"
    ]
  },
  {
    "number": 12,
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 타원 x²/100 + y²/36 = 1의 두 초점을 F1=(-8, 0), F2=(8, 0)이라 하고, 점 A=(8, 6)을 잡는다. 점 P가 이 타원 위를 움직일 때, PA + PF1의 최댓값을 구하시오.",
        "hint": "타원의 정의로 PF1을 20 - PF2로 바꾸고, 삼각부등식으로 PA - PF2의 상한을 구한 뒤 등호 조건이 가능한지 확인한다.",
        "working": "1) 타원에서 a = 10, b = 6이므로 c² = 100 - 36 = 64, c = 8이고 초점이 F1(-8, 0), F2(8, 0)이다. 정의에 의해 PF1 + PF2 = 20이다.\n2) 따라서 PA + PF1 = PA + 20 - PF2 = 20 + (PA - PF2)이다.\n3) 삼각부등식에서 PA ≤ PF2 + F2A이므로 PA - PF2 ≤ F2A = 6이다. 따라서 PA + PF1 ≤ 26이다.\n4) 등호는 F2가 선분 PA 위에 있을 때 성립한다. 직선 A F2는 x = 8이고, 타원과 x = 8에서 만나는 점은 64/100 + y²/36 = 1에서 y² = 12.96, y = ±3.6이다. P = (8, -3.6)을 잡으면 F2(8, 0)이 A(8, 6)와 P 사이에 있어 등호가 성립한다.\n5) 확인: PA = 9.6, PF2 = 3.6, PF1 = 16.4이므로 PA + PF1 = 26이다. 최댓값은 26이다."
      },
      "en": {
        "prompt": "GFIELD original problem: The ellipse x²/100 + y²/36 = 1 has foci F1 = (-8, 0) and F2 = (8, 0). Let A = (8, 6). As P moves along the ellipse, find the maximum value of PA + PF1.",
        "hint": "Use the ellipse definition to write PF1 = 20 - PF2, bound PA - PF2 with the triangle inequality, then check that equality can actually occur.",
        "working": "1) Here a = 10, b = 6, so c² = 100 - 36 = 64, c = 8, and the foci are F1(-8, 0), F2(8, 0). By definition PF1 + PF2 = 20.\n2) Therefore PA + PF1 = PA + 20 - PF2 = 20 + (PA - PF2).\n3) By the triangle inequality PA ≤ PF2 + F2A, so PA - PF2 ≤ F2A = 6. Hence PA + PF1 ≤ 26.\n4) Equality holds when F2 lies on segment PA. Line A F2 is x = 8; it meets the ellipse where 64/100 + y²/36 = 1, so y² = 12.96, y = ±3.6. Taking P = (8, -3.6), F2(8, 0) lies between A(8, 6) and P, so equality is attained.\n5) Check: PA = 9.6, PF2 = 3.6, PF1 = 16.4, so PA + PF1 = 26. The maximum is 26."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：椭圆 x²/100 + y²/36 = 1 的两个焦点为 F1 = (-8, 0)、F2 = (8, 0),取点 A = (8, 6)。当点 P 在此椭圆上运动时,求 PA + PF1 的最大值。",
        "hint": "用椭圆定义把 PF1 写成 20 - PF2,再用三角不等式估计 PA - PF2 的上界,最后检验等号能否取到。",
        "working": "1) 这里 a = 10,b = 6,所以 c² = 100 - 36 = 64,c = 8,焦点为 F1(-8, 0)、F2(8, 0)。由定义 PF1 + PF2 = 20。\n2) 因此 PA + PF1 = PA + 20 - PF2 = 20 + (PA - PF2)。\n3) 由三角不等式 PA ≤ PF2 + F2A,得 PA - PF2 ≤ F2A = 6,所以 PA + PF1 ≤ 26。\n4) 等号在 F2 位于线段 PA 上时成立。直线 A F2 为 x = 8,它与椭圆交于 64/100 + y²/36 = 1,即 y² = 12.96,y = ±3.6。取 P = (8, -3.6),则 F2(8, 0) 在 A(8, 6) 与 P 之间,等号可以取到。\n5) 验证:PA = 9.6,PF2 = 3.6,PF1 = 16.4,故 PA + PF1 = 26。最大值为 26。"
      }
    },
    "tags": [
      "ellipse",
      "triangle-inequality",
      "optimization"
    ]
  },
  {
    "number": 13,
    "answer": "415",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 음이 아닌 정수 a, b, c, d가 a + b + c + d = 24를 만족하고 a, b, c, d가 모두 9 이하일 때, 순서가 있는 네 쌍 (a, b, c, d)의 개수를 구하시오.",
        "hint": "각 변수를 9 − (원래 값)으로 바꾸면 합이 12로 줄어듭니다. 그 뒤 별과 막대로 센 다음, 10 이상인 변수가 있는 경우를 빼 줍니다.",
        "working": "1단계: a' = 9 − a, b' = 9 − b, c' = 9 − c, d' = 9 − d로 두면 a', b', c', d'도 0 이상 9 이하의 정수이고, a' + b' + c' + d' = 36 − 24 = 12입니다. 이 대응은 일대일이므로 개수는 같습니다.\n2단계: 상한을 무시하고 a' + b' + c' + d' = 12의 음이 아닌 정수해를 별과 막대로 세면 C(15,3) = 455개입니다. 생성함수로는 (1 − t^10)^4/(1 − t)^4의 t^12 계수를 구하는 것과 같습니다.\n3단계: 어떤 변수가 10 이상인 경우를 뺍니다. 한 변수를 10 이상으로 고정하면 그 변수에서 10을 빼고 나머지 합이 2가 되므로 C(5,3) = 10개이고, 변수가 4개이므로 4 × 10 = 40개입니다.\n4단계: 두 변수가 동시에 10 이상이면 합이 최소 20이 되어 12를 넘으므로 불가능합니다. 따라서 겹치는 경우는 없습니다.\n5단계: 구하는 개수는 455 − 40 = 415입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Nonnegative integers a, b, c, d satisfy a + b + c + d = 24, and each of a, b, c, d is at most 9. How many ordered quadruples (a, b, c, d) are there?",
        "hint": "Replace each variable by 9 minus its value so the sum drops to 12. Count with stars and bars, then subtract the cases where some variable is at least 10.",
        "working": "Step 1: Let a' = 9 − a, b' = 9 − b, c' = 9 − c, d' = 9 − d. Then a', b', c', d' are also integers from 0 to 9, and a' + b' + c' + d' = 36 − 24 = 12. This map is a bijection, so the counts are equal.\nStep 2: Ignoring the upper bound, the nonnegative solutions of a' + b' + c' + d' = 12 number C(15,3) = 455 by stars and bars. Equivalently, this is the coefficient of t^12 in (1 − t^10)^4/(1 − t)^4.\nStep 3: Subtract the cases where some variable is at least 10. Fix one variable to be at least 10 and subtract 10 from it; the remaining sum is 2, giving C(5,3) = 10 solutions. With 4 choices of variable, that is 4 × 10 = 40.\nStep 4: Two variables both at least 10 would give a sum of at least 20, which exceeds 12, so there is no overlap.\nStep 5: The count is 455 − 40 = 415."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：非负整数 a, b, c, d 满足 a + b + c + d = 24，且 a, b, c, d 都不超过 9。求有序四元组 (a, b, c, d) 的个数。",
        "hint": "把每个变量换成 9 减去它的值，使总和变为 12。先用隔板法计数，再减去有变量至少为 10 的情况。",
        "working": "第1步：令 a' = 9 − a，b' = 9 − b，c' = 9 − c，d' = 9 − d。则 a', b', c', d' 也是 0 到 9 的整数，且 a' + b' + c' + d' = 36 − 24 = 12。这个对应是一一对应，所以个数相同。\n第2步：先不考虑上界，a' + b' + c' + d' = 12 的非负整数解用隔板法有 C(15,3) = 455 个。用生成函数表示，就是 (1 − t^10)^4/(1 − t)^4 中 t^12 的系数。\n第3步：减去有变量至少为 10 的情况。固定某个变量至少为 10，把它减去 10，剩余总和为 2，有 C(5,3) = 10 个解。变量共有 4 个，所以是 4 × 10 = 40 个。\n第4步：若有两个变量都至少为 10，则总和至少为 20，超过 12，不可能，所以没有重叠。\n第5步：所求个数为 455 − 40 = 415。"
      }
    },
    "tags": [
      "generating-functions",
      "diophantine-equation",
      "stars-and-bars"
    ]
  },
  {
    "number": 14,
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: a + b + c = 100을 만족하는 양의 정수 a, b, c에 대하여 ⌈a/4⌉ + ⌈b/6⌉ + ⌈c/9⌉의 최솟값을 구하시오. (⌈x⌉는 x 이상인 가장 작은 정수입니다.)",
        "hint": "⌈c/9⌉ = k로 고정하고 c ≤ 9k임을 이용해 a + b가 최소 얼마가 되어야 하는지 구한 뒤, a와 b 부분의 최소 비용을 k별로 비교하세요.",
        "working": "1단계: ⌈c/9⌉ = k라 하면 1 ≤ k ≤ 11이고 c ≤ 9k이므로 a + b ≥ 100 − 9k입니다. ⌈a/4⌉ = i, ⌈b/6⌉ = j라 하면 i, j ≥ 1이고 a ≤ 4i, b ≤ 6j이므로 a + b ≤ 4i + 6j입니다. 합 m = i + j가 정해지면 4i + 6j의 최댓값은 i = 1, j = m − 1일 때의 6m − 2입니다. 따라서 6m − 2 ≥ 100 − 9k여야 합니다.\n2단계: k = 10이면 6m − 2 ≥ 10이므로 m ≥ 2입니다. 전체 값은 10 + 2 = 12이고, c = 90, a = 4, b = 6일 때 실제로 12가 됩니다.\n3단계: k = 11이면 i, j ≥ 1이므로 전체 값은 11 + 2 = 13 이상입니다. k = 9이면 6m − 2 ≥ 19에서 m ≥ 4이므로 13 이상, k = 8이면 6m − 2 ≥ 28에서 m ≥ 5이므로 13 이상입니다.\n4단계: k = 7이면 6m − 2 ≥ 37에서 m ≥ 7이므로 14 이상, k = 6이면 m ≥ 8이므로 14 이상입니다. k = 5, 4, 3, 2, 1이면 필요한 m이 각각 10, 11, 13, 14, 16 이상이므로 전체 값은 각각 15, 15, 16, 16, 17 이상입니다.\n5단계: 12보다 작아지는 경우는 없고 12는 실제로 달성되므로 최솟값은 12입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: For positive integers a, b, c with a + b + c = 100, find the minimum value of ⌈a/4⌉ + ⌈b/6⌉ + ⌈c/9⌉. (Here ⌈x⌉ denotes the smallest integer that is at least x.)",
        "hint": "Fix ⌈c/9⌉ = k. Since c ≤ 9k, this forces a lower bound on a + b. Then compare the cheapest possible a and b part for each k.",
        "working": "Step 1: Let ⌈c/9⌉ = k, so 1 ≤ k ≤ 11 and c ≤ 9k, which gives a + b ≥ 100 − 9k. Let ⌈a/4⌉ = i and ⌈b/6⌉ = j. Then i, j ≥ 1, a ≤ 4i and b ≤ 6j, so a + b ≤ 4i + 6j. For a fixed m = i + j, the maximum of 4i + 6j is 6m − 2, attained at i = 1, j = m − 1. So we need 6m − 2 ≥ 100 − 9k.\nStep 2: For k = 10 we need 6m − 2 ≥ 10, so m ≥ 2. The total is 10 + 2 = 12, and it is attained by c = 90, a = 4, b = 6.\nStep 3: For k = 11, i, j ≥ 1 makes the total at least 11 + 2 = 13. For k = 9, 6m − 2 ≥ 19 gives m ≥ 4, so the total is at least 13. For k = 8, 6m − 2 ≥ 28 gives m ≥ 5, so the total is at least 13.\nStep 4: For k = 7, 6m − 2 ≥ 37 gives m ≥ 7, so the total is at least 14. For k = 6, m ≥ 8, so at least 14. For k = 5, 4, 3, 2, 1 the required m is at least 10, 11, 13, 14, 16, so the totals are at least 15, 15, 16, 16, 17.\nStep 5: No case gives less than 12, and 12 is attained, so the minimum is 12."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对满足 a + b + c = 100 的正整数 a, b, c，求 ⌈a/4⌉ + ⌈b/6⌉ + ⌈c/9⌉ 的最小值。（⌈x⌉ 表示不小于 x 的最小整数。）",
        "hint": "固定 ⌈c/9⌉ = k。由 c ≤ 9k 可得 a + b 的下界，再对每个 k 比较 a、b 部分的最小花费。",
        "working": "第1步：设 ⌈c/9⌉ = k，则 1 ≤ k ≤ 11 且 c ≤ 9k，所以 a + b ≥ 100 − 9k。设 ⌈a/4⌉ = i，⌈b/6⌉ = j，则 i, j ≥ 1，a ≤ 4i，b ≤ 6j，故 a + b ≤ 4i + 6j。当 m = i + j 固定时，4i + 6j 的最大值是 6m − 2（在 i = 1，j = m − 1 时取到）。因此需要 6m − 2 ≥ 100 − 9k。\n第2步：k = 10 时，需要 6m − 2 ≥ 10，所以 m ≥ 2。总值为 10 + 2 = 12，取 c = 90，a = 4，b = 6 时确实达到 12。\n第3步：k = 11 时，由 i, j ≥ 1，总值至少为 11 + 2 = 13。k = 9 时，6m − 2 ≥ 19 得 m ≥ 4，总值至少 13。k = 8 时，6m − 2 ≥ 28 得 m ≥ 5，总值至少 13。\n第4步：k = 7 时，6m − 2 ≥ 37 得 m ≥ 7，总值至少 14。k = 6 时，m ≥ 8，总值至少 14。k = 5, 4, 3, 2, 1 时所需的 m 分别至少为 10, 11, 13, 14, 16，总值分别至少为 15, 15, 16, 16, 17。\n第5步：没有任何情形小于 12，而 12 可以取到，所以最小值为 12。"
      }
    },
    "tags": [
      "optimization",
      "floor-and-ceiling-functions",
      "casework"
    ]
  },
  {
    "number": 15,
    "practiceVersion": "cyclic-trapezoid-v2",
    "answer": "156",
    "version": {
      "ko": {
        "prompt": "등변사다리꼴 ABCD에서 윗변 AB=8, 아랫변 CD=18입니다. 대각선 AC의 길이가 √313일 때 사다리꼴의 넓이를 구하세요.",
        "hint": "등변사다리꼴의 네 꼭짓점은 한 원 위에 있고, 두 대각선의 길이가 같습니다. 프톨레마이오스 정리로 옆변의 길이를 구해 보세요.",
        "working": "1. 등변사다리꼴에서는 마주 보는 두 각의 합이 180°이므로 네 점이 한 원 위에 있습니다. 두 대각선은 각각 √313이고, 두 옆변 AD와 BC의 길이를 s라 두면 프톨레마이오스 정리에서 313=8×18+s²입니다. 따라서 s=13입니다.\n2. A와 B에서 CD에 수선을 내리면, 양끝에 생기는 직각삼각형의 밑변은 각각 (18−8)/2=5입니다. 빗변은 13입니다. 피타고라스 정리로 높이 h는 h²=13²−5²=144이므로 12입니다.\n3. 윗변과 아랫변의 길이의 평균에 높이를 곱하면 넓이는 (8+18)/2 × 12=156입니다."
      },
      "en": {
        "prompt": "In isosceles trapezoid ABCD, the bases are AB=8 and CD=18, and diagonal AC=√313. Find the area.",
        "hint": "The four vertices of an isosceles trapezoid lie on a circle, and its diagonals have equal lengths. Use Ptolemy’s theorem to find a leg.",
        "working": "1. The opposite angles of an isosceles trapezoid add to 180°, so its vertices lie on a circle. Its diagonals both have length √313. Let s be the common length of legs AD and BC. By Ptolemy’s theorem, 313=8×18+s², so s=13.\n2. Drop perpendiculars from A and B onto CD. Each end triangle has a horizontal leg of (18−8)/2=5 and a hypotenuse of 13. The Pythagorean theorem gives h²=13²−5²=144, so the height is 12.\n3. Multiply the mean of the two base lengths by the height to find the area, (8+18)/2 × 12=156."
      },
      "zh-Hans": {
        "prompt": "等腰梯形 ABCD 的上底 AB=8，下底 CD=18，对角线 AC=√313。求梯形的面积。",
        "hint": "等腰梯形的四个顶点在同一个圆上，两条对角线等长。用托勒密定理求腰长。",
        "working": "1. 等腰梯形的对角互补，所以四个顶点在同一个圆上。两条对角线的长都是 √313。设 AD 和 BC 的长都是 s。由托勒密定理，313=8×18+s²，所以 s=13。\n2. 分别从 A、B 向 CD 作垂线。两端直角三角形的水平直角边长都是 (18−8)/2=5，斜边长都是 13，由勾股定理，h²=13²−5²=144，所以梯形的高为 12。\n3. 梯形面积等于两底长度的平均值乘以高，即 (8+18)/2 × 12=156。"
      }
    },
    draw(locale, showWorking) {
      const [given, height] = {
        ko: ['등변사다리꼴 ABCD. 윗변 8, 아랫변 18, 대각선 AC는 제곱근 313.', ' 높이 12, 아랫변 양쪽에 남는 길이는 각각 5.'],
        en: ['Isosceles trapezoid ABCD. Top base 8, bottom base 18, and diagonal AC is the square root of 313.', ' Height 12, with length 5 left at each end of the bottom base.'],
        'zh-Hans': ['等腰梯形 ABCD。上底为 8，下底为 18，对角线 AC 长为根号 313。','高是 12，下底两端各剩 5。']
      }[locale];
      const construction = showWorking
        ? '<g data-practice-construction="height" fill="#38588d" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">'+
          '<path d="M104 40 V172 M192 40 V172" fill="none" stroke="#38588d" stroke-width="1.8" stroke-dasharray="4 4"/>'+
          '<path d="M104 164 H112 V172 M184 172 V164 H192" fill="none" stroke="#38588d" stroke-width="1.6"/>'+
          '<text x="117" y="118">12</text><text x="76" y="189">5</text><text x="219" y="189">5</text></g>'
        : '';
      const label = given + (showWorking ? height : '');
      return '<svg width="100%" height="142" viewBox="0 0 300 200" role="img" aria-label="'+label+'">'+
        '<path d="M104 40 H192 L247 172 H49 Z" fill="#e8f2ef" stroke="#244154" stroke-width="2.5"/>'+
        '<path d="M104 40 L247 172" fill="none" stroke="#146862" stroke-width="2" stroke-dasharray="5 5"/>'+
        '<g fill="#244154" font-family="system-ui, sans-serif" font-size="16" text-anchor="middle">'+
        '<text x="95" y="32">A</text><text x="201" y="32">B</text>'+
        '<text x="259" y="184">C</text><text x="38" y="184">D</text>'+
        '<text x="148" y="30">8</text><text x="148" y="195">18</text>'+
        '<text x="198" y="102">√313</text></g>'+construction+'</svg>';
    },
    "tags": [
      "chord",
      "trigonometric-identity",
      "area-decomposition"
    ]
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2022 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
