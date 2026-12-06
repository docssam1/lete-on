// GFIELD-authored item-specific practice linked to 2023 AIME II questions.
// Original contest solutions remain the reference; these are analogous practice items.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "arithmetic-sequence",
      "linear-equation"
    ],
    "answer": "180",
    "version": {
      "ko": {
        "prompt": "과수원에 있는 여섯 사과나무의 사과 수는 등차수열을 이룬다. 가장 많은 나무의 사과 수는 가장 적은 나무의 두 배이고, 여섯 나무의 사과 수를 모두 더하면 810개이다. 가장 많은 나무의 사과 수를 구하여라.",
        "hint": "첫째 항을 a, 공차를 d로 두고 끝 항 조건과 전체 합을 각각 식으로 나타내자.",
        "working": "1. 사과 수를 a, a+d, a+2d, …, a+5d로 놓는다. 사과 수가 증가하므로 d≥0이다.\n2. 가장 많은 수가 가장 적은 수의 두 배이므로 a+5d=2a, 따라서 a=5d이다.\n3. 여섯 항의 합은 6a+15d=810이다. a=5d를 대입하면 45d=810이므로 d=18이다.\n4. 가장 큰 항은 a+5d=10d=180이다."
      },
      "en": {
        "prompt": "The numbers of apples on six trees in an orchard form an arithmetic sequence. The largest number is twice the smallest, and the six trees have 810 apples altogether. Find the largest number of apples on any one tree.",
        "hint": "Let the first term be a and the common difference be d. Translate the endpoint condition and the total separately.",
        "working": "1. Write the six counts as a, a+d, a+2d, …, a+5d, with d≥0.\n2. The largest count is twice the smallest, so a+5d=2a and a=5d.\n3. The sum is 6a+15d=810. Substituting a=5d gives 45d=810, so d=18.\n4. The largest count is a+5d=10d=180."
      },
      "zh-Hans": {
        "prompt": "果园里六棵苹果树的苹果数量构成等差数列。最多的一棵树的苹果数是最少的一棵的两倍，六棵树共有810个苹果。求苹果最多的那棵树有多少个苹果。",
        "hint": "设首项为a、公差为d，分别把首尾项的关系和总数写成方程。",
        "working": "1. 设六棵树的苹果数依次为a、a+d、a+2d、…、a+5d，且d≥0。\n2. 最大值是最小值的两倍，所以a+5d=2a，得a=5d。\n3. 六项和为6a+15d=810。代入a=5d，得到45d=810，因此d=18。\n4. 最大项为a+5d=10d=180。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "palindrome",
      "number-base",
      "systematic-listing"
    ],
    "answer": "868",
    "version": {
      "ko": {
        "prompt": "1000보다 작은 자연수 중 십진법으로 읽어도 회문수이고 육진법으로 읽어도 회문수인 가장 큰 수를 구하여라. 회문수는 앞에서 읽은 숫자와 뒤에서 읽은 숫자가 같은 수이다.",
        "hint": "1000보다 작은 네 자리 육진수의 첫 숫자는 1, 2, 3, 4 중 하나다. 가장 큰 첫 숫자부터 네 자리 회문수를 차례로 확인하자.",
        "working": "1. 세 자리 이하의 육진수는 최대 555₆=215이므로, 1000보다 큰 후보는 네 자리 육진수이다. 네 자리 회문수는 abba₆ 꼴이다.\n2. 첫 숫자가 4이면 값은 4·6³+b·6²+b·6+4=868+42b이다. 1000보다 작으려면 b=0,1,2,3뿐이다. 따라서 이 경우 후보는 868, 910, 952, 994이다.\n3. 994, 952, 910은 십진 회문수가 아니지만 868은 십진 회문수이고 868=4004₆이다.\n4. 첫 숫자가 3 이하인 네 자리 육진수는 868보다 작다. 따라서 가장 큰 수는 868이다."
      },
      "en": {
        "prompt": "Find the greatest positive integer less than 1000 that is a palindrome in both base ten and base six. A palindrome reads the same from left to right and from right to left.",
        "hint": "A four-digit base-six palindrome below 1000 has first digit 1, 2, 3, or 4. Start with the largest possible first digit and list its candidates.",
        "working": "1. A base-six number with at most three digits is at most 555₆=215, so any candidate above 215 has four base-six digits and the form abba₆.\n2. If the first digit is 4, its value is 4·6³+b·6²+b·6+4=868+42b. The bound below 1000 forces b=0,1,2, or 3, giving 868, 910, 952, and 994.\n3. The numbers 994, 952, and 910 are not decimal palindromes, while 868 is; indeed 868=4004₆.\n4. Every four-digit base-six palindrome with first digit at most 3 is less than 868. Therefore the greatest qualifying integer is 868."
      },
      "zh-Hans": {
        "prompt": "求小于1000的最大正整数，使它用十进制和六进制表示时都是回文数。回文数从左向右与从右向左读都相同。",
        "hint": "小于1000的四位六进制回文数，首位只能是1、2、3或4。先从最大的首位开始列举。",
        "working": "1. 不超过三位的六进制数最大为555₆=215，所以大于215的候选数是四位六进制回文数abba₆。\n2. 若首位为4，其数值为4·6³+b·6²+b·6+4=868+42b。小于1000要求b只能为0、1、2或3，因此候选为868、910、952、994。\n3. 994、952、910都不是十进制回文数，而868是；并且868=4004₆。\n4. 首位不超过3的四位六进制回文数都小于868。因此所求最大数为868。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "angle-chasing",
      "law-of-sines",
      "trigonometry"
    ],
    "answer": "160",
    "version": {
      "ko": {
        "prompt": "이등변직각삼각형 ABC에서 ∠A=90°이고 AB=AC이다. 삼각형 내부의 점 P가 ∠PAB=∠PBC=∠PCA를 만족한다. AP=8일 때, 삼각형 ABC의 넓이를 구하여라.",
        "hint": "세 같은 각을 θ라 두면 삼각형 APC는 직각삼각형이다. APC와 ABP에서 사인 법칙을 각각 사용하자.",
        "working": "1. 공통 각을 θ, AB=AC=L이라 하자. ∠PAC=90°−θ이고 ∠PCA=θ이므로 ∠APC=90°이다. 따라서 L=AC=8/sinθ이다.\n2. 삼각형 ABP에서 ∠A=θ, ∠B=45°−θ이므로 ∠P=135°이다. 사인 법칙에서 8/sin(45°−θ)=L/sin135°, 즉 8sin135°=L sin(45°−θ)이다.\n3. L=8/sinθ를 대입하면 sinθ=√2 sin(45°−θ)=cosθ−sinθ이다. 따라서 tanθ=1/2이고 sin²θ=1/5이다.\n4. L²=64/sin²θ=320이므로 삼각형의 넓이는 L²/2=160이다."
      },
      "en": {
        "prompt": "Triangle ABC is isosceles right with ∠A=90° and AB=AC. An interior point P satisfies ∠PAB=∠PBC=∠PCA. If AP=8, find the area of triangle ABC.",
        "hint": "Let the three equal angles be θ. Triangle APC is right; then apply the Law of Sines in APC and ABP.",
        "working": "1. Let the common angle be θ and let AB=AC=L. Since ∠PAC=90°−θ and ∠PCA=θ, triangle APC has ∠APC=90°. Thus L=AC=8/sinθ.\n2. In triangle ABP, the angles at A and B are θ and 45°−θ, so ∠APB=135°. The Law of Sines gives 8/sin(45°−θ)=L/sin135°, or 8sin135°=L sin(45°−θ).\n3. Substitute L=8/sinθ. Then sinθ=√2 sin(45°−θ)=cosθ−sinθ, so tanθ=1/2 and sin²θ=1/5.\n4. Hence L²=64/sin²θ=320, and the area is L²/2=160."
      },
      "zh-Hans": {
        "prompt": "等腰直角三角形ABC中，∠A=90°且AB=AC。三角形内部一点P满足∠PAB=∠PBC=∠PCA。若AP=8，求三角形ABC的面积。",
        "hint": "设三个相等的角为θ。三角形APC是直角三角形；再分别在APC和ABP中使用正弦定理。",
        "working": "1. 设公共角为θ，且AB=AC=L。因为∠PAC=90°−θ、∠PCA=θ，所以∠APC=90°，从而L=AC=8/sinθ。\n2. 在三角形ABP中，A、B两角分别为θ和45°−θ，因此∠APB=135°。由正弦定理，8/sin(45°−θ)=L/sin135°，即8sin135°=L sin(45°−θ)。\n3. 代入L=8/sinθ，得sinθ=√2 sin(45°−θ)=cosθ−sinθ，所以tanθ=1/2，sin²θ=1/5。\n4. 因此L²=64/sin²θ=320，三角形面积为L²/2=160。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "system-of-equations",
      "factoring",
      "symmetry-algebra"
    ],
    "answer": "156",
    "version": {
      "ko": {
        "prompt": "실수 x,y,z가 다음 연립방정식을 만족한다.\nxy+2z=24,\nyz+2x=24,\nzx+2y=24.\n가능한 모든 x값의 제곱의 합을 구하여라.",
        "hint": "먼저 x=y=z인 경우를 따로 다룬다. 그렇지 않으면 대칭성으로 x≠z라 두고 두 식을 빼 보자.",
        "working": "1. x=y=z=t이면 t²+2t=24이므로 (t−4)(t+6)=0, 따라서 t=4 또는 −6이다.\n2. 이제 모든 변수가 같은 경우가 아니라고 하자. 대칭성에 따라 x≠z인 해를 살펴도 충분하다. 첫째 식에서 둘째 식을 빼면 (y−2)(x−z)=0이므로 y=2이다.\n3. y=2를 원래 식에 넣으면 첫째 식에서 x+z=12, 셋째 식에서 xz=20을 얻는다. 따라서 x,z는 u²−12u+20=0의 두 근 2와 10이다. 이 값들은 원래 세 식도 만족한다.\n4. 가능한 x값은 −6, 2, 4, 10이다. 제곱의 합은 36+4+16+100=156이다."
      },
      "en": {
        "prompt": "Real numbers x,y,z satisfy\nxy+2z=24,\nyz+2x=24,\nzx+2y=24.\nFind the sum of the squares of all possible values of x.",
        "hint": "Handle x=y=z first. Otherwise, by symmetry consider a solution with x≠z and subtract two equations.",
        "working": "1. If x=y=z=t, then t²+2t=24, so (t−4)(t+6)=0 and t=4 or −6.\n2. Now suppose the variables are not all equal. By symmetry it is enough to examine a solution with x≠z. Subtracting the second equation from the first gives (y−2)(x−z)=0, so y=2.\n3. Substituting y=2 into the original equations gives x+z=12 and xz=20. Thus x and z are the roots 2 and 10 of u²−12u+20=0; these values satisfy all three equations.\n4. The possible x-values are −6, 2, 4, and 10. Their squares sum to 36+4+16+100=156."
      },
      "zh-Hans": {
        "prompt": "实数x、y、z满足方程组\nxy+2z=24，\nyz+2x=24，\nzx+2y=24。\n求x所有可能取值的平方和。",
        "hint": "先处理x=y=z的情况。若三者不全相等，可利用对称性设x≠z，再将两个方程相减。",
        "working": "1. 若x=y=z=t，则t²+2t=24，即(t−4)(t+6)=0，所以t=4或−6。\n2. 现设三个变量不全相等。由对称性，只需考察x≠z的解。第一式减第二式得(y−2)(x−z)=0，因此y=2。\n3. 将y=2代回原方程，得到x+z=12、xz=20。因此x、z是u²−12u+20=0的两个根2和10；这两个取值也确实满足全部三个方程。\n4. x的所有可能值为−6、2、4、10。平方和为36+4+16+100=156。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "fraction",
      "greatest-common-divisor",
      "casework"
    ],
    "answer": "97",
    "version": {
      "ko": {
        "prompt": "양의 유리수 r에 대하여 r과 21r을 각각 기약분수로 나타낸다. 두 기약분수에서 분자와 분모의 합이 서로 같다고 하자. 이 조건을 만족하는 모든 r의 합을 기약분수 m/n으로 나타낼 때 m+n을 구하여라.",
        "hint": "r=a/b를 서로소인 양의 정수 a,b로 놓고 g=gcd(b,21)의 가능한 값을 나누어 살펴보자.",
        "working": "1. r=a/b, gcd(a,b)=1이라 두고 g=gcd(b,21)이라 하자. 21이 제곱인수를 갖지 않으므로 21r의 기약분수는 (21a/g)/(b/g)이다. 따라서 조건은 a+b=(21a+b)/g이다.\n2. g=1이면 a+b=21a+b라서 a=0이 되어 불가능하다. g=21이면 21a+21b=21a+b라서 b=0이 되어 불가능하다.\n3. g=3이면 3a+3b=21a+b, 즉 b=9a이다. 서로소 조건과 gcd(b,21)=3에 따라 a=1,b=9이고 r=1/9이다.\n4. g=7이면 7a+7b=21a+b, 즉 3b=7a이다. 서로소 조건에서 a=3,b=7이므로 r=3/7이다.\n5. 가능한 r의 합은 1/9+3/7=34/63이다. 34와 63은 서로소이므로 m+n=34+63=97이다."
      },
      "en": {
        "prompt": "For a positive rational number r, write both r and 21r in lowest terms. Suppose the sum of numerator and denominator is the same for the two reduced fractions. If the sum of all such r is m/n in lowest terms, find m+n.",
        "hint": "Write r=a/b with coprime positive integers a,b and split into the possible values of g=gcd(b,21).",
        "working": "1. Let r=a/b with gcd(a,b)=1, and set g=gcd(b,21). Since 21 is squarefree, 21r reduces to (21a/g)/(b/g). The condition becomes a+b=(21a+b)/g.\n2. If g=1, then a+b=21a+b forces a=0. If g=21, then 21a+21b=21a+b forces b=0. Both are impossible.\n3. If g=3, then 3a+3b=21a+b, so b=9a. Coprimality and gcd(b,21)=3 give a=1,b=9, hence r=1/9.\n4. If g=7, then 7a+7b=21a+b, so 3b=7a. Coprimality gives a=3,b=7, hence r=3/7.\n5. The sum is 1/9+3/7=34/63. Since 34 and 63 are coprime, m+n=34+63=97."
      },
      "zh-Hans": {
        "prompt": "对正有理数r，分别把r和21r化为最简分数。已知这两个最简分数的分子与分母之和相等。若所有满足条件的r之和为最简分数m/n，求m+n。",
        "hint": "设r=a/b，其中a、b为互质正整数，并按g=gcd(b,21)的可能取值分类。",
        "working": "1. 设r=a/b且gcd(a,b)=1，并令g=gcd(b,21)。由于21没有平方因子，21r约分后为(21a/g)/(b/g)。条件化为a+b=(21a+b)/g。\n2. 若g=1，则a+b=21a+b推出a=0；若g=21，则21a+21b=21a+b推出b=0。两种情况都不可能。\n3. 若g=3，则3a+3b=21a+b，所以b=9a。结合a、b互质及gcd(b,21)=3，得a=1、b=9，因此r=1/9。\n4. 若g=7，则7a+7b=21a+b，所以3b=7a。由互质条件得a=3、b=7，因此r=3/7。\n5. 所有符合条件的r之和为1/9+3/7=34/63。34与63互质，所以m+n=34+63=97。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "geometric-probability",
      "independent-events",
      "casework"
    ],
    "answer": "35",
    "version": {
      "ko": {
        "prompt": "단위 정사각형 세 개를 변끼리 붙여 ㄴ자 모양 영역 S를 만든다. 영역 안에서 점 A와 B를 서로 독립적으로, 균일한 확률로 고른다. 선분 AB의 중점이 다시 S 안에 있을 확률을 m/n으로 나타낼 때 m+n을 구하여라.",
        "hint": "S는 [0,2]×[0,2] 정사각형에서 오른쪽 위 단위 정사각형을 뺀 모양이다. 중점이 빠진 칸에 들어가는 조건을 좌표의 합으로 바꾸자.",
        "working": "1. S를 [0,1]×[0,1], [0,1]×[1,2], [1,2]×[0,1]의 합집합으로 놓는다. 중점은 항상 [0,2]×[0,2] 안에 있다.\n2. 중점이 S 밖에 있는 것은 x_A+x_B>2와 y_A+y_B>2가 동시에 성립할 때뿐이다. 두 조건을 만족하려면 한 점은 위쪽 왼팔 칸, 다른 점은 오른쪽 아래 칸에 있어야 한다.\n3. 두 점이 서로 다른 두 칸에 놓이는 순서 있는 경우의 확률은 2·(1/3)·(1/3)=2/9이다. 이때 x좌표 합이 2를 넘을 확률은 1/2이고 y좌표 합도 2를 넘을 확률은 1/2이다. 네 좌표는 독립이므로 두 조건이 함께 성립할 확률은 1/4이다.\n4. 따라서 중점이 영역 밖일 확률은 (2/9)(1/4)=1/18이다. 영역 안에 있을 확률은 17/18이므로 m+n=17+18=35이다."
      },
      "en": {
        "prompt": "Three unit squares joined edge-to-edge form an L-shaped region S. Points A and B are chosen independently and uniformly from S. If the probability that the midpoint of segment AB also lies in S is m/n in lowest terms, find m+n.",
        "hint": "View S as the 2-by-2 square with its upper-right unit square removed. Express the condition that the midpoint enters the missing square using coordinate sums.",
        "working": "1. Write S as [0,1]×[0,1] ∪ [0,1]×[1,2] ∪ [1,2]×[0,1]. The midpoint always lies in the full square [0,2]×[0,2].\n2. It misses S exactly when x_A+x_B>2 and y_A+y_B>2. These inequalities require one point in the upper-left arm and the other in the lower-right arm.\n3. The probability of those two ordered square assignments is 2·(1/3)·(1/3)=2/9. Conditional on them, each coordinate-sum inequality has probability 1/2, and the x and y coordinates are independent, so both hold with probability 1/4.\n4. Thus the midpoint is outside with probability (2/9)(1/4)=1/18. The desired probability is 17/18, giving m+n=17+18=35."
      },
      "zh-Hans": {
        "prompt": "三个单位正方形沿边拼成一个L形区域S。在S内独立且均匀地选取两点A、B。若线段AB的中点也落在S内的概率为最简分数m/n，求m+n。",
        "hint": "把S看成一个2×2正方形去掉右上角的单位正方形。用坐标和表示中点落入缺失小方格的条件。",
        "working": "1. 将S写成[0,1]×[0,1]、[0,1]×[1,2]和[1,2]×[0,1]的并集。中点始终位于完整的[0,2]×[0,2]正方形内。\n2. 中点落在S外，当且仅当x_A+x_B>2且y_A+y_B>2。要同时满足这两个不等式，两点必须分别落在左上臂和右下臂。\n3. 两种有序方格分配的概率为2·(1/3)·(1/3)=2/9。在此条件下，每个坐标和超过2的概率都是1/2；x、y坐标彼此独立，所以两个条件同时成立的概率为1/4。\n4. 因而中点落在区域外的概率为(2/9)(1/4)=1/18，落在区域内的概率为17/18，所以m+n=17+18=35。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "arrangements-with-restrictions",
      "multiplication-principle",
      "casework"
    ],
    "answer": "352",
    "version": {
      "ko": {
        "prompt": "정십각형의 열 꼭짓점을 각각 빨강 또는 파랑으로 칠한다. 같은 색으로 칠한 네 꼭짓점이 직사각형을 이루는 일이 없도록 칠하는 방법은 몇 가지인가? 직사각형의 변은 꼭짓점을 잇는 현일 수 있다.",
        "hint": "원에 내접하는 직사각형의 두 대각선은 지름이다. 서로 마주 보는 다섯 쌍을 각 색이 모두 같은 경우와 색이 섞인 경우로 분류하자.",
        "working": "1. 원에 내접하는 직사각형은 대각선이 모두 원의 지름이므로, 정십각형의 직사각형은 서로 다른 두 대척점 쌍으로 정해진다.\n2. 다섯 대척점 쌍은 빨강-빨강, 파랑-파랑, 혼합(두 가지) 중 하나이다. 같은 색 대척점 쌍이 두 개 있으면 단색 직사각형이 생기므로 빨강 쌍과 파랑 쌍은 각각 최대 하나여야 한다.\n3. 빨강 쌍 0개·파랑 쌍 0개일 때 2⁵가지, 한 색 쌍만 1개일 때 각각 5·2⁴가지이다. 두 색 쌍이 각각 1개일 때는 빨강 쌍 5가지, 파랑 쌍 4가지, 나머지 세 쌍은 2³가지이므로 5·4·2³가지이다.\n4. 합은 2⁵+5·2⁴+5·2⁴+5·4·2³=352이다."
      },
      "en": {
        "prompt": "Each of the ten vertices of a regular decagon is colored red or blue. How many colorings have no rectangle whose four vertices are all the same color? The sides of a rectangle may be chords joining the vertices.",
        "hint": "A rectangle inscribed in a circle has both diagonals as diameters. Classify the five antipodal pairs as solid red, solid blue, or mixed.",
        "working": "1. The diagonals of an inscribed rectangle are diameters, so each rectangle is determined by two distinct antipodal pairs of the decagon.\n2. Each of the five antipodal pairs is red-red, blue-blue, or mixed (two orientations). A monochromatic rectangle occurs exactly when two pairs are both solid red or two are both solid blue. Thus each solid color may appear on at most one pair.\n3. With zero solid pairs there are 2⁵ colorings. With exactly one red or exactly one blue pair there are 5·2⁴ ways for each case. With one pair of each solid color there are 5·4·2³ ways.\n4. The total is 2⁵+5·2⁴+5·2⁴+5·4·2³=352."
      },
      "zh-Hans": {
        "prompt": "正十边形的十个顶点分别涂成红色或蓝色。若不存在四个同色顶点构成的矩形，有多少种涂色方法？矩形的边可以是连接顶点的弦。",
        "hint": "圆内接矩形的两条对角线都是直径。把五对对径顶点分为同为红色、同为蓝色或颜色混合三类。",
        "working": "1. 圆内接矩形的对角线都是直径，因此十边形中的每个矩形由两对不同的对径顶点确定。\n2. 每对对径顶点可为红红、蓝蓝或混色（两种排列）。若两对都为红红或两对都为蓝蓝，就会形成同色矩形。因此红红和蓝蓝的顶点对各至多出现一对。\n3. 两种纯色对都没有时，有2⁵种。仅有一对红红或仅有一对蓝蓝时，各有5·2⁴种。红红、蓝蓝各一对时，有5·4·2³种。\n4. 总数为2⁵+5·2⁴+5·2⁴+5·4·2³=352。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "roots-of-unity",
      "polynomial",
      "complex-number"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "ω=e^(2πi/5)라 하자. 다음 곱을 구하여라.\n∏(k=0부터 4까지) (1+ω^k+ω^(2k)).",
        "hint": "P(x)=x²+x+1의 두 근 β는 1이 아닌 세제곱근이다. 각 β에 대하여 다섯 번째 단위근을 곱해 보자.",
        "working": "1. P(x)=x²+x+1이라 놓으면 구하는 값은 ∏_{k=0}^4 P(ω^k)이다. P의 두 근을 β,β²라 하면 β³=1이고 β≠1이다.\n2. P(x)=(x−β)(x−β²)로 인수분해하고 곱의 순서를 바꾸면 ∏_{k=0}^4P(ω^k)=∏_{γ∈{β,β²}}∏_{k=0}^4(ω^k−γ)이다.\n3. x⁵−1=∏_{k=0}^4(x−ω^k)이므로 각 γ에 대하여 ∏_{k=0}^4(ω^k−γ)=1−γ⁵이다. 따라서 전체 곱은 (1−β⁵)(1−(β²)⁵)이다.\n4. β³=1이므로 β⁵=β², (β²)⁵=β이다. 곱은 (1−β)(1−β²)=1−(β+β²)+β³=3이다."
      },
      "en": {
        "prompt": "Let ω=e^(2πi/5). Evaluate\n∏(k=0 to 4) (1+ω^k+ω^(2k)).",
        "hint": "The two roots β of P(x)=x²+x+1 are nontrivial cube roots of unity. For each root, take the product over all fifth roots of unity.",
        "working": "1. Set P(x)=x²+x+1. The requested product is ∏_{k=0}^4P(ω^k). Let the roots of P be β and β², where β³=1 and β≠1.\n2. Factoring P and reordering the factors gives ∏_{k=0}^4P(ω^k)=∏_{γ∈{β,β²}}∏_{k=0}^4(ω^k−γ).\n3. Since x⁵−1=∏_{k=0}^4(x−ω^k), each inner product equals 1−γ⁵. The desired product is (1−β⁵)(1−(β²)⁵).\n4. Using β³=1, we have β⁵=β² and (β²)⁵=β. Thus the product is (1−β)(1−β²)=1−(β+β²)+β³=3."
      },
      "zh-Hans": {
        "prompt": "设ω=e^(2πi/5)，求\n∏(k从0到4) (1+ω^k+ω^(2k))。",
        "hint": "多项式P(x)=x²+x+1的两个根β是非平凡三次单位根。对每个根，计算它与所有五次单位根对应因子的乘积。",
        "working": "1. 令P(x)=x²+x+1。所求为∏_{k=0}^4P(ω^k)。设P的两个根为β和β²，其中β³=1且β≠1。\n2. 将P因式分解并交换乘积顺序，得到∏_{k=0}^4P(ω^k)=∏_{γ∈{β,β²}}∏_{k=0}^4(ω^k−γ)。\n3. 因为x⁵−1=∏_{k=0}^4(x−ω^k)，每个内层乘积等于1−γ⁵。因此所求为(1−β⁵)(1−(β²)⁵)。\n4. 利用β³=1，得β⁵=β²且(β²)⁵=β。于是乘积为(1−β)(1−β²)=1−(β+β²)+β³=3。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "power-of-a-point",
      "radical-axis",
      "trapezoid"
    ],
    "answer": "39",
    "version": {
      "ko": {
        "prompt": "두 원 ω₁, ω₂가 서로 다른 두 점 P,Q에서 만난다. P에 더 가까운 공통접선이 두 원과 만나는 접점을 각각 A,B라 하고, P를 지나 AB와 평행한 직선이 두 원과 다시 만나는 점을 각각 X,Y라 하자. PX=8, PY=16, PQ=5일 때 사다리꼴 XABY의 넓이가 m√n이고 n은 제곱인수가 없는 양의 정수이다. m+n을 구하여라.",
        "hint": "AB의 중점 M은 두 원의 근축 PQ 위에 있다. 먼저 X,Y가 P의 서로 반대쪽에 있음을 보이고, M에 대한 점의 거리를 이용하자.",
        "working": "1. P=(0,0), X=(-8,0), Y=(16,0)으로 둡니다. 두 원의 중심은 각각 O₁=(-4,c₁), O₂=(8,c₂)이고, P에서 접선까지의 거리를 d라 하면 공통접선은 y=−d입니다.\n2. 첫 원의 반지름은 c₁+d이고, 현 PX의 반길이는 4이므로 (c₁+d)²=c₁²+4²입니다. 따라서 c₁=(16−d²)/(2d)입니다. 마찬가지로 c₂=(64−d²)/(2d)입니다.\n3. 두 원의 방정식을 빼면 근축 PQ는 24x+2(c₂−c₁)y=0이고, c₂−c₁=24/d이므로 x=−2y/d입니다. 이를 첫 원의 방정식 x²+y²+8x−2c₁y=0에 대입해 P 이외의 교점 Q를 구하면 PQ²=(32−d²)²/(d²+4)입니다.\n4. PQ=5이므로 u=d²라 두어 (32−u)²=25(u+4)를 풉니다. u²−89u+924=0=(u−12)(u−77)이므로 d²=12 또는 77입니다. P에 더 가까운 공통접선을 택하므로 d=√12=2√3입니다.\n5. XY는 24이고 접점 A,B의 가로 좌표는 두 원 중심의 가로 좌표 −4,8과 같으므로 AB=12입니다. 사다리꼴 넓이는 (24+12)(2√3)/2=36√3이므로 m+n=36+3=39입니다."
      },
      "en": {
        "prompt": "Two circles ω₁ and ω₂ intersect at P and Q. Their common tangent closer to P touches the circles at A and B, respectively. The line through P parallel to AB meets the circles again at X and Y, respectively. Suppose PX=8, PY=16, and PQ=5. If the area of trapezoid XABY is m√n, where n is squarefree, find m+n.",
        "hint": "The midpoint M of AB lies on the radical axis PQ. First show X and Y lie on opposite sides of P, then use the power of M.",
        "working": "1. Set P=(0,0), X=(-8,0), and Y=(16,0). The circle centres are O₁=(-4,c₁) and O₂=(8,c₂). If d is the distance from P to the common tangent, write that tangent as y=−d.\n2. The first radius is c₁+d, and half of chord PX is 4, so (c₁+d)²=c₁²+4². Hence c₁=(16−d²)/(2d). Similarly, c₂=(64−d²)/(2d).\n3. Subtracting the circle equations gives the radical axis PQ: 24x+2(c₂−c₁)y=0. Since c₂−c₁=24/d, we get x=−2y/d. Substitution into the first circle x²+y²+8x−2c₁y=0 gives the second intersection Q and PQ²=(32−d²)²/(d²+4).\n4. Since PQ=5, set u=d² and solve (32−u)²=25(u+4). This gives u²−89u+924=0=(u−12)(u−77), so d²=12 or 77. The tangent nearer P has d=√12=2√3.\n5. The lower base XY is 24. The tangent points A,B have the same horizontal coordinates as the centres, −4 and 8, so AB=12. The trapezoid's area is (24+12)(2√3)/2=36√3, and m+n=36+3=39."
      },
      "zh-Hans": {
        "prompt": "两圆ω₁、ω₂交于不同两点P、Q。离P较近的公切线分别切两圆于A、B。过P作平行于AB的直线，再次交两圆于X、Y。已知PX=8、PY=16、PQ=5。若梯形XABY的面积为m√n，其中n不含平方因子，求m+n。",
        "hint": "AB的中点M位于两圆的根轴PQ上。先证明X、Y位于P的两侧，再利用点M的幂。",
        "working": "1. 设P=(0,0)、X=(-8,0)、Y=(16,0)。两圆圆心分别为O₁=(-4,c₁)、O₂=(8,c₂)。设P到公共切线的距离为d，则公共切线可写成y=−d。\n2. 第一圆的半径为c₁+d，弦PX的一半长为4，所以(c₁+d)²=c₁²+4²，得c₁=(16−d²)/(2d)。同理，c₂=(64−d²)/(2d)。\n3. 两圆方程相减，得到根轴PQ：24x+2(c₂−c₁)y=0。由于c₂−c₁=24/d，所以x=−2y/d。代入第一圆方程x²+y²+8x−2c₁y=0，求出P以外的交点Q，并得到PQ²=(32−d²)²/(d²+4)。\n4. 因PQ=5，令u=d²，解(32−u)²=25(u+4)，即u²−89u+924=0=(u−12)(u−77)。所以d²=12或77。取更靠近P的公共切线，得d=√12=2√3。\n5. 下底XY=24。切点A、B的横坐标分别与圆心相同，为−4和8，因此上底AB=12。梯形面积为(24+12)(2√3)/2=36√3，故m+n=36+3=39。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "modular-arithmetic",
      "multiset-permutations",
      "factor-counting"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "1부터 6까지의 정수를 2×3 격자의 여섯 칸에 하나씩 놓는다. 변을 공유하는 두 칸에 놓인 수의 차가 3의 배수가 되는 일이 없도록 놓는 방법의 수를 N이라 하자. N의 양의 약수의 개수를 구하여라.",
        "hint": "먼저 각 수를 3으로 나눈 나머지만 적는다. 각 나머지는 두 번씩 나타나며, 세로 한 열에는 서로 다른 나머지가 있어야 한다.",
        "working": "1. 조건은 변을 공유하는 칸의 나머지가 3으로 나눈 나머지에서 서로 다르다는 뜻이다. 1부터 6까지는 나머지 0,1,2가 각각 두 번씩 나타난다.\n2. 각 세로열에는 서로 다른 두 나머지가 들어가므로 가능한 무순서 쌍은 {0,1},{0,2},{1,2}뿐이다. 각 나머지가 두 번 나와야 하므로 이 세 쌍은 각각 한 번씩 사용된다.\n3. 세 쌍을 놓는 순서는 3!가지이다. 첫 열의 위아래 순서는 2가지이고, 그 뒤 각 열의 방향은 가로로 이웃한 칸의 나머지가 다르도록 유일하게 정해진다. 따라서 나머지 배열은 2·3!=12가지이다.\n4. 각 나머지 자리에는 해당 나머지를 가진 두 수를 2!가지로 배치할 수 있으므로 N=12·(2!)³=96=2⁵·3이다.\n5. 약수의 개수는 (5+1)(1+1)=12이다."
      },
      "en": {
        "prompt": "Place the integers 1 through 6 in the six cells of a 2-by-3 grid, one per cell. Let N be the number of placements in which cells sharing a side contain numbers whose difference is not divisible by 3. Find the number of positive divisors of N.",
        "hint": "First record only residues modulo 3. Each residue appears twice, and each column must contain two different residues.",
        "working": "1. The condition says that side-adjacent cells have different residues modulo 3. Among 1 through 6, each residue 0, 1, and 2 occurs twice.\n2. Each column contains two distinct residues, so its unordered pair is one of {0,1}, {0,2}, {1,2}. Since each residue must occur twice overall, each of these three pairs appears once.\n3. The three unordered pairs can be ordered in 3! ways. The first column has 2 orientations; after that, each next pair has exactly one orientation that differs from the previous column in both adjacent rows. Thus there are 2·3!=12 residue patterns.\n4. The two actual numbers in each residue class can be assigned in 2! ways, so N=12·(2!)³=96=2⁵·3.\n5. The divisor count is (5+1)(1+1)=12."
      },
      "zh-Hans": {
        "prompt": "将整数1至6各放入一个2×3方格的六个格子中。若共边的两个格子里的数之差不能被3整除，符合条件的摆法数记为N。求N的正因数个数。",
        "hint": "先只记录各数除以3的余数。每种余数出现两次，并且每列的两个余数必须不同。",
        "working": "1. 条件表示共边格子的余数必须不同。1至6除以3的余数0、1、2各出现两次。\n2. 每列包含两个不同余数，因此其无序组合只能是{0,1}、{0,2}、{1,2}。每种余数都必须出现两次，所以这三种组合各出现一次。\n3. 三种无序组合的排列有3!种。第一列有2种上下方向；之后每个组合的上下方向都唯一确定，才能保证与前一列同行相邻的余数不同。因此余数图案共有2·3!=12种。\n4. 每种余数各有两个实际整数可互换，故N=12·(2!)³=96=2⁵·3。\n5. 正因数个数为(5+1)(1+1)=12。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "subsets",
      "graph-theory",
      "casework"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "네 꼭짓점 중 임의의 두 꼭짓점을 잇는 선분을 변으로 하는 완전그래프 K₄가 있다. 이 그래프의 서로 다른 두 변이 한 꼭짓점을 공유하도록 두 변을 고르는 방법은 몇 가지인가?",
        "hint": "전체 변 쌍을 센 뒤, 공통 꼭짓점이 없는 쌍을 빼세요.",
        "working": "1. K₄에는 변이 6개이므로 서로 다른 두 변을 고르는 전체 방법은 C(6,2)=15가지입니다.\n2. 두 변이 꼭짓점을 공유하지 않으려면 서로 마주 보는 변이어야 합니다. K₄에서 서로소인 변 쌍은 3쌍입니다.\n3. 따라서 꼭짓점을 공유하는 변 쌍은 15−3=12가지입니다."
      },
      "en": {
        "prompt": "In the complete graph K₄ on four vertices, each pair of vertices is joined by an edge. How many ways can you choose two distinct edges that share a vertex?",
        "hint": "Count all pairs of edges, then subtract the pairs with no common endpoint.",
        "working": "1. K₄ has 6 edges, so there are C(6,2)=15 pairs of distinct edges.\n2. Two edges with no common endpoint must be opposite edges. There are 3 such pairs in K₄.\n3. Therefore, 15−3=12 pairs share a vertex."
      },
      "zh-Hans": {
        "prompt": "四个顶点组成完全图K₄，每一对顶点之间都有一条边。选择两条不同且有一个公共端点的边，共有多少种选法？",
        "hint": "先计算任意两条边的选法，再减去没有公共端点的边对。",
        "working": "1. K₄有6条边，所以任取两条不同边共有C(6,2)=15种。\n2. 两条边没有公共端点时，它们必须是相对的边。K₄中这样的边对有3组。\n3. 因此，有公共端点的边对共有15−3=12组。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "coordinate-geometry",
      "power-of-a-point",
      "vector"
    ],
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB=AC=5, BC=6이다. M은 BC의 중점이고, 직선 AM은 삼각형 ABC의 외접원과 A가 아닌 점 P에서 다시 만난다. 4AP의 값을 구하여라.",
        "hint": "좌표를 두어 AM의 길이를 구한 다음, M에서 두 할선의 거듭제곱을 비교하세요.",
        "working": "1. B=(−3,0), C=(3,0), A=(0,4)로 놓습니다. AB=AC=5이고 M=(0,0)이므로 AM=4입니다.\n2. M을 지나는 직선 BC와 AP가 외접원을 각각 B,C와 A,P에서 만나므로 점 M의 거듭제곱에 따라 MB·MC=MA·MP입니다. 따라서 3·3=4·MP이고 MP=9/4입니다.\n3. A,M,P는 이 순서로 놓이므로 AP=AM+MP=4+9/4=25/4입니다. 따라서 4AP=25입니다."
      },
      "en": {
        "prompt": "Triangle ABC has AB=AC=5 and BC=6. Let M be the midpoint of BC. Line AM meets the circumcircle of ABC again at P, with P≠A. Find 4AP.",
        "hint": "Use coordinates to find AM, then compare the powers of M on the two secants.",
        "working": "1. Set B=(−3,0), C=(3,0), and A=(0,4). Then AB=AC=5, M=(0,0), and AM=4.\n2. The line BC through M meets the circumcircle at B,C, while line AP meets it at A,P. By the power-of-a-point theorem, MB·MC=MA·MP. Thus 3·3=4·MP, so MP=9/4.\n3. The points occur in the order A,M,P, so AP=AM+MP=4+9/4=25/4. Therefore 4AP=25."
      },
      "zh-Hans": {
        "prompt": "△ABC中AB=AC=5，BC=6。M是BC的中点，直线AM再次与△ABC的外接圆交于点P（P≠A）。求4AP。",
        "hint": "先用坐标求出AM，再比较过M的两条割线的点幂。",
        "working": "1. 设B=(−3,0)、C=(3,0)、A=(0,4)。则AB=AC=5，M=(0,0)，AM=4。\n2. 直线BC经过M并与外接圆交于B、C；直线AP与外接圆交于A、P。根据点幂定理，MB·MC=MA·MP。因此3·3=4·MP，得MP=9/4。\n3. A、M、P依次排列，所以AP=AM+MP=4+9/4=25/4。因此4AP=25。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "trigonometric-identity",
      "recursion",
      "units-digit"
    ],
    "answer": "167",
    "version": {
      "ko": {
        "prompt": "0°<A<90°이고 sec A·tan A=3이다. 1≤n≤1000인 정수 n 중 secⁿA+tanⁿA가 정수이고, 그 정수의 일의 자리가 9인 n의 개수를 구하여라.",
        "hint": "s=sec A, t=tan A로 놓고 s²−t²=1과 st=3을 함께 사용하세요. 먼저 정수가 될 수 있는 n의 형태를 좁힙니다.",
        "working": "1. s=sec A, t=tan A라 두면 st=3, s²−t²=1입니다. u=s², v=t²로 놓으면 u+v=√37, uv=9입니다. w_m=u^m+v^m은 w_(m+1)=√37w_m−9w_(m−1), w₀=2,w₁=√37을 만족합니다. 따라서 m이 짝수일 때 w_m은 정수이고, 홀수일 때는 √37의 정수배입니다.\n2. n이 홀수면 (sⁿ+tⁿ)²=w_n+2·3ⁿ이며 무리수이므로 정수가 아닙니다. n=2m이면 sⁿ+tⁿ=w_m이므로 정수이려면 m도 짝수여야 합니다. 따라서 n=4j입니다.\n3. x_j=s^(4j)+t^(4j)는 x₀=2, x₁=19이고 x_(j+2)=19x_(j+1)−81x_j를 만족합니다. mod 10에서 x_j의 일의 자리는 j=1,2,3일 때 9,9,2이고 이 세 값이 주기적으로 반복됩니다.\n4. 그러므로 일의 자리가 9일 조건은 3∤j입니다. 1≤j≤250에서 그런 j는 250−⌊250/3⌋=167개입니다."
      },
      "en": {
        "prompt": "Let 0°<A<90° satisfy sec A·tan A=3. How many integers n with 1≤n≤1000 make secⁿA+tanⁿA an integer whose units digit is 9?",
        "hint": "Set s=sec A and t=tan A, and use both s²−t²=1 and st=3. First determine which exponents can give an integer.",
        "working": "1. Let s=sec A and t=tan A. Then st=3 and s²−t²=1. With u=s² and v=t², we have u+v=√37 and uv=9. The sums w_m=u^m+v^m satisfy w_(m+1)=√37w_m−9w_(m−1), with w₀=2,w₁=√37. Thus w_m is an integer for even m and an integer multiple of √37 for odd m.\n2. If n is odd, (sⁿ+tⁿ)²=w_n+2·3ⁿ is irrational, so the expression is not an integer. If n=2m, the expression is w_m, which is integral only when m is even. Hence n=4j.\n3. The sequence x_j=s^(4j)+t^(4j) has x₀=2, x₁=19 and x_(j+2)=19x_(j+1)−81x_j. Modulo 10, its units digits for j=1,2,3 are 9,9,2, and these repeat with period 3.\n4. Thus the units digit is 9 exactly when 3 does not divide j. Since 1≤j≤250, there are 250−⌊250/3⌋=167 such values."
      },
      "zh-Hans": {
        "prompt": "设0°<A<90°且sec A·tan A=3。在1≤n≤1000的整数n中，有多少个n使secⁿA+tanⁿA是个位为9的整数？",
        "hint": "令s=sec A、t=tan A，同时使用s²−t²=1和st=3。先确定哪些指数可能使表达式成为整数。",
        "working": "1. 令s=sec A、t=tan A，则st=3，且s²−t²=1。设u=s²、v=t²，则u+v=√37、uv=9。数列w_m=u^m+v^m满足w_(m+1)=√37w_m−9w_(m−1)，其中w₀=2、w₁=√37。因此m为偶数时w_m是整数，m为奇数时是√37的整数倍。\n2. 若n为奇数，则(sⁿ+tⁿ)²=w_n+2·3ⁿ是无理数，所以原式不是整数。若n=2m，原式为w_m；只有m为偶数时才是整数。因此n=4j。\n3. 数列x_j=s^(4j)+t^(4j)满足x₀=2、x₁=19及x_(j+2)=19x_(j+1)−81x_j。模10时，j=1,2,3对应的个位依次为9、9、2，之后以3为周期重复。\n4. 所以个位为9当且仅当3不能整除j。1≤j≤250中共有250−⌊250/3⌋=167个这样的j。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "cube-geometry",
      "volume",
      "coordinate-geometry",
      "calculus"
    ],
    "answer": "208",
    "version": {
      "ko": {
        "prompt": "한 모서리의 길이가 6인 정육면체를 좌표공간의 [0,6]³로 나타낸다. 점 (x,y,z)의 높이를 h=(x+2y+2z)/3으로 정할 때, h=8인 수평면 아래에 있는 정육면체 내부의 부피는 m/n(기약분수)이다. m+n을 구하여라.",
        "hint": "정육면체 전체 부피에서 물이 닿지 않는 꼭짓점 쪽 사면체를 빼세요. D=(6,6,6)에서의 거리 좌표로 바꾸면 절단면이 간단해집니다.",
        "working": "1. 정육면체의 전체 부피는 6³=216입니다. h=9인 평면은 x+2y+2z=24입니다.\n2. 꼭짓점 D=(6,6,6)에서부터 x′=6−x, y′=6−y, z′=6−z로 좌표를 바꾸면 평면 위쪽의 마른 부분은 x′+2y′+2z′<6입니다.\n3. 이 영역은 축 절편이 6, 3, 3인 사면체입니다. 절편이 모두 정육면체의 변 길이 6보다 작으므로 추가로 잘리는 부분은 없습니다.\n4. 적분으로 마른 부분의 부피를 구하면 ∫₀³∫₀^((6−x)/2)∫₀^((6−x−2y)/2) dz dy dx=9입니다. 따라서 물이 차 있는 부피는 216−9=207=207/1입니다.\n5. m+n=207+1=208입니다."
      },
      "en": {
        "prompt": "Represent a cube of edge length 6 by [0,6]³. Give the point (x,y,z) height h=(x+2y+2z)/3. The volume inside the cube and below the horizontal plane h=8 is m/n in lowest terms. Find m+n.",
        "hint": "Subtract the dry corner tetrahedron from the cube's total volume. Coordinates measured from D=(6,6,6) make the cut simple.",
        "working": "1. The cube's volume is 6³=216. The plane h=9 is x+2y+2z=24.\n2. Measure coordinates from D=(6,6,6): x′=6−x, y′=6−y, z′=6−z. The dry corner is x′+2y′+2z′<6.\n3. This is a tetrahedron with axis intercepts 6, 3, and 3. Each intercept is below the cube's edge length, so no additional clipping occurs.\n4. Integrating over the dry tetrahedron gives ∫₀³∫₀^((6−x)/2)∫₀^((6−x−2y)/2) dz dy dx=9. The volume below the water plane is 216−9=207=207/1.\n5. Therefore m+n=207+1=208."
      },
      "zh-Hans": {
        "prompt": "用[0,6]³表示棱长为6的立方体。点(x,y,z)的高度定义为h=(x+2y+2z)/3。立方体内位于水平面h=8下方的体积为最简分数m/n，求m+n。",
        "hint": "用立方体总体积减去顶点D=(6,6,6)处未被水淹没的四面体。以D为原点换坐标后，截面条件很简洁。",
        "working": "1. 立方体总体积为6³=216。平面h=9的方程为x+2y+2z=24。\n2. 从D=(6,6,6)量起，令x′=6−x、y′=6−y、z′=6−z。未被水淹没的角落满足x′+2y′+2z′<6。\n3. 这是一个轴截距分别为6、3、3的四面体。三个截距都小于立方体边长6，因此不会再被立方体其他面截去。\n4. 对干燥四面体积分，体积为∫₀³∫₀^((6−x)/2)∫₀^((6−x−2y)/2) dz dy dx=9。水下体积为216−9=207=207/1。\n5. 所以m+n=207+1=208。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "modular-arithmetic",
      "number-base",
      "multiplicative-order"
    ],
    "answer": "600",
    "version": {
      "ko": {
        "prompt": "각 양의 정수 n에 대하여 13의 mod 2ⁿ 최소 양의 역원을 b_n이라 하자. a_n=13b_n으로 둔다. 1≤n≤1200인 n 중 a_n=a_(n+1)을 만족하는 n의 개수를 구하여라.",
        "hint": "mod 2ⁿ에서 b_(n+1)은 b_n 또는 b_n+2ⁿ입니다. 따라서 a_n과 a_(n+1)이 같아지는 조건은 b_(n+1)의 2ⁿ 자리 이진 비트로 바꿔 생각할 수 있습니다.",
        "working": "1. 13b_n≡1 (mod 2ⁿ)이고 b_n은 가장 작은 양의 해입니다. b_(n+1)을 mod 2ⁿ로 줄이면 b_n이므로 b_(n+1)=b_n 또는 b_n+2ⁿ입니다. 따라서 a_n=a_(n+1)은 b_(n+1)의 2ⁿ 자리 비트가 0일 때와 같습니다.\n2. 13·315=4095=2¹²−1을 이용합니다. k≥1에 대해 T_k=1+2¹²+⋯+2^(12(k−1))이라 두면 315T_k의 나머지가 13의 mod 2^(12k) 역원을 정하고, b_(12k)=2^(12k)−315T_k가 됩니다.\n3. 315의 이진수는 100111011이며 1인 자리의 위치는 0,1,3,4,5,8입니다. 12k≥n+1인 k를 골라 b_(12k)를 2^(n+1)로 줄이면 b_(n+1)이 됩니다. 반복 블록의 n번째 비트는 역원 식의 뺄셈에서 0이 되는 나머지는 n≡0,1,3,4,5,8 (mod 12)입니다.\n4. 1부터 1200까지 각 나머지는 정확히 100번씩 나타납니다. 조건을 만족하는 나머지가 6개이므로 답은 6·100=600입니다."
      },
      "en": {
        "prompt": "For each positive integer n, let b_n be the least positive inverse of 13 modulo 2ⁿ, and set a_n=13b_n. How many n with 1≤n≤1200 satisfy a_n=a_(n+1)?",
        "hint": "Modulo 2ⁿ, b_(n+1) is either b_n or b_n+2ⁿ. Translate equality of consecutive a-values into a condition on the bit of weight 2ⁿ in b_(n+1).",
        "working": "1. We have 13b_n≡1 (mod 2ⁿ), with b_n the least positive solution. Reducing b_(n+1) modulo 2ⁿ gives b_n, so b_(n+1)=b_n or b_n+2ⁿ. Thus a_n=a_(n+1) exactly when the bit of weight 2ⁿ in b_(n+1) is 0.\n2. Use 13·315=4095=2¹²−1. For k≥1, let T_k=1+2¹²+⋯+2^(12(k−1)). Then 315T_k determines the inverse modulo 2^(12k), and b_(12k)=2^(12k)−315T_k.\n3. In binary, 315=100111011, whose 1-bits are at positions 0,1,3,4,5,8. For any n, choose k with 12k≥n+1 and reduce b_(12k) modulo 2^(n+1) to obtain b_(n+1). The repeated block and the subtraction in the inverse formula show its nth bit is 0 exactly for n≡0,1,3,4,5,8 (mod 12).\n4. Each residue occurs exactly 100 times from 1 to 1200. Six residues work, so the answer is 6·100=600."
      },
      "zh-Hans": {
        "prompt": "对每个正整数n，设b_n是13模2ⁿ的最小正逆元，并令a_n=13b_n。在1≤n≤1200中，有多少个n满足a_n=a_(n+1)？",
        "hint": "模2ⁿ约化后，b_(n+1)只能是b_n或b_n+2ⁿ。把相邻a值相等转化为检查b_(n+1)中权为2ⁿ的二进制位。",
        "working": "1. 13b_n≡1 (mod 2ⁿ)，且b_n是最小正解。将b_(n+1)模2ⁿ约化得到b_n，所以b_(n+1)=b_n或b_n+2ⁿ。因此a_n=a_(n+1)恰好对应b_(n+1)中权为2ⁿ的位是0。\n2. 利用13·315=4095=2¹²−1。对k≥1，设T_k=1+2¹²+⋯+2^(12(k−1))。315T_k确定13模2^(12k)的逆元，且b_(12k)=2^(12k)−315T_k。\n3. 315的二进制表示为100111011，1位的位置是0、1、3、4、5、8。对任意n，取满足12k≥n+1的k，将b_(12k)模2^(n+1)约化即可得到b_(n+1)。重复位块与逆元公式中的减法表明，其第n位为0当且仅当n≡0、1、3、4、5、8 (mod 12)。\n4. 从1到1200，每个余数恰好出现100次。符合的余数有6个，所以答案是6·100=600。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2023 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
