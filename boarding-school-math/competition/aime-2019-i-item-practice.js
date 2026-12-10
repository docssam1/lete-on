// GFIELD-authored item-specific analogous practice linked to 2019 AIME I questions.
// Three locale versions; original contest prompts are not reproduced here.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "644",
    "tags": [
      "digits",
      "place-value"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 백의 자리부터 차례로 숫자 a,b,c를 쓰는 세 자리 자연수 N과, 숫자를 거꾸로 쓴 수 R을 생각하자. N+R=1090이고 N-R=198일 때 N을 구하여라.",
        "hint": "N과 R을 각각 자리값으로 나타내어 합과 차를 비교해 보세요. 각 숫자가 0부터 9까지라는 조건도 이용할 수 있습니다.",
        "working": "자리값으로 쓰면 N=100a+10b+c, R=100c+10b+a입니다. 차를 계산하면 99(a-c)=198이므로 a-c=2입니다. 합은 101(a+c)+20b=1090입니다. s=a+c라 두면 101s+20b=1090이고, 이를 20으로 나눈 나머지를 보면 s는 20으로 나눈 나머지가 10입니다. a는 백의 자리 숫자이고 c도 한 자리 숫자이므로 1≤s≤18이라서 s=10입니다. 따라서 b=(1090-1010)/20=4이고, a+c=10과 a-c=2를 풀면 a=6, c=4입니다. 그러므로 N=644입니다. 확인하면 R=446이며 합은 1090, 차는 198이어서 두 조건을 모두 만족합니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N be a three-digit integer with digits a,b,c from hundreds to units, and let R be the integer formed by reversing its digits. If N+R=1090 and N-R=198, find N.",
        "hint": "Write both numbers using place value, then compare their sum and difference. Remember that each digit is between 0 and 9.",
        "working": "By place value, N=100a+10b+c and R=100c+10b+a. Subtracting gives 99(a-c)=198, so a-c=2. Adding gives 101(a+c)+20b=1090. Put s=a+c. Reducing this equation modulo 20 shows that s has remainder 10 upon division by 20. Since a is a hundreds digit and c is a digit, 1≤s≤18, so s=10. Then b=(1090-1010)/20=4. Solving a+c=10 and a-c=2 gives a=6 and c=4, hence N=644. Check: the reversed number is 446, and 644+446=1090 while 644-446=198, so both conditions hold."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设三位整数N的百位、十位、个位数字依次为a、b、c，把数字倒序后得到整数R。若N+R=1090且N-R=198，求N。",
        "hint": "先用数位值分别表示N和R，再利用它们的和与差；别忘了每个数字都在0到9之间。",
        "working": "按数位值写出N=100a+10b+c，R=100c+10b+a。两式相减得到99(a-c)=198，所以a-c=2。两式相加得到101(a+c)+20b=1090。令s=a+c，模20观察可知s除以20余10。由于a是百位数字且c是数字，1≤s≤18，因此只能有s=10。代回可得b=(1090-1010)/20=4。联立a+c=10和a-c=2，得到a=6、c=4，所以N=644。这里的范围条件保证余数结论只对应一个可能的s，不会漏掉别的数字组合。检验：倒序数R=446，644+446=1090且644-446=198，两个条件都成立，因此答案确实是644。"
      }
    }
  },
  {
    "number": 2,
    "answer": "110",
    "tags": [
      "basic-probability",
      "counting-pairs"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 1부터 14까지 적힌 카드 중 서로 다른 두 장을 무작위로 뽑는다. 두 수의 합이 5의 배수일 확률을 기약분수 p/q로 나타낼 때, p+q를 구하여라.",
        "hint": "카드를 5로 나눈 나머지별로 묶고, 합이 5의 배수가 되는 나머지 조합만 세어 보세요.",
        "working": "전체 경우는 14장 중 서로 다른 두 장을 고르는 91가지입니다. 나머지가 0인 카드는 2장이고, 나머지 1,2,3,4인 카드는 각각 3장입니다. 합이 5의 배수인 경우는 나머지쌍 (0,0), (1,4), (2,3)뿐입니다. 이에 해당하는 카드쌍은 각각 1가지, 3×3=9가지, 3×3=9가지이므로 유리한 경우는 19가지입니다. 따라서 확률은 19/91입니다. 19는 91의 약수가 아니므로 이미 기약분수이고, p+q=19+91=110입니다. 확인하면 19개의 유리한 쌍을 91개의 전체 쌍 중에서 고르는 확률과 일치합니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Two different cards are chosen at random from cards numbered 1 through 14. The probability that their numbers sum to a multiple of 5 is p/q in lowest terms. Find p+q.",
        "hint": "Group the cards by their remainders upon division by 5, and count only the remainder pairs whose sum is a multiple of 5.",
        "working": "There are 91 equally likely pairs of different cards. The remainder-0 group has 2 cards, and each of the remainder-1, -2, -3, and -4 groups has 3. The only favorable remainder pairings are (0,0), (1,4), and (2,3). They contribute 1 pair, 3×3=9 pairs, and 3×3=9 pairs, for 19 favorable pairs total. Thus the probability is 19/91. Since 19 does not divide 91, this fraction is already reduced, so p+q=19+91=110. As a check, the count includes every way for the two remainders to add to 0 modulo 5, with no overlap between the three cases."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：从写有1到14的卡片中随机抽取两张不同的卡。两张卡上的数之和是5的倍数的概率记为最简分数p/q，求p+q。",
        "hint": "按除以5所得的余数给卡片分组，只统计余数之和能被5整除的配对。",
        "working": "不同卡片组成的无序卡对共有91种，且每种等可能。余数为0的卡有2张，余数为1、2、3、4的卡各有3张。余数和为5的倍数只可能来自(0,0)、(1,4)、(2,3)三类，分别产生1种、3×3=9种、3×3=9种有利卡对，共19种。因此概率是19/91。19不能整除91，所以该分数已经最简，p+q=19+91=110。分类时，(0,0)必须选两张不同的卡；另外两类各从两个不同余数组中各选一张，所以没有把同一张卡对重复计入。所有可能余数搭配均已列出，最后再用有利情况数除以总情况数即可得到所求概率。"
      }
    }
  },
  {
    "number": 3,
    "answer": "032",
    "tags": [
      "triangle-area",
      "area-decomposition",
      "right-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC는 C에서 직각이고 AC=12, BC=16이다. D는 빗변 AB의 중점이고 E는 AC의 중점이다. 선분 CD와 BE의 교점을 P라 할 때, 삼각형 BCP의 넓이를 구하여라.",
        "hint": "CD와 BE가 각각 어떤 선분의 중선인지 확인하세요. 두 중선의 교점과 삼각형 넓이의 분할을 이용할 수 있습니다.",
        "working": "직각삼각형 ABC의 넓이는 두 직각변을 이용해 12×16/2=96입니다. D가 AB의 중점이므로 CD는 중선이고, E가 AC의 중점이므로 BE도 중선입니다. 따라서 P는 무게중심이며 세 번째 중선도 지납니다. F를 BC의 중점이라 하면 A, P, F는 한 직선 위에 있고 AP:PF=2:1입니다. A에서 BC까지의 높이를 h라 하면, P에서 BC까지의 높이는 AF의 1/3인 h/3입니다. 삼각형 BCP와 ABC는 밑변 BC를 공유하므로 넓이의 비는 높이의 비와 같은 1:3입니다. 따라서 BCP의 넓이는 96/3=32입니다. 확인하면 이 삼각형은 전체 넓이의 1/3을 차지하므로 계산이 일관됩니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Triangle ABC is right-angled at C, with AC=12 and BC=16. D is the midpoint of hypotenuse AB, and E is the midpoint of AC. The medians CD and BE meet at P. Find the area of triangle BCP.",
        "hint": "Identify CD and BE as medians. Use how their intersection, the centroid, partitions a triangle's area.",
        "working": "The right triangle ABC has area (12×16)/2=96. Since D is the midpoint of AB, CD is a median; since E is the midpoint of AC, BE is another median. Their intersection P is the centroid, so it also lies on the median from A to the midpoint F of BC, with AP:PF=2:1. Let h be the perpendicular distance from A to BC. Because P is two-thirds of the way from A to F and F lies on BC, P's distance to BC is h/3. Triangles BCP and ABC share base BC, so their areas are in the ratio 1:3. Therefore area BCP is 96/3=32. As a check, this is exactly one third of the whole area."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：三角形ABC在C处为直角，AC=12，BC=16。D是斜边AB的中点，E是AC的中点。中线CD与BE交于P，求三角形BCP的面积。",
        "hint": "先确认CD和BE都是中线，再利用两条中线交点（重心）对三角形面积的划分。",
        "working": "直角三角形ABC的面积为12×16的一半，即96。D是AB的中点，所以CD是中线；E是AC的中点，所以BE也是中线。两条中线交于重心P，因此P也在从A到BC中点F的第三条中线上，并且AP:PF=2:1。设A到直线BC的垂直距离为h。因为F在BC上，且P从A朝F走过全段的三分之二，所以P到BC的垂直距离为h的三分之一。三角形BCP和ABC有共同底边BC，面积之比等于对应高之比，故为1:3。因此三角形BCP面积是96的三分之一，即32。验算：该小三角形面积小于整个三角形，且比例正好是重心分出的三分之一。"
      }
    }
  },
  {
    "number": 4,
    "answer": "252",
    "tags": [
      "multiplication-principle",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 각 숫자가 1부터 8까지인 네 자리 자연수 중 정확히 한 숫자만 두 번 나타나고 나머지 두 숫자는 서로 다르게 한 번씩 나타나는 수를 생각하자. 이 중 5의 배수는 모두 몇 개인가?",
        "hint": "5의 배수의 일의 자리를 먼저 정한 뒤, 두 번 나타나는 숫자가 5인지 아닌지로 나누어 세세요.",
        "working": "5의 배수이려면 일의 자리가 5여야 합니다. 먼저 두 번 나오는 숫자가 5인 경우를 셉니다. 앞의 세 자리 중 한 자리에 5를 더 놓는 방법은 3가지이고, 나머지 두 자리에 올 서로 다른 숫자를 5가 아닌 7개 중 순서 있게 고르는 방법은 7×6가지입니다. 따라서 3×7×6=126가지입니다. 다음으로 반복되는 숫자가 5가 아니면 그 숫자는 7가지, 한 번 나오는 다른 숫자는 5와 반복 숫자를 제외한 6가지, 그 숫자를 앞의 세 자리에 놓는 자리는 3가지입니다. 이 경우도 7×6×3=126가지입니다. 두 경우는 겹치지 않고 전체를 다루므로 합계는 252입니다. 각 수는 일의 자리 5와 정확히 한 쌍의 반복 숫자를 가져 조건을 만족합니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Consider four-digit integers whose digits are all from 1 through 8, with exactly one digit appearing twice and two other distinct digits appearing once each. How many such integers are divisible by 5?",
        "hint": "A multiple of 5 must end in 5. Split into cases according to whether the repeated digit is 5.",
        "working": "Because every digit is from 1 through 8, divisibility by 5 forces the units digit to be 5. First suppose 5 is the repeated digit. Among the first three positions, choose the location of the extra 5 in 3 ways, then fill the remaining two ordered positions with distinct digits other than 5 in 7×6 ways. This gives 3×7×6=126. Now suppose the repeated digit is not 5. Choose it in 7 ways, choose the other single digit from the 6 digits that are neither 5 nor the repeated digit, and choose its position among the first three places in 3 ways. This case also gives 7×6×3=126. The cases are disjoint and exhaustive, so the total is 252. Each counted number has final digit 5 and exactly one repeated pair, which checks both requirements."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：考虑所有四位整数：每位数字都在1到8之间，恰有一个数字出现两次，另外两个不同数字各出现一次。其中有多少个数能被5整除？",
        "hint": "能被5整除的数个位必须是5。按重复两次的数字是否为5分类计数。",
        "working": "数字只能是1到8，所以能被5整除就要求个位为5。第一种情况，重复两次的数字就是5：前三位中另一个5的位置有3种，剩下两位按顺序从其余7个非5数字中选两个不同数字，有7×6种，共3×7×6=126种。第二种情况，重复数字不是5：重复数字有7种选择；另一个只出现一次的数字可从排除5和重复数字后的6种中选；它在前三位的位置有3种。因此也有7×6×3=126种。两种情况互不重叠且覆盖所有可能，合计252种。每个构造出的数都以5结尾，并且恰有一对相同数字，符合题设。这里数字均非零，所以没有首位为零而不算四位数的额外限制；以上乘法计数确实对应不同的四位整数。"
      }
    }
  },
  {
    "number": 5,
    "answer": "031",
    "tags": [
      "lattice-paths",
      "basic-probability",
      "multiset-permutations"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 격자에서 (0,0)부터 (5,4)까지 동쪽 또는 북쪽으로 한 칸씩만 이동하는 최단 경로 하나를 모두 같은 확률로 고른다. 그 경로가 (2,2)를 지날 확률을 기약분수 p/q로 나타낼 때 p+q를 구하여라.",
        "hint": "전체 경로 수와 (2,2)를 지나는 경로 수를 각각 세세요. 지정된 점을 지나는 경로는 두 구간의 경로를 이어 붙이면 됩니다.",
        "working": "전체 경로에는 동쪽 이동 5번과 북쪽 이동 4번, 모두 9번의 이동이 있습니다. 9자리 중 북쪽 이동 4자리의 위치를 고르면 되므로 전체 경로 수는 126입니다. (2,2)를 지나는 경로는 먼저 (0,0)에서 (2,2)까지 가고, 이어서 (2,2)에서 (5,4)까지 갑니다. 첫 구간은 동쪽 2번과 북쪽 2번의 순서 배열이므로 6가지이고, 둘째 구간은 동쪽 3번과 북쪽 2번의 순서 배열이므로 10가지입니다. 두 구간의 선택은 독립적으로 이어져 유리한 경로는 6×10=60개입니다. 확률은 60/126=10/21이므로 p+q=10+21=31입니다. 점에서 경로를 나누는 방법은 일대일 대응이어서 중복이나 누락이 없습니다."
      },
      "en": {
        "prompt": "GFIELD original problem: A shortest grid path from (0,0) to (5,4) uses only one-step moves east or north. Choose one such path uniformly at random. Its probability of passing through (2,2) is p/q in lowest terms. Find p+q.",
        "hint": "Count all move sequences, then count the paths through the specified point by splitting each into two segments.",
        "working": "Every shortest route has 5 east moves and 4 north moves, so choosing the 4 positions of the north moves among 9 positions gives 126 paths total. A path through (2,2) splits uniquely into a route from (0,0) to (2,2), followed by one from (2,2) to (5,4). The first segment arranges 2 east and 2 north moves in 6 ways. The second arranges 3 east and 2 north moves in 10 ways. By the multiplication principle there are 6×10=60 favorable paths. The probability is therefore 60/126=10/21, already reduced, and p+q=10+21=31. The unique split at (2,2) confirms that each favorable route is counted exactly once."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在方格图上，从(0,0)到(5,4)只允许每次向东或向北走一格，并从所有最短路径中等概率选一条。所选路径经过(2,2)的概率为最简分数p/q，求p+q。",
        "hint": "先数所有移动顺序，再把经过指定点的路径拆成前后两段分别计数。",
        "working": "每条最短路径都包含5次向东和4次向北，共9步。只需选择4个向北步所在的位置，所以总路径数为126。经过(2,2)的路径可唯一拆成从(0,0)到(2,2)以及从(2,2)到(5,4)两段。第一段有2东、2北，移动顺序有6种；第二段有3东、2北，顺序有10种。用乘法原理，经过该点的路径共有6×10=60条。因此所求概率是60/126=10/21，已经约为最简分数，p+q=10+21=31。每条经过该点的路径都只有一种这样的拆分，故计数没有重复或遗漏。还可反向检查：总路径中有60条经过指定点，所以概率小于1且约为0.476，和10/21一致。"
      }
    }
  },
  {
    "number": 6,
    "answer": "150",
    "tags": [
      "similarity",
      "right-triangle",
      "altitude"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC는 C에서 직각이고, D는 빗변 AB 위의 점이며 CD는 AB에 수직이다. AD=9, DB=16일 때 삼각형 ABC의 넓이를 구하여라.",
        "hint": "빗변에 내린 높이로 생기는 두 작은 직각삼각형과 원래 삼각형의 닮음을 이용하라. 넓이를 구할 때는 전체 빗변을 밑변으로 잡는다.",
        "working": "삼각형 ACD와 BCD는 각각 직각삼각형이고, 원래 삼각형 ABC와 닮음이다. 닮음에서 빗변에 내린 높이의 제곱은 빗변의 두 부분의 곱이므로 CD²=AD·DB=9·16=144이고, 길이이므로 CD=12이다. 전체 빗변은 AB=9+16=25이다. AB를 밑변으로 하고 CD를 그에 수직인 높이로 쓰면 넓이는 0.5·25·12=150이다. D가 선분 AB 위에 있으므로 CD는 전체 밑변에 대응하는 높이이며, 두 작은 삼각형의 넓이를 합해도 같은 결과를 얻는다."
      },
      "en": {
        "prompt": "GFIELD original problem: Triangle ABC is right-angled at C. Point D lies on hypotenuse AB, and CD is perpendicular to AB. If AD=9 and DB=16, find the area of triangle ABC.",
        "hint": "Use the similarity of the two smaller right triangles with the original triangle to relate the altitude to the two hypotenuse segments. For area, use the entire hypotenuse as the base.",
        "working": "The two small right triangles formed by the altitude are similar to triangle ABC. The altitude theorem from this similarity gives CD²=AD·DB=9·16=144, so the positive length CD is 12. The full hypotenuse is AB=9+16=25. Using AB as the base and CD as its perpendicular height, the area is 0.5·25·12=150. Since D lies on the segment AB, CD is the altitude to the full base, not just to one of its parts; adding the areas of the two smaller triangles gives the same total."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：三角形ABC在C处为直角。点D在线段AB（斜边）上，且CD垂直于AB。若AD=9、DB=16，求三角形ABC的面积。",
        "hint": "利用高分出的两个小直角三角形与原三角形相似，先求高；计算面积时用整条斜边作底边。",
        "working": "作高后，△ACD、△BCD与△ABC彼此相似，因为它们都是直角三角形，并且有相同的锐角。由相似三角形的对应边比例可得，高的平方等于斜边两段的乘积：CD²=AD·DB=9·16=144；CD是长度，所以取正根12。整条斜边AB=9+16=25。以AB为底、垂直于它的CD为高，面积是0.5×25×12=150。D确实在线段AB上，因此CD是对应整条底边的高，而不是只对应其中一段。也可以把两个小三角形的面积相加，所得总面积相同，故答案经过几何关系和面积关系的双重核验。"
      }
    }
  },
  {
    "number": 7,
    "answer": "018",
    "tags": [
      "greatest-common-divisor",
      "least-common-multiple",
      "logarithm",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양의 정수 a,b가 최대공약수 gcd(a,b)=6², 최소공배수 lcm(a,b)=6⁷을 만족한다. 이 조건을 만족하는 모든 순서쌍 (a,b)에 대해 log₆(a)를 더한 값을 구하여라.",
        "hint": "6을 소인수분해해 각 소수의 지수를 따로 살펴보라. 각 지수쌍은 최솟값과 최댓값이 정해지며, log₆2+log₆3=1이다.",
        "working": "6²=2²·3²이고 6⁷=2⁷·3⁷이므로 a와 b에는 소수 2와 3만 나타난다. 각 소수에 대해 두 지수의 최솟값은 2, 최댓값은 7이므로 순서 있는 지수쌍은 (2,7) 또는 (7,2)뿐이다. 두 소수의 선택은 독립적이어서 네 순서쌍이 생기고, 그 네 a의 지수는 2에 대해 각각 두 번씩 2와 7, 3에 대해서도 각각 두 번씩 2와 7이다. 따라서 로그의 합은 18log₆2+18log₆3=18log₆6=18이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Positive integers a and b satisfy gcd(a,b)=6² and lcm(a,b)=6⁷. Find the sum of log₆(a) over all ordered pairs (a,b) satisfying these conditions.",
        "hint": "Factor 6 into primes and handle the exponents of 2 and 3 independently. For each prime the two exponents must be the prescribed minimum and maximum, and log₆2+log₆3=1.",
        "working": "The gcd is 2²·3² and the lcm is 2⁷·3⁷, so neither integer has any other prime factor. For each prime separately, the two exponents must have minimum 2 and maximum 7; thus its ordered exponent pair is either (2,7) or (7,2). The choices for 2 and 3 are independent, giving four ordered pairs. Across those four values of a, the exponent of 2 totals 18, and the exponent of 3 also totals 18. Their logarithms therefore sum to 18log₆2+18log₆3=18log₆(2·3)=18log₆6=18."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：正整数a、b满足最大公因数gcd(a,b)=6²，最小公倍数lcm(a,b)=6⁷。把所有满足条件的有序数对(a,b)中的log₆(a)相加，求和。",
        "hint": "把6分解为质数，分别考察2和3的指数。每个质数的两个指数必须恰为给定的最小值和最大值，并利用log₆2+log₆3=1。",
        "working": "最大公因数是2²·3²，最小公倍数是2⁷·3⁷，所以a、b都不含其他质因数。对质数2来说，两数中的指数最小为2、最大为7，故有序指数只能是(2,7)或(7,2)；质数3也独立地有同样两种选择。因此共有四个有序数对。在这四个数对中，a的2指数总和为2+2+7+7=18，3指数总和也为18。所有对数之和便是18log₆2+18log₆3=18log₆(2·3)=18log₆6=18。这样既逐一覆盖了指数分配，也用对数乘法性质核验了结果。"
      }
    }
  },
  {
    "number": 8,
    "answer": "186",
    "tags": [
      "trigonometric-identity",
      "newtons-sums",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: u₁=2cos(π/9), u₂=2cos(5π/9), u₃=2cos(7π/9)라 하자. u₁⁸+u₂⁸+u₃⁸의 값을 구하여라.",
        "hint": "x=2cosθ로 치환하고 삼중각 항등식을 적용해 세 수가 만족하는 삼차방정식을 찾은 뒤, 뉴턴의 거듭제곱합을 사용하라.",
        "working": "x=2cosθ로 치환하면 삼중각 항등식에서 x³−3x=2cos(3θ)를 얻는다. 주어진 세 각에서 3θ는 π/3, 5π/3, 7π/3이므로 모두 2cos(3θ)=1이고, 세 수는 x³−3x−1=0의 서로 다른 세 실근이다. pₖ를 세 근의 k제곱합이라 하면 뉴턴 항등식으로 p₁=0, p₂=6, p₃=3이며, k≥4에서 pₖ=3pₖ₋₂+pₖ₋₃이다. 차례로 p₄=18, p₅=15, p₆=57, p₇=63, p₈=186을 얻으므로 요구한 합은 186이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let u₁=2cos(π/9), u₂=2cos(5π/9), and u₃=2cos(7π/9). Find u₁⁸+u₂⁸+u₃⁸.",
        "hint": "Substitute x=2cosθ and use the triple-angle identity to find a cubic satisfied by all three numbers. Then apply Newton's power sums.",
        "working": "Set x=2cosθ. The triple-angle identity gives x³−3x=2cos(3θ). For the three listed angles, 3θ is π/3, 5π/3, or 7π/3, and each has cosine 1/2. Thus the three distinct values are the roots of x³−3x−1=0. If pₖ is the sum of their kth powers, Newton's identities give p₁=0, p₂=6, p₃=3, and then pₖ=3pₖ₋₂+pₖ₋₃ for k≥4. Recursively p₄=18, p₅=15, p₆=57, p₇=63, and p₈=186, verifying the requested sum."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设u₁=2cos(π/9)、u₂=2cos(5π/9)、u₃=2cos(7π/9)。求u₁⁸+u₂⁸+u₃⁸。",
        "hint": "令x=2cosθ，使用三倍角恒等式找出这三个数共同满足的三次方程，再用牛顿幂和关系递推。",
        "working": "作代换x=2cosθ，三倍角恒等式给出x³−3x=2cos(3θ)。题中的三个角乘以3后分别是π/3、5π/3、7π/3，它们的余弦都等于1/2，所以三个数都是方程x³−3x−1=0的根；三个角不同，所得根也互不相同。设pₖ为三根的k次幂之和，牛顿恒等式给出p₁=0、p₂=6、p₃=3，并由根满足的方程得到pₖ=3pₖ₋₂+pₖ₋₃。逐项递推有p₄=18、p₅=15、p₆=57、p₇=63、p₈=186，因此所求值为186。"
      }
    }
  },
  {
    "number": 9,
    "answer": "060",
    "tags": [
      "factor-counting",
      "perfect-square",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: m²의 양의 약수 개수가 정확히 45가 되게 하는 가장 작은 양의 정수 m을 구하여라.",
        "hint": "m²의 소인수 지수는 모두 짝수이므로 약수 개수 공식에서 각 인수는 홀수이다. 45의 곱셈 분할을 모두 살펴보고 가장 작은 소인수 지수 배치를 비교하라.",
        "working": "N=m²의 소인수분해에서 지수는 모두 짝수이므로 약수 개수의 인수들은 홀수이며 1보다 크다. 45를 그런 인수들의 곱으로 나누는 경우는 45, 15·3, 9·5, 5·3·3이다. 이에 따른 N의 짝수 지수 형태는 각각 44, (14,2), (8,4), (4,2,2)이다. 각 형태에서 수를 최소화하려면 가장 큰 지수를 가장 작은 소수에 붙인다. 후보는 2⁴⁴, 147456, 20736, 3600이며 마지막이 최소이다. 그 수의 약수 개수도 5·3·3=45이므로 m=√3600=60이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find the least positive integer m such that m² has exactly 45 positive divisors.",
        "hint": "In the prime factorization of a square, every exponent is even, so every factor in its divisor-count product is odd. Enumerate the multiplicative partitions of 45 and compare the smallest bases.",
        "working": "Write N=m². Every prime exponent in N is even, so each factor exponent+1 in its divisor count is an odd integer greater than 1. The multiplicative partitions of 45 into such factors are 45, 15·3, 9·5, and 5·3·3, giving exponent patterns 44; (14,2); (8,4); and (4,2,2). For each pattern, the largest exponent must go on the smallest prime to minimize N. The resulting candidates are 2⁴⁴, 147456, 20736, and 3600, so the last is smallest. Its divisor count is 5·3·3=45. Thus the least m is √3600=60."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：求最小的正整数m，使得m²恰有45个正因数。",
        "hint": "平方数的质因数指数全为偶数，因此因数个数公式中的各因子都是奇数。列出45的所有乘法分拆，再比较每种指数形态下最小的数。",
        "working": "令N=m²。N的每个质因数指数都是偶数，所以因数个数公式中的每个因子（指数加1）都是大于1的奇数。把45分拆成这类因子的乘积，只有45、15·3、9·5、5·3·3四种，对应N的指数形态分别为44、(14,2)、(8,4)、(4,2,2)。固定形态时，要让N最小，应把最大指数分配给最小的质数；候选数依次为2⁴⁴、147456、20736、3600，最后一个最小。它的因数数目确为(4+1)(2+1)(2+1)=45。因此最小m=√3600=60。"
      }
    }
  },
  {
    "number": 10,
    "answer": "034",
    "tags": [
      "vietas-formulas",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 다항식 P(x)=x⁴−7x³+12x²−5x+1의 복소근을 중복도를 포함해 r₁,r₂,r₃,r₄라 하자. 합 Σ(rᵢ+1/rᵢ)²의 값을 구하여라.",
        "hint": "비에타 정리로 근의 기본 대칭합을 구하라. 역수근들의 합과 쌍의 곱도 대칭합으로 나타낸 뒤 제곱합 공식을 쓰면 된다.",
        "working": "상수항이 1이므로 근은 모두 0이 아니다. 비에타 정리에서 근의 기본 대칭합은 e₁=7, e₂=12, e₃=5, e₄=1이다. 따라서 Σrᵢ²=e₁²−2e₂=49−24=25이다. 역수근 sᵢ=1/rᵢ에 대해서는 Σsᵢ=e₃/e₄=5이고, 쌍의 곱의 합은 e₂/e₄=12이다. 그러므로 Σsᵢ²=5²−2·12=1이다. 각 항을 전개하면 Σ(rᵢ+1/rᵢ)²=Σrᵢ²+8+Σsᵢ²=25+8+1=34이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let r₁,r₂,r₃,r₄ be the complex roots, counted with multiplicity, of P(x)=x⁴−7x³+12x²−5x+1. Find Σ(rᵢ+1/rᵢ)².",
        "hint": "Use Vieta's formulas for the elementary symmetric sums of the roots. Apply the same square-sum identity to the reciprocal roots.",
        "working": "The constant term is 1, so none of the roots is zero. By Vieta, the elementary symmetric sums are e₁=7, e₂=12, e₃=5, and e₄=1. Hence the sum of root squares is e₁²−2e₂=49−24=25. For the reciprocal roots sᵢ=1/rᵢ, their sum is e₃/e₄=5 and their pairwise-product sum is e₂/e₄=12. Thus the sum of their squares is 5²−2·12=1. Expanding each requested square gives Σrᵢ²+8+Σsᵢ²=25+8+1=34, so the value is verified."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设P(x)=x⁴−7x³+12x²−5x+1的复根（按重数计）为r₁、r₂、r₃、r₄。求Σ(rᵢ+1/rᵢ)²。",
        "hint": "先用韦达定理求根的基本对称和，再把倒数根也看作一组数，用平方和公式计算。",
        "working": "多项式常数项为1，因此所有根都非零。由韦达定理，根的基本对称和为e₁=7、e₂=12、e₃=5、e₄=1，所以根平方和为e₁²−2e₂=49−24=25。令sᵢ=1/rᵢ，则倒数根之和为e₃/e₄=5，倒数根两两乘积之和为e₂/e₄=12，因此倒数根平方和为5²−2·12=1。把目标式逐项展开，结果是根平方和加上4个交叉项各贡献2，再加倒数根平方和，即25+8+1=34。该计算对重根也成立，因为韦达关系按重数计根。"
      }
    }
  },
  {
    "number": 11,
    "answer": "004",
    "tags": [
      "incircle-incenter-and-inradius",
      "tangent-circles",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면에서 직각삼각형의 꼭짓점은 (0,0), (12,0), (0,9)이다. 이 삼각형의 내접원의 반지름을 r이라 하자. x축 위쪽에 놓인 다른 원은 x축에 접하고 중심의 x좌표가 7이며, 내접원과 외접한다. 이 작은 원의 반지름을 s라 할 때 3s의 값을 구하여라.",
        "hint": "먼저 직각삼각형의 내심 좌표와 내접반지름을 구하자. 두 원의 중심을 좌표로 나타내면, 외접 조건은 중심거리와 두 반지름의 합을 같게 놓는 식이 된다.",
        "working": "빗변 길이는 피타고라스 정리로 15이고, 직각삼각형의 내접반지름은 두 직각변의 합에서 빗변을 뺀 값의 절반이므로 r=3이다. 직각 꼭짓점을 원점으로 잡았으므로 내심 좌표는 (3,3)이다. 작은 원의 중심은 x축에 접하므로 (7,s), 반지름도 s이다. 두 원이 외접하므로 중심거리 제곱은 (3+s)²이다. 좌표거리로 쓰면 4²+(3−s)²=(3+s)²이고, 전개해 16=12s를 얻는다. 따라서 s=4/3이며 물음의 값은 3s=4이다. 이 값을 대입하면 중심거리는 13/3으로 반지름의 합 3+4/3과 같아 접함도 확인된다."
      },
      "en": {
        "prompt": "GFIELD original problem: A right triangle in the coordinate plane has vertices (0,0), (12,0), and (0,9). Let its incircle have radius r. A second circle lies above the x-axis, is tangent to the x-axis, has center with x-coordinate 7, and is externally tangent to the incircle. If its radius is s, find 3s.",
        "hint": "Find the incenter and inradius of the right triangle first. Then write both circle centers in coordinates and translate external tangency into an equation for their distance.",
        "working": "The hypotenuse is 15, so the right triangle's inradius is (12+9−15)/2=3 and its incenter is (3,3). Since the smaller circle is above and tangent to the x-axis, its center is (7,s), and its radius is s. External tangency means the center distance equals 3+s. Squaring the coordinate-distance equation gives 4²+(3−s)²=(3+s)². Expanding and canceling the common terms leaves 16=12s, so s=4/3 and 3s=4. As a check, the centers are 13/3 units apart, exactly the sum 3+4/3 of the radii, so the circles really are externally tangent."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：坐标平面上的直角三角形顶点为(0,0)、(12,0)、(0,9)，其内切圆半径记为r。另有一个圆位于x轴上方，与x轴相切，圆心的x坐标为7，并与该内切圆外切。若这个小圆的半径为s，求3s。",
        "hint": "先求直角三角形的内心坐标和内切半径。再把两个圆心写成坐标，用圆心距等于两半径之和表达外切条件。",
        "working": "由勾股定理得斜边长为15，因此直角三角形的内切圆半径是(12+9−15)/2=3，内心坐标为(3,3)。小圆与x轴相切且位于上方，所以圆心为(7,s)，半径也是s。两圆外切意味着圆心距等于半径和，于是按坐标距离有4²+(3−s)²=(3+s)²。展开并消去相同项，得到16=12s，故s=4/3，所求3s=4。检验时，圆心距平方为16+(5/3)²=169/9，圆心距为13/3；半径和3+4/3也等于13/3，因此确实外切。"
      }
    }
  },
  {
    "number": 12,
    "answer": "256",
    "tags": [
      "complex-number",
      "polynomial",
      "factoring"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 다항식 P(z)=z⁴+4z²+16의 네 복소근을 중복도까지 포함하여 z₁,z₂,z₃,z₄라 하자. 곱 (z₁²+4)(z₂²+4)(z₃²+4)(z₄²+4)의 값을 구하여라.",
        "hint": "식을 z²을 기준으로 한 제곱의 차 형태로 인수분해해 보자. 각 이차식의 근이 만족하는 관계와 근의 곱을 이용하면 네 인수를 한꺼번에 정리할 수 있다.",
        "working": "먼저 P(z)=(z²+2z+4)(z²−2z+4)로 인수분해한다. 첫 번째 이차식의 두 근은 각각 z²+4=−2z를 만족하고, 두 근의 곱은 4이다. 따라서 그 두 근에 대한 (z²+4)의 곱은 (−2)²·4=16이다. 두 번째 이차식에서는 z²+4=2z이고 두 근의 곱도 4이므로 해당 곱 역시 2²·4=16이다. 네 근을 모두 곱한 값은 16·16=256이다. 두 이차식은 공통근이 없으므로 이 계산은 네 근을 정확히 한 번씩 센다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let z₁,z₂,z₃,z₄ be the four complex roots, counted with multiplicity, of P(z)=z⁴+4z²+16. Find (z₁²+4)(z₂²+4)(z₃²+4)(z₄²+4).",
        "hint": "Try factoring the polynomial as a difference of squares in z². For the roots of each quadratic factor, relate z²+4 to a multiple of z, then use the product of the two roots.",
        "working": "Factor P(z)=(z²+2z+4)(z²−2z+4). Each root of the first factor satisfies z²+4=−2z, and the two roots of that factor have product 4. Their two values of z²+4 therefore multiply to (−2)²·4=16. For the second factor, z²+4=2z and its roots also have product 4, giving another product 2²·4=16. Multiplying the contributions from both factors gives 16·16=256. The factors have no common root, so these are exactly the four roots of P, each counted once."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设z₁、z₂、z₃、z₄是多项式P(z)=z⁴+4z²+16的四个复根，按重数计。求乘积(z₁²+4)(z₂²+4)(z₃²+4)(z₄²+4)。",
        "hint": "尝试把多项式看成关于z²的平方差并因式分解。对每个二次因式的根，利用z²+4与z之间的关系，再使用两根之积。",
        "working": "先分解为P(z)=(z²+2z+4)(z²−2z+4)。第一因式的每个根都满足z²+4=−2z，而且这两个根之积为4，所以对应的两个(z²+4)之积是(−2)²·4=16。第二因式的根满足z²+4=2z，两根之积同样为4，因此这一组也贡献2²·4=16。把两组相乘，所求为16·16=256。两个因式没有公共根，所以四个根恰好各计一次；代回因式关系也直接核验了每一组的乘积。"
      }
    }
  },
  {
    "number": 13,
    "answer": "019",
    "tags": [
      "cyclic-quadrilateral",
      "radical-axis",
      "power-of-a-point",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 AB=7, BC=8, ∠ABC=60°이다. 삼각형의 외접원 Γ와 다른 원 Ω는 A와 C에서 만난다. P는 AC의 중점이다. P를 지나는 AC가 아닌 직선이 Ω와 E,F에서 만나고 P는 E,F 사이에 있으며 PE=3이다. 4PF를 구하여라.",
        "hint": "코사인 법칙으로 AC²을 구한 뒤, P가 AC의 중점임을 사용해 Γ에 대한 P의 거듭제곱 크기를 계산하자. P가 근축 위에 있으므로 Ω에 대한 거듭제곱도 같다.",
        "working": "코사인 법칙으로 AC²=AB²+BC²−2·AB·BC·cos60°=49+64−56=57이다. P가 AC의 중점이므로 PA·PC=(AC/2)²=57/4이다. P는 두 원의 근축 AC 위에 있으므로 Γ와 Ω에 대한 부호 있는 거듭제곱이 같다. P가 두 원 안에 있어 선분 곱의 크기를 비교하면 PE·PF=PA·PC이다. PE=3을 넣어 3PF=57/4, 따라서 4PF=19이다. 이 계산은 Ω의 크기나 절단선 방향과 무관하게 근축 위의 동일한 거듭제곱을 이용한다."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, AB=7, BC=8, and ∠ABC=60°. Its circumcircle Γ and another circle Ω intersect at A and C. Let P be the midpoint of AC. A line through P other than AC meets Ω at E and F, with P between E and F and PE=3. Find 4PF.",
        "hint": "Use the law of cosines to find AC², then use that P bisects AC to calculate the magnitude of its power with respect to Γ. Since P lies on the radical axis, its power with respect to Ω is the same.",
        "working": "By the law of cosines, AC²=7²+8²−2·7·8·cos60°=49+64−56=57. Because P is the midpoint of AC, PA·PC=(AC/2)²=57/4. The point P lies on the radical axis of Γ and Ω, so its signed powers with respect to the circles are equal. P is inside both circles, so their positive secant-product magnitudes agree: PE·PF=PA·PC. Substituting PE=3 gives 3PF=57/4, hence 4PF=19. This uses only the fixed power at P, so the result does not depend on the size of Ω or the direction of the secant."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形 ABC 中，AB=7、BC=8、∠ABC=60°。其外接圆 Γ 与另一圆 Ω 交于 A、C。设 P 是 AC 的中点。经过 P 且不与 AC 重合的直线与 Ω 交于 E、F，P 位于 E、F 之间，且 PE=3。求 4PF。",
        "hint": "先用余弦定理求AC²，再利用P是AC中点求P对Γ的幂的大小。由于P在根轴上，它对Ω的幂相同。",
        "working": "由余弦定理，AC²=7²+8²−2·7·8·cos60°=49+64−56=57。P是AC中点，所以PA·PC=(AC/2)²=57/4。P位于Γ和Ω的根轴上，因此它对两个圆的有向幂相等；又因为P在两圆内部，取割线线段乘积的正值可得PE·PF=PA·PC。代入PE=3，得到3PF=57/4，故4PF=19。这个结论只依赖P处固定的幂值，与Ω的具体大小以及割线的方向无关。"
      }
    }
  },
  {
    "number": 14,
    "answer": "967",
    "tags": [
      "multiplicative-order",
      "modular-exponentiation"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2025²⁰²⁵라 하자. 2ᴺ을 1001로 나누었을 때의 최소 비음수 나머지를 구하여라.",
        "hint": "1001을 서로소인 소인수의 곱으로 나누고, 각 소수에 대한 2의 곱셈순서를 구하자. 그 최소공배수로 지수를 줄인 뒤 거듭제곱을 반복 제곱으로 계산한다.",
        "working": "1001=7·11·13이다. 2의 곱셈순서는 7에서 3, 11에서 10, 13에서 12이다. 마지막은 2⁶≡−1 및 2⁴≢1 (mod 13)로 확인되고, 앞의 둘도 2³≡1 (mod 7), 2⁵≡−1 (mod 11)과 더 작은 약수 검토로 확인된다. 따라서 1001에서의 순서는 최소공배수 60이다. 2025≡45이고 45²≡45 (mod 60)이므로 N≡45 (mod 60). 반복 제곱으로 2¹⁰≡23, 2²⁰≡529, 2⁴⁰≡562 (mod 1001)이어서 2ᴺ≡2⁴⁵≡562·32≡967 (mod 1001)이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2025²⁰²⁵. Find the least nonnegative remainder when 2ᴺ is divided by 1001.",
        "hint": "Factor 1001 into pairwise coprime primes and find the multiplicative order of 2 modulo each one. Use their least common multiple to reduce the exponent, then evaluate by repeated squaring.",
        "working": "Since 1001=7·11·13, the orders of 2 modulo these primes are 3, 10, and 12. For 13, 2⁶≡−1 and 2⁴≢1, which forces order 12; the checks 2³≡1 modulo 7 and 2⁵≡−1 modulo 11 similarly give orders 3 and 10. Thus the order modulo 1001 is lcm(3,10,12)=60. Now 2025≡45 and 45²≡45 modulo 60, so N≡45 modulo 60. Repeated squaring gives 2¹⁰≡23, 2²⁰≡529, and 2⁴⁰≡562 modulo 1001. Hence 2ᴺ≡2⁴⁵≡562·32≡967 modulo 1001, the required least nonnegative remainder."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：令N=2025²⁰²⁵。求2ᴺ除以1001所得的最小非负余数。",
        "hint": "把1001分解为两两互素的素数，并分别求2在各模数下的乘法阶。用这些阶的最小公倍数约化指数，再通过连续平方计算余数。",
        "working": "因为1001=7·11·13，2在这三个素数模下的乘法阶依次为3、10、12。对13，2⁶≡−1且2⁴≢1，所以阶为12；对7有2³≡1且较小指数不成立，对11有2⁵≡−1，因此阶分别是3和10。故模1001的阶为最小公倍数60。又2025≡45且45²≡45 (mod 60)，所以N≡45 (mod 60)。连续平方得到2¹⁰≡23、2²⁰≡529、2⁴⁰≡562 (mod 1001)，于是2ᴺ≡2⁴⁵≡562·32≡967 (mod 1001)。967在0到1000之间，正是所求的最小非负余数。"
      }
    }
  },
  {
    "number": 15,
    "answer": "036",
    "tags": [
      "radical-axis",
      "power-of-a-point",
      "tangent-circles"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 반지름이 각각 4와 9인 두 원이 서로 외접하고, 두 원 모두 같은 직선 ℓ에 그 직선의 같은 쪽에서 접한다. 두 접점을 T₁,T₂라 하고, 두 원의 근축과 ℓ의 교점을 R이라 하자. R에 대한 두 원 중 하나의 점의 거듭제곱을 구하여라.",
        "hint": "두 중심 사이 거리를 구한 다음, ℓ에 수직인 성분을 빼 접점 사이 거리를 구하자. ℓ 위에서는 각 원에 대한 거듭제곱이 접점까지의 거리 제곱이다.",
        "working": "두 원이 외접하므로 중심 사이 거리는 반지름의 합 13이다. 중심은 같은 쪽에서 ℓ까지 수직거리가 각각 4와 9이므로 수직 성분의 차는 5이다. 접점 T₁,T₂ 사이의 ℓ 방향 거리를 d라 하면 d²+5²=13²에서 d=12이다. ℓ 위 점의 각 원에 대한 거듭제곱은 접선 길이의 제곱, 즉 RT₁² 또는 RT₂²이다. 근축 위에서는 두 거듭제곱이 같으므로 RT₁=RT₂이고, R은 두 접점의 중점이다. 따라서 두 접선 길이는 6이며 구하는 거듭제곱은 6²=36이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Two circles of radii 4 and 9 are externally tangent, and both are tangent to the same line ℓ on the same side. Let T₁,T₂ be their points of tangency with ℓ, and let R be the intersection of ℓ with their radical axis. Find the power of R with respect to either circle.",
        "hint": "Find the distance between the centers, then use the difference in their perpendicular distances from ℓ to determine the spacing of the tangency points. On ℓ, each circle's power is the square of the tangent length.",
        "working": "External tangency makes the center distance 4+9=13. Because the circles lie on the same side of ℓ, their centers differ in perpendicular height by 9−4=5. If d is the distance between T₁ and T₂ along ℓ, the coordinate-distance relation gives d²+5²=13², so d=12. For a point on ℓ, the power with respect to a circle equals the square of the tangent segment to its contact point. At R, the powers are equal because R lies on the radical axis; hence RT₁²=RT₂² and R is the midpoint of T₁T₂. Each tangent length is 6, so the power is 6²=36."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：两个圆的半径分别为4和9，它们彼此外切，并且都在直线ℓ的同一侧与ℓ相切。设切点为T₁、T₂，令R为ℓ与两圆根轴的交点。求R对任意一个圆的幂。",
        "hint": "先求两圆心之间的距离，再利用圆心到ℓ的垂直距离之差求两个切点的间距。在ℓ上，点对圆的幂等于切线段长度的平方。",
        "working": "两圆外切，所以圆心距为半径和4+9=13。圆心位于ℓ同一侧，它们到ℓ的垂直距离分别为4和9，垂直方向的差为5。若两切点沿ℓ相距d，则勾股关系给出d²+5²=13²，故d=12。ℓ上任一点对某圆的幂等于从该点引出的切线段长度平方。R在根轴上，对两圆的幂相等，因此RT₁²=RT₂²，R必为两切点的中点。每段切线长为6，所以R的幂为6²=36。也可由根轴上两幂相等看出R到两个切点等距，结果符合根轴定义。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2019 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
