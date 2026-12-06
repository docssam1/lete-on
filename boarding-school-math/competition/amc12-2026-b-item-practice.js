// GFIELD-authored, item-specific practice linked to AMC 12B 2026 questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "power-scaling-of-length-area-and-volume",
      "ratio-and-proportion"
    ],
    "answer": "1350",
    "version": {
      "ko": {
        "prompt": "크기만 다르고 모양이 같은 속이 꽉 찬 균일한 밀랍 인형이 두 개 있습니다. 작은 인형의 키는 10 cm이고 큰 인형의 키는 15 cm입니다. 작은 인형의 질량이 400 g일 때, 큰 인형의 질량은 몇 g입니까?",
        "hint": "두 인형은 닮음입니다. 길이의 비가 정해지면 부피의 비는 그 비를 몇 제곱 한 값일까요? 밀도가 같으면 질량은 무엇에 비례할까요?",
        "working": "1단계: 두 인형은 닮음이므로 길이의 비는 15 : 10 = 3 : 2이다.\n2단계: 닮음비가 3 : 2이면 부피의 비는 3³ : 2³ = 27 : 8이다.\n3단계: 재질이 같고 속이 꽉 차 있으므로 밀도가 같다. 따라서 질량은 부피에 비례하고 질량의 비도 27 : 8이다.\n4단계: 작은 인형 400 g이 비의 8에 해당하므로 비 1은 400 ÷ 8 = 50 g이다. 큰 인형은 50 × 27 = 1350 g이다.\n검산: 400 × (3/2)³ = 400 × 27/8 = 1350. 구하는 값은 1350이다."
      },
      "en": {
        "prompt": "Two solid, uniform wax figurines have exactly the same shape but different sizes. The smaller figurine is 10 cm tall and the larger is 15 cm tall. The smaller figurine has a mass of 400 grams. What is the mass, in grams, of the larger figurine?",
        "hint": "The figurines are similar. If lengths are in a fixed ratio, what power of that ratio gives the volume ratio? With equal density, what does mass depend on?",
        "working": "Step 1: The figurines are similar, so the ratio of lengths is 15 : 10 = 3 : 2.\nStep 2: A length ratio of 3 : 2 gives a volume ratio of 3³ : 2³ = 27 : 8.\nStep 3: Both are solid and made of the same wax, so the density is the same and mass is proportional to volume. The mass ratio is also 27 : 8.\nStep 4: The smaller figurine's 400 g corresponds to 8 parts, so one part is 400 ÷ 8 = 50 g. The larger figurine is 50 × 27 = 1350 g.\nCheck: 400 × (3/2)³ = 400 × 27/8 = 1350. The answer is 1350."
      },
      "zh-Hans": {
        "prompt": "有两个实心、质地均匀的蜡像,形状完全相同,只是大小不同。较小蜡像高10厘米,较大蜡像高15厘米。较小蜡像的质量为400克。较大蜡像的质量是多少克?",
        "hint": "两个蜡像相似。长度比确定后,体积比是长度比的几次方?密度相同时,质量与什么成正比?",
        "working": "第1步:两个蜡像相似,所以长度比为 15 : 10 = 3 : 2。\n第2步:相似比为 3 : 2,体积比为 3³ : 2³ = 27 : 8。\n第3步:两者都是实心且材料相同,密度相等,所以质量与体积成正比,质量比也是 27 : 8。\n第4步:较小蜡像的400克对应8份,每份 400 ÷ 8 = 50 克。较大蜡像为 50 × 27 = 1350 克。\n检验:400 × (3/2)³ = 400 × 27/8 = 1350。答案是1350。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "sphere",
      "volume",
      "complementary-counting"
    ],
    "answer": "129/2",
    "version": {
      "ko": {
        "prompt": "3 × 4 × 5인 직육면체 상자의 여덟 꼭짓점에 각각 신호 발신기가 하나씩 놓여 있습니다. 각 발신기의 신호는 자기 꼭짓점에서 직선거리 3/2 이하인 상자 안의 점에만 닿습니다. 어느 발신기의 신호도 닿지 않는 상자 안 영역의 부피는 a − bπ 꼴로 나타낼 수 있고, 여기서 a는 정수이고 b는 유리수입니다. a + b의 값을 기약분수로 구하시오.",
        "hint": "각 꼭짓점에서 신호가 닿는 영역은 구의 일부입니다. 그 조각이 구 전체의 몇 분의 몇인지, 그리고 서로 겹치는지 먼저 확인하세요. 전체 부피에서 닿는 부피를 빼면 닿지 않는 부피입니다.",
        "working": "1단계: 한 꼭짓점에서 거리 3/2 이하인 상자 안의 점은 반지름 3/2인 구를 꼭짓점에서 만나는 세 면이 자르는 8분의 1 조각이다. 상자의 모든 모서리가 3 이상이므로 이 조각은 상자 밖으로 나가지 않는다.\n2단계: 서로 다른 두 꼭짓점 사이의 거리는 최소 3이고, 이는 두 반지름의 합 3과 같다. 그래서 조각들은 한 점에서 닿을 뿐 부피가 겹치지 않는다.\n3단계: 닿는 부피는 8 × (1/8) × (4/3)π(3/2)³ = (4/3)π × 27/8 = 9π/2이다.\n4단계: 상자의 부피는 3 × 4 × 5 = 60이므로 닿지 않는 부피는 60 − 9π/2이다. 따라서 a = 60, b = 9/2이다.\n검산: a + b = 60 + 9/2 = 129/2. 구하는 값은 129/2이다."
      },
      "en": {
        "prompt": "A 3 × 4 × 5 rectangular box has a signal beacon at each of its eight corners. Each beacon's signal reaches only the points inside the box that are within straight-line distance 3/2 of that beacon's corner. The volume of the region inside the box that no beacon reaches can be written as a − bπ, where a is an integer and b is a rational number. Find a + b as a reduced fraction.",
        "hint": "Each beacon covers a piece of a ball. Work out what fraction of a full ball it is, and check whether the pieces overlap. Subtract the covered volume from the box volume.",
        "working": "Step 1: The points in the box within 3/2 of a corner form one-eighth of a ball of radius 3/2, cut off by the three faces at that corner. Every edge of the box is at least 3, so this piece stays inside the box.\nStep 2: Two different corners are at least 3 apart, which equals the sum of the two radii (3/2 + 3/2). So the pieces touch at most at single points and do not overlap in volume.\nStep 3: The covered volume is 8 × (1/8) × (4/3)π(3/2)³ = (4/3)π × 27/8 = 9π/2.\nStep 4: The box has volume 3 × 4 × 5 = 60, so the unreached volume is 60 − 9π/2. Thus a = 60 and b = 9/2.\nCheck: a + b = 60 + 9/2 = 129/2. The answer is 129/2."
      },
      "zh-Hans": {
        "prompt": "一个 3 × 4 × 5 的长方体盒子,八个顶点处各放有一个信号发射器。每个发射器的信号只能到达盒内与其所在顶点直线距离不超过 3/2 的点。盒内没有被任何发射器覆盖到的区域的体积可以写成 a − bπ,其中 a 是整数,b 是有理数。求 a + b,并用最简分数表示。",
        "hint": "每个顶点处覆盖的区域是球的一部分。先弄清它是整个球的几分之几,再检查这些部分是否重叠。用盒子体积减去被覆盖的体积即可。",
        "working": "第1步:盒内与某顶点距离不超过 3/2 的点,构成半径为 3/2 的球被该顶点处三个面截出的八分之一。盒子每条棱长都不小于3,所以这一块不会超出盒子。\n第2步:任意两个不同顶点的距离至少为3,恰等于两个半径之和 3/2 + 3/2,所以各块至多在个别点相切,体积不重叠。\n第3步:被覆盖的体积为 8 × (1/8) × (4/3)π(3/2)³ = (4/3)π × 27/8 = 9π/2。\n第4步:盒子体积为 3 × 4 × 5 = 60,所以未被覆盖的体积为 60 − 9π/2,即 a = 60,b = 9/2。\n检验:a + b = 60 + 9/2 = 129/2。答案是 129/2。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "counting-regions",
      "counting-intersections",
      "eulers-polyhedron-formula"
    ],
    "answer": "304",
    "version": {
      "ko": {
        "prompt": "원 위에 같은 간격으로 101개의 점이 있습니다. 두 점을 잇는 두 호 중 한 호 위에 다른 점이 정확히 2개 있을 때에 한해 두 점을 선분으로 잇습니다. 어떤 세 선분도 원 내부의 한 점에서 만나지 않는다고 할 때, 이 선분들은 원의 내부를 몇 개의 영역으로 나눕니까?",
        "hint": "한 선분이 원 내부에서 다른 선분 몇 개와 교차하는지 세어 보세요. 점, 변, 영역의 개수를 오일러의 공식 V − E + F = 2로 연결할 수 있습니다.",
        "working": "1단계: 선분 (i, i+3)과 만나려면 다른 선분이 열린 호 위의 점 i+1, i+2 중 정확히 하나만 끝점으로 가져야 한다. i+1에서 나오는 선분은 (i+1, i+4), (i−2, i+1), i+2에서 나오는 선분은 (i+2, i+5), (i−1, i+2)이다. 이 4개는 모두 원 내부에서 교차하고 다른 선분은 교차하지 않는다.\n2단계: 선분은 101개이고 각각 4번 교차하며 한 교점에는 두 선분이 지나므로 내부 교점은 101 × 4 ÷ 2 = 202개이다. 정점 V = 101 + 202 = 303이다.\n3단계: 선분 하나는 내부 교점 4개로 5조각이 되므로 선분 조각은 5 × 101 = 505개이다. 원주는 호 101개로 나뉘므로 변 E = 505 + 101 = 606이다.\n4단계: 오일러의 공식 V − E + F = 2에서 F = 2 − 303 + 606 = 305이다. 이 중 바깥 영역 1개를 빼면 내부 영역은 304개이다.\n검산: 일반식 3n + 1에 n = 101을 넣으면 304이다. 구하는 값은 304이다."
      },
      "en": {
        "prompt": "There are 101 equally spaced points on a circle. Two points are joined by a line segment exactly when one of the two arcs between them contains exactly two other points. Assuming no three segments meet at a single point inside the circle, into how many regions do the segments divide the interior of the circle?",
        "hint": "Count how many other segments each segment crosses inside the circle. Then connect the numbers of vertices, edges and faces with Euler's formula V − E + F = 2.",
        "working": "Step 1: A segment (i, i+3) is crossed by another segment only if that segment has exactly one endpoint among i+1 and i+2. The segments from i+1 are (i+1, i+4) and (i−2, i+1), and those from i+2 are (i+2, i+5) and (i−1, i+2). These 4 all cross it inside the circle, and no others do.\nStep 2: There are 101 segments, each crossing 4 others, and each crossing point lies on exactly two segments. So there are 101 × 4 ÷ 2 = 202 interior crossing points. The vertex count is V = 101 + 202 = 303.\nStep 3: Each segment has 4 crossing points, so it splits into 5 pieces, giving 5 × 101 = 505 pieces. The circle is cut into 101 arcs, so E = 505 + 101 = 606.\nStep 4: Euler's formula V − E + F = 2 gives F = 2 − 303 + 606 = 305. Removing the outer face leaves 304 interior regions.\nCheck: the general formula 3n + 1 with n = 101 gives 304. The answer is 304."
      },
      "zh-Hans": {
        "prompt": "圆周上有101个等距分布的点。当两点之间的两条弧中有一条弧上恰好有另外两个点时,就用线段连接这两点。假设圆内没有三条线段交于同一点,这些线段把圆的内部分成多少个区域?",
        "hint": "数一数每条线段在圆内与多少条其他线段相交。再用欧拉公式 V − E + F = 2 把顶点数、边数和面数联系起来。",
        "working": "第1步:线段 (i, i+3) 只与恰有一个端点在 i+1、i+2 之中的线段相交。从 i+1 出发的是 (i+1, i+4)、(i−2, i+1),从 i+2 出发的是 (i+2, i+5)、(i−1, i+2)。这4条都在圆内与它相交,其余线段都不相交。\n第2步:共有101条线段,每条与4条相交,每个交点恰在两条线段上,所以圆内交点有 101 × 4 ÷ 2 = 202 个。顶点数 V = 101 + 202 = 303。\n第3步:每条线段上有4个交点,被分成5段,线段部分共 5 × 101 = 505 段。圆周被分成101段弧,所以边数 E = 505 + 101 = 606。\n第4步:由欧拉公式 V − E + F = 2,得 F = 2 − 303 + 606 = 305。去掉外部区域1个,圆内共有304个区域。\n检验:一般式 3n + 1 取 n = 101 得 304。答案是304。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "divisibility",
      "algebraic-manipulation"
    ],
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "정수 n 중에서 (n² + 2n + 7)/(n − 3)이 정수가 되는 것은 모두 몇 개입니까?",
        "hint": "분자를 (n − 3)으로 나누어 몫과 나머지로 쓰면, 몫은 정수이므로 나머지가 n − 3의 배수인지만 따지면 됩니다.",
        "working": "1단계: n² + 2n + 7을 n − 3으로 나누면 n² + 2n + 7 = (n − 3)(n + 5) + 22이다.\n2단계: 따라서 (n² + 2n + 7)/(n − 3) = n + 5 + 22/(n − 3)이다. n + 5는 정수이므로 전체가 정수일 필요충분조건은 22/(n − 3)이 정수인 것이다.\n3단계: 즉 n − 3은 22의 약수여야 한다. 22의 약수는 ±1, ±2, ±11, ±22로 8개이다.\n4단계: 각 약수마다 n = 3 + (약수)로 서로 다른 정수 n이 하나씩 정해지고, n − 3 = 0은 22의 약수가 아니므로 제외할 것이 없다.\n검산: n = 4일 때 (16 + 8 + 7)/1 = 31, n = 5일 때 (25 + 10 + 7)/2 = 21로 정수이다. 구하는 개수는 8이다."
      },
      "en": {
        "prompt": "For how many integers n is (n² + 2n + 7)/(n − 3) an integer?",
        "hint": "Divide the numerator by n − 3 to get a quotient and a remainder. The quotient is an integer, so only the remainder matters.",
        "working": "Step 1: Dividing, n² + 2n + 7 = (n − 3)(n + 5) + 22.\nStep 2: So (n² + 2n + 7)/(n − 3) = n + 5 + 22/(n − 3). Since n + 5 is an integer, the whole expression is an integer exactly when 22/(n − 3) is an integer.\nStep 3: This means n − 3 must be a divisor of 22. The divisors are ±1, ±2, ±11, ±22, which is 8 values.\nStep 4: Each divisor gives a distinct integer n = 3 + (divisor). The value n − 3 = 0 is not a divisor of 22, so nothing needs to be excluded.\nCheck: n = 4 gives (16 + 8 + 7)/1 = 31, and n = 5 gives (25 + 10 + 7)/2 = 21, both integers. The answer is 8."
      },
      "zh-Hans": {
        "prompt": "有多少个整数 n 使得 (n² + 2n + 7)/(n − 3) 是整数?",
        "hint": "用 n − 3 去除分子,写成商加余数的形式。商是整数,所以只需考虑余数部分。",
        "working": "第1步:做除法,n² + 2n + 7 = (n − 3)(n + 5) + 22。\n第2步:所以 (n² + 2n + 7)/(n − 3) = n + 5 + 22/(n − 3)。因为 n + 5 是整数,整个式子为整数当且仅当 22/(n − 3) 是整数。\n第3步:也就是 n − 3 必须是22的约数。22的约数为 ±1、±2、±11、±22,共8个。\n第4步:每个约数对应一个不同的整数 n = 3 + 约数。n − 3 = 0 不是22的约数,所以无需排除。\n检验:n = 4 时 (16 + 8 + 7)/1 = 31,n = 5 时 (25 + 10 + 7)/2 = 21,都是整数。答案是8。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "logarithm"
    ],
    "answer": "18",
    "version": {
      "ko": {
        "prompt": "a = log₄ 125, b = log₅ 81, c = log₃ 8이라 할 때, abc의 값을 구하시오.",
        "hint": "먼저 진수를 거듭제곱 꼴로 바꿔 지수를 앞으로 빼내세요. 그다음 밑 변환 공식으로 로그들의 곱을 하나로 합쳐 보세요.",
        "working": "1단계: 지수를 앞으로 빼면 a = 3·log₄ 5, b = 4·log₅ 3, c = 3·log₃ 2이다.\n2단계: 곱하면 abc = (3 × 4 × 3)·(log₄ 5 · log₅ 3 · log₃ 2) = 36·(log₄ 5 · log₅ 3 · log₃ 2)이다.\n3단계: 밑 변환 공식 log_x y · log_y z = log_x z를 두 번 쓰면 log₄ 5 · log₅ 3 · log₃ 2 = log₄ 2이다.\n4단계: 4¹ᐟ² = 2이므로 log₄ 2 = 1/2이다. 따라서 abc = 36 × 1/2 = 18이다.\n검산: 밑을 2로 통일하면 a = 3log₂5/2, b = 4log₂3/log₂5, c = 3/log₂3이고, 곱은 (3/2)(4)(3) = 18이다. 구하는 값은 18이다."
      },
      "en": {
        "prompt": "Let a = log₄ 125, b = log₅ 81, and c = log₃ 8. Find abc.",
        "hint": "First write each argument as a power and bring the exponent to the front. Then use the change-of-base idea to collapse the product of logarithms into one.",
        "working": "Step 1: Bringing exponents forward, a = 3·log₄ 5, b = 4·log₅ 3, c = 3·log₃ 2.\nStep 2: Multiplying, abc = (3 × 4 × 3)·(log₄ 5 · log₅ 3 · log₃ 2) = 36·(log₄ 5 · log₅ 3 · log₃ 2).\nStep 3: Using log_x y · log_y z = log_x z twice, log₄ 5 · log₅ 3 · log₃ 2 = log₄ 2.\nStep 4: Since 4^(1/2) = 2, log₄ 2 = 1/2. So abc = 36 × 1/2 = 18.\nCheck: Using base 2 throughout, a = 3·log₂5/2, b = 4·log₂3/log₂5, c = 3/log₂3, and the product is (3/2)(4)(3) = 18. The answer is 18."
      },
      "zh-Hans": {
        "prompt": "设 a = log₄ 125,b = log₅ 81,c = log₃ 8。求 abc 的值。",
        "hint": "先把各真数写成幂的形式,把指数提到前面。再用换底公式把几个对数的乘积合并成一个。",
        "working": "第1步:把指数提到前面,a = 3·log₄ 5,b = 4·log₅ 3,c = 3·log₃ 2。\n第2步:相乘得 abc = (3 × 4 × 3)·(log₄ 5 · log₅ 3 · log₃ 2) = 36·(log₄ 5 · log₅ 3 · log₃ 2)。\n第3步:用换底公式 log_x y · log_y z = log_x z 两次,得 log₄ 5 · log₅ 3 · log₃ 2 = log₄ 2。\n第4步:因为 4^(1/2) = 2,所以 log₄ 2 = 1/2。于是 abc = 36 × 1/2 = 18。\n检验:全部换成以2为底,a = 3log₂5/2,b = 4log₂3/log₂5,c = 3/log₂3,乘积为 (3/2)(4)(3) = 18。答案是18。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "telescoping",
      "fraction"
    ],
    "answer": "8/99",
    "version": {
      "ko": {
        "prompt": "S = 1/(3×7) + 1/(7×11) + 1/(11×15) + … + 1/(91×95) + 1/(95×99) 라 하자. 각 항의 분모는 두 수의 곱이며, 앞의 수는 3부터 95까지 4씩 커지고 뒤의 수는 앞의 수보다 4 크다. S의 값을 기약분수로 나타내시오.",
        "hint": "각 항 1/(a(a+4))를 두 분수의 차로 쪼개 보세요. 1/a − 1/(a+4)를 통분하면 어떤 꼴이 되는지 확인해 보세요.",
        "working": "1단계: 1/a − 1/(a+4) = 4/(a(a+4)) 이므로 1/(a(a+4)) = (1/4)(1/a − 1/(a+4)).\n2단계: a = 3, 7, 11, …, 95 (3+4k, k=0,…,23) 를 대입하면 S = (1/4)[(1/3−1/7)+(1/7−1/11)+…+(1/95−1/99)].\n3단계: 각 괄호의 뒷부분이 다음 괄호의 앞부분과 소거되어 첫 항 1/3과 끝 항 −1/99만 남는다.\n4단계: S = (1/4)(1/3 − 1/99) = (1/4)(32/99) = 8/99.\n최종 확인: 8과 99는 서로소이므로 기약분수이며 S = 8/99."
      },
      "en": {
        "prompt": "Let S = 1/(3·7) + 1/(7·11) + 1/(11·15) + … + 1/(91·95) + 1/(95·99). In each term the first factor in the denominator runs from 3 to 95 in steps of 4, and the second factor is 4 more than the first. Find S as a fraction in lowest terms.",
        "hint": "Split each term 1/(a(a+4)) into a difference of two fractions. Check what 1/a − 1/(a+4) equals over a common denominator.",
        "working": "Step 1: 1/a − 1/(a+4) = 4/(a(a+4)), so 1/(a(a+4)) = (1/4)(1/a − 1/(a+4)).\nStep 2: Use a = 3, 7, 11, …, 95 (that is 3+4k for k = 0,…,23): S = (1/4)[(1/3−1/7)+(1/7−1/11)+…+(1/95−1/99)].\nStep 3: The second part of each bracket cancels the first part of the next one, leaving only 1/3 and −1/99.\nStep 4: S = (1/4)(1/3 − 1/99) = (1/4)(32/99) = 8/99.\nFinal check: gcd(8, 99) = 1, so the fraction is in lowest terms and S = 8/99."
      },
      "zh-Hans": {
        "prompt": "设 S = 1/(3×7) + 1/(7×11) + 1/(11×15) + … + 1/(91×95) + 1/(95×99)。每一项分母中的第一个因数从 3 到 95，每次增加 4，第二个因数比第一个因数大 4。求 S 的值，并用最简分数表示。",
        "hint": "把每一项 1/(a(a+4)) 拆成两个分数之差。可以先通分计算 1/a − 1/(a+4)，看看结果是什么形式。",
        "working": "第1步：1/a − 1/(a+4) = 4/(a(a+4))，所以 1/(a(a+4)) = (1/4)(1/a − 1/(a+4))。\n第2步：取 a = 3, 7, 11, …, 95（即 3+4k，k = 0,…,23），得 S = (1/4)[(1/3−1/7)+(1/7−1/11)+…+(1/95−1/99)]。\n第3步：每个括号的后一部分与下一个括号的前一部分相互抵消，只剩下 1/3 和 −1/99。\n第4步：S = (1/4)(1/3 − 1/99) = (1/4)(32/99) = 8/99。\n检验：8 与 99 互质，所以是最简分数，S = 8/99。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "conditional-probability",
      "recursive-counting",
      "random-walk"
    ],
    "answer": "35/64",
    "version": {
      "ko": {
        "prompt": "민수가 공정한 동전을 8번 던지면서 매번 던진 뒤 앞면이 나온 횟수와 뒷면이 나온 횟수를 기록한다. 첫 번째 던지기에서 앞면이 나왔다는 것을 알고 있을 때, 8번의 던지기 중 어느 시점에서도 앞면의 횟수가 뒷면의 횟수보다 작아지지 않을 확률을 기약분수로 구하시오.",
        "hint": "(앞면 횟수) − (뒷면 횟수)를 한 번 던질 때마다 ±1씩 변하는 값으로 보고, 이 값이 0 미만으로 내려가지 않는 경로의 수를 단계별로 세어 보세요.",
        "working": "1단계: D = (앞면 수) − (뒷면 수)라 하자. 첫 던지기가 앞면이므로 D는 1에서 시작하고, 이후 7번의 던지기마다 ±1 변한다. 조건은 매 시점 D ≥ 0이다.\n2단계: 각 던지기 후 D값별 경로 수를 센다(D<0이 되는 경로는 제외). 2번째: {0:1, 2:1}, 3번째: {1:2, 3:1}, 4번째: {0:2, 2:3, 4:1}, 5번째: {1:5, 3:4, 5:1}.\n3단계: 6번째: {0:5, 2:9, 4:5, 6:1}, 7번째: {1:14, 3:14, 5:6, 7:1}, 8번째: {0:14, 2:28, 4:20, 6:7, 8:1}.\n4단계: 8번째까지 조건을 만족하는 경로 수 = 14+28+20+7+1 = 70.\n5단계: 첫 던지기가 앞면이라는 조건 아래 남은 7번의 결과는 2^7 = 128가지가 동일 확률이므로 확률 = 70/128 = 35/64.\n최종 확인: 70과 128의 최대공약수는 2이므로 35/64가 기약분수이다."
      },
      "en": {
        "prompt": "Maya tosses a fair coin 8 times and, after each toss, records how many heads and how many tails she has so far. Given that her first toss is heads, what is the probability that at no point during the 8 tosses does her head count fall below her tail count? Express your answer as a fraction in lowest terms.",
        "hint": "Treat (heads) − (tails) as a quantity that changes by ±1 on each toss, and count step by step the paths that never go below 0.",
        "working": "Step 1: Let D = (heads) − (tails). The first toss is heads, so D starts at 1 and then changes by ±1 on each of the remaining 7 tosses. We need D ≥ 0 at every moment.\nStep 2: After each toss, count paths by value of D, discarding any path that reaches D < 0. Toss 2: {0:1, 2:1}; toss 3: {1:2, 3:1}; toss 4: {0:2, 2:3, 4:1}; toss 5: {1:5, 3:4, 5:1}.\nStep 3: Toss 6: {0:5, 2:9, 4:5, 6:1}; toss 7: {1:14, 3:14, 5:6, 7:1}; toss 8: {0:14, 2:28, 4:20, 6:7, 8:1}.\nStep 4: The number of valid sequences is 14+28+20+7+1 = 70.\nStep 5: Given the first toss is heads, the other 7 tosses give 2^7 = 128 equally likely sequences, so the probability is 70/128 = 35/64.\nFinal check: gcd(70, 128) = 2, so 35/64 is in lowest terms."
      },
      "zh-Hans": {
        "prompt": "小明抛一枚均匀的硬币 8 次，每抛一次就记录到目前为止正面和反面各出现了多少次。已知第一次抛出的是正面，求在这 8 次抛掷的任何时刻，正面次数都不少于反面次数的概率，用最简分数表示。",
        "hint": "把（正面次数）−（反面次数）看作每抛一次就增加或减少 1 的量，逐步数出这个量始终不小于 0 的路径条数。",
        "working": "第1步：设 D =（正面数）−（反面数）。第一次是正面，所以 D 从 1 开始，之后 7 次每次变化 ±1。要求每一时刻 D ≥ 0。\n第2步：每抛一次后，按 D 的值统计路径条数，舍去出现 D<0 的路径。第2次：{0:1, 2:1}；第3次：{1:2, 3:1}；第4次：{0:2, 2:3, 4:1}；第5次：{1:5, 3:4, 5:1}。\n第3步：第6次：{0:5, 2:9, 4:5, 6:1}；第7次：{1:14, 3:14, 5:6, 7:1}；第8次：{0:14, 2:28, 4:20, 6:7, 8:1}。\n第4步：符合条件的序列共 14+28+20+7+1 = 70 种。\n第5步：已知第一次是正面，其余 7 次共有 2^7 = 128 种等可能的结果，所以概率为 70/128 = 35/64。\n检验：70 与 128 的最大公因数是 2，所以 35/64 是最简分数。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "3d-geometry",
      "similarity",
      "power-scaling-of-length-area-and-volume"
    ],
    "answer": "25/2",
    "version": {
      "ko": {
        "prompt": "모든 면이 정삼각형이고 모서리의 길이가 4√2인 정팔면체가 있다. 서로 마주 보는 두 꼭짓점을 잇는 선분에 수직인 평면이 이 선분과 만나는 점이 한 끝점에서 11/2만큼 떨어져 있다. 이 평면과 정팔면체가 만나서 생기는 도형의 넓이를 기약분수로 구하시오.",
        "hint": "마주 보는 두 꼭짓점을 잇는 선분의 길이를 먼저 구하세요. 그 선분의 중점을 지나는 단면은 정사각형입니다. 다른 위치의 단면은 이 정사각형과 닮음이며, 길이의 비가 닮음비이고 넓이의 비는 그 제곱입니다.",
        "working": "1단계: 정팔면체는 한 변이 4√2인 정사각형 단면(중간 단면)을 가지며 넓이는 32이다. 마주 보는 두 꼭짓점 사이의 거리는 (4√2)·√2 = 8이고 중점까지는 4이다.\n2단계: 평면이 한 끝점에서 11/2 떨어져 있으면 다른 끝점에서는 8 − 11/2 = 5/2 떨어져 있다. 5/2 < 4 이므로 가까운 꼭짓점 쪽 정사각뿔 부분에서 자른 것이다.\n3단계: 꼭짓점에서 거리 t에서의 단면은 중간 단면(거리 4)과 닮은 정사각형이고 닮음비는 t/4 = (5/2)/4 = 5/8이다.\n4단계: 넓이의 비는 닮음비의 제곱이므로 단면의 넓이 = 32 · (5/8)² = 32 · 25/64 = 25/2.\n최종 확인: 좌표 (±4,0,0),(0,±4,0),(0,0,±4)로 놓으면 z = −3/2 에서 |x|+|y| ≤ 5/2 이고 넓이는 2·(5/2)² = 25/2 로 일치한다."
      },
      "en": {
        "prompt": "A regular octahedron has all faces equilateral triangles with edge length 4√2. A plane is perpendicular to the segment joining two opposite vertices and meets that segment at a point 11/2 units from one of its endpoints. Find the area of the cross-section where the plane meets the octahedron, as a fraction in lowest terms.",
        "hint": "First find the length of the segment joining the opposite vertices. The cross-section through its midpoint is a square. Every other cross-section is similar to that square; the length ratio is the similarity ratio and the area ratio is its square.",
        "working": "Step 1: The middle cross-section of the octahedron is a square with side 4√2, so its area is 32. The distance between opposite vertices is (4√2)·√2 = 8, and the midpoint is 4 from each.\nStep 2: The plane is 11/2 from one endpoint, so it is 8 − 11/2 = 5/2 from the other endpoint. Since 5/2 < 4, the plane cuts the square pyramid on that end.\nStep 3: At distance t from a vertex the cross-section is a square similar to the middle square (distance 4), with ratio t/4 = (5/2)/4 = 5/8.\nStep 4: Areas scale as the square of the ratio: area = 32 · (5/8)² = 32 · 25/64 = 25/2.\nFinal check: place the vertices at (±4,0,0), (0,±4,0), (0,0,±4). At z = −3/2 the section is |x|+|y| ≤ 5/2, which has area 2·(5/2)² = 25/2. This matches."
      },
      "zh-Hans": {
        "prompt": "一个正八面体的每个面都是正三角形，棱长为 4√2。一个平面垂直于连接两个相对顶点的线段，并与该线段相交于距其一个端点 11/2 的点。求该平面与正八面体相交所得截面的面积，用最简分数表示。",
        "hint": "先求出连接两个相对顶点的线段的长度。经过其中点的截面是正方形，其他位置的截面都与这个正方形相似；长度之比就是相似比，面积之比是相似比的平方。",
        "working": "第1步：正八面体的中间截面是边长为 4√2 的正方形，面积为 32。两个相对顶点之间的距离为 (4√2)·√2 = 8，中点到每个顶点的距离为 4。\n第2步：平面距一个端点 11/2，则距另一个端点 8 − 11/2 = 5/2。因为 5/2 < 4，所以平面截的是该端的四棱锥部分。\n第3步：距顶点 t 处的截面是与中间正方形（距离 4）相似的正方形，相似比为 t/4 = (5/2)/4 = 5/8。\n第4步：面积之比等于相似比的平方，所以截面面积 = 32 · (5/8)² = 32 · 25/64 = 25/2。\n检验：设顶点为 (±4,0,0)、(0,±4,0)、(0,0,±4)，在 z = −3/2 处截面为 |x|+|y| ≤ 5/2，面积 2·(5/2)² = 25/2，结果一致。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "diophantine-equation",
      "optimization"
    ],
    "answer": "42",
    "version": {
      "ko": {
        "prompt": "a와 b가 양의 정수이고 17a + 28b = 1000을 만족한다. a + b의 최솟값을 구하시오.",
        "hint": "먼저 28을 법으로 하여 a가 만족해야 하는 합동식을 구하세요. 그러면 a의 가능한 값이 일정한 간격으로 나타나고, 그에 따라 b와 a+b가 어떻게 변하는지 살펴보세요.",
        "working": "1단계: 17a = 1000 − 28b 이므로 17a ≡ 1000 (mod 28). 1000 = 28·35 + 20 이므로 17a ≡ 20 (mod 28).\n2단계: 17·5 = 85 ≡ 1 (mod 28) 이므로 17의 역원은 5이다. 따라서 a ≡ 5·20 = 100 ≡ 16 (mod 28).\n3단계: a = 16 + 28k, 그러면 b = (1000 − 17a)/28 = 26 − 17k. a, b가 모두 양수이려면 k = 0 또는 1 이다(k=2이면 b<0).\n4단계: a + b = 42 + 11k. k=0일 때 (a,b) = (16,26)으로 합 42, k=1일 때 (44,9)로 합 53이다.\n최종 확인: 17·16 + 28·26 = 272 + 728 = 1000. 따라서 최솟값은 42."
      },
      "en": {
        "prompt": "Positive integers a and b satisfy 17a + 28b = 1000. Find the least possible value of a + b.",
        "hint": "First find the congruence that a must satisfy modulo 28. The possible values of a then occur at a fixed spacing; see how b and a+b change as a moves along that list.",
        "working": "Step 1: 17a = 1000 − 28b, so 17a ≡ 1000 (mod 28). Since 1000 = 28·35 + 20, we have 17a ≡ 20 (mod 28).\nStep 2: 17·5 = 85 ≡ 1 (mod 28), so 5 is the inverse of 17. Hence a ≡ 5·20 = 100 ≡ 16 (mod 28).\nStep 3: Write a = 16 + 28k. Then b = (1000 − 17a)/28 = 26 − 17k. Both are positive only for k = 0 or 1 (k = 2 makes b negative).\nStep 4: a + b = 42 + 11k. For k = 0, (a, b) = (16, 26) with sum 42; for k = 1, (44, 9) with sum 53.\nFinal check: 17·16 + 28·26 = 272 + 728 = 1000. The minimum is 42."
      },
      "zh-Hans": {
        "prompt": "正整数 a、b 满足 17a + 28b = 1000。求 a + b 的最小值。",
        "hint": "先求出 a 模 28 必须满足的同余式。这样 a 的可能取值是等间隔出现的，再看 a 沿这个列表变化时 b 和 a+b 如何变化。",
        "working": "第1步：17a = 1000 − 28b，所以 17a ≡ 1000 (mod 28)。因为 1000 = 28·35 + 20，所以 17a ≡ 20 (mod 28)。\n第2步：17·5 = 85 ≡ 1 (mod 28)，所以 17 的逆元为 5。于是 a ≡ 5·20 = 100 ≡ 16 (mod 28)。\n第3步：设 a = 16 + 28k，则 b = (1000 − 17a)/28 = 26 − 17k。a、b 都为正数，只能 k = 0 或 1（k = 2 时 b 为负）。\n第4步：a + b = 42 + 11k。k = 0 时 (a, b) = (16, 26)，和为 42；k = 1 时 (44, 9)，和为 53。\n检验：17·16 + 28·26 = 272 + 728 = 1000。最小值为 42。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "distance-formula",
      "pythagorean-theorem",
      "triangle-area"
    ],
    "answer": "150",
    "version": {
      "ko": {
        "prompt": "점 C는 지름이 AB인 원 위의 점이다. 점 D는 선분 AB 위에 있으며 A로부터 4, B로부터 21, C로부터 13만큼 떨어져 있다. 삼각형 ABC의 넓이를 구하시오.",
        "hint": "AB가 지름이므로 각 ACB는 직각입니다. AC², BC²를 미지수로 두고, 피타고라스 정리와 점 D를 지나는 선분 CD의 길이 조건을 각각 식으로 세워 보세요(좌표를 써도 됩니다).",
        "working": "1단계: AB가 지름이므로 ∠ACB = 90°. AB = 4 + 21 = 25이므로 AC² + BC² = 625.\n2단계: 좌표를 A(0,0), B(25,0), D(4,0), C(x,y)로 두면 직각 조건에서 x(25 − x) = y²이고, CD = 13에서 (x − 4)² + y² = 169. 두 식에서 y²를 소거하면 17x + 16 = 169 이므로 x = 9.\n3단계: y² = 9·16 = 144 이므로 y = 12. 따라서 C(9,12)이고 AC = 15, BC = 20 (15² + 20² = 625로 일치).\n4단계: 삼각형 ABC의 넓이 = (1/2)·AB·y = (1/2)·25·12 = 150, 또는 (1/2)·AC·BC = (1/2)·15·20 = 150.\n최종 확인: CD² = (9−4)² + 12² = 25 + 144 = 169이므로 CD = 13. 넓이는 150."
      },
      "en": {
        "prompt": "Point C lies on a circle with diameter AB. Point D lies on segment AB, 4 units from A, 21 units from B, and 13 units from C. Find the area of triangle ABC.",
        "hint": "Since AB is a diameter, angle ACB is a right angle. Set up one equation from the Pythagorean theorem and another from the length CD (coordinates work well).",
        "working": "Step 1: AB is a diameter, so ∠ACB = 90°. AB = 4 + 21 = 25, so AC² + BC² = 625.\nStep 2: Place A(0,0), B(25,0), D(4,0), C(x,y). The right angle gives y² = x(25 − x), and CD = 13 gives (x − 4)² + y² = 169. Eliminating y² gives 17x + 16 = 169, so x = 9.\nStep 3: Then y² = 9·16 = 144, so y = 12. Thus C = (9,12), AC = 15, BC = 20 (and 15² + 20² = 625, consistent).\nStep 4: Area = (1/2)·AB·y = (1/2)·25·12 = 150, or equivalently (1/2)·AC·BC = (1/2)·15·20 = 150.\nFinal check: CD² = (9−4)² + 12² = 25 + 144 = 169, so CD = 13. The area is 150."
      },
      "zh-Hans": {
        "prompt": "点 C 在以 AB 为直径的圆上。点 D 在线段 AB 上，到 A 的距离为 4，到 B 的距离为 21，到 C 的距离为 13。求三角形 ABC 的面积。",
        "hint": "因为 AB 是直径，所以 ∠ACB 是直角。可以由勾股定理列一个方程，再由 CD 的长度列另一个方程（用坐标法也可以）。",
        "working": "第1步：AB 是直径，所以 ∠ACB = 90°。AB = 4 + 21 = 25，所以 AC² + BC² = 625。\n第2步：设 A(0,0)、B(25,0)、D(4,0)、C(x,y)。直角条件给出 y² = x(25 − x)，CD = 13 给出 (x − 4)² + y² = 169。消去 y² 得 17x + 16 = 169，所以 x = 9。\n第3步：于是 y² = 9·16 = 144，y = 12。所以 C(9,12)，AC = 15，BC = 20（15² + 20² = 625，吻合）。\n第4步：三角形 ABC 的面积 = (1/2)·AB·y = (1/2)·25·12 = 150，也等于 (1/2)·AC·BC = (1/2)·15·20 = 150。\n检验：CD² = (9−4)² + 12² = 25 + 144 = 169，所以 CD = 13。面积为 150。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "truth-tellers-and-liars",
      "linear-equation"
    ],
    "answer": "51",
    "version": {
      "ko": {
        "prompt": "목록에 80개의 문장이 있고, 각 문장은 참이거나 거짓입니다. 1부터 80까지의 각 k에 대하여 k번째 문장은 '이 목록에서 참인 문장의 개수는 k+21 이하이다.'입니다. 이 목록에서 참인 문장은 모두 몇 개입니까?",
        "hint": "참인 문장의 개수를 T로 놓으세요. 그러면 k번째 문장이 참이 될 조건이 T와 k 사이의 부등식으로 바뀝니다. 그 조건을 만족하는 k가 몇 개인지 세어 T와 비교하세요.",
        "working": "1) 참인 문장의 개수를 T라 하자. k번째 문장이 참일 필요충분조건은 T ≤ k+21, 즉 k ≥ T−21이다.\n2) T ≤ 22라고 가정하면 T−21 ≤ 1이므로 모든 k(1≤k≤80)에서 문장이 참이 되어 T=80이다. 이는 T ≤ 22와 모순이므로 T ≥ 23이다.\n3) T ≥ 23이면 참인 문장은 정확히 k = T−21, T−20, …, 80번이고, 그 개수는 80−(T−21)+1 = 102−T이다.\n4) 참인 문장의 개수가 T이므로 T = 102−T, 즉 T = 51이다.\n5) 검산: T=51이면 k ≥ 30인 문장이 참이므로 30번부터 80번까지 51개이고, 29번 문장은 '51 ≤ 50'이 되어 거짓이다. 서로 모순이 없다. 따라서 참인 문장은 51개이다."
      },
      "en": {
        "prompt": "A list contains 80 statements, each of which is either true or false. For each k from 1 to 80, the k-th statement reads: \"The number of true statements in this list is at most k+21.\" How many statements in the list are true?",
        "hint": "Let T be the number of true statements. Then the condition for the k-th statement to be true becomes an inequality between T and k. Count how many k satisfy it and compare with T.",
        "working": "1) Let T be the number of true statements. The k-th statement is true exactly when T ≤ k+21, i.e. k ≥ T−21.\n2) Suppose T ≤ 22. Then T−21 ≤ 1, so every statement (1 ≤ k ≤ 80) is true and T = 80, contradicting T ≤ 22. Hence T ≥ 23.\n3) With T ≥ 23, the true statements are exactly those numbered T−21, T−20, …, 80, and there are 80−(T−21)+1 = 102−T of them.\n4) The number of true statements is T, so T = 102−T, giving T = 51.\n5) Check: for T = 51, statements numbered k ≥ 30 are true, which is 30 through 80, i.e. 51 statements; statement 29 says \"at most 50\" and is false. Everything is consistent, so 51 statements are true."
      },
      "zh-Hans": {
        "prompt": "一个列表中有80条陈述，每条陈述不是真就是假。对于从1到80的每个k，第k条陈述为：“此列表中真陈述的数目至多是k+21。”此列表中共有多少条真陈述？",
        "hint": "设真陈述的数目为T。这样第k条陈述为真的条件就变成T与k之间的不等式。数一数满足该条件的k有多少个，再与T比较。",
        "working": "1) 设真陈述的数目为T。第k条陈述为真当且仅当T ≤ k+21，即k ≥ T−21。\n2) 假设T ≤ 22，则T−21 ≤ 1，所以每一条陈述(1 ≤ k ≤ 80)都为真，T=80，与T ≤ 22矛盾。因此T ≥ 23。\n3) 当T ≥ 23时，为真的陈述恰好是第T−21、T−20、…、80条，共80−(T−21)+1 = 102−T条。\n4) 真陈述的数目就是T，所以T = 102−T，得T = 51。\n5) 检验：T=51时，k ≥ 30的陈述为真，即第30条至第80条，共51条；第29条陈述说“至多50”，为假。前后一致，所以真陈述有51条。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "transformation",
      "regular-polygon",
      "pythagorean-theorem"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "미나와 노아가 4미터 떨어져 서 있습니다. 먼저 노아는 가만히 있고, 미나가 노아를 중심으로 항상 4미터 거리를 유지하며 반시계 방향으로 60° 회전합니다. 다음으로 미나는 가만히 있고, 노아가 미나를 중심으로 항상 4미터 거리를 유지하며 반시계 방향으로 60° 회전합니다. 이 한 쌍의 움직임을 새로운 위치에서 계속 반복합니다. 두 사람이 각각 17번씩 움직인 뒤, 미나는 처음 서 있던 곳에서 몇 미터 떨어져 있습니까?",
        "hint": "좌표를 잡고 한 쌍의 움직임을 한 번, 두 번, 세 번 직접 따라가 보세요. 두 사람이 서게 되는 위치가 한 정삼각형의 꼭짓점 세 개뿐이라는 점과 상태가 반복되는 주기에 주목하세요.",
        "working": "1) 노아의 처음 위치를 P=(0,0), 미나의 처음 위치를 Q=(4,0)으로 놓고 R=(2, 2√3)이라 하자. 삼각형 PQR은 한 변이 4인 정삼각형이다.\n2) 1번째 쌍: 미나가 P를 중심으로 60° 회전하면 Q→R이다. 이어 노아가 R를 중심으로 60° 회전하면, R에서 P로 향하는 방향 240°가 300°가 되므로 P→R+(2,−2√3)=Q이다. (미나, 노아)=(R, Q).\n3) 2번째 쌍: 미나가 Q를 중심으로 회전하면 R→P이고, 노아가 P를 중심으로 회전하면 Q→R이다. (미나, 노아)=(P, R).\n4) 3번째 쌍: 미나가 R를 중심으로 회전하면 P→Q이고, 노아가 Q를 중심으로 회전하면 R→P이다. (미나, 노아)=(Q, P), 처음 상태로 돌아온다. 따라서 주기는 3쌍이다.\n5) 17 = 3×5+2이므로 17번 뒤의 상태는 2번 뒤와 같고, 미나는 P에 있다. 처음 위치는 Q이므로 거리는 PQ = 4미터이다."
      },
      "en": {
        "prompt": "Mina and Noah stand 4 meters apart. First Noah stays still while Mina rotates 60° counterclockwise around him, staying 4 meters from him throughout. Then Mina stays still while Noah rotates 60° counterclockwise around her, staying 4 meters from her throughout. They repeat this pair of moves from their new positions. After each of them has moved 17 times, how many meters is Mina from where she started?",
        "hint": "Set up coordinates and follow one, two, then three pairs of moves by hand. Notice that the people only ever stand at the vertices of one equilateral triangle, and look for when the situation repeats.",
        "working": "1) Put Noah's start at P=(0,0) and Mina's start at Q=(4,0), and let R=(2, 2√3). Triangle PQR is equilateral with side 4.\n2) Pair 1: Mina rotates 60° about P, so Q→R. Then Noah rotates 60° about R; the direction from R to P is 240°, which becomes 300°, so P→R+(2,−2√3)=Q. (Mina, Noah) = (R, Q).\n3) Pair 2: Mina rotates about Q, so R→P; Noah rotates about P, so Q→R. (Mina, Noah) = (P, R).\n4) Pair 3: Mina rotates about R, so P→Q; Noah rotates about Q, so R→P. (Mina, Noah) = (Q, P), the starting arrangement. The cycle has length 3 pairs.\n5) Since 17 = 3·5+2, the arrangement after 17 pairs equals the one after 2 pairs, so Mina is at P. She started at Q, so the distance is PQ = 4 meters."
      },
      "zh-Hans": {
        "prompt": "美娜和诺亚相距4米站立。先是诺亚不动，美娜绕着他按逆时针方向旋转60°，旋转过程中始终与他相距4米；接着美娜不动，诺亚绕着她按逆时针方向旋转60°，旋转过程中始终与她相距4米。他们从新的位置出发，不断重复这一对动作。两人各自移动17次之后，美娜离她最初站的地方有多少米？",
        "hint": "建立坐标系，亲手跟踪一次、两次、三次这样的一对动作。注意两人只会站在同一个等边三角形的顶点上，并找出状态重复出现的周期。",
        "working": "1) 设诺亚的起点为P=(0,0)，美娜的起点为Q=(4,0)，并令R=(2, 2√3)。三角形PQR是边长为4的等边三角形。\n2) 第1对动作：美娜绕P旋转60°，Q→R。接着诺亚绕R旋转60°，由R指向P的方向为240°，转后为300°，所以P→R+(2,−2√3)=Q。(美娜, 诺亚)=(R, Q)。\n3) 第2对动作：美娜绕Q旋转，R→P；诺亚绕P旋转，Q→R。(美娜, 诺亚)=(P, R)。\n4) 第3对动作：美娜绕R旋转，P→Q；诺亚绕Q旋转，R→P。(美娜, 诺亚)=(Q, P)，回到最初的状态。所以周期为3对动作。\n5) 因为17 = 3×5+2，所以17次之后的状态与2次之后相同，美娜在P。她最初在Q，距离为PQ = 4米。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "recursive-probability",
      "sampling-with-replacement"
    ],
    "answer": "4/23",
    "version": {
      "ko": {
        "prompt": "주머니에 빨간 토큰 5개, 파란 토큰 4개, 초록 토큰 6개가 들어 있습니다. 일라이와 페이가 번갈아 가며 주머니에서 토큰을 하나씩 무작위로 꺼내고, 꺼낸 토큰은 매번 다시 넣습니다. 일라이가 빨간 토큰을 꺼내면 일라이가 이기고, 페이가 파란 토큰을 꺼내면 페이가 이깁니다. 그렇지 않으면 다음 사람의 차례로 게임이 계속됩니다. 일라이가 먼저 시작할 때 결국 페이가 이길 확률을 X, 페이가 먼저 시작할 때 결국 페이가 이길 확률을 Y라 합니다. Y−X의 값을 기약분수로 나타내시오.",
        "hint": "한 사람의 차례에서 게임이 끝나지 않을 확률을 구한 뒤, 일라이와 페이가 한 번씩 하고 나서 처음과 똑같은 상황으로 돌아온다는 점을 이용해 X와 Y에 대한 일차방정식을 세우세요.",
        "working": "1) 한 번 꺼낼 때 빨강은 5/15=1/3, 파랑은 4/15이다. 일라이의 차례에서 게임이 끝나지 않을 확률은 2/3, 페이의 차례에서 끝나지 않을 확률은 11/15이다.\n2) 일라이가 먼저일 때: 일라이가 이기지 못하고(2/3), 페이가 바로 이기거나(4/15), 페이도 이기지 못하면(11/15) 처음과 같은 상황이 된다. 따라서 X = (2/3)(4/15 + (11/15)X) = 8/45 + (22/45)X이고, (23/45)X = 8/45에서 X = 8/23이다.\n3) 페이가 먼저일 때: Y = 4/15 + (11/15)(2/3)Y = 4/15 + (22/45)Y이므로 (23/45)Y = 12/45, Y = 12/23이다. (게임은 확률 1로 끝나므로 이 점화식이 성립한다.)\n4) Y−X = 12/23 − 8/23 = 4/23이다. 검산: Y = X ÷ (2/3) = (3/2)X = 12/23으로 일치한다."
      },
      "en": {
        "prompt": "A bag contains 5 red tokens, 4 blue tokens, and 6 green tokens. Eli and Fay take turns drawing one token at random from the bag, putting it back after every draw. If Eli ever draws a red token he wins, and if Fay ever draws a blue token she wins; otherwise the game continues with the other player's turn. Let X be the probability that Fay eventually wins if Eli goes first, and let Y be the probability that Fay eventually wins if Fay goes first. Find Y−X as a reduced fraction.",
        "hint": "Find the chance that the game does not end on each player's turn. After one turn by each player the situation is exactly the same as at the start, which gives a linear equation for X and for Y.",
        "working": "1) On one draw, red has probability 5/15 = 1/3 and blue has probability 4/15. So the game survives Eli's turn with probability 2/3 and Fay's turn with probability 11/15.\n2) Eli first: Eli must not win (2/3); then Fay wins at once (4/15) or fails (11/15), returning to the same situation. So X = (2/3)(4/15 + (11/15)X) = 8/45 + (22/45)X, and (23/45)X = 8/45 gives X = 8/23.\n3) Fay first: Y = 4/15 + (11/15)(2/3)Y = 4/15 + (22/45)Y, so (23/45)Y = 12/45 and Y = 12/23. (The game ends with probability 1, so these recursions are valid.)\n4) Y−X = 12/23 − 8/23 = 4/23. Check: Y = X ÷ (2/3) = (3/2)X = 12/23, which agrees."
      },
      "zh-Hans": {
        "prompt": "袋中有5个红色筹码、4个蓝色筹码和6个绿色筹码。伊莱和菲轮流从袋中随机取出一个筹码，每次取后都放回。如果伊莱取到红色筹码，他就获胜；如果菲取到蓝色筹码，她就获胜；否则轮到另一人继续取。设伊莱先取时菲最终获胜的概率为X，菲先取时菲最终获胜的概率为Y。求Y−X，答案用最简分数表示。",
        "hint": "先求每个人的回合游戏不结束的概率。两人各取一次之后，局面与开始时完全相同，由此可对X和Y各列出一个一次方程。",
        "working": "1) 每次取一个筹码，取到红色的概率为5/15 = 1/3，取到蓝色的概率为4/15。所以游戏在伊莱的回合不结束的概率为2/3，在菲的回合不结束的概率为11/15。\n2) 伊莱先取：伊莱没有获胜(2/3)，然后菲立即获胜(4/15)，或菲也没有获胜(11/15)而回到相同的局面。所以X = (2/3)(4/15 + (11/15)X) = 8/45 + (22/45)X，即(23/45)X = 8/45，得X = 8/23。\n3) 菲先取：Y = 4/15 + (11/15)(2/3)Y = 4/15 + (22/45)Y，所以(23/45)Y = 12/45，Y = 12/23。（游戏以概率1结束，因此这些递推式成立。）\n4) Y−X = 12/23 − 8/23 = 4/23。检验：Y = X ÷ (2/3) = (3/2)X = 12/23，结果一致。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "geometric-probability",
      "circle-area",
      "estimation"
    ],
    "answer": "436",
    "version": {
      "ko": {
        "prompt": "두 수 a, b를 구간 [0,3]에서 서로 독립적으로 균등하게 무작위로 뽑습니다. 포물선 y=x² 위의 두 점 (a, a²), (b, b²)를 잇는 선분을 그립니다. 이 선분의 중점의 y좌표가 5/2보다 작을 확률을 p라 할 때, 1000p를 넘지 않는 최대의 정수를 구하시오.",
        "hint": "중점의 y좌표를 a, b로 나타내 부등식으로 바꾸면 ab평면에서 원의 일부가 됩니다. 그 영역이 한 변이 3인 정사각형 안에 완전히 들어가는지 확인한 뒤 넓이의 비를 구하고, π의 근삿값으로 어림하세요.",
        "working": "1) 중점의 y좌표는 (a²+b²)/2이다. 조건 (a²+b²)/2 < 5/2는 a²+b² < 5와 같다.\n2) (a, b)는 정사각형 [0,3]×[0,3]에서 균등하게 뽑히므로 전체 넓이는 9이다.\n3) a, b ≥ 0이고 a²+b² < 5인 영역은 반지름 √5의 사분원이다. √5 ≈ 2.24 < 3이므로 이 사분원은 정사각형 안에 완전히 들어가고, 넓이는 (1/4)π·5 = 5π/4이다.\n4) 따라서 p = (5π/4)/9 = 5π/36이다.\n5) 3.14159 < π < 3.1416이므로 436 < 1000p = 5000π/36 < 437이다. 따라서 1000p를 넘지 않는 최대의 정수는 436이다."
      },
      "en": {
        "prompt": "Two numbers a and b are chosen independently and uniformly at random from the interval [0,3]. The segment joining the points (a, a²) and (b, b²) on the graph of y=x² is drawn. Let p be the probability that the midpoint of this segment has y-coordinate less than 5/2. Find the greatest integer not exceeding 1000p.",
        "hint": "Write the midpoint's y-coordinate in terms of a and b; the resulting inequality describes part of a circle in the ab-plane. Check that this region lies fully inside the square of side 3, compare areas, and then estimate using a decimal value of π.",
        "working": "1) The midpoint's y-coordinate is (a²+b²)/2, so the condition (a²+b²)/2 < 5/2 is the same as a²+b² < 5.\n2) The pair (a, b) is uniform on the square [0,3]×[0,3], whose area is 9.\n3) The region with a, b ≥ 0 and a²+b² < 5 is a quarter disc of radius √5. Since √5 ≈ 2.24 < 3, it lies entirely inside the square, and its area is (1/4)π·5 = 5π/4.\n4) Therefore p = (5π/4)/9 = 5π/36.\n5) Using 3.14159 < π < 3.1416, 1000p = 5000π/36 ≈ 436.33, which is clearly between 436 and 437. So the greatest integer not exceeding 1000p is 436."
      },
      "zh-Hans": {
        "prompt": "从区间[0,3]中独立、均匀、随机地选取两个数a和b。在抛物线y=x²上作出连接点(a, a²)与点(b, b²)的线段。设此线段的中点的纵坐标小于5/2的概率为p，求不超过1000p的最大整数。",
        "hint": "用a、b表示中点的纵坐标，所得不等式在ab平面上表示圆的一部分。先确认该区域完全落在边长为3的正方形内，再比较面积，最后用π的小数近似值估算。",
        "working": "1) 中点的纵坐标为(a²+b²)/2，所以条件(a²+b²)/2 < 5/2等价于a²+b² < 5。\n2) (a, b)在正方形[0,3]×[0,3]内均匀分布，其面积为9。\n3) 满足a, b ≥ 0且a²+b² < 5的区域是半径为√5的四分之一圆。因为√5 ≈ 2.24 < 3，所以它完全落在正方形内，面积为(1/4)π·5 = 5π/4。\n4) 因此p = (5π/4)/9 = 5π/36。\n5) 由3.14159 < π < 3.1416，得1000p = 5000π/36 ≈ 436.33，明显介于436与437之间。所以不超过1000p的最大整数为436。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "logarithm",
      "trigonometric-identity"
    ],
    "answer": "-4/3",
    "version": {
      "ko": {
        "prompt": "log₈(sin(π/12)) + log₈(sin(5π/12)) + log₈(sin(7π/12)) + log₈(sin(11π/12))의 값을 기약분수로 구하시오.",
        "hint": "로그의 합을 곱의 로그로 바꾸세요. 그다음 sin(π−θ)=sinθ와 sin(π/2−θ)=cosθ를 이용해 사인 곱을 배각공식 sin2θ=2sinθcosθ가 쓰이는 꼴로 묶으세요.",
        "working": "1) 로그의 합은 곱의 로그이므로 구하는 값은 log₈(sin(π/12)·sin(5π/12)·sin(7π/12)·sin(11π/12))이다.\n2) sin(7π/12)=sin(π−5π/12)=sin(5π/12), sin(11π/12)=sin(π/12)이므로 곱은 sin²(π/12)·sin²(5π/12)이다.\n3) sin(5π/12)=sin(π/2−π/12)=cos(π/12)이므로 sin(π/12)sin(5π/12)=sin(π/12)cos(π/12)=(1/2)sin(π/6)=1/4이다.\n4) 곱은 (1/4)²=1/16=2⁻⁴이다.\n5) log₈(2⁻⁴)=−4·log₈2=−4/3이다. (8=2³이므로 log₈2=1/3.) 모든 사인 값이 양수이므로 각 로그가 정의된다."
      },
      "en": {
        "prompt": "Find the value of log₈(sin(π/12)) + log₈(sin(5π/12)) + log₈(sin(7π/12)) + log₈(sin(11π/12)) as a reduced fraction.",
        "hint": "Combine the sum of logarithms into the logarithm of a product. Then use sin(π−θ)=sinθ and sin(π/2−θ)=cosθ to group the sines into a form where the double-angle formula sin2θ=2sinθcosθ applies.",
        "working": "1) A sum of logarithms is the logarithm of the product, so the value is log₈(sin(π/12)·sin(5π/12)·sin(7π/12)·sin(11π/12)).\n2) Since sin(7π/12)=sin(π−5π/12)=sin(5π/12) and sin(11π/12)=sin(π/12), the product equals sin²(π/12)·sin²(5π/12).\n3) Since sin(5π/12)=sin(π/2−π/12)=cos(π/12), we get sin(π/12)sin(5π/12)=sin(π/12)cos(π/12)=(1/2)sin(π/6)=1/4.\n4) So the product is (1/4)²=1/16=2⁻⁴.\n5) log₈(2⁻⁴)=−4·log₈2=−4/3, because 8=2³ gives log₈2=1/3. All four sines are positive, so every logarithm is defined."
      },
      "zh-Hans": {
        "prompt": "求log₈(sin(π/12)) + log₈(sin(5π/12)) + log₈(sin(7π/12)) + log₈(sin(11π/12))的值，答案用最简分数表示。",
        "hint": "先把对数的和化为乘积的对数。然后利用sin(π−θ)=sinθ与sin(π/2−θ)=cosθ，把这些正弦值配成可用二倍角公式sin2θ=2sinθcosθ的形式。",
        "working": "1) 对数之和等于乘积的对数，所以所求值为log₈(sin(π/12)·sin(5π/12)·sin(7π/12)·sin(11π/12))。\n2) 因为sin(7π/12)=sin(π−5π/12)=sin(5π/12)，sin(11π/12)=sin(π/12)，所以乘积等于sin²(π/12)·sin²(5π/12)。\n3) 因为sin(5π/12)=sin(π/2−π/12)=cos(π/12)，所以sin(π/12)sin(5π/12)=sin(π/12)cos(π/12)=(1/2)sin(π/6)=1/4。\n4) 于是乘积为(1/4)²=1/16=2⁻⁴。\n5) log₈(2⁻⁴)=−4·log₈2=−4/3（因为8=2³，所以log₈2=1/3）。四个正弦值都为正，所以每个对数都有意义。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "modular-arithmetic",
      "casework",
      "multiplication-principle"
    ],
    "answer": "332",
    "version": {
      "ko": {
        "prompt": "세 대의 로봇에게 각각 1부터 11까지의 정수 중 하나를 코드 번호로 부여합니다. 같은 번호를 여러 로봇에게 줄 수도 있습니다. 세 번호의 합이 4의 배수가 되도록 번호를 부여하는 순서 있는 방법은 모두 몇 가지입니까?",
        "hint": "각 번호를 4로 나눈 나머지에 따라 나누어 보세요. 처음 두 로봇의 번호가 정해지면 세 번째 번호의 나머지가 정해집니다.",
        "working": "1. 1~11을 4로 나눈 나머지별로 분류하면 나머지 0: {4, 8} 2개, 나머지 1: {1, 5, 9} 3개, 나머지 2: {2, 6, 10} 3개, 나머지 3: {3, 7, 11} 3개이다.\n2. 처음 두 로봇의 번호를 고르는 방법은 11×11=121가지이다. 이때 세 번째 번호는 합이 4의 배수가 되도록 나머지가 정확히 하나로 정해진다.\n3. 처음 두 수의 합이 4의 배수인 경우: 나머지 (0,0)은 2×2=4, (1,3)은 3×3=9, (3,1)은 9, (2,2)는 9이므로 모두 31쌍이다. 이 경우 세 번째 수의 나머지는 0이어야 하므로 2가지이다.\n4. 나머지 121−31=90쌍은 세 번째 수의 필요한 나머지가 1, 2, 3 중 하나이므로 각각 3가지이다.\n5. 전체 경우의 수는 31×2+90×3=62+270=332이다.\n검산: 전체 11³=1331의 약 1/4은 332.75이므로 332는 타당하다. 답은 332."
      },
      "en": {
        "prompt": "Three robots are each assigned a code number, an integer from 1 through 11; the same number may be given to more than one robot. In how many ordered ways can the numbers be assigned so that the sum of the three numbers is divisible by 4?",
        "hint": "Sort the numbers by their remainder when divided by 4. Once the first two numbers are chosen, the remainder of the third one is forced.",
        "working": "1. Remainders mod 4 for 1 to 11: remainder 0: {4, 8} (2 numbers); remainder 1: {1, 5, 9} (3); remainder 2: {2, 6, 10} (3); remainder 3: {3, 7, 11} (3).\n2. There are 11×11=121 ordered choices for the first two robots. For each, the third number must have exactly one specific remainder to make the sum a multiple of 4.\n3. If the first two numbers already sum to a multiple of 4: remainders (0,0) give 2×2=4 pairs, (1,3) gives 3×3=9, (3,1) gives 9, (2,2) gives 9, so 31 pairs. The third number must then have remainder 0: 2 choices.\n4. The other 121−31=90 pairs need a third remainder of 1, 2, or 3, each with 3 choices.\n5. Total = 31×2 + 90×3 = 62 + 270 = 332.\nCheck: about one quarter of 11³=1331 is 332.75, so 332 is reasonable. Answer: 332."
      },
      "zh-Hans": {
        "prompt": "三个机器人各自从 1 到 11 的整数中获得一个代码编号,不同机器人可以获得相同的编号。使三个编号之和能被 4 整除的有序分配方式共有多少种?",
        "hint": "按各编号除以 4 的余数分类。前两个编号确定后,第三个编号的余数就被唯一确定。",
        "working": "1. 将 1 至 11 按除以 4 的余数分类:余 0:{4, 8} 共 2 个;余 1:{1, 5, 9} 共 3 个;余 2:{2, 6, 10} 共 3 个;余 3:{3, 7, 11} 共 3 个。\n2. 前两个机器人的编号有 11×11=121 种选法。对每一种,第三个编号的余数必须恰好是某个确定的值,才能使和被 4 整除。\n3. 前两数之和已是 4 的倍数的情形:余数组合 (0,0) 有 2×2=4 对,(1,3) 有 3×3=9 对,(3,1) 有 9 对,(2,2) 有 9 对,共 31 对。此时第三个数的余数须为 0,有 2 种选择。\n4. 其余 121−31=90 对,第三个数所需余数为 1、2 或 3,各有 3 种选择。\n5. 总数为 31×2+90×3=62+270=332。\n检验:11³=1331 的约四分之一为 332.75,所以 332 合理。答案:332。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "lattice-paths",
      "multiplication-principle"
    ],
    "answer": "122",
    "version": {
      "ko": {
        "prompt": "딱정벌레가 격자점 위를 기어갑니다. 활동 범위는 0≤x≤4, 0≤y≤3인 영역이고, 한 걸음은 위로 1, 아래로 1, 오른쪽으로 1 중 하나입니다. 같은 격자점을 두 번 지나지 않으며, 정수 a<b에 대하여 (a,0)에서 출발해 (b,0)에서 끝납니다. 이 두 점 외에는 x축에 닿지 않고, 직선 y=3 위의 점은 적어도 한 번 지납니다. 이런 경로는 모두 몇 가지입니까?",
        "hint": "같은 점을 다시 지나지 않으므로 각 세로줄(x좌표가 같은 점들)에서의 세로 이동은 한 번의 직선 구간입니다. 각 줄에서 오른쪽으로 나가는 높이를 기록해 보세요.",
        "working": "1. 한 줄(x가 같은 점들)에서는 위나 아래로만 한 방향으로 움직일 수 있어서(방향을 바꾸면 같은 점을 다시 지남) 세로 이동은 하나의 직선 구간이다. 따라서 경로는 a, a+1, …, b−1번 줄에서 오른쪽으로 나가는 높이 h_a, …, h_{b−1}로 완전히 정해지고, 서로 다른 높이 목록은 서로 다른 경로이다.\n2. 출발 줄에서는 (a,0)에서 위로 올라가야 하고(오른쪽으로 가면 x축에 닿음), 중간 줄들도 y=0에 닿지 않아야 하므로 나가는 높이는 모두 1, 2, 3 중 하나이다. 마지막 b번 줄에서는 들어온 높이에서 (b,0)까지 곧장 내려오면 된다. d=b−a라 하면 높이 목록은 d개이다.\n3. y=3에 닿는 경우는 나가는 높이 중 3이 하나라도 있는 경우이다(3이 최대 높이라 구간이 3을 지나려면 끝점이 3). 그러므로 개수는 3^d−2^d이다.\n4. 같은 d에 대해 (a,b)의 쌍은 5−d개이다. d=1: 4×(3−2)=4, d=2: 3×(9−4)=15, d=3: 2×(27−8)=38, d=4: 1×(81−16)=65.\n5. 합계는 4+15+38+65=122이다. 답은 122."
      },
      "en": {
        "prompt": "A beetle crawls along lattice points inside the region 0≤x≤4, 0≤y≤3. Each step is one unit up, one unit down, or one unit to the right. It never visits the same lattice point twice, and it starts at (a,0) and ends at (b,0) for integers a<b. It touches the x-axis only at these two points, and it visits at least one point on the line y=3. How many such paths are there?",
        "hint": "Since no point is revisited, the vertical movement within each column (points with the same x) is a single straight segment. Record the height at which the path leaves each column.",
        "working": "1. Within one column the beetle can only move in one vertical direction (turning around would revisit a point), so the vertical movement is one straight segment. A path is therefore determined by the heights h_a, ..., h_{b-1} at which it leaves columns a, a+1, ..., b−1, and different height lists give different paths.\n2. In the first column the beetle must go up from (a,0) (stepping right would touch the x-axis), and the middle columns must also avoid y=0, so every exit height is 1, 2, or 3. In column b it simply descends from its entry height to (b,0). With d=b−a there are d exit heights.\n3. The path touches y=3 exactly when some exit height equals 3 (3 is the maximum height, so a segment reaches it only at an endpoint). Count: 3^d − 2^d.\n4. For each d there are 5−d pairs (a,b). d=1: 4×(3−2)=4; d=2: 3×(9−4)=15; d=3: 2×(27−8)=38; d=4: 1×(81−16)=65.\n5. Total = 4+15+38+65 = 122. Answer: 122."
      },
      "zh-Hans": {
        "prompt": "一只甲虫在区域 0≤x≤4、0≤y≤3 内的格点上爬行。每一步为向上 1 个单位、向下 1 个单位或向右 1 个单位。它不会两次经过同一格点,并且对于整数 a<b,从 (a,0) 出发,到 (b,0) 结束。除这两点外,路径不接触 x 轴,而且至少经过直线 y=3 上的一个点。这样的路径共有多少条?",
        "hint": "由于不重复经过同一点,每一列(横坐标相同的点)中的竖直移动只是一段直线。请记录路径离开每一列时的高度。",
        "working": "1. 在同一列中只能朝一个竖直方向移动(掉头会重复经过某点),所以竖直移动是一段直线。因此路径由离开第 a, a+1, …, b−1 列时的高度 h_a, …, h_{b−1} 完全确定,不同的高度列表对应不同的路径。\n2. 在起始列,必须从 (a,0) 向上走(向右走会碰到 x 轴),中间各列也不能碰到 y=0,所以每个离开高度都是 1、2 或 3。在第 b 列,只需从进入高度一直下降到 (b,0)。设 d=b−a,则共有 d 个离开高度。\n3. 路径碰到 y=3,当且仅当某个离开高度等于 3(3 是最大高度,线段只可能在端点处到达 3)。所以满足条件的个数为 3^d−2^d。\n4. 对每个 d,(a,b) 的组合有 5−d 个。d=1:4×(3−2)=4;d=2:3×(9−4)=15;d=3:2×(27−8)=38;d=4:1×(81−16)=65。\n5. 总数为 4+15+38+65=122。答案:122。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "cylinder",
      "net-3d-geometry",
      "pythagorean-theorem"
    ],
    "answer": "45/4",
    "version": {
      "ko": {
        "prompt": "폭이 일정한 3 cm인 리본을 둘레가 15 cm인 원기둥 모양 기둥에 겹치지 않게 나선형으로 감았습니다. 리본의 가장자리는 서로 평행하고, 기둥 옆면 넓이의 정확히 3분의 1이 리본으로 덮여 있습니다. 리본이 기둥을 정확히 한 바퀴 감는 동안 기둥의 축 방향으로 올라가는 높이(한 바퀴 뒤 같은 위치로 돌아왔을 때 올라간 거리)는 몇 cm입니까? 기약분수로 답하시오.",
        "hint": "옆면을 펼치면 리본은 기울어진 띠가 됩니다. 세로선이 띠와 겹치는 길이와 띠의 수직 폭 사이의 관계를 직각삼각형으로 세워 보세요.",
        "working": "1. 옆면을 펼치면 가로 15인 직사각형이고, 한 바퀴 올라가는 높이를 p라 하면 리본은 방향벡터 (15, p)인 기울어진 띠이다.\n2. 세로선 하나를 따라가면 한 주기 p마다 띠가 길이 v만큼 덮는다. 덮인 넓이가 3분의 1이므로 v/p=1/3, 즉 v=p/3이다.\n3. 띠의 수직 폭 w=3과 세로 길이 v는 띠 방향이 가로와 이루는 각 θ에 대해 w=v·cosθ이고, cosθ=15/√(225+p²)이다.\n4. 3=(p/3)·15/√(225+p²) ⟹ √(225+p²)=5p/3 ⟹ 225+p²=25p²/9 ⟹ 2025+9p²=25p² ⟹ 16p²=2025 ⟹ p=45/4.\n검산: v=15/4, 빗변=√(225+2025/16)=75/4, cosθ=15÷(75/4)=4/5, w=(15/4)(4/5)=3이고 v/p=1/3이다. 답은 45/4."
      },
      "en": {
        "prompt": "A ribbon of uniform width 3 cm is wound in a spiral, without overlapping, around a cylindrical pole whose circumference is 15 cm. The edges of the ribbon are parallel, and exactly one third of the pole's lateral surface is covered by the ribbon. In centimeters, how far along the pole's axis does the ribbon rise during exactly one full turn? Express your answer as a common fraction.",
        "hint": "Unroll the lateral surface so the ribbon becomes a slanted strip. Relate the vertical length the strip covers to its perpendicular width using a right triangle.",
        "working": "1. Unrolled, the lateral surface is a rectangle of width 15. If the ribbon rises p in one turn, the strip runs in direction (15, p).\n2. Along one vertical line, the strip covers a length v in each period p. Since one third of the area is covered, v/p = 1/3, so v = p/3.\n3. The strip's perpendicular width w = 3 and the vertical length v are related by w = v·cosθ, where θ is the strip's angle with the horizontal and cosθ = 15/√(225+p²).\n4. 3 = (p/3)·15/√(225+p²) ⟹ √(225+p²) = 5p/3 ⟹ 225 + p² = 25p²/9 ⟹ 2025 + 9p² = 25p² ⟹ 16p² = 2025 ⟹ p = 45/4.\nCheck: v = 15/4, hypotenuse = √(225+2025/16) = 75/4, cosθ = 15 ÷ (75/4) = 4/5, w = (15/4)(4/5) = 3, and v/p = 1/3. Answer: 45/4."
      },
      "zh-Hans": {
        "prompt": "一条宽度均匀为 3 厘米的丝带,不重叠地呈螺旋形缠绕在底面周长为 15 厘米的圆柱形柱子上,丝带两边互相平行,并且柱子侧面积恰好有三分之一被丝带覆盖。丝带绕柱子恰好一圈时,沿柱子轴线方向上升多少厘米?请用最简分数作答。",
        "hint": "把侧面展开,丝带变成一条倾斜的带子。用直角三角形把带子覆盖的竖直长度与它的垂直宽度联系起来。",
        "working": "1. 侧面展开后是宽为 15 的长方形。设丝带绕一圈上升 p,则带子的方向向量为 (15, p)。\n2. 沿一条竖直线,每个周期 p 内带子覆盖的长度为 v。被覆盖的面积占三分之一,所以 v/p=1/3,即 v=p/3。\n3. 带子的垂直宽度 w=3 与竖直长度 v 满足 w=v·cosθ,其中 θ 是带子与水平方向的夹角,cosθ=15/√(225+p²)。\n4. 3=(p/3)·15/√(225+p²) ⟹ √(225+p²)=5p/3 ⟹ 225+p²=25p²/9 ⟹ 2025+9p²=25p² ⟹ 16p²=2025 ⟹ p=45/4。\n检验:v=15/4,斜边=√(225+2025/16)=75/4,cosθ=15÷(75/4)=4/5,w=(15/4)(4/5)=3,且 v/p=1/3。答案:45/4。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "recursion",
      "induction"
    ],
    "answer": "22/5",
    "version": {
      "ko": {
        "prompt": "수열의 처음 네 항이 9, 2, 5, 4이고, 그 다음 항부터는 각 항이 바로 앞의 네 항의 평균입니다. 즉 a₅=(a₁+a₂+a₃+a₄)/4이고 이후도 같은 규칙입니다. 이 수열의 항들은 하나의 값 L에 한없이 가까워진다고 알려져 있습니다. L을 기약분수로 구하시오.",
        "hint": "연속한 네 항 (p,q,r,s)에 대해 계산값 p+2q+3r+4s가 한 칸 이동해도 변하지 않는지 확인해 보세요.",
        "working": "1. 연속한 네 항 (p,q,r,s)에 대해 I=p+2q+3r+4s를 정의한다. 다음 항은 t=(p+q+r+s)/4이다.\n2. 한 칸 이동한 네 항 (q,r,s,t)에 대해 I'=q+2r+3s+4t=q+2r+3s+(p+q+r+s)=p+2q+3r+4s=I이다. 따라서 I는 불변량이다.\n3. 처음 값 I=9+2·2+3·5+4·4=9+4+15+16=44이다.\n4. 항들이 L에 가까워지므로 I는 L+2L+3L+4L=10L에 가까워진다. I가 항상 44이므로 10L=44이다.\n5. L=44/10=22/5.\n검산: a₅=5, a₆=4, a₇=9/2, a₈=35/8일 때 a₅+2a₆+3a₇+4a₈=5+8+13.5+17.5=44로 일정하다. 답은 22/5."
      },
      "en": {
        "prompt": "A sequence begins with the four terms 9, 2, 5, 4, and every later term is the average of the four terms immediately before it; that is, a₅=(a₁+a₂+a₃+a₄)/4, and so on. It is known that the terms get arbitrarily close to a single value L. Find L as a reduced fraction.",
        "hint": "For four consecutive terms (p,q,r,s), check whether the quantity p+2q+3r+4s stays the same when you slide one position forward.",
        "working": "1. For four consecutive terms (p,q,r,s), define I = p+2q+3r+4s. The next term is t = (p+q+r+s)/4.\n2. For the shifted block (q,r,s,t): I' = q+2r+3s+4t = q+2r+3s+(p+q+r+s) = p+2q+3r+4s = I. So I is invariant.\n3. Initially I = 9+2·2+3·5+4·4 = 9+4+15+16 = 44.\n4. As the terms approach L, I approaches L+2L+3L+4L = 10L. Since I is always 44, 10L = 44.\n5. L = 44/10 = 22/5.\nCheck: a₅=5, a₆=4, a₇=9/2, a₈=35/8 give a₅+2a₆+3a₇+4a₈ = 5+8+13.5+17.5 = 44, constant. Answer: 22/5."
      },
      "zh-Hans": {
        "prompt": "一个数列的前四项为 9, 2, 5, 4,此后每一项都等于它前面紧邻四项的平均数,即 a₅=(a₁+a₂+a₃+a₄)/4,以后依此类推。已知这个数列的各项无限接近某个值 L。求 L,结果用最简分数表示。",
        "hint": "对于连续四项 (p,q,r,s),检验 p+2q+3r+4s 在向后移动一位时是否保持不变。",
        "working": "1. 对连续四项 (p,q,r,s),定义 I=p+2q+3r+4s。下一项为 t=(p+q+r+s)/4。\n2. 对后移一位的四项 (q,r,s,t):I'=q+2r+3s+4t=q+2r+3s+(p+q+r+s)=p+2q+3r+4s=I。所以 I 是不变量。\n3. 初始值 I=9+2·2+3·5+4·4=9+4+15+16=44。\n4. 各项趋近于 L 时,I 趋近于 L+2L+3L+4L=10L。又 I 恒等于 44,所以 10L=44。\n5. L=44/10=22/5。\n检验:a₅=5,a₆=4,a₇=9/2,a₈=35/8,则 a₅+2a₆+3a₇+4a₈=5+8+13.5+17.5=44,保持不变。答案:22/5。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "trigonometric-identity",
      "circle",
      "hyperbola"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 방정식 sin(x²)=sin(y²)를 만족하는 점 (x,y)의 모임은 두 종류의 곡선 묶음으로 이루어져 있고, 그중 하나는 원점을 중심으로 하는 원들입니다. 이 모임에 포함되는 원 중 반지름이 10보다 작은 것은 모두 몇 개입니까?",
        "hint": "sin A=sin B가 성립하는 두 경우, 즉 A=B+2πk인 경우와 A=π−B+2πk인 경우를 각각 x, y에 대한 식으로 바꿔 보세요. 어느 쪽이 원인지 구분하면 됩니다.",
        "working": "1. sin A=sin B ⟺ A=B+2πk 또는 A=π−B+2πk (k는 정수).\n2. A=x², B=y²를 대입한다. 첫째 경우는 x²−y²=2πk이다. 이는 k=0일 때 두 직선 y=±x, k≠0일 때 쌍곡선이므로 원이 아니다.\n3. 둘째 경우는 x²+y²=π+2πk=(2k+1)π이다. 반지름의 제곱이 양수여야 하므로 k≥0이고, 각각 원점 중심의 원이다.\n4. 반지름이 10보다 작으려면 (2k+1)π<100, 즉 2k+1<100/π≈31.83이다. 31π≈97.39<100이고 33π≈103.67>100이므로 2k+1은 1, 3, …, 31이다.\n5. 이런 값은 k=0, 1, …, 15로 모두 16개이다. 답은 16."
      },
      "en": {
        "prompt": "In the coordinate plane, the set of points (x,y) satisfying sin(x²)=sin(y²) consists of two families of curves, one of which is a family of circles centered at the origin. How many of these circles have radius less than 10?",
        "hint": "Split sin A = sin B into its two cases, A = B + 2πk and A = π − B + 2πk, and rewrite each in terms of x and y. Decide which case produces circles.",
        "working": "1. sin A = sin B ⟺ A = B + 2πk or A = π − B + 2πk, for an integer k.\n2. Put A = x², B = y². The first case gives x² − y² = 2πk, which is the pair of lines y = ±x when k=0 and hyperbolas when k≠0, so no circles.\n3. The second case gives x² + y² = π + 2πk = (2k+1)π. The squared radius must be positive, so k ≥ 0, and each such k gives a circle centered at the origin.\n4. Radius less than 10 means (2k+1)π < 100, i.e. 2k+1 < 100/π ≈ 31.83. Since 31π ≈ 97.39 < 100 and 33π ≈ 103.67 > 100, we need 2k+1 ∈ {1, 3, ..., 31}.\n5. That is k = 0, 1, ..., 15, which is 16 circles. Answer: 16."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,满足方程 sin(x²)=sin(y²) 的点 (x,y) 的集合由两族曲线组成,其中一族是以原点为圆心的圆。这些圆中半径小于 10 的共有多少个?",
        "hint": "把 sin A=sin B 分成 A=B+2πk 与 A=π−B+2πk 两种情形,分别改写成关于 x、y 的方程,再判断哪一种给出圆。",
        "working": "1. sin A=sin B ⟺ A=B+2πk 或 A=π−B+2πk(k 为整数)。\n2. 令 A=x²,B=y²。第一种情形得 x²−y²=2πk,当 k=0 时是两条直线 y=±x,当 k≠0 时是双曲线,因此都不是圆。\n3. 第二种情形得 x²+y²=π+2πk=(2k+1)π。半径的平方必须为正,所以 k≥0,每个这样的 k 对应一个以原点为圆心的圆。\n4. 半径小于 10 即 (2k+1)π<100,也就是 2k+1<100/π≈31.83。由于 31π≈97.39<100,33π≈103.67>100,所以 2k+1∈{1, 3, …, 31}。\n5. 即 k=0, 1, …, 15,共 16 个圆。答案:16。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "geometric-sequence",
      "triangular-number",
      "telescoping"
    ],
    "answer": "64",
    "version": {
      "ko": {
        "prompt": "T_n은 n번째 삼각수입니다. 즉 T_1=1, T_2=3, T_3=6, T_4=10, …이고 T_n=1+2+…+n입니다. 무한급수 S = T_2/4 + T_3/4² + T_4/4³ + … = Σ_{k=1}^{∞} T_{k+1}/4^k 의 값은 서로소인 양의 정수 p, q에 대해 p/q로 나타낼 수 있습니다. p+q의 값을 구하시오.",
        "hint": "x=1/4로 두고, 이웃한 삼각수의 차 T_{k+1}−T_k가 어떤 간단한 수열이 되는지 보세요. 급수에 (1−x)를 곱하면 항들이 소거됩니다. 이 과정을 한 번 더 반복하면 등비급수가 나옵니다.",
        "working": "x=1/4로 두고 A = Σ_{k≥0} T_{k+1}x^k 라 하자. 구하는 S는 k=0 항 T_1=1을 뺀 값이므로 S = A − 1이다.\n(1−x)A = T_1 + Σ_{k≥1}(T_{k+1}−T_k)x^k 이고 T_{k+1}−T_k = k+1 이므로 (1−x)A = Σ_{k≥0}(k+1)x^k = B 이다.\n같은 방식으로 (1−x)B = 1 + Σ_{k≥1}((k+1)−k)x^k = Σ_{k≥0}x^k = 1/(1−x). 따라서 B = 1/(1−x)², A = 1/(1−x)³ 이다.\nx=1/4이면 1−x=3/4 이므로 A=(4/3)³=64/27, S = 64/27 − 1 = 37/27 이다.\n확인: 37과 27은 서로소이고, 앞 몇 항의 합 0.75+0.375+0.156+0.059+…≈1.37 이 37/27≈1.370 과 맞는다. 따라서 p+q=37+27=64."
      },
      "en": {
        "prompt": "Let T_n be the n-th triangular number, so T_1=1, T_2=3, T_3=6, T_4=10, …, with T_n=1+2+…+n. The infinite series S = T_2/4 + T_3/4² + T_4/4³ + … = Σ_{k=1}^{∞} T_{k+1}/4^k can be written as p/q, where p and q are relatively prime positive integers. Find p+q.",
        "hint": "Set x=1/4 and look at the difference T_{k+1}−T_k of consecutive triangular numbers. Multiplying the series by (1−x) makes most terms cancel. Repeating the idea once more leaves a plain geometric series.",
        "working": "Let x=1/4 and A = Σ_{k≥0} T_{k+1}x^k. The required S is A minus the k=0 term T_1=1, so S = A − 1.\n(1−x)A = T_1 + Σ_{k≥1}(T_{k+1}−T_k)x^k, and T_{k+1}−T_k = k+1, so (1−x)A = Σ_{k≥0}(k+1)x^k = B.\nSimilarly (1−x)B = 1 + Σ_{k≥1}((k+1)−k)x^k = Σ_{k≥0}x^k = 1/(1−x). Hence B = 1/(1−x)² and A = 1/(1−x)³.\nWith x=1/4, 1−x=3/4, so A=(4/3)³=64/27 and S = 64/27 − 1 = 37/27.\nCheck: 37 and 27 are coprime, and the first terms 0.75+0.375+0.156+0.059+… ≈ 1.37 match 37/27≈1.370. So p+q=37+27=64."
      },
      "zh-Hans": {
        "prompt": "设 T_n 为第 n 个三角形数，即 T_1=1，T_2=3，T_3=6，T_4=10，…，T_n=1+2+…+n。无穷级数 S = T_2/4 + T_3/4² + T_4/4³ + … = Σ_{k=1}^{∞} T_{k+1}/4^k 的值可以写成 p/q，其中 p、q 是互质的正整数。求 p+q。",
        "hint": "令 x=1/4，观察相邻三角形数之差 T_{k+1}−T_k。把级数乘以 (1−x) 后，大部分项会相互抵消。再重复一次同样的做法，就得到普通的等比级数。",
        "working": "令 x=1/4，A = Σ_{k≥0} T_{k+1}x^k。所求的 S 等于 A 减去 k=0 的那一项 T_1=1，即 S = A − 1。\n(1−x)A = T_1 + Σ_{k≥1}(T_{k+1}−T_k)x^k，而 T_{k+1}−T_k = k+1，所以 (1−x)A = Σ_{k≥0}(k+1)x^k = B。\n同理 (1−x)B = 1 + Σ_{k≥1}((k+1)−k)x^k = Σ_{k≥0}x^k = 1/(1−x)，故 B = 1/(1−x)²，A = 1/(1−x)³。\n当 x=1/4 时 1−x=3/4，所以 A=(4/3)³=64/27，S = 64/27 − 1 = 37/27。\n检验：37 与 27 互质，前几项 0.75+0.375+0.156+0.059+…≈1.37 与 37/27≈1.370 吻合。所以 p+q=37+27=64。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "area-decomposition",
      "special-right-triangle",
      "transformation"
    ],
    "answer": "144",
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 3인 정사각형 12개가 모두 한 꼭짓점 O를 공유합니다. 첫 번째 정사각형을 O를 중심으로 반시계 방향으로 30°씩 차례로 회전시켜 나머지 11개를 얻습니다. 즉 12개의 정사각형은 O에서 시작하는 서로 다른 12개의 방향으로 놓이고, 한 바퀴를 돌아 처음 위치로 돌아옵니다. 이 12개 정사각형을 모두 합친 도형의 넓이는 양의 정수 m, n에 대해 m − n√3 으로 나타낼 수 있습니다. m+n의 값을 구하시오.",
        "hint": "O를 중심으로 360°를 30°짜리 부채꼴 12개로 나누고, 각 방향에서 O로부터 가장 멀리 있는 경계가 어느 정사각형의 변인지 따져 보세요. 정사각형 한 변까지의 거리는 그 변에 내린 수선과 이루는 각에 따라 달라집니다.",
        "working": "O에서 본 정사각형 하나는 90°의 각 안에 있다. 한 변에서 잰 각을 φ(0°≤φ≤90°)라 하면 O에서 경계까지 거리는 φ≤45°이면 3/cosφ, φ≥45°이면 3/sinφ 이고, φ가 45°에 가까울수록 멀다.\nO에서의 방향을 θ라 하고 θ₀를 θ를 30°로 나눈 나머지(0≤θ₀<30°)라 하자. 이 방향을 덮는 정사각형들의 φ는 θ₀, θ₀+30°, θ₀+60° 이다. 45°와의 차는 각각 45°−θ₀, |θ₀−15°|, 15°+θ₀ 이고 |θ₀−15°|≤15°가 가장 작다. 따라서 합친 도형의 경계는 φ=θ₀+30°(30°~60° 구간)인 정사각형이 정한다.\n그러므로 30° 부채꼴 하나의 넓이는 φ가 30°에서 45°까지인 직각삼각형과 45°에서 60°까지인 직각삼각형(합동)의 합이다. 수선 길이 3인 직각삼각형에서 φ=30°~45° 부분의 넓이는 ½·3·3(tan45°−tan30°)=(9/2)(1−1/√3)이므로 부채꼴 하나는 9(1−1/√3)=9−3√3 이다.\n부채꼴이 12개이므로 전체 넓이는 12(9−3√3)=108−36√3 이다. 확인: ≈108−62.35=45.65이고 이는 단일 정사각형 9와 반지름 3√2 원의 넓이 약 56.5 사이이다.\n따라서 m=108, n=36, m+n=144."
      },
      "en": {
        "prompt": "Twelve congruent squares, each with side length 3, all share a common vertex O. The first square is rotated about O counterclockwise by 30° repeatedly to produce the other eleven, so the twelve squares point in twelve different directions from O and a full turn returns to the start. The area of the union of all twelve squares can be written as m − n√3 for positive integers m and n. Find m+n.",
        "hint": "Split the full turn around O into twelve 30° wedges. In each wedge, decide which square's side gives the farthest boundary from O. The distance from O to a side depends on the angle measured from the perpendicular to that side.",
        "working": "Seen from O, each square lies within a 90° angle. Measure the angle φ (0°≤φ≤90°) from one side of the square. The distance from O to the boundary is 3/cosφ for φ≤45° and 3/sinφ for φ≥45°, and it is larger the closer φ is to 45°.\nFor a direction θ, let θ₀ be θ modulo 30° (0≤θ₀<30°). The squares covering this direction have φ equal to θ₀, θ₀+30°, θ₀+60°. Their distances from 45° are 45°−θ₀, |θ₀−15°|, 15°+θ₀, and |θ₀−15°|≤15° is the smallest. So the boundary of the union is determined by the square with φ=θ₀+30°, which lies in [30°,60°].\nHence one 30° wedge consists of two congruent right triangles: φ from 30° to 45° and φ from 45° to 60°. With perpendicular length 3, the part φ=30°…45° has area ½·3·3(tan45°−tan30°)=(9/2)(1−1/√3). A wedge therefore has area 9(1−1/√3)=9−3√3.\nThere are 12 wedges, so the total area is 12(9−3√3)=108−36√3. Check: ≈108−62.35=45.65, which lies between one square (9) and the circle of radius 3√2 (≈56.5).\nSo m=108, n=36 and m+n=144."
      },
      "zh-Hans": {
        "prompt": "十二个边长均为 3 的全等正方形共用一个顶点 O。把第一个正方形绕 O 逆时针每次旋转 30°，依次得到其余十一个，所以这十二个正方形从 O 出发指向十二个不同方向，转满一周后回到起点。这十二个正方形的并集的面积可以写成 m − n√3，其中 m、n 为正整数。求 m+n。",
        "hint": "把 O 周围的一周分成十二个 30° 的扇形区域，在每个区域里判断是哪个正方形的边离 O 最远。O 到某条边的距离取决于该方向与这条边的垂线所成的角。",
        "working": "从 O 看，每个正方形位于一个 90° 的角内。设 φ（0°≤φ≤90°）为从正方形一边起量的角，则 O 到边界的距离在 φ≤45° 时为 3/cosφ，在 φ≥45° 时为 3/sinφ，φ 越接近 45° 距离越大。\n对方向 θ，令 θ₀ 为 θ 除以 30° 的余数（0≤θ₀<30°）。覆盖该方向的正方形对应的 φ 为 θ₀、θ₀+30°、θ₀+60°，它们与 45° 的差分别为 45°−θ₀、|θ₀−15°|、15°+θ₀，其中 |θ₀−15°|≤15° 最小。因此并集的边界由 φ=θ₀+30°（落在 30°~60° 之间）的那个正方形决定。\n于是一个 30° 扇形区域由两个全等的直角三角形组成：φ 从 30° 到 45°，以及从 45° 到 60°。垂线长为 3 时，φ 从 30° 到 45° 的部分面积为 ½·3·3(tan45°−tan30°)=(9/2)(1−1/√3)，所以一个扇形区域的面积为 9(1−1/√3)=9−3√3。\n共有 12 个这样的区域，总面积 12(9−3√3)=108−36√3。检验：≈108−62.35=45.65，介于单个正方形的面积 9 与半径 3√2 的圆面积约 56.5 之间。\n所以 m=108，n=36，m+n=144。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "number-base",
      "modular-exponentiation",
      "eulers-totient-function"
    ],
    "answer": "124",
    "version": {
      "ko": {
        "prompt": "양의 정수 a, b에 대해 R(a,b)를 a를 b로 나눈 나머지라 합니다. N은 k=1, 2, …, 150 모두에 대하여 R(N, 3^k) ≥ 3^(k−1) 을 만족하는 가장 작은 양의 정수입니다. N의 마지막 세 자리 수를 구하시오.",
        "hint": "N을 3진법으로 쓰고, R(N,3^k)가 아래 자리의 나머지 R(N,3^(k−1))과 어떤 관계인지 보세요. 조건이 각 자릿수에 대한 조건으로 바뀝니다. 그 뒤 큰 거듭제곱의 끝자리는 법 16과 법 125로 나누어 계산하면 됩니다.",
        "working": "N의 3진 전개를 N=Σ d_i·3^i (d_i∈{0,1,2}) 라 하자. R(N,3^k)=d_{k−1}·3^{k−1}+R(N,3^{k−1}) 이고 R(N,3^{k−1})<3^{k−1}이다. d_{k−1}=0이면 R(N,3^k)<3^{k−1}로 조건이 깨지고, d_{k−1}≥1이면 조건이 성립한다.\n따라서 d_0, d_1, …, d_149가 모두 1 이상이어야 하고, 가장 작은 N은 이 150자리가 모두 1이고 그 위 자리는 없는 수이다. N=1+3+…+3^149=(3^150−1)/2.\nN mod 1000을 알려면 3^150 mod 2000이 필요하다. 법 16: 3^4=81≡1 이고 150≡2 (mod 4)이므로 3^150≡9. 법 125: 3^5=243≡−7이므로 3^50≡(−7)^10=7^10, 7^4≡26, 7^8≡51, 7^10≡51·49≡124≡−1 (mod 125). 따라서 3^150=(3^50)^3≡−1≡124.\n중국인의 나머지 정리: x=124+125t라 두면 법 16에서 12+13t≡9, 즉 −3t≡−3이므로 t≡1 (mod 16). 따라서 3^150≡249 (mod 2000).\n그러면 3^150−1≡248 (mod 2000)이므로 N=(3^150−1)/2≡124 (mod 1000). 마지막 세 자리 수는 124이다."
      },
      "en": {
        "prompt": "For positive integers a and b, let R(a,b) denote the remainder when a is divided by b. Let N be the smallest positive integer such that R(N, 3^k) ≥ 3^(k−1) for every k = 1, 2, …, 150. What are the last three digits of N?",
        "hint": "Write N in base 3 and compare R(N,3^k) with the lower remainder R(N,3^(k−1)). Each condition turns into a condition on a single digit. Afterwards, find the last digits of a large power by working modulo 16 and modulo 125.",
        "working": "Write N=Σ d_i·3^i with digits d_i∈{0,1,2}. Then R(N,3^k)=d_{k−1}·3^{k−1}+R(N,3^{k−1}) and R(N,3^{k−1})<3^{k−1}. If d_{k−1}=0 the condition fails, since R(N,3^k)<3^{k−1}; if d_{k−1}≥1 it holds.\nSo d_0, …, d_149 must all be at least 1, and the smallest such N has all 150 of these digits equal to 1 and no higher digits: N=1+3+…+3^149=(3^150−1)/2.\nTo get N mod 1000 we need 3^150 mod 2000. Mod 16: 3^4=81≡1 and 150≡2 (mod 4), so 3^150≡9. Mod 125: 3^5=243≡−7, so 3^50≡(−7)^10=7^10, with 7^4≡26, 7^8≡51, 7^10≡51·49≡124≡−1 (mod 125). Hence 3^150=(3^50)^3≡−1≡124.\nCRT: write x=124+125t; mod 16 this reads 12+13t≡9, i.e. −3t≡−3, so t≡1 (mod 16). Thus 3^150≡249 (mod 2000).\nThen 3^150−1≡248 (mod 2000), so N=(3^150−1)/2≡124 (mod 1000). The last three digits are 124."
      },
      "zh-Hans": {
        "prompt": "对正整数 a、b，设 R(a,b) 表示 a 除以 b 的余数。设 N 是满足对 k=1, 2, …, 150 都有 R(N, 3^k) ≥ 3^(k−1) 的最小正整数。求 N 的末三位数字。",
        "hint": "把 N 写成三进制，比较 R(N,3^k) 与低一位的余数 R(N,3^(k−1))。每个条件都化为对某一个数位的要求。之后求大幂的末几位时，可分别模 16 与模 125 计算。",
        "working": "把 N 写成 N=Σ d_i·3^i，其中数位 d_i∈{0,1,2}。则 R(N,3^k)=d_{k−1}·3^{k−1}+R(N,3^{k−1})，且 R(N,3^{k−1})<3^{k−1}。若 d_{k−1}=0，则 R(N,3^k)<3^{k−1}，条件不成立；若 d_{k−1}≥1，条件成立。\n所以 d_0, …, d_149 都至少为 1，最小的 N 是这 150 位全为 1 且没有更高位：N=1+3+…+3^149=(3^150−1)/2。\n要求 N 模 1000，需要 3^150 模 2000。模 16：3^4=81≡1，且 150≡2 (mod 4)，故 3^150≡9。模 125：3^5=243≡−7，所以 3^50≡(−7)^10=7^10；7^4≡26，7^8≡51，7^10≡51·49≡124≡−1 (mod 125)，因此 3^150=(3^50)^3≡−1≡124。\n用中国剩余定理：设 x=124+125t，模 16 得 12+13t≡9，即 −3t≡−3，所以 t≡1 (mod 16)，于是 3^150≡249 (mod 2000)。\n因此 3^150−1≡248 (mod 2000)，N=(3^150−1)/2≡124 (mod 1000)。末三位数字是 124。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "incircle-incenter-and-inradius",
      "pythagorean-theorem"
    ],
    "answer": "168",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC의 내심을 I라 합니다. AB=14, IA=2√5, IB=4√10 일 때, 삼각형 ABC의 넓이를 구하시오.",
        "hint": "내접원이 닿는 점과 꼭짓점 사이의 거리(접선의 길이)를 x, y로 두면, 내심 I와 접점, 꼭짓점이 직각삼각형을 이룹니다. 내접원의 반지름 r에 대한 식을 세워 먼저 r을 구하세요. 그 다음 넓이를 r과 반둘레로 나타내 보세요.",
        "working": "내접원의 반지름을 r, 꼭짓점 A, B에서 내접원까지의 접선의 길이를 각각 x, y라 하자. I, 접점, 꼭짓점이 만드는 직각삼각형에서 IA²=r²+x², IB²=r²+y²이다. 따라서 x²=20−r², y²=160−r²이고 x+y=AB=14이다.\n(x+y)²=196에서 180−2r²+2xy=196, 즉 xy=8+r². 양변을 제곱하면 (20−r²)(160−r²)=(8+r²)²이고 3200−180r²=64+16r², 따라서 r²=16, r=4. 그러면 x=2, y=12이고 x+y=14가 확인된다.\n꼭짓점 C에서의 접선의 길이를 z라 하면 반둘레 s=x+y+z=14+z이다. 넓이 S=rs이고 헤론 공식에서 S²=s·xyz이므로 r²s=xyz, 즉 16(14+z)=24z. 따라서 z=28.\n그러면 s=42이고 S=4·42=168이다. 검산: 변의 길이는 14, 30, 40이고 헤론 공식으로 √(42·2·12·28)=√28224=168이다. 넓이는 168이다."
      },
      "en": {
        "prompt": "Triangle ABC has incenter I. Given AB=14, IA=2√5, and IB=4√10, find the area of triangle ABC.",
        "hint": "Let x and y be the tangent lengths from A and B to the incircle. Then I, a touch point and a vertex form a right triangle. Set up an equation for the inradius r and find r first. Then express the area using r and the semiperimeter.",
        "working": "Let r be the inradius and let x, y be the tangent lengths from A and B to the incircle. In the right triangles formed by I, a touch point and a vertex, IA²=r²+x² and IB²=r²+y². So x²=20−r², y²=160−r², and x+y=AB=14.\nFrom (x+y)²=196 we get 180−2r²+2xy=196, i.e. xy=8+r². Squaring gives (20−r²)(160−r²)=(8+r²)², so 3200−180r²=64+16r², hence r²=16 and r=4. Then x=2, y=12, and x+y=14 checks.\nLet z be the tangent length from C, so the semiperimeter is s=x+y+z=14+z. The area is S=rs, and Heron's formula gives S²=s·xyz, so r²s=xyz, i.e. 16(14+z)=24z, giving z=28.\nThen s=42 and S=4·42=168. Check: the sides are 14, 30, 40, and Heron gives √(42·2·12·28)=√28224=168. The area is 168."
      },
      "zh-Hans": {
        "prompt": "三角形 ABC 的内心为 I，已知 AB=14，IA=2√5，IB=4√10，求三角形 ABC 的面积。",
        "hint": "设从 A、B 到内切圆的切线长分别为 x、y，则 I、切点与顶点构成直角三角形。先列出关于内切圆半径 r 的方程求出 r，再用 r 和半周长表示面积。",
        "working": "设内切圆半径为 r，从顶点 A、B 到内切圆的切线长分别为 x、y。在 I、切点、顶点构成的直角三角形中，IA²=r²+x²，IB²=r²+y²。所以 x²=20−r²，y²=160−r²，且 x+y=AB=14。\n由 (x+y)²=196 得 180−2r²+2xy=196，即 xy=8+r²。两边平方得 (20−r²)(160−r²)=(8+r²)²，即 3200−180r²=64+16r²，故 r²=16，r=4。于是 x=2，y=12，并且 x+y=14 成立。\n设从 C 出发的切线长为 z，则半周长 s=x+y+z=14+z。面积 S=rs，而海伦公式给出 S²=s·xyz，所以 r²s=xyz，即 16(14+z)=24z，解得 z=28。\n于是 s=42，S=4·42=168。检验：三边为 14、30、40，由海伦公式 √(42·2·12·28)=√28224=168。面积为 168。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "perfect-power",
      "recursive-counting",
      "divisibility"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "1보다 큰 정수 a_1, a_2, …, a_n (n≥1)으로 이루어진 a_1^a_2^…^a_n 꼴의 식을 정수 탑이라 합니다. 거듭제곱은 위에서부터 계산합니다. 예를 들어 3^2^2는 3^4입니다. 층의 수 n이 다르거나 같은 위치의 수가 하나라도 다르면 서로 다른 탑입니다. 값이 x인 서로 다른 정수 탑의 개수를 f(x)라 합니다. 예를 들어 f(64)=4인데, 64, 2^6, 4^3, 8^2 네 개가 값이 64이기 때문입니다. f(2^144)를 구하시오.",
        "hint": "탑의 맨 아래 밑 a_1을 떼어 내고, 나머지 위층 전체의 값 E가 무엇이어야 하는지 따져 보세요. 2는 완전거듭제곱이 아니므로 a_1이 2의 거듭제곱이어야 하고, E는 144의 약수 중에서 정해집니다. 약수마다 f(E)를 다시 같은 방식으로 셉니다.",
        "working": "층이 1개인 탑은 x 자체뿐이므로 1개이다. 층이 2개 이상이면 a_1^E=x이고, E는 나머지 층 a_2^…^a_n의 값(E≥2)이다. 값이 E인 윗부분의 탑은 f(E)개이다.\n2는 완전거듭제곱이 아니므로 a_1^E=2^144이면 a_1=2^d, E=144/d이다. 즉 E는 144의 1보다 큰 약수 전체를 움직이고 f(2^144)=1+Σ_{E|144, E≥2} f(E)이다.\nE가 완전거듭제곱이 아니면 f(E)=1이다. E=c^k (c는 완전거듭제곱이 아님)이면 같은 논리로 f(E)=1+Σ_{e|k, e≥2} f(e)이다. 144의 약수는 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72, 144이다. f(4)=f(8)=f(9)=2, f(36)=2(6²), f(144)=2(12²), f(16)=1+f(2)+f(4)=4이고, 2, 3, 6, 12, 18, 24, 48, 72는 모두 1이다.\n합은 1이 8개로 8, 2가 5개로 10, f(16)=4이므로 8+10+4=22이다. 따라서 f(2^144)=1+22=23이다."
      },
      "en": {
        "prompt": "A finite integer tower is an expression a_1^a_2^…^a_n with n≥1 and every a_i an integer greater than 1. Exponentiation is evaluated from the top down; for example, 3^2^2 equals 3^4. Two towers are different if they have different numbers of layers n or differ in at least one position. Let f(x) be the number of different integer towers whose value is x. For example, f(64)=4, because the four towers 64, 2^6, 4^3, and 8^2 have value 64. Find f(2^144).",
        "hint": "Peel off the bottom base a_1 and ask what value E the whole upper part must have. Since 2 is not a perfect power, a_1 must be a power of 2, and E ranges over divisors of 144. For each divisor E, count f(E) by the same method.",
        "working": "A one-layer tower is just x itself, which gives 1. With two or more layers, a_1^E=x, where E (≥2) is the value of the upper part a_2^…^a_n, and there are f(E) towers with value E.\nSince 2 is not a perfect power, a_1^E=2^144 forces a_1=2^d and E=144/d. So E runs over all divisors of 144 that are at least 2, and f(2^144)=1+Σ_{E|144, E≥2} f(E).\nIf E is not a perfect power then f(E)=1. If E=c^k with c not a perfect power, the same argument gives f(E)=1+Σ_{e|k, e≥2} f(e). The divisors are 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72, 144. We have f(4)=f(8)=f(9)=2, f(36)=2 (6²), f(144)=2 (12²), f(16)=1+f(2)+f(4)=4, and f=1 for 2, 3, 6, 12, 18, 24, 48, 72.\nThe sum is 8 (eight ones) + 10 (five twos) + 4 (f(16)) = 22. Therefore f(2^144)=1+22=23."
      },
      "zh-Hans": {
        "prompt": "由大于 1 的整数 a_1, a_2, …, a_n（n≥1）组成的形如 a_1^a_2^…^a_n 的式子称为整数塔。幂运算从上往下计算，例如 3^2^2 等于 3^4。层数 n 不同，或相同位置上至少有一个数不同，就算不同的塔。设 f(x) 为值等于 x 的不同整数塔的个数。例如 f(64)=4，因为 64、2^6、4^3、8^2 这四个塔的值都是 64。求 f(2^144)。",
        "hint": "把塔最底层的底数 a_1 分离出来，考虑上面所有层的值 E 必须是多少。因为 2 不是完全幂，a_1 必须是 2 的幂，E 在 144 的约数中取值。对每个约数 E，再用同样的方法数出 f(E)。",
        "working": "只有一层的塔就是 x 本身，贡献 1 个。层数不少于 2 时有 a_1^E=x，其中 E（≥2）是上面各层 a_2^…^a_n 的值，值为 E 的上部塔共有 f(E) 个。\n因为 2 不是完全幂，a_1^E=2^144 迫使 a_1=2^d，E=144/d。所以 E 取遍 144 的所有大于等于 2 的约数，f(2^144)=1+Σ_{E|144, E≥2} f(E)。\n若 E 不是完全幂，则 f(E)=1；若 E=c^k（c 不是完全幂），同理 f(E)=1+Σ_{e|k, e≥2} f(e)。144 的约数为 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72, 144。其中 f(4)=f(8)=f(9)=2，f(36)=2（6²），f(144)=2（12²），f(16)=1+f(2)+f(4)=4，而 2, 3, 6, 12, 18, 24, 48, 72 对应的 f 值都是 1。\n求和：八个 1 得 8，五个 2 得 10，再加 f(16)=4，共 8+10+4=22。所以 f(2^144)=1+22=23。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2026 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
