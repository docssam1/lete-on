// GFIELD-authored, item-specific analogous practice linked to 2022 AMC 12B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "49",
    "tags": [
      "custom-operation",
      "absolute-value",
      "order-of-operations"
    ],
    "version": {
      "ko": {
        "prompt": "두 실수 a, b에 대해 연산 ★를 a ★ b = |a − b| + ab 로 정의합니다. (3 ★ 7) ★ (2 ★ (−1))의 값을 구하시오.",
        "hint": "괄호 안의 두 식을 먼저 각각 계산한 다음, 얻은 두 수에 다시 ★를 적용하세요. 각 단계에서 절댓값을 먼저 계산한 뒤 곱을 더합니다.",
        "working": "1) 3 ★ 7 = |3 − 7| + 3·7 = 4 + 21 = 25.\n2) 2 ★ (−1) = |2 − (−1)| + 2·(−1) = 3 − 2 = 1.\n3) 25 ★ 1 = |25 − 1| + 25·1 = 24 + 25 = 49.\n4) 답: 49. 검산: 각 단계에서 절댓값 안의 차를 먼저 구하고, 곱셈을 한 뒤 더했으므로 계산 순서가 맞습니다."
      },
      "en": {
        "prompt": "For real numbers a and b, define the operation ★ by a ★ b = |a − b| + ab. What is the value of (3 ★ 7) ★ (2 ★ (−1))?",
        "hint": "Evaluate the two expressions in parentheses first, then apply ★ to the two results. At each step, compute the absolute value before adding the product.",
        "working": "1) 3 ★ 7 = |3 − 7| + 3·7 = 4 + 21 = 25.\n2) 2 ★ (−1) = |2 − (−1)| + 2·(−1) = 3 − 2 = 1.\n3) 25 ★ 1 = |25 − 1| + 25·1 = 24 + 25 = 49.\n4) Answer: 49. Check: at each step the difference inside the absolute value was found first, then the product was added, so the order of operations was respected."
      },
      "zh-Hans": {
        "prompt": "对实数 a、b，定义运算 ★：a ★ b = |a − b| + ab。求 (3 ★ 7) ★ (2 ★ (−1)) 的值。",
        "hint": "先分别算出两个括号里的值，再对得到的两个数再做一次 ★。每一步都先算绝对值，再加上乘积。",
        "working": "1) 3 ★ 7 = |3 − 7| + 3·7 = 4 + 21 = 25。\n2) 2 ★ (−1) = |2 − (−1)| + 2·(−1) = 3 − 2 = 1。\n3) 25 ★ 1 = |25 − 1| + 25·1 = 24 + 25 = 49。\n4) 答案：49。检验：每一步都先算绝对值里的差，再算乘法后相加，运算顺序正确。"
      }
    }
  },
  {
    "number": 2,
    "answer": "120",
    "tags": [
      "rhombus",
      "pythagorean-theorem",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 13인 마름모의 한 대각선의 길이가 10입니다. 이 마름모의 넓이를 구하시오.",
        "hint": "마름모의 두 대각선은 서로를 수직이등분합니다. 대각선의 절반 두 개와 한 변이 만드는 직각삼각형을 생각해 보세요.",
        "working": "1) 두 대각선은 수직으로 만나 서로를 이등분하므로, 길이 10인 대각선의 절반은 5입니다.\n2) 다른 대각선의 절반을 h라 하면 직각삼각형에서 5² + h² = 13², 즉 25 + h² = 169, h² = 144, h = 12.\n3) 따라서 다른 대각선의 길이는 24입니다.\n4) 마름모의 넓이 = (대각선의 곱)/2 = (10 × 24)/2 = 120.\n5) 답: 120. 검산: 합동인 직각삼각형 4개의 넓이는 각각 5·12/2 = 30이고, 4 × 30 = 120입니다."
      },
      "en": {
        "prompt": "A rhombus has side length 13 and one of its diagonals has length 10. What is the area of the rhombus?",
        "hint": "The diagonals of a rhombus bisect each other at right angles. Look at the right triangle formed by two half-diagonals and a side.",
        "working": "1) The diagonals meet at right angles and bisect each other, so half of the diagonal of length 10 is 5.\n2) Let h be half of the other diagonal. In the right triangle, 5² + h² = 13², so 25 + h² = 169, h² = 144, h = 12.\n3) Hence the other diagonal has length 24.\n4) Area of a rhombus = (product of diagonals)/2 = (10 × 24)/2 = 120.\n5) Answer: 120. Check: the four congruent right triangles each have area 5·12/2 = 30, and 4 × 30 = 120."
      },
      "zh-Hans": {
        "prompt": "一个菱形的边长为 13，其中一条对角线长为 10。求这个菱形的面积。",
        "hint": "菱形的两条对角线互相垂直平分。考虑由两条半对角线和一条边构成的直角三角形。",
        "working": "1) 两条对角线互相垂直且平分，所以长为 10 的对角线的一半是 5。\n2) 设另一条对角线的一半为 h。在直角三角形中 5² + h² = 13²，即 25 + h² = 169，h² = 144，h = 12。\n3) 所以另一条对角线长为 24。\n4) 菱形面积 =（两对角线之积）/2 = (10 × 24)/2 = 120。\n5) 答案：120。检验：四个全等的直角三角形面积各为 5·12/2 = 30，4 × 30 = 120。"
      }
    }
  },
  {
    "number": 3,
    "answer": "6",
    "tags": [
      "factoring",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "n² − 6n + 8이 소수가 되도록 하는 모든 양의 정수 n의 합을 구하시오.",
        "hint": "n² − 6n + 8을 인수분해하세요. 두 정수의 곱이 소수가 되려면 두 정수의 절댓값이 각각 1과 그 소수여야 하고, 부호는 같아야 합니다.",
        "working": "1) n² − 6n + 8 = (n − 2)(n − 4). a = n − 2, b = n − 4라 하면 a − b = 2.\n2) ab = p (소수)이면 a, b는 같은 부호이고 {|a|, |b|} = {1, p}입니다.\n3) 둘 다 양수인 경우: a = p, b = 1이면 p − 1 = 2, p = 3. 이때 n − 4 = 1, n = 5. (a = 1, b = p이면 1 − p = 2가 되어 p < 0이므로 불가)\n4) 둘 다 음수인 경우: a = −1, b = −p이면 −1 + p = 2, p = 3. 이때 n − 2 = −1, n = 1. (a = −p, b = −1이면 −p + 1 = 2가 되어 불가)\n5) 검산: n = 1이면 1 − 6 + 8 = 3, n = 5이면 25 − 30 + 8 = 3으로 모두 소수입니다. n = 3은 −1, n = 2, 4는 0, n = 6은 8, n = 7은 15로 소수가 아닙니다.\n6) 따라서 n = 1, 5이고 합은 1 + 5 = 6. 답: 6."
      },
      "en": {
        "prompt": "Find the sum of all positive integers n for which n² − 6n + 8 is a prime number.",
        "hint": "Factor n² − 6n + 8. For a product of two integers to be prime, the factors must have the same sign and their absolute values must be 1 and the prime.",
        "working": "1) n² − 6n + 8 = (n − 2)(n − 4). Let a = n − 2 and b = n − 4, so a − b = 2.\n2) If ab = p is prime, then a and b have the same sign and {|a|, |b|} = {1, p}.\n3) Both positive: a = p, b = 1 gives p − 1 = 2, so p = 3, and n − 4 = 1 gives n = 5. (a = 1, b = p would give 1 − p = 2, impossible since p > 0.)\n4) Both negative: a = −1, b = −p gives −1 + p = 2, so p = 3, and n − 2 = −1 gives n = 1. (a = −p, b = −1 would give −p + 1 = 2, impossible.)\n5) Check: n = 1 gives 1 − 6 + 8 = 3 and n = 5 gives 25 − 30 + 8 = 3, both prime. For n = 3 the value is −1, for n = 2 and 4 it is 0, for n = 6 it is 8, and for n = 7 it is 15, none prime.\n6) So n = 1 and n = 5, and the sum is 1 + 5 = 6. Answer: 6."
      },
      "zh-Hans": {
        "prompt": "求所有使 n² − 6n + 8 为素数的正整数 n 之和。",
        "hint": "先对 n² − 6n + 8 因式分解。两个整数之积为素数，则两数同号，且绝对值分别为 1 和该素数。",
        "working": "1) n² − 6n + 8 = (n − 2)(n − 4)。设 a = n − 2，b = n − 4，则 a − b = 2。\n2) 若 ab = p（素数），则 a、b 同号，且 {|a|, |b|} = {1, p}。\n3) 同为正：a = p，b = 1，则 p − 1 = 2，p = 3，由 n − 4 = 1 得 n = 5。（a = 1，b = p 时 1 − p = 2，要求 p < 0，不可能。）\n4) 同为负：a = −1，b = −p，则 −1 + p = 2，p = 3，由 n − 2 = −1 得 n = 1。（a = −p，b = −1 时 −p + 1 = 2，不可能。）\n5) 检验：n = 1 时值为 1 − 6 + 8 = 3，n = 5 时值为 25 − 30 + 8 = 3，都是素数。n = 3 时为 −1，n = 2、4 时为 0，n = 6 时为 8，n = 7 时为 15，都不是素数。\n6) 所以 n = 1 和 5，和为 1 + 5 = 6。答案：6。"
      }
    }
  },
  {
    "number": 4,
    "answer": "97",
    "tags": [
      "vietas-formulas",
      "factor",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "이차방정식 x² − bx + 36 = 0의 두 근이 모두 양의 정수(두 근이 같아도 됨)가 되도록 하는 b의 모든 서로 다른 값의 합을 구하시오.",
        "hint": "근과 계수의 관계에 따라 두 근의 곱은 36입니다. 36을 두 양의 정수의 곱으로 나타내는 방법을 빠짐없이 나열하고, 각각의 합을 구하세요.",
        "working": "1) 두 근을 r, s라 하면 근과 계수의 관계에서 rs = 36, r + s = b.\n2) r ≤ s인 양의 정수 쌍을 모두 나열하면 (1, 36), (2, 18), (3, 12), (4, 9), (6, 6)입니다. (36의 약수 중 6 이하인 것: 1, 2, 3, 4, 6)\n3) 각 쌍의 합: 37, 20, 15, 13, 12. 서로 모두 다른 값입니다.\n4) 합: 37 + 20 + 15 + 13 + 12 = 97.\n5) 답: 97. 검산: 예를 들어 b = 12이면 x² − 12x + 36 = (x − 6)² = 0으로 중근 6을 가져 조건을 만족합니다."
      },
      "en": {
        "prompt": "Find the sum of all distinct values of b for which the quadratic equation x² − bx + 36 = 0 has two roots that are both positive integers (the two roots may be equal).",
        "hint": "By Vieta's formulas the product of the roots is 36. List every way to write 36 as a product of two positive integers and find each sum.",
        "working": "1) Let the roots be r and s. By Vieta's formulas, rs = 36 and r + s = b.\n2) List all pairs of positive integers with r ≤ s: (1, 36), (2, 18), (3, 12), (4, 9), (6, 6). (The divisors of 36 that are at most 6 are 1, 2, 3, 4, 6.)\n3) The sums are 37, 20, 15, 13, 12, all different.\n4) Total: 37 + 20 + 15 + 13 + 12 = 97.\n5) Answer: 97. Check: for b = 12, x² − 12x + 36 = (x − 6)² = 0 has the double root 6, which is allowed."
      },
      "zh-Hans": {
        "prompt": "二次方程 x² − bx + 36 = 0 的两个根都是正整数（两根可以相等）。求 b 的所有不同取值之和。",
        "hint": "由韦达定理，两根之积为 36。把 36 写成两个正整数之积的所有方式不重不漏地列出，并分别求和。",
        "working": "1) 设两根为 r、s，由韦达定理 rs = 36，r + s = b。\n2) 列出 r ≤ s 的所有正整数对：(1, 36)、(2, 18)、(3, 12)、(4, 9)、(6, 6)。（36 的不超过 6 的约数为 1、2、3、4、6。）\n3) 各对的和为 37、20、15、13、12，互不相同。\n4) 总和：37 + 20 + 15 + 13 + 12 = 97。\n5) 答案：97。检验：b = 12 时 x² − 12x + 36 = (x − 6)² = 0，有二重根 6，符合题意。"
      }
    }
  },
  {
    "number": 5,
    "answer": "-2",
    "tags": [
      "transformation",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면 위의 점 A(4, −3)에 다음 세 변환을 차례로 적용합니다. (i) 직선 y = x에 대한 대칭이동, (ii) 원점을 중심으로 반시계 방향으로 90° 회전, (iii) 오른쪽으로 6, 위쪽으로 2만큼 평행이동. 최종 점의 x좌표와 y좌표의 곱을 구하시오.",
        "hint": "직선 y = x에 대한 대칭이동은 좌표 (x, y)를 (y, x)로 바꿉니다. 원점 중심 반시계 방향 90° 회전은 (x, y)를 (−y, x)로 보냅니다. 한 단계씩 좌표를 따라가세요.",
        "working": "1) (i) y = x에 대한 대칭: (4, −3) → (−3, 4).\n2) (ii) 원점 중심 반시계 방향 90° 회전, (x, y) → (−y, x): (−3, 4) → (−4, −3).\n3) (iii) 오른쪽 6, 위쪽 2 평행이동: (−4, −3) → (−4 + 6, −3 + 2) = (2, −1).\n4) 최종 점은 (2, −1)이므로 좌표의 곱은 2 × (−1) = −2.\n5) 답: −2. 검산: 회전 전후로 원점으로부터의 거리가 5로 같음((−3, 4)와 (−4, −3) 모두 거리 5)을 확인했습니다."
      },
      "en": {
        "prompt": "The point A(4, −3) in the coordinate plane undergoes three transformations in order: (i) reflection across the line y = x, (ii) a 90° counterclockwise rotation about the origin, (iii) a translation 6 units right and 2 units up. What is the product of the x- and y-coordinates of the final point?",
        "hint": "Reflecting across y = x swaps the coordinates: (x, y) becomes (y, x). A 90° counterclockwise rotation about the origin sends (x, y) to (−y, x). Track the point one step at a time.",
        "working": "1) (i) Reflection across y = x: (4, −3) → (−3, 4).\n2) (ii) Rotation 90° counterclockwise about the origin, (x, y) → (−y, x): (−3, 4) → (−4, −3).\n3) (iii) Translate 6 right and 2 up: (−4, −3) → (−4 + 6, −3 + 2) = (2, −1).\n4) The final point is (2, −1), so the product of its coordinates is 2 × (−1) = −2.\n5) Answer: −2. Check: the distance from the origin is 5 both before and after the rotation, since (−3, 4) and (−4, −3) are both at distance 5."
      },
      "zh-Hans": {
        "prompt": "坐标平面上的点 A(4, −3) 依次经过三次变换：(i) 关于直线 y = x 的对称，(ii) 绕原点逆时针旋转 90°，(iii) 向右平移 6 个单位、向上平移 2 个单位。求最终得到的点的横坐标与纵坐标之积。",
        "hint": "关于直线 y = x 对称会交换坐标：(x, y) 变为 (y, x)。绕原点逆时针旋转 90° 把 (x, y) 变为 (−y, x)。一步一步地追踪点的坐标。",
        "working": "1) (i) 关于 y = x 对称：(4, −3) → (−3, 4)。\n2) (ii) 绕原点逆时针旋转 90°，(x, y) → (−y, x)：(−3, 4) → (−4, −3)。\n3) (iii) 向右 6、向上 2 平移：(−4, −3) → (−4 + 6, −3 + 2) = (2, −1)。\n4) 最终点为 (2, −1)，坐标之积为 2 × (−1) = −2。\n5) 答案：−2。检验：旋转前后到原点的距离都是 5，因为 (−3, 4) 与 (−4, −3) 到原点的距离均为 5。"
      }
    }
  },
  {
    "number": 6,
    "answer": "81",
    "tags": [
      "multiple",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "100 이상 500 이하의 정수 중에서 6의 배수 또는 15의 배수인 것은 모두 몇 개입니까?",
        "hint": "6의 배수의 개수와 15의 배수의 개수를 각각 센 뒤, 두 수의 공통 배수(최소공배수의 배수)가 두 번 세어졌음을 고려하세요.",
        "working": "1) 6의 배수: 가장 작은 것은 6 × 17 = 102, 가장 큰 것은 6 × 83 = 498이므로 83 − 17 + 1 = 67개.\n2) 15의 배수: 가장 작은 것은 15 × 7 = 105, 가장 큰 것은 15 × 33 = 495이므로 33 − 7 + 1 = 27개.\n3) 6과 15의 최소공배수는 30입니다. 30의 배수: 30 × 4 = 120부터 30 × 16 = 480까지 16 − 4 + 1 = 13개.\n4) 포함-배제 원리에 의해 67 + 27 − 13 = 81.\n5) 답: 81."
      },
      "en": {
        "prompt": "How many integers from 100 to 500, inclusive, are multiples of 6 or multiples of 15?",
        "hint": "Count the multiples of 6 and the multiples of 15 separately, then correct for the numbers counted twice, which are the multiples of the least common multiple.",
        "working": "1) Multiples of 6: the smallest is 6 × 17 = 102 and the largest is 6 × 83 = 498, giving 83 − 17 + 1 = 67.\n2) Multiples of 15: the smallest is 15 × 7 = 105 and the largest is 15 × 33 = 495, giving 33 − 7 + 1 = 27.\n3) The least common multiple of 6 and 15 is 30. Multiples of 30 run from 30 × 4 = 120 to 30 × 16 = 480, giving 16 − 4 + 1 = 13.\n4) By inclusion-exclusion, 67 + 27 − 13 = 81.\n5) Answer: 81."
      },
      "zh-Hans": {
        "prompt": "在 100 到 500（含两端）的整数中，是 6 的倍数或 15 的倍数的数共有多少个？",
        "hint": "分别数出 6 的倍数和 15 的倍数的个数，再减去被重复计数的数，也就是它们最小公倍数的倍数。",
        "working": "1) 6 的倍数：最小的是 6 × 17 = 102，最大的是 6 × 83 = 498，共 83 − 17 + 1 = 67 个。\n2) 15 的倍数：最小的是 15 × 7 = 105，最大的是 15 × 33 = 495，共 33 − 7 + 1 = 27 个。\n3) 6 与 15 的最小公倍数是 30。30 的倍数从 30 × 4 = 120 到 30 × 16 = 480，共 16 − 4 + 1 = 13 个。\n4) 由容斥原理，67 + 27 − 13 = 81。\n5) 答案：81。"
      }
    }
  },
  {
    "number": 7,
    "answer": "23/5",
    "tags": [
      "mode",
      "median-data",
      "mean",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "다섯 개의 양의 정수로 이루어진 목록의 중앙값은 4이고, 최빈값은 7 하나뿐입니다. 이 목록의 평균이 가질 수 있는 가장 큰 값을 구하시오.",
        "hint": "작은 수부터 a ≤ b ≤ c ≤ d ≤ e로 놓으면 c = 4입니다. 7이 유일한 최빈값이 되려면 7이 몇 번 나와야 하는지, 그러면 다른 수는 어떤 제약을 받는지 생각하세요.",
        "working": "1) 작은 순서로 a ≤ b ≤ c ≤ d ≤ e라 하면 중앙값이 4이므로 c = 4.\n2) 7이 유일한 최빈값이므로 7은 적어도 두 번 나오고, 다른 수는 모두 7보다 적게 나와야 합니다. 4 이후의 두 수 d, e가 7이 되어야 하므로 d = e = 7 (c = 4가 7일 수 없으므로 7은 정확히 두 번).\n3) 7이 두 번이므로 다른 수는 각각 한 번씩만 나올 수 있습니다. 따라서 a, b, 4는 서로 달라야 하고 a < b < 4.\n4) 합을 최대로 하려면 a + b가 최대여야 하므로 b = 3, a = 2. 목록은 2, 3, 4, 7, 7.\n5) 합 = 23이고 평균 = 23/5.\n6) 답: 23/5. 검산: 중앙값 4, 최빈값 7(두 번, 다른 수는 한 번씩)이며 a, b를 더 키우면 4와 같아지거나 순서가 깨집니다."
      },
      "en": {
        "prompt": "A list of five positive integers has median 4 and a unique mode of 7. What is the greatest possible value of the mean of the list?",
        "hint": "Write the numbers in order as a ≤ b ≤ c ≤ d ≤ e, so c = 4. Think about how many times 7 must appear for it to be the only mode, and what that forces on the other numbers.",
        "working": "1) Order the numbers a ≤ b ≤ c ≤ d ≤ e. The median is 4, so c = 4.\n2) For 7 to be the unique mode it must appear at least twice, and every other value must appear fewer times. Since c = 4, the 7s must be d and e, so d = e = 7, and 7 appears exactly twice.\n3) Every other value may then appear only once, so a, b and 4 are distinct, giving a < b < 4.\n4) To maximize the sum we maximize a + b, so b = 3 and a = 2. The list is 2, 3, 4, 7, 7.\n5) The sum is 23, so the mean is 23/5.\n6) Answer: 23/5. Check: the median is 4, the mode is 7 (twice, all others once), and making a or b larger would make it equal 4 or break the order."
      },
      "zh-Hans": {
        "prompt": "由五个正整数组成的一组数，中位数为 4，唯一的众数为 7。求这组数的平均数可能取到的最大值。",
        "hint": "把这组数从小到大排为 a ≤ b ≤ c ≤ d ≤ e，则 c = 4。想一想 7 至少要出现几次才能成为唯一的众数，这对其他数有什么限制。",
        "working": "1) 从小到大排列 a ≤ b ≤ c ≤ d ≤ e，中位数为 4，所以 c = 4。\n2) 7 是唯一的众数，所以 7 至少出现两次，其余各数出现次数都要更少。因为 c = 4，两个 7 只能是 d 和 e，即 d = e = 7，且 7 恰好出现两次。\n3) 于是其余各数只能各出现一次，所以 a、b、4 互不相同，即 a < b < 4。\n4) 要使总和最大，就要使 a + b 最大，所以 b = 3，a = 2。这组数为 2, 3, 4, 7, 7。\n5) 总和为 23，平均数为 23/5。\n6) 答案：23/5。检验：中位数为 4，众数为 7（出现两次，其余各一次）；若再增大 a 或 b，就会与 4 相等或破坏排序。"
      }
    }
  },
  {
    "number": 8,
    "answer": "8",
    "tags": [
      "difference-of-squares",
      "circle",
      "hyperbola"
    ],
    "version": {
      "ko": {
        "prompt": "쌍곡선 x² − y² = 45 위의 점 중에서 x좌표와 y좌표가 모두 정수이고, 원 x² + y² = 150의 내부(경계 제외)에 있는 점은 모두 몇 개입니까?",
        "hint": "x² − y² = (x − y)(x + y)로 인수분해하여 45의 약수 쌍으로 정수해를 모두 찾은 다음, 각 점이 x² + y² < 150을 만족하는지 확인하세요.",
        "working": "1) (x − y)(x + y) = 45. 45는 홀수이므로 두 인수는 모두 홀수이고 x, y는 정수가 됩니다.\n2) (x − y, x + y)로 가능한 쌍은 (1, 45), (3, 15), (5, 9), (9, 5), (15, 3), (45, 1)과 이들의 음수 쌍입니다.\n3) x = (두 인수의 합)/2, y = (x + y의 값 − x − y의 값)/2로 구하면 (23, 22), (9, 6), (7, 2), (7, −2), (9, −6), (23, −22)와 x좌표의 부호를 바꾼 점으로 모두 12개의 격자점이 있습니다.\n4) 원의 내부 조건: 7² + 2² = 53 < 150, 9² + 6² = 117 < 150, 23² + 22² = 1013 > 150.\n5) 따라서 (±7, ±2)의 4개와 (±9, ±6)의 4개, 모두 8개입니다.\n6) 답: 8."
      },
      "en": {
        "prompt": "How many points with integer coordinates lie on the hyperbola x² − y² = 45 and strictly inside the circle x² + y² = 150?",
        "hint": "Factor x² − y² = (x − y)(x + y) and use the factor pairs of 45 to find all integer solutions. Then test each point against x² + y² < 150.",
        "working": "1) (x − y)(x + y) = 45. Since 45 is odd, both factors are odd, so x and y are integers.\n2) The possible pairs (x − y, x + y) are (1, 45), (3, 15), (5, 9), (9, 5), (15, 3), (45, 1) and their negatives.\n3) Solving, x = (sum of factors)/2 and y = (second factor − first factor)/2 gives (23, 22), (9, 6), (7, 2), (7, −2), (9, −6), (23, −22), together with the points obtained by changing the sign of x, for 12 lattice points in all.\n4) Inside the circle: 7² + 2² = 53 < 150, 9² + 6² = 117 < 150, but 23² + 22² = 1013 > 150.\n5) So the points (±7, ±2) give 4 and (±9, ±6) give 4, for a total of 8.\n6) Answer: 8."
      },
      "zh-Hans": {
        "prompt": "双曲线 x² − y² = 45 上横、纵坐标都是整数，并且位于圆 x² + y² = 150 内部（不含圆周）的点共有多少个？",
        "hint": "把 x² − y² 分解为 (x − y)(x + y)，利用 45 的因数对求出所有整数解，再检验每个点是否满足 x² + y² < 150。",
        "working": "1) (x − y)(x + y) = 45。因为 45 是奇数，两个因数都是奇数，所以 x、y 都是整数。\n2) (x − y, x + y) 可能的因数对为 (1, 45)、(3, 15)、(5, 9)、(9, 5)、(15, 3)、(45, 1) 以及它们对应的负数对。\n3) 由 x = 两因数之和的一半，y = (第二个因数 − 第一个因数) 的一半，得到 (23, 22)、(9, 6)、(7, 2)、(7, −2)、(9, −6)、(23, −22)，再加上把 x 变号的点，共 12 个整点。\n4) 在圆内的条件：7² + 2² = 53 < 150，9² + 6² = 117 < 150，而 23² + 22² = 1013 > 150。\n5) 所以 (±7, ±2) 有 4 个，(±9, ±6) 有 4 个，共 8 个。\n6) 答案：8。"
      }
    }
  },
  {
    "number": 9,
    "answer": "648/7",
    "tags": [
      "arithmetic-sequence",
      "exponent",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y, z 가 이 순서대로 등차수열을 이루고 2^x · 4^y · 8^z = 2^36 을 만족한다. x² + y² + z² 의 최솟값을 기약분수로 구하시오.",
        "hint": "4 = 2², 8 = 2³ 으로 바꾸면 곱을 2의 거듭제곱 하나로 쓸 수 있습니다. 그러면 x, y, z 사이의 일차 조건이 나옵니다. 이 조건 아래에서 제곱의 합의 최솟값을 구할 때 코시-슈바르츠 부등식을 생각해 보세요. 등호가 성립하는 (x, y, z) 의 비가 등차수열인지도 확인해야 합니다.",
        "working": "1단계: 4^y = 2^(2y), 8^z = 2^(3z) 이므로 2^x · 4^y · 8^z = 2^(x+2y+3z) 이다. 따라서 x + 2y + 3z = 36 이다. 2단계: 코시-슈바르츠 부등식에서 (x + 2y + 3z)² ≤ (1² + 2² + 3²)(x² + y² + z²) 이다. 즉 36² = 1296 ≤ 14(x² + y² + z²) 이므로 x² + y² + z² ≥ 1296/14 = 648/7 이다. 3단계: 등호는 (x, y, z) 가 (1, 2, 3) 에 비례할 때 성립한다. (x, y, z) = k(1, 2, 3) 이라 하면 14k = 36 이므로 k = 18/7 이고 (x, y, z) = (18/7, 36/7, 54/7) 이다. 이 세 수는 공차 18/7 인 등차수열이므로 문제의 조건을 만족하고, 등호가 실제로 달성된다. 4단계(검산): x + 2y + 3z = (18 + 72 + 162)/7 = 252/7 = 36 이다. x² + y² + z² = (324 + 1296 + 2916)/49 = 4536/49 = 648/7 이다. 답: 648/7."
      },
      "en": {
        "prompt": "Real numbers x, y, z form an arithmetic sequence in that order and satisfy 2^x · 4^y · 8^z = 2^36. Find the minimum possible value of x² + y² + z², written as a fraction in lowest terms.",
        "hint": "Rewrite 4 = 2² and 8 = 2³ so the product becomes a single power of 2; this gives a linear condition on x, y, z. To minimize the sum of squares under that condition, think of the Cauchy-Schwarz inequality, and then check whether the equality case really is an arithmetic sequence.",
        "working": "Step 1: Since 4^y = 2^(2y) and 8^z = 2^(3z), we get 2^x · 4^y · 8^z = 2^(x+2y+3z). Hence x + 2y + 3z = 36. Step 2: By Cauchy-Schwarz, (x + 2y + 3z)² ≤ (1² + 2² + 3²)(x² + y² + z²). So 36² = 1296 ≤ 14(x² + y² + z²), which gives x² + y² + z² ≥ 1296/14 = 648/7. Step 3: Equality holds when (x, y, z) is proportional to (1, 2, 3). Let (x, y, z) = k(1, 2, 3); then 14k = 36, so k = 18/7 and (x, y, z) = (18/7, 36/7, 54/7). These form an arithmetic sequence with common difference 18/7, so the condition is met and the bound is attained. Step 4 (check): x + 2y + 3z = (18 + 72 + 162)/7 = 252/7 = 36. And x² + y² + z² = (324 + 1296 + 2916)/49 = 4536/49 = 648/7. Answer: 648/7."
      },
      "zh-Hans": {
        "prompt": "实数 x, y, z 依次成等差数列，且满足 2^x · 4^y · 8^z = 2^36。求 x² + y² + z² 的最小值，结果写成最简分数。",
        "hint": "把 4 = 2²、8 = 2³ 代入，乘积就变成 2 的一个幂，从而得到 x, y, z 的一个线性条件。在此条件下求平方和的最小值，可以考虑柯西不等式，并检验取等时的比例是否真的构成等差数列。",
        "working": "第1步：因为 4^y = 2^(2y)，8^z = 2^(3z)，所以 2^x · 4^y · 8^z = 2^(x+2y+3z)，于是 x + 2y + 3z = 36。第2步：由柯西不等式，(x + 2y + 3z)² ≤ (1² + 2² + 3²)(x² + y² + z²)，即 36² = 1296 ≤ 14(x² + y² + z²)，所以 x² + y² + z² ≥ 1296/14 = 648/7。第3步：当 (x, y, z) 与 (1, 2, 3) 成比例时取等号。设 (x, y, z) = k(1, 2, 3)，则 14k = 36，k = 18/7，(x, y, z) = (18/7, 36/7, 54/7)。这三个数是公差为 18/7 的等差数列，满足题设，所以最小值可以取到。第4步（检验）：x + 2y + 3z = (18 + 72 + 162)/7 = 252/7 = 36；x² + y² + z² = (324 + 1296 + 2916)/49 = 4536/49 = 648/7。答案：648/7。"
      }
    }
  },
  {
    "number": 10,
    "answer": "18750",
    "tags": [
      "regular-polygon",
      "distance-formula",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "정육각형 ABCDEF 에서 서로 마주 보는 두 꼭짓점이 A = (-1, 2), D = (7, 8) 이다. 꼭짓점 A 에서 나머지 다섯 꼭짓점 B, C, D, E, F 까지의 거리를 모두 곱한 값을 구하시오.",
        "hint": "A 와 D 는 마주 보는 꼭짓점이므로 AD 는 가장 긴 대각선입니다. 거리 공식으로 AD 를 구한 뒤, 정육각형에서 AD 가 한 변의 길이의 몇 배인지 생각해 보세요. 한 변의 길이를 알면 A 에서 각 꼭짓점까지의 거리가 모두 정해집니다.",
        "working": "1단계: 거리 공식으로 AD = √((7 - (-1))² + (8 - 2)²) = √(64 + 36) = 10 이다. 2단계: 정육각형에서 마주 보는 꼭짓점을 잇는 대각선은 외접원의 지름이고 한 변의 길이의 2배이다. 따라서 한 변의 길이는 s = 5 이다. 3단계: A 에서 각 꼭짓점까지의 거리는 AB = AF = 5, AC = AE = 5√3 (두 변 사이의 각이 120° 인 이등변삼각형이므로), AD = 10 이다. 4단계: 곱은 5 · 5√3 · 10 · 5√3 · 5 = (5 · 5 · 10 · 5 · 5) · (√3 · √3) = 6250 · 3 = 18750 이다. 5단계(검산): 정n각형에서 한 꼭짓점에서 나머지 꼭짓점까지의 거리의 곱은 n · R^(n-1) 이다. n = 6, R = 5 이므로 6 · 5^5 = 6 · 3125 = 18750 으로 일치한다. 답: 18750."
      },
      "en": {
        "prompt": "In a regular hexagon ABCDEF, the opposite vertices are A = (-1, 2) and D = (7, 8). Find the product of the distances from vertex A to each of the other five vertices B, C, D, E, F.",
        "hint": "A and D are opposite vertices, so AD is the longest diagonal. Use the distance formula to find AD, then think about how AD compares with the side length of a regular hexagon. Once you know the side length, every distance from A is determined.",
        "working": "Step 1: By the distance formula, AD = √((7 - (-1))² + (8 - 2)²) = √(64 + 36) = 10. Step 2: In a regular hexagon the diagonal joining opposite vertices is a diameter of the circumcircle and equals twice the side length. So the side is s = 5. Step 3: The distances from A are AB = AF = 5, AC = AE = 5√3 (isosceles triangle with apex angle 120°), and AD = 10. Step 4: The product is 5 · 5√3 · 10 · 5√3 · 5 = (5 · 5 · 10 · 5 · 5) · (√3 · √3) = 6250 · 3 = 18750. Step 5 (check): In a regular n-gon the product of distances from one vertex to the others is n · R^(n-1). With n = 6 and R = 5 this is 6 · 5^5 = 6 · 3125 = 18750, which agrees. Answer: 18750."
      },
      "zh-Hans": {
        "prompt": "正六边形 ABCDEF 中，相对的两个顶点为 A = (-1, 2)，D = (7, 8)。求顶点 A 到其余五个顶点 B, C, D, E, F 的距离之积。",
        "hint": "A 与 D 是相对顶点，所以 AD 是最长的对角线。先用距离公式求出 AD，再想想正六边形中 AD 与边长的关系。知道边长后，A 到各顶点的距离就都确定了。",
        "working": "第1步：由距离公式，AD = √((7 - (-1))² + (8 - 2)²) = √(64 + 36) = 10。第2步：正六边形中，连接相对顶点的对角线是外接圆的直径，等于边长的 2 倍，所以边长 s = 5。第3步：A 到各顶点的距离为 AB = AF = 5，AC = AE = 5√3（顶角为 120° 的等腰三角形），AD = 10。第4步：乘积为 5 · 5√3 · 10 · 5√3 · 5 = (5 · 5 · 10 · 5 · 5) · (√3 · √3) = 6250 · 3 = 18750。第5步（检验）：正 n 边形中，一个顶点到其余顶点的距离之积为 n · R^(n-1)。取 n = 6，R = 5，得 6 · 5^5 = 6 · 3125 = 18750，与上面一致。答案：18750。"
      }
    }
  },
  {
    "number": 11,
    "answer": "64/21",
    "tags": [
      "roots-of-unity",
      "complex-number"
    ],
    "version": {
      "ko": {
        "prompt": "ω = cos(π/3) + i sin(π/3) 일 때, k = 0, 1, 2, 3, 4, 5 에 대한 합 1/(2 - ω^k) 의 값을 기약분수로 구하시오.",
        "hint": "ω 는 1의 원시 6제곱근이므로 ω^0, ω^1, ..., ω^5 는 x^6 - 1 = 0 의 여섯 근입니다. x^6 - 1 = (x - 1)(x - ω)...(x - ω^5) 로 쓰고, 양변의 로그를 미분하면 1/(x - 근) 들의 합이 나옵니다.",
        "working": "1단계: ω^0, ..., ω^5 는 x^6 - 1 = 0 의 여섯 근이므로 P(x) = x^6 - 1 = (x - 1)(x - ω)...(x - ω^5) 이다. 2단계: 양변에 로그 미분을 하면 P'(x)/P(x) = Σ 1/(x - ω^k) 이다. 따라서 Σ 1/(x - ω^k) = 6x^5/(x^6 - 1) 이다. 3단계: x = 2 를 대입하면 6 · 32/(64 - 1) = 192/63 = 64/21 이다. 4단계(직접 검산): k = 0 이면 1/(2 - 1) = 1, k = 3 이면 ω^3 = -1 이므로 1/3 이다. k = 1, 5 는 켤레 쌍이며 |2 - ω|² = 3 이므로 1/(2 - ω) = (3/2 + (√3/2)i)/3 이고 쌍의 합은 1 이다. k = 2, 4 는 |2 - ω²|² = 25/4 + 3/4 = 7 이므로 쌍의 합은 5/7 이다. 전체는 1 + 1/3 + 1 + 5/7 = 2 + 22/21 = 64/21 로 일치한다. 답: 64/21."
      },
      "en": {
        "prompt": "Let ω = cos(π/3) + i sin(π/3). Find the value of the sum of 1/(2 - ω^k) over k = 0, 1, 2, 3, 4, 5, written as a fraction in lowest terms.",
        "hint": "ω is a primitive 6th root of unity, so ω^0, ω^1, ..., ω^5 are the six roots of x^6 - 1 = 0. Write x^6 - 1 = (x - 1)(x - ω)...(x - ω^5) and take the logarithmic derivative; it produces the sum of the terms 1/(x - root).",
        "working": "Step 1: ω^0, ..., ω^5 are the six roots of x^6 - 1 = 0, so P(x) = x^6 - 1 = (x - 1)(x - ω)...(x - ω^5). Step 2: Taking the logarithmic derivative gives P'(x)/P(x) = Σ 1/(x - ω^k). Hence Σ 1/(x - ω^k) = 6x^5/(x^6 - 1). Step 3: At x = 2 this is 6 · 32/(64 - 1) = 192/63 = 64/21. Step 4 (direct check): k = 0 gives 1/(2 - 1) = 1, and k = 3 gives ω^3 = -1, so 1/3. The terms k = 1, 5 are conjugates with |2 - ω|² = 3, so 1/(2 - ω) = (3/2 + (√3/2)i)/3 and the pair sums to 1. For k = 2, 4, |2 - ω²|² = 25/4 + 3/4 = 7, so the pair sums to 5/7. The total is 1 + 1/3 + 1 + 5/7 = 2 + 22/21 = 64/21, which matches. Answer: 64/21."
      },
      "zh-Hans": {
        "prompt": "设 ω = cos(π/3) + i sin(π/3)。求 k = 0, 1, 2, 3, 4, 5 时 1/(2 - ω^k) 之和，结果写成最简分数。",
        "hint": "ω 是 6 次本原单位根，所以 ω^0, ω^1, ..., ω^5 是 x^6 - 1 = 0 的六个根。把 x^6 - 1 写成 (x - 1)(x - ω)...(x - ω^5)，再对两边取对数求导，就得到各项 1/(x - 根) 之和。",
        "working": "第1步：ω^0, ..., ω^5 是 x^6 - 1 = 0 的六个根，所以 P(x) = x^6 - 1 = (x - 1)(x - ω)...(x - ω^5)。第2步：取对数求导，得 P'(x)/P(x) = Σ 1/(x - ω^k)，即 Σ 1/(x - ω^k) = 6x^5/(x^6 - 1)。第3步：代入 x = 2，得 6 · 32/(64 - 1) = 192/63 = 64/21。第4步（直接检验）：k = 0 时为 1/(2 - 1) = 1；k = 3 时 ω^3 = -1，为 1/3。k = 1, 5 互为共轭，|2 - ω|² = 3，故 1/(2 - ω) = (3/2 + (√3/2)i)/3，这一对之和为 1。k = 2, 4 时 |2 - ω²|² = 25/4 + 3/4 = 7，这一对之和为 5/7。总和为 1 + 1/3 + 1 + 5/7 = 2 + 22/21 = 64/21，与上面一致。答案：64/21。"
      }
    }
  },
  {
    "number": 12,
    "answer": "1/12",
    "tags": [
      "dice-probability",
      "complementary-counting",
      "inclusion-exclusion"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 주사위 4개를 동시에 던질 때, 1, 2, 3의 눈이 각각 적어도 한 번씩 나올 확률을 구하시오.",
        "hint": "여사건을 생각하세요. 1, 2, 3 중 적어도 하나가 나오지 않는 경우의 수를 포함-배제의 원리로 구한 뒤 전체에서 빼 보세요.",
        "working": "1. 전체 경우의 수는 6⁴ = 1296이다.\n2. 눈 i(i = 1, 2, 3)가 나오지 않는 사건을 Aᵢ라 하자. |Aᵢ| = 5⁴ = 625, |Aᵢ∩Aⱼ| = 4⁴ = 256, |A₁∩A₂∩A₃| = 3⁴ = 81이다.\n3. 포함-배제의 원리에 의해 1, 2, 3 중 적어도 하나가 나오지 않는 경우의 수는 3·625 − 3·256 + 81 = 1875 − 768 + 81 = 1188이다.\n4. 따라서 1, 2, 3이 모두 나오는 경우의 수는 1296 − 1188 = 108이다.\n5. 구하는 확률은 108/1296 = 1/12이다."
      },
      "en": {
        "prompt": "Four fair six-sided dice are rolled. Find the probability that each of 1, 2, and 3 appears at least once.",
        "hint": "Count the complement: the outcomes where at least one of 1, 2, 3 is missing. Use inclusion-exclusion, then subtract from the total.",
        "working": "1. The total number of outcomes is 6⁴ = 1296.\n2. Let Aᵢ (i = 1, 2, 3) be the event that the number i does not appear. Then |Aᵢ| = 5⁴ = 625, |Aᵢ∩Aⱼ| = 4⁴ = 256, and |A₁∩A₂∩A₃| = 3⁴ = 81.\n3. By inclusion-exclusion, the number of outcomes in which at least one of 1, 2, 3 is missing is 3·625 − 3·256 + 81 = 1875 − 768 + 81 = 1188.\n4. So the number of outcomes in which all of 1, 2, 3 appear is 1296 − 1188 = 108.\n5. The probability is 108/1296 = 1/12."
      },
      "zh-Hans": {
        "prompt": "同时掷四颗均匀的六面骰子,求 1、2、3 这三个点数各至少出现一次的概率。",
        "hint": "考虑对立事件:1、2、3 中至少有一个没有出现。用容斥原理求出这类结果的数目,再从总数中减去。",
        "working": "1. 所有可能的结果总数为 6⁴ = 1296。\n2. 设 Aᵢ(i = 1, 2, 3)表示点数 i 没有出现的事件,则 |Aᵢ| = 5⁴ = 625,|Aᵢ∩Aⱼ| = 4⁴ = 256,|A₁∩A₂∩A₃| = 3⁴ = 81。\n3. 由容斥原理,1、2、3 中至少有一个没有出现的结果数为 3·625 − 3·256 + 81 = 1875 − 768 + 81 = 1188。\n4. 因此 1、2、3 都出现的结果数为 1296 − 1188 = 108。\n5. 所求概率为 108/1296 = 1/12。"
      }
    }
  },
  {
    "number": 13,
    "answer": "294",
    "tags": [
      "coordinate-geometry",
      "area-decomposition",
      "pythagorean-triple"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면 위에 점 A = (0, 0), B = (21, 0) 이 있다. 점 C 는 x축 위쪽에 있고 AC = 17, BC = 10 이다. 점 D 는 x축 아래쪽에 있고 AD = 20, BD = 29 이다. 사각형 ACBD 의 넓이를 구하시오.",
        "hint": "C 와 D 의 좌표를 각각 연립방정식으로 구해도 되지만, 변의 길이를 먼저 살펴보세요. 17, 10, 21 과 20, 21, 29 에서 피타고라스 수가 숨어 있는지 찾아보고, 선분 AB 를 경계로 사각형을 두 삼각형으로 나누세요.",
        "working": "1단계: C = (x, y) (y > 0) 라 하면 x² + y² = 289, (x - 21)² + y² = 100 이다. 두 식을 빼면 -42x + 441 = -189 이므로 x = 15 이고 y² = 289 - 225 = 64, y = 8 이다. 즉 C = (15, 8) 이다. 2단계: D = (p, q) (q < 0) 라 하면 p² + q² = 400, (p - 21)² + q² = 841 이다. 두 식을 빼면 -42p + 441 = 441 이므로 p = 0 이고 q = -20 이다. 즉 D = (0, -20) 이다. 3단계: 선분 CD 는 y = 0 에서 x = 15 - 15 · 8/28 = 75/7 (약 10.7) 로 AB 위의 점 (0 < x < 21) 을 지나므로 사각형 ACBD 는 볼록하고, 대각선 AB 가 이를 두 삼각형으로 나눈다. 4단계: 삼각형 ABC 의 넓이는 (1/2) · 21 · 8 = 84 이다 (높이 8 은 8-15-17 과 6-8-10 의 직각삼각형으로도 확인된다). 삼각형 ABD 는 20² + 21² = 400 + 441 = 841 = 29² 이므로 A 에서 직각이고 넓이는 (1/2) · 20 · 21 = 210 이다. 5단계: 사각형의 넓이는 84 + 210 = 294 이다. 6단계(검산): 신발끈 공식으로 A(0,0), C(15,8), B(21,0), D(0,-20) 를 계산하면 (1/2)|0·8 - 15·0 + 15·0 - 21·8 + 21·(-20) - 0·0 + 0·0 - 0·(-20)| = (1/2)|-168 - 420| = 294 이다. 답: 294."
      },
      "en": {
        "prompt": "In the coordinate plane, A = (0, 0) and B = (21, 0). Point C lies above the x-axis with AC = 17 and BC = 10. Point D lies below the x-axis with AD = 20 and BD = 29. Find the area of quadrilateral ACBD.",
        "hint": "You could solve for C and D with systems of equations, but first look at the side lengths. See whether Pythagorean triples hide in 17, 10, 21 and in 20, 21, 29, and split the quadrilateral into two triangles along segment AB.",
        "working": "Step 1: Let C = (x, y) with y > 0. Then x² + y² = 289 and (x - 21)² + y² = 100. Subtracting gives -42x + 441 = -189, so x = 15 and y² = 289 - 225 = 64, y = 8. So C = (15, 8). Step 2: Let D = (p, q) with q < 0. Then p² + q² = 400 and (p - 21)² + q² = 841. Subtracting gives -42p + 441 = 441, so p = 0 and q = -20. So D = (0, -20). Step 3: Segment CD meets y = 0 at x = 15 - 15 · 8/28 = 75/7 (about 10.7), a point strictly inside AB, so ACBD is convex and diagonal AB splits it into two triangles. Step 4: Triangle ABC has area (1/2) · 21 · 8 = 84 (the height 8 also fits the right triangles 8-15-17 and 6-8-10). Triangle ABD satisfies 20² + 21² = 400 + 441 = 841 = 29², so the right angle is at A and its area is (1/2) · 20 · 21 = 210. Step 5: The area of the quadrilateral is 84 + 210 = 294. Step 6 (check): The shoelace formula for A(0,0), C(15,8), B(21,0), D(0,-20) gives (1/2)|0·8 - 15·0 + 15·0 - 21·8 + 21·(-20) - 0·0 + 0·0 - 0·(-20)| = (1/2)|-168 - 420| = 294. Answer: 294."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，A = (0, 0)，B = (21, 0)。点 C 在 x 轴上方，且 AC = 17，BC = 10。点 D 在 x 轴下方，且 AD = 20，BD = 29。求四边形 ACBD 的面积。",
        "hint": "可以分别用方程组求出 C 和 D 的坐标，但先观察各边长：看看 17、10、21 与 20、21、29 中是否藏着勾股数，并沿线段 AB 把四边形分成两个三角形。",
        "working": "第1步：设 C = (x, y)，y > 0，则 x² + y² = 289，(x - 21)² + y² = 100。两式相减得 -42x + 441 = -189，所以 x = 15，y² = 289 - 225 = 64，y = 8，即 C = (15, 8)。第2步：设 D = (p, q)，q < 0，则 p² + q² = 400，(p - 21)² + q² = 841。相减得 -42p + 441 = 441，所以 p = 0，q = -20，即 D = (0, -20)。第3步：线段 CD 与 y = 0 交于 x = 15 - 15 · 8/28 = 75/7（约 10.7），在 AB 内部，所以四边形 ACBD 是凸的，对角线 AB 把它分成两个三角形。第4步：三角形 ABC 的面积为 (1/2) · 21 · 8 = 84（高 8 也可由直角三角形 8-15-17 与 6-8-10 看出）。三角形 ABD 满足 20² + 21² = 400 + 441 = 841 = 29²，所以在 A 处为直角，面积为 (1/2) · 20 · 21 = 210。第5步：四边形面积为 84 + 210 = 294。第6步（检验）：对 A(0,0)、C(15,8)、B(21,0)、D(0,-20) 用鞋带公式，得 (1/2)|0·8 - 15·0 + 15·0 - 21·8 + 21·(-20) - 0·0 + 0·0 - 0·(-20)| = (1/2)|-168 - 420| = 294。答案：294。"
      }
    }
  },
  {
    "number": 14,
    "answer": "7/4",
    "tags": [
      "coordinate-geometry",
      "vector",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면 위에 O = (0, 0), A = (3, 4), B = (5, 12) 가 있다. 원점을 지나면서 각 AOB 를 이등분하는 직선의 기울기를 구하시오.",
        "hint": "두 벡터 OA, OB 를 각각 단위벡터로 만들어 더하면 어떤 방향이 나올까요? 마름모의 대각선은 꼭지각을 이등분한다는 사실을 이용해 보세요. 결과는 반각 공식으로 검산할 수 있습니다.",
        "working": "1단계: |OA| = 5, |OB| = 13 이므로 단위벡터는 OA/5 = (3/5, 4/5), OB/13 = (5/13, 12/13) 이다. 2단계: 길이가 같은 두 벡터를 변으로 하는 평행사변형은 마름모이고, 그 대각선은 꼭지각을 이등분한다. 따라서 이등분선의 방향벡터는 (3/5 + 5/13, 4/5 + 12/13) = (64/65, 112/65) 이고, 이는 (4, 7) 과 평행하다. 3단계: 기울기는 112/64 = 7/4 이다. 4단계(삼각함수 검산): α 를 OA 가 x축과 이루는 각이라 하면 tan α = 4/3 이고 OB 의 기울기는 12/5 이다. θ = ∠AOB 에 대해 tan θ = (12/5 - 4/3)/(1 + (12/5)(4/3)) = (16/15)/(63/15) = 16/63 이다. 또 cos θ = (OA · OB)/(5 · 13) = 63/65, sin θ = 16/65 이므로 tan(θ/2) = sin θ/(1 + cos θ) = (16/65)/(128/65) = 1/8 이다. 이등분선의 기울기는 tan(α + θ/2) = (4/3 + 1/8)/(1 - (4/3)(1/8)) = (35/24)/(5/6) = 7/4 로 일치한다. 답: 7/4."
      },
      "en": {
        "prompt": "In the coordinate plane, O = (0, 0), A = (3, 4) and B = (5, 12). Find the slope of the line through the origin that bisects angle AOB.",
        "hint": "What direction do you get by adding the unit vectors along OA and OB? Use the fact that a diagonal of a rhombus bisects the angle at its vertex. You can check the result with a half-angle formula.",
        "working": "Step 1: |OA| = 5 and |OB| = 13, so the unit vectors are OA/5 = (3/5, 4/5) and OB/13 = (5/13, 12/13). Step 2: Two vectors of equal length span a rhombus, and its diagonal bisects the angle between them. So the bisector has direction (3/5 + 5/13, 4/5 + 12/13) = (64/65, 112/65), which is parallel to (4, 7). Step 3: The slope is 112/64 = 7/4. Step 4 (trigonometric check): Let α be the angle OA makes with the x-axis, so tan α = 4/3, and OB has slope 12/5. For θ = ∠AOB, tan θ = (12/5 - 4/3)/(1 + (12/5)(4/3)) = (16/15)/(63/15) = 16/63. Also cos θ = (OA · OB)/(5 · 13) = 63/65 and sin θ = 16/65, so tan(θ/2) = sin θ/(1 + cos θ) = (16/65)/(128/65) = 1/8. The bisector has slope tan(α + θ/2) = (4/3 + 1/8)/(1 - (4/3)(1/8)) = (35/24)/(5/6) = 7/4, which agrees. Answer: 7/4."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，O = (0, 0)，A = (3, 4)，B = (5, 12)。求过原点且平分角 AOB 的直线的斜率。",
        "hint": "把向量 OA、OB 分别化为单位向量再相加，会得到什么方向？利用菱形的对角线平分顶角这一事实。结果可以用半角公式检验。",
        "working": "第1步：|OA| = 5，|OB| = 13，所以单位向量为 OA/5 = (3/5, 4/5)，OB/13 = (5/13, 12/13)。第2步：以两个等长向量为邻边的平行四边形是菱形，其对角线平分顶角。因此角平分线的方向向量为 (3/5 + 5/13, 4/5 + 12/13) = (64/65, 112/65)，与 (4, 7) 平行。第3步：斜率为 112/64 = 7/4。第4步（三角检验）：设 α 为 OA 与 x 轴正向的夹角，则 tan α = 4/3，OB 的斜率为 12/5。设 θ = ∠AOB，则 tan θ = (12/5 - 4/3)/(1 + (12/5)(4/3)) = (16/15)/(63/15) = 16/63。又 cos θ = (OA · OB)/(5 · 13) = 63/65，sin θ = 16/65，所以 tan(θ/2) = sin θ/(1 + cos θ) = (16/65)/(128/65) = 1/8。角平分线的斜率为 tan(α + θ/2) = (4/3 + 1/8)/(1 - (4/3)(1/8)) = (35/24)/(5/6) = 7/4，与上面一致。答案：7/4。"
      }
    }
  },
  {
    "number": 15,
    "answer": "180",
    "tags": [
      "modular-arithmetic",
      "multiplicative-order",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "1 이상 100 이하의 정수 n 중에서 3^n - 1 이 1001 로 나누어떨어지는 모든 n 의 합을 구하시오.",
        "hint": "1001 = 7 · 11 · 13 이고 세 소수는 서로 다릅니다. 따라서 1001 로 나누어떨어질 조건은 7, 11, 13 으로 각각 나누어떨어질 조건과 같습니다. 각 소수에서 3 의 곱셈에 대한 위수(처음으로 3^m ≡ 1 이 되는 m)를 구하고, 그 위수들의 최소공배수를 생각해 보세요.",
        "working": "1단계: 1001 = 7 · 11 · 13 이고 세 수는 서로소이므로 1001 | 3^n - 1 은 7, 11, 13 이 각각 3^n - 1 을 나누는 것과 같다. 2단계: mod 7 에서 3 의 거듭제곱은 3, 2, 6, 4, 5, 1 이므로 위수는 6 이다. mod 11 에서는 3, 9, 5, 4, 1 이므로 위수는 5 이다. mod 13 에서는 3, 9, 1 이므로 위수는 3 이다. 3단계: 3^n ≡ 1 (mod p) 이려면 n 이 그 소수에서의 위수의 배수여야 한다. 따라서 세 조건을 모두 만족하는 n 은 lcm(6, 5, 3) = 30 의 배수이다. 4단계: 100 이하의 30 의 배수는 30, 60, 90 이므로 합은 180 이다. 5단계(검산): 3^30 = (3^6)^5 ≡ 1 (mod 7), 3^30 = (3^5)^6 ≡ 1 (mod 11), 3^30 = (3^3)^10 ≡ 1 (mod 13) 이다. 반대로 30 보다 작은 양의 정수 n 은 6, 5, 3 의 공배수가 될 수 없으므로 조건을 만족하지 않는다. 답: 180."
      },
      "en": {
        "prompt": "Find the sum of all integers n with 1 ≤ n ≤ 100 for which 3^n - 1 is divisible by 1001.",
        "hint": "Note that 1001 = 7 · 11 · 13 is a product of distinct primes, so divisibility by 1001 is the same as divisibility by 7, 11 and 13 separately. Find the multiplicative order of 3 modulo each prime (the least m with 3^m ≡ 1) and think about the least common multiple of those orders.",
        "working": "Step 1: Since 1001 = 7 · 11 · 13 with pairwise coprime factors, 1001 | 3^n - 1 holds exactly when each of 7, 11, 13 divides 3^n - 1. Step 2: Modulo 7 the powers of 3 are 3, 2, 6, 4, 5, 1, so the order is 6. Modulo 11 they are 3, 9, 5, 4, 1, so the order is 5. Modulo 13 they are 3, 9, 1, so the order is 3. Step 3: 3^n ≡ 1 (mod p) holds exactly when n is a multiple of the order for that prime. So all three conditions hold exactly when n is a multiple of lcm(6, 5, 3) = 30. Step 4: The multiples of 30 up to 100 are 30, 60, 90, with sum 180. Step 5 (check): 3^30 = (3^6)^5 ≡ 1 (mod 7), 3^30 = (3^5)^6 ≡ 1 (mod 11), and 3^30 = (3^3)^10 ≡ 1 (mod 13). Conversely, no positive n below 30 is a common multiple of 6, 5 and 3, so none works. Answer: 180."
      },
      "zh-Hans": {
        "prompt": "求所有满足 1 ≤ n ≤ 100 且 3^n - 1 能被 1001 整除的整数 n 之和。",
        "hint": "注意 1001 = 7 · 11 · 13 是三个不同素数之积，所以被 1001 整除等价于分别被 7、11、13 整除。分别求出 3 在模各素数下的乘法阶（使 3^m ≡ 1 的最小正整数 m），再考虑这些阶的最小公倍数。",
        "working": "第1步：因为 1001 = 7 · 11 · 13 且三个因数两两互素，所以 1001 | 3^n - 1 当且仅当 7、11、13 都整除 3^n - 1。第2步：模 7 时 3 的幂依次为 3, 2, 6, 4, 5, 1，阶为 6；模 11 时依次为 3, 9, 5, 4, 1，阶为 5；模 13 时依次为 3, 9, 1，阶为 3。第3步：3^n ≡ 1 (mod p) 当且仅当 n 是该素数下阶的倍数。所以三个条件同时成立当且仅当 n 是 lcm(6, 5, 3) = 30 的倍数。第4步：不超过 100 的 30 的倍数为 30, 60, 90，和为 180。第5步（检验）：3^30 = (3^6)^5 ≡ 1 (mod 7)，3^30 = (3^5)^6 ≡ 1 (mod 11)，3^30 = (3^3)^10 ≡ 1 (mod 13)。反之，小于 30 的正整数不可能同时是 6、5、3 的倍数，因此都不满足。答案：180。"
      }
    }
  },
  {
    "number": 16,
    "answer": "33/16",
    "tags": [
      "logarithm",
      "substitution",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "방정식 (log_2 x) · (log_4 (8x)) = 2 를 만족하는 모든 실수 x 의 합을 기약분수로 구하시오.",
        "hint": "log_4 (8x) 를 밑이 2 인 로그로 바꾸세요. 그러면 t = log_2 x 에 대한 이차방정식이 됩니다. t 를 구한 뒤 x = 2^t 로 되돌리고, 진수 조건 x > 0 도 확인하세요.",
        "working": "1단계: 진수 조건에서 x > 0 이다. log_4 (8x) = log_2 (8x)/log_2 4 = (3 + log_2 x)/2 이다. 2단계: t = log_2 x 로 놓으면 방정식은 t · (3 + t)/2 = 2 이다. 즉 t² + 3t - 4 = 0 이고 (t + 4)(t - 1) = 0 이므로 t = 1 또는 t = -4 이다. 3단계: x = 2^t 이므로 x = 2 또는 x = 1/16 이다. 둘 다 x > 0 이다. 4단계(검산): x = 2 이면 log_2 2 = 1, log_4 16 = 2 이므로 곱은 2 이다. x = 1/16 이면 log_2 (1/16) = -4, 8x = 1/2 이고 log_4 (1/2) = -1/2 이므로 곱은 (-4)(-1/2) = 2 이다. 5단계: 해의 합은 2 + 1/16 = 33/16 이다. 답: 33/16."
      },
      "en": {
        "prompt": "Find the sum of all real x satisfying (log_2 x) · (log_4 (8x)) = 2. Give the answer as a fraction in lowest terms.",
        "hint": "Convert log_4 (8x) to a base-2 logarithm. The equation then becomes a quadratic in t = log_2 x. After solving for t, return to x = 2^t, and remember the domain condition x > 0.",
        "working": "Step 1: The domain requires x > 0. Also log_4 (8x) = log_2 (8x)/log_2 4 = (3 + log_2 x)/2. Step 2: Put t = log_2 x. The equation becomes t · (3 + t)/2 = 2, i.e. t² + 3t - 4 = 0, which factors as (t + 4)(t - 1) = 0. So t = 1 or t = -4. Step 3: Since x = 2^t, we get x = 2 or x = 1/16, both positive. Step 4 (check): For x = 2, log_2 2 = 1 and log_4 16 = 2, so the product is 2. For x = 1/16, log_2 (1/16) = -4, 8x = 1/2 and log_4 (1/2) = -1/2, so the product is (-4)(-1/2) = 2. Step 5: The sum of the solutions is 2 + 1/16 = 33/16. Answer: 33/16."
      },
      "zh-Hans": {
        "prompt": "求满足方程 (log_2 x) · (log_4 (8x)) = 2 的所有实数 x 之和，结果写成最简分数。",
        "hint": "把 log_4 (8x) 换成以 2 为底的对数，方程就变成关于 t = log_2 x 的二次方程。解出 t 后用 x = 2^t 还原，并注意真数条件 x > 0。",
        "working": "第1步：真数条件要求 x > 0。又 log_4 (8x) = log_2 (8x)/log_2 4 = (3 + log_2 x)/2。第2步：令 t = log_2 x，方程变为 t · (3 + t)/2 = 2，即 t² + 3t - 4 = 0，分解为 (t + 4)(t - 1) = 0，所以 t = 1 或 t = -4。第3步：由 x = 2^t 得 x = 2 或 x = 1/16，都满足 x > 0。第4步（检验）：x = 2 时，log_2 2 = 1，log_4 16 = 2，乘积为 2；x = 1/16 时，log_2 (1/16) = -4，8x = 1/2，log_4 (1/2) = -1/2，乘积为 (-4)(-1/2) = 2。第5步：两个解之和为 2 + 1/16 = 33/16。答案：33/16。"
      }
    }
  },
  {
    "number": 17,
    "answer": "1120",
    "tags": [
      "multiplication-principle",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "각 자리의 숫자가 모두 서로 다른 네 자리 양의 정수 중에서 4 의 배수인 것은 모두 몇 개인지 구하시오.",
        "hint": "4 의 배수는 끝의 두 자리만으로 결정됩니다. 먼저 숫자가 서로 다른 두 자리 끝자리 후보를 모두 찾고, 그 안에 0 이 있는 경우와 없는 경우로 나누어 앞의 두 자리를 곱의 법칙으로 세어 보세요. 천의 자리는 0 이 될 수 없다는 점에 주의하세요.",
        "working": "1단계: 네 자리 수 abcd 가 4 의 배수일 필요충분조건은 두 자리 수 cd 가 4 의 배수인 것이다. 2단계: 00 부터 96 까지 4 의 배수는 25 개이고 이 중 c = d 인 00, 44, 88 을 빼면 22 개가 남는다. 이 중 0 을 포함하는 것은 04, 08, 20, 40, 60, 80 의 6 개이고, 0 을 포함하지 않는 것은 12, 16, 24, 28, 32, 36, 48, 52, 56, 64, 68, 72, 76, 84, 92, 96 의 16 개이다. 3단계(끝이 0 을 포함하는 경우): 끝 두 자리에 0 과 어떤 0 이 아닌 수가 쓰였다. 천의 자리 a 는 0 이 아니고 그 수와도 달라야 하므로 9 - 1 = 8 가지이다. 백의 자리 b 는 이미 쓰인 세 숫자를 피하므로 10 - 3 = 7 가지이다. 따라서 한 끝자리마다 8 · 7 = 56 개이고 모두 6 · 56 = 336 개이다. 4단계(끝이 0 을 포함하지 않는 경우): 끝 두 자리는 서로 다른 0 이 아닌 숫자이다. a 는 0 이 아니고 c, d 와 달라야 하므로 9 - 2 = 7 가지이다. b 는 0 도 쓸 수 있고 a, c, d 만 피하면 되므로 10 - 3 = 7 가지이다. 따라서 한 끝자리마다 7 · 7 = 49 개이고 모두 16 · 49 = 784 개이다. 5단계: 전체는 336 + 784 = 1120 개이다. 6단계(검산): 숫자가 서로 다른 네 자리 수는 모두 9 · 9 · 8 · 7 = 4536 개이고 그 중 1120 개는 약 24.7% 로 대략 4 분의 1 이므로 합리적이다. 답: 1120."
      },
      "en": {
        "prompt": "How many four-digit positive integers with all four digits distinct are divisible by 4?",
        "hint": "Divisibility by 4 depends only on the last two digits. First list every possible pair of distinct last digits, then split into cases where the pair contains 0 and where it does not, and count the first two digits with the multiplication principle. Remember the thousands digit cannot be 0.",
        "working": "Step 1: A four-digit number abcd is divisible by 4 exactly when the two-digit number cd is divisible by 4. Step 2: From 00 to 96 there are 25 multiples of 4; removing 00, 44, 88 (where c = d) leaves 22. Of these, 04, 08, 20, 40, 60, 80 contain 0 (6 of them), and 12, 16, 24, 28, 32, 36, 48, 52, 56, 64, 68, 72, 76, 84, 92, 96 do not (16 of them). Step 3 (endings containing 0): The last two digits use 0 and one nonzero digit. The thousands digit a must be nonzero and different from that digit: 9 - 1 = 8 choices. The hundreds digit b avoids the three digits already used: 10 - 3 = 7 choices. That gives 8 · 7 = 56 numbers per ending, and 6 · 56 = 336 in all. Step 4 (endings without 0): The last two digits are distinct nonzero digits. The digit a must be nonzero and differ from c and d: 9 - 2 = 7 choices. The digit b may be 0 and only avoids a, c, d: 10 - 3 = 7 choices. That gives 7 · 7 = 49 per ending, and 16 · 49 = 784 in all. Step 5: The total is 336 + 784 = 1120. Step 6 (check): There are 9 · 9 · 8 · 7 = 4536 four-digit numbers with distinct digits, and 1120 is about 24.7% of them, close to one quarter as expected for divisibility by 4. Answer: 1120."
      },
      "zh-Hans": {
        "prompt": "各位数字互不相同的四位正整数中，能被 4 整除的有多少个？",
        "hint": "能否被 4 整除只取决于末两位数字。先列出所有数字不同的末两位，再按末两位是否含 0 分情况，用乘法原理数前两位。注意千位不能为 0。",
        "working": "第1步：四位数 abcd 能被 4 整除当且仅当两位数 cd 能被 4 整除。第2步：从 00 到 96 共有 25 个 4 的倍数，去掉 c = d 的 00、44、88，还剩 22 个。其中含 0 的有 04、08、20、40、60、80，共 6 个；不含 0 的有 12、16、24、28、32、36、48、52、56、64、68、72、76、84、92、96，共 16 个。第3步（末两位含 0）：末两位用了 0 和一个非零数字。千位 a 不能为 0，也不能与那个数字相同，有 9 - 1 = 8 种；百位 b 要避开已用的三个数字，有 10 - 3 = 7 种。每个末两位对应 8 · 7 = 56 个数，共 6 · 56 = 336 个。第4步（末两位不含 0）：末两位是两个不同的非零数字。千位 a 不为 0 且不同于 c、d，有 9 - 2 = 7 种；百位 b 可以取 0，只需避开 a、c、d，有 10 - 3 = 7 种。每个末两位对应 7 · 7 = 49 个数，共 16 · 49 = 784 个。第5步：总数为 336 + 784 = 1120。第6步（检验）：各位数字互不相同的四位数共有 9 · 9 · 8 · 7 = 4536 个，1120 约占 24.7%，接近四分之一，与被 4 整除的预期相符。答案：1120。"
      }
    }
  },
  {
    "number": 18,
    "answer": "22",
    "tags": [
      "process-simulation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대해 n이 1이 될 때까지 다음 과정을 반복한다. n이 짝수이면 n을 n/2로 바꾼다. n이 3 이상의 홀수이면 n − 1 과 n + 1 중 4의 배수인 것으로 바꾼다. 1이 될 때까지 바꾼 횟수를 f(n)이라 하자(f(1) = 0). 예를 들어 3 → 4 → 2 → 1 이므로 f(3) = 3 이다. 1 ≤ n ≤ 100 인 정수 n 중 f(n) = 7 인 것은 모두 몇 개인가?",
        "hint": "앞으로 따라가기보다 거꾸로 생각하세요. 어떤 수 m으로 바로 이어지는 수가 무엇인지를 m이 4의 배수인 경우와 아닌 경우로 나누어 찾아 보세요.",
        "working": "1단계: 수 m(≥ 2)으로 바로 이어지는 수를 찾는다. 짝수 2m은 항상 m으로 간다. 홀수 n이 m으로 가려면 m이 n − 1 또는 n + 1 이면서 4의 배수여야 한다. 따라서 m이 4의 배수이면 m − 1, m + 1 도 m으로 가고, 4의 배수가 아니면 2m 하나뿐이다. 2단계: f(n) = k 인 n의 집합을 S_k라 하면 S_0 = {1}, S_1 = {2}, S_2 = {4}, S_3 = {8, 3, 5}, S_4 = {16, 7, 9, 6, 10}, S_5 = {32, 15, 17, 14, 18, 12, 20} 이다. 3단계: S_6 은 32 → 64, 31, 33 / 15 → 30 / 17 → 34 / 14 → 28 / 18 → 36 / 12 → 24, 11, 13 / 20 → 40, 19, 21 로 13개이다. 4단계: S_7 은 64 → 128, 63, 65 / 31 → 62 / 33 → 66 / 30 → 60 / 34 → 68 / 28 → 56, 27, 29 / 36 → 72, 35, 37 / 24 → 48, 23, 25 / 11 → 22 / 13 → 26 / 40 → 80, 39, 41 / 19 → 38 / 21 → 42 로 모두 23개이다(서로 다른 수는 다른 수로 가므로 겹치지 않는다). 5단계: 이 중 100을 넘는 것은 128 하나뿐이므로 23 − 1 = 22 이다. 검산: 63 → 64 → 32 → 16 → 8 → 4 → 2 → 1 로 정확히 7번이고, 개수는 S_k의 크기 1, 1, 1, 3, 5, 7, 13, 23 에서 |S_(k+1)| = |S_k| + 2·(S_k 안의 4의 배수 개수) 와도 맞는다. 답: 22."
      },
      "en": {
        "prompt": "For a positive integer n, repeat the following until n becomes 1: if n is even, replace n by n/2; if n is odd and at least 3, replace n by whichever of n − 1 and n + 1 is a multiple of 4. Let f(n) be the number of replacements needed to reach 1, with f(1) = 0. For example, f(3) = 3 because 3 → 4 → 2 → 1. How many integers n with 1 ≤ n ≤ 100 satisfy f(n) = 7?",
        "hint": "Instead of following each number forward, work backward. For a number m, find which numbers move directly to m, splitting into the cases where m is a multiple of 4 and where it is not.",
        "working": "Step 1: Find the numbers that move directly to m (m ≥ 2). The even number 2m always moves to m. An odd n moves to m only if m equals n − 1 or n + 1 and is a multiple of 4. So if 4 divides m, then m − 1 and m + 1 also move to m; otherwise only 2m does. Step 2: Let S_k be the set of n with f(n) = k. Then S_0 = {1}, S_1 = {2}, S_2 = {4}, S_3 = {8, 3, 5}, S_4 = {16, 7, 9, 6, 10}, S_5 = {32, 15, 17, 14, 18, 12, 20}. Step 3: S_6 comes from 32 → 64, 31, 33; 15 → 30; 17 → 34; 14 → 28; 18 → 36; 12 → 24, 11, 13; 20 → 40, 19, 21, giving 13 numbers. Step 4: S_7 comes from 64 → 128, 63, 65; 31 → 62; 33 → 66; 30 → 60; 34 → 68; 28 → 56, 27, 29; 36 → 72, 35, 37; 24 → 48, 23, 25; 11 → 22; 13 → 26; 40 → 80, 39, 41; 19 → 38; 21 → 42, which is 23 numbers in all (different numbers move to different numbers, so there is no overlap). Step 5: Only 128 exceeds 100, so the count is 23 − 1 = 22. Check: 63 → 64 → 32 → 16 → 8 → 4 → 2 → 1 takes exactly 7 steps, and the sizes 1, 1, 1, 3, 5, 7, 13, 23 obey |S_(k+1)| = |S_k| + 2·(number of multiples of 4 in S_k). Answer: 22."
      },
      "zh-Hans": {
        "prompt": "对正整数 n，重复下列操作直到 n 变为 1：若 n 为偶数，则把 n 换成 n/2；若 n 为不小于 3 的奇数，则把 n 换成 n − 1 与 n + 1 中是 4 的倍数的那个。设 f(n) 为变到 1 所需的操作次数，规定 f(1) = 0。例如 3 → 4 → 2 → 1，所以 f(3) = 3。在 1 ≤ n ≤ 100 的整数中，满足 f(n) = 7 的 n 一共有多少个？",
        "hint": "与其从前往后模拟，不如倒推。对于某个数 m，分 m 是 4 的倍数和不是 4 的倍数两种情况，找出哪些数一步就会变成 m。",
        "working": "第1步：找出一步变成 m（m ≥ 2）的数。偶数 2m 总是变成 m。奇数 n 要变成 m，必须 m 等于 n − 1 或 n + 1 且是 4 的倍数。所以当 4 整除 m 时，m − 1 与 m + 1 也会变成 m；否则只有 2m。第2步：设 S_k 为满足 f(n) = k 的 n 的集合，则 S_0 = {1}，S_1 = {2}，S_2 = {4}，S_3 = {8, 3, 5}，S_4 = {16, 7, 9, 6, 10}，S_5 = {32, 15, 17, 14, 18, 12, 20}。第3步：S_6 由 32 → 64, 31, 33；15 → 30；17 → 34；14 → 28；18 → 36；12 → 24, 11, 13；20 → 40, 19, 21 得到，共 13 个数。第4步：S_7 由 64 → 128, 63, 65；31 → 62；33 → 66；30 → 60；34 → 68；28 → 56, 27, 29；36 → 72, 35, 37；24 → 48, 23, 25；11 → 22；13 → 26；40 → 80, 39, 41；19 → 38；21 → 42 得到，共 23 个数（不同的数变成不同的数，所以不会重复）。第5步：其中只有 128 超过 100，所以个数为 23 − 1 = 22。检验：63 → 64 → 32 → 16 → 8 → 4 → 2 → 1 恰好 7 步；并且各集合大小 1, 1, 1, 3, 5, 7, 13, 23 满足 |S_(k+1)| = |S_k| + 2·(S_k 中 4 的倍数的个数)。答案：22。"
      }
    }
  },
  {
    "number": 19,
    "answer": "169/209",
    "tags": [
      "median-geometry",
      "centroid",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB = 19, AC = 22 이고, 꼭짓점 B와 C에서 각각 대변의 중점으로 그은 두 중선이 서로 수직이다. cos∠BAC 의 값을 기약분수로 구하시오.",
        "hint": "두 중선이 만나는 점은 무게중심 G이고 ∠BGC = 90° 이므로 BG² + CG² = BC² 입니다. 중선의 길이는 코사인법칙으로 세 변의 길이로 나타낼 수 있습니다.",
        "working": "1단계: a = BC, b = CA = 22, c = AB = 19 라 하자. E를 AC의 중점이라 하면 삼각형 ABE에서 코사인법칙으로 BE² = c² + (b/2)² − 2·c·(b/2)·cos A 이고 cos A = (b² + c² − a²)/(2bc) 이므로 BE² = c² + b²/4 − (b² + c² − a²)/2 = (2a² + 2c² − b²)/4 이다. 같은 방법으로 CF² = (2a² + 2b² − c²)/4 이다. 2단계: 무게중심은 중선을 2 : 1 로 나누므로 BG² = (4/9)·BE² = (2a² + 2c² − b²)/9, CG² = (2a² + 2b² − c²)/9 이다. 3단계: ∠BGC = 90° 이므로 BG² + CG² = a² 에서 (4a² + b² + c²)/9 = a², 즉 b² + c² = 5a² 이다. 따라서 a² = (484 + 361)/5 = 169 이고 a = 13 이다. 4단계: cos A = (b² + c² − a²)/(2bc) = (484 + 361 − 169)/(2·22·19) = 676/836 = 169/209 이다. 검산: 13, 19, 22 는 삼각형을 이루고(13 + 19 > 22), BG² = (338 + 722 − 484)/9 = 64, CG² = (338 + 968 − 361)/9 = 105 이므로 BG² + CG² = 169 = BC² 이다. 답: 169/209."
      },
      "en": {
        "prompt": "In triangle ABC, AB = 19 and AC = 22, and the medians drawn from B and C to the midpoints of the opposite sides are perpendicular. Find cos∠BAC as a fraction in lowest terms.",
        "hint": "The two medians meet at the centroid G, and ∠BGC = 90°, so BG² + CG² = BC². The length of each median can be written in terms of the three sides using the law of cosines.",
        "working": "Step 1: Let a = BC, b = CA = 22, c = AB = 19. Let E be the midpoint of AC. In triangle ABE the law of cosines gives BE² = c² + (b/2)² − 2·c·(b/2)·cos A, and cos A = (b² + c² − a²)/(2bc), so BE² = c² + b²/4 − (b² + c² − a²)/2 = (2a² + 2c² − b²)/4. In the same way CF² = (2a² + 2b² − c²)/4. Step 2: The centroid divides each median in the ratio 2 : 1, so BG² = (4/9)·BE² = (2a² + 2c² − b²)/9 and CG² = (2a² + 2b² − c²)/9. Step 3: Since ∠BGC = 90°, BG² + CG² = a², so (4a² + b² + c²)/9 = a², that is b² + c² = 5a². Hence a² = (484 + 361)/5 = 169 and a = 13. Step 4: cos A = (b² + c² − a²)/(2bc) = (484 + 361 − 169)/(2·22·19) = 676/836 = 169/209. Check: 13, 19, 22 form a triangle (13 + 19 > 22), and BG² = (338 + 722 − 484)/9 = 64, CG² = (338 + 968 − 361)/9 = 105, so BG² + CG² = 169 = BC². Answer: 169/209."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，AB = 19，AC = 22，并且从 B 和 C 分别向对边中点所作的两条中线互相垂直。求 cos∠BAC，答案用最简分数表示。",
        "hint": "两条中线的交点是重心 G，且 ∠BGC = 90°，所以 BG² + CG² = BC²。每条中线的长度都可以用余弦定理通过三边表示出来。",
        "working": "第1步：设 a = BC，b = CA = 22，c = AB = 19。设 E 为 AC 的中点，在三角形 ABE 中由余弦定理得 BE² = c² + (b/2)² − 2·c·(b/2)·cos A，而 cos A = (b² + c² − a²)/(2bc)，所以 BE² = c² + b²/4 − (b² + c² − a²)/2 = (2a² + 2c² − b²)/4。同理 CF² = (2a² + 2b² − c²)/4。第2步：重心把每条中线分成 2 : 1，所以 BG² = (4/9)·BE² = (2a² + 2c² − b²)/9，CG² = (2a² + 2b² − c²)/9。第3步：因为 ∠BGC = 90°，所以 BG² + CG² = a²，即 (4a² + b² + c²)/9 = a²，也就是 b² + c² = 5a²。于是 a² = (484 + 361)/5 = 169，a = 13。第4步：cos A = (b² + c² − a²)/(2bc) = (484 + 361 − 169)/(2·22·19) = 676/836 = 169/209。检验：13、19、22 能构成三角形（13 + 19 > 22），且 BG² = (338 + 722 − 484)/9 = 64，CG² = (338 + 968 − 361)/9 = 105，所以 BG² + CG² = 169 = BC²。答案：169/209。"
      }
    }
  },
  {
    "number": 20,
    "answer": "544",
    "tags": [
      "polynomial",
      "chinese-remainder-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 P(x) = x² + x + 1 에 대하여, 1 ≤ n ≤ 273 인 정수 n 중 P(n) 이 273의 배수가 되는 모든 n의 합을 구하시오.",
        "hint": "273 = 3·7·13 입니다. 각 소수 p에 대해 n² + n + 1 ≡ 0 (mod p) 인 나머지를 찾은 뒤 중국인의 나머지 정리로 합치세요.",
        "working": "1단계: 273 = 3·7·13 이므로 P(n) ≡ 0 이 mod 3, mod 7, mod 13 에서 각각 성립해야 한다. 2단계: mod 3 에서 n = 0, 1, 2 일 때 P = 1, 3, 7 이므로 n ≡ 1 뿐이다. mod 7 에서 n = 0, …, 6 일 때 P = 1, 3, 7, 13, 21, 31, 43 이므로 n ≡ 2, 4 이다. mod 13 에서 n = 0, …, 12 일 때 P = 1, 3, 7, 13, 21, 31, 43, 57, 73, 91, 111, 133, 157 이고 13의 배수는 P(3) = 13, P(9) = 91 이므로 n ≡ 3, 9 이다. 3단계: 해는 mod 273 에서 1·2·2 = 4개이다. 먼저 mod 91 에서 (mod 7, mod 13) = (2, 3) → 16, (2, 9) → 9, (4, 3) → 81, (4, 9) → 74 이다. 4단계: n ≡ 1 (mod 3) 을 만족하도록 r, r + 91, r + 182 중에서 고른다(91 ≡ 1 mod 3). r = 16 이면 16, r = 9 이면 100, r = 81 이면 172, r = 74 이면 256 이다. 5단계: 검산: P(16) = 273 = 273·1, P(100) = 10101 = 273·37 이고, 해들은 n + n′ = 272 로 짝지어진다(16 + 256, 100 + 172). 합은 16 + 100 + 172 + 256 = 544 이다. 답: 544."
      },
      "en": {
        "prompt": "Let P(x) = x² + x + 1. Find the sum of all integers n with 1 ≤ n ≤ 273 such that P(n) is divisible by 273.",
        "hint": "Note that 273 = 3·7·13. For each prime p, find the residues with n² + n + 1 ≡ 0 (mod p), then combine them with the Chinese Remainder Theorem.",
        "working": "Step 1: Since 273 = 3·7·13, we need P(n) ≡ 0 modulo 3, 7 and 13 separately. Step 2: Mod 3, n = 0, 1, 2 give P = 1, 3, 7, so only n ≡ 1. Mod 7, n = 0, …, 6 give P = 1, 3, 7, 13, 21, 31, 43, so n ≡ 2 or 4. Mod 13, n = 0, …, 12 give P = 1, 3, 7, 13, 21, 31, 43, 57, 73, 91, 111, 133, 157, and the multiples of 13 are P(3) = 13 and P(9) = 91, so n ≡ 3 or 9. Step 3: There are 1·2·2 = 4 solutions modulo 273. First mod 91: (mod 7, mod 13) = (2, 3) gives 16, (2, 9) gives 9, (4, 3) gives 81, (4, 9) gives 74. Step 4: Choose among r, r + 91, r + 182 so that n ≡ 1 (mod 3) (note 91 ≡ 1 mod 3). Then r = 16 gives 16, r = 9 gives 100, r = 81 gives 172, r = 74 gives 256. Step 5: Check: P(16) = 273 = 273·1 and P(100) = 10101 = 273·37, and the solutions pair up with n + n′ = 272 (16 + 256, 100 + 172). The sum is 16 + 100 + 172 + 256 = 544. Answer: 544."
      },
      "zh-Hans": {
        "prompt": "设多项式 P(x) = x² + x + 1。求所有满足 1 ≤ n ≤ 273 且 P(n) 能被 273 整除的整数 n 的和。",
        "hint": "注意 273 = 3·7·13。对每个素数 p，先找出满足 n² + n + 1 ≡ 0 (mod p) 的余数，再用中国剩余定理把它们合并起来。",
        "working": "第1步：因为 273 = 3·7·13，所以需要 P(n) 分别对模 3、模 7、模 13 都为 0。第2步：模 3 时，n = 0, 1, 2 对应 P = 1, 3, 7，所以只有 n ≡ 1。模 7 时，n = 0, …, 6 对应 P = 1, 3, 7, 13, 21, 31, 43，所以 n ≡ 2 或 4。模 13 时，n = 0, …, 12 对应 P = 1, 3, 7, 13, 21, 31, 43, 57, 73, 91, 111, 133, 157，其中 13 的倍数是 P(3) = 13 与 P(9) = 91，所以 n ≡ 3 或 9。第3步：模 273 共有 1·2·2 = 4 个解。先求模 91：(模 7, 模 13) = (2, 3) 得 16，(2, 9) 得 9，(4, 3) 得 81，(4, 9) 得 74。第4步：在 r、r + 91、r + 182 中选出满足 n ≡ 1 (mod 3) 的数（91 ≡ 1 mod 3）。r = 16 得 16，r = 9 得 100，r = 81 得 172，r = 74 得 256。第5步：检验：P(16) = 273 = 273·1，P(100) = 10101 = 273·37，并且这些解两两配对满足 n + n′ = 272（16 + 256，100 + 172）。和为 16 + 100 + 172 + 256 = 544。答案：544。"
      }
    }
  },
  {
    "number": 21,
    "answer": "1312/81",
    "tags": [
      "tangent-circles",
      "circle-area",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "직선 ℓ에 접하면서 ℓ의 같은 쪽에 있는 두 원이 서로 외접하고, 두 원의 반지름은 1과 4이다. ℓ에 접하고, ℓ에 대해 두 원과 같은 쪽에 있으며, 두 원에 모두 외접하는 원은 정확히 두 개 있다. 이 두 원의 넓이의 합이 kπ 일 때, k의 값을 구하시오.",
        "hint": "ℓ을 x축으로 두면, x축에 접하는 반지름 r, s인 두 원이 외접할 때 접점 사이의 거리는 얼마인지 먼저 구하세요. 세 번째 원의 접점이 작은 원의 왼쪽/오른쪽에 있는 경우를 나누어 보세요.",
        "working": "1단계: ℓ을 x축으로 두자. 반지름 r, s인 두 원이 x축에 접하고 외접하면 중심은 (p, r), (q, s) 이고 (p − q)² + (r − s)² = (r + s)² 이므로 |p − q| = 2√(rs) 이다. 2단계: 반지름 1인 원의 접점을 x = 0 이라 하면 반지름 4인 원의 접점은 x = 2√4 = 4 이다. 3단계: 구하는 원의 반지름을 t, 접점을 x = c 라 하면 |c| = 2√t 이고 |c − 4| = 2√(4t) = 4√t 이다. 경우 1: c = 2√t > 0 이면 |2√t − 4| = 4√t 에서 2√t − 4 = 4√t 는 √t = −2 가 되어 불가능하고, 4 − 2√t = 4√t 이면 √t = 2/3, t = 4/9 이다. 경우 2: c = −2√t < 0 이면 2√t + 4 = 4√t 에서 √t = 2, t = 4 이다. 4단계: 두 원의 넓이의 합은 π(16/81 + 16) = π·1312/81 이다. 검산: 경우 1에서 중심 (4/3, 4/9) 와 반지름 1인 원의 중심 (0, 1) 사이 거리는 13/9 = 1 + 4/9 이고, 반지름 4인 원의 중심 (4, 4) 와의 거리는 40/9 = 4 + 4/9 이다. 경우 2에서 중심 (−4, 4) 는 (0, 1) 과 거리 5 = 4 + 1, (4, 4) 와 거리 8 = 4 + 4 이다. 따라서 k = 1312/81 이다. 답: 1312/81."
      },
      "en": {
        "prompt": "Two circles of radii 1 and 4 lie on the same side of a line ℓ, both tangent to ℓ, and they are externally tangent to each other. Exactly two circles lie on that same side of ℓ, are tangent to ℓ, and are externally tangent to both given circles. If the sum of the areas of these two circles is kπ, find k.",
        "hint": "Take ℓ to be the x-axis and first find the distance between the tangent points of two externally tangent circles of radii r and s that both touch the axis. Then split into the cases where the new circle's tangent point is to the left or to the right of the small circle's.",
        "working": "Step 1: Let ℓ be the x-axis. Two circles of radii r and s tangent to the x-axis and externally tangent to each other have centers (p, r) and (q, s) with (p − q)² + (r − s)² = (r + s)², so |p − q| = 2√(rs). Step 2: Put the tangent point of the radius-1 circle at x = 0. Then the radius-4 circle touches at x = 2√4 = 4. Step 3: Let the new circle have radius t and tangent point x = c. Then |c| = 2√t and |c − 4| = 2√(4t) = 4√t. Case 1: c = 2√t > 0. Then |2√t − 4| = 4√t; 2√t − 4 = 4√t would give √t = −2, impossible, while 4 − 2√t = 4√t gives √t = 2/3, so t = 4/9. Case 2: c = −2√t < 0. Then 2√t + 4 = 4√t gives √t = 2, so t = 4. Step 4: The total area is π(16/81 + 16) = π·1312/81. Check: in Case 1 the center (4/3, 4/9) is at distance 13/9 = 1 + 4/9 from (0, 1) and at distance 40/9 = 4 + 4/9 from (4, 4). In Case 2 the center (−4, 4) is at distance 5 = 4 + 1 from (0, 1) and 8 = 4 + 4 from (4, 4). So k = 1312/81. Answer: 1312/81."
      },
      "zh-Hans": {
        "prompt": "在直线 ℓ 的同一侧有两个圆，它们都与 ℓ 相切，并且彼此外切，半径分别为 1 和 4。在 ℓ 的同一侧、与 ℓ 相切、且与这两个圆都外切的圆恰有两个。若这两个圆的面积之和为 kπ，求 k。",
        "hint": "把 ℓ 取作 x 轴，先求两个半径为 r、s 且都与 x 轴相切并彼此外切的圆，其切点之间的距离。再分新圆的切点在小圆左侧还是右侧两种情况讨论。",
        "working": "第1步：设 ℓ 为 x 轴。半径为 r、s 的两个圆都与 x 轴相切且外切，圆心为 (p, r)、(q, s)，则 (p − q)² + (r − s)² = (r + s)²，所以 |p − q| = 2√(rs)。第2步：设半径为 1 的圆的切点为 x = 0，则半径为 4 的圆的切点为 x = 2√4 = 4。第3步：设新圆半径为 t，切点为 x = c，则 |c| = 2√t，|c − 4| = 2√(4t) = 4√t。情形1：c = 2√t > 0。则 |2√t − 4| = 4√t；若 2√t − 4 = 4√t 则 √t = −2，不可能；若 4 − 2√t = 4√t 则 √t = 2/3，t = 4/9。情形2：c = −2√t < 0。则 2√t + 4 = 4√t，得 √t = 2，t = 4。第4步：两圆面积之和为 π(16/81 + 16) = π·1312/81。检验：情形1中圆心 (4/3, 4/9) 到 (0, 1) 的距离为 13/9 = 1 + 4/9，到 (4, 4) 的距离为 40/9 = 4 + 4/9。情形2中圆心 (−4, 4) 到 (0, 1) 的距离为 5 = 4 + 1，到 (4, 4) 的距离为 8 = 4 + 4。所以 k = 1312/81。答案：1312/81。"
      }
    }
  },
  {
    "number": 22,
    "answer": "87/128",
    "tags": [
      "geometric-probability",
      "independent-events"
    ],
    "version": {
      "ko": {
        "prompt": "Ana와 Ben은 이틀 연속으로 카페에서 만나기로 했다. 매일 두 사람은 각자 낮 12시부터 1시 사이의 한 시각을 서로 독립적으로, 균등하게 골라 도착하고, 도착한 뒤 w분 동안 기다리다가 떠난다(두 사람의 w는 같다). 첫째 날은 w = 15 이다. 둘째 날은 공정한 동전을 던져 앞면이면 w = 10, 뒷면이면 w = 20 으로 한다(동전은 도착 시각과 독립이다). 첫째 날 Ana의 도착 시각, 첫째 날 Ben의 도착 시각, 둘째 날 Ana의 도착 시각, 둘째 날 Ben의 도착 시각, 이렇게 이틀에 걸친 네 개의 도착 시각은 모두 서로 독립이다(따라서 두 날의 만남 여부도 서로 독립이다). 두 사람이 서로 만난다는 것은 한 사람이 도착한 뒤 기다리는 동안 다른 사람이 도착하는 것을 뜻한다. 이틀 중 적어도 하루는 두 사람이 만날 확률을 기약분수로 구하시오.",
        "hint": "하루의 도착 시각 (X, Y)를 한 변이 60인 정사각형 위의 점으로 보세요. 만나지 못하는 경우는 |X − Y| > w 인 두 삼각형이며, 이 넓이는 구하기 쉽습니다. 이틀의 도착 시각이 모두 서로 독립이므로 이틀의 사건도 독립입니다.",
        "working": "1단계: 도착 시각 X, Y를 [0, 60]² 위의 점 (X, Y)로 보면 만나는 것은 |X − Y| ≤ w 일 때이다. 만나지 못하는 영역은 직각삼각형 둘이고 각각 직각을 낀 변이 60 − w 이므로 만나지 못할 확률은 (60 − w)²/3600 = (1 − w/60)² 이다. 2단계: 첫째 날 w = 15 이면 만나지 못할 확률은 (3/4)² = 9/16 이다. 3단계: 둘째 날 w = 10 이면 (5/6)² = 25/36, w = 20 이면 (2/3)² = 16/36 이고, 동전이 공정하므로 만나지 못할 확률은 (25/36 + 16/36)/2 = 41/72 이다. 4단계: 네 개의 도착 시각이 모두 서로 독립이므로 두 날의 사건은 독립이고, 이틀 모두 만나지 못할 확률은 (9/16)·(41/72) = 369/1152 = 41/128 이다. 5단계: 따라서 적어도 하루 만날 확률은 1 − 41/128 = 87/128 이다. 검산: 87과 128은 서로소이고 0 < 87/128 < 1 이다. 답: 87/128."
      },
      "en": {
        "prompt": "Ana and Ben plan to meet at a cafe on two consecutive days. Each day, each of them independently arrives at a uniformly random moment between 12:00 and 1:00, and after arriving waits w minutes before leaving (both use the same w). On day 1, w = 15. On day 2, a fair coin is flipped: heads gives w = 10 and tails gives w = 20 (the coin is independent of the arrival times). All four arrival times across the two days (Ana on day 1, Ben on day 1, Ana on day 2, Ben on day 2) are mutually independent, so whether they meet on day 1 and whether they meet on day 2 are independent events. They meet if one of them arrives while the other is still waiting. What is the probability that they meet on at least one of the two days? Give the answer as a fraction in lowest terms.",
        "hint": "Treat one day's arrival times (X, Y) as a point in a square of side 60. The failures to meet are two triangles where |X − Y| > w, whose area is easy to find. Because all four arrival times are mutually independent, the events on the two days are independent.",
        "working": "Step 1: Treat the arrival times as a point (X, Y) in [0, 60]². They meet exactly when |X − Y| ≤ w. The region where they miss each other consists of two right triangles with legs 60 − w, so P(miss) = (60 − w)²/3600 = (1 − w/60)². Step 2: On day 1, w = 15, so P(miss) = (3/4)² = 9/16. Step 3: On day 2, w = 10 gives (5/6)² = 25/36 and w = 20 gives (2/3)² = 16/36; the coin is fair, so P(miss) = (25/36 + 16/36)/2 = 41/72. Step 4: All four arrival times are mutually independent, so the two days are independent and P(miss both days) = (9/16)·(41/72) = 369/1152 = 41/128. Step 5: Therefore P(meet at least once) = 1 − 41/128 = 87/128. Check: 87 and 128 are coprime and 0 < 87/128 < 1. Answer: 87/128."
      },
      "zh-Hans": {
        "prompt": "Ana 和 Ben 约定连续两天在咖啡馆见面。每天两人各自独立地、均匀随机地在中午 12 点到 1 点之间选一个时刻到达，到达后等待 w 分钟就离开（两人的 w 相同）。第一天 w = 15。第二天掷一枚均匀硬币：正面则 w = 10，反面则 w = 20（硬币与到达时刻相互独立）。两天中的四个到达时刻（第一天 Ana、第一天 Ben、第二天 Ana、第二天 Ben）全部相互独立，因此两天是否见面也相互独立。当一人到达时另一人仍在等待，就算两人见到面。求两天中至少有一天两人见到面的概率，答案用最简分数表示。",
        "hint": "把某一天的到达时刻 (X, Y) 看成边长为 60 的正方形中的一点。见不到面的情形是 |X − Y| > w 的两个三角形，面积很容易求。因为四个到达时刻全部相互独立，所以两天的事件相互独立。",
        "working": "第1步：把到达时刻看成 [0, 60]² 中的点 (X, Y)，两人见面当且仅当 |X − Y| ≤ w。见不到面的区域是两个直角边为 60 − w 的直角三角形，所以见不到面的概率为 (60 − w)²/3600 = (1 − w/60)²。第2步：第一天 w = 15，见不到面的概率为 (3/4)² = 9/16。第3步：第二天 w = 10 时为 (5/6)² = 25/36，w = 20 时为 (2/3)² = 16/36；硬币均匀，所以见不到面的概率为 (25/36 + 16/36)/2 = 41/72。第4步：四个到达时刻全部相互独立，所以两天相互独立，两天都见不到面的概率为 (9/16)·(41/72) = 369/1152 = 41/128。第5步：因此至少见到一次面的概率为 1 − 41/128 = 87/128。检验：87 与 128 互质，且 0 < 87/128 < 1。答案：87/128。"
      }
    }
  },
  {
    "number": 23,
    "answer": "6",
    "tags": [
      "modular-arithmetic",
      "number-base",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "5진법으로 쓴 수 N은 숫자 1, 2, 3, 4를 왼쪽부터 이 순서로 계속 반복하여 모두 2026개의 숫자를 늘어놓은 것이다. 즉 N = 1234 1234 … 1234 12 (5진법)이다. N을 13으로 나눈 나머지를 구하시오.",
        "hint": "2026개의 숫자는 네 자리 묶음 1234가 여러 번 나온 뒤 몇 자리가 남습니다. 5⁴ = 625 를 13으로 나눈 나머지를 확인해 보세요.",
        "working": "1단계: 2026 = 4·506 + 2 이므로 N은 묶음 1234가 506번 나온 뒤 마지막 두 자리 12가 붙은 수이다. 2단계: 1234(5진법) = 125 + 50 + 15 + 4 = 194 이고 12(5진법) = 5 + 2 = 7 이다. 3단계: N = 194·(625⁵⁰⁵ + … + 625 + 1)·5² + 7 이다. 625 = 13·48 + 1 이므로 625 ≡ 1 (mod 13) 이고, 괄호 안은 506개의 항이 모두 1과 합동이므로 ≡ 506 이다. 4단계: 194 = 13·14 + 12 ≡ −1, 506 = 13·38 + 12 ≡ −1 이므로 194·506 ≡ 1 이다. 또 5² = 25 ≡ 12 이므로 N ≡ 1·25 + 7 = 32 ≡ 6 (mod 13) 이다. 검산: 32 = 2·13 + 6 이다. 답: 6."
      },
      "en": {
        "prompt": "The base-5 numeral N is formed by writing the digits 1, 2, 3, 4 from left to right in repeating order, for a total of 2026 digits. That is, N = 1234 1234 … 1234 12 in base 5. Find the remainder when N is divided by 13.",
        "hint": "The 2026 digits consist of many copies of the four-digit block 1234 followed by a few leftover digits. Check what 5⁴ = 625 leaves when divided by 13.",
        "working": "Step 1: Since 2026 = 4·506 + 2, N is the block 1234 repeated 506 times followed by the last two digits 12. Step 2: 1234 in base 5 equals 125 + 50 + 15 + 4 = 194, and 12 in base 5 equals 5 + 2 = 7. Step 3: N = 194·(625⁵⁰⁵ + … + 625 + 1)·5² + 7. Since 625 = 13·48 + 1, we have 625 ≡ 1 (mod 13), so the bracket, having 506 terms each ≡ 1, is ≡ 506. Step 4: 194 = 13·14 + 12 ≡ −1 and 506 = 13·38 + 12 ≡ −1, so 194·506 ≡ 1. Also 5² = 25 ≡ 12, so N ≡ 1·25 + 7 = 32 ≡ 6 (mod 13). Check: 32 = 2·13 + 6. Answer: 6."
      },
      "zh-Hans": {
        "prompt": "五进制数 N 是把数字 1, 2, 3, 4 从左到右按此顺序不断重复写出，共 2026 个数字得到的，即 N = 1234 1234 … 1234 12（五进制）。求 N 除以 13 的余数。",
        "hint": "这 2026 个数字由若干个四位块 1234 再加上末尾几位组成。先看 5⁴ = 625 除以 13 的余数。",
        "working": "第1步：因为 2026 = 4·506 + 2，所以 N 是块 1234 重复 506 次，后面再接最后两位 12。第2步：五进制的 1234 等于 125 + 50 + 15 + 4 = 194，五进制的 12 等于 5 + 2 = 7。第3步：N = 194·(625⁵⁰⁵ + … + 625 + 1)·5² + 7。因为 625 = 13·48 + 1，所以 625 ≡ 1 (mod 13)，括号内 506 项都 ≡ 1，所以括号 ≡ 506。第4步：194 = 13·14 + 12 ≡ −1，506 = 13·38 + 12 ≡ −1，所以 194·506 ≡ 1。又 5² = 25 ≡ 12，故 N ≡ 1·25 + 7 = 32 ≡ 6 (mod 13)。检验：32 = 2·13 + 6。答案：6。"
      }
    }
  },
  {
    "number": 24,
    "answer": "3072",
    "tags": [
      "chord",
      "roots-of-unity",
      "trigonometric-identity"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 2인 원에 정15각형 A₀A₁A₂…A₁₄ 가 내접한다. k = 1, 2, …, 14 에 대하여 현 A₀A_k 의 길이를 d_k 라 하자. k가 3의 배수가 아닌 10개의 k에 대해 d_k 의 곱을 구하시오.",
        "hint": "원을 복소평면의 |z| = 2 로 보고 꼭짓점을 2ω^k (ω = e^(2πi/15)) 로 두면 d_k = 2|1 − ω^k| 입니다. 1에서 평가한 x¹⁵ − 1 의 인수분해를 이용하고, 3의 배수 k에 해당하는 곱은 정오각형과 관련이 있습니다.",
        "working": "1단계: 꼭짓점을 A_k = 2ω^k (ω = e^(2πi/15)) 로 두면 d_k = |2 − 2ω^k| = 2|1 − ω^k| 이다. 2단계: x¹⁴ + x¹³ + … + 1 = (x − ω)(x − ω²)…(x − ω¹⁴) 에 x = 1 을 넣으면 ∏(1 − ω^k) = 15 이다(k = 1, …, 14). 3단계: k = 3, 6, 9, 12 이면 ω^k = ζ, ζ², ζ³, ζ⁴ 이고 ζ = ω³ 는 1의 원시 5제곱근이다. 같은 방법으로 ∏(1 − ζ^j) = 5 (j = 1, …, 4) 이다. 4단계: 따라서 3의 배수가 아닌 k에 대해 ∏|1 − ω^k| = 15/5 = 3 이고, 이런 k는 10개이므로 ∏d_k = 2¹⁰·3 = 3072 이다. 검산: 현의 길이는 4 sin(kπ/15) 이고 ∏_{k=1}^{14} sin(kπ/15) = 15/2¹⁴, ∏_{j=1}^{4} sin(jπ/5) = 5/2⁴ 이므로 구하는 곱은 4¹⁰·(15/2¹⁴)/(5/2⁴) = 2²⁰·3/2¹⁰ = 3072 이다. 답: 3072."
      },
      "en": {
        "prompt": "A regular 15-gon A₀A₁A₂…A₁₄ is inscribed in a circle of radius 2. For k = 1, 2, …, 14 let d_k be the length of chord A₀A_k. Find the product of d_k over the 10 values of k that are not multiples of 3.",
        "hint": "View the circle as |z| = 2 in the complex plane with vertices 2ω^k, where ω = e^(2πi/15), so d_k = 2|1 − ω^k|. Use the factorization of x¹⁵ − 1 evaluated at 1; the product over multiples of 3 relates to a regular pentagon.",
        "working": "Step 1: Put A_k = 2ω^k with ω = e^(2πi/15). Then d_k = |2 − 2ω^k| = 2|1 − ω^k|. Step 2: Substituting x = 1 into x¹⁴ + x¹³ + … + 1 = (x − ω)(x − ω²)…(x − ω¹⁴) gives ∏(1 − ω^k) = 15 over k = 1, …, 14. Step 3: For k = 3, 6, 9, 12 we have ω^k = ζ, ζ², ζ³, ζ⁴ where ζ = ω³ is a primitive 5th root of unity, and in the same way ∏(1 − ζ^j) = 5 for j = 1, …, 4. Step 4: Hence over the k not divisible by 3, ∏|1 − ω^k| = 15/5 = 3. There are 10 such k, so ∏d_k = 2¹⁰·3 = 3072. Check: each chord has length 4 sin(kπ/15); using ∏_{k=1}^{14} sin(kπ/15) = 15/2¹⁴ and ∏_{j=1}^{4} sin(jπ/5) = 5/2⁴, the product is 4¹⁰·(15/2¹⁴)/(5/2⁴) = 2²⁰·3/2¹⁰ = 3072. Answer: 3072."
      },
      "zh-Hans": {
        "prompt": "半径为 2 的圆内接一个正十五边形 A₀A₁A₂…A₁₄。对 k = 1, 2, …, 14，设 d_k 为弦 A₀A_k 的长度。求在不是 3 的倍数的 10 个 k 上，d_k 的乘积。",
        "hint": "把圆看作复平面上的 |z| = 2，顶点为 2ω^k（ω = e^(2πi/15)），则 d_k = 2|1 − ω^k|。利用 x¹⁵ − 1 的因式分解并在 1 处取值；k 为 3 的倍数的那部分乘积与正五边形有关。",
        "working": "第1步：取 A_k = 2ω^k，ω = e^(2πi/15)，则 d_k = |2 − 2ω^k| = 2|1 − ω^k|。第2步：在 x¹⁴ + x¹³ + … + 1 = (x − ω)(x − ω²)…(x − ω¹⁴) 中令 x = 1，得 ∏(1 − ω^k) = 15（k = 1, …, 14）。第3步：当 k = 3, 6, 9, 12 时，ω^k = ζ, ζ², ζ³, ζ⁴，其中 ζ = ω³ 是 5 次本原单位根，同理 ∏(1 − ζ^j) = 5（j = 1, …, 4）。第4步：所以对不是 3 的倍数的 k，∏|1 − ω^k| = 15/5 = 3。这样的 k 有 10 个，故 ∏d_k = 2¹⁰·3 = 3072。检验：每条弦长为 4 sin(kπ/15)，由 ∏_{k=1}^{14} sin(kπ/15) = 15/2¹⁴ 与 ∏_{j=1}^{4} sin(jπ/5) = 5/2⁴ 得乘积为 4¹⁰·(15/2¹⁴)/(5/2⁴) = 2²⁰·3/2¹⁰ = 3072。答案：3072。"
      }
    }
  },
  {
    "number": 25,
    "answer": "4/9",
    "tags": [
      "regular-polygon",
      "coordinate-geometry",
      "shoelace-formula"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 6인 정육각형 ABCDEF 의 꼭짓점은 시계 반대 방향으로 이름 붙어 있다. 변 AB 위의 점 P는 AP = 2 이고, Q는 변 CD의 중점이며, 변 DE 위의 점 R은 DR = 2 이고, S는 변 FA의 중점이다. 사각형 PQRS의 넓이는 정육각형 ABCDEF의 넓이의 몇 배인가? 기약분수로 답하시오.",
        "hint": "중심을 원점, A를 (6, 0)에 놓고 여섯 꼭짓점의 좌표를 구한 뒤, 네 점 P, Q, R, S의 좌표를 비율로 구하세요. 그다음 신발끈 공식(shoelace)으로 넓이를 계산하면 √3이 약분됩니다.",
        "working": "1단계: 중심을 원점, A를 (6, 0)에 놓으면 A(6, 0), B(3, 3√3), C(−3, 3√3), D(−6, 0), E(−3, −3√3), F(3, −3√3) 이다. 정육각형의 넓이는 (3√3/2)·6² = 54√3 이다. 2단계: P는 A에서 B쪽으로 AB의 1/3 이므로 P(5, √3), Q는 C, D의 중점이므로 Q(−9/2, 3√3/2), R은 D에서 E쪽으로 DE의 1/3 이므로 R(−5, −√3), S는 F, A의 중점이므로 S(9/2, −3√3/2) 이다. 3단계: 신발끈 공식에서 각 항 x_i·y_(i+1) − x_(i+1)·y_i 를 구하면 P→Q: 5·(3√3/2) − (−9/2)·√3 = 12√3, Q→R: (−9/2)(−√3) − (−5)(3√3/2) = 12√3, R→S: (−5)(−3√3/2) − (9/2)(−√3) = 12√3, S→P: (9/2)·√3 − 5·(−3√3/2) = 12√3 이다. 합은 48√3 이므로 넓이는 24√3 이다. 4단계: 비는 24√3/54√3 = 4/9 이다. 검산: 점들이 시계 반대 방향 순서이므로 부호가 모두 양수이고, 비 4/9 는 0과 1 사이이다. 답: 4/9."
      },
      "en": {
        "prompt": "A regular hexagon ABCDEF with side length 6 has its vertices labeled counterclockwise. Point P lies on side AB with AP = 2, Q is the midpoint of side CD, point R lies on side DE with DR = 2, and S is the midpoint of side FA. What fraction of the area of hexagon ABCDEF is the area of quadrilateral PQRS? Give the answer in lowest terms.",
        "hint": "Place the center at the origin and A at (6, 0), find the coordinates of the six vertices, then find P, Q, R, S by proportion along their sides. Apply the shoelace formula and the √3 factors will cancel in the ratio.",
        "working": "Step 1: With the center at the origin and A at (6, 0): A(6, 0), B(3, 3√3), C(−3, 3√3), D(−6, 0), E(−3, −3√3), F(3, −3√3). The hexagon's area is (3√3/2)·6² = 54√3. Step 2: P is 1/3 of the way from A to B, so P(5, √3). Q is the midpoint of C and D, so Q(−9/2, 3√3/2). R is 1/3 of the way from D to E, so R(−5, −√3). S is the midpoint of F and A, so S(9/2, −3√3/2). Step 3: Shoelace terms x_i·y_(i+1) − x_(i+1)·y_i: P→Q: 5·(3√3/2) − (−9/2)·√3 = 12√3; Q→R: (−9/2)(−√3) − (−5)(3√3/2) = 12√3; R→S: (−5)(−3√3/2) − (9/2)(−√3) = 12√3; S→P: (9/2)·√3 − 5·(−3√3/2) = 12√3. The sum is 48√3, so the area is 24√3. Step 4: The ratio is 24√3/54√3 = 4/9. Check: the points are in counterclockwise order, so every term is positive, and 4/9 lies between 0 and 1. Answer: 4/9."
      },
      "zh-Hans": {
        "prompt": "边长为 6 的正六边形 ABCDEF，顶点按逆时针方向标号。点 P 在边 AB 上且 AP = 2，Q 是边 CD 的中点，点 R 在边 DE 上且 DR = 2，S 是边 FA 的中点。四边形 PQRS 的面积是正六边形 ABCDEF 面积的几分之几？答案用最简分数表示。",
        "hint": "把中心放在原点、A 放在 (6, 0)，求出六个顶点的坐标，再按比例求出 P、Q、R、S 的坐标，然后用鞋带公式（shoelace）求面积，比值中的 √3 会约去。",
        "working": "第1步：把中心放在原点，A 放在 (6, 0)，则 A(6, 0)，B(3, 3√3)，C(−3, 3√3)，D(−6, 0)，E(−3, −3√3)，F(3, −3√3)。正六边形面积为 (3√3/2)·6² = 54√3。第2步：P 在 AB 上，距 A 为 AB 的 1/3，所以 P(5, √3)；Q 是 C、D 的中点，所以 Q(−9/2, 3√3/2)；R 在 DE 上，距 D 为 DE 的 1/3，所以 R(−5, −√3)；S 是 F、A 的中点，所以 S(9/2, −3√3/2)。第3步：鞋带公式中各项 x_i·y_(i+1) − x_(i+1)·y_i：P→Q：5·(3√3/2) − (−9/2)·√3 = 12√3；Q→R：(−9/2)(−√3) − (−5)(3√3/2) = 12√3；R→S：(−5)(−3√3/2) − (9/2)(−√3) = 12√3；S→P：(9/2)·√3 − 5·(−3√3/2) = 12√3。总和为 48√3，所以面积为 24√3。第4步：比值为 24√3/54√3 = 4/9。检验：各点按逆时针顺序排列，所以每一项都为正，且 4/9 在 0 与 1 之间。答案：4/9。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2022 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
