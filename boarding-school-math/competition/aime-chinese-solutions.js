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
          "用小时表示时间，两种速度对应9/s+t/60=4和9/(s+2)+t/60=12/5。相减消去停留时间，得到9/s−9/(s+2)=8/5，即18/[s(s+2)]=8/5，所以s(s+2)=45/4。",
          "解二次方程s²+2s−45/4=0，取正根s=5/2。代回得t/60=4−9/(5/2)=2/5，因此t=24分钟。",
          "速度为s+1/2=3千米/小时时，步行需9/3=3小时。加上24分钟停留，总时间为180+24=204分钟。"
        ]),
        ko: Object.freeze([
          "시간을 시간 단위로 두면 두 조건은 9/s+t/60=4와 9/(s+2)+t/60=12/5입니다. 두 식을 빼면 정지 시간이 없어져 9/s−9/(s+2)=8/5, 즉 18/[s(s+2)]=8/5입니다. 따라서 s(s+2)=45/4입니다.",
          "이차방정식 s²+2s−45/4=0의 양의 해는 s=5/2입니다. 처음 식에 대입하면 t/60=4−9/(5/2)=2/5이므로 t=24분입니다.",
          "속도가 s+1/2=3 km/h이면 걷는 데 9/3=3시간이 걸립니다. 정지 시간 24분을 더하면 총 204분입니다."
        ]),
        en: Object.freeze([
          "Measure time in hours. The two conditions are 9/s+t/60=4 and 9/(s+2)+t/60=12/5. Subtracting eliminates the stop time: 9/s−9/(s+2)=8/5, so 18/[s(s+2)]=8/5 and s(s+2)=45/4.",
          "The positive root of s²+2s−45/4=0 is s=5/2. Substitution gives t/60=4−9/(5/2)=2/5, hence t=24 minutes.",
          "At speed s+1/2=3 km/h, the 9-kilometer walk takes 3 hours. Including the 24-minute stop, the total is 204 minutes."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|2": Object.freeze({
      year: 2024, form: "I", question: 2, answer: "25",
      domainByLocale: Object.freeze({ "zh-Hans": "对数与代数", ko: "로그와 대수", en: "Logarithms and algebra" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["对数指数性质", "互反对数"]), ko: Object.freeze(["로그의 지수 성질", "역수 관계인 로그"]), en: Object.freeze(["logarithm power rule", "reciprocal logarithms"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "由logₓ(yˣ)=10和logᵧ(x⁴ʸ)=10，把指数提到前面，得到x·logₓy=10和4y·logᵧx=10。",
          "两式相乘，并用logₓy·logᵧx=1，得到4xy=100。因此xy=25。"
        ]),
        ko: Object.freeze([
          "logₓ(yˣ)=10, logᵧ(x⁴ʸ)=10에서 로그의 지수 성질을 적용하면 x·logₓy=10, 4y·logᵧx=10입니다.",
          "두 식을 곱하고 logₓy·logᵧx=1을 사용하면 4xy=100입니다. 따라서 xy=25입니다."
        ]),
        en: Object.freeze([
          "Apply the power rule to logₓ(yˣ)=10 and logᵧ(x⁴ʸ)=10. This gives x·logₓy=10 and 4y·logᵧx=10.",
          "Multiply the equations and use logₓy·logᵧx=1. Then 4xy=100, so xy=25."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|3": Object.freeze({
      year: 2024, form: "I", question: 3, answer: "809",
      domainByLocale: Object.freeze({ "zh-Hans": "组合游戏", ko: "조합 게임", en: "Combinatorial game" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["必胜与必败位置", "模运算", "策略"]), ko: Object.freeze(["필승·필패 위치", "나머지", "전략"]), en: Object.freeze(["winning and losing positions", "modular arithmetic", "strategy"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把轮到行动者无法获胜的筹码数称为必败位置。n=0是必败位置。若n≡0或2（mod 5），取走1或4枚会留下模5为1、3、4的数，不会落到必败位置；若n≡1、3、4，则分别取走1、1、4枚即可把对手送到模5为0或2的位置。故必败位置恰为n≡0或2（mod 5）。",
          "Bob有必胜策略，当且仅当初始n对先手Alice是必败位置。1至2024中5的倍数有⌊2024/5⌋=404个；模5余2的正整数从2到2022，共405个。总数为404+405=809。"
        ]),
        ko: Object.freeze([
          "차례인 사람이 최선으로 해도 질 위치를 필패 위치라 부릅니다. n=0은 필패입니다. n≡0 또는 2 (mod 5)에서 1개나 4개를 가져가면 남은 수는 나머지가 1,3,4가 되어 필패 위치가 되지 않습니다. 반대로 n≡1,3,4이면 각각 1,1,4개를 가져가 상대를 나머지 0 또는 2인 위치로 보낼 수 있습니다. 따라서 필패 위치는 정확히 n≡0 또는 2 (mod 5)입니다.",
          "Bob이 이기는 것은 처음 n개에서 선공 Alice가 필패 위치에 있을 때입니다. 1부터 2024까지 5의 배수는 404개이고, 나머지가 2인 양의 정수는 2부터 2022까지 405개입니다. 합계는 809개입니다."
        ]),
        en: Object.freeze([
          "Call a position losing if the player to move cannot win with best play. Zero is losing. From n≡0 or 2 (mod 5), removing 1 or 4 leaves a residue of 1, 3, or 4, never another losing residue. From n≡1, 3, or 4, removing 1, 1, or 4 respectively moves the opponent to residue 0 or 2. Thus the losing positions are exactly n≡0 or 2 (mod 5).",
          "Bob has a winning strategy exactly when the initial position is losing for Alice. There are ⌊2024/5⌋=404 positive multiples of 5 up to 2024, and 405 positive integers congruent to 2 modulo 5, from 2 to 2022. The total is 809."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|4": Object.freeze({
      year: 2024, form: "I", question: 4, answer: "116",
      domainByLocale: Object.freeze({ "zh-Hans": "条件概率", ko: "조건부확률", en: "Conditional probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["组合", "条件概率"]), ko: Object.freeze(["조합", "조건부확률"]), en: Object.freeze(["combinations", "conditional probability"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "全部抽取结果共有C(10,4)=210种。若恰好有k个号码与Jen的4个号码重合，抽法数为C(4,k)C(6,4−k)。",
          "中奖要求至少重合2个，因此中奖抽法数为C(4,2)C(6,2)+C(4,3)C(6,1)+C(4,4)C(6,0)=90+24+1=115。头奖只有完全抽中Jen选的4个号码这一种结果。",
          "条件概率为(1/210)/(115/210)=1/115，所以m+n=1+115=116。"
        ]),
        ko: Object.freeze([
          "가능한 추첨 결과는 모두 C(10,4)=210가지입니다. Jen의 번호 4개 중 k개가 뽑히는 경우는 C(4,k)C(6,4−k)가지입니다.",
          "당첨은 두 개 이상 겹치는 경우이므로 당첨 조합은 C(4,2)C(6,2)+C(4,3)C(6,1)+C(4,4)C(6,0)=90+24+1=115가지입니다. 최고상은 네 번호가 모두 일치하는 한 가지 경우입니다.",
          "조건부확률은 (1/210)/(115/210)=1/115이므로 m+n=1+115=116입니다."
        ]),
        en: Object.freeze([
          "There are C(10,4)=210 equally likely draws. If exactly k of the four drawn numbers match Jen's choices, the count is C(4,k)C(6,4−k).",
          "A prize requires at least two matches, so  C(4,2)C(6,2)+C(4,3)C(6,1)+C(4,4)C(6,0)=90+24+1=115 draws win a prize. Exactly one draw wins the grand prize by matching all four numbers.",
          "Thus the conditional probability is (1/210)/(115/210)=1/115, and m+n=1+115=116."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|5": Object.freeze({
      year: 2024, form: "I", question: 5, answer: "104",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与圆", ko: "좌표기하와 원", en: "Coordinate geometry and circles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["矩形", "圆心与垂直平分线", "距离公式"]), ko: Object.freeze(["직사각형", "원의 중심과 수직이등분선", "거리 공식"]), en: Object.freeze(["rectangles", "circle centers and perpendicular bisectors", "distance formula"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "将DF所在直线设为x轴，取D=(0,0)、C=(107,0)、A=(0,−16)。令DE=e，则E=(e,0)、F=(e+184,0)、H=(e,17)、G=(e+184,17)。",
          "圆心O在AD的垂直平分线上，故y坐标为−8；也在HG的垂直平分线上，故O=(e+92,−8)。因为O到D和H距离相等，(e+92)²+8²=92²+25²=9089。因此(e+92)²=9025。",
          "e+92为正，所以e+92=95，得到DE=e=3。于是CE=DC−DE=107−3=104。"
        ]),
        ko: Object.freeze([
          "DF가 놓인 직선을 x축으로 두고 D=(0,0), C=(107,0), A=(0,−16)으로 둡니다. DE=e라 하면 E=(e,0), F=(e+184,0), H=(e,17), G=(e+184,17)입니다.",
          "원의 중심 O는 AD의 수직이등분선 위에 있으므로 y=−8이고, HG의 수직이등분선 위에도 있으므로 O=(e+92,−8)입니다. OD=OH를 이용하면 (e+92)²+8²=92²+25²=9089, 따라서 (e+92)²=9025입니다.",
          "e+92는 양수이므로 e+92=95, DE=3입니다. 따라서 CE=DC−DE=107−3=104입니다."
        ]),
        en: Object.freeze([
          "Put line DF on the x-axis and set D=(0,0), C=(107,0), and A=(0,−16). Let DE=e. Then E=(e,0), F=(e+184,0), H=(e,17), and G=(e+184,17).",
          "The circle center O lies on the perpendicular bisector of AD, so its y-coordinate is −8, and on the perpendicular bisector of HG, so O=(e+92,−8). Equating OD and OH gives (e+92)²+8²=92²+25²=9089, hence (e+92)²=9025.",
          "Since e+92 is positive, e+92=95, so DE=3. Therefore CE=DC−DE=107−3=104."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|6": Object.freeze({
      year: 2024, form: "I", question: 6, answer: "294",
      domainByLocale: Object.freeze({ "zh-Hans": "格点路径", ko: "격자 경로", en: "Grid paths" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["有序正整数分拆", "路径转向计数"]), ko: Object.freeze(["순서 있는 양의 정수 분할", "경로의 방향 전환 세기"]), en: Object.freeze(["compositions into positive integers", "counting path turns"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "每条路径由若干段最长的直线行走组成；转向4次正好对应5段，方向在向右和向上之间交替。",
          "若从向右开始，三段向右的正整数长度之和为8，分法有C(7,2)=21；两段向上的正整数长度之和为8，分法有C(7,1)=7。独立选择后共有21·7=147条。",
          "从向上开始的路径数量相同，故总数为2·147=294。"
        ]),
        ko: Object.freeze([
          "각 경로는 방향이 바뀌지 않는 최대 구간들로 나뉩니다. 네 번 방향을 바꾸려면 총 다섯 구간이고, 오른쪽과 위쪽 방향이 번갈아 나옵니다.",
          "오른쪽으로 시작하면 오른쪽 세 구간의 양의 길이 합이 8이므로 분할은 C(7,2)=21가지입니다. 위쪽 두 구간의 양의 길이 합도 8이므로 C(7,1)=7가지입니다. 서로 독립적으로 고르면 21·7=147가지입니다.",
          "위쪽으로 시작하는 경로도 대칭적으로 147가지이므로 전체는 2·147=294가지입니다."
        ]),
        en: Object.freeze([
          "Split each path into maximal straight runs. Four turns mean five runs, alternating between rightward and upward moves.",
          "If the path starts rightward, the three positive rightward run lengths sum to 8, giving C(7,2)=21 compositions. The two positive upward run lengths also sum to 8, giving C(7,1)=7 compositions. This yields 21·7=147 paths.",
          "Starting upward gives the same count by symmetry, so the total is 2·147=294."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|7": Object.freeze({
      year: 2024, form: "I", question: 7, answer: "540",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与三角形式", ko: "복소수와 삼각형식", en: "Complex numbers and trigonometric form" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["复数的极坐标形式", "正弦线性组合的最大值"]), ko: Object.freeze(["복소수의 극형식", "사인·코사인 선형결합의 최댓값"]), en: Object.freeze(["polar form of a complex number", "maximum of a sine-cosine linear combination"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令z=4(cosθ+i sinθ)，则1/z=(cosθ−i sinθ)/4。第一项(75+117i)z的实部是300cosθ−468sinθ；第二项(96+144i)/z的实部是24cosθ+36sinθ。",
          "相加得到324cosθ−432sinθ。对任意θ，a cosθ+b sinθ的最大值为√(a²+b²)，因为它是向量(a,b)与单位向量(cosθ,sinθ)的点积。故最大值√(324²+432²)=108·5=540。"
        ]),
        ko: Object.freeze([
          "z=4(cosθ+i sinθ)로 두면 1/z=(cosθ−i sinθ)/4입니다. 첫째 항 (75+117i)z의 실수부는 300cosθ−468sinθ이고, 둘째 항 (96+144i)/z의 실수부는 24cosθ+36sinθ입니다.",
          "합하면 324cosθ−432sinθ입니다. a cosθ+b sinθ의 최댓값은 (a,b)와 단위벡터 (cosθ,sinθ)의 내적에서 √(a²+b²)이므로, 최댓값은 √(324²+432²)=108·5=540입니다."
        ]),
        en: Object.freeze([
          "Write z=4(cosθ+i sinθ), so 1/z=(cosθ−i sinθ)/4. The real part of (75+117i)z is 300cosθ−468sinθ; the real part of (96+144i)/z is 24cosθ+36sinθ.",
          "Their sum is 324cosθ−432sinθ. The maximum of a cosθ+b sinθ is √(a²+b²), by viewing it as the dot product of (a,b) with a unit vector. Thus the maximum is √(324²+432²)=108·5=540."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|8": Object.freeze({
      year: 2024, form: "I", question: 8, answer: "197",
      domainByLocale: Object.freeze({ "zh-Hans": "切圆与三角函数", ko: "접하는 원과 삼각비", en: "Tangent circles and trigonometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["삼각형 내부의 접원 배열", "각의 이등분선", "내접원의 반지름"]), ko: Object.freeze(["삼각형 안의 접하는 원 배열", "각의 이등분선", "내접원의 반지름"]), en: Object.freeze(["chains of tangent circles in a triangle", "angle bisectors", "inradius"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设K=cot(B/2)+cot(C/2)。半径ρ的圆与BC及AB相切时，圆心到B的沿边水平距离为ρcot(B/2)；右端同理为ρcot(C/2)。n个相切圆的圆心间有n−1段长度2ρ，因此BC=ρK+2ρ(n−1)。",
          "代入半径34、个数8，以及半径1、个数2024，得到BC=34K+476=K+4046，所以K=1190/11，BC=45696/11。内切圆对应n=1，故r=BC/K=192/5，m+n=197。"
        ]),
        ko: Object.freeze([
          "K=cot(B/2)+cot(C/2)라 두겠습니다. 반지름 ρ인 원이 BC와 AB에 접하면 원의 중심에서 B까지 변을 따라 잰 거리는 ρcot(B/2)이고, C 쪽도 같은 방식입니다. 서로 접하는 n개의 원 중심 사이에는 길이 2ρ인 구간이 n−1개이므로 BC=ρK+2ρ(n−1)입니다.",
          "반지름 34인 원 8개와 반지름 1인 원 2024개를 대입하면 BC=34K+476=K+4046입니다. 따라서 K=1190/11, BC=45696/11입니다. 내접원은 n=1인 경우이므로 r=BC/K=192/5이고 m+n=197입니다."
        ]),
        en: Object.freeze([
          "Let K=cot(B/2)+cot(C/2). For a circle of radius ρ tangent to BC and AB, its center is ρcot(B/2) units along BC from B; the analogous distance at C is ρcot(C/2). The n circle centers add n−1 gaps of length 2ρ, so BC=ρK+2ρ(n−1).",
          "Using 8 circles of radius 34 and 2024 circles of radius 1 gives BC=34K+476=K+4046. Hence K=1190/11 and BC=45696/11. The incircle is the n=1 case, so r=BC/K=192/5 and m+n=197."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|9": Object.freeze({
      year: 2024, form: "I", question: 9, answer: "480",
      domainByLocale: Object.freeze({ "zh-Hans": "双曲线与极值", ko: "쌍곡선과 극값", en: "Hyperbolas and extrema" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["菱形对角线", "双曲线交点", "单调性"]), ko: Object.freeze(["마름모의 대각선", "쌍곡선과 직선의 교점", "단조성"]), en: Object.freeze(["rhombus diagonals", "line-hyperbola intersections", "monotonicity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "菱形的对角线在原点互相垂直且平分。令BD所在直线斜率为m，并写B=(x,mx)，则代入双曲线得x²=120/(6−5m²)，故BD²=4x²(1+m²)=480(1+m²)/(6−5m²)。",
          "另一条对角线AC的斜率为−1/m。两条直线都与双曲线相交要求5/6<m²<6/5。在此区间内，上式关于m²严格递增；当m²趋近5/6时，BD²趋近480，但端点不允许取到。因此所有可行值都大于480且可任意接近480，所求最大下界为480。"
        ]),
        ko: Object.freeze([
          "마름모의 대각선은 원점에서 서로 수직으로 이등분됩니다. BD의 기울기를 m이라 하고 B=(x,mx)로 두면 쌍곡선 식에서 x²=120/(6−5m²)입니다. 따라서 BD²=4x²(1+m²)=480(1+m²)/(6−5m²)입니다.",
          "다른 대각선 AC의 기울기는 −1/m입니다. 두 대각선 모두 쌍곡선과 만나려면 5/6<m²<6/5입니다. 이 범위에서 BD²는 m²에 따라 엄격히 증가합니다. m²가 5/6에 가까워질 때 BD²는 480에 가까워지지만 그 끝값은 허용되지 않습니다. 그러므로 가능한 모든 BD²보다 작은 수 중 최댓값은 480입니다."
        ]),
        en: Object.freeze([
          "A rhombus has perpendicular diagonals that bisect each other at the origin. Let BD have slope m and write B=(x,mx). Substitution into the hyperbola gives x²=120/(6−5m²), so BD²=4x²(1+m²)=480(1+m²)/(6−5m²).",
          "The other diagonal AC has slope −1/m. Both lines meet the hyperbola only when 5/6<m²<6/5. On this interval BD² is strictly increasing in m². It approaches 480 as m² approaches 5/6, but the endpoint is excluded. Thus every possible BD² exceeds 480 and can be arbitrarily close to it; the requested largest lower bound is 480."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|10": Object.freeze({
      year: 2024, form: "I", question: 10, answer: "113",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与相似", ko: "원과 닮음", en: "Circles and similarity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["切弦定理", "余弦定理", "托勒密定理"]), ko: Object.freeze(["접선과 현의 정리", "코사인 법칙", "톨레미 정리"]), en: Object.freeze(["tangent-chord theorem", "law of cosines", "Ptolemy's theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "由余弦定理，cos A=(5²+10²−9²)/(2·5·10)=11/25。切弦定理给出△DBP∼△DAB及△DCP∼△DAC；又DB=DC，所以BP:CP=AB:AC=1:2。设BP=t、CP=2t。",
          "∠BPC=180°−A，因此余弦定理给出81=t²+4t²+4t²cos A=(169/25)t²，得t=45/13。对圆内接四边形ABPC用托勒密定理：9·AP=5·(2t)+10·t=20t，所以AP=100/13，m+n=113。"
        ]),
        ko: Object.freeze([
          "코사인 법칙으로 cos A=(5²+10²−9²)/(2·5·10)=11/25입니다. 접선과 현의 정리를 적용하면 △DBP∼△DAB, △DCP∼△DAC이고, DB=DC이므로 BP:CP=AB:AC=1:2입니다. BP=t, CP=2t로 둡니다.",
          "∠BPC=180°−A이므로 코사인 법칙에서 81=t²+4t²+4t²cos A=(169/25)t², 따라서 t=45/13입니다. 원에 내접하는 사각형 ABPC에 톨레미 정리를 적용하면 9·AP=5·(2t)+10·t=20t입니다. 따라서 AP=100/13이고 m+n=113입니다."
        ]),
        en: Object.freeze([
          "The law of cosines gives cos A=(5²+10²−9²)/(2·5·10)=11/25. The tangent-chord theorem gives △DBP∼△DAB and △DCP∼△DAC. Since DB=DC, BP:CP=AB:AC=1:2. Set BP=t and CP=2t.",
          "Because angle BPC is 180°−A, the law of cosines yields 81=t²+4t²+4t²cos A=(169/25)t², so t=45/13. Ptolemy's theorem for cyclic quadrilateral ABPC gives 9·AP=5·(2t)+10·t=20t. Thus AP=100/13 and m+n=113."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|11": Object.freeze({
      year: 2024, form: "I", question: 11, answer: "371",
      domainByLocale: Object.freeze({ "zh-Hans": "有限概率与计数", ko: "유한 확률과 경우의 수", en: "Finite probability and counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["회전 작용", "교집합 중복 세기", "집합 분류"]), ko: Object.freeze(["회전 작용", "교집합의 중복 세기", "집합 분류"]), en: Object.freeze(["rotations of a set", "counting overlaps", "set classification"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设蓝色顶点集合为B，大小为b。旋转k成功当且仅当(B+k)∩B为空；这要求b≤4。对所有8种旋转求和|B∩(B+k)|，每个B×B中的有序顶点对恰好计一次，总和为b²；恒等旋转贡献b，所以其余7项总和为b²−b。",
          "当b≤3时，非零旋转的重合数总和至多6，小于7，故至少一个旋转重合为0。这样的染色数为C(8,0)+C(8,1)+C(8,2)+C(8,3)=93。",
          "当b=4时，成功旋转必须把B送到其补集。奇数步长旋转只能对应偶数顶点集或奇数顶点集，共2种；步长2或6时有4种；半周旋转4时，每对对径顶点选一个，共2⁴=16种。这三类互不重叠，合计22种。总成功数115，概率115/256，因此m+n=371。"
        ]),
        ko: Object.freeze([
          "파란 꼭짓점 집합을 B, 그 크기를 b라 하겠습니다. k칸 회전이 성공할 조건은 (B+k)∩B=∅이며, 그러려면 b≤4입니다. 8가지 회전에 대해 |B∩(B+k)|를 모두 더하면 B×B의 순서쌍이 각각 한 번씩 세어져 합은 b²입니다. 항등 회전의 겹침은 b이므로 나머지 7개 회전의 겹침 합은 b²−b입니다.",
          "b≤3이면 이 합은 최대 6으로 7개 회전보다 작으므로, 겹침이 0인 회전이 적어도 하나 있습니다. 이런 색칠 수는 C(8,0)+C(8,1)+C(8,2)+C(8,3)=93입니다.",
          "b=4이면 성공 회전은 B를 여집합으로 보내야 합니다. 홀수 칸 회전은 짝수 번호 집합 또는 홀수 번호 집합 2가지, 2칸·6칸 회전은 4가지, 반 바퀴 회전은 서로 마주 보는 네 쌍에서 하나씩 골라 2⁴=16가지입니다. 세 경우는 서로 겹치지 않아 22가지입니다. 성공 색칠은 총 115가지이고 확률은 115/256이므로 m+n=371입니다."
        ]),
        en: Object.freeze([
          "Let B be the set of blue vertices, with size b. Rotation by k succeeds exactly when (B+k)∩B is empty, which requires b≤4. Summing |B∩(B+k)| over all 8 rotations counts each ordered pair in B×B once, for a total of b². The identity rotation contributes b, so the other 7 overlaps sum to b²−b.",
          "If b≤3, that sum is at most 6, so at least one of the 7 nonidentity rotations has no overlap. The number of these colorings is C(8,0)+C(8,1)+C(8,2)+C(8,3)=93.",
          "For b=4, a successful rotation must send B to its complement. An odd shift gives the even or odd vertices (2 sets); a shift of 2 or 6 gives 4 sets; a half-turn chooses one vertex from each antipodal pair, giving 2⁴=16 sets. These families are disjoint, for 22 sets. Thus 115 of 256 colorings work, so m+n=371."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|12": Object.freeze({
      year: 2024, form: "I", question: 12, answer: "385",
      domainByLocale: Object.freeze({ "zh-Hans": "函数图像与交点计数", ko: "함수 그래프와 교점 세기", en: "Function graphs and intersection counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["绝对值分段函数", "单调分支", "交点唯一性"]), ko: Object.freeze(["절댓값 조각함수", "단조 구간", "교점의 유일성"]), en: Object.freeze(["piecewise absolute-value functions", "monotone arcs", "intersection uniqueness"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令φ(u)=4||u−1/2|−1/4|。当u从0增至1时，φ依次经过1、0、1、0、1；折点为1/4、1/2、3/4。因此在单位正方形中，第一条曲线分成16个单调弧，第二条分成24个单调弧。交点只能位于[0,1]²，边界上只有(1,1)一个交点。",
          "把每个竖弧与每个横弧配对，共384对。除两条都以(1,1)为端点的特殊配对外，端点处一条弧从0到1或从1到0，另一条弧的反函数值留在[0,1]内，故端点差异号，每对至少有一个交点。若同一普通配对有两个交点，利用|sin q−sin p|≥(2√2/π)(q−p)cos q及φ(w)=h时w≤(3+h)/4，可推出192√(uv)≤1，其中u=min(1−x)、v=min(1−y)取于这两个交点。",
          "若该配对不在最后的竖条，边界与相邻条的位置给出u≥arcsin(1/4)/(2π)>1/(8π)及v≥u/(12π)，从而192√(uv)>1；若不在最后的横条，则v≥arccos(3/4)/(3π)>1/(6π)、u≥v/(8π)，也推出192√(uv)>1。矛盾，所以每个普通配对恰有一个交点，计383个。",
          "特殊配对在(1,1)之外还有一个内部交点。令u=1−x、v=1−y，则方程化为u=U(v)=arcsin(v/4)/(2π)与u=W(v)=8sin²(3πv/2)。由正弦差公式可得，对v₂>v₁>0，W(v₂)/W(v₁)≥(1+3δ/4)²而U(v₂)/U(v₁)≤1+4δ/3，δ=(v₂−v₁)/v₁；故W/U严格递增。它从0附近的小于1变到条带端点处的大于1，恰有一个正根。总交点数为383+2=385。"
        ]),
        ko: Object.freeze([
          "φ(u)=4||u−1/2|−1/4|라 두면 u가 0에서 1로 증가할 때 φ는 1,0,1,0,1을 차례로 지나며 꺾이는 점은 1/4, 1/2, 3/4입니다. 따라서 단위 정사각형에서 첫 그래프는 단조 호 16개, 둘째 그래프는 24개로 나뉩니다. 교점은 [0,1]² 안에 있고 경계에서는 (1,1)만 교점입니다.",
          "세로 호와 가로 호의 조합은 384쌍입니다. 두 호가 모두 (1,1)을 끝점으로 갖는 특별한 한 쌍을 빼면, 한 호와 다른 호의 역함수는 양 끝에서 부호가 달라 연속성에 의해 각 쌍에 교점이 적어도 하나 있습니다. 같은 일반 쌍에 교점이 둘 있다고 가정하고 |sin q−sin p|≥(2√2/π)(q−p)cos q 및 φ(w)=h일 때 w≤(3+h)/4를 적용하면 192√(uv)≤1을 얻습니다. 여기서 u=min(1−x), v=min(1−y)는 두 교점에서의 최솟값입니다.",
          "일반 쌍이 마지막 세로 띠가 아니라면 u≥arcsin(1/4)/(2π)>1/(8π), v≥u/(12π)이므로 192√(uv)>1입니다. 마지막 가로 띠가 아니라면 v≥arccos(3/4)/(3π)>1/(6π), u≥v/(8π)이어서 역시 192√(uv)>1입니다. 모순이므로 일반 쌍마다 교점은 정확히 하나이고, 총 383개입니다.",
          "특별한 쌍에는 (1,1) 외에 내부 교점 하나가 더 있습니다. u=1−x, v=1−y라 놓으면 u=U(v)=arcsin(v/4)/(2π), u=W(v)=8sin²(3πv/2)입니다. 정현차 공식으로 v₂>v₁>0일 때 W(v₂)/W(v₁)≥(1+3δ/4)², U(v₂)/U(v₁)≤1+4δ/3 (δ=(v₂−v₁)/v₁)임을 얻어 W/U가 엄격히 증가함을 보입니다. 이 비는 0 근처에서 1보다 작고 띠 끝에서 1보다 크므로 양의 해가 정확히 하나입니다. 전체는 383+2=385개입니다."
        ]),
        en: Object.freeze([
          "Let φ(u)=4||u−1/2|−1/4|. As u increases from 0 to 1, φ runs through 1,0,1,0,1, with corners at 1/4, 1/2, and 3/4. Thus the first graph has 16 monotone arcs in the unit square and the second has 24. All intersections lie in [0,1]², and the only boundary intersection is (1,1).",
          "Pair each vertical arc with each horizontal arc, giving 384 pairs. Except for the special pair whose two arcs end at (1,1), endpoint signs differ between one arc and the inverse of the other, so continuity gives at least one intersection per pair. If an ordinary pair had two intersections, the sine difference bound |sin q−sin p|≥(2√2/π)(q−p)cos q together with w≤(3+h)/4 whenever φ(w)=h implies 192√(uv)≤1, where u=min(1−x) and v=min(1−y) over those two points.",
          "For a pair outside the last vertical strip, u≥arcsin(1/4)/(2π)>1/(8π) and v≥u/(12π), forcing 192√(uv)>1. Outside the last horizontal strip, v≥arccos(3/4)/(3π)>1/(6π) and u≥v/(8π), again forcing 192√(uv)>1. Both contradict the necessary bound. Each ordinary pair therefore contributes exactly one point: 383 total.",
          "The special pair has one more interior point besides (1,1). Set u=1−x and v=1−y; its equations become u=U(v)=arcsin(v/4)/(2π) and u=W(v)=8sin²(3πv/2). The sine difference formula gives, for v₂>v₁>0, W(v₂)/W(v₁)≥(1+3δ/4)² and U(v₂)/U(v₁)≤1+4δ/3, where δ=(v₂−v₁)/v₁. Hence W/U is strictly increasing. It is below 1 near zero and above 1 at the strip's other endpoint, so there is exactly one positive root. The total is 383+2=385."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|13": Object.freeze({
      year: 2024, form: "I", question: 13, answer: "110",
      domainByLocale: Object.freeze({ "zh-Hans": "同余与乘法阶", ko: "합동식과 곱셈 위수", en: "Congruences and multiplicative order" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模素数乘法阶", "最小素数", "模p²提升"]), ko: Object.freeze(["소수 법에서의 곱셈 위수", "최소 소수", "법 p²로 해 올리기"]), en: Object.freeze(["multiplicative order modulo a prime", "least prime", "lifting roots modulo p²"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "p=2不可能，因为四次幂模4只能是0或1，所以n⁴+1不被4整除。若p为奇素数且p²整除n⁴+1，则n⁴≡−1 (mod p)，故n的乘法阶为8，必有8|(p−1)。最小可能的素数是17。",
          "模17时，x⁴≡−1的四个根为±2、±8。写x=a+17t，则x⁴+1≡a⁴+1+68a³t (mod 289)，等价于(a⁴+1)/17+4a³t≡0 (mod 17)。a=2给出t=9，根为155；a=8给出t=6，根为110。取相反数模289还得到134和179。因此最小正解是110。"
        ]),
        ko: Object.freeze([
          "p=2는 불가능합니다. 네제곱의 법 4 나머지는 0 또는 1이므로 n⁴+1은 4로 나누어지지 않습니다. 홀수 소수 p에서 p²|(n⁴+1)이면 n⁴≡−1 (mod p)이고 n의 곱셈 위수는 8입니다. 따라서 8|(p−1)이며 가능한 최소 소수는 17입니다.",
          "법 17에서 x⁴≡−1의 네 근은 ±2, ±8입니다. x=a+17t로 놓으면 x⁴+1≡a⁴+1+68a³t (mod 289)이므로 (a⁴+1)/17+4a³t≡0 (mod 17)입니다. a=2에서는 t=9, 해 155를 얻고, a=8에서는 t=6, 해 110을 얻습니다. 이들의 법 289 음수 나머지도 134와 179이므로 최소 양의 해는 110입니다."
        ]),
        en: Object.freeze([
          "The prime 2 cannot work: a fourth power modulo 4 is 0 or 1, so n⁴+1 is never divisible by 4. For an odd prime p, n⁴≡−1 (mod p) forces n to have multiplicative order 8, hence 8 divides p−1. The least possible prime is 17.",
          "The four roots of x⁴≡−1 modulo 17 are ±2 and ±8. Set x=a+17t. Modulo 289, x⁴+1≡a⁴+1+68a³t, so (a⁴+1)/17+4a³t≡0 (mod 17). For a=2 this gives t=9 and root 155; for a=8 it gives t=6 and root 110. Their negatives modulo 289 are 134 and 179, so the least positive solution is 110."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|14": Object.freeze({
      year: 2024, form: "I", question: 14, answer: "104",
      domainByLocale: Object.freeze({ "zh-Hans": "空间几何与体积", ko: "입체기하와 부피", en: "Solid geometry and volume" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["직육면체의 교차 꼭짓점", "대칭", "점과 평면 사이의 거리"]), ko: Object.freeze(["직육면체의 번갈아 놓인 꼭짓점", "대칭", "점과 평면 사이의 거리"]), en: Object.freeze(["alternate vertices of a rectangular box", "symmetry", "point-to-plane distance"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把四面体放在长方体的交错顶点(0,0,0)、(a,b,0)、(a,0,c)、(0,b,c)。三组相对棱给出a²+b²=41、a²+c²=80、b²+c²=89。相加可得a²+b²+c²=105，进而a=4、b=5、c=8。",
          "长方体中心为(2,5/2,4)。关于中面反射的对称会互换四面体的面，所以该中心到四个面的距离相同。与原点相对的面经过(4,5,0)、(4,0,8)、(0,5,8)，平面方程为10x+8y+5z=80。",
          "中心到此平面的距离为|20+20+20−80|/√(10²+8²+5²)=20/(3√21)=20√21/63。因此m+n+p=20+21+63=104。"
        ]),
        ko: Object.freeze([
          "사면체를 직육면체의 번갈아 놓인 꼭짓점 (0,0,0), (a,b,0), (a,0,c), (0,b,c)에 놓습니다. 세 쌍의 맞은편 모서리 길이에서 a²+b²=41, a²+c²=80, b²+c²=89입니다. 더하면 a²+b²+c²=105이고, 따라서 a=4, b=5, c=8입니다.",
          "직육면체의 중심은 (2,5/2,4)입니다. 각 중면에 대한 반사는 사면체의 면들을 서로 대응시키므로 이 중심에서 네 면까지 거리는 같습니다. 원점의 맞은편 면은 (4,5,0), (4,0,8), (0,5,8)을 지나며 평면식은 10x+8y+5z=80입니다.",
          "중심에서 이 평면까지의 거리는 |20+20+20−80|/√(10²+8²+5²)=20/(3√21)=20√21/63입니다. 그러므로 m+n+p=20+21+63=104입니다."
        ]),
        en: Object.freeze([
          "Place the tetrahedron at alternate corners (0,0,0), (a,b,0), (a,0,c), and (0,b,c) of a rectangular box. The three pairs of opposite edge lengths give a²+b²=41, a²+c²=80, and b²+c²=89. Adding yields a²+b²+c²=105, so a=4, b=5, c=8.",
          "The box center is (2,5/2,4). Reflections across the box midplanes permute the tetrahedron's faces, so the center is equally distant from all four. The face opposite the origin passes through (4,5,0), (4,0,8), and (0,5,8), giving plane equation 10x+8y+5z=80.",
          "The distance from the center to this plane is |20+20+20−80|/√(10²+8²+5²)=20/(3√21)=20√21/63. Hence m+n+p=20+21+63=104."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|I|15": Object.freeze({
      year: 2024, form: "I", question: 15, answer: "721",
      domainByLocale: Object.freeze({ "zh-Hans": "대수 최적화", ko: "대수적 최적화", en: "Algebraic optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["韦达关系", "长方体空间对角线", "极值时的重根"]), ko: Object.freeze(["비에타 관계", "직육면체의 공간 대각선", "극값에서의 중근"]), en: Object.freeze(["Vieta relations", "box space diagonals", "repeated roots at an extremum"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设长方体棱长为a,b,c。表面积与体积条件给出ab+bc+ca=27、abc=23。容纳该长方体的最小球半径是空间对角线的一半，所以要最大化r²=(a²+b²+c²)/4=((a+b+c)²−54)/4，也就是最大化s=a+b+c。",
          "在固定二、三次对称和的可行边界上，三次多项式t³−st²+27t−23的三个正根中必有两个相等。令b=c，得2ab+b²=27、ab²=23，消去a后(b−2)(b²+2b−23)=0。若b=2，则a=23/4、s=39/4。另一个正根b=2√6−1满足b<4、b²>15，故s=2b+23/b²<8+23/15<39/4。最大s为39/4。",
          "因此最大空间对角线平方为s²−54=657/16，最大的r²为657/64，互素分子分母之和为657+64=721。"
        ]),
        ko: Object.freeze([
          "직육면체의 모서리를 a,b,c라 두면 겉넓이와 부피 조건에서 ab+bc+ca=27, abc=23입니다. 직육면체를 담는 최소 구의 반지름은 공간 대각선의 절반이므로 r²=(a²+b²+c²)/4=((a+b+c)²−54)/4입니다. 따라서 s=a+b+c를 최대화하면 됩니다.",
          "대칭합 두 개가 고정된 양의 세 변의 가능한 경계에서는 삼차식 t³−st²+27t−23의 근 중 두 개가 같아집니다. b=c로 놓으면 2ab+b²=27, ab²=23이고, a를 없애면 (b−2)(b²+2b−23)=0입니다. b=2일 때 a=23/4, s=39/4입니다. 다른 양의 근 b=2√6−1은 b<4, b²>15를 만족하므로 s=2b+23/b²<8+23/15<39/4입니다. 따라서 최대 s는 39/4입니다.",
          "최대 공간 대각선 제곱은 s²−54=657/16이고, 최대 r²는 657/64입니다. 서로소인 분자와 분모의 합은 657+64=721입니다."
        ]),
        en: Object.freeze([
          "Let the box dimensions be a,b,c. Surface area and volume give ab+bc+ca=27 and abc=23. The smallest sphere containing a box has radius half its space diagonal, so r²=(a²+b²+c²)/4=((a+b+c)²−54)/4. It remains to maximize s=a+b+c.",
          "At an endpoint of the feasible range with fixed second and third symmetric sums, two of the positive roots of t³−st²+27t−23 must coincide. Set b=c. Then 2ab+b²=27 and ab²=23; eliminating a gives (b−2)(b²+2b−23)=0. For b=2, a=23/4 and s=39/4. The other positive root b=2√6−1 satisfies b<4 and b²>15, so s=2b+23/b²<8+23/15<39/4. Thus the maximum s is 39/4.",
          "The maximum squared space diagonal is s²−54=657/16, so the greatest r² is 657/64. The relatively prime numerator and denominator sum to 657+64=721."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|1": Object.freeze({
      year: 2024, form: "II", question: 1, answer: "73",
      domainByLocale: Object.freeze({ "zh-Hans": "集合计数与容斥", ko: "집합 세기와 포함배제", en: "Set counting and inclusion-exclusion" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["多重计数", "所有权总数", "四集合交集"]), ko: Object.freeze(["중복해서 세기", "소유 항목 수의 합", "네 집합의 교집합"]), en: Object.freeze(["overcounting", "total item ownerships", "intersection of four sets"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把每位居民拥有的一件或多件物品逐项计数，总所有权数为195+367+562+900=2024。每位居民至少有糖果，因此900人先各贡献1次；拥有恰好2件的人多计1次，恰好3件的人多计2次，拥有4件的人多计3次。",
          "设四件全有的人数为x，则2024−900=437+2·234+3x。解得3x=219，故x=73。"
        ]),
        ko: Object.freeze([
          "주민이 가진 물건을 항목별로 세면 소유 수의 합은 195+367+562+900=2024입니다. 모두가 사탕을 가지므로 주민 900명은 각자 기본 1회씩 세어졌습니다. 정확히 2개를 가진 사람은 1회, 3개를 가진 사람은 2회, 4개를 가진 사람은 3회씩 추가로 세어집니다.",
          "네 가지를 모두 가진 주민 수를 x라 두면 2024−900=437+2·234+3x입니다. 따라서 3x=219이고 x=73입니다."
        ]),
        en: Object.freeze([
          "Counting ownerships item by item gives 195+367+562+900=2024. Everyone owns the candy, so each of the 900 residents contributes one baseline count. Someone with exactly 2 items is counted once extra, someone with 3 items twice extra, and someone with all 4 items three times extra.",
          "If x residents own all four items, then 2024−900=437+2·234+3x. Thus 3x=219 and x=73."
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
          "若列表长度为奇数，中位数就是列表中的一项，与条件矛盾，所以长度为偶数。众数9至少出现两次；总和为30，故只能出现2次或3次。出现3次时其余项总和为3：要么是一个3，此时中位数为9；要么是三个1，此时1与9并列众数，均不合条件。",
          "因此9恰出现两次，其余数互不相同且和为12。若有四个其余数，它们只能是1、2、3、6或1、2、4、5；与两个9合并后的中间两项分别为3和6、4和5，中央值均为9/2，不是整数。故列表只有四项，写作a<b<9, 9, 9，且a+b=12。中位数(b+9)/2须为整数且不在列表中；由b>6且b<9，b为奇数，故b=7、a=5。平方和为5²+7²+9²+9²=236。"
        ]),
        ko: Object.freeze([
          "자료 수가 홀수면 중앙값이 목록의 한 항목이 되어 조건에 어긋나므로 자료 수는 짝수입니다. 최빈값 9는 최소 두 번 나옵니다. 합이 30이므로 9는 두 번 또는 세 번입니다. 세 번이면 나머지 합이 3입니다. 나머지가 3 하나면 중앙값이 9이고, 1 세 개면 1과 9가 함께 최빈값이 되어 둘 다 불가능합니다.",
          "따라서 9는 정확히 두 번 나오며 나머지 항목은 서로 다르고 합이 12입니다. 나머지 항목이 네 개라면 1,2,3,6 또는 1,2,4,5뿐입니다. 9 두 개와 합친 목록에서 가운데 두 항목은 각각 3과 6, 4와 5이므로 중앙값은 9/2로 정수가 아닙니다. 그러므로 목록은 a<b<9, 9, 9의 네 항목이고 a+b=12입니다. 중앙값 (b+9)/2가 정수이며 목록에 없어야 하므로 6<b<9인 홀수 b=7, a=5입니다. 제곱의 합은 5²+7²+9²+9²=236입니다."
        ]),
        en: Object.freeze([
          "An odd-length list has a median that is one of its entries, so the list length is even. The unique mode 9 occurs at least twice. Since the sum is 30, it occurs either twice or three times. If it occurs three times, the remaining entries sum to 3: either the single entry 3 makes the median 9, or three 1s tie the mode. Both fail.",
          "Thus 9 occurs exactly twice, and the other entries are distinct and sum to 12. If there are four other entries, they must be 1,2,3,6 or 1,2,4,5; with the two 9s, the middle pair is 3 and 6 or 4 and 5, giving median 9/2, not an integer. So the list has four terms a<b<9,9,9 with a+b=12. Its median (b+9)/2 must be an integer absent from the list. Since 6<b<9, b is the odd integer 7 and a=5. The square sum is 5²+7²+9²+9²=236."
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
          "设上排三位数字和为S，下排数字和为T。三列竖读的两位数之和为10S+T=99。由于0≤T≤27，只可能(S,T)=(8,19)或(9,9)。",
          "两行横读之和为999，其结果各位数字和为27。若(S,T)=(9,9)，输入数字总和只有18，不可能通过加法进位增加到27；故只能是(S,T)=(8,19)，且没有进位。因此每一列上下两数之和都恰为9。任选上排数字a,b,c，满足a+b+c=8，下排数字便唯一确定为9−a,9−b,9−c。非负整数解数为C(10,2)=45。"
        ]),
        ko: Object.freeze([
          "윗줄 세 숫자의 합을 S, 아랫줄 합을 T라 두겠습니다. 세 개의 세로 두 자리 수의 합은 10S+T=99입니다. 0≤T≤27이므로 (S,T)는 (8,19) 또는 (9,9)뿐입니다.",
          "두 가로 수의 합은 999이고 결과의 자릿수 합은 27입니다. (S,T)=(9,9)이면 입력 숫자의 합은 18뿐이라 덧셈의 올림이 자릿수 합을 27까지 늘릴 수 없습니다. 따라서 (S,T)=(8,19)이며 올림은 없습니다. 각 열에서 위아래 숫자의 합은 9입니다. 윗줄 숫자 a,b,c를 골라 a+b+c=8을 만족시키면 아랫줄은 9−a,9−b,9−c로 유일하게 정해집니다. 음이 아닌 정수해는 C(10,2)=45개입니다."
        ]),
        en: Object.freeze([
          "Let S be the sum of the top-row digits and T the sum of the bottom-row digits. The three vertical two-digit numbers sum to 10S+T=99. Since 0≤T≤27, the only possibilities are (S,T)=(8,19) or (9,9).",
          "The two horizontal numbers sum to 999, whose digit sum is 27. If (S,T)=(9,9), the input digit sum is only 18, and carries cannot increase the output digit sum to 27. Thus (S,T)=(8,19), with no carries; each column's two digits sum to 9. Choose top digits a,b,c with a+b+c=8; the bottom digits are then forced to be 9−a,9−b,9−c. The number of nonnegative solutions is C(10,2)=45."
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
          "令a=log₂x、b=log₂y、c=log₂z。方程组变为a−b−c=1/2、b−a−c=1/3、c−a−b=1/4。相加得a+b+c=−13/12。",
          "由首式等于2a−(a+b+c)，得a=−7/24；同理b=−3/8、c=−5/12。因此log₂(x⁴y³z²)=4a+3b+2c=−25/8，绝对值为25/8，所求为25+8=33。"
        ]),
        ko: Object.freeze([
          "a=log₂x, b=log₂y, c=log₂z라 두면 연립방정식은 a−b−c=1/2, b−a−c=1/3, c−a−b=1/4가 됩니다. 세 식을 더하면 a+b+c=−13/12입니다.",
          "첫 식은 2a−(a+b+c)이므로 a=−7/24이고, 같은 방식으로 b=−3/8, c=−5/12입니다. 따라서 log₂(x⁴y³z²)=4a+3b+2c=−25/8, 절댓값은 25/8입니다. 답은 25+8=33입니다."
        ]),
        en: Object.freeze([
          "Set a=log₂x, b=log₂y, and c=log₂z. The equations become a−b−c=1/2, b−a−c=1/3, and c−a−b=1/4. Adding gives a+b+c=−13/12.",
          "The first equation is 2a−(a+b+c), so a=−7/24; similarly b=−3/8 and c=−5/12. Therefore log₂(x⁴y³z²)=4a+3b+2c=−25/8, whose absolute value is 25/8. The requested sum is 25+8=33."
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
          "设六边形边长为s，三角形三边所在直线的长度分别为P=200、Q=240、R=300。由于六边形的相对边平行，每个角落被截出的三角形都与外侧三角形相似。",
          "沿长度为P的外侧边，左右两个角落三角形的边段分别为Ps/R和Ps/Q，中间就是六边形边AB=s。因此P=Ps/R+s+Ps/Q，整理得1=s(1/P+1/Q+1/R)。代入数值，倒数和为1/80，所以s=80。"
        ]),
        ko: Object.freeze([
          "육각형의 한 변 길이를 s라 하고, 삼각형을 만드는 세 직선 위의 변 길이를 각각 P=200, Q=240, R=300이라 하겠습니다. 육각형의 마주 보는 변들이 평행하므로 각 꼭짓점에서 잘려 나오는 삼각형은 바깥 삼각형과 닮음입니다.",
          "길이 P인 바깥 변에서 양 끝의 잘린 부분은 각각 Ps/R, Ps/Q이고, 가운데 육각형 변은 s입니다. 따라서 P=Ps/R+s+Ps/Q이고 1=s(1/P+1/Q+1/R)입니다. 역수의 합이 1/80이므로 s=80입니다."
        ]),
        en: Object.freeze([
          "Let the hexagon side length be s, and let the three outer-triangle side lengths along the lines be P=200, Q=240, and R=300. Since opposite hexagon sides are parallel, each corner triangle cut off by the hexagon is similar to the outer triangle.",
          "Along the outer side of length P, the two corner pieces have lengths Ps/R and Ps/Q, with the hexagon side s between them. Thus P=Ps/R+s+Ps/Q, so 1=s(1/P+1/Q+1/R). The reciprocal sum is 1/80, giving s=80."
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
          "若集合B的最大元素为a，则a必须属于B，其余元素可从{1,…,a−1}任意选择，因此这样的B共有2^(a−1)个。不同最大值对应互不相交的组，所以∑(a∈A)2^(a−1)=2024。",
          "2024=2^10+2^9+2^8+2^7+2^6+2^5+2^3。二进制表示唯一，故A={11,10,9,8,7,6,4}，元素和为55。"
        ]),
        ko: Object.freeze([
          "집합 B의 최댓값이 a라면 a는 반드시 들어가고 나머지는 {1,…,a−1}에서 자유롭게 고르므로 그런 B는 2^(a−1)개입니다. 최댓값별 묶음은 서로 겹치지 않아 ∑(a∈A)2^(a−1)=2024입니다.",
          "2024=2^10+2^9+2^8+2^7+2^6+2^5+2^3입니다. 이진 표현의 유일성에 따라 A={11,10,9,8,7,6,4}이고 원소의 합은 55입니다."
        ]),
        en: Object.freeze([
          "If B has maximum a, then a must be included, while every subset of {1,…,a−1} may be chosen for the rest. This gives 2^(a−1) sets for each a∈A. Grouping by the unique maximum yields ∑(a∈A)2^(a−1)=2024.",
          "The binary expansion is 2024=2^10+2^9+2^8+2^7+2^6+2^5+2^3. Uniqueness gives A={11,10,9,8,7,6,4}, whose elements sum to 55."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|7": Object.freeze({
      year: 2024, form: "II", question: 7, answer: "699",
      domainByLocale: Object.freeze({ "zh-Hans": "同余与数字", ko: "합동식과 자릿수", en: "Congruences and digits" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["모듈러 산술", "数位替换", "最大值"]), ko: Object.freeze(["나머지 연산", "숫자 바꾸기", "최댓값"]), en: Object.freeze(["modular arithmetic", "digit replacement", "maximization"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设N的四位数为abcd。把千、百、十、个位分别替换成1，四个新数均被7整除，故N模7分别等于6(a−1)、2(b−1)、3(c−1)、d−1。四个新数相加为3N+1111，也被7整除；因1111≡5 (mod 7)，得到N≡3 (mod 7)。",
          "代入四个同余式得a≡5、b≡6、c≡2、d≡4 (mod 7)。为使四位数最大，依次取可用最大数字a=5、b=6、c=9、d=4，得N=5694。验证替换后1694、5194、5614、5691都能被7整除。于是5694=5·1000+694，Q+R=5+694=699。"
        ]),
        ko: Object.freeze([
          "N의 네 자릿수를 abcd라 하겠습니다. 천·백·십·일의 자리를 차례로 1로 바꾼 네 수가 모두 7의 배수이므로 N의 법 7 나머지는 각각 6(a−1), 2(b−1), 3(c−1), d−1입니다. 네 수를 더하면 3N+1111이고 이 역시 7의 배수입니다. 1111≡5 (mod 7)이므로 N≡3 (mod 7)입니다.",
          "이를 네 합동식에 대입하면 a≡5, b≡6, c≡2, d≡4 (mod 7)입니다. 네 자리 수를 최대로 하려면 가능한 가장 큰 숫자를 차례로 골라 a=5, b=6, c=9, d=4여서 N=5694입니다. 실제 교체 결과 1694, 5194, 5614, 5691은 모두 7의 배수입니다. 5694=5·1000+694이므로 Q+R=5+694=699입니다."
        ]),
        en: Object.freeze([
          "Write the digits of N as abcd. Replacing the thousands, hundreds, tens, or units digit by 1 gives a multiple of 7, so N is congruent modulo 7 to 6(a−1), 2(b−1), 3(c−1), or d−1, respectively. The four replacement numbers sum to 3N+1111, also divisible by 7. Since 1111≡5 (mod 7), N≡3 (mod 7).",
          "Substitution gives a≡5, b≡6, c≡2, d≡4 (mod 7). To maximize the four-digit number, choose the largest available digits: a=5, b=6, c=9, d=4. Thus N=5694; the replacements 1694, 5194, 5614, and 5691 are all divisible by 7. Since 5694=5·1000+694, Q+R=699."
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
          "环面由半径3的圆绕相距圆心6的轴旋转而成。若球沿整圆与环面相切，球心必须在旋转轴上；否则公共法线所在的轴向截面会限制接触点只落在有限点而非整圆上。取含轴截面，环面呈现为圆心离轴6、半径3的圆，球截面是半径11的圆。",
          "内切时两圆心距为11−3=8，外切时为11+3=14。接触点距球心11，因此环面截面圆心到轴的距离6按比例分别放大11/8、11/14。故rᵢ=33/4、rₒ=33/7，差为99/28，m+n=127。"
        ]),
        ko: Object.freeze([
          "반지름 3인 원을 원 중심에서 6 떨어진 축 주위로 회전하면 토러스가 됩니다. 토러스와 구가 원을 따라 접하려면 구의 중심은 회전축 위에 있어야 합니다. 그렇지 않으면 공통 법선이 놓이는 축 포함 단면에서 접점이 유한 개에 그칩니다. 축을 포함하는 단면에서 토러스는 축에서 6 떨어진 중심과 반지름 3인 원으로 보이고, 구는 반지름 11인 원으로 보입니다.",
          "내접 접촉일 때 두 원의 중심 거리는 11−3=8, 외접일 때는 11+3=14입니다. 접점은 구 중심에서 11만큼 떨어져 있으므로 단면 원 중심의 축까지 거리 6에 각각 11/8, 11/14를 곱합니다. 따라서 rᵢ=33/4, rₒ=33/7이고 차는 99/28입니다. m+n=127입니다."
        ]),
        en: Object.freeze([
          "The torus comes from rotating a radius-3 circle about an axis 6 units from its center. For a sphere to be tangent along an entire circle, its center must lie on the axis; otherwise, in the plane through the axis and sphere center the common normals restrict contact to finitely many points. In an axial cross-section, the torus is a radius-3 circle whose center is 6 from the axis, and the sphere is a radius-11 circle.",
          "For internal tangency the circle centers are 11−3=8 apart; for external tangency they are 11+3=14 apart. The contact point is 11 from the sphere center, so the center's distance 6 from the axis scales by 11/8 or 11/14. Thus rᵢ=33/4 and rₒ=33/7, with difference 99/28. Hence m+n=127."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|9": Object.freeze({
      year: 2024, form: "II", question: 9, answer: "902",
      domainByLocale: Object.freeze({ "zh-Hans": "组合与极大配置", ko: "조합론과 극대 배치", en: "Combinatorics and maximal arrangements" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["행·열 색 지정", "极大性", "乘法原理"]), ko: Object.freeze(["행·열 색 지정", "극대 조건", "곱의 법칙"]), en: Object.freeze(["row and column colors", "maximality", "multiplication principle"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "在极大合法放置中，不可能有空行或空列：否则可在其中放入与相交行或列同色的筹码。于是每行、每列都有唯一颜色。一个格子有筹码当且仅当其行列颜色相同，否则若为空就还能添加筹码。",
          "为使每行、每列都至少有一个筹码，行使用的颜色集合必须与列使用的颜色集合相同。两边都只用白色或都只用黑色各1种；两色都用时，行的颜色序列与列的颜色序列各有2⁵−2种。总数为1+1+(2⁵−2)²=902。任一颜色筹码最多需25枚，库存足够。"
        ]),
        ko: Object.freeze([
          "극대 배치에는 빈 행이나 빈 열이 있을 수 없습니다. 그런 행 또는 열과 만나는 칸에 교차하는 행·열과 같은 색 칩을 추가할 수 있기 때문입니다. 따라서 각 행과 열에는 색이 하나씩 정해집니다. 행과 열의 색이 같을 때 그리고 그때에만 해당 칸에 칩이 있어야 합니다. 다르면 빈칸에 칩을 추가할 수 있습니다.",
          "모든 행과 열에 칩이 있으려면 행에서 쓰는 색 집합과 열에서 쓰는 색 집합이 같아야 합니다. 흰색만 쓰거나 검은색만 쓰는 경우가 각 1가지이고, 두 색을 모두 쓸 때 행 색 배열과 열 색 배열은 각각 2⁵−2가지입니다. 총수는 1+1+(2⁵−2)²=902입니다. 한 색 칩은 최대 25개만 필요하므로 재고도 충분합니다."
        ]),
        en: Object.freeze([
          "A maximal legal placement has no empty row or column: a chip matching the color of an intersecting row or column could be added there. Thus each row and column has one color. A cell is occupied exactly when its row and column colors agree; otherwise an empty cell could still accept a chip.",
          "For every row and column to contain a chip, the set of colors used by rows must equal the set used by columns. Using only white or only black gives 1 arrangement each. If both colors are used, the row color sequence and column color sequence each have 2⁵−2 choices. The total is 1+1+(2⁵−2)²=902. At most 25 chips of either color are needed, within the supply."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2024II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2024|II|10": Object.freeze({
      year: 2024, form: "II", question: 10, answer: "468",
      domainByLocale: Object.freeze({ "zh-Hans": "三角形中心与三각법", ko: "삼각형의 중심과 삼각비", en: "Triangle centers and trigonometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["欧拉公式", "内切圆半径", "面积公式"]), ko: Object.freeze(["오일러 공식", "내접원 반지름", "넓이 공식"]), en: Object.freeze(["Euler's formula", "inradius", "area formulas"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "∠OIA=90°，所以IA²=OA²−OI²=R²−OI²。欧拉公式OI²=R²−2Rr给出IA²=2Rr=156。又IA=r/sin(A/2)，于是sin²(A/2)=3/13、cos²(A/2)=10/13，故sin A=2√30/13。",
          "由a=BC=2R sin A得a=4√30；且s−a=r cot(A/2)=6√(10/3)=2√30，所以半周长s=6√30。用面积等式rs=(1/2)bc sin A，得到bc=2rs/sin A=468。"
        ]),
        ko: Object.freeze([
          "∠OIA=90°이므로 IA²=OA²−OI²=R²−OI²입니다. 오일러 공식 OI²=R²−2Rr에서 IA²=2Rr=156입니다. 또 IA=r/sin(A/2)이므로 sin²(A/2)=3/13, cos²(A/2)=10/13이고 sin A=2√30/13입니다.",
          "a=BC=2R sin A=4√30입니다. 또한 s−a=r cot(A/2)=6√(10/3)=2√30이므로 반둘레 s=6√30입니다. 넓이 rs=(1/2)bc sin A를 이용하면 bc=2rs/sin A=468입니다."
        ]),
        en: Object.freeze([
          "Since angle OIA is right, IA²=OA²−OI²=R²−OI². Euler's formula OI²=R²−2Rr gives IA²=2Rr=156. Also IA=r/sin(A/2), so sin²(A/2)=3/13 and cos²(A/2)=10/13; hence sin A=2√30/13.",
          "The extended sine rule gives a=BC=2R sin A=4√30. Also s−a=r cot(A/2)=6√(10/3)=2√30, so the semiperimeter s=6√30. Equating area formulas rs=(1/2)bc sin A yields bc=2rs/sin A=468."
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
          "令q=ab+bc+ca、p=abc。题目左边的对称和等于(a+b+c)q−3p，因此条件化为300q−3p=6,000,000，即100q−p=2,000,000。",
          "展开(100−a)(100−b)(100−c)=10⁶−10⁴(a+b+c)+100q−p。代入a+b+c=300后，此乘积恰为100q−p−2,000,000，所以条件等价于该乘积为0，即a、b、c至少一个等于100。固定一个变量为100，另外两非负整数之和为200，有201种。三处共603种；唯一重复的是(100,100,100)，它被数三次，需减去2。答案为601。"
        ]),
        ko: Object.freeze([
          "q=ab+bc+ca, p=abc라 두면 문제의 대칭식은 (a+b+c)q−3p입니다. 따라서 조건은 300q−3p=6,000,000, 즉 100q−p=2,000,000입니다.",
          "(100−a)(100−b)(100−c)=10⁶−10⁴(a+b+c)+100q−p입니다. a+b+c=300을 대입하면 이 곱은 100q−p−2,000,000이므로 조건은 이 곱이 0인 것과 같습니다. 즉 a,b,c 중 적어도 하나가 100입니다. 특정 변수가 100이면 나머지 두 비음수 정수의 합은 200으로 201가지입니다. 세 변수를 기준으로 세면 603가지이며, (100,100,100)만 세 번 중복되었으므로 2를 빼서 601입니다."
        ]),
        en: Object.freeze([
          "Let q=ab+bc+ca and p=abc. The symmetric expression in the problem equals (a+b+c)q−3p, so the condition becomes 300q−3p=6,000,000, or 100q−p=2,000,000.",
          "Expanding (100−a)(100−b)(100−c) gives 10⁶−10⁴(a+b+c)+100q−p. With a+b+c=300, this is 100q−p−2,000,000, so the condition is equivalent to the product being zero: at least one variable is 100. Fixing one variable at 100 leaves 201 nonnegative pairs summing to 200. Counting the three choices gives 603; (100,100,100) was counted three times, so subtract 2. The answer is 601."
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
          "每条单位线段可写成连接(cosθ,0)与(0,sinθ)的线段，其直线方程为x/cosθ+y/sinθ=1；AB对应θ=60°。取C=(1/8,3√3/8)，可验证2x+2y/√3=1，所以C在AB内部。",
          "对任意0<θ<90°，对三个正数x/cosθ、x/cosθ、cos²θ使用AM-GM，得2x/cosθ+cos²θ≥3∛(x²)。同理2y/sinθ+sin²θ≥3∛(y²)。在本点∛(x²)=1/4、∛(y²)=3/4。两式相加并用cos²θ+sin²θ=1，得2(x/cosθ+y/sinθ)+1≥3，即x/cosθ+y/sinθ≥1；等号只有x=cos³θ且y=sin³θ时成立。对C这要求θ=60°，所以C不在任何其他线段上。",
          "故OC²=(1/8)²+(3√3/8)²=28/64=7/16，p+q=23。题设已保证此类内点唯一，因此所求点就是C。"
        ]),
        ko: Object.freeze([
          "각 단위 선분은 (cosθ,0)과 (0,sinθ)를 잇는 선분이며 직선식은 x/cosθ+y/sinθ=1입니다. AB는 θ=60°입니다. C=(1/8,3√3/8)로 두면 2x+2y/√3=1이므로 C는 AB의 내부에 있습니다.",
          "임의의 0<θ<90°에서 양수 x/cosθ, x/cosθ, cos²θ에 AM-GM을 적용하면 2x/cosθ+cos²θ≥3∛(x²)입니다. 같은 방식으로 2y/sinθ+sin²θ≥3∛(y²)입니다. 이 점에서는 두 세제곱근이 각각 1/4와 3/4입니다. 두 부등식을 더하고 cos²θ+sin²θ=1을 쓰면 2(x/cosθ+y/sinθ)+1≥3, 즉 x/cosθ+y/sinθ≥1입니다. 등호는 x=cos³θ, y=sin³θ일 때만 성립합니다. C에서는 θ=60°만 등호를 만족하므로 C는 다른 어떤 선분에도 속하지 않습니다.",
          "따라서 OC²=(1/8)²+(3√3/8)²=28/64=7/16이고 p+q=23입니다. 문제에서 이러한 내부점이 유일하다고 했으므로 C가 바로 그 점입니다."
        ]),
        en: Object.freeze([
          "Each unit segment joins (cosθ,0) to (0,sinθ) and lies on x/cosθ+y/sinθ=1; AB corresponds to θ=60°. Set C=(1/8,3√3/8). Then 2x+2y/√3=1, so C lies strictly inside AB.",
          "For any 0<θ<90°, AM-GM on x/cosθ, x/cosθ, cos²θ gives 2x/cosθ+cos²θ≥3∛(x²). Similarly, 2y/sinθ+sin²θ≥3∛(y²). At C these cube roots are 1/4 and 3/4. Adding and using cos²θ+sin²θ=1 yields 2(x/cosθ+y/sinθ)+1≥3, hence x/cosθ+y/sinθ≥1. Equality requires x=cos³θ and y=sin³θ. For C this occurs only at θ=60°, so C lies on no other segment.",
          "Thus OC²=(1/8)²+(3√3/8)²=28/64=7/16, giving p+q=23. The problem states that this interior point is unique, so C is the requested point."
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
          "令α=1+i、β=1−i。对x=ω^k，2−2x+x²=(x−α)(x−β)。当k从0到12时，ω^k遍历全部13次单位根，并且∏(ω^k−α)=1−α^13（因13为奇数）；β项同理。",
          "由于(1+i)²=2i，α^13=(1+i)(2i)^6=−64(1+i)，β^13=−64(1−i)。所以原乘积为(65+64i)(65−64i)=65²+64²=8321。除以1000的余数是321。"
        ]),
        ko: Object.freeze([
          "α=1+i, β=1−i라 두면 x=ω^k에 대해 2−2x+x²=(x−α)(x−β)입니다. k=0,…,12에서 ω^k는 13차 단위원 전체이므로 ∏(ω^k−α)=1−α^13입니다(13이 홀수). β도 같은 식입니다.",
          "(1+i)²=2i이므로 α^13=(1+i)(2i)^6=−64(1+i), 켤레인 β^13=−64(1−i)입니다. 따라서 곱은 (65+64i)(65−64i)=65²+64²=8321이고, 1000으로 나눈 나머지는 321입니다."
        ]),
        en: Object.freeze([
          "Let α=1+i and β=1−i. For x=ω^k, 2−2x+x²=(x−α)(x−β). As k runs from 0 to 12, ω^k runs over all 13th roots of unity, and ∏(ω^k−α)=1−α^13 because 13 is odd; likewise for β.",
          "Since (1+i)²=2i, α^13=(1+i)(2i)^6=−64(1+i), and by conjugation β^13=−64(1−i). The product is (65+64i)(65−64i)=65²+64²=8321. Its remainder modulo 1000 is 321."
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
          "若n在b进制下写作xy，令s=x+y=√n，则s²=xb+y=x(b−1)+s，故b−1整除s(s−1)。又n<b²，所以s≤b−1；并且x≥1，故2≤s≤b−1。反过来，对范围内满足该整除条件的每个s，x=s(s−1)/(b−1)、y=s−x都满足1≤x≤b−1、0≤y≤b−1，恰产生一个合格数。",
          "令m=b−1。因s与s−1互质，m的每个素数幂必须完整地整除两者之一。中国剩余定理说明模m有2^ω个解，其中ω为m的不同素因子数。取代表元1,…,m时，只有s=1需排除，故合格数为2^ω−1。要多于10个，须ω≥4。最小含四个不同素因子的m是2·3·5·7=210，因此最小底数b=211。"
        ]),
        ko: Object.freeze([
          "n의 b진법 두 자리를 xy라 하고 s=x+y=√n이라 두면 s²=xb+y=x(b−1)+s이므로 b−1은 s(s−1)을 나눕니다. 또 n<b²라서 s≤b−1이고, x≥1이므로 2≤s≤b−1입니다. 반대로 이 범위에서 b−1|s(s−1)이면 x=s(s−1)/(b−1), y=s−x로 두어 1≤x≤b−1, 0≤y≤b−1을 얻으므로 s마다 해당 수 하나가 생깁니다.",
          "m=b−1이라 두면 s와 s−1은 서로소입니다. 따라서 m의 각 소수 거듭제곱은 두 인수 중 하나에 통째로 들어갑니다. 중국인의 나머지 정리에 따라 법 m의 해는 2^ω개이며, ω는 m의 서로 다른 소인수 개수입니다. 대표 1,…,m 중 s=1만 제외하므로 개수는 2^ω−1입니다. 10보다 크려면 ω≥4이고, 서로 다른 소수 네 개의 최소 곱은 2·3·5·7=210입니다. 그러므로 최소 밑은 b=211입니다."
        ]),
        en: Object.freeze([
          "Write n=xb+y in base b and let s=x+y=√n. Then s²=xb+y=x(b−1)+s, so b−1 divides s(s−1). Since n<b², s≤b−1; and x≥1 implies 2≤s≤b−1. Conversely, for any s in this range with b−1|s(s−1), set x=s(s−1)/(b−1) and y=s−x. These satisfy 1≤x≤b−1 and 0≤y≤b−1, giving exactly one qualifying n.",
          "Let m=b−1. Consecutive integers s and s−1 are coprime, so each prime power dividing m must divide one factor entirely. By the Chinese remainder theorem there are 2^ω solutions modulo m, where ω is the number of distinct prime factors of m. Among representatives 1,…,m, only s=1 is excluded, so the count is 2^ω−1. More than 10 requires ω≥4. The least m with four distinct prime factors is 2·3·5·7=210, giving the least base b=211."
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
          "正十二边形的弦有12个方向，相邻方向差15°；垂直方向配对共有6种，按旋转对称分为两类，各3种。固定一对垂直方向时，矩形由每个方向选两条平行弦组成。若某一对弦离中心的较大距离为D，则另一对较远弦的半弦长至少为D，且需满足两方向互相的这一包含条件。",
          "第一类方向有5条弦，中心距离为0、±1/2、±√3/2。两弦组合按最大距离D分类：D=√3/2有7对，D=1/2有3对；D=0没有两条不同弦。对应半弦长分别是1/2、√3/2。可行有序配对数为7·3+3·7+3·3=51。",
          "第二类方向有6条弦，距离为±cos75°、±cos45°、±cos15°。按最大距离分类，三类分别有1、5、9对；对应半弦长为sin75°、sin45°、sin15°。满足两方向相互包含的有序类别为(75°,75°)、两种顺序的(75°,45°)、两种顺序的(75°,15°)、以及(45°,45°)，计1+10+18+25=54。每类方向对各有3种旋转位置，故总数3(51+54)=315。"
        ]),
        ko: Object.freeze([
          "정십이각형의 현은 15° 간격의 12개 방향을 가지며, 수직인 방향쌍은 6개입니다. 회전 대칭으로 두 유형이 각각 3개씩 있습니다. 수직 방향쌍 하나를 고정하면 각 방향에서 평행한 현 두 개를 골라 직사각형을 만듭니다. 한 현 쌍에서 중심으로부터 더 먼 거리의 절댓값을 D라 하면, 다른 방향의 더 먼 현의 반길이가 적어도 D여야 하며 반대 방향에도 같은 조건이 필요합니다.",
          "첫 유형에는 중심 거리 0, ±1/2, ±√3/2인 현 5개가 있습니다. 최대 거리 D=√3/2인 쌍은 7개, D=1/2인 쌍은 3개입니다. 각 해당 반길이는 각각 1/2와 √3/2입니다. 가능한 순서 있는 쌍은 7·3+3·7+3·3=51개입니다.",
          "둘째 유형은 거리 ±cos75°, ±cos45°, ±cos15°인 현 6개입니다. 최대 거리 유형별 쌍 수는 1,5,9이고 반길이는 각각 sin75°, sin45°, sin15°입니다. 조건을 만족하는 순서 있는 유형쌍은 (75°,75°), (75°,45°) 두 순서, (75°,15°) 두 순서, (45°,45°)로 총 1+10+18+25=54개입니다. 각 유형은 회전 위치가 3개씩이므로 전체는 3(51+54)=315개입니다."
        ]),
        en: Object.freeze([
          "The dodecagon's chords have 12 directions spaced 15° apart. There are 6 perpendicular direction pairs, split by rotation into two types of 3. For a fixed pair, choose two parallel chords from each direction. If D is the larger absolute distance from the center for one chosen pair, the farther chord in the perpendicular pair must have half-length at least D, and vice versa.",
          "In the first type there are 5 chords at offsets 0, ±1/2, ±√3/2. Among pairs, 7 have D=√3/2 and 3 have D=1/2; their corresponding half-lengths are 1/2 and √3/2. The valid ordered pair counts are 7·3+3·7+3·3=51.",
          "The second type has 6 chords at offsets ±cos75°, ±cos45°, ±cos15°. The three D classes have 1, 5, and 9 chord pairs, with half-lengths sin75°, sin45°, and sin15°. The compatible ordered classes are (75°,75°), both orders of (75°,45°), both orders of (75°,15°), and (45°,45°), totaling 1+10+18+25=54. Each type occurs in 3 perpendicular direction pairs, so the total is 3(51+54)=315."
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
          "14个等间隔位置组成7对直径相对的位置。只需考虑五名男子占据的位置集合；所有C(14,5)=2002个集合等可能。每名男子都正对女子，等价于任一对相对位置中都没有两名男子。",
          "先从7对中选5对放男子，再在每对中选一个位置，共C(7,5)·2⁵=21·32=672种。概率化简为672/2002=48/143，所以m+n=191。"
        ]),
        ko: Object.freeze([
          "14개의 등간격 자리는 지름 반대편끼리 7쌍입니다. 남자 5명이 차지한 자리의 집합만 보면 되고, C(14,5)=2002개 위치 집합은 모두 같은 확률입니다. 모든 남자가 여자와 마주 보려면 반대편 한 쌍에 남자가 둘 다 앉으면 안 됩니다.",
          "7쌍 중 남자가 앉을 5쌍을 고르고 각 쌍에서 한 자리를 고르면 C(7,5)·2⁵=672가지입니다. 확률은 672/2002=48/143이므로 m+n=191입니다."
        ]),
        en: Object.freeze([
          "The 14 equally spaced seats form 7 antipodal pairs. Only the set of 5 seats occupied by men matters, and all C(14,5)=2002 sets are equally likely. Every man faces a woman exactly when no antipodal pair contains two men.",
          "Choose 5 of the 7 pairs to contain a man, then choose one of the two seats in each pair: C(7,5)·2⁵=672 favorable sets. The probability is 672/2002=48/143, so m+n=191."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|2": Object.freeze({
      year: 2023, form: "I", question: 2, answer: "881",
      domainByLocale: Object.freeze({ "zh-Hans": "对数方程", ko: "로그 방정식", en: "Logarithmic equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["换底", "对数的幂法则", "排除退化解"]), ko: Object.freeze(["밑 바꾸기", "로그의 지수 성질", "퇴화해 배제"]), en: Object.freeze(["change of base", "logarithm power rule", "rejecting a degenerate solution"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令x=log_b n。第一式变成√x=x/2，因此x=0或4。若x=0，则n=1，第二式左边为0而右边log_b b=1，矛盾；所以x=4。",
          "第二式两边用对数性质展开：b·x=log_b b+log_b n=1+x。于是4b=5，b=5/4。故n=b⁴=(5/4)⁴=625/256，最简分数分子分母之和为881。"
        ]),
        ko: Object.freeze([
          "x=log_b n이라 두면 첫 식은 √x=x/2이므로 x=0 또는 4입니다. x=0이면 n=1이고 둘째 식은 좌변 0, 우변 log_b b=1이 되어 모순입니다. 따라서 x=4입니다.",
          "둘째 식을 로그 성질로 풀면 b·x=log_b b+log_b n=1+x입니다. 따라서 4b=5, b=5/4입니다. 그러므로 n=b⁴=(5/4)⁴=625/256이고 기약분수의 분자와 분모의 합은 881입니다."
        ]),
        en: Object.freeze([
          "Set x=log_b n. The first equation becomes √x=x/2, so x=0 or 4. If x=0, then n=1 and the second equation would have left side 0 but right side log_b b=1, impossible. Thus x=4.",
          "Expand the second equation using logarithm rules: b·x=log_b b+log_b n=1+x. Hence 4b=5 and b=5/4. Therefore n=b⁴=(5/4)⁴=625/256, so the reduced numerator and denominator sum to 881."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|3": Object.freeze({
      year: 2023, form: "I", question: 3, answer: "607",
      domainByLocale: Object.freeze({ "zh-Hans": "交点计数", ko: "교점 세기", en: "Intersection counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["直线对", "多重交点", "双重计数"]), ko: Object.freeze(["두 직선의 쌍", "다중 교점", "이중 세기"]), en: Object.freeze(["pairs of lines", "multiple intersections", "double counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "40条直线中任意两条都相交，所以直线对总数为C(40,2)=780。若恰有k条直线经过一个点，该点对应C(k,2)对相交直线。",
          "已知的多重交点贡献3C(3,2)+4C(4,2)+5C(5,2)+6C(6,2)=9+24+50+90=173对。其余每对直线形成一个仅有两条直线相交的点，因此数量为780−173=607。"
        ]),
        ko: Object.freeze([
          "40개의 직선 중 어느 두 직선도 평행하지 않으므로 모든 직선 쌍이 만납니다. 전체 쌍은 C(40,2)=780개입니다. 한 점에서 정확히 k개 직선이 만나면 그 점은 교차 직선 쌍 C(k,2)개에 해당합니다.",
          "주어진 다중 교점들이 세는 쌍은 3C(3,2)+4C(4,2)+5C(5,2)+6C(6,2)=9+24+50+90=173개입니다. 나머지 각 직선 쌍은 두 직선만 만나는 점 하나를 만들므로 개수는 780−173=607입니다."
        ]),
        en: Object.freeze([
          "No two of the 40 lines are parallel, so every pair intersects. There are C(40,2)=780 pairs. A point where exactly k lines meet accounts for C(k,2) intersecting pairs.",
          "The specified multiple intersections account for 3C(3,2)+4C(4,2)+5C(5,2)+6C(6,2)=9+24+50+90=173 pairs. Every remaining pair meets at a point with exactly two lines, giving 780−173=607 such points."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|4": Object.freeze({
      year: 2023, form: "I", question: 4, answer: "12",
      domainByLocale: Object.freeze({ "zh-Hans": "质因数与完全平方数", ko: "소인수와 완전제곱수", en: "Prime factors and perfect squares" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["阶乘的质因数分解", "指数奇偶性", "乘积求和"]), ko: Object.freeze(["계승의 소인수분해", "지수의 홀짝", "곱의 합"]), en: Object.freeze(["prime factorization of a factorial", "parity of exponents", "factored sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "13!=2¹⁰·3⁵·5²·7·11·13。为了使13!/m为平方数，m中每个素因子的指数须与13!中的指数同奇偶且不更大。故2的指数为0,2,…,10；3为1,3,5；5为0或2；7、11、13各为1。",
          "所有合格m之和可按指数选择相乘：(1+4+…+1024)(3+27+243)(1+25)·7·11·13=1365·273·26·1001。分解各因子得到和为2·3²·5·7³·11·13⁴。所求指数和为1+2+1+3+1+4=12。"
        ]),
        ko: Object.freeze([
          "13!=2¹⁰·3⁵·5²·7·11·13입니다. 13!/m이 완전제곱이 되려면 m의 각 소인수 지수는 13!의 지수와 홀짝이 같고 그보다 크지 않아야 합니다. 따라서 2의 지수는 0,2,…,10; 3은 1,3,5; 5는 0 또는2; 7,11,13은 각각1입니다.",
          "가능한 m의 합은 지수 선택을 곱해 (1+4+…+1024)(3+27+243)(1+25)·7·11·13=1365·273·26·1001입니다. 소인수분해하면 2·3²·5·7³·11·13⁴이므로 지수 합은 1+2+1+3+1+4=12입니다."
        ]),
        en: Object.freeze([
          "The prime factorization is 13!=2¹⁰·3⁵·5²·7·11·13. For 13!/m to be a square, each exponent in m must have the same parity as the corresponding exponent in 13! and cannot exceed it. Thus the exponent of 2 is 0,2,…,10; of 3 is 1,3,5; of 5 is 0 or 2; and of 7, 11, and 13 it is 1.",
          "The sum of all valid m factors by independent exponent choices: (1+4+…+1024)(3+27+243)(1+25)·7·11·13=1365·273·26·1001. Factoring gives 2·3²·5·7³·11·13⁴. The requested exponent sum is 1+2+1+3+1+4=12."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|5": Object.freeze({
      year: 2023, form: "I", question: 5, answer: "106",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与三角恒等式", ko: "원과 삼각 항등식", en: "Circles and trigonometric identities" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆周角坐标", "距离乘积", "勾股恒等式"]), ko: Object.freeze(["원 위 점의 좌표", "거리의 곱", "피타고라스 항등식"]), en: Object.freeze(["coordinates on a circle", "products of distances", "Pythagorean identity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设正方形外接圆半径为R，把顶点放在(R,0)、(0,R)、(−R,0)、(0,−R)，令P=(Rcosθ,Rsinθ)。由距离公式，PA²=2R²(1−cosθ)、PC²=2R²(1+cosθ)，所以PA·PC=2R²|sinθ|=56。同理PB·PD=2R²|cosθ|=90。",
          "两式平方相加并用sin²θ+cos²θ=1，得4R⁴=56²+90²=11236，因此2R²=106。正方形面积为对角线平方的一半，即(2R)²/2=2R²=106。"
        ]),
        ko: Object.freeze([
          "정사각형 외접원의 반지름을 R로 두고 꼭짓점을 (R,0), (0,R), (−R,0), (0,−R)로 잡습니다. P=(Rcosθ,Rsinθ)라 하면 거리 공식으로 PA²=2R²(1−cosθ), PC²=2R²(1+cosθ)이고 PA·PC=2R²|sinθ|=56입니다. 같은 방식으로 PB·PD=2R²|cosθ|=90입니다.",
          "두 식을 제곱해 더하고 sin²θ+cos²θ=1을 쓰면 4R⁴=56²+90²=11236이므로 2R²=106입니다. 정사각형 넓이는 대각선 제곱의 절반인 (2R)²/2=2R²=106입니다."
        ]),
        en: Object.freeze([
          "Let R be the circumradius and place the square's vertices at (R,0), (0,R), (−R,0), and (0,−R). Write P=(Rcosθ,Rsinθ). The distance formula gives PA²=2R²(1−cosθ) and PC²=2R²(1+cosθ), so PA·PC=2R²|sinθ|=56. Similarly, PB·PD=2R²|cosθ|=90.",
          "Square and add the two equations, using sin²θ+cos²θ=1: 4R⁴=56²+90²=11236, so 2R²=106. The square's area is half its diagonal squared, (2R)²/2=2R²=106."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|6": Object.freeze({
      year: 2023, form: "I", question: 6, answer: "51",
      domainByLocale: Object.freeze({ "zh-Hans": "期望值与动态规划", ko: "기댓값과 동적 계획법", en: "Expected value and dynamic programming" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["最优猜测", "条件期望", "状态递推"]), ko: Object.freeze(["최적 추측", "조건부 기댓값", "상태 점화식"]), en: Object.freeze(["optimal guessing", "conditional expectation", "state recurrence"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "剩r张红牌、b张黑牌时，牌序随机性不受当前猜测影响；猜测只改变这一张是否正确，所以猜剩余较多的颜色最优。记最大期望正确数为E(r,b)，则E(r,0)=r、E(0,b)=b，且E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b)。",
          "利用对称性递推：E(1,1)=3/2，E(2,1)=7/3，E(2,2)=17/6，E(3,1)=13/4，E(3,2)=18/5。于是E(3,3)=1/2+18/5=41/10，所求分子分母和为51。"
        ]),
        ko: Object.freeze([
          "빨간 카드 r장, 검은 카드 b장이 남았을 때 다음 카드의 색 분포는 현재 추측과 무관합니다. 따라서 즉시 맞힐 확률을 최대로 하려면 더 많이 남은 색을 추측하면 됩니다. 최적 기댓값을 E(r,b)라 하면 E(r,0)=r, E(0,b)=b이고 E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b)입니다.",
          "대칭성을 이용해 재귀적으로 계산하면 E(1,1)=3/2, E(2,1)=7/3, E(2,2)=17/6, E(3,1)=13/4, E(3,2)=18/5입니다. 따라서 E(3,3)=1/2+18/5=41/10이고 분자와 분모의 합은 51입니다."
        ]),
        en: Object.freeze([
          "With r red and b black cards remaining, the next-card distribution is unaffected by the guess; the guess only changes the immediate chance of being correct. So guess the more numerous color. Let E(r,b) be the optimal expected number correct from that state. Then E(r,0)=r, E(0,b)=b, and E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b).",
          "By symmetry and recurrence, E(1,1)=3/2, E(2,1)=7/3, E(2,2)=17/6, E(3,1)=13/4, and E(3,2)=18/5. Thus E(3,3)=1/2+18/5=41/10, and the numerator plus denominator is 51."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|7": Object.freeze({
      year: 2023, form: "I", question: 7, answer: "49",
      domainByLocale: Object.freeze({ "zh-Hans": "模运算与同余", ko: "나머지와 합동식", en: "Remainders and congruences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模60周期", "余数分类", "区间计数"]), ko: Object.freeze(["법 60 주기", "나머지 분류", "구간에서 세기"]), en: Object.freeze(["period 60", "remainder cases", "counting in an interval"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "余数只取决于n模60。记r_k为n除以k的余数，则r₂与r₄、r₆奇偶相同，且r₃与r₆模3相同。若r₂=0，互异性依次迫使r₄=2、r₆=4、r₃=1、r₅=3，得到n≡58 (mod 60)。",
          "若r₂=1，则r₄=3、r₆=5、r₃=2；r₅只能为0或4。对应n≡35或59 (mod 60)。小于1000的正整数中，35模60有17个，58与59模60各有16个，总计49个。"
        ]),
        ko: Object.freeze([
          "조건은 n mod 60에 따라 반복됩니다. n을 k로 나눈 나머지를 r_k라 하면 r₂와 r₄,r₆는 같은 홀짝이고 r₃≡r₆ (mod 3)입니다. r₂=0이면 나머지들이 서로 달라야 하므로 r₄=2, r₆=4, r₃=1, r₅=3으로 강제되어 n≡58 (mod 60)입니다.",
          "r₂=1이면 r₄=3, r₆=5, r₃=2이고, r₅는 0 또는4입니다. 각각 n≡35 또는59 (mod 60)을 줍니다. 1000보다 작은 양의 정수 중 35 나머지류에는 17개, 58과59 나머지류에는 각각16개가 있어 합계 49개입니다."
        ]),
        en: Object.freeze([
          "The condition is periodic modulo 60. Let r_k be the remainder modulo k. The parities of r₂, r₄, and r₆ agree, and r₃≡r₆ (mod 3). If r₂=0, distinctness forces r₄=2, r₆=4, r₃=1, and r₅=3, so n≡58 (mod 60).",
          "If r₂=1, then r₄=3, r₆=5, r₃=2, and r₅ can only be 0 or 4, giving n≡35 or 59 (mod 60). Below 1000, the 35 class has 17 positive integers and the 58 and 59 classes have 16 each, for a total of 49."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|8": Object.freeze({
      year: 2023, form: "I", question: 8, answer: "125",
      domainByLocale: Object.freeze({ "zh-Hans": "菱形与坐标几何", ko: "마름모와 좌표기하", en: "Rhombi and coordinate geometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["内切圆与平行边", "点到切线距离", "三角函数方程"]), ko: Object.freeze(["내접원과 평행한 변", "접선까지 거리", "삼각방정식"]), en: Object.freeze(["incircle and parallel sides", "distance to a tangent", "trigonometric equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "到平行边DA、BC的距离之和等于菱形高，所以高为9+16=25，内切圆半径为25/2。把内切圆心置于原点，令DA、BC分别为y=25/2与y=−25/2。点P到DA距离9，故y_P=7/2；又P在内切圆上，因此x_P=±12。",
          "令α=∠BAD。可把AB切线写成x sinα+y cosα=−25/2，内部点到直线的有向距离为x sinα+y cosα+25/2。令该距离等于5并代入P，排除x=12后得到24sinα−7cosα=15。联立sin²α+cos²α=1，sinα为4/5或44/125；后者会使cosα<0，与锐角条件矛盾。于是边长=高/sinα=25/(4/5)=125/4，周长为125。"
        ]),
        ko: Object.freeze([
          "평행한 변 DA와 BC까지의 거리는 합이 마름모의 높이이므로 높이는 9+16=25입니다. 내접원의 반지름은 25/2입니다. 내접원 중심을 원점으로 두고 DA, BC를 각각 y=25/2, y=−25/2로 놓습니다. P에서 DA까지 거리가 9이므로 y_P=7/2이고, P가 내접원 위에 있어 x_P=±12입니다.",
          "α=∠BAD라 하겠습니다. AB 접선은 x sinα+y cosα=−25/2로 둘 수 있고, 내부 점에서 직선까지의 거리는 x sinα+y cosα+25/2입니다. 이 거리를 5로 두고 P를 대입하면 x=12는 불가능하여 x=−12이고, 24sinα−7cosα=15를 얻습니다. sin²α+cos²α=1과 풀면 sinα=4/5 또는44/125입니다. 후자는 cosα<0을 만들어 예각 조건에 어긋납니다. 따라서 변 길이는 높이/sinα=25/(4/5)=125/4이고 둘레는125입니다."
        ]),
        en: Object.freeze([
          "Distances from P to the parallel sides DA and BC add to the rhombus height, so the height is 9+16=25 and the incircle radius is 25/2. Center the incircle at the origin and set DA, BC to y=25/2 and y=−25/2. Since P is 9 from DA, y_P=7/2; because P lies on the incircle, x_P=±12.",
          "Let α=∠BAD. Orient the tangent AB as x sinα+y cosα=−25/2, so the interior point's distance to it is x sinα+y cosα+25/2. Setting this equal to 5 at P rules out x=12 and gives 24sinα−7cosα=15. Combining with sin²α+cos²α=1 yields sinα=4/5 or 44/125; the latter makes cosα negative, contradicting the acute angle. Thus the side length is height/sinα=25/(4/5)=125/4, and the perimeter is 125."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|9": Object.freeze({
      year: 2023, form: "I", question: 9, answer: "738",
      domainByLocale: Object.freeze({ "zh-Hans": "多项式与整数根", ko: "다항식과 정수근", en: "Polynomials and integer roots" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["因式分解", "韦达定理", "分类计数"]), ko: Object.freeze(["인수분해", "근과 계수의 관계", "경우 나누기"]), en: Object.freeze(["factoring", "Vieta's formulas", "case counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设p(x)=x³+ax²+bx+c。因p(m)=p(2)且m≠2，必有m为二次因式Q(x)=x²+(a+2)x+(b+2a+4)的整数根。要求Q除m外恰有一个不同的整数根，分两类：Q的两个根为2与k（k≠2），或Q有重根k（k≠2）。",
          "第一类由根和、积得a=−4−k、b=4k+4。限制−20≤b≤20给出−6≤k≤4，除去k=2后有10组(a,b)。第二类得a=−2k−2、b=k²+4k；结合系数范围可得−6≤k≤1，恰有8组。两类不重叠，共18组。c有41种选择，因此共有18·41=738个多项式。"
        ]),
        ko: Object.freeze([
          "p(x)=x³+ax²+bx+c라 하겠습니다. p(m)=p(2), m≠2이므로 m은 Q(x)=x²+(a+2)x+(b+2a+4)의 정수근입니다. Q가 m 외에 서로 다른 정수근을 정확히 하나 더 갖는 경우를 나눕니다. Q의 두 근이 2와 k인 경우, 또는 k가 중근인 경우입니다. 여기서 k≠2입니다.",
          "첫째 경우 근의 합과 곱으로 a=−4−k, b=4k+4입니다. −20≤b≤20에서 −6≤k≤4이고 k=2를 빼면 (a,b)는 10쌍입니다. 중근인 경우 a=−2k−2, b=k²+4k이며 계수 범위를 적용하면 k=−6,…,1의 8쌍입니다. 두 경우는 겹치지 않습니다. c는 −20부터20까지 41개이므로 전체는 (10+8)·41=738입니다."
        ]),
        en: Object.freeze([
          "Let p(x)=x³+ax²+bx+c. Since p(m)=p(2) with m≠2, m is an integer root of Q(x)=x²+(a+2)x+(b+2a+4), where p(x)−p(2)=(x−2)Q(x). Q must have exactly one distinct integer root other than m. Thus its roots are either 2 and k, or a repeated k, with k≠2.",
          "In the first case Vieta gives a=−4−k and b=4k+4. The coefficient bound gives −6≤k≤4; excluding 2 leaves 10 pairs (a,b). In the repeated-root case, a=−2k−2 and b=k²+4k; the coefficient bounds allow k=−6,…,1, giving 8 pairs. The cases are disjoint. There are 41 choices for c, so the total is (10+8)·41=738."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|10": Object.freeze({
      year: 2023, form: "I", question: 10, answer: "944",
      domainByLocale: Object.freeze({ "zh-Hans": "求和与取整函数", ko: "합과 바닥 함수", en: "Sums and floor functions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["配平方程", "余数周期", "取整求和"]), ko: Object.freeze(["합을 0에 맞추기", "나머지 주기", "바닥 함수의 합"]), en: Object.freeze(["balancing the raw sum", "remainder periodicity", "floor sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令S(a)=Σₙ₌₁²⁰²³ floor((n²−na)/5)。未取整的分子和为Σn²−aΣn=Σn((2n+1)/3−a)，仅当a=1349时为0；a为其他整数时，其绝对值至少增加Σn=2,047,276，除以5后远大于2023次取整可能带来的误差，所以符合−1000<S(a)<1000的唯一a是1349。",
          "对a=1349，n²−1349n≡n(n+1) (mod 5)。按n模5的余数0,1,2,3,4，余数依次为0,2,1,2,0；404个完整周期贡献2020，最后的1,2,3三个余数再贡献5，余数总和为2025。因此S(1349)=(0−2025)/5=−405，所求a+S(a)=1349−405=944。"
        ]),
        ko: Object.freeze([
          "S(a)=Σₙ₌₁²⁰²³⌊(n²−na)/5⌋라 두겠습니다. 바닥 함수를 빼기 전 분자 합은 Σn²−aΣn=Σn((2n+1)/3−a)입니다. 이 합이 0이 되는 정수는 a=1349뿐입니다. 다른 정수 a에서는 합이 최소 Σn=2,047,276만큼 변하므로, 2023개의 바닥 처리 오차를 고려해도 −1000<S(a)<1000이 될 수 없습니다.",
          "a=1349일 때 분자는 n²−1349n≡n(n+1) (mod 5)입니다. n mod5가 0,1,2,3,4일 때 나머지는 0,2,1,2,0으로 한 주기의 합은5입니다. 404주기와 남은 세 항의 합으로 나머지 총합은 2025입니다. 따라서 S(1349)=(0−2025)/5=−405이고, a+S(a)=1349−405=944입니다."
        ]),
        en: Object.freeze([
          "Let S(a)=Σₙ₌₁²⁰²³ floor((n²−na)/5). Before flooring, the numerator sum is Σn²−aΣn=Σn((2n+1)/3−a), which is zero only at the integer a=1349. Any other integer changes this sum by at least Σn=2,047,276; after division by 5, that is far larger than the total possible error from 2023 floors. Hence 1349 is the only a for which −1000<S(a)<1000.",
          "For a=1349, n²−1349n≡n(n+1) (mod 5). As n mod 5 is 0,1,2,3,4, the remainders are 0,2,1,2,0, summing to 5 per block. There are 404 full blocks; the last three remainders add 5, so the total remainder sum is 2025. Thus S(1349)=(0−2025)/5=−405 and a+S(a)=1349−405=944."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|11": Object.freeze({
      year: 2023, form: "I", question: 11, answer: "235",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합론", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["唯一相邻对", "不相邻子集", "斐波那契递推"]), ko: Object.freeze(["유일한 연속 쌍", "비인접 부분집합", "피보나치 수열"]), en: Object.freeze(["unique adjacent pair", "nonadjacent subsets", "Fibonacci recurrence"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "先指定唯一的相邻对{k,k+1}，其中1≤k≤9。为避免出现第二对相邻整数，k−1和k+2（若在集合范围内）必须不选；其余左侧有k−2个位置，右侧有8−k个位置，各自都不能选相邻数。",
          "长度为m的线段中，不含相邻位置的子集数为Fₘ₊₂（F₁=F₂=1）。所以固定k的方案数为F_kF₁₀₋ₖ。对k=1,…,9求和，得到235。唯一相邻对保证每个集合只计一次。"
        ]),
        ko: Object.freeze([
          "유일한 연속 쌍을 {k,k+1}로 먼저 고릅니다(1≤k≤9). 다른 연속 쌍이 생기지 않으려면 k−1과 k+2는 선택할 수 없습니다. 그러면 왼쪽에 k−2개, 오른쪽에 8−k개의 자리가 남으며, 각 구간에서 서로 이웃한 수를 동시에 고르면 안 됩니다.",
          "길이 m인 구간에서 인접한 위치를 고르지 않는 부분집합 수는 Fₘ₊₂입니다(F₁=F₂=1). 따라서 고정한 k에 대한 수는 F_kF₁₀₋ₖ이고, k=1부터9까지 합하면 235입니다. 유일한 연속 쌍을 기준으로 나눴으므로 중복 계산도 없습니다."
        ]),
        en: Object.freeze([
          "Choose the unique consecutive pair {k,k+1}, where 1≤k≤9. To prevent another such pair, k−1 and k+2 must be omitted when they lie in the set. This leaves k−2 positions on the left and 8−k on the right, with no adjacent choices within either block.",
          "The number of subsets of a length-m block with no adjacent positions is Fₘ₊₂, where F₁=F₂=1. Thus a fixed k contributes F_kF₁₀₋ₖ. Summing for k=1,…,9 gives 235. Each subset is counted once because its unique adjacent pair determines k."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|12": Object.freeze({
      year: 2023, form: "I", question: 12, answer: "75",
      domainByLocale: Object.freeze({ "zh-Hans": "等边三角形与向量", ko: "정삼각형과 벡터", en: "Equilateral triangles and vectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["Viviani定理", "方向向量", "正切与余切"]), ko: Object.freeze(["비비아니 정리", "방향벡터", "탄젠트와 코탄젠트"]), en: Object.freeze(["Viviani's theorem", "direction vectors", "tangent and cotangent"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设等边三角形边长为55，取B=(0,0)、C=(55,0)、A=(55/2,55√3/2)。由题给距离，D=(7,0)、E=(40,15√3)、F=(15/2,15√3/2)。令三条边的单位方向向量依次为u₁（C到A）、u₂（A到B）、u₃（B到C），则u₁+u₂+u₃=0。",
          "每个等式∠AEP=∠BFP=∠CDP=θ把P到对应边的投影写成有向距离乘cotθ。把三个投影关系相加，含P的项因u₁+u₂+u₃=0而抵消。三个固定点的内积为E·u₁=5/2、F·u₂=−15、D·u₃=7，故(55√3/2)cotθ=11/2。于是cotθ=1/(5√3)，tan²θ=75。"
        ]),
        ko: Object.freeze([
          "한 변이 55인 정삼각형을 B=(0,0), C=(55,0), A=(55/2,55√3/2)로 둡니다. 조건에서 D=(7,0), E=(40,15√3), F=(15/2,15√3/2)입니다. 세 변의 단위 방향벡터를 u₁(C에서 A), u₂(A에서 B), u₃(B에서 C)로 두면 u₁+u₂+u₃=0입니다.",
          "각이 θ인 세 조건을 해당 변 방향으로 투영하면 P의 투영항은 각 점에서 변까지의 유향거리와 cotθ의 곱으로 표현됩니다. 세 식을 더하면 P항은 단위벡터 합이 0이라 없어집니다. 고정항은 E·u₁=5/2, F·u₂=−15, D·u₃=7이므로 (55√3/2)cotθ=11/2입니다. 따라서 cotθ=1/(5√3), tan²θ=75입니다."
        ]),
        en: Object.freeze([
          "For the equilateral triangle of side 55, set B=(0,0), C=(55,0), and A=(55/2,55√3/2). The given distances give D=(7,0), E=(40,15√3), and F=(15/2,15√3/2). Let u₁,u₂,u₃ be unit vectors along C→A, A→B, and B→C. They sum to zero.",
          "Project each equal-angle condition onto its corresponding side direction; the projection of P is the signed distance to that side times cotθ. Adding the three relations cancels all P terms because u₁+u₂+u₃=0. The fixed dot products are E·u₁=5/2, F·u₂=−15, and D·u₃=7, giving (55√3/2)cotθ=11/2. Hence cotθ=1/(5√3), so tan²θ=75."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|13": Object.freeze({
      year: 2023, form: "I", question: 13, answer: "125",
      domainByLocale: Object.freeze({ "zh-Hans": "平行六面体与Gram行列式", ko: "평행육면체와 그람 행렬식", en: "Parallelepipeds and Gram determinants" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["棱长与点积", "Gram行列式", "体积比"]), ko: Object.freeze(["모서리 길이와 내적", "그람 행렬식", "부피의 비"]), en: Object.freeze(["edge lengths and dot products", "Gram determinant", "volume ratio"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设从同一顶点出发的棱向量为u,v,w。菱形面的对角线平方为|u+v|²与|u−v|²，分别是21和31；相减得|u|²+|v|²=26，每条棱平方为13，因此u·v=±5/2。同理另外两个点积也各为±5/2。",
          "体积平方是Gram矩阵的行列式：V²=13³+2(u·v)(v·w)(w·u)−13[(u·v)²+(v·w)²+(w·u)²]。乘积取正负给出V²分别为7938/4与7688/4。较大体积/较小体积=√(7938/7688)=63/62，故m+n=125。"
        ]),
        ko: Object.freeze([
          "한 꼭짓점에서 나가는 모서리 벡터를 u,v,w라 합시다. 마름모 면의 대각선 제곱은 |u+v|²와 |u−v|²이고, 주어진 값 21과31의 차로부터 |u|²+|v|²=26입니다. 각 모서리 제곱이13이므로 u·v=±5/2이며 다른 두 내적도 각각 ±5/2입니다.",
          "부피 제곱은 그람 행렬식입니다. V²=13³+2(u·v)(v·w)(w·u)−13[(u·v)²+(v·w)²+(w·u)²]입니다. 내적 세 개의 곱이 양수/음수일 때 V²은 각각 7938/4, 7688/4입니다. 큰 부피와 작은 부피의 비는 √(7938/7688)=63/62이므로 m+n=125입니다."
        ]),
        en: Object.freeze([
          "Let u,v,w be the three edge vectors from one vertex. The rhombus face diagonals have squared lengths |u+v|² and |u−v|²; their given values 21 and 31 imply |u|²+|v|²=26. Since each edge has squared length 13, u·v=±5/2. The other two pairwise dot products are also ±5/2.",
          "The squared volume is the Gram determinant: V²=13³+2(u·v)(v·w)(w·u)−13[(u·v)²+(v·w)²+(w·u)²]. The positive and negative signs of the product give V²=7938/4 and 7688/4. The volume ratio is √(7938/7688)=63/62, so m+n=125."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|14": Object.freeze({
      year: 2023, form: "I", question: 14, answer: "608",
      domainByLocale: Object.freeze({ "zh-Hans": "离散结构与Hamilton回路", ko: "이산구조와 해밀턴 순환", en: "Discrete structures and Hamiltonian cycles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模12网格", "状态转移", "最大公约数条件"]), ko: Object.freeze(["mod 12 격자", "상태 전이", "최대공약수 조건"]), en: Object.freeze(["modulo-12 grid", "state transitions", "gcd condition"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "把两只手的位置记为模12坐标(i,j)。每一步只能让一个坐标加1。记录每次从第j行离开时的列集合S_j；为使下一行的到达位置衔接，必须有S_(j−1)=S_j+1（模12）。所以所有S_j由S₀决定，且其大小c固定。",
          "沿着行列移动所成的回路能覆盖全部144个格点，当且仅当c与12互素；否则会分成多个较短回路。可选c为1,5,7,11。对每个c，选择S₀有C(12,c)种，因此总数C(12,1)+C(12,5)+C(12,7)+C(12,11)=1608，除以1000的余数为608。"
        ]),
        ko: Object.freeze([
          "두 손의 위치를 (i,j)∈Z₁₂²로 나타냅니다. 매 단계에서 한 좌표만 1 증가합니다. j행에서 다음 행으로 나갈 때의 열 집합을 S_j라 하면, 행 사이 연결 때문에 S_(j−1)=S_j+1 (mod12)여야 합니다. 따라서 모든 S_j는 S₀로 정해지고 그 크기 c는 일정합니다.",
          "이 이동이 144개 위치를 하나의 순환으로 모두 방문할 조건은 c와12가 서로소인 것입니다. 아니면 여러 짧은 순환으로 분리됩니다. 가능한 c는1,5,7,11이고, 각 c에 대해 S₀를 고르는 수는 C(12,c)입니다. 합은 C(12,1)+C(12,5)+C(12,7)+C(12,11)=1608이므로 나머지는608입니다."
        ]),
        en: Object.freeze([
          "Represent the two hand positions by (i,j) in Z₁₂². At each move exactly one coordinate increases by 1. Let S_j be the set of columns from which the path exits row j. To connect consecutive rows, S_(j−1)=S_j+1 modulo 12. Thus all these sets are determined by S₀ and have the same size c.",
          "The resulting walk is one cycle through all 144 states exactly when gcd(c,12)=1; otherwise it splits into shorter cycles. Hence c∈{1,5,7,11}. Choosing S₀ gives C(12,c) possibilities, for a total C(12,1)+C(12,5)+C(12,7)+C(12,11)=1608. The requested remainder is 608."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|I|15": Object.freeze({
      year: 2023, form: "I", question: 15, answer: "349",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与三角形不等式", ko: "복소수와 삼각형 부등식", en: "Complex numbers and triangle inequalities" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["复数立方", "边长关系", "有界枚举"]), ko: Object.freeze(["복소수의 세제곱", "변 길이 조건", "유한 범위 점검"]), en: Object.freeze(["complex cubes", "side-length conditions", "bounded enumeration"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令z=a+bi、p=a²+b²。p=2可以成立，但不是最大值。奇素数情形由符号与交换对称性可设a>b>0；此时a,b奇偶性不同。展开z³并因式分解：Re(z³)+Im(z³)=(a−b)(p+4ab)，Re(z³)−Im(z³)=(a+b)(p−4ab)。三边p、|Re(z³)|、|Im(z³)|构成三角形，当且仅当两实部虚部绝对值之和大于p，且两者之差的绝对值小于p。第一条件自动成立，因为(a−b)(p+4ab)>p；第二条件等价于(a+b)|p−4ab|<p。",
          "记f(a)=a²+b²−4ab。由a+b>√p，必要条件是|f(a)|<√p<32；并且a≤31、b≤21。若b≥9，凸二次函数f在a∈[b,31]上的最大值在端点，且f(b)≤−162、f(31)≤−74，矛盾，所以b≤8。若b≥2且b<a≤3b，则f(a)≤−2b²<−√p，也不可能。对a>3b，f每增一单位的增量大于1，而√(a²+b²)的增量小于1，因此边界只需检查相邻整数；结合a、b奇偶相反，逐一得到候选(a,b)：(4,1),(7,2),(12,3),(15,4),(18,5),(23,6),(26,7),(29,8)，对应p=17,53,153,241,349,565,725,905。去掉合数后最大的是349。取z=18+5i，z³=4482+4735i，且两大边之差为253<349，确实构成三角形。"
        ]),
        ko: Object.freeze([
          "z=a+bi, p=a²+b²라 둡니다. p=2도 조건을 만족하지만 최댓값은 아닙니다. 홀수 소수라면 부호와 좌표 교환 대칭으로 a>b>0이라 둘 수 있고, a,b의 홀짝은 서로 다릅니다. 전개하면 Re(z³)+Im(z³)=(a−b)(p+4ab), Re(z³)−Im(z³)=(a+b)(p−4ab)입니다. p, |Re(z³)|, |Im(z³)|가 삼각형의 변이 되려면 두 실수부·허수부 절댓값의 합은 p보다 크고, 차의 절댓값은 p보다 작아야 합니다. 첫 조건은 (a−b)(p+4ab)>p라 자동으로 성립하고, 둘째 조건은 (a+b)|p−4ab|<p입니다.",
          "f(a)=a²+b²−4ab라 하면 a+b>√p이므로 |f(a)|<√p<32가 필요합니다. 또 a≤31, b≤21입니다. b≥9라면 볼록한 f가 구간 a∈[b,31]에서 양 끝점 값보다 커질 수 없는데, f(b)≤−162이고 f(31)≤−74여서 모순입니다. 따라서 b≤8입니다. b≥2, b<a≤3b이면 f(a)≤−2b²<−√p여서 제외됩니다. a>3b에서는 f의 증가량이 √(a²+b²)의 증가량보다 커서 경계 부근의 인접 정수만 확인하면 됩니다. 홀짝 조건과 함께 확인한 후보 (a,b)는 (4,1),(7,2),(12,3),(15,4),(18,5),(23,6),(26,7),(29,8)이고 p는 각각 17,53,153,241,349,565,725,905입니다. 합성수를 제외하면 최댓값은349입니다. z=18+5i일 때 z³=4482+4735i이며 두 큰 변의 차 253이 349보다 작으므로 실제 삼각형이 됩니다."
        ]),
        en: Object.freeze([
          "Write z=a+bi and p=a²+b². The prime p=2 works but cannot be maximal. For an odd prime, sign and coordinate symmetries let us assume a>b>0; a and b have opposite parity. Expanding z³ gives Re(z³)+Im(z³)=(a−b)(p+4ab) and Re(z³)−Im(z³)=(a+b)(p−4ab). The lengths p, |Re(z³)|, and |Im(z³)| form a triangle exactly when the sum of the last two exceeds p and their absolute difference is less than p. The first condition is automatic because (a−b)(p+4ab)>p; the second is equivalent to (a+b)|p−4ab|<p.",
          "Set f(a)=a²+b²−4ab. Since a+b>√p, we need |f(a)|<√p<32; also a≤31 and b≤21. If b≥9, convexity makes f on a∈[b,31] no larger than its endpoint maximum, while f(b)≤−162 and f(31)≤−74, impossible. Thus b≤8. For b≥2 and b<a≤3b, f(a)≤−2b²<−√p, also impossible. For a>3b, f increases per unit by more than √(a²+b²) does, so only neighboring boundary integers need checking. With opposite parity, the candidates are (a,b)=(4,1),(7,2),(12,3),(15,4),(18,5),(23,6),(26,7),(29,8), giving p=17,53,153,241,349,565,725,905. Removing composites leaves 349 as the largest prime. It is attained at z=18+5i: z³=4482+4735i and the difference of the two larger sides is 253<349, so the triangle exists."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|1": Object.freeze({
      year: 2023, form: "II", question: 1, answer: "220",
      domainByLocale: Object.freeze({ "zh-Hans": "等差数列", ko: "등차수열", en: "Arithmetic sequences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["首末项关系", "数列求和"]), ko: Object.freeze(["첫째항과 끝항의 관계", "수열의 합"]), en: Object.freeze(["first and last terms", "sequence sums"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["设六棵树的苹果数为 a, a + d, …, a + 5d。最多是最少的两倍，所以 a + 5d = 2a，即 a = 5d。", "六项和为 6a + 15d = 45d = 990，故 d = 22。最多的一棵有 a + 5d = 10d = 220 个苹果。"]),
        ko: Object.freeze(["여섯 나무의 사과 수를 a, a + d, …, a + 5d라고 놓아요. 가장 많은 수가 가장 적은 수의 두 배이므로 a + 5d = 2a, 즉 a = 5d예요.", "여섯 항의 합은 6a + 15d = 45d = 990이므로 d = 22예요. 따라서 가장 많은 사과의 수는 a + 5d = 10d = 220개예요."]),
        en: Object.freeze(["Write the six counts as a, a + d, …, a + 5d. The largest is twice the smallest, so a + 5d = 2a and a = 5d.", "The total is 6a + 15d = 45d = 990, giving d = 22. The largest count is a + 5d = 10d = 220."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|2": Object.freeze({
      year: 2023, form: "II", question: 2, answer: "585",
      domainByLocale: Object.freeze({ "zh-Hans": "进制与回文数", ko: "진법과 회문수", en: "Bases and palindromes" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["八进制表示", "位数界限", "有限检查"]), ko: Object.freeze(["8진법 표현", "자릿수 범위", "유한한 후보 점검"]), en: Object.freeze(["base-eight notation", "digit-length bounds", "finite checking"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["三位八进制数不超过 511。小于 1000 的四位八进制回文数首尾只能是 1，故形如 1bb1₈ = 513 + 72b，其中 0 ≤ b ≤ 6。", "候选数按十进制从大到小是 945、873、801、729、657、585、513。第一个十进制回文数是 585，且 585 = 1111₈。"]),
        ko: Object.freeze(["세 자리 8진수의 최댓값은 511이에요. 1000보다 작은 네 자리 8진 회문수는 맨 앞과 뒤가 1이어야 하므로 1bb1₈ = 513 + 72b 꼴이며 0 ≤ b ≤ 6이에요.", "십진수 후보를 큰 순서로 쓰면 945, 873, 801, 729, 657, 585, 513이에요. 처음으로 십진 회문수가 되는 585는 8진법으로 1111₈이에요."]),
        en: Object.freeze(["Every three-digit octal number is at most 511. A four-digit octal palindrome below 1000 begins and ends with 1, so it is 1bb1₈ = 513 + 72b for 0 ≤ b ≤ 6.", "Descending decimal candidates are 945, 873, 801, 729, 657, 585, and 513. The first decimal palindrome is 585, and 585 = 1111₈."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|3": Object.freeze({
      year: 2023, form: "II", question: 3, answer: "250",
      domainByLocale: Object.freeze({ "zh-Hans": "角追与正弦定理", ko: "각도 추적과 사인 법칙", en: "Angle chasing and the law of sines" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["等腰直角三角形", "三角形内角和", "正弦定理"]), ko: Object.freeze(["직각 이등변삼각형", "삼각형 내각의 합", "사인 법칙"]), en: Object.freeze(["isosceles right triangle", "angle sums", "law of sines"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["令公共角为ω，并设AB=AC=L。由∠A=90°及∠PAB=∠PCA=ω，得∠PAC=90°−ω；在△APC中于是∠APC=90°，所以L=AP/sinω=10/sinω。", "在△ABP中，∠A=ω、∠B=45°−ω，故∠APB=135°。正弦定理给出10/sin(45°−ω)=L/sin135°。代入L=10/sinω并用sin(45°−ω)=(cosω−sinω)/√2，得tanω=1/2，故sin²ω=1/5。面积为 L²/2 = 50 ÷ (1/5) = 250。"]),
        ko: Object.freeze(["공통각을 ω, AB=AC=L이라 둡니다. ∠A=90°이고 ∠PAB=∠PCA=ω이므로 ∠PAC=90°−ω입니다. △APC에서 ∠APC=90°가 되어 L=AP/sinω=10/sinω입니다.", "△ABP에서 ∠A=ω, ∠B=45°−ω이므로 ∠APB=135°입니다. 사인 법칙 10/sin(45°−ω)=L/sin135°에 L=10/sinω를 대입하고 sin(45°−ω)=(cosω−sinω)/√2를 쓰면 tanω=1/2입니다. 따라서 sin²ω=1/5, L²=500이고 삼각형의 넓이는 L²/2=250입니다."]),
        en: Object.freeze(["Let ω be the common angle and let AB=AC=L. Since ∠A=90° and ∠PAB=∠PCA=ω, ∠PAC=90°−ω. Thus ∠APC=90° in △APC, giving L=AP/sinω=10/sinω.", "In △ABP, the angles at A and B are ω and 45°−ω, so ∠APB=135°. The law of sines gives 10/sin(45°−ω)=L/sin135°. Substituting L and using sin(45°−ω)=(cosω−sinω)/√2 yields tanω=1/2. Hence sin²ω=1/5, L²=500, and the area L²/2 is 250."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|4": Object.freeze({
      year: 2023, form: "II", question: 4, answer: "273",
      domainByLocale: Object.freeze({ "zh-Hans": "非线性方程组", ko: "비선형 연립방정식", en: "Nonlinear systems" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["两两相减", "对称分支", "三次方程"]), ko: Object.freeze(["두 식의 차", "대칭인 경우 분류", "삼차방정식"]), en: Object.freeze(["subtracting equations", "symmetric cases", "cubic equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["第一式减第二式得 (y − 4)(x − z) = 0，因此 y = 4 或 x = z。", "若 y = 4，则 x + z = 15、xz = 44，于是 x 为 4 或 11。", "若 x = z，则 y = 60/x − 4。代入 x² + 4y = 60，整理为 (x − 4)(x − 6)(x + 10) = 0，得到 x 为 4、6 或 −10。", "合并得 x 的可能值为 −10、4、6、11，平方和为 100 + 16 + 36 + 121 = 273。"]),
        ko: Object.freeze(["첫째 식에서 둘째 식을 빼면 (y − 4)(x − z) = 0이므로 y = 4 또는 x = z예요.", "y = 4이면 x + z = 15, xz = 44이므로 x는 4 또는 11이에요.", "x = z이면 y = 60/x − 4예요. 이를 x² + 4y = 60에 대입해 정리하면 (x − 4)(x − 6)(x + 10) = 0이므로 x는 4, 6, −10이에요.", "가능한 값 전체는 −10, 4, 6, 11이고, 제곱의 합은 100 + 16 + 36 + 121 = 273이에요."]),
        en: Object.freeze(["Subtract the second equation from the first to get (y − 4)(x − z) = 0. Hence y = 4 or x = z.", "For y = 4, the equations reduce to x + z = 15 and xz = 44, so x is 4 or 11.", "For x = z, substitute y = 60/x − 4 into x² + 4y = 60. Simplifying gives (x − 4)(x − 6)(x + 10) = 0, so x is 4, 6, or −10.", "The distinct values are −10, 4, 6 and 11, with squared sum 100 + 16 + 36 + 121 = 273."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|5": Object.freeze({
      year: 2023, form: "II", question: 5, answer: "719",
      domainByLocale: Object.freeze({ "zh-Hans": "有理数与最大公因数", ko: "유리수와 최대공약수", en: "Rational numbers and greatest common divisors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["最简分数", "约分因子分类", "互素条件"]), ko: Object.freeze(["기약분수", "약분 경우 분류", "서로소 조건"]), en: Object.freeze(["reduced fractions", "cancellation cases", "coprimality"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["写r=a/b为最简分数，令g=gcd(b,55)。乘55后最简分数为(55a/g)/(b/g)，分子分母和相等的条件是a+b=55a/g+b/g。g只能是1,5,11,55；g=1或55会迫使a=0或b=0，不合正性。", "g=5时方程化为2b=25a，且gcd(a,b)=1，故(a,b)=(2,25)，得到r=2/25。g=11时得到5b=22a，故(a,b)=(5,22)，得到r=5/22。两数之和为2/25+5/22=169/550，答案为169+550=719。"]),
        ko: Object.freeze(["r=a/b를 기약분수로 두고 g=gcd(b,55)라 합니다. 55r을 기약분수로 쓰면 (55a/g)/(b/g)이고, 분자와 분모의 합이 같다는 조건은 a+b=55a/g+b/g입니다. g는1,5,11,55 중 하나입니다. g=1 또는55이면 a=0 또는 b=0을 강제하므로 제외됩니다.", "g=5이면 2b=25a이고 gcd(a,b)=1이므로 (a,b)=(2,25), r=2/25입니다. g=11이면 5b=22a이므로 (a,b)=(5,22), r=5/22입니다. 두 수의 합은 2/25+5/22=169/550이고, 요구한 값은169+550=719입니다."]),
        en: Object.freeze(["Write r=a/b in lowest terms and let g=gcd(b,55). The reduced form of 55r is (55a/g)/(b/g), so equal numerator-denominator sums require a+b=55a/g+b/g. The only possible g values are 1,5,11,55. The cases g=1 and g=55 force a=0 or b=0, impossible.", "For g=5 the equation becomes 2b=25a; coprimality forces (a,b)=(2,25), so r=2/25. For g=11 it becomes 5b=22a, forcing (a,b)=(5,22), so r=5/22. Their sum is 2/25+5/22=169/550, and the requested p+q is 169+550=719."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|6": Object.freeze({
      year: 2023, form: "II", question: 6, answer: "35",
      domainByLocale: Object.freeze({ "zh-Hans": "几何概率", ko: "기하확률", en: "Geometric probability" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["补区域", "条件概率", "独立坐标"]), ko: Object.freeze(["여집합 영역", "조건부확률", "좌표의 독립성"]), en: Object.freeze(["complementary region", "conditional probability", "independent coordinates"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["把L形区域看成[0,2]×[0,2]的大正方形去掉右上角的单位正方形。两点中点不在L形内，恰好是中点落在缺角，也就是x_A+x_B>2且y_A+y_B>2。", "要让两个坐标和都大于2，一个点必须落在上方小方格，另一个落在右侧小方格；区域面积为3，发生概率为2·(1/3)²=2/9。给定这种方格配对后，横坐标和大于2的概率为1/2，纵坐标同理，且两坐标独立，所以失败概率为(2/9)(1/2)²=1/18。所求概率17/18，故m+n=35。"]),
        ko: Object.freeze(["L자 영역은 [0,2]×[0,2] 정사각형에서 오른쪽 위 단위 정사각형을 뺀 모양입니다. 두 점의 중점이 L자 밖에 있는 경우는 중점이 빠진 모서리 정사각형 안에 있을 때이며, 이는 x_A+x_B>2와 y_A+y_B>2가 동시에 성립하는 경우입니다.", "두 좌표 합이 모두 2보다 크려면 한 점은 위쪽 작은 정사각형, 다른 점은 오른쪽 작은 정사각형에 있어야 합니다. 영역 넓이가3이므로 그 확률은 2·(1/3)²=2/9입니다. 이때 x좌표 합이2보다 클 확률과 y좌표 합이2보다 클 확률은 각각1/2이고 서로 독립입니다. 실패 확률은 (2/9)(1/2)²=1/18, 성공 확률은17/18이므로 m+n=35입니다."]),
        en: Object.freeze(["View the L-shaped region as [0,2]×[0,2] with the upper-right unit square removed. The midpoint is outside exactly when it lands in that missing square, which means x_A+x_B>2 and y_A+y_B>2.", "For both inequalities to hold, one point must be in the top unit square and the other in the right unit square. Since the region has area 3, this has probability 2(1/3)²=2/9. Conditional on this placement, each coordinate sum exceeds 2 with probability 1/2, independently. Thus the failure probability is (2/9)(1/2)²=1/18, and the desired probability is 17/18. Therefore m+n=35."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|7": Object.freeze({
      year: 2023, form: "II", question: 7, answer: "928",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数", ko: "조합론", en: "Combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["对顶点配对", "圆内接矩形", "补集分类"]), ko: Object.freeze(["대척점 쌍", "원에 내접한 직사각형", "경우 분류"]), en: Object.freeze(["antipodal pairs", "inscribed rectangles", "case counting"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["正十二边形的内接矩形，其两条对角线必须是直径。因此每个矩形由六对对顶点中的两对决定。同色矩形出现，当且仅当至少两对对顶点都全红或至少两对都全蓝。", "把每对分为全红、全蓝、混色（混色有两种）。有效涂色按全红、全蓝对数分别为0或1分类，数量是2⁶+6·2⁵+6·2⁵+6·5·2⁴=928。"]),
        ko: Object.freeze(["정십이각형에 내접한 직사각형의 두 대각선은 모두 지름이어야 합니다. 따라서 직사각형은 대척점 여섯 쌍 중 두 쌍을 고르면 정해집니다. 한 색의 직사각형이 생기는 것은 같은 색으로 모두 칠한 대척점 쌍이 둘 이상일 때입니다.", "각 쌍은 단색 빨강, 단색 파랑, 혼합(두 가지) 중 하나입니다. 단색 빨강 쌍과 파랑 쌍이 각각 0개 또는 1개인 경우를 세면 2⁶+6·2⁵+6·2⁵+6·5·2⁴=928가지입니다."]),
        en: Object.freeze(["The diagonals of a rectangle inscribed in the regular dodecagon must be diameters, so a rectangle is determined by choosing two of the six antipodal pairs. A monochromatic rectangle exists exactly when at least two antipodal pairs are both red or at least two are both blue.", "Classify each pair as solid red, solid blue, or mixed (two patterns). Valid colorings have at most one solid pair of each color. Counting the cases gives 2⁶+6·2⁵+6·2⁵+6·5·2⁴=928."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|8": Object.freeze({
      year: 2023, form: "II", question: 8, answer: "24",
      domainByLocale: Object.freeze({ "zh-Hans": "单位根与多项式", ko: "단위근과 다항식", en: "Roots of unity and polynomials" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["多项式求值乘积", "根与系数", "七次单位根"]), ko: Object.freeze(["다항식 값의 곱", "근과 계수", "7차 단위근"]), en: Object.freeze(["products of polynomial values", "roots and coefficients", "seventh roots of unity"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["令P(x)=x³+x+1，则题目乘积为P在全部七次单位根ωᵏ处的取值之积。设β₁,β₂,β₃为P的根。交换乘积顺序，并用∏ₖ(ωᵏ−β)=1−β⁷，得到∏ₖP(ωᵏ)=∏ⱼ(1−βⱼ⁷)。", "由β³=−β−1递推得β⁷=2β²−1，所以1−β⁷=2(1−β)(1+β)。对三个根相乘：2³P(1)(−P(−1))=8·3·1=24。"]),
        ko: Object.freeze(["P(x)=x³+x+1이라 두면 구하는 값은 모든 7차 단위근 ωᵏ에서의 P(ωᵏ)의 곱입니다. P의 세 근을 β₁,β₂,β₃라 하고 곱의 순서를 바꿉니다. ∏ₖ(ωᵏ−β)=1−β⁷이므로 전체 곱은 ∏ⱼ(1−βⱼ⁷)입니다.", "β³=−β−1을 반복하면 β⁷=2β²−1이어서 1−β⁷=2(1−β)(1+β)입니다. 세 근에 대해 곱하면 2³P(1)(−P(−1))=8·3·1=24입니다."]),
        en: Object.freeze(["Let P(x)=x³+x+1. The requested product is the product of P(ωᵏ) over all seventh roots of unity. If β₁,β₂,β₃ are the roots of P, reverse the order of multiplication and use ∏ₖ(ωᵏ−β)=1−β⁷ to get ∏ₖP(ωᵏ)=∏ⱼ(1−βⱼ⁷).", "From β³=−β−1, repeated reduction gives β⁷=2β²−1, so 1−β⁷=2(1−β)(1+β). Multiplying over the three roots yields 2³P(1)(−P(−1))=8·3·1=24."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|9": Object.freeze({
      year: 2023, form: "II", question: 9, answer: "33",
      domainByLocale: Object.freeze({ "zh-Hans": "相交圆与梯形", ko: "두 원의 교점과 사다리꼴", en: "Intersecting circles and trapezoids" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["根轴", "圆의 접선", "点幂"]), ko: Object.freeze(["근축", "원의 접선", "점의 거듭제곱"]), en: Object.freeze(["radical axis", "circle tangents", "power of a point"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["切点A、B到平行弦所在直线的垂足分别是XP、PY的中点。根轴PQ与公切线AB交于M；两圆切线长相等，故M也是AB中点。若X、Y在P同侧，这两个垂足距P分别为5、7，会推出MA=1；但点幂给出MA²=MP(MP+5)，且P在M、Q之间、PQ=5，故MP≥6，矛盾。因此X、Y分居P两侧，XY=24，AB=12，MA=6。", "由36=MP(MP+5)得MP=4。M与P沿AB方向的间距为|6−5|=1，所以梯形高h满足h²=4²−1²=15。面积为(24+12)√15/2=18√15，故m+n=33。"]),
        ko: Object.freeze(["접점 A,B에서 평행한 현 직선으로 내린 수선의 발은 각각 XP와 PY의 중점입니다. 근축 PQ와 공통접선 AB의 교점을 M이라 하면 두 원에 대한 접선 길이가 같아 M은 AB의 중점입니다. X,Y가 P의 같은 쪽에 있다면 두 수선의 발이 P에서 5,7만큼 떨어져 MA=1이 됩니다. 그러나 점의 거듭제곱으로 MA²=MP(MP+5)이고 P는 M,Q 사이이며 PQ=5이므로 MP≥6입니다. 모순이므로 X,Y는 P 양쪽에 있습니다. 따라서 XY=24, AB=12, MA=6입니다.", "36=MP(MP+5)에서 MP=4입니다. M과 P의 AB 방향 차이는 |6−5|=1이므로 사다리꼴 높이 h는 h²=4²−1²=15를 만족합니다. 넓이는 (24+12)√15/2=18√15이고 m+n=33입니다."]),
        en: Object.freeze(["The perpendicular feet from tangent points A and B to the line through XP and PY are the respective chord midpoints. Let M be where radical axis PQ meets common tangent AB. Equal tangent lengths make M the midpoint of AB. If X and Y were on the same side of P, the feet would be 5 and 7 units from P, forcing MA=1. But power of M gives MA²=MP(MP+5), and P lies between M and Q with PQ=5, so MP≥6, a contradiction. Thus X,Y lie on opposite sides: XY=24, AB=12, and MA=6.", "Solving 36=MP(MP+5) gives MP=4. The horizontal offset between M and P is |6−5|=1, so the trapezoid height satisfies h²=4²−1²=15. Its area is (24+12)√15/2=18√15, hence m+n=33."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|10": Object.freeze({
      year: 2023, form: "II", question: 10, answer: "144",
      domainByLocale: Object.freeze({ "zh-Hans": "模运算与组合计数", ko: "나머지 연산과 조합론", en: "Modular arithmetic and combinatorics" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模3余数填格", "相邻条件", "整数因数个数"]), ko: Object.freeze(["mod 3 나머지 색칠", "인접 조건", "약수 개수"]), en: Object.freeze(["residue coloring mod 3", "adjacency constraints", "divisor count"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["相邻数字之差不能被3整除，等价于相邻格子的余数模3不同。每种余数有4个实际数字，所以N=K·(4!)³，其中K是余数0,1,2各用4次的合法图案数。", "每列是两个不同余数构成的有序对；给定一列，下一列的三个无序余数对各有唯一允许方向。因此图案由六列所用无序对的序列及首列方向决定。每个无序对必须出现两次，故K=2·6!/(2!³)=180。于是N=180·24³=2¹¹·3⁵·5，其正因数个数为(11+1)(5+1)(1+1)=144。"]),
        ko: Object.freeze(["인접한 두 수의 차가 3의 배수가 아니려면 인접 칸의 mod 3 나머지가 달라야 합니다. 각 나머지에 해당하는 실제 수가 4개씩이므로 N=K·(4!)³이며, K는 나머지 0,1,2를 각각 네 번 쓰는 유효한 배치 수입니다.", "각 열은 서로 다른 두 나머지의 순서쌍입니다. 현재 열이 주어지면 다음 열의 세 무순서 나머지 쌍은 각각 정확히 한 방향으로 놓일 수 있습니다. 따라서 여섯 열에서 세 쌍을 각각 두 번씩 고르는 순서와 첫 열 방향으로 배치가 정해져 K=2·6!/(2!³)=180입니다. N=180·24³=2¹¹·3⁵·5이므로 약수는 (11+1)(5+1)(1+1)=144개입니다."]),
        en: Object.freeze(["The condition means adjacent cells have different residues modulo 3. Each residue class among 1,…,12 has four numbers, so N=K·(4!)³, where K counts valid residue patterns using each of 0,1,2 four times.", "Each column is an ordered pair of distinct residues. Given one column, each of the three unordered pairs can appear next in exactly one allowed orientation. Thus a pattern is determined by a sequence of six unordered pairs and the first orientation. Each pair must occur twice, so K=2·6!/(2!³)=180. Hence N=180·24³=2¹¹·3⁵·5, whose divisor count is (11+1)(5+1)(1+1)=144."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|11": Object.freeze({
      year: 2023, form: "II", question: 11, answer: "81",
      domainByLocale: Object.freeze({ "zh-Hans": "集合族与交集", ko: "집합족과 교집합", en: "Families of sets and intersections" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["互补集合", "两两相交", "K₅中的星形与三角形"]), ko: Object.freeze(["여집합 쌍", "쌍마다 교집합", "K₅의 별과 삼각형"]), en: Object.freeze(["complement pairs", "pairwise intersection", "stars and triangles in K₅"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["32个子集分成16对互补集合，每对中的两个集合不相交。含16个两两相交集合的族必须从每对中恰选一个，因此包含全集、不含空集。若选了单元素集{x}，其余集合都必须含x，恰有5种这样的族。", "若不选单元素集，则五个4元子集都必须选。3元子集彼此相交，且2元集与3元集只有互为补集时才冲突，而互补对不能同时选。剩余条件只是所选2元集两两相交。把2元集视为K₅的边，这类边族为空族1种、三角形10种，或集中在某顶点的星形边子集65种。共76种，加上前述5种，答案为81。"]),
        ko: Object.freeze(["32개 부분집합은 서로 여집합인 16쌍으로 나뉘며, 한 쌍의 두 집합은 서로소입니다. 따라서 16개짜리 쌍마다 교집합을 갖는 집합족은 각 쌍에서 정확히 하나씩 고릅니다. 전체집합은 포함하고 공집합은 제외됩니다. 한 원소집합 {x}를 고르면 나머지도 모두 x를 포함해야 하므로 이런 집합족은 x를 정하는 5가지입니다.", "원소가 하나인 집합을 고르지 않으면 다섯 개의 4원소 집합을 모두 포함합니다. 3원소 집합끼리는 항상 만나며, 2원소 집합과 3원소 집합은 서로 여집합일 때만 서로소인데 그 둘은 동시에 선택되지 않습니다. 남은 조건은 선택한 2원소 집합끼리 교차하는 것입니다. 이를 K₅의 변으로 보면 공집합족 1개, 삼각형 10개, 한 꼭짓점에 모인 별의 비공집합 변 부분족 65개로 총76개입니다. 앞의 5개를 더해81입니다."]),
        en: Object.freeze(["The 32 subsets split into 16 complementary pairs, and the two sets in a pair are disjoint. A 16-member pairwise-intersecting family must choose exactly one from each pair; it contains the full set and omits the empty set. If it contains a singleton {x}, every chosen set must contain x, giving exactly five such families.", "Otherwise all five 4-element sets are included. The 3-element sets intersect pairwise, and a 2-set conflicts with a 3-set only when they are complements, which cannot both be selected. Thus the chosen 2-sets need only intersect pairwise. As edges of K₅, such a family is empty (1), a triangle (10), or a nonempty subset of a star (65). This gives 76 families, plus the five singleton-centered ones, for 81."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|12": Object.freeze({
      year: 2023, form: "II", question: 12, answer: "247",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何与三角形", ko: "좌표기하와 삼각형", en: "Coordinate geometry and triangles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆周角与点幂", "向量点积与叉积", "角的正切"]), ko: Object.freeze(["원주각과 점의 거듭제곱", "벡터의 내적·외적", "각의 탄젠트"]), en: Object.freeze(["cyclic geometry and point power", "vector dot and cross products", "tangent of an angle"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["取B=(0,0), C=(14,0), A=(5,12)，则M=(7,0)，AM=2√37。由割线定理 MA·MP=MB·MC=49，故沿AM向外延长可得P=(567/74,−147/37)。因此BP方向可取(27,−14)，CP方向可取−(67,42)。", "令Q=A+t(M−A)=(5+2t,12−12t)，0<t<1。用|u×v|/(u·v)表示夹角正切，分别得到 tan∠PBQ=(394−296t)/(222t−33)，tan∠PCQ=(1182−888t)/(370t+99)。令二者相等并约去公共因子394−296t，得到370t+99=3(222t−33)，所以t=99/148。于是 AQ=t·2√37=99/√148，m+n=99+148=247。"]),
        ko: Object.freeze(["B=(0,0), C=(14,0), A=(5,12)로 두면 M=(7,0), AM=2√37입니다. 할선 정리에 따라 MA·MP=MB·MC=49이므로 AM을 연장해 P=(567/74,−147/37)를 얻습니다. 따라서 BP 방향벡터는 (27,−14), CP 방향벡터는 −(67,42)로 둘 수 있습니다.", "Q=A+t(M−A)=(5+2t,12−12t), 0<t<1로 둡니다. |u×v|/(u·v)로 각의 탄젠트를 계산하면 tan∠PBQ=(394−296t)/(222t−33), tan∠PCQ=(1182−888t)/(370t+99)입니다. 두 각이 같으므로 식을 같게 두고 공통 인자 394−296t를 약분하면 370t+99=3(222t−33), 즉 t=99/148입니다. AQ=t·2√37=99/√148이므로 m+n=99+148=247입니다."]),
        en: Object.freeze(["Set B=(0,0), C=(14,0), and A=(5,12), so M=(7,0) and AM=2√37. By the secant power theorem, MA·MP=MB·MC=49; extending AM beyond M gives P=(567/74,−147/37). We may use direction vectors (27,−14) for BP and −(67,42) for CP.", "Parametrize Q=A+t(M−A)=(5+2t,12−12t), where 0<t<1. Using |u×v|/(u·v) for the tangent of the angle between vectors gives tan∠PBQ=(394−296t)/(222t−33) and tan∠PCQ=(1182−888t)/(370t+99). Set them equal and cancel the common factor 394−296t: 370t+99=3(222t−33), so t=99/148. Then AQ=t·2√37=99/√148, hence m+n=99+148=247."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|13": Object.freeze({
      year: 2023, form: "II", question: 13, answer: "167",
      domainByLocale: Object.freeze({ "zh-Hans": "三角恒等式与递推", ko: "삼각 항등식과 점화식", en: "Trigonometric identities and recurrences" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["sec与tan关系", "整数性", "末位数字周期"]), ko: Object.freeze(["sec와 tan의 관계", "정수 조건", "일의 자리 주기"]), en: Object.freeze(["secant-tangent identities", "integrality", "units-digit cycles"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["令s=secA、t=tanA。条件给出st=2，且s²−t²=1。令u=s²、v=t²，则u+v=√17、uv=4。w_m=u^m+v^m满足w_(m+1)=√17w_m−4w_(m−1)，w₀=2,w₁=√17；递推可见m偶数时w_m为整数，m奇数时是√17的整数倍。", "若n为奇数，则(sⁿ+tⁿ)²=w_n+2^(n+1)为无理数；若n=2m，则sⁿ+tⁿ=w_m为整数恰当m为偶数。因此n必须是4的倍数，写n=4j。x_j=s^(4j)+t^(4j)满足x_(j+1)=9x_j−16x_(j−1)，x₀=2,x₁=9。模10余数从正j起循环为9,9,7，故个位为9当且仅当3不整除j。1≤j≤250中有250−⌊250/3⌋=167个。"]),
        ko: Object.freeze(["s=secA, t=tanA라 두면 조건은 st=2이고 항등식 s²−t²=1도 성립합니다. u=s², v=t²로 놓으면 u+v=√17, uv=4입니다. w_m=u^m+v^m은 w_(m+1)=√17w_m−4w_(m−1), w₀=2,w₁=√17을 만족합니다. 따라서 m이 짝수이면 정수, 홀수이면 √17의 정수배입니다.", "n이 홀수이면 (sⁿ+tⁿ)²=w_n+2^(n+1)이 무리수입니다. n=2m이면 sⁿ+tⁿ=w_m이므로 정수가 되려면 m도 짝수여야 합니다. 결국 n=4j입니다. x_j=s^(4j)+t^(4j)는 x_(j+1)=9x_j−16x_(j−1), x₀=2,x₁=9를 따릅니다. mod10에서 양의 j의 일의 자리는 9,9,7이 반복되므로 j가 3의 배수가 아니어야 합니다. 1≤j≤250 중 그 수는 250−⌊250/3⌋=167개입니다."]),
        en: Object.freeze(["Let s=sec A and t=tan A. The condition gives st=2, while s²−t²=1. Set u=s² and v=t²; then u+v=√17 and uv=4. The sums w_m=u^m+v^m satisfy w_(m+1)=√17w_m−4w_(m−1), with w₀=2,w₁=√17. Induction shows w_m is an integer for even m and an integer multiple of √17 for odd m.", "If n is odd, (sⁿ+tⁿ)²=w_n+2^(n+1) is irrational. If n=2m, then sⁿ+tⁿ=w_m is integral exactly when m is even. Thus n=4j. The values x_j=s^(4j)+t^(4j) satisfy x_(j+1)=9x_j−16x_(j−1), x₀=2,x₁=9. Modulo 10 their positive-index units digits repeat 9,9,7, so j must not be divisible by 3. Among 1≤j≤250 there are 250−⌊250/3⌋=167 choices."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|14": Object.freeze({
      year: 2023, form: "II", question: 14, answer: "751",
      domainByLocale: Object.freeze({ "zh-Hans": "空间几何与截面体积", ko: "입체기하와 단면 부피", en: "Solid geometry and sliced volume" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["立方体坐标", "高度的线性函数", "四面体体积与缩放"]), ko: Object.freeze(["정육면체 좌표", "높이의 일차식", "사면체 부피와 닮음비"]), en: Object.freeze(["cube coordinates", "linear height function", "tetrahedron volume and scaling"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["以A为原点、棱长为s建立坐标：B=(s,0,0), C=(0,s,s), D=(s,s,s)。高度是线性函数h=u₁x+u₂y+u₃z，且竖直方向位于ABDC平面内，故u₂=u₃。由B、C高度2和8得su₁=2、su₂=su₃=4。因|u|=1，s²=2²+4²+4²=36，所以s=6，h=(x+2y+2z)/3。", "水面高度7对应x+2y+2z≤21。求干燥部分时从D出发令x′=6−x,y′=6−y,z′=6−z，则x′+2y′+2z′≤9。若暂不限制坐标不超过6，这是三条轴截距为9,9/2,9/2的四面体，体积243/8；超出x′≤6的尖端与其相似，线性尺寸缩为1/3，体积为原来的1/27，即9/8。干燥体积为117/4，水体积216−117/4=747/4，故m+n=751。"]),
        ko: Object.freeze(["A를 원점, 모서리 길이를 s로 두고 B=(s,0,0), C=(0,s,s), D=(s,s,s)로 좌표를 잡습니다. 높이는 h=u₁x+u₂y+u₃z이고, 수직 방향은 ABDC 평면 안에 있으므로 u₂=u₃입니다. B,C의 높이가 각각2,8이므로 su₁=2, su₂=su₃=4입니다. |u|=1에서 s²=2²+4²+4²=36, 따라서 s=6이고 h=(x+2y+2z)/3입니다.", "높이7의 물 표면 아래는 x+2y+2z≤21입니다. 물이 없는 부분을 구하려고 D 기준으로 x′=6−x,y′=6−y,z′=6−z를 두면 x′+2y′+2z′≤9입니다. 좌표 상한을 잠시 무시하면 축 절편이 9,9/2,9/2인 사면체로 부피는243/8입니다. x′≤6을 넘는 끝부분은 길이비 1/3인 닮은 사면체이므로 부피가9/8입니다. 건조 부분은117/4, 물의 부피는216−117/4=747/4입니다. 따라서 m+n=751입니다."]),
        en: Object.freeze(["Put A at the origin and let the cube edge length be s, with B=(s,0,0), C=(0,s,s), D=(s,s,s). Height is a linear function h=u₁x+u₂y+u₃z. The vertical direction lies in plane ABDC, so u₂=u₃. The heights of B and C give su₁=2 and su₂=su₃=4. Since |u|=1, s²=2²+4²+4²=36; hence s=6 and h=(x+2y+2z)/3.", "The water is where x+2y+2z≤21. For the dry part, measure from D using x′=6−x,y′=6−y,z′=6−z, so x′+2y′+2z′≤9. Without the coordinate upper bounds this is a tetrahedron with axis intercepts 9, 9/2, 9/2, volume 243/8. The part cut off by x′≤6 is a similar tetrahedron scaled by 1/3, with volume 9/8. Thus dry volume is 117/4 and water volume is 216−117/4=747/4. Therefore m+n=751."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2023|II|15": Object.freeze({
      year: 2023, form: "II", question: 15, answer: "363",
      domainByLocale: Object.freeze({ "zh-Hans": "模幂与二进制", ko: "모듈러 역원과 이진수", en: "Modular inverses and binary expansions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["模2ⁿ逆元", "二进制位周期", "周期计数"]), ko: Object.freeze(["mod 2ⁿ 역원", "이진수 주기", "주기별 개수"]), en: Object.freeze(["inverses modulo powers of 2", "periodic binary digits", "counting residues"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["写a_n=23b_n，其中b_n是23在模2ⁿ下的最小正逆元。模2ⁿ约化说明b_(n+1)只能是b_n或b_n+2ⁿ；故a_n=a_(n+1)恰当b_(n+1)的第n位（二进制权2ⁿ位）为0。", "利用23·89=2¹¹−1。令T_k=1+2¹¹+…+2^(11(k−1))，则b_(11k)=2^(11k)−89T_k是对应逆元。89的二进制为1011001，置1的位号为0,3,4,6；在每个11位块重复。由减法可知b_(11k)从第1位起是89T_k各位的反码，因此n位为0恰当n≡0,3,4,6 (mod 11)。在1到1000中，余数0出现90次，余数3,4,6各91次，总计90+3·91=363。"]),
        ko: Object.freeze(["a_n=23b_n으로 두면 b_n은 23의 mod 2ⁿ 최소 양의 역원입니다. mod 2ⁿ로 줄였을 때 b_(n+1)은 b_n 또는 b_n+2ⁿ뿐입니다. 따라서 a_n=a_(n+1)은 b_(n+1)의 2ⁿ 자리 이진 비트가 0일 때와 같습니다.", "23·89=2¹¹−1을 씁니다. T_k=1+2¹¹+…+2^(11(k−1))라 두면 b_(11k)=2^(11k)−89T_k가 역원입니다. 89의 이진수 1011001에서 1인 비트 위치는 0,3,4,6이고, 이 패턴이 11자리마다 반복됩니다. 뺄셈을 보면 b의 1번 자리 이상은 해당 패턴의 보수이므로 n번째 비트가 0인 조건은 n≡0,3,4,6 (mod11)입니다. 1≤n≤1000에서 나머지0은90회, 나머지3,4,6은 각각91회이므로 합계363회입니다."]),
        en: Object.freeze(["Write a_n=23b_n, where b_n is the least positive inverse of 23 modulo 2ⁿ. Reduction modulo 2ⁿ shows b_(n+1) is either b_n or b_n+2ⁿ. Thus a_n=a_(n+1) exactly when the bit of weight 2ⁿ in b_(n+1) is zero.", "Use 23·89=2¹¹−1. With T_k=1+2¹¹+…+2^(11(k−1)), b_(11k)=2^(11k)−89T_k is the inverse. The binary digits of 89 are 1011001, with 1-bits at positions 0,3,4,6; this block repeats every 11 positions in 89T_k. Subtracting from 2^(11k) shows that the bits of b from position 1 onward are complements of those digits. Hence the nth bit is zero exactly when n≡0,3,4,6 modulo 11. For 1≤n≤1000, residue 0 occurs 90 times and residues 3,4,6 each occur 91 times, for 90+3·91=363."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2023II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|II|1": reviewedEntry(2022,"II",1,154,
      {"zh-Hans":"分数与整数约束",ko:"분수와 정수 조건",en:"Fractions and integer constraints"},
      {"zh-Hans":["最小公倍数", "整除性"],ko:["최소공배수", "나누어떨어지는 조건"],en:["least common multiples", "divisibility"]},
      {"zh-Hans":["设原观众总数为12k，成年人有5k人。到车后总数为12k+50，成人数必须是(11/25)(12k+50)的整数，因此25整除12k+50，进而25|k。","成人数随k递增，最小取k=25；新总数350，成人数154。此时车上可有29名成人和21名未成年人，条件可实现。"],ko:["처음 관객 수를 12k명이라 하면 성인은 5k명입니다. 버스가 온 뒤 전체는 12k+50명이고 성인은 (11/25)(12k+50)명입니다. 이 수가 정수이려면 25|(12k+50), 따라서 25|k여야 합니다.","성인 수는 k가 커질수록 증가하므로 최소 k=25입니다. 도착 후 총 350명 중 성인은 154명입니다. 버스에 성인 29명, 미성년자 21명이 타면 실제로 조건을 만족합니다."],en:["Let the original crowd be 12k, with 5k adults. After the bus, the total is 12k+50 and the adult count (11/25)(12k+50) must be an integer. Thus 25 divides 12k+50, so 25 divides k.","The adult count increases with k, so the least choice is k=25. The new total is 350 and the adult count is 154. This is attainable if the bus has 29 adults and 21 nonadults."]}),
    "2022|II|2": reviewedEntry(2022,"II",2,125,
      {"zh-Hans":"条件概率",ko:"조건부확률",en:"Conditional probability"},
      {"zh-Hans":["半决赛配对", "全概率"],ko:["준결승 대진", "전확률"],en:["semifinal pairings", "law of total probability"]},
      {"zh-Hans":["四人的三种半决赛配对等可能。若Carl对Azar，他先以1/3获胜，再以3/4赢决赛，故此分支冠军概率为1/4，权重1/3。","其余2/3情况下Carl对Jon或Sergey并以3/4获胜；决赛对手为Azar的概率3/4，胜率1/3，否则胜率3/4。条件冠军概率为21/64。总概率=(1/3)(1/4)+(2/3)(21/64)=29/96，所求29+96=125。"],ko:["준결승 대진 3가지는 같은 확률입니다. Carl이 Azar를 만나면 Carl의 승리 확률은 1/3이고, 결승에서 Jon 또는 Sergey를 이길 확률은 3/4입니다. 이 경우 우승 확률은 1/4이며 발생 확률은 1/3입니다.","나머지 2/3의 경우 Carl은 Jon 또는 Sergey를 3/4 확률로 이깁니다. 결승 상대가 Azar일 확률은 3/4, 이때 Carl의 승률은 1/3입니다. 다른 선수일 확률은 1/4이고 승률은 3/4입니다. 조건부 우승 확률은 21/64이므로 전체 확률은 29/96, p+q=125입니다."],en:["The three semifinal pairings are equally likely. If Carl draws Azar, Carl wins that match with probability 1/3 and the final against Jon or Sergey with probability 3/4. This branch contributes (1/3)(1/4).","Otherwise, with probability 2/3, Carl faces Jon or Sergey and advances with probability 3/4. The final opponent is Azar with probability 3/4, against whom Carl wins with probability 1/3; otherwise Carl wins with probability 3/4. This conditional title probability is 21/64. The total is 29/96, so p+q=125."]}),
    "2022|II|3": reviewedEntry(2022,"II",3,21,
      {"zh-Hans":"棱锥与球",ko:"각뿔과 구",en:"Pyramids and spheres"},
      {"zh-Hans":["棱锥体积", "外接球心"],ko:["각뿔의 부피", "외접구의 중심"],en:["pyramid volume", "circumsphere center"]},
      {"zh-Hans":["底面积为36，体积公式给出高h=9/2。由正四棱锥的对称性，外接球心在轴线上。设它距底面为z，底面顶点到轴线的距离平方为18。","令到顶点和到底面顶点的距离相等：(9/2−z)²=z²+18，解得z=1/4。球半径为9/2−1/4=17/4，故m+n=21。"],ko:["밑면 넓이는 36이므로 (1/3)·36·h=54에서 높이 h=9/2입니다. 정사각뿔의 대칭성에 의해 외접구 중심은 축 위에 있습니다. 밑면에서 높이 z인 점이라 하면 밑면 꼭짓점까지 거리의 제곱은 z²+18입니다.","꼭짓점까지 거리와 같게 놓아 (9/2−z)²=z²+18을 풀면 z=1/4입니다. 반지름은 9/2−1/4=17/4이므로 m+n=21입니다."],en:["The base area is 36, so (1/3)(36)h=54 gives h=9/2. By symmetry the sphere center lies on the pyramid axis. If its height above the base is z, its squared distance to a base vertex is z²+18.","Set this equal to its squared distance to the apex: (9/2−z)²=z²+18, giving z=1/4. The radius is 9/2−1/4=17/4, so m+n=21."]}),
    "2022|II|4": reviewedEntry(2022,"II",4,112,
      {"zh-Hans":"对数与代数变形",ko:"로그와 식의 변형",en:"Logarithms and algebraic transformations"},
      {"zh-Hans":["换底公式", "差商"],ko:["밑 변환", "차의 비"],en:["change of base", "ratio of differences"]},
      {"zh-Hans":["设共同对数值为y。由换底公式，y=ln(22x)/ln(20x)=ln(202x)/ln(2x)。两分式相等，因此也等于分子差除以分母差。","于是y=ln(101/11)/ln(1/10)=log₁₀(11/101)。互素分子分母为11、101，和为112。题目已保证存在符合条件的x，推导出的y不依赖x。"],ko:["공통 로그값을 y라 두고 밑 변환을 하면 y=ln(22x)/ln(20x)=ln(202x)/ln(2x)입니다. 두 비가 같으므로 분자끼리의 차를 분모끼리의 차로 나눈 값도 y입니다.","따라서 y=ln(101/11)/ln(1/10)=log₁₀(11/101)입니다. 기약분수의 분자와 분모는 11, 101이므로 합은112입니다."],en:["Let the common logarithm value be y. By change of base, y=ln(22x)/ln(20x)=ln(202x)/ln(2x). Equal ratios also equal the ratio of the differences of their numerators and denominators.","Thus y=ln(101/11)/ln(1/10)=log₁₀(11/101). The relatively prime numerator and denominator are 11 and 101, whose sum is 112."]}),
    "2022|II|5": reviewedEntry(2022,"II",5,72,
      {"zh-Hans":"质数与奇偶性",ko:"소수와 홀짝성",en:"Primes and parity"},
      {"zh-Hans":["质数差", "孪生质数"],ko:["소수 간격", "쌍둥이 소수"],en:["prime gaps", "twin primes"]},
      {"zh-Hans":["取i<j<k，三个差j−i、k−j、k−i都须为质数，而最大差是前两差之和。两个奇质数之和为偶数，故这三个质数中必有一个差为2。","于是较小两差为2和p，且p、p+2均为质数。满足p+2≤19的只有p=3,5,11,17。每组可选中间点顺序两种，起点有20−(p+2)种，总数2(15+13+7+1)=72。"],ko:["i<j<k일 때 j−i, k−j, k−i가 모두 소수여야 합니다. 가장 큰 차이는 앞의 두 차이의 합입니다. 두 홀수 소수의 합은 짝수이므로 세 차이 중 하나는 2여야 합니다.","따라서 두 작은 차는 2와 p이고 p와 p+2가 모두 소수입니다. p+2≤19인 쌍은 p=3,5,11,17입니다. 각 쌍에서 중간점 순서는 2가지, 시작점은 20−(p+2)가지이므로 합계 2(15+13+7+1)=72입니다."],en:["For i<j<k, each of j−i, k−j, and k−i must be prime, and the largest is the sum of the other two. A sum of two odd primes is even, so one of the three prime gaps must be 2.","The two smaller gaps are therefore 2 and p, with both p and p+2 prime. For p+2≤19, p=3,5,11,17. Each pair allows two orders for the middle point and 20−(p+2) starting positions, giving 2(15+13+7+1)=72."]}),
    "2022|II|6": reviewedEntry(2022,"II",6,841,
      {"zh-Hans":"绝对值与极值",ko:"절댓값과 최댓값",en:"Absolute values and optimization"},
      {"zh-Hans":["正负项总和", "排序界", "等号构造"],ko:["양수·음수의 합", "순서 통계량의 경계", "등호 구성"],en:["positive and negative sums", "order-statistic bounds", "equality construction"]},
      {"zh-Hans":["总和为0且绝对值和为1，故正项总和为1/2，负项总和为−1/2。前16项均不大于x₁₆，所以x₁₆≥−1/32；末25项均不小于x₇₆，所以x₇₆≤1/50。","因此x₇₆−x₁₆≤1/50+1/32=41/800。取前16项全为−1/32，中间59项为0，末25项全为1/50即可取等。答案41+800=841。"],ko:["전체 합이0이고 절댓값의 합이1이므로 양수들의 합은1/2, 음수들의 합은−1/2입니다. 처음 16항은 모두 x₁₆ 이하이므로 x₁₆≥−1/32입니다. 마지막 25항은 모두 x₇₆ 이상이므로 x₇₆≤1/50입니다.","따라서 x₇₆−x₁₆≤1/50+1/32=41/800입니다. 앞의 16항을 −1/32, 가운데 59항을 0, 마지막 25항을 1/50으로 두면 등호가 성립합니다. 41+800=841입니다."],en:["The sum is 0 and the absolute-value sum is 1, so positive terms total 1/2 and negative terms total −1/2. Since the first 16 terms are at most x₁₆, we have x₁₆≥−1/32. Since the last 25 terms are at least x₇₆, x₇₆≤1/50.","Thus x₇₆−x₁₆≤1/50+1/32=41/800. Equality occurs with the first 16 terms −1/32, the next 59 zero, and the last 25 equal to 1/50. The requested sum is 41+800=841."]}),
    "2022|II|7": reviewedEntry(2022,"II",7,192,
      {"zh-Hans":"圆与公切线",ko:"원과 공통접선",en:"Circles and common tangents"},
      {"zh-Hans":["外公切线交点", "相似三角形", "三角形面积"],ko:["외공통접선의 교점", "닮음", "삼각형 넓이"],en:["external tangent intersection", "similar triangles", "triangle area"]},
      {"zh-Hans":["两圆半径为24和6，圆心距30。外公切线交点P到两圆心距离之比为4，且距离差30，故分别为40和10。切线与圆心连线夹角θ满足sinθ=24/40=3/5，故tanθ=3/4。","第三条公切线在大圆切点处垂直于圆心连线。P到该切线的高为40−24=16，半底长为16·3/4=12，底边长24。三角形面积为(1/2)·24·16=192。"],ko:["반지름이24와6인 두 원의 중심 거리는30입니다. 외공통접선의 교점 P에서 두 중심까지 거리의 비는4이고 차는30이므로 각각40, 10입니다. 접선과 중심선이 이루는 각을 θ라 하면 sinθ=24/40=3/5, 따라서 tanθ=3/4입니다.","세 번째 공통접선은 두 원의 접점에서 중심선에 수직입니다. P에서 이 접선까지 높이는40−24=16이고, 반 밑변은16·3/4=12입니다. 밑변은24이므로 넓이는(1/2)·24·16=192입니다."],en:["The centers are 30 apart. The external tangents meet at P, where the distances to the centers have ratio 24:6=4:1 and difference 30, so they are 40 and 10. If θ is the tangent’s angle to the center line, sinθ=24/40=3/5 and tanθ=3/4.","The third common tangent is perpendicular to the center line at the circles’ contact point. The triangle’s altitude from P is 40−24=16, and its half-base is 16(3/4)=12. Its area is (1/2)(24)(16)=192."]}),
    "2022|II|8": reviewedEntry(2022,"II",8,80,
      {"zh-Hans":"取整与同余",ko:"바닥함수와 합동식",en:"Floor functions and congruences"},
      {"zh-Hans":["连续整数块", "模60分类"],ko:["연속 정수 구간", "mod 60 분류"],en:["blocks of consecutive integers", "modulo 60 casework"]},
      {"zh-Hans":["给定三个floor值时，共享它们的整数构成连续区间。n唯一可确定，当且仅当相邻边界都截断该区间：n须被4、5、6之一整除，且n+1也须被其中之一整除。","相邻数不可能同为偶数，只需检查整除配对(4,5)、(5,4)、(5,6)、(6,5)。模60合并后余数为4,5,15,24,35,44,54,55，共8类；每类在1至600中出现10次，答案80。"],ko:["세 바닥함숫값이 같은 정수들은 연속된 구간을 이룹니다. n이 유일하게 정해지려면 n−1에서 구간이 끝나고 n+1에서도 값이 바뀌어야 하므로 n과 n+1 각각이 4,5,6 중 하나로 나누어져야 합니다.","연속한 두 수가 둘 다 짝수일 수 없으므로 가능한 나눗셈 짝은 (4,5),(5,4),(5,6),(6,5)입니다. mod 60에서 나머지는 4,5,15,24,35,44,54,55의 8가지이고, 1부터600까지 각 10번씩 나타나므로 80개입니다."],en:["Integers with the same three floor values form a consecutive block. n is uniquely determined exactly when both ends of its block occur at n and n+1; thus each of n and n+1 must be divisible by one of 4, 5, 6.","Adjacent integers cannot both be even, leaving divisibility pairs (4,5), (5,4), (5,6), and (6,5). Modulo 60 these give residues 4,5,15,24,35,44,54,55: eight classes. Each occurs 10 times from 1 to 600, giving 80."]}),
    "2022|II|9": reviewedEntry(2022,"II",9,244,
      {"zh-Hans":"平面图与交点计数",ko:"평면 그래프와 교점 세기",en:"Planar graphs and intersection counting"},
      {"zh-Hans":["两线段相交条件", "欧拉公式"],ko:["선분 교차 조건", "오일러 공식"],en:["segment crossing criterion", "Euler’s formula"]},
      {"zh-Hans":["任取两条连接线段，它们相交当且仅当端点在两条平行线上的顺序相反。因此每选两条A点间隔和两条B点间隔就产生一个交点，共X=C(7,2)C(5,2)=210个。题设排除了三线共点，交点彼此不同。","从m×n条线段和mn个端点开始，每个内部交点把两条边各分成一段，按平面图欧拉关系可得有界区域数mn+X−1。代入35+210−1=244。"],ko:["두 연결 선분은 두 평행선 위의 양 끝점 순서가 서로 뒤바뀔 때, 그리고 그때에만 만납니다. A점 두 개와 B점 두 개를 고르는 방법마다 교점 하나이므로 X=C(7,2)C(5,2)=210입니다. 세 선분의 한 점 통과는 조건상 없습니다.","7×5개의 선분과 35개 끝점에서 시작해 교점마다 두 선분을 분할하는 평면 그래프의 오일러 관계를 적용하면 유계 영역 수는 mn+X−1입니다. 따라서 35+210−1=244입니다."],en:["Two connecting segments cross exactly when the order of their endpoints is reversed on the two parallel lines. Choosing two A-points and two B-points determines one crossing, so X=C(7,2)C(5,2)=210. The condition ensures no triple crossings.","Applying Euler’s formula to the mn segments, their mn endpoints, and the X interior crossings gives mn+X−1 bounded regions. Thus 7·5+210−1=244."]}),
    "2022|II|10": reviewedEntry(2022,"II",10,4,
      {"zh-Hans":"组合恒等式与求和",ko:"조합 항등식과 합",en:"Combinatorial identities and sums"},
      {"zh-Hans":["二项式系数", "曲棍球棒恒等式", "模运算"],ko:["이항계수", "하키스틱 항등식", "나머지"],en:["binomial coefficients", "hockey-stick identity", "modular arithmetic"]},
      {"zh-Hans":["逐项化简：C(C(n,2),2)=((n(n−1)/2)(n(n−1)/2−1))/2=3C(n+1,4)。求和n=3至40后，曲棍球棒恒等式给出3C(42,5)。","约去分母后为42·41·39·38=(40²−4)(40²−1)=40⁴−5·40²+4。前两项都是1000的倍数，余数为4。"],ko:["각 항을 정리하면 C(C(n,2),2)=((n(n−1)/2)(n(n−1)/2−1))/2=3C(n+1,4)입니다. n=3부터40까지 합에 하키스틱 항등식을 쓰면 3C(42,5)입니다.","분모를 약분하면 42·41·39·38=(40²−4)(40²−1)=40⁴−5·40²+4입니다. 앞의 두 항은 1000의 배수이므로 나머지는4입니다."],en:["Simplifying one term gives C(C(n,2),2)=((n(n−1)/2)(n(n−1)/2−1))/2=3C(n+1,4). Summing from n=3 to 40 and using the hockey-stick identity yields 3C(42,5).","After cancellation this is 42·41·39·38=(40²−4)(40²−1)=40⁴−5·40²+4. The first two terms are divisible by 1000, so the remainder is 4."]}),
    "2022|II|11": reviewedEntry(2022,"II",11,180,
      {"zh-Hans":"角平分线与坐标几何",ko:"각의 이등분선과 좌표기하",en:"Angle bisectors and coordinate geometry"},
      {"zh-Hans":["轴对称", "中点条件", "鞋带公式"],ko:["축대칭", "중점 조건", "신발끈 공식"],en:["reflection", "midpoint condition", "shoelace formula"]},
      {"zh-Hans":["设A=(0,0),D=(7,0)，M为BC中点。把B关于AM反射到AD，像点B′=(2,0)；把C关于DM反射，像点C′=(4,0)。因MB=MC，M到两像等距，故M=(3,h)。令两半角为α、δ，则tanα=h/3、tanδ=h/4。","由中点的横坐标关系得2cos2α−3cos2δ=−1。代入cos2α=(9−h²)/(9+h²)、cos2δ=(16−h²)/(16+h²)，得h²=5。进而B=(4/7,6√5/7)，C=(38/7,8√5/7)。鞋带公式给面积6√5，面积平方为180。"],ko:["A=(0,0), D=(7,0)으로 두고 M을 BC의 중점으로 둡니다. B를 AM에 대칭이동하면 AD 위의 B′=(2,0), C를 DM에 대칭이동하면 C′=(4,0)입니다. MB=MC이므로 M은 B′,C′에서 같은 거리에 있어 M=(3,h)입니다. 두 각의 절반을 α,δ라 하면 tanα=h/3, tanδ=h/4입니다.","중점의 x좌표 조건은 2cos2α−3cos2δ=−1입니다. cos2α=(9−h²)/(9+h²), cos2δ=(16−h²)/(16+h²)를 대입하면 h²=5입니다. 따라서 B=(4/7,6√5/7), C=(38/7,8√5/7)이고 신발끈 공식으로 넓이는6√5, 제곱은180입니다."],en:["Set A=(0,0), D=(7,0), and let M be the midpoint of BC. Reflecting B across AM sends it to B′=(2,0); reflecting C across DM sends it to C′=(4,0). Since MB=MC, M is equidistant from B′ and C′, so M=(3,h). If the half-angles are α and δ, then tanα=h/3 and tanδ=h/4.","The midpoint x-coordinate condition is 2cos2α−3cos2δ=−1. Substituting cos2α=(9−h²)/(9+h²) and cos2δ=(16−h²)/(16+h²) gives h²=5. Thus B=(4/7,6√5/7), C=(38/7,8√5/7). The shoelace formula gives area 6√5, whose square is 180."]}),
    "2022|II|12": reviewedEntry(2022,"II",12,23,
      {"zh-Hans":"椭圆与距离优化",ko:"타원과 거리 최적화",en:"Ellipses and distance optimization"},
      {"zh-Hans":["焦点定义", "三角不等式", "等号可达"],ko:["초점 정의", "삼각부등식", "등호 성립 확인"],en:["focus definition", "triangle inequality", "attainability of equality"]},
      {"zh-Hans":["两椭圆的焦点分别为F₁=(−4,0),F₂=(4,0)及G₁=(20,10),G₂=(20,12)。公共点P满足PF₁+PF₂=2a、PG₁+PG₂=2b。配对F₁G₁和F₂G₂用三角不等式，得2(a+b)≥√676+√400=46，即a+b≥23。","两线段F₁G₁与F₂G₂相交于P=(14,15/2)，到四焦点距离和分别为32、14，因此a=16>4、b=7>1，确实在椭圆上并达到下界。最小值23。"],ko:["두 타원의 초점은 각각 F₁=(−4,0), F₂=(4,0), G₁=(20,10), G₂=(20,12)입니다. 공통점 P에 대해 PF₁+PF₂=2a, PG₁+PG₂=2b입니다. F₁G₁와 F₂G₂로 묶어 삼각부등식을 적용하면 2(a+b)≥√676+√400=46이므로 a+b≥23입니다.","두 선분 F₁G₁과 F₂G₂는 P=(14,15/2)에서 만납니다. 이 점의 두 초점 거리합은 각각32와14이므로 a=16>4, b=7>1로 타원 조건도 충족합니다. 하한이 달성되어 최솟값은23입니다."],en:["The ellipses have foci F₁=(−4,0), F₂=(4,0) and G₁=(20,10), G₂=(20,12). At a common point P, PF₁+PF₂=2a and PG₁+PG₂=2b. Pairing F₁ with G₁ and F₂ with G₂ gives 2(a+b)≥√676+√400=46, so a+b≥23.","The segments F₁G₁ and F₂G₂ intersect at P=(14,15/2). Its distance sums to the two focus pairs are 32 and 14, giving a=16>4 and b=7>1, so this point satisfies both ellipses and attains the bound. The minimum is 23."]}),
    "2022|II|13": reviewedEntry(2022,"II",13,220,
      {"zh-Hans":"生成函数与整数解",ko:"생성함수와 정수해",en:"Generating functions and integer solutions"},
      {"zh-Hans":["几何级数", "同余约束", "隔板法"],ko:["등비급수", "합동 조건", "별과 막대"],en:["geometric series", "congruence constraints", "stars and bars"]},
      {"zh-Hans":["改写为(1−x²³¹⁰)⁶/[(1−x¹⁰⁵)(1−x⁷⁰)(1−x⁴²)(1−x³⁰)]。因2022<2310，分子只取常数项；所求是105a+70b+42c+30d=2022的非负整数解数。","模2、3、5、7分别得a=2A、b=3B、c=5C+1、d=7D+3。代入后210(A+B+C+D)+132=2022，故四变量和为9。非负解数为C(12,3)=220。"],ko:["식을 (1−x²³¹⁰)⁶/[(1−x¹⁰⁵)(1−x⁷⁰)(1−x⁴²)(1−x³⁰)]로 씁니다. 2022<2310이므로 분자는 상수항만 기여합니다. 따라서 105a+70b+42c+30d=2022의 음이 아닌 정수해 수를 세면 됩니다.","mod 2,3,5,7에서 각각 a=2A, b=3B, c=5C+1, d=7D입니다. 대입하면 210(A+B+C+D)+132=2022, 즉 네 변수의 합은9입니다. 별과 막대에 따라 해는 C(12,3)=220개입니다."],en:["Rewrite the expression as (1−x²³¹⁰)⁶/[(1−x¹⁰⁵)(1−x⁷⁰)(1−x⁴²)(1−x³⁰)]. Since 2022<2310, the numerator contributes only 1. The coefficient counts nonnegative solutions to 105a+70b+42c+30d=2022.","Reducing modulo 2, 3, 5, and 7 gives a=2A, b=3B, c=5C+1, d=7D. Substitution yields 210(A+B+C+D)+132=2022, so the four new variables sum to 9. Stars and bars gives C(12,3)=220."]}),
    "2022|II|14": reviewedEntry(2022,"II",14,188,
      {"zh-Hans":"优化与邮票覆盖",ko:"최적화와 우표 조합",en:"Optimization and stamp coverage"},
      {"zh-Hans":["连续金额覆盖", "必要下界", "取整分类"],ko:["연속 금액 만들기", "필요조건과 하한", "올림값 분류"],en:["covering consecutive values", "lower bounds", "ceiling casework"]},
      {"zh-Hans":["能凑出1分迫使a=1。若有x张1分、y张b分、z张c分，为连续覆盖至1000，须x≥b−1、x+yb≥c−1、x+yb+zc≥1000；这些条件也足够。固定c时，b=c−1给出最大最少张数c−3+ceil(1003/c)。","对12≤c≤87，c(99−c)≥1003，故ceil(1003/c)≤99−c，最大张数≤96，不会等于97；c≤10时97张总值不足1000。剩余最小值：c=11取b=7，用6张1分、1张7分和90张11分；c=88、89取b=87，均用86张1分、1张87分和10张c分。前三个c为11,88,89，和188。"],ko:["1센트를 만들 수 있어야 하므로 a=1입니다. 1센트 x장, b센트 y장, c센트 z장으로 연속된 금액을 만들려면 x≥b−1, x+yb≥c−1, x+yb+zc≥1000이어야 하며 충분조건이기도 합니다. c를 고정하면 b=c−1일 때 필요한 최대 최소 우표 수는 c−3+ceil(1003/c)입니다.","12≤c≤87이면 c(99−c)≥1003이므로 ceil(1003/c)≤99−c이고 이 상한은96 이하입니다. c≤10이면 우표97장의 총액도1000 미만입니다. 남는 작은 값은 c=11, b=7에서 1센트6장+7센트1장+11센트90장, 그리고 c=88,89, b=87에서 1센트86장+87센트1장+c센트10장으로 각각97장입니다. 세 c의 합은11+88+89=188입니다."],en:["Making 1 cent forces a=1. With x one-cent, y b-cent, and z c-cent stamps, consecutive coverage requires x≥b−1, x+yb≥c−1, and x+yb+zc≥1000; these conditions also suffice. For fixed c, b=c−1 gives the largest minimum count, c−3+ceil(1003/c).","For 12≤c≤87, c(99−c)≥1003 implies ceil(1003/c)≤99−c, so the bound is at most 96. For c≤10, even 97 stamps total less than 1000 cents. The remaining least cases are c=11 with b=7 (6 ones, one 7, ninety 11s), and c=88 or 89 with b=87 (86 ones, one 87, ten c-cent stamps). Each uses 97 stamps, so the three least c values sum to 188."]}),
    "2022|II|15": reviewedEntry(2022,"II",15,140,
      {"zh-Hans":"圆幂与圆内接四边形",ko:"현의 길이와 원주 사각형",en:"Chords and cyclic quadrilaterals"},
      {"zh-Hans":["弦长公式", "和差化积", "婆罗摩笈多公式"],ko:["현의 길이", "삼각함수 곱셈", "브라마굽타 공식"],en:["chord lengths", "sum-to-product identities", "Brahmagupta’s formula"]},
      {"zh-Hans":["令Ω半径为R，圆心距对应弦长15，外切给r₁+r₂=15。设相关半圆心角为α、β、γ、δ并令σ=β+δ、θ=α+σ。弦长条件可化为18=30cosσ，故cosσ=3/5；再将AB=2和CD=16相乘，得4R²sin²σ=193。","由(r₁+r₂)²=4R²sin²σ+2r₁r₂(1−cosσ)=225，解得r₁r₂=40。沿O₁O₂切开，两个圆内接四边形的半周长为16和23。婆罗摩笈多公式给面积平方分别为14(16+40)=28²、56(184+40)=112²。面积和28+112=140。"],ko:["Ω의 반지름을 R, 두 원의 반지름을 r₁,r₂라 둡니다. 외접이므로 r₁+r₂=15입니다. 관련 호의 반각을 α,β,γ,δ라 하고 σ=β+δ, θ=α+σ로 두면 현의 길이 조건에서18=30cosσ, 즉 cosσ=3/5입니다. AB=2, CD=16 조건을 곱하면4R²sin²σ=193입니다.","(r₁+r₂)²=4R²sin²σ+2r₁r₂(1−cosσ)=225에 대입하면 r₁r₂=40입니다. O₁O₂를 따라 나누면 두 원주 사각형의 반둘레는16,23입니다. 브라마굽타 공식으로 넓이 제곱은 각각14(16+40)=28², 56(184+40)=112²입니다. 육각형 넓이는28+112=140입니다."],en:["Let Ω have radius R and the tangent circles have radii r₁,r₂, so r₁+r₂=15. Denote the relevant half-arc angles by α,β,γ,δ and set σ=β+δ, θ=α+σ. The chord equations reduce to 18=30cosσ, so cosσ=3/5; multiplying the equations for AB=2 and CD=16 gives 4R²sin²σ=193.","Expanding (r₁+r₂)² gives 4R²sin²σ+2r₁r₂(1−cosσ)=225, hence r₁r₂=40. The diagonal O₁O₂ divides the hexagon into cyclic quadrilaterals with semiperimeters 16 and 23. Brahmagupta’s formula gives squared areas 14(16+40)=28² and 56(184+40)=112². Their areas add to 140."]}),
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
      {"zh-Hans":["设A=(0,0)、B=(9,0)。由AC=17、BC=10得C=(15,8)；全等对应交换A、B，因此D是C关于x=9/2的对称点，即(−6,8)。","重叠区域由AB、AC和BD围成。直线AC与BD分别为y=8x/15和y=−8(x−9)/15，交于(9/2,12/5)。故交集面积为(1/2)·9·12/5=54/5，答案为59。"],ko:["A=(0,0), B=(9,0)으로 둡니다. AC=17, BC=10에서 C=(15,8)입니다. 합동 대응은 A와 B를 바꾸므로 D는 C를 x=9/2에 대하여 대칭이동한 점, 즉 (−6,8)입니다.","겹치는 부분은 AB, AC, BD로 둘러싸인 삼각형입니다. AC와 BD의 방정식은 각각 y=8x/15, y=−8(x−9)/15이고 교점은 (9/2,12/5)입니다. 넓이는 (1/2)·9·12/5=54/5이므로 답은59입니다."],en:["Set A=(0,0) and B=(9,0). The equations from AC=17 and BC=10 give C=(15,8). Congruence swaps A and B, so D is the reflection of C across x=9/2, namely (−6,8).","The overlap is bounded by AB, AC, and BD. The latter two lines are y=8x/15 and y=−8(x−9)/15; they meet at (9/2,12/5). The overlap area is (1/2)·9·12/5=54/5, so m+n=59."]}),
    "2019|II|2": reviewedEntry(2019,"II",2,107,
      {"zh-Hans":"递推概率",ko:"확률의 점화식",en:"Probability recurrence"},
      {"zh-Hans":["互斥路径", "递推关系", "分数化简"],ko:["서로 겹치지 않는 경로", "점화식", "분수 약분"],en:["disjoint paths", "recurrence", "fraction reduction"]},
      {"zh-Hans":["令p_k为到达荷叶k的概率。到达k的两种互斥方式是从k−1跳1步，或从k−2跳2步。因此p_k=(p_{k−1}+p_{k−2})/2，且p₁=1、p₂=1/2。","依次得到p₃=3/4、p₄=5/8、p₅=11/16、p₆=21/32、p₇=43/64。分子分母互质，和为107。"],ko:["pₖ를 k번 연잎에 도착할 확률이라 둡니다. k에 도착하는 서로 겹치지 않는 경우는 k−1에서 한 칸 뛰거나 k−2에서 두 칸 뛰는 것입니다. 따라서 pₖ=(pₖ₋₁+pₖ₋₂)/2이고 p₁=1, p₂=1/2입니다.","차례로 p₃=3/4, p₄=5/8, p₅=11/16, p₆=21/32, p₇=43/64입니다. 분자와 분모는 서로소이므로 합은107입니다."],en:["Let pₖ be the probability of landing on pad k. The disjoint ways to reach it are a one-step jump from k−1 or a two-step jump from k−2. Thus pₖ=(pₖ₋₁+pₖ₋₂)/2, with p₁=1 and p₂=1/2.","Iterating gives p₃=3/4, p₄=5/8, p₅=11/16, p₆=21/32, and p₇=43/64. The fraction is reduced, so the requested sum is 107."]}),
    "2019|II|3": reviewedEntry(2019,"II",3,96,
      {"zh-Hans":"质因数分解与因数个数",ko:"소인수분해와 약수의 개수",en:"Prime factorization and divisor counts"},
      {"zh-Hans":["质数因子定位", "有序因数组", "乘法原理"],ko:["소수 인수의 위치", "순서 있는 약수 쌍", "곱셈 원리"],en:["locating a prime factor", "ordered factor pairs", "multiplication principle"]},
      {"zh-Hans":["因为cde=71且71是质数，三个因子中必有一个是71，另两个为1。又c整除70、e整除72，所以c=e=1、d=71。","于是ab=70有τ(70)=8个有序正整数解，fg=72有τ(72)=12个。两组选择独立，合计8·12=96。"],ko:["cde=71이고 71은 소수이므로 세 인수 중 하나는71이고 나머지는1입니다. c는70의 약수, e는72의 약수이므로 c=e=1, d=71입니다.","따라서 ab=70의 순서 있는 양의 정수쌍은 약수의 개수 τ(70)=8개이고, fg=72는 τ(72)=12개입니다. 독립적으로 고르므로 8·12=96개입니다."],en:["Since cde=71 and 71 is prime, one factor is 71 and the other two are 1. Because c divides 70 and e divides 72, this forces c=e=1 and d=71.","Now ab=70 has τ(70)=8 ordered positive factor pairs, while fg=72 has τ(72)=12. The choices are independent, giving 8·12=96 tuples."]}),
    "2019|II|4": reviewedEntry(2019,"II",4,187,
      {"zh-Hans":"概率与完全平方数",ko:"확률과 완전제곱수",en:"Probability and perfect squares"},
      {"zh-Hans":["质因数指数奇偶", "按出现次数分类", "有限计数"],ko:["소인수 지수의 홀짝", "나온 횟수별 분류", "경우의 수 세기"],en:["parity of prime exponents", "casework by frequency", "finite counting"]},
      {"zh-Hans":["乘积为平方数当且仅当2、3、5的指数都为偶数。数字5只能出现偶数次，分0、2、4个5分类；其余数字按2、3、6所贡献的2与3指数奇偶配对。","逐类计数得到157、42、1种，共200种有序掷骰结果。总数为6⁴=1296，概率化简为25/162，所以m+n=187。"],ko:["곱이 완전제곱수일 조건은 소인수2,3,5의 지수가 모두 짝수인 것입니다. 5는 짝수 번 나와야 하므로 0, 2, 4회로 나누고, 나머지는 2, 3, 6이 만드는 2와 3의 지수 홀짝을 맞춰 셉니다.","각 경우의 수는157, 42, 1로 총200가지입니다. 전체 결과는6⁴=1296가지이고 확률은25/162로 약분되므로 m+n=187입니다."],en:["The product is a square exactly when the exponents of 2, 3, and 5 are all even. Since only a roll of 5 contributes a factor 5, split into 0, 2, or 4 fives; for the remaining rolls, match the parities contributed by 2, 3, and 6.","The three cases contribute 157, 42, and 1 outcomes, for 200 of the 6⁴=1296 ordered rolls. The probability reduces to 25/162, so m+n=187."]}),
    "2019|II|5": reviewedEntry(2019,"II",5,520,
      {"zh-Hans":"有限排列与环形计数",ko:"제한된 순열과 원형 세기",en:"Restricted permutations and cyclic counting"},
      {"zh-Hans":["偶数位置构成环", "相邻位置冲突", "分块计数"],ko:["짝수 좌석의 순환", "이웃 자리 충돌", "블록별 세기"],en:["cycle of even seats", "adjacency conflicts", "block counting"]},
      {"zh-Hans":["六个偶数座位形成一个环。先选两把空座位，再给四位大使分配相邻的奇数座位作顾问席，要求顾问席不重复。连续占用k个偶数位的一段有k+1种无冲突分配。","两空位相邻、隔一位、相对时分别有6、6、3种位置，且分配数分别为5、8、9。因此位置与顾问安排有6·5+6·8+3·9=105种；四组大使—顾问对分配到位置有4!种。N=105·24=2520，余数520。"],ko:["짝수 좌석 여섯 개는 원을 이룹니다. 빈 자리 두 개를 고른 뒤 네 대사가 인접한 홀수 좌석 중 서로 겹치지 않게 각자 고문 자리를 고릅니다. 연속해서 차지한 짝수 자리 k개에는 충돌 없는 배정이 k+1가지입니다.","빈 두 자리가 이웃하거나 한 자리 떨어지거나 마주 보는 경우는 각각6, 6, 3가지이고, 배정 수는 각각5, 8, 9입니다. 따라서 6·5+6·8+3·9=105가지이며, 네 대사·고문 쌍을 배정하는 방법은4!가지입니다. N=2520이므로 나머지는520입니다."],en:["The six even-numbered chairs form a cycle. Choose the two vacant even chairs, then assign each of the four ambassadors a neighboring odd chair for the advisor, without reusing one. A consecutive block of k occupied even chairs has k+1 conflict-free assignments.","The two empty chairs can be adjacent, separated by one chair, or opposite in 6, 6, or 3 ways; the corresponding assignment counts are 5, 8, and 9. Thus there are 6·5+6·8+3·9=105 position patterns. Assigning the four ambassador-advisor pairs gives 4! ways, so N=2520 and the remainder is 520."]}),
    "2019|II|6": reviewedEntry(2019,"II",6,216,
      {"zh-Hans":"对数与方程组",ko:"로그와 연립방정식",en:"Logarithms and a system of equations"},
      {"zh-Hans":["换底公式", "对数运算", "代换消元"],ko:["밑 변환 공식", "로그 성질", "치환과 소거"],en:["change of base", "logarithm rules", "substitution and elimination"]},
      {"zh-Hans":["令y=log_b x。第二式由换底得y/log_b y=54，因此log_b y=y/54。第一式展开后给出y/2+log_b y=56/3。","代入得y/2+y/54=56/3，所以y=36。于是log_b36=2/3，故b=36^(3/2)=216。"],ko:["y=log_b x로 둡니다. 두 번째 식에 밑 변환 공식을 적용하면 y/log_b y=54이므로 log_b y=y/54입니다. 첫 번째 식을 로그의 곱셈·거듭제곱 성질로 풀면 y/2+log_b y=56/3입니다.","대입하여 y/2+y/54=56/3을 풀면 y=36입니다. 따라서 log_b36=2/3이고 b=36^(3/2)=216입니다."],en:["Set y=log_b x. Changing bases in the second equation gives y/log_b y=54, hence log_b y=y/54. Expanding the first equation with logarithm rules gives y/2+log_b y=56/3.","Substitution yields y/2+y/54=56/3, so y=36. Then log_b36=2/3 and b=36^(3/2)=216."]}),
    "2019|II|7": reviewedEntry(2019,"II",7,715,
      {"zh-Hans":"相似三角形与平行线",ko:"닮은삼각형과 평행선",en:"Similar triangles and parallel lines"},
      {"zh-Hans":["截线长度比例", "重心坐标", "周长按比例缩放"],ko:["평행선분의 비", "무게중심 좌표", "둘레의 비례"],en:["parallel-segment ratios", "barycentric coordinates", "perimeter scaling"]},
      {"zh-Hans":["用重心坐标表示三条平行线。与BC平行的截线长55，相对边BC=220给出α=3/4；与CA平行的45相对CA=180给出β=3/4；与AB平行的15相对AB=120给出γ=7/8。","三条线围成三角形的一条边沿BC方向，端点对应的β坐标相差3/4+5/8=11/8，故该边长为220·11/8；同理三边整体是原三边的11/8倍。原周长520，所得周长520·11/8=715。"],ko:["중심좌표로 세 평행선을 나타냅니다. BC에 평행한 선분 길이가55이고 BC=220이므로 α=3/4, CA 방향은45/180이므로 β=3/4, AB 방향은15/120이므로 γ=7/8입니다.","새 삼각형에서 BC와 평행한 변의 양 끝 β좌표 차는 3/4+5/8=11/8입니다. 그 길이는220·11/8이고 같은 계산이 나머지 두 변에도 적용됩니다. 원래 둘레는120+220+180=520이므로 새 둘레는520·11/8=715입니다."],en:["Use barycentric coordinates for the three parallel lines. The 55-unit segment parallel to BC=220 gives α=3/4; the 45-unit segment parallel to CA=180 gives β=3/4; the 15-unit segment parallel to AB=120 gives γ=7/8.","For the new side parallel to BC, the endpoint β-coordinates differ by 3/4+5/8=11/8, so its length is 220·11/8. The same ratio applies to each side. The original perimeter is 120+220+180=520, hence the new perimeter is 520·11/8=715."]}),
    "2019|II|8": reviewedEntry(2019,"II",8,53,
      {"zh-Hans":"复数与单位根",ko:"복소수와 단위근",en:"Complex numbers and roots of unity"},
      {"zh-Hans":["六次单位根", "系数比较", "整数上界"],ko:["6차 단위근", "실수부·허수부 비교", "계수의 상한"],en:["sixth roots of unity", "coefficient comparison", "integer bounds"]},
      {"zh-Hans":["令ω=(1+√3i)/2，则ω⁶=1。因2016是6的倍数，f(ω)=aω²+bω+c，其虚部为(a+b)√3/2。与题给虚部比较得a+b=4038；又a,b≤2019，故a=b=2019。","实部比较得到c=2015。因此f(1)=a+b+c=6053，除以1000的余数为53。"],ko:["ω=(1+√3i)/2로 두면 ω⁶=1입니다. 2016은6의 배수이므로 f(ω)=aω²+bω+c이고 허수부는(a+b)√3/2입니다. 제시된 허수부와 비교해 a+b=4038을 얻습니다. a,b≤2019이므로 a=b=2019입니다.","실수부를 비교하면 c=2015입니다. 따라서 f(1)=a+b+c=6053이고 1000으로 나눈 나머지는53입니다."],en:["Let ω=(1+√3i)/2, so ω⁶=1. Since 2016 is divisible by 6, f(ω)=aω²+bω+c, whose imaginary part is (a+b)√3/2. Matching the given imaginary part gives a+b=4038. The bounds a,b≤2019 force a=b=2019.","Matching real parts gives c=2015. Thus f(1)=a+b+c=6053, with remainder 53 modulo 1000."]}),
    "2019|II|9": reviewedEntry(2019,"II",9,472,
      {"zh-Hans":"因数个数与分类",ko:"약수의 개수와 경우 분류",en:"Divisor counts and case analysis"},
      {"zh-Hans":["20整除条件", "质因数指数", "因数个数乘积"],ko:["20의 배수 조건", "소인수 지수", "약수 개수의 곱"],en:["divisibility by 20", "prime exponents", "multiplicative divisor count"]},
      {"zh-Hans":["写成n=2^a·5^b·m，且gcd(m,10)=1。20整除n要求a≥2、b≥1，并且(a+1)(b+1)τ(m)=20。令A=a+1，则A只能为4、5、10、20。","逐项检查并保留n<2019：A=4、10、20没有合格值；A=5时得到n=2000，以及n=80p，其中p∈{3,7,11,13,17,19,23}。因此S=2000+80·93=9440，S/20=472。"],ko:["n=2ᵃ·5ᵇ·m, gcd(m,10)=1로 씁니다. 20의 배수이므로 a≥2, b≥1이고 (a+1)(b+1)τ(m)=20입니다. A=a+1은4,5,10,20 중 하나입니다.","각 경우를 n<2019 조건으로 확인하면 A=4,10,20에서는 해당 수가 없고 A=5에서 n=2000 또는 n=80p가 나옵니다. 여기서 p=3,7,11,13,17,19,23입니다. 따라서 S=2000+80·93=9440이고 S/20=472입니다."],en:["Write n=2ᵃ·5ᵇ·m with gcd(m,10)=1. Divisibility by 20 requires a≥2 and b≥1, while (a+1)(b+1)τ(m)=20. Thus A=a+1 can only be 4, 5, 10, or 20.","Check these cases with n<2019. A=4,10,20 yield no eligible value; A=5 gives n=2000 and n=80p for p∈{3,7,11,13,17,19,23}. Hence S=2000+80·93=9440 and S/20=472."]}),
    "2019|II|10": reviewedEntry(2019,"II",10,547,
      {"zh-Hans":"正切周期与模运算",ko:"탄젠트의 주기와 나머지",en:"Tangent periodicity and modular arithmetic"},
      {"zh-Hans":["周期180度", "符号区间", "模7轨道"],ko:["180도 주기", "부호 구간", "mod 7 순환"],en:["180-degree period", "sign intervals", "orbit modulo 7"]},
      {"zh-Hans":["将8θ按180°取余，得到的角仍满足相同符号序列；由题设唯一性，8θ≡θ (mod 180°)，所以θ=180k/7，其中0<θ<90°迫使k=1,2,3。","正切在第一、第二象限分别为正、负。检验k=1的2ⁿk模7序列开头为1,2，k=2为2,4；都不符合所需符号。k=3产生3,6,5循环，符号依次正、负、负，符合条件。故θ=540/7，p+q=547。"],ko:["8θ를 180°로 나눈 나머지도 세 단계 뒤 같은 부호 조건을 만족합니다. 해가 유일하므로 8θ≡θ (mod 180°), 따라서 θ=180k/7입니다. 0°<θ<90°에서 k=1,2,3입니다.","탄젠트는 제1사분면에서 양수, 제2사분면에서 음수입니다. k=1이면 2ⁿk의 mod 7 나머지가 1,2로 시작하고, k=2이면 2,4로 시작해 조건과 맞지 않습니다. k=3은 3,6,5가 반복되어 양·음·음의 부호가 반복됩니다. 따라서 θ=540/7이고 p+q=547입니다."],en:["Reducing 8θ modulo 180° gives another angle with the same sign pattern shifted by three indices. Uniqueness forces 8θ≡θ (mod 180°), so θ=180k/7. The interval restricts k to 1, 2, or 3.","Tangent is positive in quadrant I and negative in quadrant II. For k=1 the residues 2ⁿk mod 7 begin 1,2; for k=2 they begin 2,4, so neither fits. k=3 cycles through 3,6,5, producing positive, negative, negative repeatedly. Thus θ=540/7 and p+q=547."]}),
    "2019|II|11": reviewedEntry(2019,"II",11,11,
      {"zh-Hans":"切线弦定理与相似",ko:"접선과 현의 각·닮음",en:"Tangent-chord angles and similarity"},
      {"zh-Hans":["切线弦定理", "相似三角形", "余弦定理"],ko:["접선과 현이 이루는 각", "닮은삼각형", "코사인 법칙"],en:["tangent-chord theorem", "similar triangles", "law of cosines"]},
      {"zh-Hans":["两圆分别用切线弦定理，可得△KAB∼△KCA。令t=AK，则相似比给出KB=7t/9、KC=9t/7。由△ABC的余弦定理，cosA=(7²+9²−8²)/(2·7·9)=11/21；角追踪得∠BKC=2A。","在△BKC用余弦定理，并用cos2A=2cos²A−1，可化为BC²/t²=(7/9+9/7)²−4cos²A=64·196/63²。代入BC=8，得t=9/2，因此m+n=11。"],ko:["두 원에서 각각 접선과 현이 이루는 각을 적용하면 △KAB와 △KCA가 닮음입니다. t=AK라 두면 닮음비에서 KB=7t/9, KC=9t/7입니다. △ABC에서 cosA=(7²+9²−8²)/(2·7·9)=11/21이고 각을 따라가면 ∠BKC=2A입니다.","△BKC에 코사인 법칙과 cos2A=2cos²A−1을 적용하면 BC²/t²=(7/9+9/7)²−4cos²A=64·196/63²입니다. BC=8을 대입해 t=9/2, 따라서 m+n=11입니다."],en:["Apply the tangent-chord theorem in each circle to obtain △KAB∼△KCA. If t=AK, similarity gives KB=7t/9 and KC=9t/7. In △ABC, cosA=(7²+9²−8²)/(2·7·9)=11/21; angle chasing gives ∠BKC=2A.","Apply the law of cosines in △BKC and use cos2A=2cos²A−1. This simplifies to BC²/t²=(7/9+9/7)²−4cos²A=64·196/63². With BC=8, t=9/2, so m+n=11."]}),
    "2019|II|12": reviewedEntry(2019,"II",12,47,
      {"zh-Hans":"整除关系与递推计数",ko:"배수 관계와 점화식 세기",en:"Divisibility and recursive counting"},
      {"zh-Hans":["首项因数", "序列缩放", "因数递推"],ko:["첫째 항의 약수", "수열의 배율 축소", "약수 기반 점화"],en:["divisibility of the first term", "sequence rescaling", "divisor recurrence"]},
      {"zh-Hans":["递进序列中每一项都是首项的倍数。若首项为d且序列不止一项，则d|360；把后续各项除以d，得到首项至少为2、总和360/d−1的同类序列。单项序列(360)另计。","令g(s)为和为s且首项至少为2的序列数，则g(1)=0，g(s)=1+Σg(s/e−1)，求和遍历2≤e<s且e|s。按递推先算所需值，再对360的真因数求和，得到46；加单项序列后答案47。"],ko:["수열에서 각 항은 첫째 항의 배수입니다. 첫째 항을 d라 하고 항이 둘 이상이면 d|360입니다. 뒤의 항들을 d로 나누면 첫째 항이2 이상이고 합이360/d−1인 같은 형태의 수열이 됩니다. 한 항짜리 (360)은 따로 셉니다.","g(s)를 합이 s이고 첫째 항이2 이상인 수열 수라 두면 g(1)=0, g(s)=1+Σg(s/e−1)입니다. 합은 2≤e<s, e|s인 e에 대해 취합니다. 점화식으로 필요한 값을 계산하고 360의 진약수에 대해 더하면46이며, 한 항짜리 수열을 더해 답은47입니다."],en:["Every term of a progressive sequence is divisible by its first term. If that first term is d and the sequence has more than one term, then d|360; dividing the later terms by d gives a sequence of the same type, with first term at least 2 and sum 360/d−1. Count the singleton (360) separately.","Let g(s) count such sequences with sum s and first term at least 2. Then g(1)=0 and g(s)=1+Σg(s/e−1), over divisors e with 2≤e<s. Evaluating the needed recurrence values and summing over proper divisors of 360 gives 46; adding the singleton gives 47."]}),
    "2019|II|13": reviewedEntry(2019,"II",13,504,
      {"zh-Hans":"正八边形与向量面积",ko:"정팔각형과 벡터 넓이",en:"Regular octagons and vector area"},
      {"zh-Hans":["圆弓形面积", "外法선 방향", "내적의 선형성"],ko:["원분의 넓이", "바깥쪽 단위 법선", "내적의 선형성"],en:["circular-segment area", "outward unit normals", "linearity of the dot product"]},
      {"zh-Hans":["令s为八边形边长，u_i为对应边的外法向单位向量，圆心为原点。由扇形减去半径三角形并加入P与弦构成的有向三角形，可写面积_i=1/8−(s/2)(P·u_i)。","前两块面积给出P·u₁=−1/(28s)、P·u₃=1/(36s)。边A₆A₇的法向量u₆=−(u₁+u₃)/√2。因此面积₆=1/8−√2/504，故n=504。"],ko:["팔각형 한 변을 s, 각 변의 바깥쪽 단위 법선을 uᵢ, 원점을 원의 중심으로 둡니다. 부채꼴에서 반지름 삼각형을 빼고 P와 현이 만드는 방향 있는 삼각형을 더하면 해당 넓이는 1/8−(s/2)(P·uᵢ)입니다.","첫 두 영역 넓이에서 P·u₁=−1/(28s), P·u₃=1/(36s)를 얻습니다. A₆A₇의 법선은 u₆=−(u₁+u₃)/√2입니다. 이를 대입하면 여섯 번째 넓이는1/8−√2/504이므로 n=504입니다."],en:["Let s be the octagon’s side length, uᵢ the outward unit normal to a side, and place the origin at the circle center. Subtracting the radius triangle from the sector and adding the oriented triangle through P gives areaᵢ=1/8−(s/2)(P·uᵢ).","The first two areas yield P·u₁=−1/(28s) and P·u₃=1/(36s). The normal to A₆A₇ is u₆=−(u₁+u₃)/√2. Substitution gives area₆=1/8−√2/504, so n=504."]}),
    "2019|II|14": reviewedEntry(2019,"II",14,71,
      {"zh-Hans":"邮票组合与同余",ko:"우표 조합과 나머지",en:"Stamp combinations and modular arithmetic"},
      {"zh-Hans":["模5分组", "首次可拼金额", "必要且充分的覆盖条件"],ko:["mod 5 분류", "처음 만들 수 있는 금액", "필요충분한 연속 덮기"],en:["residue classes modulo 5", "least formable amount", "consecutive coverage criterion"]},
      {"zh-Hans":["用k张n分与n+1分邮票可形成kn+c，其中0≤c≤k；再加5分邮票，会覆盖该模5余数类中从此金额起的所有数。91最大不可拼，等价于所有余数类最迟在96开始可拼，且96所在的余数类恰从96开始。","分类讨论n模5。n≡4时余数1首次出现于4n=96，得n=24，其余类更早覆盖；n≡2时余数1首次出现于2n+2=96，得n=47，其余类不晚于96。其余三个余数类会有覆盖起点晚于96，排除。答案24+47=71。"],ko:["n센트와 n+1센트 우표 k장을 쓰면 kn+c (0≤c≤k)를 만들 수 있습니다. 여기에 5센트 우표를 더하면 같은 mod 5 나머지에서 그 금액 이후를 모두 만들 수 있습니다. 따라서 최대 불가 금액이91이라는 것은 모든 나머지가 늦어도96부터 가능하고, 96의 나머지는 정확히96부터 가능하다는 뜻입니다.","n을 mod 5로 나눕니다. n≡4이면 나머지1은 4n=96에서 처음 가능하여 n=24이고 다른 나머지는 더 일찍 덮입니다. n≡2이면 나머지1은 2n+2=96에서 처음 가능하여 n=47이며 나머지도 늦어도96에 가능합니다. 나머지 세 경우는 96보다 늦은 나머지가 생겨 제외됩니다. 합은24+47=71입니다."],en:["Using k stamps of n and n+1 cents makes kn+c for 0≤c≤k. Adding 5-cent stamps then covers every larger amount in that same residue class modulo 5. Thus 91 being the greatest impossible amount means every class is covered by 96 and the class of 96 begins exactly there.","Check n modulo 5. If n≡4, residue 1 first appears at 4n=96, so n=24; all other classes begin earlier. If n≡2, residue 1 first appears at 2n+2=96, so n=47, and the remaining classes begin no later. The other three residues leave a class uncovered past 96. The sum is 24+47=71."]}),
    "2019|II|15": reviewedEntry(2019,"II",15,574,
      {"zh-Hans":"圆幂与余弦定理",ko:"원의 거듭제곱과 코사인 법칙",en:"Power of a point and the law of cosines"},
      {"zh-Hans":["直角投影", "圆幂", "相似与余弦定理"],ko:["직각 투영", "원의 거듭제곱", "닮음과 코사인 법칙"],en:["orthogonal projections", "power of a point", "similarity and law of cosines"]},
      {"zh-Hans":["令a=BC、b=CA、c=AB、k=cosA。直角投影给AP=bk、AQ=ck，故△APQ∼△ACB，比例为k，且PQ=ak=25。由X,P,Q,Y的共线顺序和圆幂，AP·PB=10·40=400、AQ·QC=15·35=525。","令u=bk、v=ck、w=bck，则u(c−u)=400、v(b−v)=525，即w−u²=400、w−v²=525。余弦定理乘以k²给a²k²=u²+v²−2uvk=625。联立可得w=1400、k²=25/56，所以bc=w/k=560√14，答案为574。"],ko:["a=BC, b=CA, c=AB, k=cosA로 둡니다. 직각삼각형의 투영에서 AP=bk, AQ=ck이므로 △APQ와 △ACB는 닮음비 k이고 PQ=ak=25입니다. X,P,Q,Y가 이 순서로 놓여 원의 거듭제곱에서 AP·PB=10·40=400, AQ·QC=15·35=525입니다.","u=bk, v=ck, w=bck로 두면 u(c−u)=400, v(b−v)=525, 즉 w−u²=400, w−v²=525입니다. 코사인 법칙에 k²을 곱하면 a²k²=u²+v²−2uvk=625입니다. 연립하여 w=1400, k²=25/56을 얻으므로 bc=w/k=560√14이고 m+n=574입니다."],en:["Set a=BC, b=CA, c=AB, and k=cosA. Orthogonal projections give AP=bk and AQ=ck, so △APQ∼△ACB with ratio k and PQ=ak=25. Since X,P,Q,Y occur in that order, power of a point gives AP·PB=10·40=400 and AQ·QC=15·35=525.","Let u=bk, v=ck, and w=bck. Then u(c−u)=400 and v(b−v)=525, or w−u²=400 and w−v²=525. Multiplying the law of cosines by k² gives a²k²=u²+v²−2uvk=625. Solving yields w=1400 and k²=25/56, so bc=w/k=560√14 and m+n=574."]}),
    "2019|I|1": reviewedEntry(2019,"I",1,342,
      {"zh-Hans":"位值与数字和",ko:"자릿값과 자릿수 합",en:"Place value and digit sums"},
      {"zh-Hans":["数位数列求和","整体减法","数字和"],ko:["자릿수 수열 합","큰 수에서 빼기","자릿수 합"],en:["summing repunits","subtraction with borrows","digit sums"]},
      {"zh-Hans":["每项都是10ᵏ−1。把321项相加等于321位全1后接0，再减去321。","减法只影响末四位：1110−321=789，因此结果是318个1后接0789，数字和318+24=342。"],ko:["각 항은10ᵏ−1입니다. 321개를 더하면 321개의 1 뒤에0을 붙인 수에서321을 뺀 것과 같습니다.","끝 네 자리만 바뀌어1110−321=789입니다. 결과는 1이318개 뒤에0789가 붙으므로 자릿수 합은318+24=342입니다."],en:["Each term is10ᵏ−1. Their sum is the 321-digit repunit followed by0, minus321.","Only the last four digits change:1110−321=789. The result has318 ones followed by0789, so its digit sum is318+24=342."]}),
    "2019|I|2": reviewedEntry(2019,"I",2,29,
      {"zh-Hans":"有序对与概率",ko:"순서쌍과 확률",en:"Ordered pairs and probability"},
      {"zh-Hans":["等可能结果","三角形数","约分"],ko:["같은 가능성의 결과","삼각수","기약분수"],en:["equally likely outcomes","triangular numbers","fraction reduction"]},
      {"zh-Hans":["J先选、B再选且不能相同，共20·19个有序结果。固定J时，使B−J≥2的B有19−J个，J=1至18。","有利数18+17+…+1=171，概率171/380=9/20，故m+n=29。"],ko:["J를 먼저 고르고 B는 J와 다른 수를 고르므로 전체 결과는20·19개의 순서쌍입니다. J가 정해지면 B−J≥2인 B는19−J개이고 J=1~18입니다.","유리한 경우는18+17+…+1=171개입니다. 확률은171/380=9/20이므로 m+n=29입니다."],en:["Jenn’s and Bela’s choices form20·19 equally likely ordered pairs. For fixed J, there are19−J choices with B−J≥2, for J=1,…,18.","The favorable count is18+17+…+1=171, so the probability is171/380=9/20 and m+n=29."]}),
    "2019|I|3": reviewedEntry(2019,"I",3,120,
      {"zh-Hans":"直角三角形与面积分割",ko:"직각삼각형과 넓이 분할",en:"Right triangles and area decomposition"},
      {"zh-Hans":["피타고라스 정리","삼각비","여집합 넓이"],ko:["피타고라스 정리","삼각비","나머지 넓이"],en:["Pythagorean theorem","trigonometric ratios","complementary area"]},
      {"zh-Hans":["15²+20²=25²，所以大三角形面积150。六边形外的三个角落三角形都有两边长5。","它们面积依次为10、15/2、25/2；从150中扣除得六边形面积120。"],ko:["15²+20²=25²이므로 큰 삼각형 넓이는150입니다. 육각형 바깥의 세 꼭짓점 삼각형은 모두 길이5인 두 변을 갖습니다.","세 넓이는 각각10, 15/2, 25/2이므로150에서 빼면 육각형 넓이는120입니다."],en:["Since15²+20²=25², the large triangle has area150. The three corner triangles outside the hexagon each have two sides of length5.","Their areas are10, 15/2, and25/2. Subtracting from150 leaves area120."]}),
    "2019|I|4": reviewedEntry(2019,"I",4,122,
      {"zh-Hans":"乘法原理与有序替换",ko:"곱셈 원리와 순서 있는 교체",en:"Multiplication principle and ordered substitutions"},
      {"zh-Hans":["逐次选择","승격·퇴장 선택","模运算"],ko:["교체 횟수별 세기","교체 대상 선택","나머지"],en:["count by number of swaps","player choices","modular remainder"]},
      {"zh-Hans":["每次换人有11种离场球员选择；替补人数依次11、10、9。换k次的方案数依次为1、11·11、11²·11·10、11³·11·10·9。","总数1331122，除以1000余122。"],ko:["각 교체에서 나갈 선수는11명 중 고릅니다. 들어갈 대기 선수는 차례로11,10,9명입니다. 0~3회 교체 수는1, 11·11, 11²·11·10, 11³·11·10·9입니다.","합은1331122이고1000으로 나눈 나머지는122입니다."],en:["Each substitution chooses one of11 players to leave; available substitutes count11,10,9 in sequence. Counts for zero through three substitutions are1, 11·11, 11²·11·10, and11³·11·10·9.","The total is1331122, leaving remainder122 modulo1000."]}),
    "2019|I|5": reviewedEntry(2019,"I",5,252,
      {"zh-Hans":"格点路径与概率",ko:"격자 경로와 확률",en:"Lattice paths and probability"},
      {"zh-Hans":["单调路径","多重排列","首次到达"],ko:["단조 경로","중복 순열","첫 도달 조건"],en:["monotone paths","multinomial counting","first-hit condition"]},
      {"zh-Hans":["每步可左、下、左下，各概率1/3。首次碰到坐标轴于原点，等价于先从(4,4)到(1,1)，再走一次左下对角步。","到(1,1)的路径按对角步d=0,1,2,3分类，排列数20,30,12,1。乘上各步概率及最后1/3，概率为245/3⁷，故m+n=245+7=252。"],ko:["각 단계는 왼쪽, 아래, 대각선 아래왼쪽으로 갈 확률이 각각1/3입니다. 축에 처음 닿는 점이 원점이려면(4,4)에서(1,1)까지 온 뒤 대각선으로 한 번 이동해야 합니다.","(4,4)에서(1,1)까지 대각선 이동 횟수0~3으로 나누면 경로 수는20,30,12,1입니다. 매 경로 확률과 마지막1/3을 곱해 전체 확률은245/3⁷, 따라서 m+n=252입니다."],en:["Each move is left, down, or diagonal down-left with probability1/3. First hitting an axis at the origin means reaching(1,1) without touching an axis, then taking one diagonal step.","Count paths to(1,1) by0,1,2,3 diagonal moves:20,30,12,1. Weight by their step probabilities and the final1/3, giving245/3⁷; hence m+n=252."]}),
    "2019|I|6": reviewedEntry(2019,"I",6,90,
      {"zh-Hans":"直角三角形相似",ko:"직각삼각형의 닮음",en:"Similarity in right triangles"},
      {"zh-Hans":["斜边上的高","几何平均关系","삼각형 닮음"],ko:["빗변에 내린 높이","기하평균 관계","삼각형 닮음"],en:["altitude to the hypotenuse","geometric-mean relation","triangle similarity"]},
      {"zh-Hans":["从L向KN作垂线，垂足F。直角三角形KLN的高定理给KF·KN=KL²=784。","△KFO与△KMN有一对直角且共享K角，故相似并有KO·KM=KF·KN=784。KO=8，所以KM=98，MO=98−8=90。"],ko:["L에서 KN에 내린 수선의 발을 F라 둡니다. 직각삼각형 KLN의 빗변 높이 성질로 KF·KN=KL²=784입니다.","△KFO와 △KMN은 직각 하나와 K각이 같아 닮음이고 KO·KM=KF·KN=784입니다. KO=8이므로 KM=98, MO=98−8=90입니다."],en:["Drop LF perpendicular to KN at F. The altitude theorem in right triangle KLN gives KF·KN=KL²=784.","Triangles KFO and KMN share angle K and each has a right angle, so they are similar; KO·KM=KF·KN=784. With KO=8, KM=98 and MO=98−8=90."]}),
    "2019|I|7": reviewedEntry(2019,"I",7,880,
      {"zh-Hans":"最大公因数·最小公倍数与指数",ko:"최대공약수·최소공배수와 지수",en:"GCD, LCM, and prime exponents"},
      {"zh-Hans":["质因数限制","指数分情况","质因수 개수"],ko:["소인수 제한","지수 경우 분류","소인수 지수 합"],en:["prime support","case analysis on exponents","total multiplicity"]},
      {"zh-Hans":["取对数可知x·gcd(x,y)²=10⁶⁰、y·lcm(x,y)²=10⁵⁷⁰，所以x,y只含2和5。对每个质数设指数a,b，有a+2min(a,b)=60、b+2max(a,b)=570。","若a>b，则联立会得a−b=510且a+b=210，矛盾。故a≤b，得a=20,b=190。两质数相同，故x、y的质因数总数m=40,n=380，3m+2n=880。"],ko:["로그 조건을 지수식으로 바꾸면 x·gcd(x,y)²=10⁶⁰, y·lcm(x,y)²=10⁵⁷⁰입니다. 따라서 소인수는2와5뿐입니다. 각 소수의 지수를 a,b라 하면 a+2min(a,b)=60, b+2max(a,b)=570입니다.","a>b를 가정하면 a−b=510 및 a+b=210이 되어 불가능합니다. 따라서 a≤b이고 a=20,b=190입니다. 두 소수에 대해 같으므로 중복 포함 소인수 개수 m=40,n=380, 3m+2n=880입니다."],en:["Taking powers gives x·gcd(x,y)²=10⁶⁰ and y·lcm(x,y)²=10⁵⁷⁰, so x,y use only primes2 and5. For a prime with exponents a,b, we have a+2min(a,b)=60 and b+2max(a,b)=570.","Assuming a>b forces a−b=510 and a+b=210, impossible. Thus a≤b and a=20,b=190 for each prime. Counting multiplicity gives m=40,n=380, so3m+2n=880."]}),
    "2019|I|8": reviewedEntry(2019,"I",8,67,
      {"zh-Hans":"对称多项式与三角恒等式",ko:"대칭식과 삼각 항등식",en:"Symmetric polynomials and trigonometric identities"},
      {"zh-Hans":["u+v=1","对称幂和递推","范围筛根"],ko:["u+v=1","대칭 거듭제곱합","근의 범위"],en:["u+v=1","symmetric power sums","root bounds"]},
      {"zh-Hans":["令u=sin²x、v=cos²x，则u+v=1，设p=uv≤1/4。恒等式u⁵+v⁵=1−5p+5p²=11/36，解得p=1/6或5/6，范围只允许1/6。","再用u⁶+v⁶=1−6p+9p²−2p³，得13/54。分子分母和67。"],ko:["u=sin²x, v=cos²x라 두면 u+v=1이고 p=uv≤1/4입니다. u⁵+v⁵=1−5p+5p²=11/36에서 p=1/6 또는5/6인데 범위상 p=1/6입니다.","u⁶+v⁶=1−6p+9p²−2p³에 넣으면13/54입니다. 분자와 분모의 합은67입니다."],en:["Let u=sin²x and v=cos²x. Then u+v=1 and p=uv≤1/4. Using u⁵+v⁵=1−5p+5p²=11/36 gives p=1/6 or5/6; only1/6 fits the bound.","Now u⁶+v⁶=1−6p+9p²−2p³=13/54. The numerator-denominator sum is67."]}),
    "2019|I|9": reviewedEntry(2019,"I",9,540,
      {"zh-Hans":"相邻整数的因数个数",ko:"연속한 정수의 약수 개수",en:"Divisor counts of consecutive integers"},
      {"zh-Hans":["τ(n)取值分类","质数平方与四次方","模8约束"],ko:["τ(n) 값 분류","소수 제곱·네제곱","mod8 조건"],en:["classify divisor counts","prime powers","modulo-8 constraints"]},
      {"zh-Hans":["因数个数和为7只能是(2,5)或(3,4)。τ=3对应p²，τ=5对应p⁴；枚举相邻条件先得n=16，并从p²邻数筛出候选。","奇素数平方满足p²≡1(mod8)，因此p²−1一侧的四因数情形只给n=8；另一侧筛质数条件得9,25,121,361。六个最小解为8,9,16,25,121,361，和540。"],ko:["약수 개수의 합7은(2,5) 또는(3,4)뿐입니다. τ=3이면 p², τ=5이면 p⁴입니다. 연속한 정수 조건을 적용하면 p⁴ 경우 n=16이 나옵니다.","홀수 p는 p²≡1(mod8)이므로 p²−1 쪽 후보는 n=8이고, p²+1 쪽은 인수 조건을 검사해9,25,121,361을 얻습니다. 여섯 작은 해8,9,16,25,121,361의 합은540입니다."],en:["A divisor-count sum of7 splits as(2,5) or(3,4). Values τ=3 and5 force a prime square p² and fourth power p⁴. The consecutive condition gives n=16 in the fourth-power case.","For odd p, p²≡1 mod8; the p²−1 case yields n=8, while checking the other side gives9,25,121,361. The six least solutions sum to540."]}),
    "2019|I|10": reviewedEntry(2019,"I",10,352,
      {"zh-Hans":"韦达定理与重根计数",ko:"근과 계수 관계와 중복근",en:"Vieta’s formulas with repeated roots"},
      {"zh-Hans":["根的重数","一次、二次对称和","绝对值"],ko:["근의 중복도","일차·이차 대칭합","절댓값"],en:["root multiplicities","first and second symmetric sums","absolute value"]},
      {"zh-Hans":["每个zⱼ在总多项式中重数3。x²⁰¹⁸系数给3Σzⱼ=−20，所以Σzⱼ=−20/3。令S=Σⱼ<ₖzⱼzₖ。","x²⁰¹⁷系数来自同一三重根内的3种配对及不同根组间的9种配对：19=3Σzⱼ²+9S。用Σzⱼ²=(Σzⱼ)²−2S解得S=−343/9，故|S|=343/9，m+n=352。"],ko:["각 zⱼ는 전체 다항식에서 중복도3을 갖습니다. x²⁰¹⁸ 계수로3Σzⱼ=−20이므로 Σzⱼ=−20/3입니다. S=Σⱼ<ₖzⱼzₖ라 둡니다.","x²⁰¹⁷ 계수에서 같은 삼중근 안의 쌍은3가지, 서로 다른 근 그룹의 쌍은9가지이므로19=3Σzⱼ²+9S입니다. Σzⱼ²=(Σzⱼ)²−2S를 대입해 S=−343/9, |S|=343/9이고 m+n=352입니다."],en:["Each zⱼ occurs with multiplicity3. The x²⁰¹⁸ coefficient gives3Σzⱼ=−20, so Σzⱼ=−20/3. Let S=Σⱼ<ₖzⱼzₖ.","For x²⁰¹⁷, pairs within one triple contribute3Σzⱼ² and cross-group pairs contribute9S, so19=3Σzⱼ²+9S. Substitute Σzⱼ²=(Σzⱼ)²−2S to get S=−343/9, hence |S|=343/9 and m+n=352."]}),
    "2019|I|11": reviewedEntry(2019,"I",11,20,
      {"zh-Hans":"内切圆与旁切圆",ko:"내접원과 방접원",en:"Incircle and excircles"},
      {"zh-Hans":["坐标设定","切圆圆心距离","边长比例"],ko:["좌표 설정","접하는 원의 중심 거리","변 길이 비"],en:["coordinate setup","distances between tangent-circle centers","side-length ratio"]},
      {"zh-Hans":["设等腰边AB=AC=b、底边BC=a、高h。内切与旁切半径为r=ah/(a+2b)、r_A=ah/(2b−a)、r_B=h。圆心坐标分别可由底边切点定位。","题设内切/外切条件化简为b²=4(r+r_A)(h+r_A)，代入h²=b²−a²/4后得2b=9a。最小整数边为a=2,b=9，周长20。"],ko:["AB=AC=b, BC=a, 높이 h라 둡니다. 내접반지름과 A-방접반지름은 r=ah/(a+2b), r_A=ah/(2b−a)이고 B-방접반지름은 h입니다.","내접·외접 조건을 중심 거리로 쓰면 b²=4(r+r_A)(h+r_A)이고 h²=b²−a²/4를 대입하면2b=9a입니다. 가장 작은 정수 변은 a=2,b=9로 둘레20입니다."],en:["Let AB=AC=b, BC=a, and altitude h. The inradius and A-exradius are r=ah/(a+2b), r_A=ah/(2b−a); the B-exradius is h.","Writing the stated circle tangencies as center-distance equations simplifies to b²=4(r+r_A)(h+r_A). With h²=b²−a²/4 this gives2b=9a. The least integer sides are a=2,b=9, perimeter20."]}),
    "2019|I|12": reviewedEntry(2019,"I",12,230,
      {"zh-Hans":"复数与函数迭代",ko:"복소수와 함수 반복",en:"Complex numbers and iteration"},
      {"zh-Hans":["差分因式分解","垂直的复数判据","实部方程"],ko:["차이 인수분해","복소수의 수직 조건","실수부 방정식"],en:["factored differences","complex perpendicularity","real-part equation"]},
      {"zh-Hans":["令f(z)=z²−19z。两条边向量分别为f(z)−z=z(z−20)及f(f(z))−f(z)=z(z−19)(z−20)(z+1)。垂直要求其商(z−19)(z+1)为纯虚数。","设z=x+11i，令该乘积实部为0，得到x²−18x−140=0，故x=9±√221。题目要求正整数m,n且x=m+√n，只能取9+√221，m+n=230。"],ko:["f(z)=z²−19z라 두면 두 변 벡터는 f(z)−z=z(z−20), f(f(z))−f(z)=z(z−19)(z−20)(z+1)입니다. 수직 조건은 두 벡터의 비 (z−19)(z+1)가 순허수가 되는 것입니다.","z=x+11i라 하고 곱의 실수부를0으로 두면 x²−18x−140=0, x=9±√221입니다. m,n이 양의 정수이고 x=m+√n이어야 하므로9+√221을 택해 m+n=230입니다."],en:["With f(z)=z²−19z, the side vectors are f(z)−z=z(z−20) and f(f(z))−f(z)=z(z−19)(z−20)(z+1). Perpendicularity requires their quotient (z−19)(z+1) to be purely imaginary.","Set z=x+11i and make the product’s real part zero: x²−18x−140=0, so x=9±√221. The required positive-integer form m+√n selects9+√221, giving m+n=230."]}),
    "2019|I|14": reviewedEntry(2019,"I",14,97,
      {"zh-Hans":"乘法阶与最小质因数",ko:"곱셈 위수와 최소 소인수",en:"Multiplicative order and the least prime factor"},
      {"zh-Hans":["乘法阶","费马小定理","模平方"],ko:["곱셈 위수","페르마 소정리","제곱 합동식"],en:["multiplicative order","Fermat’s little theorem","modular squaring"]},
      {"zh-Hans":["若奇质数p整除2019⁸+1，则2019⁸≡−1，因此2019模p的阶为16，故p≡1(mod16)。最小候选素数是17、97。","模17时2019²≡−1，故八次方为1，不符合；模97逐次平方得2019²≡33、四次方≡22、八次方≡−1。最小奇质因数97。"],ko:["홀수 소수 p가2019⁸+1을 나누면2019⁸≡−1이므로 2019의 mod p 곱셈 위수는16이고 p≡1(mod16)입니다. 가장 작은 후보 소수는17,97입니다.","mod17에서는2019²≡−1이어서 8제곱은1, 조건에 맞지 않습니다. mod97에서는 제곱을 반복해 2019²≡33, 4제곱≡22, 8제곱≡−1을 얻습니다. 최소 홀수 소인수는97입니다."],en:["If an odd prime p divides2019⁸+1, then2019⁸≡−1, so the multiplicative order modulo p is16 and p≡1 mod16. The smallest prime candidates are17 and97.","Modulo17, 2019²≡−1, making the eighth power1, so it fails. Modulo97, repeated squaring gives2019²≡33, the fourth power22, and the eighth power−1. The least odd prime factor is97."]}),
    "2019|I|13": reviewedEntry(2019,"I",13,32,
      {"zh-Hans":"圆内接四边形与根轴",ko:"원주사각형과 근축",en:"Cyclic quadrilaterals and radical axes"},
      {"zh-Hans":["圆周角","余弦定理","根轴上的幂相等"],ko:["원주각","코사인 법칙","근축과 멱의 관계"],en:["inscribed angles","law of cosines","equal powers on the radical axis"]},
      {"zh-Hans":["由两组圆内接四边形可得∠DFE=∠ACB。△ABC中cosC=3/4，因此DFE三边DF=2、EF=7、夹角余弦为3/4，余弦定理给DE=4√2。","再由△DFE求角并在△ACG用正弦定理得AG=21/4。设BD=x，BE=x+4√2；根轴CF与AB交G，幂定理GA·GD=GB·GE，解出BE=(5+21√2)/4，故系数和32。"],ko:["두 원주 사각형에서 ∠DFE=∠ACB를 얻습니다. △ABC에서 cosC=3/4이므로 DF=2, EF=7인 △DFE에 코사인 법칙을 적용하면 DE=4√2입니다.","△DFE 각과 △ACG의 사인 법칙에서 AG=21/4입니다. BD=x로 두면 BE=x+4√2입니다. 근축 CF와 AB의 교점 G에서 GA·GD=GB·GE를 적용해 BE=(5+21√2)/4, 계수 합32를 얻습니다."],en:["The two cyclic quadrilaterals imply ∠DFE=∠ACB. In ABC, cosC=3/4; the cosine rule in DFE with DF=2 and EF=7 gives DE=4√2.","Angle relations and the sine rule in ACG give AG=21/4. Set BD=x, so BE=x+4√2. The radical-axis power relation at G is GA·GD=GB·GE; solving gives BE=(5+21√2)/4 and coefficient sum32."]}),
    "2019|I|15": reviewedEntry(2019,"I",15,65,
      {"zh-Hans":"相切圆与圆幂",ko:"접하는 원과 원의 멱",en:"Tangent circles and power of a point"},
      {"zh-Hans":["切点识别","根轴","弦长与圆幂"],ko:["접점 확인","근축","현 길이와 원의 멱"],en:["identify tangency points","radical axis","chord length and power"]},
      {"zh-Hans":["内切的小圆分别在A、B与大圆相切。令Z为A、B处切线交点，则Z到三圆的幂相等，故Z、P、Q共线。设该直线上坐标分别为z=0,p,q,x,y，对应P,Q,X,Y。","圆幂关系可化为pq=xy=p²+15，并在P点得到(p−x)(p−y)=−15。联立推出q=(x+y)/2，故Q是弦XY中点。结合XY=11及XP·PY=AP·PB=15，得PQ²=(11/2)²−15=61/4，m+n=65。"],ko:["작은 두 원은 각각 A, B에서 큰 원과 접합니다. A,B에서의 접선 교점을 Z라 두면 세 원에 대한 Z의 멱이 같아 Z,P,Q는 한 직선 위에 있습니다. 이 직선에서 P,Q,X,Y의 좌표를 p,q,x,y로 둡니다.","원의 멱 관계는 pq=xy=p²+15이고 P에서(p−x)(p−y)=−15입니다. 정리하면 q=(x+y)/2이므로 Q는 현 XY의 중점입니다. XP·PY=AP·PB=15, XY=11에서 PQ²=(11/2)²−15=61/4, m+n=65입니다."],en:["The two inner circles are tangent to the outer circle at A and B. Let Z be the intersection of the tangents there; equal powers to all three circles place Z,P,Q on one line. Use coordinates p,q,x,y for P,Q,X,Y on that line with Z at0.","Power relations give pq=xy=p²+15 and, at P,(p−x)(p−y)=−15. Combining yields q=(x+y)/2, so Q is the midpoint of chord XY. Since XP·PY=AP·PB=15 and XY=11, PQ²=(11/2)²−15=61/4; m+n=65."]}),
    "2020|II|1": reviewedEntry(2020,"II",1,231,
      {"zh-Hans":"质因数分解与有序对",ko:"소인수분해와 순서쌍",en:"Prime factorization and ordered pairs"},
      {"zh-Hans":["指数分解","正整数条件"],ko:["소인수 지수","양의 정수 조건"],en:["prime exponents","positive-integer constraints"]},
      {"zh-Hans":["20²⁰=2⁴⁰·5²⁰。若m=2ᵃ5ᵇ，则n由等式唯一确定；要求n为正整数等价于2a≤40、2b≤20。","a可取0至20共21值，b可取0至10共11值，故有序对数为21·11=231。"],ko:["20²⁰=2⁴⁰·5²⁰입니다. m=2ᵃ5ᵇ로 두면 n은 등식으로 유일하게 정해집니다. n이 양의 정수일 조건은2a≤40, 2b≤20입니다.","a는0~20의21개, b는0~10의11개이므로 순서쌍은21·11=231개입니다."],en:["Factor 20²⁰=2⁴⁰·5²⁰. Write m=2ᵃ5ᵇ; n is then uniquely determined. It is a positive integer exactly when 2a≤40 and 2b≤20.","There are 21 choices for a and 11 for b, giving21·11=231 ordered pairs."]}),
    "2020|II|2": reviewedEntry(2020,"II",2,171,
      {"zh-Hans":"几何概率与斜率",ko:"기하확률과 기울기",en:"Geometric probability and slope"},
      {"zh-Hans":["斜率不等式","区域分割","梯形面积"],ko:["기울기 부등식","영역 분할","사다리꼴 넓이"],en:["slope inequality","region split","trapezoid area"]},
      {"zh-Hans":["固定Q=(5/8,3/8)。斜率条件化为y≥x/2+1/16（x>5/8），而x<5/8时不等号反向。可行区域分成左右两个梯形。","右侧面积=(3/8)(5/8+7/16)/2=51/256；左侧面积=(5/8)(1/16+3/8)/2=35/256。概率43/128，分子分母和171。"],ko:["Q=(5/8,3/8)에서 직선 기울기 조건을 정리하면 x>5/8에서 y≥x/2+1/16이고, x<5/8에서는 부등호가 반대입니다. 유리한 영역은 좌우 사다리꼴입니다.","오른쪽 넓이는(3/8)(5/8+7/16)/2=51/256, 왼쪽은(5/8)(1/16+3/8)/2=35/256입니다. 확률은43/128이므로 합은171입니다."],en:["For Q=(5/8,3/8), the slope condition becomes y≥x/2+1/16 when x>5/8, with the inequality reversed when x<5/8. The favorable region is two trapezoids.","Their areas are (3/8)(5/8+7/16)/2=51/256 and (5/8)(1/16+3/8)/2=35/256. The probability is43/128, so the numerator-denominator sum is171."]}),
    "2020|II|3": reviewedEntry(2020,"II",3,103,
      {"zh-Hans":"对数与换底公式",ko:"로그와 밑 변환",en:"Logarithms and change of base"},
      {"zh-Hans":["换底公式","分式方程"],ko:["밑 변환","분수방정식"],en:["change of base","rational equation"]},
      {"zh-Hans":["换底后，等式两边分别为20log3/(xlog2)与2020log3/((x+3)log2)，约去公共对数因子得到20/x=2020/(x+3)。","交叉相乘得2000x=60，故x=3/100，m+n=103。"],ko:["밑을 바꾸면 양변은 각각20log3/(xlog2), 2020log3/((x+3)log2)입니다. 공통 로그 인자를 약분하면20/x=2020/(x+3)입니다.","교차 곱하여2000x=60, x=3/100이므로 m+n=103입니다."],en:["Change of base gives 20log3/(xlog2) and 2020log3/((x+3)log2). Cancel the common logarithmic factor to get20/x=2020/(x+3).","Cross-multiplication yields2000x=60, so x=3/100 and m+n=103."]}),
    "2020|II|4": reviewedEntry(2020,"II",4,108,
      {"zh-Hans":"坐标变换与旋转",ko:"좌표변환과 회전",en:"Coordinate transformations and rotation"},
      {"zh-Hans":["对应边方向","旋转中心","线性方程组"],ko:["대응변의 방향","회전 중심","연립방정식"],en:["directed corresponding sides","rotation center","linear system"]},
      {"zh-Hans":["AB=(0,12)变为A′B′=(12,0)，所以是顺时针90°旋转。设中心为(x,y)，旋转映射为(x₀,y₀)↦(y₀,−x₀)并绕中心平移。","A(0,0)映到(24,18)，给出x−y=24、x+y=18，解得中心(21,−3)。所求90+21−3=108。"],ko:["AB=(0,12)가 A′B′=(12,0)으로 바뀌므로 시계 방향90° 회전입니다. 중심을(x,y)라 하고 (u,v)↦(v,−u) 회전을 중심 기준으로 옮깁니다.","A(0,0)→A′(24,18)에서 x−y=24, x+y=18을 얻어 중심은(21,−3)입니다. 따라서90+21−3=108입니다."],en:["The vector AB=(0,12) maps to A′B′=(12,0), so the rotation is 90° clockwise. Let its center be(x,y); clockwise rotation sends a displacement(u,v) to(v,−u).","Mapping A(0,0) to A′(24,18) gives x−y=24 and x+y=18, so the center is(21,−3). Then90+21−3=108."]}),
    "2020|II|5": reviewedEntry(2020,"II",5,151,
      {"zh-Hans":"进制数位和与最小值",ko:"진법의 자릿수 합과 최솟값",en:"Digit sums in different bases"},
      {"zh-Hans":["八进制数位和","四进制最小表示","模运算"],ko:["8진수 자릿수 합","4진수 최소 표현","나머지"],en:["octal digit sum","least base-four representation","modular arithmetic"]},
      {"zh-Hans":["要使g(n)的十六进制出现A以上，最小g值为10。对应f(n)的八进制数位和为10的最小值是31=37₈。","四进制数位和31的最短最小表示是13333333333₄=2·4¹⁰−1。模1000计算得2·24²−1≡151。"],ko:["g(n)의 16진수에 A 이상 숫자가 나타나려면 최소 g(n)=10입니다. 8진수 자릿수 합이10인 최소 f(n)은31=37₈입니다.","4진수 자릿수 합이31인 가장 작은 수는13333333333₄=2·4¹⁰−1입니다. mod1000에서4⁵≡24이므로 나머지는2·24²−1≡151입니다."],en:["The least g(n) whose hexadecimal form uses a digit A or above is10. The least f(n) with octal digit sum10 is31=37₈.","The least base-four number with digit sum31 is13333333333₄=2·4¹⁰−1. Modulo1000, 4⁵≡24, so the remainder is2·24²−1≡151."]}),
    "2020|II|6": reviewedEntry(2020,"II",6,626,
      {"zh-Hans":"递归数列与周期",ko:"점화수열과 주기",en:"Recurrences and periodicity"},
      {"zh-Hans":["变量代换","递推化简","周期识别"],ko:["변수 치환","점화식 정리","주기"],en:["substitution","recurrence simplification","periodicity"]},
      {"zh-Hans":["令uₙ=5tₙ，则uₙ=(uₙ₋₁+1)/uₙ₋₂。设u₁=a=100、u₂=b=105，逐次化简得u₃=(b+1)/a、u₄=(a+b+1)/(ab)、u₅=(a+1)/b、u₆=a、u₇=b。","初始有序对重复，序列周期5。2020≡5(mod5)，所以t₂₀₂₀=u₅/5=101/525，p+q=626。"],ko:["uₙ=5tₙ로 치환하면 uₙ=(uₙ₋₁+1)/uₙ₋₂입니다. u₁=a=100, u₂=b=105로 두고 반복하면 u₃=(b+1)/a, u₄=(a+b+1)/(ab), u₅=(a+1)/b, u₆=a, u₇=b입니다.","초기 순서쌍이 반복되므로 주기는5입니다. 2020≡5(mod5)이므로 t₂₀₂₀=u₅/5=101/525이고 p+q=626입니다."],en:["Set uₙ=5tₙ; then uₙ=(uₙ₋₁+1)/uₙ₋₂. With u₁=a=100 and u₂=b=105, simplification gives u₃=(b+1)/a, u₄=(a+b+1)/(ab), u₅=(a+1)/b, u₆=a, u₇=b.","The initial ordered pair repeats, so the sequence has period5. Since 2020≡5 mod5, t₂₀₂₀=u₅/5=101/525 and p+q=626."]}),
    "2020|II|7": reviewedEntry(2020,"II",7,298,
      {"zh-Hans":"圆锥截面与最大球",ko:"원뿔 단면과 최대 구",en:"Cone cross-sections and a largest sphere"},
      {"zh-Hans":["轴截面","点到直线距离","对称性最优化"],ko:["축 단면","점과 직선 거리","대칭 최적화"],en:["axial cross-sections","point-to-line distance","symmetry and optimization"]},
      {"zh-Hans":["两轴交点设为原点。每个圆锥轴截面的斜边经过(5,0)、(−3,3)，即3u+8w=15。球心到各斜面距离必须至少为r。","两轴方向分别满足3uᵢ+8|uⱼ|+√73r≤15。相加得到2√73r≤30，故r≤15/√73；原点为球心可取等号，r²=225/73，和298。"],ko:["두 축의 교점을 원점으로 둡니다. 원뿔의 축 단면 빗변은(5,0),(−3,3)을 지나므로3u+8w=15입니다. 구의 중심에서 각 빗면까지 거리는 r 이상이어야 합니다.","두 축 방향 조건을 더하면2√73r≤30, 따라서 r≤15/√73입니다. 원점에 중심을 둔 구가 등호를 만족하므로 최대 r²=225/73이고 분자·분모 합은298입니다."],en:["Set the axes’ intersection at the origin. In each axial cross-section the slant side passes through(5,0) and(−3,3), so its line is3u+8w=15. The center must be at least r from each slant plane.","Adding the two directional constraints gives2√73r≤30, hence r≤15/√73. A sphere centered at the origin attains equality, so the maximum r² is225/73 and the numerator-denominator sum is298."]}),
    "2020|II|8": reviewedEntry(2020,"II",8,101,
      {"zh-Hans":"绝对值递归与零点和",ko:"절댓값 점화와 영점의 합",en:"Absolute-value recurrences and zero sums"},
      {"zh-Hans":["区间上的逆像","等差零点列","阈值比较"],ko:["구간별 역상","등차 영점","기준값 비교"],en:["interval preimages","arithmetic zero set","threshold comparison"]},
      {"zh-Hans":["递归零点条件为|x−n|属于fₙ₋₁的非负零点。归纳可得零点是从n−Tₙ₋₁到Tₙ每隔2取一个整数，其中Tₖ=k(k+1)/2；这些零点的和为Sₙ=n(1+n(n−1)/2)。","S₁₀₀=495100≤500000，而S₁₀₁=510151>500000，所以最小n=101。"],ko:["재귀식에서 fₙ(x)=0일 조건은 |x−n|이 fₙ₋₁의 비음수 영점이라는 것입니다. 귀납하면 영점은 n−Tₙ₋₁부터 Tₙ까지 2씩 증가하며, Tₖ=k(k+1)/2입니다. 영점 합은 Sₙ=n(1+n(n−1)/2)입니다.","S₁₀₀=495100≤500000, S₁₀₁=510151>500000이므로 최소 n은101입니다."],en:["The recurrence says fₙ(x)=0 exactly when |x−n| is a nonnegative zero of fₙ₋₁. Induction gives zeros every two integers from n−Tₙ₋₁ through Tₙ, where Tₖ=k(k+1)/2; their sum is Sₙ=n(1+n(n−1)/2).","S₁₀₀=495100≤500000 while S₁₀₁=510151>500000, so the least n is101."]}),
    "2020|II|9": reviewedEntry(2020,"II",9,90,
      {"zh-Hans":"受限排列与容斥",ko:"제한된 순열과 포함배제",en:"Restricted permutations and inclusion-exclusion"},
      {"zh-Hans":["禁相邻条件","相邻关系合并成块","容斥"],ko:["이웃 금지","연속 구간을 블록으로 묶기","포함배제"],en:["forbidden adjacencies","block contraction","inclusion-exclusion"]},
      {"zh-Hans":["按原座位编号1至6，要数不让任意相邻整数继续相邻的排列。对五个禁止关系作容斥；选中的关系形成r段连续块时，数法为2ʳ(6−k)!。","按k=0…5合计各交集数为720、1200、768、228、32、2。因此合法排列为720−1200+768−228+32−2=90。"],ko:["원래 좌석대로1~6으로 번호를 붙이고, 연속한 두 번호가 다시 이웃하지 않는 순열을 셉니다. 다섯 금지 조건에 포함배제를 적용합니다. 선택된 관계가 r개의 연속 블록을 만들면 교집합 수는2ʳ(6−k)!입니다.","k=0~5에서 교집합 수를 합산하면720,1200,768,228,32,2입니다. 따라서720−1200+768−228+32−2=90입니다."],en:["Label people 1 through6 by their original seats. Count permutations with no consecutive labels adjacent, using inclusion-exclusion on the five forbidden pairs. If selected pairs form r runs and k links, the intersection count is2ʳ(6−k)!.","For k=0,…,5 the totals are720,1200,768,228,32,2. Thus the count is720−1200+768−228+32−2=90."]}),
    "2020|II|10": reviewedEntry(2020,"II",10,239,
      {"zh-Hans":"立方和与同余",ko:"세제곱합과 합동식",en:"Cube sums and congruences"},
      {"zh-Hans":["平方公式","模n+5化简","候选回代"],ko:["제곱 공식","mod n+5 정리","후보 대입 검증"],en:["sum-of-cubes identity","reduction modulo n+5","candidate verification"]},
      {"zh-Hans":["令K=n(n+1)/2，则立方和为K²。模n+5可用n≡−5，得到2K≡20且4K²≡400。余数17要求n+5整除332并且大于17。","候选n为78、161、327；直接检验原式的余数，78与161成立，327是乘4后引入的伪解。所求和239。"],ko:["K=n(n+1)/2라 두면 세제곱합은 K²입니다. mod n+5에서 n≡−5이므로2K≡20, 4K²≡400입니다. 나머지가17이면 n+5는332의 약수이고17보다 커야 합니다.","후보 n은78,161,327입니다. 원래 나머지를 직접 확인하면78과161만 성립하고327은 양변에4를 곱해 생긴 가짜 해입니다. 합은239입니다."],en:["Let K=n(n+1)/2, so the sum of cubes is K². Modulo n+5, n≡−5 gives2K≡20 and4K²≡400. A remainder of17 forces n+5 to divide332 and exceed17.","The candidates are n=78,161,327. Checking the original remainder condition keeps78 and161; 327 is extraneous from multiplying by4. Their sum is239."]}),
    "2020|II|11": reviewedEntry(2020,"II",11,71,
      {"zh-Hans":"多项式根与韦达定理",ko:"다항식의 근과 근과 계수",en:"Polynomial roots and Vieta’s formulas"},
      {"zh-Hans":["共享根命名","根和关系","常数项关系"],ko:["공통근 지정","근의 합 관계","상수항 관계"],en:["labeling shared roots","root-sum relations","constant terms"]},
      {"zh-Hans":["把三组共享根记为a,b,c，则P+Q=2(x−a)(x−b)、P+R=2(x−a)(x−c)、Q+R=2(x−b)(x−c)。比较根和可得a=3/2；P+Q常数项−5给b=−5/3。","比较另外两式常数项：2ac=s−7，2bc=s+2。相减得c=−27/19，进而s=R(0)=52/19。分子分母和71。"],ko:["각 두 합식의 공통근을 a,b,c라 두면 P+Q=2(x−a)(x−b), P+R=2(x−a)(x−c), Q+R=2(x−b)(x−c)입니다. 근의 합 관계로 a=3/2이고 P+Q의 상수항−5에서 b=−5/3입니다.","나머지 두 식의 상수항은2ac=s−7, 2bc=s+2입니다. 빼면 c=−27/19이고 s=R(0)=52/19입니다. 분자와 분모의 합은71입니다."],en:["Name the three shared roots a,b,c. Then P+Q=2(x−a)(x−b), P+R=2(x−a)(x−c), and Q+R=2(x−b)(x−c). Root-sum relations give a=3/2; the constant term−5 of P+Q gives b=−5/3.","The other constant terms satisfy2ac=s−7 and2bc=s+2. Subtracting yields c=−27/19, then s=R(0)=52/19. The numerator-denominator sum is71."]}),
    "2020|II|12": reviewedEntry(2020,"II",12,248,
      {"zh-Hans":"坐标几何与行主序编号",ko:"좌표기하와 행 우선 번호",en:"Coordinate geometry and row-major indexing"},
      {"zh-Hans":["行列编号换算","直线穿过单位方格","奇数约束计数"],ko:["행·열 번호 변환","단위 정사각형 내부 통과","홀수 조건 세기"],en:["row-column indexing","line through a unit square","odd-parameter counting"]},
      {"zh-Hans":["把方格中心坐标化：编号200为(199.5,0.5)，编号2000为((1999 mod n)+0.5,m−0.5)；编号1099所在方格行列由1098除以n的商余数确定。","条件m=⌊1999/n⌋+1且m,n为大于1的奇数。将连心线在目标行上下边界的横坐标与该格列区间比较，筛得m=3、5、7、9时分别165、48、22、13组；总计248。"],ko:["각 칸 중심의 좌표로 바꿉니다. 200번 칸은(199.5,0.5), 2000번 칸은((1999 mod n)+0.5,m−0.5)이고 1099번 칸의 행과 열은1098을 n으로 나눈 몫·나머지로 구합니다.","m=⌊1999/n⌋+1이며 m,n은1보다 큰 홀수입니다. 두 중심을 잇는 직선이 목표 행의 위·아래 경계에서 갖는 x좌표가 해당 칸의 열 구간과 겹치는지 비교합니다. m=3,5,7,9에서 각각165,48,22,13쌍으로 총248개입니다."],en:["Use square-center coordinates: square200 is(199.5,0.5), square2000 is((1999 mod n)+0.5,m−0.5), and the row/column of square1099 come from quotient and remainder of1098 divided by n.","We need m=⌊1999/n⌋+1 with m,n odd and greater than1. Compare the line’s x-coordinates at the top and bottom of square1099’s row with that square’s column interval. The counts for m=3,5,7,9 are165,48,22,13, totaling248."]}),
    "2020|II|13": reviewedEntry(2020,"II",13,60,
      {"zh-Hans":"切线长度与内切圆面积",ko:"접선 길이와 내접원 넓이",en:"Tangent lengths and an incircle"},
      {"zh-Hans":["同点切선段","半外角","内切圆面积公式"],ko:["한 점에서의 접선 길이","반외각","내접원 넓이 공식"],en:["equal tangents","half-exterior angles","incircle area formula"]},
      {"zh-Hans":["设五顶点切线段长a,b,c,d,e。边长条件给a+b=5,b+c=6,c+d=6,d+e=6,e+a=7，解得(a,b,c,d,e)=(3,2,4,2,4)。","设内切圆半径r。r=4时两个长度4对应45°，两个长度2的半外角和与长度3的半外角互补，五个半外角合计180°，所以此r正确。半周长15，面积=rs=60。"],ko:["각 꼭짓점에서 접점까지 길이를 a,b,c,d,e라 두면 a+b=5,b+c=6,c+d=6,d+e=6,e+a=7입니다. 풀면(3,2,4,2,4)입니다.","내접반지름 r=4에서 길이4의 두 반외각은 각각45°입니다. 길이2인 두 각의 합은 길이3인 각과 여각이므로 다섯 반외각 합은180°가 됩니다. 반둘레는15, 넓이는 r·s=60입니다."],en:["Let the tangent lengths at the vertices be a,b,c,d,e. Side lengths give a+b=5, b+c=6, c+d=6, d+e=6, e+a=7, so they are(3,2,4,2,4).","For inradius r=4, the two length-4 vertices each contribute45° as half-exterior angles. The two length-2 contributions together are complementary to the length-3 contribution, so all five sum to180°. The semiperimeter is15; area=rs=60."]}),
    "2020|II|14": reviewedEntry(2020,"II",14,10,
      {"zh-Hans":"分数部分函数与组合计数",ko:"소수 부분 함수와 조합 계수",en:"Fractional-part functions and binomial counting"},
      {"zh-Hans":["区间上的单调双射","逆像计数","冰球杆恒等式"],ko:["구간별 단조 대응","역상 개수","하키스틱 항등식"],en:["monotone interval bijections","preimage counts","hockey-stick identity"]},
      {"zh-Hans":["在[k,k+1)上写x=k+t，则f(x)=(k+t)t严格递增并映到[0,k+1)。反推三层方程，目标值17的各逆像由整数链17≤n≤k≤j索引。","对0≤j≤2019，固定x所在区间[j,j+1)得到C(j−15,2)个解。求和为C(2005,3)=1,341,349,010，模1000余10。"],ko:["x=k+t로 두면 구간[k,k+1)에서 f(x)=(k+t)t는 엄격히 증가하며 [0,k+1)에 대응합니다. 세 번 역으로 추적하면 값17의 원상은 정수 사슬17≤n≤k≤j로 셉니다.","x가 속한 구간[j,j+1), 0≤j≤2019를 고정하면 해는 C(j−15,2)개입니다. 합은 하키스틱 항등식으로 C(2005,3)=1,341,349,010이고 mod1000 나머지는10입니다."],en:["Write x=k+t on [k,k+1). Then f(x)=(k+t)t increases strictly onto[0,k+1). Tracing the three inverse steps, preimages of17 are indexed by integer chains17≤n≤k≤j.","For x in[j,j+1), 0≤j≤2019, there are C(j−15,2) solutions. Summing by the hockey-stick identity gives C(2005,3)=1,341,349,010, which is10 modulo1000."]}),
    "2020|II|15": reviewedEntry(2020,"II",15,717,
      {"zh-Hans":"切线、圆内接四边形与余弦定理",ko:"접선·원주사각형과 코사인 법칙",en:"Tangents, cyclic quadrilaterals, and the law of cosines"},
      {"zh-Hans":["切线弦定理","正弦定理","两次余弦定理相减"],ko:["접선과 현 정리","사인 법칙","코사인 법칙 비교"],en:["tangent-chord theorem","law of sines","paired cosine-law equations"]},
      {"zh-Hans":["切线弦定理及等腰TBC给cosA=11/16、256sin²A=135，且TX=16sinC、TY=16sinB。令S=TX²+TY²、D=XY²。","△ABC的余弦定理用正弦定理改写为S−2TX·TYcosA=135。AXTY为圆内接四边形，△XTY余弦定理给D=S+2TX·TYcosA，故D=2S−135。与S+D=1143联立得D=717。"],ko:["접선과 현 정리, 이등변삼각형 TBC에서 cosA=11/16, 256sin²A=135이며 TX=16sinC, TY=16sinB입니다. S=TX²+TY², D=XY²로 둡니다.","△ABC의 코사인 법칙을 사인 법칙으로 바꾸면 S−2TX·TYcosA=135입니다. AXTY는 원주 사각형이고 △XTY의 코사인 법칙은 D=S+2TX·TYcosA를 줍니다. 따라서 D=2S−135이고 S+D=1143과 연립하면 D=717입니다."],en:["The tangent-chord theorem and isosceles triangle TBC give cosA=11/16, 256sin²A=135, and TX=16sinC, TY=16sinB. Let S=TX²+TY² and D=XY².","Rewrite the law of cosines in ABC using the sine rule to get S−2TX·TYcosA=135. Since A,X,T,Y are cyclic, the cosine rule in XTY gives D=S+2TX·TYcosA. Thus D=2S−135; with S+D=1143, solve D=717."]}),
    "2020|I|1": reviewedEntry(2020,"I",1,547,
      {"zh-Hans":"等腰三角形与角追踪",ko:"이등변삼각형과 각 추적",en:"Isosceles triangles and angle chasing"},
      {"zh-Hans":["等腰三角形底角","外角定理","三角形内角和"],ko:["이등변삼각형의 밑각","외각 정리","삼각형 내각의 합"],en:["base angles","exterior-angle theorem","triangle angle sum"]},
      {"zh-Hans":["令∠BAC=α。AE=ED使∠ADE=α，故∠DEB=2α；ED=DB又给出∠EDB=180°−4α。沿直线AC在D点相加可得∠BDC=3α。","DB=BC，所以∠BCD=3α；AB=AC也使∠ABC=3α。于是7α=180°，所求角为540/7度，分子分母和为547。"],ko:["∠BAC=α라 둡니다. AE=ED이므로 ∠ADE=α이고 외각 정리로 ∠DEB=2α입니다. ED=DB에서 ∠EDB=180°−4α입니다. D에서 직선 AC 위 각을 더하면 ∠BDC=3α입니다.","DB=BC이므로 ∠BCD=3α이고 AB=AC이므로 ∠ABC=3α입니다. 따라서 7α=180°, 구하는 각은 540/7도이며 분자와 분모의 합은547입니다."],en:["Set ∠BAC=α. Since AE=ED, ∠ADE=α and the exterior angle gives ∠DEB=2α. From ED=DB, ∠EDB=180°−4α. The straight angle at D then gives ∠BDC=3α.","Now DB=BC gives ∠BCD=3α, and AB=AC gives ∠ABC=3α. Thus 7α=180°, so the requested angle is 540/7 degrees and the numerator-denominator sum is547."]}),
    "2020|I|2": reviewedEntry(2020,"I",2,17,
      {"zh-Hans":"对数与等比数列",ko:"로그와 등비수열",en:"Logarithms and geometric sequences"},
      {"zh-Hans":["换底公式","等比中项","公比符号"],ko:["밑 변환","등비중항","공비의 부호"],en:["change of base","geometric mean","sign of the ratio"]},
      {"zh-Hans":["令t=log₂x，则三项依次是(1+t)/3、t/2、t。等比数列要求(t/2)²=t(1+t)/3。","t=0会使公比无定义，故除以t得3t=4+4t，t=−4。于是x=1/16，三项为−1、−2、−4，公比为正2；m+n=17。"],ko:["t=log₂x라 두면 세 항은 (1+t)/3, t/2, t입니다. 등비중항 조건은 (t/2)²=t(1+t)/3입니다.","t=0이면 양의 공비가 정해지지 않으므로 제외합니다. 나누어 정리하면3t=4+4t에서 t=−4입니다. x=1/16이고 세 항은 −1,−2,−4로 공비가 양수 2입니다. m+n=17입니다."],en:["Let t=log₂x. The terms become (1+t)/3, t/2, and t. The geometric-mean condition is (t/2)²=t(1+t)/3.","The case t=0 has no defined positive ratio. Dividing by t gives 3t=4+4t, so t=−4 and x=1/16. The terms are −1,−2,−4 with positive ratio 2; m+n=17."]}),
    "2020|I|3": reviewedEntry(2020,"I",3,621,
      {"zh-Hans":"进制与数字",ko:"진법과 자릿값",en:"Bases and place value"},
      {"zh-Hans":["进制展开","数字范围","最小值筛选"],ko:["진법 전개","숫자 범위","최솟값 탐색"],en:["base expansion","digit bounds","least-value search"]},
      {"zh-Hans":["把两种表示转成十进制：121a+11b+c=512+64b+8c+a，故120a=512+53b+7c。所有数字不超过7，且a≥1。","右边至少512，先试可能最小的a=5，得53b+7c=88。唯一可行是b=1,c=5，于是N=121·5+11+5=621；它的两种表示满足条件。"],ko:["두 진법 표현을 십진수로 바꾸면 121a+11b+c=512+64b+8c+a, 즉120a=512+53b+7c입니다. 모든 자릿값은7 이하이고 a≥1입니다.","우변이 최소512이므로 a≥5입니다. 가장 작은 a=5를 대입하면53b+7c=88이고 가능한 값은 b=1,c=5뿐입니다. N=121·5+11+5=621이며 두 진법 표현이 조건을 만족합니다."],en:["Convert both representations to base ten: 121a+11b+c=512+64b+8c+a, so 120a=512+53b+7c. Each digit is at most7 and a≥1.","The right side is at least512, so a≥5. Test the least possible a=5: then 53b+7c=88, whose only digit solution is b=1,c=5. Thus N=121·5+11+5=621, and both base representations check."]}),
    "2020|I|4": reviewedEntry(2020,"I",4,93,
      {"zh-Hans":"整除与数字和",ko:"배수와 자릿수 합",en:"Divisibility and digit sums"},
      {"zh-Hans":["末四位表示","因数枚举","数字和"],ko:["끝 네 자리 표현","약수 열거","자릿수 합"],en:["last-four-digit form","divisor enumeration","digit sums"]},
      {"zh-Hans":["写N=10000k+2020。题设的删尾数条件等价于k|2020，故k取2020的12个正因数。","每个N的数字和是k的数字和再加4。12个因数的数字和合计45，因此总和45+12·4=93。"],ko:["N=10000k+2020으로 둡니다. 뒷부분을 지운 수 k가 N을 나누는 조건은 k|2020과 같으므로 k는2020의 양의 약수12개입니다.","각 N의 자릿수 합은 k의 자릿수 합에4를 더한 값입니다. 12개 약수의 자릿수 합은45이므로 전체 합은45+12·4=93입니다."],en:["Write N=10000k+2020. The condition that the truncated number k divides N is equivalent to k|2020, giving 12 positive choices for k.","Each number contributes the digit sum of k plus4. The digit sums of the 12 divisors add to45, so the requested total is45+12·4=93."]}),
    "2020|I|5": reviewedEntry(2020,"I",5,52,
      {"zh-Hans":"排列与单调子序列",ko:"순열과 단조 부분수열",en:"Permutations and monotone subsequences"},
      {"zh-Hans":["删去一个元素","相邻交换","对称计数"],ko:["원소 하나 삭제","인접 교환","대칭 계수"],en:["delete one element","adjacent swaps","symmetry counting"]},
      {"zh-Hans":["先数删去一张后递增的排列：选被删卡片并插回其余五张的六个空隙，共36种构造。完全递增排列被重复6次，五种相邻交换排列各重复2次，其余各一次，得到26种。","递减情形由反序对称也有26种。两类不能重叠，因为六张中无法同时留下长度5的升序和降序子列。总数52。"],ko:["한 장을 빼면 오름차순이 되는 배열을 셉니다. 빠질 카드6가지와 나머지 다섯 장 사이 삽입 위치6가지를 고르면36가지 생성입니다. 완전 오름차순은6번 중복, 인접한 두 장만 바꾼 배열은 각각2번 중복이므로 서로 다른 배열은26개입니다.","내림차순도 대칭성으로26개입니다. 6장에서는 길이5의 오름차순과 내림차순 부분수열을 동시에 가질 수 없으므로 합은52입니다."],en:["Count arrangements that become increasing after one deletion. Choose the deleted card and one of six insertion gaps among the other five: 36 constructions. The sorted row is repeated six times and each of five adjacent swaps twice, leaving 26 distinct rows.","Reversal symmetry gives 26 decreasing cases. The two classes cannot overlap: six cards cannot contain both increasing and decreasing subsequences of length five. Total:52."]}),
    "2020|I|6": reviewedEntry(2020,"I",6,173,
      {"zh-Hans":"球体与勾股定理",ko:"구와 피타고라스 정리",en:"Spheres and the Pythagorean theorem"},
      {"zh-Hans":["球心到平面距离","空间距离","根式消元"],ko:["구 중심과 평면 거리","공간 거리","무리식 제거"],en:["sphere-center height","spatial distance","radical elimination"]},
      {"zh-Hans":["设球半径为r。球置于半径a的圆孔时，球心距板面√(r²−a²)。两球心水平相距7、竖直高度差为√(r²−1)−√(r²−4)，相切使球心距为2r。","平方距离得49+(√(r²−1)−√(r²−4))²=4r²。展开并整理为√((r²−1)(r²−4))=22−r²；再平方得39r²=480，r²=160/13，分子分母和173。"],ko:["구의 반지름을 r이라 둡니다. 반지름 a인 구멍에 놓인 구의 중심은 판에서 √(r²−a²)만큼 떨어집니다. 두 중심의 수평 거리는7, 높이 차는√(r²−1)−√(r²−4)이고 서로 접하므로 중심 거리는2r입니다.","49+(√(r²−1)−√(r²−4))²=4r²입니다. 전개하면 √((r²−1)(r²−4))=22−r²이고, 다시 제곱해39r²=480을 얻습니다. r²=160/13, 답은160+13=173입니다."],en:["Let the sphere radius be r. A sphere resting in a hole of radius a has its center √(r²−a²) from the board. The centers are horizontally 7 apart and vertically differ by √(r²−1)−√(r²−4); tangency makes their distance 2r.","Thus 49+(√(r²−1)−√(r²−4))²=4r². Simplifying gives √((r²−1)(r²−4))=22−r²; squaring yields39r²=480. Hence r²=160/13 and the numerator-denominator sum is173."]}),
    "2020|I|7": reviewedEntry(2020,"I",7,81,
      {"zh-Hans":"组合计数与质因数",ko:"조합론과 소인수",en:"Combinatorics and prime factors"},
      {"zh-Hans":["范德蒙德恒等式","二项式系数","质因수分解"],ko:["반데르몬드 항등식","이항계수","소인수분해"],en:["Vandermonde identity","binomial coefficient","prime factorization"]},
      {"zh-Hans":["选k名男性和k+1名女性的总数为Σ C(11,k)C(12,k+1)=Σ C(11,k)C(12,11−k)=C(23,11)，由范德蒙德恒等式得出。","C(23,11)的质因数分解为2·7·13·17·19·23。相加得81。"],ko:["남성 k명과 여성 k+1명을 고르는 수를 합하면 Σ C(11,k)C(12,k+1)=Σ C(11,k)C(12,11−k)=C(23,11)입니다. 반데르몬드 항등식을 썼습니다.","C(23,11)의 소인수는2,7,13,17,19,23이고 그 합은81입니다."],en:["Choosing k men and k+1 women gives Σ C(11,k)C(12,k+1)=Σ C(11,k)C(12,11−k)=C(23,11) by Vandermonde’s identity.","The prime factorization of C(23,11) is2·7·13·17·19·23. Their sum is81."]}),
    "2020|I|8": reviewedEntry(2020,"I",8,103,
      {"zh-Hans":"复数与无穷等比级数",ko:"복소수와 무한등비급수",en:"Complex numbers and an infinite geometric series"},
      {"zh-Hans":["方向旋转","收敛级数","复数模长"],ko:["방향 회전","수렴하는 급수","복소수의 절댓값"],en:["rotating direction","convergent series","complex modulus"]},
      {"zh-Hans":["把每日位移表示为复数。首项为5，之后每步乘z=(1/2)e^(iπ/3)，故极限位置P=5/(1−z)。","z=(1+i√3)/4，所以|1−z|²=3/4。于是OP²=25/(3/4)=100/3，最简分数分子分母和103。"],ko:["매일 이동을 복소수로 나타냅니다. 첫 이동은5이고 다음 날부터는 z=(1/2)e^(iπ/3)을 곱하므로 극한 위치 P=5/(1−z)입니다.","z=(1+i√3)/4여서 |1−z|²=3/4입니다. 따라서 OP²=25/(3/4)=100/3이고 기약분수의 분자와 분모 합은103입니다."],en:["Represent each daily displacement as a complex number. The first is5 and each later step multiplies by z=(1/2)e^(iπ/3), so the limiting point is P=5/(1−z).","Since z=(1+i√3)/4, |1−z|²=3/4. Therefore OP²=25/(3/4)=100/3, whose numerator and denominator sum is103."]}),
    "2020|I|9": reviewedEntry(2020,"I",9,77,
      {"zh-Hans":"因数上的偏序概率",ko:"약수의 부분순서 확률",en:"A divisibility-order probability"},
      {"zh-Hans":["指数表示因数","独立计数","重组合"],ko:["지수로 약수 표현","독립 계수","중복조합"],en:["exponent representation","independent counting","multisets"]},
      {"zh-Hans":["20⁹=2¹⁸·5⁹。随机因数对应独立均匀选取x∈[0,18]、y∈[0,9]。三因数构成整除链，当且仅当两组指数各自非递减。","从19个整数中选非递减三元组有C(21,3)种；从10个中有C(12,3)种。概率为[C(21,3)/19³][C(12,3)/10³]=77/1805，因此m=77。"],ko:["20⁹=2¹⁸·5⁹입니다. 약수를 하나 뽑는 것은 x∈[0,18], y∈[0,9]를 독립적으로 균등 선택하는 것과 같습니다. 세 약수가 차례로 나누어떨어지려면 두 지수열이 각각 비감소해야 합니다.","19개 값에서 비감소하는 세 지수를 고르는 수는 C(21,3), 10개 값에서는 C(12,3)입니다. 확률은 [C(21,3)/19³][C(12,3)/10³]=77/1805이므로 m=77입니다."],en:["Since 20⁹=2¹⁸·5⁹, a random divisor corresponds to independently uniform exponents x∈[0,18] and y∈[0,9]. Three divisors form a divisibility chain exactly when each exponent sequence is nondecreasing.","There are C(21,3) nondecreasing triples from 19 choices and C(12,3) from 10. The probability is [C(21,3)/19³][C(12,3)/10³]=77/1805, so m=77."]}),
    "2020|I|10": reviewedEntry(2020,"I",10,407,
      {"zh-Hans":"整除性与质数指数",ko:"배수 관계와 소수 지수",en:"Divisibility and prime valuations"},
      {"zh-Hans":["质因数约束","指数比较","最小候选排除"],ko:["소인수 조건","지수 비교","최솟값 후보 검증"],en:["prime-factor constraints","valuation comparison","least-candidate check"]},
      {"zh-Hans":["若p|n，则由nⁿ|mᵐ可知p|m，故p|m+n。因m+n与210互质，n的质因数只能≥11。又n∤m，存在p使vₚ(n)=a>vₚ(m)=b；指数条件bm≥an，推出m≥(a/b)n。","最小可能n是11²=121，且m至少242并为11的倍数但不为121倍数。检查小于286的候选，首个满足互素条件且指数足够的是m=286；故m+n=407。"],ko:["p|n이면 nⁿ|mᵐ에서 p|m이고 따라서 p|m+n입니다. m+n은210과 서로소이므로 n의 소인수는 모두11 이상입니다. 또한 n∤m이므로 어떤 p에 대해 vₚ(n)=a>b=vₚ(m)이며 지수 비교로 bm≥an, 즉 m≥(a/b)n입니다.","가능한 최소 n은11²=121입니다. 이때 m은242 이상인 11의 배수이되121의 배수는 아닙니다. 286보다 작은 후보를 확인하면 조건을 모두 만족하는 첫 m은286입니다. 따라서 m+n=407입니다."],en:["If p|n, then nⁿ|mᵐ forces p|m, hence p|m+n. Since m+n is coprime to210, every prime factor of n is at least11. Also n∤m, so for some p, vₚ(n)=a>b=vₚ(m); comparing exponents gives bm≥an, or m≥(a/b)n.","The least possible n is11²=121. Then m is at least242, divisible by11 but not121. Checking smaller eligible multiples, the first meeting coprimality and exponent requirements is m=286. Thus m+n=407."]}),
    "2020|I|11": reviewedEntry(2020,"I",11,510,
      {"zh-Hans":"二次多项式与韦达定理",ko:"이차다항식과 근과 계수",en:"Quadratics and Vieta’s formulas"},
      {"zh-Hans":["复合函数取根","相同与不同根分类","整数范围计数"],ko:["합성식의 근","중근과 서로 다른 근 분류","정수 범위 세기"],en:["roots under composition","equal/distinct cases","integer-range counting"]},
      {"zh-Hans":["令u=f(2)=4+2a+b、v=f(4)=16+4a+b。若u=v，则a=−6，此时任意b,c均可选d使u成为g的根，贡献21²=441组。","若u≠v，则u,v是g的两根，故c=−(u+v)=−(20+6a+2b)。条件等价于−15≤3a+b≤−5。逐个固定a计数并排除a=−6重复情形，得另69组，总数510。"],ko:["u=f(2)=4+2a+b, v=f(4)=16+4a+b라 둡니다. u=v일 조건은 a=−6입니다. 이때 u는 중근이 될 수 있어 b,c 각각21가지, 총441가지입니다.","u≠v이면 u,v가 g의 두 근이므로 c=−(u+v)=−(20+6a+2b)입니다. |c|≤10은 −15≤3a+b≤−5와 같습니다. a별로 가능한 정수 b를 세어 a=−6 경우를 제외하면69가지, 합계510입니다."],en:["Set u=f(2)=4+2a+b and v=f(4)=16+4a+b. Equality occurs exactly when a=−6. Then u may be a repeated root of g, and each of 21 choices for b,c works: 441 triples.","If u≠v, they are the two roots of g, so c=−(u+v)=−(20+6a+2b). The bound |c|≤10 becomes −15≤3a+b≤−5. Counting integer b for each a, excluding the a=−6 case already counted, gives69 more; total510."]}),
    "2020|I|12": reviewedEntry(2020,"I",12,270,
      {"zh-Hans":"整除链与因数个数",ko:"배수 사슬과 약수 개수",en:"Divisibility chains and divisor counts"},
      {"zh-Hans":["质因数指数","非递减三元组","约数函数"],ko:["소인수 지수","비감소 세 수열","약수 함수"],en:["prime exponents","nondecreasing triples","divisor function"]},
      {"zh-Hans":["149−2=147=3·7²。提幂引理给v₃(149ⁿ−2ⁿ)=1+v₃(n)、v₇(...)=2+v₇(n)，所以必须含3²和7⁵。","模5先要求4|n；且v₅(149⁴−2⁴)=1，再由提幂引理得5⁴|n/4。故最小n=2²·3²·5⁴·7⁵，约数个数=(2+1)(2+1)(4+1)(5+1)=270。"],ko:["149−2=147=3·7²입니다. LTE로 v₃(149ⁿ−2ⁿ)=1+v₃(n), v₇(...)=2+v₇(n)이므로 n은3²와7⁵로 나누어져야 합니다.","mod5 조건은 먼저4|n을 요구합니다. v₅(149⁴−2⁴)=1이므로 LTE에서5⁴|n/4입니다. 따라서 최소 n=2²·3²·5⁴·7⁵이고 약수 개수는(2+1)(2+1)(4+1)(5+1)=270입니다."],en:["Since 149−2=147=3·7², LTE gives v₃(149ⁿ−2ⁿ)=1+v₃(n) and v₇(...)=2+v₇(n). Thus n must contain 3² and 7⁵.","Modulo 5 first requires 4|n. Since v₅(149⁴−2⁴)=1, LTE then forces 5⁴|n/4. The least n is 2²·3²·5⁴·7⁵, whose divisor count is (2+1)(2+1)(4+1)(5+1)=270."]}),
    "2020|I|13": reviewedEntry(2020,"I",13,36,
      {"zh-Hans":"角平分线与面积",ko:"각의 이등분선과 넓이",en:"Angle bisectors and area"},
      {"zh-Hans":["角平分线定理","弦과 원주각","半角正切"],ko:["각의 이등분선 정리","수직이등분선","반각 탄젠트"],en:["angle-bisector theorem","perpendicular bisector","half-angle tangent"]},
      {"zh-Hans":["角平分线给BD:DC=4:6=2:3，所以BD=2、DC=3。角平分线长满足AD²=AB·AC−BD·DC=18，故AM²=9/2。垂直平分线与B、C角平分线的交点分别落在相应圆弧中点，得到∠EAD=B/2、∠FAD=C/2。","因此[AEF]=(AM²/2)(tan(B/2)+tan(C/2))。余弦定理给cosB=1/8、cosC=3/4，半角正切和为10√7/21，面积=15√7/14，故m+n+p=36。"],ko:["각의 이등분선 정리로 BD:DC=4:6=2:3이므로 BD=2, DC=3입니다. AD²=AB·AC−BD·DC=18이고 AM²=9/2입니다. AD의 수직이등분선과 B,C의 각 이등분선 교점 성질에서 ∠EAD=B/2, ∠FAD=C/2입니다.","따라서 [AEF]=(AM²/2)(tan(B/2)+tan(C/2))입니다. 코사인 법칙에서 cosB=1/8, cosC=3/4이고 반각 탄젠트 합은10√7/21입니다. 넓이는15√7/14, m+n+p=36입니다."],en:["The angle-bisector theorem gives BD:DC=4:6=2:3, so BD=2 and DC=3. The angle-bisector length identity yields AD²=AB·AC−BD·DC=18, hence AM²=9/2. The perpendicular bisector intersections are arc midpoints, giving ∠EAD=B/2 and ∠FAD=C/2.","Thus [AEF]=(AM²/2)(tan(B/2)+tan(C/2)). The law of cosines gives cosB=1/8 and cosC=3/4; the half-angle tangent sum is10√7/21. The area is15√7/14, so m+n+p=36."]}),
    "2020|I|14": reviewedEntry(2020,"I",14,85,
      {"zh-Hans":"二次复合与根集",ko:"이차함수 합성과 근의 집합",en:"Quadratic composition and root sets"},
      {"zh-Hans":["复合方程分解","根集原像","韦达定理"],ko:["합성방정식 분해","근 집합의 원상","근과 계수 관계"],en:["factoring a composition","preimages of root sets","Vieta’s formulas"]},
      {"zh-Hans":["写P(x)=x²+px+q。方程P(P(x))=0的四个解分成方程P(x)=r₁、P(x)=r₂两组，每组两根之和均为−p。","若3、4在同组，则a+b=7，平方为49，可构造满足条件的P。若在不同组，令两组和同为s，则P(3)、P(4)是P的两根。根和与根积联立得s=1/2，于是a+b=−6，平方为36。总和85。"],ko:["P(x)=x²+px+q로 둡니다. P(P(x))=0의 네 근은 P(x)=r₁, P(x)=r₂인 두 쌍으로 나뉘며, 각 쌍의 근의 합은−p입니다.","3과4가 같은 쌍이면 a+b=7이고 제곱은49이며 실제 조건을 만족하는 P가 있습니다. 다른 쌍이면 각 쌍의 합을 s라 둘 수 있습니다. P(3),P(4)가 P의 두 근이므로 근의 합·곱을 연립하면 s=1/2, a+b=−6이고 제곱은36입니다. 가능한 값의 합은85입니다."],en:["Write P(x)=x²+px+q. The four roots of P(P(x))=0 split into the two pairs solving P(x)=r₁ and P(x)=r₂; each pair sums to−p.","If 3 and4 lie in one pair, then a+b=7 and its square is49; such a polynomial exists. If they lie in different pairs, let each pair sum be s. Then P(3),P(4) are the two roots of P; Vieta’s sum and product give s=1/2, so a+b=−6 and its square is36. The sum is85."]}),
    "2020|I|15": reviewedEntry(2020,"I",15,58,
      {"zh-Hans":"垂心与圆的反射",ko:"수심과 원의 반사",en:"Orthocenters and reflected circles"},
      {"zh-Hans":["向量表示垂心","反射圆心","弦长与面积"],ko:["수심의 벡터 표현","반사한 원의 중심","현 길이와 넓이"],en:["vector formula for the orthocenter","reflected circumcenter","chord length and area"]},
      {"zh-Hans":["以外心O为原点，H=A+B+C。△HBC的外接圆是原圆关于BC的反射，圆心为B+C=H−A，因此切线弦XY垂直OA。取A=(0,R)、弦XY为水平线；HX=2、HY=6给弦半长4及H横坐标绝对值2，HA=3给R−h=√5。","由R²−h²=16解得R=21/(2√5)。再由B+C=H−A得BC=2√(99/5)，A到BC距离为5，三角形面积=3√55，故m+n=58。"],ko:["외심을 원점으로 두면 H=A+B+C입니다. △HBC의 외접원은 원래 원을 BC에 대해 반사한 것이고 중심은 B+C=H−A입니다. 접선 현 XY는 OA에 수직입니다. A=(0,R), XY를 수평선 y=h로 두면 HX=2, HY=6에서 현 반길이는4, H의 가로 좌표 절댓값은2이고 HA=3에서 R−h=√5입니다.","R²−h²=16과 R−h=√5를 풀면 R=21/(2√5)입니다. B+C=H−A에서 BC=2√(99/5), A에서 BC까지 거리는5입니다. 넓이는3√55이므로 m+n=58입니다."],en:["Take the circumcenter O as origin, so H=A+B+C. The circumcircle of HBC is the reflection of the original circle across BC, centered at B+C=H−A; its tangent chord XY is perpendicular to OA. Set A=(0,R) and XY horizontal at height h. HX=2, HY=6 give half-chord4 and |x_H|=2; HA=3 gives R−h=√5.","Solving R²−h²=16 yields R=21/(2√5). From B+C=H−A, BC=2√(99/5), and the altitude from A to BC is5. Thus the area is3√55 and m+n=58."]}),
    "2021|II|1": reviewedEntry(2021,"II",1,550,
      {"zh-Hans":"回文数与平均值",ko:"회문수와 평균",en:"Palindromes and averages"},
      {"zh-Hans":["位值表示", "线性期望"],ko:["자릿값 표현", "선형성"],en:["place-value form", "linearity of averages"]},
      {"zh-Hans":["三位回文数都可写作101a+10b，其中a取1至9，b取0至9。每个数位组合恰好出现一次，两个数位独立均匀取值。","平均数按线性性计算为101·(1+9)/2+10·(0+9)/2=505+45=550。"],ko:["세 자리 회문수는101a+10b로 쓸 수 있습니다. a는1~9, b는0~9이고 각 조합이 한 번씩 나타나므로 두 자릿값은 독립적으로 균등합니다.","평균은 선형성에 따라101·5+10·4.5=505+45=550입니다."],en:["Every three-digit palindrome has form 101a+10b, where a ranges from 1 to 9 and b from 0 to 9. Each pair occurs once, so the digits vary independently.","By linearity, the mean is 101·5+10·4.5=505+45=550."]}),
    "2021|II|2": reviewedEntry(2021,"II",2,336,
      {"zh-Hans":"等边三角形与面积比",ko:"정삼각형과 넓이비",en:"Equilateral triangles and area ratios"},
      {"zh-Hans":["平行线截取", "等腰三角形顶角", "面积关系"],ko:["평행선과 닮음", "이등변삼각형 꼭짓각", "넓이 관계"],en:["parallel-line similarity", "apex angle of an isosceles triangle", "area ratios"]},
      {"zh-Hans":["设s=AF。因EF∥BC，AEF为边长s的等边三角形，故两平行线间距BD=h=√3(840−s)/2。△BED的底为h，点E到BD的距离为h/√3，所以面积为h²/(2√3)。","∠AFG=120°，等腰条件只能使FA=FG=s，故△AFG面积为√3s²/4。面积比给(3/2)(s/h)²=8/9，即s/h=4/(3√3)。代入h后得s=(2/3)(840−s)，解得AF=336。"],ko:["s=AF라 둡니다. EF∥BC이므로 AEF는 변이 s인 정삼각형입니다. 두 평행선 사이 거리 BD=h=√3(840−s)/2입니다. △BED에서 밑변은 h이고 E에서 BD까지 거리는 h/√3이므로 넓이는h²/(2√3)입니다.","∠AFG=120°이고 이등변 조건상 FA=FG=s가 꼭짓변입니다. △AFG의 넓이는√3s²/4입니다. 넓이비로 (3/2)(s/h)²=8/9, 즉 s/h=4/(3√3)입니다. h식에 넣으면 s=(2/3)(840−s)이므로 AF=336입니다."],en:["Let s=AF. Since EF is parallel to BC, AEF is equilateral with side s. The gap h=BD between the parallels is √3(840−s)/2. In BED, base BD is h and E’s perpendicular distance to BD is h/√3, so its area is h²/(2√3).","Angle AFG is 120°, so in the isosceles triangle the equal sides are FA=FG=s. Its area is √3s²/4. The area ratio gives (3/2)(s/h)²=8/9, hence s/h=4/(3√3). Substituting h yields s=(2/3)(840−s), so AF=336."]}),
    "2021|II|3": reviewedEntry(2021,"II",3,80,
      {"zh-Hans":"模运算与排列",ko:"나머지와 순열",en:"Modular arithmetic and permutations"},
      {"zh-Hans":["模3消项", "余数分类", "位置安排"],ko:["mod 3 소거", "나머지 분류", "자리 배치"],en:["modulo-3 vanishing", "residue classes", "position assignments"]},
      {"zh-Hans":["模3计算，含数字3的三项乘积都为0。若3位于位置i，仅避开i的两个循环三项乘积留下，和为xᵢ₊₂xᵢ₊₃(xᵢ₊₁+xᵢ₊₄)。前面的因子非零模3，所以两项括号中的数必须一项≡1、一项≡2。","数字3有5个位置；位置i+1与i+4从{1,4}和{2,5}各取一个，有2·2·2种有序安排；余下两数在中间位置互换有2种。总数5·8·2=80。"],ko:["mod 3으로 보면 숫자3이 포함된 세 곱은 모두0입니다. 3이 i번째에 있으면 이를 피하는 두 순환 곱만 남아 합은 xᵢ₊₂xᵢ₊₃(xᵢ₊₁+xᵢ₊₄)입니다. 앞의 곱은 mod3에서 0이 아니므로 괄호의 두 수는 나머지1,2에서 하나씩 와야 합니다.","3의 자리는5가지, i+1과 i+4에는 {1,4}와 {2,5}에서 하나씩 놓는 방법은2·2·2가지입니다. 남은 두 수를 나머지 자리에 놓는 방법은2가지이므로5·8·2=80입니다."],en:["Work modulo 3. Every product containing 3 vanishes. If 3 is at position i, only the two cyclic triple-products avoiding i remain; their sum is xᵢ₊₂xᵢ₊₃(xᵢ₊₁+xᵢ₊₄). The first factor is nonzero mod 3, so the two values in parentheses must come from opposite nonzero residue classes.","There are 5 choices for the position of 3. Positions i+1 and i+4 take one of {1,4} and one of {2,5}, in 2·2·2 ordered ways; the remaining values can switch places in 2 ways. The count is 5·8·2=80."]}),
    "2021|II|4": reviewedEntry(2021,"II",4,330,
      {"zh-Hans":"韦达定理与实根条件",ko:"근과 계수의 관계와 실수 조건",en:"Vieta’s formulas and real-root constraints"},
      {"zh-Hans":["共轭复根", "根和", "两两乘积和"],ko:["켤레복소근", "근의 합", "두 근씩 곱한 합"],en:["conjugate roots", "sum of roots", "pairwise-product sum"]},
      {"zh-Hans":["两个实系数三次式共有非实根10+√(ni)及其共轭，并分别有实根−20、−21。第一个多项式没有x²项，根和为0，故−20+2m=0，m=10。","第二个没有x项，两两根积之和为0：(m²+n)−21(2m)=0。代入m=10得n=320，因此m+n=330。"],ko:["두 실계수 삼차식이 공통으로 갖는 비실근은 m+√n i와 켤레근입니다. 각 식의 나머지 실근은 각각−20,−21입니다. 첫 식에는 x²항이 없으므로 근의 합이0이고 −20+2m=0에서 m=10입니다.","둘째 식에는 x항이 없으므로 두 근씩 곱한 합이0입니다. m²+n−21(2m)=0에 m=10을 넣으면 n=320, 따라서 m+n=330입니다."],en:["The shared nonreal roots are m+√n i and its conjugate; the other roots are −20 and −21 respectively. The first cubic has no x² term, so its roots sum to zero: −20+2m=0, giving m=10.","The second cubic has no x term, so its pairwise root products sum to zero: m²+n−21(2m)=0. With m=10, n=320 and m+n=330."]}),
    "2021|II|5": reviewedEntry(2021,"II",5,736,
      {"zh-Hans":"三角形面积与钝角",ko:"삼각형 넓이와 둔각",en:"Triangle area and obtuse angles"},
      {"zh-Hans":["夹角参数化", "余弦定理", "边界分析"],ko:["끼인각 매개화", "코사인 법칙", "경계 분석"],en:["included-angle parameterization", "law of cosines", "boundary analysis"]},
      {"zh-Hans":["固定两边4、10后，夹角θ唯一决定三角形，面积s=20sinθ。θ为钝角时，每个0<s<20对应一个钝角三角形。θ为锐角时，第三边c满足c²=116−80cosθ；要让对边为10的角钝，须16+c²<100，即cosθ>2/5，所以该类恰在s<4√21时出现。","因此在0<s<4√21时有两种不全等的钝角三角形；4√21≤s<20只剩夹角为钝角的一种。区间[a,b)=[4√21,20)，所以a²+b²=336+400=736。"],ko:["길이4,10인 두 변의 끼인각 θ가 삼각형을 정하고 넓이는 s=20sinθ입니다. θ가 둔각이면0<s<20마다 하나의 둔각삼각형이 생깁니다. θ가 예각일 때 제3변 c는 c²=116−80cosθ이고, 길이10인 변의 맞은편 각이 둔각이려면16+c²<100, 즉 cosθ>2/5여야 합니다. 이 경우는 s<4√21에서만 존재합니다.","따라서0<s<4√21에서는 서로 합동이 아닌 둔각삼각형 두 개가 있고, 4√21≤s<20에서는 끼인각이 둔각인 한 종류만 남습니다. [a,b)=[4√21,20)이므로 a²+b²=336+400=736입니다."],en:["With sides 4 and 10 fixed, the included angle θ determines the triangle and its area is s=20sinθ. An obtuse included angle gives one obtuse triangle for every 0<s<20. For acute θ, the third side satisfies c²=116−80cosθ; the angle opposite side 10 is obtuse exactly when 16+c²<100, or cosθ>2/5. This second family exists only for s<4√21.","Thus below 4√21 there are two noncongruent obtuse triangles, while for 4√21≤s<20 only the obtuse-included-angle case remains. Hence [a,b)=[4√21,20), and a²+b²=336+400=736."]}),
    "2021|II|6": reviewedEntry(2021,"II",6,454,
      {"zh-Hans":"集合与容斥",ko:"집합과 포함·배제",en:"Sets and inclusion-exclusion"},
      {"zh-Hans":["容斥公式", "包含关系", "容斥计数"],ko:["포함배제 공식", "부분집합 관계", "중복 제거"],en:["inclusion-exclusion", "subset relation", "overlap correction"]},
      {"zh-Hans":["令a=|A|、b=|B|、i=|A∩B|。由|A∪B|=a+b−i，题设等式化为ab=i(a+b−i)，即(a−i)(b−i)=0。因此A⊆B或B⊆A。","A⊆B时每个底集元素可在两者皆无、只在B、同时在两者中，故有3⁵种；反向包含也有3⁵种。相交情形A=B共有2⁵种，需减去一次。答案2·3⁵−2⁵=454。"],ko:["a=|A|, b=|B|, i=|A∩B|라 하면 |A∪B|=a+b−i입니다. 조건은 ab=i(a+b−i), 즉(a−i)(b−i)=0으로 인수분해됩니다. 따라서 A⊆B 또는 B⊆A입니다.","A⊆B일 때 각 원소는 두 집합 모두에 없음, B에만 있음, 둘 다에 있음 중 하나이므로3⁵가지입니다. B⊆A도3⁵가지이고, 중복된 A=B 경우는2⁵가지입니다. 합은2·3⁵−2⁵=454입니다."],en:["Let a=|A|, b=|B|, and i=|A∩B|. Since |A∪B|=a+b−i, the condition becomes ab=i(a+b−i), or (a−i)(b−i)=0. Thus A⊆B or B⊆A.","For A⊆B, each ground-set element is in neither set, in B only, or in both, giving 3⁵ pairs; the reverse containment gives another 3⁵. Equal pairs A=B were counted twice and number 2⁵. The total is 2·3⁵−2⁵=454."]}),
    "2021|II|7": reviewedEntry(2021,"II",7,145,
      {"zh-Hans":"对称多项式与实数条件",ko:"대칭다항식과 실수 조건",en:"Symmetric polynomials and real constraints"},
      {"zh-Hans":["初等对称式", "代换消元", "判别式"],ko:["기본 대칭식", "치환과 소거", "판별식"],en:["elementary symmetric sums", "substitution and elimination", "discriminant"]},
      {"zh-Hans":["由a+b=−3及ab+c(a+b)=−4得ab=3c−4。令t=c(3c−4)。第三个对称式写成t−4d=14，乘积条件为td=30，消去d得(t−20)(t+6)=0。t=−6会使3c²−4c+6=0无实根，故t=20。","于是(c+2)(3c−10)=0。c=10/3会给ab=6、a+b=−3，与实数a,b矛盾；故c=−2, ab=−10, d=3/2。a²+b²=29，c²+d²=25/4，总和141/4，分子分母和145。"],ko:["a+b=−3과 ab+c(a+b)=−4에서 ab=3c−4입니다. t=c(3c−4)로 두면 세 번째 대칭식은 t−4d=14, 곱 조건은 td=30입니다. d를 없애면(t−20)(t+6)=0입니다. t=−6이면3c²−4c+6=0으로 실근이 없으므로 t=20입니다.","(c+2)(3c−10)=0입니다. c=10/3이면 ab=6, a+b=−3이어서 실수 a,b가 될 수 없습니다. 따라서 c=−2, ab=−10, d=3/2입니다. a²+b²=29, c²+d²=25/4, 전체는141/4이고 분자·분모 합은145입니다."],en:["From a+b=−3 and ab+c(a+b)=−4, obtain ab=3c−4. Set t=c(3c−4). The third symmetric sum becomes t−4d=14 and the product gives td=30. Eliminating d yields (t−20)(t+6)=0. The value t=−6 would require 3c²−4c+6=0, impossible over the reals, so t=20.","Then (c+2)(3c−10)=0. If c=10/3, then ab=6 with a+b=−3, impossible for real a,b. Thus c=−2, ab=−10, d=3/2. We get a²+b²=29 and c²+d²=25/4, totaling 141/4; the numerator-denominator sum is 145."]}),
    "2021|II|8": reviewedEntry(2021,"II",8,49,
      {"zh-Hans":"立方体上的非回退随机游走",ko:"정육면체 비회귀 무작위 이동",en:"Nonbacktracking walks on a cube"},
      {"zh-Hans":["状态分类", "递推计数", "概率化简"],ko:["상태 분류", "점화식", "확률 기약"],en:["state classification", "recurrence counting", "probability reduction"]},
      {"zh-Hans":["所有首步有3种选择，此后7步各有2种，故共有384条等可能路径。按当前在底/顶面且上一步为水平/竖直边分成(Bh,Bv,Th,Tv)。下一步计数递推为Bh′=Bh+2Bv，Tv′=Bh，Th′=Th+2Tv，Bv′=Th。","首步状态(2,0,0,1)，逐步迭代8步得顶面终态Th+Tv=138+66=204。概率204/384=17/32，答案17+32=49。"],ko:["첫 이동은3가지, 이후7번은 각2가지이므로 경로는384개이고 모두 같은 확률입니다. 현재 밑면/윗면에 있는지와 직전 이동이 수평/수직인지로(Bh,Bv,Th,Tv)를 둡니다. 다음 이동 후 Bh′=Bh+2Bv, Tv′=Bh, Th′=Th+2Tv, Bv′=Th입니다.","첫 이동 상태는(2,0,0,1)입니다. 점화식을 8번째 이동까지 적용하면 윗면 도착은 Th+Tv=138+66=204개입니다. 확률은204/384=17/32이므로 m+n=49입니다."],en:["There are 3 choices for the first move and 2 for each of the next seven, for 384 equally likely paths. Classify a path by bottom/top face and whether its last edge was horizontal/vertical, as (Bh,Bv,Th,Tv). The transitions are Bh′=Bh+2Bv, Tv′=Bh, Th′=Th+2Tv, Bv′=Th.","After move 1 the state is (2,0,0,1). Iterating through move 8 gives 138+66=204 paths ending on top. The probability is 204/384=17/32, so m+n=49."]}),
    "2021|II|9": reviewedEntry(2021,"II",9,295,
      {"zh-Hans":"乘法阶与二进赋值",ko:"곱셈 위수와 2진 지수",en:"Multiplicative orders and 2-adic valuations"},
      {"zh-Hans":["模素数乘法阶", "v₂比较", "分层计数"],ko:["법 소수 곱셈 위수", "2진 지수 비교", "층별 세기"],en:["multiplicative order modulo a prime", "comparison of v₂", "valuation counts"]},
      {"zh-Hans":["若奇素数p同时整除2ᵐ+1和2ⁿ−1，则2模p的阶整除2m但不整除m，故其2-adic指数比m多一；又该阶整除n，所以v₂(n)>v₂(m)。反之，若v₂(n)>v₂(m)，令g=gcd(m,n)，则m/g为奇数，2ᵍ+1同时整除2ᵐ+1与2ⁿ−1，故条件等价于这个严格不等式。","1至30中v₂等于0,1,2,3,4的数分别有15,8,4,2,1个。按m的赋值层计数较高层n：15·15+8·7+4·3+2·1=295。"],ko:["홀수 소수 p가 2ᵐ+1과2ⁿ−1을 모두 나누면 2의 mod p 위수는2m을 나누지만 m은 나누지 않습니다. 따라서 위수의 v₂는 m보다 하나 크고, 동시에 n을 나누므로 v₂(n)>v₂(m)입니다. 역으로 이 부등식이 성립하면 g=gcd(m,n)에서 m/g가 홀수이고 2ᵍ+1이 두 수를 모두 나누므로 필요충분조건입니다.","1~30에서 v₂가0,1,2,3,4인 수는 각각15,8,4,2,1개입니다. 각 m 층보다 더 큰 n 층을 합하면15·15+8·7+4·3+2·1=295쌍입니다."],en:["If an odd prime p divides both 2ᵐ+1 and 2ⁿ−1, the order of 2 modulo p divides 2m but not m, so its 2-adic valuation is one larger than v₂(m); it also divides n. Hence v₂(n)>v₂(m). Conversely, if this inequality holds, with g=gcd(m,n), m/g is odd and 2ᵍ+1 divides both expressions. Thus this is exactly the gcd condition.","Among 1 to 30, the counts with v₂ equal to 0,1,2,3,4 are 15,8,4,2,1. Summing pairs whose n-layer exceeds the m-layer gives 15·15+8·7+4·3+2·1=295."]}),
    "2021|II|10": reviewedEntry(2021,"II",10,335,
      {"zh-Hans":"球与二面角",ko:"구와 이면각",en:"Spheres and dihedral angles"},
      {"zh-Hans":["二面角平分面", "球心轨迹", "勾股定理"],ko:["이면각 이등분면", "구의 중심", "피타고라스 정리"],en:["bisector plane of a dihedral angle", "sphere-center geometry", "Pythagorean theorem"]},
      {"zh-Hans":["三个球不能跨在任一平面两侧，否则切点约束会让同侧两球心共线而无法外切。因此它们处于同一二面角内。若二面角为2θ，半径r的切球心到棱线ℓ的距离为r/sinθ，切点到ℓ的距离为r cotθ。","两个36球的球心沿ℓ相差72；半径13球的球心位于二者中点。球心间垂直于ℓ的距离差为23/sinθ，外切给(23/sinθ)²+36²=49²=36²+1105，所以sinθ=23/√1105、cosθ=24/√1105。所求切点距离=13cotθ=312/23，故和为335。"],ko:["세 구가 어느 한 평면의 양쪽에 놓이면 접점 조건 때문에 같은 쪽의 두 구 중심이 한 직선 위에 놓여 외접할 수 없습니다. 따라서 모두 같은 이면각 안에 있습니다. 이면각을2θ라 하면 반지름 r인 구의 중심은 모서리선 ℓ에서 r/sinθ 떨어지고, 평면 접점은 ℓ에서 r cotθ 떨어집니다.","반지름36인 두 구의 중심은 ℓ 방향으로72만큼 떨어지고 반지름13 구 중심은 그 중점입니다. 중심 사이의 수직 거리차는23/sinθ이고 외접식은(23/sinθ)²+36²=49²입니다. 49²−36²=1105=23²+24²이므로 cotθ=24/23입니다. 원하는 거리는13cotθ=312/23, 합은335입니다."],en:["The three spheres cannot lie on opposite sides of either plane: tangency would force the two spheres on one side to have collinear centers and fail external tangency. Thus all lie in one dihedral angle. If its measure is 2θ, a sphere of radius r has center at distance r/sinθ from the edge ℓ, and its plane-tangency point is r cotθ from ℓ.","The radius-36 centers differ by 72 along ℓ; the radius-13 center lies midway between them. Their perpendicular separation is 23/sinθ. External tangency gives (23/sinθ)²+36²=49², so sinθ=23/√1105 and cosθ=24/√1105. The requested distance is 13cotθ=312/23, whose numerator and denominator sum to 335."]}),
    "2021|II|11": reviewedEntry(2021,"II",11,258,
      {"zh-Hans":"逻辑推理与连续整数",ko:"논리 추론과 연속 정수",en:"Logical deduction and consecutive integers"},
      {"zh-Hans":["候选集合", "信息更新", "重叠区间"],ko:["가능한 집합", "정보 갱신", "겹치는 구간"],en:["candidate sets", "knowledge updates", "overlapping runs"]},
      {"zh-Hans":["设候选集合为起点s的四连整数段[s,s+3]，其中需含彼此不同的6和7的倍数。枚举两位数中距离1至3的6、7倍数对后，起点分组为(11,12)、(18,21)、(27,28)、(33,34,35)、(46,47,48)、(53,54)、(60,63)、(69,70)、(75,76,77)、(88,89,90)、(95,96)。","每位学生最初都不能确定，表示其号码至少属于两个候选段。听到全班都不能后，每人排除所有不满足这一点的集合，因此只有每组三个起点的中间段能存活：34,47,76,89。四段彼此不重叠，信息足以使各人确定。最大元素分别为37,50,79,92，和258。"],ko:["후보 집합은 시작점 s인 네 연속 정수 [s,s+3]이고, 서로 다른 6의 배수와7의 배수를 포함해야 합니다. 두 자리 수에서 서로 1~3 차이 나는 그런 배수쌍을 조사하면 시작점 그룹은 (11,12),(18,21),(27,28),(33,34,35),(46,47,48),(53,54),(60,63),(69,70),(75,76,77),(88,89,90),(95,96)입니다.","각 학생이 처음에 정답을 특정하지 못했으므로 가진 수는 후보 구간 둘 이상에 속해야 합니다. 모두가 모른다는 말을 들은 뒤에는 이 조건을 만족하지 않는 구간을 지웁니다. 각 3개 그룹의 가운데 시작점인34,47,76,89만 남고 네 구간은 서로 겹치지 않아 각자 식별할 수 있습니다. 최댓값은37,50,79,92이고 합은258입니다."],en:["A candidate set is a run [s,s+3] of four two-digit integers containing distinct multiples of 6 and 7. Enumerating starts allowed by such multiples at distance 1–3 gives groups (11,12), (18,21), (27,28), (33,34,35), (46,47,48), (53,54), (60,63), (69,70), (75,76,77), (88,89,90), and (95,96).","Each student initially cannot identify the set, so their number belongs to at least two candidate runs. After hearing everyone say no, they eliminate runs failing this condition. Only the middle starts in the three-start groups survive: 34,47,76,89. These runs are disjoint, so each student can identify the set. Their greatest elements are 37,50,79,92, summing to 258."]}),
    "2021|II|12": reviewedEntry(2021,"II",12,47,
      {"zh-Hans":"四边形与对角线",ko:"사각형과 대각선",en:"Quadrilaterals and diagonals"},
      {"zh-Hans":["余弦定理求角", "对角线面积公式", "正切比值"],ko:["코사인 법칙과 각", "대각선 넓이 공식", "탄젠트 비"],en:["law of cosines for the angle", "diagonal area formula", "tangent ratio"]},
      {"zh-Hans":["令两对角线长为p,q，交角锐角为θ。四个小三角形分别用余弦定理相加相减，得BC²+DA²−AB²−CD²=2pq cosθ（取锐角余弦）。代入边长，左侧=36+49−25−81=−21，因此pq cosθ=21/2。","四边形面积=(1/2)pq sinθ=30，故pq sinθ=60。相除得tanθ=60/(21/2)=40/7，分子分母和为47。"],ko:["두 대각선의 길이를 p,q, 그 사이의 예각을 θ라 둡니다. 네 작은 삼각형에 코사인 법칙을 적용해 더하고 빼면 BC²+DA²−AB²−CD²=2pq cosθ입니다. 변을 대입하면36+49−25−81=−21이므로 pq cosθ=21/2입니다.","사각형 넓이는(1/2)pq sinθ=30이므로 pq sinθ=60입니다. 나누면 tanθ=60/(21/2)=40/7이고 m+n=47입니다."],en:["Let the diagonals have lengths p and q and meet at acute angle θ. Adding and subtracting the law-of-cosines equations for the four corner triangles gives BC²+DA²−AB²−CD²=2pq cosθ. The left side is 36+49−25−81=−21, so pq cosθ=21/2.","The quadrilateral area is (1/2)pq sinθ=30, so pq sinθ=60. Dividing yields tanθ=40/7, hence m+n=47."]}),
    "2021|II|13": reviewedEntry(2021,"II",13,797,
      {"zh-Hans":"同余与中国剩余定理",ko:"합동식과 중국인의 나머지 정리",en:"Congruences and the Chinese remainder theorem"},
      {"zh-Hans":["模8与模125", "欧拉定理", "最小正解"],ko:["mod 8과 mod 125", "오일러 정리", "최소 양의 해"],en:["modulo 8 and modulo 125", "Euler’s theorem", "least positive solution"]},
      {"zh-Hans":["对n≥3，模8下2ⁿ=0，故n≡5ⁿ (mod8)。n不可能为偶数，因而n≡5 (mod8)。模125下5ⁿ=0，所以n≡2ⁿ。再模5得n≡2，结合n≡1 (mod4)得n≡17 (mod20)。","模25时2¹⁷是8的逆元，得n≡22 (mod25)，再与mod4合并得n≡97 (mod100)。模125时2⁹⁷是8的逆元，故n≡47 (mod125)。与n≡5 (mod8)合并得n≡797 (mod1000)。n=1,2直接不满足，因此最小值797。"],ko:["n≥3에서 mod8로 보면2ⁿ≡0이므로 n≡5ⁿ (mod8)입니다. n은 짝수일 수 없어 n≡5 (mod8)입니다. mod125에서는5ⁿ≡0이므로 n≡2ⁿ입니다. mod5에서 n≡2, 그리고 mod8에서 n≡1 (mod4)이므로 n≡17 (mod20)입니다.","mod25에서 2¹⁷은8의 역원이므로 n≡22 (mod25), 이를 mod4 조건과 합쳐 n≡97 (mod100)입니다. mod125에서 2⁹⁷은8의 역원이라 n≡47 (mod125)입니다. 중국인의 나머지 정리로 n≡797 (mod1000)이고, n=1,2는 직접 제외되어 최소값은797입니다."],en:["For n≥3, modulo 8 gives n≡5ⁿ because 2ⁿ vanishes. n cannot be even, so n≡5 mod 8. Modulo 125, 5ⁿ vanishes and n≡2ⁿ. Reducing mod 5 gives n≡2; together with n≡1 mod 4 this yields n≡17 mod 20.","Modulo 25, 2¹⁷ is the inverse of 8, so n≡22 mod25; combining with mod4 gives n≡97 mod100. Modulo125, 2⁹⁷ is the inverse of8, hence n≡47 mod125. CRT gives n≡797 mod1000. The cases n=1,2 fail directly, so the least solution is797."]}),
    "2021|II|14": reviewedEntry(2021,"II",14,592,
      {"zh-Hans":"重心、外心与角度",ko:"무게중심·외심과 각",en:"Centroids, circumcenters, and angles"},
      {"zh-Hans":["重心向量", "垂直投影", "圆心角关系"],ko:["무게중심 벡터", "수직 조건", "중심각 관계"],en:["centroid vectors", "perpendicularity", "central-angle relationships"]},
      {"zh-Hans":["设M为BC中点，以G=(0,0)、O=(0,1)、A=(a,b)建坐标。重心性质给M=−A/2。对V=A或M，过V且垂直OV的直线交水平轴于Q；点积化简得若V=tA，则aq=t(a²+b²)−b。此映射由同一个保角线性变换给出，故∠XOY=∠AOM。","令∠ABC=13k、∠BCA=2k，则∠BAC=180−15k。中心角∠AOB=4k，OM平分∠BOC=2∠BAC，因此∠AOM=4k+(180−15k)=180−11k。又∠XOY=17k，得k=45/7，∠BAC=585/7度，m+n=592。"],ko:["M을 BC의 중점으로 두고 G=(0,0), O=(0,1), A=(a,b)로 좌표를 잡습니다. 무게중심 성질로 M=−A/2입니다. V=A 또는 M일 때 V를 지나 OV에 수직인 직선이 수평축과 만나는 점을 Q라 하면, V=tA에서 수직 조건은 aq=t(a²+b²)−b입니다. 두 t에 동일한 각 보존 변환이 적용되므로 ∠XOY=∠AOM입니다.","∠ABC=13k, ∠BCA=2k라 두면 ∠BAC=180−15k입니다. 중심각 ∠AOB=4k이고 OM은 ∠BOC=2∠BAC을 이등분하므로 ∠AOM=4k+180−15k=180−11k입니다. 이것이 ∠XOY=17k이므로 k=45/7, ∠BAC=585/7도입니다. m+n=592입니다."],en:["Let M be the midpoint of BC and set G=(0,0), O=(0,1), A=(a,b). The centroid relation gives M=−A/2. For V=A or M, let Q be the intersection with the horizontal axis of the line through V perpendicular to OV. If V=tA, perpendicularity gives aq=t(a²+b²)−b. The same angle-preserving linear map applies for both values of t, hence ∠XOY=∠AOM.","Write ∠ABC=13k and ∠BCA=2k, so ∠BAC=180−15k. The central angle ∠AOB=4k, while OM bisects ∠BOC=2∠BAC. Thus ∠AOM=4k+180−15k=180−11k. Since ∠XOY=17k, k=45/7 and ∠BAC=585/7 degrees. Therefore m+n=592."]}),
    "2021|II|15": reviewedEntry(2021,"II",15,258,
      {"zh-Hans":"递归函数与平方数",ko:"재귀 함수와 제곱수",en:"Recursive functions and squares"},
      {"zh-Hans":["到达下一个平方数", "奇偶性约束", "最小值搜索"],ko:["다음 제곱수까지 거리", "홀짝 조건", "최솟값 탐색"],en:["distance to next square", "parity constraint", "least-value search"]},
      {"zh-Hans":["令k为满足k²≥n的最小整数，则f(n)=k+k²−n。函数g每次将自变量加2，故它到达与n同奇偶的最小平方数j²，g(n)=j+j²−n；j=k或k+1。若同为k，则f=g，不能是4/7；必须j=k+1，故g−f=2k+2。","7f=4g推出f=8(k+1)/3，因此k≡2 (mod3)，且n=k²+k−8(k+1)/3。检查k=2,5,8,11,14均因n不正、越界或同奇偶而失败；k=17给n=258，满足256<n≤289且n为偶数，f=48、g=84，比例4/7。最小n=258。"],ko:["k를 k²≥n을 만족하는 최소 정수라 하면 f(n)=k+k²−n입니다. g는 입력을2씩 증가시키므로 n과 같은 홀짝인 가장 작은 제곱수 j²까지 갑니다. 따라서 g(n)=j+j²−n이고 j=k 또는 k+1입니다. j=k이면 f=g라서 비율이4/7일 수 없습니다. j=k+1이면 g−f=2k+2입니다.","7f=4g에서 f=8(k+1)/3이므로 k≡2 (mod3), n=k²+k−8(k+1)/3입니다. k=2,5,8,11,14는 양수성·제곱구간·홀짝 조건을 만족하지 않습니다. k=17이면 n=258이고256<258≤289, n은 k와 반대 홀짝입니다. f=48, g=84라서 비율4/7입니다. 최소 n은258입니다."],en:["Let k be the least integer with k²≥n. Then f(n)=k+k²−n. The function g advances its input by 2, so it reaches the least square j² with j having the same parity as n; thus g(n)=j+j²−n and j is k or k+1. If j=k then f=g, so the ratio cannot be 4/7. Hence j=k+1 and g−f=2k+2.","From 7f=4g we get f=8(k+1)/3, so k≡2 mod3 and n=k²+k−8(k+1)/3. Testing k=2,5,8,11,14 fails positivity, the interval (k−1)²<n≤k², or the parity condition. At k=17, n=258 lies between 256 and 289 and has opposite parity; f=48, g=84, giving 4/7. The least n is 258."]}),
    "2021|I|1": reviewedEntry(2021,"I",1,97,
      {"zh-Hans":"条件概率与递推",ko:"조건부확률과 점화",en:"Conditional probability and transitions"},
      {"zh-Hans":["结果切换", "路径计数"],ko:["결과 전이", "경로별 확률"],en:["outcome transitions", "path probabilities"]},
      {"zh-Hans":["第一场Zou已获胜，因此其余五场中恰好输一场。每场沿用上一场结果的概率为2/3，改变结果为1/3。","若第6场才输，概率为(2/3)⁴(1/3)=16/243。若第2至5场之一输，则进出这场失利有两次切换，另外三次保持，概率每种为(2/3)³(1/3)²=8/243，共4种。总概率48/243=16/81，故m+n=97。"],ko:["첫 경기는 Zou가 이겼으므로 나머지 다섯 경기에서 정확히 한 번 져야 합니다. 직전 결과를 이어갈 확률은2/3, 바꿀 확률은1/3입니다.","6번째 경기에서 지면 확률은(2/3)⁴(1/3)=16/243입니다. 2~5번째 중 한 경기에서 지는 경우에는 패배로 들어가고 나오는 전환 2회와 결과 유지 3회가 있어 각각8/243이고, 네 경우 합은32/243입니다. 전체는16/81이므로 m+n=97입니다."],en:["Zou wins race 1, so exactly one of the next five races must be a loss. Each transition repeats the previous result with probability 2/3 and switches with probability 1/3.","A loss in race 6 contributes (2/3)⁴(1/3)=16/243. A loss in one of races 2–5 requires two switches and three repeats, giving (2/3)³(1/3)²=8/243 each, or 32/243 total. The probability is 16/81, hence m+n=97."]}),
    "2021|I|2": reviewedEntry(2021,"I",2,109,
      {"zh-Hans":"坐标几何与面积",ko:"좌표기하와 넓이",en:"Coordinate geometry and area"},
      {"zh-Hans":["矩形顶点坐标", "平行线间距", "平行四边形面积"],ko:["직사각형 꼭짓점 좌표", "평행선", "평행사변형의 넓이"],en:["rectangle coordinates", "parallel lines", "parallelogram area"]},
      {"zh-Hans":["置B=(0,0), C=(11,0), A=(0,3), D=(11,3)。由AF=7、CF=9求得F=(28/5,36/5)，故矩形AECF的另一顶点E=A+C−F=(27/5,−21/5)。","边AE与FC分别落在4x+3y=9和4x+3y=44上。它们在0≤y≤3的条带内截出平行四边形，底长11−9/4=35/4，高3，面积105/4。因此m+n=109。"],ko:["B=(0,0), C=(11,0), A=(0,3), D=(11,3)으로 둡니다. AF=7, CF=9를 풀면 F=(28/5,36/5)이고, 직사각형 AECF의 대각선 중점 성질로 E=A+C−F=(27/5,−21/5)입니다.","AE와 FC는 각각 4x+3y=9, 4x+3y=44 위에 있습니다. 0≤y≤3인 띠에서 두 직선 사이 영역은 평행사변형입니다. 밑변 길이는11−9/4=35/4, 높이는3이므로 넓이는105/4이고 m+n=109입니다."],en:["Set B=(0,0), C=(11,0), A=(0,3), D=(11,3). Solving AF=7 and CF=9 gives F=(28/5,36/5); the diagonals of rectangle AECF bisect, so E=A+C−F=(27/5,−21/5).","The sides AE and FC lie on 4x+3y=9 and 4x+3y=44. Within the strip 0≤y≤3, the overlap is a parallelogram with horizontal base 11−9/4=35/4 and height 3. Its area is 105/4, so m+n=109."]}),
    "2021|I|3": reviewedEntry(2021,"I",3,50,
      {"zh-Hans":"幂与唯一分解",ko:"거듭제곱과 유일한 표현",en:"Powers and unique representations"},
      {"zh-Hans":["奇偶分解", "唯一因数分解", "指数计数"],ko:["홀수 부분 분해", "표현의 유일성", "지수 세기"],en:["odd-part factorization", "uniqueness", "exponent counting"]},
      {"zh-Hans":["正差写成2ᵃ−2ᵇ=2ᵇ(2ᶜ−1)，其中c=a−b≥1、b≥0。括号内是奇数，故它唯一确定c，前面的2的指数唯一确定b；因此只需统计使该乘积小于1000的(b,c)。","c=1至9时奇数因子依次为1,3,7,15,31,63,127,255,511；对应允许的b个数为10,9,8,7,6,4,3,2,1。相加得50。"],ko:["양의 차는 2ᵃ−2ᵇ=2ᵇ(2ᶜ−1), c=a−b≥1, b≥0으로 씁니다. 괄호 안은 홀수라서 홀수 부분이 c를 유일하게 정하고, 2의 지수가 b를 정합니다. 따라서 곱이1000보다 작은 (b,c)를 세면 됩니다.","c=1~9일 때 홀수 인자는1,3,7,15,31,63,127,255,511이고 가능한 b의 개수는10,9,8,7,6,4,3,2,1입니다. (63·16은 이미1000보다 큽니다.) 합은50입니다."],en:["Write a positive difference as 2ᵃ−2ᵇ=2ᵇ(2ᶜ−1), where c=a−b≥1 and b≥0. The parenthetical factor is odd, so the odd part uniquely determines c and the power of 2 determines b. Count pairs with product below 1000.","For c=1 through 9, the odd factors are 1,3,7,15,31,63,127,255,511, allowing respectively 10,9,8,7,6,4,3,2,1 values of b. Their sum is 50."]}),
    "2021|I|4": reviewedEntry(2021,"I",4,331,
      {"zh-Hans":"整数拆分与对称性",ko:"정수 분할과 대칭성",en:"Integer partitions and symmetry"},
      {"zh-Hans":["隔板法", "相等项分类"],ko:["별과 막대", "같은 항 분류"],en:["stars and bars", "repeated-value cases"]},
      {"zh-Hans":["正整数有序三元组a+b+c=66共有C(65,2)=2080个。全相等的只有(22,22,22)。恰有两项相等时，选重复值r=1至32但排除22；每个重复值有3种位置，共31·3=93个有序组。","三项互异的有序组有2080−1−93=1986个。每个严格递增的三堆分法对应6种排列，故答案为1986/6=331。"],ko:["a+b+c=66인 양의 정수 순서쌍은 C(65,2)=2080개입니다. 세 수가 모두 같은 경우는(22,22,22) 하나입니다. 정확히 두 수가 같은 경우 반복값 r은1~32 중22를 뺀31가지이고, 반복 항의 위치가3가지이므로93개입니다.","서로 다른 세 수로 된 순서쌍은2080−1−93=1986개입니다. 각각의 엄격히 오름차순 세 더미는 순서가6가지이므로1986/6=331개입니다."],en:["There are C(65,2)=2080 ordered positive triples summing to 66. The all-equal triple is only (22,22,22). For exactly two equal entries, the repeated value ranges from 1 to 32 except 22, giving 31 choices and 3 placements each, or 93 triples.","Thus 2080−1−93=1986 ordered triples have all distinct entries. Each set of three strictly increasing pile sizes has 6 orders, so the count is 1986/6=331."]}),
    "2021|I|5": reviewedEntry(2021,"I",5,31,
      {"zh-Hans":"等差数列与丢番图方程",ko:"등차수열과 정수방정식",en:"Arithmetic sequences and Diophantine equations"},
      {"zh-Hans":["中心化表示", "因数约束", "平方数检验"],ko:["중심 기준 표현", "약수 조건", "제곱수 판별"],en:["centered representation", "divisor constraint", "square testing"]},
      {"zh-Hans":["把三项写为a−d,a,a+d，d为正整数。平方和条件化为3a²+2d²=ad²，即d²(a−2)=3a²。令t=a−2≥1，则d²=3t+12+12/t，故t|12。","检验t=1,2,3,4,6,12，只有t=3、12使d²为平方，分别得(a,d)=(5,5),(14,7)。第三项为10和21，和为31。"],ko:["세 항을 a−d,a,a+d로 놓고 d는 양의 정수로 둡니다. 제곱합 조건은3a²+2d²=ad², 즉 d²(a−2)=3a²입니다. t=a−2≥1이라 두면 d²=3t+12+12/t이므로 t는12의 약수입니다.","t=1,2,3,4,6,12를 확인하면 t=3,12만 d²가 제곱수입니다. 각각(a,d)=(5,5),(14,7)을 주어 마지막 항은10,21이고 합은31입니다."],en:["Write the terms as a−d, a, a+d with positive integer d. The square-sum condition becomes 3a²+2d²=ad², or d²(a−2)=3a². Let t=a−2≥1; then d²=3t+12+12/t, so t divides 12.","Testing t=1,2,3,4,6,12 leaves t=3 and 12 as the square cases. They give (a,d)=(5,5) and (14,7), whose last terms are 10 and 21. Their sum is 31."]}),
    "2021|I|6": reviewedEntry(2021,"I",6,192,
      {"zh-Hans":"立体几何与距离",ko:"입체기하와 거리",en:"Solid geometry and distances"},
      {"zh-Hans":["坐标设定", "平方距离恒等式"],ko:["좌표 설정", "거리 제곱 항등식"],en:["coordinate setup", "squared-distance identity"]},
      {"zh-Hans":["令A为原点，B=(s,0,0)、C=(0,s,0)、D=(0,0,s)、G=(s,s,s)，P=(x,y,z)。展开距离平方后，BP²+CP²+DP²−GP²=2AP²，边长s和P的坐标全部消去。","以12为长度单位代入：2(AP/12)²=25·10+25·5+100·2−9·7=512，所以AP/12=16，原长度AP=192。"],ko:["A를 원점으로, B=(s,0,0), C=(0,s,0), D=(0,0,s), G=(s,s,s), P=(x,y,z)로 둡니다. 거리 제곱을 전개해 BP²+CP²+DP²−GP²를 계산하면 모서리 길이와 P의 좌표가 소거되어 2AP²가 됩니다.","길이 단위를12로 바꾸어 대입하면 2(AP/12)²=25·10+25·5+100·2−9·7=512입니다. 따라서 AP/12=16이고 원래 길이는192입니다."],en:["Set A=(0,0,0), B=(s,0,0), C=(0,s,0), D=(0,0,s), G=(s,s,s), and P=(x,y,z). Expanding squared distances cancels s and the coordinates of P, leaving BP²+CP²+DP²−GP²=2AP².","Measure lengths in units of 12. Then 2(AP/12)²=25·10+25·5+100·2−9·7=512, so AP/12=16 and AP=192."]}),
    "2021|I|7": reviewedEntry(2021,"I",7,63,
      {"zh-Hans":"三角函数与最大公约数",ko:"삼각함수와 최대공약수",en:"Trigonometry and greatest common divisors"},
      {"zh-Hans":["正弦取最大值", "线性丢番图方程", "互质分类计数"],ko:["사인 최댓값", "일차 정수방정식", "서로소 쌍 세기"],en:["sine equality", "linear Diophantine equation", "coprime-pair counting"]},
      {"zh-Hans":["两正弦和等于2迫使它们都等于1。故mx=π/2+2πu、nx=π/2+2πv，消去x后得到4(nu−mv)=m−n。令g=gcd(m,n)，整数解存在当且仅当4g|(n−m)。写m=gr,n=gs，则r<s、gcd(r,s)=1且r≡s (mod4)。","对g=1,2,3,4,5,6分别数不超过⌊30/g⌋的互质奇数同余对，得到44,11,4,2,1,1；g≥7时不足两个可用奇数。总数44+11+4+2+1+1=63。"],ko:["사인 두 값의 합이2이려면 둘 다1이어야 합니다. 따라서 mx=π/2+2πu, nx=π/2+2πv이고 x를 없애면4(nu−mv)=m−n입니다. g=gcd(m,n)이라 하면 정수해 조건은4g|(n−m)입니다. m=gr,n=gs로 쓰면 r<s, gcd(r,s)=1, r≡s (mod4)입니다.","g=1,2,3,4,5,6에 대해 ⌊30/g⌋ 이하의 홀수 중 서로소이며 mod4가 같은 쌍을 세면 각각44,11,4,2,1,1쌍입니다. g≥7에서는 가능한 홀수가 두 개가 되지 않습니다. 합은63입니다."],en:["A sum of two sines equals 2 only if both are 1. Thus mx=π/2+2πu and nx=π/2+2πv; eliminating x gives 4(nu−mv)=m−n. With g=gcd(m,n), this is solvable exactly when 4g divides n−m. Writing m=gr,n=gs gives r<s, gcd(r,s)=1, and r≡s mod 4.","For g=1,2,3,4,5,6, count coprime odd pairs in the same mod-4 class up to ⌊30/g⌋; the counts are 44,11,4,2,1,1. For g≥7 there are not two eligible odd integers. The total is 63."]}),
    "2021|I|8": reviewedEntry(2021,"I",8,57,
      {"zh-Hans":"绝对值函数与方程解数",ko:"절댓값 함수와 실근 개수",en:"Absolute-value functions and root counts"},
      {"zh-Hans":["偶函数图像", "水平截线计数", "端点分类"],ko:["짝함수 그래프", "수평선과의 교점", "경계값 분류"],en:["even-function graph", "horizontal-level intersections", "boundary cases"]},
      {"zh-Hans":["令f(x)=|20|x|−x²|。原式等价于f(x)=c−21或c+21。对x≥0，f从0升至100，再降到0，之后递增；每个0<k<100的高度有3个正原像，因偶性共有6个实根。","要有12个不同根，两种不同高度都须各有6个原像，即0<c−21<c+21<100。故22≤c≤78，共57个整数。"],ko:["f(x)=|20|x|−x²|라 두면 원식은 f(x)=c−21 또는 c+21입니다. x≥0에서 f는0에서100까지 증가하고 다시0으로 내려온 뒤 계속 증가합니다. 0<k<100인 높이는 양의 해3개, 짝대칭까지 실근6개를 갖습니다.","서로 다른 두 높이에서 총12개 근을 얻으려면 둘 다 0과100 사이여야 합니다. 즉 0<c−21<c+21<100이므로22≤c≤78이고 가능한 정수는57개입니다."],en:["Let f(x)=|20|x|−x²|. The equation is f(x)=c−21 or f(x)=c+21. For x≥0, f rises from 0 to 100, falls back to 0, then increases without bound. Each height 0<k<100 has three positive preimages, hence six real roots by evenness.","The two distinct levels must each produce six roots to total 12, so 0<c−21<c+21<100. This gives 22≤c≤78, or 57 integers."]}),
    "2021|I|9": reviewedEntry(2021,"I",9,567,
      {"zh-Hans":"等腰梯形与点到直线距离",ko:"이등변사다리꼴과 점과 직선 사이 거리",en:"Isosceles trapezoids and point-line distances"},
      {"zh-Hans":["坐标建模", "点线距离", "梯形面积"],ko:["좌표 모델링", "점과 직선 사이 거리", "사다리꼴 넓이"],en:["coordinate model", "point-line distance", "trapezoid area"]},
      {"zh-Hans":["令CD与AB平行，梯形高18。设D=(0,0), C=(c,0), A=(a,18), B=(c−a,18)，并令u=AB=c−2a>0。点A到BC和BD的距离分别为15、10，距离公式给18u/√(324+a²)=15、18u/√(324+(u+a)²)=10。","两式平方相减得a=2u/5，再代入得u²=2025/8，故AB=45√2/4、CD=9u/5=81√2/4。面积K=18(AB+CD)/2=567√2/2，所以√2K=567。"],ko:["CD와 AB를 평행하게 두고 높이는18입니다. D=(0,0), C=(c,0), A=(a,18), B=(c−a,18), u=AB=c−2a>0로 놓습니다. A에서 BC, BD까지 거리는 각각15,10이므로 점과 직선 사이 거리 공식은 18u/√(324+a²)=15, 18u/√(324+(u+a)²)=10입니다.","제곱한 두 식을 빼면 a=2u/5이고, 대입하면 u²=2025/8입니다. 따라서 AB=45√2/4, CD=9u/5=81√2/4입니다. K=18(AB+CD)/2=567√2/2이므로 √2K=567입니다."],en:["The trapezoid height is 18. Set D=(0,0), C=(c,0), A=(a,18), B=(c−a,18), and u=AB=c−2a>0. The distances from A to BC and BD are 15 and 10, giving 18u/√(324+a²)=15 and 18u/√(324+(u+a)²)=10.","Squaring and subtracting yields a=2u/5; substitution gives u²=2025/8. Hence AB=45√2/4 and CD=9u/5=81√2/4. The area is K=18(AB+CD)/2=567√2/2, so √2K=567."]}),
    "2021|I|10": reviewedEntry(2021,"I",10,59,
      {"zh-Hans":"递推与不变量",ko:"점화와 불변량",en:"Recurrences and invariants"},
      {"zh-Hans":["最简分数差", "线性不变量", "约分时刻"],ko:["기약분수의 분자·분모 차", "선형 불변량", "약분 시점"],en:["difference in lowest terms", "linear invariant", "cancellation events"]},
      {"zh-Hans":["把每项最简写成m/n，令d=n−m。目标形式t/(t+1)正好对应d=1。更新先变为(m+18,n+19)再约分。量I=19m−18n在平移时不变，约去公因数g后变为I/g；并且g=gcd(d+1,I)，新差为(d+1)/g。","初始I=2002=2·7·11·13，d=1。第一次约去2后得到I=1001；之后d递增，遇到因子7、11、13时分别在j=8,18,30约分并让d回到1。I变成1后不再约分。有效j为1,2,8,18,30，和59。"],ko:["각 항을 기약분수 m/n으로 쓰고 d=n−m이라 둡니다. t/(t+1) 꼴은 d=1과 같습니다. 갱신 전 m,n에 각각18,19를 더하고 약분합니다. I=19m−18n은 더하는 단계에서 불변이고 약분인수 g로 나누어집니다. g=gcd(d+1,I)이며 새 차이는(d+1)/g입니다.","처음 I=2002=2·7·11·13, d=1입니다. 첫 약분에서2를 없애 I=1001이 되고, 이후 d가 증가하다가 I의 인수7,11,13과 만나 j=8,18,30에서 약분되어 d가 다시1이 됩니다. I=1이 된 뒤에는 더는 약분되지 않습니다. 유효한 j는1,2,8,18,30이고 합은59입니다."],en:["Write each reduced term as m/n and set d=n−m. The target form t/(t+1) is equivalent to d=1. Each update adds 18 and 19, then reduces. The invariant I=19m−18n survives the shift and is divided by the cancellation factor g; moreover g=gcd(d+1,I), and the new difference is (d+1)/g.","Initially I=2002=2·7·11·13 and d=1. The first cancellation removes 2, leaving I=1001. Then d increases until it meets factors 7,11,13, causing reductions at j=8,18,30 and restoring d=1. Once I=1, no more reductions occur. The valid indices are 1,2,8,18,30, summing to 59."]}),
    "2021|I|11": reviewedEntry(2021,"I",11,301,
      {"zh-Hans":"圆内接四边形与投影",ko:"원주사각형과 정사영",en:"Cyclic quadrilaterals and projections"},
      {"zh-Hans":["对角线夹角", "托勒密定理", "婆罗摩笈多公式"],ko:["대각선 사이 각", "톨레미 정리", "브라마굽타 공식"],en:["angle between diagonals", "Ptolemy’s theorem", "Brahmagupta’s formula"]},
      {"zh-Hans":["设两条对角线夹锐角θ。关于角平分线反射，再以交点为中心缩放cosθ，恰把各顶点送到对应垂足，因此垂足四边形周长为原周长22乘cosθ。","托勒密给AC·BD=4·6+5·7=59；婆罗摩笈多给原四边形面积2√210。又面积=(1/2)AC·BD·sinθ，所以sinθ=4√210/59，进而cosθ=11/59。新周长242/59，分子分母和为301。"],ko:["두 대각선의 예각을 θ라 둡니다. 그 각의 이등분선에 대칭이동한 뒤 교점을 중심으로 cosθ배 확대·축소하면 각 꼭짓점이 대응하는 수선의 발로 갑니다. 따라서 발로 만든 사각형의 둘레는 원래 둘레22에 cosθ를 곱한 값입니다.","톨레미 정리로 AC·BD=4·6+5·7=59입니다. 브라마굽타 공식으로 원래 넓이는2√210입니다. 넓이=(1/2)AC·BD·sinθ이므로 sinθ=4√210/59, cosθ=11/59입니다. 새 둘레는242/59이고 분자·분모 합은301입니다."],en:["Let θ be the acute angle between the diagonals. Reflect across its angle bisector, then scale about their intersection by cosθ; this sends each vertex to its corresponding perpendicular foot. Thus the foot-quadrilateral perimeter is the original perimeter 22 times cosθ.","Ptolemy gives AC·BD=4·6+5·7=59. Brahmagupta gives the original area 2√210. Since area=(1/2)AC·BD·sinθ, sinθ=4√210/59 and cosθ=11/59. The new perimeter is 242/59, so m+n=301."]}),
    "2021|I|12": reviewedEntry(2021,"I",12,19,
      {"zh-Hans":"随机游走与期望",ko:"무작위 이동과 기댓값",en:"Random walks and expectation"},
      {"zh-Hans":["圆周间隔状态", "状态递推式", "期望计算"],ko:["원 위 간격 상태", "상태별 점화식", "기댓값 계산"],en:["cyclic gap states", "state recurrences", "expected value"]},
      {"zh-Hans":["用三只青蛙之间的弧间隔作状态，初态为{4,4,4}，总和12且始终为偶数。未停止时只会有{4,4,4}、{2,4,6}、{2,2,8}三类。令对应期望为E₁,E₂,E₃，枚举8种跳向得E₁=1+E₁/4+3E₂/4，E₂=1+E₂/2+E₁/8+E₃/8，E₃=1+E₃/4+E₂/4。","解方程得E₂=4、E₃=8/3、E₁=16/3。起始期望为16/3，所以m+n=19。"],ko:["세 개구리 사이의 호 간격을 상태로 보면 시작은{4,4,4}이고 합은12이며 항상 짝수입니다. 멈추기 전 상태는{4,4,4}, {2,4,6}, {2,2,8}뿐입니다. 각 상태에서 8가지 점프 방향을 세어 기대시간을 E₁,E₂,E₃라 하면 E₁=1+E₁/4+3E₂/4, E₂=1+E₂/2+E₁/8+E₃/8, E₃=1+E₃/4+E₂/4입니다.","연립방정식을 풀면 E₂=4, E₃=8/3, E₁=16/3입니다. 시작 상태에서의 기대시간은16/3이므로 m+n=19입니다."],en:["Track the three arc gaps between frogs. The initial state is {4,4,4}; gaps always sum to 12 and remain even. Before stopping, only {4,4,4}, {2,4,6}, and {2,2,8} occur. Enumerating the eight jump-direction triples gives E₁=1+E₁/4+3E₂/4, E₂=1+E₂/2+E₁/8+E₃/8, and E₃=1+E₃/4+E₂/4.","Solving yields E₂=4, E₃=8/3, and E₁=16/3. The initial expected time is 16/3, so m+n=19."]}),
    "2021|I|13": reviewedEntry(2021,"I",13,672,
      {"zh-Hans":"根轴与圆幂",ko:"근축과 원의 멱",en:"Radical axes and powers of a point"},
      {"zh-Hans":["根축 거리", "外접圆幂", "弦心距"],ko:["근축까지 거리", "외접 원의 멱", "현의 중심거리"],en:["distance to radical axis", "power under tangency", "chord-center distance"]},
      {"zh-Hans":["第三圆圆心O、半径r。由外切，O对半径961和625的两圆的幂分别为(r+961)²−961²与(r+625)²−625²，差为2r(961−625)=672r。两圆根轴AB上幂差为0，幂差沿垂直根轴方向变化率为两圆心距的2倍。","PQ对应120°小弧，圆心O到弦AB的距离为r cos60°=r/2。因此幂差也等于2·O₁O₂·(r/2)=O₁O₂r。与672r相等，得两圆心距672。"],ko:["세 번째 원의 중심을 O, 반지름을 r이라 합니다. 외접하므로 O에서 반지름961,625인 원에 대한 멱은 각각(r+961)²−961², (r+625)²−625²이고 차는2r(961−625)=672r입니다. 두 원의 근축 AB에서는 멱의 차가0이며, 근축에 수직한 방향에서 변화율은 두 중심 거리의 두 배입니다.","PQ의 작은 호가120°이므로 O에서 현 AB까지 거리는 r cos60°=r/2입니다. 따라서 멱 차는2·O₁O₂·(r/2)=O₁O₂r이기도 합니다. 672r과 같게 두어 중심 거리는672입니다."],en:["Let the third circle have center O and radius r. External tangency makes O’s powers with respect to the radius-961 and radius-625 circles equal to (r+961)²−961² and (r+625)²−625². Their difference is 2r(961−625)=672r. Along the radical axis AB the power difference is zero, and it changes by twice the center separation per unit perpendicular distance.","The 120° minor arc means O is r cos60°=r/2 from chord AB. Thus the power difference is also 2·O₁O₂·(r/2)=O₁O₂r. Equating gives O₁O₂=672."]}),
    "2021|I|14": reviewedEntry(2021,"I",14,125,
      {"zh-Hans":"因数和与乘法阶",ko:"약수의 합과 곱셈 위수",en:"Divisor sums and multiplicative orders"},
      {"zh-Hans":["σ函数乘法性", "费马小定理", "模素数阶"],ko:["약수합 함수의 곱셈성", "페르마 소정리", "법 소수의 위수"],en:["multiplicativity of σ", "Fermat’s little theorem", "orders modulo primes"]},
      {"zh-Hans":["2021=43·47。对a的素因数分解使用σ的乘法性，条件等价于每个素数p及每个N为n倍数时，p+p²+…+pᴺ≡0 (mod q)，其中q=43或47。取p≡1 (mod q)的素数可迫使q|n；对任意非零模q剩余再用质因数分解和等比和，得xⁿ≡1对所有x≠0成立，故q−1|n。","因此对q=43、47都需q(q−1)|n，最小n=lcm(43·42,47·46)=2·3·7·23·43·47。其不同素因数之和为2+3+7+23+43+47=125。"],ko:["2021=43·47입니다. σ의 곱셈성을 소인수분해에 적용하면 q=43,47 각각에 대해 모든 소수 p와 N이 n의 배수일 때 p+p²+…+pᴺ≡0 (mod q)여야 합니다. p≡1 (mod q)인 소수를 택하면 q|n이 필요합니다. 나머지 0이 아닌 모든 잉여는 소수 곱으로 만들 수 있고, 등비합을 적용하면 모든 x≠0에 대해 xⁿ≡1이므로 페르마 소정리와 다항식 근 개수로 q−1|n도 필요합니다.","따라서 43·42와47·46이 모두 n을 나누어야 합니다. 최소 n은 lcm(43·42,47·46)=2·3·7·23·43·47이고 서로 다른 소인수의 합은125입니다."],en:["Factor 2021=43·47. By multiplicativity of σ, for each q=43,47 the condition is equivalent to p+p²+…+pᴺ≡0 mod q for every prime p and every N divisible by n. Choosing a prime p≡1 mod q forces q|n. Factoring representatives of all nonzero residues into primes and using the geometric sum then gives xⁿ≡1 for every nonzero x; Fermat’s theorem and the root bound force q−1|n.","Thus both 43·42 and 47·46 divide n. The least such n is lcm(43·42,47·46)=2·3·7·23·43·47. The distinct prime factors sum to 125."]}),
    "2021|I|15": reviewedEntry(2021,"I",15,285,
      {"zh-Hans":"抛物线与实根",ko:"포물선과 실근",en:"Parabolas and real intersections"},
      {"zh-Hans":["共圆二次曲线", "半径上界", "符号交替与根数"],ko:["교점을 지나는 원", "반지름 상한", "부호 변화와 실근"],en:["circle through intersections", "radius bound", "sign changes and real roots"]},
      {"zh-Hans":["把两抛物线写成x²−y−k=0与2(y−20)²−x−k=0。第一式加第二式的一半，得到经过所有交点的圆x²+y²−x/2−41y+400−3k/2=0，其半径平方为325/16+3k/2。半径≤21等价于整数k≤280。","代入y=x²−k，令c=k+20，交点对应f(x)=2(x²−c)²−x−k的实根。k≥6时在−k,−√c,0,√c及正无穷处符号交替，故有四个不同根；k=5时可因式分解验证四根−5及g(x)=2(x+5)(x−5)²−1在(−5,0),(0,5),(5,6)各一根。k≤4时f在x≤0无根，而四根若全实其和为0，矛盾。故S={5,…,280}，端点和285。"],ko:["두 포물선을 x²−y−k=0, 2(y−20)²−x−k=0으로 씁니다. 첫 식에 두 번째 식의 절반을 더하면 모든 교점을 지나는 원 x²+y²−x/2−41y+400−3k/2=0을 얻습니다. 반지름 제곱은325/16+3k/2이고, 반지름이21 이하인 정수 조건은 k≤280입니다.","y=x²−k를 대입하고 c=k+20이라 두면 교점은 f(x)=2(x²−c)²−x−k의 실근입니다. k≥6이면 −k,−√c,0,√c, 충분히 큰 양수에서 부호가 번갈아 네 실근이 존재합니다. k=5는 f=(x+5)[2(x+5)(x−5)²−1]로 인수분해되고 세 구간(−5,0),(0,5),(5,6)에 각각 근이 있어 총 네 근입니다. k≤4면 f는 x≤0에서 양수가 되므로 음의 근이 없지만 네 실근의 합은0이어야 하여 모순입니다. 따라서 S={5,…,280}, 합은285입니다."],en:["Write the parabolas as x²−y−k=0 and 2(y−20)²−x−k=0. Adding half the second equation to the first yields a circle through every intersection: x²+y²−x/2−41y+400−3k/2=0. Its squared radius is 325/16+3k/2, so radius at most 21 requires integer k≤280.","Substitute y=x²−k and set c=k+20; intersections are real roots of f(x)=2(x²−c)²−x−k. For k≥6, signs at −k, −√c, 0, √c, and sufficiently large positive x alternate, giving four distinct roots. For k=5, factor f=(x+5)[2(x+5)(x−5)²−1]; the cubic factor has roots in (−5,0),(0,5),(5,6), plus x=−5. For k≤4, f has no nonpositive root, while four real roots would sum to zero, impossible. Hence S={5,…,280}, and its endpoint sum is 285."]}),
    "2022|I|1": Object.freeze({
      year: 2022, form: "I", question: 1, answer: "116",
      domainByLocale: Object.freeze({ "zh-Hans": "多项式", ko: "다항식", en: "Polynomials" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["首项抵消", "线性函数", "斜率外推"]), ko: Object.freeze(["최고차항 상쇄", "일차함수", "기울기 외삽"]), en: Object.freeze(["leading-term cancellation", "linear functions", "slope extrapolation"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["令R(x)=P(x)+Q(x)。两多项式的二次项系数2和−2相消，因此R是一次函数。由共同经过的点可得R(16)=108、R(20)=106，斜率为−1/2。", "向左外推16个单位，R(0)=108+16/2=116，所以P(0)+Q(0)=116。"]),
        ko: Object.freeze(["R(x)=P(x)+Q(x)라 둡니다. 두 다항식의 이차항 계수 2와 −2가 상쇄되므로 R은 일차함수입니다. 두 그래프가 함께 지나는 점에서 R(16)=108, R(20)=106이고 기울기는 −1/2입니다.", "x=16에서 0까지 16만큼 왼쪽으로 가면 R(0)=108+16/2=116입니다. 따라서 P(0)+Q(0)=116입니다."]),
        en: Object.freeze(["Let R(x)=P(x)+Q(x). Their quadratic coefficients 2 and −2 cancel, so R is linear. The shared points give R(16)=108 and R(20)=106, hence slope −1/2.", "Moving 16 units left from x=16 gives R(0)=108+16/2=116. Therefore P(0)+Q(0)=116."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|2": Object.freeze({
      year: 2022, form: "I", question: 2, answer: "227",
      domainByLocale: Object.freeze({ "zh-Hans": "数位与进制", ko: "자릿값과 진법", en: "Place value and bases" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["位值方程", "模9同余", "数字限制"]), ko: Object.freeze(["자릿값 방정식", "mod 9 합동식", "숫자 범위"]), en: Object.freeze(["place-value equation", "congruences modulo 9", "digit bounds"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["把十进制abc与九进制bca展开：100a+10b+c=81b+9c+a，化简为99a=71b+8c。模9得b+c≡0。因b,c均为0到8且b是首位，故b+c=9。", "代入c=9−b并除以9，得到11a=7b+8。模7得4a≡1，所以a≡2 (mod7)。a是1到8的数字，只能a=2；于是b=2,c=7，所求十进制数为227。"]),
        ko: Object.freeze(["십진수 abc와 구진수 bca를 전개하면 100a+10b+c=81b+9c+a, 즉 99a=71b+8c입니다. mod9에서 b+c≡0입니다. b,c는 0~8이고 b는 첫 자리이므로 b+c=9입니다.", "c=9−b를 넣고 9로 나누면 11a=7b+8입니다. mod7에서 4a≡1이므로 a≡2 (mod7)입니다. 1부터8까지 중 a=2뿐입니다. 그러면 b=2,c=7이므로 수는227입니다."]),
        en: Object.freeze(["Expand the decimal abc and base-nine bca: 100a+10b+c=81b+9c+a, so 99a=71b+8c. Modulo 9 this gives b+c≡0. Since b,c are digits from 0 to 8 and b is a leading digit, b+c=9.", "Substitute c=9−b and divide by 9 to obtain 11a=7b+8. Modulo 7, 4a≡1, so a≡2. Since a is a digit from 1 through 8, a=2; then b=2 and c=7. The decimal integer is 227."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|3": Object.freeze({
      year: 2022, form: "I", question: 3, answer: "242",
      domainByLocale: Object.freeze({ "zh-Hans": "等腰梯形与角平分线", ko: "이등변사다리꼴과 각의 이등분선", en: "Isosceles trapezoids and angle bisectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["平行线角关系", "等腰三角形的中线", "坐标几何"]), ko: Object.freeze(["평행선의 엇각", "이등변삼각형의 중선", "좌표기하"]), en: Object.freeze(["angles with parallel lines", "medians in isosceles triangles", "coordinate geometry"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["设A角平分线与下底CD交于A′。由AB∥CD，△ADA′的底角相等，且DA′=DA=333；因此D角平分线是该等腰三角形的中线，P为AA′中点。对称地，Q为BB′中点，且CB′=333。", "取D=(0,0), C=(650,0)。上下底相差150，所以A=(75,h), B=(575,h)；另有A′=(333,0), B′=(317,0)。于是P、Q的纵坐标都为h/2，横坐标分别为204和446，故PQ=446−204=242。"]),
        ko: Object.freeze(["A의 각 이등분선과 밑변 CD의 교점을 A′라 둡니다. AB∥CD이므로 △ADA′의 밑각이 같아 DA′=DA=333입니다. 따라서 D의 각 이등분선은 이 이등변삼각형의 중선이며 P는 AA′의 중점입니다. 대칭적으로 Q는 BB′의 중점이고 CB′=333입니다.", "D=(0,0), C=(650,0)으로 두면 밑변 차이가150이므로 A=(75,h), B=(575,h)입니다. A′=(333,0), B′=(317,0)이므로 P,Q의 높이는 모두 h/2이고 x좌표는 각각204,446입니다. 따라서 PQ=242입니다."]),
        en: Object.freeze(["Let A′ be where the bisector of angle A meets CD. Since AB∥CD, the base angles of △ADA′ agree, giving DA′=DA=333. The bisector from D is then a median, so P is the midpoint of AA′. Symmetrically, Q is the midpoint of BB′ and CB′=333.", "Set D=(0,0), C=(650,0). The bases differ by 150, so A=(75,h), B=(575,h); also A′=(333,0), B′=(317,0). Thus P and Q both have height h/2 and x-coordinates 204 and 446. Therefore PQ=242."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|4": Object.freeze({
      year: 2022, form: "I", question: 4, answer: "834",
      domainByLocale: Object.freeze({ "zh-Hans": "复数与模运算", ko: "복소수와 나머지", en: "Complex numbers and modular arithmetic" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["单位圆与辐角", "模12同余", "余数类计数"]), ko: Object.freeze(["단위원과 편각", "mod 12 합동식", "나머지별 개수"]), en: Object.freeze(["unit circle and arguments", "congruences modulo 12", "residue-class counts"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["w与z都在单位圆上，辐角分别为30°、120°，而i的辐角为90°。方程等价于90°+30°r≡120°s (mod360°)，即r+3≡4s (mod12)。", "按s模3分类，r模12分别为1,5,9。1≤r≤100中余数1有9个，余数5和9各有8个；1≤s≤100中模3余数1有34个，其余两类各33个。配对数为34·9+33·8+33·8=834。"]),
        ko: Object.freeze(["w,z는 단위원 위에 있고 편각은 각각30°,120°입니다. i의 편각은90°이므로 주어진 식은 90°+30°r≡120°s (mod360°), 즉 r+3≡4s (mod12)입니다.", "s를 mod3으로 나누면 r의 mod12 나머지는 각각1,5,9입니다. 1≤r≤100에서 나머지1은9개, 나머지5와9는 각각8개입니다. 1≤s≤100에서는 mod3 나머지1이34개, 나머지0과2가 각각33개입니다. 따라서 경우의 수는34·9+33·8+33·8=834입니다."]),
        en: Object.freeze(["Both w and z lie on the unit circle, with arguments 30° and 120°; i has argument 90°. The equation is 90°+30°r≡120°s modulo 360°, or r+3≡4s modulo 12.", "According to s modulo 3, r modulo 12 must be 1, 5, or 9. In 1≤r≤100, residue 1 occurs 9 times, while 5 and 9 occur 8 times each. For 1≤s≤100, residue 1 modulo 3 occurs 34 times and the other two residues occur 33 times each. The count is 34·9+33·8+33·8=834."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|5": Object.freeze({
      year: 2022, form: "I", question: 5, answer: "550",
      domainByLocale: Object.freeze({ "zh-Hans": "相对速度与向量", ko: "상대속도와 벡터", en: "Relative velocity and vectors" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["地速与水速", "同时到达", "平方差"]), ko: Object.freeze(["대지 속도와 물의 속도", "동시 도착", "제곱의 차"]), en: Object.freeze(["ground and water-relative velocity", "simultaneous arrival", "difference of squares"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["设Sherry在(0,0)，Melanie在(D,0)。共同终点到两人起点等距，所以在(D/2,264)。设同时游泳时间为t，并令u=D/(2t)。两人的水中速度向量分别为(u−14,264/t)和(−u−14,264/t)，模长分别60、80。", "平方两式并相减： (u+14)²−(u−14)²=80²−60²，得到56u=2800，所以u=50。代回得(264/t)²=3600−36²=2304，因此t=11/2。D=2ut=550。"]),
        ko: Object.freeze(["Sherry를 (0,0), Melanie를 (D,0)에 두면 두 사람과 같은 거리에 있는 북쪽 강둑의 도착점은 (D/2,264)입니다. 동시에 도착하는 시간을 t라 하고 u=D/(2t)라 둡니다. 물에 대한 속도벡터는 각각 (u−14,264/t), (−u−14,264/t)이고 크기는60,80입니다.", "두 속력 방정식을 빼면 (u+14)²−(u−14)²=80²−60², 즉56u=2800이므로 u=50입니다. 대입하면 (264/t)²=3600−36²=2304여서 t=11/2입니다. 따라서 D=2ut=550입니다."]),
        en: Object.freeze(["Put Sherry at (0,0) and Melanie at (D,0). The point on the north bank equidistant from their starts is (D/2,264). If their common travel time is t, set u=D/(2t). Their water-relative velocity vectors are (u−14,264/t) and (−u−14,264/t), with magnitudes 60 and 80.", "Subtracting the squared speed equations gives (u+14)²−(u−14)²=80²−60², so 56u=2800 and u=50. Substitution gives (264/t)²=3600−36²=2304, hence t=11/2. Therefore D=2ut=550."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|6": Object.freeze({
      year: 2022, form: "I", question: 6, answer: "228",
      domainByLocale: Object.freeze({ "zh-Hans": "等差数列与补集计数", ko: "등차수열과 여집합 세기", en: "Arithmetic progressions and complement counting" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["严格递增约束", "固定项补全", "坏情况扣除"]), ko: Object.freeze(["엄격한 증가 조건", "등차수열 보완", "불가능한 경우 빼기"]), en: Object.freeze(["strict ordering", "completing progressions", "subtracting forbidden cases"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["严格递增要求5<a<b<30，初始共有C(24,2)=276对。若四项等差数列只含a,b中的一个，它至少含三个固定项；能形成的固定三项只能是3,4,5或30,40,50，对应补入6或20。因此坏对有23个满足a=6、23个包含20，交集(6,20)重复一次，合计45对。", "若数列同时含a和b，还需两个固定项补足。逐个位置解等差条件得到(6,7),(7,9),(12,21),(16,28),(20,35),(10,20)。其中(6,7),(10,20)已计入前述集合，(20,35)不满足b<30；新增坏对为(7,9),(12,21),(16,28)，共3对。有效对数276−45−3=228。"]),
        ko: Object.freeze(["엄격한 증가 조건은 5<a<b<30이고 후보는 C(24,2)=276쌍입니다. 등차수열이 a,b 중 하나만 포함하면 고정된 항을 최소 세 개 포함해야 합니다. 가능한 고정 세 항은 3,4,5 또는30,40,50뿐이어서 각각 6 또는20을 보충합니다. a=6인 23쌍, 20을 포함하는23쌍이며 (6,20)이 겹치므로 이 단계의 나쁜 쌍은45개입니다.", "a,b를 모두 포함하면 고정 항 두 개를 더 넣어야 합니다. 가능한 위치를 대입해 얻는 쌍은 (6,7),(7,9),(12,21),(16,28),(20,35),(10,20)입니다. (6,7),(10,20)은 이미 셌고 (20,35)는 범위 밖이므로 새 나쁜 쌍은 세 개입니다. 정답은276−45−3=228입니다."]),
        en: Object.freeze(["Strict increase requires 5<a<b<30, giving C(24,2)=276 pairs. If a progression uses at most one of a,b, it must contain at least three fixed terms. The only possible fixed triples are 3,4,5 or 30,40,50, completed by 6 or 20. There are 23 pairs with a=6 and 23 containing 20, with (6,20) counted twice, for 45 forbidden pairs.", "If both a and b occur, two fixed terms complete the progression. Checking their possible positions gives (6,7),(7,9),(12,21),(16,28),(20,35),(10,20). The first and last were already counted, and (20,35) is outside the range, leaving three new forbidden pairs. The answer is 276−45−3=228."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|7": Object.freeze({
      year: 2022, form: "I", question: 7, answer: "289",
      domainByLocale: Object.freeze({ "zh-Hans": "数论优化", ko: "정수론적 최적화", en: "Number-theoretic optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["乘积差的下界", "极端分母", "有限枚举"]), ko: Object.freeze(["곱의 차 하한", "분모 최댓값", "유한한 경우 점검"]), en: Object.freeze(["lower bounds on product differences", "largest denominator", "finite case check"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["取abc=2·3·6=36、def=1·5·7=35，剩余4,8,9作分母，得到正值1/288。若想更小，分子必须仍为1且分母大于288。可能的剩余三数乘积只有504,432,360,378,315,336；对应其余六个数字可拆成两个三元组的最小正乘积差分别是6,2,8,2,4,6。", "逐一用“差/分母”比较，分别至少为6/504、2/432、8/360、2/378、4/315、6/336，全部大于1/288。因此最小正值是1/288，互素分子分母之和为289。"]),
        ko: Object.freeze(["abc=2·3·6=36, def=1·5·7=35로 두면 곱의 차가1이고 남은4,8,9의 곱은288이므로 1/288을 만들 수 있습니다. 더 작으려면 분자는 여전히1이고 분모가288보다 커야 합니다. 가능한 나머지 세 수의 곱은504,432,360,378,315,336뿐입니다. 이때 남은 여섯 수를 두 세 수 곱으로 나눌 때 가능한 최소 양의 차는 각각6,2,8,2,4,6입니다.", "각 하한을 분모로 나누면 6/504,2/432,8/360,2/378,4/315,6/336이고 모두1/288보다 큽니다. 따라서 최솟값은1/288이고 서로소 분자·분모의 합은289입니다."]),
        en: Object.freeze(["Choose products abc=2·3·6=36 and def=1·5·7=35; the remaining digits 4,8,9 give denominator 288, so 1/288 is attainable. Any smaller value would need numerator 1 and denominator above 288. The only possible remaining triple products are 504,432,360,378,315,336; the least positive differences between two triple products from the other six digits are respectively 6,2,8,2,4,6.", "The resulting lower bounds are 6/504,2/432,8/360,2/378,4/315,6/336, all greater than 1/288. Thus the minimum is 1/288, and the coprime numerator-denominator sum is 289."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|8": Object.freeze({
      year: 2022, form: "I", question: 8, answer: "378",
      domainByLocale: Object.freeze({ "zh-Hans": "圆与等边三角形", ko: "원과 정삼각형", en: "Circles and equilateral triangles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["内切与切线", "圆心坐标", "外接圆半径"]), ko: Object.freeze(["내접과 접선", "원의 중심 좌표", "외접원 반지름"]), en: Object.freeze(["internal tangency", "circle-center coordinates", "circumradius"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["大圆半径18，设顶点A附近的小圆圆心沿AO延长线距A为d。其半径是d/2；内切条件要求圆心到大圆心距离为18−d/2，同时该距离为d−18，因此d=24，小圆半径12，圆心在A的对侧6处。", "以大圆心O为原点、A=(0,18)，另外两个小圆圆心为(±3√3,3)，半径也为12。它们的交点在y轴上，满足27+(y−3)²=144，即y=3±√117。离A较远的点属于小等边三角形，其外接半径为√117−3。小三角形边长为√3(√117−3)=√351−√27，故a+b=351+27=378。"]),
        ko: Object.freeze(["큰 원의 반지름은18입니다. A 부근 작은 원의 중심이 AO를 연장한 방향에서 A로부터 d만큼 떨어져 있다고 하면 반지름은 d/2입니다. 내접 조건에서 중심 간 거리는18−d/2이고 동시에 d−18이므로 d=24, 작은 원 반지름은12입니다. 중심은 O를 지나 반대쪽으로6만큼 있습니다.", "O를 원점, A=(0,18)로 두면 나머지 두 원의 중심은 (±3√3,3), 반지름은12입니다. 교점은 y축 위에 있고 27+(y−3)²=144이므로 y=3±√117입니다. A에서 먼 교점이 작은 정삼각형의 꼭짓점이므로 그 외접반지름은 √117−3입니다. 변 길이는 √3(√117−3)=√351−√27이고 a+b=378입니다."]),
        en: Object.freeze(["The large circle has radius 18. Let the nearby small-circle center lie distance d from vertex A along the angle bisector through O. Its radius is d/2. Internal tangency requires its distance from O to be 18−d/2, while its position gives d−18; hence d=24 and the small radius is 12, with center 6 beyond O.", "Set O=(0,0), A=(0,18). The other two small-circle centers are (±3√3,3), each with radius 12. Their intersections lie on the y-axis and satisfy 27+(y−3)²=144, so y=3±√117. The point farther from A is a vertex of the smaller equilateral triangle, whose circumradius is √117−3. Its side is √3(√117−3)=√351−√27, so a+b=378."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|9": Object.freeze({
      year: 2022, form: "I", question: 9, answer: "247",
      domainByLocale: Object.freeze({ "zh-Hans": "排列与奇偶性", ko: "순열과 홀짝성", en: "Permutations and parity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["奇偶位置", "重复颜色排列", "概率约分"]), ko: Object.freeze(["홀수·짝수 위치", "중복 색 배열", "확률 약분"]), en: Object.freeze(["odd and even positions", "multiset permutations", "probability reduction"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["若同色积木位于位置i<j，中间块数为j−i−1；它是偶数恰当i,j奇偶性相反。因此每种颜色必须在六个奇数位置和六个偶数位置各出现一次。", "全部排列数为12!/2⁶；符合条件的排列数为6!·6!。所求概率为(6!·6!·2⁶)/12!=16/231，互素分子分母和为247。"]),
        ko: Object.freeze(["같은 색 블록이 i<j 위치에 있으면 그 사이 블록 수는 j−i−1입니다. 이 수가 짝수인 조건은 i,j의 홀짝이 다른 것입니다. 따라서 각 색은 여섯 홀수 위치와 여섯 짝수 위치에 하나씩 있어야 합니다.", "전체 서로 다른 배열 수는12!/2⁶이고 조건을 만족하는 배열은 홀수 위치의 6!가지와 짝수 위치의 6!가지입니다. 확률은 (6!·6!·2⁶)/12!=16/231이며 분자·분모의 합은247입니다."]),
        en: Object.freeze(["If a color occupies positions i<j, the number of blocks between them is j−i−1, which is even exactly when i and j have opposite parity. Thus each color must occupy one odd and one even position.", "There are 12!/2⁶ distinct arrangements in total and 6!·6! favorable arrangements. The probability reduces to (6!·6!·2⁶)/12!=16/231, whose numerator and denominator sum to 247."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|10": Object.freeze({
      year: 2022, form: "I", question: 10, answer: "756",
      domainByLocale: Object.freeze({ "zh-Hans": "球与平面截面", ko: "구와 평면의 단면", en: "Spheres and planar cross-sections" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["截面半径", "球心高度差", "勾股定理"]), ko: Object.freeze(["단면 반지름", "구 중심의 높이 차", "피타고라스 정리"]), en: Object.freeze(["cross-section radii", "height differences of sphere centers", "Pythagorean theorem"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["设共同截圆半径为ρ，半径为r的球心到平面的高度为h_r=√(r²−ρ²)。半径11与13的两球外切，球心距24，而截圆心距AB=√560，所以(h₁₃−h₁₁)²=24²−560=16。又h₁₃²−h₁₁²=13²−11²=48，故h₁₃+h₁₁=12；联立得h₁₁=4,h₁₃=8。", "共同截圆半径平方为11²−4²=105。半径19球心高度为√(19²−105)=16。它与半径11球心距30，因此AC²=30²−(16−4)²=756。"]),
        ko: Object.freeze(["공통 단면 원의 반지름을 ρ라 하면, 반지름 r인 구 중심의 높이는 h_r=√(r²−ρ²)입니다. 반지름11과13인 구는 외접하여 중심 거리가24이고 단면 원 중심 간 거리의 제곱은560입니다. 따라서 (h₁₃−h₁₁)²=24²−560=16입니다. 또 h₁₃²−h₁₁²=13²−11²=48이므로 높이의 합은12입니다. 따라서 높이는 각각4,8입니다.", "공통 단면 반지름 제곱은11²−4²=105입니다. 반지름19인 구의 중심 높이는√(19²−105)=16입니다. 이 구와 반지름11 구의 중심 거리는30이므로 AC²=30²−(16−4)²=756입니다."]),
        en: Object.freeze(["Let the common cross-section radius be ρ. A sphere of radius r whose center is height h_r above the plane has h_r=√(r²−ρ²). The radius-11 and radius-13 spheres are externally tangent, so their centers are 24 apart, while AB²=560. Thus (h₁₃−h₁₁)²=24²−560=16. Also h₁₃²−h₁₁²=13²−11²=48, so their heights sum to 12. Hence they are 4 and 8.", "The common cross-section radius squared is 11²−4²=105. The height of the radius-19 center is √(19²−105)=16. Its center is 30 from the radius-11 center, giving AC²=30²−(16−4)²=756."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|11": Object.freeze({
      year: 2022, form: "I", question: 11, answer: "150",
      domainByLocale: Object.freeze({ "zh-Hans": "平行四边形与切圆", ko: "평행사변형과 접하는 원", en: "Parallelograms and tangent circles" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["圆幂", "切线段", "余弦定理与面积"]), ko: Object.freeze(["점의 거듭제곱", "접선 길이", "코사인 법칙과 넓이"]), en: Object.freeze(["power of a point", "tangent lengths", "law of cosines and area"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["圆幂给出从A、C引出的切线长分别为√(3·12)=6和√(16·25)=20。沿AB的切点距B为AB−6；B点切线长相等，所以沿BC的切点距B也为AB−6。再比较从C的切线长20，得BC=AB+14。", "令∠BAD=2θ。圆半径ρ=6tanθ，且两条平行切线AD、BC的间距为AB sin2θ=2ρ，故AB cos²θ=6。对△ABC用余弦定理，AC=28、∠ABC=180°−2θ；代入BC=AB+14和cos2θ=2cos²θ−1，解得AB=21/2，BC=49/2，cos²θ=4/7。面积AB·BC·sin2θ=147√3，所以m+n=150。"]),
        ko: Object.freeze(["점의 거듭제곱으로 A,C에서 원에 그은 접선 길이는 각각 √(3·12)=6, √(16·25)=20입니다. AB 위 접점은 B에서 AB−6만큼 떨어져 있습니다. B에서의 두 접선 길이는 같으므로 BC 위 접점도 B에서 같은 거리이고, C에서 그 접점까지의 길이는20입니다. 따라서 BC=AB+14입니다.", "∠BAD=2θ라 두면 원의 반지름은 6tanθ입니다. 평행한 두 접선 AD,BC 사이 거리는 AB sin2θ이고 이는 지름2ρ와 같으므로 AB cos²θ=6입니다. △ABC에서 AC=28, ∠ABC=180°−2θ입니다. 코사인 법칙에 BC=AB+14, cos2θ=2cos²θ−1을 넣으면 AB=21/2, BC=49/2, cos²θ=4/7입니다. 넓이 AB·BC·sin2θ=147√3이므로 m+n=150입니다."]),
        en: Object.freeze(["Power of a point gives tangent lengths 6=√(3·12) from A and 20=√(16·25) from C. The tangent point on AB is AB−6 from B; equal tangents from B put the point on BC the same distance from B. Its distance from C is 20, so BC=AB+14.", "Let ∠BAD=2θ. The circle radius is 6tanθ. The distance between parallel tangents AD and BC is AB sin2θ, also the diameter 12tanθ, yielding AB cos²θ=6. In △ABC, AC=28 and ∠ABC=180°−2θ. The law of cosines with BC=AB+14 and cos2θ=2cos²θ−1 gives AB=21/2, BC=49/2, and cos²θ=4/7. The area AB·BC·sin2θ is 147√3, so m+n=150."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|12": Object.freeze({
      year: 2022, form: "I", question: 12, answer: "245",
      domainByLocale: Object.freeze({ "zh-Hans": "组合计数与范德蒙德恒等式", ko: "조합론과 반데르몬드 항등식", en: "Combinatorics and Vandermonde's identity" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["双重计数", "二项式恒等式", "最简比值"]), ko: Object.freeze(["이중계산", "이항계수 항등식", "기약비"]), en: Object.freeze(["double counting", "binomial identities", "reduced ratios"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["把S_n按公共元素x计数。固定x及集合大小k后，A、B都含x的选择数为C(n−1,k−1)²。因此S_n=nΣₖC(n−1,k−1)²=nC(2n−2,n−1)，其中最后一步是范德蒙德恒等式。", "代入n=2022与2021并约去阶乘，得到S₂₀₂₂/S₂₀₂₁=2·2022·4041/2021²。分子各因子与2021互素，所以已是最简比。模1000时分子余数为2·22·41≡804，分母余数为21²≡441；和为1245，所求余数245。"]),
        ko: Object.freeze(["공통 원소 x를 기준으로 S_n을 셉니다. x와 집합 크기 k를 고정하면 A,B가 모두 x를 포함하도록 고르는 수는 C(n−1,k−1)²입니다. 따라서 S_n=nΣₖC(n−1,k−1)²=nC(2n−2,n−1)이며 마지막 등식은 반데르몬드 항등식입니다.", "n=2022와2021을 대입하고 계승을 약분하면 S₂₀₂₂/S₂₀₂₁=2·2022·4041/2021²입니다. 분자의 인수들은 2021과 서로소이므로 기약비입니다. mod1000에서 분자는2·22·41≡804, 분모는21²≡441입니다. 합은1245이므로 나머지는245입니다."]),
        en: Object.freeze(["Count S_n by the common element x. For fixed x and set size k, there are C(n−1,k−1)² ordered pairs A,B both containing x. Hence S_n=nΣₖC(n−1,k−1)²=nC(2n−2,n−1) by Vandermonde's identity.", "Substituting n=2022 and 2021 and canceling factorials gives S₂₀₂₂/S₂₀₂₁=2·2022·4041/2021². The numerator factors are coprime to 2021, so this is reduced. Modulo 1000, the numerator is 2·22·41≡804 and the denominator is 21²≡441. Their sum is 1245, giving remainder 245."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|13": Object.freeze({
      year: 2022, form: "I", question: 13, answer: "392",
      domainByLocale: Object.freeze({ "zh-Hans": "循环小数与约分", ko: "순환소수와 기약분수", en: "Repeating decimals and reduced fractions" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["分母因数分类", "互素条件", "欧拉函数"]), ko: Object.freeze(["분모 약수 분류", "서로소 조건", "오일러 파이 함수"]), en: Object.freeze(["denominator-divisor cases", "coprimality", "Euler's totient function"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["每个四位循环小数都可写成k/9999，1≤k≤9999；而9999=3²·11·101。约分后为m/D，其中D|9999、m≤D且gcd(m,D)=1。反过来，每个这样的分数都来自k=m·9999/D。故要数所有能与某个9999因数D互素且不超过D的分子m。", "按3、11、101哪些整除m分类，并选最大且与m互素的D：若三者都不整除，贡献φ(9999)=6000；只有3整除，D=1111，贡献334；只有11整除，D=909，贡献55；只有101整除则D≤99<m，不贡献。若33|m但101不整除，D=101，仅m=33,66,99贡献3个；其他同时含101的倍数都超过可用D。总数6392，模1000余392。"]),
        ko: Object.freeze(["모든 네 자리 순환소수는 k/9999 (1≤k≤9999)로 쓸 수 있고 9999=3²·11·101입니다. 기약분수는 m/D 꼴이며 D|9999, m≤D, gcd(m,D)=1입니다. 역으로 이 조건을 만족하는 분수는 k=m·9999/D에서 얻어집니다. 따라서 어떤 9999의 약수 D보다 작거나 같고 D와 서로소인 분자 m을 셉니다.", "3,11,101 중 m을 나누는 소수에 따라 나누고 m과 서로소인 최대 D를 택합니다. 셋 다 나누지 않으면 φ(9999)=6000개, 3만 나누면 D=1111에서334개, 11만 나누면 D=909에서55개입니다. 101만 나누면 D≤99<m이라 불가능합니다. 33|m이나 101∤m이면 D=101이고 m=33,66,99의 세 개가 더해집니다. 총6392개, 나머지는392입니다."]),
        en: Object.freeze(["Every four-digit repeating decimal is k/9999 for 1≤k≤9999, and 9999=3²·11·101. In lowest terms it is m/D with D|9999, m≤D, and gcd(m,D)=1; conversely each such fraction comes from k=m·9999/D. Thus count numerators m that are at most some divisor D of 9999 and coprime to it.", "Classify by divisibility by 3, 11, and 101, choosing the largest divisor D coprime to m. If none divide m, there are φ(9999)=6000 choices. If only 3 divides m, D=1111 gives 334; if only 11 divides m, D=909 gives 55. If only 101 divides m then D≤99<m, impossible. If 33|m but 101∤m, D=101 permits 33,66,99, adding 3. The total is 6392, so the remainder is 392."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|14": Object.freeze({
      year: 2022, form: "I", question: 14, answer: "459",
      domainByLocale: Object.freeze({ "zh-Hans": "三角形与分割线", ko: "삼각형과 둘레 이등분선", en: "Triangles and perimeter-bisecting lines" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["中位线", "角平分线 방향", "丢番图方程"]), ko: Object.freeze(["중점 연결선", "각의 이등분선 방향", "디오판토스 방정식"]), en: Object.freeze(["midsegments", "angle-bisector directions", "Diophantine equations"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["设a=BC=219、b=CA、c=AB。经过AB中点M的等周分割线平行于C角平分线；同理，经过AC中点N的分割线平行于B角平分线。两条内角平分线的钝角为90°+A/2，锐角为90°−A/2。给定锐角30°，所以A=120°。", "由余弦定理，a²=b²+c²+bc。令p=b+c，则bc=p²−a²，且b,c为二次方程t²−pt+(p²−a²)的根，故判别式4a²−3p²=k²。可化为m²+3r²=146²，其中p=3r,k=3m；三角形条件给74≤r≤84。模7和模5分别限制r≡0,±3及0,±2，只剩r=77或80；77给出3529夹在59²与60²之间，不是平方，80则m=46。于是p=b+c=240，bc=9639，方程根为51和189。周长219+240=459。"]),
        ko: Object.freeze(["a=BC=219, b=CA, c=AB라 둡니다. AB의 중점 M을 지나는 등주 분할선은 C의 각 이등분선과 평행하고, AC의 중점 N을 지나는 선은 B의 각 이등분선과 평행함을 중점 연결로 보일 수 있습니다. 두 이등분선의 둔각은90°+A/2, 예각은90°−A/2입니다. 주어진 각이30°이므로 A=120°입니다.", "코사인 법칙에서 a²=b²+c²+bc입니다. p=b+c라 두면 bc=p²−a²이고 b,c는 t²−pt+(p²−a²)의 근이므로 판별식 4a²−3p²가 제곱수 k²여야 합니다. p=3r,k=3m으로 쓰면 m²+3r²=146², 삼각형 조건으로74≤r≤84입니다. mod7,mod5 조건을 결합하면 r=77 또는80만 남습니다. r=77은 m²=3529로 제곱수가 아니고 r=80이면 m=46입니다. 따라서 p=240, bc=9639이고 b,c는51,189입니다. 둘레는219+240=459입니다."]),
        en: Object.freeze(["Let a=BC=219, b=CA, c=AB. A perimeter-bisecting line through midpoint M of AB is parallel to the angle bisector at C; similarly, the line through midpoint N of AC is parallel to the bisector at B. Their obtuse angle is 90°+A/2, so their acute angle 90°−A/2 is 30°, forcing A=120°.", "By the law of cosines, a²=b²+c²+bc. Put p=b+c, so bc=p²−a²; b,c are roots of t²−pt+(p²−a²), whose discriminant 4a²−3p² must be k². Writing p=3r and k=3m gives m²+3r²=146², with 74≤r≤84 from triangle bounds. Modulo 7 and 5 leave r=77 or 80. The first gives m²=3529, not a square; the second gives m=46. Hence p=240, bc=9639, and b,c=51,189. The perimeter is 219+240=459."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2022|I|15": Object.freeze({
      year: 2022, form: "I", question: 15, answer: "33",
      domainByLocale: Object.freeze({ "zh-Hans": "三角代换与根式方程", ko: "삼각치환과 근호 방정식", en: "Trigonometric substitutions and radical equations" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["半角代换", "和角公式", "余弦倍角公式"]), ko: Object.freeze(["제곱근과 사인 치환", "덧셈 정리", "배각 공식"]), en: Object.freeze(["sine substitutions", "angle-addition formulas", "double-angle identities"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze(["将x=2sin²α、y=2sin²β、z=2sin²γ，其中角在(0°,90°]。则√(2x−xy)=2sinαcosβ，三式分别化为2sin(α+β)=1、2sin(β+γ)=√2、2sin(γ+α)=√3。各角和在(0°,180°]，对应和角为30°或150°、45°或135°、60°或120°。", "满足角范围的两组角分别是(α,β,γ)=(22.5°,7.5°,37.5°)及(67.5°,82.5°,52.5°)。第一组给1−x=cos45°、1−y=cos15°、1−z=cos75°。利用cos75°=sin15°，乘积为(√2/2)cos15°sin15°=√2/8；另一组只使乘积变号，所以平方相同。目标值为(√2/8)²=1/32，故m+n=33。"]),
        ko: Object.freeze(["x=2sin²α, y=2sin²β, z=2sin²γ로 치환하고 각은(0°,90°]에 둡니다. 그러면 √(2x−xy)=2sinαcosβ이고 세 식은 각각2sin(α+β)=1, 2sin(β+γ)=√2, 2sin(γ+α)=√3이 됩니다. 각의 합은(0°,180°]이므로 가능한 합은30° 또는150°, 45° 또는135°, 60° 또는120°입니다.", "범위를 만족하는 해는 (α,β,γ)=(22.5°,7.5°,37.5°)와 (67.5°,82.5°,52.5°)입니다. 첫 해에서 1−x=cos45°, 1−y=cos15°, 1−z=cos75°이며 cos75°=sin15°입니다. 곱은(√2/2)cos15°sin15°=√2/8이고 다른 해는 부호만 반대라 제곱은 같습니다. 목표값은1/32이므로 m+n=33입니다."]),
        en: Object.freeze(["Substitute x=2sin²α, y=2sin²β, z=2sin²γ with angles in (0°,90°]. Then √(2x−xy)=2sinαcosβ, and the equations become 2sin(α+β)=1, 2sin(β+γ)=√2, and 2sin(γ+α)=√3. Each angle sum lies in (0°,180°], so the possibilities are 30° or150°, 45° or135°, and60° or120°.", "The admissible angle triples are (22.5°,7.5°,37.5°) and (67.5°,82.5°,52.5°). In the first, 1−x=cos45°, 1−y=cos15°, and 1−z=cos75°=sin15°. Their product is (√2/2)cos15°sin15°=√2/8; the second branch changes only its sign, so the square is 1/32. Thus m+n=33."])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2022I/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|1": Object.freeze({
      year: 2025, form: "II", question: 1, answer: "468",
      domainByLocale: Object.freeze({ "zh-Hans": "坐标几何", ko: "좌표기하", en: "Coordinate geometry" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["距离公式", "三角形面积"]), ko: Object.freeze(["거리 공식", "삼각형의 넓이"]), en: Object.freeze(["distance formula", "triangle area"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "令直线上的A坐标为0。由AC=26、CE=31、AF=73、DF=33、BD=22，依次得到C=26、E=57、F=73、D=40、B=18，因此BE=39。",
          "设G=(x,y)。CG=40、DG=30给出(x−26)²+y²=1600和(x−40)²+y²=900。两式相减得28x−924=700，所以x=58；再代回得y²=576，高为24。",
          "以BE为底，△BGE的面积为(1/2)·39·24=468。"
        ]),
        ko: Object.freeze([
          "직선 위에서 A의 좌표를 0으로 둡니다. AC=26, CE=31, AF=73, DF=33, BD=22를 차례로 적용하면 C=26, E=57, F=73, D=40, B=18이므로 BE=39입니다.",
          "G=(x,y)라 두면 CG=40, DG=30에서 (x−26)²+y²=1600, (x−40)²+y²=900입니다. 두 식을 빼면 28x−924=700이므로 x=58입니다. 대입하면 y²=576이고 직선까지의 높이는 24입니다.",
          "BE를 밑변으로 보면 △BGE의 넓이는 (1/2)·39·24=468입니다."
        ]),
        en: Object.freeze([
          "Place A at coordinate 0 on the line. The given distances yield C=26, E=57, F=73, D=40, and B=18, so BE=39.",
          "Let G=(x,y). From CG=40 and DG=30, (x−26)²+y²=1600 and (x−40)²+y²=900. Subtracting gives 28x−924=700, so x=58. Substitution gives y²=576, hence the height above the line is 24.",
          "Using BE as the base, the area of △BGE is (1/2)·39·24=468."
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
          "令m=n+2，则n≡−2（mod m）。所以3(n+3)(n²+9)≡3·1·(4+9)=39（mod m）。原整除条件等价于m整除39。",
          "由于n为正整数，m=n+2≥3。39的正因数中不小于3的只有3、13、39，对应n=1、11、37。所求和为1+11+37=49。"
        ]),
        ko: Object.freeze([
          "m=n+2로 두면 n≡−2 (mod m)입니다. 따라서 3(n+3)(n²+9)≡3·1·(4+9)=39 (mod m)이고, 주어진 나눗셈 조건은 m이 39의 약수라는 조건과 같습니다.",
          "n은 양의 정수이므로 m=n+2≥3입니다. 39의 양의 약수 중 3 이상인 것은 3, 13, 39이고, 각각 n=1, 11, 37에 해당합니다. 합은 1+11+37=49입니다."
        ]),
        en: Object.freeze([
          "Set m=n+2, so n≡−2 (mod m). Then 3(n+3)(n²+9)≡3·1·(4+9)=39 (mod m). The divisibility condition is therefore equivalent to m dividing 39.",
          "Because n is positive, m=n+2≥3. The positive divisors of 39 that are at least 3 are 3, 13, and 39, giving n=1, 11, and 37. Their sum is 49."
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
          "先给中心十字的4条线段着色。对任一小正方形，若两条内部边中有j条红色，则两条外边必须补出2−j条红边，因此补法数为C(2,2−j)。",
          "按红色内部边的数量和位置分类：0条或4条红色有2种十字着色，每种只有1种补法；恰有1条或3条红色有8种着色，每种有4种补法，共32种；两条相邻红色有4种着色，每种有4种补法，共16种；两条相对红色有2种着色，每种有16种补法，共32种。",
          "总数为2+32+16+32=82。"
        ]),
        ko: Object.freeze([
          "먼저 가운데 십자 모양의 선분 4개를 색칠합니다. 작은 정사각형 하나에서 내부 두 변 중 빨간 변이 j개라면, 바깥 두 변에는 빨간 변이 2−j개 있어야 합니다. 가능한 보충 방법 수는 C(2, 2−j)입니다.",
          "빨간 내부 변의 개수와 위치로 나눕니다. 빨간 변이 0개 또는 4개인 십자 배치는 2가지이며 각각 보충 방법은 1가지입니다. 빨간 변이 1개 또는 3개인 배치는 8가지이고 각 4가지씩 보충되어 32가지입니다. 인접한 두 변이 빨간 배치는 4가지이며 각 4가지씩, 총 16가지입니다. 마주 보는 두 변이 빨간 배치는 2가지이며 각 16가지씩, 총 32가지입니다.",
          "따라서 전체 색칠 방법은 2+32+16+32=82가지입니다."
        ]),
        en: Object.freeze([
          "Color the four segments in the central cross first. In any small square, if j of its two interior sides are red, then 2−j of its two boundary sides must be red. There are C(2,2−j) ways to complete that square.",
          "Group the cross colorings by the number and placement of red arms. With 0 or 4 red arms there are 2 patterns, each with 1 completion. With 1 or 3 red arms there are 8 patterns, each with 4 completions, for 32. Two adjacent red arms give 4 patterns with 4 completions each, for 16. Two opposite red arms give 2 patterns with 16 completions each, for 32.",
          "The total is 2+32+16+32=82 colorings."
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
          "用换底公式，单个因子等于[(k²−1)/(k²−4)]·[ln(k+1)/ln k]。把所有k从4乘到63后，第二部分望远相消为ln64/ln4=3。",
          "第一部分分解为[(k−1)(k+1)]/[(k−2)(k+2)]。连乘时约去公共因子：∏(k−1)/∏(k−2)=62/2=31，∏(k+1)/∏(k+2)=5/65=1/13。因此总乘积为3·31/13=93/13，既约分数的分子与分母之和为106。"
        ]),
        ko: Object.freeze([
          "밑 변환 공식으로 각 인자를 [(k²−1)/(k²−4)]·[ln(k+1)/ln k]로 바꿉니다. k=4부터 63까지 곱하면 로그 부분은 망원곱으로 ln64/ln4=3입니다.",
          "나머지는 [(k−1)(k+1)]/[(k−2)(k+2)]입니다. 연속한 곱을 약분하면 ∏(k−1)/∏(k−2)=62/2=31이고, ∏(k+1)/∏(k+2)=5/65=1/13입니다. 따라서 전체 곱은 3·31/13=93/13이고, 기약분수의 분자와 분모의 합은 106입니다."
        ]),
        en: Object.freeze([
          "By change of base, each factor is [(k²−1)/(k²−4)]·[ln(k+1)/ln k]. Multiplying from k=4 through 63 makes the logarithmic factors telescope to ln64/ln4=3.",
          "The remaining product is [(k−1)(k+1)]/[(k−2)(k+2)]. Cancellation gives ∏(k−1)/∏(k−2)=62/2=31 and ∏(k+1)/∏(k+2)=5/65=1/13. Thus the product is 3·31/13=93/13, so the numerator and denominator sum to 106."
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
          "DEF是ABC的中位三角形，因此∠DFE=36°。圆周角定理给出小弧DE=72°。这个圆也是ABC的九点圆，G、H、J分别是从A、B、C向对边作高的垂足。",
          "因为DF平行AC、DG沿BC方向，∠FDG=36°，故小弧FG=72°。",
          "H和J都在以BC为直径的圆上；该圆的圆心是D，因此DB=DH=DJ=DC。△BDJ中∠DBJ=60°且DB=DJ，所以∠JDB=60°。△CDH中∠DCH=36°且DC=DH，所以∠HDC=108°。由图示的相邻顺序，∠JDH=180°−60°−108°=12°。这是原圆上的圆周角，故小弧HJ=24°。",
          "所求为72°+2·24°+3·72°=336°。"
        ]),
        ko: Object.freeze([
          "DEF는 ABC의 중점삼각형이므로 ∠DFE=36°입니다. 원주각 정리에 따라 작은 호 DE는 72°입니다. 이 원은 ABC의 구점원이기도 하며, G,H,J는 각각 A,B,C에서 대변에 내린 높이의 발입니다.",
          "DF∥AC이고 DG는 BC 방향이므로 ∠FDG=36°입니다. 따라서 작은 호 FG는 72°입니다.",
          "H와 J는 BC를 지름으로 하는 원 위에 있고, 그 원의 중심이 D이므로 DB=DH=DJ=DC입니다. △BDJ에서 ∠DBJ=60°이고 DB=DJ이므로 ∠JDB=60°입니다. △CDH에서는 ∠DCH=36°이고 DC=DH이므로 ∠HDC=108°입니다. 그림의 인접한 점 순서를 이용하면 ∠JDH=180°−60°−108°=12°입니다. 이 각은 원 위의 원주각이므로 작은 호 HJ는 24°입니다.",
          "따라서 구하는 값은 72°+2·24°+3·72°=336°입니다."
        ]),
        en: Object.freeze([
          "DEF is the medial triangle of ABC, so ∠DFE=36°. The inscribed angle theorem gives minor arc DE=72°. This circle is also the nine-point circle of ABC, and G,H,J are the feet of the altitudes from A,B,C, respectively.",
          "Since DF is parallel to AC and DG follows BC, ∠FDG=36°, so minor arc FG=72°.",
          "Both H and J lie on the circle with diameter BC, whose center is D; hence DB=DH=DJ=DC. In △BDJ, ∠DBJ=60° and DB=DJ, giving ∠JDB=60°. In △CDH, ∠DCH=36° and DC=DH, giving ∠HDC=108°. Using the adjacent order shown, ∠JDH=180°−60°−108°=12°. This is an inscribed angle on the original circle, so minor arc HJ=24°.",
          "The requested value is 72°+2·24°+3·72°=336°."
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
          "令半径15的圆心为(0,0)，取B=(15,0)。两圆在B处内切且半径分别为15、6，所以小圆圆心A=(9,0)；直径另一端C=(-15,0)。由AD垂直BC且D在大圆上，D=(9,12)。",
          "矩形的竖边垂直BC。设其顶点横坐标为9±a、纵坐标为±b，则a²+b²=36。题设的位置关系确定F=(9+a,b)、G=(9−a,b)、H=(9−a,−b)、E=(9+a,−b)。",
          "△DGF的底为2a、高为12−b，面积a(12−b)。△CHG的底为2b、高为24−a，面积b(24−a)。令两面积相等，消去−ab后得a=2b。结合a²+b²=36，得5b²=36。",
          "矩形面积为(2a)(2b)=8b²=288/5，因此m+n=288+5=293。"
        ]),
        ko: Object.freeze([
          "반지름 15인 원의 중심을 (0,0), B=(15,0)으로 둡니다. 반지름이 15와 6인 두 원이 B에서 내접하므로 작은 원의 중심은 A=(9,0)이고, 큰 원의 지름 반대편 끝은 C=(−15,0)입니다. AD⊥BC이고 D가 큰 원 위에 있으므로 D=(9,12)입니다.",
          "직사각형의 세로 변은 BC에 수직입니다. 꼭짓점의 좌표를 (9±a, ±b)로 두면 a²+b²=36입니다. 점의 위치 조건에 따라 F=(9+a,b), G=(9−a,b), H=(9−a,−b), E=(9+a,−b)입니다.",
          "△DGF의 밑변은 2a, 높이는 12−b이므로 넓이는 a(12−b)입니다. △CHG는 밑변이 2b, 높이가 24−a여서 넓이는 b(24−a)입니다. 두 넓이를 같게 놓으면 −ab 항이 소거되어 a=2b입니다. a²+b²=36에 대입하면 5b²=36입니다.",
          "직사각형 넓이는 (2a)(2b)=8b²=288/5이므로 m+n=288+5=293입니다."
        ]),
        en: Object.freeze([
          "Put the center of the radius-15 circle at (0,0) and B=(15,0). Internal tangency of the radius-6 circle places its center at A=(9,0); the other endpoint of the large circle's diameter is C=(−15,0). Since AD is perpendicular to BC and D lies on the large circle, D=(9,12).",
          "The rectangle's vertical sides are perpendicular to BC. Write its vertices with coordinates (9±a, ±b); then a²+b²=36. The stated placement gives F=(9+a,b), G=(9−a,b), H=(9−a,−b), and E=(9+a,−b).",
          "Triangle DGF has base 2a and height 12−b, so its area is a(12−b). Triangle CHG has base 2b and height 24−a, so its area is b(24−a). Equating these areas cancels −ab and gives a=2b. With a²+b²=36, this yields 5b²=36.",
          "The rectangle's area is (2a)(2b)=8b²=288/5, so m+n=288+5=293."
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
          "2025=3⁴·5²，因此它有(4+1)(2+1)=15个正因数，共有2¹⁵个子集。所选因数的最小公倍数等于2025，当且仅当子集中至少有一个数含因子3⁴，且至少有一个数含因子5²。",
          "15个因数中，不含3⁴的有12个，不含5²的有10个；两种条件都不满足的因数，其3的指数可取0至3共4种、5的指数可取0或1共2种，因此有8个。",
          "容斥得有利子集数为2¹⁵−2¹²−2¹⁰+2⁸。除以总数2¹⁵，概率化简为(128−16−4+1)/128=109/128。因此m+n=109+128=237。"
        ]),
        ko: Object.freeze([
          "2025=3⁴·5²이므로 양의 약수는 (4+1)(2+1)=15개이고, 부분집합은 모두 2¹⁵개입니다. 선택한 수들의 최소공배수가 2025가 되려면 부분집합에 3⁴를 인수로 갖는 수가 적어도 하나, 5²를 인수로 갖는 수가 적어도 하나 있어야 합니다.",
          "3⁴의 배수가 아닌 약수는 12개이므로 그런 수만 고르는 부분집합은 2¹²개입니다. 5²의 배수가 아닌 약수는 10개이므로 그 부분집합은 2¹⁰개입니다. 둘 다 아닌 약수는 3의 지수가 0~3, 5의 지수가 0~1인 4·2=8개입니다.",
          "포함·배제를 쓰면 조건을 만족하는 부분집합은 2¹⁵−2¹²−2¹⁰+2⁸개입니다. 전체 2¹⁵개로 나누면 확률은 (128−16−4+1)/128=109/128입니다. 따라서 m+n=109+128=237입니다."
        ]),
        en: Object.freeze([
          "Since 2025=3⁴·5², it has (4+1)(2+1)=15 positive divisors and 2¹⁵ subsets. A subset has lcm 2025 exactly when it contains a divisor with the full factor 3⁴ and a divisor with the full factor 5².",
          "There are 12 divisors not divisible by 3⁴, so 2¹² subsets avoid all of them. There are 10 divisors not divisible by 5², giving 2¹⁰ subsets. Divisors divisible by neither have 3-exponent 0 through 3 and 5-exponent 0 or 1, so there are 4·2=8; 2⁸ subsets avoid both requirements.",
          "Inclusion-exclusion gives 2¹⁵−2¹²−2¹⁰+2⁸ favorable subsets. Dividing by 2¹⁵ gives probability (128−16−4+1)/128=109/128. Thus m+n=109+128=237."
        ])
      }),
      review: Object.freeze({ answerChecked: true, independentDerivation: true, referenceReviewed: true, referenceUrl: "https://live.poshenloh.com/zh/past-contests/aime/2025II/solutions", reviewedOn: "2026-12-03" })
    }),
    "2025|II|8": Object.freeze({
      year: 2025, form: "II", question: 8, answer: "610",
      domainByLocale: Object.freeze({ "zh-Hans": "수 감각과 최적화", ko: "수 감각과 최적화", en: "Number sense and optimization" }),
      conceptsByLocale: Object.freeze({ "zh-Hans": Object.freeze(["그리디 알고리즘", "최적 조합", "나머지 분류"]), ko: Object.freeze(["그리디 알고리즘", "최적 조합", "나머지 분류"]), en: Object.freeze(["greedy algorithm", "optimal coin combinations", "residue casework"]) }),
      explanation: Object.freeze({
        "zh-Hans": Object.freeze([
          "设q=⌊N/25⌋、r=N mod 25。任一最优方案至多用9枚1分硬币（10枚可换1枚10分）和4枚10分硬币（5枚可换2枚25分），所以其非25分硬币总值至多49分。最优方案只能用q枚或q−1枚25分硬币。",
          "只用10分和1分硬币凑v分时，最少枚数为f(v)=⌊v/10⌋+(v mod 10)，贪心算法在余数r上正好达到这个数。若q≥1，唯一需要比较的替代方案是少用一枚25分硬币，再凑r+25分。",
          "当r的个位数字为0至4时，f(r+25)比f(r)多7枚；少用一枚25分硬币后仍多6枚，贪心更好。当个位数字为5至9时，f(r+25)比f(r)少2枚；连同少用的一枚25分硬币，替代方案少3枚。因此贪心失败恰在q≥1且r属于5–9或15–19。",
          "模25的这10个余数在1至1000中各出现40次，共400个；其中前10个值小于25、q=0，不属于失败情形。失败共有390个，成功数为1000−390=610。"
        ]),
        ko: Object.freeze([
          "q=⌊N/25⌋, r=N mod 25로 둡니다. 최적 조합에는 1센트 동전이 9개를 초과할 수 없습니다(10개를 10센트 동전 1개로 바꿀 수 있음). 10센트 동전도 4개를 초과할 수 없습니다(5개를 25센트 동전 2개로 바꿀 수 있음). 따라서 나머지 동전의 가치는 최대 49센트이고, 최적 조합은 25센트 동전을 q개 또는 q−1개 사용합니다.",
          "10센트와 1센트 동전만으로 v센트를 만드는 최소 동전 수는 f(v)=⌊v/10⌋+(v mod 10)입니다. 그리디는 나머지 r에 대해 이 최소를 달성합니다. q≥1일 때 비교할 대안은 25센트 동전을 하나 덜 쓰고 r+25센트를 만드는 조합뿐입니다.",
          "r의 일의 자리가 0~4이면 f(r+25)는 f(r)보다 7 크므로 25센트 동전 하나를 줄인 대안은 전체 동전 수가 6개 더 많습니다. 일의 자리가 5~9이면 f(r+25)는 f(r)보다 2 작아 대안이 전체 3개 적습니다. 따라서 그리디가 실패하는 경우는 q≥1이며 r=5~9 또는 15~19일 때입니다.",
          "1부터 1000까지 이 10개 나머지 값은 각각 40번 나타나므로 400개입니다. 다만 25 미만인 첫 10개는 q=0이라 실패가 아닙니다. 실패는 390개, 성공은 1000−390=610개입니다."
        ]),
        en: Object.freeze([
          "Let q=⌊N/25⌋ and r=N mod 25. An optimal collection uses at most 9 pennies (10 can be replaced by a dime) and at most 4 dimes (5 can be replaced by two quarters). Its dimes and pennies are therefore worth at most 49 cents, so an optimum uses either q quarters or q−1 quarters.",
          "For v cents made only with dimes and pennies, the minimum number is f(v)=⌊v/10⌋+(v mod 10), which greedy achieves on remainder r. When q≥1, the only alternative to check uses one fewer quarter and makes r+25 cents with dimes and pennies.",
          "If the units digit of r is 0–4, then f(r+25) exceeds f(r) by 7; after removing one quarter, the alternative still uses 6 more coins. If the units digit is 5–9, f(r+25) is 2 less than f(r), so the alternative uses 3 fewer coins overall. Greedy fails exactly when q≥1 and r is 5–9 or 15–19.",
          "Each of these 10 residues occurs 40 times in 1 through 1000, giving 400 candidates. The first 10 values are below 25 and have q=0, so they are not failures. There are 390 failures and 1000−390=610 successes."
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
          "令f(x)=sin(7πsin(5x))。其为0当且仅当7πsin(5x)是π的整数倍，即sin(5x)=k/7，其中k为−7至7的整数。区间0<x<2π对应5x走过五个完整周期。",
          "k=0时，5x为π至9π的整数倍，共9个解。对k=±1,…,±6，每个水平值在每周期出现两次，共12·10=120个解。对k=±7，分别是正负波峰，每个在五个周期中出现5次，共10个解。因此n=9+120+10=139。",
          "求导得f′(x)=35πcos(7πsin(5x))cos(5x)。在零点处，第一余弦因子等于±1而不为0，所以水平切线要求cos(5x)=0，即sin(5x)=±1。这样的点正是上述10个极值点，故t=10。最终n+t=139+10=149。"
        ]),
        ko: Object.freeze([
          "f(x)=sin(7πsin(5x))가 0이 되는 조건은 7πsin(5x)가 π의 정수배인 것입니다. 따라서 sin(5x)=k/7이고 k는 −7부터 7까지의 정수입니다. 0<x<2π이면 5x는 정확히 다섯 주기를 돕니다.",
          "k=0이면 5x가 π, 2π, …, 9π여서 해가 9개입니다. k=±1,…,±6의 12개 높이는 주기마다 각각 두 번 만나므로 120개입니다. k=±7은 파동의 극값이고 각각 다섯 번씩 나타나므로 10개입니다. 따라서 n=9+120+10=139입니다.",
          "도함수는 f′(x)=35πcos(7πsin(5x))cos(5x)입니다. 영점에서는 첫 번째 코사인 인자가 ±1이므로 수평 접선이 되려면 cos(5x)=0이어야 합니다. 이는 sin(5x)=±1인 10개의 극값에서만 성립하므로 t=10입니다. 답은 n+t=139+10=149입니다."
        ]),
        en: Object.freeze([
          "The equation sin(7πsin(5x))=0 holds exactly when 7πsin(5x) is an integer multiple of π. Thus sin(5x)=k/7 for an integer k from −7 to 7. As x runs from 0 to 2π, 5x completes five periods.",
          "For k=0, 5x is π, 2π, …, 9π, giving 9 solutions. Each of the 12 levels k=±1,…,±6 is reached twice per period, giving 120 solutions. The two extreme levels k=±7 each occur 5 times, for 10 more. Hence n=9+120+10=139.",
          "Differentiating gives f′(x)=35πcos(7πsin(5x))cos(5x). At a zero, the first cosine factor is ±1, so a horizontal tangent requires cos(5x)=0, or sin(5x)=±1. These are exactly the 10 extrema counted above, so t=10 and n+t=139+10=149."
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
          "条件等价于没有三把连续椅子都被占用，所以8把占用椅子组成若干个长度为1或2的极大区块。设区块数为m，则其中8−m个是长度2的区块、2m−8个是长度1的区块，因此4≤m≤8。",
          "先从m个区块中选出8−m个双人区块，有C(m,8−m)种。8把空椅子形成包含两端在内的9个空隙，m个区块必须占据不同空隙，选法为C(9,m)。",
          "所以N=Σ[m=4至8] C(m,8−m)C(9,m)=1·126+10·126+15·84+7·36+1·9=2907。除以1000的余数为907。"
        ]),
        ko: Object.freeze([
          "조건은 세 개 연속한 의자가 모두 선택되지 않는다는 뜻입니다. 따라서 선택된 8개 의자는 길이 1 또는 2인 연속 블록들로 나뉩니다. 블록 수를 m이라 하면 길이 2인 블록은 8−m개, 길이 1인 블록은 2m−8개이므로 4≤m≤8입니다.",
          "m개 블록 중 길이 2인 블록을 고르는 방법은 C(m, 8−m)가지입니다. 비어 있는 의자 8개가 양 끝을 포함해 9개의 틈을 만들고, 각 블록은 서로 다른 틈에 하나씩 놓이므로 배치 방법은 C(9,m)가지입니다.",
          "따라서 N=Σ[m=4부터 8] C(m,8−m)C(9,m)=1·126+10·126+15·84+7·36+1·9=2907입니다. 1000으로 나눈 나머지는 907입니다."
        ]),
        en: Object.freeze([
          "The rule means no three consecutive chairs are all occupied. Thus the 8 occupied chairs form maximal blocks of length 1 or 2. If there are m blocks, then 8−m are pairs and 2m−8 are singles, so 4≤m≤8.",
          "Choose which 8−m of the m blocks are pairs in C(m,8−m) ways. The 8 empty chairs create 9 gaps, including the ends; place the m blocks in distinct gaps in C(9,m) ways.",
          "Therefore N=Σ[m=4 to 8] C(m,8−m)C(9,m)=1·126+10·126+15·84+7·36+1·9=2907. The remainder modulo 1000 is 907."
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
          "在正24边形中，两条弦等长当且仅当它们跨过相同的顶点步数。固定步长k（1≤k≤12），把每个顶点与沿两个方向相距k步的顶点相连；所选12条线段必须构成该图的完美匹配。",
          "若k<12，图分成d=gcd(24,k)个互不相交的环，每个环长为24/d。偶环恰有两种交替完美匹配，奇环没有。因此该步长贡献2ᵈ（环长为偶数时），否则贡献0。",
          "逐一计算：k=1,5,7,11各贡献2；k=2,10各贡献4；k=3,9各贡献8；k=4贡献16；k=6贡献64；k=8的环长为3，贡献0；k=12时是12条互不相交的直径，贡献1。总数为8+8+16+16+64+0+1=113。"
        ]),
        ko: Object.freeze([
          "정24각형에서 두 현의 길이가 같은 것은 두 현이 꼭짓점 기준으로 같은 간격을 건너뛸 때뿐입니다. 공통 간격을 k (1≤k≤12)라 두고 각 꼭짓점을 양방향으로 k칸 떨어진 꼭짓점과 연결합니다. 12개 선분 선택은 이 그래프의 완전 매칭입니다.",
          "k<12이면 그래프는 d=gcd(24,k)개의 서로소인 순환으로 나뉘고 각 순환의 길이는 24/d입니다. 짝수 길이 순환은 번갈아 변을 고르는 완전 매칭이 2개이고, 홀수 길이 순환은 완전 매칭이 없습니다. 따라서 해당 k의 기여는 짝수 순환일 때 2ᵈ, 아니면 0입니다.",
          "각 k의 기여는 k=1,5,7,11에서 각각 2, k=2,10에서 각각 4, k=3,9에서 각각 8, k=4에서 16, k=6에서 64, k=8에서 0입니다. k=12는 지름만 가능하므로 1입니다. 합은 8+8+16+16+64+0+1=113입니다."
        ]),
        en: Object.freeze([
          "In a regular 24-gon, two chords have equal length exactly when they skip the same number of vertices. Fix a step k from 1 to 12 and connect each vertex to the vertices k steps away in either direction. The 12 chosen segments must form a perfect matching of this graph.",
          "For k<12, the graph is a union of d=gcd(24,k) disjoint cycles, each of length 24/d. An even cycle has two alternating perfect matchings; an odd cycle has none. Thus this step contributes 2ᵈ if the cycle length is even, and 0 otherwise.",
          "The contributions are 2 each for k=1,5,7,11; 4 each for k=2,10; 8 each for k=3,9; 16 for k=4; 64 for k=6; 0 for k=8, whose cycles have length 3; and 1 for k=12, where the diameters force the matching. Their sum is 8+8+16+16+64+0+1=113."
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
          "令rᵢ=A₁Aᵢ（2≤i≤11），并设公共角为θ。由cosθ=12/13得sinθ=5/13；面积条件给出(1/2)rᵢrᵢ₊₁(5/13)=1，因此每个相邻乘积rᵢrᵢ₊₁=26/5。相邻乘积恒定迫使长度交替为a,b,a,b,…，且ab=26/5；于是r₂=a、r₁₁=b。",
          "由余弦定理，各中间边长s相同，且s²=a²+b²−2ab(12/13)=(a+b)²−20。令u=a+b。周长包括9条中间边和两条首尾边，所以9√(u²−20)+u=20。",
          "平方整理得4u²+2u−101=0。取正根u=(9√5−1)/4。于是A₁A₂+A₁A₁₁=u，故m=9,n=5,p=1,q=4，所求和为19。"
        ]),
        ko: Object.freeze([
          "rᵢ=A₁Aᵢ (2≤i≤11), 공통각을 θ라 둡니다. cosθ=12/13이므로 sinθ=5/13이고 넓이 조건은 (1/2)rᵢrᵢ₊₁(5/13)=1입니다. 따라서 모든 인접한 곱 rᵢrᵢ₊₁=26/5가 같습니다. 이에 따라 길이는 a,b,a,b,…로 번갈아 나오고 ab=26/5입니다. 특히 r₂=a, r₁₁=b입니다.",
          "코사인 법칙에 따라 중간 변의 길이 s는 모두 같고 s²=a²+b²−2ab(12/13)=(a+b)²−20입니다. u=a+b라 두면 둘레는 중간 변 9개와 첫 변·끝 변의 합이므로 9√(u²−20)+u=20입니다.",
          "제곱하여 정리하면 4u²+2u−101=0이고 양의 해는 u=(9√5−1)/4입니다. 따라서 A₁A₂+A₁A₁₁=u이므로 m=9, n=5, p=1, q=4이고 합은 19입니다."
        ]),
        en: Object.freeze([
          "Let rᵢ=A₁Aᵢ for 2≤i≤11, and let the common angle be θ. Since cosθ=12/13, sinθ=5/13. Each area condition gives (1/2)rᵢrᵢ₊₁(5/13)=1, so every adjacent product is 26/5. The radii must alternate a,b,a,b,… with ab=26/5; in particular r₂=a and r₁₁=b.",
          "By the law of cosines, each of the nine intermediate sides has the same length s, with s²=a²+b²−2ab(12/13)=(a+b)²−20. Let u=a+b. The perimeter consists of those nine sides plus the two endpoint lengths, so 9√(u²−20)+u=20.",
          "Squaring and simplifying gives 4u²+2u−101=0. The positive root is u=(9√5−1)/4. Thus A₁A₂+A₁A₁₁=u, so m=9, n=5, p=1, q=4, and the requested sum is 19."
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
          "作代换yₖ=(2xₖ−1)/(xₖ+1)。代入原递推并化简得yₖ₊₁=yₖ(yₖ−1)。初值y₁=13/12。令dₖ=12^(2^(k−1))，可写yₖ=cₖ/dₖ，其中c₁=13且cₖ₊₁=cₖ(cₖ−dₖ)。由于dₖ是12的倍数，而c₁与12互质，递推保持cₖ与12互质，故gcd(cₖ,dₖ)=1。",
          "反解得到xₖ=(dₖ+cₖ)/(2dₖ−cₖ)。分子、分母的公因数必整除它们的线性组合3dₖ与3cₖ，因此只能是3的因数；但dₖ被3整除而cₖ不被3整除，所以分子不被3整除，分数已约至最简。于是m+n=3dₖ；当k=2025时为3·12^(2^2024)。",
          "模8下该幂为0。模125下，2^2024≡16 (mod 100)，所以12^(2^2024)≡12^16≡41 (mod 125)。同时它模8为0，故由中国剩余定理得其模1000余数为416。最终m+n≡3·416=1248≡248 (mod 1000)。"
        ]),
        ko: Object.freeze([
          "yₖ=(2xₖ−1)/(xₖ+1)로 치환하면 원래 점화식은 yₖ₊₁=yₖ(yₖ−1)로 바뀝니다. y₁=13/12입니다. dₖ=12^(2^(k−1))라 두면 yₖ=cₖ/dₖ로 쓸 수 있고, c₁=13, cₖ₊₁=cₖ(cₖ−dₖ)입니다. dₖ는 12의 배수이고 c₁은 12와 서로소이므로 cₖ도 12와 서로소를 유지하여 gcd(cₖ,dₖ)=1입니다.",
          "치환을 풀면 xₖ=(dₖ+cₖ)/(2dₖ−cₖ)입니다. 분자와 분모의 공약수는 선형결합 3dₖ와 3cₖ를 나누어야 하므로 3의 약수여야 합니다. dₖ는 3의 배수지만 cₖ는 아니므로 분자는 3의 배수가 아니고, 이 분수는 기약입니다. 따라서 m+n=3dₖ=3·12^(2^2024)입니다.",
          "이 거듭제곱은 법 8에서 0입니다. 법 125에서는 2^2024≡16 (mod 100)이므로 12^(2^2024)≡12^16≡41 (mod 125)입니다. 중국인의 나머지 정리에 따라 법 1000의 나머지는 416입니다. 따라서 m+n≡3·416=1248≡248 (mod 1000)입니다."
        ]),
        en: Object.freeze([
          "Set yₖ=(2xₖ−1)/(xₖ+1). Substitution into the recurrence simplifies to yₖ₊₁=yₖ(yₖ−1), with y₁=13/12. Let dₖ=12^(2^(k−1)) and write yₖ=cₖ/dₖ. Then c₁=13 and cₖ₊₁=cₖ(cₖ−dₖ). Because dₖ is divisible by 12 and c₁ is coprime to 12, every cₖ remains coprime to 12; hence gcd(cₖ,dₖ)=1.",
          "Solving for xₖ gives xₖ=(dₖ+cₖ)/(2dₖ−cₖ). Any common divisor of numerator and denominator must divide their linear combinations 3dₖ and 3cₖ, so it divides 3. Since dₖ is divisible by 3 but cₖ is not, the numerator is not divisible by 3, and the fraction is reduced. Therefore m+n=3dₖ=3·12^(2^2024).",
          "This power is 0 modulo 8. Modulo 125, 2^2024≡16 (mod 100), so 12^(2^2024)≡12^16≡41 (mod 125). The Chinese remainder theorem gives 12^(2^2024)≡416 (mod 1000), hence m+n≡3·416=1248≡248 (mod 1000)."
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
          "AK=AL=KL=14，所以△AKL为等边三角形。令α=∠BAK、β=∠LAC，则AB=28cosα、AC=28cosβ，因为K、L分别在相应边的垂直平分线上。由直角三角形ABC及BC=38，得cos²α+cos²β=361/196，从而cos2α+cos2β=165/98。",
          "根据点位关系，若射线AL先于AK，会导致α、β均大于60°，进而AB、AC均小于14，与AB²+AC²=38²矛盾。因此α+β=30°。和化积给出√3 cos(α−β)=165/98，所以cos(α−β)=55√3/98。",
          "把四边形面积写成[ABC]−[ABK]−[ACL]−[AKL]。[ABC]=196(cos(α−β)+cos(α+β))=208√3；[ABK]+[ACL]=196sin(α+β)cos(α−β)=55√3；[AKL]=49√3。",
          "所以[BKLC]=208√3−55√3−49√3=104√3，故n=104。"
        ]),
        ko: Object.freeze([
          "AK=AL=KL=14이므로 △AKL은 정삼각형입니다. α=∠BAK, β=∠LAC라 두면 K와 L이 각각 해당 변의 수직이등분선 위에 있으므로 AB=28cosα, AC=28cosβ입니다. 직각삼각형 ABC와 BC=38에서 cos²α+cos²β=361/196, 따라서 cos2α+cos2β=165/98입니다.",
          "점의 위치상 AL이 AK보다 먼저 놓이면 α와 β가 모두 60°보다 커져 AB, AC가 모두 14보다 작아지고, AB²+AC²=38²와 모순입니다. 그러므로 α+β=30°입니다. 합을 곱으로 바꾸면 √3 cos(α−β)=165/98이므로 cos(α−β)=55√3/98입니다.",
          "사각형 넓이는 [ABC]−[ABK]−[ACL]−[AKL]입니다. [ABC]=196(cos(α−β)+cos(α+β))=208√3이고, [ABK]+[ACL]=196sin(α+β)cos(α−β)=55√3입니다. 정삼각형 넓이 [AKL]=49√3입니다.",
          "따라서 [BKLC]=208√3−55√3−49√3=104√3이므로 n=104입니다."
        ]),
        en: Object.freeze([
          "Since AK=AL=KL=14, triangle AKL is equilateral. Let α=∠BAK and β=∠LAC. The equal distances place K and L on the perpendicular bisectors of AB and AC, giving AB=28cosα and AC=28cosβ. From the right triangle ABC with BC=38, cos²α+cos²β=361/196, hence cos2α+cos2β=165/98.",
          "The stated interior placement rules out AL occurring before AK from AB toward AC: then both α and β exceed 60°, forcing AB and AC below 14, contrary to AB²+AC²=38². Thus α+β=30°. A sum-to-product identity gives √3 cos(α−β)=165/98, so cos(α−β)=55√3/98.",
          "Decompose the quadrilateral area as [ABC]−[ABK]−[ACL]−[AKL]. We get [ABC]=196(cos(α−β)+cos(α+β))=208√3, [ABK]+[ACL]=196sin(α+β)cos(α−β)=55√3, and [AKL]=49√3.",
          "Therefore [BKLC]=208√3−55√3−49√3=104√3, so n=104."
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
          "令x=2z、k=2t²（t>0），并设a=3、b=6、c=7。除去正因子后，f(2z)与8(z−a²)(z−b²)(z−c²)(z−t²)/z相同。若最小值为h，则乘以z并减去h后得到首一四次多项式P(z)=(z−a²)(z−b²)(z−c²)(z−t²)−(h/8)z。",
          "最小值在两个不同正数处达到，因此P在正轴上有两个不同的偶重根。四次首一多项式只能是P(z)=(z²−Sz+Q)²。比较系数：2S=a²+b²+c²+t²，Q=abct；再比较z²项并整理，得到(a²+t²−b²−c²)²−4(at−bc)²=0。",
          "差平方分解为[(t+a)²−(b+c)²][(t−a)²−(b−c)²]=0。代入a=3,b=6,c=7，正根t为2、4、10。故k=2t²分别为8、32、200；题目说明恰有三个这样的k，因此其和为240。"
        ]),
        ko: Object.freeze([
          "x=2z, k=2t²(t>0)로 바꾸고 a=3,b=6,c=7이라 둡니다. 양의 인자를 정리하면 f(2z)는 8(z−a²)(z−b²)(z−c²)(z−t²)/z와 같습니다. 최솟값을 h라 할 때, 양변에 z를 곱해 얻는 다항식 P(z)=(z−a²)(z−b²)(z−c²)(z−t²)−(h/8)z는 모든 양의 z에서 0 이상입니다.",
          "서로 다른 두 양수에서 최솟값을 가지므로 P는 양의 축에서 서로 다른 두 중근을 갖습니다. 4차 최고차항 계수가 1이므로 P(z)=(z²−Sz+Q)²입니다. 계수 비교로 2S=a²+b²+c²+t², Q=abct를 얻습니다. z² 계수까지 비교해 정리하면 (a²+t²−b²−c²)²−4(at−bc)²=0입니다.",
          "차의 제곱으로 인수분해하면 [(t+a)²−(b+c)²][(t−a)²−(b−c)²]=0입니다. a=3,b=6,c=7을 대입하면 양의 t는 2,4,10입니다. 따라서 k=2t²는 8,32,200이고, 조건상 세 값 모두 해당하므로 합은 240입니다."
        ]),
        en: Object.freeze([
          "Set x=2z and k=2t² with t>0, and let a=3, b=6, c=7. Up to a positive factor, f(2z)=8(z−a²)(z−b²)(z−c²)(z−t²)/z. If the minimum is h, then P(z)=(z−a²)(z−b²)(z−c²)(z−t²)−(h/8)z is a monic quartic nonnegative for positive z.",
          "The minimum occurs at two distinct positive inputs, so P has two distinct positive roots of even multiplicity. It must be P(z)=(z²−Sz+Q)². Comparing coefficients gives 2S=a²+b²+c²+t² and Q=abct. Comparing the z² coefficients as well and simplifying yields (a²+t²−b²−c²)²−4(at−bc)²=0.",
          "Factor the difference of squares as [(t+a)²−(b+c)²][(t−a)²−(b−c)²]=0. With a=3, b=6, c=7, the positive possibilities are t=2,4,10, so k=2t² is 8,32,200. The problem states there are exactly three such values, so their sum is 240."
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
          "令 d = b + 7。按位权展开后，17_b = b + 7 = d，97_b = 9b + 7 = 9d − 56。",
          "题目要求 17_b 整除 97_b，因此等价于 d 整除 56。",
          "因为 b 是大于 9 的整数，所以 d = b + 7 > 16。56 大于 16 的正因数只有 28 和 56。",
          "于是 b = 21 或 49，所求和为 21 + 49 = 70。"
        ]),
        ko: Object.freeze([
          "d = b + 7로 둡니다. 자릿값으로 전개하면 17_b = b + 7 = d, 97_b = 9b + 7 = 9d − 56입니다.",
          "17_b가 97_b의 약수라는 조건은 d가 56의 약수라는 조건과 같습니다.",
          "b는 9보다 큰 정수이므로 d = b + 7 > 16입니다. 56보다 크고 16보다 큰 양의 약수는 28과 56뿐입니다.",
          "따라서 b = 21 또는 49이고, 구하는 합은 21 + 49 = 70입니다."
        ]),
        en: Object.freeze([
          "Let d = b + 7. Expanding by place value gives 17_b = b + 7 = d and 97_b = 9b + 7 = 9d − 56.",
          "The condition that 17_b divides 97_b is therefore equivalent to d dividing 56.",
          "Since b is an integer greater than 9, d = b + 7 > 16. The positive divisors of 56 greater than 16 are 28 and 56.",
          "Thus b = 21 or 49, and the required sum is 21 + 49 = 70."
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
          "设从 A 指向 B、C 的向量分别为 u、v。由线段长度可得 AB = 28，AC = 91；所以 D、F 分别是 u、v 的 ¹⁄₇ 倍，E、G 分别是 ⁵⁄₇ 倍。",
          "共用顶角 A 的三角形面积按两邻边的乘积缩放，因此 [ADF] = ¹⁄₄₉[ABC]，[AEG] = ²⁵⁄₄₉[ABC]。两者之差就是 [DEGF] = ²⁴⁄₄₉[ABC] = 288，故 [ABC] = 588。",
          "由对称点的定义，M = (2v − u)/7，N = (10u − 5v)/7。对七边形 A-F-N-B-C-E-M 使用鞋带公式；各相邻顶点的叉积相加后，除 u×v 外的项相互抵消。",
          "所以七边形面积为 ½|u×v|，恰好等于三角形 ABC 的面积，即 588。"
        ]),
        ko: Object.freeze([
          "A에서 B, C로 향하는 벡터를 각각 u, v라고 둡니다. AB = 28, AC = 91이므로 D와 F는 각각 u, v의 ¹⁄₇배이고, E와 G는 각각 ⁵⁄₇배입니다.",
          "꼭짓점 A를 공유하는 두 삼각형의 넓이는 두 변의 곱에 비례합니다. 따라서 [ADF] = ¹⁄₄₉[ABC], [AEG] = ²⁵⁄₄₉[ABC]입니다. 두 넓이의 차인 [DEGF] = ²⁴⁄₄₉[ABC] = 288이므로 [ABC] = 588입니다.",
          "대칭점의 정의에 따라 M = (2v − u)/7, N = (10u − 5v)/7입니다. 칠각형 A-F-N-B-C-E-M에 신발끈 공식을 적용하면, 이웃한 꼭짓점 벡터의 외적을 더한 값에서 u×v만 남고 나머지 항은 서로 없어집니다.",
          "따라서 칠각형의 넓이는 ½|u×v|로, 삼각형 ABC의 넓이와 같습니다. 답은 588입니다."
        ]),
        en: Object.freeze([
          "Let u and v be the vectors from A to B and from A to C. Since AB = 28 and AC = 91, D and F are ¹⁄₇ of u and v, while E and G are ⁵⁄₇ of those vectors.",
          "Areas of triangles sharing angle A scale with the product of their adjacent side lengths. Thus [ADF] = ¹⁄₄₉[ABC] and [AEG] = ²⁵⁄₄₉[ABC]. Their difference is [DEGF] = ²⁴⁄₄₉[ABC] = 288, so [ABC] = 588.",
          "The reflection definitions give M = (2v − u)/7 and N = (10u − 5v)/7. Applying the shoelace formula to A-F-N-B-C-E-M makes the neighboring cross-product terms cancel, leaving only u×v.",
          "The heptagon therefore has area ½|u×v|, the same as triangle ABC. The answer is 588."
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
          "先按三种口味的人数分类。人数必须是和为 9 的三个正整数，并且严格递减；可能的有序三元组只有 (6,2,1)、(5,3,1)、(4,3,2)。",
          "对固定人数 (c,v,s)，把三种口味分给九名不同队员的方法数为 9!/(c!v!s!)。三种分配分别有 252、504、1260 种。",
          "总数为 252 + 504 + 1260 = 2016。除以 1000 后的余数是 16。"
        ]),
        ko: Object.freeze([
          "먼저 맛별 인원수로 나눕니다. 합이 9인 세 양의 정수가 엄격히 감소해야 하므로 가능한 순서쌍은 (6,2,1), (5,3,1), (4,3,2)뿐입니다.",
          "인원수가 (c,v,s)로 정해지면 서로 다른 아홉 명에게 맛을 배정하는 방법은 9!/(c!v!s!)입니다. 세 경우의 방법 수는 각각 252, 504, 1260입니다.",
          "모두 더하면 252 + 504 + 1260 = 2016입니다. 1000으로 나눈 나머지는 16입니다."
        ]),
        en: Object.freeze([
          "Group the assignments by flavor counts. The counts must be three strictly decreasing positive integers summing to 9, so the only ordered triples are (6,2,1), (5,3,1), and (4,3,2).",
          "For fixed counts (c,v,s), the nine distinct players can be assigned in 9!/(c!v!s!) ways. The three cases contribute 252, 504, and 1260 assignments.",
          "The total is 252 + 504 + 1260 = 2016. Its remainder upon division by 1000 is 16."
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
          "将左边因式分解：12x² − xy − 6y² = (3x + 2y)(4x − 3y)。因此解落在两条直线上：4x = 3y 或 3x = −2y。",
          "第一条直线的整数点可写成 (x,y) = (3t,4t)。由坐标范围得 |4t| ≤ 100，所以 −25 ≤ t ≤ 25，共 51 对。",
          "第二条直线的整数点可写成 (x,y) = (2t,−3t)。由 |3t| ≤ 100 得 −33 ≤ t ≤ 33，共 67 对。",
          "两组只共同包含原点，因此总数为 51 + 67 − 1 = 117。"
        ]),
        ko: Object.freeze([
          "좌변을 인수분해하면 12x² − xy − 6y² = (3x + 2y)(4x − 3y)입니다. 따라서 해는 4x = 3y 또는 3x = −2y인 두 직선 위에 있습니다.",
          "첫 번째 직선의 정수점은 (x, y) = (3t, 4t)로 나타냅니다. 좌표 범위에서 |4t| ≤ 100이므로 −25 ≤ t ≤ 25이고, 51쌍입니다.",
          "두 번째 직선은 (x, y) = (2t, −3t)입니다. |3t| ≤ 100이므로 −33 ≤ t ≤ 33이고, 67쌍입니다.",
          "두 집합은 원점 하나만 공유하므로 중복을 한 번 빼면 51 + 67 − 1 = 117쌍입니다."
        ]),
        en: Object.freeze([
          "Factor the left side: 12x² − xy − 6y² = (3x + 2y)(4x − 3y). Every solution lies on 4x = 3y or 3x = −2y.",
          "The integer points on the first line are (x, y) = (3t, 4t). The coordinate bounds require |4t| ≤ 100, so −25 ≤ t ≤ 25, giving 51 pairs.",
          "The second line gives (x, y) = (2t, −3t). Since |3t| ≤ 100, −33 ≤ t ≤ 33, giving 67 pairs.",
          "The two sets share only the origin. Subtracting that one overlap gives 51 + 67 − 1 = 117 pairs."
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
          "圆与两条平行底边都相切，梯形高为 2·3 = 6。由面积 ½(r+s)·6 = 72，得到 r+s = 24。",
          "四边形有内切圆时，两组对边长度和相等，所以两腰之和也等于 r+s = 24。梯形为等腰梯形，故每条腰长为 12。",
          "从短底边端点向长底边作垂线，直角三角形的高为 6，水平边为 |r−s|/2，斜边为 12。因此 (r−s)²/4 = 12²−6² = 108，即 (r−s)² = 432。",
          "利用 r²+s² = ((r+s)²+(r−s)²)/2，得到 (24²+432)/2 = 504。"
        ]),
        ko: Object.freeze([
          "원이 두 평행한 밑변에 모두 접하므로 사다리꼴의 높이는 2·3 = 6입니다. 넓이 식 ½(r+s)·6 = 72에서 r+s = 24를 얻습니다.",
          "내접원이 있는 사각형은 마주 보는 변의 길이 합이 같습니다. 따라서 두 옆변의 합도 24이고, 이등변사다리꼴이므로 각 옆변은 12입니다.",
          "짧은 밑변의 끝에서 긴 밑변에 수선을 내리면 높이 6, 밑변 차의 절반 |r−s|/2, 빗변 12인 직각삼각형이 생깁니다. 피타고라스 정리로 (r−s)²/4 = 12²−6² = 108, 즉 (r−s)² = 432입니다.",
          "r²+s² = ((r+s)²+(r−s)²)/2를 사용하면 (24²+432)/2 = 504입니다."
        ]),
        en: Object.freeze([
          "The circle is tangent to both parallel bases, so the trapezoid's height is 2·3 = 6. Its area equation ½(r+s)·6 = 72 gives r+s = 24.",
          "In a tangential quadrilateral, opposite side lengths have equal sums. Thus the two legs also sum to 24; since they are equal, each leg is 12.",
          "Drop a perpendicular from an endpoint of the shorter base. The resulting right triangle has height 6, horizontal leg |r−s|/2, and hypotenuse 12. Thus (r−s)²/4 = 12²−6² = 108, so (r−s)² = 432.",
          "Using r²+s² = ((r+s)²+(r−s)²)/2 gives (24²+432)/2 = 504."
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
          "一个数被 22 整除，必须同时被 2 和 11 整除。按 11 的判定法，奇数位数字和与偶数位数字和之差是 11 的倍数。两组各有四个数字，差为偶数且绝对值不超过 16，因此只能相等；每组数字和都是 18。",
          "奇数位数字的四元素子集共有八个：{1,2,7,8}、{1,3,6,8}、{1,4,5,8}、{1,4,6,7}、{2,3,5,8}、{2,3,6,7}、{2,4,5,7}、{3,4,5,6}。每个子集的补集也有四个数字，且恰有两个偶数。",
          "固定一个子集后，奇数位有 4! 种排列。补集放在偶数位时，末位要选偶数，有 2 种；其余三个数字有 3! 种排列。因此每个子集贡献 4!·2·3! = 288 个数。",
          "所以 N = 8·288 = 2304，所求差为 2304 − 2025 = 279。"
        ]),
        ko: Object.freeze([
          "22의 배수는 2와 11의 배수여야 합니다. 11의 배수 판정법에 따라 홀수 번째 자리 숫자의 합과 짝수 번째 자리 숫자의 합의 차는 11의 배수입니다. 두 합의 차는 짝수이고 절댓값이 16 이하이므로 0이어야 합니다. 따라서 각 자리 묶음의 합은 18입니다.",
          "홀수 자리에 놓일 수 있는 합 18의 네 숫자 집합은 {1,2,7,8}, {1,3,6,8}, {1,4,5,8}, {1,4,6,7}, {2,3,5,8}, {2,3,6,7}, {2,4,5,7}, {3,4,5,6}의 8가지입니다. 각 여집합에는 짝수가 정확히 두 개 있습니다.",
          "집합 하나를 고정하면 홀수 자리는 4!가지로 배열합니다. 짝수 자리에서는 일의 자리에 짝수를 놓는 방법이 2가지이고, 나머지 세 자리는 3!가지입니다. 따라서 집합마다 4!·2·3! = 288개입니다.",
          "N = 8·288 = 2304이므로 N과 2025의 차는 2304 − 2025 = 279입니다."
        ]),
        en: Object.freeze([
          "A number divisible by 22 must be divisible by both 2 and 11. By the divisibility test for 11, the sums in odd and even positions differ by a multiple of 11. That difference is even and has absolute value at most 16, so it must be 0; both position groups sum to 18.",
          "There are eight four-digit subsets summing to 18 for the odd positions: {1,2,7,8}, {1,3,6,8}, {1,4,5,8}, {1,4,6,7}, {2,3,5,8}, {2,3,6,7}, {2,4,5,7}, and {3,4,5,6}. Each complement contains exactly two even digits.",
          "For a fixed subset, its odd-position digits can be arranged in 4! ways. The last position must be even, giving two choices from the complement; the remaining digits can be arranged in 3! ways. Thus each subset contributes 4!·2·3! = 288 numbers.",
          "Therefore N = 8·288 = 2304, and the requested difference is 2304 − 2025 = 279."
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
          "六组配对的总数是 11·9·7·5·3·1 = 10395。每个双字母词以较小的字母开头，因此最后一个词由六个较小字母中最大的那个决定。",
          "若最后一个词以 G 开头，G 可与 H 至 L 中任一字母配对，有 5 种选择。剩下四个较大的字母都必须分别与 A 至 F 中不同的字母配对，否则会出现一个比 G 更靠后的词。配对方式为 6·5·4·3 = 360；剩下两个较小字母只能互配。此类共有 5·360 = 1800 种。",
          "若 G 是最后一个词的第二个字母，则该词必须是 FG。因为 H 至 L 都要与 A 至 E 配对，方式数为 5! = 120；若首字母比 F 更小，较大的字母不够低字母配对，无法保证该词最后。",
          "有利配对共 1800 + 120 = 1920 种。概率为 1920/10395 = 128/693，所以 m+n = 128+693 = 821。"
        ]),
        ko: Object.freeze([
          "여섯 쌍을 만드는 전체 방법은 11·9·7·5·3·1 = 10395가지입니다. 각 단어는 두 글자 중 작은 글자로 시작하므로, 사전순 마지막 단어는 여섯 쌍의 작은 글자 중 가장 큰 글자로 결정됩니다.",
          "마지막 단어가 G로 시작하려면 G는 H부터 L 중 하나와 짝을 이룹니다(5가지). 남은 큰 글자 네 개는 각각 A부터 F 중 서로 다른 글자와 짝을 이뤄야 합니다. 그렇지 않으면 G보다 뒤에 시작하는 단어가 생깁니다. 방법 수는 6·5·4·3 = 360이고, 남은 작은 글자 둘은 서로 짝을 이룹니다. 이 경우는 5·360 = 1800가지입니다.",
          "G가 마지막 단어의 둘째 글자라면 그 단어는 FG여야 합니다. H부터 L까지가 A부터 E까지와 짝을 이뤄야 하므로 방법은 5! = 120가지입니다. 첫 글자가 F보다 앞서면 큰 글자를 모두 더 작은 글자와 짝지을 수 없어 마지막 단어가 될 수 없습니다.",
          "유리한 경우는 1800 + 120 = 1920가지입니다. 확률은 1920/10395 = 128/693이므로 m+n = 128+693 = 821입니다."
        ]),
        en: Object.freeze([
          "The total number of pairings is 11·9·7·5·3·1 = 10395. Each two-letter word begins with its smaller letter, so the final word is determined by the largest of the six smaller letters.",
          "If the final word begins with G, G can pair with any of H through L (5 choices). Each of the four remaining letters from H through L must pair with a distinct letter from A through F; otherwise a word beginning after G would appear. There are 6·5·4·3 = 360 such assignments, and the two unused early letters pair together. This case contributes 5·360 = 1800 pairings.",
          "If G is the second letter of the final word, that word must be FG. Then H through L must pair with A through E, which can be done in 5! = 120 ways. An earlier first letter cannot be last because there would not be enough earlier letters to pair with every letter after it.",
          "There are 1800 + 120 = 1920 favorable pairings. The probability is 1920/10395 = 128/693, so m+n = 128+693 = 821."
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
          "令 z = x + yi。第一个条件表示圆心 (25,20)、半径 5 的圆。第二个条件表示 z 到 (4+k,0) 与 (k,3) 的距离相等；平方并整理得直线 8x − 6y = 8k + 7。",
          "要使圆与该直线恰有一个交点，直线必须与圆相切。圆心代入直线左侧得到 8·25 − 6·20 = 80，法向量长度为 √(8²+6²)=10。",
          "圆心到直线的距离因此为 |80 − (8k+7)|/10 = |73−8k|/10。令它等于半径 5，得到 |73−8k|=50，所以 k=23/8 或 123/8。",
          "两值之和为 146/8 = 73/4，因此 m+n = 73+4 = 77。"
        ]),
        ko: Object.freeze([
          "z = x + yi로 놓습니다. 첫 조건은 중심 (25, 20), 반지름 5인 원입니다. 두 번째 조건은 z가 (4+k, 0)과 (k, 3)에서 같은 거리에 있다는 뜻입니다. 제곱해 정리하면 직선 8x − 6y = 8k + 7을 얻습니다.",
          "원과 직선의 교점이 하나뿐이려면 직선이 원에 접해야 합니다. 원의 중심을 직선의 왼쪽에 대입하면 8·25 − 6·20 = 80이고, 법선벡터의 길이는 √(8²+6²) = 10입니다.",
          "따라서 중심에서 직선까지의 거리는 |80 − (8k+7)|/10 = |73−8k|/10입니다. 이를 반지름 5와 같게 두면 |73−8k|=50이므로 k=23/8 또는 123/8입니다.",
          "두 값의 합은 146/8 = 73/4이므로 m+n = 73+4 = 77입니다."
        ]),
        en: Object.freeze([
          "Write z = x + yi. The first condition is a circle centered at (25,20) with radius 5. The second says z is equidistant from (4+k,0) and (k,3). Squaring and simplifying gives the line 8x − 6y = 8k + 7.",
          "For exactly one intersection, this line must be tangent to the circle. Substituting the circle center into the left side gives 8·25 − 6·20 = 80; the normal vector has length √(8²+6²) = 10.",
          "The center-to-line distance is |80 − (8k+7)|/10 = |73−8k|/10. Set it equal to the radius 5: |73−8k|=50, so k=23/8 or 123/8.",
          "Their sum is 146/8 = 73/4, hence m+n = 73+4 = 77."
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
          "先固定第一行。九个数字可任意排列，因此有 9! 种。按第一行所在的三个块，把数字分成三个各含三个数的组。",
          "第二行每个块都不能使用本块第一行的三个数字。设第一组有 k 个数送到第二块，则其余 3−k 个送到第三块；行、列都各需三个数后，另外两组的分配也随之确定。k 可为 0、1、2、3，选数字的方式总数为 ∑C(3,k)³ = 1+27+27+1 = 56。每块内第二行数字的次序另有 3! 种，共乘 (3!)³。",
          "此时每个块还缺三个数字，恰好组成第三行在该块要放的数字。三个块分别排列这些数字，各有 3! 种，共乘 (3!)³。",
          "总数为 9!·56·(3!)⁶ = 2¹⁶·3¹⁰·5·7²。因此所求为 2·16 + 3·10 + 5·1 + 7·2 = 81。"
        ]),
        ko: Object.freeze([
          "먼저 첫째 행을 정합니다. 아홉 숫자는 임의로 배열할 수 있어 9!가지입니다. 첫째 행에서 각 3×3 블록에 들어간 세 숫자를 세 묶음으로 봅니다.",
          "둘째 행은 각 블록에서 첫째 행과 겹치는 숫자를 쓸 수 없습니다. 첫 묶음의 숫자 k개를 둘째 블록으로 보내면 나머지 3−k개는 셋째 블록으로 갑니다. 각 행·열의 묶음 수가 3개여야 하므로 나머지 두 묶음의 배치도 결정됩니다. k=0,1,2,3에 대한 숫자 선택 수는 ∑C(3,k)³ = 1+27+27+1 = 56입니다. 각 블록 안에서 둘째 행 숫자의 순서를 정하는 (3!)³가지도 곱합니다.",
          "그러면 각 블록에는 아직 쓰지 않은 숫자 세 개가 남고, 이들이 셋째 행의 해당 블록을 채웁니다. 블록마다 3!가지 순서가 있어 다시 (3!)³을 곱합니다.",
          "전체는 9!·56·(3!)⁶ = 2¹⁶·3¹⁰·5·7²입니다. 따라서 2·16 + 3·10 + 5·1 + 7·2 = 81입니다."
        ]),
        en: Object.freeze([
          "Fix the first row. Its digits can be arranged in 9! ways. Group the digits according to which of the three 3×3 blocks they occupy in that row; each group has three digits.",
          "In row two, a block cannot use the three digits already in its first-row block. If k digits from the first group go to block two, the other 3−k go to block three. Requiring each target block to receive three digits determines the other two group flows. For k=0,1,2,3, the number of choices of digits is ∑C(3,k)³ = 1+27+27+1 = 56. Arrange the three row-two digits within each block in (3!)³ ways.",
          "Each block now has three unused digits, which must fill its third-row cells. Their order can be chosen independently in (3!)³ ways.",
          "The total is 9!·56·(3!)⁶ = 2¹⁶·3¹⁰·5·7². Thus 2·16 + 3·10 + 5·1 + 7·2 = 81."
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
          "设原抛物线上的点 P=(x,y) 旋转 −60° 后到达 Q。若 Q 恰为 P 关于 y 轴的镜像，即 Q=(−x,y)，那么 Q 也在原抛物线上。旋转坐标为 Q=((x+√3y)/2, (y−√3x)/2)。",
          "令 Q 的两个坐标分别等于 −x 和 y，得到同一关系 y=−√3x。再代入 P 所在的抛物线 y=x²−4，得到 x²+√3x−4=0。",
          "取正根 x=(−√3+√19)/2 后，y=−√3x=(3−√57)/2<0，所以 P 位于第四象限；按构造，旋转 −60° 后的 Q 也在原抛物线上，故 P 在原抛物线及其旋转图像的交点上。题目给出第四象限交点唯一，因此这就是所求点。",
          "于是 a=3、b=57、c=2，所求和为 3+57+2=62。"
        ]),
        ko: Object.freeze([
          "원래 포물선 위의 점 P=(x, y)를 −60° 회전한 점을 Q라고 합니다. Q가 P를 y축에 대칭한 점 Q=(−x, y)라면 Q도 원래 포물선 위에 있습니다. 회전 좌표는 Q=((x+√3y)/2, (y−√3x)/2)입니다.",
          "Q의 두 좌표를 각각 −x와 y로 놓으면 y=−√3x를 얻습니다. 이를 P가 놓인 포물선 y=x²−4에 대입하면 x²+√3x−4=0입니다.",
          "양의 근 x=(−√3+√19)/2를 택하면 y=−√3x=(3−√57)/2<0이므로 P는 제4사분면에 있습니다. 구성상 −60° 회전한 Q도 원래 포물선 위에 있으므로 P는 원래 포물선과 회전된 포물선의 교점입니다. 문제에서 제4사분면 교점이 유일하다고 했으므로 이 점이 찾는 점입니다.",
          "따라서 a=3, b=57, c=2이고 구하는 합은 3+57+2=62입니다."
        ]),
        en: Object.freeze([
          "Take P=(x,y) on the original parabola and let Q be its rotation by −60°. If Q is the reflection of P across the y-axis, then Q=(−x,y) and is also on the original parabola. The rotation coordinates are Q=((x+√3y)/2, (y−√3x)/2).",
          "Setting the coordinates of Q equal to −x and y gives y=−√3x. Substituting into P's equation y=x²−4 yields x²+√3x−4=0.",
          "Choose the positive root x=(−√3+√19)/2. Then y=−√3x=(3−√57)/2<0, so P lies in the fourth quadrant. By construction Q is on the original parabola, which means P lies on both the original and rotated parabolas. The problem states this quadrant's intersection is unique, so P is the required point.",
          "Thus a=3, b=57, and c=2, giving a+b+c=3+57+2=62."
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
          "令抛物线为 x=34y²。因为 f 的值在 −1 到 1 之间，交点只需考察 −1≤y≤1，因而 0≤x≤34。把 x 按周期4分段：上升段 x∈[4k−1,4k+1)，下降段 x∈[4k+1,4k+3)。",
          "上升段有 f(x)=x−4k，所以交点满足 34y²−y−4k=0。根和为 1/34；k=0 到 8 时两根都在该段有效范围内，共贡献 9/34。",
          "下降段有 f(x)=4k+2−x，所以 34y²+y−(4k+2)=0，根和为 −1/34。k=0 到 7 时两根有效，共贡献 −8/34。k=8 时判别式为 4625，只有正根有效，为 (−1+5√185)/68。",
          "全部纵坐标之和为 9/34−8/34+(−1+5√185)/68=(1+5√185)/68。因此 a=1、b=5、c=185、d=68，所求为 1+5+185+68=259。"
        ]),
        ko: Object.freeze([
          "포물선을 x=34y²로 둡니다. f의 값은 −1과 1 사이이므로 교점에서는 −1≤y≤1, 따라서 0≤x≤34입니다. 주기 4마다 그래프를 오르는 구간 x∈[4k−1, 4k+1)과 내리는 구간 x∈[4k+1, 4k+3)으로 나눕니다.",
          "오르는 구간에서 f(x)=x−4k이므로 34y²−y−4k=0입니다. 근의 합은 1/34입니다. k=0부터 8까지 두 근이 모두 해당 구간에 들어와 합계 9/34를 냅니다.",
          "내리는 구간에서는 f(x)=4k+2−x이므로 34y²+y−(4k+2)=0이고 근의 합은 −1/34입니다. k=0부터 7까지 두 근이 유효하여 −8/34를 냅니다. k=8에서는 판별식이 4625이고 양의 근 하나만 유효해 (−1+5√185)/68을 더합니다.",
          "전체 y좌표의 합은 9/34−8/34+(−1+5√185)/68=(1+5√185)/68입니다. 따라서 a=1, b=5, c=185, d=68이고 a+b+c+d=259입니다."
        ]),
        en: Object.freeze([
          "Write the parabola as x=34y². Since f takes values between −1 and 1, any intersection has −1≤y≤1 and therefore 0≤x≤34. Split one period into rising intervals x∈[4k−1,4k+1) and falling intervals x∈[4k+1,4k+3).",
          "On a rising interval, f(x)=x−4k, so intersections satisfy 34y²−y−4k=0. The two roots sum to 1/34. For k=0 through 8 both roots lie in the interval, contributing 9/34 altogether.",
          "On a falling interval, f(x)=4k+2−x, giving 34y²+y−(4k+2)=0, whose roots sum to −1/34. Both roots are valid for k=0 through 7, contributing −8/34. At k=8 the discriminant is 4625; only the positive root is valid, contributing (−1+5√185)/68.",
          "The total y-coordinate sum is 9/34−8/34+(−1+5√185)/68=(1+5√185)/68. Thus a=1, b=5, c=185, d=68, and a+b+c+d=259."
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
          "以概率 1，不会出现三条线段交于同一点。逐条加入线段时，每条线段会增加 1 个区域，并且每穿过一条已有线段再增加 1 个。因此区域数为 1+27+交点总数。",
          "六种不同象限端点对等可能。随机弦穿过一条指定直径，当且仅当端点位于该直径两侧；六种象限对中有四种满足，所以概率为 2/3。每条弦与两条直径的期望交点数为 4/3，25 条共贡献 100/3。两条直径彼此交一次。",
          "两条随机弦的象限对组合有 36 种有序等可能情况。互为对角象限对的 2 种组合必相交；两对相邻且不相接的 4 种组合不会相交。其余 30 种中，共享象限内的随机端点先后顺序对称，交叉概率为 1/2。因此一对随机弦相交概率为 (2+30·1/2)/36 = 17/36。",
          "25 条随机弦形成 300 对，期望交点数为 300·17/36=425/3。交点总期望为 1+100/3+425/3=176，故区域数期望为 1+27+176=204。"
        ]),
        ko: Object.freeze([
          "확률 1로 세 선분이 한 점에서 만나지는 않습니다. 선분을 하나씩 추가할 때 새 선분은 영역을 1개 늘리고, 기존 선분을 하나 지날 때마다 영역이 하나 더 늘어납니다. 따라서 영역 수는 1+27+교차점 수입니다.",
          "서로 다른 두 사분면을 고르는 6가지가 같은 확률입니다. 한 현이 특정 지름을 가로지르는 것은 양 끝점이 그 지름의 서로 반대편에 있을 때뿐입니다. 6가지 중 4가지라 확률은 2/3입니다. 현 하나는 두 지름과 평균 4/3번 만나며, 25개 현은 100/3번의 기대 교차를 만듭니다. 두 지름끼리의 교차는 1번입니다.",
          "무작위 현 두 개의 사분면 쌍 조합은 순서를 구분해 36가지입니다. 서로 마주 보는 사분면 쌍을 택하는 2가지는 반드시 교차하고, 서로 맞닿지 않는 인접 사분면 쌍 4가지는 교차하지 않습니다. 나머지 30가지에서는 공유 사분면 안의 점 순서가 대칭이므로 교차 확률이 1/2입니다. 따라서 현 한 쌍의 교차 확률은 (2+30·1/2)/36=17/36입니다.",
          "현 25개에서 두 개씩 고르는 300쌍의 기대 교차 수는 300·17/36=425/3입니다. 전체 교차 기댓값은 1+100/3+425/3=176이므로 영역 수 기댓값은 1+27+176=204입니다."
        ]),
        en: Object.freeze([
          "With probability 1, no three segments meet at one interior point. Adding a segment creates one new region, plus one for each earlier segment it crosses. Thus the region count is 1+27+the number of crossing pairs.",
          "The endpoints of a random chord occupy one of six distinct quadrant pairs, all equally likely. It crosses a fixed diameter exactly when its endpoints lie on opposite sides. Four of the six pairs do, so the probability is 2/3. Each chord therefore crosses the two diameters 4/3 times in expectation; 25 chords contribute 100/3 crossings. The two diameters also cross once.",
          "For two random chords there are 36 equally likely ordered choices of quadrant pairs. The two opposite-pair choices force a crossing; four choices using disjoint adjacent pairs cannot cross. In each of the other 30 cases, the order of random endpoints in a shared quadrant is symmetric, giving crossing probability 1/2. Hence a pair crosses with probability (2+30·1/2)/36=17/36.",
          "The 25 chords form 300 pairs, contributing 300·17/36=425/3 expected crossings. The total expected crossings are 1+100/3+425/3=176, so the expected region count is 1+27+176=204."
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
          "分别作差： (x−yz)−(y−zx)=(x−y)(1+z)，(y−zx)−(z−xy)=(y−z)(1+x)。所以条件是 (x−y)(1+z)<0 且 (y−z)(1+x)<0。",
          "每个乘积为负都有两种符号组合。要求 x+y+z=75 后，x>y、z<−1、y>z、x<−1 这一组合不可能成立；另外两种可行组合对应无界区域。唯一有界组合是 x<y<z 且 x>−1。",
          "该有界区域的闭包在平面 x+y+z=75 上是三角形。边界 x=−1 与 x=y 相交于 A=(−1,−1,77)；x=−1 与 y=z 相交于 B=(−1,38,38)；x=y=z 给出 C=(25,25,25)。",
          "从 A 出发的两条边向量为 (0,39,−39) 与 (26,26,−52)。叉积长度是 1014√3，因此面积为 507√3。答案为 507+3=510。"
        ]),
        ko: Object.freeze([
          "두 차를 계산하면 (x−yz)−(y−zx)=(x−y)(1+z), (y−zx)−(z−xy)=(y−z)(1+x)입니다. 따라서 (x−y)(1+z)<0, (y−z)(1+x)<0을 만족해야 합니다.",
          "각 부등식의 곱이 음수가 되는 부호 조합은 두 가지씩입니다. 여기에 x+y+z=75를 적용하면 x>y, z<−1, y>z, x<−1인 조합은 모순이고, 가능한 다른 두 영역은 무한히 뻗습니다. 유계인 조합은 x<y<z와 x>−1입니다.",
          "이 영역의 폐포는 평면 x+y+z=75 위의 삼각형입니다. 경계 x=−1과 x=y의 교점은 A=(−1,−1,77), x=−1과 y=z의 교점은 B=(−1,38,38), x=y=z의 교점은 C=(25,25,25)입니다.",
          "A에서 나온 두 변 벡터는 (0,39,−39), (26,26,−52)입니다. 외적의 크기는 1014√3이므로 삼각형 넓이는 507√3입니다. 답은 507+3=510입니다."
        ]),
        en: Object.freeze([
          "Subtract adjacent expressions: (x−yz)−(y−zx)=(x−y)(1+z), and (y−zx)−(z−xy)=(y−z)(1+x). Thus both products must be negative.",
          "Each product gives two sign patterns. Imposing x+y+z=75 rules out x>y, z<−1, y>z, x<−1; two other feasible patterns are unbounded. The bounded pattern is x<y<z with x>−1.",
          "Its closure is a triangle in the plane x+y+z=75. The boundary intersections are A=(−1,−1,77) from x=−1 and x=y, B=(−1,38,38) from x=−1 and y=z, and C=(25,25,25) from x=y=z.",
          "Two edge vectors from A are (0,39,−39) and (26,26,−52). Their cross product has magnitude 1014√3, so the triangle's area is 507√3. The requested sum is 507+3=510."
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
          "在 △ABC 中用余弦定理得 AC²=14²+7²−14·7=147，因此 AC=7√3，且 △ABC 在 C 处为直角、∠BAC=30°。同理，在 △AED 中 AD=13√3，D 处为直角、∠DAE=30°。",
          "在 △ACD 中，cos∠CAD=(147+507−24²)/(2·7√3·13√3)=1/7，sin∠CAD=4√3/7。于是 cos∠BAE=cos(60°+∠CAD)=−11/14。由 △ABE 的余弦定理，BE²=14²+26²−2·14·26·cos∠BAE=1444，所以 BE=38。",
          "对任意 X，BX+EX≥BE=38。其余三项 AX+CX+DX 在 △ACD 的费马点 F 处最小。该三角形各角小于 120°，故费马点内部存在；在 AC 外侧作边长 AC 的等边三角形 ACP，旋转论证给出最小和 T=PD。",
          "∠PAD=60°+∠CAD，故 cos∠PAD=−11/14。用余弦定理，PD²=AC²+AD²−2·AC·AD·cos∠PAD=1083，因此 T=19√3。此费马点 F 同时落在以 AB、AE 为直径的圆上，从而 FB⊥AF、FE⊥AF；B、E 在 AF 两侧，所以 B、F、E 共线且 F 在线段 BE 上。两项下界同时取等，最小值为 38+19√3，答案 38+19+3=60。"
        ]),
        ko: Object.freeze([
          "△ABC에서 코사인 법칙을 쓰면 AC²=14²+7²−14·7=147이므로 AC=7√3입니다. △ABC는 C에서 직각이고 ∠BAC=30°입니다. △AED에도 같은 방식으로 적용하면 AD=13√3, ∠ADE=90°, ∠DAE=30°입니다.",
          "△ACD에서 cos∠CAD=(147+507−24²)/(2·7√3·13√3)=1/7이고 sin∠CAD=4√3/7입니다. 따라서 cos∠BAE=cos(60°+∠CAD)=−11/14입니다. △ABE의 코사인 법칙으로 BE²=14²+26²−2·14·26·cos∠BAE=1444, 즉 BE=38입니다.",
          "임의의 X에 대해 BX+EX≥BE=38입니다. 나머지 AX+CX+DX의 최솟값은 △ACD의 페르마 점 F에서 얻습니다. 이 삼각형의 모든 각은 120°보다 작으므로 F는 내부에 있습니다. AC 바깥쪽에 한 변의 길이가 AC인 정삼각형 ACP를 만들면 회전 논증으로 그 최솟값 T=PD가 됩니다.",
          "∠PAD=60°+∠CAD이므로 cos∠PAD=−11/14입니다. 코사인 법칙으로 PD²=AC²+AD²−2·AC·AD·cos∠PAD=1083, 따라서 T=19√3입니다. F는 지름이 각각 AB와 AE인 두 원 위에도 놓이므로 FB와 FE가 AF에 수직입니다. 오각형의 볼록성상 B와 E는 AF의 서로 반대쪽에 있어 B, F, E가 한 직선 위에 있고 F가 선분 BE 안에 있습니다. 두 하한이 동시에 달성되어 최솟값은 38+19√3이고 답은 38+19+3=60입니다."
        ]),
        en: Object.freeze([
          "In △ABC, the law of cosines gives AC²=14²+7²−14·7=147, so AC=7√3. This triangle is right at C and ∠BAC=30°. Applying the same reasoning to △AED gives AD=13√3, a right angle at D, and ∠DAE=30°.",
          "In △ACD, cos∠CAD=(147+507−24²)/(2·7√3·13√3)=1/7 and sin∠CAD=4√3/7. Thus cos∠BAE=cos(60°+∠CAD)=−11/14. The law of cosines in △ABE gives BE²=14²+26²−2·14·26·cos∠BAE=1444, so BE=38.",
          "For every X, BX+EX≥BE=38. The minimum of AX+CX+DX occurs at the Fermat point F of △ACD. All three angles are below 120°, so this point is interior. Construct an equilateral triangle ACP externally on AC; the standard 60° rotation argument shows the minimum T equals PD.",
          "Since ∠PAD=60°+∠CAD, cos∠PAD=−11/14. The law of cosines gives PD²=AC²+AD²−2·AC·AD·cos∠PAD=1083, hence T=19√3. The Fermat point also lies on the circles with diameters AB and AE, so FB and FE are both perpendicular to AF. Convexity places B and E on opposite sides of AF, making B,F,E collinear with F between B and E. Both lower bounds are attained together, so the minimum is 38+19√3 and the answer is 38+19+3=60."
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
          "在模9下，若3不整除t，则t³≡±1；若3整除t，则t³≡0。因此三项立方和为0模9时，只可能是三项都被3整除，或恰有两项是单位、另一项被3整除。三项单位或恰有一项单位都不可能。",
          "先用一个计数事实：单位的立方映射把模3ⁿ的486（此处n=6时为2·3⁵）个单位剩余类一一对应到模3ⁿ⁺¹下满足r≡±1（mod 9）的立方剩余。确实，若两个单位立方相同，则商q满足q³≡1（mod 3ⁿ⁺¹）；由q≡1（mod 3）及q²+q+1恰含一个因子3，得到q≡1（mod 3ⁿ）。两个集合大小相同，故为一一对应。",
          "恰有两个单位时，先选被3整除的位置（3种），再选一个单位（2·3⁵种）和一个被3整除的数（3⁵种）。第三个数的立方必须补足为模3⁷下一个指定的±1型剩余，因此由上述一一对应唯一确定。此类共有3·(2·3⁵)·3⁵=2·3¹¹。",
          "三数全被3整除时，写a=3x、b=3y、c=3z，其中x,y,z在1至3⁵之间。条件化为x³+y³+z³≡0（mod 3⁴），只取决于x,y,z模27；每个模27剩余各有9个代表。按模27的剩余类计数，并保留模81的条件：恰有两个单位的情形有3·18·9=486种；三数全被3整除时再写x=3u等，u模9，条件变为u+v+w≡0（mod 3），有9·9·3=243种。合计729=3⁶种。因此全被3整除的原三元组数为9³·3⁶=3¹²。",
          "总数N=2·3¹¹+3¹²=5·3¹¹。模1000下，3¹¹≡147，所以余数为5·147=735。"
        ]),
        ko: Object.freeze([
          "법 9에서 3의 배수가 아닌 t는 t³≡±1이고, 3의 배수이면 t³≡0입니다. 따라서 세 세제곱의 합이 9의 배수이려면 세 수가 모두 3의 배수이거나, 정확히 두 수가 3의 배수가 아니고 나머지 하나가 3의 배수여야 합니다. 세 수가 모두 3의 배수가 아니거나 하나만 아닌 경우는 불가능합니다.",
          "필요한 계수 사실을 먼저 확인합니다. 법 3ⁿ의 단위원을 세제곱하면 법 3ⁿ⁺¹에서 9로 나눈 나머지가 ±1인 세제곱 나머지와 일대일 대응합니다(여기서 n=6이면 단위원 수는 2·3⁵개). 두 단위원의 세제곱이 같다면 몫 q는 q³≡1 (mod 3ⁿ⁺¹)을 만족합니다. q≡1 (mod 3)이고 q²+q+1에는 3이 정확히 한 번 인수로 들어가므로 q≡1 (mod 3ⁿ)입니다. 따라서 세제곱 함수는 일대일이고, 양쪽 집합의 크기도 같아 전단사입니다.",
          "정확히 두 수만 3의 배수가 아닌 경우, 3의 배수인 자리를 고르는 방법은 3가지입니다. 한 단위원은 2·3⁵가지, 3의 배수는 3⁵가지로 고릅니다. 나머지 단위원의 세제곱은 법 3⁷에서 정해진 ±1형 나머지를 가져야 하므로 앞의 전단사에 의해 값이 하나로 정해집니다. 이 경우는 3·(2·3⁵)·3⁵=2·3¹¹가지입니다.",
          "세 수가 모두 3의 배수이면 a=3x, b=3y, c=3z로 둡니다. x,y,z는 1부터 3⁵까지이고 조건은 x³+y³+z³≡0 (mod 3⁴)입니다. 세제곱 나머지는 각 변수가 법 27에서 정해지며 각 나머지에는 대표가 9개씩 있습니다. 법 27의 나머지류를 세되 법 81 조건을 유지하면, 정확히 두 단위원인 경우 3·18·9=486가지입니다. 세 수가 모두 3의 배수인 경우에는 x=3u 등으로 바꾸어 법 3에서 u+v+w≡0을 세므로 9·9·3=243가지입니다. 합계 729=3⁶가지이므로 원래 경우는 9³·3⁶=3¹²가지입니다.",
          "전체는 N=2·3¹¹+3¹²=5·3¹¹입니다. 법 1000에서 3¹¹≡147이므로 나머지는 5·147=735입니다."
        ]),
        en: Object.freeze([
          "Modulo 9, a number not divisible by 3 has cube ±1, while a multiple of 3 has cube 0. Thus a sum of three cubes can be 0 modulo 9 only when all three numbers are divisible by 3, or exactly two are units and the third is divisible by 3. The cases with three units or just one unit are impossible.",
          "We use this counting fact: cubing maps the units modulo 3ⁿ bijectively onto the cubic residues modulo 3ⁿ⁺¹ that are congruent to ±1 modulo 9 (for n=6, there are 2·3⁵ units). For injectivity, if two unit cubes agree, their quotient q satisfies q³≡1 (mod 3ⁿ⁺¹). Since q≡1 (mod 3) and q²+q+1 is divisible by 3 exactly once, q≡1 (mod 3ⁿ). The two sets have equal size, so the map is a bijection.",
          "If exactly two numbers are units, choose the position of the multiple of 3 in 3 ways, choose one unit in 2·3⁵ ways, and choose the multiple of 3 in 3⁵ ways. The remaining unit's cube must be one prescribed ±1-type residue modulo 3⁷, so the bijection determines it uniquely. This case contributes 3·(2·3⁵)·3⁵=2·3¹¹ triples.",
          "If all three are multiples of 3, write a=3x, b=3y, c=3z, with x,y,z from 1 to 3⁵. The condition becomes x³+y³+z³≡0 (mod 3⁴), which depends only on the variables modulo 27; each residue has 9 representatives. Count residue triples modulo 27 while retaining the modulo-81 condition: exactly two units give 3·18·9=486 cases. If all three are divisible by 3, write x=3u, etc.; the condition becomes u+v+w≡0 (mod 3) for residues modulo 9, giving 9·9·3=243 cases. Thus there are 729=3⁶ reduced triples, and the original all-divisible case contributes 9³·3⁶=3¹².",
          "Therefore N=2·3¹¹+3¹²=5·3¹¹. Since 3¹¹≡147 (mod 1000), the requested remainder is 5·147=735."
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
