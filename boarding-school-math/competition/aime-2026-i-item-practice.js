// GFIELD-authored, item-specific practice linked to 2026 AIME I questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "distance-rate-and-time",
      "system-of-equations"
    ],
    "answer": "180",
    "version": {
      "ko": {
        "prompt": "일직선으로 놓인 배달 경로는 길이가 각각 a, b, c km인 세 구간으로 이루어져 있습니다. 배달 차량 A, B, C 세 대가 같은 방향으로 이 경로를 한 번씩 달리는데, 구간마다 속력이 다릅니다. 차량 A는 1, 2, 3구간을 각각 시속 40, 60, 80 km로 달려 전체 경로를 달리는 데 41/12시간이 걸립니다. 차량 B는 각각 시속 60, 80, 40 km로 달려 10/3시간이 걸립니다. 차량 C는 각각 시속 60, 40, 80 km로 달려 37/12시간이 걸립니다. 이때 a + b + c의 값(km)을 구하시오.",
        "hint": "(시간) = (거리) ÷ (속력)입니다. 구간별 시간을 모두 더하면 전체 시간이 되므로, 차량마다 a, b, c에 대한 식이 하나씩 나옵니다. 분수가 불편하면 세 식에 모두 240을 곱해 보세요. 40, 60, 80의 최소공배수가 240입니다.",
        "working": "1단계: 구간별 시간은 거리 ÷ 속력이므로, 세 차량의 전체 시간에서 다음 식을 얻습니다.\na/40 + b/60 + c/80 = 41/12\na/60 + b/80 + c/40 = 10/3\na/60 + b/40 + c/80 = 37/12\n\n2단계: 40, 60, 80의 최소공배수는 240이므로 세 식에 모두 240을 곱합니다.\n6a + 4b + 3c = 820 … (1)\n4a + 3b + 6c = 800 … (2)\n4a + 6b + 3c = 740 … (3)\n\n3단계: (3)에서 (1)을 빼면 c 항이 사라집니다.\n(4a + 6b + 3c) − (6a + 4b + 3c) = 740 − 820, 즉 −2a + 2b = −80이므로 a − b = 40, 곧 a = b + 40입니다.\n\n4단계: c를 없애기 위해 (1)×2 − (2)를 계산합니다.\n(12a + 8b + 6c) − (4a + 3b + 6c) = 1640 − 800, 즉 8a + 5b = 840입니다.\n여기에 a = b + 40을 대입하면 8b + 320 + 5b = 840이므로 13b = 520, b = 40이고 a = 80입니다.\n\n5단계: (1)에 대입하면 480 + 160 + 3c = 820이므로 3c = 180, c = 60입니다.\n\n6단계: 검산합니다.\n차량 A: 80/40 + 40/60 + 60/80 = 2 + 2/3 + 3/4 = 41/12 시간\n차량 B: 80/60 + 40/80 + 60/40 = 4/3 + 1/2 + 3/2 = 10/3 시간\n차량 C: 80/60 + 40/40 + 60/80 = 4/3 + 1 + 3/4 = 37/12 시간\n세 값이 모두 주어진 시간과 같습니다. 따라서 a + b + c = 80 + 40 + 60 = 180 km입니다."
      },
      "en": {
        "prompt": "A straight delivery route consists of three segments of lengths a, b, and c km. Three delivery vehicles A, B, and C each drive the route once in the same direction, but their speeds differ from segment to segment. Vehicle A drives segments 1, 2, 3 at 40, 60, 80 km/h respectively and takes 41/12 hours for the whole route. Vehicle B drives them at 60, 80, 40 km/h and takes 10/3 hours. Vehicle C drives them at 60, 40, 80 km/h and takes 37/12 hours. Find a + b + c (in km).",
        "hint": "Time = distance ÷ speed. Adding the times for the three segments gives each vehicle's total time, so every vehicle gives one equation in a, b, and c. To clear the fractions, multiply all three equations by 240, the least common multiple of 40, 60, and 80.",
        "working": "Step 1: Since time = distance ÷ speed, the three total times give\na/40 + b/60 + c/80 = 41/12\na/60 + b/80 + c/40 = 10/3\na/60 + b/40 + c/80 = 37/12\n\nStep 2: The least common multiple of 40, 60, and 80 is 240, so multiply each equation by 240:\n6a + 4b + 3c = 820 ... (1)\n4a + 3b + 6c = 800 ... (2)\n4a + 6b + 3c = 740 ... (3)\n\nStep 3: Subtracting (1) from (3) eliminates c:\n(4a + 6b + 3c) - (6a + 4b + 3c) = 740 - 820, so -2a + 2b = -80. Hence a - b = 40, i.e. a = b + 40.\n\nStep 4: To eliminate c again, compute 2*(1) - (2):\n(12a + 8b + 6c) - (4a + 3b + 6c) = 1640 - 800, so 8a + 5b = 840.\nSubstituting a = b + 40 gives 8b + 320 + 5b = 840, so 13b = 520, b = 40, and a = 80.\n\nStep 5: Substituting into (1): 480 + 160 + 3c = 820, so 3c = 180 and c = 60.\n\nStep 6: Check all three totals.\nVehicle A: 80/40 + 40/60 + 60/80 = 2 + 2/3 + 3/4 = 41/12 hours\nVehicle B: 80/60 + 40/80 + 60/40 = 4/3 + 1/2 + 3/2 = 10/3 hours\nVehicle C: 80/60 + 40/40 + 60/80 = 4/3 + 1 + 3/4 = 37/12 hours\nAll three match the given times. Therefore a + b + c = 80 + 40 + 60 = 180 km."
      },
      "zh-Hans": {
        "prompt": "一条笔直的配送路线由三段组成,长度分别为 a、b、c 千米。三辆配送车 A、B、C 沿同一方向各行驶这条路线一次,但每一段的速度不同。车 A 在第 1、2、3 段的速度分别为 40、60、80 千米/小时,跑完全程用时 41/12 小时。车 B 的速度分别为 60、80、40 千米/小时,用时 10/3 小时。车 C 的速度分别为 60、40、80 千米/小时,用时 37/12 小时。求 a + b + c 的值(单位:千米)。",
        "hint": "时间 = 路程 ÷ 速度。把三段所用的时间相加就是每辆车的总时间,所以每辆车都能列出一个关于 a、b、c 的方程。为了去掉分母,可以把三个方程都乘以 240,它是 40、60、80 的最小公倍数。",
        "working": "第 1 步:由时间 = 路程 ÷ 速度,根据三辆车的总用时列出方程:\na/40 + b/60 + c/80 = 41/12\na/60 + b/80 + c/40 = 10/3\na/60 + b/40 + c/80 = 37/12\n\n第 2 步:40、60、80 的最小公倍数是 240,三个方程两边都乘以 240:\n6a + 4b + 3c = 820 …… (1)\n4a + 3b + 6c = 800 …… (2)\n4a + 6b + 3c = 740 …… (3)\n\n第 3 步:用 (3) 减去 (1),c 被消去:\n(4a + 6b + 3c) − (6a + 4b + 3c) = 740 − 820,即 −2a + 2b = −80,所以 a − b = 40,即 a = b + 40。\n\n第 4 步:再消去 c,计算 (1)×2 − (2):\n(12a + 8b + 6c) − (4a + 3b + 6c) = 1640 − 800,即 8a + 5b = 840。\n把 a = b + 40 代入,得 8b + 320 + 5b = 840,所以 13b = 520,b = 40,a = 80。\n\n第 5 步:代入 (1):480 + 160 + 3c = 820,所以 3c = 180,c = 60。\n\n第 6 步:检验三辆车的总用时。\n车 A:80/40 + 40/60 + 60/80 = 2 + 2/3 + 3/4 = 41/12 小时\n车 B:80/60 + 40/80 + 60/40 = 4/3 + 1/2 + 3/2 = 10/3 小时\n车 C:80/60 + 40/40 + 60/80 = 4/3 + 1 + 3/4 = 37/12 小时\n三个结果都与题目所给时间一致。因此 a + b + c = 80 + 40 + 60 = 180 千米。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "palindrome",
      "digits",
      "partitions-and-compositions",
      "parity"
    ],
    "answer": "68",
    "version": {
      "ko": {
        "prompt": "각 자리 숫자가 모두 1, 2, 3 중 하나이고 각 자리 숫자의 합이 14인 10진법 양의 정수 회문수(앞에서 읽으나 뒤에서 읽으나 같은 수)의 개수를 구하시오. 예를 들어 232232는 조건을 만족한다.",
        "hint": "회문수는 앞쪽 절반(자릿수가 홀수이면 가운데 숫자 포함)으로 결정됩니다. 합이 14로 짝수이므로 자릿수가 홀수일 때 가운데 숫자의 홀짝이 정해집니다.",
        "working": "1단계: 회문수는 앞쪽 절반의 수열(길이 k)과, 자릿수가 홀수이면 가운데 숫자 m으로 결정된다.\n2단계: 자릿수가 2k(짝수)이면 앞쪽 절반의 합이 14÷2=7이다.\n3단계: 자릿수가 2k+1(홀수)이면 2S+m=14(S는 앞쪽 절반의 합)이다. 그러므로 m은 짝수여야 하고 m∈{1,2,3}에서 m=2, S=6이다.\n4단계: 각 자리가 1, 2, 3인 합 n의 순서 있는 분할(합성)의 수를 a_n이라 하면 a_n=a_{n−1}+a_{n−2}+a_{n−3}, a_0=1이므로 a_1,…,a_7은 1, 2, 4, 7, 13, 24, 44이다.\n5단계: 짝수 자릿수는 a_7=44개, 홀수 자릿수는 (m=2, S=6) a_6=24개이다. 앞쪽 절반이 비어 있는 경우는 없다. 합은 44+24=68이다.\n검산: a_3=4는 111, 12, 21, 3으로 직접 센 것과 같다. 답은 68."
      },
      "en": {
        "prompt": "Find the number of positive integer palindromes in base 10 whose digits are all 1, 2, or 3 and whose digits add up to 14. For example, 232232 has these properties. Recall that a palindrome reads the same from left to right as from right to left.",
        "hint": "A palindrome is determined by its left half, plus a middle digit when the length is odd. Since 14 is even, parity decides what the middle digit can be.",
        "working": "Step 1: A palindrome is determined by its left half (a sequence of length k) and, if the length is odd, a middle digit m.\nStep 2: If the length is 2k (even), the left half has digit sum 14/2=7.\nStep 3: If the length is 2k+1 (odd), then 2S+m=14 where S is the left-half sum. So m is even, and with m∈{1,2,3} we get m=2 and S=6.\nStep 4: Let a_n be the number of compositions of n into parts 1, 2, 3. Then a_n=a_{n−1}+a_{n−2}+a_{n−3} with a_0=1, so a_1,…,a_7 are 1, 2, 4, 7, 13, 24, 44.\nStep 5: Even length gives a_7=44 palindromes. Odd length (m=2, S=6) gives a_6=24. The left half is never empty. The total is 44+24=68.\nFinal check: a_3=4 matches the direct list 111, 12, 21, 3. Answer: 68."
      },
      "zh-Hans": {
        "prompt": "求满足下列条件的十进制正整数回文数的个数：每一位数字都是 1、2 或 3，且各位数字之和为 14。例如 232232 满足条件。（回文数是从左往右读与从右往左读相同的数。）",
        "hint": "回文数由它的左半部分（位数为奇数时再加上中间一位）决定。因为 14 是偶数，位数为奇数时中间一位的奇偶性会被确定。",
        "working": "第 1 步：回文数由左半部分（长度为 k 的数字序列）决定；若位数为奇数，再加上中间一位 m。\n第 2 步：若位数为 2k（偶数），左半部分数字之和为 14÷2=7。\n第 3 步：若位数为 2k+1（奇数），则 2S+m=14（S 为左半部分数字和）。因此 m 为偶数，在 m∈{1,2,3} 中只能 m=2，S=6。\n第 4 步：设 a_n 为把 n 写成若干个 1、2、3 之和（有序）的方法数，则 a_n=a_{n−1}+a_{n−2}+a_{n−3}，a_0=1，所以 a_1,…,a_7 依次为 1, 2, 4, 7, 13, 24, 44。\n第 5 步：偶数位给出 a_7=44 个；奇数位（m=2，S=6）给出 a_6=24 个。左半部分不会为空。总数为 44+24=68。\n检验：a_3=4 与直接列出 111、12、21、3 一致。答案：68。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "sphere",
      "3d-geometry",
      "circle-area",
      "difference-of-squares"
    ],
    "answer": "545",
    "version": {
      "ko": {
        "prompt": "반지름이 45인 수평한 원형 바닥 위에, 같은 중심 O를 갖는 반지름 45인 반구형 지붕(반지름 45인 구의 윗반쪽)이 덮여 있다. 반지름이 8이고 높이가 30인 속이 찬 원기둥 모양의 가는 기둥이 중심축이 O를 지나도록 바닥 위에 세워져 있다. 바닥 위의 점 P 중에서, 반지름이 12인 공을 P에서 바닥에 닿도록 놓았을 때 공이 지붕 안쪽에 완전히 들어가고 기둥과 겹치지 않는 점 P 전체의 집합을 T라 하자. T의 넓이가 kπ일 때 k를 구하시오.",
        "hint": "공의 중심은 P 바로 위 높이 12에 있습니다. OP=ρ로 놓고, 지붕 안에 들어가는 조건은 O에서 공의 중심까지의 거리가 45−12 이하라는 것, 기둥과 겹치지 않는 조건은 중심에서 기둥 축까지의 거리가 8+12 이상이라는 것으로 바꿔 보세요.",
        "working": "1단계: OP=ρ라 하면 공의 중심은 P 바로 위 높이 12에 있고, O에서 중심까지의 거리는 √(ρ²+144)이다.\n2단계: 공이 반지름 45인 지붕 안에 들어갈 조건은 이 거리가 45−12=33 이하인 것이다. ρ²+144≤1089에서 ρ²≤945이다(945=33²−12²=21·45).\n3단계: 기둥의 높이 30은 공의 높이 24보다 크므로, 공이 가장 넓은 높이(중심 높이)에서 기둥과 겹치지 않을 조건은 중심에서 축까지의 거리 ρ≥8+12=20, 즉 ρ²≥400이다.\n4단계: √945≈30.7<45이므로 이 영역은 모두 바닥 위에 있고, T는 400≤ρ²≤945인 고리 모양이다.\n5단계: 넓이는 π(945−400)=545π이므로 k=545이다.\n검산: 945−400=545이고 0≤545≤999이다. 답은 545."
      },
      "en": {
        "prompt": "A hemispherical dome (the upper half of a sphere of radius 45) covers a horizontal circular floor of radius 45, and the dome and floor have the same center O. A thin vertical post, a solid cylinder of radius 8 and height 30, stands on the floor with its axis through O. Let T be the set of points P on the floor such that a ball of radius 12 can be placed on the floor touching it at P, with the ball lying completely inside the dome and not overlapping the post. The area of T equals kπ. Find k.",
        "hint": "The ball's center is at height 12 directly above P. Let OP=ρ. Staying inside the dome means the distance from O to the center is at most 45−12. Missing the post means the center is at least 8+12 from the post's axis.",
        "working": "Step 1: Let OP=ρ. The ball's center is 12 above P, so its distance from O is √(ρ²+144).\nStep 2: The ball lies inside the dome of radius 45 exactly when this distance is at most 45−12=33. Then ρ²+144≤1089, so ρ²≤945 (note 945=33²−12²=21·45).\nStep 3: The post (height 30) is taller than the ball (height 24), so the ball is widest, at its center height, where the post is present. Avoiding the post requires ρ≥8+12=20, i.e. ρ²≥400.\nStep 4: Since √945≈30.7<45, the whole region lies on the floor. T is the annulus 400≤ρ²≤945.\nStep 5: Its area is π(945−400)=545π, so k=545.\nFinal check: 945−400=545, within 0 to 999. Answer: 545."
      },
      "zh-Hans": {
        "prompt": "一个半球形圆顶（半径为 45 的球的上半部分）覆盖在半径为 45 的水平圆形地面上，圆顶与地面有相同的圆心 O。一根细的竖直柱子是半径为 8、高为 30 的实心圆柱，立在地面上，其轴线经过 O。设 T 为地面上所有这样的点 P 的集合：把一个半径为 12 的球放在地面上并在 P 点与地面相切时，球完全位于圆顶内部，且不与柱子重叠。T 的面积等于 kπ，求 k。",
        "hint": "球心在 P 正上方高 12 处。设 OP=ρ。球在圆顶内等价于 O 到球心的距离不超过 45−12；球不碰柱子等价于球心到柱子轴线的距离不小于 8+12。",
        "working": "第 1 步：设 OP=ρ。球心在 P 正上方 12 处，所以 O 到球心的距离为 √(ρ²+144)。\n第 2 步：球在半径为 45 的圆顶内，当且仅当该距离不超过 45−12=33。于是 ρ²+144≤1089，即 ρ²≤945（945=33²−12²=21·45）。\n第 3 步：柱子高 30，比球的高度 24 更高，所以球在最宽处（球心所在高度）会碰到柱子。避开柱子需要 ρ≥8+12=20，即 ρ²≥400。\n第 4 步：因为 √945≈30.7<45，整个区域都在地面上。T 是圆环 400≤ρ²≤945。\n第 5 步：面积为 π(945−400)=545π，所以 k=545。\n检验：945−400=545，在 0 到 999 之间。答案：545。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "simons-favorite-factoring-trick",
      "complementary-counting",
      "prime"
    ],
    "answer": "56",
    "version": {
      "ko": {
        "prompt": "서로 다른 두 양의 정수 a, b에 대하여 N=ab+2a+2b로 나타낼 수 있는 100 이하의 정수 N의 개수를 구하시오.",
        "hint": "양변에 4를 더하면 N+4=(a+2)(b+2)로 인수분해됩니다. 그러면 N+4가 서로 다른 두 정수 x, y(둘 다 3 이상)의 곱으로 쓰일 조건을 따지면 됩니다.",
        "working": "1단계: N+4=(a+2)(b+2)이다. M=N+4, x=a+2, y=b+2라 하면 x, y는 서로 다른 3 이상의 정수이고 M=xy이다.\n2단계: a, b≥1이므로 M≥3·4=12이고 N≤100에서 M≤104이다. 따라서 12≤M≤104인 M 중에서 위 꼴로 쓸 수 있는 것의 개수를 센다. M이 가능하려면 3≤x<√M인 M의 약수 x가 있어야 한다.\n3단계: 여사건: 3 이상인 가장 작은 약수 d가 √M 이상이면 불가능하다. 이 경우는 M이 소수, M=2p(p는 홀수 소수), M=p²(p는 소수), M=16뿐이다.\n4단계: 12≤M≤104에서 소수는 13, 17, …, 103으로 22개이다. 2p는 p=7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47로 12개이다. p²는 25, 49로 2개이고, 16은 1개이다. 불가능한 M은 22+12+2+1=37개이다.\n5단계: 전체 M은 104−12+1=93개이므로 가능한 M은 93−37=56개이다. M과 N은 일대일 대응이다.\n검산: 12≤M≤30에서 가능한 M은 12, 15, 18, 20, 21, 24, 27, 28, 30의 9개로 직접 센 것과 같다. 답은 56."
      },
      "en": {
        "prompt": "Find the number of integers N with N ≤ 100 such that N = ab + 2a + 2b for some pair of distinct positive integers a and b.",
        "hint": "Adding 4 to both sides gives N+4=(a+2)(b+2). Then ask when N+4 can be written as a product of two distinct integers, both at least 3.",
        "working": "Step 1: N+4=(a+2)(b+2). Let M=N+4, x=a+2, y=b+2. Then x, y are distinct integers at least 3 with M=xy.\nStep 2: Since a, b≥1, M≥3·4=12, and N≤100 gives M≤104. So count M with 12≤M≤104 that can be written this way. M works exactly when it has a divisor x with 3≤x<√M.\nStep 3: Complement: M fails when its smallest divisor d≥3 satisfies d≥√M. This happens only for M prime, M=2p (p an odd prime), M=p² (p prime), and M=16.\nStep 4: In 12≤M≤104 there are 22 primes (13, 17, …, 103). The values 2p come from p=7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, which is 12. The squares p² are 25 and 49, which is 2, and 16 adds 1. So 22+12+2+1=37 values fail.\nStep 5: There are 104−12+1=93 values of M, so 93−37=56 work. M and N correspond one to one.\nFinal check: for 12≤M≤30 the working values are 12, 15, 18, 20, 21, 24, 27, 28, 30, which is 9, matching a direct count. Answer: 56."
      },
      "zh-Hans": {
        "prompt": "求满足以下条件的整数 N 的个数：N ≤ 100，且存在两个不相等的正整数 a、b 使得 N = ab + 2a + 2b。",
        "hint": "两边加 4 得 N+4=(a+2)(b+2)。接着考虑 N+4 何时能写成两个不相等且都不小于 3 的整数之积。",
        "working": "第 1 步：N+4=(a+2)(b+2)。令 M=N+4，x=a+2，y=b+2，则 x、y 是不相等且不小于 3 的整数，M=xy。\n第 2 步：因为 a、b≥1，所以 M≥3·4=12；由 N≤100 得 M≤104。因此要统计 12≤M≤104 中能这样表示的 M 的个数。M 可行当且仅当它有约数 x 满足 3≤x<√M。\n第 3 步：用补集：当 M 的不小于 3 的最小约数 d 满足 d≥√M 时不可行。这只发生在 M 为素数、M=2p（p 为奇素数）、M=p²（p 为素数）以及 M=16 的情形。\n第 4 步：在 12≤M≤104 中，素数有 22 个（13, 17, …, 103）；2p 对应 p=7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47，共 12 个；p² 有 25 和 49，共 2 个；再加上 16 这 1 个。不可行的共 22+12+2+1=37 个。\n第 5 步：M 共有 104−12+1=93 个，所以可行的有 93−37=56 个。M 与 N 一一对应。\n检验：在 12≤M≤30 中可行的 M 为 12, 15, 18, 20, 21, 24, 27, 28, 30，共 9 个，与直接数的结果一致。答案：56。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "complex-number",
      "transformation",
      "trigonometry"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "평면 위의 두 점 A, B가 AB=1을 만족한다. 점 A를 점 B를 중심으로 반시계 방향으로 예각 θ만큼 회전시킨 점을 A₁이라 하자. 다음으로 점 B를 점 A₁을 중심으로 시계 방향으로 θ만큼 회전시킨 점을 B₁이라 하자. 마지막으로 점 A₁을 점 B₁을 중심으로 반시계 방향으로 2θ만큼 회전시킨 점을 A₂라 하자. AA₂=30/11일 때, cosθ를 서로소인 양의 정수 m, n에 대하여 m/n으로 나타낼 수 있다. m+n의 값을 구하시오.",
        "hint": "B를 0, A를 1로 놓고 각 회전을 e^{iθ}의 곱셈으로 적어 보세요. 점 P를 점 Q 중심으로 각 φ만큼 반시계 방향으로 돌린 점은 Q+e^{iφ}(P−Q)입니다.",
        "working": "1단계: B=0, A=1로 놓고 ω=cosθ+i sinθ, c=cosθ라 한다. 회전 중심 Q, 각 φ(반시계)에 대해 P는 Q+e^{iφ}(P−Q)로 간다.\n2단계: A₁=ω이다. B₁=A₁+ω̄(0−A₁)=ω−1이다. A₂=B₁+ω²(A₁−B₁)=ω−1+ω²·1=ω²+ω−1이다.\n3단계: AA₂=|ω²+ω−2|이다. 실수부는 cos2θ+c−2=(2c+3)(c−1), 허수부는 sin2θ+sinθ=sinθ(2c+1)이다.\n4단계: 제곱하면 (1−c)²(2c+3)²+(1−c²)(2c+1)²=(1−c)[(1−c)(2c+3)²+(1+c)(2c+1)²]=(1−c)(8c+10)이다.\n5단계: (1−c)(8c+10)=900/121에서 484c²+121c−155=0이다. 판별식은 121²+4·484·155=314721=561²이므로 c=(−121+561)/968=5/11이다(다른 근은 음수라 예각이 아니다). 따라서 m+n=5+11=16이다.\n검산: c=5/11이면 (6/11)(150/11)=900/121이다. 답은 16."
      },
      "en": {
        "prompt": "Points A and B in a plane satisfy AB = 1. Point A is rotated counterclockwise about B through an acute angle θ to point A₁. Then B is rotated clockwise about A₁ through angle θ to point B₁. Then A₁ is rotated counterclockwise about B₁ through angle 2θ to point A₂. Suppose AA₂ = 30/11. The value of cosθ can be written as m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Put B at 0 and A at 1, and write each rotation as multiplication by e^{iθ}. Rotating P counterclockwise about Q through φ sends it to Q+e^{iφ}(P−Q).",
        "working": "Step 1: Take B=0, A=1, ω=cosθ+i sinθ, c=cosθ. Rotating P about Q counterclockwise by φ sends P to Q+e^{iφ}(P−Q).\nStep 2: A₁=ω. B₁=A₁+ω̄(0−A₁)=ω−1. A₂=B₁+ω²(A₁−B₁)=ω−1+ω²·1=ω²+ω−1.\nStep 3: AA₂=|ω²+ω−2|. The real part is cos2θ+c−2=(2c+3)(c−1), and the imaginary part is sin2θ+sinθ=sinθ(2c+1).\nStep 4: Squaring: (1−c)²(2c+3)²+(1−c²)(2c+1)²=(1−c)[(1−c)(2c+3)²+(1+c)(2c+1)²]=(1−c)(8c+10).\nStep 5: Setting (1−c)(8c+10)=900/121 gives 484c²+121c−155=0. The discriminant is 121²+4·484·155=314721=561², so c=(−121+561)/968=5/11 (the other root is negative, so not acute). Hence m+n=5+11=16.\nFinal check: with c=5/11, (6/11)(150/11)=900/121. Answer: 16."
      },
      "zh-Hans": {
        "prompt": "平面上的点 A、B 满足 AB = 1。把点 A 绕点 B 逆时针旋转锐角 θ，得到点 A₁。再把点 B 绕点 A₁ 顺时针旋转角 θ，得到点 B₁。最后把点 A₁ 绕点 B₁ 逆时针旋转角 2θ，得到点 A₂。已知 AA₂ = 30/11。cosθ 可以写成 m/n，其中 m、n 为互素的正整数。求 m + n。",
        "hint": "令 B 为 0，A 为 1，把每次旋转写成乘以 e^{iθ}。点 P 绕点 Q 逆时针旋转 φ 后变为 Q+e^{iφ}(P−Q)。",
        "working": "第 1 步：取 B=0，A=1，ω=cosθ+i sinθ，c=cosθ。点 P 绕 Q 逆时针旋转 φ 后变为 Q+e^{iφ}(P−Q)。\n第 2 步：A₁=ω。B₁=A₁+ω̄(0−A₁)=ω−1。A₂=B₁+ω²(A₁−B₁)=ω−1+ω²·1=ω²+ω−1。\n第 3 步：AA₂=|ω²+ω−2|。实部为 cos2θ+c−2=(2c+3)(c−1)，虚部为 sin2θ+sinθ=sinθ(2c+1)。\n第 4 步：平方得 (1−c)²(2c+3)²+(1−c²)(2c+1)²=(1−c)[(1−c)(2c+3)²+(1+c)(2c+1)²]=(1−c)(8c+10)。\n第 5 步：令 (1−c)(8c+10)=900/121，得 484c²+121c−155=0。判别式为 121²+4·484·155=314721=561²，所以 c=(−121+561)/968=5/11（另一根为负，不是锐角）。因此 m+n=5+11=16。\n检验：c=5/11 时，(6/11)(150/11)=900/121。答案：16。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "logarithm",
      "quadratic",
      "vietas-formulas",
      "factor-counting"
    ],
    "answer": "512",
    "version": {
      "ko": {
        "prompt": "방정식 log_30(x) + log_x(30^12) = 7 을 만족하는 모든 양의 실수 x의 곱을 P라 하자. P의 양의 약수의 개수를 구하시오.",
        "hint": "t = log_30(x) 로 놓고, 밑 변환 공식으로 log_x(30^12) 도 t에 대한 식으로 바꿔 보세요. 밑이 x이므로 x가 가질 수 없는 값이 무엇인지도 먼저 확인하세요.",
        "working": "1단계 (정의역): 로그 log_x 의 밑 x는 양수이고 1이 아니어야 하므로 x > 0, x ≠ 1 입니다. x = 1 은 log_x 가 정의되지 않아 해가 될 수 없습니다. t = log_30(x) 로 놓으면 x ≠ 1 은 t ≠ 0 과 같은 조건입니다.\n2단계 (밑 변환): log_x(30^12) = 12·log_x(30) = 12 / log_30(x) = 12/t 입니다. 따라서 방정식은 t + 12/t = 7 이 됩니다.\n3단계 (이차방정식): t ≠ 0 이므로 양변에 t를 곱해도 동치이고, t² − 7t + 12 = 0 을 얻습니다. 근과 계수의 관계에 의해 두 근의 합은 7, 곱은 12 이며, 인수분해하면 (t − 3)(t − 4) = 0 이므로 t = 3 또는 t = 4 입니다.\n4단계 (조건 확인): 두 값 모두 t ≠ 0 이므로 사용할 수 있고, 이것이 방정식의 모든 해입니다. x = 30^t 이므로 x = 30^3 또는 x = 30^4 이며, 둘 다 양수이고 1이 아닙니다.\n5단계 (곱): P = 30^3 · 30^4 = 30^7 = 2^7 · 3^7 · 5^7 입니다. 지수의 합이 t의 합 7과 같다는 점으로도 확인됩니다.\n6단계 (약수의 개수): (7+1)(7+1)(7+1) = 8^3 = 512 입니다. 답은 512."
      },
      "en": {
        "prompt": "Let P be the product of all positive real numbers x satisfying log_30(x) + log_x(30^12) = 7. Find the number of positive integer divisors of P.",
        "hint": "Let t = log_30(x), and use the change-of-base formula to rewrite log_x(30^12) in terms of t. Since x is the base of a logarithm, first decide which values of x are not allowed.",
        "working": "Step 1 (domain): The base of log_x must be positive and not equal to 1, so x > 0 and x ≠ 1. The value x = 1 cannot be a solution because log_x is undefined there. With t = log_30(x), the condition x ≠ 1 is the same as t ≠ 0.\nStep 2 (change of base): log_x(30^12) = 12·log_x(30) = 12 / log_30(x) = 12/t. The equation becomes t + 12/t = 7.\nStep 3 (quadratic): Since t ≠ 0, multiplying both sides by t is reversible, giving t² − 7t + 12 = 0. By Vieta's formulas the roots have sum 7 and product 12, and factoring gives (t − 3)(t − 4) = 0, so t = 3 or t = 4.\nStep 4 (admissibility): Both values satisfy t ≠ 0, so both are valid, and they are all the solutions. Because x = 30^t, we get x = 30^3 or x = 30^4, both positive and different from 1.\nStep 5 (product): P = 30^3 · 30^4 = 30^7 = 2^7 · 3^7 · 5^7. The exponent 7 is also the sum of the two t-values.\nStep 6 (divisor count): The number of positive divisors is (7+1)(7+1)(7+1) = 8^3 = 512. The answer is 512."
      },
      "zh-Hans": {
        "prompt": "设 P 为满足 log_30(x) + log_x(30^12) = 7 的所有正实数 x 的乘积。求 P 的正因数的个数。",
        "hint": "令 t = log_30(x),并用换底公式把 log_x(30^12) 也写成关于 t 的式子。由于 x 是对数的底数,请先想一想 x 不能取哪些值。",
        "working": "第 1 步(定义域):对数 log_x 的底数必须为正且不等于 1,所以 x > 0 且 x ≠ 1。x = 1 时 log_x 没有意义,因此不可能是解。令 t = log_30(x),则 x ≠ 1 等价于 t ≠ 0。\n第 2 步(换底):log_x(30^12) = 12·log_x(30) = 12 / log_30(x) = 12/t,所以方程化为 t + 12/t = 7。\n第 3 步(二次方程):因为 t ≠ 0,两边同乘 t 是可逆的变形,得到 t² − 7t + 12 = 0。由韦达定理,两根之和为 7,两根之积为 12;因式分解得 (t − 3)(t − 4) = 0,所以 t = 3 或 t = 4。\n第 4 步(检验):两个值都满足 t ≠ 0,因此都是有效的,并且它们就是方程的全部解。由 x = 30^t,得 x = 30^3 或 x = 30^4,二者都为正数且不等于 1。\n第 5 步(求积):P = 30^3 · 30^4 = 30^7 = 2^7 · 3^7 · 5^7。指数 7 恰好等于两个 t 值之和。\n第 6 步(因数个数):正因数的个数为 (7+1)(7+1)(7+1) = 8^3 = 512。答案是 512。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "permutations",
      "complementary-counting",
      "casework"
    ],
    "answer": "816",
    "version": {
      "ko": {
        "prompt": "집합 {1, 2, 3, 4, 5, 6, 7}에서 자기 자신으로 가는 일대일대응 π 중에서, 모든 a에 대해 π를 네 번 거듭 적용한 값 π(π(π(π(a))))가 a와 같고 π(1) ≠ 1인 것의 개수를 구하시오.",
        "hint": "π⁴ = 항등함수이면 모든 순환(사이클)의 길이가 4의 약수(1, 2, 4)이다. 조건 π(1) ≠ 1은 1이 속한 순환의 길이가 2 또는 4라는 뜻이니, 이 두 경우로 나누어 세어 보시오.",
        "working": "1단계: π⁴ = 항등함수이면 π의 순환 길이는 모두 1, 2, 4 중 하나이다. n개 원소에서 이런 순열의 수를 a_n이라 하면 a_0 = 1, a_1 = 1, a_2 = 2, a_3 = 4이고, 점화식 a_n = a_(n−1) + (n−1)a_(n−2) + (n−1)(n−2)(n−3)a_(n−4)로 a_4 = 16, a_5 = 56을 얻는다.\n2단계: π(1) ≠ 1이므로 1은 길이 2 또는 4인 순환에 속한다.\n3단계: 1이 길이 2인 순환에 속하는 경우, 짝 원소를 6가지로 고르고 나머지 5개 원소는 a_5 = 56가지이므로 6·56 = 336이다.\n4단계: 1이 길이 4인 순환에 속하는 경우, 나머지 세 원소를 C(6,3) = 20가지로 고르고 이 4개를 순환으로 배열하는 방법은 3! = 6가지이다. 남은 3개 원소는 a_3 = 4가지이므로 20·6·4 = 480이다.\n5단계: 합은 336 + 480 = 816이다.\n최종 확인: 여사건으로도 확인된다. 전체 a_7 = 1072이고 1이 고정점인 경우는 a_6 = 256이므로 1072 − 256 = 816이다."
      },
      "en": {
        "prompt": "Find the number of bijections π from the set {1, 2, 3, 4, 5, 6, 7} to itself such that applying π four times returns every element to itself, that is, π(π(π(π(a)))) = a for every a, and π(1) ≠ 1.",
        "hint": "If π⁴ is the identity, every cycle of π has length dividing 4, so the lengths are 1, 2, or 4. The condition π(1) ≠ 1 means 1 lies in a cycle of length 2 or 4, so split into those two cases.",
        "working": "Step 1: π⁴ = identity exactly when every cycle has length 1, 2, or 4. Let a_n be the number of such permutations of n elements. Then a_0 = 1, a_1 = 1, a_2 = 2, a_3 = 4, and the recurrence a_n = a_(n−1) + (n−1)a_(n−2) + (n−1)(n−2)(n−3)a_(n−4) gives a_4 = 16 and a_5 = 56.\nStep 2: Since π(1) ≠ 1, the element 1 lies in a cycle of length 2 or 4.\nStep 3: If 1 is in a 2-cycle, pick its partner in 6 ways. The other 5 elements can be arranged in a_5 = 56 ways, giving 6·56 = 336.\nStep 4: If 1 is in a 4-cycle, choose the other 3 members in C(6,3) = 20 ways and arrange the 4 elements into a cycle in 3! = 6 ways. The remaining 3 elements can be arranged in a_3 = 4 ways, giving 20·6·4 = 480.\nStep 5: The total is 336 + 480 = 816.\nFinal check: by complementary counting, the total is a_7 = 1072 and the number fixing 1 is a_6 = 256, so 1072 − 256 = 816."
      },
      "zh-Hans": {
        "prompt": "求集合 {1, 2, 3, 4, 5, 6, 7} 到自身的一一对应 π 的个数,使得对每个 a 都有 π(π(π(π(a)))) = a(即连续作用 π 四次后每个元素都回到自身),并且 π(1) ≠ 1。",
        "hint": "若 π⁴ 是恒等映射,则 π 的每个循环(轮换)的长度都整除 4,即为 1、2 或 4。条件 π(1) ≠ 1 表示 1 所在循环的长度是 2 或 4,据此分两种情况计数。",
        "working": "步骤 1:π⁴ 为恒等映射当且仅当每个循环的长度都是 1、2 或 4。设 n 个元素上这样的排列数为 a_n,则 a_0 = 1,a_1 = 1,a_2 = 2,a_3 = 4,由递推式 a_n = a_(n−1) + (n−1)a_(n−2) + (n−1)(n−2)(n−3)a_(n−4) 得 a_4 = 16,a_5 = 56。\n步骤 2:因为 π(1) ≠ 1,所以 1 在长度为 2 或 4 的循环中。\n步骤 3:若 1 在长度为 2 的循环中,搭档有 6 种选法,其余 5 个元素有 a_5 = 56 种,共 6·56 = 336。\n步骤 4:若 1 在长度为 4 的循环中,先从其余 6 个元素中选 3 个,有 C(6,3) = 20 种,这 4 个元素排成循环有 3! = 6 种;剩下 3 个元素有 a_3 = 4 种,共 20·6·4 = 480。\n步骤 5:总数为 336 + 480 = 816。\n最后检验:用补集计数验证,总数 a_7 = 1072,固定 1 的有 a_6 = 256,所以 1072 − 256 = 816。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "modular-arithmetic",
      "prime-factorization",
      "parity",
      "casework"
    ],
    "answer": "560",
    "version": {
      "ko": {
        "prompt": "M = 2^6 · 3^5 · 5^7 · 7^8 · 11^9 · 13^6 · 17^5라 하자. M의 양의 약수 중 12로 나눈 나머지가 7인 것의 개수를 N이라 할 때, N을 1000으로 나눈 나머지를 구하시오.",
        "hint": "나머지 7은 12와 서로소이므로 약수에는 2와 3이 들어갈 수 없다. 나머지 소인수에 대해서는 13 ≡ 1, 17 ≡ 5, 5² ≡ 7² ≡ 11² ≡ 1 (mod 12)임을 이용해 지수의 홀짝만 따져 보시오.",
        "working": "1단계: 약수 d = 2^a·3^b·5^c·7^e·11^f·13^g·17^h로 쓴다. d ≡ 7 (mod 12)이면 d는 홀수이고 3의 배수가 아니므로 a = b = 0이다.\n2단계: mod 12에서 13 ≡ 1, 17 ≡ 5, 5² ≡ 7² ≡ 11² ≡ 1이므로 d ≡ 5^(c+h)·7^e·11^f이고, 값은 지수의 홀짝에만 달려 있다. 12와 서로소인 나머지 {1, 5, 7, 11}에서 5·7 ≡ 11, 5·11 ≡ 7, 7·11 ≡ 5이다.\n3단계: 5 = (1,0), 7 = (0,1), 11 = (1,1)로 두면 5^(c+h)·7^e·11^f의 홀짝 벡터는 (c+h+f, e+f) mod 2이다. 나머지 7이 되려면 c+h+f가 짝수이고 e+f가 홀수여야 한다.\n4단계: 지수의 범위별 짝수·홀수 개수는 c ∈ 0..7이 4·4, e ∈ 0..8이 5·4, f ∈ 0..9가 5·5, h ∈ 0..5가 3·3이고, g는 0..6의 7가지가 자유롭다.\n5단계: f가 짝수이면 e는 홀수(4가지)이고 c+h가 짝수인 (c,h)는 4·3 + 4·3 = 24가지이므로 5·4·24 = 480이다. f가 홀수이면 e는 짝수(5가지)이고 c+h가 홀수인 (c,h)는 4·3 + 4·3 = 24가지이므로 5·5·24 = 600이다.\n6단계: N = (480 + 600)·7 = 7560이므로 N을 1000으로 나눈 나머지는 560이다.\n최종 확인: 곱셈표 5·11 = 55 = 48 + 7이 맞고, 답 560은 0 이상 999 이하이다."
      },
      "en": {
        "prompt": "Let M = 2^6 · 3^5 · 5^7 · 7^8 · 11^9 · 13^6 · 17^5. Let N be the number of positive divisors of M that leave remainder 7 when divided by 12. Find the remainder when N is divided by 1000.",
        "hint": "Remainder 7 is coprime to 12, so a valid divisor cannot contain 2 or 3. For the other primes use 13 ≡ 1, 17 ≡ 5, and 5² ≡ 7² ≡ 11² ≡ 1 (mod 12), so only the parities of the exponents matter.",
        "working": "Step 1: Write a divisor as d = 2^a·3^b·5^c·7^e·11^f·13^g·17^h. If d ≡ 7 (mod 12), then d is odd and not a multiple of 3, so a = b = 0.\nStep 2: Modulo 12, 13 ≡ 1, 17 ≡ 5, and 5² ≡ 7² ≡ 11² ≡ 1, so d ≡ 5^(c+h)·7^e·11^f, which depends only on exponent parities. Among the units {1, 5, 7, 11} mod 12 we have 5·7 ≡ 11, 5·11 ≡ 7, and 7·11 ≡ 5.\nStep 3: Encode 5 = (1,0), 7 = (0,1), 11 = (1,1). The parity vector of 5^(c+h)·7^e·11^f is (c+h+f, e+f) mod 2. For remainder 7 we need c+h+f even and e+f odd.\nStep 4: Exponent ranges give these (even, odd) counts: c ∈ 0..7 gives 4, 4; e ∈ 0..8 gives 5, 4; f ∈ 0..9 gives 5, 5; h ∈ 0..5 gives 3, 3. The exponent g ∈ 0..6 is free with 7 choices.\nStep 5: If f is even, e must be odd (4 ways) and c+h even in 4·3 + 4·3 = 24 ways, giving 5·4·24 = 480. If f is odd, e must be even (5 ways) and c+h odd in 4·3 + 4·3 = 24 ways, giving 5·5·24 = 600.\nStep 6: N = (480 + 600)·7 = 7560, so the remainder mod 1000 is 560.\nFinal check: 5·11 = 55 = 48 + 7 confirms the multiplication table, and 560 lies in 0..999."
      },
      "zh-Hans": {
        "prompt": "设 M = 2^6 · 3^5 · 5^7 · 7^8 · 11^9 · 13^6 · 17^5。设 N 为 M 的正约数中被 12 除余 7 的个数。求 N 除以 1000 的余数。",
        "hint": "余数 7 与 12 互素,所以这样的约数不能含有因子 2 和 3。对其余素数,利用 13 ≡ 1、17 ≡ 5、5² ≡ 7² ≡ 11² ≡ 1(mod 12),只需考虑各指数的奇偶性。",
        "working": "步骤 1:把约数写成 d = 2^a·3^b·5^c·7^e·11^f·13^g·17^h。若 d ≡ 7(mod 12),则 d 为奇数且不是 3 的倍数,所以 a = b = 0。\n步骤 2:模 12 时,13 ≡ 1,17 ≡ 5,5² ≡ 7² ≡ 11² ≡ 1,故 d ≡ 5^(c+h)·7^e·11^f,结果只取决于指数的奇偶。在与 12 互素的余数 {1, 5, 7, 11} 中,5·7 ≡ 11,5·11 ≡ 7,7·11 ≡ 5。\n步骤 3:记 5 = (1,0),7 = (0,1),11 = (1,1),则 5^(c+h)·7^e·11^f 的奇偶向量为 (c+h+f, e+f) mod 2。余数为 7 需要 c+h+f 为偶数且 e+f 为奇数。\n步骤 4:各指数范围内(偶数个数,奇数个数)分别为:c ∈ 0..7 为 4、4;e ∈ 0..8 为 5、4;f ∈ 0..9 为 5、5;h ∈ 0..5 为 3、3;g ∈ 0..6 不受限制,有 7 种选择。\n步骤 5:若 f 为偶数,则 e 为奇数(4 种),c+h 为偶数的 (c,h) 有 4·3 + 4·3 = 24 种,得 5·4·24 = 480。若 f 为奇数,则 e 为偶数(5 种),c+h 为奇数的 (c,h) 有 4·3 + 4·3 = 24 种,得 5·5·24 = 600。\n步骤 6:N = (480 + 600)·7 = 7560,所以除以 1000 的余数为 560。\n最后检验:5·11 = 55 = 48 + 7,乘法表无误,560 在 0 到 999 之间。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "conditional-probability",
      "independent-events",
      "casework"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "일렬로 놓인 빈 칸 5개와 1부터 5까지 번호가 적힌 토큰 5개가 있다. 토큰을 1번부터 5번까지 차례로 하나씩, 각 토큰마다 5개의 칸 중 하나를 같은 확률로 독립적으로 골라 올려놓는다. 이미 토큰이 있는 칸에 놓으면 새 토큰이 이전 토큰을 덮는다. 짝수 번호 토큰이 모두 보이는 사건이 일어났을 때, 비어 있는 칸이 정확히 2개일 조건부확률을 p라 하자. p = m/n (m, n은 서로소인 양의 정수)일 때 m + n을 구하시오.",
        "hint": "k번 토큰이 놓인 칸을 x_k라 하자. 2번 토큰이 보인다는 것은 x_3, x_4, x_5가 모두 x_2와 다르다는 뜻이고, 4번 토큰이 보인다는 것은 x_5 ≠ x_4라는 뜻이다. 비어 있는 칸이 정확히 2개이면 x_1, ..., x_5에 서로 다른 값이 정확히 3개 나온다.",
        "working": "1단계: x_k를 k번 토큰이 놓인 칸이라 하면 전체 경우의 수는 5^5이고 모두 같은 확률이다. 짝수 번호 토큰이 모두 보이는 사건 E는 x_3, x_4, x_5가 모두 x_2와 다르고 x_5 ≠ x_4인 사건이다.\n2단계: |E|를 센다. x_1은 5가지, x_2는 5가지이다. x_3은 x_2를 제외한 4가지, x_4도 4가지, x_5는 x_2와 x_4를 제외한 3가지이므로 |E| = 5·5·4·4·3 = 1200이다.\n3단계: 비어 있는 칸이 정확히 2개인 사건 F는 x_1, ..., x_5에 서로 다른 값이 정확히 3개 나오는 사건이다. 즉 위치 1~5를 같은 값끼리 묶어 3개 덩어리로 나누고 서로 다른 칸을 배정하는 것이다.\n4단계: E의 조건에 따라 2는 3, 4, 5와 같은 덩어리가 될 수 없고 4와 5도 서로 다른 덩어리여야 한다. 2가 홀로인 경우, 나머지 {1,3,4,5}를 4와 5가 갈라지도록 두 덩어리로 나누는 방법은 1과 3이 각각 4쪽 또는 5쪽을 고르는 2·2 = 4가지이다. 2가 1과 묶이는 경우, {3,4,5}를 4와 5가 갈라지도록 나누는 방법은 3이 4쪽 또는 5쪽을 고르는 2가지이다. 따라서 가능한 분할은 6가지이다.\n5단계: 각 분할에 서로 다른 칸 3개를 배정하는 방법은 5·4·3 = 60가지이므로 |E ∩ F| = 6·60 = 360이다.\n6단계: p = 360/1200 = 3/10이므로 m + n = 13이다.\n최종 확인: 3과 10은 서로소이고 13은 0 이상 999 이하이다."
      },
      "en": {
        "prompt": "A row of five empty slots and five tokens numbered 1 through 5 are given. Tokens are placed one at a time in the order 1, 2, 3, 4, 5, each into a slot chosen uniformly at random from the five slots, independently of the others. If a token is placed in a slot that already holds a token, the new token covers the old one. Let p be the conditional probability that exactly two slots are left empty, given that all the even-numbered tokens are visible. Then p = m/n for relatively prime positive integers m and n. Find m + n.",
        "hint": "Let x_k be the slot chosen for token k. Token 2 is visible exactly when x_3, x_4, x_5 all differ from x_2, and token 4 is visible exactly when x_5 ≠ x_4. Exactly two empty slots means the values x_1, ..., x_5 take exactly three distinct values.",
        "working": "Step 1: Let x_k be the slot chosen for token k. There are 5^5 equally likely outcomes. Let E be the event that tokens 2 and 4 are both visible: x_3, x_4, x_5 are all different from x_2, and x_5 ≠ x_4.\nStep 2: Count E. There are 5 choices for x_1 and 5 for x_2. Then x_3 has 4 choices (not x_2), x_4 has 4 choices, and x_5 has 3 choices (not x_2 or x_4), so |E| = 5·5·4·4·3 = 1200.\nStep 3: Let F be the event that exactly two slots are empty, meaning x_1, ..., x_5 take exactly three distinct values. Equivalently, positions 1 to 5 are grouped into 3 blocks of equal values and the blocks get distinct slots.\nStep 4: Under E, position 2 cannot share a block with 3, 4, or 5, and 4 and 5 must be in different blocks. If 2 is alone, split {1,3,4,5} into two blocks with 4 and 5 apart: each of 1 and 3 joins 4's or 5's block, giving 2·2 = 4 partitions. If 2 is with 1, split {3,4,5} into two blocks with 4 and 5 apart: 3 joins one of them, giving 2 partitions. That is 6 partitions in all.\nStep 5: Each partition gets distinct slots in 5·4·3 = 60 ways, so |E ∩ F| = 6·60 = 360.\nStep 6: p = 360/1200 = 3/10, so m + n = 13.\nFinal check: 3 and 10 are coprime, and 13 lies in 0..999."
      },
      "zh-Hans": {
        "prompt": "有一排 5 个空格和编号为 1 到 5 的 5 个标记。按 1、2、3、4、5 的顺序逐个放置标记,每个标记都等可能且相互独立地放入 5 个空格中的某一个。若放入的空格里已有标记,则新标记盖住旧标记。设 p 为在“所有偶数编号的标记都可见”的条件下,恰有 2 个空格是空的条件概率。已知 p = m/n,其中 m、n 为互素的正整数,求 m + n。",
        "hint": "设 x_k 为第 k 个标记所放的空格。标记 2 可见当且仅当 x_3、x_4、x_5 都不等于 x_2;标记 4 可见当且仅当 x_5 ≠ x_4。恰有 2 个空格为空,意味着 x_1, ..., x_5 恰好取到 3 个不同的值。",
        "working": "步骤 1:设 x_k 为第 k 个标记所放的空格,共有 5^5 种等可能的结果。设 E 为标记 2 和 4 都可见的事件:x_3、x_4、x_5 都不等于 x_2,且 x_5 ≠ x_4。\n步骤 2:计算 |E|。x_1 有 5 种,x_2 有 5 种;x_3 有 4 种(不能等于 x_2),x_4 有 4 种,x_5 有 3 种(不能等于 x_2 和 x_4),所以 |E| = 5·5·4·4·3 = 1200。\n步骤 3:设 F 为恰有 2 个空格为空的事件,即 x_1, ..., x_5 恰取 3 个不同的值。等价于把位置 1 到 5 按相同的值分成 3 块,再给各块分配互不相同的空格。\n步骤 4:在 E 之下,位置 2 不能与 3、4、5 同块,且 4 与 5 必须不同块。若 2 单独成块,把 {1,3,4,5} 分成两块并让 4、5 分开:1 和 3 各自加入 4 所在块或 5 所在块,共 2·2 = 4 种。若 2 与 1 同块,把 {3,4,5} 分成两块并让 4、5 分开:3 加入其中一块,共 2 种。因此一共有 6 种分块方式。\n步骤 5:每种分块方式分配互不相同的空格有 5·4·3 = 60 种,所以 |E ∩ F| = 6·60 = 360。\n步骤 6:p = 360/1200 = 3/10,所以 m + n = 13。\n最后检验:3 与 10 互素,13 在 0 到 999 之间。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "coordinate-geometry",
      "transformation",
      "shoelace-formula",
      "circumcircle-circumcenter-and-circumradius"
    ],
    "answer": "248",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 삼각형 ABC의 꼭짓점이 A(6, 8), B(−8, −6), C(10, 0)이다. 삼각형 ABC를 외심을 중심으로 반시계 방향으로 90°만큼 회전시킨 삼각형을 A'B'C'이라 하자(A, B, C가 각각 A', B', C'으로 옮겨진다). 여섯 점 A, B, C, A', B', C'을 꼭짓점으로 하는 볼록육각형의 넓이를 구하시오.",
        "hint": "먼저 세 꼭짓점에서 같은 거리에 있는 점, 즉 외심을 찾으시오. 회전하면 모든 점이 같은 원 위에 놓이므로 여섯 점은 원 위의 점이다. 각 점을 원점 둘레의 각도 순서로 나열한 뒤 신발끈 공식을 쓰시오.",
        "working": "1단계: 원점 O(0, 0)에서 OA² = 36 + 64 = 100, OB² = 64 + 36 = 100, OC² = 100이므로 외심은 O이고 외접원의 반지름은 10이다.\n2단계: 원점 중심의 반시계 90° 회전은 (x, y) → (−y, x)이므로 A'(−8, 6), B'(6, −8), C'(0, 10)이다. 여섯 점은 모두 반지름 10인 같은 원 위에 있고 서로 다르므로, 원 위의 순서대로 이으면 볼록육각형이 된다.\n3단계: 각도 순서는 C(0°), A(약 53.13°), C'(90°), A'(약 143.13°), B(약 216.87°), B'(약 306.87°)이다. 따라서 꼭짓점 순서는 C(10, 0), A(6, 8), C'(0, 10), A'(−8, 6), B(−8, −6), B'(6, −8)이다.\n4단계: 신발끈 공식의 각 항 x_i·y_(i+1) − x_(i+1)·y_i를 구하면 C→A: 80, A→C': 60, C'→A': 80, A'→B: 96, B→B': 100, B'→C: 80이다.\n5단계: 합은 496이므로 넓이는 496/2 = 248이다.\n최종 확인: 인접한 중심각이 약 53.13°, 36.87°, 53.13°, 73.74°, 90°, 53.13°로 합이 360°이고, (1/2)·10²·(0.8 + 0.6 + 0.8 + 0.96 + 1 + 0.8) = 248로 일치한다."
      },
      "en": {
        "prompt": "In the coordinate plane, triangle ABC has vertices A(6, 8), B(−8, −6), and C(10, 0). Triangle A'B'C' is obtained by rotating triangle ABC counterclockwise by 90° about its circumcenter, with A, B, C mapped to A', B', C' respectively. Find the area of the convex hexagon whose vertices are the six points A, B, C, A', B', C'.",
        "hint": "First find the point equidistant from the three vertices, which is the circumcenter. After the rotation all six points lie on the same circle. List the points in angular order around the center and apply the shoelace formula.",
        "working": "Step 1: For O(0, 0), OA² = 36 + 64 = 100, OB² = 64 + 36 = 100, and OC² = 100, so the circumcenter is O and the circumradius is 10.\nStep 2: The 90° counterclockwise rotation about the origin is (x, y) → (−y, x), so A' = (−8, 6), B' = (6, −8), C' = (0, 10). All six points are distinct and lie on the same circle of radius 10, so joining them in order around the circle gives a convex hexagon.\nStep 3: The angular order is C (0°), A (about 53.13°), C' (90°), A' (about 143.13°), B (about 216.87°), B' (about 306.87°). So the vertices in order are C(10, 0), A(6, 8), C'(0, 10), A'(−8, 6), B(−8, −6), B'(6, −8).\nStep 4: The shoelace terms x_i·y_(i+1) − x_(i+1)·y_i are: C→A: 80, A→C': 60, C'→A': 80, A'→B: 96, B→B': 100, B'→C: 80.\nStep 5: The sum is 496, so the area is 496/2 = 248.\nFinal check: the central angles between neighbours are about 53.13°, 36.87°, 53.13°, 73.74°, 90°, 53.13°, which sum to 360°. Also (1/2)·10²·(0.8 + 0.6 + 0.8 + 0.96 + 1 + 0.8) = 248, which matches."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,三角形 ABC 的顶点为 A(6, 8)、B(−8, −6)、C(10, 0)。把三角形 ABC 绕其外心逆时针旋转 90°,得到三角形 A'B'C'(A、B、C 分别变为 A'、B'、C')。求以 A、B、C、A'、B'、C' 六个点为顶点的凸六边形的面积。",
        "hint": "先找到到三个顶点距离相等的点,即外心。旋转后六个点都在同一个圆上。把各点按绕外心的角度顺序排列,再用鞋带公式(shoelace 公式)求面积。",
        "working": "步骤 1:对 O(0, 0),OA² = 36 + 64 = 100,OB² = 64 + 36 = 100,OC² = 100,所以外心为 O,外接圆半径为 10。\n步骤 2:绕原点逆时针旋转 90° 的变换为 (x, y) → (−y, x),所以 A' = (−8, 6),B' = (6, −8),C' = (0, 10)。六个点互不相同,且都在半径为 10 的同一个圆上,按圆上的顺序连接即得凸六边形。\n步骤 3:角度顺序为 C(0°)、A(约 53.13°)、C'(90°)、A'(约 143.13°)、B(约 216.87°)、B'(约 306.87°)。因此顶点顺序为 C(10, 0)、A(6, 8)、C'(0, 10)、A'(−8, 6)、B(−8, −6)、B'(6, −8)。\n步骤 4:鞋带公式中各项 x_i·y_(i+1) − x_(i+1)·y_i 为:C→A:80,A→C':60,C'→A':80,A'→B:96,B→B':100,B'→C:80。\n步骤 5:总和为 496,所以面积为 496/2 = 248。\n最后检验:相邻点之间的圆心角约为 53.13°、36.87°、53.13°、73.74°、90°、53.13°,总和为 360°。又 (1/2)·10²·(0.8 + 0.6 + 0.8 + 0.96 + 1 + 0.8) = 248,结果一致。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "optimization",
      "absolute-value",
      "extremal-argument"
    ],
    "answer": "576",
    "version": {
      "ko": {
        "prompt": "1, 2, …, 24를 4 × 6 칸의 판에 한 칸에 하나씩 적는다. 이 판은 가장자리가 이어져 있어서, 같은 행의 첫째 열과 마지막 열의 칸끼리, 같은 열의 맨 위 행과 맨 아래 행의 칸끼리도 이웃하다. 따라서 모든 칸은 이웃이 정확히 4개이고, 이웃한 칸의 쌍은 모두 48개이다. 이웃한 모든 쌍에 대하여 두 수의 차의 절댓값을 더한 값을 M이라 할 때, M의 최댓값을 구하시오.",
        "hint": "각 쌍에서 |x−y|를 (큰 수)−(작은 수)로 바꾸면 M은 각 칸의 수에 계수를 곱해 더한 꼴이 된다. 한 칸의 계수가 가질 수 있는 범위와 계수 전체의 합을 먼저 살피고, 모든 계수를 가장 크게 만드는 배치를 찾아 보자.",
        "working": "1. 이웃한 각 쌍에서 |x−y| = (큰 수) − (작은 수)이다. 따라서 M = Σ c_v·a_v 이고, c_v = (칸 v보다 작은 이웃의 수) − (칸 v보다 큰 이웃의 수)이다. 이웃이 4개이므로 −4 ≤ c_v ≤ 4이고, 각 쌍이 한 칸에 +1, 다른 칸에 −1을 주므로 Σ c_v = 0이다.\n2. Σ c_v = 0이므로 M = Σ c_v(a_v − 12.5) ≤ Σ |c_v|·|a_v − 12.5| ≤ 4·Σ|a_v − 12.5| 이다.\n3. 1, …, 24에 대해 Σ|a − 12.5| = 2(0.5 + 1.5 + … + 11.5) = 2·72 = 144이므로 M ≤ 4·144 = 576이다.\n4. 등호가 되려면 13~24의 칸은 c_v = +4, 1~12의 칸은 c_v = −4여야 한다. 즉 큰 수의 이웃은 모두 작은 수여야 한다. 판을 체스판처럼 두 색으로 칠하면, 4와 6이 모두 짝수이므로 가장자리가 이어져도 색이 어긋나지 않아 이웃한 두 칸은 항상 색이 다르다. 한 색에 13, …, 24를, 다른 색에 1, …, 12를 쓴다.\n5. 이때 M = 4(13 + … + 24) − 4(1 + … + 12) = 4(222 − 78) = 576이다.\n검산: 상한 576과 구성한 값 576이 일치하므로 최댓값은 576이다."
      },
      "en": {
        "prompt": "The integers 1, 2, …, 24 are written, one per cell, in a 4 × 6 board whose edges wrap around: cells in the first and last column of the same row are neighbours, and so are cells in the top and bottom row of the same column. Thus every cell has exactly 4 neighbours and there are 48 neighbouring pairs. Let M be the sum of |x − y| over all 48 neighbouring pairs, where x and y are the numbers in the two cells. Find the maximum possible value of M.",
        "hint": "Write |x − y| as (larger) − (smaller), so that M becomes a sum of coefficients times the numbers. Find the range of the coefficient of a single cell and the total of all coefficients, then look for an arrangement that makes every coefficient as extreme as possible.",
        "working": "1. For each neighbouring pair, |x − y| = (larger) − (smaller). Hence M = Σ c_v·a_v, where c_v = (number of neighbours smaller than v) − (number of neighbours larger than v). Each cell has 4 neighbours, so −4 ≤ c_v ≤ 4, and Σ c_v = 0 because each pair adds +1 to one cell and −1 to the other.\n2. Since Σ c_v = 0, M = Σ c_v(a_v − 12.5) ≤ Σ |c_v|·|a_v − 12.5| ≤ 4·Σ|a_v − 12.5|.\n3. For 1, …, 24, Σ|a − 12.5| = 2(0.5 + 1.5 + … + 11.5) = 2·72 = 144, so M ≤ 4·144 = 576.\n4. Equality needs c_v = +4 for 13..24 and c_v = −4 for 1..12, i.e. every neighbour of a large number is small and vice versa. Colour the board like a chessboard; since 4 and 6 are even this stays consistent across the wrap-around, so every neighbouring pair has one cell of each colour. Write 13, …, 24 on one colour and 1, …, 12 on the other.\n5. Then M = 4(13 + … + 24) − 4(1 + … + 12) = 4(222 − 78) = 576.\nFinal check: the upper bound and the construction both give 576, so the maximum is 576."
      },
      "zh-Hans": {
        "prompt": "把整数 1, 2, …, 24 填入一个 4 × 6 的方格表,每格一个数。该方格表的边缘是首尾相连的:同一行的第一列与最后一列的格子相邻,同一列的最上一行与最下一行的格子也相邻。因此每个格子恰有 4 个相邻格子,相邻的格子对共有 48 对。设 M 为所有相邻格子对中两数之差的绝对值之和。求 M 的最大可能值。",
        "hint": "把每一对的 |x − y| 写成(较大数)−(较小数),则 M 就是各格的数乘以系数后的和。先找出单个格子的系数范围以及所有系数之和,再寻找使每个系数都尽可能极端的填法。",
        "working": "1. 对每一对相邻格子,|x − y| = (较大数) − (较小数)。所以 M = Σ c_v·a_v,其中 c_v = (比 v 小的相邻格子个数) − (比 v 大的相邻格子个数)。每格有 4 个相邻格子,故 −4 ≤ c_v ≤ 4;又因为每一对给一个格子加 1、给另一个格子减 1,所以 Σ c_v = 0。\n2. 由 Σ c_v = 0,得 M = Σ c_v(a_v − 12.5) ≤ Σ |c_v|·|a_v − 12.5| ≤ 4·Σ|a_v − 12.5|。\n3. 对 1, …, 24,Σ|a − 12.5| = 2(0.5 + 1.5 + … + 11.5) = 2·72 = 144,所以 M ≤ 4·144 = 576。\n4. 要取等号,须使 13~24 所在格的 c_v = +4,1~12 所在格的 c_v = −4,即每个大数的相邻格子全是小数,反之亦然。把方格表像棋盘一样黑白染色,由于 4 和 6 都是偶数,边缘相连后颜色仍然交替,所以每一对相邻格子颜色不同。在一种颜色上填 13, …, 24,在另一种颜色上填 1, …, 12。\n5. 此时 M = 4(13 + … + 24) − 4(1 + … + 12) = 4(222 − 78) = 576。\n验算:上界与构造都得 576,所以最大值为 576。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "sphere",
      "3d-geometry",
      "coordinate-geometry",
      "transformation"
    ],
    "answer": "136",
    "version": {
      "ko": {
        "prompt": "평면 P 위에서 삼각형 ABC는 AB = 4, AC = 3, ∠BAC = 90°이다. 점 D는 점 A를 직선 BC에 대하여 대칭이동한 점이다. 평면 P의 같은 쪽에 놓인 네 구가 각각 점 A, B, C, D에서 P에 접하며, 반지름은 차례로 1, 4, 2, r이다. P와 다른 평면 T가 네 구에 모두 접하고, 네 구는 모두 T의 같은 쪽에 있다. r의 값은 서로소인 양의 정수 m, n에 대하여 m/n으로 나타낼 수 있다. m + n의 값을 구하시오.",
        "hint": "구의 중심은 접점 바로 위, 높이 (반지름)인 곳에 있다. 중심에서 평면 T까지의 거리가 반지름과 같다는 조건이 일차식임을 이용하면, 반지름이 접점 위치의 일차함수(αx + βy + γ)가 된다.",
        "working": "1. P를 z = 0으로 잡고 A = (0, 0, 0), B = (4, 0, 0), C = (0, 3, 0)이라 하자. 직선 BC는 3x + 4y = 12이다. A에서 BC에 내린 수선의 발은 (36/25, 48/25)이므로 D = (72/25, 96/25)이다.\n2. P에 (x, y, 0)에서 접하고 P의 위쪽에 놓인 반지름 ρ인 구의 중심은 (x, y, ρ)이다.\n3. T의 단위법선벡터를 (p, q, s)로 하고, 네 중심이 모두 T의 같은 쪽에 있도록 방향을 잡으면 px + qy + sρ − k = ρ가 네 구 모두에서 성립한다. 즉 (1 − s)ρ = px + qy − k이다. s = 1이면 p = q = 0, k = 0이 되어 T = P가 되므로 안 된다. 따라서 s ≠ 1이고 ρ = αx + βy + γ, 즉 반지름은 접점 위치의 일차함수이다.\n4. A에서 γ = 1. B에서 4α + 1 = 4이므로 α = 3/4. C에서 3β + 1 = 2이므로 β = 1/3.\n5. D에서 r = 1 + (3/4)(72/25) + (1/3)(96/25) = 1 + 54/25 + 32/25 = 111/25이다.\n검산: 111 = 3·37, 25 = 5²이므로 서로소이다. 따라서 m + n = 111 + 25 = 136이다."
      },
      "en": {
        "prompt": "In a plane P, triangle ABC has AB = 4, AC = 3 and ∠BAC = 90°. Let D be the reflection of A across line BC. Four spheres lie on the same side of P and are tangent to P at A, B, C and D, with radii 1, 4, 2 and r respectively. A plane T different from P is tangent to all four spheres, and all four spheres lie on the same side of T. The value of r can be written as m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Each sphere's centre sits directly above its tangent point at height equal to its radius. The condition that the distance from the centre to T equals the radius is linear, so the radius turns out to be a linear function αx + βy + γ of the tangent point's position.",
        "working": "1. Put P as z = 0 with A = (0, 0, 0), B = (4, 0, 0), C = (0, 3, 0). Line BC is 3x + 4y = 12. The foot of the perpendicular from A is (36/25, 48/25), so D = (72/25, 96/25).\n2. A sphere of radius ρ tangent to P at (x, y, 0) from above has centre (x, y, ρ).\n3. Let T have unit normal (p, q, s), oriented so that all four centres lie on the same side; then px + qy + sρ − k = ρ for every sphere, i.e. (1 − s)ρ = px + qy − k. If s = 1 then p = q = 0 and k = 0, so T = P, which is excluded. Hence s ≠ 1 and ρ = αx + βy + γ: the radius is an affine function of the tangent point.\n4. From A: γ = 1. From B: 4α + 1 = 4, so α = 3/4. From C: 3β + 1 = 2, so β = 1/3.\n5. At D: r = 1 + (3/4)(72/25) + (1/3)(96/25) = 1 + 54/25 + 32/25 = 111/25.\nFinal check: 111 = 3·37 and 25 = 5², so the fraction is in lowest terms and m + n = 111 + 25 = 136."
      },
      "zh-Hans": {
        "prompt": "在平面 P 内,三角形 ABC 满足 AB = 4,AC = 3,∠BAC = 90°。设 D 是点 A 关于直线 BC 的对称点。四个球位于 P 的同一侧,分别在点 A、B、C、D 处与 P 相切,半径依次为 1、4、2、r。另有一个不同于 P 的平面 T 与这四个球都相切,且四个球都在 T 的同一侧。r 的值可以写成 m/n,其中 m、n 为互质的正整数。求 m + n。",
        "hint": "每个球的球心位于切点正上方,高度等于半径。球心到平面 T 的距离等于半径,这个条件是线性的,因此半径是切点位置的一次函数 αx + βy + γ。",
        "working": "1. 取 P 为 z = 0,A = (0, 0, 0),B = (4, 0, 0),C = (0, 3, 0)。直线 BC 为 3x + 4y = 12。由 A 向 BC 作垂线,垂足为 (36/25, 48/25),所以 D = (72/25, 96/25)。\n2. 半径为 ρ、在 (x, y, 0) 处从上方与 P 相切的球,球心为 (x, y, ρ)。\n3. 设 T 的单位法向量为 (p, q, s),并取定方向使四个球心都在 T 的同一侧,则对每个球都有 px + qy + sρ − k = ρ,即 (1 − s)ρ = px + qy − k。若 s = 1,则 p = q = 0,k = 0,于是 T = P,与题设矛盾。故 s ≠ 1,且 ρ = αx + βy + γ,即半径是切点位置的一次函数。\n4. 由 A:γ = 1。由 B:4α + 1 = 4,得 α = 3/4。由 C:3β + 1 = 2,得 β = 1/3。\n5. 在 D 处:r = 1 + (3/4)(72/25) + (1/3)(96/25) = 1 + 54/25 + 32/25 = 111/25。\n验算:111 = 3·37,25 = 5²,互质,所以 m + n = 111 + 25 = 136。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "binomial-theorem",
      "modular-arithmetic",
      "polynomial"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "T = Σ C(1000, k) (0 ≤ k ≤ 1000이고 k가 4의 배수인 모든 k에 대한 합)이라 하자. T를 17로 나눈 나머지를 구하시오.",
        "hint": "(1 + x)^1000 = Σ C(1000, k) x^k 에 x = 1, ω, ω², ω³ (ω는 1의 네제곱근)을 넣어 더하면 k가 4의 배수인 항만 남습니다. 법 17의 체에는 1의 네제곱근이 4개 모두 있습니다. 지수 1000은 페르마의 소정리로 줄이세요.",
        "working": "1단계: 17은 소수이고 4는 16 = 17 − 1의 약수이므로 F_17에 1의 네제곱근 1, ω, ω², ω³이 있다. ω = 4로 잡으면 4² = 16 = −1이므로 ω² = −1, ω³ = −4 = 13이다. 정수 k에 대해 Σ_{j=0}^{3} ω^(jk)는 4 | k이면 4, 아니면 0이다.\n2단계: 따라서 T ≡ (1/4) · Σ_{j=0}^{3} (1 + ω^j)^1000 (mod 17)이다. 4의 역원은 4 · 13 = 52 = 51 + 1이므로 13이다.\n3단계: 네 값은 1 + 1 = 2, 1 + 4 = 5, 1 + (−1) = 0, 1 + 13 = 14 ≡ −3이다. 페르마의 소정리로 a^16 ≡ 1이고 1000 = 16 · 62 + 8이므로 지수는 8로 줄어든다.\n4단계: 2^8 = 256 = 15 · 17 + 1 ≡ 1. 5^2 = 25 ≡ 8, 5^4 ≡ 64 ≡ 13, 5^8 ≡ 169 ≡ 16 ≡ −1. 0^1000 = 0. (−3)^8 = 3^8이고 3^2 = 9, 3^4 = 81 ≡ 13, 3^8 ≡ 169 ≡ −1이다.\n5단계: 합은 1 + (−1) + 0 + (−1) = −1이고, T ≡ 13 · (−1) = −13 ≡ 4 (mod 17)이다.\n검산: 정수에서 직접 계산하면 (1 + i)^1000 = (2i)^500 = 2^500 = (1 − i)^1000이므로 T = (2^1000 + 2 · 2^500)/4 = 2^998 + 2^499이다. 2^8 ≡ 1 (mod 17)이고 998 ≡ 6, 499 ≡ 3 (mod 8)이므로 T ≡ 64 + 8 = 72 ≡ 4 (mod 17)로 일치한다. 답은 4."
      },
      "en": {
        "prompt": "Let T = Σ C(1000, k), summed over all k with 0 ≤ k ≤ 1000 and k divisible by 4. Find the remainder when T is divided by 17.",
        "hint": "Substitute x = 1, ω, ω², ω³ (the 4th roots of unity) into (1 + x)^1000 = Σ C(1000, k) x^k and add; only the terms with k divisible by 4 survive. The field of integers mod 17 contains all four 4th roots of unity. Reduce the exponent 1000 using Fermat's little theorem.",
        "working": "Step 1: 17 is prime and 4 divides 16 = 17 − 1, so F_17 contains the 4th roots of unity 1, ω, ω², ω³. Take ω = 4: then 4² = 16 = −1, so ω² = −1 and ω³ = −4 = 13. For any integer k, Σ_{j=0}^{3} ω^(jk) equals 4 if 4 | k and 0 otherwise.\nStep 2: Hence T ≡ (1/4) · Σ_{j=0}^{3} (1 + ω^j)^1000 (mod 17). The inverse of 4 is 13, since 4 · 13 = 52 = 51 + 1.\nStep 3: The four bases are 1 + 1 = 2, 1 + 4 = 5, 1 + (−1) = 0, and 1 + 13 = 14 ≡ −3. By Fermat, a^16 ≡ 1 for a not divisible by 17, and 1000 = 16 · 62 + 8, so each exponent reduces to 8.\nStep 4: 2^8 = 256 = 15 · 17 + 1 ≡ 1. 5^2 = 25 ≡ 8, 5^4 ≡ 64 ≡ 13, 5^8 ≡ 169 ≡ 16 ≡ −1. 0^1000 = 0. (−3)^8 = 3^8, with 3^2 = 9, 3^4 = 81 ≡ 13, 3^8 ≡ 169 ≡ −1.\nStep 5: The sum is 1 + (−1) + 0 + (−1) = −1, so T ≡ 13 · (−1) = −13 ≡ 4 (mod 17).\nCheck: over the integers, (1 + i)^1000 = (2i)^500 = 2^500 = (1 − i)^1000, so T = (2^1000 + 2 · 2^500)/4 = 2^998 + 2^499. Since 2^8 ≡ 1 (mod 17) and 998 ≡ 6, 499 ≡ 3 (mod 8), T ≡ 64 + 8 = 72 ≡ 4 (mod 17), which agrees. Answer: 4."
      },
      "zh-Hans": {
        "prompt": "设 T = Σ C(1000, k)，求和范围是所有满足 0 ≤ k ≤ 1000 且 k 能被 4 整除的 k。求 T 除以 17 的余数。",
        "hint": "把 x = 1, ω, ω², ω³（ω 为 4 次单位根）代入 (1 + x)^1000 = Σ C(1000, k) x^k 并相加，只有 k 是 4 的倍数的项会保留。模 17 的域中包含全部四个 4 次单位根。指数 1000 用费马小定理来化简。",
        "working": "第 1 步：17 是素数，且 4 整除 16 = 17 − 1，所以 F_17 中有 4 次单位根 1, ω, ω², ω³。取 ω = 4：4² = 16 = −1，故 ω² = −1，ω³ = −4 = 13。对任意整数 k，Σ_{j=0}^{3} ω^(jk) 在 4 | k 时等于 4，否则等于 0。\n第 2 步：因此 T ≡ (1/4) · Σ_{j=0}^{3} (1 + ω^j)^1000 (mod 17)。4 的逆元是 13，因为 4 · 13 = 52 = 51 + 1。\n第 3 步：四个底数是 1 + 1 = 2，1 + 4 = 5，1 + (−1) = 0，1 + 13 = 14 ≡ −3。由费马小定理，a 不被 17 整除时 a^16 ≡ 1，而 1000 = 16 · 62 + 8，所以每个指数都化为 8。\n第 4 步：2^8 = 256 = 15 · 17 + 1 ≡ 1。5^2 = 25 ≡ 8，5^4 ≡ 64 ≡ 13，5^8 ≡ 169 ≡ 16 ≡ −1。0^1000 = 0。(−3)^8 = 3^8，其中 3^2 = 9，3^4 = 81 ≡ 13，3^8 ≡ 169 ≡ −1。\n第 5 步：和为 1 + (−1) + 0 + (−1) = −1，所以 T ≡ 13 · (−1) = −13 ≡ 4 (mod 17)。\n验算：在整数范围内，(1 + i)^1000 = (2i)^500 = 2^500 = (1 − i)^1000，所以 T = (2^1000 + 2 · 2^500)/4 = 2^998 + 2^499。因为 2^8 ≡ 1 (mod 17)，且 998 ≡ 6、499 ≡ 3 (mod 8)，所以 T ≡ 64 + 8 = 72 ≡ 4 (mod 17)，两种方法一致。答案：4。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "equiangular-polygon",
      "vector",
      "trigonometry",
      "algebraic-manipulation"
    ],
    "answer": "289",
    "version": {
      "ko": {
        "prompt": "ABCDEF는 여섯 내각이 모두 120°인 볼록육각형이다. 여섯 변의 길이의 제곱의 합은 55이다. 대각선 AC, BD, CE, DF, EA, FB의 길이의 제곱의 합은 154이고, 대각선 AD, BE, CF의 길이의 제곱의 합은 103이다. 육각형 ABCDEF의 둘레의 길이의 제곱을 구하시오.",
        "hint": "변을 차례로 a_1, …, a_6이라 하고, 인접한 변끼리·한 칸 건너뛴 변끼리·마주 보는 변끼리의 곱의 합을 각각 문자로 두어라. 대각선의 제곱은 코사인법칙으로 이 합들로 쓰이고, 변을 벡터로 보면 한 바퀴 돌아 닫힌다는 식이 하나 더 생긴다.",
        "working": "1. 변을 차례로 a_1, …, a_6이라 하고 X = Σ a_i², A = Σ a_i a_{i+1}(인접 6쌍, 첨자는 mod 6), B = Σ a_i a_{i+2}(6쌍), C = Σ a_i a_{i+3}(3쌍)이라 하자. 그러면 (둘레)² = X + 2(A + B + C)이다.\n2. 꼭짓점 하나를 잘라 내는 대각선은 코사인법칙(120°)에서 길이² = a_i² + a_{i+1}² + a_i a_{i+1}이다. 여섯 개를 더하면 2X + A = 154이므로 A = 154 − 110 = 44이다.\n3. 변 a_i, a_{i+1}, a_{i+2}에 걸치는 긴 대각선은 벡터 a_i + a_{i+1}ω + a_{i+2}ω² (ω = e^{iπ/3})이므로 길이² = a_i² + a_{i+1}² + a_{i+2}² + a_i a_{i+1} + a_{i+1}a_{i+2} − a_i a_{i+2}이다. 시작 첨자 6개에 대해 더하면 긴 대각선 3개가 각각 두 번씩 세어져 2·103 = 3X + 2A − B이다. 따라서 B = 165 + 88 − 206 = 47이다.\n4. 육각형이 닫히므로 Σ a_i ω^i = 0이다. 절댓값의 제곱을 계산하면 두 변 사이 각이 60°, 120°, 180°일 때 코사인이 1/2, −1/2, −1이므로 X + A − B − 2C = 0이다. 따라서 C = (55 + 44 − 47)/2 = 26이다.\n5. (둘레)² = 55 + 2(44 + 47 + 26) = 289이다.\n검산: 변이 2, 3, 4, 1, 4, 3인 육각형이 실제로 조건을 만족하는 예이다(X = 55, 짧은 대각선 제곱합 154, 긴 대각선 제곱합 39 + 39 + 25 = 103). 둘레는 17이고 17² = 289이다."
      },
      "en": {
        "prompt": "ABCDEF is a convex hexagon with all six interior angles equal to 120°. The sum of the squares of its six side lengths is 55. The sum of the squares of the six diagonals AC, BD, CE, DF, EA, FB is 154, and the sum of the squares of the three diagonals AD, BE, CF is 103. Find the square of the perimeter of ABCDEF.",
        "hint": "Call the sides a_1, …, a_6 in order and give names to the sums of products of adjacent sides, of sides two apart, and of opposite sides. The law of cosines expresses each diagonal squared through these sums, and treating the sides as vectors gives one more relation from the hexagon closing up.",
        "working": "1. Name the sides a_1, …, a_6 in order and let X = Σ a_i², A = Σ a_i a_{i+1} (6 adjacent pairs, indices mod 6), B = Σ a_i a_{i+2} (6 pairs), C = Σ a_i a_{i+3} (3 pairs). Then perimeter² = X + 2(A + B + C).\n2. A diagonal cutting off one vertex has length² = a_i² + a_{i+1}² + a_i a_{i+1} (law of cosines with 120°). Summing the six: 2X + A = 154, so A = 154 − 110 = 44.\n3. The long diagonal over sides a_i, a_{i+1}, a_{i+2} is the vector a_i + a_{i+1}ω + a_{i+2}ω² with ω = e^{iπ/3}, so its length² = a_i² + a_{i+1}² + a_{i+2}² + a_i a_{i+1} + a_{i+1}a_{i+2} − a_i a_{i+2}. Summing over all 6 starting indices counts each of the 3 long diagonals twice: 2·103 = 3X + 2A − B, so B = 165 + 88 − 206 = 47.\n4. The hexagon closes: Σ a_i ω^i = 0. Taking the squared modulus, and using cosines 1/2, −1/2, −1 for angles 60°, 120°, 180° between side directions, gives X + A − B − 2C = 0, so C = (55 + 44 − 47)/2 = 26.\n5. Perimeter² = 55 + 2(44 + 47 + 26) = 289.\nFinal check: sides 2, 3, 4, 1, 4, 3 give such a hexagon (X = 55, short diagonals 154, long diagonals 39 + 39 + 25 = 103), with perimeter 17 and 17² = 289."
      },
      "zh-Hans": {
        "prompt": "ABCDEF 是一个六个内角都等于 120° 的凸六边形。它的六条边长的平方和为 55。六条对角线 AC、BD、CE、DF、EA、FB 的长度的平方和为 154,三条对角线 AD、BE、CF 的长度的平方和为 103。求六边形 ABCDEF 的周长的平方。",
        "hint": "按顺序把各边记为 a_1, …, a_6,并给相邻边、相隔一条的边、对边的乘积之和分别命名。由余弦定理,每条对角线的平方都可用这些和表示;再把各边看作向量,六边形封闭又给出一个关系式。",
        "working": "1. 按顺序把各边记为 a_1, …, a_6,令 X = Σ a_i²,A = Σ a_i a_{i+1}(相邻 6 对,下标模 6),B = Σ a_i a_{i+2}(6 对),C = Σ a_i a_{i+3}(3 对)。则 (周长)² = X + 2(A + B + C)。\n2. 截去一个顶点的对角线,由余弦定理(120°)得长度² = a_i² + a_{i+1}² + a_i a_{i+1}。六条相加得 2X + A = 154,所以 A = 154 − 110 = 44。\n3. 跨过边 a_i、a_{i+1}、a_{i+2} 的长对角线对应向量 a_i + a_{i+1}ω + a_{i+2}ω²(ω = e^{iπ/3}),其长度² = a_i² + a_{i+1}² + a_{i+2}² + a_i a_{i+1} + a_{i+1}a_{i+2} − a_i a_{i+2}。对 6 个起始下标求和,3 条长对角线各被计两次,故 2·103 = 3X + 2A − B,所以 B = 165 + 88 − 206 = 47。\n4. 六边形封闭,即 Σ a_i ω^i = 0。取模的平方,边方向之间的夹角为 60°、120°、180° 时余弦分别为 1/2、−1/2、−1,得 X + A − B − 2C = 0,所以 C = (55 + 44 − 47)/2 = 26。\n5. (周长)² = 55 + 2(44 + 47 + 26) = 289。\n验算:边长为 2、3、4、1、4、3 的六边形满足条件(X = 55,短对角线平方和 154,长对角线平方和 39 + 39 + 25 = 103),周长为 17,17² = 289。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "tiling",
      "extremal-argument",
      "recursive-counting"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "격자에서 가로세로 a × b 칸(a, b ≥ 2) 직사각형 블록의 테두리 칸들을 '테두리 조각'이라 하자. 테두리 조각은 2a + 2b − 4개의 칸으로 이루어지므로, a = 2 또는 b = 2이면 블록 전체가 채워진 직사각형이고, 그렇지 않으면 안쪽의 (a−2) × (b−2) 블록은 그 조각에 속하지 않는다. 8행 12열 격자의 모든 칸이 정확히 한 조각에 속하도록 정확히 4개의 테두리 조각으로 나누는 방법의 수를 구하시오.",
        "hint": "격자의 네 모서리 칸이 각각 어느 조각에 속하는지부터 나누어 보자. a ≥ 3이고 b ≥ 3인 조각은 안쪽에 구멍이 생기고, 그 구멍은 다른 조각들이 빈틈없이 채워야 한다. 한 줄짜리 구멍은 채울 수 없다.",
        "working": "1. a × b 블록의 테두리를 '조각'이라 부른다. a = 2 또는 b = 2이면 꽉 찬 직사각형이고, 아니면 안쪽에 구멍이 생기며 그 구멍은 다른 조각들이 온전히 채워야 한다. 조각은 가로세로가 모두 2 이상이므로 폭이 1인 구멍은 채울 수 없다. 2 × w 직사각형은 정확히 조각 1개이고, 4 × w (w ≥ 5)를 조각 2개로 나누는 방법은 2 × w 두 개, 또는 4 × w의 테두리와 그 안쪽 2 × (w−2) 직사각형, 이렇게 정확히 2가지이다.\n2. 8 × 12 격자의 네 모서리를 보자. 한 조각이 네 모서리를 모두 가지면 그것은 바깥 테두리이고, 안쪽 6 × 10을 조각 3개로 나누어야 한다. 6 × 10에서 같은 논의를 하면, 6 × 10 테두리와 안쪽 4 × 8을 2개로 나누는 방법이 2가지, 가로로 층을 나누는 방법이 3가지(2 × 10 세 장 / 위에 2 × 10, 아래에 4 × 10 테두리와 안쪽 2 × 8 / 그 반대 순서)이므로 5가지이다.\n3. 그렇지 않으면 두 조각이 각각 같은 변 위의 두 모서리를 가진다(이웃한 두 모서리를 가진 조각은 그 변 전체에 걸친다). 길이 12인 변을 따라 위·아래 조각의 높이를 (a, b)라 하면, (2, 6) 또는 (6, 2): 높이 6인 조각의 안쪽 4 × 10을 2개로 나누는 방법이 2가지씩 → 4가지, (4, 4): 안쪽 2 × 10이 두 개 → 1가지, (2, 4) 또는 (4, 2): 사이의 2 × 12와 안쪽 2 × 10이 각각 조각 1개 → 각 1가지씩 2가지, (2, 2): 가운데 4 × 12를 2개로 나누는 방법 2가지. 합하면 9가지이다. 높이가 3, 5, 7이거나 사이 빈 공간이 1줄 또는 3줄이면 불가능하다.\n4. 길이 8인 변을 따라 좌·우 조각이 놓이는 경우는 구멍과 빈 공간을 채우는 데 조각이 3개 이상 더 필요하지만 남은 조각은 2개뿐이므로 0가지이다. 한 조각이 두 모서리를 갖고 나머지 두 모서리가 서로 다른 조각에 속하는 경우는 남은 영역을 나누면 항상 아래쪽(또는 해당) 두 모서리가 같은 조각에 들어가 모순이다. 네 모서리가 네 조각에 하나씩이면 모든 조각이 꽉 찬 직사각형이어야 하는데, 가로 세로 한 번씩의 자르는 위치로 네 조각 모두 한 변의 길이가 2가 되도록 할 수 없다.\n5. 따라서 전체는 5 + 9 = 14가지이다.\n검산: 바깥 테두리 경우 5가지와 위·아래 경우 9가지는 서로 겹치지 않는다(모서리를 가진 조각의 구성이 다르다). 답은 14이다."
      },
      "en": {
        "prompt": "In a grid, call the border cells of an a × b block of cells (a, b ≥ 2) a frame. A frame has 2a + 2b − 4 cells, so if a = 2 or b = 2 it is the whole solid rectangle, and otherwise the inner (a−2) × (b−2) block is not part of it. Find the number of ways to partition an 8 × 12 grid (8 rows, 12 columns) into exactly 4 frames so that every cell belongs to exactly one frame.",
        "hint": "Start by asking which frames contain the four corner cells of the board. A frame with a ≥ 3 and b ≥ 3 leaves a hole that other frames must fill completely, and a hole with a side of length 1 can never be filled.",
        "working": "1. Call the border of an a × b block a frame. If a = 2 or b = 2 it is solid; otherwise it encloses a hole that other frames must fill completely, and since every frame has at least 2 rows and 2 columns, a hole can never have a side of length 1. A 2 × w rectangle is exactly one frame. A 4 × w rectangle (w ≥ 5) splits into 2 frames in exactly 2 ways: two 2 × w strips, or its own border around a 2 × (w−2) strip.\n2. Look at the four corner cells of the 8 × 12 board. If one frame contains all four, it is the outer border and the inner 6 × 10 must be split into 3 frames. The same corner argument in 6 × 10 gives: its border around a 4 × 8 block split into 2 frames (2 ways), or three horizontal layers (three 2 × 10 strips; a 2 × 10 strip above a 4 × 10 frame around a 2 × 8 strip; or the reverse order), 3 ways. Total 5.\n3. Otherwise two frames each hold two corners on the same side (a frame with two adjacent corners spans that side). Along the 12-wide sides, let the top and bottom frames have heights (a, b). (2, 6) or (6, 2): the 6-high frame has a 4 × 10 hole that needs 2 frames, 2 ways each, so 4. (4, 4): two 2 × 10 holes, 1 way. (2, 4) or (4, 2): a 2 × 12 strip fills the gap and a 2 × 10 hole, 1 way each, so 2. (2, 2): the middle 4 × 12 needs 2 frames, 2 ways. Total 9. Heights 3, 5, 7 or gaps of 1 or 3 rows are impossible.\n4. Frames spanning the 8-row sides (left and right) would need at least 3 more frames to fill holes and gaps, but only 2 remain: 0 ways. If one frame holds two corners and the other two corners lie in different frames, the remaining region always keeps its two corners together in one frame, a contradiction. If the four corners lie in four different frames, all four frames are solid rectangles, and no choice of cuts makes all four have a side of length 2.\n5. The total is 5 + 9 = 14.\nFinal check: the all-border case (5 ways) and the top/bottom case (9 ways) are disjoint because the frames holding the corners differ. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "在方格表中,把 a × b(a, b ≥ 2)的矩形方块最外圈的格子称为一个「框」。一个框含 2a + 2b − 4 个格子,所以当 a = 2 或 b = 2 时,框就是整块实心矩形;否则,内部 (a−2) × (b−2) 的方块不属于该框。求把一个 8 行 12 列的方格表恰好划分成 4 个框(每个格子恰属于一个框)的方法数。",
        "hint": "先看方格表四个角上的格子分别属于哪些框。a ≥ 3 且 b ≥ 3 的框内部会留下一个空洞,必须由其他框完全填满,而宽度为 1 的空洞永远填不满。",
        "working": "1. 把 a × b 方块的最外圈称为框。若 a = 2 或 b = 2,它是实心矩形;否则它围出一个空洞,必须由其他框完全填满。因为每个框至少有 2 行 2 列,所以空洞不可能有长度为 1 的边。2 × w 的矩形恰好是 1 个框。4 × w(w ≥ 5)的矩形分成 2 个框恰有 2 种方式:两条 2 × w 的长条,或它自己的外圈加里面一块 2 × (w−2) 的长条。\n2. 看 8 × 12 方格表的四个角。若某个框含全部四个角,则它就是最外圈,内部 6 × 10 必须分成 3 个框。对 6 × 10 用同样的角的论证:外圈包住一块 4 × 8 并把它分成 2 个框(2 种),或沿水平方向分层(三条 2 × 10;上面一条 2 × 10 加下面 4 × 10 的外圈包住 2 × 8;或顺序相反),共 3 种。合计 5 种。\n3. 否则有两个框各含同一条边上的两个角(含两个相邻角的框横跨该边)。沿长为 12 的边,设上、下两个框的高为 (a, b)。(2, 6) 或 (6, 2):高为 6 的框内有 4 × 10 的空洞,需分成 2 个框,各有 2 种,共 4 种。(4, 4):两个 2 × 10 的空洞,1 种。(2, 4) 或 (4, 2):中间的 2 × 12 与一个 2 × 10 空洞各为 1 个框,各 1 种,共 2 种。(2, 2):中间 4 × 12 分成 2 个框,有 2 种。合计 9 种。高为 3、5、7,或中间空 1 行、3 行,都不可能。\n4. 沿长为 8 的边放左、右两个框的情形,填满空洞和空隙至少还需 3 个框,但只剩 2 个,故为 0 种。若一个框含两个角,而另外两个角分属不同的框,则剩余区域的两个角总会落在同一个框里,矛盾。若四个角分属四个不同的框,则四个框都是实心矩形,但无论怎样选择切割位置,都无法使四块都有一条边长为 2。\n5. 总数为 5 + 9 = 14。\n验算:最外圈的情形(5 种)与上下分布的情形(9 种)互不重叠,因为含角的框不同。答案为 14。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2026 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
