// GFIELD-authored item-specific practice linked to 2021 AMC 10C questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "9/16",
    "tags": [
      "fraction",
      "exponent"
    ],
    "version": {
      "ko": {
        "prompt": "실험실의 한 여과 과정에서는 매번 현재 염료 양의 같은 비율이 남는다. 염료 256 g으로 시작했더니 네 번 여과한 뒤 81 g이 남았다. 두 번 여과한 뒤에는 처음 염료의 몇 분의 몇이 남는가?",
        "hint": "한 번 여과한 뒤 남는 비율을 r로 두세요.",
        "working": "1. 한 번 여과한 뒤 남는 비율을 r이라 하면 네 번 뒤 남은 양은 처음 양의 r^4이다.\n2. 따라서 r^4 = 81/256이다. 그런데 (3/4)^4 = 81/256이므로 r = 3/4이다. r은 양수이므로 양의 네제곱근은 하나뿐이다.\n3. 두 번 여과한 뒤 남는 비율은 r^2 = (3/4)^2 = 9/16이다."
      },
      "en": {
        "prompt": "In a laboratory filtration process, the same fraction of the dye currently present remains after each pass. A sample starts with 256 g of dye, and 81 g remain after four passes. What fraction of the initial dye remains after two passes?",
        "hint": "Let r be the fraction that remains after one pass.",
        "working": "1. If r is the fraction remaining after one pass, then the fraction remaining after four passes is r^4.\n2. Thus r^4 = 81/256. Since (3/4)^4 = 81/256 and r is positive, r = 3/4; there is only one positive fourth root.\n3. After two passes, the fraction remaining is r^2 = (3/4)^2 = 9/16."
      },
      "zh-Hans": {
        "prompt": "实验室的一种过滤过程每次都会留下当前染料总量的同一分数。起初有256克染料，过滤4次后剩下81克。过滤2次后，剩下的染料占最初总量的几分之几？",
        "hint": "设过滤一次后留下的分数为r。",
        "working": "1. 设过滤一次后留下的分数为r，那么过滤4次后留下的分数是r^4。\n2. 因此r^4 = 81/256。由于(3/4)^4 = 81/256，且r为正数，所以r = 3/4；正的四次方根只有一个。\n3. 过滤2次后留下的分数是r^2 = (3/4)^2 = 9/16。"
      }
    }
  },
  {
    "number": 2,
    "answer": "168",
    "tags": [
      "rectangle",
      "area",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형 포스터의 가로는 세로보다 2 cm 길다. 네 변에서 폭 3 cm인 테두리를 잘라 내자 안쪽 직사각형의 넓이가 48 cm²가 되었다. 원래 포스터의 넓이는 몇 cm²인가?",
        "hint": "잘라 낸 뒤의 가로와 세로를 먼저 두고 원래 크기를 거꾸로 구해 보세요.",
        "working": "1. 안쪽 직사각형의 세로를 x cm라 하면 가로는 (x + 2) cm이다. x는 양수이다.\n2. 안쪽 넓이에서 x(x + 2) = 48이므로 (x - 6)(x + 8) = 0이다. 가능한 해는 x = 6뿐이다. x = -8은 길이가 될 수 없다.\n3. 원래 포스터는 각 변에서 3 cm씩 더 넓고 길므로 세로는 12 cm, 가로는 14 cm이다.\n4. 원래 넓이는 12 × 14 = 168 cm²이다."
      },
      "en": {
        "prompt": "A rectangular poster is 2 cm longer than it is wide. A 3 cm-wide border is trimmed from all four sides, leaving an inner rectangle with area 48 cm². What was the area of the original poster, in square centimeters?",
        "hint": "Start with the inner dimensions, then work backward through the trimming.",
        "working": "1. Let the inner width be x cm. Its length is (x + 2) cm, and x must be positive.\n2. The inner area gives x(x + 2) = 48, or (x - 6)(x + 8) = 0. Only x = 6 is possible; x = -8 cannot be a length.\n3. The original poster is 3 cm wider on each side and 3 cm longer at each end, so its width is 12 cm and its length is 14 cm.\n4. Its area is 12 × 14 = 168 cm²."
      },
      "zh-Hans": {
        "prompt": "一张长方形海报的长比宽多2厘米。沿四边各裁去宽3厘米的边框后，剩下的内侧长方形面积为48平方厘米。原来海报的面积是多少平方厘米？",
        "hint": "先设内侧长方形的尺寸，再倒推裁剪前的尺寸。",
        "working": "1. 设内侧长方形的宽为x厘米，则长为(x + 2)厘米，且x必须为正数。\n2. 内侧面积满足x(x + 2) = 48，即(x - 6)(x + 8) = 0。只有x = 6可行；x = -8不可能表示长度。\n3. 原海报的宽和长各比内侧尺寸多6厘米，所以原宽为12厘米，原长为14厘米。\n4. 原面积为12 × 14 = 168平方厘米。"
      }
    }
  },
  {
    "number": 3,
    "answer": "26",
    "tags": [
      "volume",
      "sphere",
      "estimation"
    ],
    "version": {
      "ko": {
        "prompt": "구 모양 물풍선을 부풀려 부피를 처음의 두 배로 만들었다. 반지름은 대략 몇 퍼센트 증가해야 하는가? 가장 가까운 정수 퍼센트로 답하라.",
        "hint": "구의 부피는 반지름의 세제곱에 비례합니다.",
        "working": "1. 구의 부피는 4πr^3/3이므로, 부피를 두 배로 만드는 반지름 배율을 k라 하면 k^3 = 2이다.\n2. 증가율을 가장 가까운 정수 퍼센트로 반올림하려면 25.5%와 26.5% 사이인지 확인하면 된다. 이에 해당하는 반지름 배율은 1.255와 1.265이다.\n3. 1.255^3 = 1.976656375 < 2 < 2.024284625 = 1.265^3이다. 양수에서 세제곱은 증가하므로 1.255 < k < 1.265이다.\n4. 따라서 반지름 증가율은 25.5%와 26.5% 사이이므로 가장 가까운 정수 퍼센트는 26%이다."
      },
      "en": {
        "prompt": "A spherical water balloon is enlarged until its volume is twice its original volume. By approximately what whole-number percent must its radius increase? Round to the nearest whole percent.",
        "hint": "A sphere’s volume is proportional to the cube of its radius.",
        "working": "1. The volume of a sphere is 4πr^3/3, so if k is the factor by which the radius changes, then k^3 = 2.\n2. To round the percent increase to the nearest whole percent, check whether it lies between 25.5% and 26.5%. Those increases correspond to radius factors of 1.255 and 1.265.\n3. Since 1.255^3 = 1.976656375 < 2 < 2.024284625 = 1.265^3, and cubing is increasing for positive numbers, 1.255 < k < 1.265.\n4. The radius increase is therefore between 25.5% and 26.5%, so the nearest whole percent is 26%."
      },
      "zh-Hans": {
        "prompt": "一个球形水球被吹大到体积是原来的两倍。它的半径大约需要增加百分之几？请四舍五入到最接近的整数百分比。",
        "hint": "球的体积与半径的三次方成正比。",
        "working": "1. 球的体积为4πr^3/3。设半径扩大到原来的k倍，则k^3 = 2。\n2. 要把增加率四舍五入到整数百分比，只需判断它是否在25.5%和26.5%之间。这两个增加率对应的半径倍数分别是1.255和1.265。\n3. 因为1.255^3 = 1.976656375 < 2 < 2.024284625 = 1.265^3，且正数的三次方随数值增大而增大，所以1.255 < k < 1.265。\n4. 因此半径增加率在25.5%与26.5%之间，四舍五入到最接近的整数百分比是26%。"
      }
    }
  },
  {
    "number": 4,
    "answer": "6",
    "tags": [
      "distance-rate-and-time",
      "unit-conversion"
    ],
    "version": {
      "ko": {
        "prompt": "한 배달원이 총 12 km인 경로의 처음 구간은 4 m/s로 달리고, 나머지는 18 km/h로 자전거를 탄다. 쉬지 않고 이동하는 데 총 45분이 걸렸다. 달린 거리는 몇 km인가? 답은 km 단위의 수로 쓰시오.",
        "hint": "경로 전체를 자전거로 이동했을 때와 걸린 시간을 비교해 보세요.",
        "working": "1. 4 m/s는 14.4 km/h이고, 45분은 3/4시간이다.\n2. 12 km 전체를 자전거로 이동하면 12/18시간, 즉 40분이 걸린다. 실제로는 5분, 곧 300초가 더 걸렸다.\n3. 자전거로 갈 1 km를 달리기로 바꾸면 걸리는 시간이 1/14.4 - 1/18시간 = 1/72시간, 즉 50초 늘어난다.\n4. 추가된 300초는 1 km씩 바꾼 300/50 = 6회에 해당한다. 이 거리는 0 km에서 12 km 사이이고, 각 km를 바꿀 때마다 시간이 같은 만큼 늘어나므로 달린 거리는 6 km이다."
      },
      "en": {
        "prompt": "A courier covers a 12 km route by running the first part at 4 m/s and cycling the rest at 18 km/h. The courier travels without stopping and takes 45 minutes in total. How many kilometers does the courier run? Give your answer as a number of kilometers.",
        "hint": "Compare the trip time with the time needed to cycle the entire route.",
        "working": "1. Convert 4 m/s to 14.4 km/h, and 45 minutes to 3/4 hour.\n2. Cycling all 12 km would take 12/18 hour, or 40 minutes. The actual trip takes 5 minutes, or 300 seconds, longer.\n3. Replacing 1 km of cycling with 1 km of running adds 1/14.4 - 1/18 hour = 1/72 hour, or 50 seconds.\n4. The extra 300 seconds correspond to 300/50 = 6 such kilometers. This is between 0 km and 12 km, and each kilometer switched adds the same time, so the running distance is 6 km."
      },
      "zh-Hans": {
        "prompt": "一名送货员走完一条全长12千米的路线：先以4米/秒跑一段，再以18千米/小时骑自行车走完剩余路程。全程不休息，共用45分钟。跑步的路程是多少千米？答案只写以千米为单位的数值。",
        "hint": "把实际用时与全程骑自行车所需的时间作比较。",
        "working": "1. 4米/秒等于14.4千米/小时，45分钟等于3/4小时。\n2. 如果12千米全都骑自行车，需要12/18小时，也就是40分钟。实际多用了5分钟，即300秒。\n3. 把1千米的骑行改为跑步，会多用1/14.4 - 1/18小时，也就是1/72小时或50秒。\n4. 多出的300秒对应300/50 = 6个这样的千米。这个距离在0千米到12千米之间，而且每改为跑步1千米都会增加相同的时间，所以跑步距离为6千米。"
      }
    }
  },
  {
    "number": 5,
    "answer": "113",
    "tags": [
      "divisibility",
      "digits",
      "prime"
    ],
    "version": {
      "ko": {
        "prompt": "세 자리 자연수 N은 소수이고, 자릿수를 거꾸로 쓴 수도 소수이다. 두 수 중 큰 수에서 작은 수를 뺀 값은 198이고, N의 각 자리 숫자의 합은 5이다. 두 수 중 작은 소수를 구하라.",
        "hint": "수를 뒤집은 것과 원래 수의 차를 계산해 양 끝 자리 숫자에 대한 조건을 얻으세요.",
        "working": "1. N의 백의 자리, 십의 자리, 일의 자리 숫자를 각각 a, b, c라 하자. 두 수의 차는 99|a - c|이므로 |a - c| = 2이다. 두 수가 모두 세 자리이므로 a와 c는 양수이다.\n2. a + b + c = 5이고 b는 0 이상이다. 따라서 a + c는 5 이하이다. 차가 2인 양의 정수 a, c의 합은 최소 4이므로 가능한 쌍은 {a, c} = {1, 3}뿐이며 b = 1이다. 두 수는 311과 113이다.\n3. 113의 제곱근은 11보다 작다. 2, 3, 5, 7 어느 것도 113을 나누지 않는다(7로 나눈 나머지는 1이다). 311의 제곱근은 18보다 작다. 2, 3, 5로 나누어떨어지지 않고, 7, 11, 13, 17로 나눈 나머지는 각각 3, 3, 12, 5이다. 따라서 둘 다 소수이다.\n4. 조건을 만족하는 두 수 중 작은 소수는 113이다."
      },
      "en": {
        "prompt": "A three-digit natural number N is prime, and the number formed by reversing its digits is also prime. The larger of the two numbers minus the smaller is 198, and the digits of N sum to 5. Find the smaller prime.",
        "hint": "Subtract a number from its reversal to get a condition on the end digits.",
        "working": "1. Let a, b, and c be the hundreds, tens, and units digits of N. The difference between N and its reversal has magnitude 99|a - c|, so |a - c| = 2. Since both numbers have three digits, a and c are positive.\n2. Since a + b + c = 5 and b is nonnegative, a + c is at most 5. The positive digits a and c differ by 2, so their sum is at least 4. The only possible pair is {a, c} = {1, 3}, giving b = 1. The two numbers are 311 and 113.\n3. Since the square root of 113 is less than 11, test the primes 2, 3, 5, and 7; none divides 113 (its remainder upon division by 7 is 1). The square root of 311 is less than 18. It is not divisible by 2, 3, or 5, and its remainders upon division by 7, 11, 13, and 17 are 3, 3, 12, and 5. Thus both numbers are prime.\n4. The smaller prime is 113."
      },
      "zh-Hans": {
        "prompt": "三位数自然数N是质数，把它的数字倒序后得到的数也是质数。较大的数减去较小的数等于198，且N各位数字之和为5。求这两个数中较小的质数。",
        "hint": "用原数减去倒序后的数，得到首位和末位数字的条件。",
        "working": "1. 设N的百位、十位、个位数字分别为a、b、c。N与倒序数的差的绝对值为99|a - c|，所以|a - c| = 2。由于两个数都是三位数，a和c都为正数。\n2. 因为a + b + c = 5且b不小于0，所以a + c不超过5。正整数a、c相差2，它们的和至少为4，因此唯一可能是{a, c} = {1, 3}，从而b = 1。两个数是311和113。\n3. 113的平方根小于11，只需检查质数2、3、5、7；它们都不能整除113（113除以7余1）。311的平方根小于18。311不能被2、3、5整除；分别除以7、11、13、17的余数为3、3、12、5。因此这两个数都是质数。\n4. 较小的质数是113。"
      }
    }
  },
  {
    "number": 6,
    "answer": "15",
    "tags": [
      "ratio-and-proportion",
      "unit-conversion",
      "fencepost-counting"
    ],
    "version": {
      "ko": {
        "prompt": "길이 2.4 km인 직선 산책로를 한 지점에서 두 구간으로 나누었더니, 짧은 구간과 긴 구간의 길이의 비가 5:7이었다. 긴 구간을 따라 100 m마다 표지 기둥을 세우고, 긴 구간의 양 끝점에도 각각 하나씩 세운다. 긴 구간에 세우는 기둥은 모두 몇 개인가?",
        "hint": "전체 길이를 미터로 바꾸고, 긴 구간의 100 m 간격 수를 구하세요.",
        "working": "1. 2.4 km = 2400 m이다.\n2. 길이의 비에서 전체는 5 + 7 = 12 부분이므로, 한 부분은 2400 ÷ 12 = 200 m이다. 긴 구간의 길이는 7 × 200 = 1400 m이다.\n3. 긴 구간에는 1400 ÷ 100 = 14개의 간격이 있다.\n4. 14개의 간격을 만들려면 양 끝점의 기둥까지 모두 14 + 1 = 15개가 필요하다."
      },
      "en": {
        "prompt": "A straight trail is 2.4 km long and is divided at one point into two sections. The ratio of the shorter section's length to the longer section's length is 5:7. Posts are placed every 100 m along the longer section, with one post at each endpoint of that section. How many posts are placed along the longer section?",
        "hint": "Convert the total length to meters, then find the number of 100 m intervals in the longer section.",
        "working": "1. The trail is 2.4 km = 2400 m long.\n2. The ratio has 5 + 7 = 12 equal parts, so each part is 2400 ÷ 12 = 200 m. The longer section is 7 × 200 = 1400 m long.\n3. The longer section contains 1400 ÷ 100 = 14 intervals.\n4. Fourteen intervals have 15 endpoints, so 15 posts are needed."
      },
      "zh-Hans": {
        "prompt": "一条长 2.4 千米的直线路径在一处处分成两段，短段与长段的长度比为 5:7。沿较长的一段每隔 100 米立一根标杆，并在这段的两个端点各立一根。较长一段上共立多少根标杆？",
        "hint": "先把总长度换算成米，再求较长一段有多少个 100 米间隔。",
        "working": "1. 路径全长为 2.4 千米，即 2400 米。\n2. 比的总份数是 5 + 7 = 12，每份长 2400 ÷ 12 = 200 米。较长一段长 7 × 200 = 1400 米。\n3. 较长一段有 1400 ÷ 100 = 14 个间隔。\n4. 14 个间隔有 15 个端点位置，因此共需立 15 根标杆。"
      }
    }
  },
  {
    "number": 7,
    "answer": "40",
    "tags": [
      "angle-chasing",
      "isosceles-triangle",
      "square-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "정사각형 ABCD의 내부에 점 E가 있다. AE = DE이고 ∠AED = 80°일 때, ∠EAB의 크기를 구하여라.",
        "hint": "△AED의 밑각을 구한 뒤, 정사각형의 직각을 이용하세요.",
        "working": "1. AE = DE이므로 △AED는 이등변삼각형이고, 밑각 ∠EAD와 ∠ADE의 크기는 같다.\n2. 삼각형의 내각의 합을 이용하면 ∠EAD = ∠ADE = (180° − 80°) ÷ 2 = 50°이다.\n3. 정사각형에서 ∠DAB = 90°이고 E는 정사각형 내부에 있으므로, ∠EAD + ∠EAB = 90°이다.\n4. 따라서 ∠EAB = 90° − 50° = 40°이다."
      },
      "en": {
        "prompt": "Point E lies inside square ABCD. If AE = DE and angle AED is 80 degrees, find the measure of angle EAB.",
        "hint": "Find the base angles of triangle AED, then use the right angle of the square.",
        "working": "1. Since AE = DE, triangle AED is isosceles, so angles EAD and ADE are equal.\n2. The angles of a triangle sum to 180 degrees, so each base angle is (180 − 80) ÷ 2 = 50 degrees.\n3. Angle DAB is 90 degrees, and E is inside the square, so angles EAD and EAB add to 90 degrees.\n4. Therefore, angle EAB is 90 − 50 = 40 degrees."
      },
      "zh-Hans": {
        "prompt": "点 E 在正方形 ABCD 内部。已知 AE = DE，且角 AED 为 80 度，求角 EAB 的度数。",
        "hint": "先求三角形 AED 的底角，再利用正方形的直角。",
        "working": "1. 因为 AE = DE，三角形 AED 是等腰三角形，所以角 EAD 与角 ADE 相等。\n2. 三角形内角和为 180 度，因此两个底角各为 (180 − 80) ÷ 2 = 50 度。\n3. 正方形的角 DAB 为 90 度，且 E 在正方形内部，所以角 EAD 与角 EAB 的和为 90 度。\n4. 因此角 EAB = 90 − 50 = 40 度。"
      }
    }
  },
  {
    "number": 8,
    "answer": "594",
    "tags": [
      "digits",
      "diophantine-equation",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "세 자리 자연수 N의 백의 자리 숫자를 a, 십의 자리 숫자를 b, 일의 자리 숫자를 c라 하자. a = c + 1이고 N이 9와 11의 공배수일 때, N을 구하여라.",
        "hint": "9의 배수 판정에는 각 자리 숫자의 합을, 11의 배수 판정에는 교대하는 자리 숫자의 합을 이용하세요.",
        "working": "1. 자리값을 이용하면 9의 배수일 조건은 a + b + c가 9의 배수인 것이고, 11의 배수일 조건은 a − b + c가 11의 배수인 것이다.\n2. S = a + c라 두면 a = c + 1이므로 S = 2c + 1이고 1 ≤ S ≤ 17이다. 따라서 S − b는 −8 이상 17 이하이므로, 11의 배수인 S − b는 0 또는 11뿐이다.\n3. S − b = 0이면 b = S이다. 이때 자리 숫자의 합은 2S이며, 1 ≤ S ≤ 17에서 2S가 9의 배수인 경우는 2S = 18뿐이다. 따라서 S = 9, c = 4, a = 5, b = 9이다.\n4. S − b = 11이면 S ≥ 11이고 자리 숫자의 합은 2S − 11이다. 이는 11 이상 23 이하인데, 이 범위의 9의 배수는 18뿐이며 2S − 11 = 18은 정수 S에 대해 불가능하다. 그러므로 유일한 수는 594이다."
      },
      "en": {
        "prompt": "Let a, b, and c be the hundreds, tens, and units digits of a three-digit integer N. If a = c + 1 and N is divisible by both 9 and 11, find N.",
        "hint": "Use the digit-sum test for divisibility by 9 and the alternating-sum test for divisibility by 11.",
        "working": "1. By place value, divisibility by 9 requires a + b + c to be a multiple of 9, and divisibility by 11 requires a − b + c to be a multiple of 11.\n2. Let S = a + c. Since a = c + 1, S = 2c + 1, so 1 ≤ S ≤ 17. Thus S − b is between −8 and 17, and its only possible multiples of 11 are 0 and 11.\n3. If S − b = 0, then b = S and the digit sum is 2S. For 1 ≤ S ≤ 17, the only multiple of 9 that 2S can equal is 18. Hence S = 9, c = 4, a = 5, and b = 9.\n4. If S − b = 11, then S ≥ 11 and the digit sum is 2S − 11, which is between 11 and 23. The only multiple of 9 in that range is 18, but 2S − 11 = 18 has no integer solution for S. Therefore the unique number is 594."
      },
      "zh-Hans": {
        "prompt": "设三位整数 N 的百位、十位、个位数字分别为 a、b、c。若 a = c + 1，且 N 同时是 9 和 11 的倍数，求 N。",
        "hint": "利用 9 的倍数的数字和判定法，以及 11 的倍数的交替和判定法。",
        "working": "1. 根据数位表示，N 是 9 的倍数要求 a + b + c 是 9 的倍数；N 是 11 的倍数要求 a − b + c 是 11 的倍数。\n2. 令 S = a + c。由 a = c + 1 得 S = 2c + 1，因此 1 ≤ S ≤ 17。于是 S − b 在 −8 到 17 之间，它可能是 11 的倍数只有 0 或 11。\n3. 若 S − b = 0，则 b = S，数字和为 2S。在 1 ≤ S ≤ 17 时，2S 能取到的 9 的倍数只有 18。因此 S = 9，c = 4，a = 5，b = 9。\n4. 若 S − b = 11，则 S ≥ 11，数字和为 2S − 11，范围是 11 到 23。此范围内唯一的 9 的倍数是 18，但方程 2S − 11 = 18 对整数 S 无解。因此唯一的数是 594。"
      }
    }
  },
  {
    "number": 9,
    "answer": "5/36",
    "tags": [
      "dice-probability",
      "parity",
      "independent-events"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 6면체 주사위 두 개를 서로 독립적으로 굴린다. 첫 번째 주사위의 눈이 짝수이고, 두 눈의 합이 홀수이며, 적어도 한 주사위의 눈이 5 또는 6일 확률을 구하여라.",
        "hint": "첫 번째 눈이 짝수이고 두 눈의 합이 홀수이면 두 번째 눈은 어떤 홀짝이어야 하는지 먼저 살펴보세요.",
        "working": "1. 두 주사위가 공정하고 서로 독립이므로 가능한 순서쌍은 모두 6 × 6 = 36개이며, 같은 확률로 나온다.\n2. 첫 번째 눈이 짝수이고 합이 홀수이려면 두 번째 눈은 홀수여야 한다. 따라서 후보는 첫 번째 눈 {2, 4, 6}, 두 번째 눈 {1, 3, 5}의 순서쌍이다.\n3. 적어도 한 눈이 5 또는 6인 경우를 나누면, 첫 번째 눈이 6인 순서쌍은 3개이고 두 번째 눈이 5인 순서쌍도 3개이다. (6, 5)가 두 번 세어졌으므로 유리한 순서쌍은 3 + 3 − 1 = 5개이다.\n4. 따라서 구하는 확률은 5/36이다."
      },
      "en": {
        "prompt": "Two fair six-sided dice are rolled independently. Find the probability that the first die shows an even number, the sum of the two numbers is odd, and at least one die shows 5 or 6.",
        "hint": "First determine the parity the second die must show if the first is even and the sum is odd.",
        "working": "1. The independent fair dice give 6 × 6 = 36 equally likely ordered pairs.\n2. If the first result is even and the sum is odd, the second result must be odd. The candidate pairs have first result in {2, 4, 6} and second result in {1, 3, 5}.\n3. For at least one result to be 5 or 6, either the first result is 6 or the second is 5. Each case gives 3 pairs, and (6, 5) is in both cases, so there are 3 + 3 − 1 = 5 favorable pairs.\n4. The probability is 5/36."
      },
      "zh-Hans": {
        "prompt": "两枚公平的六面骰子独立投掷。求以下事件发生的概率：第一枚骰子的点数为偶数，两枚骰子的点数之和为奇数，并且至少有一枚骰子的点数是 5 或 6。",
        "hint": "先判断第一枚点数为偶数且点数和为奇数时，第二枚点数必须是什么奇偶性。",
        "working": "1. 两枚骰子独立且公平，因此共有 6 × 6 = 36 个等可能的有序结果。\n2. 第一枚点数为偶数且点数和为奇数时，第二枚必须为奇数。候选结果中，第一枚在 {2, 4, 6} 内，第二枚在 {1, 3, 5} 内。\n3. 至少有一枚点数是 5 或 6，意味着第一枚为 6 或第二枚为 5。每种情况各有 3 个结果，但 (6, 5) 被重复计算，所以有利结果数为 3 + 3 − 1 = 5。\n4. 所求概率为 5/36。"
      }
    }
  },
  {
    "number": 10,
    "answer": "8",
    "tags": [
      "expected-value",
      "mean"
    ],
    "version": {
      "ko": {
        "prompt": "게임을 할 때 세 봉투 중 하나를 같은 확률로 고른 뒤, 그 봉투 안에서 카드를 한 장 같은 확률로 뽑는다. A 봉투에는 0점과 6점 카드가 한 장씩, B 봉투에는 2점, 4점, 6점 카드가 한 장씩, C 봉투에는 x점 카드가 한 장 들어 있다. 한 번 게임의 점수의 기댓값은 5점이다. x를 구하여라.",
        "hint": "먼저 각 봉투를 골랐을 때의 평균 점수를 구하세요.",
        "working": "1. 세 봉투는 같은 확률로 선택되므로 전체 기댓값은 각 봉투에서 얻는 평균 점수 세 개의 평균이다.\n2. A 봉투의 평균 점수는 (0 + 6) ÷ 2 = 3점이고, B 봉투의 평균 점수는 (2 + 4 + 6) ÷ 3 = 4점이다. C 봉투의 평균 점수는 x점이다.\n3. 따라서 (3 + 4 + x) ÷ 3 = 5이다.\n4. 양변에 3을 곱하면 7 + x = 15이므로 x = 8이다."
      },
      "en": {
        "prompt": "At the start of a game, one of three envelopes is chosen with equal probability. Then one card is chosen uniformly from that envelope. Envelope A contains one card worth 0 points and one worth 6 points; envelope B contains one card each worth 2, 4, and 6 points; envelope C contains one card worth x points. The expected score for one play is 5 points. Find x.",
        "hint": "First find the mean score conditional on choosing each envelope.",
        "working": "1. Since each envelope is equally likely to be chosen, the expected score is the mean of the three envelopes' average scores.\n2. The mean for envelope A is (0 + 6) ÷ 2 = 3 points, and the mean for envelope B is (2 + 4 + 6) ÷ 3 = 4 points. The mean for envelope C is x points.\n3. Therefore, (3 + 4 + x) ÷ 3 = 5.\n4. Multiplying by 3 gives 7 + x = 15, so x = 8."
      },
      "zh-Hans": {
        "prompt": "游戏开始时，以相同的概率选一只信封，再从所选信封中等概率抽一张卡片。A 信封中有一张得 0 分的卡片和一张得 6 分的卡片；B 信封中各有一张得 2 分、4 分和 6 分的卡片；C 信封中有一张得 x 分的卡片。玩一次的期望得分是 5 分，求 x。",
        "hint": "先求选中每只信封时的平均得分。",
        "working": "1. 三只信封被选中的概率相同，所以期望得分等于三只信封各自平均得分的平均数。\n2. A 信封的平均得分是 (0 + 6) ÷ 2 = 3 分，B 信封的平均得分是 (2 + 4 + 6) ÷ 3 = 4 分，C 信封的平均得分是 x 分。\n3. 因此，(3 + 4 + x) ÷ 3 = 5。\n4. 两边乘以 3，得 7 + x = 15，所以 x = 8。"
      }
    }
  },
  {
    "number": 11,
    "answer": "30",
    "tags": [
      "relative-speed",
      "distance-rate-and-time",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "두 항구 P와 Q는 189 km 떨어져 있다. 구조선 A와 B가 같은 시각에 각각 P와 Q에서 출발하여 서로를 향해 일정한 속력으로 이동한다. 3시간 뒤에도 아직 만나지 않았고, 두 구조선 사이의 거리는 27 km이다. A와 B의 속력의 비가 4:5일 때, 더 빠른 구조선의 속력을 km/h로 구하여라.",
        "hint": "두 구조선이 이동한 거리의 합은 두 항구 사이의 거리에서 남은 간격을 뺀 값이다.",
        "working": "1. 두 구조선은 아직 만나지 않았으므로 3시간 동안 간격은 189−27=162 km만큼 줄었다. 따라서 이동한 거리의 합은 162 km이다.\n2. 서로 가까워지는 속력은 162÷3=54 km/h이다. 아직 만나지 않았다는 조건 때문에 간격 감소량은 두 속력의 합에 3시간을 곱한 값이다.\n3. 속력의 비 4:5에서 전체는 9등분이므로 한 부분은 54÷9=6 km/h이다.\n4. 더 빠른 구조선의 속력은 5×6=30 km/h이다."
      },
      "en": {
        "prompt": "Ports P and Q are 189 km apart. Rescue boats A and B leave P and Q, respectively, at the same time and travel toward each other at constant speeds. After 3 hours, they have not yet met and are 27 km apart. If the ratio of A's speed to B's speed is 4:5, find the faster boat's speed in km/h.",
        "hint": "The distance covered together is the original separation minus the remaining gap.",
        "working": "1. Since the boats have not met, their separation has decreased by 189−27=162 km in 3 hours. Thus, together they traveled 162 km.\n2. Their closing speed is 162÷3=54 km/h. Because they have not met, the decrease in separation equals the sum of their speeds multiplied by 3 hours.\n3. The ratio 4:5 has 9 parts altogether, so one part is 54÷9=6 km/h.\n4. The faster boat travels at 5×6=30 km/h."
      },
      "zh-Hans": {
        "prompt": "P港和Q港相距189 km。救援船A和B分别同时从P港和Q港出发，以恒定速度相向而行。3小时后，两船还没有相遇，相距27 km。已知A船与B船的速度之比为4:5，求较快的救援船的速度，单位为km/h。",
        "hint": "两船共行的路程等于原来的距离减去剩余间隔。",
        "working": "1. 两船还没有相遇，所以3小时内间隔缩短了189−27=162 km；两船共行了162 km。\n2. 两船相互接近的速度是162÷3=54 km/h。由于两船尚未相遇，间隔缩短量就是两船速度之和乘以3小时。\n3. 速度比4:5一共分成9份，所以每份是54÷9=6 km/h。\n4. 较快的救援船速度为5×6=30 km/h。"
      }
    }
  },
  {
    "number": 12,
    "answer": "4",
    "tags": [
      "number-base",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "6진법으로 쓴 수 3a24에서 a는 6진법의 한 자리 숫자이다. 이 수를 7로 나누었을 때 나머지가 3이라면, a의 값을 구하여라.",
        "hint": "7을 법으로 보면 6은 −1과 같다.",
        "working": "1. 6≡−1 (mod 7)이므로 3a24의 값은 3×6³+a×6²+2×6+4≡−3+a−2+4=a−1 (mod 7)이다.\n2. 나머지가 3이므로 a−1≡3 (mod 7), 따라서 a≡4 (mod 7)이다.\n3. 6진법의 숫자 a는 0부터 5까지이므로 이 조건을 만족하는 숫자는 4뿐이다.\n4. 따라서 a=4이다."
      },
      "en": {
        "prompt": "The number 3a24 is written in base 6, where a is a base-6 digit. When this number is divided by 7, the remainder is 3. Find a.",
        "hint": "Modulo 7, 6 is congruent to −1.",
        "working": "1. Since 6≡−1 (mod 7), the value of 3a24 is 3×6³+a×6²+2×6+4≡−3+a−2+4=a−1 (mod 7).\n2. The remainder is 3, so a−1≡3 (mod 7), which gives a≡4 (mod 7).\n3. A base-6 digit is between 0 and 5, inclusive, so the only possible digit is 4.\n4. Therefore, a=4."
      },
      "zh-Hans": {
        "prompt": "数3a24用六进制表示，其中a是一个六进制数位。这个数除以7所得的余数是3。求a。",
        "hint": "以7为模时，6与−1同余。",
        "working": "1. 因为6≡−1（模7），所以3a24的数值3×6³+a×6²+2×6+4≡−3+a−2+4=a−1（模7）。\n2. 余数是3，因此a−1≡3（模7），得到a≡4（模7）。\n3. 六进制数位a只能是0到5，所以唯一可能的数位是4。\n4. 因此a=4。"
      }
    }
  },
  {
    "number": 13,
    "answer": "1/2",
    "tags": [
      "basic-probability",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 숫자 1, 2, 3, 4, 5, 6이 각각 적힌 타일 6개 중에서 3개를 한꺼번에 무작위로 고른다. 고른 세 타일에 적힌 숫자의 합이 짝수일 확률을 구하여라.",
        "hint": "뽑힌 타일 중 홀수 숫자가 몇 개인지에 따라 나누어 세어 보아라.",
        "working": "1. 전체 경우의 수는 6개 중 3개를 고르는 조합의 수로, 20이다.\n2. 합이 짝수이려면 홀수 숫자가 0개 또는 2개여야 한다. 홀수 숫자가 0개인 경우는 1가지이고, 2개인 경우는 홀수 3개 중 2개와 짝수 3개 중 1개를 골라 3×3=9가지이다.\n3. 세 타일 중 홀수 숫자의 개수는 0, 1, 2, 3 중 하나이다. 이 가운데 0개와 2개만 합이 짝수이므로 유리한 경우는 1+9=10가지이다.\n4. 따라서 확률은 10/20=1/2이다."
      },
      "en": {
        "prompt": "Six tiles are labeled with the distinct numbers 1, 2, 3, 4, 5, and 6. Three tiles are chosen uniformly at random at once. Find the probability that the sum of their numbers is even.",
        "hint": "Count selections according to how many odd-numbered tiles they contain.",
        "working": "1. There are 20 ways to choose 3 tiles from 6.\n2. For the sum to be even, the selection must contain 0 or 2 odd numbers. There is 1 way to choose 0 odd numbers, and there are 3×3=9 ways to choose 2 odd numbers and 1 even number.\n3. The number of odd tiles chosen can only be 0, 1, 2, or 3. Only 0 and 2 give an even sum, so there are 1+9=10 favorable selections.\n4. The probability is 10/20=1/2."
      },
      "zh-Hans": {
        "prompt": "有6块牌，分别写着互不相同的数字1、2、3、4、5、6。一次随机选出3块牌。求这3块牌上的数字之和为偶数的概率。",
        "hint": "按选出的奇数牌数量分类计数。",
        "working": "1. 从6块牌中选3块，共有20种选法。\n2. 数字和为偶数时，选出的奇数必须有0个或2个。选0个奇数有1种选法；选2个奇数和1个偶数有3×3=9种选法。\n3. 选出的奇数牌数量只能是0、1、2或3。只有0个和2个奇数时，数字和才是偶数，因此有利的选法共1+9=10种。\n4. 所求概率是10/20=1/2。"
      }
    }
  },
  {
    "number": 14,
    "answer": "9",
    "tags": [
      "absolute-value",
      "system-of-equations",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y가 |x−2|+y=1, x+|y+1|=8을 만족한다. x−y의 값을 구하여라.",
        "hint": "절댓값 안의 식을 각각 0의 기준으로 옮겨 부호를 나누어라.",
        "working": "1. u=x−2, v=y+1로 두면 |u|+v=2, u+|v|=6이 된다. 이때 x=u+2, y=v−1이다.\n2. u≥0, v≥0이면 두 식 모두 u+v의 값이 2와 6이어야 하므로 모순이다. u≥0, v<0이면 u+v=2, u−v=6이므로 u=4, v=−2이며 부호 조건도 만족한다.\n3. u<0, v≥0이면 두 식을 더해 v=4, u=2가 되어 u<0에 어긋난다. u<0, v<0이면 첫 식에서 u−v=−2, 둘째 식에서 u−v=6이 되어 모순이다. 이 네 부호 영역은 모든 실수 u, v를 빠짐없이 나눈다.\n4. 따라서 x=6, y=−3이고 x−y=9이다."
      },
      "en": {
        "prompt": "Real numbers x and y satisfy |x−2|+y=1 and x+|y+1|=8. Find x−y.",
        "hint": "Shift the expressions inside the absolute values so their signs divide the cases.",
        "working": "1. Let u=x−2 and v=y+1. Then |u|+v=2 and u+|v|=6, with x=u+2 and y=v−1.\n2. If u≥0 and v≥0, the equations require u+v to equal both 2 and 6, which is impossible. If u≥0 and v<0, the equations become u+v=2 and u−v=6, giving u=4 and v=−2, which satisfy these signs.\n3. If u<0 and v≥0, adding the equations gives v=4 and u=2, contradicting u<0. If u<0 and v<0, the first equation gives u−v=−2 while the second gives u−v=6, a contradiction. These four sign regions cover every real pair (u,v).\n4. Thus x=6 and y=−3, so x−y=9."
      },
      "zh-Hans": {
        "prompt": "实数x、y满足|x−2|+y=1和x+|y+1|=8。求x−y。",
        "hint": "平移绝对值内的表达式，再按它们的正负分类。",
        "working": "1. 令u=x−2，v=y+1，则|u|+v=2，u+|v|=6，并且x=u+2，y=v−1。\n2. 若u≥0且v≥0，两式要求u+v同时等于2和6，矛盾。若u≥0且v<0，两式化为u+v=2和u−v=6，解得u=4、v=−2，符合符号条件。\n3. 若u<0且v≥0，两式相加得v=4、u=2，与u<0矛盾。若u<0且v<0，第一式给出u−v=−2，第二式给出u−v=6，矛盾。这四种符号情况涵盖所有实数对(u，v)。\n4. 因此x=6，y=−3，所以x−y=9。"
      }
    }
  },
  {
    "number": 15,
    "answer": "16",
    "tags": [
      "circumcircle-circumcenter-and-circumradius",
      "cyclic-quadrilateral",
      "tangent-line",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "사각형 ABCD는 중심이 O인 원에 내접하고, ∠ABC=90°, AB=8, BC=4이다. A에서 그은 원의 접선이 직선 BC와 T에서 만나며, B는 T와 C 사이에 있다. BT의 길이를 구하여라.",
        "hint": "먼저 원의 지름이 되는 현을 찾아라.",
        "working": "1. 원에 내접하는 사각형에서 ∠ABC=90°이므로 AC는 원의 지름이고 O는 AC의 중점이다. 피타고라스 정리에 따라 AC=√(8²+4²)=4√5이고, OA=2√5이다.\n2. 접선 AT는 반지름 OA에 수직이므로 AC에도 수직이다. 따라서 △ABC와 △TAC는 각각 B와 A에서 직각이고, C의 각이 같아 서로 닮음이다. 그러므로 AT/AB=AC/BC이다.\n3. AT=8×(4√5)/4=8√5이다.\n4. AB는 BC에 수직이고 BT는 직선 BC 위에 있으므로 △ABT는 B에서 직각이다. 피타고라스 정리로 BT²=(8√5)²−8²=256이다. B가 T와 C 사이에 있으므로 BT는 양수이며, BT=16이다."
      },
      "en": {
        "prompt": "Quadrilateral ABCD is cyclic with circumcenter O. Given that ∠ABC=90°, AB=8, and BC=4, the tangent to the circumcircle at A meets line BC at T, with B between T and C. Find the length BT.",
        "hint": "First identify the chord that is a diameter of the circle.",
        "working": "1. Since ABCD is cyclic and ∠ABC=90°, AC is a diameter, so O is the midpoint of AC. By the Pythagorean theorem, AC=√(8²+4²)=4√5 and OA=2√5.\n2. The tangent AT is perpendicular to radius OA, and hence to AC. Triangles ABC and TAC are right triangles and have the same angle at C, so they are similar. Thus AT/AB=AC/BC.\n3. Therefore AT=8×(4√5)/4=8√5.\n4. AB is perpendicular to BC, and BT lies on line BC, so triangle ABT is right at B. By the Pythagorean theorem, BT²=(8√5)²−8²=256. Since B lies between T and C, BT is positive, so BT=16."
      },
      "zh-Hans": {
        "prompt": "四边形ABCD内接于圆，圆心为O。已知∠ABC=90°、AB=8、BC=4。过A点的圆的切线与直线BC交于T，且B在T与C之间。求线段BT的长度。",
        "hint": "先找出圆的一条直径。",
        "working": "1. 四边形ABCD内接于圆，且∠ABC=90°，所以AC是圆的直径，O是AC的中点。由勾股定理，AC=√(8²+4²)=4√5，OA=2√5。\n2. 切线AT垂直于半径OA，因此也垂直于AC。三角形ABC与三角形TAC都是直角三角形，且C角相同，所以两三角形相似。因此AT/AB=AC/BC。\n3. 所以AT=8×(4√5)/4=8√5。\n4. AB垂直于BC，且BT在线BC上，所以三角形ABT在B点是直角三角形。由勾股定理，BT²=(8√5)²−8²=256。因为B在T与C之间，BT为正，故BT=16。"
      }
    }
  },
  {
    "number": 16,
    "answer": "12",
    "tags": [
      "floor-and-ceiling-functions",
      "symmetry-algebra"
    ],
    "version": {
      "ko": {
        "prompt": "방정식 t² − 6t + 7 = 0의 두 실근을 x, y라 하자. ⌊u⌋는 u 이하의 가장 큰 정수이고, ⌈u⌉는 u 이상의 가장 작은 정수이다. ⌊x⌋ + ⌈x⌉ + ⌊y⌋ + ⌈y⌉의 값을 구하여라.",
        "hint": "식을 3을 중심으로 대칭인 제곱식으로 바꾸어 두 근의 위치를 찾아보자.",
        "working": "1. t² − 6t + 7 = 0은 (t − 3)² = 2와 같으므로 두 근은 3 − √2와 3 + √2이다. 이 두 근은 3을 중심으로 대칭이다.\n2. 1 < √2 < 2이므로 1 < 3 − √2 < 2이고 4 < 3 + √2 < 5이다. 이로써 두 근을 모두 찾았고, 각각의 정수 구간도 정해졌다.\n3. 따라서 3 − √2의 내림값과 올림값은 각각 1, 2이고, 3 + √2의 내림값과 올림값은 각각 4, 5이다.\n4. 구하는 합은 1 + 2 + 4 + 5 = 12이다."
      },
      "en": {
        "prompt": "Let x and y be the two real roots of t² − 6t + 7 = 0. Let ⌊u⌋ be the greatest integer less than or equal to u, and ⌈u⌉ the least integer greater than or equal to u. Find ⌊x⌋ + ⌈x⌉ + ⌊y⌋ + ⌈y⌉.",
        "hint": "Rewrite the equation as a square centered at 3, then locate both roots.",
        "working": "1. The equation t² − 6t + 7 = 0 is equivalent to (t − 3)² = 2, so its roots are 3 − √2 and 3 + √2. They are symmetric about 3.\n2. Since 1 < √2 < 2, we have 1 < 3 − √2 < 2 and 4 < 3 + √2 < 5. These are both roots, and their integer intervals are determined.\n3. Thus the floor and ceiling of 3 − √2 are 1 and 2, while those of 3 + √2 are 4 and 5.\n4. The required sum is 1 + 2 + 4 + 5 = 12."
      },
      "zh-Hans": {
        "prompt": "设 x 和 y 是方程 t² − 6t + 7 = 0 的两个实根。⌊u⌋表示不超过 u 的最大整数，⌈u⌉表示不小于 u 的最小整数。求 ⌊x⌋ + ⌈x⌉ + ⌊y⌋ + ⌈y⌉。",
        "hint": "把方程改写成以 3 为对称中心的平方形式，再确定两个根的位置。",
        "working": "1. 方程 t² − 6t + 7 = 0 等价于 (t − 3)² = 2，所以两个根是 3 − √2 和 3 + √2，它们关于 3 对称。\n2. 因为 1 < √2 < 2，所以 1 < 3 − √2 < 2，且 4 < 3 + √2 < 5。两个根都已确定，其所在的整数区间也随之确定。\n3. 因此，3 − √2 的下取整和上取整分别为 1 和 2；3 + √2 的下取整和上取整分别为 4 和 5。\n4. 所求和为 1 + 2 + 4 + 5 = 12。"
      }
    }
  },
  {
    "number": 17,
    "answer": "4",
    "tags": [
      "coordinate-geometry",
      "regular-polygon",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "정육각형 ABCDEF의 꼭짓점은 반시계 방향 순서이고, O는 중심이다. A는 O의 바로 오른쪽에 있다. A와 C의 x좌표가 각각 8과 2일 때, O의 x좌표를 구하여라.",
        "hint": "정육각형의 한 변의 길이를 s, 중심의 x좌표를 h라 두고 두 좌표 조건을 연립하자.",
        "working": "1. 정육각형에서는 중심에서 꼭짓점까지의 거리가 한 변의 길이와 같다. 한 변의 길이를 s, O의 x좌표를 h라 하면 A의 x좌표는 h + s이다.\n2. C는 A에서 반시계 방향으로 두 꼭짓점 떨어져 있어 중심각이 120°이다. 따라서 C의 x좌표는 h − s/2이다.\n3. 주어진 조건은 h + s = 8, h − s/2 = 2이다. 두 식을 빼면 3s/2 = 6이므로 s = 4이고, h = 4이다.\n4. 이 연립방정식은 s와 h를 하나씩 결정하므로 가능한 중심의 x좌표는 4뿐이다."
      },
      "en": {
        "prompt": "The vertices of regular hexagon ABCDEF are named in counterclockwise order, and O is its center. A is directly to the right of O. The x-coordinates of A and C are 8 and 2, respectively. Find the x-coordinate of O.",
        "hint": "Let s be the side length and h the x-coordinate of the center, then use the two coordinate conditions.",
        "working": "1. In a regular hexagon, the distance from the center to a vertex equals the side length. Let the side length be s and the x-coordinate of O be h. Then A has x-coordinate h + s.\n2. C is two vertices counterclockwise from A, so its central angle from A is 120°. Its x-coordinate is therefore h − s/2.\n3. The given conditions yield h + s = 8 and h − s/2 = 2. Subtracting the equations gives 3s/2 = 6, so s = 4 and h = 4.\n4. This system determines s and h uniquely, so 4 is the only possible x-coordinate of the center."
      },
      "zh-Hans": {
        "prompt": "正六边形 ABCDEF 的顶点按逆时针顺序排列，O 是它的中心，A 位于 O 的正右方。A 和 C 的 x 坐标分别为 8 和 2。求 O 的 x 坐标。",
        "hint": "设边长为 s，中心的 x 坐标为 h，再利用两个坐标条件列方程。",
        "working": "1. 正六边形中，中心到顶点的距离等于边长。设边长为 s，O 的 x 坐标为 h，则 A 的 x 坐标是 h + s。\n2. 从 A 沿逆时针方向数两个顶点到 C，因此它们对应的圆心角为 120°。所以 C 的 x 坐标是 h − s/2。\n3. 根据题意有 h + s = 8，h − s/2 = 2。两式相减得 3s/2 = 6，因此 s = 4，h = 4。\n4. 这组方程唯一确定 s 和 h，所以中心的 x 坐标只能是 4。"
      }
    }
  },
  {
    "number": 18,
    "answer": "240",
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 여섯 명 A, B, C, D, E, F가 왼쪽부터 1번부터 6번까지 번호가 붙은 좌석에 한 명씩 앉는다. C는 짝수 번호 좌석에 앉고, A와 B는 서로 이웃하지 않는다. 조건을 만족하는 좌석 배치 수를 구하여라.",
        "hint": "C가 앉을 수 있는 세 좌석을 나누어, 남은 좌석에서 A와 B가 이웃할 수 있는 쌍의 수를 세자.",
        "working": "1. C의 좌석은 2, 4, 6번뿐이다. 이 세 경우는 서로 겹치지 않고 모든 가능한 좌석을 포함한다.\n2. C의 자리를 하나 고정하면 나머지 다섯 명을 배치하는 방법은 5! = 120가지이다. 남은 자리에서 서로 이웃한 좌석 쌍의 수는 C가 2번이면 3쌍, 4번이면 3쌍, 6번이면 4쌍이다.\n3. 이웃한 한 쌍에 A와 B를 놓는 방법은 2가지이고, 나머지 세 사람을 놓는 방법은 3!가지이므로 각 쌍마다 2 × 3! = 12가지이다. 서로 다른 좌석 쌍에 A와 B가 동시에 이웃해 있을 수는 없으므로, 제외할 배치 수는 각각 36, 36, 48이다.\n4. 따라서 각 경우에 가능한 배치 수는 각각 84, 84, 72이고, 전체는 84 + 84 + 72 = 240가지이다."
      },
      "en": {
        "prompt": "Six distinct people A, B, C, D, E, and F sit one per seat in seats 1 through 6, from left to right. C must sit in an even-numbered seat, and A and B must not sit next to each other. How many seating arrangements satisfy these conditions?",
        "hint": "Split into the three possible seats for C, and count the adjacent seat pairs left for A and B.",
        "working": "1. C can sit only in seat 2, 4, or 6. These cases are disjoint and cover every allowed seat for C.\n2. With C fixed, the other five people can be seated in 5! = 120 ways. Among the remaining seats, the number of adjacent pairs is 3 if C is in seat 2, 3 if C is in seat 4, and 4 if C is in seat 6.\n3. For any one such pair, A and B can fill it in 2 ways, and the other three people can be arranged in 3! ways, giving 2 × 3! = 12 arrangements. A and B cannot occupy two different adjacent pairs at once, so the numbers to exclude are 36, 36, and 48, respectively.\n4. The valid counts for the three cases are 84, 84, and 72. Their sum is 84 + 84 + 72 = 240."
      },
      "zh-Hans": {
        "prompt": "六位不同的人 A、B、C、D、E、F 分别坐在从左到右编号为 1 至 6 的座位上，每个座位坐一人。C 必须坐偶数号座位，A 和 B 不能相邻。满足条件的坐法有多少种？",
        "hint": "按 C 的三个可能座位分类，并统计剩余座位中可供 A、B 相邻就坐的座位对。",
        "working": "1. C 只能坐 2、4、6 号座位。这三种情况互不重叠，并涵盖 C 的所有可选座位。\n2. 固定 C 的座位后，其余五人有 5! = 120 种排法。剩余座位中的相邻座位对数分别为：C 坐 2 号时 3 对，坐 4 号时 3 对，坐 6 号时 4 对。\n3. 对于任意一对相邻座位，A、B 有 2 种坐法，另外三人有 3! 种排法，所以每对对应 2 × 3! = 12 种安排。A、B 不可能同时占据两对不同的相邻座位，因此三种情况需分别排除 36、36、48 种。\n4. 三种情况各有 84、84、72 种符合条件的安排。总数为 84 + 84 + 72 = 240 种。"
      }
    }
  },
  {
    "number": 19,
    "answer": "8",
    "tags": [
      "area-decomposition",
      "circle-area"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 각각 4인 두 원판의 중심 사이 거리가 4√2이다. 두 원판의 공통 부분 넓이를 A라 하자. A를 aπ + b 꼴로 나타내되 a와 b는 유리수라고 하자. π의 계수 a를 구하여라.",
        "hint": "공통 현을 기준으로 공통 부분을 두 원형 조각으로 나누어 보자.",
        "working": "1. 두 중심을 잇는 선분의 중점에서 공통 현까지의 수직거리는 4√2/2 = 2√2이다. 각 중심에서 공통 현까지의 거리는 2√2이고, 반 현의 길이는 √(4² − (2√2)²) = 2√2이다.\n2. 따라서 각 중심에서 공통 현의 양 끝점으로 이은 반지름은 이등변 직각삼각형을 만든다. 중심각은 90°이므로 공통 부분은 두 개의 90° 부채꼴에서 각각 삼각형 하나를 뺀 넓이로 분해된다. 두 원은 서로 다른 두 점에서 만나므로 이 두 원형 조각이 공통 부분 전체이다.\n3. 부채꼴 하나의 넓이는 (1/4)π·4²=4π이다. 삼각형 하나에서는 길이가 4인 두 반지름이 직각을 이루므로 넓이가 ½·4·4=8이다. 따라서 겹친 부분의 넓이는 A=2(4π−8)=8π−16이다.\n4. 그러므로 a = 8이다."
      },
      "en": {
        "prompt": "Two disks each have radius 4, and the distance between their centers is 4√2. Let A be the area common to both disks. Write A in the form aπ + b, where a and b are rational numbers. Find the coefficient a.",
        "hint": "Split the overlap along its common chord into two circular segments.",
        "working": "1. The common chord is 2√2 from each center, since it lies on the perpendicular bisector of the segment joining the centers. Half the chord has length √(4² − (2√2)²) = 2√2.\n2. The radii from either center to the chord endpoints form an isosceles right triangle, so each corresponding central angle is 90°. The overlap is made of two 90° sectors, each with one triangle removed. The circles meet at exactly two points, so these two segments make up the entire overlap.\n3. Each sector has area (1/4)π·4²=4π. The two radii forming the legs of each right triangle are both 4, so each triangle has area ½·4·4=8. Thus A=2(4π−8)=8π−16.\n4. Therefore, a = 8."
      },
      "zh-Hans": {
        "prompt": "两个圆盘的半径都是 4，圆心距离为 4√2。设两个圆盘的公共部分面积为 A。将 A 写成 aπ + b 的形式，其中 a、b 均为有理数。求 π 的系数 a。",
        "hint": "沿公共弦把重叠部分分成两个圆弓形来计算。",
        "working": "1. 公共弦位于两圆心连线的垂直平分线上，因此它到每个圆心的距离为 4√2/2 = 2√2。半条公共弦的长度为 √(4² − (2√2)²) = 2√2。\n2. 从任一圆心连到公共弦两端的半径构成等腰直角三角形，所以相应的圆心角为 90°。重叠部分由两个 90° 扇形各减去一个三角形组成。两圆恰好交于两个点，因此这两个圆弓形构成全部公共部分。\n3. 每个扇形的面积为 (1/4)π·4²=4π。每个直角三角形的两条直角边都是长为 4 的半径，因此三角形面积为 ½·4·4=8。所以 A=2(4π−8)=8π−16。\n4. 所以 a = 8。"
      }
    }
  },
  {
    "number": 20,
    "answer": "34",
    "tags": [
      "quadratic",
      "inequality",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y가 3 ≤ x ≤ 5, 3 ≤ y ≤ 5, x + y = 8을 만족한다. x² + y²의 최댓값을 구하여라.",
        "hint": "x와 y를 4에서 얼마나 떨어져 있는지 나타내면 가능한 범위와 경계값을 바로 볼 수 있다.",
        "working": "1. x + y = 8이므로 x = 4 + t, y = 4 − t라 둘 수 있다. 주어진 범위에서 −1 ≤ t ≤ 1이다.\n2. x² + y² = (4 + t)² + (4 − t)² = 32 + 2t²이다.\n3. −1 ≤ t ≤ 1이므로 t² ≤ 1이고, 따라서 x² + y² ≤ 34이다. 등호는 t = −1 또는 t = 1일 때 성립한다.\n4. 두 경계 경우는 각각 (x, y) = (3, 5), (5, 3)이며 모두 조건을 만족한다. 그러므로 최댓값은 34이다."
      },
      "en": {
        "prompt": "Real numbers x and y satisfy 3 ≤ x ≤ 5, 3 ≤ y ≤ 5, and x + y = 8. Find the maximum value of x² + y².",
        "hint": "Express x and y as deviations from 4 to identify the allowed range and its boundary cases.",
        "working": "1. Since x + y = 8, write x = 4 + t and y = 4 − t. The given bounds imply −1 ≤ t ≤ 1.\n2. Then x² + y² = (4 + t)² + (4 − t)² = 32 + 2t².\n3. Because −1 ≤ t ≤ 1, we have t² ≤ 1, so x² + y² ≤ 34. Equality is possible only when t = −1 or t = 1.\n4. These boundary cases give (x, y) = (3, 5) and (5, 3), and both satisfy the conditions. Thus the maximum is 34."
      },
      "zh-Hans": {
        "prompt": "实数 x、y 满足 3 ≤ x ≤ 5、3 ≤ y ≤ 5 且 x + y = 8。求 x² + y² 的最大值。",
        "hint": "把 x 和 y 表示为相对于 4 的偏差，就能看出取值范围和边界情况。",
        "working": "1. 由于 x + y = 8，可设 x = 4 + t，y = 4 − t。由题目给出的范围可得 −1 ≤ t ≤ 1。\n2. 因此 x² + y² = (4 + t)² + (4 − t)² = 32 + 2t²。\n3. 因为 −1 ≤ t ≤ 1，所以 t² ≤ 1，从而 x² + y² ≤ 34。只有 t = −1 或 t = 1 时等号成立。\n4. 这两个边界情况分别对应 (x, y) = (3, 5) 和 (5, 3)，且都满足条件。因此最大值是 34。"
      }
    }
  },
  {
    "number": 21,
    "answer": "5/6",
    "tags": [
      "combinations",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "은색 토큰 4개와 구리색 토큰 5개가 든 주머니에서 토큰 3개를 한꺼번에 뽑는다. 가능한 3개짜리 토큰 묶음은 모두 같은 확률로 선택된다. 뽑은 토큰에 두 색이 모두 포함될 확률을 기약분수로 구하여라.",
        "hint": "전체 경우의 수를 세고, 두 색이 모두 나오는 경우를 색의 구성에 따라 나누어 세어라.",
        "working": "1. 전체 경우의 수는 토큰 9개 중 3개를 고르는 수이므로 84이다.\n2. 은색 1개와 구리색 2개를 고르는 경우는 4 × 10 = 40가지이고, 은색 2개와 구리색 1개를 고르는 경우는 6 × 5 = 30가지이다. 두 색이 모두 나오는 경우는 이 두 경우뿐이다.\n3. 따라서 확률은 70/84 = 5/6이다."
      },
      "en": {
        "prompt": "A bag contains 4 silver tokens and 5 copper tokens. Three tokens are drawn at once, with every 3-token subset equally likely. Find the probability that both colors are represented, and give your answer as a fraction in lowest terms.",
        "hint": "Count all possible groups, then split the favorable groups by how many tokens of each color they contain.",
        "working": "1. The total number of groups is the number of ways to choose 3 of the 9 tokens, which is 84.\n2. Choosing 1 silver and 2 copper tokens gives 4 × 10 = 40 groups; choosing 2 silver and 1 copper gives 6 × 5 = 30. These are the only groups containing both colors.\n3. The probability is therefore 70/84 = 5/6."
      },
      "zh-Hans": {
        "prompt": "袋中有4枚银色筹码和5枚铜色筹码。一次同时随机取出3枚，所有由3枚筹码组成的子集等可能。求取出的筹码中两种颜色都出现的概率，并用最简分数表示。",
        "hint": "先数出所有可能的取法，再按两种颜色的数量分情况计算符合条件的取法。",
        "working": "1. 从9枚筹码中取3枚，共有84种取法。\n2. 取1枚银色和2枚铜色有4 × 10 = 40种；取2枚银色和1枚铜色有6 × 5 = 30种。这两种情况恰好涵盖了两种颜色都出现的所有取法。\n3. 所求概率为70/84 = 5/6。"
      }
    }
  },
  {
    "number": 22,
    "answer": "32/3",
    "tags": [
      "3d-geometry",
      "cone",
      "sphere",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 3인 구를 생각하자. 구에 내접하는 직원뿔의 꼭짓점은 구면 위에 있고, 밑면 원둘레도 구면 위에 있으며, 밑면은 원뿔의 축에 수직이다. 이런 원뿔들의 부피 중 최댓값에서 π의 유리수 계수는 얼마인가?",
        "hint": "원뿔의 높이를 h라 두면 밑면의 높이는 구의 중심을 기준으로 3-h이다.",
        "working": "1. 회전대칭을 이용해 구의 중심을 원점, 원뿔의 축을 z축, 꼭짓점을 z=3인 점으로 둘 수 있다.\n2. 원뿔의 높이를 h라 하면 0<h<6이고 밑면은 z=3-h인 평면에 있다. 밑면 반지름을 r이라 할 때 구의 방정식으로부터 r²+(3-h)²=9이므로 r²=6h-h²이다.\n3. 부피를 V라 하면 V/π = r²h/3 = h²(6-h)/3이다.\n4. 32/3 - V/π = (h-4)²(h+2)/3 ≥ 0이다. h=4는 가능하므로 최댓값에서 π의 계수는 32/3이다."
      },
      "en": {
        "prompt": "A sphere has radius 3. Consider right circular cones whose vertex lies on the sphere, whose base circle lies on the sphere, and whose base plane is perpendicular to the cone's axis. What is the rational coefficient of π in the greatest volume among these cones?",
        "hint": "Let h be the cone's height; the base plane is then 3-h units from the sphere's center along the axis.",
        "working": "1. By rotational symmetry, place the sphere's center at the origin, the cone's axis on the z-axis, and its vertex at z=3.\n2. Let the cone's height be h, where 0<h<6. Its base is in the plane z=3-h. If its base radius is r, the sphere equation gives r²+(3-h)²=9, so r²=6h-h².\n3. If V is the volume, then V/π = r²h/3 = h²(6-h)/3.\n4. We have 32/3 - V/π = (h-4)²(h+2)/3 ≥ 0. Equality is possible at h=4, so the greatest volume has coefficient 32/3 for π."
      },
      "zh-Hans": {
        "prompt": "一个球的半径为3。考虑内接于该球的直圆锥：圆锥顶点在球面上，底面圆周也在球面上，且底面所在平面垂直于圆锥的轴。在这类圆锥中，最大体积里π的有理数系数是多少？",
        "hint": "设圆锥高为h，则沿轴方向量起，底面平面距球心为3-h。",
        "working": "1. 利用旋转对称性，可设球心为原点、圆锥轴为z轴，并将顶点取在z=3处。\n2. 设圆锥高为h，则0<h<6，底面位于平面z=3-h。若底圆半径为r，由球面方程得r²+(3-h)²=9，所以r²=6h-h²。\n3. 设体积为V，则V/π = r²h/3 = h²(6-h)/3。\n4. 有32/3 - V/π = (h-4)²(h+2)/3 ≥ 0，且h=4时等号成立。因此最大体积中π的系数是32/3。"
      }
    }
  },
  {
    "number": 23,
    "answer": "12",
    "tags": [
      "factor-counting",
      "recursion",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n₀에서 시작하는 계수기가 매 라운드 현재 수를 두 배로 한 뒤 3을 더한 수를 표시한다. 이 과정을 정확히 5회 한 뒤 표시값이 2013이다. 처음 수 n₀의 양의 약수는 몇 개인가?",
        "hint": "각 라운드를 거꾸로 되돌릴 때는 현재 수에서 3을 뺀 다음 2로 나누어라.",
        "working": "1. 마지막 표시값 2013에서 거꾸로 계산하면 (2013-3)/2=1005, 이어서 501, 249, 123, 60을 얻는다. 따라서 n₀=60이다.\n2. 실제로 60에서 시작하면 123, 249, 501, 1005, 2013으로 이어져 다섯 번의 규칙 적용과 맞는다.\n3. 60=2² × 3 × 5이므로 양의 약수의 수는 (2+1)(1+1)(1+1)=12이다."
      },
      "en": {
        "prompt": "A counter starts with a positive integer n₀. At each round, its reading is doubled and then increased by 3. After exactly 5 rounds, the reading is 2013. How many positive divisors does the initial number n₀ have?",
        "hint": "Undo each round in reverse order by subtracting 3 and then dividing by 2.",
        "working": "1. Working backward from 2013 gives (2013-3)/2=1005, then 501, 249, 123, and 60. Thus n₀=60.\n2. Starting at 60 and applying the rule gives 123, 249, 501, 1005, 2013, confirming the five rounds.\n3. Since 60=2² × 3 × 5, its number of positive divisors is (2+1)(1+1)(1+1)=12."
      },
      "zh-Hans": {
        "prompt": "一个计数器从正整数n₀开始。每一轮都把当前读数乘2再加3。恰好进行5轮后，读数为2013。初始数n₀有多少个正因数？",
        "hint": "按相反顺序撤销每一轮：先减3，再除以2。",
        "working": "1. 从2013倒推，先算(2013-3)/2=1005，继续得到501、249、123、60。因此n₀=60。\n2. 从60开始依次按规则计算，读数为123、249、501、1005、2013，确实经过5轮。\n3. 因为60=2² × 3 × 5，正因数个数为(2+1)(1+1)(1+1)=12。"
      }
    }
  },
  {
    "number": 24,
    "answer": "720",
    "tags": [
      "arrangements-with-restrictions",
      "cube-geometry",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 표식 A, B, C, D를 고정된 정육면체의 서로 다른 꼭짓점 네 곳에 놓는다. 점유된 네 꼭짓점 사이의 여섯 쌍 중, 정육면체의 모서리 양 끝인 쌍이 정확히 두 쌍이어야 한다. 꼭짓점 배정이 다르면 서로 다른 배치로 셀 때 가능한 배치 수를 구하여라.",
        "hint": "꼭짓점을 0-1 좌표로 나타내고 좌표 합의 홀짝으로 나누면 모서리는 항상 서로 다른 홀짝을 잇는다.",
        "working": "1. 꼭짓점을 좌표 합이 짝수인 쪽과 홀수인 쪽으로 나누고, 점유된 짝수 쪽 꼭짓점의 수를 m이라 하자. m=0,1,2,3,4가 모든 경우이다.\n2. m=0 또는 4이면 모서리가 없다. m=1이면 한 꼭짓점은 4가지로 고를 수 있고, 그 꼭짓점의 이웃 3개 중 정확히 2개를 골라야 하므로 4 × 3=12개의 꼭짓점 집합이 있다. m=3인 경우도 대칭적으로 12개이다.\n3. m=2이면 짝수 쪽 두 꼭짓점은 6가지로 고른다. 이 두 꼭짓점은 각각 두 공통 이웃과 하나씩의 서로 다른 이웃을 갖는다. 정확히 모서리 두 개가 생기려면 서로 다른 이웃 두 개를 골라야 하므로 각 쌍마다 선택은 하나뿐이다. 이 경우는 6개이다.\n4. 따라서 조건을 만족하는 꼭짓점 집합은 12+12+6=30개이다. 각 집합에 서로 다른 표식 네 개를 놓는 방법은 4!=24가지이므로 전체 배치 수는 30 × 24=720이다."
      },
      "en": {
        "prompt": "Place four distinct markers A, B, C, and D on four different vertices of a fixed cube. Among the six pairs of occupied vertices, exactly two pairs must be endpoints of cube edges. Count placements that differ in which vertex holds a marker as different.",
        "hint": "Label the vertices with 0-1 coordinates and split them by the parity of the coordinate sum; every edge joins opposite parities.",
        "working": "1. Split the vertices into even- and odd-parity classes, and let m be the number of occupied even-parity vertices. The cases m=0,1,2,3,4 exhaust all possibilities.\n2. If m=0 or 4, there are no edges. If m=1, choose the lone vertex in 4 ways and choose exactly 2 of its 3 neighbors, giving 4 × 3=12 vertex sets. By symmetry, m=3 also gives 12.\n3. If m=2, there are 6 choices for the even-parity pair. The two vertices have two common odd-parity neighbors and one additional neighbor each. To get exactly 2 edges, the selected odd-parity vertices must be those two additional neighbors; this gives one set for each pair, or 6 sets.\n4. Thus there are 12+12+6=30 eligible vertex sets. The four distinct markers can be assigned to each set in 4!=24 ways, for 30 × 24=720 placements."
      },
      "zh-Hans": {
        "prompt": "把四个互不相同的标记A、B、C、D分别放在一个固定立方体的四个不同顶点上。被占据的四个顶点之间共有六对，要求其中恰有两对是某条立方体棱的两个端点。只要标记所在顶点不同，就算不同摆法。求摆法总数。",
        "hint": "用0-1坐标表示顶点，并按坐标和的奇偶性分类；每条棱都连接奇偶性不同的两个顶点。",
        "working": "1. 将顶点分成坐标和为偶数与为奇数两类，设被占据的偶数类顶点有m个。m=0、1、2、3、4涵盖所有情况。\n2. 若m=0或4，则没有棱连接被占据的顶点。若m=1，单个顶点有4种选法；再从它的3个相邻顶点中恰选2个，共有4 × 3=12组顶点。由对称性，m=3时也有12组。\n3. 若m=2，偶数类顶点对有6种选法。这两个顶点有两个共同的奇数类邻点，并且各有一个不同的邻点。要恰有两条棱连接被占据的顶点，奇数类顶点必须选这两个不同的邻点。因此每一对只对应1组，共6组。\n4. 符合条件的顶点组共有12+12+6=30组。每组顶点可放置四个不同标记的方法有4!=24种，所以摆法总数为30 × 24=720。"
      }
    }
  },
  {
    "number": 25,
    "answer": "441/4",
    "tags": [
      "quadratic",
      "function",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "충분히 긴 곧은 기존 벽을 따라 서로 합동인 직사각형 우리 세 개를 나란히 만든다. 벽에는 울타리가 필요 없고, 42m의 울타리는 앞쪽 전체 변과 벽에 수직인 네 구간(양 끝의 두 변과 내부 칸막이 두 개)에만 사용한다. 세 우리 전체 넓이의 최댓값을 제곱미터 단위의 기약분수로 구하여라.",
        "hint": "우리의 깊이를 x라 하고, 앞쪽 전체 길이를 하나의 변수로 두어 울타리 길이 조건을 써라.",
        "working": "1. 각 우리의 깊이를 x, 앞쪽 전체 길이를 L이라 두면 4x+L=42이고 전체 넓이는 A(x)=xL=x(42-4x)이다. 가능한 범위는 0<x<21/2이다.\n2. 완전제곱식으로 쓰면 A(x)=-4(x-21/4)²+441/4이다. 따라서 모든 x에서 A(x)≤441/4이다.\n3. x=21/4일 때 L=42-4x=21로 양수이므로 이 값은 가능하다. 따라서 넓이의 최댓값은 441/4제곱미터이다."
      },
      "en": {
        "prompt": "Three congruent rectangular pens are built side by side along a straight existing wall that is long enough. No fence is needed along the wall. Of the 42 meters of fencing, one continuous front edge and the four segments perpendicular to the wall (the two outer sides and two dividers) are fenced. Find the greatest possible total area of the pens in square meters, as a fraction in lowest terms.",
        "hint": "Let x be the depth of each pen and use one variable for the entire front length.",
        "working": "1. Let each pen have depth x and let the total front length be L. The fencing constraint is 4x+L=42, and the total area is A(x)=xL=x(42-4x), with 0<x<21/2.\n2. Completing the square gives A(x)=-4(x-21/4)²+441/4. Thus A(x)≤441/4 for every feasible x.\n3. At x=21/4, the total front length is L=42-4x=21, which is positive and feasible. The greatest total area is therefore 441/4 square meters."
      },
      "zh-Hans": {
        "prompt": "沿一堵足够长的直墙并排建三个全等的长方形围栏。墙边不需要围栏。42米围栏只用于正面整条边，以及垂直于墙的四段（两侧外边和两道隔栏）。求三个围栏总面积的最大值，单位为平方米，并用最简分数表示。",
        "hint": "设每个围栏的深度为x，并把正面总长度作为一个变量。",
        "working": "1. 设每个围栏的深度为x，正面总长度为L，则围栏长度关系为4x+L=42，总面积为A(x)=xL=x(42-4x)，且0<x<21/2。\n2. 配方得A(x)=-4(x-21/4)²+441/4，所以对所有可行的x都有A(x)≤441/4。\n3. 当x=21/4时，正面总长度L=42-4x=21，大于0，因而可行。三个围栏的最大总面积为441/4平方米。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2021 && String(form || '').toUpperCase() === 'C') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
