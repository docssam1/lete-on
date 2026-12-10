// GFIELD-authored, item-specific analogous practice linked to 2021 AMC 12D questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "27472",
    "tags": [
      "place-value",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "다섯 자리 정수 N의 각 자리 숫자가 왼쪽부터 a, b, c, b, a이다. c=2a이고, 다섯 숫자의 합은 22이며, N은 8의 배수이다. N을 구하여라.",
        "hint": "8의 배수 판정에는 마지막 세 자리만 사용하면 된다.",
        "working": "1. 숫자의 합에서 2a+2b+c=22이고 c=2a이므로 2a+b=11이다.\n2. 마지막 세 자리로 만든 수는 100c+10b+a이다. c=2a이므로 100c=200a는 8의 배수이고, 따라서 2b+a≡0 (mod 8)이어야 한다.\n3. b=11-2a를 대입하면 3a≡6 (mod 8), 즉 a≡2 (mod 8)이다. a는 첫 자리 숫자이고 c=2a도 숫자이므로 1≤a≤4; 따라서 a=2이다.\n4. 그러면 b=7, c=4여서 N=27472이다. 마지막 세 자리는 472=8×59이고 숫자의 합은 22이므로 조건을 만족한다. 앞의 범위와 합동식으로 이 값이 유일하다."
      },
      "en": {
        "prompt": "The digits of a five-digit integer N, from left to right, are a, b, c, b, a. Given that c=2a, the sum of the five digits is 22, and N is divisible by 8, find N.",
        "hint": "For divisibility by 8, use the last three digits.",
        "working": "1. The digit sum gives 2a+2b+c=22; using c=2a gives 2a+b=11.\n2. The number formed by the last three digits is 100c+10b+a. Since c=2a, 100c=200a is divisible by 8, so 2b+a≡0 (mod 8).\n3. Substituting b=11-2a gives 3a≡6 (mod 8), hence a≡2 (mod 8). Since a is the leading digit and c=2a is a digit, 1≤a≤4; therefore a=2.\n4. Then b=7 and c=4, so N=27472. Its last three digits are 472=8×59 and its digit sum is 22, so it satisfies the conditions. The range and congruence above show it is unique."
      },
      "zh-Hans": {
        "prompt": "一个五位整数 N 从左到右的数字依次为 a、b、c、b、a。已知 c=2a，五个数字之和为 22，且 N 能被 8 整除。求 N。",
        "hint": "判断能否被 8 整除时，只需看末三位组成的数。",
        "working": "1. 数字和给出 2a+2b+c=22；代入 c=2a，得 2a+b=11。\n2. 末三位组成的数是 100c+10b+a。因 c=2a，100c=200a 能被 8 整除，因此必须有 2b+a≡0 (mod 8)。\n3. 代入 b=11-2a，得 3a≡6 (mod 8)，所以 a≡2 (mod 8)。a 是首位数字，且 c=2a 也是数字，因此 1≤a≤4；于是 a=2。\n4. 这样 b=7、c=4，所以 N=27472。它的末三位是 472=8×59，数字和为 22，符合条件。前面的范围与同余条件也说明该值唯一。"
      }
    }
  },
  {
    "number": 2,
    "answer": "60",
    "tags": [
      "triangle-area",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC의 넓이는 196이다. 점 D는 선분 BC 위에 있고 BD:DC=3:4이다. 점 E는 선분 AD 위에 있고 AE:ED=2:5이다. 삼각형 BDE의 넓이를 구하여라.",
        "hint": "같은 높이를 갖는 삼각형의 넓이를 비교한 뒤, 삼각형 ABD를 나누어 보자.",
        "working": "1. BD:BC=3:7이므로, 같은 높이를 갖는 삼각형 ABC와 ABD의 넓이비에 따라 삼각형 ABD의 넓이는 196의 3/7인 84이다.\n2. AE:AD=2:7이다. 삼각형 ABE와 ABD는 밑변 AB가 같고, AB에 대한 높이의 비가 AE:AD이므로 삼각형 ABE의 넓이는 84의 2/7인 24이다.\n3. 선분 BE가 삼각형 ABD를 삼각형 ABE와 BDE로 나누므로, 삼각형 BDE의 넓이는 84-24=60이다."
      },
      "en": {
        "prompt": "Triangle ABC has area 196. Point D lies on segment BC with BD:DC=3:4. Point E lies on segment AD with AE:ED=2:5. Find the area of triangle BDE.",
        "hint": "Compare areas using equal altitudes, then split triangle ABD.",
        "working": "1. Since BD:BC=3:7, triangles ABD and ABC have area ratio 3:7 because they share an altitude to BC. Thus area ABD is (3/7)×196=84.\n2. AE:AD=2:7. Triangles ABE and ABD share base AB, and their altitudes to AB are in the ratio AE:AD. Thus area ABE is (2/7)×84=24.\n3. Segment BE divides triangle ABD into triangles ABE and BDE, so area BDE=84-24=60."
      },
      "zh-Hans": {
        "prompt": "三角形 ABC 的面积为 196。点 D 在线段 BC 上，且 BD:DC=3:4。点 E 在线段 AD 上，且 AE:ED=2:5。求三角形 BDE 的面积。",
        "hint": "先利用相同的高比较面积，再把三角形 ABD 分割。",
        "working": "1. BD:BC=3:7。三角形 ABD 和 ABC 对底边 BC 的高相同，所以面积之比为 3:7，三角形 ABD 的面积是 (3/7)×196=84。\n2. AE:AD=2:7。三角形 ABE 和 ABD 共用底边 AB；由于 A、E、D 共线且 E 在线段 AD 上，它们对 AB 的高之比为 AE:AD。因此三角形 ABE 的面积是 (2/7)×84=24。\n3. 线段 BE 将三角形 ABD 分成三角形 ABE 和 BDE，所以三角形 BDE 的面积为 84-24=60。"
      }
    }
  },
  {
    "number": 3,
    "answer": "10",
    "tags": [
      "absolute-value",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x가 |x-2|+|x-8|=|2x-10|+4를 만족한다. 모든 실수 해의 합을 구하여라.",
        "hint": "절댓값 안의 식이 0이 되는 x=2, 5, 8을 기준으로 나누어 보자.",
        "working": "1. 절댓값 안의 식이 0이 되는 경계는 x=2, 5, 8이다. 따라서 x≤2, 2≤x≤5, 5≤x≤8, x≥8의 네 구간을 살펴보면 된다.\n2. x≤2이면 식은 10-2x=14-2x가 되어 해가 없다. 2≤x≤5이면 6=14-2x이므로 x=4이다.\n3. 5≤x≤8이면 6=2x-6이므로 x=6이다. x≥8이면 2x-10=2x-6이 되어 해가 없다. 네 구간이 모든 실수를 포함하고, 두 해는 각각 해당 구간에 속한다.\n4. 모든 해의 합은 4+6=10이다."
      },
      "en": {
        "prompt": "A real number x satisfies |x-2|+|x-8|=|2x-10|+4. Find the sum of all real solutions.",
        "hint": "Split at x=2, 5, and 8, where an expression inside an absolute value changes sign.",
        "working": "1. The sign-change points are x=2, 5, and 8, so examine x≤2, 2≤x≤5, 5≤x≤8, and x≥8. On each interval the equation is linear.\n2. For x≤2, the equation becomes 10-2x=14-2x, which is impossible. For 2≤x≤5, it becomes 6=14-2x, giving x=4.\n3. For 5≤x≤8, it becomes 6=2x-6, giving x=6. For x≥8, it becomes 2x-10=2x-6, which is impossible. These intervals cover all real numbers, and both solutions lie in their respective intervals.\n4. The sum of all solutions is 4+6=10."
      },
      "zh-Hans": {
        "prompt": "实数 x 满足 |x-2|+|x-8|=|2x-10|+4。求所有实数解的和。",
        "hint": "在绝对值内部的式子变号处，也就是 x=2、5、8 处分段讨论。",
        "working": "1. 变号点是 x=2、5、8，因此考察 x≤2、2≤x≤5、5≤x≤8、x≥8 四段即可。每一段内方程都是一次方程。\n2. 当 x≤2 时，方程变为 10-2x=14-2x，无解；当 2≤x≤5 时，变为 6=14-2x，得 x=4。\n3. 当 5≤x≤8 时，变为 6=2x-6，得 x=6；当 x≥8 时，变为 2x-10=2x-6，无解。这些区间覆盖全部实数，且两个解都在各自对应的区间内。\n4. 所有解的和为 4+6=10。"
      }
    }
  },
  {
    "number": 4,
    "answer": "14",
    "tags": [
      "exponent"
    ],
    "version": {
      "ko": {
        "prompt": "두 상자에 들어 있는 칩의 수가 각각 2^a개와 2^b개이며, a와 b는 양의 정수이고 a>b이다. 칩이 더 많은 상자에는 다른 상자보다 정확히 192개 많은 칩이 들어 있다. a+b를 구하여라.",
        "hint": "작은 2의 거듭제곱을 묶고, 나머지 인수가 홀수라는 점을 이용하자.",
        "working": "1. 조건에서 2^a-2^b=192이고, 이를 묶으면 2^b(2^(a-b)-1)=192=2^6×3이다.\n2. 1≤a−b이므로 2^(a−b)−1은 양의 홀수이다. 따라서 곱에 들어 있는 소인수 2는 모두 2^b에서 나온다. 192=2⁶×3과 비교하면 b=6이다.\n3. 남은 홀수 인수는 3이므로 2^(a-b)-1=3이다. 따라서 2^(a-b)=4=2^2이고 a-b=2, a=8이다. 그러므로 a+b=14이며, 2^8-2^6=256-64=192로 조건도 확인된다."
      },
      "en": {
        "prompt": "Two bins contain 2^a and 2^b tokens, where a and b are positive integers and a>b. The fuller bin contains exactly 192 more tokens than the other bin. Find a+b.",
        "hint": "Factor out the smaller power of 2 and use the fact that the remaining factor is odd.",
        "working": "1. The condition gives 2^a-2^b=192, so factoring yields 2^b(2^(a-b)-1)=192=2^6×3.\n2. Since a−b≥1, 2^(a−b)−1 is a positive odd integer. All factors of 2 come from 2^b, so comparing with 192=2⁶×3 gives b=6.\n3. The remaining odd factor is 3, so 2^(a-b)-1=3. Hence 2^(a-b)=4=2^2, giving a-b=2 and a=8. Therefore a+b=14; indeed, 2^8-2^6=256-64=192."
      },
      "zh-Hans": {
        "prompt": "两个盒子里分别有 2^a 枚和 2^b 枚筹码，其中 a、b 是正整数且 a>b。筹码较多的盒子恰好多出 192 枚。求 a+b。",
        "hint": "提取较小的 2 的幂，并利用剩下的因数是奇数这一点。",
        "working": "1. 条件给出 2^a-2^b=192，提取公因数后得 2^b(2^(a-b)-1)=192=2^6×3。\n2. 由于 a−b≥1，2^(a−b)−1 是正奇数。因此乘积中的因数 2 都来自 2^b。与 192=2⁶×3 比较得 b=6。\n3. 剩下的奇因子是 3，因此 2^(a-b)-1=3。于是 2^(a-b)=4=2^2，得到 a-b=2、a=8。所以 a+b=14；并且 2^8-2^6=256-64=192，符合条件。"
      }
    }
  },
  {
    "number": 5,
    "answer": "617/9",
    "tags": [
      "fraction",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "x≠3, -2인 실수 x가 (x+2)/(x-3)+(x-3)/(x+2)=29/10을 만족한다. 모든 실수 해 x의 제곱의 합을 구하여라.",
        "hint": "한 분수를 t로 두면 다른 분수는 그 역수가 된다.",
        "working": "1. t=(x+2)/(x-3)로 두면 x≠-2이므로 t≠0이고, 주어진 식은 t+1/t=29/10이 된다.\n2. 양변에 10t를 곱하면 10t²-29t+10=0, 즉 (5t-2)(2t-5)=0이다. 따라서 가능한 경우는 t=2/5 또는 t=5/2뿐이다.\n3. t=2/5이면 5(x+2)=2(x-3)에서 x=-16/3이다. t=5/2이면 2(x+2)=5(x-3)에서 x=19/3이다. 두 값 모두 정의역에 속하므로 다른 해는 없다.\n4. 모든 해의 제곱의 합은 (16/3)²+(19/3)²=617/9이다."
      },
      "en": {
        "prompt": "For real x with x≠3 and x≠-2, suppose (x+2)/(x-3)+(x-3)/(x+2)=29/10. Find the sum of the squares of all such real x.",
        "hint": "After one substitution, the two fractions become reciprocals.",
        "working": "1. Let t=(x+2)/(x-3). Since x≠-2, t≠0, and the equation becomes t+1/t=29/10.\n2. Multiplying by 10t gives 10t²-29t+10=0, or (5t-2)(2t-5)=0. Thus the only cases are t=2/5 and t=5/2.\n3. If t=2/5, then 5(x+2)=2(x-3), giving x=-16/3. If t=5/2, then 2(x+2)=5(x-3), giving x=19/3. Both values are in the domain, and the factored quadratic accounts for every case.\n4. The sum of their squares is (16/3)²+(19/3)²=617/9."
      },
      "zh-Hans": {
        "prompt": "对于满足 x≠3 且 x≠-2 的实数 x，已知 (x+2)/(x-3)+(x-3)/(x+2)=29/10。求所有这样的实数 x 的平方和。",
        "hint": "把其中一个分式设为 t，另一个分式就是它的倒数。",
        "working": "1. 令 t=(x+2)/(x-3)。由于 x≠-2，t≠0，原方程化为 t+1/t=29/10。\n2. 两边乘以 10t，得 10t²-29t+10=0，即 (5t-2)(2t-5)=0。因此只有两种情况：t=2/5 或 t=5/2。\n3. 当 t=2/5 时，5(x+2)=2(x-3)，得 x=-16/3；当 t=5/2 时，2(x+2)=5(x-3)，得 x=19/3。两值都在定义域内，而且因前一步已列出二次方程的全部根，所以没有其他解。\n4. 所有解的平方和为 (16/3)²+(19/3)²=617/9。"
      }
    }
  },
  {
    "number": 6,
    "answer": "576",
    "tags": [
      "difference-of-squares",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 N 중에서 N과 N+2025가 모두 완전제곱수가 되게 하는 가장 작은 N을 구하여라.",
        "hint": "두 제곱수의 차를 인수분해하고, 곱이 2025인 서로 다른 인수 쌍을 살펴보아라.",
        "working": "1. N=b², N+2025=a²인 양의 정수 a>b를 두면 (a−b)(a+b)=2025이다.\n2. 2025=3⁴·5²이고 √2025=45이다. u=a−b, v=a+b라 하면 u<v이고 uv=2025이다. 45보다 작은 2025의 양의 약수는 1, 3, 5, 9, 15, 25, 27이므로 u의 최댓값은 27이다. u가 커질수록 v−u=2025÷u−u는 작아지므로, 가장 가까운 서로 다른 인수 쌍은 (27, 75)이다.\n3. 따라서 a=(27+75)÷2=51, b=(75−27)÷2=24이고 N=24²=576이다.\n4. u=v=45인 경우는 N=0이므로 제외된다. 다른 모든 경우 u≤27이므로 이 인수 쌍이 가장 작은 양의 N을 준다. 51²−24²=2025이므로 답은 576이다."
      },
      "en": {
        "prompt": "Find the smallest positive integer N such that both N and N+2025 are perfect squares.",
        "hint": "Factor the difference of the squares and examine distinct factor pairs of 2025.",
        "working": "1. Write N=b² and N+2025=a² for positive integers a>b. Then (a−b)(a+b)=2025.\n2. Since 2025=3⁴·5² and √2025=45, let u=a−b and v=a+b. Then u<v and uv=2025. The positive divisors of 2025 below 45 are 1, 3, 5, 9, 15, 25, and 27, so the largest possible u is 27. As u increases, v−u=2025÷u−u decreases; thus the closest distinct factor pair is (27, 75).\n3. Therefore a=(27+75)÷2=51 and b=(75−27)÷2=24, giving N=24²=576.\n4. The equal pair (45, 45) gives N=0 and is excluded. Every other pair has u≤27, so this pair gives the smallest positive N. Indeed, 51²−24²=2025, so the answer is 576."
      },
      "zh-Hans": {
        "prompt": "求最小的正整数 N，使得 N 和 N+2025 都是完全平方数。",
        "hint": "先把两个平方数的差因式分解，再考察乘积为2025的不同因数对。",
        "working": "1. 设 N=b²、N+2025=a²，其中 a>b>0 且均为整数，则 (a−b)(a+b)=2025。\n2. 因为 2025=3⁴·5² 且 √2025=45，令 u=a−b、v=a+b，则 u<v 且 uv=2025。小于45的2025的正因数为1、3、5、9、15、25、27，所以 u 的最大可能值是27。随着 u 增大，v−u=2025÷u−u 会减小，因此最接近的不同因数对是(27, 75)。\n3. 因而 a=(27+75)÷2=51，b=(75−27)÷2=24，所以 N=24²=576。\n4. 相等因数对(45, 45)对应 N=0，不符合正整数条件；其余情况都有 u≤27，所以这个因数对给出最小的正整数 N。检验 51²−24²=2025，故答案是576。"
      }
    }
  },
  {
    "number": 7,
    "answer": "22/3",
    "tags": [
      "algebraic-manipulation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x (단, x≠1)에 대하여 (x²−1)÷(x−1)=|2x−5|를 만족하는 모든 x의 합을 구하여라.",
        "hint": "먼저 x=1이 정의역에서 제외됨을 확인하고, 2x−5의 부호에 따라 나누어라.",
        "working": "1. x≠1이므로 (x²−1)÷(x−1)=x+1로 정리된다.\n2. 2x−5의 부호에 따라 x≥5/2와 x<5/2로 나눈다. 두 경우가 모든 실수를 빠짐없이 포함한다.\n3. x≥5/2이면 x+1=2x−5이므로 x=6이고, 조건을 만족한다. x<5/2이면 x+1=5−2x이므로 x=4/3이고, 이 값도 x≠1을 만족한다.\n4. 두 경우에서 얻은 해가 모두 조건을 만족하고 다른 경우는 없으므로 합은 6+4/3=22/3이다."
      },
      "en": {
        "prompt": "For real x with x≠1, solve (x²−1)÷(x−1)=|2x−5| and find the sum of all real solutions.",
        "hint": "Keep x=1 out of the domain, then split according to the sign of 2x−5.",
        "working": "1. Since x≠1, the left side simplifies to x+1.\n2. Split into x≥5/2 and x<5/2 according to the sign of 2x−5. These cases cover every real x.\n3. If x≥5/2, then x+1=2x−5, giving x=6, which is valid. If x<5/2, then x+1=5−2x, giving x=4/3, which also satisfies x≠1.\n4. Both case solutions are valid, and the two cases exhaust the domain. Their sum is 6+4/3=22/3."
      },
      "zh-Hans": {
        "prompt": "对于实数 x（x≠1），解方程 (x²−1)÷(x−1)=|2x−5|，并求所有实数解的和。",
        "hint": "先排除定义域外的 x=1，再按 2x−5 的正负分类。",
        "working": "1. 因为 x≠1，左边可化简为 x+1。\n2. 按 2x−5 的正负分为 x≥5/2 和 x<5/2 两种情况；这两种情况涵盖所有实数 x。\n3. 若 x≥5/2，则 x+1=2x−5，解得 x=6，符合条件。若 x<5/2，则 x+1=5−2x，解得 x=4/3，也满足 x≠1。\n4. 两种情况所得的解都有效，且分类已涵盖整个定义域，所以解的和为 6+4/3=22/3。"
      }
    }
  },
  {
    "number": 8,
    "answer": "48",
    "tags": [
      "isosceles-triangle",
      "triangle-area",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "이등변삼각형의 두 같은 변의 길이는 각각 10cm이고, 꼭짓각은 2θ이다. θ는 예각이며 cosθ=3/5이다. 삼각형의 넓이를 제곱센티미터 단위로 구하여라.",
        "hint": "θ가 예각임을 이용해 sinθ를 구한 뒤 배각 공식을 사용하라.",
        "working": "1. θ가 예각이므로 sinθ는 양수이고, sin²θ+cos²θ=1에서 sinθ=4/5이다.\n2. 두 같은 변과 그 사이의 각으로 넓이를 구하면 넓이=50 sin(2θ)이다. 배각 공식으로 sin(2θ)=2sinθcosθ=2·(4/5)·(3/5)=24/25이다.\n3. 따라서 넓이는 50·24/25=48 제곱센티미터이다."
      },
      "en": {
        "prompt": "An isosceles triangle has two equal sides of length 10 cm and vertex angle 2θ. The angle θ is acute and cosθ=3/5. Find the triangle’s area in square centimeters.",
        "hint": "Use that θ is acute to find sinθ, then apply the double-angle identity.",
        "working": "1. Since θ is acute, sinθ is positive. From sin²θ+cos²θ=1, we get sinθ=4/5.\n2. Using the two equal sides and their included angle, the area is 50 sin(2θ). The double-angle identity gives sin(2θ)=2sinθcosθ=2·(4/5)·(3/5)=24/25.\n3. Thus the area is 50·24/25=48 square centimeters."
      },
      "zh-Hans": {
        "prompt": "一个等腰三角形的两条相等边均长10厘米，顶角为2θ。θ为锐角，且 cosθ=3/5。求三角形的面积，单位为平方厘米。",
        "hint": "利用 θ 为锐角求出 sinθ，再使用二倍角公式。",
        "working": "1. 因为 θ 为锐角，所以 sinθ 为正。由 sin²θ+cos²θ=1，得 sinθ=4/5。\n2. 用两腰及其夹角表示面积，得面积=50 sin(2θ)。由二倍角公式，sin(2θ)=2sinθcosθ=2·(4/5)·(3/5)=24/25。\n3. 因此面积为 50·24/25=48 平方厘米。"
      }
    }
  },
  {
    "number": 9,
    "answer": "49",
    "tags": [
      "equilateral-triangle",
      "circumcircle-circumcenter-and-circumradius",
      "law-of-sines"
    ],
    "version": {
      "ko": {
        "prompt": "정삼각형 ABC가 중심 O인 원에 내접한다. 점 D는 작은 호 AB 위에 있고 ∠ACD=30°이다. 현 CD의 길이가 14일 때, 이 원의 반지름의 제곱을 구하여라.",
        "hint": "원주각으로 가로채는 호의 크기를 구한 뒤, 삼각형 ACD에 사인 법칙을 적용하라.",
        "working": "1. 정삼각형 ABC가 원에 내접하므로 각 변에 대응하는 작은 호 AB, BC, CA의 크기는 각각 120°이다.\n2. 원주각 ∠ACD가 가로채는, C를 포함하지 않는 호 AD의 크기는 60°이다. D가 작은 호 AB 위에 있으므로 호 DB의 크기도 120°−60°=60°이다.\n3. A를 포함하지 않는 호 CD는 호 CB와 호 BD로 이루어져 크기가 120°+60°=180°이다. 따라서 ∠CAD=90°이고 CD는 지름이므로 O는 CD 위에 있다.\n4. 삼각형 ACD에 사인 법칙을 적용하면 CD÷sin∠CAD=2R이다. 따라서 14÷sin90°=2R이고 R=7이므로 반지름의 제곱은 49이다."
      },
      "en": {
        "prompt": "An equilateral triangle ABC is inscribed in a circle with center O. Point D lies on the minor arc AB, and ∠ACD=30°. If chord CD has length 14, find the square of the circle’s radius.",
        "hint": "Use the inscribed angle to find the intercepted arc, then apply the law of sines in triangle ACD.",
        "working": "1. Since ABC is equilateral and inscribed, each minor arc AB, BC, and CA measures 120°.\n2. The inscribed angle ∠ACD intercepts arc AD not containing C, so that arc measures 60°. Since D lies on minor arc AB, arc DB measures 120°−60°=60°.\n3. The arc CD not containing A consists of arcs CB and BD, so it measures 120°+60°=180°. Thus ∠CAD=90° and CD is a diameter through O.\n4. By the law of sines in triangle ACD, CD÷sin∠CAD=2R. Hence 14÷sin90°=2R, so R=7 and the square of the radius is 49."
      },
      "zh-Hans": {
        "prompt": "正三角形 ABC 内接于圆心为 O 的圆。点 D 位于 AB 的劣弧上，且 ∠ACD=30°。若弦 CD 长14，求该圆半径的平方。",
        "hint": "先用圆周角求出所对弧的度数，再在△ACD中使用正弦定理。",
        "working": "1. 正三角形 ABC 内接于圆，所以小弧 AB、BC、CA 的度数均为120°。\n2. 圆周角∠ACD所对且不含C的弧AD为60°。由于D在AB的劣弧上，弧DB的度数为120°−60°=60°。\n3. 不含A的弧CD由弧CB和弧BD组成，度数为120°+60°=180°。因此∠CAD=90°，CD是经过圆心O的直径。\n4. 在△ACD中使用正弦定理的外接圆形式：CD÷sin∠CAD=2R。因此14÷sin90°=2R，得 R=7，半径的平方为49。"
      }
    }
  },
  {
    "number": 10,
    "answer": "169/10",
    "tags": [
      "circle",
      "chord",
      "isosceles-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 O이고 반지름이 R인 원에서 현 AB의 길이는 24이다. 점 C는 작은 호 AB 위에 있고 CA=CB이다. 삼각형 ABC의 넓이가 60일 때 R을 구하여라.",
        "hint": "이등변삼각형의 높이가 밑변을 이등분함을 이용하고, 현 AB와 중심 O 사이의 거리를 구하라.",
        "working": "1. C에서 AB에 내린 수선의 발을 M이라 하자. CA=CB이므로 M은 AB의 중점이고 AM=12이다. 넓이 조건에서 24·CM÷2=60이므로 CM=5이다.\n2. O도 AB의 수직이등분선 위에 있으므로 O, M, C는 한 직선 위에 있다. C는 작은 호 AB 위에 있으므로 O와 C는 AB의 서로 반대쪽에 있다. d=OM이라 두면 OC=R=d+5이다.\n3. 직각삼각형 OMA에서 OA²=OM²+AM²이므로 R²=d²+144이다. 이를 R=d+5와 결합하면 (d+5)²=d²+144, 따라서 10d=119이다.\n4. 유일한 양의 해는 d=119÷10이고, 따라서 R=d+5=169÷10이다."
      },
      "en": {
        "prompt": "A circle has center O and radius R. Chord AB has length 24. Point C lies on the minor arc AB and satisfies CA=CB. If the area of triangle ABC is 60, find R.",
        "hint": "Use the isosceles triangle’s altitude to bisect AB, then find the distance from O to the chord.",
        "working": "1. Let M be the foot of the perpendicular from C to AB. Since CA=CB, M is the midpoint of AB, so AM=12. The area gives 24·CM÷2=60, hence CM=5.\n2. O also lies on the perpendicular bisector of AB, so O, M, and C are collinear. Because C lies on the minor arc AB, O and C are on opposite sides of AB. If d=OM, then OC=R=d+5.\n3. In right triangle OMA, OA²=OM²+AM², so R²=d²+144. Combining this with R=d+5 gives (d+5)²=d²+144, hence 10d=119.\n4. The unique positive solution is d=119÷10, so R=d+5=169÷10."
      },
      "zh-Hans": {
        "prompt": "一个圆的圆心为 O，半径为 R。弦 AB 长24。点 C 位于 AB 所对的劣弧上，且 CA=CB。若△ABC的面积为60，求 R。",
        "hint": "利用等腰三角形的高平分底边，再求圆心到弦的距离。",
        "working": "1. 设从C向AB作垂线，垂足为M。因为 CA=CB，M是AB的中点，所以 AM=12。由面积得 24·CM÷2=60，因此 CM=5。\n2. O也在AB的垂直平分线上，所以O、M、C共线。由于C位于AB所对的劣弧上，O和C在AB的两侧。令 d=OM，则 OC=R=d+5。\n3. 在直角三角形OMA中，OA²=OM²+AM²，所以 R²=d²+144。结合 R=d+5，得 (d+5)²=d²+144，因此 10d=119。\n4. 唯一的正解为 d=119÷10，所以 R=d+5=169÷10。"
      }
    }
  },
  {
    "number": 11,
    "answer": "23/108",
    "tags": [
      "dice-probability",
      "complementary-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 정육면체 주사위 5개를 각각 한 번씩 던진다. 나온 눈 가운데 적어도 한 눈이 세 번 이상 나올 확률을 구하여라.",
        "hint": "보충사건에서 각 눈의 출현 횟수 유형을 나누어 세어 보자.",
        "working": "1. 가능한 모든 결과는 6^5 = 7776개이다.\n2. 보충사건은 어떤 눈도 세 번 이상 나오지 않는 경우이다. 이때 출현 횟수 유형은 1+1+1+1+1, 2+1+1+1, 2+2+1뿐이다.\n3. 각 유형의 결과 수는 차례로 6×5×4×3×2 = 720, 6×C(5,3)×(5!÷2!) = 3600, C(6,2)×4×(5!÷(2!×2!)) = 1800이다. 따라서 보충사건은 6120가지이다.\n4. 구하는 확률은 (7776−6120)/7776 = 1656/7776 = 23/108이다. 세 유형이 보충사건의 모든 경우를 빠짐없이 나누므로 이 계산은 모든 경우를 포함한다."
      },
      "en": {
        "prompt": "Five fair six-sided dice are rolled once each. What is the probability that at least one face value appears three or more times?",
        "hint": "Count the complement by grouping outcomes according to how often each face appears.",
        "working": "1. There are 6^5 = 7776 equally likely outcomes.\n2. In the complement, no face appears three or more times. The only possible count patterns are 1+1+1+1+1, 2+1+1+1, and 2+2+1.\n3. These patterns have, respectively, 6×5×4×3×2 = 720, 6×C(5,3)×(5!÷2!) = 3600, and C(6,2)×4×(5!÷(2!×2!)) = 1800 outcomes. Thus the complement has 6120 outcomes.\n4. The desired probability is (7776−6120)/7776 = 1656/7776 = 23/108. The three listed patterns exhaust all ways for five dice to have no face appear three times."
      },
      "zh-Hans": {
        "prompt": "掷五颗公平的六面骰子各一次。求至少有一种点数出现三次或更多次的概率。",
        "hint": "按各点数出现的次数分类，计算所求事件的补集。",
        "working": "1. 所有等可能结果共有 6^5 = 7776 个。\n2. 补集是没有任何点数出现三次或更多次的情况。可能的出现次数类型只有 1+1+1+1+1、2+1+1+1 和 2+2+1。\n3. 这三种类型的结果数依次为 6×5×4×3×2 = 720、6×C(5,3)×(5!÷2!) = 3600、C(6,2)×4×(5!÷(2!×2!)) = 1800。因此补集有 6120 个结果。\n4. 所求概率为 (7776−6120)/7776 = 1656/7776 = 23/108。以上三种类型穷尽了五颗骰子中没有任何点数出现三次的所有情况。"
      }
    }
  },
  {
    "number": 12,
    "answer": "72",
    "tags": [
      "sum-of-factors",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n의 소인수분해가 n = 2^a × 3^b (a와 b는 양의 정수)이고, n의 모든 양의 약수의 합이 195이다. n을 구하여라.",
        "hint": "약수의 지수를 각각 선택하여 약수의 합을 곱으로 나타내 보자.",
        "working": "1. 약수는 2^i×3^j (0≤i≤a, 0≤j≤b)이므로 약수의 합은 (1+2+…+2^a)(1+3+…+3^b) = (2^(a+1)−1)(3^(b+1)−1)÷2 = 195이다.\n2. X=2^(a+1)−1, Y=(3^(b+1)−1)/2로 놓는다. XY=195이고 Y>0이므로 X≤195이다. a≥1일 때 X=2^(a+1)−1에서 195 이하의 값은 3, 7, 15, 31, 63, 127뿐이다. 다음 값은 255이고 이후에는 더 커지므로, 이 중 195를 나누는 3과 15만 남는다.\n3. X=3이면 Y=65인데, b가 양의 정수일 때 Y의 가능한 값은 4, 13, 40, 121, …이므로 불가능하다. X=15이면 a=3, Y=13이고, 식에서 b=2이다.\n4. 따라서 n=2^3×3^2=72이다. 확인하면 약수의 합은 (1+2+4+8)(1+3+9)=15×13=195이다. 두 가능한 X를 모두 확인했으므로 다른 n은 없다."
      },
      "en": {
        "prompt": "A positive integer n has prime factorization n = 2^a × 3^b, where a and b are positive integers. The sum of all positive divisors of n is 195. Find n.",
        "hint": "Choose the exponents of 2 and 3 independently to express the divisor sum as a product.",
        "working": "1. Each divisor is 2^i×3^j, where 0≤i≤a and 0≤j≤b. Thus the divisor sum is (1+2+…+2^a)(1+3+…+3^b) = (2^(a+1)−1)(3^(b+1)−1)÷2 = 195.\n2. Set X=2^(a+1)−1 and Y=(3^(b+1)−1)/2. Since XY=195 and Y is positive, X≤195. For a≥1, the values of X=2^(a+1)−1 at most 195 are 3, 7, 15, 31, 63 and 127. The next value is 255 and the sequence increases. Only 3 and 15 in this list divide 195.\n3. If X=3, then Y=65, but for positive integer b the possible Y values are 4, 13, 40, 121, …, so this is impossible. If X=15, then a=3 and Y=13, which gives b=2.\n4. Hence n=2^3×3^2=72. Indeed, its divisor sum is (1+2+4+8)(1+3+9)=15×13=195. Both possible values of X have been checked, so no other n works."
      },
      "zh-Hans": {
        "prompt": "正整数 n 的质因数分解为 n = 2^a × 3^b，其中 a、b 均为正整数。n 的所有正因数之和为 195。求 n。",
        "hint": "分别选择 2 和 3 的指数，把因数和写成两个和的乘积。",
        "working": "1. 每个因数都可写成 2^i×3^j，其中 0≤i≤a、0≤j≤b。因此因数和为 (1+2+…+2^a)(1+3+…+3^b) = (2^(a+1)−1)(3^(b+1)−1)÷2 = 195。\n2. 设 X=2^(a+1)−1，Y=(3^(b+1)−1)/2。由于 XY=195 且 Y>0，X≤195。当 a≥1 时，X=2^(a+1)−1 中不超过 195 的值只有 3、7、15、31、63、127。下一个值是 255，之后继续增大。因此只有列表中的 3 和 15 能整除 195。\n3. 若 X=3，则 Y=65。但 b 为正整数时，Y 的可能值依次为 4、13、40、121、……，所以不可能。若 X=15，则 a=3、Y=13，由此得 b=2。\n4. 因而 n=2^3×3^2=72。检验其因数和为 (1+2+4+8)(1+3+9)=15×13=195。两种可能的 X 均已检查，因此没有其他解。"
      }
    }
  },
  {
    "number": 13,
    "answer": "1/2",
    "tags": [
      "trigonometric-identity",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형의 내각 A, B, C가 A+B+C=180°, sin A=sin B, sin²A+sin²B+sin²C=9/4를 만족한다. cos C의 값을 구하여라.",
        "hint": "사인 차의 곱셈 공식과 A+B<180°를 함께 이용하자.",
        "working": "1. sin A−sin B = 2cos((A+B)/2)sin((A−B)/2)이다. (A+B)/2는 0°와 90° 사이이므로 코사인 항은 0이 아니다. 따라서 sin A=sin B이면 A=B이다. 다른 가능성은 없으며, 두 각의 차에서 나온 사인 항이 0이어야 한다.\n2. A=B이고 A+B+C=180°이므로 A=(180°−C)/2이다. 따라서 sin A=cos(C/2)이다.\n3. x=cos C라 놓으면 조건은 2cos²(C/2)+sin²C=9/4, 즉 (1+x)+(1−x²)=9/4이다. 정리하면 x²−x+1/4=0이다.\n4. (x−1/2)²=0이므로 cos C=1/2이다. C=60°, A=B=60°인 삼각형은 주어진 조건을 만족하므로 이 값은 실제로 가능하다."
      },
      "en": {
        "prompt": "The angles A, B, and C of a triangle satisfy A+B+C=180°, sin A=sin B, and sin²A+sin²B+sin²C=9/4. Find cos C.",
        "hint": "Use the sine-difference identity together with A+B<180°.",
        "working": "1. The identity sin A−sin B = 2cos((A+B)/2)sin((A−B)/2) applies. Since (A+B)/2 is between 0° and 90°, its cosine is nonzero. Thus sin A=sin B forces A=B; the only other factor that could vanish is the sine of the angle difference.\n2. From A=B and A+B+C=180°, we get A=(180°−C)/2, so sin A=cos(C/2).\n3. Let x=cos C. The given equation becomes 2cos²(C/2)+sin²C=9/4, or (1+x)+(1−x²)=9/4. Hence x²−x+1/4=0.\n4. Since (x−1/2)²=0, cos C=1/2. The angles A=B=C=60° satisfy the conditions, so this value is attainable."
      },
      "zh-Hans": {
        "prompt": "三角形内角 A、B、C 满足 A+B+C=180°、sin A=sin B，且 sin²A+sin²B+sin²C=9/4。求 cos C。",
        "hint": "结合正弦差公式和 A+B<180° 来判断角的关系。",
        "working": "1. 正弦差公式给出 sin A−sin B = 2cos((A+B)/2)sin((A−B)/2)。(A+B)/2 在 0° 与 90° 之间，所以其余弦不为 0。因此 sin A=sin B 必须有 A=B；另一种可能因角差对应的正弦因子为 0 而已涵盖。\n2. 由 A=B 且 A+B+C=180°，得 A=(180°−C)/2，因此 sin A=cos(C/2)。\n3. 令 x=cos C。题设变为 2cos²(C/2)+sin²C=9/4，即 (1+x)+(1−x²)=9/4，因此 x²−x+1/4=0。\n4. 因为 (x−1/2)²=0，所以 cos C=1/2。A=B=C=60° 满足题设，故此值确实可取。"
      }
    }
  },
  {
    "number": 14,
    "answer": "3",
    "tags": [
      "polynomial",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "정수 계수를 갖는 이차다항식 P(x)=x²+ax+b가 모든 정수 x에서 P(x)≥0을 만족한다. 또한 P(0)+P(1)=10이다. 가능한 b의 최솟값을 구하여라.",
        "hint": "먼저 a가 홀수임을 보이고, 정수에서 이차식이 최소가 되는 두 지점을 살펴보자.",
        "working": "1. P(0)+P(1)=b+(1+a+b)=10이므로 a=9−2b이고, a는 홀수이다.\n2. 포물선의 꼭짓점은 x=−a/2에 있다. a가 홀수이므로 이 꼭짓점은 두 정수 사이의 정확한 중간에 있고, 가장 가까운 두 정수가 정수 범위에서 최솟값을 만든다. 두 정수에서의 최솟값은 b−(a²−1)/4이다.\n3. 모든 정수 x에서 P(x)≥0이려면 b≥(a²−1)/4이어야 한다. a=9−2b를 대입하면 (b−5)²≤5이므로 정수 b는 3, 4, 5, 6, 7뿐이다.\n4. 가장 작은 후보 b=3일 때 a=3이고 P(x)=x²+3x+3이다. 이 다항식은 정수 x=−1, −2에서 최솟값 1을 가지며, P(0)+P(1)=3+7=10이다. 따라서 가능한 최솟값은 3이다."
      },
      "en": {
        "prompt": "A quadratic polynomial P(x)=x²+ax+b has integer coefficients and satisfies P(x)≥0 for every integer x. Also, P(0)+P(1)=10. Find the smallest possible value of b.",
        "hint": "First show that a is odd, then locate the integer inputs nearest the vertex.",
        "working": "1. P(0)+P(1)=b+(1+a+b)=10, so a=9−2b and a is odd.\n2. The vertex is at x=−a/2, halfway between two integers because a is odd. Those two nearest integers give the minimum over integer inputs, equal to b−(a²−1)/4.\n3. Nonnegativity for every integer x therefore requires b≥(a²−1)/4. Substituting a=9−2b gives (b−5)²≤5, so the possible integer values of b are 3, 4, 5, 6, and 7.\n4. For the smallest candidate b=3, we have a=3 and P(x)=x²+3x+3. Its minimum over integers occurs at x=−1 and x=−2, where P(x)=1, and P(0)+P(1)=3+7=10. Thus the smallest possible b is 3."
      },
      "zh-Hans": {
        "prompt": "二次多项式 P(x)=x²+ax+b 的系数均为整数，且对每个整数 x 都有 P(x)≥0。另外，P(0)+P(1)=10。求 b 的最小可能值。",
        "hint": "先证明 a 为奇数，再考察离抛物线顶点最近的两个整数输入值。",
        "working": "1. P(0)+P(1)=b+(1+a+b)=10，因此 a=9−2b，且 a 为奇数。\n2. 抛物线顶点的横坐标为 x=−a/2。由于 a 为奇数，顶点恰好位于两个整数之间；离顶点最近的这两个整数给出整数范围内的最小值，即 b−(a²−1)/4。\n3. 要使每个整数 x 都满足 P(x)≥0，必须有 b≥(a²−1)/4。代入 a=9−2b，得到 (b−5)²≤5，所以整数 b 只能是 3、4、5、6、7。\n4. 最小候选值 b=3 对应 a=3，且 P(x)=x²+3x+3。该多项式在整数 x=−1、−2 时取得整数范围内的最小值 1，并且 P(0)+P(1)=3+7=10。因此 b 的最小可能值为 3。"
      }
    }
  },
  {
    "number": 15,
    "answer": "6",
    "tags": [
      "area-decomposition",
      "trigonometry",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "볼록 이등변사다리꼴 ABCD에서 AB∥CD, AB=12, CD=6이고 ∠DAB=∠CBA=60°이다. 두 대각선 AC와 BD는 O에서 만난다. 삼각형 AOD의 넓이를 c√3으로 나타낼 때 c를 구하여라.",
        "hint": "대칭성으로 짧은 밑변의 위치를 정하고, 평행한 두 밑변이 만드는 두 삼각형의 닮음을 이용하자.",
        "working": "1. 이등변사다리꼴의 대칭성으로 짧은 밑변 CD는 AB의 가운데에 놓인다. 따라서 양쪽의 수평 길이는 (12−6)÷2=3이고, 높이는 3tan60°=3√3이다.\n2. AB∥CD이므로 삼각형 ABO와 CDO는 닮음이며 대응하는 밑변의 비는 12:6=2:1이다. O에서 AB, CD까지의 높이도 2:1이고 합이 3√3이므로 각각 2√3, √3이다.\n3. 두 삼각형의 넓이는 [ABO]=12√3, [CDO]=3√3이다. 사다리꼴 전체 넓이는 (12+6)×3√3÷2=27√3이다. 두 대각선이 사다리꼴을 네 삼각형으로 나누므로 [AOD]+[BOC]=12√3이다.\n4. 대칭축은 삼각형 AOD와 BOC를 서로 바꾸므로 두 넓이는 같다. 따라서 [AOD]=6√3이고, c=6이다."
      },
      "en": {
        "prompt": "In convex isosceles trapezoid ABCD, AB∥CD, AB=12, CD=6, and ∠DAB=∠CBA=60°. The diagonals AC and BD meet at O. Write the area of triangle AOD as c√3. Find c.",
        "hint": "Use symmetry to position the shorter base, then use the similarity of the triangles formed by the parallel bases.",
        "working": "1. By symmetry, CD is centered over AB. Each horizontal offset is (12−6)÷2=3, so the trapezoid's height is 3tan60°=3√3.\n2. Since AB∥CD, triangles ABO and CDO are similar, with corresponding bases in the ratio 12:6=2:1. Their altitudes from O to the bases are also in this ratio and add to 3√3, so they are 2√3 and √3, respectively.\n3. The triangle areas are [ABO]=12√3 and [CDO]=3√3. The trapezoid's total area is (12+6)×3√3÷2=27√3. Its diagonals divide it into four triangles, so [AOD]+[BOC]=12√3.\n4. Reflection across the symmetry axis swaps triangles AOD and BOC, so their areas are equal. Thus [AOD]=6√3 and c=6."
      },
      "zh-Hans": {
        "prompt": "凸等腰梯形 ABCD 中，AB∥CD，AB=12，CD=6，且∠DAB=∠CBA=60°。对角线 AC 与 BD 交于 O。若三角形 AOD 的面积写成 c√3，求 c。",
        "hint": "先利用对称性确定短底边的位置，再利用两条平行底边所截出的三角形相似关系。",
        "working": "1. 由等腰梯形的对称性，CD 位于 AB 的正中间。两侧的水平距离各为 (12−6)÷2=3，因此梯形的高为 3tan60°=3√3。\n2. 因为 AB∥CD，三角形 ABO 与 CDO 相似，对应底边之比为 12:6=2:1。O 到两底边的距离之比也为 2:1，且两距离之和为 3√3，所以它们分别为 2√3 和 √3。\n3. 两个三角形的面积分别为 [ABO]=12√3、[CDO]=3√3。梯形总面积为 (12+6)×3√3÷2=27√3。两条对角线把梯形分成四个三角形，因此 [AOD]+[BOC]=12√3。\n4. 关于对称轴反射会把三角形 AOD 与 BOC 互换，所以它们面积相等。因此 [AOD]=6√3，c=6。"
      }
    }
  },
  {
    "number": 16,
    "answer": "24",
    "tags": [
      "greatest-common-divisor",
      "parity",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 x,y가 x<y, x+y=210, 최대공약수 gcd(x,y)=1을 만족한다. 이러한 순서쌍 (x,y)의 개수를 구하시오. 답은 정수로 쓰시오.",
        "hint": "합이 짝수일 때 두 수의 짝홀성을 먼저 살펴보시오.",
        "working": "1. x+y=210이 짝수이므로 x와 y는 둘 다 짝수이거나 둘 다 홀수다. 둘 다 짝수라면 최대공약수가 2 이상이므로, 두 수는 모두 홀수여야 한다.\n2. x<y이고 합이 210이므로 x<105이다. 따라서 가능한 x는 1부터 103까지의 홀수 52개다.\n3. gcd(x,y)=gcd(x,210-x)=gcd(x,210)이므로 x는 3, 5, 7 중 어느 것으로도 나누어지지 않아야 한다. 52개 중 3의 배수인 홀수는 17개, 5의 배수인 홀수는 10개, 7의 배수인 홀수는 7개다. 두 조건의 교집합은 각각 3개, 2개, 1개이고, 세 조건 모두의 교집합은 x<105라서 없다.\n4. 포함배제로 조건을 만족하는 x의 수는 52-17-10-7+3+2+1=24이다. 각 x마다 y=210-x가 하나로 정해지므로 답은 24다."
      },
      "en": {
        "prompt": "Positive integers x and y satisfy x<y, x+y=210, and gcd(x,y)=1. How many ordered pairs (x,y) satisfy these conditions? Give an integer.",
        "hint": "First use the parity of the two numbers when their sum is even.",
        "working": "1. Since x+y=210 is even, x and y are either both even or both odd. They cannot both be even because their gcd would then be at least 2, so both must be odd.\n2. From x<y and x+y=210, we get x<105. Thus x can be any of the 52 odd integers from 1 through 103.\n3. Since gcd(x,y)=gcd(x,210-x)=gcd(x,210), x must not be divisible by 3, 5, or 7. Among the 52 candidates, 17 are odd multiples of 3, 10 are odd multiples of 5, and 7 are odd multiples of 7. The pairwise overlaps have sizes 3, 2, and 1, respectively; there is no triple overlap because x<105.\n4. By inclusion-exclusion, the number of valid x values is 52-17-10-7+3+2+1=24. Each determines exactly one y=210-x, so the answer is 24."
      },
      "zh-Hans": {
        "prompt": "正整数 x 和 y 满足 x<y、x+y=210 且 gcd(x,y)=1。满足条件的有序数对 (x,y) 有多少个？请用整数作答。",
        "hint": "先利用两数的和为偶数来判断它们的奇偶性。",
        "working": "1. 因为 x+y=210 是偶数，所以 x 和 y 同为偶数或同为奇数。它们不能同为偶数，否则最大公因数至少为 2；因此两数都必须是奇数。\n2. 由 x<y 且 x+y=210 得 x<105。因此 x 可以是从 1 到 103 的 52 个奇数之一。\n3. gcd(x,y)=gcd(x,210-x)=gcd(x,210)，所以 x 不能被 3、5 或 7 整除。在这 52 个候选数中，奇数的 3 的倍数有 17 个，5 的倍数有 10 个，7 的倍数有 7 个。两两重叠的数量分别是 3、2、1；由于 x<105，没有同时满足三个条件的数。\n4. 用容斥原理，符合条件的 x 有 52-17-10-7+3+2+1=24 个。每个 x 唯一确定 y=210-x，所以答案是 24。"
      }
    }
  },
  {
    "number": 17,
    "answer": "24/31",
    "tags": [
      "random-walk",
      "recursive-probability"
    ],
    "version": {
      "ko": {
        "prompt": "정수선 위에서 0에 놓인 말이 매 이동마다 서로 독립적으로 오른쪽으로 한 칸 이동할 확률 2/3, 왼쪽으로 한 칸 이동할 확률 1/3로 움직인다. 말이 -2 또는 3에 처음 도달하면 이동을 멈춘다. 3에 먼저 도달할 확률을 구하시오. 답은 기약분수로 쓰시오.",
        "hint": "각 위치에서의 도달 확률을 두고, 이웃한 확률의 차이를 비교해 보시오.",
        "working": "1. 시작 위치가 i일 때 3에 먼저 도달할 확률을 p_i라 하자. 경계값은 p_{-2}=0, p_3=1이다. 내부 위치 i=-1,0,1,2에서 다음 이동은 오른쪽 또는 왼쪽뿐이므로 p_i=(2p_{i+1}+p_{i-1})/3이다. 5번 연속 오른쪽으로 가는 일이 어느 내부 위치에서도 양의 확률로 일어나므로 결국 경계에 도달한다.\n2. d_i=p_i-p_{i-1}로 두면 이 점화식에서 d_{i+1}=d_i/2를 얻는다. 따라서 d_{-1},d_0,d_1,d_2,d_3은 차례로 d_{-1}, d_{-1}/2, d_{-1}/4, d_{-1}/8, d_{-1}/16이다.\n3. 경계값 사이의 전체 변화량은 p_3-p_{-2}=1이므로 d_{-1}(1+1/2+1/4+1/8+1/16)=1이다. 따라서 d_{-1}=16/31이다.\n4. p_0=p_{-2}+d_{-1}+d_0=16/31+8/31=24/31이다."
      },
      "en": {
        "prompt": "A token starts at 0 on the integer line. At each move, independently, it moves one unit to the right with probability 2/3 or one unit to the left with probability 1/3. It stops as soon as it reaches -2 or 3. What is the probability that it reaches 3 first? Give your answer as a fraction in lowest terms.",
        "hint": "Let the desired probability depend on the current position, then compare differences between neighboring probabilities.",
        "working": "1. Let p_i be the probability of reaching 3 first when starting at i. The boundary values are p_{-2}=0 and p_3=1. From each interior position i=-1,0,1,2, the next move is either right or left, so p_i=(2p_{i+1}+p_{i-1})/3. A run of five rightward moves has positive probability from every interior position and guarantees reaching a boundary, so the walk is eventually absorbed.\n2. Set d_i=p_i-p_{i-1}. The recurrence gives d_{i+1}=d_i/2. Thus d_{-1},d_0,d_1,d_2,d_3 are, in order, d_{-1}, d_{-1}/2, d_{-1}/4, d_{-1}/8, and d_{-1}/16.\n3. The total change from one boundary to the other is p_3-p_{-2}=1, so d_{-1}(1+1/2+1/4+1/8+1/16)=1. Hence d_{-1}=16/31.\n4. Therefore p_0=p_{-2}+d_{-1}+d_0=16/31+8/31=24/31."
      },
      "zh-Hans": {
        "prompt": "一个棋子从整数数轴上的 0 出发。每次移动时，棋子彼此独立地以 2/3 的概率向右移动一格，以 1/3 的概率向左移动一格。棋子首次到达 -2 或 3 时停止。它先到达 3 的概率是多少？请用最简分数作答。",
        "hint": "设到达 3 的概率取决于当前位置，再比较相邻位置的概率差。",
        "working": "1. 设棋子从位置 i 出发时先到达 3 的概率为 p_i。边界值为 p_{-2}=0、p_3=1。对内部位置 i=-1,0,1,2，下一步只有向右或向左两种情况，所以 p_i=(2p_{i+1}+p_{i-1})/3。从任何内部位置连续向右移动五次都有正概率，并能保证到达边界，因此过程最终会停止。\n2. 令 d_i=p_i-p_{i-1}。由递推式可得 d_{i+1}=d_i/2。因此 d_{-1},d_0,d_1,d_2,d_3 依次为 d_{-1}、d_{-1}/2、d_{-1}/4、d_{-1}/8、d_{-1}/16。\n3. 两个边界之间的总变化量是 p_3-p_{-2}=1，所以 d_{-1}(1+1/2+1/4+1/8+1/16)=1。因此 d_{-1}=16/31。\n4. 所以 p_0=p_{-2}+d_{-1}+d_0=16/31+8/31=24/31。"
      }
    }
  },
  {
    "number": 18,
    "answer": "89",
    "tags": [
      "recursion",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "c_0=1로 시작하고, 각 정수 n≥0에 대해 c_{n+1}=1/(1+c_n)으로 정한다. c_9를 기약분수로 나타냈을 때 분모를 구하시오. 답은 정수로 쓰시오.",
        "hint": "c_n을 기약분수 p_n/q_n으로 두고 분자와 분모를 함께 추적하시오.",
        "working": "1. c_n=p_n/q_n이라 하자. 그러면 c_{n+1}=q_n/(p_n+q_n)이므로 p_{n+1}=q_n, q_{n+1}=p_n+q_n으로 둘 수 있다.\n2. gcd(q_n,p_n+q_n)=gcd(p_n,q_n)=1이므로 이 분수는 매 단계 기약분수다. 따라서 q_n은 c_n의 기약분수 분모다.\n3. p_{n+1}=q_n을 이용하면 q_{n+2}=q_{n+1}+q_n이다. 처음에는 (p_0,q_0)=(1,1)이고 q_1=2이므로, q_0부터 q_9까지는 1, 2, 3, 5, 8, 13, 21, 34, 55, 89이다.\n4. 따라서 c_9의 기약분수 분모는 89이다."
      },
      "en": {
        "prompt": "Start with c_0=1 and define c_{n+1}=1/(1+c_n) for every integer n≥0. What is the denominator of c_9 when written in lowest terms? Give an integer.",
        "hint": "Write c_n as a reduced fraction p_n/q_n and track its numerator and denominator together.",
        "working": "1. Write c_n=p_n/q_n. Then c_{n+1}=q_n/(p_n+q_n), so we can set p_{n+1}=q_n and q_{n+1}=p_n+q_n.\n2. Since gcd(q_n,p_n+q_n)=gcd(p_n,q_n)=1, this fraction is reduced at every step. Thus q_n is the denominator of c_n in lowest terms.\n3. Using p_{n+1}=q_n gives q_{n+2}=q_{n+1}+q_n. Initially (p_0,q_0)=(1,1), and q_1=2. Hence q_0 through q_9 are 1, 2, 3, 5, 8, 13, 21, 34, 55, 89.\n4. Therefore the denominator of c_9 in lowest terms is 89."
      },
      "zh-Hans": {
        "prompt": "令 c_0=1，并对每个整数 n≥0 定义 c_{n+1}=1/(1+c_n)。把 c_9 写成最简分数时，它的分母是多少？请用整数作答。",
        "hint": "把 c_n 写成最简分数 p_n/q_n，同时追踪分子和分母。",
        "working": "1. 设 c_n=p_n/q_n。则 c_{n+1}=q_n/(p_n+q_n)，所以可令 p_{n+1}=q_n、q_{n+1}=p_n+q_n。\n2. 因为 gcd(q_n,p_n+q_n)=gcd(p_n,q_n)=1，每一步得到的分数都是最简分数。因此 q_n 就是 c_n 的最简分数分母。\n3. 利用 p_{n+1}=q_n，可得 q_{n+2}=q_{n+1}+q_n。初始值为 (p_0,q_0)=(1,1)，且 q_1=2。因此 q_0 到 q_9 依次为 1、2、3、5、8、13、21、34、55、89。\n4. 所以 c_9 的最简分数分母是 89。"
      }
    }
  },
  {
    "number": 19,
    "answer": "13",
    "tags": [
      "regular-polygon",
      "counting-intersections"
    ],
    "version": {
      "ko": {
        "prompt": "정육각형의 모든 대각선을 그었다. 대각선 두 개가 정육각형 내부에서 만나는 서로 다른 교점은 모두 몇 개인가? 답은 정수로 쓰시오.",
        "hint": "먼저 교차하는 대각선 쌍의 수를 세고, 중심에서 겹치는 교점을 따로 살펴보시오.",
        "working": "1. 꼭짓점 6개 중 4개를 고르면, 그 네 꼭짓점으로 이루는 교차 대각선 쌍이 하나씩 정해진다. 따라서 교차하는 대각선 쌍은 C(6,4)=15쌍이다.\n2. 서로 마주 보는 꼭짓점을 잇는 세 대각선은 지름이며, 세 쌍 모두 중심에서 만난다. 이 세 쌍은 하나의 교점으로 세어야 한다.\n3. 나머지 대각선 여섯 개는 서로 교대로 놓인 두 정삼각형의 변이다. 짧은 대각선 세 개가 내부에서 한 점에 모인다면 그중 두 개는 같은 정삼각형의 변이고, 이 두 변은 꼭짓점에서 만나므로 내부 교점일 수 없다. 지름 하나는 짧은 대각선 두 개와 중심의 서로 반대쪽에서 각각 만나므로 그 두 교점도 서로 다르다. 짧은 대각선은 중심을 지나지 않는다. 따라서 중심 외에는 겹치는 교점이 없다.\n4. 그러므로 서로 다른 교점의 수는 15-3+1=13이다."
      },
      "en": {
        "prompt": "All diagonals of a regular hexagon are drawn. How many distinct points inside the hexagon are intersections of two diagonals? Give an integer.",
        "hint": "First count crossing pairs of diagonals, then account for the intersection shared at the center.",
        "working": "1. Choosing 4 of the 6 vertices determines exactly one crossing pair of diagonals. Thus there are C(6,4)=15 crossing pairs.\n2. The three diagonals joining opposite vertices are diameters, and their three pairs all meet at the center. These three pairs represent just one intersection point.\n3. The other six diagonals are the sides of two equilateral triangles on alternating vertices. If three short diagonals met at an interior point, two would belong to the same triangle and meet at a vertex, not in the interior. Each diameter meets exactly two short diagonals, at distinct points on opposite sides of the center; no short diagonal passes through the center. Thus there are no other repeated intersection points.\n4. The number of distinct intersection points is therefore 15-3+1=13."
      },
      "zh-Hans": {
        "prompt": "画出一个正六边形的所有对角线。六边形内部有多少个不同的点是两条对角线的交点？请用整数作答。",
        "hint": "先数相交的对角线对，再处理中心处重合的交点。",
        "working": "1. 从 6 个顶点中选 4 个，恰好确定一对相交的对角线。因此相交的对角线对共有 C(6,4)=15 对。\n2. 连接相对顶点的三条对角线都是直径，它们的三对交点都在中心。这三对只对应一个交点。\n3. 其余六条对角线是由交错顶点组成的两个等边三角形的边。若三条短对角线在内部共点，其中必有两条属于同一个三角形；这两条边相交于顶点而不在内部。每条直径恰好与两条短对角线相交，交点分别在中心两侧，彼此不同；短对角线也不经过中心。因此没有其他重合的交点。\n4. 所以不同交点的数量是 15-3+1=13。"
      }
    }
  },
  {
    "number": 20,
    "answer": "3",
    "tags": [
      "burnsides-lemma",
      "cube-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "정육면체의 여덟 꼭짓점을 각각 빨강 또는 파랑으로 칠하되, 빨간 꼭짓점은 정확히 세 개로 한다. 정육면체를 회전해 서로 옮길 수 있는 칠하기는 같은 것으로 보고, 반사는 허용하지 않는다. 서로 다른 칠하기는 몇 가지인가? 답은 정수로 쓰시오.",
        "hint": "정육면체의 회전 종류별로 고정되는 빨간 꼭짓점 집합의 수를 세어 번사이드 보조정리를 적용하시오.",
        "working": "1. 정육면체에는 회전이 24개 있다. 항등 회전 1개, 면 중심 축에 대한 90도 회전 6개와 180도 회전 3개, 마주 보는 꼭짓점 축에 대한 120도 회전 8개, 마주 보는 모서리의 중점 축에 대한 180도 회전 6개로 나뉜다.\n2. 항등 회전은 빨간 꼭짓점 세 개를 임의로 고정하므로 고정 칠하기가 C(8,3)=56개다.\n3. 90도 면 축 회전은 꼭짓점들을 길이 4인 두 순환으로, 두 종류의 180도 회전은 길이 2인 네 순환으로 나눈다. 고정되는 색칠은 순환 전체를 한 색으로 칠해야 하므로, 이 세 종류에서는 빨간 꼭짓점이 정확히 세 개인 색칠이 없다.\n4. 꼭짓점 축에 대한 120도 회전은 꼭짓점 두 개를 고정하고 나머지를 길이 3인 두 순환으로 나눈다. 고정되는 세 꼭짓점 집합은 길이 3인 순환 하나 전체를 택하는 경우뿐이므로 회전 하나당 2개다.\n5. 번사이드 보조정리에 따라 서로 다른 칠하기의 수는 (56+8·2)/24=3이다."
      },
      "en": {
        "prompt": "Color each of the 8 vertices of a cube red or blue, with exactly 3 red vertices. Two colorings are considered the same if a rotation of the cube carries one to the other; reflections are not allowed. How many distinct colorings are there? Give an integer.",
        "hint": "For each type of cube rotation, count the colorings it fixes, then apply Burnside's lemma.",
        "working": "1. A cube has 24 rotations: 1 identity, 6 quarter-turns and 3 half-turns about face-center axes, 8 third-turns about opposite-vertex axes, and 6 half-turns about opposite-edge-midpoint axes.\n2. The identity fixes all C(8,3)=56 choices of the 3 red vertices.\n3. A quarter-turn about a face axis splits the vertices into two cycles of length 4. Each of the two types of half-turn splits them into four cycles of length 2. A fixed coloring must color each cycle uniformly, so none of these rotations fixes a coloring with exactly 3 red vertices.\n4. A third-turn about an opposite-vertex axis fixes two vertices and splits the other six into two cycles of length 3. An invariant set of 3 red vertices must be exactly one of those cycles, giving 2 fixed colorings per rotation.\n5. By Burnside's lemma, the number of distinct colorings is (56+8·2)/24=3."
      },
      "zh-Hans": {
        "prompt": "把正方体的 8 个顶点各涂成红色或蓝色，其中恰有 3 个红色顶点。若一种涂法能通过正方体的旋转变成另一种，就视为相同；不允许反射。不同的涂法有多少种？请用整数作答。",
        "hint": "按正方体旋转的类型计算各自固定的涂法数，再应用伯恩赛德引理。",
        "working": "1. 正方体共有 24 种旋转：恒等旋转 1 种；绕面中心轴旋转 90 度有 6 种、旋转 180 度有 3 种；绕相对顶点轴旋转 120 度有 8 种；绕相对棱中点轴旋转 180 度有 6 种。\n2. 恒等旋转固定全部 C(8,3)=56 种红色顶点的选法。\n3. 绕面轴旋转 90 度会把顶点分成两个长度为 4 的循环。两类 180 度旋转都会把顶点分成四个长度为 2 的循环。被旋转固定的涂法必须让每个循环同色，因此这几类旋转都不可能固定恰有 3 个红点的涂法。\n4. 绕相对顶点轴旋转 120 度会固定两个顶点，并把其余六个顶点分成两个长度为 3 的循环。固定的红色顶点集合必须恰好是其中一个完整循环，所以每种这样的旋转固定 2 种涂法。\n5. 根据伯恩赛德引理，不同涂法的数量为 (56+8·2)/24=3。"
      }
    }
  },
  {
    "number": 21,
    "answer": "576/125",
    "tags": [
      "complex-number",
      "trigonometric-identity"
    ],
    "version": {
      "ko": {
        "prompt": "복소수 z가 |z|=1 및 Re(z)=3/5를 만족한다. |1+z+z²+z³|²의 값을 구하여라.",
        "hint": "네 항의 합을 먼저 곱으로 묶어라.",
        "working": "1. z=cos θ+i sin θ로 놓으면 cos θ=3/5이다. sin²θ+cos²θ=1이므로 sin θ=4/5 또는 −4/5이다.\n2. 1+z+z²+z³=(1+z)(1+z²)이므로 |1+z+z²+z³|²=|1+z|²|1+z²|²이다.\n3. |z|=1이므로 |1+z|²=2+z+z̄=2+2cos θ=16/5이다. 또한 |1+z²|²=2+z²+z̄²=2+2cos 2θ이다.\n4. cos 2θ=2cos²θ−1=−7/25이므로 |1+z²|²=36/25이다. 두 부호의 경우 모두 같은 값을 주므로 구하는 값은 (16/5)(36/25)=576/125이다."
      },
      "en": {
        "prompt": "Let z be a complex number with |z|=1 and real part Re(z)=3/5. Find |1+z+z²+z³|².",
        "hint": "Factor the four-term sum before expanding its modulus.",
        "working": "1. Write z=cos θ+i sin θ, so cos θ=3/5. From sin²θ+cos²θ=1, sin θ is either 4/5 or −4/5.\n2. Factor 1+z+z²+z³=(1+z)(1+z²). Thus |1+z+z²+z³|²=|1+z|²|1+z²|².\n3. Since |z|=1, |1+z|²=2+z+z̄=2+2cos θ=16/5. Also, |1+z²|²=2+z²+z̄²=2+2cos 2θ.\n4. The double-angle identity gives cos 2θ=2cos²θ−1=−7/25, so |1+z²|²=36/25. Both possible signs of sin θ give the same result, and the required value is (16/5)(36/25)=576/125."
      },
      "zh-Hans": {
        "prompt": "设复数 z 满足 |z|=1 且 Re(z)=3/5。求 |1+z+z²+z³|²。",
        "hint": "先把这四项的和因式分解，再计算模的平方。",
        "working": "1. 设 z=cos θ+i sin θ，则 cos θ=3/5。由 sin²θ+cos²θ=1，sin θ 可能是 4/5 或 −4/5。\n2. 因为 1+z+z²+z³=(1+z)(1+z²)，所以 |1+z+z²+z³|²=|1+z|²|1+z²|²。\n3. 由于 |z|=1，|1+z|²=2+z+z̄=2+2cos θ=16/5；同理，|1+z²|²=2+z²+z̄²=2+2cos 2θ。\n4. 由二倍角恒等式，cos 2θ=2cos²θ−1=−7/25，因此 |1+z²|²=36/25。sin θ 的两种可能都给出相同结果，所求为 (16/5)(36/25)=576/125。"
      }
    }
  },
  {
    "number": 22,
    "answer": "24/5",
    "tags": [
      "coordinate-geometry",
      "tangent-line",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 C=(1, −2)이고 반지름이 3인 원이 있다. 점 P=(4, 2)에서 이 원에 그은 두 접선의 접점을 A, B라 하자. 선분 AB의 길이를 구하여라.",
        "hint": "접점 T에서 반지름 CT는 접선 PT와 수직이다.",
        "working": "1. 접점 T=(x,y)에 대해 T−C를 u라 두면 u·(P−T)=0이고 |u|²=9이다. 따라서 u·(P−C)=9이고, 접점들은 3(x−1)+4(y+2)=9, 즉 3x+4y=4를 만족한다.\n2. 이 직선 위의 점 (4,−2)에서 시작해 방향벡터 (−4,3)로 나타내면 T=(4−4t,−2+3t)이다. 원의 방정식에 대입하면 (3−4t)²+(3t)²=9이므로 t=0 또는 t=24/25이다.\n3. 따라서 접점은 (4,−2)와 (4/25,22/25)이다. 이 두 점은 모두 원 위에 있고 반지름과 P를 잇는 선분이 수직이므로 두 접점이 모두 포함된다.\n4. 좌표 거리 공식에 따라 AB=√((96/25)²+(−72/25)²)=120/25=24/5이다."
      },
      "en": {
        "prompt": "A circle has center C=(1, −2) and radius 3. From P=(4, 2), two tangent lines are drawn to the circle, touching it at A and B. Find the length of AB.",
        "hint": "At a point of tangency T, the radius CT is perpendicular to the tangent PT.",
        "working": "1. For a contact point T=(x,y), let u=T−C. Then u·(P−T)=0 and |u|²=9, so u·(P−C)=9. Hence both contact points lie on 3(x−1)+4(y+2)=9, or 3x+4y=4.\n2. Parametrize this line from (4,−2), in direction (−4,3), as T=(4−4t,−2+3t). Substituting into the circle equation gives (3−4t)²+(3t)²=9, so t=0 or t=24/25.\n3. The two points are therefore (4,−2) and (4/25,22/25). Both lie on the circle and satisfy the perpendicularity condition, so they are exactly the two contact points.\n4. By the coordinate distance formula, AB=√((96/25)²+(−72/25)²)=120/25=24/5."
      },
      "zh-Hans": {
        "prompt": "一个圆的圆心为 C=(1, −2)，半径为 3。从点 P=(4, 2) 向圆作两条切线，切点分别为 A、B。求线段 AB 的长度。",
        "hint": "在切点 T 处，半径 CT 垂直于切线 PT。",
        "working": "1. 设切点 T=(x,y)，并令 u=T−C。由 u·(P−T)=0 及 |u|²=9，得 u·(P−C)=9。因此两个切点都在直线 3(x−1)+4(y+2)=9，即 3x+4y=4 上。\n2. 从直线上的点 (4,−2) 出发，沿方向向量 (−4,3) 参数化，得 T=(4−4t,−2+3t)。代入圆的方程，得到 (3−4t)²+(3t)²=9，所以 t=0 或 t=24/25。\n3. 两个交点为 (4,−2) 和 (4/25,22/25)。它们都在圆上，且半径与相应的 PT 垂直，因此恰好是两个切点。\n4. 根据坐标距离公式，AB=√((96/25)²+(−72/25)²)=120/25=24/5。"
      }
    }
  },
  {
    "number": 23,
    "answer": "2/3",
    "tags": [
      "expected-value",
      "sampling-without-replacement"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 10까지 번호가 적힌 카드 10장 중 서로 다른 카드 3장을 무작위로 뽑는다. 한 번 뽑은 카드는 되돌려놓지 않는다. 점수는 뽑힌 세 카드 중 번호의 합이 4의 배수인 두 카드 쌍의 개수이다. 점수의 기댓값을 구하여라.",
        "hint": "각 조건을 만족하는 카드 쌍이 뽑힐 확률을 따로 계산하라.",
        "working": "1. 4로 나눈 나머지가 0, 1, 2, 3인 카드의 개수는 각각 2, 3, 3, 2이다. 합이 4의 배수인 쌍은 나머지 유형이 0+0, 1+3, 2+2인 경우뿐이므로 그런 쌍은 1+6+3=10개이다.\n2. 특정한 한 쌍이 뽑힌 세 장 안에 들어갈 확률은 세 번째 카드가 나머지 8장 중 하나일 확률이므로 8/120=1/15이다. 여기서 전체 세 장 선택은 120가지이다.\n3. 각 유리한 쌍이 포함되는지를 나타내는 지시변수들의 합이 점수이다. 기댓값의 선형성에 따라 점수의 기댓값은 10×1/15=2/3이다."
      },
      "en": {
        "prompt": "Three distinct cards are drawn uniformly at random, without replacement, from cards numbered 1 through 10. The score is the number of unordered pairs among the three drawn cards whose labels sum to a multiple of 4. Find the expected score.",
        "hint": "Find the probability that each qualifying pair is included in the draw.",
        "working": "1. The counts of labels with residues 0, 1, 2, and 3 modulo 4 are 2, 3, 3, and 2. A pair sums to a multiple of 4 only for residue types 0+0, 1+3, or 2+2, giving 1+6+3=10 qualifying pairs.\n2. A fixed pair is included in the three-card draw with probability 8/120=1/15: the third card can be any of the other 8, and there are 120 possible three-card sets.\n3. The score is the sum of the indicator variables for the 10 qualifying pairs. By linearity of expectation, its expected value is 10×1/15=2/3."
      },
      "zh-Hans": {
        "prompt": "从编号为 1 至 10 的十张卡片中，不放回地等可能抽取三张。得分为这三张卡片中，标签之和是 4 的倍数的无序卡片对数。求得分的期望。",
        "hint": "分别求每一对符合条件的卡片被抽中的概率。",
        "working": "1. 标签除以 4 的余数为 0、1、2、3 的卡片数分别是 2、3、3、2。两张卡片的标签和是 4 的倍数，只可能对应余数类型 0+0、1+3 或 2+2，所以符合条件的卡片对共有 1+6+3=10 对。\n2. 任意固定的一对卡片同时出现在抽取的三张中，概率为 8/120=1/15：第三张可从其余 8 张中选，而三张卡片的组合共有 120 种。\n3. 得分是这 10 个符合条件的卡片对所对应的指示变量之和。由期望的线性性质，得分的期望为 10×1/15=2/3。"
      }
    }
  },
  {
    "number": 24,
    "answer": "54",
    "tags": [
      "power-of-a-point",
      "angle-bisector",
      "similarity"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB=8, AC=12, BC=15이다. AD는 ∠A의 내부각 이등분선이고 D는 BC 위에 있다. 삼각형 ABC의 외접원을 ω라 하자. 직선 AD와 ω의 A가 아닌 다른 교점을 E라 할 때, AD와 DE의 길이의 곱을 구하여라.",
        "hint": "각 이등분선 정리와 두 할선의 교점에서 생기는 닮은 삼각형을 이용하라.",
        "working": "1. ∠BAD=∠DAC이므로 넓이비 [ABD]/[ACD]는 (AB·sin∠BAD)/(AC·sin∠DAC)=2/3이다. 두 삼각형은 BC에 대한 높이가 같으므로 BD/DC=2/3이다. BD+DC=15에서 BD=6, DC=9를 얻는다.\n2. A, B, C, E는 한 원 위에 있고 두 직선 AE, BC가 D에서 만난다. ∠DAB=∠DCE이고 ∠DBA=∠DEC이므로 삼각형 DAB와 DCE는 닮음이다.\n3. 닮음에서 DA/DC=DB/DE이므로 DA·DE=DB·DC=6·9=54이다."
      },
      "en": {
        "prompt": "In triangle ABC, AB=8, AC=12, and BC=15. AD is the internal angle bisector of ∠A, with D on BC. Let ω be the circumcircle of ABC, and let E be the intersection of line AD with ω other than A. Find the product of the lengths AD and DE.",
        "hint": "Use the angle-bisector theorem and the similar triangles formed by the intersecting secants.",
        "working": "1. Since ∠BAD=∠DAC, the area ratio [ABD]/[ACD] is (AB·sin∠BAD)/(AC·sin∠DAC)=2/3. These triangles have the same altitude to BC, so BD/DC=2/3. Together with BD+DC=15, this gives BD=6 and DC=9.\n2. The points A, B, C, and E lie on one circle, and lines AE and BC meet at D. We have ∠DAB=∠DCE and ∠DBA=∠DEC, so triangles DAB and DCE are similar.\n3. Corresponding sides give DA/DC=DB/DE, hence AD·DE=DB·DC=6·9=54."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，AB=8、AC=12、BC=15。AD 是 ∠A 的内角平分线，D 在 BC 上。设三角形 ABC 的外接圆为 ω，直线 AD 与 ω 除 A 以外的另一个交点为 E。求线段 AD 与 DE 的长度之积。",
        "hint": "使用角平分线定理，并利用两条相交割线形成的相似三角形。",
        "working": "1. 因为 ∠BAD=∠DAC，面积比 [ABD]/[ACD]=(AB·sin∠BAD)/(AC·sin∠DAC)=2/3。两个三角形对 BC 的高相同，所以 BD/DC=2/3。再由 BD+DC=15，得 BD=6、DC=9。\n2. A、B、C、E 四点共圆，直线 AE 与 BC 交于 D。由于 ∠DAB=∠DCE 且 ∠DBA=∠DEC，三角形 DAB 与 DCE 相似。\n3. 由对应边成比例，DA/DC=DB/DE，因此 AD·DE=DB·DC=6·9=54。"
      }
    }
  },
  {
    "number": 25,
    "answer": "189",
    "tags": [
      "modular-arithmetic",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "3⁴이 2ⁿ+1을 나누고 7²이 3ⁿ+1을 나누도록 하는 가장 작은 양의 정수 n을 구하여라.",
        "hint": "각 거듭제곱이 해당 법에서 갖는 정확한 주기를 먼저 구하여라.",
        "working": "1. 법 81에서 2⁹≡26, 2¹⁸≡28, 2²⁷≡−1이므로 2⁵⁴≡1이다. 2의 법 81에서의 위수는 54를 나누지만 27은 나누지 않는다. 2¹⁸≢1이므로 가능한 진위수 2, 6, 18은 제외되어 위수는 54이다. 따라서 2ⁿ≡−1 (mod 81)은 n≡27 (mod 54)와 동치이다.\n2. 법 49에서 3⁶≡43, 3⁷≡31, 3¹⁴≡30, 3²¹≡48≡−1이다. 3의 법 7에서의 위수는 6이므로 법 49에서의 위수는 6의 배수이고, 3⁶≢1 및 3²¹≡−1로부터 위수는 42이다. 따라서 3ⁿ≡−1 (mod 49)은 n≡21 (mod 42)와 동치이다.\n3. n=27+54k로 놓으면 두 번째 합동식은 12k≡36 (mod 42), 즉 2k≡6 (mod 7)을 준다. 따라서 k≡3 (mod 7)이고 n≡189 (mod 378)이다.\n4. 두 조건의 모든 해는 이 합동식으로 주어지므로 가장 작은 양의 해는 189이다."
      },
      "en": {
        "prompt": "Find the least positive integer n such that 3⁴ divides 2ⁿ+1 and 7² divides 3ⁿ+1.",
        "hint": "First determine the exact periods of the powers modulo their respective moduli.",
        "working": "1. Modulo 81, 2⁹≡26, 2¹⁸≡28, and 2²⁷≡−1, so 2⁵⁴≡1. The order of 2 modulo 81 divides 54 but not 27. Since 2¹⁸≢1, the possible smaller orders 2, 6, and 18 are excluded; the order is 54. Thus 2ⁿ≡−1 (mod 81) exactly when n≡27 (mod 54).\n2. Modulo 49, 3⁶≡43, 3⁷≡31, 3¹⁴≡30, and 3²¹≡48≡−1. The order of 3 modulo 7 is 6, so its order modulo 49 is a multiple of 6. Since 3⁶≢1 and 3²¹≡−1, its order modulo 49 is 42. Thus 3ⁿ≡−1 (mod 49) exactly when n≡21 (mod 42).\n3. Set n=27+54k. The second congruence becomes 12k≡36 (mod 42), or 2k≡6 (mod 7). Hence k≡3 (mod 7), giving n≡189 (mod 378).\n4. These congruences describe all possible n, so the least positive one is 189."
      },
      "zh-Hans": {
        "prompt": "求满足 3⁴ 整除 2ⁿ+1 且 7² 整除 3ⁿ+1 的最小正整数 n。",
        "hint": "先求两个幂在各自模数下的准确周期。",
        "working": "1. 模 81 下，2⁹≡26、2¹⁸≡28、2²⁷≡−1，因此 2⁵⁴≡1。2 在模 81 下的阶整除 54，但不整除 27。又因为 2¹⁸≢1，较小的可能阶 2、6、18 都被排除，所以其阶为 54。因此 2ⁿ≡−1 (mod 81) 当且仅当 n≡27 (mod 54)。\n2. 模 49 下，3⁶≡43、3⁷≡31、3¹⁴≡30、3²¹≡48≡−1。3 在模 7 下的阶为 6，所以它在模 49 下的阶是 6 的倍数。结合 3⁶≢1 和 3²¹≡−1，可得其在模 49 下的阶为 42。因此 3ⁿ≡−1 (mod 49) 当且仅当 n≡21 (mod 42)。\n3. 令 n=27+54k。第二个同余条件化为 12k≡36 (mod 42)，即 2k≡6 (mod 7)。所以 k≡3 (mod 7)，从而 n≡189 (mod 378)。\n4. 这些同余式给出了所有可能的 n，因此最小正整数解为 189。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2021 && String(form || '').toUpperCase() === 'D') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
