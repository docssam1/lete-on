(function(root){
  const previous=root.GFIELDAMCItemPractice;
  const items=
[
  {
    "number": 1,
    "answer": "10/17",
    "tags": [
      "fraction",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "한 혼합물에서 아몬드와 건포도의 질량비는 4:7이다. 건포도의 3/5을 덜어 내고 아몬드는 그대로 두었다. 남은 혼합물 전체에서 아몬드가 차지하는 질량의 비율은 얼마인가? 기약분수로 답하라.",
        "hint": "처음 양을 비례하는 수로 놓고, 덜어 낸 뒤 남은 건포도의 양부터 구해 보세요.",
        "working": "1. 처음 아몬드와 건포도의 질량을 각각 4k, 7k로 놓는다.\n2. 건포도의 3/5을 덜어 내면 남은 건포도는 (2/5)·7k = 14k/5이다.\n3. 아몬드의 비율은 4k ÷ (4k + 14k/5) = 20/34 = 10/17이다.\n4. 확인: 처음 질량을 20과 35로 잡으면 건포도 21이 빠져 총질량은 34이고, 아몬드의 비율은 20/34 = 10/17이다."
      },
      "en": {
        "prompt": "In a mixture, the ratio of the mass of almonds to the mass of raisins is 4:7. Then 3/5 of the raisins are removed, while the almonds are left unchanged. What fraction of the remaining mixture's mass is almonds? Give your answer in simplest form.",
        "hint": "Represent the original amounts with proportional numbers, then find how many raisins remain.",
        "working": "1. Let the original masses of almonds and raisins be 4k and 7k.\n2. After removing 3/5 of the raisins, the remaining mass of raisins is (2/5)·7k = 14k/5.\n3. The fraction that is almonds is 4k ÷ (4k + 14k/5) = 20/34 = 10/17.\n4. Check: Starting with masses 20 and 35, 21 units of raisins are removed, leaving total mass 34; the almond fraction is 20/34 = 10/17."
      },
      "zh-Hans": {
        "prompt": "一种混合物中，杏仁与葡萄干的质量之比为 4:7。取走葡萄干的 3/5，杏仁不变。剩下的混合物中，杏仁的质量占总质量的几分之几？请用最简分数作答。",
        "hint": "先用成比例的数表示原来的两种质量，再求取走一部分后剩下的葡萄干质量。",
        "working": "1. 设原来杏仁和葡萄干的质量分别为 4k 和 7k。\n2. 取走 3/5 的葡萄干后，剩下的葡萄干质量为 (2/5)·7k = 14k/5。\n3. 杏仁所占的质量分数为 4k ÷ (4k + 14k/5) = 20/34 = 10/17。\n4. 验算：若原来两者质量分别为 20 和 35，取走 21 份葡萄干后总质量为 34，杏仁所占比例为 20/34 = 10/17。"
      }
    }
  },
  {
    "number": 2,
    "answer": "9",
    "tags": [
      "counterexample",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "한 학생이 다음과 같이 추측했다. “모든 정수 n≥2에 대하여, 5n+2가 소수이면 n도 소수이다.” 이 추측의 반례가 되는 가장 작은 정수 n은 얼마인가? n의 값만 답하라.",
        "hint": "반례가 되려면 n은 합성수이고 5n+2는 소수여야 합니다. 작은 합성수부터 확인해 보세요.",
        "working": "1. 반례가 되려면 n은 합성수이고 5n+2는 소수여야 한다.\n2. 2부터 8까지의 합성수는 4, 6, 8뿐이고, 이에 대해 5n+2는 각각 22, 32, 42로 모두 합성수이다.\n3. n=9이면 5n+2=47이고, 9=3²이므로 n은 합성수이다.\n4. 확인: √47<7이고 47은 2, 3, 5로 나누어떨어지지 않으므로 소수이다. 따라서 9가 가장 작은 반례이다."
      },
      "en": {
        "prompt": "A student conjectures: “For every integer n≥2, if 5n+2 is prime, then n is prime.” What is the least integer n that is a counterexample to this conjecture? Give only n.",
        "hint": "For a counterexample, n must be composite while 5n+2 is prime. Check composite values of n in increasing order.",
        "working": "1. For n to be a counterexample, n must be composite and 5n+2 must be prime.\n2. The composite integers from 2 through 8 are 4, 6, and 8; their corresponding values of 5n+2 are 22, 32, and 42, all composite.\n3. For n=9, 5n+2=47, and n is composite because 9=3².\n4. Check: √47<7, and 47 is divisible by none of 2, 3, or 5, so 47 is prime. Therefore 9 is the least counterexample."
      },
      "zh-Hans": {
        "prompt": "一名学生猜想：“对于每个整数 n≥2，如果 5n+2 是质数，那么 n 也是质数。”使这个猜想不成立的最小整数 n 是多少？只写出 n。",
        "hint": "反例必须满足 n 是合数而 5n+2 是质数。按从小到大的顺序检查合数 n。",
        "working": "1. 要成为反例，n 必须是合数，并且 5n+2 必须是质数。\n2. 2 到 8 之间的合数是 4、6、8；对应的 5n+2 分别是 22、32、42，都是合数。\n3. 当 n=9 时，5n+2=47，而且 9=3²，所以 n 是合数。\n4. 验算：√47<7，且 47 不能被 2、3、5 整除，因此 47 是质数。所以 9 是最小反例。"
      }
    }
  },
  {
    "number": 3,
    "answer": "60",
    "tags": [
      "percentage",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "한 동아리가 월회비를 20% 인상한 뒤, 인상된 회비에서 6달러를 뺐다. 최종 회비는 원래 회비의 110%이다. 원래 월회비는 몇 달러인가?",
        "hint": "원래 월회비를 x달러로 두고, 인상한 뒤 6달러를 뺀 금액을 식으로 나타내 보세요.",
        "working": "1. 원래 월회비를 x달러라고 하자.\n2. 20% 인상 후 회비는 1.2x달러이고, 6달러를 뺀 금액은 1.2x−6달러이다.\n3. 이 금액이 원래 회비의 110%이므로 1.2x−6=1.1x이다. 따라서 0.1x=6, x=60이다.\n4. 확인: 60달러를 20% 인상하면 72달러이고, 여기서 6달러를 빼면 66달러로 원래 회비의 110%와 같다."
      },
      "en": {
        "prompt": "A club raises its monthly fee by 20%, then subtracts $6 from the increased fee. The resulting fee is 110% of the original fee. What was the original monthly fee, in dollars?",
        "hint": "Let the original fee be x dollars and write an equation for the increased fee after $6 is subtracted.",
        "working": "1. Let the original monthly fee be x dollars.\n2. After a 20% increase, the fee is 1.2x dollars, so after subtracting $6 it is 1.2x−6 dollars.\n3. This equals 110% of the original fee, so 1.2x−6=1.1x. Thus 0.1x=6 and x=60.\n4. Check: A 20% increase on $60 gives $72; subtracting $6 gives $66, which is 110% of $60."
      },
      "zh-Hans": {
        "prompt": "某社团先将月费提高 20%，再从提高后的月费中减去 6 美元。最后的月费是原月费的 110%。原来的月费是多少美元？",
        "hint": "设原月费为 x 美元，把提高后的月费减去 6 美元写成一个等式。",
        "working": "1. 设原月费为 x 美元。\n2. 提高 20% 后，月费为 1.2x 美元；再减去 6 美元，得到 1.2x−6 美元。\n3. 这个金额等于原月费的 110%，所以 1.2x−6=1.1x。因此 0.1x=6，x=60。\n4. 验算：60 美元提高 20% 后是 72 美元，减去 6 美元后为 66 美元，正好是 60 美元的 110%。"
      }
    }
  },
  {
    "number": 4,
    "answer": "21",
    "tags": [
      "linear-equation",
      "arithmetic-sequence",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "등차수열 a₁, a₂, …의 각 항 aₙ을 좌표평면의 점 (n, aₙ)으로 나타낸다. n=3과 n=9에 해당하는 두 점이 직선 y=2x−5 위에 있다. a₁₃의 값은 얼마인가?",
        "hint": "직선의 방정식으로 두 항을 구한 다음, 등차수열의 공차를 이용하세요.",
        "working": "1. 직선에서 x=3일 때 y=1이므로 a₃=1이고, x=9일 때 y=13이므로 a₉=13이다.\n2. 6개의 공차 간격 동안 항이 13−1=12만큼 증가하므로 공차는 12/6=2이다.\n3. 따라서 a₁₃=a₉+4·2=13+8=21이다.\n4. 확인: a₃=1에서 공차 2를 쓰면 일반항은 aₙ=2n−5이다. n=13을 대입하면 직선의 방정식과 같이 a₁₃=21이다."
      },
      "en": {
        "prompt": "In an arithmetic sequence a₁, a₂, …, each term aₙ is plotted as the point (n, aₙ) in the coordinate plane. The points for n=3 and n=9 lie on the line y=2x−5. What is a₁₃?",
        "hint": "Use the line equation to find the two terms, then use the common difference of the sequence.",
        "working": "1. On the line, x=3 gives y=1, so a₃=1; x=9 gives y=13, so a₉=13.\n2. The terms increase by 13−1=12 over 6 common-difference intervals, so the common difference is 12/6=2.\n3. Thus a₁₃=a₉+4·2=13+8=21.\n4. Check: Starting from a₃=1 with common difference 2 gives aₙ=2n−5. Substituting n=13 gives a₁₃=21, as the line equation requires."
      },
      "zh-Hans": {
        "prompt": "在等差数列 a₁, a₂, … 中，把每一项 aₙ 表示为坐标平面上的点 (n, aₙ)。当 n=3 和 n=9 时，对应的点都在直线 y=2x−5 上。a₁₃ 等于多少？",
        "hint": "先用直线方程求出这两项，再利用等差数列的公差。",
        "working": "1. 在直线上，x=3 时 y=1，所以 a₃=1；x=9 时 y=13，所以 a₉=13。\n2. 从 a₃ 到 a₉，经过 6 个公差间隔，增加了 13−1=12，因此公差为 12/6=2。\n3. 所以 a₁₃=a₉+4·2=13+8=21。\n4. 验算：从 a₃=1 开始、公差为 2，可得通项 aₙ=2n−5。代入 n=13 得 a₁₃=21，与直线方程一致。"
      }
    }
  },
  {
    "number": 5,
    "answer": "-3/2",
    "tags": [
      "transformation",
      "coordinate-geometry",
      "slope"
    ],
    "version": {
      "ko": {
        "prompt": "직선은 A(−3, 2), B(1, 8)을 지난다. 이 직선을 y축에 대하여 대칭이동한 뒤, 각 점을 벡터 (4, −1)만큼 평행이동한다. 이렇게 얻은 직선의 기울기는 얼마인가? 기약분수로 답하라.",
        "hint": "먼저 대칭이동이 기울기에 주는 영향을 생각해 보세요. 평행이동은 기울기를 바꾸지 않습니다.",
        "working": "1. 처음 직선의 기울기는 (8−2)/(1−(−3))=6/4=3/2이다.\n2. y축 대칭은 x좌표의 부호를 바꾸므로 기울기의 부호가 바뀐다. 대칭 후 기울기는 −3/2이다.\n3. 평행이동은 방향을 바꾸지 않으므로 기울기는 그대로 −3/2이다.\n4. 확인: 대칭 후 점은 (3, 2), (−1, 8)이고, 평행이동 후 점은 (7, 1), (3, 7)이다. 기울기는 (7−1)/(3−7)=−3/2이다."
      },
      "en": {
        "prompt": "A line passes through A(−3, 2) and B(1, 8). Reflect the line across the y-axis, then translate each point on it by the vector (4, −1). What is the slope of the resulting line? Give your answer in simplest form.",
        "hint": "Consider how reflection across the y-axis affects slope. A translation does not change slope.",
        "working": "1. The original slope is (8−2)/(1−(−3))=6/4=3/2.\n2. Reflection across the y-axis reverses the sign of the slope, giving −3/2.\n3. A translation preserves direction, so the slope remains −3/2.\n4. Check: The reflected points are (3, 2) and (−1, 8); after translation they are (7, 1) and (3, 7). Their slope is (7−1)/(3−7)=−3/2."
      },
      "zh-Hans": {
        "prompt": "一条直线经过 A(−3, 2) 和 B(1, 8)。先将这条直线关于 y 轴对称，再把像上的每个点按向量 (4, −1) 平移。所得直线的斜率是多少？请用最简分数作答。",
        "hint": "先考虑关于 y 轴对称对斜率的影响。平移不会改变斜率。",
        "working": "1. 原直线的斜率为 (8−2)/(1−(−3))=6/4=3/2。\n2. 关于 y 轴对称会使斜率的符号改变，因此对称后的斜率为 −3/2。\n3. 平移不改变直线的方向，所以斜率仍为 −3/2。\n4. 验算：对称后的两点为 (3, 2) 和 (−1, 8)，平移后为 (7, 1) 和 (3, 7)。所得斜率为 (7−1)/(3−7)=−3/2。"
      }
    }
  },
  {
    "number": 6,
    "answer": "9",
    "tags": [
      "factorial",
      "algebraic-manipulation",
      "digits"
    ],
    "version": {
      "ko": {
        "prompt": "N = (11! + 10!) ÷ (9! + 8!)라 하자. N의 십진법 각 자리 숫자의 합은 얼마인가?",
        "hint": "분자와 분모에서 각각 묶어낼 수 있는 가장 큰 계승을 찾아 보세요.",
        "working": "1. 11! + 10! = 12·10!이고, 9! + 8! = 10·8!입니다.\n2. 따라서 N = (12·10!)/(10·8!) = 12·90/10 = 108입니다.\n3. 108의 각 자리 숫자의 합은 1 + 0 + 8 = 9입니다.\n4. 확인하면 108(9! + 8!) = 108·10·8! = 1080·8! = 12·10! = 11! + 10!이므로 N의 값이 맞습니다."
      },
      "en": {
        "prompt": "Let N = (11! + 10!) ÷ (9! + 8!). What is the sum of the decimal digits of N?",
        "hint": "Factor the largest factorial you can from the numerator and from the denominator.",
        "working": "1. The numerator is 11! + 10! = 12·10!, and the denominator is 9! + 8! = 10·8!.\n2. Thus N = (12·10!)/(10·8!) = 12·90/10 = 108.\n3. The sum of the digits of 108 is 1 + 0 + 8 = 9.\n4. Check: 108(9! + 8!) = 108·10·8! = 1080·8! = 12·10! = 11! + 10!, confirming the value of N."
      },
      "zh-Hans": {
        "prompt": "令 N = (11! + 10!) ÷ (9! + 8!)。求 N 的十进制各位数字之和。",
        "hint": "分别从分子和分母中提取最大的阶乘公因数。",
        "working": "1. 分子 11! + 10! = 12·10!，分母 9! + 8! = 10·8!。\n2. 因此 N = (12·10!)/(10·8!) = 12·90/10 = 108。\n3. 108 的各位数字之和是 1 + 0 + 8 = 9。\n4. 验算：108(9! + 8!) = 108·10·8! = 1080·8! = 12·10! = 11! + 10!，所以 N 的值正确。"
      }
    }
  },
  {
    "number": 7,
    "answer": "540",
    "tags": [
      "least-common-multiple",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "단추를 12개씩, 20개씩 또는 27개씩 묶어도 매번 남는 단추가 없다. 단추가 500개보다 많다면, 가능한 최소 단추 수는 몇 개인가?",
        "hint": "세 수의 최소공배수를 구한 뒤, 500보다 큰 최소 배수를 고르세요.",
        "working": "1. 12 = 2²·3, 20 = 2²·5, 27 = 3³입니다.\n2. 따라서 세 수의 최소공배수는 2²·3³·5 = 540입니다.\n3. 가능한 단추 수는 540의 양의 배수여야 하므로, 500보다 큰 최소값은 540입니다.\n4. 확인하면 540은 12, 20, 27로 각각 나누어떨어지고 500보다 큽니다."
      },
      "en": {
        "prompt": "A collection of buttons can be arranged in complete rows of 12, 20, or 27 buttons, with none left over in any arrangement. If there are more than 500 buttons, what is the least possible number of buttons?",
        "hint": "Find the least common multiple of the three row sizes, then apply the lower bound.",
        "working": "1. The prime factorizations are 12 = 2²·3, 20 = 2²·5, and 27 = 3³.\n2. Their least common multiple is 2²·3³·5 = 540.\n3. Any possible total must be a positive multiple of 540, so the least one greater than 500 is 540.\n4. Check: 540 is divisible by 12, 20, and 27, and it exceeds 500."
      },
      "zh-Hans": {
        "prompt": "一批纽扣可分别排成每行12颗、20颗或27颗，且每种排法都没有剩余。若纽扣总数超过500颗，最少可能有多少颗？",
        "hint": "先求这三种每行数量的最小公倍数，再结合总数的下限。",
        "working": "1. 12 = 2²·3，20 = 2²·5，27 = 3³。\n2. 它们的最小公倍数是 2²·3³·5 = 540。\n3. 纽扣总数必须是540的正整数倍，因此大于500的最小可能值是540。\n4. 验算：540能被12、20和27整除，而且大于500。"
      }
    }
  },
  {
    "number": 8,
    "answer": "25/3",
    "tags": [
      "area-decomposition",
      "equilateral-triangle",
      "special-right-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "정삼각형 ABC의 한 변의 길이는 10이다. D는 BC의 중점이고, E는 선분 AD 위에서 AE = AD/3을 만족한다. 삼각형 ABE와 ACE의 넓이의 합이 a√3일 때 a를 구하시오.",
        "hint": "먼저 정삼각형의 높이를 특수 직각삼각형으로 구한 다음, 구하려는 넓이를 두 삼각형으로 나누어 보세요.",
        "working": "1. AD는 정삼각형의 높이이므로 BD = 5이고, 직각삼각형 ABD는 30°–60°–90° 삼각형입니다. 따라서 AD = 5√3입니다.\n2. AE = AD/3 = 5√3/3입니다. 직선 AD에서 B와 C까지의 거리는 각각 BD = DC = 5입니다.\n3. 각 삼각형의 넓이는 ½·AE·5 = 25√3/6이므로, 두 넓이의 합은 25√3/3입니다.\n4. 확인: △ABC의 넓이는 ½·10·5√3 = 25√3입니다. 두 작은 넓이의 합은 AE/AD = 1/3만큼이므로 25√3/3과 일치합니다. 따라서 a=25/3입니다."
      },
      "en": {
        "prompt": "Equilateral triangle ABC has side length 10. Point D is the midpoint of BC, and point E lies on segment AD with AE = AD/3. The sum of the areas of triangles ABE and ACE is a√3. Find a.",
        "hint": "Use the special right triangle formed by the altitude, then split the requested area into two triangles.",
        "working": "1. AD is an altitude of the equilateral triangle, so BD = 5. Right triangle ABD is a 30°–60°–90° triangle, giving AD = 5√3.\n2. AE = AD/3 = 5√3/3. The distances from B and C to line AD are both 5.\n3. Each requested triangle has area ½·AE·5 = 25√3/6, so their sum is 25√3/3.\n4. Check: the area of ABC is ½·10·5√3 = 25√3. The two smaller areas together are AE/AD = 1/3 of that area, giving 25√3/3. Therefore a=25/3."
      },
      "zh-Hans": {
        "prompt": "正三角形 ABC 的边长为 10。D 是 BC 的中点，E 在线段 AD 上且 AE = AD/3。若三角形 ABE 与 ACE 的面积之和为 a√3，求 a。",
        "hint": "先利用特殊直角三角形求出高，再把所求面积分成两个三角形来计算。",
        "working": "1. AD 是正三角形的高，所以 BD = 5。直角三角形 ABD 是30°–60°–90°三角形，因此 AD = 5√3。\n2. AE = AD/3 = 5√3/3。点 B 和点 C 到直线 AD 的距离都为5。\n3. 两个三角形的面积各为 ½·AE·5 = 25√3/6，所以面积之和为 25√3/3。\n4. 验算：△ABC 的面积为 ½·10·5√3 = 25√3。两个小三角形的面积之和是它的 AE/AD = 1/3，因此结果为 25√3/3。 因此 a=25/3。"
      }
    }
  },
  {
    "number": 9,
    "answer": "5",
    "tags": [
      "floor-and-ceiling-functions",
      "absolute-value",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x에 대해 ⌊x⌋는 x 이하인 가장 큰 정수이고, ⌈x⌉는 x 이상인 가장 작은 정수이다. 폐구간 [-2,2]에서 ⌊x⌋ + ⌈x⌉ = 2|x|를 만족하는 실수 x는 몇 개인가?",
        "hint": "x < 0인 경우와 x ≥ 0인 경우를 나누고, x를 정수 부분과 소수 부분으로 나타내 보세요.",
        "working": "1. x < 0이면 ⌊x⌋ + ⌈x⌉ < 0이지만 2|x| > 0이므로 해가 없습니다.\n2. x ≥ 0이면 |x| = x입니다. x = n + r (n = ⌊x⌋, 0 ≤ r < 1)로 놓으면, r = 0일 때 등식이 성립합니다.\n3. 0 < r < 1이면 ⌊x⌋ + ⌈x⌉ = 2n + 1이므로 2n + 1 = 2n + 2r, 즉 r = 1/2입니다.\n4. 구간에서 가능한 값은 0, 1/2, 1, 3/2, 2입니다. 대입하면 모두 등식을 만족하므로 개수는 5입니다."
      },
      "en": {
        "prompt": "For a real number x, ⌊x⌋ is the greatest integer at most x, and ⌈x⌉ is the least integer at least x. How many real numbers x in the closed interval [-2,2] satisfy ⌊x⌋ + ⌈x⌉ = 2|x|?",
        "hint": "Separate the cases x < 0 and x ≥ 0, then write x as an integer plus a fractional part.",
        "working": "1. If x < 0, then ⌊x⌋ + ⌈x⌉ < 0, while 2|x| > 0, so there are no solutions in this case.\n2. For x ≥ 0, |x| = x. Write x = n + r, where n = ⌊x⌋ and 0 ≤ r < 1. If r = 0, the equation holds.\n3. If 0 < r < 1, then ⌊x⌋ + ⌈x⌉ = 2n + 1. The equation requires 2n + 1 = 2n + 2r, so r = 1/2.\n4. The values in the interval are 0, 1/2, 1, 3/2, and 2. Substitution confirms that all five work, so the answer is 5."
      },
      "zh-Hans": {
        "prompt": "对实数 x，⌊x⌋表示不大于 x 的最大整数，⌈x⌉表示不小于 x 的最小整数。在闭区间 [-2,2] 内，有多少个实数 x 满足 ⌊x⌋ + ⌈x⌉ = 2|x|？",
        "hint": "分 x < 0 和 x ≥ 0 两种情况讨论，再把 x 写成整数部分与小数部分之和。",
        "working": "1. 若 x < 0，则 ⌊x⌋ + ⌈x⌉ < 0，但 2|x| > 0，所以这种情况下无解。\n2. 若 x ≥ 0，则 |x| = x。设 x = n + r，其中 n = ⌊x⌋，且 0 ≤ r < 1。若 r = 0，等式成立。\n3. 若 0 < r < 1，则 ⌊x⌋ + ⌈x⌉ = 2n + 1。等式要求 2n + 1 = 2n + 2r，因此 r = 1/2。\n4. 区间内符合条件的值为 0、1/2、1、3/2、2。代入可验证这五个值都成立，所以答案是5。"
      }
    }
  },
  {
    "number": 10,
    "answer": "300",
    "tags": [
      "triangle-area",
      "triangle-inequality"
    ],
    "version": {
      "ko": {
        "prompt": "세 변의 길이가 모두 정수인 삼각형의 둘레는 42단위이고 넓이는 42제곱단위이다. 한 변의 길이가 7단위일 때, 나머지 두 변 길이의 곱은 얼마인가?",
        "hint": "둘레와 삼각형 부등식으로 가능한 변의 쌍을 좁힌 뒤, 헤론 공식으로 넓이를 확인하세요.",
        "working": "1. 나머지 두 변의 길이를 b, c라 하면 b + c = 35입니다. 삼각형 부등식으로 |b − c| < 7이므로 가능한 쌍은 {15,20}, {16,19}, {17,18}뿐입니다.\n2. 반둘레는 21입니다. 헤론 공식에 넓이 42를 대입하면 42² = 21·14·(21 − b)(21 − c)이므로 (21 − b)(21 − c) = 6입니다.\n3. 세 후보에서 (21 − b)(21 − c)의 값은 차례로 6, 10, 12이므로 나머지 두 변은 15와 20입니다.\n4. 구하는 곱은 15·20 = 300입니다. 확인하면 7 + 15 > 20이고, 헤론 공식으로 넓이는 √(21·14·6·1) = 42입니다."
      },
      "en": {
        "prompt": "An integer-sided triangle has perimeter 42 units and area 42 square units. One side has length 7 units. What is the product of the lengths of the other two sides?",
        "hint": "Use the perimeter and triangle inequality to narrow the possible side pairs, then test the area with Heron's formula.",
        "working": "1. Let the other side lengths be b and c. Then b + c = 35. The triangle inequality gives |b − c| < 7, so the only possible pairs are {15,20}, {16,19}, and {17,18}.\n2. The semiperimeter is 21. By Heron's formula, 42² = 21·14·(21 − b)(21 − c), so (21 − b)(21 − c) = 6.\n3. For the three candidate pairs, (21 − b)(21 − c) equals 6, 10, and 12, respectively. Thus the other sides must be 15 and 20.\n4. Their product is 15·20 = 300. Check: 7 + 15 > 20, and Heron's formula gives area √(21·14·6·1) = 42."
      },
      "zh-Hans": {
        "prompt": "一个三边长度均为整数的三角形，周长为42单位，面积为42平方单位，其中一边长为7单位。求另外两边长度的乘积。",
        "hint": "先利用周长和三角形不等式缩小可能的边长组合，再用海伦公式检验面积。",
        "working": "1. 设另外两边为 b、c，则 b + c = 35。由三角形不等式，|b − c| < 7；结合整数条件，可能的无序数对只有 {15,20}、{16,19}、{17,18}。\n2. 半周长为21。由海伦公式，42² = 21·14·(21 − b)(21 − c)，所以 (21 − b)(21 − c) = 6。\n3. 对上述三组，(21 − b)(21 − c) 的值依次为6、10、12，因此另外两边只能是15和20。\n4. 所求乘积为15·20 = 300。验算：7 + 15 > 20，且海伦公式给出的面积为 √(21·14·6·1) = 42。"
      }
    }
  },
  {
    "number": 11,
    "answer": "78",
    "tags": [
      "ratio-and-proportion",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "빨간 구슬과 파란 구슬의 처음 개수의 비는 5:8이었다. 빨간 구슬 4개를 파란 구슬 쪽으로 옮긴 뒤에는 빨간 구슬과 파란 구슬의 개수의 비가 1:2가 되었다. 옮기기 전 구슬은 모두 몇 개였는가?",
        "hint": "처음 구슬 수를 하나의 공통 배수를 사용해 나타내고, 옮긴 뒤의 비를 식으로 세워 보세요.",
        "working": "1. 처음 빨간 구슬과 파란 구슬의 수를 각각 5k, 8k라고 두면, 옮긴 뒤의 수는 각각 5k−4, 8k+4이다.\n2. 옮긴 뒤의 비가 1:2이므로 2(5k−4)=8k+4이다. 이를 풀면 10k−8=8k+4이므로 k=6이다.\n3. 옮기기 전 구슬은 모두 5k+8k=13k=78개이다.\n4. 확인: 처음에는 30:48=5:8이고, 옮긴 뒤에는 26:52=1:2이다."
      },
      "en": {
        "prompt": "The initial numbers of red and blue beads were in the ratio 5:8. After 4 red beads were moved to the blue group, the ratio of red beads to blue beads became 1:2. How many beads were there altogether before the move?",
        "hint": "Represent the initial counts using a common scale factor, then write an equation for the ratio after the move.",
        "working": "1. Let the initial numbers of red and blue beads be 5k and 8k. After the move, they are 5k−4 and 8k+4.\n2. The new ratio gives 2(5k−4)=8k+4. Thus 10k−8=8k+4, so k=6.\n3. The initial total was 5k+8k=13k=78 beads.\n4. Check: initially 30:48=5:8, and after the move 26:52=1:2."
      },
      "zh-Hans": {
        "prompt": "红珠和蓝珠最初的数量之比是5:8。把4颗红珠移到蓝珠那一组后，红珠与蓝珠的数量之比变成1:2。移动前两组珠子一共有多少颗？",
        "hint": "用同一个倍数表示两种珠子的初始数量，再根据移动后的比例列出方程。",
        "working": "1. 设最初红珠和蓝珠分别有5k颗和8k颗。移动后分别有5k−4颗和8k+4颗。\n2. 移动后的比例给出2(5k−4)=8k+4，因此10k−8=8k+4，解得k=6。\n3. 移动前两组珠子共有5k+8k=13k=78颗。\n4. 检验：最初30:48=5:8；移动后26:52=1:2。"
      }
    }
  },
  {
    "number": 12,
    "answer": "496",
    "tags": [
      "number-base",
      "digits",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "세 자리 8진수의 세 숫자는 서로 다르고, 그 합은 13이다. 이 8진수가 나타낼 수 있는 가장 큰 십진수 값을 구하여라.",
        "hint": "수를 64a+8b+c로 나타내고, 각 자리의 숫자가 값에 미치는 영향을 비교해 보세요.",
        "working": "1. 세 자리 숫자를 a,b,c라고 하면, 십진수 값은 64a+8b+c이고 a≥1이다.\n2. a≤6이면 값은 6·64+7·8+7=447 이하이다. a=7이면 b+c=6이고, 8b+c=7b+6은 b가 클수록 커진다. 따라서 b=6, c=0일 때 가장 크다.\n3. 가장 큰 수는 760₈이고, 십진수 값은 7·64+6·8+0=496이다.\n4. 확인: 7, 6, 0은 서로 다른 숫자이고 합이 13이며, 496은 a≤6일 때의 상한 447보다 크다."
      },
      "en": {
        "prompt": "A three-digit numeral in base 8 has three distinct digits whose sum is 13. What is the greatest decimal value it can represent?",
        "hint": "Write the value as 64a+8b+c and compare how much each place contributes.",
        "working": "1. If the digits are a,b,c, the decimal value is 64a+8b+c, with a≥1.\n2. If a≤6, the value is at most 6·64+7·8+7=447. If a=7, then b+c=6, and 8b+c=7b+6 is largest when b is as large as possible; b=6 and c=0 are allowed.\n3. The greatest numeral is 760₈, whose decimal value is 7·64+6·8+0=496.\n4. Check: the digits 7, 6, and 0 are distinct and sum to 13, and 496 exceeds the bound 447 for any numeral with leading digit at most 6."
      },
      "zh-Hans": {
        "prompt": "一个三位八进制数的三个数字互不相同，且数字和为13。它所表示的十进制数最大是多少？",
        "hint": "把这个数写成64a+8b+c，再比较各数位对数值的影响。",
        "working": "1. 设三个数字依次为a、b、c，则十进制值为64a+8b+c，且a≥1。\n2. 若a≤6，数值至多为6·64+7·8+7=447。若a=7，则b+c=6，而8b+c=7b+6在b尽可能大时最大；b=6、c=0符合条件。\n3. 最大的八进制数是760₈，十进制值为7·64+6·8+0=496。\n4. 检验：7、6、0互不相同且和为13；496也大于首位至多为6时的上界447。"
      }
    }
  },
  {
    "number": 13,
    "answer": "19",
    "tags": [
      "mean",
      "median-data",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 양의 정수 다섯 개의 산술평균은 11이고 중앙값은 10이다. 가장 작은 두 수의 곱은 12이다. 조건을 만족하는 가장 큰 수의 최솟값을 구하여라.",
        "hint": "수를 작은 순서대로 놓고, 가장 작은 두 수에 가능한 인수쌍을 나누어 살펴보세요.",
        "working": "1. 수를 a<b<10<d<e라고 두면 a와 b는 양의 정수이고 ab=12이다. b<10이므로 가능한 쌍은 (a,b)=(2,6) 또는 (3,4)이다.\n2. 평균이 11이므로 다섯 수의 합은 55이다. (2,6)인 경우 d+e=37이고, (3,4)인 경우 d+e=38이다.\n3. d<e인 정수이므로 d+e=37일 때 e≥19이며, d=18,e=19로 달성된다. d+e=38일 때는 e≥20이다. 따라서 가장 큰 수의 최솟값은 19이다.\n4. 확인: 2, 6, 10, 18, 19의 합은 55이고 중앙값은 10이며, 가장 작은 두 수의 곱은 12이다."
      },
      "en": {
        "prompt": "The mean of five distinct positive integers is 11, and their median is 10. The product of the two smallest integers is 12. Find the smallest possible value of the largest integer.",
        "hint": "Order the integers and split into the possible factor pairs for the two smallest ones.",
        "working": "1. Write the integers as a<b<10<d<e. Since ab=12 and b<10, the possible pairs are (a,b)=(2,6) and (3,4).\n2. Their sum is 55 because the mean is 11. For (2,6), d+e=37; for (3,4), d+e=38.\n3. Since d<e are integers, d+e=37 requires e≥19, attainable with d=18 and e=19. If d+e=38, then e≥20. Thus the smallest possible largest integer is 19.\n4. Check: 2, 6, 10, 18, 19 sum to 55, have median 10, and their two smallest entries multiply to 12."
      },
      "zh-Hans": {
        "prompt": "五个互不相同的正整数的平均数是11，中位数是10。最小的两个数的乘积是12。求满足条件的最大数的最小可能值。",
        "hint": "先把五个数按从小到大排列，再分类检查最小两个数的因数对。",
        "working": "1. 设五个数为a<b<10<d<e。由于ab=12且b<10，可能的数对只有(a,b)=(2,6)或(3,4)。\n2. 五个数的总和为55。(a,b)=(2,6)时d+e=37；(a,b)=(3,4)时d+e=38。\n3. 因为d<e且二者为整数，若d+e=37，则e≥19，并可取d=18、e=19。若d+e=38，则e≥20。因此最大数的最小可能值是19。\n4. 检验：2、6、10、18、19的和为55，中位数是10，最小两个数的乘积是12。"
      }
    }
  },
  {
    "number": 14,
    "answer": "37",
    "tags": [
      "divisibility",
      "digits",
      "factorial"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n 중에서 n!의 십진법 표기 끝에 0이 정확히 여덟 개 있고, n!이 37로 나누어떨어지게 하는 가장 작은 n을 구하여라.",
        "hint": "끝자리 0의 개수는 5의 인수 개수로 세고, n!에 37이 인수로 들어가는 가장 작은 n도 확인해 보세요.",
        "working": "1. n!의 끝자리 0의 개수는 ⌊n/5⌋+⌊n/25⌋+…이다. 정확히 8개가 되려면 35≤n≤39이다.\n2. 37은 소수이므로 n!이 37로 나누어지려면 n≥37이어야 한다. 35!과 36!에는 37이 인수로 없고, 37!에는 37이 인수로 있다.\n3. 따라서 조건을 만족하는 가장 작은 n은 37이다.\n4. 확인: 37!의 끝자리 0은 ⌊37/5⌋+⌊37/25⌋=7+1=8개이고, 37!에는 인수 37이 있다."
      },
      "en": {
        "prompt": "Find the least positive integer n such that the decimal representation of n! ends in exactly eight zeros and n! is divisible by 37.",
        "hint": "Count factors of 5 to determine the trailing zeros, and find when 37 first appears as a factor of n!.",
        "working": "1. The number of trailing zeros in n! is ⌊n/5⌋+⌊n/25⌋+…. It is exactly 8 when 35≤n≤39.\n2. Since 37 is prime, 37 divides n! only when n≥37. Neither 35! nor 36! contains a factor of 37, while 37! does.\n3. Therefore the least n satisfying both conditions is 37.\n4. Check: 37! has ⌊37/5⌋+⌊37/25⌋=7+1=8 trailing zeros and contains the factor 37."
      },
      "zh-Hans": {
        "prompt": "求最小的正整数n，使n!的十进制表示末尾恰有8个0，并且n!能被37整除。",
        "hint": "用因数5的个数确定末尾0的个数，再找出37首次成为n!因数的n。",
        "working": "1. n!末尾0的个数为⌊n/5⌋+⌊n/25⌋+…。末尾恰有8个0时，35≤n≤39。\n2. 37是质数，因此只有n≥37时，n!才含有因数37。35!和36!都不含因数37，而37!含有因数37。\n3. 因此，同时满足两个条件的最小n是37。\n4. 检验：37!末尾0的个数为⌊37/5⌋+⌊37/25⌋=7+1=8，而且37!含有因数37。"
      }
    }
  },
  {
    "number": 15,
    "answer": "25",
    "tags": [
      "right-triangle",
      "pythagorean-theorem",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "직각삼각형의 둘레는 60cm이고, 긴 직각변은 짧은 직각변보다 5cm 길다. 빗변의 길이는 몇 cm인가?",
        "hint": "짧은 직각변을 x라고 두세요. 둘레로 빗변을 x로 나타낸 다음 피타고라스 정리를 적용하세요.",
        "working": "1. 짧은 직각변을 x cm라고 하면 긴 직각변은 x+5 cm이고, 둘레 조건에서 빗변은 60−x−(x+5)=55−2x cm이다.\n2. 피타고라스 정리에 따라 x²+(x+5)²=(55−2x)²이다. 정리하면 x²−115x+1500=0, 즉 (x−15)(x−100)=0이다.\n3. x=100이면 빗변 55−2x가 음수이므로 불가능하다. 따라서 x=15이고 빗변은 55−2·15=25cm이다.\n4. 확인: 두 직각변 15cm, 20cm는 차가 5cm이고 15²+20²=25²이며, 세 변의 합은 60cm이다."
      },
      "en": {
        "prompt": "A right triangle has perimeter 60 cm, and its longer leg is 5 cm longer than its shorter leg. What is the length of its hypotenuse, in centimeters?",
        "hint": "Let the shorter leg be x. Use the perimeter to express the hypotenuse in terms of x, then apply the Pythagorean theorem.",
        "working": "1. Let the shorter leg be x cm. Then the longer leg is x+5 cm, and the perimeter makes the hypotenuse 60−x−(x+5)=55−2x cm.\n2. By the Pythagorean theorem, x²+(x+5)²=(55−2x)². Simplifying gives x²−115x+1500=0, or (x−15)(x−100)=0.\n3. The root x=100 would make the hypotenuse 55−2x negative, so it is impossible. Thus x=15 and the hypotenuse is 55−2·15=25 cm.\n4. Check: the legs 15 cm and 20 cm differ by 5 cm, 15²+20²=25², and the perimeter is 60 cm."
      },
      "zh-Hans": {
        "prompt": "一个直角三角形的周长是60厘米，较长的直角边比短的直角边长5厘米。斜边长多少厘米？",
        "hint": "设较短的直角边为x。先用周长表示斜边，再应用勾股定理。",
        "working": "1. 设较短的直角边为x厘米，则较长的直角边为x+5厘米。由周长可得斜边长为60−x−(x+5)=55−2x厘米。\n2. 根据勾股定理，x²+(x+5)²=(55−2x)²。整理得x²−115x+1500=0，即(x−15)(x−100)=0。\n3. 若x=100，斜边长55−2x为负数，不可能。因此x=15，斜边长为55−2·15=25厘米。\n4. 检验：两条直角边15厘米和20厘米相差5厘米，15²+20²=25²，三边之和为60厘米。"
      }
    }
  },
  {
    "number": 16,
    "answer": "1/2",
    "tags": [
      "angle-chasing",
      "isosceles-triangle",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB=AC이고 ∠BAC=120°이다. 점 D는 변 AC 위에 있으며 ∠CBD=15°이다. (BD/BC)²의 값을 구하여라.",
        "hint": "먼저 이등변삼각형의 밑각을 구한 뒤, 삼각형 BCD에서 사인 법칙을 적용해 보세요.",
        "working": "1. AB=AC이고 ∠BAC=120°이므로 밑각 ∠ABC=∠ACB=30°이다.\n2. ∠CBD=15°이므로 삼각형 BCD에서 ∠BCD=30°, ∠BDC=180°−15°−30°=135°이다.\n3. 사인 법칙에 따라 BD/BC=sin30°/sin135°=(1/2)/(√2/2)=√2/2이다.\n4. 확인: 삼각형 ABD에서는 ∠ABD=15°, ∠BAD=120°, ∠ADB=45°이므로 BD/AB=sin120°/sin45°=√(3/2)이다. 또 삼각형 ABC에서 BC/AB=sin120°/sin30°=√3이므로 BD/BC=√(3/2)/√3=√2/2이다. 제곱하면 (BD/BC)²=1/2이다."
      },
      "en": {
        "prompt": "In triangle ABC, AB=AC and ∠BAC=120°. Point D lies on side AC, and ∠CBD=15°. Find (BD/BC)².",
        "hint": "First find the base angles of the isosceles triangle, then use the sine rule in triangle BCD.",
        "working": "1. Since AB=AC and ∠BAC=120°, the base angles are ∠ABC=∠ACB=30°.\n2. Because ∠CBD=15°, triangle BCD has ∠BCD=30° and ∠BDC=180°−15°−30°=135°.\n3. By the sine rule, BD/BC=sin30°/sin135°=(1/2)/(√2/2)=√2/2.\n4. Check: In triangle ABD, the angles are 15°, 120°, and 45°, so BD/AB=sin120°/sin45°=√(3/2). In triangle ABC, BC/AB=sin120°/sin30°=√3. Thus BD/BC=√(3/2)/√3=√2/2. Squaring gives (BD/BC)²=1/2."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，AB=AC，且 ∠BAC=120°。点 D 在边 AC 上，且 ∠CBD=15°。求 (BD/BC)² 的值。",
        "hint": "先求出等腰三角形的底角，再在三角形 BCD 中使用正弦定理。",
        "working": "1. 因为 AB=AC 且 ∠BAC=120°，所以底角 ∠ABC=∠ACB=30°。\n2. 由 ∠CBD=15° 可知，三角形 BCD 中 ∠BCD=30°，∠BDC=180°−15°−30°=135°。\n3. 根据正弦定理，BD/BC=sin30°/sin135°=(1/2)/(√2/2)=√2/2。\n4. 验算：在三角形 ABD 中，三个角为 15°、120°、45°，所以 BD/AB=sin120°/sin45°=√(3/2)。在三角形 ABC 中，BC/AB=sin120°/sin30°=√3。因此 BD/BC=√(3/2)/√3=√2/2。 平方可得 (BD/BC)²=1/2。"
      }
    }
  },
  {
    "number": 17,
    "answer": "3/7",
    "tags": [
      "geometric-distribution",
      "complementary-probability",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "세 학생이 각자 독립적으로 공정한 동전을 반복해서 던져 처음으로 앞면이 나올 때까지 계속한다. X₁, X₂, X₃를 각 학생이 동전을 던진 횟수(처음 앞면이 나온 던짐 포함)라고 하자. 세 횟수 중 최솟값을 유일하게 갖는 학생이 있을 확률을 구하여라.",
        "hint": "특정 학생이 유일하게 가장 먼저 앞면을 얻는 경우의 확률을 구한 뒤, 대칭성을 이용해 보세요.",
        "working": "1. 특정 학생이 k번째 던짐에서 유일하게 가장 먼저 앞면을 얻으려면, 앞선 k−1번에는 세 학생 모두 뒷면이 나오고 k번째에는 그 학생만 앞면이 나와야 한다. 이 확률은 (1/8)ᵏ이다. 모든 k≥1에 대해 더하면 (1/8)(1+1/8+1/8²+…)=1/7이다.\n2. 세 학생은 대칭이므로 유일하게 가장 먼저 앞면을 얻는 학생은 세 명 중 누구든 될 수 있다. 따라서 구하는 확률은 3·(1/7)=3/7이다.\n3. 확인: 임의의 한 차례에서 두 명 또는 세 명이 앞면을 얻을 확률은 3/8+1/8=1/2이다. 그 전에 매 차례 세 명 모두 뒷면이 나올 수 있으므로, 동률일 확률은 (1/2)(1+1/8+1/8²+…)=4/7이고, 여사건인 유일한 최솟값의 확률은 1−4/7=3/7이다."
      },
      "en": {
        "prompt": "Three students independently flip fair coins repeatedly until each gets a first head. Let X₁, X₂, and X₃ be their respective numbers of flips, including the flip that shows the first head. Find the probability that exactly one of the three numbers is smallest.",
        "hint": "Find the probability that a specified student gets the first head uniquely, then use symmetry.",
        "working": "1. For a specified student to be the unique first to get a head on flip k, all three must get tails on the previous k−1 flips, and then only that student gets a head. This has probability (1/8)ᵏ. Summing over k≥1 gives (1/8)(1+1/8+1/8²+…)=1/7.\n2. The three students are symmetric, so any one of them could be the unique first. The required probability is therefore 3·(1/7)=3/7.\n3. Check: On any specified round, the probability that at least two students get heads is 3/8+1/8=1/2. Summing over any number of preceding rounds in which all three get tails, the tie probability is (1/2)(1+1/8+1/8²+…)=4/7. Its complement, the probability of a unique minimum, is 1−4/7=3/7."
      },
      "zh-Hans": {
        "prompt": "三名学生各自独立地反复掷一枚公平硬币，直到第一次掷出正面为止。令 X₁、X₂、X₃ 分别表示他们各自掷硬币的次数（包括第一次掷出正面的那次）。求这三个次数中最小值恰好由一人取得的概率。",
        "hint": "先求指定的一名学生唯一最早掷出正面的概率，再利用对称性。",
        "working": "1. 指定学生要在第 k 次唯一最早掷出正面，三名学生各自在此前的 k−1 次掷币中都必须掷出反面，而第 k 次只有该学生掷出正面。此事件的概率为 (1/8)ᵏ。对所有 k≥1 求和，得 (1/8)(1+1/8+1/8²+…)=1/7。\n2. 三名学生地位对称，任何一人都可能唯一最早掷出正面。因此所求概率为 3·(1/7)=3/7。\n3. 验算：对于任意指定的一轮，至少两名学生掷出正面的概率为 3/8+1/8=1/2。把此前连续若干轮三人都掷出反面的情况计入后，并列概率为 (1/2)(1+1/8+1/8²+…)=4/7。因此，最小值由一人取得的概率为 1−4/7=3/7。"
      }
    }
  },
  {
    "number": 18,
    "answer": "15",
    "tags": [
      "recursion",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "두 수열 {aₙ}, {bₙ}을 양의 정수 n에 대해 다음과 같이 정의한다: a₁=4, aₙ₊₁=aₙ+5; b₁=46, bₙ₊₁=bₙ+2. aₙ=bₙ을 만족하는 양의 정수 n을 구하여라.",
        "hint": "각 수열의 항을 첫째 항과 공차를 이용해 n에 대한 식으로 나타낸 뒤 두 식을 같게 놓으세요.",
        "working": "1. 두 점화식은 일정한 수를 더하므로 aₙ=4+5(n−1), bₙ=46+2(n−1)이다.\n2. 같다고 놓으면 4+5(n−1)=46+2(n−1), 즉 3n=45이므로 n=15이다.\n3. 확인: a₁₅=4+5·14=74이고 b₁₅=46+2·14=74이다.\n4. 또한 aₙ−bₙ=3n−45이므로 차이가 0이 되는 n은 15뿐이다."
      },
      "en": {
        "prompt": "Two sequences {aₙ} and {bₙ} are defined for positive integers n by a₁=4, aₙ₊₁=aₙ+5, and b₁=46, bₙ₊₁=bₙ+2. Find the positive integer n for which aₙ=bₙ.",
        "hint": "Write each term using its first term and constant increment, then set the two expressions equal.",
        "working": "1. Each recurrence adds a constant, so aₙ=4+5(n−1) and bₙ=46+2(n−1).\n2. Equating them gives 4+5(n−1)=46+2(n−1), or 3n=45, so n=15.\n3. Check: a₁₅=4+5·14=74 and b₁₅=46+2·14=74.\n4. Also, aₙ−bₙ=3n−45, which is zero only when n=15."
      },
      "zh-Hans": {
        "prompt": "两个数列 {aₙ} 和 {bₙ} 对每个正整数 n 按以下递推定义：a₁=4，aₙ₊₁=aₙ+5；b₁=46，bₙ₊₁=bₙ+2。求满足 aₙ=bₙ 的正整数 n。",
        "hint": "把每一项写成首项加上若干次固定增量，再令两个表达式相等。",
        "working": "1. 两个递推式每次都增加固定数，因此 aₙ=4+5(n−1)，bₙ=46+2(n−1)。\n2. 令它们相等：4+5(n−1)=46+2(n−1)，即 3n=45，所以 n=15。\n3. 验算：a₁₅=4+5·14=74，b₁₅=46+2·14=74。\n4. 此外，aₙ−bₙ=3n−45，只有 n=15 时差为 0。"
      }
    }
  },
  {
    "number": 19,
    "answer": "225",
    "tags": [
      "prime-factorization",
      "factor-counting"
    ],
    "version": {
      "ko": {
        "prompt": "N=2⁶·3⁵·5³·13²라고 하자. N의 양의 약수 중 2²·3·5의 배수는 몇 개인가?",
        "hint": "약수의 소인수 지수를 각각 두고, 2²·3·5의 배수라는 조건이 각 지수에 주는 하한을 살펴보세요.",
        "working": "1. N의 약수를 d=2ᵃ·3ᵇ·5ᶜ·13ᵉ로 쓰면, 배수 조건과 d|N에서 2≤a≤6, 1≤b≤5, 1≤c≤3, 0≤e≤2이다.\n2. 각 지수의 선택지는 차례로 5개, 5개, 3개, 3개이므로 약수의 수는 5·5·3·3=225개이다.\n3. 확인: 조건을 만족하는 d를 2²·3·5로 나누면 N/(2²·3·5)=2⁴·3⁴·5²·13²의 임의의 약수와 일대일 대응한다. 그 약수의 수 역시 5·5·3·3=225개이다."
      },
      "en": {
        "prompt": "Let N=2⁶·3⁵·5³·13². How many positive divisors of N are multiples of 2²·3·5?",
        "hint": "Give each prime in a divisor its own exponent, then use the multiple condition to set a lower bound on each exponent.",
        "working": "1. Write a divisor as d=2ᵃ·3ᵇ·5ᶜ·13ᵉ. The divisibility condition and d|N require 2≤a≤6, 1≤b≤5, 1≤c≤3, and 0≤e≤2.\n2. The numbers of choices for these exponents are 5, 5, 3, and 3, respectively, so there are 5·5·3·3=225 divisors.\n3. Check: Dividing each qualifying d by 2²·3·5 gives a one-to-one correspondence with the divisors of N/(2²·3·5)=2⁴·3⁴·5²·13². That number of divisors is also 5·5·3·3=225."
      },
      "zh-Hans": {
        "prompt": "设 N=2⁶·3⁵·5³·13²。N 的正因数中，有多少个是 2²·3·5 的倍数？",
        "hint": "给因数中的每个质数写一个指数，再根据倍数条件确定各指数的下界。",
        "working": "1. 将一个因数写成 d=2ᵃ·3ᵇ·5ᶜ·13ᵉ。由整除条件及 d|N 可知，2≤a≤6、1≤b≤5、1≤c≤3、0≤e≤2。\n2. 这些指数分别有 5、5、3、3 种选择，因此共有 5·5·3·3=225 个因数。\n3. 验算：每个符合条件的 d 除以 2²·3·5 后，与 N/(2²·3·5)=2⁴·3⁴·5²·13² 的一个因数一一对应；该数的因数个数同样是 5·5·3·3=225。"
      }
    }
  },
  {
    "number": 20,
    "answer": "2",
    "tags": [
      "sector",
      "area-decomposition",
      "tangent-circles"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 6인 원의 60° 부채꼴 안에 작은 원 하나가 있다. 작은 원은 부채꼴의 두 반지름과 원호에 모두 접한다. 작은 원에 덮이지 않은 부채꼴 부분의 넓이가 aπ일 때 a를 구하여라.",
        "hint": "작은 원의 중심은 두 반지름에서 같은 거리에 있습니다. 30° 삼각비를 이용해 중심과 부채꼴 꼭짓점 사이의 거리를 작은 원의 반지름으로 나타내 보세요.",
        "working": "1. 작은 원의 반지름을 r, 작은 원의 중심과 부채꼴 꼭짓점 사이의 거리를 d라 하자. 두 반지름이 이루는 각은 60°이므로 d·sin30°=r, 즉 d=2r이다.\n2. 작은 원이 원호에 내접하므로 d+r=6이다. 따라서 3r=6, r=2이다.\n3. 부채꼴의 넓이는 (60°/360°)π·6²=6π이고 작은 원의 넓이는 4π이다. 빼면 덮이지 않은 넓이는 2π이다.\n4. 확인: 작은 원의 넓이는 부채꼴 넓이의 4π/6π=2/3이다. 남은 부분은 부채꼴 넓이의 1/3이므로 6π·(1/3)=2π이다. 따라서 a=2이다."
      },
      "en": {
        "prompt": "A 60° sector of a circle has radius 6. A smaller circle lies inside the sector and is tangent to both radii and to the sector's arc. The area of the part of the sector not covered by the smaller circle is aπ. Find a.",
        "hint": "The smaller circle's center is equally distant from the two radii. Use a 30° trigonometric ratio to relate its distance from the sector's vertex to its radius.",
        "working": "1. Let r be the smaller circle's radius and d the distance from its center to the sector's vertex. Since the radii form a 60° angle, d·sin30°=r, so d=2r.\n2. Internal tangency to the arc gives d+r=6. Thus 3r=6 and r=2.\n3. The sector's area is (60°/360°)π·6²=6π, and the smaller circle's area is 4π. Subtracting gives an uncovered area of 2π.\n4. Check: The smaller circle's area is 4π/6π=2/3 of the sector's area. The uncovered part is therefore 1/3 of 6π, which is 2π. Therefore a=2."
      },
      "zh-Hans": {
        "prompt": "一个半径为 6 的圆的 60° 扇形内有一个小圆。小圆与扇形的两条半径及圆弧都相切。若扇形中未被小圆覆盖部分的面积为 aπ，求 a。",
        "hint": "小圆圆心到两条半径的距离相等。利用 30° 的三角比，表示圆心到扇形顶点的距离与小圆半径之间的关系。",
        "working": "1. 设小圆半径为 r，圆心到扇形顶点的距离为 d。两条半径的夹角为 60°，所以 d·sin30°=r，即 d=2r。\n2. 小圆与圆弧内切，因此 d+r=6。于是 3r=6，得 r=2。\n3. 扇形面积为 (60°/360°)π·6²=6π，小圆面积为 4π。两者相减，未覆盖部分的面积为 2π。\n4. 验算：小圆面积占扇形面积的 4π/6π=2/3。因此未覆盖部分占扇形面积的 1/3，即 6π·(1/3)=2π。 因此 a=2。"
      }
    }
  },
  {
    "number": 21,
    "answer": "266/729",
    "tags": [
      "basic-probability",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "같은 크기의 세 부채꼴로 나뉜 공정한 회전판에 ★가 하나, ○가 둘 표시되어 있다. 회전판을 서로 독립적으로 6번 돌린다. 처음으로 ★가 나오는 것이 짝수 번째 회전일 확률은 얼마인가? 기약분수로 답하라.",
        "hint": "특정 회전에서 처음으로 ★가 나올 확률을 식으로 나타낸 뒤, 짝수 번째 회전에 해당하는 항들을 더해 보라.",
        "working": "1. 한 번 돌렸을 때 ★가 나올 확률은 1/3, ○가 나올 확률은 2/3이다. 처음으로 n번째에 ★가 나올 확률은 (2/3)ⁿ⁻¹ × (1/3)이다.\n2. 가능한 짝수 번째 회전은 2, 4, 6번째이므로 확률은 (2/3)(1/3) + (2/3)³(1/3) + (2/3)⁵(1/3)이다.\n3. 이를 계산하면 (2/9)(1 + 4/9 + 16/81) = 266/729이다.\n4. 확인: 6번째 회전까지 처음으로 ★가 나올 확률은 1 − (2/3)⁶ = 665/729이다. 홀수 번째에 처음 나올 확률은 133/243 = 399/729이므로, 두 값의 차도 266/729이다."
      },
      "en": {
        "prompt": "A fair spinner is divided into three equal sectors: one marked ★ and two marked ○. It is spun independently six times. What is the probability that the first ★ occurs on an even-numbered spin? Give your answer as a fraction in lowest terms.",
        "hint": "Write the probability that ★ appears for the first time on a specified spin, then add the terms for the even-numbered spins.",
        "working": "1. On each spin, P(★) = 1/3 and P(○) = 2/3. The probability that ★ first appears on spin n is (2/3)ⁿ⁻¹ × (1/3).\n2. The possible even-numbered spins are 2, 4, and 6, so the desired probability is (2/3)(1/3) + (2/3)³(1/3) + (2/3)⁵(1/3).\n3. This equals (2/9)(1 + 4/9 + 16/81) = 266/729.\n4. Check: the probability that ★ first appears by spin 6 is 1 − (2/3)⁶ = 665/729. The probability that it first appears on an odd-numbered spin is 133/243 = 399/729, so the difference is also 266/729."
      },
      "zh-Hans": {
        "prompt": "一个公平转盘分成三个大小相同的扇区，其中一个标有★，另外两个标有○。独立转动转盘六次。第一次转到★发生在偶数次转动的概率是多少？请用最简分数作答。",
        "hint": "先写出★第一次出现在指定一次转动的概率，再把偶数次转动对应的概率相加。",
        "working": "1. 每次转到★的概率是 1/3，转到○的概率是 2/3。★第一次出现在第 n 次转动的概率是 (2/3)ⁿ⁻¹ × (1/3)。\n2. 偶数次转动只有第 2、4、6 次，因此所求概率为 (2/3)(1/3) + (2/3)³(1/3) + (2/3)⁵(1/3)。\n3. 计算得 (2/9)(1 + 4/9 + 16/81) = 266/729。\n4. 检查：到第 6 次为止第一次转到★的概率是 1 − (2/3)⁶ = 665/729。第一次在奇数次转动时转到★的概率为 133/243 = 399/729，两者相减也得 266/729。"
      }
    }
  },
  {
    "number": 22,
    "answer": "2/3",
    "tags": [
      "recursive-probability",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "말이 −3, −2, −1, 0, 1, 2, 3으로 표시된 일직선 위의 정수 위치에 있다. 처음에 말은 +1에 있고, 매 차례 왼쪽이나 오른쪽으로 한 칸씩 같은 확률 1/2로 이동한다. 각 이동은 이전 이동과 독립이다. 말이 −3 또는 +3에 처음 도달하면 이동을 멈춘다. 말이 +3에 먼저 도달할 확률은 얼마인가? 정확한 분수로 답하라.",
        "hint": "위치 i에서 +3에 먼저 도달할 확률을 pᵢ라 두고, 한 번 이동한 뒤의 확률을 이용해 식을 세워 보라. 대칭인 시작 위치도 살펴보라.",
        "working": "1. 위치 i에서 +3에 먼저 도달할 확률을 pᵢ라 두자. 경계에서는 p₋₃ = 0, p₃ = 1이다.\n2. 0에서 시작하는 경우 좌우 대칭이므로 p₀ = 1/2이다. 한 번 이동한 뒤의 결과를 나누면 p₁ = (p₀ + p₂)/2, p₂ = (p₁ + 1)/2이다.\n3. 두 식에 p₀ = 1/2를 대입해 풀면 p₁ = 2/3이다.\n4. 독립 확인: pᵢ = (i + 3)/6은 양 끝에서 각각 0과 1이고, 각 내부 위치에서 이웃한 두 값의 평균과 같다. 따라서 +1에서의 확률은 4/6 = 2/3이다."
      },
      "en": {
        "prompt": "A token is on one of the integer positions −3, −2, −1, 0, 1, 2, 3 on a line. It starts at +1. On each turn, it moves one position left or right, each with probability 1/2, independently of its previous moves. The process stops when it first reaches −3 or +3. What is the probability that it reaches +3 first? Give an exact fraction.",
        "hint": "Let pᵢ be the probability of reaching +3 first when starting at position i. Use the possible next positions to write recurrences, and consider the symmetry of the starting positions.",
        "working": "1. Let pᵢ be the probability of reaching +3 first from position i. At the endpoints, p₋₃ = 0 and p₃ = 1.\n2. By reflection symmetry, p₀ = 1/2. Conditioning on the next move gives p₁ = (p₀ + p₂)/2 and p₂ = (p₁ + 1)/2.\n3. Substituting p₀ = 1/2 and solving the two equations gives p₁ = 2/3.\n4. Independent check: pᵢ = (i + 3)/6 has endpoint values 0 and 1, and at each interior position it equals the average of the values at the neighboring positions. Thus at +1 it gives 4/6 = 2/3."
      },
      "zh-Hans": {
        "prompt": "一枚棋子位于一条直线上标有 −3、−2、−1、0、1、2、3 的整数位置之一。棋子从 +1 出发。每一步都以相同的概率 1/2 向左或向右移动一格，且各步移动相互独立。棋子第一次到达 −3 或 +3 时，移动停止。它先到达 +3 的概率是多少？请用精确分数作答。",
        "hint": "设从位置 i 出发先到达 +3 的概率为 pᵢ。根据下一步可能到达的位置列出递推式，并利用起点位置的对称性。",
        "working": "1. 设从位置 i 出发先到达 +3 的概率为 pᵢ。到达端点时，p₋₃ = 0，p₃ = 1。\n2. 根据左右对称性，p₀ = 1/2。按下一步的位置分类，可得 p₁ = (p₀ + p₂)/2，p₂ = (p₁ + 1)/2。\n3. 代入 p₀ = 1/2 并解这两个方程，得到 p₁ = 2/3。\n4. 独立检查：pᵢ = (i + 3)/6 在两个端点的值分别为 0 和 1，并且在每个内部位置都等于相邻两处的平均值。因此在 +1 处，概率为 4/6 = 2/3。"
      }
    }
  },
  {
    "number": 23,
    "answer": "50/13",
    "tags": [
      "coordinate-geometry",
      "tangent-line",
      "perpendicular-bisector"
    ],
    "version": {
      "ko": {
        "prompt": "한 원이 점 P = (1, 2)에서 직선 3x + 4y = 11에 접하고 점 Q = (7, 4)를 지난다. 이 원의 반지름은 얼마인가? 정확한 값으로 답하라.",
        "hint": "원의 중심은 접점에서 접선에 수직인 직선 위에 있고, P와 Q까지의 거리가 같다.",
        "working": "1. 접선의 법선 방향 벡터는 (3, 4)이므로 원의 중심을 C = (1 + 3t, 2 + 4t)라 둘 수 있다.\n2. C는 P와 Q에서 같은 거리에 있다. 따라서 2(C − P)·(Q − P) = |Q − P|²이다. 여기서 Q − P = (6, 2)이므로 52t = 40, 즉 t = 10/13이다.\n3. 반지름은 CP의 길이이므로 5t = 50/13이다.\n4. 독립 확인: C = (43/13, 66/13)이고, CQ² = ((−48)² + 14²)/169 = 2500/169 = CP²이다. 또한 CP는 (3, 4)에 평행하여 접선 방향 (4, −3)과 수직이다."
      },
      "en": {
        "prompt": "A circle is tangent to the line 3x + 4y = 11 at P = (1, 2), and it passes through Q = (7, 4). What is the radius of the circle? Give an exact value.",
        "hint": "The center lies on the line through the point of tangency perpendicular to the tangent, and it is equidistant from P and Q.",
        "working": "1. A normal vector to the tangent line is (3, 4), so write the center as C = (1 + 3t, 2 + 4t).\n2. Since C is equidistant from P and Q, 2(C − P)·(Q − P) = |Q − P|². Here Q − P = (6, 2), so 52t = 40 and t = 10/13.\n3. The radius is the distance CP, which is 5t = 50/13.\n4. Independent check: C = (43/13, 66/13), and CQ² = ((−48)² + 14²)/169 = 2500/169 = CP². Also, CP is parallel to (3, 4), which is perpendicular to the tangent direction (4, −3)."
      },
      "zh-Hans": {
        "prompt": "一个圆在 P = (1, 2) 处与直线 3x + 4y = 11 相切，并经过 Q = (7, 4)。这个圆的半径是多少？请给出精确值。",
        "hint": "圆心位于过切点且垂直于切线的直线上，并且到 P、Q 的距离相等。",
        "working": "1. 切线的法向量是 (3, 4)，因此可设圆心为 C = (1 + 3t, 2 + 4t)。\n2. C 到 P、Q 的距离相等，所以 2(C − P)·(Q − P) = |Q − P|²。这里 Q − P = (6, 2)，得 52t = 40，因而 t = 10/13。\n3. 半径等于 CP 的长度，即 5t = 50/13。\n4. 独立检查：C = (43/13, 66/13)，且 CQ² = ((−48)² + 14²)/169 = 2500/169 = CP²。此外，CP 平行于 (3, 4)，而这个方向向量垂直于切线方向 (4, −3)。"
      }
    }
  },
  {
    "number": 24,
    "answer": "2",
    "tags": [
      "recursion",
      "inequality",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "수열을 x₁ = 1, xₙ₊₁ = (xₙ + 2)/(xₙ + 1) (n ≥ 1)로 정의한다. 수열의 극한을 L이라 할 때 L²의 값을 구하여라.",
        "hint": "두 항씩 묶어 홀수 번째 항들의 점화식을 구해 보라. 한쪽 홀수 번째 항들이 어떤 값 아래에서 증가하며 그 값에 가까워지는지 살펴보라.",
        "working": "1. f(x) = (x + 2)/(x + 1)이라 두면 두 번 적용한 점화식은 T(x) = f(f(x)) = (3x + 4)/(2x + 3)이다. x > 0에서 T(x) − x = 2(2 − x²)/(2x + 3)이다.\n2. T는 양수 범위에서 증가한다. 실제로 0 < u < v이면 T(v) − T(u) = (v − u)/((2u + 3)(2v + 3)) > 0이다.\n3. x₁ = 1 < √2이고, 0 < x < √2이면 x < T(x) < √2이다. 따라서 홀수 번째 항들은 증가하고 √2로 위에서 유계이므로 어떤 극한 L ≤ √2에 수렴한다.\n4. 연속성으로 L = T(L)이므로 L² = 2이다. L은 양수이므로 L = √2이다. 짝수 번째 항들은 f(홀수 번째 항)이고 f(√2) = √2이므로 전체 수열도 √2로 수렴한다.\n5. 독립 확인: 원래 점화식에 공통 극한 L을 대입해도 L = (L + 2)/(L + 1), 즉 L² = 2가 된다. 양의 해는 √2뿐이다. 따라서 구하는 L²은 2이다."
      },
      "en": {
        "prompt": "Define a sequence by x₁ = 1 and xₙ₊₁ = (xₙ + 2)/(xₙ + 1) for n ≥ 1. Let L be the limit of the sequence. Find L².",
        "hint": "Group terms two steps at a time to get a recurrence for the odd-indexed terms. Look for a value that bounds those terms as they increase.",
        "working": "1. Let f(x) = (x + 2)/(x + 1). Applying the recurrence twice gives T(x) = f(f(x)) = (3x + 4)/(2x + 3), and T(x) − x = 2(2 − x²)/(2x + 3) for x > 0.\n2. T is increasing for positive x: if 0 < u < v, then T(v) − T(u) = (v − u)/((2u + 3)(2v + 3)) > 0.\n3. Since x₁ = 1 < √2, whenever 0 < x < √2 we have x < T(x) < √2. Thus the odd-indexed terms increase and are bounded above by √2, so they converge to some limit L ≤ √2.\n4. By continuity, L = T(L), so L² = 2. Since L is positive, L = √2. The even-indexed terms are f of the preceding odd-indexed terms, and f(√2) = √2, so the whole sequence converges to √2.\n5. Independent check: substituting the common limit L into the original recurrence gives L = (L + 2)/(L + 1), hence L² = 2. Its positive solution is √2. The requested value is L²=2."
      },
      "zh-Hans": {
        "prompt": "定义数列 x₁ = 1，且对 n ≥ 1，xₙ₊₁ = (xₙ + 2)/(xₙ + 1)。设数列的极限为 L，求 L²。",
        "hint": "每两步合并一次，写出奇数项的递推式；再找一个上界，观察这些奇数项如何变化。",
        "working": "1. 令 f(x) = (x + 2)/(x + 1)。连续应用两次递推式，得到 T(x) = f(f(x)) = (3x + 4)/(2x + 3)，且当 x > 0 时，T(x) − x = 2(2 − x²)/(2x + 3)。\n2. T 在正数范围内递增：若 0 < u < v，则 T(v) − T(u) = (v − u)/((2u + 3)(2v + 3)) > 0。\n3. 因为 x₁ = 1 < √2，且当 0 < x < √2 时有 x < T(x) < √2，所以奇数项递增并以 √2 为上界，因而收敛到某个 L ≤ √2。\n4. 由连续性，L = T(L)，所以 L² = 2。由于 L 为正数，L = √2。偶数项等于前一奇数项经 f 变换后的值，且 f(√2) = √2，因此整个数列收敛到 √2。\n5. 独立检查：把共同极限 L 代入原递推式，同样得到 L = (L + 2)/(L + 1)，即 L² = 2。它的正解只有 √2。 因此所求为 L²=2。"
      }
    }
  },
  {
    "number": 25,
    "answer": "504",
    "tags": [
      "arrangements-with-restrictions",
      "partitions-and-compositions",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "격자 경로가 (0, 0)에서 (7, 5)까지 간다. 경로는 E = (1, 0) 방향으로 7번, N = (0, 1) 방향으로 5번 이동하며, 이동 순서는 자유롭다. N 이동이 세 번 연속으로 나타나지 않는 경로는 몇 개인가? 정수로 답하라.",
        "hint": "N 이동들을 연속된 묶음으로 나누고, 그 묶음 사이와 양끝에 E 이동을 놓는 방법을 세어 보라.",
        "working": "1. 각 경로를 E와 N의 배열로 보고, N 묶음의 개수를 k라 하자. 각 묶음의 길이는 1 또는 2이므로 k는 3, 4, 5 중 하나이다.\n2. k가 정해졌을 때, 길이 2인 묶음은 5 − k개다. 어느 묶음이 길이 2인지 고르는 방법은 C(k, 5 − k)가지이다.\n3. N 묶음 사이의 k − 1개 틈에는 E를 적어도 하나씩 놓아야 한다. 이를 먼저 놓고 나면 남은 8 − k개의 E를 양끝을 포함한 k + 1개 틈에 분배하는 방법은 C(8, k)가지이다.\n4. 따라서 전체 경로 수는 C(3, 2)C(8, 3) + C(4, 1)C(8, 4) + C(5, 0)C(8, 5) = 168 + 280 + 56 = 504이다.\n5. 독립 확인: 남은 E 수, 남은 N 수, 직전에 연속된 N의 수를 상태로 하는 점화식으로 세어도 504가 나온다. E를 놓으면 연속 N 수는 0으로 초기화하고, 연속 N 수가 2 미만일 때만 N을 놓을 수 있다."
      },
      "en": {
        "prompt": "A grid path goes from (0, 0) to (7, 5). It consists of 7 steps E = (1, 0) and 5 steps N = (0, 1), in any order. No path may contain three consecutive N steps. How many such paths are there? Give an integer.",
        "hint": "Split the N steps into consecutive runs, then count how the E steps can fill the gaps between and around those runs.",
        "working": "1. Regard each path as an arrangement of E's and N's, and let k be the number of runs of N's. Each run has length 1 or 2, so k is 3, 4, or 5.\n2. For a fixed k, exactly 5 − k runs have length 2. Choosing which runs these are can be done in C(k, 5 − k) ways.\n3. Each of the k − 1 gaps between runs must contain at least one E. After placing those, distribute the remaining 8 − k E's among the k + 1 gaps, including the two end gaps. This can be done in C(8, k) ways.\n4. The total is C(3, 2)C(8, 3) + C(4, 1)C(8, 4) + C(5, 0)C(8, 5) = 168 + 280 + 56 = 504.\n5. Independent check: a recurrence that tracks the numbers of E's and N's remaining and the current run length of N's also gives 504. Placing an E resets the run length to 0, and an N is allowed only when the current run length is less than 2."
      },
      "zh-Hans": {
        "prompt": "一条格点路径从 (0, 0) 走到 (7, 5)，由 7 步 E = (1, 0) 和 5 步 N = (0, 1) 按任意顺序组成。路径中不能出现连续三个 N 步。这样的路径有多少条？请给出整数。",
        "hint": "把 N 步拆成若干连续段，再计算 E 步如何填入这些段之间和两端的空隙。",
        "working": "1. 把每条路径看作 E 和 N 的排列，设 N 连续段的数量为 k。每段长度只能是 1 或 2，因此 k 只能是 3、4 或 5。\n2. 固定 k 后，长度为 2 的段有 5 − k 个。选出这些段的方法有 C(k, 5 − k) 种。\n3. N 段之间的 k − 1 个空隙都必须至少放一个 E。先放好这些 E 后，把剩余的 8 − k 个 E 分配到包括两端在内的 k + 1 个空隙，有 C(8, k) 种方法。\n4. 总数为 C(3, 2)C(8, 3) + C(4, 1)C(8, 4) + C(5, 0)C(8, 5) = 168 + 280 + 56 = 504。\n5. 独立检查：用递推式跟踪剩余 E、N 的数量以及当前连续 N 的长度，也会得到 504。放入 E 后，连续 N 的长度重置为 0；只有当前长度小于 2 时才能放入 N。"
      }
    }
  }
];
  const bank=Object.freeze(Object.fromEntries(items.map(item=>[item.number,Object.freeze(item)])));
  function forPaper(program,year,form){
    if(program==='amc10'&&Number(year)===2019&&String(form||'').toUpperCase()==='B') return bank;
    return previous?.forPaper(program,year,form)||null;
  }
  const api=Object.freeze({forPaper});
  root.GFIELDAMCItemPractice=api;
  if(typeof module==='object'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
