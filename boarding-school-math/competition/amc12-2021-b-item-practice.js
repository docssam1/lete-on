// GFIELD-authored, item-specific analogous practice linked to 2021 AMC 12B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "4",
    "tags": [
      "absolute-value",
      "estimation"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x가 |x-3| ≤ 1/100을 만족한다. 모든 가능한 x에 대하여 N ≤ 20을 (x+1)로 나눈 값이 성립하도록 하는 가장 큰 정수 N을 구하여라.",
        "hint": "절댓값 조건으로 x의 범위를 구한 뒤, 감소하는 역수식의 하한을 살펴보세요.",
        "working": "1. |x-3| ≤ 1/100이므로 299/100 ≤ x ≤ 301/100이고, 따라서 399/100 ≤ x+1 ≤ 401/100이다.\n2. x+1은 양수이므로 20을 x+1로 나눈 값은 x가 클수록 작다. 따라서 최솟값은 x=301/100일 때의 2000/401이다.\n3. 4×401=1604<2000이고 5×401=2005>2000이므로 4<2000/401<5이다. 따라서 가장 큰 정수 N은 4이다."
      },
      "en": {
        "prompt": "A real number x satisfies |x-3| ≤ 1/100. Find the greatest integer N such that, for every such x, N is less than or equal to 20 divided by (x+1).",
        "hint": "Use the interval forced by the absolute-value condition, then bound the decreasing reciprocal expression.",
        "working": "1. From |x-3| ≤ 1/100, we get 299/100 ≤ x ≤ 301/100, so 399/100 ≤ x+1 ≤ 401/100.\n2. Since x+1 is positive, 20 divided by x+1 decreases as x increases. Its minimum is 2000/401 at x=301/100.\n3. Since 4×401=1604<2000 and 5×401=2005>2000, the minimum lies between 4 and 5. The greatest possible integer N is 4."
      },
      "zh-Hans": {
        "prompt": "实数x满足|x-3| ≤ 1/100。求最大的整数N，使得对每个满足条件的x，N都不大于20除以(x+1)。",
        "hint": "先由绝对值条件确定x的范围，再估计这个递减倒数式的下界。",
        "working": "1. 由|x-3| ≤ 1/100，得299/100 ≤ x ≤ 301/100，因此399/100 ≤ x+1 ≤ 401/100。\n2. 因为 x+1 为正数，20 除以 x+1 的值随 x 增大而减小。当 x=301/100 时，最小值为 2000/401。\n3. 4×401=1604<2000，且 5×401=2005>2000，所以 4<2000/401<5。最大的整数 N 为 4。"
      }
    }
  },
  {
    "number": 2,
    "answer": "216",
    "tags": [
      "basic-counting",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "숫자 1, 2, 3, 4, 5, 6, 7 중 서로 다른 숫자 네 개를 배열하여 네 자리 양의 정수를 만든다. 이 수가 짝수이고 홀수 숫자를 정확히 두 개 포함할 때, 만들 수 있는 수는 모두 몇 개인가?",
        "hint": "먼저 일의 자리의 짝수를 정하고, 앞의 세 자리에서 홀수가 놓일 자리를 세세요.",
        "working": "1. 짝수가 되려면 일의 자리는 2, 4, 6 중 하나여야 하므로 3가지 선택이 있다.\n2. 앞의 세 자리 중 홀수 숫자가 들어갈 두 자리를 고르는 방법은 3가지이다.\n3. 그 두 자리에 서로 다른 홀수를 넣는 방법은 4×3가지이고, 남은 자리에 일의 자리와 다른 짝수를 넣는 방법은 2가지이다.\n4. 따라서 경우의 수는 3×3×4×3×2=216이다."
      },
      "en": {
        "prompt": "Four distinct digits are chosen from 1, 2, 3, 4, 5, 6, 7 and arranged to form a four-digit positive integer. How many such integers are even and contain exactly two odd digits?",
        "hint": "Choose the even units digit first, then count the positions for the odd digits among the first three places.",
        "working": "1. The units digit must be 2, 4, or 6, giving 3 choices.\n2. There are 3 ways to choose which two of the first three positions hold odd digits.\n3. The two positions can be filled with distinct odd digits in 4×3 ways. The remaining position can be filled with an even digit other than the units digit in 2 ways.\n4. The total is 3×3×4×3×2=216."
      },
      "zh-Hans": {
        "prompt": "从数字1、2、3、4、5、6、7中选出四个不同的数字并排列，组成一个四位正整数。若这个数是偶数，且恰有两个奇数数字，有多少个这样的数？",
        "hint": "先选定个位上的偶数，再数前三位中放置奇数的位置。",
        "working": "1. 个位必须是2、4、6之一，因此有3种选择。\n2. 前三位中选出两个位置放奇数，有3种选法。\n3. 两个位置依次填入不同奇数，有4×3种方法；剩下的位置填入一个不同于个位的偶数，有2种方法。\n4. 总数为3×3×4×3×2=216。"
      }
    }
  },
  {
    "number": 3,
    "answer": "37",
    "tags": [
      "continued-fraction",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "유한 연분수 x=[2; 3, 1, 2, 3]을 생각하자. 이는 t=3에서 시작하여 차례로 t를 2+1/t, 1+1/t, 3+1/t, 2+1/t로 바꾸어 얻는 값이다. x를 서로소인 양의 정수 p, q에 대하여 기약분수 p/q로 나타낼 때 q를 구하여라.",
        "hint": "가장 안쪽에서 시작해 바깥쪽으로 계산하세요. 각 단계는 a+1/t 꼴입니다.",
        "working": "1. 안쪽부터 계산하면 2+1/3=7/3이다.\n2. 다음 단계는 1+1/(7/3)=10/7이다.\n3. 그다음 단계는 3+1/(10/7)=37/10이다.\n4. 마지막으로 x=2+1/(37/10)=84/37이다.\n5. 유클리드 호제법에서 84=2×37+10, 37=3×10+7, 10=1×7+3, 7=2×3+1이므로 84와 37은 서로소이다. 따라서 q=37이다."
      },
      "en": {
        "prompt": "Let x be the finite continued fraction [2; 3, 1, 2, 3]. It is obtained by starting with t=3 and successively replacing t by 2+1/t, then 1+1/t, then 3+1/t, and then 2+1/t. Write x=p/q in lowest terms, where p and q are positive integers. Find q.",
        "hint": "Evaluate from the innermost value outward; each step has the form a+1/t.",
        "working": "1. Starting at the innermost step, 2+1/3=7/3.\n2. The next step gives 1+1/(7/3)=10/7.\n3. The following step gives 3+1/(10/7)=37/10.\n4. Finally, x=2+1/(37/10)=84/37.\n5. The Euclidean algorithm gives 84=2×37+10, 37=3×10+7, 10=1×7+3, and 7=2×3+1, so 84 and 37 are relatively prime. Hence q=37."
      },
      "zh-Hans": {
        "prompt": "令x为有限连分数[2; 3, 1, 2, 3]。其定义是：从t=3开始，依次把t替换为2+1/t、1+1/t、3+1/t、2+1/t。将x写成最简分数p/q，其中p和q均为正整数。求q。",
        "hint": "从最里面开始向外计算；每一步都形如a+1/t。",
        "working": "1. 从最里面的一步开始计算：2+1/3=7/3。\n2. 下一步得到1+1/(7/3)=10/7。\n3. 再下一步得到3+1/(10/7)=37/10。\n4. 最后，x=2+1/(37/10)=84/37。\n5. 欧几里得算法给出84=2×37+10、37=3×10+7、10=1×7+3、7=2×3+1，因此84与37互质。故q=37。"
      }
    }
  },
  {
    "number": 4,
    "answer": "30",
    "tags": [
      "mean",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "A반 학생 4명과 B반 학생 6명이 퀴즈를 본다. A반 점수 평균과 B반 점수 평균의 비는 2:3이고, 학생 10명 전체의 점수 평균은 26점이다. B반 점수 평균은 몇 점인가?",
        "hint": "두 반의 평균을 각각 2k와 3k로 두고, 학생 수를 반영해 전체 평균을 구하세요.",
        "working": "1. 두 반의 평균을 각각 2k점과 3k점으로 둔다.\n2. 전체 평균을 이용하면 (4×2k+6×3k)/10=26이므로 26k=260, 따라서 k=10이다.\n3. B반의 평균은 3k=30점이다."
      },
      "en": {
        "prompt": "Four students in Group A and six students in Group B take a quiz. The ratio of Group A's mean score to Group B's mean score is 2:3, and the mean score across all ten students is 26 points. What is Group B's mean score, in points?",
        "hint": "Let the two means be 2k and 3k, then use the group sizes to form the overall mean.",
        "working": "1. Let the two group means be 2k and 3k points, respectively.\n2. The overall mean gives (4×2k+6×3k)/10=26, so 26k=260 and k=10.\n3. Group B's mean is 3k=30 points."
      },
      "zh-Hans": {
        "prompt": "A组有4名学生，B组有6名学生参加测验。A组平均分与B组平均分之比为2:3，10名学生的总平均分为26分。求B组的平均分（单位：分）。",
        "hint": "设两组的平均分分别为2k和3k，再按人数计算总平均分。",
        "working": "1. 设A组和B组的平均分分别为2k分和3k分。\n2. 根据总平均分，(4×2k+6×3k)/10=26，所以26k=260，得k=10。\n3. B组的平均分为3k=30分。"
      }
    }
  },
  {
    "number": 5,
    "answer": "-2",
    "tags": [
      "transformation",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 점 P를 직선 y=x에 대하여 대칭이동한 뒤, 원점을 중심으로 반시계 방향으로 90° 회전하고, 원점을 중심으로 배율 2로 확대한다. 마지막으로 벡터 (3,-5)만큼 평행이동했더니 Q=(-1,-7)이 되었다. P의 x좌표와 y좌표의 곱을 구하여라.",
        "hint": "평행이동부터 시작하여 각 변환을 역순으로 되돌리세요.",
        "working": "1. 마지막 평행이동을 되돌리면 그 직전 점은 (-1,-7)-(3,-5)=(-4,-2)이다.\n2. 배율 2 확대를 되돌리면 좌표를 2로 나누어 (-2,-1)을 얻는다.\n3. 반시계 방향 90° 회전을 되돌리는 시계 방향 90° 회전을 하면 (-1,2)가 된다.\n4. y=x에 대한 대칭이동은 그 자체가 역변환이므로 P=(2,-1)이다. 두 좌표의 곱은 -2이다."
      },
      "en": {
        "prompt": "In the coordinate plane, point P is reflected across the line y=x, then rotated 90° counterclockwise about the origin, then dilated by a factor of 2 centered at the origin, and finally translated by vector (3,-5). The final point is Q=(-1,-7). Find the product of the x- and y-coordinates of P.",
        "hint": "Undo each transformation in reverse order, starting with the translation.",
        "working": "1. Undoing the final translation gives the point just before it: (-1,-7)-(3,-5)=(-4,-2).\n2. Undoing the dilation means halving both coordinates, giving (-2,-1).\n3. Undoing the 90° counterclockwise rotation requires a 90° clockwise rotation, giving (-1,2).\n4. Reflection across y=x is its own inverse, so P=(2,-1). The product of its coordinates is -2."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，点P先关于直线y=x作对称变换，再以原点为中心逆时针旋转90°，接着以原点为中心放大到原来的2倍，最后沿向量(3,-5)平移，得到Q=(-1,-7)。求P的x坐标与y坐标之积。",
        "hint": "从平移开始，按相反顺序逐一撤销变换。",
        "working": "1. 撤销最后的平移，得到平移前的点：(-1,-7)-(3,-5)=(-4,-2)。\n2. 撤销放大时将两个坐标都除以2，得到(-2,-1)。\n3. 撤销逆时针旋转90°，要顺时针旋转90°，得到(-1,2)。\n4. 关于y=x的对称变换是自身的逆变换，所以P=(2,-1)。两个坐标之积为-2。"
      }
    }
  },
  {
    "number": 6,
    "answer": "6",
    "tags": [
      "cone",
      "cylinder",
      "volume"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 6이고 높이가 8인 원뿔형 용기에 물을 가득 채운 뒤, 반지름이 4인 빈 원기둥형 용기에 전부 옮겼다. 물이 넘치지 않고 원기둥 바닥에 고르게 차 있을 때, 물의 높이는 얼마인가?",
        "hint": "원뿔과 원기둥의 부피를 같게 두세요.",
        "working": "1. 원뿔에 든 물의 부피는 원뿔 부피 공식에 따라 π × 6² × 8 ÷ 3 = 96π이다.\n2. 원기둥의 밑넓이는 π × 4² = 16π이다.\n3. 원기둥 속 물의 높이를 h라 하면 16πh = 96π이므로 h = 6이다."
      },
      "en": {
        "prompt": "A right circular cone with radius 6 and height 8 is full of water. All the water is poured into an empty right circular cylinder with radius 4. No water spills, and the water fills the cylinder evenly from the bottom. How deep is the water?",
        "hint": "Set the cone's volume equal to the cylinder's volume.",
        "working": "1. The cone holds one third of π × 6² × 8, which is 96π.\n2. The cylinder's base area is π × 4² = 16π.\n3. If the water depth is h, then 16πh = 96π, so h = 6."
      },
      "zh-Hans": {
        "prompt": "一个半径为6、高为8的直圆锥形容器装满了水。将水全部倒入一个半径为4的空直圆柱形容器中。水没有溢出，并从圆柱底部均匀上升。水深是多少？",
        "hint": "令圆锥的体积等于圆柱中水的体积。",
        "working": "1. 圆锥中水的体积是π × 6² × 8的三分之一，即96π。\n2. 圆柱的底面积是π × 4² = 16π。\n3. 设水深为h，则16πh = 96π，所以h = 6。"
      }
    }
  },
  {
    "number": 7,
    "answer": "20",
    "tags": [
      "prime-factorization",
      "sum-of-factors"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n이 서로 다른 소수 p, q에 대해 n = p²q이고 p < q라고 하자. n의 모든 양의 약수의 합이 42일 때, n을 구하여라.",
        "hint": "n의 약수의 합을 p와 q로 나타내세요.",
        "working": "1. n = p²q이고 p와 q는 서로 다른 소수이므로 약수의 합은 (1 + p + p²)(1 + q)이다. 따라서 (p² + p + 1)(q + 1) = 42이다.\n2. p = 3이면 p² + p + 1 = 13이고, p = 5이면 31인데, 둘 다 42의 약수가 아니다.\n3. p ≥ 7이면 p² + p + 1 ≥ 57이므로 42를 나눌 수 없다. 따라서 p = 2이다.\n4. 그러면 7(q + 1) = 42이므로 q = 5이고, n = 2² × 5 = 20이다."
      },
      "en": {
        "prompt": "A positive integer n has the form n = p²q, where p and q are distinct primes and p < q. The sum of all positive divisors of n is 42. Find n.",
        "hint": "Write the sum of the divisors in terms of p and q.",
        "working": "1. Since n = p²q with distinct primes p and q, its divisor sum is (1 + p + p²)(1 + q). Thus (p² + p + 1)(q + 1) = 42.\n2. If p = 3, then p² + p + 1 = 13; if p = 5, it is 31. Neither divides 42.\n3. If p ≥ 7, then p² + p + 1 ≥ 57, so it cannot divide 42. Hence p = 2.\n4. Then 7(q + 1) = 42, so q = 5 and n = 2² × 5 = 20."
      },
      "zh-Hans": {
        "prompt": "正整数n满足n = p²q，其中p和q是不同的素数，且p < q。n的所有正因数之和为42。求n。",
        "hint": "用p和q表示因数之和。",
        "working": "1. 因为n = p²q，且p、q是不同的素数，所以因数之和为(1 + p + p²)(1 + q)。因此(p² + p + 1)(q + 1) = 42。\n2. 若p = 3，则p² + p + 1 = 13；若p = 5，则为31。它们都不是42的因数。\n3. 若p ≥ 7，则p² + p + 1 ≥ 57，不可能是42的因数。因此p = 2。\n4. 于是7(q + 1) = 42，得q = 5，所以n = 2² × 5 = 20。"
      }
    }
  },
  {
    "number": 8,
    "answer": "23",
    "tags": [
      "chord",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 17인 원에 길이가 각각 30, 16인 두 평행한 현이 있다. 두 현은 원의 중심을 기준으로 서로 반대쪽에 놓여 있다. 두 현 사이의 거리를 구하여라.",
        "hint": "중심에서 현에 내린 수선은 현을 이등분합니다.",
        "working": "1. 중심에서 각 현에 내린 수선은 현을 이등분하므로, 반쪽 현의 길이는 각각 15와 8이다.\n2. 피타고라스 정리를 쓰면 길이 30인 현까지의 중심 거리는 √(17² − 15²) = 8이다.\n3. 길이 16인 현까지의 중심 거리는 √(17² − 8²) = 15이다.\n4. 두 현은 중심의 서로 반대쪽에 있으므로 두 현 사이의 거리는 8 + 15 = 23이다."
      },
      "en": {
        "prompt": "A circle of radius 17 has two parallel chords of lengths 30 and 16. The chords lie on opposite sides of the center. Find the distance between the chords.",
        "hint": "A perpendicular from the center to a chord bisects the chord.",
        "working": "1. The perpendicular from the center to each chord bisects it, so the half-chord lengths are 15 and 8.\n2. By the Pythagorean theorem, the center's distance from the chord of length 30 is √(17² − 15²) = 8.\n3. Its distance from the chord of length 16 is √(17² − 8²) = 15.\n4. Since the chords are on opposite sides of the center, their separation is 8 + 15 = 23."
      },
      "zh-Hans": {
        "prompt": "一个半径为17的圆有两条平行弦，长度分别为30和16。圆心位于两条弦之间。求两弦之间的距离。",
        "hint": "圆心到弦的垂线平分这条弦。",
        "working": "1. 圆心到每条弦的垂线会平分该弦，因此两条弦的半弦长分别为15和8。\n2. 根据勾股定理，圆心到长为30的弦的距离是√(17² − 15²) = 8。\n3. 圆心到长为16的弦的距离是√(17² − 8²) = 15。\n4. 圆心位于两弦之间，所以两弦间的距离是8 + 15 = 23。"
      }
    }
  },
  {
    "number": 9,
    "answer": "5/2",
    "tags": [
      "logarithm",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x > 0, x ≠ 1이 log₂x + logₓ2 = 5/2를 만족한다. 이 방정식의 모든 실수해 x에 대해 log₂x의 값들을 더한 결과를 구하여라.",
        "hint": "t = log₂x로 놓고, 밑을 바꾼 로그의 역수 관계를 쓰세요.",
        "working": "1. t = log₂x로 놓으면 t ≠ 0이고, logₓ2 = 1/t이다.\n2. 따라서 t + 1/t = 5/2이다. 양변에 2t를 곱하면 2t² − 5t + 2 = 0이다.\n3. 인수분해하면 (2t − 1)(t − 2) = 0이므로 t = 1/2 또는 t = 2이다. 두 값 모두 각각 x = √2, x = 4에 대응하며 조건을 만족한다.\n4. 구하는 합은 t의 두 값의 합이므로 1/2 + 2 = 5/2이다."
      },
      "en": {
        "prompt": "A real number x, with x > 0 and x ≠ 1, satisfies log₂x + logₓ2 = 5/2. Find the sum of the values of log₂x over all real solutions x.",
        "hint": "Let t = log₂x and use the reciprocal relationship between the two logarithms.",
        "working": "1. Let t = log₂x. Then t ≠ 0 and logₓ2 = 1/t.\n2. Thus t + 1/t = 5/2. Multiplying by 2t gives 2t² − 5t + 2 = 0.\n3. Factoring gives (2t − 1)(t − 2) = 0, so t = 1/2 or t = 2. These correspond to x = √2 and x = 4, both of which satisfy the domain conditions.\n4. The requested sum is the sum of the two t-values: 1/2 + 2 = 5/2."
      },
      "zh-Hans": {
        "prompt": "实数x满足x > 0且x ≠ 1，并且log₂x + logₓ2 = 5/2。求所有实数解x对应的log₂x的值之和。",
        "hint": "设t = log₂x，并利用这两个对数互为倒数的关系。",
        "working": "1. 设t = log₂x，则t ≠ 0，且logₓ2 = 1/t。\n2. 因此t + 1/t = 5/2。两边乘以2t，得2t² − 5t + 2 = 0。\n3. 因式分解得(2t − 1)(t − 2) = 0，所以t = 1/2或t = 2。这分别对应x = √2和x = 4，二者都满足定义域条件。\n4. 所求的和是两个t值之和：1/2 + 2 = 5/2。"
      }
    }
  },
  {
    "number": 10,
    "answer": "8",
    "tags": [
      "simons-favorite-factoring-trick",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 x, y, z가 x < y < z인 등차수열을 이루고 xz + x + z = 35를 만족한다. 이 등차수열의 공차를 구하여라.",
        "hint": "주어진 식에 1을 더해 곱으로 묶어 보세요.",
        "working": "1. 등차수열이므로 y = (x + z) ÷ 2이며 x + z는 짝수이다.\n2. 식의 양변에 1을 더하면 xz + x + z + 1 = 36이므로 (x + 1)(z + 1) = 36이다.\n3. x와 z가 양의 정수이고 x<z이므로 인수쌍 (x+1, z+1)은 (2, 18), (3, 12), (4, 9)로 좁혀진다. x+z가 짝수가 되려면 두 인수의 홀짝이 같아야 하므로 (2, 18)만 가능하다.\n4. 따라서 x = 1, z = 17이고 y = 9이다. 공차는 9 − 1 = 8이다."
      },
      "en": {
        "prompt": "Positive integers x, y, and z form an increasing arithmetic sequence, with x < y < z, and satisfy xz + x + z = 35. Find the common difference.",
        "hint": "Add 1 to the left-hand expression to turn it into a product.",
        "working": "1. Since the terms form an arithmetic sequence, y = (x + z) ÷ 2, so x + z is even.\n2. Adding 1 to both sides of the equation gives xz + x + z + 1 = 36, or (x + 1)(z + 1) = 36.\n3. Since x and z are positive integers and x<z, the possible factor pairs (x+1, z+1) are (2, 18), (3, 12) and (4, 9). The factors must have the same parity for x+z to be even, so only (2, 18) works.\n4. Thus x = 1, z = 17, and y = 9. The common difference is 9 − 1 = 8."
      },
      "zh-Hans": {
        "prompt": "正整数x、y、z按递增顺序组成等差数列，满足x < y < z且xz + x + z = 35。求公差。",
        "hint": "在等式左边的表达式上加1，把它配成一个乘积。",
        "working": "1. 因为三项成等差数列，所以y = (x + z) ÷ 2，故x + z是偶数。\n2. 等式两边都加1，得xz + x + z + 1 = 36，即(x + 1)(z + 1) = 36。\n3. 由于 x、z 是正整数，且 x<z，因数对 (x+1, z+1) 只能是 (2, 18)、(3, 12)、(4, 9)。要使 x+z 为偶数，两个因数的奇偶性必须相同，因此只有 (2, 18) 符合条件。\n4. 所以x = 1，z = 17，y = 9。公差为9 − 1 = 8。"
      }
    }
  },
  {
    "number": 11,
    "answer": "15/2",
    "tags": [
      "coordinate-geometry",
      "parallel-lines",
      "trapezoid"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 꼭짓점이 순서대로 A(0,0), B(10,0), C(8,6), D(2,6)인 사다리꼴 ABCD를 생각하자. 대각선 AC와 BD의 교점을 E라 하자. E를 지나 AB에 평행한 직선이 AD, BC와 만나는 점을 각각 P, Q라 할 때, PQ의 길이를 구하여라.",
        "hint": "두 대각선을 매개변수로 나타내어 교점 E의 높이를 구해 보자.",
        "working": "1. AC 위의 점은 (8t, 6t), BD 위의 점은 (10−8s, 6s)로 나타낼 수 있다. 교점에서는 6t=6s이므로 t=s이고, 8t=10−8t에서 t=5/8이다.\n2. 따라서 E=(5, 15/4)이고, E를 지나는 AB와 평행한 직선은 y=15/4이다.\n3. AD 위에서는 x=y/3이므로 P=(5/4, 15/4)이다. BC 위에서는 x=10−y/3이므로 Q=(35/4, 15/4)이다.\n4. 따라서 PQ=35/4−5/4=15/2."
      },
      "en": {
        "prompt": "In the coordinate plane, trapezoid ABCD has vertices A(0,0), B(10,0), C(8,6), and D(2,6), in that order. Let E be the intersection of diagonals AC and BD. The line through E parallel to AB meets AD and BC at P and Q, respectively. Find the length of PQ.",
        "hint": "Parametrize the diagonals and find the height of their intersection E.",
        "working": "1. A point on AC has coordinates (8t, 6t), and a point on BD has coordinates (10−8s, 6s). At their intersection, t=s, and 8t=10−8t gives t=5/8.\n2. Thus E=(5, 15/4), so the line through E parallel to AB is y=15/4.\n3. On AD, x=y/3, giving P=(5/4, 15/4). On BC, x=10−y/3, giving Q=(35/4, 15/4).\n4. Therefore PQ=35/4−5/4=15/2."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，梯形 ABCD 的顶点依次为 A(0,0)、B(10,0)、C(8,6)、D(2,6)。设对角线 AC 与 BD 的交点为 E。过 E 且平行于 AB 的直线分别交 AD、BC 于 P、Q。求 PQ 的长度。",
        "hint": "用参数表示两条对角线，先求交点 E 的纵坐标。",
        "working": "1. AC 上的点可表示为 (8t, 6t)，BD 上的点可表示为 (10−8s, 6s)。在交点处 t=s，且 8t=10−8t，解得 t=5/8。\n2. 因此 E=(5, 15/4)，过 E 且平行于 AB 的直线为 y=15/4。\n3. 在 AD 上有 x=y/3，所以 P=(5/4, 15/4)。在 BC 上有 x=10−y/3，所以 Q=(35/4, 15/4)。\n4. 因此 PQ=35/4−5/4=15/2。"
      }
    }
  },
  {
    "number": 12,
    "answer": "20",
    "tags": [
      "mean",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "실험에서 기록한 다섯 측정값은 순서대로 x−1, x+1, y−2, y, y+2이다. 다섯 값의 평균은 18이고, 뒤의 세 값의 평균은 앞의 두 값의 평균보다 5만큼 크다. y의 값을 구하여라.",
        "hint": "앞의 두 값의 평균과 뒤의 세 값의 평균을 각각 x와 y로 나타내 보자.",
        "working": "1. 앞의 두 값의 평균은 x이고, 뒤의 세 값의 평균은 y이다.\n2. 평균의 차에 따라 y−x=5이다.\n3. 전체 평균 조건은 (2x+3y)/5=18, 즉 2x+3y=90이다.\n4. y=x+5를 대입하면 5x+15=90이므로 x=15, 따라서 y=20이다."
      },
      "en": {
        "prompt": "An experiment records five measurements, in order: x−1, x+1, y−2, y, and y+2. The mean of all five measurements is 18, and the mean of the last three is 5 greater than the mean of the first two. Find y.",
        "hint": "Express the means of the first two and last three measurements in terms of x and y.",
        "working": "1. The mean of the first two measurements is x, and the mean of the last three is y.\n2. The condition on their means gives y−x=5.\n3. The overall mean gives (2x+3y)/5=18, or 2x+3y=90.\n4. Substituting y=x+5 gives 5x+15=90, so x=15 and y=20."
      },
      "zh-Hans": {
        "prompt": "一次实验记录的五个测量值依次为 x−1、x+1、y−2、y、y+2。五个测量值的平均数是 18，且最后三个值的平均数比前两个值的平均数大 5。求 y。",
        "hint": "分别用 x 和 y 表示前两个值与最后三个值的平均数。",
        "working": "1. 前两个测量值的平均数是 x，最后三个测量值的平均数是 y。\n2. 根据两个平均数的差，得 y−x=5。\n3. 全部测量值的平均数给出 (2x+3y)/5=18，即 2x+3y=90。\n4. 代入 y=x+5，得 5x+15=90，所以 x=15，y=20。"
      }
    }
  },
  {
    "number": 13,
    "answer": "275",
    "tags": [
      "trigonometry",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "0° 이상 180° 이하인 정수 각도 θ가 sin(2θ)=cos(θ+15°)를 만족한다. 이 조건을 만족하는 모든 θ의 도수의 합을 구하여라.",
        "hint": "코사인을 사인으로 바꾼 뒤 sin U=sin V의 두 경우를 모두 살펴보자.",
        "working": "1. cos(θ+15°)=sin(75°−θ)이므로 sin(2θ)=sin(75°−θ)이다.\n2. sin U=sin V이면 U=V+360°k 또는 U=180°−V+360°k이며, 여기서 k는 정수이다.\n3. 첫 번째 경우는 2θ=75°−θ+360°k이므로 θ=25°+120°k이다. 범위 안의 해는 25°, 145°이다.\n4. 두 번째 경우는 2θ=180°−(75°−θ)+360°k이므로 θ=105°+360°k이다. 범위 안의 해는 105°뿐이므로 구하는 합은 25+105+145=275이다."
      },
      "en": {
        "prompt": "Let θ be an integer number of degrees from 0° through 180° satisfying sin(2θ)=cos(θ+15°). Find the sum, in degrees, of all such values of θ.",
        "hint": "Rewrite the cosine as a sine, then consider both cases for sin U=sin V.",
        "working": "1. Since cos(θ+15°)=sin(75°−θ), the equation becomes sin(2θ)=sin(75°−θ).\n2. If sin U=sin V, then U=V+360°k or U=180°−V+360°k, where k is an integer.\n3. The first case gives 2θ=75°−θ+360°k, so θ=25°+120°k. The values in range are 25° and 145°.\n4. The second case gives 2θ=180°−(75°−θ)+360°k, so θ=105°+360°k. The only value in range is 105°, and the requested sum is 25+105+145=275."
      },
      "zh-Hans": {
        "prompt": "设 θ 是一个整数角，满足 0°≤θ≤180° 及 sin(2θ)=cos(θ+15°)。求所有满足条件的 θ 的度数之和。",
        "hint": "先把余弦改写成正弦，再分别考虑 sin U=sin V 的两种情况。",
        "working": "1. 因为 cos(θ+15°)=sin(75°−θ)，原方程化为 sin(2θ)=sin(75°−θ)。\n2. 若 sin U=sin V，则 U=V+360°k 或 U=180°−V+360°k，其中 k 为整数。\n3. 第一种情况给出 2θ=75°−θ+360°k，所以 θ=25°+120°k。范围内的解为 25°、145°。\n4. 第二种情况给出 2θ=180°−(75°−θ)+360°k，所以 θ=105°+360°k。范围内只有 105°，所求和为 25+105+145=275。"
      }
    }
  },
  {
    "number": 14,
    "answer": "128/3",
    "tags": [
      "3d-geometry",
      "pythagorean-theorem",
      "pyramid"
    ],
    "version": {
      "ko": {
        "prompt": "밑면의 중심 바로 위에 꼭짓점이 있는 정사각뿔의 밑면 한 변의 길이는 8이고, 각 옆모서리의 길이는 6이다. 이 정사각뿔의 부피를 구하여라.",
        "hint": "밑면의 중심과 꼭짓점을 잇는 선분, 높이, 옆모서리가 직각삼각형을 이룬다.",
        "working": "1. 밑면 중심에서 꼭짓점 바로 아래의 밑면 꼭짓점까지의 거리는 정사각형 대각선의 절반이므로 4√2이다.\n2. 높이를 h라 하면 피타고라스 정리에 따라 h²+(4√2)²=6²이다.\n3. 따라서 h²=4이고, 높이는 h=2이다.\n4. 부피는 (1/3)×8²×2=128/3이다."
      },
      "en": {
        "prompt": "A square pyramid has its apex directly above the center of its base. The base side length is 8, and each lateral edge has length 6. Find the volume of the pyramid.",
        "hint": "The height, a lateral edge, and the segment from the base center to a base vertex form a right triangle.",
        "working": "1. The distance from the base center to a base vertex is half the square's diagonal, or 4√2.\n2. Let the pyramid's height be h. By the Pythagorean theorem, h²+(4√2)²=6².\n3. Thus h²=4, so the height is h=2.\n4. The volume is (1/3)×8²×2=128/3."
      },
      "zh-Hans": {
        "prompt": "一个正四棱锥的顶点位于底面中心的正上方。底面边长为 8，每条侧棱长为 6。求这个四棱锥的体积。",
        "hint": "棱锥的高、一条侧棱以及底面中心到一个底面顶点的线段构成直角三角形。",
        "working": "1. 底面中心到一个底面顶点的距离是正方形对角线的一半，即 4√2。\n2. 设棱锥的高为 h。根据勾股定理，h²+(4√2)²=6²。\n3. 所以 h²=4，高为 h=2。\n4. 体积为 (1/3)×8²×2=128/3。"
      }
    }
  },
  {
    "number": 15,
    "answer": "40",
    "tags": [
      "circle-geometry",
      "coordinate-geometry",
      "shoelace-formula"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 원점이고 방정식이 x²+y²=25인 원이 있다. A=(-5,0), C=(5,0)이고, B는 이 원의 위쪽 반원 위에서 x좌표가 3인 점이다. D를 B의 대척점, 즉 BD가 지름이 되도록 잡는다. A, B, C, D 순서대로 이은 사각형 ABCD의 넓이를 구하여라.",
        "hint": "원의 방정식으로 B의 좌표를 구하고, 대척점 D의 좌표를 찾은 뒤 신발끈 공식을 적용하자.",
        "working": "1. B의 좌표를 (3,b)라 하면 3²+b²=25이다. B는 위쪽 반원 위에 있으므로 b=4이고, B=(3,4)이다.\n2. D는 B의 대척점이므로 D=(-3,-4)이다.\n3. 신발끈 공식에서 두 대각합의 차의 절댓값은 |−40−40|=80이다.\n4. 따라서 사각형의 넓이는 80/2=40이다."
      },
      "en": {
        "prompt": "A circle centered at the origin has equation x²+y²=25. Let A=(-5,0) and C=(5,0). Point B is on the upper semicircle and has x-coordinate 3. Let D be diametrically opposite B, so BD is a diameter. Find the area of quadrilateral ABCD with vertices in that order.",
        "hint": "Use the circle equation to find B, then find its diametrically opposite point D and apply the shoelace formula.",
        "working": "1. Write B=(3,b). Then 3²+b²=25. Since B is on the upper semicircle, b=4, so B=(3,4).\n2. Since D is diametrically opposite B, D=(-3,-4).\n3. In the shoelace formula, the absolute difference of the two diagonal sums is |−40−40|=80.\n4. Therefore, the area of the quadrilateral is 80/2=40."
      },
      "zh-Hans": {
        "prompt": "有一个圆心在原点、方程为 x²+y²=25 的圆。设 A=(-5,0)、C=(5,0)。点 B 位于上半圆上，且 x 坐标为 3。设 D 为与 B 关于圆心对称的点，因此 BD 是直径。求按 A、B、C、D 的顺序连接成的四边形 ABCD 的面积。",
        "hint": "先用圆的方程求出 B，再求与 B 关于圆心对称的点 D，最后使用鞋带公式。",
        "working": "1. 设 B=(3,b)，则 3²+b²=25。因为 B 在上半圆上，b=4，所以 B=(3,4)。\n2. D 与 B 关于圆心对称，因此 D=(-3,-4)。\n3. 在鞋带公式中，两组对角乘积和之差的绝对值为 |−40−40|=80。\n4. 因此四边形的面积为 80/2=40。"
      }
    }
  },
  {
    "number": 16,
    "answer": "38",
    "tags": [
      "vietas-formulas",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 x³ - 5x² + 6x - 1의 세 근을 중복도를 포함하여 α, β, γ라 하자. α³ + β³ + γ³의 값을 구하여라.",
        "hint": "비에타 공식을 이용해 근의 합과 두 근씩 곱한 값의 합을 구해 보세요.",
        "working": "1. 비에타 정리에 따라 e1 = α + β + γ = 5, e2 = αβ + βγ + γα = 6, e3 = αβγ = 1이다.\n2. p2 = α² + β² + γ²라 두면, e1² = p2 + 2e2이므로 p2 = 25 - 12 = 13이다.\n3. e1p2와 e2e1을 전개하면 여섯 개의 혼합항이 서로 소거되어 p3 = e1p2 - e2e1 + 3e3이다. 여기서 p3 = α³ + β³ + γ³이다.\n4. 따라서 p3 = 5·13 - 6·5 + 3·1 = 38이다."
      },
      "en": {
        "prompt": "Let α, β, and γ be the three roots, counted with multiplicity, of x³ - 5x² + 6x - 1. Find α³ + β³ + γ³.",
        "hint": "Use Vieta's formulas to find the sum of the roots and the sum of their pairwise products.",
        "working": "1. By Vieta's formulas, e1 = α + β + γ = 5, e2 = αβ + βγ + γα = 6, and e3 = αβγ = 1.\n2. Let p2 = α² + β² + γ². Since e1² = p2 + 2e2, we get p2 = 25 - 12 = 13.\n3. Expanding e1p2 and e2e1 cancels the six mixed terms, giving p3 = e1p2 - e2e1 + 3e3, where p3 = α³ + β³ + γ³.\n4. Thus p3 = 5·13 - 6·5 + 3·1 = 38."
      },
      "zh-Hans": {
        "prompt": "设 α、β、γ 是多项式 x³ - 5x² + 6x - 1 的三个根，重根按重数计。求 α³ + β³ + γ³。",
        "hint": "先用韦达定理求根的和与两两乘积之和。",
        "working": "1. 由韦达定理，e1 = α + β + γ = 5，e2 = αβ + βγ + γα = 6，e3 = αβγ = 1。\n2. 设 p2 = α² + β² + γ²。因为 e1² = p2 + 2e2，所以 p2 = 25 - 12 = 13。\n3. 展开 e1p2 与 e2e1，六个混合项相互抵消，得到 p3 = e1p2 - e2e1 + 3e3，其中 p3 = α³ + β³ + γ³。\n4. 因此 p3 = 5·13 - 6·5 + 3·1 = 38。"
      }
    }
  },
  {
    "number": 17,
    "answer": "10",
    "tags": [
      "trapezoid",
      "area-ratio",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "볼록 사다리꼴 ABCD에서 AB ∥ CD, AB = 5, CD = x > 5이다. 대각선 AC와 BD의 교점을 P라 하자. 삼각형 ABP와 삼각형 CDP의 넓이의 합이 사다리꼴 ABCD의 넓이의 5/9일 때, x를 구하여라.",
        "hint": "두 밑변에 인접한 삼각형의 높이 비는 두 밑변의 길이 비와 같습니다.",
        "working": "1. 두 밑변 AB, CD까지의 P의 거리를 각각 h1, h2, 사다리꼴의 높이를 H라 하자. 닮음으로 h1:h2 = 5:x이므로 h1 = 5H/(5+x), h2 = xH/(5+x)이다.\n2. 두 삼각형의 넓이의 합을 사다리꼴의 넓이로 나눈 값은 (25 + x²)/(5+x)²이다.\n3. 이를 5/9와 같게 놓으면 9(25 + x²) = 5(5+x)², 즉 2x² - 25x + 50 = 0이다.\n4. 인수분해하면 (2x - 5)(x - 10) = 0이다. x > 5이므로 x = 10이다."
      },
      "en": {
        "prompt": "In convex trapezoid ABCD, AB is parallel to CD, AB = 5, and CD = x > 5. The diagonals AC and BD intersect at P. The sum of the areas of triangles ABP and CDP is 5/9 of the area of trapezoid ABCD. Find x.",
        "hint": "The distances from P to the two bases are in the same ratio as the lengths of the bases.",
        "working": "1. Let h1 and h2 be the distances from P to AB and CD, respectively, and let H be the trapezoid's height. Similarity gives h1:h2 = 5:x, so h1 = 5H/(5+x) and h2 = xH/(5+x).\n2. The sum of the two triangle areas divided by the trapezoid's area is (25 + x²)/(5+x)².\n3. Set this equal to 5/9: 9(25 + x²) = 5(5+x)², which simplifies to 2x² - 25x + 50 = 0.\n4. Factoring gives (2x - 5)(x - 10) = 0. Since x > 5, x = 10."
      },
      "zh-Hans": {
        "prompt": "凸梯形 ABCD 中，AB 平行于 CD，AB = 5，CD = x > 5。对角线 AC 与 BD 交于 P。三角形 ABP 和三角形 CDP 的面积之和等于梯形 ABCD 面积的 5/9。求 x。",
        "hint": "点 P 到两条底边的距离之比，等于两条底边的长度之比。",
        "working": "1. 设 P 到 AB、CD 的距离分别为 h1、h2，梯形的高为 H。由相似三角形，h1:h2 = 5:x，因此 h1 = 5H/(5+x)，h2 = xH/(5+x)。\n2. 两个三角形的面积之和与梯形面积的比为 (25 + x²)/(5+x)²。\n3. 令此比等于 5/9，得 9(25 + x²) = 5(5+x)²，整理为 2x² - 25x + 50 = 0。\n4. 因式分解得 (2x - 5)(x - 10) = 0。由于 x > 5，所以 x = 10。"
      }
    }
  },
  {
    "number": 18,
    "answer": "49",
    "tags": [
      "complex-number",
      "completing-the-square"
    ],
    "version": {
      "ko": {
        "prompt": "복소수 z가 |z|² - 6Re(z) - 8Im(z) + 21 = 0을 만족한다. 가능한 |z|²의 최댓값을 구하여라.",
        "hint": "실수부와 허수부를 각각 변수로 두고 완전제곱을 만들어 보세요.",
        "working": "1. z = u + vi라 두면 식은 u² + v² - 6u - 8v + 21 = 0이다.\n2. 완전제곱을 만들면 (u - 3)² + (v - 4)² = 4이다. 따라서 z는 중심 3 + 4i, 반지름 2인 원 위에 있다.\n3. 중심의 절댓값은 5이므로 삼각부등식에 따라 |z| ≤ 5 + 2 = 7이다. z = (7/5)(3 + 4i)일 때 등호가 성립한다.\n4. 따라서 |z|²의 최댓값은 7² = 49이다."
      },
      "en": {
        "prompt": "A complex number z satisfies |z|² - 6Re(z) - 8Im(z) + 21 = 0. Find the greatest possible value of |z|².",
        "hint": "Write z in terms of its real and imaginary parts, then complete the squares.",
        "working": "1. Write z = u + vi. The equation becomes u² + v² - 6u - 8v + 21 = 0.\n2. Completing the squares gives (u - 3)² + (v - 4)² = 4. Thus z lies on a circle centered at 3 + 4i with radius 2.\n3. The center has modulus 5, so the triangle inequality gives |z| ≤ 5 + 2 = 7. Equality holds at z = (7/5)(3 + 4i).\n4. Therefore the greatest possible value of |z|² is 7² = 49."
      },
      "zh-Hans": {
        "prompt": "复数 z 满足 |z|² - 6Re(z) - 8Im(z) + 21 = 0。求 |z|² 的最大值。",
        "hint": "把 z 写成实部与虚部组成的形式，再配方。",
        "working": "1. 设 z = u + vi，原方程变为 u² + v² - 6u - 8v + 21 = 0。\n2. 配方后得到 (u - 3)² + (v - 4)² = 4。因此 z 在以 3 + 4i 为圆心、半径为 2 的圆上。\n3. 圆心的模为 5，由三角不等式，|z| ≤ 5 + 2 = 7。当 z = (7/5)(3 + 4i) 时等号成立。\n4. 所以 |z|² 的最大值为 7² = 49。"
      }
    }
  },
  {
    "number": 19,
    "answer": "4/9",
    "tags": [
      "dice-probability",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "서로 독립인 공정한 6면체 주사위 두 개를 굴리기 전에, 2부터 12까지의 정수 중 서로 다른 세 개를 고른다. 두 주사위 눈의 합이 고른 수 중 하나이면 이긴다. 이길 확률의 최댓값을 구하여라.",
        "hint": "합마다 나올 수 있는 순서쌍의 개수를 세고, 가장 큰 세 개를 고르세요.",
        "working": "1. 두 주사위의 순서 있는 결과는 모두 36가지이며, 같은 확률로 나온다.\n2. 합이 s일 때 그 합을 만드는 결과의 수는 6 - |7-s|이다. 따라서 합 2부터 12까지의 결과 수는 차례로 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1이다.\n3. 서로 다른 세 합을 골라 결과 수의 합을 최대로 하려면 7, 6, 8을 고르면 된다. 유리한 결과는 6 + 5 + 5 = 16가지이다.\n4. 최대 확률은 16/36 = 4/9이다."
      },
      "en": {
        "prompt": "Before rolling two independent fair six-sided dice, choose three distinct integers from 2 through 12, inclusive. You win if the sum of the dice is one of your chosen integers. What is the greatest possible probability of winning?",
        "hint": "Count the ordered outcomes for each possible sum, then choose the three sums with the largest counts.",
        "working": "1. The two dice have 36 equally likely ordered outcomes.\n2. For a sum s, the number of outcomes is 6 - |7-s|. For sums 2 through 12, these counts are 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1.\n3. The three largest counts correspond to sums 7, 6, and 8. They give 6 + 5 + 5 = 16 winning outcomes.\n4. The greatest possible probability is 16/36 = 4/9."
      },
      "zh-Hans": {
        "prompt": "掷两颗相互独立且公平的标准六面骰子之前，从 2 到 12（包括两端）的整数中选出三个互不相同的数。如果骰子点数之和是所选的数之一，就算获胜。求获胜概率的最大值。",
        "hint": "分别统计每种点数和对应的有序结果数，再选其中最大的三个。",
        "working": "1. 两颗骰子共有 36 种等可能的有序结果。\n2. 点数和为 s 时，对应的结果数是 6 - |7-s|。点数和从 2 到 12 的结果数依次为 1、2、3、4、5、6、5、4、3、2、1。\n3. 结果数最大的三个点数和是 7、6、8，对应 6 + 5 + 5 = 16 种获胜结果。\n4. 获胜概率的最大值为 16/36 = 4/9。"
      }
    }
  },
  {
    "number": 20,
    "answer": "-810",
    "tags": [
      "polynomial",
      "roots-of-unity",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "Q(x)를 모든 정수 j가 0부터 2026까지 변할 때의 x^(j²)의 합이라 하자. Φ(x) = x⁴ + x³ + x² + x + 1로 Q(x)를 나눈 나머지에서 x²의 계수를 구하여라.",
        "hint": "Φ(x)는 1이 아닌 5제곱근들을 근으로 가지므로, Φ(x)로 나눈 나머지에서는 x⁵를 1로 바꿀 수 있습니다.",
        "working": "1. x⁵−1=(x−1)Φ(x)에서 Φ의 네 근은 1을 제외한 5차 단위근이다. 다항식을 Φ(x)로 나눌 때 x⁵의 나머지는 1이므로, 각 항의 지수를 5로 나눈 나머지로 바꿀 수 있다.\n2. j = 0부터 2024까지는 405개의 완전한 5개 묶음이다. 한 묶음에서 j²의 나머지는 0, 1, 4, 4, 1이므로 각 묶음은 1 + 2x + 2x⁴를 더한다.\n3. 남은 j = 2025, 2026은 각각 5로 나눈 나머지가 0, 1이므로 1 + x를 더한다. 따라서 Q(x)는 Φ(x)로 나눈 나머지와 합동으로 406 + 811x + 810x⁴이다.\n4. x⁴+1+x+x²+x³=Φ(x)이므로 x⁴의 나머지는 −(1+x+x²+x³)이다. 대입하면 나머지는 −404+x−810x²−810x³이므로 x²의 계수는 −810이다."
      },
      "en": {
        "prompt": "Let Q(x) be the sum of x^(j²) over all integers j from 0 through 2026, inclusive. Find the coefficient of x² in the remainder when Q(x) is divided by Φ(x) = x⁴ + x³ + x² + x + 1.",
        "hint": "The roots of Φ(x) are the fifth roots of unity other than 1, so x⁵ can be replaced by 1 when reducing modulo Φ(x).",
        "working": "1. Since x⁵−1=(x−1)Φ(x), the four roots of Φ are the fifth roots of unity other than 1. The remainder of x⁵ upon division by Φ(x) is 1, so we may reduce each exponent modulo 5.\n2. The indices j = 0 through 2024 form 405 complete blocks of five. In each block, the residues of j² modulo 5 are 0, 1, 4, 4, 1, so the block contributes 1 + 2x + 2x⁴.\n3. The remaining indices 2025 and 2026 have residues 0 and 1 modulo 5, contributing 1 + x. Hence Q(x) is congruent to 406 + 811x + 810x⁴ modulo Φ(x).\n4. Since x⁴+1+x+x²+x³=Φ(x), the remainder of x⁴ is −(1+x+x²+x³). Substituting gives −404+x−810x²−810x³, with x² coefficient −810."
      },
      "zh-Hans": {
        "prompt": "设 Q(x) 为所有整数 j 从 0 到 2026（包括两端）对应的 x^(j²) 之和。求 Q(x) 除以 Φ(x) = x⁴ + x³ + x² + x + 1 所得余式中 x² 的系数。",
        "hint": "Φ(x) 的根是除 1 以外的五次单位根，因此模 Φ(x) 时可以把 x⁵ 换成 1。",
        "working": "1. 由 x⁵−1=(x−1)Φ(x) 可知，Φ 的四个根是除 1 以外的五次单位根。x⁵ 除以 Φ(x) 的余式为 1，因此可将每一项的指数换成它除以 5 的余数。\n2. j 从 0 到 2024 共组成 405 个完整的五项组。每组中 j² 模 5 的余数依次为 0、1、4、4、1，因此每组贡献 1 + 2x + 2x⁴。\n3. 剩下的 j = 2025、2026 模 5 的余数分别为 0、1，贡献 1 + x。因此模 Φ(x) 时，Q(x) 同余于 406 + 811x + 810x⁴。\n4. 由于 x⁴+1+x+x²+x³=Φ(x)，x⁴ 的余式为 −(1+x+x²+x³)。代入得余式 −404+x−810x²−810x³，x² 的系数为 −810。"
      }
    }
  },
  {
    "number": 21,
    "answer": "3",
    "tags": [
      "logarithm",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "log_b(a)를 밑이 b인 a의 로그라고 하자. (log_2(3))² + log_3(2) 이하인 가장 큰 정수를 구하여라.",
        "hint": "두 로그는 서로 역수이므로, log_2(3)을 간단한 유리수 사이에 끼워 보아라.",
        "working": "1. x=log_2(3)이라 두면 log_3(2)=1/x이므로 구할 값은 x²+1/x이다.\n2. 2¹⁹=524288<531441=3¹²이고 2⁸=256>243=3⁵이므로 19/12<x<8/5이다.\n3. t>1에서 F(t)=t²+1/t는 증가한다. 실제로 v>u>1이면 F(v)-F(u)=(v-u)(v+u-1/(uv))>0이다.\n4. 따라서 F(19/12)<F(x)<F(8/5)이다. F(19/12)=361/144+12/19>3이고 F(8/5)=637/200<4이므로 구하는 정수는 3이다."
      },
      "en": {
        "prompt": "Let log_b(a) denote the logarithm of a to base b. Find the greatest integer not exceeding (log_2(3))² + log_3(2).",
        "hint": "The two logarithms are reciprocals; bound log_2(3) between convenient rational numbers.",
        "working": "1. Let x=log_2(3). Then log_3(2)=1/x, so the expression is x²+1/x.\n2. Since 2¹⁹=524288<531441=3¹² and 2⁸=256>243=3⁵, we have 19/12<x<8/5.\n3. The function F(t)=t²+1/t is increasing for t>1: if v>u>1, then F(v)-F(u)=(v-u)(v+u-1/(uv))>0.\n4. Thus F(19/12)<F(x)<F(8/5). Now F(19/12)=361/144+12/19>3, while F(8/5)=637/200<4, so the requested integer is 3."
      },
      "zh-Hans": {
        "prompt": "设 log_b(a) 表示以 b 为底的 a 的对数。求不超过 (log_2(3))² + log_3(2) 的最大整数。",
        "hint": "这两个对数互为倒数；试着用合适的有理数夹住 log_2(3)。",
        "working": "1. 设 x=log_2(3)，则 log_3(2)=1/x，所以所求表达式为 x²+1/x。\n2. 因为 2¹⁹=524288<531441=3¹²，且 2⁸=256>243=3⁵，所以 19/12<x<8/5。\n3. 当 t>1 时，函数 F(t)=t²+1/t 递增：若 v>u>1，则 F(v)-F(u)=(v-u)(v+u-1/(uv))>0。\n4. 因此 F(19/12)<F(x)<F(8/5)。又 F(19/12)=361/144+12/19>3，而 F(8/5)=637/200<4，所以所求整数为 3。"
      }
    }
  },
  {
    "number": 22,
    "answer": "506",
    "tags": [
      "combinatorial-game",
      "invariant"
    ],
    "version": {
      "ko": {
        "prompt": "두 더미에 돌이 각각 n개와 2n+1개 있다. n은 1 이상 2026 이하의 정수이다. 두 사람이 번갈아 한 더미에서만 돌을 1개, 2개 또는 3개 가져간다. 더미에 남은 개수보다 많이 가져갈 수 없으며, 마지막 돌을 가져가는 사람이 이긴다. 두 번째 사람이 반드시 이길 수 있는 n은 몇 개인가?",
        "hint": "각 더미의 돌 수를 4로 나눈 나머지가 같을 때와 다를 때를 나누어 생각해 보자.",
        "working": "1. 각 더미의 돌 수를 4로 나눈 나머지를 비교한다. 두 나머지가 같으면 한 더미에서 1개, 2개 또는 3개를 가져간 직후에는 나머지가 반드시 달라진다.\n2. 두 나머지가 다르면 더 큰 나머지를 가진 더미에서 두 나머지의 차만큼 가져가 다시 같게 만들 수 있다. 그 차는 1 이상 3 이하이며 그 더미에 있는 돌의 수를 넘지 않는다.\n3. 따라서 나머지가 같은 상태를 상대에게 넘기는 사람은 자기 차례마다 그 상태를 회복할 수 있다. 돌의 수는 계속 줄고 끝 상태 (0,0)의 나머지는 같으므로, 그 사람이 마지막 돌을 가져간다.\n4. 두 번째 사람이 이기려면 시작 상태의 두 나머지가 같아야 한다. n과 2n+1의 나머지가 같으려면 n+1이 4의 배수여야 한다.\n5. 가능한 값은 3, 7, 11, …, 2023의 506개이다."
      },
      "en": {
        "prompt": "Two piles start with n and 2n+1 counters, respectively, where n is an integer from 1 through 2026. Players alternate removing 1, 2, or 3 counters from just one pile, without taking more counters than it contains. The player who takes the last counter wins. For how many values of n can the second player guarantee a win?",
        "hint": "Compare positions where the pile sizes have equal remainders upon division by 4 with positions where those remainders differ.",
        "working": "1. Compare the two pile sizes modulo 4. If their remainders are equal, every legal move makes them unequal, since a move removes 1, 2, or 3 counters.\n2. If the remainders differ, remove their difference from the pile with the larger remainder. The difference is between 1 and 3 and at most the size of that pile, so the move is legal and makes the remainders equal.\n3. A player who hands over equal remainders can restore equality after every opponent move. The number of counters decreases, and the terminal state (0,0) has equal remainders, so that player takes the last counter.\n4. The second player can therefore win exactly when the starting remainders are equal. The sizes n and 2n+1 have equal remainders when n+1 is divisible by 4.\n5. The valid values are 3, 7, 11, …, 2023, giving 506 values."
      },
      "zh-Hans": {
        "prompt": "两堆棋子起初分别有 n 枚和 2n+1 枚，其中 n 是 1 到 2026 之间的整数，包含两端。两人轮流只从一堆取走 1 枚、2 枚或 3 枚，取走的枚数不得超过该堆剩余的枚数。取走最后一枚的人获胜。后手一定能赢的 n 有多少个？",
        "hint": "分别考虑两堆棋子的枚数除以 4 后余数相同和余数不同的情形。",
        "working": "1. 比较两堆枚数除以 4 的余数。如果两余数相同，取走 1 枚、2 枚或 3 枚后，两余数一定不同。\n2. 如果两余数不同，从余数较大的一堆取走等于余数差的枚数，就能使余数再次相同。这个差在 1 至 3 之间，且不超过该堆的枚数，所以这一步可以进行。\n3. 每次把余数相同的局面留给对手，就能在对手每次取棋子后恢复这一状态。棋子总数持续减少，终点 (0,0) 的两个余数相同，因此采用这一策略的人会取走最后一枚。\n4. 后手恰好在初始余数相同时能保证获胜。n 与 2n+1 除以 4 的余数相同，当且仅当 n+1 是 4 的倍数。\n5. 符合条件的值为 3、7、11、……、2023，共 506 个。"
      }
    }
  },
  {
    "number": 23,
    "answer": "8/25",
    "tags": [
      "basic-probability",
      "geometric-sequence",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "첫째 수열은 첫째 항이 3이고 공차가 4인 등차수열이고, 둘째 수열은 첫째 항이 1이고 공비가 2인 등비수열이다. 각 수열의 첫 5개 항 중에서 하나씩을 서로 독립적으로 같은 확률로 고른다. 두 항의 합이 20보다 클 확률을 구하여라.",
        "hint": "등차수열의 항을 하나씩 고정하고, 조건을 만족하는 등비수열의 항을 세어 보아라.",
        "working": "1. 두 수열의 첫 5개 항은 각각 3, 7, 11, 15, 19와 1, 2, 4, 8, 16이다.\n2. 가능한 순서쌍은 모두 5×5=25개이며, 각 순서쌍의 확률은 같다.\n3. 등차수열의 항이 3일 때 조건을 만족하는 등비수열 항은 0개이다. 항이 7 또는 11일 때는 각각 16 하나, 15일 때는 8과 16, 19일 때는 2, 4, 8, 16이 조건을 만족한다. 따라서 유리한 경우는 1+1+2+4=8개이다.\n4. 구하는 확률은 8/25이다."
      },
      "en": {
        "prompt": "The first sequence is an arithmetic sequence with first term 3 and common difference 4. The second is a geometric sequence with first term 1 and common ratio 2. Independently choose one of the first five terms of each sequence, with all terms equally likely. What is the probability that their sum is greater than 20?",
        "hint": "Fix an arithmetic-sequence term and count the geometric-sequence terms that make the sum exceed 20.",
        "working": "1. The first five terms are 3, 7, 11, 15, 19 and 1, 2, 4, 8, 16, respectively.\n2. There are 5×5=25 equally likely ordered pairs of chosen terms.\n3. For arithmetic term 3, no geometric term works. For 7 and 11, only 16 works in each case; for 15, 8 and 16 work; for 19, 2, 4, 8, and 16 work. Thus there are 1+1+2+4=8 favorable pairs.\n4. The probability is 8/25."
      },
      "zh-Hans": {
        "prompt": "第一列是首项为 3、公差为 4 的等差数列；第二列是首项为 1、公比为 2 的等比数列。分别从两列的前 5 项中独立、等概率地选取一项。求所选两项之和大于 20 的概率。",
        "hint": "固定一个等差数列的项，再数一数有多少个等比数列的项能使和大于 20。",
        "working": "1. 两列的前 5 项分别是 3、7、11、15、19 和 1、2、4、8、16。\n2. 共有 5×5=25 个等可能的有序选项对。\n3. 等差数列选 3 时，没有符合条件的等比数列项；选 7 或 11 时，各只有 16 符合；选 15 时，8 和 16 符合；选 19 时，2、4、8、16 符合。因此有利情况共 1+1+2+4=8 种。\n4. 所求概率为 8/25。"
      }
    }
  },
  {
    "number": 24,
    "answer": "168",
    "tags": [
      "parallelogram",
      "trigonometry",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "평행사변형 ABCD에서 AB=13, AD=15이고 대각선 AC의 길이는 14이다. 평행사변형 ABCD의 넓이를 구하여라.",
        "hint": "삼각형 ABC에서 ∠ABC가 ∠DAB의 보각임을 이용한 뒤 넓이 공식을 적용하여라.",
        "working": "1. θ=∠DAB라 하자. 평행사변형의 마주 보는 변은 같으므로 삼각형 ABC에서 AB=13, BC=15, AC=14이고 ∠ABC=180°−θ이다.\n2. 코사인 법칙으로 cos∠ABC=(13²+15²−14²)/(2·13·15)=33/65이다.\n3. 따라서 sinθ=sin∠ABC=√(1−(33/65)²)=56/65이다.\n4. 넓이는 AB·AD·sinθ=13·15·56/65=168이다."
      },
      "en": {
        "prompt": "Parallelogram ABCD has AB=13, AD=15, and diagonal AC has length 14. Find the area of ABCD.",
        "hint": "Use triangle ABC, noting that angle ABC is supplementary to angle DAB, then apply the area formula.",
        "working": "1. Let θ=∠DAB. Opposite sides of a parallelogram are equal, so triangle ABC has AB=13, BC=15, AC=14, and ∠ABC=180°−θ.\n2. By the Law of Cosines, cos∠ABC=(13²+15²−14²)/(2·13·15)=33/65.\n3. Hence sinθ=sin∠ABC=√(1−(33/65)²)=56/65.\n4. The area is AB·AD·sinθ=13·15·56/65=168."
      },
      "zh-Hans": {
        "prompt": "平行四边形 ABCD 中，AB=13，AD=15，对角线 AC 的长为 14。求平行四边形 ABCD 的面积。",
        "hint": "利用三角形 ABC，并注意 ∠ABC 与 ∠DAB 互为补角，再使用面积公式。",
        "working": "1. 设 θ=∠DAB。平行四边形的对边相等，因此在三角形 ABC 中，AB=13，BC=15，AC=14，且 ∠ABC=180°−θ。\n2. 由余弦定理，cos∠ABC=(13²+15²−14²)/(2·13·15)=33/65。\n3. 因此 sinθ=sin∠ABC=√(1−(33/65)²)=56/65。\n4. 面积为 AB·AD·sinθ=13·15·56/65=168。"
      }
    }
  },
  {
    "number": 25,
    "answer": "400",
    "tags": [
      "lattice-point",
      "floor-and-ceiling-functions"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 격자점 (x,y) 중에서 ⌊x ÷ 3⌋ + ⌈y ÷ 4⌉ ≤ 8을 만족하는 점은 몇 개인가?",
        "hint": "⌊x ÷ 3⌋과 ⌈y ÷ 4⌉의 값별로 정수 좌표를 묶어 세어 보아라.",
        "working": "1. u=⌊x ÷ 3⌋, v=⌈y ÷ 4⌉라 두면 u≥0, v≥1이고 u+v≤8이다.\n2. u=0일 때 x는 1, 2로 2가지이고, u≥1일 때 x는 3u, 3u+1, 3u+2로 3가지이다. v가 정해지면 y는 4v−3, 4v−2, 4v−1, 4v로 4가지이다.\n3. u=0인 경우는 2·4·8=64개이다. u=1부터 7까지는 각 u에 대해 v가 1부터 8−u까지 가능하므로 3·4·(7+6+5+4+3+2+1)=336개이다.\n4. 전체 격자점의 수는 64+336=400개이다."
      },
      "en": {
        "prompt": "How many lattice points (x,y) with positive integer coordinates satisfy floor(x ÷ 3) + ceiling(y ÷ 4) ≤ 8?",
        "hint": "Group the integer coordinates according to the values of floor(x ÷ 3) and ceiling(y ÷ 4).",
        "working": "1. Set u=floor(x ÷ 3) and v=ceiling(y ÷ 4). Since x and y are positive integers, u≥0, v≥1, and u+v≤8.\n2. If u=0, x can be 1 or 2, giving 2 choices; for u≥1, x can be 3u, 3u+1, or 3u+2, giving 3 choices. For each fixed v, y can be 4v−3, 4v−2, 4v−1, or 4v, giving 4 choices.\n3. The case u=0 contributes 2·4·8=64 points. For u=1 through 7, v can range from 1 through 8−u, so these cases contribute 3·4·(7+6+5+4+3+2+1)=336 points.\n4. The total number of lattice points is 64+336=400."
      },
      "zh-Hans": {
        "prompt": "满足 ⌊x ÷ 3⌋ + ⌈y ÷ 4⌉ ≤ 8 的正整数格点 (x,y) 有多少个？",
        "hint": "按 ⌊x ÷ 3⌋ 和 ⌈y ÷ 4⌉ 的取值分组计数。",
        "working": "1. 设 u=⌊x ÷ 3⌋，v=⌈y ÷ 4⌉。由于 x、y 是正整数，u≥0，v≥1，且 u+v≤8。\n2. 若 u=0，则 x 可以是 1 或 2，共 2 种；若 u≥1，则 x 可以是 3u、3u+1、3u+2，共 3 种。固定 v 后，y 可以是 4v−3、4v−2、4v−1、4v，共 4 种。\n3. u=0 时共有 2·4·8=64 个点。对于 u 从 1 到 7 的情况，v 可以从 1 取到 8−u，因此共有 3·4·(7+6+5+4+3+2+1)=336 个点。\n4. 格点总数为 64+336=400。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2021 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
