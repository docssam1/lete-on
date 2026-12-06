// GFIELD-authored item-specific practice linked to 2025 AMC 12A questions.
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
    "answer": "140",
    "version": {
      "ko": {
        "prompt": "도시 P에서 도시 Q까지 300 km 길이의 직선 선로가 있습니다. 화물열차가 오전 9시 정각에 P를 출발해 시속 40 km로 일정하게 Q를 향해 달립니다. 같은 선로의 옆 선로에서 여객열차가 오전 10시 30분에 P를 출발해 시속 70 km로 일정하게 Q를 향해 달립니다. 여객열차가 화물열차를 따라잡는 지점은 P에서 몇 km 떨어져 있습니까?",
        "hint": "화물열차가 출발한 지 t시간 뒤를 기준으로, 두 열차가 P에서 이동한 거리를 각각 t로 나타내고, 여객열차는 1.5시간 늦게 출발했음을 반영해 두 거리를 같다고 놓으세요.",
        "working": "1단계: 화물열차가 9시에 출발한 뒤 t시간이 지난 시점을 생각합니다. 화물열차의 이동 거리는 40t km입니다.\n2단계: 여객열차는 1.5시간 늦게 출발하므로 t ≥ 1.5에서 이동 거리는 70(t − 1.5) km입니다.\n3단계: 따라잡는 순간 두 거리가 같으므로 40t = 70(t − 1.5)입니다. 정리하면 30t = 105이므로 t = 3.5, 즉 낮 12시 30분입니다. 이는 t ≥ 1.5를 만족하므로 유효합니다.\n4단계: 그 지점은 P에서 40 × 3.5 = 140 km 떨어져 있습니다.\n5단계: 검산: 여객열차는 2시간 달렸으므로 70 × 2 = 140 km로 일치합니다. 또 10시 30분에 두 열차의 간격은 40 × 1.5 = 60 km이고 좁혀지는 속력은 70 − 40 = 30 km/h이므로 60 ÷ 30 = 2시간 뒤에 만나 같은 결과입니다. 여객열차가 더 빠르므로 따라잡는 것이 가능하고, 140 km는 300 km보다 작아 Q에 도착하기 전입니다. 정답은 140입니다."
      },
      "en": {
        "prompt": "A straight railway line runs 300 km from city P to city Q. A freight train leaves P at 9:00 a.m. and travels toward Q at a constant 40 km/h. On the adjacent track, a passenger train leaves P at 10:30 a.m. and travels toward Q at a constant 70 km/h. How many kilometres from P is the point where the passenger train catches up with the freight train?",
        "hint": "Measure time t in hours since the freight train left, write each train's distance from P in terms of t (the passenger train starts 1.5 hours late), and set the two distances equal.",
        "working": "Step 1: Let t be the number of hours after 9:00 a.m. The freight train has travelled 40t km.\nStep 2: The passenger train starts 1.5 hours later, so for t ≥ 1.5 it has travelled 70(t − 1.5) km.\nStep 3: The trains are together when the distances are equal: 40t = 70(t − 1.5). This gives 30t = 105, so t = 3.5, that is 12:30 p.m. This satisfies t ≥ 1.5, so it is valid.\nStep 4: The distance from P is 40 × 3.5 = 140 km.\nStep 5: Check: the passenger train has travelled 2 hours, and 70 × 2 = 140 km, which matches. Alternatively, at 10:30 the gap is 40 × 1.5 = 60 km and the closing speed is 70 − 40 = 30 km/h, so the catch-up takes 60 ÷ 30 = 2 hours, giving the same result. The passenger train is faster, so it can catch up, and 140 < 300, so this happens before Q. The answer is 140."
      },
      "zh-Hans": {
        "prompt": "从城市P到城市Q有一条长300公里的笔直铁路。一列货运列车在上午9:00从P出发，以每小时40公里的恒定速度驶向Q。在相邻的轨道上，一列客运列车在上午10:30从P出发，以每小时70公里的恒定速度驶向Q。客运列车追上货运列车的地点离P多少公里？",
        "hint": "以货运列车出发后的小时数t为变量，分别用t表示两列列车离P的距离（客运列车晚出发1.5小时），再令两个距离相等。",
        "working": "第1步：设t为上午9:00之后经过的小时数，货运列车行驶了40t公里。\n第2步：客运列车晚1.5小时出发，所以当t ≥ 1.5时，它行驶了70(t − 1.5)公里。\n第3步：追上时两者距离相等：40t = 70(t − 1.5)，即30t = 105，得t = 3.5，也就是中午12:30。该值满足t ≥ 1.5，因此有效。\n第4步：追上地点离P的距离为40 × 3.5 = 140公里。\n第5步：检验：客运列车行驶了2小时，70 × 2 = 140公里，与上面一致。也可这样验证：10:30时两车相距40 × 1.5 = 60公里，相对接近速度为70 − 40 = 30公里/小时，所以需要60 ÷ 30 = 2小时，结果相同。客运列车更快，所以能够追上；且140 < 300，追上发生在到达Q之前。答案是140。"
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
    "answer": "72",
    "version": {
      "ko": {
        "prompt": "한 탱크에 부피비로 소금 25%인 소금물 60 L가 들어 있습니다. 여기에 부피비로 소금 55%인 더 진한 소금물 x L를 붓자 혼합액의 소금 비율이 정확히 40%가 되었습니다. 섞어도 부피는 그대로 더해진다고 할 때, 최종 혼합액에 들어 있는 소금이 아닌 물은 몇 L입니까?",
        "hint": "소금의 양이 보존된다는 식 (처음 소금) + (더한 소금) = 40% × (전체 부피)을 x에 대한 일차방정식으로 세우세요. 마지막에는 소금의 양이 아니라 물의 양을 묻는다는 점에 주의하세요.",
        "working": "1단계: 처음 소금의 양은 0.25 × 60 = 15 L이고, 더한 소금의 양은 0.55x L입니다. 전체 부피는 60 + x L입니다.\n2단계: 소금의 양이 보존되므로 15 + 0.55x = 0.40(60 + x)입니다.\n3단계: 전개하면 15 + 0.55x = 24 + 0.40x이므로 0.15x = 9, 즉 x = 60입니다. x > 0이므로 유효합니다.\n4단계: 최종 부피는 60 + 60 = 120 L이고, 소금은 0.40 × 120 = 48 L이므로 물은 120 − 48 = 72 L입니다.\n5단계: 검산: 처음 물은 0.75 × 60 = 45 L, 더한 물은 0.45 × 60 = 27 L이고 합은 72 L입니다. 소금도 15 + 0.55 × 60 = 48 L로 120 L의 40%입니다. 정답은 72입니다."
      },
      "en": {
        "prompt": "A tank holds 60 litres of brine that is 25% salt by volume. A technician pours in x litres of a stronger brine that is 55% salt by volume, and the resulting mixture is exactly 40% salt. Assuming volumes simply add when mixed, how many litres of non-salt (water) are in the final mixture?",
        "hint": "Conserve the amount of salt: (initial salt) + (added salt) = 40% of the total volume, which is a linear equation in x. Note that the question asks for the amount of water, not salt.",
        "working": "Step 1: The initial salt is 0.25 × 60 = 15 L and the added salt is 0.55x L. The total volume is 60 + x litres.\nStep 2: Salt is conserved, so 15 + 0.55x = 0.40(60 + x).\nStep 3: Expanding gives 15 + 0.55x = 24 + 0.40x, so 0.15x = 9 and x = 60. Since x > 0, this is valid.\nStep 4: The final volume is 60 + 60 = 120 L and the salt is 0.40 × 120 = 48 L, so the water is 120 − 48 = 72 L.\nStep 5: Check: the initial water is 0.75 × 60 = 45 L and the added water is 0.45 × 60 = 27 L, totalling 72 L. The salt is 15 + 0.55 × 60 = 48 L, which is 40% of 120 L. The answer is 72."
      },
      "zh-Hans": {
        "prompt": "一个水箱里有60升按体积计含盐25%的盐水。技术员向其中倒入x升按体积计含盐55%的更浓盐水，混合后盐水的含盐率恰好为40%。假设混合时体积直接相加，最终混合液中不含盐的水有多少升？",
        "hint": "利用盐量守恒：（原有盐量）+（加入盐量）= 40% ×（总体积），得到关于x的一元一次方程。注意题目最后问的是水量，不是盐量。",
        "working": "第1步：原有盐量为0.25 × 60 = 15升，加入的盐量为0.55x升，总体积为60 + x升。\n第2步：盐量守恒，所以15 + 0.55x = 0.40(60 + x)。\n第3步：展开得15 + 0.55x = 24 + 0.40x，故0.15x = 9，x = 60。因为x > 0，所以有效。\n第4步：最终体积为60 + 60 = 120升，盐量为0.40 × 120 = 48升，因此水量为120 − 48 = 72升。\n第5步：检验：原有水量为0.75 × 60 = 45升，加入的水量为0.45 × 60 = 27升，合计72升。盐量为15 + 0.55 × 60 = 48升，恰为120升的40%。答案是72。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "system-of-equations",
      "mean",
      "ages"
    ],
    "answer": "42",
    "version": {
      "ko": {
        "prompt": "어느 합창단의 두 파트에 속한 단원은 모두 12명입니다. 알토 파트 단원들의 평균 나이는 30세이고, 베이스 파트 단원들의 평균 나이는 50세입니다. 나이가 자연수인 초청 가수 모가 알토 파트에 들어가면 그 파트의 평균 나이가 32세가 되고, 베이스 파트에 들어가면 그 파트의 평균 나이가 49세가 됩니다. 모의 나이는 몇 세입니까?",
        "hint": "알토가 a명, 베이스가 b명, 모의 나이를 M이라 하고 평균 = 나이의 합 ÷ 인원수 식을 두 파트에 각각 세운 뒤, a + b = 12와 함께 연립하세요.",
        "working": "1단계: 알토 a명, 베이스 b명, 모의 나이를 M이라 하면 a + b = 12이고 a, b는 양의 정수입니다.\n2단계: 모가 알토에 들어가면 30a + M = 32(a + 1)이므로 M = 2a + 32입니다.\n3단계: 모가 베이스에 들어가면 50b + M = 49(b + 1)이므로 M = 49 − b입니다.\n4단계: 두 식을 같게 놓으면 2a + 32 = 49 − b, 즉 2a + b = 17입니다. a + b = 12를 빼면 a = 5, b = 7이 되고, 둘 다 양의 정수라 조건에 맞습니다.\n5단계: M = 2 × 5 + 32 = 42입니다. 다른 식으로도 M = 49 − 7 = 42로 같습니다.\n6단계: 검산: 알토는 (30 × 5 + 42) ÷ 6 = 192 ÷ 6 = 32, 베이스는 (50 × 7 + 42) ÷ 8 = 392 ÷ 8 = 49입니다. 해는 하나뿐이므로 정답은 42입니다."
      },
      "en": {
        "prompt": "A choir has two sections with 12 singers in total. The altos have a mean age of 30 and the basses have a mean age of 50. A guest singer, Mo, whose age is a whole number of years, would raise the mean age of the altos to 32 if Mo joined them, and would lower the mean age of the basses to 49 if Mo joined them instead. How old is Mo?",
        "hint": "Let a and b be the numbers of altos and basses and M be Mo's age. Write mean = (sum of ages) ÷ (number of people) for each section, then combine with a + b = 12.",
        "working": "Step 1: Let there be a altos and b basses, and let Mo be M years old. Then a + b = 12, with a and b positive integers.\nStep 2: If Mo joins the altos, 30a + M = 32(a + 1), so M = 2a + 32.\nStep 3: If Mo joins the basses, 50b + M = 49(b + 1), so M = 49 − b.\nStep 4: Equating the two expressions gives 2a + 32 = 49 − b, that is 2a + b = 17. Subtracting a + b = 12 gives a = 5 and b = 7, both positive integers as required.\nStep 5: M = 2 × 5 + 32 = 42. The other expression gives M = 49 − 7 = 42 as well.\nStep 6: Check: the altos' new mean is (30 × 5 + 42) ÷ 6 = 192 ÷ 6 = 32 and the basses' new mean is (50 × 7 + 42) ÷ 8 = 392 ÷ 8 = 49. The solution is unique, so the answer is 42."
      },
      "zh-Hans": {
        "prompt": "一个合唱团有两个声部，共12名歌手。女低音声部的平均年龄为30岁，男低音声部的平均年龄为50岁。客座歌手莫的年龄是整数岁。如果莫加入女低音声部，该声部的平均年龄会变为32岁；如果莫改为加入男低音声部，该声部的平均年龄会变为49岁。莫多少岁？",
        "hint": "设女低音有a人、男低音有b人，莫的年龄为M。对两个声部分别列出“平均数 = 年龄总和 ÷ 人数”，再与a + b = 12联立。",
        "working": "第1步：设女低音有a人，男低音有b人，莫的年龄为M岁，则a + b = 12，且a、b为正整数。\n第2步：莫加入女低音：30a + M = 32(a + 1)，所以M = 2a + 32。\n第3步：莫加入男低音：50b + M = 49(b + 1)，所以M = 49 − b。\n第4步：令两式相等：2a + 32 = 49 − b，即2a + b = 17。再减去a + b = 12，得a = 5，b = 7，均为正整数，符合要求。\n第5步：M = 2 × 5 + 32 = 42，另一式给出M = 49 − 7 = 42，一致。\n第6步：检验：女低音新平均数为(30 × 5 + 42) ÷ 6 = 192 ÷ 6 = 32，男低音新平均数为(50 × 7 + 42) ÷ 8 = 392 ÷ 8 = 49。解是唯一的，所以答案是42。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "logical-deduction",
      "casework"
    ],
    "answer": "5",
    "version": {
      "ko": {
        "prompt": "카드 한 장에 다음 다섯 문장이 적혀 있습니다.\n(1) 이 다섯 문장 중 참인 문장은 3개 이상이다.\n(2) 이 다섯 문장 중 참인 문장은 2개 이하이다.\n(3) 이 다섯 문장 중 참인 문장의 개수는 짝수이다.\n(4) 이 다섯 문장 중 참인 문장은 1개 이상이다.\n(5) 이 다섯 문장 중 참인 문장은 3개 이하이다.\n위 설명이 모순 없이 성립하도록 각 문장의 참·거짓이 정해진다고 할 때, 거짓인 문장의 번호를 모두 더한 값은 얼마입니까?",
        "hint": "참인 문장의 개수를 T라 하고 T = 0, 1, 2, 3, 4, 5 각각에 대해 실제로 참이 되는 문장 수를 세어, T와 일치하는 경우만 남기세요.",
        "working": "1단계: 참인 문장의 개수를 T(0 ≤ T ≤ 5)라 합니다. 각 문장이 참이 되는 조건은 (1) T ≥ 3, (2) T ≤ 2, (3) T가 짝수, (4) T ≥ 1, (5) T ≤ 3입니다.\n2단계: T 값마다 조건을 만족하는 문장 수를 셉니다. T = 0 → (2), (3), (5)로 3개. T = 1 → (2), (4), (5)로 3개. T = 2 → (2), (3), (4), (5)로 4개. T = 3 → (1), (4), (5)로 3개. T = 4 → (1), (3), (4)로 3개. T = 5 → (1), (4)로 2개.\n3단계: 실제 참인 문장 수가 T와 같아야 모순이 없습니다. T = 3일 때만 개수 3이 일치하고, 나머지 값은 모두 불일치합니다(0 ≠ 3, 1 ≠ 3, 2 ≠ 4, 4 ≠ 3, 5 ≠ 2).\n4단계: T = 3이면 참인 문장은 (1), (4), (5)이고 거짓인 문장은 (2), (3)입니다. 이 경우 (2) 3 ≤ 2는 거짓, (3) 3은 홀수이므로 거짓이라 자기 자신의 판정도 맞습니다.\n5단계: 거짓인 문장의 번호의 합은 2 + 3 = 5입니다. 정답은 5입니다."
      },
      "en": {
        "prompt": "A card carries the following five statements.\n(1) At least 3 of these five statements are true.\n(2) At most 2 of these five statements are true.\n(3) The number of true statements among these five is even.\n(4) At least 1 of these five statements is true.\n(5) At most 3 of these five statements are true.\nAssuming the truth values are assigned consistently, what is the sum of the numbers of the false statements?",
        "hint": "Let T be the number of true statements. For each T = 0, 1, 2, 3, 4, 5 count how many statements are actually true, and keep only the values of T that match their own count.",
        "working": "Step 1: Let T (0 ≤ T ≤ 5) be the number of true statements. The statements are true exactly when (1) T ≥ 3, (2) T ≤ 2, (3) T is even, (4) T ≥ 1, (5) T ≤ 3.\nStep 2: Count the satisfied statements for each T. T = 0 → (2), (3), (5): 3. T = 1 → (2), (4), (5): 3. T = 2 → (2), (3), (4), (5): 4. T = 3 → (1), (4), (5): 3. T = 4 → (1), (3), (4): 3. T = 5 → (1), (4): 2.\nStep 3: A consistent assignment needs the actual count to equal T. Only T = 3 matches (the others fail: 0 ≠ 3, 1 ≠ 3, 2 ≠ 4, 4 ≠ 3, 5 ≠ 2).\nStep 4: With T = 3, the true statements are (1), (4), (5) and the false ones are (2) and (3). Check: (2) says 3 ≤ 2, which is false, and (3) says 3 is even, which is false, so each statement's verdict agrees with itself.\nStep 5: The sum of the numbers of the false statements is 2 + 3 = 5. The answer is 5."
      },
      "zh-Hans": {
        "prompt": "一张卡片上写着下面五句话。\n(1) 这五句话中至少有3句是真的。\n(2) 这五句话中至多有2句是真的。\n(3) 这五句话中真话的数量是偶数。\n(4) 这五句话中至少有1句是真的。\n(5) 这五句话中至多有3句是真的。\n假设各句话的真假能够前后一致地确定，那么所有假话的编号之和是多少？",
        "hint": "设真话的数量为T，对T = 0, 1, 2, 3, 4, 5分别数出实际成立的句子个数，只保留与T自身相等的情形。",
        "working": "第1步：设真话的数量为T（0 ≤ T ≤ 5）。各句为真的条件分别是：(1) T ≥ 3，(2) T ≤ 2，(3) T为偶数，(4) T ≥ 1，(5) T ≤ 3。\n第2步：对每个T数出成立的句子数。T = 0 → (2)、(3)、(5)，共3句；T = 1 → (2)、(4)、(5)，共3句；T = 2 → (2)、(3)、(4)、(5)，共4句；T = 3 → (1)、(4)、(5)，共3句；T = 4 → (1)、(3)、(4)，共3句；T = 5 → (1)、(4)，共2句。\n第3步：自洽要求实际成立的句数等于T。只有T = 3相符，其余都不符（0 ≠ 3，1 ≠ 3，2 ≠ 4，4 ≠ 3，5 ≠ 2）。\n第4步：T = 3时，真话是(1)、(4)、(5)，假话是(2)和(3)。检验：(2)说3 ≤ 2，为假；(3)说3是偶数，为假，每句话的判定都与自身一致。\n第5步：假话的编号之和为2 + 3 = 5。答案是5。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "geometric-sequence",
      "area-ratio"
    ],
    "answer": "64",
    "version": {
      "ko": {
        "prompt": "변이 서로 평행한 정사각형 Q0, Q1, Q2, …가 모두 같은 중심을 가지며, 각 Q(n+1)의 한 변의 길이는 Qn의 한 변의 길이의 k배입니다(0 < k < 1이고 k는 모든 n에 대해 같습니다). Q0의 한 변의 길이는 27입니다. Q0와 Q1 사이의 고리 모양 영역, Q3와 Q4 사이의 고리 모양 영역, Q6와 Q7 사이의 고리 모양 영역, …처럼 3번째마다 한 번씩 색칠하고, 나머지 고리 모양 영역은 칠하지 않습니다. 색칠한 부분의 전체 넓이가 Q0 넓이의 81/133일 때, Q3의 넓이는 얼마입니까?",
        "hint": "x = k²이라 두면 고리 하나의 넓이는 바로 바깥 정사각형 넓이의 (1 − x)배입니다. Q3 안쪽은 전체 모양이 x³배로 축소된 닮은 도형임을 이용해 색칠 비율 S에 대한 방정식을 세우세요.",
        "working": "1단계: x = k²라 하면 정사각형 넓이는 Q0에서 Q1으로 갈 때마다 x배가 됩니다. 따라서 Q0 넓이를 1로 보면 Q0와 Q1 사이의 고리 넓이는 1 − x입니다.\n2단계: 색칠 규칙은 3개 고리마다 반복되므로 Q3 안쪽의 모양은 전체 모양과 닮음이며 넓이비는 x³입니다. 색칠 비율을 S라 하면 S = (1 − x) + x³S입니다.\n3단계: S(1 − x³) = 1 − x에서 x ≠ 1이므로 S = 1/(1 + x + x²)입니다. 0 < x < 1이라 무한히 반복되는 색칠 넓이의 합이 수렴하므로 이 식이 유효합니다.\n4단계: S = 81/133이므로 1 + x + x² = 133/81, 즉 81x² + 81x − 52 = 0입니다. 인수분해하면 (9x − 4)(9x + 13) = 0이고 x > 0이므로 x = 4/9(k = 2/3)입니다.\n5단계: Q0의 넓이는 27² = 729이므로 Q3의 넓이는 729 × x³ = 729 × 64/729 = 64입니다(변의 길이는 27 × (2/3)³ = 8).\n6단계: 검산: 1 + 4/9 + 16/81 = 133/81이므로 S = 81/133으로 조건과 일치합니다. 정답은 64입니다."
      },
      "en": {
        "prompt": "Squares Q0, Q1, Q2, … share a common centre and have parallel sides, and the side length of each Q(n+1) is k times the side length of Qn, where 0 < k < 1 is the same for every n. The side length of Q0 is 27. The ring-shaped region between Q0 and Q1 is shaded, the ring between Q3 and Q4 is shaded, the ring between Q6 and Q7 is shaded, and so on, shading every third ring; all other rings are left unshaded. If the total shaded area is 81/133 of the area of Q0, what is the area of Q3?",
        "hint": "Let x = k². Each ring has area (1 − x) times that of the square just outside it. Use the fact that the figure inside Q3 is a copy of the whole figure scaled by x³ in area to write an equation for the shaded fraction S.",
        "working": "Step 1: Let x = k². Each square has x times the area of the previous one. Taking the area of Q0 as 1, the ring between Q0 and Q1 has area 1 − x.\nStep 2: The shading rule repeats every three rings, so the pattern inside Q3 is a copy of the whole pattern with area ratio x³. If S is the shaded fraction, S = (1 − x) + x³S.\nStep 3: Then S(1 − x³) = 1 − x, and since x ≠ 1, S = 1/(1 + x + x²). Because 0 < x < 1 the infinite sum of shaded areas converges, so this is valid.\nStep 4: With S = 81/133 we need 1 + x + x² = 133/81, i.e. 81x² + 81x − 52 = 0. This factors as (9x − 4)(9x + 13) = 0, and x > 0 gives x = 4/9 (so k = 2/3).\nStep 5: The area of Q0 is 27² = 729, so the area of Q3 is 729 × x³ = 729 × 64/729 = 64 (its side length is 27 × (2/3)³ = 8).\nStep 6: Check: 1 + 4/9 + 16/81 = 133/81, so S = 81/133, as given. The answer is 64."
      },
      "zh-Hans": {
        "prompt": "正方形Q0, Q1, Q2, …有共同的中心且各边互相平行，每个Q(n+1)的边长是Qn边长的k倍，其中0 < k < 1，且对所有n都相同。Q0的边长为27。Q0与Q1之间的环形区域涂色，Q3与Q4之间的环形区域涂色，Q6与Q7之间的环形区域涂色，依此类推，每隔三个环涂一个，其余环形区域不涂色。若涂色部分的总面积是Q0面积的81/133，则Q3的面积是多少？",
        "hint": "设x = k²。每个环的面积是紧邻外侧正方形面积的(1 − x)倍。利用Q3内部的图形是整体图形按面积比x³缩小的相似图形，列出涂色比例S的方程。",
        "working": "第1步：设x = k²，则每个正方形的面积是前一个的x倍。把Q0的面积看作1，Q0与Q1之间的环面积为1 − x。\n第2步：涂色规则每三个环重复一次，因此Q3内部的图案与整体图案相似，面积比为x³。设涂色比例为S，则S = (1 − x) + x³S。\n第3步：于是S(1 − x³) = 1 − x，因为x ≠ 1，所以S = 1/(1 + x + x²)。由于0 < x < 1，无穷多个涂色面积之和收敛，因此该式成立。\n第4步：S = 81/133，所以1 + x + x² = 133/81，即81x² + 81x − 52 = 0。因式分解得(9x − 4)(9x + 13) = 0，因x > 0，得x = 4/9（即k = 2/3）。\n第5步：Q0的面积为27² = 729，所以Q3的面积为729 × x³ = 729 × 64/729 = 64（其边长为27 × (2/3)³ = 8）。\n第6步：检验：1 + 4/9 + 16/81 = 133/81，所以S = 81/133，与题设一致。答案是64。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "circular-arrangements",
      "basic-probability"
    ],
    "answer": "83",
    "version": {
      "ko": {
        "prompt": "원형 탁자 둘레에 번호가 붙은 12개의 의자가 같은 간격으로 놓여 있습니다. 서로 구별되는 세 친구가 의자 12개 중 서로 다른 3개를 무작위로 골라 앉으며, 가능한 3개 의자 조합은 모두 같은 확률입니다. 세 친구 중 어느 두 명도 이웃한 의자에 앉지 않을 확률을 기약분수 m/n으로 나타낼 때, m+n을 구하시오. (12번 의자와 1번 의자는 이웃합니다.)",
        "hint": "전체 경우의 수는 C(12,3)입니다. 이웃한 두 명이 적어도 한 쌍 있는 경우를 여사건으로 세되, 연속한 세 의자는 이웃 쌍을 두 번 포함하므로 중복 계산에 주의하세요.",
        "working": "1단계: 세 친구가 앉는 의자의 조합은 C(12,3)=220가지이고 모두 같은 확률입니다.\n2단계: 여사건(적어도 한 쌍이 이웃)을 셉니다. 원형이므로 12번과 1번도 이웃이어서 이웃한 의자 쌍은 12개입니다.\n3단계: 이웃 쌍 하나를 고르고 나머지 한 의자를 10개 중에서 고르면 12×10=120입니다. 그런데 연속한 세 의자(12가지)는 이웃 쌍을 2개 포함해 두 번씩 세어졌습니다.\n4단계: 따라서 적어도 한 쌍이 이웃한 조합은 120−12=108가지입니다. 검산: 이웃 쌍이 정확히 하나인 경우는 셋째 의자가 쌍의 양옆 두 의자를 피해야 하므로 12×8=96이고, 여기에 연속 3개 12가지를 더하면 108로 같습니다.\n5단계: 조건을 만족하는 조합은 220−108=112가지이므로 확률은 112/220=28/55입니다. 28과 55는 서로소이므로 m+n=83입니다.\n6단계: 최종 확인: 원형에서 k개의 서로 이웃하지 않는 의자를 고르는 공식 n/(n−k)·C(n−k,k)=12/9·84=112와 일치합니다."
      },
      "en": {
        "prompt": "Twelve numbered chairs are equally spaced around a round table. Three distinguishable friends choose three different chairs at random, with every set of three chairs equally likely. The probability that no two of the three friends sit in adjacent chairs is m/n in lowest terms. Find m+n. (Chair 12 is adjacent to chair 1.)",
        "hint": "The sample space has C(12,3) sets. Count the complement, where at least one adjacent pair occurs, but remember that three consecutive chairs contain two adjacent pairs and are counted twice.",
        "working": "Step 1: The chairs occupied form a 3-element subset of 12 chairs, so there are C(12,3)=220 equally likely outcomes.\nStep 2: Count the complement (at least one adjacent pair). Because the table is round, chairs 12 and 1 are adjacent, so there are 12 adjacent pairs.\nStep 3: Choose an adjacent pair, then any of the other 10 chairs: 12×10=120. A block of three consecutive chairs (12 of them) contains two adjacent pairs, so it was counted twice.\nStep 4: Hence the sets with at least one adjacent pair number 120−12=108. Check: exactly one adjacent pair means the third chair avoids the two chairs beside the pair, giving 12×8=96; adding the 12 consecutive triples gives 108.\nStep 5: The favourable sets number 220−108=112, so the probability is 112/220=28/55. Since gcd(28,55)=1, m+n=83.\nStep 6: Final check: the circular formula n/(n−k)·C(n−k,k)=12/9·84=112 agrees."
      },
      "zh-Hans": {
        "prompt": "一张圆桌周围等距摆放着12把编号的椅子。三位可区分的朋友从中随机选出3把不同的椅子入座,每一种3把椅子的组合等可能。三人中任意两人都不坐在相邻椅子上的概率化为最简分数m/n,求m+n。(12号椅子与1号椅子相邻。)",
        "hint": "样本空间共有C(12,3)种。用补集法数出“至少有一对相邻”的情形,但要注意连续三把椅子包含两对相邻椅子,会被重复计数。",
        "working": "第1步:三人所坐椅子构成12把椅子中的一个3元子集,共C(12,3)=220种等可能结果。\n第2步:先数补集(至少有一对相邻)。因为是圆桌,12号与1号相邻,所以相邻椅子对共有12对。\n第3步:选一对相邻椅子,再从其余10把中任选一把:12×10=120。但连续三把椅子(共12组)含有两对相邻椅子,被计了两次。\n第4步:因此至少有一对相邻的组合数为120−12=108。检验:恰有一对相邻时,第三把椅子须避开这对椅子两侧的两把,共12×8=96种,再加12组连续三把,也得108。\n第5步:满足条件的组合数为220−108=112,概率为112/220=28/55。因gcd(28,55)=1,故m+n=83。\n第6步:最后核对:圆排列中选k把互不相邻椅子的公式n/(n−k)·C(n−k,k)=12/9·84=112,与结果一致。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "logarithm",
      "system-of-equations"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "양의 상수 c와 정수 p, q에 대하여 함수 f(s,t)=c·s^p·t^q가 다음 세 값을 가집니다: f(3,3)=19683, f(9,3)=531441, f(3,27)=129140163. 이때 c+p+q의 값을 구하시오.",
        "hint": "모든 값이 3의 거듭제곱입니다. 밑이 3인 로그를 취하면 log₃f = log₃c + p·log₃s + q·log₃t 꼴의 일차연립방정식이 됩니다.",
        "working": "1단계: 19683=3⁹, 531441=3¹², 129140163=3¹⁷입니다. 밑이 3인 로그를 취하면 log₃f = log₃c + p·log₃s + q·log₃t입니다.\n2단계: (3,3), (9,3), (3,27)에서 각각 log₃c+p+q=9, log₃c+2p+q=12, log₃c+p+3q=17입니다.\n3단계: 둘째 식에서 첫째 식을 빼면 p=3, 셋째 식에서 첫째 식을 빼면 2q=8이므로 q=4입니다.\n4단계: log₃c=9−3−4=2이므로 c=9입니다. 로그 함수는 일대일이므로 해는 유일합니다.\n5단계: 검산: 9·3³·3⁴=3²·3³·3⁴=3⁹, 9·9³·3⁴=3²·3⁶·3⁴=3¹², 9·3³·27⁴=3²·3³·3¹²=3¹⁷로 세 조건을 모두 만족합니다.\n6단계: c+p+q=9+3+4=16입니다."
      },
      "en": {
        "prompt": "For a positive constant c and integers p and q, the function f(s,t)=c·s^p·t^q satisfies f(3,3)=19683, f(9,3)=531441, and f(3,27)=129140163. Find c+p+q.",
        "hint": "Every value is a power of 3. Taking base-3 logarithms turns the three conditions into a linear system in log₃c, p and q.",
        "working": "Step 1: 19683=3⁹, 531441=3¹² and 129140163=3¹⁷. Taking base-3 logarithms gives log₃f = log₃c + p·log₃s + q·log₃t.\nStep 2: The three data points give log₃c+p+q=9, log₃c+2p+q=12 and log₃c+p+3q=17.\nStep 3: Subtracting the first equation from the second gives p=3. Subtracting the first from the third gives 2q=8, so q=4.\nStep 4: Then log₃c=9−3−4=2, so c=9. The logarithm is one-to-one, so the solution is unique.\nStep 5: Check: 9·3³·3⁴=3⁹, 9·9³·3⁴=3²·3⁶·3⁴=3¹², and 9·3³·27⁴=3²·3³·3¹²=3¹⁷, so all three conditions hold.\nStep 6: c+p+q=9+3+4=16."
      },
      "zh-Hans": {
        "prompt": "设c为正常数,p、q为整数,函数f(s,t)=c·s^p·t^q满足f(3,3)=19683,f(9,3)=531441,f(3,27)=129140163。求c+p+q的值。",
        "hint": "所有数值都是3的幂。取以3为底的对数,三个条件就变成关于log₃c、p、q的线性方程组。",
        "working": "第1步:19683=3⁹,531441=3¹²,129140163=3¹⁷。取以3为底的对数得log₃f = log₃c + p·log₃s + q·log₃t。\n第2步:三组数据分别给出log₃c+p+q=9,log₃c+2p+q=12,log₃c+p+3q=17。\n第3步:第二式减第一式得p=3;第三式减第一式得2q=8,故q=4。\n第4步:于是log₃c=9−3−4=2,c=9。对数函数是单射,所以解唯一。\n第5步:检验:9·3³·3⁴=3⁹,9·9³·3⁴=3²·3⁶·3⁴=3¹²,9·3³·27⁴=3²·3³·3¹²=3¹⁷,三个条件均成立。\n第6步:c+p+q=9+3+4=16。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "inscribed-angle",
      "angle-bisector-theorem",
      "law-of-cosines"
    ],
    "answer": "29",
    "version": {
      "ko": {
        "prompt": "점 P, Q, R, S가 이 순서대로 한 원 위에 놓여 있어 PQRS는 원에 내접하는 볼록사각형입니다. PQ=PS이고 ∠QRS=120°, RQ=3, RS=5입니다. 대각선 PR과 QS의 교점을 X라 할 때, 선분 QX의 길이를 기약분수 m/n으로 나타내고 m+n을 구하시오.",
        "hint": "길이가 같은 현에 대한 원주각은 같습니다. 이를 이용해 RX가 ∠QRS를 이등분함을 보이고, 삼각형 RQS에서 코사인법칙으로 QS를 구한 뒤 각의 이등분선 정리를 쓰세요.",
        "working": "1단계: P, Q, R, S가 이 순서로 원 위에 있으므로 호 QP와 호 PS는 R를 포함하지 않는 이웃한 호입니다. ∠QRS=120°이므로 호 QPS=240°이고, 현 PQ=PS이면 두 호의 크기가 같거나 합이 360°여야 합니다. 합이 240°이므로 합이 360°일 수 없어 두 호는 각각 120°입니다.\n2단계: 따라서 ∠QRP=∠PRS=60°이고, 직선 RP(= 직선 RX)는 ∠QRS를 이등분합니다.\n3단계: 삼각형 RQS에서 코사인법칙: QS²=3²+5²−2·3·5·cos120°=9+25+15=49이므로 QS=7입니다.\n4단계: 각의 이등분선 정리에 의해 QX:XS=RQ:RS=3:5이므로 QX=7·3/8=21/8입니다.\n5단계: 검산: XS=35/8이고 QX+XS=56/8=7=QS입니다. gcd(21,8)=1이므로 m+n=29입니다."
      },
      "en": {
        "prompt": "Points P, Q, R, S lie in that order on a circle, so PQRS is a convex quadrilateral inscribed in the circle. PQ=PS, ∠QRS=120°, RQ=3 and RS=5. The diagonals PR and QS meet at X. The length QX equals m/n in lowest terms. Find m+n.",
        "hint": "Equal chords subtend equal inscribed angles. Use this to show that RX bisects ∠QRS, find QS by the law of cosines in triangle RQS, and then apply the angle bisector theorem.",
        "working": "Step 1: Since P, Q, R, S are in order on the circle, arcs QP and PS are the adjacent arcs not containing R. As ∠QRS=120°, arc QPS=240°. Equal chords PQ=PS cut off arcs that are equal or sum to 360°; they sum to 240°, so each arc is 120°.\nStep 2: Hence ∠QRP=∠PRS=60°, so line RP (the line RX) bisects ∠QRS.\nStep 3: Law of cosines in triangle RQS: QS²=3²+5²−2·3·5·cos120°=9+25+15=49, so QS=7.\nStep 4: By the angle bisector theorem, QX:XS=RQ:RS=3:5, so QX=7·3/8=21/8.\nStep 5: Check: XS=35/8 and QX+XS=56/8=7=QS. Since gcd(21,8)=1, m+n=29."
      },
      "zh-Hans": {
        "prompt": "点P、Q、R、S依次位于同一个圆上,所以PQRS是圆内接凸四边形。已知PQ=PS,∠QRS=120°,RQ=3,RS=5。对角线PR与QS交于点X,线段QX的长化为最简分数m/n,求m+n。",
        "hint": "相等的弦所对的圆周角相等。据此证明RX平分∠QRS,在三角形RQS中用余弦定理求QS,再用角平分线定理。",
        "working": "第1步:P、Q、R、S依次在圆上,所以弧QP与弧PS是不含R的相邻两段弧。由∠QRS=120°知弧QPS=240°。相等的弦PQ=PS所对的两段弧要么相等,要么和为360°;它们的和是240°,因此各为120°。\n第2步:于是∠QRP=∠PRS=60°,直线RP(即直线RX)平分∠QRS。\n第3步:在三角形RQS中用余弦定理:QS²=3²+5²−2·3·5·cos120°=9+25+15=49,故QS=7。\n第4步:由角平分线定理,QX:XS=RQ:RS=3:5,所以QX=7·3/8=21/8。\n第5步:检验:XS=35/8,QX+XS=56/8=7=QS。因gcd(21,8)=1,故m+n=29。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "complex-number",
      "slope"
    ],
    "answer": "31",
    "version": {
      "ko": {
        "prompt": "복소수 z=1+2i에 대하여, 복소평면에서 z와 z³을 나타내는 두 점을 지나는 직선 L을 생각합니다. L과 두 좌표축으로 둘러싸인 삼각형의 넓이를 기약분수 m/n으로 나타낼 때, m+n을 구하시오.",
        "hint": "먼저 z³을 직접 계산해 두 점의 좌표를 구하고, 기울기로 직선의 방정식을 세운 뒤 x절편과 y절편을 찾으세요.",
        "working": "1단계: z²=(1+2i)²=1+4i−4=−3+4i, z³=(−3+4i)(1+2i)=−3−6i+4i−8=−11−2i입니다. 두 점은 (1,2)와 (−11,−2)입니다.\n2단계: 기울기는 (−2−2)/(−11−1)=(−4)/(−12)=1/3입니다.\n3단계: 점 (1,2)를 지나므로 y−2=(x−1)/3, 즉 y=x/3+5/3입니다. 점 (−11,−2)를 대입하면 −11/3+5/3=−2로 맞습니다.\n4단계: 실수축과의 교점은 y=0에서 x=−5, 허수축과의 교점은 x=0에서 y=5/3입니다. 절편이 음수여도 넓이는 절댓값으로 계산합니다.\n5단계: 넓이=½·5·(5/3)=25/6이고 gcd(25,6)=1이므로 m+n=31입니다."
      },
      "en": {
        "prompt": "Let z=1+2i. In the complex plane, line L passes through the points representing z and z³. The triangle bounded by L and the two coordinate axes has area m/n in lowest terms. Find m+n.",
        "hint": "Compute z³ directly to get the two points' coordinates, find the slope and equation of the line, then find its x- and y-intercepts.",
        "working": "Step 1: z²=(1+2i)²=1+4i−4=−3+4i and z³=(−3+4i)(1+2i)=−3−6i+4i−8=−11−2i. The points are (1,2) and (−11,−2).\nStep 2: The slope is (−2−2)/(−11−1)=(−4)/(−12)=1/3.\nStep 3: Through (1,2): y−2=(x−1)/3, so y=x/3+5/3. Check with (−11,−2): −11/3+5/3=−2. ✓\nStep 4: Setting y=0 gives x=−5 (real axis); setting x=0 gives y=5/3 (imaginary axis). An intercept being negative is fine because the area uses absolute values.\nStep 5: Area=½·5·(5/3)=25/6. Since gcd(25,6)=1, m+n=31."
      },
      "zh-Hans": {
        "prompt": "设复数z=1+2i。在复平面上,直线L经过表示z和z³的两个点。L与两条坐标轴围成的三角形面积化为最简分数m/n,求m+n。",
        "hint": "先直接算出z³得到两点坐标,用斜率写出直线方程,再求x截距和y截距。",
        "working": "第1步:z²=(1+2i)²=1+4i−4=−3+4i,z³=(−3+4i)(1+2i)=−3−6i+4i−8=−11−2i。两点为(1,2)和(−11,−2)。\n第2步:斜率为(−2−2)/(−11−1)=(−4)/(−12)=1/3。\n第3步:过(1,2):y−2=(x−1)/3,即y=x/3+5/3。代入(−11,−2)检验:−11/3+5/3=−2,成立。\n第4步:令y=0得x=−5(与实轴交点);令x=0得y=5/3(与虚轴交点)。截距为负没有问题,因为面积用绝对值计算。\n第5步:面积=½·5·(5/3)=25/6。因gcd(25,6)=1,故m+n=31。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "arc",
      "quadratic"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "중심이 O인 두 동심원의 반지름이 각각 r과 r+2입니다(r>0). 안쪽 원 위에 길이 3인 호를, 바깥쪽 원 위에 길이 4인 호를 그렸습니다. 두 호의 중심각(라디안)의 합이 1일 때, r의 값을 구하시오.",
        "hint": "호의 길이는 (반지름)×(중심각)이므로 각 호의 중심각을 r로 나타내 합을 1로 놓으면 r에 대한 이차방정식이 됩니다. 반지름이 양수라는 조건으로 근을 걸러내세요.",
        "working": "1단계: 호의 길이 l=rθ이므로 안쪽 호의 중심각은 3/r, 바깥쪽 호의 중심각은 4/(r+2)입니다.\n2단계: 조건에서 3/r+4/(r+2)=1입니다. 양변에 r(r+2)를 곱하면 3(r+2)+4r=r(r+2)입니다.\n3단계: 정리하면 r²−5r−6=0, 즉 (r−6)(r+1)=0이므로 r=6 또는 r=−1입니다.\n4단계: r>0이므로 r=−1은 버립니다. 따라서 r=6입니다.\n5단계: 검산: 3/6+4/8=1/2+1/2=1이고, 바깥 반지름은 8이므로 두 중심각 1/2, 1/2 모두 유효합니다."
      },
      "en": {
        "prompt": "Two concentric circles with centre O have radii r and r+2 (r>0). An arc of length 3 is drawn on the inner circle and an arc of length 4 on the outer circle. The sum of the two central angles, in radians, equals 1. Find r.",
        "hint": "Arc length is (radius)×(central angle), so express each central angle in terms of r and set the sum equal to 1 to get a quadratic. Use r>0 to discard an invalid root.",
        "working": "Step 1: Since arc length l=rθ, the inner arc has central angle 3/r and the outer arc has central angle 4/(r+2).\nStep 2: The condition is 3/r+4/(r+2)=1. Multiply by r(r+2): 3(r+2)+4r=r(r+2).\nStep 3: This simplifies to r²−5r−6=0, i.e. (r−6)(r+1)=0, so r=6 or r=−1.\nStep 4: Because r>0, discard r=−1. Hence r=6.\nStep 5: Check: 3/6+4/8=1/2+1/2=1, and the outer radius is 8, so both central angles are 1/2 rad and valid."
      },
      "zh-Hans": {
        "prompt": "以O为圆心的两个同心圆,半径分别为r和r+2(r>0)。在内圆上画一段长为3的弧,在外圆上画一段长为4的弧。两段弧所对圆心角(弧度)之和等于1。求r的值。",
        "hint": "弧长等于半径乘以圆心角,所以用r表示每段弧的圆心角,令其和为1,得到关于r的二次方程。再用r>0舍去不合题意的根。",
        "working": "第1步:弧长l=rθ,所以内弧的圆心角为3/r,外弧的圆心角为4/(r+2)。\n第2步:条件为3/r+4/(r+2)=1。两边同乘r(r+2):3(r+2)+4r=r(r+2)。\n第3步:整理得r²−5r−6=0,即(r−6)(r+1)=0,故r=6或r=−1。\n第4步:因为r>0,舍去r=−1,所以r=6。\n第5步:检验:3/6+4/8=1/2+1/2=1,外圆半径为8,两个圆心角均为1/2弧度,符合题意。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "coordinate-geometry",
      "altitude",
      "slope"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 삼각형 ABC의 꼭짓점이 A(2, −1), B(8, 1), C(5, 5)이다. 이 삼각형의 수심(세 높이의 교점)을 H라 할 때, HA² + HB² + HC²의 값을 구하시오.",
        "hint": "어느 변도 x축이나 y축에 평행하지 않으므로 기울기의 곱이 −1인 수직 조건을 직접 써야 한다. 두 높이의 직선 방정식을 세워 교점을 구한 뒤, 세 번째 높이로 검산하라.",
        "working": "1단계: 변 AB의 기울기는 (1−(−1))/(8−2) = 1/3이다. C를 지나 AB에 수직인 높이의 기울기는 −3이므로 y − 5 = −3(x − 5), 즉 y = −3x + 20이다.\n2단계: 변 BC의 기울기는 (5−1)/(5−8) = −4/3이다. A를 지나 BC에 수직인 높이의 기울기는 3/4이므로 y + 1 = (3/4)(x − 2)이다.\n3단계: 두 식을 연립한다. −3x + 20 = (3/4)x − 5/2의 양변에 4를 곱하면 −12x + 80 = 3x − 10이므로 x = 6, y = 2이다. 따라서 H(6, 2)이다.\n4단계: 검산. AC의 기울기는 2이므로 B를 지나는 높이는 y − 1 = −(1/2)(x − 8)이다. x = 6을 넣으면 y = 2로 H를 지난다. 세 높이가 한 점에서 만난다.\n5단계: HA² = 4² + 3² = 25, HB² = 2² + 1² = 5, HC² = 1² + 3² = 10이다. 따라서 합은 25 + 5 + 10 = 40이다."
      },
      "en": {
        "prompt": "In the coordinate plane, triangle ABC has vertices A(2, −1), B(8, 1) and C(5, 5). Let H be its orthocentre (the common point of the three altitudes). Find HA² + HB² + HC².",
        "hint": "No side is parallel to an axis, so you must use the perpendicularity condition that the product of the slopes is −1. Write the equations of two altitudes, intersect them, then check with the third altitude.",
        "working": "Step 1: The slope of AB is (1 − (−1))/(8 − 2) = 1/3. The altitude from C is perpendicular to AB, so its slope is −3: y − 5 = −3(x − 5), i.e. y = −3x + 20.\nStep 2: The slope of BC is (5 − 1)/(5 − 8) = −4/3. The altitude from A has slope 3/4: y + 1 = (3/4)(x − 2).\nStep 3: Solve together. −3x + 20 = (3/4)x − 5/2. Multiplying by 4 gives −12x + 80 = 3x − 10, so x = 6 and y = 2. Thus H = (6, 2).\nStep 4: Check. AC has slope 2, so the altitude from B is y − 1 = −(1/2)(x − 8). At x = 6 this gives y = 2, so it passes through H. All three altitudes are concurrent.\nStep 5: HA² = 4² + 3² = 25, HB² = 2² + 1² = 5, HC² = 1² + 3² = 10. The total is 25 + 5 + 10 = 40."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,三角形 ABC 的顶点为 A(2, −1)、B(8, 1)、C(5, 5)。设 H 为其垂心(三条高的交点),求 HA² + HB² + HC² 的值。",
        "hint": "三条边都不与坐标轴平行,所以必须用斜率之积为 −1 的垂直条件。先写出两条高所在直线的方程并求交点,再用第三条高检验。",
        "working": "步骤1:AB 的斜率为 (1−(−1))/(8−2) = 1/3。过 C 且垂直于 AB 的高的斜率为 −3,即 y − 5 = −3(x − 5),也就是 y = −3x + 20。\n步骤2:BC 的斜率为 (5−1)/(5−8) = −4/3。过 A 的高的斜率为 3/4,即 y + 1 = (3/4)(x − 2)。\n步骤3:联立两式。−3x + 20 = (3/4)x − 5/2,两边乘以 4 得 −12x + 80 = 3x − 10,所以 x = 6,y = 2。故 H(6, 2)。\n步骤4:检验。AC 的斜率为 2,所以过 B 的高为 y − 1 = −(1/2)(x − 8)。当 x = 6 时 y = 2,经过 H,三条高共点。\n步骤5:HA² = 4² + 3² = 25,HB² = 2² + 1² = 5,HC² = 1² + 3² = 10。总和为 25 + 5 + 10 = 40。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "vietas-formulas",
      "quadratic",
      "harmonic-mean"
    ],
    "answer": "186",
    "version": {
      "ko": {
        "prompt": "1부터 124까지의 각 정수 k에 대하여 f_k(x) = x² − 3kx + 2k라 하고, P(x) = f_1(x) · f_2(x) · … · f_124(x)라 하자. P(x) = 0의 서로 다른 실근들의 역수의 합을 S라 할 때, S의 값을 구하시오.",
        "hint": "이차방정식의 두 근 r, s에 대하여 1/r + 1/s = (r + s)/(rs)이다. 근과 계수의 관계를 쓰면 k가 사라지는지 보라. 그리고 서로 다른 인수가 같은 근을 공유하지 않는지 따로 확인해야 한다.",
        "working": "1단계: f_k의 판별식은 9k² − 8k = k(9k − 8)이고 k ≥ 1이면 양수이다. 따라서 각 인수는 서로 다른 두 실근을 가진다. 상수항 2k ≠ 0이므로 0이 근이 아니어서 역수가 정의된다.\n2단계: j ≠ k인 두 인수가 근 r을 공유한다고 하자. f_j(r) − f_k(r) = (j − k)(−3r + 2) = 0이므로 r = 2/3이다. 그러나 f_j(2/3) = 4/9 − 2j + 2j = 4/9 ≠ 0이므로 모순이다. 따라서 248개의 근은 모두 서로 다르고 각각 한 번씩만 센다.\n3단계: f_k의 두 근을 r, s라 하면 r + s = 3k, rs = 2k이다. 따라서 1/r + 1/s = 3k/(2k) = 3/2로 k와 무관하다.\n4단계: 124개의 인수마다 3/2씩이므로 S = 124 × 3/2 = 186이다.\n5단계: 검산. k = 1일 때 x² − 3x + 2의 근은 1, 2이고 역수의 합은 1 + 1/2 = 3/2로 일치한다."
      },
      "en": {
        "prompt": "For each integer k from 1 to 124, let f_k(x) = x² − 3kx + 2k, and let P(x) = f_1(x) · f_2(x) · … · f_124(x). Let S be the sum of the reciprocals of the distinct real roots of P(x) = 0. Find S.",
        "hint": "For the two roots r and s of a quadratic, 1/r + 1/s = (r + s)/(rs). Use Vieta's formulas and see whether k cancels. Then check separately that different factors never share a root.",
        "working": "Step 1: The discriminant of f_k is 9k² − 8k = k(9k − 8), which is positive for k ≥ 1. So each factor has two distinct real roots. The constant term 2k is nonzero, so 0 is never a root and the reciprocals exist.\nStep 2: Suppose two factors f_j and f_k with j ≠ k share a root r. Then f_j(r) − f_k(r) = (j − k)(−3r + 2) = 0, so r = 2/3. But f_j(2/3) = 4/9 − 2j + 2j = 4/9 ≠ 0, a contradiction. Hence all 248 roots are distinct and each is counted once.\nStep 3: If r and s are the roots of f_k, then r + s = 3k and rs = 2k. So 1/r + 1/s = 3k/(2k) = 3/2, independent of k.\nStep 4: Each of the 124 factors contributes 3/2, so S = 124 × 3/2 = 186.\nStep 5: Check with k = 1: x² − 3x + 2 has roots 1 and 2, and 1 + 1/2 = 3/2, as predicted."
      },
      "zh-Hans": {
        "prompt": "对 1 到 124 的每个整数 k,设 f_k(x) = x² − 3kx + 2k,并设 P(x) = f_1(x) · f_2(x) · … · f_124(x)。设 S 为方程 P(x) = 0 的所有互不相同的实根的倒数之和,求 S 的值。",
        "hint": "二次方程的两根 r、s 满足 1/r + 1/s = (r + s)/(rs)。用韦达定理看看 k 是否会约去。另外要单独验证不同的因式没有公共根。",
        "working": "步骤1:f_k 的判别式为 9k² − 8k = k(9k − 8),当 k ≥ 1 时为正,所以每个因式有两个不同的实根。常数项 2k ≠ 0,所以 0 不是根,倒数有意义。\n步骤2:设 j ≠ k 的两个因式 f_j 与 f_k 有公共根 r,则 f_j(r) − f_k(r) = (j − k)(−3r + 2) = 0,得 r = 2/3。但 f_j(2/3) = 4/9 − 2j + 2j = 4/9 ≠ 0,矛盾。因此 248 个根互不相同,每个只计一次。\n步骤3:设 r、s 为 f_k 的两根,则 r + s = 3k,rs = 2k,所以 1/r + 1/s = 3k/(2k) = 3/2,与 k 无关。\n步骤4:124 个因式各贡献 3/2,故 S = 124 × 3/2 = 186。\n步骤5:检验。k = 1 时 x² − 3x + 2 的根为 1 和 2,1 + 1/2 = 3/2,与结论一致。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "combinations",
      "basic-probability",
      "extremal-argument"
    ],
    "answer": "92",
    "version": {
      "ko": {
        "prompt": "1번부터 14번까지 번호가 붙은 전구 14개가 한 줄로 놓여 있고 모두 켜져 있다. 서로 다른 전구 3개를 임의로(모든 선택이 같은 확률로) 골라 끈다. 번호가 연속인 전구 4개가 모두 켜져 있는 구간이 하나도 없을 확률을 기약분수 m/n으로 나타낼 때, m + n의 값을 구하시오.",
        "hint": "꺼진 전구의 위치를 x < y < z라 하고, 켜진 전구가 연속된 구간의 길이(양 끝 구간 포함) 네 개의 합을 생각하라. 각 구간의 길이는 3 이하여야 하는데, 합이 최댓값에 거의 가깝다는 점을 이용하라.",
        "working": "1단계: 전체 경우의 수는 C(14, 3) = 364이다.\n2단계: 꺼진 전구를 x < y < z라 하고 켜진 구간의 길이를 g0 = x − 1, g1 = y − x − 1, g2 = z − y − 1, g3 = 14 − z라 하자. 모두 0 이상이고 합은 14 − 3 = 11이다. 켜진 4연속이 없을 조건은 네 길이가 모두 3 이하인 것이다. 양 끝 구간도 실제 켜진 연속 구간이므로 반드시 포함한다.\n3단계: 네 길이가 각각 3 이하이면 합의 최댓값은 12인데 합이 11이므로 여유가 1뿐이다. 따라서 정확히 하나의 길이가 2이고 나머지 셋은 3이어야 한다. (1~4, 5~8, 9~12가 서로 겹치지 않는 4연속이라 꺼진 전구가 최소 3개 필요하다는 것과 같은 극한 논리이다.)\n4단계: 어느 길이가 2인지에 따라 (x, y, z) = (3, 7, 11), (4, 7, 11), (4, 8, 11), (4, 8, 12)의 4가지이다. 예를 들어 (4, 8, 12)이면 켜진 구간은 1~3, 5~7, 9~11, 13~14로 4연속이 없다.\n5단계: 확률은 4/364 = 1/91이므로 m + n = 1 + 91 = 92이다."
      },
      "en": {
        "prompt": "Fourteen lamps numbered 1 to 14 stand in a row, all switched on. Three different lamps are chosen uniformly at random (every choice equally likely) and switched off. The probability that there is no block of four consecutively numbered lamps that are all on equals m/n in lowest terms. Find m + n.",
        "hint": "Let the switched-off lamps be x < y < z and look at the four lengths of the lit stretches (including the two ends). Each length must be at most 3, and their total is very close to the largest value allowed, which forces the structure.",
        "working": "Step 1: The total number of choices is C(14, 3) = 364.\nStep 2: Let the off lamps be x < y < z, with lit stretches of length g0 = x − 1, g1 = y − x − 1, g2 = z − y − 1, g3 = 14 − z. All are at least 0 and they sum to 14 − 3 = 11. No four consecutive lit lamps means every length is at most 3. The two end stretches count, since they are real blocks of lit lamps.\nStep 3: Four lengths each at most 3 sum to at most 12, but the sum is 11, so there is slack of only 1. Exactly one length equals 2 and the other three equal 3. (This matches the extremal fact that the disjoint blocks 1–4, 5–8, 9–12 force at least three lamps off, and three is barely enough.)\nStep 4: Choosing which stretch has length 2 gives (x, y, z) = (3, 7, 11), (4, 7, 11), (4, 8, 11), (4, 8, 12): four triples. For (4, 8, 12) the lit stretches are 1–3, 5–7, 9–11, 13–14, so no run of four.\nStep 5: The probability is 4/364 = 1/91, so m + n = 1 + 91 = 92."
      },
      "zh-Hans": {
        "prompt": "编号 1 至 14 的 14 盏灯排成一行,全部亮着。从中任意(每种选法等可能)选出 3 盏不同的灯关掉。不存在编号连续的 4 盏灯全部亮着的概率化为最简分数 m/n,求 m + n 的值。",
        "hint": "设被关掉的灯为 x < y < z,考察亮灯的四段长度(含两端)。每段长度必须不超过 3,而它们的总和已非常接近允许的最大值,这会限定结构。",
        "working": "步骤1:总的选法数为 C(14, 3) = 364。\n步骤2:设关掉的灯为 x < y < z,亮灯各段长度为 g0 = x − 1,g1 = y − x − 1,g2 = z − y − 1,g3 = 14 − z。它们都不小于 0,且总和为 14 − 3 = 11。没有连续 4 盏亮灯等价于每段长度都不超过 3。两端的段也是真实的亮灯段,必须计入。\n步骤3:四段每段至多 3,总和至多 12,而实际总和为 11,只有 1 的余量。因此恰有一段长度为 2,其余三段为 3。(这与极值事实一致:互不相交的 1–4、5–8、9–12 迫使至少关掉三盏灯,而三盏刚好够。)\n步骤4:选定哪一段长度为 2,得到 (x, y, z) = (3, 7, 11)、(4, 7, 11)、(4, 8, 11)、(4, 8, 12),共 4 组。例如 (4, 8, 12) 时亮灯段为 1–3、5–7、9–11、13–14,没有 4 连亮。\n步骤5:概率为 4/364 = 1/91,所以 m + n = 1 + 91 = 92。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "ellipse",
      "area-ratio"
    ],
    "answer": "500",
    "version": {
      "ko": {
        "prompt": "타원 E1과 E2는 이심률이 같고, 두 타원의 장축은 모두 x축 위에 있다. E2의 중심은 원점 O이다. E1은 E2의 내부에 있으며 두 타원은 각 타원의 장축 오른쪽 끝점에서 단 한 점으로 만난다. E1의 왼쪽 초점은 O와 일치하고, 두 타원의 중심 사이의 거리는 15이다. E2의 넓이는 E1의 넓이의 64/25배이다. E1의 넓이를 π로 나눈 값을 구하시오.",
        "hint": "이심률이 같은 타원은 닮음이므로 넓이의 비는 장반축의 비의 제곱이다. 오른쪽 끝점이 같다는 조건과 왼쪽 초점이 O라는 조건으로 이심률 e를 구하고, 중심 사이의 거리를 e와 장반축으로 나타내 보라.",
        "working": "1단계: 이심률이 같으면 b = a√(1 − e²)이므로 넓이는 πa²√(1 − e²)이고, 넓이의 비는 (a2/a1)²이다. 따라서 (a2/a1)² = 64/25, a2 = (8/5)a1이다.\n2단계: E2의 오른쪽 꼭짓점은 x = a2이다. E1의 오른쪽 꼭짓점도 같은 점이므로 E1의 중심은 x = a2 − a1이고, 두 중심 사이의 거리는 a2 − a1이다.\n3단계: E1의 왼쪽 초점은 중심에서 e·a1만큼 왼쪽이며 이것이 O(x = 0)이다. 따라서 a2 − a1 − e·a1 = 0, 즉 a2 = a1(1 + e)이다. 1 + e = 8/5이므로 e = 3/5이고 0 < e < 1을 만족한다.\n4단계: 중심 사이의 거리 a2 − a1 = e·a1 = 15이므로 a1 = 25이다. b1 = a1√(1 − 9/25) = 25 × 4/5 = 20이다.\n5단계: E1의 넓이/π = a1·b1 = 25 × 20 = 500이다.\n6단계: 검산. a2 = 40, b2 = 32이므로 E2의 넓이/E1의 넓이 = (40 × 32)/(25 × 20) = 64/25이다. E1의 중심은 x = 15, 오른쪽 끝점은 15 + 25 = 40으로 E2와 같고, 왼쪽 초점은 15 − 15 = 0이다. E1은 공통 끝점을 닮음의 중심으로 E2를 5/8로 줄인 것이므로 내부에 있다."
      },
      "en": {
        "prompt": "Ellipses E1 and E2 have the same eccentricity, and the major axis of each lies on the x-axis. E2 is centred at the origin O. E1 lies inside E2, and the two ellipses meet at exactly one point, the right-hand endpoint of the major axis of each. The left focus of E1 is at O, and the distance between the two centres is 15. The area of E2 is 64/25 times the area of E1. Find the area of E1 divided by π.",
        "hint": "Equal eccentricity makes the ellipses similar, so the ratio of areas is the square of the ratio of semi-major axes. Use the shared right endpoint and the left focus at O to find e, then express the distance between centres in terms of e and a semi-major axis.",
        "working": "Step 1: With equal eccentricity, b = a√(1 − e²), so the area is πa²√(1 − e²) and the area ratio is (a2/a1)². Hence (a2/a1)² = 64/25, so a2 = (8/5)a1.\nStep 2: The right vertex of E2 is at x = a2. E1 shares this point, so the centre of E1 is at x = a2 − a1, and the distance between centres is a2 − a1.\nStep 3: The left focus of E1 is e·a1 to the left of its centre, and it is at O (x = 0). So a2 − a1 − e·a1 = 0, i.e. a2 = a1(1 + e). Then 1 + e = 8/5, so e = 3/5, which satisfies 0 < e < 1.\nStep 4: The distance between centres is a2 − a1 = e·a1 = 15, so a1 = 25. Then b1 = 25√(1 − 9/25) = 25 × 4/5 = 20.\nStep 5: Area of E1 / π = a1·b1 = 25 × 20 = 500.\nStep 6: Check. a2 = 40 and b2 = 32, so the area ratio is (40 × 32)/(25 × 20) = 64/25. The centre of E1 is at x = 15, its right endpoint is 15 + 25 = 40, matching E2, and its left focus is at 15 − 15 = 0. E1 is the image of E2 under a shrink by 5/8 about the common endpoint, so it lies inside E2."
      },
      "zh-Hans": {
        "prompt": "椭圆 E1 与 E2 的离心率相同,且两个椭圆的长轴都在 x 轴上。E2 的中心为原点 O。E1 在 E2 的内部,两椭圆恰好相交于一点,即各自长轴的右端点。E1 的左焦点与 O 重合,两椭圆中心之间的距离为 15。E2 的面积是 E1 面积的 64/25 倍。求 E1 的面积除以 π 的值。",
        "hint": "离心率相同的椭圆相似,所以面积比等于半长轴之比的平方。利用右端点重合以及左焦点在 O 求出 e,再把两中心的距离用 e 和半长轴表示。",
        "working": "步骤1:离心率相同时 b = a√(1 − e²),面积为 πa²√(1 − e²),面积比为 (a2/a1)²。所以 (a2/a1)² = 64/25,a2 = (8/5)a1。\n步骤2:E2 的右顶点在 x = a2。E1 与它共享此点,所以 E1 的中心在 x = a2 − a1,两中心的距离为 a2 − a1。\n步骤3:E1 的左焦点在其中心左侧 e·a1 处,且位于 O(x = 0)。所以 a2 − a1 − e·a1 = 0,即 a2 = a1(1 + e)。于是 1 + e = 8/5,e = 3/5,满足 0 < e < 1。\n步骤4:两中心的距离 a2 − a1 = e·a1 = 15,所以 a1 = 25。则 b1 = 25√(1 − 9/25) = 25 × 4/5 = 20。\n步骤5:E1 的面积/π = a1·b1 = 25 × 20 = 500。\n步骤6:检验。a2 = 40,b2 = 32,面积比为 (40 × 32)/(25 × 20) = 64/25。E1 的中心在 x = 15,右端点为 15 + 25 = 40,与 E2 相同,左焦点在 15 − 15 = 0。E1 是 E2 以公共端点为中心缩小为 5/8 后的像,所以位于 E2 内部。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "subsets",
      "extremal-argument"
    ],
    "answer": "45",
    "version": {
      "ko": {
        "prompt": "집합 {1, 2, …, 99}의 부분집합 S가 다음 조건을 만족한다: S의 서로 다른 두 원소의 차는 4도 아니고 7도 아니다. S의 원소 개수의 최댓값을 구하시오.",
        "hint": "1부터 99까지를 연속한 11개씩 9묶음으로 나누어라. 한 묶음 안에서 차가 4 또는 7인 두 수는 11로 나눈 나머지가 ±4만큼 차이 나는 수이다. 이 금지 관계가 어떤 모양의 연결을 이루는지 살펴보라.",
        "working": "1단계: {1, …, 99}를 {1~11}, {12~22}, …, {89~99}의 연속한 11개씩 9묶음으로 나눈다.\n2단계: 한 묶음에서 두 수의 차는 최대 10이므로, 차가 4 또는 7인 것은 11로 나눈 나머지가 ±4만큼 다른 것(7 ≡ −4)과 같다. 4씩 더해 가면 11개의 나머지를 한 번씩 모두 지나 한 바퀴를 돌아 처음으로 돌아오므로(gcd(4, 11) = 1), 금지 관계는 길이 11의 원형 고리를 이룬다.\n3단계: 길이 11의 고리에서 이웃한 두 점을 동시에 고를 수 없으므로 고를 수 있는 점은 최대 ⌊11/2⌋ = 5개이다. 따라서 묶음마다 S의 원소는 5개 이하이고, |S| ≤ 9 × 5 = 45이다.\n4단계: 구성. 11로 나눈 나머지가 0, 2, 5, 8, 10인 수를 모두 고른다. 고리 순서 0, 4, 8, 1, 5, 9, 2, 6, 10, 3, 7에서 0, 8, 5, 2, 10은 서로 이웃하지 않으므로, 나머지가 ±4 차이 나는 쌍이 없어 차가 4 또는 7인 두 수는 없다. 1~99에서 각 나머지류는 9개씩이므로 5 × 9 = 45개이다.\n5단계: 작은 예로 검산. 1~22에서 {2, 5, 8, 10, 11, 13, 16, 19, 21, 22}는 10개이고 차 4 또는 7인 쌍이 없다. 따라서 최댓값은 45이다."
      },
      "en": {
        "prompt": "A subset S of {1, 2, …, 99} has the property that no two distinct elements of S differ by 4 or by 7. Find the greatest possible number of elements of S.",
        "hint": "Split 1 to 99 into 9 blocks of 11 consecutive integers. Inside a block, two numbers differing by 4 or 7 have remainders mod 11 that differ by ±4. Work out what shape this forbidden relation forms.",
        "working": "Step 1: Split {1, …, 99} into the 9 blocks {1–11}, {12–22}, …, {89–99} of 11 consecutive integers.\nStep 2: Within one block, differences are at most 10, so a difference of 4 or 7 means the remainders mod 11 differ by ±4 (since 7 ≡ −4). Adding 4 repeatedly passes through all 11 remainders once before returning (gcd(4, 11) = 1), so the forbidden pairs form a cycle of length 11.\nStep 3: In an 11-cycle, no two neighbours can both be chosen, so at most ⌊11/2⌋ = 5 elements can be chosen. Each block therefore contains at most 5 elements of S, and |S| ≤ 9 × 5 = 45.\nStep 4: Construction. Take every number whose remainder mod 11 is 0, 2, 5, 8 or 10. In the cycle order 0, 4, 8, 1, 5, 9, 2, 6, 10, 3, 7, the remainders 0, 8, 5, 2, 10 are pairwise non-adjacent, so no two chosen numbers have remainders differing by ±4, hence none differ by 4 or 7. Each remainder class has 9 numbers in 1–99, giving 5 × 9 = 45.\nStep 5: Small check. In 1–22, {2, 5, 8, 10, 11, 13, 16, 19, 21, 22} has 10 elements and no pair with difference 4 or 7. The maximum is 45."
      },
      "zh-Hans": {
        "prompt": "集合 {1, 2, …, 99} 的子集 S 满足:S 中任意两个不同元素之差既不是 4 也不是 7。求 S 的元素个数的最大值。",
        "hint": "把 1 到 99 分成 9 组,每组 11 个连续整数。组内差为 4 或 7 的两个数,除以 11 的余数相差 ±4。想一想这个禁止关系构成什么形状。",
        "working": "步骤1:把 {1, …, 99} 分成 {1–11}、{12–22}、…、{89–99} 共 9 组,每组 11 个连续整数。\n步骤2:组内两数之差至多为 10,所以差为 4 或 7 等价于模 11 的余数相差 ±4(因为 7 ≡ −4)。每次加 4,会依次经过 11 个余数各一次后才回到起点(gcd(4, 11) = 1),所以禁止的数对构成一个长度为 11 的圈。\n步骤3:在 11 个点的圈中,相邻的两点不能同时选,所以最多选 ⌊11/2⌋ = 5 个。因此每组中 S 至多有 5 个元素,|S| ≤ 9 × 5 = 45。\n步骤4:构造。取所有除以 11 余数为 0、2、5、8、10 的数。在圈的顺序 0, 4, 8, 1, 5, 9, 2, 6, 10, 3, 7 中,余数 0, 8, 5, 2, 10 两两不相邻,因此所选的数中没有余数相差 ±4 的数对,也就没有差为 4 或 7 的数对。1 至 99 中每个余数类有 9 个数,共 5 × 9 = 45 个。\n步骤5:小例检验。在 1–22 中,{2, 5, 8, 10, 11, 13, 16, 19, 21, 22} 有 10 个元素,且没有差为 4 或 7 的数对。所以最大值为 45。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "law-of-cosines",
      "angle-bisector",
      "trigonometric-identity"
    ],
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 AB = 18, AC = 9, BC = 21이다. 각 A의 이등분선이 변 BC와 만나는 점을 D라 할 때, 선분 AD의 길이를 구하시오.",
        "hint": "세 변의 길이로 cos A를 구하면 A가 둔각이라는 것을 알 수 있다. 반각 공식으로 cos(A/2)를 구한 뒤, 삼각형 ABC의 넓이를 삼각형 ABD와 ACD의 넓이의 합으로 나누어 표현하라.",
        "working": "1단계: 코사인법칙으로 cos A = (18² + 9² − 21²)/(2·18·9) = (324 + 81 − 441)/324 = −1/9. 따라서 A는 둔각이다.\n2단계: 반각 공식 cos²(A/2) = (1 + cos A)/2 = 4/9. 0° < A/2 < 90°이므로 cos(A/2) = 2/3이다. A가 둔각이어도 A/2는 예각이므로 양의 값을 택한다.\n3단계: 넓이를 나누어 쓴다. (1/2)·18·9·sin A = (1/2)·18·AD·sin(A/2) + (1/2)·9·AD·sin(A/2). sin A = 2 sin(A/2) cos(A/2)이므로 양변의 sin(A/2)를 약분하면 2·18·9·cos(A/2) = (18 + 9)·AD.\n4단계: AD = 2·162·(2/3)/27 = 216/27 = 8.\n5단계: 검산. 각의 이등분선 정리로 BD : DC = 18 : 9 = 2 : 1이므로 BD = 14, DC = 7. 스튜어트 정리의 이등분선 꼴 AD² = AB·AC − BD·DC = 162 − 98 = 64, 따라서 AD = 8이다."
      },
      "en": {
        "prompt": "In triangle ABC, AB = 18, AC = 9 and BC = 21. The bisector of angle A meets side BC at D. Find the length of AD.",
        "hint": "Use the three sides to find cos A; notice that A is obtuse. Get cos(A/2) from a half-angle identity, then write the area of ABC as the sum of the areas of triangles ABD and ACD.",
        "working": "Step 1: Law of cosines: cos A = (18² + 9² − 21²)/(2·18·9) = (324 + 81 − 441)/324 = −1/9, so A is obtuse.\nStep 2: Half-angle identity: cos²(A/2) = (1 + cos A)/2 = 4/9. Since 0° < A/2 < 90° (even though A is obtuse, A/2 is acute), cos(A/2) = 2/3.\nStep 3: Split the area: (1/2)·18·9·sin A = (1/2)·18·AD·sin(A/2) + (1/2)·9·AD·sin(A/2). With sin A = 2 sin(A/2) cos(A/2) and sin(A/2) cancelled, 2·18·9·cos(A/2) = (18 + 9)·AD.\nStep 4: AD = 2·162·(2/3)/27 = 216/27 = 8.\nStep 5: Check. By the angle bisector theorem BD : DC = 18 : 9, so BD = 14 and DC = 7. The bisector-length relation AD² = AB·AC − BD·DC = 162 − 98 = 64 gives AD = 8."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,AB = 18,AC = 9,BC = 21。角 A 的平分线与边 BC 相交于点 D。求线段 AD 的长度。",
        "hint": "先用三边求出 cos A,注意 A 是钝角。再用半角公式求 cos(A/2),然后把三角形 ABC 的面积表示为三角形 ABD 与 ACD 的面积之和。",
        "working": "步骤1:由余弦定理,cos A = (18² + 9² − 21²)/(2·18·9) = (324 + 81 − 441)/324 = −1/9,所以 A 为钝角。\n步骤2:半角公式 cos²(A/2) = (1 + cos A)/2 = 4/9。因为 0° < A/2 < 90°(A 虽为钝角,A/2 仍是锐角),所以 cos(A/2) = 2/3。\n步骤3:分割面积:(1/2)·18·9·sin A = (1/2)·18·AD·sin(A/2) + (1/2)·9·AD·sin(A/2)。利用 sin A = 2 sin(A/2) cos(A/2),约去 sin(A/2),得 2·18·9·cos(A/2) = (18 + 9)·AD。\n步骤4:AD = 2·162·(2/3)/27 = 216/27 = 8。\n步骤5:检验。由角平分线定理 BD : DC = 18 : 9,故 BD = 14,DC = 7。再由角平分线长度关系 AD² = AB·AC − BD·DC = 162 − 98 = 64,得 AD = 8。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "complex-number",
      "polynomial",
      "triangle-area"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "복소수 z에 대한 방정식 z³ − (3 + 3i)z² + (6 + 6i)z − (24 + 8i) = 0의 세 근을 복소평면 위의 점으로 나타내면 한 삼각형의 꼭짓점이 된다. 이 삼각형의 넓이를 구하시오.",
        "hint": "이차항 계수 −(3 + 3i)가 −3(1 + i)임에 주목하라. z = u + (1 + i)로 평행이동하면 이차항이 사라진다. 평행이동은 넓이를 바꾸지 않는다.",
        "working": "1단계: z = u + (1 + i)로 놓는다. (1 + i)² = 2i, (1 + i)³ = −2 + 2i이므로 전개하면 이차항이 소거되어 u³ + 6u − 20 = 0이 된다. 확인: (u + 1 + i)³ − (3 + 3i)(u + 1 + i)² + (6 + 6i)(u + 1 + i) − (24 + 8i)를 정리하면 u³ + 6u − 20이다.\n2단계: u = 2가 근이다(8 + 12 − 20 = 0). 인수분해하면 (u − 2)(u² + 2u + 10) = 0.\n3단계: u² + 2u + 10 = 0의 근은 u = −1 ± 3i. 따라서 u의 근은 2, −1 + 3i, −1 − 3i이다.\n4단계: z = u + 1 + i로 되돌리면 근은 3 + i, 4i, −2i이고, 좌표로는 (3, 1), (0, 4), (0, −2)이다. 세 점이 한 직선 위에 있지 않음을 확인해야 하는데, 앞의 두 점은 y축 위, 세 번째 점은 x = 3에 있으므로 삼각형이 된다.\n5단계: 밑변은 y축 위의 (0, 4)와 (0, −2)로 길이 6, 높이는 (3, 1)에서 y축까지의 거리 3이다. 넓이 = (1/2)·6·3 = 9.\n6단계: 검산. 평행이동한 삼각형 (2, 0), (−1, 3), (−1, −3)에서 밑변 6, 높이 3으로 같은 값 9가 나온다."
      },
      "en": {
        "prompt": "The three roots of z³ − (3 + 3i)z² + (6 + 6i)z − (24 + 8i) = 0, with z complex, are plotted as points in the complex plane and form the vertices of a triangle. Find the area of this triangle.",
        "hint": "Notice that the coefficient −(3 + 3i) equals −3(1 + i). Translating by z = u + (1 + i) removes the quadratic term, and a translation does not change area.",
        "working": "Step 1: Put z = u + (1 + i). Using (1 + i)² = 2i and (1 + i)³ = −2 + 2i, the quadratic term cancels and the equation becomes u³ + 6u − 20 = 0.\nStep 2: u = 2 is a root (8 + 12 − 20 = 0), so u³ + 6u − 20 = (u − 2)(u² + 2u + 10).\nStep 3: u² + 2u + 10 = 0 gives u = −1 ± 3i. The roots in u are 2, −1 + 3i and −1 − 3i.\nStep 4: Translate back with z = u + 1 + i: the roots are 3 + i, 4i and −2i, i.e. the points (3, 1), (0, 4), (0, −2). They are not collinear (two lie on the y-axis, the third has x = 3), so they form a triangle.\nStep 5: Take the base on the y-axis from (0, −2) to (0, 4), length 6, with height 3 (distance from (3, 1) to the y-axis). Area = (1/2)·6·3 = 9.\nStep 6: Check: the translated triangle (2, 0), (−1, 3), (−1, −3) has base 6 and height 3, giving the same area 9."
      },
      "zh-Hans": {
        "prompt": "设复数 z 满足方程 z³ − (3 + 3i)z² + (6 + 6i)z − (24 + 8i) = 0。该方程的三个根在复平面上对应的点是一个三角形的顶点。求这个三角形的面积。",
        "hint": "注意二次项系数 −(3 + 3i) 等于 −3(1 + i)。令 z = u + (1 + i) 作平移即可消去二次项,而平移不改变面积。",
        "working": "步骤1:令 z = u + (1 + i)。由 (1 + i)² = 2i,(1 + i)³ = −2 + 2i,二次项相消,方程化为 u³ + 6u − 20 = 0。\n步骤2:u = 2 是一个根(8 + 12 − 20 = 0),于是 u³ + 6u − 20 = (u − 2)(u² + 2u + 10)。\n步骤3:解 u² + 2u + 10 = 0 得 u = −1 ± 3i。关于 u 的三个根为 2,−1 + 3i,−1 − 3i。\n步骤4:代回 z = u + 1 + i,得三个根 3 + i,4i,−2i,对应点 (3, 1),(0, 4),(0, −2)。其中两点在 y 轴上,第三点的横坐标为 3,三点不共线,构成三角形。\n步骤5:取 y 轴上从 (0, −2) 到 (0, 4) 为底,长 6;高为 (3, 1) 到 y 轴的距离 3。面积 = (1/2)·6·3 = 9。\n步骤6:检验:平移后的三角形 (2, 0),(−1, 3),(−1, −3) 底为 6、高为 3,面积同为 9。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "inequality",
      "permutations",
      "symmetry"
    ],
    "answer": "192",
    "version": {
      "ko": {
        "prompt": "0, 1, 2, …, 12 중에서 서로 다른 세 정수를 택하여 순서를 정해 늘어놓은 순서쌍 (x, y, z)를 생각하자. x² + y² > z², y² + z² > x², z² + x² > y²을 모두 만족하는 순서쌍 (x, y, z)의 개수를 구하시오.",
        "hint": "조건이 x, y, z에 대해 대칭이므로 크기순으로 a < b < c를 먼저 센 뒤 순서를 고려하라. 세 부등식 중 가장 큰 수가 제곱의 합 쪽에서 불리한 하나만 확인하면 충분하다.",
        "working": "1단계: 세 수가 서로 다르므로 크기순으로 a < b < c라 하자. 조건은 모든 순열에 대해 같으므로, 조건을 만족하는 집합 하나당 순서쌍은 3! = 6개이다.\n2단계: a² + b² > c²이면 나머지 둘은 자동으로 성립한다. a² + c² > c² > b²이고 b² + c² > c² > a²이기 때문이다(a ≥ 0이고 b > 0이므로 a² + c² ≥ c² 이지만 b < c이므로 c² > b²). 따라서 a² + b² > c² 하나만 세면 된다.\n3단계: a = 0이면 b² > c²가 되어야 하지만 b < c이므로 불가능하다. 따라서 a ≥ 1이고 0은 한 번도 쓰이지 않는다.\n4단계: c를 고정하고 b와 a의 개수를 센다. 예를 들어 c = 12: b = 11이면 a² > 23이므로 5 ≤ a ≤ 10으로 6개, b = 10이면 a² > 44이므로 7 ≤ a ≤ 9로 3개, b = 9이면 a² > 63이므로 a = 8로 1개, b ≤ 8이면 a² > 80이어서 a < b에 모순. 합 10개.\n5단계: 같은 방식으로 c = 2~5는 0개, c = 6, 7, 8, 9, 10, 11은 각각 1, 2, 3, 4, 5, 7개이다. 합계 1 + 2 + 3 + 4 + 5 + 7 + 10 = 32개의 집합이다.\n6단계: 순서를 고려하면 32 × 6 = 192. 검산으로 c = 12일 때 가장 작은 경우 (8, 9, 12)는 64 + 81 = 145 > 144로 성립한다."
      },
      "en": {
        "prompt": "Consider ordered triples (x, y, z) of three distinct integers chosen from 0, 1, 2, …, 12. Count the triples that satisfy all three inequalities x² + y² > z², y² + z² > x² and z² + x² > y².",
        "hint": "The conditions are symmetric in x, y, z, so first count sets with a < b < c and then account for order. Only one of the three inequalities, the one involving the largest number, needs checking.",
        "working": "Step 1: Because the numbers are distinct, write them as a < b < c. The conditions are the same for every ordering, so each qualifying set gives 3! = 6 ordered triples.\nStep 2: If a² + b² > c² holds, the other two follow, since a² + c² > c² > b² and b² + c² > c² > a² (using a < b < c). So it suffices to count a² + b² > c².\nStep 3: Edge case a = 0: this would need b² > c², impossible because b < c. So a ≥ 1 and 0 is never used.\nStep 4: Fix c and count pairs (a, b). For c = 12: b = 11 needs a² > 23, so 5 ≤ a ≤ 10 (6 values); b = 10 needs a² > 44, so 7 ≤ a ≤ 9 (3 values); b = 9 needs a² > 63, so a = 8 (1 value); b ≤ 8 needs a² > 80, contradicting a < b. Total 10.\nStep 5: In the same way c = 2 to 5 give 0, and c = 6, 7, 8, 9, 10, 11 give 1, 2, 3, 4, 5, 7. The total is 1 + 2 + 3 + 4 + 5 + 7 + 10 = 32 sets.\nStep 6: Counting orders gives 32 × 6 = 192. Spot check: (8, 9, 12) works since 64 + 81 = 145 > 144."
      },
      "zh-Hans": {
        "prompt": "从 0, 1, 2, …, 12 中取出三个互不相同的整数,并排成有序数组 (x, y, z)。求同时满足 x² + y² > z²,y² + z² > x² 与 z² + x² > y² 的有序数组 (x, y, z) 的个数。",
        "hint": "条件对 x, y, z 对称,所以先按 a < b < c 数出集合的个数,再考虑排列顺序。三个不等式中只需检验涉及最大数的那一个。",
        "working": "步骤1:三个数互不相同,设 a < b < c。条件对任何排列都相同,所以每个满足条件的集合对应 3! = 6 个有序数组。\n步骤2:只要 a² + b² > c² 成立,另外两个不等式自动成立,因为 a² + c² > c² > b²,且 b² + c² > c² > a²(利用 a < b < c)。所以只需数 a² + b² > c² 的情形。\n步骤3:边界情形 a = 0:此时需要 b² > c²,但 b < c,不可能。所以 a ≥ 1,0 不会出现。\n步骤4:固定 c,数 (a, b)。例如 c = 12:b = 11 时需 a² > 23,即 5 ≤ a ≤ 10,共 6 个;b = 10 时需 a² > 44,即 7 ≤ a ≤ 9,共 3 个;b = 9 时需 a² > 63,即 a = 8,共 1 个;b ≤ 8 时需 a² > 80,与 a < b 矛盾。合计 10 个。\n步骤5:同样地,c = 2 到 5 时为 0 个,c = 6, 7, 8, 9, 10, 11 时分别为 1, 2, 3, 4, 5, 7 个。总计 1 + 2 + 3 + 4 + 5 + 7 + 10 = 32 个集合。\n步骤6:计入顺序得 32 × 6 = 192。抽查:(8, 9, 12) 满足条件,因为 64 + 81 = 145 > 144。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "vietas-formulas",
      "symmetry-algebra"
    ],
    "answer": "130",
    "version": {
      "ko": {
        "prompt": "방정식 x³ − 6x² + 11x − 4 = 0의 세 근을 a, b, c라 할 때, a³(b + c) + b³(c + a) + c³(a + b)의 값을 구하시오.",
        "hint": "근을 직접 구하지 말고 근과 계수의 관계로 a + b + c, ab + bc + ca, abc를 얻은 뒤, 구하는 식을 (a² + b² + c²)(ab + bc + ca) − abc(a + b + c)로 바꾸어 보라.",
        "working": "1단계: 근과 계수의 관계에서 e₁ = a + b + c = 6, e₂ = ab + bc + ca = 11, e₃ = abc = 4.\n2단계: 구하는 식은 대칭식 Σ(a³b + a³c)이다. (a² + b² + c²)(ab + bc + ca)를 전개하면 이 합에 abc(a + b + c)가 더해진 꼴이므로, 구하는 식 = (a² + b² + c²)·e₂ − e₃·e₁.\n3단계: a² + b² + c² = e₁² − 2e₂ = 36 − 22 = 14.\n4단계: 값 = 14·11 − 4·6 = 154 − 24 = 130. 근이 실수인지 서로 다른지는 필요하지 않다(복소수 근이어도 같다).\n5단계: 검산. p_k = aᵏ + bᵏ + cᵏ라 하면 p₁ = 6, p₂ = 14, p₃ = e₁p₂ − e₂p₁ + 3e₃ = 84 − 66 + 12 = 30, p₄ = e₁p₃ − e₂p₂ + e₃p₁ = 180 − 154 + 24 = 50. 식은 Σa³(6 − a) = 6p₃ − p₄ = 180 − 50 = 130으로 일치한다."
      },
      "en": {
        "prompt": "Let a, b and c be the roots of x³ − 6x² + 11x − 4 = 0. Find the value of a³(b + c) + b³(c + a) + c³(a + b).",
        "hint": "Do not solve for the roots. Use Vieta's formulas to get a + b + c, ab + bc + ca and abc, then rewrite the target as (a² + b² + c²)(ab + bc + ca) − abc(a + b + c).",
        "working": "Step 1: By Vieta's formulas, e₁ = a + b + c = 6, e₂ = ab + bc + ca = 11, e₃ = abc = 4.\nStep 2: The target is the symmetric sum Σ(a³b + a³c). Expanding (a² + b² + c²)(ab + bc + ca) gives this sum plus abc(a + b + c), so the target equals (a² + b² + c²)·e₂ − e₃·e₁.\nStep 3: a² + b² + c² = e₁² − 2e₂ = 36 − 22 = 14.\nStep 4: Value = 14·11 − 4·6 = 154 − 24 = 130. Whether the roots are real or distinct does not matter; the same holds for complex roots.\nStep 5: Check with power sums p_k = aᵏ + bᵏ + cᵏ: p₁ = 6, p₂ = 14, p₃ = e₁p₂ − e₂p₁ + 3e₃ = 84 − 66 + 12 = 30, p₄ = e₁p₃ − e₂p₂ + e₃p₁ = 180 − 154 + 24 = 50. The target is Σa³(6 − a) = 6p₃ − p₄ = 180 − 50 = 130, which agrees."
      },
      "zh-Hans": {
        "prompt": "设 a、b、c 是方程 x³ − 6x² + 11x − 4 = 0 的三个根。求 a³(b + c) + b³(c + a) + c³(a + b) 的值。",
        "hint": "不要去解出根。用韦达定理得到 a + b + c、ab + bc + ca 和 abc,再把所求式改写为 (a² + b² + c²)(ab + bc + ca) − abc(a + b + c)。",
        "working": "步骤1:由韦达定理,e₁ = a + b + c = 6,e₂ = ab + bc + ca = 11,e₃ = abc = 4。\n步骤2:所求式是对称和 Σ(a³b + a³c)。展开 (a² + b² + c²)(ab + bc + ca) 得到这个和再加上 abc(a + b + c),所以所求式 = (a² + b² + c²)·e₂ − e₃·e₁。\n步骤3:a² + b² + c² = e₁² − 2e₂ = 36 − 22 = 14。\n步骤4:值 = 14·11 − 4·6 = 154 − 24 = 130。根是否为实数、是否互异都无关紧要,复数根时结论相同。\n步骤5:检验。设幂和 p_k = aᵏ + bᵏ + cᵏ:p₁ = 6,p₂ = 14,p₃ = e₁p₂ − e₂p₁ + 3e₃ = 84 − 66 + 12 = 30,p₄ = e₁p₃ − e₂p₂ + e₃p₁ = 180 − 154 + 24 = 50。所求式为 Σa³(6 − a) = 6p₃ − p₄ = 180 − 50 = 130,一致。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "3d-geometry",
      "volume",
      "polyhedron"
    ],
    "answer": "336",
    "version": {
      "ko": {
        "prompt": "어떤 입체의 두 면은 서로 평행한 정사각형이고, 한 변의 길이는 각각 16과 4이다. 두 정사각형의 대응하는 변은 서로 평행하고, 두 중심을 잇는 선분은 두 정사각형에 모두 수직이다. 대응하는 꼭짓점끼리 잇는 네 모서리의 길이는 모두 9이고, 나머지 면은 모두 평면이다. 이 입체의 부피를 구하시오.",
        "hint": "위쪽 정사각형의 꼭짓점이 아래쪽 정사각형의 대응 꼭짓점에서 수평으로 얼마나 떨어져 있는지 대각선 반길이로 구하고, 모서리의 길이와 피타고라스 정리로 높이를 구하라. 이 입체는 사각뿔대이므로 뿔을 완성하여 닮음비로 부피를 계산할 수 있다.",
        "working": "1단계: 정사각형의 대각선 반길이는 아래쪽이 8√2, 위쪽이 2√2이다. 중심이 같은 수직선 위에 있고 변이 평행하므로 대응 꼭짓점의 수평 거리는 8√2 − 2√2 = 6√2이다.\n2단계: 모서리 길이 9가 빗변이므로 높이 h는 h² = 9² − (6√2)² = 81 − 72 = 9, 따라서 h = 3.\n3단계: 이 입체는 사각뿔대이다. 옆모서리를 연장하면 꼭짓점 하나에서 만나는 사각뿔이 된다. 두 정사각형의 닮음비는 4 : 16 = 1 : 4이다.\n4단계: 큰 뿔의 높이를 H라 하면 작은 뿔의 높이는 H − 3 = H/4이므로 H = 4, 작은 뿔의 높이는 1이다.\n5단계: 부피 = (1/3)·16²·4 − (1/3)·4²·1 = 1024/3 − 16/3 = 1008/3 = 336.\n6단계: 검산. 사각뿔대 공식 (h/3)(S₁ + S₂ + √(S₁S₂)) = (3/3)(256 + 16 + 64) = 336으로 같다."
      },
      "en": {
        "prompt": "A solid has two parallel faces that are squares with side lengths 16 and 4. Corresponding sides of the two squares are parallel, and the segment joining the two centres is perpendicular to both squares. The four edges joining corresponding vertices each have length 9, and all other faces are flat. Find the volume of the solid.",
        "hint": "Use half-diagonals to find how far a vertex of the small square sits horizontally from the corresponding vertex of the large square, then get the height from an edge using the Pythagorean theorem. The solid is a frustum of a square pyramid, so you can complete the pyramid and use similar solids.",
        "working": "Step 1: The half-diagonals are 8√2 for the large square and 2√2 for the small one. Since the centres lie on a common perpendicular and the sides are parallel, corresponding vertices are 8√2 − 2√2 = 6√2 apart horizontally.\nStep 2: An edge of length 9 is the hypotenuse, so the height satisfies h² = 9² − (6√2)² = 81 − 72 = 9, giving h = 3.\nStep 3: The solid is a frustum of a square pyramid. Extending the four edges completes the pyramid at a single apex. The ratio of the squares is 4 : 16 = 1 : 4.\nStep 4: If the full pyramid has height H, the removed small pyramid has height H − 3 = H/4, so H = 4 and the small pyramid has height 1.\nStep 5: Volume = (1/3)·16²·4 − (1/3)·4²·1 = 1024/3 − 16/3 = 1008/3 = 336.\nStep 6: Check with the frustum formula (h/3)(S₁ + S₂ + √(S₁S₂)) = (3/3)(256 + 16 + 64) = 336."
      },
      "zh-Hans": {
        "prompt": "某立体有两个互相平行的面,都是正方形,边长分别为 16 和 4。两个正方形的对应边互相平行,连接两个中心的线段与两个正方形都垂直。连接对应顶点的四条棱长度都是 9,其余各面都是平面。求这个立体的体积。",
        "hint": "先用对角线的一半求出小正方形的顶点与大正方形对应顶点在水平方向上的距离,再用棱长和勾股定理求高。这个立体是正四棱台,可以补成棱锥,利用相似比计算体积。",
        "working": "步骤1:大正方形的半对角线为 8√2,小正方形的为 2√2。两中心在同一条公垂线上且边互相平行,所以对应顶点的水平距离为 8√2 − 2√2 = 6√2。\n步骤2:长为 9 的棱是斜边,所以高 h 满足 h² = 9² − (6√2)² = 81 − 72 = 9,得 h = 3。\n步骤3:该立体是正四棱台。延长四条侧棱交于一点,补成一个四棱锥。两个正方形的边长比为 4 : 16 = 1 : 4。\n步骤4:设大棱锥的高为 H,则被截去的小棱锥高 H − 3 = H/4,解得 H = 4,小棱锥的高为 1。\n步骤5:体积 = (1/3)·16²·4 − (1/3)·4²·1 = 1024/3 − 16/3 = 1008/3 = 336。\n步骤6:检验:用棱台体积公式 (h/3)(S₁ + S₂ + √(S₁S₂)) = (3/3)(256 + 16 + 64) = 336,结果相同。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "geometric-sequence",
      "exponent",
      "factoring"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "양의 정수 a, k, m이 2^a × (1 + 2^k + 2^(2k) + … + 2^(mk)) = 37448 을 만족한다. 괄호 안의 마지막 항은 2^(mk)이며, 항은 모두 m+1개이다. a + k + m의 값을 구하시오.",
        "hint": "k ≥ 1이면 괄호 안의 합은 홀수이므로 2^a가 먼저 정해진다. 그다음 합에서 1을 빼면 2^k로 묶이는 것을 이용해 k의 후보를 줄이시오.",
        "working": "단계 1: k ≥ 1이므로 괄호 안의 합 S에서 1을 제외한 모든 항이 짝수이다. 따라서 S는 홀수이고, 37448 = 8 × 4681(4681은 홀수)에서 a = 3, S = 4681이다.\n단계 2: S − 1 = 4680 = 2^k(1 + 2^k + … + 2^((m−1)k))이므로 2^k는 4680 = 2^3 × 3^2 × 5 × 13의 약수이다. 그러므로 k = 1, 2, 3 중 하나이다.\n단계 3: 등비수열의 합 공식 S = (2^(k(m+1)) − 1)/(2^k − 1)을 쓴다. k = 1이면 2^(m+1) = 4682인데 4682는 2의 거듭제곱이 아니다. k = 2이면 4^(m+1) = 3 × 4681 + 1 = 14044인데 14044 = 4 × 3511이고 3511은 홀수이므로 2의 거듭제곱이 아니다. k = 3이면 8^(m+1) = 7 × 4681 + 1 = 32768 = 8^5이므로 m = 4이다.\n단계 4: 검산: 1 + 8 + 64 + 512 + 4096 = 4681이고 8 × 4681 = 37448이다. k = 0은 양의 정수 조건에 어긋나므로 제외한다(k = 0이면 합이 m+1이 되어 유일하게 정해지지 않는다). 따라서 a + k + m = 3 + 3 + 4 = 10이다."
      },
      "en": {
        "prompt": "Positive integers a, k, m satisfy 2^a × (1 + 2^k + 2^(2k) + … + 2^(mk)) = 37448, where the last term inside the brackets is 2^(mk), so the sum has m+1 terms. Find a + k + m.",
        "hint": "Because k ≥ 1, the bracketed sum is odd, so 2^a is determined first. Then subtract 1 from the sum and factor out 2^k to restrict the possible values of k.",
        "working": "Step 1: Since k ≥ 1, every term of the bracketed sum S except the 1 is even, so S is odd. From 37448 = 8 × 4681 with 4681 odd, a = 3 and S = 4681.\nStep 2: S − 1 = 4680 = 2^k(1 + 2^k + … + 2^((m−1)k)), so 2^k divides 4680 = 2^3 × 3^2 × 5 × 13. Hence k is 1, 2 or 3.\nStep 3: Use the geometric-series formula S = (2^(k(m+1)) − 1)/(2^k − 1). For k = 1, 2^(m+1) = 4682, which is not a power of 2. For k = 2, 4^(m+1) = 3 × 4681 + 1 = 14044 = 4 × 3511 with 3511 odd, so it is not a power of 2. For k = 3, 8^(m+1) = 7 × 4681 + 1 = 32768 = 8^5, so m = 4.\nStep 4: Check: 1 + 8 + 64 + 512 + 4096 = 4681 and 8 × 4681 = 37448. The case k = 0 is excluded because the integers are positive (it would give S = m+1 and no unique solution). Therefore a + k + m = 3 + 3 + 4 = 10."
      },
      "zh-Hans": {
        "prompt": "正整数 a、k、m 满足 2^a × (1 + 2^k + 2^(2k) + … + 2^(mk)) = 37448,其中括号内最后一项为 2^(mk),即共有 m+1 项。求 a + k + m 的值。",
        "hint": "因为 k ≥ 1,括号内的和为奇数,所以先确定 2^a。然后把和减去 1,提出公因数 2^k,以缩小 k 的取值范围。",
        "working": "步骤 1:因为 k ≥ 1,括号内的和 S 中除 1 以外每一项都是偶数,所以 S 是奇数。由 37448 = 8 × 4681(4681 为奇数)得 a = 3,S = 4681。\n步骤 2:S − 1 = 4680 = 2^k(1 + 2^k + … + 2^((m−1)k)),所以 2^k 整除 4680 = 2^3 × 3^2 × 5 × 13,故 k = 1、2 或 3。\n步骤 3:利用等比数列求和公式 S = (2^(k(m+1)) − 1)/(2^k − 1)。k = 1 时 2^(m+1) = 4682,不是 2 的幂。k = 2 时 4^(m+1) = 3 × 4681 + 1 = 14044 = 4 × 3511,而 3511 为奇数,所以不是 2 的幂。k = 3 时 8^(m+1) = 7 × 4681 + 1 = 32768 = 8^5,故 m = 4。\n步骤 4:检验:1 + 8 + 64 + 512 + 4096 = 4681,且 8 × 4681 = 37448。k = 0 不符合正整数条件,予以排除(此时和为 m+1,解不唯一)。因此 a + k + m = 3 + 3 + 4 = 10。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "geometric-probability",
      "3d-geometry",
      "volume"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "서로 독립적으로 균등하게 선택된 세 실수 x, y, z가 구간 [0, 1]에 있다. 이 세 수가 넓이가 양수인 삼각형의 세 변의 길이가 될 확률은 기약분수 p/q이다. p + q를 구하시오.",
        "hint": "삼각형이 되지 않는 경우에는 가장 긴 변이 나머지 두 변의 합 이상이다. 단위 정육면체에서 x ≥ y + z인 영역의 모양과 부피를 구해 보시오.",
        "working": "1단계: (x, y, z)를 단위 정육면체 [0, 1]³의 점으로 보면, 원하는 확률은 조건을 만족하는 영역의 부피이다. 정육면체의 전체 부피는 1이다.\n2단계: 삼각형이 되지 않는 경우는 x ≥ y + z, y ≥ z + x, 또는 z ≥ x + y이다. 세 영역은 경계만 겹칠 수 있고, 경계의 부피는 0이다.\n3단계: x ≥ y + z인 영역은 y, z ≥ 0, y + z ≤ 1이고 y + z ≤ x ≤ 1인 점들이다. 꼭짓점은 (0,0,0), (1,0,0), (1,1,0), (1,0,1)이므로 부피가 1/6인 사면체이다.\n4단계: 대칭성에 따라 다른 두 실패 영역도 각각 부피가 1/6이다. 따라서 삼각형이 되지 않을 확률은 3×1/6=1/2이다.\n5단계: 삼각형이 될 확률은 1−1/2=1/2이므로 p=1, q=2이고 p+q=3이다. 검산: (0.4, 0.35, 0.3)은 가장 긴 변 0.4가 나머지 두 변의 합 0.65보다 작아 성공 영역에 속한다. 경계에서는 넓이가 0인 퇴화 삼각형이 되지만 연속확률에서 경계의 확률은 0."
      },
      "en": {
        "prompt": "Three real numbers x, y, and z are chosen independently and uniformly from [0, 1]. What is the probability that they can be the side lengths of a triangle with positive area? Write the probability in lowest terms p/q and find p + q.",
        "hint": "A triangle fails to form when the longest side is at least the sum of the other two. Describe the region x ≥ y + z inside the unit cube and find its volume.",
        "working": "Step 1: Regard (x, y, z) as a point in the unit cube [0, 1]³. The desired probability is the volume of the region that satisfies the triangle inequalities; the whole cube has volume 1.\nStep 2: A triangle fails to form when x ≥ y + z, y ≥ z + x, or z ≥ x + y. These three regions can overlap only on boundaries, which have volume 0.\nStep 3: The region x ≥ y + z consists of points with y, z ≥ 0, y + z ≤ 1, and y + z ≤ x ≤ 1. Its vertices are (0,0,0), (1,0,0), (1,1,0), and (1,0,1), so it is a tetrahedron of volume 1/6.\nStep 4: By symmetry, each of the other two failure regions also has volume 1/6. Thus the probability of failure is 3×1/6 = 1/2.\nStep 5: The probability of forming a triangle is 1 − 1/2 = 1/2, so p = 1 and q = 2; hence p + q = 3. Check: (0.4, 0.35, 0.3) works because 0.4 < 0.35 + 0.3. Degenerate boundary cases have probability 0 in this continuous setting."
      },
      "zh-Hans": {
        "prompt": "三个实数 x、y、z 独立地从区间 [0, 1] 中均匀随机选取。这三个数能构成面积大于零的三角形的三边长的概率为最简分数 p/q。求 p + q。",
        "hint": "不能构成三角形时，最长边至少等于另外两边之和。先求单位正方体中 x ≥ y + z 对应区域的形状和体积。",
        "working": "第 1 步：把 (x, y, z) 看成单位正方体 [0, 1]³ 中的一点。所求概率等于满足三角形不等式的区域体积；正方体总体积为 1。\n第 2 步：不能构成三角形的情形是 x ≥ y + z、y ≥ z + x 或 z ≥ x + y。这三个区域只可能在边界处相交，而边界体积为 0。\n第 3 步：区域 x ≥ y + z 由 y, z ≥ 0、y + z ≤ 1 及 y + z ≤ x ≤ 1 描述。它的顶点为 (0,0,0)、(1,0,0)、(1,1,0)、(1,0,1)，所以是体积为 1/6 的四面体。\n第 4 步：由对称性，另外两个失败区域的体积也各为 1/6。因此失败概率为 3×1/6=1/2。\n第 5 步：所求概率为 1−1/2=1/2，所以 p=1、q=2，p+q=3。检验：(0.4,0.35,0.3) 满足 0.4<0.35+0.3。退化三角形对应边界，在连续概率模型中的概率为 0。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "arrangements-with-restrictions",
      "binomial-theorem"
    ],
    "answer": "364",
    "version": {
      "ko": {
        "prompt": "각 자릿수가 1부터 6까지의 수 중에서 서로 다르게 뽑히고, 첫째 자리 이후의 모든 자릿수가 자신보다 왼쪽에 있는 모든 자릿수보다 크거나 모든 자릿수보다 작은 양의 정수는 모두 몇 개인가? (한 자리 수도 포함한다.)",
        "hint": "사용할 숫자의 집합을 먼저 고정하시오. 마지막 자릿수는 집합의 최댓값이거나 최솟값이어야 한다. 이를 반복하면 집합의 크기별 경우의 수가 나오고, 마지막에 이항정리로 합한다.",
        "working": "단계 1: 사용할 숫자의 집합을 n개로 고정한다. n ≥ 2이면 마지막 자릿수는 나머지 모두보다 크거나 모두보다 작아야 하므로 집합의 최댓값 또는 최솟값이다(2가지). 그 자릿수를 떼어 내면 남은 n−1개 자릿수도 같은 조건을 만족해야 하며, 왼쪽 자릿수의 조건은 오른쪽 자릿수에 영향받지 않는다.\n단계 2: 이를 반복하면 n개의 숫자로 만드는 수는 2^(n−1)개이다. n = 1이면 1개 = 2^0으로 같은 식에 맞는다. 거꾸로 이렇게 고른 수는 모두 조건을 만족하므로 빠짐도 중복도 없다.\n단계 3: 집합을 고르는 방법이 C(6, n)가지이므로 전체는 Σ(n=1 to 6) C(6, n)·2^(n−1)이다.\n단계 4: 이항정리에 의해 Σ(n=0 to 6) C(6, n)·2^n = 3^6 = 729이다. n = 0(빈 집합)을 빼고 2로 나누면 (729 − 1)/2 = 364이다.\n단계 5: 검산: n = 1, …, 6일 때 6, 30, 80, 120, 96, 32이고 합은 364이다. 숫자 0이 없고 자릿수가 모두 달라야 한다는 조건이 반영되어 있다."
      },
      "en": {
        "prompt": "How many positive integers have all digits distinct, every digit chosen from 1 through 6, and each digit after the first either larger than every digit to its left or smaller than every digit to its left? (One-digit integers count.)",
        "hint": "Fix the set of digits used. The last digit written must be the largest or the smallest of that set. Repeating this gives the count for each set size, and the binomial theorem sums the cases.",
        "working": "Step 1: Fix a set of n digits. If n ≥ 2, the last digit must be larger than all the others or smaller than all the others, so it is the maximum or the minimum of the set (2 choices). Remove it; the remaining n−1 digits must satisfy the same rule, since the condition on each digit involves only the digits to its left.\nStep 2: Repeating gives 2^(n−1) integers for each n-digit set. For n = 1 there is 1 = 2^0 integer, which fits the same formula. Conversely every integer built this way satisfies the rule, so there are no omissions or repeats.\nStep 3: There are C(6, n) sets of size n, so the total is the sum from n = 1 to 6 of C(6, n)·2^(n−1).\nStep 4: By the binomial theorem, the sum from n = 0 to 6 of C(6, n)·2^n equals 3^6 = 729. Remove n = 0 (the empty set) and divide by 2: (729 − 1)/2 = 364.\nStep 5: Check term by term: for n = 1, …, 6 the counts are 6, 30, 80, 120, 96, 32, which sum to 364. The digit 0 never appears and all digits are distinct, as required."
      },
      "zh-Hans": {
        "prompt": "有多少个正整数,其各位数字互不相同,每个数字都取自 1 到 6,并且第一位之后的每一位数字要么比它左边所有数字都大,要么比它左边所有数字都小?(一位数也计入。)",
        "hint": "先固定所用数字的集合。最后写下的数字必须是该集合中的最大数或最小数。反复这样考虑可得每种集合大小的个数,最后用二项式定理求和。",
        "working": "步骤 1:固定一个含 n 个数字的集合。当 n ≥ 2 时,最后一位必须比其余所有数字都大或都小,因此它是该集合的最大数或最小数(2 种选择)。去掉它后,其余 n−1 个数字必须满足同样的规则,因为每一位的条件只涉及它左边的数字。\n步骤 2:反复进行,可知每个 n 元数字集合对应 2^(n−1) 个整数。n = 1 时有 1 = 2^0 个,符合同一公式。反过来,按此方法得到的整数都满足条件,因此没有遗漏也没有重复。\n步骤 3:大小为 n 的集合有 C(6, n) 个,所以总数为 Σ(n=1 到 6) C(6, n)·2^(n−1)。\n步骤 4:由二项式定理,Σ(n=0 到 6) C(6, n)·2^n = 3^6 = 729。去掉 n = 0(空集)后再除以 2,得 (729 − 1)/2 = 364。\n步骤 5:逐项检验:n = 1, …, 6 时分别为 6、30、80、120、96、32,总和为 364。数字 0 不会出现,各位数字也都互不相同,符合题意。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "tangent-circles",
      "regular-polygon",
      "trigonometry"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "반지름이 1인 원 8개가 이웃한 두 원과 각각 외접하도록 놓여 있고, 이 원들의 중심은 정팔각형의 꼭짓점을 이룬다. 이 정팔각형의 중심에 반지름이 r인 원을 하나 더 놓아 8개의 원에 모두 외접하게 한다. 이때 (r + 1)^4 = a + b√2 (a, b는 양의 정수)이다. a + b의 값을 구하시오.",
        "hint": "정팔각형의 한 변의 절반, 팔각형 중심에서 꼭짓점까지의 거리, 그리고 중심각의 절반 22.5°로 직각삼각형을 만드시오. 반각 공식으로 sin 22.5°를 구한다.",
        "working": "단계 1: 외접 조건에 따라 8개 원의 중심은 가운데 원의 중심 O에서 r + 1만큼 떨어져 있다. 이웃한 두 원의 중심 사이 거리는 2이고, 인접한 두 중심이 O에서 이루는 각은 360°/8 = 45°이다.\n단계 2: 한 변을 이등분하면 한 변이 1, 빗변이 r + 1, 한 예각이 22.5°인 직각삼각형이 생긴다. 따라서 sin 22.5° = 1/(r + 1)이다.\n단계 3: 반각 공식으로 sin² 22.5° = (1 − cos 45°)/2 = (2 − √2)/4이다. 그러므로 (r + 1)² = 4/(2 − √2) = 4(2 + √2)/2 = 4 + 2√2이다.\n단계 4: 제곱하면 (r + 1)^4 = 16 + 16√2 + 8 = 24 + 16√2이다. √2는 무리수이므로 a = 24, b = 16으로 유일하게 정해지고 a + b = 40이다.\n단계 5: 검산: r + 1 ≈ 2.613이므로 r ≈ 1.613 > 0이다. 이웃하지 않은 두 원의 중심 사이 거리는 최소 2 × 2.613 × sin 45° ≈ 3.70 > 2이므로 겹치지 않는다. (4 + 2√2)² ≈ 46.63이고 24 + 16√2 ≈ 46.63으로 일치한다."
      },
      "en": {
        "prompt": "Eight circles of radius 1 are placed so that each is externally tangent to its two neighbours, and their centres are the vertices of a regular octagon. A further circle of radius r is placed at the centre of the octagon, externally tangent to all eight circles. Then (r + 1)^4 = a + b√2 for positive integers a and b. Find a + b.",
        "hint": "Form a right triangle from half a side of the octagon, the distance from the octagon's centre to a vertex, and half the central angle, 22.5°. Use the half-angle formula for sin 22.5°.",
        "working": "Step 1: By external tangency, each of the eight centres is r + 1 from the centre O of the middle circle. Adjacent outer centres are 2 apart, and two adjacent centres subtend an angle 360°/8 = 45° at O.\nStep 2: Bisecting a side gives a right triangle with a leg 1, hypotenuse r + 1 and an acute angle 22.5°. So sin 22.5° = 1/(r + 1).\nStep 3: By the half-angle formula, sin² 22.5° = (1 − cos 45°)/2 = (2 − √2)/4. Hence (r + 1)² = 4/(2 − √2) = 4(2 + √2)/2 = 4 + 2√2.\nStep 4: Squaring, (r + 1)^4 = 16 + 16√2 + 8 = 24 + 16√2. Since √2 is irrational, a = 24 and b = 16 are uniquely determined, so a + b = 40.\nStep 5: Check: r + 1 ≈ 2.613, so r ≈ 1.613 > 0. Non-adjacent outer centres are at least 2 × 2.613 × sin 45° ≈ 3.70 > 2 apart, so no extra overlaps occur. Also (4 + 2√2)² ≈ 46.63 and 24 + 16√2 ≈ 46.63, which agree."
      },
      "zh-Hans": {
        "prompt": "八个半径为 1 的圆摆放成每个圆都与相邻的两个圆外切,且它们的圆心恰为一个正八边形的顶点。在该正八边形的中心再放一个半径为 r 的圆,使其与这八个圆都外切。已知 (r + 1)^4 = a + b√2,其中 a、b 为正整数。求 a + b 的值。",
        "hint": "用正八边形边长的一半、八边形中心到顶点的距离以及中心角的一半 22.5° 构造直角三角形,再用半角公式求 sin 22.5°。",
        "working": "步骤 1:由外切条件,八个圆的圆心到中间圆的圆心 O 的距离都是 r + 1。相邻两个外圈圆心相距 2,它们对 O 所张的角为 360°/8 = 45°。\n步骤 2:作一条边的垂直平分线,得到一条直角边为 1、斜边为 r + 1、一个锐角为 22.5° 的直角三角形,所以 sin 22.5° = 1/(r + 1)。\n步骤 3:由半角公式,sin² 22.5° = (1 − cos 45°)/2 = (2 − √2)/4,因此 (r + 1)² = 4/(2 − √2) = 4(2 + √2)/2 = 4 + 2√2。\n步骤 4:平方得 (r + 1)^4 = 16 + 16√2 + 8 = 24 + 16√2。由于 √2 是无理数,a = 24、b = 16 唯一确定,故 a + b = 40。\n步骤 5:检验:r + 1 ≈ 2.613,故 r ≈ 1.613 > 0。不相邻的外圈圆心之间的距离至少为 2 × 2.613 × sin 45° ≈ 3.70 > 2,因此不会出现额外的重叠。又 (4 + 2√2)² ≈ 46.63,24 + 16√2 ≈ 46.63,两者一致。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "function",
      "polynomial",
      "casework"
    ],
    "answer": "126",
    "version": {
      "ko": {
        "prompt": "네 근(중복도 포함)이 모두 집합 {1, 2, 3, 4, 5, 6, 7}의 원소인 최고차항 계수 1의 사차다항식 P(x)를 생각한다. 부등식 P(x) ≤ 0의 해집합이 정확히 두 개의 연결된 조각으로 이루어지는 다항식 P(x)는 모두 몇 개인가? (한 점도 하나의 조각으로 센다.)",
        "hint": "이런 다항식은 근의 중복집합과 일대일로 대응한다. P(x)의 부호는 홀수 중복도의 근에서만 바뀐다. 근의 중복도 유형 4, 3+1, 2+2, 2+1+1, 1+1+1+1로 나누어 각각 해집합의 조각 수를 구하시오.",
        "working": "단계 1: 인수분해의 유일성에 의해 P(x)는 근의 중복집합과 일대일로 대응하므로 전체 개수는 C(7 + 4 − 1, 4) = C(10, 4) = 210이다. P(x)는 x가 매우 클 때와 매우 작을 때 모두 양수이고, 부호는 홀수 중복도의 근에서만 바뀌며 모든 근에서 값은 0이다.\n단계 2: 네 근이 모두 다른 경우(a < b < c < d): P ≤ 0은 [a, b] ∪ [c, d]이므로 2조각이다. 개수는 C(7, 4) = 35이다.\n단계 3: 중복도 2+1+1(이중근 t, 단순근 u < v, t는 u, v와 다름): 단순근에서만 부호가 바뀌므로 P < 0은 (u, v)이고 P ≤ 0은 [u, v]에 이중근 t를 더한 집합이다. t가 u와 v 사이이면 t는 [u, v] 안에 있어 1조각이다. t < u 또는 t > v이면 고립된 점이 생겨 2조각이다. 세 값을 고르면 t는 그중 가장 작은 값이거나 가장 큰 값이므로 2 × C(7, 3) = 70이다.\n단계 4: 중복도 2+2(P = (x − s)²(x − t)²)이면 P ≥ 0이므로 P ≤ 0은 두 점 {s, t}이고 2조각이다. 개수는 C(7, 2) = 21이다. 중복도 3+1이면 P = (x − a)³(x − b)이고 두 근에서 모두 부호가 바뀌어 P ≤ 0은 두 근 사이의 닫힌 구간 하나로 1조각이다. 중복도 4이면 해집합이 한 점이므로 1조각이다.\n단계 5: 2조각인 경우의 합은 35 + 70 + 21 = 126이다. 검산: 1조각인 경우는 2+1+1에서 t가 가운데인 C(7, 3) = 35개, 3+1이 7 × 6 = 42개, 4가 7개로 합이 84이다. 210 − 84 = 126으로 일치한다."
      },
      "en": {
        "prompt": "Consider monic quartic polynomials P(x) whose four roots, counted with multiplicity, all belong to the set {1, 2, 3, 4, 5, 6, 7}. For how many such polynomials is the solution set of P(x) ≤ 0 made up of exactly two connected pieces? (A single point counts as one piece.)",
        "hint": "Such polynomials correspond one-to-one with multisets of roots. The sign of P changes only at roots of odd multiplicity. Split by multiplicity pattern 4, 3+1, 2+2, 2+1+1, 1+1+1+1 and count the pieces in each case.",
        "working": "Step 1: By unique factorisation, P corresponds one-to-one with a multiset of four roots, so there are C(7 + 4 − 1, 4) = C(10, 4) = 210 polynomials. P is positive for very large and very small x, its sign changes only at roots of odd multiplicity, and it equals 0 at every root.\nStep 2: Four distinct roots a < b < c < d: P ≤ 0 is [a, b] ∪ [c, d], which has 2 pieces. Count: C(7, 4) = 35.\nStep 3: Pattern 2+1+1 (double root t, simple roots u < v, t different from both): the sign changes only at u and v, so P < 0 on (u, v) and P ≤ 0 is [u, v] together with the point t. If t lies between u and v, it is already inside [u, v], giving 1 piece. If t < u or t > v, the isolated point gives 2 pieces. Among the three chosen values, t must be the smallest or the largest, so the count is 2 × C(7, 3) = 70.\nStep 4: Pattern 2+2, P = (x − s)²(x − t)², has P ≥ 0, so P ≤ 0 is the two points {s, t}: 2 pieces, with count C(7, 2) = 21. Pattern 3+1, P = (x − a)³(x − b), changes sign at both roots, so P ≤ 0 is one closed interval between them: 1 piece. Pattern 4 gives a single point: 1 piece.\nStep 5: The total with exactly two pieces is 35 + 70 + 21 = 126. Check: the one-piece cases are 2+1+1 with t in the middle (C(7, 3) = 35), 3+1 (7 × 6 = 42) and 4 (7), totalling 84, and 210 − 84 = 126, which agrees."
      },
      "zh-Hans": {
        "prompt": "考虑首项系数为 1 的四次多项式 P(x),它的四个根(按重数计)都属于集合 {1, 2, 3, 4, 5, 6, 7}。有多少个这样的多项式,使得不等式 P(x) ≤ 0 的解集恰好由两个连通的部分构成?(单独一个点也算一个部分。)",
        "hint": "这类多项式与根的多重集一一对应。P(x) 的符号只在奇数重数的根处改变。按重数类型 4、3+1、2+2、2+1+1、1+1+1+1 分类,分别数出解集的部分数。",
        "working": "步骤 1:由因式分解的唯一性,P 与四个根的多重集一一对应,所以共有 C(7 + 4 − 1, 4) = C(10, 4) = 210 个多项式。当 x 很大或很小时 P 都为正,符号只在奇数重数的根处改变,且在每个根处值为 0。\n步骤 2:四个根互不相同(a < b < c < d):P ≤ 0 的解集为 [a, b] ∪ [c, d],共 2 个部分。个数为 C(7, 4) = 35。\n步骤 3:类型 2+1+1(二重根 t,单根 u < v,t 与二者都不同):符号只在 u、v 处改变,所以 P < 0 的解集为 (u, v),P ≤ 0 的解集为 [u, v] 再加上点 t。若 t 在 u 与 v 之间,t 已在 [u, v] 内,只有 1 个部分。若 t < u 或 t > v,则出现孤立点,共 2 个部分。选出三个值后,t 必须是其中最小的或最大的,因此个数为 2 × C(7, 3) = 70。\n步骤 4:类型 2+2,即 P = (x − s)²(x − t)²,此时 P ≥ 0,所以 P ≤ 0 的解集是两个点 {s, t},共 2 个部分,个数为 C(7, 2) = 21。类型 3+1,即 P = (x − a)³(x − b),在两个根处符号都改变,P ≤ 0 的解集是两根之间的一个闭区间,只有 1 个部分。类型 4 的解集为一个点,只有 1 个部分。\n步骤 5:恰有两个部分的总数为 35 + 70 + 21 = 126。检验:只有一个部分的情形为 2+1+1 且 t 居中的 C(7, 3) = 35 个、3+1 的 7 × 6 = 42 个、类型 4 的 7 个,共 84 个,而 210 − 84 = 126,两者一致。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2025 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
