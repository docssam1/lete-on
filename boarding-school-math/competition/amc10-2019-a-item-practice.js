(function(root){
  const previous=root.GFIELDAMCItemPractice;
  const items=
[
  {
    "number": 1,
    "answer": "9",
    "tags": [
      "exponent",
      "order-of-operations"
    ],
    "version": {
      "ko": {
        "prompt": "퍼즐 앱은 S = 7² ÷ 7 + 4³ ÷ 8 − 6으로 점수를 계산한다. S의 값은 얼마인가?",
        "hint": "거듭제곱을 먼저 계산하고, 나눗셈을 한 다음 덧셈과 뺄셈을 왼쪽에서 오른쪽으로 계산하세요.",
        "working": "1. 먼저 거듭제곱을 계산하면 7² = 49이고 4³ = 64입니다.\n2. 나눗셈을 하면 식은 7 + 8 − 6이 됩니다.\n3. 왼쪽에서 오른쪽으로 계산하면 7 + 8 − 6 = 15 − 6 = 9입니다.\n4. 확인: 두 몫은 각각 49 ÷ 7 = 7, 64 ÷ 8 = 8이므로 S = 7 + 8 − 6 = 9입니다."
      },
      "en": {
        "prompt": "A puzzle app calculates a score using S = 7² ÷ 7 + 4³ ÷ 8 − 6. What is the value of S?",
        "hint": "Evaluate the powers first, then do the divisions before adding and subtracting from left to right.",
        "working": "1. Evaluate the powers first: 7² = 49 and 4³ = 64.\n2. After the divisions, the expression becomes 7 + 8 − 6.\n3. Evaluate from left to right: 7 + 8 − 6 = 15 − 6 = 9.\n4. Check: the two quotients are 49 ÷ 7 = 7 and 64 ÷ 8 = 8, so S = 7 + 8 − 6 = 9."
      },
      "zh-Hans": {
        "prompt": "某益智应用按公式 S = 7² ÷ 7 + 4³ ÷ 8 − 6 计算得分。S 的值是多少？",
        "hint": "先计算乘方，再做除法，最后从左到右进行加减。",
        "working": "1. 先计算乘方：7² = 49，4³ = 64。\n2. 完成除法后，原式变成 7 + 8 − 6。\n3. 从左到右计算：7 + 8 − 6 = 15 − 6 = 9。\n4. 检查：两个商分别是 49 ÷ 7 = 7 和 64 ÷ 8 = 8，所以 S = 7 + 8 − 6 = 9。"
      }
    }
  },
  {
    "number": 2,
    "answer": "14",
    "tags": [
      "factorial",
      "trailing-zeros",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "91! ÷ 31!을 나누어떨어지게 하는 10^k 중 가장 큰 것을 생각하자. 이때 가능한 가장 큰 음이 아닌 정수 k를 구하여라.",
        "hint": "91! ÷ 31!을 연속된 정수의 곱으로 바꾼 뒤, 그 곱에 들어 있는 소인수 5의 개수를 세어 보세요.",
        "working": "1. 91! ÷ 31! = 32 × 33 × ⋯ × 91이므로, 이 곱의 소인수 개수를 세면 됩니다.\n2. 이 구간에는 5의 배수가 12개 있고, 그중 25의 배수 2개는 5를 하나씩 더 포함합니다. 따라서 소인수 5는 모두 12 + 2 = 14개입니다.\n3. 소인수 2의 지수는 2, 4, 8, 16, 32, 64의 배수 개수를 더해 30 + 15 + 8 + 4 + 2 + 1 = 60입니다.\n4. 2가 5보다 충분히 많으므로 14개의 2와 5를 짝지을 수 있습니다. 따라서 10^14는 나누어떨어지지만 10^15는 그렇지 않아 k = 14입니다."
      },
      "en": {
        "prompt": "Consider the greatest power of 10, written as 10^k, that divides 91! ÷ 31!. What is the greatest possible nonnegative integer k?",
        "hint": "Rewrite 91! ÷ 31! as a product of consecutive integers, then count how many factors of 5 that product contains.",
        "working": "1. Since 91! ÷ 31! = 32 × 33 × ⋯ × 91, count the prime factors in this product.\n2. There are 12 multiples of 5 in this range, and the 2 multiples of 25 contribute one additional factor of 5 each. Thus there are 12 + 2 = 14 factors of 5.\n3. The exponent of 2 is the sum of the counts of multiples of 2, 4, 8, 16, 32 and 64: 30 + 15 + 8 + 4 + 2 + 1 = 60.\n4. There are enough factors of 2 to pair with all 14 factors of 5. Hence 10^14 divides the product, but 10^15 does not, so k = 14."
      },
      "zh-Hans": {
        "prompt": "设 91! ÷ 31! 能被 10^k 整除。求满足条件的最大非负整数 k。",
        "hint": "先把 91! ÷ 31! 改写成一串连续整数的乘积，再数出其中质因数 5 的个数。",
        "working": "1. 因为 91! ÷ 31! = 32 × 33 × ⋯ × 91，所以只需统计这个乘积中的质因数。\n2. 这个范围内有12个5的倍数，其中2个25的倍数各额外含有一个因子5。因此因子5共有 12 + 2 = 14 个。\n3. 因子2的指数等于2、4、8、16、32、64的倍数个数之和：30 + 15 + 8 + 4 + 2 + 1 = 60。\n4. 因子2足以与全部14个因子5配对。因此 10^14 能整除该乘积，但 10^15 不能，所以 k = 14。"
      }
    }
  },
  {
    "number": 3,
    "answer": "11",
    "tags": [
      "ages",
      "system-of-equations",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "한 피아노 선생님은 학생보다 28살 많다. 5년 뒤 두 사람 나이의 곱은 704이다. 학생은 현재 몇 살인가?",
        "hint": "학생의 현재 나이를 x로 두고, 나이 차를 이용해 선생님의 나이를 x로 나타낸 뒤 5년 뒤의 곱을 식으로 세우세요.",
        "working": "1. 학생과 선생님의 현재 나이를 각각 s, t라 하면 나이 차로부터 t = s + 28입니다.\n2. 5년 뒤 두 나이의 곱은 (s + 5)(t + 5) = 704이므로, (s + 5)(s + 33) = 704입니다.\n3. 전개하고 인수분해하면 s² + 38s − 539 = 0, 즉 (s − 11)(s + 49) = 0입니다. 나이는 양수이므로 s = 11입니다.\n4. 확인: 선생님은 현재 39살이고 28살 차이가 납니다. 5년 뒤 나이는 16살과 44살이며 16 × 44 = 704입니다."
      },
      "en": {
        "prompt": "A piano teacher is 28 years older than a student. In 5 years, the product of their ages will be 704. How old is the student now?",
        "hint": "Let x be the student's current age. Use the age difference to express the teacher's age in terms of x, then write the product of their ages in 5 years.",
        "working": "1. Let s and t be the student's and teacher's current ages. The age difference gives t = s + 28.\n2. In 5 years, their age product will be (s + 5)(t + 5) = 704. Substituting gives (s + 5)(s + 33) = 704.\n3. Expanding and factoring gives s² + 38s − 539 = 0, or (s − 11)(s + 49) = 0. Since an age is positive, s = 11.\n4. Check: the teacher is now 39, which is 28 years older. In 5 years their ages will be 16 and 44, and 16 × 44 = 704."
      },
      "zh-Hans": {
        "prompt": "一位钢琴老师比一名学生大28岁。5年后，两人的年龄乘积是704。学生现在几岁？",
        "hint": "设学生现在的年龄为 x，用年龄差表示老师的年龄，再列出5年后两人年龄乘积的方程。",
        "working": "1. 设学生和老师现在的年龄分别为 s 和 t。由年龄差可得 t = s + 28。\n2. 5年后两人的年龄乘积为 (s + 5)(t + 5) = 704。代入 t = s + 28，得到 (s + 5)(s + 33) = 704。\n3. 展开并因式分解，得 s² + 38s − 539 = 0，即 (s − 11)(s + 49) = 0。年龄为正数，所以 s = 11。\n4. 检查：老师现在39岁，比学生大28岁。5年后两人分别为16岁和44岁，且 16 × 44 = 704。"
      }
    }
  },
  {
    "number": 4,
    "answer": "30",
    "tags": [
      "pigeonhole-principle",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 58까지 번호가 하나씩 적힌 추첨권이 있다. 중복 없이 추첨권을 뽑을 때, 뽑힌 두 번호의 합이 59가 되도록 보장하려면 최소 몇 장을 뽑아야 하는가?",
        "hint": "합이 59인 번호끼리 짝을 지은 뒤, 완성된 짝을 피하면서 최대 몇 장까지 뽑을 수 있는지 생각해 보세요.",
        "working": "1. 합이 59인 번호를 짝지으면 (1, 58), (2, 57), …, (29, 30)의 29쌍이 됩니다.\n2. 29장을 뽑아도 각 쌍에서 한 장씩만 고를 수 있으므로, 29장만으로는 합이 59인 쌍이 반드시 생기지는 않습니다.\n3. 30장을 뽑으면 29쌍 중 적어도 한 쌍에서는 두 장 모두 뽑힙니다. 이는 비둘기집 원리에 따른 것입니다.\n4. 그 두 번호의 합은 59이고 29장으로는 보장할 수 없으므로, 최소 개수는 30장입니다."
      },
      "en": {
        "prompt": "There is one raffle ticket for each number from 1 through 58. Tickets are drawn without replacement. What is the smallest number of tickets that guarantees two drawn numbers sum to 59?",
        "hint": "Pair numbers that add to 59, then find how many tickets can be drawn while avoiding a complete pair.",
        "working": "1. The complementary pairs are (1, 58), (2, 57), …, (29, 30), for 29 pairs in total.\n2. With 29 tickets, it is possible to choose just one ticket from each pair, so a pair summing to 59 is not guaranteed.\n3. If 30 tickets are drawn, the pigeonhole principle forces both tickets from at least one of the 29 pairs to be drawn.\n4. Those two numbers sum to 59, while 29 tickets can fail to do so; therefore the minimum is 30 tickets."
      },
      "zh-Hans": {
        "prompt": "有一批抽奖券，号码从1到58，每个号码各有一张。抽取时不放回。至少要抽取多少张，才能保证抽中的两个号码之和为59？",
        "hint": "把号码之和为59的两个号码配成一对，再考虑最多能抽多少张而不抽中完整的一对。",
        "working": "1. 互补数对为 (1, 58)、(2, 57)、…、(29, 30)，共29对。\n2. 抽取29张时，可以从每对中只抽一张，因此还不能保证出现和为59的一对。\n3. 抽取30张时，根据鸽巢原理，29对中至少有一对的两张券都会被抽中。\n4. 这两个号码之和为59，而29张并不足以保证这一点，所以最少需要30张。"
      }
    }
  },
  {
    "number": 5,
    "answer": "19",
    "tags": [
      "arithmetic-sequence",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "한 연구자가 씨앗을 여러 표본 봉투에 나누어 담는다. 봉투를 순서대로 놓았을 때 각 봉투에 든 씨앗 수는 양의 정수로 이루어진 엄격히 증가하는 등차수열이다. 씨앗은 모두 209개이다. 만들 수 있는 봉투의 최대 개수는?",
        "hint": "봉투가 n개라면 가능한 가장 작은 합을 먼저 구하고, 그 경계에서 실제로 209개가 되는 수열을 만들어 보세요.",
        "working": "1. 봉투가 n개라면, 양의 정수로 이루어진 엄격히 증가하는 등차수열의 최소 합은 1 + 2 + ⋯ + n = n(n + 1) ÷ 2입니다.\n2. 20개 봉투의 최소 합은 20 × 21 ÷ 2 = 210이므로 20개 이상은 불가능합니다.\n3. 19개 봉투에는 2, 3, …, 20개씩 담을 수 있습니다. 이 수열은 엄격히 증가하는 등차수열이고 합은 1 + 2 + ⋯ + 20 − 1 = 210 − 1 = 209입니다.\n4. 따라서 19개는 가능하고 20개는 불가능하므로, 최대 개수는 19개입니다."
      },
      "en": {
        "prompt": "A researcher packs seeds into sample envelopes. In order, the numbers of seeds in the envelopes form a strictly increasing arithmetic sequence of positive integers. There are 209 seeds altogether. What is the greatest possible number of envelopes?",
        "hint": "For n envelopes, find the smallest possible total first. Then see whether you can construct a sequence totaling 209 at the limiting value of n.",
        "working": "1. For n envelopes, the smallest possible sum of a strictly increasing arithmetic sequence of positive integers is 1 + 2 + ⋯ + n = n(n + 1) ÷ 2.\n2. The minimum for 20 envelopes is 20 × 21 ÷ 2 = 210, so 20 or more envelopes are impossible.\n3. With 19 envelopes, the sequence 2, 3, …, 20 has 19 terms and sums to 1 + 2 + ⋯ + 20 − 1 = 210 − 1 = 209.\n4. Thus 19 envelopes are achievable, but 20 are not, so the greatest possible number is 19."
      },
      "zh-Hans": {
        "prompt": "一位研究人员把种子分装进若干个样本袋。按顺序排列后，每袋的种子数构成严格递增的正整数等差数列。种子总数为209颗。最多能装成多少袋？",
        "hint": "若有 n 个样本袋，先求可能的最小总数，再尝试在这个边界上构造总数为209的数列。",
        "working": "1. 若有 n 个样本袋，严格递增的正整数等差数列的最小和为 1 + 2 + ⋯ + n = n(n + 1) ÷ 2。\n2. 20袋的最小总数为 20 × 21 ÷ 2 = 210，因此不可能有20袋或更多。\n3. 19袋可以分别装2、3、…、20颗种子。这是19项严格递增的等差数列，总数为 1 + 2 + ⋯ + 20 − 1 = 210 − 1 = 209。\n4. 因此19袋可行而20袋不可行，最多能装19袋。"
      }
    }
  },
  {
    "number": 6,
    "answer": "17/2",
    "tags": [
      "cyclic-quadrilateral",
      "circumcircle-circumcenter-and-circumradius"
    ],
    "version": {
      "ko": {
        "prompt": "볼록사각형 ABCD가 중심 O인 원에 내접한다. ∠BAD = 90°, AB = 8, AD = 15일 때, 이 원의 반지름은 얼마인가?",
        "hint": "직각 원주각이 그 맞은편 현에 대해 뜻하는 바를 이용한 뒤, 직각삼각형 BAD의 빗변을 구해 보세요.",
        "working": "1. ∠BAD는 현 BD를 바라보는 직각 원주각이므로 BD는 지름이고 O는 BD의 중점이다.\n2. 직각삼각형 BAD에서 BD² = AB² + AD² = 8² + 15² = 289이므로 BD = 17이다.\n3. 반지름은 지름의 절반이므로 R = 17/2이다.\n4. 확인: 8² + 15² = 289 = 17²이므로 구한 지름은 직각삼각형 BAD와 일치하고, 반지름은 17/2이다."
      },
      "en": {
        "prompt": "Convex quadrilateral ABCD is inscribed in a circle with center O. Given ∠BAD = 90°, AB = 8, and AD = 15, what is the radius of the circle?",
        "hint": "Use what a right inscribed angle tells you about its intercepted chord, then find the hypotenuse of right triangle BAD.",
        "working": "1. ∠BAD is a right inscribed angle subtending chord BD, so BD is a diameter and O is its midpoint.\n2. In right triangle BAD, BD² = AB² + AD² = 8² + 15² = 289, so BD = 17.\n3. The radius is half the diameter, so R = 17/2.\n4. Check: 8² + 15² = 289 = 17², confirming the diameter is 17 and the radius is 17/2."
      },
      "zh-Hans": {
        "prompt": "凸四边形 ABCD 内接于圆心为 O 的圆。已知 ∠BAD = 90°、AB = 8、AD = 15，求该圆的半径。",
        "hint": "先利用直角圆周角与所对弦的关系，再求直角三角形 BAD 的斜边。",
        "working": "1. ∠BAD 是所对弦 BD 的直角圆周角，因此 BD 是直径，O 是 BD 的中点。\n2. 在直角三角形 BAD 中，BD² = AB² + AD² = 8² + 15² = 289，所以 BD = 17。\n3. 半径是直径的一半，因此 R = 17/2。\n4. 检验：8² + 15² = 289 = 17²，说明直径确为17，半径为17/2。"
      }
    }
  },
  {
    "number": 7,
    "answer": "30",
    "tags": [
      "coordinate-geometry",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 삼각형 PQR의 꼭짓점은 P(−2, 1), Q(6, 5), R(3, −4)이다. 삼각형 PQR의 넓이를 구하여라.",
        "hint": "한 꼭짓점을 기준으로 두 변의 방향벡터를 만들고, 그 벡터들이 만드는 평행사변형 넓이의 절반을 생각해 보세요.",
        "working": "1. P를 기준으로 하면 PQ = (8, 4), PR = (5, −5)이다.\n2. 두 벡터가 만드는 평행사변형의 넓이는 |8(−5) − 4·5| = 60이므로 삼각형의 넓이는 30이다.\n3. 독립적으로 확인하자. 직선 QR은 y = 3x − 13이고, P에서 QR에 내린 수선의 발은 H = (4, −1)이다. 따라서 QR = 3√10, PH = 2√10이다.\n4. 밑변과 높이로 계산하면 넓이는 1/2 × 3√10 × 2√10 = 30이므로 답은 30이다."
      },
      "en": {
        "prompt": "In the coordinate plane, triangle PQR has vertices P(−2, 1), Q(6, 5), and R(3, −4). Find the area of triangle PQR.",
        "hint": "Form two side vectors from one vertex, then use half the area of the parallelogram they span.",
        "working": "1. Taking P as the reference point gives PQ = (8, 4) and PR = (5, −5).\n2. The parallelogram spanned by these vectors has area |8(−5) − 4·5| = 60, so the triangle has area 30.\n3. Check independently: line QR is y = 3x − 13, and the perpendicular from P meets it at H = (4, −1). Thus QR = 3√10 and PH = 2√10.\n4. The base-height calculation gives area 1/2 × 3√10 × 2√10 = 30, confirming the answer."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，三角形 PQR 的顶点为 P(−2, 1)、Q(6, 5) 和 R(3, −4)。求三角形 PQR 的面积。",
        "hint": "以一个顶点为起点写出两条边的向量，再取它们张成的平行四边形面积的一半。",
        "working": "1. 以 P 为起点，向量 PQ = (8, 4)，PR = (5, −5)。\n2. 这两个向量张成的平行四边形面积为 |8(−5) − 4·5| = 60，所以三角形面积为30。\n3. 独立核验：直线 QR 的方程是 y = 3x − 13，从 P 向 QR 作垂线，垂足为 H = (4, −1)。因此 QR = 3√10，PH = 2√10。\n4. 用底乘高再除以2，得面积 1/2 × 3√10 × 2√10 = 30，答案确为30。"
      }
    }
  },
  {
    "number": 8,
    "answer": "11",
    "tags": [
      "transformation",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "정14각형의 꼭짓점을 시계 방향으로 1부터 14까지 차례로 표시했다. 꼭짓점 1과 8을 지나는 직선에 대하여 정14각형을 대칭이동할 때, 꼭짓점 5의 상은 몇 번 꼭짓점인가?",
        "hint": "대칭축 위의 꼭짓점은 그대로 있고, 축 양쪽의 꼭짓점은 서로 같은 수의 변만큼 떨어져 있는 점과 대응합니다.",
        "working": "1. 꼭짓점 1과 8을 지나는 직선은 정14각형의 대칭축이므로 두 꼭짓점은 고정되고 축의 양쪽은 서로 바뀐다.\n2. 꼭짓점 5는 1에서 시계 방향으로 네 변 떨어져 있다. 대칭이동한 점은 1에서 반시계 방향으로 네 변 떨어져 있는 꼭짓점 11이다.\n3. 따라서 꼭짓점 5의 상은 꼭짓점 11이다.\n4. 확인: 꼭짓점 11도 1에서 네 변 떨어져 있으므로 반사하면 다시 5로 돌아온다."
      },
      "en": {
        "prompt": "The vertices of a regular 14-gon are labeled 1 through 14 in clockwise order. Reflect the polygon across the line through vertices 1 and 8. Which vertex is the image of vertex 5?",
        "hint": "The reflection fixes the vertices on its axis and pairs vertices the same number of edges away on opposite sides.",
        "working": "1. The line through vertices 1 and 8 is an axis of symmetry, so those two vertices stay fixed and the two sides of the axis are exchanged.\n2. Vertex 5 is four edges clockwise from vertex 1. Its image is four edges counterclockwise from vertex 1, which is vertex 11.\n3. Therefore the image of vertex 5 is vertex 11.\n4. Check: vertex 11 is also four edges from vertex 1 on the opposite side, and reflecting it again returns vertex 5."
      },
      "zh-Hans": {
        "prompt": "一个正十四边形的顶点按顺时针方向依次标为1至14。将它沿经过顶点1和8的直线作轴对称变换，顶点5的像是哪个顶点？",
        "hint": "对称轴上的顶点保持不动；轴两侧距离相同的顶点会互相对应。",
        "working": "1. 经过顶点1和8的直线是正十四边形的对称轴，这两个顶点保持不动，轴两侧互换。\n2. 顶点5距顶点1沿顺时针方向有四条边。它的像距顶点1沿逆时针方向也有四条边，因此是顶点11。\n3. 所以顶点5的像是顶点11。\n4. 检验：顶点11也在顶点1另一侧相隔四条边的位置，再反射一次会回到顶点5。"
      }
    }
  },
  {
    "number": 9,
    "answer": "10",
    "tags": [
      "factorial",
      "divisibility",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "2⁸ × 3⁴ × 5²이 n!을 나누는 가장 작은 양의 정수 n은 얼마인가?",
        "hint": "각 소수 p에 대해 n!의 인수 중 p, p², 그보다 높은 p의 거듭제곱의 배수가 몇 개인지 세어 보세요.",
        "working": "1. n!에서 소수 p의 지수는 ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ⋯이다.\n2. 9!에서 2, 3, 5의 지수는 각각 4 + 2 + 1 = 7, 3 + 1 = 4, 1이다. 따라서 9!은 필요한 2⁸과 5²를 포함하지 않는다.\n3. 10!에서 세 소수의 지수는 각각 5 + 2 + 1 = 8, 3 + 1 = 4, 2이다. 따라서 10!은 2⁸ × 3⁴ × 5²로 나누어떨어진다.\n4. n < 10이면 n!은 9!의 약수이므로 조건을 만족할 수 없다. 따라서 가장 작은 n은 10이다.\n5. 확인: 10! = 9! × 10이므로 소인수 지수는 (7, 4, 1)에서 (8, 4, 2)로 바뀐다."
      },
      "en": {
        "prompt": "What is the least positive integer n for which 2⁸ × 3⁴ × 5² divides n!?",
        "hint": "For each prime p, count the multiples of p, p², and higher powers of p among the factors of n!.",
        "working": "1. The exponent of a prime p in n! is ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ⋯.\n2. In 9!, the exponents of 2, 3, and 5 are 4 + 2 + 1 = 7, 3 + 1 = 4, and 1. So 9! lacks the required 2⁸ and 5².\n3. In 10!, those exponents are 5 + 2 + 1 = 8, 3 + 1 = 4, and 2. Thus 10! is divisible by 2⁸ × 3⁴ × 5².\n4. If n < 10, then n! divides 9!, so it cannot meet the required exponents. Hence the least n is 10.\n5. Check: 10! = 9! × 10, so the prime exponents change from (7, 4, 1) to (8, 4, 2)."
      },
      "zh-Hans": {
        "prompt": "满足 2⁸ × 3⁴ × 5² 能整除 n! 的最小正整数 n 是多少？",
        "hint": "对每个质数 p，统计 n! 的因数中有多少个是 p、p² 及更高次幂的倍数。",
        "working": "1. 在 n! 中，质数 p 的指数为 ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ⋯。\n2. 在 9! 中，2、3、5 的指数分别是 4 + 2 + 1 = 7、3 + 1 = 4 和1。因此 9! 缺少所需的 2⁸ 和 5²。\n3. 在 10! 中，这三个质数的指数分别是 5 + 2 + 1 = 8、3 + 1 = 4 和2，所以 10! 能被 2⁸ × 3⁴ × 5² 整除。\n4. 若 n < 10，则 n! 是 9! 的因数，不可能达到所需指数。因此最小的 n 是10。\n5. 检验：10! = 9! × 10，质因数指数由 (7, 4, 1) 变为 (8, 4, 2)。"
      }
    }
  },
  {
    "number": 10,
    "answer": "4",
    "tags": [
      "greatest-common-divisor",
      "counting-intersections"
    ],
    "version": {
      "ko": {
        "prompt": "같은 원둘레에 점을 균등하게 배치한 두 패턴이 있다. 한 패턴에는 점이 20개, 다른 패턴에는 28개 있으며, 두 패턴 모두 원의 맨 위 점을 공유한다. 두 패턴의 점이 겹치는 원 위의 위치는 모두 몇 곳인가?",
        "hint": "원 한 바퀴를 1로 나타내고, 두 패턴의 간격에 모두 맞는 위치를 분수로 찾아보세요.",
        "working": "1. 공통인 맨 위 점에서 시계 방향으로 잰 위치를 원둘레의 비율 t라 하자. 공통 위치라면 어떤 정수 a, b에 대해 t = a/20 = b/28이다.\n2. 양변을 정리하면 7a = 5b이다. 5와 7은 서로소이므로 a = 5r, b = 7r이고, 따라서 t = r/4이다.\n3. 한 바퀴 안에서 r은 0, 1, 2, 3이므로 서로 다른 공통 위치는 네 곳이다. 이는 gcd(20, 28) = 4와 일치한다.\n4. 확인: 각 공통 위치는 원둘레의 0, 1/4, 1/2, 3/4 지점이다. 각 지점은 첫 패턴에서 5칸씩, 둘째 패턴에서 7칸씩 이동해 도달할 수 있다."
      },
      "en": {
        "prompt": "Two patterns of equally spaced dots lie on the same circle. One pattern has 20 dots and the other has 28, and both have a dot at the top of the circle. How many positions on the circle have a dot from both patterns?",
        "hint": "Represent a position as a fraction of one full circumference, then find the fractions that fit both patterns.",
        "working": "1. Let t be a position measured clockwise from the shared top dot as a fraction of one full circumference. A shared position satisfies t = a/20 = b/28 for integers a and b.\n2. Cross-multiplying gives 7a = 5b. Since 5 and 7 are coprime, a = 5r and b = 7r, so t = r/4.\n3. In one full turn, r can be 0, 1, 2, or 3, giving four distinct shared positions, consistent with gcd(20, 28) = 4.\n4. Check: the shared positions are at 0, 1/4, 1/2, and 3/4 of the circumference. Each is reached by 5 intervals in the 20-dot pattern and 7 intervals in the 28-dot pattern."
      },
      "zh-Hans": {
        "prompt": "同一个圆周上有两组等间距的点，一组有20个点，另一组有28个点；两组都在圆的最高点放有一个点。圆周上有多少个位置同时落有两组的点？",
        "hint": "把圆周上的位置表示为整周的分数，再找出同时符合两组间距的分数。",
        "working": "1. 从共同的最高点沿顺时针方向计量位置，令 t 表示该位置占整周的比例。若某位置同时有两组的点，则存在整数 a、b，使 t = a/20 = b/28。\n2. 交叉相乘得 7a = 5b。由于5和7互质，a = 5r、b = 7r，因此 t = r/4。\n3. 在一整周内，r 可取0、1、2、3，得到四个不同的公共位置，这与 gcd(20, 28) = 4 一致。\n4. 检验：公共位置分别在圆周的0、1/4、1/2、3/4处；从最高点起，它们分别对应第一组的5个间隔和第二组的7个间隔。"
      }
    }
  },
  {
    "number": 11,
    "answer": "27",
    "tags": [
      "prime-factorization",
      "perfect-power",
      "inclusion-exclusion"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 500까지의 양의 정수 중 완전제곱수이거나 완전세제곱수인 수는 몇 개인가?",
        "hint": "소인수분해의 지수로 두 종류에 모두 속하는 수를 알아낸 뒤, 겹쳐 센 수를 한 번 빼자.",
        "working": "1. 완전제곱수의 소인수 지수는 모두 짝수이고, 완전세제곱수의 지수는 모두 3의 배수이다. 22²=484≤500<529=23²이므로 완전제곱수는 22개이고, 7³=343≤500<512=8³이므로 완전세제곱수는 7개이다.\n2. 두 조건을 모두 만족하려면 모든 소인수 지수가 6의 배수여야 한다. 1⁶과 2⁶은 500 이하이고 3⁶=729>500이므로 겹치는 수는 2개이다.\n3. 포함-배제 원리에 따라 22+7−2=27이다. 경계도 확인하면 다음 제곱수 23²과 다음 세제곱수 8³은 모두 500을 넘는다."
      },
      "en": {
        "prompt": "How many positive integers from 1 through 500, inclusive, are perfect squares or perfect cubes?",
        "hint": "Use prime-factor exponents to identify the numbers in both groups, then avoid counting those twice.",
        "working": "1. A perfect square has only even prime exponents, and a perfect cube has exponents divisible by 3. Since 22²=484≤500<529=23², there are 22 squares; since 7³=343≤500<512=8³, there are 7 cubes.\n2. To be both, every prime exponent must be divisible by 6. The sixth powers 1⁶ and 2⁶ are at most 500, while 3⁶=729>500, so there are 2 overlaps.\n3. By inclusion-exclusion, the count is 22+7−2=27. As a boundary check, the next square, 23², and the next cube, 8³, both exceed 500."
      },
      "zh-Hans": {
        "prompt": "从1到500（含两端）的正整数中，有多少个是完全平方数或完全立方数？",
        "hint": "用质因数分解中的指数找出同时属于两类的数，再避免重复计数。",
        "working": "1. 完全平方数的质因数指数都是偶数，完全立方数的指数都是3的倍数。因为 22²=484≤500<529=23²，所以有22个完全平方数；因为 7³=343≤500<512=8³，所以有7个完全立方数。\n2. 同时满足两种条件时，每个质因数的指数都必须是6的倍数。1⁶和2⁶不超过500，而3⁶=729>500，因此两类共有2个数重合。\n3. 用容斥原理，所求个数为 22+7−2=27。再检查边界：下一个完全平方数23²和下一个完全立方数8³都超过500。"
      }
    }
  },
  {
    "number": 12,
    "answer": "22",
    "tags": [
      "mean",
      "median-data",
      "mode"
    ],
    "version": {
      "ko": {
        "prompt": "자료 목록은 정수 7개로 이루어져 있다. 그중 여섯 값은 5, 8, 11, 11, 14, 18이고, 전체 평균은 12이다. 이 자료의 중앙값과 최빈값의 합을 구하여라.",
        "hint": "평균으로 빠진 값을 먼저 구한 뒤, 자료를 크기순으로 배열해 보자.",
        "working": "1. 일곱 값의 합은 7×12=84이다. 알려진 여섯 값의 합은 67이므로 빠진 값은 84−67=17이다.\n2. 정렬하면 5, 8, 11, 11, 14, 17, 18이다. 가운데 네 번째 값이 11이고, 11은 두 번 나오며 나머지 값은 한 번씩 나오므로 최빈값도 11이다.\n3. 확인하면 전체 합은 84라 평균이 12이고, 11만 두 번 나타난다. 따라서 중앙값과 최빈값은 각각 11, 11이다. 두 값의 합은 22이다."
      },
      "en": {
        "prompt": "A data set has seven integers. Six of them are 5, 8, 11, 11, 14, and 18, and the mean of all seven values is 12. Find the sum of the median and the mode.",
        "hint": "Use the mean to find the missing value, then arrange all the values from least to greatest.",
        "working": "1. The sum of the seven values is 7×12=84. The six known values sum to 67, so the missing value is 84−67=17.\n2. In order, the values are 5, 8, 11, 11, 14, 17, 18. The fourth value is 11, and 11 occurs twice while every other value occurs once, so the mode is also 11.\n3. Check that the completed list sums to 84, giving mean 12, and that 11 is the only repeated value. The median and mode are 11 and 11. Their sum is 22."
      },
      "zh-Hans": {
        "prompt": "一组数据共含7个整数，其中六个是5、8、11、11、14和18，全部数据的平均数是12。求这组数据的中位数与众数之和。",
        "hint": "先用平均数求出缺少的数，再把所有数据从小到大排列。",
        "working": "1. 七个数的总和是 7×12=84。已知六个数的和是67，所以缺少的数是 84−67=17。\n2. 从小到大排列为 5、8、11、11、14、17、18。第四个数是11；11出现两次，其他数各出现一次，所以众数也是11。\n3. 检查完整数据的总和确为84，因此平均数是12；并且只有11重复出现。中位数和众数依次为11、11。 两者之和为 22。"
      }
    }
  },
  {
    "number": 13,
    "answer": "71",
    "tags": [
      "inscribed-angle",
      "angle-chasing",
      "isosceles-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "한 원 위의 서로 다른 네 점 B, A, D, C가 원주를 따라 이 순서로 놓여 있다. AB=AC이고 ∠BDC=38°일 때, ∠ABC의 크기를 구하여라.",
        "hint": "같은 현 BC를 보는 두 원주각을 먼저 비교한 뒤, 삼각형 ABC의 밑각을 살펴보자.",
        "working": "1. A와 D는 현 BC의 같은 쪽에 있으므로 같은 현 BC를 보는 원주각은 같다. 따라서 ∠BAC=∠BDC=38°이다.\n2. AB=AC이므로 삼각형 ABC는 꼭짓점이 A인 이등변삼각형이고, 두 밑각은 같다. 각 밑각의 크기를 x라 하면 38°+2x=180°이므로 x=71°이다.\n3. 확인하면 38°+71°+71°=180°이고 두 밑각도 같다. 따라서 ∠ABC=71°이다."
      },
      "en": {
        "prompt": "Four distinct points B, A, D, C lie on a circle in that order around the circle. If AB=AC and ∠BDC=38°, find the measure of ∠ABC.",
        "hint": "First compare the inscribed angles that subtend chord BC, then use the base angles of triangle ABC.",
        "working": "1. A and D lie on the same side of chord BC, so the inscribed angles subtending BC are equal. Thus ∠BAC=∠BDC=38°.\n2. Since AB=AC, triangle ABC is isosceles with vertex at A, so its two base angles are equal. If each is x, then 38°+2x=180°, giving x=71°.\n3. Check that 38°+71°+71°=180° and that the two base angles match. Therefore ∠ABC=71°."
      },
      "zh-Hans": {
        "prompt": "圆上四个不同的点 B、A、D、C 按此顺序排列。已知 AB=AC 且 ∠BDC=38°，求 ∠ABC 的度数。",
        "hint": "先比较所对弦都是 BC 的两个圆周角，再利用三角形 ABC 的底角关系。",
        "working": "1. A、D 位于弦 BC 的同一侧，所以所对弦 BC 的圆周角相等。因此 ∠BAC=∠BDC=38°。\n2. 因为 AB=AC，三角形 ABC 是顶角在 A 的等腰三角形，两个底角相等。设每个底角为 x，则 38°+2x=180°，所以 x=71°。\n3. 检查 38°+71°+71°=180°，且两个底角相等。因此 ∠ABC=71°。"
      }
    }
  },
  {
    "number": 14,
    "answer": "17",
    "tags": [
      "counting-intersections",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "평면 위의 서로 다른 일곱 직선이 있다. 그중 세 직선은 서로 평행하고, 이와 다른 두 직선도 서로 평행하지만 앞의 세 직선과는 평행하지 않다. 나머지 두 직선은 앞의 다섯 직선 중 어느 것과도, 서로끼리도 평행하지 않다. 한 점에서 세 직선이 만나지 않을 때, 서로 다른 교점은 모두 몇 개인가?",
        "hint": "평행한 직선끼리의 쌍과 서로 다른 평행 묶음 사이의 쌍을 나누어 세자.",
        "working": "1. 세 직선 묶음과 두 직선 묶음 사이에는 3×2=6쌍의 교차가 있다. 세 직선 묶음과 나머지 두 직선 사이에는 6쌍, 두 직선 묶음과 나머지 두 직선 사이에는 4쌍이 있다. 나머지 두 직선끼리도 1쌍이 만나므로 합계는 17쌍이다.\n2. 같은 묶음 안의 평행한 직선은 만나지 않는다. 세 직선이 한 점에서 만나지 않으므로 서로 다른 두 직선 쌍에서 나온 교점은 중복되지 않는다.\n3. 다른 방법으로 확인하면, 전체 직선 쌍은 7×6÷2=21쌍이고 평행한 쌍은 3쌍+1쌍=4쌍이다. 따라서 교점은 21−4=17개이다."
      },
      "en": {
        "prompt": "Seven distinct lines lie in a plane. Three are mutually parallel, and a separate pair is parallel to each other but not to the first three. The other two lines are parallel to none of the first five or to each other. No three lines pass through the same point. How many distinct intersection points are there?",
        "hint": "Count pairs from the different parallel groups separately, and exclude pairs within a parallel group.",
        "working": "1. The group of three and the group of two form 3×2=6 intersecting pairs. The group of three with the other two gives 6 pairs, the group of two with the other two gives 4, and the last two form 1 pair. That totals 17 pairs.\n2. Lines within either parallel group do not meet. Since no three lines pass through one point, each intersecting pair gives a distinct point.\n3. As a check, all seven lines form 7×6÷2=21 pairs, of which 3+1=4 are parallel pairs. Thus there are 21−4=17 intersection points."
      },
      "zh-Hans": {
        "prompt": "平面上有7条互不相同的直线。其中3条互相平行；另外2条互相平行，但与前3条不平行。剩下的2条都不与前5条中的任何一条平行，也不互相平行。没有三条直线交于同一点。共有多少个不同的交点？",
        "hint": "分别统计不同平行组之间的直线对，并排除同一平行组内的直线对。",
        "working": "1. 三条线的一组与两条线的一组之间有 3×2=6 对相交直线。三条线的一组与其余两条之间有6对；两条线的一组与其余两条之间有4对；最后两条之间有1对。共17对。\n2. 同一平行组内的直线不相交。又因为没有三条直线交于同一点，每一对相交直线对应一个不同的交点。\n3. 另作检验：7条直线共有 7×6÷2=21 对，其中平行的有3+1=4对。因此交点数为 21−4=17。"
      }
    }
  },
  {
    "number": 15,
    "answer": "198",
    "tags": [
      "recursion",
      "arithmetic-sequence",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "주간 지수는 1주 차에 8이고, 매주 6씩 증가한다. n주 차의 지수를 aₙ이라 하자. 보고서에서 Rₙ=2aₙ+aₙ₊₂로 정의할 때, R₁₀의 값을 구하여라.",
        "hint": "점화식으로부터 일반항을 쓴 다음, 보고서 식에 필요한 두 항을 대입해 보자.",
        "working": "1. a₁=8이고 매번 6씩 증가하므로 등차수열의 일반항은 aₙ=8+6(n−1)이다.\n2. a₁₀=8+6×9=62이고 a₁₂=8+6×11=74이다. 따라서 R₁₀=2×62+74=198이다.\n3. 확인하면 a₁₂는 a₁₀에서 두 번 6씩 증가한 값이므로 a₁₂=a₁₀+12이다. 따라서 R₁₀=3×62+12=198으로 같은 값이 나온다."
      },
      "en": {
        "prompt": "A weekly index is 8 in week 1 and increases by 6 each week. Let aₙ be its value in week n. A report defines Rₙ=2aₙ+aₙ₊₂. What is R₁₀?",
        "hint": "Write a formula for the nth term from the recursive rule, then substitute the two needed terms into the report expression.",
        "working": "1. Since a₁=8 and each term increases by 6, the arithmetic-sequence formula is aₙ=8+6(n−1).\n2. We have a₁₀=8+6×9=62 and a₁₂=8+6×11=74. Therefore R₁₀=2×62+74=198.\n3. Check using the recurrence: a₁₂ is two increases of 6 after a₁₀, so a₁₂=a₁₀+12. Then R₁₀=3×62+12=198, confirming the result."
      },
      "zh-Hans": {
        "prompt": "某周指数在第1周为8，之后每周增加6。设第 n 周的指数为 aₙ。报告定义 Rₙ=2aₙ+aₙ₊₂，求 R₁₀。",
        "hint": "先根据递推关系写出通项，再把报告公式所需的两项代入。",
        "working": "1. a₁=8，且每一项增加6，所以这个等差数列的通项为 aₙ=8+6(n−1)。\n2. a₁₀=8+6×9=62，a₁₂=8+6×11=74。因此 R₁₀=2×62+74=198。\n3. 用递推关系检验：从 a₁₀ 到 a₁₂ 增加两次6，所以 a₁₂=a₁₀+12。于是 R₁₀=3×62+12=198，与前面的结果一致。"
      }
    }
  },
  {
    "number": 16,
    "answer": "108",
    "tags": [
      "circle-area",
      "equilateral-triangle",
      "tangent-circles"
    ],
    "version": {
      "ko": {
        "prompt": "크기가 같은 원형 컵받침 세 개가 서로 외접해 있다. 세 원의 중심이 이루는 정삼각형의 넓이는 36√3 cm²이다. 세 원의 넓이의 합이 aπ cm²일 때 a를 구하여라.",
        "hint": "중심 삼각형의 한 변과 원의 반지름 사이의 관계를 먼저 구한 뒤, 정삼각형의 넓이 공식을 사용하세요.",
        "working": "1. 중심 삼각형의 한 변을 s라 두면 (√3/4)s² = 36√3이므로 s² = 144, s = 12입니다.\n2. 외접하는 같은 크기의 두 원은 중심 사이 거리가 지름 2r이므로 2r = 12, r = 6입니다.\n3. 세 원의 넓이 합은 3πr² = 3π × 6² = 108π cm²입니다.\n4. 확인: 반지름 6인 원 두 개의 중심 거리는 12이고, 변이 12인 정삼각형의 넓이는 (√3/4) × 12² = 36√3 cm²로 조건과 맞습니다. 따라서 a=108이다."
      },
      "en": {
        "prompt": "Three congruent circular coasters are arranged so that every pair is externally tangent. The centers of the circles form an equilateral triangle with area 36√3 cm². If the sum of their areas is aπ cm², find a.",
        "hint": "First relate a side of the triangle of centers to a circle's radius, then use the equilateral-triangle area formula.",
        "working": "1. Let s be the side length of the triangle of centers. (√3/4)s² = 36√3, so s² = 144 and s = 12.\n2. The centers of two externally tangent congruent circles are one diameter apart, so 2r = 12 and r = 6.\n3. The total circle area is 3πr² = 3π × 6² = 108π cm².\n4. Check: radius 6 gives center distance 12, and an equilateral triangle of side 12 has area (√3/4) × 12² = 36√3 cm², as given. Therefore a=108."
      },
      "zh-Hans": {
        "prompt": "三个大小相同的圆形杯垫两两外切。三个圆心构成的等边三角形面积为36√3平方厘米。若三个圆的面积总和为 aπ 平方厘米，求 a。",
        "hint": "先求圆心三角形的边长与圆半径之间的关系，再使用等边三角形的面积公式。",
        "working": "1. 设圆心三角形的边长为s，则(√3/4)s² = 36√3，所以s² = 144，s = 12。\n2. 两个相同且外切的圆，其圆心距等于直径2r。因此2r = 12，r = 6。\n3. 三个圆的面积总和为3πr² = 3π × 6² = 108π平方厘米。\n4. 检查：半径为6时，圆心距为12；边长为12的等边三角形面积是(√3/4) × 12² = 36√3平方厘米，与题设一致。 因此 a=108。"
      }
    }
  },
  {
    "number": 17,
    "answer": "3360",
    "tags": [
      "multiset-permutations",
      "bijection"
    ],
    "version": {
      "ko": {
        "prompt": "8칸 조명판을 호박색 불빛 3개, 파란색 불빛 2개, 그리고 서로 다른 초록색·보라색·흰색 불빛 하나씩으로 채운다. 같은 색 불빛끼리는 서로 구별하지 않을 때, 만들 수 있는 서로 다른 배열은 몇 가지인가?",
        "hint": "먼저 반복되는 두 색의 위치를 정하고, 나머지 칸에 들어갈 불빛을 생각해 보세요.",
        "working": "1. 한 배열을 호박색이 놓인 3개 위치, 남은 칸 중 파란색이 놓인 2개 위치, 마지막 3색의 순서로 나타냅니다. 이 정보로 배열이 정확히 하나 정해지므로 일대일 대응입니다.\n2. 각 선택은 C(8, 3) = 56가지, C(5, 2) = 10가지, 마지막 세 불빛의 순서 3! = 6가지입니다.\n3. 따라서 배열 수는 56 × 10 × 6 = 3360가지입니다.\n4. 확인: 8개의 불빛을 모두 구별한다고 세면 8!가지이고, 같은 호박색 3개의 순서 3!가지와 파란색 2개의 순서 2!가 중복이므로 8!/(3!2!) = 40320/12 = 3360입니다."
      },
      "en": {
        "prompt": "An 8-position light panel is filled with three identical amber lights, two identical blue lights, and one each of three distinct lights: green, violet, and white. Lights of the same color are indistinguishable. How many distinct sequences can be displayed?",
        "hint": "Choose the positions of the two repeated colors first, then consider what fills the remaining positions.",
        "working": "1. Encode a sequence by the 3 positions for amber, the 2 blue positions among the remaining slots, and the order of the final three colors. This encoding is one-to-one because each such choice determines exactly one sequence.\n2. The choices number C(8, 3) = 56, C(5, 2) = 10, and 3! = 6, respectively.\n3. Thus there are 56 × 10 × 6 = 3360 sequences.\n4. Check: If all lights were distinct there would be 8! arrangements; each sequence is counted 3! × 2! times by swapping identical amber and blue lights. Hence 8!/(3!2!) = 40320/12 = 3360."
      },
      "zh-Hans": {
        "prompt": "一条有8个位置的灯带要按顺序排入3盏相同的琥珀色灯、2盏相同的蓝色灯，以及各一盏互不相同的绿色、紫色和白色灯。同色灯彼此不作区分。共有多少种不同的排列？",
        "hint": "先确定两种重复颜色所占的位置，再考虑剩余位置上的灯如何排列。",
        "working": "1. 用琥珀色灯所占的3个位置、剩余位置中蓝色灯所占的2个位置，以及最后三种颜色的顺序来表示一个排列。这样的表示与排列一一对应，因为每组选择都唯一确定一个排列。\n2. 这三步分别有C(8, 3) = 56种、C(5, 2) = 10种和3! = 6种选择。\n3. 因此排列数为56 × 10 × 6 = 3360。\n4. 检查：若把所有灯都视为不同，共有8!种排法；交换3盏相同的琥珀色灯和2盏相同的蓝色灯会造成3! × 2!倍重复。因此8!/(3!2!) = 40320/12 = 3360。"
      }
    }
  },
  {
    "number": 18,
    "answer": "3/8",
    "tags": [
      "number-base",
      "repeating-decimal",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "어떤 수의 7진법 표기가 0.(24)₇이다. 괄호 안의 두 자리 숫자 블록 24가 소수점 뒤에서 끝없이 반복된다는 뜻이다. 이 수를 기약분수로 나타내시오.",
        "hint": "반복되는 한 블록의 값을 분수로 나타낸 뒤, 각 블록의 값이 이루는 등비급수를 생각하세요.",
        "working": "1. 7진법의 블록 24는 2 × 7 + 4 = 18이므로 첫 블록의 값은 18/7² = 18/49입니다.\n2. 둘째 블록부터는 각각 18/49², 18/49³, …이므로 전체 합은 18/49 + 18/49² + 18/49³ + …입니다. 공비는 1/49입니다.\n3. 합은 (18/49)/(1 − 1/49) = 18/48 = 3/8입니다.\n4. 확인: 49 × 3/8 = 18 + 3/8이고, 18은 7진법으로 24입니다. 두 자리를 옮겨도 같은 소수 부분이 남으므로 블록 24가 반복됩니다."
      },
      "en": {
        "prompt": "A number has the base-7 expansion 0.(24)₇, where the block 24 in parentheses repeats forever after the radix point. Express the number as a reduced fraction.",
        "hint": "Write one repeating block as a fraction, then view the block values as a geometric series.",
        "working": "1. The base-7 block 24 has value 2 × 7 + 4 = 18, so its first contribution is 18/7² = 18/49.\n2. The next blocks contribute 18/49², 18/49³, … because each block is two places farther right. The common ratio is 1/49.\n3. The sum is (18/49)/(1 − 1/49) = 18/48 = 3/8.\n4. Check: 49 × 3/8 = 18 + 3/8, and 18 is 24 in base 7. Shifting two base-7 places leaves the same fractional part, confirming the repeating block."
      },
      "zh-Hans": {
        "prompt": "一个数的七进制表示为0.(24)₇，括号中的数字块24在小数点后无限重复。将这个数写成最简分数。",
        "hint": "先把一个重复数字块写成分数，再把各块的数值看作等比数列求和。",
        "working": "1. 七进制数字块24的数值是2 × 7 + 4 = 18，所以第一块贡献18/7² = 18/49。\n2. 后续数字块分别贡献18/49²、18/49³、……，因为每一块都向右移动两位，公比为1/49。\n3. 总和为(18/49)/(1 − 1/49) = 18/48 = 3/8。\n4. 检查：49 × 3/8 = 18 + 3/8，而18写成七进制是24。小数点右移两位后小数部分仍为3/8，因此数字块24确实重复。"
      }
    }
  },
  {
    "number": 19,
    "answer": "783",
    "tags": [
      "difference-of-squares",
      "optimization",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "x와 y는 x > y인 양의 정수이고 x + y = 29이다. x² − y²가 가질 수 있는 최댓값은 얼마인가?",
        "hint": "제곱의 차를 인수분해하고, 합이 고정된 조건을 이용해 차이의 범위를 살펴보세요.",
        "working": "1. x² − y² = (x − y)(x + y)이므로 x + y = 29를 대입하면 구할 값은 29(x − y)입니다.\n2. x − y = 29 − 2y는 양의 홀수이고, y ≥ 1이므로 x − y ≤ 27입니다.\n3. y = 1, x = 28일 때 차이는 27이므로 최댓값은 29 × 27 = 783입니다.\n4. 확인: 28² − 1² = 784 − 1 = 783입니다. y ≥ 2이면 x − y ≤ 25이므로 그보다 큰 값은 나올 수 없습니다."
      },
      "en": {
        "prompt": "The positive integers x and y satisfy x > y and x + y = 29. What is the greatest possible value of x² − y²?",
        "hint": "Factor the difference of squares and use the fixed sum to bound the difference of the two integers.",
        "working": "1. Since x² − y² = (x − y)(x + y), substituting x + y = 29 makes the target 29(x − y).\n2. We have x − y = 29 − 2y, a positive odd integer. Since y ≥ 1, x − y ≤ 27.\n3. The bound is attained at y = 1, x = 28, so the maximum is 29 × 27 = 783.\n4. Check: 28² − 1² = 784 − 1 = 783. If y ≥ 2, then x − y ≤ 25, so no larger value is possible."
      },
      "zh-Hans": {
        "prompt": "正整数x、y满足x > y且x + y = 29。x² − y²的最大可能值是多少？",
        "hint": "先因式分解平方差，再利用两数之和固定来限制它们的差。",
        "working": "1. 因为x² − y² = (x − y)(x + y)，代入x + y = 29后，所求值为29(x − y)。\n2. x − y = 29 − 2y，是正奇数。又因为y ≥ 1，所以x − y ≤ 27。\n3. 当y = 1、x = 28时，差达到27，因此最大值为29 × 27 = 783。\n4. 检查：28² − 1² = 784 − 1 = 783。当y ≥ 2时，x − y ≤ 25，所以不可能得到更大的值。"
      }
    }
  },
  {
    "number": 20,
    "answer": "40/81",
    "tags": [
      "parity",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 회전판에는 크기가 같은 9개 구역이 있고, 각 구역에는 8부터 16까지의 정수가 하나씩 적혀 있다. 회전판을 서로 독립적으로 두 번 돌릴 때, 두 수의 합이 홀수일 확률은 얼마인가?",
        "hint": "숫자를 홀수와 짝수로 나눈 뒤, 홀수 합을 만드는 순서쌍을 세어 보세요.",
        "working": "1. 8부터 16까지에는 짝수가 5개, 홀수가 4개 있습니다.\n2. 합이 홀수가 되려면 한 번은 짝수, 다른 한 번은 홀수여야 합니다. 순서가 있으므로 유리한 결과는 5 × 4 + 4 × 5 = 40가지입니다.\n3. 독립적으로 두 번 돌리므로 전체 순서쌍은 9 × 9 = 81가지이고, 확률은 40/81입니다.\n4. 확인: 합이 짝수인 경우는 두 번 모두 짝수이거나 두 번 모두 홀수로, 5² + 4² = 41가지입니다. 따라서 홀수 합인 경우는 81 − 41 = 40가지입니다."
      },
      "en": {
        "prompt": "A fair spinner has nine equal sectors labeled with the integers 8 through 16, one per sector. It is spun twice independently. What is the probability that the sum of the two numbers is odd?",
        "hint": "Separate the labels into odd and even numbers, then count the ordered outcomes that produce an odd sum.",
        "working": "1. Among 8 through 16 there are 5 even labels and 4 odd labels.\n2. An odd sum requires one even result and one odd result. Since the two spins are ordered, there are 5 × 4 + 4 × 5 = 40 favorable outcomes.\n3. The independent spins give 9 × 9 = 81 equally likely ordered outcomes, so the probability is 40/81.\n4. Check by complement: an even sum occurs when both results are even or both are odd, giving 5² + 4² = 41 outcomes. Thus 81 − 41 = 40 outcomes have odd sum."
      },
      "zh-Hans": {
        "prompt": "一个公平转盘有9个大小相同的扇区，分别标有整数8至16，每个数各出现一次。独立转动两次，求两次所得数字之和为奇数的概率。",
        "hint": "把标号分成奇数和偶数，再数出能得到奇数和的有序结果。",
        "working": "1. 8至16中有5个偶数标号和4个奇数标号。\n2. 和为奇数时，两个结果必须一奇一偶。由于两次转动有先后，符合条件的结果有5 × 4 + 4 × 5 = 40种。\n3. 两次独立转动共有9 × 9 = 81种等可能的有序结果，因此概率为40/81。\n4. 用补集检查：和为偶数时，两次都为偶数或两次都为奇数，共有5² + 4² = 41种。因此奇数和有81 − 41 = 40种。"
      }
    }
  },
  {
    "number": 21,
    "answer": "144",
    "tags": [
      "sphere",
      "incircle-incenter-and-inradius",
      "pythagorean-theorem",
      "kite"
    ],
    "version": {
      "ko": {
        "prompt": "볼록한 연꼴 KLMN의 대각선 KM과 LN은 O에서 수직으로 만나고, KM은 연꼴의 대칭축이다. KO=5, OM=9, LO=NO=12이다. I를 연꼴의 내심, r을 내접원의 반지름이라 하자. 반지름이 r인 구의 겉넓이가 aπ일 때 a를 구하여라.",
        "hint": "피타고라스 정리로 연꼴의 변과 반둘레를 구한 다음, 넓이와 내접원의 반지름 사이의 관계를 이용하세요.",
        "working": "1. 피타고라스 정리에 따라 KL=KN=√(5²+12²)=13, LM=MN=√(9²+12²)=15이다. 따라서 반둘레는 28이고, 대각선 길이는 14와 24이므로 연꼴의 넓이는 (14×24)/2=168이다.\n2. 연꼴의 넓이는 내접원의 반지름과 반둘레의 곱이므로 r=168/28=6이다.\n3. 구의 겉넓이는 4πr²=4π×6²=144π이다.\n4. 독립 검산: K=(0,0), O=(5,0), M=(14,0), L=(5,12), N=(5,−12)로 좌표를 놓으면 I=(13/2,0)에서 KL: 12x−5y=0까지의 거리는 |12(13/2)|/13=6이고, LM: 4x+3y−56=0까지의 거리는 |4(13/2)−56|/5=6이다. 대칭에 의해 나머지 두 변까지의 거리도 6이므로 내접원의 반지름과 구의 겉넓이가 일치한다. 따라서 a=144이다."
      },
      "en": {
        "prompt": "A convex kite KLMN has perpendicular diagonals KM and LN that intersect at O. KM is the kite’s axis of symmetry. Suppose KO=5, OM=9, and LO=NO=12. Let I be the incenter of the kite, and let r be the radius of its incircle. A sphere has radius r. If its surface area is aπ, find a.",
        "hint": "Use the Pythagorean theorem to find the kite’s side lengths and semiperimeter, then relate its area to the inradius.",
        "working": "1. By the Pythagorean theorem, KL=KN=√(5²+12²)=13 and LM=MN=√(9²+12²)=15. The semiperimeter is 28. The diagonals have lengths 14 and 24, so the kite’s area is (14×24)/2=168.\n2. The area of a kite with an incircle is its inradius times its semiperimeter, so r=168/28=6.\n3. The sphere’s surface area is 4πr²=4π×6²=144π.\n4. Independent check: Set K=(0,0), O=(5,0), M=(14,0), L=(5,12), and N=(5,−12). The point I=(13/2,0) is 6 units from KL, whose equation is 12x−5y=0, and 6 units from LM, whose equation is 4x+3y−56=0. By symmetry, it is also 6 units from the other two sides, confirming r=6 and the surface area 144π. Therefore a=144."
      },
      "zh-Hans": {
        "prompt": "凸风筝形四边形 KLMN 的对角线 KM 与 LN 垂直相交于 O，且 KM 是它的对称轴。已知 KO=5、OM=9、LO=NO=12。设 I 为这个风筝形的内心，内切圆半径为 r。有一个半径为 r 的球，若它的表面积为 aπ，求 a。",
        "hint": "先用勾股定理求风筝形的边长和半周长，再利用面积与内切圆半径之间的关系。",
        "working": "1. 根据勾股定理，KL=KN=√(5²+12²)=13，LM=MN=√(9²+12²)=15，因此半周长为 28。两条对角线长分别为 14 和 24，所以风筝形的面积是 (14×24)/2=168。\n2. 有内切圆的风筝形，其面积等于内切圆半径乘以半周长，因此 r=168/28=6。\n3. 球的表面积为 4πr²=4π×6²=144π。\n4. 独立检验：设 K=(0,0)、O=(5,0)、M=(14,0)、L=(5,12)、N=(5,−12)。点 I=(13/2,0) 到直线 KL: 12x−5y=0 的距离为 |12(13/2)|/13=6，到直线 LM: 4x+3y−56=0 的距离为 |4(13/2)−56|/5=6。由对称性，它到另外两边的距离也为 6，因此内切圆半径确为 6，球的表面积也确为 144π。 因此 a=144。"
      }
    }
  },
  {
    "number": 22,
    "answer": "2/3",
    "tags": [
      "geometric-probability",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "0≤x≤6, 0≤y≤9인 직사각형 안에서 점 (x,y)를 균일하게 무작위로 고른다. y≤2x+1과 y≤13−x를 모두 만족할 확률을 기약분수로 구하여라.",
        "hint": "두 직선이 만나는 x좌표에서 경우를 나누고, 각 구간에서 조건을 만족하는 영역의 넓이를 구하세요.",
        "working": "1. 두 직선 y=2x+1과 y=13−x는 x=4에서 만난다. 0≤x≤4에서는 더 낮은 경계가 2x+1이고, 4≤x≤6에서는 13−x이다.\n2. 조건을 만족하는 영역의 넓이는 두 사다리꼴 넓이의 합이다: 4(1+9)/2 + 2(9+7)/2 = 20+16=36.\n3. 직사각형의 넓이는 6×9=54이므로 확률은 36/54=2/3이다.\n4. 독립 검산: 조건을 만족하지 않는 영역의 넓이는 왼쪽 부분의 삼각형 넓이 4(8+0)/2=16과 오른쪽 부분의 삼각형 넓이 2(0+2)/2=2의 합인 18이다. 따라서 원하는 확률은 1−18/54=2/3이다."
      },
      "en": {
        "prompt": "A point (x,y) is chosen uniformly at random from the rectangle 0≤x≤6, 0≤y≤9. What is the probability that it satisfies both y≤2x+1 and y≤13−x? Give the probability as a reduced fraction.",
        "hint": "Split at the x-coordinate where the two lines meet, then find the area satisfying the conditions in each interval.",
        "working": "1. The lines y=2x+1 and y=13−x meet at x=4. For 0≤x≤4, the lower boundary is 2x+1; for 4≤x≤6, it is 13−x.\n2. The favorable area is the sum of two trapezoid areas: 4(1+9)/2 + 2(9+7)/2 = 20+16=36.\n3. The rectangle has area 6×9=54, so the probability is 36/54=2/3.\n4. Independent check: the excluded area is 4(8+0)/2=16 in the left part and 2(0+2)/2=2 in the right part, totaling 18. Thus the desired probability is 1−18/54=2/3."
      },
      "zh-Hans": {
        "prompt": "在矩形 0≤x≤6、0≤y≤9 内均匀随机选取一点 (x,y)。它同时满足 y≤2x+1 和 y≤13−x 的概率是多少？请用最简分数表示。",
        "hint": "在两条直线的交点横坐标处分情况，再分别求每个区间内符合条件的面积。",
        "working": "1. 直线 y=2x+1 与 y=13−x 在 x=4 处相交。0≤x≤4 时，较低的边界是 2x+1；4≤x≤6 时，较低的边界是 13−x。\n2. 符合条件的面积是两个梯形面积之和：4(1+9)/2 + 2(9+7)/2 = 20+16=36。\n3. 矩形面积为 6×9=54，所以所求概率为 36/54=2/3。\n4. 独立检验：不符合条件的面积由左侧部分的三角形 4(8+0)/2=16 和右侧部分的三角形 2(0+2)/2=2 组成，总面积为 18。因此所求概率为 1−18/54=2/3。"
      }
    }
  },
  {
    "number": 23,
    "answer": "306",
    "tags": [
      "arithmetic-sequence",
      "triangular-number",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "제 n 삼각수를 T_n=n(n+1)/2라 하자. 어떤 전시물은 n번째 단계에서 T_(n+3)−T_n개만큼 타일을 더 붙인다. 1단계부터 12단계까지 모두 더한 타일 수는 얼마인가?",
        "hint": "두 삼각수의 차를 연속한 정수들의 합으로 나타내고, 단계별로 더하는 타일 수의 규칙을 살펴보세요.",
        "working": "1. T_(n+3)−T_n=(n+1)+(n+2)+(n+3)=3n+6이다. 따라서 단계별 추가량은 9, 12, …, 42로, 첫째 항이 9이고 공차가 3인 12항 등차수열이다.\n2. 추가량의 합은 12(9+42)/2=306개이다.\n3. 독립 검산: 합을 망원합으로 정리하면 T_13+T_14+T_15−T_1−T_2−T_3=91+105+120−1−3−6=306이다."
      },
      "en": {
        "prompt": "Let T_n=n(n+1)/2 be the nth triangular number. At stage n, a display gains T_(n+3)−T_n tiles. How many tiles are added in total over stages 1 through 12?",
        "hint": "Rewrite the difference of two triangular numbers as a sum of consecutive integers, then examine the amounts added at each stage.",
        "working": "1. T_(n+3)−T_n=(n+1)+(n+2)+(n+3)=3n+6. Thus the amounts added are 9, 12, …, 42, an arithmetic sequence with 12 terms and common difference 3.\n2. The total added is 12(9+42)/2=306 tiles.\n3. Independent check: the sum telescopes to T_13+T_14+T_15−T_1−T_2−T_3=91+105+120−1−3−6=306."
      },
      "zh-Hans": {
        "prompt": "设 T_n=n(n+1)/2 为第 n 个三角数。某个展示装置在第 n 阶段增加 T_(n+3)−T_n 块瓷砖。第 1 阶段到第 12 阶段一共增加多少块瓷砖？",
        "hint": "把两个三角数之差改写成若干连续整数之和，再观察每个阶段增加数量的规律。",
        "working": "1. T_(n+3)−T_n=(n+1)+(n+2)+(n+3)=3n+6。因此各阶段增加的数量为 9、12、……、42，是一个有 12 项、公差为 3 的等差数列。\n2. 增加数量的总和为 12(9+42)/2=306 块。\n3. 独立检验：求和后相消，得到 T_13+T_14+T_15−T_1−T_2−T_3=91+105+120−1−3−6=306。"
      }
    }
  },
  {
    "number": 24,
    "answer": "82/385",
    "tags": [
      "partial-fractions",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "α와 β가 방정식 x²−16x+55=0의 두 근일 때, 1/[α(α−4)] + 1/[β(β−4)]의 값을 구하여라.",
        "hint": "각 항을 부분분수로 나눈 뒤, 근의 합과 곱만으로 필요한 역수의 합을 나타내세요.",
        "working": "1. 비에타 공식에 따라 α+β=16, αβ=55이다.\n2. 부분분수 분해를 하면 1/[x(x−4)]=(1/4)(1/(x−4)−1/x)이다.\n3. 근에 대해 합하면 1/(α−4)+1/(β−4)=(α+β−8)/[αβ−4(α+β)+16]=8/7이고, 1/α+1/β=16/55이다. 따라서 구하는 값은 (1/4)(8/7−16/55)=82/385이다.\n4. 독립 검산: 방정식은 (x−5)(x−11)=0으로 인수분해된다. 따라서 원래 합은 1/5+1/77=82/385이다."
      },
      "en": {
        "prompt": "Let α and β be the two roots of x²−16x+55=0. Find 1/[α(α−4)] + 1/[β(β−4)].",
        "hint": "Decompose each term into partial fractions, then express the needed reciprocal sums using only the sum and product of the roots.",
        "working": "1. By Vieta’s formulas, α+β=16 and αβ=55.\n2. Partial fractions give 1/[x(x−4)]=(1/4)(1/(x−4)−1/x).\n3. Summing over the two roots gives 1/(α−4)+1/(β−4)=(α+β−8)/[αβ−4(α+β)+16]=8/7, while 1/α+1/β=16/55. The requested value is (1/4)(8/7−16/55)=82/385.\n4. Independent check: the polynomial factors as (x−5)(x−11)=0. Substituting the roots into the original sum gives 1/5+1/77=82/385."
      },
      "zh-Hans": {
        "prompt": "设 α 和 β 是方程 x²−16x+55=0 的两个根。求 1/[α(α−4)] + 1/[β(β−4)] 的值。",
        "hint": "先把每一项分解成部分分式，再只用两根之和与两根之积表示所需的倒数和。",
        "working": "1. 根据韦达定理，α+β=16，αβ=55。\n2. 部分分式分解得 1/[x(x−4)]=(1/4)(1/(x−4)−1/x)。\n3. 对两个根求和，有 1/(α−4)+1/(β−4)=(α+β−8)/[αβ−4(α+β)+16]=8/7，而 1/α+1/β=16/55。因此所求为 (1/4)(8/7−16/55)=82/385。\n4. 独立检验：多项式可因式分解为 (x−5)(x−11)=0。把这两个根代入原式，得到 1/5+1/77=82/385。"
      }
    }
  },
  {
    "number": 25,
    "answer": "18",
    "tags": [
      "factorial",
      "divisibility",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "289!은 1×2×…×289를 뜻한다. 17은 소수이다. 17^e가 289!을 나누도록 하는 가장 큰 음이 아닌 정수 e를 구하여라.",
        "hint": "먼저 17의 배수가 몇 개 있는지 세고, 그중 17을 한 번 더 인수로 제공하는 수가 있는지 살펴보세요.",
        "working": "1. 1부터 289까지 17의 배수는 ⌊289/17⌋=17개이고, 각각 17을 적어도 한 인수씩 제공한다.\n2. 17²=289의 배수는 ⌊289/289⌋=1개이다. 또 17³>289이므로 더 높은 거듭제곱의 배수는 없다. 따라서 e=17+1=18이다.\n3. 독립 검산: 17의 배수들은 17×1, 17×2, …, 17×17이다. 이 17개가 각각 17을 한 인수씩 제공하고, 마지막 수 17×17만 17을 하나 더 제공하므로 지수는 정확히 18이다."
      },
      "en": {
        "prompt": "The notation 289! means 1×2×…×289. The number 17 is prime. What is the greatest nonnegative integer e such that 17^e divides 289!?",
        "hint": "Count the multiples of 17 first, then check whether any of them contribute an additional factor of 17.",
        "working": "1. There are ⌊289/17⌋=17 multiples of 17 from 1 through 289, and each contributes at least one factor of 17.\n2. There is ⌊289/289⌋=1 multiple of 17²=289. Since 17³>289, no factor contributes a higher power. Thus e=17+1=18.\n3. Independent check: the multiples of 17 are 17×1, 17×2, …, 17×17. These 17 numbers each contribute one factor of 17, and only the last, 17×17, contributes one more, so the exponent is exactly 18."
      },
      "zh-Hans": {
        "prompt": "289! 表示 1×2×……×289。17 是质数。满足 17^e 整除 289! 的最大非负整数 e 是多少？",
        "hint": "先数出 17 的倍数，再检查其中是否有数会额外提供一个 17 因子。",
        "working": "1. 从 1 到 289 的整数中，17 的倍数有 ⌊289/17⌋=17 个；每个至少贡献一个 17 因子。\n2. 17²=289 的倍数有 ⌊289/289⌋=1 个。又因为 17³>289，没有更高次幂的倍数。因此 e=17+1=18。\n3. 独立检验：17 的倍数是 17×1、17×2、……、17×17。这 17 个数各贡献一个 17 因子，只有最后一个 17×17 还额外贡献一个，所以指数恰好是 18。"
      }
    }
  }
];
  const bank=Object.freeze(Object.fromEntries(items.map(item=>[item.number,Object.freeze(item)])));
  function forPaper(program,year,form){
    if(program==='amc10'&&Number(year)===2019&&String(form||'').toUpperCase()==='A') return bank;
    return previous?.forPaper(program,year,form)||null;
  }
  const api=Object.freeze({forPaper});
  root.GFIELDAMCItemPractice=api;
  if(typeof module==='object'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
