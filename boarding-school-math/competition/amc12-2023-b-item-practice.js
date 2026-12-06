// GFIELD-authored, item-specific analogous practice linked to 2023 AMC 12B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "15",
    "tags": [
      "fraction",
      "mean"
    ],
    "version": {
      "ko": {
        "prompt": "네 개의 같은 컵에 주스를 똑같이 나누어 담으려 합니다. 주스가 모두 3 1/2컵일 때, 한 컵에 담기는 양을 기약분수로 나타내세요. 분자와 분모의 합을 구하세요.",
        "hint": "먼저 전체 양을 가분수로 바꾼 다음 4로 나누세요.",
        "working": "1단계: 3 1/2=7/2컵입니다.\n2단계: 한 컵의 양은 (7/2)÷4=7/8컵입니다.\n확인: 7/8은 기약분수이므로 분자와 분모의 합은 7+8=15입니다."
      },
      "en": {
        "prompt": "Juice is divided equally among four identical cups. If there are 3 1/2 cups of juice, write the amount in each cup as a reduced fraction and find the sum of its numerator and denominator.",
        "hint": "Convert the total to an improper fraction, then divide by 4.",
        "working": "Step 1: The total is 3 1/2=7/2 cups.\nStep 2: Each cup gets (7/2)÷4=7/8 cup.\nCheck: 7/8 is reduced, and 7+8=15."
      },
      "zh-Hans": {
        "prompt": "把3又1/2杯果汁平均倒入四个相同的杯子。将每杯的果汁量写成最简分数，求分子与分母之和。",
        "hint": "先把总量化为假分数，再除以4。",
        "working": "第1步：总量为3又1/2=7/2杯。\n第2步：每杯分得(7/2)÷4=7/8杯。\n检验：7/8已是最简分数，分子与分母之和为7+8=15。"
      }
    }
  },
  {
    "number": 2,
    "answer": "50",
    "tags": [
      "percentage",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "한 물건의 원래 가격에 20% 할인을 적용한 뒤 할인된 가격에 7.5%의 판매세를 더합니다. 세금까지 포함한 가격이 43달러를 넘지 않도록 살 수 있는 원래 가격의 최댓값은 얼마인가요?",
        "hint": "할인 후 가격에 세율을 곱한 전체 비율을 식으로 나타내세요.",
        "working": "1단계: 원래 가격을 x라 하면 할인 후 가격은0.8x입니다.\n2단계: 세금 포함 가격은1.075×0.8x=0.86x이므로0.86x≤43입니다.\n확인: x≤50이고, 50달러일 때 최종 가격은43달러이므로 최댓값은50입니다."
      },
      "en": {
        "prompt": "A 20% discount is applied to an item, then 7.5% sales tax is added to the discounted price. If the final price must not exceed $43, what is the greatest possible original price?",
        "hint": "Multiply the discount factor by the tax factor.",
        "working": "Step 1: Let the original price be x. After the discount it is 0.8x.\nStep 2: The final price is 1.075×0.8x=0.86x, so 0.86x≤43.\nCheck: x≤50, and $50 gives a final price of $43."
      },
      "zh-Hans": {
        "prompt": "一件商品先打八折，再对折后价格加收7.5%的销售税。含税总价不超过43美元时，原价最高是多少美元？",
        "hint": "把折扣后的价格乘以含税系数，列出总价。",
        "working": "第1步：设原价为x美元，打折后为0.8x。\n第2步：含税价为1.075×0.8x=0.86x，因此0.86x≤43。\n检验：x≤50，原价50美元时含税价恰为43美元。"
      }
    }
  },
  {
    "number": 3,
    "answer": "194",
    "tags": [
      "right-triangle",
      "circle-area",
      "area-ratio"
    ],
    "version": {
      "ko": {
        "prompt": "두 개의 직각삼각형이 각각 원에 내접하고, 각 삼각형의 빗변 길이는 5와 13입니다. 작은 원과 큰 원의 넓이의 비를 기약분수로 나타내세요. 분자와 분모의 합을 구하세요.",
        "hint": "직각삼각형의 빗변과 외접원의 지름 사이의 관계를 사용하세요.",
        "working": "1단계: 직각삼각형의 빗변은 외접원의 지름이므로 두 원의 지름은5와13입니다.\n2단계: 원의 넓이는 지름의 제곱에 비례하므로 넓이의 비는5²/13²=25/169입니다.\n확인: 기약분수의 분자와 분모의 합은25+169=194입니다."
      },
      "en": {
        "prompt": "Two right triangles are inscribed in circles, and their hypotenuse lengths are 5 and 13. Write the ratio of the smaller circle’s area to the larger circle’s area in lowest terms, then find the sum of numerator and denominator.",
        "hint": "Use the relationship between a right triangle’s hypotenuse and its circumcircle.",
        "working": "Step 1: The hypotenuse is the diameter of the circumcircle, so the diameters are 5 and 13.\nStep 2: Circle area scales with the square of the diameter, giving 25/169.\nCheck: The numerator and denominator sum to 25+169=194."
      },
      "zh-Hans": {
        "prompt": "两个直角三角形分别内接于圆，斜边长为5和13。将小圆面积与大圆面积之比写成最简分数，求分子与分母之和。",
        "hint": "利用直角三角形斜边与其外接圆的关系。",
        "working": "第1步：直角三角形的斜边是外接圆的直径，因此两圆直径为5和13。\n第2步：圆面积与直径的平方成正比，所以面积比为25/169。\n检验：分子与分母之和为25+169=194。"
      }
    }
  },
  {
    "number": 4,
    "answer": "54",
    "tags": [
      "unit-conversion",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "길이 12m, 너비 45mm인 직사각형 천의 넓이를 제곱데시미터로 구하세요.",
        "hint": "곱하기 전에 두 길이를 모두 센티미터로 바꾸세요.",
        "working": "1단계: 12m=120dm이고45mm=0.45dm입니다.\n2단계: 넓이는120×0.45=54dm²입니다.\n확인: 두 길이를 모두 dm로 바꿨으므로 넓이 단위는 dm²입니다."
      },
      "en": {
        "prompt": "A rectangular cloth is 12 m long and 45 mm wide. Find its area in square decimetres.",
        "hint": "Convert both dimensions to centimetres before multiplying.",
        "working": "Step 1: 12 m=120 dm and 45 mm=0.45 dm.\nStep 2: The area is 120×0.45=54 dm².\nCheck: Both dimensions are in decimetres, so the area is in square decimetres."
      },
      "zh-Hans": {
        "prompt": "一块长12米、宽45毫米的长方形布，面积是多少平方分米？",
        "hint": "先把两条边都换算成厘米，再求面积。",
        "working": "第1步：12米=120分米，45毫米=0.45分米。\n第2步：面积为120×0.45=54平方分米。\n检验：两条边都用分米表示，因此面积单位为平方分米。"
      }
    }
  },
  {
    "number": 5,
    "answer": "4",
    "tags": [
      "combinatorial-game",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "3×3 격자에서 변을 공유하는 두 칸을 덮는 도미노 하나를 숨겼습니다. 한 번 추측할 때마다 칸 하나를 고를 수 있습니다. 도미노가 반드시 포함하는 칸을 맞히려면 최소 몇 번 추측해야 하나요?",
        "hint": "네 개의 서로 겹치지 않는 도미노 배치를 이용해 하한을 세우고, 체커보드 색칠로 달성 가능성을 보이세요.",
        "working": "1단계: 위 두 행의 세 열에 세로 도미노를 하나씩 놓고, 마지막 행에는 가로 도미노를 하나 놓으면 서로 겹치지 않는 배치 4개가 됩니다. 세 번의 추측은 이 네 배치를 모두 맞힐 수 없으므로 적어도4번 필요합니다.\n2단계: 격자를 체커보드처럼 색칠하면 모든 도미노는 서로 다른 색의 칸 두 개를 덮습니다. 변의 가운데 칸 네 곳은 같은 색이므로 그 네 칸을 추측하면 반드시 하나를 맞힙니다.\n확인: 최소 횟수는4번입니다."
      },
      "en": {
        "prompt": "A domino covering two side-adjacent cells is hidden on a 3×3 grid. Each guess names one cell. What is the fewest guesses that guarantee naming a cell covered by the domino?",
        "hint": "Use four disjoint domino placements for a lower bound, then use a checkerboard colouring to attain it.",
        "working": "Step 1: Place three vertical dominoes in the top two rows, one in each column, and a fourth horizontal domino in the bottom row. These four placements are disjoint, so three guesses cannot hit them all. At least 4 are needed.\nStep 2: Checkerboard-colour the grid. Every domino covers one cell of each colour, and the four side-middle cells have the same colour. Guessing those four cells guarantees a hit.\nCheck: The minimum is 4 guesses."
      },
      "zh-Hans": {
        "prompt": "一个覆盖3×3方格中两个共边小格的骨牌被藏起来。每次猜测可指出一个小格。至少猜多少次，才能保证猜中骨牌覆盖的小格？",
        "hint": "用四个互不重叠的骨牌位置建立下界，再用棋盘染色构造达到该次数的方法。",
        "working": "第1步：在上两行的三列各放一个竖骨牌，再在最下一行放一个横骨牌，可得到四个互不重叠的位置。因此三次猜测不可能覆盖全部，至少需要4次。\n第2步：将方格染成棋盘色。每个骨牌都覆盖两种颜色各一格，四个边中格颜色相同。猜这四格必能命中。\n检验：最少需要4次。"
      }
    }
  },
  {
    "number": 6,
    "answer": "5",
    "tags": [
      "polynomial",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "P(x)=∏_{k=1}^{8}(x−k)^k라 하겠습니다. P(x)>0이 되는 실수 x의 구간은 몇 개인가요?",
        "hint": "중근의 차수가 짝수이면 부호가 바뀌지 않고, 홀수이면 부호가 바뀝니다.",
        "working": "1단계: x>8이면 모든 인수가 양수이므로 P(x)>0입니다. 큰 근부터 왼쪽으로 이동하며 홀수 k인 근에서만 부호가 바뀝니다.\n2단계: 양수인 구간은 (8,∞), (7,8), (4,5), (3,4), (−∞,1)입니다.\n확인: 양수인 구간은5개입니다."
      },
      "en": {
        "prompt": "Let P(x)=∏_{k=1}^{8}(x−k)^k. How many intervals of real numbers satisfy P(x)>0?",
        "hint": "Crossing a root of even multiplicity preserves the sign; an odd multiplicity changes it.",
        "working": "Step 1: For x>8 all factors are positive. Moving left, the sign changes only at roots with odd k.\nStep 2: The positive intervals are (8,∞), (7,8), (4,5), (3,4), and (−∞,1).\nCheck: There are 5 intervals."
      },
      "zh-Hans": {
        "prompt": "设P(x)=∏_{k=1}^{8}(x−k)^k。满足P(x)>0的实数区间有多少个？",
        "hint": "经过偶数重根时符号不变，经过奇数重根时符号改变。",
        "working": "第1步：当x>8时所有因子均为正。从右向左经过根时，只有k为奇数的根会改变符号。\n第2步：P(x)>0的区间为(8,∞)、(7,8)、(4,5)、(3,4)和(−∞,1)。\n检验：共有5个区间。"
      }
    }
  },
  {
    "number": 7,
    "answer": "901",
    "tags": [
      "logarithm",
      "inequality"
    ],
    "version": {
      "ko": {
        "prompt": "n은 양의 정수입니다. √[(log₁₀n)(2−log₁₀n)/(log₁₀n−3)]이 실수로 정의되도록 하는 n의 개수를 구하세요.",
        "hint": "t=log₁₀n으로 두고 분자와 분모의 부호를 나누어 보세요.",
        "working": "1단계: t=log₁₀n≥0이고 t≠3입니다. 근호 안의 값이 0 이상이어야 합니다.\n2단계: 부호를 비교하면 t=0 또는2≤t<3입니다. 따라서 n=1 또는100≤n<1000입니다.\n확인: 해당 정수는1개와900개로 모두901개입니다."
      },
      "en": {
        "prompt": "For positive integers n, how many values make √[(log₁₀n)(2−log₁₀n)/(log₁₀n−3)] real and defined?",
        "hint": "Set t=log₁₀n and make a sign chart for the numerator and denominator.",
        "working": "Step 1: Let t=log₁₀n. Then t≥0, t≠3, and the radicand must be nonnegative.\nStep 2: A sign chart gives t=0 or 2≤t<3. Thus n=1 or 100≤n<1000.\nCheck: There are 1+900=901 integers."
      },
      "zh-Hans": {
        "prompt": "n为正整数。使√[(log₁₀n)(2−log₁₀n)/(log₁₀n−3)]有定义且为实数的n有多少个？",
        "hint": "令t=log₁₀n，分别判断分子与分母的符号。",
        "working": "第1步：令t=log₁₀n，则t≥0且t≠3，根号内须非负。\n第2步：作符号分析得t=0或2≤t<3，因此n=1或100≤n<1000。\n检验：共有1+900=901个整数。"
      }
    }
  },
  {
    "number": 8,
    "answer": "55",
    "tags": [
      "combinations",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "집합 {1,2,…,10}의 공집합이 아닌 부분집합 S가 |S|=min(S)를 만족합니다. 이러한 S는 몇 개인가요?",
        "hint": "S의 가장 작은 원소를 k로 고정하고, 나머지 원소를 k보다 큰 수에서 고르세요.",
        "working": "1단계: min(S)=k이면 S에는 k와 k−1개의 더 큰 원소가 들어갑니다. 선택 수는 C(10−k,k−1)입니다.\n2단계: k−1≤10−k이므로 k=1,2,3,4,5만 가능합니다. 각 경우의 수는1,8,21,20,5입니다.\n확인: 1+8+21+20+5=55입니다."
      },
      "en": {
        "prompt": "A nonempty subset S of {1,2,…,10} satisfies |S|=min(S). How many such subsets are there?",
        "hint": "Fix the minimum element k, then choose the other elements from those larger than k.",
        "working": "Step 1: If min(S)=k, then S contains k and k−1 larger elements, giving C(10−k,k−1) choices.\nStep 2: The inequality k−1≤10−k restricts k to 1 through 5. The counts are 1, 8, 21, 20, 5.\nCheck: Their sum is 55."
      },
      "zh-Hans": {
        "prompt": "集合{1,2,…,10}的非空子集S满足|S|=min(S)。这样的子集有多少个？",
        "hint": "先固定最小元素k，再从比k大的元素中选出其余元素。",
        "working": "第1步：若min(S)=k，则S含有k以及k−1个更大的元素，选择数为C(10−k,k−1)。\n第2步：由k−1≤10−k得k只能为1至5，各种情况为1、8、21、20、5种。\n检验：总数为1+8+21+20+5=55。"
      }
    }
  },
  {
    "number": 9,
    "answer": "8",
    "tags": [
      "absolute-value",
      "area",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 |x−2|+|y−2|≤2를 만족하는 점들의 영역의 넓이를 구하세요.",
        "hint": "경계의 네 꼭짓점을 구해 두 대각선 길이를 확인하세요.",
        "working": "1단계: 경계는 중심(2,2), 꼭짓점(0,2),(2,0),(4,2),(2,4)인 마름모입니다.\n2단계: 두 대각선 길이는 각각4이므로 넓이는4×4÷2=8입니다.\n확인: 구하는 영역의 넓이는8입니다."
      },
      "en": {
        "prompt": "Find the area of the region of points (x,y) satisfying |x−2|+|y−2|≤2.",
        "hint": "Find the four vertices and the lengths of the diagonals.",
        "working": "Step 1: The boundary is a diamond centred at (2,2), with vertices (0,2), (2,0), (4,2), and (2,4).\nStep 2: Both diagonals have length 4, so the area is 4×4÷2=8.\nCheck: The area is 8."
      },
      "zh-Hans": {
        "prompt": "求坐标平面上满足|x−2|+|y−2|≤2的点所构成区域的面积。",
        "hint": "先求边界的四个顶点，再求两条对角线的长度。",
        "working": "第1步：边界是以(2,2)为中心的菱形，顶点为(0,2)、(2,0)、(4,2)、(2,4)。\n第2步：两条对角线都长4，面积为4×4÷2=8。\n检验：所求面积为8。"
      }
    }
  },
  {
    "number": 10,
    "answer": "8",
    "tags": [
      "circle",
      "radical-axis",
      "slope"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 각각 3과 8인 두 원이 원점에서 서로 접하고, 중심은 각각 양의 x축과 양의 y축 위에 있습니다. 두 원의 공통현이 놓인 직선의 기울기를 기약분수로 나타낼 때 분모를 구하세요.",
        "hint": "두 원의 방정식을 전개한 뒤 빼면 공통현의 직선 방정식을 얻습니다.",
        "working": "1단계: 두 원의 방정식은 x²+y²=6x, x²+y²=16y입니다.\n2단계: 공통점에서는6x=16y이므로 y=(3/8)x입니다.\n확인: 기울기는3/8이고 분모는8입니다."
      },
      "en": {
        "prompt": "Two circles of radii 3 and 8 are tangent at the origin, with centres on the positive x- and y-axes, respectively. The common chord lies on a line through their two intersection points. Find the denominator of its reduced slope.",
        "hint": "Expand both circle equations and subtract them to obtain the common-chord line.",
        "working": "Step 1: The circle equations are x²+y²=6x and x²+y²=16y.\nStep 2: At either intersection, 6x=16y, so y=(3/8)x.\nCheck: The slope is 3/8, whose denominator is 8."
      },
      "zh-Hans": {
        "prompt": "两个半径分别为3和8的圆在原点相切，圆心分别位于x轴正向和y轴正向。求两圆公共弦所在直线斜率的最简分数分母。",
        "hint": "展开两个圆的方程并作差，求出公共弦所在直线。",
        "working": "第1步：两圆方程分别为x²+y²=6x和x²+y²=16y。\n第2步：在交点处6x=16y，因此公共弦直线为y=(3/8)x。\n检验：斜率为3/8，分母是8。"
      }
    }
  },
  {
    "number": 11,
    "answer": "3",
    "tags": [
      "trapezoid",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "두 밑변의 길이 비가 1:2이고 두 옆변의 길이가 각각1인 이등변사다리꼴의 넓이를 A라 하겠습니다. 가능한 A의 최댓값의 두 배를 구하세요.",
        "hint": "짧은 밑변의 절반을 x라 두면 긴 밑변은4x이고 높이는 √(1−x²)입니다.",
        "working": "1단계: 밑변은2x,4x이고 높이를 h라 하면 사다리꼴의 넓이는 A=3xh입니다. 옆변의 길이1에서 x²+h²=1입니다.\n2단계: 2xh≤x²+h²=1이므로 A≤3/2입니다. x=h=1/√2일 때 등호가 성립합니다.\n확인: 최대 넓이의 두 배는3입니다."
      },
      "en": {
        "prompt": "An isosceles trapezoid has bases in the ratio 1:2 and legs of length 1. If its area is A, find twice the greatest possible value of A.",
        "hint": "Let x be half the shorter base. Then the longer base is 4x and the height is √(1−x²).",
        "working": "Step 1: The bases are 2x and 4x, so A=3xh. A leg of length 1 gives x²+h²=1.\nStep 2: Since 2xh≤x²+h²=1, A≤3/2. Equality occurs at x=h=1/√2.\nCheck: Twice the maximum area is 3."
      },
      "zh-Hans": {
        "prompt": "等腰梯形的两底边长之比为1:2，腰长均为1。设面积为A，求A最大值的两倍。",
        "hint": "设短底边的一半为x，则长底边为4x，高为√(1−x²)。",
        "working": "第1步：两底为2x和4x，面积A=3xh。腰长为1给出x²+h²=1。\n第2步：由2xh≤x²+h²=1得A≤3/2，且x=h=1/√2时取等号。\n检验：最大面积的两倍为3。"
      }
    }
  },
  {
    "number": 12,
    "answer": "5",
    "tags": [
      "custom-operation",
      "complex-number",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "복소수 z=a+bi와 w=c+di에 대해 z⊙w=ac+bdi로 정의합니다. z²+20=z⊙z를 만족하는 복소수 z의 절댓값을 구하세요.",
        "hint": "z=a+bi로 놓고 등식의 실수부와 허수부를 각각 비교하세요.",
        "working": "1단계: z⊙z=a²+b²i이고 z²+20=(a²−b²+20)+2abi입니다. 실수부 비교로 b²=20을 얻습니다.\n2단계: 허수부 비교에서2ab=b²입니다. b≠0이므로 b=2a이고 a²=5입니다.\n확인: |z|²=a²+b²=5+20=25이므로 |z|=5입니다."
      },
      "en": {
        "prompt": "For complex numbers z=a+bi and w=c+di, define z⊙w=ac+bdi. Find |z| if z²+20=z⊙z.",
        "hint": "Write z=a+bi and compare real and imaginary parts separately.",
        "working": "Step 1: z⊙z=a²+b²i, while z²+20=(a²−b²+20)+2abi. Equating real parts gives b²=20.\nStep 2: Equating imaginary parts gives 2ab=b². Since b≠0, b=2a and a²=5.\nCheck: |z|²=a²+b²=5+20=25, so |z|=5."
      },
      "zh-Hans": {
        "prompt": "对复数z=a+bi、w=c+di定义z⊙w=ac+bdi。若z²+20=z⊙z，求|z|。",
        "hint": "设z=a+bi，分别比较等式两边的实部与虚部。",
        "working": "第1步：z⊙z=a²+b²i，而z²+20=(a²−b²+20)+2abi。比较实部得b²=20。\n第2步：比较虚部得2ab=b²。因b≠0，b=2a且a²=5。\n检验：|z|²=a²+b²=5+20=25，所以|z|=5。"
      }
    }
  },
  {
    "number": 13,
    "answer": "21",
    "tags": [
      "rectangular-prism",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "직육면체의 세 모서리 길이를 a,b,c라 합니다. 모서리 12개의 길이 합은28이고 겉넓이는28입니다. 공간 대각선 길이의 제곱을 구하세요.",
        "hint": "4(a+b+c)는 모서리 길이의 총합이고, 겉넓이는2(ab+bc+ca)입니다.",
        "working": "1단계: 4(a+b+c)=28이므로 a+b+c=7입니다. 2(ab+bc+ca)=28이므로 ab+bc+ca=14입니다.\n2단계: 대각선 제곱은 a²+b²+c²=(a+b+c)²−2(ab+bc+ca)입니다.\n확인: 49−28=21입니다."
      },
      "en": {
        "prompt": "A rectangular prism has edge lengths a,b,c. The sum of all 12 edge lengths is 28 and its surface area is 28. Find the square of its space-diagonal length.",
        "hint": "The total edge length is 4(a+b+c), and the surface area is 2(ab+bc+ca).",
        "working": "Step 1: 4(a+b+c)=28 gives a+b+c=7. Also ab+bc+ca=14.\nStep 2: The squared diagonal is a²+b²+c²=(a+b+c)²−2(ab+bc+ca).\nCheck: 49−28=21."
      },
      "zh-Hans": {
        "prompt": "长方体的三条棱长为a、b、c。12条棱长之和为28，表面积为28。求体对角线长度的平方。",
        "hint": "棱长总和为4(a+b+c)，表面积为2(ab+bc+ca)。",
        "working": "第1步：4(a+b+c)=28，所以a+b+c=7；又有ab+bc+ca=14。\n第2步：体对角线的平方为a²+b²+c²=(a+b+c)²−2(ab+bc+ca)。\n检验：49−28=21。"
      }
    }
  },
  {
    "number": 14,
    "answer": "14",
    "tags": [
      "vietas-formulas",
      "factor",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "x³+ax²+bx−12=0의 세 근이 모두 정수입니다. 가능한 순서쌍 (a,b)는 몇 개인가요?",
        "hint": "근의 곱은−12입니다. 세 정수의 절댓값을 곱이12인 세 인수로 나누고 부호를 세세요.",
        "working": "1단계: 세 근의 곱은−12입니다. 근의 절댓값 조합은 (1,1,12),(1,2,6),(1,3,4),(2,2,3)입니다.\n2단계: 서로 다른 세 인수 조합은 각각 음수 곱을 만드는 부호 배치가4개입니다. (1,1,12)와(2,2,3)은 중복 인수가 있어 서로 다른 근의 집합이 각각3개입니다.\n확인: 4+4+3+3=14개의 근 집합이며, 각 집합은 하나의 (a,b)를 정하므로 답은14입니다."
      },
      "en": {
        "prompt": "The three roots of x³+ax²+bx−12=0 are all integers. How many ordered pairs (a,b) are possible?",
        "hint": "The roots multiply to −12. Partition 12 into three absolute factors, then count sign choices.",
        "working": "Step 1: The roots multiply to −12. Their absolute-value multisets are (1,1,12), (1,2,6), (1,3,4), and (2,2,3).\nStep 2: Each all-distinct multiset has 4 sign patterns with negative product. Each repeated-factor multiset has 3 distinct signed multisets.\nCheck: 4+4+3+3=14 root sets, each determining one pair (a,b)."
      },
      "zh-Hans": {
        "prompt": "方程x³+ax²+bx−12=0的三个根都是整数。可能的有序数对(a,b)有多少个？",
        "hint": "三根之积为−12。先把12拆成三个正因数，再统计符号组合。",
        "working": "第1步：三根之积为−12。绝对值组合为(1,1,12)、(1,2,6)、(1,3,4)、(2,2,3)。\n第2步：两个三数互异的组合各有4种负乘积符号；两个含重复数的组合各有3种不同符号多重集。\n检验：共有4+4+3+3=14组根，每组根唯一确定(a,b)。"
      }
    }
  },
  {
    "number": 15,
    "answer": "2",
    "tags": [
      "greatest-common-divisor",
      "modular-arithmetic",
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 a,b에 대해 c=9a+8b라 합니다. 다음 세 명제 중 참인 것은 몇 개인가요? I. gcd(c,72)=1 iff gcd(a,8)=gcd(b,9)=1. II. gcd(a,8)=1이면 gcd(c,72)=1이다. III. gcd(c,72)=1이면 gcd(a,8)=gcd(b,9)=1이다.",
        "hint": "c를 8과 9로 각각 나눈 나머지를 비교하세요.",
        "working": "1단계: c=9a+8b이므로 c≡a (mod 8), c≡−b (mod 9)입니다. 따라서 gcd(c,72)=1 iff a는8과 서로소이고 b는9와 서로소입니다. I와 III는 참입니다.\n2단계: II는 a=1,b=3이면 c=33이고 gcd(33,72)=3이므로 거짓입니다.\n확인: 참인 명제는2개입니다."
      },
      "en": {
        "prompt": "For positive integers a,b, let c=9a+8b. How many of these statements are true? I. gcd(c,72)=1 iff gcd(a,8)=gcd(b,9)=1. II. gcd(a,8)=1 implies gcd(c,72)=1. III. gcd(c,72)=1 implies gcd(a,8)=gcd(b,9)=1.",
        "hint": "Compare c modulo 8 and modulo 9.",
        "working": "Step 1: Since c=9a+8b, c≡a (mod 8) and c≡−b (mod 9). Thus gcd(c,72)=1 exactly when a is coprime to 8 and b is coprime to 9. I and III are true.\nStep 2: For II, a=1,b=3 gives c=33 and gcd(33,72)=3, so II is false.\nCheck: 2 statements are true."
      },
      "zh-Hans": {
        "prompt": "正整数a、b满足c=9a+8b。下列三个命题有几个正确？I. gcd(c,72)=1当且仅当gcd(a,8)=gcd(b,9)=1。II. gcd(a,8)=1能推出gcd(c,72)=1。III. gcd(c,72)=1能推出gcd(a,8)=gcd(b,9)=1。",
        "hint": "分别考察c模8与模9的余数。",
        "working": "第1步：c=9a+8b，因此c≡a (mod 8)，且c≡−b (mod 9)。所以gcd(c,72)=1当且仅当a与8互质且b与9互质。I、III正确。\n第2步：取a=1、b=3，则c=33且gcd(33,72)=3，所以II错误。\n检验：正确命题有2个。"
      }
    }
  },
  {
    "number": 16,
    "answer": "29",
    "tags": [
      "chicken-mcnugget-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "6,10,15원짜리 동전만 사용해 만들 수 없는 가장 큰 양의 정수 금액을 구하세요.",
        "hint": "29는 만들 수 없음을 보이고, 30부터 35까지 연속한 여섯 금액을 모두 만들 수 있는지 확인하세요.",
        "working": "1단계: 29를 만들려면 15원 동전을 홀수 개 써야 하므로 하나만 쓸 수 있습니다. 나머지14는 6과10으로 만들 수 없습니다.\n2단계: 30=5×6, 31=15+10+6, 32=2×10+2×6, 33=15+3×6, 34=10+4×6, 35=15+2×10입니다.\n확인: 30부터35까지 모두 만들 수 있고, 그 뒤의 금액은 6을 더해 만들 수 있으므로 최댓값은29입니다."
      },
      "en": {
        "prompt": "Using only coins worth 6, 10, and 15 units, find the greatest positive integer amount that cannot be made.",
        "hint": "Show that 29 is impossible, then check six consecutive attainable amounts from 30 to 35.",
        "working": "Step 1: To make 29, an odd number of 15-coins is needed, so exactly one could be used; the remaining 14 cannot be made from 6s and 10s.\nStep 2: The amounts 30–35 are attainable: 5·6, 15+10+6, 2·10+2·6, 15+3·6, 10+4·6, 15+2·10.\nCheck: These six consecutive amounts cover every remainder mod 6, so all larger amounts are attainable. The maximum impossible amount is 29."
      },
      "zh-Hans": {
        "prompt": "只使用面值6、10和15的硬币，无法凑出的最大正整数金额是多少？",
        "hint": "先证明29无法凑出，再验证30至35这连续六个金额都能凑出。",
        "working": "第1步：凑29需要奇数枚15元硬币，只能用一枚；剩下14无法由6元和10元硬币组成。\n第2步：30至35均可凑出：5×6、15+10+6、2×10+2×6、15+3×6、10+4×6、15+2×10。\n检验：连续六个金额覆盖模6的所有余数，之后都可再加6凑出。因此最大无法凑出的金额为29。"
      }
    }
  },
  {
    "number": 17,
    "answer": "15",
    "tags": [
      "arithmetic-sequence",
      "law-of-cosines",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "세 변의 길이가 3,5,7인 삼각형에서 가장 큰 변 7의 맞은편 각은120°입니다. 삼각형의 넓이를 A라 할 때 4A/√3을 구하세요.",
        "hint": "120°각을 이루는 두 변은3과5입니다.",
        "working": "1단계: 두 변이 이루는 각이120°이므로 A=(1/2)·3·5·sin120°입니다.\n2단계: sin120°=√3/2이므로 A=15√3/4입니다.\n확인: 4A/√3=15입니다."
      },
      "en": {
        "prompt": "A triangle has side lengths 3, 5, and 7, with the 120° angle opposite the longest side. If its area is A, find 4A/√3.",
        "hint": "The sides enclosing the 120° angle are 3 and 5.",
        "working": "Step 1: The sides enclosing 120° are 3 and 5, so A=(1/2)·3·5·sin120°.\nStep 2: Since sin120°=√3/2, A=15√3/4.\nCheck: 4A/√3=15."
      },
      "zh-Hans": {
        "prompt": "一个三角形的三边长为3、5、7，其中120°角对着最长边。设面积为A，求4A/√3。",
        "hint": "夹着120°角的两边长为3和5。",
        "working": "第1步：夹角为120°的两边长为3和5，故A=(1/2)·3·5·sin120°。\n第2步：sin120°=√3/2，所以A=15√3/4。\n检验：4A/√3=15。"
      }
    }
  },
  {
    "number": 18,
    "answer": "19",
    "tags": [
      "weighted-mean",
      "inequality",
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "두 학생의 첫 학기 평균은 각각 z와 z+2이고, 둘째 학기 평균은 각각 z+10과 z+12입니다. 각 학생이 둘째 학기에 치른 퀴즈 수의 비율은 서로 다를 수 있습니다. 두 학생의 연간 평균 차이로 가능한 정수 값은 몇 개인가요?",
        "hint": "둘째 학기 퀴즈 비율을 각각 u,v라 두고 연간 평균의 차를 정리하세요.",
        "working": "1단계: 두 번째 학생의 연간 평균에서 첫 번째 학생의 평균을 빼면 차이는2+10(u−v)입니다. 0<u,v<1이므로 −8<차이<12입니다.\n2단계: 가능한 정수는 −7부터11까지입니다. 이 범위의 각 값은 유리수 u,v를 적절히 선택해 만들 수 있습니다.\n확인: 정수 개수는11−(−7)+1=19개입니다."
      },
      "en": {
        "prompt": "Two students’ first-semester averages are z and z+2; their second-semester averages are z+10 and z+12. Each student may take a different fraction of their quizzes in the second semester. How many integer values are possible for the difference between their annual averages?",
        "hint": "Let u and v be the respective fractions of quizzes taken in semester two, and subtract the annual averages.",
        "working": "Step 1: Subtracting the annual averages gives 2+10(u−v). Since 0<u,v<1, the difference lies strictly between −8 and 12.\nStep 2: The possible integers are −7 through 11. Each can be attained with suitable rational quiz fractions u and v.\nCheck: There are 11−(−7)+1=19 integers."
      },
      "zh-Hans": {
        "prompt": "两名学生第一学期的平均分分别为z和z+2，第二学期分别为z+10和z+12。两人第二学期测验数占全年测验数的比例可以不同。两人的全年平均分之差可能取多少个整数值？",
        "hint": "设u、v分别为两人第二学期测验所占比例，写出全年平均分之差。",
        "working": "第1步：两人的全年平均分之差为2+10(u−v)。由于0<u,v<1，差值严格介于−8与12之间。\n第2步：可能的整数为−7至11，且每个值都可由适当的有理数比例u、v实现。\n检验：共有11−(−7)+1=19个整数。"
      }
    }
  },
  {
    "number": 19,
    "answer": "182",
    "tags": [
      "roots-of-unity",
      "parity",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공 7개를 각각 독립적으로 세 상자 중 하나에 같은 확률로 넣습니다. 세 상자 모두 홀수 개의 공을 가질 확률을 기약분수로 나타낼 때 분자를 구하세요.",
        "hint": "각 상자의 홀짝 조건을 지시함수 (1−(−1)^m)/2로 나타내고 전개하세요.",
        "working": "1단계: 배치 수는3⁷입니다. 홀수 개 조건의 지시함수를 세 상자에 곱해 합하면 홀수 배치 수는 [3⁷−3·1⁷+3·(−1)⁷−(−3)⁷]/8=546입니다. 여기서 각 항은 세 상자에 ±1의 부호를 주는 2차 단위근 필터입니다.\n2단계: 확률은546/3⁷=546/2187=182/729입니다.\n확인: 기약분수의 분자는182입니다."
      },
      "en": {
        "prompt": "Seven balls are placed independently and uniformly into three boxes. Find the numerator of the reduced probability that every box contains an odd number of balls.",
        "hint": "Represent oddness by (1−(−1)^m)/2 for each box, then expand the product.",
        "working": "Step 1: There are 3⁷ total assignments. Applying the parity indicator to all three boxes gives [3⁷−3·1⁷+3·(−1)⁷−(−3)⁷]/8=546 assignments with all counts odd. This is the ±1 (second-root-of-unity) filter.\nStep 2: The probability is 546/3⁷=546/2187=182/729.\nCheck: The reduced numerator is 182."
      },
      "zh-Hans": {
        "prompt": "将7个球分别独立且等概率地放入三个盒子。求三个盒子都装有奇数个球的概率最简分数的分子。",
        "hint": "用(1−(−1)^m)/2表示每个盒子球数为奇数的指示量，再展开乘积。",
        "working": "第1步：总放法为3⁷。对三个盒子使用奇数指示量并展开，符合条件的放法数为[3⁷−3·1⁷+3·(−1)⁷−(−3)⁷]/8=546。这是使用±1（二次单位根）的奇偶筛法。\n第2步：概率为546/3⁷=546/2187=182/729。\n检验：最简分数的分子为182。"
      }
    }
  },
  {
    "number": 20,
    "answer": "4",
    "tags": [
      "geometric-probability",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 A이고 반지름이 2인 원 위에 점 O가 있습니다. 같은 원주에서 점 B를 균등하게 고릅니다. 현 OB의 길이가 2보다 작을 확률을 구하고, 기약분수의 분자와 분모를 더하세요.",
        "hint": "把弦长写成4sin(θ/2)，其中θ是圆心角∠OAB。",
        "working": "1단계: OA=AB=2입니다. θ=∠OAB라 하면 현 OB의 길이는4sin(θ/2)입니다.\n2단계: 현이2보다 짧으려면 θ<60°이거나 360°−θ<60°여야 합니다. 허용되는 각의 총길이는120°입니다.\n확인: 확률은120/360=1/3이므로 분자와 분모의 합은4입니다."
      },
      "en": {
        "prompt": "Let O lie on a circle of radius 2 centred at A. Choose B uniformly at random on that circle. Find the probability that chord OB has length less than 2, and add the numerator and denominator of the reduced fraction.",
        "hint": "Write the chord length as 4sin(θ/2), where θ=∠OAB.",
        "working": "Step 1: OA=AB=2. If θ=∠OAB, the chord OB has length 4sin(θ/2).\nStep 2: The chord is shorter than 2 when θ<60° or 360°−θ<60°, a total angular measure of 120°.\nCheck: The probability is 120/360=1/3, so the numerator-plus-denominator sum is 4."
      },
      "zh-Hans": {
        "prompt": "圆半径为2，圆心为A，点O在圆周上。再在圆周上均匀随机选点B。求弦OB长小于2的概率，并求最简分数分子与分母之和。",
        "hint": "令圆心角θ=∠OAB，用弦长公式4sin(θ/2)。",
        "working": "第1步：OA=AB=2。设θ=∠OAB，则弦OB长为4sin(θ/2)。\n第2步：弦长小于2要求θ<60°或360°−θ<60°，符合的圆心角总长为120°。\n检验：概率为120/360=1/3，分子与分母之和为4。"
      }
    }
  },
  {
    "number": 21,
    "answer": "6",
    "tags": [
      "cone",
      "net-3d-geometry",
      "tangent-line"
    ],
    "version": {
      "ko": {
        "prompt": "원뿔의 옆면을 펼친 부채꼴에서 꼭짓점은 중심 O이고 부채꼴의 반지름은12입니다. 점 P는 O에서 거리12인 위치에 있습니다. 반지름6인 원형 경계의 한 점 Q는 P의 반지름 방향과 중심각이90° 차이 납니다. P에서 원형 경계를 넘지 않고 Q까지 가는 최단 경로는 경계에 접한 뒤 원호를 따라갑니다. 최단 거리에서 √3의 계수를 구하세요.",
        "hint": "점 P에서 반지름6인 원에 그은 접선 길이와 접점에서 Q까지의 원호를 따로 구하세요.",
        "working": "1단계: 접점 T에서 OT⊥PT이므로 PT=√(12²−6²)=6√3입니다. 접선 반지름 OT와 OP가 이루는 각은 arccos(6/12)=60°입니다.\n2단계: Q까지의 남은 중심각은90°−60°=30°=π/6이므로 원호 길이는6·π/6=π입니다.\n확인: 전체 길이는6√3+π이므로 √3의 계수는6입니다."
      },
      "en": {
        "prompt": "An unrolled cone side is a sector centred at O. Point P is 12 units from O. A circular boundary of radius 6 has endpoint Q at a polar angle 90° from OP. The shortest route from P to Q that does not cross the circular boundary is tangent to it, then follows the arc. Find the coefficient of √3 in the route length.",
        "hint": "Find the tangent length from P to the radius-6 circle, then the arc from the tangency point to Q.",
        "working": "Step 1: At the tangency point T, OT⊥PT, so PT=√(12²−6²)=6√3. The angle between OT and OP is arccos(6/12)=60°.\nStep 2: The remaining angle to Q is 90°−60°=30°=π/6, so the arc length is 6·π/6=π.\nCheck: The route length is 6√3+π; the coefficient of √3 is 6."
      },
      "zh-Hans": {
        "prompt": "圆锥侧面展开为以O为中心的扇形。点P距O为12。半径为6的圆形边界上有一点Q，其极角与OP相差90°。从P到Q且不穿过圆形边界的最短路径先沿切线再沿圆弧。求路径长度中√3的系数。",
        "hint": "分别求P到半径6圆的切线长，以及切点到Q的圆弧长。",
        "working": "第1步：切点T处OT⊥PT，因此PT=√(12²−6²)=6√3。OT与OP夹角为arccos(6/12)=60°。\n第2步：到Q还差90°−60°=30°=π/6，圆弧长为6·π/6=π。\n检验：总长为6√3+π，√3的系数是6。"
      }
    }
  },
  {
    "number": 22,
    "answer": "1",
    "tags": [
      "functional-equation",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "함수 f:R→R가 모든 실수 x,y에 대해 f(x+y)+f(x−y)=2f(x)f(y)를 만족합니다. m을 가능한 f(1)의 최솟값이라 할 때 m+2를 구하세요.",
        "hint": "y=0과 x=y=1/2를 차례로 대입해 하한을 찾고, 코사인 함수로 등호 가능성을 보이세요.",
        "working": "1단계: y=0을 대입하면 f(x)=0인 함수이거나 f(0)=1입니다. 0이 아닌 해에서는 x=y=1/2를 대입해 f(1)+1=2f(1/2)²≥0이므로 f(1)≥−1입니다.\n2단계: f(x)=cos(πx)는 덧셈공식에 의해 조건을 만족하고 f(1)=−1입니다. 따라서 m=−1입니다.\n확인: m+2=1입니다."
      },
      "en": {
        "prompt": "A function f:R→R satisfies f(x+y)+f(x−y)=2f(x)f(y) for all real x,y. Let m be the least possible value of f(1). Find m+2.",
        "hint": "Substitute y=0 and then x=y=1/2; use a cosine function to attain the bound.",
        "working": "Step 1: Setting y=0 shows either f is identically zero or f(0)=1. For a nonzero solution, set x=y=1/2 to get f(1)+1=2f(1/2)²≥0, so f(1)≥−1.\nStep 2: f(x)=cos(πx) satisfies the identity and has f(1)=−1, so m=−1.\nCheck: m+2=1."
      },
      "zh-Hans": {
        "prompt": "函数f:R→R满足对所有实数x、y，f(x+y)+f(x−y)=2f(x)f(y)。设m为f(1)可能的最小值，求m+2。",
        "hint": "先代入y=0，再令x=y=1/2求下界，并用余弦函数证明可取到。",
        "working": "第1步：令y=0可知f恒为0，或f(0)=1。对非零解令x=y=1/2，得f(1)+1=2f(1/2)²≥0，因此f(1)≥−1。\n第2步：f(x)=cos(πx)满足该恒等式且f(1)=−1，所以m=−1。\n检验：m+2=1。"
      }
    }
  },
  {
    "number": 23,
    "answer": "405",
    "tags": [
      "prime-factorization",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 6면체 주사위를 8개 던져 나온 눈을 모두 곱합니다. 가능한 서로 다른 곱의 개수를 구하세요.",
        "hint": "각 곱은 소인수2,3,5의 지수로 유일하게 결정됩니다. 5가 나오지 않은 주사위 수부터 고정하세요.",
        "working": "1단계: 5가 나오지 않은 주사위가 m개라면, 그중 3의 지수가 b일 수 있습니다(0≤b≤m). 나머지 주사위는1,2,4 중 하나이므로 2의 지수는0부터2(m−b)까지 연속한 값을 만듭니다.\n2단계: 3의 지수가 b이면 3 또는6에서 나온 2의 지수는0부터 b까지입니다. 따라서 고정된 m에서 서로 다른 곱의 수는 Σ_{b=0}^m(2m−b+1)=(m+1)(3m+2)/2입니다.\n3단계: m=0부터8까지 합하면 (9²·10)/2=405입니다.\n확인: 지수 조합마다 소인수분해가 달라 서로 다른 곱입니다."
      },
      "en": {
        "prompt": "Eight fair six-sided dice are rolled and all face values are multiplied. How many distinct products are possible?",
        "hint": "A product is determined by the exponents of 2, 3, and 5. First fix how many dice do not show 5.",
        "working": "Step 1: Fix m dice that do not show 5. If b of them contribute a factor of 3, their 2-exponent ranges from 0 to b; the remaining m−b dice (1,2,4) contribute every exponent from 0 to 2(m−b).\nStep 2: For fixed m, the number of products is Σ_{b=0}^m(2m−b+1)=(m+1)(3m+2)/2.\nStep 3: Summing for m=0,…,8 telescopes to (9²·10)/2=405.\nCheck: Different exponent triples give distinct prime factorizations."
      },
      "zh-Hans": {
        "prompt": "掷8个公平六面骰，并将所有点数相乘。可能出现多少种不同的乘积？",
        "hint": "乘积由质因数2、3、5的指数唯一确定。先固定没有掷出5的骰子个数。",
        "working": "第1步：固定未掷出5的m个骰子。若其中b个提供因子3，它们的2指数从0到b；其余m−b个骰子（1、2、4）提供从0到2(m−b)的所有指数。\n第2步：固定m时，乘积数为Σ_{b=0}^m(2m−b+1)=(m+1)(3m+2)/2。\n第3步：对m=0至8求和，结果为(9²·10)/2=405。\n检验：不同的指数三元组对应不同的唯一质因数分解。"
      }
    }
  },
  {
    "number": 24,
    "answer": "6",
    "tags": [
      "least-common-multiple",
      "greatest-common-divisor",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "네 양의 정수의 여섯 쌍별 최소공배수는36,60,90,180,180,180입니다. 네 수의 곱은1,166,400입니다. 네 수의 최대공약수를 구하세요.",
        "hint": "각 소수의 지수를 오름차순 x₁≤x₂≤x₃≤x₄로 두면 여섯 최소공배수에는 x₂가 한 번, x₃가 두 번, x₄가 세 번 나옵니다.",
        "working": "1단계: 각 최소공배수를 소인수분해하면 2의 지수는1,2,2,2,2,2이고 네 원래 수의 곱에서 지수 합은6입니다. 따라서 네 수에서 지수의 최솟값은6−(1+2+2)=1입니다. 3도 같은 계산으로 최솟값1입니다.\n2단계: 5의 최소공배수 지수는0,1,1,1,1,1이고 원래 곱의 지수 합은2이므로 최솟값은2−(0+1+1)=0입니다. 다른 소수는 나타나지 않습니다.\n확인: 최대공약수는2¹·3¹=6입니다."
      },
      "en": {
        "prompt": "Four positive integers have pairwise least common multiples 36, 60, 90, 180, 180, and 180, and their product is 1,166,400. Find their greatest common divisor.",
        "hint": "For each prime, sort the four exponents x₁≤x₂≤x₃≤x₄. The six pairwise maxima contain x₂ once, x₃ twice, and x₄ three times.",
        "working": "Step 1: The six LCM exponents for 2 are 1,2,2,2,2,2; the product of the four integers has total 2-exponent 6. Thus the least original exponent is 6−(1+2+2)=1. The same calculation gives minimum 3-exponent 1.\nStep 2: For 5, the LCM exponents are 0,1,1,1,1,1 and the original product has total exponent 2, so the least exponent is 2−(0+1+1)=0. No other primes occur.\nCheck: The gcd is 2·3=6."
      },
      "zh-Hans": {
        "prompt": "四个正整数的两两最小公倍数为36、60、90、180、180、180，且四数乘积为1,166,400。求这四个数的最大公因数。",
        "hint": "对每个质数，将四个指数排为x₁≤x₂≤x₃≤x₄。六个两两最小公倍数中，x₂出现一次、x₃两次、x₄三次。",
        "working": "第1步：六个最小公倍数中，质数2的指数为1、2、2、2、2、2；四个原数乘积中的2指数总和为6。因此最小原指数为6−(1+2+2)=1。质数3同理，最小指数也为1。\n第2步：质数5的指数为0、1、1、1、1、1，原乘积中的指数总和为2，所以最小指数为2−(0+1+1)=0。没有其他质因数。\n检验：最大公因数为2·3=6。"
      }
    }
  },
  {
    "number": 25,
    "answer": "3",
    "tags": [
      "regular-polygon",
      "paper-folding",
      "area-ratio"
    ],
    "version": {
      "ko": {
        "prompt": "접어 만든 정오각형의 넓이는 원래 정오각형 넓이의 A배입니다. A=1/(4cos²36°)일 때 ⌊10A⌋를 구하세요.",
        "hint": "정오각형의 중심에서 변까지 거리와 접은 뒤의 거리를 비교하고 cos36° 값을 구하세요.",
        "working": "1단계: 원래 외접반지름을 R이라 하면, 접은 뒤 새 변까지 거리는 R/2입니다. 원래 변까지의 거리는 Rcos36°이므로 닮음비는1/(2cos36°)입니다.\n2단계: cos36°=(1+√5)/4이므로 넓이비 A=1/(4cos²36°)=(3−√5)/2입니다.\n확인: 10A=5(3−√5)≈3.82이므로 ⌊10A⌋=3입니다."
      },
      "en": {
        "prompt": "Folding produces a smaller regular pentagon whose area is A times the original area. If A=1/(4cos²36°), find ⌊10A⌋.",
        "hint": "Compare the centre-to-side distances before and after folding, then evaluate cos36°.",
        "working": "Step 1: Let the original circumradius be R. Folding makes the new centre-to-side distance R/2; originally it is Rcos36°. The linear scale factor is 1/(2cos36°).\nStep 2: Since cos36°=(1+√5)/4, the area ratio is A=1/(4cos²36°)=(3−√5)/2.\nCheck: 10A≈3.82, so ⌊10A⌋=3."
      },
      "zh-Hans": {
        "prompt": "折叠后得到一个较小的正五边形，其面积是原面积的A倍。若A=1/(4cos²36°)，求⌊10A⌋。",
        "hint": "比较折叠前后中心到边的距离，并求cos36°。",
        "working": "第1步：设原外接圆半径为R。折叠后中心到新边的距离为R/2，原来为Rcos36°，线性比例为1/(2cos36°)。\n第2步：cos36°=(1+√5)/4，因此面积比A=1/(4cos²36°)=(3−√5)/2。\n检验：10A≈3.82，所以⌊10A⌋=3。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2023 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
