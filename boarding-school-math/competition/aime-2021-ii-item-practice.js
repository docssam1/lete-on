// GFIELD-authored item-specific analogous practice linked to 2021 AIME II questions.
// Three locale versions are independently checked; tags match the source concept inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "550",
    "tags": [
      "palindrome",
      "place-value",
      "mean"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 세 자리 회문수(앞에서 읽어도 뒤에서 읽어도 같은 수, 예: 121, 505)를 모두 생각합니다. 이 수들 전체의 산술평균을 구하시오.",
        "hint": "1단계: 세 자리 회문수를 aba로 놓고 a는 1부터 9까지, b는 0부터 9까지 가능한 숫자임을 확인하세요. 2단계: aba = 100a + 10b + a = 101a + 10b로 쓰세요. 3단계: a와 b는 서로 독립적으로 고를 수 있으므로 평균은 101 x (a의 평균) + 10 x (b의 평균)입니다. 4단계: 각 평균을 구한 뒤 합계로 검산하세요.",
        "working": "세 자리 회문수는 aba 꼴이고 a는 1~9, b는 0~9이므로 모두 9 x 10 = 90개입니다. 값은 aba = 100a + 10b + a = 101a + 10b입니다. a와 b는 서로 독립적으로 모든 조합이 한 번씩 나타나므로 평균도 따로 계산할 수 있습니다. a의 평균은 (1+2+...+9)/9 = 45/9 = 5이고, b의 평균은 (0+1+...+9)/10 = 45/10 = 4.5입니다. 따라서 평균은 101 x 5 + 10 x 4.5 = 505 + 45 = 550입니다. 합계 검산: 각 a는 b의 10가지와 짝지어 10번씩 나오므로 101a의 합은 101 x 45 x 10 = 45450입니다. 각 b는 a의 9가지와 짝지어 9번씩 나오므로 10b의 합은 10 x 45 x 9 = 4050입니다. 전체 합은 45450 + 4050 = 49500이고 49500 / 90 = 550으로 일치합니다. 정답은 550입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Consider all three-digit palindromes (numbers that read the same forwards and backwards, such as 121 and 505). Find the arithmetic mean of all of these numbers.",
        "hint": "Step 1: Write a three-digit palindrome as aba, where a can be any digit from 1 to 9 and b any digit from 0 to 9. Step 2: Expand aba = 100a + 10b + a = 101a + 10b. Step 3: Because a and b are chosen independently, the mean equals 101 x (mean of a) + 10 x (mean of b). Step 4: Compute each mean, then verify with the total sum.",
        "working": "A three-digit palindrome has the form aba with a from 1 to 9 and b from 0 to 9, so there are 9 x 10 = 90 of them. Its value is aba = 100a + 10b + a = 101a + 10b. Since a and b are chosen independently and every pair occurs exactly once, their means can be found separately. The mean of a is (1+2+...+9)/9 = 45/9 = 5, and the mean of b is (0+1+...+9)/10 = 45/10 = 4.5. Hence the mean is 101 x 5 + 10 x 4.5 = 505 + 45 = 550. Sum check: each a is paired with 10 values of b, so the sum of 101a is 101 x 45 x 10 = 45450. Each b is paired with 9 values of a, so the sum of 10b is 10 x 45 x 9 = 4050. The total is 45450 + 4050 = 49500, and 49500 / 90 = 550, which matches. The answer is 550."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：考虑所有三位回文数（正读反读都相同的数，例如121、505）。求这些数的算术平均数。",
        "hint": "第1步：把三位回文数写成aba，其中a可取1到9，b可取0到9。第2步：展开aba = 100a + 10b + a = 101a + 10b。第3步：因为a和b可以独立选取，所以平均数等于101乘以a的平均数，加上10乘以b的平均数。第4步：分别算出两个平均数，再用总和进行检验。",
        "working": "三位回文数的形式是aba，其中a取1到9，b取0到9，所以一共有9 x 10 = 90个。它的值为aba = 100a + 10b + a = 101a + 10b。由于a和b独立选取，且每一种组合恰好出现一次，因此可以分别求它们的平均数。a的平均数是(1+2+...+9)/9 = 45/9 = 5，b的平均数是(0+1+...+9)/10 = 45/10 = 4.5。所以平均数为101 x 5 + 10 x 4.5 = 505 + 45 = 550。总和检验：每个a与b的10个取值搭配，因此101a的总和为101 x 45 x 10 = 45450；每个b与a的9个取值搭配，因此10b的总和为10 x 45 x 9 = 4050。总和为45450 + 4050 = 49500，而49500 / 90 = 550，结果一致。答案是550。"
      }
    }
  },
  {
    "number": 2,
    "answer": "264",
    "tags": [
      "equilateral-triangle",
      "triangle-area",
      "area-ratio"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 한 변의 길이가 660인 정삼각형 ABC가 있다. 변 AB 위의 점 D와 변 AC 위의 점 E를 DE와 BC가 평행하도록 잡으면 삼각형 ADE도 정삼각형이 된다. 또 삼각형 ABC의 바깥쪽, 즉 직선 AB에 대하여 점 C의 반대편에 점 F를 FD = FB 이고 F에서 직선 AB까지의 거리가 99√3 이 되도록 잡는다. 삼각형 ADE의 넓이와 삼각형 DBF의 넓이의 비가 8:9일 때, 선분 AD의 길이를 구하여라.",
        "hint": "AD = s 라 두면 DB = 660 − s 이다. 삼각형 DBF는 밑변 DB, 높이 99√3 인 삼각형이므로 두 넓이를 s로 나타내어 비례식을 세운다.",
        "working": "AD = s 라 하면 삼각형 ADE는 한 변이 s인 정삼각형이므로 넓이는 (√3/4)s² 이다. DB = 660 − s 이다. FD = FB 이므로 F는 DB의 수직이등분선 위에 있고, F에서 직선 AB까지의 거리가 99√3 이므로 삼각형 DBF는 밑변 DB, 높이 99√3 인 이등변삼각형이다. 그 넓이는 (1/2)(660 − s)(99√3) 이다. 비가 8:9 이므로 9×(√3/4)s² = 8×(1/2)(660 − s)(99√3) 이다. 양변을 √3으로 나누면 9s²/4 = 396(660 − s), 즉 9s² = 1584(660 − s) 이고 9로 나누면 s² = 176(660 − s) 이다. 정리하면 s² + 176s − 116160 = 0 이고 (s − 264)(s + 440) = 0 이다. s > 0 이므로 s = 264 이다. 검산: 삼각형 ADE의 넓이 = (√3/4)×69696 = 17424√3, 삼각형 DBF의 넓이 = (1/2)×396×99√3 = 19602√3 이며 17424 : 19602 = 8 : 9 이다. 따라서 AD = 264 이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let ABC be an equilateral triangle with side length 660. Choose D on side AB and E on side AC so that DE is parallel to BC; then triangle ADE is also equilateral. Outside triangle ABC, on the opposite side of line AB from C, choose a point F with FD = FB and with distance from F to line AB equal to 99√3. If the ratio of the area of triangle ADE to the area of triangle DBF is 8:9, find the length AD.",
        "hint": "Let AD = s, so DB = 660 − s. Triangle DBF has base DB and height 99√3, so express both areas in terms of s and set up the ratio.",
        "working": "Let AD = s. Triangle ADE is equilateral with side s, so its area is (√3/4)s². Also DB = 660 − s. Since FD = FB, F lies on the perpendicular bisector of DB, and its distance to line AB is 99√3, so triangle DBF is isosceles with base DB and height 99√3. Its area is (1/2)(660 − s)(99√3). The ratio 8:9 gives 9×(√3/4)s² = 8×(1/2)(660 − s)(99√3). Dividing by √3 gives 9s²/4 = 396(660 − s), so 9s² = 1584(660 − s), and dividing by 9 gives s² = 176(660 − s). Rearranging, s² + 176s − 116160 = 0, which factors as (s − 264)(s + 440) = 0. Since s > 0, s = 264. Check: area of ADE = (√3/4)×69696 = 17424√3 and area of DBF = (1/2)×396×99√3 = 19602√3, and 17424 : 19602 = 8 : 9. Hence AD = 264."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设ABC是边长为660的正三角形。在边AB上取点D，在边AC上取点E，使DE平行于BC，则三角形ADE也是正三角形。在三角形ABC的外侧，即直线AB上与点C相反的一侧，取点F，使FD = FB，且F到直线AB的距离为99√3。若三角形ADE与三角形DBF的面积之比为8:9，求线段AD的长。",
        "hint": "设AD = s，则DB = 660 − s。三角形DBF以DB为底、高为99√3，用s表示两个面积并列出比例式。",
        "working": "设AD = s。三角形ADE是边长为s的正三角形，面积为(√3/4)s²。又DB = 660 − s。因为FD = FB，所以F在DB的垂直平分线上，且F到直线AB的距离为99√3，故三角形DBF是底为DB、高为99√3的等腰三角形，面积为(1/2)(660 − s)(99√3)。由面积比8:9得9×(√3/4)s² = 8×(1/2)(660 − s)(99√3)。两边除以√3得9s²/4 = 396(660 − s)，即9s² = 1584(660 − s)，再除以9得s² = 176(660 − s)。整理得s² + 176s − 116160 = 0，分解为(s − 264)(s + 440) = 0。因为s > 0，所以s = 264。验算：三角形ADE的面积 = (√3/4)×69696 = 17424√3，三角形DBF的面积 = (1/2)×396×99√3 = 19602√3，而17424 : 19602 = 8 : 9。所以AD = 264。"
      }
    }
  },
  {
    "number": 3,
    "answer": "80",
    "tags": [
      "modular-arithmetic",
      "permutations",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 1, 2, 3, 4, 5, 6의 순열 (a1, a2, a3, a4, a5, a6) 중에서 i = 1, 2, ..., 6 모두에 대하여 ai − i 가 3의 배수가 아닌 것의 개수를 구하여라.",
        "hint": "수와 자리를 3으로 나눈 나머지(0, 1, 2)로 나누면 각 종류가 2개씩이다. 자리의 종류 r이 값의 종류 s로 가는 개수를 3×3 표로 두고 경우를 나누어라.",
        "working": "ai − i 가 3의 배수가 아니라는 것은 ai와 i를 3으로 나눈 나머지가 서로 다르다는 뜻이다. 나머지 0인 수는 {3,6}, 1인 수는 {1,4}, 2인 수는 {2,5}로 자리와 값 모두 각 종류가 2개씩이다. 나머지 r인 자리 중 나머지 s인 값을 받는 자리의 수를 m(r,s) (r는 s와 다름)라 하면 각 행의 합과 각 열의 합이 모두 2이다. m(0,1) = a 라 하면 m(0,2) = 2 − a, m(2,1) = 2 − a, m(1,2) = a, m(2,0) = a, m(1,0) = 2 − a 로 정해지며 a = 0, 1, 2 의 세 경우가 있다. 개수는 각 자리 종류에서 어느 자리가 어느 종류의 값을 받을지 정하는 방법 곱하기, 값 종류마다 받는 두 자리에 실제 값 두 개를 배치하는 2! 곱하기이다. a = 0 이면 각 행이 (0,2) 또는 (2,0) 꼴이라 고르는 방법이 1×1×1 = 1 이고 값 배치는 2×2×2 = 8 이므로 8가지이다. a = 2 도 같은 이유로 8가지이다. a = 1 이면 각 행이 (1,1) 꼴이라 고르는 방법이 2×2×2 = 8 이고 값 배치가 8 이므로 64가지이다. 합하면 8 + 64 + 8 = 80 이다. 따라서 답은 80이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Count the permutations (a1, a2, a3, a4, a5, a6) of 1, 2, 3, 4, 5, 6 such that ai − i is not a multiple of 3 for every i = 1, 2, ..., 6.",
        "hint": "Sort both positions and values by their remainder mod 3 (0, 1, 2); each class has 2 elements. Use a 3×3 table counting how many positions of class r receive values of class s, and split into cases.",
        "working": "The condition that ai − i is not a multiple of 3 means ai and i have different remainders mod 3. The numbers with remainder 0 are {3,6}, with remainder 1 are {1,4}, and with remainder 2 are {2,5}, so each class has exactly 2 positions and 2 values. Let m(r,s) (r different from s) be the number of positions of class r that receive a value of class s; every row sum and column sum equals 2. Put m(0,1) = a. Then m(0,2) = 2 − a, m(2,1) = 2 − a, m(1,2) = a, m(2,0) = a, m(1,0) = 2 − a, so a = 0, 1, 2 gives three cases. The count for a case is the number of ways to decide which positions of each class get which value class, times 2! for each value class to place its two actual values on the two positions it receives. For a = 0, every row is (0,2) or (2,0), so the choices number 1×1×1 = 1 and the value placements 2×2×2 = 8, giving 8. For a = 2 the same reasoning gives 8. For a = 1, every row is (1,1), so the choices number 2×2×2 = 8 and the placements 8, giving 64. The total is 8 + 64 + 8 = 80. The answer is 80."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：求1, 2, 3, 4, 5, 6的排列(a1, a2, a3, a4, a5, a6)中，对每个i = 1, 2, ..., 6都满足ai − i不是3的倍数的排列个数。",
        "hint": "按除以3的余数(0, 1, 2)把位置和数值分类，每类各有2个。用3×3表格记录余数为r的位置中取到余数为s的数值的个数，分情况讨论。",
        "working": "ai − i不是3的倍数，意味着ai与i除以3的余数不同。余数为0的数是{3,6}，余数为1的数是{1,4}，余数为2的数是{2,5}，所以位置和数值的每一类都恰有2个。设m(r,s)(r不等于s)为余数为r的位置中取到余数为s的数值的个数，则每行之和与每列之和都等于2。令m(0,1) = a，则m(0,2) = 2 − a，m(2,1) = 2 − a，m(1,2) = a，m(2,0) = a，m(1,0) = 2 − a，故a = 0, 1, 2共三种情形。每种情形的个数等于各类位置决定哪些位置取哪一类数值的方法数，再乘以每个数值类把两个实际数值放到所得两个位置上的2!。a = 0时每行为(0,2)或(2,0)，选法为1×1×1 = 1，数值安排为2×2×2 = 8，共8种。a = 2时同理共8种。a = 1时每行为(1,1)，选法为2×2×2 = 8，数值安排为8，共64种。总数为8 + 64 + 8 = 80。答案是80。"
      }
    }
  },
  {
    "number": 4,
    "answer": "130",
    "tags": [
      "complex-number",
      "vietas-formulas",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 실수 계수를 갖는 최고차항 계수가 1인 4차 다항식 P(x)는 실근을 하나도 갖지 않는다. 2+i가 P(x)의 근이고, 네 근(중근은 중복하여 센다)의 합은 6, 네 근의 곱은 50이다. 이때 P(-1)의 값을 구하시오.",
        "hint": "실수 계수 다항식의 허근은 켤레와 함께 나타난다. 2+i의 켤레를 먼저 찾고, 나머지 두 근도 서로 켤레임을 확인한 뒤 근과 계수의 관계(합, 곱)를 쓰시오.",
        "working": "P의 계수가 실수이므로 허근은 켤레쌍으로 나타나고, 따라서 2-i도 근이다. 나머지 두 근(중복 포함)은 켤레에 대해 닫혀 있고 실수가 아니므로 서로 켤레인 z=p+qi, z의 켤레=p-qi (q≠0)이다. 근의 합: (2+i)+(2-i)+2p=4+2p=6이므로 p=1. 근의 곱: (2+i)(2-i)=5, z와 그 켤레의 곱은 p^2+q^2=1+q^2이므로 5(1+q^2)=50, q^2=9. 따라서 나머지 두 근은 1±3i이다. 켤레쌍마다 합과 곱을 이용하면 P(x)=(x^2-4x+5)(x^2-2x+10)이고, 전개하면 x^4-6x^3+23x^2-50x+50이다. P(-1)=(1+4+5)(1+2+10)=10*13=130. 전개식으로 검산하면 1+6+23+50+50=130으로 일치한다. 답은 130."
      },
      "en": {
        "prompt": "GFIELD original problem: A monic quartic polynomial P(x) with real coefficients has no real roots. The number 2+i is a root of P(x), the sum of its four roots (counted with multiplicity) is 6, and the product of its four roots is 50. Find P(-1).",
        "hint": "Nonreal roots of a real-coefficient polynomial come in conjugate pairs. Find the conjugate of 2+i first, argue that the other two roots are also conjugates of each other, then use Vieta's formulas for the sum and product.",
        "working": "Since P has real coefficients, nonreal roots occur in conjugate pairs, so 2-i is also a root. The remaining two roots (with multiplicity) form a set closed under conjugation and contain no real number, so they are z=p+qi and its conjugate p-qi with q not 0. Sum of roots: (2+i)+(2-i)+2p=4+2p=6, so p=1. Product of roots: (2+i)(2-i)=5 and z times its conjugate is p^2+q^2=1+q^2, so 5(1+q^2)=50 and q^2=9. The other two roots are 1+3i and 1-3i. Pairing conjugates gives P(x)=(x^2-4x+5)(x^2-2x+10), which expands to x^4-6x^3+23x^2-50x+50. Then P(-1)=(1+4+5)(1+2+10)=10*13=130. Check with the expansion: 1+6+23+50+50=130. The answer is 130."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：实系数首一四次多项式P(x)没有实根。2+i是P(x)的一个根，P(x)的四个根（重根按重数计）之和为6，四个根之积为50。求P(-1)的值。",
        "hint": "实系数多项式的虚根成共轭出现。先写出2+i的共轭根，说明另外两个根也互为共轭，再用韦达定理的和与积求出它们。",
        "working": "因为P的系数为实数，虚根成共轭对出现，所以2-i也是根。其余两个根（含重数）在取共轭下封闭且都不是实数，因此是一对共轭复数 z=p+qi 与 p-qi（q不为0）。根之和：(2+i)+(2-i)+2p=4+2p=6，得p=1。根之积：(2+i)(2-i)=5，z与其共轭之积为p^2+q^2=1+q^2，于是5(1+q^2)=50，q^2=9。所以另外两个根是1+3i和1-3i。按共轭对组合得 P(x)=(x^2-4x+5)(x^2-2x+10)，展开为 x^4-6x^3+23x^2-50x+50。因此P(-1)=(1+4+5)(1+2+10)=10*13=130。用展开式检验：1+6+23+50+50=130，一致。答案为130。"
      }
    }
  },
  {
    "number": 5,
    "answer": "588",
    "tags": [
      "trigonometry",
      "triangle-area",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 BC=7, CA=8, AB=13이다. 이 삼각형의 넓이를 K라 할 때, K^2의 값을 구하시오.",
        "hint": "세 변이 모두 주어졌으니 코사인법칙으로 한 각의 코사인 값을 구하시오. 그 각의 사인 값을 알면 (1/2)*(두 변의 곱)*sin(끼인각)으로 넓이를 쓸 수 있다.",
        "working": "각 C는 변 BC=7, CA=8의 끼인각이고 맞변은 AB=13이다. 코사인법칙에 의해 cos C=(7^2+8^2-13^2)/(2*7*8)=(49+64-169)/112=-56/112=-1/2. 따라서 C=120도이고 sin C=√3/2이다. 넓이 K=(1/2)*7*8*sin C=28*(√3/2)=14√3. 그러므로 K^2=196*3=588. 검산으로 헤론의 공식을 쓰면 반둘레 s=(7+8+13)/2=14이고 K^2=14*(14-7)*(14-8)*(14-13)=14*7*6*1=588로 일치한다. 답은 588."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, BC=7, CA=8, and AB=13. Let K be the area of the triangle. Find K^2.",
        "hint": "All three sides are given, so use the law of cosines to find the cosine of one angle. Once you know its sine, the area is (1/2) times the product of the two adjacent sides times the sine of the included angle.",
        "working": "Angle C is included between sides BC=7 and CA=8 and is opposite AB=13. By the law of cosines, cos C=(7^2+8^2-13^2)/(2*7*8)=(49+64-169)/112=-56/112=-1/2. So C=120 degrees and sin C=√3/2. The area is K=(1/2)*7*8*sin C=28*(√3/2)=14√3. Therefore K^2=196*3=588. Check with Heron's formula: the semiperimeter is s=(7+8+13)/2=14, so K^2=14*(14-7)*(14-8)*(14-13)=14*7*6*1=588, which agrees. The answer is 588."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形ABC中，BC=7，CA=8，AB=13。设该三角形的面积为K，求K^2的值。",
        "hint": "三边都已知，先用余弦定理求出某个角的余弦值。知道该角的正弦后，面积等于(1/2)乘以夹这个角的两边之积再乘以该角的正弦。",
        "working": "角C夹在边BC=7与CA=8之间，对边为AB=13。由余弦定理，cos C=(7^2+8^2-13^2)/(2*7*8)=(49+64-169)/112=-56/112=-1/2。所以C=120度，sin C=√3/2。面积K=(1/2)*7*8*sin C=28*(√3/2)=14√3。因此K^2=196*3=588。用海伦公式检验：半周长s=(7+8+13)/2=14，K^2=14*(14-7)*(14-8)*(14-13)=14*7*6*1=588，结果一致。答案为588。"
      }
    }
  },
  {
    "number": 6,
    "answer": "872",
    "tags": [
      "subsets",
      "factoring",
      "inclusion-exclusion"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 집합 U={1,2,3,...,10}의 부분집합 S(공집합과 U 자신도 포함)를 생각하자. S가 짝수를 적어도 하나 포함하고, 동시에 3의 배수를 적어도 하나 포함하는 부분집합 S의 개수를 구하시오.",
        "hint": "전체 부분집합 수 2^10에서 '짝수가 없는 경우'와 '3의 배수가 없는 경우'를 빼되, 둘 다 없는 경우가 두 번 빠지므로 더해 주시오. 6이 짝수이면서 3의 배수라는 점에 주의하시오.",
        "working": "U의 부분집합은 모두 2^10=1024개이다. 짝수는 {2,4,6,8,10}(5개), 3의 배수는 {3,6,9}(3개)이며 6이 겹친다. 짝수를 하나도 포함하지 않는 부분집합은 2^5=32개. 3의 배수를 하나도 포함하지 않는 부분집합은 2^7=128개. 둘 다 포함하지 않으려면 {2,3,4,6,8,9,10}의 7개 원소를 모두 빼야 하므로 나머지 {1,5,7}로 2^3=8개. 포함배제의 원리로 1024-32-128+8=872. 독립 검산: 6을 포함하면 두 조건이 모두 충족되므로 나머지 9개 원소는 자유여서 2^9=512개. 6을 포함하지 않으면 짝수 {2,4,8,10}에서 공집합이 아닌 선택 2^4-1=15, 3의 배수 {3,9}에서 공집합이 아닌 선택 2^2-1=3, 나머지 {1,5,7}은 자유 2^3=8이므로 15*3*8=360개. 합은 512+360=872로 일치한다. 답은 872."
      },
      "en": {
        "prompt": "GFIELD original problem: Consider subsets S of the set U={1,2,3,...,10}, including the empty set and U itself. Count the subsets S that contain at least one even number and also at least one multiple of 3.",
        "hint": "Start from all 2^10 subsets, subtract those with no even number and those with no multiple of 3, then add back the subsets with neither, since they were subtracted twice. Note that 6 is both even and a multiple of 3.",
        "working": "U has 2^10=1024 subsets. The even numbers are {2,4,6,8,10} (5 of them) and the multiples of 3 are {3,6,9} (3 of them), overlapping at 6. Subsets with no even number: 2^5=32. Subsets with no multiple of 3: 2^7=128. Subsets with neither must avoid all seven elements {2,3,4,6,8,9,10}, leaving {1,5,7} free, so 2^3=8. By inclusion-exclusion, 1024-32-128+8=872. Independent check: if 6 is in S, both conditions hold and the other 9 elements are free, giving 2^9=512. If 6 is not in S, choose a nonempty set of evens from {2,4,8,10}: 2^4-1=15 ways, a nonempty set of multiples of 3 from {3,9}: 2^2-1=3 ways, and any subset of {1,5,7}: 2^3=8 ways, so 15*3*8=360. Total 512+360=872, which matches. The answer is 872."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：考虑集合U={1,2,3,...,10}的子集S（包括空集和U本身）。求同时至少含有一个偶数、且至少含有一个3的倍数的子集S的个数。",
        "hint": "从全部2^10个子集出发，减去没有偶数的子集和没有3的倍数的子集，再加回两者都没有的子集（它们被减了两次）。注意6既是偶数又是3的倍数。",
        "working": "U共有2^10=1024个子集。偶数为{2,4,6,8,10}（5个），3的倍数为{3,6,9}（3个），二者在6处重叠。不含任何偶数的子集有2^5=32个。不含任何3的倍数的子集有2^7=128个。两者都不含，则必须避开{2,3,4,6,8,9,10}这7个元素，只能从{1,5,7}中任取，共2^3=8个。由容斥原理，1024-32-128+8=872。独立验证：若S含6，则两个条件都满足，其余9个元素任意，共2^9=512个。若S不含6，则从偶数{2,4,8,10}中取非空子集有2^4-1=15种，从3的倍数{3,9}中取非空子集有2^2-1=3种，{1,5,7}任取有2^3=8种，共15*3*8=360个。合计512+360=872，结果一致。答案为872。"
      }
    }
  },
  {
    "number": 7,
    "answer": "12",
    "tags": [
      "system-of-equations",
      "symmetry-algebra",
      "factoring"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 정수 x, y에 대하여 x^2 + y^2 = 25 이고 x^3*y^3 = 144*x*y 를 모두 만족하는 순서쌍 (x, y)의 개수를 구하시오. (x, y는 정수이고, (3,4)와 (4,3)은 서로 다른 순서쌍으로 센다.)",
        "hint": "s = x + y, p = xy로 두면 두 식 모두 s와 p로 쓸 수 있습니다. 둘째 식은 p에 대한 식으로 보고 인수분해하여 p의 가능한 값을 먼저 찾으세요.",
        "working": "s = x + y, p = xy로 두면 (x+y)^2 = x^2 + y^2 + 2xy 이므로 s^2 = 25 + 2p 이다. 둘째 식은 p^3 = 144p, 즉 p(p - 12)(p + 12) = 0 이므로 p는 0, 12, -12 중 하나이다. 각 경우 x, y는 t^2 - s*t + p = 0의 두 정수근이어야 한다. (1) p = 0: s^2 = 25, 즉 x, y 중 하나가 0이고 다른 하나가 5 또는 -5이다. (0,5), (5,0), (0,-5), (-5,0)의 4쌍이다. (2) p = 12: s^2 = 49, s = 7 이면 t^2 - 7t + 12 = (t-3)(t-4) 이므로 (3,4), (4,3). s = -7 이면 (-3,-4), (-4,-3). 4쌍이다. (3) p = -12: s^2 = 1, s = 1 이면 t^2 - t - 12 = (t-4)(t+3) 이므로 (4,-3), (-3,4). s = -1 이면 t^2 + t - 12 = (t+4)(t-3) 이므로 (-4,3), (3,-4). 4쌍이다. 세 경우는 p 값이 달라 겹치지 않으며, 각 쌍은 두 식을 모두 만족함을 직접 확인할 수 있다 (예: (4,-3): 16 + 9 = 25, x^3y^3 = -1728 = 144*(-12)). 따라서 개수는 4 + 4 + 4 = 12이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find the number of ordered pairs (x, y) of integers satisfying both x^2 + y^2 = 25 and x^3*y^3 = 144*x*y. (x and y are integers, and (3,4) and (4,3) are counted as different ordered pairs.)",
        "hint": "Let s = x + y and p = xy. Both equations can be written in s and p. Treat the second equation as an equation in p and factor it to find the possible values of p first.",
        "working": "Let s = x + y and p = xy. Since (x+y)^2 = x^2 + y^2 + 2xy, we get s^2 = 25 + 2p. The second equation says p^3 = 144p, i.e. p(p - 12)(p + 12) = 0, so p is 0, 12 or -12. In each case x and y must be the two integer roots of t^2 - s*t + p = 0. (1) p = 0: s^2 = 25, so one of x, y is 0 and the other is 5 or -5. This gives (0,5), (5,0), (0,-5), (-5,0): 4 pairs. (2) p = 12: s^2 = 49. For s = 7, t^2 - 7t + 12 = (t-3)(t-4) gives (3,4), (4,3). For s = -7 we get (-3,-4), (-4,-3). That is 4 pairs. (3) p = -12: s^2 = 1. For s = 1, t^2 - t - 12 = (t-4)(t+3) gives (4,-3), (-3,4). For s = -1, t^2 + t - 12 = (t+4)(t-3) gives (-4,3), (3,-4). That is 4 pairs. The three cases have different values of p, so they do not overlap, and each pair satisfies both equations (for example (4,-3): 16 + 9 = 25 and x^3y^3 = -1728 = 144*(-12)). The total is 4 + 4 + 4 = 12."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设整数x, y同时满足 x^2 + y^2 = 25 和 x^3*y^3 = 144*x*y，求满足条件的有序数对 (x, y) 的个数。（x, y 为整数，(3,4) 与 (4,3) 视为不同的有序数对。）",
        "hint": "令 s = x + y，p = xy，两个方程都可以用 s 和 p 表示。把第二个方程看作关于 p 的方程并因式分解，先求出 p 的可能取值。",
        "working": "令 s = x + y，p = xy。由 (x+y)^2 = x^2 + y^2 + 2xy 得 s^2 = 25 + 2p。第二个方程化为 p^3 = 144p，即 p(p - 12)(p + 12) = 0，所以 p 为 0、12 或 -12。每种情形下，x 与 y 必须是 t^2 - s*t + p = 0 的两个整数根。(1) p = 0：s^2 = 25，即 x, y 中一个为 0，另一个为 5 或 -5，得 (0,5), (5,0), (0,-5), (-5,0)，共 4 组。(2) p = 12：s^2 = 49。s = 7 时 t^2 - 7t + 12 = (t-3)(t-4)，得 (3,4), (4,3)；s = -7 时得 (-3,-4), (-4,-3)，共 4 组。(3) p = -12：s^2 = 1。s = 1 时 t^2 - t - 12 = (t-4)(t+3)，得 (4,-3), (-3,4)；s = -1 时 t^2 + t - 12 = (t+4)(t-3)，得 (-4,3), (3,-4)，共 4 组。三种情形的 p 值不同，互不重叠，且每组都满足两个方程（例如 (4,-3)：16 + 9 = 25，x^3y^3 = -1728 = 144*(-12)）。因此总数为 4 + 4 + 4 = 12。"
      }
    }
  },
  {
    "number": 8,
    "answer": "66",
    "tags": [
      "random-walk",
      "recursive-counting"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 점 하나가 수직선 위의 정수 위치 1에서 출발한다. 한 번 움직일 때마다 정확히 +1 또는 -1만큼 이동하며, 위치 -1과 위치 6에는 절대 들어갈 수 없다. 즉 모든 시점에서 위치는 0, 1, 2, 3, 4, 5 중 하나이다. 정확히 9번 움직여 위치 4에서 끝나는 서로 다른 이동 경로(매 단계의 +1/-1 열)의 개수를 구하시오. (확률이 아니라 경로의 개수를 묻는다.)",
        "hint": "t번 움직인 뒤 각 위치에 도달하는 경로 수를 표로 만드세요. 위치 k에는 직전에 k-1 또는 k+1에 있던 경로만 올 수 있고, 범위 밖 위치의 값은 0으로 둡니다.",
        "working": "f_t(k)를 t번 움직인 뒤 위치 k에 있는 경로 수라 하자. 범위는 0 이상 5 이하이고 f_t(k) = f_(t-1)(k-1) + f_(t-1)(k+1) 이다. 단, 범위 밖(-1, 6)의 값은 0이다. 이는 마지막 이동이 +1이었다면 직전 위치가 k-1, -1이었다면 k+1이므로 서로 겹치지 않는 두 경우로 나뉘고, 금지 위치에서 온 경로는 이미 제외되어 있기 때문이다. 위치 0..5 순서로 쓰면 t=0: (0,1,0,0,0,0). t=1: (1,0,1,0,0,0). t=2: (0,2,0,1,0,0). t=3: (2,0,3,0,1,0). t=4: (0,5,0,4,0,1). t=5: (5,0,9,0,5,0). t=6: (0,14,0,14,0,5). t=7: (14,0,28,0,19,0). t=8: (0,42,0,47,0,19). t=9: (42,0,89,0,66,0). 따라서 위치 4에서 끝나는 경로는 f_9(4) = f_8(3) + f_8(5) = 47 + 19 = 66개이다. 검산: 9번 뒤 전체 경로는 42 + 89 + 66 = 197이고, 이는 8번 뒤 전체 108의 2배에서 위치 5에서 +1로 나갈 수 없는 19를 뺀 값 216 - 19 = 197과 같다. 답은 66이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A token starts at integer position 1 on a number line. Each move changes its position by exactly +1 or -1, and it may never be at position -1 or position 6; that is, at every time its position is one of 0, 1, 2, 3, 4, 5. Find the number of distinct move sequences (sequences of +1/-1 steps) of exactly 9 moves that end at position 4. (Count paths, not probabilities.)",
        "hint": "Build a table of the number of paths reaching each position after t moves. Position k can only be reached from k-1 or k+1 at the previous time, and positions outside the allowed range count as 0.",
        "working": "Let f_t(k) be the number of valid paths that are at position k after t moves, for k from 0 to 5. Then f_t(k) = f_(t-1)(k-1) + f_(t-1)(k+1), where values at the forbidden positions -1 and 6 are 0. This holds because the last move was either +1 (coming from k-1) or -1 (coming from k+1), two disjoint cases, and paths that entered a forbidden position were never counted. Listing positions 0..5: t=0: (0,1,0,0,0,0). t=1: (1,0,1,0,0,0). t=2: (0,2,0,1,0,0). t=3: (2,0,3,0,1,0). t=4: (0,5,0,4,0,1). t=5: (5,0,9,0,5,0). t=6: (0,14,0,14,0,5). t=7: (14,0,28,0,19,0). t=8: (0,42,0,47,0,19). t=9: (42,0,89,0,66,0). So the number of paths ending at position 4 is f_9(4) = f_8(3) + f_8(5) = 47 + 19 = 66. Check: the total after 9 moves is 42 + 89 + 66 = 197, which equals twice the total after 8 moves (108) minus the 19 paths at position 5 that cannot step up: 216 - 19 = 197. The answer is 66."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一个点从数轴上的整数位置1出发。每次移动恰好改变+1或-1，并且绝不能到达位置-1或位置6，即在每个时刻其位置都是0, 1, 2, 3, 4, 5之一。求恰好移动9次且最终停在位置4的不同移动方式（每步+1/-1的序列）的个数。（求路径条数，不是概率。）",
        "hint": "列表记录移动t次后到达各位置的路径数。位置k只能由上一时刻的k-1或k+1到达，超出允许范围的位置记为0。",
        "working": "设 f_t(k) 为移动t次后位于位置k（k为0到5）的合法路径数。则 f_t(k) = f_(t-1)(k-1) + f_(t-1)(k+1)，其中禁止位置-1和6处的值为0。这是因为最后一步要么是+1（来自k-1），要么是-1（来自k+1），两种情形互不相交，而进入过禁止位置的路径从未被计入。按位置0..5列出：t=0：(0,1,0,0,0,0)。t=1：(1,0,1,0,0,0)。t=2：(0,2,0,1,0,0)。t=3：(2,0,3,0,1,0)。t=4：(0,5,0,4,0,1)。t=5：(5,0,9,0,5,0)。t=6：(0,14,0,14,0,5)。t=7：(14,0,28,0,19,0)。t=8：(0,42,0,47,0,19)。t=9：(42,0,89,0,66,0)。所以停在位置4的路径数为 f_9(4) = f_8(3) + f_8(5) = 47 + 19 = 66。验算：9步后的总数为 42 + 89 + 66 = 197，等于8步后总数108的两倍减去位置5处无法再向上走的19条：216 - 19 = 197。答案为66。"
      }
    }
  },
  {
    "number": 9,
    "answer": "420",
    "tags": [
      "multiplicative-order",
      "greatest-common-divisor",
      "power-of-2"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: m = 9 * 25 * 49 = 11025 라 하자. 2^n - 1이 m의 배수가 되는 가장 작은 양의 정수 n을 구하시오.",
        "hint": "gcd(2, m) = 1이므로 2의 곱셈 위수가 존재합니다. m의 서로소인 소수 거듭제곱 인수 9, 25, 49 각각에서 2의 위수를 구한 뒤, n이 모두의 배수여야 한다는 점을 이용하세요.",
        "working": "m = 9 * 25 * 49의 세 인수는 서로소이고 gcd(2, m) = 1이므로 m | 2^n - 1 은 9 | 2^n - 1, 25 | 2^n - 1, 49 | 2^n - 1 이 모두 성립하는 것과 필요충분이다 (서로소인 수들이 각각 약수이면 곱도 약수이고, 반대로 m의 약수는 각 인수의 배수 조건을 자동으로 만족한다). 각 인수 q에서 2^n ≡ 1 (mod q)인 n은 정확히 2의 위수 ord_q(2)의 배수이다. 9: 2의 거듭제곱은 2, 4, 8, 7, 5, 1이므로 위수는 6이다. 25: ord는 φ(25) = 20의 약수이다. 2^4 = 16, 2^5 = 32 ≡ 7, 2^10 = 1024 ≡ -1 이므로 1이 아니고, 2^20 ≡ 1이므로 위수는 20이다 (20의 약수 중 4, 5, 10은 모두 아님). 49: ord는 φ(49) = 42의 약수이고 mod 7에서 위수 3의 배수여야 한다. 후보는 3, 6, 21, 42이다. 2^3 = 8 ≢ 1, 2^6 = 64 ≡ 15 ≢ 1, 2^21 ≡ 1 (2^7 = 128 ≡ 30, 30^3 = 27000 = 49 * 551 + 1) 이므로 위수는 21이다. 따라서 n은 6, 20, 21의 공배수이고 최솟값은 lcm(6, 20, 21) = 2^2 * 3 * 5 * 7 = 420이다. 필요성은 각 인수의 위수 조건에서, 충분성은 420이 세 위수의 배수라는 점에서 나온다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let m = 9 * 25 * 49 = 11025. Find the least positive integer n such that 2^n - 1 is a multiple of m.",
        "hint": "Since gcd(2, m) = 1, the multiplicative order of 2 exists. Find the order of 2 modulo each pairwise coprime prime-power factor 9, 25 and 49, and use the fact that n must be a multiple of all of them.",
        "working": "The factors 9, 25, 49 are pairwise coprime and gcd(2, m) = 1, so m | 2^n - 1 holds if and only if 9, 25 and 49 each divide 2^n - 1 (coprime divisors multiply to a divisor, and any multiple of m is a multiple of each factor). For each factor q, 2^n ≡ 1 (mod q) holds exactly when n is a multiple of ord_q(2). Mod 9: the powers of 2 are 2, 4, 8, 7, 5, 1, so the order is 6. Mod 25: the order divides phi(25) = 20. We have 2^4 = 16, 2^5 = 32 ≡ 7, 2^10 = 1024 ≡ -1, none equal to 1, while 2^20 ≡ 1, so the order is 20 (the proper divisors 4, 5, 10 all fail). Mod 49: the order divides phi(49) = 42 and must be a multiple of 3, the order mod 7. The candidates are 3, 6, 21, 42. 2^3 = 8 is not 1, 2^6 = 64 ≡ 15 is not 1, and 2^21 ≡ 1 (2^7 = 128 ≡ 30, and 30^3 = 27000 = 49 * 551 + 1), so the order is 21. Hence n must be a common multiple of 6, 20 and 21, and the least is lcm(6, 20, 21) = 2^2 * 3 * 5 * 7 = 420. Necessity comes from each order condition, and sufficiency from 420 being a multiple of all three orders."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设 m = 9 * 25 * 49 = 11025。求使 2^n - 1 是 m 的倍数的最小正整数 n。",
        "hint": "因为 gcd(2, m) = 1，所以2的乘法阶存在。分别求2模9、25、49（两两互素的素数幂因子）的阶，并利用n必须同时是它们每一个的倍数。",
        "working": "9、25、49两两互素，且 gcd(2, m) = 1，所以 m | 2^n - 1 当且仅当 9、25、49 各自整除 2^n - 1（互素的约数之积仍是约数；反过来 m 的倍数自然是每个因子的倍数）。对每个因子 q，2^n ≡ 1 (mod q) 恰当 n 是 ord_q(2) 的倍数。模9：2的幂依次为 2, 4, 8, 7, 5, 1，所以阶为6。模25：阶整除 phi(25) = 20。2^4 = 16，2^5 = 32 ≡ 7，2^10 = 1024 ≡ -1，都不等于1，而 2^20 ≡ 1，所以阶为20（20的真约数4, 5, 10都不行）。模49：阶整除 phi(49) = 42，且必须是模7时阶3的倍数，候选为 3, 6, 21, 42。2^3 = 8 不是1，2^6 = 64 ≡ 15 不是1，而 2^21 ≡ 1（2^7 = 128 ≡ 30，30^3 = 27000 = 49 * 551 + 1），所以阶为21。因此 n 必须是 6、20、21 的公倍数，最小值为 lcm(6, 20, 21) = 2^2 * 3 * 5 * 7 = 420。必要性来自各因子的阶条件，充分性来自420是三个阶的公倍数。"
      }
    }
  },
  {
    "number": 10,
    "answer": "26",
    "tags": [
      "sphere",
      "3d-geometry",
      "pythagorean-theorem",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 중심이 O이고 반지름이 13인 구가 있다. 평면 P가 이 구를 반지름 5인 원으로 자른다. O를 지나 P에 수직인 직선이 구와 만나는 두 점 중 P에서 더 먼 점을 V라 하자. V를 꼭짓점, 평면 P 위의 그 원을 밑면으로 하는 직원뿔을 만든다. 모선(V와 밑면 원 위의 한 점을 잇는 선분)과 원뿔의 축이 이루는 각을 θ라 할 때, 1/sin²θ의 값을 구하시오. 답은 정수이다.",
        "hint": "구의 중심 O에서 단면 원의 중심까지 거리를 먼저 구하세요. 반지름 13, 5와 직각삼각형을 이루는 나머지 한 변입니다. 그 다음 V가 평면 P에서 얼마나 떨어져 있는지 O의 위치를 기준으로 따져 원뿔의 높이를 구하고, θ를 포함하는 직각삼각형을 그려 보세요.",
        "working": "단면 원의 중심을 M이라 하면 OM은 평면 P에 수직이고 구의 반지름 13, 단면 원의 반지름 5와 직각삼각형을 이루므로 OM = √(13²−5²) = 12이다(5-12-13). V는 직선 OM 위에서 P로부터 더 먼 구 위의 점이므로 O를 사이에 두고 M의 반대편에 있고, VM = 13 + 12 = 25이다. 따라서 원뿔의 높이는 25, 밑면 반지름은 5이다. 모선의 길이는 피타고라스 정리로 √(25²+5²) = √650이다. θ는 축 VM과 모선 사이의 각이므로 sinθ = 5/√650이고 sin²θ = 25/650 = 1/26이다. 따라서 1/sin²θ = 26. 검산: tanθ = 5/25 = 1/5이므로 cotθ = 5이고 1/sin²θ = 1 + cot²θ = 1 + 25 = 26으로 일치한다."
      },
      "en": {
        "prompt": "GFIELD original problem: A sphere has center O and radius 13. A plane P cuts the sphere in a circle of radius 5. The line through O perpendicular to P meets the sphere at two points; let V be the one farther from P. Form the right circular cone with vertex V and base the circle on P. Let θ be the angle between a generatrix (a segment from V to a point on the base circle) and the axis of the cone. Find 1/sin²θ. The answer is an integer.",
        "hint": "First find the distance from the center O to the center of the cut circle; it is the missing side of a right triangle with sides 13 and 5. Then use the position of O to decide how far V is from plane P, which gives the cone's height. Draw the right triangle that contains θ.",
        "working": "Let M be the center of the cut circle. OM is perpendicular to P and forms a right triangle with the sphere radius 13 and the circle radius 5, so OM = √(13²−5²) = 12 (the 5-12-13 triangle). V lies on line OM on the sphere, farther from P, so it is on the opposite side of O from M and VM = 13 + 12 = 25. Hence the cone has height 25 and base radius 5. By the Pythagorean theorem a generatrix has length √(25²+5²) = √650. θ is the angle between the axis VM and a generatrix, so sinθ = 5/√650 and sin²θ = 25/650 = 1/26. Therefore 1/sin²θ = 26. Check: tanθ = 5/25 = 1/5, so cotθ = 5 and 1/sin²θ = 1 + cot²θ = 1 + 25 = 26, which agrees."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：球的球心为O，半径为13。平面P截球所得的圆半径为5。过O且垂直于P的直线与球有两个交点，设其中离P较远的一点为V。以V为顶点、平面P上的这个圆为底面作直圆锥。设θ为母线（V与底面圆上一点的连线）与圆锥轴的夹角，求1/sin²θ的值。答案是整数。",
        "hint": "先求球心O到截面圆圆心的距离，它是以13和5为两边的直角三角形的另一条边。然后根据O的位置判断V到平面P的距离，从而得到圆锥的高。再画出含有θ的直角三角形。",
        "working": "设截面圆圆心为M，则OM垂直于平面P，并与球半径13、截面圆半径5构成直角三角形，所以OM = √(13²−5²) = 12（5-12-13三角形）。V在直线OM上且在球面上、离P较远，因此与M分居O的两侧，VM = 13 + 12 = 25。所以圆锥的高为25，底面半径为5。由勾股定理，母线长为√(25²+5²) = √650。θ是轴VM与母线的夹角，故sinθ = 5/√650，sin²θ = 25/650 = 1/26。因此1/sin²θ = 26。验算：tanθ = 5/25 = 1/5，所以cotθ = 5，1/sin²θ = 1 + cot²θ = 1 + 25 = 26，结果一致。"
      }
    }
  },
  {
    "number": 11,
    "answer": "61",
    "tags": [
      "logical-deduction",
      "divisibility",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: n+4가 n²+20의 약수가 되는 양의 정수 n을 모두 찾아 그 합을 구하시오. (n은 양의 정수이며, 순서는 고려하지 않고 각 n을 한 번씩만 더한다. 답은 0 이상 999 이하의 정수이다.)",
        "hint": "n²+20을 n+4로 나눌 때의 나머지가 무엇인지 n²−16 = (n+4)(n−4)를 이용해 구해 보세요. 그러면 n+4가 어떤 고정된 수의 약수여야 하는지 알 수 있습니다. 그 수의 약수를 모두 늘어놓고, n이 양의 정수라는 조건으로 걸러낸 뒤 하나씩 확인하세요.",
        "working": "n²+20 = (n²−16) + 36 = (n+4)(n−4) + 36이므로 n+4가 n²+20을 나누는 것은 n+4가 36을 나누는 것과 동치이다. 36의 약수는 1, 2, 3, 4, 6, 9, 12, 18, 36이다. n이 양의 정수이면 n+4 ≥ 5이므로 1, 2, 3, 4는 n ≤ 0이 되어 제외된다. 남은 경우를 모두 확인한다: n+4=6이면 n=2, n²+20=24=6×4 성립. n+4=9이면 n=5, 45=9×5 성립. n+4=12이면 n=8, 84=12×7 성립. n+4=18이면 n=14, 216=18×12 성립. n+4=36이면 n=32, 1044=36×29 성립. 따라서 조건을 만족하는 n은 2, 5, 8, 14, 32뿐이고(약수 9개를 모두 검토함), 합은 2+5+8+14+32 = 61이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find all positive integers n such that n+4 divides n²+20, and find the sum of these n. (n is a positive integer; order does not matter and each n is counted once. The answer is an integer from 0 to 999.)",
        "hint": "Use n²−16 = (n+4)(n−4) to find the remainder when n²+20 is divided by n+4. This shows that n+4 must be a divisor of some fixed number. List all divisors of that number, filter them using the condition that n is positive, and check each remaining case.",
        "working": "Write n²+20 = (n²−16) + 36 = (n+4)(n−4) + 36. So n+4 divides n²+20 exactly when n+4 divides 36. The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36. Since n is positive, n+4 ≥ 5, so 1, 2, 3, 4 would give n ≤ 0 and are excluded. Check the remaining cases: n+4=6 gives n=2 and 24 = 6×4 works. n+4=9 gives n=5 and 45 = 9×5 works. n+4=12 gives n=8 and 84 = 12×7 works. n+4=18 gives n=14 and 216 = 18×12 works. n+4=36 gives n=32 and 1044 = 36×29 works. All nine divisors have been examined, so the valid n are exactly 2, 5, 8, 14, 32, and their sum is 2+5+8+14+32 = 61."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：求所有使n+4整除n²+20的正整数n，并求这些n的和。（n为正整数；不考虑顺序，每个n只计一次。答案是0到999之间的整数。）",
        "hint": "利用n²−16 = (n+4)(n−4)，求n²+20除以n+4的余数。由此可知n+4必须是某个固定数的约数。列出该数的所有约数，用n为正整数这一条件筛选，再逐一验证剩下的情形。",
        "working": "n²+20 = (n²−16) + 36 = (n+4)(n−4) + 36，所以n+4整除n²+20当且仅当n+4整除36。36的约数为1, 2, 3, 4, 6, 9, 12, 18, 36。因为n是正整数，n+4 ≥ 5，所以1, 2, 3, 4会使n ≤ 0，应排除。逐一验证其余情形：n+4=6时n=2，24 = 6×4成立；n+4=9时n=5，45 = 9×5成立；n+4=12时n=8，84 = 12×7成立；n+4=18时n=14，216 = 18×12成立；n+4=36时n=32，1044 = 36×29成立。九个约数已全部检查，所以满足条件的n恰为2, 5, 8, 14, 32，其和为2+5+8+14+32 = 61。"
      }
    }
  },
  {
    "number": 12,
    "answer": "84",
    "tags": [
      "law-of-cosines",
      "area",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 AB = 13, BC = 14, CA = 15이다. 코사인법칙으로 ∠B의 코사인 값을 구하고, 그로부터 얻은 사인 값을 이용하여 삼각형 ABC의 넓이를 구하시오. 답은 정수이다.",
        "hint": "∠B는 변 AB, BC 사이의 각이고 마주 보는 변은 CA입니다. 코사인법칙을 이 각에 맞게 세워 cos B를 구하세요. 삼각형의 내각은 0°와 180° 사이이므로 sin B의 부호가 정해집니다. 넓이는 두 변과 그 끼인각의 사인으로 계산할 수 있습니다.",
        "working": "코사인법칙에서 CA² = AB² + BC² − 2·AB·BC·cos B이므로 225 = 169 + 196 − 2·13·14·cos B = 365 − 364·cos B이다. 따라서 cos B = 140/364 = 5/13이다. B는 삼각형의 내각이라 0°와 180° 사이이므로 sin B > 0이고, sin²B = 1 − 25/169 = 144/169에서 sin B = 12/13이다. 넓이 = (1/2)·AB·BC·sin B = (1/2)·13·14·(12/13) = (1/2)·14·12 = 84이다. 헤론 공식으로 검산: s = (13+14+15)/2 = 21이고 넓이² = 21·(21−13)·(21−14)·(21−15) = 21·8·7·6 = 7056 = 84²이므로 넓이는 84로 일치한다."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, AB = 13, BC = 14, CA = 15. Use the law of cosines to find cos B, then use the resulting sine value to find the area of triangle ABC. The answer is an integer.",
        "hint": "Angle B lies between sides AB and BC, and the side opposite it is CA. Set up the law of cosines for that angle to get cos B. Since an interior angle of a triangle is between 0° and 180°, the sign of sin B is determined. The area can be computed from two sides and the sine of their included angle.",
        "working": "By the law of cosines, CA² = AB² + BC² − 2·AB·BC·cos B, so 225 = 169 + 196 − 2·13·14·cos B = 365 − 364·cos B. Hence cos B = 140/364 = 5/13. Angle B is an interior angle, between 0° and 180°, so sin B > 0, and sin²B = 1 − 25/169 = 144/169 gives sin B = 12/13. Area = (1/2)·AB·BC·sin B = (1/2)·13·14·(12/13) = (1/2)·14·12 = 84. Heron check: s = (13+14+15)/2 = 21 and area² = 21·(21−13)·(21−14)·(21−15) = 21·8·7·6 = 7056 = 84², so the area is 84, in agreement."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形ABC中，AB = 13，BC = 14，CA = 15。先用余弦定理求cos B，再利用由此得到的正弦值求三角形ABC的面积。答案是整数。",
        "hint": "∠B夹在边AB与BC之间，其对边是CA。针对这个角写出余弦定理，求出cos B。三角形的内角在0°到180°之间，因此sin B的符号可以确定。面积可由两边及其夹角的正弦计算。",
        "working": "由余弦定理，CA² = AB² + BC² − 2·AB·BC·cos B，即225 = 169 + 196 − 2·13·14·cos B = 365 − 364·cos B，所以cos B = 140/364 = 5/13。B是三角形内角，在0°到180°之间，故sin B > 0，由sin²B = 1 − 25/169 = 144/169得sin B = 12/13。面积 = (1/2)·AB·BC·sin B = (1/2)·13·14·(12/13) = (1/2)·14·12 = 84。海伦公式验算：s = (13+14+15)/2 = 21，面积² = 21·(21−13)·(21−14)·(21−15) = 21·8·7·6 = 7056 = 84²，所以面积为84，结果一致。"
      }
    }
  },
  {
    "number": 13,
    "answer": "23",
    "tags": [
      "chinese-remainder-theorem",
      "modular-exponentiation",
      "multiplicative-order"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 2^n ≡ 4 (mod 7)이고 동시에 2^n ≡ 8 (mod 11)을 만족하는 가장 작은 양의 정수 n을 구하시오.",
        "hint": "mod 7에서 2의 거듭제곱은 주기 3, mod 11에서는 주기 10으로 반복됩니다. 각 조건을 n에 대한 합동식으로 바꾼 뒤 중국인의 나머지 정리로 합치세요.",
        "working": "mod 7: 2^1=2, 2^2=4, 2^3=1이므로 2의 위수는 3이고 2^n ≡ 4 (mod 7)은 n ≡ 2 (mod 3)과 동치입니다. mod 11: 2^1,...,2^10 = 2,4,8,5,10,9,7,3,6,1로 모두 다르므로 위수는 10이고 2^n ≡ 8 (mod 11)은 n ≡ 3 (mod 10)과 동치입니다. 3과 10은 서로소이므로 중국인의 나머지 정리에 의해 법 30에서 해가 유일합니다. n = 3 + 10k로 놓으면 3+10k ≡ 2 (mod 3)에서 k ≡ 2 (mod 3)이므로 k=2, n=23입니다. 해는 n ≡ 23 (mod 30) 전체이고 그중 가장 작은 양의 정수는 23입니다(1~22는 이 합동류에 속하지 않음). 검산: 23 mod 3 = 2 이므로 2^23 ≡ 4 (mod 7), 23 mod 10 = 3 이므로 2^23 ≡ 8 (mod 11). 답은 23입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find the least positive integer n such that 2^n ≡ 4 (mod 7) and, at the same time, 2^n ≡ 8 (mod 11).",
        "hint": "Powers of 2 repeat with period 3 modulo 7 and period 10 modulo 11. Turn each condition into a congruence on n, then combine them with the Chinese Remainder Theorem.",
        "working": "Mod 7: 2^1=2, 2^2=4, 2^3=1, so the order of 2 is 3 and 2^n ≡ 4 (mod 7) is equivalent to n ≡ 2 (mod 3). Mod 11: 2^1,...,2^10 = 2,4,8,5,10,9,7,3,6,1 are all distinct, so the order is 10 and 2^n ≡ 8 (mod 11) is equivalent to n ≡ 3 (mod 10). Since 3 and 10 are coprime, the Chinese Remainder Theorem gives a unique solution class modulo 30. Write n = 3 + 10k; then 3 + 10k ≡ 2 (mod 3) gives k ≡ 2 (mod 3), so k=2 and n=23. The full solution set is n ≡ 23 (mod 30), and the least positive member is 23 (none of 1 to 22 lies in this class). Check: 23 mod 3 = 2 so 2^23 ≡ 4 (mod 7); 23 mod 10 = 3 so 2^23 ≡ 8 (mod 11). The answer is 23."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：求同时满足 2^n ≡ 4 (mod 7) 与 2^n ≡ 8 (mod 11) 的最小正整数 n。",
        "hint": "2的幂模7的周期为3，模11的周期为10。先把每个条件化为关于n的同余式，再用中国剩余定理合并。",
        "working": "模7：2^1=2，2^2=4，2^3=1，所以2的阶为3，2^n ≡ 4 (mod 7) 等价于 n ≡ 2 (mod 3)。模11：2^1,...,2^10 依次为 2,4,8,5,10,9,7,3,6,1，互不相同，所以阶为10，2^n ≡ 8 (mod 11) 等价于 n ≡ 3 (mod 10)。因为3与10互素，由中国剩余定理，模30的解类唯一。设 n = 3 + 10k，则 3 + 10k ≡ 2 (mod 3)，得 k ≡ 2 (mod 3)，取k=2，n=23。全部解为 n ≡ 23 (mod 30)，其中最小正整数是23（1到22都不在此同余类中）。检验：23 除以3余2，故 2^23 ≡ 4 (mod 7)；23 除以10余3，故 2^23 ≡ 8 (mod 11)。答案为23。"
      }
    }
  },
  {
    "number": 14,
    "answer": "7",
    "tags": [
      "circumcircle-circumcenter-and-circumradius",
      "cyclic-quadrilateral",
      "angle-chasing",
      "centroid"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 BC = 12이고, 무게중심을 G, 변 BC의 중점을 M이라 하자. AG = 6이다. 직선 AG가 삼각형 ABC의 외접원과 A가 아닌 점 D에서 다시 만난다. 선분 GD의 길이를 구하시오. (그림 설명: 외접원 위에 점 A, B, D, C가 이 순서로 놓여 사각형 ABDC를 이루고, 대각선 AD와 BC가 중점 M에서 만난다. G는 선분 AM 위에 있다.)",
        "hint": "무게중심은 중선을 2:1로 나눕니다. 사각형 ABDC는 원에 내접하므로 각도 추적으로 닮음 삼각형을 찾아 MA·MD = MB·MC를 얻으세요.",
        "working": "무게중심은 중선 AM을 꼭짓점 쪽에서 2:1로 나누므로 AG = (2/3)AM입니다. AG = 6이므로 AM = 9, GM = 3입니다. M은 BC의 중점이므로 MB = MC = 6입니다. 사각형 ABDC는 원에 내접하므로 각 MBD = 각 CBD = 각 CAD = 각 MAC (호 CD에 대한 원주각)이고 각 BMD = 각 AMC (맞꼭지각)입니다. 따라서 삼각형 MBD와 삼각형 MAC는 AA 닮음이므로 MB/MA = MD/MC, 즉 MA·MD = MB·MC = 36입니다. M은 현 BC 위의 내부점이므로 D는 A의 반대편에 있고, MD = 36/9 = 4입니다. G는 선분 AM 위에 있고 D는 M을 지나 그 반대쪽에 있으므로 GD = GM + MD = 3 + 4 = 7입니다. 존재성: BC = 12, 중선 AM = 9인 삼각형은 M에서 거리 9인 BC 밖의 점 A로 만들 수 있습니다. 답은 7입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, BC = 12. Let G be the centroid and M the midpoint of side BC. Given AG = 6. Line AG meets the circumcircle of triangle ABC again at a point D different from A. Find the length GD. (Diagram description: on the circumcircle the points A, B, D, C lie in this order forming quadrilateral ABDC; the diagonals AD and BC meet at M, the midpoint of BC. G lies on segment AM.)",
        "hint": "The centroid divides a median in the ratio 2:1. Since ABDC is cyclic, use angle chasing to find similar triangles and obtain MA * MD = MB * MC.",
        "working": "The centroid divides median AM in the ratio 2:1 from the vertex, so AG = (2/3)AM. Since AG = 6, AM = 9 and GM = 3. M is the midpoint of BC, so MB = MC = 6. Quadrilateral ABDC is cyclic, so angle MBD = angle CBD = angle CAD = angle MAC (inscribed angles on arc CD), and angle BMD = angle AMC (vertical angles). Hence triangles MBD and MAC are similar by AA, giving MB/MA = MD/MC, that is MA * MD = MB * MC = 36. M is an interior point of chord BC, so D lies on the opposite side of M from A, and MD = 36/9 = 4. G lies on segment AM and D lies beyond M, so GD = GM + MD = 3 + 4 = 7. Existence: a triangle with BC = 12 and median AM = 9 exists by taking A at distance 9 from M off line BC. The answer is 7."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形ABC中，BC = 12，G为重心，M为边BC的中点，且 AG = 6。直线AG与三角形ABC的外接圆再交于异于A的点D。求线段GD的长。（图形说明：外接圆上的点A、B、D、C依此顺序构成四边形ABDC；对角线AD与BC交于BC的中点M；G在线段AM上。）",
        "hint": "重心把中线按2:1分割。由于ABDC圆内接，用角度追踪找出相似三角形，得到 MA * MD = MB * MC。",
        "working": "重心把中线AM从顶点起按2:1分割，所以 AG = (2/3)AM。由 AG = 6 得 AM = 9，GM = 3。M是BC中点，所以 MB = MC = 6。四边形ABDC内接于圆，所以 角MBD = 角CBD = 角CAD = 角MAC（同弧CD所对圆周角），又 角BMD = 角AMC（对顶角）。因此三角形MBD与三角形MAC由AA相似，得 MB/MA = MD/MC，即 MA * MD = MB * MC = 36。M是弦BC的内点，所以D与A在M的两侧，MD = 36/9 = 4。G在线段AM上，D在M的另一侧，所以 GD = GM + MD = 3 + 4 = 7。存在性：取到M距离为9且不在直线BC上的点A，即得BC = 12、中线AM = 9的三角形。答案为7。"
      }
    }
  },
  {
    "number": 15,
    "answer": "16",
    "tags": [
      "function",
      "perfect-square",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양의 정수 n에 대해 f(n) = n^2 + 60이라 하자. f(n)이 완전제곱수가 되는 모든 양의 정수 n의 합을 구하시오.",
        "hint": "f(n) = m^2으로 놓고 (m - n)(m + n) = 60으로 바꾸세요. m - n과 m + n의 홀짝이 같다는 사실로 가능한 인수쌍을 걸러 내세요.",
        "working": "f(n) = m^2 (m은 양의 정수)이라 하면 m^2 - n^2 = 60, 즉 (m - n)(m + n) = 60입니다. 60 > 0이고 m + n > 0이므로 m - n = a > 0, m + n = b이며 ab = 60, a < b입니다. (m + n) - (m - n) = 2n은 짝수이므로 a와 b는 홀짝이 같아야 합니다. 곱 60이 짝수이므로 둘 다 홀수일 수 없고, 따라서 둘 다 짝수여야 합니다. a < b인 인수쌍 (1,60), (2,30), (3,20), (4,15), (5,12), (6,10) 중 둘 다 짝수인 것은 (2,30), (6,10)뿐입니다. n = (b - a)/2 이므로 (2,30)에서 n = 14, (6,10)에서 n = 2입니다. 검산: 14^2 + 60 = 256 = 16^2, 2^2 + 60 = 64 = 8^2. 다른 인수쌍은 홀짝이 달라 n이 정수가 아니므로 해가 없습니다. 따라서 해는 n = 2, 14뿐이고 합은 16입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: For a positive integer n, let f(n) = n^2 + 60. Find the sum of all positive integers n for which f(n) is a perfect square.",
        "hint": "Set f(n) = m^2 and rewrite it as (m - n)(m + n) = 60. Use the fact that m - n and m + n have the same parity to filter the possible factor pairs.",
        "working": "Let f(n) = m^2 with m a positive integer. Then m^2 - n^2 = 60, i.e. (m - n)(m + n) = 60. Since 60 > 0 and m + n > 0, put a = m - n > 0 and b = m + n, so ab = 60 and a < b. Because b - a = 2n is even, a and b must have the same parity. The product 60 is even, so they cannot both be odd, hence both are even. Among the pairs with a < b: (1,60), (2,30), (3,20), (4,15), (5,12), (6,10), only (2,30) and (6,10) are both even. Since n = (b - a)/2, (2,30) gives n = 14 and (6,10) gives n = 2. Check: 14^2 + 60 = 256 = 16^2 and 2^2 + 60 = 64 = 8^2. The other pairs have mixed parity, so n would not be an integer. Thus the solutions are exactly n = 2 and n = 14, and the sum is 16."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对正整数n，设 f(n) = n^2 + 60。求使 f(n) 为完全平方数的所有正整数n之和。",
        "hint": "设 f(n) = m^2，改写为 (m - n)(m + n) = 60。利用 m - n 与 m + n 奇偶性相同来筛选可能的因数对。",
        "working": "设 f(n) = m^2（m为正整数），则 m^2 - n^2 = 60，即 (m - n)(m + n) = 60。因为60 > 0且 m + n > 0，令 a = m - n > 0，b = m + n，则 ab = 60 且 a < b。由于 b - a = 2n 为偶数，a与b奇偶性必须相同。乘积60是偶数，二者不能都是奇数，所以都是偶数。满足 a < b 的因数对 (1,60)、(2,30)、(3,20)、(4,15)、(5,12)、(6,10) 中，只有 (2,30) 与 (6,10) 全为偶数。因为 n = (b - a)/2，(2,30) 给出 n = 14，(6,10) 给出 n = 2。检验：14^2 + 60 = 256 = 16^2，2^2 + 60 = 64 = 8^2。其余因数对奇偶不同，n不是整数，无解。所以解恰为 n = 2 和 n = 14，和为16。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2021 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
