(function () {
  "use strict";

  // Concept lessons and independent paired exercises.
  const lesson = (area, title, principle, ink, answer, tasks, reasons, sketch) =>
    ({ area, title, principle, ink, answer, tasks, reasons, sketch });

  const lessons = {
    algebra: lesson("algebra",
      ["합이 일정할 때 곱의 최댓값", "Maximum product with a fixed sum", "和一定时的最大乘积"],
      ["두 양수의 합이 일정할 때 두 수의 차가 0이면 곱이 가장 커집니다. 등호가 성립하는 값도 확인합니다.",
        "With a fixed positive sum, the product is maximized when the two numbers are equal. Check that equality is possible.",
        "两个正数的和一定时，两数相等，乘积最大。还要检验等号能否成立。"],
      ["(x − y)² ≥ 0", "4xy ≤ (x + y)² = 196", "x = y = 7  →  xy = 49"], 81,
      ["양수 a, b의 합이 18이다. ab의 최댓값을 구하여라.",
        "Positive numbers a and b sum to 18. Find the maximum of ab.",
        "正数 a、b 的和为 18。求 ab 的最大值。"],
      ["4ab ≤ (a + b)² = 324이고, a = b = 9일 때 등호가 성립합니다. 따라서 최댓값은 81입니다.",
        "4ab ≤ (a + b)² = 324. Equality holds when a = b = 9, so the maximum is 81.",
        "4ab ≤ (a + b)² = 324。当 a = b = 9 时等号成立，所以最大值为 81。"]),
    absolute: lesson("algebra",
      ["절댓값과 수직선의 거리", "Absolute value as distance", "绝对值与数轴上的距离"],
      ["절댓값을 거리로 바꾸면 부호를 나누어 계산하기 전에, 어느 구간에서 합이 가장 작아지는지 볼 수 있습니다.",
        "Read absolute values as distances. Locate the interval giving the smallest total before splitting into cases.",
        "把绝对值看成距离，先找使距离之和最小的区间，再按区间讨论。"],
      ["|x − 2| + |x − 8| ≥ 8 − 2", "2 ≤ x ≤ 8", "8 − 2 = 6"], 8,
      ["|x − 3| + |x − 11|의 최솟값을 구하여라.",
        "Find the minimum of |x − 3| + |x − 11|.",
        "求 |x − 3| + |x − 11| 的最小值。"],
      ["3과 11 사이에서 두 거리의 합은 8입니다. 구간 밖에서는 한쪽 끝점을 지나 되돌아와야 하므로 더 큽니다.",
        "For 3 ≤ x ≤ 11 the distances add to 8. Outside this interval their sum is larger.",
        "当 3 ≤ x ≤ 11 时，两段距离之和为 8。在区间外，距离之和大于 8。"], "line"),
    lines: lesson("algebra",
      ["일차함수의 그래프와 교점", "Intersecting linear graphs", "一次函数图像的交点"],
      ["두 직선이 만나는 점에서는 같은 x에 대한 두 함숫값이 같습니다. 방정식으로 x를 구하고 한 식에 대입해 y를 구합니다.",
        "At a point of intersection both functions take the same value for the same x. Equate them, then substitute to get y.",
        "两条直线的交点处，同一个 x 对应的两个函数值相同。先列方程求 x，再代入求 y。"],
      ["x + 1 = −x + 7", "2x = 6  →  x = 3", "y = 3 + 1 = 4  →  (3, 4)"], 7,
      ["두 직선 y = 2x + 1, y = −x + 10의 교점의 y좌표를 구하여라.",
        "Find the y-coordinate of the intersection of y = 2x + 1 and y = −x + 10.",
        "求直线 y = 2x + 1 与 y = −x + 10 的交点的纵坐标。"],
      ["2x + 1 = −x + 10이므로 x = 3입니다. 첫 번째 식에 대입하면 y = 7입니다.",
        "2x + 1 = −x + 10, giving x = 3. Substitution into the first equation gives y = 7.",
        "由 2x + 1 = −x + 10 得 x = 3。代入第一个式子得 y = 7。"], "graph"),
    number: lesson("number",
      ["완전제곱수와 소인수의 지수", "Prime exponents in a perfect square", "完全平方数的质因数指数"],
      ["완전제곱수의 소인수 지수는 모두 짝수입니다. 배수 조건은 각 소인수 지수의 하한으로 바꿉니다.",
        "Every prime exponent in a square is even. A divisibility condition gives a lower bound on each exponent.",
        "完全平方数的质因数指数都是偶数。整除条件给出了各指数的下限。"],
      ["84 = 2² × 3 × 7", "2² × 3² × 7²", "42² = 1764"], 900,
      ["180의 배수인 가장 작은 양의 완전제곱수를 구하여라.",
        "Find the least positive perfect square divisible by 180.",
        "求能被 180 整除的最小正完全平方数。"],
      ["180 = 2² × 3² × 5입니다. 5의 지수를 2로 올리면 2² × 3² × 5² = 900입니다.",
        "180 = 2² × 3² × 5. The least even exponent at least 1 is 2, so 2² × 3² × 5² = 900.",
        "180 = 2² × 3² × 5。把 5 的指数提高到最小的偶数 2，得到 2² × 3² × 5² = 900。"]),
    remainder: lesson("number",
      ["거듭제곱의 나머지 주기", "Remainder cycles in powers", "幂的余数周期"],
      ["같은 수를 다시 곱하는 과정에서 나머지가 반복되면 이후도 같은 순서로 반복됩니다.",
        "When a remainder repeats in successive powers, multiplying by the same base reproduces the rest of the cycle.",
        "连续乘同一个底数时，一旦余数重复，后面的余数也按相同顺序循环。"],
      ["3, 2, 6, 4, 5, 1", "2026 = 6 × 337 + 4", "3²⁰²⁶ → 4"], 4,
      ["2의 2027제곱을 7로 나눈 나머지를 구하여라.",
        "Find the remainder when 2 to the power of 2027 is divided by 7.",
        "求 2 的 2027 次幂除以 7 的余数。"],
      ["2의 거듭제곱은 나머지가 2, 4, 1 순서로 반복됩니다. 2027 = 3 × 675 + 2이므로 두 번째인 4입니다.",
        "The remainders of powers of 2 repeat as 2, 4, 1. Since 2027 = 3 × 675 + 2, the second remainder is 4.",
        "2 的幂的余数按 2、4、1 循环。2027 = 3 × 675 + 2，取第二项 4。"]),
    geometry: lesson("geometry",
      ["중점·삼각형의 닮음과 넓이의 비", "Midpoints, similar triangles and area", "中点、相似三角形与面积比"],
      ["닮은 도형의 길이의 비를 제곱하면 넓이의 비가 됩니다. 어떤 두 도형을 비교하는지 먼저 정합니다.",
        "Square the length ratio of similar figures to get the area ratio. Identify the pair of figures first.",
        "相似图形的面积比等于对应边长之比的平方。先确定要比较哪两个图形。"],
      ["AD : AB = AE : AC = 1 : 2", "△ADE : △ABC = 1 : 4", "60 − 15 = 45"], 54,
      ["삼각형 ABC의 넓이는 72이다. AB와 AC의 중점을 각각 D, E라 할 때 사각형 DBCE의 넓이를 구하여라.",
        "Triangle ABC has area 72. D and E are the midpoints of AB and AC. Find the area of DBCE.",
        "三角形 ABC 的面积为 72。D、E 分别是 AB 和 AC 的中点。求四边形 DBCE 的面积。"],
      ["△ADE의 넓이는 72의 4분의 1인 18입니다. 따라서 사각형 DBCE의 넓이는 72 − 18 = 54입니다.",
        "ADE has one quarter of the total area, or 18. Thus DBCE has area 72 − 18 = 54.",
        "三角形 ADE 的面积是 72 的四分之一，即 18。四边形 DBCE 的面积为 72 − 18 = 54。"], "triangle"),
    tangent: lesson("geometry",
      ["한 점에서 원에 그은 두 접선", "Equal tangent segments", "同一点引圆的两条切线"],
      ["접점에 그은 반지름은 접선과 수직입니다. 공통 빗변과 같은 반지름을 써서 두 직각삼각형의 합동을 보입니다.",
        "Each radius to a point of tangency is perpendicular to its tangent. Use the common hypotenuse and equal radii to prove congruence.",
        "过切点的半径垂直于切线。两直角三角形有公共斜边和相等的半径，可证明全等。"],
      ["OA ⟂ PA,  OB ⟂ PB", "OA = OB,  OP = OP", "PA = PB = 12"], 15,
      ["점 P에서 원 O에 그은 접선의 접점을 A라 하자. OP = 17, OA = 8일 때 PA의 길이를 구하여라.",
        "A tangent from P touches circle O at A. Given OP = 17 and OA = 8, find PA.",
        "点 P 引圆 O 的切线，切点为 A。已知 OP = 17，OA = 8，求 PA。"],
      ["△OAP는 A에서 직각입니다. PA² = 17² − 8² = 225이므로 PA = 15입니다.",
        "OAP is right-angled at A. PA² = 17² − 8² = 225, so PA = 15.",
        "三角形 OAP 在 A 处为直角。PA² = 17² − 8² = 225，所以 PA = 15。"], "circle"),
    counting: lesson("counting",
      ["홀짝을 이용해 경우 나누기", "Casework using parity", "用奇偶性分类计数"],
      ["합의 홀짝은 홀수인 항의 개수로 결정됩니다. 겹치지 않고 모든 경우를 포함하도록 나눕니다.",
        "The parity of a sum depends on the number of odd terms. Split into disjoint cases that cover every possibility.",
        "和的奇偶性由奇数项的个数决定。分类时，各类互不重叠且应覆盖所有情况。"],
      ["6 × 15 = 90", "6 × 5 × 4 ÷ 6 = 20", "90 + 20 = 110"], 60,
      ["1부터 10까지의 서로 다른 세 정수를 고를 때, 합이 홀수인 경우의 수를 구하여라.",
        "How many three-element subsets of 1 to 10 have an odd sum?",
        "从 1 到 10 选出三个不同整数，和为奇数的选法有多少种？"],
      ["홀수 1개와 짝수 2개인 경우는 5 × 10 = 50가지입니다. 홀수 3개인 경우는 10가지로, 합계는 60가지입니다.",
        "Exactly one odd gives 5 × 10 = 50 choices. Three odds give 10 more. The total is 60.",
        "恰有一个奇数的选法有 5 × 10 = 50 种，三个都是奇数有 10 种，共 60 种。"]),
    complement: lesson("counting",
      ["전체에서 제외할 경우 빼기", "Counting by subtraction", "用总数减去不合条件的情况"],
      ["전체 경우가 세기 쉽고 제외할 경우가 명확하면, 여사건을 세어 전체에서 뺍니다.",
        "When the total is easy to count and the forbidden cases are clear, count the complement and subtract.",
        "若总数容易求，且不合条件的情况容易辨认，就从总数中减去这些情况。"],
      ["6 × 5 ÷ 2 = 15", "AB, BC, CD, DE, EF, FA", "15 − 6 = 9"], 20,
      ["원 위에 일정한 간격으로 놓인 8개 점 중 서로 이웃하지 않는 두 점을 고르는 방법의 수를 구하여라.",
        "Eight equally spaced points lie on a circle. How many non-adjacent pairs can be chosen?",
        "圆周上均匀排着 8 个点。选两个不相邻的点，有多少种选法？"],
      ["전체는 8 × 7 ÷ 2 = 28가지입니다. 원 위에서 이웃한 쌍은 8가지이므로 20가지입니다.",
        "There are 8 × 7 ÷ 2 = 28 pairs. Subtract the 8 neighbouring pairs to get 20.",
        "总共有 8 × 7 ÷ 2 = 28 对点。减去 8 对相邻点，得到 20 对。"], "ring")
  };

  const examples = {
    lines: [
      ["두 직선 y = x + 1, y = −x + 7의 교점의 좌표를 구하여라.", "Find the coordinates of the intersection of y = x + 1 and y = −x + 7.", "求直线 y = x + 1 与 y = −x + 7 的交点坐标。"],
      ["두 직선의 함숫값이 같은 곳을 찾습니다. x + 1 = −x + 7로 놓습니다.", "Both lines have the same y-value at their intersection. Set x + 1 = −x + 7.", "交点处两条直线的纵坐标相同，所以令 x + 1 = −x + 7。"],
      ["두 식을 정리하면 2x = 6이므로 x = 3입니다. 그래프에 x = 3인 위치를 표시합니다.", "Simplify to 2x = 6, so x = 3. Mark this x-value on the graph.", "整理得 2x = 6，所以 x = 3。在图上标出 x = 3 的位置。"],
      ["첫 번째 식에 x = 3을 대입하면 y = 4입니다. 두 번째 식에서도 y = 4이므로 교점은 (3, 4)입니다.", "At x = 3 the first line gives y = 4. The second does too, so the intersection is (3, 4).", "把 x = 3 代入第一个式子得 y = 4。第二个式子也得 y = 4，所以交点是 (3, 4)。"]
    ],
    absolute: [
      ["|x − 2| + |x − 8|의 최솟값을 구하여라.", "Find the minimum of |x − 2| + |x − 8|.", "求 |x − 2| + |x − 8| 的最小值。"],
      ["두 절댓값은 x에서 2와 8까지의 거리입니다.", "These are the distances from x to 2 and 8.", "两个绝对值分别表示 x 到 2 和 8 的距离。"],
      ["x가 2와 8 사이에 있으면 거리의 합이 2와 8 사이의 거리와 같습니다.", "Between 2 and 8 their sum is exactly the distance from 2 to 8.", "当 x 在 2 与 8 之间时，两段距离之和恰好等于 2 到 8 的距离。"],
      ["구간 밖에서는 합이 더 크므로 최솟값은 6입니다.", "Outside that interval the sum is larger, so the minimum is 6.", "区间外距离之和更大，所以最小值为 6。"]
    ],
    remainder: [
      ["3의 2026제곱을 7로 나눈 나머지를 구하여라.", "Find the remainder when 3 to the power of 2026 is divided by 7.", "求 3 的 2026 次幂除以 7 的余数。"],
      ["거듭제곱을 차례로 계산해 나머지만 적으면 3, 2, 6, 4, 5, 1이 됩니다.", "The first six remainders are 3, 2, 6, 4, 5, 1.", "前六项余数为 3、2、6、4、5、1。"],
      ["이후 같은 순서가 반복됩니다. 2026을 6으로 나눈 나머지는 4입니다.", "The cycle repeats. Dividing 2026 by 6 gives remainder 4.", "以后按同样的顺序循环。2026 除以 6 余 4。"],
      ["주기의 네 번째 값인 4가 답입니다.", "The fourth value of the cycle is 4.", "循环的第四项为 4。"]
    ],
    tangent: [
      ["점 P에서 원 O에 그은 두 접선의 접점이 A, B이다. OP = 13, OA = 5일 때 PA = PB임을 보이고 그 길이를 구하여라.",
        "Tangents from P touch circle O at A and B. Given OP = 13 and OA = 5, show PA = PB and find their length.",
        "点 P 引圆 O 的两条切线，切点为 A、B。已知 OP = 13，OA = 5，证明 PA = PB 并求其长。"],
      ["접점 A, B에서 반지름과 접선이 서로 수직입니다.", "Each radius is perpendicular to its tangent at A and B.", "在 A、B 两个切点处，半径与切线垂直。"],
      ["두 직각삼각형은 빗변 OP와 반지름의 길이가 같으므로 합동입니다.", "The right triangles share hypotenuse OP and have equal radii as legs, so they are congruent.", "两个直角三角形有公共斜边 OP，且半径相等，所以全等。"],
      ["피타고라스 정리에서 PA² = 169 − 25 = 144이므로 두 길이는 12입니다.", "The Pythagorean theorem gives PA² = 169 − 25 = 144, so both lengths are 12.", "由勾股定理，PA² = 169 − 25 = 144，所以两段切线长都是 12。"]
    ],
    complement: [
      ["원 위에 놓인 6개의 점 중 서로 이웃하지 않는 두 점을 고르는 방법의 수를 구하여라.", "How many non-adjacent pairs can be chosen from six points on a circle?", "圆周上有 6 个点。选两个不相邻的点，有多少种选法？"],
      ["6개 중 두 점을 고르는 방법은 15가지입니다.", "There are 15 unordered pairs in total.", "选两个点共有 15 种选法。"],
      ["원 위에서 이웃한 점의 쌍은 6가지입니다. 마지막 점과 첫 점도 이웃합니다.", "There are six adjacent pairs, including the last and first points.", "相邻的点有 6 对，最后一个点和第一个点也相邻。"],
      ["전체 15가지에서 이웃한 6가지를 빼면 9가지입니다.", "Subtract 6 from 15 to get 9.", "从 15 种中减去 6 种，得到 9 种。"]
    ]
  };

  Object.entries(window.GFIELDKMOSkillLessons || {}).forEach(([id, item]) => {
    lessons[id] = lesson(item.area, item.title, item.principle, item.inkLocales || item.ink, item.answer,
      item.tasks, item.reasons, item.sketch);
    examples[id] = item.worked;
  });

  function linkedConcept(exam, form, question) {
    return window.GFIELDKMOQuestionMap?.linkedConcept(exam, form, question) || null;
  }

  window.GFIELDKMOConcepts = { lessons, examples, linkedConcept };
}());
