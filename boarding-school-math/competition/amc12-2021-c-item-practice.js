// GFIELD-authored, item-specific analogous practice linked to 2021 AMC 12C questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "3",
    "tags": [
      "factoring",
      "perfect-square"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대하여 (n+1)(n+13)이 완전제곱수이다. n의 값을 구하여라.",
        "hint": "두 인수를 가운데 수 n+7을 기준으로 나타내 보세요.",
        "working": "1. 완전제곱수를 m² (m은 0 이상의 정수)라 두면, (n+1)(n+13)=(n+7)²−36=m²이다. 따라서 (n+7−m)(n+7+m)=36이다.\n2. n≥1이므로 n+7≥8이고, m²=(n+7)²−36>0이다. 따라서 두 인수는 양의 정수이며 같은 홀짝이다.\n3. 36의 양의 인수쌍 중 두 수의 홀짝이 같은 경우는 (2, 18), (6, 6)이다. (6, 6)이면 n+7=6이어서 불가능하고, (2, 18)이면 n+7=10이므로 n=3이다.\n4. 확인하면 (3+1)(3+13)=64=8²이다. 따라서 답은 3이다."
      },
      "en": {
        "prompt": "For a positive integer n, the product (n+1)(n+13) is a perfect square. Find n.",
        "hint": "Rewrite the two factors using their midpoint, n+7.",
        "working": "1. Let the perfect square be m², where m is a nonnegative integer. Then (n+1)(n+13)=(n+7)²−36=m², so (n+7−m)(n+7+m)=36.\n2. Since n≥1, n+7≥8, and m²=(n+7)²−36>0. Thus the two factors are positive integers with the same parity.\n3. Up to order, the positive factor pairs of 36 with the same parity are (2, 18) and (6, 6). The pair (6, 6) gives n+7=6, which is impossible; (2, 18) gives n+7=10, so n=3.\n4. Check: (3+1)(3+13)=64=8². Therefore, the answer is 3."
      },
      "zh-Hans": {
        "prompt": "对于正整数 n，乘积 (n+1)(n+13) 是一个完全平方数。求 n。",
        "hint": "以中间数 n+7 为中心改写这两个因数。",
        "working": "1. 设这个完全平方数为 m²，其中 m 是非负整数。于是 (n+1)(n+13)=(n+7)²−36=m²，所以 (n+7−m)(n+7+m)=36。\n2. 因为 n≥1，所以 n+7≥8，且 m²=(n+7)²−36>0。因此这两个因数都是正整数，并且奇偶性相同。\n3. 不计顺序，36 的正因数对中两个因数奇偶性相同的只有 (2, 18) 和 (6, 6)。(6, 6) 会得到 n+7=6，不可能；(2, 18) 得到 n+7=10，所以 n=3。\n4. 验算：(3+1)(3+13)=64=8²。因此答案是 3。"
      }
    }
  },
  {
    "number": 2,
    "answer": "30",
    "tags": [
      "rectangle",
      "area"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형을 세로선 하나와 가로선 하나로 각각 직사각형의 끝까지 잘라 작은 직사각형 네 개로 나누었다. 왼쪽 위, 오른쪽 위, 왼쪽 아래 직사각형의 넓이가 각각 12 cm², 20 cm², 18 cm²일 때, 오른쪽 아래 직사각형의 넓이를 cm² 단위로 구하여라.",
        "hint": "같은 높이를 공유하는 위쪽 두 직사각형의 넓이 비를 이용하세요.",
        "working": "1. 왼쪽과 오른쪽 열의 너비를 각각 L, R이라 하고, 위쪽과 아래쪽 행의 높이를 각각 T, B라 하자.\n2. 위쪽 두 직사각형은 높이가 같으므로 R:L=20:12=5:3이다.\n3. 아래쪽 두 직사각형도 높이가 같으므로 넓이의 비가 너비의 비와 같다. 따라서 오른쪽 아래의 넓이는 18×5÷3=30 cm²이다."
      },
      "en": {
        "prompt": "A rectangle is divided into four smaller rectangles by one vertical cut and one horizontal cut, each extending all the way across it. The areas of the upper-left, upper-right, and lower-left rectangles are 12 cm², 20 cm², and 18 cm², respectively. Find the area of the lower-right rectangle, in cm².",
        "hint": "Use the area ratio of the two upper rectangles, which share a height.",
        "working": "1. Let the widths of the left and right columns be L and R, and the heights of the top and bottom rows be T and B.\n2. The upper rectangles share height T, so R:L=20:12=5:3.\n3. The lower rectangles also share a height, so their area ratio equals their width ratio. The lower-right area is therefore 18×5÷3=30 cm²."
      },
      "zh-Hans": {
        "prompt": "一个长方形被一条竖直线和一条水平线分成四个小长方形，两条线都贯穿整个长方形。左上、右上和左下小长方形的面积分别是 12 平方厘米、20 平方厘米和 18 平方厘米。求右下小长方形的面积，单位为平方厘米。",
        "hint": "利用上方两个小长方形的面积比；它们的高度相同。",
        "working": "1. 设左、右两列的宽分别为 L、R，上、下两行的高分别为 T、B。\n2. 上方两个小长方形的高相同，因此 R:L=20:12=5:3。\n3. 下方两个小长方形的高也相同，所以它们的面积比等于宽度比。因此右下小长方形的面积是 18×5÷3=30 平方厘米。"
      }
    }
  },
  {
    "number": 3,
    "answer": "6",
    "tags": [
      "distance-rate-and-time",
      "unit-conversion"
    ],
    "version": {
      "ko": {
        "prompt": "둘레가 1.2 km인 원형 트랙에서 두 주자가 같은 지점에서 동시에 출발해 서로 반대 방향으로 일정한 속력으로 달린다. A의 속력은 5 m/s이고 B의 속력은 18 km/h이다. 출발 순간의 만남은 세지 않을 때, 출발 후 세 번째로 만나는 것은 몇 분 뒤인가?",
        "hint": "반대 방향으로 달릴 때 두 주자의 속력은 만남 사이의 상대적인 이동 거리를 결정합니다.",
        "working": "1. 트랙의 둘레는 1200 m이고, B의 속력 18 km/h는 5 m/s이다.\n2. 서로 반대 방향으로 달리므로 두 주자의 상대 속력은 5+5=10 m/s이다.\n3. 두 주자가 만날 때마다 상대적으로 이동한 거리는 트랙 둘레만큼 늘어난다. 출발 후 첫째, 둘째, 셋째 만남은 상대 이동 거리가 각각 1200 m, 2400 m, 3600 m일 때이므로, 셋째 만남까지의 상대 이동 거리는 3600 m이다.\n4. 걸리는 시간은 3600÷10=360초=6분이다. 따라서 답은 6이다."
      },
      "en": {
        "prompt": "Two runners start together at the same point on a circular track with circumference 1.2 km and run at constant speeds in opposite directions. Runner A runs at 5 m/s, and Runner B runs at 18 km/h. How many minutes after the start do they meet for the third time, not counting their meeting at the start?",
        "hint": "When they run in opposite directions, their combined speed determines how quickly their relative distance changes.",
        "working": "1. The track circumference is 1200 m, and Runner B’s speed of 18 km/h is 5 m/s.\n2. Since they run in opposite directions, their relative speed is 5+5=10 m/s.\n3. Between successive meetings, their relative distance increases by one circumference. The first, second, and third meetings after the start occur at relative distances of 1200 m, 2400 m, and 3600 m, respectively. Thus the third meeting occurs after 3600 m of relative travel.\n4. The time is 3600÷10=360 seconds=6 minutes. Therefore, the answer is 6."
      },
      "zh-Hans": {
        "prompt": "两名跑步者同时从一条周长为 1.2 千米的圆形跑道上的同一点出发，以恒定速度朝相反方向跑。A 的速度是 5 米每秒，B 的速度是 18 千米每小时。不计出发时的相遇，他们在出发后第几分钟第三次相遇？",
        "hint": "两人朝相反方向跑时，他们的相对速度决定了相对路程增加的快慢。",
        "working": "1. 跑道周长是 1200 米，B 的速度 18 千米每小时等于 5 米每秒。\n2. 两人朝相反方向跑，因此相对速度是 5+5=10 米每秒。\n3. 每次相遇之间，两人的相对路程增加一个跑道周长。出发后的第一次、第二次和第三次相遇分别对应 1200 米、2400 米和 3600 米的相对路程。因此第三次相遇时的相对路程是 3600 米。\n4. 所需时间为 3600÷10=360 秒=6 分钟。因此答案是 6。"
      }
    }
  },
  {
    "number": 4,
    "answer": "5",
    "tags": [
      "prime",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "N을 1부터 15까지의 모든 정수의 곱이라 하자. p³이 N을 나누어떨어지게 하는 가장 큰 소수 p를 구하여라.",
        "hint": "소수 p의 거듭제곱이 N에 몇 번 들어가는지 배수의 개수로 세어 보세요.",
        "working": "1. N에서 소수 p의 지수는 p의 배수마다 한 개씩, p²의 배수마다 추가로 한 개씩 세어 구한다. p³의 배수마다 또 한 개를 더하는 식으로 계속한다.\n2. 15 이하의 소수는 2, 3, 5, 7, 11, 13뿐이다. p=2의 지수는 7+3+1=11, p=3의 지수는 5+1=6, p=5의 지수는 3이다.\n3. p=7의 지수는 2이고, p=11과 13의 지수는 각각 1이다. p>15인 소수는 N을 나누지 못한다.\n4. p³이 N을 나누려면 지수가 적어도 3이어야 하므로 가능한 소수는 2, 3, 5이다. 그중 가장 큰 소수는 5이다."
      },
      "en": {
        "prompt": "Let N be the product of all the integers from 1 through 15. Find the largest prime p such that p³ divides N.",
        "hint": "Count multiples to determine how many copies of a prime power occur in N.",
        "working": "1. The exponent of a prime p in N is found by counting one factor for each multiple of p, an additional factor for each multiple of p², and so on.\n2. The primes at most 15 are 2, 3, 5, 7, 11, and 13. The exponent of 2 in N is 7+3+1=11, that of 3 is 5+1=6, and that of 5 is 3.\n3. The exponent of 7 is 2, while the exponents of 11 and 13 are each 1. A prime greater than 15 does not divide N.\n4. For p³ to divide N, its exponent must be at least 3. The possible primes are 2, 3, and 5, and the largest is 5."
      },
      "zh-Hans": {
        "prompt": "令 N 为从 1 到 15 的所有整数的乘积。求最大的质数 p，使 p³ 能整除 N。",
        "hint": "通过计算倍数的个数，确定 N 中含有多少个某个质数的因子。",
        "working": "1. 在 N 中，质数 p 的指数可以这样计算：每个 p 的倍数贡献一个因子，每个 p² 的倍数再额外贡献一个因子，依此类推。\n2. 不超过 15 的质数是 2、3、5、7、11 和 13。2 在 N 中的指数是 7+3+1=11，3 的指数是 5+1=6，5 的指数是 3。\n3. 7 的指数是 2，而 11 和 13 的指数各为 1。大于 15 的质数不能整除 N。\n4. p³ 能整除 N 的条件是指数至少为 3。因此符合条件的质数是 2、3、5，其中最大的是 5。"
      }
    }
  },
  {
    "number": 5,
    "answer": "26",
    "tags": [
      "fencepost-counting",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "일직선 울타리를 따라 양 끝 기둥을 포함해 기둥 36개가 같은 간격으로 세워져 있다. 기둥 하나를 경계로 울타리를 두 구간으로 나누었더니 짧은 구간과 긴 구간의 길이의 비가 2:5였다. 긴 구간에 양 끝 기둥을 모두 포함하면 기둥은 몇 개인가?",
        "hint": "기둥의 개수보다 기둥 사이의 간격 개수를 먼저 세어 보세요.",
        "working": "1. 기둥이 36개이므로 기둥 사이의 간격은 36−1=35개이다.\n2. 간격의 길이가 모두 같고 경계가 기둥에 있으므로, 두 구간의 길이 비 2:5는 각 구간의 간격 개수의 비와 같다. 전체 35개를 2:5로 나누면 짧은 구간은 10개, 긴 구간은 25개 간격이다.\n3. 긴 구간의 양 끝에는 기둥이 각각 하나씩 있으므로, 그 구간의 기둥 수는 간격 수보다 1 많다. 따라서 25+1=26개이다."
      },
      "en": {
        "prompt": "Thirty-six posts are evenly spaced along a straight fence, with a post at each end. A post divides the fence into two sections whose lengths are in the ratio 2:5, shorter section to longer section. How many posts lie on the longer section, counting both of its endpoint posts?",
        "hint": "Count the gaps between posts before counting the posts themselves.",
        "working": "1. With 36 posts, there are 36−1=35 gaps between consecutive posts.\n2. All gaps have equal length, and the divider is a post, so the sections’ length ratio 2:5 is also the ratio of their numbers of gaps. Dividing 35 gaps in that ratio gives 10 gaps in the shorter section and 25 in the longer section.\n3. A section has one more endpoint post than gaps. Thus the longer section has 25+1=26 posts."
      },
      "zh-Hans": {
        "prompt": "一条直线形围栏上有 36 根间距相等的柱子，两端各有一根柱子。一根柱子将围栏分成两段，短段与长段的长度比为 2:5。长段两端的柱子都计算在内，长段上有多少根柱子？",
        "hint": "先数相邻柱子之间的间隔，再数柱子本身。",
        "working": "1. 有 36 根柱子，所以相邻柱子之间有 36−1=35 个间隔。\n2. 所有间隔长度相同，而且分界点是一根柱子，因此两段的长度比 2:5 也是它们的间隔数之比。把 35 个间隔按 2:5 分配，短段有 10 个间隔，长段有 25 个间隔。\n3. 每一段的柱子数比间隔数多 1。因此长段有 25+1=26 根柱子。"
      }
    }
  },
  {
    "number": 6,
    "answer": "45/2",
    "tags": [
      "angle-chasing",
      "isosceles-triangle",
      "square-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "정사각형 ABCD의 꼭짓점은 순서대로 A, B, C, D이다. 점 E는 선분 AC 위에 있고 AE=AB이다. ∠EBD의 크기를 도 단위로 구하여라.",
        "hint": "정사각형의 대각선이 이루는 각과 삼각형 ABE의 이등변 조건을 이용하여라.",
        "working": "1. 정사각형에서 ∠BAC=45°이다. 선분 AC는 AB보다 길므로 AE=AB인 점 E는 선분 AC 위에 하나뿐이며, ∠BAE=45°이다.\n2. AB=AE이므로 삼각형 ABE는 이등변삼각형이다. 따라서 ∠ABE=(180−45)÷2=67.5°이다.\n3. ∠ABC=90°이고, ∠ABD=45°<∠ABE이므로 BD는 BA와 BE 사이에 놓인다.\n4. 따라서 ∠EBD=∠ABE−∠ABD=67.5−45=22.5°=45/2°이다."
      },
      "en": {
        "prompt": "The vertices of square ABCD are in order A, B, C, D. Point E lies on diagonal segment AC and satisfies AE=AB. Find the measure of ∠EBD in degrees.",
        "hint": "Use the angle made by a square's diagonal and the isosceles condition in triangle ABE.",
        "working": "1. In a square, ∠BAC=45°. Since AC is longer than AB, there is exactly one point E on segment AC with AE=AB, and ∠BAE=45°.\n2. Because AB=AE, triangle ABE is isosceles, so ∠ABE=(180−45)÷2=67.5°.\n3. Since ∠ABC=90° and ∠ABD=45°<∠ABE, ray BD lies between rays BA and BE.\n4. Thus ∠EBD=∠ABE−∠ABD=67.5−45=22.5°=45/2°."
      },
      "zh-Hans": {
        "prompt": "正方形 ABCD 的顶点依次为 A、B、C、D。点 E 在线段 AC 上，且 AE=AB。求 ∠EBD 的度数。",
        "hint": "利用正方形对角线所成的角，以及三角形 ABE 的等腰条件。",
        "working": "1. 正方形中 ∠BAC=45°。对角线 AC 比边 AB 长，因此在线段 AC 上满足 AE=AB 的点 E 唯一，且 ∠BAE=45°。\n2. 因为 AB=AE，三角形 ABE 是等腰三角形，所以 ∠ABE=(180−45)÷2=67.5°。\n3. 由于 ∠ABC=90° 且 ∠ABD=45°<∠ABE，射线 BD 位于射线 BA 与 BE 之间。\n4. 因此 ∠EBD=∠ABE−∠ABD=67.5−45=22.5°=45/2°。"
      }
    }
  },
  {
    "number": 7,
    "answer": "6",
    "tags": [
      "mean",
      "expected-value"
    ],
    "version": {
      "ko": {
        "prompt": "실험에서 봉투 R, B, G 중 하나를 각각 1/2, 1/3, 1/6의 확률로 고른다. 그런 다음 고른 봉투에서 표를 하나 균등한 확률로 뽑는다. R에는 2와 10, B에는 3, 9, 15, G에는 1, x, 11이 적혀 있다. 뽑은 표의 수의 기댓값이 7일 때 x를 구하여라.",
        "hint": "각 봉투 안 숫자의 평균을 먼저 구한 다음, 봉투를 고를 확률로 가중하여라.",
        "working": "1. 각 봉투에서 표를 균등하게 뽑으므로 R, B, G의 평균은 각각 6, 9, (x+12)÷3이다.\n2. 첫 단계의 세 경우는 모두 포함되고 확률의 합은 1이다. 따라서 기댓값은 (1/2)×6+(1/3)×9+(1/6)×((x+12)÷3)=6+(x+12)÷18이다.\n3. 이 값이 7이므로 (x+12)÷18=1이고, x=6이다.\n4. 확인하면 x=6일 때 세 봉투의 평균은 6, 9, 6이고, 가중 평균은 3+3+1=7이다."
      },
      "en": {
        "prompt": "An experiment chooses envelope R, B, or G with probabilities 1/2, 1/3, and 1/6, respectively. Then one ticket is chosen uniformly from that envelope. R contains tickets labeled 2 and 10; B contains 3, 9, and 15; G contains 1, x, and 11. If the expected value of the number on the chosen ticket is 7, find x.",
        "hint": "First find the mean in each envelope, then weight those means by the envelope-selection probabilities.",
        "working": "1. Because a ticket is chosen uniformly within each envelope, the means for R, B, and G are 6, 9, and (x+12)÷3, respectively.\n2. The three first-stage outcomes exhaust all possibilities and their probabilities sum to 1. Thus the expected value is (1/2)×6+(1/3)×9+(1/6)×((x+12)÷3)=6+(x+12)÷18.\n3. Set this equal to 7: (x+12)÷18=1, so x=6.\n4. Check: when x=6, the three envelope means are 6, 9, and 6, giving weighted mean 3+3+1=7."
      },
      "zh-Hans": {
        "prompt": "一次实验以 1/2、1/3、1/6 的概率分别选中信封 R、B、G，然后从选中的信封中等概率抽出一张纸条。R 中的纸条写着 2 和 10；B 中写着 3、9、15；G 中写着 1、x、11。若抽出的纸条上的数的期望值为 7，求 x。",
        "hint": "先求每个信封内数字的平均数，再按选中各信封的概率加权。",
        "working": "1. 每个信封内的纸条都是等概率抽取的，因此 R、B、G 中数字的平均数分别是 6、9、(x+12)÷3。\n2. 第一阶段的三种情况涵盖了所有可能，且概率之和为 1。因此期望值为 (1/2)×6+(1/3)×9+(1/6)×((x+12)÷3)=6+(x+12)÷18。\n3. 令该值等于 7，得 (x+12)÷18=1，所以 x=6。\n4. 验算：x=6 时，三个信封内数字的平均数为 6、9、6，加权平均为 3+3+1=7。"
      }
    }
  },
  {
    "number": 8,
    "answer": "1260",
    "tags": [
      "least-common-multiple",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "세 신호음은 처음에 동시에 울린 뒤 각각 18분, 28분, 45분마다 반복해서 울린다. 처음 동시에 울린 시각으로부터 몇 분 뒤에 세 신호음이 가장 먼저 다시 동시에 울리는가?",
        "hint": "세 주기를 소인수분해하고 각 소인수의 가장 큰 지수를 취하여라.",
        "working": "1. 세 주기를 소인수분해하면 18=2×3², 28=2²×7, 45=3²×5이다.\n2. 다시 동시에 울리는 시간은 세 주기 모두의 배수여야 하며, 반대로 공배수이면 세 신호음이 함께 울린다.\n3. 따라서 가장 이른 시간은 최소공배수 2²×3²×5×7=1260분이다.\n4. 1260은 18, 28, 45로 각각 나누어떨어지고, 모든 공배수는 최소공배수의 배수이므로 더 이른 양의 시간은 없다."
      },
      "en": {
        "prompt": "Three signals sound together initially and then repeat every 18, 28, and 45 minutes, respectively. How many minutes after their initial simultaneous sound do they first sound together again?",
        "hint": "Factor the three periods into primes and use the greatest exponent of each prime.",
        "working": "1. The prime factorizations are 18=2×3², 28=2²×7, and 45=3²×5.\n2. Any later simultaneous sound must occur after a time divisible by all three periods; any common multiple makes all three sound together.\n3. The first such time is their least common multiple: 2²×3²×5×7=1260 minutes.\n4. Indeed, 1260 is divisible by 18, 28, and 45. Every common multiple is a multiple of the least common multiple, so no smaller positive time works."
      },
      "zh-Hans": {
        "prompt": "三个信号音一开始同时响起，之后分别每隔 18、28、45 分钟响一次。它们第一次再次同时响起是在最初同时响起多少分钟后？",
        "hint": "把三个周期分解成质因数，并取每个质因数出现的最高次数。",
        "working": "1. 三个周期的质因数分解分别为 18=2×3²、28=2²×7、45=3²×5。\n2. 再次同时响起的时间必须是三个周期的公倍数；任何公倍数都能使三个信号音同时响起。\n3. 因此最早的时间是它们的最小公倍数：2²×3²×5×7=1260 分钟。\n4. 验算：1260 能被 18、28、45 整除。所有公倍数都是最小公倍数的倍数，所以不存在更早的正时间。"
      }
    }
  },
  {
    "number": 9,
    "answer": "1",
    "tags": [
      "surface-area",
      "volume",
      "logarithm"
    ],
    "version": {
      "ko": {
        "prompt": "밑면이 한 변의 길이가 s단위인 정사각형이고 높이가 8단위인 직각기둥의 겉넓이가 1024제곱단위이다. 부피의 수치를 V, 겉넓이의 수치를 S라 할 때, log₂(V/S)의 값을 구하여라.",
        "hint": "두 정사각형 밑면과 네 직사각형 옆면의 넓이를 더해 s에 대한 식을 세워라.",
        "working": "1. 두 밑면의 넓이는 2s²이고, 네 옆면의 넓이는 4×8s=32s이다. 따라서 2s²+32s=1024이다.\n2. 정리하면 s²+16s−512=0, 즉 (s+32)(s−16)=0이다. 길이 s는 양수이므로 가능한 해는 s=16뿐이다.\n3. 부피의 수치는 V=16²×8=2048이고, 겉넓이의 수치는 S=1024이므로 V/S=2이다.\n4. 2¹=2이므로 log₂(V/S)=1이다."
      },
      "en": {
        "prompt": "A right prism has a square base of side length s units and a height of 8 units. Its total surface area is 1024 square units. Let V be the numerical value of its volume in cubic units and S the numerical value of its surface area in square units. Find log base 2 of V/S.",
        "hint": "Add the areas of the two square bases and four rectangular side faces to form an equation in s.",
        "working": "1. The two bases have total area 2s², and the four side faces have total area 4×8s=32s. Hence 2s²+32s=1024.\n2. Dividing by 2 and factoring gives s²+16s−512=0, or (s+32)(s−16)=0. Since a length is positive, the only possible value is s=16.\n3. The volume is V=16²×8=2048, and the given surface-area value is S=1024, so V/S=2.\n4. Since 2¹=2, log base 2 of V/S is 1."
      },
      "zh-Hans": {
        "prompt": "一个直棱柱的底面是边长为 s 个单位的正方形，高为 8 个单位，表面积为 1024 平方单位。设体积的数值为 V，表面积的数值为 S，求 log₂(V/S)。",
        "hint": "把两个正方形底面和四个长方形侧面的面积相加，列出关于 s 的方程。",
        "working": "1. 两个底面的总面积是 2s²，四个侧面的总面积是 4×8s=32s。因此 2s²+32s=1024。\n2. 两边除以 2 并因式分解，得 s²+16s−512=0，即 (s+32)(s−16)=0。边长为正，所以唯一可取的值是 s=16。\n3. 体积 V=16²×8=2048，表面积数值 S=1024，所以 V/S=2。\n4. 因为 2¹=2，所以 log₂(V/S)=1。"
      }
    }
  },
  {
    "number": 10,
    "answer": "99",
    "tags": [
      "modular-arithmetic",
      "number-base"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 숫자로 이루어진 세 자리 팔진수가 있다. 이 수를 7로 나누면 나머지가 1이고, 5로 나누면 나머지가 4이다. 가능한 수 중 십진수 값이 가장 작은 수를 구하여라.",
        "hint": "팔진수의 자릿값을 전개한 뒤, 7과 5에 대한 합동식으로 각 자릿수를 좁혀라.",
        "working": "1. 팔진수를 a, b, c로 쓰면 N=64a+8b+c이다. 64≡8≡1 (mod 7)이므로 a+b+c≡1 (mod 7), 또 64≡4, 8≡3 (mod 5)이므로 4a+3b+c≡4 (mod 5)이다.\n2. 가장 작은 수를 찾으려면 가능한 가장 작은 첫째 자리 a=1부터 본다. 이렇게 첫째 자리가 1인 해를 찾으면 첫째 자리가 2 이상인 수보다 모두 작다. 이때 b+c≡0 (mod 7), 3b+c≡0 (mod 5)이다.\n3. b를 0부터 확인한다. b=0이면 두 합동식에 맞는 c는 0뿐이라 b와 c가 같고, b=1이면 a와 같아 허용되지 않는다. b=2이면 첫 식에서 c=5이지만 둘째 식에 맞지 않는다. b=3이면 첫 식에서 c=4이지만 둘째 식에 맞지 않는다.\n4. b=4이면 첫 식에서 c=3이고, 둘째 식도 만족한다. 따라서 가장 작은 수는 143₈이다.\n5. 십진수로는 1×64+4×8+3=99이며, 99를 7로 나누면 나머지 1, 5로 나누면 나머지 4이다."
      },
      "en": {
        "prompt": "A three-digit base-8 numeral has distinct digits. When its value is divided by 7, the remainder is 1; when divided by 5, the remainder is 4. Find the smallest possible value of the numeral in base ten.",
        "hint": "Expand the base-8 place values, then use congruences modulo 7 and modulo 5 to narrow the digits.",
        "working": "1. Write the numeral's digits as a, b, c, so N=64a+8b+c. Since 64≡8≡1 (mod 7), a+b+c≡1 (mod 7); since 64≡4 and 8≡3 (mod 5), 4a+3b+c≡4 (mod 5).\n2. To minimize N, try the smallest possible leading digit a=1. Any numeral with a leading digit at least 2 is larger if a=1 yields a solution. The congruences then become b+c≡0 (mod 7) and 3b+c≡0 (mod 5).\n3. Check b in increasing order. If b=0, the only c satisfying both congruences is 0, repeating a digit. If b=1, it repeats a. If b=2, the first congruence forces c=5, which fails the second. If b=3, the first forces c=4, which also fails the second.\n4. If b=4, the first congruence forces c=3, and the second is satisfied. Thus the smallest numeral is 143₈.\n5. Its base-ten value is 1×64+4×8+3=99; 99 leaves remainders 1 and 4 upon division by 7 and 5, respectively."
      },
      "zh-Hans": {
        "prompt": "一个三位八进制数的各位数字互不相同。它除以 7 余 1，除以 5 余 4。求这个数写成十进制后的最小可能值。",
        "hint": "先展开八进制的位值，再利用模 7 和模 5 的同余关系缩小各位数字的范围。",
        "working": "1. 设这个八进制数的各位为 a、b、c，则 N=64a+8b+c。因为 64≡8≡1 (mod 7)，所以 a+b+c≡1 (mod 7)；又因为 64≡4、8≡3 (mod 5)，所以 4a+3b+c≡4 (mod 5)。\n2. 要使 N 最小，先取可能的最小首位 a=1。若能找到首位为 1 的解，它就小于所有首位至少为 2 的数。此时两个同余式变为 b+c≡0 (mod 7) 和 3b+c≡0 (mod 5)。\n3. 按 b 从小到大检查。若 b=0，两个同余式唯一共同允许的 c 是 0，导致数字重复；若 b=1，则与 a 重复。若 b=2，第一个同余式要求 c=5，但不满足第二个；若 b=3，第一个同余式要求 c=4，也不满足第二个。\n4. 若 b=4，第一个同余式要求 c=3，且第二个同余式也成立。因此最小的八进制数是 143₈。\n5. 换成十进制为 1×64+4×8+3=99；99 除以 7 和 5 分别余 1 和 4。"
      }
    }
  },
  {
    "number": 11,
    "answer": "15/2",
    "tags": [
      "chord",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "원 위의 서로 다른 세 점 A, B, C에 대하여 AC는 지름이고, AB=9, BC=12이다. 이 원의 반지름을 구하여라.",
        "hint": "지름에 대한 원주각은 직각이다.",
        "working": "1. AC는 지름이므로 ∠ABC=90°이다.\n2. 직각삼각형 ABC에서 피타고라스 정리에 따라 AC²=9²+12²=225이므로 AC=15이다.\n3. 반지름은 지름의 절반이므로 7.5이다. B가 지름의 어느 쪽 반원에 있더라도 이 계산은 같으므로 답은 하나이다."
      },
      "en": {
        "prompt": "Distinct points A, B, and C lie on a circle. AC is a diameter, AB=9, and BC=12. Find the radius of the circle.",
        "hint": "An inscribed angle subtending a diameter is a right angle.",
        "working": "1. Since AC is a diameter, ∠ABC=90°.\n2. By the Pythagorean theorem, AC²=AB²+BC²=9²+12²=225, so AC=15.\n3. The radius is half the diameter, so it is 7.5. Either possible semicircle containing B gives the same calculation and radius."
      },
      "zh-Hans": {
        "prompt": "圆上有互不相同的三点A、B、C。AC是直径，AB=9，BC=12。求这个圆的半径。",
        "hint": "直径所对的圆周角是直角。",
        "working": "1. 因为AC是直径，所以∠ABC=90°。\n2. 由勾股定理，AC²=AB²+BC²=9²+12²=225，因此AC=15。\n3. 半径是直径的一半，所以半径为7.5。无论B位于直径所分的哪一侧半圆，计算和半径都相同。"
      }
    }
  },
  {
    "number": 12,
    "answer": "5",
    "tags": [
      "binomial-theorem",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "정수 N=(1+4)^8−1에 대하여, N을 나누는 2의 가장 큰 거듭제곱을 2^e라 할 때 e를 구하여라.",
        "hint": "이항정리로 전개한 뒤 첫째 항과 나머지 항들의 2의 배수성을 비교하여라.",
        "working": "1. 이항정리에 따라 N=8·4+Σ(k=2부터 8까지) C(8,k)·4^k이다. 여기서 C(8,k)는 이항계수이다.\n2. 첫째 항은 8·4=32로, 2^5의 배수이지만 2^6의 배수는 아니다.\n3. k=2일 때 나머지 항은 C(8,2)·4²=28·16=448로 64의 배수이다. k≥3이면 4^k 자체가 64의 배수이므로 나머지 항은 모두 64의 배수이다.\n4. 따라서 N은 32에 64의 배수를 더한 수이므로 32의 배수이지만 64의 배수는 아니다. 그러므로 e=5이다."
      },
      "en": {
        "prompt": "Let N=(1+4)^8−1. Find the greatest integer e such that 2^e divides N.",
        "hint": "Expand by the binomial theorem and compare the first term with all the later terms.",
        "working": "1. By the binomial theorem, N=8·4+Σ from k=2 to 8 of C(8,k)·4^k, where C(8,k) is a binomial coefficient.\n2. The first term is 8·4=32, which is divisible by 2^5 but not by 2^6.\n3. For k=2, the term is C(8,2)·4²=28·16=448, divisible by 64. For every k≥3, 4^k is divisible by 64, so every later term is divisible by 64.\n4. Thus N is 32 plus a multiple of 64: it is divisible by 32 but not by 64. Therefore e=5."
      },
      "zh-Hans": {
        "prompt": "设N=(1+4)^8−1。求满足2^e整除N的最大整数e。",
        "hint": "用二项式定理展开，并比较首项与其余各项。",
        "working": "1. 由二项式定理，N=8·4+Σ（k从2到8）C(8,k)·4^k，其中C(8,k)是二项式系数。\n2. 首项为8·4=32，它能被2^5整除，但不能被2^6整除。\n3. 当k=2时，该项为C(8,2)·4²=28·16=448，能被64整除。当k≥3时，4^k本身能被64整除，因此其余各项也都能被64整除。\n4. 所以N等于32加上一个64的倍数，能被32整除但不能被64整除。因此e=5。"
      }
    }
  },
  {
    "number": 13,
    "answer": "-6",
    "tags": [
      "angle-bisector",
      "vector",
      "rationalizing-denominator"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 B=(1,0), C=(4,0)이다. AB=2, AC=√3인 삼각형 ABC에서 A의 내각 이등분선이 선분 BC와 만나는 점을 D라 하자. D의 x좌표를 a+b√3 (a와 b는 유리수)로 유일하게 나타낼 때 b를 구하여라.",
        "hint": "먼저 각의 이등분선 정리로 BD와 DC의 비를 구한 다음, 분모를 유리화하여라.",
        "working": "1. 각의 이등분선 정리에 따라 BD:DC=AB:AC=2:√3이다.\n2. B와 C의 위치벡터를 각각 b와 c라 하고 D의 위치벡터를 d라 하면, 내분점의 벡터식은 d=(√3·b+2·c)/(2+√3)이다. 따라서 D의 x좌표는 (√3·1+2·4)/(2+√3)=(8+√3)/(2+√3)이다.\n3. 분모의 켤레수 2−√3을 곱하면 x좌표는 (8+√3)(2−√3)=13−6√3이다.\n4. 따라서 유리수 a와 b에 대한 유일한 표현에서 b=−6이다. A가 BC의 위쪽 또는 아래쪽에 있는 두 경우에도 내각 이등분선은 같은 비율로 BC를 나누므로 결과는 같다."
      },
      "en": {
        "prompt": "In the coordinate plane, B=(1,0) and C=(4,0). In a triangle ABC with AB=2 and AC=√3, the internal angle bisector from A meets segment BC at D. Write the x-coordinate of D uniquely as a+b√3, where a and b are rational, and find b.",
        "hint": "First use the angle-bisector theorem to find the ratio BD:DC, then rationalize the denominator.",
        "working": "1. By the angle-bisector theorem, BD:DC=AB:AC=2:√3.\n2. Let b, c, and d denote the position vectors of B, C, and D. The vector for this division point is d=(√3·b+2·c)/(2+√3). Thus the x-coordinate of D is (√3·1+2·4)/(2+√3)=(8+√3)/(2+√3).\n3. Multiplying by the conjugate 2−√3 gives the x-coordinate (8+√3)(2−√3)=13−6√3.\n4. Therefore b=−6 in the unique expression with rational coefficients. The two possible positions of A, on either side of BC, give the same division point D and the same answer."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，B=(1,0)，C=(4,0)。设△ABC满足AB=2、AC=√3，从A引出的内角平分线与线段BC交于D。将D的横坐标唯一表示为a+b√3，其中a、b均为有理数，求b。",
        "hint": "先用角平分线定理求BD与DC的比，再将分母有理化。",
        "working": "1. 根据角平分线定理，BD:DC=AB:AC=2:√3。\n2. 设B、C、D的位置向量分别为b、c、d，则内分点的位置向量为d=(√3·b+2·c)/(2+√3)。因此D的横坐标为(√3·1+2·4)/(2+√3)=(8+√3)/(2+√3)。\n3. 乘以分母的共轭式2−√3，得到横坐标(8+√3)(2−√3)=13−6√3。\n4. 因此，在有理数系数的唯一表示中，b=−6。A位于BC上方或下方都给出相同的内分点D，所以没有其他结果。"
      }
    }
  },
  {
    "number": 14,
    "answer": "1/3",
    "tags": [
      "area-decomposition",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 D는 선분 AC 위의 점이고, ∠ABD=30°, ∠DBC=60°이다. AB=6√3, BC=12일 때, 삼각형 ABD의 넓이는 삼각형 ABC 넓이의 몇 분의 몇인지 구하여라.",
        "hint": "BD를 공통으로 이용해 두 작은 삼각형의 넓이비를 사인 넓이 공식으로 비교하여라.",
        "working": "1. D는 선분 AC 위에 있으므로 삼각형 ABD와 CBD가 삼각형 ABC를 나누며, 두 넓이의 합은 삼각형 ABC의 넓이이다.\n2. 두 작은 삼각형은 변 BD를 공유하므로 넓이비는 [ABD]:[CBD]=AB·sin∠ABD:BC·sin∠DBC이다.\n3. 이를 대입하면 [ABD]:[CBD]=(6√3·sin30°):(12·sin60°)=3√3:6√3=1:2이다.\n4. 따라서 전체 넓이는 3등분 중 3부분이고, ABD의 넓이는 그중 1부분이다. 구하는 비율은 1/3이다."
      },
      "en": {
        "prompt": "In triangle ABC, D lies on segment AC, ∠ABD=30°, and ∠DBC=60°. If AB=6√3 and BC=12, what fraction of the area of ABC is the area of ABD?",
        "hint": "Compare the areas of the two smaller triangles using their shared side BD and the sine-area formula.",
        "working": "1. Since D lies on segment AC, triangles ABD and CBD partition triangle ABC, so their areas add to the area of ABC.\n2. The two smaller triangles share side BD, so [ABD]:[CBD]=AB·sin∠ABD:BC·sin∠DBC.\n3. Substitution gives [ABD]:[CBD]=(6√3·sin30°):(12·sin60°)=3√3:6√3=1:2.\n4. The whole area is therefore three equal parts, of which ABD is one part. The required fraction is 1/3."
      },
      "zh-Hans": {
        "prompt": "在△ABC中，D在线段AC上，∠ABD=30°，∠DBC=60°。若AB=6√3、BC=12，求△ABD的面积占△ABC面积的几分之几。",
        "hint": "利用公共边BD和含正弦的三角形面积公式，比较两个小三角形的面积。",
        "working": "1. 因为D在线段AC上，△ABD和△CBD恰好把△ABC分成两部分，所以两小三角形的面积之和等于△ABC的面积。\n2. 两个小三角形共用边BD，因此[ABD]:[CBD]=AB·sin∠ABD:BC·sin∠DBC。\n3. 代入得[ABD]:[CBD]=(6√3·sin30°):(12·sin60°)=3√3:6√3=1:2。\n4. 所以整体面积分成3个相等的部分，△ABD占其中1部分。所求比例为1/3。"
      }
    }
  },
  {
    "number": 15,
    "answer": "3",
    "tags": [
      "vietas-formulas",
      "complex-number"
    ],
    "version": {
      "ko": {
        "prompt": "z²−(2+i)z+i=0의 두 복소수 근을 z₁, z₂라 하자. |z₁−z₂|²의 값을 구하여라.",
        "hint": "근을 직접 구하지 말고 비에타 정리로 (z₁−z₂)²을 만들어라.",
        "working": "1. 비에타 정리에 따라 z₁+z₂=2+i, z₁z₂=i이다.\n2. 항등식 (z₁−z₂)²=(z₁+z₂)²−4z₁z₂를 이용한다.\n3. 따라서 (z₁−z₂)²=(2+i)²−4i=3이다.\n4. 임의의 복소수 w에 대해 |w²|=|w|²이므로 |z₁−z₂|²=|(z₁−z₂)²|=|3|=3이다. 두 근의 순서를 바꾸어도 이 값은 변하지 않는다."
      },
      "en": {
        "prompt": "Let z₁ and z₂ be the two complex roots of z²−(2+i)z+i=0. Find |z₁−z₂|².",
        "hint": "Use Vieta’s formulas to find (z₁−z₂)² without solving for the roots.",
        "working": "1. By Vieta’s formulas, z₁+z₂=2+i and z₁z₂=i.\n2. Use the identity (z₁−z₂)²=(z₁+z₂)²−4z₁z₂.\n3. Thus (z₁−z₂)²=(2+i)²−4i=3.\n4. For any complex number w, |w²|=|w|². Hence |z₁−z₂|²=|(z₁−z₂)²|=|3|=3. Interchanging the two roots does not change this value."
      },
      "zh-Hans": {
        "prompt": "设z₁、z₂是方程z²−(2+i)z+i=0的两个复数根。求|z₁−z₂|²。",
        "hint": "不必直接求根；用韦达定理求出(z₁−z₂)²。",
        "working": "1. 由韦达定理，z₁+z₂=2+i，z₁z₂=i。\n2. 使用恒等式(z₁−z₂)²=(z₁+z₂)²−4z₁z₂。\n3. 因此(z₁−z₂)²=(2+i)²−4i=3。\n4. 对任意复数w都有|w²|=|w|²，所以|z₁−z₂|²=|(z₁−z₂)²|=|3|=3。交换两个根的次序不会改变结果。"
      }
    }
  },
  {
    "number": 16,
    "answer": "25",
    "tags": [
      "graph-theory",
      "extremal-argument"
    ],
    "version": {
      "ko": {
        "prompt": "연구소 10곳을 정점으로 하는 단순 그래프를 생각하자. 두 연구소가 직접 공동 연구를 하면 두 정점을 간선으로 잇는다. 서로 다른 세 연구소가 모두 서로 직접 공동 연구를 하는 경우는 없다. 가능한 공동 연구의 최대 개수를 구하여라.",
        "hint": "각 간선의 양 끝 정점의 차수를 함께 세어 보아라.",
        "working": "1. 연구소를 정점으로, 공동 연구를 간선으로 나타내고 간선 수를 m, 각 정점의 차수를 d_i라 하자. 그러면 모든 차수의 합은 2m이다.\n2. 간선 uv의 양 끝점의 이웃 집합은 서로소이다. 공통 이웃이 있다면 세 정점이 서로 모두 연결되어 조건에 어긋나므로 d_u+d_v≤10이다. 모든 간선에 대해 합하면 Σd_i²≤10m이다.\n3. 코시-슈바르츠 부등식으로 Σd_i²≥(2m)²÷10이므로 4m²≤100m이다. 따라서 m>0이면 m≤25이고, m=0일 때도 이 상한은 성립한다.\n4. 연구소를 5곳씩 두 무리로 나누고 서로 다른 무리에 속한 모든 쌍만 연결하면 삼각형 없이 간선 25개를 얻는다. 따라서 최댓값은 25이다."
      },
      "en": {
        "prompt": "Represent 10 research labs by the vertices of a simple graph, joining two vertices exactly when those labs collaborate directly. No three distinct labs all collaborate directly with one another. What is the greatest possible number of collaborations?",
        "hint": "Add the degrees at the two ends of each existing edge.",
        "working": "1. Let m be the number of edges and d_i the degree of vertex i. The sum of all degrees is 2m.\n2. For any edge uv, the neighbor sets of u and v are disjoint: a shared neighbor would form a triangle. Thus d_u+d_v≤10. Summing over all edges gives Σd_i²≤10m.\n3. By Cauchy–Schwarz, Σd_i²≥(2m)²÷10, so 4m²≤100m. Hence m≤25 when m>0; the bound also holds if m=0.\n4. Split the labs into two groups of five and join every pair from different groups. This gives 25 edges and no triangle, so the maximum is 25."
      },
      "zh-Hans": {
        "prompt": "把 10 个研究所看作简单图的顶点；两个研究所有直接合作时，就在对应顶点之间连一条边。不存在三个研究所两两之间都有直接合作的情况。最多能有多少项合作？",
        "hint": "对每条已有边，把两端顶点的度数相加。",
        "working": "1. 设边数为 m，顶点 i 的度为 d_i，则所有顶点的度数之和为 2m。\n2. 对任意边 uv，u 和 v 的邻点集合不相交；否则共同邻点会与 u、v 构成三角形。因此 d_u+d_v≤10。对所有边求和，得 Σd_i²≤10m。\n3. 由柯西–施瓦茨不等式，Σd_i²≥(2m)²÷10，所以 4m²≤100m。若 m>0，则 m≤25；m=0 时也满足此上界。\n4. 将研究所分成两个各有 5 个研究所的组，只连接不同组之间的每一对研究所，可得到 25 条边且没有三角形。因此最大值是 25。"
      }
    }
  },
  {
    "number": 17,
    "answer": "4",
    "tags": [
      "quadratic",
      "inequality"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형 패널의 두 변의 길이는 양의 정수 센티미터이고, 둘레는 정확히 34 cm이다. 넓이는 적어도 60 cm²이다. 서로 다른 변의 길이 쌍은 몇 가지인가? 변의 순서는 구별하지 않는다.",
        "hint": "긴 변을 짧은 변으로 나타내고 넓이 조건을 부등식으로 바꾸어라.",
        "working": "1. 긴 변의 길이를 L이라 하면 다른 변은 17−L이다. L은 정수이고 긴 변이므로 L≥9이다.\n2. 넓이 조건은 L(17−L)≥60, 즉 L²−17L+60≤0이다. 이를 인수분해하면 (L−5)(L−12)≤0이므로 5≤L≤12이다.\n3. 여기에 L≥9와 정수 조건을 적용하면 L은 9, 10, 11, 12이다.\n4. 각 L은 서로 다른 한 쌍의 변 길이 (L, 17−L)를 만들며, L을 긴 변으로 정했으므로 중복도 없다. 따라서 가능한 쌍은 4가지이다."
      },
      "en": {
        "prompt": "A rectangular panel has positive integer side lengths in centimeters, perimeter 34 cm, and area at least 60 cm². How many different unordered pairs of side lengths are possible?",
        "hint": "Express the shorter side in terms of the longer side, then use the area condition.",
        "working": "1. Let L be the longer side. The other side is 17−L, and since L is an integer and is the longer side, L≥9.\n2. The area condition gives L(17−L)≥60, or L²−17L+60≤0. Factoring gives (L−5)(L−12)≤0, so 5≤L≤12.\n3. Combining this with L≥9 and integrality gives L=9, 10, 11, or 12.\n4. Each value gives a valid, distinct unordered pair (L, 17−L); choosing L as the longer side prevents double-counting. Thus there are 4 pairs."
      },
      "zh-Hans": {
        "prompt": "一个矩形面板的两条边长都是正整数厘米，周长为 34 厘米，面积至少为 60 平方厘米。忽略边的顺序，有多少种不同的边长组合？",
        "hint": "用较长边表示较短边，再利用面积条件建立不等式。",
        "working": "1. 设较长边为 L 厘米，则另一边为 17−L 厘米。L 为整数且是较长边，所以 L≥9。\n2. 面积条件给出 L(17−L)≥60，即 L²−17L+60≤0。因式分解得 (L−5)(L−12)≤0，因此 5≤L≤12。\n3. 再结合 L≥9 和整数条件，得到 L=9、10、11、12。\n4. 每个 L 都给出一个有效且不同的无序边长组合 (L, 17−L)；由于 L 始终取较长边，不会重复计数。因此共有 4 种。"
      }
    }
  },
  {
    "number": 18,
    "answer": "5/21",
    "tags": [
      "basic-probability",
      "multiset-permutations"
    ],
    "version": {
      "ko": {
        "prompt": "글자 타일 A, A, A, B, B, C, C를 한 줄로 배열한다. 보이는 글자 배열은 서로 다른 배열들 중에서 균등하게 무작위로 하나 고른다. 양 끝 글자가 같은 배열일 확률을 기약분수로 구하여라.",
        "hint": "양 끝에 놓인 글자가 같을 수 있는 글자별로 경우를 나누어 세어라.",
        "working": "1. 서로 다른 전체 배열 수는 7!÷(3!×2!×2!)=210이다.\n2. 양 끝이 A이면 남은 글자는 A 2개, B 2개, C 2개이므로 배열 수는 5!÷(2!×2!×2!)=30이다.\n3. 양 끝이 B이면 남은 글자는 A 3개와 C 2개이므로 5!÷(3!×2!)=10가지이다. 양 끝이 C인 경우도 마찬가지로 10가지이다. 이 세 경우는 서로 겹치지 않고 모든 가능성을 포함한다.\n4. 유리한 배열은 30+10+10=50개이므로 확률은 50÷210=5/21이다."
      },
      "en": {
        "prompt": "The letter tiles A, A, A, B, B, C, C are arranged in a row. One distinct visible string is chosen uniformly at random. Find, as a reduced fraction, the probability that the first and last letters are the same.",
        "hint": "Count separately according to which letter appears at both ends.",
        "working": "1. The number of distinct strings is 7! ÷ (3! × 2! × 2!) = 210.\n2. If both ends are A, the remaining letters are A, A, B, B, C, C, giving 5! ÷ (2! × 2! × 2!) = 30 strings.\n3. If both ends are B, the remaining letters are A, A, A, C, C, giving 5! ÷ (3! × 2!) = 10 strings. The same count, 10, applies when both ends are C. These cases are disjoint and exhaustive.\n4. There are 30+10+10=50 favorable strings, so the probability is 50 ÷ 210 = 5/21."
      },
      "zh-Hans": {
        "prompt": "将字母牌 A、A、A、B、B、C、C 排成一行，并从所有不同的可见字母串中等概率随机选一个。求首尾字母相同的概率，并用最简分数表示。",
        "hint": "按两端相同的字母分类计数。",
        "working": "1. 不同字母串的总数为 7! ÷ (3! × 2! × 2!) = 210。\n2. 若两端都是 A，剩下 A、A、B、B、C、C，排列数为 5! ÷ (2! × 2! × 2!) = 30。\n3. 若两端都是 B，剩下 A、A、A、C、C，排列数为 5! ÷ (3! × 2!) = 10；两端都是 C 时也有 10 种。这三种情况互不重叠且涵盖所有可能。\n4. 有利字母串共 30+10+10=50 个，所以概率为 50 ÷ 210 = 5/21。"
      }
    }
  },
  {
    "number": 19,
    "answer": "25/12",
    "tags": [
      "trigonometry",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "힌지로 연결된 패널의 기울기 θ는 0°<θ<90°이다. 센서가 sin(2θ)=24/25를 표시할 때, 이 측정값과 양립하는 모든 예각 설정에 대한 tan θ 값의 합을 구하여라.",
        "hint": "t=tan θ로 두고, t>0이라는 조건을 유지하여라.",
        "working": "1. t=tan θ로 두면 0°<θ<90°이므로 t>0이고, 각 예각 설정은 t 값 하나에 대응한다.\n2. sin(2θ)=2t÷(1+t²)를 이용하면 50t=24(1+t²), 즉 12t²−25t+12=0이다.\n3. 인수분해하면 (3t−4)(4t−3)=0이므로 t=4/3 또는 t=3/4이다. 두 근은 모두 양수이고 변형 과정도 동치이므로 가능한 설정을 모두 찾았다.\n4. 구하는 합은 4/3+3/4=25/12이다."
      },
      "en": {
        "prompt": "A sensor measures the tilt θ of a hinged panel, where 0°<θ<90°. It reports sin(2θ)=24/25. Find the sum of tan θ over all acute settings consistent with this reading.",
        "hint": "Set t=tan θ and keep the condition t>0.",
        "working": "1. Let t=tan θ. Since 0°<θ<90°, t>0, and each acute setting corresponds to exactly one such t.\n2. Using sin(2θ)=2t÷(1+t²), the reading gives 50t=24(1+t²), or 12t²−25t+12=0.\n3. Factoring gives (3t−4)(4t−3)=0, so t=4/3 or t=3/4. Both roots are positive, and the transformations were reversible, so these are all possible settings.\n4. The required sum is 4/3+3/4=25/12."
      },
      "zh-Hans": {
        "prompt": "一个铰接面板的倾角 θ 满足 0°<θ<90°。传感器显示 sin(2θ)=24/25。求所有与该读数相符的锐角设置对应的 tan θ 之和。",
        "hint": "令 t=tan θ，并注意 t>0。",
        "working": "1. 设 t=tan θ。因为 0°<θ<90°，所以 t>0，而且每个锐角设置对应唯一的 t 值。\n2. 利用 sin(2θ)=2t÷(1+t²)，读数条件化为 50t=24(1+t²)，即 12t²−25t+12=0。\n3. 因式分解得 (3t−4)(4t−3)=0，所以 t=4/3 或 t=3/4。两个根都为正，且变形过程等价，因此已涵盖所有可能设置。\n4. 所求之和为 4/3+3/4=25/12。"
      }
    }
  },
  {
    "number": 20,
    "answer": "270",
    "tags": [
      "factor-counting",
      "recursion"
    ],
    "version": {
      "ko": {
        "prompt": "p1=2, p2=3, p3=5, p4=7로 두고 N1=p1이라 하자. k=1, 2, 3에 대해 N_(k+1)=p_(k+1)×(N_k)²로 정의한다. N4의 양의 약수는 몇 개인가?",
        "hint": "각 단계에서 기존 소인수의 지수가 어떻게 바뀌는지 추적하여라.",
        "working": "1. p1, p2, p3, p4는 서로 다른 소수이다. 재귀식에서 기존 소인수의 지수는 매 단계 두 배가 되고, 새 소인수의 지수는 1이 된다.\n2. 따라서 N2=2²×3, N3=2⁴×3²×5이다.\n3. 한 단계 더 적용하면 N4=2⁸×3⁴×5²×7이다.\n4. 소인수분해의 유일성에 따라 약수마다 각 소인수의 지수를 독립적으로 고를 수 있다. 약수의 개수는 (8+1)(4+1)(2+1)(1+1)=270이다."
      },
      "en": {
        "prompt": "Let p1=2, p2=3, p3=5, and p4=7, and set N1=p1. For k=1, 2, 3, define N_(k+1)=p_(k+1)×(N_k)². How many positive divisors does N4 have?",
        "hint": "Track how the exponent of each prime changes at every step.",
        "working": "1. The p_i are distinct primes. At each step, every existing prime exponent doubles, while the new prime enters with exponent 1.\n2. Thus N2=2²×3 and N3=2⁴×3²×5.\n3. Applying the recursion once more gives N4=2⁸×3⁴×5²×7.\n4. By unique prime factorization, a divisor independently chooses an exponent for each prime. The divisor count is (8+1)(4+1)(2+1)(1+1)=270."
      },
      "zh-Hans": {
        "prompt": "设 p1=2、p2=3、p3=5、p4=7，并令 N1=p1。对 k=1、2、3，递归定义 N_(k+1)=p_(k+1)×(N_k)²。N4 有多少个正因数？",
        "hint": "逐步追踪每个素因数的指数如何变化。",
        "working": "1. p_i 是互不相同的素数。每一步都会使已有素因数的指数加倍，并使新出现的素因数指数为 1。\n2. 因此 N2=2²×3，N3=2⁴×3²×5。\n3. 再递归一步得到 N4=2⁸×3⁴×5²×7。\n4. 根据素因数分解的唯一性，每个因数都可独立选择各素因数的指数。正因数个数为 (8+1)(4+1)(2+1)(1+1)=270。"
      }
    }
  },
  {
    "number": 21,
    "answer": "108",
    "tags": [
      "coordinate-geometry",
      "trapezoid",
      "shoelace-formula"
    ],
    "version": {
      "ko": {
        "prompt": "꼭짓점이 A, B, C, D 순서로 놓인 볼록 사다리꼴 ABCD에서 A=(0,0), B=(12,0), D=(3,6)이고 AB∥CD이다. 두 대각선 AC와 BD의 교점은 P=(9,2)이다. ABCD의 넓이를 구하여라.",
        "hint": "먼저 P를 이용해 C의 좌표를 구한 뒤, 꼭짓점 순서대로 신발끈 공식을 적용하라.",
        "working": "1. AB가 수평이고 CD∥AB이므로 C의 y좌표는 6이다.\n2. A에서 P를 향하는 직선 위의 점은 (9t, 2t)로 나타낼 수 있다. y좌표가 6인 점은 t=3일 때이므로 C=(27,6)이다. P는 B에서 D로 가는 선분의 3분의 1 지점이기도 하다.\n3. 신발끈 공식에서 순방향 곱의 합은 0+72+162+0=234이고, 역방향 곱의 합은 0+0+18+0=18이다.\n4. 넓이는 (234-18)을 2로 나눈 값이므로 108이다."
      },
      "en": {
        "prompt": "In convex trapezoid ABCD, with vertices in order, A=(0,0), B=(12,0), and D=(3,6), and AB parallel to CD. The diagonals AC and BD intersect at P=(9,2). Find the area of ABCD.",
        "hint": "Use P to find C, then apply the shoelace formula in vertex order.",
        "working": "1. Since AB is horizontal and CD is parallel to AB, C has y-coordinate 6.\n2. Points on the ray from A through P have coordinates (9t, 2t). The point with y-coordinate 6 has t=3, so C=(27,6). Also, P is one-third of the way from B to D.\n3. In the shoelace formula, the sum of the forward products is 0+72+162+0=234, and the sum of the reverse products is 0+0+18+0=18.\n4. The area is (234-18) divided by 2, which is 108."
      },
      "zh-Hans": {
        "prompt": "凸梯形 ABCD 的顶点按 A、B、C、D 的顺序排列，其中 A=(0,0)、B=(12,0)、D=(3,6)，且 AB 平行于 CD。对角线 AC 与 BD 交于 P=(9,2)。求 ABCD 的面积。",
        "hint": "先利用 P 求出 C 的坐标，再按顶点顺序使用鞋带公式。",
        "working": "1. AB 是水平线且 CD 平行于 AB，所以 C 的纵坐标是 6。\n2. 从 A 出发经过 P 的射线上，点的坐标可写成 (9t, 2t)。纵坐标为 6 时 t=3，因此 C=(27,6)。此外，P 也在从 B 到 D 的三分之一处。\n3. 用鞋带公式计算，顺向乘积之和为 0+72+162+0=234，反向乘积之和为 0+0+18+0=18。\n4. 面积是 (234-18) 除以 2，等于 108。"
      }
    }
  },
  {
    "number": 22,
    "answer": "129",
    "tags": [
      "casework",
      "combinations",
      "complementary-counting"
    ],
    "version": {
      "ko": {
        "prompt": "집합 {1,2,...,12}에서 서로 다른 네 수를 골라 합이 3의 배수가 되게 한다. 이때 고른 수 중 적어도 하나가 3의 배수인 경우는 몇 가지인가?",
        "hint": "합이 3의 배수인 네 수의 선택을 먼저 모두 센 다음, 3의 배수가 하나도 없는 경우를 뺀다.",
        "working": "1. 1부터 12까지의 수에는 3으로 나눈 나머지가 0, 1, 2인 수가 각각 네 개씩 있다.\n2. 고른 3의 배수의 개수를 k라 하고, 나머지가 1과 2인 수를 각각 n₁, n₂개 골랐다고 하자. 그러면 k는 0부터 4까지이고, n₁+n₂=4-k 및 n₁+2n₂≡0 (mod 3)이어야 한다.\n3. 각 k를 모두 살펴보면, k=0일 때는 (n₁,n₂)=(2,2)로 36가지, k=1일 때는 (3,0) 또는 (0,3)으로 32가지, k=2일 때는 (1,1)로 96가지이다. k=3일 때는 가능한 나머지 합이 0이 될 수 없어 0가지이고, k=4일 때는 1가지이다. 따라서 합이 3의 배수인 선택은 모두 36+32+96+0+1=165가지이다.\n4. 이 중 3의 배수를 하나도 고르지 않은 k=0인 36가지를 빼면, 구하는 수는 165-36=129가지이다."
      },
      "en": {
        "prompt": "Choose four distinct numbers from {1,2,...,12} so that their sum is divisible by 3. How many choices contain at least one multiple of 3?",
        "hint": "First count all four-element choices whose sum is divisible by 3, then subtract those with no multiple of 3.",
        "working": "1. Among 1 through 12, there are four numbers in each residue class modulo 3: 0, 1, and 2.\n2. Let k be the number chosen that are multiples of 3, and let n₁ and n₂ be the numbers chosen from residue classes 1 and 2. Then k ranges from 0 to 4, and n₁+n₂=4-k with n₁+2n₂≡0 (mod 3).\n3. Checking every k, when k=0, (n₁,n₂)=(2,2), giving 36 choices; when k=1, (n₁,n₂)=(3,0) or (0,3), giving 32; when k=2, (n₁,n₂)=(1,1), giving 96. For k=3 no remaining choice gives a sum divisible by 3, and for k=4 there is 1 choice. Thus there are 36+32+96+0+1=165 choices in total.\n4. Subtract the 36 choices with k=0. The required number is 165-36=129."
      },
      "zh-Hans": {
        "prompt": "从集合 {1,2,...,12} 中选出四个互不相同的数，使它们的和能被 3 整除。若所选数中至少有一个是 3 的倍数，共有多少种选法？",
        "hint": "先计算所有和能被 3 整除的四数选法，再减去不含 3 的倍数的选法。",
        "working": "1. 1 到 12 中，模 3 余 0、余 1、余 2 的数各有四个。\n2. 设所选的 3 的倍数有 k 个，模 3 余 1 和余 2 的数分别选了 n₁ 个和 n₂ 个。则 k 从 0 到 4，且 n₁+n₂=4-k、n₁+2n₂≡0 (mod 3)。\n3. 逐一检查所有 k：k=0 时 (n₁,n₂)=(2,2)，有 36 种；k=1 时为 (3,0) 或 (0,3)，有 32 种；k=2 时为 (1,1)，有 96 种。k=3 时剩下的数无法使和被 3 整除，故有 0 种；k=4 时有 1 种。因此总数为 36+32+96+0+1=165。\n4. 减去 k=0 时不含 3 的倍数的 36 种，所求为 165-36=129 种。"
      }
    }
  },
  {
    "number": 23,
    "answer": "4",
    "tags": [
      "polynomial",
      "quadratic",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "실수 r,s가 0≤r≤12, 0≤s≤12, r+s=12를 만족하고 P(x)=(x-r)(x-s)라 하자. r=s도 허용한다. P(4)가 가질 수 있는 최댓값을 구하여라.",
        "hint": "r+s가 고정되어 있으므로 P(4)를 rs로 나타낸 뒤 rs의 최댓값을 구하라.",
        "working": "1. P(4)=(4-r)(4-s)=16-4(r+s)+rs=rs-32이다.\n2. (r-s)²≥0이고 r+s=12이므로 144-4rs≥0, 따라서 rs≤36이다. 등호는 r=s=6일 때 성립한다.\n3. r=s=6은 허용되므로 이 상한은 실제로 달성된다. 따라서 P(4)의 최댓값은 36-32=4이다."
      },
      "en": {
        "prompt": "Let r and s be real numbers in [0,12] with r+s=12, and define P(x)=(x-r)(x-s). Equal roots are allowed. What is the greatest possible value of P(4)?",
        "hint": "Express P(4) in terms of rs, then maximize rs with the sum fixed.",
        "working": "1. P(4)=(4-r)(4-s)=16-4(r+s)+rs=rs-32.\n2. Since (r-s)²≥0 and r+s=12, we have 144-4rs≥0, so rs≤36. Equality holds when r=s=6.\n3. The choice r=s=6 is allowed, so the bound is attained. The greatest possible value of P(4) is 36-32=4."
      },
      "zh-Hans": {
        "prompt": "设实数 r、s 满足 0≤r≤12、0≤s≤12 且 r+s=12，并定义 P(x)=(x-r)(x-s)。允许 r=s。求 P(4) 的最大值。",
        "hint": "把 P(4) 用 rs 表示，再在和固定的条件下求 rs 的最大值。",
        "working": "1. P(4)=(4-r)(4-s)=16-4(r+s)+rs=rs-32。\n2. 因为 (r-s)²≥0 且 r+s=12，所以 144-4rs≥0，从而 rs≤36。r=s=6 时取等号。\n3. r=s=6 是允许的，因此这个上界能够达到。P(4) 的最大值为 36-32=4。"
      }
    }
  },
  {
    "number": 24,
    "answer": "18",
    "tags": [
      "trapezoid",
      "arithmetic-sequence",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "볼록 사다리꼴의 네 변의 길이는 서로 다른 양의 정수이다. 네 길이를 작은 순서대로 나열하면 공차가 1인 등차수열을 이루고, 그 합은 18이다. 한쪽 옆변은 평행한 두 밑변에 수직이다. 이 사다리꼴의 넓이를 구하여라.",
        "hint": "먼저 네 변의 길이를 구한 뒤, 가능한 밑변의 쌍을 모두 조사하라.",
        "working": "1. 네 변의 길이를 a, a+1, a+2, a+3이라 두면 4a+6=18이므로 a=3이다. 따라서 길이는 3, 4, 5, 6이다.\n2. 밑변의 길이 차를 Δ라 하자. 남은 두 옆변 중 짧은 길이를 h, 긴 길이를 ℓ이라 하면 직각사다리꼴의 직각삼각형에서 ℓ²-h²=Δ²이어야 한다.\n3. 가능한 밑변 쌍은 모두 여섯 가지이다. (3,4): 남은 옆변 5,6은 36-25=11≠1; (3,5): 6-4=2이고 36-16=20≠4; (3,6): 9-4=5이고 25-16=9; (4,5): 27≠1; (4,6): 16≠4; (5,6): 7≠1. 따라서 밑변은 3과 6이고 옆변은 4와 5인 경우만 가능하다.\n4. 길이 4인 수직 옆변과 길이 5인 빗변은 수평 차이가 3인 3-4-5 직각삼각형을 이룬다. 따라서 높이는 4이고, 넓이는 (3+6)×4를 2로 나눈 값인 18이다."
      },
      "en": {
        "prompt": "A convex trapezoid has four distinct positive integer side lengths. In increasing order, they form an arithmetic sequence with common difference 1, and their sum is 18. One leg is perpendicular to the parallel bases. Find the area.",
        "hint": "Find the four side lengths first, then test every possible pair as the bases.",
        "working": "1. Write the side lengths as a, a+1, a+2, a+3. Since 4a+6=18, a=3, so the lengths are 3, 4, 5, and 6.\n2. Let Δ be the difference between the bases. If h and ℓ are the shorter and longer remaining leg lengths, respectively, then the right triangle formed by the height and horizontal offset gives ℓ²-h²=Δ².\n3. There are six possible base pairs. (3,4): the remaining legs 5,6 give 36-25=11≠1; (3,5): Δ=2 and 36-16=20≠4; (3,6): Δ=3 and 25-16=9; (4,5): 27≠1; (4,6): 16≠4; (5,6): 7≠1. Thus only bases 3 and 6 with legs 4 and 5 work.\n4. A perpendicular leg of length 4 and a slanted leg of length 5 have horizontal offset 3, so this case is realizable. The height is 4, and the area is (3+6)×4 divided by 2, or 18."
      },
      "zh-Hans": {
        "prompt": "一个凸梯形的四条边长是互不相同的正整数。按从小到大的顺序排列后，它们构成公差为 1 的等差数列，且总和为 18。一条腰垂直于两条平行底边。求这个梯形的面积。",
        "hint": "先求出四条边的长度，再逐一检查所有可能的底边组合。",
        "working": "1. 设四条边长依次为 a、a+1、a+2、a+3。由 4a+6=18 得 a=3，所以边长为 3、4、5、6。\n2. 设两底边的长度差为 Δ，剩下两条腰中较短的为 h、较长的为 ℓ。由高、水平偏移和斜腰构成的直角三角形，必须有 ℓ²-h²=Δ²。\n3. 底边组合共有六种。(3,4)：剩余腰长 5、6，36-25=11≠1；(3,5)：Δ=2，36-16=20≠4；(3,6)：Δ=3，25-16=9；(4,5)：27≠1；(4,6)：16≠4；(5,6)：7≠1。因此只有底边为 3 和 6、腰长为 4 和 5 的情况可行。\n4. 长 4 的垂直腰与长 5 的斜腰对应水平偏移 3，因此该情形确实可实现。高为 4，面积为 (3+6)×4 除以 2，即 18。"
      }
    }
  },
  {
    "number": 25,
    "answer": "208",
    "tags": [
      "modular-arithmetic",
      "roots-of-unity",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "집합 {1,2,...,10}의 부분집합 중 원소의 합이 5의 배수인 것은 몇 개인가? 공집합도 부분집합에 포함하며, 원소의 합을 0으로 정의한다.",
        "hint": "다항식의 계수로 부분집합의 합을 세고, 5차 단위근으로 5의 배수인 지수만 걸러내라.",
        "working": "1. ζ⁵=1이고 ζ≠1인 원시 5차 단위근을 잡는다. 임의의 정수 m에 대해 1+ζᵐ+ζ²ᵐ+ζ³ᵐ+ζ⁴ᵐ은 5가 m의 배수일 때 5이고, 그렇지 않을 때 등비수열의 합으로 0이다. 따라서 이 합을 5로 나누면 m이 5의 배수인지 판별할 수 있다.\n2. F(x)=(1+x)(1+x²)…(1+x¹⁰)이라 두면 x의 지수는 선택한 원소의 합을 나타낸다. 그러므로 구하는 개수는 F(1)+F(ζ)+F(ζ²)+F(ζ³)+F(ζ⁴)의 합을 5로 나눈 값이다.\n3. F(1)=2¹⁰=1024이다. k=1,2,3,4일 때 1부터 10까지의 수 중 5의 배수인 두 수는 각각 인수 2를 주어 곱이 4가 된다. 나머지 각 나머지류는 두 번씩 나타나므로 F(ζᵏ)=4와 (1+ζᵏ)(1+ζ²ᵏ)(1+ζ³ᵏ)(1+ζ⁴ᵏ)의 제곱을 곱한 값이다.\n4. ζᵏ의 네 지수는 1,2,3,4의 나머지류를 순열로 바꾸므로 해당 네 인수의 곱은 Q=(1+ζ)(1+ζ²)(1+ζ³)(1+ζ⁴)이다. 다항식 x⁴+x³+x²+x+1은 이 네 수를 근으로 갖는다. x=-1을 대입하면 1=(-1-ζ)(-1-ζ²)(-1-ζ³)(-1-ζ⁴)=Q이므로 Q=1이다. 따라서 k=1,2,3,4 각각에서 F(ζᵏ)=4이다.\n5. 필터의 다섯 항을 모두 합하면 구하는 개수는 (1024+4×4)를 5로 나눈 값, 즉 208이다."
      },
      "en": {
        "prompt": "How many subsets of {1,2,...,10} have an element-sum divisible by 5? Include the empty subset, whose sum is defined to be 0.",
        "hint": "Encode subset sums as polynomial exponents, then use fifth roots of unity to filter the exponents divisible by 5.",
        "working": "1. Let ζ be a primitive fifth root of unity, so ζ⁵=1 and ζ≠1. For any integer m, the sum 1+ζᵐ+ζ²ᵐ+ζ³ᵐ+ζ⁴ᵐ is 5 if m is divisible by 5, and is 0 otherwise by the geometric-series formula. Dividing this sum by 5 therefore detects whether 5 divides m.\n2. Define F(x)=(1+x)(1+x²)…(1+x¹⁰). The exponent of x records the sum of the selected elements. Thus the desired count is the sum F(1)+F(ζ)+F(ζ²)+F(ζ³)+F(ζ⁴), divided by 5.\n3. F(1)=2¹⁰=1024. For k=1,2,3,4, the two multiples of 5 among 1 through 10 each contribute a factor of 2, giving a factor of 4. Each other residue class occurs twice, so F(ζᵏ) is 4 times the square of (1+ζᵏ)(1+ζ²ᵏ)(1+ζ³ᵏ)(1+ζ⁴ᵏ).\n4. For each such k, multiplication by k permutes the nonzero residue classes modulo 5, so the four-factor product is Q=(1+ζ)(1+ζ²)(1+ζ³)(1+ζ⁴). The polynomial x⁴+x³+x²+x+1 has these four roots. Evaluating it at x=-1 gives 1=(-1-ζ)(-1-ζ²)(-1-ζ³)(-1-ζ⁴)=Q. Hence F(ζᵏ)=4 for each k=1,2,3,4.\n5. Evaluating all five terms in the filter gives (1024+4×4) divided by 5, which is 208."
      },
      "zh-Hans": {
        "prompt": "集合 {1,2,...,10} 有多少个子集的元素和能被 5 整除？空集也计入，并规定空集的元素和为 0。",
        "hint": "用多项式的指数表示子集元素和，再用五次单位根筛出能被 5 整除的指数。",
        "working": "1. 设 ζ 是一个本原五次单位根，即 ζ⁵=1 且 ζ≠1。对任意整数 m，1+ζᵐ+ζ²ᵐ+ζ³ᵐ+ζ⁴ᵐ 在 m 能被 5 整除时等于 5；否则由等比数列求和公式可知它等于 0。因此将此和除以 5，就能判断 m 是否能被 5 整除。\n2. 令 F(x)=(1+x)(1+x²)…(1+x¹⁰)。展开后，x 的指数表示所选元素的和。因此所求个数等于 F(1)+F(ζ)+F(ζ²)+F(ζ³)+F(ζ⁴) 的和除以 5。\n3. F(1)=2¹⁰=1024。k=1、2、3、4 时，1 到 10 中的两个 5 的倍数各贡献因子 2，合起来贡献 4。其余每个非零余数类都出现两次，所以 F(ζᵏ) 等于 4 乘以 (1+ζᵏ)(1+ζ²ᵏ)(1+ζ³ᵏ)(1+ζ⁴ᵏ) 的平方。\n4. 对这些 k，乘以 k 会把模 5 的非零余数类重新排列，因此上述四个因子的乘积是 Q=(1+ζ)(1+ζ²)(1+ζ³)(1+ζ⁴)。多项式 x⁴+x³+x²+x+1 的四个根正是这些单位根。令 x=-1，得到 1=(-1-ζ)(-1-ζ²)(-1-ζ³)(-1-ζ⁴)=Q。因此 k=1、2、3、4 时 F(ζᵏ) 都等于 4。\n5. 将筛选式的五项全部代入，所求为 (1024+4×4) 除以 5，即 208。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2021 && String(form || '').toUpperCase() === 'C') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
