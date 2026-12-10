// GFIELD-authored item-specific analogous practice linked to 2020 AIME II questions.
// Three locale versions; original contest prompts are not reproduced here.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "027",
    "tags": [
      "prime-factorization",
      "basic-counting"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2^10×3^7×5^4×7^2의 양의 약수 가운데, 약수 자체가 정확히 12개의 양의 약수를 갖는 것은 몇 개인가?",
        "hint": "약수의 소인수 지수를 정한 뒤, 지수에 1을 더한 수들의 곱을 살펴보세요.",
        "working": "N의 약수는 2^a×3^b×5^c×7^e 꼴이며, 약수의 개수는 (a+1)(b+1)(c+1)(e+1)이다. 이 곱이 12가 되려면 12, 6×2, 4×3, 3×2×2의 경우만 있다. 12는 지수 11을 요구해 불가능하다. 6×2에서는 지수 5를 첫째나 둘째 자리에 놓는 2가지와 지수 1을 나머지 3자리 중 고르는 3가지로 6개다. 4×3에서는 지수 3을 첫 세 자리 중 고르고 지수 2를 다른 자리 중 고르므로 3×3=9개다. 3×2×2에서는 지수 2를 놓을 자리 4가지, 지수 1을 놓을 두 자리 고르기 3가지라 12개다. 합은 6+9+12=27이다. 예를 들어 지수 (5,1,0,0)은 약수 개수가 6×2=12여서 조건을 확인한다."
      },
      "en": {
        "prompt": "GFIELD original problem: How many positive divisors of N=2^10×3^7×5^4×7^2 have exactly 12 positive divisors of their own?",
        "hint": "Choose the prime exponents of a divisor, then examine the product of one more than each exponent.",
        "working": "Every divisor has the form 2^a×3^b×5^c×7^e, and its divisor count is (a+1)(b+1)(c+1)(e+1). The factor patterns for 12 are 12, 6×2, 4×3, and 3×2×2. A factor 12 would require exponent 11, which exceeds every available exponent. For 6×2, exponent 5 can go in either of the first two positions, and exponent 1 can go in any of the other three: 6 choices. For 4×3, exponent 3 has 3 possible positions and exponent 2 then has 3: 9 choices. For 3×2×2, choose the position of exponent 2 in 4 ways and two of the remaining positions for exponent 1 in 3 ways: 12 choices. The total is 6+9+12=27. As a check, exponents (5,1,0,0) give (6)(2)(1)(1)=12 divisors."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：N=2^10×3^7×5^4×7^2的正因数中，有多少个数自身恰有12个正因数？",
        "hint": "先设一个因数的质因数指数，再看每个指数加1后的乘积。",
        "working": "N的因数可写成2^a×3^b×5^c×7^e，它的因数个数是(a+1)(b+1)(c+1)(e+1)。乘积为12的分组只有12、6×2、4×3、3×2×2。因子12要求某个指数为11，超过所有可用上限，不可能。6×2时，指数5可放在前两个位置之一，指数1可放在其余三个位置之一，共6种。4×3时，指数3有前三个位置可选，指数2再从剩下三个位置中选，共9种。3×2×2时，指数2有4个位置可放，指数1再从剩下三个位置中选两个，共12种。因此总数是6+9+12=27。检验例子：指数(5,1,0,0)对应因数个数6×2×1×1=12，符合条件。"
      }
    }
  },
  {
    "number": 2,
    "answer": "250",
    "tags": [
      "geometric-probability",
      "slope",
      "trapezoid"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 꼭짓점이 (0,0), (10,0), (8,4), (2,4)인 사다리꼴 안에서 점 P를 균일하게 하나 고른다. 원점에서 P로 향하는 선분의 기울기가 1/2 이상 1 이하일 확률을 p라 할 때, 1000p를 구하여라.",
        "hint": "높이 y를 고정하고, 그 높이에서 조건을 만족하는 x의 범위를 그려 보세요.",
        "working": "높이가 y인 사다리꼴의 가로 범위는 y/2≤x≤10−y/2이다. 기울기 y/x가 1/2 이상 1 이하이려면 y≤x≤2y여야 한다. 0≤y≤4에서 이 구간은 사다리꼴 안에 있고, 위쪽 y=4에서 끝점은 x=4와 x=8이다. 따라서 조건을 만족하는 부분은 꼭짓점 (0,0),(4,4),(8,4)의 삼각형이며 넓이는 4×4/2=8이다. 사다리꼴 전체 넓이는 (10+6)×4/2=32이므로 p=8/32=1/4, 따라서 1000p=250이다. 확인하면 기울기 경계선은 x=y와 x=2y이고, 둘 사이의 점만 세었다."
      },
      "en": {
        "prompt": "GFIELD original problem: A point P is chosen uniformly from the trapezoid with vertices (0,0), (10,0), (8,4), and (2,4). Let p be the probability that the slope of the segment from the origin to P is between 1/2 and 1, inclusive. Find 1000p.",
        "hint": "Fix the height y and sketch the x-values that satisfy the slope condition.",
        "working": "At height y, the trapezoid runs from x=y/2 to x=10−y/2. The slope y/x is at least 1/2 and at most 1 exactly when y≤x≤2y. For 0≤y≤4 this entire interval lies in the trapezoid; at the top its endpoints are x=4 and x=8. Thus the favorable region is the triangle with vertices (0,0), (4,4), and (8,4), of area 4×4/2=8. The trapezoid has area (10+6)×4/2=32, so p=8/32=1/4 and 1000p=250. Check: the two boundary rays have slopes 1 and 1/2, so the triangle includes exactly the desired slopes; boundary points do not change area."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在顶点为(0,0)、(10,0)、(8,4)、(2,4)的梯形内均匀选取一点P。若从原点到P的线段斜率在1/2到1之间（包括端点）的概率为p，求1000p。",
        "hint": "固定高度y，画出满足斜率条件的横坐标x范围。",
        "working": "高度为y时，梯形内的横坐标范围是y/2≤x≤10−y/2。斜率y/x不小于1/2且不大于1，等价于y≤x≤2y。对0≤y≤4，这段范围都在梯形内；到顶边y=4时端点为x=4和x=8。因此符合条件的区域是顶点(0,0)、(4,4)、(8,4)组成的三角形，面积为4×4/2=8。整个梯形面积为(10+6)×4/2=32，所以p=8/32=1/4，1000p=250。检验：两条边界射线的斜率分别为1和1/2，所数区域恰好夹在它们之间；边界不影响面积概率。"
      }
    }
  },
  {
    "number": 3,
    "answer": "011",
    "tags": [
      "logarithm",
      "rational-equation"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: x>1일 때 log_2((x+2)/(x−1))=log_4((x+7)/(x−1))를 만족하는 x에 대하여 2x의 값을 구하여라.",
        "hint": "밑이 4인 로그를 밑이 2인 로그로 바꾸면 두 로그의 관계가 단순해집니다.",
        "working": "x>1이면 두 로그의 진수는 모두 양수다. 밑 변환으로 오른쪽 로그는 (1/2)log_2((x+7)/(x−1))가 된다. 따라서 양수인 두 진수 A=(x+2)/(x−1), B=(x+7)/(x−1)에 대해 A²=B이다. 분모가 0이 아니므로 (x+2)²=(x+7)(x−1)로 정리한다. 전개하면 x²+4x+4=x²+6x−7, 그래서 2x=11이다. x=11/2는 x>1을 만족하고, 이때 A=5/3, B=25/9=A²이므로 원래 로그식도 성립한다. 따라서 요구한 값은 011이다."
      },
      "en": {
        "prompt": "GFIELD original problem: For x>1 satisfying log_2((x+2)/(x−1))=log_4((x+7)/(x−1)), find 2x.",
        "hint": "Rewrite the logarithm with base 4 as a logarithm with base 2.",
        "working": "For x>1 both arguments are positive. Changing base makes the right side (1/2)log_2((x+7)/(x−1)). If A=(x+2)/(x−1) and B=(x+7)/(x−1), the equation says log_2 A=(1/2)log_2 B, hence A^2=B. Since x−1 is nonzero, this becomes (x+2)^2=(x+7)(x−1). Expanding gives x^2+4x+4=x^2+6x−7, so 2x=11. The resulting x=11/2 is in the stated domain; there A=5/3 and B=25/9=A^2, which checks the original logarithmic equation. The requested integer answer is 011."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：已知x>1且满足log_2((x+2)/(x−1))=log_4((x+7)/(x−1))，求2x。",
        "hint": "把底数为4的对数改写成底数为2的对数。",
        "working": "当x>1时，两个真数都为正。换底后，右边等于(1/2)log_2((x+7)/(x−1))。令A=(x+2)/(x−1)，B=(x+7)/(x−1)，原式说明log_2 A=(1/2)log_2 B，因此A²=B。由于x−1不为0，可得(x+2)²=(x+7)(x−1)。展开为x²+4x+4=x²+6x−7，所以2x=11。所得x=11/2满足题设范围；此时A=5/3、B=25/9=A²，代回可验证原对数等式成立。所求整数答案写成三位数为011。"
      }
    }
  },
  {
    "number": 4,
    "answer": "066",
    "tags": [
      "transformation",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 점 P=(x,y)는 x²+y²=25 위에 있다. P를 y축에 대칭이동한 뒤 오른쪽으로 2, 위로 1만큼 평행이동해 Q=(X,Y)를 만든다. Q가 직선 X+Y=4 위에 있을 때, 가능한 모든 Q에서 원점까지 거리의 제곱의 합을 구하여라.",
        "hint": "먼저 변환을 좌표식으로 쓰고, 직선 조건을 원래 점 P의 조건으로 바꾸세요.",
        "working": "y축 대칭은 (x,y)를 (−x,y)로 보내고, 이어서 (2,1)을 더하므로 Q=(2−x,y+1)이다. 직선 조건은 (2−x)+(y+1)=4, 즉 y=x+1이다. 이를 원 x²+y²=25에 넣으면 x²+(x+1)²=25, 따라서 x²+x−12=0이고 (x−3)(x+4)=0이다. 그래서 P=(3,4) 또는 (−4,−3)이다. 두 상은 각각 Q=(−1,5),(6,−2)이며, 원점까지 거리의 제곱은 1+25=26과 36+4=40이다. 합은 66이다. 두 Q 모두 좌표의 합이 4이고 원래 P도 반지름 5인 원 위라 조건을 확인한다."
      },
      "en": {
        "prompt": "GFIELD original problem: A point P=(x,y) lies on x^2+y^2=25. Reflect P across the y-axis, then translate it 2 units right and 1 unit up to obtain Q=(X,Y). If Q lies on X+Y=4, find the sum of the squared distances from all possible Q to the origin.",
        "hint": "Write the transformation in coordinates first, then convert the line condition into a condition on P.",
        "working": "Reflection across the y-axis sends (x,y) to (−x,y), and the translation then gives Q=(2−x,y+1). The line condition becomes (2−x)+(y+1)=4, or y=x+1. Substituting into x^2+y^2=25 gives x^2+(x+1)^2=25, so x^2+x−12=0 and (x−3)(x+4)=0. Thus P is (3,4) or (−4,−3). Their images are Q=(−1,5) and Q=(6,−2); their squared distances to the origin are 1+25=26 and 36+4=40. The sum is 66. Check: each image has coordinate sum 4, and each original point has squared distance 25 from the origin."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：点P=(x,y)在圆x²+y²=25上。先将P关于y轴对称，再向右平移2个单位、向上平移1个单位，得到Q=(X,Y)。若Q在直线X+Y=4上，求所有可能的Q到原点距离的平方之和。",
        "hint": "先写出变换后的坐标，再把直线条件改写成关于P的条件。",
        "working": "关于y轴对称把(x,y)变为(−x,y)，再平移后Q=(2−x,y+1)。直线条件变成(2−x)+(y+1)=4，也就是y=x+1。代入x²+y²=25，得到x²+(x+1)²=25，因此x²+x−12=0，即(x−3)(x+4)=0。所以P为(3,4)或(−4,−3)，对应Q分别为(−1,5)和(6,−2)。它们到原点距离的平方分别为1+25=26和36+4=40，合计66。检验：两个像点的坐标和都是4，两个原点P的坐标平方和也都为25，满足全部条件。"
      }
    }
  },
  {
    "number": 5,
    "answer": "482",
    "tags": [
      "number-base",
      "digits",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 밑이 b인 세 자리 수 a4c_b에서 b>4이고, a는 0이 아니다. 숫자를 거꾸로 쓴 c4a_b보다 원래 수가 10진수로 315만큼 크며, 세 숫자의 합은 13이다. a4c_b를 10진수로 나타낸 값을 구하여라.",
        "hint": "원래 수와 뒤집은 수를 밑 b의 자리값으로 나타내고, 차이를 먼저 계산하세요.",
        "working": "원래 수와 뒤집은 수의 차이는 (a−c)(b²−1)=315이다. k=a−c라 두면 1≤k≤b−1이고, 가운데 숫자 4 때문에 b≥5이다. k≤b−1이므로 315≤(b²−1)(b−1); b=5,6,7에서는 오른쪽이 각각 64,175,288이라 b≥8이다. 또 b²−1≤315이므로 b≤17이다. 8부터 17까지 b²−1의 값은 63,80,99,120,143,168,195,224,255,288이며, 이 중 315의 약수인 것은 63뿐이다. 따라서 b=8, k=5이다. 숫자 합에서 a+c=9이고 a−c=5이므로 a=7,c=2이다. 따라서 수는 742_8=7×64+4×8+2=482이다. 확인: 247_8=167이므로 차는 315이고 숫자 합은 13이다."
      },
      "en": {
        "prompt": "GFIELD original problem: The three-digit numeral a4c_b has base b>4 and a nonzero leading digit. It exceeds the numeral c4a_b, formed by reversing its digits, by 315 in decimal, and its three digits sum to 13. Find the decimal value of a4c_b.",
        "hint": "Write both numerals using their base-b place values and calculate their difference first.",
        "working": "The difference is (a−c)(b^2−1)=315. Put k=a−c; then 1≤k≤b−1, and the middle digit 4 requires b≥5. Since k≤b−1, we need 315≤(b^2−1)(b−1); for b=5,6,7 the right sides are 64, 175, and 288, so b≥8. Also b^2−1≤315, giving b≤17. For b=8 through 17 the values of b^2−1 are 63, 80, 99, 120, 143, 168, 195, 224, 255, and 288; only 63 divides 315. Thus b=8 and k=5. The digit sum gives a+c=9; together with a−c=5 this yields a=7,c=2. Therefore a4c_b=742_8=7×64+4×8+2=482. Check: 247_8=167, so the difference is 315 and the digit sum is 13."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：三位数a4c_b的底数b>4，且首位a不为0。把数字倒序得到c4a_b；原数比倒序数的十进制值大315，三个数字之和为13。求a4c_b的十进制值。",
        "hint": "先用底数b的位值写出两个数，并求它们的差。",
        "working": "两数之差为(a−c)(b²−1)=315。令k=a−c，则1≤k≤b−1；中间数字是4，所以b≥5。由k≤b−1可知315≤(b²−1)(b−1)；b=5、6、7时右侧依次为64、175、288，因此b≥8。又因b²−1≤315，故b≤17。从b=8到17，b²−1依次为63、80、99、120、143、168、195、224、255、288；其中只有63整除315。因此b=8、k=5。数字和给出a+c=9，与a−c=5联立得到a=7、c=2。所以a4c_b=742_8=7×64+4×8+2=482。检验：倒序数247_8=167，差确为315，数字和也为13。"
      }
    }
  },
  {
    "number": 6,
    "answer": "863",
    "tags": [
      "recursion",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 수열 a_n은 a_0=0이고, 모든 n≥0에 대해 a_{n+1}=2a_n+1로 정의된다. a_2026의 마지막 세 자리를 구하여라.",
        "hint": "항에 1을 더한 새 수열을 만들어 보세요. 그 수열에서는 반복되는 규칙이 단순해집니다.",
        "working": "b_n=a_n+1로 두면 b_{n+1}=a_{n+1}+1=2a_n+2=2b_n이고 b_0=1이다. 따라서 귀납적으로 b_n=2^n, 즉 a_n=2^n-1이다. 이제 2^2026의 마지막 세 자리를 구한다. 8로 나누어 보면 2026≥3이므로 2^2026≡0 (mod 8)이다. 한편 125와 서로소인 2에 오일러 정리를 적용하면 2^100≡1 (mod 125)이므로 2^2026≡2^26≡114 (mod 125)이다. 1000 미만에서 이 두 조건을 만족하는 수는 864이다. 그러므로 a_2026≡864-1=863 (mod 1000)이고, 답은 863이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Define a sequence by a_0=0 and a_{n+1}=2a_n+1 for every n≥0. Find the last three digits of a_2026.",
        "hint": "Try adding 1 to each term. The transformed sequence follows a simpler repeated pattern.",
        "working": "Set b_n=a_n+1. Then b_{n+1}=a_{n+1}+1=2a_n+2=2b_n, and b_0=1. Induction gives b_n=2^n, so a_n=2^n-1. To find the last three digits, first note that 2^2026≡0 (mod 8), since 2026≥3. Euler's theorem gives 2^100≡1 (mod 125), so 2^2026≡2^26≡114 (mod 125). The unique residue modulo 1000 satisfying both congruences is 864. Thus a_2026≡864-1=863 (mod 1000), and its last three digits are 863."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：数列满足 a_0=0，且对每个 n≥0 都有 a_{n+1}=2a_n+1。求 a_2026 的后三位数字。",
        "hint": "试着给每一项加上 1。这样得到的新数列会呈现更简单的重复规律。",
        "working": "令 b_n=a_n+1，则 b_{n+1}=a_{n+1}+1=2a_n+2=2b_n，且 b_0=1。由归纳可得 b_n=2^n，因此 a_n=2^n-1。先求 2^2026 模 1000 的余数：因为 2026≥3，所以 2^2026≡0 (mod 8)。又因 2 与 125 互素，欧拉定理给出 2^100≡1 (mod 125)，于是 2^2026≡2^26≡114 (mod 125)。同时满足这两个同余条件的 1000 以内余数是 864。故 a_2026≡864-1=863 (mod 1000)，后三位为 863。"
      }
    }
  },
  {
    "number": 7,
    "answer": "072",
    "tags": [
      "cone",
      "sphere",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 반지름이 9인 구에 원뿔이 내접한다. 원뿔의 꼭짓점은 구의 가장 위 점이고, 밑면은 수평인 원형 단면이다. 부피가 최대인 원뿔의 밑면 반지름의 제곱을 구하여라.",
        "hint": "원뿔의 높이를 h로 두고, 구의 단면을 이용해 밑면 반지름의 제곱을 h로 나타내세요.",
        "working": "원뿔의 높이를 h라 하면 0<h<18이고, 밑면은 구의 중심에서 높이 9−h인 단면이다. 따라서 밑면 반지름 r에 대해 r²=81−(9−h)²=18h−h²이고, 부피는 V=πr²h/3=πh²(18−h)/3이다. 여기서 h²(18−h)=4(h/2)(h/2)(18−h)이다. 세 양수 h/2, h/2, 18−h의 합은 18이므로 산술평균과 기하평균의 부등식에 따라 그 곱은 6³=216 이하이다. 등호는 세 수가 모두 6일 때만 성립하며, 이는 h=12일 때다. 그러므로 부피는 h=12에서 유일하게 최대이고, r²=18×12−12²=72이다. 구하는 값은 072이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A right circular cone is inscribed in a sphere of radius 9. Its vertex is the topmost point of the sphere, and its base is a horizontal circular cross-section. Find the square of the base radius for the cone with greatest volume.",
        "hint": "Let h be the cone's height and use the sphere's cross-section to express the base radius squared in terms of h.",
        "working": "Let h be the cone height, with 0<h<18. Its base is a sphere cross-section at height 9−h from the center, so r²=81−(9−h)²=18h−h² and V=πr²h/3=πh²(18−h)/3. Rewrite h²(18−h)=4(h/2)(h/2)(18−h). The three positive numbers h/2, h/2, and 18−h sum to 18. By AM-GM, their product is at most 6³=216, with equality only when all three equal 6. This occurs exactly at h=12, proving the unique maximum. Then r²=18×12−12²=72. The requested integer is 072."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在一个半径为9的球内放置一个直圆锥，圆锥顶点是球的最高点，底面是水平圆形截面。求体积最大的圆锥的底面半径平方。",
        "hint": "设圆锥高为 h，利用球的截面关系把底面半径平方表示成 h 的式子。",
        "working": "设圆锥高为h，则0<h<18。底面是球心下方高度为9−h的截面，因此底面半径r满足r²=81−(9−h)²=18h−h²，体积V=πr²h/3=πh²(18−h)/3。将h²(18−h)写成4(h/2)(h/2)(18−h)。三个正数h/2、h/2和18−h的和为18。由算术平均数不小于几何平均数，它们的乘积至多为6³=216；且只有三者都等于6时取等号，这恰好对应h=12。因此体积在h=12时取得唯一最大值。此时r²=18×12−12²=72，所求整数为072。"
      }
    }
  },
  {
    "number": 8,
    "answer": "100",
    "tags": [
      "absolute-value",
      "recursion",
      "triangular-number",
      "induction"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: a_0=0이고 k=0,1,...,19에 대해 a_{k+1}=a_k+|k-10|으로 수열을 정의한다. a_20을 구하여라.",
        "hint": "절댓값 안의 부호가 바뀌는 k=10을 기준으로 합을 두 부분으로 나누세요.",
        "working": "재귀식을 모두 더하면 a_20=Σ(k=0부터 19까지)|k-10|이다. k=0부터 10까지는 항이 10,9,...,0이므로 삼각수 T_10=10×11/2=55이다. k=11부터 19까지는 1,2,...,9이므로 T_9=9×10/2=45이다. 이 삼각수 공식은 T_0=0에서 시작해 T_m=T_{m-1}+m을 쓰면 귀납적으로 성립한다. 실제로 (m-1)m/2+m=m(m+1)/2이므로 다음 단계도 맞다. 따라서 a_20=55+45=100이며, 답은 100이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let a_0=0 and define a_{k+1}=a_k+|k-10| for k=0,1,...,19. Find a_20.",
        "hint": "Split the sum at k=10, where the expression inside the absolute value changes sign.",
        "working": "Adding the recursive increments gives a_20=Σ(k=0 to 19)|k-10|. For k=0 through 10, the terms are 10,9,...,0, whose sum is the triangular number T_10=10×11/2=55. For k=11 through 19, the terms are 1,2,...,9, summing to T_9=9×10/2=45. The formula T_m=m(m+1)/2 follows by induction: it holds at T_0=0, and if T_{m-1}=(m-1)m/2, then T_m=T_{m-1}+m=m(m+1)/2. Hence a_20=55+45=100, so the exact answer is 100."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设 a_0=0，并对 k=0,1,...,19 定义 a_{k+1}=a_k+|k-10|。求 a_20。",
        "hint": "以 k=10 为界拆分求和，因为绝对值内部的表达式在这里改变符号。",
        "working": "把递推式中的增量相加，得 a_20=Σ(k=0 到 19)|k-10|。当 k 从 0 到 10 时，增量依次为 10,9,...,0，总和是三角数 T_10=10×11/2=55；当 k 从 11 到 19 时，增量为 1,2,...,9，总和是 T_9=9×10/2=45。三角数公式 T_m=m(m+1)/2 可由归纳证明：T_0=0，若 T_{m-1}=(m-1)m/2，则 T_m=T_{m-1}+m=m(m+1)/2。因此 a_20=55+45=100，答案恰为 100。"
      }
    }
  },
  {
    "number": 9,
    "answer": "348",
    "tags": [
      "arrangements-with-restrictions",
      "inclusion-exclusion",
      "permutations"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 서로 다른 카드 A, B, C, D, E, F를 한 줄로 배열한다. A는 첫째 자리에 올 수 없고, B는 마지막 자리에 올 수 없으며, C와 D는 이웃하면 안 된다. 조건을 모두 만족하는 배열의 수를 구하여라.",
        "hint": "금지되는 세 사건을 A가 첫째, B가 마지막, C와 D가 이웃함으로 두고 포함배제를 사용하세요.",
        "working": "전체 배열은 6!=720이다. 금지 사건을 X=A가 첫째, Y=B가 마지막, Z=C와 D가 이웃함으로 두면, |X|=120, |Y|=120, |Z|=2×5!=240이다. 교집합은 |X∩Y|=4!=24이고, A를 첫째로 고정한 채 C,D를 한 묶음으로 세면 |X∩Z|=2×4!=48이다. 대칭으로 |Y∩Z|=48이며, 두 끝을 고정하고 가운데서 C,D를 묶으면 |X∩Y∩Z|=2×3!=12이다. 포함배제로 유효한 수는 720-480+120-12=348이다. 따라서 답은 348이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Arrange six distinct cards A, B, C, D, E, and F in a row. Card A cannot be first, card B cannot be last, and C and D cannot be adjacent. How many arrangements satisfy all three conditions?",
        "hint": "Use inclusion-exclusion on the forbidden events: A is first, B is last, and C is adjacent to D.",
        "working": "There are 6!=720 total permutations. Let X mean A is first, Y mean B is last, and Z mean C and D are adjacent. Then |X|=120, |Y|=120, and |Z|=2×5!=240. Also |X∩Y|=4!=24. If A is fixed first and C,D form one block, |X∩Z|=2×4!=48; by symmetry |Y∩Z|=48. With both end cards fixed, putting C,D together among the four middle positions gives |X∩Y∩Z|=2×3!=12. Inclusion-exclusion leaves 720-480+120-12=348 valid arrangements. Thus the exact answer is 348."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：把六张不同的卡片 A、B、C、D、E、F 排成一行。A 不能在第一个位置，B 不能在最后一个位置，且 C 与 D 不能相邻。满足全部条件的排列有多少种？",
        "hint": "对三个禁忌事件使用容斥：A 在首位、B 在末位、C 与 D 相邻。",
        "working": "全部排列有 6!=720 种。令 X 表示 A 在首位，Y 表示 B 在末位，Z 表示 C、D 相邻，则 |X|=120，|Y|=120，|Z|=2×5!=240。交集 |X∩Y|=4!=24；固定 A 在首位并把 C、D 视为一个可交换顺序的整体，得 |X∩Z|=2×4!=48，同理 |Y∩Z|=48。若两端都固定，C、D 在中间相邻的排列数为 |X∩Y∩Z|=2×3!=12。容斥后，符合条件的数量是 720-480+120-12=348，答案为 348。"
      }
    }
  },
  {
    "number": 10,
    "answer": "201",
    "tags": [
      "sum-of-first-n-cubes",
      "modular-arithmetic",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 1³+2³+...+2026³의 마지막 세 자리를 구하여라.",
        "hint": "처음 n개의 세제곱의 합은 처음 n개의 정수의 합을 제곱한 값입니다. 그 뒤 1000을 법으로 계산하세요.",
        "working": "처음 n개의 세제곱의 합은 (1+2+...+n)²이다. 이 항등식은 귀납으로 확인할 수 있다. n에서 성립한다고 가정하면 다음 합은 T_n²+(n+1)³이고, 이는 (T_n+n+1)²과 같으며 T_n=n(n+1)/2를 대입해 확인된다. 여기서 T_2026=1013×2027=2,053,351이므로 마지막 세 자리를 구할 때는 T_2026≡351 (mod 1000)만 알면 된다. 351²=123,201이므로 합은 201을 법 1000으로 갖는다. 따라서 요구한 마지막 세 자리는 201이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find the last three digits of 1³+2³+...+2026³.",
        "hint": "The sum of the first n cubes is the square of the sum of the first n integers. Then work modulo 1000.",
        "working": "The sum of the first n cubes equals (1+2+...+n)². This identity follows by induction: if it holds for n, adding (n+1)³ gives T_n²+(n+1)³=(T_n+n+1)², using T_n=n(n+1)/2. For n=2026, the triangular number is T_2026=1013×2027=2,053,351, so only its residue 351 modulo 1000 matters. Squaring gives 351²=123,201, whose remainder modulo 1000 is 201. Therefore the last three digits of the cube sum are exactly 201."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：求 1³+2³+...+2026³ 的后三位数字。",
        "hint": "前 n 个立方数之和等于前 n 个正整数之和的平方，然后对 1000 取模。",
        "working": "前 n 个立方数之和等于 (1+2+...+n)²。这个恒等式可用归纳证明：若对 n 成立，加入下一项 (n+1)³ 后，T_n²+(n+1)³=(T_n+n+1)²，其中 T_n=n(n+1)/2。对 n=2026，三角数 T_2026=1013×2027=2,053,351，因此只需计算它模 1000 的余数 351。平方得 351²=123,201，模 1000 的余数为 201。所以所求立方和的后三位恰为 201。"
      }
    }
  },
  {
    "number": 11,
    "answer": "006",
    "tags": [
      "polynomial",
      "vietas-formulas",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 최고차항 계수가 1인 삼차다항식의 복소수 근 x, y, z(중복도 포함)가 x+y+z=6, x²+y²+z²=14, x³+y³+z³=36을 만족한다. xyz를 구하여라.",
        "hint": "근의 기본 대칭식 e1=x+y+z, e2=xy+yz+zx, e3=xyz를 놓고 거듭제곱합을 이 대칭식으로 바꾸어 보자.",
        "working": "세 근의 대칭합을 e1=x+y+z, e2=xy+yz+zx, e3=xyz라 두자. 첫 조건에서 e1=6이다. 두 번째 조건에서 x²+y²+z²=e1²−2e2이므로 14=36−2e2, 따라서 e2=11이다. 세제곱합 항등식 x³+y³+z³=e1³−3e1e2+3e3를 쓰면 36=216−198+3e3이므로 e3=6이다. 따라서 xyz=6이다. 확인을 위해 세 근을 1, 2, 3으로 두면 세 합 조건을 모두 만족하며, 이에 대응하는 최고차항 계수가 1인 다항식은 t³−6t²+11t−6=(t−1)(t−2)(t−3)이다."
      },
      "en": {
        "prompt": "GFIELD original problem: The complex roots x, y, z, counted with multiplicity, of a monic cubic polynomial satisfy x+y+z=6, x²+y²+z²=14, and x³+y³+z³=36. Find xyz.",
        "hint": "Set e1=x+y+z, e2=xy+yz+zx, and e3=xyz, then rewrite the power sums in terms of these symmetric expressions.",
        "working": "Let e1=x+y+z=6. The identity x²+y²+z²=e1²−2e2 gives 14=36−2e2, so e2=11. Now use x³+y³+z³=e1³−3e1e2+3e3. Substitution yields 36=216−198+3e3, hence e3=6. By Vieta's formulas, xyz is exactly e3, so the requested product is 6. As a consistency check, the roots 1, 2, and 3 have sum 6, sum of squares 14, and sum of cubes 36; their monic polynomial is t³−6t²+11t−6=(t−1)(t−2)(t−3). Thus the given conditions are compatible, and the answer is the integer 006."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：某个首一三次多项式的复根 x、y、z（按重数计）满足 x+y+z=6、x²+y²+z²=14、x³+y³+z³=36。求 xyz。",
        "hint": "令 e1=x+y+z、e2=xy+yz+zx、e3=xyz，再把各个幂和改写成这些对称式。",
        "working": "令 e1=x+y+z=6。由恒等式 x²+y²+z²=e1²−2e2，得到 14=36−2e2，所以 e2=11。再用三次幂和恒等式 x³+y³+z³=e1³−3e1e2+3e3，代入可得 36=216−198+3e3，故 e3=6。根据韦达定理，所求 xyz 正是 e3，因此答案为 6。检验可取三个根 1、2、3：它们的和为 6，平方和为 14，立方和为 36；对应的首一多项式为 t³−6t²+11t−6=(t−1)(t−2)(t−3)，说明条件确实相容，答案写成三位整数是 006。"
      }
    }
  },
  {
    "number": 12,
    "answer": "148",
    "tags": [
      "coordinate-geometry",
      "slope",
      "midpoint",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: A=(0,0), B=(16,0)이다. C=(u,v)는 0≤u≤16, 1≤v≤16을 만족하는 격자점이고, M은 AC의 중점이다. 직선 BM의 기울기가 −1/2 또는 −1/3일 때 가능한 모든 C의 v좌표를 더하여라.",
        "hint": "M의 좌표를 먼저 쓰고, 두 기울기를 따로 놓아 정수 조건과 좌표 범위를 확인하자.",
        "working": "M=(u/2,v/2)이므로 BM의 기울기는 (v/2)/(u/2−16)=v/(u−32)이다. u≤16이므로 분모는 0이 아니며, 수직선인 경우는 없다. 기울기가 −1/2이면 2v=32−u, 즉 u=32−2v이고 범위에 맞는 정수 v는 8부터 16까지다. 이들의 합은 108이다. 기울기가 −1/3이면 3v=32−u이므로 u=32−3v이고 가능한 정수 v는 6부터 10까지이며 합은 40이다. 두 기울기는 서로 다르므로 두 경우의 점은 겹치지 않는다. 따라서 모든 v좌표의 합은 108+40=148이다. 각 범위의 v를 식에 넣으면 u도 0≤u≤16인 정수이므로 빠진 점이나 추가 점이 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let A=(0,0), B=(16,0), and let C=(u,v) be a lattice point with 0≤u≤16 and 1≤v≤16. If M is the midpoint of AC and the slope of BM is −1/2 or −1/3, find the sum of the v-coordinates of all possible points C.",
        "hint": "Write the coordinates of M first, then handle the two slope values separately and enforce the integer and coordinate bounds.",
        "working": "Since M=(u/2,v/2), the slope of BM is (v/2)/(u/2−16)=v/(u−32). Because u≤16, the denominator is nonzero, so there is no vertical-line case. If the slope is −1/2, then 2v=32−u, or u=32−2v; the allowed integer values are v=8 through 16, whose sum is 108. If the slope is −1/3, then 3v=32−u, or u=32−3v; the allowed integers are v=6 through 10, summing to 40. The two cases cannot share a point because a line cannot have both slopes. Thus the total is 108+40=148. Substituting each listed v back into its formula gives an integer u in the required interval, so the count is both complete and valid."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设 A=(0,0)、B=(16,0)，格点 C=(u,v) 满足 0≤u≤16、1≤v≤16。M 是 AC 的中点。若直线 BM 的斜率为 −1/2 或 −1/3，求所有可能的 C 的 v 坐标之和。",
        "hint": "先写出 M 的坐标，再分别讨论两种斜率，并检查整数条件和坐标范围。",
        "working": "因为 M=(u/2,v/2)，直线 BM 的斜率是 (v/2)/(u/2−16)=v/(u−32)。由 u≤16 可知分母不为零，因此不存在竖直线情形。若斜率为 −1/2，则 2v=32−u，即 u=32−2v；符合范围的整数 v 是 8 到 16，和为 108。若斜率为 −1/3，则 3v=32−u，即 u=32−3v；符合范围的整数 v 是 6 到 10，和为 40。两种情形的点不会重合，因为同一条直线不可能有两个不同的斜率。因此所求总和为 108+40=148。把列出的每个 v 代回对应公式，所得 u 都是区间内的整数，故没有遗漏或多计。"
      }
    }
  },
  {
    "number": 13,
    "answer": "149",
    "tags": [
      "incircle-incenter-and-inradius",
      "tangent-line",
      "trigonometric-identity"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 AB=13, AC=15, BC=14이다. BC와 평행하고 BC와 다른 내접원 접선 ℓ이 A 쪽에서 내접원에 접하며, ℓ은 AB, AC와 각각 D, E에서 만난다. 3 곱하기 삼각형 ADE의 넓이에 sin∠BAC을 기약분수로 나타냈을 때 분자와 분모의 합을 더한 값을 구하여라.",
        "hint": "헤론 공식으로 내접반지름을 구하고, 평행 접선 사이의 거리는 지름임을 이용하자. 각 A는 접선 길이와 탄젠트 반각 공식으로 처리할 수 있다.",
        "working": "반둘레는 21이고 헤론 공식으로 넓이는 √(21·8·7·6)=84이므로 내접반지름 r=84/21=4이다. BC와 ℓ은 원의 서로 반대쪽 접선이므로 간격은 2r=8이다. 삼각형 ABC의 높이는 2·84/14=12이므로 A에서 ℓ까지의 높이는 4이고, 닮음비는 1/3이다. 따라서 ADE의 넓이는 84/9=28/3이다. A에서 접점까지의 접선 길이는 21−14=7이므로 tan(A/2)=r/7=4/7이다. 항등식 sin A=2tan(A/2)/(1+tan²(A/2))를 쓰면 sin A=56/65이다. 구하는 값은 3·28/3+56+65=149이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Triangle ABC has AB=13, AC=15, and BC=14. A tangent line ℓ to the incircle, parallel to BC and distinct from BC, touches the circle on the side toward A and meets AB and AC at D and E. Find three times the area of triangle ADE plus the sum of the numerator and denominator of sin∠BAC in lowest terms.",
        "hint": "Use Heron's formula for the inradius; the two parallel tangents are a diameter apart. For angle A, use the tangent length and the half-angle identity.",
        "working": "The semiperimeter is 21, and Heron's formula gives area √(21·8·7·6)=84, so the inradius is r=84/21=4. The lines BC and ℓ are opposite parallel tangents to the incircle, hence their separation is 2r=8. The altitude of ABC to BC is 2·84/14=12, so the altitude from A to ℓ is 4; similarity gives a linear ratio of 1/3 and area ADE=84/9=28/3. The tangent length from A to the incircle is 21−14=7, so tan(A/2)=r/7=4/7. Using sin A=2tan(A/2)/(1+tan²(A/2)) gives sin A=56/65 in lowest terms. The requested total is 3·28/3+56+65=149."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：三角形 ABC 的边长为 AB=13、AC=15、BC=14。内切圆的一条切线 ℓ 平行于 BC 且不与 BC 重合，它在靠近 A 的一侧与内切圆相切，并分别交 AB、AC 于 D、E。求三角形 ADE 面积的 3 倍，加上 sin∠BAC 最简分数的分子与分母之和。",
        "hint": "先用海伦公式求内切圆半径；两条平行切线之间相隔一个直径。角 A 可用切线长和半角恒等式处理。",
        "working": "半周长为 21，海伦公式给出面积 √(21·8·7·6)=84，所以内切圆半径 r=84/21=4。BC 与 ℓ 是圆的两条相对平行切线，间距为 2r=8。三角形 ABC 对 BC 的高为 2·84/14=12，因此 A 到 ℓ 的高为 4；相似比是 1/3，故三角形 ADE 面积为 84/9=28/3。从 A 到内切圆切点的切线长为 21−14=7，于是 tan(A/2)=r/7=4/7。利用恒等式 sin A=2tan(A/2)/(1+tan²(A/2))，得 sin A=56/65，已是最简分数。所求为 3·28/3+56+65=149。"
      }
    }
  },
  {
    "number": 14,
    "answer": "171",
    "tags": [
      "floor-and-ceiling-functions",
      "function",
      "pascals-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 정수 k=0,1,…,6에 대하여 f(k)=⌊(k+1)/3⌋+⌈(k+1)/3⌉로 정의한다. 파스칼 삼각형에서 각 항이 C(6,k)인 행을 이용해 S=Σ(k=0부터 6까지) C(6,k)f(k)를 계산하여라.",
        "hint": "파스칼 삼각형의 6번째 행에서 C(6,k)를 읽고, k를 0부터 6까지 대입해 f(k)를 구하자.",
        "working": "파스칼 삼각형의 6번째 행은 1, 6, 15, 20, 15, 6, 1이다. k=0부터 6까지 차례로 대입하면 (k+1)/3의 내림값과 올림값의 합 f(k)는 1, 1, 2, 3, 3, 4, 5가 된다. 따라서 S=1·1+6·1+15·2+20·3+15·3+6·4+1·5이다. 항을 계산하면 1+6+30+60+45+24+5=171이다. 경계도 확인하면 k=2,5에서 나누어떨어져 내림값과 올림값이 같고, 나머지에서는 올림값이 내림값보다 1 크므로 f(k)의 목록과 가중합이 모두 맞다."
      },
      "en": {
        "prompt": "GFIELD original problem: For integers k=0,1,…,6, define f(k)=⌊(k+1)/3⌋+⌈(k+1)/3⌉. Using the row of Pascal’s triangle whose entries are C(6,k), evaluate S=Σ(k=0 to 6) C(6,k)f(k).",
        "hint": "Read C(6,k) from row 6 of Pascal's triangle and evaluate f(k) for k from 0 through 6.",
        "working": "Row 6 of Pascal's triangle is 1, 6, 15, 20, 15, 6, 1. Substituting k=0 through 6, the sums of the floor and ceiling values of (k+1)/3 are respectively 1, 1, 2, 3, 3, 4, 5. Therefore S=1·1+6·1+15·2+20·3+15·3+6·4+1·5. Evaluating the terms gives 1+6+30+60+45+24+5=171. As a check on the floor-ceiling cases, k=2 and k=5 make (k+1)/3 an integer, so floor and ceiling agree there; at each other k they differ by exactly 1. The listed function values and weighted sum are thus consistent."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对整数 k=0,1,…,6，定义 f(k)=⌊(k+1)/3⌋+⌈(k+1)/3⌉。利用帕斯卡三角形中各项为 C(6,k) 的一行，计算 S=Σ(k=0 到 6) C(6,k)f(k)。",
        "hint": "从帕斯卡三角形第 6 行读取 C(6,k)，再依次计算 k=0 到 6 时的 f(k)。",
        "working": "帕斯卡三角形第 6 行是 1、6、15、20、15、6、1。依次代入 k=0 到 6，(k+1)/3 的向下取整值与向上取整值之和分别为 1、1、2、3、3、4、5。因此 S=1·1+6·1+15·2+20·3+15·3+6·4+1·5。逐项相加得到 1+6+30+60+45+24+5=171。检查取整边界：k=2 和 k=5 时 (k+1)/3 是整数，向下取整与向上取整相同；其他各项两者恰好相差 1。故函数值列表及加权和均正确。"
      }
    }
  },
  {
    "number": 15,
    "answer": "026",
    "tags": [
      "tangent-line",
      "cyclic-quadrilateral",
      "law-of-sines",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 중심 O=(0,0), 반지름 13인 원에 내접사각형 ABCD가 있다. 현 AC의 중점은 양의 y축 위에 있고 ∠ABC=60°이다. A와 C에서 원에 그은 두 접선의 교점을 T라 할 때, T의 y좌표를 구하여라.",
        "hint": "원주각으로 ∠ADC를 구한 뒤 사인 법칙으로 AC를 구하자. 현의 중점으로 A,C의 좌표를 정하고 접선의 방정식을 세운다.",
        "working": "ABCD는 원에 내접하므로 마주 보는 각 ∠ADC=180°−60°=120°이다. 삼각형 ADC에 사인 법칙을 적용하면 AC/sin120°=2·13이므로 AC=13√3이다. 현의 중점이 양의 y축에 있으므로 A,C의 x좌표는 −13√3/2, 13√3/2로 대칭이다. 원의 방정식에서 중점의 높이 h는 h²+(13√3/2)²=169, 양수 조건으로 h=13/2이다. 원 x²+y²=169에서 (a,b)의 접선은 ax+by=169이므로 두 접선의 식에 각각 A,C를 넣으면 x계수는 반대이고 y계수는 같다. 교점은 x=0, (13/2)y=169를 만족하여 y=26이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A cyclic quadrilateral ABCD lies on a circle centered at O=(0,0) with radius 13. The midpoint of chord AC is on the positive y-axis, and ∠ABC=60°. The tangents to the circle at A and C meet at T. Find the y-coordinate of T.",
        "hint": "Use the opposite angles of a cyclic quadrilateral and the law of sines to find AC. Then locate A and C with coordinates and write the tangent equations.",
        "working": "Because ABCD is cyclic, its opposite angles satisfy ∠ADC=180°−60°=120°. The law of sines in triangle ADC gives AC/sin120°=2·13, so AC=13√3. Since the chord midpoint lies on the positive y-axis, the endpoints have opposite x-coordinates, −13√3/2 and 13√3/2. If their common y-coordinate is h, the circle equation gives h²+(13√3/2)²=169; positivity yields h=13/2. The tangent at (a,b) to x²+y²=169 is ax+by=169. Applying this at A and C gives equations with opposite x-coefficients and the same y-coefficient, so their intersection has x=0 and (13/2)y=169. Hence its y-coordinate is 26."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：圆心 O=(0,0)、半径为 13 的圆上有内接四边形 ABCD。弦 AC 的中点在 y 轴正半轴上，且 ∠ABC=60°。圆在 A、C 两点的切线交于 T，求 T 的 y 坐标。",
        "hint": "先用圆内接四边形的对角关系求 ∠ADC，再用正弦定理求 AC。随后用坐标确定 A、C 并列出切线方程。",
        "working": "因为 ABCD 是圆内接四边形，对角互补，所以 ∠ADC=180°−60°=120°。在三角形 ADC 中用正弦定理，AC/sin120°=2·13，得到 AC=13√3。弦中点在 y 轴正半轴上，因此 A、C 的横坐标互为相反数，分别为 −13√3/2 和 13√3/2。设共同纵坐标为 h，由圆方程有 h²+(13√3/2)²=169；取正值可得 h=13/2。圆 x²+y²=169 在点 (a,b) 处的切线方程是 ax+by=169。代入 A、C 得到两条横坐标系数相反、纵坐标系数相同的直线，交点满足 x=0、(13/2)y=169，因此 T 的 y 坐标是 26。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2020 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
