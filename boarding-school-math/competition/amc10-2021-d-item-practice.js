// GFIELD-authored item-specific practice linked to 2021 AMC 10D questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "10980",
    "tags": [
      "place-value",
      "pairing-and-grouping"
    ],
    "version": {
      "ko": {
        "prompt": "숫자 0, 1, 2, 3, 4, 5 중 서로 다른 세 숫자를 골라 세 자리 수를 만든다. 이 수가 5의 배수일 때, 만들 수 있는 모든 수의 합을 구하여라.",
        "hint": "5의 배수는 일의 자리가 0 또는 5이다.",
        "working": "1. 일의 자리는 0 또는 5여야 하므로 두 경우를 나누면 모든 수를 빠짐없이 센다.\n2. 일의 자리가 0이면 백의 자리와 십의 자리는 1부터 5까지에서 서로 다르게 고른다. 각 숫자는 백의 자리와 십의 자리에 각각 4번씩 나타나므로 이 경우의 합은 100×4×15 + 10×4×15 = 6600이다.\n3. 일의 자리가 5이면 백의 자리는 1부터 4까지, 십의 자리는 0부터 4까지에서 백의 자리와 다른 숫자이다. 모두 16개이고, 백의 자리 합은 4×(1+2+3+4), 십의 자리 합은 4×0 + 3×(1+2+3+4)이다. 따라서 이 경우의 합은 100×4×10 + 10×30 + 5×16 = 4380이다.\n4. 두 경우를 합하면 6600+4380=10980이다."
      },
      "en": {
        "prompt": "Using the digits 0, 1, 2, 3, 4, and 5, form every three-digit number with no repeated digit that is divisible by 5. Find the sum of all such numbers.",
        "hint": "A multiple of 5 must end in 0 or 5.",
        "working": "1. The units digit must be 0 or 5, so these two cases are disjoint and cover every valid number.\n2. If the units digit is 0, the hundreds and tens digits are distinct digits from 1 through 5. Each of those digits appears four times in each place, so this case contributes 100×4×15 + 10×4×15 = 6600.\n3. If the units digit is 5, the hundreds digit is from 1 through 4, and the tens digit is a different digit from 0 through 4. There are 16 numbers. The hundreds-digit sum is 4×(1+2+3+4), and the tens-digit sum is 4×0 + 3×(1+2+3+4). This case contributes 100×4×10 + 10×30 + 5×16 = 4380.\n4. The total is 6600+4380=10980."
      },
      "zh-Hans": {
        "prompt": "从数字0、1、2、3、4、5中选取互不相同的三个数字组成三位数，且每个数字至多使用一次。若所得三位数是5的倍数，求所有符合条件的数的总和。",
        "hint": "5的倍数的个位只能是0或5。",
        "working": "1. 个位只能是0或5，因此分这两种情况就能不重不漏地计数。\n2. 个位是0时，百位和十位从1至5中选取不同的数字。每个数字在百位和十位上各出现4次，所以这一类数的总和是100×4×15 + 10×4×15 = 6600。\n3. 个位是5时，百位从1至4中选，十位从0至4中选且不能与百位相同，共有16个数。百位数字之和为4×(1+2+3+4)，十位数字之和为4×0 + 3×(1+2+3+4)。这一类数的总和是100×4×10 + 10×30 + 5×16 = 4380。\n4. 两类相加，得到6600+4380=10980。"
      }
    }
  },
  {
    "number": 2,
    "answer": "16",
    "tags": [
      "area-decomposition",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "넓이가 154인 삼각형 ABC에서 D는 선분 BC 위의 점이고 BD:DC=2:5이다. E는 선분 AC 위의 점이며 AE:EC=1:2이다. 선분 AD와 BE의 교점을 P라 할 때, 삼각형 BDP의 넓이를 구하여라.",
        "hint": "먼저 삼각형 ABD의 넓이를 구하고, 교점을 만드는 선분의 비를 살펴보자.",
        "working": "1. BD:BC=2:7이고, 삼각형 ABD와 ABC는 밑변을 BC 위에 두고 높이가 같으므로 [ABD]=(2/7)×154=44이다.\n2. [XYZ]를 삼각형 XYZ의 넓이라 하자. 삼각형 ACD에서 B, P, E는 한 직선 위에 있다. 같은 높이를 갖는 삼각형들의 넓이비를 비교하면 CB/BD=[CBE]/[DBE], DP/PA=[DPE]/[APE], AE/EC=[APE]/[CPE]이다. 또한 [DPE]/[DBE]=[CPE]/[CBE]인데, 두 넓이비 모두 직선 BE 위의 밑변 PE와 BE를 비교한다. 따라서 (CB/BD)×(DP/PA)×(AE/EC)=1이다.\n3. CB/BD=7/2, AE/EC=1/2이므로 DP/PA=4/7이다. 따라서 AP:PD=7:4이고 DP:DA=4:11이다.\n4. 삼각형 BDP와 BAD는 직선 AD 위의 밑변이 각각 DP와 DA이고 높이가 같으므로 [BDP]/[BAD]=4/11. 따라서 [BDP]=44×4/11=16이다."
      },
      "en": {
        "prompt": "Triangle ABC has area 154. Point D lies on segment BC with BD:DC=2:5, and point E lies on segment AC with AE:EC=1:2. Segments AD and BE intersect at P. Find the area of triangle BDP.",
        "hint": "First find the area of triangle ABD, then determine the segment ratio at the intersection.",
        "working": "1. Since BD:BC=2:7, triangles ABD and ABC have bases on BC and the same altitude. Thus [ABD]=(2/7)×154=44.\n2. Let [XYZ] denote the area of triangle XYZ. In triangle ACD, B, P, and E are collinear. Comparing areas of triangles with the same altitude gives CB/BD=[CBE]/[DBE], DP/PA=[DPE]/[APE], and AE/EC=[APE]/[CPE]. Also [DPE]/[DBE]=[CPE]/[CBE], since both ratios compare bases PE and BE on line BE. Multiplying gives (CB/BD)×(DP/PA)×(AE/EC)=1.\n3. Since CB/BD=7/2 and AE/EC=1/2, DP/PA=4/7. Hence AP:PD=7:4, so DP:DA=4:11.\n4. Triangles BDP and BAD have bases DP and DA on line AD and the same altitude, so [BDP]/[BAD]=4/11. Therefore [BDP]=44×4/11=16."
      },
      "zh-Hans": {
        "prompt": "三角形ABC的面积为154。点D在线段BC上，且BD:DC=2:5；点E在线段AC上，且AE:EC=1:2。线段AD与BE交于点P。求三角形BDP的面积。",
        "hint": "先求三角形ABD的面积，再确定交点处的线段长度比。",
        "working": "1. 因为BD:BC=2:7，三角形ABD和ABC的底边都在BC上且高相同，所以[ABD]=(2/7)×154=44。\n2. 记[XYZ]为三角形XYZ的面积。在三角形ACD中，B、P、E共线。比较具有相同高的三角形面积，可得CB/BD=[CBE]/[DBE]、DP/PA=[DPE]/[APE]、AE/EC=[APE]/[CPE]。此外，[DPE]/[DBE]=[CPE]/[CBE]，因为这两个面积比都比较直线BE上的底边PE与BE。相乘得(CB/BD)×(DP/PA)×(AE/EC)=1。\n3. CB/BD=7/2且AE/EC=1/2，因此DP/PA=4/7。于是AP:PD=7:4，DP:DA=4:11。\n4. 三角形BDP和BAD的底边DP、DA都在直线AD上，且高相同，因此[BDP]/[BAD]=4/11。所以[BDP]=44×4/11=16。"
      }
    }
  },
  {
    "number": 3,
    "answer": "11/45",
    "tags": [
      "fraction",
      "difference-of-squares"
    ],
    "version": {
      "ko": {
        "prompt": "정수 k가 3부터 10까지 차례로 진행되는 각 단계에서, 현재 양의 1−4/k²만큼을 남긴다. 처음 양이 1단위일 때, 여덟 단계를 모두 거친 뒤 처음 양의 몇 분의 몇이 남는지 기약분수로 구하여라.",
        "hint": "차의 제곱을 인수분해해 연속되는 인수들을 약분하자.",
        "working": "1. 각 단계에서 남는 양은 그 직전 양에 1−4/k²를 곱한 것이므로, 최종 비율은 k=3부터 10까지의 모든 인수의 곱이다.\n2. 차의 제곱을 인수분해하면 1−4/k²=(k−2)(k+2)/k²=((k−2)/k)×((k+2)/k)이다.\n3. k=3부터 10까지 곱하면 첫 번째 인수들의 곱은 (1×2)/(9×10)=1/45이고, 두 번째 인수들의 곱은 (11×12)/(3×4)=11이다. 중간 인수들은 모두 약분된다.\n4. 따라서 남는 비율은 (1/45)×11=11/45이다."
      },
      "en": {
        "prompt": "For each integer k from 3 through 10, a process keeps 1−4/k² of the amount it currently has. Starting with 1 unit, what fraction of the original amount remains after all eight stages? Give your answer in simplest form.",
        "hint": "Factor the difference of squares and cancel the consecutive factors.",
        "working": "1. Each stage multiplies the current amount by 1−4/k², so the final fraction is the product of these factors for k=3 through 10.\n2. Factoring the difference of squares gives 1−4/k²=(k−2)(k+2)/k²=((k−2)/k)×((k+2)/k).\n3. Across k=3 through 10, the product of the first factors is (1×2)/(9×10)=1/45, and the product of the second factors is (11×12)/(3×4)=11; all intermediate factors cancel.\n4. The remaining fraction is (1/45)×11=11/45."
      },
      "zh-Hans": {
        "prompt": "整数k依次取3到10（包括两端），每个阶段都保留当前数量的1−4/k²。初始数量为1单位。经过全部八个阶段后，剩余量占初始量的几分之几？请用最简分数作答。",
        "hint": "将平方差因式分解，再约去连续出现的因数。",
        "working": "1. 每个阶段都把当前数量乘以1−4/k²，因此最终剩余比例是k从3到10时这些因子的乘积。\n2. 利用平方差分解：1−4/k²=(k−2)(k+2)/k²=((k−2)/k)×((k+2)/k)。\n3. k从3到10时，第一组因子的乘积为(1×2)/(9×10)=1/45，第二组因子的乘积为(11×12)/(3×4)=11；中间因子全部约去。\n4. 因此剩余比例为(1/45)×11=11/45。"
      }
    }
  },
  {
    "number": 4,
    "answer": "2",
    "tags": [
      "absolute-value",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "|x+4|+|x−6|=2|x−1|+3을 만족하는 모든 실수 x의 합을 구하여라.",
        "hint": "절댓값 안의 식이 0이 되는 점을 기준으로 수직선을 나누자.",
        "working": "1. 절댓값 안의 식이 0이 되는 점은 −4, 1, 6이다. 따라서 네 구간 x≤−4, −4≤x≤1, 1≤x≤6, x≥6을 살펴보면 모든 실수가 포함된다.\n2. x≤−4이면 좌변은 2−2x, 우변은 5−2x라서 해가 없다. −4≤x≤1이면 10=5−2x이므로 x=−5/2이고, 이 값은 구간에 속한다.\n3. 1≤x≤6이면 10=2x+1이므로 x=9/2이고 구간에 속한다. x≥6이면 좌변은 2x−2, 우변은 2x+1이므로 해가 없다.\n4. 네 구간에서 얻은 해는 −5/2와 9/2뿐이다. 두 끝점에서 추가 해가 생기지 않으며, 해의 합은 2이다."
      },
      "en": {
        "prompt": "Find the sum of all real solutions to |x+4|+|x−6|=2|x−1|+3.",
        "hint": "Split the number line at the zeros of the expressions inside the absolute values.",
        "working": "1. The expressions inside the absolute values are zero at −4, 1, and 6. The four intervals x≤−4, −4≤x≤1, 1≤x≤6, and x≥6 cover all real numbers.\n2. If x≤−4, the left side is 2−2x and the right side is 5−2x, so there is no solution. If −4≤x≤1, the equation becomes 10=5−2x, giving x=−5/2, which is in the interval.\n3. If 1≤x≤6, the equation becomes 10=2x+1, giving x=9/2, which is in the interval. If x≥6, the sides are 2x−2 and 2x+1, so there is no solution.\n4. The only solutions from the exhaustive intervals are −5/2 and 9/2; the shared endpoints add no solutions. Their sum is 2."
      },
      "zh-Hans": {
        "prompt": "求满足|x+4|+|x−6|=2|x−1|+3的所有实数解之和。",
        "hint": "在绝对值内各表达式为0的点处分段讨论。",
        "working": "1. 绝对值内的表达式在−4、1、6处为0。因此考察x≤−4、−4≤x≤1、1≤x≤6、x≥6这四个区间，就涵盖了所有实数。\n2. 若x≤−4，左边为2−2x，右边为5−2x，故无解。若−4≤x≤1，方程化为10=5−2x，得x=−5/2，且它属于该区间。\n3. 若1≤x≤6，方程化为10=2x+1，得x=9/2，且它属于该区间。若x≥6，两边分别为2x−2和2x+1，故无解。\n4. 这些完整区间中只有−5/2和9/2两个解；相邻区间的端点不会产生额外解。解的和为2。"
      }
    }
  },
  {
    "number": 5,
    "answer": "11",
    "tags": [
      "exponent",
      "power-of-2"
    ],
    "version": {
      "ko": {
        "prompt": "전시용 조명 배열에는 여러 줄이 있다. 첫째 줄에는 전구가 1개 있고, 그다음 줄마다 바로 앞 줄보다 전구가 2배씩 많다. 전구가 모두 2047개라면 줄은 몇 개인가?",
        "hint": "전체 합을 2배 한 뒤 원래 합을 빼면 연속된 거듭제곱이 소거된다.",
        "working": "1. 줄 수를 양의 정수 n이라 하면 전체 전구 수는 S=1+2+2²+…+2ⁿ⁻¹이다.\n2. 양변을 2배 하면 2S=2+2²+…+2ⁿ이다. 2S−S를 계산하면 S=2ⁿ−1이다.\n3. 2047=2ⁿ−1이므로 2ⁿ=2048=2¹¹이고, 따라서 n=11이다.\n4. 2의 거듭제곱은 지수가 커질수록 커지므로 이 n은 유일하다."
      },
      "en": {
        "prompt": "A display has several rows of lamps. The first row has 1 lamp, and each following row has twice as many lamps as the previous row. If the display has 2047 lamps in total, how many rows are there?",
        "hint": "Double the total and subtract the original total so consecutive powers cancel.",
        "working": "1. Let n be the positive integer number of rows. The total is S=1+2+2²+…+2ⁿ⁻¹.\n2. Doubling gives 2S=2+2²+…+2ⁿ. Subtracting S from 2S leaves S=2ⁿ−1.\n3. Since 2047=2ⁿ−1, we have 2ⁿ=2048=2¹¹, so n=11.\n4. Powers of 2 increase strictly with the exponent, so this value of n is unique."
      },
      "zh-Hans": {
        "prompt": "展览装置有若干排灯。第一排有1盏灯，此后每一排的灯数都是上一排的2倍。若所有灯共2047盏，求排数。",
        "hint": "把总数加倍后减去原总数，连续的幂就会消去。",
        "working": "1. 设排数为正整数n，则灯的总数为S=1+2+2²+…+2ⁿ⁻¹。\n2. 两边加倍得2S=2+2²+…+2ⁿ。用2S减去S，得到S=2ⁿ−1。\n3. 因为2047=2ⁿ−1，所以2ⁿ=2048=2¹¹，从而n=11。\n4. 2的幂随指数严格递增，因此n=11是唯一可能的排数。"
      }
    }
  },
  {
    "number": 6,
    "answer": "180",
    "tags": [
      "factor-counting",
      "prime-factorization",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "보관함 번호로 쓸 양의 정수 N은 30의 배수이고 양의 약수가 정확히 18개이다. 조건을 만족하는 N의 최솟값은 얼마인가?",
        "hint": "소인수분해에서 각 지수가 약수 개수에 주는 인자를 살펴보세요.",
        "working": "1. 30의 배수이므로 N은 소인수 2, 3, 5를 모두 가진다. 소인수분해의 지수들이 e₁, e₂, …라면 양의 약수의 개수는 (e₁+1)(e₂+1)…=18이다.\n2. 소인수가 적어도 세 개이고 각 인자는 2 이상이다. 18=2×3×3이므로 가능한 인자는 정확히 2, 3, 3이며, 소인수는 2, 3, 5이다. 따라서 지수는 1, 2, 2이다.\n3. 가장 작은 수를 만들려면 큰 지수를 작은 소수에 붙여야 한다. 따라서 N=2²×3²×5=180이다.\n4. 180은 30의 배수이고 약수의 개수는 3×3×2=18이다. 18을 네 개 이상의 2 이상인 인자의 곱으로 나타낼 수 없으므로 다른 경우는 없다."
      },
      "en": {
        "prompt": "A positive integer N used as a locker number is divisible by 30 and has exactly 18 positive divisors. What is the least possible value of N?",
        "hint": "Consider the factors contributed by the prime exponents in the divisor count.",
        "working": "1. Since 30 divides N, its prime factorization includes 2, 3, and 5. If its prime exponents are e₁, e₂, …, its number of positive divisors is (e₁+1)(e₂+1)…=18.\n2. There are at least three distinct prime factors, and each contributes a factor of at least 2. Since 18=2×3×3, the only possible factors are exactly 2, 3, and 3. Thus the primes are 2, 3, and 5, with exponents 1, 2, and 2.\n3. To make N as small as possible, assign the larger exponents to the smaller primes. Hence N=2²×3²×5=180.\n4. This number is divisible by 30 and has 3×3×2=18 positive divisors. Since 18 cannot be written as a product of four or more integers each at least 2, there are no other cases."
      },
      "zh-Hans": {
        "prompt": "一个用作储物柜编号的正整数N是30的倍数，并且恰有18个正因数。N的最小可能值是多少？",
        "hint": "看看素因数分解中的各个指数会给因数个数贡献什么因子。",
        "working": "1. 因为30整除N，N的素因数分解中含有2、3、5。若各素因数的指数为e₁、e₂、……，则正因数个数为(e₁+1)(e₂+1)……=18。\n2. N至少有三个不同的素因数，且每个指数至少贡献一个大于等于2的因子。由于18=2×3×3，只能恰有三个因子2、3、3。因此素因数为2、3、5，指数为1、2、2。\n3. 要使N最小，应把较大的指数分配给较小的素数，所以N=2²×3²×5=180。\n4. 180能被30整除，且有3×3×2=18个正因数。18不能写成四个或更多个大于等于2的整数的乘积，因此没有其他情况。"
      }
    }
  },
  {
    "number": 7,
    "answer": "8",
    "tags": [
      "fraction",
      "divisibility",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "1 이상 71 이하의 각 정수 k에 대해 분수 k/72를 기약분수로 나타낸다. 이때 분모가 6의 배수이지만 12의 배수는 아닌 분수는 몇 개인가?",
        "hint": "먼저 약분한 뒤 나올 수 있는 분모를 분류하세요.",
        "working": "1. k/72를 기약분수 p/q로 쓰면 q는 72의 약수이다. 반대로 q가 72의 약수이고 1≤p<q인 기약분수 p/q는 k=72p/q에 대응하며, 이 k는 1부터 71 사이의 정수이다. 따라서 이 방식으로 모든 분수를 빠짐없이 셀 수 있다.\n2. 72=2³×3²이다. q가 6의 배수이면 2와 3을 모두 인수로 가지며, 12의 배수는 아니므로 2의 지수는 1이어야 한다. 3의 지수는 1 또는 2이므로 q는 6 또는 18이다.\n3. 분모가 6일 때 서로소인 분자는 1, 5이다. 분모가 18일 때는 1, 5, 7, 11, 13, 17이다. 따라서 모두 2+6=8개이다."
      },
      "en": {
        "prompt": "For each integer k from 1 through 71, write k/72 in lowest terms. How many of the resulting fractions have a denominator divisible by 6 but not by 12?",
        "hint": "First classify the denominators that can appear after reducing.",
        "working": "1. Write k/72 in lowest terms as p/q. Then q divides 72. Conversely, any reduced p/q with q dividing 72 and 1≤p<q comes from the integer k=72p/q, which lies from 1 through 71. This accounts for every fraction exactly once.\n2. Since 72=2³×3², a qualifying q must contain both 2 and 3. It is not divisible by 12, so the exponent of 2 in q must be exactly 1. The exponent of 3 can be 1 or 2, giving q=6 or q=18.\n3. For q=6, the numerators relatively prime to q are 1 and 5. For q=18, they are 1, 5, 7, 11, 13, and 17. Thus there are 2+6=8 fractions."
      },
      "zh-Hans": {
        "prompt": "对1到71之间的每个整数k，把分数k/72约成最简分数。所得分数中，分母是6的倍数但不是12的倍数的有多少个？",
        "hint": "先分类约分后可能出现的分母。",
        "working": "1. 把k/72约成最简分数p/q，则q是72的因数。反过来，若p/q是最简分数、q整除72且1≤p<q，那么k=72p/q是1到71之间的整数。因此这样列出的分数恰好覆盖所有情况。\n2. 因为72=2³×3²，符合条件的q必须含有因数2和3；又因为12不整除q，q中2的指数只能是1。3的指数可以是1或2，所以q=6或18。\n3. 分母为6时，与6互质的分子是1、5；分母为18时，与18互质的分子是1、5、7、11、13、17。因此共有2+6=8个分数。"
      }
    }
  },
  {
    "number": 8,
    "answer": "7",
    "tags": [
      "prime-factorization",
      "difference-of-squares"
    ],
    "version": {
      "ko": {
        "prompt": "x와 y가 양의 정수이고 x>y일 때, x²−y²=2025를 만족하는 순서쌍 (x,y)는 몇 개인가?",
        "hint": "u=x−y, v=x+y로 놓고 uv를 살펴보세요.",
        "working": "1. u=x−y, v=x+y로 놓으면 uv=2025이고 0<u<v이다. 반대로 이런 인수쌍에서 x=(u+v)/2, y=(v−u)/2를 얻는다.\n2. 2025=3⁴×5²=45²이다. 2025의 45보다 작은 양의 약수는 1, 3, 5, 9, 15, 25, 27의 7개이다.\n3. 각 약수 u<45는 유일한 인수쌍 (u, 2025/u)를 만들고, 두 인수는 모두 홀수이므로 이 인수쌍에서 x와 y는 양의 정수가 된다. 역으로 모든 (x,y)는 이런 인수쌍을 만들므로 순서쌍은 7개이다."
      },
      "en": {
        "prompt": "How many ordered pairs of positive integers (x, y) with x>y satisfy x²−y²=2025?",
        "hint": "Set u=x−y and v=x+y, then examine the product uv.",
        "working": "1. Set u=x−y and v=x+y. Then uv=2025 and 0<u<v. Conversely, such a factor pair gives x=(u+v)/2 and y=(v−u)/2.\n2. The prime factorization is 2025=3⁴×5²=45². Its positive divisors below 45 are 1, 3, 5, 9, 15, 25, and 27, so there are 7.\n3. Each divisor u<45 gives one factor pair (u, 2025/u). Both factors are odd, so the formulas in step 1 give positive integers x and y. Every eligible (x, y) gives one of these factor pairs, so there are 7 ordered pairs."
      },
      "zh-Hans": {
        "prompt": "有多少个正整数有序对(x，y)满足x>y且x²−y²=2025？",
        "hint": "令u=x−y、v=x+y，再考察乘积uv。",
        "working": "1. 令u=x−y、v=x+y，则uv=2025且0<u<v。反过来，这样的因数对可得到x=(u+v)/2、y=(v−u)/2。\n2. 2025=3⁴×5²=45²。2025小于45的正因数是1、3、5、9、15、25、27，共7个。\n3. 每个小于45的因数u都唯一对应因数对(u，2025/u)。两个因数都是奇数，所以由第一步的式子得到的x、y都是正整数。每个符合条件的(x，y)也对应其中一个因数对，因此共有7个有序对。"
      }
    }
  },
  {
    "number": 9,
    "answer": "1/4",
    "tags": [
      "weighted-mean",
      "ratio-and-proportion",
      "fraction",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "한 주전자에 시럽과 물의 부피의 비가 1:2인 음료가 3/4리터 들어 있다. 시럽만 더 넣어 시럽과 물의 부피의 비를 1:1로 만들려면 시럽을 몇 리터 더 넣어야 하는가?",
        "hint": "비를 각 음료에서 시럽이 차지하는 분수로 바꾼 뒤, 추가량을 x로 두세요.",
        "working": "1. 처음 음료에서 시럽이 차지하는 분수는 1/3이므로 시럽은 (3/4)×(1/3)=1/4리터이다. 목표 비 1:1은 최종 시럽의 분수가 1/2임을 뜻한다.\n2. 순수한 시럽 x리터를 더한다고 하자. 처음 음료와 순수한 시럽의 시럽 비율을 부피로 가중한 평균이 최종 비율이므로 (1/4+x)/(3/4+x)=1/2이다.\n3. 양변을 정리하면 2(1/4+x)=3/4+x이므로 x=1/4이다.\n4. 이때 시럽은 1/2리터, 물은 1/2리터이므로 비가 1:1이다. 일차방정식의 해가 하나뿐이므로 답은 1/4리터이다."
      },
      "en": {
        "prompt": "A pitcher contains 3/4 liter of a drink in which the volume ratio of syrup to water is 1:2. How many liters of pure syrup must be added to make the syrup-to-water ratio 1:1?",
        "hint": "Convert each ratio to a syrup fraction, then let x be the amount added.",
        "working": "1. Syrup makes up 1/3 of the original drink, so it contains (3/4)×(1/3)=1/4 liter of syrup. A final syrup-to-water ratio of 1:1 means syrup is 1/2 of the final mixture.\n2. Let x be the liters of pure syrup added. The final syrup fraction is the volume-weighted mean of the original fraction and the pure syrup fraction, so (1/4+x)/(3/4+x)=1/2.\n3. Solving gives 2(1/4+x)=3/4+x, hence x=1/4.\n4. The resulting mixture has 1/2 liter each of syrup and water, so its ratio is 1:1. The linear equation has only one solution, giving 1/4 liter."
      },
      "zh-Hans": {
        "prompt": "一个壶里有3/4升饮料，糖浆与水的体积比为1:2。要加入多少升纯糖浆，才能使糖浆与水的体积比变为1:1？",
        "hint": "先把各个体积比换成糖浆所占的分数，再设加入量为x。",
        "working": "1. 原饮料中糖浆占1/3，所以其中有(3/4)×(1/3)=1/4升糖浆。最终糖浆与水的体积比为1:1，表示糖浆占最终混合物的1/2。\n2. 设加入x升纯糖浆。最终糖浆所占的分数是原饮料与纯糖浆按体积加权的平均，因此(1/4+x)/(3/4+x)=1/2。\n3. 解得2(1/4+x)=3/4+x，所以x=1/4。\n4. 此时糖浆和水各有1/2升，体积比确为1:1。这个一次方程只有一个解，因此需加入1/4升。"
      }
    }
  },
  {
    "number": 10,
    "answer": "23",
    "tags": [
      "logical-deduction",
      "prime",
      "perfect-square"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 세 소수 p<q<r의 합은 28이다. pq+pr+qr이 완전제곱수일 때 r의 값은 얼마인가?",
        "hint": "합의 홀짝성으로 짝수 소수를 정한 뒤 나머지 두 소수의 경우를 모두 살펴보세요.",
        "working": "1. 세 소수가 모두 홀수이면 합이 홀수이므로, 하나는 짝수 소수여야 한다. 짝수 소수는 2뿐이고 서로 다르므로 p=2이다.\n2. 따라서 q+r=26이다. q<r이므로 q는 13보다 작은 홀수 소수 3, 5, 7, 11 중 하나이다. 각각 r은 23, 21, 19, 15이므로 소수인 쌍은 (q,r)=(3,23), (7,19)뿐이다.\n3. (2,3,23)이면 pq+pr+qr=6+46+69=121=11²이다. (2,7,19)이면 값은 14+38+133=185이고, 13²=169<185<196=14²이므로 완전제곱수가 아니다.\n4. 첫 번째 경우만 조건을 만족하므로 r=23이다."
      },
      "en": {
        "prompt": "Three distinct primes p<q<r have sum 28. If pq+pr+qr is a perfect square, what is r?",
        "hint": "Use the parity of the sum to identify the even prime, then check every possible pair of remaining primes.",
        "working": "1. If all three primes were odd, their sum would be odd. Thus one must be the even prime 2; since the primes are distinct, p=2.\n2. Then q+r=26. Since q<r, q must be one of the odd primes below 13: 3, 5, 7, or 11. The corresponding values of r are 23, 21, 19, and 15, so the only prime pairs are (q,r)=(3,23) and (7,19).\n3. For (2,3,23), pq+pr+qr=6+46+69=121=11². For (2,7,19), the value is 14+38+133=185, which is not a square because 13²=169<185<196=14².\n4. Only the first case satisfies the condition, so r=23."
      },
      "zh-Hans": {
        "prompt": "三个互不相同的素数p<q<r之和为28。若pq+pr+qr是完全平方数，r是多少？",
        "hint": "先利用和的奇偶性确定偶素数，再检查其余两个素数的所有可能。",
        "working": "1. 若三个素数都是奇数，它们的和就是奇数。因此其中一个必须是偶素数2；又因为三个素数互不相同，所以p=2。\n2. 于是q+r=26。由于q<r，q只能是小于13的奇素数3、5、7或11。对应的r分别为23、21、19、15，因此只有(q，r)=(3，23)和(7，19)都是素数对。\n3. 当(p，q，r)=(2，3，23)时，pq+pr+qr=6+46+69=121=11²。当(p，q，r)=(2，7，19)时，该值为14+38+133=185；因为13²=169<185<196=14²，所以它不是完全平方数。\n4. 只有第一种情况符合条件，因此r=23。"
      }
    }
  },
  {
    "number": 11,
    "answer": "18",
    "tags": [
      "area-decomposition",
      "regular-polygon",
      "circle-area"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 6인 원형 조명판에 원에 내접하는 정십팔각형을 그리고, 정십팔각형의 각 꼭짓점과 원의 중심을 연결해 원판을 18개의 부채꼴로 나눈다. 임의의 한 부채꼴을 1번으로 정하고 시계 방향으로 차례로 번호를 붙인다. 번호가 2 또는 3으로 나누어떨어지되 둘 다로는 나누어떨어지지 않는 부채꼴만 켜진다. 켜진 부채꼴 전체 넓이에서 π의 계수를 구하여라.",
        "hint": "2의 배수인 번호와 3의 배수인 번호를 겹치는 경우를 고려해 세어 보세요.",
        "working": "1. 원의 넓이는 36π이고, 정십팔각형의 중심각들은 같으므로 각 부채꼴의 넓이는 36π를 18로 나눈 2π이다.\n2. 1부터 18까지 짝수인 번호는 9개, 3의 배수인 번호는 6개, 6의 배수인 번호는 3개이다.\n3. 정확히 둘 중 한 조건만 만족하는 번호는 (9−3)+(6−3)=9개이다. 이 두 경우는 각각 짝수이면서 3의 배수는 아닌 경우, 3의 배수이면서 홀수인 경우이므로 다른 경우는 없다.\n4. 켜진 부채꼴의 전체 넓이는 9×2π=18π이므로 π의 계수는 18이다."
      },
      "en": {
        "prompt": "A circular lamp of radius 6 is divided into 18 sectors by joining its center to the vertices of an inscribed regular 18-gon. Label the sectors consecutively from 1 to 18 clockwise, starting with any sector. A sector lights up if its label is divisible by 2 or by 3, but not by both. Find the coefficient of π in the total area of the lit sectors.",
        "hint": "Count the multiples of 2 and 3, accounting for the labels that meet both conditions.",
        "working": "1. The disk has area 36π. The regular 18-gon gives 18 equal central sectors, so each sector has area 2π.\n2. From 1 to 18, there are 9 multiples of 2, 6 multiples of 3, and 3 multiples of both (the multiples of 6).\n3. Exactly one condition holds for (9−3)+(6−3)=9 labels: even but not divisible by 3, or divisible by 3 but odd. These cases cover every lit sector without overlap.\n4. The lit area is 9×2π=18π, so the coefficient of π is 18."
      },
      "zh-Hans": {
        "prompt": "一个半径为6的圆形灯盘内接一个正十八边形，并将圆心与正十八边形的各顶点相连，把灯盘分成18个扇形。从任意一个扇形开始，按顺时针依次编号为1至18。编号能被2或3整除、但不能同时被2和3整除的扇形会亮起。求所有亮起扇形的总面积中π的系数。",
        "hint": "分别数出2的倍数和3的倍数，并处理同时满足两种条件的编号。",
        "working": "1. 圆盘面积为36π。正十八边形对应的18个圆心角相等，所以每个扇形面积为36π除以18，即2π。\n2. 1至18中，2的倍数有9个，3的倍数有6个，同时为两者倍数（即6的倍数）有3个。\n3. 恰好满足一个条件的编号共有(9−3)+(6−3)=9个，分别是非3的倍数的偶数，以及奇数的3的倍数；这两类包含所有亮起的扇形且互不重叠。\n4. 亮起扇形的总面积为9×2π=18π，因此π的系数是18。"
      }
    }
  },
  {
    "number": 12,
    "answer": "1013",
    "tags": [
      "algebraic-manipulation",
      "diophantine-equation"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 x와 y가 xy+x+y=2025를 만족한다. x+y의 값을 구하여라.",
        "hint": "좌변을 하나의 곱으로 묶어 보세요.",
        "working": "1. xy+x+y=2025에 1을 더하면 (x+1)(y+1)=2026이다.\n2. 2026=2×1013이고, 1013의 제곱근은 32보다 작다. 1013은 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31 중 어느 것으로도 나누어떨어지지 않으므로 소수이다.\n3. x와 y가 양수이므로 x+1과 y+1은 모두 1보다 크다. 따라서 두 수는 2와 1013이며, 두 순서가 모두 가능하다.\n4. 그러므로 x+y=(x+1)+(y+1)−2=2+1013−2=1013이다."
      },
      "en": {
        "prompt": "Positive integers x and y satisfy xy+x+y=2025. Find x+y.",
        "hint": "Rewrite the left side as a product.",
        "working": "1. Adding 1 to xy+x+y=2025 gives (x+1)(y+1)=2026.\n2. We have 2026=2×1013. Since the square root of 1013 is less than 32, checking the primes 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, and 31 shows that 1013 is prime.\n3. Because x and y are positive, both factors x+1 and y+1 exceed 1. Thus they must be 2 and 1013, in either order.\n4. Therefore x+y=(x+1)+(y+1)−2=2+1013−2=1013."
      },
      "zh-Hans": {
        "prompt": "正整数x和y满足xy+x+y=2025。求x+y。",
        "hint": "试着把左边改写成一个乘积。",
        "working": "1. 在xy+x+y=2025两边加1，得(x+1)(y+1)=2026。\n2. 2026=2×1013。因为1013的平方根小于32，检查素数2、3、5、7、11、13、17、19、23、29和31可知，1013是素数。\n3. x和y都是正整数，所以因数x+1和y+1都大于1。因此这两个因数只能是2和1013，顺序可以互换。\n4. 所以x+y=(x+1)+(y+1)−2=2+1013−2=1013。"
      }
    }
  },
  {
    "number": 13,
    "answer": "18",
    "tags": [
      "similarity",
      "triangle-area",
      "square-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "꼭짓점이 차례로 A, B, C, D인 정사각형 ABCD의 한 변의 길이는 12이다. 점 E는 선분 AB 위에 있고 AE=4이다. 선분 DE와 대각선 AC의 교점을 Q라 할 때, 삼각형 ADQ의 넓이를 구하여라.",
        "hint": "먼저 Q를 포함하는 두 삼각형의 닮음비를 구해 보세요.",
        "working": "1. DC와 EA는 평행하므로 ∠DCQ=∠EAQ이고, ∠DQC와 ∠EQA는 맞꼭지각이다. 따라서 삼각형 DCQ와 삼각형 EAQ는 닮음이다.\n2. 대응하는 변의 비에서 CQ/AQ=DC/EA=12/4=3이다. 따라서 AC=4AQ이고 AQ/AC=1/4이다.\n3. 삼각형 ADQ와 삼각형 ADC는 밑변이 같은 직선 AC 위에 있고 D에서 AC에 내린 높이가 같다. 그러므로 넓이의 비는 AQ/AC=1/4이다.\n4. 삼각형 ADC의 넓이는 12×12÷2=72이므로, 삼각형 ADQ의 넓이는 72÷4=18이다."
      },
      "en": {
        "prompt": "Square ABCD has its vertices in order and has side length 12. Point E lies on segment AB, with AE=4. Segment DE meets diagonal AC at Q. Find the area of triangle ADQ.",
        "hint": "First find the similarity ratio of the two triangles that contain Q.",
        "working": "1. Since DC is parallel to EA, ∠DCQ=∠EAQ. Also, ∠DQC and ∠EQA are vertical angles, so triangles DCQ and EAQ are similar.\n2. Corresponding sides give CQ/AQ=DC/EA=12/4=3. Thus AC=4AQ, so AQ/AC=1/4.\n3. Triangles ADQ and ADC have bases AQ and AC on the same line and the same altitude from D. Their area ratio is therefore AQ/AC=1/4.\n4. The area of triangle ADC is 12×12÷2=72, so the area of triangle ADQ is 72÷4=18."
      },
      "zh-Hans": {
        "prompt": "正方形ABCD的顶点按顺序排列，边长为12。点E在线段AB上，且AE=4。线段DE与对角线AC交于Q。求三角形ADQ的面积。",
        "hint": "先求包含Q的那两个三角形的相似比。",
        "working": "1. 因为DC平行于EA，所以∠DCQ=∠EAQ；∠DQC和∠EQA是对顶角。因此三角形DCQ与三角形EAQ相似。\n2. 对应边之比给出CQ/AQ=DC/EA=12/4=3。因此AC=4AQ，AQ/AC=1/4。\n3. 三角形ADQ和三角形ADC的底边AQ、AC在同一直线上，且从D向直线AC作出的高相同，所以面积之比为AQ/AC=1/4。\n4. 三角形ADC的面积为12×12÷2=72，因此三角形ADQ的面积为72÷4=18。"
      }
    }
  },
  {
    "number": 14,
    "answer": "5/12",
    "tags": [
      "dice-probability",
      "complementary-probability",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 구별되는 공정한 정육면체 주사위 두 개를 한 번씩 던진다. 두 눈의 곱이 6의 배수일 확률을 구하여라.",
        "hint": "곱이 6의 배수가 아닌 경우를 나누어 세고, 겹치는 경우를 빼세요.",
        "working": "1. 구별되는 두 주사위의 순서 있는 결과는 모두 36개이고, 각 결과의 확률은 같다.\n2. 곱이 6의 배수가 아니려면 2의 인수가 없거나 3의 인수가 없어야 한다. 2의 인수가 없는 경우는 두 눈이 모두 홀수인 경우로 3×3=9개이다.\n3. 3의 인수가 없는 경우에는 각 눈이 1, 2, 4, 5 중 하나이므로 4×4=16개이다. 두 경우에 모두 포함된 결과는 두 눈이 모두 1 또는 5인 경우로 2×2=4개이다.\n4. 곱이 6의 배수가 아닌 결과는 9+16−4=21개이다. 두 조건 중 하나라도 빠지는 경우를 모두 세었으므로 다른 실패 경우는 없다.\n5. 따라서 원하는 확률은 (36−21)/36=15/36=5/12이다."
      },
      "en": {
        "prompt": "Two distinguishable fair six-sided dice are rolled once. Find the probability that the product of the two numbers rolled is divisible by 6.",
        "hint": "Count the outcomes where the product is not divisible by 6, subtracting the overlap.",
        "working": "1. There are 36 equally likely ordered outcomes for the two dice.\n2. A product is not divisible by 6 if it lacks a factor of 2 or lacks a factor of 3. To lack a factor of 2, both rolls must be odd, giving 3×3=9 outcomes.\n3. To lack a factor of 3, each roll must be 1, 2, 4, or 5, giving 4×4=16 outcomes. The overlap consists of rolls where both dice show 1 or 5, giving 2×2=4 outcomes.\n4. The number of outcomes where the product is not divisible by 6 is 9+16−4=21. These cases cover every way at least one required factor can be missing.\n5. The desired probability is (36−21)/36=15/36=5/12."
      },
      "zh-Hans": {
        "prompt": "掷两枚可区分的公平六面骰子各一次。求两个点数的乘积能被6整除的概率。",
        "hint": "先数乘积不能被6整除的结果，并减去重复计算的部分。",
        "working": "1. 两枚骰子共有36种等可能的有序结果。\n2. 乘积不能被6整除，意味着乘积缺少因数2或缺少因数3。缺少因数2时，两枚骰子的点数都为奇数，共3×3=9种结果。\n3. 缺少因数3时，每枚骰子的点数只能是1、2、4、5，共4×4=16种结果。两类重复的结果是两枚骰子的点数都为1或5，共2×2=4种。\n4. 乘积不能被6整除的结果共有9+16−4=21种。这些情况涵盖了缺少任一必要因数的所有结果。\n5. 所求概率为(36−21)/36=15/36=5/12。"
      }
    }
  },
  {
    "number": 15,
    "answer": "1800/49",
    "tags": [
      "square-geometry",
      "congruence-geometry",
      "similarity",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "꼭짓점이 차례로 A, B, C, D인 정사각형 ABCD의 한 변의 길이는 15이다. 점 E는 선분 AB 위에, 점 F는 선분 AD 위에 있고 AE=AF=6이다. 선분 DE와 BF의 교점을 P라 할 때, AP의 제곱을 구하여라.",
        "hint": "대각선 AC에 대한 대칭을 이용한 뒤, 닮은 삼각형을 비교하세요.",
        "working": "1. 대각선 AC는 정사각형의 대칭축이다. 이 대칭은 D를 B로, AE=AF이므로 E를 F로 옮기며, 선분 DE를 선분 BF로 옮긴다. D와 E는 AC의 서로 반대쪽에 있으므로 DE는 AC와 만나며, 그 교점은 대칭으로 고정된다. 따라서 P는 AC 위에 있다.\n2. ∠DCP=∠EAP=45°이고, ∠DPC와 ∠EPA는 맞꼭지각이므로 삼각형 DCP와 삼각형 EAP는 닮음이다. 따라서 CP/AP=DC/EA=15/6=5/2이다.\n3. P는 선분 AC 위에 있으므로 AC=AP+CP이다. 따라서 AC/AP=1+5/2=7/2이고, AP=(2/7)AC이다.\n4. 피타고라스 정리에 따라 AC²=15²+15²=450이다. 그러므로 AP²=(2/7)²×450=1800/49이다."
      },
      "en": {
        "prompt": "Square ABCD has its vertices in order and has side length 15. Point E lies on segment AB, and point F lies on segment AD, with AE=AF=6. Segments DE and BF meet at P. Find the square of AP.",
        "hint": "Use the symmetry across diagonal AC, then compare similar triangles.",
        "working": "1. Diagonal AC is an axis of symmetry of the square. This reflection maps D to B and E to F because AE=AF, so it maps segment DE to segment BF. Since D and E lie on opposite sides of AC, DE meets AC; that intersection is fixed by the reflection. Hence P lies on AC.\n2. We have ∠DCP=∠EAP=45°, and ∠DPC and ∠EPA are vertical angles. Thus triangles DCP and EAP are similar, giving CP/AP=DC/EA=15/6=5/2.\n3. Since P lies on segment AC, AC=AP+CP. Therefore AC/AP=1+5/2=7/2, so AP=(2/7)AC.\n4. By the Pythagorean theorem, AC²=15²+15²=450. Hence AP²=(2/7)²×450=1800/49."
      },
      "zh-Hans": {
        "prompt": "正方形ABCD的顶点按顺序排列，边长为15。点E在线段AB上，点F在线段AD上，且AE=AF=6。线段DE与BF交于P。求AP的平方。",
        "hint": "先利用对角线AC的对称性，再比较相似三角形。",
        "working": "1. 对角线AC是正方形的对称轴。因为AE=AF，此反射把D映到B、把E映到F，因此线段DE映到线段BF。D和E在AC的两侧，所以DE与AC相交；这个交点在反射下保持不动。因此P在AC上。\n2. ∠DCP=∠EAP=45°，且∠DPC和∠EPA是对顶角，所以三角形DCP与三角形EAP相似。于是CP/AP=DC/EA=15/6=5/2。\n3. P在线段AC上，所以AC=AP+CP。因此AC/AP=1+5/2=7/2，故AP=(2/7)AC。\n4. 根据勾股定理，AC²=15²+15²=450。因此AP²=(2/7)²×450=1800/49。"
      }
    }
  },
  {
    "number": 16,
    "answer": "10/3",
    "tags": [
      "expected-value",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 4까지 번호가 하나씩 적힌 타일 4개 중 서로 다른 두 개를 무작위로 뽑는다. 두 번호 차의 절댓값의 제곱만큼 점수를 얻을 때, 점수의 기댓값은 얼마인가?",
        "hint": "두 번호의 차에 따라 경우를 나누어라.",
        "working": "1. 가능한 타일 쌍은 모두 같은 확률이며, 모두 6쌍이다.\n2. 차가 1인 쌍은 3개, 차가 2인 쌍은 2개, 차가 3인 쌍은 1개다. 가능한 차는 이 세 경우뿐이고, 점수는 각각 1, 4, 9점이다.\n3. 기댓값은 (3×1+2×4+1×9)/6=20/6=10/3점이다."
      },
      "en": {
        "prompt": "Four tiles are numbered 1 through 4, one number per tile. Two different tiles are chosen at random. The score is the square of the absolute difference between their numbers. What is the expected score?",
        "hint": "Group the pairs by the difference between their numbers.",
        "working": "1. Each of the six possible pairs of tiles is equally likely.\n2. A difference of 1 occurs in 3 pairs, a difference of 2 in 2 pairs, and a difference of 3 in 1 pair. These are all possible differences, and the corresponding scores are 1, 4, and 9.\n3. The expected score is (3×1+2×4+1×9)/6=20/6=10/3."
      },
      "zh-Hans": {
        "prompt": "有4块牌，分别写着1、2、3、4。随机抽出两块不同的牌，所得分数等于两个号码之差的绝对值的平方。分数的期望是多少？",
        "hint": "按两个号码之差分类。",
        "working": "1. 六种可能的牌对出现的概率都相同。\n2. 号码差为1的牌对有3种，差为2的有2种，差为3的有1种。这些涵盖了所有可能的号码差，对应的分数分别为1、4、9。\n3. 期望分数为 (3×1+2×4+1×9)/6=20/6=10/3。"
      }
    }
  },
  {
    "number": 17,
    "answer": "1/2",
    "tags": [
      "transformation",
      "slope",
      "trigonometric-identity"
    ],
    "version": {
      "ko": {
        "prompt": "원점을 시작점으로 하는 제1사분면의 반직선 L을 같은 예각만큼 시계 방향과 반시계 방향으로 회전시킨다. 두 회전상의 반직선은 모두 제1사분면에 있고, 기울기는 각각 1과 1/7이다. L은 두 상 사이에 있다. L의 기울기를 구하여라.",
        "hint": "원래 반직선의 방향각이 두 상의 방향각의 이등분각임을 이용하라.",
        "working": "1. 두 회전상의 방향각을 α, β라 하고 원래 반직선의 방향각을 γ라 하자. 같은 각도만큼 반대 방향으로 회전했으므로 γ=(α+β)/2이고, tanα=1, tanβ=1/7이다.\n2. α+β<90°이므로 탄젠트 덧셈 공식에 따라 tan(2γ)=(1+1/7)/(1−1/7)=4/3이다.\n3. m=tanγ라 두면 배각 공식으로 2m/(1−m²)=4/3이므로 2m²+3m−2=0이다.\n4. (2m−1)(m+2)=0이다. L은 제1사분면에 있어 m>0이므로 가능한 해는 m=1/2뿐이다."
      },
      "en": {
        "prompt": "A ray L from the origin in the first quadrant is rotated by the same acute angle clockwise and counterclockwise. Both image rays remain in the first quadrant, their slopes are 1 and 1/7, and L lies between them. Find the slope of L.",
        "hint": "The original ray bisects the angle between its two images.",
        "working": "1. Let the direction angles of the image rays be α and β, and let the original direction angle be γ. The equal rotations in opposite directions give γ=(α+β)/2, with tanα=1 and tanβ=1/7.\n2. Since α+β<90°, the tangent addition identity gives tan(2γ)=(1+1/7)/(1−1/7)=4/3.\n3. Let m=tanγ. The double-angle identity gives 2m/(1−m²)=4/3, so 2m²+3m−2=0.\n4. Factoring gives (2m−1)(m+2)=0. Since L is in the first quadrant, m>0, so the only possible slope is m=1/2."
      },
      "zh-Hans": {
        "prompt": "从原点出发的一条第一象限射线 L，分别按同一个锐角顺时针和逆时针旋转。两条像射线仍在第一象限，斜率分别为1和1/7，且 L 位于它们之间。求 L 的斜率。",
        "hint": "利用原射线是两条像射线夹角的平分线。",
        "working": "1. 设两条像射线的方向角为 α、β，原射线的方向角为 γ。由于旋转角相同、方向相反，γ=(α+β)/2，且 tanα=1、tanβ=1/7。\n2. 因为 α+β<90°，由正切和角公式，tan(2γ)=(1+1/7)/(1−1/7)=4/3。\n3. 令 m=tanγ。由正切二倍角公式，2m/(1−m²)=4/3，因此 2m²+3m−2=0。\n4. 因式分解得 (2m−1)(m+2)=0。L 在第一象限，所以 m>0，唯一可能的斜率是 m=1/2。"
      }
    }
  },
  {
    "number": 18,
    "answer": "25",
    "tags": [
      "area-decomposition",
      "transformation",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "정사각형 OABC의 꼭짓점은 둘레를 따라 O, A, B, C 순서로 놓여 있고 한 변의 길이는 5이다. 삼각형 OAC를 점 O를 중심으로 반시계 방향으로 30° 회전시킨다. 원래 삼각형과 회전상의 겹치는 넓이가 k(2−√3) 제곱단위일 때 k를 구하여라.",
        "hint": "겹치는 경계가 바뀌는 곳을 찾고 영역을 두 삼각형으로 나누어라.",
        "working": "1. 원래 삼각형의 방향각 범위는 0°부터 90°이고, 회전상의 범위는 30°부터 120°이므로 겹침은 30°부터 90° 사이에 있다. 60° 반직선에 대한 반사가 두 삼각형을 서로 바꾸므로, 두 빗변은 그 반직선 위의 Q에서 만나고 겹친 영역은 O-P-Q-R이다. P와 R은 각각 30°와 90° 방향에 있다.\n2. 원래 삼각형의 빗변은 좌표로 x+y=5이다. 30° 방향의 P에서 OP(cos30°+sin30°)=5이므로 OP=5(√3−1). 같은 빗변 위의 Q도 60° 방향에 있어 OQ=5(√3−1)이고, 대칭에 의해 OR도 같은 길이다.\n3. 각도 ∠POQ와 ∠QOR는 각각 30°이다. 두 삼각형으로 나누면 겹친 넓이는 2×(1/2)×[5(√3−1)]²×sin30°=25(2−√3)이다.\n4. 따라서 k=25이다."
      },
      "en": {
        "prompt": "The vertices of square OABC occur consecutively around its boundary, and its side length is 5. Triangle OAC is rotated 30° counterclockwise about O. If the area shared by the original and rotated triangles is k(2−√3) square units, find k.",
        "hint": "Locate where the boundary of the overlap switches, then split it into two triangles.",
        "working": "1. The original triangle spans directions 0° to 90°, and its rotated image spans 30° to 120°, so their overlap spans 30° to 90°. Reflection across the 60° ray swaps the triangles, so their hypotenuses meet at Q on that ray and the overlap is quadrilateral O-P-Q-R, with P and R on the 30° and 90° rays.\n2. The original hypotenuse has equation x+y=5. At P, on the 30° ray, OP(cos30°+sin30°)=5, so OP=5(√3−1). The point Q is also on that hypotenuse, on the 60° ray, giving OQ=5(√3−1); symmetry gives the same length for OR.\n3. The angles POQ and QOR are each 30°. Decomposing the overlap into these two triangles gives area 2×(1/2)×[5(√3−1)]²×sin30°=25(2−√3).\n4. Therefore k=25."
      },
      "zh-Hans": {
        "prompt": "正方形 OABC 的顶点沿边界依次为 O、A、B、C，边长为5。将三角形 OAC 绕 O 逆时针旋转30°。若原三角形与旋转后的三角形重叠部分的面积为 k(2−√3) 个平方单位，求 k。",
        "hint": "找出重叠边界的转换点，再把重叠部分分成两个三角形。",
        "working": "1. 原三角形所占的方向角范围为0°到90°，旋转后的三角形为30°到120°，所以重叠部分在30°到90°之间。关于60°射线的反射会互换这两个三角形，因此它们的斜边在该射线上的 Q 点相交，重叠部分是四边形 O-P-Q-R，其中 P、R 分别在30°和90°方向上。\n2. 原三角形的斜边方程为 x+y=5。在30°射线上的 P 满足 OP(cos30°+sin30°)=5，所以 OP=5(√3−1)。Q 也在这条斜边上，且位于60°方向，因此 OQ=5(√3−1)；由对称性，OR 也等于这个长度。\n3. ∠POQ 和 ∠QOR 都是30°。把重叠部分分成这两个三角形，面积为 2×(1/2)×[5(√3−1)]²×sin30°=25(2−√3)。\n4. 因此 k=25。"
      }
    }
  },
  {
    "number": 19,
    "answer": "1",
    "tags": [
      "digits",
      "exponent",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "12자리인 2의 양의 정수 거듭제곱 중 끝 두 자리가 72인 것은 몇 개인가?",
        "hint": "먼저 자릿수 조건으로 가능한 지수를 좁힌 뒤, 끝 두 자리를 확인하라.",
        "working": "1. 12자리 수이려면 100,000,000,000 ≤ 2^n < 1,000,000,000,000이어야 한다. 2^36=68,719,476,736 < 100,000,000,000 < 2^37=137,438,953,472이고, 2^39=549,755,813,888 < 1,000,000,000,000 < 2^40=1,099,511,627,776이다. 거듭제곱은 증가하므로 가능한 지수는 37, 38, 39뿐이다.\n2. 2^17=131,072이므로 2^17의 끝 두 자리는 72이고, 2^10=1,024이므로 2^20의 끝 두 자리는 24²의 끝 두 자리인 76이다. 따라서 2^37=2^17×2^20의 끝 두 자리는 72×76의 끝 두 자리인 72이다.\n3. 2^38과 2^39의 끝 두 자리는 차례로 144의 끝 두 자리인 44, 88이다. 따라서 조건을 만족하는 수는 2^37 하나뿐이고, 개수는 1이다."
      },
      "en": {
        "prompt": "How many 12-digit positive integer powers of 2 have 72 as their last two digits?",
        "hint": "Use the digit count to narrow the possible exponents before checking the last two digits.",
        "working": "1. A 12-digit number satisfies 100,000,000,000 ≤ 2^n < 1,000,000,000,000. Since 2^36=68,719,476,736 < 100,000,000,000 < 2^37=137,438,953,472 and 2^39=549,755,813,888 < 1,000,000,000,000 < 2^40=1,099,511,627,776, the only possible exponents are 37, 38, and 39.\n2. Since 2^17=131,072, its last two digits are 72. Also 2^10=1,024, so 2^20 has the same last two digits as 24², namely 76. Thus 2^37=2^17×2^20 has last two digits 72×76, which are 72.\n3. Doubling gives last two digits 44 for 2^38 and 88 for 2^39. Exactly one candidate, 2^37, ends in 72, so the count is 1."
      },
      "zh-Hans": {
        "prompt": "在所有有12位的2的正整数次幂中，有多少个数的末两位是72？",
        "hint": "先用位数限制缩小指数范围，再检查末两位。",
        "working": "1. 一个12位数满足 100,000,000,000 ≤ 2^n < 1,000,000,000,000。因为 2^36=68,719,476,736 < 100,000,000,000 < 2^37=137,438,953,472，且 2^39=549,755,813,888 < 1,000,000,000,000 < 2^40=1,099,511,627,776，所以可能的指数只有37、38、39。\n2. 2^17=131,072，末两位是72。又因为 2^10=1,024，2^20 的末两位与 24² 的末两位相同，即76。因此 2^37=2^17×2^20 的末两位与 72×76 的末两位相同，是72。\n3. 连续乘以2可得，2^38 和 2^39 的末两位依次为44和88。三个候选数中只有 2^37 以72结尾，所以共有1个。"
      }
    }
  },
  {
    "number": 20,
    "answer": "39/46",
    "tags": [
      "conditional-probability",
      "dice-probability",
      "casework",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 6면체 주사위 세 개를 던진다. 눈의 합이 짝수이고 적어도 한 개의 주사위가 6을 나타냈다고 할 때, 정확히 한 개의 주사위만 6을 나타낼 조건부확률을 구하여라.",
        "hint": "순서 있는 결과로 세고, 조건을 만족하는 결과를 나온 6의 개수에 따라 나누어라.",
        "working": "1. 주사위의 위치를 구별해 순서 있는 결과를 세면 모든 결과가 같은 확률이다. 대칭성에 따라 6이 나오는 위치를 고르는 방법을 센다.\n2. 정확히 한 개만 6이고 합이 짝수이려면, 나머지 두 눈은 1부터 5까지 중 같은 홀짝이어야 한다. 두 눈의 순서 있는 선택은 3²+2²=13가지이고, 6의 위치는 3가지이므로 유리한 결과는 39가지다.\n3. 조건을 만족하는 전체 결과를 6의 개수로 나눈다. 6이 한 개일 때는 39가지, 두 개일 때는 남은 눈이 2 또는 4여야 하므로 3×2=6가지, 세 개일 때는 1가지다. 이 경우들은 서로 겹치지 않고 조건의 모든 결과를 포함한다.\n4. 따라서 조건부확률은 39/(39+6+1)=39/46이다."
      },
      "en": {
        "prompt": "Three fair six-sided dice are rolled. Given that the sum is even and at least one die shows 6, what is the conditional probability that exactly one die shows 6?",
        "hint": "Count ordered outcomes and split the conditioning event by the number of sixes.",
        "working": "1. Count ordered triples, all of which are equally likely. By symmetry, choose the position or positions occupied by a 6.\n2. For exactly one 6 and an even sum, the other two faces, each from 1 through 5, must have the same parity. They have 3²+2²=13 ordered choices, and the 6 can occupy any of 3 positions, giving 39 favorable outcomes.\n3. Partition the conditioning event by the number of sixes. The one-six case contributes 39 outcomes; with exactly two sixes, the remaining face must be 2 or 4, giving 3×2=6 outcomes; with three sixes, there is 1 outcome. These disjoint cases include every outcome in the conditioning event.\n4. The conditional probability is 39/(39+6+1)=39/46."
      },
      "zh-Hans": {
        "prompt": "掷三颗公平的六面骰子。已知点数和为偶数，且至少有一颗骰子掷出6，求恰有一颗骰子掷出6的条件概率。",
        "hint": "按有序结果计数，并按出现6的颗数分类。",
        "working": "1. 把骰子的位置区分开来，按有序三元组计数；所有结果等可能。利用对称性，分别选择出现6的位置。\n2. 恰有一颗骰子为6且总和为偶数时，另外两颗骰子的点数必须同为奇数或同为偶数。它们有 3²+2²=13 种有序选择，而6可以在3个位置中的任意一个，所以有利结果共39种。\n3. 按6出现的颗数划分条件事件：恰有一个6时有39种；恰有两个6时，剩下的点数必须是2或4，共 3×2=6 种；三个都是6时有1种。这些情况互不重叠，并涵盖了条件事件中的所有结果。\n4. 条件概率为 39/(39+6+1)=39/46。"
      }
    }
  },
  {
    "number": 21,
    "answer": "330",
    "tags": [
      "counting-intersections",
      "regular-polygon",
      "counting-pairs"
    ],
    "version": {
      "ko": {
        "prompt": "정십일각형의 모든 대각선을 그렸다. 내부가 서로 교차하는 대각선의 순서 없는 쌍은 몇 쌍인가? 교차점의 개수가 아니라 대각선 쌍의 개수를 구하여라.",
        "hint": "교차하는 대각선 두 개의 네 끝점을 먼저 골라 보세요.",
        "working": "1. 내부에서 교차하는 두 대각선은 서로 다른 꼭짓점 네 개를 끝점으로 한다.\n2. 꼭짓점 네 개를 둘레를 따라 V₁, V₂, V₃, V₄ 순서로 놓으면, V₁V₃과 V₂V₄가 정확히 한 쌍의 대각선이며 내부에서 교차한다.\n3. 반대로 교차하는 각 대각선 쌍은 그 네 꼭짓점을 유일하게 정한다. 따라서 교차 쌍과 꼭짓점 네 개의 선택은 일대일로 대응한다.\n4. 그러므로 쌍의 수는 11개 중 4개를 고르는 수, 즉 330이다."
      },
      "en": {
        "prompt": "All the diagonals of a regular 11-gon are drawn. How many unordered pairs of diagonals intersect in their interiors? Count pairs of diagonals, not intersection points.",
        "hint": "Start by choosing the four endpoints of a crossing pair.",
        "working": "1. Two diagonals that intersect in their interiors have four distinct endpoints.\n2. List any four chosen vertices in cyclic order as V₁, V₂, V₃, V₄. The segments V₁V₃ and V₂V₄ form exactly one pair of diagonals that cross in their interiors.\n3. Conversely, each crossing pair determines its four endpoints uniquely. Thus crossing pairs correspond one-to-one with choices of four vertices.\n4. The number of pairs is the number of ways to choose 4 of 11 vertices, which is 330."
      },
      "zh-Hans": {
        "prompt": "正十一边形的所有对角线都已画出。有多少对无序的对角线在内部相交？求相交的对角线对数，不是交点数。",
        "hint": "先选出一对相交对角线的四个端点。",
        "working": "1. 两条对角线在内部相交时，它们共有四个不同的端点。\n2. 将任选的四个顶点按圆周顺序记为 V₁、V₂、V₃、V₄，则线段 V₁V₃ 和 V₂V₄ 恰好组成一对在内部相交的对角线。\n3. 反过来，每一对相交的对角线都唯一确定这四个端点。因此，相交的对角线对与选四个顶点一一对应。\n4. 所求为从11个顶点中选4个的方法数，即330。"
      }
    }
  },
  {
    "number": 22,
    "answer": "8911",
    "tags": [
      "modular-arithmetic",
      "summation",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "정수 k가 0부터 2025까지일 때, 3의 k제곱을 11로 나눈 나머지(0부터 10까지)를 모두 더한 값을 구하여라.",
        "hint": "몇 개의 나머지를 구해 짧은 반복 주기를 찾아보세요.",
        "working": "1. k가 0, 1, 2, 3, 4일 때 나머지는 차례로 1, 3, 9, 5, 4이다. 또한 3의 5제곱은 243=22×11+1이므로, 나머지는 5개마다 반복된다.\n2. 한 주기의 나머지 합은 1+3+9+5+4=22이다.\n3. 2026=405×5+1이므로, 405개의 완전한 주기 뒤에 첫 나머지 1이 더 남는다.\n4. 전체 합은 405×22+1=8911이다."
      },
      "en": {
        "prompt": "For each integer k from 0 through 2025, take the remainder from 0 to 10 when 3 to the power k is divided by 11. Find the sum of all these remainders.",
        "hint": "Calculate a few remainders and look for a short repeating block.",
        "working": "1. For k=0, 1, 2, 3, 4, the remainders are 1, 3, 9, 5, 4. Also, 3 to the power 5 is 243=22×11+1, so the remainders repeat every 5 powers.\n2. The sum in one block is 1+3+9+5+4=22.\n3. There are 2026 terms, and 2026=405×5+1. Thus there are 405 full blocks and one extra first remainder, 1.\n4. The total is 405×22+1=8911."
      },
      "zh-Hans": {
        "prompt": "对于从0到2025的每个整数 k，求3的k次方除以11所得的余数（取0到10），再把这些余数全部相加。求这个和。",
        "hint": "先计算几个余数，找出较短的重复周期。",
        "working": "1. 当 k 为0、1、2、3、4时，余数依次为1、3、9、5、4。又因为3的5次方为243=22×11+1，所以余数每5个幂次重复一次。\n2. 一个周期的余数和为1+3+9+5+4=22。\n3. 一共有2026项，而2026=405×5+1。因此有405个完整周期，还剩第一个余数1。\n4. 总和为405×22+1=8911。"
      }
    }
  },
  {
    "number": 23,
    "answer": "23/64",
    "tags": [
      "graph-theory",
      "complementary-probability"
    ],
    "version": {
      "ko": {
        "prompt": "꼭짓점 A, B, C, D가 있는 그래프를 만든다. 가능한 여섯 변을 각각 서로 독립적으로 확률 1/2로 그래프에 포함한다. 그래프에서 세 꼭짓점 사이의 세 변이 모두 있는 삼각형이 적어도 하나 생길 확률을 구하여라.",
        "hint": "삼각형이 없는 경우를 여섯 변의 가능한 조합으로 세고, 여사건을 이용하세요.",
        "working": "1. 가능한 변은 6개이므로 모든 그래프는 2⁶=64개이며 같은 확률을 갖는다. 네 꼭짓점 중 세 꼭짓점을 고르면 가능한 삼각형은 4개다.\n2. 특정 삼각형이 생기려면 변 3개가 정해지고 나머지 3개는 자유이므로 그래프는 8개다. 서로 다른 두 삼각형은 변 하나를 공유하므로 둘 다 생기는 그래프는 2개다.\n3. 세 개 또는 네 개의 삼각형이 동시에 생기는 경우에는 변 6개가 모두 포함되어야 하므로 각각의 교집합은 그래프 1개다. 포함·배제 원리에 따라 삼각형이 없는 그래프는 64−4×8+6×2−4×1+1=41개다.\n4. 따라서 삼각형이 적어도 하나 생길 확률은 여사건을 이용해 1−41/64=23/64이다."
      },
      "en": {
        "prompt": "Construct a graph with labeled vertices A, B, C, and D. Include each of the six possible edges independently with probability 1/2. What is the probability that the graph contains at least one triangle, meaning three vertices with all three edges between them?",
        "hint": "Count graphs with no triangle, then use the complementary probability.",
        "working": "1. There are 2⁶=64 equally likely graphs. The four choices of three vertices give four possible triangle events.\n2. For a specified triangle, its three edges are fixed and the other three are free, giving 8 graphs. Any two distinct triangle events share one edge, so their intersection fixes 5 edges and contains 2 graphs.\n3. Any intersection of three or four triangle events forces all six edges to be present, so each such intersection contains 1 graph. By inclusion-exclusion, the number of graphs with no triangle is 64−4×8+6×2−4×1+1=41.\n4. By complementary probability, the probability of at least one triangle is 1−41/64=23/64."
      },
      "zh-Hans": {
        "prompt": "构造一个顶点标为 A、B、C、D 的图。六条可能的边分别以概率1/2相互独立地加入图中。求图中至少有一个三角形的概率；三角形指三个顶点之间的三条边都存在。",
        "hint": "先数没有三角形的图，再使用对立事件的概率。",
        "working": "1. 共有2⁶=64张等可能的图。任选三个顶点共有4种选择，也就有4个可能的三角形事件。\n2. 指定一个三角形后，它的3条边必须存在，另外3条边可自由选择，因此有8张图。任意两个不同的三角形共用一条边，所以它们同时出现时有5条边被确定，交集中有2张图。\n3. 任取三个或四个三角形事件的交集都会要求六条边全部存在，因此每个这样的交集各有1张图。用容斥原理，没有三角形的图有64−4×8+6×2−4×1+1=41张。\n4. 使用对立事件，至少有一个三角形的概率为1−41/64=23/64。"
      }
    }
  },
  {
    "number": 24,
    "answer": "2",
    "tags": [
      "burnsides-lemma",
      "cube-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "정육면체의 여섯 면 중 정확히 세 면을 빨간색으로, 나머지 세 면을 흰색으로 칠한다. 정육면체를 회전하여 서로 겹칠 수 있는 두 칠하기는 같은 것으로 보며, 거울 반사는 허용하지 않는다. 서로 다른 칠하기는 몇 가지인가?",
        "hint": "각 회전이 고정하는 빨간 면의 선택 수를 세어 평균을 구하세요.",
        "working": "1. 번사이드 보조정리에 따르면 서로 다른 칠하기의 수는 정육면체의 24개 회전 각각이 고정하는 칠하기 수의 평균이다.\n2. 항등 회전은 세 면을 고르는 20가지 칠하기를 모두 고정한다. 마주 보는 면의 중심을 잇는 축을 기준으로 한 180° 회전은 3개이며, 각 회전은 고정된 두 면 중 하나와 맞바뀌는 두 쌍 중 한 쌍을 골라 4가지를 고정한다. 공간 대각선을 축으로 하는 120° 또는 240° 회전은 8개이며, 각 회전은 두 개의 3면 순환 중 하나를 골라 2가지를 고정한다.\n3. 면 중심 축을 기준으로 한 90° 또는 270° 회전 6개는 면 순환의 크기가 1, 1, 4이므로 세 면을 고정할 수 없다. 마주 보는 모서리의 중점을 잇는 축을 기준으로 한 180° 회전 6개는 면을 세 쌍으로 맞바꾸므로 고정하는 세 면 선택이 없다. 이 분류가 24개 회전을 모두 포함한다.\n4. 따라서 평균은 (20+3×4+8×2)÷24=2이다."
      },
      "en": {
        "prompt": "Color exactly three of a cube’s six faces red and the other three white. Two colorings are considered the same if one can be rotated to match the other; reflections are not allowed. How many different colorings are there?",
        "hint": "Count the colorings fixed by each rotation and take the average.",
        "working": "1. Burnside’s lemma says the number of distinct colorings is the average number fixed by each of the cube’s 24 rotations.\n2. The identity fixes all 20 choices of three red faces. There are 3 half-turns about axes through opposite face centers; each fixes 4 choices, obtained by choosing one of the two fixed faces and one of the two swapped pairs. The 8 rotations of 120° or 240° about body diagonals each fix 2 choices, one for each of the two cycles of three faces.\n3. The 6 quarter-turns about face-center axes have face-cycle sizes 1, 1, and 4, so none fixes a set of three faces. The 6 half-turns about axes through opposite edge midpoints swap the faces in three pairs, so none fixes a set of three. These classes account for all 24 rotations.\n4. The average is (20+3×4+8×2)÷24=2."
      },
      "zh-Hans": {
        "prompt": "将立方体的六个面中恰好三个涂成红色，其余三个涂成白色。如果一种涂色可以通过旋转立方体与另一种重合，就视为相同；不允许镜面反射。共有多少种不同的涂色？",
        "hint": "数出每种旋转固定的涂色数，再取平均。",
        "working": "1. 伯恩赛德引理指出，不同涂色的数量等于立方体24种旋转各自固定的涂色数的平均值。\n2. 恒等旋转固定全部20种三面选法。以一对相对面中心的连线为轴的180°旋转有3种；每种固定4种选法，即从两个不动面中选一个，并从两对互换的面中选一对。以体对角线为轴的120°或240°旋转有8种；每种固定2种选法，分别对应两个三面循环中的一个。\n3. 以面中心轴为轴的6种90°或270°旋转，其面循环长度为1、1、4，因此不能固定三个面的集合。以相对两条棱的中点连线为轴的6种180°旋转会把面分成三对互换，因此也不能固定三个面的集合。这些类别合计包含全部24种旋转。\n4. 平均值为(20+3×4+8×2)÷24=2。"
      }
    }
  },
  {
    "number": 25,
    "answer": "4",
    "tags": [
      "similarity",
      "square-geometry",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "정사각형 ABCD의 한 변의 길이는 12이다. 점 E는 변 AB 위에 있고 AE<6이다. E를 지나 대각선 AC에 평행한 직선을 그어 변 BC와 만나는 점을 F라 한다. 삼각형 CEF의 넓이가 16일 때 AE의 길이를 구하여라.",
        "hint": "EF와 AC가 평행함을 이용해 직각삼각형 BFE와 BCA의 닮음을 찾은 뒤, 넓이를 AE로 나타내세요.",
        "working": "1. EF∥AC이고 정사각형의 이웃한 변은 수직이므로, 직각삼각형 BFE와 BCA는 닮음이다. 대응 꼭짓점은 B↔B, F↔C, E↔A이다.\n2. 닮음비에 따라 BE/BA=BF/BC이다. BA=BC=12이므로 BE=BF이다. x=AE라 하면 BE=12−x이고 CF=BC−BF=x이다.\n3. 삼각형 CEF에서 밑변을 CF로 잡으면 높이는 E에서 변 BC까지의 거리인 BE=12−x이다. 따라서 넓이 조건은 x(12−x)/2=16이다.\n4. 이를 정리하면 x²−12x+32=0, 즉 (x−4)(x−8)=0이므로 x=4 또는 8이다. 조건 x<6을 만족하는 값은 x=4뿐이다."
      },
      "en": {
        "prompt": "Square ABCD has side length 12, with its vertices named in order. Point E lies on side AB and AE<6. The line through E parallel to diagonal AC meets side BC at F. The area of triangle CEF is 16 square units. Find AE.",
        "hint": "Use the similarity of right triangles BFE and BCA, then express the area in terms of AE.",
        "working": "1. Since EF is parallel to AC and the square has right angles, right triangles BFE and BCA are similar, with B corresponding to B, F to C, and E to A.\n2. The corresponding sides give BE/BA=BF/BC. Since BA=BC=12, BE=BF. Let x=AE. Then BE=12−x and CF=BC−BF=x.\n3. Using CF as the base of triangle CEF, its height is the distance from E to BC, which is BE=12−x. Thus x(12−x)/2=16.\n4. This gives x²−12x+32=0, or (x−4)(x−8)=0, so x=4 or 8. Only x=4 satisfies the condition x<6."
      },
      "zh-Hans": {
        "prompt": "正方形 ABCD 的边长为12，顶点按顺序命名。点 E 在边 AB 上，且 AE<6。过 E 作直线平行于对角线 AC，并与边 BC 相交于 F。三角形 CEF 的面积为16平方单位。求 AE。",
        "hint": "利用直角三角形 BFE 与 BCA 相似，再用 AE 表示三角形的面积。",
        "working": "1. EF 平行于 AC，且正方形的邻边互相垂直，所以直角三角形 BFE 与 BCA 相似，对应顶点为 B↔B、F↔C、E↔A。\n2. 由相似三角形的对应边得 BE/BA=BF/BC。因为 BA=BC=12，所以 BE=BF。设 x=AE，则 BE=12−x，且 CF=BC−BF=x。\n3. 以 CF 为三角形 CEF 的底边时，高是点 E 到 BC 的距离，也就是 BE=12−x。因此 x(12−x)/2=16。\n4. 整理得 x²−12x+32=0，即 (x−4)(x−8)=0，所以 x=4或8。只有 x=4满足条件 x<6。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2021 && String(form || '').toUpperCase() === 'D') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
