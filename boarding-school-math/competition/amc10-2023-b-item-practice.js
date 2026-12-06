// GFIELD-authored item-specific analogous practice linked to 2023 AMC 10B questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "1",
    "version": {
      "ko": {
        "prompt": "주스 4 1/2L를 같은 크기의 컵 5개에 똑같이 나눕니다. 각 컵을 가득 채우려면 더 필요한 양은 몇 L입니까? 답을 1/10L 단위로 나타내세요.",
        "hint": "전체 양을 5로 나누어 한 컵의 양을 구하고 1L에서 뺍니다.",
        "working": "1단계: 4 1/2=9/2L입니다. 한 컵에는 (9/2)÷5=9/10L가 들어갑니다.\n2단계: 가득 채우려면 1−9/10=1/10L가 더 필요합니다.\n확인: 1/10L는 0.1L이므로 1/10L 단위의 수는 1입니다."
      },
      "en": {
        "prompt": "A pitcher has 4 1/2 liters of juice, divided equally among 5 identical cups. How much more is needed to fill one cup? Give your answer in tenths of a liter.",
        "hint": "Divide the total among five cups, then subtract from 1 liter.",
        "working": "Step 1: 4 1/2=9/2 liters, so each cup gets (9/2)÷5=9/10 liter.\nStep 2: A full cup needs 1−9/10=1/10 liter more.\nCheck: That is 1 tenth of a liter."
      },
      "zh-Hans": {
        "prompt": "将4 1/2升果汁平均倒入5个相同的杯子。每杯还差多少升才能装满？请用0.1升为单位作答。",
        "hint": "先把总量平均分成5份，再用1升减去每杯的量。",
        "working": "第1步：4 1/2=9/2升，每杯有(9/2)÷5=9/10升。\n第2步：装满还需1−9/10=1/10升。\n检验：以0.1升为单位，答案是1。"
      }
    },
    "tags": [
      "fraction"
    ]
  },
  {
    "number": 2,
    "answer": "100",
    "version": {
      "ko": {
        "prompt": "商品 정가를 x달러라 하고, 할인 20% 후 세금 7.5%를 더합니다. 총액이 43달러 이하일 때 가능한 최고 정가의 두 배를 구하세요.",
        "hint": "把折扣和税合并成原价的一个乘数，再解不等式。",
        "working": "1단계: 할인 후 가격은 0.8x입니다. 세금까지 더한 가격은 1.075×0.8x=0.86x입니다.\n2단계: 0.86x≤43이므로 x≤43÷0.86=50입니다.\n확인: 정가 50달러면 총액은 43달러이므로 가능한 최고 정가는 50달러이므로 답은 100입니다."
      },
      "en": {
        "prompt": "An item costs x dollars before a 20% discount and 7.5% tax on the discounted price. If the total is at most $43, find twice the greatest possible original price.",
        "hint": "Combine the discount and tax into one multiplier on x, then solve an inequality.",
        "working": "Step 1: The discounted price is 0.8x, and the taxed total is 1.075(0.8x)=0.86x.\nStep 2: Since 0.86x≤43, x≤43/0.86=50.\nCheck: At $50 the total is exactly $43, so the greatest original price is $50, so twice that amount is 100."
      },
      "zh-Hans": {
        "prompt": "一件商品原价x美元，先打八折，再按折后价格收7.5%的税。若总价不超过43美元，求原价最高值的两倍。",
        "hint": "把折扣和税合并为原价的乘数，再解不等式。",
        "working": "第1步：折后价格为0.8x，含税总价为1.075(0.8x)=0.86x。\n第2步：由0.86x≤43，得x≤43÷0.86=50。\n检验：原价最高为50美元，两倍为100。"
      }
    },
    "tags": [
      "percentage",
      "inequality"
    ]
  },
  {
    "number": 3,
    "answer": "194",
    "version": {
      "ko": {
        "prompt": "원에 내접한 두 직각삼각형의 빗변 길이가 각각 5와 13입니다. 두 삼각형의 넓이 비는 25:169입니다. 이 비의 두 항을 더하세요.",
        "hint": "원의 지름은 내접 직각삼각형의 빗변입니다. 삼각형 넓이는 변의 길이 제곱에 비례합니다.",
        "working": "1단계: 원에 내접한 직각삼각형의 빗변은 원의 지름이므로 두 지름의 비는 5:13입니다.\n2단계: 넓이 비는 5²:13²=25:169입니다.\n확인: 25+169=194입니다."
      },
      "en": {
        "prompt": "Two right triangles inscribed in circles have hypotenuses 5 and 13. Their areas are in the ratio 25:169. Find the sum of the terms of this ratio.",
        "hint": "A circle’s diameter is the hypotenuse of an inscribed right triangle. Scale the area by the square of the diameter.",
        "working": "Step 1: The hypotenuse is the circle’s diameter, so the diameter ratio is 5:13.\nStep 2: The area ratio is 5²:13²=25:169.\nCheck: 25+169=194."
      },
      "zh-Hans": {
        "prompt": "两个内接于圆的直角三角形，其斜边分别为5和13。两三角形面积之比为25:169。求比的两项之和。",
        "hint": "圆的直径是内接直角三角形的斜边。面积比按直径比的平方计算。",
        "working": "第1步：斜边就是圆的直径，因此直径比为5:13。\n第2步：面积比为5²:13²=25:169。\n检验：25+169=194。"
      }
    },
    "tags": [
      "circumcircle-circumcenter-and-circumradius",
      "right-triangle",
      "area-ratio"
    ]
  },
  {
    "number": 4,
    "answer": "256",
    "version": {
      "ko": {
        "prompt": "직사각형 띠의 길이는 3.2km, 너비는 8mm입니다. 넓이를 cm²로 구한 뒤 1000으로 나눈 값을 구하세요.",
        "hint": "먼저 두 길이를 모두 cm로 바꾸세요.",
        "working": "1단계: 3.2km=320,000cm이고 8mm=0.8cm입니다.\n2단계: 넓이는 320,000×0.8=256,000cm²입니다.\n확인: 256,000÷1000=256입니다."
      },
      "en": {
        "prompt": "A rectangular strip is 3.2 km long and 8 mm wide. Find its area in square centimeters, then divide by 1000.",
        "hint": "Convert both measurements to centimeters first.",
        "working": "Step 1: 3.2 km=320,000 cm and 8 mm=0.8 cm.\nStep 2: The area is 320,000×0.8=256,000 cm².\nCheck: Dividing by 1000 gives 256."
      },
      "zh-Hans": {
        "prompt": "一条长方形带长3.2千米、宽8毫米。求其面积（平方厘米）再除以1000。",
        "hint": "先把两个长度都换算成厘米。",
        "working": "第1步：3.2千米=320,000厘米，8毫米=0.8厘米。\n第2步：面积为320,000×0.8=256,000平方厘米。\n检验：除以1000得256。"
      }
    },
    "tags": [
      "unit-conversion",
      "rectangle",
      "area"
    ]
  },
  {
    "number": 5,
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "한 정수 목록의 합은 S이고 항의 수는 n입니다. 각 항을 4배 하면 합은 60이고, 각 항에 4를 더하면 합은 55입니다. n을 구하세요.",
        "hint": "두 조건에서 먼저 원래 합 S를 구한 다음, 항마다 더한 총량을 비교하세요.",
        "working": "1단계: 4S=60이므로 S=15입니다.\n2단계: 각 항에 4를 더하면 합은 4n만큼 증가합니다. 따라서 15+4n=55입니다.\n확인: 4n=40이므로 n=10입니다."
      },
      "en": {
        "prompt": "A list of integers has sum S and n terms. Multiplying every term by 4 gives sum 60; adding 4 to every term gives sum 55. Find n.",
        "hint": "Find the original sum S first, then compare the total added by increasing each term.",
        "working": "Step 1: Since 4S=60, S=15.\nStep 2: Adding 4 to each of n terms increases the sum by 4n, so 15+4n=55.\nCheck: n=10."
      },
      "zh-Hans": {
        "prompt": "一列整数有n项，总和为S。每项乘4后总和为60；每项加4后总和为55。求n。",
        "hint": "先求原总和S，再比较逐项增加所造成的总增量。",
        "working": "第1步：4S=60，所以S=15。\n第2步：每项加4，总和增加4n，因此15+4n=55。\n检验：n=10。"
      }
    },
    "tags": [
      "system-of-equations",
      "summation"
    ]
  },
  {
    "number": 6,
    "answer": "674",
    "version": {
      "ko": {
        "prompt": "数列从1、3开始，此后每一项都等于前两项之和。求前2024项中的偶数项个数。",
        "hint": "只追踪奇偶性，写出前几项的奇偶循环。",
        "working": "1단계: 홀수+홀수=짝수이고, 다음 두 합은 홀수+짝수=홀수, 짝수+홀수=홀수입니다.\n2단계: 홀짝 패턴은 홀수, 홀수, 짝수로 반복됩니다.\n확인: 2024=3×674+2이므로 완전한 주기 674개마다 짝수가 하나씩 있어 674개입니다."
      },
      "en": {
        "prompt": "A sequence begins 1, 3, and each later term is the sum of the previous two. How many of the first 2024 terms are even?",
        "hint": "Track only parity and identify the repeating pattern.",
        "working": "Step 1: Odd+odd is even; then odd+even and even+odd are odd.\nStep 2: The parity pattern repeats odd, odd, even.\nCheck: 2024=3×674+2, so there are 674 complete cycles and 674 even terms."
      },
      "zh-Hans": {
        "prompt": "数列以1、3开头，此后每项等于前两项之和。前2024项中有多少项为偶数？",
        "hint": "只追踪奇偶性，找出循环规律。",
        "working": "第1步：奇数加奇数得偶数；接着奇数加偶数、偶数加奇数都得奇数。\n第2步：奇偶模式循环为奇、奇、偶。\n检验：2024=3×674+2，因此有674个完整周期，也有674个偶数项。"
      }
    },
    "tags": [
      "parity",
      "recursion",
      "pattern-recognition"
    ]
  },
  {
    "number": 7,
    "answer": "30",
    "version": {
      "ko": {
        "prompt": "정사각형 ABCD의 중심 O를 기준으로 A를 30° 회전시킨 점이 E입니다. 회전 방향은 AB가 ∠EAO 안에 놓이도록 합니다. ∠EAB를 구하세요.",
        "hint": "OA=OE이므로 삼각형 AOE는 이등변삼각형입니다. 정사각형의 대각선은 꼭짓점 각을 이등분합니다.",
        "working": "1단계: ∠AOE=30°이므로 밑각 ∠EAO=(180°−30°)/2=75°입니다.\n2단계: 정사각형 대각선 AO가 직각을 이등분하므로 ∠BAO=45°입니다.\n확인: AB가 두 각 사이에 있어 ∠EAB=75°−45°=30°입니다."
      },
      "en": {
        "prompt": "In square ABCD with center O, rotate A by 30° about O to E, choosing the direction so AB lies inside ∠EAO. Find ∠EAB.",
        "hint": "OA=OE makes triangle AOE isosceles. A square’s diagonal bisects its vertex angle.",
        "working": "Step 1: Since ∠AOE=30°, each base angle of isosceles triangle AOE is 75°.\nStep 2: The square’s diagonal AO bisects its right angle, so ∠BAO=45°.\nCheck: ∠EAB=75°−45°=30°."
      },
      "zh-Hans": {
        "prompt": "正方形ABCD的中心为O，将A绕O旋转30°得到E，并选择使AB位于∠EAO内部的旋转方向。求∠EAB。",
        "hint": "OA=OE，所以△AOE为等腰三角形；正方形对角线平分顶角。",
        "working": "第1步：∠AOE=30°，等腰三角形AOE的底角为(180°−30°)÷2=75°。\n第2步：正方形对角线AO平分直角，所以∠BAO=45°。\n检验：AB位于两角之间，∠EAB=75°−45°=30°。"
      }
    },
    "tags": [
      "angle-chasing",
      "isosceles-triangle",
      "transformation"
    ]
  },
  {
    "number": 8,
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "求3^2024+2^2025的个位数字。",
        "hint": "각 거듭제곱의 일의 자리 주기를 찾고 지수를 주기로 나눕니다.",
        "working": "1단계: 3의 거듭제곱 일의 자리는 3,9,7,1의 주기 4입니다. 2024는 4의 배수이므로 3^2024의 끝자리는 1입니다.\n2단계: 2의 거듭제곱은 2,4,8,6의 주기 4입니다. 2025를 4로 나눈 나머지는 1이므로 끝자리는 2입니다.\n확인: 합의 일의 자리는 1+2=3입니다."
      },
      "en": {
        "prompt": "Find the units digit of 3^2024+2^2025.",
        "hint": "Find each units-digit cycle and reduce the exponents modulo the cycle length.",
        "working": "Step 1: Powers of 3 have units digits 3,9,7,1 in a cycle of 4. Since 2024 is divisible by 4, 3^2024 ends in 1.\nStep 2: Powers of 2 cycle 2,4,8,6. Since 2025≡1 (mod 4), 2^2025 ends in 2.\nCheck: The sum ends in 1+2=3."
      },
      "zh-Hans": {
        "prompt": "求3^2024+2^2025的个位数字。",
        "hint": "找出个位数字循环，并将指数按周期取余。",
        "working": "第1步：3的幂个位按3、9、7、1循环，周期为4。2024是4的倍数，所以3^2024个位为1。\n第2步：2的幂个位按2、4、8、6循环。2025除以4余1，所以2^2025个位为2。\n检验：和的个位为1+2=3。"
      }
    },
    "tags": [
      "units-digit",
      "modular-arithmetic",
      "pattern-recognition"
    ]
  },
  {
    "number": 9,
    "answer": "999",
    "version": {
      "ko": {
        "prompt": "연속한 양의 완전제곱수 n²과 (n+1)²의 차가 1999 이하입니다. 가능한 제곱수 쌍의 수를 구하세요.",
        "hint": "차를 전개하면 n에 대한 간단한 부등식이 됩니다.",
        "working": "1단계: (n+1)²−n²=2n+1입니다.\n2단계: 2n+1≤1999이므로 n≤999입니다. n은 양의 정수입니다.\n확인: n=1부터999까지 각 n마다 쌍 하나가 생겨 총 999쌍입니다."
      },
      "en": {
        "prompt": "For consecutive positive squares n² and (n+1)², their difference is at most 1999. How many such pairs are possible?",
        "hint": "Expand the difference to get a simple inequality in n.",
        "working": "Step 1: (n+1)²−n²=2n+1.\nStep 2: 2n+1≤1999 gives n≤999, with n positive.\nCheck: Each n from 1 to 999 gives one pair, for 999 pairs."
      },
      "zh-Hans": {
        "prompt": "连续正整数平方n²与(n+1)²之差不超过1999。这样的平方数对有多少组？",
        "hint": "展开平方差，得到关于n的不等式。",
        "working": "第1步：(n+1)²−n²=2n+1。\n第2步：2n+1≤1999，所以1≤n≤999。\n检验：每个n对应一组，共999组。"
      }
    },
    "tags": [
      "perfect-square",
      "difference-of-squares",
      "counting-integers-in-a-range"
    ]
  },
  {
    "number": 10,
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "3×3 격자에서 서로 변을 공유하는 모든 두 칸 중 적어도 한 칸을 표시해야 합니다. 표시 칸의 최소 개수를 구하세요.",
        "hint": "서로 겹치지 않는 인접 쌍 네 개를 찾아 하한을 만들고, 네 칸으로 가능한 배치를 찾으세요.",
        "working": "1단계: 서로 겹치지 않는 인접 쌍 (1,1)-(1,2), (2,1)-(2,2), (3,1)-(3,2), (1,3)-(2,3)을 만들 수 있습니다. 각 쌍마다 적어도 한 칸을 표시해야 하므로 네 칸 미만으로는 불가능합니다.\n2단계: 위·아래 변의 가운데 칸 두 개와 왼쪽·오른쪽 변의 가운데 칸 두 개를 표시합니다. 모든 가로·세로 인접 쌍은 이 네 칸 중 하나를 포함합니다.\n확인: 하한과 구성이 일치하므로 최소는 4입니다."
      },
      "en": {
        "prompt": "In a 3×3 grid, mark cells so that every pair of cells sharing an edge contains at least one marked cell. Find the minimum number of marked cells.",
        "hint": "Find four disjoint adjacent pairs for a lower bound, then exhibit four cells that work.",
        "working": "Step 1: The grid contains four pairwise disjoint adjacent pairs: (1,1)-(1,2), (2,1)-(2,2), (3,1)-(3,2), and (1,3)-(2,3). Each pair needs a marked cell, so at least four are required.\nStep 2: Mark the four edge-center cells. Every horizontal or vertical adjacent pair contains one of them.\nCheck: The lower bound is attained; the minimum is 4."
      },
      "zh-Hans": {
        "prompt": "在3×3方格中标记若干格，要求每一对共边相邻的格至少有一格被标记。求最少标记格数。",
        "hint": "找出四对互不重叠的相邻格给出下界，再构造四格方案。",
        "working": "第1步：方格中可找到四对彼此不重叠的相邻格：(1,1)-(1,2)、(2,1)-(2,2)、(3,1)-(3,2)、(1,3)-(2,3)。每对至少要标记一格，因此至少需要4格。\n第2步：标记上、下、左、右四个边中点格。每一对横向或纵向相邻格都含有其中一格。\n检验：下界可达到，最少为4格。"
      }
    },
    "tags": [
      "combinatorial-game",
      "extremal-argument"
    ]
  },
  {
    "number": 11,
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "$10, $20, $50 지폐를 각각 a,b,c장 사용해 총 $200을 냅니다. 각 종류를 적어도 한 장씩 사용한다면 가능한 (a,b,c)의 개수는 몇 개입니까?",
        "hint": "10으로 나눈 식에서 c를 먼저 정한 뒤 b의 범위를 셉니다.",
        "working": "1단계: 10a+20b+50c=200에서 a+2b+5c=20입니다. a,b,c는 양의 정수입니다.\n2단계: c=1이면 a+2b=15여서 b는 1부터7까지 7가지, c=2이면 a+2b=10여서 4가지, c=3이면 a+2b=5여서 2가지입니다. c≥4는 불가능합니다.\n확인: 전체는 7+4+2=13가지입니다."
      },
      "en": {
        "prompt": "A payment of $200 uses $10, $20 and $50 bills, with at least one bill of each denomination. How many combinations (a,b,c) are possible?",
        "hint": "Divide by 10, then count possible positive b for each value of c.",
        "working": "Step 1: Dividing 10a+20b+50c=200 by 10 gives a+2b+5c=20, with a,b,c positive integers.\nStep 2: For c=1, b=1,…,7 gives 7 choices; for c=2 there are 4; for c=3 there are 2. Larger c leaves no positive a,b.\nCheck: 7+4+2=13 combinations."
      },
      "zh-Hans": {
        "prompt": "用10美元、20美元和50美元纸币凑成200美元，且每种面额至少一张。共有多少种组合(a,b,c)？",
        "hint": "等式除以10后先确定c，再统计每种情况下正整数b的取值。",
        "working": "第1步：等式除以10得a+2b+5c=20，且a、b、c均为正整数。\n第2步：c=1时b有1至7共7种；c=2时有4种；c=3时有2种。更大的c无法使a、b均为正数。\n检验：共有7+4+2=13种。"
      }
    },
    "tags": [
      "diophantine-equation",
      "parity",
      "basic-counting"
    ]
  },
  {
    "number": 12,
    "answer": "5",
    "version": {
      "ko": {
        "prompt": "P(x)=∏_{k=1}^{8}(x−k)^k。实数轴上有多少个区间使P(x)>0？",
        "hint": "根k的重数为k。经过奇重根时符号改变，经过偶重根时符号不变。",
        "working": "1단계: x>8이면 모든 인수가 양수이므로 P(x)>0입니다. 왼쪽으로 이동하며 홀수 근 7,5,3,1을 지날 때마다 부호가 바뀌고, 짝수 근에서는 유지됩니다.\n2단계: 양수 구간은 (8,∞), (7,8), (4,5), (3,4), (−∞,1)입니다.\n확인: 양수 구간은 모두 5개입니다."
      },
      "en": {
        "prompt": "Let P(x)=∏_{k=1}^{8}(x−k)^k. How many intervals on the real line satisfy P(x)>0?",
        "hint": "The root k has multiplicity k. The sign changes at odd multiplicity roots, not at even ones.",
        "working": "Step 1: For x>8 every factor is positive. Moving left, the sign flips at odd-multiplicity roots 7,5,3,1 and stays the same at even-multiplicity roots.\nStep 2: The positive intervals are (8,∞), (7,8), (4,5), (3,4) and (−∞,1).\nCheck: There are 5 intervals."
      },
      "zh-Hans": {
        "prompt": "设P(x)=∏_{k=1}^{8}(x−k)^k。实数轴上有多少个区间满足P(x)>0？",
        "hint": "根k的重数为k。经过奇重根时符号改变，经过偶重根时不变。",
        "working": "第1步：当x>8时所有因式均为正。向左经过奇重根7、5、3、1时符号改变，经过偶重根时符号不变。\n第2步：正值区间为(8,∞)、(7,8)、(4,5)、(3,4)、(−∞,1)。\n检验：共有5个区间。"
      }
    },
    "tags": [
      "polynomial",
      "parity",
      "inequality"
    ]
  },
  {
    "number": 13,
    "answer": "32",
    "version": {
      "ko": {
        "prompt": "P={(x,y): ||x|−2|+||y|−2|≤2}로 정의된 평면 영역의 넓이를 구하세요.",
        "hint": "먼저 제1사분면 조각의 모양과 넓이를 구한 뒤 대칭을 이용하세요.",
        "working": "1단계: 첫째 사분면에서는 x,y≥0이고 식은 |x−2|+|y−2|≤2입니다. 경계는 중심 (2,2), 꼭짓점 (0,2),(2,0),(4,2),(2,4)인 마름모입니다.\n2단계: 두 대각선 길이가 각각 4이므로 넓이는 4×4÷2=8입니다.\n확인: 전체 조건은 두 좌표의 부호를 바꾸어도 대칭이므로 네 사분면에 같은 마름모가 있습니다. 넓이는 4×8=32입니다."
      },
      "en": {
        "prompt": "Find the area of the planar region P={(x,y): ||x|−2|+||y|−2|≤2}.",
        "hint": "Find the shape and area of the part in the first quadrant, then use symmetry.",
        "working": "Step 1: In the first quadrant, the boundary is a diamond centered at (2,2) with vertices (0,2),(2,0),(4,2),(2,4); its diagonals are both 4.\nStep 2: Its area is 4×4/2=8.\nCheck: The region is symmetric in all four quadrants, so total area is 4×8=32."
      },
      "zh-Hans": {
        "prompt": "求平面区域P={(x,y): ||x|−2|+||y|−2|≤2}的面积。",
        "hint": "先求第一象限部分的形状与面积，再利用对称性。",
        "working": "第1步：在第一象限，区域边界是以(2,2)为中心、顶点为(0,2)、(2,0)、(4,2)、(2,4)的菱形，两条对角线均为4。\n第2步：面积为4×4÷2=8。\n检验：整个区域关于两坐标轴对称，四个象限面积相同，总面积为4×8=32。"
      }
    },
    "tags": [
      "absolute-value",
      "coordinate-geometry",
      "area",
      "symmetry"
    ]
  },
  {
    "number": 14,
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "정수 m,n이 3m²n²=m²+mn+n²을 만족합니다. 가능한 순서쌍 (m,n)의 개수를 구하세요.",
        "hint": "둘 다 0인지 먼저 확인합니다. 0이 아니면 식을 m²n²으로 나누고 크기를 비교하세요.",
        "working": "1단계: m=0이면 n²=0이므로 (0,0)이 해입니다. 이제 m,n≠0이라 두고 나누면 3=1/m²+1/(mn)+1/n²입니다.\n2단계: |m|,|n|이 모두 2 이상이면 우변은 절댓값을 이용해도 3보다 훨씬 작습니다. 따라서 적어도 하나의 절댓값은 1입니다.\n3단계: 대칭성으로 m=1 또는 −1을 대입합니다. m=1이면 2n²−n−1=0에서 n=1, m=−1이면 2n²+n−1=0에서 n=−1입니다.\n확인: 해는 (0,0),(1,1),(−1,−1) 세 개입니다."
      },
      "en": {
        "prompt": "Integers m,n satisfy 3m²n²=m²+mn+n². How many ordered pairs (m,n) are possible?",
        "hint": "Check the zero case first. Otherwise divide by m²n² and bound the terms.",
        "working": "Step 1: If m=0, then n=0, giving (0,0). For nonzero m,n, divide by m²n² to get 3=1/m²+1/(mn)+1/n².\nStep 2: If both absolute values are at least 2, the right side is at most 1/4+1/4+1/4<3. Thus one has absolute value 1.\nStep 3: By symmetry, set m=1 or −1. These give 2n²−n−1=0 (n=1) or 2n²+n−1=0 (n=−1).\nCheck: The three pairs are (0,0),(1,1),(−1,−1)."
      },
      "zh-Hans": {
        "prompt": "整数m、n满足3m²n²=m²+mn+n²。求满足条件的有序数对(m,n)个数。",
        "hint": "先检查零的情形；若均非零，将等式除以m²n²并估计各项。",
        "working": "第1步：若m=0，则n=0，得到(0,0)。若m、n均非零，除以m²n²得3=1/m²+1/(mn)+1/n²。\n第2步：若|m|、|n|都至少为2，右边不超过1/4+1/4+1/4<3。因此至少一个绝对值为1。\n第3步：由对称性取m=1或−1，分别得到2n²−n−1=0（n=1）或2n²+n−1=0（n=−1）。\n检验：解为(0,0)、(1,1)、(−1,−1)，共3组。"
      }
    },
    "tags": [
      "diophantine-equation",
      "bounding-to-limit-cases",
      "casework"
    ]
  },
  {
    "number": 15,
    "answer": "5",
    "version": {
      "ko": {
        "prompt": "정수 N=(2!)(3!)…(12!)을 완전제곱수로 만들기 위해 곱해야 하는 최소 양의 정수를 구하세요.",
        "hint": "각 소수의 지수에서 홀수인 경우만 남기면 됩니다.",
        "working": "1단계: k는 k!부터 12!까지 13−k번 나타납니다. 소인수 지수의 홀짝을 계산하면 필요한 보충 인수는 2!×4!×6!×8!×10!×12!에서 지수 홀수인 소인수의 곱과 같습니다.\n2단계: 소인수분해는 2^56×3^26×5^11×7^6×11^2입니다. 홀수 지수인 소수는 5 하나뿐입니다.\n확인: 따라서 최소 보충 인수는 5입니다."
      },
      "en": {
        "prompt": "Find the least positive integer that must multiply N=(2!)(3!)…(12!) to make a perfect square.",
        "hint": "Only primes with odd exponents in the product need to be included.",
        "working": "Step 1: Each integer k appears in k!, (k+1)!, …, 12!, hence 13−k times. Count each prime’s total exponent modulo 2.\nStep 2: The factorization is 2^56×3^26×5^11×7^6×11^2. Only prime 5 has an odd exponent.\nCheck: The least multiplier is 5."
      },
      "zh-Hans": {
        "prompt": "求使N=(2!)(3!)…(12!)成为完全平方数所需乘的最小正整数。",
        "hint": "只需找出乘积中指数为奇数的质数。",
        "working": "第1步：整数k在k!、(k+1)!、…、12!中出现13−k次。逐个统计各质数指数的奇偶性。\n第2步：该乘积的质因数分解为2^56×3^26×5^11×7^6×11^2，只有质数5的指数为奇数。\n检验：所需最小乘数为5。"
      }
    },
    "tags": [
      "perfect-square",
      "prime-factorization",
      "factorial",
      "pairing-and-grouping"
    ]
  },
  {
    "number": 16,
    "answer": "255",
    "version": {
      "ko": {
        "prompt": "숫자 1부터 8까지 중 비어 있지 않은 부분집합을 하나 골라, 그 숫자를 큰 순서로 배열하고 끝에 0을 붙여 수를 만듭니다. 만들어지는 수의 개수를 구하세요.",
        "hint": "각 비어 있지 않은 부분집합은 서로 다른 수 하나를 만듭니다.",
        "working": "1단계: 선택한 숫자 집합이 정해지면 배열 순서와 마지막 0은 모두 정해집니다.\n2단계: 8개 숫자의 부분집합은 2⁸개이고, 빈 집합은 허용되지 않습니다.\n확인: 2⁸−1=255개입니다."
      },
      "en": {
        "prompt": "Choose a nonempty subset of digits 1 through 8, write its digits in decreasing order, and append 0. How many numbers can be formed?",
        "hint": "Each nonempty subset determines exactly one distinct number.",
        "working": "Step 1: A chosen subset determines the order and the final zero uniquely.\nStep 2: There are 2⁸ subsets, but the empty set is excluded.\nCheck: 2⁸−1=255 numbers."
      },
      "zh-Hans": {
        "prompt": "从数字1至8中选一个非空子集，将所选数字按递减顺序排列后在末尾添0。可以组成多少个数？",
        "hint": "每个非空子集恰好对应一个不同的数。",
        "working": "第1步：选定子集后，排列顺序和末尾的0都唯一确定。\n第2步：8个数字共有2⁸个子集，但不能选空集。\n检验：共有2⁸−1=255个数。"
      }
    },
    "tags": [
      "subsets",
      "digits"
    ]
  },
  {
    "number": 17,
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "12条棱组成一个长方体，三种不同棱长a,b,c各出现4次。棱长总和为44，表面积为72。求长方体的空间对角线长。",
        "hint": "由棱长总和求a+b+c，由表面积求ab+bc+ca，再用平方和。",
        "working": "1단계: 4(a+b+c)=44이므로 a+b+c=11입니다. 표면적에서 2(ab+bc+ca)=72이므로 ab+bc+ca=36입니다.\n2단계: 공간대각선 제곱은 a²+b²+c²=(a+b+c)²−2(ab+bc+ca)=121−72=49입니다.\n확인: 공간대각선 길이는 7입니다."
      },
      "en": {
        "prompt": "A rectangular prism has edge lengths a,b,c, each occurring four times. The sum of all 12 edge lengths is 44 and its surface area is 72. Find its space diagonal.",
        "hint": "Find a+b+c from the edge sum and ab+bc+ca from surface area, then compute the sum of squares.",
        "working": "Step 1: 4(a+b+c)=44 gives a+b+c=11. Surface area gives 2(ab+bc+ca)=72, so ab+bc+ca=36.\nStep 2: The squared space diagonal is a²+b²+c²=11²−2(36)=49.\nCheck: The diagonal is 7."
      },
      "zh-Hans": {
        "prompt": "长方体三种棱长a、b、c各有4条。12条棱总长为44，表面积为72。求体对角线长。",
        "hint": "先由棱总长求a+b+c，再由表面积求ab+bc+ca，最后计算平方和。",
        "working": "第1步：4(a+b+c)=44，所以a+b+c=11。表面积给出2(ab+bc+ca)=72，因此ab+bc+ca=36。\n第2步：体对角线的平方为a²+b²+c²=11²−2×36=49。\n检验：体对角线长为7。"
      }
    },
    "tags": [
      "rectangular-prism",
      "algebraic-manipulation",
      "pythagorean-theorem"
    ]
  },
  {
    "number": 18,
    "answer": "1",
    "version": {
      "ko": {
        "prompt": "양의 정수 a,b에 대해 c=35a+12b입니다. gcd(a,12)=1이고 gcd(b,35)=1이면 gcd(c,420)은 얼마입니까?",
        "hint": "c를 12와 35로 각각 나눈 나머지를 살펴보세요.",
        "working": "1단계: c=35a+12b이므로 c≡11a (mod12)입니다. gcd(a,12)=1이어서 gcd(c,12)=1입니다.\n2단계: c≡12b (mod35)이고 gcd(12,35)=1, gcd(b,35)=1이므로 gcd(c,35)=1입니다.\n확인: 12와35는 서로소이고 420=12×35이므로 gcd(c,420)=1입니다."
      },
      "en": {
        "prompt": "For positive integers a,b, let c=35a+12b. If gcd(a,12)=1 and gcd(b,35)=1, find gcd(c,420).",
        "hint": "Reduce c modulo 12 and modulo 35 separately.",
        "working": "Step 1: Modulo 12, c≡35a≡11a. Since gcd(a,12)=1, gcd(c,12)=1.\nStep 2: Modulo 35, c≡12b; because 12 is coprime to 35 and gcd(b,35)=1, gcd(c,35)=1.\nCheck: Since 420=12×35 with coprime factors, gcd(c,420)=1."
      },
      "zh-Hans": {
        "prompt": "正整数a、b满足c=35a+12b。若gcd(a,12)=1且gcd(b,35)=1，求gcd(c,420)。",
        "hint": "分别考察c模12和模35的余数。",
        "working": "第1步：模12时，c≡35a≡11a。由gcd(a,12)=1，得gcd(c,12)=1。\n第2步：模35时，c≡12b。由于12与35互质且gcd(b,35)=1，得gcd(c,35)=1。\n检验：420=12×35且两因数互质，所以gcd(c,420)=1。"
      }
    },
    "tags": [
      "greatest-common-divisor",
      "modular-arithmetic",
      "logical-deduction"
    ]
  },
  {
    "number": 19,
    "answer": "1",
    "version": {
      "ko": {
        "prompt": "한 변이 12인 정사각형 안의 점을 균등하게 고릅니다. 네 방향 중 하나를 같은 확률로 선택하고 0m부터 2m 사이의 거리를 균등하게 뛰었을 때, 정사각형 밖에 착지할 확률을 p라 합니다. 12p를 구하세요.",
        "hint": "방향과 점을 고정하고 거리 d를 정하면, 해당 변에서 폭 d인 띠의 넓이를 세면 됩니다.",
        "working": "1단계: 거리 d≤2에서 한 방향으로 밖에 나가는 시작점의 비율은 가장자리 띠의 넓이 비 d/12입니다.\n2단계: 네 방향 모두 대칭이고, d는 0부터2까지 균등하여 평균은1입니다. 따라서 p의 평균은 1/12입니다.\n확인: 12p=1입니다."
      },
      "en": {
        "prompt": "Choose a point uniformly in a 12-by-12 square, then a cardinal direction uniformly and a jump distance uniformly from 0 to 2. If p is the probability of landing outside, find 12p.",
        "hint": "Fix a direction and distance d; the starting points that exit form a strip of width d.",
        "working": "Step 1: For a fixed jump length d≤2 in one direction, the exiting start points occupy a strip with area fraction d/12.\nStep 2: All four directions are symmetric, and a uniform distance from 0 to 2 has mean 1. Thus p=1/12.\nCheck: 12p=1."
      },
      "zh-Hans": {
        "prompt": "在边长12的正方形内均匀选一点，再等概率选择一个方位，并均匀选择0至2的跳跃距离。若落在正方形外的概率为p，求12p。",
        "hint": "固定方向和距离d，越界的起点构成宽为d的边缘带。",
        "working": "第1步：固定距离d≤2和一个方向时，越界起点形成边缘带，其面积占比为d/12。\n第2步：四个方向对称，均匀距离0至2的平均值为1，因此p=1/12。\n检验：12p=1。"
      }
    },
    "tags": [
      "geometric-probability",
      "symmetry"
    ]
  },
  {
    "number": 20,
    "answer": "72",
    "version": {
      "ko": {
        "prompt": "반지름이 3인 구의 큰 원에 내접한 정사각형을 생각합니다. 정사각형의 네 변을 지름으로 하는 네 개의 반원을 그리고, 네 호의 길이 합을 L이라 합니다. L=π√n일 때 n을 구하세요.",
        "hint": "정사각형의 대각선은 구의 지름입니다. 먼저 한 변과 반원의 반지름을 구하세요.",
        "working": "1단계: 구의 지름은6이므로 정사각형 대각선은6입니다. 한 변은 6/√2=3√2입니다.\n2단계: 반원 하나의 반지름은 3√2/2이고 호 길이는 π(3√2/2)입니다.\n확인: 네 호의 합은6π√2=π√72이므로 n=72입니다."
      },
      "en": {
        "prompt": "A square is inscribed in a great circle of a sphere of radius 3. Four semicircles have the square’s sides as diameters. If their total arc length is L=π√n, find n.",
        "hint": "The square’s diagonal is the sphere’s diameter. Find a side, then each semicircle radius.",
        "working": "Step 1: The sphere’s diameter is 6, so the square’s diagonal is 6 and its side is 3√2.\nStep 2: Each semicircle radius is 3√2/2, so its arc length is 3π√2/2.\nCheck: Four arcs total 6π√2=π√72; hence n=72."
      },
      "zh-Hans": {
        "prompt": "半径为3的球的大圆内接一个正方形，以正方形四边为直径画四个半圆。若四段弧长之和L=π√n，求n。",
        "hint": "正方形对角线是球的直径。先求边长，再求半圆半径。",
        "working": "第1步：球直径为6，正方形对角线为6，边长为3√2。\n第2步：每个半圆半径为3√2/2，弧长为3π√2/2。\n检验：四段弧长总和为6π√2=π√72，因此n=72。"
      }
    },
    "tags": [
      "sphere",
      "arc",
      "3d-geometry"
    ]
  },
  {
    "number": 21,
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "세 상자 중 하나에 공 하나를 넣어 시작합니다. 그 뒤 한 번에 공 두 개를 각각 독립적으로 세 상자 중 균등하게 선택해 넣습니다. 총 공이 13개일 때 세 상자 모두 홀수 개의 공을 가질 확률을 p라 합니다. 1/4−p=1/(4·9^e)일 때 e를 구하세요.",
        "hint": "每两次添球后，状态概率满足线性递推；先写初值。",
        "working": "1단계: 공이 홀수 개 든 상자의 수는 홀수 상태에서 1개 또는 3개입니다. 세 상자가 모두 홀수일 확률을 p_t라 둡니다.\n2단계: 현재 세 상자가 모두 홀수이면 다음 두 공이 같은 상자에 갈 확률은1/3입니다. 하나만 홀수이면 두 짝수 상자에 하나씩 갈 확률은2/9입니다. 따라서 p_{t+1}=p_t/3+(1−p_t)2/9=2/9+p_t/9입니다.\n3단계: p_0=0이므로 1/4−p_t=1/(4·9^t)입니다. 13개 공은 처음 1개 뒤 6쌍을 더한 것이므로 t=6입니다.\n확인: e=6입니다."
      },
      "en": {
        "prompt": "Start with one ball in one of three boxes. Then add balls in pairs, placing each independently and uniformly into a box. After 13 balls total, the probability all boxes contain odd counts is p. If 1/4−p=1/(4·9^e), find e.",
        "hint": "Write a recurrence for the probability after each pair of balls, starting from its initial value.",
        "working": "Step 1: Let p_t be the chance all three box counts are odd after t pairs have been added. Initially p_0=0.\nStep 2: From the all-odd state, both new balls must go to the same box (probability1/3). From a state with one odd box, they must go one each into the two even boxes (probability2/9). Thus p_{t+1}=2/9+p_t/9.\nStep 3: Solving with p_0=0 gives 1/4−p_t=1/(4·9^t). Thirteen total balls means six added pairs.\nCheck: e=6."
      },
      "zh-Hans": {
        "prompt": "先把1个球放入三个箱子之一。之后每次加入两个球，每个球都独立且等概率放入一个箱子。总球数为13时，三个箱子球数均为奇数的概率为p。若1/4−p=1/(4·9^e)，求e。",
        "hint": "写出每添一对球后概率的递推式，并使用初值。",
        "working": "第1步：设加入t对球后，三个箱子球数全为奇数的概率为p_t，初始p_0=0。\n第2步：若当前三个箱子均为奇数，下一对球须进同一箱，概率为1/3；若只有一个箱子为奇数，下一对须分别进入另外两个偶数箱，概率为2/9。因此p_{t+1}=2/9+p_t/9。\n第3步：由p_0=0解得1/4−p_t=1/(4·9^t)。总数13表示初始1球后加入了6对。\n检验：e=6。"
      }
    },
    "tags": [
      "roots-of-unity",
      "parity",
      "basic-probability"
    ]
  },
  {
    "number": 22,
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "실수 x가 3x=⌊x⌋²+2를 만족합니다. 이 방정식의 실근은 몇 개입니까?",
        "hint": "k=⌊x⌋로 두면 k≤x<k+1입니다. 이를 방정식에 대입하세요.",
        "working": "1단계: k=⌊x⌋라 하면 x=(k²+2)/3이고 k는 정수입니다.\n2단계: k≤x는 (k−1)(k−2)≥0으로 모든 정수 k에서 성립합니다. x<k+1은 k²−3k<1, 즉 k(k−3)≤0이므로 k=0,1,2,3입니다.\n3단계: 각 값에서 x는 2/3,1,2,11/3이며 실제로 해당 정수부분 조건을 만족합니다.\n확인: 서로 다른 실근은 4개입니다."
      },
      "en": {
        "prompt": "How many real solutions satisfy 3x=⌊x⌋²+2?",
        "hint": "Let k=⌊x⌋, so k≤x<k+1, and substitute the equation’s expression for x.",
        "working": "Step 1: Let k=⌊x⌋. Then x=(k²+2)/3 with integer k.\nStep 2: The condition k≤x becomes (k−1)(k−2)≥0, true for every integer k. The condition x<k+1 becomes k²−3k<1, so k(k−3)≤0 and k=0,1,2,3.\nStep 3: These give x=2/3,1,2,11/3, each with the stated floor.\nCheck: There are 4 distinct real roots."
      },
      "zh-Hans": {
        "prompt": "方程3x=⌊x⌋²+2有多少个实数解？",
        "hint": "令k=⌊x⌋，则k≤x<k+1，再代入方程解出x。",
        "working": "第1步：令k=⌊x⌋，则x=(k²+2)/3，且k为整数。\n第2步：条件k≤x化为(k−1)(k−2)≥0，对所有整数k成立。条件x<k+1化为k²−3k<1，因此k(k−3)≤0，得k=0、1、2、3。\n第3步：对应x为2/3、1、2、11/3，均满足各自的取整条件。\n检验：共有4个不同实根。"
      }
    },
    "tags": [
      "floor-and-ceiling-functions",
      "substitution",
      "bounding-to-limit-cases"
    ]
  },
  {
    "number": 23,
    "answer": "17",
    "version": {
      "ko": {
        "prompt": "递增等差数列有n项，首项a为正整数，公差d为整数且d≥3，n≥3。数列和为247。求a+d+n。",
        "hint": "用最小可能项给n一个上界，再利用n整除2S筛选。",
        "working": "1단계: S=n[2a+(n−1)d]/2이므로 n은2S=494의 약수입니다. 또한 a≥1,d≥3에서 S≥n²이므로 3≤n≤15입니다.\n2단계: 494=2×13×19입니다. 3부터15 사이의 약수는 n=13뿐입니다.\n3단계: 247=13[a+6d]이므로 a+6d=19입니다. a≥1,d≥3에서 d=3,a=1입니다.\n확인: a+d+n=1+3+13=17입니다."
      },
      "en": {
        "prompt": "An increasing arithmetic sequence has n≥3 positive integer terms, first term a and integer common difference d≥3. Its sum is 247. Find a+d+n.",
        "hint": "Use the minimum possible terms to bound n, then use n|2S to narrow the choices.",
        "working": "Step 1: The sum formula gives n|2S=494. Since a≥1 and d≥3, S≥n², so 3≤n≤15.\nStep 2: 494=2×13×19, and the only divisor from 3 through 15 is n=13.\nStep 3: 247=13(a+6d), so a+6d=19. With a≥1 and d≥3, d=3 and a=1.\nCheck: a+d+n=1+3+13=17."
      },
      "zh-Hans": {
        "prompt": "一个递增等差数列有n≥3项，首项a为正整数，整数公差d≥3，数列和为247。求a+d+n。",
        "hint": "先用各项的最小值限制n，再利用n整除2S筛选。",
        "working": "第1步：等差数列求和公式说明n整除2S=494。由a≥1、d≥3得S≥n²，因此3≤n≤15。\n第2步：494=2×13×19，在3至15之间唯一的因数是n=13。\n第3步：247=13(a+6d)，所以a+6d=19。由a≥1、d≥3得d=3、a=1。\n检验：a+d+n=1+3+13=17。"
      }
    },
    "tags": [
      "arithmetic-sequence",
      "diophantine-equation",
      "prime-factorization"
    ]
  },
  {
    "number": 24,
    "answer": "32",
    "version": {
      "ko": {
        "prompt": "u,v,w가 각각 0≤u,v,w≤1을 만족할 때, (x,y)=(2u−5w, v+12w)가 만드는 평면 영역의 둘레를 구하세요.",
        "hint": "w=0일 때 직사각형을 그리고, w=1일 때 그 직사각형이 벡터 (−5,12)만큼 이동한 모양을 그리세요.",
        "working": "1단계: w=0이면 (x,y)는 [0,2]×[0,1] 직사각형입니다. w가 0에서1로 변하면 이 직사각형이 (−5,12) 방향으로 이동합니다.\n2단계: 두 위치의 볼록껍질은 꼭짓점 (0,0),(2,0),(2,1),(−3,13),(−5,13),(−5,12)를 갖는 육각형입니다.\n3단계: 변의 길이는 2,1,13,2,1,13입니다. 이동 벡터 길이가 √(5²+12²)=13이기 때문입니다.\n확인: 둘레는 2(2+1+13)=32입니다."
      },
      "en": {
        "prompt": "For 0≤u,v,w≤1, consider all points (x,y)=(2u−5w,v+12w). Find the perimeter of the resulting planar region.",
        "hint": "Draw the rectangle at w=0 and its translated copy at w=1, shifted by vector (−5,12).",
        "working": "Step 1: When w=0 the image is the rectangle [0,2]×[0,1]. As w runs from 0 to 1, it translates by vector (−5,12).\nStep 2: The convex hull has vertices (0,0),(2,0),(2,1),(−3,13),(−5,13),(−5,12).\nStep 3: Its side lengths are 2,1,13,2,1,13, since √(5²+12²)=13.\nCheck: The perimeter is 2(2+1+13)=32."
      },
      "zh-Hans": {
        "prompt": "令0≤u,v,w≤1，考虑所有点(x,y)=(2u−5w,v+12w)形成的平面区域。求其周长。",
        "hint": "先画w=0时的矩形，再画w=1时沿向量(−5,12)平移后的矩形。",
        "working": "第1步：w=0时得到矩形[0,2]×[0,1]。当w从0变到1，矩形沿向量(−5,12)平移。\n第2步：凸包顶点为(0,0)、(2,0)、(2,1)、(−3,13)、(−5,13)、(−5,12)。\n第3步：边长依次为2、1、13、2、1、13，因为√(5²+12²)=13。\n检验：周长为2(2+1+13)=32。"
      }
    },
    "tags": [
      "coordinate-geometry",
      "vector",
      "perimeter"
    ]
  },
  {
    "number": 25,
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "정오각형을 접어 한 꼭짓점이 중심에 오도록 합니다. 접은 뒤 생긴 작은 정오각형의 넓이를 원래 넓이로 나눈 값을 A라 할 때, ⌊10A⌋를 구하세요.",
        "hint": "접는 선은 꼭짓점과 중심을 잇는 선분의 수직이등분선입니다. 정오각형의 중심에서 변까지 거리와 변의 길이를 이용해 두 오각형의 닮음비를 구하세요.",
        "working": "1단계: 원래 정오각형의 중심에서 꼭짓점까지 거리를 R이라 하면, 접힌 작은 오각형의 중심에서 변까지 거리는 R/2입니다. 원래 오각형의 중심에서 변까지 거리는 R cos36°입니다.\n2단계: cos36°=(1+√5)/4이므로 넓이 비는 A=1/[4cos²36°]=(3−√5)/2입니다.\n확인: 10A=5(3−√5)≈3.82이므로 ⌊10A⌋=3입니다."
      },
      "en": {
        "prompt": "Fold a regular pentagon so one vertex lands at its center. Let A be the area of the smaller regular pentagon formed, divided by the original area. Find ⌊10A⌋.",
        "hint": "The crease is the perpendicular bisector of the vertex-center segment. Use the pentagon’s apothem to find the similarity ratio.",
        "working": "Step 1: Let R be the original circumradius. The crease makes the new pentagon’s apothem R/2, while the original apothem is R cos36°.\nStep 2: Since cos36°=(1+√5)/4, the area ratio is A=1/[4cos²36°]=(3−√5)/2.\nCheck: 10A=5(3−√5)≈3.82, so ⌊10A⌋=3."
      },
      "zh-Hans": {
        "prompt": "将正五边形折叠，使一个顶点与中心重合。设折后形成的小正五边形面积与原面积之比为A，求⌊10A⌋。",
        "hint": "折痕是顶点与中心连线段的垂直平分线。用正五边形的中心到边距离求相似比。",
        "working": "第1步：设原五边形的外接圆半径为R。折痕使新五边形的内切圆半径为R/2；原五边形的内切圆半径为R cos36°。\n第2步：由cos36°=(1+√5)/4，面积比A=1/[4cos²36°]=(3−√5)/2。\n检验：10A=5(3−√5)≈3.82，因此⌊10A⌋=3。"
      }
    },
    "tags": [
      "regular-polygon",
      "paper-folding",
      "similarity",
      "area-ratio"
    ]
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2023 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
