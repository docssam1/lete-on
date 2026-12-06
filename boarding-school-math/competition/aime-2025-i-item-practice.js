// GFIELD-authored item-specific practice linked to 2025 AIME I questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "number-base",
      "divisibility",
      "bounding-to-limit-cases"
    ],
    "answer": "57",
    "version": {
      "ko": {
        "prompt": "b가 6보다 큰 정수일 때, b진법 수 16_b가 b진법 수 254_b의 약수가 되는 모든 b의 합을 구하시오.",
        "hint": "두 수를 자릿값으로 전개한 뒤 d = b + 6으로 놓고 b를 d로 바꾸어 보세요. 254_b가 d의 배수가 되는 조건은 어떤 고정된 정수가 d의 배수라는 조건으로 바뀝니다.",
        "working": "1단계: 자릿값으로 전개하면 16_b = b + 6, 254_b = 2b^2 + 5b + 4이다. 사용된 숫자 중 가장 큰 것이 6이므로 b > 6이어야 한다.\n2단계: d = b + 6으로 놓으면 b = d - 6이고, 2(d-6)^2 + 5(d-6) + 4 = 2d^2 - 19d + 46이다.\n3단계: 2d^2 - 19d는 d의 배수이므로, d가 2d^2 - 19d + 46을 나누는 것과 d가 46을 나누는 것은 同値이다.\n4단계: b > 6이므로 d > 12이다. 46의 양의 약수는 1, 2, 23, 46이고 이 중 12보다 큰 것은 23과 46뿐이다. 따라서 b = 17 또는 b = 40이다.\n5단계: 검산. b = 17이면 16_17 = 23, 254_17 = 2*289 + 85 + 4 = 667 = 23*29이다. b = 40이면 16_40 = 46, 254_40 = 3200 + 200 + 4 = 3404 = 46*74이다. 두 경우 모두 성립한다.\n6단계: 구하는 합은 17 + 40 = 57이다."
      },
      "en": {
        "prompt": "Find the sum of all integer bases b greater than 6 for which the base-b number 16_b divides the base-b number 254_b.",
        "hint": "Expand both numbers by place value, set d = b + 6, and rewrite 254_b in terms of d. Divisibility by d then reduces to d dividing a fixed integer.",
        "working": "Step 1: By place value, 16_b = b + 6 and 254_b = 2b^2 + 5b + 4. The largest digit used is 6, so b > 6.\nStep 2: Let d = b + 6, so b = d - 6. Then 2(d-6)^2 + 5(d-6) + 4 = 2d^2 - 19d + 46.\nStep 3: Since 2d^2 - 19d is a multiple of d, d divides 2d^2 - 19d + 46 exactly when d divides 46.\nStep 4: Because b > 6, d > 12. The positive divisors of 46 are 1, 2, 23, 46, and only 23 and 46 exceed 12. So b = 17 or b = 40.\nStep 5: Check. For b = 17, 16_17 = 23 and 254_17 = 2*289 + 85 + 4 = 667 = 23*29. For b = 40, 16_40 = 46 and 254_40 = 3200 + 200 + 4 = 3404 = 46*74. Both work.\nStep 6: The required sum is 17 + 40 = 57."
      },
      "zh-Hans": {
        "prompt": "求所有大于 6 的整数 b 之和,使得 b 进制数 16_b 能整除 b 进制数 254_b。",
        "hint": "先按位值展开两个数,再令 d = b + 6,把 254_b 用 d 表示。于是整除条件就化为 d 整除某个固定整数。",
        "working": "第 1 步:按位值展开,16_b = b + 6,254_b = 2b^2 + 5b + 4。所用数字中最大的是 6,所以 b > 6。\n第 2 步:令 d = b + 6,则 b = d - 6,于是 2(d-6)^2 + 5(d-6) + 4 = 2d^2 - 19d + 46。\n第 3 步:2d^2 - 19d 是 d 的倍数,所以 d 整除 2d^2 - 19d + 46 当且仅当 d 整除 46。\n第 4 步:由 b > 6 得 d > 12。46 的正约数为 1、2、23、46,其中大于 12 的只有 23 和 46,故 b = 17 或 b = 40。\n第 5 步:检验。b = 17 时,16_17 = 23,254_17 = 2*289 + 85 + 4 = 667 = 23*29。b = 40 时,16_40 = 46,254_40 = 3200 + 200 + 4 = 3404 = 46*74。两种情况都成立。\n第 6 步:所求之和为 17 + 40 = 57。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "area-ratio",
      "shoelace-formula",
      "vector"
    ],
    "answer": "420",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC의 변 AB 위에 두 점 D, E가 있어 AD = (1/5)AB, AE = (3/5)AB이고, 변 AC 위에 두 점 F, G가 있어 AF = (1/5)AC, AG = (3/5)AC이다. 사각형 DEGF의 넓이가 96이다. 점 P는 점 D를 점 G에 대하여 대칭이동한 점이고, 점 Q는 점 F를 점 E에 대하여 대칭이동한 점이다. 꼭짓점을 A, Q, B, C, P 순서로 잇는 오각형 AQBCP의 넓이를 구하시오.",
        "hint": "A를 원점으로 하고 벡터 AB, AC를 기저로 삼아 모든 점의 좌표를 (s, t) 꼴로 쓰세요. 먼저 공통각 A를 낀 삼각형의 넓이비로 삼각형 ABC의 넓이를 구한 뒤, 신발끈 공식을 쓰면 넓이비가 바로 나옵니다.",
        "working": "1단계: 삼각형 ABC의 넓이를 T라 하자. 각 A를 공유하는 삼각형의 넓이는 인접한 두 변의 길이의 곱에 비례하므로 [ADF] = (1/5)(1/5)T = T/25, [AEG] = (3/5)(3/5)T = 9T/25이다.\n2단계: 사각형 DEGF = [AEG] - [ADF] = 8T/25 = 96이므로 T = 300이다.\n3단계: A를 원점, AB, AC를 각각 (1,0), (0,1)로 하는 사선 좌표 (s, t)를 쓰자. 사선 좌표로의 변환은 넓이비와 중점 관계를 보존한다. 이때 D = (1/5, 0), E = (3/5, 0), F = (0, 1/5), G = (0, 3/5)이다.\n4단계: P = 2G - D = (-1/5, 6/5), Q = 2E - F = (6/5, -1/5)이다.\n5단계: 꼭짓점 A(0,0), Q(6/5,-1/5), B(1,0), C(0,1), P(-1/5,6/5)에 신발끈 공식을 적용한다. 이웃한 교차곱은 순서대로 0, 1/5, 1, 1/5, 0이고 합은 7/5이다. 반으로 나눈 넓이는 7/10인데, 같은 좌표계에서 삼각형 ABC는 1/2이므로 오각형의 넓이는 (7/10)/(1/2) = 7/5배, 즉 (7/5)T이다.\n6단계: 검산. Q는 직선 AB에서 C의 반대쪽으로 높이의 1/5만큼 떨어져 있으므로 [AQB] = T/5 = 60이고, 마찬가지로 [APC] = 60이다. 오각형은 ABC, AQB, APC로 겹침 없이 나뉘므로 300 + 60 + 60 = 420이다."
      },
      "en": {
        "prompt": "In triangle ABC, points D and E lie on side AB with AD = (1/5)AB and AE = (3/5)AB, and points F and G lie on side AC with AF = (1/5)AC and AG = (3/5)AC. Quadrilateral DEGF has area 96. Let P be the reflection of D across G, and let Q be the reflection of F across E. Find the area of pentagon AQBCP, whose vertices are joined in the order A, Q, B, C, P.",
        "hint": "Put A at the origin and use vectors AB and AC as a basis, writing every point as (s, t). First get [ABC] from the area ratios of triangles sharing angle A, then apply the shoelace formula in these coordinates to get a ratio.",
        "working": "Step 1: Let T = [ABC]. Triangles sharing angle A have areas proportional to the product of the two adjacent side lengths, so [ADF] = (1/5)(1/5)T = T/25 and [AEG] = (3/5)(3/5)T = 9T/25.\nStep 2: Then [DEGF] = [AEG] - [ADF] = 8T/25 = 96, so T = 300.\nStep 3: Use oblique coordinates (s, t) with A = (0,0), B = (1,0), C = (0,1). This affine change preserves area ratios and midpoint relations. Then D = (1/5, 0), E = (3/5, 0), F = (0, 1/5), G = (0, 3/5).\nStep 4: P = 2G - D = (-1/5, 6/5) and Q = 2E - F = (6/5, -1/5).\nStep 5: Apply the shoelace formula to A(0,0), Q(6/5,-1/5), B(1,0), C(0,1), P(-1/5,6/5). The consecutive cross products are 0, 1/5, 1, 1/5, 0, with sum 7/5. The area is 7/10 in these coordinates, where triangle ABC has area 1/2, so the pentagon is (7/10)/(1/2) = 7/5 times T.\nStep 6: Check. Q lies on the opposite side of AB from C, at 1/5 of C's distance from AB, so [AQB] = T/5 = 60; likewise [APC] = 60. The pentagon splits without overlap into ABC, AQB, APC, giving 300 + 60 + 60 = 420."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,点 D、E 在边 AB 上,AD = (1/5)AB,AE = (3/5)AB;点 F、G 在边 AC 上,AF = (1/5)AC,AG = (3/5)AC。四边形 DEGF 的面积为 96。设 P 为点 D 关于点 G 的对称点,Q 为点 F 关于点 E 的对称点。求按顶点顺序 A、Q、B、C、P 连成的五边形 AQBCP 的面积。",
        "hint": "以 A 为原点,取向量 AB、AC 为基底,把每个点写成 (s, t) 的形式。先用共角 A 的三角形面积比求出三角形 ABC 的面积,再在该坐标下用鞋带公式求面积比。",
        "working": "第 1 步:设 T 为三角形 ABC 的面积。共用角 A 的两个三角形,面积之比等于夹角两边长度乘积之比,所以 [ADF] = (1/5)(1/5)T = T/25,[AEG] = (3/5)(3/5)T = 9T/25。\n第 2 步:于是 [DEGF] = [AEG] - [ADF] = 8T/25 = 96,得 T = 300。\n第 3 步:采用斜坐标 (s, t),令 A = (0,0),B = (1,0),C = (0,1)。这一仿射变换保持面积比和中点关系。此时 D = (1/5, 0),E = (3/5, 0),F = (0, 1/5),G = (0, 3/5)。\n第 4 步:P = 2G - D = (-1/5, 6/5),Q = 2E - F = (6/5, -1/5)。\n第 5 步:对 A(0,0)、Q(6/5,-1/5)、B(1,0)、C(0,1)、P(-1/5,6/5) 用鞋带公式,相邻叉积依次为 0、1/5、1、1/5、0,和为 7/5。该坐标下五边形面积为 7/10,而三角形 ABC 的面积为 1/2,所以五边形面积是 T 的 (7/10)/(1/2) = 7/5 倍。\n第 6 步:检验。Q 与 C 位于直线 AB 的异侧,到 AB 的距离为 C 到 AB 距离的 1/5,故 [AQB] = T/5 = 60;同理 [APC] = 60。五边形可无重叠地分为 ABC、AQB、APC,面积为 300 + 60 + 60 = 420。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "multiset-permutations",
      "casework"
    ],
    "answer": "170",
    "version": {
      "ko": {
        "prompt": "서로 다른 학생 10명을 각각 X, Y, Z로 이름 붙은 세 개의 방 중 정확히 하나에 배정하려고 한다. 각 방에는 학생이 최소 2명, 최대 5명 들어가야 한다. 가능한 배정의 수를 N이라 할 때, N을 1000으로 나눈 나머지를 구하시오.",
        "hint": "먼저 방 X, Y, Z의 인원수 (x, y, z)로 가능한 순서쌍을 모두 찾으세요. 인원수가 정해지면 학생을 나누는 방법은 다항계수 10!/(x! y! z!)입니다.",
        "working": "1단계: 인원수 (x, y, z)는 2 이상 5 이하의 정수이고 합이 10이다. 최댓값이 5이면 나머지 두 수의 합이 5이고 각각 2 이상이므로 {2, 3}뿐이다. 최댓값이 4(5는 없음)이면 나머지 두 수의 합이 6이고 각각 2 이상 4 이하이므로 {2, 4} 또는 {3, 3}이다. 최댓값이 3 이하이면 합이 9 이하이므로 불가능하다. 따라서 인원수의 집합은 {2,3,5}, {2,4,4}, {3,3,4}뿐이다.\n2단계: 방에 이름이 있으므로 순서쌍의 개수는 {2,3,5}가 3! = 6가지, {2,4,4}가 3가지, {3,3,4}가 3가지이다.\n3단계: 각 순서쌍에서 배정의 수는 10!/(x! y! z!)이다. {2,3,5}: 3628800/1440 = 2520, {2,4,4}: 3628800/1152 = 3150, {3,3,4}: 3628800/864 = 4200.\n4단계: N = 6*2520 + 3*3150 + 3*4200 = 15120 + 9450 + 12600 = 37170이다.\n5단계: 검산. 각 경우에서 인원수가 정해지면 학생의 배정은 중복 없이 한 번씩만 세어지고, 허용되는 인원수 조합은 위 세 집합이 전부이다.\n6단계: 37170을 1000으로 나눈 나머지는 170이다."
      },
      "en": {
        "prompt": "Ten distinct students are each assigned to exactly one of three labeled rooms X, Y, and Z. Each room must receive at least 2 and at most 5 students. Let N be the number of possible assignments. Find the remainder when N is divided by 1000.",
        "hint": "First list every ordered triple (x, y, z) of room sizes that is allowed. Once the sizes are fixed, the number of ways to split the students is the multinomial coefficient 10!/(x! y! z!).",
        "working": "Step 1: The room sizes (x, y, z) are integers from 2 to 5 with sum 10. If the largest is 5, the other two sum to 5 and are each at least 2, so they are {2, 3}. If the largest is 4 (no 5), the other two sum to 6 and lie between 2 and 4, so they are {2, 4} or {3, 3}. If the largest is at most 3, the sum is at most 9, impossible. So the size multisets are {2,3,5}, {2,4,4}, {3,3,4}.\nStep 2: Rooms are labeled, so the number of ordered triples is 3! = 6 for {2,3,5}, 3 for {2,4,4}, and 3 for {3,3,4}.\nStep 3: For each ordered triple there are 10!/(x! y! z!) assignments. {2,3,5}: 3628800/1440 = 2520. {2,4,4}: 3628800/1152 = 3150. {3,3,4}: 3628800/864 = 4200.\nStep 4: N = 6*2520 + 3*3150 + 3*4200 = 15120 + 9450 + 12600 = 37170.\nStep 5: Check. Each assignment has exactly one size triple, so no assignment is counted twice, and the three multisets are the only allowed ones.\nStep 6: 37170 mod 1000 = 170."
      },
      "zh-Hans": {
        "prompt": "把 10 名互不相同的学生各分配到标有 X、Y、Z 的三个房间中的恰好一个。每个房间至少分到 2 名、至多分到 5 名学生。设分配方式的总数为 N,求 N 除以 1000 的余数。",
        "hint": "先列出所有允许的房间人数有序三元组 (x, y, z)。人数确定后,分配学生的方法数就是多项式系数 10!/(x! y! z!)。",
        "working": "第 1 步:房间人数 (x, y, z) 是 2 到 5 之间的整数,且和为 10。若最大值为 5,另外两数之和为 5 且各至少为 2,只能是 {2, 3}。若最大值为 4(没有 5),另外两数之和为 6 且都在 2 到 4 之间,只能是 {2, 4} 或 {3, 3}。若最大值至多为 3,则和至多为 9,不可能。所以人数的多重集只有 {2,3,5}、{2,4,4}、{3,3,4}。\n第 2 步:房间有标号,所以有序三元组的个数分别为:{2,3,5} 有 3! = 6 个,{2,4,4} 有 3 个,{3,3,4} 有 3 个。\n第 3 步:每个有序三元组对应 10!/(x! y! z!) 种分配。{2,3,5}:3628800/1440 = 2520;{2,4,4}:3628800/1152 = 3150;{3,3,4}:3628800/864 = 4200。\n第 4 步:N = 6*2520 + 3*3150 + 3*4200 = 15120 + 9450 + 12600 = 37170。\n第 5 步:检验。每种分配只对应唯一的人数三元组,不会重复计数,且允许的人数组合只有上述三类。\n第 6 步:37170 除以 1000 的余数为 170。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "diophantine-equation",
      "factoring",
      "counting-integers-in-a-range"
    ],
    "answer": "184",
    "version": {
      "ko": {
        "prompt": "-200 ≤ x ≤ 200이고 -120 ≤ y ≤ 180인 정수 순서쌍 (x, y) 중에서 10x^2 - 3xy - 18y^2 = 0을 만족하는 것의 개수를 구하시오.",
        "hint": "좌변을 두 일차식의 곱으로 인수분해하면 해가 두 직선 위에 놓입니다. 각 직선 위의 정수점을 매개변수로 나타내고, x와 y의 범위를 모두 만족하는 매개변수의 범위를 구하세요.",
        "working": "1단계: 10x^2 - 3xy - 18y^2 = (2x - 3y)(5x + 6y)이다. (전개하면 10x^2 + 12xy - 15xy - 18y^2이다.) 따라서 2x = 3y 또는 5x = -6y이다.\n2단계: 2x = 3y의 정수해는 (x, y) = (3t, 2t) (t는 정수)이다. x 조건에서 |3t| ≤ 200이므로 -66 ≤ t ≤ 66이고, y 조건에서 -120 ≤ 2t ≤ 180이므로 -60 ≤ t ≤ 90이다. 공통 범위는 -60 ≤ t ≤ 66이므로 127개이다.\n3단계: 5x = -6y의 정수해는 (x, y) = (6t, -5t)이다. x 조건에서 |6t| ≤ 200이므로 -33 ≤ t ≤ 33이고, y 조건에서 -120 ≤ -5t ≤ 180이므로 -36 ≤ t ≤ 24이다. 공통 범위는 -33 ≤ t ≤ 24이므로 58개이다.\n4단계: 두 직선은 기울기가 다르므로 원점에서만 만나고, 원점은 두 집합에 모두 한 번씩 들어 있다(t = 0).\n5단계: 포함배제로 127 + 58 - 1 = 184이다.\n6단계: 검산. (3, 2)에서 90 - 18 - 72 = 0, (6, -5)에서 360 + 90 - 450 = 0이다."
      },
      "en": {
        "prompt": "Find the number of ordered pairs of integers (x, y) with -200 ≤ x ≤ 200 and -120 ≤ y ≤ 180 such that 10x^2 - 3xy - 18y^2 = 0.",
        "hint": "Factor the left side into two linear factors, so the solutions lie on two lines. Parametrize the integer points on each line and find the parameter range satisfying both the x-bounds and the y-bounds.",
        "working": "Step 1: 10x^2 - 3xy - 18y^2 = (2x - 3y)(5x + 6y), since the expansion is 10x^2 + 12xy - 15xy - 18y^2. So 2x = 3y or 5x = -6y.\nStep 2: Integer solutions of 2x = 3y are (x, y) = (3t, 2t) for integer t. The x-bound gives |3t| ≤ 200, so -66 ≤ t ≤ 66. The y-bound gives -120 ≤ 2t ≤ 180, so -60 ≤ t ≤ 90. Together -60 ≤ t ≤ 66, which is 127 values.\nStep 3: Integer solutions of 5x = -6y are (x, y) = (6t, -5t). The x-bound gives |6t| ≤ 200, so -33 ≤ t ≤ 33. The y-bound gives -120 ≤ -5t ≤ 180, so -36 ≤ t ≤ 24. Together -33 ≤ t ≤ 24, which is 58 values.\nStep 4: The lines have different slopes, so they meet only at the origin, which appears once in each list (t = 0).\nStep 5: By inclusion-exclusion the count is 127 + 58 - 1 = 184.\nStep 6: Check: (3, 2) gives 90 - 18 - 72 = 0 and (6, -5) gives 360 + 90 - 450 = 0."
      },
      "zh-Hans": {
        "prompt": "求满足 -200 ≤ x ≤ 200、-120 ≤ y ≤ 180 且 10x^2 - 3xy - 18y^2 = 0 的整数有序数对 (x, y) 的个数。",
        "hint": "把左边分解为两个一次因式的乘积,解就落在两条直线上。用参数表示每条直线上的整点,再求同时满足 x 与 y 范围的参数范围。",
        "working": "第 1 步:10x^2 - 3xy - 18y^2 = (2x - 3y)(5x + 6y)(展开为 10x^2 + 12xy - 15xy - 18y^2)。所以 2x = 3y 或 5x = -6y。\n第 2 步:2x = 3y 的整数解为 (x, y) = (3t, 2t),t 为整数。由 x 的范围,|3t| ≤ 200,得 -66 ≤ t ≤ 66;由 y 的范围,-120 ≤ 2t ≤ 180,得 -60 ≤ t ≤ 90。合起来 -60 ≤ t ≤ 66,共 127 个。\n第 3 步:5x = -6y 的整数解为 (x, y) = (6t, -5t)。由 x 的范围,|6t| ≤ 200,得 -33 ≤ t ≤ 33;由 y 的范围,-120 ≤ -5t ≤ 180,得 -36 ≤ t ≤ 24。合起来 -33 ≤ t ≤ 24,共 58 个。\n第 4 步:两条直线斜率不同,只在原点相交,原点在两个列表中各出现一次(t = 0)。\n第 5 步:由容斥原理,总数为 127 + 58 - 1 = 184。\n第 6 步:检验:(3, 2) 代入得 90 - 18 - 72 = 0,(6, -5) 代入得 360 + 90 - 450 = 0。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "divisibility",
      "permutations",
      "casework"
    ],
    "answer": "504",
    "version": {
      "ko": {
        "prompt": "1, 2, 3, 4, 5, 6, 7을 각각 정확히 한 번씩 사용하여 만든 일곱 자리 양의 정수 중에서, 11의 배수이면서 5의 배수가 아닌 것의 개수를 구하시오.",
        "hint": "11의 배수 판정법을 쓰세요. 홀수 번째 자리 숫자의 합과 짝수 번째 자리 숫자의 합의 차가 11의 배수여야 합니다. 일곱 개 숫자의 합이 28임을 이용해 가능한 합의 분배를 먼저 정하세요.",
        "working": "1단계: 홀수 번째 자리(1, 3, 5, 7번째)의 숫자 합을 S1, 짝수 번째 자리(2, 4, 6번째)의 숫자 합을 S2라 하면 S1 + S2 = 28이고 S1 - S2가 11의 배수여야 한다. 합이 짝수이므로 S1 - S2도 짝수이고, 따라서 0 또는 ±22이다.\n2단계: S1 - S2 = ±22이면 S1 = 25 또는 3인데, 1부터 7까지 서로 다른 네 숫자의 합은 최소 10, 최대 22이므로 불가능하다. 따라서 S1 = S2 = 14이다.\n3단계: 짝수 번째 자리에 놓일 세 숫자의 합이 14인 집합 T를 구한다. 가장 큰 수가 7이면 나머지 합이 7이므로 {1,6}, {2,5}, {3,4}, 가장 큰 수가 6이면 나머지는 합 8, 6 미만인 {3,5}, 가장 큰 수가 5 이하이면 합이 최대 12이므로 불가능하다. 따라서 T = {1,6,7}, {2,5,7}, {3,4,7}, {3,5,6}의 4가지이다.\n4단계: 각 T마다 T의 숫자를 나열하는 방법이 3!, 나머지 네 숫자를 홀수 번째 자리에 나열하는 방법이 4!이므로 11의 배수는 4*3!*4! = 576개이다.\n5단계: 5의 배수이려면 일의 자리(7번째, 홀수 번째 자리)가 5여야 하므로 5가 T의 원소가 아니어야 한다. 이는 T = {1,6,7}, {3,4,7}일 때이다. 이때 7번째 자리가 5로 고정되고, 홀수 번째 자리의 나머지 세 숫자는 3!, T는 3!로 배열되어 각각 36개, 합쳐 72개이다.\n6단계: 구하는 개수는 576 - 72 = 504이다."
      },
      "en": {
        "prompt": "Using each of the digits 1, 2, 3, 4, 5, 6, 7 exactly once, form a seven-digit positive integer. How many such integers are divisible by 11 but not divisible by 5?",
        "hint": "Use the divisibility test for 11: the sums of digits in odd positions and in even positions must differ by a multiple of 11. Use the fact that all seven digits sum to 28 to decide how the sums can split.",
        "working": "Step 1: Let S1 be the sum of the digits in odd positions (1st, 3rd, 5th, 7th) and S2 the sum in even positions (2nd, 4th, 6th). Then S1 + S2 = 28 and S1 - S2 must be a multiple of 11. Since 28 is even, S1 - S2 is even, so it is 0 or ±22.\nStep 2: S1 - S2 = ±22 would give S1 = 25 or 3, but four distinct digits from 1 to 7 sum to between 10 and 22, so this is impossible. Hence S1 = S2 = 14.\nStep 3: Find the sets T of three digits for the even positions with sum 14. If the largest is 7, the other two sum to 7: {1,6}, {2,5}, {3,4}. If the largest is 6, the other two sum to 8 and are below 6: {3,5}. If the largest is at most 5, the sum is at most 12, impossible. So T is {1,6,7}, {2,5,7}, {3,4,7}, or {3,5,6}.\nStep 4: For each T, the digits of T can be arranged in 3! ways and the remaining four digits in the odd positions in 4! ways, so there are 4*3!*4! = 576 multiples of 11.\nStep 5: A multiple of 5 needs last digit 5, and position 7 is an odd position, so 5 must not be in T. That happens for T = {1,6,7} and {3,4,7}. Then the last digit is fixed as 5, the other three odd-position digits can be arranged in 3! ways, and T in 3! ways, giving 36 for each T, 72 in all.\nStep 6: The answer is 576 - 72 = 504."
      },
      "zh-Hans": {
        "prompt": "用数字 1、2、3、4、5、6、7 各恰好一次组成七位正整数。其中能被 11 整除但不能被 5 整除的数有多少个?",
        "hint": "用 11 的整除判别法:奇数位数字之和与偶数位数字之和的差必须是 11 的倍数。再利用七个数字之和为 28,先确定两组和的分配方式。",
        "working": "第 1 步:设奇数位(第 1、3、5、7 位)数字之和为 S1,偶数位(第 2、4、6 位)数字之和为 S2,则 S1 + S2 = 28,且 S1 - S2 是 11 的倍数。因 28 为偶数,S1 - S2 为偶数,故为 0 或 ±22。\n第 2 步:若 S1 - S2 = ±22,则 S1 = 25 或 3,但 1 到 7 中四个不同数字之和在 10 到 22 之间,不可能。所以 S1 = S2 = 14。\n第 3 步:求偶数位所取三个数字的集合 T,使其和为 14。最大数为 7 时,另两数和为 7:{1,6}、{2,5}、{3,4};最大数为 6 时,另两数和为 8 且小于 6:{3,5};最大数不超过 5 时和至多为 12,不可能。所以 T 为 {1,6,7}、{2,5,7}、{3,4,7}、{3,5,6}。\n第 4 步:对每个 T,T 中数字有 3! 种排法,其余四个数字排在奇数位有 4! 种排法,所以 11 的倍数共有 4*3!*4! = 576 个。\n第 5 步:5 的倍数要求末位为 5,而第 7 位是奇数位,所以 5 不能在 T 中,即 T = {1,6,7} 或 {3,4,7}。此时末位固定为 5,其余三个奇数位数字有 3! 种排法,T 有 3! 种排法,每个 T 得 36 个,共 72 个。\n第 6 步:所求个数为 576 - 72 = 504。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "trapezoid",
      "incircle-incenter-and-inradius",
      "pythagorean-theorem"
    ],
    "answer": "720",
    "version": {
      "ko": {
        "prompt": "이등변사다리꼴에 반지름이 6인 원이 네 변에 모두 접하도록 내접해 있고, 이 사다리꼴의 넓이는 288이다. 이 사다리꼴의 한 대각선의 길이를 d라 할 때, d²의 값을 구하시오.",
        "hint": "원이 평행한 두 밑변에 접하므로 높이는 지름과 같습니다. 내접원이 있는 사각형에서는 마주 보는 두 변의 길이의 합이 같다는 사실로 다리의 길이를 구하세요. 대각선의 가로 성분은 두 밑변 길이의 평균입니다.",
        "working": "1단계: 원이 평행한 두 밑변에 모두 접하므로 높이는 지름 2·6 = 12이다. 두 밑변의 길이를 a, b라 하면 넓이 조건 ½(a+b)·12 = 288에서 a+b = 48이다.\n2단계: 원에 외접하는 사각형에서는 마주 보는 두 변의 길이의 합이 같다. 따라서 두 다리의 길이의 합은 a+b = 48이다. 이등변사다리꼴이므로 다리의 길이는 각각 24이다.\n3단계: 존재 여부를 확인한다. 짧은 밑변의 끝에서 긴 밑변에 내린 수선에 대해, 밑변 쪽 가로 길이를 e라 하면 e = (a−b)/2이고 e² = 24² − 12² = 432, e = 12√3 ≈ 20.8 < 24이다. 따라서 a = 24+12√3, b = 24−12√3 > 0이 되어 조건을 만족하는 사다리꼴이 실제로 존재한다.\n4단계: 긴 밑변의 한 끝점을 원점 (0,0)으로 두면 반대편 끝점은 (a,0)이다. 이웃하지 않는 꼭짓점인 짧은 밑변의 먼 쪽 끝점은 (e+b, 12) = ((a+b)/2, 12) = (24, 12)이다. 따라서 대각선의 길이는 (0,0)에서 (24,12)까지의 거리이다.\n5단계: d² = 24² + 12² = 576 + 144 = 720이다.\n6단계: 검산한다. e + b = 12√3 + 24 − 12√3 = 24로 위의 가로 성분과 일치하고, 반지름은 높이의 절반인 6이며, 마주 보는 변의 합은 a+b = 48 = 24+24로 같다. 따라서 답은 720이다."
      },
      "en": {
        "prompt": "An isosceles trapezoid has a circle of radius 6 inscribed in it, tangent to all four sides, and the trapezoid has area 288. Let d be the length of a diagonal of the trapezoid. Find d².",
        "hint": "The circle touches both parallel bases, so the height equals the diameter. A quadrilateral with an inscribed circle has equal sums of opposite sides, which gives the leg length. The horizontal component of a diagonal is the average of the two bases.",
        "working": "Step 1: The circle is tangent to both parallel bases, so the height is 2·6 = 12. Let the bases be a and b. The area condition ½(a+b)·12 = 288 gives a+b = 48.\nStep 2: In a quadrilateral that has an inscribed circle, the sums of opposite sides are equal. So the two legs sum to a+b = 48. The trapezoid is isosceles, so each leg is 24.\nStep 3: Check that such a trapezoid exists. Let e = (a−b)/2 be the horizontal overhang of each leg. Then e² = 24² − 12² = 432, so e = 12√3 ≈ 20.8 < 24. Hence a = 24+12√3 and b = 24−12√3 > 0, and the trapezoid exists.\nStep 4: Put one endpoint of the longer base at the origin (0,0), so the other endpoint is (a,0). The far endpoint of the shorter base is (e+b, 12) = ((a+b)/2, 12) = (24, 12). So the diagonal runs from (0,0) to (24,12).\nStep 5: d² = 24² + 12² = 576 + 144 = 720.\nStep 6: Check: e + b = 12√3 + 24 − 12√3 = 24, matching the horizontal component. The inradius is half the height, which is 6. The opposite-side sums are a+b = 48 = 24+24. So the answer is 720."
      },
      "zh-Hans": {
        "prompt": "一个等腰梯形内接了一个半径为 6 的圆,该圆与梯形的四条边都相切,且梯形的面积为 288。设梯形的一条对角线长为 d,求 d² 的值。",
        "hint": "圆与两条平行的底边都相切,所以梯形的高等于圆的直径。有内切圆的四边形两组对边之和相等,由此可求腰长。对角线的水平分量等于两底边长的平均值。",
        "working": "第 1 步:圆与两条平行底边都相切,所以高为 2·6 = 12。设两底边长为 a、b,由面积条件 ½(a+b)·12 = 288 得 a+b = 48。\n第 2 步:有内切圆的四边形两组对边之和相等,所以两腰之和等于 a+b = 48。又梯形是等腰的,所以每条腰长为 24。\n第 3 步:验证这样的梯形存在。设 e = (a−b)/2 为每条腰向外伸出的水平长度,则 e² = 24² − 12² = 432,e = 12√3 ≈ 20.8 < 24。因此 a = 24+12√3,b = 24−12√3 > 0,梯形确实存在。\n第 4 步:把较长底边的一个端点放在原点 (0,0),则另一个端点为 (a,0)。较短底边远端的端点为 (e+b, 12) = ((a+b)/2, 12) = (24, 12)。所以这条对角线从 (0,0) 连到 (24,12)。\n第 5 步:d² = 24² + 12² = 576 + 144 = 720。\n第 6 步:检验:e + b = 12√3 + 24 − 12√3 = 24,与水平分量一致;内切圆半径是高的一半,即 6;对边之和 a+b = 48 = 24+24。所以答案是 720。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "basic-probability",
      "arrangements-with-restrictions",
      "casework"
    ],
    "answer": "182",
    "version": {
      "ko": {
        "prompt": "정수 1, 2, …, 10을 무작위로 순서 없는 5개의 쌍으로 나눈다. 가능한 모든 쌍 나누기는 같은 확률로 일어난다. 한 쌍의 두 수의 차가 1이면 그 쌍을 '가까운 쌍'이라 하자. 가까운 쌍이 하나도 없을 확률이 기약분수 m/n일 때, m+n의 값을 구하시오.",
        "hint": "전체 경우의 수는 945입니다. 가까운 쌍이 정확히 k개 '정해져 있는' 경우의 수를 k별로 나누어 세고, 포함-배제의 원리를 쓰세요. 서로소인 가까운 쌍 k개를 고르는 방법은 1부터 10까지를 늘어놓은 선에서 겹치지 않는 이웃 연결 k개를 고르는 것과 같습니다.",
        "working": "1단계: 10개의 수를 5쌍으로 나누는 방법의 수는 9·7·5·3·1 = 945이다.\n2단계: 포함-배제의 원리를 쓴다. k = 0, 1, …, 5에 대해, 서로 겹치지 않는 가까운 쌍 {i, i+1}을 k개 골라 고정하고 나머지 10−2k개를 임의로 짝짓는 경우의 수를 N_k라 하자. 겹치지 않는 가까운 쌍 k개를 고르는 방법은 9개의 이웃 연결 중 서로 이웃하지 않는 k개를 고르는 방법이므로 C(10−k, k)이다. 나머지를 짝짓는 방법은 (9−2k)!! = (9−2k)(7−2k)⋯1 (k = 5이면 1)이다.\n3단계: 값을 구한다. k=0: 1·945 = 945. k=1: 9·105 = 945. k=2: 28·15 = 420. k=3: 35·3 = 105. k=4: 15·1 = 15. k=5: 1·1 = 1.\n4단계: 가까운 쌍이 없는 경우의 수는 945 − 945 + 420 − 105 + 15 − 1 = 329이다.\n5단계: 확률은 329/945이다. 329 = 7·47, 945 = 7·135이고 47은 소수이며 135 = 3³·5이므로 기약분수는 47/135이다.\n6단계: 크기를 비교해 검산한다. 가까운 쌍의 기대 개수는 5·(9/45)=1이다. 평균이 1인 포아송 모형을 거칠게 참고하면 가까운 쌍이 0개일 확률은 e^−1≈0.368이고, 실제 확률 47/135≈0.348도 비슷한 크기이다. 이 근사는 검산용이며, 정확한 값은 포함-배제로 구했다. 따라서 m+n = 47+135 = 182이다."
      },
      "en": {
        "prompt": "The integers 1, 2, …, 10 are split at random into five unordered pairs, with all possible pairings equally likely. Call a pair close if its two numbers differ by 1. The probability that no pair is close is m/n in lowest terms. Find m+n.",
        "hint": "There are 945 pairings in total. Count by the number k of close pairs that are forced, and use inclusion–exclusion. Choosing k disjoint close pairs is the same as choosing k non-touching edges on a path through 1, 2, …, 10.",
        "working": "Step 1: The number of ways to split 10 numbers into 5 pairs is 9·7·5·3·1 = 945.\nStep 2: Use inclusion–exclusion by cases on k = 0, 1, …, 5. Let N_k be the number of ways to choose k pairwise disjoint close pairs {i, i+1}, fix them, and pair up the remaining 10−2k numbers arbitrarily. Choosing k disjoint close pairs means choosing k non-touching edges among the 9 edges of the path 1–2–…–10, which can be done in C(10−k, k) ways. The remaining numbers can be paired in (9−2k)!! = (9−2k)(7−2k)⋯1 ways (equal to 1 when k = 5).\nStep 3: Compute. k=0: 1·945 = 945. k=1: 9·105 = 945. k=2: 28·15 = 420. k=3: 35·3 = 105. k=4: 15·1 = 15. k=5: 1·1 = 1.\nStep 4: The number of pairings with no close pair is 945 − 945 + 420 − 105 + 15 − 1 = 329.\nStep 5: The probability is 329/945. Since 329 = 7·47 and 945 = 7·135, with 47 prime and 135 = 3³·5, the lowest form is 47/135.\nStep 6: A rough size check: the expected number of close pairs is 5·(9/45)=1. A Poisson model with mean 1 would roughly predict a probability e^−1≈0.368 of no close pairs, comparable to the exact 47/135≈0.348. This approximation is only a check; inclusion–exclusion gives the exact value. Thus m+n = 47+135 = 182."
      },
      "zh-Hans": {
        "prompt": "把整数 1, 2, …, 10 随机分成 5 个无序的数对,所有可能的分法等可能。若一个数对中两数之差为 1,则称该数对为“相邻对”。没有任何相邻对的概率化为最简分数 m/n,求 m+n 的值。",
        "hint": "总分法数为 945。按被指定的相邻对个数 k 分类计数,并使用容斥原理。选出 k 个互不相交的相邻对,等价于在 1, 2, …, 10 串成的路径上选出 k 条互不相接的边。",
        "working": "第 1 步:把 10 个数分成 5 个数对的方法数为 9·7·5·3·1 = 945。\n第 2 步:按 k = 0, 1, …, 5 分类,用容斥原理。设 N_k 为:选出 k 个两两不相交的相邻对 {i, i+1} 并固定,再把其余 10−2k 个数任意配对的方法数。选 k 个互不相交的相邻对,相当于在路径 1–2–…–10 的 9 条边中选出 k 条互不相接的边,共 C(10−k, k) 种。其余数的配对方法数为 (9−2k)!! = (9−2k)(7−2k)⋯1(k = 5 时为 1)。\n第 3 步:计算。k=0:1·945 = 945。k=1:9·105 = 945。k=2:28·15 = 420。k=3:35·3 = 105。k=4:15·1 = 15。k=5:1·1 = 1。\n第 4 步:没有相邻对的分法数为 945 − 945 + 420 − 105 + 15 − 1 = 329。\n第 5 步:概率为 329/945。因 329 = 7·47,945 = 7·135,47 是素数,135 = 3³·5,所以最简分数为 47/135。\n第 6 步：作数量级检验。相邻数对的期望个数为 5·(9/45)=1。粗略参考均值为 1 的泊松模型，0 个相邻数对的概率约为 e^−1≈0.368，与精确值 47/135≈0.348 接近。这个近似只用于检验；精确值由容斥原理得到。因此 m+n = 47+135 = 182。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "complex-number",
      "perpendicular-bisector",
      "tangent-line"
    ],
    "answer": "553",
    "version": {
      "ko": {
        "prompt": "실수 k에 대하여 복소수 z가 다음 두 방정식을 모두 만족한다고 하자.\n|z − 3k − ki| = 4, |z − 1| = |z − 7 − 8i|.\n이 연립방정식을 만족하는 복소수 z가 정확히 하나 존재하도록 하는 모든 실수 k의 값의 곱이 기약분수 m/n일 때, m+n의 값을 구하시오.",
        "hint": "z = x + yi로 놓으면 첫 식은 중심이 움직이는 원, 둘째 식은 두 점 1과 7+8i의 수직이등분선입니다. 원과 직선이 한 점에서만 만나려면 접해야 하므로 중심에서 직선까지의 거리가 반지름과 같아야 합니다.",
        "working": "1단계: z = x + yi로 놓는다. 첫 식은 (x − 3k)² + (y − k)² = 16, 즉 중심이 (3k, k)이고 반지름이 4인 원이다.\n2단계: 둘째 식을 제곱하면 (x−1)² + y² = (x−7)² + (y−8)²이다. 전개하면 −2x + 1 = −14x − 16y + 113이므로 12x + 16y = 112, 즉 3x + 4y = 28이다. 이것은 두 점 (1,0), (7,8)을 잇는 선분의 수직이등분선이고, 두 점이 서로 다르므로 직선이 잘 정의된다.\n3단계: 원과 직선의 교점이 정확히 하나일 조건은 접하는 것, 즉 중심에서 직선까지의 거리가 반지름과 같은 것이다. (거리가 4보다 크면 교점이 없고, 4보다 작으면 두 개이다.) 거리는 |3·3k + 4·k − 28|/√(3²+4²) = |13k − 28|/5이다.\n4단계: |13k − 28|/5 = 4에서 |13k − 28| = 20이므로 13k = 48 또는 13k = 8, 즉 k = 48/13 또는 k = 8/13이다.\n5단계: 곱은 (48/13)(8/13) = 384/169이다. 384 = 2⁷·3이고 169 = 13²이므로 기약분수이다.\n6단계: 검산한다. k = 48/13이면 13k − 28 = 20, k = 8/13이면 13k − 28 = −20이고 두 경우 모두 거리가 4이다. 따라서 m+n = 384+169 = 553이다."
      },
      "en": {
        "prompt": "For a real number k, suppose the complex number z satisfies both\n|z − 3k − ki| = 4 and |z − 1| = |z − 7 − 8i|.\nThe product of all real values of k for which this system has exactly one complex solution z is m/n in lowest terms. Find m+n.",
        "hint": "Write z = x + yi. The first equation is a circle with a moving center, and the second is the perpendicular bisector of the points 1 and 7+8i. A circle and a line meet in exactly one point only when they are tangent, so the distance from the center to the line must equal the radius.",
        "working": "Step 1: Write z = x + yi. The first equation is (x − 3k)² + (y − k)² = 16, a circle with center (3k, k) and radius 4.\nStep 2: Square the second equation: (x−1)² + y² = (x−7)² + (y−8)². Expanding gives −2x + 1 = −14x − 16y + 113, so 12x + 16y = 112, that is, 3x + 4y = 28. This is the perpendicular bisector of the distinct points (1,0) and (7,8), so it is a well-defined line.\nStep 3: A circle and a line meet in exactly one point exactly when they are tangent, so the distance from the center to the line equals the radius. (A distance greater than 4 gives no solution, and a distance less than 4 gives two.) The distance is |3·3k + 4·k − 28|/√(3²+4²) = |13k − 28|/5.\nStep 4: Setting |13k − 28|/5 = 4 gives |13k − 28| = 20, so 13k = 48 or 13k = 8, that is, k = 48/13 or k = 8/13.\nStep 5: The product is (48/13)(8/13) = 384/169. Since 384 = 2⁷·3 and 169 = 13², the fraction is in lowest terms.\nStep 6: Check: k = 48/13 gives 13k − 28 = 20 and k = 8/13 gives 13k − 28 = −20, and both give distance 4. So m+n = 384+169 = 553."
      },
      "zh-Hans": {
        "prompt": "设 k 为实数,复数 z 同时满足\n|z − 3k − ki| = 4 且 |z − 1| = |z − 7 − 8i|。\n使该方程组恰有一个复数解 z 的所有实数 k 的乘积为最简分数 m/n,求 m+n 的值。",
        "hint": "设 z = x + yi。第一个方程是圆心随 k 移动的圆,第二个方程是点 1 与 7+8i 连线的垂直平分线。圆与直线恰有一个交点当且仅当两者相切,即圆心到直线的距离等于半径。",
        "working": "第 1 步:设 z = x + yi。第一个方程为 (x − 3k)² + (y − k)² = 16,是圆心为 (3k, k)、半径为 4 的圆。\n第 2 步:把第二个方程平方,得 (x−1)² + y² = (x−7)² + (y−8)²。展开得 −2x + 1 = −14x − 16y + 113,所以 12x + 16y = 112,即 3x + 4y = 28。这是两个不同点 (1,0) 与 (7,8) 连线的垂直平分线,直线有确切定义。\n第 3 步:圆与直线恰有一个交点当且仅当相切,即圆心到直线的距离等于半径。(距离大于 4 时无解,小于 4 时有两个解。)距离为 |3·3k + 4·k − 28|/√(3²+4²) = |13k − 28|/5。\n第 4 步:令 |13k − 28|/5 = 4,得 |13k − 28| = 20,所以 13k = 48 或 13k = 8,即 k = 48/13 或 k = 8/13。\n第 5 步:乘积为 (48/13)(8/13) = 384/169。因 384 = 2⁷·3,169 = 13²,所以已是最简分数。\n第 6 步:检验:k = 48/13 时 13k − 28 = 20,k = 8/13 时 13k − 28 = −20,两种情形的距离都是 4。所以 m+n = 384+169 = 553。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "parabola",
      "transformation",
      "symmetry"
    ],
    "answer": "117",
    "version": {
      "ko": {
        "prompt": "포물선 y = x² − 3을 원점을 중심으로 반시계 방향으로 90° 회전시켜 새로운 포물선을 얻는다. 원래의 포물선과 회전한 포물선은 정확히 네 점에서 만난다. 이 네 점을 꼭짓점으로 하는 볼록사각형의 넓이를 A라 할 때, A²의 값을 구하시오.",
        "hint": "점 (x, y)를 90° 회전하면 (−y, x)가 됩니다. 회전한 포물선의 방정식을 구한 뒤 두 방정식을 더하고 인수분해하면 교점이 두 직선 위에 놓임을 알 수 있습니다.",
        "working": "1단계: 90° 반시계 회전은 (x, y) → (−y, x)이다. 원래 포물선 위의 점 (x, y)가 (X, Y) = (−y, x)로 가므로 y = −X, x = Y를 y = x² − 3에 넣으면 회전한 포물선은 X = 3 − Y²이다.\n2단계: 교점은 y = x² − 3과 x = 3 − y²를 동시에 만족한다. 두 식을 더하면 x + y = x² − y² = (x − y)(x + y)이므로 (x + y)(1 − x + y) = 0이다. 따라서 x + y = 0 또는 x = y + 1이다.\n3단계: x + y = 0이면 y = −x를 y = x² − 3에 넣어 x² + x − 3 = 0이고, 이때 x = 3 − y² = 3 − x²도 같은 식이다. 근은 x = (−1 ± √13)/2이다. s = (1+√13)/2로 두면 교점은 (−s, s)와 (s−1, −(s−1))이다. x = y + 1이면 y² + y − 2 = 0이므로 y = 1 또는 −2이고, 교점은 (2, 1), (−1, −2)이며 x = 3 − y²도 (2 = 3−1, −1 = 3−4) 성립한다.\n4단계: 이렇게 네 교점이 모두 구해졌다. 네 점은 각각 1사분면 (2,1), 2사분면 (−s, s), 3사분면 (−1,−2), 4사분면 (t, −t) (t = s−1)에 하나씩 있다. 대각선 y = x − 1 ((2,1)과 (−1,−2))과 y = −x ((−s,s)와 (t,−t))는 점 (1/2, −1/2)에서 두 선분의 내부에서 만나므로 이 네 점은 이 순서로 볼록사각형을 이룬다.\n5단계: 신발끈 공식에서 x_i·y_{i+1} − x_{i+1}·y_i의 합을 구한다. (2,1)→(−s,s): 2s + s = 3s. (−s,s)→(−1,−2): 2s + s = 3s. (−1,−2)→(t,−t): t + 2t = 3t. (t,−t)→(2,1): t + 2t = 3t. 합은 6s + 6t = 6(2s − 1) = 6√13이므로 A = ½·6√13 = 3√13이다.\n6단계: A² = 9·13 = 117이다. 수치 검산으로 s ≈ 2.3028일 때 합은 약 21.634이고 6√13 ≈ 21.633이다. 따라서 답은 117이다."
      },
      "en": {
        "prompt": "The parabola y = x² − 3 is rotated 90° counterclockwise about the origin to produce a new parabola. The original parabola and the rotated one meet at exactly four points. Let A be the area of the convex quadrilateral whose vertices are these four points. Find A².",
        "hint": "Rotating the point (x, y) by 90° gives (−y, x). Find the equation of the rotated parabola, then add the two equations and factor to see that the intersection points lie on two lines.",
        "working": "Step 1: A 90° counterclockwise rotation sends (x, y) to (−y, x). A point (x, y) on the original parabola goes to (X, Y) = (−y, x), so y = −X and x = Y. Substituting into y = x² − 3 shows the rotated parabola is X = 3 − Y².\nStep 2: An intersection point satisfies both y = x² − 3 and x = 3 − y². Adding gives x + y = x² − y² = (x − y)(x + y), so (x + y)(1 − x + y) = 0. Hence x + y = 0 or x = y + 1.\nStep 3: If y = −x, then x² + x − 3 = 0, and the second equation x = 3 − x² is the same equation. The roots are x = (−1 ± √13)/2. With s = (1+√13)/2, the points are (−s, s) and (s−1, −(s−1)). If x = y + 1, then y² + y − 2 = 0, so y = 1 or −2, giving (2, 1) and (−1, −2). The second equation x = 3 − y² also holds (2 = 3−1 and −1 = 3−4).\nStep 4: These are all four intersection points, one in each quadrant: (2,1), (−s, s), (−1,−2), (t, −t) with t = s−1. The diagonals y = x − 1 (through (2,1) and (−1,−2)) and y = −x (through (−s,s) and (t,−t)) meet at (1/2, −1/2), which lies inside both segments. So the points form a convex quadrilateral in this order.\nStep 5: Apply the shoelace formula, summing x_i·y_{i+1} − x_{i+1}·y_i. (2,1)→(−s,s): 2s + s = 3s. (−s,s)→(−1,−2): 2s + s = 3s. (−1,−2)→(t,−t): t + 2t = 3t. (t,−t)→(2,1): t + 2t = 3t. The sum is 6s + 6t = 6(2s − 1) = 6√13, so A = ½·6√13 = 3√13.\nStep 6: A² = 9·13 = 117. Numeric check: with s ≈ 2.3028 the sum is about 21.634, and 6√13 ≈ 21.633. So the answer is 117."
      },
      "zh-Hans": {
        "prompt": "把抛物线 y = x² − 3 绕原点逆时针旋转 90°,得到一条新的抛物线。原抛物线与旋转后的抛物线恰好交于四个点。设以这四个点为顶点的凸四边形的面积为 A,求 A² 的值。",
        "hint": "点 (x, y) 旋转 90° 后变为 (−y, x)。先求出旋转后抛物线的方程,再把两个方程相加并因式分解,可知交点落在两条直线上。",
        "working": "第 1 步:逆时针旋转 90° 把 (x, y) 变为 (−y, x)。原抛物线上的点 (x, y) 变为 (X, Y) = (−y, x),即 y = −X,x = Y,代入 y = x² − 3,得旋转后的抛物线为 X = 3 − Y²。\n第 2 步:交点同时满足 y = x² − 3 与 x = 3 − y²。两式相加得 x + y = x² − y² = (x − y)(x + y),所以 (x + y)(1 − x + y) = 0,即 x + y = 0 或 x = y + 1。\n第 3 步:若 y = −x,则 x² + x − 3 = 0,而第二个方程 x = 3 − x² 与之相同。根为 x = (−1 ± √13)/2。令 s = (1+√13)/2,得交点 (−s, s) 与 (s−1, −(s−1))。若 x = y + 1,则 y² + y − 2 = 0,y = 1 或 −2,得交点 (2, 1) 与 (−1, −2),且 x = 3 − y² 也成立(2 = 3−1,−1 = 3−4)。\n第 4 步:这就是全部四个交点,每个象限各一个:(2,1)、(−s, s)、(−1,−2)、(t, −t),其中 t = s−1。对角线 y = x − 1(过 (2,1) 与 (−1,−2))与 y = −x(过 (−s,s) 与 (t,−t))交于 (1/2, −1/2),该点在两条线段的内部,所以这四点按此顺序构成凸四边形。\n第 5 步:用鞋带公式,求 x_i·y_{i+1} − x_{i+1}·y_i 之和。(2,1)→(−s,s):2s + s = 3s。(−s,s)→(−1,−2):2s + s = 3s。(−1,−2)→(t,−t):t + 2t = 3t。(t,−t)→(2,1):t + 2t = 3t。总和为 6s + 6t = 6(2s − 1) = 6√13,所以 A = ½·6√13 = 3√13。\n第 6 步:A² = 9·13 = 117。数值检验:s ≈ 2.3028 时总和约为 21.634,而 6√13 ≈ 21.633。所以答案是 117。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "arrangements-with-restrictions",
      "multiplication-principle",
      "prime-factorization"
    ],
    "answer": "38",
    "version": {
      "ko": {
        "prompt": "3행 6열의 표를 숫자 1, 2, 3, 4, 5, 6으로 채우려 한다. 각 행에는 1부터 6까지의 숫자가 정확히 한 번씩 들어가고, 1·2열, 3·4열, 5·6열로 이루어진 세 개의 3×2 구역에도 각각 1부터 6까지의 숫자가 정확히 한 번씩 들어가야 한다. 이렇게 채우는 방법의 수를 N이라 하고, N = 2^a · 3^b · 5^c (a, b, c는 양의 정수)로 나타낼 때, 2a + 3b + 5c의 값을 구하시오.",
        "hint": "첫째 행은 6!가지입니다. 첫째 행에서 각 구역에 들어간 두 숫자를 한 묶음으로 보세요. 둘째 행에서 각 구역은 자기 묶음의 숫자를 쓸 수 없으므로 묶음 사이에서 숫자가 어떻게 이동하는지를 행렬로 정리하면 경우가 몇 개 안 됩니다. 셋째 행은 자동으로 정해집니다.",
        "working": "1단계: 첫째 행은 1~6의 순열이므로 6! = 720가지이다. 첫째 행에서 구역 1, 2, 3에 들어간 숫자의 쌍을 G1, G2, G3이라 하자(각 2개).\n2단계: 둘째 행에서 구역 j는 G_j의 숫자를 다시 쓸 수 없다(구역에 같은 숫자가 두 번 들어가므로). G_i의 숫자 중 구역 j로 가는 개수를 n_ij라 하면 n_ii = 0이고 각 행의 합과 열의 합이 모두 2이다. n12 = a라 두면 n13 = 2−a, n32 = 2−a, n31 = a, n21 = 2−a, n23 = a가 되어 a = 0, 1, 2이다.\n3단계: 각 a에 대해 G1, G2, G3에서 어느 숫자를 어디로 보낼지 정하는 방법은 각각 C(2, a)가지이므로 모두 합하면 C(2,0)³ + C(2,1)³ + C(2,2)³ = 1 + 8 + 1 = 10가지이다. 이어서 각 구역 안에서 두 숫자를 배열하는 방법이 (2!)³ = 8가지이다.\n4단계: 셋째 행에서 구역 j에 들어갈 두 숫자는 G_j와 둘째 행의 숫자를 제외한 나머지로 정해진다. 각 숫자는 첫째 행과 둘째 행에서 서로 다른 구역에 있으므로 정확히 한 구역의 남은 숫자에 속하고, 따라서 셋째 행도 1~6이 한 번씩 나오는 순열이 자동으로 된다. 각 구역 안의 배열이 (2!)³ = 8가지이다.\n5단계: 곱의 법칙으로 N = 720 · 10 · 8 · 8 = 460800이다. 720 = 2⁴·3²·5, 10 = 2·5, 64 = 2⁶이므로 N = 2¹¹·3²·5²이다.\n6단계: a = 11, b = 2, c = 2이므로 2a + 3b + 5c = 22 + 6 + 10 = 38이다. 검산으로 2¹¹·3²·5² = 2048·225 = 460800이다."
      },
      "en": {
        "prompt": "A 3×6 array (3 rows, 6 columns) is to be filled with the digits 1, 2, 3, 4, 5, 6 so that each row contains each of 1 through 6 exactly once, and each of the three 3×2 blocks formed by columns 1–2, columns 3–4, and columns 5–6 also contains each of 1 through 6 exactly once. Let N be the number of ways to fill the array, and write N = 2^a · 3^b · 5^c with a, b, c positive integers. Find 2a + 3b + 5c.",
        "hint": "The first row can be arranged in 6! ways. Group the two digits of the first row that lie in each block. In the second row each block cannot reuse its own group's digits, so record how digits move between groups in a small matrix; there are only a few cases. The third row is then forced up to order within blocks.",
        "working": "Step 1: The first row is a permutation of 1–6, so it can be filled in 6! = 720 ways. Let G1, G2, G3 be the pairs of digits that the first row puts in blocks 1, 2, 3 (two digits each).\nStep 2: In the second row, block j cannot reuse a digit of G_j, since a block must contain each digit exactly once. Let n_ij be the number of digits of G_i placed in block j in row 2. Then n_ii = 0 and every row sum and column sum is 2. Setting n12 = a gives n13 = 2−a, n32 = 2−a, n31 = a, n21 = 2−a, n23 = a, so a = 0, 1, 2.\nStep 3: For each a, choosing which digits of G1, G2, G3 go where can be done in C(2, a) ways for each group. In total this gives C(2,0)³ + C(2,1)³ + C(2,2)³ = 1 + 8 + 1 = 10 ways. Then the two digits in each block can be ordered in (2!)³ = 8 ways.\nStep 4: In row 3, the two digits for block j are forced: they are the ones not in G_j or in the row-2 digits of that block. Each digit lies in different blocks in rows 1 and 2, so it is among the leftover digits of exactly one block. Therefore row 3 automatically uses each of 1–6 once. The order within each block gives (2!)³ = 8 ways.\nStep 5: By the multiplication principle, N = 720 · 10 · 8 · 8 = 460800. Since 720 = 2⁴·3²·5, 10 = 2·5 and 64 = 2⁶, N = 2¹¹·3²·5².\nStep 6: So a = 11, b = 2, c = 2, and 2a + 3b + 5c = 22 + 6 + 10 = 38. Check: 2¹¹·3²·5² = 2048·225 = 460800."
      },
      "zh-Hans": {
        "prompt": "要用数字 1, 2, 3, 4, 5, 6 填满一个 3 行 6 列的表格,使每一行中 1 到 6 各出现恰好一次,并且由第 1–2 列、第 3–4 列、第 5–6 列构成的三个 3×2 区块中,每个区块里 1 到 6 也各出现恰好一次。设填法总数为 N,并写成 N = 2^a · 3^b · 5^c(a, b, c 为正整数),求 2a + 3b + 5c 的值。",
        "hint": "第一行有 6! 种排法。把第一行落在每个区块中的两个数字看作一组。第二行中每个区块不能再用本组的数字,用一个小矩阵记录数字在各组之间如何流动,情形很少。第三行则被唯一确定(仅区块内的顺序可变)。",
        "working": "第 1 步:第一行是 1–6 的一个排列,共 6! = 720 种。设 G1、G2、G3 分别为第一行落在区块 1、2、3 中的两个数字(各 2 个)。\n第 2 步:第二行中,区块 j 不能再使用 G_j 中的数字(否则该区块中同一数字出现两次)。设 n_ij 为 G_i 中在第二行进入区块 j 的数字个数,则 n_ii = 0,且每行之和、每列之和都等于 2。令 n12 = a,则 n13 = 2−a,n32 = 2−a,n31 = a,n21 = 2−a,n23 = a,故 a = 0, 1, 2。\n第 3 步:对每个 a,在 G1、G2、G3 中选出各去哪里的数字,每组有 C(2, a) 种,合计 C(2,0)³ + C(2,1)³ + C(2,2)³ = 1 + 8 + 1 = 10 种。然后每个区块内两个数字的顺序有 (2!)³ = 8 种。\n第 4 步:第三行中区块 j 的两个数字是确定的:即不在 G_j 中、也不在该区块第二行数字中的那两个。每个数字在第一、二行位于不同区块,因此恰好属于某一个区块的剩余数字,所以第三行自动是 1–6 各出现一次的排列。各区块内的顺序有 (2!)³ = 8 种。\n第 5 步:由乘法原理,N = 720 · 10 · 8 · 8 = 460800。因 720 = 2⁴·3²·5,10 = 2·5,64 = 2⁶,所以 N = 2¹¹·3²·5²。\n第 6 步:于是 a = 11,b = 2,c = 2,2a + 3b + 5c = 22 + 6 + 10 = 38。检验:2¹¹·3²·5² = 2048·225 = 460800。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "function",
      "quadratic",
      "vietas-formulas",
      "casework"
    ],
    "answer": "74",
    "version": {
      "ko": {
        "prompt": "함수 f를 정수 k에 대하여 4k−2 ≤ x < 4k+2 일 때 f(x) = x − 4k 로 정의한다. (즉 f는 주기가 4인 톱니파이다.) 곡선 y = f(x)와 포물선 x = 2y²은 유한 개의 점에서 만난다. 이 교점들의 y좌표의 합은 양의 정수 a, b, c에 대하여 (a − √b)/c 꼴로 나타낼 수 있다. 여기서 a와 c는 서로소이고 b는 제곱인수를 갖지 않는다. a + b + c의 값을 구하시오.",
        "hint": "교점에서 x = 2y²이고 y = x − 4k이므로, y는 2y² − y = 4k 를 만족해야 하며 y의 범위는 −2 ≤ y < 2입니다. 정수 k마다 이차방정식을 세우고, 두 근이 모두 구간 안에 있는지 따로 확인하세요.",
        "working": "1단계: (x, y)가 교점이면 y = f(x) ∈ [−2, 2)이고 어떤 정수 k에 대해 x = 4k + y입니다. x = 2y²이므로 2y² − y = 4k입니다. 역으로 y ∈ [−2, 2)이고 2y² − y = 4k (k는 정수)이면 x = 2y² = 4k + y ∈ [4k−2, 4k+2)이므로 f(x) = y가 되어 교점입니다. 따라서 교점은 −2 ≤ y < 2에서 h(y) = 2y² − y 가 4의 배수가 되는 y와 일대일로 대응합니다.\n2단계: h는 y = 1/4에서 최솟값 −1/8을 갖고, h(−2) = 10이며 h(2) = 6은 y = 2가 제외되므로 취해지지 않습니다. 따라서 h의 값의 범위는 [−1/8, 10]이고, 이 안의 4의 배수는 0, 4, 8, 즉 k = 0, 1, 2뿐입니다.\n3단계: k = 0이면 2y² − y = 0에서 y = 0, 1/2이고 둘 다 구간 안에 있으며 합은 1/2입니다. k = 1이면 2y² − y − 4 = 0에서 y = (1 ± √33)/4 ≈ 1.69, −1.19이고 둘 다 구간 안에 있습니다. 근과 계수의 관계로 합은 1/2입니다.\n4단계: k = 2이면 2y² − y − 8 = 0에서 y = (1 ± √65)/4입니다. (1 + √65)/4 ≈ 2.27은 y < 2를 만족하지 않아 제외됩니다. 실제로 1/4 ≤ y < 2에서 h는 증가하며 h < 6 < 8입니다. (1 − √65)/4 ≈ −1.77은 구간 안에 있어 유효합니다.\n5단계: 다른 k는 h의 값의 범위 [−1/8, 10]에 4k가 들어오지 않으므로 해가 없습니다. 경계 확인: y = 2나 y = −2가 근이 되려면 k = 3/2 또는 5/2여야 하는데 정수가 아니므로 경계 문제는 없습니다.\n6단계: y좌표의 합은 1/2 + 1/2 + (1 − √65)/4 = (5 − √65)/4입니다. a = 5, b = 65 = 5·13 (제곱인수 없음), c = 4이고 gcd(5, 4) = 1입니다. 교점은 모두 5개입니다. 따라서 a + b + c = 5 + 65 + 4 = 74입니다."
      },
      "en": {
        "prompt": "Define f on the reals by f(x) = x − 4k whenever 4k−2 ≤ x < 4k+2 for an integer k (so f is a sawtooth wave of period 4). The graph of y = f(x) meets the parabola x = 2y² in finitely many points. The sum of the y-coordinates of these intersection points can be written as (a − √b)/c, where a, b, c are positive integers, a and c are relatively prime, and b is not divisible by the square of any prime. Find a + b + c.",
        "hint": "At an intersection x = 2y² and y = x − 4k, so y must satisfy 2y² − y = 4k with −2 ≤ y < 2. For each integer k, set up the quadratic and check separately whether each of its two roots lies in the allowed interval.",
        "working": "Step 1: If (x, y) is an intersection, then y = f(x) ∈ [−2, 2) and x = 4k + y for some integer k. Since x = 2y², we get 2y² − y = 4k. Conversely, if y ∈ [−2, 2) and 2y² − y = 4k for an integer k, then x = 2y² = 4k + y ∈ [4k−2, 4k+2), so f(x) = y and the point is an intersection. So the intersections correspond one-to-one to the y in [−2, 2) for which h(y) = 2y² − y is a multiple of 4.\nStep 2: h has minimum −1/8 at y = 1/4, h(−2) = 10, and h(2) = 6 is not attained because y = 2 is excluded. So h takes values in [−1/8, 10], and the multiples of 4 there are 0, 4, 8, i.e. k = 0, 1, 2 only.\nStep 3: For k = 0, 2y² − y = 0 gives y = 0 and y = 1/2. Both are in the interval, and the sum is 1/2. For k = 1, 2y² − y − 4 = 0 gives y = (1 ± √33)/4 ≈ 1.69 and −1.19. Both are in the interval, and by Vieta the sum is 1/2.\nStep 4: For k = 2, 2y² − y − 8 = 0 gives y = (1 ± √65)/4. The root (1 + √65)/4 ≈ 2.27 violates y < 2 and is rejected. Indeed h is increasing on [1/4, 2) with h < 6 < 8. The root (1 − √65)/4 ≈ −1.77 lies in the interval and is valid.\nStep 5: No other k works, because 4k is outside [−1/8, 10]. Edge check: y = 2 or y = −2 would be a root only for k = 3/2 or 5/2, which are not integers, so the half-open endpoint causes no trouble.\nStep 6: The sum of the y-coordinates is 1/2 + 1/2 + (1 − √65)/4 = (5 − √65)/4. There are 5 intersection points. Here a = 5, b = 65 = 5·13 is squarefree, c = 4, and gcd(5, 4) = 1. So a + b + c = 5 + 65 + 4 = 74."
      },
      "zh-Hans": {
        "prompt": "设函数 f 对每个整数 k,当 4k−2 ≤ x < 4k+2 时定义 f(x) = x − 4k(即 f 是周期为 4 的锯齿波)。曲线 y = f(x) 与抛物线 x = 2y² 恰有有限个交点。这些交点的 y 坐标之和可以写成 (a − √b)/c,其中 a、b、c 为正整数,a 与 c 互素,且 b 不被任何素数的平方整除。求 a + b + c 的值。",
        "hint": "交点处 x = 2y² 且 y = x − 4k,所以 y 必须满足 2y² − y = 4k,并且 −2 ≤ y < 2。对每个整数 k 列出二次方程,并分别检查两个根是否落在允许的区间内。",
        "working": "第 1 步:若 (x, y) 是交点,则 y = f(x) ∈ [−2, 2),且存在整数 k 使 x = 4k + y。又 x = 2y²,故 2y² − y = 4k。反之,若 y ∈ [−2, 2) 且 2y² − y = 4k(k 为整数),则 x = 2y² = 4k + y ∈ [4k−2, 4k+2),于是 f(x) = y,该点是交点。因此交点与满足「h(y) = 2y² − y 是 4 的倍数」的 y ∈ [−2, 2) 一一对应。\n第 2 步:h 在 y = 1/4 处取最小值 −1/8,h(−2) = 10,而 h(2) = 6 因 y = 2 被排除而取不到。所以 h 的取值范围是 [−1/8, 10],其中 4 的倍数只有 0、4、8,即 k = 0, 1, 2。\n第 3 步:k = 0 时,2y² − y = 0,得 y = 0 与 y = 1/2,都在区间内,和为 1/2。k = 1 时,2y² − y − 4 = 0,得 y = (1 ± √33)/4 ≈ 1.69 与 −1.19,都在区间内,由韦达定理和为 1/2。\n第 4 步:k = 2 时,2y² − y − 8 = 0,得 y = (1 ± √65)/4。根 (1 + √65)/4 ≈ 2.27 不满足 y < 2,舍去。事实上 h 在 [1/4, 2) 上递增且 h < 6 < 8。根 (1 − √65)/4 ≈ −1.77 在区间内,有效。\n第 5 步:其他 k 使 4k 落在 [−1/8, 10] 之外,无解。边界检查:y = 2 或 y = −2 要成为根,需 k = 3/2 或 5/2,不是整数,所以半开端点不会造成问题。\n第 6 步:y 坐标之和为 1/2 + 1/2 + (1 − √65)/4 = (5 − √65)/4,共有 5 个交点。这里 a = 5,b = 65 = 5·13 无平方因子,c = 4,且 gcd(5, 4) = 1。所以 a + b + c = 5 + 65 + 4 = 74。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "inequality",
      "factoring",
      "triangle-area",
      "vector"
    ],
    "answer": "303",
    "version": {
      "ko": {
        "prompt": "음이 아닌 실수 x, y, z가 x + y + z = 60을 만족하고, 다음 두 부등식을 모두 만족한다.\nx² − y² < z(x − y), y² − z² < x(y − z).\n이를 만족하는 점 (x, y, z)들의 집합은 평면 x + y + z = 60 위에서 넓이가 유한한 영역이며, 그 넓이는 양의 정수 m, n (n은 제곱인수를 갖지 않음)에 대하여 m√n 꼴이다. m + n의 값을 구하시오.",
        "hint": "각 부등식의 좌변을 z(x−y)와 합쳐 인수분해하면 (x−y)(x+y−z)<0, (y−z)(y+z−x)<0 꼴의 곱이 됩니다. 두 곱이 모두 음수가 되는 부호 경우를 나누고, z = 60−x−y를 대입해 xy평면에서 영역을 구한 뒤 넓이에 √3을 곱하세요.",
        "working": "1단계: 인수분해하면 x² − y² − z(x−y) = (x−y)(x+y−z), y² − z² − x(y−z) = (y−z)(y+z−x)입니다. 따라서 조건은 (x−y)(x+y−z) < 0과 (y−z)(y+z−x) < 0입니다.\n2단계: z = 60 − x − y를 대입하면 x + y − z = x + y − (60 − x − y) = 2(x + y − 30)입니다. 따라서 첫째 조건은 (x−y)(x+y−30) < 0입니다. 또 y − z = x + 2y − 60, y + z − x = 60 − 2x이므로 둘째 조건은 (x + 2y − 60)(x − 30) > 0입니다. 정의역은 x ≥ 0, y ≥ 0, x + y ≤ 60 (z ≥ 0)입니다.\n3단계: 첫째 조건은 P1: x < y 이고 x + y > 30, 또는 P2: x > y 이고 x + y < 30입니다. 둘째 조건은 Q1: x > 30 이고 x + 2y > 60, 또는 Q2: x < 30 이고 x + 2y < 60입니다. 네 가지 조합을 봅니다.\n4단계: P1∩Q1은 y > x > 30이므로 x + y > 60이 되어 불가능합니다. P2∩Q1은 x > 30, x + y < 30에서 y < 0이 되어 불가능합니다. P1∩Q2는 직선 x + y = 30, x = y, x + 2y = 60으로 둘러싸인 삼각형이며 꼭짓점은 (0, 30), (15, 15), (20, 20)입니다. P2∩Q2는 y ≥ 0, y < x, x + y < 30인 삼각형이며 꼭짓점은 (0, 0), (30, 0), (15, 15)입니다. (x + 2y < 60, x < 30은 자동으로 성립합니다.)\n5단계: xy평면으로의 정사영 넓이는 각각 ½|(15)(−10) − (20)(−15)| = 75, ½·30·15 = 225입니다. 평면 x + y + z = 60의 법선과 z축이 이루는 각의 코사인이 1/√3이므로 실제 넓이는 정사영 넓이의 √3배입니다. (벡터로 확인: 점 (0,30,30)에서 (15,−15,0), (20,−10,−10)을 외적하면 (150,150,150), 크기 150√3이므로 넓이 75√3입니다. 다른 삼각형도 같은 방식으로 225√3입니다.)\n6단계: 두 삼각형은 서로 겹치지 않으므로 전체 넓이는 75√3 + 225√3 = 300√3입니다. 검산으로 시험점 (15, 5, 40)과 (35/3, 65/3, 80/3)이 두 조건을 만족함을 확인했습니다. m = 300, n = 3이므로 m + n = 303입니다."
      },
      "en": {
        "prompt": "Let x, y, z be nonnegative real numbers with x + y + z = 60 that satisfy both\nx² − y² < z(x − y) and y² − z² < x(y − z).\nThe set of such points (x, y, z) forms a region of finite area in the plane x + y + z = 60. Its area can be written as m√n, where m and n are positive integers and n is not divisible by the square of any prime. Find m + n.",
        "hint": "Move z(x−y) to the left and factor: the conditions become (x−y)(x+y−z) < 0 and (y−z)(y+z−x) < 0. Split into sign cases, substitute z = 60−x−y to work in the xy-plane, then multiply the projected area by √3.",
        "working": "Step 1: Factor: x² − y² − z(x−y) = (x−y)(x+y−z) and y² − z² − x(y−z) = (y−z)(y+z−x). The conditions are (x−y)(x+y−z) < 0 and (y−z)(y+z−x) < 0.\nStep 2: With z = 60 − x − y we get x + y − z = 2(x + y − 30), so the first condition is (x−y)(x+y−30) < 0. Also y − z = x + 2y − 60 and y + z − x = 60 − 2x, so the second condition is (x + 2y − 60)(x − 30) > 0. The domain is x ≥ 0, y ≥ 0, x + y ≤ 60 (this is z ≥ 0).\nStep 3: The first condition means P1: x < y and x + y > 30, or P2: x > y and x + y < 30. The second means Q1: x > 30 and x + 2y > 60, or Q2: x < 30 and x + 2y < 60. Check the four combinations.\nStep 4: P1∩Q1 would need y > x > 30, so x + y > 60, which is impossible. P2∩Q1 needs x > 30 and x + y < 30, so y < 0, which is impossible. P1∩Q2 is the triangle bounded by x + y = 30, x = y, x + 2y = 60, with vertices (0, 30), (15, 15), (20, 20). P2∩Q2 is the triangle y ≥ 0, y < x, x + y < 30 with vertices (0, 0), (30, 0), (15, 15). (The conditions x + 2y < 60 and x < 30 hold automatically there.)\nStep 5: The projected areas onto the xy-plane are ½|(15)(−10) − (20)(−15)| = 75 and ½·30·15 = 225. The unit normal of x + y + z = 60 makes cosine 1/√3 with the z-axis, so true area is √3 times projected area. Vector check: from (0,30,30), the edge vectors (15,−15,0) and (20,−10,−10) have cross product (150,150,150) of length 150√3, so the area is 75√3. The other triangle gives 225√3 the same way.\nStep 6: The triangles are disjoint, so the total area is 75√3 + 225√3 = 300√3. Check: the test points (15, 5, 40) and (35/3, 65/3, 80/3) satisfy both conditions. So m = 300, n = 3, and m + n = 303."
      },
      "zh-Hans": {
        "prompt": "设非负实数 x、y、z 满足 x + y + z = 60,并同时满足\nx² − y² < z(x − y),y² − z² < x(y − z)。\n满足条件的点 (x, y, z) 在平面 x + y + z = 60 上构成面积有限的区域,其面积可以写成 m√n,其中 m、n 为正整数,且 n 不被任何素数的平方整除。求 m + n 的值。",
        "hint": "把 z(x−y) 移到左边并因式分解,两个条件变为 (x−y)(x+y−z) < 0 与 (y−z)(y+z−x) < 0。按符号分情况讨论,代入 z = 60−x−y 在 xy 平面上求区域,再把投影面积乘以 √3。",
        "working": "第 1 步:因式分解:x² − y² − z(x−y) = (x−y)(x+y−z),y² − z² − x(y−z) = (y−z)(y+z−x)。条件即 (x−y)(x+y−z) < 0 且 (y−z)(y+z−x) < 0。\n第 2 步:代入 z = 60 − x − y,得 x + y − z = 2(x + y − 30),所以第一个条件为 (x−y)(x+y−30) < 0。又 y − z = x + 2y − 60,y + z − x = 60 − 2x,所以第二个条件为 (x + 2y − 60)(x − 30) > 0。定义域为 x ≥ 0,y ≥ 0,x + y ≤ 60(即 z ≥ 0)。\n第 3 步:第一个条件等价于 P1:x < y 且 x + y > 30,或 P2:x > y 且 x + y < 30。第二个条件等价于 Q1:x > 30 且 x + 2y > 60,或 Q2:x < 30 且 x + 2y < 60。检查四种组合。\n第 4 步:P1∩Q1 需要 y > x > 30,从而 x + y > 60,不可能。P2∩Q1 需要 x > 30 且 x + y < 30,于是 y < 0,不可能。P1∩Q2 是由 x + y = 30、x = y、x + 2y = 60 围成的三角形,顶点为 (0, 30)、(15, 15)、(20, 20)。P2∩Q2 是 y ≥ 0、y < x、x + y < 30 的三角形,顶点为 (0, 0)、(30, 0)、(15, 15)。(此时 x + 2y < 60 与 x < 30 自动成立。)\n第 5 步:它们在 xy 平面上的投影面积分别为 ½|(15)(−10) − (20)(−15)| = 75 和 ½·30·15 = 225。平面 x + y + z = 60 的单位法向量与 z 轴夹角的余弦为 1/√3,所以实际面积是投影面积的 √3 倍。向量验证:从 (0,30,30) 出发的两条边向量 (15,−15,0) 与 (20,−10,−10) 的叉积为 (150,150,150),模长 150√3,故面积为 75√3;另一个三角形同理为 225√3。\n第 6 步:两个三角形互不重叠,总面积为 75√3 + 225√3 = 300√3。检验:试验点 (15, 5, 40) 与 (35/3, 65/3, 80/3) 都满足两个条件。所以 m = 300,n = 3,m + n = 303。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "expected-value",
      "counting-regions",
      "casework"
    ],
    "answer": "277",
    "version": {
      "ko": {
        "prompt": "원판의 경계인 원 위에 세 점 V₁, V₂, V₃가 원을 길이가 같은 세 호로 나눈다. 세 선분 V₁V₂, V₂V₃, V₃V₁을 먼저 그린다. 그다음 28개의 현을 서로 독立적으로 그린다. 각 현은 원 위에서 두 점을 독립적으로 균등하게 무작위로 뽑되, 두 점이 서로 다른 호 위에 놓일 때까지 반복해서 뽑은 뒤 두 점을 이어 얻는다. 원판이 나뉘는 영역 개수의 기댓값을 구하시오.",
        "hint": "현을 하나씩 추가하면 영역은 (새 현이 기존 선분과 만나는 교점 수) + 1개 늘어납니다. 따라서 영역 수는 1 + (현의 수) + (교점 수)입니다. 기댓값의 선형성으로, 무작위 현이 삼각형 변과 만나는 횟수와 무작위 현 두 개가 서로 만날 확률을 호의 종류별로 나누어 구하세요.",
        "working": "1단계: 확률 1로 세 현이 한 점에서 만나지 않고 현이 V₁, V₂, V₃를 지나지 않는다. 이때 선분(현)을 하나 추가하면 영역은 (기존 선분과의 교점 수) + 1개 늘어난다. 삼각형 세 변은 원 위에서만 만나므로 삼각형만 그리면 영역은 1 + 3 = 4개이다. 따라서 영역 수 = 4 + 28 + (교점 수)이다.\n2단계: 무작위 현은 서로 다른 두 호에 끝점을 가진다. 호는 세 개이므로 호의 쌍은 3가지이고, 대칭성으로 각각 확률 1/3이다. 예를 들어 끝점이 V₁V₂ 호와 V₂V₃ 호에 있으면, 이 현은 V₁V₂와 V₂V₃의 끝점들을 갈라놓아 두 변과 만나고, V₃V₁과는 두 끝점이 같은 쪽에 있어 만나지 않는다. 어느 경우든 현은 삼각형의 변과 정확히 2번 만난다. 28개의 현이므로 56개의 교점이 생긴다.\n3단계: 무작위 현 두 개의 교차 확률을 구한다. (가) 두 현이 같은 호 쌍을 쓰면(확률 1/3) 각 호 안에서 두 끝점의 순서가 같은 방향일 때만 교차하므로 확률 1/2이다. (나) 다른 호 쌍을 쓰면(확률 2/3) 두 쌍은 정확히 한 호를 공유한다. 공유한 호 안의 두 끝점은 독립이고 균등하므로 그 순서가 대칭이며, 한 순서에서만 끝점이 엇갈려 교차하므로 확률 1/2이다. 따라서 어떤 두 무작위 현이든 교차 확률은 1/2이다.\n4단계: 무작위 현 쌍은 C(28, 2) = 378개이므로 기대 교점 수는 378·½ = 189이다. 전체 기대 교점 수는 56 + 189 = 245이다.\n5단계: 기대 영역 수는 4 + 28 + 245 = 277이다. 검산: 1 + (3 + 28) + 245 = 277로 같다. 따라서 답은 277이다."
      },
      "en": {
        "prompt": "On the boundary circle of a disk, three points V₁, V₂, V₃ divide the circle into three arcs of equal length. The three segments V₁V₂, V₂V₃, V₃V₁ are drawn first. Then 28 chords are drawn independently. Each chord is made by choosing two points independently and uniformly at random on the circle, repeating the choice until the two points lie on different arcs, and joining them. Find the expected number of regions into which the disk is divided.",
        "hint": "Adding a chord increases the region count by 1 plus the number of crossings with earlier segments, so regions = 1 + (number of chords) + (number of crossings). Use linearity of expectation: count how often a random chord meets the triangle, and find the probability that two random chords cross by splitting into cases by which arcs they use.",
        "working": "Step 1: With probability 1 no three chords are concurrent and no chord passes through V₁, V₂, V₃. Then adding a segment increases the region count by 1 plus its number of crossings with earlier segments. The triangle alone gives 1 + 3 = 4 regions, because its sides meet only on the circle. So regions = 4 + 28 + (number of crossings among the random chords and with the triangle).\nStep 2: A random chord has endpoints on two different arcs. There are 3 such pairs of arcs, each with probability 1/3 by symmetry. For example, if the endpoints lie on arcs V₁V₂ and V₂V₃, then the chord separates the endpoints of side V₁V₂ and of side V₂V₃, so it crosses both of them. Both its endpoints lie on the same side of V₃V₁, so it does not cross that side. In every case a random chord crosses the triangle exactly twice. The 28 chords give 56 crossings.\nStep 3: Probability that two random chords cross. (a) Same pair of arcs (probability 1/3): the chords cross exactly when the orders of the endpoints within the two arcs agree in direction, which has probability 1/2. (b) Different pairs of arcs (probability 2/3): the two pairs share exactly one arc. The two endpoints in the shared arc are independent and uniform, so their order is symmetric, and the chords interleave in exactly one of the two orders, so the probability is 1/2. Hence any two random chords cross with probability 1/2.\nStep 4: There are C(28, 2) = 378 pairs of random chords, giving an expected 378·½ = 189 crossings. The total expected number of crossings is 56 + 189 = 245.\nStep 5: The expected number of regions is 4 + 28 + 245 = 277. Check: 1 + (3 + 28) chords + 245 crossings = 277, the same count. So the answer is 277."
      },
      "zh-Hans": {
        "prompt": "在圆盘的边界圆上,三点 V₁、V₂、V₃ 把圆分成三段等长的弧。先画出三条线段 V₁V₂、V₂V₃、V₃V₁,然后再相互独立地画 28 条弦。每条弦的作法是:在圆上独立且均匀随机地取两点,若两点落在同一段弧上则重新取,直到两点落在不同的弧上,再把两点连成弦。求圆盘被分成的区域个数的期望值。",
        "hint": "每添加一条弦,区域数增加「该弦与已有线段的交点数 + 1」,所以区域数 = 1 + (弦的条数) + (交点数)。利用期望的线性性:计算一条随机弦与三角形相交的次数,再按所用的弧分情况求两条随机弦相交的概率。",
        "working": "第 1 步:以概率 1,没有三条弦共点,也没有弦经过 V₁、V₂、V₃。此时每添加一条线段,区域数增加「与已有线段的交点数 + 1」。三角形的三边只在圆上相遇,所以只画三角形时区域数为 1 + 3 = 4。因此区域数 = 4 + 28 + (随机弦之间及与三角形的交点总数)。\n第 2 步:随机弦的两个端点落在不同的两段弧上,弧的配对共 3 种,由对称性各有概率 1/3。例如端点分别在弧 V₁V₂ 与弧 V₂V₃ 上时,该弦把边 V₁V₂ 的两端点隔开,也把边 V₂V₃ 的两端点隔开,所以与这两条边相交;而边 V₃V₁ 的一侧同时含有该弦的两个端点,所以不相交。无论哪种情形,一条随机弦与三角形恰好相交 2 次。28 条弦共产生 56 个交点。\n第 3 步:两条随机弦相交的概率。(a) 使用相同的弧配对(概率 1/3):当两条弦在两段弧内端点的顺序方向一致时才相交,概率为 1/2。(b) 使用不同的弧配对(概率 2/3):两个配对恰好共用一段弧。共用弧上的两个端点独立且均匀,所以它们的先后顺序对称,且只有其中一种顺序使两条弦的端点交错,概率为 1/2。因此任意两条随机弦相交的概率都是 1/2。\n第 4 步:随机弦的配对数为 C(28, 2) = 378,期望交点数为 378·½ = 189。总期望交点数为 56 + 189 = 245。\n第 5 步:区域数的期望为 4 + 28 + 245 = 277。检验:1 + (3 + 28) 条弦 + 245 个交点 = 277,结果一致。所以答案为 277。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "law-of-cosines",
      "cyclic-quadrilateral",
      "transformation",
      "optimization"
    ],
    "answer": "95",
    "version": {
      "ko": {
        "prompt": "사각형 ABCD가 원에 내접하고 꼭짓점이 이 순서로 원 위에 놓여 있다. AB = 3, BC = 8, CD = 5, DA = 3이다. 평면 위의 점 X에 대하여 S(X) = XA + XB + XC + XD라 하자. S(X)의 최솟값은 서로소인 양의 정수 m, n에 대하여 m/n으로 나타낼 수 있다. m + n의 값을 구하시오.",
        "hint": "XA + XC ≥ AC, XB + XD ≥ BD임을 이용하세요. 등호가 동시에 성립하는 점이 있는지 확인해야 합니다. 두 대각선의 길이는 내접 사각형에서 마주 보는 각의 합이 180°라는 사실과 코사인법칙(또는 톨레미 정리)으로 구하세요.",
        "working": "1단계: 사각형이 원에 내접하므로 ∠B + ∠D = 180°이다. ∠B = θ라 하면 대각선 AC에 코사인법칙을 △ABC와 △ADC에 적용하여 AC² = 3² + 8² − 2·3·8·cosθ = 73 − 48cosθ, AC² = 3² + 5² + 2·3·5·cosθ = 34 + 30cosθ이다.\n2단계: 두 식을 같게 놓으면 73 − 48cosθ = 34 + 30cosθ에서 cosθ = 1/2이다. 따라서 AC² = 73 − 24 = 49, AC = 7이다. (△ABC에서 8, 3, 7이므로 삼각형이 성립한다.)\n3단계: 톨레미 정리에서 AC·BD = AB·CD + BC·DA = 3·5 + 8·3 = 39이므로 BD = 39/7이다. 검산: ∠A에 대해 코사인법칙으로 18 − 18cosA = 89 + 80cosA에서 cosA = −71/98이고 BD² = 18·169/98 = (39/7)²가 되어 일치한다. 또 △ABD에서 3, 3, 39/7 ≈ 5.57 < 6이므로 성립한다.\n4단계: 임의의 점 X에 대해 삼각부등식으로 XA + XC ≥ AC = 7, XB + XD ≥ BD = 39/7이다. 따라서 S(X) ≥ 7 + 39/7 = 88/7이다.\n5단계: 원에 내접하는 사각형 ABCD는 볼록이므로 두 대각선 AC, BD는 내부의 한 점 P에서 만난다. X = P이면 XA + XC = AC, XB + XD = BD가 동시에 성립하므로 하한이 달성된다. 따라서 최솟값은 88/7이다.\n6단계: 88과 7은 서로소이므로 m = 88, n = 7이고 m + n = 95이다."
      },
      "en": {
        "prompt": "Quadrilateral ABCD is inscribed in a circle, with its vertices in this order around the circle. Given AB = 3, BC = 8, CD = 5, DA = 3. For a point X in the plane let S(X) = XA + XB + XC + XD. The minimum value of S(X) can be written as m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Use XA + XC ≥ AC and XB + XD ≥ BD, and check whether both equalities can hold at the same point. Find the two diagonals using the fact that opposite angles of a cyclic quadrilateral sum to 180° together with the law of cosines (or Ptolemy's theorem).",
        "working": "Step 1: Since ABCD is cyclic, ∠B + ∠D = 180°. Let ∠B = θ. The law of cosines in triangles ABC and ADC gives AC² = 3² + 8² − 2·3·8·cosθ = 73 − 48cosθ and AC² = 3² + 5² + 2·3·5·cosθ = 34 + 30cosθ.\nStep 2: Equating, 73 − 48cosθ = 34 + 30cosθ, so cosθ = 1/2. Then AC² = 73 − 24 = 49 and AC = 7. (Triangle ABC has sides 3, 8, 7, which is valid.)\nStep 3: By Ptolemy's theorem, AC·BD = AB·CD + BC·DA = 3·5 + 8·3 = 39, so BD = 39/7. Check: the law of cosines at A gives 18 − 18cosA = 89 + 80cosA, so cosA = −71/98 and BD² = 18·169/98 = (39/7)², which agrees. Triangle ABD has sides 3, 3, 39/7 ≈ 5.57 < 6, so it is valid.\nStep 4: For any point X, the triangle inequality gives XA + XC ≥ AC = 7 and XB + XD ≥ BD = 39/7. Hence S(X) ≥ 7 + 39/7 = 88/7.\nStep 5: A cyclic quadrilateral ABCD is convex, so its diagonals AC and BD meet at an interior point P. For X = P both XA + XC = AC and XB + XD = BD hold at once, so the bound is attained. The minimum is 88/7.\nStep 6: Since gcd(88, 7) = 1, m = 88, n = 7, and m + n = 95."
      },
      "zh-Hans": {
        "prompt": "四边形 ABCD 内接于圆,顶点按此顺序排列在圆上。已知 AB = 3,BC = 8,CD = 5,DA = 3。对平面上的点 X,令 S(X) = XA + XB + XC + XD。S(X) 的最小值可以写成 m/n,其中 m、n 为互素的正整数。求 m + n 的值。",
        "hint": "利用 XA + XC ≥ AC 与 XB + XD ≥ BD,并检查两个等号能否在同一点同时成立。两条对角线的长度可由圆内接四边形对角互补以及余弦定理(或托勒密定理)求出。",
        "working": "第 1 步:因为 ABCD 内接于圆,所以 ∠B + ∠D = 180°。设 ∠B = θ,对 △ABC 与 △ADC 分别用余弦定理:AC² = 3² + 8² − 2·3·8·cosθ = 73 − 48cosθ,AC² = 3² + 5² + 2·3·5·cosθ = 34 + 30cosθ。\n第 2 步:令两式相等,73 − 48cosθ = 34 + 30cosθ,得 cosθ = 1/2。于是 AC² = 73 − 24 = 49,AC = 7。(△ABC 的三边为 3、8、7,可以构成三角形。)\n第 3 步:由托勒密定理,AC·BD = AB·CD + BC·DA = 3·5 + 8·3 = 39,所以 BD = 39/7。检验:在顶点 A 处用余弦定理得 18 − 18cosA = 89 + 80cosA,故 cosA = −71/98,BD² = 18·169/98 = (39/7)²,与上面一致。△ABD 的三边为 3、3、39/7 ≈ 5.57 < 6,可以构成三角形。\n第 4 步:对任意点 X,由三角不等式 XA + XC ≥ AC = 7,XB + XD ≥ BD = 39/7,所以 S(X) ≥ 7 + 39/7 = 88/7。\n第 5 步:圆内接四边形 ABCD 是凸四边形,所以对角线 AC 与 BD 相交于内部一点 P。取 X = P 时,XA + XC = AC 与 XB + XD = BD 同时成立,下界可以取到。所以最小值为 88/7。\n第 6 步:gcd(88, 7) = 1,所以 m = 88,n = 7,m + n = 95。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "modular-arithmetic",
      "perfect-power",
      "recursive-counting"
    ],
    "answer": "481",
    "version": {
      "ko": {
        "prompt": "N을 1 ≤ a, b, c ≤ 3⁸을 만족하는 양의 정수의 순서쌍 (a, b, c) 중에서 a² + b² + c²이 3⁸의 배수인 것의 개수라 하자. N을 1000으로 나눈 나머지를 구하시오.",
        "hint": "제곱수를 3으로 나눈 나머지는 0 또는 1뿐입니다. 세 수가 모두 3의 배수인 경우와 모두 3의 배수가 아닌 경우로 나누세요. 3의 배수가 아닌 경우는 제곱근의 개수(헨젤 보조정리 방식)로 세고, 모두 3의 배수인 경우는 3을 묶어 낸 뒤 더 작은 지수의 같은 문제로 줄이세요.",
        "working": "1단계: 1부터 3⁸까지의 수는 3⁸을 법으로 하는 완전잉여계를 이룬다. T(k)를 3ᵏ을 법으로 하는 잉여류의 순서삼중쌍 (a, b, c) 중 a² + b² + c² ≡ 0 (mod 3ᵏ)인 것의 개수라 하면 N = T(8)이다.\n2단계: 3의 배수가 아닌 수의 제곱은 3으로 나눈 나머지가 1이고, 3의 배수의 제곱은 0이다. 세 제곱의 합이 3의 배수이려면 3의 배수가 아닌 수의 개수가 0 또는 3이어야 한다. (1개나 2개이면 합이 1 또는 2 mod 3이다.)\n3단계: 세 수가 모두 3의 배수가 아닌 경우(k ≥ 1): a, b를 3ᵏ과 서로소인 잉여류에서 고르는 방법은 (2·3ᵏ⁻¹)²가지이다. 이때 −(a² + b²) ≡ −2 ≡ 1 (mod 3)이고, 3ᵏ과 서로소인 수가 제곱수 잉여가 될 필요충분조건은 3으로 나눈 나머지가 1인 것이며 제곱근은 정확히 2개이다. 따라서 c는 2가지이고 이 경우의 수는 8·3²ᵏ⁻²이다.\n4단계: 세 수가 모두 3의 배수인 경우(k ≥ 2): a = 3a′, b = 3b′, c = 3c′ (a′, b′, c′은 3ᵏ⁻¹을 법으로 하는 잉여류)라 하면 조건은 a′² + b′² + c′² ≡ 0 (mod 3ᵏ⁻²)이다. 3ᵏ⁻²을 법으로 하는 각 잉여류는 3ᵏ⁻¹ 법에서 3개씩 올림되므로 개수는 3³·T(k − 2) = 27T(k − 2)이다. 따라서 k ≥ 2에서 T(k) = 8·3²ᵏ⁻² + 27T(k − 2)이고 T(0) = 1이다.\n5단계: 계산하면 T(2) = 8·9 + 27·1 = 99, T(4) = 8·3⁶ + 27·99 = 5832 + 2673 = 8505, T(6) = 8·3¹⁰ + 27·8505 = 472392 + 229635 = 702027, T(8) = 8·3¹⁴ + 27·702027 = 38263752 + 18954729 = 57218481이다. 검산으로 T(2) = 99는 9를 법으로 한 제곱수 0, 1, 4, 7을 직접 따져 얻은 값(3의 배수가 아닌 경우 72, 모두 3의 배수 27)과 일치한다.\n6단계: N = 57218481이므로 1000으로 나눈 나머지는 481이다."
      },
      "en": {
        "prompt": "Let N be the number of ordered triples (a, b, c) of positive integers with 1 ≤ a, b, c ≤ 3⁸ such that a² + b² + c² is divisible by 3⁸. Find the remainder when N is divided by 1000.",
        "hint": "A square leaves remainder 0 or 1 mod 3. Split into the case where all three numbers are multiples of 3 and the case where none is. Count the second case by counting square roots (Hensel-style lifting), and reduce the first case to the same problem with a smaller exponent by factoring out 3.",
        "working": "Step 1: The integers 1 to 3⁸ form a complete residue system mod 3⁸. Let T(k) be the number of ordered triples (a, b, c) of residues mod 3ᵏ with a² + b² + c² ≡ 0 (mod 3ᵏ). Then N = T(8).\nStep 2: A square of a non-multiple of 3 is 1 mod 3, and a square of a multiple of 3 is 0. For the sum of three squares to be divisible by 3, the number of non-multiples of 3 must be 0 or 3. (One or two of them give sum 1 or 2 mod 3.)\nStep 3: No multiples of 3 (k ≥ 1): choose a and b among the residues coprime to 3ᵏ in (2·3ᵏ⁻¹)² ways. Then −(a² + b²) ≡ −2 ≡ 1 (mod 3). A unit mod 3ᵏ is a square exactly when it is 1 mod 3, and then it has exactly 2 square roots. So c has 2 choices, and this case contributes 8·3²ᵏ⁻².\nStep 4: All multiples of 3 (k ≥ 2): write a = 3a′, b = 3b′, c = 3c′ with a′, b′, c′ residues mod 3ᵏ⁻¹. The condition becomes a′² + b′² + c′² ≡ 0 (mod 3ᵏ⁻²). Each residue mod 3ᵏ⁻² has 3 lifts mod 3ᵏ⁻¹, so the count is 3³·T(k − 2) = 27T(k − 2). Hence for k ≥ 2, T(k) = 8·3²ᵏ⁻² + 27T(k − 2), with T(0) = 1.\nStep 5: Compute T(2) = 8·9 + 27·1 = 99, T(4) = 8·3⁶ + 27·99 = 5832 + 2673 = 8505, T(6) = 8·3¹⁰ + 27·8505 = 472392 + 229635 = 702027, T(8) = 8·3¹⁴ + 27·702027 = 38263752 + 18954729 = 57218481. Check: T(2) = 99 agrees with a direct count using the squares 0, 1, 4, 7 mod 9 (72 triples with no multiple of 3, and 27 with all multiples of 3).\nStep 6: N = 57218481, so the remainder mod 1000 is 481."
      },
      "zh-Hans": {
        "prompt": "设 N 为满足 1 ≤ a, b, c ≤ 3⁸ 的正整数有序三元组 (a, b, c) 的个数,其中要求 a² + b² + c² 能被 3⁸ 整除。求 N 除以 1000 的余数。",
        "hint": "平方数除以 3 的余数只能是 0 或 1。分成「三个数都是 3 的倍数」与「三个数都不是 3 的倍数」两种情形。后一种情形用平方根的个数(亨泽尔提升的思路)来数,前一种情形提出因子 3 后化为指数更小的同类问题。",
        "working": "第 1 步:1 到 3⁸ 的整数构成模 3⁸ 的完全剩余系。设 T(k) 为模 3ᵏ 的剩余类有序三元组 (a, b, c) 中满足 a² + b² + c² ≡ 0 (mod 3ᵏ) 的个数,则 N = T(8)。\n第 2 步:不是 3 的倍数的数,其平方模 3 余 1;3 的倍数的平方模 3 余 0。三个平方之和被 3 整除,要求非 3 的倍数的个数为 0 或 3(个数为 1 或 2 时,和模 3 余 1 或 2)。\n第 3 步:三个数都不是 3 的倍数(k ≥ 1):a、b 在与 3ᵏ 互素的剩余类中选取,有 (2·3ᵏ⁻¹)² 种。此时 −(a² + b²) ≡ −2 ≡ 1 (mod 3)。模 3ᵏ 的单位当且仅当模 3 余 1 时是平方剩余,且恰有 2 个平方根。所以 c 有 2 种选法,该情形共 8·3²ᵏ⁻² 个。\n第 4 步:三个数都是 3 的倍数(k ≥ 2):设 a = 3a′,b = 3b′,c = 3c′,其中 a′、b′、c′ 是模 3ᵏ⁻¹ 的剩余类。条件化为 a′² + b′² + c′² ≡ 0 (mod 3ᵏ⁻²)。模 3ᵏ⁻² 的每个剩余类在模 3ᵏ⁻¹ 下有 3 个提升,所以个数为 3³·T(k − 2) = 27T(k − 2)。因此 k ≥ 2 时 T(k) = 8·3²ᵏ⁻² + 27T(k − 2),且 T(0) = 1。\n第 5 步:计算得 T(2) = 8·9 + 27·1 = 99,T(4) = 8·3⁶ + 27·99 = 5832 + 2673 = 8505,T(6) = 8·3¹⁰ + 27·8505 = 472392 + 229635 = 702027,T(8) = 8·3¹⁴ + 27·702027 = 38263752 + 18954729 = 57218481。检验:T(2) = 99 与直接用模 9 的平方值 0、1、4、7 计数的结果一致(不含 3 的倍数的有 72 组,三个都是 3 的倍数的有 27 组)。\n第 6 步:N = 57218481,除以 1000 的余数为 481。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2025 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
