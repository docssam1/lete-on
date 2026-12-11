(function (root) {
  "use strict";

  // Prompts and worked solutions are ordered Korean, English, Singapore Chinese.
  function item(choices, key, prompt, solution) {
    return { choices, answer: "ABCD".indexOf(key), prompt, solution };
  }

  const banks = {
    "algebra-1": {
      "expressions-equations": [
        item(["5x − 12", "5x − 4", "5x + 12", "x − 12"], "A",
          ["3(x − 4) + 2x를 간단히 하세요.", "Simplify 3(x − 4) + 2x.", "化简 3(x − 4) + 2x。"],
          ["3을 분배하면 3x − 12가 돼요. 2x를 더하면 5x − 12예요.", "Distribute 3 to get 3x − 12. Add 2x to get 5x − 12.", "用分配律得 3x − 12，再加上 2x 得 5x − 12。"]),
        item(["3", "4", "5", "7"], "C",
          ["4(x − 2) = 2x + 2를 푸세요.", "Solve 4(x − 2) = 2x + 2.", "解方程 4(x − 2) = 2x + 2。"],
          ["전개하면 4x − 8 = 2x + 2예요. 양변에서 2x를 빼고 8을 더하면 2x = 10이므로 x = 5예요.", "Expand to get 4x − 8 = 2x + 2. Subtract 2x and add 8 to both sides. Then 2x = 10, so x = 5.", "展开得 4x − 8 = 2x + 2。两边减去 2x 再加上 8，得 2x = 10，所以 x = 5。"]),
        item(["8 + 3x = 4", "8x + 3 = 4", "3(x + 8) = 26", "8 + 3x = 26"], "D",
          ["입장료는 8달러이고 게임 한 번에 3달러예요. 총 26달러를 냈다면 게임 횟수 x에 대한 방정식은 무엇인가요?", "Entry costs $8 plus $3 per game. Which equation gives the number of games x if the total is $26?", "入场费是8元，每玩一次收费3元。总费用为26元，哪个方程能求出游玩次数 x？"],
          ["입장료 8에 게임 비용 3x를 더하면 26이므로 8 + 3x = 26이에요.", "Add the fixed fee 8 and the game cost 3x to make the total 26.", "固定入场费 8 加上游戏费用 3x 等于总费用 26。"])
      ],
      "linear-functions": [
        item(["y = 3x − 1", "y = 2x + 1", "y = 3x + 1", "y = x + 3"], "C",
          ["일차함수의 그래프가 (1, 4)와 (4, 13)을 지나요. 함수의 식은 무엇인가요?", "A line passes through (1, 4) and (4, 13). Which equation represents it?", "一条直线经过 (1, 4) 和 (4, 13)。它的方程是什么？"],
          ["기울기는 (13 − 4) ÷ (4 − 1) = 3이에요. (1, 4)를 대입하면 y절편은 1이에요.", "The slope is (13 − 4) ÷ (4 − 1) = 3. Substituting (1, 4) gives a y-intercept of 1.", "斜率为 (13 − 4) ÷ (4 − 1) = 3。代入 (1, 4)，得 y 截距为 1。"]),
        item(["−8", "−12", "2", "12"], "B",
          ["f(x) = 4x − 2일 때 f(−2.5)를 구하세요.", "If f(x) = 4x − 2, find f(−2.5).", "若 f(x) = 4x − 2，求 f(−2.5)。"],
          ["x에 −2.5를 넣으면 4 × (−2.5) − 2 = −10 − 2 = −12예요.", "Substitute −2.5 for x to get 4 × (−2.5) − 2 = −10 − 2 = −12.", "把 −2.5 代入 x，得 4 × (−2.5) − 2 = −10 − 2 = −12。"]),
        item(["6", "8", "10", "12"], "C",
          ["두 요금이 각각 12 + 2x달러와 2 + 3x달러예요. 두 금액이 같아지는 x는 얼마인가요?", "Two plans cost $(12 + 2x) and $(2 + 3x). At what x are the costs equal?", "两种方案的费用分别为 (12 + 2x) 元和 (2 + 3x) 元。x 等于多少时，费用相同？"],
          ["12 + 2x = 2 + 3x에서 양변의 2와 2x를 빼면 x = 10이에요.", "Set 12 + 2x = 2 + 3x. Subtract 2 and 2x from both sides to get x = 10.", "列出 12 + 2x = 2 + 3x。两边减去 2 和 2x，得 x = 10。"])
      ],
      "systems-inequalities": [
        item(["(−1, 3)", "(1, 1)", "(2, 0)", "(3, 1)"], "D",
          ["y = 2x − 5와 x + y = 4의 공통 해를 구하세요.", "Find the solution common to y = 2x − 5 and x + y = 4.", "求 y = 2x − 5 与 x + y = 4 的公共解。"],
          ["두 번째 식에 첫 번째 식을 대입하면 3x − 5 = 4예요. x = 3이고 y = 1이에요.", "Substitute into the second equation to get 3x − 5 = 4. Then x = 3 and y = 1.", "把第一式代入第二式，得 3x − 5 = 4，所以 x = 3，y = 1。"]),
        item(["x < 3", "x ≤ 3", "x > 3", "x ≥ 3"], "D",
          ["7 − 2x ≤ 1의 해는 무엇인가요?", "What is the solution to 7 − 2x ≤ 1?", "求解不等式 7 − 2x ≤ 1。"],
          ["7을 빼면 −2x ≤ −6이에요. 음수 −2로 나누면 방향이 바뀌어 x ≥ 3이에요.", "Subtract 7 to get −2x ≤ −6. Divide by −2 and reverse the inequality to get x ≥ 3.", "两边减去 7 得 −2x ≤ −6。两边除以 −2，不等号反向，得 x ≥ 3。"]),
        item(["(3, 3)", "(1, 4)", "(5, 2)", "(0, 5)"], "A",
          ["x + y ≤ 6과 y ≤ x + 1을 모두 만족하는 점은 무엇인가요?", "Which point satisfies both x + y ≤ 6 and y ≤ x + 1?", "哪个点同时满足 x + y ≤ 6 和 y ≤ x + 1？"],
          ["(3, 3)에서는 3 + 3 = 6이고 3 ≤ 4예요. (5, 2)는 첫째 조건을, (1, 4)와 (0, 5)는 둘째 조건을 만족하지 않아요.", "At (3, 3), 3 + 3 = 6 and 3 ≤ 4.", "在 (3, 3) 处，3 + 3 = 6，且 3 ≤ 4。"])
      ],
      "exponents-polynomials": [
        item(["8x⁶", "6x⁵", "8x⁵", "8x³"], "A",
          ["(2x²)³을 간단히 하세요.", "Simplify (2x²)³.", "化简 (2x²)³。"],
          ["2³ = 8이고 (x²)³ = x⁶이므로 8x⁶이에요.", "Cube the coefficient and multiply the exponents. This gives 8x⁶.", "系数的三次方为 8，幂的指数相乘得 x⁶，因此结果是 8x⁶。"]),
        item(["x² + 3x − 10", "x² − 3x − 10", "x² + 7x − 10", "x² + 3x + 10"], "A",
          ["(x + 5)(x − 2)를 전개하세요.", "Expand (x + 5)(x − 2).", "展开 (x + 5)(x − 2)。"],
          ["네 곱은 x², −2x, 5x, −10이에요. 동류항을 합하면 x² + 3x − 10이에요.", "The products are x², −2x, 5x and −10. Combine the middle terms to get x² + 3x − 10.", "四个乘积是 x²、−2x、5x、−10。合并中间的同类项，得 x² + 3x − 10。"]),
        item(["80 + 1.25t", "80 + 20t", "80(0.25)ᵗ", "80(1.25)ᵗ"], "D",
          ["처음 80마리인 곤충이 매주 그 직전 수의 25%만큼 늘어요. t주 후의 수를 나타낸 식은 무엇인가요?", "A colony starts with 80 insects and grows by 25% of the previous population each week. Which expression gives its population after t weeks?", "昆虫群起初有80只，每周比前一周增加25%。哪个式子表示 t 周后的数量？"],
          ["매주 남아 있는 전체 수에 1 + 0.25 = 1.25를 곱해요. t번 곱하면 80(1.25)ᵗ예요.", "The population is multiplied by 1 + 0.25 = 1.25 each week. After t weeks it is 80(1.25)ᵗ.", "每周的数量是前一周的 1 + 0.25 = 1.25 倍，t 周后为 80(1.25)ᵗ。"])
      ],
      "quadratic-models": [
        item(["{2, 7}", "{−7, 2}", "{−2, 7}", "{−7, −2}"], "B",
          ["x² + 5x − 14 = 0의 해를 모두 고르세요.", "Find both roots of x² + 5x − 14 = 0.", "求 x² + 5x − 14 = 0 的两个根。"],
          ["합이 5이고 곱이 −14인 두 수는 7과 −2예요. (x + 7)(x − 2) = 0이므로 해는 −7과 2예요.", "The numbers 7 and −2 add to 5 and multiply to −14. Thus (x + 7)(x − 2) = 0, giving −7 and 2.", "7 和 −2 的和是 5，积是 −14。因式分解得 (x + 7)(x − 2) = 0，解为 −7 和 2。"]),
        item(["−3", "0", "3", "9"], "D",
          ["h(t) = −(t − 3)² + 9로 나타낸 높이의 최댓값은 얼마인가요?", "What is the maximum height modelled by h(t) = −(t − 3)² + 9?", "若高度为 h(t) = −(t − 3)² + 9，最大高度是多少？"],
          ["(t − 3)² ≥ 0이므로 높이는 9를 넘지 않아요. t = 3일 때 높이는 9예요.", "Since (t − 3)² ≥ 0, the height cannot exceed 9. At t = 3 it equals 9.", "因为 (t − 3)² ≥ 0，高度不超过 9。当 t = 3 时，高度等于 9。"]),
        item(["x = −1", "x = 1", "x = 2", "x = 3"], "C",
          ["이차함수의 그래프가 x축과 x = −1과 x = 5에서 만나요. 대칭축은 무엇인가요?", "A parabola crosses the x-axis at x = −1 and x = 5. What is its axis of symmetry?", "抛物线与 x 轴交于 x = −1 和 x = 5。它的对称轴是什么？"],
          ["대칭축은 두 영점의 가운데를 지나요. (−1 + 5) ÷ 2 = 2이므로 x = 2예요.", "The axis lies halfway between the two zeros. The midpoint is (−1 + 5) ÷ 2 = 2.", "对称轴经过两个零点的中点，(−1 + 5) ÷ 2 = 2，所以是 x = 2。"])
      ]
    },
    geometry: {
      "transformations-congruence": [
        item(["(−2, 3)", "(−2, −3)", "(3, 2)", "(2, −3)"], "A",
          ["(3, 2)를 원점 중심으로 반시계 방향으로 90° 회전하면 어디로 이동하나요?", "Where does (3, 2) move after a 90° anticlockwise rotation about the origin?", "点 (3, 2) 绕原点逆时针旋转90°后，坐标是什么？"],
          ["90° 반시계 회전에서 (x, y)는 (−y, x)로 옮겨요. 따라서 (−2, 3)이에요.", "A quarter turn anticlockwise sends (x, y) to (−y, x). The image is (−2, 3).", "逆时针旋转90°把 (x, y) 变为 (−y, x)，所以像的坐标是 (−2, 3)。"]),
        item(["(1, −4)", "(−1, 4)", "(−4, −1)", "(1, 4)"], "B",
          ["점 (4, 1)을 x축에 대하여 대칭이동한 뒤 직선 y = x에 대하여 대칭이동했어요. 최종 좌표는 무엇인가요?", "Reflect (4, 1) in the x-axis, then in the line y = x. What are the final coordinates?", "点 (4, 1) 先关于 x 轴反射，再关于直线 y = x 反射。最终坐标是什么？"],
          ["x축에 대하여 대칭이동하면 (4, −1)이에요. y = x에 대하여 대칭이동하면 좌표를 바꾸어 (−1, 4)가 돼요.", "Reflection in the x-axis gives (4, −1). Reflection in y = x swaps coordinates, giving (−1, 4).", "关于 x 轴反射后得到 (4, −1)。再关于直线 y = x 反射，交换坐标，得到 (−1, 4)。"]),
        item(["SSS", "ASA", "SAS", "AA"], "C",
          ["두 삼각형에서 대응하는 두 변과 그 사이 각이 각각 같아요. 어떤 조건으로 두 삼각형이 합동임을 알 수 있나요?", "Two triangles have two pairs of equal corresponding sides and equal included angles. Which criterion proves congruence?", "两个三角形的两组对应边分别相等，且这两边的夹角相等。用哪个条件可证明全等？"],
          ["서로 같은 두 변과 끼인각으로 합동을 보이는 조건은 SAS예요.", "The criterion using two sides and their included angle is SAS.", "用两边及其夹角证明全等的条件是 SAS。"])
      ],
      "similarity-right-triangles": [
        item(["8", "9", "12", "18"], "C",
          ["서로 닮은 두 삼각형에서 대응하는 변이 6과 9예요. 작은 삼각형의 다른 변이 8일 때 큰 삼각형의 대응하는 변은 얼마인가요?", "A side of length 6 in a small triangle corresponds to length 9 in a similar large triangle. What does a small side of length 8 correspond to?", "两个相似三角形的一组对应边长分别为 6 和 9。小三角形的另一条边长为 8，大三角形的对应边长是多少？"],
          ["작은 삼각형에서 큰 삼각형으로의 확대 비율은 9/6 = 3/2예요. 따라서 8 × 3/2 = 12예요.", "The scale factor is 9/6 = 3/2. Multiply 8 by 3/2 to get 12.", "由小到大的放大倍数为 9/6 = 3/2，因此对应边长是 8 × 3/2 = 12。"]),
        item(["AA", "SSS", "SAS", "ASA"], "A",
          ["서로 다른 두 삼각형에서 각각 두 각의 크기가 42°와 63°예요. 어떤 닮음 조건을 적용할 수 있나요?", "Each of two triangles has angles of 42° and 63°. Which similarity criterion follows from this information?", "两个三角形各有一个42°角和一个63°角。可以直接应用哪个相似判定条件？"],
          ["두 쌍의 대응각이 같으므로 AA 닮음 조건을 적용해요.", "Two pairs of corresponding angles are equal, so AA establishes similarity.", "两组对应角分别相等，所以根据 AA 判定两个三角形相似。"]),
        item(["5 m", "6 m", "8 m", "12 m"], "B",
          ["10 m 길이 사다리가 수평인 땅과 θ의 각을 이뤄요. sin θ = 3/5일 때 사다리 꼭대기의 높이는 얼마인가요?", "A 10 m ladder makes angle θ with level ground. If sin θ = 3/5, how high is the top of the ladder?", "一把10 m长的梯子与水平地面成 θ 角。若 sin θ = 3/5，梯子顶端离地面多高？"],
          ["높이는 θ의 맞은편 변이므로 높이 ÷ 10 = 3/5예요. 높이는 6 m예요.", "The height is opposite θ, so height divided by 10 is 3/5. The height is 6 m.", "高度是 θ 的对边，所以高度除以 10 等于 3/5。高度为 6 m。"])
      ],
      circles: [
        item(["34°", "58°", "68°", "136°"], "C",
          ["같은 호를 보는 원주각이 34°예요. 그 호에 대한 중심각은 몇 도인가요?", "An inscribed angle subtending an arc is 34°. What is the central angle subtending that arc?", "同一段弧所对的圆周角为34°。这段弧所对的圆心角是多少？"],
          ["같은 호에 대한 중심각은 원주각의 두 배이므로 2 × 34° = 68°예요.", "The central angle is twice the inscribed angle on the same arc, so it is 68°.", "同弧所对的圆心角是圆周角的两倍，所以是 68°。"]),
        item(["72°", "98°", "104°", "108°"], "D",
          ["원에 내접한 사각형에서 한 내각이 72°예요. 그 맞은편 내각은 몇 도인가요?", "One interior angle of a cyclic quadrilateral is 72°. What is the opposite angle?", "圆内接四边形的一个内角为72°，它的对角是多少？"],
          ["내접 사각형의 두 맞은편 각의 합은 180°예요. 따라서 180° − 72° = 108°예요.", "Opposite angles of a cyclic quadrilateral sum to 180°. Therefore the opposite angle is 108°.", "圆内接四边形的对角互补，所以对角为 180° − 72° = 108°。"]),
        item(["2π cm²", "3π cm²", "6π cm²", "12π cm²"], "C",
          ["반지름 6 cm, 중심각 60°인 부채꼴의 넓이는 얼마인가요?", "Find the area of a sector with radius 6 cm and a central angle of 60°.", "求半径为6 cm、圆心角为60°的扇形面积。"],
          ["원 전체 넓이 36π cm²의 60/360 = 1/6이므로 6π cm²예요.", "The sector is 60/360 = 1/6 of the circle, whose area is 36π cm². This gives 6π cm².", "扇形占整个圆的 60/360 = 1/6。圆的面积为 36π cm²，故扇形面积为 6π cm²。"])
      ],
      "coordinate-geometry": [
        item(["(2, 1)", "(2, 3)", "(4, 1)", "(4, 2)"], "A",
          ["A(−2, 4), B(6, −2)의 중점 좌표는 무엇인가요?", "Find the midpoint of A(−2, 4) and B(6, −2).", "求 A(−2, 4) 和 B(6, −2) 的中点坐标。"],
          ["x좌표의 평균은 (−2 + 6) ÷ 2 = 2이고 y좌표의 평균은 (4 − 2) ÷ 2 = 1이에요.", "The average x-coordinate is (−2 + 6) ÷ 2 = 2 and the average y-coordinate is (4 − 2) ÷ 2 = 1.", "横坐标平均值是 (−2 + 6) ÷ 2 = 2，纵坐标平均值是 (4 − 2) ÷ 2 = 1。"]),
        item(["(x + 2)² + (y − 1)² = 9", "(x − 2)² + (y + 1)² = 9", "(x − 2)² + (y + 1)² = 3", "(x + 2)² + (y − 1)² = 3"], "B",
          ["중심이 (2, −1)이고 반지름이 3인 원의 방정식은 무엇인가요?", "Which equation describes the circle with centre (2, −1) and radius 3?", "圆心为 (2, −1)、半径为3的圆，其方程是什么？"],
          ["중심에서 원 위 점까지의 거리 제곱은 (x − 2)² + (y + 1)²이고 반지름 제곱은 9예요.", "The squared distance from (2, −1) to (x, y) is (x − 2)² + (y + 1)². Set it equal to 3² = 9.", "点 (x, y) 到圆心 (2, −1) 的距离平方为 (x − 2)² + (y + 1)²，等于半径平方 3² = 9。"]),
        item(["−2", "−1/2", "1/2", "2"], "A",
          ["A(−2, 1), B(2, 3)를 지나는 직선에 수직인 직선의 기울기는 얼마인가요?", "What is the slope of a line perpendicular to the line through A(−2, 1) and B(2, 3)?", "与经过 A(−2, 1) 和 B(2, 3) 的直线垂直的直线，其斜率是多少？"],
          ["AB의 기울기는 (3 − 1) ÷ (2 − (−2)) = 1/2예요. 수직인 직선의 기울기는 −2예요.", "The slope of AB is (3 − 1) ÷ (2 − (−2)) = 1/2. The perpendicular slope is its negative reciprocal, −2.", "AB 的斜率为 (3 − 1) ÷ (2 − (−2)) = 1/2。垂线的斜率是它的负倒数 −2。"])
      ],
      "measurement-modeling": [
        item(["36 cm²", "42 cm²", "48 cm²", "60 cm²"], "B",
          ["10 cm × 6 cm인 직사각형의 모서리에서 6 cm × 3 cm인 직사각형을 잘라 냈어요. 남은 넓이는 얼마인가요?", "A 6 cm by 3 cm rectangle is cut from the corner of a 10 cm by 6 cm rectangle. What area remains?", "从一块10 cm乘6 cm的长方形一角切去一块6 cm乘3 cm的长方形。剩下的面积是多少？"],
          ["원래 넓이는 60 cm²이고 잘라 낸 넓이는 18 cm²예요. 60 − 18 = 42예요.", "The full area is 60 cm² and the removed area is 18 cm². Subtract to get 42 cm².", "原面积为 60 cm²，切去 18 cm²，所以剩下 42 cm²。"]),
        item(["20π cm³", "32π cm³", "40π cm³", "80π cm³"], "D",
          ["반지름 4 cm, 높이 5 cm인 원기둥의 부피를 구하세요.", "Find the volume of a cylinder with radius 4 cm and height 5 cm.", "求半径为4 cm、高为5 cm的圆柱体积。"],
          ["밑면 넓이는 16π cm²예요. 높이 5 cm를 곱하면 80π cm³예요.", "The base has area 16π cm². Multiply by height 5 cm to get 80π cm³.", "底面积为 16π cm²，乘以高 5 cm，得体积 80π cm³。"]),
        item(["48 cm²", "72 cm²", "80 cm²", "112 cm²"], "C",
          ["가로 8 cm, 세로 4 cm, 높이 2 cm인 윗면이 없는 상자를 만들어요. 필요한 판의 넓이는 얼마인가요?", "An open-top box is 8 cm long, 4 cm wide and 2 cm high. What total area of material forms the base and walls?", "做一个长8 cm、宽4 cm、高2 cm的无盖盒子。底面和四个侧面所需材料的总面积是多少？"],
          ["바닥이 32 cm², 긴 옆면 두 개가 32 cm², 짧은 옆면 두 개가 16 cm²예요. 모두 80 cm²예요.", "The base uses 32 cm², the two long walls use 32 cm², and the two short walls use 16 cm². The total is 80 cm².", "底面为 32 cm²，两块长侧面共 32 cm²，两块短侧面共 16 cm²，总计 80 cm²。"])
      ]
    },
    precalculus: {
      "functions-transformations": [
        item(["x ≥ −4", "x ≥ 2", "x ≤ 4", "x ≥ 4"], "D",
          ["함수 f(x) = √(x − 4)의 실수 정의역은 무엇인가요?", "What is the real domain of f(x) = √(x − 4)?", "函数 f(x) = √(x − 4) 的实数定义域是什么？"],
          ["제곱근 안은 0 이상이어야 하므로 x − 4 ≥ 0, 즉 x ≥ 4예요.", "The radicand must be non-negative, so x − 4 ≥ 0 and x ≥ 4.", "被开方数必须大于或等于零，所以 x − 4 ≥ 0，即 x ≥ 4。"]),
        item(["(x + 5)/3", "(x − 5)/3", "3x + 5", "3(x − 5)"], "A",
          ["f(x) = 3x − 5의 역함수 f⁻¹(x)는 무엇인가요?", "Find the inverse function f⁻¹(x) of f(x) = 3x − 5.", "求 f(x) = 3x − 5 的反函数 f⁻¹(x)。"],
          ["y = 3x − 5를 x에 대해 풀면 x = (y + 5)/3이에요. 입력 변수를 x로 쓰면 f⁻¹(x) = (x + 5)/3이에요.", "Solve y = 3x − 5 for x to get (y + 5)/3. Using x as the input gives f⁻¹(x) = (x + 5)/3.", "由 y = 3x − 5 解得 x = (y + 5)/3。把反函数的输入记为 x，得 f⁻¹(x) = (x + 5)/3。"]),
        item(["(−2, −3)", "(2, −3)", "(−2, 3)", "(2, 3)"], "B",
          ["y = x²의 그래프를 오른쪽으로 2만큼, 아래로 3만큼 평행이동했어요. 새 꼭짓점은 무엇인가요?", "Shift y = x² two units to the right and three units down. What is the new vertex?", "把 y = x² 的图像向右平移2个单位，再向下平移3个单位。新顶点坐标是什么？"],
          ["원래 꼭짓점은 (0, 0)이에요. 오른쪽으로 2, 아래로 3 이동하면 (2, −3)이 돼요.", "The original vertex is (0, 0). Moving right by 2 and down by 3 gives (2, −3).", "原顶点在 (0, 0)，向右移 2、向下移 3 后得到 (2, −3)。"])
      ],
      "polynomial-rational-analysis": [
        item(["x = −2", "x = 1", "x = 2", "x = −1"], "C",
          ["p(x) = (x + 1)(x − 2)²의 그래프는 어느 x절편에서 x축을 가로지르지 않나요?", "At which x-intercept does p(x) = (x + 1)(x − 2)² touch the x-axis without crossing it?", "p(x) = (x + 1)(x − 2)² 的图像在哪个 x 截距处与 x 轴相切而不穿过？"],
          ["x = 2의 중복도는 2예요. x = 2 근처에서 (x − 2)²는 음수가 아니고 x + 1은 양수라 함수값의 부호가 바뀌지 않아요.", "The zero at x = 2 has multiplicity 2. Near 2 the squared factor is non-negative and x + 1 is positive, so the sign does not change.", "x = 2 是二重零点。在 2 附近，平方因子非负，且 x + 1 为正，函数值不变号。"]),
        item(["x = −3, y = 2", "x = 3, y = 2", "x = 3, y = 1", "x = 2, y = 3"], "B",
          ["f(x) = (2x + 1)/(x − 3)의 수직 점근선과 수평 점근선은 무엇인가요?", "Find the vertical and horizontal asymptotes of f(x) = (2x + 1)/(x − 3).", "求 f(x) = (2x + 1)/(x − 3) 的垂直渐近线和水平渐近线。"],
          ["x = 3에서 분모만 0이 돼요. 분자와 분모의 차수가 같으므로 최고차항 계수의 비 2가 수평 점근선의 y값이에요.", "Only the denominator vanishes at x = 3. The degrees match, so the horizontal asymptote is y = 2, the ratio of leading coefficients.", "x = 3 时只有分母为零。分子与分母的次数相同，首项系数之比为 2，所以水平渐近线是 y = 2。"]),
        item(["2", "3", "7", "8"], "C",
          ["g(x) = x³의 x = 1부터 x = 2까지 평균 변화율을 구하세요.", "Find the average rate of change of g(x) = x³ from x = 1 to x = 2.", "求 g(x) = x³ 在 x = 1 到 x = 2 之间的平均变化率。"],
          ["함숫값 변화는 8 − 1 = 7이고 입력의 변화는 2 − 1 = 1이므로 평균 변화율은 7이에요.", "The output changes by 8 − 1 = 7 over an input change of 2 − 1 = 1. The average rate is 7.", "函数值改变量为 8 − 1 = 7，自变量改变量为 2 − 1 = 1，所以平均变化率是 7。"])
      ],
      "exponential-logarithmic-sequences": [
        item(["20%", "25%", "75%", "80%"], "A",
          ["시간 t에서의 양이 A(t) = 300(0.8)ᵗ일 때, 한 시간마다 직전 양에서 몇 퍼센트 줄어드나요?", "A quantity after t hours is A(t) = 300(0.8)ᵗ. What percentage of the previous quantity is lost each hour?", "t 小时后的数量为 A(t) = 300(0.8)ᵗ。每小时比前一小时减少百分之几？"],
          ["매시간 직전 양의 80%가 남으므로 20% 줄어들어요.", "Each hour 80% of the previous quantity remains, so the decrease is 20%.", "每小时保留前一小时数量的 80%，因此减少 20%。"]),
        item(["log₅ 12", "log₅ 24", "log₅ 8", "log₅ 21"], "C",
          ["3 × 5ˣ = 24의 해를 로그로 나타내세요.", "Express the solution to 3 × 5ˣ = 24 using a logarithm.", "用对数表示 3 × 5ˣ = 24 的解。"],
          ["양변을 3으로 나누면 5ˣ = 8이에요. 밑이 5인 로그를 취하면 x = log₅ 8이에요.", "Divide by 3 to get 5ˣ = 8, then take the base-5 logarithm to get x = log₅ 8.", "两边除以 3，得 5ˣ = 8。取以 5 为底的对数，得 x = log₅ 8。"]),
        item(["45", "63", "81", "93"], "D",
          ["첫째항이 3이고 공비가 2인 등비수열에서 처음 5항의 합을 구하세요.", "Find the sum of the first five terms of the geometric sequence with first term 3 and common ratio 2.", "求首项为 3、公比为 2 的等比数列的前5项和。"],
          ["처음 다섯 항은 3, 6, 12, 24, 48이므로 합은 93이에요.", "The terms are 3, 6, 12, 24 and 48. Their sum is 93.", "前五项为 3、6、12、24、48，和为 93。"])
      ],
      "trigonometry-unit-circle": [
        item(["π cm", "2π cm", "4π cm", "6π cm"], "B",
          ["반지름이 6 cm인 원에서 중심각이 π/3 라디안인 호의 길이는 얼마인가요?", "Find the arc length in a circle of radius 6 cm for a central angle of π/3 radians.", "半径为6 cm的圆中，圆心角为 π/3 弧度所对应的弧长是多少？"],
          ["라디안 각에 반지름을 곱하면 호의 길이예요. 6 × π/3 = 2π cm예요.", "Multiply the radian measure by the radius. The arc length is 6 × π/3 = 2π cm.", "用半径乘以弧度数，得弧长 6 × π/3 = 2π cm。"]),
        item(["√3/2", "1/2", "−1/2", "−√3/2"], "C",
          ["cos (2π/3)의 값을 구하세요.", "Find cos (2π/3).", "求 cos (2π/3) 的值。"],
          ["2π/3은 제2사분면의 각이고 기준각은 π/3이에요. cos (π/3) = 1/2이고 제2사분면에서는 코사인이 음수이므로 −1/2예요.", "The angle is in quadrant II with reference angle π/3. The cosine is negative, so it is −1/2.", "该角在第二象限，参考角为 π/3。第二象限的余弦为负，所以结果是 −1/2。"]),
        item(["π/4", "π/2", "2π", "8π"], "B",
          ["y = 2 + 3 sin (4x)의 가장 짧은 양의 주기는 무엇인가요?", "What is the smallest positive period of y = 2 + 3 sin (4x)?", "y = 2 + 3 sin (4x) 的最小正周期是多少？"],
          ["4x가 2π만큼 늘면 사인이 한 주기를 돌아요. 따라서 x의 주기는 (2π)/4 = π/2예요.", "The sine repeats when 4x increases by 2π. Thus the period in x is (2π)/4 = π/2.", "4x 增加 2π 时，正弦函数完成一个周期，所以周期为 (2π)/4 = π/2。"])
      ],
      "vectors-complex-modeling": [
        item(["3", "4", "5", "7"], "C",
          ["벡터 ⟨−3, 4⟩의 크기를 구하세요.", "Find the magnitude of the vector ⟨−3, 4⟩.", "求向量 ⟨−3, 4⟩ 的模。"],
          ["성분의 제곱을 더한 뒤 제곱근을 구해요. √(9 + 16) = 5예요.", "Take the square root of the sum of the squared components, √(9 + 16) = 5.", "各分量的平方相加再开方，√(9 + 16) = 5。"]),
        item(["2 + 2i", "√2 + √2i", "√2 − √2i", "−√2 + √2i"], "B",
          ["복소수 2(cos (π/4) + i sin (π/4))를 a + bi 꼴로 나타내세요.", "Write 2(cos (π/4) + i sin (π/4)) in the form a + bi.", "把复数 2(cos (π/4) + i sin (π/4)) 写成 a + bi 的形式。"],
          ["cos (π/4)와 sin (π/4)는 모두 √2/2예요. 각각 2를 곱하면 실수부와 허수부가 √2예요.", "Cosine and sine are both √2/2. Multiplying each by 2 gives √2 for both the real and imaginary parts.", "cos (π/4) 和 sin (π/4) 都等于 √2/2。分别乘以 2，实部和虚部都是 √2。"]),
        item(["80 + 8t", "80(0.9)ᵗ", "80 + 0.1t", "80(1.1)ᵗ"], "D",
          ["어떤 양이 80에서 시작해 한 시간마다 직전 양의 10%만큼 증가해요. t시간 후를 나타내는 식은 무엇인가요?", "A quantity starts at 80 and grows by 10% of its previous value each hour. Which model gives its value after t hours?", "初始数量为80，每小时比前一小时增加10%。哪个模型表示 t 小时后的数量？"],
          ["한 시간마다 1.1을 곱해요. t시간 후에는 1.1을 t번 곱한 80(1.1)ᵗ예요.", "Each hour multiplies the quantity by 1.1. After t hours it is 80(1.1)ᵗ.", "每小时乘以 1.1，t 小时后数量是 80(1.1)ᵗ。"])
      ]
    }
  };

  if (typeof module === "object" && module.exports) module.exports = banks;
  if (root) root.GFIELDUSCourseCheckItems = banks;
})(typeof window === "undefined" ? null : window);
