// GFIELD-authored, item-specific practice linked to AMC 10A 2026 questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "ratio-and-proportion",
      "whole-number-operations"
    ],
    "answer": "22",
    "version": {
      "ko": {
        "prompt": "유나는 산악 달리기를 18회, 공원 달리기를 50회 기록했다. 산악 달리기 1회는 공원 달리기 1회보다 4배 오래 걸린다. 공원 달리기를 몇 회 더 해야 공원 달리기의 총 시간이 산악 달리기의 총 시간과 같아지는가?",
        "hint": "공원 달리기 1회의 시간을 1단위로 정하고, 두 총 시간을 모두 이 단위로 나타내 보시오.",
        "working": "1단계: 공원 달리기 1회를 1단위로 두면 산악 달리기 1회는 4단위이다.\n2단계: 산악 달리기의 총 시간은 18×4=72단위이다.\n3단계: 공원 달리기의 현재 총 시간은 50단위이므로 72−50=22단위가 더 필요하다.\n4단계: 공원 달리기 1회가 1단위이므로 22회를 더 해야 한다.\n확인: (50+22)×1=72=18×4이므로 두 총 시간이 같다."
      },
      "en": {
        "prompt": "Mina has logged 18 mountain runs and 50 park runs. One mountain run takes 4 times as long as one park run. How many more park runs must she log so that her total park-run time equals her total mountain-run time?",
        "hint": "Let one park run be 1 unit of time and write both totals in that unit.",
        "working": "Step 1: With one park run = 1 unit, one mountain run = 4 units.\nStep 2: Total mountain-run time = 18×4 = 72 units.\nStep 3: Current park-run time is 50 units, so 72 − 50 = 22 more units are needed.\nStep 4: Each park run adds 1 unit, so she needs 22 more park runs.\nCheck: (50+22)×1 = 72 = 18×4, so the totals match."
      },
      "zh-Hans": {
        "prompt": "米娜已经记录了 18 次山地跑和 50 次公园跑。一次山地跑所用的时间是一次公园跑的 4 倍。她还需要再记录多少次公园跑，才能使公园跑的总时间等于山地跑的总时间？",
        "hint": "把一次公园跑的时间设为 1 个单位，再用这个单位表示两个总时间。",
        "working": "第 1 步：设一次公园跑为 1 个单位，则一次山地跑为 4 个单位。\n第 2 步：山地跑总时间为 18×4=72 个单位。\n第 3 步：公园跑现有总时间为 50 个单位，还差 72−50=22 个单位。\n第 4 步：每次公园跑增加 1 个单位，所以还需 22 次。\n检验：(50+22)×1=72=18×4，两个总时间相等。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "percentage",
      "fraction"
    ],
    "answer": "31",
    "version": {
      "ko": {
        "prompt": "한 온라인 상점에서 손님은 상품 가격에 그 가격의 45%인 배송비를 더한 금액을 낸다. 손님이 내는 총금액에서 배송비가 차지하는 비율은 몇 %인가? 가장 가까운 정수로 답하시오.",
        "hint": "상품 가격을 100이라 두고, 배송비와 총금액을 각각 구한 뒤 배송비를 총금액으로 나누시오.",
        "working": "1단계: 상품 가격을 100이라 하면 배송비는 100의 45%인 45이다.\n2단계: 손님이 내는 총금액은 100+45=145이다.\n3단계: 구하는 비율은 배송비÷총금액=45/145=9/29이다.\n4단계: 9/29≈0.3103이므로 약 31.03%이고, 가장 가까운 정수는 31이다.\n확인: 상품 가격 대신 총금액을 기준으로 해야 하므로 45%가 아니라 31%가 맞다."
      },
      "en": {
        "prompt": "At an online shop a customer pays the item's price plus a delivery fee equal to 45% of that price. What percent of the total amount the customer pays is the delivery fee? Give the answer to the nearest whole number.",
        "hint": "Let the item price be 100, find the fee and the total, then divide the fee by the total.",
        "working": "Step 1: Let the item price be 100; the fee is 45% of 100 = 45.\nStep 2: The customer pays 100 + 45 = 145 in total.\nStep 3: The fee as a fraction of the total is 45/145 = 9/29.\nStep 4: 9/29 ≈ 0.3103, i.e. about 31.03%, which rounds to 31.\nCheck: the base is the total paid, not the item price, so the answer is 31%, not 45%."
      },
      "zh-Hans": {
        "prompt": "某网店顾客需支付商品价格加上一笔运费，运费等于商品价格的 45%。运费占顾客所付总金额的百分之几？答案取最接近的整数。",
        "hint": "设商品价格为 100，分别求出运费和总金额，再用运费除以总金额。",
        "working": "第 1 步：设商品价格为 100，则运费为 100 的 45%，即 45。\n第 2 步：顾客共付 100+45=145。\n第 3 步：运费占总金额的比为 45/145=9/29。\n第 4 步：9/29≈0.3103，即约 31.03%，四舍五入为 31。\n检验：比较的基准是总金额而不是商品价格，所以答案是 31%，不是 45%。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "similarity",
      "triangle-area",
      "square-geometry"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "직사각형 ABCD에서 AB=18, BC=12이다. 점 E는 변 CD 위의 점이며 CE=6이다. 선분 AC와 선분 BE의 교점을 F라 할 때, 삼각형 CEF의 넓이를 구하시오.",
        "hint": "AB와 CD는 평행하다. 닮은 두 삼각형을 찾아 닮음비로 점 F의 높이를 구하시오.",
        "working": "1단계: AB ∥ CD이므로 엇각이 같아 △ABF ∽ △CEF이다.\n2단계: 닮음비는 AB:CE=18:6=3:1이다.\n3단계: F는 두 평행선 사이의 거리 12를 3:1로 나누므로, F에서 CD까지의 거리는 12×1/4=3이다.\n4단계: 밑변을 CE=6으로 보면 넓이는 ½×6×3=9이다.\n확인: F에서 AB까지의 거리는 9이고 9:3=3:1로 닮음비와 일치한다."
      },
      "en": {
        "prompt": "In rectangle ABCD, AB = 18 and BC = 12. Point E lies on side CD with CE = 6. Segments AC and BE meet at F. Find the area of triangle CEF.",
        "hint": "AB and CD are parallel. Find a pair of similar triangles and use the ratio to get the height of F.",
        "working": "Step 1: Since AB ∥ CD, alternate angles are equal, so △ABF ∽ △CEF.\nStep 2: The similarity ratio is AB : CE = 18 : 6 = 3 : 1.\nStep 3: F divides the distance 12 between the parallel lines in the ratio 3 : 1, so F is 12×1/4 = 3 from line CD.\nStep 4: Using CE = 6 as the base, the area is ½×6×3 = 9.\nCheck: F is 9 from AB, and 9 : 3 = 3 : 1 matches the ratio."
      },
      "zh-Hans": {
        "prompt": "在矩形 ABCD 中，AB=18，BC=12。点 E 在边 CD 上，且 CE=6。线段 AC 与 BE 相交于 F。求三角形 CEF 的面积。",
        "hint": "AB 与 CD 平行。找出一对相似三角形，用相似比求出点 F 的高。",
        "working": "第 1 步：因为 AB ∥ CD，内错角相等，所以 △ABF ∽ △CEF。\n第 2 步：相似比为 AB:CE=18:6=3:1。\n第 3 步：F 把两条平行线之间的距离 12 按 3:1 分开，所以 F 到 CD 的距离为 12×1/4=3。\n第 4 步：以 CE=6 为底，面积为 ½×6×3=9。\n检验：F 到 AB 的距离为 9，9:3=3:1，与相似比一致。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "angle-sum",
      "mean"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "어떤 볼록다각형의 내각 중 4분의 1은 각각 90°이고, 나머지 4분의 3은 각각 170°이다. 이 다각형의 변의 개수를 구하시오.",
        "hint": "n각형의 내각의 합은 180°×(n−2)이다. 내각의 평균을 먼저 구해 보시오.",
        "working": "1단계: n개의 내각 중 4분의 1이 90°, 4분의 3이 170°이므로 내각의 평균은 (90+3×170)/4=600/4=150°이다.\n2단계: 따라서 내각의 합은 150n이다.\n3단계: 내각의 합은 180(n−2)이므로 150n=180n−360이다.\n4단계: 30n=360이므로 n=12이다.\n확인: 90°가 3개, 170°가 9개이면 270+1530=1800=10×180이다."
      },
      "en": {
        "prompt": "One quarter of the interior angles of a convex polygon measure 90° each, and the other three quarters measure 170° each. How many sides does the polygon have?",
        "hint": "The interior angles of an n-gon sum to 180°×(n−2). Start by finding the mean interior angle.",
        "working": "Step 1: With n angles, the mean is (90 + 3×170)/4 = 600/4 = 150°.\nStep 2: So the angle sum is 150n.\nStep 3: The angle sum is also 180(n−2), so 150n = 180n − 360.\nStep 4: Then 30n = 360, so n = 12.\nCheck: 3 angles of 90° and 9 of 170° give 270 + 1530 = 1800 = 10×180."
      },
      "zh-Hans": {
        "prompt": "某凸多边形的内角中，四分之一每个为 90°，其余四分之三每个为 170°。这个多边形有多少条边？",
        "hint": "n 边形的内角和为 180°×(n−2)。先求内角的平均值。",
        "working": "第 1 步：设有 n 个内角，平均值为 (90+3×170)/4=600/4=150°。\n第 2 步：所以内角和为 150n。\n第 3 步：内角和又等于 180(n−2)，故 150n=180n−360。\n第 4 步：30n=360，得 n=12。\n检验：3 个 90° 与 9 个 170° 的和为 270+1530=1800=10×180。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "mean",
      "recursion",
      "invariant"
    ],
    "answer": "288",
    "version": {
      "ko": {
        "prompt": "수열 c₁, c₂, c₃, …에서 c₁=12, c₂=20, c₃=40이고, n≥4일 때 cₙ은 앞의 n−1개 항의 평균이다. 첫째 항부터 제12항까지의 합을 구하시오.",
        "hint": "앞의 항들의 평균과 같은 값을 새로 추가하면 평균이 어떻게 되는지 생각해 보시오.",
        "working": "1단계: c₄=(12+20+40)/3=24이다. 즉 처음 3항의 평균이 24이다.\n2단계: 평균과 같은 값 24를 추가해도 평균은 24로 그대로이므로 처음 4항의 평균도 24이고 c₅=24이다.\n3단계: 같은 논리로 c₄=c₅=…=c₁₂=24이고, 이는 9개 항이다.\n4단계: 합은 (12+20+40)+9×24=72+216=288이다.\n확인: 12항 전체의 평균은 288/12=24로 불변량과 일치한다."
      },
      "en": {
        "prompt": "A sequence c₁, c₂, c₃, … has c₁ = 12, c₂ = 20, c₃ = 40, and for n ≥ 4, cₙ equals the arithmetic mean of the previous n−1 terms. Find the sum of the first 12 terms.",
        "hint": "Think about what happens to a mean when you append a new value equal to that mean.",
        "working": "Step 1: c₄ = (12+20+40)/3 = 24, so the first three terms have mean 24.\nStep 2: Appending a value equal to the mean keeps the mean at 24, so the first four terms have mean 24 and c₅ = 24.\nStep 3: Repeating this, c₄ = c₅ = … = c₁₂ = 24, which is 9 terms.\nStep 4: The sum is (12+20+40) + 9×24 = 72 + 216 = 288.\nCheck: the mean of all 12 terms is 288/12 = 24, matching the invariant."
      },
      "zh-Hans": {
        "prompt": "数列 c₁, c₂, c₃, … 中，c₁=12，c₂=20，c₃=40，且当 n≥4 时，cₙ 等于前 n−1 项的算术平均数。求前 12 项的和。",
        "hint": "想一想：在一组数后面添加一个等于它们平均数的新数，平均数会怎样变化？",
        "working": "第 1 步：c₄=(12+20+40)/3=24，即前 3 项的平均数为 24。\n第 2 步：添加一个等于平均数的数，平均数不变，所以前 4 项平均数仍为 24，故 c₅=24。\n第 3 步：依此类推，c₄=c₅=…=c₁₂=24，共 9 项。\n第 4 步：和为 (12+20+40)+9×24=72+216=288。\n检验：12 项的平均数为 288/12=24，与不变量一致。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "pythagorean-triple",
      "circumcircle-circumcenter-and-circumradius",
      "circle-area"
    ],
    "answer": "713",
    "version": {
      "ko": {
        "prompt": "세 변의 길이가 7, 24, 25인 삼각형이 어떤 원에 내접한다. 원의 내부에서 삼각형의 외부에 있는 부분의 넓이를 (a/b)π − c 꼴로 나타낸다. 단 a, b는 서로소인 양의 정수이고 c는 양의 정수이다. a+b+c를 구하시오.",
        "hint": "7²+24²과 25²을 비교해 보시오. 직각삼각형의 외접원에서 빗변은 어떤 역할을 할까요?",
        "working": "1단계: 7²+24²=49+576=625=25²이므로 직각삼각형이고, 직각의 원주각에 대한 현인 빗변 25가 외접원의 지름이다.\n2단계: 반지름은 25/2이므로 원의 넓이는 π×(25/2)²=625π/4이다.\n3단계: 삼각형의 넓이는 ½×7×24=84이다.\n4단계: 구하는 넓이는 625π/4−84이고, 625와 4는 서로소이므로 a=625, b=4, c=84이다.\n확인: a+b+c=625+4+84=713."
      },
      "en": {
        "prompt": "A triangle with side lengths 7, 24, 25 is inscribed in a circle. The area of the region inside the circle but outside the triangle is written as (a/b)π − c, where a and b are relatively prime positive integers and c is a positive integer. Find a + b + c.",
        "hint": "Compare 7²+24² with 25². What role does the hypotenuse play in the circumcircle of a right triangle?",
        "working": "Step 1: 7²+24² = 49+576 = 625 = 25², so the triangle is right-angled and the hypotenuse 25 is a diameter of the circumcircle.\nStep 2: The radius is 25/2, so the circle's area is π(25/2)² = 625π/4.\nStep 3: The triangle's area is ½×7×24 = 84.\nStep 4: The required area is 625π/4 − 84, and gcd(625,4)=1, so a=625, b=4, c=84.\nCheck: a+b+c = 625+4+84 = 713."
      },
      "zh-Hans": {
        "prompt": "一个三边长分别为 7、24、25 的三角形内接于一个圆。圆内、三角形外的区域的面积可写成 (a/b)π − c 的形式，其中 a、b 为互质的正整数，c 为正整数。求 a+b+c。",
        "hint": "比较 7²+24² 与 25²。直角三角形的外接圆中，斜边起什么作用？",
        "working": "第 1 步：7²+24²=49+576=625=25²，所以这是直角三角形，斜边 25 是外接圆的直径。\n第 2 步：半径为 25/2，圆的面积为 π(25/2)²=625π/4。\n第 3 步：三角形面积为 ½×7×24=84。\n第 4 步：所求面积为 625π/4−84，且 625 与 4 互质，故 a=625，b=4，c=84。\n检验：a+b+c=625+4+84=713。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "system-of-equations",
      "diophantine-equation"
    ],
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "다음 두 식을 모두 만족하는 양의 정수의 순서쌍 (x, y, z) 중 y>z인 것은 모두 몇 개인가?\nx+y+z=30\n2x+5y+5z=111",
        "hint": "첫째 식에 2를 곱하여 둘째 식에서 빼면 x가 사라집니다.",
        "working": "1단계: 첫째 식의 2배는 2x+2y+2z=60이다. 둘째 식에서 빼면 3(y+z)=51이므로 y+z=17이다.\n2단계: 그러면 x=30−17=13으로 양의 정수이다.\n3단계: y+z=17, y>z인 양의 정수 쌍은 z=1, 2, …, 8일 때 y=17−z≥9>z이다.\n4단계: z=9이면 y=8<z이므로 불가능하다. 따라서 z는 1부터 8까지 8개이다.\n확인: (13, 16, 1)은 13+16+1=30, 26+80+5=111을 만족한다."
      },
      "en": {
        "prompt": "How many ordered triples of positive integers (x, y, z) with y > z satisfy both equations?\nx + y + z = 30\n2x + 5y + 5z = 111",
        "hint": "Multiply the first equation by 2 and subtract it from the second to eliminate x.",
        "working": "Step 1: Twice the first equation is 2x+2y+2z = 60. Subtracting from the second gives 3(y+z) = 51, so y+z = 17.\nStep 2: Then x = 30 − 17 = 13, a positive integer.\nStep 3: For y+z = 17 with y > z, take z = 1,…,8; then y = 17 − z ≥ 9 > z.\nStep 4: z = 9 would give y = 8 < z, which fails. So z ∈ {1,…,8}: 8 triples.\nCheck: (13,16,1) gives 13+16+1 = 30 and 26+80+5 = 111."
      },
      "zh-Hans": {
        "prompt": "满足下面两个方程且 y>z 的正整数有序三元组 (x, y, z) 共有多少个？\nx + y + z = 30\n2x + 5y + 5z = 111",
        "hint": "把第一个方程乘以 2，再从第二个方程中减去，就能消去 x。",
        "working": "第 1 步：第一个方程的 2 倍为 2x+2y+2z=60，用第二个方程减去它得 3(y+z)=51，所以 y+z=17。\n第 2 步：于是 x=30−17=13，是正整数。\n第 3 步：y+z=17 且 y>z 时，z 可取 1,2,…,8，此时 y=17−z≥9>z。\n第 4 步：若 z=9 则 y=8<z，不符合。所以 z 取 1 到 8，共 8 组。\n检验：(13,16,1) 满足 13+16+1=30 及 26+80+5=111。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "distance-rate-and-time",
      "bounding-to-limit-cases"
    ],
    "answer": "76",
    "version": {
      "ko": {
        "prompt": "한 전동차의 안내판에 다음 정거장까지 10 km, 도착까지 7분이라고 표시되어 있다. 두 수는 각각 가장 가까운 정수로 반올림한 값이며, 실제 거리는 9.5 km 이상 10.5 km 이하, 실제 시간은 6.5분 이상 7.5분 이하의 어떤 값도 될 수 있다(양 끝 포함). 이 표시와 모순되지 않는 평균 속력 중 가장 작은 값은 시속 몇 km인가?",
        "hint": "속력=거리÷시간이다. 속력을 가장 작게 하려면 거리와 시간을 각각 어느 끝값으로 잡아야 할까요?",
        "working": "1단계: 속력 v=거리÷시간이므로 v가 가장 작으려면 거리는 최소, 시간은 최대여야 한다.\n2단계: 거리의 최솟값은 9.5 km, 시간의 최댓값은 7.5분=7.5/60시간=1/8시간이다.\n3단계: v의 최솟값은 9.5÷(1/8)=9.5×8=76 km/h이다.\n확인: 다른 끝값 조합은 모두 76보다 큰 속력을 주고, 양 끝을 포함하므로 76은 실제로 가능하다."
      },
      "en": {
        "prompt": "A tram display shows that the next stop is 10 km away and will be reached in 7 minutes. Each number is rounded to the nearest integer, so the true distance can be any value from 9.5 km to 10.5 km and the true time any value from 6.5 to 7.5 minutes (endpoints included). What is the smallest average speed, in km/h, consistent with the display?",
        "hint": "Speed = distance ÷ time. To make speed smallest, which end of each interval should you choose?",
        "working": "Step 1: Speed v = distance ÷ time, so v is smallest when distance is smallest and time is largest.\nStep 2: The smallest distance is 9.5 km; the largest time is 7.5 min = 7.5/60 h = 1/8 h.\nStep 3: The minimum speed is 9.5 ÷ (1/8) = 9.5 × 8 = 76 km/h.\nCheck: every other combination of endpoints gives a speed above 76, and since endpoints are allowed, 76 is attainable."
      },
      "zh-Hans": {
        "prompt": "某电车的显示屏显示，下一站距离 10 公里，预计 7 分钟到达。两个数都是四舍五入到整数的结果，因此实际距离可以是 9.5 公里到 10.5 公里之间的任意值，实际时间可以是 6.5 分钟到 7.5 分钟之间的任意值（含端点）。与该显示相容的最小平均速度是多少公里/小时？",
        "hint": "速度=距离÷时间。要使速度最小，距离和时间各应取区间的哪一端？",
        "working": "第 1 步：速度 v=距离÷时间，所以距离最小、时间最大时 v 最小。\n第 2 步：最小距离为 9.5 公里；最大时间为 7.5 分钟=7.5/60 小时=1/8 小时。\n第 3 步：最小速度为 9.5÷(1/8)=9.5×8=76 公里/小时。\n检验：其他端点组合得到的速度都大于 76；端点可取，所以 76 能够取到。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "similarity",
      "casework"
    ],
    "answer": "75/4",
    "version": {
      "ko": {
        "prompt": "서로 닮음이지만 합동은 아닌 두 부등변삼각형이 각각 길이 12인 변과 길이 15인 변을 가지고 있다. 더 큰 삼각형의 가장 긴 변의 길이를 구하시오. 기약분수로 답하시오.",
        "hint": "작은 삼각형의 세 변을 12, 15, x로 두고 닮음비를 k>1로 놓은 뒤, 큰 삼각형의 변 kx, 12k, 15k 중 어느 것이 12와 15가 될 수 있는지 따져 보시오.",
        "working": "1단계: 작은 삼각형의 세 변을 12, 15, x라 하고 큰 삼각형의 변을 12k, 15k, kx (k>1)라 하자.\n2단계: 큰 삼각형에도 길이 12인 변이 있어야 하는데 12k>12, 15k>12이므로 kx=12이다.\n3단계: 길이 15인 변은 15k>15일 수 없고 kx=12도 아니므로 12k=15, 즉 k=5/4이다.\n4단계: x=12/k=48/5이고 큰 삼각형의 변은 12, 15, 15×5/4=75/4이다. 작은 삼각형 48/5, 12, 15는 48/5+12>15로 성립한다.\n확인: 두 삼각형 모두 부등변이고 합동이 아니며, 가장 긴 변은 75/4이다."
      },
      "en": {
        "prompt": "Two similar but non-congruent scalene triangles each have a side of length 12 and a side of length 15. What is the length of the longest side of the larger triangle? Give a reduced fraction.",
        "hint": "Call the smaller triangle's sides 12, 15, x with ratio k > 1, and see which of the larger triangle's sides 12k, 15k, kx can equal 12 and 15.",
        "working": "Step 1: Let the smaller triangle have sides 12, 15, x and the larger 12k, 15k, kx with k > 1.\nStep 2: The larger triangle must have a side of length 12; since 12k > 12 and 15k > 12, we need kx = 12.\nStep 3: The side of length 15 cannot be 15k > 15 and is not kx = 12, so 12k = 15, giving k = 5/4.\nStep 4: Then x = 12/k = 48/5, and the larger triangle has sides 12, 15, 15×5/4 = 75/4. The smaller triangle 48/5, 12, 15 is valid since 48/5 + 12 > 15.\nCheck: both triangles are scalene and non-congruent, and the longest side is 75/4."
      },
      "zh-Hans": {
        "prompt": "两个相似但不全等的不等边三角形，每个都有一条长为 12 的边和一条长为 15 的边。较大三角形的最长边长是多少？请用最简分数作答。",
        "hint": "设较小三角形三边为 12、15、x，相似比为 k>1，再看较大三角形的三边 12k、15k、kx 中哪些可以等于 12 和 15。",
        "working": "第 1 步：设小三角形三边为 12、15、x，大三角形三边为 12k、15k、kx（k>1）。\n第 2 步：大三角形也要有长为 12 的边，而 12k>12，15k>12，所以 kx=12。\n第 3 步：长为 15 的边不可能是 15k>15，也不是 kx=12，所以 12k=15，k=5/4。\n第 4 步：于是 x=12/k=48/5，大三角形三边为 12、15、15×5/4=75/4；小三角形 48/5、12、15 满足 48/5+12>15。\n检验：两个三角形都是不等边且不全等，最长边为 75/4。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "sum-of-first-n-squares",
      "mean",
      "median-data"
    ],
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "1², 2², 3², …, n²의 평균이 중앙값보다 정확히 52만큼 클 때, 홀수인 양의 정수 n의 값을 구하시오.",
        "hint": "평균은 제곱수의 합 공식 n(n+1)(2n+1)/6을 이용하고, n이 홀수일 때 중앙값은 가운데 번째 항임을 이용하시오.",
        "working": "1단계: 평균은 (1/n)×n(n+1)(2n+1)/6=(n+1)(2n+1)/6이다.\n2단계: n이 홀수이므로 중앙값은 가운데 항 ((n+1)/2)²=(n+1)²/4이다.\n3단계: 차는 (n+1)[2(2n+1)−3(n+1)]/12=(n+1)(n−1)/12=(n²−1)/12이다.\n4단계: (n²−1)/12=52에서 n²=625, n은 양수이므로 n=25이다.\n확인: n=25이면 평균 26×51/6=221, 중앙값 13²=169이고 221−169=52이다."
      },
      "en": {
        "prompt": "For which odd positive integer n is the mean of 1², 2², 3², …, n² exactly 52 greater than its median?",
        "hint": "Use the formula n(n+1)(2n+1)/6 for the sum of squares, and note that for odd n the median is the middle term.",
        "working": "Step 1: The mean is (1/n)·n(n+1)(2n+1)/6 = (n+1)(2n+1)/6.\nStep 2: Since n is odd, the median is the middle term ((n+1)/2)² = (n+1)²/4.\nStep 3: The difference is (n+1)[2(2n+1) − 3(n+1)]/12 = (n+1)(n−1)/12 = (n²−1)/12.\nStep 4: Setting (n²−1)/12 = 52 gives n² = 625, so n = 25 (positive).\nCheck: for n = 25 the mean is 26·51/6 = 221, the median is 13² = 169, and 221 − 169 = 52."
      },
      "zh-Hans": {
        "prompt": "对于哪个奇数正整数 n，1², 2², 3², …, n² 这组数的平均数恰好比它的中位数大 52？",
        "hint": "用平方和公式 n(n+1)(2n+1)/6 求平均数，并注意 n 为奇数时中位数是正中间那一项。",
        "working": "第 1 步：平均数为 (1/n)·n(n+1)(2n+1)/6=(n+1)(2n+1)/6。\n第 2 步：n 为奇数，中位数是正中间一项 ((n+1)/2)²=(n+1)²/4。\n第 3 步：二者之差为 (n+1)[2(2n+1)−3(n+1)]/12=(n+1)(n−1)/12=(n²−1)/12。\n第 4 步：由 (n²−1)/12=52 得 n²=625，又 n 为正数，所以 n=25。\n检验：n=25 时平均数为 26·51/6=221，中位数为 13²=169，221−169=52。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "least-common-multiple",
      "divisibility",
      "casework"
    ],
    "answer": "1995",
    "version": {
      "ko": {
        "prompt": "민서는 서로 다른 여섯 개의 양의 정수 3, 10, 14, 30, 210과 세 자리 수 n을 적었다. 이 여섯 수 중 하나가 여섯 수 전체의 최소공배수이다. 가능한 n의 값을 모두 더한 합을 구하시오.",
        "hint": "먼저 3, 10, 14, 30, 210의 최소공배수를 구하고, 전체 최소공배수가 될 수 있는 수가 무엇인지 따져 보시오.",
        "working": "1단계: 3, 10, 14, 30은 모두 210=2·3·5·7의 약수이므로 다섯 수의 최소공배수는 210이다.\n2단계: 전체 최소공배수 L은 210의 배수이므로 L≥210이다. 주어진 다섯 수는 모두 210 이하이므로 L=210 또는 L=n이다.\n3단계: L=210이면 n은 210의 약수이다. 세 자리 약수는 105와 210이고, 210은 이미 있으므로 n=105이다.\n4단계: L=n이면 n은 210의 배수이다. 세 자리 수는 210, 420, 630, 840이고 210은 제외하므로 420, 630, 840이다.\n확인: 105+420+630+840=1995."
      },
      "en": {
        "prompt": "Mina writes down six distinct positive integers: 3, 10, 14, 30, 210, and a three-digit number n. One of the six numbers equals the least common multiple of all six. What is the sum of all possible values of n?",
        "hint": "First find the LCM of 3, 10, 14, 30, 210, then decide which numbers could be the overall LCM.",
        "working": "Step 1: 3, 10, 14, 30 all divide 210 = 2·3·5·7, so the five given numbers have LCM 210.\nStep 2: The overall LCM L is a multiple of 210, so L ≥ 210. The five given numbers are all ≤ 210, so L = 210 or L = n.\nStep 3: If L = 210, then n divides 210. Its three-digit divisors are 105 and 210; 210 is already used, so n = 105.\nStep 4: If L = n, then 210 divides n. The three-digit multiples are 210, 420, 630, 840; excluding 210 leaves 420, 630, 840.\nCheck: 105 + 420 + 630 + 840 = 1995."
      },
      "zh-Hans": {
        "prompt": "米娜写下六个互不相同的正整数：3、10、14、30、210 和一个三位数 n。这六个数中有一个等于这六个数的最小公倍数。求 n 所有可能取值之和。",
        "hint": "先求 3、10、14、30、210 的最小公倍数，再判断哪些数可能成为整体的最小公倍数。",
        "working": "第 1 步：3、10、14、30 都是 210=2·3·5·7 的约数，所以这五个数的最小公倍数为 210。\n第 2 步：整体最小公倍数 L 是 210 的倍数，故 L≥210。已知五个数都不超过 210，所以 L=210 或 L=n。\n第 3 步：若 L=210，则 n 是 210 的约数；三位约数有 105 和 210，210 已出现，故 n=105。\n第 4 步：若 L=n，则 n 是 210 的倍数；三位数有 210、420、630、840，去掉 210 得 420、630、840。\n检验：105+420+630+840=1995。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "sampling-without-replacement",
      "basic-probability"
    ],
    "answer": "4/33",
    "version": {
      "ko": {
        "prompt": "항아리에 빨간 구슬 6개와 초록 구슬 6개가 들어 있다. 구슬을 한 개씩 꺼내며 되돌려 넣지 않고, 어느 한 색의 구슬이 모두 꺼내질 때까지 계속한다. 그 순간 항아리에 구슬이 정확히 3개 남아 있을 확률을 기약분수로 구하시오.",
        "hint": "모든 구슬을 끝까지 꺼낸다고 생각하고 12개의 색 배열만 보시오. 마지막 몇 개가 어떤 모양이어야 3개가 남을까요?",
        "working": "1단계: 12개를 모두 일렬로 꺼낸다고 보면 색 배열 C(12,6)=924가지가 모두 같은 확률이다.\n2단계: 한 색이 모두 나오는 순간 남은 구슬은 모두 다른 색이므로, 3개가 남으려면 마지막 3개가 같은 색이고 그 바로 앞(끝에서 4번째)은 다른 색이어야 한다.\n3단계: 마지막 3개의 색을 정하는 방법은 2가지이다. 그러면 나머지 앞 8자리에는 마지막 3개와 같은 색 3개, 다른 색 5개가 들어가므로 C(8,3)=56가지이다.\n4단계: 확률은 2×56/924=112/924=4/33이다.\n확인: 112와 924의 최대공약수는 28이고 112÷28=4, 924÷28=33이다."
      },
      "en": {
        "prompt": "An urn holds 6 red marbles and 6 green marbles. Marbles are drawn one at a time without replacement until all the marbles of one color have been removed. What is the probability that exactly 3 marbles are left in the urn at that moment? Give a reduced fraction.",
        "hint": "Imagine drawing all 12 marbles and look only at the color sequence. What must the last few positions look like for exactly 3 to remain?",
        "working": "Step 1: Imagine drawing all 12; the C(12,6) = 924 color sequences are equally likely.\nStep 2: When one color runs out, the leftover marbles are all of the other color, so exactly 3 remain iff the last 3 marbles are one color and the 4th from last is the other color.\nStep 3: Choose the color of the last 3 in 2 ways; the first 8 positions then hold 3 of that color and 5 of the other, in C(8,3) = 56 ways.\nStep 4: Probability = 2×56/924 = 112/924 = 4/33.\nCheck: gcd(112, 924) = 28 and 112/28 = 4, 924/28 = 33."
      },
      "zh-Hans": {
        "prompt": "一个罐子里有 6 个红球和 6 个绿球。每次不放回地取出一个球，直到某一种颜色的球全部被取出为止。此时罐中恰好剩下 3 个球的概率是多少？请用最简分数作答。",
        "hint": "想象把 12 个球全部取完，只看颜色序列。要恰好剩下 3 个球，最后几个位置必须是什么样？",
        "working": "第 1 步：想象把 12 个球全取完，C(12,6)=924 种颜色序列等可能。\n第 2 步：某种颜色取完时，剩下的球全是另一种颜色，所以恰剩 3 个当且仅当最后 3 个球同色，且倒数第 4 个球是另一种颜色。\n第 3 步：最后 3 个球的颜色有 2 种选法；前 8 个位置里有 3 个与之同色、5 个另一色，共 C(8,3)=56 种。\n第 4 步：概率为 2×56/924=112/924=4/33。\n检验：112 与 924 的最大公因数为 28，112÷28=4，924÷28=33。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "combinations",
      "counting-pairs",
      "system-of-equations"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "두 체스 팀이 함께 대회에 참가했고 두 팀의 선수는 겹치지 않는다. 모든 선수는 다른 모든 선수와 정확히 한 번씩 대국한다. 같은 팀 선수끼리의 대국은 모두 93번, 서로 다른 팀 선수끼리의 대국은 모두 78번이었다. 선수가 더 많은 팀의 선수는 몇 명인가?",
        "hint": "두 팀의 인원을 m, n이라 하면 팀 사이 대국 수는 mn, 팀 안의 대국 수는 조합 C(m,2)+C(n,2)이다.",
        "working": "1단계: 두 팀의 인원을 m, n이라 하면 mn=78이고 m(m−1)/2+n(n−1)/2=93이다.\n2단계: 둘째 식에서 m²+n²−(m+n)=186이다. s=m+n이라 하면 m²+n²=s²−2mn=s²−156이다.\n3단계: s²−156−s=186에서 s²−s−342=0이므로 (s−19)(s+18)=0이고 s=19이다.\n4단계: m+n=19, mn=78이므로 m, n은 x²−19x+78=(x−6)(x−13)=0의 근이다. 큰 팀은 13명이다.\n확인: 6×13=78, 15+78=93이다."
      },
      "en": {
        "prompt": "Two chess teams with no common members attend a tournament, and every player plays exactly one game against every other player. There were 93 games between players on the same team and 78 games between players on different teams. How many players were on the larger team?",
        "hint": "If the teams have m and n players, cross-team games number mn and same-team games number C(m,2)+C(n,2).",
        "working": "Step 1: Let the teams have m and n players: mn = 78 and m(m−1)/2 + n(n−1)/2 = 93.\nStep 2: The second equation gives m² + n² − (m+n) = 186. With s = m+n, m²+n² = s² − 2mn = s² − 156.\nStep 3: So s² − 156 − s = 186, i.e. s² − s − 342 = 0, so (s−19)(s+18) = 0 and s = 19.\nStep 4: With m+n = 19 and mn = 78, m and n are roots of x² − 19x + 78 = (x−6)(x−13), so the larger team has 13 players.\nCheck: 6×13 = 78 and C(13,2)+C(6,2) = 78+15 = 93."
      },
      "zh-Hans": {
        "prompt": "两支国际象棋队（成员互不相同）参加比赛，每位选手恰好与其他每位选手各下一盘棋。同队选手之间共下了 93 盘，不同队选手之间共下了 78 盘。人数较多的那支队有多少人？",
        "hint": "设两队人数为 m 和 n，则跨队对局数为 mn，同队对局数为 C(m,2)+C(n,2)。",
        "working": "第 1 步：设两队人数为 m、n，则 mn=78，且 m(m−1)/2+n(n−1)/2=93。\n第 2 步：由第二个式子得 m²+n²−(m+n)=186。令 s=m+n，则 m²+n²=s²−2mn=s²−156。\n第 3 步：于是 s²−156−s=186，即 s²−s−342=0，(s−19)(s+18)=0，s=19。\n第 4 步：m+n=19，mn=78，所以 m、n 是 x²−19x+78=(x−6)(x−13)=0 的两个根，人数较多的队有 13 人。\n检验：6×13=78，C(13,2)+C(6,2)=78+15=93。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "triangle-inequality",
      "quadratic",
      "inequality"
    ],
    "answer": "5",
    "version": {
      "ko": {
        "prompt": "세 변의 길이가 a=t², b=4t+9, c=3t+2인 삼각형이 존재하도록 하는 정수 t는 모두 몇 개인가?",
        "hint": "세 변의 길이가 모두 양수이고, 어느 두 변의 합도 나머지 한 변보다 커야 합니다. 이차부등식이 나옵니다.",
        "working": "1단계: 세 변이 모두 양수여야 하므로 정수 t에 대해 3t+2>0에서 t≥0이다.\n2단계: t²<(4t+9)+(3t+2)에서 t²−7t−11<0이므로 t<(7+√93)/2≈8.32이다.\n3단계: 4t+9<t²+(3t+2)에서 t²−t−7>0이므로 t>(1+√29)/2≈3.19이다.\n4단계: 3t+2<t²+(4t+9)는 t²+t+7>0이므로 항상 성립한다. 따라서 정수 t는 4, 5, 6, 7, 8로 5개이다.\n확인: t=3이면 4t+9=21>9+11=20이어서 불가능하고, t=9이면 81>45+29=74이어서 불가능하다."
      },
      "en": {
        "prompt": "A triangle has side lengths a = t², b = 4t + 9, and c = 3t + 2. For how many integer values of t does such a triangle exist?",
        "hint": "All three sides must be positive and any two sides must sum to more than the third. Quadratic inequalities appear.",
        "working": "Step 1: All sides must be positive; for integer t, 3t+2 > 0 gives t ≥ 0.\nStep 2: t² < (4t+9)+(3t+2) gives t² − 7t − 11 < 0, so t < (7+√93)/2 ≈ 8.32.\nStep 3: 4t+9 < t² + (3t+2) gives t² − t − 7 > 0, so t > (1+√29)/2 ≈ 3.19.\nStep 4: 3t+2 < t² + (4t+9) is t² + t + 7 > 0, always true. So t = 4, 5, 6, 7, 8: five values.\nCheck: t = 3 gives 4t+9 = 21 > 9+11 = 20, and t = 9 gives 81 > 45+29 = 74, so both fail."
      },
      "zh-Hans": {
        "prompt": "一个三角形的三边长为 a=t²，b=4t+9，c=3t+2。使这样的三角形存在的整数 t 共有多少个？",
        "hint": "三边都必须为正，且任意两边之和大于第三边，会得到二次不等式。",
        "working": "第 1 步：三边都为正，对整数 t，由 3t+2>0 得 t≥0。\n第 2 步：t²<(4t+9)+(3t+2)，即 t²−7t−11<0，得 t<(7+√93)/2≈8.32。\n第 3 步：4t+9<t²+(3t+2)，即 t²−t−7>0，得 t>(1+√29)/2≈3.19。\n第 4 步：3t+2<t²+(4t+9)，即 t²+t+7>0，恒成立。所以 t=4,5,6,7,8，共 5 个。\n检验：t=3 时 4t+9=21>9+11=20，不成立；t=9 时 81>45+29=74，不成立。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "fraction",
      "work-backwards",
      "recursion"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "분수 1/1을 0단계에 놓는다. 각 단계에 있는 분수 a/b마다 바로 다음 단계에 두 분수 a/(a+b)와 (a+b)/b가 생긴다. 예를 들어 1단계에는 1/2과 2/1이 있다. 분수 13/45는 몇 단계에 나타나는가?",
        "hint": "앞으로 만들지 말고 거꾸로 거슬러 올라가 보시오. 기약분수 p/q가 두 규칙 중 어느 것으로 만들어졌는지는 p와 q의 크기로 알 수 있습니다.",
        "working": "1단계: 거꾸로 가는 규칙: p<q이면 p/q=a/(a+b)이므로 부모는 p/(q−p), p>q이면 p/q=(a+b)/b이므로 부모는 (p−q)/q이다. 부모는 하나로 정해진다.\n2단계: 13/45 → 13/32 → 13/19 → 13/6 로 올라간다(각각 1~3회).\n3단계: 13/6 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1 로 올라간다(4~10회).\n4단계: 1/1까지 10번 거슬러 올라갔으므로 13/45는 10단계이다.\n확인: 1/1에서 1/2, 1/3, …, 1/6, 7/6, 13/6, 13/19, 13/32, 13/45 순으로 앞으로 만들어도 10번째 단계에서 13/45가 나온다."
      },
      "en": {
        "prompt": "The fraction 1/1 is placed at level 0. Each fraction a/b at one level produces two fractions at the next level: a/(a+b) and (a+b)/b. For example, level 1 contains 1/2 and 2/1. At what level does the fraction 13/45 appear?",
        "hint": "Work backwards instead of forwards. Whether p/q came from the first or second rule is decided by comparing p and q.",
        "working": "Step 1: Reverse rule: if p < q then p/q = a/(a+b), so the parent is p/(q−p); if p > q then p/q = (a+b)/b, so the parent is (p−q)/q. The parent is unique.\nStep 2: 13/45 → 13/32 → 13/19 → 13/6 (steps 1–3 up).\nStep 3: 13/6 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1 (steps 4–10 up).\nStep 4: It takes 10 steps back to 1/1, so 13/45 is at level 10.\nCheck: going forward 1/1, 1/2, 1/3, …, 1/6, 7/6, 13/6, 13/19, 13/32, 13/45 reaches 13/45 at the 10th step."
      },
      "zh-Hans": {
        "prompt": "分数 1/1 位于第 0 层。每一层中的每个分数 a/b 在下一层产生两个分数：a/(a+b) 和 (a+b)/b。例如第 1 层有 1/2 和 2/1。分数 13/45 出现在第几层？",
        "hint": "不要向前生成，而要倒推。最简分数 p/q 来自哪条规则，由 p 与 q 的大小决定。",
        "working": "第 1 步：倒推规则：若 p<q，则 p/q=a/(a+b)，其“父”分数为 p/(q−p)；若 p>q，则 p/q=(a+b)/b，其“父”分数为 (p−q)/q。父分数唯一。\n第 2 步：13/45 → 13/32 → 13/19 → 13/6（倒推第 1～3 步）。\n第 3 步：13/6 → 7/6 → 1/6 → 1/5 → 1/4 → 1/3 → 1/2 → 1/1（倒推第 4～10 步）。\n第 4 步：倒推 10 步回到 1/1，所以 13/45 在第 10 层。\n检验：正向依次得 1/1，1/2，1/3，…，1/6，7/6，13/6，13/19，13/32，13/45，第 10 步到达 13/45。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "combinations",
      "sampling-without-replacement",
      "casework"
    ],
    "answer": "1/88",
    "version": {
      "ko": {
        "prompt": "항아리에 빨간 공 5개, 파란 공 4개, 초록 공 3개가 들어 있다. 공 7개를 되돌려 넣지 않고 무작위로 꺼내 점수를 매긴다. 빨간 공은 1개당 1점이되 최대 2점, 파란 공은 1개당 1점이되 최대 2점, 초록 공은 몇 개를 꺼내든 최대 1점이다. 가능한 가장 낮은 점수가 나올 확률을 기약분수로 구하시오.",
        "hint": "꺼낸 공의 개수를 (빨강, 파랑, 초록)=(r, b, g), r+b+g=7로 나누어 점수 min(r,2)+min(b,2)+min(g,1)이 가장 작은 경우를 찾으시오.",
        "working": "1단계: 7개를 꺼내는 경우의 수는 C(12,7)=792이다. 점수는 min(r,2)+min(b,2)+min(g,1)이고 r≤5, b≤4, g≤3이다.\n2단계: b로 나누어 점수를 따진다. b=0이면 (r,g)=(4,3) 또는 (5,2)로 점수 3, b=1이면 r+g=6에서 r≥3, g≥1이므로 점수≥4, b=2·3이면 점수≥4, b=4이면 (r,g)=(0,3)일 때 점수 3이다. 따라서 최저점은 3이다.\n3단계: 점수 3인 경우는 (4,0,3), (5,0,2), (0,4,3)이다.\n4단계: 경우의 수는 C(5,4)C(3,3)=5, C(5,5)C(3,2)=3, C(4,4)C(3,3)=1로 합이 9이다.\n확인: 확률은 9/792=1/88이다."
      },
      "en": {
        "prompt": "An urn contains 5 red, 4 blue, and 3 green balls. Seven balls are drawn at random without replacement and scored: each red ball is 1 point up to a maximum of 2 points, each blue ball is 1 point up to a maximum of 2 points, and green balls give at most 1 point in total. What is the probability of getting the lowest possible score? Give a reduced fraction.",
        "hint": "Let (r, b, g) be the counts drawn with r+b+g = 7 and find which triples minimize min(r,2)+min(b,2)+min(g,1).",
        "working": "Step 1: There are C(12,7) = 792 equally likely draws; the score is min(r,2)+min(b,2)+min(g,1) with r ≤ 5, b ≤ 4, g ≤ 3.\nStep 2: Split by b. b=0: (r,g) = (4,3) or (5,2), score 3. b=1: r+g = 6 forces r ≥ 3, g ≥ 1, score ≥ 4. b=2,3: score ≥ 4. b=4: (r,g) = (0,3) gives score 3. So the lowest score is 3.\nStep 3: The triples with score 3 are (4,0,3), (5,0,2), (0,4,3).\nStep 4: Counts: C(5,4)C(3,3) = 5, C(5,5)C(3,2) = 3, C(4,4)C(3,3) = 1; total 9.\nCheck: probability = 9/792 = 1/88."
      },
      "zh-Hans": {
        "prompt": "一个罐子里有 5 个红球、4 个蓝球、3 个绿球。不放回地随机取出 7 个球并计分：每个红球 1 分，但红球最多计 2 分；每个蓝球 1 分，但蓝球最多计 2 分；绿球无论取几个最多计 1 分。得到最低可能得分的概率是多少？请用最简分数作答。",
        "hint": "设取出的红、蓝、绿球数为 (r, b, g)，r+b+g=7，找出使 min(r,2)+min(b,2)+min(g,1) 最小的情形。",
        "working": "第 1 步：共有 C(12,7)=792 种等可能的取法；得分为 min(r,2)+min(b,2)+min(g,1)，且 r≤5，b≤4，g≤3。\n第 2 步：按 b 分类。b=0：(r,g)=(4,3) 或 (5,2)，得分 3；b=1：r+g=6，必有 r≥3，g≥1，得分≥4；b=2,3：得分≥4；b=4：(r,g)=(0,3) 得分 3。所以最低分为 3。\n第 3 步：得分为 3 的情形是 (4,0,3)、(5,0,2)、(0,4,3)。\n第 4 步：取法数分别为 C(5,4)C(3,3)=5，C(5,5)C(3,2)=3，C(4,4)C(3,3)=1，共 9 种。\n检验：概率为 9/792=1/88。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "regular-polygon",
      "special-right-triangle",
      "area"
    ],
    "answer": "66",
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 4인 두 정사각형이 중심이 같고, 한 정사각형이 다른 정사각형에 대하여 45° 회전해 있다. 두 정사각형이 겹치는 부분은 정팔각형이다. 이 정팔각형의 넓이를 a√b − c (a, b, c는 양의 정수이고 b는 제곱인 약수를 갖지 않음)로 나타낼 때, a+b+c를 구하시오.",
        "hint": "정팔각형은 한 정사각형의 네 귀퉁이를 다른 정사각형의 변이 잘라낸 모양입니다. 잘려 나간 삼각형은 어떤 삼각형일까요?",
        "working": "1단계: 정팔각형의 한 변의 길이를 x라 하자. 한 정사각형에서 다른 정사각형의 변이 네 귀퉁이를 잘라 내는데, 그 변은 45° 기울어 있으므로 잘린 삼각형은 빗변이 x인 직각이등변삼각형이고 직각변은 x/√2이다.\n2단계: 정사각형의 한 변에서 x/√2+x+x/√2=4이므로 x(1+√2)=4, x=4(√2−1)이다.\n3단계: 잘린 삼각형 한 개의 넓이는 (x/√2)²/2=x²/4이고 네 개의 넓이 합은 x²=16(3−2√2)=48−32√2이다.\n4단계: 팔각형의 넓이는 16−(48−32√2)=32√2−32이므로 a=32, b=2, c=32이다.\n확인: 합은 66이고 32√2−32≈13.25로 정사각형 넓이 16보다 작다."
      },
      "en": {
        "prompt": "Two squares of side length 4 share the same center, and one is rotated 45° relative to the other. Their overlap is a regular octagon. Write the octagon's area as a√b − c with a, b, c positive integers and b not divisible by the square of any prime. Find a + b + c.",
        "hint": "The octagon is one square with its four corners cut off by sides of the other square. What kind of triangles are cut off?",
        "working": "Step 1: Let the octagon's side be x. Each corner of one square is cut off by a side of the other square, which is tilted 45°, so each cut-off piece is an isosceles right triangle with hypotenuse x and legs x/√2.\nStep 2: Along a side of the square, x/√2 + x + x/√2 = 4, so x(1+√2) = 4 and x = 4(√2−1).\nStep 3: Each triangle has area (x/√2)²/2 = x²/4; the four total x² = 16(3−2√2) = 48 − 32√2.\nStep 4: Octagon area = 16 − (48 − 32√2) = 32√2 − 32, so a = 32, b = 2, c = 32.\nCheck: the sum is 66, and 32√2 − 32 ≈ 13.25 < 16, the area of one square."
      },
      "zh-Hans": {
        "prompt": "两个边长为 4 的正方形有相同的中心，其中一个相对于另一个旋转了 45°。它们重叠的部分是一个正八边形。把这个正八边形的面积写成 a√b − c（a、b、c 为正整数，b 不含平方因数），求 a+b+c。",
        "hint": "这个八边形是一个正方形被另一个正方形的边切去四个角后剩下的部分。被切去的是什么三角形？",
        "working": "第 1 步：设正八边形的边长为 x。一个正方形的四个角被另一个正方形的边切去，而这些边倾斜 45°，所以每个被切去的三角形是斜边为 x 的等腰直角三角形，直角边为 x/√2。\n第 2 步：沿正方形的一条边有 x/√2+x+x/√2=4，所以 x(1+√2)=4，x=4(√2−1)。\n第 3 步：每个三角形面积为 (x/√2)²/2=x²/4，四个共 x²=16(3−2√2)=48−32√2。\n第 4 步：八边形面积为 16−(48−32√2)=32√2−32，故 a=32，b=2，c=32。\n检验：和为 66，且 32√2−32≈13.25<16，小于一个正方形的面积。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "recursion",
      "power-of-2",
      "divisibility"
    ],
    "answer": "744",
    "version": {
      "ko": {
        "prompt": "양의 정수 7개로 이루어진 순감소수열 (b₀, b₁, …, b₆)이 k≥1에 대하여 b_k=(2/3)b_{k−1}+5를 만족한다. b₀의 최솟값을 구하시오.",
        "hint": "b_k−15 꼴로 바꾸면 매 항마다 2/3배가 되는 등비수열이 됩니다. 정수 조건에서 3의 거듭제곱이 나눠떨어져야 합니다.",
        "working": "1단계: b_k−15=(2/3)(b_{k−1}−15)이므로 b_6−15=(2/3)⁶(b₀−15)=64(b₀−15)/729이다.\n2단계: b₆이 정수이고 gcd(64,729)=1이므로 729가 b₀−15를 나눈다. 반대로 729|(b₀−15)이면 모든 항이 정수이다.\n3단계: 순감소이려면 b₁<b₀, 즉 5−b₀/3<0에서 b₀>15이므로 b₀−15=729m, m≥1이다.\n4단계: 최솟값은 m=1일 때 b₀=744이다.\n확인: 744, 501, 339, 231, 159, 111, 79로 모두 양의 정수이고 순감소한다."
      },
      "en": {
        "prompt": "A strictly decreasing sequence of 7 positive integers (b₀, b₁, …, b₆) satisfies b_k = (2/3)·b_{k−1} + 5 for k ≥ 1. Find the minimum possible value of b₀.",
        "hint": "Rewrite in terms of b_k − 15; each step multiplies it by 2/3. Integrality forces a power of 3 to divide something.",
        "working": "Step 1: b_k − 15 = (2/3)(b_{k−1} − 15), so b₆ − 15 = (2/3)⁶(b₀ − 15) = 64(b₀ − 15)/729.\nStep 2: b₆ is an integer and gcd(64,729) = 1, so 729 divides b₀ − 15. Conversely, if 729 | (b₀ − 15), every term is an integer.\nStep 3: Strictly decreasing needs b₁ < b₀, i.e. 5 − b₀/3 < 0, so b₀ > 15. Hence b₀ − 15 = 729m with m ≥ 1.\nStep 4: The minimum is at m = 1, giving b₀ = 744.\nCheck: 744, 501, 339, 231, 159, 111, 79 are all positive integers and strictly decreasing."
      },
      "zh-Hans": {
        "prompt": "一个严格递减的由 7 个正整数组成的数列 (b₀, b₁, …, b₆)，对 k≥1 满足 b_k=(2/3)b_{k−1}+5。求 b₀ 的最小可能值。",
        "hint": "改写成 b_k−15 的形式，每一步都乘以 2/3。整数条件会要求某个 3 的幂整除某个量。",
        "working": "第 1 步：b_k−15=(2/3)(b_{k−1}−15)，所以 b₆−15=(2/3)⁶(b₀−15)=64(b₀−15)/729。\n第 2 步：b₆ 为整数且 gcd(64,729)=1，所以 729 整除 b₀−15；反之若 729|(b₀−15)，则各项均为整数。\n第 3 步：严格递减要求 b₁<b₀，即 5−b₀/3<0，所以 b₀>15，故 b₀−15=729m，m≥1。\n第 4 步：最小值在 m=1 时取得，b₀=744。\n检验：744, 501, 339, 231, 159, 111, 79 都是正整数且严格递减。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "sphere",
      "circumcircle-circumcenter-and-circumradius",
      "pythagorean-theorem"
    ],
    "answer": "21",
    "version": {
      "ko": {
        "prompt": "탁자 면을 z=0이라 하고 좌표를 잡는다. 한 모서리의 길이가 2인 정육면체 3개가 면끼리 맞닿게 일렬로 놓여 직육면체 0≤x≤6, 0≤y≤2, 0≤z≤2를 이루고, 같은 크기의 정육면체 1개가 그 위에 0≤x≤2, 0≤y≤2, 2≤z≤4 위치에 얹혀 있다. 평평한 원형 밑면이 탁자 위에 놓인 반구 모양 덮개로 이 네 정육면체를 모두 덮으려 한다. 덮개의 반지름을 r라 할 때, r²의 최솟값을 구하시오.",
        "hint": "반구의 중심은 탁자 위 한 점 (x, y, 0)이다. 정육면체에서 가장 먼 점은 꼭짓점이므로, 꼭짓점까지의 거리의 제곱을 피타고라스 정리로 쓰시오.",
        "working": "1단계: 중심을 O=(x, y, 0)이라 하자. 모든 정육면체가 덮이려면 모든 꼭짓점이 O에서 거리 r 이내여야 한다.\n2단계: 꼭짓점 (0,0,4), (0,2,4)까지의 거리의 제곱 중 큰 값은 x²+max(y²,(2−y)²)+16≥x²+1+16=x²+17이다.\n3단계: 꼭짓점 (6,0,2), (6,2,2)에 대해서는 (6−x)²+1+4=(6−x)²+5 이상이다.\n4단계: x≤2이면 후자가 16+5=21 이상이고, x≥2이면 전자가 4+17=21 이상이므로 r²≥21이다.\n확인: O=(2,1,0)이면 (0,*,4)와 (6,*,2)까지 거리의 제곱이 모두 21이고 나머지 꼭짓점은 21 이하이므로 최솟값은 21이다."
      },
      "en": {
        "prompt": "Let the table be the plane z = 0. Three 2×2×2 cubes sit face to face in a row, forming the box 0≤x≤6, 0≤y≤2, 0≤z≤2, and a fourth identical cube rests on top of the first one, occupying 0≤x≤2, 0≤y≤2, 2≤z≤4. A hemispherical cover whose flat circular base lies on the table is placed over all four cubes. If its radius is r, find the least possible value of r².",
        "hint": "The center of the hemisphere is a point (x, y, 0) on the table. The farthest points of the cubes are vertices; write the squared distance to a vertex with the Pythagorean theorem.",
        "working": "Step 1: Let the center be O = (x, y, 0). The cover contains the cubes iff every vertex is within distance r of O.\nStep 2: For the vertices (0,0,4) and (0,2,4), the larger squared distance is x² + max(y², (2−y)²) + 16 ≥ x² + 1 + 16 = x² + 17.\nStep 3: For the vertices (6,0,2) and (6,2,2), the larger squared distance is at least (6−x)² + 1 + 4 = (6−x)² + 5.\nStep 4: If x ≤ 2 the second is at least 16+5 = 21; if x ≥ 2 the first is at least 4+17 = 21. So r² ≥ 21.\nCheck: at O = (2,1,0) the squared distances to (0,*,4) and (6,*,2) are both 21 and every other vertex is at most 21, so the minimum is 21."
      },
      "zh-Hans": {
        "prompt": "取桌面为平面 z=0。三个棱长为 2 的正方体面对面排成一排，构成长方体 0≤x≤6，0≤y≤2，0≤z≤2；另有一个同样的正方体放在第一个之上，占据 0≤x≤2，0≤y≤2，2≤z≤4。用一个平面圆形底面放在桌面上的半球形罩子把这四个正方体全部罩住。设罩子的半径为 r，求 r² 的最小值。",
        "hint": "半球的球心是桌面上一点 (x, y, 0)。正方体上离球心最远的点是顶点，用勾股定理写出到顶点的距离的平方。",
        "working": "第 1 步：设球心为 O=(x, y, 0)。罩子罩住所有正方体当且仅当所有顶点到 O 的距离都不超过 r。\n第 2 步：对顶点 (0,0,4) 和 (0,2,4)，较大的距离平方为 x²+max(y²,(2−y)²)+16≥x²+1+16=x²+17。\n第 3 步：对顶点 (6,0,2) 和 (6,2,2)，较大的距离平方至少为 (6−x)²+1+4=(6−x)²+5。\n第 4 步：若 x≤2，后者至少为 16+5=21；若 x≥2，前者至少为 4+17=21。所以 r²≥21。\n检验：取 O=(2,1,0)，到 (0,*,4) 与 (6,*,2) 的距离平方都是 21，其余顶点都不超过 21，所以最小值为 21。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "prime-factorization",
      "inclusion-exclusion"
    ],
    "answer": "58",
    "version": {
      "ko": {
        "prompt": "모서리의 길이가 모두 2 이상의 정수이고 부피가 4620인 직육면체 상자를 생각한다. 세 모서리의 길이의 집합이 같으면 같은 상자로 본다(순서는 무관). 서로 다른 상자는 모두 몇 가지인가?",
        "hint": "4620=2²·3·5·7·11이다. 먼저 순서를 구별하여 세는 경우의 수를 구하고, 1이 들어가는 경우를 포함배제로 뺀 뒤 순서를 없애시오.",
        "working": "1단계: 4620=2²·3·5·7·11이다. 순서를 구별한 양의 정수 세 쌍 (a,b,c), abc=4620의 개수는 소인수마다 나누는 방법의 곱 C(4,2)·3⁴=6·81=486이다.\n2단계: 어느 하나가 1인 경우는 약수의 개수 3·2⁴=48을 이용해 3×48이고, 두 개가 1인 경우는 3가지이므로 포함배제로 486−3×48+3=345이다(모두 2 이상).\n3단계: 두 변이 같은 경우는 a²c=4620, a≥2에서 a=2, c=1155뿐이므로 (2,2,1155)의 순열 3개이고, 세 변이 모두 같은 경우는 없다.\n4단계: 세 변이 모두 다른 경우는 (345−3)/6=57가지이고, 두 변이 같은 경우 1가지를 더하면 58이다.\n확인: 57×6+3=345로 일치한다."
      },
      "en": {
        "prompt": "A rectangular box has integer edge lengths, each at least 2, and volume 4620. Boxes with the same set of three edge lengths (in any order) count as the same box. How many different boxes are there?",
        "hint": "4620 = 2²·3·5·7·11. First count ordered triples, remove those containing a 1 by inclusion–exclusion, then undo the ordering.",
        "working": "Step 1: 4620 = 2²·3·5·7·11. The number of ordered positive triples (a,b,c) with abc = 4620 is C(4,2)·3⁴ = 6·81 = 486.\nStep 2: Using the divisor count 3·2⁴ = 48, the triples with some edge equal to 1 are handled by inclusion–exclusion: 486 − 3×48 + 3 = 345 ordered triples with all edges ≥ 2.\nStep 3: Two equal edges means a²c = 4620 with a ≥ 2, which only allows a = 2, c = 1155: the multiset {2,2,1155}, giving 3 ordered triples. No box has three equal edges.\nStep 4: All-distinct boxes: (345 − 3)/6 = 57; adding the one box with two equal edges gives 58.\nCheck: 57×6 + 3 = 345, consistent."
      },
      "zh-Hans": {
        "prompt": "一个长方体盒子的棱长都是不小于 2 的整数，体积为 4620。三条棱长的集合相同（顺序不论）的盒子视为同一种。共有多少种不同的盒子？",
        "hint": "4620=2²·3·5·7·11。先数有序三元组，用容斥原理去掉含 1 的情形，再消去顺序。",
        "working": "第 1 步：4620=2²·3·5·7·11。满足 abc=4620 的有序正整数三元组 (a,b,c) 共有 C(4,2)·3⁴=6·81=486 个。\n第 2 步：由约数个数 3·2⁴=48，用容斥原理去掉含 1 的情形：486−3×48+3=345 个有序三元组，各棱长都不小于 2。\n第 3 步：两条棱相等即 a²c=4620 且 a≥2，只有 a=2，c=1155，即 {2,2,1155}，对应 3 个有序三元组；三条棱都相等的情形不存在。\n第 4 步：三条棱互不相同的盒子有 (345−3)/6=57 种，再加上 {2,2,1155} 一种，共 58 种。\n检验：57×6+3=345，吻合。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "tiling",
      "systematic-listing",
      "casework"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "2×6 직사각형 모양의 판(단위 정사각형 12칸)을 변을 공유하는 3칸으로 이루어진 도형(일자형 또는 ㄱ자형) 4개로 빈틈과 겹침 없이 나누는 방법은 모두 몇 가지인가? 도형은 돌리거나 뒤집어 놓을 수 있고, 판은 고정되어 있어 서로 다른 나눔 방식은 다른 것으로 센다.",
        "hint": "세로 방향으로 3열 다음에서 판이 깨끗하게 갈라지는 나눔과 갈라지지 않는 나눔으로 나누어 세어 보시오.",
        "working": "세는 방법: 판은 2행 6열이다. 아직 덮이지 않은 칸 중 가장 왼쪽 열의 칸(그 열에 두 칸이 비어 있으면 위쪽 칸)을 '첫 빈칸'이라 하자. 첫 빈칸을 덮는 도형은 반드시 하나 있으므로, 그 칸을 덮는 모든 가능한 3칸 도형(일자형·ㄱ자형, 회전·뒤집기 포함)을 놓아 보고 각 경우에 남은 부분을 같은 방법으로 완성하는 수를 모두 더한다. 첫 빈칸을 덮는 도형은 하나뿐이고 서로 다른 도형 배치는 서로 다른 나눔이므로, 이 분류는 빠짐도 겹침도 없다.\n1단계: 왼쪽 위 칸(1행 1열)을 덮는 도형은 다음 4가지뿐이다. (가) 위 행의 1~3열 가로 일자형. (나) ㄱ자형: 1행 1열, 2행 1열, 1행 2열. (다) ㄱ자형: 1행 1열, 1행 2열, 2행 2열. (라) ㄱ자형: 1행 1열, 2행 1열, 2행 2열. (세로 일자형은 2행뿐이라 불가능하고, 2행 1열과 1행 2열을 함께 쓰는 ㄱ자형은 1행 1열을 포함하지 않는다.)\n2단계: (가) 아래 행 1열 칸은 위가 이미 덮여 있어 아래 행 1~3열 가로 일자형으로만 덮을 수 있다. 그러면 오른쪽 2×3(4~6열)이 남고 이는 가로 일자형 2개 1가지 또는 ㄱ자형 2개 2가지로 3가지이다. 따라서 3가지.\n3단계: (나) 남은 칸에서 첫 빈칸은 2행 2열이다. 이를 덮는 도형은 두 가지: 2행 2~4열 일자형이면 남은 칸은 1행 3~6열과 2행 5~6열이고, 첫 빈칸 1행 3열은 1행 3~5열 일자형으로만 덮여 남은 3칸(1행 6열, 2행 5·6열)이 ㄱ자형이 되어 1가지. ㄱ자형(2행 2열, 2행 3열, 1행 3열)이면 오른쪽 2×3(4~6열)이 남아 3가지. 따라서 1+3=4가지.\n4단계: (다) 2행 1열 칸이 이웃한 칸(1행 1열, 2행 2열)이 모두 이미 덮여 있어 어떤 도형으로도 덮을 수 없다. 따라서 0가지.\n5단계: (라) 남은 칸에서 첫 빈칸은 1행 2열이다. 1행 2~4열 일자형이면 남은 칸은 2행 3~6열과 1행 5~6열이고, 첫 빈칸 2행 3열은 2행 3~5열 일자형으로만 덮여 남은 3칸(2행 6열, 1행 5·6열)이 ㄱ자형이 되어 1가지. ㄱ자형(1행 2열, 1행 3열, 2행 3열)이면 오른쪽 2×3이 남아 3가지. 따라서 1+3=4가지.\n6단계: 합은 3+4+0+4=11가지이다.\n확인: 첫 빈칸 규칙으로 모든 나눔이 위 네 경우 중 정확히 하나에 속하고, 각 경우의 하위 계산도 같은 규칙으로 빠짐없이 나열했다. 칸 수 12=3×4와도 맞는다."
      },
      "en": {
        "prompt": "In how many ways can a 2×6 board of unit squares (12 cells) be divided, with no gaps or overlaps, into four pieces, each made of three cells joined along edges (a straight piece or an L-piece)? Pieces may be rotated or reflected, the board is fixed, and different divisions count as different.",
        "hint": "Split the divisions into those where the board separates cleanly after column 3 and those that do not.",
        "working": "Counting method: the board has 2 rows and 6 columns. Call the leftmost uncovered cell (the top one if both cells of the leftmost column are uncovered) the first empty cell. Exactly one piece covers it in any division, so we place every legal 3-cell piece (straight or L, any rotation or reflection) covering that cell, and for each, count the ways to finish the rest by the same rule; then add. Each division has exactly one piece on the first empty cell and different placements give different divisions, so the cases are exhaustive and disjoint.\nStep 1: The piece covering the top-left cell (row 1, column 1) is one of exactly four: (A) a horizontal straight piece on row 1, columns 1-3; (B) an L on row 1 col 1, row 2 col 1, row 1 col 2; (C) an L on row 1 col 1, row 1 col 2, row 2 col 2; (D) an L on row 1 col 1, row 2 col 1, row 2 col 2. (A vertical straight piece cannot fit in 2 rows, and an L using row 2 col 1 and row 1 col 2 would not contain row 1 col 1.)\nStep 2: Case A: row 2 col 1 has its upper neighbor covered, so it must lie in the straight piece on row 2, columns 1-3. This leaves a 2×3 board (columns 4-6), which can be tiled 3 ways (two horizontal straights, or two L-pieces in 2 ways). Count: 3.\nStep 3: Case B: the first empty cell is row 2 col 2. Either a straight piece on row 2, cols 2-4 (then the first empty cell row 1 col 3 forces a straight piece on row 1, cols 3-5, and the last three cells, row 1 col 6 and row 2 cols 5-6, form an L): 1 way; or an L on row 2 col 2, row 2 col 3, row 1 col 3 (leaving the 2×3 board in columns 4-6): 3 ways. Count: 1+3 = 4.\nStep 4: Case C: row 2 col 1 has both neighbors (row 1 col 1 and row 2 col 2) covered, so no piece can cover it. Count: 0.\nStep 5: Case D: the first empty cell is row 1 col 2. Either a straight piece on row 1, cols 2-4 (then row 2 col 3 forces a straight piece on row 2, cols 3-5, and row 1 cols 5-6 with row 2 col 6 form an L): 1 way; or an L on row 1 col 2, row 1 col 3, row 2 col 3 (leaving a 2×3 board): 3 ways. Count: 1+3 = 4.\nStep 6: Total = 3 + 4 + 0 + 4 = 11.\nCheck: by the first-empty-cell rule every division falls in exactly one of the four cases, and each sub-count lists every legal placement for its first empty cell. This is consistent with 12 = 3×4 cells."
      },
      "zh-Hans": {
        "prompt": "把一块 2×6 的长方形板（12 个单位方格）无缝、不重叠地分成 4 块，每块由三个沿边相连的方格组成（直条形或 L 形）。图形可以旋转或翻转，板的位置固定，不同的划分方式算作不同的方法。共有多少种划分方法？",
        "hint": "按“在第 3 列之后板子能否被干净地分成两半”分类计数。",
        "working": "计数方法：板有 2 行 6 列。把尚未被盖住的最左边的方格（若最左列两格都空，取上面那格）称为“首个空格”。任何划分中恰有一块盖住它，所以我们列出盖住该格的所有合法三格图形（直条或 L 形，可旋转、翻转），对每种放法用同样的规则数出其余部分的完成方法数，再相加。每个划分在首个空格处恰有一块，不同放法对应不同划分，所以分类不重不漏。\n第 1 步：盖住左上角方格（第 1 行第 1 列）的图形恰有四种：(A) 第 1 行第 1～3 列的横放直条；(B) L 形：第 1 行第 1 列、第 2 行第 1 列、第 1 行第 2 列；(C) L 形：第 1 行第 1 列、第 1 行第 2 列、第 2 行第 2 列；(D) L 形：第 1 行第 1 列、第 2 行第 1 列、第 2 行第 2 列。（竖直条放不进 2 行；用第 2 行第 1 列与第 1 行第 2 列的 L 形不含第 1 行第 1 列。）\n第 2 步：情形 A：第 2 行第 1 列的上方已被盖住，只能由第 2 行第 1～3 列的直条盖住。剩下 4～6 列的 2×3 板，有 3 种划分（两个横条 1 种，两个 L 形 2 种）。共 3 种。\n第 3 步：情形 B：首个空格是第 2 行第 2 列。若用第 2 行第 2～4 列的直条，则首个空格第 1 行第 3 列只能用第 1 行第 3～5 列的直条，余下第 1 行第 6 列与第 2 行第 5、6 列恰成一个 L 形：1 种；若用 L 形（第 2 行第 2、3 列与第 1 行第 3 列），则剩下 4～6 列的 2×3 板：3 种。共 1+3=4 种。\n第 4 步：情形 C：第 2 行第 1 列的两个相邻格（第 1 行第 1 列和第 2 行第 2 列）都已被盖住，无法被任何图形盖住。共 0 种。\n第 5 步：情形 D：首个空格是第 1 行第 2 列。若用第 1 行第 2～4 列的直条，则第 2 行第 3 列只能用第 2 行第 3～5 列的直条，余下第 1 行第 5、6 列与第 2 行第 6 列恰成一个 L 形：1 种；若用 L 形（第 1 行第 2、3 列与第 2 行第 3 列），则剩下 2×3 板：3 种。共 1+3=4 种。\n第 6 步：总数为 3+4+0+4=11。\n检验：按首个空格规则，每个划分恰属于四种情形之一，各子计数也列全了首个空格的所有合法放法；这与 12=3×4 个方格相符。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "ellipse",
      "transformation",
      "pythagorean-theorem"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "좌표평면에 합동인 타원 7개가 있고, 각 타원의 축은 좌표축과 평행하다. 중심은 (0,0), (8,0), (−4,15), (4,15), (12,15), (0,30), (8,30)이다. 같은 줄에서 중심이 8만큼 떨어진 두 타원은 서로 접하고, 중심이 가로로 4, 세로로 15만큼 차이 나는 두 타원도 서로 접하며, 어느 두 타원도 겹치지 않는다. 각 타원의 장축의 길이는 m√p (m, p는 양의 정수이고 p는 제곱인 약수를 갖지 않음)이다. m+p를 구하시오.",
        "hint": "타원의 가로 반지름을 a, 세로 반지름을 b라 하고, 세로 방향을 a/b배 하여 타원을 원으로 바꾸어 보시오. 접하는 관계는 유지됩니다.",
        "working": "1단계: 가로 반지름을 a, 세로 반지름을 b라 하자. 가로로 8 떨어진 두 타원이 접하므로 2a=8, a=4이다.\n2단계: y좌표에 4/b를 곱하는 변환으로 각 타원은 반지름 4인 원이 되고 접하는 관계는 유지된다.\n3단계: (0,0)과 (4,15)의 중심은 변환 후 (0,0)과 (4, 60/b)이고, 두 원이 접하므로 거리는 8이다. 따라서 16+3600/b²=64이고 b²=75, b=5√3이다.\n4단계: b=5√3≈8.66>a=4이므로 장축은 세로이며 길이는 2b=10√3이다. m=10, p=3이므로 m+p=13이다.\n확인: 세로로 30 떨어진 두 타원은 장축 길이 약 17.3<30으로 겹치지 않는다."
      },
      "en": {
        "prompt": "Seven congruent ellipses in the coordinate plane each have axes parallel to the coordinate axes. Their centers are (0,0), (8,0), (−4,15), (4,15), (12,15), (0,30), (8,30). Two ellipses whose centers are 8 apart in the same row touch, two ellipses whose centers differ by 4 horizontally and 15 vertically also touch, and no two ellipses overlap. The length of each ellipse's major axis is m√p, where m and p are positive integers and p is not divisible by the square of any prime. Find m + p.",
        "hint": "Let the horizontal and vertical semi-axes be a and b. Stretch the vertical direction by a/b to turn each ellipse into a circle; tangency is preserved.",
        "working": "Step 1: Let the horizontal semi-axis be a and the vertical one b. Two ellipses with centers 8 apart horizontally touch, so 2a = 8 and a = 4.\nStep 2: Multiplying y-coordinates by 4/b turns every ellipse into a circle of radius 4 and preserves tangency.\nStep 3: Centers (0,0) and (4,15) become (0,0) and (4, 60/b), and the circles touch, so the distance is 8: 16 + 3600/b² = 64, hence b² = 75 and b = 5√3.\nStep 4: Since b = 5√3 ≈ 8.66 > a = 4, the major axis is vertical with length 2b = 10√3. So m = 10, p = 3 and m + p = 13.\nCheck: ellipses 30 apart vertically have major axis ≈ 17.3 < 30, so they do not overlap."
      },
      "zh-Hans": {
        "prompt": "坐标平面上有 7 个全等的椭圆，每个椭圆的轴都平行于坐标轴。它们的中心为 (0,0)、(8,0)、(−4,15)、(4,15)、(12,15)、(0,30)、(8,30)。同一行中心相距 8 的两个椭圆相切，中心的横坐标差为 4、纵坐标差为 15 的两个椭圆也相切，且任意两个椭圆都不重叠。每个椭圆的长轴长为 m√p，其中 m、p 为正整数，p 不含平方因数。求 m+p。",
        "hint": "设椭圆的水平半轴为 a，竖直半轴为 b。把竖直方向伸缩 a/b 倍，椭圆就变成圆，相切关系保持不变。",
        "working": "第 1 步：设水平半轴为 a，竖直半轴为 b。水平方向中心相距 8 的两个椭圆相切，所以 2a=8，a=4。\n第 2 步：把纵坐标乘以 4/b，每个椭圆变成半径为 4 的圆，且相切关系不变。\n第 3 步：中心 (0,0) 与 (4,15) 变为 (0,0) 与 (4, 60/b)，两圆相切，距离为 8：16+3600/b²=64，得 b²=75，b=5√3。\n第 4 步：b=5√3≈8.66>a=4，所以长轴是竖直的，长为 2b=10√3。于是 m=10，p=3，m+p=13。\n检验：纵向相距 30 的椭圆，其长轴约 17.3<30，所以不会重叠。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "counting-integers-in-a-range",
      "estimation",
      "inequality"
    ],
    "answer": "18",
    "version": {
      "ko": {
        "prompt": "연속한 정수 1개 이상으로 이루어진 목록에 3의 배수가 p개, 4의 배수가 q개 들어 있다. p, q가 모두 0 이상 6 이하일 때, 가능한 순서쌍 (p, q)는 모두 몇 개인가?",
        "hint": "목록의 길이를 L이라 하면, 3의 배수가 p개 들어 있을 때 L이 가질 수 있는 범위와 4의 배수가 q개일 때의 범위를 각각 구해 겹치는지 보시오.",
        "working": "1단계(필요조건): 길이 L인 연속한 정수 목록에는 3의 배수가 ⌊L/3⌋개 이상 ⌈L/3⌉개 이하 들어 있으므로 3p−2≤L≤3p+2(p=0이면 1≤L≤2)이다. 마찬가지로 4의 배수 q개이면 4q−3≤L≤4q+3이다.\n2단계: 두 범위가 겹쳐야 하므로 3p−2≤4q+3, 4q−3≤3p+2, 즉 |3p−4q|≤5이다. 0≤p,q≤6에서 이 조건을 만족하는 쌍은 p=0: q∈{0,1}, p=1: {0,1,2}, p=2: {1,2}, p=3: {1,2,3}, p=4: {2,3,4}, p=5: {3,4,5}, p=6: {4,5}이다.\n3단계(충분성, 모든 쌍의 실제 예): 아래 구간 [시작, 끝]에 든 정수에서 3의 배수 개수가 p, 4의 배수 개수가 q이다.\np=0: q=0 [1,1](3의 배수 0, 4의 배수 0); q=1 [4,4](0, 1).\np=1: q=0 [1,3]; q=1 [1,4]; q=2 [4,8](6 하나; 4, 8).\np=2: q=1 [1,6](3, 6; 4); q=2 [1,8](3, 6; 4, 8).\np=3: q=1 [9,15](9, 12, 15; 12); q=2 [1,9](3, 6, 9; 4, 8); q=3 [4,12](6, 9, 12; 4, 8, 12).\np=4: q=2 [5,15](6, 9, 12, 15; 8, 12); q=3 [1,12](3, 6, 9, 12; 4, 8, 12); q=4 [4,16](6, 9, 12, 15; 4, 8, 12, 16).\np=5: q=3 [1,15](3~15의 5개; 4, 8, 12); q=4 [1,16](5개; 4, 8, 12, 16); q=5 [4,20](6, 9, 12, 15, 18; 4, 8, 12, 16, 20).\np=6: q=4 [1,18](3~18의 6개; 4, 8, 12, 16); q=5 [1,20](6개; 4~20의 5개).\n따라서 2단계에서 남은 모든 쌍이 실제로 나타나고, 그 밖의 쌍은 불가능하다.\n4단계: p=0,1,…,6일 때 가능한 q의 개수는 각각 2, 3, 2, 3, 3, 3, 2이다.\n확인: 합은 2+3+2+3+3+3+2=18이다."
      },
      "en": {
        "prompt": "A list of one or more consecutive integers contains p multiples of 3 and q multiples of 4. How many ordered pairs (p, q) are possible if p and q are both between 0 and 6, inclusive?",
        "hint": "If the list has length L, find the range of L allowed by having p multiples of 3, and the range allowed by having q multiples of 4, and ask when they overlap.",
        "working": "Step 1 (necessary condition): a list of L consecutive integers contains between ⌊L/3⌋ and ⌈L/3⌉ multiples of 3, so p multiples of 3 forces 3p−2 ≤ L ≤ 3p+2 (for p = 0: 1 ≤ L ≤ 2). Likewise q multiples of 4 forces 4q−3 ≤ L ≤ 4q+3.\nStep 2: The ranges must overlap: 3p−2 ≤ 4q+3 and 4q−3 ≤ 3p+2, i.e. |3p − 4q| ≤ 5. For 0 ≤ p, q ≤ 6 the pairs satisfying this are p=0: q∈{0,1}; p=1: {0,1,2}; p=2: {1,2}; p=3: {1,2,3}; p=4: {2,3,4}; p=5: {3,4,5}; p=6: {4,5}.\nStep 3 (sufficiency, a witness for every pair): in the interval [start,end], the counts of multiples of 3 and of 4 are p and q.\np=0: q=0 [1,1] (no multiple of 3 or 4); q=1 [4,4] (none; 4).\np=1: q=0 [1,3]; q=1 [1,4]; q=2 [4,8] (6; 4, 8).\np=2: q=1 [1,6] (3, 6; 4); q=2 [1,8] (3, 6; 4, 8).\np=3: q=1 [9,15] (9, 12, 15; 12); q=2 [1,9] (3, 6, 9; 4, 8); q=3 [4,12] (6, 9, 12; 4, 8, 12).\np=4: q=2 [5,15] (6, 9, 12, 15; 8, 12); q=3 [1,12] (3, 6, 9, 12; 4, 8, 12); q=4 [4,16] (6, 9, 12, 15; 4, 8, 12, 16).\np=5: q=3 [1,15] (3 to 15, five multiples; 4, 8, 12); q=4 [1,16] (five; 4, 8, 12, 16); q=5 [4,20] (6, 9, 12, 15, 18; 4, 8, 12, 16, 20).\np=6: q=4 [1,18] (3 to 18, six multiples; 4, 8, 12, 16); q=5 [1,20] (six; 4 to 20, five multiples).\nSo every pair left by Step 2 does occur, and every other pair is impossible.\nStep 4: For p = 0,1,…,6 the numbers of valid q are 2, 3, 2, 3, 3, 3, 2 respectively.\nCheck: 2+3+2+3+3+3+2 = 18."
      },
      "zh-Hans": {
        "prompt": "一个由一个或多个连续整数组成的列表中，含有 p 个 3 的倍数和 q 个 4 的倍数。若 p、q 都在 0 到 6 之间（含 0 和 6），则可能的有序数对 (p, q) 共有多少个？",
        "hint": "设列表长度为 L。分别求出含 p 个 3 的倍数时 L 的范围、含 q 个 4 的倍数时 L 的范围，再看它们何时有重叠。",
        "working": "第 1 步（必要条件）：L 个连续整数中 3 的倍数个数在 ⌊L/3⌋ 与 ⌈L/3⌉ 之间，所以含 p 个 3 的倍数要求 3p−2≤L≤3p+2（p=0 时 1≤L≤2）。同理，含 q 个 4 的倍数要求 4q−3≤L≤4q+3。\n第 2 步：两个范围必须有重叠：3p−2≤4q+3 且 4q−3≤3p+2，即 |3p−4q|≤5。在 0≤p,q≤6 内满足该条件的数对为：p=0：q∈{0,1}；p=1：{0,1,2}；p=2：{1,2}；p=3：{1,2,3}；p=4：{2,3,4}；p=5：{3,4,5}；p=6：{4,5}。\n第 3 步（充分性，为每个数对给出实例）：在区间 [起点,终点] 中，3 的倍数有 p 个、4 的倍数有 q 个。\np=0：q=0 [1,1]（无 3 或 4 的倍数）；q=1 [4,4]（无；4）。\np=1：q=0 [1,3]；q=1 [1,4]；q=2 [4,8]（6；4、8）。\np=2：q=1 [1,6]（3、6；4）；q=2 [1,8]（3、6；4、8）。\np=3：q=1 [9,15]（9、12、15；12）；q=2 [1,9]（3、6、9；4、8）；q=3 [4,12]（6、9、12；4、8、12）。\np=4：q=2 [5,15]（6、9、12、15；8、12）；q=3 [1,12]（3、6、9、12；4、8、12）；q=4 [4,16]（6、9、12、15；4、8、12、16）。\np=5：q=3 [1,15]（3 至 15 共 5 个；4、8、12）；q=4 [1,16]（5 个；4、8、12、16）；q=5 [4,20]（6、9、12、15、18；4、8、12、16、20）。\np=6：q=4 [1,18]（3 至 18 共 6 个；4、8、12、16）；q=5 [1,20]（6 个；4 至 20 共 5 个）。\n所以第 2 步留下的每个数对都能实现，其余数对不可能。\n第 4 步：p=0,1,…,6 时，可行的 q 的个数依次为 2、3、2、3、3、3、2。\n检验：2+3+2+3+3+3+2=18。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "polynomial",
      "substitution",
      "symmetry",
      "radical"
    ],
    "answer": "323",
    "version": {
      "ko": {
        "prompt": "f(x)=x⁴+ax³+bx²+cx+d (a, b, c, d는 −8 이상 8 이하의 정수)이고 f(2+√3)=f(2−√3)을 만족하는 다항식은 모두 몇 개인가?",
        "hint": "2±√3은 x²−4x+1=0의 근이므로 x²=4x−1을 이용해 f를 일차식으로 줄여 보시오.",
        "working": "1단계: 2±√3에서 x²=4x−1이므로 x³=15x−4, x⁴=56x−15이다.\n2단계: 따라서 f는 (56+15a+4b+c)x+(d−15−4a−b)와 같은 값을 가진다. 이를 Ax+B라 하면 f(2+√3)−f(2−√3)=2A√3이므로 조건은 A=0과 동치이다.\n3단계: A=0이면 c=−56−15a−4b이고 |c|≤8이어야 한다. a=−6: b=7,8(2개), a=−5: b=3~6(4개), a=−4: b=−1~3(5개), a=−3: b=−4~−1(4개), a=−2: b=−8~−5(4개)이고 그 밖의 a는 불가능하다.\n4단계: (a,b)는 2+4+5+4+4=19쌍이고 d는 −8~8의 17가지가 자유롭다. 따라서 19×17=323이다.\n확인: 예를 들어 (a,b,c)=(−4,3,−8)이면 c=−56+60−12=−8로 조건을 만족한다."
      },
      "en": {
        "prompt": "How many polynomials f(x) = x⁴ + ax³ + bx² + cx + d, with integers a, b, c, d each between −8 and 8 inclusive, satisfy f(2+√3) = f(2−√3)?",
        "hint": "2±√3 are roots of x² − 4x + 1 = 0, so use x² = 4x − 1 to reduce f to a linear expression.",
        "working": "Step 1: At x = 2±√3 we have x² = 4x − 1, so x³ = 15x − 4 and x⁴ = 56x − 15.\nStep 2: So f takes the same values as (56+15a+4b+c)x + (d − 15 − 4a − b) =: Ax + B. Then f(2+√3) − f(2−√3) = 2A√3, so the condition is equivalent to A = 0.\nStep 3: A = 0 means c = −56 − 15a − 4b with |c| ≤ 8. a=−6: b=7,8 (2); a=−5: b=3..6 (4); a=−4: b=−1..3 (5); a=−3: b=−4..−1 (4); a=−2: b=−8..−5 (4); no other a works.\nStep 4: That gives 2+4+5+4+4 = 19 pairs (a,b), and d is free with 17 values, so 19×17 = 323.\nCheck: e.g. (a,b) = (−4,3) gives c = −56+60−12 = −8, within range."
      },
      "zh-Hans": {
        "prompt": "设 f(x)=x⁴+ax³+bx²+cx+d，其中 a、b、c、d 都是介于 −8 和 8 之间（含端点）的整数。满足 f(2+√3)=f(2−√3) 的多项式共有多少个？",
        "hint": "2±√3 是 x²−4x+1=0 的根，利用 x²=4x−1 把 f 化为一次式。",
        "working": "第 1 步：在 x=2±√3 处有 x²=4x−1，所以 x³=15x−4，x⁴=56x−15。\n第 2 步：于是 f 的值与 (56+15a+4b+c)x+(d−15−4a−b) 相同，记作 Ax+B。则 f(2+√3)−f(2−√3)=2A√3，所以条件等价于 A=0。\n第 3 步：A=0 即 c=−56−15a−4b 且 |c|≤8。a=−6：b=7,8（2 个）；a=−5：b=3~6（4 个）；a=−4：b=−1~3（5 个）；a=−3：b=−4~−1（4 个）；a=−2：b=−8~−5（4 个）；其他 a 都不行。\n第 4 步：(a,b) 共 2+4+5+4+4=19 组，d 可取 17 个值，所以共 19×17=323 个。\n检验：例如 (a,b)=(−4,3)，则 c=−56+60−12=−8，在范围内。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "summation",
      "bounding-to-limit-cases",
      "pairing-and-grouping"
    ],
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "다람쥐의 굴에는 방이 13개 있고, 방에는 차례로 도토리가 1개, 2개, 3개, …, 13개 들어 있다. 오늘부터 매일 도토리 9개를 모아 서로 다른 9개의 방에 한 개씩 넣는다. 모든 방의 도토리 수가 같아지게 하려면 최소 며칠이 필요한가?",
        "hint": "마지막에 모든 방에 T개씩 있다고 하고 도토리 총수에 관한 식을 세운 뒤, 가장 적은 방이 하루에 한 개씩만 늘 수 있다는 조건을 쓰시오.",
        "working": "1단계: 처음 도토리 합은 1+2+…+13=91이다. d일 후 모든 방에 T개가 있다면 13T−91=9d이다.\n2단계: 이 식에서 13T≡91 (mod 9), 즉 4T≡1이므로 T≡7 (mod 9)이다.\n3단계: 1개가 들어 있던 방은 하루에 최대 1개씩 늘므로 d≥T−1이고, 13T−91≥9(T−1)에서 T≥21이다. T≡7 (mod 9)인 가장 작은 값은 T=25이고 d=(325−91)/9=26이다.\n4단계: T=25일 때 각 방에 필요한 도토리는 24, 23, …, 12개로 모두 26 이하이고 합은 234=9×26이다. 방별 필요량을 차례로 늘어놓고 26일에 순환하며 나누어 넣으면 같은 날 같은 방이 겹치지 않아 실제로 가능하다.\n확인: T가 더 작은 후보 16은 d=13<T−1=15이므로 불가능하다."
      },
      "en": {
        "prompt": "A squirrel's den has 13 chambers containing 1, 2, 3, …, 13 acorns respectively. Starting today, each day the squirrel gathers 9 more acorns and puts one in each of 9 different chambers. What is the minimum number of days needed for all chambers to contain the same number of acorns?",
        "hint": "Let the final common count be T, write an equation for the total number of acorns, and use the fact that the emptiest chamber can gain at most 1 per day.",
        "working": "Step 1: The initial total is 1+2+…+13 = 91. If after d days every chamber holds T, then 13T − 91 = 9d.\nStep 2: So 13T ≡ 91 (mod 9), i.e. 4T ≡ 1, giving T ≡ 7 (mod 9).\nStep 3: The chamber starting with 1 gains at most 1 per day, so d ≥ T−1, and 13T − 91 ≥ 9(T−1) gives T ≥ 21. The smallest T ≡ 7 (mod 9) with T ≥ 21 is T = 25, so d = (325 − 91)/9 = 26.\nStep 4: For T = 25 the needs are 24, 23, …, 12, all ≤ 26, totaling 234 = 9×26. List the needs chamber by chamber and deal them cyclically into 26 days; no chamber repeats on a day, so this is achievable.\nCheck: the smaller candidate T = 16 gives d = 13 < T−1 = 15, which is impossible."
      },
      "zh-Hans": {
        "prompt": "一只松鼠的洞穴里有 13 个储藏室，依次存放着 1、2、3、…、13 颗橡果。从今天起，它每天再采集 9 颗橡果，并分别放进 9 个不同的储藏室，每室一颗。要使所有储藏室里的橡果数相同，至少需要多少天？",
        "hint": "设最终每个储藏室都有 T 颗，列出橡果总数的方程，并利用橡果最少的储藏室每天最多增加 1 颗这一条件。",
        "working": "第 1 步：初始总数为 1+2+…+13=91。设 d 天后每个储藏室都有 T 颗，则 13T−91=9d。\n第 2 步：于是 13T≡91 (mod 9)，即 4T≡1，得 T≡7 (mod 9)。\n第 3 步：起初有 1 颗的储藏室每天最多增加 1 颗，所以 d≥T−1，由 13T−91≥9(T−1) 得 T≥21。满足 T≡7 (mod 9) 且 T≥21 的最小值是 T=25，此时 d=(325−91)/9=26。\n第 4 步：T=25 时各室需要的数量为 24、23、…、12，都不超过 26，总和 234=9×26。把各室需要的数量依次排成一列，再循环分配到 26 天里，同一天不会出现同一个储藏室两次，所以可以实现。\n检验：更小的候选 T=16 对应 d=13<T−1=15，不可能。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2026 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
