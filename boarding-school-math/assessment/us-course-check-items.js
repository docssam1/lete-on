(function (root) {
  "use strict";

  // Prompts and worked solutions are ordered Korean, English, Singapore Chinese.
  function item(lesson, choices, key, prompt, solution) {
    return { lesson, choices, answer: "ABCD".indexOf(key), prompt, solution };
  }

  const banks = {
    "algebra-1": {
      "expressions-equations": [
        item(4, ["5x − 12", "5x − 4", "5x + 12", "x − 12"], "A",
          ["3(x − 4) + 2x를 간단히 하세요.", "Simplify 3(x − 4) + 2x.", "化简 3(x − 4) + 2x。"],
          ["3을 분배하면 3x − 12가 돼요. 2x를 더하면 5x − 12예요.", "Distribute 3 to get 3x − 12. Add 2x to get 5x − 12.", "用分配律得 3x − 12，再加上 2x 得 5x − 12。"]),
        item(6, ["3", "4", "5", "7"], "C",
          ["4(x − 2) = 2x + 2를 푸세요.", "Solve 4(x − 2) = 2x + 2.", "解方程 4(x − 2) = 2x + 2。"],
          ["전개하면 4x − 8 = 2x + 2예요. 양변에서 2x를 빼고 8을 더하면 2x = 10이므로 x = 5예요.", "Expand to get 4x − 8 = 2x + 2. Subtract 2x and add 8 to both sides. Then 2x = 10, so x = 5.", "展开得 4x − 8 = 2x + 2。两边减去 2x 再加上 8，得 2x = 10，所以 x = 5。"]),
        item(5, ["8 + 3x = 4", "8x + 3 = 4", "3(x + 8) = 26", "8 + 3x = 26"], "D",
          ["입장료는 8달러이고 게임 한 번에 3달러예요. 총 26달러를 냈다면 게임 횟수 x에 대한 방정식은 무엇인가요?", "Entry costs $8 plus $3 per game. Which equation gives the number of games x if the total is $26?", "入场费是8元，每玩一次收费3元。总费用为26元，哪个方程能求出游玩次数 x？"],
          ["입장료 8에 게임 비용 3x를 더하면 26이므로 8 + 3x = 26이에요.", "Add the fixed fee 8 and the game cost 3x to make the total 26.", "固定入场费 8 加上游戏费用 3x 等于总费用 26。"])
      ],
      "linear-functions": [
        item(4, ["y = 3x − 1", "y = 2x + 1", "y = 3x + 1", "y = x + 3"], "C",
          ["일차함수의 그래프가 (1, 4)와 (4, 13)을 지나요. 함수의 식은 무엇인가요?", "A line passes through (1, 4) and (4, 13). Which equation represents it?", "一条直线经过 (1, 4) 和 (4, 13)。它的方程是什么？"],
          ["기울기는 (13 − 4) ÷ (4 − 1) = 3이에요. (1, 4)를 대입하면 y절편은 1이에요.", "The slope is (13 − 4) ÷ (4 − 1) = 3. Substituting (1, 4) gives a y-intercept of 1.", "斜率为 (13 − 4) ÷ (4 − 1) = 3。代入 (1, 4)，得 y 截距为 1。"]),
        item(1, ["−8", "−12", "2", "12"], "B",
          ["f(x) = 4x − 2일 때 f(−2.5)를 구하세요.", "If f(x) = 4x − 2, find f(−2.5).", "若 f(x) = 4x − 2，求 f(−2.5)。"],
          ["x에 −2.5를 넣으면 4 × (−2.5) − 2 = −10 − 2 = −12예요.", "Substitute −2.5 for x to get 4 × (−2.5) − 2 = −10 − 2 = −12.", "把 −2.5 代入 x，得 4 × (−2.5) − 2 = −10 − 2 = −12。"]),
        item(5, ["6", "8", "10", "12"], "C",
          ["두 요금이 각각 12 + 2x달러와 2 + 3x달러예요. 두 금액이 같아지는 x는 얼마인가요?", "Two plans cost $(12 + 2x) and $(2 + 3x). At what x are the costs equal?", "两种方案的费用分别为 (12 + 2x) 元和 (2 + 3x) 元。x 等于多少时，费用相同？"],
          ["12 + 2x = 2 + 3x에서 양변의 2와 2x를 빼면 x = 10이에요.", "Set 12 + 2x = 2 + 3x. Subtract 2 and 2x from both sides to get x = 10.", "列出 12 + 2x = 2 + 3x。两边减去 2 和 2x，得 x = 10。"])
      ],
      "systems-inequalities": [
        item(2, ["(−1, 3)", "(1, 1)", "(2, 0)", "(3, 1)"], "D",
          ["y = 2x − 5와 x + y = 4의 공통 해를 구하세요.", "Find the solution common to y = 2x − 5 and x + y = 4.", "求 y = 2x − 5 与 x + y = 4 的公共解。"],
          ["두 번째 식에 첫 번째 식을 대입하면 3x − 5 = 4예요. x = 3이고 y = 1이에요.", "Substitute into the second equation to get 3x − 5 = 4. Then x = 3 and y = 1.", "把第一式代入第二式，得 3x − 5 = 4，所以 x = 3，y = 1。"]),
        item(5, ["x < 3", "x ≤ 3", "x > 3", "x ≥ 3"], "D",
          ["7 − 2x ≤ 1의 해는 무엇인가요?", "What is the solution to 7 − 2x ≤ 1?", "求解不等式 7 − 2x ≤ 1。"],
          ["7을 빼면 −2x ≤ −6이에요. 음수 −2로 나누면 방향이 바뀌어 x ≥ 3이에요.", "Subtract 7 to get −2x ≤ −6. Divide by −2 and reverse the inequality to get x ≥ 3.", "两边减去 7 得 −2x ≤ −6。两边除以 −2，不等号反向，得 x ≥ 3。"]),
        item(6, ["(3, 3)", "(1, 4)", "(5, 2)", "(0, 5)"], "A",
          ["x + y ≤ 6과 y ≤ x + 1을 모두 만족하는 점은 무엇인가요?", "Which point satisfies both x + y ≤ 6 and y ≤ x + 1?", "哪个点同时满足 x + y ≤ 6 和 y ≤ x + 1？"],
          ["(3, 3)에서는 3 + 3 = 6이고 3 ≤ 4예요. (5, 2)는 첫째 조건을, (1, 4)와 (0, 5)는 둘째 조건을 만족하지 않아요.", "At (3, 3), 3 + 3 = 6 and 3 ≤ 4.", "在 (3, 3) 处，3 + 3 = 6，且 3 ≤ 4。"])
      ],
      "exponents-polynomials": [
        item(1, ["8x⁶", "6x⁵", "8x⁵", "8x³"], "A",
          ["(2x²)³을 간단히 하세요.", "Simplify (2x²)³.", "化简 (2x²)³。"],
          ["2³ = 8이고 (x²)³ = x⁶이므로 8x⁶이에요.", "Cube the coefficient and multiply the exponents. This gives 8x⁶.", "系数的三次方为 8，幂的指数相乘得 x⁶，因此结果是 8x⁶。"]),
        item(3, ["x² + 3x − 10", "x² − 3x − 10", "x² + 7x − 10", "x² + 3x + 10"], "A",
          ["(x + 5)(x − 2)를 전개하세요.", "Expand (x + 5)(x − 2).", "展开 (x + 5)(x − 2)。"],
          ["네 곱은 x², −2x, 5x, −10이에요. 동류항을 합하면 x² + 3x − 10이에요.", "The products are x², −2x, 5x and −10. Combine the middle terms to get x² + 3x − 10.", "四个乘积是 x²、−2x、5x、−10。合并中间的同类项，得 x² + 3x − 10。"]),
        item(6, ["80 + 1.25t", "80 + 20t", "80(0.25)ᵗ", "80(1.25)ᵗ"], "D",
          ["처음 80마리인 곤충이 매주 그 직전 수의 25%만큼 늘어요. t주 후의 수를 나타낸 식은 무엇인가요?", "A colony starts with 80 insects and grows by 25% of the previous population each week. Which expression gives its population after t weeks?", "昆虫群起初有80只，每周比前一周增加25%。哪个式子表示 t 周后的数量？"],
          ["매주 남아 있는 전체 수에 1 + 0.25 = 1.25를 곱해요. t번 곱하면 80(1.25)ᵗ예요.", "The population is multiplied by 1 + 0.25 = 1.25 each week. After t weeks it is 80(1.25)ᵗ.", "每周的数量是前一周的 1 + 0.25 = 1.25 倍，t 周后为 80(1.25)ᵗ。"])
      ],
      "quadratic-models": [
        item(3, ["{2, 7}", "{−7, 2}", "{−2, 7}", "{−7, −2}"], "B",
          ["x² + 5x − 14 = 0의 해를 모두 고르세요.", "Find both roots of x² + 5x − 14 = 0.", "求 x² + 5x − 14 = 0 的两个根。"],
          ["합이 5이고 곱이 −14인 두 수는 7과 −2예요. (x + 7)(x − 2) = 0이므로 해는 −7과 2예요.", "The numbers 7 and −2 add to 5 and multiply to −14. Thus (x + 7)(x − 2) = 0, giving −7 and 2.", "7 和 −2 的和是 5，积是 −14。因式分解得 (x + 7)(x − 2) = 0，解为 −7 和 2。"]),
        item(6, ["−3", "0", "3", "9"], "D",
          ["h(t) = −(t − 3)² + 9로 나타낸 높이의 최댓값은 얼마인가요?", "What is the maximum height modelled by h(t) = −(t − 3)² + 9?", "若高度为 h(t) = −(t − 3)² + 9，最大高度是多少？"],
          ["(t − 3)² ≥ 0이므로 높이는 9를 넘지 않아요. t = 3일 때 높이는 9예요.", "Since (t − 3)² ≥ 0, the height cannot exceed 9. At t = 3 it equals 9.", "因为 (t − 3)² ≥ 0，高度不超过 9。当 t = 3 时，高度等于 9。"]),
        item(5, ["x = −1", "x = 1", "x = 2", "x = 3"], "C",
          ["이차함수의 그래프가 x축과 x = −1과 x = 5에서 만나요. 대칭축은 무엇인가요?", "A parabola crosses the x-axis at x = −1 and x = 5. What is its axis of symmetry?", "抛物线与 x 轴交于 x = −1 和 x = 5。它的对称轴是什么？"],
          ["대칭축은 두 영점의 가운데를 지나요. (−1 + 5) ÷ 2 = 2이므로 x = 2예요.", "The axis lies halfway between the two zeros. The midpoint is (−1 + 5) ÷ 2 = 2.", "对称轴经过两个零点的中点，(−1 + 5) ÷ 2 = 2，所以是 x = 2。"])
      ]
    },
    geometry: {
      "transformations-congruence": [
        item(1, ["(−2, 3)", "(−2, −3)", "(3, 2)", "(2, −3)"], "A",
          ["(3, 2)를 원점 중심으로 반시계 방향으로 90° 회전하면 어디로 이동하나요?", "Where does (3, 2) move after a 90° anticlockwise rotation about the origin?", "点 (3, 2) 绕原点逆时针旋转90°后，坐标是什么？"],
          ["90° 반시계 회전에서 (x, y)는 (−y, x)로 옮겨요. 따라서 (−2, 3)이에요.", "A quarter turn anticlockwise sends (x, y) to (−y, x). The image is (−2, 3).", "逆时针旋转90°把 (x, y) 变为 (−y, x)，所以像的坐标是 (−2, 3)。"]),
        item(2, ["(1, −4)", "(−1, 4)", "(−4, −1)", "(1, 4)"], "B",
          ["점 (4, 1)을 x축에 대하여 대칭이동한 뒤 직선 y = x에 대하여 대칭이동했어요. 최종 좌표는 무엇인가요?", "Reflect (4, 1) in the x-axis, then in the line y = x. What are the final coordinates?", "点 (4, 1) 先关于 x 轴反射，再关于直线 y = x 反射。最终坐标是什么？"],
          ["x축에 대하여 대칭이동하면 (4, −1)이에요. y = x에 대하여 대칭이동하면 좌표를 바꾸어 (−1, 4)가 돼요.", "Reflection in the x-axis gives (4, −1). Reflection in y = x swaps coordinates, giving (−1, 4).", "关于 x 轴反射后得到 (4, −1)。再关于直线 y = x 反射，交换坐标，得到 (−1, 4)。"]),
        item(3, ["SSS", "ASA", "SAS", "AA"], "C",
          ["두 삼각형에서 대응하는 두 변과 그 사이 각이 각각 같아요. 어떤 조건으로 두 삼각형이 합동임을 알 수 있나요?", "Two triangles have two pairs of equal corresponding sides and equal included angles. Which criterion proves congruence?", "两个三角形的两组对应边分别相等，且这两边的夹角相等。用哪个条件可证明全等？"],
          ["서로 같은 두 변과 끼인각으로 합동을 보이는 조건은 SAS예요.", "The criterion using two sides and their included angle is SAS.", "用两边及其夹角证明全等的条件是 SAS。"])
      ],
      "similarity-right-triangles": [
        item(1, ["8", "9", "12", "18"], "C",
          ["서로 닮은 두 삼각형에서 대응하는 변이 6과 9예요. 작은 삼각형의 다른 변이 8일 때 큰 삼각형의 대응하는 변은 얼마인가요?", "A side of length 6 in a small triangle corresponds to length 9 in a similar large triangle. What does a small side of length 8 correspond to?", "两个相似三角形的一组对应边长分别为 6 和 9。小三角形的另一条边长为 8，大三角形的对应边长是多少？"],
          ["작은 삼각형에서 큰 삼각형으로의 확대 비율은 9/6 = 3/2예요. 따라서 8 × 3/2 = 12예요.", "The scale factor is 9/6 = 3/2. Multiply 8 by 3/2 to get 12.", "由小到大的放大倍数为 9/6 = 3/2，因此对应边长是 8 × 3/2 = 12。"]),
        item(2, ["AA", "SSS", "SAS", "ASA"], "A",
          ["서로 다른 두 삼각형에서 각각 두 각의 크기가 42°와 63°예요. 어떤 닮음 조건을 적용할 수 있나요?", "Each of two triangles has angles of 42° and 63°. Which similarity criterion follows from this information?", "两个三角形各有一个42°角和一个63°角。可以直接应用哪个相似判定条件？"],
          ["두 쌍의 대응각이 같으므로 AA 닮음 조건을 적용해요.", "Two pairs of corresponding angles are equal, so AA establishes similarity.", "两组对应角分别相等，所以根据 AA 判定两个三角形相似。"]),
        item(3, ["5 m", "6 m", "8 m", "12 m"], "B",
          ["10 m 길이 사다리가 수평인 땅과 θ의 각을 이뤄요. sin θ = 3/5일 때 사다리 꼭대기의 높이는 얼마인가요?", "A 10 m ladder makes angle θ with level ground. If sin θ = 3/5, how high is the top of the ladder?", "一把10 m长的梯子与水平地面成 θ 角。若 sin θ = 3/5，梯子顶端离地面多高？"],
          ["높이는 θ의 맞은편 변이므로 높이 ÷ 10 = 3/5예요. 높이는 6 m예요.", "The height is opposite θ, so height divided by 10 is 3/5. The height is 6 m.", "高度是 θ 的对边，所以高度除以 10 等于 3/5。高度为 6 m。"])
      ],
      circles: [
        item(1, ["34°", "58°", "68°", "136°"], "C",
          ["같은 호를 보는 원주각이 34°예요. 그 호에 대한 중심각은 몇 도인가요?", "An inscribed angle subtending an arc is 34°. What is the central angle subtending that arc?", "同一段弧所对的圆周角为34°。这段弧所对的圆心角是多少？"],
          ["같은 호에 대한 중심각은 원주각의 두 배이므로 2 × 34° = 68°예요.", "The central angle is twice the inscribed angle on the same arc, so it is 68°.", "同弧所对的圆心角是圆周角的两倍，所以是 68°。"]),
        item(2, ["72°", "98°", "104°", "108°"], "D",
          ["원에 내접한 사각형에서 한 내각이 72°예요. 그 맞은편 내각은 몇 도인가요?", "One interior angle of a cyclic quadrilateral is 72°. What is the opposite angle?", "圆内接四边形的一个内角为72°，它的对角是多少？"],
          ["내접 사각형의 두 맞은편 각의 합은 180°예요. 따라서 180° − 72° = 108°예요.", "Opposite angles of a cyclic quadrilateral sum to 180°. Therefore the opposite angle is 108°.", "圆内接四边形的对角互补，所以对角为 180° − 72° = 108°。"]),
        item(3, ["2π cm²", "3π cm²", "6π cm²", "12π cm²"], "C",
          ["반지름 6 cm, 중심각 60°인 부채꼴의 넓이는 얼마인가요?", "Find the area of a sector with radius 6 cm and a central angle of 60°.", "求半径为6 cm、圆心角为60°的扇形面积。"],
          ["원 전체 넓이 36π cm²의 60/360 = 1/6이므로 6π cm²예요.", "The sector is 60/360 = 1/6 of the circle, whose area is 36π cm². This gives 6π cm².", "扇形占整个圆的 60/360 = 1/6。圆的面积为 36π cm²，故扇形面积为 6π cm²。"])
      ],
      "coordinate-geometry": [
        item(1, ["(2, 1)", "(2, 3)", "(4, 1)", "(4, 2)"], "A",
          ["A(−2, 4), B(6, −2)의 중점 좌표는 무엇인가요?", "Find the midpoint of A(−2, 4) and B(6, −2).", "求 A(−2, 4) 和 B(6, −2) 的中点坐标。"],
          ["x좌표의 평균은 (−2 + 6) ÷ 2 = 2이고 y좌표의 평균은 (4 − 2) ÷ 2 = 1이에요.", "The average x-coordinate is (−2 + 6) ÷ 2 = 2 and the average y-coordinate is (4 − 2) ÷ 2 = 1.", "横坐标平均值是 (−2 + 6) ÷ 2 = 2，纵坐标平均值是 (4 − 2) ÷ 2 = 1。"]),
        item(2, ["(x + 2)² + (y − 1)² = 9", "(x − 2)² + (y + 1)² = 9", "(x − 2)² + (y + 1)² = 3", "(x + 2)² + (y − 1)² = 3"], "B",
          ["중심이 (2, −1)이고 반지름이 3인 원의 방정식은 무엇인가요?", "Which equation describes the circle with centre (2, −1) and radius 3?", "圆心为 (2, −1)、半径为3的圆，其方程是什么？"],
          ["중심에서 원 위 점까지의 거리 제곱은 (x − 2)² + (y + 1)²이고 반지름 제곱은 9예요.", "The squared distance from (2, −1) to (x, y) is (x − 2)² + (y + 1)². Set it equal to 3² = 9.", "点 (x, y) 到圆心 (2, −1) 的距离平方为 (x − 2)² + (y + 1)²，等于半径平方 3² = 9。"]),
        item(1, ["−2", "−1/2", "1/2", "2"], "A",
          ["A(−2, 1), B(2, 3)를 지나는 직선에 수직인 직선의 기울기는 얼마인가요?", "What is the slope of a line perpendicular to the line through A(−2, 1) and B(2, 3)?", "与经过 A(−2, 1) 和 B(2, 3) 的直线垂直的直线，其斜率是多少？"],
          ["AB의 기울기는 (3 − 1) ÷ (2 − (−2)) = 1/2예요. 수직인 직선의 기울기는 −2예요.", "The slope of AB is (3 − 1) ÷ (2 − (−2)) = 1/2. The perpendicular slope is its negative reciprocal, −2.", "AB 的斜率为 (3 − 1) ÷ (2 − (−2)) = 1/2。垂线的斜率是它的负倒数 −2。"])
      ],
      "measurement-modeling": [
        item(1, ["36 cm²", "42 cm²", "48 cm²", "60 cm²"], "B",
          ["10 cm × 6 cm인 직사각형의 모서리에서 6 cm × 3 cm인 직사각형을 잘라 냈어요. 남은 넓이는 얼마인가요?", "A 6 cm by 3 cm rectangle is cut from the corner of a 10 cm by 6 cm rectangle. What area remains?", "从一块10 cm乘6 cm的长方形一角切去一块6 cm乘3 cm的长方形。剩下的面积是多少？"],
          ["원래 넓이는 60 cm²이고 잘라 낸 넓이는 18 cm²예요. 60 − 18 = 42예요.", "The full area is 60 cm² and the removed area is 18 cm². Subtract to get 42 cm².", "原面积为 60 cm²，切去 18 cm²，所以剩下 42 cm²。"]),
        item(2, ["20π cm³", "32π cm³", "40π cm³", "80π cm³"], "D",
          ["반지름 4 cm, 높이 5 cm인 원기둥의 부피를 구하세요.", "Find the volume of a cylinder with radius 4 cm and height 5 cm.", "求半径为4 cm、高为5 cm的圆柱体积。"],
          ["밑면 넓이는 16π cm²예요. 높이 5 cm를 곱하면 80π cm³예요.", "The base has area 16π cm². Multiply by height 5 cm to get 80π cm³.", "底面积为 16π cm²，乘以高 5 cm，得体积 80π cm³。"]),
        item(2, ["48 cm²", "72 cm²", "80 cm²", "112 cm²"], "C",
          ["가로 8 cm, 세로 4 cm, 높이 2 cm인 윗면이 없는 상자를 만들어요. 필요한 판의 넓이는 얼마인가요?", "An open-top box is 8 cm long, 4 cm wide and 2 cm high. What total area of material forms the base and walls?", "做一个长8 cm、宽4 cm、高2 cm的无盖盒子。底面和四个侧面所需材料的总面积是多少？"],
          ["바닥이 32 cm², 긴 옆면 두 개가 32 cm², 짧은 옆면 두 개가 16 cm²예요. 모두 80 cm²예요.", "The base uses 32 cm², the two long walls use 32 cm², and the two short walls use 16 cm². The total is 80 cm².", "底面为 32 cm²，两块长侧面共 32 cm²，两块短侧面共 16 cm²，总计 80 cm²。"])
      ]
    },
    "algebra-2": {
      "polynomial-structure": [
        item(1, ["3", "4", "5", "7"], "C",
          ["4x³y² − 6xy³ + 9의 차수를 구하세요.", "Find the degree of 4x³y² − 6xy³ + 9.", "求 4x³y² − 6xy³ + 9 的次数。"],
          ["각 항의 차수는 변수의 지수의 합이에요. 두 문자항은 각각 5차, 4차이고 상수항은 0차이므로 다항식의 차수는 5예요.", "Add the variable exponents in each term. The degrees are 5, 4 and 0. The polynomial has degree 5.", "一项的次数是该项中各字母的指数之和。三项的次数分别为 5、4 和 0，所以多项式的次数为 5。"]),
        item(2, ["3x³ + 5x² − 5x + 2", "3x³ − 5x² + 11x + 2", "3x³ + x² + 11x − 2", "3x³ + 5x² + x + 2"], "A",
          ["(3x³ + 2x² − 4x + 5) − (−3x² + x + 3)을 간단히 하세요.", "Simplify (3x³ + 2x² − 4x + 5) − (−3x² + x + 3).", "化简 (3x³ + 2x² − 4x + 5) − (−3x² + x + 3)。"],
          ["빼는 식의 모든 항의 부호를 바꿔 더해요. x²항은 2x² + 3x², x항은 −4x − x, 상수항은 5 − 3이에요.", "Reverse every sign in the second polynomial and add like terms. The x² terms give 5x², the x terms give −5x, and the constant is 2.", "把第二个多项式各项的符号都改变，再合并同类项。二次项为 5x²，一次项为 −5x，常数项为 2。"]),
        item(2, ["3x² + 10x − 8", "3x² + 2x − 8", "3x² − 2x + 8", "3x² − 2x − 8"], "D",
          ["(3x + 4)(x − 2)를 전개하세요.", "Expand (3x + 4)(x − 2).", "展开 (3x + 4)(x − 2)。"],
          ["각 항을 곱하면 3x² − 6x + 4x − 8이에요. 동류항을 합하면 3x² − 2x − 8이에요.", "Multiply each term in the first factor by each term in the second. Then combine −6x and 4x to get 3x² − 2x − 8.", "把第一个因式的每一项分别乘以第二个因式的每一项，再合并 −6x 与 4x，得 3x² − 2x − 8。"]),
        item(3, ["(2x − 1)(3x + 5)", "(2x + 1)(3x − 5)", "(2x − 5)(3x + 1)", "(x + 1)(6x − 5)"], "B",
          ["6x² − 7x − 5를 인수분해하세요.", "Factorise 6x² − 7x − 5.", "分解因式 6x² − 7x − 5。"],
          ["−7x를 −10x + 3x로 나누면 2x(3x − 5) + (3x − 5)예요. 공통인수를 묶으면 (2x + 1)(3x − 5)예요.", "Split −7x into −10x + 3x and group to get 2x(3x − 5) + (3x − 5). Factor out 3x − 5.", "把 −7x 拆成 −10x + 3x，分组得 2x(3x − 5) + (3x − 5)，再提取公因式 3x − 5。"]),
        item(3, ["6x(2x² − 3x + 1)", "6x(x² − 3x + 1)", "3x(4x² − 3x + 2)", "6x²(2x² − 3x + 1)"], "A",
          ["12x³ − 18x² + 6x에서 각 항의 최대공통인수를 묶어 나타내세요.", "Factor out the greatest common monomial from 12x³ − 18x² + 6x.", "从 12x³ − 18x² + 6x 中提取各项的最大公因式。"],
          ["계수의 최대공약수는 6이고 x의 가장 작은 지수는 1이에요. 각 항을 6x로 나누면 2x², −3x, 1이에요.", "The greatest common factor of the coefficients is 6 and the lowest power of x is x¹. Dividing by 6x gives 2x², −3x and 1.", "各项系数的最大公因数为 6，x 的最低指数为 1。各项除以 6x，得 2x²、−3x 和 1。"]),
        item(2, ["6x² + 6x − 4", "x² + 6x + 9", "6x + 5", "6x − 7"], "C",
          ["한 변의 길이가 x + 3인 정사각형에서 한 변의 길이가 x인 정사각형과 그 정사각형과 겹치지 않는 넓이 4인 부분을 잘라 냈어요. 남은 넓이를 나타낸 식은 무엇인가요?", "From a square of side x + 3, a square of side x and a separate piece of area 4 are removed. What is the remaining area?", "从边长为 x + 3 的正方形中剪去边长为 x 的正方形和另一块与它不重叠、面积为 4 的部分。剩余面积是多少？"],
          ["남은 넓이는 (x + 3)² − x² − 4예요. 제곱을 전개하면 x²이 없어지고 6x + 9 − 4 = 6x + 5가 남아요.", "The remaining area is (x + 3)² − x² − 4. Expanding the square gives 6x + 9 − 4 = 6x + 5.", "剩余面积为 (x + 3)² − x² − 4。展开平方，x² 项相消，得 6x + 9 − 4 = 6x + 5。"]),
        item(2, ["8", "−8", "−14", "14"], "D",
          ["P(x) = 2x³ − 5x + 8이에요. P(x) + P(−x) − 2를 간단히 하세요.", "Let P(x) = 2x³ − 5x + 8. Simplify P(x) + P(−x) − 2.", "设 P(x) = 2x³ − 5x + 8。化简 P(x) + P(−x) − 2。"],
          ["P(−x) = −2x³ + 5x + 8이에요. 두 식을 더하면 홀수 차수의 항이 없어져요. 상수항만 남아 8 + 8 − 2 = 14예요.", "P(−x) = −2x³ + 5x + 8. Adding cancels the odd-degree terms, leaving 8 + 8 − 2 = 14.", "P(−x) = −2x³ + 5x + 8。相加时奇数次项抵消，剩下 8 + 8 − 2 = 14。"]),
        item(2, ["−3", "3", "6", "−6"], "B",
          ["x² + kx − 28 = (x − 4)(x + 7)이 모든 x에 대해 성립해요. k의 값을 구하세요.", "For every x, x² + kx − 28 = (x − 4)(x + 7). Find k.", "对所有 x，恒有 x² + kx − 28 = (x − 4)(x + 7)。求 k。"],
          ["오른쪽의 x항은 7x − 4x = 3x예요. 양쪽의 x항의 계수를 비교하면 k = 3이에요.", "The x terms on the right combine to 7x − 4x = 3x. Comparing x coefficients gives k = 3.", "右边的一次项为 7x − 4x = 3x。比较两边 x 项的系数，得 k = 3。"])
      ],
      "quadratic-functions": [
        item(1, ["(−3, −5)", "(3, 5)", "(3, −5)", "(−3, 5)"], "C",
          ["y = 2(x − 3)² − 5의 그래프의 꼭짓점을 구하세요.", "Find the vertex of y = 2(x − 3)² − 5.", "求 y = 2(x − 3)² − 5 的图像的顶点。"],
          ["x = 3에서 제곱항이 0이에요. 이때 y = −5이고, 그 밖의 x에서는 y가 더 크므로 꼭짓점은 (3, −5)예요.", "The square vanishes at x = 3. There y = −5 and at every other x the value is larger, so the vertex is (3, −5).", "当 x = 3 时，平方项为 0，y = −5。其他 x 对应的 y 都更大，所以顶点为 (3, −5)。"]),
        item(2, ["{−1, 5}", "{1, 5}", "{−5, −1}", "{−5, 1}"], "D",
          ["(x + 2)² = 9의 해를 모두 구하세요.", "Find all solutions to (x + 2)² = 9.", "求 (x + 2)² = 9 的所有解。"],
          ["x + 2는 3 또는 −3이에요. 각각에서 2를 빼면 x = 1 또는 x = −5예요.", "The square is 9 when x + 2 equals 3 or −3. Subtracting 2 gives x = 1 or x = −5.", "x + 2 等于 3 或 −3。分别减去 2，得 x = 1 或 x = −5。"]),
        item(1, ["(x + 4)² − 6", "(x + 4)² + 6", "(x + 8)² − 6", "(x − 4)² − 6"], "A",
          ["x² + 8x + 10을 a(x − h)² + k 꼴로 나타내세요.", "Write x² + 8x + 10 in the form a(x − h)² + k.", "把 x² + 8x + 10 写成 a(x − h)² + k 的形式。"],
          ["8의 절반인 4를 이용해 (x + 4)² = x² + 8x + 16을 만들어요. 상수항을 10으로 맞추려면 6을 빼야 해요.", "Use half of 8 to form (x + 4)² = x² + 8x + 16. Subtract 6 to restore the constant 10.", "取 8 的一半得到 4，配成 (x + 4)² = x² + 8x + 16。要使常数项为 10，需要减去 6。"]),
        item(1, ["−1", "2", "3", "4"], "B",
          ["y = (x + 1)(x − 5)의 그래프의 대칭축이 x = k일 때, k를 구하세요.", "The axis of symmetry of y = (x + 1)(x − 5) is x = k. Find k.", "y = (x + 1)(x − 5) 的图像的对称轴为 x = k。求 k。"],
          ["두 영점은 −1과 5예요. 대칭축은 두 영점의 중간을 지나므로 k = (−1 + 5)/2 = 2예요.", "The zeros are −1 and 5. The axis is halfway between them, so k = (−1 + 5)/2 = 2.", "两个零点为 −1 和 5。对称轴经过两者的中点，所以 k = (−1 + 5)/2 = 2。"]),
        item(2, ["0", "1", "2", "3"], "A",
          ["3x² − 4x + 2 = 0의 서로 다른 실수 해는 몇 개인가요?", "How many distinct real solutions does 3x² − 4x + 2 = 0 have?", "3x² − 4x + 2 = 0 有几个不同的实数解？"],
          ["판별식은 (−4)² − 4 × 3 × 2 = −8이에요. 판별식이 음수이므로 실수 해가 없어요.", "The discriminant is (−4)² − 4 × 3 × 2 = −8. A negative discriminant gives no real solutions.", "判别式为 (−4)² − 4 × 3 × 2 = −8。判别式小于零，方程没有实数解。"]),
        item(2, ["(−3 + √5)/2", "−3 + √5", "(3 + √5)/2", "(−3 + √13)/2"], "C",
          ["x² − 3x + 1 = 0의 두 해 중 큰 해를 구하세요.", "Find the larger root of x² − 3x + 1 = 0.", "求 x² − 3x + 1 = 0 的较大的根。"],
          ["판별식은 9 − 4 = 5예요. 근의 공식에서 분자는 3 ± √5이고 분모는 2예요. 큰 해는 (3 + √5)/2예요.", "The discriminant is 9 − 4 = 5. The quadratic formula gives (3 ± √5)/2, so the larger root is (3 + √5)/2.", "判别式为 9 − 4 = 5。由求根公式，两根为 (3 ± √5)/2，较大的根为 (3 + √5)/2。"]),
        item(3, ["2", "3", "6", "9"], "D",
          ["가로와 세로의 합이 6 m인 직사각형에서 넓이의 최댓값은 몇 m²인가요?", "The length and width of a rectangle add to 6 m. What is the greatest possible area in m²?", "一个长方形的长与宽之和为 6 米。它的面积最大是多少平方米？"],
          ["가로를 x라 하면 넓이는 x(6 − x) = −(x − 3)² + 9예요. x = 3에서 제곱항이 0이므로 최댓값은 9 m²예요.", "Let one side be x. The area is x(6 − x) = −(x − 3)² + 9. At x = 3 the square vanishes and the area is at its maximum, 9 m².", "设一边长为 x。面积为 x(6 − x) = −(x − 3)² + 9。当 x = 3 时平方项为 0，面积最大，为 9 平方米。"]),
        item(1, ["−3", "3", "5", "9"], "B",
          ["포물선 y = a(x − 1)(x − 5)가 점 (0, 15)를 지날 때 a를 구하세요.", "The parabola y = a(x − 1)(x − 5) passes through (0, 15). Find a.", "抛物线 y = a(x − 1)(x − 5) 经过点 (0, 15)。求 a。"],
          ["x = 0, y = 15를 대입하면 15 = a(−1)(−5) = 5a예요. 따라서 a = 3이에요.", "Substitute x = 0 and y = 15 to get 15 = a(−1)(−5) = 5a. Hence a = 3.", "代入 x = 0、y = 15，得 15 = a(−1)(−5) = 5a，所以 a = 3。"])
      ],
      "rational-expressions": [
        item(1, ["x ≠ 3", "x ≠ −3", "x ≠ 0", "x ≠ 3, −3"], "A",
          ["유리식 (x² − 9)/(x − 3)의 정의역에서 성립해야 하는 조건은 무엇인가요?", "Which restriction applies to the domain of (x² − 9)/(x − 3)?", "有理式 (x² − 9)/(x − 3) 的定义域应满足哪个条件？"],
          ["원래 분모가 0이 되는 x = 3을 제외해요. 약분하면 x + 3이 되지만, 원래 식에는 여전히 3을 넣을 수 없어요.", "Exclude x = 3 because the original denominator is zero there. Cancelling gives x + 3, but the original expression is still undefined at 3.", "原式的分母在 x = 3 时为 0，因此要排除 3。约分后虽为 x + 3，原式在 x = 3 时仍无意义。"]),
        item(2, ["(x + 2)/(x − 2)", "x/(x + 2)", "1", "2"], "C",
          ["x ≠ 0, 2, −2일 때 (x² − 4)/x × x/(x² − 4)를 간단히 하세요.", "For x ≠ 0, 2, −2, simplify (x² − 4)/x × x/(x² − 4).", "当 x ≠ 0、2、−2 时，化简 (x² − 4)/x × x/(x² − 4)。"],
          ["주어진 조건에서는 x와 x² − 4가 모두 0이 아니에요. 분자와 분모의 같은 인수를 약분하면 1이에요.", "With these restrictions both x and x² − 4 are non-zero. Cancel the common factors from the numerator and denominator to get 1.", "在给定条件下，x 和 x² − 4 都不为 0。约去分子、分母的公因式，得 1。"]),
        item(2, ["3/(x − 1)", "(2x − 1)/(x(x − 1))", "(3x − 2)/(x(x − 1))", "3/(2x − 1)"], "C",
          ["x ≠ 0, 1일 때 2/x + 1/(x − 1)을 하나의 분수로 나타내세요.", "For x ≠ 0, 1, express 2/x + 1/(x − 1) as a single fraction.", "当 x ≠ 0、1 时，把 2/x + 1/(x − 1) 写成一个分式。"],
          ["공통분모를 x(x − 1)로 두면 분자는 2(x − 1) + x = 3x − 2예요.", "Use the common denominator x(x − 1). The numerator becomes 2(x − 1) + x = 3x − 2.", "取公分母 x(x − 1)，通分后分子为 2(x − 1) + x = 3x − 2。"]),
        item(3, ["{−2, 2}", "{−2}", "{2}", "∅"], "D",
          ["(x² − 4)/(x − 2) = 4의 실수 해의 집합을 구하세요.", "Find the set of real solutions to (x² − 4)/(x − 2) = 4.", "求 (x² − 4)/(x − 2) = 4 的实数解集。"],
          ["x ≠ 2에서 식을 약분하면 x + 2 = 4예요. 이 식에서 얻은 x = 2는 원래 분모를 0으로 만들므로 해가 없어요.", "For x ≠ 2, cancelling gives x + 2 = 4. The candidate x = 2 makes the original denominator zero, so the solution set is empty.", "当 x ≠ 2 时，约分得 x + 2 = 4。所得 x = 2 使原式的分母为 0，应排除，所以解集为空集。"]),
        item(4, ["x − 2", "x + 2", "x + 1", "x + 3"], "B",
          ["x ≠ 1에서 (x² + x + 1)/(x − 1) = Q(x) + 3/(x − 1)이에요. 다항식 Q(x)를 구하세요.", "For x ≠ 1, (x² + x + 1)/(x − 1) = Q(x) + 3/(x − 1). Find the polynomial Q(x).", "当 x ≠ 1 时，(x² + x + 1)/(x − 1) = Q(x) + 3/(x − 1)。求多项式 Q(x)。"],
          ["나머지 3을 빼면 x² + x − 2 = (x − 1)(x + 2)예요. 따라서 몫 Q(x)는 x + 2예요.", "Subtract the remainder 3 from the numerator to get x² + x − 2 = (x − 1)(x + 2). The quotient is x + 2.", "分子减去余数 3，得 x² + x − 2 = (x − 1)(x + 2)，所以商 Q(x) 为 x + 2。"]),
        item(5, ["x = −1", "y = 1", "y = −1", "x = 1"], "D",
          ["y = 5/(x − 1) + 2의 그래프의 수직점근선을 구하세요.", "Find the vertical asymptote of y = 5/(x − 1) + 2.", "求 y = 5/(x − 1) + 2 的图像的垂直渐近线。"],
          ["x가 1에 다가가면 분모는 0에 가까워지고 5/(x − 1)의 절댓값은 한없이 커져요. 수직점근선은 x = 1이에요.", "As x approaches 1, the denominator approaches zero and the magnitude of 5/(x − 1) grows without bound. The vertical asymptote is x = 1.", "当 x 趋近 1 时，分母趋近 0，5/(x − 1) 的绝对值无限增大，所以垂直渐近线为 x = 1。"]),
        item(5, ["y = 3", "y = −3", "y = 2", "y = 0"], "A",
          ["y = (3x + 2)/(x − 4)의 그래프의 수평점근선을 구하세요.", "Find the horizontal asymptote of y = (3x + 2)/(x − 4).", "求 y = (3x + 2)/(x − 4) 的图像的水平渐近线。"],
          ["식을 y = 3 + 14/(x − 4)로 쓰면, x의 절댓값이 커질수록 분수항은 0에 가까워져요. 따라서 수평점근선은 y = 3이에요.", "Rewrite as y = 3 + 14/(x − 4). As the magnitude of x grows, the fraction approaches zero. The horizontal asymptote is y = 3.", "改写为 y = 3 + 14/(x − 4)。当 x 的绝对值越来越大时，分式项趋近 0，所以水平渐近线为 y = 3。"]),
        item(3, ["2", "4", "6", "8"], "B",
          ["1/x + 1/(x + 4) = 3/8을 만족하는 양의 x를 구하세요.", "Find the positive x satisfying 1/x + 1/(x + 4) = 3/8.", "求满足 1/x + 1/(x + 4) = 3/8 的正数 x。"],
          ["양변에 8x(x + 4)를 곱하고 정리하면 3x² − 4x − 32 = (x − 4)(3x + 8) = 0이에요. 두 후보 중 양수는 4이고, 원래 식에 넣으면 1/4 + 1/8 = 3/8이에요.", "Multiply by 8x(x + 4) and simplify to (x − 4)(3x + 8) = 0. The positive candidate is 4, and it gives 1/4 + 1/8 = 3/8 in the original equation.", "两边乘以 8x(x + 4)，整理得 (x − 4)(3x + 8) = 0。两个候选值中只有 4 是正数。代回原式，得 1/4 + 1/8 = 3/8。"])
      ],
      "exponential-logarithmic-models": [
        item(1, ["7", "12", "18", "24"], "D",
          ["지수함수 f에서 f(0) = 3, f(1) = 6, f(2) = 12예요. f(3)을 구하세요.", "An exponential function has f(0) = 3, f(1) = 6 and f(2) = 12. Find f(3).", "指数函数 f 满足 f(0) = 3、f(1) = 6、f(2) = 12。求 f(3)。"],
          ["x가 1씩 증가할 때 함숫값에 같은 수 2를 곱해요. 따라서 f(3) = 12 × 2 = 24예요.", "Each increase of 1 in x multiplies the value by 2. Hence f(3) = 12 × 2 = 24.", "x 每增加 1，函数值就乘以相同的倍数 2。因此 f(3) = 12 × 2 = 24。"]),
        item(2, ["−18%", "−82%", "+18%", "+82%"], "A",
          ["물의 양을 250(0.82)ᵗ mL로 나타냈어요. t가 1 증가할 때 양의 변화율은 몇 %인가요?", "The amount of water is modelled by 250(0.82)ᵗ mL. What is the percentage change each time t increases by 1?", "水量为 250(0.82)ᵗ 毫升。每当 t 增加 1，水量变化百分之几？"],
          ["이전 양의 82%가 남아요. 따라서 줄어든 양은 이전 양의 100% − 82% = 18%예요.", "The new amount is 82% of the previous amount. The decrease is 100% − 82% = 18%.", "变化后的水量是原来的 82%，所以减少了 100% − 82% = 18%。"]),
        item(3, ["3⁴ = 12", "4³ = 64", "3⁴ = 81", "4³ = 81"], "C",
          ["log₃ 81 = 4를 지수식으로 바꾸세요.", "Rewrite log₃ 81 = 4 in exponential form.", "把 log₃ 81 = 4 改写成指数形式。"],
          ["log₃ 81 = 4는 밑 3을 몇 제곱하면 81이 되는지 나타내요. 지수가 4이므로 3⁴ = 81이에요.", "The logarithm gives the exponent on base 3 that produces 81. The exponent is 4, so 3⁴ = 81.", "这个对数表示把底数 3 乘方得到 81 时的指数。指数为 4，所以 3⁴ = 81。"]),
        item(3, ["2", "3", "4", "5"], "B",
          ["밑이 2이고 지수가 x + 1인 거듭제곱의 값이 16일 때, x를 구하세요.", "A power with base 2 and exponent x + 1 equals 16. Find x.", "以 2 为底、x + 1 为指数的幂等于 16。求 x。"],
          ["16 = 2⁴이고 밑이 같으므로 x + 1 = 4예요. 따라서 x = 3이에요.", "Since 16 = 2⁴, the powers have the same base and x + 1 = 4. Thus x = 3.", "因为 16 = 2⁴，等式两边可写成同底数的幂，所以 x + 1 = 4，得 x = 3。"]),
        item(3, ["x > −4", "x ≥ 4", "x ≠ 4", "x > 4"], "D",
          ["f(x) = log₂(x − 4)의 정의역을 구하세요.", "Find the domain of f(x) = log₂(x − 4).", "求 f(x) = log₂(x − 4) 的定义域。"],
          ["로그의 진수는 양수여야 해요. x − 4 > 0을 풀면 x > 4예요.", "The logarithm's argument must be positive. Solve x − 4 > 0 to get x > 4.", "对数的真数必须大于 0。解 x − 4 > 0，得 x > 4。"]),
        item(3, ["5", "6", "8", "14"], "B",
          ["log₂(x + 2) = 3을 푸세요.", "Solve log₂(x + 2) = 3.", "解方程 log₂(x + 2) = 3。"],
          ["지수식으로 바꾸면 x + 2 = 2³ = 8이에요. x = 6을 대입했을 때 진수는 8로 양수이므로 해가 맞아요.", "Rewrite as x + 2 = 2³ = 8. This gives x = 6, which is valid because the argument is 8 and is positive.", "改写为 x + 2 = 2³ = 8，得 x = 6。代入后真数为正数 8，所以 6 是方程的解。"]),
        item(3, ["3² < 20 < 3³", "3¹ < 20 < 3²", "3³ < 20 < 3⁴", "3⁴ < 20 < 3⁵"], "A",
          ["log₃ 20이 2와 3 사이에 있음을 보여 주는 부등식을 고르세요.", "Which inequality shows that log₃ 20 lies between 2 and 3?", "哪个不等式说明 log₃ 20 介于 2 与 3 之间？"],
          ["3² = 9, 3³ = 27이므로 3² < 20 < 3³이에요. 밑 3의 거듭제곱은 지수가 증가할수록 커지므로 2 < log₃ 20 < 3이에요.", "Since 3² = 9 and 3³ = 27, we have 3² < 20 < 3³. Powers of 3 increase with the exponent, so 2 < log₃ 20 < 3.", "3² = 9，3³ = 27，因此 3² < 20 < 3³。底数为 3 的幂随指数增大而增大，所以 2 < log₃ 20 < 3。"]),
        item(2, ["4(5)ᵗ", "4 + 5t", "5(4)ᵗ", "5 + 4t"], "C",
          ["처음 넓이가 5 cm²이고 1주마다 직전 넓이의 4배가 돼요. t주 후 넓이를 나타내는 식은 무엇인가요?", "An area starts at 5 cm² and becomes four times its previous value each week. Which expression gives the area after t weeks?", "某区域起初的面积为 5 平方厘米，每过一周就变为前一周的 4 倍。哪个式子表示 t 周后的面积？"],
          ["처음 넓이 5를 t주 동안 매주 4배씩 하므로 5(4)ᵗ이에요.", "Start with 5 and multiply by 4 once each week, giving 5(4)ᵗ after t weeks.", "从 5 开始，每周乘以 4。t 周后面积为 5(4)ᵗ。"])
      ],
      "sequences-complex-extensions": [
        item(1, ["17", "19", "21", "23"], "B",
          ["첫째 항이 4, 공차가 3인 등차수열의 여섯째 항을 구하세요.", "An arithmetic sequence has first term 4 and common difference 3. Find its sixth term.", "等差数列的首项为 4，公差为 3。求第六项。"],
          ["첫째 항에서 여섯째 항까지 공차를 다섯 번 더해요. 4 + 5 × 3 = 19예요.", "Add the common difference five times to reach the sixth term from the first. This gives 4 + 5 × 3 = 19.", "从首项到第六项要加 5 次公差，所以第六项为 4 + 5 × 3 = 19。"]),
        item(1, ["81", "−27", "−81", "−243"], "C",
          ["3, −9, 27, …이 등비수열일 때 넷째 항은 무엇인가요?", "The terms 3, −9, 27, … form a geometric sequence. What is the fourth term?", "3、−9、27、… 构成等比数列。第四项是多少？"],
          ["공비는 −9/3 = −3이고 27도 −9에 −3을 곱한 수예요. 넷째 항은 27 × (−3) = −81이에요.", "The common ratio is −9/3 = −3. Multiplying the third term by −3 gives 27 × (−3) = −81.", "公比为 −9/3 = −3。把第三项乘以 −3，得第四项 27 × (−3) = −81。"]),
        item(1, ["7 + 4(n − 1)", "7 + 4n", "4 + 7(n − 1)", "7(4)ⁿ"], "A",
          ["a₁ = 7이고 n ≥ 2에서 aₙ = aₙ₋₁ + 4예요. aₙ의 일반항을 구하세요.", "A sequence satisfies a₁ = 7 and aₙ = aₙ₋₁ + 4 for n ≥ 2. Find a formula for aₙ in terms of n.", "数列满足 a₁ = 7，且当 n ≥ 2 时 aₙ = aₙ₋₁ + 4。求 aₙ 的通项公式。"],
          ["첫째 항 7에 4를 n − 1번 더하므로 aₙ = 7 + 4(n − 1)이에요.", "Starting with 7, add 4 a total of n − 1 times. This gives aₙ = 7 + 4(n − 1).", "从首项 7 开始，共加 n − 1 次 4，所以 aₙ = 7 + 4(n − 1)。"]),
        item(4, ["24", "40", "78", "80"], "D",
          ["등비수열 2, 6, 18, …의 처음 네 항의 합은 얼마인가요?", "Find the sum of the first four terms of the geometric sequence 2, 6, 18, … .", "求等比数列 2、6、18、… 的前四项之和。"],
          ["공비가 3이므로 넷째 항은 18 × 3 = 54예요. 합은 2 + 6 + 18 + 54 = 80이에요.", "The common ratio is 3, so the fourth term is 18 × 3 = 54. The sum is 2 + 6 + 18 + 54 = 80.", "公比为 3，所以第四项为 18 × 3 = 54。前四项的和为 2 + 6 + 18 + 54 = 80。"]),
        item(2, ["1 + 2i", "4i", "6i", "6 − 5i"], "B",
          ["(3 − i) + (−3 + 5i)를 간단히 하세요.", "Simplify (3 − i) + (−3 + 5i).", "化简 (3 − i) + (−3 + 5i)。"],
          ["실수부의 합은 3 − 3 = 0이고 허수부의 합은 −1 + 5 = 4이므로 결과는 4i예요.", "The real parts sum to 0 and the coefficients of i sum to −1 + 5 = 4. The result is 4i.", "实部相加得 0，虚部相加得 −1 + 5 = 4，所以结果为 4i。"]),
        item(2, ["8 − i", "8 + i", "4 + i", "4 − i"], "A",
          ["(2 + i)(3 − 2i)를 간단히 하세요.", "Simplify (2 + i)(3 − 2i).", "化简 (2 + i)(3 − 2i)。"],
          ["전개하면 6 − 4i + 3i − 2i²이에요. i² = −1을 대입하면 6 − i + 2 = 8 − i예요.", "Expand to get 6 − 4i + 3i − 2i². Since i² = −1, the result is 6 − i + 2 = 8 − i.", "展开得 6 − 4i + 3i − 2i²。利用 i² = −1，得 6 − i + 2 = 8 − i。"]),
        item(2, ["{−4, 4}", "{−i, i}", "{−2i, 2i}", "{2i}"], "C",
          ["복소수의 범위에서 x² + 4 = 0의 해를 모두 구하세요.", "Find all complex solutions of x² + 4 = 0.", "在复数范围内，求 x² + 4 = 0 的所有解。"],
          ["x² = −4이고 (2i)² = −4예요. 2i의 반대수인 −2i를 제곱해도 −4이므로 두 해는 2i와 −2i예요.", "We need x² = −4. Both 2i and −2i square to −4, so these are the two roots.", "因为 x² = −4，而 2i 与 −2i 的平方均为 −4，所以两个根是 2i 和 −2i。"]),
        item(1, ["3 × 2ⁿ", "3 + 2(n − 1)", "2 × 3ⁿ⁻¹", "3 × 2ⁿ⁻¹"], "D",
          ["첫째 항이 3이고 공비가 2인 등비수열의 일반항 aₙ을 구하세요.", "A geometric sequence has first term 3 and common ratio 2. Find its nth term.", "等比数列的首项为 3，公比为 2。求通项 aₙ。"],
          ["첫째 항에서 제n항까지 가려면 2를 n − 1번 곱해요. 따라서 aₙ = 3 × 2ⁿ⁻¹이에요.", "From the first term to the nth, multiply by 2 a total of n − 1 times. Therefore aₙ = 3 × 2ⁿ⁻¹.", "从首项到第 n 项要乘以 2 共 n − 1 次，所以 aₙ = 3 × 2ⁿ⁻¹。"])
      ]
    },
    precalculus: {
      "functions-transformations": [
        item(1, ["x ≥ −4", "x ≥ 2", "x ≤ 4", "x ≥ 4"], "D",
          ["함수 f(x) = √(x − 4)의 실수 정의역은 무엇인가요?", "What is the real domain of f(x) = √(x − 4)?", "函数 f(x) = √(x − 4) 的实数定义域是什么？"],
          ["제곱근 안은 0 이상이어야 하므로 x − 4 ≥ 0, 즉 x ≥ 4예요.", "The radicand must be non-negative, so x − 4 ≥ 0 and x ≥ 4.", "被开方数必须大于或等于零，所以 x − 4 ≥ 0，即 x ≥ 4。"]),
        item(2, ["(x + 5)/3", "(x − 5)/3", "3x + 5", "3(x − 5)"], "A",
          ["f(x) = 3x − 5의 역함수 f⁻¹(x)는 무엇인가요?", "Find the inverse function f⁻¹(x) of f(x) = 3x − 5.", "求 f(x) = 3x − 5 的反函数 f⁻¹(x)。"],
          ["y = 3x − 5를 x에 대해 풀면 x = (y + 5)/3이에요. 입력 변수를 x로 쓰면 f⁻¹(x) = (x + 5)/3이에요.", "Solve y = 3x − 5 for x to get (y + 5)/3. Using x as the input gives f⁻¹(x) = (x + 5)/3.", "由 y = 3x − 5 解得 x = (y + 5)/3。把反函数的输入记为 x，得 f⁻¹(x) = (x + 5)/3。"]),
        item(3, ["(−2, −3)", "(2, −3)", "(−2, 3)", "(2, 3)"], "B",
          ["y = x²의 그래프를 오른쪽으로 2만큼, 아래로 3만큼 평행이동했어요. 새 꼭짓점은 무엇인가요?", "Shift y = x² two units to the right and three units down. What is the new vertex?", "把 y = x² 的图像向右平移2个单位，再向下平移3个单位。新顶点坐标是什么？"],
          ["원래 꼭짓점은 (0, 0)이에요. 오른쪽으로 2, 아래로 3 이동하면 (2, −3)이 돼요.", "The original vertex is (0, 0). Moving right by 2 and down by 3 gives (2, −3).", "原顶点在 (0, 0)，向右移 2、向下移 3 后得到 (2, −3)。"])
      ],
      "polynomial-rational-analysis": [
        item(1, ["x = −2", "x = 1", "x = 2", "x = −1"], "C",
          ["p(x) = (x + 1)(x − 2)²의 그래프는 어느 x절편에서 x축을 가로지르지 않나요?", "At which x-intercept does p(x) = (x + 1)(x − 2)² touch the x-axis without crossing it?", "p(x) = (x + 1)(x − 2)² 的图像在哪个 x 截距处与 x 轴相切而不穿过？"],
          ["x = 2의 중복도는 2예요. x = 2 근처에서 (x − 2)²는 음수가 아니고 x + 1은 양수라 함수값의 부호가 바뀌지 않아요.", "The zero at x = 2 has multiplicity 2. Near 2 the squared factor is non-negative and x + 1 is positive, so the sign does not change.", "x = 2 是二重零点。在 2 附近，平方因子非负，且 x + 1 为正，函数值不变号。"]),
        item(2, ["x = −3, y = 2", "x = 3, y = 2", "x = 3, y = 1", "x = 2, y = 3"], "B",
          ["f(x) = (2x + 1)/(x − 3)의 수직 점근선과 수평 점근선은 무엇인가요?", "Find the vertical and horizontal asymptotes of f(x) = (2x + 1)/(x − 3).", "求 f(x) = (2x + 1)/(x − 3) 的垂直渐近线和水平渐近线。"],
          ["x = 3에서 분모만 0이 돼요. 분자와 분모의 차수가 같으므로 최고차항 계수의 비 2가 수평 점근선의 y값이에요.", "Only the denominator vanishes at x = 3. The degrees match, so the horizontal asymptote is y = 2, the ratio of leading coefficients.", "x = 3 时只有分母为零。分子与分母的次数相同，首项系数之比为 2，所以水平渐近线是 y = 2。"]),
        item(3, ["2", "3", "7", "8"], "C",
          ["g(x) = x³의 x = 1부터 x = 2까지 평균 변화율을 구하세요.", "Find the average rate of change of g(x) = x³ from x = 1 to x = 2.", "求 g(x) = x³ 在 x = 1 到 x = 2 之间的平均变化率。"],
          ["함숫값 변화는 8 − 1 = 7이고 입력의 변화는 2 − 1 = 1이므로 평균 변화율은 7이에요.", "The output changes by 8 − 1 = 7 over an input change of 2 − 1 = 1. The average rate is 7.", "函数值改变量为 8 − 1 = 7，自变量改变量为 2 − 1 = 1，所以平均变化率是 7。"])
      ],
      "exponential-logarithmic-sequences": [
        item(1, ["20%", "25%", "75%", "80%"], "A",
          ["시간 t에서의 양이 A(t) = 300(0.8)ᵗ일 때, 한 시간마다 직전 양에서 몇 퍼센트 줄어드나요?", "A quantity after t hours is A(t) = 300(0.8)ᵗ. What percentage of the previous quantity is lost each hour?", "t 小时后的数量为 A(t) = 300(0.8)ᵗ。每小时比前一小时减少百分之几？"],
          ["매시간 직전 양의 80%가 남으므로 20% 줄어들어요.", "Each hour 80% of the previous quantity remains, so the decrease is 20%.", "每小时保留前一小时数量的 80%，因此减少 20%。"]),
        item(2, ["log₅ 12", "log₅ 24", "log₅ 8", "log₅ 21"], "C",
          ["3 × 5ˣ = 24의 해를 로그로 나타내세요.", "Express the solution to 3 × 5ˣ = 24 using a logarithm.", "用对数表示 3 × 5ˣ = 24 的解。"],
          ["양변을 3으로 나누면 5ˣ = 8이에요. 밑이 5인 로그를 취하면 x = log₅ 8이에요.", "Divide by 3 to get 5ˣ = 8, then take the base-5 logarithm to get x = log₅ 8.", "两边除以 3，得 5ˣ = 8。取以 5 为底的对数，得 x = log₅ 8。"]),
        item(3, ["45", "63", "81", "93"], "D",
          ["첫째항이 3이고 공비가 2인 등비수열에서 처음 5항의 합을 구하세요.", "Find the sum of the first five terms of the geometric sequence with first term 3 and common ratio 2.", "求首项为 3、公比为 2 的等比数列的前5项和。"],
          ["처음 다섯 항은 3, 6, 12, 24, 48이므로 합은 93이에요.", "The terms are 3, 6, 12, 24 and 48. Their sum is 93.", "前五项为 3、6、12、24、48，和为 93。"])
      ],
      "trigonometry-unit-circle": [
        item(1, ["π cm", "2π cm", "4π cm", "6π cm"], "B",
          ["반지름이 6 cm인 원에서 중심각이 π/3 라디안인 호의 길이는 얼마인가요?", "Find the arc length in a circle of radius 6 cm for a central angle of π/3 radians.", "半径为6 cm的圆中，圆心角为 π/3 弧度所对应的弧长是多少？"],
          ["라디안 각에 반지름을 곱하면 호의 길이예요. 6 × π/3 = 2π cm예요.", "Multiply the radian measure by the radius. The arc length is 6 × π/3 = 2π cm.", "用半径乘以弧度数，得弧长 6 × π/3 = 2π cm。"]),
        item(2, ["√3/2", "1/2", "−1/2", "−√3/2"], "C",
          ["cos (2π/3)의 값을 구하세요.", "Find cos (2π/3).", "求 cos (2π/3) 的值。"],
          ["2π/3은 제2사분면의 각이고 기준각은 π/3이에요. cos (π/3) = 1/2이고 제2사분면에서는 코사인이 음수이므로 −1/2예요.", "The angle is in quadrant II with reference angle π/3. The cosine is negative, so it is −1/2.", "该角在第二象限，参考角为 π/3。第二象限的余弦为负，所以结果是 −1/2。"]),
        item(3, ["π/4", "π/2", "2π", "8π"], "B",
          ["y = 2 + 3 sin (4x)의 가장 짧은 양의 주기는 무엇인가요?", "What is the smallest positive period of y = 2 + 3 sin (4x)?", "y = 2 + 3 sin (4x) 的最小正周期是多少？"],
          ["4x가 2π만큼 늘면 사인이 한 주기를 돌아요. 따라서 x의 주기는 (2π)/4 = π/2예요.", "The sine repeats when 4x increases by 2π. Thus the period in x is (2π)/4 = π/2.", "4x 增加 2π 时，正弦函数完成一个周期，所以周期为 (2π)/4 = π/2。"])
      ],
      "vectors-complex-modeling": [
        item(1, ["3", "4", "5", "7"], "C",
          ["벡터 ⟨−3, 4⟩의 크기를 구하세요.", "Find the magnitude of the vector ⟨−3, 4⟩.", "求向量 ⟨−3, 4⟩ 的模。"],
          ["성분의 제곱을 더한 뒤 제곱근을 구해요. √(9 + 16) = 5예요.", "Take the square root of the sum of the squared components, √(9 + 16) = 5.", "各分量的平方相加再开方，√(9 + 16) = 5。"]),
        item(2, ["2 + 2i", "√2 + √2i", "√2 − √2i", "−√2 + √2i"], "B",
          ["복소수 2(cos (π/4) + i sin (π/4))를 a + bi 꼴로 나타내세요.", "Write 2(cos (π/4) + i sin (π/4)) in the form a + bi.", "把复数 2(cos (π/4) + i sin (π/4)) 写成 a + bi 的形式。"],
          ["cos (π/4)와 sin (π/4)는 모두 √2/2예요. 각각 2를 곱하면 실수부와 허수부가 √2예요.", "Cosine and sine are both √2/2. Multiplying each by 2 gives √2 for both the real and imaginary parts.", "cos (π/4) 和 sin (π/4) 都等于 √2/2。分别乘以 2，实部和虚部都是 √2。"]),
        item(4, ["80 + 8t", "80(0.9)ᵗ", "80 + 0.1t", "80(1.1)ᵗ"], "D",
          ["어떤 양이 80에서 시작해 한 시간마다 직전 양의 10%만큼 증가해요. t시간 후를 나타내는 식은 무엇인가요?", "A quantity starts at 80 and grows by 10% of its previous value each hour. Which model gives its value after t hours?", "初始数量为80，每小时比前一小时增加10%。哪个模型表示 t 小时后的数量？"],
          ["한 시간마다 1.1을 곱해요. t시간 후에는 1.1을 t번 곱한 80(1.1)ᵗ예요.", "Each hour multiplies the quantity by 1.1. After t hours it is 80(1.1)ᵗ.", "每小时乘以 1.1，t 小时后数量是 80(1.1)ᵗ。"])
      ]
    }
  };

  if (typeof module === "object" && module.exports) module.exports = banks;
  if (root) root.GFIELDUSCourseCheckItems = banks;
})(typeof window === "undefined" ? null : window);
