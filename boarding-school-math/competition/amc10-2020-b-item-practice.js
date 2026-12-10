(function(root){
  const previous=root.GFIELDAMCItemPractice;
  const items=
[
  {
    "number": 1,
    "answer": "33",
    "tags": [
      "whole-number-operations"
    ],
    "version": {
      "ko": {
        "prompt": "한 인쇄소에서 안내 카드를 23묶음 만들었고, 한 묶음에는 카드가 14장씩 들어 있다. 검수용으로 카드 91장을 따로 빼고 나머지를 7장씩 포장한다. 완전히 포장되는 묶음은 몇 개인가?",
        "hint": "먼저 만든 카드의 전체 수를 구한 다음, 따로 뺀 수를 빼고 포장 단위로 나누세요.",
        "working": "1. 전체 카드 수는 23 × 14 = 322장이다.\n2. 검수용 91장을 빼면 322 − 91 = 231장이 남고, 231 ÷ 7 = 33이므로 33묶음이다.\n3. 검산: 33 × 7 + 91 = 322이고, 23 × 14도 322이므로 계산이 맞다."
      },
      "en": {
        "prompt": "A print shop makes 23 batches of information cards, with 14 cards in each batch. It sets aside 91 cards for inspection and packs the rest into packets of 7 cards each. How many complete packets can it make?",
        "hint": "Find the total number of cards first, then subtract the inspected cards and divide by the packet size.",
        "working": "1. The shop makes 23 × 14 = 322 cards.\n2. After setting aside 91, it has 322 − 91 = 231 cards; 231 ÷ 7 = 33, so it can make 33 packets.\n3. Check: 33 × 7 + 91 = 322, which matches 23 × 14."
      },
      "zh-Hans": {
        "prompt": "一家印刷店制作了23批说明卡，每批14张。它先抽出91张作检查，再把其余的卡每7张装成一包。可以装成多少整包？",
        "hint": "先求说明卡的总数，再减去抽出的卡片，最后按每包的张数来分。",
        "working": "1. 说明卡总数是23 × 14 = 322张。\n2. 抽出91张后还剩322 − 91 = 231张；231 ÷ 7 = 33，所以可以装成33包。\n3. 核对：33 × 7 + 91 = 322，而23 × 14也等于322，结果吻合。"
      }
    }
  },
  {
    "number": 2,
    "answer": "8",
    "tags": [
      "volume",
      "cube-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "모서리 길이가 양의 정수 cm인 정육면체의 모든 모서리를 3cm씩 늘려 더 큰 정육면체를 만들었다. 새 정육면체의 부피는 처음보다 819cm³ 더 크다. 처음 정육면체의 모서리 길이는 몇 cm인가?",
        "hint": "처음 모서리 길이를 x로 두고, 두 정육면체의 부피 차를 식으로 나타내세요.",
        "working": "1. 처음 모서리 길이를 x cm라 하면 부피 차는 (x + 3)³ − x³ = 819이다.\n2. 전개하고 정리하면 9x² + 27x + 27 = 819, 즉 x² + 3x − 88 = 0 = (x + 11)(x − 8)이다. 양의 해는 x = 8이다.\n3. 검산: 새 모서리는 11cm이고, 11³ − 8³ = 1331 − 512 = 819cm³이므로 조건에 맞는다."
      },
      "en": {
        "prompt": "A cube has an edge length that is a positive whole number of centimeters. Each edge is lengthened by 3 cm to form a larger cube. The new cube's volume is 819 cm³ greater than the original cube's volume. What is the original edge length, in centimeters?",
        "hint": "Let x be the original edge length and write an equation for the difference of the two cube volumes.",
        "working": "1. If the original edge is x cm, the volume difference is (x + 3)³ − x³ = 819.\n2. Expanding and simplifying gives 9x² + 27x + 27 = 819, or x² + 3x − 88 = 0 = (x + 11)(x − 8). The positive solution is x = 8.\n3. Check: the new edge is 11 cm, and 11³ − 8³ = 1331 − 512 = 819 cm³, as required."
      },
      "zh-Hans": {
        "prompt": "一个棱长为正整数厘米的正方体，把每条棱都加长3厘米，得到一个较大的正方体。新正方体的体积比原来多819立方厘米。原来正方体的棱长是多少厘米？",
        "hint": "设原来的棱长为x厘米，写出两个正方体的体积差所满足的方程。",
        "working": "1. 设原来的棱长为x厘米，则体积差满足(x + 3)³ − x³ = 819。\n2. 展开并整理得9x² + 27x + 27 = 819，即x² + 3x − 88 = 0 = (x + 11)(x − 8)。正数解是x = 8。\n3. 核对：新棱长是11厘米，11³ − 8³ = 1331 − 512 = 819立方厘米，符合题意。"
      }
    }
  },
  {
    "number": 3,
    "answer": "48",
    "tags": [
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "등산로 지도에서 두 지점 사이의 거리는 5.6cm이고, 실제 거리는 21km이다. 같은 지도에서 다른 두 지점 사이의 거리가 12.8cm라면 실제 거리는 몇 km인가?",
        "hint": "지도 거리와 실제 거리의 비율은 일정하므로, 먼저 지도 1cm에 해당하는 실제 거리를 구하세요.",
        "working": "1. 실제 거리 ÷ 지도 거리의 비율은 일정하다. 지도 1cm는 21 ÷ 5.6 = 3.75km에 해당한다.\n2. 따라서 지도에서 12.8cm인 구간의 실제 거리는 12.8 × 3.75 = 48km이다.\n3. 검산: 지도 거리의 비는 12.8 ÷ 5.6 = 16/7이고 실제 거리의 비도 48 ÷ 21 = 16/7로 같다."
      },
      "en": {
        "prompt": "On a hiking map, the distance between two points is 5.6 cm, representing an actual distance of 21 km. On the same map, another pair of points is 12.8 cm apart. What is the actual distance between that pair, in kilometers?",
        "hint": "The ratio of actual distance to map distance is constant. First find the actual distance represented by 1 cm on the map.",
        "working": "1. The actual-distance-to-map-distance ratio is constant. Each centimeter represents 21 ÷ 5.6 = 3.75 km.\n2. Thus 12.8 cm represents 12.8 × 3.75 = 48 km.\n3. Check: 12.8 ÷ 5.6 = 16/7, and 48 ÷ 21 = 16/7, so the two distances have the same scale."
      },
      "zh-Hans": {
        "prompt": "一张徒步路线图上，两点相距5.6厘米，对应的实际距离是21千米。同一张地图上，另一对点相距12.8厘米。这两点之间的实际距离是多少千米？",
        "hint": "地图距离与实际距离的比保持不变。先求地图上1厘米代表多少实际距离。",
        "working": "1. 实际距离与地图距离的比是固定的。地图上每1厘米代表21 ÷ 5.6 = 3.75千米。\n2. 因此，地图上12.8厘米代表12.8 × 3.75 = 48千米。\n3. 核对：12.8 ÷ 5.6 = 16/7，48 ÷ 21也等于16/7，两组距离的比例一致。"
      }
    }
  },
  {
    "number": 4,
    "answer": "173",
    "tags": [
      "prime",
      "angle-sum"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형의 세 내각의 크기는 모두 정수 도수이고, 각의 크기를 나타내는 세 정수는 모두 소수(素數)이다. 이 삼각형에서 가장 큰 내각으로 가능한 최대 크기는 몇 도인가?",
        "hint": "다른 두 내각은 각각 가장 작은 소수 도수보다 작을 수 없으므로, 가장 큰 각의 상한부터 구하세요.",
        "working": "1. 삼각형의 내각의 합은 180°이고, 소수인 각의 크기는 최소 2°이다. 따라서 가장 큰 각 A는 A ≤ 180° − 2° − 2° = 176°이다.\n2. 176 이하의 가장 큰 소수 후보는 173이다. √173<14이므로 √173 이하의 소수 2, 3, 5, 7, 11, 13만 확인하면 된다. 어느 수도 173을 나누지 않으므로 173은 소수이다.\n3. 나머지 7°는 2°와 5°로 나눌 수 있고 두 수 모두 소수이다. 따라서 173°+2°+5°=180°인 삼각형이 가능하므로 최댓값은 173°이다.\n4. 확인: 173°를 넘는 소수 각은 179°뿐이지만, 나머지 두 각의 합이 1°가 되어 각각 최소 2°여야 한다는 조건에 어긋난다."
      },
      "en": {
        "prompt": "The three interior angles of a triangle have whole-number measures in degrees, and all three measures are prime numbers. What is the greatest possible measure, in degrees, of the triangle's largest angle?",
        "hint": "Each of the other two angles must be at least the smallest prime number of degrees. Use this to bound the largest angle.",
        "working": "1. A triangle's angles sum to 180°, and each prime angle measure is at least 2°. Thus the largest angle A satisfies A ≤ 180° − 2° − 2° = 176°.\n2. The greatest prime at most 176 is 173. None of the primes 2, 3, 5, 7, 11, or 13 (the primes no greater than √173) divides 173.\n3. Check attainability: the remaining 7° can be 2° + 5°, both prime measures, and 173° + 2° + 5° = 180°. So the maximum largest angle is 173°."
      },
      "zh-Hans": {
        "prompt": "一个三角形的三个内角都是整数度数，而且每个度数都是质数。这个三角形的最大内角可能达到的最大值是多少度？",
        "hint": "另外两个内角至少各为最小的质数度数，先据此求出最大角的上界。",
        "working": "1. 三角形内角和为180°，每个质数角至少为2°。因此最大角A满足A ≤ 180° − 2° − 2° = 176°。\n2. 不超过176的最大质数是173。小于或等于√173的质数只有2、3、5、7、11、13，它们都不能整除173。\n3. 核对可达到：剩下的7°可分成2°和5°，两者都是质数度数，而且173° + 2° + 5° = 180°。所以最大内角可达173°。"
      }
    }
  },
  {
    "number": 5,
    "answer": "560",
    "tags": [
      "multiset-permutations"
    ],
    "version": {
      "ko": {
        "prompt": "박물관 안내판에 잎 모양 아이콘 3개, 물결 모양 아이콘 3개, 산 모양 아이콘 2개를 한 줄로 놓는다. 같은 모양 아이콘끼리는 서로 구별되지 않고, 서로 다른 모양은 구별된다. 서로 다른 배열은 몇 가지인가?",
        "hint": "우선 아이콘 8개가 모두 서로 다르다고 세고, 같은 모양끼리 자리를 바꾸는 중복을 나누어 없애세요.",
        "working": "1. 아이콘 8개가 모두 서로 다르다고 잠시 표시하면 배열은 8!가지이다.\n2. 같은 잎 아이콘끼리의 3!가지, 물결 아이콘끼리의 3!가지, 산 아이콘끼리의 2!가지 순서는 구별되지 않으므로 8! ÷ (3! × 3! × 2!) = 560이다.\n3. 다른 방법으로 확인하면 잎 자리 8개 중 3개, 물결 자리 5개 중 3개를 고르면 되므로 C(8,3) × C(5,3) = 56 × 10 = 560가지이다."
      },
      "en": {
        "prompt": "A museum arranges 3 identical leaf icons, 3 identical wave icons, and 2 identical mountain icons in one row on a sign. Icons with the same shape are indistinguishable, while different shapes are distinct. How many different rows are possible?",
        "hint": "First count the rows as if all 8 icons were distinct, then remove the overcount from swapping icons of the same shape.",
        "working": "1. If all 8 icons were temporarily labeled as distinct, there would be 8! arrangements.\n2. Swapping the 3 leaves, the 3 waves, or the 2 mountains does not make a new row, so divide by 3! × 3! × 2!: 8! ÷ (3! × 3! × 2!) = 560.\n3. Independent check: choose the 3 leaf positions, then the 3 wave positions from the remaining 5: C(8,3) × C(5,3) = 56 × 10 = 560 rows."
      },
      "zh-Hans": {
        "prompt": "博物馆把3个相同的叶子图标、3个相同的波浪图标和2个相同的山形图标排成一行，作为指示牌。同一种图标无法彼此区分，不同形状则视为不同。这样的不同排列共有多少种？",
        "hint": "先暂时把8个图标都看作不同，再除去同一种图标互换位置造成的重复计数。",
        "working": "1. 暂时给8个图标分别做标记，则排列数为8!。\n2. 3个叶子、3个波浪或2个山形图标彼此交换位置都不会产生新排列，因此要除以3! × 3! × 2!：8! ÷ (3! × 3! × 2!) = 560。\n3. 另一种核对方法是先从8个位置中选3个放叶子，再从剩下5个位置中选3个放波浪：C(8,3) × C(5,3) = 56 × 10 = 560种。"
      }
    }
  },
  {
    "number": 6,
    "answer": "120",
    "tags": [
      "palindrome",
      "distance-rate-and-time"
    ],
    "version": {
      "ko": {
        "prompt": "출발 시점에 차량은 정확히 12,329 km를 주행한 상태이고 주행거리계는 12,329 km를 표시한다. 이후 차량은 일정한 속력 46 km/h로 달리며, 1 km를 더 주행할 때마다 주행거리계 표시가 1 km씩 올라간다. 출발 후 주행거리계가 시작 표시보다 큰 다섯 자리 회문수를 처음 표시할 때까지 몇 분이 걸리는가?",
        "hint": "다섯 자리 회문수는 첫 세 자리를 정하면 나머지 자리가 정해집니다. 출발 표시값보다 큰 다음 회문수를 찾아보세요.",
        "working": "1. 다섯 자리 회문수는 ABCBA 꼴이다. 12,329는 12,321보다 크므로 그 다음 회문수는 12,421이다.\n2. 이동 거리는 12,421 − 12,329 = 92 km이다. 걸린 시간은 92 ÷ 46 = 2시간, 즉 120분이다.\n3. 확인: 2시간 동안 46 km/h로 달리면 92 km를 이동하고, 12,329 + 92 = 12,421이다. 12,421은 거꾸로 읽어도 같다."
      },
      "en": {
        "prompt": "At departure, a car has traveled exactly 12,329 km, and its odometer reads 12,329 km. The car then travels at a constant speed of 46 km/h, and the odometer increases by 1 km after each additional kilometer traveled. How many minutes after departure will it first display a five-digit palindrome greater than 12,329?",
        "hint": "A five-digit palindrome is determined by its first three digits. Find the next such number after the starting reading.",
        "working": "1. A five-digit palindrome has the form ABCBA. Since 12,329 is greater than 12,321, the next palindrome is 12,421.\n2. The car must travel 12,421 − 12,329 = 92 km. At 46 km/h, this takes 92 ÷ 46 = 2 hours, or 120 minutes.\n3. Check: in 2 hours the car travels 92 km, bringing the odometer to 12,421, which reads the same backward."
      },
      "zh-Hans": {
        "prompt": "出发时，汽车恰好已经行驶 12,329 km，里程表显示 12,329 km。此后汽车以恒定速度 46 km/h 行驶；每再完整行驶 1 km，里程表读数就增加 1 km。出发后多少分钟，里程表会首次显示一个大于 12,329 的五位回文数？",
        "hint": "五位回文数的前后三位互相对应。找出起始读数之后的下一个五位回文数。",
        "working": "1. 五位回文数的形式是ABCBA。起始读数12,329已大于12,321，因此下一个回文数是12,421。\n2. 汽车需要行驶12,421 − 12,329 = 92 km。以46 km/h行驶这段距离需要92 ÷ 46 = 2小时，也就是120分钟。\n3. 验算：2小时内汽车行驶92 km，里程表因此显示12,421；这个数倒过来读也相同。"
      }
    }
  },
  {
    "number": 7,
    "answer": "44100",
    "tags": [
      "perfect-square",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "28과 45로 모두 나누어떨어지는 가장 작은 양의 완전제곱수는 얼마인가?",
        "hint": "먼저 28과 45를 소인수분해한 뒤, 완전제곱수가 되려면 각 소인수의 지수가 어떤 조건을 만족해야 하는지 살펴보세요.",
        "working": "1. 28 = 2² × 7이고 45 = 3² × 5이므로, 두 수 모두로 나누어떨어지는 수에는 2², 3², 5, 7이 필요하다.\n2. 완전제곱수에서는 모든 소인수의 지수가 짝수여야 한다. 따라서 가장 작은 수는 2² × 3² × 5² × 7² = 210² = 44100이다.\n3. 확인: 44100 ÷ 28 = 1575이고 44100 ÷ 45 = 980이다. 필요한 최소 짝수 지수를 사용했으므로 이보다 작은 완전제곱수는 없다."
      },
      "en": {
        "prompt": "What is the least positive perfect square divisible by both 28 and 45?",
        "hint": "Factor 28 and 45 into primes, then use the fact that every prime must have an even exponent in a perfect square.",
        "working": "1. Since 28 = 2² × 7 and 45 = 3² × 5, a number divisible by both must contain at least 2², 3², 5, and 7.\n2. Each prime’s exponent in a perfect square must be even. The least possible number is therefore 2² × 3² × 5² × 7² = 210² = 44100.\n3. Check: 44100 ÷ 28 = 1575 and 44100 ÷ 45 = 980. The exponents are the smallest even ones that meet the divisibility requirements, so no smaller perfect square works."
      },
      "zh-Hans": {
        "prompt": "能同时被28和45整除的最小正完全平方数是多少？",
        "hint": "先把28和45分解成质因数，再利用完全平方数中每个质因数的指数都必须是偶数这一点。",
        "working": "1. 28 = 2² × 7，45 = 3² × 5，所以能同时被两者整除的数至少要含有2²、3²、5和7。\n2. 完全平方数中每个质因数的指数都必须是偶数。因此最小的可能值是2² × 3² × 5² × 7² = 210² = 44100。\n3. 验算：44100 ÷ 28 = 1575，44100 ÷ 45 = 980。所用指数是满足整除条件的最小偶数指数，所以不存在更小的完全平方数。"
      }
    }
  },
  {
    "number": 8,
    "answer": "4",
    "tags": [
      "right-triangle",
      "triangle-area",
      "coordinate-geometry",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "A = (0, 0), B = (8, 0)이고 C = (x, y)는 좌표가 정수인 점이다. 삼각형 ABC가 넓이 24 제곱단위인 직각삼각형이 되도록 하는 서로 다른 점 C는 몇 개인가?",
        "hint": "먼저 넓이 공식으로 y의 가능한 값을 구한 뒤, 직각이 각 꼭짓점에 있는 경우를 나누어 보세요.",
        "working": "1. AB의 길이는 8이므로 삼각형의 넓이는 ½ × 8 × |y| = 24이다. 따라서 |y| = 6이고 y = 6 또는 −6이다.\n2. 직각이 A에 있으면 AC가 AB에 수직이므로 x = 0이다. 직각이 B에 있으면 BC가 AB에 수직이므로 x = 8이다. 각 경우에 y는 두 값이 가능하므로 네 점이 나온다.\n3. 직각이 C에 있는 경우에는 (A − C)와 (B − C)의 내적이 0이어야 한다. 따라서 x² − 8x + y² = 0이고, y² = 36을 대입하면 (x − 4)² + 20 = 0이 되어 불가능하다.\n4. 확인: 네 점 (0, 6), (0, −6), (8, 6), (8, −6)은 각각 A 또는 B에서 직각을 이루고 넓이가 24이다. C에서 직각인 경우는 없으므로 답은 4개이다."
      },
      "en": {
        "prompt": "Let A = (0, 0), B = (8, 0), and C = (x, y), where x and y are integers. How many distinct points C make ABC a right triangle with area 24 square units?",
        "hint": "Use the area formula first to restrict y, then consider which vertex could be the right angle.",
        "working": "1. Since AB has length 8, the area is ½ × 8 × |y| = 24. Thus |y| = 6, so y = 6 or −6.\n2. If the right angle is at A, AC must be perpendicular to AB, so x = 0. If it is at B, BC must be perpendicular to AB, so x = 8. Each choice allows both values of y, giving four points.\n3. If the right angle is at C, the dot product of A − C and B − C must be 0. This gives x² − 8x + y² = 0. Substituting y² = 36 yields (x − 4)² + 20 = 0, which is impossible.\n4. Check: the four points (0, 6), (0, −6), (8, 6), and (8, −6) each give area 24 and a right angle at A or B. There are no points with a right angle at C, so the count is 4."
      },
      "zh-Hans": {
        "prompt": "设A = (0, 0)，B = (8, 0)，C = (x, y)，其中x和y都是整数。有多少个不同的点C能使△ABC成为面积为24平方单位的直角三角形？",
        "hint": "先用面积公式限制y的取值，再分别讨论直角位于哪个顶点。",
        "working": "1. AB的长度为8，因此三角形面积为½ × 8 × |y| = 24。于是|y| = 6，即y = 6或−6。\n2. 若直角在A处，AC必须垂直于AB，所以x = 0。若直角在B处，BC必须垂直于AB，所以x = 8。每种情况都对应两个y值，共有四个点。\n3. 若直角在C处，向量A − C与B − C的点积必须为0，因此x² − 8x + y² = 0。代入y² = 36，得到(x − 4)² + 20 = 0，这是不可能的。\n4. 验算：四个点(0, 6)、(0, −6)、(8, 6)、(8, −6)的面积都为24，且直角分别在A或B处。C处为直角的情况不存在，所以共有4个点。"
      }
    }
  },
  {
    "number": 9,
    "answer": "3",
    "tags": [
      "diophantine-equation",
      "completing-the-square",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "x² + y² + 6x = 56을 만족하는 양의 정수 순서쌍 (x, y)는 몇 개인가?",
        "hint": "x에 대해 완전제곱식을 만들고, 양의 정수 조건으로 가능한 경우의 수를 제한해 보세요.",
        "working": "1. x² + 6x를 완전제곱식으로 바꾸면 (x + 3)² + y² = 65이다.\n2. x ≥ 1이므로 4 ≤ x + 3이다. y ≥ 1이므로 (x + 3)² ≤ 64이고, 따라서 x + 3은 4, 5, 6, 7, 8 중 하나다. 각 값에 대응하는 y²는 차례로 49, 40, 29, 16, 1이다. 제곱수인 경우는 49, 16, 1뿐이므로 순서쌍은 (1, 7), (4, 4), (5, 1)이다.\n3. 확인: 세 순서쌍을 원래 식에 대입하면 각각 1 + 49 + 6 = 56, 16 + 16 + 24 = 56, 25 + 1 + 30 = 56이다. 따라서 답은 3개이다."
      },
      "en": {
        "prompt": "How many ordered pairs (x, y) of positive integers satisfy x² + y² + 6x = 56?",
        "hint": "Complete the square in x, then use positivity to limit the possible values you need to test.",
        "working": "1. Completing the square in x gives (x + 3)² + y² = 65.\n2. Since x ≥ 1, we have x + 3 ≥ 4. Since y ≥ 1, (x + 3)² ≤ 64, so x + 3 can only be 4, 5, 6, 7, or 8. The corresponding values of y² are 49, 40, 29, 16, and 1. Only 49, 16, and 1 are squares, giving (x, y) = (1, 7), (4, 4), and (5, 1).\n3. Check: substituting these pairs into the original equation gives 1 + 49 + 6 = 56, 16 + 16 + 24 = 56, and 25 + 1 + 30 = 56. Therefore, there are 3 pairs."
      },
      "zh-Hans": {
        "prompt": "有多少个正整数有序数对(x, y)满足x² + y² + 6x = 56？",
        "hint": "先对含x的部分配方，再利用正整数条件缩小需要检查的范围。",
        "working": "1. 对含x的部分配方，得到(x + 3)² + y² = 65。\n2. 因为x ≥ 1，所以x + 3 ≥ 4；又因为y ≥ 1，所以(x + 3)² ≤ 64。因此x + 3只能是4、5、6、7或8。对应的y²依次为49、40、29、16和1。只有49、16和1是平方数，所以有序数对为(1, 7)、(4, 4)和(5, 1)。\n3. 验算：把这三组数代入原式，分别得到1 + 49 + 6 = 56、16 + 16 + 24 = 56、25 + 1 + 30 = 56。因此共有3组。"
      }
    }
  },
  {
    "number": 10,
    "answer": "8",
    "tags": [
      "cone",
      "net-3d-geometry",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "원뿔의 전개도는 반지름이 10 cm이고 중심각이 216°인 부채꼴 하나와 원형 밑면 하나로 이루어져 있다. 원뿔로 조립하면 부채꼴의 호 전체가 밑면의 원주가 된다. 이 원뿔의 수직 높이는 몇 cm인가?",
        "hint": "부채꼴의 호 길이를 밑면의 원주와 같게 두세요. 부채꼴의 반지름은 원뿔의 모선 길이입니다.",
        "working": "1. 부채꼴의 호 길이는 (216° ÷ 360°) × 2π × 10 = 12π cm이다. 이것이 밑면의 원주 2πr과 같으므로 밑면의 반지름은 r = 6 cm이다.\n2. 부채꼴의 반지름 10 cm는 원뿔의 모선 길이다. 피타고라스 정리에 따라 높이를 h라 하면 h² + 6² = 10²이므로 h = 8 cm이다.\n3. 확인: 반지름 6 cm인 밑면의 원주는 12π cm로 부채꼴의 호 길이와 같다. 또한 6² + 8² = 10²이므로 단면의 직각삼각형도 조건을 만족한다."
      },
      "en": {
        "prompt": "A net of a cone consists of a sector with radius 10 cm and central angle 216°, together with a circular base. When assembled, the sector’s entire arc becomes the circumference of the base. What is the cone’s vertical height in centimeters?",
        "hint": "Set the sector’s arc length equal to the base circumference. The sector radius is the cone’s slant height.",
        "working": "1. The sector’s arc length is (216° ÷ 360°) × 2π × 10 = 12π cm. This equals the base circumference 2πr, so the base radius is r = 6 cm.\n2. The sector radius, 10 cm, is the cone’s slant height. If the vertical height is h, the Pythagorean theorem gives h² + 6² = 10², so h = 8 cm.\n3. Check: a base of radius 6 cm has circumference 12π cm, matching the sector arc. Also, 6² + 8² = 10², as required for the right-triangle cross-section."
      },
      "zh-Hans": {
        "prompt": "一个圆锥的展开图由一个半径为10 cm、圆心角为216°的扇形和一个圆形底面组成。组装成圆锥后，扇形的整段弧长等于底面的圆周长。这个圆锥的垂直高度是多少厘米？",
        "hint": "令扇形的弧长等于底面圆周长。扇形的半径就是圆锥的母线长。",
        "working": "1. 扇形的弧长为(216° ÷ 360°) × 2π × 10 = 12π cm。它等于底面圆周长2πr，因此底面半径r = 6 cm。\n2. 扇形半径10 cm就是圆锥的母线长。设垂直高度为h，根据勾股定理，h² + 6² = 10²，所以h = 8 cm。\n3. 验算：半径为6 cm的底面圆周长是12π cm，与扇形弧长相同；并且6² + 8² = 10²，符合直角三角形截面的关系。"
      }
    }
  },
  {
    "number": 11,
    "answer": "10/21",
    "tags": [
      "combinations",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "상자에는 초록색 타일 5개와 주황색 타일 4개가 있다. 타일을 무작위로 4개 뽑되 다시 넣지 않는다. 뽑힌 타일 중 초록색이 2개, 주황색이 2개일 확률을 기약분수로 구하여라.",
        "hint": "색깔별로 뽑는 경우의 수를 곱한 뒤, 가능한 전체 선택 수로 나누어 보세요.",
        "working": "1. 전체 경우의 수는 9개 중 4개를 고르는 수이므로 C(9,4)=126이다.\n2. 원하는 경우의 수는 초록색 5개 중 2개와 주황색 4개 중 2개를 고르는 수이므로 C(5,2)×C(4,2)=10×6=60이다. 따라서 확률은 60/126=10/21이다.\n3. 확인: 순서를 고려하면 각 색 순서의 확률은 (5/9)×(4/8)×(4/7)×(3/6)=5/63이고, 가능한 색 순서는 6가지다. 따라서 확률은 6×5/63=10/21로 일치한다."
      },
      "en": {
        "prompt": "A box contains 5 green tiles and 4 orange tiles. Four tiles are chosen uniformly at random without replacement. What is the probability that exactly 2 chosen tiles are green and 2 are orange? Give the probability as a reduced fraction.",
        "hint": "Count the choices of each color, then divide by the number of all possible groups of four tiles.",
        "working": "1. There are C(9,4)=126 equally likely groups of four tiles.\n2. The number of favorable groups is C(5,2)×C(4,2)=10×6=60. Thus the probability is 60/126=10/21.\n3. Check by draw order: each fixed color order with 2 green and 2 orange has probability (5/9)×(4/8)×(4/7)×(3/6)=5/63. There are 6 such orders, giving 6×5/63=10/21."
      },
      "zh-Hans": {
        "prompt": "一个盒子里有5块绿色方片和4块橙色方片。随机不放回地取出4块。求取出的方片恰有2块绿色和2块橙色的概率，并将答案写成最简分数。",
        "hint": "先分别计算选出两种颜色方片的组合数，再除以选出4块方片的所有组合数。",
        "working": "1. 从9块方片中选4块共有C(9,4)=126种等可能的选法。\n2. 符合条件的选法有C(5,2)×C(4,2)=10×6=60种，所以概率是60/126=10/21。\n3. 验算：按取出顺序看，每一种恰有2块绿色和2块橙色的颜色顺序，其概率都是(5/9)×(4/8)×(4/7)×(3/6)=5/63。这样的顺序有6种，因此概率为6×5/63=10/21。"
      }
    }
  },
  {
    "number": 12,
    "answer": "8",
    "tags": [
      "decimal",
      "exponent",
      "place-value"
    ],
    "version": {
      "ko": {
        "prompt": "정수 n에 대하여 0.00072 × 10^n은 정확히 다섯 자리인 양의 정수이다. n의 값을 구하여라.",
        "hint": "소수를 72 × 10^-5로 바꾸고, 다섯 자리 수의 범위를 이용하세요.",
        "working": "1. 0.00072=72×10^-5이므로 0.00072×10^n=72×10^(n-5)이다.\n2. n=8이면 값은 72×10^3=72,000이다. n=7이면 7,200이고 n=9이면 720,000이므로, n이 1 커질 때 값이 10배가 된다는 점을 고려하면 다섯 자리 수가 되는 정수 n은 8뿐이다.\n3. 확인: 0.00072에 10^8을 곱하면 소수점이 오른쪽으로 8자리 이동해 72,000이 된다. 이는 정확히 다섯 자리 수다."
      },
      "en": {
        "prompt": "For an integer n, 0.00072 × 10^n is a positive integer with exactly five digits. What is n?",
        "hint": "Rewrite the decimal as 72 × 10^-5 and use the range of five-digit numbers.",
        "working": "1. Since 0.00072=72×10^-5, the product is 72×10^(n-5).\n2. If n=8, the value is 72×10^3=72,000. For n=7 it is 7,200, and for n=9 it is 720,000. Since increasing n by 1 multiplies the value by 10, only n=8 gives a five-digit number.\n3. Check: multiplying 0.00072 by 10^8 shifts the decimal point 8 places to the right, giving 72,000, which has exactly five digits."
      },
      "zh-Hans": {
        "prompt": "整数n满足0.00072×10^n是一个恰有五位的正整数。求n。",
        "hint": "把小数改写成72×10^-5，再利用五位正整数的范围判断。",
        "working": "1. 因为0.00072=72×10^-5，所以0.00072×10^n=72×10^(n-5)。\n2. 当n=8时，结果是72×10^3=72,000。当n=7时结果是7,200；当n=9时结果是720,000。n每增加1，结果就扩大10倍，因此只有n=8能得到五位数。\n3. 验算：0.00072乘以10^8，相当于小数点向右移动8位，得到72,000，确实恰有五位。"
      }
    }
  },
  {
    "number": 13,
    "answer": "8",
    "tags": [
      "coordinate-geometry",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 점 P_1, P_2, ...의 x좌표는 1, 2, ...이고, 점 P_n의 y좌표는 n²이다. 삼각형 P_1P_3P_5의 넓이는 몇 제곱단위인가?",
        "hint": "세 점의 좌표를 먼저 구한 뒤, 두 변의 방향벡터로 넓이를 계산해 보세요.",
        "working": "1. 점의 좌표는 P_1=(1,1), P_3=(3,9), P_5=(5,25)이다.\n2. P_1에서 P_3, P_5로 향하는 벡터는 각각 (2,8), (4,24)이다. 이 두 벡터가 만드는 평행사변형의 넓이는 |2×24−8×4|=16이므로, 삼각형의 넓이는 16/2=8이다.\n3. 확인: 신발끈 공식으로 삼각형의 넓이는 |(1×9+3×25+5×1)−(1×3+9×5+25×1)|/2=|89−73|/2=8이다."
      },
      "en": {
        "prompt": "In the coordinate plane, the x-coordinates of P_1, P_2, ... are 1, 2, ... and the y-coordinate of P_n is n². What is the area, in square units, of triangle P_1P_3P_5?",
        "hint": "Find the three coordinates first, then use two side vectors to calculate the area.",
        "working": "1. The points are P_1=(1,1), P_3=(3,9), and P_5=(5,25).\n2. The vectors from P_1 to P_3 and P_5 are (2,8) and (4,24). The parallelogram they form has area |2×24−8×4|=16, so the triangle’s area is 16/2=8.\n3. Check with the shoelace formula: the triangle’s area is |(1×9+3×25+5×1)−(1×3+9×5+25×1)|/2=|89−73|/2=8."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，点P_1、P_2、……的横坐标依次为1、2、……，点P_n的纵坐标为n²。求三角形P_1P_3P_5的面积（平方单位）。",
        "hint": "先写出这三个点的坐标，再用两条边的方向向量求面积。",
        "working": "1. 三个点的坐标分别是P_1=(1,1)、P_3=(3,9)、P_5=(5,25)。\n2. 从P_1指向P_3和P_5的向量分别是(2,8)和(4,24)。它们构成的平行四边形面积为|2×24−8×4|=16，所以三角形面积是16/2=8。\n3. 验算：用鞋带公式计算，三角形面积为|(1×9+3×25+5×1)−(1×3+9×5+25×1)|/2=|89−73|/2=8。"
      }
    }
  },
  {
    "number": 14,
    "answer": "32/3",
    "tags": [
      "regular-polygon",
      "sector",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 8인 정육각형이 원에 내접한다. 원의 중심에서 정육각형의 서로 이웃한 두 꼭짓점으로 선분을 그어 만든 60° 부채꼴 하나를 보자. 이 부채꼴 안에 있으면서 정육각형 바깥에 있는 부분의 넓이를 aπ−b√3 제곱단위로 나타내자. a와 b는 유리수이다. a를 구하여라.",
        "hint": "반지름이 정육각형의 한 변과 같다는 점을 이용한 뒤, 부채꼴에서 정삼각형의 넓이를 빼세요.",
        "working": "1. 정육각형의 중심 삼각형은 정삼각형이므로 원의 반지름은 8이다. 부채꼴의 넓이는 (60/360)×π×8²=32π/3이다.\n2. 부채꼴 안에서 정육각형에 포함되는 부분은 한 변의 길이가 8인 정삼각형이다. 그 넓이는 (√3/4)×8²=16√3이므로, 구하는 넓이는 32π/3−16√3이다.\n3. 확인: 원 전체와 정육각형의 넓이 차이는 64π−6×16√3이다. 이 차이는 같은 모양의 영역 6개로 나뉘므로 하나의 넓이는 (64π−96√3)/6=32π/3−16√3이다. 따라서 a=32/3이다."
      },
      "en": {
        "prompt": "A regular hexagon with side length 8 is inscribed in a circle. Consider one of the six 60° sectors formed by joining the circle’s center to two adjacent vertices of the hexagon. Write the area inside this sector but outside the hexagon as aπ−b√3 square units, with a and b rational. Find a.",
        "hint": "Use the fact that the radius equals the hexagon’s side length, then subtract the equilateral triangle from the sector.",
        "working": "1. Each central triangle of the regular hexagon is equilateral, so the circle’s radius is 8. The sector’s area is (60/360)×π×8²=32π/3.\n2. The part of the hexagon inside the sector is an equilateral triangle with side length 8, so its area is (√3/4)×8²=16√3. The desired area is 32π/3−16√3.\n3. Check: the circle’s area minus the hexagon’s area is 64π−6×16√3. This is split into 6 congruent regions, so one has area (64π−96√3)/6=32π/3−16√3. Therefore a=32/3."
      },
      "zh-Hans": {
        "prompt": "一个边长为8的正六边形内接于一个圆。连接圆心与正六边形一对相邻顶点，得到六个60°扇形之一。把这个扇形内、正六边形外部分的面积写成 aπ−b√3 平方单位，其中 a、b 都是有理数。求 a。",
        "hint": "利用圆的半径等于正六边形的边长，再用扇形面积减去正三角形面积。",
        "working": "1. 正六边形的每个中心三角形都是正三角形，因此圆的半径为8。扇形面积为(60/360)×π×8²=32π/3。\n2. 扇形内属于正六边形的部分是边长为8的正三角形，面积为(√3/4)×8²=16√3。因此所求面积是32π/3−16√3。\n3. 验算：圆面积减去正六边形面积为64π−6×16√3。这个差由6块相同的区域组成，所以每块面积为(64π−96√3)/6=32π/3−16√3。 因此 a=32/3。"
      }
    }
  },
  {
    "number": 15,
    "answer": "36",
    "tags": [
      "pattern-recognition",
      "process-simulation",
      "least-common-multiple"
    ],
    "version": {
      "ko": {
        "prompt": "두 원형 트랙 A와 B는 각각 12칸과 18칸으로 나뉘며, 각 트랙에는 출발 표시가 하나 있다. 각 트랙의 말은 출발 표시에 놓여 있다. 한 번 움직일 때마다 A의 말은 시계 방향으로 5칸, B의 말은 시계 방향으로 8칸 이동한다. 트랙의 끝을 지나면 다음 칸은 첫 칸이다. 두 말이 동시에 각자의 출발 표시로 처음 다시 돌아오는 것은 몇 번 움직인 뒤인가?",
        "hint": "각 말이 혼자 출발점으로 돌아오는 최소 이동 횟수를 구한 다음, 두 주기의 최소공배수를 구하세요.",
        "working": "1. A의 말은 t번 움직인 뒤 5t칸 이동한다. 출발점으로 돌아오려면 5t가 12의 배수여야 한다. 5와 12는 서로소이므로 A는 12번마다 돌아온다.\n2. B의 말은 t번 움직인 뒤 8t칸 이동한다. 출발점으로 돌아오려면 18이 8t를 나누어야 하며, 이는 9가 4t를 나누는 것과 같다. 9와 4는 서로소이므로 B는 9번마다 돌아온다.\n3. 두 말이 처음 동시에 돌아오는 때는 최소공배수 lcm(12,9)=36번 움직인 뒤다.\n4. 확인: 36번 움직이면 A는 180=15×12칸, B는 288=16×18칸 이동해 각각 출발점에 있다. 12와 9의 최소공배수가 36이므로 이보다 이른 양의 공통 복귀 시점은 없다."
      },
      "en": {
        "prompt": "Two circular tracks, A and B, have 12 and 18 spaces, respectively, and each track has a marked starting space. A token starts on each marker. At every move, the token on A advances 5 spaces clockwise and the token on B advances 8 spaces clockwise. After the last space, a token continues at the first space. After how many moves do both tokens first return to their own starting markers at the same time?",
        "hint": "Find the smallest number of moves for each token to return on its own, then combine those periods with a least common multiple.",
        "working": "1. After t moves, the token on A advances 5t spaces. It returns when 5t is divisible by 12. Since 5 and 12 are relatively prime, A returns every 12 moves.\n2. After t moves, the token on B advances 8t spaces. It returns when 18 divides 8t, or equivalently when 9 divides 4t. Since 9 and 4 are relatively prime, B returns every 9 moves.\n3. The first simultaneous return is after lcm(12,9)=36 moves.\n4. Check: after 36 moves, A has advanced 180=15×12 spaces and B has advanced 288=16×18 spaces, so both are back at their markers. Since 36 is the least common multiple of 12 and 9, no smaller positive number of moves works."
      },
      "zh-Hans": {
        "prompt": "两个圆形轨道A和B分别分成12格和18格，每条轨道上都有一个起点标记。各放一枚棋子在相应的起点上。每移动一次，A上的棋子顺时针前进5格，B上的棋子顺时针前进8格。棋子经过最后一格后会接着从第一格继续。两枚棋子第一次同时回到各自起点，要移动多少次？",
        "hint": "先分别求出每枚棋子回到起点所需的最少移动次数，再求这两个周期的最小公倍数。",
        "working": "1. 移动t次后，A上的棋子前进5t格。要回到起点，5t必须是12的倍数。5与12互质，所以A每12次移动回到起点。\n2. 移动t次后，B上的棋子前进8t格。回到起点要求18整除8t，也就是9整除4t。9与4互质，所以B每9次移动回到起点。\n3. 两枚棋子第一次同时回到起点，是移动lcm(12,9)=36次后。\n4. 验算：移动36次后，A前进180=15×12格，B前进288=16×18格，两枚棋子都回到起点。36是12和9的最小公倍数，因此不存在更早的正整数移动次数。"
      }
    }
  },
  {
    "number": 16,
    "answer": "2",
    "tags": [
      "combinatorial-game",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "좌석 14개가 원형으로 같은 간격으로 놓여 있다. 두 사람이 번갈아 비어 있는 좌석 하나를 표시하되, 이미 표시된 좌석과 이웃한 좌석은 표시할 수 없다. 자기 차례에 표시할 수 있는 좌석이 없는 사람이 진다. 둘 다 최선으로 둘 때, 처음에 어느 사람이 이길 수 있는 전략을 갖는가? 첫째 사람이 이기면 1, 둘째 사람이 이기면 2로 답하라.",
        "hint": "좌석을 정반대편으로 보내는 반 바퀴 회전의 대칭을 생각해 보자.",
        "working": "1. 좌석을 반 바퀴 돌려 짝지으면, 처음에는 모든 좌석이 반대편 좌석과 짝을 이룬다.\n2. 첫째 사람이 합법적으로 좌석 하나를 표시하면, 둘째 사람은 그 좌석의 정반대편 좌석을 표시하는 전략을 쓸 수 있다.\n3. 이미 표시된 좌석들이 정반대편끼리 짝지어져 있으므로, 반 바퀴 회전은 이웃 관계와 합법적인 수를 보존한다. 따라서 둘째 사람의 대응 좌석은 비어 있고 합법적이며, 표시 후에도 대칭이 유지된다.\n4. 게임은 유한한 좌석에서 끝난다. 둘째 사람은 첫째 사람의 매 수에 응답할 수 있으므로, 먼저 둘 수 없는 사람이 되는 쪽은 첫째 사람이다. 따라서 답은 둘째 사람이다. 그러므로 답은 2이다."
      },
      "en": {
        "prompt": "Fourteen seats are equally spaced around a circle. Two players take turns marking an empty seat, but a seat next to any marked seat cannot be marked. A player who has no legal move on their turn loses. If both play optimally, which player can guarantee a win? Give 1 for the first player or 2 for the second player.",
        "hint": "Consider the symmetry that sends each seat to the one directly opposite it.",
        "working": "1. A half-turn pairs every seat with the seat directly opposite it, so the initial board is symmetric.\n2. Whenever the first player marks a legal seat, the second player can mark its opposite seat.\n3. The marked seats remain paired under the half-turn. Since the rotation preserves adjacency and legal moves, the opposite seat is empty and legal, and the board is symmetric again after the response.\n4. The game must end because there are only finitely many seats. The second player can always respond to a first-player move, so the first player is the one who eventually has no legal move. The answer is Second player. So the answer is 2."
      },
      "zh-Hans": {
        "prompt": "14个座位等距排成一圈。两名玩家轮流标记一个空座位，但不能标记任何已标记座位的紧邻座位。轮到某位玩家时若没有合法座位可标记，该玩家就输。若双方都采用最佳策略，哪位玩家能保证获胜？先手获胜答 1，后手获胜答 2。",
        "hint": "想一想把每个座位映到正对面座位的半圈旋转对称。",
        "working": "1. 将座位旋转半圈后，每个座位都与正对面的座位配成一对，因此初始局面具有这种对称性。\n2. 先手每次标记一个合法座位后，后手都可以标记它正对面的座位。\n3. 已标记的座位始终成对。半圈旋转会保留相邻关系和合法走法，所以后手对应的座位必定空着且合法；后手标记后，对称性也恢复。\n4. 座位总数有限，游戏一定会结束。后手总能回应先手的一步，因此最终先遇到无合法走法的是先手。答案是后手。 所以答案是 2。"
      }
    }
  },
  {
    "number": 17,
    "answer": "735",
    "tags": [
      "graph-theory",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 이름이 붙은 장소 6곳을 간선 4개로 연결해 무방향 네트워크를 만든다. 각 간선은 서로 다른 두 장소를 연결하고, 같은 두 장소 사이에는 간선을 하나만 만들 수 있다. 어느 장소에도 간선이 3개 이상 만나지 않게 할 때, 가능한 네트워크는 몇 개인가?",
        "hint": "연결된 부분 그래프의 모양을 먼저 나눈 뒤, 이름이 붙은 장소를 그 모양에 배정해 세어 보세요.",
        "working": "1. 각 장소에 연결되는 간선 수가 최대 2개이므로, 간선이 있는 각 연결 성분은 경로나 사이클이다. 간선 4개로 가능한 경우는 5개 장소의 경로, 4개 장소의 사이클, 4개 장소의 경로와 별도 간선, 삼각형과 별도 간선, 또는 3개 장소의 경로 두 개다.\n2. 5개 장소의 경로는 고립된 장소를 고르는 방법이 6가지이고, 나머지 5개 장소의 경로 배열은 역순을 같은 것으로 보아 5!/2가지이므로 360개다. 4개 장소의 사이클은 C(6,4)×3=45개다.\n3. 4개 장소의 경로와 별도 간선은 C(6,4)×(4!/2)=180개다. 삼각형과 별도 간선은 C(6,3)×C(3,2)=60개다. 3개 장소의 경로 두 개는 장소를 두 묶음으로 나누는 방법이 C(6,3)/2가지이고, 각 묶음의 경로가 3가지이므로 90개다. 모두 더하면 360+45+180+60+90=735개다.\n4. 검산: 각 분류는 서로 다른 연결 성분 구성을 세며, 각 그래프는 네 간선만 사용하고 모든 꼭짓점의 차수가 2 이하이다. 따라서 가능한 유형별 개수를 더하면 360+45+180+60+90=735이다."
      },
      "en": {
        "prompt": "A network has six labeled locations and exactly four undirected connections between pairs of different locations. No pair can have more than one connection. At most two connections may meet at any location. How many different networks are possible?",
        "hint": "First classify the possible shapes of each connected piece, then count how the labeled locations can be assigned to those shapes.",
        "working": "1. Since at most two connections meet at any location, every connected piece containing connections is a path or a cycle. The possible types using four connections are a path on five locations, a 4-cycle, a path on four locations plus a separate edge, a triangle plus a separate edge, or two paths on three locations each.\n2. For a path on five locations, choose the isolated location in 6 ways and arrange the path in 5!/2 ways, giving 360. A 4-cycle can be chosen in C(6,4)×3=45 ways.\n3. A path on four locations plus a separate edge can be chosen in C(6,4)×(4!/2)=180 ways. A triangle plus a separate edge gives C(6,3)×C(3,2)=60 ways. For two paths on three locations, partition the locations into two groups in C(6,3)/2 ways and choose one of 3 paths on each group, giving 90. The total is 360+45+180+60+90=735.\n4. Check: the five cases have distinct component structures. Each uses four edges and gives every vertex degree at most 2, so adding their counts gives 360+45+180+60+90=735."
      },
      "zh-Hans": {
        "prompt": "一个网络有六个带标签的地点，地点之间恰有四条无向边，每对地点之间至多有一条边。每个地点至多与两条边相接。这样的网络共有多少种？",
        "hint": "先分类每个含有连接的连通部分可能是什么形状，再计算带标记的地点有多少种分配方式。",
        "working": "1. 每个地点最多连接两条边，所以每个含边的连通部分只能是路径或环。4条边可能组成：一条经过5个地点的路径、一个4环、一条4点路径加一条独立边、一个三角形加一条独立边，或两条各经过3个地点的路径。\n2. 5点路径可先选出孤立地点，有6种，再排列路径，方法数为5!/2，因此共有360种。4环的数量为C(6,4)×3=45。\n3. 4点路径加一条独立边有C(6,4)×(4!/2)=180种。三角形加一条独立边有C(6,3)×C(3,2)=60种。两条3点路径先将地点分成两组，有C(6,3)/2种分法，每组有3种路径，因此共有90种。总数为360+45+180+60+90=735。\n4. 验算：这五类图的连通分量结构各不相同。每类都恰有四条边，且每个顶点的度数不超过 2，因此总数为 360+45+180+60+90=735。"
      }
    }
  },
  {
    "number": 18,
    "answer": "3/8",
    "tags": [
      "conditional-probability",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "보라색 타일 4개와 주황색 타일 5개가 들어 있는 주머니에서 타일 3개를 한꺼번에 뽑는다. 뽑힌 타일 중 주황색이 적어도 하나라는 조건이 주어졌을 때, 보라색 타일이 정확히 2개일 확률을 가장 간단한 분수로 답하라.",
        "hint": "타일을 뽑는 순서는 세지 말고, 조건을 만족하는 전체 경우의 수를 먼저 구하자.",
        "working": "1. 타일 3개를 순서 없이 고르는 전체 경우는 C(9,3)=84가지다.\n2. 주황색이 하나도 없는 경우는 보라색 4개 중 3개를 고르는 C(4,3)=4가지다. 따라서 조건을 만족하는 경우는 84−4=80가지다.\n3. 보라색이 정확히 2개이려면 보라색 4개 중 2개와 주황색 5개 중 1개를 골라야 하므로, 유리한 경우는 C(4,2)×C(5,1)=30가지다. 확률은 30/80=3/8이다.\n4. 확인: 주황색을 적어도 하나 뽑는 경우는 보라색을 0개, 1개, 2개 뽑는 경우로 나뉘며, 그 수는 각각 10, 40, 30이다. 합은 80이고, 그중 정확히 2개가 보라색인 경우는 30이므로 30/80=3/8이다."
      },
      "en": {
        "prompt": "A bag contains 4 violet tiles and 5 orange tiles. Three tiles are drawn at once. Given that at least one tile drawn is orange, what is the probability that exactly two of the tiles are violet? Give your answer as a fraction in simplest form.",
        "hint": "Count selections without regard to order, and first find the sample space that satisfies the given condition.",
        "working": "1. The number of unordered selections of 3 tiles from 9 is C(9,3)=84.\n2. The selections with no orange tile number C(4,3)=4. Thus 84−4=80 selections satisfy the condition.\n3. To get exactly two violet tiles, choose 2 of the 4 violet tiles and 1 of the 5 orange tiles. This gives C(4,2)×C(5,1)=30 favorable selections, so the probability is 30/80=3/8.\n4. Check by splitting the conditioned selections according to the number of violet tiles: 0, 1, or 2. The counts are 10, 40, and 30, which sum to 80; the desired case has 30 selections, again giving 30/80=3/8."
      },
      "zh-Hans": {
        "prompt": "一个袋子里有4块紫色牌和5块橙色牌。一次同时抽出3块。已知抽出的牌中至少有一块是橙色，抽出的牌恰好有两块紫色的概率是多少？请用最简分数作答。",
        "hint": "抽牌时不区分顺序；先算出满足已知条件的所有选法。",
        "working": "1. 从9块牌中不计顺序地选3块，共有C(9,3)=84种选法。\n2. 完全没有橙色牌的选法有C(4,3)=4种。因此满足条件的选法有84−4=80种。\n3. 恰好选到两块紫色牌，需要从4块紫色牌中选2块，再从5块橙色牌中选1块，共有C(4,2)×C(5,1)=30种。因此所求概率为30/80=3/8。\n4. 核对：按紫色牌的块数0、1、2分类，满足条件的选法分别有10、40、30种，总数为80种；其中目标情况有30种，所以概率仍为30/80=3/8。"
      }
    }
  },
  {
    "number": 19,
    "answer": "888",
    "tags": [
      "combinations",
      "digits",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "0, 1, 2, …, 8 중 서로 다른 숫자 4개를 골라 네 자리 양의 정수를 만들려고 한다. 이 정수가 3의 배수가 되도록 만드는 방법은 몇 가지인가?",
        "hint": "숫자를 3으로 나눈 나머지에 따라 묶고, 마지막에 첫 자리에 0이 오는 경우를 처리하자.",
        "working": "1. 숫자들을 3으로 나눈 나머지에 따라 {0,3,6}, {1,4,7}, {2,5,8}로 묶는다. 나머지 합이 0이 되는 선택 개수 (a,b,c)는 (1,3,0), (2,1,1), (0,2,2), (1,0,3)이고, 이에 해당하는 숫자 집합은 각각 3, 27, 9, 3개로 모두 42개이다.\n2. 이 네 경우에서 0을 포함하는 집합은 각각 1, 18, 0, 1개로 모두 20개이다. 나머지 22개 집합은 각각 4!=24개의 네 자리 수를 만든다. 0을 포함하는 20개 집합은 첫 자리에 0이 오는 3!=6가지를 제외해 각각 18개를 만든다.\n3. 따라서 네 자리 수는 22×24+20×18=528+360=888개이다.\n4. 확인: 전체 배열에서 첫 자리가 0인 경우를 빼면 42×24−20×6=1008−120=888이다."
      },
      "en": {
        "prompt": "A four-digit positive integer is formed using four distinct digits chosen from 0, 1, 2, …, 8. How many such integers are divisible by 3?",
        "hint": "Group the digits by their remainders upon division by 3, then account for numbers that would begin with 0.",
        "working": "1. Group the digits by their remainders modulo 3: {0,3,6}, {1,4,7}, and {2,5,8}. The possible counts (a,b,c) selected from these groups that make the sum divisible by 3 are (1,3,0), (2,1,1), (0,2,2), and (1,0,3). These give 3, 27, 9, and 3 digit sets, for 42 total.\n2. The four cases contain 0 in 1, 18, 0, and 1 sets, respectively, for 20 sets total. The other 22 sets each make 4!=24 four-digit integers. Each of the 20 sets containing 0 makes 24 arrangements minus the 3!=6 with 0 first, or 18 valid four-digit integers.\n3. The total is 22×24+20×18=528+360=888.\n4. Check: start with all arrangements of the 42 sets and subtract those with a leading zero: 42×24−20×6=1008−120=888."
      },
      "zh-Hans": {
        "prompt": "从0、1、2、…、8中选出4个互不相同的数字组成四位正整数。这样的整数中有多少个是3的倍数？",
        "hint": "按数字除以3所得的余数分组，再处理首位为0的排列。",
        "working": "1. 按照除以 3 的余数分组，数字集合为 {0,3,6}、{1,4,7}、{2,5,8}。使四个数字之和能被 3 整除的选取数量 (a,b,c) 为 (1,3,0)、(2,1,1)、(0,2,2)、(1,0,3)，分别产生 3、27、9、3 个数字集合，共 42 个。\n2. 这四种情况中，含 0 的数字集合分别有 1、18、0、1 个，共 20 个。其余 22 个集合各有 4!=24 个四位数排列。每个含 0 的集合要排除 0 在首位的 3!=6 种排列，因此各产生 18 个有效四位数。\n3. 总数为 22×24+20×18=528+360=888。\n4. 验算：先计算 42 个集合的全部排列，再减去首位为 0 的情况：42×24−20×6=1008−120=888。"
      }
    }
  },
  {
    "number": 20,
    "answer": "810",
    "tags": [
      "volume",
      "3d-geometry",
      "rectangular-prism"
    ],
    "version": {
      "ko": {
        "prompt": "직육면체의 세 변의 길이의 비는 2:3:5이고, 겉넓이는 558 cm²이다. 이 직육면체의 부피를 cm³ 단위로 구하라.",
        "hint": "세 변의 길이를 공통 배율을 사용해 나타내고, 직육면체의 겉넓이 공식을 적용하자.",
        "working": "1. 세 변의 길이를 각각 2k, 3k, 5k라고 두면, 겉넓이는 2(6k²+15k²+10k²)=62k²이다.\n2. 62k²=558이므로 k²=9이다. 길이는 양수이므로 k=3이다.\n3. 부피는 (2k)(3k)(5k)=30k³이므로 30×27=810 cm³이다.\n4. 확인: 세 변의 길이는 6, 9, 15이고, 겉넓이는 2(54+135+90)=558 cm², 부피는 6×9×15=810 cm³다."
      },
      "en": {
        "prompt": "The side lengths of a rectangular prism are in the ratio 2:3:5, and its total surface area is 558 cm². Find its volume in cm³.",
        "hint": "Write the side lengths using a common scale factor and apply the surface-area formula for a rectangular prism.",
        "working": "1. Let the side lengths be 2k, 3k, and 5k. The surface area is 2(6k²+15k²+10k²)=62k².\n2. Since 62k²=558, we get k²=9. Lengths are positive, so k=3.\n3. The volume is (2k)(3k)(5k)=30k³=30×27=810 cm³.\n4. Check: the side lengths are 6, 9, and 15. Their surface area is 2(54+135+90)=558 cm², and their volume is 6×9×15=810 cm³."
      },
      "zh-Hans": {
        "prompt": "一个长方体的三条棱长之比为2:3:5，表面积为558 cm²。求它的体积，单位为cm³。",
        "hint": "用同一个倍数表示三条棱长，再套用长方体的表面积公式。",
        "working": "1. 设三条棱长分别为2k、3k、5k。表面积为2(6k²+15k²+10k²)=62k²。\n2. 由62k²=558得k²=9。棱长为正，所以k=3。\n3. 体积为(2k)(3k)(5k)=30k³=30×27=810 cm³。\n4. 核对：三条棱长是6、9、15，表面积为2(54+135+90)=558 cm²，体积为6×9×15=810 cm³。"
      }
    }
  },
  {
    "number": 21,
    "answer": "126",
    "tags": [
      "square-geometry",
      "area-decomposition",
      "special-right-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 12 cm인 정사각형 ABCD에서 점 P와 Q는 각각 변 BA와 BC 위에 있고, BP=BQ이다. 선분 PQ의 길이는 6√2 cm이다. 삼각형 BPQ를 잘라 내고 남은 정사각형 부분의 넓이는 몇 cm²인가?",
        "hint": "두 변이 서로 수직이고 길이가 같은 삼각형임을 알아낸 뒤, 그 넓이를 정사각형의 넓이에서 빼세요.",
        "working": "1. 정사각형의 넓이는 12²=144 cm²이다.\n2. ∠PBQ=90°이고 BP=BQ이므로 삼각형 BPQ는 45°-45°-90° 직각이등변삼각형이다. 빗변이 6√2 cm이므로 각 직각변의 길이는 6 cm이다.\n3. 잘라 낸 삼각형의 넓이는 ½×6×6=18 cm²이므로 남은 넓이는 144−18=126 cm²이다.\n4. 확인: 잘라 낸 삼각형의 넓이 18 cm²는 정사각형 넓이의 ⅛이다. 따라서 남은 부분은 정사각형 넓이의 ⅞이고, ⅞×144=126 cm²이다."
      },
      "en": {
        "prompt": "In square ABCD, each side has length 12 cm. Points P and Q lie on sides BA and BC, respectively, and BP=BQ. The length of PQ is 6√2 cm. Find the area, in square centimeters, of the part of the square left after triangle BPQ is removed.",
        "hint": "Recognize the triangle with equal perpendicular legs, find its area, and subtract it from the square's area.",
        "working": "1. The area of the square is 12²=144 cm².\n2. Since ∠PBQ=90° and BP=BQ, triangle BPQ is a 45°-45°-90° triangle. Its hypotenuse is 6√2 cm, so each leg is 6 cm.\n3. The removed triangle has area ½×6×6=18 cm², so the remaining area is 144−18=126 cm².\n4. Check: the removed triangle's area, 18 cm², is ⅛ of the square's area. The remaining area is therefore ⅞×144=126 cm²."
      },
      "zh-Hans": {
        "prompt": "正方形 ABCD 的边长为 12 cm。点 P、Q 分别在边 BA、BC 上，且 BP=BQ。已知 PQ=6√2 cm。剪去三角形 BPQ 后，求正方形剩余部分的面积，单位为平方厘米。",
        "hint": "先判断这个三角形的两条直角边有什么关系，再求它的面积并从正方形面积中减去。",
        "working": "1. 正方形的面积为 12²=144 cm²。\n2. 因为 ∠PBQ=90° 且 BP=BQ，所以三角形 BPQ 是 45°-45°-90° 的等腰直角三角形。它的斜边长为 6√2 cm，因此每条直角边长为 6 cm。\n3. 剪去的三角形面积为 ½×6×6=18 cm²，剩余面积为 144−18=126 cm²。\n4. 检查：剪去的三角形面积 18 cm² 是正方形面积的 ⅛，所以剩余面积为 ⅞×144=126 cm²。"
      }
    }
  },
  {
    "number": 22,
    "answer": "0",
    "tags": [
      "difference-of-squares",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "137²−1을 24로 나누었을 때의 나머지를 구하여라.",
        "hint": "제곱의 차를 인수분해하고, 8과 3으로 나누어떨어지는지 각각 살펴보세요.",
        "working": "1. 137²−1=(137−1)(137+1)=136×138이다.\n2. 137은 홀수이므로 137²≡1 (mod 8)이고, 따라서 137²−1은 8의 배수이다.\n3. 137≡2 (mod 3)이므로 137²≡1 (mod 3)이다. 따라서 137²−1은 3의 배수이고, 8과 3은 서로소이므로 24의 배수이다.\n4. 확인: 137²−1=18768=24×782이므로 나머지는 0이다."
      },
      "en": {
        "prompt": "What is the remainder when 137²−1 is divided by 24?",
        "hint": "Factor the difference of squares, then check divisibility by 8 and by 3 separately.",
        "working": "1. Factor the expression: 137²−1=(137−1)(137+1)=136×138.\n2. Since 137 is odd, 137²≡1 (mod 8), so 137²−1 is divisible by 8.\n3. Since 137≡2 (mod 3), we have 137²≡1 (mod 3), so 137²−1 is divisible by 3. Because 8 and 3 are relatively prime, it is divisible by 24.\n4. Check: 137²−1=18768=24×782, so the remainder is 0."
      },
      "zh-Hans": {
        "prompt": "137²−1 除以 24 所得的余数是多少？",
        "hint": "先把平方差因式分解，再分别检查它能否被 8 和 3 整除。",
        "working": "1. 将平方差因式分解：137²−1=(137−1)(137+1)=136×138。\n2. 137 是奇数，所以 137²≡1 (mod 8)，因此 137²−1 能被 8 整除。\n3. 137≡2 (mod 3)，所以 137²≡1 (mod 3)，因此 137²−1 能被 3 整除。由于 8 和 3 互质，它能被 24 整除。\n4. 检查：137²−1=18768=24×782，所以余数是 0。"
      }
    }
  },
  {
    "number": 23,
    "answer": "0",
    "tags": [
      "transformation",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "정수 격자점 (x,y)에서 x는 짝수이고 y는 홀수이다. 먼저 직선 y=x에 대하여 대칭이동한 뒤, 오른쪽으로 5만큼, 아래쪽으로 2만큼 평행이동한다. 변환된 점의 두 좌표의 곱을 2로 나눈 나머지를 구하여라.",
        "hint": "대칭이동과 평행이동을 차례로 적용한 좌표를 구한 다음, 좌표를 2로 나눈 나머지만 살펴보세요.",
        "working": "1. 직선 y=x에 대한 대칭이동은 (x,y)를 (y,x)로 바꾼다.\n2. 오른쪽으로 5, 아래쪽으로 2만큼 이동하면 새 좌표는 (y+5,x−2)이다.\n3. y는 홀수이므로 y+5는 짝수이고, x는 짝수이므로 x−2도 짝수이다. 따라서 두 좌표의 곱은 짝수이다.\n4. 확인: x=2a, y=2b+1로 두면 새 좌표는 (2b+6, 2a−2)이다. 두 좌표가 모두 2의 배수이므로 그 곱은 짝수이다. 나머지는 0이다."
      },
      "en": {
        "prompt": "An integer lattice point (x,y) has even x and odd y. First reflect it across the line y=x, then translate it 5 units to the right and 2 units down. Find the remainder when the product of the new coordinates is divided by 2.",
        "hint": "Apply the reflection and translation in order, then track each coordinate modulo 2.",
        "working": "1. Reflection across y=x sends (x,y) to (y,x).\n2. Translating 5 units right and 2 units down gives the image point (y+5,x−2).\n3. Since y is odd, y+5 is even; since x is even, x−2 is even. Their product is therefore even.\n4. Check: write x=2a and y=2b+1. The image coordinates are (2b+6, 2a−2), both multiples of 2, so their product is even. The remainder is 0."
      },
      "zh-Hans": {
        "prompt": "整数格点 (x,y) 满足 x 为偶数、y 为奇数。先将它关于直线 y=x 作轴对称，再向右平移 5 个单位、向下平移 2 个单位。求变换后两个坐标的乘积除以 2 的余数。",
        "hint": "按顺序写出轴对称和平移后的坐标，再分别看两个坐标除以 2 的余数。",
        "working": "1. 关于直线 y=x 作轴对称，会把 (x,y) 变为 (y,x)。\n2. 向右平移 5 个单位、向下平移 2 个单位后，坐标变为 (y+5,x−2)。\n3. y 是奇数，所以 y+5 是偶数；x 是偶数，所以 x−2 也是偶数。因此两个坐标之积是偶数。\n4. 检查：设 x=2a、y=2b+1，则变换后的坐标为 (2b+6, 2a−2)，两者都是 2 的倍数，所以它们的乘积是偶数。 余数为 0。"
      }
    }
  },
  {
    "number": 24,
    "answer": "19",
    "tags": [
      "floor-and-ceiling-functions",
      "quadratic",
      "inequality"
    ],
    "version": {
      "ko": {
        "prompt": "⌊x/2⌋²+⌈x/2⌉²<50을 만족하는 정수 x는 모두 몇 개인가?",
        "hint": "x가 짝수인 경우와 홀수인 경우를 나누어 각 경우의 부등식과 가능한 끝값을 살펴보세요.",
        "working": "1. x가 짝수이면 ⌊x/2⌋=⌈x/2⌉=x/2이므로 식은 x²/2<50, 즉 x²<100이다. 가능한 짝수 x는 −8부터 8까지로 9개이다.\n2. x가 홀수이면 ⌊x/2⌋와 ⌈x/2⌉는 각각 (x−1)/2, (x+1)/2이므로 제곱의 합은 (x²+1)/2이다. 따라서 x²<99이고, 가능한 홀수 x는 −9부터 9까지로 10개이다.\n3. 두 경우는 서로 겹치지 않으므로 전체 개수는 9+10=19이다.\n4. 확인: 포함되는 끝값 x=±8, ±9에서 식의 값은 각각 32, 41이다. 가장 가까운 제외 값 x=±10, ±11에서는 각각 50, 61이므로 엄격한 부등식의 경계와 일치한다."
      },
      "en": {
        "prompt": "How many integers x satisfy ⌊x/2⌋²+⌈x/2⌉²<50?",
        "hint": "Separate even x from odd x, then find the allowed endpoints in each case.",
        "working": "1. If x is even, then ⌊x/2⌋=⌈x/2⌉=x/2, so the inequality becomes x²/2<50, or x²<100. The allowed even integers are −8 through 8, giving 9 values.\n2. If x is odd, the floor and ceiling are (x−1)/2 and (x+1)/2, so the sum of their squares is (x²+1)/2. Thus x²<99, and the allowed odd integers are −9 through 9, giving 10 values.\n3. The even and odd cases are disjoint, so the total is 9+10=19.\n4. Check: at the included endpoints x=±8 and x=±9, the expression is 32 and 41, respectively. At the nearest excluded values x=±10 and x=±11, it is 50 and 61, respectively, consistent with the strict inequality."
      },
      "zh-Hans": {
        "prompt": "满足 ⌊x/2⌋²+⌈x/2⌉²<50 的整数 x 有多少个？",
        "hint": "把 x 分为偶数和奇数两种情况，再分别找出允许的边界值。",
        "working": "1. 若 x 是偶数，则 ⌊x/2⌋=⌈x/2⌉=x/2，不等式化为 x²/2<50，即 x²<100。符合条件的偶数从 −8 到 8，共 9 个。\n2. 若 x 是奇数，则向下取整和向上取整分别为 (x−1)/2、(x+1)/2，两者的平方和为 (x²+1)/2。因此 x²<99，符合条件的奇数从 −9 到 9，共 10 个。\n3. 奇数和偶数两种情况不重叠，所以总数是 9+10=19。\n4. 检查：包含的边界值 x=±8、±9 对应的表达式值分别为 32、41；最近的不符合条件的值 x=±10、±11 对应的值分别为 50、61，符合严格不等式的边界。"
      }
    }
  },
  {
    "number": 25,
    "answer": "26",
    "tags": [
      "prime-factorization",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "N=2⁴·3³·7²이다. N의 양의 약수 중 소인수가 2, 3, 7 가운데 정확히 두 종류인 것은 몇 개인가?",
        "hint": "약수를 2ᵃ·3ᵇ·7ᶜ 꼴로 나타내고, 지수가 양수인 두 소인수의 조합을 나누어 세어 보세요.",
        "working": "1. N의 약수는 2ᵃ·3ᵇ·7ᶜ 꼴이며, 0≤a≤4, 0≤b≤3, 0≤c≤2이다.\n2. 2와 3만 소인수로 가지는 약수는 4×3=12개, 2와 7만 가지는 약수는 4×2=8개, 3과 7만 가지는 약수는 3×2=6개이다.\n3. 어느 두 소인수만 포함하는 경우는 서로 겹치지 않으므로 전체는 12+8+6=26개이다.\n4. 확인: 약수는 모두 5×4×3=60개이다. 소인수가 0개, 1개, 3개인 약수는 각각 1개, 4+3+2=9개, 4×3×2=24개이므로 나머지는 60−1−9−24=26개이다."
      },
      "en": {
        "prompt": "Let N=2⁴·3³·7². How many positive divisors of N have exactly two of the primes 2, 3, and 7 as prime factors?",
        "hint": "Write a divisor as 2ᵃ·3ᵇ·7ᶜ and count the choices for each pair of primes with positive exponents.",
        "working": "1. Every divisor has the form 2ᵃ·3ᵇ·7ᶜ, where 0≤a≤4, 0≤b≤3, and 0≤c≤2.\n2. Divisors with only primes 2 and 3 contribute 4×3=12 choices; those with only 2 and 7 contribute 4×2=8; those with only 3 and 7 contribute 3×2=6.\n3. These three pair choices are disjoint, so the total is 12+8+6=26.\n4. Check: N has 5×4×3=60 positive divisors in all. Exactly 0, 1, or 3 prime factors account for 1, 4+3+2=9, or 4×3×2=24 divisors, respectively. The remaining count is 60−1−9−24=26."
      },
      "zh-Hans": {
        "prompt": "设 N=2⁴·3³·7²。N 的正因数中，恰好含有 2、3、7 这三个质因数中的两种的有多少个？",
        "hint": "把因数写成 2ᵃ·3ᵇ·7ᶜ，再按哪两种质因数的指数为正来分类计数。",
        "working": "1. N 的每个因数都可写成 2ᵃ·3ᵇ·7ᶜ，其中 0≤a≤4、0≤b≤3、0≤c≤2。\n2. 只含质因数 2 和 3 的因数有 4×3=12 个；只含 2 和 7 的有 4×2=8 个；只含 3 和 7 的有 3×2=6 个。\n3. 这三类互不重叠，所以总数为 12+8+6=26。\n4. 检查：N 一共有 5×4×3=60 个正因数。质因数种类数为 0、1、3 的因数分别有 1 个、4+3+2=9 个、4×3×2=24 个。因此所求数量为 60−1−9−24=26。"
      }
    }
  }
];
  const bank=Object.freeze(Object.fromEntries(items.map(item=>[item.number,Object.freeze(item)])));
  function forPaper(program,year,form){
    if(program==='amc10'&&Number(year)===2020&&String(form||'').toUpperCase()==='B') return bank;
    return previous?.forPaper(program,year,form)||null;
  }
  const api=Object.freeze({forPaper});
  root.GFIELDAMCItemPractice=api;
  if(typeof module==='object'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
