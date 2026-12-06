// GFIELD-authored item-specific practice linked to 2024 AIME I questions.
// Three locale versions preserve the official solution method unless a better rigorous route is justified.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "distance-rate-and-time",
      "quadratic"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제: 자전거 배송원이 두 차례의 주행 시험에서 각각 12 km를 이동했다. 각 시험에는 길에서 멈춰 있는 휴식 시간이 한 번 포함되었으며, 두 시험의 휴식 시간은 같았다. 첫 시험에서는 일정한 속력으로 달려 총 200분이 걸렸다. 둘째 시험에서는 달리는 속력을 첫 시험보다 시속 2 km 높였더니 총 140분이 걸렸다. 셋째 시험에서는 첫 시험보다 시속 1 km 빠르게 달리고, 앞의 시험들과 같은 시간만큼 한 번 쉰다. 셋째 시험의 전체 시간이 140분이라면 이동한 거리는 몇 km인가?",
        "hint": "첫 시험의 속력을 s km/h, 공통 휴식 시간을 r시간으로 놓으세요. 두 시험의 시간 식을 빼면 휴식 시간이 사라집니다.",
        "working": "1. 첫 시험의 속력을 s km/h, 공통 휴식 시간을 r시간이라 하자. s>0이고, 주어진 시간으로부터 12/s+r=10/3, 12/(s+2)+r=7/3이다.\n2. 두 식을 빼면 12/s−12/(s+2)=1이다. 따라서 24/[s(s+2)]=1이고, s²+2s−24=(s−4)(s+6)=0이다. 속력은 양수이므로 s=4이다.\n3. 첫 식에 대입하면 r=10/3−12/4=1/3시간이다. 즉, 공통 휴식 시간은 20분이다.\n4. 셋째 시험의 달리는 속력은 5 km/h이다. 전체 140분 중 휴식 20분을 제외한 주행 시간은 120분, 즉 2시간이므로 이동 거리는 5×2=10 km이다. 따라서 정답은 10이다."
      },
      "en": {
        "prompt": "A GFIELD original problem: A bicycle courier completes two riding trials, each covering 12 km. Each trial includes one rest stop, and the rest stops have the same duration. In the first trial, the courier rides at a constant speed and takes 200 minutes in total. In the second trial, the riding speed is 2 km/h faster, and the total time is 140 minutes. In a third trial, the courier rides 1 km/h faster than in the first trial and takes one rest stop of the same duration as before. If the third trial lasts 140 minutes in total, how many kilometres does the courier travel?",
        "hint": "Let s km/h be the first riding speed and r hours the common rest time. Subtract the two time equations to eliminate r.",
        "working": "1. Let the first riding speed be s km/h and the common rest time be r hours, with s>0. The first two trials give 12/s+r=10/3 and 12/(s+2)+r=7/3.\n2. Subtracting gives 12/s−12/(s+2)=1. Hence 24/[s(s+2)]=1, so s²+2s−24=(s−4)(s+6)=0. Since the speed is positive, s=4.\n3. Substituting into the first equation gives r=10/3−12/4=1/3 hour. Thus each rest stop lasts 20 minutes.\n4. The third riding speed is 5 km/h. Of the 140-minute total, 120 minutes, or 2 hours, are spent riding. The distance is therefore 5×2=10 km, so the answer is 10."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题：一名自行车送货员进行了两次骑行测试，每次行驶12公里。每次测试都包括一次停车休息，两次休息的时长相同。第一次以恒定速度骑行，全程共用200分钟。第二次的骑行速度比第一次快2公里/小时，全程共用140分钟。第三次的骑行速度比第一次快1公里/小时，并同样停车休息一次，休息时长与之前相同。如果第三次全程共用140分钟，送货员行驶了多少公里？",
        "hint": "设第一次的骑行速度为s公里/小时，每次休息r小时。将两次测试的时间方程相减，消去r。",
        "working": "1. 设第一次的骑行速度为s公里/小时，每次休息r小时，其中s>0。根据前两次测试，12/s+r=10/3，12/(s+2)+r=7/3。\n2. 两式相减，得12/s−12/(s+2)=1。因此24/[s(s+2)]=1，即s²+2s−24=(s−4)(s+6)=0。由于速度为正，s=4。\n3. 代入第一个方程，得r=10/3−12/4=1/3小时，即每次休息20分钟。\n4. 第三次的骑行速度为5公里/小时。总时间140分钟扣除休息20分钟，实际骑行120分钟，即2小时。因此行驶距离为5×2=10公里，答案是10。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "logarithm",
      "algebraic-manipulation"
    ],
    "answer": "36",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제: 실수 x,y>1이 다음 두 식을 만족한다.\nx·log_x(y²)+3y·log_y(x)=30,\nx·log_x(y²)−3y·log_y(x)=6.\nxy의 값을 구하여라.",
        "hint": "두 로그 항을 각각 하나의 미지수로 보고 먼저 연립방정식을 푸세요. 그다음 log_x(y)·log_y(x)=1을 이용하세요.",
        "working": "1. U=x·log_x(y²), V=3y·log_y(x)로 놓으면 U+V=30, U−V=6이다. 두 식을 더하고 빼면 U=18, V=12이다.\n2. 로그의 지수 법칙으로 U=2x·log_x(y)이므로 x·log_x(y)=9이다. 또한 V=12에서 y·log_y(x)=4이다.\n3. 이 두 등식을 곱하면 xy·log_x(y)·log_y(x)=36이다. 밑변환 공식에 의해 두 로그의 곱은 (ln y/ln x)(ln x/ln y)=1이다. 따라서 xy=36이다.\n4. 조건을 만족하는 실수가 실제로 존재하는지도 확인하자. [1,6]에서 연속인 함수 F(t)=t ln(36/t)−9 ln t를 생각하면 F(1)=ln 36>0이고 F(6)=−3 ln 6<0이다. 중간값 정리에 의해 F(x)=0인 x가 (1,6)에 존재한다.\n5. 이 x에 대해 y=36/x로 놓으면 y>6이므로 x,y>1이다. F(x)=0에서 x·log_x(y)=9이고, 로그의 역수 관계로 y·log_y(x)=xy/9=4이다. 따라서 원래 두 식도 만족한다. 요구한 값은 36이다."
      },
      "en": {
        "prompt": "A GFIELD original problem: Real numbers x,y>1 satisfy\nx·log_x(y²)+3y·log_y(x)=30,\nx·log_x(y²)−3y·log_y(x)=6.\nFind xy.",
        "hint": "First treat the two logarithmic terms as separate unknowns and solve the resulting linear system. Then use log_x(y)·log_y(x)=1.",
        "working": "1. Set U=x·log_x(y²) and V=3y·log_y(x). Then U+V=30 and U−V=6, so adding and subtracting gives U=18 and V=12.\n2. By the power rule for logarithms, U=2x·log_x(y), so x·log_x(y)=9. Similarly, V=12 gives y·log_y(x)=4.\n3. Multiplying these equations gives xy·log_x(y)·log_y(x)=36. The change-of-base formula gives log_x(y)·log_y(x)=(ln y/ln x)(ln x/ln y)=1. Thus xy=36.\n4. To verify that the conditions are attainable, consider F(t)=t ln(36/t)−9 ln t, which is continuous on [1,6]. We have F(1)=ln 36>0 and F(6)=−3 ln 6<0. The intermediate value theorem therefore gives a root x in (1,6).\n5. Set y=36/x, so y>6 and both variables exceed 1. The equation F(x)=0 gives x·log_x(y)=9. By reciprocal logarithms, y·log_y(x)=xy/9=4. These values satisfy both original equations, confirming that the required value is 36."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题：实数x,y>1满足\nx·log_x(y²)+3y·log_y(x)=30，\nx·log_x(y²)−3y·log_y(x)=6。\n求xy的值。",
        "hint": "先把两个含对数的项分别看成未知数，解出它们的值，再利用log_x(y)·log_y(x)=1。",
        "working": "1. 设U=x·log_x(y²)，V=3y·log_y(x)。于是U+V=30，U−V=6。两式相加、相减，得U=18，V=12。\n2. 根据对数的幂法则，U=2x·log_x(y)，所以x·log_x(y)=9。同样，由V=12可得y·log_y(x)=4。\n3. 将这两个等式相乘，得xy·log_x(y)·log_y(x)=36。根据换底公式，log_x(y)·log_y(x)=(ln y/ln x)(ln x/ln y)=1。因此xy=36。\n4. 还需确认满足条件的实数确实存在。考虑在[1,6]上连续的函数F(t)=t ln(36/t)−9 ln t。由于F(1)=ln 36>0，而F(6)=−3 ln 6<0，根据介值定理，存在x∈(1,6)，使F(x)=0。\n5. 令y=36/x，则y>6，所以x,y都大于1。由F(x)=0得x·log_x(y)=9；利用对数的倒数关系，得y·log_y(x)=xy/9=4。因此原来的两个方程均成立，所求答案为36。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "combinatorial-game",
      "modular-arithmetic",
      "small-cases"
    ],
    "answer": "481",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제: 두 학생이 돌무더기를 두고 번갈아 게임을 한다. 한 차례에는 돌을 정확히 1개, 4개 또는 6개 가져가야 하며, 남은 돌보다 많이 가져갈 수는 없다. 자기 차례에 가능한 수가 없는 학생이 진다. 두 학생 모두 최선의 전략을 사용한다. 처음 돌의 개수 N이 150 이상 1350 이하인 정수일 때, 두 번째로 하는 학생이 반드시 이기는 N은 몇 개인가?",
        "hint": "돌이 0개인 상태를 패배 상태로 두고 작은 경우를 조사하세요. 5로 나눈 나머지가 0 또는 2인 상태에서 가능한 이동을 확인해 보세요.",
        "working": "1. 현재 차례인 학생이 최선으로 해도 지는 상태를 패배 상태라 하자. 돌이 0개이면 패배, 1개이면 승리, 2개이면 패배, 3개와 4개이면 승리이다. 따라서 처음 다섯 상태의 패배 나머지는 0과 2이다.\n2. 모든 음이 아닌 정수 n에 대해, n이 패배 상태일 필요충분조건이 n≡0 또는 2 (mod 5)임을 강한 귀납법으로 증명하자. 제거 가능한 수 1,4,6은 5로 나누면 각각 1,4,1이다. n≡0이면 이동 후 나머지는 4 또는 1이고, n≡2이면 1 또는 3이다. 따라서 귀납가정에 의해 이러한 상태에서 가능한 모든 이동은 승리 상태로 간다.\n3. 나머지가 1인 양의 상태에서는 1개를 가져가 나머지 0으로, 나머지가 3인 상태에서는 1개를 가져가 나머지 2로 갈 수 있다. 나머지가 4인 상태에서는 4개를 가져가 나머지 0으로 갈 수 있다. 이 이동들은 모두 합법적이고 더 작은 패배 상태로 가므로, 이 세 나머지의 상태는 승리 상태이다. 이로써 귀납 증명이 완성된다.\n4. 두 번째 학생이 반드시 이기는 것은 첫 상태가 패배 상태일 때이다. 구간 [150,1350]에서 5의 배수는 150,155,…,1350으로, (1350−150)/5+1=241개이다.\n5. 같은 구간에서 5로 나눈 나머지가 2인 수는 152,157,…,1347로, (1347−152)/5+1=240개이다. 따라서 정답은 241+240=481이다."
      },
      "en": {
        "prompt": "A GFIELD original problem: Two students take turns removing stones from a pile. On each turn, a student must remove exactly 1, 4, or 6 stones and may not remove more stones than remain. A student who has no legal move loses. Both students play optimally. For how many integers N from 150 to 1350 inclusive does the second player have a guaranteed win when the pile initially contains N stones?",
        "hint": "Declare the position with 0 stones losing and examine small cases. Investigate positions whose remainders upon division by 5 are 0 or 2.",
        "working": "1. Call a position losing if the player whose turn it is must lose against optimal play. The positions with 0,1,2,3,4 stones are respectively losing, winning, losing, winning, winning. This suggests losing remainders 0 and 2 modulo 5.\n2. We prove by strong induction that a nonnegative position n is losing exactly when n≡0 or 2 (mod 5). The allowed removals 1,4,6 have remainders 1,4,1. From remainder 0, every legal move reaches remainder 4 or 1; from remainder 2, every legal move reaches remainder 1 or 3. By the induction hypothesis, all such smaller positions are winning.\n3. From a positive position of remainder 1, removing 1 reaches remainder 0. From remainder 3, removing 1 reaches remainder 2. From remainder 4, removing 4 reaches remainder 0. These moves are legal and reach smaller losing positions, so all three remainders are winning. Together with the initial cases, this completes the induction.\n4. The second player has a guaranteed win precisely when the initial position is losing. In [150,1350], the multiples of 5 are 150,155,…,1350, giving (1350−150)/5+1=241 numbers.\n5. The numbers in the interval with remainder 2 are 152,157,…,1347, giving (1347−152)/5+1=240 numbers. The required total is 241+240=481."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题：两名学生轮流从一堆石子中取石子。每回合必须恰好取走1颗、4颗或6颗，且不能超过剩余的石子数。轮到某人时，如果没有合法的取法，该学生就输。两人都采用最佳策略。当初始石子数N为150至1350之间的整数（包括两端）时，有多少个N能使后手必胜？",
        "hint": "把剩下0颗石子的状态定为必败态，先检查石子数较小的几种情况。尝试研究除以5余0或余2的状态。",
        "working": "1. 如果轮到行动的学生在对手采用最佳策略时必输，就称该状态为必败态。石子数为0、1、2、3、4时，状态依次为必败、必胜、必败、必胜、必胜。这提示必败态可能对应模5余0或余2。\n2. 用强归纳法证明：对每个非负整数n，n为必败态当且仅当n≡0或2 (mod 5)。允许取走的1、4、6模5分别为1、4、1。从余0的状态出发，任何合法操作后都余4或余1；从余2的状态出发，操作后都余1或余3。根据归纳假设，这些较小的状态都是必胜态。\n3. 从余1的正整数状态可取走1颗，到达余0的状态；从余3的状态可取走1颗，到达余2的状态；从余4的状态可取走4颗，到达余0的状态。这些操作都合法，并到达较小的必败态，所以这三类状态都是必胜态。结合初始情况，归纳证明完成。\n4. 后手必胜恰好对应初始状态为必败态。在[150,1350]内，5的倍数为150、155、……、1350，共有(1350−150)/5+1=241个。\n5. 同一区间内，除以5余2的数为152、157、……、1347，共有(1347−152)/5+1=240个。因此答案为241+240=481。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "conditional-probability",
      "combinations"
    ],
    "answer": "156",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제: 한 추첨 행사에서 1부터 12까지의 번호 중 서로 다른 5개를 뽑으며, 가능한 모든 5개 번호의 집합은 같은 확률로 나온다. 참가자는 미리 서로 다른 번호 5개를 선택하고, 그중 하나를 ‘대표 번호’로 지정한다. 선택한 번호 중 3개 이상이 추첨 번호와 일치하면 상품을 받고, 5개가 모두 일치하면 대상을 받는다. 어떤 참가자가 상품을 받았고 그 참가자의 대표 번호도 추첨되었다는 사실이 알려졌다. 이 조건에서 그 참가자가 대상을 받았을 확률을 기약분수 m/n으로 나타낼 때, m+n을 구하여라.",
        "hint": "대표 번호는 이미 추첨되었다고 고정하세요. 나머지 네 자리에서 참가자의 다른 선택 번호가 정확히 2개, 3개 또는 4개 나오는 경우를 세면 됩니다.",
        "working": "1. 참가자가 선택한 번호 집합과 대표 번호를 고정하자. 대표 번호를 제외하면 참가자가 선택한 번호는 4개이고, 선택하지 않은 번호는 7개이다.\n2. 대표 번호가 추첨되었다는 조건 아래, 나머지 네 번호는 11개 중 네 개를 고르는 모든 집합에 대해 균등하다. 여기에 상품을 받았다는 조건을 더하면, 참가자의 나머지 선택 번호 4개 중 적어도 2개가 포함되어야 한다.\n3. 그 4개 중 정확히 2개, 3개, 4개가 포함되는 경우의 수는 각각 C(4,2)C(7,2)=126, C(4,3)C(7,1)=28, C(4,4)C(7,0)=1이다. 따라서 주어진 두 조건을 만족하는 추첨 집합은 총 155개이다.\n4. 이 155개 집합은 모두 원래 같은 확률을 가졌으므로, 조건을 부여한 뒤에도 서로 같은 확률이다. 대상을 받는 집합은 참가자가 선택한 다섯 번호가 모두 나오는 단 하나뿐이다. 따라서 조건부확률은 1/155이다.\n5. 1/155는 기약분수이므로 m+n=1+155=156이다."
      },
      "en": {
        "prompt": "A GFIELD original problem: A draw selects five distinct numbers from 1 through 12, with every five-number set equally likely. Before the draw, a participant selects five distinct numbers and designates one of them as a captain number. Matching at least three selected numbers earns a prize; matching all five earns the grand prize. It is known that a particular participant earned a prize and that the participant’s captain number was drawn. Given this information, the probability that the participant earned the grand prize is m/n in lowest terms. Find m+n.",
        "hint": "Fix the captain number as already drawn. Among the remaining four drawn numbers, count cases containing exactly 2, 3, or 4 of the participant’s other selected numbers.",
        "working": "1. Fix the participant’s selected set and captain number. Apart from the captain number, there are 4 selected numbers and 7 unselected numbers.\n2. Conditional on the captain number being drawn, the remaining four numbers are uniformly chosen from all four-element subsets of the other 11 numbers. For the participant also to earn a prize, at least 2 of those four numbers must come from the other 4 selected numbers.\n3. The counts for exactly 2, 3, and 4 additional matches are respectively C(4,2)C(7,2)=126, C(4,3)C(7,1)=28, and C(4,4)C(7,0)=1. Thus 155 drawn sets satisfy both pieces of information.\n4. These 155 sets were equally likely originally, so they remain equally likely under the conditioning. Exactly one is the participant’s complete selected set and therefore earns the grand prize. The conditional probability is 1/155.\n5. This fraction is already in lowest terms, so m+n=1+155=156."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题：一项抽奖活动从1至12中抽出5个不同的号码，每个五号码组合出现的可能性相同。参加者预先选择5个不同的号码，并指定其中一个为“主号码”。所选号码中至少有3个被抽中即可获奖，5个全部被抽中则获得头奖。现已知某位参加者获奖，而且他的主号码也被抽中。在此条件下，他获得头奖的概率写成最简分数m/n。求m+n。",
        "hint": "先固定主号码已经被抽中，再计算其余四个抽出号码中，恰好包含参加者另外4个所选号码中的2个、3个或4个的情况。",
        "working": "1. 固定参加者选择的号码及其主号码。除主号码外，还有4个所选号码，以及7个未选号码。\n2. 在主号码已被抽中的条件下，其余四个号码等可能地取自剩下11个号码的所有四元素子集。要同时满足获奖条件，这四个号码中至少有2个必须来自其余4个所选号码。\n3. 额外匹配数恰好为2、3、4时，组合数分别为C(4,2)C(7,2)=126、C(4,3)C(7,1)=28、C(4,4)C(7,0)=1。因此，同时满足已知条件的抽出组合共有155个。\n4. 这155个组合原本等可能，在给定条件下仍然等可能。其中只有一个组合恰好等于参加者选择的全部五个号码，因此获得头奖的条件概率为1/155。\n5. 该分数已是最简分数，所以m+n=1+155=156。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "coordinate-geometry",
      "circle",
      "perpendicular-bisector"
    ],
    "answer": "864",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제: 좌표평면에서 네 점 A=(0,0), B=(0,18), P=(t,30), Q=(t+54,30)이 하나의 원 위에 있다. 여기서 t>0이다. 꼭짓점을 A, B, P, Q 순서로 연결한 사각형의 넓이를 구하여라.",
        "hint": "원의 중심은 현 AB와 PQ의 수직이등분선 위에 있습니다. 중심에서 A와 P까지의 거리가 같다는 식으로 t를 구한 뒤, 대각선 AP로 넓이를 나누세요.",
        "working": "1단계: 원의 중심을 O라 하자. 수직인 현 AB의 중점은 (0,9)이므로 수직이등분선은 y=9이다. 수평인 현 PQ의 중점은 (t+27,30)이므로 수직이등분선은 x=t+27이다. 따라서 O=(t+27,9)이다.\n2단계: A와 P는 같은 원 위에 있으므로 OA²=OP²이다. 따라서 (t+27)²+9²=27²+21²=1170이고, (t+27)²=1089이다. t>0이므로 t+27=33, 따라서 t=6이다.\n3단계: 대각선 AP는 사각형을 두 삼각형으로 나눈다. 삼각형 ABP의 넓이는 (18×6)/2=54이고, 삼각형 APQ의 넓이는 (54×30)/2=810이다. 따라서 사각형의 넓이는 54+810=864이다."
      },
      "en": {
        "prompt": "A GFIELD original problem: In the coordinate plane, four points A=(0,0), B=(0,18), P=(t,30), and Q=(t+54,30) lie on one circle, where t>0. Find the area of the quadrilateral whose vertices, in order, are A, B, P, Q.",
        "hint": "The centre lies on the perpendicular bisectors of chords AB and PQ. Equate its squared distances to A and P, then split the area along AP.",
        "working": "Step 1: Let O be the centre. The perpendicular bisector of AB is y=9. The perpendicular bisector of horizontal chord PQ, whose midpoint is (t+27,30), is x=t+27. Thus O=(t+27,9).\nStep 2: Since A and P lie on the same circle, OA²=OP². Hence (t+27)²+9²=27²+21²=1170, so (t+27)²=1089. Since t>0, t+27=33 and t=6.\nStep 3: Diagonal AP splits the quadrilateral into two triangles. Their areas are (18×6)/2=54 and (54×30)/2=810. The quadrilateral area is 54+810=864."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题：在直角坐标平面上，四点A=(0,0)、B=(0,18)、P=(t,30)、Q=(t+54,30)共圆，其中t>0。求按A、B、P、Q顺序连接所得四边形的面积。",
        "hint": "圆心位于弦AB和PQ的垂直平分线上。利用圆心到A和P的距离相等求t，再沿AP分割面积。",
        "working": "第1步：设圆心为O。弦AB的垂直平分线为y=9。水平弦PQ的中点为(t+27,30)，其垂直平分线为x=t+27，所以O=(t+27,9)。\n第2步：A、P在同一圆上，因此OA²=OP²。于是(t+27)²+9²=27²+21²=1170，故(t+27)²=1089。因t>0，t+27=33，所以t=6。\n第3步：对角线AP把四边形分成两个三角形，面积分别为(18×6)/2=54和(54×30)/2=810。因此四边形面积为54+810=864。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "lattice-paths",
      "partitions-and-compositions"
    ],
    "answer": "96",
    "version": {
      "ko": {
        "prompt": "GFIELD의 격자형 전시관에서 안내 로봇이 (0,0)에서 (7,5)까지 이동한다. 한 번 움직일 때마다 오른쪽 또는 위쪽으로 정확히 1칸 이동한다. 연속한 두 이동의 방향이 달라질 때를 방향 전환 1회로 센다. 정확히 4번 방향을 전환하는 이동 경로는 모두 몇 개인가?",
        "hint": "같은 방향으로 이어지는 이동들을 하나의 구간으로 묶어 보자. 방향 전환이 4번이면 길이가 양수인 구간은 몇 개인가? 첫 이동의 방향에 따라 나누어 세어라.",
        "working": "1. 같은 방향으로 이어지는 이동을 최대한 묶으면, 방향 전환이 정확히 4번인 경로는 길이가 양수인 직선 구간 5개로 유일하게 나뉜다.\n2. 오른쪽으로 출발하면 구간의 방향은 오른쪽–위쪽–오른쪽–위쪽–오른쪽이다. 오른쪽 구간 3개의 길이의 합은 7이고, 위쪽 구간 2개의 길이의 합은 5이다.\n3. 양의 정수 k개의 합이 n이 되도록 순서 있게 나누는 방법은 C(n−1,k−1)개이다. 따라서 오른쪽으로 출발하는 경로는 C(6,2)C(4,1)=15×4=60개이다.\n4. 위쪽으로 출발하면 위쪽 구간 3개의 길이의 합이 5이고, 오른쪽 구간 2개의 길이의 합이 7이다. 따라서 경로는 C(4,2)C(6,1)=6×6=36개이다.\n5. 두 경우는 겹치지 않으며 모든 가능한 경로를 포함한다. 각 길이 배정은 경로 하나를 정확히 결정하므로, 정답은 60+36=96이다."
      },
      "en": {
        "prompt": "In a GFIELD exhibition laid out on a square grid, a guide robot travels from (0,0) to (7,5). Each move is exactly one unit to the right or one unit upwards. A turn occurs whenever two consecutive moves have different directions. How many routes contain exactly four turns?",
        "hint": "Group consecutive moves in the same direction into runs. How many positive-length runs correspond to four turns? Count separately according to the first direction.",
        "working": "1. Group each route into maximal runs of moves in the same direction. Exactly four turns means exactly five positive-length runs, and this decomposition is unique.\n2. If the robot starts rightwards, the run directions are R,U,R,U,R. The three rightward lengths sum to 7, while the two upward lengths sum to 5.\n3. The number of ordered compositions of n into k positive integers is C(n−1,k−1). Thus, there are C(6,2)C(4,1)=15×4=60 routes starting rightwards.\n4. If the robot starts upwards, its three upward lengths sum to 5 and its two rightward lengths sum to 7. This gives C(4,2)C(6,1)=6×6=36 routes.\n5. These two cases are disjoint and exhaustive. Every length assignment determines exactly one route, so the answer is 60+36=96."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的方格展厅中，导览机器人从(0,0)走到(7,5)。每一步只能向右或向上移动1个单位。如果相邻两步的方向不同，就算转向一次。恰好转向4次的路线共有多少条？",
        "hint": "将连续同方向的步子合并成一段。转向4次对应多少个长度为正的路段？按第一步的方向分类计数。",
        "working": "1. 将每条路线分成若干个最长的同方向路段。恰好转向4次，就恰好有5个长度为正的路段，而且这种分段方式是唯一的。\n2. 若第一步向右，路段方向依次为右、上、右、上、右。3个向右路段的长度之和为7，2个向上路段的长度之和为5。\n3. 将正整数n有序分拆成k个正整数的方法数为C(n−1,k−1)。因此，先向右走的路线有C(6,2)C(4,1)=15×4=60条。\n4. 若第一步向上，3个向上路段的长度之和为5，2个向右路段的长度之和为7。因此有C(4,2)C(6,1)=6×6=36条路线。\n5. 两类情况互不重叠，并且涵盖所有路线。每一种长度分配恰好确定一条路线，所以答案为60+36=96。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "complex-number",
      "trigonometric-identity",
      "optimization"
    ],
    "answer": "80",
    "version": {
      "ko": {
        "prompt": "GFIELD의 복소수 신호 모형에서 |z|=3인 복소수 z에 대해 실수 출력 F(z)=Re((7+12i)z+(9+12i)/z)를 정의한다. 여기서 i²=−1이고 Re는 실수부를 뜻한다. 가능한 출력의 최댓값과 최솟값의 차를 구하여라.",
        "hint": "z=3(cosθ+i sinθ)로 놓고 1/z도 나타내어라. 출력을 a cosθ+b sinθ 꼴로 정리한 뒤, 양 끝값이 실제로 가능한지 확인하라.",
        "working": "1. |z|=3이므로 z=3(cosθ+i sinθ)로 나타낼 수 있다. 따라서 1/z=(cosθ−i sinθ)/3이다.\n2. 첫 항의 실수부는 Re((7+12i)z)=21cosθ−36sinθ이다. 둘째 항의 실수부는 Re((9+12i)/z)=3cosθ+4sinθ이다.\n3. 두 식을 더하면 F(z)=24cosθ−32sinθ=40((3/5)cosθ−(4/5)sinθ)이다.\n4. 코시–슈바르츠 부등식에 의해 |(3/5)cosθ−(4/5)sinθ|≤√((3/5)²+(4/5)²)√(cos²θ+sin²θ)=1이다. 따라서 −40≤F(z)≤40이다.\n5. (cosθ,sinθ)=(3/5,−4/5)일 때 F(z)=40이고, 그 반대인 (−3/5,4/5)일 때 F(z)=−40이다. 두 쌍 모두 단위원 위에 있으므로 실제로 가능하다. 따라서 구하는 차는 40−(−40)=80이다."
      },
      "en": {
        "prompt": "In a GFIELD complex-number signal model, define the real output F(z)=Re((7+12i)z+(9+12i)/z) for complex numbers z satisfying |z|=3. Here i²=−1 and Re denotes the real part. Find the difference between the greatest and least possible outputs.",
        "hint": "Write z=3(cosθ+i sinθ), and express 1/z in the same way. Reduce the output to a cosθ+b sinθ, then check that both extreme values are attainable.",
        "working": "1. Since |z|=3, write z=3(cosθ+i sinθ). Its reciprocal is 1/z=(cosθ−i sinθ)/3.\n2. The real part of the first term is Re((7+12i)z)=21cosθ−36sinθ. The real part of the second is Re((9+12i)/z)=3cosθ+4sinθ.\n3. Adding gives F(z)=24cosθ−32sinθ=40((3/5)cosθ−(4/5)sinθ).\n4. By the Cauchy–Schwarz inequality, |(3/5)cosθ−(4/5)sinθ|≤√((3/5)²+(4/5)²)√(cos²θ+sin²θ)=1. Hence −40≤F(z)≤40.\n5. Taking (cosθ,sinθ)=(3/5,−4/5) gives F(z)=40, while taking (−3/5,4/5) gives F(z)=−40. Both pairs lie on the unit circle, so both bounds are attained. The required difference is 40−(−40)=80."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的复数信号模型中，对于满足|z|=3的复数z，定义实数输出F(z)=Re((7+12i)z+(9+12i)/z)。其中i²=−1，Re表示实部。求输出的最大值与最小值之差。",
        "hint": "设z=3(cosθ+i sinθ)，并写出1/z。将输出化为a cosθ+b sinθ，再验证两个极值都能取到。",
        "working": "1. 由于|z|=3，可设z=3(cosθ+i sinθ)，因此1/z=(cosθ−i sinθ)/3。\n2. 第一项的实部为Re((7+12i)z)=21cosθ−36sinθ，第二项的实部为Re((9+12i)/z)=3cosθ+4sinθ。\n3. 相加得F(z)=24cosθ−32sinθ=40((3/5)cosθ−(4/5)sinθ)。\n4. 由柯西–施瓦茨不等式，|(3/5)cosθ−(4/5)sinθ|≤√((3/5)²+(4/5)²)√(cos²θ+sin²θ)=1。因此−40≤F(z)≤40。\n5. 当(cosθ,sinθ)=(3/5,−4/5)时，F(z)=40；当(cosθ,sinθ)=(−3/5,4/5)时，F(z)=−40。这两组数都在单位圆上，所以两个界都能取到。所求的差为40−(−40)=80。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "tangent-circles",
      "incircle-incenter-and-inradius",
      "trigonometry"
    ],
    "answer": "32",
    "version": {
      "ko": {
        "prompt": "GFIELD가 설계한 삼각형 ABC 모양의 정원에 원형 화단을 한 줄로 배치한다. 한 배치에서는 반지름이 5인 원 4개를, 다른 배치에서는 반지름이 2인 원 19개를 사용한다. 각 배치는 별도로 이루어진다. 두 배치 모두 모든 원이 삼각형 내부에서 BC에 접하고, 중심은 B에서 C를 향하는 순서로 놓이며, 이웃한 원끼리 외접한다. 첫 원은 AB에도 접하고 마지막 원은 AC에도 접한다. 삼각형의 넓이를 S, 둘레를 P라 할 때 S/P=m/n이다. m,n이 서로소인 양의 정수일 때 m+n을 구하여라.",
        "hint": "반지름이 ρ인 원이 각 B의 두 변에 접하면, B에서 BC 위 접점까지의 거리는 ρcot(B/2)이다. 두 배치로 BC의 길이를 각각 나타낸 뒤, 내접원의 반지름과 S/P를 연결하라.",
        "working": "1. k=cot(B/2)+cot(C/2)로 놓자. 반지름이 ρ인 첫 원의 중심은 각 B의 이등분선 위에 있다. 중심에서 BC에 내린 수선으로 생기는 직각삼각형에서 B부터 접점까지의 거리는 ρcot(B/2)이다. 마지막 원에 대해서도 같은 방법으로 ρcot(C/2)를 얻는다.\n2. 모든 원의 중심은 BC와 평행한 한 직선 위에 있다. 이웃한 두 원은 반지름이 같고 외접하므로 중심 사이의 거리는 2ρ이다. 따라서 원이 N개인 배치에서 BC=ρ[k+2(N−1)]이다.\n3. 두 배치가 같은 삼각형에 들어가므로 5(k+6)=2(k+36)이다. 정리하면 5k+30=2k+72이므로 k=14이다.\n4. 따라서 BC=5(14+6)=100이다. 내접원의 반지름을 r이라 하면, 내접원은 AB와 AC에도 접하므로 BC 위의 두 접선 길이를 더하여 BC=r cot(B/2)+r cot(C/2)=rk를 얻는다. 따라서 r=100/14=50/7이다.\n5. 내심과 세 꼭짓점을 연결하면 높이가 모두 r인 삼각형 3개로 나뉜다. 따라서 S=rP/2이고 S/P=r/2=25/7이다. 25와 7은 서로소이므로 m+n=25+7=32이다."
      },
      "en": {
        "prompt": "A GFIELD garden has the shape of triangle ABC. Two alternative layouts place a row of circular flower beds inside it. One layout uses four circles of radius 5, and the other uses nineteen circles of radius 2; the layouts are installed separately. In each layout, every circle is tangent to BC from inside the triangle, the centres occur in order from B towards C, and consecutive circles are externally tangent. The first circle is also tangent to AB, and the last is also tangent to AC. Let S be the triangle's area and P its perimeter. If S/P=m/n for relatively prime positive integers m and n, find m+n.",
        "hint": "For a circle of radius ρ tangent to the two sides of angle B, the distance from B to its point of tangency on BC is ρcot(B/2). Express BC using each layout, then relate the inradius to S/P.",
        "working": "1. Set k=cot(B/2)+cot(C/2). The first circle's centre lies on the bisector of angle B. Dropping a perpendicular from this centre to BC gives a right triangle, so the distance from B to the tangency point is ρcot(B/2). The corresponding distance at C is ρcot(C/2).\n2. All centres lie on a line parallel to BC. Consecutive equal circles are externally tangent, so their centres are 2ρ apart. Thus, for a row of N circles, BC=ρ[k+2(N−1)].\n3. The two layouts use the same triangle, so 5(k+6)=2(k+36). Hence 5k+30=2k+72, giving k=14.\n4. It follows that BC=5(14+6)=100. If the inradius is r, the incircle is tangent to both AB and AC, so its two tangent lengths along BC give BC=r cot(B/2)+r cot(C/2)=rk. Therefore r=100/14=50/7.\n5. Joining the incentre to the three vertices divides the triangle into three triangles, each with height r. Consequently S=rP/2, and S/P=r/2=25/7. Since 25 and 7 are relatively prime, m+n=25+7=32."
      },
      "zh-Hans": {
        "prompt": "GFIELD设计了一个三角形ABC形状的花园，并提出两种圆形花坛布局。第一种用4个半径为5的圆，第二种用19个半径为2的圆，两种布局分别安装。每种布局中的圆都位于三角形内并与BC相切，圆心按从B到C的方向依次排列，相邻两圆外切。第一个圆还与AB相切，最后一个圆还与AC相切。设三角形的面积为S，周长为P，且S/P=m/n，其中m、n是互质的正整数。求m+n。",
        "hint": "半径为ρ的圆若与角B的两边相切，则B到BC上切点的距离为ρcot(B/2)。利用两种布局分别表示BC，再把内切圆半径与S/P联系起来。",
        "working": "1. 设k=cot(B/2)+cot(C/2)。第一个圆的圆心位于角B的角平分线上。从圆心向BC作垂线，利用所得直角三角形可知，B到切点的距离为ρcot(B/2)。同理，C端对应的距离为ρcot(C/2)。\n2. 所有圆心位于一条与BC平行的直线上。相邻等圆外切，所以圆心距为2ρ。因此，若一行有N个圆，就有BC=ρ[k+2(N−1)]。\n3. 两种布局对应同一个三角形，所以5(k+6)=2(k+36)。整理得5k+30=2k+72，因此k=14。\n4. 于是BC=5(14+6)=100。设内切圆半径为r。由于内切圆也与AB、AC相切，BC上的两段切线长之和给出BC=r cot(B/2)+r cot(C/2)=rk。因此r=100/14=50/7。\n5. 将内心与三个顶点连接，三角形便分成三个高均为r的小三角形。因此S=rP/2，从而S/P=r/2=25/7。25与7互质，所以m+n=25+7=32。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "hyperbola",
      "rhombus",
      "optimization"
    ],
    "answer": "72",
    "version": {
      "ko": {
        "prompt": "GFIELD의 좌표기하 탐구에서 네 꼭짓점 A,B,C,D가 모두 쌍곡선 x²/12−y²/36=1 위에 있는 비퇴화 마름모 ABCD를 생각한다. 두 대각선은 원점에서 만난다. 짧은 대각선의 길이의 제곱을 d²이라 하며, 두 대각선의 길이가 같으면 어느 것을 사용해도 된다. 가능한 모든 마름모에 대해 d²>K가 성립하는 가장 큰 실수 K를 구하여라.",
        "hint": "한 대각선의 직선을 y=mx로 놓고 t=m²를 사용하라. 수직인 다른 대각선도 쌍곡선과 만나야 한다는 조건을 먼저 구하고, 짧은 쪽을 선택하면 t의 범위를 더 좁힐 수 있는지 살펴보라.",
        "working": "1. 마름모의 대각선은 서로 수직으로 이등분한다. 쌍곡선은 y축과 만나지 않으므로 대각선이 수직선일 수 없고, 그러면 다른 대각선도 수평선일 수 없다. 한 대각선의 직선을 y=mx, t=m²>0이라 놓자. 쌍곡선 식에 대입하면 x²=36/(3−t)이므로 t<3이다.\n2. 원점이 대각선의 중점이므로 그 대각선의 길이의 제곱은 D(t)=4(x²+y²)=144(1+t)/(3−t)이다. 수직인 다른 대각선의 기울기는 −1/m이므로, 그 직선도 쌍곡선과 만나려면 1/t<3이어야 한다. 따라서 1/3<t<3이다.\n3. 이 구간에서 D′(t)=576/(3−t)²>0이므로 D는 엄격히 증가한다. 두 대각선의 매개변수는 t와 1/t이다. 짧은 대각선을 나타내도록 t를 선택하면 t≤1이며, 따라서 1/3<t≤1이다.\n4. 그러므로 d²=D(t)>D(1/3)=144(4/3)/(8/3)=72이다. 경계 t=1/3에서는 다른 대각선의 직선이 쌍곡선과 만나지 않으므로 등호는 성립하지 않는다.\n5. 이 경계에 실제 마름모로 임의로 가까이 갈 수 있는지도 확인하자. 임의의 t∈(1/3,1]에 대해 기울기가 √t와 −1/√t인 두 직선은 각각 쌍곡선과 두 점에서 만난다. 그 점들을 ±u, ±v라 하면 u와 v는 수직이다. A=v, B=u, C=−v, D=−u로 놓으면 모든 변의 길이의 제곱이 |u|²+|v|²이므로 비퇴화 마름모가 된다.\n6. 이 마름모들에서 t가 1/3보다 큰 쪽에서 1/3으로 가까워지면 짧은 대각선의 길이의 제곱 D(t)는 72로 가까워진다. 따라서 72보다 큰 어떤 수도 모든 d²의 하한일 수 없다. 구하는 가장 큰 K는 72이다."
      },
      "en": {
        "prompt": "In a GFIELD coordinate-geometry investigation, a non-degenerate rhombus ABCD has all four vertices on the hyperbola x²/12−y²/36=1, and its diagonals meet at the origin. Let d² be the square of the shorter diagonal's length; if the diagonals are equal, either may be used. Find the greatest real number K such that d²>K for every such rhombus.",
        "hint": "Write one diagonal's line as y=mx and set t=m². First require its perpendicular diagonal to intersect the hyperbola as well. Then determine how choosing the shorter diagonal restricts t.",
        "working": "1. A rhombus has perpendicular diagonals that bisect each other. The hyperbola does not meet the y-axis, so neither diagonal can be vertical, and consequently neither can be horizontal. Write one diagonal's line as y=mx, with t=m²>0. Substitution gives x²=36/(3−t), requiring t<3.\n2. Since the origin is the midpoint, this diagonal's squared length is D(t)=4(x²+y²)=144(1+t)/(3−t). The perpendicular diagonal has slope −1/m. For its line to meet the hyperbola, we also require 1/t<3. Thus 1/3<t<3.\n3. On this interval, D′(t)=576/(3−t)²>0, so D is strictly increasing. The two diagonals have parameters t and 1/t. Choosing t to represent the shorter diagonal therefore gives t≤1, hence 1/3<t≤1.\n4. Consequently d²=D(t)>D(1/3)=144(4/3)/(8/3)=72. Equality is impossible because at t=1/3 the perpendicular line does not intersect the hyperbola.\n5. We must also show that actual rhombi approach this bound. For any t∈(1/3,1], the perpendicular lines with slopes √t and −1/√t each meet the hyperbola twice. Write their intersection points as ±u and ±v, where u and v are perpendicular vectors. Set A=v, B=u, C=−v and D=−u. All four side lengths have square |u|²+|v|², so these points form a non-degenerate rhombus.\n6. As t approaches 1/3 from above in this family, its shorter diagonal's squared length D(t) approaches 72. Thus no number greater than 72 is a lower bound for all possible values of d². The greatest required K is 72."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的坐标几何探究中，非退化菱形ABCD的四个顶点都位于双曲线x²/12−y²/36=1上，两条对角线交于原点。设较短对角线长度的平方为d²；若两条对角线等长，任选一条即可。求最大的实数K，使所有这样的菱形都满足d²>K。",
        "hint": "设一条对角线所在直线为y=mx，并令t=m²。先利用另一条对角线与它垂直且也必须与双曲线相交，求出t的范围，再考虑“较短对角线”的限制。",
        "working": "1. 菱形的两条对角线互相垂直平分。双曲线不与y轴相交，所以对角线不能竖直，因而另一条对角线也不能水平。设一条对角线所在直线为y=mx，其中t=m²>0。代入双曲线方程得x²=36/(3−t)，所以t<3。\n2. 原点是对角线的中点，因此这条对角线长度的平方为D(t)=4(x²+y²)=144(1+t)/(3−t)。另一条对角线的斜率为−1/m，它也要与双曲线相交，所以1/t<3。因此1/3<t<3。\n3. 在此区间内，D′(t)=576/(3−t)²>0，因此D严格递增。两条对角线对应的参数为t和1/t。若选择t来表示较短对角线，就有t≤1，因此1/3<t≤1。\n4. 所以d²=D(t)>D(1/3)=144(4/3)/(8/3)=72。不能取等号，因为t=1/3时，另一条垂直直线不与双曲线相交。\n5. 还须证明真实的菱形能任意接近此界。对任意t∈(1/3,1]，斜率为√t和−1/√t的两条垂直直线都分别与双曲线交于两点。将交点写成±u和±v，其中向量u与v垂直。取A=v、B=u、C=−v、D=−u，则四条边长度的平方均为|u|²+|v|²，因此构成非退化菱形。\n6. 在这组菱形中，当t从大于1/3的一侧趋近1/3时，较短对角线长度的平方D(t)趋近72。因此任何大于72的数都不可能是所有d²的下界。所求最大的K为72。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "power-of-a-point",
      "tangent-line",
      "law-of-cosines"
    ],
    "answer": "65",
    "version": {
      "ko": {
        "prompt": "GFIELD의 기하 작도에서 삼각형 ABC는 AB=4, AC=7, BC=7을 만족한다. 외접원을 ω라 하고, B와 C에서 ω에 그은 두 접선의 교점을 X라 하자. 직선 AX가 ω와 다시 만나는 점을 P라 한다. AP=m/n을 서로소인 양의 정수 m,n으로 나타낼 때 m+n을 구하여라.",
        "hint": "X에서 그은 접선의 길이는 같다. 접선과 현이 이루는 각을 이용한 닮음으로 BP:CP를 구하여라. 그다음 삼각형 BPC에 코사인 법칙을, 원에 내접한 사각형에 프톨레마이오스 정리를 적용하라.",
        "working": "1. α=∠BAC라 하자. 코사인 법칙으로 cosα=(4²+7²−7²)/(2·4·7)=2/7이므로 α는 예각이다. 따라서 A는 BC의 큰 호 위에 있다. B,C에서의 접선 교점 X는 BC를 기준으로 A의 반대쪽에 있으므로, 선분 AX는 작은 호 BC에서 원을 먼저 만난다. 이 점이 P이며 점의 순서는 X,P,A이다. 따라서 A,B,P,C는 이 순서로 원 위에 놓이고 ∠BPC=180°−α이다.\n2. 접선의 길이를 T=XB=XC라 하자. 접선–현의 각 정리와 X,P,A의 일직선 관계에 의해 삼각형 XBP와 XAB가 닮고, 삼각형 XCP와 XAC도 닮는다. 따라서 BP/AB=XP/XB, CP/AC=XP/XC이다. 공통값을 t=XP/T>0이라 놓으면 BP=4t, CP=7t이다. 또한 이 닮음은 XP·XA=T²이라는 점의 멱 관계도 준다.\n3. ∠BPC=180°−α이므로 cos∠BPC=−2/7이다. 삼각형 BPC에 코사인 법칙을 적용하면 7²=(4t)²+(7t)²−2(4t)(7t)(−2/7)=81t²이다.\n4. t>0이므로 t=7/9이다. 따라서 BP=28/9이고 CP=49/9이다.\n5. 원에 내접한 사각형 ABPC에 프톨레마이오스 정리를 적용하면 AP·BC=AB·PC+AC·BP이다. 따라서 7AP=4(49/9)+7(28/9)=392/9이므로 AP=56/9이다.\n6. 56과 9는 서로소이므로 m+n=56+9=65이다."
      },
      "en": {
        "prompt": "In a GFIELD geometry construction, triangle ABC satisfies AB=4, AC=7 and BC=7. Let ω be its circumcircle, and let the tangents to ω at B and C meet at X. The line AX meets ω again at P. Write AP=m/n for relatively prime positive integers m and n. Find m+n.",
        "hint": "The tangent lengths from X are equal. Use tangent–chord angles and similar triangles to find BP:CP. Then apply the cosine rule in triangle BPC and Ptolemy's theorem to the cyclic quadrilateral.",
        "working": "1. Let α=∠BAC. The cosine rule gives cosα=(4²+7²−7²)/(2·4·7)=2/7, so α is acute. Thus A lies on the major arc BC. The tangents at B and C meet at X on the opposite side of BC from A, so segment AX first enters the circle on the minor arc BC. This intersection is P, with order X,P,A. Hence A,B,P,C occur in that cyclic order and ∠BPC=180°−α.\n2. Set T=XB=XC, using equal tangents from X. The tangent–chord theorem and the collinearity of X,P,A give triangle XBP similar to triangle XAB, and triangle XCP similar to triangle XAC. Therefore BP/AB=XP/XB and CP/AC=XP/XC. Writing their common value as t=XP/T>0 gives BP=4t and CP=7t. The same similarity also yields the power-of-a-point identity XP·XA=T².\n3. Since ∠BPC=180°−α, we have cos∠BPC=−2/7. Applying the cosine rule in triangle BPC gives 7²=(4t)²+(7t)²−2(4t)(7t)(−2/7)=81t².\n4. Since t>0, it follows that t=7/9. Thus BP=28/9 and CP=49/9.\n5. Apply Ptolemy's theorem to the cyclic quadrilateral ABPC: AP·BC=AB·PC+AC·BP. Therefore 7AP=4(49/9)+7(28/9)=392/9, giving AP=56/9.\n6. Since 56 and 9 are relatively prime, m+n=56+9=65."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的几何作图中，三角形ABC满足AB=4、AC=7、BC=7。设其外接圆为ω，圆ω在B、C两点处的切线交于X。直线AX与ω的另一个交点为P。将AP写成m/n，其中m、n是互质的正整数。求m+n。",
        "hint": "从X引出的两条切线等长。利用弦切角定理和相似三角形求BP:CP，再对三角形BPC使用余弦定理，并对圆内接四边形使用托勒密定理。",
        "working": "1. 设α=∠BAC。由余弦定理，cosα=(4²+7²−7²)/(2·4·7)=2/7，所以α为锐角。因此A位于优弧BC上，而B、C处的切线交点X与A位于直线BC的两侧。线段AX先在劣弧BC上进入圆，该交点就是P，且三点顺序为X、P、A。因此A、B、P、C依次位于圆上，∠BPC=180°−α。\n2. 由同一点引出的两条切线等长，设T=XB=XC。利用弦切角定理及X、P、A共线，可得三角形XBP与XAB相似，三角形XCP与XAC也相似。因此BP/AB=XP/XB，CP/AC=XP/XC。设共同的比值为t=XP/T>0，则BP=4t、CP=7t。同一相似关系也给出点的幂关系XP·XA=T²。\n3. 由于∠BPC=180°−α，所以cos∠BPC=−2/7。在三角形BPC中使用余弦定理，得7²=(4t)²+(7t)²−2(4t)(7t)(−2/7)=81t²。\n4. 因为t>0，所以t=7/9。因此BP=28/9，CP=49/9。\n5. 对圆内接四边形ABPC使用托勒密定理，得AP·BC=AB·PC+AC·BP。因此7AP=4(49/9)+7(28/9)=392/9，从而AP=56/9。\n6. 56与9互质，所以m+n=56+9=65。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "basic-probability",
      "double-counting",
      "casework"
    ],
    "answer": "21",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제. 정육각형의 꼭짓점에 여섯 신호등이 하나씩 있다. 꼭짓점에는 시계 방향으로 0부터 5까지 번호가 붙어 있다. 0번 신호등은 항상 켜져 있고, 나머지 다섯 신호등은 서로 독립적으로 확률 1/2로 켜진다. 처음 켜진 꼭짓점들의 집합을 B라 하자. 어떤 k∈{1,2,3,4,5}에 대하여, B의 모든 번호에 k를 더하고 6으로 나눈 나머지를 취해 얻은 집합이 B와 겹치지 않으면 이 배치를 ‘안전 배치’라고 한다. 안전 배치일 확률을 기약분수 m/n으로 나타낼 때 m+n을 구하여라.",
        "hint": "켜진 신호등 수를 b라 하자. 각 이동량 k에 대한 겹침 수를 모두 더하면 b(b−1)이 된다. b=3일 때에는 이동된 집합이 원래 집합의 여집합이어야 한다.",
        "working": "1. 가능한 배치는 2⁵=32개이며 모두 같은 확률을 갖는다. 안전 배치에서는 서로 겹치지 않는 두 집합 B와 B+k가 모두 원소 b개를 가지므로 2b≤6이다. 따라서 b≤3인 경우만 살펴보면 된다.\n2. k=1,…,5에 대해 c_k=|B∩(B+k)|라 하자. B의 서로 다른 두 원소로 이루어진 순서쌍마다 정확히 하나의 0이 아닌 차이가 있으므로 Σc_k=b(b−1)이다. b≤2이면 이 합이 2 이하이므로 다섯 c_k 중 적어도 하나는 0이다. 따라서 b=1,2인 배치는 모두 안전하며, 0번이 켜져 있어야 하므로 각각 1개, 5개이다.\n3. b=3이면 B와 B+k가 겹치지 않는 조건은 B+k=B의 여집합이라는 조건과 같다. 이런 이동을 반복할 때 각 순환에서 켜짐과 꺼짐이 번갈아 나타나야 하므로 순환의 길이는 짝수여야 한다. k=2,4는 길이 3인 순환을 만들므로 불가능하다.\n4. k=1,5에서는 여섯 꼭짓점 전체가 하나의 순환을 이루므로 가능한 것은 번갈아 켜진 두 배치뿐이다. 이 두 배치는 모두 k=3에서도 안전하다. k=3에서는 마주 보는 세 꼭짓점 쌍에서 정확히 하나씩 켜져 있어야 하며, 이것으로 충분하다. 따라서 b=3의 모든 안전 배치는 이 조건으로 정확히 분류된다.\n5. 0번이 켜져 있으므로 마주 보는 3번은 꺼져야 한다. 나머지 두 마주 보는 쌍에서는 각각 어느 쪽을 켤지 선택할 수 있으므로 2²=4개이다. 안전 배치는 총 1+5+4=10개이고, 확률은 10/32=5/16이다. 따라서 m+n=5+16=21이다."
      },
      "en": {
        "prompt": "An original GFIELD problem. Six signal lamps occupy the vertices of a regular hexagon, labelled 0 through 5 clockwise. Lamp 0 is always on. Each of the other five lamps is independently on with probability 1/2. Let B be the set of labels of the lamps that are initially on. Call a configuration safe if, for some k∈{1,2,3,4,5}, adding k modulo 6 to every member of B produces a set disjoint from B. If the probability of a safe configuration is m/n in lowest terms, find m+n.",
        "hint": "If b lamps are on, the overlap counts for the five nonzero shifts sum to b(b−1). When b=3, a successful shift must send the on-set to its complement.",
        "working": "1. The 2⁵=32 configurations are equally likely. In a safe configuration, B and B+k are disjoint sets of size b, so 2b≤6. Thus only b≤3 can succeed.\n2. For k=1,…,5, put c_k=|B∩(B+k)|. Every ordered pair of distinct elements of B contributes to exactly one nonzero difference, so Σc_k=b(b−1). If b≤2, this sum is at most 2, and hence at least one of the five overlap counts is zero. All configurations with b=1 or b=2 are therefore safe. Since lamp 0 must be on, there are respectively 1 and 5 such configurations.\n3. If b=3, disjointness is equivalent to B+k being the complement of B. Along every cycle of the shift, on and off must alternate, so every cycle must have even length. Shifts k=2 and k=4 have cycles of length 3 and are impossible.\n4. Shifts k=1 and k=5 each form one six-vertex cycle and allow only the two alternating configurations. Both also work for k=3. For k=3, safety is equivalent to choosing exactly one on-lamp from each of the three opposite pairs. Consequently, this opposite-pair condition describes all safe configurations with b=3.\n5. Since lamp 0 is on, lamp 3 must be off. Each of the other two opposite pairs offers two choices, giving 2²=4 configurations. The total number of safe configurations is 1+5+4=10. The probability is 10/32=5/16, so m+n=21."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题。正六边形的六个顶点各装有一盏信号灯，按顺时针方向编号为0至5。0号灯始终亮着，其余五盏灯各自独立地以1/2的概率亮起。设最初亮灯的编号集合为B。若存在k∈{1,2,3,4,5}，使B中所有编号加上k后对6取余所得的集合与B没有交集，就称这个配置为“安全配置”。若安全配置的概率写成最简分数m/n，求m+n。",
        "hint": "设共有b盏灯亮着。五个非零移位的重叠数之和为b(b−1)。当b=3时，成功的移位必须把亮灯集合变成它的补集。",
        "working": "1. 共有2⁵=32种等可能的配置。安全配置中的B和B+k互不相交，且各有b个元素，所以2b≤6。因此只需考虑b≤3。\n2. 对k=1,…,5，令c_k=|B∩(B+k)|。B中每一对不同元素组成的有序数对，恰好对应一个非零差值，所以Σc_k=b(b−1)。当b≤2时，此和不超过2，因此五个重叠数中至少一个为0。故b=1或2的配置全部安全。由于0号灯必须亮着，这两类分别有1种和5种。\n3. 当b=3时，互不相交等价于B+k为B的补集。沿着移位所形成的每一个循环，亮灯与灭灯必须交替出现，因此循环长度必须是偶数。k=2和k=4形成长度为3的循环，所以不可能成功。\n4. k=1和k=5各形成一个长度为6的循环，只允许两种交替亮灯配置；这两种配置也都符合k=3。对于k=3，安全的充要条件是每一对相对顶点恰有一盏灯亮着。因此，b=3的所有安全配置都可用这个条件完整描述。\n5. 0号灯亮着，所以3号灯必须灭着。其余两对相对顶点各有两种选择，共2²=4种。因此安全配置共有1+5+4=10种，概率为10/32=5/16，故m+n=21。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "function",
      "absolute-value",
      "counting-intersections"
    ],
    "answer": "64",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제. 함수 F:[0,1]→[0,1]을 F(t)=4||t−1/2|−1/4|로 정의한다. 두 조절기의 출력 x,y는 다음 조건을 동시에 만족해야 한다: y=F(x), x=F(F(y)). 0≤x≤1, 0≤y≤1인 서로 다른 순서쌍 (x,y)는 모두 몇 개인가?",
        "hint": "F는 네 개, F∘F는 열여섯 개의 일차함수 구간을 갖는다. 두 구간의 조합마다 교점이 정확히 하나임을 보인 다음, 구간 경계에서 같은 교점이 중복 집계되는지 확인하라.",
        "working": "1. F의 x좌표가 0,1/4,1/2,3/4,1인 점에서 함수값은 차례로 1,0,1,0,1이다. 따라서 F는 길이가 1/4인 네 구간에서 일차함수이고, 각 구간에서 [0,1] 전체를 한 번씩 지나며 기울기는 ±4이다.\n2. G=F∘F라 하자. F의 각 일차함수 구간을 다시 네 부분으로 나누면 G는 총 열여섯 구간 J_j=[j/16,(j+1)/16], j=0,…,15에서 일차함수가 된다. 각 구간에서 G는 [0,1] 전체를 지나며 기울기는 ±16이다. 또한 G(0)=G(1)=1이다.\n3. F의 구간 I와 G의 구간 J=[u,v]를 하나씩 고른다. F는 I에서 일대일이고 [0,1] 전체를 지나므로, F(x)∈J인 x들의 집합 K는 닫힌 구간이다. K의 두 끝점에서 F(x)는 각각 u,v이고, 따라서 G(F(x))의 값은 0과 1을 한 번씩 갖는다. H(x)=G(F(x))−x는 그 두 끝점 중 한 곳에서 0 이하, 다른 곳에서 0 이상이다. 연속성에 의해 K 안에 H(x)=0인 점이 존재한다.\n4. K에서 H는 일차함수이며 기울기는 (±16)(±4)−1, 즉 63 또는 −65이다. 기울기가 0이 아니므로 영점은 정확히 하나이다. 따라서 네 F구간과 열여섯 G구간의 각 조합에서 해가 정확히 하나씩 나온다.\n5. 중복 가능성을 확인한다. 해의 x가 F구간의 경계이면 y=F(x)는 0 또는 1이다. 그러면 x=G(y)=1이고 y=F(1)=1이므로 해는 (1,1)뿐이다. 해의 y가 G구간의 경계이면 x=G(y)는 0 또는 1이다. x=0이면 y=F(0)=1인데 G(1)=1이어서 모순이고, x=1이면 역시 (1,1)이다. (1,1)은 각 함수의 마지막 구간에만 속하므로 중복 집계되지 않는다.\n6. 따라서 서로 다른 해의 개수는 4×16=64이다."
      },
      "en": {
        "prompt": "An original GFIELD problem. Define F:[0,1]→[0,1] by F(t)=4||t−1/2|−1/4|. Two controllers have outputs x and y satisfying both y=F(x) and x=F(F(y)). How many distinct ordered pairs (x,y) satisfy these equations with 0≤x≤1 and 0≤y≤1?",
        "hint": "F has four linear branches, while F∘F has sixteen. Prove that each branch pair produces exactly one intersection, then check carefully for duplicate counting at branch boundaries.",
        "working": "1. At inputs 0,1/4,1/2,3/4,1, the values of F are respectively 1,0,1,0,1. Thus F has four linear branches, each on an interval of length 1/4, each covering all of [0,1], with slope ±4.\n2. Put G=F∘F. Subdividing each branch of F into four parts gives sixteen linear branches J_j=[j/16,(j+1)/16], j=0,…,15, for G. Each covers all of [0,1] and has slope ±16. Also G(0)=G(1)=1.\n3. Choose one branch interval I of F and one branch interval J=[u,v] of G. Since F maps I bijectively onto [0,1], the set K of x∈I for which F(x)∈J is a closed interval. At its endpoints, F(x) takes the values u and v, so G(F(x)) takes the values 0 and 1 in some order. Therefore H(x)=G(F(x))−x is nonpositive at one endpoint and nonnegative at the other. By continuity, H has a zero in K.\n4. On K, H is linear with slope (±16)(±4)−1, which is either 63 or −65. Its slope is nonzero, so this zero is unique. Hence every pair consisting of one F-branch and one G-branch produces exactly one solution.\n5. Check boundary duplication. If a solution has x at an F-branch boundary, then y=F(x) is 0 or 1. Consequently x=G(y)=1 and y=F(1)=1, giving only (1,1). If y is at a G-branch boundary, then x=G(y) is 0 or 1. The case x=0 forces y=F(0)=1 but then G(y)=1, a contradiction. The case x=1 again gives (1,1). This corner belongs only to the final branch of each function, so no solution is counted twice.\n6. The number of distinct solutions is therefore 4×16=64."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题。定义函数F:[0,1]→[0,1]，其中F(t)=4||t−1/2|−1/4|。两个控制器的输出x和y须同时满足y=F(x)及x=F(F(y))。在0≤x≤1、0≤y≤1的范围内，共有多少个不同的有序数对(x,y)满足条件？",
        "hint": "F有四段直线分支，F∘F有十六段。证明每一对分支恰好产生一个交点，再检查分支端点是否导致重复计数。",
        "working": "1. 当输入依次为0、1/4、1/2、3/4、1时，F的值依次为1、0、1、0、1。因此F有四段直线分支，每段的定义区间长度为1/4，值域都是整个[0,1]，斜率为±4。\n2. 令G=F∘F。把F的每个分支区间再分成四等份，可得G的十六个直线分支，其区间为J_j=[j/16,(j+1)/16]，j=0,…,15。每段的值域都是[0,1]，斜率为±16。另外，G(0)=G(1)=1。\n3. 任取F的一个分支区间I及G的一个分支区间J=[u,v]。由于F把I一一对应地映到[0,1]，满足F(x)∈J的x∈I组成一个闭区间K。在K的两个端点，F(x)分别取u、v，所以G(F(x))分别取0、1，次序可能相反。因此H(x)=G(F(x))−x在其中一个端点不大于0，在另一个端点不小于0。由连续性，H在K内至少有一个零点。\n4. 在K上，H是一次函数，斜率为(±16)(±4)−1，即63或−65，均不为0。因此零点恰有一个，每一对分支恰好产生一个解。\n5. 检查端点是否重复。若解的x位于F的分支边界，则y=F(x)为0或1，从而x=G(y)=1，再得y=F(1)=1，所以只能是(1,1)。若y位于G的分支边界，则x=G(y)为0或1。x=0会推出y=F(0)=1，但G(1)=1，与x=0矛盾；x=1则仍得到(1,1)。点(1,1)只属于两个函数各自最后一个分支，所以没有重复计数。\n6. 不同解的总数为4×16=64。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "multiplicative-order",
      "modular-arithmetic",
      "prime"
    ],
    "answer": "776",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제. 어떤 양의 정수 u에 대하여 u⁴+1이 p²의 배수가 되는 소수 p들을 작은 순서대로 나열한다. 이 목록의 두 번째 소수를 q라 하자. m⁴+1이 q²의 배수가 되게 하는 가장 작은 양의 정수 m을 구하여라.",
        "hint": "홀수 소수 p에 대해 u⁴≡−1 (mod p)이면 u의 곱셈적 위수는 8이다. q를 찾은 뒤, 법 q에서의 각 근 a를 a+qt의 꼴로 놓고 법 q²의 근으로 올려라.",
        "working": "1. p=2이면 u가 짝수일 때 u⁴+1≡1 (mod 4), 홀수일 때 u⁴+1≡2 (mod 4)이므로 불가능하다. 홀수 p에 대해서는 u⁴≡−1 (mod p)이면 u⁸≡1이지만 u⁴≢1이다. 따라서 u의 위수는 8이고, 라그랑주 정리에 의해 8|(p−1)이다.\n2. 41 이하에서 1을 법 8의 나머지로 갖는 소수는 17과 41뿐이다. 실제로 155²≡38 (mod 289), 38²≡−1 (mod 289)이므로 17은 목록에 들어간다. 아래에서 41의 근도 구하므로 두 번째 소수는 q=41이다.\n3. 법 41에서 3⁴≡−1이고 14²≡−9이므로 14⁴≡81≡−1이다. 따라서 네 근은 ±3,±14이다. 이들은 서로 다르고, 체 위의 4차 다항식은 근을 네 개보다 많이 가질 수 없으므로 이 목록이 전부이다.\n4. 근을 a+41t로 쓰면 (a+41t)⁴+1≡a⁴+1+4a³·41t (mod 41²)이다. 따라서 (a⁴+1)/41+4a³t≡0 (mod 41)을 풀면 된다. a=3일 때 2+26t≡0이고, 26의 역원은 30이므로 t≡22이다. 대응하는 근은 3+41·22=905이다.\n5. a=14일 때 (14⁴+1)/41=937≡35이고 4·14³≡29 (mod 41)이므로 35+29t≡0이다. 29의 역원은 17이므로 t≡20이고, 근은 14+41·20=834이다. 각 방정식의 t 계수가 0이 아니므로 각 근의 올림은 유일하다. 음의 두 근에서 얻는 나머지는 1681−905=776, 1681−834=847이다.\n6. 따라서 법 1681의 모든 근의 최소 양의 대표는 776,834,847,905이다. 그중 가장 작은 값은 m=776이다."
      },
      "en": {
        "prompt": "An original GFIELD problem. List in increasing order all primes p for which p² divides u⁴+1 for at least one positive integer u. Let q be the second prime on this list. Find the least positive integer m for which q² divides m⁴+1.",
        "hint": "For an odd prime p, a solution of u⁴≡−1 (mod p) has multiplicative order 8. After identifying q, lift each root a modulo q by writing it as a+qt.",
        "working": "1. The prime 2 is impossible: u⁴+1 is congruent to 1 modulo 4 for even u and to 2 modulo 4 for odd u. For an odd prime p, u⁴≡−1 implies u⁸≡1 but u⁴≢1. Thus u has multiplicative order 8, so Lagrange's theorem gives 8|(p−1).\n2. The only primes at most 41 that are 1 modulo 8 are 17 and 41. The prime 17 qualifies because 155²≡38 (mod 289) and 38²≡−1 (mod 289). The lifts below show that 41 also qualifies. Hence the second prime is q=41.\n3. Modulo 41, we have 3⁴≡−1 and 14²≡−9, giving 14⁴≡81≡−1. Thus ±3 and ±14 are four distinct roots. A polynomial of degree 4 over a field has at most four roots, so these are all the roots modulo 41.\n4. Write a lift as a+41t. The binomial expansion gives (a+41t)⁴+1≡a⁴+1+4a³·41t (mod 41²). We therefore solve (a⁴+1)/41+4a³t≡0 (mod 41). For a=3 this is 2+26t≡0. Since the inverse of 26 is 30, t≡22, giving the root 3+41·22=905.\n5. For a=14, we have (14⁴+1)/41=937≡35 and 4·14³≡29 modulo 41. Thus 35+29t≡0. The inverse of 29 is 17, so t≡20, giving 14+41·20=834. Both linear congruences have nonzero coefficients, so each lift is unique. Negating these roots gives the other two residues, 1681−905=776 and 1681−834=847.\n6. All least positive root representatives modulo 1681 are therefore 776,834,847,905. The smallest is m=776."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题。把所有满足以下条件的质数p按从小到大的顺序排列：存在正整数u，使p²整除u⁴+1。设这个列表中的第二个质数为q。求使q²整除m⁴+1的最小正整数m。",
        "hint": "对于奇质数p，若u⁴≡−1 (mod p)，则u的乘法阶为8。确定q后，把模q的每个根a写成a+qt，提升为模q²的根。",
        "working": "1. p=2不符合条件：u为偶数时，u⁴+1≡1 (mod 4)；u为奇数时，u⁴+1≡2 (mod 4)。对于奇质数p，u⁴≡−1意味着u⁸≡1但u⁴≢1，因此u的乘法阶恰为8。由拉格朗日定理，8|(p−1)。\n2. 不超过41且模8余1的质数只有17和41。由于155²≡38 (mod 289)，且38²≡−1 (mod 289)，17符合条件。以下的提升计算会证明41也符合条件，所以第二个质数为q=41。\n3. 模41时，3⁴≡−1，而14²≡−9，所以14⁴≡81≡−1。因此±3、±14是四个不同的根。域上的四次多项式至多有四个根，故这些就是模41的全部根。\n4. 将提升后的根写成a+41t。由二项式展开，(a+41t)⁴+1≡a⁴+1+4a³·41t (mod 41²)。因此须解(a⁴+1)/41+4a³t≡0 (mod 41)。当a=3时，得到2+26t≡0。26的乘法逆元为30，所以t≡22，对应的根为3+41·22=905。\n5. 当a=14时，(14⁴+1)/41=937≡35，且4·14³≡29 (mod 41)，所以35+29t≡0。29的逆元为17，因此t≡20，得到根14+41·20=834。这两个一次同余式的系数均非零，所以各自的提升唯一。将这两个根取负，得到另外两个余数1681−905=776及1681−834=847。\n6. 因此，模1681的全部根的最小正代表为776、834、847、905。其中最小的是m=776。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "3d-geometry",
      "volume",
      "herons-formula"
    ],
    "answer": "65",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제. 네 지점 A,B,C,D를 연결한 사면체의 모서리 길이가 AB=CD=5, AC=BD=3√5, AD=BC=2√13이다. 이 사면체 안에 넣을 수 있는 가장 큰 구의 반지름을 r라 하자. r²=m/n을 서로소인 양의 정수 m,n으로 나타낼 때 m+n을 구하여라.",
        "hint": "직육면체에서 서로 이웃하지 않는 네 꼭짓점을 골라 이 사면체를 나타내라. 직육면체의 변 길이, 사면체의 부피, 헤론의 공식으로 구한 한 면의 넓이를 차례로 이용하라.",
        "working": "1. A=(0,0,0), B=(a,b,0), C=(a,0,c), D=(0,b,c)로 놓는다. 주어진 길이에 맞추려면 a²+b²=25, a²+c²=45, b²+c²=52이다. 이를 풀면 a²=9, b²=16, c²=36이므로 a=3,b=4,c=6이다. 이렇게 만든 사면체는 주어진 여섯 모서리 길이를 모두 가지므로 원래 사면체와 합동이다.\n2. 세 벡터 AB,AC,AD를 이용하면 부피는 V=|det((3,4,0),(3,0,6),(0,4,6))|/6=144/6=24이다. 일반적으로 이 교대 꼭짓점 사면체의 부피는 직육면체 부피의 1/3이다.\n3. 네 면은 각각 변의 길이가 5,3√5,2√13인 합동인 삼각형이다. 한 면의 넓이를 Δ라 하면, 헤론의 공식을 제곱하여 정리한 식에 의해 16Δ²=2(25·45+45·52+52·25)−(25²+45²+52²)=4176이다. 따라서 Δ²=261이고 Δ=3√29이며, 전체 겉넓이는 S=12√29이다.\n4. 직육면체의 중심 O=(3/2,2,3)은 네 꼭짓점의 평균이므로 사면체 내부에 있다. O를 지나는 세 좌표축에 평행한 축 주위의 180° 회전들은 사면체의 꼭짓점과 면을 서로 바꾸며 O는 고정한다. 따라서 O에서 네 면까지의 거리는 같은 값 ρ이다. O를 꼭짓점으로 하는 네 작은 각뿔의 부피를 더하면 V=ρS/3이므로 ρ=3V/S=6/√29이다.\n5. 이 구가 가장 큼도 확인한다. 내부의 임의의 점 P에서 네 면까지의 거리를 d₁,…,d₄라 하면 V=(Δ/3)(d₁+⋯+d₄)이다. 따라서 가장 작은 d_i는 평균인 3V/S=ρ 이하이다. 중심이 P인 내부 구의 반지름은 이 최솟값 이하이므로 O 중심의 반지름 ρ인 구가 최대이다. 따라서 r²=36/29이고, 36과 29는 서로소이므로 m+n=65이다."
      },
      "en": {
        "prompt": "An original GFIELD problem. Four sites A,B,C,D form a tetrahedron with edge lengths AB=CD=5, AC=BD=3√5, and AD=BC=2√13. Let r be the radius of the largest sphere that can fit inside the tetrahedron. Write r²=m/n, where m and n are relatively prime positive integers. Find m+n.",
        "hint": "Represent the tetrahedron using four alternating vertices of a rectangular box. Find the box dimensions, the tetrahedron's volume, and the area of one face using Heron's formula.",
        "working": "1. Set A=(0,0,0), B=(a,b,0), C=(a,0,c), D=(0,b,c). The required lengths give a²+b²=25, a²+c²=45, and b²+c²=52. Solving yields a²=9,b²=16,c²=36, so a=3,b=4,c=6. This construction has all six specified edge lengths and is therefore congruent to the given tetrahedron.\n2. Its volume is V=|det((3,4,0),(3,0,6),(0,4,6))|/6=144/6=24. More generally, an alternating-vertex tetrahedron has one-third the volume of its rectangular box.\n3. All four faces are congruent triangles with side lengths 5,3√5,2√13. If one face has area Δ, the squared form of Heron's formula gives 16Δ²=2(25·45+45·52+52·25)−(25²+45²+52²)=4176. Thus Δ²=261, so Δ=3√29 and the total surface area is S=12√29.\n4. The box centre O=(3/2,2,3) is the average of the four vertices, so it lies inside the tetrahedron. Half-turns about the three lines through O parallel to the coordinate axes permute the faces transitively and fix O. Its distances to all four faces are therefore equal, say ρ. Decomposing the tetrahedron into four pyramids with apex O gives V=ρS/3. Hence ρ=3V/S=6/√29.\n5. To prove maximality, let an arbitrary interior point P have distances d₁,…,d₄ to the faces. The same volume decomposition gives V=(Δ/3)(d₁+⋯+d₄). Hence the smallest d_i is at most their average, 3V/S=ρ. Any sphere centred at P and contained in the tetrahedron has radius at most this smallest distance. The sphere centred at O with radius ρ is therefore largest. Thus r²=36/29, already reduced, and m+n=65."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题。四个地点A、B、C、D构成一个四面体，其棱长满足AB=CD=5、AC=BD=3√5、AD=BC=2√13。设能完全放入这个四面体内的最大球的半径为r。将r²写成m/n，其中m、n为互质的正整数，求m+n。",
        "hint": "用长方体中交替选取的四个顶点表示这个四面体。先求长方体的长、宽、高，再求四面体体积，并用海伦公式求一个面的面积。",
        "working": "1. 设A=(0,0,0)、B=(a,b,0)、C=(a,0,c)、D=(0,b,c)。由棱长得到a²+b²=25、a²+c²=45、b²+c²=52。解得a²=9、b²=16、c²=36，所以a=3、b=4、c=6。这个构造的六条棱长都符合题意，因此与原四面体全等。\n2. 利用向量AB、AC、AD，体积为V=|det((3,4,0),(3,0,6),(0,4,6))|/6=144/6=24。一般而言，这种交替顶点四面体的体积是对应长方体体积的1/3。\n3. 四个面都是边长为5、3√5、2√13的全等三角形。设一个面的面积为Δ，由海伦公式的平方展开式，16Δ²=2(25·45+45·52+52·25)−(25²+45²+52²)=4176。因此Δ²=261，Δ=3√29，总表面积为S=12√29。\n4. 长方体中心O=(3/2,2,3)是四个顶点的平均位置，所以位于四面体内部。绕经过O且平行于三个坐标轴的直线旋转180°，可把四个面互相对应，而O保持不动。因此O到四个面的距离相等，记为ρ。把四面体分成以O为顶点的四个小棱锥，得到V=ρS/3，所以ρ=3V/S=6/√29。\n5. 还须证明这个球最大。设任意内部点P到四个面的距离为d₁,…,d₄。同样分割体积可得V=(Δ/3)(d₁+⋯+d₄)，所以最小的d_i不超过平均值3V/S=ρ。任何以P为球心且完全位于四面体内的球，其半径都不超过这个最小距离。因此，以O为球心、ρ为半径的球确实最大。于是r²=36/29，且已是最简分数，故m+n=65。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "vietas-formulas",
      "rectangular-prism",
      "optimization"
    ],
    "answer": "353",
    "version": {
      "ko": {
        "prompt": "GFIELD 창작 문제. 부피가 15이고 전체 겉넓이가 38인 직육면체 용기들을 설계한다. 각 용기에 대하여, 용기 내부 또는 경계에 완전히 포함되는 선분의 최대 길이를 D라 하자. 가능한 모든 용기 중 16D²의 최댓값을 구하여라.",
        "hint": "변 길이를 a,b,c라 하면 D²=(a+b+c)²−38이다. 먼저 최댓값이 존재함을 확인하고, 최댓값에서는 두 변의 길이가 같아야 함을 증명하라. 같아지는 변을 x로 놓고 부피와 겉넓이 조건에 대입해 세제곱방정식을 세워라.",
        "working": "1. 변 길이를 a,b,c>0이라 하면 abc=15, ab+bc+ca=19이다. (a,b,c)=(15/4,2,2)는 이 조건을 만족하므로 가능한 직육면체가 존재한다. bc≤19이므로 a=15/(bc)≥15/19이고, 15a=(ab)(ac)≤19²이므로 a≤361/15이다. b,c에도 같은 범위가 적용된다. 따라서 가능한 변 길이의 집합은 닫힌 유계 상자 [15/19,361/15]³ 안에서 두 등식으로 정의되는 닫힌집합이므로 콤팩트하다. 그러므로 연속함수 a+b+c는 이 집합에서 최댓값을 갖는다.\n2. 직육면체 안의 두 점은 각 좌표 차이가 해당 변 길이 이하이므로 거리의 제곱이 a²+b²+c² 이하이다. 서로 마주 보는 꼭짓점에서 등호가 성립하므로 D²=a²+b²+c²=(a+b+c)²−38이다. 따라서 양수인 합 s=a+b+c를 최대화하면 된다.\n3. 최댓값에서 두 변이 같음을 증명한다. 두 제약식의 기울기가 종속이면 b+c=κbc, a+c=κac, a+b=κab이고, 나누어 비교하면 a=b=c이다. 그러나 이 경우 a²=19/3, a³=15를 동시에 만족해야 하므로 불가능하다. 따라서 라그랑주 승수를 적용할 수 있다. 1=λ(b+c)+μbc 및 순환식을 서로 빼면 (b−a)(λ+μc)=0 및 순환식을 얻는다. 세 변이 모두 다르면 λ+μa=λ+μb=λ+μc=0이므로 λ=μ=0이 되어 1=0이라는 모순이다. 따라서 두 변은 같다.\n4. 같은 두 변을 b=c=x라 하면 a=15/x²이고, 겉넓이 조건은 x²+30/x=19이다. 따라서 부피와 겉넓이 조건에 대입해 x³−19x+30=0을 얻는다. 인수분해하면 (x−2)(x−3)(x+5)=0이므로 양수 후보는 x=2,3이다.\n5. x=2일 때 s=15/4+4=31/4이다. x=3일 때 s=15/9+6=23/3이다. 31/4−23/3=1/12>0이므로 최대 합은 31/4이다. 모든 최댓값이 위 후보 중 하나여야 하고 두 후보 모두 실제 조건을 만족하므로 비교는 완전하다.\n6. 따라서 D²의 최댓값은 (31/4)²−38=961/16−608/16=353/16이다. 구하는 16D²의 최댓값은 353이다."
      },
      "en": {
        "prompt": "An original GFIELD problem. Rectangular containers are designed to have volume 15 and total surface area 38. For each container, let D be the greatest length of a straight line segment lying entirely inside or on its boundary. Over all such containers, find the maximum possible value of 16D².",
        "hint": "If the side lengths are a,b,c, then D²=(a+b+c)²−38. First establish that a maximum exists and that two side lengths must be equal there. Writing the repeated length as x and substituting it into the volume and surface-area constraints leads to a cubic.",
        "working": "1. Let a,b,c>0 be the side lengths. Then abc=15 and ab+bc+ca=19. The triple (15/4,2,2) satisfies both constraints, so the feasible set is nonempty. Since bc≤19, we have a=15/(bc)≥15/19. Also, 15a=(ab)(ac)≤19², so a≤361/15. The same bounds hold for b and c. Thus the feasible set is a closed subset of the compact box [15/19,361/15]³ and is therefore compact. Consequently, the continuous function a+b+c attains a maximum.\n2. For any two points of the box, each coordinate difference is at most the corresponding side length. Their squared distance is therefore at most a²+b²+c², with equality at opposite vertices. Thus D²=a²+b²+c²=(a+b+c)²−38. Since the sum s=a+b+c is positive, it suffices to maximise s.\n3. Prove that two sides coincide at a maximum. If the two constraint gradients were dependent, we would have b+c=κbc, a+c=κac, and a+b=κab. Dividing and comparing gives a=b=c. This would require both a²=19/3 and a³=15, which is impossible. Lagrange multipliers therefore apply: 1=λ(b+c)+μbc and its cyclic counterparts. Subtracting gives (b−a)(λ+μc)=0 and its cyclic counterparts. If all sides were distinct, then λ+μa=λ+μb=λ+μc=0, forcing λ=μ=0 and contradicting 1=0. Hence two sides are equal.\n4. Write b=c=x. Then a=15/x², and the surface-area condition becomes x²+30/x=19. Multiplying by x gives x³−19x+30=0. Factoring gives (x−2)(x−3)(x+5)=0, so the only positive candidates are x=2 and x=3.\n5. For x=2, the sum is s=15/4+4=31/4. For x=3, it is s=15/9+6=23/3. Since 31/4−23/3=1/12>0, the maximum sum is 31/4. Every maximum must appear among these candidates, and both candidates are feasible, so this comparison is exhaustive.\n6. The maximum squared diagonal is therefore (31/4)²−38=961/16−608/16=353/16. Hence the maximum value of 16D² is 353."
      },
      "zh-Hans": {
        "prompt": "GFIELD 原创题。某系列长方体容器的体积均为15，总表面积均为38。对于每个容器，设完全位于其内部或边界上的直线段的最大长度为D。在所有符合条件的容器中，求16D²的最大值。",
        "hint": "设长、宽、高为a、b、c，则D²=(a+b+c)²−38。先证明最大值存在，并证明达到最大值时至少有两条边相等。将相等的边长设为x，代入体积和表面积条件列出三次方程。",
        "working": "第1步：设边长为a,b,c>0，则abc=15，ab+bc+ca=19。(a,b,c)=(15/4,2,2)满足这两个条件，因此可行集合非空。由bc≤19，得a=15/(bc)≥15/19；又由15a=(ab)(ac)≤19²，得a≤361/15。b、c也满足同样的界。因此，可行集合是在紧致长方体[15/19,361/15]³内由两个等式定义的闭集，所以也是紧致集。故连续函数a+b+c在该集合上能取得最大值。\n2. 长方体内任意两点在每个坐标方向的距离都不超过相应边长，所以两点距离的平方不超过a²+b²+c²。相对顶点达到等号，因此D²=a²+b²+c²=(a+b+c)²−38。由于s=a+b+c为正，只须求s的最大值。\n3. 证明最大值处有两条边相等。若两个约束的梯度相关，则存在κ，使b+c=κbc、a+c=κac、a+b=κab。分别相除并比较，得到a=b=c。但这要求同时满足a²=19/3和a³=15，不可能成立。因此可使用拉格朗日乘数法：1=λ(b+c)+μbc，并有另外两个循环对应式。两两相减，得到(b−a)(λ+μc)=0及其循环对应式。若三条边互不相等，则λ+μa=λ+μb=λ+μc=0，迫使λ=μ=0，与1=0矛盾。因此必有两条边相等。\n第4步：设b=c=x，则a=15/x²。表面积条件变为x²+30/x=19。两边乘以x，得到x³−19x+30=0。因式分解得(x−2)(x−3)(x+5)=0，所以正数候选只有x=2和x=3。\n5. 当x=2时，s=15/4+4=31/4；当x=3时，s=15/9+6=23/3。由于31/4−23/3=1/12>0，最大边长和为31/4。所有最大值都必须出现在上述候选中，且两者均符合条件，因此比较已涵盖全部情况。\n6. 所以D²的最大值为(31/4)²−38=961/16−608/16=353/16。因此16D²的最大值为353。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2024 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
