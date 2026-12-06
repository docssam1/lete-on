// GFIELD-authored, item-specific practice linked to 2026 AIME II questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "arithmetic-sequence",
      "divisibility",
      "greatest-common-divisor"
    ],
    "answer": "184",
    "version": {
      "ko": {
        "prompt": "수열 P는 4, 10, 16, 22, …처럼 4에서 시작해 6씩 커지고, 수열 Q는 10, 18, 26, 34, …처럼 10에서 시작해 8씩 커집니다. 두 수열에 모두 나타나는 수 중 100 이하인 것들의 합을 구하시오.",
        "hint": "두 수열의 일반항을 나머지 조건으로 바꿔 보세요. P의 항은 6으로 나눈 나머지가 4이고, Q의 항은 8로 나눈 나머지가 2입니다. 두 조건이 동시에 성립하는 수는 어떤 간격으로 반복될까요?",
        "working": "1) P의 항은 6a+4 (a≥0), Q의 항은 8b+10 (b≥0)입니다. 공통항 n은 n≡4 (mod 6), n≡2 (mod 8)을 만족해야 합니다. (10을 8로 나눈 나머지는 2입니다.)\n2) 두 조건이 함께 성립할 수 있는지 봅니다. gcd(6,8)=2이고 두 나머지 4와 2는 모두 짝수라 2로 나눈 나머지가 같으므로 해가 존재합니다. 해는 lcm(6,8)=24마다 반복됩니다.\n3) 8로 나눈 나머지가 2인 수 2, 10, 18, …를 6으로 나눈 나머지와 대조하면 10이 처음으로 나머지 4를 줍니다. 따라서 n≡10 (mod 24)입니다.\n4) 경계 확인: 10은 P(4부터)와 Q(10부터)의 시작점 이상이므로 실제로 두 수열에 모두 들어 있습니다. 10−24<0이라 더 작은 후보는 없습니다. 100 이하의 공통항은 10, 34, 58, 82이고 다음 항 106은 범위를 넘습니다.\n5) 합은 10+34+58+82=184입니다. 검산: 82−4=78=6·13, 82−10=72=8·9이고, 34−4=30=6·5, 34−10=24=8·3으로 조건을 만족합니다."
      },
      "en": {
        "prompt": "Sequence P begins 4, 10, 16, 22, … (start at 4, increase by 6 each time). Sequence Q begins 10, 18, 26, 34, … (start at 10, increase by 8 each time). Find the sum of all numbers that appear in both sequences and are at most 100.",
        "hint": "Turn each sequence into a remainder condition. Terms of P leave remainder 4 when divided by 6, and terms of Q leave remainder 2 when divided by 8. How often do numbers satisfying both conditions repeat?",
        "working": "1) Terms of P are 6a+4 (a≥0) and terms of Q are 8b+10 (b≥0). A common term n must satisfy n≡4 (mod 6) and n≡2 (mod 8), since 10 leaves remainder 2 on division by 8.\n2) Check the two conditions can coexist: gcd(6,8)=2, and the remainders 4 and 2 are both even, so they agree mod 2. A solution exists and repeats every lcm(6,8)=24.\n3) Among 2, 10, 18, … (remainder 2 mod 8), the first with remainder 4 mod 6 is 10. So n≡10 (mod 24).\n4) Edge check: 10 is at least as large as both starting values (4 and 10), so it really lies in both sequences; 10−24<0 gives no earlier candidate. The common terms up to 100 are 10, 34, 58, 82; the next, 106, is too big.\n5) Sum: 10+34+58+82=184. Check: 82−4=78=6·13 and 82−10=72=8·9; 34−4=30=6·5 and 34−10=24=8·3."
      },
      "zh-Hans": {
        "prompt": "数列P为4, 10, 16, 22, …(从4开始,每次增加6);数列Q为10, 18, 26, 34, …(从10开始,每次增加8)。求同时出现在两个数列中且不超过100的所有数之和。",
        "hint": "把两个数列都改写成余数条件:P的项除以6余4,Q的项除以8余2。同时满足这两个条件的数会以怎样的间隔重复出现?",
        "working": "1) P的项为6a+4(a≥0),Q的项为8b+10(b≥0)。公共项n须满足n≡4 (mod 6)且n≡2 (mod 8)(10除以8余2)。\n2) 检验两个条件能否同时成立:gcd(6,8)=2,而余数4和2都是偶数,模2同余,所以有解,且解以lcm(6,8)=24为周期重复。\n3) 在除以8余2的数2, 10, 18, …中,第一个除以6余4的是10。因此n≡10 (mod 24)。\n4) 边界检查:10不小于两个数列的首项(4和10),确实同时属于两个数列;10−24<0,没有更小的候选。不超过100的公共项为10, 34, 58, 82,下一项106超出范围。\n5) 和为10+34+58+82=184。验算:82−4=78=6·13,82−10=72=8·9;34−4=30=6·5,34−10=24=8·3,均满足条件。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "lattice-paths",
      "multiplication-principle"
    ],
    "answer": "216",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 0≤x≤3, 0≤y≤5인 정수 좌표의 점들로 이루어진 격자가 있습니다. 한 말이 (0,0)에서 출발하여, 한 번에 길이 1만큼 오른쪽, 위쪽, 아래쪽 중 하나로 인접한 격자점으로 이동합니다. 왼쪽으로는 움직이지 않고, 같은 점을 두 번 지나지 않으며, 격자 밖으로 나가지 않습니다. 말이 (3,5)에 도착하는 서로 다른 경로의 수를 구하시오.",
        "hint": "같은 점을 두 번 지날 수 없고 왼쪽으로 가지 못하므로, 한 세로줄 안에서는 방향을 바꿀 수 없습니다. 각 세로줄에서 어디로 나가는지만 정하면 경로가 하나로 정해집니다.",
        "working": "단계 1: 한 세로줄(x가 같은 점들)에 들어온 말이 위로 갔다가 아래로 돌아오면 같은 점을 다시 지나게 됩니다. 따라서 한 줄 안에서는 한 방향으로만 움직이고, 오른쪽으로 나가면 다시 그 줄로 돌아올 수 없습니다.\n단계 2: 따라서 줄에 들어온 높이와 오른쪽으로 나가는 높이가 정해지면 그 줄 안의 세로 이동은 하나뿐입니다.\n단계 3: x=0 줄은 (0,0)에서 시작하고, 오른쪽으로 나가는 높이 y1은 0~5 중 6가지입니다. x=1 줄에서 나가는 높이 y2, x=2 줄에서 나가는 높이 y3도 각각 6가지입니다. 어떤 선택이든 유효한 경로가 됩니다.\n단계 4: x=3 줄에서는 높이 y3에서 (3,5)까지 올라가는 길이 하나뿐이므로 더 고를 것이 없습니다.\n단계 5: 곱의 법칙으로 경로의 수는 6×6×6=216입니다.\n검산: 서로 다른 (y1,y2,y3)는 서로 다른 경로를 만들고, 모든 경로는 이렇게 표현되므로 일대일 대응입니다. 답: 216."
      },
      "en": {
        "prompt": "In the coordinate plane, consider the grid of integer points (x, y) with 0≤x≤3 and 0≤y≤5. A token starts at (0,0) and in each move goes to an adjacent grid point one unit to the right, one unit up, or one unit down. It never moves left, never visits a point twice, and never leaves the grid. Find the number of distinct paths by which the token reaches (3,5).",
        "hint": "Since the token never moves left and never revisits a point, it cannot reverse direction inside a vertical line. Once you decide the height at which it leaves each column, the whole path is determined.",
        "working": "Step 1: Inside a column (points with the same x), going up and then back down would revisit a point. So within a column the token moves in one vertical direction only, and once it steps right it can never return to that column.\nStep 2: Hence, once the entry height and the exit height of a column are fixed, the vertical movement inside that column is unique.\nStep 3: In column x=0 the token starts at (0,0) and leaves to the right at a height y1 chosen from 0 to 5: 6 choices. Likewise the exit heights y2 (column 1) and y3 (column 2) have 6 choices each, and every choice gives a valid path.\nStep 4: In column x=3 the token must go from height y3 to (3,5), which can be done in exactly one way, so nothing more is chosen.\nStep 5: By the multiplication principle the number of paths is 6·6·6=216.\nCheck: different triples (y1,y2,y3) give different paths and every path arises this way, so the correspondence is one-to-one. Answer: 216."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,考虑整点 (x, y) 构成的网格,其中 0≤x≤3,0≤y≤5。一枚棋子从 (0,0) 出发,每一步移动到相邻的格点:向右、向上或向下移动一个单位。它从不向左移动,不经过同一个点两次,也不离开网格。求棋子到达 (3,5) 的不同路径条数。",
        "hint": "棋子不向左走且不重复经过同一点,因此在同一竖列内不能改变方向。只要确定了它离开每一列时的高度,整条路径就确定了。",
        "working": "步骤 1:在同一列(x 相同的点)内,若先向上再向下折返,就会重复经过某个点。所以在一列内棋子只能朝一个竖直方向移动,而一旦向右走出该列就再也不能回来。\n步骤 2:因此,只要确定了每一列的进入高度和离开高度,该列内的竖直移动就唯一确定。\n步骤 3:在 x=0 列,棋子从 (0,0) 出发,向右离开时的高度 y1 可取 0 到 5,共 6 种;同理第 1 列的离开高度 y2、第 2 列的离开高度 y3 也各有 6 种,每种选择都对应一条合法路径。\n步骤 4:在 x=3 列,棋子必须从高度 y3 走到 (3,5),只有唯一的走法,无需再选择。\n步骤 5:由乘法原理,路径条数为 6×6×6=216。\n检验:不同的 (y1,y2,y3) 给出不同的路径,且每条路径都能这样表示,所以是一一对应。答案:216。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "coordinate-geometry",
      "shoelace-formula",
      "modular-arithmetic",
      "counting-integers-in-a-range"
    ],
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "좌표평면에 A=(0, 0), B=(6, 4)가 있습니다. 점 P=(x, y)는 x, y가 모두 0 이상 11 이하의 정수인 점입니다. 삼각형 ABP가 만들어지고 그 넓이가 5의 배수가 되도록 하는 점 P는 모두 몇 개입니까?",
        "hint": "신발끈 공식으로 넓이를 x, y의 식으로 쓰면 정수가 됩니다. 그 식이 5의 배수일 조건을 5로 나눈 나머지로 바꾼 뒤, 나머지별 개수를 세고 세 점이 한 직선 위에 있는 경우를 빼세요.",
        "working": "1) 신발끈 공식: 넓이 = |0·4+6·y+x·0 − (0·6+4·x+y·0)|/2 = |6y−4x|/2 = |3y−2x|. 항상 정수입니다.\n2) 넓이가 5의 배수이려면 3y−2x≡0 (mod 5), 즉 3y≡2x입니다. 3의 역원이 2이므로 y≡4x (mod 5)입니다.\n3) 0~11에서 나머지별 개수는 나머지 0,1,2,3,4 순으로 3,3,2,2,2개입니다. x의 나머지가 0,1,2,3,4일 때 y의 나머지는 0,4,3,2,1이고 그 개수는 3,2,2,2,3입니다. 따라서 3·3+3·2+2·2+2·2+2·3=9+6+4+4+6=29쌍입니다.\n4) 경계 확인: 넓이가 0이면 삼각형이 만들어지지 않습니다. 3y=2x이면 (x,y)=(3t,2t) (t=0,1,2,3)이므로 (0,0), (3,2), (6,4), (9,6) 네 점이 있고, 모두 29쌍에 포함되어 있습니다.\n5) 따라서 29−4=25개입니다. 검산: 예를 들어 P=(1,4)이면 넓이 |12−2|=10, P=(5,0)이면 |0−10|=10으로 5의 배수입니다."
      },
      "en": {
        "prompt": "In the coordinate plane, A=(0, 0) and B=(6, 4). A point P=(x, y) has integer coordinates with 0 ≤ x ≤ 11 and 0 ≤ y ≤ 11. For how many such points P does triangle ABP exist (is non-degenerate) with area a multiple of 5?",
        "hint": "The shoelace formula turns the area into an expression in x and y that is always an integer. Convert 'that expression is a multiple of 5' into a condition on remainders mod 5, count by remainder class, then remove the cases where A, B, P are collinear.",
        "working": "1) Shoelace: area = |0·4+6·y+x·0 − (0·6+4·x+y·0)|/2 = |6y−4x|/2 = |3y−2x|, always an integer.\n2) Area a multiple of 5 means 3y−2x≡0 (mod 5), i.e. 3y≡2x. Since 3 has inverse 2 mod 5, this is y≡4x (mod 5).\n3) In 0..11, the counts of numbers with remainder 0,1,2,3,4 are 3,3,2,2,2. When x has remainder 0,1,2,3,4, y must have remainder 0,4,3,2,1, with counts 3,2,2,2,3. Total pairs: 3·3+3·2+2·2+2·2+2·3 = 9+6+4+4+6 = 29.\n4) Edge case: area 0 gives no triangle. 3y=2x means (x,y)=(3t,2t) for t=0,1,2,3, giving (0,0), (3,2), (6,4), (9,6); all four are among the 29 pairs.\n5) So the count is 29−4 = 25. Check: P=(1,4) gives area |12−2|=10 and P=(5,0) gives |0−10|=10, both multiples of 5."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,A=(0, 0),B=(6, 4)。点P=(x, y)的横、纵坐标均为整数,且0 ≤ x ≤ 11,0 ≤ y ≤ 11。使得三角形ABP存在(不退化)且面积为5的倍数的点P共有多少个?",
        "hint": "用鞋带公式把面积写成关于x、y的式子,它总是整数。把“该式是5的倍数”改写成模5的余数条件,按余数分类计数,再减去A、B、P共线的情形。",
        "working": "1) 鞋带公式:面积=|0·4+6·y+x·0 − (0·6+4·x+y·0)|/2=|6y−4x|/2=|3y−2x|,恒为整数。\n2) 面积是5的倍数,即3y−2x≡0 (mod 5),也就是3y≡2x。因为3在模5下的逆元是2,所以y≡4x (mod 5)。\n3) 在0到11中,余数为0,1,2,3,4的数分别有3,3,2,2,2个。x的余数为0,1,2,3,4时,y的余数须为0,4,3,2,1,其个数为3,2,2,2,3。总对数:3·3+3·2+2·2+2·2+2·3=9+6+4+4+6=29。\n4) 边界情形:面积为0时不构成三角形。3y=2x即(x,y)=(3t,2t)(t=0,1,2,3),得到(0,0),(3,2),(6,4),(9,6)四点,它们都在这29对之中。\n5) 所以答案是29−4=25。验算:P=(1,4)时面积|12−2|=10,P=(5,0)时面积|0−10|=10,都是5的倍数。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "number-base",
      "digits",
      "complementary-counting"
    ],
    "answer": "602",
    "version": {
      "ko": {
        "prompt": "양의 정수 n을 3진법(맨 앞에 0을 쓰지 않음)으로 나타냅니다. 1≤n≤728인 정수 n 중에서, 3진법 표기에 숫자 1과 숫자 2가 각각 적어도 한 번씩 나타나는 n은 모두 몇 개입니까?",
        "hint": "728=3^6−1이므로 모든 n은 3진법으로 최대 6자리입니다. 자릿수별로 세되, 숫자 1이 없거나 2가 없는 경우를 전체에서 빼세요.",
        "working": "단계 1: 728=3^6−1이므로 1≤n≤728은 3진법으로 1자리부터 6자리까지의 수 전체입니다. k자리 3진 표기는 맨 앞이 1 또는 2이고 나머지 k−1자리는 0, 1, 2이므로 2·3^(k−1)개이고, k=1~6의 합은 2(1+3+9+27+81+243)=728입니다.\n단계 2: 여집합으로 셉니다. 숫자 1이 없는 k자리 수는 각 자리가 0 또는 2이고 맨 앞은 2이므로 2^(k−1)개입니다. 숫자 2가 없는 k자리 수도 맨 앞이 1이므로 2^(k−1)개입니다.\n단계 3: 1도 2도 없는 수는 모든 자리가 0이어야 하므로 맨 앞이 0이 되어 존재하지 않습니다. 따라서 두 경우는 겹치지 않고, k자리에서 조건을 만족하지 못하는 수는 2·2^(k−1)=2^k개입니다.\n단계 4: k=1~6에서 조건을 만족하지 못하는 수는 2+4+8+16+32+64=126개입니다.\n단계 5: 구하는 개수는 728−126=602입니다.\n검산: k=1에서는 1, 2 두 수 모두 조건을 만족하지 못하고(2^1=2), k=2에서는 6−4=2개(12_3=5, 21_3=7)가 조건을 만족하여 직접 센 결과와 같습니다. 답: 602."
      },
      "en": {
        "prompt": "For a positive integer n, write n in base 3 with no leading zeros. How many integers n with 1≤n≤728 have a base-3 representation that contains the digit 1 at least once and the digit 2 at least once?",
        "hint": "Since 728=3^6−1, every such n has at most 6 base-3 digits. Count by number of digits, and subtract the numerals that lack the digit 1 or lack the digit 2.",
        "working": "Step 1: Because 728=3^6−1, the integers 1≤n≤728 are exactly the base-3 numerals with 1 to 6 digits. A k-digit numeral starts with 1 or 2 and has k−1 free digits from {0,1,2}, giving 2·3^(k−1) numerals; summing over k=1..6 gives 2(1+3+9+27+81+243)=728.\nStep 2: Count the complement. A k-digit numeral with no digit 1 uses only 0 and 2 and starts with 2, so there are 2^(k−1) of them. A k-digit numeral with no digit 2 uses only 0 and 1 and starts with 1, so there are also 2^(k−1).\nStep 3: A numeral with neither a 1 nor a 2 would be all zeros, impossible with a nonzero leading digit, so the two bad classes do not overlap. Hence the bad k-digit numerals number 2·2^(k−1)=2^k.\nStep 4: Over k=1..6 the bad numerals total 2+4+8+16+32+64=126.\nStep 5: The required count is 728−126=602.\nCheck: for k=1 both numerals (1 and 2) are bad (2^1=2), and for k=2 exactly 6−4=2 numerals qualify (12_3=5 and 21_3=7), matching a direct listing. Answer: 602."
      },
      "zh-Hans": {
        "prompt": "对正整数 n,将 n 写成 3 进制(不含前导 0)。在 1≤n≤728 的整数 n 中,有多少个的 3 进制表示中既至少出现一次数字 1,又至少出现一次数字 2?",
        "hint": "因为 728=3^6−1,所以每个 n 的 3 进制表示至多有 6 位。按位数分类计数,并从总数中减去缺少数字 1 或缺少数字 2 的数。",
        "working": "步骤 1:由于 728=3^6−1,1≤n≤728 恰好是 1 位到 6 位的 3 进制数。k 位 3 进制数的首位为 1 或 2,其余 k−1 位取自 {0,1,2},共 2·3^(k−1) 个;对 k=1..6 求和得 2(1+3+9+27+81+243)=728。\n步骤 2:用补集计数。不含数字 1 的 k 位数只用 0 和 2,且首位为 2,共 2^(k−1) 个;不含数字 2 的 k 位数只用 0 和 1,且首位为 1,也共 2^(k−1) 个。\n步骤 3:既不含 1 也不含 2 的数各位都是 0,首位将为 0,不可能存在,所以两类不重叠。于是 k 位数中不满足条件的共有 2·2^(k−1)=2^k 个。\n步骤 4:k=1..6 时不满足条件的数共 2+4+8+16+32+64=126 个。\n步骤 5:所求个数为 728−126=602。\n检验:k=1 时 1 和 2 两个数都不满足(2^1=2);k=2 时恰有 6−4=2 个满足(12_3=5 和 21_3=7),与直接列举一致。答案:602。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "sampling-without-replacement",
      "combinations",
      "diophantine-equation"
    ],
    "answer": "21",
    "version": {
      "ko": {
        "prompt": "주머니에 빨간 공과 파란 공이 각각 1개 이상 들어 있고, 두 색 공의 개수의 차는 11입니다. 이 주머니에서 공 2개를 비복원으로 임의로 꺼낼 때, 서로 다른 색일 확률이 8/21입니다. 주머니에 들어 있는 공은 모두 몇 개입니까?",
        "hint": "전체 공을 n개, 빨간 공과 파란 공을 r, b개라 하면 서로 다른 색인 경우의 수는 rb입니다. 차가 11이므로 (r+b)²−(r−b)²=4rb를 이용해 rb를 n으로만 나타내 보세요.",
        "working": "1) 빨간 공 r개, 파란 공 b개, 전체 n=r+b라 하면 서로 다른 색 한 쌍을 뽑는 경우는 rb가지, 전체는 C(n,2)=n(n−1)/2가지입니다. 확률은 2rb/[n(n−1)]입니다.\n2) |r−b|=11이므로 4rb=n²−121, 즉 2rb=(n²−121)/2입니다. 따라서 (n²−121)/(2n(n−1)) = 8/21입니다.\n3) 양변을 정리하면 21(n²−121)=16n(n−1), 즉 5n²+16n−2541=0입니다.\n4) 판별식은 16²+4·5·2541=51076=226²이므로 n=(−16±226)/10입니다. 음수 근은 버리고 n=21입니다.\n5) 경계 확인: n=21이면 r,b=(21±11)/2=16, 5로 둘 다 양의 정수이고 차가 11입니다. (n과 11의 홀짝이 같아야 하는 조건도 만족합니다.) 검산: 2·16·5/(21·20)=160/420=8/21입니다."
      },
      "en": {
        "prompt": "An urn contains red and blue balls, at least one of each color, and the two color counts differ by 11. Two balls are drawn at random without replacement, and the probability that they are of different colors is 8/21. How many balls are in the urn in total?",
        "hint": "Let there be r red, b blue and n=r+b balls in total. The number of mixed-color pairs is rb. Since the counts differ by 11, use (r+b)²−(r−b)²=4rb to express rb using n alone.",
        "working": "1) With r red, b blue and n=r+b total, the mixed pairs number rb out of C(n,2)=n(n−1)/2 pairs. The probability is 2rb/[n(n−1)].\n2) Since |r−b|=11, 4rb=n²−121, so 2rb=(n²−121)/2. Hence (n²−121)/(2n(n−1)) = 8/21.\n3) Clearing denominators: 21(n²−121)=16n(n−1), which gives 5n²+16n−2541=0.\n4) The discriminant is 16²+4·5·2541=51076=226², so n=(−16±226)/10. Reject the negative root: n=21.\n5) Edge check: n=21 gives r,b=(21±11)/2=16 and 5, both positive integers differing by 11 (n and 11 have the same parity, as required). Check: 2·16·5/(21·20)=160/420=8/21."
      },
      "zh-Hans": {
        "prompt": "一个袋中装有红球和蓝球,每种颜色至少一个,且两种颜色球的个数相差11。从袋中不放回地随机取出2个球,两球颜色不同的概率为8/21。袋中一共有多少个球?",
        "hint": "设红球r个、蓝球b个,总数n=r+b,则异色的取法有rb种。由于个数相差11,可利用(r+b)²−(r−b)²=4rb,把rb只用n表示出来。",
        "working": "1) 设红球r个、蓝球b个,总数n=r+b。异色的取法有rb种,总取法C(n,2)=n(n−1)/2种,所以概率为2rb/[n(n−1)]。\n2) 因|r−b|=11,有4rb=n²−121,即2rb=(n²−121)/2。于是(n²−121)/(2n(n−1))=8/21。\n3) 去分母:21(n²−121)=16n(n−1),整理得5n²+16n−2541=0。\n4) 判别式为16²+4·5·2541=51076=226²,所以n=(−16±226)/10。舍去负根,得n=21。\n5) 边界检查:n=21时,r,b=(21±11)/2=16和5,均为正整数且相差11(n与11奇偶性相同,条件满足)。验算:2·16·5/(21·20)=160/420=8/21。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "parabola",
      "tangent-line",
      "calculus"
    ],
    "answer": "408",
    "version": {
      "ko": {
        "prompt": "두 포물선 y = x² 과 y = −x² + 8x − 20 은 서로 만나지 않는다. 두 포물선에 동시에 접하는 직선은 정확히 두 개이고, 이 두 직선이 포물선 y = x² 에 접하는 점을 각각 P, Q 라 하자. 선분 PQ 의 길이의 제곱 PQ² 을 구하시오.",
        "hint": "y = x² 위의 점 (t, t²) 에서의 접선은 미분으로 구할 수 있다. 이 접선을 다른 포물선의 식에 대입해 중근 조건(판별식 = 0)을 t 에 대한 방정식으로 바꿔라.",
        "working": "1단계: y = x² 위의 점 (t, t²) 에서 도함수는 2t 이므로 접선은 y = 2tx − t² 이다. 두 포물선 모두 축이 y축과 평행하므로, 수직선은 각 포물선과 한 점에서 만나도 접선이 아니다. 따라서 공통접선은 모두 이 꼴이다.\n2단계: 이 직선을 y = −x² + 8x − 20 에 대입하면 −x² + 8x − 20 = 2tx − t², 즉 x² + (2t − 8)x + (20 − t²) = 0 이다. 접하려면 중근이어야 하므로 판별식이 0 이다: (2t − 8)² − 4(20 − t²) = 8t² − 32t − 16 = 0, 곧 t² − 4t − 2 = 0.\n3단계: 이 방정식의 판별식은 16 + 8 = 24 > 0 이므로 서로 다른 실근 t₁, t₂ 가 있고 공통접선은 정확히 두 개다. 근과 계수의 관계로 t₁ + t₂ = 4, t₁t₂ = −2. (또 두 포물선이 만나지 않는 것은 2x² − 8x + 20 = 0 의 판별식이 음수이기 때문이다.)\n4단계: P = (t₁, t₁²), Q = (t₂, t₂²) 이므로 PQ² = (t₁ − t₂)² + (t₁² − t₂²)² = (t₁ − t₂)²[1 + (t₁ + t₂)²].\n5단계: (t₁ − t₂)² = (t₁ + t₂)² − 4t₁t₂ = 16 + 8 = 24 이므로 PQ² = 24 · (1 + 16) = 408.\n6단계: 검산. t = 2 ± √6 이면 t₁ ≈ 4.449, t₂ ≈ −0.449. (t₁ − t₂)² = 24, t₁² − t₂² = (t₁ − t₂)(t₁ + t₂) 이고 그 제곱은 24 · 16 = 384 이다. 24 + 384 = 408 로 일치한다."
      },
      "en": {
        "prompt": "The parabolas y = x² and y = −x² + 8x − 20 do not intersect. Exactly two lines are tangent to both parabolas; they touch the parabola y = x² at points P and Q. Find PQ².",
        "hint": "Use the derivative to write the tangent line to y = x² at (t, t²). Substitute that line into the other parabola and turn the double-root condition (discriminant = 0) into an equation in t.",
        "working": "Step 1: At the point (t, t²) of y = x² the derivative is 2t, so the tangent line is y = 2tx − t². Both parabolas have vertical axes, so a vertical line meets each in one point without being tangent. Every common tangent therefore has this form.\nStep 2: Substitute into y = −x² + 8x − 20: −x² + 8x − 20 = 2tx − t², i.e. x² + (2t − 8)x + (20 − t²) = 0. Tangency means a double root, so the discriminant is 0: (2t − 8)² − 4(20 − t²) = 8t² − 32t − 16 = 0, i.e. t² − 4t − 2 = 0.\nStep 3: The discriminant of this quadratic is 16 + 8 = 24 > 0, so there are two distinct real roots t₁, t₂ and exactly two common tangents. By Vieta, t₁ + t₂ = 4 and t₁t₂ = −2. (The parabolas are disjoint because 2x² − 8x + 20 = 0 has negative discriminant.)\nStep 4: P = (t₁, t₁²) and Q = (t₂, t₂²), so PQ² = (t₁ − t₂)² + (t₁² − t₂²)² = (t₁ − t₂)²[1 + (t₁ + t₂)²].\nStep 5: (t₁ − t₂)² = (t₁ + t₂)² − 4t₁t₂ = 16 + 8 = 24, so PQ² = 24 · (1 + 16) = 408.\nStep 6: Check. With t = 2 ± √6, t₁ ≈ 4.449 and t₂ ≈ −0.449. We have (t₁ − t₂)² = 24, and (t₁² − t₂²)² = 24 · 16 = 384. Then 24 + 384 = 408, which agrees."
      },
      "zh-Hans": {
        "prompt": "抛物线 y = x² 与 y = −x² + 8x − 20 没有交点。恰有两条直线同时与这两条抛物线相切,它们与抛物线 y = x² 的切点分别记为 P、Q。求 PQ² 的值。",
        "hint": "用导数写出 y = x² 在点 (t, t²) 处的切线,再把该切线代入另一条抛物线,将重根条件(判别式 = 0)化为关于 t 的方程。",
        "working": "第1步:y = x² 在点 (t, t²) 处的导数为 2t,故切线为 y = 2tx − t²。两条抛物线的对称轴都平行于 y 轴,竖直直线与每条抛物线只交于一点,但并不相切。因此所有公切线都具有这种形式。\n第2步:代入 y = −x² + 8x − 20,得 −x² + 8x − 20 = 2tx − t²,即 x² + (2t − 8)x + (20 − t²) = 0。相切要求有重根,故判别式为 0:(2t − 8)² − 4(20 − t²) = 8t² − 32t − 16 = 0,即 t² − 4t − 2 = 0。\n第3步:该方程的判别式为 16 + 8 = 24 > 0,所以有两个不同的实根 t₁、t₂,恰有两条公切线。由韦达定理,t₁ + t₂ = 4,t₁t₂ = −2。(两抛物线不相交,因为 2x² − 8x + 20 = 0 的判别式为负。)\n第4步:P = (t₁, t₁²),Q = (t₂, t₂²),所以 PQ² = (t₁ − t₂)² + (t₁² − t₂²)² = (t₁ − t₂)²[1 + (t₁ + t₂)²]。\n第5步:(t₁ − t₂)² = (t₁ + t₂)² − 4t₁t₂ = 16 + 8 = 24,故 PQ² = 24 · (1 + 16) = 408。\n第6步:检验。t = 2 ± √6,即 t₁ ≈ 4.449,t₂ ≈ −0.449。(t₁ − t₂)² = 24,(t₁² − t₂²)² = 24 · 16 = 384,24 + 384 = 408,结果一致。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "geometric-distribution",
      "complementary-probability",
      "summation"
    ],
    "answer": "43",
    "version": {
      "ko": {
        "prompt": "아라, 보람, 철수가 각자 자기 동전을 서로 독립적으로 반복해서 던지고, 각자 처음으로 앞면이 나오면 멈춘다. 한 번 던질 때 앞면이 나올 확률은 아라의 동전이 1/2, 보람의 동전이 1/3, 철수의 동전이 1/4 이다. 각자의 던지기에는 1, 2, 3, … 번호를 붙인다. 철수가 처음으로 앞면을 얻은 번호가 아라가 처음으로 앞면을 얻은 번호와 보람이 처음으로 앞면을 얻은 번호보다 모두 엄격하게 클 확률은 서로소인 양의 정수 m, n 에 대해 m/n 이다. m + n 을 구하시오.",
        "hint": "철수의 첫 앞면이 k번째라고 고정하고, 나머지 두 사람이 k번째 이전에 이미 끝났을 확률을 여사건(k−1번 모두 뒷면)으로 구한 뒤 k에 대해 무한등비급수로 합하라.",
        "working": "1단계: X, Y, Z 를 각각 아라, 보람, 철수의 첫 앞면이 나온 번호라 하자. P(X ≥ k) = (1/2)^(k−1), P(Y ≥ k) = (2/3)^(k−1), P(Z = k) = (3/4)^(k−1) · (1/4).\n2단계: 구하는 사건은 X < Z 이고 Y < Z 이다. Z = k 로 고정하면 X < k 의 확률은 1 − (1/2)^(k−1), Y < k 의 확률은 1 − (2/3)^(k−1) 이고, 독립이므로 곱하면 된다.\n3단계: 곱을 전개하면 1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1) 이다.\n4단계: P = (1/4) Σ_{k≥1} (3/4)^(k−1)[1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1)] = (1/4)[1/(1 − 3/4) − 1/(1 − 3/8) − 1/(1 − 1/2) + 1/(1 − 1/4)] = (1/4)(4 − 8/5 − 2 + 4/3).\n5단계: 괄호 안은 (60 − 24 − 30 + 20)/15 = 26/15 이므로 P = 13/30 이다. 13과 30은 서로소이므로 m + n = 43.\n6단계: 검산. k = 1 항은 1 − 1 − 1 + 1 = 0 으로 사라지는데, 첫 번째 던지기에서는 철수보다 앞선 던지기가 없으므로 맞다. 또 P(X < Z) = 3/5, P(Y < Z) = 1/2 이므로 두 사건이 독립이라면 3/10 이고, 실제로는 Z 가 클 때 둘이 함께 일어나기 쉬워 양의 상관이 있으므로 13/30 ≈ 0.433 > 0.3 은 타당하다."
      },
      "en": {
        "prompt": "Ava, Ben, and Cy each repeatedly flip their own coin, independently of one another, and each stops at their first head. On each flip, Ava's coin lands heads with probability 1/2, Ben's with probability 1/3, and Cy's with probability 1/4. The flips of each person are numbered 1, 2, 3, …. The probability that Cy's first head occurs on a strictly later flip number than both Ava's first head and Ben's first head is m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Fix the flip number k of Cy's first head. Use the complement (all of the first k−1 flips are tails) for the other two, then sum over k as infinite geometric series.",
        "working": "Step 1: Let X, Y, Z be the flip numbers of the first head for Ava, Ben, Cy. Then P(X ≥ k) = (1/2)^(k−1), P(Y ≥ k) = (2/3)^(k−1), and P(Z = k) = (3/4)^(k−1) · (1/4).\nStep 2: We want X < Z and Y < Z. Given Z = k, P(X < k) = 1 − (1/2)^(k−1) and P(Y < k) = 1 − (2/3)^(k−1); by independence we multiply them.\nStep 3: Expanding the product gives 1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1).\nStep 4: P = (1/4) Σ_{k≥1} (3/4)^(k−1)[1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1)] = (1/4)[1/(1 − 3/4) − 1/(1 − 3/8) − 1/(1 − 1/2) + 1/(1 − 1/4)] = (1/4)(4 − 8/5 − 2 + 4/3).\nStep 5: The bracket equals (60 − 24 − 30 + 20)/15 = 26/15, so P = 13/30. Since gcd(13, 30) = 1, m + n = 43.\nStep 6: Check. The k = 1 term is 1 − 1 − 1 + 1 = 0, as it should be, since no earlier flip exists for Cy to be later than. Also P(X < Z) = 3/5 and P(Y < Z) = 1/2; independence would give 3/10, but a large Z makes both events more likely together, so 13/30 ≈ 0.433 > 0.3 is plausible."
      },
      "zh-Hans": {
        "prompt": "阿雅、小波、小成各自独立地反复掷自己的硬币,每人在第一次出现正面时停止。每掷一次,阿雅的硬币出现正面的概率为 1/2,小波的为 1/3,小成的为 1/4。每个人的投掷依次编号为 1, 2, 3, …。小成第一次出现正面的编号严格大于阿雅第一次出现正面的编号,同时也严格大于小波第一次出现正面的编号,这一事件的概率为 m/n,其中 m、n 为互质的正整数。求 m + n。",
        "hint": "固定小成首次出现正面的编号 k,对另外两人用对立事件(前 k−1 次全是反面)求其在第 k 次之前已经结束的概率,再对 k 用无穷等比级数求和。",
        "working": "第1步:设 X、Y、Z 分别为阿雅、小波、小成首次出现正面的编号。则 P(X ≥ k) = (1/2)^(k−1),P(Y ≥ k) = (2/3)^(k−1),P(Z = k) = (3/4)^(k−1) · (1/4)。\n第2步:所求事件为 X < Z 且 Y < Z。给定 Z = k,P(X < k) = 1 − (1/2)^(k−1),P(Y < k) = 1 − (2/3)^(k−1),由独立性相乘。\n第3步:展开乘积得 1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1)。\n第4步:P = (1/4) Σ_{k≥1} (3/4)^(k−1)[1 − (1/2)^(k−1) − (2/3)^(k−1) + (1/3)^(k−1)] = (1/4)[1/(1 − 3/4) − 1/(1 − 3/8) − 1/(1 − 1/2) + 1/(1 − 1/4)] = (1/4)(4 − 8/5 − 2 + 4/3)。\n第5步:括号内为 (60 − 24 − 30 + 20)/15 = 26/15,故 P = 13/30。因 gcd(13, 30) = 1,所以 m + n = 43。\n第6步:检验。k = 1 项为 1 − 1 − 1 + 1 = 0,符合实际,因为小成在第 1 次时不可能比别人更晚。又 P(X < Z) = 3/5,P(Y < Z) = 1/2,若两事件独立则为 3/10;但 Z 较大时两事件更易同时发生,存在正相关,所以 13/30 ≈ 0.433 > 0.3 是合理的。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "incircle-incenter-and-inradius",
      "herons-formula",
      "diophantine-equation"
    ],
    "answer": "192",
    "version": {
      "ko": {
        "prompt": "세 변의 길이가 모두 양의 정수이고 내접원의 반지름이 2 인 삼각형을 생각한다. 서로 합동인 삼각형은 하나로 센다. 이러한 모든 삼각형의 둘레의 길이의 합을 구하시오.",
        "hint": "s 를 반둘레라 하고 x = s − a, y = s − b, z = s − c 로 놓아라. 헤론의 공식과 넓이 = r·s 를 함께 쓰면 x, y, z 에 대한 간단한 부정방정식이 나온다. 둘레가 홀수일 때 x, y, z 가 정수가 아님에 주의하라.",
        "working": "1단계: 세 변을 a, b, c, 반둘레를 s, x = s − a, y = s − b, z = s − c (모두 양수, x + y + z = s) 로 놓는다. 헤론의 공식에서 넓이² = sxyz 이고 넓이 = rs 이므로 r²s² = sxyz, 곧 r²(x + y + z) = xyz 이다. r = 2 이면 xyz = 4(x + y + z).\n2단계: x = (b + c − a)/2 등이므로 둘레가 짝수이면 x, y, z 는 정수, 홀수이면 x = X/2, y = Y/2, z = Z/2 (X, Y, Z 는 홀수) 이다. 홀수 경우 식은 XYZ = 16(X + Y + Z) 이 되어 좌변은 홀수, 우변은 짝수라 불가능하다. 따라서 x, y, z 는 양의 정수이고, 일반성을 잃지 않고 x ≤ y ≤ z 로 둔다. 합동인 삼각형은 이렇게 정렬된 세 쌍과 일대일 대응한다.\n3단계: xyz = 4(x + y + z) ≤ 12z 이므로 xy ≤ 12 이고, 또 xy > 4 여야 z = 4(x + y)/(xy − 4) 가 양수이다. x² ≤ xy ≤ 12 에서 x ≤ 3.\n4단계: x = 1 이면 z = 4(y + 1)/(y − 4), 5 ≤ y ≤ 12: y = 5 → z = 24, y = 6 → z = 14, y = 8 → z = 9 (y = 9 는 z = 8 < y 로 탈락, 나머지는 정수 아님). x = 2 이면 z = 2(y + 2)/(y − 2), 3 ≤ y ≤ 6: y = 3 → z = 10, y = 4 → z = 6 (y = 5 는 정수 아님, y = 6 은 z = 4 < y 탈락). x = 3 이면 y = 3, 4 에서 z = 24/5, 7/2 로 정수가 아니다.\n5단계: (x, y, z) = (1, 5, 24), (1, 6, 14), (1, 8, 9), (2, 3, 10), (2, 4, 6) 이다. 변은 y + z, z + x, x + y 이므로 모두 양의 정수이고 삼각형이 성립한다. 둘레는 2(x + y + z) = 60, 42, 36, 30, 24.\n6단계: 합은 60 + 42 + 36 + 30 + 24 = 192. 검산: (2, 4, 6) 은 변 10, 8, 6, s = 12, 넓이² = 12 · 2 · 4 · 6 = 576 이므로 넓이 24, r = 24/12 = 2 이다."
      },
      "en": {
        "prompt": "Consider triangles whose side lengths are positive integers and whose incircle has radius 2. Congruent triangles are counted once. Find the sum of the perimeters of all such triangles.",
        "hint": "Let s be the semiperimeter and put x = s − a, y = s − b, z = s − c. Heron's formula together with Area = r·s gives a simple Diophantine equation in x, y, z. Watch for the case where the perimeter is odd and x, y, z are not integers.",
        "working": "Step 1: Let the sides be a, b, c, the semiperimeter s, and x = s − a, y = s − b, z = s − c (all positive, x + y + z = s). Heron gives Area² = sxyz, and Area = rs, so r²s² = sxyz, i.e. r²(x + y + z) = xyz. For r = 2: xyz = 4(x + y + z).\nStep 2: Since x = (b + c − a)/2 and so on, x, y, z are integers if the perimeter is even, and x = X/2, y = Y/2, z = Z/2 with X, Y, Z odd if it is odd. In the odd case the equation becomes XYZ = 16(X + Y + Z), with an odd left side and an even right side, which is impossible. So x, y, z are positive integers; assume x ≤ y ≤ z. Congruence classes of triangles correspond to such ordered triples.\nStep 3: xyz = 4(x + y + z) ≤ 12z gives xy ≤ 12, and we need xy > 4 so that z = 4(x + y)/(xy − 4) is positive. From x² ≤ xy ≤ 12 we get x ≤ 3.\nStep 4: For x = 1: z = 4(y + 1)/(y − 4) with 5 ≤ y ≤ 12 gives y = 5, z = 24; y = 6, z = 14; y = 8, z = 9 (y = 9 gives z = 8 < y, rejected; other y give non-integers). For x = 2: z = 2(y + 2)/(y − 2) with 3 ≤ y ≤ 6 gives y = 3, z = 10; y = 4, z = 6 (y = 5 is not an integer; y = 6 gives z = 4 < y). For x = 3: y = 3, 4 give z = 24/5, 7/2, not integers.\nStep 5: The triples are (1, 5, 24), (1, 6, 14), (1, 8, 9), (2, 3, 10), (2, 4, 6). The sides are y + z, z + x, x + y, all positive integers, so each is a valid triangle. The perimeters 2(x + y + z) are 60, 42, 36, 30, 24.\nStep 6: The sum is 60 + 42 + 36 + 30 + 24 = 192. Check: (2, 4, 6) gives sides 10, 8, 6 with s = 12 and Area² = 12 · 2 · 4 · 6 = 576, so Area = 24 and r = 24/12 = 2."
      },
      "zh-Hans": {
        "prompt": "考虑三边长均为正整数且内切圆半径为 2 的三角形,全等的三角形只算一个。求所有这样的三角形的周长之和。",
        "hint": "设 s 为半周长,令 x = s − a,y = s − b,z = s − c。把海伦公式与 面积 = r·s 结合,得到关于 x、y、z 的简单不定方程。注意周长为奇数时 x、y、z 不是整数。",
        "working": "第1步:设三边为 a、b、c,半周长为 s,x = s − a,y = s − b,z = s − c(均为正数,x + y + z = s)。海伦公式给出 面积² = sxyz,又 面积 = rs,所以 r²s² = sxyz,即 r²(x + y + z) = xyz。当 r = 2 时,xyz = 4(x + y + z)。\n第2步:因为 x = (b + c − a)/2 等,周长为偶数时 x、y、z 为整数;周长为奇数时 x = X/2,y = Y/2,z = Z/2,其中 X、Y、Z 为奇数。奇数情形下方程变为 XYZ = 16(X + Y + Z),左边为奇数、右边为偶数,不可能。所以 x、y、z 是正整数,不妨设 x ≤ y ≤ z。全等类三角形与这样的有序三元组一一对应。\n第3步:xyz = 4(x + y + z) ≤ 12z,得 xy ≤ 12,并且需 xy > 4,才能使 z = 4(x + y)/(xy − 4) 为正。由 x² ≤ xy ≤ 12 得 x ≤ 3。\n第4步:x = 1 时,z = 4(y + 1)/(y − 4),5 ≤ y ≤ 12:y = 5 得 z = 24;y = 6 得 z = 14;y = 8 得 z = 9(y = 9 时 z = 8 < y,舍去;其余 y 不是整数)。x = 2 时,z = 2(y + 2)/(y − 2),3 ≤ y ≤ 6:y = 3 得 z = 10;y = 4 得 z = 6(y = 5 非整数;y = 6 时 z = 4 < y 舍去)。x = 3 时,y = 3、4 分别得 z = 24/5、7/2,不是整数。\n第5步:三元组为 (1, 5, 24)、(1, 6, 14)、(1, 8, 9)、(2, 3, 10)、(2, 4, 6)。三边为 y + z、z + x、x + y,均为正整数,三角形成立。周长 2(x + y + z) 分别为 60、42、36、30、24。\n第6步:总和为 60 + 42 + 36 + 30 + 24 = 192。检验:(2, 4, 6) 对应边长 10、8、6,s = 12,面积² = 12 · 2 · 4 · 6 = 576,面积 = 24,r = 24/12 = 2。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "geometric-sequence",
      "factor-counting",
      "modular-arithmetic",
      "floor-and-ceiling-functions"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "50! 의 양의 약수 중에서 완전제곱수이면서 6 의 배수인 것의 개수를 N 이라 하자. N 을 1000 으로 나눈 나머지를 구하시오.",
        "hint": "각 소수 p 에 대해 ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + … 로 50! 의 소인수분해를 구하라. 완전제곱수이면서 6 의 배수이면 2 와 3 의 지수는 0 이 아닌 짝수여야 한다.",
        "working": "1단계: 소수 p 의 지수는 v_p(50!) = ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + … 이다. 2: 25+12+6+3+1 = 47, 3: 16+5+1 = 22, 5: 10+2 = 12, 7: 7+1 = 8, 11: 4, 13: 3, 17, 19, 23: 각각 2, 29, 31, 37, 41, 43, 47: 각각 1.\n2단계: 약수 d = ∏ p^(e_p) 가 완전제곱수일 필요충분조건은 모든 e_p 가 짝수인 것이다. 6 의 배수이려면 e₂ ≥ 1, e₃ ≥ 1 이어야 하는데 짝수이므로 e₂ ≥ 2, e₃ ≥ 2 이다.\n3단계: 소수별 선택의 수를 센다. p=2: e₂ ∈ {2, 4, …, 46} 이므로 23가지. p=3: e₃ ∈ {2, 4, …, 22} 이므로 11가지. 나머지 소수는 0 도 가능하다: 5 는 {0, 2, …, 12} 로 7가지, 7 은 {0, 2, …, 8} 로 5가지, 11 은 {0, 2, 4} 로 3가지, 13, 17, 19, 23 은 짝수 지수가 0, 2 뿐이므로 각각 2가지이다. 지수가 1 인 소수 29, 31, 37, 41, 43, 47 은 짝수 지수가 0 뿐이므로 각각 1가지만 허용된다.\n4단계: 곱의 법칙으로 N = 23 · 11 · 7 · 5 · 3 · 2⁴ = 253 · 7 · 5 · 3 · 16 = 26565 · 16 = 425040 이다.\n5단계: 425040 을 1000 으로 나눈 나머지는 40 이다. 답은 40."
      },
      "en": {
        "prompt": "Let N be the number of positive divisors of 50! that are perfect squares and are divisible by 6. Find the remainder when N is divided by 1000.",
        "hint": "Find the prime factorization of 50! using ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + … for each prime p. A divisor that is a perfect square and a multiple of 6 must have even, nonzero exponents of 2 and 3.",
        "working": "Step 1: The exponent of a prime p in 50! is v_p(50!) = ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + …. For 2: 25+12+6+3+1 = 47; for 3: 16+5+1 = 22; for 5: 10+2 = 12; for 7: 7+1 = 8; for 11: 4; for 13: 3; for 17, 19, 23: 2 each; for 29, 31, 37, 41, 43, 47: 1 each.\nStep 2: A divisor d = ∏ p^(e_p) is a perfect square exactly when every e_p is even. Being a multiple of 6 requires e₂ ≥ 1 and e₃ ≥ 1; since these are even, this means e₂ ≥ 2 and e₃ ≥ 2.\nStep 3: Count the choices prime by prime. For p=2: e₂ ∈ {2, 4, …, 46}, so 23 choices. For p=3: e₃ ∈ {2, 4, …, 22}, so 11 choices. The other primes may use exponent 0: 5 has {0, 2, …, 12}, 7 choices; 7 has {0, 2, …, 8}, 5 choices; 11 has {0, 2, 4}, 3 choices; 13, 17, 19, 23 each have only the even exponents 0 and 2, so 2 choices each. The primes 29, 31, 37, 41, 43, 47 have exponent 1 in 50!, so the only even exponent allowed is 0, giving 1 choice each.\nStep 4: By the multiplication principle, N = 23 · 11 · 7 · 5 · 3 · 2⁴ = 253 · 7 · 5 · 3 · 16 = 26565 · 16 = 425040.\nStep 5: The remainder when 425040 is divided by 1000 is 40. The answer is 40."
      },
      "zh-Hans": {
        "prompt": "设 N 为 50! 的正约数中既是完全平方数又是 6 的倍数的个数。求 N 除以 1000 的余数。",
        "hint": "对每个素数 p，用 ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + … 求出 50! 的素因数分解。既是完全平方数又是 6 的倍数的约数，其中 2 和 3 的指数必须是不为 0 的偶数。",
        "working": "第1步：素数 p 在 50! 中的指数为 v_p(50!) = ⌊50/p⌋ + ⌊50/p²⌋ + ⌊50/p³⌋ + …。2：25+12+6+3+1 = 47；3：16+5+1 = 22；5：10+2 = 12；7：7+1 = 8；11：4；13：3；17、19、23：各为 2；29、31、37、41、43、47：各为 1。\n第2步：约数 d = ∏ p^(e_p) 是完全平方数当且仅当所有 e_p 都是偶数。是 6 的倍数要求 e₂ ≥ 1 且 e₃ ≥ 1，而它们是偶数，所以 e₂ ≥ 2，e₃ ≥ 2。\n第3步：逐个素数计数。p=2：e₂ ∈ {2, 4, …, 46}，共 23 种。p=3：e₃ ∈ {2, 4, …, 22}，共 11 种。其余素数的指数可以取 0：5 取 {0, 2, …, 12}，共 7 种；7 取 {0, 2, …, 8}，共 5 种；11 取 {0, 2, 4}，共 3 种；13、17、19、23 的偶数指数只有 0 和 2，各 2 种。指数为 1 的素数 29、31、37、41、43、47，唯一允许的偶数指数是 0，各 1 种。\n第4步：由乘法原理，N = 23 · 11 · 7 · 5 · 3 · 2⁴ = 253 · 7 · 5 · 3 · 16 = 26565 · 16 = 425040。\n第5步：425040 除以 1000 的余数为 40。答案为 40。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "power-of-a-point",
      "angle-bisector-theorem",
      "divisibility"
    ],
    "answer": "126",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC 에서 AB = 24, AC = 40 이다. 각 A 의 이등분선이 변 BC 와 만나는 점을 D, 삼각형 ABC 의 외접원과 A 가 아닌 점에서 다시 만나는 점을 E 라 하자. BC 의 길이는 정해져 있지 않고, AD 와 DE 가 모두 양의 정수가 되는 모든 삼각형 ABC 를 생각할 때, AD 가 가질 수 있는 모든 값의 합을 구하시오.",
        "hint": "각의 이등분선 정리로 BD : DC 를 구하고, 현 AE 와 BC 가 D 에서 만나는 것에 방멱 정리를 쓰라. 닮은 삼각형 ABD ~ AEC 로 AD · AE = AB · AC 를 얻으면 DE 는 AD 만의 식이 되고, 약수 조건과 삼각형 부등식이 남는다.",
        "working": "1단계: 각의 이등분선 정리에 의해 BD : DC = 24 : 40 = 3 : 5 이므로 BD = 3t, DC = 5t, BC = 8t 로 놓는다. 삼각형 부등식 40 − 24 < BC < 40 + 24 에서 16 < 8t < 64, 곧 2 < t < 8.\n2단계: a = AD 라 하자. 현 AE 와 BC 가 D 에서 만나므로 방멱 정리에 의해 AD · DE = BD · DC = 15t².\n3단계: 삼각형 ABD 와 AEC 는 ∠BAD = ∠EAC, ∠ABD = ∠AEC 이므로 닮음이고, AB/AE = AD/AC 에서 AD · AE = AB · AC = 960 이다. AE = a + DE 이므로 a² + a · DE = 960, 곧 DE = 960/a − a 이고, 2단계와 합치면 15t² = 960 − a² 이다.\n4단계: a 가 정수일 때 DE = 960/a − a 가 정수일 필요충분조건은 a 가 960 의 약수인 것이다. 반대로 약수 a 가 주어지면 t² = (960 − a²)/15 이고 2 < t < 8, 즉 60 < 960 − a² < 960 이면 BC = 8t 로 변 24, 40, 8t 인 삼각형이 존재하며 그 삼각형에서 AD = a 이다. 이 조건은 0 < a < 30 과 같다.\n5단계: 960 = 2⁶ · 3 · 5 의 약수 중 30 보다 작은 것은 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24 이다. a = 30 은 t = 2 로 BC = 16 이 되어 삼각형이 퇴화하므로 제외한다.\n6단계: 합은 1 + 2 + 3 + 4 + 5 + 6 + 8 + 10 + 12 + 15 + 16 + 20 + 24 = 126. 검산: a = 24 이면 t² = 384/15 = 25.6, t ≈ 5.06 은 (2, 8) 안에 있고 DE = 960/24 − 24 = 16 은 정수이다."
      },
      "en": {
        "prompt": "In triangle ABC, AB = 24 and AC = 40. The bisector of angle A meets side BC at D and meets the circumcircle of triangle ABC again at E. The length BC is not specified. Consider all triangles ABC for which AD and DE are both positive integers, and find the sum of all possible values of AD.",
        "hint": "Use the angle bisector theorem for BD : DC, and the power of a point at D for the chords AE and BC. Similar triangles ABD ~ AEC give AD · AE = AB · AC, so DE depends only on AD; then a divisibility condition and the triangle inequality remain.",
        "working": "Step 1: By the angle bisector theorem, BD : DC = 24 : 40 = 3 : 5, so let BD = 3t, DC = 5t, BC = 8t. The triangle inequality 40 − 24 < BC < 40 + 24 gives 16 < 8t < 64, i.e. 2 < t < 8.\nStep 2: Let a = AD. The chords AE and BC meet at D, so by power of a point AD · DE = BD · DC = 15t².\nStep 3: Triangles ABD and AEC are similar (∠BAD = ∠EAC and ∠ABD = ∠AEC), so AB/AE = AD/AC and AD · AE = AB · AC = 960. Since AE = a + DE, a² + a · DE = 960, so DE = 960/a − a. Combined with Step 2, 15t² = 960 − a².\nStep 4: For integer a, DE = 960/a − a is an integer exactly when a divides 960. Conversely, for a divisor a, set t² = (960 − a²)/15. We need 2 < t < 8, i.e. 60 < 960 − a² < 960, which is equivalent to 0 < a < 30. Then a triangle with sides 24, 40, 8t exists and has AD = a.\nStep 5: The divisors of 960 = 2⁶ · 3 · 5 below 30 are 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24. The divisor a = 30 gives t = 2 and BC = 16, a degenerate triangle, so it is excluded.\nStep 6: The sum is 1 + 2 + 3 + 4 + 5 + 6 + 8 + 10 + 12 + 15 + 16 + 20 + 24 = 126. Check: for a = 24, t² = 384/15 = 25.6, so t ≈ 5.06 lies in (2, 8), and DE = 960/24 − 24 = 16 is an integer."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,AB = 24,AC = 40。∠A 的平分线交边 BC 于点 D,并再次交三角形 ABC 的外接圆于点 E。BC 的长度未给定。考虑所有使 AD 与 DE 都是正整数的三角形 ABC,求 AD 所有可能取值之和。",
        "hint": "用角平分线定理求 BD : DC,并对相交弦 AE 与 BC 使用点的幂(相交弦定理)。由相似三角形 ABD ~ AEC 得 AD · AE = AB · AC,于是 DE 只依赖于 AD;剩下整除条件与三角形不等式。",
        "working": "第1步:由角平分线定理,BD : DC = 24 : 40 = 3 : 5,设 BD = 3t,DC = 5t,BC = 8t。三角形不等式 40 − 24 < BC < 40 + 24 给出 16 < 8t < 64,即 2 < t < 8。\n第2步:设 a = AD。弦 AE 与 BC 相交于 D,由相交弦定理(点的幂)得 AD · DE = BD · DC = 15t²。\n第3步:三角形 ABD 与 AEC 相似(∠BAD = ∠EAC,∠ABD = ∠AEC),故 AB/AE = AD/AC,从而 AD · AE = AB · AC = 960。因 AE = a + DE,得 a² + a · DE = 960,即 DE = 960/a − a。与第2步结合,15t² = 960 − a²。\n第4步:当 a 为整数时,DE = 960/a − a 为整数当且仅当 a 整除 960。反过来,对于 960 的约数 a,令 t² = (960 − a²)/15,需满足 2 < t < 8,即 60 < 960 − a² < 960,等价于 0 < a < 30。此时存在边长为 24、40、8t 的三角形,且其 AD = a。\n第5步:960 = 2⁶ · 3 · 5 的小于 30 的约数为 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24。a = 30 对应 t = 2,BC = 16,三角形退化,故排除。\n第6步:总和为 1 + 2 + 3 + 4 + 5 + 6 + 8 + 10 + 12 + 15 + 16 + 20 + 24 = 126。检验:a = 24 时,t² = 384/15 = 25.6,t ≈ 5.06 在 (2, 8) 内,且 DE = 960/24 − 24 = 16 为整数。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "vietas-formulas",
      "polynomial",
      "algebraic-manipulation"
    ],
    "answer": "780",
    "version": {
      "ko": {
        "prompt": "실수 m에 대하여 삼차다항식 x³ − 30x² + 281x − m 이 세 개의 양의 실근을 갖고, 그 세 근이 직각삼각형의 세 변의 길이가 된다고 한다. m의 값을 구하시오.",
        "hint": "세 근을 a, b, c라 하면 직각삼각형이라는 조건은 (b²+c²−a²)(c²+a²−b²)(a²+b²−c²)=0 으로 쓸 수 있다. 이 곱을 기본대칭식 e₁, e₂, e₃ 으로 바꾸어 비에타의 공식을 적용하라.",
        "working": "1단계: 세 근을 a, b, c라 하면 비에타의 공식에서 e₁=a+b+c=30, e₂=ab+bc+ca=281, e₃=abc=m 이다. 양의 세 수가 직각삼각형의 변이 되는 것은 어떤 한 수의 제곱이 나머지 두 수의 제곱의 합과 같을 때, 즉 세 인수 b²+c²−a², c²+a²−b², a²+b²−c² 중 하나가 0일 때이다. 따라서 세 인수의 곱이 0이라는 것이 필요충분조건이다.\n2단계: p=a²+b²+c²=e₁²−2e₂=900−562=338 이라 하면 각 인수는 p−2a², p−2b², p−2c² 이다. 곱을 전개하고 q=a²b²+b²c²+c²a²=e₂²−2e₁e₃=78961−60m 을 쓰면 (p−2a²)(p−2b²)(p−2c²) = −p³+4pq−8m² 이다.\n3단계: 조건은 p³−4pq+8m²=0 이다. p³=38614472, 4pq=1352(78961−60m)=106755272−81120m 이므로 8m²+81120m−68140800=0, 8로 나누면 m²+10140m−8517600=0, 즉 (m−780)(m+10920)=0 이다.\n4단계: 세 근이 모두 양수이면 m=abc>0 이므로 m=−10920 은 불가능하다. 따라서 m=780 이다.\n5단계: 검산. m=780이면 x³−30x²+281x−780=(x−5)(x−12)(x−13) 이고 5²+12²=13² 이므로 조건을 만족한다. 답은 780."
      },
      "en": {
        "prompt": "For a real number m, the cubic x³ − 30x² + 281x − m has three positive real roots, and these three roots are the side lengths of a right triangle. Find m.",
        "hint": "If the roots are a, b, c, the right-triangle condition is (b²+c²−a²)(c²+a²−b²)(a²+b²−c²)=0. Rewrite this product in terms of the elementary symmetric sums e₁, e₂, e₃ and use Vieta's formulas.",
        "working": "Step 1: Let the roots be a, b, c. Vieta gives e₁=a+b+c=30, e₂=ab+bc+ca=281, e₃=abc=m. Three positive numbers are the sides of a right triangle exactly when the square of one equals the sum of the squares of the other two, i.e. when one of b²+c²−a², c²+a²−b², a²+b²−c² is 0. So the condition is equivalent to the product of these three factors being 0.\nStep 2: Put p=a²+b²+c²=e₁²−2e₂=900−562=338. The factors are p−2a², p−2b², p−2c². With q=a²b²+b²c²+c²a²=e₂²−2e₁e₃=78961−60m, the product expands to (p−2a²)(p−2b²)(p−2c²) = −p³+4pq−8m².\nStep 3: The condition is p³−4pq+8m²=0. Here p³=38614472 and 4pq=1352(78961−60m)=106755272−81120m, so 8m²+81120m−68140800=0. Dividing by 8 gives m²+10140m−8517600=0, i.e. (m−780)(m+10920)=0.\nStep 4: Since the roots are all positive, m=abc>0, so m=−10920 is impossible. Hence m=780.\nStep 5: Check. For m=780, x³−30x²+281x−780=(x−5)(x−12)(x−13), and 5²+12²=13², so the conditions hold. The answer is 780."
      },
      "zh-Hans": {
        "prompt": "设 m 为实数，三次多项式 x³ − 30x² + 281x − m 有三个正实根，且这三个根恰好是某个直角三角形三边的长。求 m 的值。",
        "hint": "设三根为 a, b, c，则直角三角形的条件等价于 (b²+c²−a²)(c²+a²−b²)(a²+b²−c²)=0。把这个乘积用基本对称多项式 e₁, e₂, e₃ 表示，再用韦达定理。",
        "working": "第1步：设三根为 a, b, c。由韦达定理，e₁=a+b+c=30，e₂=ab+bc+ca=281，e₃=abc=m。三个正数是直角三角形的三边，当且仅当其中某一个数的平方等于另两个数的平方和，即 b²+c²−a²、c²+a²−b²、a²+b²−c² 中有一个为0。因此条件等价于这三个因式的乘积为0。\n第2步：令 p=a²+b²+c²=e₁²−2e₂=900−562=338，则三个因式分别为 p−2a²、p−2b²、p−2c²。令 q=a²b²+b²c²+c²a²=e₂²−2e₁e₃=78961−60m，则乘积展开为 (p−2a²)(p−2b²)(p−2c²) = −p³+4pq−8m²。\n第3步：条件即 p³−4pq+8m²=0。其中 p³=38614472，4pq=1352(78961−60m)=106755272−81120m，所以 8m²+81120m−68140800=0，两边除以8得 m²+10140m−8517600=0，即 (m−780)(m+10920)=0。\n第4步：三个根都是正数，所以 m=abc>0，故 m=−10920 不可能，从而 m=780。\n第5步：检验。当 m=780 时，x³−30x²+281x−780=(x−5)(x−12)(x−13)，且 5²+12²=13²，条件成立。答案为 780。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "3d-geometry",
      "sphere",
      "coordinate-geometry",
      "symmetry"
    ],
    "answer": "258",
    "version": {
      "ko": {
        "prompt": "사면체 OABC에서 세 모서리 OA, OB, OC는 서로 수직이고 OA=18, OB=12, OC=6 이다. 구 ω₁은 사면체 안에 있으면서 네 면에 모두 접하고, 중심을 P라 한다. 구 ω₂는 네 꼭짓점 O, A, B, C를 모두 지나고, 중심을 Q라 한다. 구 ω₃은 평면 OAB, OBC, OCA와 평면 ABC에 모두 접하며, 중심이 O에서 뻗는 세 모서리 방향의 양의 영역(세 좌표평면이 이루는 삼면각 안쪽)에 있고 평면 ABC에 대하여 O의 반대쪽에 있다. ω₃의 중심을 T라 할 때 PQ² + QT² + TP² 의 값을 구하시오.",
        "hint": "O를 원점, 세 모서리를 좌표축으로 놓아라. 세 좌표평면에 접하는 구의 중심은 (r, r, r) 꼴이고, 평면 ABC까지의 거리는 점과 평면 사이의 거리 공식으로 구한다. 외접구의 중심은 O, A, B, C에서 같은 거리인 점이다.",
        "working": "1단계: O=(0,0,0), A=(18,0,0), B=(0,12,0), C=(0,0,6) 으로 놓는다. 평면 ABC는 x/18+y/12+z/6=1 이므로 양변에 36을 곱해 2x+3y+6z=36 이고 법선벡터의 크기는 √(4+9+36)=7 이다. O는 이 평면의 2x+3y+6z<36 쪽에 있다.\n2단계: 내접구 ω₁은 세 좌표평면에 접하므로 중심이 (r,r,r) 이고, 평면 ABC까지의 거리가 (36−11r)/7 = r 이다. 36−11r=7r 에서 r=2 이므로 P=(2,2,2).\n3단계: 외접구의 중심 Q=(x,y,z) 는 O와 A에서 같은 거리이므로 x=9, O와 B에서 같은 거리이므로 y=6, O와 C에서 같은 거리이므로 z=3 이다. 따라서 Q=(9,6,3).\n4단계: ω₃은 세 좌표평면에 접하고 중심이 양의 영역에 있으므로 T=(ρ,ρ,ρ) 이다. 평면 ABC에 대하여 O의 반대쪽에 있으므로 거리는 (11ρ−36)/7 = ρ 이고, 11ρ−36=7ρ 에서 ρ=9, 즉 T=(9,9,9). (O와 같은 쪽에 있는 경우는 2단계의 식과 같아져 ρ=2, 즉 P가 나올 뿐이므로 O의 반대쪽에서는 ρ=9 하나뿐이다.)\n5단계: PQ=(7,4,1) 에서 PQ²=49+16+1=66, QT=(0,3,6) 에서 QT²=9+36=45, TP=(7,7,7) 에서 TP²=147 이다. 합은 66+45+147=258 이다.\n6단계: 검산. Q=(9,6,3) 에서 O, A, B, C까지 거리의 제곱은 각각 9²+6²+3²=126, (9−18)²+6²+3²=126, 9²+(6−12)²+3²=126, 9²+6²+(3−6)²=126 으로 모두 126이다. 또 P, Q, T 사이 거리의 제곱 66, 45, 147의 합은 258 이다. 답은 258."
      },
      "en": {
        "prompt": "In tetrahedron OABC the edges OA, OB, OC are pairwise perpendicular with OA=18, OB=12, OC=6. Sphere ω₁ lies inside the tetrahedron and is tangent to all four faces; its center is P. Sphere ω₂ passes through all four vertices O, A, B, C; its center is Q. Sphere ω₃ is tangent to the planes OAB, OBC, OCA and to the plane ABC; its center lies in the positive region in the directions of the three edges from O (inside the trihedral angle formed by the three coordinate planes) and on the opposite side of plane ABC from O. Let T be the center of ω₃. Find PQ² + QT² + TP².",
        "hint": "Put O at the origin and the edges on the coordinate axes. A sphere tangent to the three coordinate planes has its center at (r, r, r), and the distance to plane ABC comes from the point-to-plane distance formula. The circumcenter is equidistant from O, A, B, C.",
        "working": "Step 1: Take O=(0,0,0), A=(18,0,0), B=(0,12,0), C=(0,0,6). Plane ABC is x/18+y/12+z/6=1, i.e. 2x+3y+6z=36, with normal length √(4+9+36)=7. The point O lies on the side 2x+3y+6z<36.\nStep 2: The inscribed sphere ω₁ is tangent to the coordinate planes, so its center is (r,r,r) and its distance to plane ABC is (36−11r)/7 = r. Then 36−11r=7r, so r=2 and P=(2,2,2).\nStep 3: The circumcenter Q=(x,y,z) is equidistant from O and A, giving x=9; from O and B, giving y=6; from O and C, giving z=3. So Q=(9,6,3).\nStep 4: ω₃ is tangent to the coordinate planes with its center in the positive region, so T=(ρ,ρ,ρ). Being on the opposite side of plane ABC from O, its distance is (11ρ−36)/7 = ρ, so 11ρ−36=7ρ and ρ=9, T=(9,9,9). (On the same side as O the equation would be the one from Step 2, giving only ρ=2, which is P; so on the far side ρ=9 is the only possibility.)\nStep 5: PQ=(7,4,1) gives PQ²=49+16+1=66; QT=(0,3,6) gives QT²=9+36=45; TP=(7,7,7) gives TP²=147. The sum is 66+45+147=258.\nStep 6: Check. The squared distances from Q=(9,6,3) to O, A, B, C are 9²+6²+3²=126, (9−18)²+6²+3²=126, 9²+(6−12)²+3²=126 and 9²+6²+(3−6)²=126, all equal to 126. The squared distances between P, Q, T are 66, 45, 147, with total 258. The answer is 258."
      },
      "zh-Hans": {
        "prompt": "四面体 OABC 中，棱 OA、OB、OC 两两垂直，OA=18，OB=12，OC=6。球 ω₁ 在四面体内部且与四个面都相切，球心为 P。球 ω₂ 经过四个顶点 O、A、B、C，球心为 Q。球 ω₃ 与平面 OAB、OBC、OCA 以及平面 ABC 都相切，其球心位于从 O 出发沿三条棱方向的正向区域（即三个坐标平面所成三面角的内部），并且与 O 分居平面 ABC 的两侧。设 ω₃ 的球心为 T，求 PQ² + QT² + TP² 的值。",
        "hint": "取 O 为原点，三条棱为坐标轴。与三个坐标平面都相切的球，球心形如 (r, r, r)，到平面 ABC 的距离用点到平面的距离公式求。外接球球心到 O、A、B、C 的距离相等。",
        "working": "第1步：取 O=(0,0,0)，A=(18,0,0)，B=(0,12,0)，C=(0,0,6)。平面 ABC 为 x/18+y/12+z/6=1，即 2x+3y+6z=36，法向量长度为 √(4+9+36)=7。点 O 在 2x+3y+6z<36 一侧。\n第2步：内切球 ω₁ 与三个坐标平面相切，球心为 (r,r,r)，到平面 ABC 的距离为 (36−11r)/7 = r。由 36−11r=7r 得 r=2，故 P=(2,2,2)。\n第3步：外接球球心 Q=(x,y,z) 到 O、A 等距得 x=9，到 O、B 等距得 y=6，到 O、C 等距得 z=3，故 Q=(9,6,3)。\n第4步：ω₃ 与三个坐标平面相切且球心在正向区域，故 T=(ρ,ρ,ρ)。它与 O 在平面 ABC 的异侧，所以距离为 (11ρ−36)/7 = ρ，得 11ρ−36=7ρ，ρ=9，T=(9,9,9)。（若与 O 同侧，则得到第2步的方程，只有 ρ=2，那正是 P；所以在异侧时 ρ=9 是唯一的。）\n第5步：PQ=(7,4,1)，PQ²=49+16+1=66；QT=(0,3,6)，QT²=9+36=45；TP=(7,7,7)，TP²=147。三者之和为 66+45+147=258。\n第6步：检验。Q=(9,6,3) 到 O、A、B、C 的距离平方分别为 9²+6²+3²=126，(9−18)²+6²+3²=126，9²+(6−12)²+3²=126，9²+6²+(3−6)²=126，全部等于 126。P、Q、T 两两之间距离的平方 66、45、147 之和为 258。答案为 258。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "bijection",
      "prime-factorization",
      "optimization"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "어떤 제어판은 서로 독립인 여러 줄의 스위치로 이루어져 있고, 각 줄에는 스위치가 1개 이상 있으며 각 스위치는 켜짐 또는 꺼짐 상태이다. 한 줄의 설정이 안전하다는 것은 그 줄에서 이웃한 두 스위치가 동시에 켜져 있는 곳이 없다는 뜻이고, 제어판의 설정이 안전하다는 것은 모든 줄의 설정이 안전하다는 뜻이다. 이 제어판의 안전한 설정의 수가 정확히 332640 이 되도록 할 때, 필요한 스위치 개수(모든 줄의 합)의 최솟값을 구하시오.",
        "hint": "스위치가 j개인 한 줄의 안전한 설정의 수 aⱼ가 a₁=2, a₂=3, aⱼ=aⱼ₋₁+aⱼ₋₂ 를 만족함을 보여라. 제어판 전체의 설정 수는 줄별 수의 곱이므로, 332640을 이런 수들의 곱으로 나누는 가장 싼 방법을 찾아라.",
        "working": "1단계: 스위치 j개인 줄의 안전한 설정 수를 aⱼ라 하자. 첫 스위치가 꺼져 있으면 나머지 j−1개가 안전하면 되고(aⱼ₋₁가지), 켜져 있으면 둘째가 꺼져 있어야 하고 나머지 j−2개가 안전하면 된다(aⱼ₋₂가지). 따라서 aⱼ=aⱼ₋₁+aⱼ₋₂, a₁=2, a₂=3 이고 수열은 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, … 이다. 줄 하나를 이룬 비용은 스위치 수 j이고 각 줄은 독립이므로 전체 설정 수는 줄별 수의 곱이다.\n2단계: 332640=2⁵·3³·5·7·11 이다. 332640 이하의 피보나치 수 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368, 75025, 121393, 196418, 317811 중 332640의 약수는 소인수가 모두 {2,3,5,7,11}에 속하는 것뿐이다. 나머지는 모두 13, 17, 23, 29, 37, 41, 47, 61, 89, 199, 233, 3001 등 다른 소인수를 포함하므로 제외된다. 쓸 수 있는 줄의 설정 수는 2(비용 1), 3(비용 2), 5(비용 3), 8(비용 4), 21(비용 6), 55(비용 8), 144(비용 10)이다.\n3단계: 소인수 7을 포함하는 것은 21뿐이므로 21이 정확히 한 번 쓰이고, 소인수 11을 포함하는 것은 55뿐이므로 55가 정확히 한 번 쓰이며 5도 여기서 소진된다. 남는 몫은 332640/(21·55)=288=2⁵·3² 이고 여기에는 2, 3, 8, 144만 쓸 수 있다.\n4단계: 8 하나(비용 4)를 2·2·2(비용 3)로 바꾸면 비용이 줄고, 144 하나(비용 10)를 2·2·2·2·3·3(비용 8)으로 바꾸어도 줄어든다. 따라서 288에는 2를 다섯 번, 3을 두 번 쓰는 것이 최선이고 비용은 5·1+2·2=9 이다.\n5단계: 최솟값은 6+8+9=23 이다.\n6단계: 검산. 줄 구성 6개, 8개, 1개짜리 5줄, 2개짜리 2줄이면 설정 수는 21·55·2⁵·3²=1155·288=332640 이고 스위치 수는 6+8+5+4=23 이다. 답은 23."
      },
      "en": {
        "prompt": "A control panel consists of several independent rows of switches; every row has at least one switch, and each switch is either on or off. A setting of a row is safe if no two adjacent switches in that row are both on, and a setting of the panel is safe if the setting of every row is safe. The panel is to have exactly 332640 safe settings. Find the minimum possible total number of switches (summed over all rows).",
        "hint": "Show that the number aⱼ of safe settings of a row of j switches satisfies a₁=2, a₂=3, aⱼ=aⱼ₋₁+aⱼ₋₂. The panel's count is the product of the row counts, so find the cheapest way to write 332640 as a product of such numbers.",
        "working": "Step 1: Let aⱼ be the number of safe settings of a row of j switches. If the first switch is off, the other j−1 switches must be safe (aⱼ₋₁ ways); if it is on, the second must be off and the other j−2 must be safe (aⱼ₋₂ ways). So aⱼ=aⱼ₋₁+aⱼ₋₂ with a₁=2, a₂=3, giving 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, … A row of j switches costs j, and the rows are independent, so the panel's count is the product of the row counts.\nStep 2: 332640=2⁵·3³·5·7·11. Among the numbers 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368, 75025, 121393, 196418, 317811 (all of this type up to 332640), a divisor of 332640 must have all prime factors in {2,3,5,7,11}. Every other one contains one of 13, 17, 23, 29, 37, 41, 47, 61, 89, 199, 233, 3001, etc., so it is excluded. The usable row counts are 2 (cost 1), 3 (cost 2), 5 (cost 3), 8 (cost 4), 21 (cost 6), 55 (cost 8), 144 (cost 10).\nStep 3: Only 21 contains the prime 7, so 21 is used exactly once; only 55 contains the prime 11, so 55 is used exactly once, and it also uses up the factor 5. The remaining quotient is 332640/(21·55)=288=2⁵·3², to be built from 2, 3, 8, 144 only.\nStep 4: Replacing an 8 (cost 4) by 2·2·2 (cost 3) lowers the cost, and replacing a 144 (cost 10) by 2·2·2·2·3·3 (cost 8) also lowers it. So the best way to build 288 uses five 2's and two 3's, at cost 5·1+2·2=9.\nStep 5: The minimum total is 6+8+9=23.\nStep 6: Check. Rows of 6, 8, five rows of 1 and two rows of 2 give 21·55·2⁵·3²=1155·288=332640 safe settings with 6+8+5+4=23 switches. The answer is 23."
      },
      "zh-Hans": {
        "prompt": "某控制面板由若干条相互独立的开关行组成，每行至少有一个开关，每个开关只有“开”或“关”两种状态。若一行中没有任何两个相邻开关同时处于“开”，则称该行的这种设置是安全的；若每一行的设置都安全，则称整个面板的设置是安全的。要求该面板恰好有 332640 种安全设置，求所需开关总数（各行相加）的最小值。",
        "hint": "证明含 j 个开关的一行的安全设置数 aⱼ 满足 a₁=2，a₂=3，aⱼ=aⱼ₋₁+aⱼ₋₂。整个面板的设置数是各行设置数的乘积，因此要找出把 332640 写成这类数之积的最省方式。",
        "working": "第1步：设含 j 个开关的一行有 aⱼ 种安全设置。若第一个开关为“关”，其余 j−1 个开关只需安全（aⱼ₋₁ 种）；若为“开”，则第二个必须为“关”，其余 j−2 个只需安全（aⱼ₋₂ 种）。故 aⱼ=aⱼ₋₁+aⱼ₋₂，a₁=2，a₂=3，数列为 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, …。一行的代价是开关数 j，各行独立，所以整个面板的设置数是各行设置数之积。\n第2步：332640=2⁵·3³·5·7·11。332640 以内的此类数有 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368, 75025, 121393, 196418, 317811，其中能整除 332640 的数，素因子必须都属于 {2,3,5,7,11}。其余各数都含有 13、17、23、29、37、41、47、61、89、199、233、3001 等其他素因子，应排除。可用的行设置数为 2（代价1）、3（代价2）、5（代价3）、8（代价4）、21（代价6）、55（代价8）、144（代价10）。\n第3步：含素因子 7 的只有 21，所以 21 恰好用一次；含素因子 11 的只有 55，所以 55 恰好用一次，同时用掉因子 5。剩下的商为 332640/(21·55)=288=2⁵·3²，只能用 2、3、8、144 来组成。\n第4步：把一个 8（代价4）换成 2·2·2（代价3）会降低代价，把一个 144（代价10）换成 2·2·2·2·3·3（代价8）也会降低代价。所以 288 最优的写法是五个 2 和两个 3，代价为 5·1+2·2=9。\n第5步：总代价的最小值为 6+8+9=23。\n第6步：检验。取 6 个、8 个开关的两行，再加五条 1 个开关的行和两条 2 个开关的行，安全设置数为 21·55·2⁵·3²=1155·288=332640，开关数为 6+8+5+4=23。答案为 23。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "custom-operation",
      "partitions-and-compositions",
      "parity",
      "casework"
    ],
    "answer": "44",
    "version": {
      "ko": {
        "prompt": "정수 x 와 양의 정수 a 에 대하여 연산 x ⊙ a 를 x 가 짝수이면 x + a, x 가 홀수이면 x − a 로 정의한다. 합이 9 인 양의 정수들의 순서 있는 나열(합성) (a₁, a₂, …, a_k) (k 는 1 이상의 임의의 값)에 대하여 v₀ = 0, vᵢ = vᵢ₋₁ ⊙ aᵢ (i = 1, …, k) 로 값을 정한다. 최종값 v_k = 3 이 되는 나열은 모두 몇 개인가?",
        "hint": "지금까지 더한 부분합 s 와 현재 값 v 의 쌍 (s, v) 를 상태로 삼아라. s = 0, 1, …, 9 순으로 각 상태에 이르는 나열의 수를 한 줄씩 채워 가며, 마지막 줄에서 v = 3 인 칸을 읽는다.",
        "working": "1단계: F(s, v) 를 \"부분합이 s 이고 현재 값이 v 가 되도록 앞부분의 항들을 고르는 방법의 수\"라 하자. 아직 아무것도 더하지 않았으므로 F(0, 0) = 1 이고 나머지는 0 이다. 합이 9 인 나열은 항을 하나씩 붙여 가는 경로와 일대일 대응하므로, 최종값이 v 인 나열의 수는 F(9, v) 이다.\n2단계: 점화식. 상태 (s, v) 에서 다음 항 a 를 1 ≤ a ≤ 9 − s 중에서 고르면 부분합은 s + a 가 되고, v 가 짝수이면 새 값은 v + a, v 가 홀수이면 v − a 이다. 따라서 각 상태 (s, v) 와 각 a 에 대해 F(s, v) 를 F(s + a, v + a) (v 짝수) 또는 F(s + a, v − a) (v 홀수) 에 더해 준다.\n3단계: s 가 작은 것부터 표를 채운다 (v : 개수). s=0: {0:1}. s=1: {1:1}. s=2: {0:1, 2:1}. s=3: {−1:1, 1:1, 3:2}. s=4: {−2:2, 0:1, 2:3, 4:2}. s=5: {−3:2, −1:3, 1:3, 3:4, 5:4}. s=6: {−4:4, −2:4, 0:7, 2:5, 4:8, 6:4}. s=7: {−5:4, −3:8, −1:9, 1:13, 3:10, 5:12, 7:8}. s=8: {−6:8, −4:12, −2:18, 0:21, 2:23, 4:18, 6:20, 8:8}. 각 줄의 합은 1, 1, 2, 4, 8, 16, 32, 64, 128 로 모든 합성의 수와 일치한다.\n4단계: 마지막 항 a 를 기준으로 v = 3 에 이르는 경우를 모은다. a=1 은 s=8 에서 짝수 값 2 에서 오므로 F(8, 2) = 23. a=2 는 s=7 에서 홀수 값 5 에서 오므로 F(7, 5) = 12. a=3 은 s=6 에서 짝수 값 0 에서 오므로 F(6, 0) = 7. a=5 는 s=4 에서 짝수 값 −2 에서 오므로 F(4, −2) = 2. a=4, 6, 7, 8, 9 는 각각 F(5, 7), F(3, 9), F(2, −4), F(1, 11), F(0, −6) 이 모두 0 이라 기여가 없다. 따라서 F(9, 3) = 23 + 12 + 7 + 2 = 44.\n5단계: 같은 방법으로 전체 최종값의 분포를 구하면 v : 개수가 −7:8, −5:20, −3:26, −1:39, 1:39, 3:44, 5:32, 7:32, 9:16 이고, 합은 256 = 2⁸ 으로 9 의 합성의 총수와 같다. 답은 44."
      },
      "en": {
        "prompt": "For integers x and positive integers a, define x ⊙ a = x + a if x is even and x ⊙ a = x − a if x is odd. For an ordered list (composition) (a₁, a₂, …, a_k) of positive integers with sum 9 (k can be any positive integer), set v₀ = 0 and vᵢ = vᵢ₋₁ ⊙ aᵢ for i = 1, …, k. How many compositions have final value v_k = 3?",
        "hint": "Use the pair (s, v) as the state, where s is the sum of the parts used so far and v is the current value. Fill in the counts row by row for s = 0, 1, …, 9, and read off the entry v = 3 in the last row.",
        "working": "Step 1: Let F(s, v) be the number of ways to choose the first parts so that their sum is s and the current value is v. Before any part is chosen, F(0, 0) = 1 and every other entry is 0. A composition of 9 corresponds one-to-one to a path built by adding parts one at a time, so the number of compositions with final value v is F(9, v).\nStep 2: Recurrence. From a state (s, v), choose the next part a with 1 ≤ a ≤ 9 − s. The sum becomes s + a, and the new value is v + a if v is even, or v − a if v is odd. So for every state (s, v) and every such a, add F(s, v) to F(s + a, v + a) (v even) or to F(s + a, v − a) (v odd).\nStep 3: Fill the table in order of s (value : count). s=0: {0:1}. s=1: {1:1}. s=2: {0:1, 2:1}. s=3: {−1:1, 1:1, 3:2}. s=4: {−2:2, 0:1, 2:3, 4:2}. s=5: {−3:2, −1:3, 1:3, 3:4, 5:4}. s=6: {−4:4, −2:4, 0:7, 2:5, 4:8, 6:4}. s=7: {−5:4, −3:8, −1:9, 1:13, 3:10, 5:12, 7:8}. s=8: {−6:8, −4:12, −2:18, 0:21, 2:23, 4:18, 6:20, 8:8}. The row totals are 1, 1, 2, 4, 8, 16, 32, 64, 128, matching the number of compositions of each s.\nStep 4: Collect the ways to reach v = 3 by the last part a. a=1 comes from the even value 2 at s=8: F(8, 2) = 23. a=2 comes from the odd value 5 at s=7: F(7, 5) = 12. a=3 comes from the even value 0 at s=6: F(6, 0) = 7. a=5 comes from the even value −2 at s=4: F(4, −2) = 2. For a=4, 6, 7, 8, 9 the required entries F(5, 7), F(3, 9), F(2, −4), F(1, 11), F(0, −6) are all 0. Hence F(9, 3) = 23 + 12 + 7 + 2 = 44.\nStep 5: The same computation gives the full distribution of final values (value : count): −7:8, −5:20, −3:26, −1:39, 1:39, 3:44, 5:32, 7:32, 9:16. These add up to 256 = 2⁸, the total number of compositions of 9. The answer is 44."
      },
      "zh-Hans": {
        "prompt": "对整数 x 和正整数 a，定义 x ⊙ a：当 x 为偶数时，x ⊙ a = x + a；当 x 为奇数时，x ⊙ a = x − a。对和为 9 的正整数有序数组（合成）(a₁, a₂, …, a_k)（k 为任意正整数），令 v₀ = 0，vᵢ = vᵢ₋₁ ⊙ aᵢ（i = 1, …, k）。最终值 v_k = 3 的合成共有多少个？",
        "hint": "以 (s, v) 为状态，其中 s 是已用各项之和，v 是当前值。按 s = 0, 1, …, 9 的顺序逐行填写各状态的方法数，最后在最后一行读出 v = 3 的那一格。",
        "working": "第1步：设 F(s, v) 为“已选各项之和为 s 且当前值为 v 的方法数”。尚未选任何项时 F(0, 0) = 1，其余均为 0。和为 9 的合成与逐项添加所得的路径一一对应，所以最终值为 v 的合成个数就是 F(9, v)。\n第2步：递推。在状态 (s, v) 下选下一项 a（1 ≤ a ≤ 9 − s），和变为 s + a；若 v 为偶数，新值为 v + a，若 v 为奇数，新值为 v − a。因此对每个状态 (s, v) 和每个这样的 a，把 F(s, v) 加到 F(s + a, v + a)（v 为偶数）或 F(s + a, v − a)（v 为奇数）上。\n第3步：按 s 从小到大填表（值：个数）。s=0：{0:1}。s=1：{1:1}。s=2：{0:1, 2:1}。s=3：{−1:1, 1:1, 3:2}。s=4：{−2:2, 0:1, 2:3, 4:2}。s=5：{−3:2, −1:3, 1:3, 3:4, 5:4}。s=6：{−4:4, −2:4, 0:7, 2:5, 4:8, 6:4}。s=7：{−5:4, −3:8, −1:9, 1:13, 3:10, 5:12, 7:8}。s=8：{−6:8, −4:12, −2:18, 0:21, 2:23, 4:18, 6:20, 8:8}。各行之和依次为 1, 1, 2, 4, 8, 16, 32, 64, 128，与相应和的合成总数一致。\n第4步：按最后一项 a 汇总到达 v = 3 的方法。a=1：来自 s=8 的偶数值 2，F(8, 2) = 23。a=2：来自 s=7 的奇数值 5，F(7, 5) = 12。a=3：来自 s=6 的偶数值 0，F(6, 0) = 7。a=5：来自 s=4 的偶数值 −2，F(4, −2) = 2。a=4, 6, 7, 8, 9 所需的 F(5, 7)、F(3, 9)、F(2, −4)、F(1, 11)、F(0, −6) 均为 0。所以 F(9, 3) = 23 + 12 + 7 + 2 = 44。\n第5步：同样的计算给出全部最终值的分布（值：个数）：−7:8，−5:20，−3:26，−1:39，1:39，3:44，5:32，7:32，9:16，总和为 256 = 2⁸，恰为 9 的合成总数。答案为 44。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "modular-arithmetic",
      "graph-theory",
      "casework"
    ],
    "answer": "424",
    "version": {
      "ko": {
        "prompt": "정점 집합이 13으로 나눈 나머지 0, 1, …, 12 인 그래프 G에서 두 정점 x, y는 x − y를 13으로 나눈 나머지가 1, 12, 5, 8 중 하나일 때에만 인접한다. G에서 길이 6인 걷기(walk)란 이웃한 두 정점이 인접한 정점열 v₀, v₁, …, v₆ 이다. v₀ = 0 이고 v₆ = 0 인 길이 6인 걷기는 모두 몇 개인가?",
        "hint": "한 걸음은 +1, −1, +5, −5 중 하나를 더하는 것이다. 5² = 25 ≡ −1 (mod 13) 이라는 점을 이용해 이 걸음들을 격자 위의 동·서·북·남 이동으로 바꿔 보라.",
        "working": "1단계: 걷기는 걸음 d₁,…,d₆ ∈ {1, −1, 5, −5} (mod 13) 의 열과 일대일 대응하고(네 값이 13으로 나눈 나머지가 모두 다르므로), v₆=0 이 되는 것은 d₁+…+d₆ ≡ 0 (mod 13) 일 때이다.\n2단계: 걸음 +1, −1, +5, −5 를 격자 위의 동(+1,0), 서(−1,0), 북(0,+1), 남(0,−1) 이동에 대응시키면 도착점 (a,b)에 대해 합은 a+5b 이다. 따라서 a+5b ≡ 0 (mod 13), |a|+|b| ≤ 6, a+b 짝수(걸음 수 6과 홀짝이 같음)인 도착점을 찾는다.\n3단계: b=0 이면 a=0. b=1 이면 a ≡ −5 이므로 a=−5. b=2 이면 a ≡ 3 이지만 a+b가 홀수. b=3 이면 a ≡ −2 이지만 a+b가 홀수. b=4 이면 a ≡ 6 이지만 |a|+|b|=10>6. b=5 이면 a ≡ 1 이므로 a=1. b=6 이면 a ≡ −30 ≡ 9 (mod 13) 이므로 |a|의 최소값은 4 이고, |a|+|b| ≥ 10 > 6 이라 불가능하다. b가 음수인 경우는 부호가 반대로 대칭이다. 따라서 도착점은 (0,0), (−5,1), (5,−1), (1,5), (−1,−5) 뿐이다.\n4단계: 길이 n=6, 도착점 (0,0) 인 격자 걷기의 수를 센다. u=a+b, v=a−b 로 바꾸면 네 방향이 (u,v) 의 변화 (±1,±1) 네 가지에 일대일 대응하므로 u, v가 서로 독립인 ±1 걷기가 된다. 따라서 (0,0) 으로 가는 경우는 C(6,3)²=400 이다.\n5단계: 나머지 네 점은 |a|+|b|=6 이어서 낭비되는 걸음이 없다. 예를 들어 (−5,1) 은 서 5번, 북 1번의 순열이므로 6!/(5!·1!)=6 이고, 다른 세 점도 각각 6이다. 합은 400+4·6=424 이다.\n6단계: 검산. (1,5) 는 북 5번, 동 1번이고 1+5·5=26 ≡ 0 (mod 13) 이다. (u,v) 방식으로 (−5,1) 의 경우 C(6,1)·C(6,0)=6 으로 일치한다. 답은 424."
      },
      "en": {
        "prompt": "Let G be the graph whose vertices are the residues 0, 1, …, 12 modulo 13, where two vertices x and y are adjacent exactly when x − y leaves remainder 1, 12, 5, or 8 on division by 13. A walk of length 6 in G is a sequence of vertices v₀, v₁, …, v₆ with consecutive vertices adjacent. How many walks of length 6 have v₀ = 0 and v₆ = 0?",
        "hint": "Each step adds +1, −1, +5, or −5. Use 5² = 25 ≡ −1 (mod 13) to turn these steps into east, west, north and south moves on a square grid.",
        "working": "Step 1: Walks correspond one-to-one to step sequences d₁,…,d₆ ∈ {1, −1, 5, −5} modulo 13 (the four values are distinct mod 13), and v₆=0 exactly when d₁+…+d₆ ≡ 0 (mod 13).\nStep 2: Match +1, −1, +5, −5 with grid moves east (+1,0), west (−1,0), north (0,+1), south (0,−1). If the endpoint is (a,b), the sum is a+5b. So we need a+5b ≡ 0 (mod 13), |a|+|b| ≤ 6, and a+b even (same parity as the 6 steps).\nStep 3: b=0 forces a=0. For b=1, a ≡ −5, so a=−5. For b=2, a ≡ 3 but a+b is odd. For b=3, a ≡ −2 but a+b is odd. For b=4, a ≡ 6 but |a|+|b|=10>6. For b=5, a ≡ 1, so a=1. For b=6, a ≡ −30 ≡ 9 (mod 13), so the smallest possible |a| is 4; then |a|+|b| ≥ 10 > 6, impossible. Negative b is symmetric with signs reversed. The endpoints are exactly (0,0), (−5,1), (5,−1), (1,5), (−1,−5).\nStep 4: Count 6-step grid walks to (0,0). With u=a+b and v=a−b the four directions correspond one-to-one to the changes (±1,±1) of (u,v), so u and v are independent ±1 walks. Hence the number to (0,0) is C(6,3)²=400.\nStep 5: The other four endpoints have |a|+|b|=6, so no step is wasted. For example (−5,1) needs five west steps and one north step, giving 6!/(5!·1!)=6 orderings; each of the other three also gives 6. The total is 400+4·6=424.\nStep 6: Check. (1,5) means five north steps and one east step, and 1+5·5=26 ≡ 0 (mod 13). The (u,v) method gives C(6,1)·C(6,0)=6 for (−5,1), matching. The answer is 424."
      },
      "zh-Hans": {
        "prompt": "设 G 是一个图，其顶点为模 13 的剩余类 0, 1, …, 12，两个顶点 x、y 相邻当且仅当 x − y 除以 13 的余数为 1、12、5 或 8。G 中长度为 6 的游走是指顶点序列 v₀, v₁, …, v₆，其中相邻两个顶点相邻。满足 v₀ = 0 且 v₆ = 0 的长度为 6 的游走共有多少条？",
        "hint": "每一步是加上 +1、−1、+5 或 −5。利用 5² = 25 ≡ −1 (mod 13)，把这些步变成方格网上的东、西、北、南移动。",
        "working": "第1步：游走与步序列 d₁,…,d₆ ∈ {1, −1, 5, −5}（模13）一一对应（这四个值模13互不相同），并且 v₆=0 当且仅当 d₁+…+d₆ ≡ 0 (mod 13)。\n第2步：把 +1、−1、+5、−5 分别对应方格网上的东 (+1,0)、西 (−1,0)、北 (0,+1)、南 (0,−1)。若终点为 (a,b)，则步和为 a+5b。于是需要 a+5b ≡ 0 (mod 13)，|a|+|b| ≤ 6，且 a+b 为偶数（与步数 6 同奇偶）。\n第3步：b=0 时 a=0。b=1 时 a ≡ −5，故 a=−5。b=2 时 a ≡ 3，但 a+b 为奇数。b=3 时 a ≡ −2，但 a+b 为奇数。b=4 时 a ≡ 6，但 |a|+|b|=10>6。b=5 时 a ≡ 1，故 a=1。b=6 时，a ≡ −30 ≡ 9 (mod 13)，所以 |a| 的最小值为 4；此时 |a|+|b| ≥ 10 > 6，不可能。b 为负时对称，符号相反。因此终点恰为 (0,0)、(−5,1)、(5,−1)、(1,5)、(−1,−5)。\n第4步：先数走 6 步回到 (0,0) 的方格网路径。令 u=a+b，v=a−b，则四个方向恰好对应 (u,v) 的变化 (±1,±1) 四种，所以 u、v 是相互独立的 ±1 游走。故到 (0,0) 的路径数为 C(6,3)²=400。\n第5步：其余四个终点满足 |a|+|b|=6，不能浪费任何一步。例如 (−5,1) 需要西 5 步、北 1 步，排列数为 6!/(5!·1!)=6，另外三个终点也各为 6。总数为 400+4·6=424。\n第6步：检验。(1,5) 对应北 5 步、东 1 步，且 1+5·5=26 ≡ 0 (mod 13)。用 (u,v) 方法，(−5,1) 的路径数为 C(6,1)·C(6,0)=6，与直接计数一致。答案为 424。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2026 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
