// GFIELD-authored, item-specific practice linked to AMC 10B 2026 questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "exponent",
      "factoring"
    ],
    "answer": "105",
    "version": {
      "ko": {
        "prompt": "(5¹² − 5¹¹ + 5¹⁰) ÷ 5⁹의 값을 구하시오.",
        "hint": "분자에서 가장 작은 거듭제곱 5¹⁰을 공통인수로 묶어 보세요.",
        "working": "분자 = 5¹⁰(5² − 5 + 1)\n5² − 5 + 1 = 21이므로 분자 = 21·5¹⁰\n21·5¹⁰ ÷ 5⁹ = 21·5 = 105\n검산: 5⁹(125 − 25 + 5) = 105·5⁹ 이므로 몫은 105"
      },
      "en": {
        "prompt": "Find the value of (5¹² − 5¹¹ + 5¹⁰) ÷ 5⁹.",
        "hint": "Factor the smallest power, 5¹⁰, out of the numerator.",
        "working": "Numerator = 5¹⁰(5² − 5 + 1)\n5² − 5 + 1 = 21, so numerator = 21·5¹⁰\n21·5¹⁰ ÷ 5⁹ = 21·5 = 105\nCheck: 5⁹(125 − 25 + 5) = 105·5⁹, so the quotient is 105"
      },
      "zh-Hans": {
        "prompt": "求 (5¹² − 5¹¹ + 5¹⁰) ÷ 5⁹ 的值。",
        "hint": "把分子中最小的幂 5¹⁰ 作为公因式提出来。",
        "working": "分子 = 5¹⁰(5² − 5 + 1)\n5² − 5 + 1 = 21，所以分子 = 21·5¹⁰\n21·5¹⁰ ÷ 5⁹ = 21·5 = 105\n验算：5⁹(125 − 25 + 5) = 105·5⁹，所以商为 105"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "power-scaling-of-length-area-and-volume",
      "ratio-and-proportion"
    ],
    "answer": "540",
    "version": {
      "ko": {
        "prompt": "같은 금속으로 만든 속이 꽉 찬 두 개의 닮은 조각상이 있다. 높이는 각각 4 cm와 6 cm이고, 작은 조각상의 질량은 160 g이다. 큰 조각상의 질량은 몇 g인가?",
        "hint": "닮음비가 a:b이면 부피비(질량비)는 a³:b³입니다.",
        "working": "닮음비 = 4:6 = 2:3\n질량비 = 부피비 = 2³:3³ = 8:27\n큰 조각상 = 160 × 27/8 = 20 × 27 = 540\n검산: 540/160 = 27/8 ✓"
      },
      "en": {
        "prompt": "Two solid statues made of the same metal are similar in shape. They are 4 cm and 6 cm tall, and the smaller one has mass 160 g. What is the mass, in grams, of the larger statue?",
        "hint": "If lengths are in ratio a:b, volumes (and so masses) are in ratio a³:b³.",
        "working": "Length ratio = 4:6 = 2:3\nMass ratio = volume ratio = 2³:3³ = 8:27\nLarger mass = 160 × 27/8 = 20 × 27 = 540\nCheck: 540/160 = 27/8 ✓"
      },
      "zh-Hans": {
        "prompt": "两座用同一种金属制成的实心雕像形状相似，高度分别为 4 cm 和 6 cm，较小雕像的质量为 160 g。较大雕像的质量是多少克？",
        "hint": "若相似比为 a:b，则体积比（也即质量比）为 a³:b³。",
        "working": "相似比 = 4:6 = 2:3\n质量比 = 体积比 = 2³:3³ = 8:27\n较大雕像质量 = 160 × 27/8 = 20 × 27 = 540\n验算：540/160 = 27/8 ✓"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "sphere",
      "volume",
      "complementary-counting"
    ],
    "answer": "32/3",
    "version": {
      "ko": {
        "prompt": "가로 4, 세로 6, 높이 8인 직육면체 상자의 8개 꼭짓점에서 각각 반지름 2인 구가 닿는 부분(상자 안쪽만)을 칠한다. 칠해지지 않는 상자 안쪽 부분의 부피는 192 − kπ로 나타난다. k의 값을 구하시오.",
        "hint": "각 꼭짓점의 구는 상자 안에서 구의 1/8만 차지합니다. 8개를 합치면 구 몇 개일까요?",
        "working": "가장 짧은 모서리가 4 = 2·2이므로 각 꼭짓점의 1/8 구들은 서로 겹치지 않는다\n칠해진 부피 = 8 × (1/8) × (4/3)π·2³ = 32π/3\n전체 부피 = 4·6·8 = 192\n칠해지지 않은 부피 = 192 − 32π/3, 따라서 k = 32/3"
      },
      "en": {
        "prompt": "A box measures 4 × 6 × 8. From each of its 8 corners, a ball of radius 2 is centered at the corner, and the part of each ball inside the box is painted. The unpainted volume inside the box equals 192 − kπ. Find k.",
        "hint": "Inside the box each corner ball contributes only 1/8 of a ball. How many whole balls do the 8 pieces make?",
        "working": "The shortest edge is 4 = 2·2, so the eighth-balls do not overlap\nPainted volume = 8 × (1/8) × (4/3)π·2³ = 32π/3\nBox volume = 4·6·8 = 192\nUnpainted = 192 − 32π/3, so k = 32/3"
      },
      "zh-Hans": {
        "prompt": "一个长方体盒子的长、宽、高分别为 4、6、8。以它的 8 个顶点为球心各作一个半径为 2 的球，并把每个球在盒子内的部分涂色。盒子内未涂色部分的体积等于 192 − kπ。求 k。",
        "hint": "在盒子内每个顶点的球只占 1/8。8 份合起来是几个整球？",
        "working": "最短的棱长为 4 = 2·2，所以各 1/8 球互不重叠\n涂色体积 = 8 × (1/8) × (4/3)π·2³ = 32π/3\n盒子体积 = 4·6·8 = 192\n未涂色体积 = 192 − 32π/3，故 k = 32/3"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "rational-equation",
      "difference-of-squares"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "방정식 (3x + 7)/(2x + 2) = (2x − 2)/(3x − 7) 을 만족하는 양의 실수 x를 구하시오.",
        "hint": "내항과 외항의 곱을 같게 놓으면 양변이 모두 (A+B)(A−B) 꼴이 됩니다.",
        "working": "곱셈으로 정리: (3x+7)(3x−7) = (2x+2)(2x−2)\n차의 제곱 공식: 9x² − 49 = 4x² − 4\n5x² = 45, x² = 9, 양수이므로 x = 3\n검산: 16/8 = 2, 4/2 = 2 ✓"
      },
      "en": {
        "prompt": "Find the positive real number x satisfying (3x + 7)/(2x + 2) = (2x − 2)/(3x − 7).",
        "hint": "Cross-multiply; both sides become a product of the form (A+B)(A−B).",
        "working": "Cross-multiply: (3x+7)(3x−7) = (2x+2)(2x−2)\nDifference of squares: 9x² − 49 = 4x² − 4\n5x² = 45, x² = 9, and x > 0 gives x = 3\nCheck: 16/8 = 2 and 4/2 = 2 ✓"
      },
      "zh-Hans": {
        "prompt": "求满足 (3x + 7)/(2x + 2) = (2x − 2)/(3x − 7) 的正实数 x。",
        "hint": "交叉相乘，两边都变成 (A+B)(A−B) 的形式。",
        "working": "交叉相乘：(3x+7)(3x−7) = (2x+2)(2x−2)\n平方差公式：9x² − 49 = 4x² − 4\n5x² = 45，x² = 9，因 x > 0，得 x = 3\n验算：16/8 = 2，4/2 = 2 ✓"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "counting-regions",
      "counting-intersections",
      "eulers-polyhedron-formula"
    ],
    "answer": "91",
    "version": {
      "ko": {
        "prompt": "원 위에 같은 간격으로 배치된 점 P₁, P₂, …, P₄₅가 있다. 아래첨자는 45 다음에 1로 돌아간다. 각 점 Pᵢ를 Pᵢ₊₂와 선분으로 잇는다. 이 선분들이 원의 내부를 몇 개의 영역으로 나누는가? (세 선분이 한 점에서 만나는 경우는 없다.)",
        "hint": "선분 수 n과 교점 수 I를 구하면 영역 수는 1 + n + I 입니다. 한 선분과 만나는 선분은 몇 개일까요?",
        "working": "선분은 점마다 하나씩, 모두 45개이다.\n볼록다각형의 꼭짓점이 원 위에 있으므로, 두 현이 내부에서 만날 필요충분조건은 두 현의 끝점이 원둘레에서 번갈아 놓이는 것이다.\n선분 (i, i+2)의 두 끝점 사이에는 점 i+1 하나만 있다. 따라서 이 선분과 끝점이 번갈아 놓이려면 한 끝점이 i+1이어야 하고, 다른 끝점은 원의 반대쪽 호에 있어야 한다. 이를 만족하는 두 칸짜리 선분은 (i−1, i+1)과 (i+1, i+3) 둘뿐이다. 그 밖의 두 칸짜리 선분은 끝점이 번갈아 놓이지 않으므로 교차하지 않는다.\n그러므로 각 선분은 다른 선분 2개와 교차하고, 교점의 수는 45·2/2 = 45이다. (각 교점을 두 번씩 센 것을 2로 나눈다.)\n문제에서 세 선분이 한 점에서 만나지 않는다고 했으므로 45개의 교점은 모두 서로 다른 점이다.\n영역 수 = 1 + 선분 수 + 내부 교점 수 = 1 + 45 + 45 = 91"
      },
      "en": {
        "prompt": "Points P₁, P₂, …, P₄₅ are equally spaced on a circle. Subscripts wrap around after 45. Join each point Pᵢ to Pᵢ₊₂ with a segment. Into how many regions do these segments divide the interior of the circle? (No three segments meet at one point.)",
        "hint": "Regions = 1 + (number of segments) + (number of crossing points). How many other segments does each segment cross?",
        "working": "There is one segment for each point, so there are 45 segments.\nThe points lie on a circle (the vertices of a convex polygon), so two chords cross inside the circle exactly when their endpoints alternate around the circle.\nThe segment (i, i+2) has only the point i+1 between its endpoints on one side. A step-2 segment can therefore alternate with it only if it has i+1 as one endpoint and its other endpoint on the opposite arc. The only such step-2 segments are (i−1, i+1) and (i+1, i+3). Every other step-2 segment has endpoints that do not alternate with i and i+2, so it does not cross.\nHence each segment crosses exactly 2 others, and the number of crossing points is 45·2/2 = 45 (each crossing is counted twice, so divide by 2).\nThe problem states that no three segments meet at one point, so these 45 crossing points are all distinct.\nRegions = 1 + segments + interior crossing points = 1 + 45 + 45 = 91"
      },
      "zh-Hans": {
        "prompt": "圆周上等距分布着点 P₁、P₂、…、P₄₅。下标到 45 后循环回到 1。用线段连接每个点 Pᵢ 与 Pᵢ₊₂。这些线段把圆的内部分成多少个区域？（没有三条线段交于同一点。）",
        "hint": "区域数 = 1 + 线段数 + 交点数。每条线段与多少条其他线段相交？",
        "working": "每个点对应一条线段，所以线段共 45 条。\n这些点都在圆周上（即凸多边形的顶点），因此两条弦在圆内相交，当且仅当它们的端点在圆周上交替出现。\n线段 (i, i+2) 的一侧只有点 i+1。因此，隔一个点的线段要与它的端点交替，必须以 i+1 为一个端点，另一个端点在对侧的弧上。满足条件的只有 (i−1, i+1) 和 (i+1, i+3) 这两条。其余隔一个点的线段，端点与 i、i+2 不交替，所以不相交。\n因此每条线段恰与另外 2 条线段相交，交点数 = 45·2/2 = 45（每个交点被数了两次，故除以 2）。\n题目已说明没有三条线段交于同一点，所以这 45 个交点互不相同。\n区域数 = 1 + 线段数 + 圆内交点数 = 1 + 45 + 45 = 91"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "divisibility",
      "algebraic-manipulation"
    ],
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "(n² + 5)/(n + 1)이 정수가 되도록 하는 정수 n은 모두 몇 개인가?",
        "hint": "n² + 5 = (n+1)(n−1) + 6 으로 다시 쓰세요.",
        "working": "(n²+5)/(n+1) = n − 1 + 6/(n+1)\n따라서 n+1은 6의 약수: ±1, ±2, ±3, ±6\nn = 0, −2, 1, −3, 2, −4, 5, −7 (n+1 ≠ 0이므로 모두 가능)\n검산: n=5 → 30/6 = 5 ✓ → 8개"
      },
      "en": {
        "prompt": "For how many integers n is (n² + 5)/(n + 1) also an integer?",
        "hint": "Rewrite n² + 5 as (n+1)(n−1) + 6.",
        "working": "(n²+5)/(n+1) = n − 1 + 6/(n+1)\nSo n+1 must divide 6: ±1, ±2, ±3, ±6\nThis gives n = 0, −2, 1, −3, 2, −4, 5, −7 (none makes n+1 = 0)\nCheck: n = 5 → 30/6 = 5 ✓ → 8 values"
      },
      "zh-Hans": {
        "prompt": "有多少个整数 n 使 (n² + 5)/(n + 1) 也是整数？",
        "hint": "把 n² + 5 改写成 (n+1)(n−1) + 6。",
        "working": "(n²+5)/(n+1) = n − 1 + 6/(n+1)\n所以 n+1 必须整除 6：±1，±2，±3，±6\n得 n = 0，−2，1，−3，2，−4，5，−7（都不使 n+1 = 0）\n验算：n = 5 时 30/6 = 5 ✓ → 共 8 个"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "coordinate-geometry",
      "circle"
    ],
    "answer": "-11/2",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원이 세 점 (1, 0), (5, 0), (0, 2)를 지난다. 이 원의 방정식을 x² + y² + ax + by + c = 0으로 나타낼 때, a + b + c의 값을 구하시오.",
        "hint": "x축 위의 두 점을 대입하면 x² + ax + c = 0의 두 근이 1, 5임을 알 수 있습니다.",
        "working": "x² + ax + c = (x−1)(x−5) 이므로 a = −6, c = 5\n(0, 2) 대입: 4 + 2b + 5 = 0 → b = −9/2\na + b + c = −6 − 9/2 + 5 = −11/2\n검산: (0,2)에서 0+4+0−9+5 = 0 ✓"
      },
      "en": {
        "prompt": "A circle in the coordinate plane passes through (1, 0), (5, 0) and (0, 2). Its equation can be written as x² + y² + ax + by + c = 0. Find a + b + c.",
        "hint": "Setting y = 0 shows that 1 and 5 are the roots of x² + ax + c = 0.",
        "working": "x² + ax + c = (x−1)(x−5), so a = −6 and c = 5\nPlug in (0, 2): 4 + 2b + 5 = 0, so b = −9/2\na + b + c = −6 − 9/2 + 5 = −11/2\nCheck: at (0,2): 0 + 4 + 0 − 9 + 5 = 0 ✓"
      },
      "zh-Hans": {
        "prompt": "平面直角坐标系中，一个圆经过点 (1, 0)、(5, 0) 和 (0, 2)。该圆的方程可写成 x² + y² + ax + by + c = 0。求 a + b + c。",
        "hint": "令 y = 0，可知 1 和 5 是 x² + ax + c = 0 的两个根。",
        "working": "x² + ax + c = (x−1)(x−5)，所以 a = −6，c = 5\n代入 (0, 2)：4 + 2b + 5 = 0，得 b = −9/2\na + b + c = −6 − 9/2 + 5 = −11/2\n验算：在 (0,2) 处 0 + 4 + 0 − 9 + 5 = 0 ✓"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "arithmetic-sequence",
      "parity",
      "counting-integers-in-a-range"
    ],
    "answer": "125",
    "version": {
      "ko": {
        "prompt": "집합열 {1}, {2, 5}, {3, 6, 9}, {4, 7, 10, 13}, … 에서 k번째 집합은 k개의 원소를 가지며, k에서 시작하는 공차 3인 등차수열의 항들이다. 수 500을 원소로 갖는 집합은 모두 몇 개인가?",
        "hint": "k번째 집합의 마지막 항은 4k − 3입니다. 500이 속할 조건은 k ≤ 500 ≤ 4k − 3, 그리고 500 − k가 3의 배수입니다.",
        "working": "k번째 집합 = {k, k+3, …, 4k−3}\n조건: k ≤ 500 ≤ 4k − 3 → 126 ≤ k ≤ 500, 그리고 k ≡ 500 ≡ 2 (mod 3)\n가능한 k: 128, 131, …, 500\n개수 = (500 − 128)/3 + 1 = 125 (경계 k=126, 127은 나머지가 달라 제외)"
      },
      "en": {
        "prompt": "In the sequence of sets {1}, {2, 5}, {3, 6, 9}, {4, 7, 10, 13}, …, the k-th set has k elements and consists of the terms of the arithmetic sequence starting at k with common difference 3. How many of these sets contain the number 500?",
        "hint": "The last element of the k-th set is 4k − 3. Need k ≤ 500 ≤ 4k − 3 and 500 − k a multiple of 3.",
        "working": "k-th set = {k, k+3, …, 4k−3}\nConditions: k ≤ 500 ≤ 4k − 3 → 126 ≤ k ≤ 500, and k ≡ 500 ≡ 2 (mod 3)\nValid k: 128, 131, …, 500\nCount = (500 − 128)/3 + 1 = 125 (boundary k = 126, 127 fail the remainder test)"
      },
      "zh-Hans": {
        "prompt": "在集合序列 {1}，{2, 5}，{3, 6, 9}，{4, 7, 10, 13}，… 中，第 k 个集合有 k 个元素，是以 k 为首项、公差为 3 的等差数列的各项。共有多少个集合含有数 500？",
        "hint": "第 k 个集合的末项是 4k − 3。需要 k ≤ 500 ≤ 4k − 3，且 500 − k 是 3 的倍数。",
        "working": "第 k 个集合 = {k, k+3, …, 4k−3}\n条件：k ≤ 500 ≤ 4k − 3 → 126 ≤ k ≤ 500，且 k ≡ 500 ≡ 2 (mod 3)\n可取的 k：128，131，…，500\n个数 = (500 − 128)/3 + 1 = 125（边界 k = 126、127 余数不符，舍去）"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "arrangements-with-restrictions",
      "systematic-listing"
    ],
    "answer": "43",
    "version": {
      "ko": {
        "prompt": "일렬로 놓인 책상 6개 중 1개 이상을 골라 학생이 앉는다. 연속한 책상 3개가 모두 차 있는 경우는 없어야 한다. 앉은 자리의 가능한 배치(어느 책상이 차 있는가)는 모두 몇 가지인가?",
        "hint": "길이 n인 0/1 열에서 1이 3개 연속 나오지 않는 경우의 수 a(n)은 a(n) = a(n−1) + a(n−2) + a(n−3) 을 만족합니다 (맨 끝이 0, 10, 110으로 끝나는 경우로 나눔).",
        "working": "a(0)=1, a(1)=2, a(2)=4\na(3)=7, a(4)=13, a(5)=24, a(6)=44\n6개 책상에서 빈 배치 포함 44가지\n아무도 앉지 않은 경우 1가지를 빼면 43"
      },
      "en": {
        "prompt": "A row has 6 desks. At least one desk is occupied, and no three consecutive desks are all occupied. How many different occupied-desk patterns (which desks are occupied) are possible?",
        "hint": "Let a(n) count 0/1 strings of length n with no three consecutive 1s. Split by how the string ends (0, 10, 110): a(n) = a(n−1) + a(n−2) + a(n−3).",
        "working": "a(0)=1, a(1)=2, a(2)=4\na(3)=7, a(4)=13, a(5)=24, a(6)=44\nSo 44 patterns for 6 desks, including the empty one\nRemove the empty pattern: 43"
      },
      "zh-Hans": {
        "prompt": "一排有 6 张课桌，至少有一张有人坐，且不存在连续三张课桌都有人坐。共有多少种不同的有人坐的课桌分布（哪些课桌有人）？",
        "hint": "设 a(n) 为长度 n、没有连续三个 1 的 0/1 串个数。按结尾 0、10、110 分类：a(n) = a(n−1) + a(n−2) + a(n−3)。",
        "working": "a(0)=1，a(1)=2，a(2)=4\na(3)=7，a(4)=13，a(5)=24，a(6)=44\n6 张课桌共 44 种（含无人入座）\n去掉全空的 1 种，得 43"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "coordinate-geometry",
      "area",
      "difference-of-squares",
      "pythagorean-theorem"
    ],
    "answer": "60",
    "version": {
      "ko": {
        "prompt": "|x + y| ≤ 6 과 x² + y² + 10(y − x) ≤ 2xy 를 동시에 만족하는 점 (x, y)로 이루어진 영역의 넓이를 구하시오.",
        "hint": "두 번째 식을 정리하면 (x − y)² − 10(x − y) ≤ 0 입니다. u = x + y, v = x − y로 놓으세요.",
        "working": "두 번째 식: (x−y)² − 10(x−y) ≤ 0 → 0 ≤ x − y ≤ 10\n첫 번째 식: −6 ≤ x + y ≤ 6\n(u, v) 평면에서 12 × 10 직사각형, 넓이 120\n(u,v)=(x+y,x−y)는 넓이를 2배로 하므로 실제 넓이 = 120/2 = 60"
      },
      "en": {
        "prompt": "Find the area of the region of points (x, y) satisfying both |x + y| ≤ 6 and x² + y² + 10(y − x) ≤ 2xy.",
        "hint": "The second inequality rearranges to (x − y)² − 10(x − y) ≤ 0. Let u = x + y and v = x − y.",
        "working": "Second inequality: (x−y)² − 10(x−y) ≤ 0 → 0 ≤ x − y ≤ 10\nFirst: −6 ≤ x + y ≤ 6\nIn the (u, v) plane this is a 12 × 10 rectangle, area 120\nThe map (u,v) = (x+y, x−y) doubles areas, so the true area = 120/2 = 60"
      },
      "zh-Hans": {
        "prompt": "求同时满足 |x + y| ≤ 6 与 x² + y² + 10(y − x) ≤ 2xy 的点 (x, y) 所构成区域的面积。",
        "hint": "第二个不等式可整理为 (x − y)² − 10(x − y) ≤ 0。令 u = x + y，v = x − y。",
        "working": "第二式：(x−y)² − 10(x−y) ≤ 0 → 0 ≤ x − y ≤ 10\n第一式：−6 ≤ x + y ≤ 6\n在 (u, v) 平面上是 12 × 10 的矩形，面积 120\n变换 (u,v) = (x+y, x−y) 使面积变为 2 倍，所以实际面积 = 120/2 = 60"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "area-ratio",
      "area-decomposition"
    ],
    "answer": "7/24",
    "version": {
      "ko": {
        "prompt": "△PQR에서 점 X는 P에서 Q까지 길이의 1/4 지점, 점 Y는 Q에서 R까지 길이의 1/3 지점, 점 Z는 R에서 P까지 길이의 1/2 지점에 있다. △XYZ의 넓이와 △PQR의 넓이의 비를 기약분수로 구하시오.",
        "hint": "△PQR에서 세 모퉁이 삼각형 △PXZ, △QYX, △RZY를 떼어 내고, 각각의 넓이 비를 변의 비의 곱으로 구하세요.",
        "working": "PX/PQ = 1/4, PZ/PR = 1/2 → △PXZ = 1/8\nQX/QP = 3/4, QY/QR = 1/3 → △QYX = 1/4\nRY/RQ = 2/3, RZ/RP = 1/2 → △RZY = 1/3\n1/8 + 1/4 + 1/3 = 17/24 이므로 △XYZ = 1 − 17/24 = 7/24"
      },
      "en": {
        "prompt": "In △PQR, point X is 1/4 of the way from P to Q, point Y is 1/3 of the way from Q to R, and point Z is 1/2 of the way from R to P. Find the ratio of the area of △XYZ to the area of △PQR as a reduced fraction.",
        "hint": "Cut off the three corner triangles △PXZ, △QYX, △RZY; each area fraction is a product of two side ratios.",
        "working": "PX/PQ = 1/4, PZ/PR = 1/2 → △PXZ = 1/8\nQX/QP = 3/4, QY/QR = 1/3 → △QYX = 1/4\nRY/RQ = 2/3, RZ/RP = 1/2 → △RZY = 1/3\n1/8 + 1/4 + 1/3 = 17/24, so △XYZ = 1 − 17/24 = 7/24"
      },
      "zh-Hans": {
        "prompt": "在 △PQR 中，点 X 在从 P 到 Q 的 1/4 处，点 Y 在从 Q 到 R 的 1/3 处，点 Z 在从 R 到 P 的 1/2 处。求 △XYZ 与 △PQR 的面积之比（以最简分数表示）。",
        "hint": "去掉三个角上的小三角形 △PXZ、△QYX、△RZY，每个的面积占比等于两条边之比的乘积。",
        "working": "PX/PQ = 1/4，PZ/PR = 1/2 → △PXZ 占 1/8\nQX/QP = 3/4，QY/QR = 1/3 → △QYX 占 1/4\nRY/RQ = 2/3，RZ/RP = 1/2 → △RZY 占 1/3\n1/8 + 1/4 + 1/3 = 17/24，所以 △XYZ 占 1 − 17/24 = 7/24"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "conditional-probability",
      "recursive-counting",
      "random-walk"
    ],
    "answer": "35/128",
    "version": {
      "ko": {
        "prompt": "민수가 공정한 동전을 8번 던지며 앞면 횟수와 뒷면 횟수를 센다. 첫 번째 던지기는 앞면이었다. 매 던지기 후에 앞면 횟수와 뒷면 횟수가 서로 다를 확률을 기약분수로 구하시오.",
        "hint": "앞면을 +1, 뒷면을 −1로 보면 합이 한 번도 0이 되지 않아야 합니다. 합은 1에서 시작합니다.",
        "working": "첫 던지기가 앞면이므로 합은 1에서 시작한다. 합은 한 번에 ±1씩만 변하므로 0을 거치지 않고는 부호가 바뀔 수 없다. 따라서 매 던지기 후 앞면 ≠ 뒷면이려면 모든 prefix에서 앞면이 앞서야 한다(합 > 0).\n최종 앞면 h회, 뒷면 t회라 하면 h+t=8, h>t이므로 (h,t) = (5,3), (6,2), (7,1), (8,0)\nballot 정리: 모든 prefix에서 앞면이 앞서는 수열의 수 = ((h−t)/(h+t))·C(h+t, t)\n(5,3): (2/8)·C(8,3) = (2/8)·56 = 14\n(6,2): (4/8)·C(8,2) = (4/8)·28 = 14\n(7,1): (6/8)·C(8,1) = (6/8)·8 = 6\n(8,0): (8/8)·C(8,0) = 1\n합계 = 14 + 14 + 6 + 1 = 35\n이런 수열은 모두 첫 던지기가 자동으로 앞면이다. 첫 던지기가 앞면이라는 조건 아래 표본공간은 나머지 7번의 던지기 2⁷ = 128가지이고, 그중 조건을 만족하는 것이 35가지이다.\n확률 = 35/128"
      },
      "en": {
        "prompt": "Mina tosses a fair coin 8 times and keeps counts of heads and tails. Her first toss is heads. What is the probability that after every toss the number of heads differs from the number of tails? Give a reduced fraction.",
        "hint": "Count heads as +1 and tails as −1; the running total must never be 0. It starts at 1.",
        "working": "The first toss is heads, so the total starts at 1. The total changes by ±1 each toss, so it cannot change sign without passing through 0. Hence no tie after any toss means heads lead at every prefix (total > 0).\nLet the final counts be h heads and t tails: h+t=8 and h>t, so (h,t) = (5,3), (6,2), (7,1), (8,0)\nBallot theorem: the number of sequences in which heads lead at every prefix = ((h−t)/(h+t))·C(h+t, t)\n(5,3): (2/8)·C(8,3) = (2/8)·56 = 14\n(6,2): (4/8)·C(8,2) = (4/8)·28 = 14\n(7,1): (6/8)·C(8,1) = (6/8)·8 = 6\n(8,0): (8/8)·C(8,0) = 1\nTotal = 14 + 14 + 6 + 1 = 35\nEvery such sequence automatically starts with heads. Given that the first toss is heads, the sample space is the remaining 7 tosses: 2⁷ = 128 sequences, of which 35 are favorable.\nProbability = 35/128"
      },
      "zh-Hans": {
        "prompt": "小敏抛一枚均匀硬币 8 次，并记录正面与反面的次数。第一次抛出的是正面。求每次抛完后正面次数都不等于反面次数的概率（以最简分数表示）。",
        "hint": "把正面记为 +1、反面记为 −1，累计和始终不能为 0。累计和从 1 开始。",
        "working": "第一次为正面，所以累计和从 1 开始。每次抛掷累计和只变化 ±1，不经过 0 就无法改变符号。因此每次抛完后正面次数都不等于反面次数，意味着在每个前缀中正面都领先（累计和 > 0）。\n设最终正面 h 次、反面 t 次，则 h+t=8 且 h>t，所以 (h,t) = (5,3)、(6,2)、(7,1)、(8,0)\n选票定理：每个前缀中正面都领先的序列数 = ((h−t)/(h+t))·C(h+t, t)\n(5,3)：(2/8)·C(8,3) = (2/8)·56 = 14\n(6,2)：(4/8)·C(8,2) = (4/8)·28 = 14\n(7,1)：(6/8)·C(8,1) = (6/8)·8 = 6\n(8,0)：(8/8)·C(8,0) = 1\n合计 = 14 + 14 + 6 + 1 = 35\n这样的序列第一次必然是正面。在第一次为正面的条件下，样本空间是其余 7 次抛掷，共 2⁷ = 128 种，其中符合条件的有 35 种。\n概率 = 35/128"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "geometric-probability",
      "chord",
      "special-right-triangle"
    ],
    "answer": "1/3",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 x² + y² = 16 위에 두 점 P, Q를 독립적으로 균등하게 임의로 택한다. 선분 PQ 위의 모든 점이 원점으로부터 2√3 이상 떨어져 있을 확률을 기약분수로 구하시오.",
        "hint": "현 PQ와 원점 사이의 거리는 4cos(θ/2) (θ = ∠POQ, 0 ≤ θ ≤ 180°) 입니다.",
        "working": "P를 고정한다. Q가 원 위에서 균등하게 분포하므로, OP와 OQ가 이루는 중심각을 작은 쪽 각 θ (0° ≤ θ ≤ 180°)로 나타내면 θ는 이 구간에서 균등하게 분포한다.\n삼각형 OPQ는 OP = OQ = 4인 이등변삼각형이므로, 원점에서 현 PQ에 내린 수선의 발은 PQ의 중점 M이다. M은 선분 PQ 위에 있고, 원점에서 직선 PQ 위의 점까지의 거리는 수선의 발에서 최소이므로 M이 선분 PQ에서 원점에 가장 가까운 점이다.\n∠POM = θ/2이므로 OM = 4cos(θ/2)이다.\n조건: 4cos(θ/2) ≥ 2√3 → cos(θ/2) ≥ √3/2 → θ/2 ≤ 30° → θ ≤ 60° (30-60-90 삼각형)\n확률 = 60/180 = 1/3"
      },
      "en": {
        "prompt": "Two points P and Q are chosen independently and uniformly at random on the circle x² + y² = 16. What is the probability that every point of segment PQ is at least 2√3 away from the origin? Give a reduced fraction.",
        "hint": "The distance from the origin to chord PQ is 4cos(θ/2), where θ = ∠POQ is between 0° and 180°.",
        "working": "Fix P. Because Q is uniform on the circle, the central angle between OP and OQ, taken as the smaller angle θ with 0° ≤ θ ≤ 180°, is uniform on that interval.\nTriangle OPQ is isosceles with OP = OQ = 4, so the perpendicular from the origin to chord PQ meets it at the midpoint M of PQ. M lies on the segment PQ, and the distance from the origin to points of line PQ is smallest at the foot of the perpendicular, so M is the point of the segment nearest the origin.\nSince ∠POM = θ/2, OM = 4cos(θ/2).\nCondition: 4cos(θ/2) ≥ 2√3 → cos(θ/2) ≥ √3/2 → θ/2 ≤ 30° → θ ≤ 60° (30-60-90 triangle)\nProbability = 60/180 = 1/3"
      },
      "zh-Hans": {
        "prompt": "在平面直角坐标系中，于圆 x² + y² = 16 上独立且均匀随机地取两点 P、Q。求线段 PQ 上每一点到原点的距离都不小于 2√3 的概率（以最简分数表示）。",
        "hint": "原点到弦 PQ 的距离为 4cos(θ/2)，其中 θ = ∠POQ，范围 0° 至 180°。",
        "working": "固定 P。因为 Q 在圆周上均匀分布，所以 OP 与 OQ 的夹角取较小者记为 θ（0° ≤ θ ≤ 180°），θ 在该区间上均匀分布。\n三角形 OPQ 中 OP = OQ = 4，是等腰三角形，所以从原点向弦 PQ 作的垂线交于 PQ 的中点 M。M 在线段 PQ 上，而原点到直线 PQ 上各点的距离在垂足处最小，所以 M 就是线段 PQ 上离原点最近的点。\n因为 ∠POM = θ/2，所以 OM = 4cos(θ/2)。\n条件：4cos(θ/2) ≥ 2√3 → cos(θ/2) ≥ √3/2 → θ/2 ≤ 30° → θ ≤ 60°（30-60-90 三角形）\n概率 = 60/180 = 1/3"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "exponent",
      "sum-and-difference-of-cubes"
    ],
    "answer": "760",
    "version": {
      "ko": {
        "prompt": "실수 r, s가 r + s = 3, 2ʳ + 2ˢ = 10을 만족할 때, 8ʳ + 8ˢ의 값을 구하시오.",
        "hint": "a = 2ʳ, b = 2ˢ로 놓으면 8ʳ + 8ˢ = a³ + b³ 입니다. ab는 지수법칙으로 구합니다.",
        "working": "a + b = 10, ab = 2ʳ⁺ˢ = 2³ = 8\na³ + b³ = (a+b)³ − 3ab(a+b)\n= 1000 − 3·8·10 = 760\n검산: a, b는 t² − 10t + 8 = 0의 양의 실근(5 ± √17)이므로 실수 r, s가 존재"
      },
      "en": {
        "prompt": "Real numbers r and s satisfy r + s = 3 and 2ʳ + 2ˢ = 10. Find 8ʳ + 8ˢ.",
        "hint": "Let a = 2ʳ and b = 2ˢ, so 8ʳ + 8ˢ = a³ + b³. Get ab from the exponent rule.",
        "working": "a + b = 10 and ab = 2ʳ⁺ˢ = 2³ = 8\na³ + b³ = (a+b)³ − 3ab(a+b)\n= 1000 − 3·8·10 = 760\nCheck: a, b are the positive roots 5 ± √17 of t² − 10t + 8 = 0, so real r, s exist"
      },
      "zh-Hans": {
        "prompt": "实数 r、s 满足 r + s = 3 且 2ʳ + 2ˢ = 10。求 8ʳ + 8ˢ。",
        "hint": "令 a = 2ʳ，b = 2ˢ，则 8ʳ + 8ˢ = a³ + b³。用指数运算法则求 ab。",
        "working": "a + b = 10，ab = 2ʳ⁺ˢ = 2³ = 8\na³ + b³ = (a+b)³ − 3ab(a+b)\n= 1000 − 3·8·10 = 760\n验算：a、b 是 t² − 10t + 8 = 0 的正根 5 ± √17，故存在实数 r、s"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "quadratic",
      "geometric-probability"
    ],
    "answer": "5/8",
    "version": {
      "ko": {
        "prompt": "실수 u, v를 서로 독립적으로 균등하게 임의로 택한다. 0 ≤ u ≤ 24, 0 ≤ v ≤ 9이다. 이차방정식 x² + ux + v² = 0이 실근을 가질 확률을 기약분수로 구하시오.",
        "hint": "판별식 u² − 4v² ≥ 0 이고 u, v ≥ 0 이므로 u ≥ 2v 입니다. 직사각형 안에서 넓이를 비교하세요.",
        "working": "실근 조건: u² ≥ 4v² → u ≥ 2v (u, v ≥ 0)\nv ≤ u/2 인 영역: u가 0~18에서 삼각형 ½·18·9 = 81, u가 18~24에서 직사각형 6·9 = 54\n합 135, 전체 직사각형 24·9 = 216\n확률 = 135/216 = 5/8"
      },
      "en": {
        "prompt": "Real numbers u and v are chosen independently and uniformly at random with 0 ≤ u ≤ 24 and 0 ≤ v ≤ 9. What is the probability that x² + ux + v² = 0 has a real solution? Give a reduced fraction.",
        "hint": "The discriminant condition u² − 4v² ≥ 0 with u, v ≥ 0 means u ≥ 2v. Compare areas in the rectangle.",
        "working": "Real root: u² ≥ 4v² → u ≥ 2v (u, v ≥ 0)\nRegion v ≤ u/2: triangle for 0 ≤ u ≤ 18 gives ½·18·9 = 81; rectangle for 18 ≤ u ≤ 24 gives 6·9 = 54\nTotal 135 out of 24·9 = 216\nProbability = 135/216 = 5/8"
      },
      "zh-Hans": {
        "prompt": "实数 u、v 独立且均匀随机地选取，0 ≤ u ≤ 24，0 ≤ v ≤ 9。求方程 x² + ux + v² = 0 有实数解的概率（以最简分数表示）。",
        "hint": "判别式条件 u² − 4v² ≥ 0，结合 u、v ≥ 0 即 u ≥ 2v。在矩形内比较面积。",
        "working": "有实根：u² ≥ 4v² → u ≥ 2v（u、v ≥ 0）\nv ≤ u/2 的区域：0 ≤ u ≤ 18 为三角形 ½·18·9 = 81；18 ≤ u ≤ 24 为矩形 6·9 = 54\n合计 135，矩形总面积 24·9 = 216\n概率 = 135/216 = 5/8"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "answer": "181",
    "version": {
      "ko": {
        "prompt": "2×3 격자의 6개 칸을 각각 빨강, 하양, 파랑 중 한 색으로 칠한다. 변을 공유하는 두 칸 중 하나가 빨강이고 다른 하나가 파랑인 경우가 없도록 칠하는 방법은 모두 몇 가지인가?",
        "hint": "열 단위로 생각하세요. 한 열(위, 아래)에 올 수 있는 상태는 빨강-파랑 인접이 없는 7가지이고, 인접한 두 열의 호환 여부를 셉니다.",
        "working": "한 열의 상태 7개: WW, WR, WB, RW, BW, RR, BB\n각 상태와 호환되는 다음 열 상태 수: WW 7, WR 5, WB 5, RW 5, BW 5, RR 4, BB 4\n(2×2는 합 35, 2×3은 가운데 열 기준으로 제곱합)\n7² + 4·5² + 2·4² = 49 + 100 + 32 = 181"
      },
      "en": {
        "prompt": "Each of the 6 cells of a 2×3 grid is colored red, white, or blue. In how many ways can this be done so that no red cell shares a side with a blue cell?",
        "hint": "Work column by column. A column (top, bottom) has 7 allowed states (no red-blue contact); count compatible neighbouring columns.",
        "working": "Column states (7): WW, WR, WB, RW, BW, RR, BB\nNumber of compatible next-column states: WW 7, WR 5, WB 5, RW 5, BW 5, RR 4, BB 4\n(For 2×2 the sum is 35; for 2×3 sum the squares over the middle column)\n7² + 4·5² + 2·4² = 49 + 100 + 32 = 181"
      },
      "zh-Hans": {
        "prompt": "把 2×3 方格表的 6 个方格各涂成红、白、蓝三色之一。要使有公共边的两格不会一个是红色、另一个是蓝色，共有多少种涂法？",
        "hint": "逐列考虑。一列（上、下）有 7 种允许的状态（红蓝不相邻），再数相邻两列相容的情况。",
        "working": "一列的状态共 7 种：WW，WR，WB，RW，BW，RR，BB\n与各状态相容的下一列状态数：WW 7，WR 5，WB 5，RW 5，BW 5，RR 4，BB 4\n（2×2 时总和为 35；2×3 时对中间列的状态数求平方和）\n7² + 4·5² + 2·4² = 49 + 100 + 32 = 181"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "truth-tellers-and-liars",
      "linear-equation"
    ],
    "answer": "35",
    "version": {
      "ko": {
        "prompt": "100개의 문장이 있고 각각 참 또는 거짓이다. k번째 문장은 「이 목록에서 거짓인 문장은 적어도 k + 30개이다」이다 (k = 1, 2, …, 100). 참인 문장은 몇 개인가?",
        "hint": "거짓 문장 수를 F라 하면, k번째 문장이 참일 조건은 k ≤ F − 30 입니다. 참인 문장은 앞쪽 k들입니다.",
        "working": "참인 문장 수를 T, 거짓인 문장 수를 F라 하면 T + F = 100이다.\nk번째 문장이 참 ⇔ F ≥ k + 30 ⇔ k ≤ F − 30. 문장 번호는 1부터 100까지이므로 참인 문장 수는 T = max(0, F − 30)이다.\nF < 30인 경우: F − 30 < 0이므로 T = 0이고 F = 100이 되어 F < 30에 모순이다. 따라서 F ≥ 30이다.\nF ≥ 30이면 T = F − 30이므로 F = T + 30이다.\nT + F = 100 → T + (T + 30) = 100 → 2T + 30 = 100 → T = 35\n검산: F = 65. 35번째 문장: 65 ≥ 65 참, 36번째 문장: 65 ≥ 66 거짓 ✓\n참인 문장은 35개"
      },
      "en": {
        "prompt": "A list has 100 statements, each true or false. The k-th statement says \"The number of false statements in this list is at least k + 30\" (k = 1, …, 100). How many statements are true?",
        "hint": "Let F be the number of false statements. Statement k is true exactly when k ≤ F − 30, so the true ones are the first few.",
        "working": "Let T be the number of true statements and F the number of false ones, so T + F = 100.\nStatement k is true ⇔ F ≥ k + 30 ⇔ k ≤ F − 30. The indices run only from 1 to 100, so T = max(0, F − 30).\nCase F < 30: then F − 30 < 0, so T = 0 and F = 100, which contradicts F < 30. Hence F ≥ 30.\nWhen F ≥ 30, T = F − 30, so F = T + 30.\nT + F = 100 → T + (T + 30) = 100 → 2T + 30 = 100 → T = 35\nCheck: F = 65. Statement 35: 65 ≥ 65 is true; statement 36: 65 ≥ 66 is false ✓\nThere are 35 true statements"
      },
      "zh-Hans": {
        "prompt": "一份清单有 100 条陈述，每条不是真就是假。第 k 条陈述是：“此清单中假陈述的数目至少为 k + 30”（k = 1，…，100）。其中有多少条是真的？",
        "hint": "设假陈述数为 F。第 k 条为真当且仅当 k ≤ F − 30，所以真的是前面若干条。",
        "working": "设真陈述数为 T，假陈述数为 F，则 T + F = 100。\n第 k 条为真 ⇔ F ≥ k + 30 ⇔ k ≤ F − 30。编号只从 1 到 100，所以 T = max(0, F − 30)。\n若 F < 30：则 F − 30 < 0，故 T = 0，F = 100，与 F < 30 矛盾。因此 F ≥ 30。\n当 F ≥ 30 时，T = F − 30，即 F = T + 30。\nT + F = 100 → T + (T + 30) = 100 → 2T + 30 = 100 → T = 35\n验算：F = 65。第 35 条：65 ≥ 65 为真；第 36 条：65 ≥ 66 为假 ✓\n真陈述共 35 条"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "factorial",
      "prime-factorization",
      "divisibility"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "150!이 1125ⁿ의 배수가 아니게 되는 가장 작은 양의 정수 n을 구하시오.",
        "hint": "1125 = 3²·5³ 입니다. 르장드르 공식으로 150!에 들어 있는 3과 5의 지수를 구하세요.",
        "working": "1125 = 3²·5³\n5의 지수: 30 + 6 + 1 = 37, 3의 지수: 50 + 16 + 5 + 1 = 72\n필요 조건: 3n ≤ 37 → n ≤ 12, 2n ≤ 72 → n ≤ 36\nn = 12까지는 배수이고 n = 13이면 5³ˣ¹³ = 5³⁹ > 5³⁷ 이므로 배수가 아님 → 13"
      },
      "en": {
        "prompt": "Find the least positive integer n such that 150! is not a multiple of 1125ⁿ.",
        "hint": "1125 = 3²·5³. Use Legendre's formula for the exponents of 3 and 5 in 150!.",
        "working": "1125 = 3²·5³\nExponent of 5: 30 + 6 + 1 = 37; exponent of 3: 50 + 16 + 5 + 1 = 72\nNeed 3n ≤ 37 → n ≤ 12, and 2n ≤ 72 → n ≤ 36\nn = 12 works; n = 13 needs 5³⁹ > 5³⁷, so it fails → 13"
      },
      "zh-Hans": {
        "prompt": "求最小的正整数 n，使 150! 不是 1125ⁿ 的倍数。",
        "hint": "1125 = 3²·5³。用勒让德公式求 150! 中 3 和 5 的指数。",
        "working": "1125 = 3²·5³\n5 的指数：30 + 6 + 1 = 37；3 的指数：50 + 16 + 5 + 1 = 72\n需要 3n ≤ 37 → n ≤ 12，且 2n ≤ 72 → n ≤ 36\nn = 12 时成立；n = 13 需要 5³⁹ > 5³⁷，不成立 → 13"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "recursive-probability",
      "sampling-with-replacement"
    ],
    "answer": "21/79",
    "version": {
      "ko": {
        "prompt": "항아리에 흰 구슬 7개와 검은 구슬 3개가 있다. 하나와 둘이 번갈아 구슬을 하나씩 뽑고 매번 다시 넣는다. 하나가 흰 구슬을 뽑으면 하나가 이기고, 둘이 검은 구슬을 뽑으면 둘이 이긴다. 그렇지 않으면 다음 사람 차례로 넘어간다. 둘이 결국 이길 확률이 하나가 먼저 시작할 때 A, 둘이 먼저 시작할 때 B이다. B − A를 기약분수로 구하시오.",
        "hint": "먼저 시작하는 사람이 실패하면 상대가 먼저 시작하는 같은 게임이 됩니다. A와 B를 서로 연결하는 식을 세우세요.",
        "working": "A = (3/10)·B (하나가 실패 → 둘이 먼저 시작)\nB = 3/10 + (7/10)·A (둘이 실패하면 하나가 먼저)\nB = 3/10 + (21/100)B → B = (3/10)/(79/100) = 30/79, A = 9/79\nB − A = 21/79"
      },
      "en": {
        "prompt": "A jar has 7 white marbles and 3 black marbles. Ana and Ben take turns drawing one marble at random, replacing it each time. If Ana draws white she wins; if Ben draws black he wins; otherwise play continues with the other player. The probability that Ben eventually wins is A when Ana goes first and B when Ben goes first. Find B − A as a reduced fraction.",
        "hint": "If the first player fails, the game restarts with the other player going first. Set up equations linking A and B.",
        "working": "A = (3/10)·B (Ana fails, then Ben starts)\nB = 3/10 + (7/10)·A (Ben fails, then Ana starts)\nB = 3/10 + (21/100)B → B = (3/10)/(79/100) = 30/79, A = 9/79\nB − A = 21/79"
      },
      "zh-Hans": {
        "prompt": "罐子里有 7 颗白弹珠和 3 颗黑弹珠。小安和小邦轮流随机抽取一颗弹珠，每次抽后放回。小安抽到白弹珠就获胜；小邦抽到黑弹珠就获胜；否则轮到对方。小邦最终获胜的概率，在小安先抽时为 A，在小邦先抽时为 B。求 B − A（以最简分数表示）。",
        "hint": "先抽的人失败后，游戏变成对方先抽的同样游戏。列出联系 A 与 B 的方程。",
        "working": "A = (3/10)·B（小安失败，然后小邦先抽）\nB = 3/10 + (7/10)·A（小邦失败，然后小安先抽）\nB = 3/10 + (21/100)B → B = (3/10)/(79/100) = 30/79，A = 9/79\nB − A = 21/79"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "modular-arithmetic",
      "casework",
      "multiplication-principle"
    ],
    "answer": "170",
    "version": {
      "ko": {
        "prompt": "세 사람이 각각 1부터 8까지의 정수 하나를 받는다(서로 같아도 된다). 세 수의 합이 3의 배수가 되도록 수를 나누어 주는 방법은 모두 몇 가지인가? (사람은 구별한다.)",
        "hint": "1~8을 3으로 나눈 나머지별로 개수를 세고, 나머지의 합이 0 (mod 3)이 되는 경우를 나누세요.",
        "working": "나머지 0: {3,6} 2개, 나머지 1: {1,4,7} 3개, 나머지 2: {2,5,8} 3개\n세 나머지가 모두 같을 때: 2³ + 3³ + 3³ = 62\n세 나머지가 모두 다를 때: 3! × 2 × 3 × 3 = 108\n합 = 62 + 108 = 170 (다른 나머지 조합은 합이 3의 배수가 아님)"
      },
      "en": {
        "prompt": "Three people each receive an integer from 1 through 8, not necessarily distinct. In how many ways can the numbers be given so that their sum is divisible by 3? (The people are distinguishable.)",
        "hint": "Count the numbers 1–8 by remainder mod 3, then split by which remainder triples sum to 0 mod 3.",
        "working": "Remainder 0: {3,6} → 2; remainder 1: {1,4,7} → 3; remainder 2: {2,5,8} → 3\nAll three remainders equal: 2³ + 3³ + 3³ = 62\nAll three remainders different: 3! × 2 × 3 × 3 = 108\nTotal = 62 + 108 = 170 (other remainder patterns do not sum to a multiple of 3)"
      },
      "zh-Hans": {
        "prompt": "三个人各获得一个 1 到 8 的整数（可以相同）。要使三个数之和是 3 的倍数，共有多少种分配方式？（三人互相区分。）",
        "hint": "按除以 3 的余数统计 1~8 中各类数的个数，再分类讨论余数之和为 0 (mod 3) 的情形。",
        "working": "余数 0：{3,6} 共 2 个；余数 1：{1,4,7} 共 3 个；余数 2：{2,5,8} 共 3 个\n三个余数全相同：2³ + 3³ + 3³ = 62\n三个余数互不相同：3! × 2 × 3 × 3 = 108\n合计 62 + 108 = 170（其他余数组合之和不是 3 的倍数）"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "tangent-circles",
      "pythagorean-theorem"
    ],
    "answer": "29/10",
    "version": {
      "ko": {
        "prompt": "직사각형 ABCD에서 AB = 10, BC = 4이다. 직사각형 안에 반지름이 같은 두 반원이 있다. 첫 번째 반원은 AB 위의 점 E에 대해 지름이 AE이고, 두 번째 반원은 CD 위의 점 F에 대해 지름이 CF이며, 두 반원은 서로 접한다. 반원의 반지름을 기약분수로 구하시오.",
        "hint": "A를 원점으로 두면 두 반원의 중심은 (r, 0)과 (10 − r, 4)입니다. 외접하므로 중심 사이의 거리는 2r입니다.",
        "working": "중심: (r, 0), (10 − r, 4)\n거리² = (10 − 2r)² + 4² = (2r)²\n100 − 40r + 4r² + 16 = 4r² → 40r = 116\nr = 29/10 (검산: r ≤ 4이고 접점이 두 반원의 호 위에 있음)"
      },
      "en": {
        "prompt": "In rectangle ABCD, AB = 10 and BC = 4. Inside it are two congruent semicircles: the first has diameter AE with E on AB, the second has diameter CF with F on CD, and the two semicircles are tangent to each other. Find their radius as a reduced fraction.",
        "hint": "Put A at the origin; the centers are (r, 0) and (10 − r, 4). Tangent externally, so the distance between centers is 2r.",
        "working": "Centers: (r, 0) and (10 − r, 4)\nDistance² = (10 − 2r)² + 4² = (2r)²\n100 − 40r + 4r² + 16 = 4r² → 40r = 116\nr = 29/10 (check: r ≤ 4 and the contact point lies on both arcs)"
      },
      "zh-Hans": {
        "prompt": "矩形 ABCD 中，AB = 10，BC = 4。矩形内有两个全等的半圆：第一个以 AE 为直径（E 在 AB 上），第二个以 CF 为直径（F 在 CD 上），两个半圆互相相切。求半圆的半径（以最简分数表示）。",
        "hint": "把 A 取为原点，两个圆心为 (r, 0) 和 (10 − r, 4)。两圆外切，所以圆心距为 2r。",
        "working": "圆心：(r, 0)，(10 − r, 4)\n距离² = (10 − 2r)² + 4² = (2r)²\n100 − 40r + 4r² + 16 = 4r² → 40r = 116\nr = 29/10（验算：r ≤ 4，且切点在两条弧上）"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "lattice-paths",
      "multiplication-principle"
    ],
    "answer": "286",
    "version": {
      "ko": {
        "prompt": "격자점 (0, 0)에서 (7, 5)까지 한 번에 오른쪽 1칸 또는 위쪽 1칸씩만 움직이는 최단 경로 중, 점 (3, 2)와 점 (5, 3)을 모두 지나지 않는 경로는 몇 가지인가?",
        "hint": "전체 경로 수에서 (3,2)를 지나는 경로와 (5,3)을 지나는 경로를 빼되, 두 점을 모두 지나는 경로는 한 번만 빼야 합니다.",
        "working": "전체 = C(12,5) = 792\n(3,2) 통과: C(5,2)·C(7,3) = 10·35 = 350\n(5,3) 통과: C(8,3)·C(4,2) = 56·6 = 336, 둘 다: 10·3·6 = 180\n지나는 경로 = 350 + 336 − 180 = 506, 답 = 792 − 506 = 286"
      },
      "en": {
        "prompt": "A path goes from lattice point (0, 0) to (7, 5) using only steps of one unit right or one unit up. How many such paths avoid both (3, 2) and (5, 3)?",
        "hint": "Subtract paths through (3,2) and paths through (5,3) from the total, adding back paths through both once.",
        "working": "Total = C(12,5) = 792\nThrough (3,2): C(5,2)·C(7,3) = 10·35 = 350\nThrough (5,3): C(8,3)·C(4,2) = 56·6 = 336; through both: 10·3·6 = 180\nBad paths = 350 + 336 − 180 = 506, answer = 792 − 506 = 286"
      },
      "zh-Hans": {
        "prompt": "从格点 (0, 0) 到 (7, 5)，每步只能向右走 1 个单位或向上走 1 个单位。有多少条这样的路径既不经过 (3, 2) 也不经过 (5, 3)？",
        "hint": "从总数中减去经过 (3,2) 的路径和经过 (5,3) 的路径，同时经过两点的路径要加回一次。",
        "working": "总数 = C(12,5) = 792\n经过 (3,2)：C(5,2)·C(7,3) = 10·35 = 350\n经过 (5,3)：C(8,3)·C(4,2) = 56·6 = 336；两点都经过：10·3·6 = 180\n不合要求的路径 = 350 + 336 − 180 = 506，答案 = 792 − 506 = 286"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "expected-value",
      "binomial-probability",
      "complementary-probability"
    ],
    "answer": "201/128",
    "version": {
      "ko": {
        "prompt": "정육면체의 8개 꼭짓점을 각각 서로 독립적으로 빨강, 노랑, 초록, 파랑 중 하나로 같은 확률로 칠한다. 파란 꼭짓점이 2개 이상 있는 면의 개수의 기댓값을 기약분수로 구하시오.",
        "hint": "기댓값의 선형성을 쓰세요. 한 면(꼭짓점 4개)에 파란색이 2개 이상일 확률은 1에서 0개 또는 1개일 확률을 뺀 값입니다.",
        "working": "각 꼭짓점이 파랑일 확률 1/4\n한 면에서 파랑 0개: (3/4)⁴ = 81/256, 1개: 4·(1/4)(3/4)³ = 108/256\n2개 이상 = 1 − 189/256 = 67/256\n면 6개이므로 기댓값 = 6·67/256 = 201/128"
      },
      "en": {
        "prompt": "Each of the 8 vertices of a cube is independently colored red, yellow, green, or blue, with equal probability. What is the expected number of faces that have at least two blue vertices? Give a reduced fraction.",
        "hint": "Use linearity of expectation. For one face (4 vertices), P(at least 2 blue) = 1 − P(0 blue) − P(1 blue).",
        "working": "Each vertex is blue with probability 1/4\nOne face: 0 blue = (3/4)⁴ = 81/256, 1 blue = 4·(1/4)(3/4)³ = 108/256\nAt least 2 blue = 1 − 189/256 = 67/256\nSix faces: expected value = 6·67/256 = 201/128"
      },
      "zh-Hans": {
        "prompt": "立方体的 8 个顶点各自独立地等可能涂成红、黄、绿、蓝四色之一。求至少有两个蓝色顶点的面的个数的期望值（以最简分数表示）。",
        "hint": "利用期望的线性性。对一个面（4 个顶点），P(至少 2 个蓝) = 1 − P(0 个蓝) − P(1 个蓝)。",
        "working": "每个顶点为蓝色的概率为 1/4\n一个面：0 个蓝 = (3/4)⁴ = 81/256，1 个蓝 = 4·(1/4)(3/4)³ = 108/256\n至少 2 个蓝 = 1 − 189/256 = 67/256\n共 6 个面，期望 = 6·67/256 = 201/128"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "recursion",
      "induction"
    ],
    "answer": "19/2",
    "version": {
      "ko": {
        "prompt": "세 수 4, 7, 13으로 시작하여 이후의 각 항이 바로 앞 세 항의 평균이 되도록 수열을 만든다. 항이 계속 진행될수록 수열은 하나의 값 L에 한없이 가까워진다. L을 구하시오.",
        "hint": "연속한 세 항 a, b, c에 대해 a + 2b + 3c 가 항상 같은 값으로 유지됨을 보이세요.",
        "working": "연속한 세 항 (a, b, c) → 다음 항 d = (a+b+c)/3\nb + 2c + 3d = b + 2c + a + b + c = a + 2b + 3c → 값이 변하지 않음 (귀납)\n초기값: 4 + 2·7 + 3·13 = 57\n수렴하면 세 항이 모두 L이므로 6L = 57, L = 19/2"
      },
      "en": {
        "prompt": "A sequence starts with 4, 7, 13 and each later term is the average of the previous three terms. The terms get closer and closer to a single value L. Find L.",
        "hint": "Show that for consecutive terms a, b, c the quantity a + 2b + 3c never changes.",
        "working": "For consecutive terms (a, b, c) the next term is d = (a+b+c)/3\nb + 2c + 3d = b + 2c + a + b + c = a + 2b + 3c, so it is invariant (induction)\nInitial value: 4 + 2·7 + 3·13 = 57\nIn the limit all three terms equal L, so 6L = 57 and L = 19/2"
      },
      "zh-Hans": {
        "prompt": "数列以 4、7、13 开头，之后每一项都是前三项的平均数。随着项数增大，各项越来越接近同一个值 L。求 L。",
        "hint": "证明对连续三项 a、b、c，a + 2b + 3c 的值始终不变。",
        "working": "连续三项 (a, b, c)，下一项 d = (a+b+c)/3\nb + 2c + 3d = b + 2c + a + b + c = a + 2b + 3c，所以该量不变（归纳）\n初始值：4 + 2·7 + 3·13 = 57\n极限时三项都等于 L，故 6L = 57，L = 19/2"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "area-decomposition",
      "special-right-triangle",
      "transformation"
    ],
    "answer": "33",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 직사각형 R의 꼭짓점은 (0,0), (7,0), (7,3), (0,3)이다. R을 점 (2,1)을 중심으로 반시계 방향으로 90° 회전한 도형을 R′이라 하자. R과 R′을 합친 도형의 넓이를 구하시오.",
        "hint": "회전은 넓이를 보존합니다. R′의 x, y 범위를 구해 R과 겹치는 직사각형의 넓이를 빼세요.",
        "working": "회전 (x,y) → (3 − y, x − 1)\nR′은 0 ≤ x ≤ 3, −1 ≤ y ≤ 6인 직사각형 (3 × 7, 넓이 21)\n겹치는 부분: 0 ≤ x ≤ 3, 0 ≤ y ≤ 3 → 넓이 9\n합친 넓이 = 21 + 21 − 9 = 33"
      },
      "en": {
        "prompt": "In the coordinate plane, rectangle R has vertices (0,0), (7,0), (7,3), (0,3). Let R′ be the image of R after rotating 90° counterclockwise about the point (2,1). Find the area of the union of R and R′.",
        "hint": "Rotation preserves area. Find the x- and y-ranges of R′ and subtract the area of the overlap rectangle.",
        "working": "The rotation sends (x,y) → (3 − y, x − 1)\nR′ is the rectangle 0 ≤ x ≤ 3, −1 ≤ y ≤ 6 (3 × 7, area 21)\nOverlap: 0 ≤ x ≤ 3, 0 ≤ y ≤ 3, area 9\nUnion = 21 + 21 − 9 = 33"
      },
      "zh-Hans": {
        "prompt": "在平面直角坐标系中，矩形 R 的顶点为 (0,0)、(7,0)、(7,3)、(0,3)。将 R 绕点 (2,1) 逆时针旋转 90° 得到 R′。求 R 与 R′ 的并集的面积。",
        "hint": "旋转不改变面积。求出 R′ 的 x、y 范围，再减去重叠矩形的面积。",
        "working": "旋转把 (x,y) 变为 (3 − y, x − 1)\nR′ 是矩形 0 ≤ x ≤ 3，−1 ≤ y ≤ 6（3 × 7，面积 21）\n重叠部分：0 ≤ x ≤ 3，0 ≤ y ≤ 3，面积 9\n并集面积 = 21 + 21 − 9 = 33"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2026 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
