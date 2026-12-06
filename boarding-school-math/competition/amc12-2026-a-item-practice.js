// GFIELD-authored, item-specific practice linked to AMC 12A 2026 questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "percentage",
      "fraction"
    ],
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "어떤 공연 안내문에 '입장권 총액에는 기본 요금의 35%에 해당하는 예매 수수료가 포함되어 있습니다.'라고 적혀 있습니다. 관객이 실제로 내는 총액 중 예매 수수료가 차지하는 비율은 몇 %입니까? 가장 가까운 정수로 답하시오.",
        "hint": "수수료는 기본 요금을 기준으로 한 35%이지만, 구하는 비율의 기준은 총액입니다. 기본 요금을 문자나 100으로 놓고 총액부터 구해 보세요.",
        "working": "기본 요금을 100이라 하면 수수료는 35이므로 총액은 100 + 35 = 135입니다.\n구하는 비율의 기준은 총액이므로 수수료 ÷ 총액 = 35/135 = 7/27입니다.\n7/27 = 0.25925… 이므로 약 25.9%입니다.\n가장 가까운 정수로 반올림하면 26%입니다.\n검산: 총액의 26%는 135 × 0.26 = 35.1로 수수료 35와 거의 같습니다."
      },
      "en": {
        "prompt": "A concert notice states that the total ticket cost includes a booking fee equal to 35% of the base price. To the nearest whole number, what percent of the total amount a customer pays is the booking fee?",
        "hint": "The 35% is measured against the base price, but the percentage you want is measured against the total. Start by choosing a convenient base price, such as 100, and find the total.",
        "working": "Let the base price be 100. The booking fee is 35, so the total is 100 + 35 = 135.\nThe wanted percentage uses the total as its reference, so the ratio is 35/135 = 7/27.\n7/27 = 0.25925..., which is about 25.9%.\nRounded to the nearest whole number, this is 26%.\nCheck: 26% of 135 is 35.1, which is very close to the fee of 35."
      },
      "zh-Hans": {
        "prompt": "某场音乐会的告示写明：票款总额包含按基本票价的35%收取的订票费。顾客实际支付的总额中，订票费占百分之几？答案精确到最接近的整数。",
        "hint": "35%是以基本票价为基准，而所求的百分比是以总额为基准。可先把基本票价设为100，求出总额。",
        "working": "设基本票价为100，则订票费为35，总额为100 + 35 = 135。\n所求百分比以总额为基准，故比值为35/135 = 7/27。\n7/27 = 0.25925…，约为25.9%。\n四舍五入到最接近的整数，得26%。\n检验：135的26%为35.1，与订票费35非常接近。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "similarity",
      "triangle-area",
      "square-geometry"
    ],
    "answer": "24",
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 24인 정사각형 PQRS가 있습니다(꼭짓점은 P, Q, R, S 순서). 변 QR 위의 점 M은 QM = 8을 만족합니다. 선분 PM과 대각선 QS가 만나는 점을 F라 할 때, 삼각형 QMF의 넓이를 구하시오.",
        "hint": "QM과 PS는 평행합니다. 이로부터 닮은 두 삼각형을 찾아 닮음비를 구하고, 점 F에서 변 QR까지의 거리를 알아내 보세요.",
        "working": "QM ∥ PS이므로 삼각형 QFM과 삼각형 SFP는 닮음이고, 닮음비는 QM : SP = 8 : 24 = 1 : 3입니다.\n따라서 F에서 직선 QR까지의 거리와 F에서 직선 PS까지의 거리의 비도 1 : 3입니다.\n두 평행선 QR, PS 사이의 거리는 24이므로 F에서 QR까지의 거리는 24 × 1/4 = 6입니다.\n삼각형 QMF의 밑변을 QM = 8, 높이를 6으로 하면 넓이는 (1/2) × 8 × 6 = 24입니다.\n검산: P(0,0), Q(24,0), M(24,8)로 놓으면 PM: y = x/3, QS: x + y = 24이므로 F(18,6)이고, F에서 QR(x=24)까지의 거리 6이 일치합니다."
      },
      "en": {
        "prompt": "Square PQRS has side length 24, with vertices labeled in order P, Q, R, S. Point M lies on side QR with QM = 8. Segment PM meets diagonal QS at F. Find the area of triangle QMF.",
        "hint": "Segments QM and PS are parallel. Use this to find two similar triangles, determine their ratio, and then work out how far F is from side QR.",
        "working": "Since QM ∥ PS, triangles QFM and SFP are similar with ratio QM : SP = 8 : 24 = 1 : 3.\nSo the distances from F to line QR and to line PS are also in the ratio 1 : 3.\nThe parallel lines QR and PS are 24 apart, so the distance from F to QR is 24 × 1/4 = 6.\nTaking QM = 8 as the base and 6 as the height, the area of triangle QMF is (1/2) × 8 × 6 = 24.\nCheck: with P(0,0), Q(24,0), M(24,8), line PM is y = x/3 and line QS is x + y = 24, giving F(18,6); its distance 6 from x = 24 agrees."
      },
      "zh-Hans": {
        "prompt": "正方形PQRS的边长为24（顶点按P、Q、R、S顺序排列）。点M在边QR上，且QM = 8。线段PM与对角线QS相交于点F。求三角形QMF的面积。",
        "hint": "QM与PS平行。利用这一点找出两个相似三角形，求出相似比，再求点F到边QR的距离。",
        "working": "因为QM ∥ PS，所以三角形QFM与三角形SFP相似，相似比为QM : SP = 8 : 24 = 1 : 3。\n因此F到直线QR的距离与F到直线PS的距离之比也是1 : 3。\n平行线QR与PS之间的距离为24，故F到QR的距离为24 × 1/4 = 6。\n以QM = 8为底、6为高，三角形QMF的面积为(1/2) × 8 × 6 = 24。\n检验：设P(0,0)、Q(24,0)、M(24,8)，则PM：y = x/3，QS：x + y = 24，得F(18,6)，F到x = 24的距离为6，与上面一致。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "angle-sum",
      "mean"
    ],
    "answer": "24",
    "version": {
      "ko": {
        "prompt": "어떤 다각형의 내각 중 정확히 3분의 2는 각각 150°이고, 나머지 3분의 1은 각각 195°입니다. 이 다각형의 변의 수를 구하시오.",
        "hint": "변의 수를 n이라 하고, 내각 n개의 평균 크기를 구하세요. n각형의 내각의 합은 180°(n − 2)입니다.",
        "working": "변의 수를 n이라 하면 내각은 n개이고, 그중 2n/3개는 150°, n/3개는 195°입니다.\n내각의 합은 (2n/3)·150 + (n/3)·195 = 100n + 65n = 165n입니다.\n한편 n각형의 내각의 합은 180(n − 2)이므로 180(n − 2) = 165n입니다.\n정리하면 15n = 360, 즉 n = 24입니다.\n검산: 150°가 16개, 195°가 8개이므로 합은 2400 + 1560 = 3960이고, 180 × 22 = 3960과 같습니다."
      },
      "en": {
        "prompt": "Exactly two-thirds of the interior angles of a polygon measure 150° each, and the remaining one-third measure 195° each. How many sides does the polygon have?",
        "hint": "Let n be the number of sides and find the average of the n interior angles. The interior angles of an n-gon add up to 180°(n − 2).",
        "working": "Let the polygon have n sides, so it has n interior angles: 2n/3 of them equal 150° and n/3 equal 195°.\nThe sum of the angles is (2n/3)·150 + (n/3)·195 = 100n + 65n = 165n.\nThe interior angle sum of an n-gon is also 180(n − 2), so 180(n − 2) = 165n.\nThis simplifies to 15n = 360, so n = 24.\nCheck: there are 16 angles of 150° and 8 of 195°, totaling 2400 + 1560 = 3960, and 180 × 22 = 3960."
      },
      "zh-Hans": {
        "prompt": "某多边形的内角中，恰有三分之二的内角各为150°，其余三分之一的内角各为195°。这个多边形有多少条边？",
        "hint": "设边数为n，求出这n个内角的平均值。n边形的内角和为180°(n − 2)。",
        "working": "设多边形有n条边，则有n个内角，其中2n/3个为150°，n/3个为195°。\n内角和为(2n/3)·150 + (n/3)·195 = 100n + 65n = 165n。\n另一方面，n边形的内角和为180(n − 2)，所以180(n − 2) = 165n。\n化简得15n = 360，即n = 24。\n检验：150°的角有16个，195°的角有8个，总和为2400 + 1560 = 3960，而180 × 22 = 3960，相符。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "mean",
      "recursion",
      "invariant"
    ],
    "answer": "28",
    "version": {
      "ko": {
        "prompt": "수열 b₁, b₂, b₃, …에서 b₁ = 12, b₂ = 30, b₃ = 42이고, n ≥ 4인 모든 n에 대해 bₙ은 앞의 n − 1개 항의 산술평균과 같습니다. b₁₂의 값을 구하시오.",
        "hint": "새 항을 앞의 모든 항의 평균으로 덧붙이면 그 항들 전체의 평균이 어떻게 되는지 생각해 보세요.",
        "working": "b₄ = (12 + 30 + 42)/3 = 84/3 = 28입니다.\n처음 4개 항의 합은 84 + 28 = 112이고, 평균은 112/4 = 28입니다.\n일반적으로 지금까지의 평균이 m인 k개 항 뒤에 m을 덧붙이면 합은 km + m = (k + 1)m이므로 평균은 여전히 m입니다.\n따라서 b₄ 이후의 모든 항은 이 평균 28과 같습니다(b₅ = 28, b₆ = 28, …).\n그러므로 b₁₂ = 28입니다.\n검산: b₅ = (84 + 28)/4 = 28이 되어 규칙이 맞습니다."
      },
      "en": {
        "prompt": "A sequence b₁, b₂, b₃, … has b₁ = 12, b₂ = 30, b₃ = 42, and for every n ≥ 4, bₙ equals the arithmetic mean of the previous n − 1 terms. Find the value of b₁₂.",
        "hint": "Think about what happens to the average of all the terms so far when you append a new term equal to that very average.",
        "working": "b₄ = (12 + 30 + 42)/3 = 84/3 = 28.\nThe first four terms sum to 84 + 28 = 112, so their mean is 112/4 = 28.\nIn general, if k terms have mean m and you append m, the new sum is km + m = (k + 1)m, so the mean is still m.\nHence every term after b₃ equals this mean, 28 (b₅ = 28, b₆ = 28, ...).\nTherefore b₁₂ = 28.\nCheck: b₅ = (84 + 28)/4 = 28, consistent with the rule."
      },
      "zh-Hans": {
        "prompt": "数列b₁, b₂, b₃, …中，b₁ = 12，b₂ = 30，b₃ = 42，且对每个n ≥ 4，bₙ等于前n − 1项的算术平均数。求b₁₂的值。",
        "hint": "想一想：如果把一个等于“目前所有项的平均数”的新项添加进去，这些项的平均数会怎样变化？",
        "working": "b₄ = (12 + 30 + 42)/3 = 84/3 = 28。\n前4项之和为84 + 28 = 112，平均数为112/4 = 28。\n一般地，若k项的平均数为m，再添加一项m，则总和为km + m = (k + 1)m，平均数仍为m。\n因此b₃之后的每一项都等于这个平均数28（b₅ = 28，b₆ = 28，…）。\n所以b₁₂ = 28。\n检验：b₅ = (84 + 28)/4 = 28，符合规则。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "system-of-equations",
      "diophantine-equation"
    ],
    "answer": "17",
    "version": {
      "ko": {
        "prompt": "다음 두 식을 모두 만족하는 양의 정수의 순서쌍 (x, y, z)는 모두 몇 개입니까?\nx + y + z = 25\n5x + 2y + 2z = 71",
        "hint": "두 식에서 y와 z가 항상 y + z의 형태로만 나타나게 만들 수 있는지 생각해 보세요. 그러면 x의 값부터 정해집니다.",
        "working": "첫째 식에 2를 곱하면 2x + 2y + 2z = 50입니다.\n이를 둘째 식에서 빼면 3x = 71 − 50 = 21이므로 x = 7입니다.\n첫째 식에 대입하면 y + z = 18입니다.\ny, z가 양의 정수이므로 y = 1, 2, …, 17이고 각 y에 대해 z = 18 − y도 양의 정수입니다.\n따라서 순서쌍은 17개입니다.\n검산: (7, 1, 17)이면 7 + 1 + 17 = 25, 35 + 2 + 34 = 71로 두 식을 모두 만족합니다."
      },
      "en": {
        "prompt": "How many ordered triples of positive integers (x, y, z) satisfy both of the following equations?\nx + y + z = 25\n5x + 2y + 2z = 71",
        "hint": "See whether you can combine the equations so that y and z appear only as the sum y + z. That will pin down x first.",
        "working": "Multiply the first equation by 2 to get 2x + 2y + 2z = 50.\nSubtract this from the second equation: 3x = 71 − 50 = 21, so x = 7.\nSubstituting into the first equation gives y + z = 18.\nSince y and z are positive integers, y can be 1, 2, ..., 17, and each choice gives a positive integer z = 18 − y.\nSo there are 17 ordered triples.\nCheck: (7, 1, 17) gives 7 + 1 + 17 = 25 and 35 + 2 + 34 = 71, so both equations hold."
      },
      "zh-Hans": {
        "prompt": "有多少个正整数有序三元组(x, y, z)同时满足下面两个方程？\nx + y + z = 25\n5x + 2y + 2z = 71",
        "hint": "想一想能否通过组合两个方程，使y和z只以y + z的形式出现。这样可以先确定x的值。",
        "working": "将第一个方程乘以2，得2x + 2y + 2z = 50。\n用第二个方程减去它，得3x = 71 − 50 = 21，所以x = 7。\n代入第一个方程，得y + z = 18。\n因为y、z都是正整数，所以y可取1, 2, …, 17，且每个y对应的z = 18 − y也是正整数。\n因此共有17个有序三元组。\n检验：(7, 1, 17)满足7 + 1 + 17 = 25及35 + 2 + 34 = 71，两个方程都成立。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "sum-of-first-n-squares",
      "mean",
      "median-data"
    ],
    "answer": "31",
    "version": {
      "ko": {
        "prompt": "홀수인 양의 정수 n에 대하여 n개의 수 1², 2², 3², …, n²을 생각한다. 이 수들의 평균이 중앙값보다 중앙값의 31.25%만큼 더 크다고 한다. n의 값을 구하시오.",
        "hint": "제곱의 합 공식으로 평균을 n에 대한 식으로 나타내세요. n이 홀수이면 가운데 놓이는 항이 어느 것인지 생각하고, 31.25%를 분수로 바꾸어 보세요.",
        "working": "1단계: 1²+2²+…+n² = n(n+1)(2n+1)/6 이므로 평균은 (n+1)(2n+1)/6 이다.\n2단계: n이 홀수이므로 크기순으로 가운데 항은 (n+1)/2번째 항이고, 중앙값은 ((n+1)/2)² = (n+1)²/4 이다.\n3단계: 31.25% = 5/16 이므로 평균 = (21/16)×중앙값이다. 즉 (n+1)(2n+1)/6 = (21/16)·(n+1)²/4 이다.\n4단계: 양변을 n+1(>0)로 나누면 (2n+1)/6 = 21(n+1)/64 이고, 64(2n+1) = 126(n+1), 즉 128n+64 = 126n+126 이므로 n = 31 이다.\n최종 확인: n=31일 때 평균 = 32·63/6 = 336, 중앙값 = 16² = 256 이고 336/256 = 1.3125 이므로 중앙값보다 31.25% 크다. 답은 31이다."
      },
      "en": {
        "prompt": "Let n be an odd positive integer and consider the n numbers 1², 2², 3², …, n². Their mean is exactly 31.25% greater than their median. Find n.",
        "hint": "Use the sum-of-squares formula to write the mean in terms of n. Since n is odd, decide which term sits in the middle, and convert 31.25% to a fraction.",
        "working": "Step 1: 1²+2²+…+n² = n(n+1)(2n+1)/6, so the mean is (n+1)(2n+1)/6.\nStep 2: Since n is odd, the middle term in increasing order is the ((n+1)/2)-th, so the median is ((n+1)/2)² = (n+1)²/4.\nStep 3: 31.25% = 5/16, so mean = (21/16) × median. That is (n+1)(2n+1)/6 = (21/16)·(n+1)²/4.\nStep 4: Divide both sides by n+1 (> 0): (2n+1)/6 = 21(n+1)/64, so 64(2n+1) = 126(n+1), i.e. 128n+64 = 126n+126, giving n = 31.\nFinal check: for n = 31 the mean is 32·63/6 = 336 and the median is 16² = 256; 336/256 = 1.3125, which is 31.25% above the median. The answer is 31."
      },
      "zh-Hans": {
        "prompt": "设 n 为正奇数,考虑 n 个数 1², 2², 3², …, n²。它们的平均数恰好比中位数大中位数的 31.25%。求 n 的值。",
        "hint": "利用平方和公式把平均数用 n 表示。n 为奇数时,想一想正中间的是第几项,并把 31.25% 化成分数。",
        "working": "步骤1:1²+2²+…+n² = n(n+1)(2n+1)/6,所以平均数为 (n+1)(2n+1)/6。\n步骤2:因为 n 为奇数,按从小到大排列,正中间的是第 (n+1)/2 项,所以中位数为 ((n+1)/2)² = (n+1)²/4。\n步骤3:31.25% = 5/16,故平均数 = (21/16) × 中位数,即 (n+1)(2n+1)/6 = (21/16)·(n+1)²/4。\n步骤4:两边同除以 n+1(>0),得 (2n+1)/6 = 21(n+1)/64,于是 64(2n+1) = 126(n+1),即 128n+64 = 126n+126,解得 n = 31。\n检验:n = 31 时,平均数 = 32·63/6 = 336,中位数 = 16² = 256,336/256 = 1.3125,即比中位数大 31.25%。答案为 31。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "complex-number",
      "exponent"
    ],
    "answer": "-1024",
    "version": {
      "ko": {
        "prompt": "i = √(−1)일 때, (1 + i√3)^10 + (1 − i√3)^10 의 값을 구하시오.",
        "hint": "1 + i√3 를 거듭제곱하다 보면 실수가 되는 지수가 곧 나옵니다. 그리고 두 수가 서로 켤레복소수라는 점도 이용하세요.",
        "working": "1단계: (1+i√3)² = 1 + 2i√3 − 3 = −2 + 2i√3 이다.\n2단계: (1+i√3)³ = (−2+2i√3)(1+i√3) = −2 − 2i√3 + 2i√3 − 6 = −8 이다.\n3단계: 따라서 (1+i√3)⁹ = (−8)³ = −512 이고, (1+i√3)^10 = −512(1+i√3) 이다.\n4단계: 켤레복소수에도 같은 계산이 성립하므로 (1−i√3)^10 = −512(1−i√3) 이다.\n5단계: 두 식을 더하면 −512[(1+i√3)+(1−i√3)] = −512·2 = −1024 이다.\n최종 확인: 두 수는 서로 켤레이므로 합은 실수여야 하며, −1024는 실수이다. 답은 −1024이다."
      },
      "en": {
        "prompt": "Let i = √(−1). Find the value of (1 + i√3)^10 + (1 − i√3)^10.",
        "hint": "Keep raising 1 + i√3 to higher powers; a real number appears quickly. Also use the fact that the two numbers are complex conjugates.",
        "working": "Step 1: (1+i√3)² = 1 + 2i√3 − 3 = −2 + 2i√3.\nStep 2: (1+i√3)³ = (−2+2i√3)(1+i√3) = −2 − 2i√3 + 2i√3 − 6 = −8.\nStep 3: So (1+i√3)⁹ = (−8)³ = −512, and (1+i√3)^10 = −512(1+i√3).\nStep 4: The same computation for the conjugate gives (1−i√3)^10 = −512(1−i√3).\nStep 5: Adding: −512[(1+i√3)+(1−i√3)] = −512·2 = −1024.\nFinal check: the two terms are conjugates, so their sum must be real, and −1024 is real. The answer is −1024."
      },
      "zh-Hans": {
        "prompt": "设 i = √(−1)。求 (1 + i√3)^10 + (1 − i√3)^10 的值。",
        "hint": "对 1 + i√3 逐次求幂,很快就会得到一个实数。另外也要利用这两个数互为共轭复数这一点。",
        "working": "步骤1:(1+i√3)² = 1 + 2i√3 − 3 = −2 + 2i√3。\n步骤2:(1+i√3)³ = (−2+2i√3)(1+i√3) = −2 − 2i√3 + 2i√3 − 6 = −8。\n步骤3:所以 (1+i√3)⁹ = (−8)³ = −512,且 (1+i√3)^10 = −512(1+i√3)。\n步骤4:对共轭复数作同样的计算,得 (1−i√3)^10 = −512(1−i√3)。\n步骤5:两式相加:−512[(1+i√3)+(1−i√3)] = −512·2 = −1024。\n检验:两项互为共轭复数,和必为实数,而 −1024 是实数。答案为 −1024。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "percentage",
      "mean",
      "optimization"
    ],
    "answer": "51",
    "version": {
      "ko": {
        "prompt": "어느 학교 동아리 행사에 과학반 30명과 수학반 70명이 신청했다(두 반에 모두 신청한 학생은 없다). 그런데 행사 당일 신청자 모두가 온 것은 아니다. 학교는 실제로 참석한 학생의 비율을 구하려고 다음과 같이 잘못된 방법을 썼다. 1단계: 과학반 신청자 중 실제 참석한 학생의 비율과 수학반 신청자 중 실제 참석한 학생의 비율을 각각 구한다. 2단계: 두 비율의 평균을 최종 비율로 한다. 이 방법으로 얻은 값이 65%였다고 할 때, 실제로 참석한 학생 수로 가능한 최솟값을 구하시오.",
        "hint": "과학반 참석자를 a명, 수학반 참석자를 b명이라 하고 조건을 a, b의 일차식으로 나타내세요. a+b를 줄이려면 a와 b 중 어느 쪽을 가능한 한 크게 해야 하는지, 그리고 a, b가 정수이고 신청 인원을 넘을 수 없다는 점을 생각하세요.",
        "working": "1단계: 과학반 참석자를 a명, 수학반 참석자를 b명이라 하면 0 ≤ a ≤ 30, 0 ≤ b ≤ 70 이고, 조건은 (a/30 + b/70)/2 = 0.65 이다.\n2단계: 정리하면 a/30 + b/70 = 1.3 이고, 양변에 210을 곱하면 7a + 3b = 273 이다.\n3단계: b = 91 − 7a/3 이므로 a는 3의 배수이고, 참석자 총수는 a + b = 91 − 4a/3 이다. 이 값은 a가 클수록 작아진다.\n4단계: a의 최댓값은 30이다(3의 배수이고 b ≥ 0도 만족한다). 이때 b = 91 − 70 = 21 이고 0 ≤ b ≤ 70 을 만족한다.\n5단계: 따라서 최소 총 참석자 수는 30 + 21 = 51 이다.\n최종 확인: 과학반 100%, 수학반 21/70 = 30% 이므로 평균은 65%이고, 총 51명이다. 답은 51이다."
      },
      "en": {
        "prompt": "For a school club event, 30 students signed up from the Science Club and 70 students signed up from the Math Club (no student signed up for both). Not all 100 students came on the day. To find the percentage of the signed-up students who actually attended, the school used this flawed method. Step 1: compute the percentage of Science Club sign-ups who actually attended and the percentage of Math Club sign-ups who actually attended. Step 2: average those two percentages to get a final percentage. Suppose this method gave 65%. What is the minimum number of students who might have actually attended?",
        "hint": "Let a and b be the numbers attending from the Science and Math Clubs, and turn the condition into a linear equation in a and b. To make a+b small, decide which of a or b should be as large as possible, and remember a and b are integers that cannot exceed the sign-up counts.",
        "working": "Step 1: Let a Science Club and b Math Club students attend, with 0 ≤ a ≤ 30, 0 ≤ b ≤ 70. The condition is (a/30 + b/70)/2 = 0.65.\nStep 2: This gives a/30 + b/70 = 1.3; multiplying by 210 gives 7a + 3b = 273.\nStep 3: Then b = 91 − 7a/3, so a must be a multiple of 3, and the total is a + b = 91 − 4a/3, which decreases as a increases.\nStep 4: The largest allowed a is 30 (a multiple of 3, and b ≥ 0 holds). Then b = 91 − 70 = 21, which satisfies 0 ≤ b ≤ 70.\nStep 5: So the minimum total attendance is 30 + 21 = 51.\nFinal check: Science Club 100%, Math Club 21/70 = 30%, average 65%, total 51 students. The answer is 51."
      },
      "zh-Hans": {
        "prompt": "某校社团活动有 30 名科学社学生和 70 名数学社学生报名(没有学生同时报名两个社团)。但活动当天并非 100 人全部到场。为了求出报名学生中实际出席者所占的百分比,学校采用了下面这种错误的方法。第一步:分别求出科学社报名者中实际出席的百分比和数学社报名者中实际出席的百分比。第二步:取这两个百分比的平均数作为最终百分比。已知此方法得到的结果是 65%。求实际出席的学生人数的最小可能值。",
        "hint": "设科学社出席 a 人、数学社出席 b 人,把条件写成关于 a、b 的一次方程。要使 a+b 最小,想一想应让 a、b 中的哪一个尽可能大;同时注意 a、b 是整数且不能超过报名人数。",
        "working": "步骤1:设科学社出席 a 人,数学社出席 b 人,则 0 ≤ a ≤ 30,0 ≤ b ≤ 70,条件为 (a/30 + b/70)/2 = 0.65。\n步骤2:整理得 a/30 + b/70 = 1.3,两边乘以 210 得 7a + 3b = 273。\n步骤3:于是 b = 91 − 7a/3,故 a 必为 3 的倍数,出席总人数 a + b = 91 − 4a/3,它随 a 增大而减小。\n步骤4:a 的最大允许值为 30(是 3 的倍数,且 b ≥ 0 成立)。此时 b = 91 − 70 = 21,满足 0 ≤ b ≤ 70。\n步骤5:所以出席总人数的最小值为 30 + 21 = 51。\n检验:科学社 100%,数学社 21/70 = 30%,平均数为 65%,总人数 51。答案为 51。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "system-of-equations",
      "absolute-value",
      "zero-product-property",
      "casework"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "다음 연립방정식을 만족하는 실수의 순서쌍 (x, y)는 모두 몇 개인가?\n|x² − 3y²| = 12\n12y/x = xy",
        "hint": "두 번째 식은 x ≠ 0 일 때만 의미가 있습니다. 양변에 x를 곱해 인수분해하면 y에 대한 경우와 x에 대한 경우로 나뉩니다. 두 경우에서 같은 순서쌍이 중복해서 세어지지 않는지 확인하세요.",
        "working": "1단계: 두 번째 식은 x ≠ 0 이어야 하며, 양변에 x를 곱하면 12y = x²y, 즉 y(12 − x²) = 0 이다. 따라서 y = 0 또는 x² = 12 이다.\n2단계: (경우 1) y = 0 이면 첫 식은 |x²| = 12 이므로 x = ±2√3 이다. 순서쌍은 (2√3, 0), (−2√3, 0) 이다.\n3단계: (경우 2) x² = 12 이면 x = ±2√3 이고, 첫 식은 |12 − 3y²| = 12 이다. 12 − 3y² = 12 이면 y = 0, 12 − 3y² = −12 이면 y² = 8 이므로 y = ±2√2 이다. 따라서 각 x마다 y = 0, 2√2, −2√2 의 3개이다.\n4단계: 경우 2에서 얻은 순서쌍은 (±2√3, 0), (±2√3, ±2√2) 로 6개이고, 경우 1의 2개는 모두 여기에 포함된다. 중복을 제거하면 6개이다.\n최종 확인: (2√3, 2√2)에서 |12 − 3·8| = 12 이고, 12y/x = 12·2√2/(2√3) = 4√6 이며 xy = 4√6 이므로 두 식이 모두 성립한다. 답은 6이다."
      },
      "en": {
        "prompt": "How many ordered pairs (x, y) of real numbers satisfy the following system of equations?\n|x² − 3y²| = 12\n12y/x = xy",
        "hint": "The second equation only makes sense when x ≠ 0. Multiply both sides by x and factor; this splits into a case about y and a case about x. Check that the same ordered pair is not counted in both cases.",
        "working": "Step 1: The second equation requires x ≠ 0. Multiplying by x gives 12y = x²y, i.e. y(12 − x²) = 0. So y = 0 or x² = 12.\nStep 2: (Case 1) If y = 0, the first equation becomes |x²| = 12, so x = ±2√3. The pairs are (2√3, 0) and (−2√3, 0).\nStep 3: (Case 2) If x² = 12, then x = ±2√3 and the first equation becomes |12 − 3y²| = 12. Either 12 − 3y² = 12, giving y = 0, or 12 − 3y² = −12, giving y² = 8 and y = ±2√2. So each x gives y = 0, 2√2, −2√2.\nStep 4: Case 2 yields (±2√3, 0) and (±2√3, ±2√2), 6 pairs in total, and the 2 pairs from Case 1 are already among them. After removing the overlap there are 6 pairs.\nFinal check: for (2√3, 2√2), |12 − 3·8| = 12, and 12y/x = 12·2√2/(2√3) = 4√6 = xy = 4√6, so it works. The answer is 6."
      },
      "zh-Hans": {
        "prompt": "下面的方程组有多少个实数有序对 (x, y) 满足?\n|x² − 3y²| = 12\n12y/x = xy",
        "hint": "第二个方程只有在 x ≠ 0 时才有意义。两边乘以 x 后分解因式,会分成关于 y 的情形和关于 x 的情形。请检查同一个有序对是否在两种情形中被重复计算。",
        "working": "步骤1:第二个方程要求 x ≠ 0。两边乘以 x 得 12y = x²y,即 y(12 − x²) = 0,所以 y = 0 或 x² = 12。\n步骤2:(情形一)若 y = 0,则第一个方程变为 |x²| = 12,故 x = ±2√3。有序对为 (2√3, 0) 和 (−2√3, 0)。\n步骤3:(情形二)若 x² = 12,则 x = ±2√3,第一个方程变为 |12 − 3y²| = 12。若 12 − 3y² = 12,则 y = 0;若 12 − 3y² = −12,则 y² = 8,y = ±2√2。所以每个 x 对应 y = 0、2√2、−2√2 三个值。\n步骤4:情形二给出 (±2√3, 0) 和 (±2√3, ±2√2),共 6 个有序对,情形一的 2 个已包含在其中。去掉重复后共 6 个。\n检验:对 (2√3, 2√2),|12 − 3·8| = 12,且 12y/x = 12·2√2/(2√3) = 4√6 = xy = 4√6,成立。答案为 6。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "fraction",
      "work-backwards",
      "recursion"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "어떤 나무 모양 도표의 마디에는 분수가 하나씩 적혀 있다. 맨 위 마디(0단계)는 1/1이다. 기약분수 a/b가 적힌 각 마디에서는 바로 아래 단계로 두 마디가 갈라져 나오며, 각각 a/(a+b)와 (a+b)/b가 적혀 있다. 예를 들어 1단계의 마디는 1/2과 2/1이다. 분수 27/20이 적힌 마디는 몇 단계에 나타나는가?",
        "hint": "위에서 아래로 모든 마디를 나열하기보다, 27/20에서 거꾸로 올라가 보세요. 한 마디의 부모는 두 규칙 중 어느 쪽으로 만들어졌는지에 따라 하나로 결정되며, 그것은 분자와 분모의 크기 비교로 알 수 있습니다.",
        "working": "1단계: 분수 c/d의 부모를 찾는다. c < d 이면 a/(a+b) 꼴이므로 a = c, a+b = d 에서 부모는 c/(d−c) 이다. c > d 이면 (a+b)/b 꼴이므로 부모는 (c−d)/d 이다. 어느 경우든 부모는 하나뿐이다.\n2단계: 27/20에서 시작해 거꾸로 올라간다. 27/20 → 7/20 → 7/13 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1.\n3단계: 각 화살표는 한 단계 위로 올라감을 뜻한다. 27/20에서 1/1까지 화살표가 9개이다.\n4단계: 거꾸로 올라간 경로는 유일하므로 이 경로를 뒤집어 내려오면 27/20이 실제로 나타나고, 0단계에서 9번 내려온 것이다.\n최종 확인: 1/1 → 1/2 → 1/3 → 1/4 → 1/5 → 1/6 → 7/6 → 7/13 → 7/20 → 27/20 로 내려오면 각각 규칙에 맞고 9번째 단계에서 27/20이 나온다. 답은 9이다."
      },
      "en": {
        "prompt": "A tree diagram has a fraction written at each node. The top node (level 0) is 1/1. Each node with reduced fraction a/b sprouts two nodes in the level just below it, labeled a/(a+b) and (a+b)/b. For example, level 1 has the nodes 1/2 and 2/1. At what level does the node 27/20 appear?",
        "hint": "Instead of listing the tree from the top down, work backwards from 27/20. Each node has exactly one parent, and comparing the numerator with the denominator tells you which of the two rules produced it.",
        "working": "Step 1: Find the parent of c/d. If c < d, it came from the form a/(a+b), so a = c and a+b = d, and the parent is c/(d−c). If c > d, it came from (a+b)/b, so the parent is (c−d)/d. Either way the parent is unique.\nStep 2: Start at 27/20 and go up: 27/20 → 7/20 → 7/13 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1.\nStep 3: Each arrow is one level up. There are 9 arrows from 27/20 to 1/1.\nStep 4: Since the upward path is unique, reversing it shows 27/20 really does appear, 9 levels below the top.\nFinal check: going down 1/1 → 1/2 → 1/3 → 1/4 → 1/5 → 1/6 → 7/6 → 7/13 → 7/20 → 27/20, each step follows a rule and 27/20 appears at the 9th step. The answer is 9."
      },
      "zh-Hans": {
        "prompt": "某个树状图的每个节点上写有一个分数。最上面的节点(第 0 层)是 1/1。每个写有最简分数 a/b 的节点,在紧接着的下一层长出两个节点,分别写着 a/(a+b) 和 (a+b)/b。例如,第 1 层的节点是 1/2 和 2/1。分数 27/20 出现在第几层?",
        "hint": "不要从上往下把整棵树列出来,而要从 27/20 倒着往上推。每个节点只有唯一的父节点,比较分子与分母的大小就能知道它是由哪条规则产生的。",
        "working": "步骤1:求 c/d 的父节点。若 c < d,则它是 a/(a+b) 的形式,a = c,a+b = d,父节点为 c/(d−c);若 c > d,则它是 (a+b)/b 的形式,父节点为 (c−d)/d。无论哪种情形,父节点都是唯一的。\n步骤2:从 27/20 出发往上推:27/20 → 7/20 → 7/13 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1。\n步骤3:每一个箭头代表上升一层。从 27/20 到 1/1 共有 9 个箭头。\n步骤4:因为向上的路径是唯一的,把它反过来就说明 27/20 确实出现在树中,位于最上面往下数第 9 层。\n检验:从 1/1 → 1/2 → 1/3 → 1/4 → 1/5 → 1/6 → 7/6 → 7/13 → 7/20 → 27/20 逐步往下,每步都符合规则,27/20 在第 9 步出现。答案为 9。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "combinations",
      "sampling-without-replacement",
      "casework"
    ],
    "answer": "1/132",
    "version": {
      "ko": {
        "prompt": "주머니에 노란 구슬 5개, 초록 구슬 3개, 보라 구슬 4개가 들어 있다. 이 중에서 6개를 임의로 동시에 뽑는다(비복원추출). 점수는 다음과 같이 계산한다. 노란 구슬은 1개당 1점이며 최대 2점까지, 초록 구슬은 1개당 1점이며 최대 2점까지, 보라 구슬은 1개당 1점이며 최대 3점까지 인정한다. 점수가 가질 수 있는 가장 낮은 값이 나올 확률을 기약분수로 구하시오.",
        "hint": "뽑힌 노란·초록·보라 구슬의 개수를 (y, g, p)라 하고 y+g+p=6, y≤5, g≤3, p≤4를 만족하는 모든 경우를 나열해 각각의 점수를 구하세요. 점수가 가장 낮은 경우는 각 색이 상한에 얼마나 일찍 닿는지와 관련이 있습니다.",
        "working": "노란·초록·보라 구슬의 개수를 (y, g, p)라 하면 y+g+p=6, 0≤y≤5, 0≤g≤3, 0≤p≤4이고 점수는 min(y,2)+min(g,2)+min(p,3)이다.\ng=0: (5,0,1)→3, (4,0,2)→4, (3,0,3)→5, (2,0,4)→5.\ng=1: (5,1,0)→3, (4,1,1)→4, (3,1,2)→5, (2,1,3)→6, (1,1,4)→5.\ng=2: (4,2,0)→4, (3,2,1)→5, (2,2,2)→6, (1,2,3)→6, (0,2,4)→5.\ng=3: (3,3,0)→4, (2,3,1)→5, (1,3,2)→5, (0,3,3)→5.\n따라서 최저 점수는 3이고, 이는 (5,0,1)과 (5,1,0)일 때만 나온다. 경우의 수는 C(5,5)·C(3,0)·C(4,1)=4와 C(5,5)·C(3,1)·C(4,0)=3으로 합이 7이다. 전체 경우의 수는 C(12,6)=924이므로 확률은 7/924=1/132이다."
      },
      "en": {
        "prompt": "A bag holds 5 yellow marbles, 3 green marbles, and 4 purple marbles. Six marbles are drawn at random without replacement. The score is computed as follows: each yellow marble earns 1 point, up to a maximum of 2 points; each green marble earns 1 point, up to a maximum of 2 points; each purple marble earns 1 point, up to a maximum of 3 points. What is the probability that the score equals the lowest value it can possibly take? Express your answer as a reduced fraction.",
        "hint": "Let (y, g, p) be the numbers of yellow, green, and purple marbles drawn, so y+g+p=6 with y≤5, g≤3, p≤4. List every admissible triple and score it. Think about which triples hit the caps as early as possible while still using up all 6 marbles.",
        "working": "Let (y, g, p) count the yellow, green, purple marbles drawn: y+g+p=6, 0≤y≤5, 0≤g≤3, 0≤p≤4, and score = min(y,2)+min(g,2)+min(p,3).\ng=0: (5,0,1)→3, (4,0,2)→4, (3,0,3)→5, (2,0,4)→5.\ng=1: (5,1,0)→3, (4,1,1)→4, (3,1,2)→5, (2,1,3)→6, (1,1,4)→5.\ng=2: (4,2,0)→4, (3,2,1)→5, (2,2,2)→6, (1,2,3)→6, (0,2,4)→5.\ng=3: (3,3,0)→4, (2,3,1)→5, (1,3,2)→5, (0,3,3)→5.\nSo the lowest score is 3, achieved only by (5,0,1) and (5,1,0). They can occur in C(5,5)·C(3,0)·C(4,1)=4 and C(5,5)·C(3,1)·C(4,0)=3 ways, 7 in total. The sample space has C(12,6)=924 equally likely draws, so the probability is 7/924 = 1/132."
      },
      "zh-Hans": {
        "prompt": "袋中有 5 颗黄色弹珠、3 颗绿色弹珠和 4 颗紫色弹珠。从中随机不放回地取出 6 颗。得分规则如下:每颗黄色弹珠得 1 分,黄色最多计 2 分;每颗绿色弹珠得 1 分,绿色最多计 2 分;每颗紫色弹珠得 1 分,紫色最多计 3 分。求得分取到其可能的最小值的概率,答案用最简分数表示。",
        "hint": "设取出的黄、绿、紫弹珠数分别为 (y, g, p),则 y+g+p=6,且 y≤5,g≤3,p≤4。把所有可能的数组列出并分别算出得分,想一想哪些数组在取满 6 颗的同时最早触及各色的上限。",
        "working": "设取出的黄、绿、紫弹珠数为 (y, g, p),则 y+g+p=6,0≤y≤5,0≤g≤3,0≤p≤4,得分为 min(y,2)+min(g,2)+min(p,3)。\ng=0:(5,0,1)→3,(4,0,2)→4,(3,0,3)→5,(2,0,4)→5。\ng=1:(5,1,0)→3,(4,1,1)→4,(3,1,2)→5,(2,1,3)→6,(1,1,4)→5。\ng=2:(4,2,0)→4,(3,2,1)→5,(2,2,2)→6,(1,2,3)→6,(0,2,4)→5。\ng=3:(3,3,0)→4,(2,3,1)→5,(1,3,2)→5,(0,3,3)→5。\n所以最小得分为 3,仅在 (5,0,1) 和 (5,1,0) 时出现,取法数分别为 C(5,5)·C(3,0)·C(4,1)=4 和 C(5,5)·C(3,1)·C(4,0)=3,共 7 种。总取法数为 C(12,6)=924,故概率为 7/924=1/132。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "modular-arithmetic",
      "systematic-listing"
    ],
    "answer": "751",
    "version": {
      "ko": {
        "prompt": "민아는 네 개의 합동식 x ≡ 1 (mod 3), x ≡ 3 (mod 4), x ≡ 2 (mod 6), x ≡ 9 (mod 12)를 적었다. 1000 이하의 양의 정수 중에서 이 네 합동식 중 적어도 하나를 만족하는 것은 모두 몇 개인가?",
        "hint": "법 3, 4, 6, 12는 모두 12의 약수이므로 x를 12로 나눈 나머지만 알면 각 합동식의 성립 여부를 알 수 있습니다. 나머지 0부터 11까지를 차례로 살펴보세요.",
        "working": "법 3, 4, 6, 12가 모두 12의 약수이므로 각 합동식의 성립 여부는 x를 12로 나눈 나머지로만 결정된다.\nx≡1 (mod 3)이면 나머지가 1, 4, 7, 10. x≡3 (mod 4)이면 나머지가 3, 7, 11. x≡2 (mod 6)이면 나머지가 2, 8. x≡9 (mod 12)이면 나머지가 9.\n합집합은 {1, 2, 3, 4, 7, 8, 9, 10, 11}로 9개이고, 나머지 0, 5, 6은 어느 합동식도 만족하지 않는다.\n1000 = 12·83 + 4이므로 1부터 996까지는 완전한 12개 묶음이 83개이고 각 묶음에 9개씩 있어 83·9 = 747개이다.\n997~1000의 12로 나눈 나머지는 1, 2, 3, 4이며 모두 합집합에 속하므로 4개가 더해져 747 + 4 = 751이다. 검산: 나머지가 0, 5, 6인 수는 각각 83개씩 249개이고 1000 − 249 = 751이다."
      },
      "en": {
        "prompt": "Mina writes down four congruences: x ≡ 1 (mod 3), x ≡ 3 (mod 4), x ≡ 2 (mod 6), x ≡ 9 (mod 12). How many positive integers less than or equal to 1000 satisfy at least one of these four congruences?",
        "hint": "The moduli 3, 4, 6, 12 all divide 12, so whether x satisfies a congruence depends only on x mod 12. Go through the residues 0 to 11 one by one.",
        "working": "Since 3, 4, 6, 12 all divide 12, each congruence depends only on the remainder of x on division by 12.\nx ≡ 1 (mod 3) gives remainders 1, 4, 7, 10. x ≡ 3 (mod 4) gives 3, 7, 11. x ≡ 2 (mod 6) gives 2, 8. x ≡ 9 (mod 12) gives 9.\nThe union is {1, 2, 3, 4, 7, 8, 9, 10, 11}, 9 residues; remainders 0, 5, 6 satisfy none of the congruences.\nWrite 1000 = 12·83 + 4. The numbers 1 to 996 form 83 full blocks of 12, each contributing 9 numbers: 83·9 = 747.\nThe numbers 997 to 1000 have remainders 1, 2, 3, 4, all in the union, adding 4 for a total of 751. Check: remainders 0, 5, 6 each occur 83 times, 249 in all, and 1000 − 249 = 751."
      },
      "zh-Hans": {
        "prompt": "敏雅写下四个同余式:x ≡ 1 (mod 3),x ≡ 3 (mod 4),x ≡ 2 (mod 6),x ≡ 9 (mod 12)。在不超过 1000 的正整数中,至少满足这四个同余式之一的数共有多少个?",
        "hint": "模 3、4、6、12 都是 12 的因数,所以 x 是否满足某个同余式只取决于 x 除以 12 的余数。请把余数 0 到 11 逐一检查。",
        "working": "因为 3、4、6、12 都整除 12,所以每个同余式是否成立只取决于 x 除以 12 的余数。\nx ≡ 1 (mod 3) 对应余数 1、4、7、10;x ≡ 3 (mod 4) 对应余数 3、7、11;x ≡ 2 (mod 6) 对应余数 2、8;x ≡ 9 (mod 12) 对应余数 9。\n并集为 {1, 2, 3, 4, 7, 8, 9, 10, 11},共 9 个余数;余数 0、5、6 不满足任何一个同余式。\n由 1000 = 12·83 + 4,1 到 996 恰好是 83 个完整的 12 个数一组,每组有 9 个满足,共 83·9 = 747 个。\n997 到 1000 除以 12 的余数为 1、2、3、4,都在并集中,再加 4 个,共 747 + 4 = 751 个。验算:余数为 0、5、6 的数各有 83 个,共 249 个,1000 − 249 = 751。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "dice-probability",
      "permutations",
      "independent-events"
    ],
    "answer": "14/6561",
    "version": {
      "ko": {
        "prompt": "선반에 물건을 놓을 수 있는 칸이 일렬로 5개 있고, 각 칸에는 수를 적은 카드를 하나씩 놓는다. 공정한 9면체 주사위의 면에는 1부터 9까지의 수가 하나씩 적혀 있다. 지민은 주사위를 5번 던지는데, 한 번 던질 때마다 나온 수가 적힌 카드를 아직 비어 있는 칸 중 하나에 같은 확률로 임의로 골라 놓는다. 5장의 카드에 적힌 수가 왼쪽에서 오른쪽으로 읽을 때 순증가(엄격하게 증가)할 확률을 기약분수로 구하시오.",
        "hint": "칸을 고르는 과정은 주사위 눈과 무관합니다. 5번의 눈이 모두 서로 다를 확률과, 서로 다른 5개의 수가 놓이는 순서가 오직 하나의 배열일 확률을 따로 구해 곱해 보세요.",
        "working": "던진 순서대로 빈 칸을 균등하게 고르므로, 5개의 카드가 칸에 놓이는 방식은 5! = 120가지 배열이 모두 같은 확률이며 주사위 눈의 값과는 독립이다.\n엄격하게 증가하려면 5개의 수가 모두 서로 달라야 한다. 그 확률은 (9·8·7·6·5)/9^5 = 15120/59049이다.\n5개의 수가 서로 다르면 120가지 배열 중 증가하는 배열은 정확히 1개이므로 그 확률은 1/120이다.\n따라서 구하는 확률은 (15120/59049)·(1/120) = 126/59049이다.\n126 = 2·3²·7, 59049 = 3^10이므로 약분하면 14/6561이다."
      },
      "en": {
        "prompt": "A shelf has 5 slots in a row, and each slot is to hold one card with a number written on it. The faces of a fair 9-sided die are numbered 1 through 9. Jimin rolls the die 5 times; after each roll, he takes a card showing the number rolled and places it in an empty slot chosen uniformly at random. What is the probability that the numbers on the cards, read from left to right, form a strictly increasing sequence? Express your answer as a reduced fraction.",
        "hint": "The choice of slots does not depend on the values rolled. Find separately the probability that all five rolls are different and the probability that five different numbers happen to land in the single increasing order, then combine them.",
        "working": "Each card goes to a uniformly random empty slot, so all 5! = 120 ways the five cards can fill the slots are equally likely, independently of the values rolled.\nA strictly increasing row needs all five numbers to be different. That has probability (9·8·7·6·5)/9^5 = 15120/59049.\nGiven five different numbers, exactly 1 of the 120 equally likely arrangements is increasing, so the conditional probability is 1/120.\nHence the probability is (15120/59049)·(1/120) = 126/59049.\nSince 126 = 2·3²·7 and 59049 = 3^10, this reduces to 14/6561."
      },
      "zh-Hans": {
        "prompt": "书架上有一排共 5 个格子,每个格子放一张写有数字的卡片。一个均匀的九面骰子,各面分别标有 1 到 9。智敏掷这个骰子 5 次;每次掷完后,他拿出一张写着所掷点数的卡片,等可能地随机放入某个空格子中。求这 5 张卡片上的数字从左到右读时严格递增的概率,答案用最简分数表示。",
        "hint": "选格子的过程与所掷点数无关。请分别求出 5 次点数互不相同的概率,以及 5 个不同数字恰好按递增顺序排列的概率,再将两者相乘。",
        "working": "每次都在空格子中等可能地选一个,所以 5 张卡片填入格子的 5! = 120 种排列方式等可能,且与所掷点数无关。\n要严格递增,5 个数字必须互不相同,其概率为 (9·8·7·6·5)/9^5 = 15120/59049。\n在 5 个数字互不相同的前提下,120 种等可能的排列中恰有 1 种是递增的,条件概率为 1/120。\n所以所求概率为 (15120/59049)·(1/120) = 126/59049。\n因 126 = 2·3²·7,59049 = 3^10,约分得 14/6561。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "rectangular-prism",
      "linear-equation",
      "casework"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "한쪽 면이 뚫린 똑같은 나무 상자 세 개가 있다. 각 상자는 두께 1 cm의 판자로 만들어졌고, 바깥쪽 치수는 a, b, c cm (a < b < c)이며 뚫린 면은 바깥쪽 치수가 b × c인 면이다. 이 중 두 상자의 뚫린 면을 서로 맞붙이면 안쪽에 직육면체 모양의 빈 공간이 생기는데, 이 공간에는 가로·세로·높이가 각각 a−1, b−1, c−1 cm인 속이 찬 나무 블록 하나가 (필요하면 돌려서) 빈틈없이 꼭 들어간다. a + b + c의 값을 구하시오.",
        "hint": "맞붙인 안쪽 공간의 세 치수를 a, b, c로 나타내세요. 상자의 깊이 방향에서는 바닥 판자 하나만 두께를 차지하고, 나머지 두 방향에서는 양쪽 판자가 모두 차지합니다. 두 직육면체의 치수 묶음이 같다는 조건에서 세 치수의 합을 비교해 보세요.",
        "working": "한 상자의 안쪽 치수는 (a−1)×(b−2)×(c−2)이다(깊이 방향은 바닥 판자만, 나머지 두 방향은 양쪽 판자가 두께를 차지). 두 상자를 맞붙이면 안쪽 공간은 (b−2)×(c−2)×(2a−2)이다.\n블록은 돌려서 꼭 들어가므로, 같은 값의 중복까지 따져서 {b−2, c−2, 2a−2} = {a−1, b−1, c−1}(중복을 허용한 치수의 묶음으로서 같음)이다. 여기서 a, b, c가 정수라고 가정하지 않는다.\n두 묶음의 합을 비교하면 b+c+2a−6 = a+b+c−3이므로 a=3이다. 그러면 3<b<c이고 {b−2, c−2, 4} = {2, b−1, c−1}이다.\n오른쪽의 2는 왼쪽의 b−2, c−2, 4 중 하나와 같아야 한다. 4≠2이므로 b−2=2 또는 c−2=2이다.\n경우 1: c−2=2, 즉 c=4. 이때 3<b<c=4이므로 3<b<4이다. 양쪽에서 2를 하나씩 덜어 내면 {b−2, 4} = {b−1, 3}이다. b−2≠b−1이므로 b−2=3, 즉 b=5이어야 하는데(이때 4=b−1도 b=5를 요구한다) 이는 3<b<4에 어긋난다. 따라서 c=4인 경우는 b가 3<b<4인 어떤 실수여도 불가능하다.\n경우 2: b−2=2, 즉 b=4. 이때 {c−2, 4} = {3, c−1}이다(양쪽에서 2를 덜어 냄). c−2=c−1은 불가능하므로 c−2=3, c=5이고, 남은 4=c−1도 성립한다. c=5>b=4이므로 조건에 맞는다.\n따라서 해는 (a,b,c)=(3,4,5) 하나뿐이고 a+b+c=12이다."
      },
      "en": {
        "prompt": "Three identical wooden crates, each with one open face, are built from boards 1 cm thick. The outer dimensions of each crate are a, b, and c cm with a < b < c, and the open face lies on a face whose outer dimensions are b × c. When the open faces of two of the crates are pressed together, the enclosed rectangular space holds, exactly and with no room to spare, a solid wooden block whose dimensions are a−1, b−1, and c−1 cm (the block may be rotated). What is a + b + c?",
        "hint": "Express the three inner dimensions of the joined space in terms of a, b, c. Along the depth direction only the bottom board takes up thickness in each crate; in the other two directions boards on both sides do. Then compare the sums of the dimensions of the two matching boxes.",
        "working": "One crate has inner dimensions (a−1)×(b−2)×(c−2): in the depth direction only the bottom board takes thickness, while in the other two directions boards on both sides do. Joining two crates gives an inner space of (b−2)×(c−2)×(2a−2).\nThe block fits exactly after rotation, so the multisets of dimensions agree (repeated values counted): {b−2, c−2, 2a−2} = {a−1, b−1, c−1}. We do not assume a, b, c are integers.\nComparing sums: b+c+2a−6 = a+b+c−3, so a = 3. Then 3 < b < c and the condition becomes {b−2, c−2, 4} = {2, b−1, c−1}.\nThe 2 on the right must equal one of b−2, c−2, 4 on the left. Since 4 ≠ 2, either b−2 = 2 or c−2 = 2.\nCase 1: c−2 = 2, so c = 4. Then 3 < b < c = 4, i.e. 3 < b < 4. Removing one 2 from each side leaves {b−2, 4} = {b−1, 3}. Since b−2 ≠ b−1, we would need b−2 = 3, i.e. b = 5 (and 4 = b−1 also forces b = 5), which contradicts 3 < b < 4. So c = 4 is impossible for every real b with 3 < b < 4.\nCase 2: b−2 = 2, so b = 4. Removing 2 from each side leaves {c−2, 4} = {3, c−1}. Since c−2 = c−1 is impossible, c−2 = 3, so c = 5, and the remaining 4 = c−1 holds as well. Also c = 5 > b = 4, as required.\nThus (a, b, c) = (3, 4, 5) is the only solution, and a + b + c = 12."
      },
      "zh-Hans": {
        "prompt": "有三个完全相同、一面敞开的木箱,每个都用 1 厘米厚的木板制成。每个木箱的外部尺寸为 a、b、c 厘米(a < b < c),敞开的面是外部尺寸为 b × c 的那个面。将其中两个木箱的敞开面相对合在一起,围成的长方体空间恰好(无任何空隙)装下一个实心木块,木块的三边长分别为 a−1、b−1、c−1 厘米(木块可以转动)。求 a + b + c 的值。",
        "hint": "先用 a、b、c 表示合起来后内部空间的三个尺寸。在箱子的深度方向上,每个箱子只有底板占厚度;在另外两个方向上,两侧木板都占厚度。再比较两个相同长方体三边长之和。",
        "working": "单个木箱的内部尺寸为 (a−1)×(b−2)×(c−2)(深度方向只有底板占厚度,另外两个方向两侧木板都占厚度)。两个木箱合起来,内部空间为 (b−2)×(c−2)×(2a−2)。\n木块转动后恰好装下,所以两组边长作为可重复元素的集合(多重集)相等:{b−2, c−2, 2a−2} = {a−1, b−1, c−1}。这里不假设 a、b、c 是整数。\n比较三边长之和:b+c+2a−6 = a+b+c−3,得 a = 3。于是 3 < b < c,条件变为 {b−2, c−2, 4} = {2, b−1, c−1}。\n右边的 2 必须等于左边 b−2、c−2、4 中的某一个。因为 4 ≠ 2,所以 b−2 = 2 或 c−2 = 2。\n情形 1:c−2 = 2,即 c = 4。此时 3 < b < c = 4,即 3 < b < 4。两边各去掉一个 2,得 {b−2, 4} = {b−1, 3}。因为 b−2 ≠ b−1,必须 b−2 = 3,即 b = 5(此时 4 = b−1 也要求 b = 5),与 3 < b < 4 矛盾。所以对任何满足 3 < b < 4 的实数 b,c = 4 都不可能。\n情形 2:b−2 = 2,即 b = 4。两边各去掉 2,得 {c−2, 4} = {3, c−1}。c−2 = c−1 不可能,故 c−2 = 3,c = 5,且剩下的 4 = c−1 也成立。又 c = 5 > b = 4,符合条件。\n所以 (a, b, c) = (3, 4, 5) 是唯一解,a + b + c = 12。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "trigonometric-identity",
      "logarithm"
    ],
    "answer": "-3",
    "version": {
      "ko": {
        "prompt": "sin x = 1/3, sin y = 1/9이고 0 < y < x < π/2일 때, log₃( sin(x+y) · sin(x−y) )의 값보다 작은 정수 중 가장 큰 것을 구하시오.",
        "hint": "sin(x+y)와 sin(x−y)를 각각 전개한 뒤 곱하면, 각 항을 (sin x cos y)²와 (cos x sin y)²의 꼴로 묶을 수 있습니다. 곱이 구해지면 로그의 값을 두 정수 사이로 가두어 보세요.",
        "working": "sin(x+y)·sin(x−y) = (sin x cos y + cos x sin y)(sin x cos y − cos x sin y) = sin²x cos²y − cos²x sin²y이다.\ncos²y = 1−sin²y, cos²x = 1−sin²x를 대입하면 sin²x − sin²x sin²y − sin²y + sin²x sin²y = sin²x − sin²y이다.\n따라서 곱은 1/9 − 1/81 = 8/81이다.\nlog₃(8/81) = log₃8 − 4이다. 3 < 8 < 9이므로 1 < log₃8 < 2이고, 따라서 −3 < log₃(8/81) < −2이다.\n값이 정수가 아니므로 이 값보다 작은 정수 중 가장 큰 것은 −3이다."
      },
      "en": {
        "prompt": "Suppose that sin x = 1/3 and sin y = 1/9 with 0 < y < x < π/2. What is the greatest integer less than log₃( sin(x+y) · sin(x−y) )?",
        "hint": "Expand sin(x+y) and sin(x−y) and multiply; the product groups into the form (sin x cos y)² − (cos x sin y)². Once you have the product, trap the logarithm between two consecutive integers.",
        "working": "sin(x+y)·sin(x−y) = (sin x cos y + cos x sin y)(sin x cos y − cos x sin y) = sin²x cos²y − cos²x sin²y.\nSubstitute cos²y = 1 − sin²y and cos²x = 1 − sin²x: this becomes sin²x − sin²x sin²y − sin²y + sin²x sin²y = sin²x − sin²y.\nSo the product equals 1/9 − 1/81 = 8/81.\nThen log₃(8/81) = log₃ 8 − 4. Because 3 < 8 < 9, we have 1 < log₃ 8 < 2, so −3 < log₃(8/81) < −2.\nThe value is not an integer, so the greatest integer less than it is −3."
      },
      "zh-Hans": {
        "prompt": "已知 sin x = 1/3,sin y = 1/9,且 0 < y < x < π/2。求小于 log₃( sin(x+y) · sin(x−y) ) 的最大整数。",
        "hint": "把 sin(x+y) 与 sin(x−y) 分别展开后相乘,可以整理成 (sin x cos y)² − (cos x sin y)² 的形式。求出乘积后,把对数的值夹在两个相邻整数之间。",
        "working": "sin(x+y)·sin(x−y) = (sin x cos y + cos x sin y)(sin x cos y − cos x sin y) = sin²x cos²y − cos²x sin²y。\n代入 cos²y = 1 − sin²y,cos²x = 1 − sin²x,得 sin²x − sin²x sin²y − sin²y + sin²x sin²y = sin²x − sin²y。\n所以乘积为 1/9 − 1/81 = 8/81。\n于是 log₃(8/81) = log₃ 8 − 4。由 3 < 8 < 9 得 1 < log₃ 8 < 2,故 −3 < log₃(8/81) < −2。\n该值不是整数,所以小于它的最大整数是 −3。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "tiling",
      "systematic-listing",
      "casework"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "가로 4칸, 세로 3칸인 3×4 판이 단위정사각형으로 나뉘어 있다. 위에서 r번째 줄, 왼쪽에서 c번째 칸의 정사각형을 (r, c)로 나타낸다. 이 판을 격자선을 따라 잘라 정사각형 3개로 이루어진 조각 4개로 나눈다. 각 조각에서 모든 정사각형은 같은 조각의 다른 정사각형 중 적어도 하나와 변을 공유해야 한다. 네 모서리 칸 (1,1), (1,4), (3,1), (3,4)에 표시를 한다. 같은 네 조각이 만들어지면 같은 자르기로 본다. 모든 조각에 표시된 칸이 정확히 하나씩 들어 있는 자르기는 모두 몇 가지인가?",
        "hint": "조각이 4개이고 표시된 칸도 4개이므로, 어떤 조각에도 표시된 칸이 둘 이상 들어 있지 않은 경우만 세면 된다. 모서리 두 칸이 같은 조각에 들어갈 수 있는 모양이 무엇인지 먼저 따져 보고, (1,1)이 속한 조각의 모양으로 경우를 나누어 보라.",
        "working": "1단계: 조각 4개에 표시 4개가 있으므로 '조각마다 표시가 정확히 1개'는 '어떤 조각도 모서리 2개를 갖지 않는다'와 같다. 같은 가로줄의 두 모서리는 3칸 떨어져 있어 칸 3개짜리 조각에 함께 들어갈 수 없다. 따라서 모서리 두 칸을 함께 가질 수 있는 조각은 첫째 열 전체 또는 넷째 열 전체뿐이고, 이 두 모양은 쓸 수 없다.\n2단계: (1,1)이 속한 조각은 다음 넷 중 하나이다. 맨 윗줄 앞의 세 칸 {(1,1),(1,2),(1,3)}, L자 {(1,1),(1,2),(2,1)}, L자 {(1,1),(1,2),(2,2)}, L자 {(1,1),(2,1),(2,2)}.\n3단계: 윗줄 세 칸이면 (1,4)의 조각은 {(1,4),(2,4),(2,3)}으로 정해진다. (3,4)의 조각은 {(3,2),(3,3),(3,4)}이고 남은 {(2,1),(2,2),(3,1)}은 이어져 있으므로 1가지이다. {(1,1),(2,1),(2,2)}이면 (3,1)의 조각이 {(3,1),(3,2),(3,3)}으로 정해진다(다른 모양 {(3,1),(3,2),(2,2)}는 (2,2)가 이미 쓰였다). 남은 칸에서 (1,2)의 조각은 {(1,2),(1,3),(1,4)}만 가능하므로(다른 모양이면 넷째 열이 한 조각이 된다) 1가지이다.\n4단계: {(1,1),(1,2),(2,1)}이면 (3,1)의 조각은 (2,1)을 쓸 수 없으므로 (3,2)를 포함하고, 두 가지 후보가 있다. 맨 아랫줄 곧은 모양 {(3,1),(3,2),(3,3)}과 L자 {(3,1),(3,2),(2,2)}이다. 곧은 모양은 완성되지 않는다. (2,2)의 이웃 중 (1,2), (2,1), (3,2)가 이미 쓰였으므로 (2,2)의 조각은 (2,3)을 지나야 하고, {(2,2),(2,3),(2,4)} 또는 {(2,2),(2,3),(1,3)}이어야 한다({(2,2),(2,3),(3,3)}은 (3,3)이 이미 쓰였다). 앞의 것은 남은 (1,3),(1,4),(3,4) 가운데 (3,4)가 이웃이 없어 고립되고, 뒤의 것은 남은 {(1,4),(2,4),(3,4)}가 넷째 열 전체가 되어 모서리 2개를 갖는다. 따라서 L자 {(3,1),(3,2),(2,2)}만 가능하다. {(1,1),(1,2),(2,2)}이면 (2,1)의 조각은 {(2,1),(3,1),(3,2)}로 정해진다. 두 경우 모두 남는 것은 셋째·넷째 열의 3×2 판이다. 이 판을 칸 3개짜리 두 조각으로 나누는 방법은 열로 가르기 1가지와 L자 두 개로 가르기 2가지이다. 열로 가르면 넷째 열에 모서리 2개가 들어가므로 L자 두 가지만 가능하다. 각 경우 2가지씩이다.\n5단계: 합하면 1+1+2+2=6이다. 검산: (1,1)의 조각이 첫째 열 전체인 경우는 처음부터 제외했으므로 빠뜨린 경우는 없다. 구하는 자르기의 수는 6이다."
      },
      "en": {
        "prompt": "A 3 × 4 board of unit squares has 3 rows and 4 columns. Write (r, c) for the square in row r (from the top) and column c (from the left). The board is cut along grid lines into four pieces, each made of exactly 3 squares, where every square of a piece shares an edge with at least one other square of the same piece. The four corner squares (1,1), (1,4), (3,1), (3,4) are marked. Two cuttings are the same if they produce the same four pieces. In how many cuttings does every piece contain exactly one marked square?",
        "hint": "There are four pieces and four marked squares, so you only need to count the cuttings in which no piece holds two marked squares. First decide which shapes could possibly hold two corners, then split into cases by the shape of the piece containing (1,1).",
        "working": "Step 1: With 4 pieces and 4 marks, 'exactly one mark per piece' is the same as 'no piece contains two corners'. Two corners in the same row are 3 columns apart, so a 3-square piece cannot hold both. The only pieces that could hold two corners are the whole first column or the whole fourth column, and these two shapes are forbidden.\nStep 2: The piece containing (1,1) is one of four shapes. It is either the top-row strip {(1,1),(1,2),(1,3)}, or one of the L-shapes {(1,1),(1,2),(2,1)}, {(1,1),(1,2),(2,2)}, {(1,1),(2,1),(2,2)}.\nStep 3: If it is the top-row strip, the piece of (1,4) is forced to be {(1,4),(2,4),(2,3)}. The piece of (3,4) is then {(3,2),(3,3),(3,4)}, and the leftover {(2,1),(2,2),(3,1)} is connected, so 1 way. If it is {(1,1),(2,1),(2,2)}, the piece of (3,1) is forced to be {(3,1),(3,2),(3,3)} (the other shape {(3,1),(3,2),(2,2)} would reuse (2,2)). Among the remaining squares, the piece of (1,2) can only be {(1,2),(1,3),(1,4)}, because any other choice leaves column 4 as one piece. So 1 way.\nStep 4: If it is {(1,1),(1,2),(2,1)}, the piece of (3,1) cannot use (2,1), so it contains (3,2) and has two options: the straight bottom row {(3,1),(3,2),(3,3)} or the L {(3,1),(3,2),(2,2)}. The straight bottom row cannot be completed. The neighbours (1,2), (2,1), (3,2) of (2,2) are already used, so the piece of (2,2) must pass through (2,3) and is {(2,2),(2,3),(2,4)} or {(2,2),(2,3),(1,3)} ({(2,2),(2,3),(3,3)} would reuse (3,3)). The first leaves (1,3), (1,4), (3,4), and (3,4) has no free neighbour, so it is isolated. The second leaves {(1,4),(2,4),(3,4)}, the whole fourth column, as one piece with two corners. So only the L {(3,1),(3,2),(2,2)} works. If it is {(1,1),(1,2),(2,2)}, the piece of (2,1) is forced to be {(2,1),(3,1),(3,2)}. In both cases the rest is the 3×2 block of columns 3 and 4. That block splits into two 3-square pieces in 3 ways: by columns, or into two L-shapes in 2 ways. The column split puts two corners in column 4, so only the 2 L-splits work. That gives 2 ways in each case.\nStep 5: The total is 1+1+2+2 = 6. Check: the case where the piece of (1,1) is the whole first column was excluded from the start, so no case is missing. The answer is 6."
      },
      "zh-Hans": {
        "prompt": "一块3×4的方格板有3行4列，由单位正方形组成。用(r, c)表示第r行（从上数）第c列（从左数）的方格。沿格线把这块板剪成4块，每块恰由3个方格组成，并且每块中的每个方格都至少与同一块中的另一个方格共用一条边。四个角上的方格(1,1)、(1,4)、(3,1)、(3,4)被标上记号。若剪出的4块相同，则视为同一种剪法。有多少种剪法使得每一块中恰好含有一个有记号的方格？",
        "hint": "共有4块和4个记号，所以只需数出没有任何一块含有两个记号的剪法。先判断哪种形状的块可能同时含有两个角，再按含(1,1)的那一块的形状分类讨论。",
        "working": "第1步：4块配4个记号，“每块恰有一个记号”等价于“没有一块含两个角”。同一行的两个角相隔3列，3个方格的块无法同时包含它们。所以可能含两个角的块只有整个第一列或整个第四列，这两种形状不能用。\n第2步：含(1,1)的那一块有四种形状：最上面一行的条形{(1,1),(1,2),(1,3)}，或L形{(1,1),(1,2),(2,1)}、{(1,1),(1,2),(2,2)}、{(1,1),(2,1),(2,2)}。\n第3步：若是最上面一行的条形，则含(1,4)的块只能是{(1,4),(2,4),(2,3)}；含(3,4)的块为{(3,2),(3,3),(3,4)}，余下的{(2,1),(2,2),(3,1)}连通，共1种。若是{(1,1),(2,1),(2,2)}，则含(3,1)的块只能是{(3,1),(3,2),(3,3)}（另一种形状{(3,1),(3,2),(2,2)}会重复使用(2,2)）。余下方格中含(1,2)的块只能是{(1,2),(1,3),(1,4)}（否则第四列会成为一整块），共1种。\n第4步：若是{(1,1),(1,2),(2,1)}，则含(3,1)的块不能用(2,1)，所以含(3,2)，有两种候选：最下面一行的直条{(3,1),(3,2),(3,3)}和L形{(3,1),(3,2),(2,2)}。直条无法完成剪法：(2,2)的邻格(1,2)、(2,1)、(3,2)都已被占用，所以含(2,2)的块必须经过(2,3)，只能是{(2,2),(2,3),(2,4)}或{(2,2),(2,3),(1,3)}（{(2,2),(2,3),(3,3)}会重复使用(3,3)）。前者剩下(1,3)、(1,4)、(3,4)，其中(3,4)没有空闲的邻格，被孤立；后者剩下{(1,4),(2,4),(3,4)}，即整个第四列成为一块，含两个角。所以只有L形{(3,1),(3,2),(2,2)}可行。若是{(1,1),(1,2),(2,2)}，则含(2,1)的块只能是{(2,1),(3,1),(3,2)}。两种情形余下的都是第3、4列组成的3×2方格块。把它分成两块各3个方格，共有3种分法：按列分，或分成两个L形（2种）。按列分会使第四列含两个角，所以只有两个L形的分法可用。每种情形各2种。\n第5步：总数为1+1+2+2=6。检验：含(1,1)的块是整个第一列的情形一开始就已排除，没有遗漏的情形。答案是6。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "ellipse",
      "transformation",
      "pythagorean-theorem"
    ],
    "answer": "76",
    "version": {
      "ko": {
        "prompt": "좌표평면 위에 합동인 타원 모양의 영역 세 개가 있다. 각 타원의 장축은 x축과 평행하고, 장축의 길이는 단축의 길이의 2배이다. 세 타원의 중심은 (0, 0), (20, 0), (10, 7)이다. 중심이 (10, 7)인 타원은 나머지 두 타원과 각각 바깥쪽에서 접하고, 어떤 두 타원도 겹치지 않는다. 각 타원의 장축의 길이는 m√p이다. 여기서 m, p는 양의 정수이고 p는 어떤 소수의 제곱으로도 나누어떨어지지 않는다. m+p의 값을 구하시오.",
        "hint": "y축 방향으로 알맞은 배수만큼 늘이면 타원이 원이 된다. 이 변환에서 접하는 성질이 어떻게 되는지, 그리고 접하는 두 원의 중심 거리가 반지름과 어떤 관계인지 생각해 보라.",
        "working": "1단계: 반장축을 a라 하면 반단축은 a/2이다. 모든 점의 y좌표를 2배로 늘이면 각 타원은 반지름 a인 원이 된다. 이 변환은 접하는 성질을 보존하므로 세 중심은 (0,0), (20,0), (10,14)로 바뀌고 원들은 같은 조건으로 접한다.\n2단계: 반지름이 a인 두 원이 바깥쪽에서 접하면 중심 사이의 거리는 2a이다. (0,0)과 (10,14) 사이의 거리는 피타고라스 정리로 √(10²+14²)=√296이다.\n3단계: 따라서 2a=√296=2√74이다. 장축의 길이는 2a이므로 2√74이다.\n4단계: 74=2×37은 제곱인수가 없으므로 m=2, p=74이다.\n5단계: 검산: (0,0)과 (20,0) 사이의 거리 20은 2a=2√74≈17.2보다 크므로 두 원은 겹치지 않아 조건에 맞는다. 따라서 m+p=2+74=76이다."
      },
      "en": {
        "prompt": "In the coordinate plane there are three congruent elliptical regions. The major axis of each ellipse is parallel to the x-axis and is twice as long as its minor axis. The centers of the three ellipses are (0, 0), (20, 0), and (10, 7). The ellipse centered at (10, 7) is externally tangent to each of the other two, and no two ellipses overlap. The major axis of each ellipse has length m√p, where m and p are positive integers and p is not divisible by the square of any prime. What is m + p?",
        "hint": "Stretching the plane vertically by the right factor turns each ellipse into a circle. Think about what this transformation does to tangency, and how the distance between the centers of two tangent circles relates to their radius.",
        "working": "Step 1: Let the semi-major axis be a, so the semi-minor axis is a/2. Doubling every y-coordinate turns each ellipse into a circle of radius a. The map preserves tangency, so the centers become (0,0), (20,0), (10,14) and the circles are tangent in the same way.\nStep 2: Two externally tangent circles of radius a have centers 2a apart. By the Pythagorean theorem, the distance from (0,0) to (10,14) is √(10²+14²) = √296.\nStep 3: So 2a = √296 = 2√74. The major axis has length 2a, which is 2√74.\nStep 4: Since 74 = 2·37 has no square factor, m = 2 and p = 74.\nStep 5: Check: the distance between (0,0) and (20,0) is 20, which is greater than 2a = 2√74 ≈ 17.2, so those two circles do not overlap, as required. Therefore m + p = 2 + 74 = 76."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上有三个全等的椭圆形区域。每个椭圆的长轴都与x轴平行，且长轴的长度是短轴长度的2倍。三个椭圆的中心分别是(0, 0)、(20, 0)和(10, 7)。中心为(10, 7)的椭圆与另外两个椭圆各自外切，并且任意两个椭圆都不重叠。每个椭圆的长轴长为m√p，其中m、p是正整数，且p不能被任何质数的平方整除。求m+p的值。",
        "hint": "沿竖直方向按适当的倍数拉伸整个平面，椭圆就变成圆。想一想这种变换对相切关系有什么影响，以及两个相切的圆的圆心距与半径有什么关系。",
        "working": "第1步：设半长轴为a，则半短轴为a/2。把每个点的纵坐标乘以2，每个椭圆就变成半径为a的圆。这种变换保持相切关系，所以三个中心变为(0,0)、(20,0)、(10,14)，圆之间的相切情形不变。\n第2步：两个半径为a的圆外切时，圆心距为2a。由勾股定理，(0,0)到(10,14)的距离为√(10²+14²)=√296。\n第3步：所以2a=√296=2√74。长轴长为2a，即2√74。\n第4步：因为74=2×37没有平方因子，所以m=2，p=74。\n第5步：检验：(0,0)与(20,0)的距离是20，大于2a=2√74≈17.2，这两个圆不重叠，符合条件。因此m+p=2+74=76。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "sphere",
      "3d-geometry",
      "pythagorean-theorem"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "중심이 O이고 반지름이 10인 구가 있다. 한 점 P를 지나고 서로 수직인 세 평면이 이 구를 자르면 세 개의 원이 생기고, 그 반지름은 각각 8, 6, 2이다. 선분 OP의 길이를 구하시오.",
        "hint": "점 P를 원점으로 하고 세 평면을 좌표평면으로 잡아 보라. 구의 중심에서 각 평면까지의 거리, 그 평면 위 원의 반지름, 구의 반지름 사이에는 직각삼각형 관계가 있다.",
        "working": "1단계: P를 원점으로, 세 평면을 좌표평면 x=0, y=0, z=0으로 잡고 O=(p, q, s)라 하자. 그러면 O에서 세 평면까지의 거리는 각각 |p|, |q|, |s|이다.\n2단계: 평면까지의 거리가 d, 구의 반지름이 R, 그 평면 위 원의 반지름이 r이면 O에서 평면에 내린 수선의 발이 원의 중심이므로 d²+r²=R²이다. 따라서 p²=100−64=36, q²=100−36=64, s²=100−4=96이다.\n3단계: OP²=p²+q²+s²=36+64+96=196이다.\n4단계: OP=√196=14이다. 검산: 세 거리 6, 8, √96은 모두 양수이고 각 거리가 구의 반지름 10보다 작아 원이 실제로 존재한다. 구하는 값은 14이다."
      },
      "en": {
        "prompt": "A sphere with center O and radius 10 meets three mutually perpendicular planes that all pass through a point P. The three circles in which the planes cut the sphere have radii 8, 6, and 2. Find the length OP.",
        "hint": "Put P at the origin and take the three planes as the coordinate planes. For each plane, the distance from the center of the sphere, the radius of the circle in that plane, and the radius of the sphere form a right triangle.",
        "working": "Step 1: Take P as the origin and the three planes as x = 0, y = 0, z = 0, and let O = (p, q, s). The distances from O to the three planes are |p|, |q|, |s|.\nStep 2: If a plane is at distance d from O and cuts the sphere of radius R in a circle of radius r, the foot of the perpendicular from O is the center of that circle, so d² + r² = R². Hence p² = 100 − 64 = 36, q² = 100 − 36 = 64, s² = 100 − 4 = 96.\nStep 3: OP² = p² + q² + s² = 36 + 64 + 96 = 196.\nStep 4: OP = √196 = 14. Check: each of the distances 6, 8, √96 is less than the radius 10, so each circle really exists. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "一个球的球心为O，半径为10。三个互相垂直的平面都经过同一点P，它们截球所得的三个圆的半径分别为8、6和2。求OP的长度。",
        "hint": "把P取作原点，三个平面取作坐标平面。对每个平面，球心到该平面的距离、该平面上截圆的半径和球的半径构成直角三角形。",
        "working": "第1步：以P为原点，三个平面为x=0、y=0、z=0，设O=(p, q, s)。则O到三个平面的距离分别为|p|、|q|、|s|。\n第2步：若某平面到O的距离为d，截半径为R的球所得圆的半径为r，则从O向该平面所作垂线的垂足就是截圆的圆心，所以d²+r²=R²。因此p²=100−64=36，q²=100−36=64，s²=100−4=96。\n第3步：OP²=p²+q²+s²=36+64+96=196。\n第4步：OP=√196=14。检验：三个距离6、8、√96都小于球的半径10，所以三个截圆确实存在。答案是14。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "trigonometric-identity",
      "factoring",
      "trigonometry"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "0 이상 2π 이하인 실수 x 중에서 방정식 sin x + sin 3x + sin 5x = cos x + cos 3x + cos 5x 를 만족하는 x는 모두 몇 개인가?",
        "hint": "양 끝 항끼리 합을 곱으로 바꾸는 공식을 쓰면 두 변에 같은 인수가 나타난다. 그 인수를 묶어 곱이 0인 꼴로 만든 뒤, 인수마다 구간 안의 해를 따로 세고 겹치는지 확인하라.",
        "working": "1단계: sin x + sin 5x = 2 sin 3x cos 2x, cos x + cos 5x = 2 cos 3x cos 2x 이다. 따라서 주어진 식은 sin 3x(2cos 2x + 1) = cos 3x(2cos 2x + 1)이다.\n2단계: 이항하여 묶으면 (2cos 2x + 1)(sin 3x − cos 3x) = 0이므로 cos 2x = −1/2 또는 sin 3x = cos 3x이다.\n3단계: cos 2x = −1/2이면 0 ≤ 2x ≤ 4π에서 2x = 2π/3, 4π/3, 8π/3, 10π/3이므로 x = π/3, 2π/3, 4π/3, 5π/3의 4개이다.\n4단계: sin 3x = cos 3x이면 cos 3x = 0일 때 sin 3x = ±1이 되어 성립하지 않으므로 tan 3x = 1이다. 따라서 3x = π/4 + kπ, 즉 x = (4k+1)π/12이다. 0 ≤ x ≤ 2π에서 4k+1 ≤ 24이므로 k = 0, 1, …, 5의 6개이다.\n5단계: 3단계의 해는 π/12의 짝수 배(4, 8, 16, 20배)이고 4단계의 해는 π/12의 홀수 배이므로 겹치지 않는다. 양 끝 x=0, 2π에서는 좌변이 0, 우변이 3이므로 해가 아니다. 따라서 해의 개수는 4+6=10이다."
      },
      "en": {
        "prompt": "How many values of x with 0 ≤ x ≤ 2π satisfy the equation sin x + sin 3x + sin 5x = cos x + cos 3x + cos 5x?",
        "hint": "Apply a sum-to-product formula to the outer terms on each side, and a common factor will appear. Factor it out to get a product equal to zero, then count the solutions in the interval for each factor separately and check for overlap.",
        "working": "Step 1: sin x + sin 5x = 2 sin 3x cos 2x and cos x + cos 5x = 2 cos 3x cos 2x. So the equation becomes sin 3x (2cos 2x + 1) = cos 3x (2cos 2x + 1).\nStep 2: Moving everything to one side and factoring gives (2cos 2x + 1)(sin 3x − cos 3x) = 0, so cos 2x = −1/2 or sin 3x = cos 3x.\nStep 3: If cos 2x = −1/2, then in 0 ≤ 2x ≤ 4π we get 2x = 2π/3, 4π/3, 8π/3, 10π/3, so x = π/3, 2π/3, 4π/3, 5π/3. That is 4 values.\nStep 4: If sin 3x = cos 3x, then cos 3x ≠ 0 (otherwise sin 3x = ±1 would not equal 0), so tan 3x = 1. Then 3x = π/4 + kπ, so x = (4k+1)π/12. For 0 ≤ x ≤ 2π we need 4k+1 ≤ 24, so k = 0, 1, …, 5. That is 6 values.\nStep 5: The solutions from Step 3 are even multiples of π/12 (4, 8, 16, 20 times) and those from Step 4 are odd multiples, so they do not overlap. At the endpoints x = 0 and 2π the left side is 0 and the right side is 3, so they are not solutions. The total is 4 + 6 = 10."
      },
      "zh-Hans": {
        "prompt": "在0≤x≤2π的范围内，满足方程 sin x + sin 3x + sin 5x = cos x + cos 3x + cos 5x 的x有多少个？",
        "hint": "对每一边两端的项使用和化积公式，两边会出现相同的因式。把它提出来，化成乘积等于零的形式，再分别数出每个因式在区间内的解，并检查是否重复。",
        "working": "第1步：sin x + sin 5x = 2 sin 3x cos 2x，cos x + cos 5x = 2 cos 3x cos 2x。所以原方程化为 sin 3x(2cos 2x + 1) = cos 3x(2cos 2x + 1)。\n第2步：移项并提取公因式，得 (2cos 2x + 1)(sin 3x − cos 3x) = 0，即 cos 2x = −1/2 或 sin 3x = cos 3x。\n第3步：若 cos 2x = −1/2，则在 0≤2x≤4π 内 2x = 2π/3、4π/3、8π/3、10π/3，所以 x = π/3、2π/3、4π/3、5π/3，共4个。\n第4步：若 sin 3x = cos 3x，则 cos 3x≠0（否则 sin 3x = ±1，不可能等于0），所以 tan 3x = 1。于是 3x = π/4 + kπ，即 x = (4k+1)π/12。在 0≤x≤2π 内需 4k+1≤24，所以 k = 0, 1, …, 5，共6个。\n第5步：第3步的解是π/12的偶数倍（4、8、16、20倍），第4步的解是π/12的奇数倍，两组不重复。端点 x=0 和 2π 处左边为0、右边为3，不是解。所以解的个数为4+6=10。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "polynomial",
      "substitution",
      "symmetry",
      "radical"
    ],
    "answer": "504",
    "version": {
      "ko": {
        "prompt": "차수가 4인 다항식 f(x) 중에서 f(2 + √7) = f(2 − √7)을 만족하고, 최고차항의 계수가 1이며, 모든 계수가 −10 이상 10 이하의 정수인 것은 모두 몇 개인가?",
        "hint": "α = 2 + √7은 x² − 4x − 3 = 0의 근이므로 α² = 4α + 3이다. 이 관계로 α의 높은 거듭제곱을 낮추면 f(α)가 A + B√7 꼴로 쓰인다. f(2 − √7)이 어떻게 되는지 비교해 보라.",
        "working": "1단계: f(x) = x⁴ + ax³ + bx² + cx + d라 하자. α = 2 + √7이면 α² = 4α + 3이므로 α³ = 19α + 12, α⁴ = 88α + 57이다. 따라서 f(α) = (88 + 19a + 4b + c)α + (57 + 12a + 3b + d)이다.\n2단계: α = 2 + √7이므로 f(α) = A + B√7 (A, B는 정수)이고 B = 88 + 19a + 4b + c이다. 계수가 정수이므로 f(2 − √7) = A − B√7이다. √7은 무리수이므로 두 값이 같을 조건은 B = 0, 즉 c = −88 − 19a − 4b이다. d는 조건에 관여하지 않는다.\n3단계: a, b, c는 −10 이상 10 이하여야 하므로 |88 + 19a + 4b| ≤ 10이다. 이는 −98 − 19a ≤ 4b ≤ −78 − 19a이다. a = −3이면 b = −10, …, −6의 5개, a = −4이면 b = −5, …, −1의 5개, a = −5이면 b = 0, …, 4의 5개, a = −6이면 b = 4, …, 9의 6개, a = −7이면 b = 9, 10의 2개, a = −2이면 b = −10의 1개이다.\n4단계: a = −1 이상이면 b ≤ −14.75가 필요하고 a = −8 이하이면 b ≥ 13.5가 필요하여 구간을 벗어난다. 따라서 (a, b)는 5+5+5+6+2+1 = 24쌍이고 각각 c가 하나로 정해진다.\n5단계: d는 −10부터 10까지 21가지이므로 구하는 개수는 24 × 21 = 504이다."
      },
      "en": {
        "prompt": "How many polynomials f(x) of degree 4 satisfying f(2 + √7) = f(2 − √7) are there that have leading coefficient 1 and all of whose coefficients are integers between −10 and 10, inclusive?",
        "hint": "Since α = 2 + √7 is a root of x² − 4x − 3 = 0, we have α² = 4α + 3. Use this to reduce higher powers of α so that f(α) takes the form A + B√7, then compare with what happens at 2 − √7.",
        "working": "Step 1: Write f(x) = x⁴ + ax³ + bx² + cx + d. For α = 2 + √7 we have α² = 4α + 3, so α³ = 19α + 12 and α⁴ = 88α + 57. Hence f(α) = (88 + 19a + 4b + c)α + (57 + 12a + 3b + d).\nStep 2: Since α = 2 + √7, f(α) = A + B√7 with A, B integers and B = 88 + 19a + 4b + c. Because the coefficients are integers, f(2 − √7) = A − B√7. As √7 is irrational, the two values are equal exactly when B = 0, that is c = −88 − 19a − 4b. The constant d plays no role in this condition.\nStep 3: We need a, b, c in [−10, 10], so |88 + 19a + 4b| ≤ 10, which means −98 − 19a ≤ 4b ≤ −78 − 19a. For a = −3: b = −10, …, −6 (5 values). For a = −4: b = −5, …, −1 (5). For a = −5: b = 0, …, 4 (5). For a = −6: b = 4, …, 9 (6). For a = −7: b = 9, 10 (2). For a = −2: b = −10 (1).\nStep 4: For a ≥ −1 we would need b ≤ −14.75, and for a ≤ −8 we would need b ≥ 13.5, both outside the allowed range. So there are 5+5+5+6+2+1 = 24 pairs (a, b), and each fixes c.\nStep 5: The constant d can be any of the 21 integers from −10 to 10, so the count is 24 × 21 = 504."
      },
      "zh-Hans": {
        "prompt": "次数为4的多项式f(x)中，满足f(2 + √7) = f(2 − √7)、首项系数为1，且所有系数都是−10到10之间（含−10和10）的整数的多项式共有多少个？",
        "hint": "α = 2 + √7是x² − 4x − 3 = 0的根，所以α² = 4α + 3。利用这个关系降低α的高次幂，使f(α)化成A + B√7的形式，再与f(2 − √7)比较。",
        "working": "第1步：设f(x) = x⁴ + ax³ + bx² + cx + d。对α = 2 + √7，有α² = 4α + 3，所以α³ = 19α + 12，α⁴ = 88α + 57。于是f(α) = (88 + 19a + 4b + c)α + (57 + 12a + 3b + d)。\n第2步：因为α = 2 + √7，所以f(α) = A + B√7（A、B为整数），其中B = 88 + 19a + 4b + c。由于系数都是整数，f(2 − √7) = A − B√7。√7是无理数，所以两值相等当且仅当B = 0，即c = −88 − 19a − 4b。常数项d不影响这个条件。\n第3步：要求a、b、c都在[−10, 10]内，所以|88 + 19a + 4b| ≤ 10，即−98 − 19a ≤ 4b ≤ −78 − 19a。a = −3时b = −10, …, −6，共5个；a = −4时b = −5, …, −1，共5个；a = −5时b = 0, …, 4，共5个；a = −6时b = 4, …, 9，共6个；a = −7时b = 9, 10，共2个；a = −2时b = −10，共1个。\n第4步：若a ≥ −1，则需b ≤ −14.75；若a ≤ −8，则需b ≥ 13.5，都超出范围。所以(a, b)共有5+5+5+6+2+1 = 24对，每一对都唯一确定c。\n第5步：d可取−10到10的21个整数，所以多项式的个数为24 × 21 = 504。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "geometric-probability",
      "regular-polygon",
      "triangle-area",
      "power-scaling-of-length-area-and-volume"
    ],
    "answer": "9/49",
    "version": {
      "ko": {
        "prompt": "정팔각형 ABCDEFGH의 내부에서 점 P를 균등하게 무작위로 택한다. 선분 PA, PB, …, PH로 팔각형을 여덟 개의 삼각형 PAB, PBC, …, PHA로 나눈다. 여덟 개의 삼각형의 넓이가 모두 정팔각형 넓이의 1/14 이상일 확률을 기약분수로 구하시오.",
        "hint": "각 삼각형의 넓이를 P에서 해당 변까지의 거리로 나타내 보세요. 정팔각형에서 서로 마주 보는 두 변은 평행하므로, P에서 그 두 변까지의 거리의 합은 항상 일정합니다.",
        "working": "1) 정팔각형의 한 변의 길이를 s, 변심거리(중심에서 변까지의 거리)를 a라 하면 팔각형의 넓이는 8·(1/2)·s·a = 4sa이다. 삼각형 PAB의 넓이는 (1/2)·s·d이다(d는 P에서 직선 AB까지의 거리).\n2) 조건 (1/2)·s·d ≥ 4sa/14에서 d ≥ 4a/7이다. 여덟 변 모두에 대해 이 부등식이 성립해야 한다.\n3) 마주 보는 두 변은 평행하고 그 사이의 거리는 2a이므로 d(AB)+d(EF)=2a이다. 따라서 두 거리가 모두 4a/7 이상이려면 각각 4a/7 이상 10a/7 이하, 즉 |d − a| ≤ 3a/7이어야 한다. 이것은 나머지 세 쌍의 마주 보는 변에도 똑같이 적용된다.\n4) 정팔각형 내부는 네 쌍 모두 |d − a| < a인 점의 집합이고, 조건을 만족하는 영역은 |d − a| ≤ 3a/7인 점의 집합이다. 따라서 조건을 만족하는 영역은 중심 O를 닮음의 중심으로 하여 정팔각형을 3/7배 축소한 정팔각형이다.\n5) 넓이의 비는 (3/7)^2 = 9/49이므로 구하는 확률은 9/49이다. 확인: 3/7 < 1이므로 축소한 팔각형은 원래 팔각형 안에 들어간다."
      },
      "en": {
        "prompt": "A point P is chosen uniformly at random in the interior of a regular octagon ABCDEFGH. The segments PA, PB, …, PH cut the octagon into eight triangles PAB, PBC, …, PHA. What is the probability that every one of the eight triangles has area at least 1/14 of the area of the octagon? Give the answer as a reduced fraction.",
        "hint": "Write each triangle's area in terms of the distance from P to the corresponding side. Opposite sides of a regular octagon are parallel, so the distances from P to two opposite sides always add up to the same constant.",
        "working": "1) Let the side length be s and the apothem (distance from the center to a side) be a. The octagon has area 8·(1/2)·s·a = 4sa. Triangle PAB has area (1/2)·s·d, where d is the distance from P to line AB.\n2) The condition (1/2)·s·d ≥ 4sa/14 gives d ≥ 4a/7. This must hold for all eight sides.\n3) Opposite sides are parallel and 2a apart, so d(AB)+d(EF)=2a. Both distances are at least 4a/7 exactly when each lies between 4a/7 and 10a/7, i.e. |d − a| ≤ 3a/7. The same holds for the other three pairs of opposite sides.\n4) The octagon's interior is the set where |d − a| < a for all four pairs, and the good region is where |d − a| ≤ 3a/7 for all four pairs. So the good region is the octagon scaled by a factor of 3/7 about its center O.\n5) The area ratio is (3/7)^2 = 9/49, so the probability is 9/49. Check: 3/7 < 1, so the smaller octagon lies inside the original."
      },
      "zh-Hans": {
        "prompt": "在正八边形 ABCDEFGH 的内部均匀随机地取一点 P。连接线段 PA, PB, …, PH，把八边形分成八个三角形 PAB, PBC, …, PHA。求这八个三角形的面积都不小于正八边形面积的 1/14 的概率，答案用最简分数表示。",
        "hint": "把每个三角形的面积用点 P 到相应边的距离表示。正八边形中相对的两条边互相平行，所以 P 到这两条边的距离之和始终是定值。",
        "working": "1) 设正八边形的边长为 s，边心距（中心到边的距离）为 a，则八边形的面积为 8·(1/2)·s·a = 4sa。三角形 PAB 的面积为 (1/2)·s·d，其中 d 是 P 到直线 AB 的距离。\n2) 由 (1/2)·s·d ≥ 4sa/14 得 d ≥ 4a/7。八条边都必须满足这个不等式。\n3) 相对的两条边平行，且相距 2a，所以 d(AB)+d(EF)=2a。两个距离都不小于 4a/7，当且仅当每个距离都在 4a/7 与 10a/7 之间，即 |d − a| ≤ 3a/7。其余三对相对的边同理。\n4) 八边形的内部是四对边都满足 |d − a| < a 的点的集合，而符合条件的区域是四对边都满足 |d − a| ≤ 3a/7 的点的集合。因此符合条件的区域就是以中心 O 为位似中心，把正八边形缩小为原来的 3/7 所得的正八边形。\n5) 面积之比为 (3/7)^2 = 9/49，所以所求概率为 9/49。检验：3/7 < 1，所以缩小后的八边形完全落在原八边形内部。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "recursive-counting",
      "multiplication-principle"
    ],
    "answer": "57",
    "version": {
      "ko": {
        "prompt": "등불 행렬에서 8개의 등불이 나무 모양으로 이어져 있다. 맨 앞에는 선두 등불 하나가 있고, 선두가 아닌 등불은 각각 정확히 하나의 등불에서 불을 받는다. 어떤 등불이 불을 나누어 주는 등불의 수는 0개, 1개, 3개 중 하나이다. 정확히 3개의 등불에 불을 나누어 주는 등불의 경우, 그 3개를 왼쪽에서 오른쪽으로 일렬로 놓으며 놓는 순서가 다르면 서로 다른 배열로 센다. 불을 1개에게만 나누어 주는 등불은 왼쪽·오른쪽을 구별하지 않는다. 가능한 서로 다른 배열의 총수를 구하시오.",
        "hint": "n개의 등불로 이루어진 배열의 수를 T(n)이라 하고, 선두 등불을 제거했을 때 남는 부분이 어떻게 나뉘는지 경우를 나누어 T(n)을 더 작은 값들로 표현하세요.",
        "working": "1) T(n)을 등불이 n개인 배열의 수라 하자. 선두를 제거하면 선두가 1개에게 불을 줄 때는 n−1개짜리 배열 하나가 남아 T(n−1)가지이고, 3개에게 줄 때는 크기 a, b, c (a+b+c=n−1, 각각 1 이상)인 세 배열이 순서대로 놓이므로 T(a)T(b)T(c)를 모든 순서쌍 (a,b,c)에 대해 더한다(곱의 법칙). 따라서 T(n)=T(n−1)+Σ T(a)T(b)T(c)이고, 선두가 0개에게 줄 수 있는 경우는 n=1일 때뿐이다.\n2) T(1)=1이고, T(2)=T(1)=1, T(3)=T(2)=1이다(합이 2인 세 양의 정수 쌍은 없다). T(4)=T(3)+T(1)^3=1+1=2이다.\n3) T(5): 합이 4인 (2,1,1) 순열 3개, 3·1=3이므로 T(5)=2+3=5. T(6): 합이 5인 (3,1,1)×3→3, (2,2,1)×3→3이므로 6이고 T(6)=5+6=11.\n4) T(7): 합이 6인 (4,1,1)×3→3·2=6, (3,2,1)×6→6, (2,2,2)×1→1이므로 13이고 T(7)=11+13=24.\n5) T(8): 합이 7인 (5,1,1)×3→3·5=15, (4,2,1)×6→6·2=12, (3,3,1)×3→3, (3,2,2)×3→3이므로 33이고 T(8)=24+33=57.\n확인: 합이 7인 세 양의 정수의 순서쌍은 C(6,2)=15개이고 3+6+3+3=15로 맞는다. 답은 57이다."
      },
      "en": {
        "prompt": "In a lantern parade, 8 lanterns are connected in a tree shape. There is one lead lantern, and every other lantern is lit by exactly one lantern. Each lantern passes its light on to exactly 0, 1, or 3 other lanterns. When a lantern lights exactly three lanterns, those three are placed in a left-to-right order, and different orders count as different formations. A lantern that lights only one lantern has no left/right choice. How many different formations are possible?",
        "hint": "Let T(n) be the number of formations with n lanterns. Remove the lead lantern and split into cases by how many lanterns it lights, so that T(n) is expressed through smaller values.",
        "working": "1) Let T(n) be the number of formations with n lanterns. Removing the lead lantern: if it lights one lantern, one formation of n−1 lanterns remains, giving T(n−1) ways; if it lights three, an ordered triple of formations of sizes a, b, c (a+b+c=n−1, each at least 1) remains, giving T(a)T(b)T(c) by the multiplication principle, summed over all ordered triples. So T(n)=T(n−1)+Σ T(a)T(b)T(c), and the case of lighting none occurs only for n=1.\n2) T(1)=1, T(2)=T(1)=1, T(3)=T(2)=1 (no three positive integers sum to 2). T(4)=T(3)+T(1)^3=1+1=2.\n3) T(5): triples summing to 4 are the 3 arrangements of (2,1,1), contributing 3·1=3, so T(5)=2+3=5. T(6): (3,1,1)×3 gives 3 and (2,2,1)×3 gives 3, total 6, so T(6)=5+6=11.\n4) T(7): triples summing to 6: (4,1,1)×3 gives 3·2=6, (3,2,1)×6 gives 6, (2,2,2)×1 gives 1, total 13, so T(7)=11+13=24.\n5) T(8): triples summing to 7: (5,1,1)×3 gives 3·5=15, (4,2,1)×6 gives 6·2=12, (3,3,1)×3 gives 3, (3,2,2)×3 gives 3, total 33, so T(8)=24+33=57.\nCheck: there are C(6,2)=15 ordered triples summing to 7 and 3+6+3+3=15. The answer is 57."
      },
      "zh-Hans": {
        "prompt": "在灯笼游行中，8 个灯笼连成树形。最前面有一个领头灯笼，其余每个灯笼都恰好从一个灯笼取火。每个灯笼把火传给恰好 0 个、1 个或 3 个其他灯笼。若一个灯笼恰好点燃三个灯笼，这三个灯笼从左到右排成一列，排列顺序不同就算不同的队形；只点燃一个灯笼时，不分左右。求不同队形的总数。",
        "hint": "设 n 个灯笼的队形数为 T(n)。去掉领头灯笼，按它点燃几个灯笼分类，把 T(n) 用更小的 T 值表示出来。",
        "working": "1) 设 T(n) 为 n 个灯笼的队形数。去掉领头灯笼：若它点燃 1 个灯笼，则剩下一个 n−1 个灯笼的队形，有 T(n−1) 种；若点燃 3 个，则剩下大小依次为 a, b, c（a+b+c=n−1，各不小于 1）的三个队形，按乘法原理有 T(a)T(b)T(c) 种，对所有有序三元组求和。因此 T(n)=T(n−1)+ΣT(a)T(b)T(c)，点燃 0 个的情形只在 n=1 时出现。\n2) T(1)=1，T(2)=T(1)=1，T(3)=T(2)=1（没有三个正整数之和为 2）。T(4)=T(3)+T(1)^3=1+1=2。\n3) T(5)：和为 4 的三元组是 (2,1,1) 的 3 种排列，贡献 3·1=3，故 T(5)=2+3=5。T(6)：(3,1,1)×3 得 3，(2,2,1)×3 得 3，共 6，故 T(6)=5+6=11。\n4) T(7)：和为 6 的三元组：(4,1,1)×3 得 3·2=6，(3,2,1)×6 得 6，(2,2,2)×1 得 1，共 13，故 T(7)=11+13=24。\n5) T(8)：和为 7 的三元组：(5,1,1)×3 得 3·5=15，(4,2,1)×6 得 6·2=12，(3,3,1)×3 得 3，(3,2,2)×3 得 3，共 33，故 T(8)=24+33=57。\n检验：和为 7 的有序三元组共 C(6,2)=15 个，而 3+6+3+3=15。答案为 57。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "telescoping",
      "polynomial",
      "difference-of-squares"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "0과 1 사이에 x^3 + 2x^2 = 2를 만족하는 실수 x가 유일하게 존재한다. 이 x에 대하여 무한곱 (1 + x^2)(1 + x^4)(1 + x^8)(1 + x^16)… 이 ax^2 + bx + c와 같게 되는 정수 a, b, c가 유일하게 존재한다. a + b + c의 값을 구하시오.",
        "hint": "곱 전체에 (1 − x^2)를 곱하면 합차 공식이 연달아 적용되어 대부분의 항이 사라집니다. 그런 다음 x^3과 x^4를 x의 2차 이하 식으로 바꾸어 정리하세요.",
        "working": "1) (1 − x^2)(1 + x^2) = 1 − x^4, (1 − x^4)(1 + x^4) = 1 − x^8, … 이므로 n개의 인수까지 곱한 값에 (1 − x^2)를 곱하면 1 − x^(2^(n+1))이 된다. 0 < x < 1이므로 n이 커질 때 x^(2^(n+1))은 0에 수렴하고, 따라서 무한곱 = 1/(1 − x^2)이다.\n2) 조건 x^3 = 2 − 2x^2에서 x^4 = 2x − 2x^3 = 4x^2 + 2x − 4이다.\n3) (1 − x^2)(ax^2 + bx + c) = 1이 되도록 전개하여 x^3, x^4를 위 식으로 바꾸면 x^2의 계수는 −3a + 2b − c, x의 계수는 b − 2a, 상수항은 c + 4a − 2b가 된다.\n4) g(x) = x^3 + 2x^2 − 2라 하면 유리근 후보 ±1, ±2에서 g(1) = 1, g(−1) = −1, g(2) = 14, g(−2) = −2로 모두 0이 아니므로 g는 유리수 범위에서 기약이고, 따라서 1, x, x^2는 유리수 위에서 일차독립이다. 그러므로 −3a + 2b − c = 0, b − 2a = 0, c + 4a − 2b = 1이다.\n5) 둘째 식에서 b = 2a, 셋째 식에서 c = 1이고, 첫째 식에서 −3a + 4a − 1 = 0이므로 a = 1, b = 2이다. 곱은 x^2 + 2x + 1이므로 a + b + c = 4이다. 확인: x ≈ 0.8393에서 1/(1 − x^2) ≈ 3.383, (1 + x)^2 ≈ 3.383로 일치한다."
      },
      "en": {
        "prompt": "There is a unique real number x between 0 and 1 such that x^3 + 2x^2 = 2. For that x, there exist unique integers a, b, and c such that the infinite product (1 + x^2)(1 + x^4)(1 + x^8)(1 + x^16)… equals ax^2 + bx + c. What is a + b + c?",
        "hint": "Multiply the whole product by (1 − x^2); the difference of squares applies repeatedly and almost everything cancels. Then rewrite x^3 and x^4 using polynomials of degree at most 2 in x.",
        "working": "1) (1 − x^2)(1 + x^2) = 1 − x^4, (1 − x^4)(1 + x^4) = 1 − x^8, and so on. So multiplying the first n factors by (1 − x^2) gives 1 − x^(2^(n+1)). Since 0 < x < 1, this tends to 1, so the infinite product equals 1/(1 − x^2).\n2) From x^3 = 2 − 2x^2 we get x^4 = 2x − 2x^3 = 4x^2 + 2x − 4.\n3) Require (1 − x^2)(ax^2 + bx + c) = 1. Expanding and replacing x^3 and x^4 gives coefficient −3a + 2b − c on x^2, b − 2a on x, and constant c + 4a − 2b.\n4) Let g(x) = x^3 + 2x^2 − 2. The rational-root candidates ±1, ±2 give g(1) = 1, g(−1) = −1, g(2) = 14, g(−2) = −2, none zero, so g has no rational root and is irreducible over the rationals; hence 1, x, x^2 are linearly independent over the rationals. Hence −3a + 2b − c = 0, b − 2a = 0, c + 4a − 2b = 1.\n5) Then b = 2a and c = 1, and the first equation gives −3a + 4a − 1 = 0, so a = 1, b = 2. The product is x^2 + 2x + 1, so a + b + c = 4. Check: for x ≈ 0.8393, 1/(1 − x^2) ≈ 3.383 and (1 + x)^2 ≈ 3.383."
      },
      "zh-Hans": {
        "prompt": "在 0 与 1 之间存在唯一的实数 x，满足 x^3 + 2x^2 = 2。对这个 x，存在唯一的一组整数 a, b, c，使得无穷乘积 (1 + x^2)(1 + x^4)(1 + x^8)(1 + x^16)… 等于 ax^2 + bx + c。求 a + b + c 的值。",
        "hint": "把整个乘积乘以 (1 − x^2)，平方差公式会连续使用，大部分项互相抵消。然后把 x^3 和 x^4 化成 x 的次数不超过 2 的式子。",
        "working": "1) (1 − x^2)(1 + x^2) = 1 − x^4，(1 − x^4)(1 + x^4) = 1 − x^8，依此类推。所以前 n 个因式的乘积再乘以 (1 − x^2) 等于 1 − x^(2^(n+1))。因为 0 < x < 1，当 n 增大时它趋于 1，所以无穷乘积等于 1/(1 − x^2)。\n2) 由 x^3 = 2 − 2x^2 得 x^4 = 2x − 2x^3 = 4x^2 + 2x − 4。\n3) 要求 (1 − x^2)(ax^2 + bx + c) = 1。展开并把 x^3、x^4 代换后，x^2 的系数为 −3a + 2b − c，x 的系数为 b − 2a，常数项为 c + 4a − 2b。\n4) 记 g(x) = x^3 + 2x^2 − 2。有理根候选 ±1, ±2 代入得 g(1) = 1，g(−1) = −1，g(2) = 14，g(−2) = −2，都不为 0，所以 g 没有有理根，在有理数域上不可约，因此 1, x, x^2 在有理数域上线性无关。所以 −3a + 2b − c = 0，b − 2a = 0，c + 4a − 2b = 1。\n5) 于是 b = 2a，c = 1，代入第一式得 −3a + 4a − 1 = 0，故 a = 1，b = 2。乘积为 x^2 + 2x + 1，所以 a + b + c = 4。检验：x ≈ 0.8393 时，1/(1 − x^2) ≈ 3.383，(1 + x)^2 ≈ 3.383，吻合。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "tangent-circles",
      "trapezoid",
      "tangent-line",
      "trigonometry"
    ],
    "answer": "27",
    "version": {
      "ko": {
        "prompt": "사다리꼴 ABCD에서 AB ∥ CD, AB = 12, ∠DAB = ∠ABC = 120°이다. 사다리꼴 안에 있는 두 원 ω_1, ω_2가 다음과 같다: ω_1은 AB, AD, CD에 접하고, ω_2는 AB, BC, CD에 접하며, ω_1과 ω_2는 서로 외접한다. 두 원의 중심 사이의 거리는 m − n√p (m, n, p는 양의 정수이고 p는 어떤 소수의 제곱으로도 나누어떨어지지 않는다)이다. m + n + p의 값을 구하시오.",
        "hint": "두 원 모두 평행한 두 직선 AB, CD에 접하므로 반지름이 같습니다. 꼭짓점 A에서 두 접선이 이루는 각의 이등분선 위에 중심이 있음을 이용하여 중심의 좌표를 반지름으로 나타내세요.",
        "working": "1) A = (0, 0), B = (12, 0)으로 놓고 사다리꼴이 AB 위쪽에 있다고 하자. 두 원은 평행선 AB, CD에 모두 접하므로 반지름이 같고, 그 값을 r라 하자.\n2) ω_1은 A에서 만나는 두 직선 AB, AD에 접하고 ∠DAB = 120°이므로 중심은 AB와 60°를 이루는 이등분선 위에 있다. 중심에서 AB까지의 거리가 r이므로 중심은 O_1 = (r/√3, r)이다. 대칭으로 ω_2의 중심은 O_2 = (12 − r/√3, r)이다.\n3) 두 원이 외접하므로 O_1O_2 = 2r이고, O_1O_2 = 12 − 2r/√3이다. 따라서 12 − 2r/√3 = 2r이다.\n4) r = 12 / (2 + 2/√3) = 6√3/(√3 + 1) = 3√3(√3 − 1) = 9 − 3√3이다.\n5) 중심 사이의 거리는 2r = 18 − 6√3이므로 m = 18, n = 6, p = 3이고 m + n + p = 27이다. 확인: r ≈ 3.80일 때 12 − 2r/√3 ≈ 7.61 = 2r로 성립한다."
      },
      "en": {
        "prompt": "In trapezoid ABCD, AB ∥ CD, AB = 12, and ∠DAB = ∠ABC = 120°. Circles ω_1 and ω_2 lie inside the trapezoid as follows: ω_1 is tangent to AB, AD, and CD; ω_2 is tangent to AB, BC, and CD; and ω_1 and ω_2 are externally tangent to each other. The distance between the centers of ω_1 and ω_2 is m − n√p, where m, n, and p are positive integers and p is not divisible by the square of any prime. What is m + n + p?",
        "hint": "Both circles are tangent to the two parallel lines AB and CD, so they have equal radii. Use the fact that a center lies on the bisector of the angle between the two tangent lines at A to write the centers' coordinates in terms of the radius.",
        "working": "1) Put A = (0, 0) and B = (12, 0), with the trapezoid above AB. Both circles are tangent to the parallel lines AB and CD, so they have the same radius; call it r.\n2) ω_1 is tangent to lines AB and AD, which meet at A with ∠DAB = 120°, so its center lies on the bisector making a 60° angle with AB. Its distance to AB is r, so its center is O_1 = (r/√3, r). By symmetry, the center of ω_2 is O_2 = (12 − r/√3, r).\n3) The circles are externally tangent, so O_1O_2 = 2r, while O_1O_2 = 12 − 2r/√3. Hence 12 − 2r/√3 = 2r.\n4) r = 12 / (2 + 2/√3) = 6√3/(√3 + 1) = 3√3(√3 − 1) = 9 − 3√3.\n5) The distance between centers is 2r = 18 − 6√3, so m = 18, n = 6, p = 3 and m + n + p = 27. Check: for r ≈ 3.80, 12 − 2r/√3 ≈ 7.61 = 2r."
      },
      "zh-Hans": {
        "prompt": "梯形 ABCD 中，AB ∥ CD，AB = 12，∠DAB = ∠ABC = 120°。梯形内有两个圆 ω_1 和 ω_2：ω_1 与 AB, AD, CD 相切，ω_2 与 AB, BC, CD 相切，并且 ω_1 与 ω_2 外切。两圆圆心之间的距离为 m − n√p，其中 m, n, p 为正整数，且 p 不能被任何素数的平方整除。求 m + n + p 的值。",
        "hint": "两个圆都与平行线 AB 和 CD 相切，所以半径相等。利用圆心在顶点 A 处两条切线所成角的平分线上，把圆心坐标用半径表示出来。",
        "working": "1) 设 A = (0, 0)，B = (12, 0)，梯形在 AB 的上方。两圆都与平行线 AB, CD 相切，所以半径相等，记为 r。\n2) ω_1 与在 A 点相交的两条直线 AB, AD 相切，且 ∠DAB = 120°，所以圆心在与 AB 成 60° 的角平分线上。圆心到 AB 的距离为 r，故圆心为 O_1 = (r/√3, r)。由对称性，ω_2 的圆心为 O_2 = (12 − r/√3, r)。\n3) 两圆外切，所以 O_1O_2 = 2r，而 O_1O_2 = 12 − 2r/√3。因此 12 − 2r/√3 = 2r。\n4) r = 12 / (2 + 2/√3) = 6√3/(√3 + 1) = 3√3(√3 − 1) = 9 − 3√3。\n5) 圆心距为 2r = 18 − 6√3，所以 m = 18，n = 6，p = 3，m + n + p = 27。检验：r ≈ 3.80 时，12 − 2r/√3 ≈ 7.61 = 2r，成立。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "modular-arithmetic",
      "chinese-remainder-theorem",
      "prime-factorization"
    ],
    "answer": "15561",
    "version": {
      "ko": {
        "prompt": "m은 양의 정수이고, m보다 작은 양의 정수 x 중에서 x^3 − 1이 m의 배수가 되는 것이 적어도 30개 있다고 한다. m의 최솟값을 구하시오.",
        "hint": "중국인의 나머지 정리로 m의 소인수분해 꼴 p^e마다 x^3 ≡ 1 (mod p^e)의 해의 개수를 따로 세고, 그 곱으로 전체 해의 개수를 구하세요. 해가 3개가 되는 p^e가 어떤 것인지 찾는 것이 핵심입니다.",
        "working": "1) 중국인의 나머지 정리에 의해 x^3 ≡ 1 (mod m)의 법 m에 대한 해의 개수는 m의 각 소수 거듭제곱 p^e(p^e가 m을 정확히 나눔)에 대한 x^3 ≡ 1 (mod p^e)의 해의 개수의 곱이다. x = 0은 해가 아니므로 m보다 작은 양의 정수 해의 개수는 이 곱과 같다.\n2) 홀수 소수 p에 대해 법 p^e의 단위군은 위수 φ(p^e)인 순환군이므로 x^3 ≡ 1의 해의 개수는 gcd(3, φ(p^e))이다. 이 값이 3이 되는 것은 p ≡ 1 (mod 3)(이때 3 | p − 1)이거나 p = 3, e ≥ 2(이때 φ = 2·3^(e−1))일 때뿐이고, p ≡ 2 (mod 3)이거나 3^1(φ = 2)이면 해가 1개이다. p = 2이면 법 2^e의 단위군의 위수는 2^(e−1)(e = 1이면 1)이므로 세제곱 사상은 전단사이고, 따라서 해는 정확히 1개이다.\n3) 따라서 전체 해의 개수는 3^k이다(k는 해가 3개가 되는 소수 거듭제곱 인수의 개수). 3^3 = 27 < 30 ≤ 81 = 3^4이므로 k ≥ 4이어야 한다.\n4) 서로소인 이런 소수 거듭제곱 인수는 서로 다른 소수를 쓰므로, 같은 소수에서는 가장 작은 거듭제곱만 쓰는 것이 유리하다. 소수 3에서는 9, p ≡ 1 (mod 3)인 소수에서는 p 자신이 가장 작다. 해가 3개가 되는 서로 다른 소수 쪽의 가장 작은 값은 7, 9, 13, 19, 31, …이므로, 해가 3개인 가장 작은 서로소 인수 네 개는 7, 9, 13, 19이다. m은 해가 3개인 인수 k ≥ 4개의 곱 이상이므로 m ≥ 7·9·13·19이다.\n5) m = 7·9·13·19 = 15561이고 이때 해의 개수는 81 ≥ 30이다. 따라서 최솟값은 15561이다."
      },
      "en": {
        "prompt": "Let m be a positive integer such that there are at least 30 positive integers x less than m for which x^3 − 1 is a multiple of m. What is the least possible value of m?",
        "hint": "By the Chinese Remainder Theorem, count the solutions of x^3 ≡ 1 separately modulo each prime power p^e dividing m and multiply. The key is to find which prime powers give exactly 3 solutions.",
        "working": "1) By the Chinese Remainder Theorem, the number of solutions of x^3 ≡ 1 (mod m) is the product of the numbers of solutions modulo each prime power p^e exactly dividing m. Since x = 0 is not a solution, this also counts the positive integers x < m.\n2) For an odd prime p, the unit group modulo p^e is cyclic of order φ(p^e), so the number of solutions of x^3 ≡ 1 is gcd(3, φ(p^e)). This equals 3 only when p ≡ 1 (mod 3) (then 3 | p − 1), or p = 3 with e ≥ 2 (then φ = 2·3^(e−1)); when p ≡ 2 (mod 3), or for 3^1 (φ = 2), there is just 1 solution. For p = 2, the unit group modulo 2^e has order 2^(e−1) (order 1 when e = 1), so cubing is a bijection and there is exactly one solution.\n3) So the total count is 3^k, where k is the number of prime-power factors with 3 solutions. Since 3^3 = 27 < 30 ≤ 81 = 3^4, we need k ≥ 4.\n4) Pairwise coprime factors of this type use distinct primes, so for each prime the smallest usable power is best: 9 for the prime 3, and p itself for a prime p ≡ 1 (mod 3). The smallest values from distinct primes are 7, 9, 13, 19, 31, …, so the least four pairwise coprime prime-power factors contributing 3 roots are 7, 9, 13, 19. Since m is at least the product of k ≥ 4 such factors, m ≥ 7·9·13·19.\n5) m = 7·9·13·19 = 15561, with 81 ≥ 30 solutions. So the least value is 15561."
      },
      "zh-Hans": {
        "prompt": "设 m 是正整数，且小于 m 的正整数 x 中，使 x^3 − 1 是 m 的倍数的至少有 30 个。求 m 的最小可能值。",
        "hint": "用中国剩余定理，对 m 的每个素数幂因子 p^e 分别数出 x^3 ≡ 1 (mod p^e) 的解的个数，再相乘。关键是找出哪些素数幂恰好有 3 个解。",
        "working": "1) 由中国剩余定理，x^3 ≡ 1 (mod m) 的解数等于对 m 的每个素数幂因子 p^e（p^e 恰好整除 m），x^3 ≡ 1 (mod p^e) 的解数之积。x = 0 不是解，所以这也就是小于 m 的正整数解的个数。\n2) 对奇素数 p，模 p^e 的单位群是阶为 φ(p^e) 的循环群，所以 x^3 ≡ 1 的解数为 gcd(3, φ(p^e))。只有当 p ≡ 1 (mod 3)（此时 3 | p − 1），或 p = 3 且 e ≥ 2（此时 φ = 2·3^(e−1)）时它等于 3；当 p ≡ 2 (mod 3) 或 3^1（φ = 2）时只有 1 个解。对 p = 2，模 2^e 的单位群的阶为 2^(e−1)（e = 1 时为 1），所以立方映射是双射，恰有 1 个解。\n3) 因此总解数为 3^k，其中 k 是有 3 个解的素数幂因子的个数。由于 3^3 = 27 < 30 ≤ 81 = 3^4，需要 k ≥ 4。\n4) 两两互素的这类因子使用互不相同的素数，所以对每个素数取最小的可用幂最有利：素数 3 取 9，素数 p ≡ 1 (mod 3) 取 p 本身。来自不同素数的最小取值依次为 7, 9, 13, 19, 31, …，所以贡献 3 个解的最小的四个两两互素的素数幂因子是 7, 9, 13, 19。由于 m 至少是 k ≥ 4 个这类因子的乘积，所以 m ≥ 7·9·13·19。\n5) m = 7·9·13·19 = 15561，此时解数为 81 ≥ 30。所以最小值为 15561。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2026 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
