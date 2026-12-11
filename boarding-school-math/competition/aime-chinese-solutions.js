(function (root) {
  "use strict";

  // GFIELD-authored explanations only. The contest prompt stays at its authorized source.
  // LIVE's Chinese solutions are used as a mathematical review reference, never copied here.
  function reviewedEntry(year, form, question, answer, domains, concepts, explanation) {
    const freezeLocaleArrays = function (value) {
      return Object.freeze(Object.fromEntries(Object.entries(value).map(function (pair) {
        return [pair[0], Object.freeze(pair[1])];
      })));
    };
    return Object.freeze({
      year: year, form: form, question: question, answer: String(answer),
      domainByLocale: Object.freeze(domains),
      conceptsByLocale: freezeLocaleArrays(concepts),
      explanation: freezeLocaleArrays(explanation),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true,
        referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/" + year + form + "/solutions", reviewedOn: "2026-12-03" })
    });
  }
  const entries = Object.freeze({
    "2024|I|1": Object.freeze({
      year: 2024, form: "I", question: 1, answer: "204",
      domainByLocale: Object.freeze({ "zh-Hans": "速率与方程", ko: "속력과 방정식", en: "Rate and equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["路程、速度与时间", "二次方程"]), ko: Object.freeze(["거리·속력·시간", "이차방정식"]), en: Object.freeze(["distance-rate-time", "quadratic equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 9 千米除以速度就是步行用时。两次在咖啡店停留的时间一样，且 2 小时 24 分是 12/5 小时。",
          "两式相减，消去相同的停留时间。化简步行用时之差，得到 s(s+2)=45/4。",
          "方程的正根是 s=5/2。代回第一个式子，得到在咖啡店停留 2/5 小时，也就是 24 分钟。",
          "新速度是每小时 3 千米，走 9 千米需 180 分钟，再加上停留的 24 分钟，共 204 分钟。"
        ]),
        ko: Object.freeze([
          "걷는 시간은 거리 9를 속력으로 나눈 값입니다. 두 일정에서 카페에 머무는 시간은 같고, 2시간 24분은 12/5시간입니다.",
          "두 식을 빼면 공통인 카페 시간이 없어집니다. 남는 걷기 시간의 차를 정리하면 s(s+2)=45/4입니다.",
          "이차방정식의 양의 해는 s=5/2입니다. 이를 처음 일정에 대입하면 카페 시간은 2/5시간, 즉 24분입니다.",
          "새 속력은 시속 3 km이므로 9 km를 걷는 데 180분 걸립니다. 카페에서 보낸 24분을 더하면 204분입니다."
        ]),
        en: Object.freeze([
          "Divide the 9 km by the speed for the walking time. Both trips include the same café stop, and 2 hours 24 minutes is 12/5 hours.",
          "Subtract the equations to remove that stop. Simplifying the difference in walking times gives s(s+2)=45/4.",
          "The positive solution is s=5/2. Substitute into the first trip to find a stop of 2/5 hour, or 24 minutes.",
          "The new speed is 3 km per hour. Walking 9 km takes 180 minutes, so adding the 24-minute stop gives 204 minutes."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|2": Object.freeze({
      year: 2024, form: "I", question: 2, answer: "25",
      domainByLocale: Object.freeze({ "zh-Hans": "对数与代数", ko: "로그와 대수", en: "Logarithms and algebra" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["对数指数性质", "互反对数"]), ko: Object.freeze(["로그의 지수 성질", "역수 관계인 로그"]), en: Object.freeze(["logarithm power rule", "reciprocal logarithms"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "利用对数的幂次法则，把两个指数分别移到对数前面。",
          "把两个对数换成同一个底，可见它们互为倒数，乘积是 1。",
          "相乘两式，左边化成 4xy，右边等于 100，所以 xy=25。"
        ]),
        ko: Object.freeze([
          "로그의 거듭제곱 법칙으로 지수를 로그 앞으로 옮깁니다.",
          "같은 밑으로 바꾸면 두 로그가 서로 역수임을 알 수 있습니다. 따라서 두 로그의 곱은 1입니다.",
          "처음의 두 식을 곱하면 왼쪽은 4xy, 오른쪽은 100입니다. 따라서 xy=25입니다."
        ]),
        en: Object.freeze([
          "Use the power rule for logarithms to move each exponent to the front.",
          "Changing to a common base shows that the two logarithms are reciprocals. Their product is 1.",
          "Multiply the two equations. The left side becomes 4xy and the right side is 100, so xy=25."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|3": Object.freeze({
      year: 2024, form: "I", question: 3, answer: "809",
      domainByLocale: Object.freeze({ "zh-Hans": "组合游戏", ko: "조합 게임", en: "Combinatorial game" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["必胜与必败位置", "模运算", "策略"]), ko: Object.freeze(["필승·필패 위치", "나머지", "전략"]), en: Object.freeze(["winning and losing positions", "modular arithmetic", "strategy"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "轮到的人若面前没有筹码，就输了。对其他起点，从小到大查看能否把对手送入必输的状态。",
          "模 5 余 0 或 2 时，无论取 1 还是 4，都不会把余 0 或 2 留给对手。其余余数都能通过取 1 或 4 留下余 0 或 2。",
          "5 的倍数有 404 个，除以 5 余 2 的数有 405 个。鲍勃有 809 个必胜起点。"
        ]),
        ko: Object.freeze([
          "자기 차례에 돌이 없으면 집을 수 없어 집니다. 돌이 남았다면 상대가 지는 상태로 보낼 수 있는지 작은 수부터 확인합니다.",
          "5로 나눈 나머지가 0이나 2이면 어느 수를 빼도 상대는 0이나 2를 받지 않습니다. 다른 나머지에서는 1개나 4개를 빼서 상대에게 0이나 2를 줄 수 있습니다.",
          "앨리스가 지는 시작 수는 5의 배수 404개와 나머지가 2인 수 405개입니다. 밥이 이기는 시작 수는 모두 809개입니다."
        ]),
        en: Object.freeze([
          "A player who starts with no counters loses. For larger stacks, identify which legal moves leave the other player in a losing position.",
          "From remainder 0 or 2, neither legal move leaves 0 or 2 modulo 5. From any other remainder, taking 1 or 4 can leave the other player with 0 or 2.",
          "Alice loses from 404 multiples of 5 and 405 numbers with remainder 2. Hence Bob wins from 809 starts."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|4": Object.freeze({
      year: 2024, form: "I", question: 4, answer: "116",
      domainByLocale: Object.freeze({ "zh-Hans": "条件概率", ko: "조건부확률", en: "Conditional probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["组合", "条件概率"]), ko: Object.freeze(["조합", "조건부확률"]), en: Object.freeze(["combinations", "conditional probability"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "抽出的号码来自已选的四个号码和其余六个号码。正好中两个，就从两组中各选两个，有 90 种。",
          "正好中三个有 24 种，四个全中有一种。所以中奖的抽法共有 115 种。",
          "在中奖的抽法中，只有一种四个号码全中。条件概率为 1/115，因此分子与分母之和是 116。"
        ]),
        ko: Object.freeze([
          "뽑힌 네 번호는 내가 고른 네 번호와 고르지 않은 여섯 번호에서 나옵니다. 두 개가 맞는 경우는 각각 두 개씩 고르는 90가지입니다.",
          "세 개가 맞는 경우는 24가지, 네 개가 맞는 경우는 1가지입니다. 따라서 당첨되는 번호 조합은 모두 115가지입니다.",
          "당첨된 조합만 보면 전부 맞춘 경우는 하나입니다. 조건부확률은 1/115이므로 분자와 분모의 합은 116입니다."
        ]),
        en: Object.freeze([
          "Drawn numbers come from the four chosen numbers and the six others. Exactly two matches means choosing two from each group, giving 90 draws.",
          "Exactly three matches gives 24 draws and four matches gives one. There are 115 prize draws in total.",
          "Among prize draws, just one matches all four numbers. The conditional probability is 1/115, and the numerator and denominator add to 116."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|5": Object.freeze({
      year: 2024, form: "I", question: 5, answer: "104",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与圆", ko: "좌표기하와 원", en: "Coordinate geometry and circles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["矩形", "圆心与垂直平分线", "距离公式"]), ko: Object.freeze(["직사각형", "원의 중심과 수직이등분선", "거리 공식"]), en: Object.freeze(["rectangles", "circle centers and perpendicular bisectors", "distance formula"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "以 DF 为横轴、D 为原点，设 DE=e。由长方形的边长可以写出 A、H 等顶点的坐标。",
          "圆过 A、D、H、G。圆心在 AD 的垂直平分线 y=−8 与 HG 的垂直平分线 x=e+92 的交点。",
          "圆心到 D 和 H 的距离相等。令两个距离的平方相等，得到 (e+92)²=9025，因此 e=3。",
          "E 在线段 DC 内，所以 CE=DC−DE=107−3=104。"
        ]),
        ko: Object.freeze([
          "직선 DF를 x축으로 놓고 D를 원점, DE를 e라 합니다. 직사각형의 길이로 A와 H 등 꼭짓점의 좌표를 정할 수 있습니다.",
          "원은 A,D,H,G를 지납니다. 중심은 AD의 수직이등분선 y=−8과 HG의 수직이등분선 x=e+92가 만나는 점입니다.",
          "중심에서 D와 H까지의 거리는 같습니다. 두 거리의 제곱을 같게 놓으면 (e+92)²=9025여서 e=3입니다.",
          "E가 D와 C 사이에 있으므로 CE=DC−DE=107−3=104입니다."
        ]),
        en: Object.freeze([
          "Use DF as the horizontal axis with D at the origin. Let DE=e. The side lengths give the other coordinates, including A and H.",
          "The circle passes through A,D,H,G. Its centre lies where the bisector y=−8 of AD meets the bisector x=e+92 of HG.",
          "The centre is equally far from D and H. Equating squared distances gives (e+92)²=9025, so e=3.",
          "Since E lies between D and C, CE=DC−DE=107−3=104."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|6": Object.freeze({
      year: 2024, form: "I", question: 6, answer: "294",
      domainByLocale: Object.freeze({ "zh-Hans": "格点路径", ko: "격자 경로", en: "Grid paths" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["有序正整数分拆", "路径转向计数"]), ko: Object.freeze(["순서 있는 양의 정수 분할", "경로의 방향 전환 세기"]), en: Object.freeze(["compositions into positive integers", "counting path turns"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "路径长为 16，所以只能向右八步、向上八步。转弯四次意味着有五段直行。",
          "若先向右，把八个横步分成三段、八个竖步分成两段，每段至少一步。选择分割位置，共有 21×7=147 条路径。",
          "由对称性，先向上的路径也有 147 条，总数是 294。"
        ]),
        ko: Object.freeze([
          "경로의 길이가 16이므로 오른쪽과 위쪽으로만 여덟 칸씩 갑니다. 방향이 네 번 바뀌면 곧은 구간은 다섯 개입니다.",
          "오른쪽부터 시작하면 가로 여덟 칸을 세 구간으로, 세로 여덟 칸을 두 구간으로 나눕니다. 끊는 위치를 정하면 21×7=147가지입니다.",
          "위쪽에서 시작하는 경로도 대칭으로 147가지입니다. 모두 294가지입니다."
        ]),
        en: Object.freeze([
          "A path of length 16 must take eight steps right and eight up. Four turns mean there are five straight runs.",
          "Starting right, split eight horizontal steps into three positive runs and eight vertical steps into two. Choosing cut positions gives 21×7=147 paths.",
          "By symmetry there are another 147 starting up, for a total of 294."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|7": Object.freeze({
      year: 2024, form: "I", question: 7, answer: "540",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与三角形式", ko: "복소수와 삼각형식", en: "Complex numbers and trigonometric form" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["复数的极坐标形式", "正弦线性组合的最大值"]), ko: Object.freeze(["복소수의 극형식", "사인·코사인 선형결합의 최댓값"]), en: Object.freeze(["polar form of a complex number", "maximum of a sine-cosine linear combination"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "因为 z 的模为 4，可写成 z=4(cos θ+i sin θ)。z 的倒数等于它的共轭复数除以 16。",
          "分别展开两个式子，利用 i²=−1，只保留实部。",
          "两项实部相加得 324cos θ−432sin θ，提取 108 后为 108(3cos θ−4sin θ)。",
          "当单位向量与 (3,−4) 同向时，点积最大。该向量的长度是 5，所以最大值是 540。"
        ]),
        ko: Object.freeze([
          "절댓값이 4인 복소수를 z=4(cos θ+i sin θ)로 씁니다. 역수는 켤레복소수를 16으로 나눈 값입니다.",
          "두 항을 각각 전개하고 i²=−1을 써서 실수부분만 남깁니다.",
          "두 실수부분을 더하면 324cos θ−432sin θ입니다. 108로 묶으면 108(3cos θ−4sin θ)입니다.",
          "단위벡터가 (3,−4)와 같은 방향일 때 내적이 최대입니다. 벡터의 길이는 5이므로 최댓값은 540입니다."
        ]),
        en: Object.freeze([
          "With modulus 4, write z=4(cos θ+i sin θ). Its reciprocal is its complex conjugate divided by 16.",
          "Expand both terms, use i²=−1, and keep their real parts.",
          "Adding gives 324cos θ−432sin θ, or 108(3cos θ−4sin θ).",
          "The dot product is largest when the unit vector points along (3,−4). That vector has length 5, so the maximum is 540."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|8": Object.freeze({
      year: 2024, form: "I", question: 8, answer: "197",
      domainByLocale: Object.freeze({ "zh-Hans": "切圆与三角函数", ko: "접하는 원과 삼각비", en: "Tangent circles and trigonometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["三角形内的一列相切圆", "角平分线", "内切圆半径"]), ko: Object.freeze(["삼각형 안의 접하는 원 배열", "각의 이등분선", "내접원의 반지름"]), en: Object.freeze(["chains of tangent circles in a triangle", "angle bisectors", "inradius"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "每个圆心到底边的距离都是半径 ρ。相邻两圆外切，因此圆心之间的距离是 2ρ。",
          "两端的圆都与底边和一条斜边相切，所以圆心在对应角的平分线上，横向距离如图所示。",
          "设两个余切值之和为 k。八个半径 34 的圆和 2024 个半径 1 的圆共用同一条底边，所以 k=1190/11。",
          "只放一个内切圆时，没有相邻圆心的间距。因此 BC=rk，与前面的底边长度相比较，得 r=192/5，所求和是 197。"
        ]),
        ko: Object.freeze([
          "모든 원의 중심은 밑변에서 반지름 ρ만큼 높습니다. 원끼리 접하므로 이웃한 두 중심 사이 거리는 2ρ입니다.",
          "양 끝 원은 밑변과 옆변에 동시에 접합니다. 따라서 중심은 각의 이등분선 위에 있고 밑변 양 끝에서 중심 발까지의 거리는 그림과 같습니다.",
          "두 코탄젠트의 합을 k라 합니다. 반지름 34인 원 8개와 반지름 1인 원 2024개가 같은 밑변에 놓이므로 k=1190/11입니다.",
          "내접원 하나만 놓이면 중심 사이 간격이 없어 BC=rk입니다. 이를 두 배열과 비교하면 r=192/5이고 구하는 합은 197입니다."
        ]),
        en: Object.freeze([
          "All centres are at height ρ above the base. Consecutive tangent circles have their centres 2ρ apart.",
          "At either end the circle touches the base and a sloping side. The centre is on the corresponding angle bisector, giving the horizontal distances shown.",
          "Call the sum of the two cotangents k. Eight circles of radius 34 and 2024 circles of radius 1 give the same base length, so k=1190/11.",
          "For the incircle alone there is no gap between centres, so BC=rk. Comparing with either chain gives r=192/5 and the requested sum 197."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|9": Object.freeze({
      year: 2024, form: "I", question: 9, answer: "480",
      domainByLocale: Object.freeze({ "zh-Hans": "双曲线与极值", ko: "쌍곡선과 극값", en: "Hyperbolas and extrema" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["菱形对角线", "双曲线交点", "单调性"]), ko: Object.freeze(["마름모의 대각선", "쌍곡선과 직선의 교점", "단조성"]), en: Object.freeze(["rhombus diagonals", "line-hyperbola intersections", "monotonicity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "菱形的两条对角线在原点垂直相交。若 BD 的斜率是 m，另一条对角线的斜率是 −1/m。",
          "直线 y=mx 与双曲线相交，要求 6−5m² 为正。另一条直线也须满足相同条件，得到 5/6<m²<6/5。",
          "设 B=(x,mx)，则 BD²=4(1+m²)x²。代入双曲线给出的 x²，就只剩斜率 m。",
          "在允许范围内，BD²−480 始终为正。当 m² 趋近 5/6，该差趋近零，所以所求下界为 480。"
        ]),
        ko: Object.freeze([
          "마름모의 대각선은 원점에서 서로 수직입니다. BD의 기울기가 m이면 다른 대각선의 기울기는 −1/m입니다.",
          "직선 y=mx가 쌍곡선과 만나려면 6−5m²가 양수여야 합니다. 수직인 직선에도 같은 조건을 적용하면 5/6<m²<6/5입니다.",
          "B=(x,mx)이므로 BD²은 4(1+m²)x²입니다. 쌍곡선에서 구한 x²을 대입해 기울기만 남깁니다.",
          "모든 가능한 m에서 BD²−480은 양수입니다. m²이 5/6에 가까워지면 차이가 0에 가까워지므로 구하는 경계값은 480입니다."
        ]),
        en: Object.freeze([
          "The rhombus diagonals meet perpendicularly at the origin. If BD has slope m, the other diagonal has slope −1/m.",
          "The line y=mx meets the hyperbola only if 6−5m² is positive. Apply the same condition to the other line to obtain 5/6<m²<6/5.",
          "For B=(x,mx) the square of BD is 4(1+m²)x². Substitute the value of x² from the hyperbola.",
          "BD²−480 is positive throughout the allowed interval. It tends to zero as m² approaches 5/6, so the greatest lower bound is 480."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|10": Object.freeze({
      year: 2024, form: "I", question: 10, answer: "113",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与相似", ko: "원과 닮음", en: "Circles and similarity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["切弦定理", "余弦定理", "托勒密定理"]), ko: Object.freeze(["접선과 현의 정리", "코사인 법칙", "톨레미 정리"]), en: Object.freeze(["tangent-chord theorem", "law of cosines", "Ptolemy's theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "B、C 处的切线相交于 D，两条切线段等长。由 ABC 的余弦定理得 cos A=11/25。",
          "由弦切角定理知 DBP 与 DAB 相似、DCP 与 DAC 相似。由于 DB=DC，所以 BP:CP=AB:AC=1:2。",
          "设 BP=t、CP=2t。圆内接四边形中，∠BPC 与 ∠A 互补。用余弦定理得到 t=45/13。",
          "对 ABPC 用托勒密定理，得 9·AP=20t。所以 AP=100/13，所求和为 113。"
        ]),
        ko: Object.freeze([
          "B와 C에서 그은 접선은 D에서 만납니다. 두 접선의 길이는 같고, 삼각형 ABC에서 코사인 법칙으로 cos A=11/25를 얻습니다.",
          "접선과 현의 각을 이용하면 △DBP∼△DAB이고 △DCP∼△DAC입니다. DB=DC이므로 BP:CP=AB:AC=1:2입니다.",
          "BP=t, CP=2t로 놓습니다. 원에 내접하는 사각형에서 ∠BPC=180°−A이므로 코사인 법칙으로 t=45/13입니다.",
          "사각형 ABPC에서 톨레미 정리를 쓰면 9·AP=20t입니다. 따라서 AP=100/13이고 구하는 합은 113입니다."
        ]),
        en: Object.freeze([
          "The tangents at B and C meet at D. Their lengths are equal. The cosine rule in ABC gives cos A=11/25.",
          "The tangent–chord theorem gives similar triangles DBP and DAB, and DCP and DAC. Since DB=DC, the ratio BP:CP is AB:AC=1:2.",
          "Set BP=t and CP=2t. In the cyclic quadrilateral, angle BPC is the supplement of A. The cosine rule gives t=45/13.",
          "Ptolemy's theorem in ABPC gives 9·AP=20t. Thus AP=100/13 and the requested sum is 113."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|11": Object.freeze({
      year: 2024, form: "I", question: 11, answer: "371",
      domainByLocale: Object.freeze({ "zh-Hans": "有限概率与计数", ko: "유한 확률과 경우의 수", en: "Finite probability and counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["集合的旋转", "计算重合次数", "分类计数"]), ko: Object.freeze(["회전", "겹치는 점의 수", "경우의 수 나누어 세기"]), en: Object.freeze(["rotations of a set", "counting overlaps", "counting by cases"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设蓝色顶点的集合为 B。转动 k 格后，每个蓝色顶点都要到达原来的红色位置，所以蓝色顶点最多四个。",
          "蓝色顶点不超过三个时，七种非零转动的重合总数为 b(b−1)≤6。每一对有序且不同的蓝色顶点贡献一次重合，必有一种转动完全不重合。因此这 93 种涂法都符合条件。",
          "有四个蓝色顶点时，符合条件的转动会交换两种颜色的位置。转动奇数格，沿八个顶点交替涂色，有 2 种。转动两格或六格，分别在两个四顶点循环中交替涂色，有 2×2=4 种。",
          "转动四格，从每对相对顶点中选一个，有 2⁴=16 种。前两类都选中某些完整的相对顶点对。奇数格转动的两对在同一个循环中，两格转动的两对则分别在两个循环中。三类没有重复。",
          "符合条件的涂色有 93+2+4+16=115 种，总数是 256。最简概率是 115/256，分子与分母的和是 371。"
        ]),
        ko: Object.freeze([
          "파란 꼭짓점의 집합을 B라 합니다. k칸 돌린 파란 점이 모두 빨간 자리에 와야 하므로 파란 점은 네 개 이하여야 합니다.",
          "파란 점이 세 개 이하면 일곱 회전에서 겹치는 점을 모두 더해도 b(b−1)≤6입니다. 서로 다른 파란 두 점 사이의 회전이 겹침 하나를 만들므로, 겹침이 없는 회전이 반드시 있습니다. 93가지 색칠 모두 가능합니다.",
          "파란 점이 네 개면 회전할 때 두 색의 자리가 서로 바뀝니다. 홀수 칸 회전은 여덟 점을 번갈아 칠하는 2가지입니다. 두 칸이나 여섯 칸 회전은 두 개의 네 점 순환을 각각 번갈아 칠하는 2×2=4가지입니다.",
          "네 칸 회전은 마주 보는 네 쌍에서 한 점씩 고르는 2⁴=16가지입니다. 앞의 두 경우는 마주 보는 쌍을 통째로 고릅니다. 홀수 칸 회전은 한 순환에서 두 쌍을, 두 칸 회전은 두 순환에서 한 쌍씩 고르므로 세 경우가 겹치지 않습니다.",
          "가능한 색칠은 93+2+4+16=115가지입니다. 전체 256가지에 대한 확률은 115/256이고 분자와 분모의 합은 371입니다."
        ]),
        en: Object.freeze([
          "Let B be the set of blue vertices. Shifting by k must move every blue vertex to a red position, so at most four vertices can be blue.",
          "For at most three blue vertices, the seven nonzero shifts have at most b(b−1)≤6 overlaps in total. Each ordered pair of distinct blue vertices contributes one overlap. Some shift has none, so all 93 such colourings work.",
          "With four blue vertices, a working shift swaps the colours. Odd shifts alternate colours around one eight-vertex cycle, giving 2 choices. Shifts of two or six alternate colours separately on two four-vertex cycles, giving 2×2=4 choices.",
          "A four-step shift takes one from each opposite pair, giving 16 choices. The earlier cases take whole pairs. Odd shifts take both pairs from one cycle. Two-step shifts take one from each cycle. The counts are disjoint.",
          "There are 93+2+4+16=115 successful colourings out of 256. The reduced probability is 115/256, so the numerator and denominator sum to 371."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|12": Object.freeze({
      year: 2024, form: "I", question: 12, answer: "385",
      domainByLocale: Object.freeze({ "zh-Hans": "函数图像与交点计数", ko: "함수 그래프와 교점 세기", en: "Function graphs and intersection counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["绝对值分段函数", "单调分支", "交点唯一性"]), ko: Object.freeze(["절댓값 조각함수", "단조 구간", "교점의 유일성"]), en: Object.freeze(["piecewise absolute-value functions", "monotone arcs", "intersection uniqueness"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把绝对值合成函数 φ(w)=4||w−½|−¼|。在 0、¼、½、¾、1 处，函数值依次为 1、0、1、0、1，所以有四个单调区间。",
          "合成 φ 后，正弦图像跨越 16 条竖条，余弦图像跨越 24 条横条。两段曲线在区间两端的上下顺序相反，必相交。边界只有交点 (1,1)，其余格的交点都在内部。",
          "在 0≤p<q≤π/2 内用正弦差公式，并用区间 [0,π/4] 的弦给出正弦的下界。由 φ 的定义，w≤(3+φ(w))/4，因此得到第二个不等式。",
          "在同一格的两个交点中取较小的 1−x 为 u，较小的 1−y 为 v。对两条曲线分别用上一步的不等式，比较坐标差。两式相乘得 192√(uv)≤1。",
          "正弦和余弦的变化量给出 v≤8πu、u≤12πv。在最后一条竖条以外 u>1/(8π)，在最后一条横条以外 v>1/(6π)。任一情形都推出 192√(uv)>1，因此只有一个交点。",
          "在右上角的一格，令 u=1−x、v=1−y。在这一段去掉绝对值，第一个方程给出 u=U(v)，第二个方程给出 u=W(v)。",
          "δ 是从 v₁ 到 v₂ 的相对增幅。由前一步给出的 v 上界，两个正弦自变量的余弦均大于 0.9。正弦差的下界给出板书的两个比值，因而 W/U 严格递增。",
          "v=0 时两函数值都为 0。接近 0 时，W 按 v² 的量级增长，U 按 v 的量级增长，所以 W/U<1。另一端 W=1>U，故恰有一个正的交点。",
          "其余 16×24−1=383 格各有一个交点，角落的一格有两个。交点总数是 385。"
        ]),
        ko: Object.freeze([
          "두 절댓값을 하나의 함수 φ(w)=4||w−½|−¼|로 묶습니다. 0, ¼, ½, ¾, 1에서 함수값은 1, 0, 1, 0, 1이므로 단조 구간이 네 개입니다.",
          "φ를 합성하면 세로 구간은 16개, 가로 구간은 24개입니다. 양 끝에서 두 그래프의 위아래가 바뀝니다. 경계의 교점은 (1,1)뿐이므로 나머지 칸에서는 내부에서 만납니다.",
          "사인 차 공식에 0≤p<q≤π/2를 넣습니다. 작은 각의 사인값을 현으로 아래에서 잡으면 첫 부등식이 나옵니다. φ(w)의 정의에서 w≤(3+φ(w))/4이므로 둘째 부등식을 얻습니다.",
          "같은 칸의 두 교점에서 1−x의 작은 값을 u, 1−y의 작은 값을 v라 합니다. 앞의 두 부등식을 각 그래프에 적용하면 판서처럼 두 좌표 차의 범위가 생깁니다. 곱하면 192√(uv)≤1입니다.",
          "사인과 코사인의 변화량을 제한하면 v≤8πu, u≤12πv입니다. 마지막 세로 구간 밖에서는 u>1/(8π), 마지막 가로 구간 밖에서는 v>1/(6π)입니다. 어느 경우든 192√(uv)>1이므로 두 교점이 불가능합니다.",
          "마지막 칸에서는 u=1−x, v=1−y로 둡니다. 이 구간의 절댓값을 풀면 첫 식은 u=U(v), 둘째 식은 u=W(v)입니다. 판서에서 두 식을 확인합니다.",
          "δ는 v₁에서 v₂로 변할 때의 상대 증가량입니다. 앞 단계의 상한에서는 두 사인 식에 쓰는 각의 코사인이 모두 0.9보다 큽니다. 사인 차의 하한으로 두 비를 비교하면 W/U는 증가합니다.",
          "v=0에서는 두 값이 0입니다. 0에 가까운 양의 v에서는 W가 v²의 크기, U가 v의 크기라서 W/U<1입니다. 구간 끝에서는 W=1>U입니다. 비율이 증가하므로 양의 교점은 한 개입니다.",
          "마지막 칸 밖의 16×24−1=383개 칸에서 하나씩, 마지막 칸에서 두 개가 나옵니다. 교점은 모두 385개입니다."
        ]),
        en: Object.freeze([
          "Combine the absolute values into φ(w)=4||w−½|−¼|. At 0, ¼, ½, ¾ and 1 the values are 1, 0, 1, 0 and 1. The graph has four monotone intervals.",
          "Applying φ to the sine and cosine gives 16 vertical and 24 horizontal strips. At each pair of ends the curves reverse order. Only (1,1) lies on the boundary, so all other crossings are interior.",
          "Use the sine difference identity for 0≤p<q≤π/2. Bound sine below by its chord on [0,π/4]. Also w≤(3+φ(w))/4 by the definition of φ, giving the second inequality.",
          "At two crossings in the same cell let u be the smaller 1−x and v the smaller 1−y. Apply the two bounds to each graph to compare coordinate differences. Multiplying gives 192√(uv)≤1.",
          "The sine and cosine bounds give v≤8πu and u≤12πv. Outside the final vertical strip u>1/(8π), or outside the final horizontal strip v>1/(6π). Either case forces 192√(uv)>1, so there is just one crossing.",
          "In the corner cell put u=1−x and v=1−y. Expanding the absolute values there gives u=U(v) from the first equation and u=W(v) from the second, as shown.",
          "Let δ be the relative increase from v₁ to v₂. Under the bound on v, both sine arguments have cosine above 0.9. The sine difference bound gives the displayed ratios, so W/U increases strictly.",
          "At v=0 both curves vanish. Near zero W grows quadratically and U linearly, so W/U<1. At the other end W=1>U. Strict increase gives exactly one positive crossing.",
          "There is one crossing in each of the 16×24−1=383 other cells and two in the corner cell. The total is 385."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|13": Object.freeze({
      year: 2024, form: "I", question: 13, answer: "110",
      domainByLocale: Object.freeze({ "zh-Hans": "同余与乘法阶", ko: "합동식과 곱셈 위수", en: "Congruences and multiplicative order" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模素数乘法阶", "最小素数", "模p²提升"]), ko: Object.freeze(["소수 법에서의 곱셈 위수", "최소 소수", "법 p²로 해 올리기"]), en: Object.freeze(["multiplicative order modulo a prime", "least prime", "lifting roots modulo p²"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "四次方除以 4 的余数是 0 或 1，所以 p=2 不成立。对奇素数 p，有 n⁴≡−1、n⁸≡1。因此 n 的乘法阶是 8，且 8 整除 p−1。最小的候选素数是 17。",
          "模 17 时，2⁴≡−1，且 8²≡−4，所以 8⁴≡−1。改变符号不会改变四次方，四个根是 ±2 和 ±8。",
          "把候选数写成 a+17t。用二项式定理展开后，去掉 17² 的倍数项，留下 a⁴+1+68a³t。再除以 17，得到关于 t 的一次同余式。",
          "a=2 时 t≡9，得到 155。a=8 时 t≡6，得到 110。取相反数再化成正余数，得到 134 和 179。每个根只有一个提升结果，所以 p=17 可行，最小的解是 110。"
        ]),
        ko: Object.freeze([
          "p=2이면 네제곱을 4로 나눈 나머지는 0 또는 1이라서 n⁴+1이 4의 배수가 될 수 없습니다. 홀수 소수 p에서는 n⁴≡−1, n⁸≡1입니다. n의 곱셈 위수가 8이므로 8은 p−1의 약수입니다. 첫 후보는 17입니다.",
          "17로 나누면 2⁴≡−1이고 8²≡−4여서 8⁴≡−1입니다. 부호를 바꿔도 네제곱이 같으므로 네 근은 ±2, ±8입니다.",
          "17로 나눈 나머지가 a인 수를 a+17t로 씁니다. 이항정리에서 17²의 배수인 항을 빼면 a⁴+1+68a³t가 남습니다. 17로 나누면 t에 대한 일차 합동식이 됩니다.",
          "a=2이면 t≡9, a=8이면 t≡6이어서 155와 110을 얻습니다. 부호를 바꾼 134와 179도 해입니다. 각 a에서 t가 하나씩 정해지므로 17이 가능하며 가장 작은 해는 110입니다."
        ]),
        en: Object.freeze([
          "A fourth power is 0 or 1 modulo 4, so p=2 fails. For odd p, n⁴≡−1 and n⁸≡1. Thus n has order 8, which divides p−1. The first prime candidate is 17.",
          "Modulo 17, 2⁴≡−1 and 8²≡−4, so 8⁴≡−1. Negation preserves the fourth power. The four roots are ±2 and ±8.",
          "Write a candidate as a+17t. In the binomial expansion, discard the multiples of 17². The remainder is a⁴+1+68a³t. Dividing by 17 gives a linear congruence for t.",
          "For a=2 we get t≡9 and the lift 155. For a=8 we get t≡6 and the lift 110. Their negatives give 134 and 179. Each root gives one lift, so p=17 works and the least solution is 110."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|14": Object.freeze({
      year: 2024, form: "I", question: 14, answer: "104",
      domainByLocale: Object.freeze({ "zh-Hans": "空间几何与体积", ko: "입체기하와 부피", en: "Solid geometry and volume" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["长方体交替的四个顶点", "对称", "点到平面的距离"]), ko: Object.freeze(["직육면체의 번갈아 놓인 꼭짓점", "대칭", "점과 평면 사이의 거리"]), en: Object.freeze(["alternate vertices of a rectangular box", "symmetry", "point-to-plane distance"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把四面体的四个顶点放在长方体交替的四个顶点上。三个面的对角线平方给出 a²+b²=41、a²+c²=80、b²+c²=89，棱长分别是 4、5、8。",
          "对三个中间平面中的任意两个分别作对称，四个面会互换，而长方体中心不动。因此中心 I=(2, 5/2, 4) 到四个面的距离相等。",
          "面 BCD 的方程是 10x+8y+5z=80。从 I 向该面作垂线，垂足为 F。IF 与法向量 (10, 8, 5) 平行。",
          "把 I 代入平面方程左边得到 60。把它与 80 的差 20 除以法向量的长度 √189。距离为 20√21/63，所求的和为 104。"
        ]),
        ko: Object.freeze([
          "사면체의 네 꼭짓점을 직육면체의 꼭짓점에 하나씩 건너 놓습니다. 직육면체의 세 면 대각선 제곱을 비교하면 a²+b²=41, a²+c²=80, b²+c²=89입니다. 변의 길이는 4, 5, 8입니다.",
          "세 좌표 중 두 좌표를 각각 가운데에서 반사하면 사면체의 네 면이 서로 바뀝니다. 직육면체의 중심은 그대로이므로 중심 I=(2, 5/2, 4)는 네 면에서 같은 거리에 있습니다.",
          "A의 맞은편 면 BCD는 10x+8y+5z=80입니다. I에서 이 면에 수선을 내려 수선의 발 F를 잡습니다. IF의 방향은 면의 법선벡터 (10, 8, 5)와 나란합니다.",
          "I를 면의 좌변에 넣으면 60입니다. 80과의 차 20을 법선벡터의 길이 √189로 나눕니다. 거리는 20√21/63이고 합은 104입니다."
        ]),
        en: Object.freeze([
          "Place the vertices at alternate corners of a rectangular box. The squared face diagonals give a²+b²=41, a²+c²=80 and b²+c²=89. The side lengths are 4, 5 and 8.",
          "Reflecting in two of the three midplanes permutes the four faces and fixes the box centre. Thus the centre I=(2, 5/2, 4) is equidistant from all four faces.",
          "Face BCD has equation 10x+8y+5z=80. The perpendicular IF from I to the face is parallel to its normal vector (10, 8, 5).",
          "Substituting I gives 60 on the left. Divide the difference from 80 by the normal length √189. The distance is 20√21/63, so the sum is 104."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|I|15": Object.freeze({
      year: 2024, form: "I", question: 15, answer: "721",
      domainByLocale: Object.freeze({ "zh-Hans": "代数最优化", ko: "대수적 최적화", en: "Algebraic optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["韦达关系", "长方体空间对角线", "极值时的重根"]), ko: Object.freeze(["비에타 관계", "직육면체의 공간 대각선", "극값에서의 중근"]), en: Object.freeze(["Vieta relations", "box space diagonals", "repeated roots at an extremum"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "由表面积和体积得到 ab+bc+ca=27、abc=23。包住一个长方体的最小球以一对相对顶点之间的体对角线 D 为直径。",
          "由 bc≤27 得 a≥23/27。又有 27≥a(b+c)≥2√(23a)，所以 a≤729/92。三条棱长都在同一闭区间内，且约束连续，因此最大值存在。",
          "记 s=a+b+c，则 D²=s²−54，所以要使 s 最大。三条棱长是方程 t³−st²+27t−23=0 的正根。",
          "若三个根互不相同，稍微增大 s 后，多项式在每个根附近仍变号，因此仍有三个正根。取到最大值时，两条棱一定等长。令 b=c，消去 a 得 (b−2)(b²+2b−23)=0。",
          "当 b=2 时，a=23/4，s=39/4。另一个正根 b=2√6−1 满足 b<4、b²>15，因此 s=2b+23/b²<143/15<39/4。",
          "D² 的最大值为 (39/4)²−54=657/16。半径是直径的一半，所以 r²=657/64，分子与分母的和为 721。"
        ]),
        ko: Object.freeze([
          "겉넓이와 부피에서 ab+bc+ca=27, abc=23입니다. 직육면체를 담는 가장 작은 구의 지름은 서로 마주 보는 두 꼭짓점 사이의 공간대각선 D입니다.",
          "bc≤27이므로 a≥23/27입니다. 또 27≥a(b+c)≥2√(23a)이므로 a≤729/92입니다. 세 변 모두 같은 범위에 있고 조건식은 연속이므로 최댓값이 존재합니다.",
          "s=a+b+c라고 쓰면 D²=s²−54이므로 s를 최대화합니다. 세 변의 길이 a, b, c는 t³−st²+27t−23=0의 양의 근입니다.",
          "세 근이 모두 다르면 s를 조금 늘려도 각 근 주변에서 다항식의 부호가 바뀌어 양의 근 세 개가 남습니다. 따라서 최대일 때에는 두 변이 같습니다. b=c로 놓고 a를 없애면 (b−2)(b²+2b−23)=0입니다.",
          "b=2이면 a=23/4이고 s=39/4입니다. 다른 양의 해 b=2√6−1에서는 b<4, b²>15라서 s=2b+23/b²<143/15<39/4입니다.",
          "가장 긴 공간대각선의 제곱은 (39/4)²−54=657/16입니다. 반지름은 지름의 절반이므로 r²=657/64입니다. 분자와 분모의 합은 721입니다."
        ]),
        en: Object.freeze([
          "Surface area and volume give ab+bc+ca=27 and abc=23. The smallest sphere around a box has the space diagonal D between opposite vertices as its diameter.",
          "Since bc≤27, we have a≥23/27. Also 27≥a(b+c)≥2√(23a), so a≤729/92. The same closed bounds apply to b and c. The constraints are continuous, so a maximum exists.",
          "Write s=a+b+c. Then D²=s²−54, so maximise s. The three lengths are positive roots of t³−st²+27t−23=0.",
          "If the roots are distinct, a small increase of s preserves a sign change near each root and hence three positive roots. At the maximum two lengths coincide. Set b=c and eliminate a to get (b−2)(b²+2b−23)=0.",
          "For b=2, a=23/4 and s=39/4. For b=2√6−1, use b<4 and b²>15. Then s=2b+23/b²<143/15<39/4.",
          "The largest D² is (39/4)²−54=657/16. The radius is half the diameter, so r²=657/64. The numerator and denominator sum to 721."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2024|II|1": Object.freeze({
      year: 2024, form: "II", question: 1, answer: "73",
      domainByLocale: Object.freeze({ "zh-Hans": "集合计数与容斥", ko: "집합 세기와 포함배제", en: "Set counting and inclusion-exclusion" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["多重计数", "所有权总数", "四集合交集"]), ko: Object.freeze(["중복해서 세기", "소유 항목 수의 합", "네 집합의 교집합"]), en: Object.freeze(["overcounting", "total item ownerships", "intersection of four sets"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "将四种物品的拥有者人数相加得到 2024。若一人拥有多种物品，就按每种物品各计一次。",
          "每个人都有糖果，先将 900 人各计一次。余下 1124 次来自拥有两种、三种或四种物品的人，分别每人多计 1、2 或 3 次。",
          "设四种物品都有的人数是 n，则 437+2×234+3n=1124。因此 3n=219，n=73。"
        ]),
        ko: Object.freeze([
          "각 물건을 가진 사람 수를 더하면 2024입니다. 여러 가지를 가진 사람은 물건 하나마다 한 번씩 셌습니다.",
          "모두가 사탕을 가지므로 900명을 한 번씩 먼저 셉니다. 남은 1124는 두 가지를 가진 사람마다 1번, 세 가지마다 2번, 네 가지마다 3번 센 횟수입니다.",
          "네 가지를 모두 가진 사람을 n명이라 하면 437+2×234+3n=1124입니다. 따라서 3n=219이고 n=73입니다."
        ]),
        en: Object.freeze([
          "Adding the owner counts gives 2024. A resident who owns several items is counted once for each of those items.",
          "Everyone owns candy, so count each of the 900 residents once first. The 1124 remaining counts give one extra for two items, two for three, and three for four.",
          "Let n be the number owning all four items. Then 437+2×234+3n=1124. Thus 3n=219 and n=73."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|2": Object.freeze({
      year: 2024, form: "II", question: 2, answer: "236",
      domainByLocale: Object.freeze({ "zh-Hans": "统计量与分类讨论", ko: "통계량과 경우 나누기", en: "Statistics and casework" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["众数", "偶数项中位数", "正整数分拆"]), ko: Object.freeze(["최빈값", "짝수 개 자료의 중앙값", "양의 정수 분할"]), en: Object.freeze(["mode", "median of an even-length list", "positive integer partitions"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "若项数为奇数，中位数就是正中间的一项。因为中位数不在数列中，所以项数必为偶数。",
          "若有三个 9，其他项的和是 3。只剩一个 3 时，中位数是 9。若有三个 1，就没有唯一的众数。这两种情况都不符合条件。",
          "若有两个 9，其他各项互不相同且和为 12。若另外有四项，两种可能数列的中间两项之和都是 9，所以中位数不是整数。",
          "若另外只有两项，两项和为 12。较大的一项 b 必须大于 6 且小于 9。只有 b=7 才使 (b+9)/2 为整数。",
          "数列为 5、7、9、9。各项平方之和是 236。"
        ]),
        ko: Object.freeze([
          "개수가 홀수라면 중앙값은 목록의 가운데 수입니다. 중앙값이 목록에 없으므로 개수는 짝수입니다.",
          "9가 세 번 나오면 남은 수의 합은 3입니다. 나머지가 3 하나면 중앙값이 9이고, 1이 세 개면 최빈값이 두 개이므로 둘 다 조건에 맞지 않습니다.",
          "9가 두 번 나오면 다른 수들은 서로 다르고 합이 12입니다. 다른 수가 네 개라면 가능한 두 목록 모두 가운데 두 수의 합이 9라 중앙값이 정수가 아닙니다.",
          "다른 수가 두 개라면 합이 12입니다. 큰 수 b는 6보다 크고 9보다 작습니다. (b+9)/2가 정수가 되는 값은 b=7입니다.",
          "따라서 목록은 5, 7, 9, 9입니다. 각 수를 제곱해 더하면 236입니다."
        ]),
        en: Object.freeze([
          "An odd-length list has its middle entry as the median. Since the median is absent, the list has an even number of entries.",
          "With three nines the other entries sum to 3. The list either has median 9 or contains three ones, tying 9 for the mode. Both cases fail.",
          "With two nines the distinct other values sum to 12. If there are four, either possible list has middle entries summing to 9, so the median is not an integer.",
          "If there are two other entries their sum is 12. The larger b must lie strictly between 6 and 9. Only b=7 makes (b+9)/2 an integer.",
          "The list is 5, 7, 9, 9. Its squared entries add to 236."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|3": Object.freeze({
      year: 2024, form: "II", question: 3, answer: "45",
      domainByLocale: Object.freeze({ "zh-Hans": "数位与计数", ko: "자릿값과 경우의 수", en: "Place value and counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["数位和", "进位", "非负整数解计数"]), ko: Object.freeze(["각 자리의 합", "올림", "음이 아닌 정수해 세기"]), en: Object.freeze(["digit sums", "carrying", "counting nonnegative integer solutions"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "两个个位数字之和最多为 18。末位是 9，所以和只能是 9，不进位。对十位和百位同理。",
          "设上排数字和为 S，则下排数字和是 27−S。每个竖读的数以上方数字作十位，所以 10S+(27−S)=99。",
          "由此 S=8。用两根隔板把八个点分成三组。空组代表数字 0。",
          "从十个位置中选两个放隔板。上排一旦确定，下排也确定，所以共有 45 种填法。"
        ]),
        ko: Object.freeze([
          "일의 자리 숫자 두 개의 합은 18 이하이고 끝자리가 9이므로 합은 9입니다. 올림이 없어 십의 자리와 백의 자리에도 같은 이유를 적용합니다.",
          "윗줄의 숫자 합을 S라 하면 아랫줄의 합은 27−S입니다. 세로로 읽은 수에는 윗줄이 십의 자리에 들어가므로 10S+(27−S)=99입니다.",
          "정리하면 S=8입니다. 윗줄의 세 숫자는 음이 아닌 세 수의 합이 8인 모든 경우입니다. 점 여덟 개를 막대 두 개로 나눕니다.",
          "점과 막대를 합친 열 자리에서 두 막대의 자리를 고릅니다. 윗줄이 정해지면 아랫줄도 정해지므로 배치는 45가지입니다."
        ]),
        en: Object.freeze([
          "The two units digits sum to at most 18, so a sum ending in 9 requires a total of 9 with no carry. Repeat for the tens and hundreds.",
          "Let S be the sum of the top digits. The bottom sum is 27−S. In each vertical number the top digit is the tens digit, so 10S+(27−S)=99.",
          "This gives S=8. Split eight counters into three groups using two bars. Empty groups represent zero digits.",
          "Choose two positions for the bars among ten positions. The top row determines the bottom row, so there are 45 valid grids."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|4": Object.freeze({
      year: 2024, form: "II", question: 4, answer: "33",
      domainByLocale: Object.freeze({ "zh-Hans": "对数方程组", ko: "로그 방정식의 연립", en: "Systems of logarithmic equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["换底", "线性方程组", "对数表达式"]), ko: Object.freeze(["밑 바꾸기", "일차 연립방정식", "로그식 변형"]), en: Object.freeze(["change of base", "linear systems", "logarithmic expressions"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令 a=log₂x、b=log₂y、c=log₂z。商的对数等于对数之差，因此得到三个一次等式。",
          "把三个等式相加，左边是 −(a+b+c)，右边是 13/12。",
          "第一个等式的左边可写成 2a−(a+b+c)。代入已知的和求 a。另两个式子同理。",
          "对数中的幂次变成系数，要求的是 |4a+3b+2c|。其值为 25/8，所以所求和是 33。"
        ]),
        ko: Object.freeze([
          "a=log₂x, b=log₂y, c=log₂z로 둡니다. 나눗셈의 로그는 빼기로 바뀌어 세 일차식이 됩니다.",
          "세 식을 더하면 왼쪽은 −(a+b+c)이고 오른쪽은 13/12입니다.",
          "첫 식의 왼쪽은 2a−(a+b+c)입니다. 여기에 a+b+c를 대입해 a를 구합니다. 나머지 두 식에도 같은 방법을 씁니다.",
          "거듭제곱의 로그에서 지수를 앞으로 내리면 구하려는 값은 |4a+3b+2c|입니다. 값은 25/8이므로 구하는 합은 33입니다."
        ]),
        en: Object.freeze([
          "Set a=log₂x, b=log₂y and c=log₂z. The logarithm of a quotient becomes a difference, giving three linear equations.",
          "Adding the three equations gives −(a+b+c) on the left and 13/12 on the right.",
          "The first left side equals 2a−(a+b+c). Substitute the known sum to find a. Repeat with the other two equations.",
          "The powers become coefficients inside |4a+3b+2c|. Its value is 25/8, so the requested sum is 33."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|5": Object.freeze({
      year: 2024, form: "II", question: 5, answer: "80",
      domainByLocale: Object.freeze({ "zh-Hans": "相似三角形", ko: "닮음 삼각형", en: "Similar triangles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["平行线", "相似比", "边长分割"]), ko: Object.freeze(["평행선", "닮음비", "변의 분할"]), en: Object.freeze(["parallel lines", "similarity ratios", "side decomposition"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "延长 AB、CD、EF 得到一个大三角形。六边形的对边平行，所以每个角落的小三角形都与大三角形相似。",
          "设六边形边长是 s。BC 与长度为 300 的边平行，所以该角落的相似比是 s/300。",
          "长为 200 的边由一条六边形边和两端的线段组成。两端的小三角形相似比分别是 s/240、s/300。",
          "把长度等式除以 200，得到 s(1/200+1/240+1/300)=1，因此 s=80。"
        ]),
        ko: Object.freeze([
          "AB, CD, EF를 연장해 삼각형을 만듭니다. 육각형에서 마주 보는 변들이 평행이므로 각 모서리에서 닮은 작은 삼각형이 생깁니다.",
          "한 변의 길이를 s라 합니다. BC가 길이 300인 변에 평행하므로, 이 모서리의 닮음비는 s/300입니다.",
          "길이가 200인 변은 육각형의 한 변과 양쪽 모서리 조각으로 나뉩니다. 두 조각의 닮음비는 각각 s/240과 s/300입니다.",
          "길이 식을 200으로 나누면 s(1/200+1/240+1/300)=1입니다. 따라서 s=80입니다."
        ]),
        en: Object.freeze([
          "Extend AB, CD and EF to form a triangle. Each corner triangle is similar to the large triangle because the hexagon has parallel opposite sides.",
          "Let s be the side length. BC is parallel to the side of length 300, so the scale factor at this corner is s/300.",
          "The side of length 200 contains one hexagon side and two corner pieces. Their corner scales are s/240 and s/300.",
          "Dividing the side equation by 200 gives s(1/200+1/240+1/300)=1. Hence s=80."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|6": Object.freeze({
      year: 2024, form: "II", question: 6, answer: "55",
      domainByLocale: Object.freeze({ "zh-Hans": "子集与二进制", ko: "부분집합과 이진법", en: "Subsets and binary representation" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["按最大元素分类", "幂集计数", "二进制展开"]), ko: Object.freeze(["최댓값 기준 분류", "멱집합의 원소 수", "이진 전개"]), en: Object.freeze(["grouping by maximum", "power set counts", "binary expansion"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "若 B 的最大元素是 a，集合里必须有 a。其余 a−1 个较小的正整数可选可不选，所以共有 2ᵃ⁻¹ 种。",
          "将不同最大元素对应的数目相加得 2024。把它写成二进制，就知道哪些 2 的幂出现了。",
          "若指数为 n 的位置是 1，则 2ⁿ=2ᵃ⁻¹，所以 n+1 是 A 的元素。",
          "A 的元素是 4、6、7、8、9、10、11。这些数的和是 55。"
        ]),
        ko: Object.freeze([
          "B의 최댓값이 a라면 a는 반드시 넣습니다. 나머지 a−1개 수는 넣거나 빼도 되므로 B는 2ᵃ⁻¹가지입니다.",
          "최댓값 a별 경우의 수를 더하면 2024입니다. 2024를 이진법으로 쓰면 그림처럼 1인 자리를 찾을 수 있습니다.",
          "이진법에서 1인 자리의 지수를 n이라 하면 2ⁿ=2ᵃ⁻¹이므로 A에는 n+1이 들어갑니다.",
          "A의 원소는 4, 6, 7, 8, 9, 10, 11입니다. 이들을 더하면 55입니다."
        ]),
        en: Object.freeze([
          "If the maximum of B is a, the set must contain a. Each of the a−1 smaller positive numbers can be included or left out, giving 2ᵃ⁻¹ choices.",
          "Adding the counts for the different maxima gives 2024. Its binary form shows which powers of two appear.",
          "A binary 1 at exponent n represents 2ⁿ=2ᵃ⁻¹, so n+1 belongs to A.",
          "The elements of A are 4, 6, 7, 8, 9, 10 and 11. They add to 55."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|7": Object.freeze({
      year: 2024, form: "II", question: 7, answer: "699",
      domainByLocale: Object.freeze({ "zh-Hans": "同余与数字", ko: "합동식과 자릿수", en: "Congruences and digits" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模运算", "数位替换", "最大值"]), ko: Object.freeze(["나머지 연산", "숫자 바꾸기", "최댓값"]), en: Object.freeze(["modular arithmetic", "digit replacement", "maximization"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 N 的四个数字记为 a,b,c,d。将一位改成 1 时，减去的数模 7 分别为 6(a−1)、2(b−1)、3(c−1) 或 d−1。",
          "相加四个改后的数，每个原数字出现三次，每一位还各有一个 1，共得 3N+1111。它是 7 的倍数，因此 N≡3 (mod 7)。",
          "每一位选符合余数条件的最大数字。十位可为 2 或 9，所以选 9，得到 N=5694。",
          "改出的四个数均为 7 的倍数。5694 除以 1000 的商是 5、余数是 694，和为 699。"
        ]),
        ko: Object.freeze([
          "N의 각 자리 숫자를 a,b,c,d라고 합니다. 한 자리를 1로 바꾸며 빼는 수의 나머지는 자리마다 6(a−1), 2(b−1), 3(c−1), d−1입니다.",
          "바꾼 수 네 개를 더하면 각 원래 숫자가 세 번씩 나오고 1111이 더해져 3N+1111입니다. 이 수는 7의 배수이므로 N을 7로 나눈 나머지는 3입니다.",
          "각 자리에 맞는 나머지에서 가장 큰 숫자를 고릅니다. 십의 자리는 2 또는 9 중 9를 써서 N=5694입니다.",
          "1694, 5194, 5614, 5691이 모두 7의 배수입니다. 5694를 1000으로 나눈 몫과 나머지의 합은 5+694=699입니다."
        ]),
        en: Object.freeze([
          "Write the digits as a,b,c,d. Replacing one digit by 1 subtracts an amount whose remainder modulo 7 is 6(a−1), 2(b−1), 3(c−1) or d−1.",
          "In the sum of the four replacements, each old digit contributes three times and each position contributes a 1 once. Thus 3N+1111 is divisible by 7, giving N≡3 (mod 7).",
          "Take the highest digit with the required remainder in each place. The tens digit can be 2 or 9, so choose 9 to obtain N=5694.",
          "The four replacements are all multiples of 7. Dividing 5694 by 1000 gives quotient 5 and remainder 694, whose sum is 699."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|8": Object.freeze({
      year: 2024, form: "II", question: 8, answer: "127",
      domainByLocale: Object.freeze({ "zh-Hans": "空间几何与相切", ko: "입체기하와 접선", en: "Solid geometry and tangency" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["环面截面", "球与圆的相切", "相似比"]), ko: Object.freeze(["토러스의 단면", "구와 원의 접함", "닮음비"]), en: Object.freeze(["torus cross-sections", "sphere-circle tangency", "similarity ratios"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "环面的接点法线位于经过该点及旋转轴的平面内。接点围成一整圈，因此球心 O 必须在旋转轴上。",
          "在截面里，小圆半径为 3。内切时 OC=11−3=8。接点到轴的距离是 C 到轴距离的 11/8 倍。",
          "外切时 OC=11+3=14。接点到轴的距离是 C 到轴距离的 11/14 倍。",
          "两个接触圆的半径分别是 33/4 和 33/7，差为 99/28，所以分子分母之和是 127。"
        ]),
        ko: Object.freeze([
          "원환면의 접점에서 법선은 접점과 회전축을 지나는 평면에 놓입니다. 접점들이 원을 이루므로 구의 중심 O는 회전축 위에 있습니다.",
          "축을 지나는 단면에서 작은 원의 반지름은 3입니다. 안쪽 접촉에서는 OC=11−3=8입니다. 접점이 축에서 떨어진 거리는 6의 11/8배입니다.",
          "바깥쪽 접촉에서는 OC=11+3=14입니다. 접점이 축에서 떨어진 거리는 6의 11/14배입니다.",
          "두 접촉 원의 반지름은 33/4와 33/7입니다. 차는 99/28이므로 분자와 분모의 합은 127입니다."
        ]),
        en: Object.freeze([
          "The normal at a torus contact point lies in a plane through that point and the axis. A full circle of contacts requires the sphere centre O to be on the axis.",
          "In the cross-section, the small circle has radius 3. With internal tangency OC=11−3=8. The contact point is 11/8 times as far from the axis as C is.",
          "With external tangency OC=11+3=14. The contact point is 11/14 times as far from the axis as C is.",
          "The contact radii are 33/4 and 33/7. Their difference is 99/28, so the numerator and denominator add to 127."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|9": Object.freeze({
      year: 2024, form: "II", question: 9, answer: "902",
      domainByLocale: Object.freeze({ "zh-Hans": "组合与极大配置", ko: "조합론과 극대 배치", en: "Combinatorics and maximal arrangements" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["为行和列指定颜色", "极大性", "乘法原理"]), ko: Object.freeze(["행·열 색 지정", "극대 조건", "곱의 법칙"]), en: Object.freeze(["row and column colors", "maximality", "multiplication principle"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "若有空行，就能再放一枚与所在列同色的棋子。空列同理。因此每一行、每一列都有一种颜色。",
          "行列颜色不同的格子不能放棋子。同色的格子必须放上一枚，否则还可以继续放。",
          "两种颜色都用到时，五行有 2⁵−2 种着色，五列也一样。独立选择后共有 900 种铺法。",
          "另有全白与全黑各一种。加上两色铺法，共有 902 种。"
        ]),
        ko: Object.freeze([
          "빈 행이 있다면 해당 열의 색에 맞는 칩을 더 놓을 수 있습니다. 열도 마찬가지이므로 모든 행과 열에 색이 정해집니다.",
          "행과 열의 색이 다른 칸에는 칩을 놓을 수 없고, 같은 칸은 비워 둘 수 없습니다. 따라서 칩의 배치는 행과 열의 색으로 정해집니다.",
          "두 색을 모두 쓰면 행 쪽의 색칠은 2⁵−2가지, 열 쪽도 같습니다. 서로 독립적으로 골라 900가지입니다.",
          "모두 흰색인 배치와 모두 검은색인 배치가 하나씩 있습니다. 두 색을 쓰는 배치와 합하면 902가지입니다."
        ]),
        en: Object.freeze([
          "An empty row allows another chip matching a column colour. The same holds for an empty column, so every row and column has a colour.",
          "A cell with different row and column colours must be empty. A cell with matching colours must contain a chip.",
          "To use both colours, each set of five rows or columns has 2⁵−2 choices. The two choices are independent, giving 900 placements.",
          "There is one all-white placement and one all-black placement. Adding these gives 902."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|10": Object.freeze({
      year: 2024, form: "II", question: 10, answer: "468",
      domainByLocale: Object.freeze({ "zh-Hans": "三角形的中心与三角法", ko: "삼각형의 중심과 삼각비", en: "Triangle centers and trigonometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["欧拉公式", "内切圆半径", "面积公式"]), ko: Object.freeze(["오일러 공식", "내접원 반지름", "넓이 공식"]), en: Object.freeze(["Euler's formula", "inradius", "area formulas"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "因为 IA 垂直于 OI，所以 IA²=R²−OI²。用内心与外心距离的欧拉公式，得到 IA²=2Rr=156。",
          "从 I 到 AB 的垂线长为 6，所以 sin²(A/2)=3/13。用倍角公式得 sin A=2√30/13。",
          "用正弦定理得 BC=2R sin A=4√30。A 到切点的切线段长为 r cot(A/2)=2√30，所以半周长为 6√30。",
          "三角形面积既可写成 rs，也可写成 (1/2)bc sin A。两式相等，得 AB×AC=468。"
        ]),
        ko: Object.freeze([
          "IA가 OI에 수직이므로 IA²=R²−OI²입니다. 내심과 외심 사이 거리에 관한 오일러 공식에서 IA²=2Rr=156을 얻습니다.",
          "I에서 변 AB로 내린 수선의 길이는 6입니다. 따라서 sin²(A/2)=3/13입니다. 두 배 각의 공식을 적용하면 sin A=2√30/13입니다.",
          "사인 법칙으로 BC=2R sin A=4√30입니다. A에서 접점까지의 거리 s−a는 r cot(A/2)=2√30이므로 반둘레는 6√30입니다.",
          "넓이는 rs이고, 두 변과 끼인각으로 쓰면 (1/2)bc sin A입니다. 두 식을 같게 두면 AB×AC=468입니다."
        ]),
        en: Object.freeze([
          "Since IA is perpendicular to OI, IA²=R²−OI². Euler’s formula for the distance between the centres gives IA²=2Rr=156.",
          "The perpendicular from I to AB has length 6, giving sin²(A/2)=3/13. The double-angle identity gives sin A=2√30/13.",
          "The sine rule gives BC=2R sin A=4√30. The tangent length from A is r cot(A/2)=2√30, so the semiperimeter is 6√30.",
          "The area equals rs and also (1/2)bc sin A. Set the expressions equal to obtain AB×AC=468."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|11": Object.freeze({
      year: 2024, form: "II", question: 11, answer: "601",
      domainByLocale: Object.freeze({ "zh-Hans": "对称多项式与整数计数", ko: "대칭 다항식과 정수해 세기", en: "Symmetric polynomials and integer counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["对称多项式", "因式分解", "容斥计数"]), ko: Object.freeze(["대칭 다항식", "인수분해", "포함배제 세기"]), en: Object.freeze(["symmetric polynomials", "factorization", "inclusion-exclusion counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令 q=ab+bc+ca，p=abc。左边六项相加是 (a+b+c)q−3p，所以 100q−p=2000000。",
          "展开 (100−a)(100−b)(100−c)，代入 a+b+c=300，得到 100q−p−2000000。乘积为零，至少一个数必须等于 100。",
          "若 a=100，则 b+c=200。b 从 0 到 200 有 201 种取法。固定 b 或 c 为 100 时也各有 201 种。",
          "只有 (100,100,100) 同时属于多个情况。它被计了三次，减去重复的两次得到 601。"
        ]),
        ko: Object.freeze([
          "q=ab+bc+ca, p=abc로 놓습니다. 왼쪽의 여섯 항은 (a+b+c)q−3p이므로 100q−p=2000000입니다.",
          "(100−a)(100−b)(100−c)를 전개한 뒤 a+b+c=300을 쓰면 100q−p−2000000입니다. 따라서 세 수 중 적어도 하나가 100입니다.",
          "a=100이면 b+c=200입니다. b를 0부터 200까지 골라 201가지입니다. b나 c가 100인 경우에도 각각 201가지입니다.",
          "세 경우가 겹치는 것은 (100,100,100)뿐입니다. 이 점을 세 번 셌으므로 두 번을 빼면 601가지입니다."
        ]),
        en: Object.freeze([
          "Set q=ab+bc+ca and p=abc. The six terms on the left total (a+b+c)q−3p, so 100q−p=2000000.",
          "Expanding (100−a)(100−b)(100−c) and using a+b+c=300 gives 100q−p−2000000. The product is zero, so at least one variable equals 100.",
          "If a=100, then b+c=200. Choose b from 0 to 200 for 201 triples. The same count holds when b=100 or c=100.",
          "Only (100,100,100) belongs to more than one case. It was counted three times, so subtract two to obtain 601."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|12": Object.freeze({
      year: 2024, form: "II", question: 12, answer: "23",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与不等式", ko: "좌표기하와 부등식", en: "Coordinate geometry and inequalities" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["截距式直线", "算术几何平均不等式", "等号条件"]), ko: Object.freeze(["절편형 직선", "산술·기하 평균 부등식", "등호 조건"]), en: Object.freeze(["intercept form of a line", "AM-GM inequality", "equality conditions"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "取截距点 (cos θ,0)、(0,sin θ)，两点距离为 1。线段 AB 对应 θ=60°。",
          "分别对含 x 的三项和含 y 的三项应用算术平均数与几何平均数不等式。等号要求 x=cos³θ、y=sin³θ。",
          "取 θ=60° 对应的点。在此点，截距式的左边至少为 1，且仅在 60° 时等于 1。因此它只在 AB 上。",
          "将 C 的两个坐标各自平方后相加，得 OC²=7/16，所以分子分母之和是 23。"
        ]),
        ko: Object.freeze([
          "축 위의 두 점을 (cos θ,0), (0,sin θ)로 놓으면 그 사이 선분의 길이는 1입니다. AB에 해당하는 각은 60°입니다.",
          "x에 관한 세 항, y에 관한 세 항에 각각 산술평균과 기하평균의 관계를 적용합니다. 등호는 x=cos³θ, y=sin³θ일 때 성립합니다.",
          "AB의 각 60°로 두 좌표를 정합니다. 그 점에서는 절편식의 왼쪽이 항상 1 이상이며, 60°일 때만 1이라 AB에만 놓입니다.",
          "C의 두 좌표를 제곱해 더하면 OC²=7/16입니다. 분자와 분모를 더하면 23입니다."
        ]),
        en: Object.freeze([
          "The intercepts (cos θ,0) and (0,sin θ) are one unit apart. Segment AB corresponds to θ=60°.",
          "Apply the arithmetic–geometric mean inequality separately to the three x terms and the three y terms. Equality requires x=cos³θ and y=sin³θ.",
          "Choose the point for θ=60°. The left side of the intercept equation is at least 1 there, with equality only at 60°. Hence only AB contains it.",
          "Add the squares of the coordinates to get OC²=7/16. The numerator and denominator add to 23."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|13": Object.freeze({
      year: 2024, form: "II", question: 13, answer: "321",
      domainByLocale: Object.freeze({ "zh-Hans": "单位根与多项式", ko: "단위원과 다항식", en: "Roots of unity and polynomials" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["单位根乘积", "多项式因式分解", "共轭复数"]), ko: Object.freeze(["단위원의 근의 곱", "다항식 인수분해", "켤레복소수"]), en: Object.freeze(["products over roots of unity", "polynomial factorization", "complex conjugates"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "因为 13 是质数，非 1 的十三次单位根 ω 的幂依次经过全部十三个单位根，各出现一次。",
          "以 1+i 和 1−i 为根分解 z²−2z+2。按同一个根 α 把因式归在一起，使用乘积恒等式得到 1−α¹³。",
          "因为 (1+i)²=2i，所以 (1+i)¹³=−64−64i。另一个幂是它的共轭复数。",
          "总乘积为 (65+64i)(65−64i)=8321，除以 1000 余 321。"
        ]),
        ko: Object.freeze([
          "13은 소수이므로 1이 아닌 13제곱근 ω의 거듭제곱은 단위원 위의 열세 근을 모두 한 번씩 지납니다.",
          "z²−2z+2를 근 1+i와 1−i로 인수분해합니다. 같은 근에 해당하는 인수끼리 모으면 1−α¹³을 적용할 수 있습니다.",
          "(1+i)²=2i이므로 (1+i)¹³=−64−64i입니다. 1−i의 거듭제곱은 그 켤레복소수입니다.",
          "전체 곱은 (65+64i)(65−64i)=8321입니다. 이를 1000으로 나눈 나머지는 321입니다."
        ]),
        en: Object.freeze([
          "Since 13 is prime, the powers of a nontrivial thirteenth root ω visit all thirteen roots exactly once.",
          "Factor z²−2z+2 using 1+i and 1−i. Regroup by either root α and use the product identity giving 1−α¹³.",
          "Since (1+i)²=2i, we get (1+i)¹³=−64−64i. The other power is its conjugate.",
          "The full product is (65+64i)(65−64i)=8321, whose remainder modulo 1000 is 321."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|14": Object.freeze({
      year: 2024, form: "II", question: 14, answer: "211",
      domainByLocale: Object.freeze({ "zh-Hans": "进位制与同余", ko: "진법과 합동식", en: "Number bases and congruences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["两位数的数位和", "互质相邻整数", "中国剩余定理"]), ko: Object.freeze(["두 자리 수의 자릿수 합", "서로소인 연속 정수", "중국인의 나머지 정리"]), en: Object.freeze(["digit sums of two-digit numbers", "coprime consecutive integers", "Chinese remainder theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设两个数字为 x、y，则 n=xb+y。记 s=x+y。由于 n=s²，得到 s(s−1)=x(b−1)。",
          "相邻的整数 s 与 s−1 互质。b−1 的每个质数幂只能整除其中一个。若有 k 个不同质因数，就有 2ᵏ 个余数类。",
          "由 2≤s≤b−1 只需除去 s=1。在该范围得出的 x=s(s−1)/(b−1)、y=s−x 都是有效数位。2ᵏ−1>10 要求 k≥4。",
          "含四个不同质因数的最小整数是 2×3×5×7=210，因此最小底数为 211。"
        ]),
        ko: Object.freeze([
          "두 숫자가 x,y이면 n=xb+y입니다. 자릿수 합을 s=x+y라 두면 n=s²이므로 s(s−1)=x(b−1)입니다.",
          "s와 s−1은 서로소입니다. b−1의 각 소수 거듭제곱은 둘 중 하나를 온전히 나눠야 합니다. 서로 다른 소수가 k개면 나머지의 조합은 2ᵏ가지입니다.",
          "s는 2 이상 b−1 이하이므로 s=1만 제외합니다. 이 범위에서는 x=s(s−1)/(b−1)과 y=s−x가 올바른 숫자입니다. 2ᵏ−1>10이면 k≥4입니다.",
          "서로 다른 소인수 네 개를 가지는 가장 작은 수는 2×3×5×7=210입니다. 따라서 가장 작은 밑 b는 211입니다."
        ]),
        en: Object.freeze([
          "For digits x,y write n=xb+y. Set s=x+y. Since n=s², we have s(s−1)=x(b−1).",
          "The consecutive integers s and s−1 are coprime. Each prime power in b−1 divides exactly one of them. With k distinct primes, this gives 2ᵏ residue classes.",
          "The range 2≤s≤b−1 omits only s=1. For this range the resulting x=s(s−1)/(b−1) and y=s−x are valid digits. Thus 2ᵏ−1>10 requires k≥4.",
          "The smallest integer with four distinct prime factors is 2×3×5×7=210. The smallest base is therefore 211."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|15": Object.freeze({
      year: 2024, form: "II", question: 15, answer: "315",
      domainByLocale: Object.freeze({ "zh-Hans": "正多边形与计数", ko: "정다각형과 경우의 수", en: "Regular polygons and counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["平行弦分类", "垂直方向", "线段内交点条件"]), ko: Object.freeze(["평행한 현 분류", "수직 방향", "선분 안의 교점 조건"]), en: Object.freeze(["families of parallel chords", "perpendicular directions", "intersection constraints on segments"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "边与对角线的相邻方向相差 15°。六组垂直方向中，三个组的每个方向有五条弦，另三个组的每个方向有六条。",
          "每个方向各选两条弦。设两组中离圆心较远的弦的距离分别是 D₁、D₂。四个顶点都在弦上当且仅当 D₁²+D₂²≤1。",
          "有五条弦时，含较远弦的选法有七种，只用较近弦的选法有三种。去除两个方向都选较远弦的组合，得 51 个。",
          "有六条弦时，按距离由近到远的选法数为 1、5、9。将表中符合四角条件的组合相加，得到 54 个。",
          "每类都有三组垂直方向，所以总数为 3×(51+54)=315。"
        ]),
        ko: Object.freeze([
          "정십이각형의 변과 대각선 방향은 15°씩 차이 납니다. 서로 수직인 여섯 방향 쌍 중 방향마다 현이 다섯 개인 경우와 여섯 개인 경우가 각각 세 쌍입니다.",
          "각 방향에서 두 현을 고르고, 중심에서 더 먼 현까지의 거리를 D₁, D₂라 합니다. 네 꼭짓점이 모두 현 위에 있으려면 D₁²+D₂²≤1이어야 합니다.",
          "현이 다섯 개일 때 먼 현을 포함하는 선택은 일곱 가지, 가까운 현만 고르는 선택은 세 가지입니다. 양쪽 모두 먼 경우를 빼면 51가지입니다.",
          "현이 여섯 개일 때 거리에 따른 선택 수는 가까운 것부터 1, 5, 9입니다. 그림의 표에서 네 꼭짓점이 현 위에 있는 조합만 더하면 54가지입니다.",
          "각 종류의 방향 쌍이 세 개씩이므로 전체는 3×(51+54)=315입니다."
        ]),
        en: Object.freeze([
          "Successive side and diagonal directions differ by 15°. Of the six perpendicular direction pairs, three have five chords per direction and three have six.",
          "Choose two chords in each direction. Let D₁ and D₂ be the larger distances from the centre in each pair. The four corners fit exactly when D₁²+D₂²≤1.",
          "With five chords, seven pairs include a far chord and three use only near chords. Exclude far pairs in both directions. There are 51 rectangles.",
          "With six chords, the pair counts are 1, 5 and 9 in increasing distance order. Summing the compatible entries in the table gives 54.",
          "Each family occurs for three perpendicular direction pairs, giving 3×(51+54)=315."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|1": Object.freeze({
      year: 2023, form: "I", question: 1, answer: "191",
      domainByLocale: Object.freeze({ "zh-Hans": "组合概率", ko: "조합 확률", en: "Combinatorial probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["直径对称位置", "等可能位置集合", "组合计数"]), ko: Object.freeze(["지름 반대편 위치", "동일한 확률의 위치 집합", "조합 세기"]), en: Object.freeze(["antipodal positions", "equally likely position sets", "combinatorial counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "14 个位置组成七对相对的位置。只需确定五位男士的位置，共有 2002 种等可能的选法。",
          "每对位置最多有一位男士。从七对中选出五对，再从每对中选一个位置，有 21×32=672 种。",
          "概率为 672/2002=48/143，最简分数的分子与分母之和是 191。"
        ]),
        ko: Object.freeze([
          "14자리를 마주 보는 일곱 쌍으로 나눕니다. 남자 다섯 명의 자리만 정하면 전체 경우는 14자리 중 다섯 자리를 고르는 2002가지입니다.",
          "한 쌍에 남자가 두 명 앉을 수 없습니다. 일곱 쌍 중 다섯 쌍을 고르고, 각 쌍에서 한 자리씩 고르면 21×32=672가지입니다.",
          "확률은 672/2002=48/143입니다. 기약분수의 분자와 분모의 합은 191입니다."
        ]),
        en: Object.freeze([
          "The 14 positions form seven opposite pairs. Only the five positions occupied by men matter, with 2002 equally likely choices.",
          "Each pair may contain at most one man. Choose five pairs, then one position in each. This gives 21×32=672 choices.",
          "The probability is 672/2002=48/143. The numerator and denominator sum to 191."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|2": Object.freeze({
      year: 2023, form: "I", question: 2, answer: "881",
      domainByLocale: Object.freeze({ "zh-Hans": "对数方程", ko: "로그 방정식", en: "Logarithmic equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["换底", "对数的幂法则", "排除退化解"]), ko: Object.freeze(["밑 바꾸기", "로그의 지수 성질", "퇴화해 배제"]), en: Object.freeze(["change of base", "logarithm power rule", "rejecting a degenerate solution"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 x=logᵦ n。第一个方程化成 √x=x/2，其中 x≥0。两边平方，得 x=0 或 x=4。",
          "第二个方程是 bx=1+x。x=0 会得到 0=1，所以舍去。代入 x=4，得 b=5/4。",
          "由对数定义得到 n=b⁴=625/256。分子与分母的和是 881。"
        ]),
        ko: Object.freeze([
          "x=logᵦ n이라 놓으면 첫 식은 √x=x/2입니다. x는 0 이상이고, 두 변을 제곱하면 x=0 또는 x=4입니다.",
          "둘째 식은 bx=1+x입니다. x=0은 0=1이 되어 불가능합니다. x=4를 대입하면 b=5/4입니다.",
          "로그의 정의로 n=b⁴=625/256입니다. 분자와 분모의 합은 881입니다."
        ]),
        en: Object.freeze([
          "Let x=logᵦ n. The first equation becomes √x=x/2, with x≥0. Squaring gives x=0 or x=4.",
          "The second equation is bx=1+x. The candidate x=0 is impossible. Setting x=4 gives b=5/4.",
          "Recover n=b⁴=625/256. The numerator and denominator sum to 881."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|3": Object.freeze({
      year: 2023, form: "I", question: 3, answer: "607",
      domainByLocale: Object.freeze({ "zh-Hans": "交点计数", ko: "교점 세기", en: "Intersection counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["直线对", "多重交点", "双重计数"]), ko: Object.freeze(["두 직선의 쌍", "다중 교점", "이중 세기"]), en: Object.freeze(["pairs of lines", "multiple intersections", "double counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "没有两条直线平行，所以每对直线恰好相交一次。共有 780 对直线。",
          "若 k 条直线共点，这个交点对应 C(k,2) 对直线。题目给出的多线交点共对应 173 对。",
          "剩下的每对直线对应一个恰有两条直线相交的点，所以有 780−173=607 个。"
        ]),
        ko: Object.freeze([
          "평행한 직선이 없으므로 직선 두 개를 고르면 반드시 한 점에서 만납니다. 40개 중 두 개를 고르는 방법은 780가지입니다.",
          "한 점에 직선이 k개 모이면 그 점은 C(k,2)쌍을 차지합니다. 주어진 다중 교점이 차지하는 직선 쌍은 모두 173쌍입니다.",
          "남은 직선 쌍은 한 쌍마다 두 직선만 만나는 한 점을 만듭니다. 780−173=607개입니다."
        ]),
        en: Object.freeze([
          "No lines are parallel, so each pair meets once. There are 780 pairs of lines.",
          "If k lines meet at a point, that point uses C(k,2) pairs. The listed multiple intersections account for 173 pairs.",
          "Each remaining pair contributes one point where exactly two lines meet. There are 780−173=607 such points."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|4": Object.freeze({
      year: 2023, form: "I", question: 4, answer: "12",
      domainByLocale: Object.freeze({ "zh-Hans": "质因数与完全平方数", ko: "소인수와 완전제곱수", en: "Prime factors and perfect squares" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["阶乘的质因数分解", "指数奇偶性", "乘积求和"]), ko: Object.freeze(["계승의 소인수분해", "지수의 홀짝", "곱의 합"]), en: Object.freeze(["prime factorization of a factorial", "parity of exponents", "factored sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 13! 分解质因数并记录指数。2 的指数是 6+3+1=10，3 的指数是 4+1=5。",
          "13!/m 中各质因数的指数都要是偶数。因此 m 的相应指数与 13! 中的指数奇偶性相同，且不会超过它。",
          "各质因数的指数可以独立选取。先分别求出允许的幂之和，再把这些和相乘。",
          "把 1365、273、26、1001 分解质因数，合并同底数的幂，得到 2·3²·5·7³·11·13⁴。指数和是 12。"
        ]),
        ko: Object.freeze([
          "13!에 들어 있는 소인수의 지수를 표에 정리합니다. 2의 지수는 6+3+1=10이고, 3의 지수는 4+1=5입니다.",
          "13!/m의 모든 지수가 짝수여야 합니다. 따라서 m의 지수는 13!의 각 지수를 넘지 않으면서 홀짝이 같아야 합니다.",
          "각 소인수의 지수를 독립적으로 고를 수 있습니다. 허용된 거듭제곱을 각각 더한 뒤 곱하면 모든 m의 합이 됩니다.",
          "1365, 273, 26, 1001을 각각 소인수분해한 뒤 같은 소수의 지수를 더합니다. 합은 2·3²·5·7³·11·13⁴이고, 지수의 합은 12입니다."
        ]),
        en: Object.freeze([
          "Factor 13! and record its prime exponents. The exponent of 2 is 6+3+1=10, and that of 3 is 4+1=5.",
          "Every exponent in 13!/m must be even. Each exponent of m must therefore have the same parity as in 13! and be no larger.",
          "The choices for the primes are independent. Add the allowed powers of each prime and multiply those sums.",
          "Factor 1365, 273, 26 and 1001. The resulting product is 2·3²·5·7³·11·13⁴, with exponent sum 12."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|5": Object.freeze({
      year: 2023, form: "I", question: 5, answer: "106",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与三角恒等式", ko: "원과 삼각 항등식", en: "Circles and trigonometric identities" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆周角坐标", "距离乘积", "勾股恒等式"]), ko: Object.freeze(["원 위 점의 좌표", "거리의 곱", "피타고라스 항등식"]), en: Object.freeze(["coordinates on a circle", "products of distances", "Pythagorean identity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设外接圆半径为 R，把四个顶点放在坐标轴上。点 P 的坐标为 (R cos θ,R sin θ)。",
          "用距离公式得到 PA²=2R²(1−cos θ)、PC²=2R²(1+cos θ)。把乘积开平方，得 PA·PC=2R²|sin θ|。另一对距离同理。",
          "把给出的乘积 56、90 分别平方再相加。由 sin²θ+cos²θ=1 得 (2R²)²=11236，所以 2R²=106。",
          "两条对角线的长度都是 2R，面积等于对角线平方的一半，即 106。"
        ]),
        ko: Object.freeze([
          "외접원의 반지름을 R이라 두고 네 꼭짓점을 좌표축에 놓습니다. 점 P는 (R cos θ, R sin θ)입니다.",
          "거리 공식을 쓰면 PA²=2R²(1−cos θ), PC²=2R²(1+cos θ)입니다. 곱의 제곱근을 취하면 PA·PC=2R²|sin θ|이고, 다른 쌍도 같은 방법으로 구합니다.",
          "두 곱 56, 90을 제곱해 더합니다. sin²θ+cos²θ=1이므로 (2R²)²=11236, 즉 2R²=106입니다.",
          "정사각형의 두 대각선 길이는 모두 2R입니다. 대각선 길이의 제곱을 2로 나누면 넓이는 106입니다."
        ]),
        en: Object.freeze([
          "Let R be the radius and put the vertices on the coordinate axes. Then P=(R cos θ,R sin θ).",
          "The distance formula gives PA²=2R²(1−cos θ) and PC²=2R²(1+cos θ). Taking the square root of their product gives PA·PC=2R²|sin θ|. Handle the other pair likewise.",
          "Square and add the given products 56 and 90. Since sin²θ+cos²θ=1, we get (2R²)²=11236 and 2R²=106.",
          "Both diagonals have length 2R. The area is half the square of a diagonal, giving 106."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|6": Object.freeze({
      year: 2023, form: "I", question: 6, answer: "51",
      domainByLocale: Object.freeze({ "zh-Hans": "期望值与动态规划", ko: "기댓값과 동적 계획법", en: "Expected value and dynamic programming" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["最优猜测", "条件期望", "状态递推"]), ko: Object.freeze(["최적 추측", "조건부 기댓값", "상태 점화식"]), en: Object.freeze(["optimal guessing", "conditional expectation", "state recurrence"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "猜剩余张数较多的颜色，这一次猜中的概率最大。猜哪种颜色都不影响纸牌出现的顺序。",
          "设 E(r,b) 为剩 r 张红牌、b 张黑牌时的期望得分。把本次猜中的概率与两个后续状态按各自概率加权后的期望相加。",
          "只剩一种颜色时，可以猜中所有牌。从这些边界值逐步填表，得到 E(3,2)=E(2,3)=18/5。",
          "初始有三张红牌、三张黑牌，第一张猜中的概率为 1/2。加上后续状态的期望 18/5，得 41/10，所求的和是 51。"
        ]),
        ko: Object.freeze([
          "남은 카드에서 더 많은 색을 맞히겠다고 하면 이번에 맞힐 확률이 가장 큽니다. 무엇을 추측해도 카드가 나오는 순서는 그대로입니다.",
          "빨강이 r장, 검정이 b장 남았을 때 기대값을 E(r,b)라 둡니다. 이번에 맞힐 확률에 두 가지 다음 상태의 기대값을 각각의 확률로 곱해 더합니다.",
          "한 색만 남으면 모든 카드를 맞힐 수 있습니다. 이 값들을 시작으로 표를 차례로 채우면 E(3,2)=E(2,3)=18/5입니다.",
          "처음에는 두 색이 세 장씩 있습니다. 첫 장을 맞힐 확률 1/2에 다음 상태의 기대값 18/5를 더하면 41/10입니다. 구하는 합은 51입니다."
        ]),
        en: Object.freeze([
          "Guessing the more numerous colour maximises the chance of being right now. The guess has no effect on the order of the cards.",
          "Let E(r,b) be the expected score with r red and b black cards left. Add the immediate chance of a correct guess to the weighted expectations of the two next states.",
          "With only one colour left, every guess can be correct. Build the table from these edge values to get E(3,2)=E(2,3)=18/5.",
          "At the start a correct guess has probability 1/2. Add the expected score 18/5 from the next state. The total is 41/10, giving 51."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|7": Object.freeze({
      year: 2023, form: "I", question: 7, answer: "49",
      domainByLocale: Object.freeze({ "zh-Hans": "模运算与同余", ko: "나머지와 합동식", en: "Remainders and congruences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模60周期", "余数分类", "区间计数"]), ko: Object.freeze(["법 60 주기", "나머지 분류", "구간에서 세기"]), en: Object.freeze(["period 60", "remainder cases", "counting in an interval"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "记 rₖ 为 n 除以 k 的余数。r₂、r₄、r₆ 奇偶性相同。全部余数每 60 个数重复一次。",
          "n 为偶数时，由互不相同得 r₂=0、r₄=2、r₆=4。接着 r₃=1、r₅=3。n 为奇数时，前四个依次为 1、3、5、2，因此 r₅ 是 0 或 4。",
          "检查 0 到 59 中满足这些余数组合的数，得到 35、58、59。",
          "小于 1000 的正整数中，余数 35 出现 17 次，余数 58 和 59 各出现 16 次，合计 49 次。"
        ]),
        ko: Object.freeze([
          "rₖ를 n을 k로 나눈 나머지라 둡니다. r₂, r₄, r₆의 홀짝이 같고, 나머지의 조합은 60마다 반복됩니다.",
          "n이 짝수이면 서로 다른 조건에서 r₂=0, r₄=2, r₆=4입니다. r₃=1이므로 r₅=3입니다. 홀수라면 차례로 1,3,5,2이고 r₅는 0 또는 4입니다.",
          "0부터 59까지에서 표의 나머지 조합을 만족하는 수를 찾으면 35, 58, 59입니다.",
          "1000보다 작은 양의 정수 중 35와 같은 나머지는 17개, 58과 59와 같은 나머지는 각각 16개입니다. 합은 49입니다."
        ]),
        en: Object.freeze([
          "Let rₖ be the remainder when n is divided by k. The remainders r₂, r₄ and r₆ share a parity. All the remainders repeat every 60.",
          "For even n, distinctness forces r₂=0, r₄=2, r₆=4. Then r₃=1 and r₅=3. For odd n the first four are 1,3,5,2, leaving r₅=0 or 4.",
          "Checking 0 through 59 against these combinations gives 35, 58 and 59.",
          "Among positive integers below 1000, the residue 35 occurs 17 times. Residues 58 and 59 occur 16 times each, for 49 total."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|8": Object.freeze({
      year: 2023, form: "I", question: 8, answer: "125",
      domainByLocale: Object.freeze({ "zh-Hans": "菱形与坐标几何", ko: "마름모와 좌표기하", en: "Rhombi and coordinate geometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["内切圆与平行边", "点到切线距离", "三角函数方程"]), ko: Object.freeze(["내접원과 평행한 변", "접선까지 거리", "삼각방정식"]), en: Object.freeze(["incircle and parallel sides", "distance to a tangent", "trigonometric equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "到两条平行边的距离相加，得高 25。内切圆与两边相切，所以半径是 25/2。",
          "把圆心放在原点。P 到上边的距离是 9，所以 y=7/2。由圆的方程得 x=±12。",
          "设 α=∠BAD。由 P 到 AB 的距离为 5，得到 x=−12 且 24sin α−7cos α=15。根 44/125 会使 cos α 为负，所以锐角条件下只剩 sin α=4/5。",
          "用高 25 除以 sin α 得边长 125/4，周长是 125。"
        ]),
        ko: Object.freeze([
          "서로 평행한 두 변까지의 거리를 더하면 높이 25입니다. 내접원이 두 변에 모두 닿으므로 반지름은 25/2입니다.",
          "내접원 중심을 원점에 놓습니다. P는 위쪽 변에서 9만큼 떨어져 y=7/2입니다. 원의 방정식으로 x=±12입니다.",
          "α=∠BAD라 하면 AB까지 거리 5인 조건에서 x=−12이고 24sin α−7cos α=15입니다. sin α의 후보 44/125는 cos α를 음수로 만들므로 예각 조건에서 4/5만 남습니다.",
          "높이 25를 sin α로 나누면 한 변은 125/4입니다. 둘레는 125입니다."
        ]),
        en: Object.freeze([
          "The distances to the two parallel sides add to the height 25. The incircle touches both sides, so its radius is 25/2.",
          "Place the centre at the origin. Point P is 9 below the top side, giving y=7/2. The circle equation gives x=±12.",
          "Let α be angle BAD. The distance 5 to AB forces x=−12 and 24sin α−7cos α=15. The root 44/125 would make cos α negative, so only sin α=4/5 fits the acute angle.",
          "Divide height 25 by sin α to get side length 125/4. The perimeter is 125."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|9": Object.freeze({
      year: 2023, form: "I", question: 9, answer: "738",
      domainByLocale: Object.freeze({ "zh-Hans": "多项式与整数根", ko: "다항식과 정수근", en: "Polynomials and integer roots" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["因式分解", "韦达定理", "分类计数"]), ko: Object.freeze(["인수분해", "근과 계수의 관계", "경우 나누기"]), en: Object.freeze(["factoring", "Vieta's formulas", "case counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "从 p(x)−p(2) 中提出 x−2。得到的二次式必须恰有一个不同于 2 的整数根。",
          "首一二次式若有一个整数根，另一个根也是整数。根是 2 与 k 时，a=−4−k、b=4k+4。允许范围内排除 2 后有十个 k。",
          "若 k 是重根，则 a=−2k−2、b=k²+4k。由系数的范围，k 是 −6 到 1 的八个整数。",
          "两种情形的系数对没有重复。c 在相减时消去，所以有 41 种选法。合计 (10+8)×41=738。"
        ]),
        ko: Object.freeze([
          "p(x)−p(2)에서 x−2를 묶습니다. 남은 이차식은 2가 아닌 서로 다른 정수근을 정확히 하나 가져야 합니다.",
          "정수근 하나가 있으면 다른 근도 정수입니다. 이차식의 근이 2와 k이면 계수는 a=−4−k, b=4k+4입니다. 범위에서 k=2를 빼면 10가지입니다.",
          "이차식이 중근 k를 가지면 a=−2k−2, b=k²+4k입니다. 두 계수의 범위를 만족하는 k는 −6부터 1까지 여덟 개입니다.",
          "두 경우의 (a,b)는 서로 겹치지 않습니다. p(x)−p(2)에서 c는 없어지므로 −20부터 20까지 모두 가능합니다. (10+8)×41=738입니다."
        ]),
        en: Object.freeze([
          "Factor x−2 out of p(x)−p(2). The quadratic must contribute exactly one distinct integer root different from 2.",
          "If this monic quadratic has one integer root, the other is also an integer. For roots 2 and k, a=−4−k and b=4k+4. The allowed range contains ten k after excluding 2.",
          "For a double root k, a=−2k−2 and b=k²+4k. The coefficient bounds allow the eight integers from −6 to 1.",
          "The two cases give disjoint coefficient pairs. Since c cancels out, it has 41 choices. The total is (10+8)×41=738."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|10": Object.freeze({
      year: 2023, form: "I", question: 10, answer: "944",
      domainByLocale: Object.freeze({ "zh-Hans": "求和与取整函数", ko: "합과 바닥 함수", en: "Sums and floor functions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["配平方程", "余数周期", "取整求和"]), ko: Object.freeze(["합을 0에 맞추기", "나머지 주기", "바닥 함수의 합"]), en: Object.freeze(["balancing the raw sum", "remainder periodicity", "floor sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "向下取整前，分子和是 Σn²−aΣn。由 Σn²/Σn=(2×2023+1)/3=1349，分子和可写成 (1349−a)Σn。",
          "若 a 不是 1349，分子和的绝对值至少是 2047276。除以 5 后，每项不到 1 的取整误差也不足以使 |S(a)| 小于 1000。",
          "a=1349 时，分子与 n(n+1) 除以 5 的余数相同。每个周期的余数和是 5。把 404 个完整周期与最后三项相加，得到 2025。",
          "分子和减去余数和，再除以 5，得到 S(1349)=−405，所以 1349−405=944。"
        ]),
        ko: Object.freeze([
          "내림하기 전 분자의 합은 Σn²−aΣn입니다. Σn²/Σn=(2×2023+1)/3=1349이므로 (1349−a)Σn으로 묶을 수 있습니다.",
          "a가 1349가 아니면 분자의 합은 적어도 2047276만큼 0에서 떨어져 있습니다. 5로 나눈 뒤 한 항당 1보다 작은 내림 오차를 더해도 |S(a)|가 1000을 넘습니다.",
          "a=1349이면 n²−an은 5로 나눈 나머지가 n(n+1)과 같습니다. 나머지 표의 합은 한 주기에 5이고, 404주기와 마지막 세 항을 더하면 2025입니다.",
          "내림값의 합은 분자 합에서 나머지 합을 뺀 뒤 5로 나눈 값입니다. S(1349)=−405이므로 1349−405=944입니다."
        ]),
        en: Object.freeze([
          "Before flooring, the numerator sum is Σn²−aΣn. The ratio Σn²/Σn=(2×2023+1)/3=1349 gives (1349−a)Σn.",
          "For any other a, the numerator sum is at least 2047276 away from zero. Divide by 5. Even an error of nearly 1 in each floor cannot bring |S(a)| below 1000.",
          "For a=1349, the numerator has the same remainder as n(n+1) modulo 5. Each block contributes 5. The 404 blocks and three extra terms give 2025.",
          "Subtract the remainders from the numerator sum and divide by 5. This gives S(1349)=−405 and 1349−405=944."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|11": Object.freeze({
      year: 2023, form: "I", question: 11, answer: "235",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합론", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["唯一相邻对", "不相邻子集", "斐波那契递推"]), ko: Object.freeze(["유일한 연속 쌍", "비인접 부분집합", "피보나치 수열"]), en: Object.freeze(["unique adjacent pair", "nonadjacent subsets", "Fibonacci recurrence"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设唯一一对连续整数为 k 与 k+1，其中 k 可取 1 到 9。",
          "若 k−1 或 k+2 在范围内，就排除它们，以免在选出的这一对旁边再形成一对连续整数。",
          "在左右两段各选互不相邻的数。讨论选或不选一段的第一个数，得到斐波那契递推。两段的选法数相乘为 FₖF₁₀₋ₖ。",
          "把九个 k 的选法数相加，得到 235。每个子集的唯一连续对确定了 k，所以没有重复。"
        ]),
        ko: Object.freeze([
          "유일하게 연속한 두 수를 k와 k+1로 놓습니다. 가능한 시작 k는 1부터 9까지입니다.",
          "k−1과 k+2가 범위에 있으면 제외합니다. 그래야 고른 쌍의 옆에 또 다른 연속 쌍이 생기지 않습니다.",
          "왼쪽과 오른쪽에서 서로 붙지 않게 고릅니다. 길이 m인 구간에서 첫 수를 고르거나 건너뛰면 피보나치 점화식이 나옵니다. 두 구간의 경우의 수를 곱하면 FₖF₁₀₋ₖ입니다.",
          "아홉 k에 대한 경우의 수를 더하면 235입니다. 각 부분집합에는 연속 쌍이 하나뿐이므로 중복되지 않습니다."
        ]),
        en: Object.freeze([
          "Call the only consecutive pair k and k+1. Its first element k can be any integer from 1 to 9.",
          "Exclude k−1 and k+2 when they are in range. Otherwise there would be another consecutive pair beside the chosen pair.",
          "Choose nonadjacent entries on each side. Taking or skipping the first entry gives the Fibonacci recurrence for a block. Multiplying the two block counts gives FₖF₁₀₋ₖ.",
          "The nine counts add to 235. The unique consecutive pair determines k, so no subset is counted twice."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|12": Object.freeze({
      year: 2023, form: "I", question: 12, answer: "75",
      domainByLocale: Object.freeze({ "zh-Hans": "等边三角形与向量", ko: "정삼각형과 벡터", en: "Equilateral triangles and vectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["Viviani定理", "方向向量", "正切与余切"]), ko: Object.freeze(["비비아니 정리", "방향벡터", "탄젠트와 코탄젠트"]), en: Object.freeze(["Viviani's theorem", "direction vectors", "tangent and cotangent"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "取 B=(0,0)、C=(55,0)。在等边三角形的边上量出给定的长度，得到板书中的 D、E、F 坐标。",
          "取 C→A、A→B、B→C 三个方向。若公共角为 θ，从各点指向 P 的向量沿边的分量等于到该边的垂距乘 cot θ。",
          "三个单位方向向量的和是 0，所以含 P 的项抵消。减去三个固定点的内积之和 −11/2，得到投影之和 11/2。三个垂距的和是等边三角形的高。",
          "得到 (55√3/2)cot θ=11/2，因此 cot θ=1/(5√3)，tan²θ=75。"
        ]),
        ko: Object.freeze([
          "B=(0,0), C=(55,0)으로 놓습니다. 정삼각형에서 주어진 거리를 각 변 방향으로 재면 D, E, F의 좌표가 판서와 같습니다.",
          "세 변을 C→A, A→B, B→C 방향으로 봅니다. 같은 각이 θ이면, 각 점에서 P로 간 벡터의 변 방향 성분은 그 변까지의 수직거리와 cot θ의 곱입니다.",
          "세 단위벡터의 합은 0입니다. 따라서 P가 들어간 내적은 없어지고, 고정점의 내적 합 −11/2를 빼서 세 투영의 합이 11/2가 됩니다. 수직거리의 합은 정삼각형의 높이입니다.",
          "정리하면 (55√3/2)cot θ=11/2입니다. cot θ=1/(5√3)이므로 tan²θ=75입니다."
        ]),
        en: Object.freeze([
          "Set B=(0,0) and C=(55,0). Measuring the given lengths along the equilateral triangle’s sides gives the displayed coordinates of D, E and F.",
          "Use directions C→A, A→B and B→C. For the common angle θ, each along-side component towards P equals the perpendicular distance to that side times cot θ.",
          "The unit directions sum to zero, so the terms involving P cancel. Subtract the fixed sum −11/2 to get a total projection of 11/2. The three distances sum to the altitude.",
          "Then (55√3/2)cot θ=11/2. Thus cot θ=1/(5√3) and tan²θ=75."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|13": Object.freeze({
      year: 2023, form: "I", question: 13, answer: "125",
      domainByLocale: Object.freeze({ "zh-Hans": "平行六面体与Gram行列式", ko: "평행육면체와 그람 행렬식", en: "Parallelepipeds and Gram determinants" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["棱长与点积", "Gram行列式", "体积比"]), ko: Object.freeze(["모서리 길이와 내적", "그람 행렬식", "부피의 비"]), en: Object.freeze(["edge lengths and dot products", "Gram determinant", "volume ratio"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设同一顶点引出的棱向量为 u、v、w。菱形的对角线向量是 u+v 和 u−v。两条对角线长度的平方相加，得每条棱长的平方是 13。",
          "用对角线长度的平方之差，得 u·v=±5/2。另外两个内积也有同样的可能。三个内积乘积的符号决定体积平方。",
          "格拉姆矩阵 G 由两两内积组成，它的行列式等于体积平方。内积乘积为正时是 7938/4，为负时是 7688/4。",
          "两体积之比是两个平方值之比的平方根，即 63/62。所求的和是 125。"
        ]),
        ko: Object.freeze([
          "같은 꼭짓점에서 나온 모서리 벡터를 u,v,w라 둡니다. 마름모의 두 대각선 벡터는 u+v, u−v입니다. 두 길이의 제곱을 더하면 각 모서리 길이의 제곱은 13입니다.",
          "대각선 길이의 제곱 차로 u·v=±5/2를 얻습니다. 나머지 두 내적도 같습니다. 부피의 제곱을 결정하는 것은 세 내적을 곱한 값의 부호입니다.",
          "세 벡터의 내적을 배열한 그람 행렬 G의 행렬식은 부피의 제곱입니다. 곱의 부호가 양수이면 7938/4, 음수이면 7688/4입니다.",
          "큰 부피와 작은 부피의 비는 두 제곱값의 비에 제곱근을 씌운 63/62입니다. 구하는 합은 125입니다."
        ]),
        en: Object.freeze([
          "Let u,v,w be edge vectors at one vertex. The face diagonals are u+v and u−v. Adding their squared lengths gives squared edge length 13.",
          "Subtracting the squared diagonal lengths gives u·v=±5/2. The other two dot products have the same possibilities. Their product’s sign determines the squared volume.",
          "The Gram matrix G holds the pairwise dot products. Its determinant is the squared volume: 7938/4 for a positive product and 7688/4 for a negative product.",
          "The volume ratio is the square root of the ratio of these values, or 63/62. The requested sum is 125."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|14": Object.freeze({
      year: 2023, form: "I", question: 14, answer: "608",
      domainByLocale: Object.freeze({ "zh-Hans": "离散结构与Hamilton回路", ko: "이산구조와 해밀턴 순환", en: "Discrete structures and Hamiltonian cycles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模12网格", "状态转移", "最大公约数条件"]), ko: Object.freeze(["mod 12 격자", "상태 전이", "최대공약수 조건"]), en: Object.freeze(["modulo-12 grid", "state transitions", "gcd condition"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 12 点位置记作 0，用 (i,j) 表示两根指针的位置。每次只把一个坐标加 1。共有 144 个状态。",
          "设 Sⱼ 是第 j 行中向上移动的列的集合。每格必须恰有一个前驱，因此 Sⱼ₋₁=Sⱼ+1。向上走的条件是 i+j 属于 S₀。",
          "每走一步，i+j 增加 1。走十二步后，j 增加 c，其中 c 是 S₀ 的大小。当且仅当 c 与 12 互质时，才能遍历十二行。",
          "c 可取 1、5、7、11。数出对应 S₀ 的选法，得到 12+792+792+12=1608。除以 1000 的余数是 608。"
        ]),
        ko: Object.freeze([
          "12를 0으로 놓고 두 바늘의 위치를 (i,j)라 둡니다. 한 번에 한 좌표만 1 늘어납니다. 가능한 상태는 144개입니다.",
          "j행에서 한 칸 위로 나가는 열의 집합을 Sⱼ라 둡니다. 각 칸으로 들어오는 화살표가 하나여야 하므로 Sⱼ₋₁=Sⱼ+1입니다. 위로 움직일 조건은 i+j가 S₀에 속하는 것입니다.",
          "한 번 움직일 때마다 i+j는 1 늘어납니다. 12번 움직이면 S₀의 크기 c만큼 j가 늘어납니다. 12개 행을 모두 돌려면 c와 12가 서로소여야 합니다.",
          "가능한 c는 1,5,7,11입니다. 각각 S₀의 선택을 세면 12+792+792+12=1608가지입니다. 1000으로 나눈 나머지는 608입니다."
        ]),
        en: Object.freeze([
          "Call position 12 zero and write the hand positions as (i,j). A move adds 1 to exactly one coordinate. There are 144 states.",
          "Let Sⱼ be the columns that move up from row j. Every cell must have one predecessor, so Sⱼ₋₁=Sⱼ+1. The up move occurs exactly when i+j belongs to S₀.",
          "Each move increases i+j by 1. Over twelve moves j increases by c, the size of S₀. This visits every row exactly when c and 12 are coprime.",
          "The possible c are 1,5,7,11. Count the choices of S₀ to get 12+792+792+12=1608. The remainder modulo 1000 is 608."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|I|15": Object.freeze({
      year: 2023, form: "I", question: 15, answer: "349",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与三角形不等式", ko: "복소수와 삼각형 부등식", en: "Complex numbers and triangle inequalities" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["复数立方", "边长关系", "有界枚举"]), ko: Object.freeze(["복소수의 세제곱", "변 길이 조건", "유한 범위 점검"]), en: Object.freeze(["complex cubes", "side-length conditions", "bounded enumeration"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "对奇素数，可用对称性只检查 a>b>0 且奇偶性不同的情形。p=a²+b²<1000，所以 a≤31。若 b≥22，则 p≥23²+22²=1013，因此 b≤21。",
          "设 z³ 的实部和虚部为 u、v。|u| 与 |v| 的和大于 p。要构成三角形，还需两长度之差的绝对值小于 p，等价于 (a+b)|p−4ab|<p。",
          "设 f(a)=p−4ab，则 |f(a)|<√p<32。若 9≤b≤21，凸函数 f 在 a=b 与 a=31 两端都小于 −32，因此只能有 b≤8。",
          "在 1≤b≤8、b<a≤31 内检查奇偶性、p<1000 及三角形不等式。表中的素数为 17、53、241、349。",
          "取 z=18+5i，得 z³=4482+4735i。实部与虚部都为正，两条长边相差 253<349。因此最大素数是 349。"
        ]),
        ko: Object.freeze([
          "홀수 소수에서는 대칭을 써서 a>b>0만 검사합니다. p=a²+b²<1000이므로 a≤31이고, b≥22이면 p≥23²+22²=1013이라 b≤21입니다. a,b의 홀짝은 다릅니다.",
          "z³의 실수부를 u, 허수부를 v라 둡니다. |u|와 |v|의 합은 p보다 큽니다. 삼각형이 되려면 두 길이의 차가 p보다 작아야 하므로 (a+b)|p−4ab|<p입니다.",
          "f(a)=p−4ab로 놓으면 |f(a)|<√p<32입니다. b≥9, b≤21에서는 f가 볼록이고 a=b와 31에서 모두 −32 이하라서 불가능합니다. 따라서 b≤8입니다.",
          "1≤b≤8과 b<a≤31에서 홀짝, p<1000, 삼각형 부등식을 검사합니다. 표의 p 중 소수는 17, 53, 241, 349입니다.",
          "z=18+5i일 때 z³=4482+4735i입니다. 두 긴 변의 차가 253으로 349보다 작고 두 변은 양수이므로 삼각형이 됩니다. 가장 큰 소수는 349입니다."
        ]),
        en: Object.freeze([
          "For odd primes, symmetry gives a>b>0 with opposite parity. The bound p=a²+b²<1000 gives a≤31. If b≥22, p≥23²+22²=1013, so b≤21.",
          "Let u and v be the real and imaginary parts of z³. The sum of |u| and |v| exceeds p. The remaining triangle condition is that the absolute difference is below p, equivalent to (a+b)|p−4ab|<p.",
          "Put f(a)=p−4ab. Then |f(a)|<√p<32. For 9≤b≤21, the convex f is below −32 at both endpoints a=b and a=31. So b≤8.",
          "Check 1≤b≤8 and b<a≤31 with opposite parity, p<1000 and the triangle inequality. The primes in the table are 17,53,241 and 349.",
          "For z=18+5i we get z³=4482+4735i. Both parts are positive, and the long sides differ by 253<349. The largest prime is 349."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|1": Object.freeze({
      year: 2023, form: "II", question: 1, answer: "220",
      domainByLocale: Object.freeze({ "zh-Hans": "等差数列", ko: "등차수열", en: "Arithmetic sequences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["首末项关系", "数列求和"]), ko: Object.freeze(["첫째항과 끝항의 관계", "수열의 합"]), en: Object.freeze(["first and last terms", "sequence sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设最小的苹果数为 a，公差为 d。最大数 a+5d 等于 2a，因此 a=5d。",
          "六项从 5d 到 10d。由外向内把首尾两项配对，每对的和是 15d。因此 45d=990，得 d=22。",
          "最大项是 10d，所以苹果最多的树上有 220 个苹果。"
        ]),
        ko: Object.freeze([
          "가장 작은 사과 수를 a, 공차를 d라고 놓습니다. 가장 큰 수 a+5d가 2a이므로 a=5d입니다.",
          "여섯 항은 5d부터 10d까지입니다. 양끝부터 짝지으면 각 쌍의 합이 15d입니다. 45d=990이므로 d=22입니다.",
          "가장 큰 항은 10d입니다. 가장 많은 나무에는 사과가 220개 있습니다."
        ]),
        en: Object.freeze([
          "Let a be the least count and d the common difference. The largest count a+5d is 2a, so a=5d.",
          "The six terms run from 5d to 10d. Pair the outside terms and work inwards. Each pair sums to 15d, so 45d=990 and d=22.",
          "The largest term is 10d, so the tree with the most apples has 220 apples."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|2": Object.freeze({
      year: 2023, form: "II", question: 2, answer: "585",
      domainByLocale: Object.freeze({ "zh-Hans": "进制与回文数", ko: "진법과 회문수", en: "Bases and palindromes" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["八进制表示", "位数界限", "有限检查"]), ko: Object.freeze(["8진법 표현", "자릿수 범위", "유한한 후보 점검"]), en: Object.freeze(["base-eight notation", "digit-length bounds", "finite checking"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "三位八进制数最大是 511。小于 1000 的四位八进制数首位是 1。若为回文数，形式为 1bb1₈，换成十进制是 513+72b。",
          "b=7 时数值为 1017，所以 b 最大是 6。从 b=6 逐个往下检查十进制的首尾数字是否相同。",
          "第一个符合条件的是 585，写成八进制是 1111₈。因此它在两种进制中都是回文数。"
        ]),
        ko: Object.freeze([
          "8진법에서 세 자리 수는 511 이하입니다. 1000보다 작은 네 자리 수는 첫 자리가 1입니다. 회문수라면 1bb1₈이고, 10진법으로는 513+72b입니다.",
          "b=7이면 1017이므로 b는 0부터 6까지입니다. b=6부터 줄여 가며 10진법에서도 첫 자리와 끝자리가 같은지 확인합니다.",
          "585가 조건을 만족하는 첫 수입니다. 8진법으로 1111₈이므로 두 진법에서 모두 회문수입니다."
        ]),
        en: Object.freeze([
          "Three octal digits give at most 511. A four-digit octal number below 1000 starts with 1. A palindrome then has form 1bb1₈, or 513+72b in decimal.",
          "The digit b is at most 6, since b=7 would give 1017. Starting at b=6, check whether the first and last decimal digits agree.",
          "The first match is 585. It is 1111₈, so it is a palindrome in both bases."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|3": Object.freeze({
      year: 2023, form: "II", question: 3, answer: "250",
      domainByLocale: Object.freeze({ "zh-Hans": "角追与正弦定理", ko: "각도 추적과 사인 법칙", en: "Angle chasing and the law of sines" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["等腰直角三角形", "三角形内角和", "正弦定理"]), ko: Object.freeze(["직각 이등변삼각형", "삼각형 내각의 합", "사인 법칙"]), en: Object.freeze(["isosceles right triangle", "angle sums", "law of sines"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设三个相等的角为 θ，且 L=AB=AC。∠PAC=90°−θ、∠PCA=θ，因此 ∠APC=90°。",
          "由直角三角形 APC 得 L=10/sin θ。三角形 ABP 中，B 角是 45°−θ，P 角是 135°。用正弦定理与两角差公式得 tan θ=1/2。",
          "在 tan θ=1/2 的直角三角形中，sin²θ=1/5。所以 L²=500，直角等腰三角形 ABC 的面积为 250。"
        ]),
        ko: Object.freeze([
          "같은 세 각을 θ라고 하고 AB=AC=L이라 둡니다. ∠PAC=90°−θ, ∠PCA=θ이므로 ∠APC=90°입니다.",
          "직각삼각형 APC에서 L=10/sin θ입니다. 삼각형 ABP의 B각은 45°−θ, P각은 135°입니다. 사인 법칙과 사인의 차 공식을 쓰면 tan θ=1/2입니다.",
          "tan θ=1/2인 직각삼각형에서 sin²θ=1/5입니다. L²=500이므로 직각이등변삼각형 ABC의 넓이는 250입니다."
        ]),
        en: Object.freeze([
          "Let θ be the common angle and L=AB=AC. The angles PAC and PCA are 90°−θ and θ, so angle APC is a right angle.",
          "Right triangle APC gives L=10/sin θ. In ABP the angles at B and P are 45°−θ and 135°. The sine rule and the sine difference identity give tan θ=1/2.",
          "A right triangle with tan θ=1/2 gives sin²θ=1/5. Therefore L²=500 and the area of ABC is 250."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|4": Object.freeze({
      year: 2023, form: "II", question: 4, answer: "273",
      domainByLocale: Object.freeze({ "zh-Hans": "非线性方程组", ko: "비선형 연립방정식", en: "Nonlinear systems" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["两两相减", "对称分支", "三次方程"]), ko: Object.freeze(["두 식의 차", "대칭인 경우 분류", "삼차방정식"]), en: Object.freeze(["subtracting equations", "symmetric cases", "cubic equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "第一式减去第二式，因式分解得 (y−4)(x−z)=0。所以 y=4 或 x=z。",
          "代入 y=4 得 x+z=15、xz=44。两数是 4 和 11，因此 x 可以取其中任一个。",
          "若 x=z，由第一式得 y=60/x−4。代入第三式并因式分解，得 (x−4)(x−6)(x+10)=0。",
          "把候选值代回原方程组，都成立。重复的 4 只计一次，平方和是 100+16+36+121=273。"
        ]),
        ko: Object.freeze([
          "첫째 식에서 둘째 식을 빼면 (y−4)(x−z)=0입니다. 따라서 y=4이거나 x=z입니다.",
          "y=4를 대입하면 x+z=15, xz=44입니다. 두 수는 4와 11이므로 x도 둘 중 하나입니다.",
          "x=z이면 첫째 식에서 y=60/x−4입니다. 셋째 식에 대입해 인수분해하면 (x−4)(x−6)(x+10)=0입니다.",
          "각 후보를 원래 식에 대입하면 모두 성립합니다. 중복된 4를 한 번만 세어 제곱하면 100+16+36+121=273입니다."
        ]),
        en: Object.freeze([
          "Subtract the second equation from the first and factor. Then (y−4)(x−z)=0, giving y=4 or x=z.",
          "With y=4, substitution gives x+z=15 and xz=44. The two values are 4 and 11, so either can be x.",
          "With x=z the first equation gives y=60/x−4. Substitute into the third equation and factor to get (x−4)(x−6)(x+10)=0.",
          "Each candidate works in the original equations. Count 4 only once. The squared sum is 100+16+36+121=273."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|5": Object.freeze({
      year: 2023, form: "II", question: 5, answer: "719",
      domainByLocale: Object.freeze({ "zh-Hans": "有理数与最大公因数", ko: "유리수와 최대공약수", en: "Rational numbers and greatest common divisors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["最简分数", "约分因子分类", "互素条件"]), ko: Object.freeze(["기약분수", "약분 경우 분류", "서로소 조건"]), en: Object.freeze(["reduced fractions", "cancellation cases", "coprimality"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 r 写成最简分数 a/b，设 g 是 55 与 b 的最大公因数。将 55r 约分后比较分子与分母的和，得 (55−g)a=(g−1)b。",
          "g=1 或 55 会使分子或分母为 0。g=5 时有 2b=25a，g=11 时有 5b=22a。对应的最简分数为 2/25 和 5/22。",
          "相加得 169/550，已经是最简分数。因此分子与分母的和是 719。"
        ]),
        ko: Object.freeze([
          "r=a/b를 기약분수로 쓰고 g를 55와 b의 최대공약수라 둡니다. 55r을 g로 약분한 뒤 분자와 분모의 합을 비교하면 (55−g)a=(g−1)b입니다.",
          "g=1이나 55이면 분자나 분모가 0이 됩니다. g=5이면 2b=25a이고, g=11이면 5b=22a입니다. 기약분수는 각각 2/25와 5/22입니다.",
          "두 분수를 더하면 169/550입니다. 더 약분되지 않으므로 분자와 분모의 합은 719입니다."
        ]),
        en: Object.freeze([
          "Write r=a/b in lowest terms and let g be the greatest common divisor of 55 and b. Reduce 55r by g and compare the numerator-plus-denominator sums. This gives (55−g)a=(g−1)b.",
          "The values 1 and 55 force a or b to be zero. The cases g=5 and g=11 give 2b=25a and 5b=22a. In lowest terms these are 2/25 and 5/22.",
          "The two fractions sum to 169/550 in lowest terms, so the requested sum is 719."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|6": Object.freeze({
      year: 2023, form: "II", question: 6, answer: "35",
      domainByLocale: Object.freeze({ "zh-Hans": "几何概率", ko: "기하확률", en: "Geometric probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["补区域", "条件概率", "独立坐标"]), ko: Object.freeze(["여집합 영역", "조건부확률", "좌표의 독립성"]), en: Object.freeze(["complementary region", "conditional probability", "independent coordinates"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "中点落在右上方缺角方格内时，两个点的横坐标之和与纵坐标之和都大于 2。",
          "因此一个点必须在左上方格，另一个点在右下方格。考虑选点的两种次序，概率为 2/9。",
          "选定这两个方格后，每个坐标条件成立的概率是 1/2。两条件独立，所以中点落在缺角内的概率为 1/18。",
          "中点留在 L 形区域内的概率为 1−1/18=17/18，分子与分母的和是 35。"
        ]),
        ko: Object.freeze([
          "빠진 오른쪽 위 칸에 중점이 놓이려면 두 점의 x좌표의 합과 y좌표의 합이 모두 2보다 커야 합니다.",
          "이 조건을 만족하려면 한 점은 왼쪽 위 칸, 다른 점은 오른쪽 아래 칸에 있어야 합니다. 점의 순서를 바꾼 경우까지 확률은 2/9입니다.",
          "두 칸이 정해지면 각 좌표 조건이 성립할 확률은 절반입니다. 두 조건은 독립이므로 빠진 칸에 놓일 확률은 1/18입니다.",
          "중점이 L자 영역 안에 놓일 확률은 1−1/18=17/18입니다. 분자와 분모의 합은 35입니다."
        ]),
        en: Object.freeze([
          "The midpoint falls in the missing top-right square if both coordinate sums are greater than 2.",
          "That can happen only when one point is in the upper-left square and the other in the lower-right square. Either ordering is possible, giving probability 2/9.",
          "With those squares fixed, each coordinate condition has probability 1/2. The two conditions are independent, so the missing square has probability 1/18.",
          "The midpoint stays in the region with probability 1−1/18=17/18. The numerator and denominator sum to 35."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|7": Object.freeze({
      year: 2023, form: "II", question: 7, answer: "928",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합론", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["对顶点配对", "圆内接矩形", "补集分类"]), ko: Object.freeze(["대척점 쌍", "원에 내접한 직사각형", "경우 분류"]), en: Object.freeze(["antipodal pairs", "inscribed rectangles", "case counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "圆内接长方形的两条对角线都是直径。从六对相对顶点中任选两对就得到一个长方形。",
          "每对顶点可以都是红色、都是蓝色，或者异色。要避免单色长方形，就只能有至多一对全红和至多一对全蓝。",
          "没有同色对时有 2⁶ 种。只有一对全红或一对全蓝时，各有 6×2⁵ 种。全红和全蓝各一对时，有 6×5×2⁴ 种。",
          "四类不重复，合计 64+192+192+480=928 种。"
        ]),
        ko: Object.freeze([
          "원에 내접한 직사각형의 대각선은 모두 지름입니다. 정십이각형에서 마주 보는 꼭짓점 쌍 여섯 개 중 두 쌍이 직사각형을 만듭니다.",
          "한 쌍은 둘 다 빨강, 둘 다 파랑, 또는 서로 다른 색입니다. 한 색으로만 된 직사각형을 피하려면 빨강 쌍과 파랑 쌍이 각각 하나 이하여야 합니다.",
          "단색 쌍이 없으면 2⁶가지, 빨강이나 파랑 쌍만 하나면 각각 6×2⁵가지입니다. 두 색의 쌍이 각각 하나면 6×5×2⁴가지입니다.",
          "표의 네 경우는 서로 겹치지 않습니다. 64+192+192+480=928가지입니다."
        ]),
        en: Object.freeze([
          "The two diagonals of an inscribed rectangle are diameters. Choosing two of the six opposite pairs gives a rectangle.",
          "A pair is all red, all blue, or mixed. To avoid a monochromatic rectangle, there can be at most one all-red pair and at most one all-blue pair.",
          "With no solid pairs there are 2⁶ choices. With only one red or only one blue pair there are 6×2⁵ choices each. With one of each there are 6×5×2⁴ choices.",
          "The four cases are disjoint. Their counts add to 64+192+192+480=928."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|8": Object.freeze({
      year: 2023, form: "II", question: 8, answer: "24",
      domainByLocale: Object.freeze({ "zh-Hans": "单位根与多项式", ko: "단위근과 다항식", en: "Roots of unity and polynomials" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["多项式求值乘积", "根与系数", "七次单位根"]), ko: Object.freeze(["다항식 값의 곱", "근과 계수", "7차 단위근"]), en: Object.freeze(["products of polynomial values", "roots and coefficients", "seventh roots of unity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 P(x)=x³+x+1。所求是把七个单位根代入 P 后得到的七个值的乘积。",
          "设 P 的三个根为 β₁、β₂、β₃，交换相乘的顺序。由 x⁷−1 的因式分解，每个 β 对应的乘积为 1−β⁷。",
          "用 β³=−β−1 逐次降低指数，得 β⁷=2β²−1。所以 1−β⁷=2(1−β)(1+β)。",
          "对三个根相乘得 2³P(1)[−P(−1)]。由 P(1)=3、P(−1)=−1，乘积为 24。"
        ]),
        ko: Object.freeze([
          "P(x)=x³+x+1로 놓으면 구하는 값은 일곱 단위근에 대입한 P의 값을 모두 곱한 것입니다.",
          "P의 세 근을 β₁, β₂, β₃라 두고 곱하는 순서를 바꿉니다. x⁷−1의 인수분해로 각 β에 대한 곱은 1−β⁷입니다.",
          "β³=−β−1로 높은 지수를 차례로 낮추면 β⁷=2β²−1입니다. 따라서 1−β⁷=2(1−β)(1+β)입니다.",
          "세 β에 대해 곱하면 2³P(1)[−P(−1)]입니다. P(1)=3, P(−1)=−1이므로 값은 24입니다."
        ]),
        en: Object.freeze([
          "Set P(x)=x³+x+1. The target is the product of P evaluated over all seven roots of unity.",
          "Let the three roots of P be β₁, β₂ and β₃. Swap the order of multiplication. Factoring x⁷−1 gives a product of 1−β⁷ for each β.",
          "Use β³=−β−1 to reduce powers until β⁷=2β²−1. Thus 1−β⁷=2(1−β)(1+β).",
          "Taking the product over the three roots gives 2³P(1)[−P(−1)]. Since P(1)=3 and P(−1)=−1, the value is 24."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|9": Object.freeze({
      year: 2023, form: "II", question: 9, answer: "33",
      domainByLocale: Object.freeze({ "zh-Hans": "相交圆与梯形", ko: "두 원의 교점과 사다리꼴", en: "Intersecting circles and trapezoids" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["根轴", "圆的切线", "点幂"]), ko: Object.freeze(["근축", "원의 접선", "점의 거듭제곱"]), en: Object.freeze(["radical axis", "circle tangents", "power of a point"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设直线 PQ 与公切线交于 M。两条切线段等长，所以 MA=MB。从 A、B 向弦所在直线作垂线，垂足分别是两条弦的中点。",
          "若 X、Y 在 P 的同侧，两中点到 P 的距离是 5 和 7。此时 MA=1、MP≥6，与点幂关系 MA²=MP(MP+5) 矛盾。",
          "X、Y 分居 P 两侧。此时 MA=6，由点幂得 MP=4。M 与 P 的水平距离为 1，所以高的平方是 4²−1²=15。",
          "两条平行边的长是 24 和 12，高是 √15。面积为 18√15，所求的和是 33。"
        ]),
        ko: Object.freeze([
          "공통 접선과 PQ의 연장이 만나는 점을 M이라 둡니다. 두 접선 길이가 같아 MA=MB입니다. 접점 A, B에서 현으로 내린 수선의 발은 각각 현의 중점입니다.",
          "X와 Y가 P의 같은 쪽이면 두 중점은 P에서 5, 7만큼 떨어집니다. 이때 MA=1이고 MP≥6입니다. 점의 멱 MA²=MP(MP+5)와 모순입니다.",
          "X와 Y는 P의 양쪽에 있습니다. MA=6이므로 점의 멱에서 MP=4입니다. M과 P의 가로 거리 차가 1이라 높이의 제곱은 4²−1²=15입니다.",
          "평행한 두 변의 길이는 24와 12입니다. 높이 √15를 곱해 넓이는 18√15입니다. 구하는 합은 33입니다."
        ]),
        en: Object.freeze([
          "Let M be the intersection of line PQ with the common tangent. The tangent lengths give MA=MB. Perpendiculars from A and B to the chord line bisect the two chords.",
          "If X and Y were on the same side of P, their midpoints would be 5 and 7 from P. Then MA=1 and MP≥6, contradicting MA²=MP(MP+5).",
          "X and Y lie on opposite sides of P. Then MA=6, and power of M gives MP=4. The horizontal offset is 1, so the height squared is 4²−1²=15.",
          "The parallel sides have lengths 24 and 12. With height √15 the area is 18√15, giving the sum 33."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|10": Object.freeze({
      year: 2023, form: "II", question: 10, answer: "144",
      domainByLocale: Object.freeze({ "zh-Hans": "模运算与组合计数", ko: "나머지 연산과 조합론", en: "Modular arithmetic and combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模3余数填格", "相邻条件", "整数因数个数"]), ko: Object.freeze(["mod 3 나머지 색칠", "인접 조건", "약수 개수"]), en: Object.freeze(["residue coloring mod 3", "adjacency constraints", "divisor count"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "相邻方格的两个数除以 3 的余数必须不同。余数 0、1、2 各占四格。",
          "确定一列后，下一列可以任选三种无序余数对之一。为了让相邻余数不同，每种余数对只有一种上下顺序。",
          "要让每种余数出现四次，三种列型必须各出现两次。排列列型并选定首列顺序，得到 180 种余数图案。",
          "每种余数对应的四个数有 4! 种填法。分解 N=180×(4!)³ 后，正因数有 12×6×2=144 个。"
        ]),
        ko: Object.freeze([
          "이웃 칸의 두 수는 3으로 나눈 나머지가 달라야 합니다. 나머지 0, 1, 2는 각각 네 칸씩 차지합니다.",
          "한 열을 놓으면 다음 열의 두 나머지를 고르는 방법은 세 가지입니다. 고른 쌍을 어느 순서로 놓을지는 앞 열과 겹치지 않게 정하면 한 가지뿐입니다.",
          "세 종류의 열은 각각 두 번씩 나와야 각 나머지가 네 번 나옵니다. 열 종류의 순서와 첫 열의 방향을 세면 180가지입니다.",
          "같은 나머지를 가진 네 수를 네 칸에 놓는 방법은 4!가지입니다. N=180×(4!)³을 소인수분해하면 약수는 12×6×2=144개입니다."
        ]),
        en: Object.freeze([
          "Adjacent cells must have different residues modulo 3. Each of 0, 1 and 2 occurs four times.",
          "Once a column is set, choose any of the three unordered residue pairs for the next column. Exactly one orientation avoids equal neighbours.",
          "Each of the three column types must occur twice to give four copies of every residue. Order the types and orient the first column to get 180 patterns.",
          "The four numbers with each residue can be placed in 4! ways. Factor N=180×(4!)³. The divisor count is 12×6×2=144."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|11": Object.freeze({
      year: 2023, form: "II", question: 11, answer: "81",
      domainByLocale: Object.freeze({ "zh-Hans": "集合族与交集", ko: "집합족과 교집합", en: "Families of sets and intersections" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["互补集合", "两两相交", "K₅中的星形与三角形"]), ko: Object.freeze(["여집합 쌍", "쌍마다 교집합", "K₅의 별과 삼각형"]), en: Object.freeze(["complement pairs", "pairwise intersection", "stars and triangles in K₅"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 32 个子集分成 16 对补集。每对补集不相交，因此有 16 个成员的相交集合族必须从每对中各选一个。",
          "若选了单元素集合 {x}，其余集合必须全都包含 x。每个元素确定一个这样的集合族，共五个。",
          "若不选单元素集合，就必选五个四元集。二元集与三元集只有互补时才不相交。所选二元集对应的边须两两相交，因而组成三角形或共用一个顶点。",
          "只选一条边有 10 种。两条或更多边共用的顶点唯一。先选该顶点，再从它的四条边中选至少两条，有 55 种。",
          "不选边有 1 种，选三角形有 10 种，共用顶点有 65 种。再加上含单元素集合的 5 种，共 81 种。"
        ]),
        ko: Object.freeze([
          "32개 부분집합을 서로 여집합인 16쌍으로 묶습니다. 여집합끼리는 서로소이므로 조건을 만족하는 모음은 각 쌍에서 하나씩 골라야 합니다.",
          "한 원소 집합 {x}를 고르면 나머지 집합에도 모두 x가 들어 있어야 합니다. 각 원소마다 한 모음이 정해져 다섯 가지입니다.",
          "원소가 하나인 집합을 고르지 않으면 네 원소 집합은 모두 들어갑니다. 두 원소 집합과 세 원소 집합은 여집합일 때만 서로소입니다. 두 원소 집합을 간선으로 보면 삼각형을 이루거나 한 꼭짓점을 공유합니다.",
          "간선 하나만 고르는 방법은 10가지입니다. 두 간선 이상이 한 점을 공유하면 그 점이 유일합니다. 가운데를 고르고 네 간선에서 두 개 이상을 고르면 55가지입니다.",
          "간선이 없으면 1가지, 삼각형이면 10가지, 공통 꼭짓점이면 65가지입니다. 한 원소 집합이 있는 5가지를 더하면 81가지입니다."
        ]),
        en: Object.freeze([
          "Group the 32 subsets into 16 complementary pairs. The two sets in a pair are disjoint, so an intersecting family of size 16 must take one from each pair.",
          "If the family contains a singleton {x}, all its members must contain x. This determines one family for each of the five elements.",
          "With no singleton, all four-element sets are chosen. A two-set misses a three-set only if they are complements. The chosen two-sets are edges that meet pairwise, forming a triangle or sharing a vertex.",
          "One edge has 10 choices. When two or more edges share one vertex, that vertex is unique. Choose it and at least two of its four edges to get 55 more choices.",
          "An empty edge family gives 1 choice, triangles give 10, and stars give 65. Add the five families with a singleton to get 81."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|12": Object.freeze({
      year: 2023, form: "II", question: 12, answer: "247",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与三角形", ko: "좌표기하와 삼각형", en: "Coordinate geometry and triangles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆周角与点幂", "向量点积与叉积", "角的正切"]), ko: Object.freeze(["원주각과 점의 거듭제곱", "벡터의 내적·외적", "각의 탄젠트"]), en: Object.freeze(["cyclic geometry and point power", "vector dot and cross products", "tangent of an angle"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "取 B=(0,0)、C=(14,0)。由边长得 A=(5,12)。中点 M=(7,0)，所以 AM=2√37。",
          "对经过 M 的两条弦 AP、BC 用点幂。MA·MP=MB·MC=49，因此可以确定射线 AM 上 M 以外的点 P。",
          "设 Q=A+t(M−A)。用向量叉积的绝对值除以内积表示两个角的正切。令板书上的两个分数相等，得 t=99/148。",
          "代入 t=99/148，两个内积都为正，两个角都是锐角，因此正切相等就说明角相等。AQ=99/√148，所求的和是 247。"
        ]),
        ko: Object.freeze([
          "B=(0,0), C=(14,0)으로 놓습니다. 변 길이에서 A=(5,12)이고, 중점 M=(7,0)이므로 AM=2√37입니다.",
          "M을 지나는 두 현 AP, BC에 점의 멱을 적용합니다. MA·MP=MB·MC=49이므로 M을 지나 P까지의 거리와 좌표가 정해집니다.",
          "Q=A+t(M−A)로 놓습니다. 두 각의 탄젠트를 벡터의 외적 크기를 내적으로 나눈 값으로 나타냅니다. 판서의 두 분수를 같게 놓으면 t=99/148입니다.",
          "이 t를 대입하면 두 내적이 양수여서 두 각은 예각입니다. 탄젠트가 같으므로 각도 같습니다. AQ=99/√148이고 구하는 합은 247입니다."
        ]),
        en: Object.freeze([
          "Place B=(0,0) and C=(14,0). The side lengths give A=(5,12). The midpoint is M=(7,0), so AM=2√37.",
          "Apply power of M to chords AP and BC. Since MA·MP=MB·MC=49, this locates P beyond M on ray AM.",
          "Write Q=A+t(M−A). Express each tangent as the absolute cross product divided by the dot product. Equating the displayed fractions gives t=99/148.",
          "At this t both dot products are positive, so the angles are acute and their equal tangents give equal angles. Then AQ=99/√148 and the requested sum is 247."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|13": Object.freeze({
      year: 2023, form: "II", question: 13, answer: "167",
      domainByLocale: Object.freeze({ "zh-Hans": "三角恒等式与递推", ko: "삼각 항등식과 점화식", en: "Trigonometric identities and recurrences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["sec与tan关系", "整数性", "末位数字周期"]), ko: Object.freeze(["sec와 tan의 관계", "정수 조건", "일의 자리 주기"]), en: Object.freeze(["secant-tangent identities", "integrality", "units-digit cycles"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令 s=sec A、t=tan A。由 st=2、s²−t²=1 算出 s²+t²=√17。",
          "数列 wₘ=s²ᵐ+t²ᵐ 的递推式表明，偶数下标时是整数，奇数下标时是 √17 的正整数倍。n 为奇数时，原式的平方也是无理数。因此只有 4 的倍数可能。",
          "把 n=4j 对应的和记为 xⱼ。因为 s⁴+t⁴=9、s⁴t⁴=16，递推式的系数是 9 与 −16。",
          "只计算个位数字。j=1、2 时的 9、9 在 j=4、5 时再次出现，所以 9、9、7 循环。",
          "范围是 1≤j≤250。去掉 83 个 3 的倍数，剩下 167 个。"
        ]),
        ko: Object.freeze([
          "s=sec A, t=tan A로 놓으면 st=2입니다. s²−t²=1을 함께 쓰면 s²+t²=√17입니다.",
          "wₘ=s²ᵐ+t²ᵐ의 점화식을 쓰면 짝수 항은 정수, 홀수 항은 √17의 양의 정수배입니다. n이 홀수면 (sⁿ+tⁿ)²도 무리수입니다. 따라서 n은 4의 배수여야 합니다.",
          "n=4j를 대입한 수를 xⱼ라 합니다. s⁴+t⁴=9, s⁴t⁴=16이므로 점화식의 두 계수는 9와 −16입니다.",
          "일의 자리만 차례로 계산합니다. j=1,2의 9,9가 j=4,5에서 다시 나타나므로 9,9,7이 반복됩니다.",
          "j는 1 이상 250 이하입니다. 3의 배수 83개만 빼면 167개가 남습니다."
        ]),
        en: Object.freeze([
          "Set s=sec A and t=tan A. Then st=2 and s²−t²=1, giving s²+t²=√17.",
          "The recurrence for wₘ=s²ᵐ+t²ᵐ gives integers at even indices and positive integer multiples of √17 at odd indices. For odd n, even the square of sⁿ+tⁿ is irrational. Hence only multiples of four give integers.",
          "Write n=4j and call the resulting sum xⱼ. Since s⁴+t⁴=9 and s⁴t⁴=16, the recurrence has coefficients 9 and −16.",
          "Track just the units digits. The pair 9,9 from j=1,2 reappears at j=4,5, so the cycle is 9,9,7.",
          "The range is 1≤j≤250. Remove the 83 multiples of 3 to get 167."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|14": Object.freeze({
      year: 2023, form: "II", question: 14, answer: "751",
      domainByLocale: Object.freeze({ "zh-Hans": "空间几何与截面体积", ko: "입체기하와 단면 부피", en: "Solid geometry and sliced volume" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["立方体坐标", "高度的线性函数", "四面体体积与缩放"]), ko: Object.freeze(["정육면체 좌표", "높이의 일차식", "사면체 부피와 닮음비"]), en: Object.freeze(["cube coordinates", "linear height function", "tetrahedron volume and scaling"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "竖直方向在平面 ABDC 内，沿面对角线的两个棱方向的高度变化相等。三个棱方向的高度差为 2、4、4，因此棱长为 √(2²+4²+4²)=6。",
          "从 D 沿三条棱量出 x′、y′、z′。水面以上满足 x′+2y′+2z′≤9。延长三条棱，得到体积为 243/8 的四面体。",
          "x′>6 的尖端在正方体外面。它与原四面体相似，相似比为 1:3，体积为 9/8。因此水面以上的体积为 117/4。",
          "从正方体体积 216 减去水面以上的体积，得水的体积 747/4。分子与分母的和是 751。"
        ]),
        ko: Object.freeze([
          "수직 방향은 평면 ABDC 안에 있어 두 면 대각선 성분의 높이 변화가 같습니다. 각 모서리 방향 높이 변화는 2, 4, 4이고 모서리 길이는 √(2²+4²+4²)=6입니다.",
          "D에서 모서리를 따라 x′,y′,z′를 잽니다. 물 위는 x′+2y′+2z′≤9인 부분입니다. 모서리의 끝을 무시하면 부피 243/8의 사면체가 됩니다.",
          "x′가 6을 넘는 끝부분이 정육면체 밖으로 나갑니다. 이 사면체는 원래 것과 닮음비 1:3이므로 부피는 9/8입니다. 물 위 부피는 117/4입니다.",
          "정육면체 전체 부피 216에서 물 위 부피를 빼면 747/4입니다. 분자와 분모의 합은 751입니다."
        ]),
        en: Object.freeze([
          "The vertical direction lies in plane ABDC, so the two components along its face diagonal contribute equally. The edge height changes are 2, 4 and 4. The edge length is √(2²+4²+4²)=6.",
          "Measure x′,y′,z′ from D along edges. The region above water satisfies x′+2y′+2z′≤9. Extending the edges gives a tetrahedron of volume 243/8.",
          "The tip with x′>6 is outside the cube. It is a similar tetrahedron with scale factor 1/3 and volume 9/8. The dry volume is 117/4.",
          "Subtract the dry volume from 216. The water volume is 747/4, so the requested sum is 751."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2023|II|15": Object.freeze({
      year: 2023, form: "II", question: 15, answer: "363",
      domainByLocale: Object.freeze({ "zh-Hans": "模幂与二进制", ko: "모듈러 역원과 이진수", en: "Modular inverses and binary expansions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模2ⁿ逆元", "二进制位周期", "周期计数"]), ko: Object.freeze(["mod 2ⁿ 역원", "이진수 주기", "주기별 개수"]), en: Object.freeze(["inverses modulo powers of 2", "periodic binary digits", "counting residues"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "写成 aₙ=23bₙ。下一个逆元 bₙ₊₁ 是 bₙ 或 bₙ+2ⁿ。若 bₙ₊₁ 中权值为 2ⁿ 的二进制位是 0，两项就相等。",
          "由 23×89=2¹¹−1，把 89 每隔 11 位重复一次，再用 2¹¹ᵏ 减去所得的数，就得到 23 模 2¹¹ᵏ 的逆元。",
          "用 2¹¹ᵏ−1 减去重复的数，每位数字翻转。再加 1，只改变最低一位。因此对 n≥1，出现 0 的位置除以 11 的余数是 0、3、4、6。",
          "因为 1000=90×11+10，余数 0 出现 90 次，余数 3、4、6 各出现 91 次。总数是 363。"
        ]),
        ko: Object.freeze([
          "aₙ=23bₙ이라 둡니다. bₙ₊₁은 bₙ 또는 bₙ+2ⁿ입니다. bₙ₊₁에서 2ⁿ 자리의 비트가 0이면 두 항이 같습니다.",
          "23×89=2¹¹−1입니다. 89를 11자리씩 띄워 더한 뒤 2¹¹ᵏ에서 빼면 법 2¹¹ᵏ에서 23의 역원을 얻습니다.",
          "2¹¹ᵏ−1에서 89가 반복된 수를 빼면 비트가 뒤집힙니다. 여기에 1을 더하면 맨 첫 자리만 바뀝니다. n≥1에서 0인 자리는 11로 나눈 나머지가 0, 3, 4, 6입니다.",
          "1000=90×11+10입니다. 나머지 0은 90번, 나머지 3, 4, 6은 각각 91번 나옵니다. 모두 363개입니다."
        ]),
        en: Object.freeze([
          "Write aₙ=23bₙ. The next inverse bₙ₊₁ is bₙ or bₙ+2ⁿ. Equality holds when the bit of weight 2ⁿ in bₙ₊₁ is zero.",
          "Use 23×89=2¹¹−1. Repeat 89 in blocks of eleven bits and subtract from 2¹¹ᵏ to obtain the inverse of 23 modulo 2¹¹ᵏ.",
          "Subtract the repeated blocks from 2¹¹ᵏ−1 to flip the bits. Adding 1 changes only the very first bit. For n≥1, zeros occur at residues 0, 3, 4 and 6 modulo 11.",
          "Since 1000=90×11+10, residue 0 occurs 90 times. Each of residues 3, 4 and 6 occurs 91 times. The total is 363."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|II|1": reviewedEntry(2022,"II",1,154,
      {"zh-Hans":"分数与整数约束",ko:"분수와 정수 조건",en:"Fractions and integer constraints"},
      {"zh-Hans":["最小公倍数", "整除性"],ko:["최소공배수", "나누어떨어지는 조건"],en:["least common multiples", "divisibility"]},
      {
        "zh-Hans": [
          "设原有观众为 12k 人，则成人有 5k 人。巴士到来后共有 12k+50 人，其中 11/25 是成人。",
          "成人数是整数，所以 25 整除 12k+50。由于 12 与 25 互质，k 是 25 的倍数。最小的正整数 k 为 25。",
          "观众从 300 人增加到 350 人，成人从 125 人增加到 154 人。巴士上有 29 位成人和 21 位非成人时可以达到。"
        ],
        "ko": [
          "처음 관객을 12k명으로 두면 어른은 5k명입니다. 버스가 온 뒤 전체는 12k+50명이고 그중 11/25이 어른입니다.",
          "어른 수가 정수여야 하므로 12k+50은 25의 배수입니다. 12와 25가 서로소이므로 k도 25의 배수이고, 가장 작은 양의 k는 25입니다.",
          "관객은 처음 300명, 버스가 도착한 뒤 350명입니다. 어른은 154명이고 처음에는 125명이므로 버스에 어른 29명이 타면 가능합니다."
        ],
        "en": [
          "Write the original crowd as 12k, so 5k are adults. After the bus arrives there are 12k+50 people and 11/25 of them are adults.",
          "For the number of adults to be integral, 25 must divide 12k+50. Since 12 and 25 are coprime, k is a multiple of 25. The least positive choice is 25.",
          "The crowd grows from 300 to 350. There are 154 adults after the bus, up from 125. The bus can carry those 29 adults and 21 others."
        ]
      }),
    "2022|II|2": reviewedEntry(2022,"II",2,125,
      {"zh-Hans":"条件概率",ko:"조건부확률",en:"Conditional probability"},
      {"zh-Hans":["半决赛配对", "全概率"],ko:["준결승 대진", "전확률"],en:["semifinal pairings", "law of total probability"]},
      {
        "zh-Hans": [
          "卡尔在半决赛中遇到阿扎尔、乔恩、谢尔盖的概率相同。把后两种配对放在同一类。",
          "若先遇到阿扎尔，卡尔赢半决赛的概率是 1/3。决赛中他赢乔恩或谢尔盖的概率是 3/4。这种配对下夺冠的概率为 1/4。",
          "否则卡尔晋级的概率是 3/4。阿扎尔晋级的概率也是 3/4。按两种决赛对手的概率加权，这类配对下卡尔夺冠的概率是 21/64。",
          "用两类配对的概率 1/3 和 2/3 加权，得到总概率 29/96。分子与分母的和是 125。"
        ],
        "ko": [
          "Carl이 준결승에서 만날 수 있는 사람은 Azar, Jon, Sergey이고 각각 같은 확률입니다. Azar를 만나는 경우와 나머지 두 경우를 나눕니다.",
          "Azar를 먼저 만나면 Carl이 준결승에서 이길 확률은 1/3입니다. 그 뒤 Jon이나 Sergey와의 결승에서 이길 확률은 3/4이므로 우승 확률은 1/4입니다.",
          "다른 선수를 먼저 만나면 결승에 갈 확률은 3/4입니다. Azar가 결승에 올라올 확률은 3/4이며, 각 결승 상대에 대한 승률을 적용하면 이 경우의 우승 확률은 21/64입니다.",
          "첫 대진이 두 경우에 속할 확률 1/3과 2/3을 각각 곱해 더하면 29/96입니다. 분자와 분모의 합은 125입니다."
        ],
        "en": [
          "Carl is equally likely to play Azar, Jon or Sergey in the semifinal. Group the last two pairings together.",
          "If Carl plays Azar first, he wins that match with probability 1/3. He then wins against Jon or Sergey with probability 3/4. The title probability in this branch is 1/4.",
          "Otherwise Carl reaches the final with probability 3/4. Azar reaches the final with probability 3/4. Weight the final win chances for the two possible opponents to get 21/64 for this branch.",
          "Weight the two branches by 1/3 and 2/3. The total is 29/96, so the numerator and denominator sum to 125."
        ]
      }),
    "2022|II|3": reviewedEntry(2022,"II",3,21,
      {"zh-Hans":"棱锥与球",ko:"각뿔과 구",en:"Pyramids and spheres"},
      {"zh-Hans":["棱锥体积", "外接球心"],ko:["각뿔의 부피", "외접구의 중심"],en:["pyramid volume", "circumsphere center"]},
      {
        "zh-Hans": [
          "底面为边长 6、面积 36 的正方形。由棱锥体积 54 得高为 9/2。",
          "由对称性，球心在棱锥的轴上。设它离底面高 z，则到一个底面顶点的距离平方为 z²+18。令它等于到锥顶的距离平方，得 z=1/4。",
          "球心到锥顶的距离是 9/2−1/4=17/4。半径的分子与分母的和是 21。"
        ],
        "ko": [
          "밑면이 한 변 6인 정사각형이므로 밑면 넓이는 36입니다. 각뿔 부피 54를 이용하면 높이는 9/2입니다.",
          "대칭에 의해 구의 중심은 각뿔의 높이 위에 있습니다. 밑면에서 z만큼 위라 두면 밑면 꼭짓점까지 거리의 제곱은 z²+18입니다. 꼭대기까지 거리의 제곱과 같게 놓아 z=1/4를 얻습니다.",
          "꼭대기에서 구의 중심까지 거리는 9/2−1/4=17/4입니다. 반지름의 분자와 분모를 더하면 21입니다."
        ],
        "en": [
          "The square base has side 6 and area 36. The pyramid’s volume 54 gives height 9/2.",
          "By symmetry the sphere’s centre lies on the axis. If its height is z, its squared distance to a base vertex is z²+18. Equate it with the squared distance to the apex to get z=1/4.",
          "The distance from the centre to the apex is 9/2−1/4=17/4. The numerator and denominator of the radius sum to 21."
        ]
      }),
    "2022|II|4": reviewedEntry(2022,"II",4,112,
      {"zh-Hans":"对数与代数变形",ko:"로그와 식의 변형",en:"Logarithms and algebraic transformations"},
      {"zh-Hans":["换底公式", "差商"],ko:["밑 변환", "차의 비"],en:["change of base", "ratio of differences"]},
      {
        "zh-Hans": [
          "设两个对数的公共值为 y。用换底公式把它们写成自然对数之比。",
          "两个分子的差除以两个分母的差仍等于 y。把对数的差写成商的对数，约去 x。",
          "因为 ln(1/10)=−ln 10，把负号移到分子，得 y=log₁₀(11/101)。所求的和是 112。"
        ],
        "ko": [
          "두 로그의 공통값을 y라 둡니다. 밑변환 공식을 쓰면 자연로그의 두 비가 모두 y와 같습니다.",
          "같은 비의 두 분자를 빼고 두 분모를 빼도 비는 y입니다. 로그의 차를 로그 안의 나눗셈으로 바꾸면 x가 약분됩니다.",
          "분모의 ln(1/10)은 −ln 10입니다. 부호를 분자에 옮기면 y=log₁₀(11/101)입니다. 분자와 분모의 합은 112입니다."
        ],
        "en": [
          "Call the common value y. The change-of-base formula writes each logarithm as a ratio of natural logarithms.",
          "The ratio of the difference of the numerators to the difference of the denominators is still y. Use the difference rule for logs to cancel x.",
          "Since ln(1/10)=−ln 10, move the minus sign to the numerator. This gives y=log₁₀(11/101), with requested sum 112."
        ]
      }),
    "2022|II|5": reviewedEntry(2022,"II",5,72,
      {"zh-Hans":"质数与奇偶性",ko:"소수와 홀짝성",en:"Primes and parity"},
      {"zh-Hans":["质数差", "孪生质数"],ko:["소수 간격", "쌍둥이 소수"],en:["prime gaps", "twin primes"]},
      {
        "zh-Hans": [
          "按 i<j<k 排列三点。最大间隔是两个较小间隔之和。两个奇质数之和是大于 2 的偶数，因此较小间隔之一必须是 2。",
          "设另一间隔为 p。p、p+2 都是质数，且 p+2≤19，所以 p=3、5、11、17。",
          "两个较小间隔可以按两种顺序排列。起点数有 20−(p+2) 个，因此共 2(15+13+7+1)=72 种。"
        ],
        "ko": [
          "i<j<k라 놓으면 가장 긴 간격은 두 짧은 간격의 합입니다. 두 홀수 소수의 합은 2보다 큰 짝수이므로 짧은 간격 하나는 2여야 합니다.",
          "다른 간격을 p라 두면 p와 p+2가 소수이고 p+2≤19입니다. 가능한 p는 3, 5, 11, 17입니다.",
          "간격마다 짧은 두 간격을 두 순서로 놓을 수 있습니다. 시작점은 20−(p+2)개이므로 2(15+13+7+1)=72가지입니다."
        ],
        "en": [
          "Order the points i<j<k. The largest gap is the sum of the two smaller ones. Two odd primes would sum to an even number greater than 2, so one smaller gap is 2.",
          "Let the other gap be p. Then p and p+2 are prime and p+2≤19. The possibilities for p are 3,5,11,17.",
          "The shorter gaps can appear in either order. There are 20−(p+2) starting positions, giving 2(15+13+7+1)=72."
        ]
      }),
    "2022|II|6": reviewedEntry(2022,"II",6,841,
      {"zh-Hans":"绝对值与极值",ko:"절댓값과 최댓값",en:"Absolute values and optimization"},
      {"zh-Hans":["正负项总和", "排序界", "等号构造"],ko:["양수·음수의 합", "순서 통계량의 경계", "등호 구성"],en:["positive and negative sums", "order-statistic bounds", "equality construction"]},
      {
        "zh-Hans": [
          "设正项和为 P，负项绝对值之和为 N。数列总和为 0，绝对值之和为 1，所以 P=N=1/2。",
          "前 16 项的和至少 −1/2，至多 16x₁₆。最后 25 项的和至少 25x₇₆，至多 1/2。由此得到两端的界。",
          "把前 16 项取为 −1/32，中间 59 项取为 0，最后 25 项取为 1/50，可同时取到两个界。差为 41/800，所求的和是 841。"
        ],
        "ko": [
          "양수 항의 합을 P, 음수 항의 절댓값의 합을 N이라 둡니다. 전체 합은 0이고 절댓값의 합은 1이므로 P=N=1/2입니다.",
          "처음 16개 항의 합은 −1/2 이상, 16x₁₆ 이하입니다. 끝의 25개 항의 합은 25x₇₆ 이상, 1/2 이하입니다. 양쪽에서 필요한 범위가 나옵니다.",
          "처음 16항을 모두 −1/32, 가운데 59항을 0, 끝 25항을 모두 1/50으로 놓으면 두 한계값을 동시에 얻습니다. 차는 41/800이고 구하는 합은 841입니다."
        ],
        "en": [
          "Let P be the sum of positive terms and N the sum of absolute values of negative terms. Then P−N=0 and P+N=1, so P=N=1/2.",
          "The first 16 terms sum to at least −1/2 and at most 16x₁₆. The last 25 terms sum to at least 25x₇₆ and at most 1/2. These give both bounds.",
          "Use sixteen copies of −1/32, fifty-nine zeros, then twenty-five copies of 1/50. This attains both bounds, with difference 41/800. The requested sum is 841."
        ]
      }),
    "2022|II|7": reviewedEntry(2022,"II",7,192,
      {"zh-Hans":"圆与公切线",ko:"원과 공통접선",en:"Circles and common tangents"},
      {"zh-Hans":["外公切线交点", "相似三角形", "三角形面积"],ko:["외공통접선의 교점", "닮음", "삼각형 넓이"],en:["external tangent intersection", "similar triangles", "triangle area"]},
      {
        "zh-Hans": [
          "设两条外公切线相交于 P。P 到两圆心的距离之比是 24:6，差是 30。因此两距离为 10 和 40。",
          "由大圆圆心、切点和 P 组成的直角三角形，得 sin θ=24/40=3/5，故 tan θ=3/4。P 到第三条切线的垂距是 40−24=16。",
          "用高 16 乘 tan θ 得半底长 12。三角形底边为 24，高为 16，面积是 192。"
        ],
        "ko": [
          "두 바깥 공통 접선이 만나는 점을 P라 둡니다. 두 중심까지 거리는 반지름의 비 24:6과 같고, 거리의 차는 30입니다. 가까운 중심까지 10, 먼 중심까지 40입니다.",
          "중심과 접점과 P가 이루는 직각삼각형에서 sin θ=24/40=3/5라서 tan θ=3/4입니다. 세 번째 접선까지의 수직거리 PT는 40−24=16입니다.",
          "높이 16에 tan θ를 곱하면 밑변의 절반 12가 나옵니다. 밑변 24와 높이 16에서 넓이는 192입니다."
        ],
        "en": [
          "Let P be where the two outer tangents meet. Its distances to the centres have ratio 24:6 and difference 30. They are 10 and 40.",
          "The right triangle through the larger circle’s centre and tangent point gives sin θ=24/40=3/5, so tan θ=3/4. The altitude to the third tangent is 40−24=16.",
          "Multiply the altitude by tan θ to get the half-base 12. With base 24 and altitude 16, the area is 192."
        ]
      }),
    "2022|II|8": reviewedEntry(2022,"II",8,80,
      {"zh-Hans":"取整与同余",ko:"바닥함수와 합동식",en:"Floor functions and congruences"},
      {"zh-Hans":["连续整数块", "模60分类"],ko:["연속 정수 구간", "mod 60 분류"],en:["blocks of consecutive integers", "modulo 60 casework"]},
      {
        "zh-Hans": [
          "三个向下取整值都相同的整数会组成一段。要唯一确定 n，在到达 n 时和从 n 走到 n+1 时，都必须有一个取整值改变。",
          "因此 n 和 n+1 都必须是 4、5、6 中某个数的倍数。两个连续整数不能同为偶数，所以一个是 5 的倍数，另一个是 4 或 6 的倍数。",
          "检查一个长度为 60 的周期，n 的余数是 4、5、15、24、35、44、54、55。每个余数在 1 到 600 中出现 10 次，共 80 个。"
        ],
        "ko": [
          "세 내림값이 같은 정수는 연달아 모여 있습니다. n이 하나로 정해지려면 n에 들어올 때와 n+1로 갈 때 각각 한 내림값 이상이 바뀌어야 합니다.",
          "따라서 n과 n+1은 각각 4,5,6 중 하나의 배수여야 합니다. 연속한 두 수가 모두 짝수일 수 없으므로 한 수가 5의 배수, 다른 수가 4나 6의 배수입니다.",
          "60을 한 주기로 검사하면 n의 나머지는 4,5,15,24,35,44,54,55입니다. 1부터 600까지 각 나머지가 10번씩이므로 80개입니다."
        ],
        "en": [
          "Integers with the same three floor values occur in a block. A unique n must see a floor change both when entering n and when reaching n+1.",
          "Thus each of n and n+1 is divisible by one of 4,5,6. Two consecutive numbers cannot both be even. One must be a multiple of 5, and the other a multiple of 4 or 6.",
          "A block of length 60 gives residues 4,5,15,24,35,44,54,55. Each occurs ten times from 1 to 600, giving 80."
        ]
      }),
    "2022|II|9": reviewedEntry(2022,"II",9,244,
      {"zh-Hans":"平面图与交点计数",ko:"평면 그래프와 교점 세기",en:"Planar graphs and intersection counting"},
      {"zh-Hans":["两线段相交条件", "欧拉公式"],ko:["선분 교차 조건", "오일러 공식"],en:["segment crossing criterion", "Euler’s formula"]},
      {
        "zh-Hans": [
          "两条线段相交时，两端的端点顺序相反。在两条平行线上各选两点，就确定一个交点，所以 X=210。",
          "顶点有 m+n 个端点与 X 个交点。原有 mn 条连线，每个交点使边数增加 2。两条平行线上还有 m+n−2 条有限边。",
          "向外延伸的射线不影响有界区域数。对有限连通图用欧拉公式，有界区域数为 E−V+1=mn+X−1=244。"
        ],
        "ko": [
          "두 평행선에서 끝점의 순서가 반대일 때 두 선분이 교차합니다. 한쪽 점 두 개와 다른 쪽 점 두 개를 고를 때 교점 하나가 정해져 210개입니다.",
          "꼭짓점은 끝점 m+n개와 교점 X개입니다. 선분 mn개가 교점에서 두 변씩 더 생기고, 평행선 위의 유한한 변이 m+n−2개입니다.",
          "양끝으로 뻗는 반직선은 닫힌 영역 수에 영향이 없습니다. 연결된 유한 도형에 오일러 공식을 쓰면 닫힌 영역은 E−V+1=mn+X−1=244개입니다."
        ],
        "en": [
          "Two crossing segments have opposite endpoint orders. Choosing two points on each parallel line determines exactly one crossing, so X=210.",
          "There are m+n endpoints and X crossings. Splitting the mn connecting segments adds two edges per crossing. The two parallel lines also contribute m+n−2 finite edges.",
          "The outward rays do not change the number of bounded regions. Euler’s formula for the connected finite graph gives E−V+1=mn+X−1=244 bounded faces."
        ]
      }),
    "2022|II|10": reviewedEntry(2022,"II",10,4,
      {"zh-Hans":"组合恒等式与求和",ko:"조합 항등식과 합",en:"Combinatorial identities and sums"},
      {"zh-Hans":["二项式系数", "曲棍球棒恒等式", "模运算"],ko:["이항계수", "하키스틱 항등식", "나머지"],en:["binomial coefficients", "hockey-stick identity", "modular arithmetic"]},
      {
        "zh-Hans": [
          "把内层组合数写成 n(n−1)/2。将 n(n−1)−2 分解为 (n+1)(n−2)，每一项可写成 3C(n+1,4)。",
          "用帕斯卡恒等式把 n=3 到 40 的各项相加，得 3C(42,5)。展开并约分后为 42·41·39·38。",
          "把 40 两旁的因数配对，得 (40²−4)(40²−1)。展开后 40⁴、5·40² 都是 1000 的倍数，所以余数为 4。"
        ],
        "ko": [
          "C(n,2)를 n(n−1)/2로 써서 바깥 조합식에 대입합니다. n(n−1)−2=(n+1)(n−2)로 인수분해하면 한 항이 3C(n+1,4)입니다.",
          "n=3부터 40까지의 합은 파스칼 항등식으로 3C(42,5)입니다. 조합식을 풀어 약분하면 42·41·39·38이 됩니다.",
          "40을 기준으로 두 곱을 묶으면 (40²−4)(40²−1)입니다. 전개했을 때 40⁴와 5·40²는 모두 1000의 배수이므로 나머지는 4입니다."
        ],
        "en": [
          "Substitute n(n−1)/2 for the inner choice. Factoring n(n−1)−2 as (n+1)(n−2) rewrites each term as 3C(n+1,4).",
          "Pascal’s identity sums the terms from n=3 to 40 to 3C(42,5). Expand and cancel to get 42·41·39·38.",
          "Pair factors around 40 to get (40²−4)(40²−1). After expansion, 40⁴ and 5·40² are multiples of 1000, so the remainder is 4."
        ]
      }),
    "2022|II|11": reviewedEntry(2022,"II",11,180,
      {"zh-Hans":"角平分线与坐标几何",ko:"각의 이등분선과 좌표기하",en:"Angle bisectors and coordinate geometry"},
      {"zh-Hans":["轴对称", "中点条件", "鞋带公式"],ko:["축대칭", "중점 조건", "신발끈 공식"],en:["reflection", "midpoint condition", "shoelace formula"]},
      {
        "zh-Hans": [
          "取 A=(0,0)、D=(7,0)。把 B、C 分别关于角平分线 AM、DM 作对称，得到底边上的 B′=(2,0)、C′=(4,0)。",
          "M 是 BC 的中点，所以 MB=MC。对称不改变到 M 的距离，故 MB′=MC′，从而 M 的横坐标为 3。",
          "设 M=(3,h)，两个半角的正切是 h/3 和 h/4。令 B、C 的横坐标平均值等于 3，代入二倍角公式得 h²=5。",
          "得到 B=(4/7,6√5/7)、C=(38/7,8√5/7)。用坐标求四边形面积为 6√5，其平方为 180。"
        ],
        "ko": [
          "A=(0,0), D=(7,0)으로 놓습니다. 각을 이등분하는 AM과 DM을 기준으로 B와 C를 반사하면 밑변 위의 B′=(2,0), C′=(4,0)이 됩니다.",
          "M은 BC의 중점이어서 MB=MC입니다. 반사축의 점 M까지 거리는 그대로이므로 MB′=MC′입니다. 따라서 M의 x좌표는 3입니다.",
          "M=(3,h)에서 두 반각의 탄젠트는 h/3과 h/4입니다. B와 C의 x좌표 평균을 3으로 놓고 배각 공식을 대입하면 h²=5입니다.",
          "B=(4/7,6√5/7), C=(38/7,8√5/7)을 얻습니다. 좌표로 사각형의 넓이를 계산하면 6√5이므로 제곱은 180입니다."
        ],
        "en": [
          "Put A=(0,0) and D=(7,0). Reflect B and C across the bisectors AM and DM to get B′=(2,0) and C′=(4,0) on the base.",
          "Since M is the midpoint of BC, MB=MC. The reflections preserve distances to M, so MB′=MC′. This fixes its horizontal coordinate at 3.",
          "For M=(3,h), the tangents of the half-angles are h/3 and h/4. Set the average of the horizontal coordinates of B and C to 3. The double-angle formula gives h²=5.",
          "This gives B=(4/7,6√5/7) and C=(38/7,8√5/7). The coordinate area formula gives 6√5, whose square is 180."
        ]
      }),
    "2022|II|12": reviewedEntry(2022,"II",12,23,
      {"zh-Hans":"椭圆与距离优化",ko:"타원과 거리 최적화",en:"Ellipses and distance optimization"},
      {"zh-Hans":["焦点定义", "三角不等式", "等号可达"],ko:["초점 정의", "삼각부등식", "등호 성립 확인"],en:["focus definition", "triangle inequality", "attainability of equality"]},
      {
        "zh-Hans": [
          "两个椭圆的焦点分别为 F₁=(−4,0)、F₂=(4,0) 和 G₁=(20,10)、G₂=(20,12)。在公共点 P，两组焦距和分别为 2a、2b。",
          "由三角形不等式，PF₁+PG₁≥F₁G₁，且 PF₂+PG₂≥F₂G₂。两条线段长 26 和 20，因此 2(a+b)≥46。",
          "两条焦点连线交于 P=(14,15/2)，两个不等式都取等号。此时 a=16、b=7 都符合椭圆条件，所以最小值为 23。"
        ],
        "ko": [
          "첫 타원의 초점은 F₁=(−4,0), F₂=(4,0)이고 둘째 타원의 초점은 G₁=(20,10), G₂=(20,12)입니다. 공통점 P에서 각 두 초점까지 거리의 합은 2a와 2b입니다.",
          "PF₁+PG₁은 F₁G₁보다 작을 수 없습니다. PF₂+PG₂도 F₂G₂ 이상입니다. 두 거리 26과 20을 더하면 2(a+b)≥46입니다.",
          "두 초점 선분의 교점 P=(14,15/2)에서 두 부등식에 모두 등호가 성립합니다. 이 점은 a=16, b=7인 두 타원 위에 있으므로 최소는 23입니다."
        ],
        "en": [
          "The foci are F₁=(−4,0), F₂=(4,0) and G₁=(20,10), G₂=(20,12). At a shared point P, the two sums of focal distances are 2a and 2b.",
          "The triangle inequality gives PF₁+PG₁≥F₁G₁ and PF₂+PG₂≥F₂G₂. These two segments have lengths 26 and 20, so 2(a+b)≥46.",
          "The focus segments meet at P=(14,15/2), giving equality in both bounds. Here a=16 and b=7 satisfy the ellipse conditions, so the minimum is 23."
        ]
      }),
    "2022|II|13": reviewedEntry(2022,"II",13,220,
      {"zh-Hans":"生成函数与整数解",ko:"생성함수와 정수해",en:"Generating functions and integer solutions"},
      {"zh-Hans":["几何级数", "同余约束", "隔板法"],ko:["등비급수", "합동 조건", "별과 막대"],en:["geometric series", "congruence constraints", "stars and bars"]},
      {
        "zh-Hans": [
          "因为 2310 大于 2022，分子只需取常数项。把分母写成四个等比级数，所求系数就是 105a+70b+42c+30d=2022 的非负整数解个数。",
          "分别模 2、3、5、7 求余。写成 a=2A、b=3B、c=5C+1、d=7D+3，方程化为 210(A+B+C+D)+132=2022。",
          "得到 A+B+C+D=9。用九个相同的标记和三个隔板表示四个数。从十二个位置中选三个放隔板，有 220 种。"
        ],
        "ko": [
          "분자의 지수 2310은 2022보다 크므로 분자에서는 상수항만 씁니다. 분모를 네 등비급수로 전개하면 계수는 105a+70b+42c+30d=2022의 음이 아닌 정수해 개수입니다.",
          "차례로 2,3,5,7로 나눈 나머지를 비교합니다. a=2A, b=3B, c=5C+1, d=7D+3이므로 식은 210(A+B+C+D)+132=2022입니다.",
          "A+B+C+D=9입니다. 같은 표시 아홉 개 사이에 칸막이 세 개를 놓으면 네 수가 정해집니다. 12자리 중 칸막이 세 자리를 고르므로 220가지입니다."
        ],
        "en": [
          "Since 2310 exceeds 2022, use only the constant term of the numerator. The four geometric series give one count for each nonnegative solution of 105a+70b+42c+30d=2022.",
          "Reduce modulo 2,3,5,7. Write a=2A, b=3B, c=5C+1 and d=7D+3. The equation becomes 210(A+B+C+D)+132=2022.",
          "Then A+B+C+D=9. Arrange nine identical marks and three dividers. Choosing the three divider positions among twelve gives 220."
        ]
      }),
    "2022|II|14": reviewedEntry(2022,"II",14,188,
      {"zh-Hans":"优化与邮票覆盖",ko:"최적화와 우표 조합",en:"Optimization and stamp coverage"},
      {"zh-Hans":["连续金额覆盖", "必要下界", "取整分类"],ko:["연속 금액 만들기", "필요조건과 하한", "올림값 분류"],en:["covering consecutive values", "lower bounds", "ceiling casework"]},
      {
        "zh-Hans": [
          "要凑出 1 分，必须有 a=1。若有 x 张 1 分邮票、y 张 b 分邮票，要使金额在用到下一种面值前保持连续，须有 x≥b−1、x+by≥c−1。",
          "按板书选 x 和 y。若 b≤c−2，两种小面额邮票至多 c−2 张，总值至少为 c−1。若 b=c−1，则有 c−1 张，总值为 2c−3。再用 c 分邮票补到 1000 分。",
          "c≤10 时，97 张仍不足 1000 分。12≤c≤87 时，由 c(99−c)>1003 得 ⌈1003/c⌉≤99−c。代入上一步的上限可知 96 张以内就够。",
          "选表中的 b，用 b−1 张 1 分邮票和一张 b 分邮票，其余用 c 分邮票。金额连续，同样张数下总值最大。符合条件的最小三个 c 值相加得 188。"
        ],
        "ko": [
          "1센트를 만들려면 a=1입니다. 1센트 우표가 x장, b센트 우표가 y장일 때 x≥b−1, x+by≥c−1이어야 다음 종류의 우표를 쓰기 전까지 금액이 끊기지 않습니다.",
          "판서처럼 x와 y를 고릅니다. b≤c−2면 작은 우표가 c−2장 이내이고 합계는 c−1 이상입니다. b=c−1이면 c−1장에 합계 2c−3입니다. 1000센트까지 c센트 우표를 더합니다.",
          "c≤10이면 97장으로도 1000센트에 못 미칩니다. 12≤c≤87이면 c(99−c)>1003에서 ⌈1003/c⌉≤99−c가 됩니다. 따라서 2단계의 상한은 96장입니다.",
          "표의 b를 고르고 1센트 우표 b−1장, b센트 우표 한 장, 나머지는 c센트 우표로 채웁니다. 금액이 끊기지 않고 같은 장수에서 합계가 가장 큽니다. 가장 작은 세 c의 합은 188입니다."
        ],
        "en": [
          "Making 1 cent forces a=1. With x one-cent stamps and y b-cent stamps, x≥b−1 and x+by≥c−1 avoid gaps before the b- and c-cent stamps.",
          "Choose x and y as shown. For b≤c−2 they use at most c−2 stamps worth at least c−1. For b=c−1 they use c−1 stamps worth 2c−3. Add c-cent stamps to reach 1000.",
          "For c≤10, even 97 stamps fall short. For 12≤c≤87, c(99−c)>1003, so ⌈1003/c⌉≤99−c. The bound from step 2 is then at most 96.",
          "For each b in the table, use b−1 one-cent stamps, one b-cent stamp, and fill with c. This avoids gaps and maximizes the value for that count. The three least c values sum to 188."
        ]
      }),
    "2022|II|15": reviewedEntry(2022,"II",15,140,
      {"zh-Hans":"轴对称与等腰梯形",ko:"대칭이동과 등변사다리꼴",en:"Reflection and an isosceles trapezoid"},
      {"zh-Hans":["轴对称","托勒密定理","梯形和三角形面积"],ko:["선대칭이동","프톨레마이오스 정리","사다리꼴과 삼각형의 넓이"],en:["reflection","Ptolemy’s theorem","areas of trapezoids and triangles"]},
      {
        "zh-Hans": [
          "沿 O₁O₂ 的垂直平分线，把上方四边形翻到另一边。O₁、O₂ 互换，所以 A′O₁=DO₂，B′O₂=CO₁。下方保持原位，新旧六边形面积相同。",
          "把两对相等的弧分别相加，得到 A′C=B′D，所以 B′A′CD 是等腰梯形。同样，A′O₁DO₂ 和 B′O₂CO₁ 也是等腰梯形，所以 A′D=B′C=O₁O₂=15。设 B′D=A′C=d。由托勒密定理，d²+2·16=15²，所以 d²=193。",
          "在三角形 B′A′D 中令 α=∠B′A′D。余弦定理给出 cos α=3/5，因而 sin α=4/5。点 D 到直线 A′B′ 的距离是 15·4/5=12，梯形面积为 108。",
          "设两相切圆的半径为 r₁、r₂，则 r₁+r₂=15。圆内接四边形的对角互补，所以 ∠B′O₂D=180°−α。在三角形 B′O₂D 中用余弦定理，得到 193=15²−4r₁r₂/5，所以 r₁r₂=40。这一侧的面积是 16。",
          "另一侧的三条边也分别为 r₁、r₂、√193，因此两个侧边三角形全等。把梯形和两个三角形的面积相加，得到 108+16+16=140。"
        ],
        "ko": [
          "O₁O₂의 수직이등분선에 대해 위쪽 사각형을 대칭이동합니다. O₁과 O₂가 자리를 바꾸므로 A′O₁=DO₂, B′O₂=CO₁입니다. 아래쪽은 그대로 두어 전체 넓이가 같습니다.",
          "같은 길이의 호를 각각 더하면 현 A′C와 B′D가 같습니다. 따라서 B′A′CD는 등변사다리꼴입니다. A′O₁DO₂와 B′O₂CO₁도 등변사다리꼴이므로 A′D=B′C=O₁O₂=15입니다. B′D=A′C=d라 두고 프톨레마이오스 정리를 쓰면 d²+2·16=15²이므로 d²=193입니다.",
          "삼각형 B′A′D에서 α=∠B′A′D라 둡니다. 코사인 법칙으로 cos α=3/5이고 sin α=4/5입니다. D에서 직선 A′B′까지의 거리는 15·4/5=12이므로 사다리꼴의 넓이는 108입니다.",
          "접하는 두 원의 반지름 r₁, r₂의 합은 15입니다. 원에 내접한 사각형의 마주 보는 두 각의 합이 180°이므로 ∠B′O₂D=180°−α입니다. 이 삼각형에 코사인 법칙을 쓰면 193=15²−4r₁r₂/5여서 r₁r₂=40입니다. 삼각형의 넓이는 16입니다.",
          "반대쪽 삼각형도 세 변이 각각 r₁, r₂, √193으로 같으므로 두 삼각형은 합동입니다. 사다리꼴과 두 삼각형의 넓이를 더하면 108+16+16=140입니다."
        ],
        "en": [
          "Reflect the upper quadrilateral across the perpendicular bisector of O₁O₂. The centres swap, giving A′O₁=DO₂ and B′O₂=CO₁. Keeping the lower part in place preserves the total area.",
          "Adding the matching arcs on Ω yields equal chords A′C and B′D, so B′A′CD is an isosceles trapezoid. The auxiliary trapezoids A′O₁DO₂ and B′O₂CO₁ are also isosceles, giving A′D=B′C=O₁O₂=15. With d=B′D=A′C, Ptolemy’s theorem gives d²+2·16=15², so d²=193.",
          "Let α=∠B′A′D. The cosine rule in triangle B′A′D gives cos α=3/5, so sin α=4/5. The perpendicular distance from D to line A′B′ is 15·4/5=12. The trapezoid has area 108.",
          "The tangent circles have radii r₁ and r₂ with r₁+r₂=15. Opposite angles in a cyclic quadrilateral give ∠B′O₂D=180°−α. The cosine rule in that triangle gives 193=15²−4r₁r₂/5, so r₁r₂=40. Its area is 16.",
          "The side triangles are congruent since both have sides r₁, r₂ and √193. Add their areas to the trapezoid’s area to obtain 108+16+16=140."
        ]
      }),
    "2026|II|1": reviewedEntry(2026,"II",1,178,
      {"zh-Hans":"等差数列与最大公约数",ko:"등차수열과 최대공약수",en:"Arithmetic sequences and greatest common divisors"},
      {"zh-Hans":["公差整除条件", "正因数", "通项求和"],ko:["공차의 약수 조건", "양의 약수", "일반항의 합"],en:["divisibility of the common difference", "positive divisors", "summing an indexed term"]},
      {
        "ko": [
          "첫째항 4에서 24까지는 20, 34까지는 30만큼 떨어져 있습니다. 두 거리 모두 양의 공차 d의 배수입니다.",
          "20과 30의 최대공약수는 10입니다. 공차는 10의 양의 약수 1, 2, 5, 10입니다. 각 공차로 두 거리를 모두 정수 번 이동할 수 있습니다.",
          "제10항은 첫째항 4에 공차를 9번 더한 값입니다. 공차가 1, 2, 5, 10일 때 제10항은 각각 13, 22, 49, 94입니다.",
          "가능한 네 수열에서 제10항을 하나씩 더하면 13+22+49+94=178입니다."
        ],
        "en": [
          "The first term is 4. The distances to 24 and 34 are 20 and 30. Each distance must be a multiple of the positive common difference d.",
          "The greatest common divisor of 20 and 30 is 10. Its positive divisors are 1, 2, 5 and 10. Each gives a whole number of jumps to both terms.",
          "To get the tenth term, add the common difference to 4 nine times. The four differences give tenth terms 13, 22, 49 and 94.",
          "Add the tenth term of each possible sequence. The sum is 13+22+49+94=178."
        ],
        "zh-Hans": [
          "首项是 4。到 24 的距离是 20，到 34 的距离是 30。这两个距离都是正公差 d 的倍数。",
          "20 和 30 的最大公因数是 10。10 的正因数为 1、2、5、10。选其中任何一个作公差，都能从 4 走整步到达 24 和 34。",
          "在首项 4 上加九次公差便得第 10 项。公差为 1、2、5、10 时，第 10 项分别是 13、22、49、94。",
          "将所有可能数列的第 10 项相加，得 13+22+49+94=178。"
        ]
      }),
    "2026|II|2": reviewedEntry(2026,"II",2,243,
      {"zh-Hans":"格点路径与乘法原理",ko:"격자 경로와 곱셈 원리",en:"Lattice paths and the multiplication principle"},
      {"zh-Hans":["单调路径", "逐格选择", "路径唯一确定"],ko:["오른쪽으로 진행하는 경로", "칸별 선택", "경로의 유일한 결정"],en:["monotone paths", "independent strip choices", "unique path encoding"]},
      {"zh-Hans":["虫子不能向左，因此每个竖条恰好穿过一次，只能选底边、顶边或对角线。十个方格各选一种走法后，相邻方格之间和 A、B 两端是否要沿竖边连接也随之确定。因此，每组选法对应一条路径。","所以N=3¹⁰，√N=3⁵=243。"],ko:["왼쪽으로 갈 수 없으므로 벌레는 각 세로 띠를 정확히 한 번 통과하며 밑변, 윗변, 대각선 중 하나를 택합니다. 열 칸에서 한 가지씩 고르면 이웃한 칸 사이와 양끝 A, B에서 세로 변을 지나야 하는지가 정해집니다. 따라서 선택을 하나씩 정할 때마다 경로가 하나씩 정해집니다.","따라서 N=3¹⁰이고 √N=3⁵=243입니다."],en:["Because the bug never moves left, it crosses each vertical strip exactly once, choosing the bottom edge, top edge, or diagonal. These choices determine whether to follow a vertical edge at each shared boundary and at A and B. Each sequence of choices gives exactly one path.","Thus N=3¹⁰ and √N=3⁵=243."]}),
    "2026|II|3": reviewedEntry(2026,"II",3,503,
      {"zh-Hans":"坐标几何与同余",ko:"좌표기하와 나머지",en:"Coordinate geometry and congruences"},
      {"zh-Hans":["直角坐标设定", "鞋带公式", "模16条件"],ko:["직각 좌표 설정", "신발끈 공식", "mod 16 조건"],en:["right-angle coordinates", "shoelace formula", "congruence modulo 16"]},
      {
        "ko": [
          "A를 (0, 0), E를 (20, 0)으로 둡니다. 두 직각 때문에 B=(0, h), D=(20, k)입니다. B에서 C까지 길이가 14√2이고 아래로 45° 기울어지므로 가로로 ±14, 세로로 −14만큼 이동합니다.",
          "D에서 C까지 45° 방향으로 내려가므로 가로 차와 높이 차가 같습니다. C의 x좌표가 −14이면 k=h−14+34=h+20으로 DE<AB에 어긋납니다. 따라서 C=(14, h−14)이고 k=h−8입니다.",
          "A, B, C, D, E를 차례대로 써서 신발끈 공식을 적용합니다. 두 대각선 곱의 합을 빼면 −40h+328이므로 넓이는 그 절댓값의 절반인 20h−164입니다.",
          "넓이가 16의 배수이려면 h를 4로 나눈 나머지가 1이어야 합니다. C가 AE 위쪽에 있으므로 14<h<2026입니다. 17부터 2025까지 4씩 늘어나는 값은 503개입니다."
        ],
        "en": [
          "Put A at (0, 0) and E at (20, 0). The right angles give B=(0, h) and D=(20, k). From B to C, a length of 14√2 and a downward angle of 45° from the vertical give a vertical change of −14 and a horizontal change of ±14.",
          "At D, the 45° angle makes the vertical drop to C equal to the horizontal distance. If x_C=−14, then k=h−14+34=h+20, contradicting DE<AB. Thus C=(14, h−14) and k=h−8.",
          "Use the shoelace formula in the order A, B, C, D, E. The difference of the diagonal sums is −40h+328. Half its absolute value gives the area 20h−164.",
          "For the area to be a multiple of 16, h must have remainder 1 on division by 4. Since C is above AE, 14<h<2026. Counting from 17 to 2025 in steps of 4 gives 503 values."
        ],
        "zh-Hans": [
          "取 A=(0, 0)、E=(20, 0)。由两个直角可知 B=(0, h)、D=(20, k)。BC 长 14√2，与竖直向下的方向成 45°，所以从 B 到 C，纵坐标减少 14，横坐标改变 ±14。",
          "在 D 处，45° 角使 D 到 C 的高度差等于水平距离。若 C 的横坐标是 −14，则 k=h−14+34=h+20，与 DE<AB 矛盾。因此 C=(14, h−14)，k=h−8。",
          "按 A、B、C、D、E 的顺序应用鞋带公式。两组对角乘积之和相减得 −40h+328，取绝对值再除以 2，面积为 20h−164。",
          "面积是 16 的倍数，等价于 h 除以 4 余 1。C 在 AE 上方，所以 14<h<2026。从 17 数到 2025，每次加 4，共有 503 个值。"
        ]
      }),
    "2026|II|4": reviewedEntry(2026,"II",4,279,
      {"zh-Hans":"进制与补集计数",ko:"진법과 자릿값",en:"Number bases and complementary counting"},
      {"zh-Hans":["位值比较", "最高位", "不含9的数计数"],ko:["자릿값 비교", "최고 자리", "9가 없는 수 세기"],en:["place-value comparison", "leading digit", "counting numbers without a 9"]},
      {
        "ko": [
          "한 자리 수는 일의 자리 숫자만 있으므로 진법을 바꿔도 값이 같습니다. 1부터 9까지 모두 조건을 만족합니다.",
          "두 자리 이상에서 숫자 9가 없으면 밑 b가 10보다 작아져 가장 높은 자리의 값이 작아집니다. 예를 들어 35를 6진법으로 읽으면 23입니다. 숫자 9가 있으면 b=10이므로 39처럼 값이 그대로입니다.",
          "두 자리 수는 십의 자리가 9인 경우가 10개, 일의 자리만 9인 경우가 8개입니다. 두 경우를 합하면 18개입니다.",
          "세 자리 수는 모두 900개입니다. 9가 없는 수는 백의 자리 8가지와 십의 자리·일의 자리 각각 9가지를 곱한 8×9×9개입니다. 900에서 빼면 252개입니다.",
          "한 자리, 두 자리, 세 자리에서 구한 개수를 합하면 9+18+252=279개입니다."
        ],
        "en": [
          "A one-digit number has only a units digit, so changing the base leaves its value unchanged. All nine numbers from 1 to 9 qualify.",
          "With two or more digits, a numeral without a 9 has base b below 10, which lowers its leading place value. For example, reading 35 in base 6 gives 23. A 9 forces base 10, so a number such as 39 stays unchanged.",
          "There are 10 two-digit numbers with a 9 in the tens place and 8 more with a 9 only in the units place. The two cases give 18 numbers.",
          "There are 900 three-digit numbers. With no 9 there are 8 choices for the hundreds digit and 9 each for the tens and units, giving 8×9×9 exclusions. The difference is 252.",
          "Add the counts for one, two and three digits. The total is 9+18+252=279."
        ],
        "zh-Hans": [
          "一位数只有个位，改变进制并不改变它的值。1 至 9 这 9 个数都符合条件。",
          "两位数或三位数若不含 9，进制 b 小于 10，最高位所表示的值会变小。例如把 35 按六进制读，得 23。含 9 时 b=10，所以像 39 这样的数不变。",
          "十位是 9 的两位数有 10 个，只有个位是 9 的有 8 个。两类合计 18 个。",
          "三位数共有 900 个。不含 9 时，百位有 8 种选法，十位和个位各有 9 种，共有 8×9×9 个。从总数中减去这些，得 252 个。",
          "把一位数、两位数和三位数的个数相加，得 9+18+252=279。"
        ]
      }),
    "2026|II|5": reviewedEntry(2026,"II",5,190,
      {"zh-Hans":"超几何概率与丢番图方程",ko:"비복원추출과 조합",en:"Hypergeometric probability and Diophantine equations"},
      {"zh-Hans":["组合数概率", "约去公共因子", "同余与最小值"],ko:["조합으로 나타낸 확률", "공통 인수 약분", "합동식과 최솟값"],en:["combinatorial probabilities", "cancelling common factors", "congruences and least values"]},
      {
        "ko": [
          "빨간 공은 r개, 파란 공은 b개입니다. 빨간 공 4개와 파란 공 3개를 뽑는 경우, 빨간 공 5개와 파란 공 2개를 뽑는 경우를 비교합니다. 두 확률의 분모는 모두 C(r+b, 7)이므로 분자 C(r,4)C(b,3)과 C(r,5)C(b,2)가 같습니다.",
          "두 분자에서 공통 인수를 약분하면 (b−2)/3=(r−4)/5입니다. 정리하면 b=(3r−2)/5이고, b가 정수이므로 r을 5로 나눈 나머지는 4입니다.",
          "b≥7이면 r≥13입니다. 이 중 5로 나눈 나머지가 4인 가장 작은 다섯 r은 14, 19, 24, 29, 34입니다. 각각의 b를 구해 전체 공의 수 n=r+b를 표에 적습니다.",
          "r이 커질수록 b와 n도 커집니다. 표에 있는 가장 작은 다섯 전체 개수를 합하면 22+30+38+46+54=190입니다."
        ],
        "en": [
          "Let r and b count red and blue marbles. Compare draws of four red and three blue with draws of five red and two blue. Both probabilities have denominator C(r+b, 7), so their numerators C(r,4)C(b,3) and C(r,5)C(b,2) are equal.",
          "Cancel the common factors from the numerators to get (b−2)/3=(r−4)/5. Solving gives b=(3r−2)/5. For b to be an integer, r must leave remainder 4 on division by 5.",
          "The condition b≥7 gives r≥13. The first five r values leaving remainder 4 on division by 5 are 14, 19, 24, 29 and 34. Find b for each and record the total n=r+b.",
          "As r increases, b and n also increase. Add the five smallest entries in the total column: 22+30+38+46+54=190."
        ],
        "zh-Hans": [
          "设红珠有 r 颗，蓝珠有 b 颗。比较取出 4 红 3 蓝和 5 红 2 蓝的两种情况。两种概率的分母都是 C(r+b, 7)，所以分子 C(r,4)C(b,3) 与 C(r,5)C(b,2) 相等。",
          "约去分子中的公因数，得 (b−2)/3=(r−4)/5。整理得 b=(3r−2)/5。由于 b 是整数，r 除以 5 必须余 4。",
          "由 b≥7 得 r≥13。在这个范围内，除以 5 余 4 的最小五个 r 是 14、19、24、29、34。分别求出 b，并在表中写出总数 n=r+b。",
          "随着 r 增加，b 和 n 也增加。把总数一栏中最小的五个值相加，得 22+30+38+46+54=190。"
        ]
      }),
    "2026|II|6": reviewedEntry(2026,"II",6,50,
      {"zh-Hans":"抛物线与圆相切",ko:"포물선과 원의 접함",en:"Tangency between a parabola and circles"},
      {"zh-Hans":["配方法", "距离平方", "重根条件"],ko:["완전제곱식", "거리의 제곱", "중근 조건"],en:["completing the square", "squared distance", "double-root condition"]},
      {
        "ko": [
          "완전제곱식으로 바꾸고 u=x−4라 두면 포물선 위 점은 (4+u, u²/2−2)입니다. 원의 중심 (4, 39)는 포물선의 대칭축 위에 있습니다.",
          "원의 중심에서 포물선 위 점까지 거리의 제곱을 D라 두면, D=u²+(u²/2−41)²=((u²−80)²)/4+81입니다. 교점에서는 D=r²이고, 접점의 u는 이 방정식의 중근입니다.",
          "r<9이면 거리의 제곱이 81 이상이므로 교점이 없습니다. r=9이면 (u²−80)²=0이 되어 u=±√80에서 대칭인 두 접점이 생깁니다.",
          "r>9이면 u²=80±2√(r²−81)입니다. 양수인 u²는 서로 다른 두 근을 주므로 중근은 u=0에서만 생깁니다. 이때 꼭짓점 (4, −2)까지 거리가 41입니다. 두 반지름의 합은 50입니다."
        ],
        "en": [
          "Complete the square and set u=x−4. A point on the parabola is (4+u, u²/2−2). The centre (4, 39) is on the parabola’s axis of symmetry.",
          "The squared distance from the centre is D=u²+(u²/2−41)²=((u²−80)²)/4+81. An intersection satisfies D=r², and a tangency gives a repeated root in u.",
          "There is no intersection for r<9 because D is at least 81. At r=9, (u²−80)²=0, so the circle touches the parabola at the two symmetric points u=±√80.",
          "For r>9, the two values of u² are 80±2√(r²−81). A positive value gives distinct roots in u, so the repeated root can only be u=0. The distance to the vertex (4, −2) is 41. The sum of the two radii is 50."
        ],
        "zh-Hans": [
          "配方并令 u=x−4，则抛物线上的点是 (4+u, u²/2−2)。圆心 (4, 39) 在抛物线的对称轴上。",
          "设圆心到抛物线上一点的距离平方为 D，则 D=u²+(u²/2−41)²=((u²−80)²)/4+81。交点满足 D=r²，相切时 u 是这个方程的重根。",
          "D 至少为 81，所以 r<9 时没有交点。r=9 时，(u²−80)²=0，圆在 u=±√80 的两个对称位置与抛物线相切。",
          "当 r>9 时，u² 的两个可能值是 80±2√(r²−81)。u² 为正时得到两个不同的 u，因此重根只能在 u=0 时出现。此时圆心到顶点 (4, −2) 的距离为 41。两个半径的和为 50。"
        ]
      }),
    "2026|II|7": reviewedEntry(2026,"II",7,754,
      {"zh-Hans":"递推概率",ko:"확률의 점화식",en:"Probability recurrence"},
      {"zh-Hans":["状态定义", "递推关系", "边界概率"],ko:["상태 정의", "점화식", "경계 확률"],en:["state definition", "recurrence", "boundary probabilities"]},
      {
        "ko": [
          "앨리스와 밥이 아직 필요한 동전 수를 a, b라 하고 성공 확률을 P(a,b)라 둡니다. 한 사람이 이미 다 받았으면 그 사람의 결과를 건너뜁니다. 남은 사람과 캐럴의 결과는 똑같이 나올 수 있으므로 P(0,b)=2⁻ᵇ, P(a,0)=2⁻ᵃ입니다.",
          "둘 다 동전이 더 필요하면 앨리스와 밥의 결과는 각각 한 사람의 남은 개수를 1 줄입니다. 캐럴이 처음 받으면 실패합니다. 세 결과의 확률은 각각 1/3이므로 P(a,b)=(P(a−1,b)+P(a,b−1))/3입니다.",
          "한 사람이 동전을 다 받은 경우를 표의 첫 행과 첫 열에 적습니다. 식을 적용하면 P(1,1)=1/3이고, 이어서 P(2,1)=P(1,2)=7/36입니다.",
          "표의 마지막 칸은 7/36 두 개를 더해 3으로 나눕니다. 성공 확률은 7/54이므로 100×7+54=754입니다."
        ],
        "en": [
          "Let P(a,b) be the chance of success when Alice and Bob need a and b more coins. Once one player has enough, skip that player’s rolls. The other player and Carol are then equally likely, so P(0,b)=2⁻ᵇ and P(a,0)=2⁻ᵃ.",
          "When both players need coins, a roll for Alice or Bob reduces that player’s remaining count by one. A roll for Carol ends the attempt. Each outcome has probability 1/3, so P(a,b)=(P(a−1,b)+P(a,b−1))/3.",
          "Fill the first row and column using the probabilities when one player has enough coins. The rule gives P(1,1)=1/3, followed by P(2,1)=P(1,2)=7/36.",
          "For the last cell, add the two entries of 7/36 and divide by 3. The success probability is 7/54, giving 100×7+54=754."
        ],
        "zh-Hans": [
          "设爱丽丝和鲍勃还需 a、b 枚硬币，成功概率为 P(a,b)。若一人已拿够，就跳过分给那个人的结果。另一人与卡罗尔出现的机会相同，因此 P(0,b)=2⁻ᵇ，P(a,0)=2⁻ᵃ。",
          "如果两人都还缺硬币，掷出分给爱丽丝或鲍勃的结果时，相应的人少缺一枚。若卡罗尔先拿到硬币，就失败。三种结果的概率各为 1/3，所以 P(a,b)=(P(a−1,b)+P(a,b−1))/3。",
          "先在第一行和第一列填入一人已拿够时的概率。应用上式先算得 P(1,1)=1/3，再得 P(2,1)=P(1,2)=7/36。",
          "最后一格把两个 7/36 相加后除以 3。成功概率为 7/54，所以 100×7+54=754。"
        ]
      }),
    "2026|II|8": reviewedEntry(2026,"II",8,245,
      {"zh-Hans":"内心、海伦公式与有理数",ko:"내심, 헤론 공식과 유리수",en:"Incenters, Heron’s formula, and rationality"},
      {"zh-Hans":["切点中点", "海伦公式", "有理数参数与整除"],ko:["접점과 중점", "헤론 공식", "유리수 매개변수와 배수 조건"],en:["midpoint of tangency", "Heron’s formula", "rational parameters and divisibility"]},
      {
        "ko": [
          "내접원은 AC의 중점 M에서 접합니다. AB=BC=a, AC=b, IM=r라 두면 AI²=r²+b²/4입니다. 헤론 공식으로 구한 넓이를 반둘레로 나누어 r을 구한 뒤 대입하면 AI²=(ab²)/(2a+b)입니다.",
          "AI=CI이므로 둘레의 비는 (2a+b)/(2AI+b)=125/6입니다. (AI)/b=p/q를 기약분수로 두면 aq²=p²(2a+b)입니다. p와 q는 서로소이므로 a=mp²로 쓸 수 있고, b=m(q²−2p²)입니다.",
          "둘레 조건에 대입하면 125(q²−2p²)(q+2p)=6q³입니다. 5는 q의 약수입니다. q가 홀수이면 왼쪽은 홀수이고 오른쪽은 짝수이므로 q=10w로 둡니다. 정리한 식은 (50w²−p²)(p+5w)=12w³입니다. 왼쪽 두 인수가 각각 w와 서로소이므로 w=1입니다.",
          "q=10을 대입하면 (50−p²)(p+5)=12입니다. 50−p²가 양수이므로 p≤7입니다. p≤6이면 왼쪽이 14×6 이상입니다. p=7이면 1×12이므로 조건이 성립합니다.",
          "따라서 a=49m, b=2m, AI=7m/5입니다. AI가 정수이려면 m은 5의 배수이고 가장 작은 m은 5입니다. 이때 두 삼각형의 둘레는 각각 500과 24이므로 AB의 최솟값은 245입니다."
        ],
        "en": [
          "The incircle touches AC at its midpoint M. Set AB=BC=a, AC=b and IM=r. Then AI²=r²+b²/4. Find r by dividing the area from Heron’s formula by the semiperimeter. Substituting gives AI²=(ab²)/(2a+b).",
          "Because AI=CI, the perimeter ratio is (2a+b)/(2AI+b)=125/6. Write (AI)/b=p/q in lowest terms to get aq²=p²(2a+b). Since p and q are coprime, a=mp² for some integer m, and b=m(q²−2p²).",
          "Substitute into the perimeter condition to obtain 125(q²−2p²)(q+2p)=6q³. This forces 5 to divide q. If q were odd, the left side would be odd and the right side even. Put q=10w and simplify to (50w²−p²)(p+5w)=12w³. Each factor on the left is coprime to w, so w=1.",
          "With q=10, the equation becomes (50−p²)(p+5)=12. The positive factor 50−p² forces p≤7. For p≤6 the product is at least 14×6. At p=7 it equals 1×12, as required.",
          "Now a=49m, b=2m and AI=7m/5. To make AI an integer, the smallest possible m is 5. The two perimeters are then 500 and 24, so the minimum of AB is 245."
        ],
        "zh-Hans": [
          "内切圆与 AC 相切于中点 M。设 AB=BC=a，AC=b，IM=r，则 AI²=r²+b²/4。用海伦公式求面积，再除以半周长求得 r。代入后得到 AI²=(ab²)/(2a+b)。",
          "由于 AI=CI，周长比为 (2a+b)/(2AI+b)=125/6。设最简分数 (AI)/b=p/q，得 aq²=p²(2a+b)。p 和 q 互质，因此可设 a=mp²，于是 b=m(q²−2p²)。",
          "代入周长关系得 125(q²−2p²)(q+2p)=6q³。因此 q 是 5 的倍数。若 q 为奇数，左边为奇数，右边为偶数。因此可设 q=10w，化简得 (50w²−p²)(p+5w)=12w³。左边的两个因数都与 w 互质，因此 w=1。",
          "代入 q=10，得 (50−p²)(p+5)=12。因为 50−p² 为正，所以 p≤7。若 p≤6，左边至少是 14×6。p=7 时，左边等于 1×12，满足条件。",
          "所以 a=49m，b=2m，AI=7m/5。为使 AI 为整数，m 最小取 5。此时两三角形的周长分别为 500 和 24，因此 AB 的最小值是 245。"
        ]
      }),
    "2026|II|9": reviewedEntry(2026,"II",9,669,
      {"zh-Hans":"无穷级数与因数个数",ko:"무한급수와 약수의 개수",en:"Infinite series and divisor counts"},
      {"zh-Hans":["等比级数展开", "因数分类", "截取小数位"],ko:["등비급수 전개", "약수별 계수", "소수 부분 자르기"],en:["geometric-series expansion", "divisor-count coefficients", "truncating the decimal expansion"]},
      {
        "ko": [
          "각 분수 1/(10ᵏ−1)을 공비가 10⁻ᵏ인 등비급수로 나타냅니다. 10⁻ⁿ이 나타나는 행의 번호 k는 n의 약수입니다. 예를 들어 n=8인 열에는 k가 1, 2, 4, 8일 때 항이 생깁니다. 따라서 10⁻ⁿ의 계수는 약수의 개수 d(n)입니다.",
          "10¹⁰⁰을 곱하면 n≥101인 항이 소수 부분 T를 이룹니다. 101은 소수라 첫 항은 2/10입니다. m≥2에서 d(100+m)≤2√(100+m)≤22·2ᵐ⁻²입니다. 첫 m=2에서 22보다 작고 제곱근이 한 칸마다 두 배 미만으로 늘어나기 때문입니다. 나머지 항을 공비 1/5로 묶으면 0<T≤2/10+11/40<1입니다.",
          "T가 1보다 작으므로 정수 부분만 남깁니다. n≤97인 항은 1000의 배수이고 n=98, 99, 100인 항만 나머지에 남습니다. 소인수분해로 약수의 개수를 각각 6, 6, 9로 구합니다.",
          "계수 6, 6, 9에 각각 100, 10, 1을 곱해 더하면 나머지는 669입니다."
        ],
        "en": [
          "Expand each 1/(10ᵏ−1) as a geometric series with ratio 10⁻ᵏ. A term 10⁻ⁿ appears in row k exactly when k divides n. For instance, column 8 has contributions from rows 1, 2, 4 and 8. So the coefficient of 10⁻ⁿ is the divisor count d(n).",
          "After multiplying by 10¹⁰⁰, the terms with n≥101 give a tail T. Its first term is 2/10 because 101 is prime. For m≥2, d(100+m)≤2√(100+m)≤22·2ᵐ⁻², since the bound starts below 22 at m=2 and grows by less than double at each step. The remaining tail is bounded by a geometric series of ratio 1/5, giving 0<T≤2/10+11/40<1.",
          "Since T is below 1, keep the integer part. Terms with n≤97 are multiples of 1000, leaving n=98, 99 and 100. Their prime factorizations give 6, 6 and 9 divisors respectively.",
          "Multiply the three coefficients by 100, 10 and 1. Adding gives a remainder of 669."
        ],
        "zh-Hans": [
          "把每项 1/(10ᵏ−1) 展开成公比为 10⁻ᵏ 的等比级数。只有 k 整除 n 时，第 k 行才有 10⁻ⁿ。例如第 8 列由第 1、2、4、8 行贡献，所以 10⁻ⁿ 的系数就是 n 的因数个数 d(n)。",
          "乘以 10¹⁰⁰ 后，n≥101 的项组成小数部分 T。101 是质数，首项为 2/10。m≥2 时，d(100+m)≤2√(100+m)≤22·2ᵐ⁻²，因为 m=2 时上界小于 22，此后平方根每次增长不到一倍。用公比为 1/5 的等比级数估计其余各项，得 0<T≤2/10+11/40<1。",
          "T 小于 1，所以只保留整数部分。n≤97 的项均为 1000 的倍数，只需考虑 n=98、99、100。分解质因数可得它们分别有 6、6、9 个因数。",
          "把三个系数分别乘以 100、10、1，再相加，余数为 669。"
        ]
      }),
    "2026|II|10": reviewedEntry(2026,"II",10,340,
      {"zh-Hans":"圆幂、角平分线定理与整除",ko:"원의 거듭제곱, 각의 이등분선 정리와 배수",en:"Power of a point, angle-bisector theorem, and divisibility"},
      {"zh-Hans":["切线幂定理", "角平分线定理", "正整数限制"],ko:["접선에 대한 점의 거듭제곱", "각의 이등분선 정리", "양의 정수 조건"],en:["tangent-secant power", "angle-bisector theorem", "positive-integer constraints"]},
      {
        "ko": [
          "각의 이등분선 정리로 BD:DC=AB:AC=8:9입니다. BD=8t, DC=9t로 두면 t는 두 정수 길이의 차 DC−BD이므로 양의 정수입니다.",
          "접선과 할선의 관계에서 B는 BD²=BE·BA, C는 DC²=CF·CA를 만족합니다. 전체 길이에서 바깥쪽 길이를 빼면 AE=200−8t²/25, AF=225−9t²/25입니다.",
          "AE가 정수이므로 25는 8t²를 나눕니다. 25와 8은 서로소이므로 t=5s로 둘 수 있습니다. AE=200−8s²>0을 만족하는 양의 정수 s는 1부터 4까지입니다.",
          "BC=17t=85s이므로 340 이하입니다. s=4이면 BD=160, DC=180, AE=72, AF=81로 모두 양의 정수입니다. 200+225>340이므로 삼각형도 만들 수 있습니다. BC의 최댓값은 340입니다."
        ],
        "en": [
          "The angle-bisector theorem gives BD:DC=AB:AC=8:9. Set BD=8t and DC=9t. Their difference DC−BD is t, so t is a positive integer.",
          "Apply the tangent-secant theorem at B and C to get BD²=BE·BA and DC²=CF·CA. Subtract the exterior portions from the full side lengths to obtain AE=200−8t²/25 and AF=225−9t²/25.",
          "Since AE is an integer, 25 divides 8t². Since 25 and 8 are coprime, t=5s for an integer s. The condition AE=200−8s²>0 leaves the positive integers 1 through 4 for s.",
          "BC=17t=85s, so BC≤340. At s=4, the lengths BD=160, DC=180, AE=72 and AF=81 are positive integers. The triangle exists since 200+225>340. The greatest possible BC is 340."
        ],
        "zh-Hans": [
          "由角平分线定理，BD:DC=AB:AC=8:9。设 BD=8t，DC=9t。由于 t=DC−BD 是两段整数长度的差，所以 t 是正整数。",
          "由切割线定理，在 B 点有 BD²=BE·BA，在 C 点有 DC²=CF·CA。从整条边长减去圆外的一段，得 AE=200−8t²/25，AF=225−9t²/25。",
          "因为 AE 是整数，25 整除 8t²。由于 25 与 8 互质，可设 t=5s。由 AE=200−8s²>0 可知，正整数 s 只能取 1 到 4。",
          "BC=17t=85s，所以 BC≤340。取 s=4 时，BD=160，DC=180，AE=72，AF=81，都是正整数。又因为 200+225>340，三角形可以构成，所以 BC 的最大值是 340。"
        ]
      }),
    "2026|II|11": reviewedEntry(2026,"II",11,132,
      {"zh-Hans":"多项式根与韦达定理",ko:"다항식의 근과 비에타 정리",en:"Polynomial roots and Vieta’s formulas"},
      {"zh-Hans":["平方根符号选择", "对称多项式", "因式验证"],ko:["제곱근의 부호 선택", "대칭식", "인수분해 검산"],en:["sign choices of square roots", "symmetric polynomials", "factor verification"]},
      {
        "ko": [
          "세 근의 제곱근을 s₁, s₂, s₃로 하나씩 정합니다. 부호를 모두 뒤집으면 합의 부호도 뒤집힙니다. 0 이외의 값은 두 개씩 짝을 이루므로 서로 다른 합이 일곱 개라면 0이 포함되어야 합니다.",
          "부호가 서로 반대인 네 쌍에서 합을 하나씩 골라 곱합니다. rⱼ=sⱼ²라 두면 이 곱은 (2s₂s₃)²−(r₂+r₃−r₁)²입니다. 근의 합을 e₁, 두 근씩 곱한 값의 합을 e₂라 쓰면 4e₂−e₁²=0입니다.",
          "비에타 정리에서 e₁=n/6, e₂=n−11입니다. 대입하면 n²−144n+1584=0, 즉 (n−12)(n−132)=0입니다. 두 후보 중 큰 값을 확인합니다.",
          "n=132일 때 다항식은 (x−16)(x²−6x+25)입니다. 근은 16, 3+4i, 3−4i이고, 그 제곱근으로 4, 2+i, 2−i를 택할 수 있습니다.",
          "부호를 바꿔 얻는 합은 0, ±8, ±(4+2i), ±(4−2i)입니다. 복소평면에 일곱 점이 서로 다르게 찍히므로 132가 조건을 만족하는 가장 큰 값입니다."
        ],
        "en": [
          "Choose one square root s₁, s₂, s₃ of each cubic root. Flipping every sign negates the sum. Since nonzero values occur in opposite pairs, a set of seven distinct sums must contain zero.",
          "Select one sum from each opposite pair and multiply. With rⱼ=sⱼ², the chosen product is (2s₂s₃)²−(r₂+r₃−r₁)². Writing e₁ for the root sum and e₂ for the sum of pairwise products, this is 4e₂−e₁²=0.",
          "Vieta’s formulas give e₁=n/6 and e₂=n−11. Substitution gives n²−144n+1584=0, or (n−12)(n−132)=0. Check the larger candidate.",
          "For n=132 the cubic factors as (x−16)(x²−6x+25). Its roots are 16, 3+4i and 3−4i. Choose their square roots 4, 2+i and 2−i.",
          "The signed sums are 0, ±8, ±(4+2i) and ±(4−2i). These mark seven distinct points in the complex plane, so 132 is the greatest value that works."
        ],
        "zh-Hans": [
          "分别选三次多项式三个根的一个平方根，记作 s₁、s₂、s₃。把三个符号同时反转，和也变号。非零和值成对出现，所以七个不同的和值中一定有零。",
          "从互为相反数的四对和值中各取一个代表式相乘。令 rⱼ=sⱼ²，所选乘积为 (2s₂s₃)²−(r₂+r₃−r₁)²。设 e₁ 为三根之和，e₂ 为两根乘积之和，则 4e₂−e₁²=0。",
          "由韦达定理，e₁=n/6，e₂=n−11。代入得 n²−144n+1584=0，即 (n−12)(n−132)=0。检验较大的候选值。",
          "n=132 时，多项式分解为 (x−16)(x²−6x+25)。三个根为 16、3+4i、3−4i，分别可取平方根 4、2+i、2−i。",
          "改变符号后，和值为 0、±8、±(4+2i)、±(4−2i)。它们对应复平面上七个不同的点，所以满足条件的最大值是 132。"
        ]
      }),
    "2026|II|12": reviewedEntry(2026,"II",12,223,
      {"zh-Hans":"四面体与球心",ko:"사면체와 구의 중심",en:"Tetrahedra and sphere centers"},
      {"zh-Hans":["对称坐标", "外接球心", "内切球心到平面的距离"],ko:["대칭 좌표", "외접구의 중심", "면까지 거리"],en:["symmetric coordinates", "circumsphere center", "distances to face planes"]},
      {
        "ko": [
          "길이 10과 18은 각각 두 면에 나오므로 각 길이의 모서리가 하나씩 있습니다. 두 모서리가 한 꼭짓점에서 만나면 같은 면에 들어가지만, 그런 면은 없습니다. 따라서 서로 마주 보는 모서리입니다.",
          "길이 10인 AB를 높이 12의 x축 방향, 길이 18인 CD를 높이 0의 y축 방향에 놓습니다. 나머지 네 모서리의 길이 제곱은 5²+9²+12²=250입니다. 두 대칭면의 교선인 z축에 두 구의 중심이 놓입니다.",
          "외접구의 중심 S=(0,0,s)는 A와 C에서 같은 거리에 있습니다. SA²=SC²에서 25+(12−s)²=81+s²이므로 s=11/3입니다.",
          "내접구의 중심 R=(0,0,t)에서 면 ABC와 ACD로 수선을 내립니다. 두 면의 방정식을 쓰면 거리 조건은 (36−3t)/5=5t/13이므로 t=117/16입니다. 대칭인 나머지 두 면까지의 거리도 같습니다.",
          "두 중심은 같은 축 위에 있으므로 RS=117/16−11/3=175/48입니다. 이 분수는 기약분수이므로 분자와 분모를 더하면 223입니다."
        ],
        "en": [
          "Lengths 10 and 18 each occur in two faces, so there is one edge of each length. If the edges shared a vertex, a face would contain both lengths. No face does, so they are opposite edges.",
          "Put AB parallel to the x-axis at height 12 and CD parallel to the y-axis at height 0. Each of the four other edges has squared length 5²+9²+12²=250. Both sphere centres lie on the z-axis by the two reflection symmetries.",
          "The circumsphere centre S=(0,0,s) is equally far from A and C. Setting SA²=SC² gives 25+(12−s)²=81+s², so s=11/3.",
          "Drop perpendiculars from the insphere centre R=(0,0,t) to faces ABC and ACD. Their plane equations give equal distances (36−3t)/5=5t/13, so t=117/16. Reflection gives the same distance to each remaining face.",
          "The centres lie on the same axis. Their distance is RS=117/16−11/3=175/48 in lowest terms, so the numerator plus the denominator is 223."
        ],
        "zh-Hans": [
          "长度 10 和 18 各出现在两个面上，因此各有一条棱。若这两条棱共用一个顶点，必有一个面同时包含这两个长度。题中没有这样的面，所以它们是对棱。",
          "把 AB 沿 x 轴方向放在高度 12 处，把 CD 沿 y 轴方向放在高度 0 处。其余四条棱的长度平方都为 5²+9²+12²=250。两个球心都在两个对称面的交线，即 z 轴上。",
          "外接球球心 S=(0,0,s) 到 A、C 等距。由 SA²=SC² 得 25+(12−s)²=81+s²，所以 s=11/3。",
          "从内切球球心 R=(0,0,t) 向面 ABC、ACD 作垂线。由平面方程得等距条件 (36−3t)/5=5t/13，所以 t=117/16。由对称性，到其余两个面的距离也相等。",
          "两个球心在同一条轴上，所以 RS=117/16−11/3=175/48。分数已经最简，分子与分母相加得 223。"
        ]
      }),
    "2026|II|13": reviewedEntry(2026,"II",13,107,
      {"zh-Hans":"集合映射与乘法原理",ko:"집합의 일대일 대응과 곱셈 원리",en:"Set injections and the multiplication principle"},
      {"zh-Hans":["连续数段与链", "映射碰撞", "质因数分解优化"],ko:["연속 블록과 사슬", "함수값 충돌", "소인수분해 최적화"],en:["blocks and chains", "collisions of images", "prime-factor optimization"]},
      {
        "ko": [
          "각 원소 x는 S에 속하지 않는 x−1 또는 x+1과 짝을 이룹니다. 연속한 세 수가 모두 S에 있으면 가운데 수와 짝을 이룰 수가 없습니다. 따라서 연속한 수의 묶음에는 원소가 한 개 또는 두 개만 있습니다.",
          "두 묶음 사이에 수가 하나 비어 있으면 두 묶음이 같은 수를 고를 수 있으므로 하나의 사슬로 봅니다. 오른쪽을 고른 다음 왼쪽을 고르면 같은 수가 겹칩니다. 따라서 원소가 하나인 묶음 k개의 사슬에서는 왼쪽으로 옮기는 묶음의 수를 0에서 k까지 고를 수 있고, 짝 집합은 k+1개입니다.",
          "원소가 두 개인 묶음은 두 바깥쪽 수와 짝을 이룹니다. 이런 묶음이 사슬에 하나면 다른 모든 짝이 결정되고, 두 개 이상이면 겹침을 피할 수 없습니다. 그러므로 선택을 만드는 사슬의 k+1을 곱하면 4040입니다. 인수 gh를 g와 h로 나누면 필요한 원소 수는 gh−1에서 (g−1)+(h−1)로 줄어듭니다.",
          "4040의 소인수 2, 2, 2, 5, 101에 대응하는 필요한 원소 수는 1, 1, 1, 4, 100입니다. 이 크기의 사슬을 충분히 띄워 놓으면 실제로 짝 집합이 4040개 생깁니다. 따라서 S의 원소 수는 최소 107입니다."
        ],
        "en": [
          "Each x in S must be paired with x−1 or x+1 outside S. If three consecutive integers belong to S, the middle integer has no partner. So a block of consecutive integers in S contains one or two elements.",
          "Blocks separated by one missing integer compete for the same partner, so join them into a chain. A right choice followed by a left choice would repeat a partner. In a chain of k singletons, choose how many initial blocks move left, from zero to k. The remaining blocks move right, giving k+1 different sets of partners.",
          "A two-element block must use both its outside neighbours. One such block fixes the whole chain and two force a collision. Multiply the k+1 counts from the chains with choices to get 4040. Splitting a composite factor gh into g and h cuts the number of elements from gh−1 to (g−1)+(h−1).",
          "The prime factors 2, 2, 2, 5 and 101 require chains with 1, 1, 1, 4 and 100 elements. Separate those chains far enough, and the choices multiply to exactly 4040. The minimum number of elements in S is 107."
        ],
        "zh-Hans": [
          "S 中每个 x 都须与 S 之外的 x−1 或 x+1 配对。若三个连续整数都在 S 中，中间的整数无法配对。因此，S 中每个连续整数数段只能含一个或两个元素。",
          "两数段之间只空一个整数时，它们可能选到同一个配对数，因此把它们连成一条链。相邻两段先向右、再向左会选到同一个数。一条包含 k 个单元素数段的链中，可让最前面的 0 到 k 段向左，其余向右，得到 k+1 种不同的配对集合。",
          "双元素数段必须各自与外侧的两个邻数配对。链中若有一段这样的数段，整条链的配对就确定了。若有两段，就必然发生冲突。把有选择的各链的 k+1 相乘，结果为 4040。把合数因数 gh 拆成 g 和 h，所需元素由 gh−1 减为 (g−1)+(h−1)。",
          "4040 的质因数 2、2、2、5、101 对应 1、1、1、4、100 个元素。让这五条链相隔足够远，就能得到恰好 4040 种配对集合，所以 S 最少含 107 个元素。"
        ]
      }),
    "2026|II|14": reviewedEntry(2026,"II",14,157,
      {"zh-Hans":"自定义运算与有序分拆",ko:"정의된 연산과 순서 있는 분할",en:"Defined operations and ordered compositions"},
      {"zh-Hans":["前缀奇偶性", "被减项总和", "分段计数"],ko:["앞부분 합의 홀짝", "빼는 항의 합", "구간별 세기"],en:["prefix parity", "sum of subtracted terms", "segment counting"]},
      {
        "ko": [
          "같은 항을 더할 때와 뺄 때 누적값의 홀짝은 같습니다. 따라서 앞부분 합이 홀수이고 다음 항이 짝수일 때만 뺍니다. 최종값은 12에서 뺀 항의 합을 두 번 빼므로 그 합이 6이어야 합니다.",
          "홀수 항 2m개에서 앞부분 합의 홀짝이 번갈아 바뀝니다. 홀수인 구간 m개에는 빼는 짝수 항이, 짝수인 구간 m+1개에는 더하는 짝수 항이 들어갑니다. 홀수 항의 합이 A이면 두 종류의 구간에 들어갈 짝수 항의 합은 각각 6, 6−A입니다.",
          "짝수 항을 절반으로 줄여 세면 순서 있는 r개 구간에 합 t를 놓는 방법을 fᵣ(t)라 할 수 있습니다. 합 3을 놓을 때 한 구간에 모두 놓거나, 2와 1로 나누거나, 세 구간에 1씩 놓습니다. 따라서 f₁(3)=4, f₂(3)=12, f₃(3)=25입니다.",
          "홀수 항 2m개의 합 A를 만드는 방법은 각 항에서 1을 빼고 2로 나눈 뒤 배분하여 셉니다. 그 경우의 수에 fₘ(3)과 fₘ₊₁((6−A)/2)를 곱합니다. 예를 들어 (m,A)=(1,2)에서는 홀수 항이 모두 1이고 f₂(2)=5이므로 1×4×5입니다.",
          "가능한 여섯 (m,A)의 경우의 수를 더하면 20+16+12+36+48+25=157입니다."
        ],
        "en": [
          "Adding and subtracting the same term give the same parity. So an even term is subtracted exactly when the ordinary prefix sum is odd. The result is 12 minus twice the sum of the subtracted terms, so they must total 6.",
          "The 2m odd terms switch parity, leaving m gaps with odd prefix sums and m+1 with even sums. The even terms in the first group are subtracted and total 6. If the odd terms total A, the second group totals 6−A.",
          "Halve the even terms. Let fᵣ(t) count ways to put ordered lists with total t into r gaps. To place a total of 3, put it all in one gap, split it as 2 and 1, or put 1 in each of three gaps. This gives f₁(3)=4, f₂(3)=12 and f₃(3)=25.",
          "For each (m,A), count the choices of odd terms by subtracting 1 from each term, halving and distributing the remainder. Multiply by fₘ(3) and fₘ₊₁((6−A)/2). For (1,2) the odd terms are both 1 and f₂(2)=5, giving 1×4×5.",
          "Add the counts for the six possible pairs (m,A). The result is 20+16+12+36+48+25=157."
        ],
        "zh-Hans": [
          "加上或减去同一项，所得值的奇偶性相同。因此，只有当前缀和为奇数且下一项为偶数时，才减去该偶数项。最终值等于 12 减去被减各项总和的两倍，所以被减各项的和必须为 6。",
          "每遇到一个奇数项，前缀和的奇偶性就改变。2m 个奇数项之间及两端形成 m 个前缀和为奇数的区段，以及 m+1 个前缀和为偶数的区段。若奇数项的和为 A，两类区段中的偶数项分别合计 6 和 6−A。",
          "把偶数项除以 2。设 fᵣ(t) 为把总和为 t 的有序数列放进 r 个区段的排法数。总和 3 可放进同一区段、分成 2 和 1，或让三个区段各取 1。因此 f₁(3)=4，f₂(3)=12，f₃(3)=25。",
          "固定 (m,A)，从每个奇数项减 1 再除以 2，将余量分配给各项即可数出奇数项的排法。再乘 fₘ(3) 和 fₘ₊₁((6−A)/2)。例如 (1,2) 时两个奇数项都是 1，f₂(2)=5，乘积为 1×4×5。",
          "把六种 (m,A) 的排法数相加，得 20+16+12+36+48+25=157。"
        ]
      }),
    "2026|II|15": reviewedEntry(2026,"II",15,393,
      {"zh-Hans":"模运算与有限几何",ko:"나머지와 유한 기하",en:"Modular arithmetic and finite geometry"},
      {"zh-Hans":["模3下的±1表示", "Fano平面", "按0的位置分类"],ko:["mod 3의 ±1 표현", "파노 평면", "0인 위치별 분류"],en:["±1 representation modulo 3", "Fano plane", "casework by zero positions"]},
      {
        "ko": [
          "3으로 나눈 나머지를 계산할 때 1, 2, 3을 각각 +1, −1, 0으로 씁니다. 그림의 일곱 줄은 각 곱에 들어가는 세 위치를 나타냅니다. 서로 다른 두 위치는 정확히 한 줄에 함께 놓입니다.",
          "0의 개수를 k라 둡니다. k=7이면 1가지, k=6이면 항의 합이 0이 될 수 없어 0가지입니다. k=5이면 남은 두 부호가 반대라 21×2=42가지입니다. k=4이면 세 부호가 모두 같아야 하고 세 위치가 한 줄이면 곱이 남으므로 (35−7)×2=56가지입니다.",
          "k=3에서는 0이 아닌 네 자리의 부호가 둘씩 갈립니다. 0인 세 자리가 한 줄이면 모든 줄이 그 줄과 만나 곱의 합은 0입니다. 세 자리가 한 줄에 없으면 그 자리를 피하는 줄이 하나라 조건을 만족하지 못합니다. 따라서 7×6=42가지입니다.",
          "k=2에서는 네 부호가 같고 하나만 다릅니다. 0인 두 자리를 피하는 두 줄은 한 점에서 만납니다. 두 곱이 서로 반대가 되려면 다른 부호가 교점을 제외한 네 자리 중 하나에 있어야 하므로 21×4×2=168가지입니다.",
          "0이 하나일 때 부호가 모두 같으면 네 곱이 같아 조건을 만족하지 못합니다. 부호가 셋씩 갈리면 네 줄을 꼭짓점, 음수인 교점을 변으로 둡니다. 세 변이 경로를 이룰 때만 차수가 홀수인 꼭짓점이 두 개입니다. 경로는 (4!)/2=12개이므로 7×12=84가지입니다.",
          "0이 없으면 음수는 두 개 또는 다섯 개입니다. 음수 둘이 함께 든 줄은 양수이므로 나머지 3+3−2=4줄에서 곱이 음수입니다. 부호를 모두 바꾸면 음수인 곱은 세 개입니다. 두 경우 모두 곱의 합은 3의 배수가 아닙니다.",
          "0의 개수별 경우의 수를 모두 더하면 1+42+56+42+168+84=393입니다."
        ],
        "en": [
          "Work modulo 3 with the values 1, 2 and 3 written as +1, −1 and 0. Each of the seven lines marks the three positions in one product. Every pair of positions shares exactly one line.",
          "Let k count the zeros. Seven zeros give one arrangement. One nonzero term fails. For k=5 the two signs must oppose, giving 42. For k=4 the three signs must agree and their positions cannot form a line, giving 56.",
          "With three zeros, the other signs split 2–2. Zeros on one line meet all seven lines, so every product vanishes. For noncollinear zeros, exactly one line avoids them and its product survives. Thus 7×6=42.",
          "For k=2 there is one minority sign among the five nonzero entries. Two lines avoid the zeros and meet at one point. Their products cancel exactly when the minority sign is off the intersection. This gives 21×4×2=168.",
          "With one zero, equal signs fail. For a 3–3 split, use the four surviving lines as vertices and minus positions as edges. Exactly two products are negative only when the three edges form a path. There are (4!)/2=12 paths per zero, giving 84.",
          "With no zeros, two or five entries must be negative. Two negatives share a positive triple, leaving 3+3−2=4 negative products. Reversing all signs gives three. Neither count r makes 7−2r divisible by 3.",
          "Add the counts for the eight possible numbers of zeros. The total is 1+42+56+42+168+84=393."
        ],
        "zh-Hans": [
          "计算除以 3 的余数时，将 1、2、3 分别写成 +1、−1、0。图中七条线分别表示一个乘积中的三个位置。任意两个位置恰好同在一条线上。",
          "设零有 k 个。k=7 时有 1 种，k=6 时各项之和不能被 3 整除。k=5 时两个非零符号必须相反，有 21×2=42 种。k=4 时三个非零符号须相同，且三个位置不能共线，有 (35−7)×2=56 种。",
          "k=3 时，四个非零符号正负各两个。若三个零共线，每条线都与它相交，所有乘积均为零。否则恰有一条线避开这三个零，使乘积之和不能被 3 整除。因此有 7×6=42 种。",
          "k=2 时，五个非零符号中恰有一个与其他四个相反。有两条线避开零，它们交于一点。特殊符号在交点之外时，两线乘积抵消，故有 21×4×2=168 种。",
          "只有一个零时，六个符号全同不符合条件。正负各三个时，把四条线当作顶点，负号所在的交点当作边。只有三条边组成路径，才有两个奇度顶点。路径有 (4!)/2=12 条，故有 7×12=84 种。",
          "k=0 时，为使各项之和被 3 整除，负号只能有两个或五个。两个负号各在三条线上，共同的一条线为正，故有四个负乘积。把所有符号反转后，便有三个负乘积。把 r 取作 4 或 3，乘积之和 7−2r 均不能被 3 整除。",
          "将零的个数从 0 到 7 的排法数相加，得 1+42+56+42+168+84=393。"
        ]
      }),
    "2019|II|1": reviewedEntry(2019,"II",1,59,
      {"zh-Hans":"全等三角形与坐标几何",ko:"합동삼각형과 좌표기하",en:"Congruent triangles and coordinate geometry"},
      {"zh-Hans":["垂直平分线对称", "直线交点", "三角形面积"],ko:["수직이등분선 대칭", "직선의 교점", "삼각형의 넓이"],en:["reflection across a perpendicular bisector", "line intersection", "triangle area"]},
      {
        "zh-Hans": [
          "取 A=(0,0)、B=(9,0)、C=(x,y)。两段距离的平方相减，AC²−BC²=17²−10²=189，得到 18x−81=189。",
          "因此 C=(15,8)。全等对应交换 A 与 B，所以 C 关于 x=9/2 的对称点 (−6,8) 就是 D。",
          "重叠部分由 AB、AC 和 BD 围成。由对称可知 AC 与 BD 交于 x=9/2；在 AC 上，交点的高度是 (8/15)·(9/2)=12/5。",
          "底为 9，高为 12/5，面积是两者乘积的一半，即 54/5。分子与分母之和为 59。"
        ],
        "ko": [
          "A=(0,0), B=(9,0), C=(x,y)로 둡니다. AC²−BC²=17²−10²=189이고 식을 빼면 18x−81=189입니다.",
          "x=15, y=8입니다. 삼각형의 합동에서 A와 B가 서로 대응하므로 C를 직선 x=9/2에 대칭이동한 (−6,8)이 D입니다.",
          "두 삼각형이 겹치는 부분은 AB와 선분 AC, BD의 교점으로 만든 삼각형입니다. 대칭 때문에 교점의 x좌표는 9/2이고, AC에서 높이는 (8/15)·(9/2)=12/5입니다.",
          "밑변 9와 높이 12/5를 곱하고 2로 나누면 넓이는 54/5입니다. 분자와 분모의 합은 59입니다."
        ],
        "en": [
          "Set A=(0,0), B=(9,0) and C=(x,y). Subtract the squared distances: AC²−BC²=17²−10²=189 gives 18x−81=189.",
          "This gives C=(15,8). The congruence swaps A with B, so reflecting C in x=9/2 gives D=(−6,8).",
          "The overlap is bounded by AB, AC and BD. By symmetry, AC meets BD at x=9/2. Along AC the height there is (8/15)·(9/2)=12/5.",
          "Half the product of base 9 and height 12/5 is 54/5. The numerator and denominator sum to 59."
        ]
      }),
    "2019|II|2": reviewedEntry(2019,"II",2,107,
      {"zh-Hans":"递推概率",ko:"확률의 점화식",en:"Probability recurrence"},
      {"zh-Hans":["互斥路径", "递推关系", "分数化简"],ko:["서로 겹치지 않는 경로", "점화식", "분수 약분"],en:["disjoint paths", "recurrence", "fraction reduction"]},
      {
        "zh-Hans": [
          "设 pₖ 是到达第 k 片荷叶的概率。最后一次跳跃可以从 k−1 向前跳一步，或从 k−2 向前跳两步。相加得 pₖ=(pₖ₋₁+pₖ₋₂)/2。",
          "青蛙从第 1 片荷叶出发，第一跳到第 2 片的概率为二分之一，所以 p₁=1、p₂=1/2。接着得到 p₃=3/4、p₄=5/8。",
          "继续计算可得 p₅=11/16、p₆=21/32、p₇=43/64。43 与 64 互质，所求和为 107。"
        ],
        "ko": [
          "pₖ를 k번 연잎에 도착할 확률이라 둡니다. 마지막 점프는 k−1에서 한 칸 또는 k−2에서 두 칸입니다. 두 경우의 확률을 더하면 pₖ=(pₖ₋₁+pₖ₋₂)/2입니다.",
          "1번에서 시작하므로 p₁=1이고, 첫 점프가 한 칸일 확률은 1/2이므로 p₂=1/2입니다. 두 값으로 p₃=3/4, p₄=5/8을 구합니다.",
          "같은 방식으로 p₅=11/16, p₆=21/32, p₇=43/64를 얻습니다. 43과 64는 서로소이므로 합은 107입니다."
        ],
        "en": [
          "Let pₖ be the probability of visiting pad k. The last jump comes either one pad from k−1 or two pads from k−2. Add the separate probabilities: pₖ=(pₖ₋₁+pₖ₋₂)/2.",
          "The frog starts on pad 1, and its first jump reaches pad 2 with probability one-half. So p₁=1 and p₂=1/2. The next values are p₃=3/4 and p₄=5/8.",
          "Continue to p₅=11/16, p₆=21/32 and p₇=43/64. Since 43 and 64 have no common factor greater than 1, their sum is 107."
        ]
      }),
    "2019|II|3": reviewedEntry(2019,"II",3,96,
      {"zh-Hans":"质因数分解与因数个数",ko:"소인수분해와 약수의 개수",en:"Prime factorization and divisor counts"},
      {"zh-Hans":["质数因子定位", "有序因数组", "乘法原理"],ko:["소수 인수의 위치", "순서 있는 약수 쌍", "곱셈 원리"],en:["locating a prime factor", "ordered factor pairs", "multiplication principle"]},
      {
        "zh-Hans": [
          "因为 cde=71 是质数，c、d、e 中一个为 71，另外两个为 1。但 c 整除 70，e 整除 72，所以 c=e=1、d=71。",
          "由 ab=70=2·5·7，可选的因数 a 有 2·2·2=8 个。由 fg=72=2³·3²，可选的因数 f 有 4·3=12 个。",
          "确定 a 和 f 后，b 和 g 分别随之确定。两次选择独立，因此共有 8·12=96 个解。"
        ],
        "ko": [
          "cde=71에서 71은 소수이므로 c,d,e 중 하나가 71이고 나머지는 1입니다. 그런데 c|70, e|72이므로 c=e=1, d=71입니다.",
          "ab=70=2·5·7에서 a의 약수 선택은 2·2·2=8가지입니다. fg=72=2³·3²에서 f의 약수 선택은 4·3=12가지입니다.",
          "a와 f를 정하면 b와 g가 각각 정해집니다. 두 선택을 곱하면 8·12=96가지입니다."
        ],
        "en": [
          "Since cde=71 is prime, one of c,d,e is 71 and the other two are 1. But c divides 70 and e divides 72, so c=e=1 and d=71.",
          "For ab=70=2·5·7, the divisor a has 2·2·2=8 choices. For fg=72=2³·3², the divisor f has 4·3=12 choices.",
          "Choosing a and f fixes b and g respectively. The choices are independent, so there are 8·12=96 solutions."
        ]
      }),
    "2019|II|4": reviewedEntry(2019,"II",4,187,
      {"zh-Hans":"概率与完全平方数",ko:"확률과 완전제곱수",en:"Probability and perfect squares"},
      {"zh-Hans":["质因数指数奇偶", "按出现次数分类", "有限计数"],ko:["소인수 지수의 홀짝", "나온 횟수별 분류", "경우의 수 세기"],en:["parity of prime exponents", "casework by frequency", "finite counting"]},
      {
        "zh-Hans": [
          "乘积为完全平方数时，2、3、5 的指数必须都是偶数。因此 5 只能出现零次、两次或四次。",
          "在其他点数中，1 和 4 对应的两个指数都是偶数。2、3、6 各对应其余三种奇偶组合之一。",
          "没有 5 时，前三次决定第四次的奇偶组合。若前三次的两个指数已为偶数，第四次多一种点数可选。这有 2³+3·2·3+3!=32 种，共 125+32=157 种。有两个 5 时有 6·(2²+3)=42 种。四个 5 有 1 种。",
          "概率为 (157+42+1)/6⁴=25/162。分子与分母相加得 187。"
        ],
        "ko": [
          "곱이 완전제곱수가 되려면 2, 3, 5의 지수가 모두 짝수여야 합니다. 5가 나오는 횟수는 0, 2, 4회만 가능합니다.",
          "5를 빼고 보면 1과 4는 2와 3의 지수 홀짝이 모두 짝수입니다. 2, 3, 6은 나머지 세 가지 홀짝 조합을 각각 한 번씩 나타냅니다.",
          "5가 없으면 처음 세 번의 5³=125가지에, 마지막 눈이 두 가지인 2³+3·2·3+3!=32가지를 더합니다. 5가 2개면 6·(2²+3)=42가지, 4개면 1가지입니다.",
          "조건을 만족하는 157+42+1=200가지를 6⁴=1296으로 나누면 25/162입니다. 분자와 분모의 합은 187입니다."
        ],
        "en": [
          "A square product needs even exponents of 2, 3 and 5. Therefore the number of rolls showing 5 must be zero, two, or four.",
          "Among the other faces, 1 and 4 have both exponents even. The faces 2, 3 and 6 each give one of the three other parity patterns.",
          "With no 5s, 125 triples each give one final face, and 2³+3·2·3+3!=32 give a second face. Two 5s give 6·(2²+3)=42 outcomes. Four 5s give one.",
          "The probability is (157+42+1)/6⁴=25/162. Adding 25 and 162 gives 187."
        ]
      }),
    "2019|II|5": reviewedEntry(2019,"II",5,520,
      {"zh-Hans":"有限排列与环形计数",ko:"제한된 순열과 원형 세기",en:"Restricted permutations and cyclic counting"},
      {"zh-Hans":["偶数位置构成环", "相邻位置冲突", "分块计数"],ko:["짝수 좌석의 순환", "이웃 자리 충돌", "블록별 세기"],en:["cycle of even seats", "adjacency conflicts", "block counting"]},
      {
        "zh-Hans": [
          "先从六个偶数号座位选出两个空位。每位顾问坐在其大使左边或右边紧邻的奇数号座位。",
          "一段连续坐了 k 位大使的偶数号座位中，先选右再选左会发生顾问座位冲突。开头选左的座位数可为 0 到 k，所以有 k+1 种安排。",
          "两个空偶数号座位之间较短的一段可有 0、1、2 个已占的偶数号座位。空位选法分别有 6、6、3 种，顾问安排分别有 5、2·4、3·3 种。",
          "座位模式有 6·5+6·8+3·9=105 种。再用 4! 种方式安排四对大使与顾问，共 2520 种，除以 1000 的余数是 520。"
        ],
        "ko": [
          "짝수 좌석 여섯 자리 중 대사가 앉지 않을 두 자리를 먼저 고릅니다. 각 대사의 고문은 바로 왼쪽 또는 오른쪽 홀수 좌석에 앉습니다.",
          "연속으로 차 있는 k개의 짝수 자리에서 오른쪽 다음에 왼쪽을 고르면 같은 고문 자리를 두 번 쓰게 됩니다. 왼쪽을 고르는 자리 수가 0부터 k까지 가능하므로 k+1가지입니다.",
          "빈 두 자리 사이의 짧은 쪽에 있는 짝수 자리가 0, 1, 2개인 경우를 셉니다. 빈 자리 선택은 6, 6, 3가지이고 고문 좌석 배정은 각각 5, 2·4, 3·3가지입니다.",
          "배정은 6·5+6·8+3·9=105가지입니다. 대사와 그 고문을 묶어 4!가지로 배치하면 2520이고 1000으로 나눈 나머지는 520입니다."
        ],
        "en": [
          "First choose two of the six even chairs to leave empty. Each advisor sits in the odd chair immediately to the left or right of their ambassador.",
          "On a block of k occupied even chairs, a right choice followed by a left choice would use the same odd chair twice. The number of initial left choices can be any integer from 0 to k, so there are k+1 assignments.",
          "The shorter interval between the empty even chairs contains zero, one, or two occupied even chairs. There are 6, 6, or 3 pairs of empty chairs and 5, 2·4, or 3·3 advisor patterns respectively.",
          "This gives 6·5+6·8+3·9=105 chair patterns. Assign the four named ambassador-advisor pairs in 4! ways to get 2520. The remainder is 520."
        ]
      }),
    "2019|II|6": reviewedEntry(2019,"II",6,216,
      {"zh-Hans":"对数与方程组",ko:"로그와 연립방정식",en:"Logarithms and a system of equations"},
      {"zh-Hans":["换底公式", "对数运算", "代换消元"],ko:["밑 변환 공식", "로그 성질", "치환과 소거"],en:["change of base", "logarithm rules", "substitution and elimination"]},
      {
        "zh-Hans": [
          "设 y=log_b x。第二个方程换底后为 y/log_b y=54，所以 log_b y=y/54。",
          "利用对数的乘积与幂的性质，第一个方程成为 y/2+log_b y=56/3。代入得 y/2+y/54=56/3。",
          "解得 y=36，所以 log_b36=2/3。因此 b=(√36)³=216。"
        ],
        "ko": [
          "y=log_b x라 둡니다. 두 번째 식에서 밑 변환 공식을 적용하면 y/log_b y=54이므로 log_b y=y/54입니다.",
          "첫 번째 식에서 곱의 로그와 거듭제곱의 로그를 풀면 y/2+log_b y=56/3입니다. 앞에서 구한 값을 넣으면 y/2+y/54=56/3이 됩니다.",
          "식을 풀면 y=36이고 log_b36=2/3입니다. 따라서 b=(√36)³=216입니다."
        ],
        "en": [
          "Put y=log_b x. Changing bases in the second equation gives y/log_b y=54, so log_b y=y/54.",
          "The product and power rules make the first equation y/2+log_b y=56/3. Substituting gives y/2+y/54=56/3.",
          "Solve to get y=36 and log_b36=2/3. Hence b=(√36)³=216."
        ]
      }),
    "2019|II|7": reviewedEntry(2019,"II",7,715,
      {"zh-Hans":"相似三角形与平行线",ko:"닮은삼각형과 평행선",en:"Similar triangles and parallel lines"},
      {"zh-Hans":["截线长度比例", "重心坐标", "周长按比例缩放"],ko:["평행선분의 비", "무게중심 좌표", "둘레의 비례"],en:["parallel-segment ratios", "barycentric coordinates", "perimeter scaling"]},
      {
        "zh-Hans": [
          "每条平行截线在相应顶点处截出一个与 ABC 相似的小三角形。对应边之比分别是 55/220=1/4、45/180=1/4 和 15/120=1/8。",
          "设 α 为到 BC 的有向高度除以 A 到 BC 的高度，同理定义 β、γ，三者之和为 1。三条截线分别满足 α=3/4、β=3/4、γ=7/8。",
          "新三角形与 BC 平行的边上，一个端点的 β=3/4，另一端点的 β=1−3/4−7/8=−5/8。两值相减就是边长之比 11/8。",
          "三条对应边分别平行，所以两个三角形相似。新三角形的周长为 (120+220+180)·11/8=715。"
        ],
        "ko": [
          "평행선은 꼭짓점에서 원래 삼각형과 닮은 작은 삼각형을 만듭니다. 평행 절단선의 길이 비는 55/220=1/4, 45/180=1/4, 15/120=1/8입니다.",
          "BC에서 잰 높이를 꼭짓점 A의 높이로 나눈 값을 α라 하고, β와 γ도 같은 방식으로 정합니다. 세 값의 합은 1입니다. 세 평행선에서는 α=3/4, β=3/4, γ=7/8입니다.",
          "새 삼각형의 BC와 평행한 변을 봅니다. 이 변의 한 끝에서는 β=3/4이고, 다른 끝에서는 β=1−3/4−7/8=−5/8입니다. 이 차이는 BC에 대한 길이의 비인 11/8입니다.",
          "세 변이 원래 변과 각각 평행하므로 두 삼각형은 닮음입니다. 새 둘레는 (120+220+180)·11/8=715입니다."
        ],
        "en": [
          "Each parallel cut makes a smaller triangle similar to ABC at a vertex. The side ratios are 55/220=1/4, 45/180=1/4 and 15/120=1/8.",
          "Let α be the signed height from BC divided by the height of A, and define β and γ likewise. Their sum is 1. On the cut lines these heights are α=3/4, β=3/4 and γ=7/8 respectively.",
          "On the new side parallel to BC, one endpoint has β=3/4. The other has β=1−3/4−7/8=−5/8. Their difference is the side-length ratio 11/8.",
          "All three sides are parallel to their corresponding sides of ABC, so the triangles are similar. The new perimeter is (120+220+180)·11/8=715."
        ]
      }),
    "2019|II|8": reviewedEntry(2019,"II",8,53,
      {"zh-Hans":"复数与单位根",ko:"복소수와 단위근",en:"Complex numbers and roots of unity"},
      {"zh-Hans":["六次单位根", "系数比较", "整数上界"],ko:["6차 단위근", "실수부·허수부 비교", "계수의 상한"],en:["sixth roots of unity", "coefficient comparison", "integer bounds"]},
      {
        "zh-Hans": [
          "ω=(1+i√3)/2 在单位圆上，辐角为 60°，所以 ω⁶=1。2016 是 6 的倍数，因此 f(ω)=aω²+bω+c。",
          "ω 与 ω² 的实部分别是 1/2 与 −1/2，虚部都是 √3/2。比较虚部得 (a+b)√3/2=2019√3。",
          "由 a+b=4038，且 a、b 各不超过 2019，得 a=b=2019。两项的实部相消，所以 c=2015。",
          "于是 f(1)=2019+2019+2015=6053。除以 1000 的余数为 53。"
        ],
        "ko": [
          "ω=(1+i√3)/2는 편각이 60°인 단위원 위 점이므로 ω⁶=1입니다. 2016은 6의 배수이므로 f(ω)=aω²+bω+c입니다.",
          "ω의 실수부는 1/2이고 ω²의 실수부는 −1/2입니다. 두 허수부는 √3/2로 같습니다. 따라서 (a+b)√3/2=2019√3입니다.",
          "a+b=4038이고 a,b가 각각 2019 이하이므로 a=b=2019입니다. 그러면 aω²+bω의 실수부가 0이므로 c=2015입니다.",
          "f(1)=2019+2019+2015=6053입니다. 1000으로 나눈 나머지는 53입니다."
        ],
        "en": [
          "The point ω=(1+i√3)/2 has argument 60° and modulus 1, so ω⁶=1. Since 2016 is divisible by 6, f(ω)=aω²+bω+c.",
          "The real parts of ω and ω² are 1/2 and −1/2. Both have imaginary part √3/2. Matching imaginary parts gives (a+b)√3/2=2019√3.",
          "From a+b=4038 and the upper bound 2019 on each coefficient, both a and b equal 2019. Their contributions to the real part cancel, so c=2015.",
          "Now f(1)=2019+2019+2015=6053. Its remainder modulo 1000 is 53."
        ]
      }),
    "2019|II|9": reviewedEntry(2019,"II",9,472,
      {"zh-Hans":"因数个数与分类",ko:"약수의 개수와 경우 분류",en:"Divisor counts and case analysis"},
      {"zh-Hans":["20整除条件", "质因数指数", "因数个数乘积"],ko:["20의 배수 조건", "소인수 지수", "약수 개수의 곱"],en:["divisibility by 20", "prime exponents", "multiplicative divisor count"]},
      {
        "zh-Hans": [
          "写 n=2ᵃ·5ᵇ·u，且 gcd(u,10)=1。因为 20 整除 n，所以 a≥2、b≥1；因数个数为 (a+1)(b+1)τ(u)=20。",
          "a+1 可能为 4、5、10、20。取 4 或 10 时，最小的 n 分别为 5000 或 2560；取 20 时需要 b+1=1。",
          "取 a+1=5 时，(b+1)τ(u)=4。b+1=4 得 n=2000；b+1=2 得 n=80p，其中 p 是小于 25 且不等于 2 或 5 的质数。",
          "符合条件的质数 3、7、11、13、17、19、23 之和为 93。因此 S=2000+80·93=9440，S/20=472。"
        ],
        "ko": [
          "n=2ᵃ·5ᵇ·u, gcd(u,10)=1이라 둡니다. 20의 배수이므로 a≥2, b≥1이고 약수 개수는 (a+1)(b+1)τ(u)=20입니다.",
          "a+1의 후보는 4, 5, 10, 20입니다. 4와 10은 가장 작은 n부터 각각 5000과 2560이고, 20이면 b+1≥2를 만족할 수 없습니다.",
          "a+1=5이면 (b+1)τ(u)=4입니다. b+1=4에서 n=2000, b+1=2에서 n=80p가 됩니다. p는 2,5 이외의 25 미만 소수입니다.",
          "해당 소수 3, 7, 11, 13, 17, 19, 23의 합은 93입니다. S=2000+80·93=9440이므로 S/20=472입니다."
        ],
        "en": [
          "Write n=2ᵃ·5ᵇ·u with gcd(u,10)=1. Divisibility by 20 requires a≥2 and b≥1. The divisor count is (a+1)(b+1)τ(u)=20.",
          "The candidates for a+1 are 4, 5, 10 and 20. The cases 4 and 10 give n at least 5000 and 2560 respectively. The case 20 would require b+1=1.",
          "At a+1=5, we have (b+1)τ(u)=4. The case b+1=4 gives n=2000. The case b+1=2 gives n=80p with p a prime below 25 other than 2 or 5.",
          "The allowed primes 3, 7, 11, 13, 17, 19 and 23 sum to 93. Thus S=2000+80·93=9440 and S/20=472."
        ]
      }),
    "2019|II|10": reviewedEntry(2019,"II",10,547,
      {"zh-Hans":"正切周期与模运算",ko:"탄젠트의 주기와 나머지",en:"Tangent periodicity and modular arithmetic"},
      {"zh-Hans":["周期180度", "符号区间", "模7轨道"],ko:["180도 주기", "부호 구간", "mod 7 순환"],en:["180-degree period", "sign intervals", "orbit modulo 7"]},
      {
        "zh-Hans": [
          "从 8θ 开始，相当于把原来的符号序列向后移三项。按周期 180° 取余不改变正切的符号，而且正切为正，所以余角在 0° 与 90° 之间。",
          "由唯一性，8θ≡θ (mod 180°)。因此 θ=180k/7，锐角条件只允许 k=1、2、3。",
          "把各 k 逐次乘以 2 并取模 7 的余数。从 1、2 出发依次得 1,2,4 和 2,4,1，都不符合条件。只有 3,6,5 给出正、负、负。",
          "余数每三项循环一次，所以 k=3 对所有 n 成立。角度是 540/7°，分子与分母之和为 547。"
        ],
        "ko": [
          "8θ는 세 번 두 배 한 각이므로 θ와 같은 부호 순서에서 시작합니다. 탄젠트의 주기 180°로 줄인 각은 탄젠트가 양수이므로 0°와 90° 사이입니다.",
          "조건을 만족하는 각은 하나뿐이므로 8θ≡θ (mod 180°)입니다. 따라서 θ=180k/7이고 0°<θ<90°에서 k=1, 2, 3입니다.",
          "k에 2를 곱하며 7로 나눈 나머지를 적습니다. k=1은 1,2,4이고 k=2는 2,4,1이어서 처음 세 부호가 맞지 않습니다. k=3의 3,6,5만 양·음·음이 됩니다.",
          "나머지가 세 단계마다 반복하므로 k=3은 모든 n에 대해 성립합니다. θ=540/7°이므로 분자와 분모를 더하면 547입니다."
        ],
        "en": [
          "Angles starting at 8θ follow the same sign pattern, three terms later. Reducing 8θ modulo 180° preserves tangent signs and puts it between 0° and 90° since its tangent is positive.",
          "The problem gives uniqueness, so 8θ≡θ (mod 180°). Hence θ=180k/7 and the acute-angle condition leaves k=1,2,3.",
          "Double each k and reduce modulo 7. The orbits starting at 1 and 2 start with 1,2,4 and 2,4,1, which fail. Only 3,6,5 gives positive, negative, negative.",
          "The orbit repeats every three terms, so k=3 works for every n. The angle is 540/7 degrees and the requested sum is 547."
        ]
      }),
    "2019|II|11": reviewedEntry(2019,"II",11,11,
      {"zh-Hans":"切线弦定理与相似",ko:"접선과 현의 각·닮음",en:"Tangent-chord angles and similarity"},
      {"zh-Hans":["切线弦定理", "相似三角形", "余弦定理"],ko:["접선과 현이 이루는 각", "닮은삼각형", "코사인 법칙"],en:["tangent-chord theorem", "similar triangles", "law of cosines"]},
      {
        "zh-Hans": [
          "设 ∠KAC=u、∠KAB=v，则 u+v=∠A。对两圆应用弦切角定理，得到 ∠KBA=u、∠KCA=v，所以 △KAB 与 △KCA 相似。",
          "设 AK=t，则 KB/t=t/KC=7/9。K 点处 KA 两侧的角各为 180°−∠A，余下 ∠BKC=2∠A。",
          "在 △ABC 中用余弦定理得 cos A=11/21。在 △BKC 中得到 BC²/t²=(7/9)²+(9/7)²−2cos(2A)。",
          "代入 cos(2A)=2cos²A−1，得 BC²/t²=64·196/63²。因为 BC=8 且 t>0，得 t=63/14=9/2，所求为 11。"
        ],
        "ko": [
          "∠KAC=u, ∠KAB=v라 두면 u+v=∠A입니다. 접선과 현이 이루는 각을 두 원에 적용하면 ∠KBA=u, ∠KCA=v입니다. 따라서 △KAB∼△KCA입니다.",
          "AK=t라 두면 KB/t=t/KC=7/9입니다. K에서 KA 양쪽의 각은 각각 180°−∠A이므로 남는 ∠BKC=2∠A입니다.",
          "△ABC에 코사인 법칙을 적용하면 cos A=11/21입니다. △BKC에서 BC²/t²=(7/9)²+(9/7)²−2cos(2A)입니다.",
          "cos(2A)=2cos²A−1을 넣으면 BC²/t²=64·196/63²입니다. BC=8, t>0이므로 t=63/14=9/2이고 답은 11입니다."
        ],
        "en": [
          "Let u=∠KAC and v=∠KAB, so u+v=∠A. Applying the tangent-chord theorem in each circle gives ∠KBA=u and ∠KCA=v. Thus KAB and KCA are similar.",
          "Write AK=t. Then KB/t=t/KC=7/9. At K the angles on either side of KA both equal 180°−∠A, leaving ∠BKC=2∠A.",
          "The law of cosines in ABC gives cos A=11/21. In BKC it gives BC²/t²=(7/9)²+(9/7)²−2cos(2A).",
          "Substitute cos(2A)=2cos²A−1 to get BC²/t²=64·196/63². Since BC=8 and t>0, we get t=63/14=9/2 and the answer is 11."
        ]
      }),
    "2019|II|12": reviewedEntry(2019,"II",12,47,
      {"zh-Hans":"整除关系与递推计数",ko:"배수 관계와 점화식 세기",en:"Divisibility and recursive counting"},
      {"zh-Hans":["首项因数", "序列缩放", "因数递推"],ko:["첫째 항의 약수", "수열의 배율 축소", "약수 기반 점화"],en:["divisibility of the first term", "sequence rescaling", "divisor recurrence"]},
      {
        "zh-Hans": [
          "设首项为 d，则每一项都是 d 的倍数。去掉首项并把其余项除以 d，得到总和 360/d−1，且新首项至少为 2。",
          "设 g(s) 计算和为 s 且首项至少为 2 的数列。s≥2 时先计一项的数列，再对 s 的每个真因数 e≥2 加上 g(s/e−1)。设 g(1)=0。",
          "按总和从小到大计算。例如 g(6)=1+g(2)=2，而 g(119)=1+g(16)+g(6)=6。",
          "遍历 360 的真因数 d，g(360/d−1) 的和为 46。再加上只有一项的数列 (360)，共 47 个。"
        ],
        "ko": [
          "첫째 항을 d라 두면 모든 항이 d의 배수입니다. 첫째 항을 빼고 뒤의 항을 d로 나누면 합이 360/d−1이고 첫째 항은 2 이상입니다.",
          "g(s)를 합이 s이고 첫째 항이 2 이상인 수열의 수라 둡니다. s≥2에서 한 항짜리 하나와, s의 2 이상인 진약수 e마다 g(s/e−1)을 더합니다. g(1)=0입니다.",
          "작은 합부터 값을 구합니다. 예를 들어 g(6)=1+g(2)=2이고, g(119)=1+g(16)+g(6)=6입니다.",
          "360의 진약수 d에서 구한 g(360/d−1)의 합은 46입니다. 한 항만 있는 수열 (360)을 더하면 47입니다."
        ],
        "en": [
          "Let d be the first term. All terms are multiples of d. Remove the first term and divide the others by d to get sum 360/d−1 and first term at least 2.",
          "Let g(s) count such sequences of sum s with first term at least 2. For s≥2 count the single-term sequence and add g(s/e−1) for each proper divisor e≥2 of s. Set g(1)=0.",
          "Calculate from smaller sums upward. For example, g(6)=1+g(2)=2 and g(119)=1+g(16)+g(6)=6.",
          "Summing g(360/d−1) over the proper divisors d of 360 gives 46. Add the one-term sequence (360) to get 47."
        ]
      }),
    "2019|II|13": reviewedEntry(2019,"II",13,504,
      {"zh-Hans":"正八边形与向量面积",ko:"정팔각형과 벡터 넓이",en:"Regular octagons and vector area"},
      {"zh-Hans":["圆弓形面积", "外法线方向", "点积的线性性质"],ko:["원분의 넓이", "바깥쪽 단위 법선", "내적의 선형성"],en:["circular-segment area", "outward unit normals", "linearity of the dot product"]},
      {
        "zh-Hans": [
          "正八边形每一边对应圆心 O 处的一个扇形，面积为 1/8。记边长为 s，各边指向外侧的单位法向量为 uᵢ。",
          "把顶点从 O 移到 P，区域面积变为 1/8−(s/2)(P·uᵢ)。沿外法向量的有向位移决定面积是增加还是减少。",
          "第一和第三个区域面积分别为 1/7、1/9，因此 (s/2)(P·u₁)=−1/56、(s/2)(P·u₃)=1/72。",
          "u₁ 与 u₃ 垂直，且 u₆=−(u₁+u₃)/√2。所以 (s/2)(P·u₆)=√2/504，第六个区域面积为 1/8−√2/504，故 n=504。"
        ],
        "ko": [
          "정팔각형의 각 변에 대해 원의 중심 O에서 부채꼴을 그리면 넓이는 1/8입니다. 변의 길이를 s, 바깥쪽 단위 법선을 uᵢ라 둡니다.",
          "꼭짓점 O를 P로 바꾸면 영역의 넓이는 법선 방향 거리 P·uᵢ에 따라 (s/2)(P·uᵢ)만큼 줄어듭니다. 바깥쪽이면 빼고 안쪽이면 더합니다.",
          "첫째와 셋째 영역의 넓이가 1/7과 1/9이므로 (s/2)(P·u₁)=−1/56과 (s/2)(P·u₃)=1/72를 얻습니다.",
          "u₁과 u₃가 직각이고 u₆=−(u₁+u₃)/√2입니다. 따라서 (s/2)(P·u₆)=√2/504이고 여섯째 넓이는 1/8−√2/504입니다. n=504입니다."
        ],
        "en": [
          "Each side of the regular octagon subtends a sector of area 1/8 at the circle center O. Write s for the side length and uᵢ for its outward unit normal.",
          "Moving the vertex O to P changes that area to 1/8−(s/2)(P·uᵢ). The signed displacement along the normal accounts for the area added or removed.",
          "Areas 1/7 and 1/9 give (s/2)(P·u₁)=−1/56 and (s/2)(P·u₃)=1/72.",
          "The first and third normals are perpendicular, and u₆=−(u₁+u₃)/√2. Thus (s/2)(P·u₆)=√2/504. The sixth area is 1/8−√2/504, so n=504."
        ]
      }),
    "2019|II|14": reviewedEntry(2019,"II",14,71,
      {"zh-Hans":"邮票组合与同余",ko:"우표 조합과 나머지",en:"Stamp combinations and modular arithmetic"},
      {"zh-Hans":["模5分组", "首次可拼金额", "必要且充分的覆盖条件"],ko:["mod 5 분류", "처음 만들 수 있는 금액", "필요충분한 연속 덮기"],en:["residue classes modulo 5", "least formable amount", "consecutive coverage criterion"]},
      {
        "zh-Hans": [
          "用 k 枚面值 n 或 n+1 分的邮票，可以得到 kn 到 kn+k 的每个整数。再加五分邮票，同一余数类中更大的金额都能拼出。",
          "设余数为 r 的最小可拼金额为 mᵣ，则该类最大的不可拼金额为 mᵣ−5。因此最大不可拼金额为 91 时，m₁=96，其余 mᵣ 都小于 96。",
          "n 的余数为 0 或 1 时，m₄>m₁；余数为 3 时，m₂>m₁。余数为 2 时，最大的起点为 m₁=2(n+1)，所以 n=47。",
          "余数为 4 时，m₁=4n 是最大起点，令其等于 96 得 n=24。两值的余数均符合条件，所以所求和为 47+24=71。"
        ],
        "ko": [
          "n과 n+1센트 우표를 k장 쓰면 kn부터 kn+k까지 만들 수 있습니다. 그 뒤 5센트 우표를 붙이면 같은 나머지의 더 큰 금액을 모두 만들 수 있습니다.",
          "각 나머지의 최소 금액을 mᵣ라 하면 그 부류의 마지막 불가능 금액은 mᵣ−5입니다. 따라서 91이 전체에서 마지막이라면 m₁=96이고 다른 mᵣ는 모두 96보다 작아야 합니다.",
          "n의 나머지가 0 또는 1이면 m₄>m₁, 3이면 m₂>m₁입니다. 나머지가 2이면 가장 큰 시작 금액은 m₁=2(n+1)이므로 n=47입니다.",
          "나머지가 4이면 m₁=4n이 가장 크므로 4n=96에서 n=24입니다. 두 수의 나머지도 각 조건과 맞으므로 합은 47+24=71입니다."
        ],
        "en": [
          "Using k stamps worth n or n+1 gives every integer from kn to kn+k. Adding five-cent stamps then gives every larger amount with the same remainder.",
          "In residue class r, let mᵣ be the first attainable amount. The last gap in that class is mᵣ−5. Thus a last gap of 91 requires m₁=96, with every other mᵣ below 96.",
          "If n has remainder 0 or 1, m₄>m₁. For remainder 3, m₂>m₁. For remainder 2, the largest is m₁=2(n+1), so n=47.",
          "For remainder 4, the largest is m₁=4n, giving n=24. Both values have the required remainder, so their sum is 47+24=71."
        ]
      }),
    "2019|II|15": reviewedEntry(2019,"II",15,574,
      {"zh-Hans":"圆幂与余弦定理",ko:"원의 거듭제곱과 코사인 법칙",en:"Power of a point and the law of cosines"},
      {"zh-Hans":["直角投影", "圆幂", "相似与余弦定理"],ko:["직각 투영", "원의 거듭제곱", "닮음과 코사인 법칙"],en:["orthogonal projections", "power of a point", "similarity and law of cosines"]},
      {
        "zh-Hans": [
          "设 k=cos A、b=AC、c=AB。由垂足得 AP=bk=u、AQ=ck=v。用两边及夹角判定 △APQ∼△ACB，所以 k·BC=PQ=25。",
          "P、Q 都在圆内，且 XP、QY 都短于 PQ，因此点的顺序是 X、P、Q、Y。由相交弦定理得 XP·PY=400、YQ·QX=525。",
          "设 w=bck。两组弦长乘积为 AP·PB=w−u² 和 AQ·QC=w−v²。因此 u²=w−400、v²=w−525，且 uv=wk。",
          "在 △APQ 中用余弦定理，625=u²+v²−2uvk，所以 wk²=w−775。把 (uv)² 写成两种形式并令其相等，得 w(w−775)=(w−400)(w−525)。",
          "解得 w=1400、k²=25/56。因为 A 是锐角，bc=w/k=560√14，所求和为 574。"
        ],
        "ko": [
          "k=cos A, b=AC, c=AB라 두면 수선의 발에서 AP=bk=u, AQ=ck=v입니다. 두 변의 비와 끼인각이 같아 △APQ∼△ACB이므로 k·BC=PQ=25입니다.",
          "P와 Q는 원 안에 있습니다. XP와 QY가 각각 PQ보다 짧으므로 순서는 X,P,Q,Y입니다. 두 현이 만나는 점에서 XP·PY=400, YQ·QX=525입니다.",
          "w=bck라 두면 두 곱은 AP·PB=w−u²와 AQ·QC=w−v²입니다. 따라서 u²=w−400, v²=w−525이고 uv=wk입니다.",
          "△APQ에 코사인 법칙을 쓰면 625=u²+v²−2uvk입니다. 대입해 wk²=w−775를 얻고, (uv)²을 두 방식으로 쓰면 w(w−775)=(w−400)(w−525)입니다.",
          "위 식에서 w=1400, k²=25/56입니다. A가 예각이므로 bc=w/k=560√14입니다. 따라서 m+n=574입니다."
        ],
        "en": [
          "Let k=cos A, b=AC and c=AB. The perpendicular feet give AP=bk=u and AQ=ck=v. Side-angle-side similarity APQ∼ACB gives k·BC=PQ=25.",
          "Both P and Q are inside the circle. Since XP and QY are shorter than PQ, the order is X,P,Q,Y. Intersecting chords give XP·PY=400 and YQ·QX=525.",
          "Put w=bck. The chord products are AP·PB=w−u² and AQ·QC=w−v². Thus u²=w−400, v²=w−525, and uv=wk.",
          "The law of cosines in APQ gives 625=u²+v²−2uvk, hence wk²=w−775. Expressing (uv)² in two ways gives w(w−775)=(w−400)(w−525).",
          "Solve for w=1400 and k²=25/56. Because A is acute, bc=w/k=560√14. The required sum is 574."
        ]
      }),
    "2019|I|1": reviewedEntry(2019,"I",1,342,
      {"zh-Hans":"位值与数字和",ko:"자릿값과 자릿수 합",en:"Place value and digit sums"},
      {"zh-Hans":["数位数列求和","整体减法","数字和"],ko:["자릿수 수열 합","큰 수에서 빼기","자릿수 합"],en:["summing repunits","subtraction with borrows","digit sums"]},
      {
        "zh-Hans": [
          "由 k 个 9 组成的数是 10ᵏ−1。把 10¹ 到 10³²¹ 相加，再减去 321。",
          "这些幂各占一个不同的数位，因此和由 321 个 1 和末位的 0 组成。末四位为 1110。",
          "1110−321=789，所以末四位变成 0789，前面 318 个 1 不变。数位和为 318+7+8+9=342。"
        ],
        "ko": [
          "9가 k개인 수는 10ᵏ−1입니다. 각 항을 그렇게 쓰면 10¹부터 10³²¹까지 더한 뒤 321을 빼는 식이 됩니다.",
          "거듭제곱을 더하면 1이 321개 이어지고 끝자리가 0인 수가 됩니다. 아래 네 자리는 1110입니다.",
          "아래 네 자리에서 1110−321=789이므로 끝은 0789입니다. 앞의 318개 1은 그대로입니다. 자릿수의 합은 318+7+8+9=342입니다."
        ],
        "en": [
          "A number with k copies of 9 is 10ᵏ−1. Add the powers 10¹ through 10³²¹, then subtract 321.",
          "The powers occupy separate places. Their sum has 321 ones followed by a zero, so its last four digits are 1110.",
          "The subtraction 1110−321=789 changes the last four digits to 0789. The first 318 ones stay in place, giving digit sum 318+7+8+9=342."
        ]
      }),
    "2019|I|2": reviewedEntry(2019,"I",2,29,
      {"zh-Hans":"有序对与概率",ko:"순서쌍과 확률",en:"Ordered pairs and probability"},
      {"zh-Hans":["等可能结果","三角形数","约分"],ko:["같은 가능성의 결과","삼각수","기약분수"],en:["equally likely outcomes","triangular numbers","fraction reduction"]},
      {
        "zh-Hans": [
          "J 有 20 种选择，B 只能从其余 19 个数中选。这 380 个有序数对的概率相同。",
          "条件是 B≥J+2。J=1 时有 18 种，J=2 时有 17 种，依次到 J=18 时只剩 1 种。J=19、20 时都没有。",
          "符合条件的数对有 18+17+⋯+1=171 个。概率为 171/380=9/20，分子与分母之和为 29。"
        ],
        "ko": [
          "J에는 20가지, J와 다른 B에는 19가지가 있습니다. 가능한 순서쌍 20·19=380개는 모두 같은 확률입니다.",
          "B≥J+2여야 합니다. J=1이면 18개, J=2이면 17개로 줄어 J=18에서 1개가 남습니다. J=19와 20에서는 0개입니다.",
          "조건에 맞는 순서쌍은 18+17+⋯+1=171개입니다. 확률은 171/380=9/20이고 분자와 분모의 합은 29입니다."
        ],
        "en": [
          "There are 20 choices for J and 19 other choices for B. All 380 ordered pairs are equally likely.",
          "We need B≥J+2. There are 18 choices when J=1, then 17 when J=2, down to one when J=18. The last two values of J give zero.",
          "There are 18+17+⋯+1=171 favorable pairs. The probability is 171/380=9/20, so the numerator and denominator sum to 29."
        ]
      }),
    "2019|I|3": reviewedEntry(2019,"I",3,120,
      {"zh-Hans":"直角三角形与面积分割",ko:"직각삼각형과 넓이 분할",en:"Right triangles and area decomposition"},
      {"zh-Hans":["勾股定理","三角比","剩余部分的面积"],ko:["피타고라스 정리","삼각비","나머지 넓이"],en:["Pythagorean theorem","trigonometric ratios","complementary area"]},
      {
        "zh-Hans": [
          "因为 15²+20²=25²，所以 ∠R 是直角。△PQR 的面积为 15·20/2=150。",
          "六边形外侧的三个小三角形各有两条长为 5 的边。它们的夹角 P、Q、R 的正弦值分别为 20/25、15/25、1。",
          "用两边乘夹角正弦再除以 2，三个角落三角形的面积分别为 10、15/2、25/2。",
          "去掉三个角落后，六边形面积为 150−10−15/2−25/2=120。"
        ],
        "ko": [
          "15²+20²=25²이므로 ∠R=90°입니다. 삼각형 PQR의 넓이는 15·20/2=150입니다.",
          "육각형 바깥의 세 작은 삼각형은 모두 길이 5인 두 변을 가집니다. 꼭짓각 P, Q, R의 사인 값은 각각 20/25, 15/25, 1입니다.",
          "두 변과 끼인각으로 넓이를 구하면 세 꼭짓점에서 10, 15/2, 25/2씩 잘라냅니다.",
          "육각형의 넓이는 150−10−15/2−25/2=120입니다."
        ],
        "en": [
          "Since 15²+20²=25², angle R is a right angle. The area of triangle PQR is 15·20/2=150.",
          "The three small triangles outside the hexagon all have two sides of length 5. The sines of their included angles P, Q and R are 20/25, 15/25 and 1.",
          "Using half the product of the sides and the sine of the included angle, the three corner areas are 10, 15/2 and 25/2.",
          "Subtract the corners. The area is 150−10−15/2−25/2=120."
        ]
      }),
    "2019|I|4": reviewedEntry(2019,"I",4,122,
      {"zh-Hans":"乘法原理与有序替换",ko:"곱셈 원리와 순서 있는 교체",en:"Multiplication principle and ordered substitutions"},
      {"zh-Hans":["逐次选择","选择换上或换下的队员","模运算"],ko:["교체 횟수별 세기","교체 대상 선택","나머지"],en:["count by number of swaps","player choices","modular remainder"]},
      {
        "zh-Hans": [
          "每次换人都从场上的 11 人中选一人离场。第一次、第二次、第三次可换上尚未出场的替补分别有 11、10、9 人。",
          "固定之前的安排，每次分别有 11·11、11·10、11·9 种选法。按换人的顺序相乘。",
          "把换零次到三次的选法相加，得 1+121+13310+1317690=1331122。除以 1000 的余数为 122。"
        ],
        "ko": [
          "한 번 교체할 때 경기 중인 선수 11명 중 한 명이 나갑니다. 들어올 수 있는 후보는 첫째 11명, 둘째 10명, 셋째 9명입니다.",
          "따라서 앞선 선택을 고정하면 각 교체에는 11·11, 11·10, 11·9가지가 있습니다. 교체 순서대로 곱합니다.",
          "교체를 하지 않는 1가지와 한 번, 두 번, 세 번 하는 경우를 더하면 1+121+13310+1317690=1331122입니다. 나머지는 122입니다."
        ],
        "en": [
          "At each substitution, choose one of the 11 players on the field to leave. The unused substitutes number 11, 10 and 9 on the first, second and third occasions.",
          "For fixed earlier moves, those occasions have 11·11, 11·10 and 11·9 choices. Multiply in the order of the substitutions.",
          "Add the counts for zero through three substitutions: 1+121+13310+1317690=1331122. The remainder modulo 1000 is 122."
        ]
      }),
    "2019|I|5": reviewedEntry(2019,"I",5,252,
      {"zh-Hans":"格点路径与概率",ko:"격자 경로와 확률",en:"Lattice paths and probability"},
      {"zh-Hans":["单调路径","多重排列","首次到达"],ko:["단조 경로","중복 순열","첫 도달 조건"],en:["monotone paths","multinomial counting","first-hit condition"]},
      {
        "zh-Hans": [
          "要第一次碰到坐标轴时正好在原点，最后一步必须从 (1,1) 斜走。由 (4,4) 到 (1,1) 的途中，两个坐标始终为正。",
          "若斜走 d 次，则向左和向下各走 3−d 次。d=0、1、2、3 时，走法的排列数分别是 20、30、12、1。",
          "每一步的概率为 1/3。把到达 (1,1) 的各条路径的概率相加，得 20/3⁶+30/3⁵+12/3⁴+1/3³。",
          "再乘最后一步斜走的概率 1/3，得到 245/3⁷。245 不被 3 整除，因此所求和为 245+7=252。"
        ],
        "ko": [
          "원점이 처음 만나는 축 위 점이 되려면 (1,1)에서 원점으로 대각선 이동을 해야 합니다. (4,4)에서 (1,1)까지 가는 동안 두 좌표는 모두 양수입니다.",
          "대각선 이동을 d번 하면 왼쪽과 아래쪽 이동은 각각 3−d번입니다. d=0,1,2,3에서 이동 순서는 20,30,12,1가지입니다.",
          "이동마다 확률은 1/3입니다. (1,1)에 도착할 확률은 20/3⁶+30/3⁵+12/3⁴+1/3³입니다.",
          "마지막 대각선 이동의 확률 1/3을 곱하면 245/3⁷입니다. 245는 3의 배수가 아니므로 합은 245+7=252입니다."
        ],
        "en": [
          "The first axis hit can be the origin only by stepping diagonally from (1,1). On any path from (4,4) to (1,1), both coordinates stay positive.",
          "With d diagonal moves, there are 3−d left moves and 3−d down moves. Counting their orderings gives 20,30,12,1 for d=0,1,2,3.",
          "Each move has probability 1/3. Adding the probabilities of the paths to (1,1) gives 20/3⁶+30/3⁵+12/3⁴+1/3³.",
          "Multiply by 1/3 for the last diagonal move to get 245/3⁷. Since 245 is not divisible by 3, the sum is 245+7=252."
        ]
      }),
    "2019|I|6": reviewedEntry(2019,"I",6,90,
      {"zh-Hans":"直角三角形相似",ko:"직각삼각형의 닮음",en:"Similarity in right triangles"},
      {"zh-Hans":["斜边上的高","几何平均关系","相似三角形"],ko:["빗변에 내린 높이","기하평균 관계","삼각형 닮음"],en:["altitude to the hypotenuse","geometric-mean relation","triangle similarity"]},
      {
        "zh-Hans": [
          "设 F 是 L 到 KN 的垂足，则 O 是 LF 与 KM 的交点。在直角三角形 KLN 中，斜边上的高把 KL 与 KF、KN 联系起来。",
          "△KFL 与 △KLN 相似，得到 KF·KN=KL²=28²=784。",
          "△KFO 与 △KMN 在 K 处夹角相同，并分别在 F、M 处为直角。按对应边比例，KO·KM=KF·KN=784。",
          "因为 KO=8，所以 KM=784/8=98。O 位于 K、M 之间，因此 MO=98−8=90。"
        ],
        "ko": [
          "L에서 KN에 내린 수선의 발을 F라 둡니다. O는 LF와 KM의 교점입니다. 직각삼각형 KLN에서 빗변에 내린 높이가 KL을 KF·KN과 연결합니다.",
          "△KFL∼△KLN에서 KF·KN=KL²=28²=784입니다.",
          "△KFO와 △KMN도 K의 각이 같고 각각 F와 M이 직각이라 닮음입니다. 대응변의 비를 써서 KO·KM=KF·KN=784를 얻습니다.",
          "KO=8이므로 KM=784/8=98입니다. O는 K와 M 사이에 있으므로 MO=98−8=90입니다."
        ],
        "en": [
          "Let F be the perpendicular foot from L onto KN, so O lies on LF and KM. The altitude to the hypotenuse in right triangle KLN relates KL to KF and KN.",
          "Triangles KFL and KLN are similar, giving KF·KN=KL²=28²=784.",
          "Triangles KFO and KMN share the angle at K and have right angles at F and M. Corresponding sides give KO·KM=KF·KN=784.",
          "As KO=8, KM=784/8=98. Since O lies between K and M, MO=98−8=90."
        ]
      }),
    "2019|I|7": reviewedEntry(2019,"I",7,880,
      {"zh-Hans":"最大公因数·最小公倍数与指数",ko:"최대공약수·최소공배수와 지수",en:"GCD, LCM, and prime exponents"},
      {"zh-Hans":["质因数限制","指数分情况","质因数的总重数"],ko:["소인수 제한","지수 경우 분류","소인수 지수 합"],en:["prime support","case analysis on exponents","total multiplicity"]},
      {
        "zh-Hans": [
          "把对数加法合并为积的对数，得 x·gcd(x,y)²=10⁶⁰、y·lcm(x,y)²=10⁵⁷⁰。因此 x、y 的质因数只有 2 和 5。",
          "设其中一个质数在 x、y 中的指数为 a、b，则 a+2min(a,b)=60，且 b+2max(a,b)=570。",
          "若 a>b，两式得 a−b=510、a+b=210，对非负指数不可能。因此 a≤b，得 3a=60、3b=570，所以 a=20、b=190。",
          "质数 2 和 5 的指数都如此，因此 m=40、n=380，所求 3m+2n=880。"
        ],
        "ko": [
          "로그의 합을 곱의 로그로 바꾸면 x·gcd(x,y)²=10⁶⁰, y·lcm(x,y)²=10⁵⁷⁰입니다. x와 y에 들어갈 수 있는 소인수는 2와 5입니다.",
          "각 소인수의 x와 y에서의 지수를 a, b라 하면 a+2min(a,b)=60이고 b+2max(a,b)=570입니다.",
          "a>b라고 하면 두 식에서 a−b=510, a+b=210이 됩니다. 지수는 음이 아닌 정수라 그럴 수 없습니다. a≤b이므로 3a=60, 3b=570에서 a=20, b=190입니다.",
          "소인수 2와 5에서 각각 같은 지수가 나오므로 m=40, n=380입니다. 3m+2n=880입니다."
        ],
        "en": [
          "Combine the logarithms to get x·gcd(x,y)²=10⁶⁰ and y·lcm(x,y)²=10⁵⁷⁰. Both x and y use only primes 2 and 5.",
          "For either prime, write its exponents in x and y as a,b. The two equations become a+2min(a,b)=60 and b+2max(a,b)=570.",
          "If a>b, then a−b=510 and a+b=210, impossible for nonnegative exponents. So a≤b, giving 3a=60 and 3b=570. Thus a=20 and b=190.",
          "The primes 2 and 5 each contribute these exponents. Hence m=40, n=380 and 3m+2n=880."
        ]
      }),
    "2019|I|8": reviewedEntry(2019,"I",8,67,
      {"zh-Hans":"对称多项式与三角恒等式",ko:"대칭식과 삼각 항등식",en:"Symmetric polynomials and trigonometric identities"},
      {"zh-Hans":["u+v=1","对称幂和递推","范围筛根"],ko:["u+v=1","대칭 거듭제곱합","근의 범위"],en:["u+v=1","symmetric power sums","root bounds"]},
      {
        "zh-Hans": [
          "设 u=sin²x、v=cos²x，则 u+v=1。两者的积 p=uv 在 0 至 1/4 之间。",
          "设 Sₙ=uⁿ+vⁿ，则 S₀=2、S₁=1，且 Sₙ=Sₙ₋₁−pSₙ₋₂。逐项计算得到 S₅=1−5p+5p²。",
          "令 S₅=11/36，解得 p=1/6 或 5/6。由于 p≤1/4，只保留 p=1/6。",
          "再算一项得 S₆=1−6p+9p²−2p³=13/54。分子与分母之和为 67。"
        ],
        "ko": [
          "u=sin²x, v=cos²x라 두면 u+v=1입니다. p=uv라 하면 0≤p≤1/4입니다.",
          "Sₙ=uⁿ+vⁿ이라 두면 S₀=2, S₁=1이고 Sₙ=Sₙ₋₁−pSₙ₋₂입니다. 이 식을 반복하면 S₅=1−5p+5p²입니다.",
          "S₅=11/36을 풀면 p=1/6 또는 5/6입니다. p≤1/4이므로 p=1/6입니다.",
          "한 번 더 계산하면 S₆=1−6p+9p²−2p³=13/54입니다. 분자와 분모의 합은 67입니다."
        ],
        "en": [
          "Put u=sin²x and v=cos²x, so u+v=1. Their product p=uv is between 0 and 1/4.",
          "Write Sₙ=uⁿ+vⁿ. Then S₀=2, S₁=1 and Sₙ=Sₙ₋₁−pSₙ₋₂. Iterating gives S₅=1−5p+5p².",
          "Set S₅=11/36. The two roots are 1/6 and 5/6. The bound p≤1/4 leaves p=1/6.",
          "One more step gives S₆=1−6p+9p²−2p³=13/54. The numerator and denominator sum to 67."
        ]
      }),
    "2019|I|9": reviewedEntry(2019,"I",9,540,
      {"zh-Hans":"相邻整数的因数个数",ko:"연속한 정수의 약수 개수",en:"Divisor counts of consecutive integers"},
      {"zh-Hans":["τ(n)取值分类","质数平方与四次方","模8约束"],ko:["τ(n) 값 분류","소수 제곱·네제곱","mod8 조건"],en:["classify divisor counts","prime powers","modulo-8 constraints"]},
      {
        "zh-Hans": [
          "两个不小于 2 的相邻整数的因数个数，只能是一对 2、5 或一对 3、4，顺序不限。n=1 不符合条件。",
          "有 5 个因数的数为 p⁴。p 为奇质数时，两侧相邻数都是大于 2 的偶数。2⁴=16 的相邻数中只有 17 是质数，所以 n=16。",
          "有 3 个因数的数为 p²。4 两侧是质数。p 为奇质数时，p²−1 是 8 的倍数，而只有 8 是恰有 4 个因数的 8 的倍数，所以 n=8。",
          "p²+1 是 2 的奇数倍，恰有 4 个因数当且仅当 (p²+1)/2 是质数。p≤19 的质数中只有 3、5、11、19 满足。",
          "最小的六个 n 为 8、9、16、25、121、361。更大的质数平方超过 361。这六个数相加得 540。"
        ],
        "ko": [
          "서로 이웃한 두 수가 2 이상이면 약수 개수의 쌍은 순서를 빼고 (2,5) 또는 (3,4)입니다. n=1은 조건을 만족하지 않습니다.",
          "약수가 5개인 수는 p⁴입니다. 홀수 p에서 p⁴의 두 이웃은 2보다 큰 짝수라 소수일 수 없습니다. 2⁴=16의 이웃 중 17만 소수이므로 n=16입니다.",
          "약수가 3개인 수는 p²입니다. 4의 이웃은 소수입니다. 홀수 p에서 p²−1은 8의 배수이고, 약수가 4개인 8의 배수는 8뿐이라 n=8입니다.",
          "p²+1은 2의 홀수배입니다. 약수가 4개가 되려면 (p²+1)/2가 소수여야 합니다. p≤19의 소수 중 3,5,11,19만 이 조건을 만족합니다.",
          "따라서 가장 작은 여섯 n은 8,9,16,25,121,361입니다. 더 큰 p의 제곱은 361보다 크며, 여섯 수의 합은 540입니다."
        ],
        "en": [
          "For neighboring integers at least 2, the divisor counts must be 2 and 5, or 3 and 4, in either order. The case n=1 does not work.",
          "Five divisors means p⁴. For odd p, both neighbors are even and greater than 2. Of the neighbors of 2⁴=16, only 17 is prime, giving n=16.",
          "Three divisors means p². The neighbors of 4 are prime. For odd p, p²−1 is a multiple of 8, and only 8 among such multiples has four divisors. This gives n=8.",
          "The number p²+1 has exactly one factor of 2. It has four divisors when (p²+1)/2 is prime. Among primes p≤19, only p=3,5,11,19 pass this test.",
          "The six smallest n are 8,9,16,25,121,361. Larger primes give squares above 361. Adding the six numbers gives 540."
        ]
      }),
    "2019|I|10": reviewedEntry(2019,"I",10,352,
      {"zh-Hans":"韦达定理与重根计数",ko:"근과 계수 관계와 중복근",en:"Vieta’s formulas with repeated roots"},
      {"zh-Hans":["根的重数","一次、二次对称和","绝对值"],ko:["근의 중복도","일차·이차 대칭합","절댓값"],en:["root multiplicities","first and second symmetric sums","absolute value"]},
      {
        "zh-Hans": [
          "每个根 zⱼ 重复三次。x²⁰¹⁸ 的系数是按重数计算的根之和的相反数，所以 ∑zⱼ=−20/3。",
          "x²⁰¹⁷ 的系数是两根乘积之和。从同一个根的三个副本中取两个有 3 种，从两个不同根的副本中各取一个有 9 种。",
          "设不同根的两两乘积之和为 S，则 19=3∑zⱼ²+9S。代入 ∑zⱼ²=(−20/3)²−2S，得到 19=400/3+3S。",
          "因此 S=−343/9，|S|=343/9。分子与分母之和为 352。"
        ],
        "ko": [
          "각 근 zⱼ가 세 번씩 등장합니다. x²⁰¹⁸의 계수는 모든 근의 합에 음의 부호를 붙인 값이므로 ∑zⱼ=−20/3입니다.",
          "x²⁰¹⁷의 계수는 두 근의 곱의 합입니다. 같은 zⱼ의 세 복사본 중 두 개를 고르는 방법은 3가지, 다른 zⱼ와 zₖ에서 하나씩 고르는 방법은 9가지입니다.",
          "서로 다른 근 쌍의 합을 S라 두면 19=3∑zⱼ²+9S입니다. ∑zⱼ²=(−20/3)²−2S를 대입하면 19=400/3+3S입니다.",
          "S=−343/9이므로 절댓값은 343/9입니다. 분자와 분모를 더하면 352입니다."
        ],
        "en": [
          "Each root zⱼ occurs three times. The coefficient of x²⁰¹⁸ is the negative of the sum of the roots with multiplicity, so ∑zⱼ=−20/3.",
          "The coefficient of x²⁰¹⁷ sums products of pairs of roots. A pair can come from one group of three copies in 3 ways or from two different groups in 9 ways.",
          "Let S be the sum over pairs of different root values. Then 19=3∑zⱼ²+9S. Substituting ∑zⱼ²=(−20/3)²−2S gives 19=400/3+3S.",
          "Thus S=−343/9 and |S|=343/9. The numerator and denominator sum to 352."
        ]
      }),
    "2019|I|11": reviewedEntry(2019,"I",11,20,
      {"zh-Hans":"内切圆与旁切圆",ko:"내접원과 방접원",en:"Incircle and excircles"},
      {"zh-Hans":["坐标设定","切圆圆心距离","边长比例"],ko:["좌표 설정","접하는 원의 중심 거리","변 길이 비"],en:["coordinate setup","distances between tangent-circle centers","side-length ratio"]},
      {
        "zh-Hans": [
          "设 BC=2u、AB=AC=b，高为 h。半周长为 b+u，面积为 uh，所以内切圆半径 r=uh/(b+u)。",
          "A 对边的旁切圆半径为 rₐ=uh/(b−u)，其余两个旁切圆的半径都是 h。两圆心相距 r+rₐ，所以内切条件给出 R=r+2rₐ。",
          "内心为 (0,r)，侧边旁心为 (b,h)。由外切得 b²+(h−r)²=(R+h)²，即 b²=4(r+rₐ)(h+rₐ)。",
          "用 h²=b²−u² 化简得 r+rₐ=2ub/h、h+rₐ=hb/(b−u)。所以 b²=8ub²/(b−u)，解得 b=9u。",
          "边长之比为 2:9:9。最小的整数边长为 2、9、9，满足相切条件，周长为 20。"
        ],
        "ko": [
          "밑변 BC=2u, 같은 두 변 AB=AC=b, 높이 h로 둡니다. 반둘레는 b+u, 넓이는 uh라서 내접원의 반지름은 r=uh/(b+u)입니다.",
          "A에 마주 보는 방접원의 반지름은 rₐ=uh/(b−u), 나머지 두 방접원의 반지름은 h입니다. 두 중심의 거리가 r+rₐ이므로 내접 조건에서 R=r+2rₐ입니다.",
          "내심을 (0,r), 옆 방접원의 중심을 (b,h)로 두면 외접 조건은 b²+(h−r)²=(R+h)²입니다. R을 넣어 b²=4(r+rₐ)(h+rₐ)를 얻습니다.",
          "h²=b²−u²를 써서 r+rₐ=2ub/h, h+rₐ=hb/(b−u)로 정리합니다. 그러면 b²=8ub²/(b−u)이므로 b=9u입니다.",
          "밑변과 같은 두 변의 비는 2:9:9입니다. 가장 작은 정수 변은 2,9,9이고 조건을 만족합니다. 둘레는 20입니다."
        ],
        "en": [
          "Write BC=2u, AB=AC=b and the altitude h. The semiperimeter is b+u and area is uh, so the inradius is r=uh/(b+u).",
          "The exradius opposite A is rₐ=uh/(b−u), and the other two exradii equal h. The centers are r+rₐ apart, so internal tangency gives R=r+2rₐ.",
          "The incenter is (0,r) and a side excenter is (b,h). External tangency gives b²+(h−r)²=(R+h)², so b²=4(r+rₐ)(h+rₐ).",
          "Use h²=b²−u² to get r+rₐ=2ub/h and h+rₐ=hb/(b−u). Hence b²=8ub²/(b−u), giving b=9u.",
          "The side ratio is 2:9:9. The smallest integer sides are 2,9,9, which satisfy the tangencies. Their perimeter is 20."
        ]
      }),
    "2019|I|12": reviewedEntry(2019,"I",12,230,
      {"zh-Hans":"复数与函数迭代",ko:"복소수와 함수 반복",en:"Complex numbers and iteration"},
      {"zh-Hans":["差分因式分解","垂直的复数判据","实部方程"],ko:["차이 인수분해","복소수의 수직 조건","실수부 방정식"],en:["factored differences","complex perpendicularity","real-part equation"]},
      {
        "zh-Hans": [
          "取在 f(z) 处相交的两个边方向 f(z)−z 和 f(f(z))−f(z)。第一个可分解为 z(z−20)。",
          "第二个可分解为 z(z−19)(z−20)(z+1)。两边垂直，说明两向量之商 (z−19)(z+1) 的实部为 0。",
          "代入 z=x+11i，得到商的实部为 x²−18x−140。令它等于 0，解得 x=9±√221。",
          "m+√n 为正，所以取 x=9+√221。此时两个向量均非零，确实构成直角三角形。所求和为 230。"
        ],
        "ko": [
          "f(z)에서 만나는 두 변의 방향을 f(z)−z와 f(f(z))−f(z)로 잡습니다. 식을 인수분해하면 첫째 벡터는 z(z−20)입니다.",
          "둘째 벡터는 z(z−19)(z−20)(z+1)입니다. 두 변이 수직이므로 둘째를 첫째로 나눈 (z−19)(z+1)의 실수부는 0입니다.",
          "z=x+11i를 대입하면 실수부는 x²−18x−140입니다. 이를 0으로 놓고 풀면 x=9±√221입니다.",
          "m+√n은 양수이므로 x=9+√221입니다. 이때 두 벡터는 0이 아니므로 요구한 직각삼각형이 생깁니다. m+n=230입니다."
        ],
        "en": [
          "Use the side directions f(z)−z and f(f(z))−f(z), which meet at f(z). The first direction factors as z(z−20).",
          "The second factors as z(z−19)(z−20)(z+1). Perpendicularity means the quotient (z−19)(z+1) has real part zero.",
          "Put z=x+11i. The real part of the quotient is x²−18x−140. Solving for zero gives x=9±√221.",
          "Since m+√n is positive, x=9+√221. Both side vectors are nonzero at this value, so it gives a right triangle. The sum is 230."
        ]
      }),
    "2019|I|14": reviewedEntry(2019,"I",14,97,
      {"zh-Hans":"乘法阶与最小质因数",ko:"곱셈 위수와 최소 소인수",en:"Multiplicative order and the least prime factor"},
      {"zh-Hans":["乘法阶","费马小定理","模平方"],ko:["곱셈 위수","페르마 소정리","제곱 합동식"],en:["multiplicative order","Fermat’s little theorem","modular squaring"]},
      {
        "zh-Hans": [
          "若奇质数 p 整除 2019⁸+1，则模 p 有 2019⁸≡−1、2019¹⁶≡1。2019 的乘法阶整除 16 但不整除 8，所以为 16。",
          "这个阶整除 p−1，所以 p 除以 16 的余数必须为 1。在不超过 97 的数中，符合条件的质数是 17 和 97。",
          "模 17 时，2019²≡13²≡−1，所以 2019⁸≡1。因此 17 不是因数。",
          "模 97 时，从 2019≡−18 连续平方得到余数 33、22、−1。因此最小奇质因数为 97。"
        ],
        "ko": [
          "홀수 소수 p가 2019⁸+1을 나누면 2019⁸≡−1, 2019¹⁶≡1 (mod p)입니다. 2019의 위수는 16의 약수이면서 8의 약수가 아니므로 16입니다.",
          "위수는 p−1을 나누므로 p는 16으로 나눈 나머지가 1이어야 합니다. 97 이하에서 소수 후보는 17과 97입니다.",
          "17로 나누면 2019²≡13²≡−1이라 2019⁸≡1입니다. 따라서 17은 약수가 아닙니다.",
          "97로 나누어 2019≡−18에서 제곱을 반복하면 나머지는 33, 22, −1입니다. 따라서 가장 작은 홀수 소인수는 97입니다."
        ],
        "en": [
          "If an odd prime p divides 2019⁸+1, then 2019⁸≡−1 and 2019¹⁶≡1 modulo p. The order divides 16 but not 8, so it is 16.",
          "The order divides p−1, so p must have remainder 1 modulo 16. At most 97, the eligible primes are 17 and 97.",
          "Modulo 17, 2019²≡13²≡−1, so 2019⁸≡1. Thus 17 does not divide the given number.",
          "Modulo 97, start with 2019≡−18 and square repeatedly to get 33, 22 and −1. Hence the least odd prime factor is 97."
        ]
      }),
    "2019|I|13": reviewedEntry(2019,"I",13,32,
      {"zh-Hans":"圆内接四边形与根轴",ko:"원주사각형과 근축",en:"Cyclic quadrilaterals and radical axes"},
      {"zh-Hans":["圆周角","余弦定理","根轴上的幂相等"],ko:["원주각","코사인 법칙","근축과 멱의 관계"],en:["inscribed angles","law of cosines","equal powers on the radical axis"]},
      {
        "zh-Hans": [
          "两圆的点幂之差在 B、D 处异号。点幂之差为零的点 G 在 B、D 之间，也在两圆内部。公共弦上的顺序为 C,G,F。",
          "设 α=∠FCA、β=∠FCB。由圆周角得 ∠FDE=180°−α、∠FED=β，所以 ∠DFE=α−β=∠C。用 cos C=3/4 得 DE²=32。",
          "设 α=∠FCA，则 ∠FDE=180°−α。在 △DFE 中用余弦定理得 cos α=13√2/32，因此 sin α=7√14/32。",
          "从 △ABC 得 cos A=9/16、sin A=5√7/16，所以 sin(A+α)=√14/4。在 △ACG 中用正弦定理得 AG=21/4。",
          "G 对两个圆的点幂相等，所以 AG·GD=BG·GE。由 BG=5/4 且 GE=GD+4√2，得 GD=5√2/4。",
          "所以 BE=BG+GD+DE=(5+21√2)/4，所求和为 32。"
        ],
        "ko": [
          "B와 D에서 두 원의 거듭제곱 차의 부호가 다릅니다. 그 차가 0인 점 G는 B와 D 사이에 있어 두 원 안에 있습니다. 공통현의 점 순서는 C,G,F입니다.",
          "α=∠FCA, β=∠FCB라 두면 원주각으로 ∠FDE=180°−α, ∠FED=β입니다. 따라서 ∠DFE=α−β=∠C입니다. cos C=3/4를 써서 DE²=32를 얻습니다.",
          "α=∠FCA라 두면 ∠FDE=180°−α입니다. △DFE에서 cos α=13√2/32, sin α=7√14/32를 얻습니다.",
          "△ABC에서 cos A=9/16, sin A=5√7/16입니다. 덧셈 공식으로 sin(A+α)=√14/4이고, △ACG의 사인 법칙으로 AG=21/4입니다.",
          "G에서 두 원에 대한 거듭제곱이 같아 AG·GD=BG·GE입니다. BG=5/4, GE=GD+4√2이므로 GD=5√2/4입니다.",
          "BE=BG+GD+DE=(5+21√2)/4입니다. 따라서 a+b+c+d=32입니다."
        ],
        "en": [
          "The power difference changes sign from B to D. Its zero G lies between B and D and inside both circles. The points occur in the order C,G,F along their common chord.",
          "Let α=∠FCA and β=∠FCB. Inscribed angles give ∠FDE=180°−α and ∠FED=β, so ∠DFE=α−β=∠C. Using cos C=3/4 gives DE²=32.",
          "Set α=∠FCA, so ∠FDE=180°−α. In DFE the cosine law gives cos α=13√2/32 and hence sin α=7√14/32.",
          "Triangle ABC gives cos A=9/16 and sin A=5√7/16. Then sin(A+α)=√14/4, so the sine law in ACG gives AG=21/4.",
          "Equal powers at G give AG·GD=BG·GE. Since BG=5/4 and GE=GD+4√2, we get GD=5√2/4.",
          "Now BE=BG+GD+DE=(5+21√2)/4. The required sum is 32."
        ]
      }),
    "2019|I|15": reviewedEntry(2019,"I",15,65,
      {"zh-Hans":"相切圆与圆幂",ko:"접하는 원과 원의 멱",en:"Tangent circles and power of a point"},
      {"zh-Hans":["切点识别","根轴","弦长与圆幂"],ko:["접점 확인","근축","현 길이와 원의 멱"],en:["identify tangency points","radical axis","chord length and power"]},
      {
        "zh-Hans": [
          "两个内圆分别在 A、B 处与大圆相切。若 AB 是直径，则 P 平分与 AB 垂直的弦 XY，且 XY²=4·5·3=60，与 XY=11 矛盾。",
          "令 A、B 处的切线交于 Z。Z 对三个圆的点幂都等于 ZA²，所以 Z 在直线 PQ 上。",
          "设 M 为 AB 中点，则 ZM⊥AB，且 ZA²−ZP²=MA²−MP²=4²−1²=15。取 Z 为 0、P,Q,X,Y 的坐标为 p,q,x,y，得 pq=xy=p²+15。",
          "P 对大圆的点幂为 (p−x)(p−y)=−15。代入前式有 p(x+y)=2pq。因 p≠0，所以 q=(x+y)/2。",
          "Q 平分 XY，所以 XP·PY=(11/2−PQ)(11/2+PQ)=15。因此 PQ²=61/4，所求和为 65。"
        ],
        "ko": [
          "두 작은 원은 큰 원과 각각 A와 B에서 접합니다. AB가 지름이면 QP가 AB에 수직이고 P가 XY의 중점이라 XY²=4·5·3=60입니다. 실제 XY=11이므로 지름이 아닙니다.",
          "A와 B의 접선이 만나는 점을 Z라 하면 세 원에 대한 Z의 거듭제곱이 모두 ZA²이므로 Z는 직선 PQ 위입니다.",
          "AB의 중점을 M이라 하면 ZM⊥AB이고 ZA²−ZP²=MA²−MP²=4²−1²=15입니다. 직선에서 Z를 0, P,Q,X,Y의 좌표를 p,q,x,y로 두면 pq=xy=p²+15입니다.",
          "P의 큰 원에 대한 거듭제곱은 (p−x)(p−y)=−15입니다. 앞 식을 대입하면 p(x+y)=2pq이므로 q=(x+y)/2입니다.",
          "Q가 XY의 중점이므로 XP·PY=(11/2−PQ)(11/2+PQ)=15입니다. 따라서 PQ²=61/4이고 합은 65입니다."
        ],
        "en": [
          "The inner circles touch the outer circle at A and B. If AB were a diameter, P would bisect the perpendicular chord XY and XY²=4·5·3=60, contrary to XY=11.",
          "Let the tangents at A and B meet at Z. They also touch the two inner circles, and ZA=ZB. Equal powers of Z put it on line PQ.",
          "If M is the midpoint of AB, then ZM⊥AB and ZA²−ZP²=MA²−MP²=4²−1²=15. Use signed coordinates p,q,x,y for P,Q,X,Y with Z at 0. Then pq=xy=p²+15.",
          "The power of P to the outer circle is (p−x)(p−y)=−15. Substituting gives p(x+y)=2pq. Since p is nonzero, q=(x+y)/2.",
          "Q bisects XY, so XP·PY=(11/2−PQ)(11/2+PQ)=15. Thus PQ²=61/4 and the required sum is 65."
        ]
      }),
    "2020|II|1": reviewedEntry(2020,"II",1,231,
      {"zh-Hans":"质因数分解与有序对",ko:"소인수분해와 순서쌍",en:"Prime factorization and ordered pairs"},
      {"zh-Hans":["指数分解","正整数条件"],ko:["소인수 지수","양의 정수 조건"],en:["prime exponents","positive-integer constraints"]},
      {
        "zh-Hans": [
          "分解 20²⁰=2⁴⁰·5²⁰。m² 是它的因数，所以 m=2ᵃ·5ᵇ；选定 m 后，n 唯一确定。",
          "要使 n 的指数都非负，必须满足 2a≤40、2b≤20。所以 a 可从 0 到 20，b 可从 0 到 10。",
          "a 有 21 种选择，b 有 11 种选择，故共有 21·11=231 个有序数对。"
        ],
        "ko": [
          "20²⁰은 2⁴⁰·5²⁰입니다. m²이 이 수의 약수이므로 m=2ᵃ·5ᵇ이고, m을 고르면 n은 하나로 정해집니다.",
          "n의 두 지수가 음이 아니려면 2a≤40, 2b≤20이어야 합니다. 따라서 a는 0~20, b는 0~10입니다.",
          "a는 21가지, b는 11가지이므로 순서쌍은 21·11=231개입니다."
        ],
        "en": [
          "Factor 20²⁰ as 2⁴⁰·5²⁰. Since m² is a divisor, m=2ᵃ·5ᵇ and a choice of m determines n.",
          "The exponents in n are nonnegative exactly when 2a≤40 and 2b≤20. Thus a ranges from 0 to 20 and b from 0 to 10.",
          "There are 21 choices for a and 11 for b. The total is 21·11=231 ordered pairs."
        ]
      }),
    "2020|II|2": reviewedEntry(2020,"II",2,171,
      {"zh-Hans":"几何概率与斜率",ko:"기하확률과 기울기",en:"Geometric probability and slope"},
      {"zh-Hans":["斜率不等式","区域分割","梯形面积"],ko:["기울기 부등식","영역 분할","사다리꼴 넓이"],en:["slope inequality","region split","trapezoid area"]},
      {
        "zh-Hans": [
          "经过 Q=(5/8,3/8)、斜率为 1/2 的直线是 y=x/2+1/16。满足条件的点在直线哪一侧，取决于 x−5/8 的符号。",
          "x>5/8 时取直线上方；x<5/8 时取直线下方。右侧区域的面积为 (3/8)(5/8+7/16)/2=51/256。",
          "左侧区域的面积为 (5/8)(1/16+3/8)/2=35/256。正方形的面积为 1，所以概率是 43/128，分子与分母之和为 171。"
        ],
        "ko": [
          "Q=(5/8,3/8)를 지나고 기울기가 1/2인 직선은 y=x/2+1/16입니다. 점 P가 이 직선의 어느 쪽에 있어야 하는지는 x−5/8의 부호에 따릅니다.",
          "x>5/8에서는 직선 위쪽, x<5/8에서는 직선 아래쪽을 고릅니다. 오른쪽 부분의 넓이는 (3/8)(5/8+7/16)/2=51/256입니다.",
          "왼쪽 부분의 넓이는 (5/8)(1/16+3/8)/2=35/256입니다. 정사각형 넓이가 1이므로 확률은 43/128이고 분자·분모의 합은 171입니다."
        ],
        "en": [
          "The line through Q=(5/8,3/8) with slope 1/2 is y=x/2+1/16. Which half-plane works depends on the sign of x−5/8.",
          "For x>5/8 take the part above the line; for x<5/8 take the part below. The region on the right has area (3/8)(5/8+7/16)/2=51/256.",
          "The left region has area (5/8)(1/16+3/8)/2=35/256. Since the square has area 1, the probability is 43/128. The requested sum is 171."
        ]
      }),
    "2020|II|3": reviewedEntry(2020,"II",3,103,
      {"zh-Hans":"对数与换底公式",ko:"로그와 밑 변환",en:"Logarithms and change of base"},
      {"zh-Hans":["换底公式","分式方程"],ko:["밑 변환","분수방정식"],en:["change of base","rational equation"]},
      {
        "zh-Hans": [
          "用换底公式，把两个对数分别写成 20 log 3/(x log 2) 和 2020 log 3/((x+3) log 2)。",
          "约去 log 3/log 2，得 20/x=2020/(x+3)。同乘两个分母并整理，得 2000x=60。",
          "解为 x=3/100，不是会使底数为 1 的 0 或 −3。分子与分母之和为 103。"
        ],
        "ko": [
          "두 로그에 밑 변환 공식을 적용하면 각각 20 log 3/(x log 2), 2020 log 3/((x+3) log 2)입니다.",
          "공통인 log 3/log 2를 약분해 20/x=2020/(x+3)를 얻습니다. 양쪽 분모를 곱해 2000x=60으로 정리합니다.",
          "x=3/100은 로그의 밑이 1이 되는 값 0과 −3을 피합니다. 분자와 분모의 합은 103입니다."
        ],
        "en": [
          "Change the two bases to write the logs as 20 log 3/(x log 2) and 2020 log 3/((x+3) log 2).",
          "Cancel log 3/log 2. Then 20/x=2020/(x+3). Multiplying by both denominators gives 2000x=60.",
          "The solution x=3/100 avoids the excluded values 0 and −3, where a base would be 1. The numerator plus denominator is 103."
        ]
      }),
    "2020|II|4": reviewedEntry(2020,"II",4,108,
      {"zh-Hans":"坐标变换与旋转",ko:"좌표변환과 회전",en:"Coordinate transformations and rotation"},
      {"zh-Hans":["对应边方向","旋转中心","线性方程组"],ko:["대응변의 방향","회전 중심","연립방정식"],en:["directed corresponding sides","rotation center","linear system"]},
      {
        "zh-Hans": [
          "AB 的方向向量是 (0,12)，A′B′ 是 (12,0)。向上的向量转到向右，因此是顺时针旋转 90°。",
          "若旋转中心为 (x,y)，从中心指向 A 的向量为 (−x,−y)。顺时针旋转 90° 后变为 (−y,x)。",
          "再加回中心，得 A′=(x−y,x+y)=(24,18)。求出 (x,y)=(21,−3)，所以 90+21−3=108。"
        ],
        "ko": [
          "AB 방향은 (0,12), A′B′ 방향은 (12,0)입니다. 위를 향하던 벡터가 오른쪽을 향하므로 시계 방향 90° 회전입니다.",
          "회전 중심을 (x,y)라 하면 중심에서 A까지의 벡터는 (−x,−y)입니다. 90° 시계 방향 회전 후에는 (−y,x)가 됩니다.",
          "중심을 다시 더하면 A′=(x−y,x+y)=(24,18)입니다. 이를 풀어 (x,y)=(21,−3)을 얻으므로 90+21−3=108입니다."
        ],
        "en": [
          "The direction AB is (0,12) and A′B′ is (12,0). The upward vector turns to the right, so the rotation is 90° clockwise.",
          "If the center is (x,y), the vector from it to A is (−x,−y). A 90° clockwise turn sends that vector to (−y,x).",
          "Add the center back to get A′=(x−y,x+y)=(24,18). Solving gives (21,−3), so 90+21−3=108."
        ]
      }),
    "2020|II|5": reviewedEntry(2020,"II",5,151,
      {"zh-Hans":"进制数位和与最小值",ko:"진법의 자릿수 합과 최솟값",en:"Digit sums in different bases"},
      {"zh-Hans":["八进制数位和","四进制最小表示","模运算"],ko:["8진수 자릿수 합","4진수 최소 표현","나머지"],en:["octal digit sum","least base-four representation","modular arithmetic"]},
      {
        "zh-Hans": [
          "十六进制中最早要用 0 到 9 以外的数字的是 10。所以 g(n) 至少为 10，而且取到 10 就符合条件。",
          "八进制数位和至少为 10 的最小数是 37₈=31。两位八进制数若首位为 1 或 2，数位和不会超过 9。",
          "十位四进制数的数位和最多为 30。满足条件的最小数是首位 1，后接十个 3。换成十进制是 2·4¹⁰−1。",
          "由于 4⁵≡24 (mod 1000)，2·4¹⁰−1 除以 1000 的余数是 2·24²−1≡151。"
        ],
        "ko": [
          "16진법에서 0부터 9 이외의 숫자가 처음 필요한 값은 10입니다. 따라서 g(n)이 적어도 10이어야 하며, 10이면 조건을 만족합니다.",
          "8진법 자릿수 합이 10 이상인 가장 작은 수는 37₈=31입니다. 첫 자리 숫자가 1이나 2이면 두 자리 숫자의 합이 9를 넘지 않습니다.",
          "4진법 열 자리로는 자릿수 합이 최대 30입니다. 가장 작은 조건 만족 수는 앞자리 1과 뒤의 3 열 개를 둔 수입니다. 십진법으로 2·4¹⁰−1입니다.",
          "4⁵≡24 (mod 1000)이므로 2·4¹⁰−1을 1000으로 나눈 나머지는 2·24²−1≡151입니다."
        ],
        "en": [
          "The first value that needs a hexadecimal digit beyond 0–9 is 10. Hence g(n) must be at least 10, and attaining 10 works.",
          "The least number whose octal digit sum is at least 10 is 37₈=31. With leading digit 1 or 2, a two-digit octal number has digit sum at most 9.",
          "Ten base-four digits can sum to at most 30. The smallest valid number has leading 1 followed by ten 3s. Its decimal value is 2·4¹⁰−1.",
          "Since 4⁵≡24 (mod 1000), the remainder of 2·4¹⁰−1 is 2·24²−1≡151."
        ]
      }),
    "2020|II|6": reviewedEntry(2020,"II",6,626,
      {"zh-Hans":"递归数列与周期",ko:"점화수열과 주기",en:"Recurrences and periodicity"},
      {"zh-Hans":["变量代换","递推化简","周期识别"],ko:["변수 치환","점화식 정리","주기"],en:["substitution","recurrence simplification","periodicity"]},
      {
        "zh-Hans": [
          "令 uₙ=5tₙ，递推式化为 uₙ=(uₙ₋₁+1)/uₙ₋₂。设前两项为 a=100、b=105。",
          "依次代入，可得 u₃=(b+1)/a、u₄=(a+b+1)/(ab)、u₅=(a+1)/b。",
          "继续代入可得 u₆=a、u₇=b。最初的一对数再次出现，因此每五项重复一次。",
          "因为 2020 是 5 的倍数，t₂₀₂₀=u₅/5=101/525，分子与分母相加得 626。"
        ],
        "ko": [
          "uₙ=5tₙ이라 두면 점화식이 uₙ=(uₙ₋₁+1)/uₙ₋₂로 바뀝니다. 첫 두 항을 a=100, b=105라 둡니다.",
          "점화식에 차례대로 대입하면 u₃=(b+1)/a, u₄=(a+b+1)/(ab), u₅=(a+1)/b입니다.",
          "계속 계산하면 u₆=a, u₇=b입니다. 이어지는 두 항이 처음 두 항과 같으므로 이후 같은 다섯 항이 반복됩니다.",
          "2020은 5의 배수이므로 t₂₀₂₀=u₅/5=101/525입니다. 분자와 분모의 합은 626입니다."
        ],
        "en": [
          "Set uₙ=5tₙ. The recurrence becomes uₙ=(uₙ₋₁+1)/uₙ₋₂. Let a=100 and b=105 be the first two terms.",
          "Successive substitution gives u₃=(b+1)/a, u₄=(a+b+1)/(ab), and u₅=(a+1)/b.",
          "The next terms simplify to u₆=a and u₇=b. The initial pair returns, so the same block of five repeats.",
          "Since 2020 is a multiple of 5, t₂₀₂₀=u₅/5=101/525. The numerator plus denominator is 626."
        ]
      }),
    "2020|II|7": reviewedEntry(2020,"II",7,298,
      {"zh-Hans":"圆锥截面与最大球",ko:"원뿔 단면과 최대 구",en:"Cone cross-sections and a largest sphere"},
      {"zh-Hans":["轴截面","点到直线距离","对称性最优化"],ko:["축 단면","점과 직선 거리","대칭 최적화"],en:["axial cross-sections","point-to-line distance","symmetry and optimization"]},
      {
        "zh-Hans": [
          "取两条轴为 x 轴和 y 轴。在第一个轴截面中，过顶点 (5,0) 和底面边缘 (−3,3) 的直线是 3x+8y=15。",
          "平面 3x±8y=15 是第一个圆锥的支撑平面。球心 (u,v,w) 到这两个平面都至少为 r，故 3u+8|v|≤15−√73r。把 u 与 v 互换，得到另一个圆锥的条件。",
          "两式相加，左端非负，所以 r≤15/√73。球心在原点时，到侧面的最短距离为 15/√73，到底面距离为 3，故可取等号。",
          "所以 r² 的最大值为 225/73，分子与分母相加得 298。"
        ],
        "ko": [
          "두 축을 x축과 y축으로 두고 교점을 원점으로 둡니다. x축 방향 원뿔의 단면에서 꼭짓점 (5,0), 밑면의 가장자리 (−3,3)를 잇는 직선은 3x+8y=15입니다.",
          "구의 중심 (u,v,w)는 x축 방향 원뿔을 받치는 두 평면 3x±8y=15에서 각각 r 이상 떨어져야 합니다. 따라서 3u+8|v|≤15−√73r입니다. 다른 원뿔도 같은 방식입니다.",
          "두 식을 더하면 왼쪽이 0 이상이므로 r≤15/√73입니다. 중심을 원점으로 두면 옆면까지의 거리가 15/√73이고 밑면까지는 3이어서 이 반지름이 가능합니다.",
          "따라서 r²의 최댓값은 225/73입니다. 분자와 분모의 합은 298입니다."
        ],
        "en": [
          "Take the axes as the x- and y-axes. In the first axial cross-section, the line through the apex (5,0) and rim (−3,3) is 3x+8y=15.",
          "The planes 3x±8y=15 support the first cone in space. A center (u,v,w) must stay at least r from both, so 3u+8|v|≤15−√73r. Swap u and v for the other cone.",
          "Adding gives a nonnegative left side, so r≤15/√73. At the origin the side clearance is 15/√73 and the base clearance is 3, so the bound is attained.",
          "The maximum r² is 225/73, whose numerator plus denominator is 298."
        ]
      }),
    "2020|II|8": reviewedEntry(2020,"II",8,101,
      {"zh-Hans":"绝对值递归与零点和",ko:"절댓값 점화와 영점의 합",en:"Absolute-value recurrences and zero sums"},
      {"zh-Hans":["区间上的逆像","等差零点列","阈值比较"],ko:["구간별 역상","등차 영점","기준값 비교"],en:["interval preimages","arithmetic zero set","threshold comparison"]},
      {
        "zh-Hans": [
          "若 fₙ(x)=0，则 |x−n| 必须是 fₙ₋₁ 的非负零点。每个这样的零点 z 给出 n−z 和 n+z；z=0 时只有一个值。",
          "f₁ 的零点是 1。用归纳法，上一步的非负零点从 0 或 1 起，每次加 2，直到 Tₙ₋₁=(n−1)n/2。关于 n 对称后，从 n−Tₙ₋₁ 到 n+Tₙ₋₁ 每隔 2 都是零点。",
          "共有 Tₙ₋₁+1 个零点，平均值为 n，所以总和为 n(Tₙ₋₁+1)，随 n 增大。",
          "n=100 时总和为 495100，n=101 时为 510151。第一次超过 500000 的 n 是 101。"
        ],
        "ko": [
          "fₙ(x)=0이려면 |x−n|이 fₙ₋₁의 음이 아닌 영점이어야 합니다. 이전 영점 z마다 n−z와 n+z가 생기고, z=0이면 두 값이 같습니다.",
          "f₁의 영점은 1입니다. 귀납적으로 이전의 음이 아닌 영점은 0 또는 1에서 Tₙ₋₁=(n−1)n/2까지 2씩 늘어납니다. 이를 n 양쪽에 놓으면 n−Tₙ₋₁부터 n+Tₙ₋₁까지 간격이 2입니다.",
          "영점은 Tₙ₋₁+1개이고 평균은 n입니다. 합은 n(Tₙ₋₁+1)입니다. 이 식은 n이 커질수록 증가합니다.",
          "n=100에서 합은 495100, n=101에서 합은 510151입니다. 처음으로 500000을 넘는 n은 101입니다."
        ],
        "en": [
          "For fₙ(x)=0, |x−n| must be a nonnegative zero of fₙ₋₁. Each such zero z gives n−z and n+z, with one value if z=0.",
          "Start with the zero 1 of f₁. Inductively the nonnegative zeros run by twos from 0 or 1 to Tₙ₋₁=(n−1)n/2. Reflecting about n gives every second integer from n−Tₙ₋₁ to n+Tₙ₋₁.",
          "There are Tₙ₋₁+1 zeros with mean n, so their sum is n(Tₙ₋₁+1). This grows with n.",
          "At n=100 the sum is 495100. At n=101 it is 510151. The first n above 500000 is 101."
        ]
      }),
    "2020|II|9": reviewedEntry(2020,"II",9,90,
      {"zh-Hans":"受限排列与容斥",ko:"제한된 순열과 포함배제",en:"Restricted permutations and inclusion-exclusion"},
      {"zh-Hans":["禁相邻条件","相邻关系合并成块","容斥"],ko:["이웃 금지","연속 구간을 블록으로 묶기","포함배제"],en:["forbidden adjacencies","block contraction","inclusion-exclusion"]},
      {
        "zh-Hans": [
          "按最初的座次把六人编号为 1 至 6。不能再次相邻的是 (1,2)、(2,3)、…、(5,6) 这五对。",
          "若选出的 k 条相邻要求组成 r 个连续的组，每个组的内部顺序有两种。将各组看作整体，座次共有 2ʳ(6−k)! 种。",
          "对 k=0 到 5，把所有所选相邻条件下的座次相加。表中依次为 720、1200、768、228、32、2。",
          "由容斥原理得 720−1200+768−228+32−2=90。"
        ],
        "ko": [
          "처음 자리의 순서대로 여섯 사람을 1~6으로 표시합니다. 새 자리에서 이웃하면 안 되는 짝은 (1,2),(2,3),…,(5,6)입니다.",
          "선택한 이웃 조건이 k개이고 서로 연결된 덩어리가 r개라면, 각 덩어리의 내부 순서는 두 가지입니다. 전체 배치 수는 2ʳ(6−k)!입니다.",
          "k=0,1,…,5에서 선택한 조건마다 배치 수를 합산합니다. 표의 합은 720,1200,768,228,32,2입니다.",
          "포함배제 원리로 720−1200+768−228+32−2=90을 얻습니다."
        ],
        "en": [
          "Label the people 1 through 6 in their original order. The five pairs that must not sit together again are (1,2),(2,3),…,(5,6).",
          "For a selected set of k adjacency requirements with r connected blocks, each block can face either way. Treating them as units gives 2ʳ(6−k)! seatings.",
          "For each k from 0 to 5, sum over all choices of the required pairs. The table gives 720,1200,768,228,32,2.",
          "Inclusion–exclusion gives 720−1200+768−228+32−2=90."
        ]
      }),
    "2020|II|10": reviewedEntry(2020,"II",10,239,
      {"zh-Hans":"立方和与同余",ko:"세제곱합과 합동식",en:"Cube sums and congruences"},
      {"zh-Hans":["平方公式","模n+5化简","候选回代"],ko:["제곱 공식","mod n+5 정리","후보 대입 검증"],en:["sum-of-cubes identity","reduction modulo n+5","candidate verification"]},
      {
        "zh-Hans": [
          "令 K=n(n+1)/2，立方和为 K²。取模 n+5，有 n≡−5，所以 2K≡20。",
          "因此 4K²≡400。若 K² 的余数为 17，则 n+5 整除 400−4·17=332，且大于 17。",
          "n+5 的候选为 83、166、332。检验乘以 4 之前的原余数，只有前两个成立。",
          "所以 n 为 78 或 161，两数之和为 239。"
        ],
        "ko": [
          "K=n(n+1)/2라 두면 1³+2³+⋯+n³=K²입니다. n+5로 나눈 나머지를 볼 때 n≡−5이므로 2K≡20입니다.",
          "그러므로 4K²≡400입니다. K²의 나머지가 17이면 n+5는 400−4·17=332의 약수이고 17보다 큽니다.",
          "가능한 n+5는 83,166,332입니다. 4를 곱하기 전의 원래 나머지를 각각 확인하면 앞의 두 값만 조건을 만족합니다.",
          "따라서 n은 78과 161이고, 합은 239입니다."
        ],
        "en": [
          "Let K=n(n+1)/2. Then the sum of the cubes is K². Modulo n+5 we have n≡−5, so 2K≡20.",
          "Therefore 4K²≡400. If K² has remainder 17, n+5 divides 400−4·17=332 and exceeds 17.",
          "The candidates for n+5 are 83,166,332. Check the original remainder before multiplication by 4. Only the first two work.",
          "Thus n is 78 or 161, with sum 239."
        ]
      }),
    "2020|II|11": reviewedEntry(2020,"II",11,71,
      {"zh-Hans":"多项式根与韦达定理",ko:"다항식의 근과 근과 계수",en:"Polynomial roots and Vieta’s formulas"},
      {"zh-Hans":["共享根命名","根和关系","常数项关系"],ko:["공통근 지정","근의 합 관계","상수항 관계"],en:["labeling shared roots","root-sum relations","constant terms"]},
      {
        "zh-Hans": [
          "设 P+Q 与 P+R 的公共根为 a，P+Q 与 Q+R 的公共根为 b，余下的公共根为 c。三个和的根分别为 (a,b)、(a,c)、(b,c)。",
          "(P+Q)+(P+R)−(Q+R)=2P 的 x 项系数为 −4a=−6，所以 a=3/2。又有 2ab=P(0)+Q(0)=−5，得 b=−5/3。",
          "设 s=R(0)。则 2ac=s−7、2bc=s+2。两式相减，得到 c=−27/19。",
          "把 c 代入第一个等式得 s=52/19，分子与分母之和为 71。"
        ],
        "ko": [
          "P+Q와 P+R의 공통근을 a, P+Q와 Q+R의 공통근을 b, 나머지 공통근을 c라 둡니다. 세 합은 각각 근 (a,b), (a,c), (b,c)를 가집니다.",
          "(P+Q)+(P+R)−(Q+R)=2P입니다. x의 계수를 비교하면 −4a=−6이므로 a=3/2입니다. 또 P(0)+Q(0)=−5이므로 2ab=−5에서 b=−5/3입니다.",
          "R(0)=s라 하면 2ac=s−7, 2bc=s+2입니다. 두 식을 빼서 c=−27/19를 얻습니다.",
          "첫 식에 c를 넣으면 s=52/19입니다. 분자와 분모의 합은 71입니다."
        ],
        "en": [
          "Let a be the shared root of P+Q and P+R, b the shared root of P+Q and Q+R, and c the last shared root. The three sums have roots (a,b), (a,c), (b,c).",
          "The combination (P+Q)+(P+R)−(Q+R)=2P has x coefficient −4a=−6, so a=3/2. Also 2ab=P(0)+Q(0)=−5, giving b=−5/3.",
          "Let s=R(0). Then 2ac=s−7 and 2bc=s+2. Subtract these to obtain c=−27/19.",
          "Substitute c into the first equation to get s=52/19. The requested sum is 71."
        ]
      }),
    "2020|II|12": reviewedEntry(2020,"II",12,248,
      {"zh-Hans":"坐标几何与行主序编号",ko:"좌표기하와 행 우선 번호",en:"Coordinate geometry and row-major indexing"},
      {"zh-Hans":["行列编号换算","直线穿过单位方格","奇数约束计数"],ko:["행·열 번호 변환","단위 정사각형 내부 통과","홀수 조건 세기"],en:["row-column indexing","line through a unit square","odd-parameter counting"]},
      {
        "zh-Hans": [
          "取左上角为原点，向下为 y 的正方向。第 200 格和第 2000 格的中心分别为 (199.5,0.5) 与 ((1999 mod n)+0.5,m−0.5)。",
          "第 2000 格在最后一行，所以 m=⌊1999/n⌋+1；首行至少有 200 格，故 n≥200。用 1098 除以 n 的商与余数定位第 1099 格。",
          "求直线在第 1099 格所在行的上下边缘处的 x 值。两值之间的区间必须和该格所在列的开区间重叠，直线才穿过内部。",
          "n 的四组奇数范围为 667 至 999、401 至 499、287 至 333、223 至 249。检验交线后分别排除 2、2、2、1 个，剩下 165+48+22+13=248 个。"
        ],
        "ko": [
          "왼쪽 위를 원점으로 두고 아래로 갈수록 y가 커지게 합니다. 200번 중심은 (199.5,0.5), 2000번 중심은 ((1999 mod n)+0.5,m−0.5)입니다.",
          "2000번이 맨 아래 행에 있으므로 m=⌊1999/n⌋+1이고, n≥200입니다. 1099번 칸의 행과 열은 1098을 n으로 나눈 몫과 나머지입니다.",
          "1099번 행의 위·아래 높이에서 직선의 x값을 구합니다. 그 사이가 1099번 열의 열린 구간과 겹쳐야 칸의 내부를 지납니다.",
          "홀수 n을 667~999, 401~499, 287~333, 223~249로 나눕니다. 교점 조건을 적용하면 각각 두 개, 두 개, 두 개, 한 개가 제외됩니다. 남은 165+48+22+13=248입니다."
        ],
        "en": [
          "Use the upper left as the origin, with y increasing downward. The centers of squares 200 and 2000 are (199.5,0.5) and ((1999 mod n)+0.5,m−0.5).",
          "Square 2000 is in the last row, so m=⌊1999/n⌋+1, and the first row requires n≥200. Use the quotient and remainder of 1098 divided by n for square 1099.",
          "Find the line’s x-values at the two row edges of square 1099. The intervening interval must overlap the open column interval so the line enters the interior.",
          "The odd n ranges are 667–999, 401–499, 287–333 and 223–249. The line test excludes two, two, two and one respectively. The remaining counts sum to 165+48+22+13=248."
        ]
      }),
    "2020|II|13": reviewedEntry(2020,"II",13,60,
      {"zh-Hans":"切线长度与内切圆面积",ko:"접선 길이와 내접원 넓이",en:"Tangent lengths and an incircle"},
      {"zh-Hans":["从同一点引出的切线段","半外角","内切圆面积公式"],ko:["한 점에서의 접선 길이","반외각","내접원 넓이 공식"],en:["equal tangents","half-exterior angles","incircle area formula"]},
      {
        "zh-Hans": [
          "从同一顶点引出的两条切线段等长。依次把五个长度记为 a、b、c、d、e。解边长方程，得 (3,2,4,2,4)。",
          "设内切圆半径为 r，顶点外角的一半为 φ。直角三角形给出 tan φ=切线段长/r。五个半外角之和为 180°。",
          "r=4 时，两个长度为 4 的顶点各对应 45°。两倍的 arctan(1/2) 的正切为 4/3，与 arctan(3/4) 互余，所以其余三个角之和为 90°。",
          "角度总和随 r 严格减小，所以半径唯一。半周长为 15，面积为 4·15=60。"
        ],
        "ko": [
          "각 꼭짓점에서 두 접점까지의 길이는 같습니다. 꼭짓점 순서대로 이 길이를 a,b,c,d,e라 두고 변의 길이를 더해 (3,2,4,2,4)를 얻습니다.",
          "반지름을 r, 한 꼭짓점의 외각의 절반을 φ라 하면 직각삼각형에서 tan φ는 접선 길이/r입니다. 다섯 외각의 절반을 더하면 180°입니다.",
          "r=4이면 접선 길이 4인 두 각이 각각 45°입니다. 나머지는 arctan(3/4)와 arctan(1/2) 두 개입니다. 두 arctan(1/2)의 합의 탄젠트가 4/3이어서 나머지 세 각의 합이 90°입니다.",
          "r이 커지면 다섯 각의 합은 감소하므로 이 r은 유일합니다. 반둘레가 15이므로 넓이는 4·15=60입니다."
        ],
        "en": [
          "The two tangents from a vertex have equal length. Let the five lengths in order be a,b,c,d,e. Solve the side-sum equations to get (3,2,4,2,4).",
          "Let r be the inradius and φ half an exterior angle. The right triangle gives tan φ=(tangent length)/r. The five half-exterior angles sum to 180°.",
          "For r=4, the two lengths 4 give 45° each. Twice arctan(1/2) has tangent 4/3 and is complementary to arctan(3/4). Thus the other angles total 90°.",
          "The angle sum strictly decreases with r, so this radius is unique. The semiperimeter is 15, so the area is 4·15=60."
        ]
      }),
    "2020|II|14": reviewedEntry(2020,"II",14,10,
      {"zh-Hans":"分数部分函数与组合计数",ko:"소수 부분 함수와 조합 계수",en:"Fractional-part functions and binomial counting"},
      {"zh-Hans":["区间上的单调双射","逆像计数","冰球杆恒等式"],ko:["구간별 단조 대응","역상 개수","하키스틱 항등식"],en:["monotone interval bijections","preimage counts","hockey-stick identity"]},
      {
        "zh-Hans": [
          "写成 x=k+t，其中 0≤t<1。对 k≥0，f(x)=(k+t)t 在 [k,k+1) 上严格递增，恰好取遍 [0,k+1) 中各值一次。",
          "从 17 逆推一次，整数部分 j≥17 的区间各有一个解。再逆推时整数部分 k≥j，最后一次的整数部分 ℓ≥k。",
          "端点 x=2020 会被映到 0，不能得到 17。所以只须计数整数链 17≤j≤k≤ℓ≤2019。",
          "相当于从 2003 个数中允许重复地选三个，得到 C(2005,3)，其除以 1000 的余数为 10。"
        ],
        "ko": [
          "x=k+t, 0≤t<1로 쓰면 f(x)=(k+t)t입니다. k가 음이 아닌 정수일 때 이 식은 구간 [k,k+1)에서 값의 범위 [0,k+1)를 한 번씩 지납니다.",
          "17의 첫 역상은 정수부분이 j≥17인 구간마다 하나입니다. 다음 역상은 정수부분이 k≥j, 마지막 역상은 정수부분이 ℓ≥k인 구간마다 하나입니다.",
          "x=2020에서는 f(x)=0이므로 17에 도달하지 않습니다. 따라서 17≤j≤k≤ℓ≤2019인 정수 사슬을 세면 됩니다.",
          "같은 수를 고를 수 있는 2003개 숫자에서 세 개를 고르므로 C(2005,3)입니다. 1000으로 나눈 나머지는 10입니다."
        ],
        "en": [
          "Write x=k+t with 0≤t<1. For k≥0, f(x)=(k+t)t increases on [k,k+1), taking every value in [0,k+1) once.",
          "The first inverse of 17 has one value in each interval with integer part j≥17. The next inverse has one in each interval with k≥j, then the last with ℓ≥k.",
          "The endpoint x=2020 maps to zero and cannot reach 17. Count integer chains 17≤j≤k≤ℓ≤2019.",
          "This is a choice of three numbers with repetition from 2003 values, giving C(2005,3). Its remainder modulo 1000 is 10."
        ]
      }),
    "2020|II|15": reviewedEntry(2020,"II",15,717,
      {"zh-Hans":"切线与平行四边形",ko:"접선과 평행사변형",en:"Tangents and a parallelogram"},
      {"zh-Hans":["弦切角定理","圆内接四边形","平行四边形的对角线"],ko:["접선과 현이 이루는 각","원에 내접하는 사각형","평행사변형의 대각선"],en:["tangent–chord theorem","cyclic quadrilaterals","parallelogram diagonals"]},
      {
        "zh-Hans": [
          "取 BC 的中点 M。由于 TB=TC，等腰三角形 TBC 的中线 TM 垂直于 BC。BM=11，勾股定理给出 TM²=16²−11²=135。",
          "∠BXT=∠BMT=90°，所以 B、X、M、T 同在以 BT 为直径的圆上。由弦切角定理，∠TBA>90°，所以 X 在 B 外侧。∠MXA 与 ∠MTB 同对弦 MB，且 ∠MTB=90°−∠BAC，所以 MX⊥AC。同理 MY⊥AB。",
          "MX 和 TY 都垂直于 AC，MY 和 TX 都垂直于 AB，所以 MXTY 是平行四边形。对角线 MT、XY 的长度平方之和等于四条边的长度平方之和，即 TM²+XY²=2(TX²+TY²)。",
          "设 D=XY²。题目给出 TX²+TY²=1143−D，所以 135+D=2(1143−D)。解得 3D=2151，因此 XY²=717。"
        ],
        "ko": [
          "BC의 중점을 M이라 둡니다. TB=TC이므로 이등변삼각형 TBC에서 TM은 BC에 수직입니다. BM=11이고, 피타고라스 정리를 쓰면 TM²=16²−11²=135입니다.",
          "∠BXT=∠BMT=90°이므로 B, X, M, T는 BT를 지름으로 하는 원 위에 있습니다. 접선과 현의 성질에서 ∠TBA>90°이므로 X는 B 너머에 있습니다. 같은 현 MB를 보면 ∠MXA=∠MTB=90°−∠BAC입니다. 따라서 MX⊥AC이고, 같은 방법으로 MY⊥AB입니다.",
          "MX와 TY는 모두 AC에, MY와 TX는 모두 AB에 수직이므로 MXTY는 평행사변형입니다. 대각선 MT, XY의 길이 제곱의 합은 네 변의 길이 제곱의 합과 같습니다. 따라서 TM²+XY²=2(TX²+TY²)입니다.",
          "D=XY²라 두면 문제의 조건에서 TX²+TY²=1143−D입니다. 따라서 135+D=2(1143−D)이고, 3D=2151이므로 XY²=717입니다."
        ],
        "en": [
          "Mark the midpoint M of BC. Since TB=TC, the median TM of isosceles triangle TBC is perpendicular to BC. With BM=11, the Pythagorean theorem gives TM²=16²−11²=135.",
          "Both right angles put B, X, M, T on the circle with diameter BT. The tangent–chord theorem gives ∠TBA>90°, placing X beyond B. Chord MB gives ∠MXA=∠MTB=90°−∠BAC, so MX⊥AC. Likewise MY⊥AB.",
          "Since MX and TY are perpendicular to AC, they are parallel. Likewise MY ∥ TX. So MXTY is a parallelogram. Its diagonal squares sum to its four side squares: TM²+XY²=2(TX²+TY²).",
          "Let D=XY². The given sum yields TX²+TY²=1143−D. Substitution gives 135+D=2(1143−D), so 3D=2151 and XY²=717."
        ]
      }),
    "2020|I|1": reviewedEntry(2020,"I",1,547,
      {"zh-Hans":"等腰三角形与角追踪",ko:"이등변삼각형과 각 추적",en:"Isosceles triangles and angle chasing"},
      {"zh-Hans":["等腰三角形底角","外角定理","三角形内角和"],ko:["이등변삼각형의 밑각","외각 정리","삼각형 내각의 합"],en:["base angles","exterior-angle theorem","triangle angle sum"]},
      {
        "zh-Hans": [
          "设 ∠BAC=α。由于 AE=ED，等腰三角形 AED 中 ∠ADE=α，所以外角 ∠DEB=2α。",
          "由于 ED=DB，∠EBD 也是 2α，所以 ∠EDB=180°−4α。由 A、D、C 在同一直线上，得 ∠BDC=3α。",
          "由于 DB=BC，∠BCD=∠BDC=3α。又因为 AB=AC，∠ABC 也等于 3α。",
          "三个内角之和给出 7α=180°。所以 ∠ABC=540/7°，分子与分母之和为 547。"
        ],
        "ko": [
          "꼭짓각 ∠BAC=α라 둡니다. AE=ED인 이등변삼각형 AED에서 ∠ADE=α이고, 바깥각 ∠DEB=2α입니다.",
          "ED=DB이므로 ∠EBD도 2α입니다. ∠EDB=180°−4α이고 A,D,C가 한 직선 위에 있으므로 ∠BDC=3α입니다.",
          "DB=BC이므로 ∠BCD=∠BDC=3α입니다. AB=AC인 삼각형 ABC에서 ∠ABC도 3α입니다.",
          "세 각을 더하면 7α=180°입니다. ∠ABC=540/7°이므로 분자와 분모의 합은 547입니다."
        ],
        "en": [
          "Put ∠BAC=α. In isosceles triangle AED, ∠ADE=α because AE=ED. Its exterior angle ∠DEB is 2α.",
          "Since ED=DB, ∠EBD is also 2α, giving ∠EDB=180°−4α. The straight angle at D then gives ∠BDC=3α.",
          "Since DB=BC, ∠BCD=∠BDC=3α. As AB=AC, the angle ∠ABC is also 3α.",
          "The triangle’s angles add to 7α=180°. Thus ∠ABC=540/7° and the required sum is 547."
        ]
      }),
    "2020|I|2": reviewedEntry(2020,"I",2,17,
      {"zh-Hans":"对数与等比数列",ko:"로그와 등비수열",en:"Logarithms and geometric sequences"},
      {"zh-Hans":["换底公式","等比中项","公比符号"],ko:["밑 변환","등비중항","공비의 부호"],en:["change of base","geometric mean","sign of the ratio"]},
      {
        "zh-Hans": [
          "令 t=log₂x，三个数依次为 (1+t)/3、t/2、t。",
          "等比数列中间一项的平方等于两端的乘积，所以 (t/2)²=t(1+t)/3。",
          "若 t=0，第一项到第二项的公比为 0。不符合条件。若 t≠0，化简得 3t=4+4t，所以 t=−4。",
          "于是 x=2⁻⁴=1/16，三个数为 −1、−2、−4，公比为 2。所求和为 17。"
        ],
        "ko": [
          "t=log₂x라 두면 세 항은 (1+t)/3, t/2, t입니다.",
          "등비수열에서 가운데 항의 제곱은 양끝 항의 곱과 같습니다. 따라서 (t/2)²=t(1+t)/3입니다.",
          "t=0이면 공비가 양수가 아닙니다. t≠0으로 정리하면 3t=4+4t이므로 t=−4입니다.",
          "x=2⁻⁴=1/16이고 실제 세 항은 −1,−2,−4라 공비가 2입니다. 정답은 17입니다."
        ],
        "en": [
          "Set t=log₂x. The terms are then (1+t)/3, t/2 and t.",
          "In a geometric sequence the square of the middle term is the product of the outer terms. Thus (t/2)²=t(1+t)/3.",
          "If t=0, the ratio from the first term is zero. For t≠0 the equation simplifies to 3t=4+4t, so t=−4.",
          "The value is x=2⁻⁴=1/16. The three terms are −1,−2,−4 with ratio 2. The requested sum is 17."
        ]
      }),
    "2020|I|3": reviewedEntry(2020,"I",3,621,
      {"zh-Hans":"进制与数字",ko:"진법과 자릿값",en:"Bases and place value"},
      {"zh-Hans":["进制展开","数字范围","最小值筛选"],ko:["진법 전개","숫자 범위","최솟값 탐색"],en:["base expansion","digit bounds","least-value search"]},
      {
        "zh-Hans": [
          "把两种进制都化成十进制：121a+11b+c=512+64b+8c+a。整理得 120a=512+53b+7c。",
          "右边至少为 512，所以 a≥5。因为 a 是十一进制的首位，要求最小的 N，要先试 a=5。",
          "a=5 时，53b+7c=88。b≥2 会太大，b=0 时最大只有 49。因此取 b=1、c=5。",
          "十进制数为 121·5+11+5=621。每个数位都符合两种进制的要求。"
        ],
        "ko": [
          "두 표현을 십진법으로 바꾸면 121a+11b+c=512+64b+8c+a입니다. 정리하면 120a=512+53b+7c입니다.",
          "오른쪽이 512 이상이므로 a≥5입니다. 11진법에서 a가 첫 자리이므로 가장 작은 N을 찾으려면 a=5부터 봅니다.",
          "a=5이면 53b+7c=88입니다. b≥2는 너무 크고, b=0이면 7c≤49라 부족합니다. b=1, c=5가 조건을 만족합니다.",
          "십진법 값은 121·5+11+5=621입니다. 두 진법에서 모든 자릿수가 0부터 7 사이에 있습니다."
        ],
        "en": [
          "Convert both bases to decimal: 121a+11b+c=512+64b+8c+a. Rearranging gives 120a=512+53b+7c.",
          "The right side is at least 512, so a≥5. Since a is the leading base-eleven digit, try a=5 first for the least N.",
          "At a=5 we need 53b+7c=88. Values b≥2 are too large, and b=0 gives at most 49. Then b=1,c=5 works.",
          "The decimal value is 121·5+11+5=621. All digits are valid in both representations."
        ]
      }),
    "2020|I|4": reviewedEntry(2020,"I",4,93,
      {"zh-Hans":"整除与数字和",ko:"배수와 자릿수 합",en:"Divisibility and digit sums"},
      {"zh-Hans":["末四位表示","因数枚举","数字和"],ko:["끝 네 자리 표현","약수 열거","자릿수 합"],en:["last-four-digit form","divisor enumeration","digit sums"]},
      {
        "zh-Hans": [
          "写 N=10000k+2020，去掉末四位后是 k。因为 k 整除 10000k，所以 k 整除 N 当且仅当它整除 2020。",
          "分解 2020=2²·5·101，得知有 12 个因数。把这些因数的数位和相加得 45。",
          "末四位 2020 为每个数的数位和增加 4。因此总和为 45+12·4=93。"
        ],
        "ko": [
          "N=10000k+2020으로 씁니다. 뒤 네 자리를 떼면 k가 남습니다. k가 N을 나눈다는 조건은 k가 2020을 나눈다는 조건과 같습니다.",
          "2020=2²·5·101이므로 약수는 12개입니다. 표에 모든 약수와 자릿수 합을 적어 45를 얻습니다.",
          "끝의 2020은 각 수에 4씩 더합니다. 전체 자릿수 합은 45+12·4=93입니다."
        ],
        "en": [
          "Write N=10000k+2020. Removing the last four digits leaves k. Since k divides 10000k, k divides N exactly when it divides 2020.",
          "The factorization 2020=2²·5·101 gives 12 divisors. Add the digit sums of those divisors to get 45.",
          "The block 2020 adds 4 to each of the 12 digit sums. The total is 45+12·4=93."
        ]
      }),
    "2020|I|5": reviewedEntry(2020,"I",5,52,
      {"zh-Hans":"排列与单调子序列",ko:"순열과 단조 부분수열",en:"Permutations and monotone subsequences"},
      {"zh-Hans":["删去一个元素","相邻交换","对称计数"],ko:["원소 하나 삭제","인접 교환","대칭 계수"],en:["delete one element","adjacent swaps","symmetry counting"]},
      {
        "zh-Hans": [
          "先数删除一张后可递增的排列。选要删除的一张，把其余五张递增排列，再把这张插在六个位置之一，共 36 种构造。",
          "若删除两张不同的牌分别都有效，则任何逆序对都必须由这两张牌组成。所以原排列要么已递增，要么只交换了相邻两张。",
          "完全递增的排列被数了六次，五种相邻交换各被数了两次。减去重复后得 36−5−5=26。",
          "反转也给出 26 种可递减的排列。六张牌的两个五项子序列至少共用四张牌，不能同时递增和递减。因此共有 52 种。"
        ],
        "ko": [
          "남은 카드가 증가하는 배치부터 셉니다. 뺄 카드 한 장을 고르고, 나머지를 증가하도록 놓은 뒤 빈자리 여섯 곳 중 하나에 넣습니다. 36가지입니다.",
          "뺄 카드가 두 종류 이상이면 모든 역순 쌍은 그 두 카드로 이루어져야 합니다. 따라서 완전히 정렬된 경우나 이웃한 두 카드만 바꾼 경우입니다.",
          "정렬된 배치는 여섯 번 세었고 이웃 교환 다섯 개는 두 번씩 세었습니다. 중복을 빼면 36−5−5=26입니다.",
          "내림차순도 26가지입니다. 두 경우의 길이 5 부분수열은 적어도 카드 네 장을 공유하므로 한 배치에서 둘 다 성립할 수 없습니다. 합은 52입니다."
        ],
        "en": [
          "First count rows that can become increasing. Choose the card to remove, arrange the other five in order, and insert that card at one of six positions. This gives 36 constructions.",
          "If two different deletions work, any inverted pair must contain both deleted cards. So the row is sorted, or it differs from a sorted row by just one adjacent swap.",
          "The sorted row is counted six times. Each of the five adjacent swaps is counted twice. Remove those extras to get 36−5−5=26.",
          "Reversal gives 26 decreasing cases. Two length-five subsequences from six cards share at least four cards, so one row cannot contain both orders. The total is 52."
        ]
      }),
    "2020|I|6": reviewedEntry(2020,"I",6,173,
      {"zh-Hans":"球体与勾股定理",ko:"구와 피타고라스 정리",en:"Spheres and the Pythagorean theorem"},
      {"zh-Hans":["球心到平面距离","空间距离","根式消元"],ko:["구 중심과 평면 거리","공간 거리","무리식 제거"],en:["sphere-center height","spatial distance","radical elimination"]},
      {
        "zh-Hans": [
          "设两球的半径为 r。在通过半径为 a 的圆孔的截面中，由直角三角形可得球心的高度为 √(r²−a²)。",
          "两球心的水平距离为 7，高度之差为 √(r²−1)−√(r²−4)。两球外切，所以球心距离的平方为 4r²。",
          "展开后得 √((r²−1)(r²−4))=22−r²。再次平方并消去相同的项，得到 39r²=480。",
          "r²=160/13 使 22−r² 为正，符合原方程。分子与分母之和为 173。"
        ],
        "ko": [
          "두 구의 반지름을 r이라 둡니다. 구멍 반지름이 a이면 구멍과 구 중심을 잇는 단면의 직각삼각형에서 중심의 높이는 √(r²−a²)입니다.",
          "두 중심의 가로 거리는 7이고 높이 차는 √(r²−1)−√(r²−4)입니다. 두 구가 접하므로 그 거리의 제곱은 4r²입니다.",
          "식의 제곱을 풀어 정리하면 √((r²−1)(r²−4))=22−r²입니다. 양변을 제곱하고 공통항을 없애 39r²=480을 얻습니다.",
          "r²=160/13이면 22−r²가 양수로 원래 식에 맞습니다. 분자와 분모의 합은 173입니다."
        ],
        "en": [
          "Let r be the common sphere radius. In a cross-section through a hole of radius a, the right triangle gives a center height of √(r²−a²).",
          "The centers are 7 apart horizontally and differ in height by √(r²−1)−√(r²−4). Since the spheres touch, the squared center distance is 4r².",
          "Expanding gives √((r²−1)(r²−4))=22−r². Square again and cancel the common terms to obtain 39r²=480.",
          "The value r²=160/13 makes 22−r² positive, so it satisfies the original equation. The requested sum is 173."
        ]
      }),
    "2020|I|7": reviewedEntry(2020,"I",7,81,
      {"zh-Hans":"组合计数与质因数",ko:"조합론과 소인수",en:"Combinatorics and prime factors"},
      {"zh-Hans":["范德蒙德恒等式","二项式系数","质因数分解"],ko:["반데르몬드 항등식","이항계수","소인수분해"],en:["Vandermonde identity","binomial coefficient","prime factorization"]},
      {
        "zh-Hans": [
          "若委员会有 k 名男性，则有 k+1 名女性。把各个 k 对应的 C(11,k)C(12,k+1) 相加。",
          "从 12 名女性中选 k+1 人等同于选出 11−k 名未入选的女性。于是原和相当于从 23 人中共选 11 人，并按男性人数分类。",
          "C(23,11) 的质因数分解为 2·7·13·17·19·23。质因数之和为 81。"
        ],
        "ko": [
          "남성을 k명 고르면 여성은 k+1명입니다. 따라서 가능한 위원회 수는 각 k에 대한 C(11,k)C(12,k+1)의 합입니다.",
          "12명 중 k+1명을 고르는 수는 뽑지 않는 11−k명을 고르는 수와 같습니다. 따라서 23명 중 총 11명을 고르면서 남성 수를 k명으로 분류한 합과 같습니다.",
          "C(23,11)을 소인수분해하면 2·7·13·17·19·23입니다. 이 소수들의 합은 81입니다."
        ],
        "en": [
          "If the committee has k men it has k+1 women. Sum C(11,k)C(12,k+1) over k.",
          "Choosing k+1 of the 12 women equals choosing the 11−k unselected women. Now the sum counts groups of 11 from all 23, classified by the number chosen from the men.",
          "The prime factorization of C(23,11) is 2·7·13·17·19·23. The primes sum to 81."
        ]
      }),
    "2020|I|8": reviewedEntry(2020,"I",8,103,
      {"zh-Hans":"复数与无穷等比级数",ko:"복소수와 무한등비급수",en:"Complex numbers and an infinite geometric series"},
      {"zh-Hans":["方向旋转","收敛级数","复数模长"],ko:["방향 회전","수렴하는 급수","복소수의 절댓값"],en:["rotating direction","convergent series","complex modulus"]},
      {
        "zh-Hans": [
          "用复数 5 表示第一天的位移。以后每次距离减半并逆时针旋转 60°，所以每次乘以 z=(1+i√3)/4。",
          "因为 |z|=1/2，极限位置 P 是无穷等比级数的和 5/(1−z)。",
          "有 |1−z|²=(3/4)²+(√3/4)²=3/4。因此 OP²=25/(3/4)=100/3，所求和为 103。"
        ],
        "ko": [
          "첫날 이동을 복소수 5로 놓습니다. 이후에는 길이를 반으로 줄이고 60° 반시계 방향으로 돌리므로 매번 z=(1+i√3)/4를 곱합니다.",
          "|z|=1/2이므로 최종 위치 P는 무한등비급수의 합 5/(1−z)입니다.",
          "|1−z|²=(3/4)²+(√3/4)²=3/4입니다. 따라서 OP²=25/(3/4)=100/3이고 합은 103입니다."
        ],
        "en": [
          "Represent the first displacement by 5. Each later displacement is half as long and rotated 60° counterclockwise, so multiply by z=(1+i√3)/4.",
          "Since |z|=1/2, the limiting position P is the geometric sum 5/(1−z).",
          "We have |1−z|²=(3/4)²+(√3/4)²=3/4. Thus OP²=25/(3/4)=100/3 and the requested sum is 103."
        ]
      }),
    "2020|I|9": reviewedEntry(2020,"I",9,77,
      {"zh-Hans":"因数上的偏序概率",ko:"약수의 부분순서 확률",en:"A divisibility-order probability"},
      {"zh-Hans":["指数表示因数","独立计数","重组合"],ko:["지수로 약수 표현","독립 계수","중복조합"],en:["exponent representation","independent counting","multisets"]},
      {
        "zh-Hans": [
          "分解 20⁹=2¹⁸·5⁹。每个因数由两个指数唯一决定：2 的指数从 0 到 18，5 的指数从 0 到 9。",
          "前一个数要整除后一个数，所以这两类指数各自都要不下降。这样的三个指数相当于允许重复地选择三个。",
          "两个概率为 C(21,3)/19³ 和 C(12,3)/10³。两类指数独立，概率相乘为 77/1805，所求分子是 77。"
        ],
        "ko": [
          "20⁹=2¹⁸·5⁹입니다. 약수는 2의 지수 0~18과 5의 지수 0~9의 조합으로 정해집니다.",
          "앞의 수가 뒤의 수를 나누려면 두 소인수의 지수가 각각 감소하지 않아야 합니다. 가능한 지수 삼중쌍은 중복을 허용해 고르는 경우입니다.",
          "2의 지수에서 C(21,3)/19³, 5의 지수에서 C(12,3)/10³입니다. 두 선택은 독립이므로 곱은 77/1805입니다. 묻는 분자는 77입니다."
        ],
        "en": [
          "Factor 20⁹=2¹⁸·5⁹. Each divisor is uniquely a pair of exponents: 0–18 for 2 and 0–9 for 5.",
          "Each divisor must divide the next, so each list of three exponents must be nondecreasing. These triples are selections with repetition.",
          "The two probabilities are C(21,3)/19³ and C(12,3)/10³. Multiply the independent probabilities to get 77/1805. The numerator is 77."
        ]
      }),
    "2020|I|10": reviewedEntry(2020,"I",10,407,
      {"zh-Hans":"整除性与质数指数",ko:"배수 관계와 소수 지수",en:"Divisibility and prime valuations"},
      {"zh-Hans":["质因数约束","指数比较","最小候选排除"],ko:["소인수 조건","지수 비교","최솟값 후보 검증"],en:["prime-factor constraints","valuation comparison","least-candidate check"]},
      {
        "zh-Hans": [
          "因为 nⁿ 整除 mᵐ，n 的每个质因数 p 也整除 m。所以 p 整除 m+n，而 m+n 与 210 互质，故 p≥11。",
          "由于 n 不整除 m，存在 p 在 n、m 中的指数为 a>b≥1。比较指数得 bm≥an。若 m+n≤407，则 p³>407，所以 a=2、b=1。",
          "因此 m≥2n，且 p² 整除 n。若 p≥13，则和至少为 3·169>407。因此 p=11。由 121|n 和 3n≤407 得 n=121。",
          "现在 m 是至少为 242 的 11 的倍数。242 被 n 整除；253、264、275 的和不与 210 互质。第一个可行的 m 为 286，所以最小和为 407。"
        ],
        "ko": [
          "n의 소인수 p는 nⁿ이 mᵐ을 나누므로 m도 나눕니다. p가 m+n을 나누고 gcd(m+n,210)=1이므로 p≥11입니다.",
          "n이 m을 나누지 않으므로 어떤 p에서 n의 지수 a가 m의 지수 b보다 큽니다. 지수를 비교하면 bm≥an입니다. m+n≤407이면 p³>407이어서 a=2, b=1입니다.",
          "그러면 m≥2n이고 n은 p²의 배수입니다. p≥13이면 m+n≥3·169>407입니다. 따라서 p=11이고 n은 121의 배수입니다. 3n≤407에서 n=121입니다.",
          "m은 242 이상인 11의 배수입니다. 표에서 242는 n의 배수이고 253,264,275의 합은 210과 서로소가 아닙니다. m=286이 조건을 만족하므로 최소 합은 407입니다."
        ],
        "en": [
          "Each prime p of n also divides m because nⁿ divides mᵐ. Thus p divides m+n, and coprimality with 210 gives p≥11.",
          "Since n does not divide m, some p has exponents a>b≥1 in n and m. Then bm≥an. If m+n≤407, p³>407 forces a=2 and b=1.",
          "Thus m≥2n and p² divides n. If p≥13, the sum is at least 3·169>407. Hence p=11, and 3n≤407 with 121|n gives n=121.",
          "Now m is a multiple of 11 at least 242. The table excludes 242 because n divides it and excludes 253,264,275 by coprimality. The first valid m is 286, giving 407."
        ]
      }),
    "2020|I|11": reviewedEntry(2020,"I",11,510,
      {"zh-Hans":"二次多项式与韦达定理",ko:"이차다항식과 근과 계수",en:"Quadratics and Vieta’s formulas"},
      {"zh-Hans":["复合函数取根","相同与不同根分类","整数范围计数"],ko:["합성식의 근","중근과 서로 다른 근 분류","정수 범위 세기"],en:["roots under composition","equal/distinct cases","integer-range counting"]},
      {
        "zh-Hans": [
          "令 u=f(2)=4+2a+b、v=f(4)=16+4a+b。u=v 当且仅当 a=−6。",
          "此时 b、c 各有 21 种选择，取 d=−u²−cu 即可使 g(u)=0。这一类有 441 个三元组。",
          "若 u≠v，则 u、v 是 g 的两个根，所以 c=−(u+v)。由 |c|≤10 得 −15≤3a+b≤−5。",
          "按表中各个 a 数出 |b|≤10 的整数 b，排除 a=−6 后得到 69 种。总数为 441+69=510。"
        ],
        "ko": [
          "u=f(2)=4+2a+b, v=f(4)=16+4a+b라 둡니다. u=v인 것은 a=−6일 때입니다.",
          "a=−6에서는 b,c를 각각 21가지로 고른 뒤 d=−u²−cu로 놓을 수 있습니다. 이 경우 441개입니다.",
          "u≠v이면 u,v가 g의 두 근이므로 c=−(u+v)입니다. |c|≤10을 대입하면 −15≤3a+b≤−5입니다.",
          "표에서 a=−6을 빼고 |b|≤10인 경우를 세면 69개입니다. 따라서 전체는 441+69=510개입니다."
        ],
        "en": [
          "Let u=f(2)=4+2a+b and v=f(4)=16+4a+b. The two values are equal exactly when a=−6.",
          "In that case b and c can each be chosen in 21 ways; choose d=−u²−cu to make g(u)=0. This gives 441 triples.",
          "If u≠v, the two numbers are the roots of g, so c=−(u+v). The condition |c|≤10 becomes −15≤3a+b≤−5.",
          "Count the integer b with |b|≤10 for each a in the table, excluding a=−6. This gives 69 more, for a total of 510."
        ]
      }),
    "2020|I|12": reviewedEntry(2020,"I",12,270,
      {"zh-Hans":"整除链与因数个数",ko:"배수 사슬과 약수 개수",en:"Divisibility chains and divisor counts"},
      {"zh-Hans":["质因数指数","非递减三元组","约数函数"],ko:["소인수 지수","비감소 세 수열","약수 함수"],en:["prime exponents","nondecreasing triples","divisor function"]},
      {
        "zh-Hans": [
          "因为 149−2=147=3·7²，由提指数引理可知 3、7 的指数分别为 1+v₃(n)、2+v₇(n)。",
          "因此 n 必须含有 3² 与 7⁵。模 5 时，149/2 的阶为 4，所以 4|n。",
          "149⁴−2⁴ 能被 5 整除但不能被 25 整除。令 n=4k，再用提指数引理，得到 5 的指数为 1+v₅(k)，所以 5⁴|k。",
          "最小的 n 为 2²·3²·5⁴·7⁵。正因数个数为 (2+1)(2+1)(4+1)(5+1)=270。"
        ],
        "ko": [
          "149−2=147=3·7²입니다. 홀수 소수에 대한 LTE를 쓰면 3의 지수는 1+v₃(n), 7의 지수는 2+v₇(n)입니다.",
          "따라서 3³과 7⁷로 나누어지려면 n에 3²과 7⁵가 들어가야 합니다. 5로 나눈 나머지를 보면 149/2의 위수가 4이므로 4|n입니다.",
          "149⁴−2⁴는 5로 나누어지지만 25로는 나누어지지 않습니다. n=4k로 놓고 LTE를 쓰면 5의 지수는 1+v₅(k)이므로 5⁴|k입니다.",
          "가장 작은 n의 소인수분해는 2²·3²·5⁴·7⁵입니다. 약수의 개수는 (2+1)(2+1)(4+1)(5+1)=270입니다."
        ],
        "en": [
          "Since 149−2=147=3·7², lifting the exponent gives valuations 1+v₃(n) and 2+v₇(n) at 3 and 7.",
          "So n needs factors 3² and 7⁵. Modulo 5, the quotient 149/2 has order 4, requiring 4|n.",
          "The number 149⁴−2⁴ is divisible by 5 but not 25. Write n=4k and lift the exponent again. The valuation is 1+v₅(k), so 5⁴ divides k.",
          "The smallest n is 2²·3²·5⁴·7⁵. The number of divisors is (2+1)(2+1)(4+1)(5+1)=270."
        ]
      }),
    "2020|I|13": reviewedEntry(2020,"I",13,36,
      {"zh-Hans":"角平分线与面积",ko:"각의 이등분선과 넓이",en:"Angle bisectors and area"},
      {"zh-Hans":["角平分线定理","弦与圆周角","半角正切"],ko:["각의 이등분선 정리","수직이등분선","반각 탄젠트"],en:["angle-bisector theorem","perpendicular bisector","half-angle tangent"]},
      {
        "zh-Hans": [
          "由角平分线定理，BD:DC=4:6，所以 BD=2、DC=3。角平分线长公式给出 AD²=4·6−2·3=18。",
          "设 M 是 AD 的中点。△ABD 的外接圆上，从 B 引出的角平分线经过不含 B 的弧 AD 的中点。该点也在 AD 的垂直平分线上，因此是 E。",
          "同理，F 是 △ACD 外接圆对应的弧中点。E、F 分别在 AD 两侧，所以 ∠EAD=B/2、∠FAD=C/2，得到 EF=AM(tan(B/2)+tan(C/2))。",
          "由余弦定理，cos B=1/8、cos C=3/4。用半角公式得两个正切之和为 10√7/21。",
          "面积为 AM·EF/2。代入 AM²=18/4，可得面积 15√7/14，所求为 15+7+14=36。"
        ],
        "ko": [
          "각의 이등분선 정리로 BD:DC=4:6이므로 BD=2, DC=3입니다. 각의 이등분선 길이 공식에서 AD²=4·6−2·3=18입니다.",
          "AD의 중점을 M이라 둡니다. 삼각형 ABD의 외접원에서 B의 각 이등분선은 B를 포함하지 않는 호 AD의 중점을 지납니다. 이 점은 AD의 수직이등분선에도 있으므로 E입니다.",
          "삼각형 ACD도 같은 이유로 F가 호의 중점입니다. E와 F는 AD의 서로 다른 쪽에 있습니다. ∠EAD=B/2, ∠FAD=C/2이므로 EF=AM(tan(B/2)+tan(C/2))입니다.",
          "코사인 법칙으로 cos B=1/8, cos C=3/4입니다. 반각 공식을 쓰면 두 탄젠트의 합은 10√7/21입니다.",
          "[AEF]=AM·EF/2이고 AM²=18/4입니다. 대입하면 넓이는 15√7/14이고 15+7+14=36입니다."
        ],
        "en": [
          "The angle-bisector theorem gives BD:DC=4:6, so BD=2 and DC=3. The bisector length formula gives AD²=4·6−2·3=18.",
          "Let M be the midpoint of AD. On the circumcircle of ABD, the bisector from B meets the arc AD not containing B at its midpoint. This point is also on the perpendicular bisector, so it is E.",
          "Similarly F is the corresponding arc midpoint of ACD. They lie on opposite sides of AD. Thus ∠EAD=B/2 and ∠FAD=C/2, and EF=AM(tan(B/2)+tan(C/2)).",
          "The cosine rule gives cos B=1/8 and cos C=3/4. The half-angle formulas give the tangent sum 10√7/21.",
          "The area is AM·EF/2. Substituting AM²=18/4 gives 15√7/14, so 15+7+14=36."
        ]
      }),
    "2020|I|14": reviewedEntry(2020,"I",14,85,
      {"zh-Hans":"二次复合与根集",ko:"이차함수 합성과 근의 집합",en:"Quadratic composition and root sets"},
      {"zh-Hans":["复合方程分解","根集原像","韦达定理"],ko:["합성방정식 분해","근 집합의 원상","근과 계수 관계"],en:["factoring a composition","preimages of root sets","Vieta’s formulas"]},
      {
        "zh-Hans": [
          "写 P(x)=x²−sx+q。方程 P(P(x))=0 的四个根分成两对，对应 P 的两个根。每对根之和都是 s。",
          "若 3 和 4 在同一对，则 s=7、a+b=7。代入 P(P(3))=0 得 q²−30q+228=0。可取 q=15+i√3，另一对根的判别式非零。",
          "若 3 和 4 在不同的两对，则 P(3)、P(4) 是 P 的两个根。由两根之和得 q=4s−25/2，因此两个根为 s−7/2、7/2。",
          "两根之积也等于 q，所以 (s−7/2)(7/2)=4s−25/2，得 s=1/2。与 3、4 配对的根为 −5/2、−7/2，四个根各不相同。",
          "因此 a+b 为 7 或 −6，两种平方值之和为 49+36=85。"
        ],
        "ko": [
          "P(x)=x²−sx+q로 씁니다. P의 서로 다른 두 근을 각각 P(x)에 대입하면 해가 두 쌍으로 나뉘고, 각 쌍의 합은 s입니다.",
          "3과 4가 같은 쌍이라면 s=7, a+b=7입니다. P(P(3))=0을 대입하면 q²−30q+228=0이며 q=15+i√3을 고를 수 있습니다. 나머지 쌍의 판별식은 0이 아닙니다.",
          "3과 4가 다른 쌍이면 P(3),P(4)가 P의 두 근입니다. 두 값의 합이 s이므로 q=4s−25/2이고, 두 근은 s−7/2와 7/2입니다.",
          "두 근의 곱이 q이므로 (s−7/2)(7/2)=4s−25/2에서 s=1/2입니다. 이때 3,4의 짝은 −5/2,−7/2로 네 해가 모두 다릅니다.",
          "따라서 a+b는 7 또는 −6입니다. 가능한 제곱의 합은 49+36=85입니다."
        ],
        "en": [
          "Write P(x)=x²−sx+q. The four roots of P(P(x))=0 come in two pairs, one for each root of P. The sum of the roots in either pair is s.",
          "If 3 and 4 are paired, s=7 and a+b=7. Plugging into P(P(3))=0 gives q²−30q+228=0. Take q=15+i√3; the other pair has nonzero discriminant.",
          "If 3 and 4 are in different pairs, P(3) and P(4) are the two roots of P. Their sum gives q=4s−25/2, so the roots are s−7/2 and 7/2.",
          "Their product must also be q. Thus (s−7/2)(7/2)=4s−25/2 gives s=1/2. The partners of 3 and 4 are −5/2 and −7/2, so all four roots are distinct.",
          "Thus a+b is 7 or −6. The two possible squares sum to 49+36=85."
        ]
      }),
    "2020|I|15": reviewedEntry(2020,"I",15,58,
      {"zh-Hans":"垂心与圆的反射",ko:"수심과 원의 반사",en:"Orthocenters and reflected circles"},
      {"zh-Hans":["向量表示垂心","反射圆心","弦长与面积"],ko:["수심의 벡터 표현","반사한 원의 중심","현 길이와 넓이"],en:["vector formula for the orthocenter","reflected circumcenter","chord length and area"]},
      {
        "zh-Hans": [
          "把外心 O 作为原点，则垂心 H=A+B+C。△HBC 的外接圆圆心为 B+C=H−A，所以在 H 处的切线垂直于 OA。",
          "取 A=(0,R)，设 XY 的高度为 h。锐角三角形的垂心 H 在 X 与 Y 之间。由 HX=2、HY=6 可知半弦长为 4，且 |x_H|=2。由 HA=3 得 R−h=√5。",
          "由半弦长得 R²−h²=16，解得 R=21/(2√5)。BC 的中点 M 为 (H−A)/2，所以 OM=3/2。",
          "因此 BC=2√(R²−(3/2)²)=2√(99/5)。A 到 BC 的高为 |(A−M)·(H−A)|/3=5。",
          "面积为 (1/2)·2√(99/5)·5=3√55，所以所求为 58。"
        ],
        "ko": [
          "외심 O를 원점으로 두면 수심 H=A+B+C입니다. △HBC의 외접원 중심은 B+C=H−A입니다. 따라서 H에서 그 원에 그은 접선은 OA에 수직입니다.",
          "A=(0,R), XY의 높이를 h라 둡니다. 예각삼각형의 수심 H는 현 위의 X와 Y 사이에 있습니다. HX=2, HY=6이므로 현의 반길이는 4이고 |x_H|=2입니다. HA=3에서 R−h=√5입니다.",
          "현의 반길이로 R²−h²=16입니다. R−h=√5를 넣으면 R=21/(2√5)입니다. BC의 중점 M은 (H−A)/2이므로 OM=3/2입니다.",
          "따라서 BC=2√(R²−(3/2)²)=2√(99/5)입니다. A에서 직선 BC까지의 거리는 |(A−M)·(H−A)|/3=5입니다.",
          "넓이는 (1/2)·2√(99/5)·5=3√55입니다. 정답은 3+55=58입니다."
        ],
        "en": [
          "Put the circumcenter O at the origin. The orthocenter is H=A+B+C. The center of the circumcircle of HBC is B+C=H−A, so the tangent at H is perpendicular to OA.",
          "Put A=(0,R) and let h be the height of XY. As H is inside the acute triangle, it lies between X and Y. Thus HX=2 and HY=6 give half-chord 4 and |x_H|=2. Since HA=3, R−h=√5.",
          "The half-chord gives R²−h²=16, hence R=21/(2√5). The midpoint M of BC is (H−A)/2, so OM=3/2.",
          "Thus BC=2√(R²−(3/2)²)=2√(99/5). The height is the projection length |(A−M)·(H−A)|/3=5.",
          "The area is (1/2)·2√(99/5)·5=3√55, so the answer is 58."
        ]
      }),
    "2021|II|1": reviewedEntry(2021,"II",1,550,
      {"zh-Hans":"回文数与平均值",ko:"회문수와 평균",en:"Palindromes and averages"},
      {"zh-Hans":["位值表示", "线性期望"],ko:["자릿값 표현", "선형성"],en:["place-value form", "linearity of averages"]},
      {
        "zh-Hans": [
          "三位回文数的百位与个位相同。以 a 表示这个数字，b 表示十位数字，则这个数为 101a+10b。",
          "a 从 1 到 9，b 从 0 到 9，所有组合各出现一次。所以 a 的平均值为 5，b 的平均值为 4.5。",
          "把各位数字的平均值代入，得到 101·5+10·4.5=550。"
        ],
        "ko": [
          "세 자리 회문수는 백의 자리와 일의 자리가 같은 수입니다. 백의 자리를 a, 십의 자리를 b라 하면 101a+10b로 나타냅니다.",
          "a는 1부터 9까지, b는 0부터 9까지 고를 수 있습니다. 모든 조합이 한 번씩 나오므로 a의 평균은 5, b의 평균은 4.5입니다.",
          "자리별 평균을 넣어 101·5+10·4.5=550을 얻습니다."
        ],
        "en": [
          "A three-digit palindrome has equal hundreds and units digits. If a is that digit and b is the tens digit, the number is 101a+10b.",
          "Every pair with a from 1 to 9 and b from 0 to 9 occurs once. The average of a is 5 and the average of b is 4.5.",
          "Put those averages into the expression. The mean is 101·5+10·4.5=550."
        ]
      }),
    "2021|II|2": reviewedEntry(2021,"II",2,336,
      {"zh-Hans":"等边三角形与面积比",ko:"정삼각형과 넓이비",en:"Equilateral triangles and area ratios"},
      {"zh-Hans":["平行线截取", "等腰三角形顶角", "面积关系"],ko:["평행선과 닮음", "이등변삼각형 꼭짓각", "넓이 관계"],en:["parallel-line similarity", "apex angle of an isosceles triangle", "area ratios"]},
      {
        "zh-Hans": [
          "设 AF=s、BD=h。由于 EF 平行于 BC，AEF 是边长为 s 的等边三角形。两个等边三角形的高之差为 h=√3(840−s)/2。",
          "直角三角形 BED 中，∠EBD=30°，所以 ED=h/√3，面积为 h²/(2√3)。",
          "∠AFG=120°，因此等腰三角形 AFG 的两条腰为 AF、FG，长度均为 s，面积为 √3s²/4。",
          "由面积比得 (3/2)(s/h)²=8/9。代入 h 并解 s=(2/3)(840−s)，得到 AF=336。"
        ],
        "ko": [
          "AF=s, BD=h라 둡니다. EF가 BC와 평행하므로 △AEF는 한 변이 s인 정삼각형입니다. 두 정삼각형의 높이 차에서 h=√3(840−s)/2입니다.",
          "직각삼각형 BED에서 ∠EBD=30°입니다. 따라서 ED=h/√3이고, 넓이는 h²/(2√3)입니다.",
          "∠AFG=120°이므로 △AFG에서 같은 길이의 두 변은 AF와 FG입니다. 두 변의 길이가 s이므로 넓이는 √3s²/4입니다.",
          "두 넓이의 비에서 (3/2)(s/h)²=8/9를 얻습니다. h를 대입해 s=(2/3)(840−s)를 풀면 AF=336입니다."
        ],
        "en": [
          "Set AF=s and BD=h. Since EF is parallel to BC, AEF is equilateral with side s. The difference of the two equilateral heights is h=√3(840−s)/2.",
          "Right triangle BED has angle EBD=30°. Thus ED=h/√3 and its area is h²/(2√3).",
          "Angle AFG is 120°, so the equal sides of AFG are AF and FG. Both have length s, giving area √3s²/4.",
          "The ratio of the two areas gives (3/2)(s/h)²=8/9. Substitute h and solve s=(2/3)(840−s) to get AF=336."
        ]
      }),
    "2021|II|3": reviewedEntry(2021,"II",3,80,
      {"zh-Hans":"模运算与排列",ko:"나머지와 순열",en:"Modular arithmetic and permutations"},
      {"zh-Hans":["模3消项", "余数分类", "位置安排"],ko:["mod 3 소거", "나머지 분류", "자리 배치"],en:["modulo-3 vanishing", "residue classes", "position assignments"]},
      {
        "zh-Hans": [
          "把五个位置排成一圈，并选出 3 的位置。凡是含有 3 的三项乘积都能被 3 整除。",
          "把其余四个位置依次记为 a、b、c、d。剩下的乘积之和为 abc+bcd=bc(a+d)。b、c 都不能被 3 整除，所以 a+d 必须能被 3 整除。",
          "两端分别从 {1,4} 与 {2,5} 中各选一个，次序可以互换。中间两数也可互换。所以共有 5·2·2·2·2=80 种。"
        ],
        "ko": [
          "다섯 자리를 원으로 놓고 3의 자리를 고릅니다. 세 수를 곱하는 항에서 3을 포함한 항은 모두 3의 배수입니다.",
          "남은 네 자리를 차례로 a,b,c,d라 하면 남는 곱의 합은 abc+bcd=bc(a+d)입니다. b와 c는 3의 배수가 아니므로 a+d가 3의 배수여야 합니다.",
          "a와 d에 {1,4}에서 하나, {2,5}에서 하나를 순서를 고려해 넣습니다. 가운데 두 수도 두 순서가 가능하므로 전체는 5·2·2·2·2=80입니다."
        ],
        "en": [
          "Arrange the five positions around a circle and choose the position of 3. Every triple product containing it is divisible by 3.",
          "Label the remaining four positions a,b,c,d in order. The surviving sum is abc+bcd=bc(a+d). Neither b nor c is divisible by 3, so a+d must be divisible by 3.",
          "The ends take one number from {1,4} and one from {2,5}, in either order. The middle numbers also come in either order, giving 5·2·2·2·2=80."
        ]
      }),
    "2021|II|4": reviewedEntry(2021,"II",4,330,
      {"zh-Hans":"韦达定理与实根条件",ko:"근과 계수의 관계와 실수 조건",en:"Vieta’s formulas and real-root constraints"},
      {"zh-Hans":["共轭复根", "根和", "两两乘积和"],ko:["켤레복소근", "근의 합", "두 근씩 곱한 합"],en:["conjugate roots", "sum of roots", "pairwise-product sum"]},
      {
        "zh-Hans": [
          "两个三次式的系数都是实数，因此若公共复根为 m+i√n，它的共轭复根 m−i√n 也是两个式子的根。",
          "第一个三次式的另一个根是 −20。x² 项系数为 0，故三根之和为 0，得到 2m−20=0、m=10。",
          "第二个三次式没有 x 项。三对根的乘积相加得 m²+n−21·2m=0。代入 m=10，得到 n=320，所求为 330。"
        ],
        "ko": [
          "두 삼차식의 계수가 실수이므로 공통인 복소근 m+i√n과 함께 켤레근 m−i√n도 두 식의 근입니다.",
          "첫 식의 나머지 근은 −20입니다. x²항이 없으므로 세 근의 합이 0이고, 2m−20=0에서 m=10입니다.",
          "둘째 식에는 x항이 없습니다. 두 근씩 짝지어 곱한 합은 m²+n−21·2m=0입니다. m=10을 넣으면 n=320, 정답은 330입니다."
        ],
        "en": [
          "Both cubics have real coefficients, so they share the complex root m+i√n and its conjugate m−i√n.",
          "The remaining root of the first cubic is −20. The x² coefficient is zero, so 2m−20=0 and m=10.",
          "The second cubic has no x term. The sum of pairwise products is m²+n−21·2m=0. Substituting m=10 gives n=320 and m+n=330."
        ]
      }),
    "2021|II|5": reviewedEntry(2021,"II",5,736,
      {"zh-Hans":"三角形面积与钝角",ko:"삼각형 넓이와 둔각",en:"Triangle area and obtuse angles"},
      {"zh-Hans":["夹角参数化", "余弦定理", "边界分析"],ko:["끼인각 매개화", "코사인 법칙", "경계 분석"],en:["included-angle parameterization", "law of cosines", "boundary analysis"]},
      {
        "zh-Hans": [
          "设边长 4 和 10 的夹角为 θ，面积为 20sin θ。若 0<s<20，同一面积各对应一个锐角 θ 和一个钝角 θ。",
          "钝角 θ 一定给出钝角三角形。若 θ 为锐角，就判断边长 10 的对角何时为钝角。",
          "设第三边为 c，则 c²=116−80cos θ。边长 10 的对角为钝角时，100>16+c²，也就是 cos θ>2/5。因此 s<4√21。",
          "只有在 4√21≤s<20 时，钝角三角形恰有一种。下端点的另一种情形是直角三角形；上端点的夹角是直角。所求为 336+400=736。"
        ],
        "ko": [
          "길이 4와 10인 두 변 사이의 각을 θ라 하면 넓이는 20sin θ입니다. 0<s<20이면 같은 넓이를 주는 예각 θ와 둔각 θ가 하나씩 있습니다.",
          "θ가 둔각인 경우에는 삼각형이 항상 둔각삼각형입니다. θ가 예각일 때는 길이가 4인 변은 가장 길 수 없으므로, 길이 10인 변의 맞은편 각이 둔각이 되는 조건을 확인합니다.",
          "세 번째 변을 c라 하면 c²=116−80cos θ입니다. 10의 맞은편 각이 둔각이려면 100>16+c²이므로 cos θ>2/5입니다. 넓이는 s<4√21입니다.",
          "따라서 4√21≤s<20일 때만 둔각삼각형이 하나로 정해집니다. 아래 끝에서는 다른 삼각형이 직각이고, 위 끝에서는 두 변 사이가 직각입니다. 336+400=736입니다."
        ],
        "en": [
          "Let θ be the angle between sides 4 and 10. The area is 20sin θ. For 0<s<20, an acute θ and an obtuse θ give the same area.",
          "The obtuse θ already gives an obtuse triangle. For acute θ, check when the angle opposite side 10 can be obtuse.",
          "For the third side c, c²=116−80cos θ. The angle opposite 10 is obtuse if 100>16+c², or cos θ>2/5. This gives s<4√21.",
          "A single obtuse triangle remains when 4√21≤s<20. At the lower endpoint the second triangle is right; at the upper endpoint the included angle is right. The sum is 336+400=736."
        ]
      }),
    "2021|II|6": reviewedEntry(2021,"II",6,454,
      {"zh-Hans":"集合与容斥",ko:"집합과 포함·배제",en:"Sets and inclusion-exclusion"},
      {"zh-Hans":["容斥公式", "包含关系", "容斥计数"],ko:["포함배제 공식", "부분집합 관계", "중복 제거"],en:["inclusion-exclusion", "subset relation", "overlap correction"]},
      {
        "zh-Hans": [
          "设 x、i、y 分别是只在 A、同时在两集合、只在 B 的元素个数。两个集合的大小分别是 x+i 和 y+i。",
          "把条件写成 (x+i)(y+i)=i(x+i+y)。约去相同的项，得 xy=0，所以一个集合包含另一个。",
          "当 A⊆B 时，每个元素有三种选择：两个集合都不在、只在 B、在两个集合中，共 3⁵ 种。反过来也有 3⁵ 种。相等的集合对有 2⁵ 种，被重复计算。",
          "合计为 2·3⁵−2⁵=454。"
        ],
        "ko": [
          "A에만 있는 수의 개수를 x, 두 집합에 모두 있는 수의 개수를 i, B에만 있는 수의 개수를 y라 둡니다. 두 집합의 크기는 x+i와 y+i입니다.",
          "조건을 (x+i)(y+i)=i(x+i+y)로 쓰고 공통항을 없애면 xy=0입니다. 따라서 A⊆B이거나 B⊆A입니다.",
          "A⊆B일 때 각 원소는 두 집합에 없거나, B에만 있거나, 둘 다에 있습니다. 3⁵가지입니다. 반대 포함 관계도 3⁵가지이고, 같은 집합을 고른 2⁵가지는 중복됩니다.",
          "합계는 2·3⁵−2⁵=454입니다."
        ],
        "en": [
          "Let x,i,y be the counts in A only, both sets, and B only. Then the two set sizes are x+i and y+i.",
          "The equation becomes (x+i)(y+i)=i(x+i+y). Cancelling common terms leaves xy=0, so one set contains the other.",
          "For A⊆B, each element is in neither set, in B only, or in both, giving 3⁵ choices. Reverse containment also gives 3⁵. The equal-set pairs are counted twice, and there are 2⁵.",
          "The total is 2·3⁵−2⁵=454."
        ]
      }),
    "2021|II|7": reviewedEntry(2021,"II",7,145,
      {"zh-Hans":"对称多项式与实数条件",ko:"대칭다항식과 실수 조건",en:"Symmetric polynomials and real constraints"},
      {"zh-Hans":["初等对称式", "代换消元", "判别式"],ko:["기본 대칭식", "치환과 소거", "판별식"],en:["elementary symmetric sums", "substitution and elimination", "discriminant"]},
      {
        "zh-Hans": [
          "把 a+b=−3 代入第二个方程，得 ab=3c−4。设 t=abc=c(3c−4)。",
          "最后两个方程变为 t−4d=14 和 td=30。消去 d，得到 (t−20)(t+6)=0。",
          "若 t=−6，则 3c²−4c+6=0 无实数根。若 t=20，则 c 为 −2 或 10/3。后者给出 a、b 的和为 −3、积为 6，不可能同为实数。",
          "因此 c=−2、ab=−10、d=3/2。于是 a²+b²=9+20=29，四个平方之和为 141/4，所求为 145。"
        ],
        "ko": [
          "a+b=−3을 둘째 식에 넣으면 ab=3c−4입니다. t=abc=c(3c−4)로 둡니다.",
          "셋째 식은 t−4d=14, 넷째 식은 td=30입니다. d를 없애면 (t−20)(t+6)=0입니다.",
          "t=−6이면 3c²−4c+6=0의 실수해가 없습니다. t=20이면 c=−2 또는 10/3입니다. 10/3이면 a+b=−3, ab=6이어서 실수 a,b가 존재할 수 없습니다.",
          "따라서 c=−2, ab=−10, d=3/2입니다. a²+b²=9+20=29이므로 제곱합은 141/4이고 141+4=145입니다."
        ],
        "en": [
          "Substitute a+b=−3 into the second equation to get ab=3c−4. Set t=abc=c(3c−4).",
          "The last two equations become t−4d=14 and td=30. Eliminate d to obtain (t−20)(t+6)=0.",
          "For t=−6, the equation 3c²−4c+6=0 has no real root. For t=20, c is −2 or 10/3. The latter would give sum −3 and product 6 for a,b, which are then not both real.",
          "Thus c=−2, ab=−10, and d=3/2. We have a²+b²=9+20=29 and the four squares sum to 141/4. The answer is 145."
        ]
      }),
    "2021|II|8": reviewedEntry(2021,"II",8,49,
      {"zh-Hans":"立方体上的非回退随机游走",ko:"정육면체 비회귀 무작위 이동",en:"Nonbacktracking walks on a cube"},
      {"zh-Hans":["状态分类", "递推计数", "概率化简"],ko:["상태 분류", "점화식", "확률 기약"],en:["state classification", "recurrence counting", "probability reduction"]},
      {
        "zh-Hans": [
          "第一步有 3 种走法。之后的 7 步每步都有 2 种走法。全部 384 条路径等可能。",
          "按所在的是上底面或下底面、上一条棱是水平或竖直，划分为四种状态。走过水平棱后，可再走一条水平棱或一条竖直棱；走过竖直棱后，只能走两条水平棱之一。",
          "第一步后的计数为 (2,0,0,1)。按状态转移逐步计算，第八步后在上底面的路径共有 138+66=204 条。",
          "概率为 204/384=17/32，所求为 49。"
        ],
        "ko": [
          "첫 이동은 3가지, 그다음 일곱 번은 직전 모서리를 빼고 2가지씩입니다. 전체 384개 경로가 같은 확률입니다.",
          "현재 면이 아래인지 위인지, 방금 옮겨온 모서리가 수평인지 수직인지로 네 상태를 나눕니다. 수평으로 왔으면 같은 면 또는 다른 면으로 한 가지씩, 수직으로 왔으면 같은 면에 두 가지입니다.",
          "첫 이동 뒤 상태의 개수는 (2,0,0,1)입니다. 표의 화살표대로 갱신하면 여덟 번째 이동 뒤 윗면에 도착하는 경로는 138+66=204개입니다.",
          "확률은 204/384=17/32이므로 17+32=49입니다."
        ],
        "en": [
          "The first move has three choices and each of the next seven has two. All 384 paths have equal probability.",
          "Track the face and the direction of the last edge. After a horizontal edge there is one horizontal move and one vertical move. After a vertical edge there are two horizontal moves.",
          "The counts just after move 1 are (2,0,0,1). Update them using the transitions. After move 8 the top face has 138+66=204 paths.",
          "The probability is 204/384=17/32, so the answer is 49."
        ]
      }),
    "2021|II|9": reviewedEntry(2021,"II",9,295,
      {"zh-Hans":"乘法阶与二进赋值",ko:"곱셈 위수와 2진 지수",en:"Multiplicative orders and 2-adic valuations"},
      {"zh-Hans":["模素数乘法阶", "v₂比较", "分层计数"],ko:["법 소수 곱셈 위수", "2진 지수 비교", "층별 세기"],en:["multiplicative order modulo a prime", "comparison of v₂", "valuation counts"]},
      {
        "zh-Hans": [
          "设奇质数 p 是两数的公因数。2 模 p 的阶 t 整除 2m，因为 2ᵐ≡−1，但 t 不整除 m。",
          "所以 t 中因数 2 的个数比 m 多一个。又因为 t 整除 n，n 中因数 2 的个数一定大于 m。",
          "反过来，若 n 含有更多因数 2，令 g=gcd(m,n)。此时 m/g 为奇数、n/g 为偶数，所以 2ᵍ+1 整除两个式子。",
          "1 到 30 中，因数 2 的个数为 0、1、2、3、4 的整数分别有 15、8、4、2、1 个。数出 n 所在层更高的数对，得 15·15+8·7+4·3+2·1=295。"
        ],
        "ko": [
          "두 수의 공약수인 홀수 소수를 p라 둡니다. 2를 몇 번 곱해야 처음으로 1이 되는지 그 횟수를 t라 하면 t는 2m을 나누지만 m은 나누지 않습니다.",
          "따라서 t에는 m보다 2가 한 번 더 곱해져 있습니다. 또 t는 n을 나누므로 n의 2의 지수가 m의 2의 지수보다 커야 합니다.",
          "반대로 n의 2의 지수가 더 크다고 합시다. g=gcd(m,n)이면 m/g는 홀수, n/g는 짝수입니다. 따라서 2ᵍ+1이 두 수를 모두 나눕니다.",
          "1부터 30까지 2의 지수가 0,1,2,3,4인 수는 15,8,4,2,1개입니다. n이 더 높은 층에 있는 쌍을 세면 15·15+8·7+4·3+2·1=295입니다."
        ],
        "en": [
          "Let p be an odd common prime divisor. The order t of 2 modulo p divides 2m, because 2ᵐ≡−1, and it does not divide m.",
          "Thus the power of 2 in t is one higher than in m. Because t also divides n, n must have a higher power of 2 than m.",
          "Conversely, if n has more factors of 2, let g=gcd(m,n). Then m/g is odd and n/g is even, so 2ᵍ+1 divides both expressions.",
          "The counts at powers 0,1,2,3,4 are 15,8,4,2,1. Count only pairs with n at a higher level: 15·15+8·7+4·3+2·1=295."
        ]
      }),
    "2021|II|10": reviewedEntry(2021,"II",10,335,
      {"zh-Hans":"球与二面角",ko:"구와 이면각",en:"Spheres and dihedral angles"},
      {"zh-Hans":["二面角平分面", "球心轨迹", "勾股定理"],ko:["이면각 이등분면", "구의 중심", "피타고라스 정리"],en:["bisector plane of a dihedral angle", "sphere-center geometry", "Pythagorean theorem"]},
      {
        "zh-Hans": [
          "若平面两侧的两个球外切，它们只能在共同的平面切点相切。若一个球在一侧、两个球在另一侧，后两个球必须共用该切点，就不能相互外切。",
          "因此三个球位于同一个二面角内。若二面角为 2θ，半径为 r 的球心到棱的距离是 r/sin θ，球在平面上的切点到棱的距离是 r cot θ。",
          "两个半径为 36 的球心沿棱方向相距 72。半径为 13 的球心在这个方向的中点。在垂直于棱的截面上，两种球心相距 23/sin θ。",
          "两个球心相距 49，所以 (23/sin θ)²+36²=49²，得 cot θ=24/23。小球切点到棱的距离为 312/23，分子与分母相加得 335。"
        ],
        "ko": [
          "어느 평면을 사이에 두고 구 두 개가 접하면 두 구의 평면 접점이 같습니다. 한쪽에 구 하나, 반대쪽에 두 개가 있으면 뒤의 두 구가 같은 점에 접해 서로 외접할 수 없습니다.",
          "따라서 세 구는 같은 이면각 안에 있습니다. 이면각의 크기를 2θ라 할 때, 반지름 r인 구의 중심과 모서리 사이 거리는 r/sin θ, 접점과 모서리 사이 거리는 r cot θ입니다.",
          "반지름 36인 두 구는 모서리 방향으로 72만큼 떨어져 있고, 작은 구의 중심은 그 방향에서 가운데에 있습니다. 수직 단면에서 작은 중심과 큰 중심의 거리는 23/sin θ입니다.",
          "중심 사이 거리 49를 쓰면 (23/sin θ)²+36²=49²입니다. cot θ=24/23이므로 작은 구의 접점까지 거리는 312/23입니다. 분자와 분모의 합은 335입니다."
        ],
        "en": [
          "Two spheres on opposite sides of a plane can touch only at a common plane contact point. If one sphere were opposite the other two, those two would share that point and could not be externally tangent.",
          "All three spheres therefore lie in one dihedral angle. If its measure is 2θ, the center of a sphere of radius r is r/sin θ from the edge and its plane contact is r cot θ from it.",
          "The radius-36 centers are 72 apart along the edge. The radius-13 center is halfway along that direction. In the perpendicular cross-section the center separation is 23/sin θ.",
          "The center distance is 49, so (23/sin θ)²+36²=49². Then cot θ=24/23 and the requested distance is 312/23. Its numerator plus denominator is 335."
        ]
      }),
    "2021|II|11": reviewedEntry(2021,"II",11,258,
      {"zh-Hans":"逻辑推理与连续整数",ko:"논리 추론과 연속 정수",en:"Logical deduction and consecutive integers"},
      {"zh-Hans":["候选集合", "信息更新", "重叠区间"],ko:["가능한 집합", "정보 갱신", "겹치는 구간"],en:["candidate sets", "knowledge updates", "overlapping runs"]},
      {
        "zh-Hans": [
          "列出所有由四个连续两位数构成、且包含不同的 6 的倍数与 7 的倍数的候选区间。每个区间由起始数确定。",
          "某位学生起初不能确定区间，表示他拿到的数至少出现在两个候选区间中。只保留四个数字都满足这个条件的区间。",
          "对于起始数连续成组且有三个的情形，只留下中间的区间。剩下的起始数为 34、47、76、89，这四个区间互不重叠。",
          "每个学生都可由自己的数字找出唯一的区间。可能的最大元素为 37、50、79、92，总和是 258。"
        ],
        "ko": [
          "조건을 만족하는 네 수는 길이가 4인 연속 구간입니다. 서로 다른 6의 배수와 7의 배수가 함께 들어가는 시작 수를 정리합니다.",
          "처음에 정확한 구간을 알 수 없었다면 받은 수는 후보 구간 두 개 이상에 들어갑니다. 네 수 모두 이 조건을 만족하는 구간만 남깁니다.",
          "후보 시작 수가 세 개씩 모인 경우 가운데 구간만 살아남습니다. 남은 시작 수는 34,47,76,89이고, 네 구간은 겹치지 않습니다.",
          "각 학생은 남은 구간에서 자기 수가 들어가는 하나를 고를 수 있습니다. 가장 큰 수는 37,50,79,92이므로 합은 258입니다."
        ],
        "en": [
          "List candidate runs of four consecutive numbers containing two distinct multiples, one of 6 and one of 7. The start determines the run.",
          "A student who cannot identify the run at first must have a number in at least two candidates. Keep only runs whose four numbers all pass this test.",
          "Only the middle run of each three-start group remains. The starts are 34,47,76,89, and the four surviving runs do not overlap.",
          "Each student can now identify the one remaining run containing their number. The greatest elements are 37,50,79,92, with sum 258."
        ]
      }),
    "2021|II|12": reviewedEntry(2021,"II",12,47,
      {"zh-Hans":"四边形与对角线",ko:"사각형과 대각선",en:"Quadrilaterals and diagonals"},
      {"zh-Hans":["余弦定理求角", "对角线面积公式", "正切比值"],ko:["코사인 법칙과 각", "대각선 넓이 공식", "탄젠트 비"],en:["law of cosines for the angle", "diagonal area formula", "tangent ratio"]},
      {
        "zh-Hans": [
          "设两条对角线的长度为 p、q。用顶点向量展开各边长的平方，可得 BC²+DA²−AB²−CD² 等于 AC 与 BD 两个向量点积的两倍。",
          "代入边长得该差为 −21。题目所求的 θ 是两条对角线所成的锐角，所以取点积的绝对值，得 pq cos θ=21/2。",
          "四边形的面积是 (1/2)pq sin θ，所以 pq sin θ=60。两式相除得 tan θ=40/7，所求为 47。"
        ],
        "ko": [
          "대각선 AC, BD의 길이를 p,q라 합니다. 각 변의 길이 제곱을 대각선 방향 벡터로 전개하면 BC²+DA²−AB²−CD²는 2·AC⃗·BD⃗입니다.",
          "변의 길이를 넣으면 이 차는 −21입니다. 대각선이 이루는 작은 각 θ를 쓰려면 내적의 절댓값을 취합니다. 따라서 pq cos θ=21/2입니다.",
          "사각형의 넓이는 (1/2)pq sin θ이므로 pq sin θ=60입니다. 두 식을 나누면 tan θ=40/7이어서 정답은 47입니다."
        ],
        "en": [
          "Let diagonal lengths be p and q. Expand the side-length squares using the vertex vectors. Then BC²+DA²−AB²−CD² equals twice the dot product of AC and BD.",
          "Substitution gives −21. For the acute angle θ between the diagonals, take the absolute value of the dot product. Thus pq cos θ=21/2.",
          "The quadrilateral area is (1/2)pq sin θ, so pq sin θ=60. Dividing gives tan θ=40/7 and the answer is 47."
        ]
      }),
    "2021|II|13": reviewedEntry(2021,"II",13,797,
      {"zh-Hans":"同余与中国剩余定理",ko:"합동식과 중국인의 나머지 정리",en:"Congruences and the Chinese remainder theorem"},
      {"zh-Hans":["模8与模125", "欧拉定理", "最小正解"],ko:["mod 8과 mod 125", "오일러 정리", "최소 양의 해"],en:["modulo 8 and modulo 125", "Euler’s theorem", "least positive solution"]},
      {
        "zh-Hans": [
          "当 n≥3 时，2ⁿ 是 8 的倍数，5ⁿ 为奇数。所以 n 为奇数，且 n≡5 (mod 8)。取模 125，得到 n≡2ⁿ。",
          "由于 n≡1 (mod 4)，所以 2ⁿ≡2 (mod 5)。合并模 4 和模 5 的余数，得 n≡17 (mod 20)。",
          "由于 2²⁰≡1 (mod 25)，可得 2¹⁷≡22 (mod 25)。把 n≡22 (mod 25) 和 n≡1 (mod 4) 合并，得到 n≡97 (mod 100)。",
          "由于 2¹⁰⁰≡1 (mod 125)，有 2⁹⁷≡47 (mod 125)。将 n≡47 (mod 125) 和 n≡5 (mod 8) 合并，得 n≡797 (mod 1000)。1 和 2 都不满足条件。"
        ],
        "ko": [
          "n≥3이면 2ⁿ은 8의 배수이고 5ⁿ은 홀수입니다. 따라서 n은 홀수이고 n≡5 (mod 8)입니다. 또 125로 나누면 n≡2ⁿ입니다.",
          "n≡1 (mod 4)이므로 2ⁿ≡2 (mod 5)입니다. n의 4와 5에 대한 나머지를 합치면 n≡17 (mod 20)입니다.",
          "2²⁰≡1 (mod 25)이므로 2¹⁷≡22 (mod 25)입니다. n≡22 (mod 25)와 n≡1 (mod 4)를 합치면 n≡97 (mod 100)입니다.",
          "2¹⁰⁰≡1 (mod 125)이므로 2⁹⁷≡47 (mod 125)입니다. n≡47 (mod 125)와 n≡5 (mod 8)를 합치면 n≡797 (mod 1000)입니다. 1과 2는 조건에 맞지 않습니다."
        ],
        "en": [
          "For n≥3, 2ⁿ vanishes modulo 8 and 5ⁿ is odd. Thus n is odd and n≡5 (mod 8). Modulo 125 the same condition gives n≡2ⁿ.",
          "Since n≡1 (mod 4), 2ⁿ≡2 (mod 5). Combine the residues modulo 4 and 5 to get n≡17 (mod 20).",
          "Since 2²⁰≡1 (mod 25), 2¹⁷≡22 (mod 25). Combining n≡22 (mod 25) with n≡1 (mod 4) gives n≡97 (mod 100).",
          "Since 2¹⁰⁰≡1 (mod 125), 2⁹⁷≡47 (mod 125). Combine n≡47 (mod 125) with n≡5 (mod 8) to get n≡797 (mod 1000). Neither 1 nor 2 works."
        ]
      }),
    "2021|II|14": reviewedEntry(2021,"II",14,592,
      {"zh-Hans":"重心、外心与角度",ko:"무게중심·외심과 각",en:"Centroids, circumcenters, and angles"},
      {"zh-Hans":["重心向量", "垂直投影", "圆心角关系"],ko:["무게중심 벡터", "수직 조건", "중심각 관계"],en:["centroid vectors", "perpendicularity", "central-angle relationships"]},
      {
        "zh-Hans": [
          "设 M 为 BC 中点，取 G=(0,0)、O=(0,1)、A=(a,b)。由重心得 M=(−a/2,−b/2)，X、Y 都在 x 轴上。",
          "对 V=A 或 M，写成 V=(ta,tb)。过 V 且垂直于 OV 的直线与 x 轴交于 Q=(q,0)。由垂直条件得 aq=t(a²+b²)−b。",
          "若 a=0，则 BC 平行于 XG，Y 不存在。两种情形下，(ta,tb−1) 乘以 1−(b/a)i 都得到 (q,−1)，所以 ∠XOY=∠AOM。",
          "设 ∠ABC=13k、∠BCA=2k，则 ∠BAC=180°−15k。因为 ∠AOB=4k 且 ∠BOM=∠BAC，所以 ∠AOM=180°−11k。",
          "由 180°−11k=17k 得 k=45/7。于是 ∠BAC=585/7°，分子与分母相加得 592。"
        ],
        "ko": [
          "BC의 중점이 M입니다. G를 (0,0), O를 (0,1), A를 (a,b)로 두면 M은 (−a/2,−b/2)입니다. X와 Y는 모두 x축 위에 있습니다.",
          "V가 A 또는 M일 때 V=(ta,tb)라 둡니다. V에서 OV에 수직인 직선과 x축의 교점을 Q=(q,0)라 하면, 수직 조건은 aq=t(a²+b²)−b입니다.",
          "a는 0일 수 없습니다. a=0이면 BC와 XG가 평행하여 Y가 없기 때문입니다. (ta,tb−1)에 1−(b/a)i를 곱하면 (q,−1)이므로 ∠XOY=∠AOM입니다.",
          "∠ABC=13k, ∠BCA=2k라 하면 ∠BAC=180°−15k입니다. ∠AOB=4k, ∠BOM=∠BAC이므로 ∠AOM=180°−11k입니다.",
          "180°−11k=17k에서 k=45/7입니다. ∠BAC=585/7°이므로 분자와 분모의 합은 592입니다."
        ],
        "en": [
          "Let M be the midpoint of BC. Set G=(0,0), O=(0,1), and A=(a,b). The centroid gives M=(−a/2,−b/2), and both X and Y lie on the x-axis.",
          "For V=A or M, write V=(ta,tb). Let Q=(q,0) be where the line through V perpendicular to OV meets the x-axis. Perpendicularity gives aq=t(a²+b²)−b.",
          "If a=0, BC is parallel to XG and Y does not exist. Multiplication by 1−(b/a)i maps (ta,tb−1) to (q,−1) in both cases, so ∠XOY=∠AOM.",
          "Write ∠ABC=13k and ∠BCA=2k. Then ∠BAC=180°−15k. Since ∠AOB=4k and ∠BOM=∠BAC, we have ∠AOM=180°−11k.",
          "Set 180°−11k=17k to get k=45/7. Then ∠BAC=585/7°, and the numerator plus the denominator is 592."
        ]
      }),
    "2021|II|15": reviewedEntry(2021,"II",15,258,
      {"zh-Hans":"递归函数与平方数",ko:"재귀 함수와 제곱수",en:"Recursive functions and squares"},
      {"zh-Hans":["到达下一个平方数", "奇偶性约束", "最小值搜索"],ko:["다음 제곱수까지 거리", "홀짝 조건", "최솟값 탐색"],en:["distance to next square", "parity constraint", "least-value search"]},
      {
        "zh-Hans": [
          "设 k² 是大于或等于 n 的第一个平方数，则 f(n)=k+k²−n。g 每次前进 2，所以在与 n 奇偶性相同的第一个平方数 j² 停下。",
          "j 只能是 k 或 k+1。若 j=k，则 f=g，不符合条件。若 j=k+1，则 g−f=2k+2，由 7f=4g 得 f=8(k+1)/3。",
          "因此 k≡2 (mod 3)，n=k²−(5k+8)/3。k=2、5、8、11 都不符合 (k−1)²<n≤k²。k=14 时，n=170 与 k 奇偶性相同。",
          "当 k=17 时，n=258，且 16²<n≤17²，n 与 k 的奇偶性相反。此时 f=48、g=84，所以最小的 n 是 258。"
        ],
        "ko": [
          "n 이상인 가장 작은 제곱수를 k²이라 하면 f(n)=k+k²−n입니다. g는 2씩 옮겨 가므로 n과 홀짝이 같은 가장 작은 제곱수 j²에서 멈춥니다.",
          "j는 k 또는 k+1입니다. j=k이면 f=g이므로 제외합니다. j=k+1이면 g−f=2k+2입니다. 7f=4g를 이용해 f=8(k+1)/3을 얻습니다.",
          "따라서 k≡2 (mod 3)이고 n=k²−(5k+8)/3입니다. k=2,5,8,11은 (k−1)²<n≤k²에 맞지 않고, k=14는 n=170과 홀짝이 같습니다.",
          "k=17이면 n=258이고 16²<n≤17²입니다. n과 k의 홀짝은 다릅니다. 실제로 f=48, g=84이므로 조건을 만족하는 가장 작은 n은 258입니다."
        ],
        "en": [
          "Let k² be the first square at least n. Then f(n)=k+k²−n. Function g steps by 2, so it stops at the first square j² with the same parity as n.",
          "Here j is k or k+1. If j=k then f=g. If j=k+1 then g−f=2k+2, and 7f=4g gives f=8(k+1)/3.",
          "Thus k≡2 (mod 3) and n=k²−(5k+8)/3. The choices k=2,5,8,11 fail (k−1)²<n≤k²; k=14 has the same parity as its n=170.",
          "For k=17, n=258 lies strictly above 16² and at most 17², with opposite parity. Then f=48 and g=84, so 258 is the least n."
        ]
      }),
    "2021|I|1": reviewedEntry(2021,"I",1,97,
      {"zh-Hans":"条件概率与递推",ko:"조건부확률과 점화",en:"Conditional probability and transitions"},
      {"zh-Hans":["结果切换", "路径计数"],ko:["결과 전이", "경로별 확률"],en:["outcome transitions", "path probabilities"]},
      {
        "zh-Hans": [
          "Zou 赢了第一场，余下五场中恰好输一场。结果与上一场相同的概率为 2/3，改变的概率为 1/3。",
          "若最后一场输，只在第四次保持结果后改变一次，概率为 (2/3)⁴·(1/3)=16/243。",
          "若在第 2 至第 5 场中输一场，输的那一场及紧接的下一场都改变结果。四种情形各有 (2/3)³·(1/3)²=8/243 的概率。",
          "相加得 (16+4·8)/243=16/81。分子与分母之和为 97。"
        ],
        "ko": [
          "Zou는 첫 경주에서 이겼으므로 남은 다섯 번 중 한 번만 져야 합니다. 직전과 결과가 같을 확률은 2/3, 바뀔 확률은 1/3입니다.",
          "마지막 경주에서 지면 결과가 한 번 바뀝니다. 확률은 (2/3)⁴·(1/3)=16/243입니다.",
          "2~5번째 경주 중 하나에서 지면 그 경주와 바로 다음 경주에서 결과가 바뀝니다. 각 경우는 (2/3)³·(1/3)²=8/243이고 이런 경우는 네 가지입니다.",
          "두 종류를 더하면 (16+4·8)/243=16/81입니다. 분자와 분모의 합은 97입니다."
        ],
        "en": [
          "Zou wins race 1 and must lose exactly one of races 2 to 6. The result repeats with probability 2/3 and switches with probability 1/3.",
          "If the loss is in the final race, there is one switch after four repeats. The probability is (2/3)⁴·(1/3)=16/243.",
          "If the loss is in races 2 to 5, the result switches into and out of the loss. Each of these four cases has probability (2/3)³·(1/3)²=8/243.",
          "Add the two types: (16+4·8)/243=16/81. The numerator plus the denominator is 97."
        ]
      }),
    "2021|I|2": reviewedEntry(2021,"I",2,109,
      {"zh-Hans":"坐标几何与面积",ko:"좌표기하와 넓이",en:"Coordinate geometry and area"},
      {"zh-Hans":["矩形顶点坐标", "平行线间距", "平行四边形面积"],ko:["직사각형 꼭짓점 좌표", "평행선", "평행사변형의 넓이"],en:["rectangle coordinates", "parallel lines", "parallelogram area"]},
      {
        "zh-Hans": [
          "取 B=(0,0)、C=(11,0)、A=(0,3)、D=(11,3)。根据 AF=7、CF=9 列出两个距离的平方式。",
          "两式相减后求解，取图中在上方的 F=(28/5,36/5)。矩形的对角线互相平分，所以 E=A+C−F=(27/5,−21/5)。",
          "平行的边 AE、FC 分别在 4x+3y=9 和 4x+3y=44 上。当 y 在 0 与 3 之间时，两条直线的水平距离为 35/4。",
          "重叠处是底为 35/4、高为 3 的平行四边形。面积为 105/4，分子与分母之和为 109。"
        ],
        "ko": [
          "B=(0,0), C=(11,0), A=(0,3), D=(11,3)으로 둡니다. AF=7, CF=9에서 두 거리의 제곱식을 세웁니다.",
          "두 식을 빼고 풀면 그림에서 F=(28/5,36/5)입니다. 직사각형의 대각선은 서로를 이등분하므로 E=A+C−F=(27/5,−21/5)입니다.",
          "두 평행한 변 AE, FC의 직선은 4x+3y=9, 4x+3y=44입니다. y가 0에서 3 사이일 때 두 직선 사이의 가로 거리는 35/4입니다.",
          "겹친 부분은 밑변이 35/4, 높이가 3인 평행사변형입니다. 넓이는 105/4이므로 분자와 분모의 합은 109입니다."
        ],
        "en": [
          "Put B=(0,0), C=(11,0), A=(0,3) and D=(11,3). Write the squared-distance equations AF²=49 and CF²=81.",
          "Subtract and solve to get the upper point F=(28/5,36/5). The diagonals of a rectangle bisect each other, so E=A+C−F=(27/5,−21/5).",
          "Sides AE and FC lie on 4x+3y=9 and 4x+3y=44. For each y from 0 to 3 their horizontal separation is 35/4.",
          "The overlap is a parallelogram with base 35/4 and height 3. Its area is 105/4, so the numerator plus denominator is 109."
        ]
      }),
    "2021|I|3": reviewedEntry(2021,"I",3,50,
      {"zh-Hans":"幂与唯一分解",ko:"거듭제곱과 유일한 표현",en:"Powers and unique representations"},
      {"zh-Hans":["奇偶分解", "唯一因数分解", "指数计数"],ko:["홀수 부분 분해", "표현의 유일성", "지수 세기"],en:["odd-part factorization", "uniqueness", "exponent counting"]},
      {
        "zh-Hans": [
          "对整数指数 a>b，写成 2ᵃ−2ᵇ=2ᵇ(2ᶜ−1)，其中 c=a−b≥1。后一个因数是奇数，所以结果是正整数时 b≥0。",
          "这个数的奇数部分决定 c，因数 2 的个数决定 b。因此不同的 (b,c) 给出不同的整数。",
          "当 c 从 1 到 9 时，分别数出使乘积小于 1000 的 b。把表中九个计数相加，得到 50。"
        ],
        "ko": [
          "a>b인 정수 지수에 대해 2ᵃ−2ᵇ=2ᵇ(2ᶜ−1), c=a−b≥1입니다. 괄호 안은 홀수이므로 결과가 양의 정수이면 b≥0입니다.",
          "결과의 홀수 부분은 c를, 인수 2의 개수는 b를 정합니다. 따라서 서로 다른 (b,c)는 서로 다른 양의 정수를 만듭니다.",
          "2ᶜ−1<1000인 c=1~9에 대해 가능한 b를 표에 적습니다. 각 칸을 합하면 50입니다."
        ],
        "en": [
          "For integer exponents a>b, write 2ᵃ−2ᵇ=2ᵇ(2ᶜ−1), where c=a−b≥1. The second factor is odd, so a positive integer result requires b≥0.",
          "The odd part fixes c and the power of 2 fixes b. Distinct pairs (b,c) therefore give distinct integers.",
          "For c from 1 to 9, count the powers 2ᵇ that keep the product below 1000. Adding the nine counts gives 50."
        ]
      }),
    "2021|I|4": reviewedEntry(2021,"I",4,331,
      {"zh-Hans":"整数拆分与对称性",ko:"정수 분할과 대칭성",en:"Integer partitions and symmetry"},
      {"zh-Hans":["隔板法", "相等项分类"],ko:["별과 막대", "같은 항 분류"],en:["stars and bars", "repeated-value cases"]},
      {
        "zh-Hans": [
          "从 66 枚硬币之间的 65 个空隙中选两个。三堆均非空，共有 C(65,2)=2080 种有序分法，暂不要求大小顺序。",
          "三堆同样多只有 (22,22,22) 一种。恰有两堆相等时，重复的大小在 1 到 32 之间且不等于 22。不同的那一堆有三个位置可放。",
          "三堆大小各不相同的有序分法为 2080−1−3·31=1986 种。六种顺序中只有一种递增，所以 1986/6=331。"
        ],
        "ko": [
          "66개의 동전 사이 틈 65개 중 두 곳을 골라 나누면 세 더미가 모두 비지 않습니다. 크기 순서를 아직 정하지 않은 배치는 C(65,2)=2080가지입니다.",
          "세 더미가 모두 같은 경우는 (22,22,22) 하나입니다. 두 더미만 같을 때 같은 크기는 1~32 중 22를 뺀 31가지이고, 다른 더미를 놓을 자리는 세 곳입니다.",
          "세 크기가 서로 다른 순서 있는 배치는 2080−1−3·31=1986가지입니다. 서로 다른 세 크기는 여섯 순서 중 한 순서만 증가하므로 1986/6=331입니다."
        ],
        "en": [
          "Choose two of the 65 gaps between the 66 coins. This gives C(65,2)=2080 ordered splits into three nonempty piles before imposing size order.",
          "All three sizes are equal only for (22,22,22). If exactly two sizes are equal, the repeated size is from 1 to 32 other than 22. The different pile has three positions.",
          "There are 2080−1−3·31=1986 ordered splits with distinct sizes. Only one of the six orders is increasing, giving 1986/6=331."
        ]
      }),
    "2021|I|5": reviewedEntry(2021,"I",5,31,
      {"zh-Hans":"等差数列与丢番图方程",ko:"등차수열과 정수방정식",en:"Arithmetic sequences and Diophantine equations"},
      {"zh-Hans":["中心化表示", "因数约束", "平方数检验"],ko:["중심 기준 표현", "약수 조건", "제곱수 판별"],en:["centered representation", "divisor constraint", "square testing"]},
      {
        "zh-Hans": [
          "把三项写成 a−d、a、a+d，其中 d 为正整数。将三项平方相加并整理条件，得到 d²(a−2)=3a²，所以 a>2。",
          "令 t=a−2，则 d²=3t+12+12/t。因为 d² 是整数，正整数 t 必须是 12 的因数。",
          "把 t=1、2、3、4、6、12 代入，只有 3 和 12 使 d² 为完全平方数。此时 (a,d)=(5,5)、(14,7)，两种情形的末项之和为 10+21=31。"
        ],
        "ko": [
          "세 항을 a−d, a, a+d로 놓습니다. d는 양의 정수입니다. 제곱을 더해 조건을 정리하면 d²(a−2)=3a²입니다. 따라서 a>2입니다.",
          "t=a−2라 하면 d²=3t+12+12/t입니다. d²가 정수이므로 양의 정수 t는 12의 약수입니다.",
          "t=1,2,3,4,6,12를 대입하면 t=3,12에서만 d²가 완전제곱수입니다. (a,d)=(5,5),(14,7)이므로 마지막 두 항의 합은 10+21=31입니다."
        ],
        "en": [
          "Write the terms as a−d, a, a+d, with d a positive integer. The sum of squares gives d²(a−2)=3a², so a>2.",
          "Put t=a−2. Then d²=3t+12+12/t. Since d² is an integer, t must be a positive divisor of 12.",
          "Of t=1,2,3,4,6,12, only 3 and 12 give squares for d². They give (a,d)=(5,5),(14,7). The two last terms sum to 10+21=31."
        ]
      }),
    "2021|I|6": reviewedEntry(2021,"I",6,192,
      {"zh-Hans":"立体几何与距离",ko:"입체기하와 거리",en:"Solid geometry and distances"},
      {"zh-Hans":["坐标设定", "平方距离恒等式"],ko:["좌표 설정", "거리 제곱 항등식"],en:["coordinate setup", "squared-distance identity"]},
      {
        "zh-Hans": [
          "设正方体的棱长为 s。以 A 为原点，使 B、C、D 分别在三条坐标轴上，对角顶点就是 G=(s,s,s)。",
          "令 P=(x,y,z)，展开各段距离的平方。在 BP²+CP²+DP²−GP² 中，含 s² 和 s 的项相消，剩下 2AP²。",
          "以 12 为长度单位，得 2(AP/12)²=25·10+25·5+100·2−9·7=512。因此 AP=12·16=192。"
        ],
        "ko": [
          "정육면체의 모서리 길이를 s라 둡니다. A를 원점으로 놓고 B,C,D가 각각 세 좌표축 위에 있게 하면 G=(s,s,s)입니다.",
          "P=(x,y,z)로 두고 네 거리의 제곱을 펼칩니다. BP²+CP²+DP²에서 GP²를 빼면 s²항과 s의 일차항이 없어져 2AP²가 남습니다.",
          "길이 12를 단위로 쓰면 2(AP/12)²=25·10+25·5+100·2−9·7=512입니다. 따라서 AP=12·16=192입니다."
        ],
        "en": [
          "Let s be the edge length. Put A at the origin and B,C,D on the three axes. Then the opposite vertex is G=(s,s,s).",
          "Write P=(x,y,z) and expand the squared distances. In BP²+CP²+DP²−GP² the s² and linear terms in s cancel, leaving 2AP².",
          "In units of 12 the equation is 2(AP/12)²=25·10+25·5+100·2−9·7=512. Thus AP=12·16=192."
        ]
      }),
    "2021|I|7": reviewedEntry(2021,"I",7,63,
      {"zh-Hans":"三角函数与最大公约数",ko:"삼각함수와 최대공약수",en:"Trigonometry and greatest common divisors"},
      {"zh-Hans":["正弦取最大值", "线性丢番图方程", "互质分类计数"],ko:["사인 최댓값", "일차 정수방정식", "서로소 쌍 세기"],en:["sine equality", "linear Diophantine equation", "coprime-pair counting"]},
      {
        "zh-Hans": [
          "两个正弦值之和为 2，当且仅当它们都为 1。因此 mx=π/2+2πu，nx=π/2+2πv。",
          "消去 x，得 4(nu−mv)=m−n。nu−mv 的整数值恰为 g=gcd(m,n) 的倍数，所以 n−m 必须是 4g 的倍数。",
          "令 m=gr、n=gs，r、s 互质，且除以 4 的余数相同。它们不能同为偶数，于是在每个余数类中数出满足条件的奇数对。",
          "g 从 1 到 6 时，计数依次为 44、11、4、2、1、1。g≥7 时，30/g 太小，找不到数对。总数为 63。"
        ],
        "ko": [
          "사인값 두 개의 합이 2가 되려면 두 값이 모두 1이어야 합니다. 따라서 mx=π/2+2πu, nx=π/2+2πv입니다.",
          "x를 없애면 4(nu−mv)=m−n입니다. g=gcd(m,n)이면 nu−mv의 가능한 정수값은 g의 배수이므로 n−m은 4g의 배수여야 합니다.",
          "m=gr, n=gs라 두면 r,s는 서로소이고 4로 나눈 나머지가 같습니다. 둘 다 짝수일 수 없으므로 같은 나머지끼리의 홀수 쌍을 셉니다.",
          "g=1부터 6까지 표의 개수는 44,11,4,2,1,1입니다. g≥7이면 30/g 이하에 조건을 만족하는 쌍이 없어 합은 63입니다."
        ],
        "en": [
          "Two sine values sum to 2 only when both are 1. Thus mx=π/2+2πu and nx=π/2+2πv.",
          "Eliminate x to get 4(nu−mv)=m−n. The possible values of nu−mv are exactly multiples of g=gcd(m,n). Thus n−m must be a multiple of 4g.",
          "Write m=gr and n=gs. The numbers r,s are coprime and have the same remainder modulo 4. They cannot both be even, so count pairs of odd numbers in each residue class.",
          "For g from 1 to 6 the counts are 44,11,4,2,1,1. For g≥7 the upper bound 30/g is too small for a pair. The total is 63."
        ]
      }),
    "2021|I|8": reviewedEntry(2021,"I",8,57,
      {"zh-Hans":"绝对值函数与方程解数",ko:"절댓값 함수와 실근 개수",en:"Absolute-value functions and root counts"},
      {"zh-Hans":["偶函数图像", "水平截线计数", "端点分类"],ko:["짝함수 그래프", "수평선과의 교점", "경계값 분류"],en:["even-function graph", "horizontal-level intersections", "boundary cases"]},
      {
        "zh-Hans": [
          "令 f(x)=|20|x|−x²|。原式相当于找 f(x)=c−21 或 f(x)=c+21 的交点。f 是偶函数，先观察 x≥0 的部分。",
          "x 从 0 到 10 时，f 从 0 增到 100。从 10 到 20，f 降回 0。x 超过 20 后，又继续增大。",
          "高度 k 若满足 0<k<100，在正半轴上的三段各交一次。利用对称得到六个根。端点及区间外的交点都少于六个。",
          "要有十二个根，两个不同高度必须各有六个交点。因此 0<c−21<c+21<100，整数 c 从 22 到 78，共 57 个。"
        ],
        "ko": [
          "f(x)=|20|x|−x²|라 두면 원래 식은 f(x)=c−21 또는 f(x)=c+21입니다. f는 짝함수이므로 x≥0인 부분부터 봅니다.",
          "x가 0에서 10까지 갈 때 f는 0에서 100까지 증가합니다. 10에서 20까지는 0으로 감소하고, 20 이후에는 계속 증가합니다.",
          "높이 k가 0<k<100이면 양의 교점이 셋이고, 대칭인 음의 교점까지 여섯 개입니다. k=0,100이나 그 범위 밖에서는 교점이 여섯 개보다 적습니다.",
          "두 높이는 서로 다릅니다. 각각 교점이 여섯 개이려면 0<c−21<c+21<100입니다. 정수 c는 22부터 78까지 57개입니다."
        ],
        "en": [
          "Let f(x)=|20|x|−x²|. The equation asks for the intersections with heights c−21 and c+21. Since f is even, start at x≥0.",
          "From x=0 to 10 the graph rises from 0 to 100. From 10 to 20 it drops back to zero, then increases again beyond 20.",
          "A height k with 0<k<100 crosses each positive branch once. Reflecting gives six roots. At the endpoints or outside the interval, there are fewer than six.",
          "To have twelve roots, both distinct heights need six intersections. Therefore 0<c−21<c+21<100. The integers c run from 22 to 78, a total of 57."
        ]
      }),
    "2021|I|9": reviewedEntry(2021,"I",9,567,
      {"zh-Hans":"等腰梯形与点到直线距离",ko:"이등변사다리꼴과 점과 직선 사이 거리",en:"Isosceles trapezoids and point-line distances"},
      {"zh-Hans":["坐标建模", "点线距离", "梯形面积"],ko:["좌표 모델링", "점과 직선 사이 거리", "사다리꼴 넓이"],en:["coordinate model", "point-line distance", "trapezoid area"]},
      {
        "zh-Hans": [
          "把 CD 放在 x 轴上，高为 18。取 D=(0,0)、A=(a,18)、B=(a+u,18)、C=(u+2a,0)，上底 AB=u。",
          "用 A 到直线的距离公式，对 BC 有 18u/√(324+a²)=15，对 BD 有 18u/√(324+(u+a)²)=10。",
          "把两个分母的式子分别平方，再相减，得 u²+2ua=(9/5)u²。所以 a=2u/5，代回第一个方程得 u²=2025/8。",
          "两底为 u 和 u+2a=9u/5，高为 18。面积 K=567√2/2，因此 √2K=567。"
        ],
        "ko": [
          "CD를 x축에 놓으면 높이는 18입니다. D=(0,0), A=(a,18), B=(a+u,18), C=(u+2a,0)이라 두면 윗변 AB는 u입니다.",
          "점 A에서 BC와 BD까지의 거리를 직선 거리 공식으로 쓰면 18u/√(324+a²)=15, 18u/√(324+(u+a)²)=10입니다.",
          "두 식에서 분모를 제곱해 빼면 u²+2ua=(9/5)u²입니다. 따라서 a=2u/5이고 첫 식에 넣으면 u²=2025/8입니다.",
          "밑변은 u, u+2a=9u/5입니다. 높이 18을 사용하면 넓이 K=567√2/2이므로 √2K=567입니다."
        ],
        "en": [
          "Put CD on the x-axis, with height 18. Write D=(0,0), A=(a,18), B=(a+u,18) and C=(u+2a,0), so AB=u.",
          "Use the point-to-line distances from A: 18u/√(324+a²)=15 for BC and 18u/√(324+(u+a)²)=10 for BD.",
          "Square the two denominator expressions and subtract. Then u²+2ua=(9/5)u², giving a=2u/5. Substitute into the first equation to get u²=2025/8.",
          "The bases are u and u+2a=9u/5. With height 18 the area is K=567√2/2, so √2K=567."
        ]
      }),
    "2021|I|10": reviewedEntry(2021,"I",10,59,
      {"zh-Hans":"递推与不变量",ko:"점화와 불변량",en:"Recurrences and invariants"},
      {"zh-Hans":["最简分数差", "线性不变量", "约分时刻"],ko:["기약분수의 분자·분모 차", "선형 불변량", "약분 시점"],en:["difference in lowest terms", "linear invariant", "cancellation events"]},
      {
        "zh-Hans": [
          "对最简分数 m/n 设 d=n−m。所求的是 d=1 的项。分子加 18、分母加 19 后，约分前的差是 d+1。",
          "平移不改变 I=19m−18n。公因数为 g=gcd(d+1,I)，约分后 d、I 分别变为 (d+1)/g、I/g。",
          "初始 d=1、I=2002。每当 d+1 达到 I 剩余的最小质因数，约分后 d 回到 1。表中相应项号为 2、8、18、30。",
          "第 30 项以后 I=1，不再约分，d 只会增加。第 1 项也有 d=1，所以项号总和为 1+2+8+18+30=59。"
        ],
        "ko": [
          "기약분수 m/n에서 d=n−m으로 둡니다. 목표는 d=1인 항입니다. 한 번 갱신하면 약분 전의 차는 d+1입니다.",
          "I=19m−18n은 18과 19를 더할 때 그대로입니다. 약분하는 수 g는 gcd(d+1,I)이므로, 약분 뒤에는 d와 I가 각각 (d+1)/g, I/g가 됩니다.",
          "처음 d=1, I=2002입니다. I의 남은 가장 작은 소인수에 d+1이 닿을 때마다 d가 1로 돌아옵니다. 표에서 약분하는 항 번호는 2,8,18,30입니다.",
          "30번째 이후에는 I=1이라 더 약분되지 않고 d만 커집니다. 첫 항도 d=1이므로 번호의 합은 1+2+8+18+30=59입니다."
        ],
        "en": [
          "For a reduced term m/n put d=n−m. We want d=1. After adding 18 and 19, the difference before reduction is d+1.",
          "The shift leaves I=19m−18n unchanged. The common factor is g=gcd(d+1,I), so after reducing, the new values are (d+1)/g and I/g.",
          "Initially d=1 and I=2002. When d+1 reaches the smallest remaining prime factor of I, reduction sends d back to 1. The table places these terms at 2,8,18,30.",
          "After term 30, I=1 and d only grows. Term 1 also has d=1, so the required sum is 1+2+8+18+30=59."
        ]
      }),
    "2021|I|11": reviewedEntry(2021,"I",11,301,
      {"zh-Hans":"圆内接四边形与投影",ko:"원주사각형과 정사영",en:"Cyclic quadrilaterals and projections"},
      {"zh-Hans":["对角线夹角", "托勒密定理", "婆罗摩笈多公式"],ko:["대각선 사이 각", "톨레미 정리", "브라마굽타 공식"],en:["angle between diagonals", "Ptolemy’s theorem", "Brahmagupta’s formula"]},
      {
        "zh-Hans": [
          "设 θ 为两条对角线所成的锐角。沿角平分线反射，再以对角线交点为中心缩放 cos θ 倍，各顶点就变为它在另一条对角线上的垂足。",
          "因此垂足四边形的周长是 (4+5+6+7)cos θ。由托勒密定理，两条对角线长度的积为 4·6+5·7=59。",
          "婆罗摩笈多公式给出面积 2√210。再用两条对角线求面积，得 sin θ=4√210/59，所以 cos θ=11/59。",
          "新的周长为 22·11/59=242/59。分子与分母之和为 301。"
        ],
        "ko": [
          "두 대각선이 이루는 작은 각을 θ라 둡니다. 그 각의 이등분선에 대해 대칭이동한 뒤 대각선의 교점을 중심으로 cos θ배 하면 각 꼭짓점이 수선의 발로 옮겨집니다.",
          "따라서 수선의 발을 이은 사각형의 둘레는 (4+5+6+7)cos θ입니다. 프톨레마이오스 정리로 두 대각선 길이의 곱은 4·6+5·7=59입니다.",
          "브라마굽타 공식으로 원래 넓이는 2√210입니다. 넓이의 대각선 공식으로 sin θ=4√210/59, cos θ=11/59입니다.",
          "새 둘레는 22·11/59=242/59입니다. 분자와 분모의 합은 301입니다."
        ],
        "en": [
          "Let θ be the acute angle between the diagonals. Reflect across its bisector and scale about the intersection by cos θ. Each vertex moves to its perpendicular foot on the other diagonal.",
          "Thus the foot quadrilateral has perimeter (4+5+6+7)cos θ. Ptolemy’s theorem gives the product of the diagonal lengths as 4·6+5·7=59.",
          "Brahmagupta’s formula gives the area as 2√210. The diagonal area formula then gives sin θ=4√210/59, so cos θ=11/59.",
          "The new perimeter is 22·11/59=242/59. The numerator plus the denominator is 301."
        ]
      }),
    "2021|I|12": reviewedEntry(2021,"I",12,19,
      {"zh-Hans":"随机游走与期望",ko:"무작위 이동과 기댓값",en:"Random walks and expectation"},
      {"zh-Hans":["圆周间隔状态", "状态递推式", "期望计算"],ko:["원 위 간격 상태", "상태별 점화식", "기댓값 계산"],en:["cyclic gap states", "state recurrences", "expected value"]},
      {
        "zh-Hans": [
          "记录三只青蛙沿圆周的三个间隔。间隔始终为偶数，总和为 12。相遇前，按大小列出的间隔只可能是 (4,4,4)、(2,4,6)、(2,2,8)。",
          "每只青蛙有两个跳跃方向，所以有八种等可能的方向组合。表中列出到达各状态和发生相遇的次数。",
          "设 E₁、E₂、E₃ 为三个状态下还要等待的期望时间。用下一状态的期望时间按概率求平均，再加已用的 1 分钟。相遇后余下时间为 0。",
          "解板书中的联立方程，得 E₁=16/3、E₂=4、E₃=8/3。初始间隔为 (4,4,4)，所以分子与分母之和为 19。"
        ],
        "ko": [
          "원 위에서 세 개구리 사이의 간격을 봅니다. 간격의 합은 12, 각 간격은 짝수입니다. 만나기 전에는 (4,4,4), (2,4,6), (2,2,8) 세 종류입니다.",
          "한 번에 각 개구리가 양쪽 중 하나를 고르므로 방향 조합은 8가지입니다. 표에서 세 상태로 이동하는 경우와 만나서 끝나는 경우를 셉니다.",
          "세 상태의 남은 시간 기댓값을 E₁,E₂,E₃라 합니다. 한 번 뛴 시간 1에, 다음 상태의 기댓값을 확률만큼 곱해 더합니다. 만나면 이후 시간은 0입니다.",
          "판서의 연립식에서 E₁=16/3, E₂=4, E₃=8/3입니다. 처음 간격은 (4,4,4)이므로 분자와 분모의 합은 19입니다."
        ],
        "en": [
          "Track the three cyclic gaps. They remain even and sum to 12. Before a collision the possible unordered gaps are (4,4,4), (2,4,6) and (2,2,8).",
          "Each frog has two possible jump directions, giving eight equally likely triples. The table counts the jumps to each state and the jumps that cause a collision.",
          "Let E₁,E₂,E₃ be the remaining expected times. Add one minute to the average expected time of the next state. A collision leaves zero remaining time.",
          "Solving the displayed equations gives E₁=16/3, E₂=4 and E₃=8/3. The starting gaps are (4,4,4), so the required sum is 19."
        ]
      }),
    "2021|I|13": reviewedEntry(2021,"I",13,672,
      {"zh-Hans":"根轴与圆幂",ko:"근축과 원의 멱",en:"Radical axes and powers of a point"},
      {"zh-Hans":["到根轴的距离", "外切中的点幂", "弦心距"],ko:["근축까지 거리", "외접 원의 멱", "현의 중심거리"],en:["distance to radical axis", "power under tangency", "chord-center distance"]},
      {
        "zh-Hans": [
          "设第三个圆的圆心为 O、半径为 r。由外切可知，O 到其余两个圆心的距离分别为 961+r 和 625+r。",
          "点对圆的幂等于到圆心距离的平方减去半径的平方。O 对两个圆的幂之差为 2r(961−625)=672r。",
          "在公共弦 AB 上，两圆的幂相等。设两圆心相距 d，某点到 AB 的垂直距离为 h，其两圆幂差的绝对值为 2dh。",
          "弦 PQ 所对的圆心角为 120°，所以 O 到弦的距离为 r cos60°=r/2。因此幂差也等于 dr=672r，得到 d=672。"
        ],
        "ko": [
          "작은 원의 중심을 O, 반지름을 r이라 둡니다. 두 큰 원에 외접하므로 O에서 큰 원 중심까지의 거리는 각각 961+r, 625+r입니다.",
          "원에 대한 점의 멱은 중심까지 거리의 제곱에서 반지름의 제곱을 뺀 값입니다. O에서 두 큰 원에 대한 멱의 차는 2r(961−625)=672r입니다.",
          "두 원에 대한 멱은 공통현 AB 위에서 같습니다. 중심 간 거리를 d라 하면, AB에서 수직으로 h만큼 떨어진 점에서 멱의 차의 크기는 2dh입니다.",
          "PQ의 중심각이 120°이므로 작은 원 중심에서 현까지 거리는 r cos60°=r/2입니다. 따라서 멱의 차는 dr=672r이고 d=672입니다."
        ],
        "en": [
          "Let O and r be the third circle’s center and radius. External tangency makes its distances to the two other centers 961+r and 625+r.",
          "Power is the squared distance from the center minus the squared radius. The two powers at O differ by 2r(961−625)=672r.",
          "The powers agree on common chord AB. If the center separation is d, the magnitude of their difference at perpendicular distance h from AB is 2dh.",
          "The central angle for PQ is 120°, so the chord is r cos60°=r/2 from O. Thus the same power difference is dr=672r, giving d=672."
        ]
      }),
    "2021|I|14": reviewedEntry(2021,"I",14,125,
      {"zh-Hans":"因数和与乘法阶",ko:"약수의 합과 곱셈 위수",en:"Divisor sums and multiplicative orders"},
      {"zh-Hans":["σ函数乘法性", "费马小定理", "模素数阶"],ko:["약수합 함수의 곱셈성", "페르마 소정리", "법 소수의 위수"],en:["multiplicativity of σ", "Fermat’s little theorem", "orders modulo primes"]},
      {
        "zh-Hans": [
          "分解 2021=43·47。由于约数和函数对互质的因子可相乘，只须对每个模数 q、每个质数 p 和每个正整数 e 检查 1+p+⋯+pᵉⁿ≡1。",
          "要找必要条件，取 e=1。质数 173 除以 43 余 1，质数 283 除以 47 余 1。代入后分别得到 43|n 和 47|n。",
          "若 p 模 q 不为 0 或 1，等比数列求和给出 pⁿ≡1。3 模 43 的阶为 42，5 模 47 的阶为 46，所以 42|n、46|n。",
          "反过来，若 q 与 q−1 都整除 n，当 p≡0 时只剩常数项；当 p≡1 时其余 en 项之和为 0；其他余数可用费马小定理。",
          "因此最小的 n 为 lcm(43·42,47·46)=2·3·7·23·43·47，质因数之和为 125。"
        ],
        "ko": [
          "2021=43·47입니다. σ는 서로소인 수의 곱에서 곱셈적으로 계산되므로, 각 q에서 모든 소수 p와 양의 정수 e에 대해 1+p+⋯+pᵉⁿ≡1이면 충분합니다.",
          "필요조건을 얻으려면 e=1만 봐도 됩니다. 173≡1 (mod 43), 283≡1 (mod 47)이고 두 수는 소수입니다. 각각 넣으면 43|n, 47|n을 얻습니다.",
          "p가 q의 배수도 아니고 1과도 합동이 아니면 등비합에서 pⁿ≡1입니다. 43으로 나눌 때 3의 위수가 42, 47로 나눌 때 5의 위수가 46이므로 42|n, 46|n입니다.",
          "반대로 q와 q−1이 모두 n을 나누면 모든 소수의 등비합이 1입니다. p≡0인 경우는 상수항만 남고, p≡1이면 en≡0입니다. 그 외는 페르마의 소정리를 씁니다.",
          "따라서 n=lcm(43·42,47·46)=2·3·7·23·43·47입니다. 소인수의 합은 125입니다."
        ],
        "en": [
          "Factor 2021=43·47. Since σ is multiplicative on coprime inputs, check 1+p+⋯+pᵉⁿ≡1 for each modulus q, each prime p and each positive e.",
          "For necessity take e=1. The prime 173 is 1 modulo 43 and the prime 283 is 1 modulo 47. Their sums force 43|n and 47|n.",
          "For p≠0,1 modulo q the geometric sum forces pⁿ≡1. The order of 3 modulo 43 is 42, and the order of 5 modulo 47 is 46. Thus 42|n and 46|n.",
          "Conversely suppose q and q−1 divide n. If p≡0, only the constant term remains. If p≡1, the other en terms sum to zero. For the other residues use Fermat’s little theorem.",
          "The least n is lcm(43·42,47·46)=2·3·7·23·43·47. Its prime factors sum to 125."
        ]
      }),
    "2021|I|15": reviewedEntry(2021,"I",15,285,
      {"zh-Hans":"抛物线与实根",ko:"포물선과 실근",en:"Parabolas and real intersections"},
      {"zh-Hans":["共圆二次曲线", "半径上界", "符号交替与根数"],ko:["교점을 지나는 원", "반지름 상한", "부호 변화와 실근"],en:["circle through intersections", "radius bound", "sign changes and real roots"]},
      {
        "zh-Hans": [
          "把第二个方程的一半加到第一个方程上，得到经过所有交点的圆。配方可知半径的平方为 325/16+3k/2。",
          "由半径上限得整数 k≤280。代入 y=x²−k，交点的横坐标是 f(x)=2(x²−k−20)²−x−k 的根。",
          "k≥6 时，f 在 −k、−√(k+20)、0、√(k+20)、足够大的正数处的符号依次为 +、−、+、−、+。所以有四个不同的实根。",
          "k=5 时，f=(x+5)[2(x+5)(x−5)²−1]。方括号内的式子在相邻的测试点 −5、0、5、6 之间换号，有三个根，再加 x=−5。",
          "k≤4 时令 x=−u。若 u≥k，则 f>0；若 u<k，则 k+20−u²>8，所以也有 f>0。四个根的和为 0，故不能全为正数。两个端点相加得 285。"
        ],
        "ko": [
          "첫 방정식에 둘째 식의 절반을 더하면 두 포물선의 모든 교점을 지나는 원의 식을 얻습니다. 완전제곱식으로 바꾸면 반지름의 제곱은 325/16+3k/2입니다.",
          "반지름이 21 이하인 정수 k는 k≤280입니다. y=x²−k를 대입하면 교점의 x좌표는 f(x)=2(x²−k−20)²−x−k의 근입니다.",
          "k≥6일 때 −k, −√(k+20), 0, √(k+20), 충분히 큰 양수에서 f의 부호는 차례로 +,−,+,−,+입니다. 따라서 서로 다른 실근이 네 개입니다.",
          "k=5일 때 f=(x+5)[2(x+5)(x−5)²−1]입니다. 괄호 안 식은 −5,0,5,6에서 부호가 바뀌어, x=−5와 함께 서로 다른 근이 네 개입니다.",
          "k≤4에서 x=−u라 둡니다. u≥k이면 f>0이고 u<k이면 k+20−u²>8이므로 역시 f>0입니다. 근의 합이 0이라 네 근이 모두 양수일 수 없습니다. 5+280=285입니다."
        ],
        "en": [
          "Add half the second equation to the first. Every intersection lies on the resulting circle. Completing the squares gives radius squared 325/16+3k/2.",
          "The radius bound gives integer k≤280. Substitute y=x²−k: the x-coordinates are the roots of f(x)=2(x²−k−20)²−x−k.",
          "For k≥6, the signs at −k, −√(k+20), 0, √(k+20), and a sufficiently large positive x are +,−,+,−,+. Thus there are four distinct real roots.",
          "At k=5, f=(x+5)[2(x+5)(x−5)²−1]. The bracket changes sign at successive test values −5,0,5,6, giving three roots as well as x=−5.",
          "For k≤4, set x=−u. If u≥k then f>0. If u<k then k+20−u²>8, so again f>0. The four roots cannot all be positive since their sum is zero. The endpoint sum is 285."
        ]
      }),
    "2022|I|1": Object.freeze({
      year: 2022, form: "I", question: 1, answer: "116",
      domainByLocale: Object.freeze({ "zh-Hans": "多项式", ko: "다항식", en: "Polynomials" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["首项抵消", "线性函数", "斜率外推"]), ko: Object.freeze(["최고차항 상쇄", "일차함수", "기울기 외삽"]), en: Object.freeze(["leading-term cancellation", "linear functions", "slope extrapolation"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 R(x)=P(x)+Q(x)。两个 x² 项的系数 2 和 −2 相加为 0，所以 R(x) 是一次式。",
          "在两个公共点处，R(16)=108、R(20)=106。x 增加 4，R 减少 2，所以斜率为 −1/2。",
          "从 x=16 向左移 16 个单位，R 增加 8。所以 P(0)+Q(0)=108+8=116。"
        ]),
        ko: Object.freeze([
          "두 이차다항식을 더한 식을 R(x)라 두면 x²의 계수 2와 −2가 더해져 0이 됩니다. 따라서 R(x)는 일차식입니다.",
          "두 그래프가 함께 지나는 점에서 R(16)=108, R(20)=106입니다. x가 4 늘 때 R은 2 줄므로 기울기는 −1/2입니다.",
          "x=16에서 0까지 16만큼 왼쪽으로 가면 R은 8 늘어납니다. 따라서 P(0)+Q(0)=108+8=116입니다."
        ]),
        en: Object.freeze([
          "Let R(x)=P(x)+Q(x). The coefficients of x² are 2 and −2, and they add to zero. That leaves a linear expression.",
          "At the shared points R(16)=108 and R(20)=106. When x increases by 4, R decreases by 2, so its slope is −1/2.",
          "Moving 16 units left from x=16 increases R by 8. Therefore P(0)+Q(0)=108+8=116."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|2": Object.freeze({
      year: 2022, form: "I", question: 2, answer: "227",
      domainByLocale: Object.freeze({ "zh-Hans": "数位与进制", ko: "자릿값과 진법", en: "Place value and bases" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["位值方程", "模9同余", "数字限制"]), ko: Object.freeze(["자릿값 방정식", "mod 9 합동식", "숫자 범위"]), en: Object.freeze(["place-value equation", "congruences modulo 9", "digit bounds"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "按十进制和九进制的位值列式：100a+10b+c=81b+9c+a。整理得 99a=71b+8c。",
          "比较除以 9 的余数，得到 b+c 是 9 的倍数。首位 b 不为 0，而且每位数字至多为 8，所以 b+c=9。",
          "代入 c=9−b，化简得 11a=7b+8。比较除以 7 的余数可得 a≡2。由 1≤a≤8 可知 a=2，进而 b=2、c=7。所求的数是 227。"
        ]),
        ko: Object.freeze([
          "십진법의 abc와 구진법의 bca를 자릿값으로 풀어 쓰면 100a+10b+c=81b+9c+a입니다. 이를 정리합니다.",
          "99a=71b+8c에서 양변을 9로 나눈 나머지를 비교합니다. b+c는 9의 배수이고, b는 첫 자리 숫자이므로 1≤b+c≤16입니다. 따라서 b+c=9입니다.",
          "c=9−b를 대입하면 11a=7b+8입니다. 7로 나눈 나머지를 비교해 a=2를 얻습니다. b=2, c=7이므로 십진법 수는 227입니다."
        ]),
        en: Object.freeze([
          "Use place value in base ten and base nine. The equality is 100a+10b+c=81b+9c+a. Collect the terms to get 99a=71b+8c.",
          "Take remainders modulo 9. Then b+c is a multiple of 9. The leading digit b is positive and the digits are at most 8, so b+c=9.",
          "Substitute c=9−b to get 11a=7b+8. Modulo 7, this gives a≡2, and 1≤a≤8 gives a=2. Thus b=2 and c=7. The number is 227."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|3": Object.freeze({
      year: 2022, form: "I", question: 3, answer: "242",
      domainByLocale: Object.freeze({ "zh-Hans": "等腰梯形与角平分线", ko: "이등변사다리꼴과 각의 이등분선", en: "Isosceles trapezoids and angle bisectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["平行线角关系", "等腰三角形的中线", "坐标几何"]), ko: Object.freeze(["평행선의 엇각", "이등변삼각형의 중선", "좌표기하"]), en: Object.freeze(["angles with parallel lines", "medians in isosceles triangles", "coordinate geometry"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 ∠A 的角平分线与 CD 相交于 E。因为 AB 平行于 CD，所以 ∠DAE=∠AED。因此 DE=DA=333。",
          "在等腰三角形 DAE 中，顶角 ∠D 的角平分线平分 AE，所以 P 是 AE 的中点。由对称性，Q 是 BF 的中点，且 CF=333。",
          "在水平轴上取 D 的横坐标为 0，C 为 650。两底相差 150，所以 A、B 的横坐标是 75、575。E、F 的横坐标分别是 333、317。",
          "P 和 Q 在同一高度。两点的横坐标分别是 (75+333)/2=204、(575+317)/2=446，所以 PQ=446−204=242。"
        ]),
        ko: Object.freeze([
          "∠A의 이등분선과 CD가 만나는 점을 E라 둡니다. AB∥CD이므로 ∠DAE=∠AED입니다. 따라서 DE=DA=333입니다.",
          "이등변삼각형 DAE에서 꼭짓각 ∠D의 이등분선은 밑변 AE를 이등분합니다. 따라서 P는 AE의 중점입니다. 오른쪽에서도 같은 방법으로 Q가 BF의 중점이고 CF=333입니다.",
          "D를 x=0, C를 x=650으로 놓습니다. 왼쪽 위 A는 x=75, 오른쪽 위 B는 x=575입니다. E는 x=333, F는 x=317입니다.",
          "P와 Q는 높이가 같고 x좌표는 각각 (75+333)/2=204, (575+317)/2=446입니다. 따라서 PQ=446−204=242입니다."
        ]),
        en: Object.freeze([
          "Let E be where the bisector of angle A meets CD. Since AB is parallel to CD, angles DAE and AED are equal. Therefore DE=DA=333.",
          "In isosceles triangle DAE, the angle bisector at D also bisects AE, so P is its midpoint. By symmetry Q is the midpoint of BF, with CF=333.",
          "Put D at x=0 and C at x=650. The two bases differ by 150, so A and B have x-coordinates 75 and 575. E is at 333 and F is at 317.",
          "P and Q are at the same height. Their x-coordinates are (75+333)/2=204 and (575+317)/2=446, so PQ=446−204=242."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|4": Object.freeze({
      year: 2022, form: "I", question: 4, answer: "834",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与模运算", ko: "복소수와 나머지", en: "Complex numbers and modular arithmetic" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["单位圆与辐角", "模12同余", "余数类计数"]), ko: Object.freeze(["단위원과 편각", "mod 12 합동식", "나머지별 개수"]), en: Object.freeze(["unit circle and arguments", "congruences modulo 12", "residue-class counts"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "在复平面的单位圆上，w、z、i 的辐角分别为 30°、120°、90°。乘方时，辐角乘以指数。",
          "若是同一个点，90°+30°r 与 120°s 相差 360° 的整数倍。同除以 30°，得 r+3≡4s (mod 12)。",
          "按表中 s 的余数，配对 r 所需的余数，再按两者的个数相乘后求和。共有 34·9+33·8+33·8=834 对。"
        ]),
        ko: Object.freeze([
          "복소평면의 단위원에서 w, z, i의 편각은 각각 30°, 120°, 90°입니다. 거듭제곱하면 편각에 지수를 곱합니다.",
          "같은 점에 있으려면 90°+30°r과 120°s가 360°의 배수만큼 차이 나야 합니다. 따라서 r+3≡4s (mod 12)입니다.",
          "표에서 s의 나머지별로 맞는 r의 나머지와 개수를 짝지읍니다. 전체 경우는 34·9+33·8+33·8=834입니다."
        ]),
        en: Object.freeze([
          "On the complex unit circle, w, z and i have arguments 30°, 120° and 90°. Raising a number to a power multiplies its argument by the exponent.",
          "For the same point, 90°+30°r and 120°s must differ by a multiple of 360°. Divide by 30° to get r+3≡4s (mod 12).",
          "Use the table to pair each residue of s with its required residue of r. This gives 34·9+33·8+33·8=834 pairs."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|5": Object.freeze({
      year: 2022, form: "I", question: 5, answer: "550",
      domainByLocale: Object.freeze({ "zh-Hans": "相对速度与向量", ko: "상대속도와 벡터", en: "Relative velocity and vectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["地速与水速", "同时到达", "平方差"]), ko: Object.freeze(["대지 속도와 물의 속도", "동시 도착", "제곱의 차"]), en: Object.freeze(["ground and water-relative velocity", "simultaneous arrival", "difference of squares"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "到岸点在两个出发点的水平中间。设共同用时为 t，相对于河岸，水平速度的大小为 u=D/(2t)。",
          "以向东为正方向。相对河岸的水平速度为 u 和 −u。减去水流速度 14，得到相对水的水平速度 u−14 和 −u−14。",
          "两人的向北速度相同，游速的平方相减时，向北分量的平方抵消。由 (u+14)²−(u−14)²=80²−60²，得 u=50。",
          "Sherry 相对水的向东速度为 36，向北速度为 √(60²−36²)=48，所以 t=264/48=11/2。故 D=2ut=550。"
        ]),
        ko: Object.freeze([
          "두 출발점까지 거리가 같은 도착점은 가로로 두 출발점의 중간입니다. 이동 시간이 t이면 지면에 대한 가로 속력의 크기는 u=D/(2t)입니다.",
          "동쪽을 양으로 잡으면 지면에 대한 가로 속도는 각각 u, −u입니다. 물살 속도 14를 빼면 물에 대한 가로 속도는 u−14, −u−14입니다.",
          "세로 속도가 같아 속력 제곱의 차에서 세로 항이 없어집니다. (u+14)²−(u−14)²=80²−60²에서 u=50입니다.",
          "Sherry의 물에 대한 가로 속력은 36입니다. 세로 속력은 √(60²−36²)=48이므로 t=264/48=11/2입니다. 따라서 D=2ut=550입니다."
        ]),
        en: Object.freeze([
          "The landing point is horizontally halfway between the starts. For a common time t, the horizontal speed relative to the bank has magnitude u=D/(2t).",
          "Take east as positive. The horizontal velocities relative to the bank are u and −u. Subtract the current of 14 to get u−14 and −u−14 relative to the water.",
          "The northward velocities agree, so subtract the squares of the two swimming speeds. Then (u+14)²−(u−14)²=80²−60², giving u=50.",
          "Sherry’s water-relative eastward speed is 36. Her northward speed is √(60²−36²)=48, so t=264/48=11/2. Thus D=2ut=550."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|6": Object.freeze({
      year: 2022, form: "I", question: 6, answer: "228",
      domainByLocale: Object.freeze({ "zh-Hans": "等差数列与补集计数", ko: "등차수열과 여집합 세기", en: "Arithmetic progressions and complement counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["严格递增约束", "固定项补全", "坏情况扣除"]), ko: Object.freeze(["엄격한 증가 조건", "등차수열 보완", "불가능한 경우 빼기"]), en: Object.freeze(["strict ordering", "completing progressions", "subtracting forbidden cases"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "从 6 到 29 的 24 个整数中选两个，较小的是 a，较大的是 b，共有 276 对候选。",
          "包含三个已知数的四项等差数列只有两种补法：在 3、4、5 后补 6，或在 30、40、50 前补 20。包含 6 或 20 的数对有 23+23−1=45 对。",
          "若 a 和 b 都在数列中，就把两个已知数放在剩余位置并核对公差。新排除的数对是 (7,9)、(12,21)、(16,28)。",
          "减去先排除的 45 对和另外 3 对，剩下 276−45−3=228 对。"
        ]),
        ko: Object.freeze([
          "6부터 29까지 24개 숫자에서 두 수를 고르면 작은 수가 a, 큰 수가 b입니다. 후보는 276쌍입니다.",
          "고정된 수 세 개를 포함하는 네 항의 등차수열은 3,4,5에 6을 붙이거나 30,40,50 앞에 20을 붙이는 경우입니다. 6 또는 20이 포함된 쌍은 23+23−1=45개입니다.",
          "a와 b가 모두 쓰일 때 고정된 두 항을 나머지 자리에 놓아 공차를 확인합니다. 같은 조건에 아직 걸러지지 않은 쌍은 (7,9), (12,21), (16,28)입니다.",
          "등차수열을 만드는 45쌍과 추가 3쌍을 빼면 276−45−3=228입니다."
        ]),
        en: Object.freeze([
          "Choose two of the 24 integers from 6 to 29. The smaller is a and the larger b, giving 276 candidates.",
          "A four-term progression using three fixed entries must extend 3,4,5 with 6 or 30,40,50 with 20. There are 23+23−1=45 pairs containing 6 or 20.",
          "When both a and b occur, put the two fixed numbers in the other slots and check the common difference. The new excluded pairs are (7,9), (12,21) and (16,28).",
          "Subtract the 45 first exclusions and the 3 additional pairs. There are 276−45−3=228 pairs left."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|7": Object.freeze({
      year: 2022, form: "I", question: 7, answer: "289",
      domainByLocale: Object.freeze({ "zh-Hans": "数论优化", ko: "정수론적 최적화", en: "Number-theoretic optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["乘积差的下界", "极端分母", "有限枚举"]), ko: Object.freeze(["곱의 차 하한", "분모 최댓값", "유한한 경우 점검"]), en: Object.freeze(["lower bounds on product differences", "largest denominator", "finite case check"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "选 2·3·6=36 和 1·5·7=35，两积之差为 1。余下的 4、8、9 的积为 288，所以可以得到 1/288。",
          "分母至多为 7·8·9=504。因为 2/504>1/288，要更小，分子必须为 1，而且分母必须大于 288。",
          "对表中的每个分母，将其余六个数分成两组三个。每种情形的最小正积差都至少为 2，不能得到更小的分数。所求为 1+288=289。"
        ]),
        ko: Object.freeze([
          "2·3·6=36, 1·5·7=35로 잡으면 분자는 1입니다. 남은 4, 8, 9의 곱이 288이므로 1/288을 만들 수 있습니다.",
          "분모의 최댓값은 7·8·9=504입니다. 분자가 2 이상이면 2/504>1/288입니다. 더 작아지려면 분자가 1이고 분모는 288보다 커야 합니다.",
          "표의 분모마다 남은 여섯 수를 세 개씩 나눕니다. 가장 작은 양의 곱의 차도 모두 2 이상이어서 더 작은 분수를 만들 수 없습니다. 정답은 1+288=289입니다."
        ]),
        en: Object.freeze([
          "Choose products 2·3·6=36 and 1·5·7=35. Their difference is 1. The remaining digits 4, 8 and 9 give a denominator of 288.",
          "The denominator is at most 7·8·9=504. Since 2/504>1/288, an improvement needs numerator 1 and a denominator greater than 288.",
          "For each denominator in the table, split the remaining six digits into two triples. Every least positive product gap is at least 2, so none gives a smaller fraction. The answer is 1+288=289."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|8": Object.freeze({
      year: 2022, form: "I", question: 8, answer: "378",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与等边三角形", ko: "원과 정삼각형", en: "Circles and equilateral triangles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["内切与切线", "圆心坐标", "外接圆半径"]), ko: Object.freeze(["내접과 접선", "원의 중심 좌표", "외접원 반지름"]), en: Object.freeze(["internal tangency", "circle-center coordinates", "circumradius"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 A 到小圆圆心沿角平分线的距离为 d。半径为 d sin 30°=d/2。内切给出 |d−18|=18−d/2，正数解为 d=24。",
          "小圆半径为 12。从各顶点朝 O 的方向看，圆心在 O 之后 6 个单位。令 A=(0,18)，另外两个小圆的圆心为 (±3√3,3)。",
          "两圆交点都在 y 轴上。由 27+(y−3)²=144，可得 y=3±√117。较小的等边三角形取离 O 较近的点，即 y=3−√117。",
          "较小的等边三角形的外接圆半径为 √117−3，边长为 √3(√117−3)=√351−√27。所以 351+27=378。"
        ]),
        ko: Object.freeze([
          "∠A의 이등분선 위에서 A와 작은 원의 중심 사이 거리를 d라 둡니다. 반지름은 d sin 30°=d/2입니다. 내접 조건 |d−18|=18−d/2에서 양의 해는 d=24입니다.",
          "작은 원의 반지름은 12이고 중심은 큰 원의 중심 O에서 꼭짓점 반대편으로 6만큼 떨어집니다. A를 (0,18)로 놓으면 다른 두 작은 원의 중심은 (±3√3,3)입니다.",
          "두 원의 교점은 y축 위에 있습니다. 27+(y−3)²=144에서 y=3±√117입니다. 작은 정삼각형의 꼭짓점은 O에 더 가까운 y=3−√117 쪽입니다.",
          "작은 정삼각형의 외접원 반지름은 √117−3입니다. 한 변은 √3(√117−3)=√351−√27이므로 351+27=378입니다."
        ]),
        en: Object.freeze([
          "Let d be the distance from A to the small circle’s center along the angle bisector. Its radius is d sin 30°=d/2. Internal tangency gives |d−18|=18−d/2, with positive solution d=24.",
          "Each small circle has radius 12 and its center is 6 past O from its vertex. With A=(0,18), the other two centers are (±3√3,3).",
          "Their intersections lie on the y-axis. From 27+(y−3)²=144, they have y=3±√117. The smaller triangle uses the point closer to O, y=3−√117.",
          "The smaller triangle has circumradius √117−3, hence side √3(√117−3)=√351−√27. The answer is 351+27=378."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|9": Object.freeze({
      year: 2022, form: "I", question: 9, answer: "247",
      domainByLocale: Object.freeze({ "zh-Hans": "排列与奇偶性", ko: "순열과 홀짝성", en: "Permutations and parity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["奇偶位置", "重复颜色排列", "概率约分"]), ko: Object.freeze(["홀수·짝수 위치", "중복 색 배열", "확률 약분"]), en: Object.freeze(["odd and even positions", "multiset permutations", "probability reduction"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "同色积木若在第 i 和第 j 格，中间有 j−i−1 块。要使这个数为偶数，两格的序号必须一奇一偶。",
          "六个奇数格各放一种颜色，有 6! 种排法。六个偶数格也各放另一块同色积木，独立地有 6! 种排法。",
          "由于同色的两块不可区分，总排法有 12!/2⁶ 种。用 (6!)² 除以总排法得 16/231，所求为 16+231=247。"
        ]),
        ko: Object.freeze([
          "같은 색이 i번째와 j번째에 있으면 사이에 j−i−1개가 있습니다. 이 수가 짝수려면 두 자리는 홀수 번째와 짝수 번째에 하나씩 있어야 합니다.",
          "홀수 번째 여섯 자리에 여섯 색을 한 번씩 놓으면 6!가지입니다. 짝수 번째 여섯 자리도 독립적으로 6!가지입니다.",
          "전체 배열은 같은 색 블록을 서로 바꿔도 같으므로 12!/2⁶가지입니다. 확률은 (6!)²을 이 수로 나눈 16/231이고 정답은 247입니다."
        ]),
        en: Object.freeze([
          "If two matching blocks are in positions i and j, there are j−i−1 blocks between them. That is even exactly when one position is odd and the other even.",
          "Place the six colors once each in the odd positions in 6! ways. Place a second copy of each color independently in the even positions in 6! ways.",
          "There are 12!/2⁶ total arrangements because each pair is identical. Divide (6!)² by this count to get 16/231. The answer is 16+231=247."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|10": Object.freeze({
      year: 2022, form: "I", question: 10, answer: "756",
      domainByLocale: Object.freeze({ "zh-Hans": "球与平面截面", ko: "구와 평면의 단면", en: "Spheres and planar cross-sections" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["截面半径", "球心高度差", "勾股定理"]), ko: Object.freeze(["단면 반지름", "구 중심의 높이 차", "피타고라스 정리"]), en: Object.freeze(["cross-section radii", "height differences of sphere centers", "Pythagorean theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设公共截面半径为 ρ，半径为 r 的球心到平面的高度为 hᵣ。由直角三角形可得 hᵣ²=r²−ρ²。",
          "半径为 11 和 13 的两球球心相距 24。因为 AB²=560，所以高度之差为 √(24²−560)=4。",
          "高度的平方之差为 13²−11²=48。用 48 除以高度之差 4，得高度之和 12。因此两个高度分别为 4 和 8。",
          "由 ρ²=11²−4²=105 得 h₁₉=16。相应的两球球心相距 11+19=30，高度之差为 12。因此 AC²=30²−12²=756。"
        ]),
        ko: Object.freeze([
          "단면 원의 공통 반지름을 ρ라 하고, 각 구의 중심에서 평면까지의 높이를 h₁₁, h₁₃, h₁₉라 둡니다. 직각삼각형에서 hᵣ²=r²−ρ²입니다.",
          "반지름 11과 13인 두 구의 중심 거리는 24입니다. 수평 거리 AB의 제곱이 560이므로 높이 차는 √(24²−560)=4입니다.",
          "높이 제곱의 차는 13²−11²=48입니다. 높이 차가 4이므로 높이의 합은 12, 두 높이는 4와 8입니다.",
          "ρ²=11²−4²=105이므로 h₁₉=16입니다. 두 중심의 거리는 11+19=30이고 높이 차는 12이므로 AC²=30²−12²=756입니다."
        ]),
        en: Object.freeze([
          "Let ρ be the common cross-section radius and hᵣ the height of a sphere center of radius r above the plane. A right triangle gives hᵣ²=r²−ρ².",
          "The centers of the radius-11 and radius-13 spheres are 24 apart. Since AB²=560, their height difference is √(24²−560)=4.",
          "The difference of the squared heights is 13²−11²=48. Dividing by their difference of 4 gives a sum of 12, so the heights are 4 and 8.",
          "Now ρ²=11²−4²=105, giving h₁₉=16. The centers are 11+19=30 apart and the height difference is 12. Thus AC²=30²−12²=756."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|11": Object.freeze({
      year: 2022, form: "I", question: 11, answer: "150",
      domainByLocale: Object.freeze({ "zh-Hans": "平行四边形与切圆", ko: "평행사변형과 접하는 원", en: "Parallelograms and tangent circles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆幂", "切线段", "余弦定理与面积"]), ko: Object.freeze(["점의 거듭제곱", "접선 길이", "코사인 법칙과 넓이"]), en: Object.freeze(["power of a point", "tangent lengths", "law of cosines and area"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "用切线长的平方等于割线两段长度的积。从 A、C 引出的切线长分别是 √(3·12)=6 和 √(16·25)=20，且 AC=28。",
          "设 AB=x。从 B 引出的两条切线段都长 x−6。因此 BC=x−6+20=x+14。",
          "设 ∠BAD=2θ。半径为 6tan θ。两条平行切线 AD、BC 之间的距离是 x sin 2θ，也等于直径。化简得 x cos²θ=6。",
          "由 cos ∠ABC=1−12/x，代入余弦定理得 28²=14²+24(x+14)。所以 x=21/2、BC=49/2。",
          "由 cos²θ=4/7 得 sin 2θ=4√3/7。面积为 (21/2)(49/2)(4√3/7)=147√3，因此 147+3=150。"
        ]),
        ko: Object.freeze([
          "한 점에서 그은 접선과 할선의 길이 관계를 씁니다. A에서 접점까지는 √(3·12)=6, C에서 접점까지는 √(16·25)=20입니다. AC=28입니다.",
          "AB=x라 두면 B에서 각 접점까지는 x−6으로 같습니다. 따라서 BC=x−6+20=x+14입니다.",
          "∠BAD=2θ라 하면 반지름은 6tan θ입니다. 평행한 두 접선 AD와 BC 사이의 거리는 x sin 2θ이자 지름입니다. x sin 2θ=12tan θ에서 x cos²θ=6입니다.",
          "삼각형 ABC에서 cos ∠ABC=1−12/x입니다. 코사인 법칙에 대입하면 28²=14²+24(x+14)이므로 x=21/2, BC=49/2입니다.",
          "cos²θ=4/7이므로 sin 2θ=4√3/7입니다. 넓이는 (21/2)(49/2)(4√3/7)=147√3이고 147+3=150입니다."
        ]),
        en: Object.freeze([
          "Apply the tangent–secant relation. The tangent lengths from A and C are √(3·12)=6 and √(16·25)=20. Also AC=28.",
          "Put AB=x. Both tangents from B have length x−6. Then BC=x−6+20=x+14.",
          "Write ∠BAD=2θ. The radius is 6tan θ. The distance between parallel tangents AD and BC is x sin 2θ and equals the diameter. So x cos²θ=6.",
          "Now cos ∠ABC=1−12/x. The cosine rule gives 28²=14²+24(x+14), so x=21/2 and BC=49/2.",
          "From cos²θ=4/7, obtain sin 2θ=4√3/7. The area is (21/2)(49/2)(4√3/7)=147√3, giving 147+3=150."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|12": Object.freeze({
      year: 2022, form: "I", question: 12, answer: "245",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数与范德蒙德恒等式", ko: "조합론과 반데르몬드 항등식", en: "Combinatorics and Vandermonde's identity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["双重计数", "二项式恒等式", "最简比值"]), ko: Object.freeze(["이중계산", "이항계수 항등식", "기약비"]), en: Object.freeze(["double counting", "binomial identities", "reduced ratios"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "先选一个一定同时属于 A、B 的元素。若两个集合都含 k 个元素，就从剩余 n−1 个元素中为 A、B 各选 k−1 个。",
          "把各个 k 的结果相加。利用组合数的对称性，这相当于从两组各 n−1 个物件中共选 n−1 个。公共元素有 n 种选择，所以 Sₙ=n·C(2n−2,n−1)。",
          "代入 n=2022 和 n=2021，约去阶乘的公共因子，得 2·2022·4041/2021²。因为 4041=2·2021−1，分子和分母互质。",
          "分子除以 1000 的余数是 804，分母的余数是 441。两数相加得 1245，所求余数为 245。"
        ]),
        ko: Object.freeze([
          "교집합의 원소 하나를 먼저 고릅니다. 그 원소를 반드시 넣고 A와 B를 각각 k개로 만들려면, 나머지 n−1개 중 k−1개씩 두 번 고릅니다.",
          "원소마다 같은 방법을 적용합니다. 두 번 고르는 경우의 수의 합은, 크기가 같은 두 묶음에서 전체 n−1개를 고르는 방법과 같습니다. 따라서 Sₙ=n·C(2n−2,n−1)입니다.",
          "n=2022와 n=2021을 넣고 공통 인수를 약분하면 2·2022·4041/2021²입니다. 4041=2·2021−1이므로 분자와 분모가 서로소입니다.",
          "분자의 1000에 대한 나머지는 2·22·41을 나눈 804이고, 분모의 나머지는 21²=441입니다. 합 1245의 나머지는 245입니다."
        ]),
        en: Object.freeze([
          "Choose one element to be in both sets. For sets of size k, include that element and choose the other k−1 from the remaining n−1 independently for A and B.",
          "Sum over k. By symmetry of binomial coefficients, this counts ways to select n−1 objects from two groups of n−1. There are n common-element choices, so Sₙ=n·C(2n−2,n−1).",
          "Substitute n=2022 and 2021 and cancel factorials. The ratio is 2·2022·4041/2021². Since 4041=2·2021−1, the numerator and denominator are coprime.",
          "Modulo 1000 the numerator leaves 804 and the denominator leaves 441. Their sum 1245 leaves remainder 245."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|13": Object.freeze({
      year: 2022, form: "I", question: 13, answer: "392",
      domainByLocale: Object.freeze({ "zh-Hans": "循环小数与约分", ko: "순환소수와 기약분수", en: "Repeating decimals and reduced fractions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["分母因数分类", "互素条件", "欧拉函数"]), ko: Object.freeze(["분모 약수 분류", "서로소 조건", "오일러 파이 함수"]), en: Object.freeze(["denominator-divisor cases", "coprimality", "Euler's totient function"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "四位循环节 k 表示 k/9999。约成最简分数后，分母 D 是 9999=3²·11·101 的因数，分子 m 满足 m≤D 且与 D 互质。",
          "按 3、11、101 中哪些质数整除 m 来分类。每类取与 m 互质的最大分母 D，这样能计入该类所有满足条件的分子。",
          "若三个质数都不整除 m，有 6000 个。若只有 3 整除 m，取 D=1111，有 334 个。若只有 11 整除 m，取 D=909，有 55 个。",
          "若 m 是 33 的倍数但不是 101 的倍数，取 D=101，只能是 33、66、99。若 m 是 101 的倍数，则 D≤99<m。总数为 6392，除以 1000 的余数为 392。"
        ]),
        ko: Object.freeze([
          "네 자리 순환마디가 k인 순환소수는 k/9999입니다. 기약분수의 분모 D는 9999=3²·11·101의 약수이고, 분자 m은 m≤D, gcd(m,D)=1을 만족합니다.",
          "m의 소인수에 3, 11, 101 중 무엇이 들어 있는지 분류합니다. m과 서로소인 가장 큰 D를 써야 한 분류에서 가능한 분자를 빠짐없이 셀 수 있습니다.",
          "세 소인수로 모두 나누어떨어지지 않으면 6000개입니다. 셋 중 3으로만 나누어떨어지면 D=1111에서 334개, 11로만 나누어떨어지면 D=909에서 55개입니다.",
          "33의 배수이면서 101의 배수가 아니면 D=101에서 33, 66, 99입니다. 101의 배수는 D≤99라 불가능합니다. 6392를 1000으로 나눈 나머지는 392입니다."
        ]),
        en: Object.freeze([
          "A four-digit repeating block k gives k/9999. In lowest terms the denominator D divides 9999=3²·11·101, with numerator m≤D and gcd(m,D)=1.",
          "Group m by which of 3, 11 and 101 divide it. In each group, use the largest divisor D that shares none of those factors, to include every valid numerator.",
          "If none of the three primes divide m, there are 6000 choices. If only 3 divides m, D=1111 gives 334 choices. If only 11 divides m, D=909 gives 55.",
          "If 33 divides m and 101 does not, D=101 allows 33, 66, 99. If 101 divides m, D≤99 and m≥101, which is impossible. The count is 6392, with remainder 392."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|14": Object.freeze({
      year: 2022, form: "I", question: 14, answer: "459",
      domainByLocale: Object.freeze({ "zh-Hans": "三角形与分割线", ko: "삼각형과 둘레 이등분선", en: "Triangles and perimeter-bisecting lines" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["中位线", "角平分线的方向", "丢番图方程"]), ko: Object.freeze(["중점 연결선", "각의 이등분선 방향", "디오판토스 방정식"]), en: Object.freeze(["midsegments", "angle-bisector directions", "Diophantine equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "从 M 朝 A 沿边走半个周长到 E。若 E 在 CA 上，则 CE=(CA−CB)/2。若 E 在 CB 上，则 CE=(CB−CA)/2。",
          "设 u、v 为从 C 指向 A、B 的单位向量。从 M 到 E 的位移是 −min(CA,CB)(u+v)/2，所以 ME 平行于 ∠C 的角平分线。同理，从 N 出发的分线平行于 ∠B 的角平分线。",
          "两条角平分线所成的锐角为 90°−A/2=30°，所以 A=120°。设 p=CA+AB，由余弦定理可得 CA·AB=p²−219²。",
          "设两边长之差为 k，则 k²=4·219²−3p²。先取模 3 得 3|k，再取模 9 得 3|p。令 p=3r、k=3m。",
          "在 74≤r≤84 中，比较模 5 和模 7 的平方余数，只剩 r=77 或 80。77 对应的 3529 不是平方数，所以 r=80，周长为 219+240=459。"
        ]),
        ko: Object.freeze([
          "M에서 A를 지나 둘레의 절반만큼 걸어 E에 도착합니다. E가 CA 위에 있으면 CE=(CA−CB)/2이고, BC 위에 있으면 CE=(CB−CA)/2입니다.",
          "C에서 A와 B로 향하는 단위벡터를 u,v라 둡니다. ME의 변위는 −min(CA,CB)(u+v)/2이므로 ME는 ∠C의 이등분선과 평행합니다. N에서도 같은 관계가 성립합니다.",
          "두 이등분선이 이루는 작은 각은 90°−A/2=30°입니다. 따라서 A=120°입니다. p=CA+AB라 두면 코사인 법칙에서 CA·AB=p²−219²입니다.",
          "두 변의 차를 k라 두면 k²=4·219²−3p²입니다. 3으로 나눈 나머지에서 3|k이고, 그 뒤 9로 나눈 나머지에서 3|p입니다. p=3r, k=3m으로 둡니다.",
          "판서의 범위 74≤r≤84에서 5와 7로 나눈 제곱수의 나머지를 대조하면 r=77,80만 남습니다. 3529는 제곱수가 아니므로 r=80이고, 둘레는 219+240=459입니다."
        ]),
        en: Object.freeze([
          "Walk from M toward A and stop at E after half the perimeter. If E is on CA, CE=(CA−CB)/2. If E is on CB, CE=(CB−CA)/2.",
          "Let u and v be unit vectors from C toward A and B. The displacement ME is −min(CA,CB)(u+v)/2, so ME is parallel to the bisector of C. The same argument at N gives the bisector of B.",
          "The acute angle between these bisectors is 90°−A/2=30°, so A=120°. Let p=CA+AB. The cosine rule then gives CA·AB=p²−219².",
          "Let k be the side difference. Then k²=4·219²−3p². Modulo 3 this gives 3|k, then modulo 9 gives 3|p. Put p=3r and k=3m.",
          "Among 74≤r≤84, the square residues modulo 5 and 7 leave r=77 or 80. The first gives 3529, which is not a square. Thus r=80 and the perimeter is 219+240=459."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2022|I|15": Object.freeze({
      year: 2022, form: "I", question: 15, answer: "33",
      domainByLocale: Object.freeze({ "zh-Hans": "三角代换与根式方程", ko: "삼각치환과 근호 방정식", en: "Trigonometric substitutions and radical equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["半角代换", "和角公式", "余弦倍角公式"]), ko: Object.freeze(["제곱근과 사인 치환", "덧셈 정리", "배각 공식"]), en: Object.freeze(["sine substitutions", "angle-addition formulas", "double-angle identities"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "根号内为非负，且 x、y、z 为正数，所以 x、y、z 都不超过 2。令 x=2sin²α、y=2sin²β、z=2sin²γ，其中三个角都大于 0° 且不超过 90°。",
          "例如 √(2x−xy)=2sin α cos β。把两个根式相加得到 2sin(α+β)。其余两个等式也这样化简。",
          "三对角的和分别为 30° 或 150°、45° 或 135°、60° 或 120°。把含 α 的两个和相加，减去余下的一对，再除以 2 得 α。核对三个角的范围，只剩两组。",
          "由 1−x=cos 2α，第一组的乘积为 cos45°·cos15°·sin15°=√2/8。第二组只改变符号。平方后得到最简分数 1/32，所以 m+n=33。"
        ]),
        ko: Object.freeze([
          "근호 안이 음이 아니고 x,y,z>0이므로 x,y,z≤2입니다. x=2sin²α, y=2sin²β, z=2sin²γ로 두고 세 각을 0°와 90° 사이에서 잡습니다.",
          "예를 들어 √(2x−xy)=2sin α cos β입니다. 두 근호를 더하면 2sin(α+β)가 됩니다. 나머지 두 식도 같은 방식으로 바꿉니다.",
          "짝별 합은 30° 또는 150°, 45° 또는 135°, 60° 또는 120°입니다. α는 (α+β)와 (γ+α)를 더하고 (β+γ)를 뺀 값의 절반입니다. 각의 범위를 확인하면 두 조합이 남습니다.",
          "1−x=cos 2α를 쓰면 첫 곱은 cos45°·cos15°·sin15°=√2/8입니다. 다른 곱은 부호만 바뀝니다. 제곱은 기약분수 1/32이므로 분자와 분모의 합은 33입니다."
        ]),
        en: Object.freeze([
          "Nonnegative radicands and positive x,y,z give x,y,z≤2. Substitute x=2sin²α, y=2sin²β and z=2sin²γ, taking the angles greater than 0° and at most 90°.",
          "For example, √(2x−xy)=2sin α cos β. Adding the two radicals gives 2sin(α+β). Do the same for the other two equations.",
          "The pair sums are 30° or 150°, 45° or 135°, and 60° or 120°. Recover α by adding its two pair sums and subtracting the other, then halving. Check all three angle bounds to get the two triples.",
          "Since 1−x=cos 2α, the first product is cos45°·cos15°·sin15°=√2/8. The second has the opposite sign. Squaring gives 1/32 in lowest terms, so m+n=33."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-11" })
    }),
    "2025|II|1": Object.freeze({
      year: 2025, form: "II", question: 1, answer: "468",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何", ko: "좌표기하", en: "Coordinate geometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["距离公式", "三角形面积"]), ko: Object.freeze(["거리 공식", "삼각형의 넓이"]), en: Object.freeze(["distance formula", "triangle area"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把直线当作数轴，令 A 为 0。根据各段距离，B、C、D、E、F 的坐标依次为 18、26、40、57、73，所以底边 BE 长 39。",
          "设 G=(x,y)，列出它到 C、D 的距离平方。两式相减消去 y²，得 14(2x−66)=700。",
          "解得 x=58。代回第一个距离等式得 y²=576，所以 y=24 或 −24。两个位置到直线的高都是 24。",
          "底边 39 乘高 24，再除以 2，得到三角形 BGE 的面积 468。"
        ]),
        ko: Object.freeze([
          "직선에 수직선을 놓고 A를 0으로 둡니다. 주어진 거리를 더하거나 빼면 B=18, C=26, D=40, E=57, F=73입니다. 따라서 밑변 BE의 길이는 39입니다.",
          "G=(x,y)라 두고 C와 D까지의 거리 제곱을 식으로 씁니다. 두 식을 빼면 y²이 없어지고 14(2x−66)=700이 남습니다.",
          "따라서 x=58입니다. 첫 번째 거리 식에 대입하면 y²=576이므로 y는 24 또는 −24입니다. 두 위치에서 직선까지의 높이는 같습니다.",
          "밑변 길이 39와 높이 24를 곱한 뒤 2로 나누면 삼각형 BGE의 넓이는 468입니다."
        ]),
        en: Object.freeze([
          "Put A at 0 on a number line. The given distances place B, C, D, E and F at 18, 26, 40, 57 and 73. The base BE has length 39.",
          "Write G=(x,y) and make equations for its squared distances from C and D. Subtracting cancels y² and leaves 14(2x−66)=700.",
          "Then x=58. Substituting into the first distance equation gives y²=576, so y is 24 or −24. Both points are at height 24 from the line.",
          "Multiply the base 39 by the height 24 and halve the product. The area of triangle BGE is 468."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|2": Object.freeze({
      year: 2025, form: "II", question: 2, answer: "49",
      domainByLocale: Object.freeze({ "zh-Hans": "整除与模运算", ko: "배수와 나머지", en: "Divisibility and modular arithmetic" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["同余", "因数枚举"]), ko: Object.freeze(["합동식", "약수 찾기"]), en: Object.freeze(["congruences", "divisor enumeration"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 d=n+2，所以 n 与 −2 除以 d 同余。各因数中的 n 可换为 −2，故乘积与 3×1×13=39 同余。",
          "因此 d 必须是 39 的因数。n 为正整数，故 d 至少为 3，只能取 3、13、39，对应 n=1、11、37。",
          "将三个正整数相加，得 1+11+37=49。"
        ]),
        ko: Object.freeze([
          "d=n+2라 두면 n≡−2 (mod d)입니다. 각 인수의 n을 −2로 바꾸어 계산하면 주어진 곱과 3×1×13=39를 d로 나눈 나머지가 같습니다.",
          "따라서 d는 39의 약수입니다. 양의 정수 n에서 d는 3 이상이므로 d=3,13,39이고, n=1,11,37입니다.",
          "세 양의 정수를 더하면 1+11+37=49입니다."
        ]),
        en: Object.freeze([
          "Let d=n+2, so n is congruent to −2 modulo d. Substitute −2 into the factors to see that the product is congruent to 3×1×13=39.",
          "Thus d must divide 39. As n is positive, d is at least 3, leaving d=3,13,39 and n=1,11,37.",
          "Add the three positive integers. Their sum is 1+11+37=49."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|3": Object.freeze({
      year: 2025, form: "II", question: 3, answer: "82",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합적 경우의 수", en: "Combinatorial counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["分类计数", "乘法原理"]), ko: Object.freeze(["경우 나누기", "곱의 법칙"]), en: Object.freeze(["casework", "multiplication principle"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "先确定四条共用边的颜色。一个小正方形若已有 j 条红色共用边，它的两条外边就需有 2−j 条红边。只有 j=1 时，两条外边有两种涂法。",
          "两条红色共用边可以相邻或相对。相邻有四种摆法，每种有 4 种外边涂法。相对有两种摆法，每种有 16 种外边涂法。",
          "红色共用边为零条或四条时各有一种涂法。红边为一条或三条时各有四种摆法，每种有四种外边涂法。加入两条红边的情况，共有 82 种。"
        ]),
        ko: Object.freeze([
          "가운데에서 만나는 네 변의 색부터 정합니다. 한 정사각형에서 공유하는 두 변 중 빨간 변이 j개이면, 바깥 두 변에는 빨간 변이 2−j개 필요합니다. j=1일 때만 바깥 변을 칠하는 방법이 두 가지입니다.",
          "빨간 공유 변이 두 개면 이웃하거나 마주 봅니다. 이웃하는 배치는 네 가지이고 바깥 변 선택은 각 4가지입니다. 마주 보는 배치는 두 가지이고 바깥 변 선택은 각 16가지입니다.",
          "빨간 공유 변이 0개 또는 4개면 각 한 가지입니다. 1개 또는 3개면 위치가 네 가지이고 각 위치의 바깥 변 선택이 4가지입니다. 두 개일 때의 수까지 합하면 82입니다."
        ]),
        en: Object.freeze([
          "Colour the four shared edges first. If a square has j red shared edges, its two boundary edges must contain 2−j reds. Only j=1 gives two ways to colour its boundary edges.",
          "Two red shared edges can be adjacent or opposite. Four adjacent placements allow 4 boundary choices each. Two opposite placements allow 16 each.",
          "Zero or four red shared edges give one colouring each. One or three red shared edges give four placements with four boundary choices each. Including the two-red cases gives 82."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|4": Object.freeze({
      year: 2025, form: "II", question: 4, answer: "106",
      domainByLocale: Object.freeze({ "zh-Hans": "对数与乘积", ko: "로그와 곱", en: "Logarithms and products" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["换底公式", "乘积裂项相消"]), ko: Object.freeze(["밑 변환 공식", "곱의 약분"]), en: Object.freeze(["change of base", "telescoping products"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "换底后把指数移到对数前面，上下的 log 5 相消。把 k²−1 和 k²−4 因式分解，得到三个分式的乘积。",
          "第一组中，每一项的分子与下一项的分母相消。另外两组中，每一项的分母与下一项的分子相消。",
          "留下的三个因数是 62/2=31、5/65=1/13、(log(64))/(log(4))=3。乘积 93/13 已是最简分数，所以分子与分母之和为 106。"
        ]),
        ko: Object.freeze([
          "로그의 밑을 바꾸고 지수를 앞으로 꺼내면 위아래의 log 5가 약분됩니다. k²−1과 k²−4를 인수분해하면 세 분수의 곱이 됩니다.",
          "첫 번째 분수에서는 앞 항의 분자와 다음 항의 분모가 약분됩니다. 다른 두 분수에서는 앞 항의 분모와 다음 항의 분자가 약분됩니다.",
          "끝에 남는 세 값은 62/2=31, 5/65=1/13, (log(64))/(log(4))=3입니다. 곱은 93/13으로 기약분수이므로 분자와 분모의 합은 106입니다."
        ]),
        en: Object.freeze([
          "Change the logarithm bases and bring down the exponents. The two factors of log 5 cancel. Factoring k²−1 and k²−4 leaves a product of three fractions.",
          "In the first product, each numerator cancels the next denominator. In the other two products, each denominator cancels the next numerator.",
          "The remaining factors are 62/2=31, 5/65=1/13 and (log(64))/(log(4))=3. Their product is 93/13 in lowest terms, giving 106."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|5": Object.freeze({
      year: 2025, form: "II", question: 5, answer: "336",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与角度", ko: "원과 각도", en: "Circles and angles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["中位三角形", "九点圆", "圆周角与圆弧"]), ko: Object.freeze(["중점삼각형", "구점원", "원주각과 호"]), en: Object.freeze(["medial triangle", "nine-point circle", "inscribed angles and arcs"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "D、E、F 是三边的中点。通过三点的圆是九点圆，因此三条高的垂足 G、H、J 也在圆上。",
          "连结中点所得的线段与原三角形的一边平行。因此圆周角 DFE 和 FDG 均为 36°，弧 DE 和弧 FG 都是其两倍，即 72°。",
          "垂足 H、J 也在以 BC 为直径的圆上，所以 DJ=DB、DH=DC。由等腰三角形得 ∠JDB=60°、∠HDC=108°。因此 ∠JDH=12°，弧 HJ 为 24°。",
          "把弧 DE、弧 HJ 的两倍和弧 FG 的三倍相加，得 72+2×24+3×72=336。"
        ]),
        ko: Object.freeze([
          "D, E, F는 세 변의 중점입니다. 이 세 점을 지나는 구점원 위에는 각 꼭짓점에서 내린 수선의 발 G, H, J도 놓입니다.",
          "중점을 이은 변은 원래 삼각형의 변과 평행합니다. 그 관계로 ∠DFE와 ∠FDG는 각각 36°입니다. 원주각의 두 배를 취하면 호 DE와 호 FG는 각각 72°입니다.",
          "두 수선의 발 H와 J는 지름 BC인 원에도 놓이므로 DJ=DB, DH=DC입니다. 이등변삼각형에서 ∠JDB=60°, ∠HDC=108°입니다. ∠JDH=12°이므로 호 HJ는 24°입니다.",
          "호 DE에 호 HJ의 두 배, 호 FG의 세 배를 더하면 72+2×24+3×72=336입니다."
        ]),
        en: Object.freeze([
          "D, E and F are the side midpoints. Their circle is the nine-point circle, so it also passes through the altitude feet G, H and J.",
          "The midsegments are parallel to the original sides. Therefore the inscribed angles DFE and FDG are each 36°. The arcs DE and FG are twice those angles, or 72° each.",
          "The altitude feet H and J also lie on the circle with diameter BC. So DJ=DB and DH=DC. The isosceles triangles give angles JDB=60° and HDC=108°. Hence JDH=12° and arc HJ measures 24°.",
          "Add arc DE, twice arc HJ and three times arc FG. The result is 72+2×24+3×72=336."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|6": Object.freeze({
      year: 2025, form: "II", question: 6, answer: "293",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与面积", ko: "좌표기하와 넓이", en: "Coordinate geometry and area" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["内切圆", "坐标设定", "三角形面积"]), ko: Object.freeze(["내접하는 원", "좌표 설정", "삼각형의 넓이"]), en: Object.freeze(["internally tangent circles", "coordinate setup", "triangle area"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把大圆圆心设为 O=(0,0)。由内切得 A=(9,0)、B=(15,0)、C=(−15,0)。AD 是竖直线，所以 D=(9,12)。长方形半宽 a 与半高 b 满足 a²+b²=36。",
          "三角形 DGF 的底为 2a，高为 12−b。三角形 CHG 的底为 2b，高为 24−a。由面积相等，得 a(12−b)=b(24−a)。",
          "两边约去 −ab，得 12a=24b，所以 a=2b。代入 a²+b²=36，得 5b²=36。",
          "长方形的面积是 (2a)(2b)=8b²=288/5。分数已最简，分子与分母之和为 293。"
        ]),
        ko: Object.freeze([
          "큰 원의 중심을 O=(0,0)에 둡니다. 내접하므로 A=(9,0), B=(15,0), C=(−15,0)입니다. AD가 수직이고 D가 큰 원 위에 있으므로 D=(9,12)입니다. 직사각형의 반너비 a와 반높이 b는 a²+b²=36을 만족합니다.",
          "삼각형 DGF의 밑변은 2a, 높이는 12−b입니다. 삼각형 CHG의 밑변은 2b, 높이는 24−a입니다. 두 넓이가 같으므로 a(12−b)=b(24−a)입니다.",
          "양변의 −ab가 약분되어 12a=24b, 즉 a=2b입니다. a²+b²=36에 대입하면 5b²=36입니다.",
          "직사각형의 넓이는 (2a)(2b)=8b²=288/5입니다. 이 분수는 기약분수이므로 두 수의 합은 293입니다."
        ]),
        en: Object.freeze([
          "Put the large centre at O=(0,0). Internal tangency gives A=(9,0), B=(15,0), C=(−15,0). The vertical line AD meets the circle at D=(9,12). The rectangle’s half-width a and half-height b satisfy a²+b²=36.",
          "DGF has base 2a and height 12−b. CHG has base 2b and height 24−a. Equating their areas gives a(12−b)=b(24−a).",
          "Cancel the −ab terms to get 12a=24b, hence a=2b. Substituting into a²+b²=36 gives 5b²=36.",
          "The rectangle’s area is (2a)(2b)=8b²=288/5 in lowest terms. The numerator and denominator add to 293."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|7": Object.freeze({
      year: 2025, form: "II", question: 7, answer: "237",
      domainByLocale: Object.freeze({ "zh-Hans": "集合与概率", ko: "집합과 확률", en: "Sets and probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["最小公倍数", "容斥原理", "子集计数"]), ko: Object.freeze(["최소공배수", "포함·배제", "부분집합 세기"]), en: Object.freeze(["least common multiple", "inclusion-exclusion", "subset counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "2025=3⁴×5²。3 的指数有五种，5 的指数有三种，所以共有 15 个因数和 2¹⁵ 个子集。",
          "最小公倍数要达到 2025，子集必须至少有一个 81 的倍数和一个 25 的倍数。同一个因数也可以同时符合两项条件。",
          "没有 81 的倍数时只能从 12 个因数中选，没有 25 的倍数时只能从 10 个因数中选。两类倍数都没有的子集从 8 个中选，前面减了两次，要加回一次。",
          "把符合条件的个数和总数同时除以 2⁸，概率化为最简分数 109/128。分子加分母是 237。"
        ]),
        ko: Object.freeze([
          "2025=3⁴×5²입니다. 3의 지수는 다섯 가지, 5의 지수는 세 가지이므로 약수는 15개이고 부분집합은 2¹⁵개입니다.",
          "최소공배수가 2025이려면 81의 배수가 하나 이상, 25의 배수가 하나 이상 들어가야 합니다. 같은 약수가 두 조건을 모두 만족할 수도 있습니다.",
          "81의 배수가 없는 부분집합은 약수 12개에서 고릅니다. 25의 배수가 없는 것은 10개에서 고릅니다. 둘 다 없는 8개에서 고른 부분집합은 두 번 빠져 있으므로 한 번 더합니다.",
          "유리한 경우의 수와 전체를 2⁸로 나누면 확률은 109/128입니다. 기약분수의 분자와 분모를 더하면 237입니다."
        ]),
        en: Object.freeze([
          "Since 2025=3⁴×5², a divisor has five possible exponents of 3 and three of 5. Thus there are 15 divisors and 2¹⁵ subsets.",
          "The LCM reaches 2025 if the subset includes a multiple of 81 and a multiple of 25. One divisor may satisfy both requirements.",
          "A subset missing all multiples of 81 uses only 12 divisors. One missing all multiples of 25 uses 10. Add back subsets from the 8 divisors outside both groups, since they were subtracted twice.",
          "Divide the valid count and the total by 2⁸. The reduced probability is 109/128, and its numerator plus denominator is 237."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|8": Object.freeze({
      year: 2025, form: "II", question: 8, answer: "610",
      domainByLocale: Object.freeze({ "zh-Hans": "数感与最优化", ko: "수 감각과 최적화", en: "Number sense and optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["贪心算法", "钱币的最优组合", "按余数分类"]), ko: Object.freeze(["그리디 알고리즘", "최적 조합", "나머지 분류"]), en: Object.freeze(["greedy algorithm", "optimal coin combinations", "residue casework"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设 q 为最多可用的 25 分硬币数。最优方案至多用九枚 1 分、四枚 10 分硬币，两类合计最多 49 分。因此只需比较用 q 枚或 q−1 枚 25 分硬币。",
          "少用一枚 25 分硬币时，余数从 r 变成 r+25。个位至多为 4 时，增加两枚 10 分和五枚 1 分，总数多 6 枚。个位至少为 5 时，增加三枚 10 分、少用五枚 1 分，总数少 3 枚。",
          "所以余数为 5–9 或 15–19 时，贪心法可能失败。必须原本有 25 分硬币可减，故还需 N≥25。",
          "这十种余数各出现 40 次。去掉其中小于 25 的十个数，失败有 390 个，成功有 1000−390=610 个。"
        ]),
        ko: Object.freeze([
          "25센트 동전을 최대 q개 쓸 수 있다고 둡니다. 최소 동전 구성에는 1센트가 9개 이하, 10센트가 4개 이하입니다. 이 둘의 합은 최대 49센트이므로, 25센트 동전은 q개 또는 q−1개만 비교하면 됩니다.",
          "25센트 한 개를 빼면 남은 금액은 r에서 r+25로 바뀝니다. r의 일의 자리가 4 이하면 10센트 2개와 1센트 5개가 늘어 총 6개가 늘고, 5 이상이면 10센트 3개가 늘고 1센트 5개가 줄어 총 3개가 줄어듭니다.",
          "큰 동전부터 고르는 방법이 실패하는 나머지는 5–9와 15–19입니다. 25센트 동전을 한 개 이상 넣을 수 있어야 이 대안을 쓸 수 있으므로 N은 25 이상이어야 합니다.",
          "해당 나머지는 각각 40번 나타납니다. 그중 25 미만인 10개를 빼면 실패가 390개이므로 성공은 1000−390=610개입니다."
        ]),
        en: Object.freeze([
          "Let q be the largest possible number of quarters. An optimal collection has at most nine pennies and four dimes, worth at most 49 cents. It therefore uses q quarters or one fewer.",
          "Removing a quarter replaces the remainder r by r+25. A units digit at most 4 adds two dimes and five pennies, for six extra coins overall. A digit at least 5 adds three dimes but removes five pennies, saving three coins.",
          "Greedy fails at remainders 5–9 and 15–19, provided there is a quarter to remove. The alternative applies only for N≥25.",
          "The ten remainder classes contribute 40 values each. Removing the ten values below 25 leaves 390 failures and 1000−390=610 successes."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|9": Object.freeze({
      year: 2025, form: "II", question: 9, answer: "149",
      domainByLocale: Object.freeze({ "zh-Hans": "三角函数", ko: "삼각함수", en: "Trigonometric functions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["复合函数零点", "周期与图像相切", "导数"]), ko: Object.freeze(["합성함수의 영점", "주기와 접선", "도함수"]), en: Object.freeze(["zeros of a composite function", "periodicity and tangency", "derivative"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "外层正弦的角是 π 的整数倍时才取零。因此 sin(5x)=k/7，其中 k 是 −7 到 7 的整数。内层正弦共经过五个周期。",
          "k=0 时去掉两端，有 9 个解。十二个非零且不取极值的高度，每周期各有两个解，共 120 个。两个极值高度再给出 10 个。",
          "在最高点或最低点附近，内层的变化量为 1−cos(5h)，其大小不超过 h² 的常数倍，所以外层在该零点的切线水平。其余零点处，内层曲线以非零斜率穿过该高度。",
          "零点有 139 个，水平相切点有 10 个，相加得 149。"
        ]),
        ko: Object.freeze([
          "바깥 사인 함수의 값이 0이려면 각이 π의 정수배여야 합니다. 따라서 sin(5x)=k/7이며 k는 −7부터 7까지의 정수입니다. 5x는 다섯 주기를 지납니다.",
          "k=0에서는 양끝을 빼면 9개입니다. k=±1부터 ±6까지는 높이마다 한 주기에 두 점이라 120개입니다. k=±7에서는 한 주기에 꼭대기와 바닥이 한 번씩 나타나 10개입니다.",
          "바깥 사인 값은 각 영점 근처에서 안쪽 함수의 변화에 따라 움직입니다. 꼭대기와 바닥의 변화는 1−cos(5h)로 h²의 상수배 이하이므로 접선이 수평입니다. 그 밖의 점에서는 안쪽 값이 높이를 가로지릅니다.",
          "영점이 139개이고 수평으로 닿는 점이 10개이므로 합은 149입니다."
        ]),
        en: Object.freeze([
          "The outer sine is zero when its angle is an integer multiple of π. Thus sin(5x)=k/7 for an integer k from −7 to 7. The inner sine runs through five periods.",
          "At k=0 there are 9 points after excluding the endpoints. Each of the twelve interior nonzero levels has two points per period, giving 120. The maximum and minimum levels give 10 more.",
          "Near a maximum or minimum, the inner change is 1−cos(5h), bounded by a constant times h². The outer sine therefore has horizontal tangent there. At every other zero the inner curve crosses its level with nonzero slope.",
          "There are 139 zeros and 10 horizontal tangencies. Their sum is 149."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|10": Object.freeze({
      year: 2025, form: "II", question: 10, answer: "907",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합적 경우의 수", en: "Combinatorial counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["连续区块", "组合计数", "分类求和"]), ko: Object.freeze(["연속 블록", "조합 계산", "경우별 합"]), en: Object.freeze(["consecutive blocks", "combinatorial counting", "case summation"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "若三个相邻座位都有人，中间的人就有两个邻座。因此连续占用的座位块长为 1 或 2，八个人形成四到八块。",
          "若有 m 块，则双人块有 8−m 个。先选哪些块是双人块。八把空椅子分出九个空档，选其中 m 个，从左到右各放一块。",
          "把块型选法 C(m,8−m) 与空档选法 C(9,m) 相乘。将 m 从 4 到 8 的五个乘积相加，得 2907。",
          "2907 除以 1000 的余数是 907。"
        ]),
        ko: Object.freeze([
          "세 의자가 연속으로 차면 가운데 사람이 두 사람과 이웃합니다. 따라서 차 있는 의자의 묶음은 길이가 1 또는 2입니다. 여덟 명을 나누므로 묶음 수 m은 4 이상 8 이하입니다.",
          "두 자리 묶음은 8−m개입니다. 먼저 m개 중 두 자리 묶음을 고릅니다. 빈 의자 여덟 개가 만드는 아홉 칸 중 m개를 골라 왼쪽부터 묶음을 하나씩 놓습니다.",
          "묶음 종류의 선택 수 C(m,8−m)과 위치 선택 수 C(9,m)을 곱합니다. m이 4부터 8까지일 때의 다섯 곱을 더하면 2907입니다.",
          "2907을 1000으로 나눈 나머지는 907입니다."
        ]),
        en: Object.freeze([
          "Three occupied chairs in a row would give the middle person two neighbours. So occupied runs have length 1 or 2, making between four and eight blocks.",
          "With m blocks there are 8−m pairs. Choose which blocks are pairs. Choose m of the nine gaps around eight empty chairs, then put the blocks in those gaps from left to right.",
          "Multiply C(m,8−m) choices of block types by C(9,m) choices of gaps. Adding the five products for m=4 through 8 gives 2907.",
          "The remainder of 2907 upon division by 1000 is 907."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|11": Object.freeze({
      year: 2025, form: "II", question: 11, answer: "113",
      domainByLocale: Object.freeze({ "zh-Hans": "图论与组合", ko: "그래프와 조합", en: "Graph theory and combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["正多边形弦长", "最大公约数", "完美匹配"]), ko: Object.freeze(["정다각형의 현 길이", "최대공약수", "완전 매칭"]), en: Object.freeze(["regular-polygon chord lengths", "greatest common divisor", "perfect matchings"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "等长的弦在正多边形上跨过相同的较短步数 k。把每个顶点与顺时针或逆时针相距 k 步的顶点相连。",
          "当 k<12 时，设 d=gcd(24,k)，就有 d 个长度为 24÷d 的环。偶数环可以交替选边，从第一个顶点出发有两种选法。",
          "奇数环无法把所有顶点配成对。k=8 时各环都是三角形。k=12 时，每个顶点只能和正对面的顶点配对。",
          "如果有 d 个偶数环，每个环可独立选择，共有 2ᵈ 种。把表中的七项相加，得到 113 种。"
        ]),
        ko: Object.freeze([
          "같은 길이의 현은 꼭짓점 사이의 짧은 쪽 간격 k가 같습니다. 각 꼭짓점을 시계 방향 또는 반시계 방향으로 k칸 떨어진 점과 잇습니다.",
          "k<12일 때 d=gcd(24,k)라 두면 길이 24÷d인 순환이 d개 생깁니다. 짝수 순환에서는 변을 하나씩 건너뛰어 고르는 방법이 두 가지입니다.",
          "홀수 순환은 모든 꼭짓점을 짝지을 수 없습니다. k=8이면 길이 3인 순환이 생깁니다. k=12에서는 각 점이 맞은편 점과만 이어집니다.",
          "짝수 순환이 d개일 때 순환마다 독립적으로 고르므로 2ᵈ가지입니다. 표의 일곱 경우를 합하면 113가지입니다."
        ]),
        en: Object.freeze([
          "Equal chords have the same shorter step k around the polygon. Join each vertex to the vertices k steps away clockwise and anticlockwise.",
          "For k<12, let d=gcd(24,k). There are d cycles of length 24÷d. On an even cycle, alternate edges. Either of the two edges at the first vertex starts a complete pairing.",
          "An odd cycle cannot pair every vertex. For k=8 the cycles are triangles. For k=12 each vertex has only its opposite vertex as a partner.",
          "With d even-length cycles, each choice is independent, giving 2ᵈ ways. Adding the seven entries in the table gives 113."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|12": Object.freeze({
      year: 2025, form: "II", question: 12, answer: "19",
      domainByLocale: Object.freeze({ "zh-Hans": "几何与代数", ko: "기하와 대수", en: "Geometry and algebra" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["三角形面积", "余弦定理", "递推关系"]), ko: Object.freeze(["삼각형의 넓이", "코사인 법칙", "반복 관계"]), en: Object.freeze(["triangle area", "law of cosines", "recurrence pattern"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设公共角为 θ，A₁ 到 Aᵢ 的距离为 rᵢ。因为 sin θ=5/13，且各三角形面积都是 1，所以 rᵢrᵢ₊₁=26/5。",
          "相邻两项的乘积固定，所以长度 a、b 交替出现。第一条边长是 a，最后一条边长是 b，且 ab=26/5。",
          "由余弦定理，九条外边的长度都是 s。设 u=a+b，则 s²=u²−20，周长条件给出 9s+u=20。",
          "把 9s=20−u 两边平方并整理，得到 4u²+2u−101=0。正根为 (9√5−1)/4，因此所求和为 19。"
        ]),
        ko: Object.freeze([
          "공통각을 θ, A₁에서 각 꼭짓점까지의 거리를 rᵢ라 합니다. sin θ=5/13이고 삼각형 넓이가 모두 1이므로 rᵢrᵢ₊₁=26/5입니다.",
          "이웃한 두 길이의 곱이 일정하므로 길이는 a, b가 번갈아 나옵니다. 첫 변은 a, 끝 변은 b이며 ab=26/5입니다.",
          "코사인 법칙을 쓰면 바깥쪽 아홉 변은 모두 길이 s입니다. u=a+b라 하면 s²=u²−20이고, 둘레는 9s+u=20입니다.",
          "9s=20−u를 제곱해 정리하면 4u²+2u−101=0입니다. 양의 해 (9√5−1)/4를 쓰면 구하는 합은 19입니다."
        ]),
        en: Object.freeze([
          "Let θ be the common angle and rᵢ the distance from A₁ to Aᵢ. Since sin θ=5/13 and every triangle has area 1, each product rᵢrᵢ₊₁ equals 26/5.",
          "Consecutive products are equal, so the lengths alternate a, b. The first side has length a and the last has length b, with ab=26/5.",
          "The cosine rule gives the same length s for all nine outer edges. Set u=a+b. Then s²=u²−20, and the perimeter gives 9s+u=20.",
          "Square 9s=20−u and simplify to 4u²+2u−101=0. The positive root is (9√5−1)/4, giving the requested sum 19."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|13": Object.freeze({
      year: 2025, form: "II", question: 13, answer: "248",
      domainByLocale: Object.freeze({ "zh-Hans": "递推与模运算", ko: "점화식과 나머지", en: "Recurrences and modular arithmetic" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["变量代换", "既约分数", "中国剩余定理"]), ko: Object.freeze(["치환", "기약분수", "중국인의 나머지 정리"]), en: Object.freeze(["substitution", "reduced fractions", "Chinese remainder theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令 yₖ=(2xₖ−1)/(xₖ+1)，于是 yₖ−1=(xₖ−2)/(xₖ+1)。代入原递推式并约分，得到 yₖ₊₁=yₖ(yₖ−1)，且 y₁=13/12。",
          "把 yₖ 写成 cₖ/dₖ。分母每次平方，分子变为 cₖ(cₖ−dₖ)。由于 dₖ 是 12 的幂且 c₁=13，分子与分母始终互质。",
          "还原得到 xₖ=(d+c)/(2d−c)。公因数必须整除 3d 和 3c，而 3 不能整除 d+c。因此该分数已是最简分数，且 m+n=3d。",
          "d 是 12 的 2²⁰²⁴ 次幂，所以是 8 的倍数。因为 2²⁰≡1 (mod 25)，指数除以 25 余 16，且指数是 4 的倍数。因此指数除以 100 余 16。",
          "由 12¹⁰⁰≡1 (mod 125)，可用 12¹⁶ 除以 125 的余数 41。416 同时满足两个余数条件，故 3×416 除以 1000 余 248。"
        ]),
        ko: Object.freeze([
          "yₖ=(2xₖ−1)/(xₖ+1)로 바꾸면 yₖ−1=(xₖ−2)/(xₖ+1)입니다. 원래 점화식에 대입해 약분하면 yₖ₊₁=yₖ(yₖ−1)이고 y₁=13/12입니다.",
          "yₖ=cₖ/dₖ로 쓰면 분모는 매번 제곱되고 분자는 cₖ(cₖ−dₖ)입니다. dₖ는 12의 거듭제곱이고 c₁=13이므로 두 수는 계속 서로소입니다.",
          "xₖ=(d+c)/(2d−c)로 돌아갑니다. 공약수는 3d와 3c를 모두 나눠야 합니다. 3이 d+c를 나누지 않으므로 기약분수이고, 분자와 분모의 합은 3d입니다.",
          "d는 12를 2²⁰²⁴제곱한 수이므로 8의 배수입니다. 2²⁰을 25로 나누면 나머지가 1이고 2²⁰24는 4의 배수여서, 지수를 100으로 나눈 나머지는 16입니다.",
          "12¹⁰⁰을 125로 나누면 나머지가 1이므로 12¹⁶의 나머지 41을 씁니다. 8의 배수인 416이 두 조건을 만족합니다. 3×416을 1000으로 나눈 나머지는 248입니다."
        ]),
        en: Object.freeze([
          "Set yₖ=(2xₖ−1)/(xₖ+1), so yₖ−1=(xₖ−2)/(xₖ+1). The original recurrence gives yₖ₊₁=yₖ(yₖ−1), with y₁=13/12.",
          "Write yₖ=cₖ/dₖ. The denominator squares and the numerator becomes cₖ(cₖ−dₖ). Since dₖ is a power of 12 and c₁=13, the terms stay coprime.",
          "Invert the substitution: xₖ=(d+c)/(2d−c). A common divisor divides 3d and 3c. As 3 does not divide d+c, the fraction is reduced and m+n=3d.",
          "The number d is 12 raised to 2²⁰²⁴, so it is divisible by 8. Its exponent is 16 modulo 25 because 2²⁰≡1 (mod 25), and it is divisible by 4. Thus the exponent is 16 modulo 100.",
          "Since 12¹⁰⁰≡1 (mod 125), use 12¹⁶≡41 (mod 125). The number 416 fits both remainders. Then 3×416 leaves 248 modulo 1000."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|14": Object.freeze({
      year: 2025, form: "II", question: 14, answer: "104",
      domainByLocale: Object.freeze({ "zh-Hans": "几何与三角函数", ko: "기하와 삼각함수", en: "Geometry and trigonometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["等边三角形", "三角恒等式", "面积分割"]), ko: Object.freeze(["정삼각형", "삼각함수 항등식", "넓이 분할"]), en: Object.freeze(["equilateral triangle", "trigonometric identities", "area decomposition"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "AK=AL=KL=14，所以 AKL 是等边三角形。设 α=∠BAK、β=∠LAC，由两个等腰三角形可得 AB=28cos α、AC=28cos β。",
          "若从 AB 转起先经过 AL，两角都大于 60°，则 AB、AC 均小于 14，与 BC=38 矛盾。因此 α+β=30°。再用勾股定理和两角和公式求 cos(α−β)。",
          "大三角形的面积为 ½AB·AC=208√3。两个侧边三角形的面积和是 55√3，等边三角形 AKL 的面积为 49√3。",
          "从 ABC 的面积中减去这三个三角形的面积，得到 [BKLC]=(208−55−49)√3=104√3。"
        ]),
        ko: Object.freeze([
          "AK=AL=KL=14이므로 △AKL은 정삼각형입니다. α=∠BAK, β=∠LAC라 하면 이등변삼각형에서 AB=28cos α, AC=28cos β입니다.",
          "AL이 AK보다 AB에 가까우면 두 각이 모두 60°보다 커져 AB와 AC가 14보다 작습니다. BC=38에 어긋나므로 α+β=30°입니다. 피타고라스 정리와 덧셈정리로 cos(α−β)를 구합니다.",
          "큰 삼각형의 넓이는 ½AB·AC=208√3입니다. 같은 식으로 [ABK]+[ACL]=55√3이고, 정삼각형 AKL의 넓이는 49√3입니다.",
          "큰 삼각형에서 색칠한 세 삼각형을 빼면 [BKLC]=(208−55−49)√3=104√3입니다."
        ]),
        en: Object.freeze([
          "AK=AL=KL=14 makes AKL equilateral. Set α=∠BAK and β=∠LAC. The isosceles triangles give AB=28cos α and AC=28cos β.",
          "If AL came before AK from AB, both angles would exceed 60°, giving AB,AC<14 and contradicting BC=38. Hence α+β=30°. Use Pythagoras and the addition rule to find cos(α−β).",
          "The outer area is ½AB·AC=208√3. The two side triangles total 55√3, and the equilateral triangle AKL has area 49√3.",
          "Remove the three triangles from ABC. The remaining area is [BKLC]=(208−55−49)√3=104√3."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|15": Object.freeze({
      year: 2025, form: "II", question: 15, answer: "240",
      domainByLocale: Object.freeze({ "zh-Hans": "多项式与最优化", ko: "다항식과 최적화", en: "Polynomials and optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["全局最小值", "重根", "韦达定理"]), ko: Object.freeze(["최솟값", "중근", "비에타 관계"]), en: Object.freeze(["global minimum", "repeated roots", "Vieta relations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "取正数 z、t，使 x=2z、k=2t²。图中以 k=32 为例，函数在两点取得同一个最小值 h。",
          "把 f(2z)−h 乘以 z/8，得到 z>0 时非负的四次式 P(z)。它在两个最小点处均不变号，因此两个根的重数都是偶数。",
          "P 是首一四次式，所以 P(z)=(z²−Sz+Q)²。比较 z³、z² 的系数与常数项，得到图中的三个式子。",
          "把最后一个式子因式分解，再代入 a=3、b=6、c=7。t 的正数候选值为 2、4、10。",
          "题目给出恰有三个 k 值，所以 8、32、200 都符合条件。它们的和是 240。"
        ]),
        ko: Object.freeze([
          "양수 z,t를 써서 x=2z, k=2t²로 놓습니다. 그림은 k=32일 때 두 점에서 같은 최솟값 h에 이르는 모습입니다.",
          "f(2z)−h에 z/8을 곱하면 양의 z에서 0 이상인 사차식 P(z)를 얻습니다. 두 최소점에서 부호가 바뀌지 않아 두 점이 모두 중근입니다.",
          "최고차항 계수가 1이므로 P(z)=(z²−Sz+Q)²입니다. z³, z²의 계수와 상수항을 비교해 그림의 세 식을 얻습니다.",
          "마지막 식을 인수분해하고 a=3, b=6, c=7을 대입합니다. 양의 해 t는 2, 4, 10입니다.",
          "문제에서 가능한 k가 세 개라고 했으므로 8, 32, 200은 모두 해당합니다. 합은 240입니다."
        ]),
        en: Object.freeze([
          "Set x=2z and k=2t² with z,t positive. The graph shows how the same minimum h is reached twice for k=32.",
          "Multiply f(2z)−h by z/8 to obtain a quartic P(z) that is nonnegative for z>0. Its sign does not change at either minimum, so each root has even multiplicity.",
          "Since P is monic of degree four, P(z)=(z²−Sz+Q)². Match the z³ and z² coefficients and the constant term to obtain the three equations shown.",
          "Factor the last equation and substitute a=3, b=6, c=7. The positive possibilities for t are 2, 4 and 10.",
          "The question guarantees three valid k values, so 8, 32 and 200 all qualify. Their sum is 240."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|1": Object.freeze({
      year: 2025,
      form: "I",
      question: 1,
      answer: "70",
      domainByLocale: Object.freeze({ "zh-Hans": "数论", ko: "정수론", en: "Number theory" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["位值展开", "整除性", "因数范围"]),
        ko: Object.freeze(["자릿값 전개", "배수와 약수", "약수의 범위"]),
        en: Object.freeze(["place-value expansion", "divisibility", "bounding divisors"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "在 b 进制中，两位的位值分别是 b 和 1。因此 17 和 97 分别表示 b+7 和 9b+7。设 d=b+7。",
          "用 d 的倍数 9d 减去 9b+7，得到 56。因此 d 整除 9b+7 的充要条件是 d 整除 56。",
          "因为 b>9，所以 d=b+7>16。56 大于 16 的因数只有 28 和 56。",
          "分别减去 7，得到底数 21 和 49，和为 70。"
        ]),
        ko: Object.freeze([
          "b진법에서 두 자리의 자릿값은 왼쪽부터 b와 1입니다. 따라서 17과 97은 각각 b+7, 9b+7입니다. d=b+7로 둡니다.",
          "9d는 d의 배수이고, 9d에서 9b+7을 빼면 56이 남습니다. 따라서 9b+7이 d로 나누어떨어지는 조건은 d가 56의 약수라는 조건과 같습니다.",
          "b>9이므로 d=b+7은 16보다 큽니다. 56의 양의 약수 중 16보다 큰 것은 28과 56뿐입니다.",
          "각 값에서 7을 빼면 b는 21 또는 49입니다. 두 밑의 합은 70입니다."
        ]),
        en: Object.freeze([
          "In base b the two places have values b and 1. Thus 17 and 97 represent b+7 and 9b+7. Let d=b+7.",
          "Subtract 9b+7 from the multiple 9d to get 56. Therefore d divides 9b+7 exactly when d divides 56.",
          "Since b>9, the divisor d=b+7 is greater than 16. The only divisors of 56 above 16 are 28 and 56.",
          "Subtract 7 from each to get bases 21 and 49, whose sum is 70."
        ])
      }),
      review: Object.freeze({
        answerChecked: true,
        independentDerivation: true,
        referenceReviewed: true,
        referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions",
        reviewedOn: "2026-12-03"
      })
    }),
    "2025|I|2": Object.freeze({
      year: 2025,
      form: "I",
      question: 2,
      answer: "588",
      domainByLocale: Object.freeze({ "zh-Hans": "几何", ko: "기하", en: "Geometry" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["面积比", "向量", "鞋带公式"]),
        ko: Object.freeze(["넓이의 비", "벡터", "신발끈 공식"]),
        en: Object.freeze(["area ratios", "vectors", "shoelace formula"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "AB=28，AC=91。由 A 沿两边量起，D、F 分别在各自边长的 1/7 处，E、G 在 5/7 处。",
          "从 AEG 的面积减去 ADF 的面积，得到四边形面积。相似三角形的面积比给出 (24/49)[ABC]=288，所以 [ABC]=588。",
          "设从 A 指向 B、C 的向量分别为 u、v。F 是 DM 的中点，E 是 GN 的中点，因此可写出图中的两个向量式。",
          "按顺序将鞋带公式的带符号项相加。图中的两组项分别抵消，含 A 的两项均为 0。",
          "只剩下 B×C=u×v，所以七边形面积与三角形 ABC 的面积相等，都是 588。"
        ]),
        ko: Object.freeze([
          "AB=28, AC=91입니다. D와 F는 A에서 각 변의 1/7 지점에, E와 G는 5/7 지점에 있습니다.",
          "닮은 삼각형 AEG와 ADF의 넓이 차가 사각형 DEGF의 넓이입니다. (24/49)[ABC]=288이므로 [ABC]=588입니다.",
          "A에서 B와 C로 향하는 벡터를 u와 v라 둡니다. F는 DM의 중점, E는 GN의 중점이므로 그림의 두 좌표식을 얻습니다.",
          "신발끈 공식의 방향 있는 곱을 차례로 더합니다. 그림의 두 쌍이 서로 지워지고, A가 포함된 항은 0입니다.",
          "남는 항은 B×C=u×v뿐입니다. 따라서 칠각형의 넓이는 삼각형 ABC의 넓이와 같은 588입니다."
        ]),
        en: Object.freeze([
          "AB=28 and AC=91. Measured from A, D and F lie one seventh along their sides, while E and G lie five sevenths along.",
          "Subtract the area of ADF from that of AEG to get the quadrilateral. The area scale factors give (24/49)[ABC]=288, so [ABC]=588.",
          "Let u and v be the vectors from A to B and C. F is the midpoint of DM and E is the midpoint of GN, giving the two vector expressions.",
          "In the shoelace sum, two pairs of signed terms cancel as shown. Both terms involving A are zero.",
          "Only B×C=u×v remains, so the heptagon has the same area as triangle ABC, namely 588."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|3": Object.freeze({
      year: 2025,
      form: "I",
      question: 3,
      answer: "16",
      domainByLocale: Object.freeze({ "zh-Hans": "组合", ko: "경우의 수", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["严格递减拆分", "多项式系数", "模运算"]),
        ko: Object.freeze(["엄격히 감소하는 분할", "다항계수", "나머지 연산"]),
        en: Object.freeze(["strictly decreasing partitions", "multinomial coefficients", "modular arithmetic"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "用 c、v、s 分别表示选择巧克力、香草、草莓的人数。因为总数为 9 且 c>v>s≥1，所以只有图中的三种情况。",
          "对每种人数分配，把九名不同的队员分成三组。先选巧克力组，再从其余队员中选香草组。",
          "三种情况的数量相加得 2016，除以 1000 的余数是 16。"
        ]),
        ko: Object.freeze([
          "초콜릿, 바닐라, 딸기를 고른 인원수를 각각 c, v, s라 합니다. 합은 9이고 c>v>s≥1이므로 가능한 세 경우가 그림과 같습니다.",
          "각 경우에 선수 아홉 명을 맛별로 나눕니다. 초콜릿을 고른 선수를 먼저 정하고, 나머지 중에서 바닐라를 고른 선수를 정합니다.",
          "세 경우의 수를 합하면 2016입니다. 이를 1000으로 나눈 나머지는 16입니다."
        ]),
        en: Object.freeze([
          "Let c, v and s count chocolate, vanilla and strawberry. Their sum is 9 and c>v>s≥1, giving the three rows shown.",
          "For each row, assign the nine distinct players to the three groups. Choose the chocolate players first, then the vanilla players from those left.",
          "The three counts add to 2016. The remainder when divided by 1000 is 16."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|4": Object.freeze({
      year: 2025,
      form: "I",
      question: 4,
      answer: "117",
      domainByLocale: Object.freeze({ "zh-Hans": "代数与数论", ko: "대수와 정수론", en: "Algebra and number theory" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["因式分解", "整数组合", "重叠计数"]),
        ko: Object.freeze(["인수분해", "정수해", "중복 세기" ]),
        en: Object.freeze(["factoring", "integer solutions", "overlap counting"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "因式分解得到 (3x+2y)(4x−3y)=0。因此所有解都在图中的两条直线之一。",
          "因为 3 和 4 互质，2 和 3 也互质，两条直线的整点分别写成 (3t,4t) 和 (2t,−3t)。",
          "限制两个坐标都在 −100 至 100 之间，两条直线分别有 51 个和 67 个整点。减去多算一次的原点，得到 117 个。"
        ]),
        ko: Object.freeze([
          "왼쪽 식을 인수분해하면 (3x+2y)(4x−3y)=0입니다. 따라서 모든 해는 그림의 두 직선 중 하나 위에 있습니다.",
          "3과 4, 2와 3이 각각 서로소이므로 각 직선 위의 정수 좌표는 (3t,4t) 또는 (2t,−3t)입니다.",
          "두 좌표가 모두 −100 이상 100 이하인 경우가 각각 51개와 67개입니다. 두 직선에 공통인 원점을 한 번 빼면 117개입니다."
        ]),
        en: Object.freeze([
          "Factor the expression as (3x+2y)(4x−3y)=0. Every solution lies on one of the two lines.",
          "Since 3 and 4 are coprime and so are 2 and 3, the integer points have forms (3t,4t) and (2t,−3t).",
          "The coordinate bounds allow 51 points on one line and 67 on the other. Subtract one for the shared origin to get 117."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|6": Object.freeze({
      year: 2025,
      form: "I",
      question: 6,
      answer: "504",
      domainByLocale: Object.freeze({ "zh-Hans": "几何", ko: "기하", en: "Geometry" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["梯形面积", "切四边形", "勾股定理"]),
        ko: Object.freeze(["사다리꼴의 넓이", "내접원이 있는 사각형", "피타고라스 정리"]),
        en: Object.freeze(["trapezoid area", "tangential quadrilateral", "Pythagorean theorem"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "圆与两条底边都相切，所以梯形的高等于圆的直径 6。梯形面积为 72，因此 r+s=24。",
          "从同一个顶点引出的两条切线段等长。把各段相加得知两底边之和等于两腰之和，因此每条腰长 12。",
          "从较短底边的端点作垂线。直角三角形的斜边长 12、高为 6，横向边是两底边之差的一半。因此 (r−s)²=432。",
          "把 (r+s)² 和 (r−s)² 相加再除以 2，得到 r²+s²=504。"
        ]),
        ko: Object.freeze([
          "원이 두 밑변에 접하므로 높이는 지름 6입니다. 사다리꼴의 넓이가 72이므로 r+s=24입니다.",
          "같은 꼭짓점에서 원에 그은 두 접선의 길이는 같습니다. 이를 네 꼭짓점에 적용하면 두 밑변과 두 옆변의 길이 합이 같아 각 옆변의 길이는 12입니다.",
          "짧은 밑변 끝에서 수선을 내립니다. 직각삼각형에서 빗변은 12, 높이는 6, 가로 길이는 밑변 차의 절반입니다. 따라서 (r−s)²=432입니다.",
          "(r+s)²과 (r−s)²을 더해 2로 나누면 r²+s²입니다. 값은 504입니다."
        ]),
        en: Object.freeze([
          "The circle touches both bases, so their separation is its diameter, 6. The trapezium has area 72, giving r+s=24.",
          "The two tangent segments from any vertex are equal. Adding them shows the bases and the legs have the same total length. Each leg therefore measures 12.",
          "Drop a perpendicular from the short base. The right triangle has hypotenuse 12, height 6 and width half the difference of the bases. Thus (r−s)²=432.",
          "Half the sum of (r+s)² and (r−s)² gives r²+s²=504."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|5": Object.freeze({
      year: 2025,
      form: "I",
      question: 5,
      answer: "279",
      domainByLocale: Object.freeze({ "zh-Hans": "数论与组合", ko: "정수론과 경우의 수", en: "Number theory and combinatorics" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["11 的整除判定", "数字排列", "分类计数"]),
        ko: Object.freeze(["11의 배수 판정", "숫자 배열", "조건별 세기"]),
        en: Object.freeze(["divisibility by 11", "digit arrangements", "case counting"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设奇数位数字和为 a。要能被 11 整除，交错和 2a−36 必须是 11 的倍数。由 a 的取值范围可知只有 a=18。",
          "和为 18 的四数字集合分成四组互补的集合。每组可选其中一个填入偶数位，共八种选择。",
          "偶数位的集合若有 k 个偶数，个位就有 k 种选法。每组互补集合的两个 k 相加为 4，因此总和是 16。",
          "再排列剩下三个偶数位与四个奇数位，共 3!×4!×16=2304 个。所求差是 279。"
        ]),
        ko: Object.freeze([
          "홀수 자리 숫자 합을 a라 둡니다. 11의 배수라면 두 자리 묶음의 합의 차 2a−36이 11의 배수입니다. 가능한 범위에서는 a=18만 됩니다.",
          "합이 18인 네 숫자의 묶음은 네 쌍입니다. 각 쌍에서 어느 묶음을 짝수 자리에 둘지 선택할 수 있어 모두 여덟 경우입니다.",
          "짝수 자리 묶음에 짝수가 k개 있으면 일의 자리 선택은 k가지입니다. 서로 짝인 두 묶음의 k를 더하면 4이고, 네 쌍의 합은 16입니다.",
          "일의 자리 다음에는 남은 짝수 자리 3개와 홀수 자리 4개를 채웁니다. 3!×4!×16=2304이므로 구하는 차는 279입니다."
        ]),
        en: Object.freeze([
          "Let a be the sum in odd positions. For divisibility by 11, the alternating difference 2a−36 must be a multiple of 11. The bounds force a=18.",
          "The four-digit sets of sum 18 come in four complementary pairs. Either member can fill the even positions, giving eight choices.",
          "If a set in even positions contains k even digits, there are k choices for the units digit. The two k values in a complementary pair sum to 4, so their total is 16.",
          "Fill the remaining three even positions and all four odd positions. This gives 3!×4!×16=2304 and the required difference is 279."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|7": Object.freeze({
      year: 2025,
      form: "I",
      question: 7,
      answer: "821",
      domainByLocale: Object.freeze({ "zh-Hans": "组合与概率", ko: "경우의 수와 확률", en: "Combinatorics and probability" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["配对", "字典序", "分类计数"]),
        ko: Object.freeze(["짝짓기", "사전식 순서", "경우 나누기"]),
        en: Object.freeze(["pairings", "lexicographic order", "case counting"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "所有配对共有 10395 种。每个词以该对中字母顺序较前的字母开头，因此首字母最靠后的词排在最后。",
          "若最后一个词以 G 开头，G 有 H 到 L 五种搭档。将剩下四个较后的字母分别与 A 到 F 中不同字母配对，最后把余下两个字母配成一对。",
          "若 G 排第二，H 到 L 五个字母都必须和较早的字母配对。因此最后一个词的首字母是 F，其余配对有 5! 种。",
          "两种情况分别有 1800 和 120 种。概率为 1920/10395=128/693，分子与分母之和是 821。"
        ]),
        ko: Object.freeze([
          "전체 짝짓기는 10395가지입니다. 각 쌍의 작은 글자가 단어의 첫 글자이므로, 첫 글자가 가장 뒤인 단어가 마지막입니다.",
          "G가 첫 글자면 G의 짝은 H부터 L까지 다섯 가지입니다. 남은 큰 글자 네 개를 A부터 F까지 서로 다른 글자와 잇고 남은 작은 글자끼리 잇습니다.",
          "G가 둘째 글자면 H부터 L까지 다섯 글자가 모두 더 작은 글자와 짝지어야 합니다. 따라서 첫 글자는 F이고, 나머지는 5!가지입니다.",
          "두 경우의 수는 1800과 120입니다. 확률은 1920/10395=128/693이므로 분자와 분모의 합은 821입니다."
        ]),
        en: Object.freeze([
          "There are 10395 ways to pair all letters. Each word starts with the earlier letter, so the word with the latest first letter comes last.",
          "If G starts the last word, it has five possible partners H to L. Match the four remaining later letters with distinct letters from A to F, then pair the two left over.",
          "If G comes second, all five letters H to L need earlier partners. The largest first letter is then F, leaving 5! ways to match the rest.",
          "The two counts are 1800 and 120. The probability is 1920/10395=128/693, so the numerator and denominator add to 821."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|8": Object.freeze({
      year: 2025,
      form: "I",
      question: 8,
      answer: "77",
      domainByLocale: Object.freeze({ "zh-Hans": "解析几何", ko: "좌표기하", en: "Coordinate geometry" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["复数平面", "垂直平分线", "圆与直线相切"]),
        ko: Object.freeze(["복소평면", "수직이등분선", "원과 직선의 접함"]),
        en: Object.freeze(["complex plane", "perpendicular bisector", "circle-line tangency"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "第一式表示圆心为 (25,20)、半径为 5 的圆。第二式表示 (k+4,0) 与 (k,3) 的垂直平分线，即 8x−6y=8k+7。",
          "只有一个交点，说明直线与圆相切。把圆心代入 8x−6y 得 80，法向量的长度为 10。",
          "圆心到直线的距离 |73−8k|/10 等于半径 5。所以 k 为 23/8 或 123/8。",
          "两值之和是 146/8=73/4，分子与分母相加得 77。"
        ]),
        ko: Object.freeze([
          "첫 식은 중심 (25,20), 반지름 5인 원입니다. 둘째 식은 두 점 (k+4,0), (k,3)의 수직이등분선 8x−6y=8k+7입니다.",
          "교점이 하나이려면 직선이 원에 접합니다. 중심을 8x−6y에 대입하면 80이고 법선벡터의 길이는 10입니다.",
          "중심에서 직선까지의 거리 |73−8k|/10이 반지름 5와 같아야 합니다. 따라서 k는 23/8 또는 123/8입니다.",
          "두 값의 합은 146/8=73/4입니다. 분자와 분모를 더하면 77입니다."
        ]),
        en: Object.freeze([
          "The first equation gives a circle with centre (25,20) and radius 5. The second gives the perpendicular bisector of (k+4,0) and (k,3), namely 8x−6y=8k+7.",
          "One intersection means the line is tangent. The centre gives 8x−6y=80, and the length of the normal vector is 10.",
          "The centre-to-line distance |73−8k|/10 must equal 5. Thus k equals 23/8 or 123/8.",
          "The sum is 146/8=73/4. The numerator and denominator add to 77."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|10": Object.freeze({
      year: 2025,
      form: "I",
      question: 10,
      answer: "81",
      domainByLocale: Object.freeze({ "zh-Hans": "组合", ko: "경우의 수", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["分块限制", "分类计数", "质因数分解"]),
        ko: Object.freeze(["블록 조건", "경우의 수", "소인수분해"]),
        en: Object.freeze(["block constraints", "case counting", "prime factorization"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "第一行有 9! 种排列。按每个方块所在的位置，把该行数字分成三组，每组三个。",
          "设第一组有 k 个数字进入第二块。每块必须收到三个数字，因此其余组的分配数量也确定了。四种情况共有 1+27+27+1=56 种选法。",
          "分别排列第二行每块中的数字。第三行要填入每块剩下的三个数字。两行在方块内的排列共乘上 (3!)⁶。",
          "把 9!×56×(3!)⁶ 分解质因数，将每个质因数乘以它的指数，再相加得 81。"
        ]),
        ko: Object.freeze([
          "첫째 행의 배열은 9!가지입니다. 그 행에서 각 블록에 놓인 세 숫자를 한 묶음으로 봅니다.",
          "첫 묶음에서 둘째 블록으로 보내는 수를 k라 두면, 모든 블록이 세 숫자씩 받도록 나머지 배치가 정해집니다. 선택하는 방법은 1+27+27+1=56가지입니다.",
          "둘째 행의 블록 안 순서를 각각 정합니다. 셋째 행은 각 블록에 남은 세 숫자로 채우므로, 두 행을 합해 (3!)⁶을 곱합니다.",
          "9!×56×(3!)⁶을 소인수분해해 각 소수와 지수의 곱을 더하면 81입니다."
        ]),
        en: Object.freeze([
          "There are 9! arrangements of the first row. Group its digits in threes according to their blocks.",
          "Let k digits from the first group go to block two. The other counts are fixed because every block must receive three. The four cases give 1+27+27+1=56 selections.",
          "Order the second-row digits within each block. Fill the third row with the three unused digits in each block. Ordering both rows adds a factor of (3!)⁶.",
          "Factor 9!×56×(3!)⁶ into primes. Multiply each prime by its exponent and add to get 81."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|9": Object.freeze({
      year: 2025,
      form: "I",
      question: 9,
      answer: "62",
      domainByLocale: Object.freeze({ "zh-Hans": "解析几何", ko: "좌표기하", en: "Coordinate geometry" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["旋转变换", "抛物线", "消元与检验"]),
        ko: Object.freeze(["회전변환", "포물선", "소거와 검산"]),
        en: Object.freeze(["rotation", "parabola", "elimination and verification"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把 P 顺时针旋转 60° 得到 Q。取 Q 为 P 关于 y 轴的对称点，这样两点可以同在原抛物线上。",
          "旋转后 Q 的纵坐标是 (y−√3x)/2。令它等于 y 得 y=−√3x，此时 Q 的横坐标也确实是 −x。",
          "代入 y=x²−4 得 x²+√3x−4=0。取正根时 y<0，因而这是题目所说的第四象限唯一交点。",
          "该点纵坐标为 (3−√57)/2，因此所求和为 3+57+2=62。"
        ]),
        ko: Object.freeze([
          "P를 시계 방향으로 60° 돌려 Q를 얻습니다. Q가 P의 y축 대칭점이면 두 점은 모두 원래 포물선 위에 있을 수 있습니다.",
          "회전한 점 Q의 y좌표는 (y−√3x)/2입니다. 이를 P의 y좌표와 같게 두면 y=−√3x이고, Q의 x좌표도 실제로 −x가 됩니다.",
          "y=x²−4에 대입하면 x²+√3x−4=0입니다. 양의 해를 택하면 y<0이므로 문제에서 주어진 제4사분면의 교점입니다.",
          "이 점의 y좌표는 (3−√57)/2입니다. 구하는 합은 3+57+2=62입니다."
        ]),
        en: Object.freeze([
          "Rotate P clockwise by 60° to obtain Q. Look for Q as the reflection of P in the y-axis so both points can lie on the original parabola.",
          "The rotated point has vertical coordinate (y−√3x)/2. Set it equal to y to get y=−√3x. The rotated horizontal coordinate is then −x.",
          "Substitute into y=x²−4 to get x²+√3x−4=0. The positive root gives y<0, so this is the given unique intersection in the fourth quadrant.",
          "Its y-coordinate is (3−√57)/2. Thus 3+57+2=62."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|11": Object.freeze({
      year: 2025,
      form: "I",
      question: 11,
      answer: "259",
      domainByLocale: Object.freeze({ "zh-Hans": "函数与代数", ko: "함수와 대수", en: "Functions and algebra" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["周期函数", "分段函数", "韦达定理"]),
        ko: Object.freeze(["주기함수", "구간별 함수", "근과 계수의 관계"]),
        en: Object.freeze(["periodic functions", "piecewise functions", "Vieta's formulas"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "锯齿函数的值介于 −1 和 1 之间。所以交点在抛物线上满足 0≤x=34y²≤34。",
          "上升段满足 y=x−4k。代入 x=34y² 后，k 从 0 到 8 时两根都在 −1≤y<1 内。每对根之和是 1/34。",
          "下降段要求 −1<y≤1。前八对根之和各为 −1/34。最后一段的负根小于 −1，只留下正根。",
          "把上升段、下降段的成对根与最后一根相加，得 (1+5√185)/68，所以所求和为 259。"
        ]),
        ko: Object.freeze([
          "톱니 모양 함수의 값은 −1부터 1까지입니다. 따라서 교점에서 포물선의 x좌표 34y²은 0부터 34까지입니다.",
          "증가 구간의 식 y=x−4k에 x=34y²을 넣습니다. k=0부터 8까지 두 근이 모두 −1≤y<1이고, 각 쌍의 합은 1/34입니다.",
          "감소 구간은 −1<y≤1입니다. 처음 여덟 쌍의 합은 각각 −1/34입니다. 마지막 구간에서는 음의 근이 −1보다 작으므로 양의 근만 남습니다.",
          "증가 구간, 감소 구간, 마지막 한 근을 모두 더하면 (1+5√185)/68입니다. 따라서 구하는 값은 259입니다."
        ]),
        en: Object.freeze([
          "The sawtooth takes values from −1 to 1. At an intersection the parabola then gives 0≤x=34y²≤34.",
          "On a rising piece substitute x=34y² into y=x−4k. Both roots belong to −1≤y<1 for k=0 through 8. Each pair has sum 1/34.",
          "A falling piece needs −1<y≤1. Each of the first eight pairs sums to −1/34. On the last piece the negative root is below −1, leaving only the positive root.",
          "Combine the rising pieces, the falling pairs and the last root to get (1+5√185)/68. The requested sum is 259."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|13": Object.freeze({
      year: 2025,
      form: "I",
      question: 13,
      answer: "204",
      domainByLocale: Object.freeze({ "zh-Hans": "几何与概率", ko: "기하와 확률", en: "Geometry and probability" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["区域递增", "弦的相交", "期望的线性"]),
        ko: Object.freeze(["영역 수 변화", "현의 교차", "기댓값의 선형성"]),
        en: Object.freeze(["region increments", "chord crossings", "linearity of expectation"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "每添加一条弦，区域数增加 1。若它在圆内与已有线段相交，每个交点还会多增加一个区域。",
          "相对于任一直径，六个象限对中有四对分处两侧。因此 25 条新弦与两条直径的交点数期望为 100/3。",
          "两条弦的端点沿圆周交错排列时，两弦相交。在同一象限内的端点可以有不同的排列次序。",
          "36 种象限对组合中，有 2 种必相交，4 种必不相交。其余 30 种中，每种的相交概率为一半。",
          "新弦之间的交点数期望为 425/3。加上两条直径间的一个交点，总交点数期望为 176，故区域数期望为 1+27+176=204。"
        ]),
        ko: Object.freeze([
          "현을 하나 그으면 영역이 하나 늘고, 이미 그은 선과 내부에서 만날 때마다 하나씩 더 늘어납니다.",
          "한 지름을 기준으로 양쪽 사분면을 하나씩 고르는 경우가 여섯 쌍 중 네 쌍입니다. 두 지름과 새 현 25개의 교점 수 기댓값은 100/3입니다.",
          "두 현의 끝점이 원 둘레를 따라 번갈아 나오면 서로 만납니다. 같은 사분면에 있는 끝점들의 순서는 바뀔 수 있습니다.",
          "사분면 쌍의 조합 36가지 중 항상 만나는 조합은 2가지, 만나지 않는 조합은 4가지입니다. 나머지 30가지는 절반의 확률로 만납니다.",
          "새 현끼리 만나는 쌍의 기댓값은 425/3입니다. 지름끼리 한 번 만나는 것까지 더하면 176회입니다. 영역 수의 기댓값은 1+27+176=204입니다."
        ]),
        en: Object.freeze([
          "A new chord adds one region plus one more for each intersection with an earlier segment inside the disk.",
          "For either diameter, four of the six quadrant pairs lie on opposite sides. The 25 new chords therefore give 100/3 expected crossings with the two diameters.",
          "Two chords cross when their endpoints alternate around the circle. Endpoint order within a shared quadrant can be reversed.",
          "Of 36 combinations of quadrant pairs, two always cross and four never cross. In each of the other thirty combinations the chance is one half.",
          "The new chords add 425/3 expected crossings with each other. Count the diameters' one crossing too, for 176 in total. The expected region count is 1+27+176=204."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|12": Object.freeze({
      year: 2025,
      form: "I",
      question: 12,
      answer: "510",
      domainByLocale: Object.freeze({ "zh-Hans": "不等式与几何", ko: "부등식과 기하", en: "Inequalities and geometry" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["因式分解", "符号分类", "平面三角形面积"]),
        ko: Object.freeze(["인수분해", "부호 경우 나누기", "평면 위 삼각형의 넓이"]),
        en: Object.freeze(["factoring", "sign cases", "area in a plane"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "将相邻的两个式子相减并分解因式，得到 (x−y)(z+1)<0 及 (y−z)(x+1)<0。",
          "x,z 都大于 −1 时，得到 −1<x<y<z。两者都小于 −1 会与坐标和条件矛盾。只有一个小于 −1 时，区域无界。",
          "令 u=x+1、v=y+1、w=z+1。三个正坐标之和为 78，所得三角形的顶点是 (78,0,0) 的三种排列。",
          "u<v<w 选出六个相等区域中的一个。原等边三角形的边长是 78√2，故所求面积为 507√3，答案是 510。"
        ]),
        ko: Object.freeze([
          "이웃한 두 식을 빼서 각각 인수분해하면 (x−y)(z+1)<0과 (y−z)(x+1)<0입니다.",
          "x,z가 모두 −1보다 크면 −1<x<y<z입니다. 둘 다 −1보다 작으면 합 조건과 모순이고, 한쪽만 작으면 영역이 한없이 뻗습니다.",
          "u=x+1, v=y+1, w=z+1로 옮깁니다. 세 좌표가 양수이고 합이 78인 영역의 꼭짓점은 (78,0,0)의 순서를 바꾼 세 점입니다.",
          "좌표의 순서를 정하면 정삼각형의 여섯 조각 중 한 조각이 됩니다. 한 변은 78√2이므로 넓이는 507√3이고 구하는 값은 510입니다."
        ]),
        en: Object.freeze([
          "Subtract neighbouring expressions and factor. The two inequalities become (x−y)(z+1)<0 and (y−z)(x+1)<0.",
          "When x,z are both above −1, the order is −1<x<y<z. Both below −1 contradict the sum condition. If just one is below −1, the region extends without bound.",
          "Shift to u=x+1, v=y+1, w=z+1. Positive coordinates summing to 78 form a triangle with corners given by the three orders of (78,0,0).",
          "The order u<v<w picks one of six equal regions. The full triangle has side 78√2, so the region has area 507√3 and the answer is 510."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|14": Object.freeze({
      year: 2025,
      form: "I",
      question: 14,
      answer: "60",
      domainByLocale: Object.freeze({ "zh-Hans": "几何与最优化", ko: "기하와 최적화", en: "Geometry and optimization" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["余弦定理", "费马点", "三角不等式取等"]),
        ko: Object.freeze(["코사인 법칙", "페르마 점", "삼각부등식의 등호 조건"]),
        en: Object.freeze(["law of cosines", "Fermat point", "equality in the triangle inequality"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "在 B、E 的 60° 角用余弦定理，得到 AC=7√3、AD=13√3。用勾股定理的逆定理可知这两个三角形在 C、D 处为直角。",
          "由三角形 ACD 得 cos∠CAD=1/7。∠BAE 比 ∠CAD 大 60°，再用余弦定理得 BE=38，所以 BX+EX≥38。",
          "在 ACD 外侧作等边三角形 ACP。把 X 绕 A 朝 P 的方向转 60° 得 X′。AX+CX+DX 等于折线 D–X–X′–P 的长度。",
          "在费马点 F，图中的两个角都是 120°。F 同时位于以 AB、AE 为直径的两个圆上，因此也在 BE 线段上。此时旋转后的折线拉直了。",
          "在 F 处，前两段距离之和为 38，其余三段之和为 DP=19√3。同时达到两个下界，答案是 38+19+3=60。"
        ]),
        ko: Object.freeze([
          "B와 E의 60°에 코사인 법칙을 쓰면 AC=7√3, AD=13√3입니다. 피타고라스 정리의 역으로 C와 D의 해당 각이 직각임을 확인합니다.",
          "삼각형 ACD에서 cos∠CAD=1/7입니다. 각 BAE는 각 CAD보다 60° 크므로 코사인 법칙으로 BE=38입니다. BX+EX는 항상 38 이상입니다.",
          "AC 바깥에 정삼각형 ACP를 그립니다. A를 중심으로 X를 60° 돌려 X′을 얻으면 AX+CX+DX는 D에서 P로 가는 꺾은선의 길이로 표시됩니다.",
          "ACD의 페르마점 F에서는 두 각이 120°입니다. F는 지름이 AB와 AE인 두 원 위에 있어 B와 E를 잇는 선분에도 놓입니다. 이때 꺾은선이 펴집니다.",
          "F에서 BX+EX는 38, 나머지 세 거리의 합은 DP=19√3입니다. 두 하한을 동시에 이루므로 답은 38+19+3=60입니다."
        ]),
        en: Object.freeze([
          "Apply the cosine rule at B and E to obtain AC=7√3 and AD=13√3. The converse of Pythagoras gives right angles at C and D in these two triangles.",
          "Triangle ACD gives cos∠CAD=1/7. Since ∠BAE is 60° larger than ∠CAD, the cosine rule gives BE=38. Thus BX+EX is at least 38.",
          "Build equilateral triangle ACP outside ACD. Rotate X by 60° about A towards P to get X′. Then AX+CX+DX is the length of the path D–X–X′–P.",
          "At the Fermat point F, the two angles shown are 120°. Thus F lies on both circles with diameters AB and AE, and on segment BE. At F the rotated path is straight.",
          "At F the first two distances sum to 38, and the other three sum to DP=19√3. Both bounds are attained. The answer is 38+19+3=60."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|I|15": Object.freeze({
      year: 2025,
      form: "I",
      question: 15,
      answer: "735",
      domainByLocale: Object.freeze({ "zh-Hans": "模运算与计数", ko: "나머지와 경우의 수", en: "Modular arithmetic and counting" }),
      conceptsByLocale: Object.freeze({
        "zh-Hans": Object.freeze(["立方剩余", "模3幂计数", "分类讨论"]),
        ko: Object.freeze(["세제곱 나머지", "3의 거듭제곱 모듈러 계산", "경우 나누기"]),
        en: Object.freeze(["cubic residues", "counting modulo powers of 3", "casework"])
      }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "任意整数的立方除以 9，余数可写成 0、1 或 −1。要使立方和是 9 的倍数，不是 3 的倍数的数只能有零个或两个。",
          "若两个与 3 互质的数立方后模 3ᵏ 同余，设二者的商为 q。则 q≡1 (mod 3)，且 q²+q+1 恰含一个因数 3。所以 q 模 3ᵏ⁻¹ 与 1 同余。",
          "先选 3 的倍数的位置与数值，再选一个与 3 互质的数。所需立方模 9 为 ±1。这类余数与原数的个数相等，所以有唯一一个原数。",
          "若三个数都是 3 的倍数，就各除以 3。新的立方和须为 3⁴ 的倍数，只需看模 3³ 的余数。每个余数对应九个数。",
          "在较小范围内，恰有两个数与 3 互质时有 486 种。若三个都是 3 的倍数，再除以 3 后只需三数和被 3 整除，得 243 种。最后乘 9³。",
          "把两种情况相加，得到 2·3¹¹+3¹²=885735。",
          "885735 除以 1000 的余数是 735。"
        ]),
        ko: Object.freeze([
          "세제곱을 9로 나눈 나머지는 0, 1 또는 −1로 나타낼 수 있습니다. 합이 9의 배수라면 3의 배수가 아닌 수는 없거나 정확히 두 개입니다.",
          "3과 서로소인 두 수의 세제곱이 3ᵏ를 법으로 같다고 합시다. 두 수의 몫 q는 3을 법으로 1과 합동이고 q²+q+1은 3으로 한 번만 나누어집니다. 따라서 q는 3ᵏ⁻¹을 법으로 1과 합동입니다.",
          "3의 배수의 위치와 값, 첫 서로소인 수를 고릅니다. 남은 세제곱은 9를 법으로 ±1입니다. 가능한 값의 개수가 입력 수와 같아 원래 수가 하나 정해집니다.",
          "모두 3의 배수라면 세 수를 3으로 나눕니다. 새 세제곱의 합은 3⁴의 배수여야 하고, 각 수는 나머지를 3³으로 봐도 충분합니다. 나머지 하나마다 원래 후보는 9개입니다.",
          "작은 범위에서 두 수만 3과 서로소인 경우는 486개입니다. 모두 3의 배수라면 더 나눈 세 수의 합이 3의 배수여서 243개입니다. 여기에 9³을 곱합니다.",
          "두 경우를 합하면 2·3¹¹+3¹²=885735입니다.",
          "885735를 1000으로 나눈 나머지는 735입니다."
        ]),
        en: Object.freeze([
          "Every cube is 0, 1 or −1 modulo 9. A zero sum is possible with either zero or two numbers not divisible by 3.",
          "If two units have equal cubes modulo 3ᵏ, let q be their quotient. Then q≡1 (mod 3) and q²+q+1 has exactly one factor of 3. Thus q≡1 modulo 3ᵏ⁻¹.",
          "Choose the position and value of the multiple of 3, then one unit. The required cube is ±1 modulo 9. There are as many such residues as units, so exactly one unit gives it.",
          "If all three are multiples of 3, divide each by 3. The cube sum now needs to be a multiple of 3⁴, and only residues modulo 3³ matter. Each residue has nine lifts.",
          "In the smaller range there are 486 cases with two units. With all three divisible by 3, divide again and count triples whose sum is 0 modulo 3, giving 243. Then multiply by 9³.",
          "Combine the two counts: 2·3¹¹+3¹²=885735.",
          "The remainder of 885735 upon division by 1000 is 735."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2026|I|1": reviewedEntry(2026,"I",1,277,
      {"zh-Hans":"速率与方程",ko:"속력과 방정식",en:"Rate and equations"},
      {"zh-Hans":["路程、速度与时间","消去变量"],ko:["거리·속력·시간","미지수 소거"],en:["distance-rate-time","eliminating a variable"]},
      {
        "ko": [
          "패트릭의 속력을 v, 이동 시간을 T라 두면 타냐의 속력은 v+2, 이동 시간은 T−1입니다. 호세는 타냐보다 시속 7마일 빠르므로 속력은 v+9, 이동 시간은 T−2입니다. 세 사람이 간 거리는 같습니다.",
          "거리가 같다는 두 식에서 vT를 양변에서 빼면 v=2T−2와 2v=9T−18을 얻습니다. 첫 식을 둘째 식에 대입하면 T=14/5, v=18/5입니다.",
          "세 직선의 끝점은 같은 도착 시각과 이동 거리를 나타냅니다. 거리는 vT=252/25마일이고 분수는 기약분수이므로 252+25=277입니다."
        ],
        "en": [
          "Let v and T be Patrick’s speed and travel time. Tanya’s speed is v+2 and her time is T−1. José travels seven miles per hour faster than Tanya, so his speed is v+9 and his time is T−2. The three distances are equal.",
          "Expand the two equalities and cancel vT. This gives v=2T−2 and 2v=9T−18. Substitution gives T=14/5 and v=18/5.",
          "The three line segments meet at the same arrival time and distance. The distance vT is 252/25 miles in lowest terms, so the numerator plus the denominator is 277."
        ],
        "zh-Hans": [
          "设帕特里克的速度和用时分别为 v 和 T。塔尼娅的速度为 v+2，用时为 T−1。何塞比塔尼娅每小时快 7 英里，所以速度为 v+9，用时为 T−2。三人的路程相等。",
          "展开两个等式并约去 vT，得到 v=2T−2 和 2v=9T−18。代入可得 T=14/5，v=18/5。",
          "三条线段的共同端点表示相同的到达时刻和路程。路程 vT 为 252/25 英里，分数已最简，所以分子与分母之和为 277。"
        ]
      }),
    "2026|I|2": reviewedEntry(2026,"I",2,62,
      {"zh-Hans":"计数与数字",ko:"경우의 수와 자릿수",en:"Counting and digits"},
      {"zh-Hans":["回文数","奇偶性","有序拆分"],ko:["회문수","홀짝성","순서 있는 정수 분할"],en:["palindromes","parity","compositions"]},
      {
        "ko": [
          "회문수에서 좌우의 같은 숫자는 합에 두 번 들어갑니다. 자릿수 합이 13으로 홀수이므로 가운데 자리가 있고, 가운데 숫자 m도 홀수입니다. 나머지 자리는 좌우로 짝을 이룹니다.",
          "가운데 숫자가 m이면 왼쪽 숫자의 합은 s=(13−m)/2입니다. s개의 1 사이에서 어디를 끊을지 정하면 왼쪽 숫자가 차례대로 정해집니다. 경계 s−1개에서 각각 끊을지 고르므로 2ˢ⁻¹가지입니다.",
          "m이 1, 3, 5, 7, 9일 때 s는 6 이하입니다. 따라서 각 묶음은 1부터 9까지의 숫자입니다. 경우의 수를 모두 더하면 32+16+8+4+2=62입니다."
        ],
        "en": [
          "Every mirrored pair of digits contributes an even amount. A digit sum of 13 requires an unpaired centre digit m, which must itself be odd.",
          "The left-half sum is s=(13−m)/2. Write s units in a row and choose where to split them. Each group gives one digit. The s−1 gaps give 2ˢ⁻¹ choices.",
          "For m=1, 3, 5, 7, 9, the left-half sum never exceeds 6, so every group is a valid nonzero digit. Adding the five counts gives 32+16+8+4+2=62."
        ],
        "zh-Hans": [
          "左右对称的每对数字都给数位和增加偶数。数位和为 13，所以位数为奇数，且中间数字 m 为奇数。",
          "左半边的数位和为 s=(13−m)/2。把 s 个 1 排成一列，选择在哪些空隙切开，每组的和就是一位数字。s−1 个空隙共给出 2ˢ⁻¹ 种选法。",
          "m 取 1、3、5、7、9 时，左半边的数位和不超过 6，每组都能作非零数位。五种情况相加为 32+16+8+4+2=62。"
        ]
      }),
    "2026|I|3": reviewedEntry(2026,"I",3,79,
      {"zh-Hans":"几何与面积",ko:"기하와 넓이",en:"Geometry and area"},
      {"zh-Hans":["球与切点","勾股定理","面积比"],ko:["구와 접점","피타고라스 정리","넓이의 비"],en:["spheres and tangency","Pythagorean theorem","area ratio"]},
      {
        "ko": [
          "작은 구가 원판에 닿는 점이 P이므로 중심 S는 P 바로 위로 42만큼 떨어져 있습니다. 반구 안에 모두 들어가려면 중심 O에서 S까지의 거리가 200−42=158 이하여야 합니다.",
          "OP=d로 두면 OS²=d²+42²입니다. 따라서 d²≤158²−42²입니다. 제곱의 차를 인수분해하면 d²≤116×200=23,200입니다.",
          "조건을 만족하는 P는 반지름이 √23200인 원판에 있습니다. 원판 넓이의 비는 23200/40000=29/50이므로 분자와 분모의 합은 79입니다."
        ],
        "en": [
          "The small sphere touches the disk at P, so its centre S is 42 directly above P. The sphere fits inside the hemisphere when the distance from the common centre O to S is at most 200−42=158.",
          "Let OP=d. Then OS²=d²+42², so d²≤158²−42². Factor the difference of squares to get d²≤116×200=23,200.",
          "The allowed points P form a disk of radius √23200. The area ratio is 23200/40000=29/50, so the numerator plus the denominator is 79."
        ],
        "zh-Hans": [
          "小球与圆盘相切于 P，所以球心 S 在 P 正上方 42 处。要让小球完全位于半球内，公共圆心 O 与 S 的距离最多为 200−42=158。",
          "设 OP=d，则 OS²=d²+42²，所以 d²≤158²−42²。利用平方差公式得 d²≤116×200=23,200。",
          "符合条件的 P 构成半径为 √23200 的圆盘。面积之比为 23200/40000=29/50，所以分子与分母之和是 79。"
        ]
      }),
    "2026|I|4": reviewedEntry(2026,"I",4,70,
      {"zh-Hans":"数论与计数",ko:"정수론과 경우의 수",en:"Number theory and counting"},
      {"zh-Hans":["因数分解","不同因数对","素数平方"],ko:["인수분해","서로 다른 인수쌍","소수의 제곱"],en:["factorization","distinct factor pairs","prime squares"]},
      {
        "ko": [
          "n=a+b+ab의 양변에 1을 더하면 n+1=(a+1)(b+1)입니다. 따라서 M=n+1은 서로 다르고 각각 2 이상인 두 정수의 곱이어야 합니다.",
          "소수는 그런 두 인수가 없고 소수의 제곱은 같은 인수만 두 개 나옵니다. 다른 합성수는 가장 작은 소인수 p로 나누면 몫이 p보다 크므로 조건을 만족합니다.",
          "M은 2부터 101까지 100개입니다. 색으로 표시한 소수 26개와 소수의 제곱 4개를 빼면 70개입니다."
        ],
        "en": [
          "Add 1 to n=a+b+ab to get n+1=(a+1)(b+1). So M=n+1 must have two unequal factors, both at least 2.",
          "A prime has no such factors, and a prime square has only equal factors above 1. For any other composite, divide by its least prime factor p. The quotient exceeds p, so the factor pair works.",
          "There are 100 values of M from 2 to 101. Remove the 26 primes and four prime squares marked on the grid. That leaves 70."
        ],
        "zh-Hans": [
          "在 n=a+b+ab 的两边加 1，得 n+1=(a+1)(b+1)。因此，M=n+1 必须是两个不同且都至少为 2 的整数之积。",
          "质数没有这样的因数对。质数的平方只有两个相等的非平凡因数。其他合数除以最小质因数 p 后，商大于 p，因此符合条件。",
          "从 2 到 101 共有 100 个 M。去掉表中标出的 26 个质数和 4 个质数的平方，剩下 70 个。"
        ]
      }),
    "2026|I|5": reviewedEntry(2026,"I",5,65,
      {"zh-Hans":"复数与旋转",ko:"복소수와 회전",en:"Complex numbers and rotation"},
      {"zh-Hans":["单位圆","旋转变换","复数模长"],ko:["단위원","회전변환","복소수의 절댓값"],en:["unit circle","rotation","complex modulus"]},
      {
        "ko": [
          "B=(0,0), A=(1,0)으로 놓습니다. A를 B를 중심으로 반시계 방향으로 θ만큼 돌리면 A′=(cos θ,sin θ)입니다.",
          "A′에서 B로 향하는 길이 1인 화살표를 A′를 중심으로 시계 방향으로 θ만큼 돌립니다. 왼쪽을 향하는 수평 화살표가 되므로 B′=(cos θ−1,sin θ)입니다.",
          "A와 B′의 가로 차는 cos θ−2, 세로 차는 sin θ입니다. 두 차를 제곱해 더하면 AB′²=5−4cos θ입니다.",
          "AB′=4/3이므로 5−4cos θ=16/9입니다. 따라서 cos θ=29/36이고 분자와 분모를 더하면 65입니다."
        ],
        "en": [
          "Put B=(0,0) and A=(1,0). Rotating A counterclockwise about B through θ gives A′=(cos θ,sin θ).",
          "The vector from A′ to B has length 1. Rotating it clockwise through θ about A′ points it horizontally left, so B′=(cos θ−1,sin θ).",
          "The horizontal and vertical differences from A to B′ are cos θ−2 and sin θ. Squaring both and adding gives AB′²=5−4cos θ.",
          "Since AB′=4/3, we have 5−4cos θ=16/9. Thus cos θ=29/36, and the numerator plus the denominator is 65."
        ],
        "zh-Hans": [
          "设 B=(0,0)，A=(1,0)。将 A 绕 B 逆时针旋转 θ，得到 A′=(cos θ,sin θ)。",
          "从 A′ 指向 B 的向量长度为 1。把它绕 A′ 顺时针旋转 θ 后，向量水平向左，所以 B′=(cos θ−1,sin θ)。",
          "从 A 到 B′ 的横坐标差为 cos θ−2，纵坐标差为 sin θ。两者平方相加得 AB′²=5−4cos θ。",
          "由于 AB′=4/3，得 5−4cos θ=16/9。所以 cos θ=29/36，分子与分母相加得 65。"
        ]
      }),
    "2026|I|6": reviewedEntry(2026,"I",6,441,
      {"zh-Hans":"对数与方程",ko:"로그와 방정식",en:"Logarithms and equations"},
      {"zh-Hans":["对数换元","韦达定理","正因数个数"],ko:["로그 치환","비에타 정리","양의 약수의 개수"],en:["logarithmic substitution","Vieta’s formulas","number of divisors"]},
      {
        "ko": [
          "t=log₂₀₂₆ x로 둡니다. 양변에 밑이 2026인 로그를 취하면 t²/20=log₂₀₂₆ 26+t입니다. 정리하면 t에 대한 이차방정식이 됩니다.",
          "판별식이 양수이므로 서로 다른 두 실근이 있습니다. 두 근의 합은 20이며 각 근에 대응하는 x는 2026을 밑으로 하는 거듭제곱입니다. 따라서 두 해의 곱 P는 2026²⁰입니다.",
          "2026=2×1013이고 1013은 소수입니다. 약수를 만들 때 두 소인수의 지수는 각각 0부터 20까지 독립적으로 고를 수 있습니다. 따라서 약수는 21×21=441개입니다."
        ],
        "en": [
          "Let t=log₂₀₂₆ x. Take logarithms to base 2026 on both sides to get t²/20=log₂₀₂₆ 26+t. Rearranging gives a quadratic in t.",
          "Its positive discriminant gives two real roots whose sum is 20. Each root gives a positive power of 2026 as a solution for x. Multiplying these powers gives P=2026²⁰.",
          "Factor 2026 as 2×1013, where 1013 is prime. A divisor of P can use each prime with any exponent from 0 to 20. There are 21×21=441 divisors."
        ],
        "zh-Hans": [
          "设 t=log₂₀₂₆ x。两边取以 2026 为底的对数，得 t²/20=log₂₀₂₆ 26+t。整理得关于 t 的一元二次方程。",
          "判别式为正，两个实根之和为 20。每个实根都对应一个以 2026 为底的幂，也就是一个正数解 x。因此所有解相乘得 P=2026²⁰。",
          "2026=2×1013，其中 1013 是质数。P 的每个因数都可独立选择两个质因数的指数，各有 0 到 20 共 21 种。所以因数有 21×21=441 个。"
        ]
      }),
    "2026|I|7": reviewedEntry(2026,"I",7,396,
      {"zh-Hans":"排列与循环",ko:"순열과 순환",en:"Permutations and cycles"},
      {"zh-Hans":["满射与双射","循环长度","容斥计数"],ko:["전사와 일대일 대응","순환의 길이","여집합 세기"],en:["surjections and bijections","cycle lengths","complement counting"]},
      {
        "ko": [
          "원소가 여섯 개인 집합에서 자기 자신으로 가는 전사함수는 일대일 대응입니다. 각 원소에 함수를 여섯 번 적용하면 출발 원소로 돌아와야 합니다.",
          "한 원소가 길이 k인 순환에 있으면 k번마다 돌아옵니다. 따라서 순환 길이는 6의 약수 1, 2, 3, 6입니다. 길이 4 또는 5인 순환은 제외합니다.",
          "제외할 순환 길이의 묶음은 4+1+1, 4+2, 5+1입니다. 순환 안의 시작점을 바꾸거나 길이 1인 두 순환의 순서를 바꿔도 같은 순열이므로, 중복을 나누면 각각 90, 90, 144개입니다.",
          "전체 순열은 720개입니다. 제외할 세 경우가 서로 겹치지 않으므로 빼면 720−90−90−144=396개입니다."
        ],
        "en": [
          "An onto function from a six-element set to itself is a bijection. Applying it six times must send every element back to itself.",
          "An element in a cycle of length k returns after each multiple of k applications. Thus the allowed lengths are 1, 2, 3 and 6. Exclude permutations with cycles of length 4 or 5.",
          "The excluded cycle types are 4+1+1, 4+2 and 5+1. Divide by the cyclic choices of starting point and by the order of the two fixed points when present. The counts are 90, 90 and 144.",
          "There are 720 permutations in all and the three excluded types are disjoint. Subtracting gives 720−90−90−144=396."
        ],
        "zh-Hans": [
          "六元素集合到自身的满射是一一对应。连续应用函数六次后，每个元素必须回到原处。",
          "在长度为 k 的循环中，每经过 k 步便回到原处。因此循环长度必须是 6 的因数，即 1、2、3、6。排除含长度 4 或 5 的循环的排列。",
          "被排除的循环类型是 4+1+1、4+2、5+1。更换循环起点，或调换两个不动点的顺序，都不会改变排列。除去重复后，各有 90、90、144 种。",
          "全部排列有 720 种，三类排除情况互不重叠。相减得 720−90−90−144=396。"
        ]
      }),
    "2026|I|8": reviewedEntry(2026,"I",8,244,
      {"zh-Hans":"数论与计数",ko:"정수론과 경우의 수",en:"Number theory and counting"},
      {"zh-Hans":["因数指数","模12","奇偶性"],ko:["약수의 지수","법 12","홀짝성"],en:["divisor exponents","modulo 12","parity"]},
      {
        "ko": [
          "17017=7×11×13×17입니다. 각 소인수의 지수는 0부터 17까지입니다. 12로 나누면 13의 나머지는 1이고, 나머지 세 소인수의 제곱도 나머지가 1입니다.",
          "7, 11, 17의 지수는 홀짝만 확인합니다. 홀수를 1로 쓰면 12로 나눈 나머지가 5인 조합은 (0,0,1)과 (1,1,0)입니다.",
          "세 지수는 홀짝을 정하면 각 9가지이고, 13의 지수는 18가지입니다. 두 조합을 모두 세면 N=2×9×9×9×18=26,244입니다.",
          "26,244를 1000으로 나눈 나머지는 끝 세 자리인 244입니다."
        ],
        "en": [
          "Factor 17017 as 7×11×13×17. Each exponent is between 0 and 17. Modulo 12, the factor 13 is 1 and the other three factors all square to 1.",
          "Only the parities of the exponents of 7, 11 and 17 matter. Write 1 for odd. The remainder is 5 only for (0,0,1) and (1,1,0).",
          "Each of the three prescribed parities allows 9 exponents, and the exponent of 13 has 18 choices. The two patterns give N=2×9×9×9×18=26,244.",
          "The last three digits of 26,244 give the remainder 244."
        ],
        "zh-Hans": [
          "将 17017 分解为 7×11×13×17，各指数可取 0 到 17。除以 12 时，13 的余数为 1，其余三个质因数的平方的余数也为 1。",
          "只需看 7、11、17 的指数的奇偶性。用 1 表示奇数。只有 (0,0,1) 与 (1,1,0) 的余数是 5。",
          "每个指定的奇偶性允许 9 个指数，13 的指数有 18 种选择。计算两个组合，得 N=2×9×9×9×18=26,244。",
          "26,244 除以 1000 的余数就是末三位 244。"
        ]
      }),
    "2026|I|9": reviewedEntry(2026,"I",9,29,
      {"zh-Hans":"条件概率与计数",ko:"조건부 확률과 경우의 수",en:"Conditional probability and counting"},
      {"zh-Hans":["条件样本空间","重复结果","有序结果"],ko:["조건부 표본공간","중복 결과","순서 있는 경우"],en:["conditional sample space","repeated outcomes","ordered outcomes"]},
      {
        "ko": [
          "i번째에 나온 면을 fᵢ라 둡니다. 2·4번 스티커가 보이려면 그 면이 각 차례 이후 다시 나오지 않아야 합니다. 6번 스티커는 마지막에 붙이므로 항상 보입니다.",
          "첫 두 번은 각각 6가지입니다. 3·4번째는 f₂를 피하므로 각 5가지이고, 5·6번째는 서로 다른 f₂와 f₄를 모두 피하므로 각 4가지입니다. 조건을 만족하는 결과는 14,400개입니다.",
          "빈 면이 하나면 다섯 면이 나오므로 오직 한 면만 두 번 나옵니다. 처음 나온 차례가 2 또는 4가 아닌 아홉 쌍이 가능합니다. 각 쌍에 다섯 면을 배치하는 방법은 720가지라 총 6480가지입니다.",
          "조건부확률은 6480/14400=9/20입니다. 분자와 분모를 더하면 29입니다."
        ],
        "en": [
          "Write fᵢ for the upper face on roll i. To keep stickers 2 and 4 visible, their faces must not recur after those rolls. Sticker 6 is always visible because it is placed last.",
          "Rolls 1 and 2 each have 6 choices. Rolls 3 and 4 avoid f₂, giving 5 each. Rolls 5 and 6 avoid both f₂ and f₄, giving 4 each. The condition admits 14,400 sequences.",
          "One blank face means five distinct faces and exactly one repeated pair. The first roll in that pair cannot be 2 or 4, leaving nine pairs. Assign five distinct faces in 720 ways per pair, giving 6480.",
          "The conditional probability is 6480/14400=9/20. The numerator plus the denominator is 29."
        ],
        "zh-Hans": [
          "用 fᵢ 表示第 i 次朝上的面。要让 2 号、4 号贴纸仍然可见，它们各自所在的面之后不能再出现。6 号贴纸最后贴上，始终可见。",
          "第 1、2 次各有 6 种选择。第 3、4 次避开 f₂，各有 5 种。第 5、6 次同时避开 f₂ 和 f₄，各有 4 种。因此共有 14,400 种。",
          "恰有一个空面表示有五个不同的面出现，其中一个出现两次。重复的一对中，较早的次数不能是 2 或 4，故有九对。每对有 720 种方法分配五个不同的面，共 6480 种。",
          "条件概率为 6480/14400=9/20。分子与分母之和为 29。"
        ]
      }),
    "2026|I|10": reviewedEntry(2026,"I",10,156,
      {"zh-Hans":"圆与旋转",ko:"원과 회전",en:"Circles and rotation"},
      {"zh-Hans":["外接圆半径","旋转矩阵","扇形三角形面积"],ko:["외접원의 반지름","회전변환","중심각을 이용한 삼각형 넓이"],en:["circumradius","rotation","area from central angles"]},
      {
        "ko": [
          "B=(0,0), C=(14,0), A=(5,12)로 놓으면 세 변의 길이가 주어진 조건을 만족합니다. BC의 수직이등분선 위에서 A와 B까지 거리가 같게 두면 외심 O=(7,33/8)입니다.",
          "AC의 방향은 (3,−4)와 나란합니다. 이를 (0,−5) 또는 (0,5) 방향으로 보내는 회전에서 (cos φ,sin φ)는 (4/5,−3/5) 또는 (−4/5,3/5)입니다.",
          "회전한 B′C′를 기준으로 벡터의 행렬식 부호를 확인합니다. 첫 회전에서 A′ 쪽은 168, B 쪽은 −189/4로 부호가 반대입니다. 두 번째 회전에서는 두 값이 모두 양수입니다.",
          "첫 회전의 점을 원래 점과 번갈아 A, A′, C, C′, B, B′ 순서로 이으면 육각형이 됩니다. 이 순서로 신발끈 공식을 쓰면 대각선 곱의 두 합은 −81/40과 2475/8입니다.",
          "두 합의 차의 절댓값을 2로 나누면 넓이는 1557/10=155.7입니다. 가장 가까운 정수는 156입니다."
        ],
        "en": [
          "Use B=(0,0), C=(14,0) and A=(5,12) to match the given lengths. The circumcentre lies on the perpendicular bisector of BC, and equal distances from A and B give O=(7,33/8).",
          "AC is parallel to (3,−4). Rotating that direction to (0,−5) or (0,5) gives (cos φ,sin φ) equal to (4/5,−3/5) or (−4/5,3/5).",
          "Use the determinant signs to test sides of B′C′. For the first rotation the values for A′ and B are 168 and −189/4, with opposite signs. Both are positive for the second rotation.",
          "Join A, A′, C, C′, B and B′ in that order using the first rotation. The two sums of diagonal products in the shoelace formula are −81/40 and 2475/8.",
          "Half the absolute difference is the area, 1557/10=155.7. The closest integer is 156."
        ],
        "zh-Hans": [
          "取 B=(0,0)、C=(14,0)、A=(5,12)，三边长度符合题意。外心在 BC 的垂直平分线上，令它到 A、B 的距离相等，得到 O=(7,33/8)。",
          "AC 与 (3,−4) 平行。把这个方向旋转到 (0,−5) 或 (0,5)，得到 (cos φ,sin φ) 可取 (4/5,−3/5) 或 (−4/5,3/5)。",
          "用行列式的符号判断点位于 B′C′ 的哪一侧。第一种旋转中，A′、B 的值分别为 168 和 −189/4，符号相反。第二种旋转中两值都为正。",
          "采用第一种旋转，依次连接 A、A′、C、C′、B、B′。用鞋带公式求得两组对角乘积的和分别为 −81/40 和 2475/8。",
          "两组和之差的绝对值除以 2，得面积 1557/10=155.7，最接近的整数为 156。"
        ]
      }),
    "2026|I|11": reviewedEntry(2026,"I",11,896,
      {"zh-Hans":"组合与图论",ko:"조합과 그래프",en:"Combinatorics and graphs"},
      {"zh-Hans":["网格图的度数","重排不等式","棋盘式安排"],ko:["격자 그래프의 차수","재배열 부등식","체커보드 배치"],en:["grid-graph degrees","rearrangement inequality","checkerboard placement"]},
      {
        "ko": [
          "이웃한 칸마다 큰 수는 더하고 작은 수는 뺍니다. 각 칸의 수 aᵥ에 붙는 계수 cᵥ는 작은 이웃 수에서 큰 이웃 수를 뺀 값입니다. 모든 변은 +1과 −1을 하나씩 만들므로 계수의 합은 0입니다.",
          "계수의 합이 0이므로 각 수에서 32.5를 빼도 M은 같습니다. 계수의 절댓값은 이웃 수 이하여서, M은 이웃 수에 |aᵥ−32.5|를 곱해 모두 더한 값 이하입니다.",
          "32.5에서 가장 먼 수를 이웃이 4개인 안쪽 칸에 놓을 때 상한이 커집니다. 그다음은 변 위의 칸, 마지막은 꼭짓점 칸입니다. 각 거리의 합이 828, 192, 4라서 상한은 4×828+3×192+2×4=3896입니다.",
          "그림처럼 작은 수와 큰 수를 체스판 모양으로 번갈아 놓습니다. 각 칸의 모든 이웃이 반대쪽에 있어 이웃 수만큼 차에 기여합니다. 따라서 상한 3896을 실제로 만들며 나머지는 896입니다."
        ],
        "en": [
          "Each edge adds its larger entry and subtracts its smaller one. A cell’s coefficient cᵥ counts smaller neighbours minus larger neighbours. The coefficients sum to zero because every edge contributes one +1 and one −1.",
          "Subtracting 32.5 from every entry leaves the weighted sum unchanged. Since |cᵥ| is at most the number of neighbours, M is bounded by the sum of neighbour counts times |aᵥ−32.5|.",
          "Match the largest deviations to interior cells, then to edge cells, then to corners. The deviation sums are 828, 192 and 4, giving an upper bound of 4×828+3×192+2×4=3896.",
          "Put the smaller and larger entries in alternating checkerboard colours, using those same deviation groups. Every neighbour has the opposite sign of deviation, so the bound is attained. The remainder of 3896 is 896."
        ],
        "zh-Hans": [
          "每对相邻格贡献较大的数减去较小的数。格 v 的系数 cᵥ 等于较小邻格数减去较大邻格数。每条边各给出一个 +1 和一个 −1，所以所有系数之和为零。",
          "各数同时减去 32.5 后，加权和保持不变。|cᵥ| 不超过邻格数，所以 M 不超过各格邻格数乘以 |aᵥ−32.5| 的总和。",
          "先把离 32.5 最远的数放进内部格，再放边格，最后放角格。三组偏差的和是 828、192、4，因此上界是 4×828+3×192+2×4=3896。",
          "按图把较小数和较大数交错放置，同时保留三个偏差组。每个邻格的偏差都与本格异号，所以上界可以达到。3896 除以 1000 的余数是 896。"
        ]
      }),
    "2026|I|12": reviewedEntry(2026,"I",12,161,
      {"zh-Hans":"空间几何与解析几何",ko:"입체도형과 좌표기하",en:"Solid and coordinate geometry"},
      {"zh-Hans":["球与平面相切","重心与对称","仿射函数"],ko:["구와 평면의 접함","무게중심과 대칭","일차함수의 평면적 확장"],en:["spheres tangent to a plane","centroid and reflection","affine functions"]},
      {
        "ko": [
          "밑면 접점 P에서 반지름 ρ만큼 위로 올라가면 구의 중심 S입니다. 둘째 평면을 n·X=c로 쓰고 단위 법선 n을 구 쪽으로 잡으면 중심과 평면의 거리는 n·S−c=ρ입니다.",
          "n의 세로 성분을 h라 두면 (1−h)ρ=n₁x+n₂y−c입니다. 두 평면이 다르므로 h≠1이고 반지름은 x, y의 일차식입니다. A, B, C의 반지름을 대입하면 g(x,y)=1+x/6+y/2입니다.",
          "A=(0,0), B=(6,0), C=(0,4)이므로 무게중심은 G=(2,4/3)입니다. 직선 BC의 방정식은 2x+3y=12입니다. G를 법선 방향으로 (8/13)(2,3)만큼 옮기면 대칭점 D=(42/13,124/39)입니다.",
          "D의 두 좌표를 반지름 식에 대입하면 r=1+21/39+62/39=122/39입니다. 분자와 분모의 합은 161입니다."
        ],
        "en": [
          "A sphere of radius ρ has its centre S directly above its contact point P at height ρ. Write the second plane as n·X=c with unit normal n pointing toward the spheres. Its distance from S is n·S−c=ρ.",
          "If h is the vertical component of n, then (1−h)ρ=n₁x+n₂y−c. The planes are distinct, so h≠1 and the radius is affine in x and y. From the radii at A, B and C, g(x,y)=1+x/6+y/2.",
          "With A=(0,0), B=(6,0), C=(0,4), the centroid is G=(2,4/3) and BC is 2x+3y=12. Adding (8/13)(2,3) to G reflects it across BC, giving D=(42/13,124/39).",
          "Putting D into the radius formula gives r=1+21/39+62/39=122/39. Add the numerator and denominator to get 161."
        ],
        "zh-Hans": [
          "半径为 ρ 的球，其球心 S 在切点 P 的正上方，高度为 ρ。把第二个平面写成 n·X=c，单位法向量 n 指向各球。球心到此平面的距离为 n·S−c=ρ。",
          "若 h 是 n 的竖直分量，则 (1−h)ρ=n₁x+n₂y−c。两平面不同，所以 h≠1，半径是 x、y 的一次式。代入 A、B、C 处的半径，得 g(x,y)=1+x/6+y/2。",
          "取 A=(0,0)、B=(6,0)、C=(0,4)，得重心 G=(2,4/3)，BC 的方程为 2x+3y=12。把 G 沿法向量移动 (8/13)(2,3)，得到镜像 D=(42/13,124/39)。",
          "把 D 的坐标代入半径公式，得 r=1+21/39+62/39=122/39。分子与分母相加是 161。"
        ]
      }),
    "2026|I|13": reviewedEntry(2026,"I",13,39,
      {"zh-Hans":"二项式系数与模运算",ko:"이항계수와 나머지",en:"Binomial coefficients and modular arithmetic"},
      {"zh-Hans":["循环卷积","费马小定理","二项式定理"],ko:["순환 합성곱","페르마 소정리","이항정리"],en:["cyclic convolution","Fermat’s little theorem","binomial theorem"]},
      {
        "ko": [
          "(1+x)¹⁰⁰⁰⁰의 xᵏ 계수는 이항계수입니다. x⁵⁰²를 1로 놓으면 지수가 502로 나눈 나머지로 줄어듭니다. 이때 xʳ에 모이는 계수의 합이 Sᵣ입니다.",
          "계수는 503으로 나눈 나머지만 봅니다. 503은 소수이므로 (1+x)⁵⁰³에서 양끝 두 항만 남습니다. x⁵⁰³은 x와 같고, 10000=19×503+443이므로 (1+x)⁴⁶²가 남습니다.",
          "0≤r≤462의 계수는 C(462,r)입니다. 팩토리얼에 503의 배수가 없으므로 이 계수는 503의 배수가 아닙니다. r이 462보다 크면 계수가 0입니다.",
          "따라서 r=463, 464, …, 501에 해당하는 Sᵣ만 503의 배수입니다. 개수는 501−463+1=39입니다."
        ],
        "en": [
          "The xᵏ coefficients of (1+x)¹⁰⁰⁰⁰ are the binomial coefficients. Setting x⁵⁰²=1 sends each exponent to its remainder modulo 502. The coefficients that collect at xʳ sum to Sᵣ.",
          "Reduce coefficients modulo the prime 503. The middle coefficients of (1+x)⁵⁰³ vanish, and x⁵⁰³ reduces to x. Since 10000=19×503+443, the resulting power is (1+x)⁴⁶².",
          "For 0≤r≤462 the coefficient is C(462,r). No factorial in this coefficient contains a factor 503, so the coefficient is nonzero modulo 503. Above degree 462 the coefficient is zero.",
          "Thus just r=463, 464, …, 501 gives multiples of 503. There are 501−463+1=39 such indices."
        ],
        "zh-Hans": [
          "(1+x)¹⁰⁰⁰⁰ 中 xᵏ 的系数为二项式系数。令 x⁵⁰²=1，各指数就化为除以 502 的余数。归到 xʳ 的系数之和是 Sᵣ。",
          "只看系数除以质数 503 的余数。(1+x)⁵⁰³ 的中间各系数均化为零，而 x⁵⁰³ 化为 x。由于 10000=19×503+443，最后得到 (1+x)⁴⁶²。",
          "0≤r≤462 时，系数为 C(462,r)。阶乘中不含质因数 503，所以该系数不是 503 的倍数。r 大于 462 时，系数为零。",
          "因此只有 r=463、464、…、501 对应的 Sᵣ 是 503 的倍数，共有 501−463+1=39 个。"
        ]
      }),
    "2026|I|14": reviewedEntry(2026,"I",14,681,
      {"zh-Hans":"向量与正多边形",ko:"벡터와 정다각형",en:"Vectors and regular polygons"},
      {"zh-Hans":["等角五边形","向量闭合","余弦定理"],ko:["등각오각형","벡터의 합","코사인 법칙"],en:["equiangular pentagon","vector closure","cosine identities"]},
      {
        "ko": [
          "등각오각형의 외각은 72°입니다. 변을 방향벡터 uₖ와 길이 sₖ의 곱으로 나타냅니다. Q는 변 길이 제곱의 합, P₁은 이웃한 두 변의 길이를 곱해 더한 값입니다.",
          "대각선 벡터는 이웃한 두 변 벡터의 합입니다. 대각선 다섯 개의 길이 제곱을 더하면 800=2Q+2cos72°·P₁입니다. Q=308이므로 2cos72°·P₁=184입니다.",
          "변 벡터를 이어 붙이면 제자리로 돌아오므로 합이 0입니다. 한 변 건너의 길이 곱의 합을 P₂라 두고 벡터 합의 제곱을 전개하면 0=308+184+2cos144°·P₂입니다. 따라서 2cos36°·P₂=492입니다.",
          "코사인 값을 대입하면 2P₁=184(√5+1), 2P₂=492(√5−1)입니다. 둘레의 제곱 Q+2P₁+2P₂는 676√5이므로 답은 681입니다."
        ],
        "en": [
          "Each exterior angle is 72°. Write a side vector as length sₖ times direction uₖ. Let Q sum the squares of side lengths and P₁ sum the products of adjacent lengths.",
          "A diagonal vector is the sum of two consecutive side vectors. Summing its squared length over the five diagonals gives 800=2Q+2cos72°·P₁. Since Q=308, the last term is 184.",
          "The side vectors close the polygon and sum to zero. Let P₂ sum the products one side apart. Squaring the vector sum gives 0=308+184+2cos144°·P₂. Therefore 2cos36°·P₂=492.",
          "The cosine values give 2P₁=184(√5+1) and 2P₂=492(√5−1). Thus the perimeter squared is Q+2P₁+2P₂=676√5, giving 681."
        ],
        "zh-Hans": [
          "等角五边形的每个外角为 72°。用边长 sₖ 与单位方向 uₖ 的乘积表示边向量。设各边长的平方和为 Q，各相邻边长乘积之和为 P₁。",
          "对角线向量等于相邻两条边向量之和。把五条对角线长度的平方相加，得 800=2Q+2cos72°·P₁。代入 Q=308，得最后一项为 184。",
          "五条边向量首尾相接，和为零。设相隔一条边的两边长乘积之和为 P₂。展开向量和的模长平方，得 0=308+184+2cos144°·P₂，因此 2cos36°·P₂=492。",
          "代入余弦值，得 2P₁=184(√5+1)、2P₂=492(√5−1)。所以周长的平方 Q+2P₁+2P₂=676√5，答案为 681。"
        ]
      }),
    "2026|I|15": reviewedEntry(2026,"I",15,83,
      {"zh-Hans":"组合与递推",ko:"조합과 점화식",en:"Combinatorics and recurrence"},
      {"zh-Hans":["网格闭合路径","卡特兰递推","递推关系"],ko:["격자 폐곡선","카탈랑 점화식","점화 관계"],en:["grid loops","Catalan recurrence","recurrence relation"]},
      {
        "ko": [
          "두 테두리가 겹치는 칸 없이 놓이려면 두 직사각형은 서로 떨어져 있거나 하나가 다른 하나 안에 들어갑니다. 따라서 가장 바깥 직사각형들이 격자를 나눕니다.",
          "짧은 변이 s인 직사각형은 테두리가 적어도 s/2개 필요합니다. 안쪽도 같은 방법으로 세고, 각 바깥 직사각형의 넓이를 짧은 변과 전체의 긴 변의 곱 이하로 잡으면 이 하한을 얻습니다. 같아지려면 각각 긴 변을 끝까지 채워 평행한 띠가 됩니다.",
          "세로가 더 긴 직사각형의 가로 길이를 2j로 둡니다. 첫 띠의 너비가 2i이면 테두리 안쪽의 가로 길이는 2i−2이고 남은 너비는 2j−2i입니다. 두 부분을 독립적으로 채워 F(i−1)F(j−i)가지입니다.",
          "빈 곳을 채우는 방법은 F(0)=1가지입니다. 첫 띠의 너비별로 더하면 F(j)=ΣF(i−1)F(j−i)가 됩니다. 차례로 계산하면 F(1)부터 F(5)까지 1, 2, 5, 14, 42입니다.",
          "정사각형은 한 겹을 두르면 S(j−1)가지입니다. 여러 띠로 나누면 두 방향에서 각각 F(j)−F(j−1)가지입니다. 차이를 차례대로 더하면 S(5)=1+2(42−1)=83입니다."
        ],
        "en": [
          "Rectangles whose boundary loops are disjoint must be nested or disjoint. The outermost rectangles therefore partition the grid.",
          "If the shorter side is s, at least s/2 loops are needed. Use induction inside each outer loop. Each outer rectangle’s area is at most its shorter side times the entire long side. Equality forces full-length parallel strips.",
          "For a taller rectangle of width 2j, take the first strip to have width 2i. Inside its loop remains width 2i−2, and beyond the strip remains width 2j−2i. Fill these independently in F(i−1)F(j−i) ways.",
          "Set F(0)=1 for an empty region. Sum over all widths of the first strip to get F(j)=ΣF(i−1)F(j−i). For j=1 through 5 these numbers are 1, 2, 5, 14 and 42.",
          "A square with one outer loop leaves S(j−1) fillings. Multiple strips give F(j)−F(j−1) fillings in each of the two orientations. Adding the successive differences gives S(5)=1+2(42−1)=83."
        ],
        "zh-Hans": [
          "两条边框没有重合的格子时，它们所围的矩形只能互不相交，或一个包含在另一个内部。因此最外层的矩形把整个网格分开。",
          "短边长为 s 的矩形至少需要 s/2 圈。对每条外圈的内部也用这个下界，并用它的短边乘大矩形的长边来估计面积。达到下界时，各外层矩形必须贯穿长边，形成平行长条。",
          "对宽为 2j 的竖长方形，设第一条宽 2i。边框内部宽 2i−2，长条以外还剩宽 2j−2i。两部分独立填法的乘积为 F(i−1)F(j−i)。",
          "空区域有 F(0)=1 种填法。把第一条的所有宽度所对应的填法相加，得 F(j)=ΣF(i−1)F(j−i)。j 从 1 到 5 时依次为 1、2、5、14、42。",
          "正方形若只有一条外圈，则内部有 S(j−1) 种填法。若分成多条，两个方向分别有 F(j)−F(j−1) 种。将这些差依次相加，得 S(5)=1+2(42−1)=83。"
        ]
      }),
  });

  function solutionFor(year, form, question) {
    return entries[`${Number(year)}|${String(form || "").toUpperCase()}|${Number(question)}`] || null;
  }

  function coverageForPaper(year, form) {
    const normalizedYear = Number(year);
    const normalizedForm = String(form || "").toUpperCase();
    const paperEntries = Object.values(entries).filter(function (entry) {
      return entry.year === normalizedYear && entry.form === normalizedForm;
    }).length;
    const reviewed = Object.values(entries).filter(function (entry) {
      return entry.year === normalizedYear && entry.form === normalizedForm
        && entry.review && entry.review.answerChecked === true
        && entry.review.independentDerivation === true && entry.review.referenceReviewed === true
        && ["ko", "en", "zh-Hans"].every(function (locale) {
          return Array.isArray(entry.explanation[locale]) && entry.explanation[locale].length > 0;
        });
    }).length;
    return Object.freeze({ authored: paperEntries, reviewed: reviewed, total: 15, complete: reviewed === 15 });
  }

  function coverageSummary() {
    const papers = [];
    for (let year = 2019; year <= 2026; year += 1) {
      ["I", "II"].forEach(function (form) {
        const coverage = coverageForPaper(year, form);
        papers.push(Object.freeze({ year: year, form: form, authored: coverage.authored, reviewed: coverage.reviewed, total: coverage.total, complete: coverage.complete }));
      });
    }
    const reviewed = papers.reduce(function (sum, paper) { return sum + paper.reviewed; }, 0);
    return Object.freeze({ reviewed: reviewed, total: papers.length * 15, complete: reviewed === papers.length * 15, papers: Object.freeze(papers) });
  }

  root.GFIELDAIMEChineseSolutions = Object.freeze({
    schemaVersion: "1.0.0",
    scope: Object.freeze({ firstYear: 2019, lastYear: 2026, formsPerYear: Object.freeze(["I", "II"]), itemsPerForm: 15 }),
    entryCount: Object.keys(entries).length,
    solutionFor: solutionFor,
    coverageForPaper: coverageForPaper,
    coverageSummary: coverageSummary
  });
})(typeof window !== "undefined" ? window : globalThis);
