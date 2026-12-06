// GFIELD-authored item-specific practice linked to 2025 AMC 10A questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "distance-rate-and-time",
      "linear-equation"
    ],
    "answer": "130",
    "version": {
      "ko": {
        "prompt": "화물 트럭이 오전 8시 정각에 물류 창고를 출발하여 일직선 고속도로를 시속 40 km로 일정하게 달립니다. 승용차는 오전 9시 15분에 같은 창고를 출발하여 같은 도로를 시속 65 km로 일정하게 달립니다. 승용차가 트럭을 따라잡는 순간, 승용차는 창고에서 몇 km 떨어져 있습니까?",
        "hint": "시간을 승용차가 출발한 뒤 경과한 시간 t로 잡으세요. 트럭은 그보다 1시간 15분 더 달린 상태입니다. 분은 시간 단위로 바꾸어 두 거리를 같다고 놓으세요.",
        "working": "1단계: 승용차가 출발한 뒤 t시간이 지났다고 하자. 트럭은 승용차보다 75분 = 1.25시간 먼저 출발했으므로 트럭의 주행 시간은 t + 1.25시간이다.\n2단계: 창고로부터의 거리는 승용차가 65t km, 트럭이 40(t + 1.25) km이다.\n3단계: 따라잡는 순간 두 거리가 같으므로 65t = 40(t + 1.25) = 40t + 50이다. 따라서 25t = 50, t = 2이다.\n4단계: 승용차는 2시간 동안 달렸으므로 창고에서 65 × 2 = 130 km 떨어져 있다.\n5단계: 검산과 경계 확인: 트럭은 이때 3.25시간 달렸으므로 40 × 3.25 = 130 km로 일치한다. 또한 t = 2 > 0이므로 승용차가 출발한 뒤에 따라잡는다. 15분을 0.15시간으로 잘못 바꾸지 않도록 주의한다(15분 = 0.25시간). 구하는 값은 시각이 아니라 거리이므로 답은 130이다."
      },
      "en": {
        "prompt": "A freight truck leaves a depot at exactly 8:00 a.m. and drives along a straight highway at a constant 40 km/h. A car leaves the same depot at 9:15 a.m., follows the same highway, and drives at a constant 65 km/h. At the moment the car catches up with the truck, how many kilometers from the depot is the car?",
        "hint": "Let t be the hours since the car left. The truck has already been driving for 1 hour 15 minutes longer. Convert minutes to hours and set the two distances equal.",
        "working": "Step 1: Let t hours have passed since the car left. The truck left 75 minutes = 1.25 hours earlier, so it has driven t + 1.25 hours.\nStep 2: Distances from the depot: the car has gone 65t km and the truck 40(t + 1.25) km.\nStep 3: At the catch-up moment the distances are equal: 65t = 40(t + 1.25) = 40t + 50. So 25t = 50 and t = 2.\nStep 4: The car has driven 2 hours, so it is 65 × 2 = 130 km from the depot.\nStep 5: Check and edge cases: the truck has then driven 3.25 hours, and 40 × 3.25 = 130 km, which matches. Also t = 2 > 0, so the catch-up happens after the car starts. Be careful that 15 minutes is 0.25 hour, not 0.15. The question asks for a distance, not a clock time, so the answer is 130."
      },
      "zh-Hans": {
        "prompt": "一辆货车在上午8:00整从仓库出发，沿一条笔直的公路以每小时40公里的恒定速度行驶。一辆轿车在上午9:15从同一仓库出发，沿同一公路以每小时65公里的恒定速度行驶。轿车追上货车的那一刻，轿车离仓库多少公里？",
        "hint": "设 t 为轿车出发后经过的小时数，货车已多行驶了1小时15分钟。先把分钟换算成小时，再令两车离仓库的距离相等。",
        "working": "第1步：设轿车出发后经过了 t 小时。货车早出发75分钟 = 1.25小时，所以货车已行驶 t + 1.25 小时。\n第2步：离仓库的距离：轿车为 65t 公里，货车为 40(t + 1.25) 公里。\n第3步：追上时两者距离相等：65t = 40(t + 1.25) = 40t + 50，所以 25t = 50，t = 2。\n第4步：轿车已行驶2小时，离仓库 65 × 2 = 130 公里。\n第5步：检验与边界：此时货车已行驶3.25小时，40 × 3.25 = 130 公里，与轿车一致。并且 t = 2 > 0，说明追上发生在轿车出发之后。注意15分钟是0.25小时而不是0.15小时。题目问的是距离而不是时刻，所以答案是130。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "mixture",
      "percentage",
      "linear-equation"
    ],
    "answer": "27",
    "version": {
      "ko": {
        "prompt": "30리터의 음료는 원액 20%와 나머지 물로 이루어져 있습니다. 여기에 원액 80%와 나머지 물로 이루어진 농축액 x리터를 섞었더니 원액의 비율이 정확히 40%가 되었습니다. 최종 혼합액에 들어 있는 물은 몇 리터입니까?",
        "hint": "섞기 전후에 원액의 양은 변하지 않고 더해지기만 합니다. 원액의 양을 x로 나타내어 최종 총량의 40%와 같다는 식을 세우세요. 마지막에는 원액이 아니라 물의 양을 구해야 합니다.",
        "working": "1단계: 처음 음료의 원액은 30 × 0.2 = 6리터이고, 농축액의 원액은 0.8x리터이다. 섞은 뒤 총량은 30 + x리터이다.\n2단계: 원액의 합이 총량의 40%이므로 6 + 0.8x = 0.4(30 + x) = 12 + 0.4x이다.\n3단계: 정리하면 0.4x = 6이므로 x = 15이다. 최종 총량은 30 + 15 = 45리터이다.\n4단계: 최종 원액은 6 + 0.8 × 15 = 18리터이고 이는 45의 40%이다. 따라서 물은 45 − 18 = 27리터이다.\n5단계: 검산: 물을 따로 계산하면 처음 음료에 30 × 0.8 = 24리터, 농축액에 15 × 0.2 = 3리터이므로 합이 27리터이다. 구하는 것은 x = 15나 원액 18리터가 아니라 물의 양이므로 답은 27이다."
      },
      "en": {
        "prompt": "A 30-liter drink is 20% pure juice, with the rest water. Then x liters of a concentrate that is 80% pure juice, with the rest water, are mixed in, and the juice fraction of the result is exactly 40%. How many liters of water are in the final mixture?",
        "hint": "The amount of juice is conserved: it just adds up. Write the juice amount in terms of x and set it equal to 40% of the final total. At the end, find the water, not the juice.",
        "working": "Step 1: The original drink has 30 × 0.2 = 6 liters of juice, and the concentrate has 0.8x liters of juice. The final total is 30 + x liters.\nStep 2: The juice is 40% of the total, so 6 + 0.8x = 0.4(30 + x) = 12 + 0.4x.\nStep 3: This simplifies to 0.4x = 6, so x = 15. The final total is 30 + 15 = 45 liters.\nStep 4: The final juice is 6 + 0.8 × 15 = 18 liters, which is 40% of 45. So the water is 45 − 18 = 27 liters.\nStep 5: Check: counting the water separately, the drink has 30 × 0.8 = 24 liters and the concentrate has 15 × 0.2 = 3 liters, which sum to 27. The question asks for the water, not x = 15 or the 18 liters of juice, so the answer is 27."
      },
      "zh-Hans": {
        "prompt": "30升饮料含20%的纯果汁，其余是水。现在加入 x 升含80%纯果汁、其余是水的浓缩液，混合后果汁所占比例恰好为40%。最终混合液中有多少升水？",
        "hint": "混合前后果汁的量守恒，只是相加。用 x 表示果汁的总量，并令其等于最终总量的40%。最后要求的是水的量，而不是果汁的量。",
        "working": "第1步：原饮料含果汁 30 × 0.2 = 6 升，浓缩液含果汁 0.8x 升，混合后总量为 30 + x 升。\n第2步：果汁占总量的40%，所以 6 + 0.8x = 0.4(30 + x) = 12 + 0.4x。\n第3步：化简得 0.4x = 6，所以 x = 15，最终总量为 30 + 15 = 45 升。\n第4步：最终果汁为 6 + 0.8 × 15 = 18 升，恰为45的40%。所以水为 45 − 18 = 27 升。\n第5步：检验：单独计算水，原饮料有 30 × 0.8 = 24 升，浓缩液有 15 × 0.2 = 3 升，合计27升。题目问的是水，不是 x = 15，也不是18升果汁，所以答案是27。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "isosceles-triangle",
      "triangle-inequality",
      "casework"
    ],
    "answer": "43",
    "version": {
      "ko": {
        "prompt": "둘레가 180이고 세 변의 길이가 모두 양의 정수이며 넓이가 양수인 이등변삼각형 중, 정삼각형이 아닌 것은 서로 합동인 것을 같은 것으로 보았을 때 모두 몇 개입니까?",
        "hint": "같은 두 변의 길이를 a라 하고 나머지 한 변을 180 − 2a로 나타내세요. 삼각형의 성립 조건으로 a의 범위를 구한 뒤, 정삼각형이 되는 경우를 따로 빼야 합니다.",
        "working": "1단계: 길이가 같은 두 변을 a, 나머지 한 변을 b = 180 − 2a라 하자. 정삼각형이 아니면 a ≠ b이므로 같은 두 변은 하나로 정해지고, 각 a는 서로 다른 삼각형 하나에 대응한다.\n2단계: b > 0이어야 하므로 a < 90이다.\n3단계: 삼각형 성립 조건은 b < 2a이다. 즉 180 − 2a < 2a이므로 a > 45이다. (a = 45이면 b = 90 = 2a로 넓이가 0이 되어 제외된다.)\n4단계: 따라서 a = 46, 47, …, 89이고 개수는 89 − 46 + 1 = 44개이다. 다른 두 변 조건 a + b > a는 b > 0과 같으므로 추가 조건이 없다.\n5단계: 이 중 정삼각형은 a = b, 즉 180 − 2a = a에서 a = 60일 때뿐이고 이는 범위 안에 있으므로 44개에 포함되어 있다. 이를 빼면 44 − 1 = 43개이다.\n6단계: 검산: a = 46이면 변은 46, 46, 88로 46 + 46 = 92 > 88이고, a = 89이면 89, 89, 2로 성립한다. 따라서 답은 43이다."
      },
      "en": {
        "prompt": "How many non-congruent isosceles triangles with positive area, perimeter 180, and all side lengths positive integers are there that are not equilateral?",
        "hint": "Call the two equal sides a and write the third side as 180 − 2a. Use the triangle inequality to bound a, then remove the equilateral case separately.",
        "working": "Step 1: Let the two equal sides be a and the third side b = 180 − 2a. If the triangle is not equilateral then a ≠ b, so the equal pair is determined and each a gives exactly one triangle.\nStep 2: We need b > 0, so a < 90.\nStep 3: The triangle inequality requires b < 2a, i.e. 180 − 2a < 2a, so a > 45. (For a = 45, b = 90 = 2a gives zero area, so it is excluded.)\nStep 4: So a = 46, 47, …, 89, which gives 89 − 46 + 1 = 44 values. The other inequalities a + b > a reduce to b > 0, so there are no further conditions.\nStep 5: The only equilateral case is a = b, i.e. 180 − 2a = a, so a = 60. It lies in the range, so it is among the 44 and must be removed: 44 − 1 = 43.\nStep 6: Check: a = 46 gives sides 46, 46, 88 and 46 + 46 = 92 > 88; a = 89 gives 89, 89, 2, which is valid. The answer is 43."
      },
      "zh-Hans": {
        "prompt": "周长为180、三边长均为正整数且面积为正的等腰三角形中，不是等边三角形的有多少个（全等的三角形视为同一个）？",
        "hint": "设两条相等的边长为 a，第三边为 180 − 2a。用三角形不等式确定 a 的范围，再单独去掉等边三角形的情形。",
        "working": "第1步：设两条相等的边为 a，第三边为 b = 180 − 2a。若不是等边三角形，则 a ≠ b，相等的一对边是唯一确定的，所以每个 a 恰对应一个三角形。\n第2步：需要 b > 0，所以 a < 90。\n第3步：三角形不等式要求 b < 2a，即 180 − 2a < 2a，所以 a > 45。（a = 45 时 b = 90 = 2a，面积为0，应排除。）\n第4步：因此 a = 46, 47, …, 89，共 89 − 46 + 1 = 44 个。另一个不等式 a + b > a 等价于 b > 0，没有其他条件。\n第5步：等边的情形只有 a = b，即 180 − 2a = a，a = 60。它在上述范围内，已被算入44个中，需去掉：44 − 1 = 43。\n第6步：检验：a = 46 时三边为 46, 46, 88，且 46 + 46 = 92 > 88；a = 89 时三边为 89, 89, 2，也成立。所以答案是43。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "mean",
      "system-of-equations",
      "ages"
    ],
    "answer": "82",
    "version": {
      "ko": {
        "prompt": "A모둠은 p명, B모둠은 q명이고 p + q = 18입니다. 같은 시험에서 A모둠의 평균은 60점, B모둠의 평균은 91점입니다. 늦게 온 학생 라이가 같은 시험을 보았고 점수는 r점입니다. 라이의 점수를 A모둠에 포함하면 A모둠의 평균이 62점이 되고, B모둠에 포함하면 B모둠의 평균이 90점이 됩니다. r의 값을 구하세요.",
        "hint": "각 모둠에서 (기존 점수 합) + r = (새 평균) × (인원 + 1)이라는 식을 세우세요. 두 식에서 r을 p와 q로 각각 나타낸 뒤 p + q = 18과 연립하세요.",
        "working": "1단계: A모둠의 점수 합은 60p이다. 라이를 넣으면 60p + r = 62(p + 1)이므로 r = 2p + 62이다.\n2단계: B모둠의 점수 합은 91q이다. 라이를 넣으면 91q + r = 90(q + 1)이므로 r = 90 − q이다.\n3단계: 두 식을 같게 놓으면 2p + 62 = 90 − q, 즉 2p + q = 28이다.\n4단계: p + q = 18을 빼면 p = 10이고 q = 8이다.\n5단계: r = 2 × 10 + 62 = 82이다.\n6단계: 검산: A모둠은 600 + 82 = 682이고 62 × 11 = 682이다. B모둠은 728 + 82 = 810이고 90 × 9 = 810이다. p, q는 양의 정수이고 점수 82는 0~100 범위 안이다. 따라서 답은 82이다."
      },
      "en": {
        "prompt": "Group A has p students and Group B has q students, with p + q = 18. On the same test, Group A has a mean score of 60 and Group B has a mean score of 91. A late student, Rae, takes the same test and scores r. If Rae's score is included with Group A, Group A's mean becomes 62; if it is included with Group B instead, Group B's mean becomes 90. Find r.",
        "hint": "For each group write (old total) + r = (new mean) × (number of students + 1). Express r in terms of p and in terms of q, then combine with p + q = 18.",
        "working": "Step 1: Group A's total is 60p. Adding Rae gives 60p + r = 62(p + 1), so r = 2p + 62.\nStep 2: Group B's total is 91q. Adding Rae gives 91q + r = 90(q + 1), so r = 90 − q.\nStep 3: Equating the two expressions gives 2p + 62 = 90 − q, i.e. 2p + q = 28.\nStep 4: Subtracting p + q = 18 gives p = 10 and q = 8.\nStep 5: Then r = 2 × 10 + 62 = 82.\nStep 6: Check: Group A gives 600 + 82 = 682 = 62 × 11. Group B gives 728 + 82 = 810 = 90 × 9. Both p and q are positive integers and the score 82 lies within 0 to 100. The answer is 82."
      },
      "zh-Hans": {
        "prompt": "A组有 p 名学生，B组有 q 名学生，且 p + q = 18。在同一次测验中，A组的平均分为60，B组的平均分为91。迟到的学生小莱参加了同一测验，得分为 r。若把小莱的分数计入A组，A组的平均分变为62；若改为计入B组，B组的平均分变为90。求 r。",
        "hint": "对每个组列出：（原总分）+ r =（新平均分）×（人数 + 1）。分别用 p 和 q 表示 r，再与 p + q = 18 联立。",
        "working": "第1步：A组总分为 60p。加入小莱后 60p + r = 62(p + 1)，所以 r = 2p + 62。\n第2步：B组总分为 91q。加入小莱后 91q + r = 90(q + 1)，所以 r = 90 − q。\n第3步：两式相等得 2p + 62 = 90 − q，即 2p + q = 28。\n第4步：减去 p + q = 18，得 p = 10，q = 8。\n第5步：于是 r = 2 × 10 + 62 = 82。\n第6步：检验：A组 600 + 82 = 682 = 62 × 11；B组 728 + 82 = 810 = 90 × 9。p、q 都是正整数，分数82也在0到100之间。所以答案是82。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "pattern-recognition",
      "perfect-square"
    ],
    "answer": "615",
    "version": {
      "ko": {
        "prompt": "수열을 다음과 같이 묶음으로 씁니다. n번째 묶음은 정수 n을 2n − 1번 반복한 것입니다. 즉 수열은 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, … 입니다. 처음 90개 항의 합을 구하세요.",
        "hint": "처음 n개 묶음의 항의 개수는 1 + 3 + 5 + … + (2n − 1) = n²입니다. 이를 이용해 90번째 항이 어느 묶음에 속하는지 찾고, 마지막 묶음은 일부만 더하세요.",
        "working": "1단계: 처음 n개 묶음의 항의 개수는 홀수의 합 1 + 3 + … + (2n − 1) = n²이다. 따라서 n번째 묶음은 n² 번째 항에서 끝난다.\n2단계: 9² = 81 < 90 < 100 = 10²이므로 처음 9개 묶음이 81개 항을 차지하고, 나머지 90 − 81 = 9개 항은 10번째 묶음의 일부이다(이 묶음은 19개이므로 9개는 충분히 들어간다).\n3단계: 처음 9개 묶음의 합은 n(2n − 1)을 n = 1부터 9까지 더한 것이다. 이는 2 × (1² + … + 9²) − (1 + … + 9) = 2 × 285 − 45 = 525이다.\n4단계: 10번째 묶음에서 9개 항은 모두 10이므로 합은 90이다.\n5단계: 전체 합은 525 + 90 = 615이다.\n6단계: 검산: 처음 3개 묶음(9개 항)의 합은 1 + 3 × 2 + 5 × 3 = 22이고, 공식 2 × 14 − 6 = 22와 일치한다. 81번째 항은 9, 82번째 항부터 10이므로 경계 처리도 맞다. 답은 615이다."
      },
      "en": {
        "prompt": "A sequence is written in blocks. Block n consists of the integer n repeated 2n − 1 times, so the sequence begins 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, … . Find the sum of the first 90 terms.",
        "hint": "The first n blocks contain 1 + 3 + 5 + … + (2n − 1) = n² terms. Use this to locate which block contains term 90, and add only part of that last block.",
        "working": "Step 1: The first n blocks contain 1 + 3 + … + (2n − 1) = n² terms, since this is a sum of odd numbers. So block n ends at term number n².\nStep 2: Since 9² = 81 < 90 < 100 = 10², the first 9 blocks fill 81 terms, and the remaining 90 − 81 = 9 terms lie in block 10 (which has 19 terms, so 9 fit).\nStep 3: The sum of the first 9 blocks is the sum of n(2n − 1) for n = 1 to 9, which is 2 × (1² + … + 9²) − (1 + … + 9) = 2 × 285 − 45 = 525.\nStep 4: The 9 terms taken from block 10 are all 10, contributing 90.\nStep 5: The total is 525 + 90 = 615.\nStep 6: Check: for the first 3 blocks (9 terms), 1 + 3 × 2 + 5 × 3 = 22, matching 2 × 14 − 6 = 22. Term 81 is 9 and term 82 is the first 10, so the boundary is handled correctly. The answer is 615."
      },
      "zh-Hans": {
        "prompt": "一个数列按组书写：第 n 组是整数 n 重复 2n − 1 次，因此数列开头为 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, … 。求前90项的和。",
        "hint": "前 n 组共有 1 + 3 + 5 + … + (2n − 1) = n² 项。利用这一点判断第90项属于哪一组，最后一组只取其中一部分。",
        "working": "第1步：前 n 组的项数是奇数之和 1 + 3 + … + (2n − 1) = n²，所以第 n 组结束于第 n² 项。\n第2步：因为 9² = 81 < 90 < 100 = 10²，前9组共占81项，其余 90 − 81 = 9 项落在第10组中（该组有19项，足够容纳9项）。\n第3步：前9组的和是 n(2n − 1) 对 n = 1 到 9 求和，即 2 × (1² + … + 9²) − (1 + … + 9) = 2 × 285 − 45 = 525。\n第4步：从第10组取的9项都是10，贡献 90。\n第5步：总和为 525 + 90 = 615。\n第6步：检验：前3组（共9项）的和为 1 + 3 × 2 + 5 × 3 = 22，与 2 × 14 − 6 = 22 一致。第81项是9，第82项是第一个10，边界处理正确。所以答案是615。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "equilateral-triangle",
      "angle-chasing",
      "angle-sum"
    ],
    "answer": "30",
    "version": {
      "ko": {
        "prompt": "△ABC는 정삼각형이다. 점 D는 직선 BC에 대하여 A와 반대쪽에 있고, BD = BC이며 ∠CBD = 40°이다. ∠ADC의 크기는 몇 도인가?",
        "hint": "BA = BC = BD이므로 △ABD와 △CBD가 모두 B를 꼭지각으로 하는 이등변삼각형이다. 각각의 밑각을 구한 뒤, 반직선 DA가 ∠BDC 안쪽에 놓이는지 확인하여 차를 취한다.",
        "working": "1단계: 정삼각형이므로 BA = BC이고 ∠ABC = 60°이다. 또 BD = BC이므로 BA = BC = BD이다. A와 D는 직선 BC의 반대쪽에 있고 60° + 40° = 100° < 180°이므로 ∠ABD = 60° + 40° = 100°이다.\n2단계: △ABD는 BA = BD인 이등변삼각형이고 꼭지각이 100°이므로 ∠BDA = (180° − 100°) ÷ 2 = 40°이다.\n3단계: △CBD는 BC = BD인 이등변삼각형이고 꼭지각 ∠CBD = 40°이므로 ∠BDC = (180° − 40°) ÷ 2 = 70°이다.\n4단계: 위치 관계를 확인한다. C는 ∠ABD의 내부에 있으므로 A와 C는 직선 BD의 같은 쪽에 있다. 따라서 반직선 DA와 DC는 DB로부터 같은 방향으로 각각 40°, 70° 벌어져 있고, 반직선 DA가 ∠BDC의 내부에 놓인다. 그러므로 ∠ADC = ∠BDC − ∠BDA = 70° − 40° = 30°이다. (두 각을 더해 110°로 계산하면 틀린다.)\n5단계: 검산. A와 D는 직선 BC의 반대쪽에 있으므로 ∠ACD = ∠ACB + ∠BCD = 60° + 70° = 130°이다. △ACD에서 ∠CAD = 180° − 130° − 30° = 20°이다. 한편 ∠BAC − ∠BAD = 60° − 40° = 20°으로 일치한다. 따라서 답은 30이다."
      },
      "en": {
        "prompt": "Triangle ABC is equilateral. Point D lies on the opposite side of line BC from A, with BD = BC and ∠CBD = 40°. Find the measure of ∠ADC in degrees.",
        "hint": "Since BA = BC = BD, both △ABD and △CBD are isosceles with apex B. Find each base angle, then decide whether ray DA lies inside ∠BDC before subtracting.",
        "working": "Step 1: The triangle is equilateral, so BA = BC and ∠ABC = 60°. Also BD = BC, so BA = BC = BD. A and D are on opposite sides of line BC and 60° + 40° = 100° < 180°, so ∠ABD = 60° + 40° = 100°.\nStep 2: △ABD is isosceles with BA = BD and apex angle 100°, so ∠BDA = (180° − 100°) ÷ 2 = 40°.\nStep 3: △CBD is isosceles with BC = BD and apex angle ∠CBD = 40°, so ∠BDC = (180° − 40°) ÷ 2 = 70°.\nStep 4: Check the configuration. C lies inside ∠ABD, so A and C are on the same side of line BD. Rays DA and DC therefore leave DB on the same side, at 40° and 70°, so ray DA lies inside ∠BDC. Hence ∠ADC = ∠BDC − ∠BDA = 70° − 40° = 30°. (Adding to get 110° would be wrong.)\nStep 5: Final check. A and D are on opposite sides of BC, so ∠ACD = ∠ACB + ∠BCD = 60° + 70° = 130°. In △ACD, ∠CAD = 180° − 130° − 30° = 20°. Independently, ∠BAC − ∠BAD = 60° − 40° = 20°, which agrees. The answer is 30."
      },
      "zh-Hans": {
        "prompt": "△ABC 是正三角形。点 D 在直线 BC 的与 A 相反的一侧，且 BD = BC，∠CBD = 40°。求 ∠ADC 的度数。",
        "hint": "因为 BA = BC = BD，所以 △ABD 与 △CBD 都是以 B 为顶角顶点的等腰三角形。分别求出底角，再判断射线 DA 是否落在 ∠BDC 内部，然后相减。",
        "working": "第1步：△ABC 为正三角形，故 BA = BC，∠ABC = 60°。又 BD = BC，所以 BA = BC = BD。A、D 在直线 BC 两侧，且 60° + 40° = 100° < 180°，所以 ∠ABD = 60° + 40° = 100°。\n第2步：△ABD 中 BA = BD，顶角为 100°，所以 ∠BDA = (180° − 100°) ÷ 2 = 40°。\n第3步：△CBD 中 BC = BD，顶角 ∠CBD = 40°，所以 ∠BDC = (180° − 40°) ÷ 2 = 70°。\n第4步：核对位置关系。C 在 ∠ABD 内部，所以 A、C 在直线 BD 的同一侧。射线 DA、DC 从 DB 出发朝同一侧分别张开 40°、70°，因此射线 DA 在 ∠BDC 内部。于是 ∠ADC = ∠BDC − ∠BDA = 70° − 40° = 30°。（若相加得 110° 则是错误的。）\n第5步：检验。A、D 在 BC 两侧，故 ∠ACD = ∠ACB + ∠BCD = 60° + 70° = 130°。在 △ACD 中，∠CAD = 180° − 130° − 30° = 20°。另一方面 ∠BAC − ∠BAD = 60° − 40° = 20°，两者一致。答案为 30。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "polynomial",
      "system-of-equations"
    ],
    "answer": "44",
    "version": {
      "ko": {
        "prompt": "다항식 P(x) = x³ + ax² + bx − 6 (a, b는 실수)을 x − 3으로 나눈 나머지는 0이고, x + 2로 나눈 나머지는 −40이다. P(5)의 값을 구하시오.",
        "hint": "일차식으로 나눈 나머지는 상수이며 나머지 정리로 P(3)과 P(−2)가 주어진다. 이를 a, b에 대한 연립일차방정식으로 쓰고 풀어라. x + 2 = x − (−2)임에 주의하라.",
        "working": "1단계: 나머지 정리에 의해 P(3) = 0, P(−2) = −40이다. (x + 2로 나누므로 x = −2를 대입한다.)\n2단계: P(3) = 27 + 9a + 3b − 6 = 21 + 9a + 3b = 0이므로 3a + b = −7이다.\n3단계: P(−2) = −8 + 4a − 2b − 6 = −14 + 4a − 2b = −40이므로 2a − b = −13이다.\n4단계: 두 식을 더하면 5a = −20이므로 a = −4이고, b = −7 − 3a = 5이다. 따라서 P(x) = x³ − 4x² + 5x − 6이다.\n5단계: P(5) = 125 − 100 + 25 − 6 = 44이다.\n6단계: 검산. P(3) = 27 − 36 + 15 − 6 = 0, P(−2) = −8 − 16 − 10 − 6 = −40으로 조건을 만족한다. 실제로 P(x) = (x − 3)(x² − x + 2)로 인수분해되어 x − 3으로 나누어떨어진다. 답은 44이다."
      },
      "en": {
        "prompt": "Let P(x) = x³ + ax² + bx − 6, where a and b are real numbers. When P(x) is divided by x − 3 the remainder is 0, and when it is divided by x + 2 the remainder is −40. Find P(5).",
        "hint": "Dividing by a linear factor leaves a constant remainder, so the Remainder Theorem gives P(3) and P(−2). Turn these into two linear equations in a and b. Note that x + 2 = x − (−2).",
        "working": "Step 1: By the Remainder Theorem, P(3) = 0 and P(−2) = −40. (Dividing by x + 2 means substituting x = −2.)\nStep 2: P(3) = 27 + 9a + 3b − 6 = 21 + 9a + 3b = 0, so 3a + b = −7.\nStep 3: P(−2) = −8 + 4a − 2b − 6 = −14 + 4a − 2b = −40, so 2a − b = −13.\nStep 4: Adding the two equations gives 5a = −20, so a = −4 and b = −7 − 3a = 5. Thus P(x) = x³ − 4x² + 5x − 6.\nStep 5: P(5) = 125 − 100 + 25 − 6 = 44.\nStep 6: Final check. P(3) = 27 − 36 + 15 − 6 = 0 and P(−2) = −8 − 16 − 10 − 6 = −40, as required. Indeed P(x) = (x − 3)(x² − x + 2), so x − 3 divides P exactly. The answer is 44."
      },
      "zh-Hans": {
        "prompt": "设 P(x) = x³ + ax² + bx − 6，其中 a、b 为实数。P(x) 除以 x − 3 的余数为 0，除以 x + 2 的余数为 −40。求 P(5)。",
        "hint": "除以一次式所得余数是常数，由余式定理可得 P(3) 与 P(−2)。把它们写成关于 a、b 的二元一次方程组并求解。注意 x + 2 = x − (−2)。",
        "working": "第1步：由余式定理，P(3) = 0，P(−2) = −40。（除以 x + 2 要代入 x = −2。）\n第2步：P(3) = 27 + 9a + 3b − 6 = 21 + 9a + 3b = 0，得 3a + b = −7。\n第3步：P(−2) = −8 + 4a − 2b − 6 = −14 + 4a − 2b = −40，得 2a − b = −13。\n第4步：两式相加得 5a = −20，所以 a = −4，b = −7 − 3a = 5。于是 P(x) = x³ − 4x² + 5x − 6。\n第5步：P(5) = 125 − 100 + 25 − 6 = 44。\n第6步：检验。P(3) = 27 − 36 + 15 − 6 = 0，P(−2) = −8 − 16 − 10 − 6 = −40，满足条件。事实上 P(x) = (x − 3)(x² − x + 2)，确实能被 x − 3 整除。答案为 44。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "logical-deduction",
      "casework"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "칠판에 번호 1~6이 붙은 여섯 개의 진술이 적혀 있다.\n1. 참인 진술의 개수는 짝수이다.\n2. 참인 진술의 개수는 3 이상이다.\n3. 참인 진술의 개수는 3의 배수이다. (0도 3의 배수로 본다.)\n4. 참인 진술의 개수는 3 이하이다.\n5. 참인 진술의 개수는 완전제곱수이다. (0도 완전제곱수로 본다.)\n6. 참인 진술의 개수는 2 이상이다.\n여기서 '참인 진술의 개수'는 이 여섯 진술 중 실제로 참인 것의 개수이다. 참인 진술들의 번호를 모두 더한 값을 구하시오.",
        "hint": "참인 진술이 정확히 N개라고 가정하고 N = 0, 1, …, 6 각각에 대해 여섯 진술 중 몇 개가 참이 되는지 센다. 그 개수가 가정한 N과 같은 경우만 모순이 없다.",
        "working": "1단계: 참인 진술의 실제 개수를 N(0 ≤ N ≤ 6)이라 하자. 각 진술은 N의 성질에 대한 말이므로, N을 정하면 어느 진술이 참인지 결정된다. 그렇게 센 참인 진술의 수가 N과 같아야 한다.\n2단계: N별로 참인 진술을 센다.\nN = 0: 1, 3, 4, 5가 참 → 4개 (≠ 0)\nN = 1: 4, 5가 참 → 2개 (≠ 1)\nN = 2: 1, 4, 6이 참 → 3개 (≠ 2)\nN = 3: 2, 3, 4, 6이 참 → 4개 (≠ 3)\nN = 4: 1, 2, 5, 6이 참 → 4개 (= 4)\nN = 5: 2, 6이 참 → 2개 (≠ 5)\nN = 6: 1, 2, 3, 6이 참 → 4개 (≠ 6)\n3단계: 모순이 없는 경우는 N = 4뿐이다. N = 0의 경우 0이 짝수·3의 배수·완전제곱수이므로 1, 3, 5가 참이 된다는 점을 빠뜨리지 않아야 한다.\n4단계: N = 4일 때 참인 진술은 1, 2, 5, 6이므로 번호의 합은 1 + 2 + 5 + 6 = 14이다.\n5단계: 검산. N = 4이면 4는 짝수(1 참), 3 이상(2 참), 3의 배수 아님(3 거짓), 3 이하 아님(4 거짓), 완전제곱수(5 참), 2 이상(6 참)이므로 참이 정확히 4개로 일치한다. 답은 14이다."
      },
      "en": {
        "prompt": "Six statements, numbered 1 to 6, are written on a board.\n1. The number of true statements is even.\n2. The number of true statements is at least 3.\n3. The number of true statements is a multiple of 3. (Count 0 as a multiple of 3.)\n4. The number of true statements is at most 3.\n5. The number of true statements is a perfect square. (Count 0 as a perfect square.)\n6. The number of true statements is at least 2.\nHere, the number of true statements means how many of these six statements are actually true. Find the sum of the numbers of the true statements.",
        "hint": "Suppose exactly N statements are true, and for each N = 0, 1, …, 6 count how many of the six statements would then be true. Only a value of N whose count equals N itself is consistent.",
        "working": "Step 1: Let N (0 ≤ N ≤ 6) be the actual number of true statements. Each statement is a claim about N, so fixing N decides which statements are true, and the number of true ones must equal N.\nStep 2: Count for each N.\nN = 0: statements 1, 3, 4, 5 are true → 4 (not 0)\nN = 1: statements 4, 5 → 2 (not 1)\nN = 2: statements 1, 4, 6 → 3 (not 2)\nN = 3: statements 2, 3, 4, 6 → 4 (not 3)\nN = 4: statements 1, 2, 5, 6 → 4 (equals 4)\nN = 5: statements 2, 6 → 2 (not 5)\nN = 6: statements 1, 2, 3, 6 → 4 (not 6)\nStep 3: Only N = 4 is consistent. (For N = 0, remember that 0 is even, a multiple of 3 and a perfect square, so statements 1, 3, 5 would be true.)\nStep 4: When N = 4 the true statements are 1, 2, 5, 6, so the sum is 1 + 2 + 5 + 6 = 14.\nStep 5: Final check. With N = 4: 4 is even (1 true), at least 3 (2 true), not a multiple of 3 (3 false), not at most 3 (4 false), a perfect square (5 true), at least 2 (6 true). Exactly four are true, as assumed. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "黑板上写有编号为 1 至 6 的六条陈述：\n1. 真陈述的个数是偶数。\n2. 真陈述的个数至少为 3。\n3. 真陈述的个数是 3 的倍数。（0 也算 3 的倍数。）\n4. 真陈述的个数至多为 3。\n5. 真陈述的个数是完全平方数。（0 也算完全平方数。）\n6. 真陈述的个数至少为 2。\n这里“真陈述的个数”指这六条陈述中实际为真的条数。求所有真陈述的编号之和。",
        "hint": "假设恰有 N 条为真，对 N = 0, 1, …, 6 分别数出此时六条陈述中有几条为真。只有数出的个数恰好等于 N 的情形才不矛盾。",
        "working": "第1步：设实际为真的陈述有 N 条（0 ≤ N ≤ 6）。每条陈述都是关于 N 的断言，所以确定 N 后就能判断各条真假，而为真的条数必须等于 N。\n第2步：逐个 N 计数。\nN = 0：1、3、4、5 为真 → 4 条（不等于 0）\nN = 1：4、5 为真 → 2 条（不等于 1）\nN = 2：1、4、6 为真 → 3 条（不等于 2）\nN = 3：2、3、4、6 为真 → 4 条（不等于 3）\nN = 4：1、2、5、6 为真 → 4 条（等于 4）\nN = 5：2、6 为真 → 2 条（不等于 5）\nN = 6：1、2、3、6 为真 → 4 条（不等于 6）\n第3步：只有 N = 4 自洽。（N = 0 时要注意 0 是偶数、3 的倍数、完全平方数，因此 1、3、5 会为真。）\n第4步：N = 4 时为真的是 1、2、5、6，编号之和为 1 + 2 + 5 + 6 = 14。\n第5步：检验。N = 4 时：4 是偶数（1 真），至少 3（2 真），不是 3 的倍数（3 假），不满足至多 3（4 假），是完全平方数（5 真），至少 2（6 真）。恰有四条为真，与假设一致。答案为 14。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "function",
      "polynomial"
    ],
    "answer": "27",
    "version": {
      "ko": {
        "prompt": "g(x) = x³ − 3x라 하자. g(g(g(x))) = 0을 만족하는 서로 다른 실수 x는 모두 몇 개인가?",
        "hint": "g(−2), g(−1), g(1), g(2)의 값을 구하라. −2 < c < 2인 모든 c에 대해 g(x) = c의 세 근이 모두 (−2, 2) 안에 있음을 중간값 정리로 보이면, 합성을 한 번 할 때마다 근의 개수가 3배가 된다.",
        "working": "1단계: g(−2) = −2, g(−1) = 2, g(1) = −2, g(2) = 2이다.\n2단계: −2 < c < 2인 임의의 c에 대해, 구간 (−2, −1)에서 g는 −2에서 2로, (−1, 1)에서 2에서 −2로, (1, 2)에서 −2에서 2로 변하는 연속함수이므로 중간값 정리에 의해 각 구간에 g(x) = c의 근이 하나씩 있다. 삼차방정식은 실근이 최대 3개이므로 g(x) = c의 실근은 정확히 3개이고 모두 (−2, 2) 안에 있다.\n3단계: g(x) = 0의 근은 0, √3, −√3으로 3개이고 모두 (−2, 2) 안에 있다. 이 집합을 S₁이라 하자.\n4단계: g(g(x)) = 0은 g(x) ∈ S₁과 동치이다. S₁의 각 값 c는 (−2, 2) 안에 있으므로 g(x) = c는 근이 3개이고, c가 다르면 근도 겹치지 않는다. 따라서 g(g(x)) = 0의 근은 3 × 3 = 9개이고 모두 (−2, 2) 안에 있다. 이 집합을 S₂라 하자.\n5단계: g(g(g(x))) = 0은 g(x) ∈ S₂와 동치이다. S₂의 9개 값 각각에 대해 근이 3개씩이고 서로 겹치지 않으므로 9 × 3 = 27개이다.\n6단계: 검산. g(g(g(x)))는 27차 다항식이므로 실근은 최대 27개인데, 서로 다른 실근 27개를 찾았으므로 모순이 없다. 답은 27이다."
      },
      "en": {
        "prompt": "Let g(x) = x³ − 3x. How many distinct real numbers x satisfy g(g(g(x))) = 0?",
        "hint": "Compute g(−2), g(−1), g(1) and g(2). Use the Intermediate Value Theorem to show that for every c with −2 < c < 2, all three roots of g(x) = c lie in (−2, 2). Then each extra composition multiplies the number of roots by 3.",
        "working": "Step 1: g(−2) = −2, g(−1) = 2, g(1) = −2, g(2) = 2.\nStep 2: Take any c with −2 < c < 2. On (−2, −1) the continuous g goes from −2 to 2, on (−1, 1) from 2 to −2, and on (1, 2) from −2 to 2. By the Intermediate Value Theorem, g(x) = c has a root in each of these three intervals. A cubic has at most 3 real roots, so g(x) = c has exactly 3 real roots, all in (−2, 2).\nStep 3: The roots of g(x) = 0 are 0, √3 and −√3: three numbers, all in (−2, 2). Call this set S₁.\nStep 4: g(g(x)) = 0 is equivalent to g(x) ∈ S₁. Each c in S₁ lies in (−2, 2), so g(x) = c has 3 roots, and different c give different roots. So g(g(x)) = 0 has 3 × 3 = 9 roots, all in (−2, 2). Call this set S₂.\nStep 5: g(g(g(x))) = 0 is equivalent to g(x) ∈ S₂. Each of the 9 values gives 3 distinct roots, with no overlaps, so there are 9 × 3 = 27 roots.\nStep 6: Final check. g(g(g(x))) is a polynomial of degree 27, so it has at most 27 real roots, and we found 27 distinct ones. The answer is 27."
      },
      "zh-Hans": {
        "prompt": "设 g(x) = x³ − 3x。满足 g(g(g(x))) = 0 的不同实数 x 共有多少个？",
        "hint": "先算出 g(−2)、g(−1)、g(1)、g(2)。用介值定理说明：对每个满足 −2 < c < 2 的 c，方程 g(x) = c 的三个根都在 (−2, 2) 内。于是每多复合一次，根的个数就乘以 3。",
        "working": "第1步：g(−2) = −2，g(−1) = 2，g(1) = −2，g(2) = 2。\n第2步：取任意 c，−2 < c < 2。连续函数 g 在 (−2, −1) 上从 −2 变到 2，在 (−1, 1) 上从 2 变到 −2，在 (1, 2) 上从 −2 变到 2。由介值定理，每个区间内各有 g(x) = c 的一个根。三次方程至多有 3 个实根，所以 g(x) = c 恰有 3 个实根，且都在 (−2, 2) 内。\n第3步：g(x) = 0 的根为 0、√3、−√3，共 3 个，都在 (−2, 2) 内。记此集合为 S₁。\n第4步：g(g(x)) = 0 等价于 g(x) ∈ S₁。S₁ 中每个 c 都在 (−2, 2) 内，所以 g(x) = c 有 3 个根，且不同的 c 对应的根互不相同。因此 g(g(x)) = 0 有 3 × 3 = 9 个根，都在 (−2, 2) 内。记此集合为 S₂。\n第5步：g(g(g(x))) = 0 等价于 g(x) ∈ S₂。S₂ 中 9 个值各对应 3 个互不相同的根，且互不重叠，共 9 × 3 = 27 个。\n第6步：检验。g(g(g(x))) 是 27 次多项式，至多有 27 个实根，而我们找到了 27 个不同的实根，没有矛盾。答案为 27。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "circle-area",
      "pythagorean-theorem"
    ],
    "answer": "441",
    "version": {
      "ko": {
        "prompt": "중심이 같은 두 원의 반지름이 각각 r과 R (r < R)이고 R − r = 8이다. 큰 원의 현 하나의 길이가 40이고, 이 현은 작은 원에 접한다. 작은 원의 넓이가 kπ일 때, k의 값을 구하시오.",
        "hint": "공통 중심에서 현에 내린 수선은 접점으로 가며 길이가 r이고 현을 이등분한다. 직각삼각형에서 R² − r²의 값을 구한 뒤 (R − r)(R + r)로 인수분해하라.",
        "working": "1단계: 공통 중심을 O, 현을 AB, 접점을 T라 하자. 접선은 접점에서 반지름에 수직이므로 OT ⟂ AB이고 OT = r이다.\n2단계: 중심에서 현에 내린 수선은 현을 이등분하므로 AT = 40 ÷ 2 = 20이다. T가 AB의 중점이다.\n3단계: 직각삼각형 OTA에서 OA = R이므로 피타고라스 정리에 의해 R² = r² + 20², 즉 R² − r² = 400이다.\n4단계: (R − r)(R + r) = 400이고 R − r = 8이므로 R + r = 50이다.\n5단계: 두 식을 연립하면 R = 29, r = 21이다. 작은 원의 넓이는 π r² = 441π이므로 k = 441이다.\n6단계: 검산. 29² − 21² = 841 − 441 = 400이고 29 − 21 = 8이다. 또 현의 길이 40은 큰 원의 지름 58보다 작아 조건이 모순되지 않는다. 답은 441이다."
      },
      "en": {
        "prompt": "Two concentric circles have radii r and R with r < R and R − r = 8. A chord of the larger circle has length 40 and is tangent to the smaller circle. If the area of the smaller circle is kπ, find k.",
        "hint": "The perpendicular from the common center to the chord ends at the point of tangency, has length r, and bisects the chord. Use the right triangle to find R² − r², then factor it as (R − r)(R + r).",
        "working": "Step 1: Let O be the common center, AB the chord and T the point of tangency. A tangent is perpendicular to the radius at the point of tangency, so OT ⟂ AB and OT = r.\nStep 2: The perpendicular from the center to a chord bisects it, so AT = 40 ÷ 2 = 20. Thus T is the midpoint of AB.\nStep 3: In right triangle OTA, OA = R, so by the Pythagorean theorem R² = r² + 20², that is R² − r² = 400.\nStep 4: (R − r)(R + r) = 400 and R − r = 8, so R + r = 50.\nStep 5: Solving gives R = 29 and r = 21. The smaller circle has area π r² = 441π, so k = 441.\nStep 6: Final check. 29² − 21² = 841 − 441 = 400 and 29 − 21 = 8. The chord length 40 is less than the larger diameter 58, so the data are consistent. The answer is 441."
      },
      "zh-Hans": {
        "prompt": "两个同心圆的半径分别为 r 和 R（r < R），且 R − r = 8。大圆的一条弦长为 40，并且与小圆相切。若小圆的面积为 kπ，求 k。",
        "hint": "从公共圆心向该弦作垂线，垂足就是切点，垂线长为 r，并且平分这条弦。利用直角三角形求出 R² − r²，再分解为 (R − r)(R + r)。",
        "working": "第1步：设公共圆心为 O，弦为 AB，切点为 T。切线垂直于过切点的半径，所以 OT ⟂ AB，且 OT = r。\n第2步：圆心到弦的垂线平分该弦，所以 AT = 40 ÷ 2 = 20，T 为 AB 的中点。\n第3步：在直角三角形 OTA 中，OA = R，由勾股定理 R² = r² + 20²，即 R² − r² = 400。\n第4步：(R − r)(R + r) = 400，而 R − r = 8，所以 R + r = 50。\n第5步：解得 R = 29，r = 21。小圆面积为 π r² = 441π，所以 k = 441。\n第6步：检验。29² − 21² = 841 − 441 = 400，29 − 21 = 8。弦长 40 小于大圆直径 58，数据相容。答案为 441。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "arithmetic-sequence",
      "geometric-sequence",
      "modular-arithmetic"
    ],
    "answer": "878",
    "version": {
      "ko": {
        "prompt": "정수 r > 1에 대하여 등비수열 2, 2r, 2r², 2r³ 이 있다. 또 항이 6개인 등차수열의 첫째항은 7이고 끝항은 이 등비수열의 끝항 2r³ 과 같으며, 공차는 정수이다. 이런 조건을 만족하는 r 중 가장 작은 값을 택할 때, 이 등차수열에서 첫째항과 끝항 사이에 있는 네 항의 합을 구하시오.",
        "hint": "등차수열의 끝항은 7 + 5d 이므로 2r³ − 7 이 5의 배수여야 합니다. 이 조건을 5로 나눈 나머지로 바꾸어 r³ 의 나머지를 조사하세요.",
        "working": "1단계: 등비수열의 끝항은 2r³ 이다. 등차수열의 첫째항이 7, 항이 6개(공차가 5번 더해짐)이므로 7 + 5d = 2r³ 이고, d가 정수이려면 2r³ ≡ 7 ≡ 2 (mod 5) 이어야 한다.\n2단계: 2는 5와 서로소이므로 양변을 2로 나눌 수 있어 r³ ≡ 1 (mod 5) 이다.\n3단계: r ≡ 0, 1, 2, 3, 4 (mod 5) 일 때 r³ ≡ 0, 1, 3, 2, 4 (mod 5) 이므로 r ≡ 1 (mod 5) 일 때만 성립한다.\n4단계: r > 1 이므로 가장 작은 r은 6이다. 끝항은 2·216 = 432 이고 d = (432 − 7)/5 = 85 이다.\n5단계: 등차수열은 7, 92, 177, 262, 347, 432 이다. 가운데 네 항의 합은 92 + 177 + 262 + 347 = 878 이다.\n검산: r = 2, 3, 4, 5 이면 2r³ − 7 = 9, 47, 121, 243 으로 모두 5의 배수가 아니다. r = 1 은 r > 1 에 어긋난다. 또 (92 + 347)·4/2 = 878 로 일치한다."
      },
      "en": {
        "prompt": "Let r > 1 be an integer and consider the geometric sequence 2, 2r, 2r², 2r³. A six-term arithmetic sequence has first term 7, its last term equals 2r³, and its common difference is an integer. Take the smallest r for which this is possible. Find the sum of the four terms of the arithmetic sequence that lie strictly between its first and last terms.",
        "hint": "The last term of the arithmetic sequence is 7 + 5d, so 2r³ − 7 must be a multiple of 5. Rewrite this as a condition on the remainder of r³ modulo 5.",
        "working": "Step 1: The geometric sequence ends at 2r³. The arithmetic sequence has 6 terms, so its last term is 7 + 5d. For d to be an integer we need 2r³ ≡ 7 ≡ 2 (mod 5).\nStep 2: Since 2 is coprime to 5, we may cancel it to get r³ ≡ 1 (mod 5).\nStep 3: For r ≡ 0, 1, 2, 3, 4 (mod 5), r³ ≡ 0, 1, 3, 2, 4 (mod 5). Only r ≡ 1 (mod 5) works.\nStep 4: Because r > 1, the smallest value is r = 6. Then the last term is 2·216 = 432 and d = (432 − 7)/5 = 85.\nStep 5: The arithmetic sequence is 7, 92, 177, 262, 347, 432. The four middle terms sum to 92 + 177 + 262 + 347 = 878.\nCheck: for r = 2, 3, 4, 5 the value 2r³ − 7 is 9, 47, 121, 243, none divisible by 5. The case r = 1 is excluded by r > 1. Also (92 + 347)·4/2 = 878 agrees."
      },
      "zh-Hans": {
        "prompt": "设整数 r > 1,等比数列为 2, 2r, 2r², 2r³。一个共有 6 项的等差数列首项为 7,末项等于 2r³,且公差为整数。取满足条件的最小的 r,求该等差数列中位于首项与末项之间的四项之和。",
        "hint": "等差数列的末项是 7 + 5d,所以 2r³ − 7 必须是 5 的倍数。把它改写成 r³ 除以 5 的余数条件。",
        "working": "第1步:等比数列的末项是 2r³。等差数列共 6 项,末项为 7 + 5d,d 为整数,所以 2r³ ≡ 7 ≡ 2 (mod 5)。\n第2步:2 与 5 互素,可两边约去 2,得 r³ ≡ 1 (mod 5)。\n第3步:当 r ≡ 0, 1, 2, 3, 4 (mod 5) 时,r³ ≡ 0, 1, 3, 2, 4 (mod 5),只有 r ≡ 1 (mod 5) 满足。\n第4步:由 r > 1,最小的 r = 6。末项为 2·216 = 432,d = (432 − 7)/5 = 85。\n第5步:等差数列为 7, 92, 177, 262, 347, 432。中间四项之和为 92 + 177 + 262 + 347 = 878。\n检验:r = 2, 3, 4, 5 时 2r³ − 7 分别为 9, 47, 121, 243,都不是 5 的倍数;r = 1 被 r > 1 排除。另外 (92 + 347)·4/2 = 878,结果一致。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "casework",
      "multiplication-principle"
    ],
    "answer": "800",
    "version": {
      "ko": {
        "prompt": "사물함 암호는 숫자 1, 2, 3, 4, 5, 6 중에서 (중복을 허용하여) 고른 4자리 숫자열이다. 이 중 완전제곱수인 숫자(1 또는 4)를 적어도 하나, 3의 배수인 숫자(3 또는 6)를 적어도 하나 포함하는 암호는 모두 몇 개인가?",
        "hint": "숫자를 A = {1, 4}, B = {3, 6}, C = {2, 5} 세 종류로 나누고, C에 속한 숫자가 몇 개인지에 따라 경우를 나누세요. 나머지 자리는 A와 B가 모두 나타나야 합니다.",
        "working": "1단계: 숫자를 A = {1, 4}, B = {3, 6}, C = {2, 5} 로 나눈다. 조건은 A형 숫자와 B형 숫자가 각각 적어도 하나씩 있다는 것이다. C형 숫자의 개수를 k라 하자.\n2단계: C형 숫자가 들어갈 자리를 고르는 방법은 C(4, k)가지이고, 각 자리에 2가지씩이므로 2^k 가지이다.\n3단계: 나머지 4 − k 자리는 각각 A형 또는 B형이어야 하고 둘 다 나타나야 하므로 종류 배치는 2^(4−k) − 2 가지이다. 각 자리에서 그 종류 안의 숫자를 고르는 방법은 2가지씩이므로 2^(4−k) 가지이다.\n4단계: 따라서 k개일 때의 경우의 수는 C(4, k)·2^k·(2^(4−k) − 2)·2^(4−k) = 16·C(4, k)·(2^(4−k) − 2) 이다.\n5단계: k = 0: 16·1·14 = 224, k = 1: 16·4·6 = 384, k = 2: 16·6·2 = 192, k = 3: 남은 한 자리는 A와 B를 모두 담을 수 없으므로 0, k = 4: 0. 합은 224 + 384 + 192 = 800 이다.\n검산: 여사건으로 6⁴ − 4⁴ − 4⁴ + 2⁴ = 1296 − 256 − 256 + 16 = 800 으로 일치한다."
      },
      "en": {
        "prompt": "A locker code is a string of four digits chosen from 1, 2, 3, 4, 5, 6, with repetition allowed. How many codes contain at least one perfect-square digit (1 or 4) and at least one multiple of 3 (3 or 6)?",
        "hint": "Sort the digits into A = {1, 4}, B = {3, 6}, C = {2, 5}, and split into cases by how many digits come from C. The remaining positions must contain both an A digit and a B digit.",
        "working": "Step 1: Split the digits into A = {1, 4}, B = {3, 6}, C = {2, 5}. The code needs at least one A digit and at least one B digit. Let k be the number of C digits.\nStep 2: Choose which positions hold C digits in C(4, k) ways, and fill them in 2^k ways.\nStep 3: The other 4 − k positions are each type A or type B, with both types present, giving 2^(4−k) − 2 type patterns. Each such position then has 2 digit choices, giving 2^(4−k) ways.\nStep 4: So the count for a given k is C(4, k)·2^k·(2^(4−k) − 2)·2^(4−k) = 16·C(4, k)·(2^(4−k) − 2).\nStep 5: k = 0: 16·1·14 = 224. k = 1: 16·4·6 = 384. k = 2: 16·6·2 = 192. k = 3: one position cannot hold both A and B, so 0. k = 4: 0. Total 224 + 384 + 192 = 800.\nCheck: by complement, 6⁴ − 4⁴ − 4⁴ + 2⁴ = 1296 − 256 − 256 + 16 = 800."
      },
      "zh-Hans": {
        "prompt": "储物柜密码是由数字 1, 2, 3, 4, 5, 6 中选出的四位数字串(允许重复)。其中至少含有一个完全平方数字(1 或 4),并且至少含有一个 3 的倍数数字(3 或 6)的密码共有多少个?",
        "hint": "把数字分成 A = {1, 4}、B = {3, 6}、C = {2, 5} 三类,按 C 类数字的个数分情况讨论。其余位置必须同时出现 A 类和 B 类数字。",
        "working": "第1步:把数字分为 A = {1, 4}、B = {3, 6}、C = {2, 5}。密码须至少含一个 A 类和至少含一个 B 类数字。设 C 类数字有 k 个。\n第2步:选出 C 类数字所在位置有 C(4, k) 种,填法有 2^k 种。\n第3步:其余 4 − k 个位置每个为 A 类或 B 类,且两类都出现,类型排列有 2^(4−k) − 2 种;每个位置在所属类中有 2 种选择,共 2^(4−k) 种。\n第4步:因此 k 对应的个数为 C(4, k)·2^k·(2^(4−k) − 2)·2^(4−k) = 16·C(4, k)·(2^(4−k) − 2)。\n第5步:k = 0:16·1·14 = 224;k = 1:16·4·6 = 384;k = 2:16·6·2 = 192;k = 3:剩一个位置无法同时含 A、B,为 0;k = 4:为 0。总数为 224 + 384 + 192 = 800。\n检验:用补集法,6⁴ − 4⁴ − 4⁴ + 2⁴ = 1296 − 256 − 256 + 16 = 800,结果一致。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "geometric-sequence",
      "area-ratio"
    ],
    "answer": "232",
    "version": {
      "ko": {
        "prompt": "넓이가 1인 정사각형 S₀가 있다. S₀의 각 꼭짓점에서 같은 방향(반시계 방향)으로 변을 따라 변 길이의 1/3 만큼 떨어진 네 점을 꼭짓점으로 하는 정사각형을 S₁이라 하자. 같은 방법으로 S₁ 안에 S₂, S₂ 안에 S₃, … 를 계속 만든다. 각 k ≥ 0 에 대하여 S_k의 내부이면서 S_{k+1}의 외부인 영역을 R_k라 하자. R₀, R₃, R₆, R₉, … 를 모두 색칠했을 때, 색칠한 부분의 넓이는 서로소인 양의 정수 m, n에 대하여 m/n이다. m + n의 값을 구하시오.",
        "hint": "S₁의 한 변은 직각삼각형의 빗변이므로 피타고라스 정리로 S₁의 넓이가 S₀의 몇 배인지 구하세요. 그러면 R_k의 넓이는 공비가 일정한 등비수열을 이룹니다.",
        "working": "1단계: S₀의 한 변의 길이를 1이라 하면 S₁의 한 변은 길이가 1/3, 2/3 인 두 변을 가진 직각삼각형의 빗변이다. 따라서 S₁의 넓이는 (1/3)² + (2/3)² = 5/9 이다.\n2단계: 같은 작도를 S₁에 적용하면 S₂는 S₁의 5/9 배의 넓이를 가진다. 따라서 S_k의 넓이는 (5/9)^k 이고, q = 5/9 라 하자.\n3단계: R_k의 넓이는 q^k − q^(k+1) = q^k(1 − q) 이다.\n4단계: 색칠한 영역은 k = 0, 3, 6, … 이므로 넓이는 (1 − q)(1 + q³ + q⁶ + …) = (1 − q)/(1 − q³) = 1/(1 + q + q²) 이다. (|q| < 1 이므로 급수가 수렴한다.)\n5단계: 1 + 5/9 + 25/81 = (81 + 45 + 25)/81 = 151/81 이므로 넓이는 81/151 이다. 151은 소수이므로 기약분수이다.\n검산: (1 − q)/(1 − q³) = (4/9)/(604/729) = 324/604 = 81/151 로 일치한다. 따라서 m + n = 81 + 151 = 232 이다."
      },
      "en": {
        "prompt": "A square S₀ has area 1. Let S₁ be the square whose vertices are the four points on the sides of S₀ that lie one third of a side length from a corner, each measured in the same rotational direction (counterclockwise) around S₀. Repeat the construction inside S₁ to get S₂, inside S₂ to get S₃, and so on. For each k ≥ 0, let R_k be the region inside S_k but outside S_{k+1}. The regions R₀, R₃, R₆, R₉, … are shaded. The total shaded area is m/n for relatively prime positive integers m and n. Find m + n.",
        "hint": "A side of S₁ is the hypotenuse of a right triangle, so use the Pythagorean theorem to find the area of S₁ relative to S₀. Then the areas of the R_k form a geometric sequence.",
        "working": "Step 1: Let S₀ have side 1. A side of S₁ is the hypotenuse of a right triangle with legs 1/3 and 2/3, so the area of S₁ is (1/3)² + (2/3)² = 5/9.\nStep 2: The same construction applied to S₁ gives S₂ with 5/9 of the area of S₁. So S_k has area (5/9)^k. Let q = 5/9.\nStep 3: R_k has area q^k − q^(k+1) = q^k(1 − q).\nStep 4: The shaded regions are k = 0, 3, 6, …, so the shaded area is (1 − q)(1 + q³ + q⁶ + …) = (1 − q)/(1 − q³) = 1/(1 + q + q²). The series converges since 0 < q < 1.\nStep 5: 1 + 5/9 + 25/81 = (81 + 45 + 25)/81 = 151/81, so the area is 81/151. Since 151 is prime, the fraction is in lowest terms.\nCheck: (1 − q)/(1 − q³) = (4/9)/(604/729) = 324/604 = 81/151. Hence m + n = 81 + 151 = 232."
      },
      "zh-Hans": {
        "prompt": "正方形 S₀ 的面积为 1。沿 S₀ 的边按同一旋转方向(逆时针),从每个顶点出发取距离为边长三分之一的点,这四个点构成正方形 S₁。在 S₁ 内用同样方法作 S₂,在 S₂ 内作 S₃,依此类推。对每个 k ≥ 0,令 R_k 为 S_k 内部且在 S_{k+1} 外部的区域。把 R₀, R₃, R₆, R₉, … 全部涂色,涂色部分的总面积为 m/n,其中 m, n 为互质正整数。求 m + n。",
        "hint": "S₁ 的一条边是某个直角三角形的斜边,用勾股定理求出 S₁ 与 S₀ 的面积之比。这样各个 R_k 的面积构成等比数列。",
        "working": "第1步:设 S₀ 边长为 1。S₁ 的一条边是两条直角边为 1/3 和 2/3 的直角三角形的斜边,所以 S₁ 的面积为 (1/3)² + (2/3)² = 5/9。\n第2步:对 S₁ 施行同样的作法得到 S₂,其面积是 S₁ 的 5/9。所以 S_k 的面积为 (5/9)^k。记 q = 5/9。\n第3步:R_k 的面积为 q^k − q^(k+1) = q^k(1 − q)。\n第4步:涂色区域为 k = 0, 3, 6, …,所以涂色面积为 (1 − q)(1 + q³ + q⁶ + …) = (1 − q)/(1 − q³) = 1/(1 + q + q²)。因 0 < q < 1,级数收敛。\n第5步:1 + 5/9 + 25/81 = (81 + 45 + 25)/81 = 151/81,所以面积为 81/151。151 是质数,分数已最简。\n检验:(1 − q)/(1 − q³) = (4/9)/(604/729) = 324/604 = 81/151。因此 m + n = 81 + 151 = 232。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "circular-arrangements",
      "basic-probability"
    ],
    "answer": "37",
    "version": {
      "ko": {
        "prompt": "원형 탁자에 번호가 붙은 의자 8개가 같은 간격으로 놓여 있다. 회계사 3명과 변호사 2명이 이 중 5개의 의자에 앉는다. 어느 의자 3개에 회계사가, 남은 의자 중 어느 2개에 변호사가 앉을지는 가능한 모든 경우가 같은 확률로 일어난다. 변호사 두 명이 서로 이웃한 의자에 앉고, 회계사들 중 어느 두 명도 서로 이웃한 의자에 앉지 않을 확률이 m/n (m, n은 서로소인 양의 정수)일 때, m + n을 구하시오.",
        "hint": "전체 경우는 C(8, 3)·C(5, 2) 입니다. 변호사가 이웃한 두 의자를 차지하면 남은 6개 의자는 일렬로 놓인 것처럼 생각할 수 있으니, 그 줄에서 서로 이웃하지 않는 3개를 고르세요.",
        "working": "1단계: 회계사의 의자 3개를 고르는 방법은 C(8, 3) = 56가지, 남은 5개 중 변호사의 의자 2개를 고르는 방법은 C(5, 2) = 10가지이므로 전체 경우의 수는 560이다.\n2단계: 변호사가 이웃한 의자를 차지하는 방법은 원형이므로 이웃한 쌍이 8개 있어 8가지이다.\n3단계: 변호사가 이웃한 두 의자를 차지하면 남은 6개 의자는 원 위에서 연속한 구간을 이루고, 이 구간의 양 끝 의자는 변호사 의자에 의해 서로 떨어져 있어 이웃하지 않는다. 따라서 일렬로 놓인 6개 의자에서 이웃하지 않는 3개를 고르는 문제와 같다.\n4단계: 번호 1~6 중 서로 이웃하지 않는 3개는 {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6} 의 4가지이다 (공식 C(6 − 3 + 1, 3) = C(4, 3) = 4).\n5단계: 조건에 맞는 경우는 8·4 = 32가지이므로 확률은 32/560 = 2/35 이다.\n검산: 2와 35는 서로소이다. 따라서 m + n = 2 + 35 = 37 이다."
      },
      "en": {
        "prompt": "Eight numbered chairs are equally spaced around a circular table. Three accountants and two lawyers sit in five of the chairs. Every way of choosing which 3 chairs the accountants occupy and which 2 of the remaining chairs the lawyers occupy is equally likely. The probability that the two lawyers sit in adjacent chairs and no two accountants sit in adjacent chairs is m/n for relatively prime positive integers m and n. Find m + n.",
        "hint": "The total number of outcomes is C(8, 3)·C(5, 2). If the lawyers occupy two adjacent chairs, the other 6 chairs behave like a straight row, so count the ways to choose 3 pairwise non-adjacent chairs in that row.",
        "working": "Step 1: There are C(8, 3) = 56 ways to choose the accountants' chairs and C(5, 2) = 10 ways to choose the lawyers' chairs from the rest, so there are 560 equally likely outcomes.\nStep 2: Around a circle of 8 chairs there are 8 pairs of adjacent chairs, so the lawyers can sit adjacently in 8 ways.\nStep 3: Once the lawyers occupy two adjacent chairs, the other 6 chairs form a consecutive block, and the two end chairs of the block are separated by the lawyers, so they are not adjacent. The accountant condition becomes: choose 3 pairwise non-adjacent chairs from a straight row of 6.\nStep 4: In positions 1 to 6 the choices are {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6}, so 4 ways (also C(6 − 3 + 1, 3) = C(4, 3) = 4).\nStep 5: The favorable outcomes number 8·4 = 32, so the probability is 32/560 = 2/35.\nCheck: 2 and 35 are relatively prime, so m + n = 2 + 35 = 37."
      },
      "zh-Hans": {
        "prompt": "圆桌周围等距摆放着 8 把编号的椅子。3 名会计师和 2 名律师坐在其中 5 把椅子上。选择哪 3 把椅子给会计师、再从剩下的椅子中选择哪 2 把给律师,所有情形等可能。两名律师坐在相邻椅子上,且任意两名会计师都不相邻的概率为 m/n(m, n 为互质正整数)。求 m + n。",
        "hint": "总情形数为 C(8, 3)·C(5, 2)。若律师占据相邻的两把椅子,其余 6 把椅子可看作一排直线,在这一排中数出两两不相邻的 3 把椅子的选法。",
        "working": "第1步:选会计师的椅子有 C(8, 3) = 56 种,再从其余 5 把中选律师的椅子有 C(5, 2) = 10 种,所以共有 560 种等可能的情形。\n第2步:8 把椅子围成圆,相邻的椅子对共 8 对,所以律师相邻就座有 8 种方式。\n第3步:律师占据两把相邻椅子后,其余 6 把椅子连成一段,这一段的两端被律师隔开,彼此不相邻。于是会计师条件变为:在一排 6 把椅子中选 3 把两两不相邻。\n第4步:在位置 1 到 6 中,选法为 {1,3,5}, {1,3,6}, {1,4,6}, {2,4,6},共 4 种(也可用 C(6 − 3 + 1, 3) = C(4, 3) = 4)。\n第5步:符合条件的情形有 8·4 = 32 种,概率为 32/560 = 2/35。\n检验:2 与 35 互质,所以 m + n = 2 + 35 = 37。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "similarity",
      "pythagorean-theorem",
      "quadratic"
    ],
    "answer": "74",
    "version": {
      "ko": {
        "prompt": "직각삼각형의 두 직각변의 길이가 15와 20이다. 이 삼각형의 빗변 위에 한 변이 놓이고, 그 맞은편 두 꼭짓점이 각각 두 직각변 위에 있는 직사각형을 생각한다. 이러한 직사각형 중 넓이가 48인 것은 정확히 두 개 있다. 이 두 직사각형의 둘레의 길이의 합을 구하시오.",
        "hint": "피타고라스 정리로 빗변의 길이와 빗변에 내린 높이를 구하세요. 직사각형의 윗변은 빗변과 평행하므로 위쪽의 작은 삼각형이 닮음이고, 높이가 y일 때의 가로 길이를 y의 식으로 나타낼 수 있습니다.",
        "working": "1단계: 빗변은 √(15² + 20²) = 25 이고, 빗변에 내린 높이는 15·20/25 = 12 이다.\n2단계: 직사각형의 높이를 y (0 < y < 12)라 하자. 윗변은 빗변과 평행하며 위쪽 작은 삼각형은 원래 삼각형과 닮음(높이 12 − y 대 12)이므로 가로 길이는 w = 25(12 − y)/12 이다.\n3단계: 넓이 조건 y·25(12 − y)/12 = 48 에서 y(12 − y) = 576/25, 즉 y² − 12y + 576/25 = 0 이다. 판별식은 144 − 2304/25 = 1296/25 이므로 y = (12 ± 36/5)/2, 즉 y = 12/5 또는 y = 48/5 이다. 둘 다 0과 12 사이이다.\n4단계: 각 경우의 가로 길이는 y = 12/5 일 때 w = 25·(48/5)/12 = 20, y = 48/5 일 때 w = 25·(12/5)/12 = 5 이다.\n5단계: 둘레의 합은 2(20 + 12/5) + 2(5 + 48/5) = 2(25 + 12) = 74 이다.\n검산: 넓이는 20·12/5 = 48, 5·48/5 = 48 로 맞다. 또 근과 계수의 관계로 y의 합이 12, w의 합이 25 이므로 2(25 + 12) = 74 로 일치한다. 위쪽 꼭짓점들의 빗변 위 수선의 발은 두 밑각이 예각이므로 빗변 위에 놓인다."
      },
      "en": {
        "prompt": "A right triangle has legs of lengths 15 and 20. Consider rectangles with one side lying on the hypotenuse and with the two opposite vertices lying on the two legs, one on each leg. Exactly two such rectangles have area 48. Find the sum of the perimeters of these two rectangles.",
        "hint": "Use the Pythagorean theorem to find the hypotenuse and the altitude to it. The rectangle's top side is parallel to the hypotenuse, so the small triangle above it is similar to the whole triangle, which lets you write the rectangle's width in terms of its height y.",
        "working": "Step 1: The hypotenuse is √(15² + 20²) = 25, and the altitude to it is 15·20/25 = 12.\nStep 2: Let the rectangle have height y (0 < y < 12). Its top side is parallel to the hypotenuse, and the small triangle above it is similar to the original with altitude 12 − y versus 12, so the width is w = 25(12 − y)/12.\nStep 3: The area condition y·25(12 − y)/12 = 48 gives y(12 − y) = 576/25, i.e. y² − 12y + 576/25 = 0. The discriminant is 144 − 2304/25 = 1296/25, so y = (12 ± 36/5)/2, i.e. y = 12/5 or y = 48/5. Both lie between 0 and 12.\nStep 4: The widths are w = 25·(48/5)/12 = 20 for y = 12/5, and w = 25·(12/5)/12 = 5 for y = 48/5.\nStep 5: The sum of perimeters is 2(20 + 12/5) + 2(5 + 48/5) = 2(25 + 12) = 74.\nCheck: the areas are 20·12/5 = 48 and 5·48/5 = 48. By Vieta the y-values sum to 12 and the widths sum to 25, giving 2(25 + 12) = 74. The feet of the perpendiculars from the top vertices lie on the hypotenuse because both base angles are acute."
      },
      "zh-Hans": {
        "prompt": "一个直角三角形的两条直角边长分别为 15 和 20。考虑这样的矩形:一边落在斜边上,与之相对的两个顶点分别落在两条直角边上(每条直角边上一个)。恰有两个这样的矩形面积为 48。求这两个矩形周长之和。",
        "hint": "先用勾股定理求出斜边及斜边上的高。矩形的上边与斜边平行,所以其上方的小三角形与原三角形相似,由此可用矩形的高 y 表示它的宽。",
        "working": "第1步:斜边为 √(15² + 20²) = 25,斜边上的高为 15·20/25 = 12。\n第2步:设矩形的高为 y(0 < y < 12)。上边与斜边平行,其上方的小三角形与原三角形相似(高之比为 (12 − y) : 12),所以矩形的宽为 w = 25(12 − y)/12。\n第3步:由面积条件 y·25(12 − y)/12 = 48 得 y(12 − y) = 576/25,即 y² − 12y + 576/25 = 0。判别式为 144 − 2304/25 = 1296/25,所以 y = (12 ± 36/5)/2,即 y = 12/5 或 y = 48/5,都在 0 与 12 之间。\n第4步:对应的宽:y = 12/5 时 w = 25·(48/5)/12 = 20;y = 48/5 时 w = 25·(12/5)/12 = 5。\n第5步:周长之和为 2(20 + 12/5) + 2(5 + 48/5) = 2(25 + 12) = 74。\n检验:面积分别为 20·12/5 = 48 和 5·48/5 = 48。由韦达定理,两个 y 之和为 12,两个宽之和为 25,故 2(25 + 12) = 74。因两个底角都是锐角,上方顶点向斜边所作垂线的垂足都落在斜边上。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "expected-value",
      "casework"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "각 면에 1, 2, 3, 4가 하나씩 적힌 공정한 정사면체 주사위를 세 번 던져 나온 수 중 가장 큰 수에서 가장 작은 수를 뺀 값을 범위(range)라 하자. 범위의 기댓값이 서로소인 양의 정수 m, n에 대해 m/n일 때, m + n의 값을 구하시오.",
        "hint": "전체 경우는 4³ = 64가지로 모두 같은 확률입니다. 범위 r이 0, 1, 2, 3인 경우의 수를 각각 센 뒤 가중 평균을 구하세요. 범위가 r이면 최솟값 a와 최댓값 a + r이 모두 나와야 합니다.",
        "working": "1단계: 세 번의 결과는 순서를 구분하면 4³ = 64가지이고 모두 확률이 같다. 범위 r = 최댓값 − 최솟값은 0, 1, 2, 3 중 하나이다.\n2단계: r = 0이면 세 수가 모두 같으므로 4가지이다.\n3단계: r ≥ 1이면 최솟값 a와 최댓값 a + r을 정하는 방법은 4 − r가지이다. 이때 세 수가 a와 a + r 사이의 값(r + 1개)이고 a와 a + r이 모두 나타나야 하므로 경우의 수는 (r+1)³ − 2r³ + (r−1)³ = 6r이다.\n4단계: r = 1: 3 × 6 = 18가지, r = 2: 2 × 12 = 24가지, r = 3: 1 × 18 = 18가지이다. 합은 4 + 18 + 24 + 18 = 64로 전체와 일치한다.\n5단계: 기댓값 = (0×4 + 1×18 + 2×24 + 3×18)/64 = 120/64 = 15/8이다.\n6단계: 15와 8은 서로소이므로 m + n = 15 + 8 = 23이다.\n검산: r = 3인 경우는 {1, 4}가 모두 나오는 경우뿐이다. 이는 4³ − 2·3³ + 2³ = 18가지로 위 계산과 같다. r = 0인 경우(세 번 모두 같은 수)도 빠짐없이 포함했다.",
        "answer": "23"
      },
      "en": {
        "prompt": "A fair tetrahedral die has faces labeled 1, 2, 3, 4. It is rolled three times, and the range of the three results is the largest result minus the smallest result. The expected value of the range is m/n for relatively prime positive integers m and n. Find m + n.",
        "hint": "The 4³ = 64 ordered outcomes are equally likely. Count the outcomes with range 0, 1, 2, 3, then take the weighted average. For range r, both the minimum a and the maximum a + r must appear.",
        "working": "Step 1: There are 4³ = 64 equally likely ordered outcomes. The range r = max − min is one of 0, 1, 2, 3.\nStep 2: For r = 0 all three rolls are equal, giving 4 outcomes.\nStep 3: For r ≥ 1 there are 4 − r choices for the minimum a (and so for the maximum a + r). All rolls lie among the r + 1 values from a to a + r, and both endpoint values must occur. This gives (r+1)³ − 2r³ + (r−1)³ = 6r outcomes.\nStep 4: r = 1: 3 × 6 = 18 outcomes. r = 2: 2 × 12 = 24 outcomes. r = 3: 1 × 18 = 18 outcomes. The total 4 + 18 + 24 + 18 = 64 matches.\nStep 5: The expected value is (0×4 + 1×18 + 2×24 + 3×18)/64 = 120/64 = 15/8.\nStep 6: Since 15 and 8 are relatively prime, m + n = 15 + 8 = 23.\nCheck: range 3 requires both 1 and 4 to appear, which gives 4³ − 2·3³ + 2³ = 18 outcomes, matching the count above. The range 0 case (all rolls equal) is included.",
        "answer": "23"
      },
      "zh-Hans": {
        "prompt": "一个公平的正四面体骰子,四个面分别标有 1、2、3、4。将它掷三次,三次结果中最大值减去最小值称为极差。极差的期望值为 m/n(m、n 为互质的正整数),求 m + n。",
        "hint": "按顺序记录的 4³ = 64 种结果等可能。分别数出极差为 0、1、2、3 的结果数,再求加权平均。极差为 r 时,最小值 a 与最大值 a + r 都必须出现。",
        "working": "第 1 步:按顺序共有 4³ = 64 种等可能结果。极差 r = 最大值 − 最小值,取值为 0、1、2、3。\n第 2 步:r = 0 时三次结果相同,共 4 种。\n第 3 步:r ≥ 1 时,最小值 a(从而最大值 a + r)有 4 − r 种选法。三次结果都在 a 到 a + r 这 r + 1 个值之内,且 a 与 a + r 都必须出现,所以结果数为 (r+1)³ − 2r³ + (r−1)³ = 6r。\n第 4 步:r = 1:3 × 6 = 18 种;r = 2:2 × 12 = 24 种;r = 3:1 × 18 = 18 种。总数 4 + 18 + 24 + 18 = 64,与全部结果数一致。\n第 5 步:期望值 = (0×4 + 1×18 + 2×24 + 3×18)/64 = 120/64 = 15/8。\n第 6 步:15 与 8 互质,所以 m + n = 15 + 8 = 23。\n检验:极差为 3 要求 1 和 4 都出现,结果数为 4³ − 2·3³ + 2³ = 18,与上面一致。极差为 0 的情形(三次相同)也已计入。",
        "answer": "23"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "greatest-common-divisor",
      "divisibility"
    ],
    "answer": "662",
    "version": {
      "ko": {
        "prompt": "양의 정수 N에 대해 4097을 N으로 나눈 나머지는 17이고, 6969를 N으로 나눈 나머지는 9이다. 조건을 만족하는 모든 N의 합을 구하시오.",
        "hint": "나머지를 뺀 두 수 4097 − 17과 6969 − 9가 모두 N의 배수입니다. 따라서 N은 두 수의 공약수입니다. 단, 나머지는 N보다 작아야 한다는 조건을 잊지 마세요.",
        "working": "1단계: 4097을 N으로 나눈 나머지가 17이므로 N은 4097 − 17 = 4080을 나누고 N > 17이다. 6969를 N으로 나눈 나머지가 9이므로 N은 6969 − 9 = 6960을 나누고 N > 9이다.\n2단계: 따라서 N은 4080과 6960의 공약수이다. 유클리드 호제법으로 6960 − 4080 = 2880, 4080 − 2880 = 1200, 2880 = 2×1200 + 480, 1200 = 2×480 + 240, 480 = 2×240이므로 gcd = 240이다.\n3단계: 240 = 2⁴ × 3 × 5이므로 약수의 합은 (1+2+4+8+16)(1+3)(1+5) = 31 × 4 × 6 = 744이다.\n4단계: 두 나머지 중 큰 값이 17이므로 N > 17이어야 한다. 17 이하인 240의 약수는 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16이고 합은 82이다.\n5단계: 가능한 N은 20, 24, 30, 40, 48, 60, 80, 120, 240이고 합은 744 − 82 = 662이다.\n검산: 이 N들은 모두 17보다 크므로 나머지 17과 9가 정당한 나머지이다. 또한 N이 240의 약수이므로 4080과 6960이 모두 N의 배수이다. 9개의 합을 직접 더해도 20 + 24 + 30 + 40 + 48 + 60 + 80 + 120 + 240 = 662이다.",
        "answer": "662"
      },
      "en": {
        "prompt": "For a positive integer N, dividing 4097 by N leaves remainder 17, and dividing 6969 by N leaves remainder 9. Find the sum of all such N.",
        "hint": "After subtracting the remainders, both 4097 − 17 and 6969 − 9 are multiples of N, so N is a common divisor of them. Remember that each remainder must be smaller than N.",
        "working": "Step 1: Remainder 17 means N divides 4097 − 17 = 4080 and N > 17. Remainder 9 means N divides 6969 − 9 = 6960 and N > 9.\nStep 2: So N is a common divisor of 4080 and 6960. By the Euclidean algorithm, 6960 − 4080 = 2880, 4080 − 2880 = 1200, 2880 = 2×1200 + 480, 1200 = 2×480 + 240, 480 = 2×240. Hence gcd = 240.\nStep 3: Since 240 = 2⁴ × 3 × 5, the sum of its divisors is (1+2+4+8+16)(1+3)(1+5) = 31 × 4 × 6 = 744.\nStep 4: The larger remainder is 17, so N > 17. The divisors of 240 that are at most 17 are 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, with sum 82.\nStep 5: The valid N are 20, 24, 30, 40, 48, 60, 80, 120, 240, with sum 744 − 82 = 662.\nCheck: every such N exceeds 17, so the remainders 17 and 9 are legitimate. Since N divides 240, both 4080 and 6960 are multiples of N. Adding the nine values directly, 20 + 24 + 30 + 40 + 48 + 60 + 80 + 120 + 240 = 662.",
        "answer": "662"
      },
      "zh-Hans": {
        "prompt": "设 N 为正整数。4097 除以 N 的余数是 17,6969 除以 N 的余数是 9。求所有满足条件的 N 之和。",
        "hint": "减去余数后,4097 − 17 与 6969 − 9 都是 N 的倍数,所以 N 是两者的公约数。别忘了余数必须小于 N。",
        "working": "第 1 步:余数为 17 说明 N 整除 4097 − 17 = 4080,且 N > 17。余数为 9 说明 N 整除 6969 − 9 = 6960,且 N > 9。\n第 2 步:所以 N 是 4080 与 6960 的公约数。用辗转相除法:6960 − 4080 = 2880,4080 − 2880 = 1200,2880 = 2×1200 + 480,1200 = 2×480 + 240,480 = 2×240。故最大公约数为 240。\n第 3 步:240 = 2⁴ × 3 × 5,其约数之和为 (1+2+4+8+16)(1+3)(1+5) = 31 × 4 × 6 = 744。\n第 4 步:较大的余数是 17,所以 N > 17。240 的不超过 17 的约数为 1、2、3、4、5、6、8、10、12、15、16,和为 82。\n第 5 步:满足条件的 N 为 20、24、30、40、48、60、80、120、240,和为 744 − 82 = 662。\n检验:这些 N 都大于 17,所以余数 17 和 9 都合理。又因 N 整除 240,4080 与 6960 都是 N 的倍数。直接相加:20 + 24 + 30 + 40 + 48 + 60 + 80 + 120 + 240 = 662。",
        "answer": "662"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "vietas-formulas",
      "quadratic",
      "harmonic-mean"
    ],
    "answer": "66",
    "version": {
      "ko": {
        "prompt": "다항식 P(x) = (x² − 6x − 4)(2x² − 6x − 4)(3x² − 6x − 4)⋯(12x² − 6x − 4)의 서로 다른 실근을 모두 r₁, r₂, …, r_t라 하자. 1/r₁² + 1/r₂² + ⋯ + 1/r_t²의 값을 구하시오.",
        "hint": "각 인수 kx² − 6x − 4를 따로 보고, 근의 합과 곱을 이용해 두 근의 역수 제곱의 합을 k에 대한 식으로 나타내세요. 먼저 모든 근이 실수이고 서로 다르며 0이 아님을 확인해야 합니다.",
        "working": "1단계: 인수 kx² − 6x − 4 (k = 1, …, 12)의 판별식은 36 + 16k > 0이므로 각 인수는 서로 다른 두 실근을 갖는다. 상수항이 −4 ≠ 0이므로 0은 근이 아니다.\n2단계: 서로 다른 두 인수 kx² − 6x − 4와 jx² − 6x − 4가 공통근을 가지면 두 식을 빼서 (k − j)x² = 0, 즉 x = 0이 되는데 0은 근이 아니다. 따라서 24개의 근은 모두 서로 다르다.\n3단계: 한 인수의 두 근을 r, s라 하면 비율 관계에서 r + s = 6/k, rs = −4/k이다.\n4단계: 1/r² + 1/s² = ((r + s)² − 2rs)/(rs)² = (36/k² + 8/k)/(16/k²) = (36 + 8k)/16 = (9 + 2k)/4이다.\n5단계: k = 1부터 12까지 더하면 합 = (9×12 + 2×78)/4 = (108 + 156)/4 = 264/4 = 66이다.\n검산: y = 1/x로 치환하면 kx² − 6x − 4 = 0은 4y² + 6y − k = 0이 된다. 이 식에서 y₁ + y₂ = −3/2, y₁y₂ = −k/4이므로 y₁² + y₂² = 9/4 + k/2 = (9 + 2k)/4로 위 결과와 같다.",
        "answer": "66"
      },
      "en": {
        "prompt": "Let P(x) = (x² − 6x − 4)(2x² − 6x − 4)(3x² − 6x − 4)⋯(12x² − 6x − 4). Let r₁, r₂, …, r_t be the distinct real roots of P. Find 1/r₁² + 1/r₂² + ⋯ + 1/r_t².",
        "hint": "Treat each factor kx² − 6x − 4 separately. Use the sum and product of its roots to write the sum of the squares of the reciprocals of its two roots as an expression in k. First confirm that all roots are real, distinct and nonzero.",
        "working": "Step 1: The factor kx² − 6x − 4 (k = 1, …, 12) has discriminant 36 + 16k > 0, so it has two distinct real roots. The constant term −4 is nonzero, so 0 is never a root.\nStep 2: If two different factors kx² − 6x − 4 and jx² − 6x − 4 shared a root, subtracting gives (k − j)x² = 0, so x = 0, which is not a root. So all 24 roots are distinct.\nStep 3: For one factor with roots r and s, Vieta gives r + s = 6/k and rs = −4/k.\nStep 4: 1/r² + 1/s² = ((r + s)² − 2rs)/(rs)² = (36/k² + 8/k)/(16/k²) = (36 + 8k)/16 = (9 + 2k)/4.\nStep 5: Summing over k = 1 to 12 gives (9×12 + 2×78)/4 = (108 + 156)/4 = 264/4 = 66.\nCheck: substituting y = 1/x turns kx² − 6x − 4 = 0 into 4y² + 6y − k = 0. Then y₁ + y₂ = −3/2 and y₁y₂ = −k/4, so y₁² + y₂² = 9/4 + k/2 = (9 + 2k)/4, matching the result above.",
        "answer": "66"
      },
      "zh-Hans": {
        "prompt": "设 P(x) = (x² − 6x − 4)(2x² − 6x − 4)(3x² − 6x − 4)⋯(12x² − 6x − 4)。设 r₁, r₂, …, r_t 为 P 的所有互不相同的实根。求 1/r₁² + 1/r₂² + ⋯ + 1/r_t² 的值。",
        "hint": "分别考察每个因式 kx² − 6x − 4,用两根之和与两根之积把它两根倒数的平方和表示成 k 的式子。先确认所有根都是实数、互不相同且不为 0。",
        "working": "第 1 步:因式 kx² − 6x − 4(k = 1, …, 12)的判别式为 36 + 16k > 0,所以有两个不相等的实根。常数项 −4 ≠ 0,故 0 不是根。\n第 2 步:若两个不同因式 kx² − 6x − 4 与 jx² − 6x − 4 有公共根,两式相减得 (k − j)x² = 0,即 x = 0,但 0 不是根。因此 24 个根互不相同。\n第 3 步:设某一因式的两根为 r、s,由韦达定理 r + s = 6/k,rs = −4/k。\n第 4 步:1/r² + 1/s² = ((r + s)² − 2rs)/(rs)² = (36/k² + 8/k)/(16/k²) = (36 + 8k)/16 = (9 + 2k)/4。\n第 5 步:对 k = 1 到 12 求和,得 (9×12 + 2×78)/4 = (108 + 156)/4 = 264/4 = 66。\n检验:令 y = 1/x,则 kx² − 6x − 4 = 0 化为 4y² + 6y − k = 0。于是 y₁ + y₂ = −3/2,y₁y₂ = −k/4,所以 y₁² + y₂² = 9/4 + k/2 = (9 + 2k)/4,与上面结果一致。",
        "answer": "66"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "recursion",
      "triangular-number",
      "pattern-recognition"
    ],
    "answer": "563",
    "version": {
      "ko": {
        "prompt": "수열 a₁, a₂, a₃, …이 a₁ = 3, a₂ = 4이고, n ≥ 1에 대하여 a_{n+2} = 2a_{n+1} − a_n + n + 1을 만족한다. a₁₅의 값을 구하시오.",
        "hint": "이웃한 항의 차 d_n = a_{n+1} − a_n을 생각하세요. 점화식을 d에 대한 식으로 바꾸면 d_n이 삼각수가 되는지 확인할 수 있습니다.",
        "working": "1단계: d_n = a_{n+1} − a_n이라 하자. 점화식 a_{n+2} − a_{n+1} = a_{n+1} − a_n + n + 1에서 d_{n+1} = d_n + (n + 1)이고, d₁ = 4 − 3 = 1이다.\n2단계: d₂ = 1 + 2 = 3, d₃ = 3 + 3 = 6, …이므로 d_n = 1 + 2 + ⋯ + n = n(n+1)/2, 즉 n번째 삼각수 T_n이다. (귀납법: d_{n+1} = n(n+1)/2 + (n+1) = (n+1)(n+2)/2)\n3단계: a₁₅ = a₁ + d₁ + d₂ + ⋯ + d₁₄ = 3 + (T₁ + T₂ + ⋯ + T₁₄)이다.\n4단계: 삼각수의 합 T₁ + ⋯ + T_m = m(m+1)(m+2)/6이다. m = 14이면 14 × 15 × 16/6 = 560이다.\n5단계: 따라서 a₁₅ = 3 + 560 = 563이다.\n검산: 처음 몇 항을 직접 구하면 a₃ = 2×4 − 3 + 2 = 7, a₄ = 2×7 − 4 + 3 = 13이다. 공식 a_n = 3 + (n−1)n(n+1)/6에 n = 3, 4를 넣으면 3 + 4 = 7, 3 + 10 = 13으로 일치한다. 초기값 n = 1, 2도 3, 4로 맞다.",
        "answer": "563"
      },
      "en": {
        "prompt": "A sequence a₁, a₂, a₃, … satisfies a₁ = 3, a₂ = 4, and a_{n+2} = 2a_{n+1} − a_n + n + 1 for all n ≥ 1. Find a₁₅.",
        "hint": "Look at the differences of consecutive terms, d_n = a_{n+1} − a_n. Rewriting the recursion in terms of d shows whether d_n is a triangular number.",
        "working": "Step 1: Let d_n = a_{n+1} − a_n. The recursion a_{n+2} − a_{n+1} = a_{n+1} − a_n + n + 1 gives d_{n+1} = d_n + (n + 1), with d₁ = 4 − 3 = 1.\nStep 2: Then d₂ = 1 + 2 = 3, d₃ = 3 + 3 = 6, and so on, so d_n = 1 + 2 + ⋯ + n = n(n+1)/2, the nth triangular number T_n. (Induction: d_{n+1} = n(n+1)/2 + (n+1) = (n+1)(n+2)/2.)\nStep 3: a₁₅ = a₁ + d₁ + d₂ + ⋯ + d₁₄ = 3 + (T₁ + T₂ + ⋯ + T₁₄).\nStep 4: The sum of triangular numbers is T₁ + ⋯ + T_m = m(m+1)(m+2)/6. For m = 14 this is 14 × 15 × 16/6 = 560.\nStep 5: So a₁₅ = 3 + 560 = 563.\nCheck: directly, a₃ = 2×4 − 3 + 2 = 7 and a₄ = 2×7 − 4 + 3 = 13. The formula a_n = 3 + (n−1)n(n+1)/6 gives 3 + 4 = 7 and 3 + 10 = 13 for n = 3, 4. The initial values n = 1, 2 also give 3 and 4.",
        "answer": "563"
      },
      "zh-Hans": {
        "prompt": "数列 a₁, a₂, a₃, … 满足 a₁ = 3,a₂ = 4,且对所有 n ≥ 1 有 a_{n+2} = 2a_{n+1} − a_n + n + 1。求 a₁₅。",
        "hint": "考察相邻两项的差 d_n = a_{n+1} − a_n。把递推式改写成关于 d 的式子,就能看出 d_n 是否为三角形数。",
        "working": "第 1 步:令 d_n = a_{n+1} − a_n。由 a_{n+2} − a_{n+1} = a_{n+1} − a_n + n + 1 得 d_{n+1} = d_n + (n + 1),且 d₁ = 4 − 3 = 1。\n第 2 步:于是 d₂ = 1 + 2 = 3,d₃ = 3 + 3 = 6,……,故 d_n = 1 + 2 + ⋯ + n = n(n+1)/2,即第 n 个三角形数 T_n。(归纳:d_{n+1} = n(n+1)/2 + (n+1) = (n+1)(n+2)/2。)\n第 3 步:a₁₅ = a₁ + d₁ + d₂ + ⋯ + d₁₄ = 3 + (T₁ + T₂ + ⋯ + T₁₄)。\n第 4 步:三角形数之和 T₁ + ⋯ + T_m = m(m+1)(m+2)/6。取 m = 14,得 14 × 15 × 16/6 = 560。\n第 5 步:所以 a₁₅ = 3 + 560 = 563。\n检验:直接计算 a₃ = 2×4 − 3 + 2 = 7,a₄ = 2×7 − 4 + 3 = 13。公式 a_n = 3 + (n−1)n(n+1)/6 在 n = 3、4 时给出 3 + 4 = 7 和 3 + 10 = 13,一致。初始值 n = 1、2 时也给出 3 和 4。",
        "answer": "563"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "tangent-line",
      "coordinate-geometry",
      "quadratic"
    ],
    "answer": "400",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 x² + y² = 36과 점 P(−10, 15), Q(6, t)가 있다. 여기서 t > 0이고, 선분 PQ는 이 원과 접하여 원과 정확히 한 점에서만 만난다. PQ²의 값을 구하시오.",
        "hint": "P를 지나는 접선의 기울기를 m으로 놓고 원점에서 직선까지의 거리가 6이라는 조건을 쓰면 m에 대한 이차방정식이 나옵니다. 두 기울기 각각에 대해 x = 6에서의 y값을 구하고 t > 0인 것을 고르세요.",
        "working": "1단계: P를 지나고 기울기가 m인 직선은 y − 15 = m(x + 10), 즉 mx − y + 10m + 15 = 0이다. (x = −10인 수직선은 Q의 x좌표가 6이므로 Q를 지나지 않아 제외된다.)\n2단계: 원점에서 이 직선까지의 거리가 반지름 6이므로 |10m + 15|/√(m² + 1) = 6이다. 양변을 제곱하면 100m² + 300m + 225 = 36m² + 36, 즉 64m² + 300m + 189 = 0이다.\n3단계: 판별식은 300² − 4·64·189 = 90000 − 48384 = 41616 = 204²이므로 m = (−300 ± 204)/128이다. 따라서 m = −3/4 또는 m = −63/16이다.\n4단계: Q(6, t)는 직선 위에 있으므로 t = 15 + 16m이다. m = −3/4이면 t = 3, m = −63/16이면 t = −48이다. t > 0이므로 t = 3이다.\n5단계: 이때 직선은 3x + 4y = 30이고 접점은 (3.6, 4.8)이다. 접점의 x좌표가 −10과 6 사이이므로 접점은 선분 PQ 위에 있다.\n6단계: PQ² = (6 − (−10))² + (3 − 15)² = 16² + 12² = 256 + 144 = 400이다.\n검산: Q(6, 3)은 3·6 + 4·3 = 30이므로 직선 위에 있다. 원점에서 이 직선까지의 거리는 30/5 = 6이다. P(−10, 15)도 −30 + 60 = 30이므로 직선 위에 있다.",
        "answer": "400"
      },
      "en": {
        "prompt": "In the coordinate plane, consider the circle x² + y² = 36 and the points P(−10, 15) and Q(6, t) with t > 0. The segment PQ is tangent to the circle, meaning it meets the circle in exactly one point. Find PQ².",
        "hint": "Let the slope of line PQ be m and use the condition that the distance from the origin to the line is 6. This gives a quadratic in m. For each slope, find the y-value at x = 6 and keep the one with t > 0.",
        "working": "Step 1: A line through P with slope m is y − 15 = m(x + 10), i.e. mx − y + 10m + 15 = 0. (The vertical line x = −10 is excluded because Q has x-coordinate 6.)\nStep 2: The distance from the origin to this line must equal the radius 6, so |10m + 15|/√(m² + 1) = 6. Squaring gives 100m² + 300m + 225 = 36m² + 36, i.e. 64m² + 300m + 189 = 0.\nStep 3: The discriminant is 300² − 4·64·189 = 90000 − 48384 = 41616 = 204², so m = (−300 ± 204)/128. Thus m = −3/4 or m = −63/16.\nStep 4: Q(6, t) lies on the line, so t = 15 + 16m. For m = −3/4, t = 3. For m = −63/16, t = −48. Since t > 0, t = 3.\nStep 5: The line is then 3x + 4y = 30, with point of tangency (3.6, 4.8). Its x-coordinate lies between −10 and 6, so the tangency point is on segment PQ.\nStep 6: PQ² = (6 − (−10))² + (3 − 15)² = 16² + 12² = 256 + 144 = 400.\nCheck: Q(6, 3) satisfies 3·6 + 4·3 = 30. The distance from the origin to this line is 30/5 = 6. P(−10, 15) also satisfies −30 + 60 = 30.",
        "answer": "400"
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,有圆 x² + y² = 36 以及点 P(−10, 15)、Q(6, t),其中 t > 0。线段 PQ 与该圆相切,即与圆恰好有一个交点。求 PQ² 的值。",
        "hint": "设直线 PQ 的斜率为 m,利用原点到直线的距离为 6 得到关于 m 的二次方程。对每个斜率求 x = 6 处的 y 值,取 t > 0 的那个。",
        "working": "第 1 步:过 P 且斜率为 m 的直线为 y − 15 = m(x + 10),即 mx − y + 10m + 15 = 0。(铅直线 x = −10 因 Q 的横坐标为 6 而不可能经过 Q,故排除。)\n第 2 步:原点到该直线的距离须等于半径 6,所以 |10m + 15|/√(m² + 1) = 6。两边平方得 100m² + 300m + 225 = 36m² + 36,即 64m² + 300m + 189 = 0。\n第 3 步:判别式为 300² − 4·64·189 = 90000 − 48384 = 41616 = 204²,所以 m = (−300 ± 204)/128,即 m = −3/4 或 m = −63/16。\n第 4 步:Q(6, t) 在直线上,所以 t = 15 + 16m。m = −3/4 时 t = 3;m = −63/16 时 t = −48。由 t > 0 得 t = 3。\n第 5 步:此时直线为 3x + 4y = 30,切点为 (3.6, 4.8)。切点的横坐标在 −10 与 6 之间,所以切点在线段 PQ 上。\n第 6 步:PQ² = (6 − (−10))² + (3 − 15)² = 16² + 12² = 256 + 144 = 400。\n检验:Q(6, 3) 满足 3·6 + 4·3 = 30。原点到该直线的距离为 30/5 = 6。P(−10, 15) 也满足 −30 + 60 = 30。",
        "answer": "400"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "subsets",
      "extremal-argument",
      "pairing-and-grouping"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "양의 정수의 집합이 'x와 y=2x를 동시에 원소로 갖는 두 원소'를 포함하지 않으면 그 집합을 배가 없는 집합이라고 하자. {1, 2, …, 60}의 부분집합 중 배가 없는 집합이 가질 수 있는 원소의 최대 개수를 구하여라.",
        "hint": "모든 양의 정수는 n = 2^k · m (m은 홀수)로 유일하게 쓰입니다. 두 수가 2배 관계에 있으면 홀수 부분 m이 같으므로, 홀수 부분이 같은 수끼리 사슬로 묶어 각 사슬에서 최대 몇 개를 고를 수 있는지 따로 구하세요.",
        "working": "1단계: 1부터 60까지의 수를 n = 2^k · m (m은 홀수)로 쓰고 홀수 부분 m이 같은 수끼리 묶는다. y = 2x이면 x와 y의 홀수 부분이 같으므로, 금지된 쌍은 모두 같은 사슬 m, 2m, 4m, … 안에서 이웃한 항끼리만 생긴다. 서로 다른 사슬 사이에는 제약이 없다.\n2단계: 사슬의 길이를 센다. m=1: 1,2,4,8,16,32 (길이 6). m=3: 3,6,12,24,48 (길이 5). m=5: 5,10,20,40 (길이 4). m=7: 7,14,28,56 (길이 4). m=9, 11, 13, 15: 길이 3 (예: 15,30,60). m=17, 19, 21, 23, 25, 27, 29: 길이 2 (예: 29,58). m=31, 33, …, 59 (15개): 길이 1.\n3단계(상한): 길이 L인 사슬에서 첫째와 둘째, 셋째와 넷째, … 를 짝지으면 겹치지 않는 쌍이 ⌊L/2⌋개 생기고, 각 쌍에서 최대 한 개만 고를 수 있다. 따라서 한 사슬에서 고를 수 있는 개수는 L − ⌊L/2⌋ = ⌈L/2⌉ 이하이다.\n4단계(달성): 각 사슬에서 첫째, 셋째, 다섯째 항을 고르면 선택된 두 수의 비가 4 이상이므로 2배 관계가 없고, 개수는 정확히 ⌈L/2⌉이다. 사슬마다 최댓값은 m=1: 3, m=3: 3, m=5: 2, m=7: 2, 길이 3인 사슬 4개: 각 2, 길이 2인 사슬 7개: 각 1, 길이 1인 사슬 15개: 각 1이다.\n5단계: 합은 3 + 3 + 2 + 2 + 4·2 + 7·1 + 15·1 = 40이다. 따라서 최대 원소 수는 40이다.\n검산: 사슬 길이의 합 6+5+4+4+12+14+15 = 60으로 1~60의 모든 수를 정확히 한 번씩 포함한다. 길이 6인 사슬은 4개가 아니라 3개만 고를 수 있고(1,4,16 등), 홀수이면서 31 이상인 수는 2배가 60을 넘으므로 모두 선택할 수 있다."
      },
      "en": {
        "prompt": "Call a set of positive integers doubling-free if it never contains two elements x and y with y = 2x. What is the greatest number of elements a doubling-free subset of {1, 2, …, 60} can have?",
        "hint": "Every positive integer is uniquely n = 2^k · m with m odd. Two numbers in a doubling relation share the same odd part m, so group numbers with equal odd part into chains and find the best choice within each chain separately.",
        "working": "Step 1: Write each n from 1 to 60 as n = 2^k · m with m odd, and group numbers with the same odd part m. If y = 2x then x and y have the same odd part, so every forbidden pair lies in one chain m, 2m, 4m, … and joins consecutive terms. Different chains do not interact.\nStep 2: Chain lengths. m=1: 1,2,4,8,16,32 (length 6). m=3: 3,6,12,24,48 (length 5). m=5: 5,10,20,40 (length 4). m=7: 7,14,28,56 (length 4). m=9, 11, 13, 15: length 3 (e.g. 15,30,60). m=17, 19, 21, 23, 25, 27, 29: length 2 (e.g. 29,58). m=31, 33, …, 59 (15 numbers): length 1.\nStep 3 (upper bound): In a chain of length L, pair the 1st with the 2nd, the 3rd with the 4th, and so on. This gives ⌊L/2⌋ disjoint pairs, and at most one element of each pair can be chosen. So at most L − ⌊L/2⌋ = ⌈L/2⌉ elements come from the chain.\nStep 4 (attainment): Take the 1st, 3rd, 5th, … terms of every chain. Any two chosen terms have ratio at least 4, so no doubling pair occurs, and the count is exactly ⌈L/2⌉. The maxima are: m=1: 3, m=3: 3, m=5: 2, m=7: 2, four chains of length 3: 2 each, seven chains of length 2: 1 each, fifteen chains of length 1: 1 each.\nStep 5: Total = 3 + 3 + 2 + 2 + 4·2 + 7·1 + 15·1 = 40. The greatest size is 40.\nCheck: The chain lengths add up to 6+5+4+4+12+14+15 = 60, so every number from 1 to 60 appears exactly once. The length-6 chain allows only 3 elements (such as 1, 4, 16), not 4. Odd numbers 31 and above have doubles beyond 60, so all of them can be taken."
      },
      "zh-Hans": {
        "prompt": "若一个正整数集合中不存在两个元素 x 与 y 满足 y = 2x,则称该集合为“无倍集”。{1, 2, …, 60} 的无倍子集最多可以有多少个元素?",
        "hint": "每个正整数都可唯一写成 n = 2^k · m(m 为奇数)。若两数互为二倍关系,则它们的奇数部分 m 相同,所以把奇数部分相同的数分成一条条链,分别求每条链中最多能取几个数。",
        "working": "第1步:把 1 到 60 中每个数写成 n = 2^k · m(m 为奇数),并把奇数部分 m 相同的数分为一组。若 y = 2x,则 x 与 y 的奇数部分相同,所以所有被禁止的数对都出现在同一条链 m, 2m, 4m, … 中,且是相邻两项。不同的链之间没有限制。\n第2步:各链的长度。m=1:1,2,4,8,16,32(长度 6)。m=3:3,6,12,24,48(长度 5)。m=5:5,10,20,40(长度 4)。m=7:7,14,28,56(长度 4)。m=9, 11, 13, 15:长度 3(例如 15,30,60)。m=17, 19, 21, 23, 25, 27, 29:长度 2(例如 29,58)。m=31, 33, …, 59(共 15 个):长度 1。\n第3步(上界):在长度为 L 的链中,把第1项与第2项、第3项与第4项……配对,得到 ⌊L/2⌋ 个互不相交的数对,每对至多取一个。因此每条链至多取 L − ⌊L/2⌋ = ⌈L/2⌉ 个。\n第4步(可达):在每条链中取第1、3、5……项,任意两个被取的项之比至少为 4,不会出现二倍关系,个数恰为 ⌈L/2⌉。各链最大值:m=1:3,m=3:3,m=5:2,m=7:2,长度为 3 的 4 条链各 2,长度为 2 的 7 条链各 1,长度为 1 的 15 条链各 1。\n第5步:总数 = 3 + 3 + 2 + 2 + 4·2 + 7·1 + 15·1 = 40。所以最大元素个数为 40。\n检验:各链长度之和为 6+5+4+4+12+14+15 = 60,恰好覆盖 1 到 60 每个数一次。长度为 6 的链只能取 3 个(如 1, 4, 16),不能取 4 个;31 及以上的奇数其二倍超过 60,所以都可以取。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "tangent-circles",
      "coordinate-geometry"
    ],
    "answer": "61",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 반지름이 4인 원 ω₁과 반지름이 9인 원 ω₂는 모두 x축 위쪽에서 x축에 접하고, 서로 외접한다. 원 ω₃은 x축 위쪽에서 x축에 접하고 ω₁, ω₂에 모두 외접하며, ω₃이 x축에 접하는 점은 ω₁, ω₂가 x축에 접하는 두 점 사이에 있다. ω₃의 반지름을 기약분수 p/q로 나타낼 때 p + q의 값을 구하여라.",
        "hint": "x축에 접하는 반지름 r인 원의 중심은 (x, r)입니다. 이 중심이 반지름 a인 원(중심 (0, a))에 외접한다는 조건을 쓰면 x²이 r과 a의 곱으로 간단히 정리됩니다.",
        "working": "1단계: ω₁의 중심을 (0, 4), ω₂의 중심을 (h, 9)(h > 0)로 둔다. 외접하므로 중심 사이의 거리는 4 + 9 = 13이고, h² + (9 − 4)² = 169에서 h = 12이다.\n2단계: ω₃의 반지름을 r, 중심을 (x, r)이라 하자. 접점이 두 접점 (0, 0)과 (12, 0) 사이에 있으므로 0 < x < 12이다.\n3단계: ω₁과의 외접 조건은 x² + (r − 4)² = (r + 4)²이고, 정리하면 x² = 16r, 즉 x = 4√r이다.\n4단계: ω₂와의 외접 조건은 (x − 12)² + (r − 9)² = (r + 9)²이고, 정리하면 (12 − x)² = 36r, 즉 12 − x = 6√r이다.\n5단계: 두 식을 더하면 12 = 10√r이므로 √r = 6/5, r = 36/25이다. 36과 25는 서로소이므로 p + q = 61이다.\n검산: x = 24/5이고 12 − x = 36/5 = 6·(6/5)로 두 식이 모두 성립한다. 또 ω₁ 중심과의 거리 제곱은 (24/5)² + (36/25 − 4)² = 18496/625 = (136/25)² = (r + 4)²이다. 접점이 두 접점 사이에 있다는 조건이 없다면 바깥쪽에서 두 원에 모두 외접하고 x축에 접하는 반지름 36인 원도 존재하므로, 이 조건이 해를 하나로 결정한다."
      },
      "en": {
        "prompt": "In the coordinate plane, circle ω₁ of radius 4 and circle ω₂ of radius 9 both lie above the x-axis and are tangent to it, and they are externally tangent to each other. Circle ω₃ lies above the x-axis, is tangent to the x-axis, is externally tangent to both ω₁ and ω₂, and touches the x-axis at a point between the points where ω₁ and ω₂ touch it. If the radius of ω₃ is p/q in lowest terms, find p + q.",
        "hint": "A circle of radius r tangent to the x-axis from above has centre (x, r). Writing external tangency with a circle of radius a (centre (0, a)) turns x² into a simple product of r and a.",
        "working": "Step 1: Put the centre of ω₁ at (0, 4) and the centre of ω₂ at (h, 9) with h > 0. External tangency gives centre distance 4 + 9 = 13, so h² + (9 − 4)² = 169 and h = 12.\nStep 2: Let ω₃ have radius r and centre (x, r). Its tangency point on the x-axis lies between (0, 0) and (12, 0), so 0 < x < 12.\nStep 3: Tangency with ω₁: x² + (r − 4)² = (r + 4)², which simplifies to x² = 16r, so x = 4√r.\nStep 4: Tangency with ω₂: (x − 12)² + (r − 9)² = (r + 9)², which simplifies to (12 − x)² = 36r, so 12 − x = 6√r.\nStep 5: Adding the two results gives 12 = 10√r, so √r = 6/5 and r = 36/25. Since gcd(36, 25) = 1, p + q = 61.\nCheck: x = 24/5 and 12 − x = 36/5 = 6·(6/5), so both relations hold. The squared distance to the centre of ω₁ is (24/5)² + (36/25 − 4)² = 18496/625 = (136/25)² = (r + 4)². Without the 'between' condition there is a second circle, of radius 36, tangent to the axis and externally tangent to both circles from outside; the condition picks out the small one."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,半径为 4 的圆 ω₁ 与半径为 9 的圆 ω₂ 都在 x 轴上方且与 x 轴相切,并且两圆外切。圆 ω₃ 位于 x 轴上方,与 x 轴相切,与 ω₁、ω₂ 都外切,且 ω₃ 与 x 轴的切点位于 ω₁、ω₂ 与 x 轴两个切点之间。若 ω₃ 的半径写成最简分数 p/q,求 p + q。",
        "hint": "与 x 轴相切且位于其上方、半径为 r 的圆,圆心为 (x, r)。写出它与半径为 a(圆心 (0, a))的圆外切的条件,x² 就会化成 r 与 a 的乘积形式。",
        "working": "第1步:设 ω₁ 的圆心为 (0, 4),ω₂ 的圆心为 (h, 9)(h > 0)。外切意味着圆心距为 4 + 9 = 13,所以 h² + (9 − 4)² = 169,得 h = 12。\n第2步:设 ω₃ 的半径为 r,圆心为 (x, r)。其与 x 轴的切点在 (0, 0) 与 (12, 0) 之间,所以 0 < x < 12。\n第3步:与 ω₁ 外切:x² + (r − 4)² = (r + 4)²,化简得 x² = 16r,即 x = 4√r。\n第4步:与 ω₂ 外切:(x − 12)² + (r − 9)² = (r + 9)²,化简得 (12 − x)² = 36r,即 12 − x = 6√r。\n第5步:两式相加得 12 = 10√r,所以 √r = 6/5,r = 36/25。因为 gcd(36, 25) = 1,所以 p + q = 61。\n检验:x = 24/5,12 − x = 36/5 = 6·(6/5),两式均成立。到 ω₁ 圆心的距离平方为 (24/5)² + (36/25 − 4)² = 18496/625 = (136/25)² = (r + 4)²。若没有“切点在两切点之间”这一条件,还存在半径为 36 的圆,它在外侧与两圆外切且与 x 轴相切;该条件排除了这个解。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "angle-bisector-theorem",
      "similarity",
      "angle-chasing"
    ],
    "answer": "261",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB = 13, BC = 14, CA = 15이다. 점 B와 점 C에서 각 A의 이등분선(직선)에 내린 수선의 발을 각각 M, N이라 하자. MN² = m/n (m, n은 서로소인 양의 정수)일 때 m + n의 값을 구하여라.",
        "hint": "각 A의 이등분선에 대해 B를 대칭이동하면 점 B'은 반직선 AC 위에 놓이고 AB' = 13입니다. 그러면 BB'는 이등분선에 수직이므로, MN은 선분 B'C를 이등분선에 정사영한 길이와 같습니다.",
        "working": "1단계: 각 A의 이등분선을 ℓ이라 하자. B를 ℓ에 대해 대칭이동한 점 B'은 AC 위에 있고 AB' = AB = 13이다(ℓ이 ∠BAB'을 이등분하는 이등변삼각형). 따라서 BB' ⊥ ℓ이고 B'C = 15 − 13 = 2이다.\n2단계: MN은 BC를 ℓ에 정사영한 길이이다. BC = BB' + B'C(벡터)에서 BB'는 ℓ에 수직이므로 정사영 길이가 0이다. 그러므로 MN은 B'C의 정사영 길이이다.\n3단계: B'C는 AC 위에 있고, AC는 ℓ과 ∠A/2의 각을 이룬다. 따라서 MN = B'C · cos(A/2) = 2cos(A/2)이다.\n4단계: 코사인법칙으로 cos A = (13² + 15² − 14²)/(2·13·15) = 198/390 = 33/65이다. 반각 공식에서 cos²(A/2) = (1 + 33/65)/2 = 49/65이다.\n5단계: MN² = 4 · 49/65 = 196/65이다. 196 = 2²·7²이고 65 = 5·13이므로 서로소이다. 따라서 m + n = 196 + 65 = 261이다.\n검산: A = (0, 0), C = (15, 0), B = (33/5, 56/5)로 놓으면 BC² = (42/5)² + (56/5)² = 196으로 맞다. 단위벡터 AB/13 = (33/65, 56/65)와 AC/15 = (1, 0)의 합 (98/65, 56/65)는 (7, 4)와 평행하므로 ℓ의 방향은 (7, 4)/√65이다. B와 C의 ℓ 방향 좌표는 각각 91/√65, 105/√65이고 차는 14/√65이므로 MN² = 196/65로 일치한다."
      },
      "en": {
        "prompt": "In triangle ABC, AB = 13, BC = 14 and CA = 15. Let M and N be the feet of the perpendiculars from B and from C, respectively, to the bisector (as a line) of angle A. If MN² = m/n with m and n relatively prime positive integers, find m + n.",
        "hint": "Reflect B across the bisector of angle A. The image B' lies on ray AC with AB' = 13, and BB' is perpendicular to the bisector, so MN equals the length of the projection of segment B'C onto the bisector.",
        "working": "Step 1: Let ℓ be the bisector of angle A. Reflecting B in ℓ gives a point B' on AC with AB' = AB = 13 (triangle ABB' is isosceles with ℓ bisecting the apex angle). So BB' ⊥ ℓ and B'C = 15 − 13 = 2.\nStep 2: MN is the length of the projection of BC onto ℓ. Since BC = BB' + B'C as vectors and BB' is perpendicular to ℓ, its projection is 0. Hence MN is the projection of B'C.\nStep 3: B'C lies along AC, which makes angle A/2 with ℓ. So MN = B'C · cos(A/2) = 2cos(A/2).\nStep 4: By the law of cosines, cos A = (13² + 15² − 14²)/(2·13·15) = 198/390 = 33/65. The half-angle formula gives cos²(A/2) = (1 + 33/65)/2 = 49/65.\nStep 5: MN² = 4 · 49/65 = 196/65. Since 196 = 2²·7² and 65 = 5·13, the fraction is in lowest terms and m + n = 196 + 65 = 261.\nCheck: Place A = (0, 0), C = (15, 0), B = (33/5, 56/5); then BC² = (42/5)² + (56/5)² = 196. The sum of unit vectors AB/13 = (33/65, 56/65) and AC/15 = (1, 0) is (98/65, 56/65), parallel to (7, 4), so ℓ has direction (7, 4)/√65. The ℓ-coordinates of B and C are 91/√65 and 105/√65, differing by 14/√65, so MN² = 196/65 again."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,AB = 13,BC = 14,CA = 15。设 M、N 分别是点 B、点 C 到角 A 的平分线(作为直线)所作垂线的垂足。若 MN² = m/n,其中 m、n 为互质的正整数,求 m + n。",
        "hint": "把 B 关于角 A 的平分线作对称,像点 B' 落在射线 AC 上且 AB' = 13。此时 BB' 垂直于角平分线,所以 MN 等于线段 B'C 在角平分线上的投影长度。",
        "working": "第1步:设 ℓ 为角 A 的平分线。B 关于 ℓ 的对称点 B' 在 AC 上,且 AB' = AB = 13(三角形 ABB' 是等腰三角形,ℓ 平分顶角)。于是 BB' ⊥ ℓ,且 B'C = 15 − 13 = 2。\n第2步:MN 是 BC 在 ℓ 上的投影长度。因为向量 BC = BB' + B'C,而 BB' 垂直于 ℓ,其投影为 0,所以 MN 就是 B'C 的投影长度。\n第3步:B'C 在 AC 上,而 AC 与 ℓ 的夹角为 A/2,所以 MN = B'C · cos(A/2) = 2cos(A/2)。\n第4步:由余弦定理,cos A = (13² + 15² − 14²)/(2·13·15) = 198/390 = 33/65。由半角公式,cos²(A/2) = (1 + 33/65)/2 = 49/65。\n第5步:MN² = 4 · 49/65 = 196/65。因为 196 = 2²·7²,65 = 5·13,分数已是最简,所以 m + n = 196 + 65 = 261。\n检验:取 A = (0, 0),C = (15, 0),B = (33/5, 56/5),则 BC² = (42/5)² + (56/5)² = 196。单位向量 AB/13 = (33/65, 56/65) 与 AC/15 = (1, 0) 之和为 (98/65, 56/65),与 (7, 4) 平行,所以 ℓ 的方向为 (7, 4)/√65。B、C 在 ℓ 方向上的坐标分别为 91/√65 与 105/√65,差为 14/√65,故 MN² = 196/65,与上面一致。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "combinations",
      "binomial-theorem"
    ],
    "answer": "182",
    "version": {
      "ko": {
        "prompt": "길이가 6인 암호는 P, Q, R 중 하나씩을 6칸에 나열한 문자열이다. P가 짝수 개, Q가 홀수 개 들어 있는 암호는 모두 몇 개인가?",
        "hint": "R이 아닌 칸의 개수를 j라 하면 짝수/홀수 조건이 j의 홀짝으로 바뀝니다. j를 고정하고 그 칸들의 위치를 먼저 고른 뒤, 그 칸에 P, Q를 채우는 방법을 이항계수의 합으로 세어 보세요.",
        "working": "1단계: R이 아닌 칸(P 또는 Q가 들어가는 칸)의 개수를 j라 하자. P의 개수는 짝수, Q의 개수는 홀수이므로 j = (P의 개수) + (Q의 개수)는 홀수여야 한다. 따라서 j = 1, 3, 5만 가능하다(j = 0이면 Q가 0개로 짝수이고, j = 6은 짝수이다).\n2단계: 6칸 중 R이 아닌 j개 칸의 위치를 고르는 방법은 C(6, j)가지이다.\n3단계: 그 j칸에 P, Q를 채울 때, j가 홀수이므로 P가 짝수 개이면 Q는 자동으로 홀수 개이다. 따라서 P의 개수가 짝수인 경우만 세면 되고, 그 수는 C(j,0) + C(j,2) + … = 2^(j−1)이다(이항정리에서 (1+1)^j + (1−1)^j = 2·(짝수 항의 합), 그리고 j ≥ 1에서 (1−1)^j = 0).\n4단계: 합하면 C(6,1)·2⁰ + C(6,3)·2² + C(6,5)·2⁴ = 6·1 + 20·4 + 6·16 = 6 + 80 + 96 = 182이다.\n검산: 이항정리로 Σ_{j 홀수} C(6, j)·2^j = (3⁶ − (−1)⁶)/2 = 364이고, 각 항이 2^(j−1)의 2배이므로 구하는 수는 364/2 = 182로 일치한다. 또 (P 짝수·Q 홀수)와 (P 홀수·Q 짝수)는 P, Q를 바꾸면 대응되어 개수가 같고, 네 가지 홀짝 유형의 개수는 183, 182, 182, 182로 합이 729 = 3⁶이다."
      },
      "en": {
        "prompt": "A code of length 6 is a string of 6 symbols, each equal to P, Q or R. How many codes contain an even number of P's and an odd number of Q's?",
        "hint": "Let j be the number of positions not holding R; the parity conditions become a condition on j. Fix j, choose which positions are non-R, then count the P/Q fillings using a sum of binomial coefficients.",
        "working": "Step 1: Let j be the number of positions that are not R (they hold P or Q). The number of P's is even and the number of Q's is odd, so j = (#P) + (#Q) must be odd. Only j = 1, 3, 5 are possible (j = 0 gives zero Q's, an even number; j = 6 is even).\nStep 2: The non-R positions can be chosen in C(6, j) ways.\nStep 3: Fill those j positions with P and Q. Because j is odd, an even number of P's automatically means an odd number of Q's. So we count fillings with an even number of P's: C(j,0) + C(j,2) + … = 2^(j−1). This follows from the binomial theorem: (1+1)^j + (1−1)^j = 2·(sum of even-index terms), and (1−1)^j = 0 for j ≥ 1.\nStep 4: Total = C(6,1)·2⁰ + C(6,3)·2² + C(6,5)·2⁴ = 6·1 + 20·4 + 6·16 = 6 + 80 + 96 = 182.\nCheck: By the binomial theorem Σ over odd j of C(6, j)·2^j = (3⁶ − (−1)⁶)/2 = 364, and our sum uses half of each term, giving 364/2 = 182. Also, swapping P and Q matches (P even, Q odd) with (P odd, Q even), so those classes have equal size, and the four parity classes number 183, 182, 182, 182, summing to 729 = 3⁶."
      },
      "zh-Hans": {
        "prompt": "长度为 6 的密码是由 6 个符号组成的字符串,每个符号为 P、Q 或 R。含有偶数个 P 且奇数个 Q 的密码共有多少个?",
        "hint": "设不是 R 的位置有 j 个,则奇偶条件变成关于 j 的条件。固定 j,先选出这些位置,再用二项式系数之和来数 P、Q 的填法。",
        "working": "第1步:设不是 R 的位置(放 P 或 Q)有 j 个。P 的个数为偶数,Q 的个数为奇数,所以 j = P 的个数 + Q 的个数 必为奇数。因此只能是 j = 1, 3, 5(j = 0 时 Q 有 0 个,是偶数;j = 6 为偶数)。\n第2步:从 6 个位置中选出这 j 个非 R 位置,有 C(6, j) 种方法。\n第3步:在这 j 个位置填 P 与 Q。因为 j 为奇数,P 的个数为偶数时 Q 的个数自动为奇数。所以只需数 P 的个数为偶数的填法:C(j,0) + C(j,2) + … = 2^(j−1)。这来自二项式定理:(1+1)^j + (1−1)^j = 2·(偶数项之和),且 j ≥ 1 时 (1−1)^j = 0。\n第4步:总数 = C(6,1)·2⁰ + C(6,3)·2² + C(6,5)·2⁴ = 6·1 + 20·4 + 6·16 = 6 + 80 + 96 = 182。\n检验:由二项式定理,对奇数 j 求和 Σ C(6, j)·2^j = (3⁶ − (−1)⁶)/2 = 364,而我们的每一项恰为其一半,所以结果为 364/2 = 182。另外,交换 P 与 Q 可把(P 偶、Q 奇)与(P 奇、Q 偶)一一对应,两类个数相同;四种奇偶类型的个数为 183、182、182、182,和为 729 = 3⁶。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "geometric-probability",
      "sector",
      "equilateral-triangle"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 1인 정사각형 ABCD의 내부에서 점 P를 임의로(균등하게) 택한다. AP < 1, BP < 1이고, P가 변 CD보다 변 AB에서 더 가까우면 P를 '균형점'이라 하자. P가 균형점일 확률은 양의 정수 a, b, c, d (a, b, c, d의 최대공약수는 1)에 의해 (aπ + b√3 − c)/d로 나타내어진다. a + b + c + d의 값을 구하여라.",
        "hint": "A = (0, 0), B = (1, 0)으로 놓으면 '변 AB에 더 가깝다'는 조건은 y < 1/2입니다. 직선 x = 1/2에 대한 대칭을 이용해 x ≥ 1/2인 절반만 구하고, 그 영역을 A를 중심으로 한 부채꼴과 작은 직각삼각형들로 나누어 보세요.",
        "working": "1단계: A = (0, 0), B = (1, 0), C = (1, 1), D = (0, 1)로 놓는다. AB까지의 거리는 y, CD까지의 거리는 1 − y이므로 조건은 y < 1/2이다. 따라서 영역은 0 ≤ y < 1/2, x² + y² < 1, (x − 1)² + y² < 1이다(전체 확률은 정사각형의 넓이 1에 대한 이 영역의 넓이).\n2단계: 이 영역은 직선 x = 1/2에 대해 대칭이고(A와 B가 서로 바뀐다), x ≥ 1/2이면 BP ≤ AP이므로 이 절반에서는 AP < 1만 실질적인 조건이다. 따라서 R = {x ≥ 1/2, 0 ≤ y ≤ 1/2, x² + y² < 1}의 넓이를 구하고 2배 하면 된다.\n3단계: 원 x² + y² = 1과 y = 1/2의 교점 E = (√3/2, 1/2)는 A에서 30° 방향에 있다. A를 중심으로 0°에서 30°까지의 부채꼴의 넓이는 π/12이다. 이 부채꼴에서 x < 1/2인 부분은 꼭짓점 A, F = (1/2, 0), G = (1/2, √3/6)인 삼각형이고 넓이는 (1/2)(1/2)(√3/6) = √3/24이므로 뺀다.\n4단계: 30° 반직선 위쪽, y ≤ 1/2, x ≥ 1/2인 부분은 꼭짓점 G, E, H = (1/2, 1/2)인 직각삼각형이다. 밑변 HE = (√3 − 1)/2, 높이 HG = (3 − √3)/6이므로 넓이는 (1/2)·(√3 − 1)/2·(3 − √3)/6 = (4√3 − 6)/24이다. 이 삼각형은 원판 안에 있다(꼭짓점이 모두 원판 안 또는 원 위).\n5단계: R의 넓이 = π/12 − √3/24 + (4√3 − 6)/24 = π/12 + (3√3 − 6)/24이다. 2배 하면 확률은 π/6 + (3√3 − 6)/12 = (2π + 3√3 − 6)/12이다. a = 2, b = 3, c = 6, d = 12이고 최대공약수는 1이다. π, √3, 1은 유리수 위에서 일차독립이므로 이 표현은 유일하다. 따라서 a + b + c + d = 23이다.\n검산: 수치로 (6.2832 + 5.1962 − 6)/12 ≈ 0.4566이다. 두 원이 겹친 렌즈의 윗부분 넓이 π/3 − √3/4 ≈ 0.6142 중 y < 1/2인 부분이 0.4566, y > 1/2인 부분이 약 0.158로 합리적이다. 또 렌즈의 최고점 높이는 √3/2 < 1이므로 렌즈의 윗부분은 모두 정사각형 안에 있다."
      },
      "en": {
        "prompt": "A point P is chosen uniformly at random in the interior of a square ABCD of side 1. Call P balanced if AP < 1, BP < 1, and P is closer to side AB than to side CD. The probability that P is balanced can be written as (aπ + b√3 − c)/d, where a, b, c, d are positive integers with greatest common divisor 1. Find a + b + c + d.",
        "hint": "With A = (0, 0) and B = (1, 0), 'closer to AB than to CD' means y < 1/2. Use the symmetry about x = 1/2 to handle only the half with x ≥ 1/2, and split that region into a sector centred at A and small right triangles.",
        "working": "Step 1: Set A = (0, 0), B = (1, 0), C = (1, 1), D = (0, 1). The distance to AB is y and to CD is 1 − y, so the condition is y < 1/2. The region is 0 ≤ y < 1/2, x² + y² < 1, (x − 1)² + y² < 1, and the probability equals its area (the square has area 1).\nStep 2: The region is symmetric about x = 1/2 (A and B swap). For x ≥ 1/2 we have BP ≤ AP, so only AP < 1 matters on this half. So find the area of R = {x ≥ 1/2, 0 ≤ y ≤ 1/2, x² + y² < 1} and double it.\nStep 3: The circle x² + y² = 1 meets y = 1/2 at E = (√3/2, 1/2), which is at 30° from A. The sector at A from 0° to 30° has area π/12. The part of it with x < 1/2 is the triangle with vertices A, F = (1/2, 0), G = (1/2, √3/6), of area (1/2)(1/2)(√3/6) = √3/24; subtract it.\nStep 4: The part of R above the 30° ray is the right triangle with vertices G, E, H = (1/2, 1/2). Its legs are HE = (√3 − 1)/2 and HG = (3 − √3)/6, so its area is (1/2)·(√3 − 1)/2·(3 − √3)/6 = (4√3 − 6)/24. It lies inside the disc since its vertices are in the closed disc.\nStep 5: Area of R = π/12 − √3/24 + (4√3 − 6)/24 = π/12 + (3√3 − 6)/24. Doubling, the probability is π/6 + (3√3 − 6)/12 = (2π + 3√3 − 6)/12. So a = 2, b = 3, c = 6, d = 12 with gcd 1. Because π, √3 and 1 are linearly independent over the rationals, this form is unique. Hence a + b + c + d = 23.\nCheck: Numerically (6.2832 + 5.1962 − 6)/12 ≈ 0.4566. The upper half of the lens where both discs overlap has area π/3 − √3/4 ≈ 0.6142; the part with y < 1/2 is 0.4566 and the part with y > 1/2 is about 0.158, which is plausible. The lens peaks at height √3/2 < 1, so the whole half-lens lies inside the square."
      },
      "zh-Hans": {
        "prompt": "在边长为 1 的正方形 ABCD 内部均匀随机地取一点 P。若 AP < 1,BP < 1,且 P 到边 AB 的距离小于到边 CD 的距离,则称 P 为“均衡点”。P 为均衡点的概率可写成 (aπ + b√3 − c)/d,其中 a、b、c、d 为正整数且最大公约数为 1。求 a + b + c + d。",
        "hint": "取 A = (0, 0),B = (1, 0),则“离 AB 更近”等价于 y < 1/2。利用关于直线 x = 1/2 的对称性,只算 x ≥ 1/2 的一半,并把该区域分成以 A 为圆心的扇形和几个小直角三角形。",
        "working": "第1步:取 A = (0, 0),B = (1, 0),C = (1, 1),D = (0, 1)。到 AB 的距离为 y,到 CD 的距离为 1 − y,所以条件为 y < 1/2。区域为 0 ≤ y < 1/2,x² + y² < 1,(x − 1)² + y² < 1,概率等于该区域的面积(正方形面积为 1)。\n第2步:该区域关于 x = 1/2 对称(A 与 B 互换)。当 x ≥ 1/2 时 BP ≤ AP,所以这一半中只有 AP < 1 起作用。因此只需求 R = {x ≥ 1/2, 0 ≤ y ≤ 1/2, x² + y² < 1} 的面积,再乘以 2。\n第3步:圆 x² + y² = 1 与直线 y = 1/2 的交点为 E = (√3/2, 1/2),它在 A 的 30° 方向上。以 A 为圆心、从 0° 到 30° 的扇形面积为 π/12。其中 x < 1/2 的部分是顶点为 A、F = (1/2, 0)、G = (1/2, √3/6) 的三角形,面积为 (1/2)(1/2)(√3/6) = √3/24,需要减去。\n第4步:R 中位于 30° 射线上方的部分是顶点为 G、E、H = (1/2, 1/2) 的直角三角形,两条直角边为 HE = (√3 − 1)/2,HG = (3 − √3)/6,面积为 (1/2)·(√3 − 1)/2·(3 − √3)/6 = (4√3 − 6)/24。该三角形的顶点都在闭圆盘内,所以整个三角形在圆盘内。\n第5步:R 的面积 = π/12 − √3/24 + (4√3 − 6)/24 = π/12 + (3√3 − 6)/24。乘以 2,概率为 π/6 + (3√3 − 6)/12 = (2π + 3√3 − 6)/12。于是 a = 2,b = 3,c = 6,d = 12,最大公约数为 1。由于 π、√3、1 在有理数上线性无关,这种表示是唯一的。所以 a + b + c + d = 23。\n检验:数值上 (6.2832 + 5.1962 − 6)/12 ≈ 0.4566。两圆重叠形成的透镜形区域的上半部分面积为 π/3 − √3/4 ≈ 0.6142,其中 y < 1/2 的部分为 0.4566,y > 1/2 的部分约为 0.158,合理。透镜的最高点高度 √3/2 < 1,所以其上半部分完全位于正方形内。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2025 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
