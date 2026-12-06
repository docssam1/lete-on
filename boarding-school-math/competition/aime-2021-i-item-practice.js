// GFIELD-authored item-specific analogous practice linked to 2021 AIME I questions.
// Three locale versions are independently checked; source concepts are preserved.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "593",
    "tags": [
      "conditional-probability",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 어느 섬의 날씨를 7일 동안 관찰한다. 첫째 날은 맑음이다. 둘째 날부터는 매일 전날과 같은 날씨일 확률이 3/4, 전날과 다른 날씨로 바뀔 확률이 1/4이며, 날씨는 맑음과 흐림 두 가지뿐이다. 7일 중 맑은 날이 정확히 6일일 확률을 기약분수 m/n으로 나타낼 때, m+n의 값을 구하시오.",
        "hint": "맑은 날이 정확히 6일이면 흐린 날은 딱 하루입니다. 그 흐린 날이 7일째인 경우와 2일째부터 6일째 사이인 경우는 날씨가 바뀌는 횟수가 다르므로 나누어 세어 보세요.",
        "working": "1일째는 맑음이고 7일 중 맑은 날이 정확히 6일이므로 흐린 날은 2일째부터 7일째 중 딱 하루입니다. 날씨가 이어지는 구간은 6번(1→2, 2→3, ..., 6→7)의 전이로 이루어지고, 유지는 3/4, 바뀜은 1/4입니다. [경우 1] 흐린 날이 7일째인 경우: 1일째부터 6일째까지 계속 맑고 7일째에만 흐립니다. 유지 5번과 바뀜 1번(마지막 전이)이므로 확률은 (3/4)^5 × (1/4) = 243/4096입니다. [경우 2] 흐린 날이 k일째(k = 2, 3, 4, 5, 6)인 경우: 맑음에서 흐림으로 바뀌고(1/4), 바로 다음 날 흐림에서 맑음으로 되돌아오며(1/4), 나머지 4번의 전이는 모두 유지(3/4)입니다. 7일째가 맑아야 하므로 되돌아오는 전이가 반드시 한 번 필요하다는 점이 경우 1과 다릅니다. 따라서 k마다 확률은 (3/4)^4 × (1/4)^2 = 81/4096이고, k의 가능한 값은 5가지이므로 합은 5 × 81/4096 = 405/4096입니다. [합산] 두 경우는 서로 겹치지 않으므로 243/4096 + 405/4096 = 648/4096 = 81/512입니다. 81 = 3^4과 512 = 2^9는 서로소이므로 m = 81, n = 512이고 m+n = 593입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: The weather on an island is observed for 7 days, and each day is either sunny or cloudy. Day 1 is sunny. From Day 2 onward, each day has the same weather as the previous day with probability 3/4 and the opposite weather with probability 1/4. If the probability that exactly 6 of the 7 days are sunny is the reduced fraction m/n, find m+n.",
        "hint": "Exactly 6 sunny days means exactly one cloudy day. A cloudy day on Day 7 and a cloudy day somewhere on Days 2 to 6 need different numbers of weather switches, so count them as separate cases.",
        "working": "Day 1 is sunny and exactly 6 of the 7 days are sunny, so exactly one of Days 2 through 7 is cloudy. The week has 6 transitions (1 to 2, 2 to 3, ..., 6 to 7); each transition stays the same with probability 3/4 or switches with probability 1/4. Case 1, the cloudy day is Day 7: Days 1 through 6 are all sunny and only the last transition switches. That is 5 stays and 1 switch, so the probability is (3/4)^5 × (1/4) = 243/4096. Case 2, the cloudy day is Day k for k = 2, 3, 4, 5, 6: the weather switches from sunny to cloudy (1/4), and because Day 7 must be sunny again, it must switch back from cloudy to sunny on the next day (1/4). The other 4 transitions all stay (3/4). This is the key difference from Case 1: an interior cloudy day costs two switches, while a cloudy Day 7 costs only one. So each value of k gives (3/4)^4 × (1/4)^2 = 81/4096, and there are 5 values of k, giving 5 × 81/4096 = 405/4096. Total: the cases are disjoint, so the probability is 243/4096 + 405/4096 = 648/4096 = 81/512. Since 81 = 3^4 and 512 = 2^9 share no factor, m = 81 and n = 512, so m+n = 593."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 某个小岛的天气连续观察7天，每天只有晴和阴两种情况。第1天是晴天。从第2天起，每天与前一天天气相同的概率为3/4，与前一天天气不同的概率为1/4。设这7天中恰好有6天是晴天的概率为最简分数m/n，求m+n的值。",
        "hint": "恰好6天晴天意味着恰好只有1天阴天。阴天出现在第7天，与阴天出现在第2天到第6天之间，天气转换的次数不同，要分开计数。",
        "working": "第1天是晴天，且7天中恰有6天晴天，所以第2天到第7天中恰好有一天是阴天。整个过程共有6次天气过渡（第1天到第2天，第2天到第3天，……，第6天到第7天），每次过渡保持不变的概率为3/4，改变的概率为1/4。情形一，阴天出现在第7天：第1天到第6天全是晴天，只有最后一次过渡发生改变，即5次保持、1次改变，概率为(3/4)^5 × (1/4) = 243/4096。情形二，阴天出现在第k天（k = 2, 3, 4, 5, 6）：天气先由晴变阴（概率1/4），因为第7天必须是晴天，所以第二天必须再由阴变回晴（概率1/4），其余4次过渡全部保持（概率3/4）。这就是与情形一的关键区别：中间的阴天需要两次改变，而第7天的阴天只需一次改变。因此每个k对应的概率为(3/4)^4 × (1/4)^2 = 81/4096，k共有5种取法，合计5 × 81/4096 = 405/4096。汇总：两种情形互不相交，所以总概率为243/4096 + 405/4096 = 648/4096 = 81/512。因为81 = 3^4与512 = 2^9互质，所以m = 81，n = 512，m+n = 593。"
      }
    }
  },
  {
    "number": 2,
    "answer": "119",
    "tags": [
      "coordinate-geometry",
      "rectangle",
      "parallelogram"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면에서 직사각형 R1의 꼭짓점은 (0,0), (8,0), (8,5), (0,5)이고, 직사각형 R2의 꼭짓점은 (3,2), (11,2), (11,7), (3,7)이다. 평행사변형 P의 꼭짓점은 (1,1), (5,1), (25/2,6), (17/2,6)이다. 세 도형 R1, R2, P에 모두 포함되는 영역의 넓이가 서로소인 양의 정수 p, q에 대해 p/q일 때, p+q의 값을 구하시오.",
        "hint": "먼저 두 직사각형의 공통부분을 구한 뒤, 평행사변형의 두 기울어진 변이 놓인 직선의 식 2x-3y=-1, 2x-3y=7을 찾아 그 직사각형에서 잘려 나가는 두 삼각형의 넓이를 빼 보세요.",
        "working": "1단계: R1은 0≤x≤8, 0≤y≤5이고 R2는 3≤x≤11, 2≤y≤7이므로 공통부분 I는 3≤x≤8, 2≤y≤5인 5×3 직사각형이고 넓이는 15이다. 2단계: P의 두 수평 변은 y=1과 y=6이며 I의 y범위 2~5를 모두 포함한다. 기울어진 두 변은 (1,1)과 (17/2,6)을 지나는 직선, (5,1)과 (25/2,6)을 지나는 직선이다. 기울기가 모두 2/3이므로 각각 2x-3y=-1, 2x-3y=7이다(점 대입으로 확인: 2-3=-1, 17-18=-1, 10-3=7, 25-18=7). 따라서 P는 y가 1과 6 사이이고 -1≤2x-3y≤7인 영역이며, I에서 이 띠 밖의 부분만 제거하면 된다. 3단계: 2x-3y<-1인 부분은 y>(2x+1)/3인 영역이다. x=3에서 직선은 y=7/3이고 y=5와는 x=7에서 만난다. 따라서 이 부분은 꼭짓점이 (3,7/3), (3,5), (7,5)인 직각삼각형이고, 밑변 4, 높이 5-7/3=8/3이므로 넓이는 1/2×4×8/3=16/3이다. 4단계: 2x-3y>7인 부분은 y<(2x-7)/3인 영역이다. y=2에서 x=13/2이고 x=8에서 y=3이므로 꼭짓점이 (13/2,2), (8,2), (8,3)인 직각삼각형이며, 밑변 3/2, 높이 1이므로 넓이는 1/2×3/2×1=3/4이다. 두 삼각형은 각각 2x−3y<−1과 2x−3y>7인 영역이므로 서로 겹칠 수 없다. 5단계: 구하는 넓이는 15-16/3-3/4=(180-64-9)/12=107/12이다. 107은 소수이므로 107/12는 기약분수이고 p=107, q=12이다. 따라서 p+q=119이다."
      },
      "en": {
        "prompt": "GFIELD original problem: In the coordinate plane, rectangle R1 has vertices (0,0), (8,0), (8,5), (0,5), and rectangle R2 has vertices (3,2), (11,2), (11,7), (3,7). Parallelogram P has vertices (1,1), (5,1), (25/2,6), (17/2,6). The region common to all three figures R1, R2, and P has area p/q for relatively prime positive integers p and q. Find p+q.",
        "hint": "First find the overlap of the two rectangles. Then find the equations 2x-3y=-1 and 2x-3y=7 of the slanted sides of P, and subtract the two triangles of that overlap that lie outside P.",
        "working": "Step 1: R1 is 0≤x≤8, 0≤y≤5 and R2 is 3≤x≤11, 2≤y≤7, so their overlap I is 3≤x≤8, 2≤y≤5, a 5 by 3 rectangle of area 15. Step 2: The horizontal sides of P lie on y=1 and y=6, which contain the y-range 2 to 5 of I. The slanted sides pass through (1,1),(17/2,6) and through (5,1),(25/2,6); both have slope 2/3, giving lines 2x-3y=-1 and 2x-3y=7 (check: 2-3=-1, 17-18=-1, 10-3=7, 25-18=7). So P is the set with 1≤y≤6 and -1≤2x-3y≤7, and we only remove the parts of I outside this strip. Step 3: The part with 2x-3y<-1 is y>(2x+1)/3. At x=3 the line is at y=7/3, and it meets y=5 at x=7. This part is the right triangle with vertices (3,7/3), (3,5), (7,5), with base 4 and height 5-7/3=8/3, so its area is 1/2×4×8/3=16/3. Step 4: The part with 2x-3y>7 is y<(2x-7)/3. The line meets y=2 at x=13/2 and x=8 at y=3, so this part is the right triangle with vertices (13/2,2), (8,2), (8,3), with base 3/2 and height 1, so its area is 1/2×3/2×1=3/4. The two triangles lie on opposite sides of the strip, so they do not overlap. Step 5: The common area is 15-16/3-3/4=(180-64-9)/12=107/12. Since 107 is prime, this fraction is in lowest terms, so p=107, q=12 and p+q=119."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 在坐标平面上，矩形R1的顶点为(0,0)、(8,0)、(8,5)、(0,5)，矩形R2的顶点为(3,2)、(11,2)、(11,7)、(3,7)。平行四边形P的顶点为(1,1)、(5,1)、(25/2,6)、(17/2,6)。三个图形R1、R2、P的公共部分面积为p/q，其中p、q为互质的正整数，求p+q。",
        "hint": "先求两个矩形的重叠部分，再求出P两条斜边所在直线2x-3y=-1与2x-3y=7，从重叠矩形中减去位于P之外的两个三角形。",
        "working": "第1步：R1为0≤x≤8，0≤y≤5，R2为3≤x≤11，2≤y≤7，所以两者的重叠部分I为3≤x≤8，2≤y≤5，是5×3的矩形，面积为15。第2步：P的两条水平边在y=1与y=6上，包含了I的y范围2到5。两条斜边分别过(1,1)与(17/2,6)、过(5,1)与(25/2,6)，斜率都是2/3，直线为2x-3y=-1与2x-3y=7（验证：2-3=-1，17-18=-1，10-3=7，25-18=7）。因此P就是满足1≤y≤6且-1≤2x-3y≤7的区域，只需去掉I中落在这个带形之外的部分。第3步：2x-3y<-1的部分即y>(2x+1)/3。x=3时直线在y=7/3，与y=5交于x=7。这一部分是顶点为(3,7/3)、(3,5)、(7,5)的直角三角形，底为4，高为5-7/3=8/3，面积为1/2×4×8/3=16/3。第4步：2x-3y>7的部分即y<(2x-7)/3。直线与y=2交于x=13/2，在x=8处y=3，这一部分是顶点为(13/2,2)、(8,2)、(8,3)的直角三角形，底为3/2，高为1，面积为1/2×3/2×1=3/4。两个三角形位于带形的两侧，互不重叠。第5步：公共面积为15-16/3-3/4=(180-64-9)/12=107/12。107是质数，故分数已约分，p=107，q=12，所以p+q=119。"
      }
    }
  },
  {
    "number": 3,
    "answer": "495",
    "tags": [
      "power-of-2",
      "factoring",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: a^2-b^2=2^10을 만족하는 양의 정수 순서쌍 (a,b)를 모두 찾아, 그 순서쌍들에 나타나는 a의 값을 모두 더한 값을 구하시오.",
        "hint": "좌변을 (a-b)(a+b)로 인수분해하면 두 인수의 곱이 2의 거듭제곱이므로 각각도 2의 거듭제곱이다. a-b=2^i, a+b=2^j로 놓고 i+j=10, 홀짝 조건, b가 양수라는 조건으로 i를 나누어 보세요.",
        "working": "a^2-b^2=(a-b)(a+b)=2^10이고 a, b가 양의 정수이므로 a-b와 a+b는 모두 양의 정수이다. 곱이 2의 거듭제곱이므로 각각 2의 거듭제곱이며, a-b=2^i, a+b=2^j (i, j는 음이 아닌 정수)로 놓을 수 있다. b>0이므로 a-b<a+b, 즉 i<j이고 i+j=10이다. 그러면 i는 0, 1, 2, 3, 4 중 하나이다(i=5이면 i=j가 되어 b=0이므로 불가능하고, i≥6이면 i>j라 불가능하다). 또 (a+b)+(a-b)=2a이므로 a-b와 a+b는 홀짝이 같아야 한다. 경우 i=0: a-b=1은 홀수, a+b=1024는 짝수라 홀짝이 달라 불가능하다. 경우 i=1: a-b=2, a+b=512이므로 a=257, b=255이다. 경우 i=2: a-b=4, a+b=256이므로 a=130, b=126이다. 경우 i=3: a-b=8, a+b=128이므로 a=68, b=60이다. 경우 i=4: a-b=16, a+b=64이므로 a=40, b=24이다. 검산: 257^2-255^2=2×512=1024, 130^2-126^2=4×256=1024, 68^2-60^2=8×128=1024, 40^2-24^2=16×64=1024이다. 따라서 해는 정확히 네 쌍이고 a의 합은 257+130+68+40=495이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Find all ordered pairs of positive integers (a,b) satisfying a^2-b^2=2^10, and compute the sum of the values of a that appear in these pairs.",
        "hint": "Factor the left side as (a-b)(a+b). Since the product is a power of 2, each factor is a power of 2. Write a-b=2^i and a+b=2^j, use i+j=10, the parity condition, and b>0 to split into cases on i.",
        "working": "We have a^2-b^2=(a-b)(a+b)=2^10, and since a and b are positive integers, both a-b and a+b are positive integers. Their product is a power of 2, so each is a power of 2: a-b=2^i and a+b=2^j with i, j nonnegative integers. Because b>0 we get a-b<a+b, so i<j, and i+j=10. Therefore i is one of 0, 1, 2, 3, 4 (i=5 would give i=j and b=0, which is not allowed, and i≥6 would force i>j). Also (a+b)+(a-b)=2a, so a-b and a+b must have the same parity. Case i=0: a-b=1 is odd while a+b=1024 is even, so the parities differ and there is no solution. Case i=1: a-b=2 and a+b=512 give a=257, b=255. Case i=2: a-b=4 and a+b=256 give a=130, b=126. Case i=3: a-b=8 and a+b=128 give a=68, b=60. Case i=4: a-b=16 and a+b=64 give a=40, b=24. Check: 257^2-255^2=2×512=1024, 130^2-126^2=4×256=1024, 68^2-60^2=8×128=1024, 40^2-24^2=16×64=1024. So there are exactly four pairs, and the sum of the a values is 257+130+68+40=495."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 求所有满足a^2-b^2=2^10的正整数有序对(a,b)，并求这些有序对中出现的a的值之和。",
        "hint": "把左边分解为(a-b)(a+b)。乘积是2的幂，所以每个因数也是2的幂。设a-b=2^i，a+b=2^j，利用i+j=10、奇偶性条件以及b>0，对i分情况讨论。",
        "working": "a^2-b^2=(a-b)(a+b)=2^10，且a、b为正整数，所以a-b与a+b都是正整数。它们的乘积是2的幂，故各自都是2的幂：a-b=2^i，a+b=2^j（i、j为非负整数）。因为b>0，所以a-b<a+b，即i<j，且i+j=10。于是i只能取0、1、2、3、4（i=5时i=j，得b=0，不允许；i≥6时会有i>j）。另外(a+b)+(a-b)=2a，所以a-b与a+b的奇偶性必须相同。情形i=0：a-b=1为奇数，a+b=1024为偶数，奇偶性不同，无解。情形i=1：a-b=2，a+b=512，得a=257，b=255。情形i=2：a-b=4，a+b=256，得a=130，b=126。情形i=3：a-b=8，a+b=128，得a=68，b=60。情形i=4：a-b=16，a+b=64，得a=40，b=24。验算：257^2-255^2=2×512=1024，130^2-126^2=4×256=1024，68^2-60^2=8×128=1024，40^2-24^2=16×64=1024。所以恰有四组解，a的值之和为257+130+68+40=495。"
      }
    }
  },
  {
    "number": 4,
    "answer": "165",
    "tags": [
      "partitions-and-compositions",
      "stars-and-bars",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양의 정수 7개를 순서대로 늘어놓은 (a1, a2, a3, a4, a5, a6, a7)이 a1+a2+a3+a4+a5+a6+a7 = 24를 만족하고, 앞에서 읽으나 뒤에서 읽으나 같습니다(a1=a7, a2=a6, a3=a5). 이런 순서쌍은 모두 몇 개입니까?",
        "hint": "대칭이므로 가운데 항 a4와 앞의 세 항 a1, a2, a3만 정하면 됩니다. 합이 24이므로 a4는 짝수입니다. a4의 값마다 별과 막대로 앞의 세 항을 셉니다.",
        "working": "대칭 조건 때문에 전체 합은 2(a1+a2+a3)+a4 = 24입니다. 그러므로 a4는 짝수이고, a4 = 2k로 두면 a1+a2+a3 = 12-k입니다. 세 양의 정수의 합이 s인 경우의 수는 별과 막대로 C(s-1, 2)입니다. a4 = 2k는 양수이고 a1+a2+a3 은 3 이상이어야 하므로 k는 1부터 9까지입니다. k=1이면 s=11이라 C(10,2)=45, k=2이면 C(9,2)=36, k=3이면 28, k=4이면 21, k=5이면 15, k=6이면 10, k=7이면 6, k=8이면 3, k=9이면 s=3이라 C(2,2)=1입니다. k=10이면 s=2로 불가능합니다. 모두 더하면 45+36+28+21+15+10+6+3+1 = 165입니다. 다른 방법으로 확인하면 C(2,2)+C(3,2)+...+C(10,2) = C(11,3) = 165로 같습니다. 따라서 답은 165입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: An ordered list of seven positive integers (a1, a2, a3, a4, a5, a6, a7) has sum 24 and reads the same forwards and backwards (a1=a7, a2=a6, a3=a5). How many such lists are there?",
        "hint": "By symmetry only the middle term a4 and the first three terms a1, a2, a3 are free. Since the total is 24, a4 must be even. For each value of a4, count the first three terms with stars and bars.",
        "working": "Because of the symmetry, the total is 2(a1+a2+a3) + a4 = 24. So a4 is even; write a4 = 2k, which gives a1+a2+a3 = 12-k. The number of ordered triples of positive integers with sum s is C(s-1, 2) by stars and bars. We need k at least 1 and s at least 3, so k runs from 1 to 9. For k=1, s=11 and C(10,2)=45; k=2 gives C(9,2)=36; k=3 gives 28; k=4 gives 21; k=5 gives 15; k=6 gives 10; k=7 gives 6; k=8 gives 3; k=9 has s=3 and gives C(2,2)=1. For k=10, s=2 is impossible. The total is 45+36+28+21+15+10+6+3+1 = 165. As a check, C(2,2)+C(3,2)+...+C(10,2) = C(11,3) = 165, which agrees. The answer is 165."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 由七个正整数按顺序排成的数组 (a1, a2, a3, a4, a5, a6, a7) 满足总和为24，并且正读反读相同（a1=a7，a2=a6，a3=a5）。这样的数组共有多少个？",
        "hint": "由于对称，只需确定中间项 a4 和前三项 a1, a2, a3。总和为24，所以 a4 一定是偶数。对 a4 的每个取值，用隔板法数前三项。",
        "working": "由对称性，总和为 2(a1+a2+a3) + a4 = 24。因此 a4 是偶数，设 a4 = 2k，则 a1+a2+a3 = 12-k。三个正整数之和为 s 的有序组数由隔板法等于 C(s-1, 2)。要求 k 至少为1，且 s 至少为3，所以 k 取 1 到 9。k=1 时 s=11，得 C(10,2)=45；k=2 得 C(9,2)=36；k=3 得 28；k=4 得 21；k=5 得 15；k=6 得 10；k=7 得 6；k=8 得 3；k=9 时 s=3，得 C(2,2)=1。k=10 时 s=2，不可能。总数为 45+36+28+21+15+10+6+3+1 = 165。验算：C(2,2)+C(3,2)+...+C(10,2) = C(11,3) = 165，结果一致。所以答案是165。"
      }
    }
  },
  {
    "number": 5,
    "answer": "95",
    "tags": [
      "arithmetic-sequence",
      "diophantine-equation",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 첫째 항이 a, 공차가 d인 양의 정수 등차수열이 있습니다(a, d는 모두 양의 정수). 첫째 항부터 여덟째 항까지의 합이 800이고, 셋째 항이 5의 배수입니다. 조건을 만족하는 a의 모든 값의 합을 구하시오.",
        "hint": "여덟 항의 합은 8a+28d입니다. 800과 비교하면 2a+7d = 200이 되고, 여기서 d가 짝수임을 알 수 있습니다. 셋째 항은 a+2d입니다.",
        "working": "여덟 항의 합은 8a+28d = 800이므로 양변을 4로 나누어 2a+7d = 200입니다. 2a와 200이 짝수이므로 7d도 짝수이고 d는 짝수입니다. d = 2k라 두면 a = 100-7k입니다. a가 양수이려면 k는 14 이하이고, k는 1 이상입니다. 셋째 항은 a+2d = 100-7k+4k = 100-3k입니다. 이것이 5의 배수이면 3k가 5의 배수이고, 3과 5는 서로소이므로 k가 5의 배수입니다. 1 이상 14 이하에서 k = 5 또는 10입니다. k=5이면 d=10, a=65이고 항은 65, 75, 85, ..., 135로 합이 520+280 = 800입니다. 셋째 항 85는 5의 배수입니다. k=10이면 d=20, a=30이고 합은 240+560 = 800이며 셋째 항 70은 5의 배수입니다. 따라서 a의 값은 65와 30이고 합은 95입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: A positive-integer arithmetic sequence has first term a and common difference d, where a and d are positive integers. The sum of its first eight terms is 800, and its third term is a multiple of 5. Find the sum of all possible values of a.",
        "hint": "The sum of eight terms is 8a+28d. Setting it equal to 800 gives 2a+7d = 200, which forces d to be even. The third term is a+2d.",
        "working": "The sum of the first eight terms is 8a+28d = 800. Dividing by 4 gives 2a+7d = 200. Since 2a and 200 are even, 7d is even, so d is even. Write d = 2k, so a = 100-7k. For a to be positive we need k at most 14, and k is at least 1. The third term is a+2d = 100-7k+4k = 100-3k. It is a multiple of 5 exactly when 3k is a multiple of 5, and since gcd(3,5) = 1 this means k is a multiple of 5. In the range 1 to 14, k = 5 or 10. For k=5 we get d=10 and a=65; the terms 65, 75, 85, ..., 135 sum to 520+280 = 800, and the third term 85 is a multiple of 5. For k=10 we get d=20 and a=30; the sum is 240+560 = 800 and the third term 70 is a multiple of 5. The possible values of a are 65 and 30, so the answer is 95."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 有一个正整数等差数列，首项为 a，公差为 d（a、d 均为正整数）。它的前八项之和为800，且第三项是5的倍数。求 a 所有可能取值之和。",
        "hint": "前八项之和为 8a+28d。令其等于800，得 2a+7d = 200，由此可知 d 是偶数。第三项是 a+2d。",
        "working": "前八项之和 8a+28d = 800，两边除以4得 2a+7d = 200。因为 2a 与 200 都是偶数，所以 7d 是偶数，d 为偶数。设 d = 2k，则 a = 100-7k。a 为正要求 k 不超过14，同时 k 至少为1。第三项为 a+2d = 100-7k+4k = 100-3k。它是5的倍数当且仅当 3k 是5的倍数，而 3 与 5 互质，所以 k 是5的倍数。在 1 到 14 之间，k = 5 或 10。k=5 时 d=10，a=65，各项 65, 75, 85, ..., 135 之和为 520+280 = 800，第三项85是5的倍数。k=10 时 d=20，a=30，和为 240+560 = 800，第三项70是5的倍数。所以 a 的可能值为 65 和 30，它们的和是95。"
      }
    }
  },
  {
    "number": 6,
    "answer": "169",
    "tags": [
      "3d-geometry",
      "coordinate-geometry",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 공간에서 사면체 ABCD는 꼭짓점 A에서 세 모서리 AB, AC, AD가 서로 수직이고, AB = 6, AC = 8, AD = 24입니다. 네 꼭짓점을 모두 지나는 구의 반지름을 R이라 할 때, R의 제곱을 구하시오.",
        "hint": "A를 원점으로, B, C, D를 각각 x축, y축, z축 위에 놓습니다. 구의 중심 P(x, y, z)에서 네 꼭짓점까지의 거리가 모두 같다는 식을 세웁니다.",
        "working": "A = (0,0,0), B = (6,0,0), C = (0,8,0), D = (0,0,24)로 둡니다. 중심 P = (x,y,z)는 네 꼭짓점에서 같은 거리에 있습니다. PA와 PB의 거리의 제곱을 같게 놓으면 x²+y²+z² = (x-6)²+y²+z²이므로 12x = 36, 즉 x = 3입니다. PA와 PC에서 같은 방법으로 16y = 64이므로 y = 4입니다. PA와 PD에서 48z = 576이므로 z = 12입니다. 따라서 P = (3,4,12)이고 R² = PA² = 9+16+144 = 169입니다. 검산하면 PB² = 9+16+144 = 169, PC² = 9+16+144 = 169, PD² = 9+16+(12-24)² = 9+16+144 = 169로 모두 같습니다. 그러므로 R = 13이고 R²은 169입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: In space, tetrahedron ABCD has three mutually perpendicular edges AB, AC, AD meeting at vertex A, with AB = 6, AC = 8, AD = 24. Let R be the radius of the sphere passing through all four vertices. Find R squared.",
        "hint": "Put A at the origin and B, C, D on the x-, y-, z-axes. The center P(x, y, z) is equally far from all four vertices, so write equal-distance equations with the distance formula.",
        "working": "Set A = (0,0,0), B = (6,0,0), C = (0,8,0), D = (0,0,24). The center P = (x,y,z) is equidistant from all four vertices. Equating PA squared and PB squared gives x²+y²+z² = (x-6)²+y²+z², so 12x = 36 and x = 3. Equating PA squared and PC squared gives 16y = 64, so y = 4. Equating PA squared and PD squared gives 48z = 576, so z = 12. Hence P = (3,4,12) and R² = PA² = 9+16+144 = 169. Check: PB² = 9+16+144 = 169, PC² = 9+16+144 = 169, and PD² = 9+16+(12-24)² = 9+16+144 = 169, all equal. So R = 13 and R squared is 169."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 空间中四面体 ABCD 在顶点 A 处的三条棱 AB、AC、AD 两两垂直，且 AB = 6，AC = 8，AD = 24。设经过四个顶点的球的半径为 R，求 R 的平方。",
        "hint": "把 A 放在原点，B、C、D 分别放在 x 轴、y 轴、z 轴上。球心 P(x, y, z) 到四个顶点的距离相等，用距离公式列出等距方程。",
        "working": "设 A = (0,0,0)，B = (6,0,0)，C = (0,8,0)，D = (0,0,24)。球心 P = (x,y,z) 到四个顶点距离相等。令 PA 的平方等于 PB 的平方，得 x²+y²+z² = (x-6)²+y²+z²，所以 12x = 36，x = 3。令 PA 的平方等于 PC 的平方，得 16y = 64，y = 4。令 PA 的平方等于 PD 的平方，得 48z = 576，z = 12。因此 P = (3,4,12)，R² = PA² = 9+16+144 = 169。验算：PB² = 9+16+144 = 169，PC² = 9+16+144 = 169，PD² = 9+16+(12-24)² = 9+16+144 = 169，全部相等。所以 R = 13，R 的平方为169。"
      }
    }
  },
  {
    "number": 7,
    "answer": "14",
    "tags": [
      "trigonometry",
      "diophantine-equation",
      "greatest-common-divisor",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 서로소인 양의 정수 x, y에 대하여 tan θ = x/y 이고 sin θ + cos θ = 7/5 인 예각 θ가 존재하는 모든 순서쌍 (x, y)에 대하여 x+y의 값을 더한 합을 구하시오.",
        "hint": "tan θ = x/y 이므로 빗변을 sqrt(x^2 + y^2)로 놓으면 sin θ = x/sqrt(x^2 + y^2), cos θ = y/sqrt(x^2 + y^2)입니다. 따라서 sin θ + cos θ = (x + y)/sqrt(x^2 + y^2) = 7/5 가 됩니다. 양변을 제곱해 분모를 없앤 뒤 x, y에 대한 이차 동차식을 만들고 인수분해하세요. 나온 두 경우 각각에서 서로소 조건과 예각 조건, 그리고 원래 식(제곱하기 전)이 성립하는지 반드시 확인하세요.",
        "working": "1) sin θ = x/sqrt(x^2 + y^2), cos θ = y/sqrt(x^2 + y^2) 이므로 (x + y)/sqrt(x^2 + y^2) = 7/5.\n2) 양변 제곱: 25(x + y)^2 = 49(x^2 + y^2) → 25x^2 + 50xy + 25y^2 = 49x^2 + 49y^2 → 24x^2 - 50xy + 24y^2 = 0 → 12x^2 - 25xy + 12y^2 = 0.\n3) 인수분해: (3x - 4y)(4x - 3y) = 0.\n4) 경우 1: 3x = 4y 이면 x/y = 4/3. 서로소이므로 (x, y) = (4, 3). 검산: sqrt(16 + 9) = 5, (4 + 3)/5 = 7/5 성립, tan θ = 4/3 > 0 이고 sin = 4/5, cos = 3/5 로 둘 다 양수라 예각.\n5) 경우 2: 4x = 3y 이면 x/y = 3/4. 서로소이므로 (x, y) = (3, 4). 검산: (3 + 4)/5 = 7/5 성립, sin = 3/5, cos = 4/5 로 예각.\n6) 서로소 조건 때문에 비 4/3, 3/4 에서 배수 (8, 6) 등은 제외되므로 해는 이 두 쌍뿐입니다.\n7) x + y 의 합: (4 + 3) + (3 + 4) = 14.\n자체 검산: 제곱해서 얻은 해 두 개 모두 원래 식 7/5 를 만족하므로 외래해는 없습니다. 답은 14."
      },
      "en": {
        "prompt": "GFIELD original problem: Find all ordered pairs (x, y) of relatively prime positive integers for which there exists an acute angle θ with tan θ = x/y and sin θ + cos θ = 7/5. Over all such ordered pairs, compute the sum of the values x + y.",
        "hint": "Since tan θ = x/y, take the hypotenuse sqrt(x^2 + y^2), so sin θ = x/sqrt(x^2 + y^2) and cos θ = y/sqrt(x^2 + y^2). Then sin θ + cos θ = (x + y)/sqrt(x^2 + y^2) = 7/5. Square both sides to clear the root and obtain a homogeneous quadratic in x and y, then factor it. For each resulting case, check the coprime condition, that the angle is acute, and that the original (unsquared) equation holds.",
        "working": "1) sin θ = x/sqrt(x^2 + y^2) and cos θ = y/sqrt(x^2 + y^2), so (x + y)/sqrt(x^2 + y^2) = 7/5.\n2) Square: 25(x + y)^2 = 49(x^2 + y^2), so 25x^2 + 50xy + 25y^2 = 49x^2 + 49y^2, giving 24x^2 - 50xy + 24y^2 = 0, i.e. 12x^2 - 25xy + 12y^2 = 0.\n3) Factor: (3x - 4y)(4x - 3y) = 0.\n4) Case 1: 3x = 4y gives x/y = 4/3. With gcd 1, (x, y) = (4, 3). Check: sqrt(16 + 9) = 5 and (4 + 3)/5 = 7/5 holds; sin = 4/5, cos = 3/5 are both positive, so θ is acute.\n5) Case 2: 4x = 3y gives x/y = 3/4. With gcd 1, (x, y) = (3, 4). Check: (3 + 4)/5 = 7/5 holds; sin = 3/5, cos = 4/5, acute.\n6) Coprimality forces the ratios 4/3 and 3/4 to be taken in lowest terms, so multiples such as (8, 6) are excluded. Only these two pairs remain.\n7) Sum of x + y: (4 + 3) + (3 + 4) = 14.\nSelf-check: both solutions satisfy the original unsquared equation, so there are no extraneous roots. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 求所有满足下列条件的互质正整数有序对 (x, y)：存在锐角 θ，使得 tan θ = x/y 且 sin θ + cos θ = 7/5。对所有这样的有序对，求 x + y 的值之和。",
        "hint": "由 tan θ = x/y，取斜边为 sqrt(x^2 + y^2)，则 sin θ = x/sqrt(x^2 + y^2)，cos θ = y/sqrt(x^2 + y^2)。于是 sin θ + cos θ = (x + y)/sqrt(x^2 + y^2) = 7/5。两边平方去掉根号，得到关于 x、y 的齐次二次式并因式分解。对每一种情形，都要检验互质条件、θ 是否为锐角，以及平方前的原方程是否成立。",
        "working": "1) sin θ = x/sqrt(x^2 + y^2)，cos θ = y/sqrt(x^2 + y^2)，所以 (x + y)/sqrt(x^2 + y^2) = 7/5。\n2) 平方：25(x + y)^2 = 49(x^2 + y^2)，即 25x^2 + 50xy + 25y^2 = 49x^2 + 49y^2，得 24x^2 - 50xy + 24y^2 = 0，即 12x^2 - 25xy + 12y^2 = 0。\n3) 因式分解：(3x - 4y)(4x - 3y) = 0。\n4) 情形一：3x = 4y，则 x/y = 4/3，互质，故 (x, y) = (4, 3)。检验：sqrt(16 + 9) = 5，(4 + 3)/5 = 7/5 成立；sin = 4/5，cos = 3/5 均为正，θ 为锐角。\n5) 情形二：4x = 3y，则 x/y = 3/4，互质，故 (x, y) = (3, 4)。检验：(3 + 4)/5 = 7/5 成立；sin = 3/5，cos = 4/5，为锐角。\n6) 由于要求互质，比值必须取最简形式，(8, 6) 等倍数被排除，因此只有这两对。\n7) x + y 之和：(4 + 3) + (3 + 4) = 14。\n自检：两个解都满足平方前的原方程，没有增根。答案为 14。"
      }
    }
  },
  {
    "number": 8,
    "answer": "40",
    "tags": [
      "absolute-value",
      "function",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 함수 f(x) = |x - 3| + |2x + 4| 에 대하여 f(x) ≤ 60 을 만족하는 정수 x의 개수를 구하시오.",
        "hint": "절댓값 안의 식이 0이 되는 점은 x = 3 과 x = -2 입니다. 이 두 점으로 수직선을 x < -2, -2 ≤ x < 3, x ≥ 3 세 구간으로 나누고, 각 구간에서 절댓값을 벗겨 f(x)를 일차식으로 쓰세요. 각 구간에서 부등식 f(x) ≤ 60 을 풀되, 반드시 그 구간의 범위와 겹치는 정수만 세고 경계값(x = -2, x = 3)이 중복 계산되지 않게 하세요.",
        "working": "f(x) = |x - 3| + |2x + 4|, 경계점은 x = 3, x = -2.\n구간 A: x ≥ 3. f(x) = (x - 3) + (2x + 4) = 3x + 1. 3x + 1 ≤ 60 → x ≤ 59/3 = 19.67 → x ≤ 19. 따라서 x = 3, 4, ..., 19 로 17개. (검산: f(19) = 16 + 42 = 58 ≤ 60, f(20) = 17 + 44 = 61 > 60)\n구간 B: -2 ≤ x < 3. f(x) = (3 - x) + (2x + 4) = x + 7. x + 7 ≤ 60 → x ≤ 53 이므로 구간 전체가 성립. 정수 x = -2, -1, 0, 1, 2 로 5개. (f(-2) = 5 + 0 = 5, f(2) = 1 + 8 = 9)\n구간 C: x < -2. f(x) = (3 - x) + (-2x - 4) = -3x - 1. -3x - 1 ≤ 60 → x ≥ -61/3 = -20.33 → x ≥ -20. 따라서 x = -20, -19, ..., -3 으로 18개. (검산: f(-20) = 23 + 36 = 59 ≤ 60, f(-21) = 24 + 38 = 62 > 60)\n세 구간은 서로 겹치지 않으므로 합하면 17 + 5 + 18 = 40.\n자체 검산: 정수 범위는 -20 부터 19 까지로 40개이고 그 안의 모든 정수가 조건을 만족하며 양 끝 바깥은 모두 실패합니다. 답은 40."
      },
      "en": {
        "prompt": "GFIELD original problem: For the function f(x) = |x - 3| + |2x + 4|, find the number of integers x satisfying f(x) ≤ 60.",
        "hint": "The expressions inside the absolute values vanish at x = 3 and x = -2. Use these two breakpoints to split the number line into x < -2, -2 ≤ x < 3, and x ≥ 3, and rewrite f(x) as a linear expression on each piece. Solve f(x) ≤ 60 on each piece, count only integers that lie inside that piece's range, and make sure the boundary values x = -2 and x = 3 are not counted twice.",
        "working": "f(x) = |x - 3| + |2x + 4| with breakpoints x = 3 and x = -2.\nPiece A: x ≥ 3. f(x) = (x - 3) + (2x + 4) = 3x + 1. 3x + 1 ≤ 60 gives x ≤ 59/3 = 19.67, so x ≤ 19. Integers 3, 4, ..., 19: 17 values. (Check: f(19) = 16 + 42 = 58 ≤ 60, f(20) = 17 + 44 = 61 > 60.)\nPiece B: -2 ≤ x < 3. f(x) = (3 - x) + (2x + 4) = x + 7. x + 7 ≤ 60 gives x ≤ 53, true for the whole piece. Integers -2, -1, 0, 1, 2: 5 values. (f(-2) = 5 + 0 = 5, f(2) = 1 + 8 = 9.)\nPiece C: x < -2. f(x) = (3 - x) + (-2x - 4) = -3x - 1. -3x - 1 ≤ 60 gives x ≥ -61/3 = -20.33, so x ≥ -20. Integers -20, -19, ..., -3: 18 values. (Check: f(-20) = 23 + 36 = 59 ≤ 60, f(-21) = 24 + 38 = 62 > 60.)\nThe pieces do not overlap, so the total is 17 + 5 + 18 = 40.\nSelf-check: the solution set is every integer from -20 through 19, which is 40 integers, and both neighbors outside fail. The answer is 40."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 对函数 f(x) = |x - 3| + |2x + 4|，求满足 f(x) ≤ 60 的整数 x 的个数。",
        "hint": "绝对值内的式子在 x = 3 和 x = -2 处为零。以这两个分界点把数轴分成 x < -2、-2 ≤ x < 3、x ≥ 3 三段，在每一段上去掉绝对值，把 f(x) 写成一次式。在每一段内解 f(x) ≤ 60，只统计落在该段范围内的整数，并注意分界值 x = -2 与 x = 3 不要重复计数。",
        "working": "f(x) = |x - 3| + |2x + 4|，分界点为 x = 3 和 x = -2。\n区间 A：x ≥ 3。f(x) = (x - 3) + (2x + 4) = 3x + 1。3x + 1 ≤ 60 得 x ≤ 59/3 = 19.67，即 x ≤ 19。整数 3, 4, ..., 19 共 17 个。（检验：f(19) = 16 + 42 = 58 ≤ 60，f(20) = 17 + 44 = 61 > 60。）\n区间 B：-2 ≤ x < 3。f(x) = (3 - x) + (2x + 4) = x + 7。x + 7 ≤ 60 得 x ≤ 53，整段都成立。整数 -2, -1, 0, 1, 2 共 5 个。（f(-2) = 5 + 0 = 5，f(2) = 1 + 8 = 9。）\n区间 C：x < -2。f(x) = (3 - x) + (-2x - 4) = -3x - 1。-3x - 1 ≤ 60 得 x ≥ -61/3 = -20.33，即 x ≥ -20。整数 -20, -19, ..., -3 共 18 个。（检验：f(-20) = 23 + 36 = 59 ≤ 60，f(-21) = 24 + 38 = 62 > 60。）\n三段互不重叠，总数为 17 + 5 + 18 = 40。\n自检：解集恰为 -20 到 19 的所有整数，共 40 个，两端之外的相邻整数都不满足。答案为 40。"
      }
    }
  },
  {
    "number": 9,
    "answer": "56",
    "tags": [
      "trapezoid",
      "coordinate-geometry",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면 위에 네 점 A(0, 0), B(21, 0), D(9, 12) 와 점 C(c, 12) 가 있다. 변 AB와 변 DC는 평행하고, BC = 13 이며, 0 < c < 21 이다. 사각형 ABCD의 둘레의 길이를 구하시오.",
        "hint": "C의 y좌표가 12이므로 DC는 AB와 평행한 수평선분이고, 사각형 ABCD는 AB와 DC를 밑변으로 하는 사다리꼴입니다. 먼저 거리 공식으로 BC = 13 을 이용해 c에 대한 방정식 (c - 21)^2 + 12^2 = 13^2 을 세우고 두 해를 모두 구하세요. 그다음 조건 0 < c < 21 로 알맞은 해를 고르세요. 마지막으로 네 변 AB, BC, CD, DA의 길이를 각각 계산해 더합니다.",
        "working": "1) C(c, 12), B(21, 0) 이므로 BC^2 = (c - 21)^2 + 12^2 = 169 → (c - 21)^2 = 169 - 144 = 25 → c - 21 = 5 또는 -5 → c = 26 또는 c = 16.\n2) 조건 0 < c < 21 에서 c = 26 은 제외, c = 16. 따라서 C(16, 12).\n3) DC와 AB는 모두 수평이므로 평행하고 사각형 A(0,0), B(21,0), C(16,12), D(9,12)는 순서대로 볼록한 사다리꼴입니다.\n4) 변의 길이: AB = 21. BC = sqrt(25 + 144) = 13. CD = 16 - 9 = 7. DA = sqrt(9^2 + 12^2) = sqrt(81 + 144) = sqrt(225) = 15.\n5) 둘레 = 21 + 13 + 7 + 15 = 56.\n자체 검산: 높이 12, 두 밑변 21과 7이고 BC = 13 은 수평 차 5와 높이 12의 피타고라스 수(5, 12, 13), DA = 15 는 수평 차 9와 높이 12의 (9, 12, 15)로 확인됩니다. 답은 56."
      },
      "en": {
        "prompt": "GFIELD original problem: In the coordinate plane, let A(0, 0), B(21, 0), D(9, 12) and C(c, 12) be points. Side AB is parallel to side DC, BC = 13, and 0 < c < 21. Find the perimeter of quadrilateral ABCD.",
        "hint": "Because C has y-coordinate 12, segment DC is horizontal and parallel to AB, so ABCD is a trapezoid with bases AB and DC. First use the distance formula with BC = 13 to write (c - 21)^2 + 12^2 = 13^2 and find both solutions for c. Then use 0 < c < 21 to select the valid one. Finally compute the four side lengths AB, BC, CD, DA and add them.",
        "working": "1) With C(c, 12) and B(21, 0): BC^2 = (c - 21)^2 + 12^2 = 169, so (c - 21)^2 = 169 - 144 = 25, giving c - 21 = 5 or -5, so c = 26 or c = 16.\n2) The condition 0 < c < 21 rejects c = 26, so c = 16 and C = (16, 12).\n3) DC and AB are both horizontal, hence parallel, and A(0,0), B(21,0), C(16,12), D(9,12) form a convex trapezoid in that order.\n4) Side lengths: AB = 21. BC = sqrt(25 + 144) = 13. CD = 16 - 9 = 7. DA = sqrt(9^2 + 12^2) = sqrt(81 + 144) = sqrt(225) = 15.\n5) Perimeter = 21 + 13 + 7 + 15 = 56.\nSelf-check: the height is 12 and the bases are 21 and 7; BC = 13 matches the triple (5, 12, 13) and DA = 15 matches (9, 12, 15). The answer is 56."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 在坐标平面上有点 A(0, 0)、B(21, 0)、D(9, 12) 和点 C(c, 12)。边 AB 与边 DC 平行，BC = 13，且 0 < c < 21。求四边形 ABCD 的周长。",
        "hint": "因为 C 的纵坐标为 12，所以 DC 是与 AB 平行的水平线段，ABCD 是以 AB 和 DC 为底的梯形。先用距离公式及 BC = 13 列出方程 (c - 21)^2 + 12^2 = 13^2，求出 c 的两个解。再由 0 < c < 21 选出合适的解。最后分别计算 AB、BC、CD、DA 四条边的长度并相加。",
        "working": "1) 由 C(c, 12)、B(21, 0)：BC^2 = (c - 21)^2 + 12^2 = 169，所以 (c - 21)^2 = 169 - 144 = 25，c - 21 = 5 或 -5，故 c = 26 或 c = 16。\n2) 条件 0 < c < 21 排除 c = 26，所以 c = 16，C(16, 12)。\n3) DC 与 AB 都是水平线段，因此平行，A(0,0)、B(21,0)、C(16,12)、D(9,12) 依次构成凸梯形。\n4) 各边长：AB = 21。BC = sqrt(25 + 144) = 13。CD = 16 - 9 = 7。DA = sqrt(9^2 + 12^2) = sqrt(81 + 144) = sqrt(225) = 15。\n5) 周长 = 21 + 13 + 7 + 15 = 56。\n自检：高为 12，两底为 21 和 7；BC = 13 对应勾股数 (5, 12, 13)，DA = 15 对应 (9, 12, 15)。答案为 56。"
      }
    }
  },
  {
    "number": 10,
    "answer": "511",
    "tags": [
      "greatest-common-divisor",
      "recursion",
      "invariant"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 두 수가 각각 2^a - 1 꼴(a는 양의 정수)인 쌍으로 시작한다. 처음 쌍은 (2^63 - 1, 2^81 - 1)이다. 한 단계에서는 두 수가 다를 때, 작은 수를 M = 2^a - 1, 큰 수를 N = 2^b - 1 (a < b)이라 하고 큰 수 N을 N - 2^(b-a) * M 으로 바꾼다. 두 수가 같아지면 과정이 끝난다. 끝났을 때의 공통된 값을 구하여라.",
        "hint": "한 단계 후 큰 수가 어떤 꼴이 되는지 직접 계산해 보라. N - 2^(b-a) * M = (2^b - 1) - (2^b - 2^(b-a)) = 2^(b-a) - 1 이므로 쌍은 항상 2^x - 1 꼴로 남고 지수에는 유클리드 호제법의 뺄셈 단계가 일어난다. 또 gcd(M, N - tM) = gcd(M, N) 이므로 두 수의 최대공약수는 불변량이다. 끝에는 두 수가 같은 값 g가 되므로 g = gcd(g, g)가 처음 두 수의 최대공약수와 같다.",
        "working": "계산: (2^b - 1) - 2^(b-a) * (2^a - 1) = 2^b - 1 - 2^b + 2^(b-a) = 2^(b-a) - 1. 따라서 지수만 보면 (a, b)에서 (a, b-a)로 바뀐다. 지수 쌍을 따라가면 (63, 81) -> 큰 지수 81이 81-63=18로 바뀌어 (63, 18) -> 63이 63-18=45로 바뀌어 (45, 18) -> 45가 27로 바뀌어 (27, 18) -> 27이 9로 바뀌어 (9, 18) -> 18이 18-9=9로 바뀌어 (9, 9). 총 5단계이고 마지막 쌍은 (2^9 - 1, 2^9 - 1)이다. 불변량: 임의의 정수 t에 대해 gcd(M, N - tM) = gcd(M, N)이므로 각 단계에서 두 수의 gcd는 변하지 않는다. 끝의 쌍이 (g, g)이면 gcd는 g이므로 g = gcd(2^63 - 1, 2^81 - 1)이다. 마지막 쌍에서 g = 2^9 - 1 = 511. 확인: 511 = 7 * 73이고 63과 81이 모두 9의 배수이므로 2^9 - 1이 두 수를 모두 나눈다. 답은 511."
      },
      "en": {
        "prompt": "GFIELD original problem: Start with the pair of numbers (2^63 - 1, 2^81 - 1), each of the form 2^a - 1 with a a positive integer. In one step, when the two numbers differ, let the smaller be M = 2^a - 1 and the larger be N = 2^b - 1 (a < b), and replace the larger number N by N - 2^(b-a) * M. The process stops when the two numbers are equal. Find the common value at the end.",
        "hint": "Compute directly what the larger number becomes after one step: N - 2^(b-a) * M = (2^b - 1) - (2^b - 2^(b-a)) = 2^(b-a) - 1. So the pair always keeps the form 2^x - 1, and the exponents undergo the subtraction steps of the Euclidean algorithm. Also gcd(M, N - tM) = gcd(M, N), so the gcd of the two numbers is an invariant. At the end the numbers are equal to some g, and gcd(g, g) = g must equal the gcd of the starting pair.",
        "working": "Computation: (2^b - 1) - 2^(b-a) * (2^a - 1) = 2^b - 1 - 2^b + 2^(b-a) = 2^(b-a) - 1. So on exponents (a, b) becomes (a, b-a). Following the exponent pairs: (63, 81) -> the larger exponent 81 becomes 81-63=18, giving (63, 18) -> 63 becomes 63-18=45, giving (45, 18) -> 45 becomes 27, giving (27, 18) -> 27 becomes 9, giving (9, 18) -> 18 becomes 18-9=9, giving (9, 9). That is 5 steps, and the final pair is (2^9 - 1, 2^9 - 1). Invariant: for any integer t, gcd(M, N - tM) = gcd(M, N), so each step preserves the gcd of the two numbers. If the final pair is (g, g) its gcd is g, hence g = gcd(2^63 - 1, 2^81 - 1). From the last pair, g = 2^9 - 1 = 511. Check: 511 = 7 * 73, and since 63 and 81 are both multiples of 9, 2^9 - 1 divides both numbers. The answer is 511."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 从数对 (2^63 - 1, 2^81 - 1) 出发，其中每个数都形如 2^a - 1（a为正整数）。每一步中，当两数不相等时，设较小的数为 M = 2^a - 1，较大的数为 N = 2^b - 1（a < b），并把较大的数 N 换成 N - 2^(b-a) * M。当两数相等时过程结束。求结束时两数的公共值。",
        "hint": "先直接计算一步之后较大的数变成什么：N - 2^(b-a) * M = (2^b - 1) - (2^b - 2^(b-a)) = 2^(b-a) - 1。所以数对始终保持 2^x - 1 的形式，指数部分经历的正是欧几里得算法的减法步骤。又因为 gcd(M, N - tM) = gcd(M, N)，两数的最大公约数是不变量。结束时两数都等于某个 g，而 gcd(g, g) = g 必等于初始数对的最大公约数。",
        "working": "计算：(2^b - 1) - 2^(b-a) * (2^a - 1) = 2^b - 1 - 2^b + 2^(b-a) = 2^(b-a) - 1。所以指数 (a, b) 变为 (a, b-a)。跟踪指数对：(63, 81) -> 较大指数81变为81-63=18，得 (63, 18) -> 63变为63-18=45，得 (45, 18) -> 45变为27，得 (27, 18) -> 27变为9，得 (9, 18) -> 18变为18-9=9，得 (9, 9)。共5步，最后数对为 (2^9 - 1, 2^9 - 1)。不变量：对任意整数 t，gcd(M, N - tM) = gcd(M, N)，所以每一步都保持两数的最大公约数。若最终数对为 (g, g)，其最大公约数为 g，因此 g = gcd(2^63 - 1, 2^81 - 1)。由最后的数对得 g = 2^9 - 1 = 511。验证：511 = 7 * 73，而63和81都是9的倍数，故 2^9 - 1 整除这两个数。答案为511。"
      }
    }
  },
  {
    "number": 11,
    "answer": "243",
    "tags": [
      "cyclic-quadrilateral",
      "ptolemys-theorem",
      "brahmaguptas-formula",
      "similarity"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 원에 내접하는 사각형 ABCD에서 AB = 7, BC = 24, CD = 15, DA = 20 이고 AC = 25 이다. 두 대각선 AC와 BD의 교점을 P라 할 때, 5 * BD + AP * PC 의 값을 구하여라.",
        "hint": "7^2 + 24^2 = 25^2 이고 15^2 + 20^2 = 25^2 이므로 각 B와 각 D는 직각이고 AC는 지름이다. 따라서 이 사각형은 실제로 존재한다. 프톨레마이오스 정리 AC * BD = AB * CD + AD * BC 로 BD를 구한다. 삼각형 ABD와 CBD는 밑변 BD를 공유하므로 넓이의 비가 AP : PC 이고, 각 A와 각 C의 사인이 같다는 점으로 이 비를 변의 곱의 비로 바꾼다. 마지막으로 AP * PC는 BP * PD 와 같음을 이용해 검산하고, 브라마굽타 공식으로 넓이도 확인한다.",
        "working": "존재성: 7^2 + 24^2 = 49 + 576 = 625 = 25^2, 15^2 + 20^2 = 225 + 400 = 625 = 25^2. 그러므로 AC를 지름으로 하는 원 위에서, B와 D를 AC의 양쪽에 놓으면 AB = 7, BC = 24, CD = 15, DA = 20인 내접사각형이 생긴다. 프톨레마이오스: 25 * BD = 7 * 15 + 20 * 24 = 105 + 480 = 585 이므로 BD = 585/25 = 117/5, 즉 5 * BD = 117. 닮음: 원주각으로 △ABP∼△DCP, △ADP∼△BCP이다. 따라서 AP/DP=AB/CD=7/15이고 AP/BP=AD/BC=20/24=5/6이다. 두 비를 곱하면 AP^2/(BP·DP)=7/18이다. 교차하는 현의 정리로 BP·DP=AP·PC이므로 AP/PC=7/18이다. AP+PC=25에서 AP=7, PC=18, 따라서 AP·PC=126이다. 검산: 같은 방법으로 BP/PD = (AB * BC)/(AD * DC) = 168/300 = 14/25, BP = (14/39) * (117/5) = 42/5, PD = (25/39) * (117/5) = 15, BP * PD = 126 이어서 방멱 정리와 일치한다. 브라마굽타: s = (7 + 24 + 15 + 20)/2 = 33, 넓이^2 = (33-7)(33-24)(33-15)(33-20) = 26 * 9 * 18 * 13 = 54756 = 234^2, 직각삼각형 두 개의 넓이 84 + 150 = 234 와 일치한다. 구하는 값 = 117 + 126 = 243."
      },
      "en": {
        "prompt": "GFIELD original problem: Cyclic quadrilateral ABCD has AB = 7, BC = 24, CD = 15, DA = 20 and AC = 25. Let P be the intersection of diagonals AC and BD. Find the value of 5 * BD + AP * PC.",
        "hint": "Since 7^2 + 24^2 = 25^2 and 15^2 + 20^2 = 25^2, angles B and D are right angles and AC is a diameter, so the quadrilateral really exists. Use Ptolemy's theorem AC * BD = AB * CD + AD * BC to get BD. Triangles ABD and CBD share base BD, so their areas are in the ratio AP : PC, and since angles A and C have equal sines, this ratio becomes a ratio of products of sides. Finally check AP * PC against BP * PD by power of a point, and confirm the area with Brahmagupta's formula.",
        "working": "Existence: 7^2 + 24^2 = 49 + 576 = 625 = 25^2 and 15^2 + 20^2 = 225 + 400 = 625 = 25^2. So on the circle with diameter AC, placing B and D on opposite sides of AC gives a cyclic quadrilateral with AB = 7, BC = 24, CD = 15, DA = 20. Ptolemy: 25 * BD = 7 * 15 + 20 * 24 = 105 + 480 = 585, so BD = 585/25 = 117/5, i.e. 5 * BD = 117. Similarity: Inscribed angles give triangles ABP ~ DCP and ADP ~ BCP. Thus AP/DP = AB/CD = 7/15 and AP/BP = AD/BC = 20/24 = 5/6. Multiplying gives AP^2/(BP·DP)=7/18. By the intersecting chords theorem, BP·DP=AP·PC, so AP/PC=7/18. Since AP+PC=25, AP=7 and PC=18, hence AP·PC=126. Check: similarly BP/PD = (AB * BC)/(AD * DC) = 168/300 = 14/25, BP = (14/39) * (117/5) = 42/5, PD = (25/39) * (117/5) = 15, and BP * PD = 126, matching power of a point. Brahmagupta: s = (7 + 24 + 15 + 20)/2 = 33, area^2 = (33-7)(33-24)(33-15)(33-20) = 26 * 9 * 18 * 13 = 54756 = 234^2, matching the two right triangles 84 + 150 = 234. The requested value is 117 + 126 = 243."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 圆内接四边形 ABCD 中，AB = 7，BC = 24，CD = 15，DA = 20，且 AC = 25。设对角线 AC 与 BD 的交点为 P，求 5 * BD + AP * PC 的值。",
        "hint": "因为 7^2 + 24^2 = 25^2 且 15^2 + 20^2 = 25^2，所以角B和角D都是直角，AC是直径，这个四边形确实存在。用托勒密定理 AC * BD = AB * CD + AD * BC 求 BD。三角形 ABD 与 CBD 共用底边 BD，面积之比等于 AP : PC，又因为角A与角C的正弦相等，这个比值化为边的乘积之比。最后用相交弦定理核对 AP * PC 与 BP * PD，并用布拉马古普塔公式验证面积。",
        "working": "存在性：7^2 + 24^2 = 49 + 576 = 625 = 25^2，15^2 + 20^2 = 225 + 400 = 625 = 25^2。所以在以AC为直径的圆上，把B、D放在AC两侧，就得到 AB = 7，BC = 24，CD = 15，DA = 20 的圆内接四边形。托勒密：25 * BD = 7 * 15 + 20 * 24 = 105 + 480 = 585，故 BD = 585/25 = 117/5，即 5 * BD = 117。相似三角形：由圆周角相等，△ABP∼△DCP，△ADP∼△BCP。因此AP/DP=AB/CD=7/15，AP/BP=AD/BC=20/24=5/6。两式相乘得AP^2/(BP·DP)=7/18。由相交弦定理，BP·DP=AP·PC，所以AP/PC=7/18。又AP+PC=25，故AP=7，PC=18，AP·PC=126。 验算：同理 BP/PD = (AB * BC)/(AD * DC) = 168/300 = 14/25，BP = (14/39) * (117/5) = 42/5，PD = (25/39) * (117/5) = 15，BP * PD = 126，与相交弦定理一致。布拉马古普塔：s = (7 + 24 + 15 + 20)/2 = 33，面积^2 = (33-7)(33-24)(33-15)(33-20) = 26 * 9 * 18 * 13 = 54756 = 234^2，与两个直角三角形面积 84 + 150 = 234 一致。所求值为 117 + 126 = 243。"
      }
    }
  },
  {
    "number": 12,
    "answer": "32",
    "tags": [
      "expected-value",
      "random-walk",
      "recursive-probability"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 수직선 위의 점 0, 1, 2, 3, 4, 5, 6 에서 말이 점 2에서 출발한다. 말이 점 1, 2, 3, 4, 5 에 있으면 각각 확률 1/2로 한 칸 왼쪽 또는 한 칸 오른쪽으로 움직인다. 말이 점 0에 있으면 반드시 점 1로 움직인다. 말이 점 6에 도달하면 즉시 멈춘다. 말이 멈출 때까지 움직이는 횟수의 기댓값을 구하여라.",
        "hint": "점 i에서 출발할 때 멈출 때까지 움직이는 횟수의 기댓값을 E_i 라 하고 점화식을 세운다. E_6 = 0, E_0 = 1 + E_1, 1 <= i <= 5 이면 E_i = 1 + (E_(i-1) + E_(i+1))/2 이다. 이웃한 값의 차 d_i = E_i - E_(i+1) 을 정의하면 점화식이 d_i = d_(i-1) + 2 라는 간단한 식으로 바뀐다. 기댓값이 유한하다는 것은 이 구간이 작고 매 6번 안에 6에 도달할 확률이 양수라는 점에서 보장된다.",
        "working": "E_i를 점 i에서 시작할 때 기대 이동 횟수라 하자. 첫 이동 뒤 상태로 나누면 E_6 = 0, E_0 = 1 + E_1, 그리고 i = 1, 2, 3, 4, 5 에 대해 E_i = 1 + (1/2) * E_(i-1) + (1/2) * E_(i+1). d_i = E_i - E_(i+1) 로 두면 E_0 = 1 + E_1 에서 d_0 = 1. 1 <= i <= 5 일 때 식을 정리하면 2 * E_i = 2 + E_(i-1) + E_(i+1), 즉 E_i - E_(i+1) = 2 + (E_(i-1) - E_i), 따라서 d_i = d_(i-1) + 2. 그러므로 d_0 = 1, d_1 = 3, d_2 = 5, d_3 = 7, d_4 = 9, d_5 = 11. E_6 = 0 이므로 E_5 = d_5 = 11, E_4 = 11 + 9 = 20, E_3 = 20 + 7 = 27, E_2 = 27 + 5 = 32, E_1 = 32 + 3 = 35, E_0 = 35 + 1 = 36. 검산: E_0 = 1 + E_1 = 36 이고, E_1 = 1 + (36 + 32)/2 = 35, E_2 = 1 + (35 + 27)/2 = 32, E_3 = 1 + (32 + 20)/2 = 27, E_4 = 1 + (27 + 11)/2 = 20, E_5 = 1 + (20 + 0)/2 = 11 로 모두 성립한다. 일반식은 E_i = 36 - i^2 이다. 점 2에서 출발하므로 답은 E_2 = 32."
      },
      "en": {
        "prompt": "GFIELD original problem: A token moves on the points 0, 1, 2, 3, 4, 5, 6 of a number line and starts at point 2. When it is at point 1, 2, 3, 4 or 5, it moves one step left or one step right, each with probability 1/2. When it is at point 0, it moves to point 1 with certainty. The token stops immediately upon reaching point 6. Find the expected number of moves made before it stops.",
        "hint": "Let E_i be the expected number of moves until stopping when starting at point i, and write the recurrence. E_6 = 0, E_0 = 1 + E_1, and for 1 <= i <= 5, E_i = 1 + (E_(i-1) + E_(i+1))/2. Define the differences d_i = E_i - E_(i+1); the recurrence turns into the simple relation d_i = d_(i-1) + 2. Finiteness of the expectation holds because from any point there is a positive probability of reaching 6 within 6 moves, so the stopping time has a geometric tail.",
        "working": "Let E_i be the expected number of moves starting from point i. Conditioning on the first move gives E_6 = 0, E_0 = 1 + E_1, and for i = 1, 2, 3, 4, 5, E_i = 1 + (1/2) * E_(i-1) + (1/2) * E_(i+1). Put d_i = E_i - E_(i+1). From E_0 = 1 + E_1 we get d_0 = 1. For 1 <= i <= 5, rearranging gives 2 * E_i = 2 + E_(i-1) + E_(i+1), i.e. E_i - E_(i+1) = 2 + (E_(i-1) - E_i), so d_i = d_(i-1) + 2. Hence d_0 = 1, d_1 = 3, d_2 = 5, d_3 = 7, d_4 = 9, d_5 = 11. Since E_6 = 0, E_5 = d_5 = 11, E_4 = 11 + 9 = 20, E_3 = 20 + 7 = 27, E_2 = 27 + 5 = 32, E_1 = 32 + 3 = 35, E_0 = 35 + 1 = 36. Check: E_0 = 1 + E_1 = 36, E_1 = 1 + (36 + 32)/2 = 35, E_2 = 1 + (35 + 27)/2 = 32, E_3 = 1 + (32 + 20)/2 = 27, E_4 = 1 + (27 + 11)/2 = 20, E_5 = 1 + (20 + 0)/2 = 11, all consistent. The general formula is E_i = 36 - i^2. The start is point 2, so the answer is E_2 = 32."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 数轴上有点 0, 1, 2, 3, 4, 5, 6，一枚棋子从点 2 出发。当棋子在点 1, 2, 3, 4, 5 时，各以概率 1/2 向左或向右移动一格。当棋子在点 0 时，必定移动到点 1。棋子一到达点 6 就立即停止。求棋子停止前移动次数的期望值。",
        "hint": "设 E_i 为从点 i 出发直到停止的期望移动次数，并列出递推式：E_6 = 0，E_0 = 1 + E_1，当 1 <= i <= 5 时 E_i = 1 + (E_(i-1) + E_(i+1))/2。定义差 d_i = E_i - E_(i+1)，递推式化为简单的 d_i = d_(i-1) + 2。期望有限的理由是：从任意点出发，在6步之内到达点6的概率为正，所以停止时间的尾部是几何衰减的。",
        "working": "设 E_i 为从点 i 出发的期望移动次数。按第一步分类得 E_6 = 0，E_0 = 1 + E_1，且对 i = 1, 2, 3, 4, 5，E_i = 1 + (1/2) * E_(i-1) + (1/2) * E_(i+1)。令 d_i = E_i - E_(i+1)。由 E_0 = 1 + E_1 得 d_0 = 1。当 1 <= i <= 5 时，整理得 2 * E_i = 2 + E_(i-1) + E_(i+1)，即 E_i - E_(i+1) = 2 + (E_(i-1) - E_i)，所以 d_i = d_(i-1) + 2。于是 d_0 = 1，d_1 = 3，d_2 = 5，d_3 = 7，d_4 = 9，d_5 = 11。因为 E_6 = 0，所以 E_5 = d_5 = 11，E_4 = 11 + 9 = 20，E_3 = 20 + 7 = 27，E_2 = 27 + 5 = 32，E_1 = 32 + 3 = 35，E_0 = 35 + 1 = 36。验算：E_0 = 1 + E_1 = 36，E_1 = 1 + (36 + 32)/2 = 35，E_2 = 1 + (35 + 27)/2 = 32，E_3 = 1 + (32 + 20)/2 = 27，E_4 = 1 + (27 + 11)/2 = 20，E_5 = 1 + (20 + 0)/2 = 11，全部成立。通式为 E_i = 36 - i^2。棋子从点 2 出发，所以答案是 E_2 = 32。"
      }
    }
  },
  {
    "number": 13,
    "answer": "169",
    "tags": [
      "radical-axis",
      "power-of-a-point",
      "tangent-circles",
      "chord"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 두 원 w1, w2가 점 T에서 외접하고, w1의 반지름은 4이다. 두 원의 공통외접선이 w1과 A, w2와 B에서 접한다. T에서의 공통내접선(근축)이 직선 AB와 만나는 점을 M이라 하자. M을 지나는 직선이 w1과 두 점 U, V에서 만나고, M, U, V 순서로 놓이며 MU=4, UV=5이다. 두 원의 중심을 O1, O2라 할 때 (O1O2)^2의 값을 구하시오.",
        "hint": "점 M에서 w1에 대한 방멱을 두 가지로 계산한다. 하나는 할선 MU·MV이고, 다른 하나는 접선 MT의 제곱이다. M은 근축 위에 있으므로 MA=MT=MB가 되어 AB의 길이가 바로 나온다. 이어서 공통외접선의 길이 공식 AB^2=4·r1·r2로 w2의 반지름을 구하고, 외접하는 두 원에서는 O1O2=r1+r2임을 이용한다. 마지막에 O1O2를 직접 구해 직각삼각형으로 검산한다.",
        "working": "1) MV=MU+UV=4+5=9이므로 w1에 대한 M의 방멱은 MU·MV=4·9=36이다. 2) MT는 T에서 w1에 접하는 선(근축)의 일부이므로 방멱은 MT^2이다. 따라서 MT=6이다. 3) M에서 w1에 그은 두 접선의 길이는 같으므로 MA=MT=6이다. 같은 방법으로 w2에서 MB=MT=6이다. M은 A와 B 사이에 있으므로 AB=12이다. 4) 외접하는 두 원의 공통외접선 길이는 AB^2=4·r1·r2이다. 144=4·4·r2이므로 r2=9이다. 5) 외접이므로 O1O2=r1+r2=13이고 (O1O2)^2=169이다. 6) 검산: O1에서 O2B에 내린 수선을 생각하면 직각삼각형의 빗변이 O1O2, 한 변이 반지름의 차 9-4=5, 다른 변이 AB=12이다. 5^2+12^2=25+144=169=13^2이다. 또 MO1=√52이고 반지름은 4이다. 주어진 할선의 두 교점까지 거리 4와 9는 접선 길이의 제곱 MT²=36과 곱이 일치한다. 할선의 중점은 M에서 13/2만큼 떨어져 있으므로 중심에서 할선까지 거리의 제곱은 52−(13/2)^2=39/4<16이다. 따라서 이 직선은 반지름 4인 원과 실제로 교차한다. 답은 169이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Two circles w1 and w2 are externally tangent at T, and w1 has radius 4. A common external tangent touches w1 at A and w2 at B. The common internal tangent at T (the radical axis) meets line AB at M. A line through M meets w1 at two points U and V, in the order M, U, V, with MU=4 and UV=5. Let O1 and O2 be the centers. Find (O1O2)^2.",
        "hint": "Compute the power of M with respect to w1 in two ways: by the secant, MU·MV, and by the tangent, MT^2. Since M lies on the radical axis, MA=MT=MB, which gives the length AB immediately. Then use the common external tangent formula AB^2=4·r1·r2 to find the radius of w2, and use O1O2=r1+r2 for externally tangent circles. Finally verify with a right triangle built from the difference of the radii and the length AB.",
        "working": "1) MV=MU+UV=4+5=9, so the power of M with respect to w1 is MU·MV=4·9=36. 2) MT lies on the tangent to w1 at T (the radical axis), so the power also equals MT^2. Hence MT=6. 3) The two tangent segments from M to w1 are equal, so MA=MT=6. In the same way MB=MT=6 for w2. M is between A and B, so AB=12. 4) For externally tangent circles the common external tangent length satisfies AB^2=4·r1·r2. So 144=4·4·r2 and r2=9. 5) Because the circles are externally tangent, O1O2=r1+r2=13, so (O1O2)^2=169. 6) Check: in the right triangle with legs equal to the radius difference 9-4=5 and AB=12, the hypotenuse is O1O2, and 5^2+12^2=25+144=169=13^2. Also MO1^2=52 and the radius is 4. The specified distances 4 and 9 have product MT^2=36. The chord midpoint is 13/2 from M, so the squared distance from O1 to the secant line is 52−(13/2)^2=39/4<16. Thus the line intersects the radius-4 circle. The answer is 169."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 圆w1与圆w2在点T外切，w1的半径为4。两圆的一条公共外切线分别与w1、w2切于A、B。过T的公切线（根轴）与直线AB交于点M。过M的一条直线与w1交于U、V两点，点的顺序为M、U、V，且MU=4，UV=5。设两圆圆心为O1、O2，求(O1O2)^2的值。",
        "hint": "用两种方式计算M关于w1的幂：割线给出MU·MV，切线给出MT^2。M在根轴上，所以MA=MT=MB，从而直接得到AB的长度。再用公共外切线长公式AB^2=4·r1·r2求出w2的半径，并利用外切圆的O1O2=r1+r2。最后用半径差与AB构成的直角三角形检验结果。",
        "working": "1) MV=MU+UV=4+5=9，所以M关于w1的幂为MU·MV=4·9=36。2) MT在过T的w1切线（即根轴）上，所以幂也等于MT^2，故MT=6。3) 从M向w1所作两条切线长相等，所以MA=MT=6。同理对w2有MB=MT=6。M位于A、B之间，所以AB=12。4) 对外切的两圆，公共外切线长满足AB^2=4·r1·r2，即144=4·4·r2，得r2=9。5) 因为外切，O1O2=r1+r2=13，所以(O1O2)^2=169。6) 检验：以半径差9-4=5和AB=12为两条直角边的直角三角形，斜边就是O1O2，而5^2+12^2=25+144=169=13^2。另外，MO1^2=52，半径为4。题设两交点到M的距离4和9的乘积等于切线长平方MT^2=36。弦中点距M为13/2，因此O1到割线的距离平方为52−(13/2)^2=39/4<16，确实与半径为4的圆相交。答案是169。"
      }
    }
  },
  {
    "number": 14,
    "answer": "612",
    "tags": [
      "sum-of-factors",
      "multiplicative-order",
      "least-common-multiple",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2^12-1=4095로 둔다. N의 양의 약수 d>1 중에서, 법 d에 대한 2의 곱셈 위수(2^k ≡ 1 (mod d)을 만족하는 가장 작은 양의 정수 k)가 정확히 12인 d를 모두 찾아 더한다. 그 합을 1000으로 나눈 나머지를 구하시오.",
        "hint": "먼저 4095를 소인수분해하면 3^2·5·7·13이다. d의 위수는 d의 각 소인수 거듭제곱 부분의 위수들의 최소공배수이고, N의 모든 약수에서 2^12 ≡ 1 이므로 위수는 항상 12의 약수이다. 13을 포함하는 약수와 포함하지 않는 약수로 나누어 생각하자. 13에서 2의 위수가 12인지부터 확인해 보자.",
        "working": "1) 4095 = 3^2·5·7·13이다. 각 소인수 거듭제곱에서 2의 위수는 ord(3)=2, ord(9)=6, ord(5)=4, ord(7)=3, ord(13)=12이다. 2) d|2^12−1이므로 위수는 12의 약수이다. 13에 대해 2^1,2^2,2^3,2^4의 나머지는 2,4,8,3이고 2^6≡−1 (mod 13)이므로 12의 진약수 지수 중 1이 되는 경우가 없다. 따라서 ord_13(2)=12이다. 3) 13을 포함하는 d는 위수가 12의 배수이면서 12의 약수이므로 정확히 12이다. 이런 d의 합은 13·(1+3+9)·(1+5)·(1+7)=13·13·6·8=8112이다. 4) 13을 포함하지 않는 d=3^a·5^b·7^c (a=0,1,2, b,c=0,1)의 위수는 3^a, 5^b, 7^c 부분의 위수의 최소공배수이다. a에 따라 1,2,6, b에 따라 1,4, c에 따라 1,3이다. 5) 최소공배수가 12가 되려면 인수 4가 필요하다. 4는 오직 b=1(위수 4)에서만 나오므로 b=1이어야 한다. b=0이면 위수는 6의 약수여서 12가 될 수 없다. 6) 또 인수 3이 필요하다. 3은 c=1(위수 3) 또는 a=2(위수 6)에서 나온다. a=0 또는 1이면서 c=0이면 최소공배수는 4 또는 lcm(2,4)=4이므로 탈락이다(d=5, 15). 7) 따라서 가능한 경우는 (a,c)=(0,1): d=35, lcm(4,3)=12 / (1,1): d=105, lcm(2,4,3)=12 / (2,0): d=45, lcm(6,4)=12 / (2,1): d=315, lcm(6,4,3)=12이다. 이 4개의 합은 35+105+45+315=500이다. 8) 전체 합은 8112+500=8612이고, 1000으로 나눈 나머지는 612이다. 9) 검산: 13을 포함하는 약수는 3·2·2=12개로 (3^a, 5^b, 7^c의 가능한 선택 수 3·2·2)와 일치하고, 나머지 12개의 약수 중 조건을 만족하는 것은 위의 4개뿐이다. 따라서 답은 612이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2^12-1=4095. Among the positive divisors d>1 of N, find every d for which the multiplicative order of 2 modulo d (the least positive integer k with 2^k ≡ 1 (mod d)) is exactly 12, and add them up. Find the remainder when this sum is divided by 1000.",
        "hint": "First factor 4095 = 3^2·5·7·13. The order of 2 modulo d is the least common multiple of the orders modulo the prime power parts of d, and since 2^12 ≡ 1 for every divisor of N, the order always divides 12. Split the divisors into those containing 13 and those not containing 13. Start by checking whether the order of 2 modulo 13 is 12.",
        "working": "1) 4095 = 3^2·5·7·13. The orders of 2 are ord(3)=2, ord(9)=6, ord(5)=4, ord(7)=3, ord(13)=12. 2) Since d divides 2^12−1, its order divides 12. Modulo 13, 2^1, 2^2, 2^3, 2^4 leave remainders 2,4,8,3, and 2^6≡−1. None of the proper-divisor exponents of 12 gives 1, so ord_13(2)=12. 3) Any d containing 13 has an order that is a multiple of 12 and also divides 12, so it is exactly 12. The sum of these d is 13·(1+3+9)·(1+5)·(1+7)=13·13·6·8=8112. 4) For d without 13, write d=3^a·5^b·7^c with a=0,1,2 and b,c=0,1. The order is the lcm of the part orders: 1,2,6 for a; 1,4 for b; 1,3 for c. 5) To reach lcm 12 a factor 4 is needed. Only b=1 (order 4) supplies it, so b=1 is forced. If b=0 the order divides 6 and can never be 12. 6) A factor 3 is also needed, and it comes from c=1 (order 3) or a=2 (order 6). If a is 0 or 1 and c=0, the lcm is 4 (d=5 gives 4, d=15 gives lcm(2,4)=4), so these fail. 7) The valid cases are (a,c)=(0,1): d=35, lcm(4,3)=12; (1,1): d=105, lcm(2,4,3)=12; (2,0): d=45, lcm(6,4)=12; (2,1): d=315, lcm(6,4,3)=12. Their sum is 35+105+45+315=500. 8) The total is 8112+500=8612, and the remainder mod 1000 is 612. 9) Self-check: divisors containing 13 number 3·2·2=12, matching the product formula, and among the other 12 divisors exactly the four listed qualify. So the answer is 612."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 设N=2^12-1=4095。在N的所有大于1的正约数d中，找出使2模d的乘法阶（满足2^k ≡ 1 (mod d)的最小正整数k）恰好等于12的全部d，并求它们的和。求这个和除以1000的余数。",
        "hint": "先分解4095=3^2·5·7·13。d的阶等于d的各素数幂部分的阶的最小公倍数，而N的每个约数都满足2^12 ≡ 1，所以阶一定整除12。把约数分成含13和不含13两类来讨论。先检验2模13的阶是否为12。",
        "working": "1) 4095=3^2·5·7·13。2的阶分别为ord(3)=2，ord(9)=6，ord(5)=4，ord(7)=3，ord(13)=12。2) 因为d整除2^12−1，所以其阶整除12。模13时，2^1、2^2、2^3、2^4的余数分别为2、4、8、3，且2^6≡−1。12的真因数指数都不产生余数1，因此ord_13(2)=12。3) 含13的d，其阶是12的倍数且整除12，因此恰为12。这类d的和为13·(1+3+9)·(1+5)·(1+7)=13·13·6·8=8112。4) 不含13的d写成d=3^a·5^b·7^c，a=0,1,2，b,c=0,1。阶为各部分阶的最小公倍数：a对应1,2,6；b对应1,4；c对应1,3。5) 要使最小公倍数为12，必须有因数4。只有b=1（阶4）能提供，所以b必须为1。若b=0，阶整除6，永远不可能是12。6) 还需要因数3，它来自c=1（阶3）或a=2（阶6）。若a为0或1且c=0，最小公倍数为4（d=5时为4，d=15时lcm(2,4)=4），不满足。7) 符合条件的情形：(a,c)=(0,1)：d=35，lcm(4,3)=12；(1,1)：d=105，lcm(2,4,3)=12；(2,0)：d=45，lcm(6,4)=12；(2,1)：d=315，lcm(6,4,3)=12。它们的和为35+105+45+315=500。8) 总和为8112+500=8612，除以1000的余数为612。9) 自检：含13的约数共有3·2·2=12个，与乘积公式一致；其余12个约数中恰有上述4个满足条件。因此答案为612。"
      }
    }
  },
  {
    "number": 15,
    "answer": "470",
    "tags": [
      "parabola",
      "circle",
      "polynomial",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면에서 포물선 y=x^2과 원 x^2+y^2=2450을 생각하자. 부등식 y ≥ x^2과 x^2+y^2 ≤ 2450을 동시에 만족하는 정수 좌표의 점 (x, y)의 개수를 구하시오(경계 위의 점도 포함한다).",
        "hint": "y ≥ x^2이므로 x^2+y^2 ≤ 2450에서 x^4+x^2 ≤ 2450이 반드시 성립한다. 이 다항식 부등식은 (x^2-49)(x^2+50) ≤ 0으로 인수분해되므로 |x| ≤ 7이라는 유한한 범위로 줄어든다. 이어서 y의 상한을 구하면 모든 x에 대해 같은 값이 된다. 각 정수 x마다 y의 개수를 세어 더하고, 대칭성과 경계점 (7, 49)로 검산한다.",
        "working": "1) y ≥ x^2 ≥ 0이므로 y^2 ≥ x^4이다. 따라서 x^2+y^2 ≤ 2450이면 x^4+x^2 ≤ 2450이다. 2) x^4+x^2-2450=(x^2-49)(x^2+50)이다. x^2+50>0이므로 x^2 ≤ 49, 즉 |x| ≤ 7이다. 3) y의 상한: 49^2=2401 ≤ 2450-x^2 (x^2 ≤ 49이므로 2450-x^2 ≥ 2401)이고 50^2=2500>2450이므로 y의 최댓값은 모든 |x| ≤ 7에서 49이다. 따라서 각 x에서 가능한 y는 x^2, x^2+1, ..., 49이며 개수는 50-x^2이다. 4) x=0: 50개, x=±1: 49개씩, x=±2: 46개씩, x=±3: 41개씩, x=±4: 34개씩, x=±5: 25개씩, x=±6: 14개씩, x=±7: 1개씩이다. 5) 합은 50+2·(49+46+41+34+25+14+1)=50+2·210=470이다. 6) 검산: x=±7일 때 y=49 한 점뿐이며 49+2401=2450이므로 원과 포물선이 만나는 점 (±7, 49)와 일치한다. x=±8이면 x^4+x^2=4160>2450이므로 해가 없다. 답은 470이다."
      },
      "en": {
        "prompt": "GFIELD original problem: In the coordinate plane consider the parabola y=x^2 and the circle x^2+y^2=2450. Find the number of lattice points (x, y) with integer coordinates satisfying both y ≥ x^2 and x^2+y^2 ≤ 2450 (points on the boundaries are included).",
        "hint": "Because y ≥ x^2, the condition x^2+y^2 ≤ 2450 forces x^4+x^2 ≤ 2450. This polynomial inequality factors as (x^2-49)(x^2+50) ≤ 0, which reduces the problem to the finite range |x| ≤ 7. Next find the upper bound for y, which turns out to be the same for every such x. Count the y-values for each integer x, add them up, and check with symmetry and the boundary point (7, 49).",
        "working": "1) Since y ≥ x^2 ≥ 0, we have y^2 ≥ x^4. So x^2+y^2 ≤ 2450 implies x^4+x^2 ≤ 2450. 2) x^4+x^2-2450=(x^2-49)(x^2+50). Since x^2+50>0, we need x^2 ≤ 49, that is |x| ≤ 7. 3) Upper bound for y: for x^2 ≤ 49 we have 2450-x^2 ≥ 2401=49^2, while 50^2=2500>2450. So the largest y is 49 for every |x| ≤ 7. Hence for each x the allowed y are x^2, x^2+1, ..., 49, which is 50-x^2 values. 4) x=0: 50; x=±1: 49 each; x=±2: 46 each; x=±3: 41 each; x=±4: 34 each; x=±5: 25 each; x=±6: 14 each; x=±7: 1 each. 5) Total: 50+2·(49+46+41+34+25+14+1)=50+2·210=470. 6) Self-check: for x=±7 the only point is y=49, and 49+2401=2450, so (±7, 49) are exactly the intersection points of the circle and the parabola. For x=±8 we get x^4+x^2=4160>2450, so there is no solution. The answer is 470."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题： 在坐标平面上考虑抛物线y=x^2与圆x^2+y^2=2450。求同时满足y ≥ x^2和x^2+y^2 ≤ 2450的整点(x, y)的个数（边界上的点也计入）。",
        "hint": "由y ≥ x^2，条件x^2+y^2 ≤ 2450必然推出x^4+x^2 ≤ 2450。这个多项式不等式可分解为(x^2-49)(x^2+50) ≤ 0，从而把问题化为有限范围|x| ≤ 7。接着求y的上界，它对每个这样的x都相同。对每个整数x数出y的个数再求和，并用对称性和边界点(7, 49)检验。",
        "working": "1) 因为y ≥ x^2 ≥ 0，所以y^2 ≥ x^4。于是x^2+y^2 ≤ 2450推出x^4+x^2 ≤ 2450。2) x^4+x^2-2450=(x^2-49)(x^2+50)。由于x^2+50>0，必须x^2 ≤ 49，即|x| ≤ 7。3) y的上界：当x^2 ≤ 49时2450-x^2 ≥ 2401=49^2，而50^2=2500>2450，所以对每个|x| ≤ 7，y的最大值都是49。因此每个x对应的y取x^2, x^2+1, ..., 49，共50-x^2个。4) x=0：50个；x=±1：各49个；x=±2：各46个；x=±3：各41个；x=±4：各34个；x=±5：各25个；x=±6：各14个；x=±7：各1个。5) 总数为50+2·(49+46+41+34+25+14+1)=50+2·210=470。6) 自检：x=±7时只有y=49一个点，且49+2401=2450，所以(±7, 49)恰是圆与抛物线的交点。x=±8时x^4+x^2=4160>2450，无解。答案为470。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2021 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
