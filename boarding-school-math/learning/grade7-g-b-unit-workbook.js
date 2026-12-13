(function (root, factory) {
  const core = typeof module === "object" && module.exports
    ? require("./grade7-geometry-workbook-core.js")
    : root && root.GFIELDGrade7GeometryWorkbookCore;
  if (!core || typeof core.makeUnit !== "function") throw new Error("G7_GB_GEOMETRY_WORKBOOK_CORE_MISSING");
  const workbook = factory(core);
  if (typeof module === "object" && module.exports) module.exports = workbook;
  if (root) root.GFIELDGrade7GBUnitWorkbook = workbook;
})(typeof window !== "undefined" ? window : globalThis, function (core) {
  "use strict";

  const tr = (ko, en, zh) => [ko, en, zh];
  const circleCircumference = "C = 2πr";
  const circleArea = "A = πr²";

  const practices = [];
  const rechecks = [];

  function choice(ko, en, zh) { return tr(ko, en, zh); }
  function item(idValue, standard, prompt, choices, answer, hint, solution, visual) {
    const result = { id: idValue, standard, prompt, choices, answer, hint, solution };
    if (visual) result.visual = visual;
    return result;
  }
  function addPractice(value) { practices.push(value); }
  function addRecheck(value) { rechecks.push(value); }

  addPractice(item(
    "g7gb-01", "7.G.B.4",
    tr(
      "반지름이 6 cm인 원의 둘레를 구하세요. 답에 π와 단위를 쓰세요.",
      "A circle has radius 6 cm. Find its circumference. Include π and the unit.",
      "一个圆的半径是6 cm。求它的周长，并写出π和单位。"
    ),
    [
      choice("6π cm", "6π cm", "6π cm"),
      choice("12π cm", "12π cm", "12π cm"),
      choice("36π cm", "36π cm", "36π cm"),
      choice("12π cm²", "12π cm²", "12π cm²")
    ], 1,
    tr(
      "둘레에는 지름의 두 배가 되는 반지름을 사용해요. 먼저 지름을 구한 다음 원의 둘레 공식을 적용하세요.",
      "Use the radius to find the diameter, which is twice as long. Then apply the circumference formula.",
      "直径是半径的两倍。先求直径，再使用圆的周长公式。"
    ),
    tr(
      "지름은 2 × 6 = 12 cm입니다. C = πd에 대입하면 둘레는 12π cm입니다.",
      "The diameter is 2 × 6 = 12 cm. Substituting in C = πd gives circumference 12π cm.",
      "直径为2 × 6 = 12 cm。代入C = πd，周长为12π cm。"
    ),
    "circle-radius"
  ));

  addPractice(item(
    "g7gb-02", "7.G.B.4",
    tr(
      "지름이 10 cm인 원의 넓이를 구하세요. 답에 π와 단위를 쓰세요.",
      "A circle has diameter 10 cm. Find its area. Include π and the unit.",
      "一个圆的直径是10 cm。求它的面积，并写出π和单位。"
    ),
    [
      choice("25π cm²", "25π cm²", "25π cm²"),
      choice("10π cm", "10π cm", "10π cm"),
      choice("25π cm", "25π cm", "25π cm"),
      choice("100π cm²", "100π cm²", "100π cm²")
    ], 0,
    tr(
      "넓이 공식에는 지름이 아니라 반지름을 제곱해 넣어요. 지름을 반으로 나눈 뒤 제곱하세요.",
      "The area formula uses the square of the radius, not the diameter. Halve the diameter before squaring.",
      "面积公式使用半径的平方，而不是直径的平方。先把直径除以2，再平方。"
    ),
    tr(
      "반지름은 10 ÷ 2 = 5 cm입니다. A = πr²에서 r = 5이므로 넓이는 25π cm²입니다.",
      "The radius is 10 ÷ 2 = 5 cm. In A = πr², substituting r = 5 gives 25π cm².",
      "半径为10 ÷ 2 = 5 cm。在A = πr²中代入r = 5，面积为25π cm²。"
    ),
    "circle-diameter"
  ));

  addPractice(item(
    "g7gb-03", "7.G.B.4",
    tr(
      "한 원의 둘레가 14π cm입니다. 이 원의 반지름과 넓이는 얼마인가요?",
      "A circle has circumference 14π cm. What are its radius and area?",
      "一个圆的周长是14π cm。它的半径和面积分别是多少？"
    ),
    [
      choice("반지름 14 cm, 넓이 196π cm²", "radius 14 cm; area 196π cm²", "半径14 cm；面积196π cm²"),
      choice("반지름 7 cm, 넓이 14π cm²", "radius 7 cm; area 14π cm²", "半径7 cm；面积14π cm²"),
      choice("반지름 14 cm, 넓이 49π cm²", "radius 14 cm; area 49π cm²", "半径14 cm；面积49π cm²"),
      choice("반지름 7 cm, 넓이 49π cm²", "radius 7 cm; area 49π cm²", "半径7 cm；面积49π cm²")
    ], 3,
    tr(
      "둘레 공식에서 반지름을 먼저 찾아요. 그 값을 넓이 공식에 다시 넣으세요.",
      "Use the circumference formula to find the radius first. Then use that radius in the area formula.",
      "先用周长公式求半径，再把半径代入面积公式。"
    ),
    tr(
      "C = 2πr = 14π이므로 r = 7 cm입니다. 따라서 A = π × 7² = 49π cm²입니다.",
      "Since C = 2πr = 14π, r = 7 cm. Then A = π × 7² = 49π cm².",
      "因为C = 2πr = 14π，所以r = 7 cm。再求A = π × 7² = 49π cm²。"
    )
  ));

  addPractice(item(
    "g7gb-04", "7.G.B.5",
    tr("두 직선이 O에서 만납니다. 표시된 72°와 마주 보는 각의 크기 x를 구하세요.", "Two lines intersect at O. Find x, the angle opposite the marked 72° angle.", "两条直线交于O。求与标出的72°角相对的角x。"),
    [choice("72°", "72°", "72°"), choice("108°", "108°", "108°"), choice("36°", "36°", "36°"), choice("144°", "144°", "144°")], 0,
    tr("마주 보는 두 각은 맞꼭지각입니다. 두 각의 크기를 비교해 보세요.", "The two opposite angles are vertical angles. Compare their measures.", "这两个相对的角是对顶角。比较它们的度数。"),
    tr("맞꼭지각의 크기는 같습니다. 따라서 x = 72°입니다.", "Vertical angles have equal measure, so x = 72°.", "对顶角相等，所以x = 72°。"),
    "vertical-angles"
  ));

  addPractice(item(
    "g7gb-05", "7.G.B.5",
    tr("직각을 두 각으로 나눴습니다. 한 각은 35°이고 다른 각은 (2x + 5)°입니다. x를 구하세요.", "A right angle is split into angles of 35° and (2x + 5)°. Find x.", "一个直角被分成35°和(2x + 5)°两个角。求x。"),
    [choice("20", "20", "20"), choice("25", "25", "25"), choice("30", "30", "30"), choice("55", "55", "55")], 1,
    tr("두 각의 합은 90°입니다. 35°를 90°에서 빼서 식을 세워 보세요.", "The two angles add to 90°. Subtract 35° from 90° to set up an equation.", "两个角的和是90°。用90°减去35°，再列方程。"),
    tr("35 + (2x + 5) = 90입니다. 2x = 50이므로 x = 25입니다. 두 번째 각은 2 × 25 + 5 = 55°로, 그림의 실제 크기와 맞습니다.",
    "The equation is 35 + (2x + 5) = 90. Thus 2x = 50 and x = 25. The second angle is 2 × 25 + 5 = 55°, matching the drawing.",
    "方程为35 + (2x + 5) = 90。所以2x = 50，x = 25。另一个角为2 × 25 + 5 = 55°，与图中实际大小相符。"
    ),
    "right-angle-split"
  ));

  addPractice(item(
    "g7gb-06", "7.G.B.5",
    tr("한 직선 위의 이웃한 두 각의 크기가 (2x + 10)°와 (x + 20)°입니다. x를 구하세요.", "Adjacent angles on a straight line measure (2x + 10)° and (x + 20)°. Find x.", "一条直线上的两个邻角分别是(2x + 10)°和(x + 20)°。求x。"),
    [choice("50", "50", "50"), choice("40", "40", "40"), choice("45", "45", "45"), choice("60", "60", "60")], 0,
    tr("직선 위의 이웃한 두 각의 합은 180°입니다. 두 식을 더해 180과 같게 놓으세요.", "Adjacent angles on a straight line sum to 180°. Add the expressions and set the sum equal to 180.", "直线上的两个邻角之和是180°。把两个代数式相加并令其等于180。"),
    tr("(2x + 10) + (x + 20) = 180입니다. 3x + 30 = 180에서 x = 50입니다. 두 각은 각각 110°와 70°입니다.",
    "Set (2x + 10) + (x + 20) = 180. Then 3x + 30 = 180, so x = 50. The two angles measure 110° and 70°.",
    "列出(2x + 10) + (x + 20) = 180。于是3x + 30 = 180，所以x = 50。两个角分别为110°和70°。"
    ),
    "linear-pair"
  ));

  addPractice(item(
    "g7gb-07", "7.G.B.6",
    tr("가로 10 cm, 세로 8 cm인 직사각형의 오른쪽 위에서 가로 4 cm, 세로 3 cm인 직사각형을 잘라 냈습니다. 남은 ㄱ자 모양의 넓이를 구하세요.", "A 4 cm by 3 cm rectangle is removed from the upper-right corner of a 10 cm by 8 cm rectangle. Find the remaining L-shaped area.", "从一个长10 cm、宽8 cm的长方形右上角剪去一个长4 cm、宽3 cm的小长方形。求剩下的L形图形面积。"),
    [
      choice("56 cm²", "56 cm²", "56 cm²"),
      choice("72 cm²", "72 cm²", "72 cm²"),
      choice("68 cm²", "68 cm²", "68 cm²"),
      choice("80 cm²", "80 cm²", "80 cm²")
    ], 2,
    tr("큰 직사각형의 넓이에서 잘라 낸 작은 직사각형의 넓이를 빼세요. 두 넓이의 단위를 확인하세요.", "Subtract the removed rectangle's area from the large rectangle's area. Check the units of both areas.", "用大长方形的面积减去剪去的小长方形面积，并检查面积单位。"),
    tr("큰 직사각형은 10 × 8 = 80 cm²입니다. 잘라 낸 부분은 4 × 3 = 12 cm²입니다. 남은 넓이는 80 − 12 = 68 cm²입니다.",
      "The large rectangle has area 10 × 8 = 80 cm². The removed part has area 4 × 3 = 12 cm². The remaining area is 80 − 12 = 68 cm².",
      "大长方形面积为10 × 8 = 80 cm²。剪去部分的面积为4 × 3 = 12 cm²。剩余面积为80 − 12 = 68 cm²。"
    ),
    "l-shape"
  ));

  addPractice(item(
    "g7gb-08", "7.G.B.6",
    tr("가로 8 cm, 세로 6 cm, 높이 5 cm인 닫힌 직육면체의 겉넓이를 구하세요.", "Find the surface area of a closed rectangular prism that is 8 cm by 6 cm by 5 cm.", "求一个长8 cm、宽6 cm、高5 cm的封闭长方体的表面积。"),
    [
      choice("188 cm²", "188 cm²", "188 cm²"),
      choice("240 cm²", "240 cm²", "240 cm²"),
      choice("376 cm²", "376 cm²", "376 cm²"),
      choice("236 cm²", "236 cm²", "236 cm²")
    ], 3,
    tr("서로 마주 보는 면은 크기가 같습니다. 세 가지 직사각형 면의 넓이를 각각 구하고 두 배 하세요.", "Opposite faces have equal areas. Find the areas of the three rectangular face pairs, then double their sum.", "相对的面面积相等。分别求三种长方形面的面积，再把总和乘2。"),
    tr("세 쌍의 면 넓이는 8 × 6 = 48, 8 × 5 = 40, 6 × 5 = 30 cm²입니다. 겉넓이는 2(48 + 40 + 30) = 236 cm²입니다.",
      "The three face areas are 8 × 6 = 48, 8 × 5 = 40, and 6 × 5 = 30 cm². Thus the surface area is 2(48 + 40 + 30) = 236 cm².",
      "三组面的面积分别为8 × 6 = 48、8 × 5 = 40和6 × 5 = 30 cm²。因此表面积为2(48 + 40 + 30) = 236 cm²。"
    ),
    "cuboid-surface"
  ));

  addPractice(item(
    "g7gb-09", "7.G.B.6",
    tr("밑면이 두 직각변 3 cm와 4 cm인 삼각기둥의 길이는 7 cm입니다. 이 삼각기둥의 부피를 구하세요.", "A triangular prism is 7 cm long. Its triangular base is a right triangle with legs 3 cm and 4 cm. Find the volume.", "一个三角柱长7 cm，三角形底面是两条直角边分别为3 cm和4 cm的直角三角形。求它的体积。"),
    [choice("21 cm³", "21 cm³", "21 cm³"), choice("42 cm³", "42 cm³", "42 cm³"), choice("84 cm³", "84 cm³", "84 cm³"), choice("168 cm³", "168 cm³", "168 cm³")], 1,
    tr("삼각기둥의 부피는 삼각형 밑면의 넓이에 기둥의 길이를 곱해요. 먼저 직각삼각형의 넓이를 구하세요.", "A prism's volume is the area of its triangular base times its length. Find the right-triangle area first.", "棱柱的体积等于三角形底面积乘棱柱长度。先求直角三角形的面积。"),
    tr("밑면의 넓이는 1/2 × 3 × 4 = 6 cm²입니다. 부피는 6 × 7 = 42 cm³입니다.",
    "The base area is 1/2 × 3 × 4 = 6 cm². The volume is 6 × 7 = 42 cm³.",
    "底面积为1/2 × 3 × 4 = 6 cm²。体积为6 × 7 = 42 cm³。"
    ),
    "triangular-prism"
  ));

  addRecheck(item(
    "g7gb-r01", "7.G.B.4",
    tr("반지름이 4 cm인 원의 둘레를 구하세요. 답에 π와 단위를 쓰세요.", "A circle has radius 4 cm. Find its circumference. Include π and the unit.", "一个圆的半径是4 cm。求它的周长，并写出π和单位。"),
    [choice("4π cm", "4π cm", "4π cm"), choice("16π cm²", "16π cm²", "16π cm²"), choice("8π cm", "8π cm", "8π cm"), choice("8π cm²", "8π cm²", "8π cm²")], 2,
    tr("반지름을 두 배 하면 지름입니다. 둘레는 지름에 π를 곱해 구해요.", "Double the radius to get the diameter. Multiply the diameter by π for circumference.", "直径是半径的两倍。周长等于直径乘π。"),
    tr("지름은 2 × 4 = 8 cm입니다. C = πd이므로 둘레는 8π cm입니다.", "The diameter is 2 × 4 = 8 cm. Since C = πd, the circumference is 8π cm.", "直径为2 × 4 = 8 cm。因为C = πd，周长为8π cm。"),
    "circle-radius-recheck"
  ));

  addRecheck(item(
    "g7gb-r02", "7.G.B.5",
    tr("직선 위의 이웃한 두 각이 63°와 x°입니다. x를 구하세요.", "Adjacent angles on a straight line are 63° and x°. Find x.", "一条直线上的两个邻角分别是63°和x°。求x。"),
    [choice("107°", "107°", "107°"), choice("63°", "63°", "63°"), choice("127°", "127°", "127°"), choice("117°", "117°", "117°")], 3,
    tr("직선 위의 두 각은 보각이므로 합이 180°입니다.", "The two angles form a linear pair, so their measures add to 180°.", "这两个角组成平角的一部分，度数之和为180°。"),
    tr("63 + x = 180이므로 x = 117°입니다.", "Since 63 + x = 180, x = 117°.", "因为63 + x = 180，所以x = 117°。"),
    "linear-pair-recheck"
  ));

  addRecheck(item(
    "g7gb-r03", "7.G.B.6",
    tr("가로 7 cm, 세로 4 cm, 높이 3 cm인 직육면체의 부피를 구하세요.", "Find the volume of a rectangular prism that is 7 cm by 4 cm by 3 cm.", "求一个长7 cm、宽4 cm、高3 cm的长方体的体积。"),
    [choice("84 cm³", "84 cm³", "84 cm³"), choice("56 cm³", "56 cm³", "56 cm³"), choice("42 cm³", "42 cm³", "42 cm³"), choice("168 cm³", "168 cm³", "168 cm³")], 0,
    tr("직육면체의 부피는 가로, 세로, 높이를 모두 곱해요. 세 변의 단위를 곱한 단위를 사용하세요.", "Multiply the length, width, and height. The volume unit is the product of three length units.", "长方体的体积等于长、宽、高相乘。体积单位是三个长度单位相乘。"),
    tr("7 × 4 × 3 = 84입니다. 세 길이를 곱했으므로 부피의 단위는 cm³이고, 부피는 84 cm³입니다.", "7 × 4 × 3 = 84. Multiplying three lengths gives cubic centimeters, so the volume is 84 cm³.", "7 × 4 × 3 = 84。三个长度相乘，单位是立方厘米，所以体积为84 cm³。"),
    "cuboid-volume-recheck"
  ));

  const concepts = [
    {
      title: tr("원의 둘레와 넓이", "Circumference and area of a circle", "圆的周长与面积"),
      body: tr(
        "원의 둘레는 지름에 π를 곱한 값입니다. 지름은 반지름의 두 배이므로 " + circleCircumference + "입니다. 같은 크기의 부채꼴을 번갈아 뒤집어 놓고 조각을 더 잘게 나누면 배열이 직사각형에 가까워집니다. 가로는 둘레의 절반, 세로는 반지름에 가까워집니다. 두 길이의 곱인 (C)/2 × r에 C = 2πr을 대입해 원의 넓이를 구하면 " + circleArea + "입니다.",
        "The circumference is π times the diameter. The diameter is twice the radius, so " + circleCircumference + ". Arrange equal sectors alternately pointing up and down. With finer sectors, the shape gets closer to a rectangle with length half the circumference and height equal to the radius. Substituting C = 2πr into (C)/2 × r gives the area " + circleArea + ".",
        "圆的周长等于直径乘以π。直径是半径的两倍，所以" + circleCircumference + "。把大小相同的扇形交替向上和向下排列。扇形分得越细，图形越接近长为周长的一半、宽为半径的长方形。把C = 2πr代入(C)/2 × r，就得到圆的面积" + circleArea + "。"
      ),
      example: tr(
        "지름이 10 cm라면 반지름은 5 cm입니다. 둘레는 π × 10 = 10π cm이고, 넓이는 π × 5² = 25π cm²입니다.",
        "If the diameter is 10 cm, the radius is 5 cm. The circumference is π × 10 = 10π cm, and the area is π × 5² = 25π cm².",
        "若直径为10 cm，半径就是5 cm。周长为π × 10 = 10π cm，面积为π × 5² = 25π cm²。"
      )
    },
    {
      title: tr("각의 관계와 방정식", "Angle relationships and equations", "角的关系与方程"),
      body: tr(
        "맞꼭지각은 크기가 같습니다. 직각을 이루는 두 각은 합이 90°이고, 직선 위의 이웃한 두 각은 합이 180°입니다. 그림에서 알려진 각과 구하려는 각을 식으로 나타내세요. 각의 크기가 음수가 되거나, 두 이웃한 각의 합이 90° 또는 180°와 맞지 않으면 식을 다시 확인합니다.",
        "Vertical angles have equal measure. Two angles that form a right angle sum to 90°, and adjacent angles on a straight line sum to 180°. Translate the given and unknown angles into an equation. Check the equation if it gives a negative angle or fails to match 90° or 180°.",
        "对顶角相等。组成直角的两个角之和为90°，直线上的两个邻角之和为180°。把已知角和未知角写成方程。如果得到负角，或和不等于90°或180°，就重新检查方程。"
      ),
      example: tr(
        "한 직선 위의 이웃한 각이 63°와 x°라면 63 + x = 180, x = 117°입니다.",
        "If adjacent angles on a line are 63° and x°, then 63 + x = 180, x = 117°.",
        "若直线上的两个邻角为63°和x°，则63 + x = 180, x = 117°。"
      )
    },
    {
      title: tr("도형의 넓이와 부피", "Area and volume of figures", "图形的面积与体积"),
      body: tr(
        "합성된 평면 도형은 겹치지 않는 도형으로 나누거나, 큰 도형에서 잘라 낸 부분을 빼서 넓이를 구합니다. 겉넓이는 입체도형의 모든 면의 넓이를 더한 값입니다. 각기둥의 부피는 밑면의 넓이에 높이를 곱해 구합니다. 넓이는 cm²처럼 제곱 단위, 부피는 cm³처럼 세제곱 단위로 씁니다.",
        "Find the area of a composite plane figure by splitting it into non-overlapping pieces or subtracting a removed part from a larger figure. Surface area is the sum of the outside face areas. The volume of a prism is its base area times its perpendicular height. Use square units such as cm² for area and cubic units such as cm³ for volume.",
        "求组合平面图形的面积，可以把它分成互不重叠的小图形，也可以用大图形面积减去剪去部分。表面积是所有外表面的面积之和。棱柱的体积等于底面积乘高。面积用cm²等平方单位，体积用cm³等立方单位。"
      ),
      example: tr(
        "가로 8 cm, 세로 6 cm, 높이 5 cm인 직육면체의 겉넓이는 2(8 × 6 + 8 × 5 + 6 × 5) = 236 cm²입니다. 부피는 8 × 6 × 5 = 240 cm³입니다.",
        "For a rectangular prism 8 cm by 6 cm by 5 cm, the surface area is 2(8 × 6 + 8 × 5 + 6 × 5) = 236 cm². Its volume is 8 × 6 × 5 = 240 cm³.",
        "一个长8 cm、宽6 cm、高5 cm的长方体，表面积为2(8 × 6 + 8 × 5 + 6 × 5) = 236 cm²，体积为8 × 6 × 5 = 240 cm³。"
      )
    }
  ];

  const STRANDS = {
    "7.G.B.4": tr("원의 둘레와 넓이", "Circumference and area of circles", "圆的周长与面积"),
    "7.G.B.5": tr("각의 관계와 방정식", "Angle relationships and equations", "角的关系与方程"),
    "7.G.B.6": tr("합성 도형의 넓이와 입체도형", "Composite areas and three-dimensional figures", "组合图形面积与立体图形")
  };
  const CONFIG = {
    cluster: "7.G.B",
    range: "7.G.B.4–6",
    title: tr("7.G.B 기하 측정 워크북", "7.G.B Geometry and Measurement Workbook", "7.G.B 几何与测量练习册"),
    subtitle: tr("원의 둘레와 넓이를 설명하고, 각의 관계를 방정식으로 나타내며, 평면·입체 도형의 넓이와 부피를 구해요.", "Explain circle circumference and area, model angle relationships with equations, and find areas and volumes of plane and solid figures.", "解释圆的周长与面积，用方程表示角的关系，并求平面图形的面积与立体图形的体积。"),
    concepts,
    strands: STRANDS,
    practice: practices,
    recheck: rechecks,
    teacherObservation: tr(
      "풀이 과정을 종이에 적게 하세요. 원은 반지름과 지름을 구별하고, 부채꼴을 잘게 나누어 넓이 공식의 근거를 설명하는지 살펴보세요. 각 문제에서는 맞꼭지각·직각·직선각의 관계를 정확한 방정식으로 옮기는지 확인하세요. 평면 넓이·겉넓이에는 cm², 부피에는 cm³처럼 차원에 맞는 단위를 쓰는지도 기록하세요.",
      "Have learners show their reasoning on paper. Check that they distinguish a circle's radius from its diameter and can explain the area formula by arranging finer sectors. For angle problems, observe whether they translate vertical-angle, right-angle, and straight-angle relationships into correct equations. Record whether they use dimensionally appropriate units, such as cm² for area or surface area and cm³ for volume.",
      "让学生在纸上写出推理过程。检查他们能否区分圆的半径和直径，并通过把扇形分得更细、重新排列来解释面积公式。角的问题中，观察他们能否把对顶角、直角和直线角的关系准确地写成方程。还要记录单位是否符合量纲，例如面积和表面积用cm²，体积用cm³。"
    ),
    reflection: tr("기하의 관계를 그림과 식으로 설명하기", "Explain a geometric relationship with a diagram and equation", "用图形和方程解释几何关系"),
    reflectionPrompt: tr(
      "종이에 원의 반지름과 지름을 표시하고, 같은 크기의 부채꼴을 번갈아 배열해 넓이 공식을 설명하세요. 이어서 각의 관계 한 가지를 골라 그림과 방정식으로 나타내세요. 마지막으로 합성 도형 또는 입체도형의 넓이·부피를 구하고 단위가 cm²인지 cm³인지 설명하세요.",
      "On paper, mark a circle's radius and diameter, then explain its area formula by arranging equal sectors in alternating directions. Choose one angle relationship and represent it with a diagram and equation. Finally, find the area or volume of a composite or solid figure and explain why the unit is cm² or cm³.",
      "在纸上标出圆的半径和直径，再把大小相同的扇形交替排列，以此解释圆的面积公式。选择一种角的关系，用图形和方程表示。最后求一个组合图形或立体图形的面积或体积，并说明单位为什么是cm²或cm³。"
    ),
    renderVisual
  };

  function local(value, locale) {
    if (locale === "ko") return value[0];
    if (locale === "zh-Hans") return value[2];
    return value[1];
  }
  function esc(value) {
    return String(value).replace(/[&<>\"]/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;" })[character]);
  }
  function svg(content, label, viewBox) {
    return '<svg viewBox="' + (viewBox || "0 0 320 220") + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:460px;margin:auto">' +
      '<style>.g7gb-shape{fill:#f5f7f4;stroke:#52665f;stroke-width:2}.g7gb-line{fill:none;stroke:#52665f;stroke-width:2;stroke-linecap:round}.g7gb-light{fill:none;stroke:#96a59f;stroke-width:1.3}.g7gb-dim{fill:#52665f;font:14px sans-serif}.g7gb-point{fill:#263a34;font:13px sans-serif}.g7gb-center{fill:#263a34;stroke:#fff;stroke-width:1.5}</style>' + content + '</svg>';
  }
  function line(x1, y1, x2, y2, cls) {
    return '<line class="' + (cls || "g7gb-line") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }
  function text(x, y, value, cls, anchor) {
    return '<text class="' + (cls || "g7gb-dim") + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '">' + esc(value) + '</text>';
  }
  function circleVisual(itemValue, locale) {
    const recheck = itemValue.id === "g7gb-r01";
    const radius = recheck ? 4 : 6;
    const cx = 145, cy = 112, r = 66;
    const label = recheck
      ? local(tr("반지름 4 cm가 표시된 원", "Circle with the given 4 cm radius", "标出已知半径4 cm的圆"), locale)
      : itemValue.id === "g7gb-01"
        ? local(tr("반지름 6 cm가 표시된 원", "Circle with the given 6 cm radius", "标出已知半径6 cm的圆"), locale)
        : local(tr("중심과 지름 10 cm가 표시된 원", "Circle with its center and given 10 cm diameter", "标出圆心和已知直径10 cm的圆"), locale);
    let body = '<circle class="g7gb-shape" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    if (itemValue.id === "g7gb-02") {
      body += line(cx - r, cy, cx + r, cy, "g7gb-line");
      body += text(cx, cy + 22, "10 cm", "g7gb-dim");
    } else {
      const radial = r / Math.sqrt(2);
      body += line(cx, cy, cx + radial, cy - radial, "g7gb-line");
      body += text(cx + radial * 0.48 + 14, cy - radial * 0.48 + 13, radius + " cm", "g7gb-dim");
    }
    body += '<circle class="g7gb-center" cx="' + cx + '" cy="' + cy + '" r="3.8"/>';
    return svg(body, label, "0 0 290 220");
  }
  function figureKit() {
    if (typeof window !== "undefined" && window.HSE_FIGURE_KIT) return window.HSE_FIGURE_KIT;
    if (typeof globalThis !== "undefined" && globalThis.HSE_FIGURE_KIT) return globalThis.HSE_FIGURE_KIT;
    return null;
  }
  function ray(v, angle, length) {
    const radians = angle * Math.PI / 180;
    return [v[0] + length * Math.cos(radians), v[1] - length * Math.sin(radians)];
  }
  function angleText(itemValue, locale) {
    const words = {
      "g7gb-04": tr("각의 크기 72도와 맞꼭지각 x", "A 72-degree angle and its vertical angle x", "72度角及其对顶角x"),
      "g7gb-05": tr("직각을 35도와 2x 더하기 5도인 두 각으로 나눈 그림", "A right angle split into 35 degrees and 2x plus 5 degrees", "一个直角分成35度和2x加5度两个角"),
      "g7gb-06": tr("직선 위의 (2x+10)°와 (x+20)°인 이웃한 두 각", "A linear pair labeled (2x+10)° and (x+20)°", "标有(2x+10)°和(x+20)°的平角邻角"),
      "g7gb-r02": tr("직선 위의 63°와 x°인 이웃한 두 각", "A linear pair labeled 63 degrees and x degrees", "直线上的63°与x°两个邻角")
    };
    return local(words[itemValue.id], locale);
  }
  function angleVisual(itemValue, locale) {
    const kit = figureKit();
    let v, rays, marks = "", labels = "";
    if (itemValue.id === "g7gb-04") {
      v = [160, 112];
      const ends = [0, 72, 180, 252].map(angle => ray(v, angle, 100));
      rays = ends.map(point => line(v[0], v[1], point[0].toFixed(1), point[1].toFixed(1))).join("");
      labels = text(148, 101, "O", "g7gb-point");
      if (kit) {
        marks += kit.angleMark({ v, from: 0, to: 72, label: "72°", r: 25, font: 12 });
        marks += kit.angleMark({ v, from: 180, to: 252, label: "x°", r: 25, font: 12 });
      } else {
        labels = text(160, 98, "O", "g7gb-point", "start") + text(274, 107, "A", "g7gb-point") + text(180, 4, "B", "g7gb-point") + text(51, 120, "C", "g7gb-point") + text(141, 218, "D", "g7gb-point");
      }
    } else if (itemValue.id === "g7gb-05") {
      v = [96, 162];
      const directions = [0, 35, 90];
      rays = directions.map(angle => { const end = ray(v, angle, 128); return line(v[0], v[1], end[0].toFixed(1), end[1].toFixed(1)); }).join("");
      if (kit) {
        marks += kit.rightMark({ v, a: 0, b: 90, size: 10 });
        marks += kit.angleMark({ v, from: 0, to: 35, label: "35°", r: 19, font: 11 });
        marks += kit.angleMark({ v, from: 35, to: 90, label: "(2x+5)°", r: 22, font: 11 });
      } else {
        labels = text(84, 180, "O", "g7gb-point") + text(238, 166, "A", "g7gb-point") + text(210, 87, "B", "g7gb-point") + text(95, 24, "C", "g7gb-point");
      }
    } else if (itemValue.id === "g7gb-r02") {
      v = [158, 133];
      const ends = [0, 63, 180].map(angle => ray(v, angle, 114));
      rays = ends.map(point => line(v[0], v[1], point[0].toFixed(1), point[1].toFixed(1))).join("");
      if (kit) {
        marks += kit.angleMark({ v, from: 0, to: 63, label: "63°", r: 24, font: 12 });
        marks += kit.angleMark({ v, from: 63, to: 180, label: "x°", r: 24, font: 12 });
      } else {
        labels = text(158, 154, "O", "g7gb-point", "start") + text(283, 138, "A", "g7gb-point") + text(211, 22, "B", "g7gb-point") + text(32, 138, "C", "g7gb-point");
      }
    } else {
      v = [160, 150];
      const ends = [0, 110, 180].map(angle => ray(v, angle, 123));
      rays = ends.map(point => line(v[0], v[1], point[0].toFixed(1), point[1].toFixed(1))).join("");
      if (kit) {
        marks += kit.angleMark({ v, from: 0, to: 110, label: "(2x+10)°", r: 24, font: 11 });
        marks += kit.angleMark({ v, from: 110, to: 180, label: "(x+20)°", r: 24, font: 11 });
      } else {
        labels = text(160, 170, "O", "g7gb-point", "start") + text(295, 154, "A", "g7gb-point") + text(117, 24, "B", "g7gb-point") + text(25, 154, "C", "g7gb-point");
      }
    }
    const body = rays + marks + labels;
    return svg(body, angleText(itemValue, locale), "0 0 320 230");
  }
  function lShape(locale) {
    const label = local(tr("10 cm × 8 cm 직사각형의 오른쪽 위에서 4 cm × 3 cm 부분을 뺀 모양", "A 10 cm by 8 cm rectangle with a 4 cm by 3 cm upper-right corner removed", "从10 cm乘8 cm长方形的右上角去掉4 cm乘3 cm部分后的图形"), locale);
    const body = [
      '<path class="g7gb-shape" d="M50 40H170V100H250V200H50Z"/>',
      line(50, 219, 250, 219, "g7gb-light"), line(50, 205, 50, 224, "g7gb-light"), line(250, 205, 250, 224, "g7gb-light"), text(150, 214, "10 cm"),
      line(30, 40, 30, 200, "g7gb-light"), line(32, 40, 46, 40, "g7gb-light"), line(32, 200, 46, 200, "g7gb-light"), text(19, 124, "8 cm"),
      line(170, 116, 250, 116, "g7gb-light"), line(170, 101, 170, 120, "g7gb-light"), line(250, 101, 250, 120, "g7gb-light"), text(210, 135, "4 cm"),
      line(267, 40, 267, 100, "g7gb-light"), line(253, 40, 272, 40, "g7gb-light"), line(253, 100, 272, 100, "g7gb-light"), text(284, 76, "3 cm", "g7gb-dim", "start")
    ].join("");
    return svg(body, label, "0 0 320 245");
  }
  function prism(locale, triangular, recheck) {
    const label = triangular
      ? local(tr("밑면 직각삼각형의 두 변 3 cm, 4 cm와 기둥 길이 7 cm가 표시된 삼각기둥", "Triangular prism with base legs 3 cm and 4 cm and prism length 7 cm", "标出底面直角三角形两直角边3 cm、4 cm及棱柱长度7 cm的三角柱"), locale)
      : local(recheck
        ? tr("닫힌 직육면체의 세 변 7 cm, 4 cm, 3 cm", "Closed rectangular prism with dimensions 7 cm, 4 cm, and 3 cm", "标出长7 cm、宽4 cm、高3 cm的封闭长方体")
        : tr("닫힌 직육면체의 세 변 8 cm, 6 cm, 5 cm", "Closed rectangular prism with dimensions 8 cm, 6 cm, and 5 cm", "标出长8 cm、宽6 cm、高5 cm的封闭长方体"), locale);
    let body = "";
    if (triangular) {
      const A = [45, 170], B = [109, 170], C = [45, 122], dx = 89.6, dy = -67.2;
      const Ap = [A[0] + dx, A[1] + dy], Bp = [B[0] + dx, B[1] + dy], Cp = [C[0] + dx, C[1] + dy];
      body += '<path class="g7gb-shape" d="M45 170L109 170L45 122Z"/>';
      body += '<path class="g7gb-shape" d="M134.6 102.8L198.6 102.8L134.6 54.8Z"/>';
      body += line(A[0], A[1], Ap[0], Ap[1]) + line(B[0], B[1], Bp[0], Bp[1]) + line(C[0], C[1], Cp[0], Cp[1]);
      const kit = figureKit();
      if (kit) body += kit.rightMark({ v: A, a: 0, b: 90, size: 9 });
      body += text(77, 190, "4 cm") + text(37, 147, "3 cm", "g7gb-dim", "end") + text(92, 130, "7 cm");
    } else {
      const dimensions = recheck ? [7, 4, 3] : [8, 6, 5];
      const scale = 16, O = [145, 183], X = [145 + dimensions[0] * scale, 183];
      const depthOffset = dimensions[1] * scale / Math.sqrt(2), Y = [145 - depthOffset, 183 - depthOffset], Z = [145, 183 - dimensions[2] * scale];
      const XZ = [X[0], Z[1]];
      const YZ = [Y[0], Y[1] + Z[1] - O[1]];
      const XYZ = [X[0] + Y[0] - O[0], YZ[1]];
      const p = point => point.map(value => value.toFixed(1)).join(" ");
      body += '<path class="g7gb-shape" d="M' + p(O) + 'L' + p(X) + 'L' + p(XZ) + 'L' + p(Z) + 'Z"/>';
      body += '<path class="g7gb-shape" d="M' + p(O) + 'L' + p(Y) + 'L' + p(YZ) + 'L' + p(Z) + 'Z"/>';
      body += '<path class="g7gb-shape" d="M' + p(Z) + 'L' + p(XZ) + 'L' + p(XYZ) + 'L' + p(YZ) + 'Z"/>';
      body += text((O[0] + X[0]) / 2, O[1] + 23, dimensions[0] + " cm") +
        text((O[0] + Y[0]) / 2 - 8, (O[1] + Y[1]) / 2 - 1, dimensions[1] + " cm", "g7gb-dim", "end") +
        text(X[0] + 20, (X[1] + XZ[1]) / 2, dimensions[2] + " cm", "g7gb-dim", "start");
    }
    return svg(body, label, "0 0 320 235");
  }
  function renderVisual(itemValue, locale) {
    if (!itemValue || !itemValue.visual) return "";
    if (["circle-radius", "circle-diameter", "circle-radius-recheck"].includes(itemValue.visual)) return circleVisual(itemValue, locale);
    if (["vertical-angles", "right-angle-split", "linear-pair", "linear-pair-recheck"].includes(itemValue.visual)) return angleVisual(itemValue, locale);
    if (itemValue.visual === "l-shape") return lShape(locale);
    if (itemValue.visual === "cuboid-surface") return prism(locale, false);
    if (itemValue.visual === "triangular-prism") return prism(locale, true);
    if (itemValue.visual === "cuboid-volume-recheck") return prism(locale, false, true);
    return "";
  }

  const workbook = core.makeUnit(CONFIG);
  return workbook;
});
