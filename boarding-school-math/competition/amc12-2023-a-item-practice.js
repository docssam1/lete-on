// GFIELD-authored, item-specific analogous practice linked to 2023 AMC 12A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "36",
    "version": {
      "ko": {
        "prompt": "두 마을 사이의 거리는 60마일입니다. 두 사람이 서로를 향해 출발하며 속력은 각각 시속 18마일, 12마일입니다. 첫 사람이 만날 때까지 이동한 거리를 구하세요.",
        "hint": "서로 가까워지는 속력을 먼저 구해 만나는 시간을 찾으세요.",
        "working": "1단계: 가까워지는 속력은 18+12=30마일/시간입니다.\n2단계: 만나는 데 걸리는 시간은 60÷30=2시간입니다.\n확인: 첫 사람이 18×2=36마일을 이동합니다."
      },
      "en": {
        "prompt": "Two towns are 60 miles apart. Two people start toward each other at 18 mph and 12 mph. How far does the first person travel before they meet?",
        "hint": "Find the closing speed, then the meeting time.",
        "working": "Step 1: Their closing speed is 18+12=30 mph.\nStep 2: They meet after 60/30=2 hours.\nCheck: The first person travels 18×2=36 miles."
      },
      "zh-Hans": {
        "prompt": "两座城镇相距60英里。两人相向而行，速度分别为每小时18英里和12英里。相遇前第一人走了多远？",
        "hint": "先求相对速度，再求相遇时间。",
        "working": "第1步：相对速度为18+12=30英里/小时。\n第2步：相遇时间为60÷30=2小时。\n检验：第一人走了18×2=36英里。"
      }
    },
    "tags": [
      "distance-rate-and-time"
    ]
  },
  {
    "number": 2,
    "answer": "19",
    "version": {
      "ko": {
        "prompt": "두 접시의 총무게는 같습니다. 첫 번째 접시에는 피자 한 판의 3/4과 오렌지주스가 있고, 두 번째 접시에는 같은 피자의 1/4과 오렌지주스가 있습니다. 두 접시의 오렌지주스 양 차이는 2컵이고, 주스 한 컵의 무게는 9/40파운드입니다. 피자 한 판의 무게를 기약분수로 나타낼 때 분자와 분모의 합을 구하세요.",
        "hint": "피자 양의 차는 반 판입니다. 같은 총무게 조건을 이용해 주스 무게 차와 연결하세요.",
        "working": "1단계: 피자 양의 차는 3/4−1/4=1/2판이고, 주스 무게 차는 2×9/40=9/20파운드입니다.\n2단계: 피자 한 판의 무게를 W라 하면 W/2=9/20이므로 W=9/10파운드입니다.\n확인: 기약분수 9/10의 분자와 분모의 합은 9+10=19입니다."
      },
      "en": {
        "prompt": "Two plates have equal total mass. One contains 3/4 of a pizza and some orange juice; the other contains 1/4 of the same pizza and some orange juice. The juice amounts differ by 2 cups, and each cup weighs 9/40 lb. If the mass of one whole pizza is written as a reduced fraction, find the sum of its numerator and denominator.",
        "hint": "The pizza amounts differ by half a pizza. Use equal total mass to relate this difference to the juice masses.",
        "working": "Step 1: The pizza amounts differ by 3/4−1/4=1/2 pizza, and the juice masses differ by 2×9/40=9/20 lb.\nStep 2: If one pizza has mass W, then W/2=9/20, so W=9/10 lb.\nCheck: The numerator plus denominator of 9/10 is 9+10=19."
      },
      "zh-Hans": {
        "prompt": "两个盘子的总质量相同。一个盘中有同一张披萨的3/4和一些橙汁；另一个盘中有这张披萨的1/4和一些橙汁。两盘橙汁相差2杯，每杯重9/40磅。若一整张披萨的质量写成最简分数，求分子与分母之和。",
        "hint": "两盘的披萨相差半张。利用总质量相同，把这个差与橙汁质量差联系起来。",
        "working": "第1步：披萨份量相差3/4−1/4=1/2张，橙汁质量相差2×9/40=9/20磅。\n第2步：设一整张披萨重W磅，则W/2=9/20，所以W=9/10磅。\n检验：9/10的分子与分母之和为9+10=19。"
      }
    },
    "tags": [
      "linear-equation",
      "fraction"
    ]
  },
  {
    "number": 3,
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "100 이상 2023 이하의 완전제곱수 중 5의 배수는 모두 몇 개인가요?",
        "hint": "因为5是质数，5整除平方数当且仅当整除其平方根。",
        "working": "1단계: 5가 제곱수 n²을 나누면 n도 5의 배수입니다.\n2단계: 10²≤n²≤2023에서 양의 n은 10부터44입니다. 그중 5의 배수는 10,15,20,25,30,35,40으로 7개입니다.\n확인: 가능한 제곱근마다 서로 다른 제곱수가 하나씩 생기므로 답은7입니다."
      },
      "en": {
        "prompt": "How many perfect squares from 100 through 2023 are divisible by 5?",
        "hint": "Since 5 is prime, it divides a square exactly when it divides the square root.",
        "working": "Step 1: If 5 divides n², then 5 divides n.\nStep 2: The square-root range is 10≤n≤44. Its multiples of 5 are 10,15,20,25,30,35,40.\nCheck: These give 7 squares."
      },
      "zh-Hans": {
        "prompt": "100至2023之间有多少个能被5整除的完全平方数？",
        "hint": "5是质数，因此5整除平方数当且仅当整除平方根。",
        "working": "第1步：若5整除n²，则5整除n。\n第2步：平方根满足10≤n≤44，其中5的倍数为10、15、20、25、30、35、40。\n检验：共有7个平方数。"
      }
    },
    "tags": [
      "perfect-square",
      "divisibility"
    ]
  },
  {
    "number": 4,
    "answer": "18",
    "version": {
      "ko": {
        "prompt": "N=(8⁵)(15⁵)(5¹⁰)일 때, N은 몇 자리 자연수인가요?",
        "hint": "把2与5配对成10的幂。",
        "working": "1단계: 8⁵=2¹⁵이고 15⁵=3⁵×5⁵입니다. 여기에5¹⁰을 곱하면 2¹⁵×5¹⁵×3⁵입니다.\n2단계: 2¹⁵×5¹⁵=10¹⁵이고 3⁵=243이므로 N=243×10¹⁵입니다.\n확인: 243 뒤에 0이 15개 붙어 총18자리입니다."
      },
      "en": {
        "prompt": "Find the number of decimal digits of N=(8^5)(15^5)(5^10).",
        "hint": "Pair factors of 2 and 5 to form a power of 10.",
        "working": "Step 1: 8⁵=2¹⁵ and 15⁵=3⁵·5⁵, so N=2¹⁵·5¹⁵·3⁵.\nStep 2: This is 10¹⁵·243.\nCheck: 243 followed by 15 zeros has 18 digits."
      },
      "zh-Hans": {
        "prompt": "求整数N=(8^5)(15^5)(5^10)的十进制位数。",
        "hint": "将质因数2与5配对成10的幂。",
        "working": "第1步：8⁵=2¹⁵，15⁵=3⁵·5⁵，因此N=2¹⁵·5¹⁵·3⁵。\n第2步：N=10¹⁵·243。\n检验：243后有15个零，共18位。"
      }
    },
    "tags": [
      "prime-factorization",
      "digits"
    ]
  },
  {
    "number": 5,
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "공정한 정육면체 주사위를 반복해서 던집니다. 눈의 누적합이 처음으로 5 이상이 되면 멈춥니다. 멈췄을 때 누적합이 정확히 5일 확률이 기약분수 a/b라면 a를 구하세요.",
        "hint": "按最后一次投掷前的累计和分类，成功序列的长度最多为4。",
        "working": "1단계: 첫 투척에서5가 나올 확률은1/6입니다. 두 번에 합5가 되는 순서는4개여서 확률은4/36입니다.\n2단계: 세 번에 처음 합5가 되는 양의 정수 순서는6개, 네 번은(1,1,1,2)의 순열4개입니다. 확률은6/216과4/1296입니다.\n3단계: 모두 더하면1/6+4/36+6/216+4/1296=25/81입니다.\n확인: 기약분수의 분자는25입니다."
      },
      "en": {
        "prompt": "A fair six-sided die is rolled repeatedly and stopped the first time the running total reaches or exceeds 5. If the chance the total is exactly 5 is a/b in lowest terms, find a.",
        "hint": "Classify successful sequences by the total before the final roll; at most four rolls are needed.",
        "working": "Step 1: A first roll of 5 contributes 1/6. Four ordered two-roll sequences sum to 5, contributing 4/36.\nStep 2: Six positive triples and four permutations of (1,1,1,2) first reach 5 in three and four rolls, contributing 6/216 and 4/1296.\nStep 3: The total is 1/6+4/36+6/216+4/1296=25/81.\nCheck: a=25."
      },
      "zh-Hans": {
        "prompt": "反复投掷公平六面骰，累计点数首次达到或超过5时停止。停下时总和恰为5的概率为最简分数a/b，求a。",
        "hint": "按最后一次投掷前的累计和分类，成功序列至多掷4次。",
        "working": "第1步：第一掷为5的概率是1/6。两掷之和为5有4种顺序，概率为4/36。\n第2步：三掷首次达到5有6种正整数三元组；四掷是(1,1,1,2)的4种排列，概率分别为6/216和4/1296。\n第3步：总概率为1/6+4/36+6/216+4/1296=25/81。\n检验：a=25。"
      }
    },
    "tags": [
      "dice-probability",
      "casework"
    ]
  },
  {
    "number": 6,
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "두 점의 x좌표는 양수 a,b이고 y좌표는 각각 log₂a, log₂b입니다. 두 점의 중점이 (6, 5/2)일 때 (a−b)²을 구하세요.",
        "hint": "中点坐标给出a+b以及log₂(ab)。",
        "working": "1단계: x좌표의 중점으로 a+b=12입니다. y좌표의 중점으로 log₂a+log₂b=5이므로 ab=2⁵=32입니다.\n2단계: (a−b)²=(a+b)²−4ab=144−128=16입니다.\n확인: 구하는 제곱 차는16입니다."
      },
      "en": {
        "prompt": "Two points have positive x-coordinates a,b and y-coordinates log₂a, log₂b. Their midpoint is (6,5/2). Find (a−b)².",
        "hint": "Use the midpoint coordinates to find a+b and log₂(ab).",
        "working": "Step 1: The x-midpoint gives a+b=12. The y-midpoint gives log₂(ab)=5, so ab=32.\nStep 2: (a−b)²=(a+b)²−4ab=144−128=16.\nCheck: The requested squared difference is 16."
      },
      "zh-Hans": {
        "prompt": "两点的横坐标为正数a、b，纵坐标分别为log₂a、log₂b，中点为(6,5/2)。求(a−b)²。",
        "hint": "由中点坐标求a+b与log₂(ab)。",
        "working": "第1步：横坐标中点给出a+b=12。纵坐标中点给出log₂(ab)=5，因此ab=32。\n第2步：(a−b)²=(a+b)²−4ab=144−128=16。\n检验：所求平方差为16。"
      }
    },
    "tags": [
      "logarithm",
      "midpoint",
      "algebraic-manipulation"
    ]
  },
  {
    "number": 7,
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "2024년의 날짜를 월과 일을 각각 두 자리로 쓴 MMDD로 나타냅니다. 유효한 날짜 중 MMDD에서 홀수 번 나타나는 숫자가 0과 4뿐인 날짜는 모두 몇 개인가요?",
        "hint": "월과 일을 MMDD로 적고, 숫자별 등장 횟수의 홀짝을 확인하세요.",
        "working": "1단계: MMDD에서 0과4는 홀수 번, 나머지 숫자는 짝수 번 나와야 합니다. 달력 날짜를 월별로 확인합니다.\n2단계: 조건을 만족하는 날짜는 01/14, 02/24, 04/11, 04/22, 10/14, 11/04입니다.\n확인: 유효한 날짜는 모두6개입니다."
      },
      "en": {
        "prompt": "Write a valid 2024 date as four digits MMDD. How many dates have exactly 0 and 4 appearing an odd number of times in MMDD, with every other digit appearing an even number of times?",
        "hint": "Check digit-count parity month by month, excluding invalid calendar dates.",
        "working": "Step 1: In MMDD, digits 0 and 4 must occur oddly, and all others evenly. Check valid dates month by month.\nStep 2: The qualifying dates are 01/14, 02/24, 04/11, 04/22, 10/14, and 11/04.\nCheck: There are 6 dates."
      },
      "zh-Hans": {
        "prompt": "将2024年的日期写为四位数MMDD（月份、日期均补足两位）。在MMDD中，出现奇数次的数字恰为0和4。共有多少个有效日期？",
        "hint": "按月份检查各数字出现次数的奇偶性，并排除无效日期。",
        "working": "第1步：MMDD中0和4须出现奇数次，其余数字出现偶数次。逐月检查有效日期。\n第2步：符合条件的日期是01/14、02/24、04/11、04/22、10/14、11/04。\n检验：共6个日期。"
      }
    },
    "tags": [
      "digits",
      "parity",
      "casework"
    ]
  },
  {
    "number": 8,
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "n회의 퀴즈 평균이 m점입니다. 다음 퀴즈에서 12점을 받으면 평균이 1점 오릅니다. 처음부터 다시 비교해 다음 세 번의 퀴즈에서 모두 12점을 받으면 평균이 원래보다 2점 오릅니다. m을 구하세요.",
        "hint": "첫 조건과 둘째 조건에서 각각 총점 방정식을 세웁니다.",
        "working": "1단계: 현재 총점은 nm입니다. 한 번 12점을 더해 평균이 m+1이면 nm+12=(n+1)(m+1), 즉 n+m=11입니다.\n2단계: 12점을 세 번 더해 평균이 m+2이면 nm+36=(n+3)(m+2), 즉 2n+3m=30입니다.\n3단계: n=11−m을 대입하면 m=8입니다.\n확인: n=3, m=8이면 현재 총점은24점입니다. 12점 세 번을 더하면 (24+36)/6=10점으로, 원래보다2점 높습니다."
      },
      "en": {
        "prompt": "After n quizzes, the average is m. A score of 12 on the next quiz raises the average by 1. In a separate comparison, if the next three quiz scores are all 12, the average rises by 2 from m. Find m.",
        "hint": "Write a total-score equation for each condition.",
        "working": "Step 1: The current total is nm. The one-score condition gives nm+12=(n+1)(m+1), so n+m=11.\nStep 2: The three-score condition gives nm+36=(n+3)(m+2), so 2n+3m=30.\nStep 3: Substituting n=11−m yields m=8.\nCheck: n=3 and m=8 give a current total of 24. Three additional 12s produce (24+36)/6=10, which is 2 above the original average."
      },
      "zh-Hans": {
        "prompt": "已考n次测验，平均分为m。下一次测验得12分后，平均分提高1分。另作比较：若接下来的三次测验都得12分，平均分比m提高2分。求m。",
        "hint": "分别根据两种情形列出总分方程。",
        "working": "第1步：当前总分为nm。加一次12分后平均为m+1，得nm+12=(n+1)(m+1)，所以n+m=11。\n第2步：加三次12分后平均为m+2，得nm+36=(n+3)(m+2)，所以2n+3m=30。\n第3步：代入n=11−m，解得m=8。\n检验：n=3、m=8时原总分为24。再考三次且每次得12分，平均分为(24+36)/6=10，比原平均分高2分。"
      }
    },
    "tags": [
      "mean",
      "system-of-equations"
    ]
  },
  {
    "number": 9,
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "넓이가 5인 정사각형 안에 넓이가 3인 정사각형을 기울여 넣었더니 네 모서리에 합동인 직각삼각형이 생겼습니다. 각 삼각형의 두 직각변 길이를 a≤b라 할 때 ⌊20a/b⌋를 구하세요.",
        "hint": "四个三角形的总面积给出ab；外正方形边长给出a+b。",
        "working": "1단계: 바깥 정사각형 한 변은√5이고, 그 변은 a+b이므로 a+b=√5입니다.\n2단계: 네 삼각형의 넓이 합은2이므로 각 넓이는1/2이고 ab=1입니다. 따라서 (b−a)²=(a+b)²−4ab=5−4=1, b−a=1입니다.\n3단계: a/b=(√5−1)/(√5+1)=(3−√5)/2입니다.\n확인: 20a/b≈7.639이므로 내림값은7입니다."
      },
      "en": {
        "prompt": "An outer square has area 5 and a rotated inner square has area 3, leaving four congruent right triangles in the corners. If each triangle’s legs are a≤b, find ⌊20a/b⌋.",
        "hint": "Use the total corner-triangle area to find ab and the outer side to find a+b.",
        "working": "Step 1: The outer side is √5 and is split into a+b, so a+b=√5.\nStep 2: The four corner triangles have total area 2, so ab=1. Thus (b−a)²=5−4=1 and b−a=1.\nStep 3: a/b=(√5−1)/(√5+1)=(3−√5)/2.\nCheck: 20a/b≈7.639, so the floor is 7."
      },
      "zh-Hans": {
        "prompt": "外正方形面积为5，内接旋转正方形面积为3，四角形成全等直角三角形。设每个三角形直角边为a≤b，求⌊20a/b⌋。",
        "hint": "用四个角三角形总面积求ab，再由外正方形边长求a+b。",
        "working": "第1步：外正方形边长为√5，且等于a+b，所以a+b=√5。\n第2步：四个角三角形总面积为2，每个面积为1/2，故ab=1。因此(b−a)²=5−4=1，且b−a=1。\n第3步：a/b=(√5−1)/(√5+1)=(3−√5)/2。\n检验：20a/b≈7.639，向下取整为7。"
      }
    },
    "tags": [
      "square-geometry",
      "pythagorean-theorem",
      "system-of-equations"
    ]
  },
  {
    "number": 10,
    "answer": "80",
    "version": {
      "ko": {
        "prompt": "양수 x,y가 (y−x)²=9y²과 y³=x²을 만족합니다. x+y를 구하세요.",
        "hint": "对平方方程取正、负平方根两种情况，再用正数条件筛选。",
        "working": "1단계: y−x=3y 또는 y−x=−3y입니다. 첫째는 x=−2y라 양수 조건에 어긋납니다.\n2단계: 둘째에서 x=4y입니다. 이를 y³=x²에 넣으면 y³=16y²이므로 y=16입니다.\n확인: x=64이고 x+y=80입니다."
      },
      "en": {
        "prompt": "Positive numbers x,y satisfy (y−x)²=9y² and y³=x². Find x+y.",
        "hint": "Consider both square-root cases, then use positivity.",
        "working": "Step 1: y−x=3y or y−x=−3y. The first gives x=−2y, impossible for positive x,y.\nStep 2: The second gives x=4y. Substituting in y³=x² gives y³=16y², so y=16.\nCheck: x=64 and x+y=80."
      },
      "zh-Hans": {
        "prompt": "正数x、y满足(y−x)²=9y²且y³=x²。求x+y。",
        "hint": "对平方等式分别取正负两种情况，再利用正数条件筛选。",
        "working": "第1步：y−x=3y或y−x=−3y。第一种给出x=−2y，与正数条件矛盾。\n第2步：第二种给出x=4y。代入y³=x²，得y³=16y²，因此y=16。\n检验：x=64，x+y=80。"
      }
    },
    "tags": [
      "system-of-equations",
      "substitution"
    ]
  },
  {
    "number": 11,
    "answer": "45",
    "version": {
      "ko": {
        "prompt": "두 직선의 기울기가 3과 1/2입니다. 두 직선이 이루는 예각의 크기를 구하세요.",
        "hint": "기울기를 각의 탄젠트로 보고 탄젠트 차 공식에 대입하세요.",
        "working": "1단계: 두 방향각을 α,β라 하면 tanα=3, tanβ=1/2입니다.\n2단계: tan(α−β)=(3−1/2)/(1+3/2)=1입니다.\n확인: 두 각의 차는 예각이므로 α−β=45°입니다."
      },
      "en": {
        "prompt": "Two lines have slopes 3 and 1/2. Find the acute angle between them in degrees.",
        "hint": "Treat each slope as the tangent of its angle with the positive x-axis.",
        "working": "Step 1: Let the direction angles be α,β, so tanα=3 and tanβ=1/2.\nStep 2: tan(α−β)=(3−1/2)/(1+3/2)=1.\nCheck: The acute difference is 45°."
      },
      "zh-Hans": {
        "prompt": "两条直线的斜率分别为3和1/2。求它们所成锐角的度数。",
        "hint": "把斜率视为直线与x轴正向夹角的正切，并用正切差公式。",
        "working": "第1步：设方向角为α、β，则tanα=3、tanβ=1/2。\n第2步：tan(α−β)=(3−1/2)/(1+3/2)=1。\n检验：锐角差为45°。"
      }
    },
    "tags": [
      "slope",
      "trigonometry"
    ]
  },
  {
    "number": 12,
    "answer": "575",
    "version": {
      "ko": {
        "prompt": "다음 합을 구하세요: Σ_{k=1}^{5}[(2k)³−(2k−1)³].",
        "hint": "先展开每一项，再分别使用平方和与自然数求和公式。",
        "working": "1단계: (2k)³−(2k−1)³=12k²−6k+1입니다.\n2단계: 1≤k≤5에서 제곱합은55, 합은15입니다.\n확인: 전체는12×55−6×15+5=575입니다."
      },
      "en": {
        "prompt": "Evaluate Σ_{k=1}^{5}[(2k)³−(2k−1)³].",
        "hint": "Expand each term and use formulas for the sums of squares and integers.",
        "working": "Step 1: (2k)³−(2k−1)³=12k²−6k+1.\nStep 2: For k=1,…,5, the square sum is 55 and the integer sum is 15.\nCheck: 12(55)−6(15)+5=575."
      },
      "zh-Hans": {
        "prompt": "求Σ_{k=1}^{5}[(2k)³−(2k−1)³]。",
        "hint": "先展开通项，再分别使用平方和与自然数求和公式。",
        "working": "第1步：(2k)³−(2k−1)³=12k²−6k+1。\n第2步：k从1到5时，平方和为55，整数和为15。\n检验：12×55−6×15+5=575。"
      }
    },
    "tags": [
      "sum-and-difference-of-cubes",
      "sum-of-first-n-squares"
    ]
  },
  {
    "number": 13,
    "answer": "15",
    "version": {
      "ko": {
        "prompt": "리그전에서 각 선수는 다른 모든 선수와 한 번씩 경기합니다. 왼손잡이가 n명, 오른손잡이가 2n명이고, 왼손잡이 선수들의 총 승수가 오른손잡이 선수들의 총 승수의 1.5배입니다. 가능한 최소 총 경기 수를 구하세요.",
        "hint": "胜场比为3:2，所以总场数须能被5整除。再用右撇子内部比赛的胜场数给n设上界。",
        "working": "1단계: 총 경기 T=C(3n,2)이고 왼손잡이 승수는3T/5, 오른손잡이는2T/5입니다. 따라서 T는5의 배수입니다.\n2단계: 오른손잡이끼리의 C(2n,2)=n(2n−1)경기는 모두 오른손잡이가 이깁니다. 따라서2T/5≥n(2n−1)이고 정리하면 n≤2입니다.\n3단계: n=1,2에서 T=3,15이며 5의 배수는15뿐입니다.\n확인: n=2이면 오른손잡이 내부 6경기와 왼손잡이가 나머지 9경기를 이겨 9:6=3:2를 만들 수 있습니다."
      },
      "en": {
        "prompt": "In a round-robin, each pair plays once. There are n left-handed and 2n right-handed players. The left-handed group wins 1.5 times as many games as the right-handed group. Find the least possible total games.",
        "hint": "The win ratio is 3:2, so the total is divisible by 5. Use internal right-handed games to bound n.",
        "working": "Step 1: T=C(3n,2); the groups’ wins are 3T/5 and 2T/5, so T is divisible by 5.\nStep 2: The 2n right-handed players play n(2n−1) games among themselves, all won by that group. Thus 2T/5≥n(2n−1), which yields n≤2.\nStep 3: T is 3 or 15 for n=1 or 2; only 15 is divisible by 5.\nCheck: At n=2, the right-handed group can win its 6 internal games while the left-handed group wins the other 9, a 3:2 ratio."
      },
      "zh-Hans": {
        "prompt": "循环赛中每对选手比赛一次。左撇子有n人，右撇子有2n人。左撇子总胜场是右撇子的1.5倍。求最少比赛总场数。",
        "hint": "胜场比为3:2，因此总场数须被5整除。再用右撇子组内赛的必胜场数限制n。",
        "working": "第1步：总场数T=C(3n,2)，两组胜场分别为3T/5和2T/5，所以T须被5整除。\n第2步：2n名右撇子之间有n(2n−1)场，胜者必为右撇子。因此2T/5≥n(2n−1)，化简得n≤2。\n第3步：n=1、2时T分别为3、15，只有15能被5整除。\n检验：n=2时右撇子可赢组内6场，左撇子赢其余9场，比例为3:2。"
      }
    },
    "tags": [
      "combinations",
      "divisibility"
    ]
  },
  {
    "number": 14,
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "복소수 z가 z⁴=conj(z)를 만족합니다. 이 방정식을 만족하는 복소수 z는 몇 개인가요?",
        "hint": "先单独检查z=0；非零时两边乘z并比较模长。",
        "working": "1단계: z=0은 해입니다. z≠0이면 z⁵=z·z̄=|z|²입니다.\n2단계: 절댓값을 취하면 |z|⁵=|z|²이므로 |z|=1입니다. 따라서 z⁵=1입니다.\n확인: 단위원 위의 다섯제곱근 5개와 0을 합해 총6개입니다."
      },
      "en": {
        "prompt": "A complex number z satisfies z⁴=conjugate(z). How many complex numbers satisfy the equation?",
        "hint": "Check z=0 separately. For nonzero z, multiply by z and compare moduli.",
        "working": "Step 1: z=0 is a solution. If z≠0, multiplying by z gives z⁵=|z|².\nStep 2: Taking absolute values gives |z|⁵=|z|², hence |z|=1 and z⁵=1.\nCheck: There are five fifth roots of unity plus zero, for 6 total."
      },
      "zh-Hans": {
        "prompt": "复数z满足z⁴=其共轭复数。求满足方程的复数z个数。",
        "hint": "先单独检查z=0。若z不为零，两边乘z后比较模长。",
        "working": "第1步：z=0是一个解。若z≠0，两边乘z得z⁵=|z|²。\n第2步：取模得|z|⁵=|z|²，因此|z|=1且z⁵=1。\n检验：五个五次单位根加上0，共6个解。"
      }
    },
    "tags": [
      "complex-number",
      "roots-of-unity"
    ]
  },
  {
    "number": 15,
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "길이 100m인 직선 경로의 수평 투영 길이는 80m입니다. 경로와 수평선이 이루는 각을 θ라 할 때 5cosθ를 구하세요.",
        "hint": "직선 경로 길이와 수평 투영 길이의 비가 cosθ입니다.",
        "working": "1단계: 수평 투영 길이를 경로 길이로 나누면 cosθ입니다. 따라서 cosθ=80/100=4/5입니다.\n확인: 5cosθ=4입니다."
      },
      "en": {
        "prompt": "A straight route is 100 m long, and its horizontal projection is 80 m. If the route makes an angle θ with the horizontal, find 5cosθ.",
        "hint": "The ratio of horizontal projection to route length is cosθ.",
        "working": "Step 1: The horizontal projection divided by the route length is cosθ. Thus cosθ=80/100=4/5.\nCheck: 5cosθ=4."
      },
      "zh-Hans": {
        "prompt": "一条直线路径长100米，其水平投影长80米。若路径与水平方向的夹角为θ，求5cosθ。",
        "hint": "水平投影长度与路径长度之比就是cosθ。",
        "working": "第1步：水平投影长度除以路径长度就是cosθ。因此cosθ=80/100=4/5。\n检验：5cosθ=4。"
      }
    },
    "tags": [
      "trigonometry",
      "right-triangle"
    ]
  },
  {
    "number": 16,
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "복소수 z가 |z−(1+2i)|=5를 만족합니다. z의 허수부가 가질 수 있는 최댓값을 구하세요.",
        "hint": "这是复平面中以(1,2)为圆心、半径5的圆。",
        "working": "1단계: z=u+vi라 두면 (u−1)²+(v−2)²=25입니다.\n2단계: v는 중심의 높이2에 반지름5를 더한 값보다 클 수 없습니다.\n확인: 가장 위 점 (1,7)에서 최댓값7을 얻습니다."
      },
      "en": {
        "prompt": "A complex number z satisfies |z−(1+2i)|=5. Find the greatest possible imaginary part of z.",
        "hint": "Interpret the equation as a circle in the complex plane centered at (1,2) with radius 5.",
        "working": "Step 1: Write z=u+vi. Then (u−1)²+(v−2)²=25.\nStep 2: The imaginary part cannot exceed the center’s y-coordinate plus the radius, 2+5.\nCheck: The top point (1,7) attains the maximum 7."
      },
      "zh-Hans": {
        "prompt": "复数z满足|z−(1+2i)|=5。求z的虚部最大值。",
        "hint": "将等式看作复平面上圆心为(1,2)、半径为5的圆。",
        "working": "第1步：令z=u+vi，则(u−1)²+(v−2)²=25。\n第2步：虚部最大为圆心纵坐标加半径，即2+5。\n检验：圆的最高点(1,7)可达到最大值7。"
      }
    },
    "tags": [
      "complex-number",
      "optimization"
    ]
  },
  {
    "number": 17,
    "answer": "24",
    "version": {
      "ko": {
        "prompt": "세 상자 중 한 곳에 공 하나를 먼저 넣은 뒤, 한 번에 공 두 개를 각각 독립적으로 세 상자 중 하나에 균등하게 넣습니다. 총 공이 9개일 때 세 상자 모두 홀수 개를 가질 확률을 p라 하세요. ⌊100p⌋를 구하세요.",
        "hint": "加入一对球后，依当前奇数箱数量分情况建立递推。",
        "working": "1단계: t쌍을 더한 뒤 세 상자가 모두 홀수일 확률을 p_t라 둡니다. 처음에는 p_0=0입니다.\n2단계: 모두 홀수 상태라면 새 두 공이 같은 상자에 갈 확률이1/3입니다. 하나만 홀수 상태라면 두 짝수 상자에 각각 하나씩 갈 확률이2/9입니다. 따라서 p_{t+1}=2/9+p_t/9입니다.\n3단계: 이를 풀면 p_t=1/4(1−9^(−t))입니다. 9개 공은 네 쌍을 추가한 것이므로 p_4=1640/6561입니다.\n확인: 100p_4≈24.996이므로 내림값은24입니다."
      },
      "en": {
        "prompt": "Start with one ball in one of three boxes, then add balls in pairs, each independently and uniformly to a box. With 9 balls total, let p be the probability all boxes have odd counts. Find ⌊100p⌋.",
        "hint": "After each pair, condition on whether one or all three box counts are odd.",
        "working": "Step 1: Let p_t be the probability all three counts are odd after t added pairs; p_0=0.\nStep 2: From the all-odd state, both new balls must go to the same box (1/3). From a state with one odd count, they must go to the two even boxes separately (2/9). Thus p_{t+1}=2/9+p_t/9.\nStep 3: Solving gives p_t=(1/4)(1−9^(−t)). Nine total balls means four added pairs, so p_4=1640/6561.\nCheck: 100p_4≈24.996, whose floor is 24."
      },
      "zh-Hans": {
        "prompt": "先将1个球放入三个箱子之一，此后每次加入两个球，每个球独立等概率放入一个箱子。总球数为9时，三个箱子球数均为奇数的概率为p。求⌊100p⌋。",
        "hint": "每加入一对球后，按当前奇数箱数分类建立递推。",
        "working": "第1步：设加入t对球后，三个箱子球数均为奇数的概率为p_t，初始p_0=0。\n第2步：当前全为奇数时，新两球须进同一箱，概率1/3；若只有一个箱子为奇数，则两球须分别进入另外两个偶数箱，概率2/9。因此p_{t+1}=2/9+p_t/9。\n第3步：解得p_t=(1/4)(1−9^(−t))。总数9表示加入了4对球，所以p_4=1640/6561。\n检验：100p_4≈24.996，向下取整为24。"
      }
    },
    "tags": [
      "recursive-probability",
      "recursion"
    ]
  },
  {
    "number": 18,
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "반지름이 1인 두 원의 중심 사이 거리는 1입니다. 두 원 모두에 내접하는 가장 큰 원을 C₃라 합니다. 원 C₄의 중심은 두 큰 원 중심을 이은 선분의 수직이등분선 위에 있고, C₁에 내접하며 C₃와 외접합니다. C₄의 반지름을 기약분수로 나타냈을 때 분모를 구하세요.",
        "hint": "두 큰 원 중심의 중점을 이용해 C₃의 반지름을 구한 뒤, 세 원의 중심이 만드는 직각삼각형을 세우세요.",
        "working": "1단계: 큰 원 중심의 중점 M에서 각 중심까지는1/2이므로 C3의 반지름은1/2입니다.\n2단계: C4의 반지름을 r이라 하면 MP=1/2+r, C1P=1−r이고, C1M=1/2입니다.\n3단계: (1/2)²+(1/2+r)²=(1−r)²에서 3r=1/2, 즉 r=1/6입니다.\n확인: 기약분수의 분모는6입니다."
      },
      "en": {
        "prompt": "Two unit circles have centers 1 unit apart. The largest circle C3 is internally tangent to both. Circle C4 has its center on the perpendicular bisector of the large centers, is internally tangent to C1 and externally tangent to C3. Find the denominator of the reduced radius of C4.",
        "hint": "Find C3’s radius from the midpoint, then use a right triangle between circle centers.",
        "working": "Step 1: The midpoint M is 1/2 from either large center, so C3 has radius 1/2.\nStep 2: If C4 has radius r, then MP=1/2+r, C1P=1−r, and C1M=1/2.\nStep 3: Pythagoras gives (1/2)²+(1/2+r)²=(1−r)², so 3r=1/2 and r=1/6.\nCheck: The reduced denominator is 6."
      },
      "zh-Hans": {
        "prompt": "两个单位圆的圆心相距1。最大圆C3同时与两圆内切。C4圆心位于两大圆圆心连线的垂直平分线上，且与C1内切、与C3外切。求C4半径最简分数的分母。",
        "hint": "先求中点处C3半径，再对圆心构成的直角三角形使用勾股定理。",
        "working": "第1步：中点M到任一大圆圆心距离为1/2，因此C3半径为1/2。\n第2步：设C4半径为r，则MP=1/2+r、C1P=1−r，且C1M=1/2。\n第3步：由勾股定理，(1/2)²+(1/2+r)²=(1−r)²，得3r=1/2，所以r=1/6。\n检验：最简分数的分母为6。"
      }
    },
    "tags": [
      "tangent-circles",
      "coordinate-geometry"
    ]
  },
  {
    "number": 19,
    "answer": "1",
    "version": {
      "ko": {
        "prompt": "x>0이고 log₄x·log₈x=1/6일 때, 가능한 두 x값의 곱을 구하세요.",
        "hint": "令t=log₂x，将两个对数都改写成t。",
        "working": "1단계: log₄x=t/2, log₈x=t/3입니다.\n2단계: 곱 조건은 t²/6=1/6이므로 t=±1입니다. 따라서 x=2 또는1/2입니다.\n확인: 두 값의 곱은1입니다."
      },
      "en": {
        "prompt": "For x>0, log₄x·log₈x=1/6. Find the product of the two possible values of x.",
        "hint": "Let t=log₂x and rewrite both logarithms.",
        "working": "Step 1: log₄x=t/2 and log₈x=t/3.\nStep 2: t²/6=1/6, so t=±1 and x=2 or 1/2.\nCheck: Their product is 1."
      },
      "zh-Hans": {
        "prompt": "x>0且log₄x·log₈x=1/6。求两个可能的x值之积。",
        "hint": "令t=log₂x，将两个对数都用t表示。",
        "working": "第1步：log₄x=t/2，log₈x=t/3。\n第2步：t²/6=1/6，所以t=±1，得x=2或1/2。\n检验：两解之积为1。"
      }
    },
    "tags": [
      "logarithm",
      "vietas-formulas"
    ]
  },
  {
    "number": 20,
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "수열 S₁=1, Sₙ=2Sₙ₋₁+n−2 (n≥2)입니다. S₂₀₂₄의 일의 자리를 구하세요.",
        "hint": "Tₙ=Sₙ+n으로 두어 점화식을 단순화하세요.",
        "working": "1단계: Tₙ=Sₙ+n=2Sₙ₋₁+n−2+n=2(Sₙ₋₁+n−1)=2Tₙ₋₁입니다. T₁=2이므로 Tₙ=2ⁿ입니다.\n2단계: Sₙ=2ⁿ−n입니다. 2의 거듭제곱은 일의 자리 2,4,8,6이 반복되고 2024는 4의 배수라 일의 자리는6입니다.\n확인: 2024의 일의 자리는4이므로 S₂₀₂₄의 일의 자리는6−4=2입니다."
      },
      "en": {
        "prompt": "A sequence is defined by S₁=1 and Sₙ=2Sₙ₋₁+n−2 for n≥2. Find the units digit of S₂₀₂₄.",
        "hint": "Set Tₙ=Sₙ+n to simplify the recurrence.",
        "working": "Step 1: Tₙ=Sₙ+n=2(Sₙ₋₁+n−1)=2Tₙ₋₁, with T₁=2. Hence Tₙ=2ⁿ and Sₙ=2ⁿ−n.\nStep 2: Powers of 2 cycle 2,4,8,6; 2²⁰²⁴ ends in 6.\nCheck: 2024 ends in 4, so S₂₀₂₄ ends in 6−4=2."
      },
      "zh-Hans": {
        "prompt": "数列满足S₁=1，且n≥2时Sₙ=2Sₙ₋₁+n−2。求S₂₀₂₄的个位数字。",
        "hint": "令Tₙ=Sₙ+n以简化递推式。",
        "working": "第1步：Tₙ=Sₙ+n=2(Sₙ₋₁+n−1)=2Tₙ₋₁，且T₁=2，因此Tₙ=2ⁿ，Sₙ=2ⁿ−n。\n第2步：2的幂个位按2、4、8、6循环；2²⁰²⁴个位为6。\n检验：2024个位为4，所以S₂₀₂₄个位是6−4=2。"
      }
    },
    "tags": [
      "recursion",
      "units-digit"
    ]
  },
  {
    "number": 21,
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "정이십면체의 꼭짓점을 변으로 연결해 그래프를 만듭니다. 한 꼭짓점 R을 고정하고, 나머지 11개 꼭짓점에서 서로 다른 두 점 Q,S를 순서 있게 균등하게 고릅니다. d(R,Q)>d(R,S)일 확률을 기약분수로 나타냈을 때 분자를 구하세요.",
        "hint": "按到R的最短棱数分层，统计相同距离的点对。",
        "working": "1단계: 정이십면체에서 R으로부터 거리1,2,3인 꼭짓점은 각각5,5,1개입니다.\n2단계: 11개 중 무순서 두 점은 C(11,2)=55쌍입니다. 같은 거리인 쌍은 C(5,2)+C(5,2)=20쌍이므로 거리 차가 있는 쌍은35쌍입니다.\n3단계: 각 거리 차 쌍에서 Q가 더 먼 점이 될 순서는 하나뿐입니다. 전체 순서쌍은110개입니다.\n확인: 확률은35/110=7/22이므로 분자는7입니다."
      },
      "en": {
        "prompt": "The edges of an icosahedron form a graph. Fix R and choose an ordered pair of distinct vertices (Q,S) uniformly from the other 11. Find the numerator of the reduced probability that d(R,Q)>d(R,S).",
        "hint": "Group vertices by shortest edge distance from R and count ties.",
        "working": "Step 1: The distance layers from R contain 5, 5 and 1 vertices at distances 1,2,3.\nStep 2: There are C(11,2)=55 unordered pairs. Equal-distance pairs number C(5,2)+C(5,2)=20, leaving 35 unequal pairs.\nStep 3: Exactly one ordering of each unequal pair puts the farther vertex at Q. There are 110 ordered pairs total.\nCheck: The probability is 35/110=7/22, so the numerator is 7."
      },
      "zh-Hans": {
        "prompt": "正二十面体的棱构成图。固定R，从其余11个顶点中等可能选择不同顶点组成有序对(Q,S)。求d(R,Q)>d(R,S)的概率最简分数分子。",
        "hint": "按到R的最短棱数分层，并统计距离相同的点对。",
        "working": "第1步：到R的距离为1、2、3的顶点分别有5、5、1个。\n第2步：无序点对共有C(11,2)=55对。同距离点对有C(5,2)+C(5,2)=20对，故不同距离点对有35对。\n第3步：每对不同距离点只有一种次序使较远点为Q。总有序对为110个。\n检验：概率为35/110=7/22，分子为7。"
      }
    },
    "tags": [
      "graph-theory",
      "basic-probability",
      "symmetry"
    ]
  },
  {
    "number": 22,
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "양의 정수에 정의된 유일한 함수 f가 모든 n에 대해 Σ_{d|n} d·f(n/d)=1을 만족합니다. f(2³·3²)를 구하세요.",
        "hint": "먼저 n=pᵉ에서 f(pᵉ)=1−p가 됨을 보이고, 서로 다른 소수 거듭제곱으로 곱셈적으로 분해하세요.",
        "working": "1단계: n=1이면 f(1)=1입니다. n=pᵉ에 대해 식을 쓰고 앞에서 구한 값을 대입하면 f(pᵉ)=1−p가 됩니다. 실제로 pᵉ+(1−p)(1+p+…+p^{e−1})=1입니다.\n2단계: 왼쪽은 두 산술함수 n과 f의 디리클레 합성곱입니다. 상수함수 1과 n은 곱셈적이므로, 이 등식을 만족하는 f도 서로소인 입력에서 곱셈적으로 분해됩니다.\n확인: 2와 3은 서로소이므로 f(2³·3²)=f(2³)f(3²)=(1−2)(1−3)=2입니다."
      },
      "en": {
        "prompt": "A unique function f on positive integers satisfies Σ_{d|n} d·f(n/d)=1 for every n. Find f(2³·3²).",
        "hint": "First derive f(pᵉ)=1−p, then use the multiplicative factorization for distinct primes.",
        "working": "Step 1: The case n=1 gives f(1)=1. Applying the equation to n=pᵉ and solving successively gives f(pᵉ)=1−p; indeed, pᵉ+(1−p)(1+p+…+p^{e−1})=1.\nStep 2: The left side is the Dirichlet convolution of the arithmetic functions n and f. Since n and the constant-one function are multiplicative, the unique f satisfying the identity is multiplicative as well.\nCheck: 2 and 3 are coprime, so f(2³·3²)=f(2³)f(3²)=(1−2)(1−3)=2."
      },
      "zh-Hans": {
        "prompt": "正整数函数f满足对所有n，Σ_{d|n}d·f(n/d)=1。求f(2³·3²)。",
        "hint": "先由n=pᵉ推出f(pᵉ)=1−p，再对不同质数幂使用乘法分解。",
        "working": "第1步：n=1时得f(1)=1。将n=pᵉ代入并逐步求解，可得f(pᵉ)=1−p；事实上，pᵉ+(1−p)(1+p+…+p^{e−1})=1。\n第2步：等式左侧是算术函数n与f的狄利克雷卷积。函数n与恒等于1的函数都是积性函数，因此满足该恒等式的唯一函数f也具有积性。\n检验：2与3互质，所以f(2³·3²)=f(2³)f(3²)=(1−2)(1−3)=2。"
      }
    },
    "tags": [
      "prime-factorization",
      "recursion"
    ]
  },
  {
    "number": 23,
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "x>0일 때 x+9/x의 최솟값이 6이 되도록 하는 x를 구하세요.",
        "hint": "对x与9/x使用算术平均数与几何平均数不等式。",
        "working": "1단계: x>0이므로 x+9/x≥2√(x·9/x)=6입니다.\n2단계: 등호는 두 양이 같을 때, x=9/x에서 성립합니다.\n확인: x²=9이고 x>0이므로 x=3입니다."
      },
      "en": {
        "prompt": "For x>0, determine when x+9/x attains its minimum value 6.",
        "hint": "Apply AM-GM to x and 9/x.",
        "working": "Step 1: Since x>0, AM-GM gives x+9/x≥2√9=6.\nStep 2: Equality requires x=9/x.\nCheck: x²=9 and x>0, so x=3."
      },
      "zh-Hans": {
        "prompt": "x>0时，求x+9/x取最小值6时的x。",
        "hint": "对x与9/x使用算术平均数—几何平均数不等式。",
        "working": "第1步：x>0，由AM-GM得x+9/x≥2√9=6。\n第2步：等号要求x=9/x。\n检验：x²=9且x>0，所以x=3。"
      }
    },
    "tags": [
      "am-gm-inequality"
    ]
  },
  {
    "number": 24,
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "원소가 6개인 집합에서 A₁⊆A₂⊆A₃를 만족하는 순서 있는 세 부분집합을 고릅니다. 이러한 순서쌍의 수를 N이라 할 때 N의 일의 자리를 구하세요.",
        "hint": "对每个元素，考虑它首次出现在哪个子集中，或从未出现。",
        "working": "1단계: 원소 하나마다 A₁에서 처음 나타남, A₂에서 처음 나타남, A₃에서 처음 나타남, 또는 끝까지 나타나지 않음의 네 선택지가 있습니다.\n2단계: 6개 원소의 선택은 독립적이므로 N=4⁶=4096입니다.\n확인: 일의 자리는6입니다."
      },
      "en": {
        "prompt": "From a 6-element set, choose nested subsets A₁⊆A₂⊆A₃. Let N be the number of such ordered triples. Find the units digit of N.",
        "hint": "For each element, choose the first subset in which it appears, or never.",
        "working": "Step 1: Each element has four choices: first appears in A₁, A₂, A₃, or never appears.\nStep 2: The choices are independent, so N=4⁶=4096.\nCheck: The units digit is 6."
      },
      "zh-Hans": {
        "prompt": "从含6个元素的集合中选取三个嵌套子集A₁⊆A₂⊆A₃。设这样的有序三元组数为N，求N的个位数字。",
        "hint": "对每个元素，确定它首次出现的子集，或确定它始终不出现。",
        "working": "第1步：每个元素有4种选择：首次出现在A₁、A₂、A₃中，或始终不出现。\n第2步：各元素选择独立，因此N=4⁶=4096。\n检验：个位数字为6。"
      }
    },
    "tags": [
      "subsets",
      "multiplication-principle",
      "modular-arithmetic"
    ]
  },
  {
    "number": 25,
    "answer": "1",
    "version": {
      "ko": {
        "prompt": "(1+it)²⁰²³의 허수부에서 t²⁰²³의 계수의 절댓값을 구하세요.",
        "hint": "虚部只包含奇次幂；最高次项直接由二项式展开得到。",
        "working": "1단계: 이항정리에서 t²⁰²³항은 (it)²⁰²³입니다.\n2단계: 2023≡3 (mod4)이므로 i²⁰²³=−i입니다. 따라서 허수부의 계수는−1입니다.\n확인: 계수의 절댓값은1입니다."
      },
      "en": {
        "prompt": "What is the absolute value of the coefficient of t²⁰²³ in the imaginary part of (1+it)²⁰²³?",
        "hint": "Only odd powers contribute to the imaginary part; read the leading term from the binomial expansion.",
        "working": "Step 1: The t²⁰²³ term is (it)²⁰²³.\nStep 2: Since 2023≡3 (mod 4), i²⁰²³=−i, so the imaginary coefficient is −1.\nCheck: Its absolute value is 1."
      },
      "zh-Hans": {
        "prompt": "求复数多项式(1+it)²⁰²³的虚部中t²⁰²³项系数的绝对值。",
        "hint": "虚部只含奇次幂；最高次项可直接从二项式展开读取。",
        "working": "第1步：二项式展开中的t²⁰²³项为(it)²⁰²³。\n第2步：2023≡3 (mod 4)，所以i²⁰²³=−i，虚部系数为−1。\n检验：系数绝对值为1。"
      }
    },
    "tags": [
      "de-moivres-theorem",
      "binomial-theorem"
    ]
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2023 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
