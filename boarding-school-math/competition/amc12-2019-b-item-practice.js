// GFIELD-authored, item-specific analogous practice linked to 2019 AMC 12B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "50/121",
    "tags": [
      "ratio-and-proportion",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "인쇄소에 빨간 종이와 파란 종이가 4:7의 비율로 있었다. 빨간 종이를 18장 추가하고 파란 종이를 6장 빼니 빨간 종이와 파란 종이의 비율이 2:3이 되었다. 마지막 빨간 종이 수는 처음 전체 종이 수의 몇 분의 몇인가? 기약분수로 구하여라.",
        "hint": "처음 종이 수를 4k와 7k로 놓고 비례식을 세워라.",
        "working": "1. 처음 빨간 종이와 파란 종이의 수를 각각 4k, 7k라 하자.\n2. 바뀐 뒤의 비율에서 (4k+18)/(7k-6)=2/3이므로 3(4k+18)=2(7k-6)이다.\n3. 이를 풀면 12k+54=14k-12, 따라서 k=33이다.\n4. 마지막 빨간 종이는 4×33+18=150장이고, 처음 전체는 (4+7)×33=363장이다. 구하는 분수는 150/363=50/121이다."
      },
      "en": {
        "prompt": "A print shop has red and blue sheets in the ratio 4:7. It adds 18 red sheets and removes 6 blue sheets, after which the ratio of red to blue sheets is 2:3. What fraction of the original total number of sheets is the final number of red sheets? Give a reduced fraction.",
        "hint": "Let the initial numbers of sheets be 4k and 7k, then set up a proportion.",
        "working": "1. Let the initial numbers of red and blue sheets be 4k and 7k.\n2. The new ratio gives (4k+18)/(7k-6)=2/3, so 3(4k+18)=2(7k-6).\n3. Solving gives 12k+54=14k-12, hence k=33.\n4. The final number of red sheets is 4×33+18=150, and the original total is (4+7)×33=363. The requested fraction is 150/363=50/121."
      },
      "zh-Hans": {
        "prompt": "一家印刷店原来红纸与蓝纸的张数之比为 4:7。增加 18 张红纸并取走 6 张蓝纸后，红纸与蓝纸的张数之比变为 2:3。最后的红纸张数占原来纸张总数的几分之几？请用最简分数作答。",
        "hint": "设原有红纸和蓝纸分别为4k张和7k张，再列比例式。",
        "working": "1. 设原有红纸和蓝纸分别为4k张和7k张。\n2. 变化后的数量之比给出(4k+18)/(7k-6)=2/3，因此3(4k+18)=2(7k-6)。\n3. 解得12k+54=14k-12，所以k=33。\n4. 最后有 4×33+18=150 张红纸，原来共有 (4+7)×33=363 张纸。所求分数为 150/363=50/121。"
      }
    }
  },
  {
    "number": 2,
    "answer": "11",
    "tags": [
      "counterexample",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "어떤 학생은 모든 홀수 소수 p에 대해 p²+4가 소수라고 추측한다. 이 추측을 깨는 가장 작은 홀수 소수 p를 구하여라.",
        "hint": "11보다 작은 홀수 소수를 차례로 확인하고, 해당 값이 소수인지 제곱근 이하의 소수로 나누어 확인하라.",
        "working": "1. 11보다 작은 홀수 소수는 3, 5, 7뿐이다.\n2. 이때 p²+4는 각각 13, 29, 53이다. 13은 2와 3으로 나누어지지 않고, 29는 2, 3, 5로 나누어지지 않으며, 53은 2, 3, 5, 7로 나누어지지 않는다. 이들은 각각 제곱근 이하의 모든 소수이므로 세 수 모두 소수이다.\n3. p=11이면 p²+4=125=5³으로 합성수이다.\n4. 11보다 작은 모든 홀수 소수에서 추측이 성립하고 11에서 실패하므로 가장 작은 반례는 p=11이다."
      },
      "en": {
        "prompt": "A student conjectures that p²+4 is prime for every odd prime p. Find the smallest odd prime p that is a counterexample to this conjecture.",
        "hint": "Check the odd primes below 11 in order, and test each resulting value using primes no larger than its square root.",
        "working": "1. The odd primes below 11 are 3, 5, and 7.\n2. Their values of p²+4 are 13, 29, and 53. The number 13 is divisible by neither 2 nor 3; 29 is divisible by none of 2, 3, and 5; and 53 is divisible by none of 2, 3, 5, and 7. These are all the primes up to the respective square roots, so all three values are prime.\n3. For p=11, p²+4=125=5³, which is composite.\n4. The conjecture holds for every smaller odd prime and fails at 11, so the smallest counterexample is p=11."
      },
      "zh-Hans": {
        "prompt": "一名学生猜想：对每个奇素数p，p²+4都是素数。求使这个猜想不成立的最小奇素数p。",
        "hint": "依次检查小于11的奇素数，并用不超过相应平方根的素数检验所得数是否为素数。",
        "working": "1. 小于11的奇素数只有3、5、7。\n2. 对应的p²+4分别为13、29、53。13不能被2或3整除；29不能被2、3、5整除；53不能被2、3、5、7整除。这些分别是各数平方根以内的全部素数，所以这三个数都是素数。\n3. 当p=11时，p²+4=125=5³，是合数。\n4. 所有更小的奇素数都不构成反例，而p=11构成反例，因此最小反例是p=11。"
      }
    }
  },
  {
    "number": 3,
    "answer": "-5",
    "tags": [
      "transformation",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 점 P를 직선 y=x에 대하여 대칭이동한 뒤 오른쪽으로 2, 아래쪽으로 1만큼 평행이동한 점을 T(P)라 하자. 점 P는 직선 y=2x+1 위에 있다. P와 T(P) 사이의 거리가 5인 모든 점 P의 x좌표의 합을 구하여라.",
        "hint": "P=(x,y)로 놓고, 대칭이동과 평행이동을 차례로 적용해 T(P)를 나타내라.",
        "working": "1. P=(x,y)라 하면 y=2x+1이고, 대칭이동 후 평행이동하면 T(P)=(y+2,x-1)이다.\n2. 두 점 사이의 거리 조건을 제곱하면 (y+2-x)²+(x-1-y)²=25이다.\n3. y=2x+1을 대입하면 (x+3)²+(x+2)²=25, 즉 x²+5x-6=0이다. 따라서 (x-1)(x+6)=0이다.\n4. 가능한 x좌표는 1과 -6이다. 두 값은 원래 거리 조건을 만족하므로 그 합은 -5이다."
      },
      "en": {
        "prompt": "In the coordinate plane, reflect point P across the line y=x, then translate the image 2 units to the right and 1 unit down; call the resulting point T(P). Point P lies on the line y=2x+1. Find the sum of the x-coordinates of all points P whose distance from T(P) is 5.",
        "hint": "Write P=(x,y), then apply the reflection and translation in order to find T(P).",
        "working": "1. Let P=(x,y), so y=2x+1. After the reflection and translation, T(P)=(y+2,x-1).\n2. Squaring the distance condition gives (y+2-x)²+(x-1-y)²=25.\n3. Substituting y=2x+1 gives (x+3)²+(x+2)²=25, or x²+5x-6=0. Thus (x-1)(x+6)=0.\n4. The possible x-coordinates are 1 and -6. Both satisfy the original distance condition, so their sum is -5."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，将点P关于直线y=x反射，再把所得点向右平移2个单位、向下平移1个单位，得到点T(P)。点P在直线y=2x+1上。求所有满足P与T(P)的距离为5的点P的横坐标之和。",
        "hint": "设P=(x,y)，依次进行反射和平移，写出T(P)的坐标。",
        "working": "1. 设P=(x,y)，则y=2x+1。反射后再平移，得到T(P)=(y+2,x-1)。\n2. 将距离条件两边平方，得(y+2-x)²+(x-1-y)²=25。\n3. 代入y=2x+1，得到(x+3)²+(x+2)²=25，即x²+5x-6=0。因此(x-1)(x+6)=0。\n4. 横坐标可能为1和-6。两者都满足原距离条件，所以它们的和是-5。"
      }
    }
  },
  {
    "number": 4,
    "answer": "1",
    "tags": [
      "factorial",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "n을 양의 정수라 하고 n! = 1·2·...·n이라 하자. 이차방정식 x²-14x+n! = 0이 정수인 두 근을 갖게 하는 양의 정수 n의 개수를 구하여라.",
        "hint": "식을 완전제곱식으로 바꾸어 49-n!이 0 이상인 완전제곱수여야 함을 이용하라.",
        "working": "1. 식을 정리하면 (x-7)²=49-n!이다. 정수인 두 근을 가지려면 49-n!은 0 이상의 완전제곱수여야 한다.\n2. n≥5이면 n!≥120이므로 49-n!<0이라 불가능하다.\n3. 남은 경우 n=1,2,3,4에서 49-n!은 각각 48, 47, 43, 25이다. 48, 47, 43은 6²=36과 7²=49 사이에 있어 완전제곱수가 아니고, 25=5²이다.\n4. 따라서 조건을 만족하는 n은 4뿐이며, 개수는 1이다."
      },
      "en": {
        "prompt": "Let n be a positive integer, with n! = 1·2·...·n. How many positive integers n make the quadratic equation x²-14x+n! = 0 have two integer roots?",
        "hint": "Complete the square and use the fact that 49-n! must be a nonnegative perfect square.",
        "working": "1. Rewriting the equation gives (x-7)²=49-n!. For two integer roots, 49-n! must be a nonnegative perfect square.\n2. If n≥5, then n!≥120, so 49-n!<0, which is impossible.\n3. For n=1, 2, 3, 4, the values of 49-n! are 48, 47, 43, and 25, respectively. The first three lie strictly between 6²=36 and 7²=49, so they are not squares; 25=5².\n4. Thus only n=4 works, and the number of such positive integers is 1."
      },
      "zh-Hans": {
        "prompt": "设n为正整数，且n! = 1·2·...·n。使二次方程x²-14x+n! = 0有两个整数根的正整数n有多少个？",
        "hint": "配方，并利用49-n!必须是非负完全平方数这一条件。",
        "working": "1. 将方程配方得(x-7)²=49-n!。若方程有两个整数根，49-n!必须是非负完全平方数。\n2. 若n≥5，则n!≥120，所以49-n!<0，不可能。\n3. 当n=1、2、3、4时，49-n!分别为48、47、43、25。前三个数都严格介于6²=36和7²=49之间，不是平方数；而25=5²。\n4. 因此只有n=4符合条件，满足条件的正整数n有1个。"
      }
    }
  },
  {
    "number": 5,
    "answer": "420",
    "tags": [
      "least-common-multiple",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "m²이 18, 40, 63 각각으로 나누어떨어지도록 하는 가장 작은 양의 정수 m을 구하여라.",
        "hint": "세 수의 최소공배수를 구한 뒤, m²의 소인수 지수를 확인하라.",
        "working": "1. 18=2·3², 40=2³·5, 63=3²·7이므로 세 수의 최소공배수는 2³·3²·5·7이다.\n2. m²이 이 최소공배수로 나누어떨어지려면 m²에서 2의 지수는 적어도 3, 3의 지수는 적어도 2, 5와 7의 지수는 각각 적어도 1이어야 한다.\n3. 따라서 m은 2²·3·5·7=420의 배수여야 한다.\n4. 420²의 소인수 지수는 이 조건을 모두 만족하므로 m=420은 조건을 만족한다. 모든 가능한 m이 420의 배수이므로 가장 작은 값은 420이다."
      },
      "en": {
        "prompt": "Find the least positive integer m such that m² is divisible by each of 18, 40, and 63.",
        "hint": "Find the least common multiple of the three numbers, then examine the prime exponents in m².",
        "working": "1. Since 18=2·3², 40=2³·5, and 63=3²·7, their least common multiple is 2³·3²·5·7.\n2. For m² to be divisible by this least common multiple, the exponent of 2 in m² must be at least 3, that of 3 at least 2, and those of 5 and 7 each at least 1.\n3. Therefore m must be a multiple of 2²·3·5·7=420.\n4. The prime exponents in 420² meet all these requirements, so m=420 works. Since every possible m is a multiple of 420, the least value is 420."
      },
      "zh-Hans": {
        "prompt": "求使m²能同时被18、40和63整除的最小正整数m。",
        "hint": "先求这三个数的最小公倍数，再检查m²中各质因数的指数。",
        "working": "1. 18=2·3²，40=2³·5，63=3²·7，因此三数的最小公倍数是2³·3²·5·7。\n2. 要使m²能被这个最小公倍数整除，m²中2的指数至少为3，3的指数至少为2，5和7的指数各至少为1。\n3. 因此m必须是2²·3·5·7=420的倍数。\n4. 420²中各质因数的指数都满足这些要求，所以m=420符合条件。所有符合条件的m都是420的倍数，故最小值为420。"
      }
    }
  },
  {
    "number": 6,
    "answer": "10",
    "tags": [
      "ellipse",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "점 (x, y)가 타원 x²/36 + y²/16 ≤ 1의 내부 또는 경계에 있다. x + 2y의 최댓값을 구하여라.",
        "hint": "좌표를 원의 내부에 있는 두 변수로 바꾸고, 등호가 성립하는 경계점도 확인해 보자.",
        "working": "1. u = x/6, v = y/4로 두면 u² + v² ≤ 1이고 x + 2y = 6u + 8v이다.\n2. 코시-슈바르츠 부등식에 의해 6u + 8v ≤ √(6² + 8²)√(u² + v²) ≤ 10이다.\n3. u = 3/5, v = 4/5이면 u² + v² = 1이고 6u + 8v = 10이다. 이에 대응하는 점 (18/5, 16/5)는 주어진 타원 위에 있다.\n4. 따라서 최댓값은 10이다."
      },
      "en": {
        "prompt": "A point (x, y) lies inside or on the ellipse x²/36 + y²/16 ≤ 1. Find the maximum possible value of x + 2y.",
        "hint": "Rescale the coordinates to obtain a point in the unit disk, then check where equality can occur.",
        "working": "1. Set u = x/6 and v = y/4. Then u² + v² ≤ 1 and x + 2y = 6u + 8v.\n2. By Cauchy–Schwarz, 6u + 8v ≤ √(6² + 8²)√(u² + v²) ≤ 10.\n3. Equality is attained at u = 3/5 and v = 4/5, for which u² + v² = 1 and 6u + 8v = 10. The corresponding point (18/5, 16/5) lies on the given ellipse.\n4. Therefore, the maximum is 10."
      },
      "zh-Hans": {
        "prompt": "点 (x, y) 位于椭圆 x²/36 + y²/16 ≤ 1 的内部或边界上。求 x + 2y 的最大值。",
        "hint": "把坐标缩放成单位圆内的点，再检查等号何时成立。",
        "working": "1. 设 u = x/6，v = y/4，则 u² + v² ≤ 1，且 x + 2y = 6u + 8v。\n2. 根据柯西-施瓦茨不等式，6u + 8v ≤ √(6² + 8²)√(u² + v²) ≤ 10。\n3. 当 u = 3/5、v = 4/5 时，u² + v² = 1 且 6u + 8v = 10。对应的点 (18/5, 16/5) 位于题目给出的椭圆上。\n4. 因此，最大值是 10。"
      }
    }
  },
  {
    "number": 7,
    "answer": "30",
    "tags": [
      "mean",
      "median-data",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "자료 2, 5, 9, 14, n에서 n은 0 이상 30 이하의 정수이고, 같은 값이 여러 번 나올 수 있다. 이 자료의 평균이 중앙값보다 정확히 2 클 때, 조건을 만족하는 모든 n의 합을 구하여라.",
        "hint": "n의 위치에 따라 자료를 정렬하고 중앙값을 나누어 살펴보자.",
        "working": "1. n ≤ 5이면 중앙값은 5이고, 6 ≤ n ≤ 9이면 중앙값은 n이며, 10 ≤ n ≤ 30이면 중앙값은 9이다. 평균은 (30 + n)/5이다.\n2. n ≤ 5인 경우 (30 + n)/5 = 5 + 2이므로 n = 5이다.\n3. 6 ≤ n ≤ 9인 경우 (30 + n)/5 = n + 2에서 n = 5가 나오므로 이 구간에는 해가 없다.\n4. 10 ≤ n ≤ 30인 경우 (30 + n)/5 = 9 + 2이므로 n = 25이다.\n5. 가능한 n은 5와 25뿐이므로 그 합은 30이다."
      },
      "en": {
        "prompt": "The data set is 2, 5, 9, 14, n, where n is an integer from 0 to 30 inclusive; repetitions are allowed. If the mean is exactly 2 greater than the median, find the sum of all possible values of n.",
        "hint": "Sort the data according to where n falls, and handle the resulting median cases.",
        "working": "1. If n ≤ 5, the median is 5; if 6 ≤ n ≤ 9, it is n; and if 10 ≤ n ≤ 30, it is 9. The mean is (30 + n)/5.\n2. For n ≤ 5, (30 + n)/5 = 5 + 2, so n = 5.\n3. For 6 ≤ n ≤ 9, (30 + n)/5 = n + 2 gives n = 5, which is outside this interval; there is no solution here.\n4. For 10 ≤ n ≤ 30, (30 + n)/5 = 9 + 2, so n = 25.\n5. The only possible values are 5 and 25, whose sum is 30."
      },
      "zh-Hans": {
        "prompt": "一组数据为 2、5、9、14、n，其中 n 是 0 到 30（含端点）的整数；数据可以重复。若平均数恰好比中位数大 2，求所有符合条件的 n 的和。",
        "hint": "根据 n 所在的位置排列数据，并分情况确定中位数。",
        "working": "1. 若 n ≤ 5，中位数是 5；若 6 ≤ n ≤ 9，中位数是 n；若 10 ≤ n ≤ 30，中位数是 9。平均数为 (30 + n)/5。\n2. 当 n ≤ 5 时，(30 + n)/5 = 5 + 2，因此 n = 5。\n3. 当 6 ≤ n ≤ 9 时，(30 + n)/5 = n + 2 得出 n = 5，不在此范围内，所以这一种情况无解。\n4. 当 10 ≤ n ≤ 30 时，(30 + n)/5 = 9 + 2，因此 n = 25。\n5. 符合条件的 n 只有 5 和 25，它们的和是 30。"
      }
    }
  },
  {
    "number": 8,
    "answer": "36",
    "tags": [
      "symmetry-algebra",
      "pairing-and-grouping"
    ],
    "version": {
      "ko": {
        "prompt": "실수 a, b, c, d가 a+b+c+d=0, a²+b²+c²+d²=18을 만족한다. 네 문자 a, b, c, d 중 두 문자를 고르는 여섯 가지 경우에 대해, 고른 두 값의 합을 각각 제곱한다. 이 여섯 제곱의 합을 구하여라. 문자가 다르면 값이 같아도 별개의 경우로 센다.",
        "hint": "서로 여집합인 두 쌍의 합은 서로 부호가 반대이다.",
        "working": "1. a + b = −(c + d), a + c = −(b + d), a + d = −(b + c)이므로 구하려는 합은 2[(a + b)² + (a + c)² + (a + d)²]이다.\n2. 괄호 안을 전개하면 3a² + 2a(b + c + d) + b² + c² + d²이다.\n3. b + c + d = −a이므로 괄호 안은 a² + b² + c² + d² = 18이다.\n4. 따라서 구하려는 합은 2 × 18 = 36이다."
      },
      "en": {
        "prompt": "Real numbers a, b, c, d satisfy a+b+c+d=0 and a²+b²+c²+d²=18. For each of the six pairs of labels chosen from a, b, c, d, square the sum of the two corresponding values. Find the sum of these six squares. Distinct labels are counted separately even if their values coincide.",
        "hint": "The sums of complementary pairs have opposite signs.",
        "working": "1. Since a + b = −(c + d), a + c = −(b + d), and a + d = −(b + c), the required sum is 2[(a + b)² + (a + c)² + (a + d)²].\n2. Expanding the expression in brackets gives 3a² + 2a(b + c + d) + b² + c² + d².\n3. Since b + c + d = −a, the bracket equals a² + b² + c² + d² = 18.\n4. Thus the required sum is 2 × 18 = 36."
      },
      "zh-Hans": {
        "prompt": "实数 a、b、c、d 满足 a+b+c+d=0，且 a²+b²+c²+d²=18。从这四个字母中选两个的六种选法中，将对应两数的和分别平方。求这六个平方的和。即使数值相同，不同字母也分别计数。",
        "hint": "互补的两个数对，其元素和互为相反数。",
        "working": "1. 因为 a + b = −(c + d)，a + c = −(b + d)，a + d = −(b + c)，所求总和为 2[(a + b)² + (a + c)² + (a + d)²]。\n2. 展开括号内的式子，得到 3a² + 2a(b + c + d) + b² + c² + d²。\n3. 因为 b + c + d = −a，括号内等于 a² + b² + c² + d² = 18。\n4. 所以所求总和为 2 × 18 = 36。"
      }
    }
  },
  {
    "number": 9,
    "answer": "13",
    "tags": [
      "logarithm",
      "triangle-inequality",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "정수 n이 1 ≤ n ≤ 64를 만족한다. |log₂(n/16)| + |log₂(4/n)| ≤ 2를 만족하는 정수 n의 개수를 구하여라.",
        "hint": "두 로그의 합을 계산한 뒤 삼각부등식에서 등호가 성립하는 경우를 살펴보자.",
        "working": "1. u = log₂(n/16), v = log₂(4/n)이라 두면 u + v = log₂(1/4) = −2이다.\n2. 삼각부등식에 의해 |u| + |v| ≥ |u + v| = 2이므로, 주어진 부등식은 등호가 성립할 때만 가능하다.\n3. 등호가 성립하려면 u와 v의 부호가 같거나 둘 중 하나가 0이어야 한다. u ≤ 0은 n ≤ 16일 때, v ≤ 0은 n ≥ 4일 때이므로 두 값이 모두 0 이하인 범위는 4 ≤ n ≤ 16이다. 이 범위 밖에서는 부호가 반대여서 부등식이 엄격해진다.\n4. 따라서 가능한 정수는 4부터 16까지이고, 그 개수는 16 − 4 + 1 = 13이다."
      },
      "en": {
        "prompt": "Let n be an integer with 1 ≤ n ≤ 64. How many such integers satisfy |log₂(n/16)| + |log₂(4/n)| ≤ 2?",
        "hint": "Add the two logarithms, then check when equality holds in the triangle inequality.",
        "working": "1. Set u = log₂(n/16) and v = log₂(4/n). Then u + v = log₂(1/4) = −2.\n2. By the triangle inequality, |u| + |v| ≥ |u + v| = 2, so the given inequality can hold only when equality occurs.\n3. Equality requires u and v to have the same sign or one to be zero. We have u ≤ 0 exactly when n ≤ 16, and v ≤ 0 exactly when n ≥ 4. Thus both are nonpositive precisely for 4 ≤ n ≤ 16. Outside this interval their signs are opposite, giving a strict inequality.\n4. The qualifying integers are exactly 4 through 16, so there are 16 − 4 + 1 = 13."
      },
      "zh-Hans": {
        "prompt": "设 n 是满足 1 ≤ n ≤ 64 的整数。求满足 |log₂(n/16)| + |log₂(4/n)| ≤ 2 的整数 n 有多少个。",
        "hint": "先求两个对数的和，再判断三角不等式何时取等号。",
        "working": "1. 设 u = log₂(n/16)，v = log₂(4/n)，则 u + v = log₂(1/4) = −2。\n2. 根据三角不等式，|u| + |v| ≥ |u + v| = 2，所以题目中的不等式只有在取等号时才成立。\n3. 取等号要求 u、v 同号或其中一个为 0。u ≤ 0 当且仅当 n ≤ 16；v ≤ 0 当且仅当 n ≥ 4。因此两者都不大于 0 的范围恰好是 4 ≤ n ≤ 16。范围外两者异号，不等式严格成立。\n4. 符合条件的整数恰为 4 到 16，共 16 − 4 + 1 = 13 个。"
      }
    }
  },
  {
    "number": 10,
    "answer": "6",
    "tags": [
      "graph-theory",
      "parity",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "단순 무향 그래프의 꼭짓점은 A, B, C, D, E이고 변은 7개이다. 모든 꼭짓점의 차수는 적어도 2이다. 가능한 홀수 차수 꼭짓점 수를 모두 더하여라.",
        "hint": "차수의 합은 변 개수의 두 배이다. 차수 2, 3, 4인 꼭짓점 수를 나누어 보자.",
        "working": "1. 단순 그래프에서 차수는 2, 3, 4 중 하나이고, 차수의 합은 2 × 7 = 14이다. 차수 4, 3, 2인 꼭짓점 수를 각각 r, s, t라 하면 r + s + t = 5, 4r + 3s + 2t = 14이므로 2r + s = 4이다.\n2. 따라서 r = 0, 1, 2이고, 이에 대응하는 s는 각각 4, 2, 0이다. 홀수 차수 꼭짓점은 차수 3인 꼭짓점뿐이다.\n3. 각 그래프에서 빠진 세 간선으로 세 경우를 만들 수 있다. AB, BC, DE를 빼면 차수 3인 꼭짓점이 4개, AB, BC, CD를 빼면 2개, AB, BC, CA를 빼면 0개이다. 이로써 세 경우가 모두 실제로 가능하다.\n4. 가능한 수의 합은 4 + 2 + 0 = 6이다."
      },
      "en": {
        "prompt": "A simple undirected graph has vertices A, B, C, D, E and 7 edges. Every vertex has degree at least 2. Find the sum of all possible numbers of odd-degree vertices.",
        "hint": "The sum of the degrees is twice the number of edges. Count the vertices of degrees 2, 3, and 4.",
        "working": "1. In a simple graph, each degree is 2, 3, or 4, and the degree sum is 2 × 7 = 14. Let r, s, t be the numbers of vertices of degrees 4, 3, 2, respectively. Then r + s + t = 5 and 4r + 3s + 2t = 14, so 2r + s = 4.\n2. Thus r = 0, 1, or 2, giving s = 4, 2, or 0, respectively. Only vertices of degree 3 have odd degree.\n3. Start with the complete graph and delete three edges. Deleting AB, BC, DE leaves four degree-3 vertices. Deleting AB, BC, CD leaves two, and deleting AB, BC, CA leaves none. Thus all three cases occur.\n4. Their sum is 4 + 2 + 0 = 6."
      },
      "zh-Hans": {
        "prompt": "一个简单无向图有顶点 A、B、C、D、E，共 7 条边。每个顶点的度至少为 2。求所有可能的奇度顶点数之和。",
        "hint": "所有顶点的度数之和等于边数的两倍。分别统计度为 2、3、4 的顶点。",
        "working": "1. 在简单图中，每个顶点的度只能是 2、3 或 4，且度数之和为 2 × 7 = 14。设度为 4、3、2 的顶点数分别为 r、s、t，则 r + s + t = 5，4r + 3s + 2t = 14，所以 2r + s = 4。\n2. 因此 r = 0、1、2，对应的 s 分别为 4、2、0。只有度为 3 的顶点是奇度顶点。\n3. 从完全图删去三条边。删去 AB、BC、DE 后，度数为 3 的顶点有 4 个；删去 AB、BC、CD 后有 2 个；删去 AB、BC、CA 后没有。因此三种情形都能实现。\n4. 这些可能值的和为 4 + 2 + 0 = 6。"
      }
    }
  },
  {
    "number": 11,
    "answer": "24",
    "tags": [
      "cube-geometry",
      "3d-geometry",
      "counting-pairs"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 3인 정육면체를 한 변의 길이가 1인 작은 정육면체 27개로 나눈다. 큰 정육면체의 한 꼭짓점을 원점으로 하고, 세 모서리 방향을 양의 좌표축으로 삼는다. 작은 정육면체들의 중심 중 거리가 √2이고 두 중심의 중점이 평면 x+y+z=9/2 위에 놓이는 서로 다른 두 중심의 무순서 쌍은 몇 개인가?",
        "hint": "중심을 작은 정육면체의 좌표 인덱스로 나타내고, 거리 조건에 맞는 쌍부터 분류하라.",
        "working": "1. 작은 정육면체의 인덱스를 (i,j,k)∈{0,1,2}³로 두면 중심 좌표는 (i+1/2,j+1/2,k+1/2)이다.\n2. 거리 √2이면 좌표 차이의 제곱합이 2이다. 각 차이는 정수이므로 정확히 두 좌표 차이의 절댓값이 1이고 나머지는 0이다. 따라서 두 중심은 좌표축과 평행한 한 단위 정사각형의 대각선 양 끝이다.\n3. 변하는 두 좌표축을 하나 정하자. 그 정사각형의 낮은 두 인덱스를 r,s∈{0,1}, 변하지 않는 좌표의 인덱스를 c∈{0,1,2}라 하면 두 대각선의 중점 좌표합은 모두 r+s+c+5/2이다.\n4. 평면 조건은 r+s+c=2와 같다. r,s의 네 선택마다 c=2−r−s가 허용되므로 정사각형은 4개이고, 각 정사각형에 대각선 쌍이 2개 있다. 변하는 축의 선택은 3가지이며 중복은 없으므로 3·4·2=24쌍이다."
      },
      "en": {
        "prompt": "A cube of side length 3 is divided into 27 unit cubes. Take one vertex of the large cube as the origin, with the three edge directions as the positive coordinate axes. How many unordered pairs of distinct unit-cube centers are √2 units apart and have their midpoint on the plane x+y+z=9/2?",
        "hint": "Label the centers by their cube indices, then classify the pairs at distance √2.",
        "working": "1. Index each small cube by (i,j,k)∈{0,1,2}³. Its center is (i+1/2,j+1/2,k+1/2).\n2. A distance of √2 means the squared coordinate differences sum to 2. Since the differences are integers, exactly two have absolute value 1 and the third is 0. Thus each pair is a diagonal of a unit square in a coordinate-parallel layer.\n3. Fix the two varying axes. Let r,s∈{0,1} be the lower indices of the square in those axes, and let c∈{0,1,2} be the unchanged index. Either diagonal has midpoint coordinate sum r+s+c+5/2.\n4. The plane condition requires r+s+c=2. For each of the four choices of r,s, c=2−r−s is allowed; each such square has two diagonals. There are 3 choices of varying-axis pair, with no pair counted twice, so the total is 3·4·2=24."
      },
      "zh-Hans": {
        "prompt": "把一个棱长为3的立方体分成27个棱长为1的小立方体。以大立方体的一个顶点为原点，并沿三条棱的方向建立正向坐标轴。小立方体中心中，距离为√2且两中心的中点落在平面 x+y+z=9/2 上的无序中心对有多少对？",
        "hint": "用小立方体的坐标下标标记各中心，再分类统计距离为√2的中心对。",
        "working": "1. 用 (i,j,k)∈{0,1,2}³ 标记小立方体，其中心坐标为 (i+1/2,j+1/2,k+1/2)。\n2. 距离为√2意味着坐标差的平方和为2。坐标差都是整数，因此恰有两个坐标差的绝对值为1，另一个为0。所以每一对中心都是某个坐标平行层内单位正方形的一条对角线的两个端点。\n3. 固定一组变化的两个坐标轴。设该正方形在这两个坐标上的较小下标为 r,s∈{0,1}，不变坐标的下标为 c∈{0,1,2}。两条对角线的中点坐标和都为 r+s+c+5/2。\n4. 平面条件要求 r+s+c=2。r,s有4种选择，每种都使 c=2−r−s 合法；每个正方形有2条对角线。变化坐标轴的组合有3种，且不会重复计数，所以共有 3·4·2=24 对。"
      }
    }
  },
  {
    "number": 12,
    "answer": "30",
    "tags": [
      "right-triangle",
      "trigonometric-identity"
    ],
    "version": {
      "ko": {
        "prompt": "직각삼각형의 빗변 길이는 13이고, 한 예각 A에 대하여 sin A + cos A = 17/13이다. 이 삼각형의 넓이를 구하여라.",
        "hint": "사인과 코사인을 두 직각변의 길이로 나타낸 뒤 그 합을 제곱하라.",
        "working": "1. A의 맞은편 직각변의 길이를 x, A에 인접한 직각변의 길이를 y라 두면 sin A=x/13, cos A=y/13이다.\n2. 따라서 x+y=17이고, 피타고라스 정리에 따라 x²+y²=13²=169이다.\n3. (x+y)²=x²+y²+2xy이므로 2xy=17²−169=120, 따라서 xy=60이다. 삼각형의 넓이는 xy/2=30이다.\n4. 조건의 일관성도 확인할 수 있다. x,y는 합이 17이고 곱이 60이므로 5와 12이고, 5²+12²=13²이다. 따라서 주어진 조건을 만족하는 직각삼각형이 존재한다."
      },
      "en": {
        "prompt": "A right triangle has hypotenuse 13. For one of its acute angles A, sin A + cos A = 17/13. Find the area of the triangle.",
        "hint": "Express the sine and cosine using the two legs, then square their sum.",
        "working": "1. Let x be the leg opposite A and y the leg adjacent to A. Then sin A=x/13 and cos A=y/13.\n2. Hence x+y=17, while the Pythagorean theorem gives x²+y²=13²=169.\n3. Since (x+y)²=x²+y²+2xy, we get 2xy=17²−169=120, so xy=60. The area is xy/2=30.\n4. The data are consistent: x and y have sum 17 and product 60, so they are 5 and 12; indeed, 5²+12²=13²."
      },
      "zh-Hans": {
        "prompt": "一个直角三角形的斜边长为13。对于其中一个锐角A，sin A + cos A = 17/13。求这个三角形的面积。",
        "hint": "把正弦和余弦写成两条直角边与斜边的比，再将它们的和平方。",
        "working": "1. 设角A的对边长为x，与角A相邻的直角边长为y，则 sin A=x/13，cos A=y/13。\n2. 因此 x+y=17；由勾股定理，x²+y²=13²=169。\n3. 由 (x+y)²=x²+y²+2xy，得 2xy=17²−169=120，所以 xy=60。三角形面积为 xy/2=30。\n4. 也可验证条件确实可实现：x、y的和为17、积为60，因此两边长为5和12，且 5²+12²=13²。"
      }
    }
  },
  {
    "number": 13,
    "answer": "575/1296",
    "tags": [
      "basic-probability",
      "symmetry",
      "complementary-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 6면체 주사위 4개를 서로 독립적으로 한 번씩 던진다. 처음 두 주사위 눈의 합이 나머지 두 주사위 눈의 합보다 클 확률을 기약분수로 구하여라.",
        "hint": "앞의 두 주사위와 뒤의 두 주사위를 서로 바꾸어 대칭을 이용하고, 동점은 따로 센다.",
        "working": "1. 전체 결과는 6⁴=1296가지이고 모두 같은 확률이다. 앞의 두 주사위와 뒤의 두 주사위를 바꾸면 앞의 합이 큰 경우와 뒤의 합이 큰 경우가 일대일로 대응한다.\n2. 주사위 두 개의 합은 2부터 12까지이며, 각 합의 경우의 수는 차례로 1,2,3,4,5,6,5,4,3,2,1이다. 이 목록은 가능한 모든 합을 포함한다.\n3. 두 합이 같은 결과의 수는 1²+2²+3²+4²+5²+6²+5²+4²+3²+2²+1²=146이다. 합이 s인 두 주사위 결과가 f가지이면 양쪽 모두 합이 s인 결과는 f²가지이기 때문이다.\n4. 두 합이 다른 결과 중 절반이 처음 두 주사위의 합이 더 큰 경우이므로 확률은 (1296−146)/(2·1296)=575/1296이다. 575=5²·23이고 1296=2⁴·3⁴이므로 기약분수이다."
      },
      "en": {
        "prompt": "Roll four fair six-sided dice independently. Find, as a reduced fraction, the probability that the sum of the first two results is greater than the sum of the last two.",
        "hint": "Swap the two pairs to use symmetry, and count ties separately.",
        "working": "1. There are 6⁴=1296 equally likely outcomes. Swapping the first pair with the last pair gives a one-to-one correspondence between outcomes where the first sum is greater and outcomes where the last sum is greater.\n2. The possible sums of two dice are 2 through 12, with frequencies 1,2,3,4,5,6,5,4,3,2,1, respectively. These include every possible sum.\n3. The number of tied outcomes is 1²+2²+3²+4²+5²+6²+5²+4²+3²+2²+1²=146: if a sum occurs in f ways for one pair, both pairs can have that sum in f² ways.\n4. Half the non-tied outcomes have the first sum greater, so the probability is (1296−146)/(2·1296)=575/1296. This is reduced because 575=5²·23 and 1296=2⁴·3⁴."
      },
      "zh-Hans": {
        "prompt": "独立掷四枚公平的六面骰子各一次。求前两枚骰子的点数和大于后两枚骰子的点数和的概率，并以最简分数表示。",
        "hint": "交换前后两对骰子来利用对称性，并单独计算两和相等的情况。",
        "working": "1. 等可能结果共有 6⁴=1296 种。交换前两枚与后两枚骰子，会把前一对点数和较大的结果与后一对点数和较大的结果一一对应。\n2. 两枚骰子的可能点数和为2至12，各自的出现方式数依次为 1,2,3,4,5,6,5,4,3,2,1；这涵盖了所有可能的点数和。\n3. 两对点数和相等的结果数为 1²+2²+3²+4²+5²+6²+5²+4²+3²+2²+1²=146。若某个和有 f 种出现方式，则两对骰子都得到这个和共有 f²种结果。\n4. 不相等的结果中，恰有一半是前两枚骰子的点数和较大。因此所求概率为 (1296−146)/(2·1296)=575/1296。由于 575=5²·23，1296=2⁴·3⁴，此分数已是最简形式。"
      }
    }
  },
  {
    "number": 14,
    "answer": "34",
    "tags": [
      "factor",
      "prime-factorization",
      "complementary-counting"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 150까지의 정수 중 210과 서로소인 정수는 몇 개인가?",
        "hint": "210과 공약수를 갖는 정수를 먼저 세고, 전체에서 빼라.",
        "working": "1. 210=2·3·5·7이다. 1부터 150까지의 정수 중 210과 서로소가 아닌 정수는 2, 3, 5, 7 중 적어도 하나로 나누어떨어진다.\n2. 소인수 하나로 나누어떨어지는 수의 합은 75+50+30+21=176개이다. 두 소인수의 곱으로 나누어떨어지는 수의 합은 곱 6, 10, 14, 15, 21, 35에 대해 25+15+10+10+7+4=71개이다. 세 소인수의 곱에 대해서는 곱 30, 42, 70, 105에 대해 5+3+2+1=11개이고, 네 소인수의 곱 210의 배수는 없다.\n3. 포함배제 원리에 따라 210과 서로소가 아닌 정수는 176−71+11=116개이다. 이 계산은 210의 네 소인수 부분집합을 모두 포함한다.\n4. 따라서 서로소인 정수는 150−116=34개이다."
      },
      "en": {
        "prompt": "How many integers from 1 through 150, inclusive, are relatively prime to 210?",
        "hint": "Count the integers sharing a prime factor with 210, then subtract from the total.",
        "working": "1. The prime factorization is 210=2·3·5·7. An integer in the range is not relatively prime to 210 exactly when it is divisible by at least one of 2, 3, 5, and 7.\n2. The counts for single prime factors total 75+50+30+21=176. For pairs of prime factors, the products 6, 10, 14, 15, 21, 35 give counts totaling 25+15+10+10+7+4=71. For triples, the products 30, 42, 70, 105 give 5+3+2+1=11. No integer in the range is divisible by 210.\n3. By inclusion-exclusion, 176−71+11=116 integers are not relatively prime to 210. These lists cover every nonempty subset of the four prime factors.\n4. Therefore, the number relatively prime to 210 is 150−116=34."
      },
      "zh-Hans": {
        "prompt": "从1到150（含端点）的整数中，有多少个与210互质？",
        "hint": "先计算与210有公因数的整数个数，再用总数减去它。",
        "working": "1. 210的质因数分解为 210=2·3·5·7。在范围内，一个整数与210不互质，当且仅当它能被2、3、5、7中的至少一个整除。\n2. 被单个质因数整除的整数总数为 75+50+30+21=176。两两质因数乘积为6、10、14、15、21、35，相应的倍数个数总和为 25+15+10+10+7+4=71。三个质因数的乘积为30、42、70、105，相应个数为 5+3+2+1=11。范围内没有210的倍数。\n3. 根据容斥原理，与210不互质的整数有 176−71+11=116 个。这些乘积涵盖了四个质因数的所有非空子集。\n4. 所以与210互质的整数有 150−116=34 个。"
      }
    }
  },
  {
    "number": 15,
    "answer": "25",
    "tags": [
      "circle-area",
      "area-decomposition",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원판 x²+y²≤100 중 제1사분면에 있고 x+y≥10을 만족하는 부분의 넓이를 Aπ+B (A와 B는 유리수)로 나타낼 때, A의 값을 구하여라.",
        "hint": "제1사분면의 원판 전체에서 직선 x+y=10 아래쪽의 삼각형 넓이를 빼라.",
        "working": "1. 원판의 반지름은 10이므로 제1사분면에 있는 원판의 넓이는 100π/4=25π이다.\n2. 직선 x+y=10은 두 축과 (10,0), (0,10)에서 만나며, 원점과 이 두 점이 만드는 직각삼각형의 넓이는 10·10/2=50이다.\n3. 이 삼각형은 원판 안에 들어간다. 실제로 x,y≥0이고 x+y≤10이면 x²+y²≤(x+y)²≤100이다. 따라서 구하는 영역은 제1사분면 원판에서 이 삼각형을 뺀 부분이다.\n4. 구하는 넓이는 25π−50이므로 A=25이다."
      },
      "en": {
        "prompt": "In the coordinate plane, consider the part of the disk x²+y²≤100 that lies in the first quadrant and satisfies x+y≥10. Write its area as Aπ+B, where A and B are rational numbers. Find A.",
        "hint": "Subtract the triangle below x+y=10 from the entire quarter-disk.",
        "working": "1. The disk has radius 10, so its first-quadrant portion has area 100π/4=25π.\n2. The line x+y=10 meets the axes at (10,0) and (0,10). The right triangle with these points and the origin has area 10·10/2=50.\n3. This triangle lies inside the disk: for x,y≥0 with x+y≤10, x²+y²≤(x+y)²≤100. Thus the desired region is the quarter-disk minus this triangle.\n4. Its area is 25π−50, so A=25."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，取圆盘 x²+y²≤100 中位于第一象限且满足 x+y≥10 的部分。若其面积写成 Aπ+B，其中 A、B 为有理数，求 A。",
        "hint": "用第一象限内的整个四分之一圆面积减去直线 x+y=10 下方的三角形面积。",
        "working": "1. 圆盘半径为10，所以它在第一象限内的面积为 100π/4=25π。\n2. 直线 x+y=10 与坐标轴交于 (10,0) 和 (0,10)。这两点与原点构成的直角三角形面积为 10·10/2=50。\n3. 该三角形位于圆盘内：若 x,y≥0 且 x+y≤10，则 x²+y²≤(x+y)²≤100。因此所求区域等于第一象限内的四分之一圆减去这个三角形。\n4. 所求面积为 25π−50，所以 A=25。"
      }
    }
  },
  {
    "number": 16,
    "answer": "21/32",
    "tags": [
      "recursive-probability"
    ],
    "version": {
      "ko": {
        "prompt": "수직선 위 위치 0에서 시작한다. 매 차례마다 서로 독립적으로 공정한 동전을 던져, 앞면이면 오른쪽으로 1칸, 뒷면이면 2칸 이동한다. 위치 5에 정확히 도착하면 성공으로 멈추고, 5를 넘어가면 실패로 멈춘다. 성공할 확률을 기약분수로 구하여라.",
        "hint": "표적까지 n칸 남았을 때 성공할 확률을 p(n)이라 두고 점화식을 세워 보자.",
        "working": "1. p(0)=1, p(−1)=0이다. 첫 이동은 1칸 또는 2칸이므로 n≥1일 때 p(n)=(p(n−1)+p(n−2))/2이다.\n2. 차례로 p(1)=1/2, p(2)=3/4, p(3)=5/8이다.\n3. 이어서 p(4)=(5/8+3/4)/2=11/16이다.\n4. 따라서 p(5)=(11/16+5/8)/2=21/32이다."
      },
      "en": {
        "prompt": "A marker starts at position 0 on a number line. On each turn, it moves 1 unit to the right on heads and 2 units to the right on tails, using a fair coin independently each turn. It stops successfully if it lands exactly on position 5, and stops unsuccessfully if it passes position 5. Find the probability of success as a fraction in lowest terms.",
        "hint": "Let p(n) be the probability of success when n units remain to the target, and write a recurrence.",
        "working": "1. We have p(0)=1 and p(−1)=0. The first move is either 1 or 2 units, so for n≥1, p(n)=(p(n−1)+p(n−2))/2.\n2. Thus p(1)=1/2, p(2)=3/4, and p(3)=5/8.\n3. Next, p(4)=(5/8+3/4)/2=11/16.\n4. Therefore p(5)=(11/16+5/8)/2=21/32."
      },
      "zh-Hans": {
        "prompt": "一个棋子从数轴上的位置0出发。每一步独立地掷一枚公平硬币：正面向右走1格，反面向右走2格。若恰好到达位置5，就成功并停止；若越过位置5，就失败并停止。求成功的概率，并以最简分数表示。",
        "hint": "设离目标还差 n 格时成功的概率为 p(n)，并列出递推式。",
        "working": "1. p(0)=1，p(−1)=0。第一步走1格或2格，因此对 n≥1，p(n)=(p(n−1)+p(n−2))/2。\n2. 依次得到 p(1)=1/2，p(2)=3/4，p(3)=5/8。\n3. 接着，p(4)=(5/8+3/4)/2=11/16。\n4. 所以 p(5)=(11/16+5/8)/2=21/32。"
      }
    }
  },
  {
    "number": 17,
    "answer": "243",
    "tags": [
      "complex-number",
      "equilateral-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "복소평면에서 A, B, C가 반시계 방향으로 놓인 변의 길이가 3인 정삼각형을 이룬다. 각 점의 복소수 좌표를 a, b, c라 하고, T=(b−a)²+2(c−a)²로 정의한다. |T|²의 값을 구하여라.",
        "hint": "u=b−a로 두고 c−a를 u의 60도 회전으로 나타내 보자.",
        "working": "1. ω=(1+√3i)/2라 두면, 반시계 방향의 정삼각형이므로 c−a=ω(b−a)이고 |ω|=1이다.\n2. u=b−a라 두면 |u|=3이고 T=u²(1+2ω²)이다.\n3. ω²=(−1+√3i)/2이므로 1+2ω²=√3i이다.\n4. 따라서 |T|²=|√3i|²|u|⁴=3·3⁴=243이다."
      },
      "en": {
        "prompt": "In the complex plane, A, B, and C are the vertices, in counterclockwise order, of an equilateral triangle with side length 3. Their complex coordinates are a, b, and c, respectively. Define T=(b−a)²+2(c−a)². Find |T|².",
        "hint": "Let u=b−a and express c−a as a 60-degree rotation of u.",
        "working": "1. Let ω=(1+√3i)/2. Since the triangle is counterclockwise and equilateral, c−a=ω(b−a), and |ω|=1.\n2. Set u=b−a, so |u|=3. Then T=u²(1+2ω²).\n3. Since ω²=(−1+√3i)/2, we get 1+2ω²=√3i.\n4. Therefore |T|²=|√3i|²|u|⁴=3·3⁴=243."
      },
      "zh-Hans": {
        "prompt": "在复平面内，A、B、C按逆时针顺序构成一个边长为3的等边三角形。它们的复数坐标分别为 a、b、c。定义 T=(b−a)²+2(c−a)²，求 |T|²。",
        "hint": "令 u=b−a，并把 c−a 表示为 u 旋转60度后的结果。",
        "working": "1. 令 ω=(1+√3i)/2。因为三角形按逆时针方向排列且为等边三角形，所以 c−a=ω(b−a)，并且 |ω|=1。\n2. 设 u=b−a，则 |u|=3，因此 T=u²(1+2ω²)。\n3. 由 ω²=(−1+√3i)/2，得 1+2ω²=√3i。\n4. 所以 |T|²=|√3i|²|u|⁴=3·3⁴=243。"
      }
    }
  },
  {
    "number": 18,
    "answer": "49/2",
    "tags": [
      "3d-geometry",
      "vector",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "삼차원 공간에서 A=(0,0,0), B=(2,1,2), C=(−1,3,−1)이다. 삼각형 ABC의 넓이의 제곱을 구하여라.",
        "hint": "두 변 벡터의 외적의 크기는 삼각형 넓이의 두 배이다.",
        "working": "1. AB=(2,1,2), AC=(−1,3,−1)이다.\n2. AB×AC=(−7,0,7)이므로 |AB×AC|²=(−7)²+0²+7²=98이다.\n3. 삼각형의 넓이는 |AB×AC|/2이므로 넓이의 제곱은 98/4=49/2이다."
      },
      "en": {
        "prompt": "In three-dimensional space, let A=(0,0,0), B=(2,1,2), and C=(−1,3,−1). Find the square of the area of triangle ABC.",
        "hint": "The magnitude of the cross product of two side vectors is twice the triangle's area.",
        "working": "1. AB=(2,1,2) and AC=(−1,3,−1).\n2. AB×AC=(−7,0,7), so |AB×AC|²=(−7)²+0²+7²=98.\n3. The triangle's area is |AB×AC|/2, so its square is 98/4=49/2."
      },
      "zh-Hans": {
        "prompt": "在三维空间中，A=(0,0,0)，B=(2,1,2)，C=(−1,3,−1)。求三角形 ABC 面积的平方。",
        "hint": "两个边向量的叉积的模等于三角形面积的两倍。",
        "working": "1. AB=(2,1,2)，AC=(−1,3,−1)。\n2. AB×AC=(−7,0,7)，所以 |AB×AC|²=(−7)²+0²+7²=98。\n3. 三角形面积为 |AB×AC|/2，因此面积的平方为 98/4=49/2。"
      }
    }
  },
  {
    "number": 19,
    "answer": "20/81",
    "tags": [
      "recursive-probability",
      "symmetry",
      "invariant"
    ],
    "version": {
      "ko": {
        "prompt": "A, B, C 세 전구가 모두 꺼져 있다. 매 차례마다 AB, BC, CA 중 한 쌍을 등확률로 고르고, 고른 두 전구의 상태를 각각 바꾼다. 선택은 매 차례 독립적이다. 정확히 네 차례 후 A와 B만 켜져 있을 확률을 구하여라.",
        "hint": "켜진 전구 수의 홀짝성은 불변이다. 모든 전구가 꺼져 있을 확률부터 점화식으로 구하자.",
        "working": "1. 두 전구를 바꿀 때 켜진 전구 수의 홀짝성은 보존된다. 처음에는 0개가 켜져 있으므로 도달 가능한 상태는 전부 꺼진 상태와 전구 두 개가 켜진 세 상태뿐이다.\n2. n차례 후 전부 꺼져 있을 확률을 p(n)이라 하자. 전부 꺼져 있지 않을 때, 켜진 두 전구를 고르면 다음 차례에 전부 꺼지므로 p(n+1)=(1−p(n))/3이고 p(0)=1이다.\n3. 점화식으로 p(1)=0, p(2)=1/3, p(3)=2/9, p(4)=7/27이다.\n4. 대칭성에 의해 세 개의 두-전구-켜짐 상태는 확률이 같다. 따라서 A와 B만 켜질 확률은 (1−7/27)/3=20/81이다."
      },
      "en": {
        "prompt": "Three lamps, A, B, and C, are initially off. On each turn, one of the pairs AB, BC, and CA is chosen uniformly at random, independently of the other turns, and the states of both chosen lamps are toggled. Find the probability that after exactly four turns, A and B are on and C is off.",
        "hint": "The parity of the number of lamps that are on is invariant. First find the probability that all lamps are off.",
        "working": "1. Toggling two lamps preserves the parity of the number of lamps on. Since the initial count is 0, the only reachable states are all-off and the three states with exactly two lamps on.\n2. Let p(n) be the probability that all lamps are off after n turns. From any non-all-off state, choosing the pair of lit lamps returns to all-off, so p(n+1)=(1−p(n))/3, with p(0)=1.\n3. The recurrence gives p(1)=0, p(2)=1/3, p(3)=2/9, and p(4)=7/27.\n4. By symmetry, the three states with exactly two lamps on have equal probabilities. Thus the probability that only A and B are on is (1−7/27)/3=20/81."
      },
      "zh-Hans": {
        "prompt": "A、B、C 三盏灯最初都熄灭。每回合独立地从 AB、BC、CA 三对中等概率选一对，并切换这两盏灯的状态。求恰好进行四回合后只有 A、B 亮着而 C 熄灭的概率。",
        "hint": "亮灯数量的奇偶性是不变量。先求所有灯都熄灭的概率。",
        "working": "1. 每次切换两盏灯，亮灯数量的奇偶性不变。初始亮灯数为0，因此可达状态只有全灭状态和恰有两盏灯亮的三种状态。\n2. 设进行 n 回合后所有灯都熄灭的概率为 p(n)。若当前不是全灭状态，选中那两盏亮着的灯就会使所有灯熄灭，因此 p(n+1)=(1−p(n))/3，且 p(0)=1。\n3. 由递推式得 p(1)=0，p(2)=1/3，p(3)=2/9，p(4)=7/27。\n4. 由对称性，恰有两盏灯亮的三种状态概率相等。所以只有 A、B 亮着的概率为 (1−7/27)/3=20/81。"
      }
    }
  },
  {
    "number": 20,
    "answer": "-25/144",
    "tags": [
      "circle",
      "tangent-line",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 x²+y²=25와 점 Q=(13,0)을 생각하자. Q에서 이 원에 그은 두 접선의 기울기의 곱을 구하여라.",
        "hint": "먼저 Q를 지나는 기울기 m인 직선을 원점에서부터의 거리와 반지름으로 접선 조건을 세우자.",
        "working": "1. 수직선 x=13은 원점에서 거리가 13으로 반지름 5보다 크므로 접선이 아니다. 나머지 직선은 y=m(x−13)으로 쓸 수 있다.\n2. 이 직선은 mx−y−13m=0이다. 원점에서 직선까지의 거리가 반지름 5와 같아야 하므로 13|m|/√(m²+1)=5이다.\n3. 제곱하여 정리하면 144m²=25이고, 가능한 기울기는 m=5/12 또는 m=−5/12이다. 두 값 모두 원래 거리 조건을 만족하므로 다른 접선은 없다.\n4. 두 기울기의 곱은 (5/12)(−5/12)=−25/144이다."
      },
      "en": {
        "prompt": "In the coordinate plane, consider the circle x²+y²=25 and the point Q=(13,0). Find the product of the slopes of the two tangent lines from Q to the circle.",
        "hint": "For a line through Q with slope m, use the condition that its distance from the origin equals the circle's radius.",
        "working": "1. The vertical line x=13 is 13 units from the origin, greater than the radius 5, so it is not tangent. Any other line through Q has the form y=m(x−13).\n2. This line is mx−y−13m=0. For tangency, its distance from the origin must be 5, so 13|m|/√(m²+1)=5.\n3. Squaring and simplifying gives 144m²=25, so m=5/12 or m=−5/12. Both satisfy the original distance condition, so these are exactly the two tangent slopes.\n4. Their product is (5/12)(−5/12)=−25/144."
      },
      "zh-Hans": {
        "prompt": "在坐标平面内，考虑圆 x²+y²=25 和点 Q=(13,0)。求从 Q 向该圆作出的两条切线的斜率之积。",
        "hint": "设过 Q 且斜率为 m 的直线，利用它到原点的距离等于圆的半径来列切线条件。",
        "working": "1. 竖直直线 x=13 到原点的距离为13，大于半径5，因此它不是切线。其余过 Q 的直线可写成 y=m(x−13)。\n2. 该直线的方程为 mx−y−13m=0。切线条件是它到原点的距离等于5，所以 13|m|/√(m²+1)=5。\n3. 两边平方并整理得 144m²=25，因此 m=5/12 或 m=−5/12。两者都满足原来的距离条件，所以这正好是两条切线的斜率。\n4. 斜率之积为 (5/12)(−5/12)=−25/144。"
      }
    }
  },
  {
    "number": 21,
    "answer": "6",
    "tags": [
      "vietas-formulas",
      "casework",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "세 실수 x,y,z가 x+y+z=7, xy+yz+zx=14, xyz=8을 만족한다. 이 조건을 만족하는 순서 있는 삼중항 (x,y,z)은 몇 개인가?",
        "hint": "비에타 정리로 세 수를 근으로 갖는 삼차방정식을 세우고 인수분해하세요.",
        "working": "1. 비에타 정리에 따라 x,y,z를 근으로 갖는 방정식은 t³−7t²+14t−8=0이다.\n2. 인수분해하면 (t−1)(t−2)(t−4)=0이므로 세 수는 1, 2, 4이다.\n3. 세 근은 서로 다르다. x를 3가지 중 하나로 정하고, 남은 두 수 중 y를 고르면 z가 정해진다.\n4. 따라서 순서 있는 삼중항은 3·2=6개다."
      },
      "en": {
        "prompt": "Three real numbers x, y, and z satisfy x+y+z=7, xy+yz+zx=14, and xyz=8. How many ordered triples (x,y,z) satisfy these conditions?",
        "hint": "Use Vieta’s formulas to form the cubic with roots x, y, and z, then factor it.",
        "working": "1. By Vieta’s formulas, x, y, and z are roots of t³−7t²+14t−8=0.\n2. Factoring gives (t−1)(t−2)(t−4)=0, so the three numbers are 1, 2, and 4.\n3. The roots are distinct. Choose x in 3 ways, then choose y from the 2 remaining numbers; z is determined.\n4. Thus there are 3·2=6 ordered triples."
      },
      "zh-Hans": {
        "prompt": "三个实数 x、y、z 满足 x+y+z=7、xy+yz+zx=14、xyz=8。满足这些条件的有序三元组 (x,y,z) 有多少个？",
        "hint": "用韦达定理写出以 x、y、z 为根的一元三次方程，再将它因式分解。",
        "working": "1. 由韦达定理，x、y、z 是方程 t³−7t²+14t−8=0 的根。\n2. 因式分解得 (t−1)(t−2)(t−4)=0，所以这三个数是 1、2、4。\n3. 三个根互不相同。x 有 3 种选法；从剩下的两个数中选 y 后，z 就确定了。\n4. 因此有序三元组共有 3·2=6 个。"
      }
    }
  },
  {
    "number": 22,
    "answer": "1",
    "tags": [
      "recursion",
      "telescoping",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "x₁=1이고, 모든 양의 정수 n에 대해 xₙ₊₁=√(2+xₙ)이라 하자. 무한급수 ∑ₙ₌₁^∞(xₙ₊₁−xₙ)의 값을 구하여라.",
        "hint": "수열의 증가성과 상계를 확인한 뒤 부분합을 정리하세요.",
        "working": "1. 1≤xₙ<2이면 xₙ²<xₙ+2이므로 xₙ<xₙ₊₁<2이다. x₁=1에서 시작하므로 수열은 증가하고 2로 위에서 유계이다.\n2. 따라서 수열은 수렴한다. 극한을 L이라 하면 L=√(2+L)이므로 L²−L−2=0이다. L≥1이므로 L=2이다.\n3. 처음 N개 항을 더하면 중간 항이 모두 소거되어 수열의 (N+1)번째 항에서 첫째항 1을 뺀 값만 남는다.\n4. N을 무한대로 보낼 때 이 부분합은 2−1=1로 수렴한다."
      },
      "en": {
        "prompt": "Let x₁=1 and define xₙ₊₁=√(2+xₙ) for every positive integer n. Find the value of the infinite series ∑ₙ₌₁^∞(xₙ₊₁−xₙ).",
        "hint": "First show the sequence is increasing and bounded, then simplify the partial sums.",
        "working": "1. If 1≤xₙ<2, then xₙ²<xₙ+2, so xₙ<xₙ₊₁<2. Since x₁=1, the sequence is increasing and bounded above by 2.\n2. It therefore converges. If its limit is L, then L=√(2+L), so L²−L−2=0. Since L≥1, L=2.\n3. The first N terms telescope to the (N+1)st term of the sequence minus the first, or x_(N+1)−1.\n4. As N tends to infinity, this partial sum tends to 2−1=1."
      },
      "zh-Hans": {
        "prompt": "设 x₁=1，并对每个正整数 n 定义 xₙ₊₁=√(2+xₙ)。求无穷级数 ∑ₙ₌₁^∞(xₙ₊₁−xₙ) 的值。",
        "hint": "先证明数列递增且有上界，再化简部分和。",
        "working": "1. 若 1≤xₙ<2，则 xₙ²<xₙ+2，因此 xₙ<xₙ₊₁<2。由 x₁=1 可知数列递增，且以上界 2 为界。\n2. 所以数列收敛。设极限为 L，则 L=√(2+L)，从而 L²−L−2=0。又因 L≥1，所以 L=2。\n3. 前 N 项相加时，中间各项抵消，剩下数列的第 N+1 项减去首项，即 x_(N+1)−1。\n4. 当 N 趋于无穷大时，部分和趋于 2−1=1。"
      }
    }
  },
  {
    "number": 23,
    "answer": "30",
    "tags": [
      "partitions-and-compositions",
      "combinations",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 a,b,c의 합이 10이고, 가장 큰 수에서 가장 작은 수를 뺀 값이 3 이상이라고 하자. 조건을 만족하는 순서 있는 삼중항 (a,b,c)은 몇 개인가?",
        "hint": "먼저 각 삼중항을 작은 순서로 정렬하고, 가장 작은 수에 따라 나누세요.",
        "working": "1. 각 삼중항을 a≤b≤c가 되도록 정렬하면, a=1일 때 c=9−b이고 조건을 만족하는 b는 1, 2, 3, 4이다. 해당 분할은 (1,1,8), (1,2,7), (1,3,6), (1,4,5)이다.\n2. a=2이면 c=8−b이고 조건에 따라 b=2, 3이므로 (2,2,6), (2,3,5)이다. a≥3이면 c≤10−2a이므로 c−a≤10−3a≤1이라 조건에 맞지 않는다. 따라서 목록이 완전하다.\n3. (1,1,8)과 (2,2,6)은 서로 다른 수의 자리를 3가지로 고를 수 있어 각각 3가지 순서가 있다. 나머지 네 분할은 세 수가 모두 달라 각각 3!=6가지 순서가 있다.\n4. 전체 개수는 3+3+4·6=30이다."
      },
      "en": {
        "prompt": "Positive integers a, b, and c have sum 10, and the largest minus the smallest is at least 3. How many ordered triples (a,b,c) satisfy these conditions?",
        "hint": "Sort each triple first, then split into cases based on its smallest entry.",
        "working": "1. Sort each triple so a≤b≤c. If a=1, then c=9−b, and the condition allows b=1, 2, 3, or 4. The resulting partitions are (1,1,8), (1,2,7), (1,3,6), and (1,4,5).\n2. If a=2, then c=8−b, and the condition allows b=2 or 3, giving (2,2,6) and (2,3,5). If a≥3, then c≤10−2a, so c−a≤10−3a≤1, which fails the condition. Thus the list is complete.\n3. For (1,1,8) and (2,2,6), choose the position of the distinct entry in 3 ways, giving 3 orders each. The other four partitions have distinct entries, giving 3!=6 orders each.\n4. The total is 3+3+4·6=30."
      },
      "zh-Hans": {
        "prompt": "正整数 a、b、c 的和为 10，且最大数减最小数至少为 3。满足条件的有序三元组 (a,b,c) 有多少个？",
        "hint": "先把每个三元组按从小到大的顺序排列，再按最小数分类。",
        "working": "1. 将每个三元组排成 a≤b≤c。若 a=1，则 c=9−b，符合条件的 b 为 1、2、3、4，得到分拆 (1,1,8)、(1,2,7)、(1,3,6)、(1,4,5)。\n2. 若 a=2，则 c=8−b，条件要求 b=2 或 3，得到 (2,2,6)、(2,3,5)。若 a≥3，则 c≤10−2a，所以 c−a≤10−3a≤1，不满足条件。因此列表完整。\n3. 对于 (1,1,8) 和 (2,2,6)，选择不同数所在的位置有 3 种，因此各有 3 种排列。其余四个分拆的三个数都不同，各有 3!=6 种排列。\n4. 总数为 3+3+4·6=30。"
      }
    }
  },
  {
    "number": 24,
    "answer": "5",
    "tags": [
      "complex-number",
      "vector",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "복소평면에서 O의 복소수는 0, A의 복소수는 z=2−i이고, B의 복소수는 (1+2i)z이다. 삼각형 OAB의 넓이를 구하여라.",
        "hint": "먼저 B의 복소수를 구한 다음, 두 위치벡터로 넓이를 계산하세요.",
        "working": "1. B의 복소수는 (1+2i)(2−i)=4+3i이다. 따라서 위치벡터 OA=(2,−1), OB=(4,3)이다.\n2. 두 벡터가 만드는 평행사변형의 넓이는 |2·3−(−1)·4|=10이다.\n3. 삼각형의 넓이는 그 절반이므로 5이다."
      },
      "en": {
        "prompt": "In the complex plane, O has affix 0, A has affix z=2−i, and B has affix (1+2i)z. Find the area of triangle OAB.",
        "hint": "Compute B’s affix first, then use the two position vectors to find the area.",
        "working": "1. B’s affix is (1+2i)(2−i)=4+3i. Thus the position vectors OA and OB are (2,−1) and (4,3).\n2. The parallelogram spanned by these vectors has area |2·3−(−1)·4|=10.\n3. The triangle has half that area, so its area is 5."
      },
      "zh-Hans": {
        "prompt": "在复平面上，点 O、A 的复数分别为 0、z=2−i，点 B 的复数为 (1+2i)z。求三角形 OAB 的面积。",
        "hint": "先求点 B 对应的复数，再用两个位置向量求面积。",
        "working": "1. 点 B 对应的复数为 (1+2i)(2−i)=4+3i。因此位置向量 OA、OB 分别为 (2,−1) 和 (4,3)。\n2. 这两个向量张成的平行四边形面积为 |2·3−(−1)·4|=10。\n3. 三角形面积是其一半，所以面积为 5。"
      }
    }
  },
  {
    "number": 25,
    "answer": "108",
    "tags": [
      "centroid",
      "equilateral-triangle",
      "law-of-cosines",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 6인 정삼각형 ABC의 무게중심을 G라 하자. 점 P는 중심이 A이고 반지름이 2인 원 위를 움직인다. PA²+PB²+PC²의 최솟값이 M−N√3 (M,N은 양의 정수)일 때, M+N을 구하여라.",
        "hint": "먼저 AG를 구하고, 세 거리의 제곱합을 무게중심 G를 기준으로 다시 쓰세요.",
        "working": "1. BC의 중점을 D라 하자. 삼각형 ABD에서 ∠ABD=60°이므로 코사인 법칙에 따라 AD²=6²+3²−2·6·3·cos60°=27이다. 무게중심은 중선을 꼭짓점에서부터 2:1로 나누므로 AG=(2/3)AD=2√3이다.\n2. G를 원점으로 보는 위치벡터를 사용하면 PA²+PB²+PC²=3PG²+GA²+GB²+GC²이다. 정삼각형의 무게중심은 세 꼭짓점에서 같은 거리에 있으므로 뒤의 세 제곱합은 3(2√3)²=36이다.\n3. AP=2이므로 삼각형 부등식에서 PG≥AG−AP=2√3−2이다. 등호는 P가 A에서 G 방향의 반직선 위에 있을 때 성립하므로 이 값이 실제 최솟값이다.\n4. 최솟값은 3(2√3−2)²+36=84−24√3이다. 따라서 M=84, N=24이고 M+N=108이다."
      },
      "en": {
        "prompt": "An equilateral triangle ABC has side length 6 and centroid G. Point P moves on the circle centered at A with radius 2. The minimum of PA²+PB²+PC² is M−N√3, where M and N are positive integers. Find M+N.",
        "hint": "First find AG, then rewrite the sum of squared distances using the centroid G.",
        "working": "1. Let D be the midpoint of BC. In triangle ABD, ∠ABD=60°, so the law of cosines gives AD²=6²+3²−2·6·3·cos60°=27. The centroid divides a median in a 2:1 ratio from the vertex, so AG=(2/3)AD=2√3.\n2. Using position vectors with G as the origin gives PA²+PB²+PC²=3PG²+GA²+GB²+GC². The centroid of an equilateral triangle is equidistant from its vertices, so the last three terms sum to 3(2√3)²=36.\n3. Since AP=2, the triangle inequality gives PG≥AG−AP=2√3−2. Equality occurs when P lies on the ray from A through G, so this is the attainable minimum distance.\n4. The minimum is 3(2√3−2)²+36=84−24√3. Thus M=84, N=24, and M+N=108."
      },
      "zh-Hans": {
        "prompt": "边长为 6 的等边三角形 ABC 的重心为 G。点 P 在以 A 为圆心、半径为 2 的圆周上移动。PA²+PB²+PC² 的最小值为 M−N√3，其中 M、N 为正整数。求 M+N。",
        "hint": "先求 AG，再以重心 G 为基准改写三个距离的平方和。",
        "working": "1. 设 D 为 BC 的中点。在三角形 ABD 中，∠ABD=60°，由余弦定理得 AD²=6²+3²−2·6·3·cos60°=27。重心从顶点起将中线按 2:1 分割，所以 AG=(2/3)AD=2√3。\n2. 以 G 为原点用位置向量表示，可得 PA²+PB²+PC²=3PG²+GA²+GB²+GC²。等边三角形的重心到三个顶点的距离相等，因此后三项之和为 3(2√3)²=36。\n3. 因为 AP=2，由三角形不等式得 PG≥AG−AP=2√3−2。当 P 位于从 A 经过 G 的射线上时取等号，所以这是可达到的最小距离。\n4. 所求最小值为 3(2√3−2)²+36=84−24√3。因此 M=84，N=24，M+N=108。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2019 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
