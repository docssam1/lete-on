(function (root) {
  "use strict";
  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });
  const itemsA = [
    {
      id: "g-a-m01", standard: "7.G.A.1",
      focus: tr("지도 축척으로 실제 거리 구하기", "Finding an actual distance from a map scale", "根据地图比例尺求实际距离"),
      prompt: tr(
        "지도에서 1.5 cm는 실제 거리 12 m를 나타냅니다. 같은 축척에서 지도 위 두 지점의 거리가 5.25 cm라면 실제 거리는 얼마인가요?",
        "On a map, 1.5 cm represents an actual distance of 12 m. At the same scale, what actual distance is represented by 5.25 cm?",
        "地图上1.5 cm表示实际距离12 m。按相同比例尺，图上两地相距5.25 cm时，实际距离是多少？"
      ),
      choices: [
        tr("42 m", "42 m", "42 m"),
        tr("36 m", "36 m", "36 m"),
        tr("45 m", "45 m", "45 m"),
        tr("63 m", "63 m", "63 m")
      ],
      answer: 0,
      solution: tr(
        "5.25 ÷ 1.5 = 3.5이므로 지도 거리는 기준 거리의 3.5배입니다. 실제 거리도 12 × 3.5 = 42 m입니다. 지도 위 cm와 실제 m를 구분해 씁니다.",
        "The map distance is 5.25 ÷ 1.5 = 3.5 times the reference distance. The actual distance is 12 × 3.5 = 42 m. Keep the map centimeters and actual meters distinct.",
        "图上距离是基准距离的5.25 ÷ 1.5 = 3.5倍。实际距离为12 × 3.5 = 42 m。要区分图上的厘米和实际的米。"
      )
    },
    {
      id: "g-a-m02", standard: "7.G.A.1",
      focus: tr("축척 도면의 실제 크기와 넓이", "Actual dimensions and area from a scale drawing", "由比例尺图求实际尺寸与面积"),
      prompt: tr(
        "축척이 1:150인 도면에서 직사각형의 크기는 6 cm × 5 cm입니다. 실제 직사각형의 두 변의 길이와 넓이를 모두 바르게 나타낸 것은 무엇인가요?",
        "A rectangle measures 6 cm by 5 cm on a drawing at scale 1:150. Which choice gives both actual side lengths and the actual area correctly?",
        "比例尺为1:150的图纸上，一个长方形的尺寸是6 cm × 5 cm。哪一项正确表示了实际的两条边长和实际面积？"
      ),
      choices: [
        tr("실제 9 m × 7.5 m, 넓이 67.5 m²", "Actual dimensions 9 m × 7.5 m; area 67.5 m²", "实际尺寸9 m × 7.5 m；面积67.5 m²"),
        tr("실제 900 m × 750 m, 넓이 675,000 m²", "Actual dimensions 900 m × 750 m; area 675,000 m²", "实际尺寸900 m × 750 m；面积675,000 m²"),
        tr("실제 9 m × 7.5 m, 넓이 33.75 m²", "Actual dimensions 9 m × 7.5 m; area 33.75 m²", "实际尺寸9 m × 7.5 m；面积33.75 m²"),
        tr("실제 9 m × 7.5 m, 넓이 0.675 m²", "Actual dimensions 9 m × 7.5 m; area 0.675 m²", "实际尺寸9 m × 7.5 m；面积0.675 m²")
      ],
      answer: 0,
      solution: tr(
        "도면의 6 cm는 실제 6 × 150 = 900 cm = 9 m이고, 5 cm는 5 × 150 = 750 cm = 7.5 m입니다. 따라서 넓이는 9 × 7.5 = 67.5 m²입니다. 길이를 먼저 m로 바꾼 뒤 두 변을 곱합니다.",
        "The 6 cm drawing length represents 6 × 150 = 900 cm = 9 m; 5 cm represents 5 × 150 = 750 cm = 7.5 m. The actual area is 9 × 7.5 = 67.5 m². Convert each length to meters before multiplying.",
        "图上的6 cm表示实际6 × 150 = 900 cm = 9 m；5 cm表示实际5 × 150 = 750 cm = 7.5 m。实际面积为9 × 7.5 = 67.5 m²。先把两条边都换算成米，再相乘。"
      )
    },
    {
      id: "g-a-m03", standard: "7.G.A.1",
      focus: tr("같은 실제 길이를 새 축척으로 다시 그리기", "Redrawing the same actual length at a new scale", "按新比例尺重画同一实际长度"),
      prompt: tr(
        "축척 1:60인 도면에서 선분의 길이는 18 cm입니다. 같은 실제 길이를 축척 1:90으로 다시 그리면 새 도면의 선분 길이는 몇 cm인가요?",
        "A segment is 18 cm long on a drawing at scale 1:60. If the same actual length is redrawn at scale 1:90, how long is the segment on the new drawing?",
        "比例尺为1:60的图纸上，一条线段长18 cm。按比例尺1:90重画同一实际长度时，新图上的线段长多少cm？"
      ),
      choices: [
        tr("12 cm", "12 cm", "12 cm"),
        tr("18 cm", "18 cm", "18 cm"),
        tr("27 cm", "27 cm", "27 cm"),
        tr("30 cm", "30 cm", "30 cm")
      ],
      answer: 0,
      solution: tr(
        "처음 도면이 나타내는 실제 길이는 18 × 60 = 1,080 cm입니다. 새 도면에서는 1,080 ÷ 90 = 12 cm로 그립니다. 같은 실제 길이를 유지하려면 새 도면 길이는 12 cm입니다.",
        "The original drawing represents 18 × 60 = 1,080 cm in reality. At the new scale, the drawing length is 1,080 ÷ 90 = 12 cm. The same actual length is therefore 12 cm on the new drawing.",
        "原图表示的实际长度为18 × 60 = 1,080 cm。按新比例尺作图，图上长度为1,080 ÷ 90 = 12 cm。因此新图上的线段长12 cm。"
      )
    },
    {
      id: "g-a-m04", standard: "7.G.A.2",
      focus: tr("세 변이 삼각형을 정하는 조건", "When three side lengths determine a triangle", "三条边长如何确定三角形"),
      prompt: tr(
        "세 선분의 길이가 5 cm, 7 cm, 10 cm로 정해져 있습니다. 이 길이로 삼각형을 만들 수 있는지, 그리고 회전하거나 뒤집어 놓은 경우를 서로 다른 삼각형으로 보는지에 대해 맞는 설명은 무엇인가요?",
        "Three segments have fixed lengths of 5 cm, 7 cm, and 10 cm. Which statement correctly describes whether they form a triangle and whether rotating or flipping it makes a different triangle?",
        "三条线段的长度分别固定为5 cm、7 cm和10 cm。关于它们能否组成三角形，以及旋转或翻转后是否算作不同的三角形，哪种说法正确？"
      ),
      choices: [
        tr("만들 수 있어요. 5 + 7 > 10이고, 세 변은 방향과 관계없이 합동인 삼각형 하나를 정해요.", "They form a triangle because 5 + 7 > 10; the three sides determine one triangle up to congruence, regardless of its orientation.", "可以组成三角形，因为5 + 7 > 10；三条边确定一个全等类别，摆放方向不同不算另一种。"),
        tr("만들 수 없어요. 5 + 7은 10보다 작아요.", "They cannot form a triangle because 5 + 7 is less than 10.", "不能组成三角形，因为5 + 7小于10。"),
        tr("만들 수 있어요. 세 변을 정해도 크기와 모양이 다른 삼각형을 여러 개 만들 수 있어요.", "They form a triangle, and the same three side lengths allow many different sizes and shapes.", "可以组成三角形；即使三边长度相同，也能组成许多大小和形状不同的三角形。"),
        tr("만들 수 있어요. 세 변은 모양만 정하고 크기는 정하지 않아요.", "They form a triangle, but the three side lengths determine its shape and not its size.", "可以组成三角形；三条边只确定形状，不确定大小。")
      ],
      answer: 0,
      solution: tr(
        "가장 짧은 두 변의 합은 5 + 7 = 12 cm로 10 cm보다 큽니다. 다른 두 변의 합도 각각 세 번째 변보다 크므로 삼각형을 만들 수 있습니다. 세 변의 길이를 모두 고정하면 SSS로 합동인 삼각형 하나가 정해지고, 회전·뒤집기는 크기나 모양을 바꾸지 않습니다.",
        "The two shortest sides sum to 5 + 7 = 12 cm, which is greater than 10 cm; the other two pair-sums also exceed the remaining side. A triangle is possible. Fixing all three side lengths determines one triangle up to SSS congruence; rotating or flipping it does not change its size or shape.",
        "最短两边之和为5 + 7 = 12 cm，大于10 cm；另外两组边长之和也都大于第三边，因此可以组成三角形。三边都固定后，SSS条件确定一个全等类别；旋转或翻转不会改变它的大小和形状。"
      )
    },
    {
      id: "g-a-m05", standard: "7.G.A.2",
      focus: tr("삼각형 부등식의 등호 경우", "Equality in the triangle inequality", "三角形不等式中的等号情形"),
      prompt: tr(
        "길이가 3 cm, 8 cm, 11 cm인 세 선분을 모두 변으로 사용해 삼각형을 만들려고 합니다. 이 길이에 대한 판단과 그 이유를 고르세요.",
        "A triangle is to be made using segments of lengths 3 cm, 8 cm, and 11 cm as its three sides. Choose the correct conclusion and reason.",
        "要用长度为3 cm、8 cm和11 cm的三条线段作为三边组成三角形。请选择正确的判断及理由。"
      ),
      choices: [
        tr("만들 수 있어요. 세 변을 고정하면 합동인 삼각형 하나가 정해져요.", "They form a triangle; fixed side lengths determine one triangle up to congruence.", "可以组成三角形；固定三边能确定一个全等类别。"),
        tr("만들 수 없어요. 3 + 8 = 11이어서 두 짧은 변의 합이 가장 긴 변보다 크지 않아요.", "They cannot form a triangle because 3 + 8 = 11, so the two shorter sides do not sum to more than the longest side.", "不能组成三角形，因为3 + 8 = 11，较短两边之和并不大于最长边。"),
        tr("크기가 다른 삼각형을 여러 개 만들 수 있어요. 3 + 8 = 11이기 때문이에요.", "They form many triangles of different sizes because 3 + 8 = 11.", "可以组成许多大小不同的三角形，因为3 + 8 = 11。"),
        tr("직각삼각형 하나를 만들 수 있어요. 3² + 8² = 11²이기 때문이에요.", "They form one right triangle because 3² + 8² = 11².", "可以组成一个直角三角形，因为3² + 8² = 11²。")
      ],
      answer: 1,
      solution: tr(
        "삼각형에서는 두 변의 길이의 합이 세 번째 변보다 커야 합니다. 여기서는 3 + 8 = 11 cm로 같으므로 세 점이 한 직선에 놓이고 삼각형이 생기지 않습니다. 등호는 충분하지 않습니다.",
        "For a triangle, the sum of two side lengths must be greater than the third. Here 3 + 8 = 11 cm, so the three points would lie on one straight line rather than form a triangle. Equality is not enough.",
        "组成三角形时，两边之和必须大于第三边。这里3 + 8 = 11 cm，三点会落在同一直线上，不能围成三角形。相等并不符合条件。"
      )
    },
    {
      id: "g-a-m06", standard: "7.G.A.2",
      focus: tr("세 각으로 모양과 크기 구분하기", "Distinguishing shape from size using three angles", "用三个角区分形状与大小"),
      prompt: tr(
        "한 삼각형의 세 각이 30°, 65°, 85°이고, 세 변의 길이는 정해져 있지 않습니다. 이 조건으로 만들 수 있는 삼각형을 설명한 것은 무엇인가요?",
        "A triangle has angles of 30°, 65°, and 85°, but no side length is specified. Which statement describes the triangles that can be made?",
        "一个三角形的三个角分别为30°、65°和85°，但没有指定任何边长。哪种说法正确描述了能组成的三角形？"
      ),
      choices: [
        tr("세 각의 합이 180°이므로 삼각형을 만들 수 없어요.", "No triangle can be made because the angles sum to 180°.", "三个角的和是180°，所以不能组成三角形。"),
        tr("정확히 한 가지 크기만 가능해요. 세 각이 모양과 크기를 모두 정해요.", "Only one size is possible; the three angles determine both shape and size.", "只能有一种大小；三个角同时确定形状和大小。"),
        tr("모양은 같고 크기는 서로 다른 삼각형을 여러 개 만들 수 있어요. 세 각은 닮은 모양을 정하지만 변의 길이는 정하지 않아요.", "Many sizes are possible with the same shape. The angles determine a similar shape but do not fix the side lengths.", "可以组成许多大小不同但形状相同的三角形。三个角确定相似形状，但不确定边长。"),
        tr("세 각이 모두 다르므로 삼각형을 만들 수 없어요.", "No triangle can be made because all three angles are different.", "三个角都不相等，所以不能组成三角形。")
      ],
      answer: 2,
      solution: tr(
        "30° + 65° + 85° = 180°이므로 조건에 맞는 삼각형을 만들 수 있습니다. 각 세 개는 모양을 정하지만 크기는 정하지 않으므로, 변의 길이를 비례하게 늘리거나 줄인 서로 다른 크기의 삼각형을 만들 수 있습니다.",
        "Since 30° + 65° + 85° = 180°, such triangles can be made. Three angles determine the shape but not the size, so proportional enlargements or reductions give triangles of different sizes.",
        "因为30° + 65° + 85° = 180°，所以可以组成这样的三角形。三个角确定形状但不确定大小；按相同比例放大或缩小边长，可以得到大小不同的三角形。"
      )
    },
    {
      id: "g-a-m07", standard: "7.G.A.3",
      focus: tr("밑면과 평행한 단면", "A cross-section parallel to the base", "平行于底面的截面"),
      prompt: tr(
        "밑면이 7 cm × 4 cm인 직각 직육면체의 높이는 5 cm입니다. 내부를 지나는 수평 평면으로 밑면과 평행하게 자를 때, 단면의 모양과 크기는 무엇인가요?",
        "A right rectangular prism has a 7 cm by 4 cm base and a height of 5 cm. If an interior horizontal plane slices it parallel to the base, what are the cross-section's shape and dimensions?",
        "一个直长方体的底面为7 cm × 4 cm，高为5 cm。用经过内部且平行于底面的水平平面切开时，截面的形状和尺寸是什么？"
      ),
      choices: [
        tr("7 cm × 4 cm 직사각형", "A 7 cm by 4 cm rectangle", "7 cm × 4 cm的长方形"),
        tr("7 cm × 5 cm 직사각형", "A 7 cm by 5 cm rectangle", "7 cm × 5 cm的长方形"),
        tr("한 변이 7 cm인 정사각형", "A square with side length 7 cm", "边长为7 cm的正方形"),
        tr("반지름이 4 cm인 원", "A circle with radius 4 cm", "半径为4 cm的圆" )
      ],
      answer: 0,
      figure: { kind: "prism-parallel-base", alt: tr("직각기둥의 내부를 밑면과 평행한 수평 평면으로 자르는 설정을 나타낸 그림입니다.", "A diagram shows a right prism with an interior horizontal slicing plane parallel to its base.", "图示为用一个平行于底面的水平平面切割直棱柱内部的情形。") },
      solution: tr(
        "직각기둥을 밑면과 평행하게 자르면 단면은 밑면과 합동입니다. 따라서 단면은 7 cm × 4 cm 직사각형입니다. 높이 5 cm는 단면의 변 길이가 아니라 기둥의 높이입니다.",
        "A slice of a right prism parallel to its base is congruent to the base. The section is therefore a 7 cm by 4 cm rectangle. The 5 cm measurement is the prism's height, not a side of the section.",
        "直棱柱平行于底面切出的截面与底面全等。因此截面是7 cm × 4 cm的长方形。5 cm表示棱柱的高，不是截面的边长。"
      )
    },
    {
      id: "g-a-m08", standard: "7.G.A.3",
      focus: tr("서로 마주 보는 수직 모서리를 지나는 단면", "A section through opposite vertical edges", "经过相对竖直棱的截面"),
      prompt: tr(
        "밑면이 6 cm × 8 cm인 직사각형이고 높이가 3 cm인 직육면체가 있습니다. 밑면에서 서로 마주 보는 두 꼭짓점에 연결된 수직 모서리를 지나는 평면으로 자르면 단면은 어떤 모양인가요?",
        "A right rectangular prism has a 6 cm by 8 cm rectangular base and a height of 3 cm. A vertical plane passes through the two vertical edges above opposite base vertices. What shape is the cross-section?",
        "一个长方体的底面为6 cm × 8 cm，高为3 cm。用经过底面一对相对顶点上方两条竖直棱的平面切开，截面是什么形状？"
      ),
      choices: [
        tr("직사각형", "A rectangle", "长方形"),
        tr("오각형", "A pentagon", "五边形"),
        tr("삼각형", "A triangle", "三角形"),
        tr("원", "A circle", "圆形")
      ],
      answer: 0,
      figure: { kind: "prism-opposite-edges", alt: tr("직육면체의 서로 마주 보는 수직 모서리를 지나는 절단면의 설정을 나타낸 그림입니다.", "A diagram shows a cutting plane through opposite vertical edges of a rectangular prism.", "图示为一个经过长方体两条相对竖直棱的切割平面。") },
      solution: tr(
        "절단면에는 두 수직 모서리와 두 밑면에 생기는 서로 평행한 선분이 경계로 놓입니다. 수직 모서리는 밑면에 수직이므로 이 경계는 직각을 이루며, 단면은 직사각형입니다. 대각선 길이를 구할 필요는 없습니다.",
        "The section is bounded by the two vertical edges and the corresponding parallel segments on the two bases. The vertical edges are perpendicular to the base, so the section is a rectangle. No diagonal length needs to be calculated.",
        "截面的边界由两条竖直棱以及两个底面上对应的平行线段组成。竖直棱垂直于底面，因此截面是长方形。无需计算对角线长度。"
      )
    }
  ];
  const itemsB = [
    {
      id: "g-b-m01", standard: "7.G.B.4",
      focus: tr("지름에서 원의 둘레와 넓이 구하기", "Finding a circle's circumference and area from its diameter", "由直径求圆的周长和面积"),
      prompt: tr(
        "지름이 14 cm인 원이 있습니다. 원의 둘레와 넓이를 차례로 바르게 나타낸 것은 무엇인가요? 답은 π를 사용하세요.",
        "A circle has a diameter of 14 cm. Which choice gives its circumference and area, in that order? Use π in your answers.",
        "一个圆的直径是14 cm。哪一项依次正确表示它的周长和面积？答案请保留π。"
      ),
      choices: [
        tr("둘레 14π cm, 넓이 49π cm²", "Circumference 14π cm; area 49π cm²", "周长14π cm；面积49π cm²"),
        tr("둘레 7π cm, 넓이 49π cm²", "Circumference 7π cm; area 49π cm²", "周长7π cm；面积49π cm²"),
        tr("둘레 14π cm, 넓이 196π cm²", "Circumference 14π cm; area 196π cm²", "周长14π cm；面积196π cm²"),
        tr("둘레 28π cm, 넓이 49π cm²", "Circumference 28π cm; area 49π cm²", "周长28π cm；面积49π cm²")
      ],
      answer: 0,
      solution: tr(
        "반지름은 14 ÷ 2 = 7 cm입니다. 둘레는 C = πd = 14π cm이고, 넓이는 A = πr² = π × 7² = 49π cm²입니다. 둘레에는 cm, 넓이에는 cm²를 씁니다.",
        "The radius is 14 ÷ 2 = 7 cm. The circumference is C = πd = 14π cm, and the area is A = πr² = π × 7² = 49π cm². Use cm for circumference and cm² for area.",
        "半径为14 ÷ 2 = 7 cm。周长为C = πd = 14π cm，面积为A = πr² = π × 7² = 49π cm²。周长用cm，面积用cm²。"
      )
    },
    {
      id: "g-b-m02", standard: "7.G.B.4",
      focus: tr("부채꼴 배열로 원의 넓이 설명하기", "Explaining circle area with rearranged sectors", "用重新排列的扇形解释圆面积"),
      prompt: tr(
        "둘레가 C이고 반지름이 r인 원을 짝수 개의 똑같은 부채꼴로 나누어 위아래로 번갈아 배열합니다. 부채꼴을 더 잘게 나눌수록 직사각형에 가까워집니다. 이 직사각형의 가로와 세로, 원의 넓이를 바르게 나타낸 것은 무엇인가요?",
        "Divide a circle of radius r and circumference C into an even number of equal sectors. Arrange them pointing alternately up and down. As the sectors get narrower, the arrangement looks more like a rectangle. Which choice gives the length and width this rectangle approaches and the area of the circle?",
        "把半径为r、周长为C的圆等分成偶数个扇形，再把扇形上下交替排列。扇形分得越细，排列出的图形越接近长方形。哪一项正确表示这个长方形的长、宽以及圆的面积？"
      ),
      choices: [
        tr("밑변 C = 2πr, 높이 r, 넓이 2πr²", "Base C = 2πr, height r, area 2πr²", "底边C = 2πr，高为r，面积为2πr²"),
        tr("밑변 πr, 높이 2r, 넓이 2πr²", "Base πr, height 2r, area 2πr²", "底边为πr，高为2r，面积为2πr²"),
        tr("밑변 C/2 = πr, 높이 r, 넓이 πr²", "Base C/2 = πr, height r, area πr²", "底边C/2 = πr，高为r，面积为πr²"),
        tr("밑변 C/4, 높이 2r, 넓이 πr²", "Base C/4, height 2r, area πr²", "底边为C/4，高为2r，面积为πr²")
      ],
      answer: 2,
      solution: tr(
        "원의 둘레는 C = 2πr입니다. 위쪽과 아래쪽에 놓인 호의 길이를 각각 더하면 C/2입니다. 부채꼴을 더 잘게 나누면 가로는 C/2 = πr, 세로는 반지름 r에 가까워집니다. 부채꼴의 넓이 합은 그대로이므로 원의 넓이는 πr × r = πr²입니다.",
        "The circumference is C = 2πr. The arcs along each side add to C/2. As the sectors get narrower, the long side approaches C/2 = πr and the short side approaches r. Rearranging the sectors keeps their total area, so the circle has area πr × r = πr².",
        "圆的周长为C = 2πr。上边各段弧长之和与下边各段弧长之和都是C/2。扇形分得越细，长就越接近C/2 = πr，宽就越接近半径r。重新排列后扇形的总面积不变，所以圆的面积为πr × r = πr²。"
      )
    },
    {
      id: "g-b-m03", standard: "7.G.B.5",
      focus: tr("직각을 이루는 이웃한 각의 방정식", "An equation for adjacent angles forming a right angle", "组成直角的邻角方程"),
      prompt: tr(
        "서로 이웃한 두 각이 직각을 이룹니다. 두 각의 크기는 (2x + 5)°와 (x + 10)°입니다. 더 큰 각의 크기는 얼마인가요?",
        "Two adjacent angles together form a right angle. Their measures are (2x + 5)° and (x + 10)°. What is the larger angle?",
        "两个相邻角组成一个直角，它们的度数分别为(2x + 5)°和(x + 10)°。较大的角是多少度？"
      ),
      choices: [
        tr("55°", "55°", "55°"),
        tr("60°", "60°", "60°"),
        tr("50°", "50°", "50°"),
        tr("35°", "35°", "35°")
      ],
      answer: 0,
      solution: tr(
        "두 각의 합은 90°이므로 (2x + 5) + (x + 10) = 90입니다. 3x + 15 = 90에서 x = 25이고, 두 각은 55°와 35°입니다. 더 큰 각은 55°입니다.",
        "The angles sum to 90°, so (2x + 5) + (x + 10) = 90. Thus 3x + 15 = 90 and x = 25; the angles are 55° and 35°. The larger angle is 55°.",
        "两角之和为90°，所以(2x + 5) + (x + 10) = 90。由3x + 15 = 90得x = 25；两个角分别为55°和35°。较大的角是55°。"
      )
    },
    {
      id: "g-b-m04", standard: "7.G.B.5",
      focus: tr("맞꼭지각과 이웃한 직선각", "Vertical angles and an adjacent linear-pair angle", "对顶角与相邻平角"),
      prompt: tr(
        "두 직선이 한 점에서 교차해 네 각을 만듭니다. 맞꼭지각 두 개의 크기가 (4x + 7)°와 (6x − 17)°일 때 x를 구하고, 그중 한 각과 이웃해 직선을 이루는 각의 크기도 구하세요.",
        "Two lines intersect to form four angles. A pair of vertical angles measures (4x + 7)° and (6x − 17)°. Find x, then find the angle adjacent to one of them that forms a straight line.",
        "两条直线相交形成四个角。一对对顶角的度数分别为(4x + 7)°和(6x − 17)°。求x，再求与其中一个角相邻并组成平角的角度。"
      ),
      choices: [
        tr("x = 12, 이웃한 각은 125°", "x = 12; the adjacent angle is 125°", "x = 12；相邻角为125°"),
        tr("x = 12, 이웃한 각은 55°", "x = 12; the adjacent angle is 55°", "x = 12；相邻角为55°"),
        tr("x = 24, 이웃한 각은 125°", "x = 24; the adjacent angle is 125°", "x = 24；相邻角为125°"),
        tr("x = 12, 이웃한 각은 145°", "x = 12; the adjacent angle is 145°", "x = 12；相邻角为145°")
      ],
      answer: 0,
      solution: tr(
        "맞꼭지각은 같으므로 4x + 7 = 6x − 17입니다. 24 = 2x에서 x = 12이고, 맞꼭지각은 4 × 12 + 7 = 55°입니다. 이웃한 각과의 합은 180°이므로 180 − 55 = 125°입니다.",
        "Vertical angles are equal, so 4x + 7 = 6x − 17. Then 24 = 2x and x = 12; each of that vertical pair measures 4 × 12 + 7 = 55°. An adjacent angle forms a straight angle, so 180 − 55 = 125°.",
        "对顶角相等，因此4x + 7 = 6x − 17。由24 = 2x得x = 12；这对对顶角各为4 × 12 + 7 = 55°。相邻角与它们组成平角，所以180 − 55 = 125°。"
      )
    },
    {
      id: "g-b-m05", standard: "7.G.B.5",
      focus: tr("직선 위의 이웃한 각으로 작은 각 구하기", "Finding the smaller angle in a linear pair", "由平角的一对邻角求较小角"),
      prompt: tr(
        "한 직선 위의 이웃한 두 각의 크기가 (3x + 10)°와 (2x − 5)°입니다. 더 작은 각의 크기는 얼마인가요?",
        "Adjacent angles on a straight line measure (3x + 10)° and (2x − 5)°. What is the smaller angle?",
        "一条直线上的两个邻角分别为(3x + 10)°和(2x − 5)°。较小的角是多少度？"
      ),
      choices: [
        tr("65°", "65°", "65°"),
        tr("115°", "115°", "115°"),
        tr("60°", "60°", "60°"),
        tr("55°", "55°", "55°")
      ],
      answer: 0,
      solution: tr(
        "직선 위의 두 이웃한 각의 합은 180°입니다. (3x + 10) + (2x − 5) = 180에서 5x + 5 = 180, x = 35입니다. 각은 115°와 65°이므로 작은 각은 65°입니다.",
        "Adjacent angles on a straight line sum to 180°. From (3x + 10) + (2x − 5) = 180, we get 5x + 5 = 180 and x = 35. The angles are 115° and 65°, so the smaller is 65°.",
        "直线上的两个邻角之和为180°。由(3x + 10) + (2x − 5) = 180，得5x + 5 = 180，x = 35。两个角分别为115°和65°，所以较小的角是65°。"
      )
    },
    {
      id: "g-b-m06", standard: "7.G.B.6",
      focus: tr("모서리를 잘라 낸 합성 도형의 넓이", "Area of a composite figure with a corner removed", "剪去一角后的组合图形面积"),
      prompt: tr(
        "가로 13 m, 세로 8 m인 직사각형의 한 모서리에서 가로 5 m, 세로 3 m인 직사각형을 잘라 냈습니다. 남은 ㄱ자 모양의 넓이는 얼마인가요?",
        "A 5 m by 3 m rectangle is cut from one corner of a 13 m by 8 m rectangle. What is the area of the remaining L-shaped figure?",
        "从一个长13 m、宽8 m的长方形的一个角上剪去一个长5 m、宽3 m的长方形。剩下的L形图形面积是多少？"
      ),
      choices: [
        tr("89 m²", "89 m²", "89 m²"),
        tr("74 m²", "74 m²", "74 m²"),
        tr("99 m²", "99 m²", "99 m²"),
        tr("104 m²", "104 m²", "104 m²")
      ],
      answer: 0,
      figure: { kind: "rectangle-corner-cut", alt: tr("큰 직사각형의 한 모서리에서 작은 직사각형 부분을 잘라낸 ㄱ자 윤곽을 나타낸 그림입니다.", "A diagram shows an L-shaped outline formed by removing a small rectangular corner from a larger rectangle.", "图示为从较大的长方形一角剪去一个较小长方形后形成的L形轮廓。") },
      solution: tr(
        "큰 직사각형의 넓이는 13 × 8 = 104 m²이고, 잘라 낸 부분의 넓이는 5 × 3 = 15 m²입니다. 남은 넓이는 104 − 15 = 89 m²입니다. 두 넓이 모두 m²로 씁니다.",
        "The large rectangle has area 13 × 8 = 104 m², and the removed corner has area 5 × 3 = 15 m². The remaining area is 104 − 15 = 89 m². Both areas use square meters.",
        "大长方形的面积为13 × 8 = 104 m²，剪去部分的面积为5 × 3 = 15 m²。剩余面积为104 − 15 = 89 m²。面积单位都是平方米。"
      )
    },
    {
      id: "g-b-m07", standard: "7.G.B.6",
      focus: tr("닫힌 직육면체의 겉넓이", "Surface area of a closed rectangular prism", "封闭长方体的表面积"),
      prompt: tr(
        "뚜껑과 밑면을 포함한 여섯 면이 모두 있는 직육면체 상자의 크기는 9 cm × 5 cm × 4 cm입니다. 상자의 겉넓이는 얼마인가요?",
        "A rectangular box measures 9 cm by 5 cm by 4 cm and has all six faces, including its top and bottom. What is its surface area?",
        "一个长方体盒子的尺寸为9 cm × 5 cm × 4 cm，包含顶面和底面在内的六个面都齐全。它的表面积是多少？"
      ),
      choices: [
        tr("202 cm²", "202 cm²", "202 cm²"),
        tr("180 cm²", "180 cm²", "180 cm²"),
        tr("101 cm²", "101 cm²", "101 cm²"),
        tr("162 cm²", "162 cm²", "162 cm²")
      ],
      answer: 0,
      solution: tr(
        "서로 마주 보는 면은 같은 크기입니다. 겉넓이는 2(9 × 5 + 9 × 4 + 5 × 4) = 2(45 + 36 + 20) = 202 cm²입니다. 180은 부피의 수치이고, 101은 각 면 방향을 한 번씩만 더한 값이며, 162는 5 × 4인 면을 빠뜨린 값입니다.",
        "Opposite faces have equal areas. Surface area is 2(9 × 5 + 9 × 4 + 5 × 4) = 2(45 + 36 + 20) = 202 cm². The value 180 is the volume's numerical product, 101 counts each face orientation only once, and 162 leaves out the pair of 5 cm by 4 cm faces.",
        "相对的面面积相等。表面积为2(9 × 5 + 9 × 4 + 5 × 4) = 2(45 + 36 + 20) = 202 cm²。180是体积计算的数值；101只把三种方向的面各算了一次；162则漏掉了5 cm × 4 cm的那一对面。"
      )
    },
    {
      id: "g-b-m08", standard: "7.G.B.6",
      focus: tr("직각삼각형을 밑면으로 하는 삼각기둥의 부피", "Volume of a right triangular prism", "直三棱柱的体积"),
      prompt: tr(
        "삼각기둥의 밑면은 두 직각변의 길이가 9 cm와 4 cm인 직각삼각형입니다. 두 밑면 사이의 수직 거리는 11 cm입니다. 삼각기둥의 부피는 얼마인가요?",
        "A triangular prism has a right-triangle base with legs 9 cm and 4 cm. The perpendicular distance between the two bases is 11 cm. What is the volume?",
        "一个三棱柱的底面是两条直角边分别为9 cm和4 cm的直角三角形。两个底面间的垂直距离是11 cm。它的体积是多少？"
      ),
      choices: [
        tr("198 cm³", "198 cm³", "198 cm³"),
        tr("396 cm³", "396 cm³", "396 cm³"),
        tr("18 cm³", "18 cm³", "18 cm³"),
        tr("99 cm³", "99 cm³", "99 cm³")
      ],
      answer: 0,
      solution: tr(
        "밑면의 넓이는 1/2 × 9 × 4 = 18 cm²입니다. 부피는 밑면의 넓이에 기둥의 길이를 곱해 18 × 11 = 198 cm³입니다. 396 cm³는 삼각형 넓이에서 1/2을 빠뜨린 경우이고, 18 cm²는 밑면 넓이에서 멈춘 값입니다.",
        "The base area is 1/2 × 9 × 4 = 18 cm². Multiply by the prism length: 18 × 11 = 198 cm³. The choice 396 cm³ omits the 1/2 in the triangle's area, while 18 cm² stops at the base area instead of finding volume.",
        "底面积为1/2 × 9 × 4 = 18 cm²。再乘以棱柱的长度：18 × 11 = 198 cm³。396 cm³是计算三角形面积时漏掉1/2；18 cm²则只算了底面积，没有继续求体积。"
      )
    }
  ];
  function orderChoices(items, positions) {
    return Object.freeze(items.map(function (item, index) {
      const answer = positions[index];
      const order = item.choices.map((_, option) => option).filter(option => option !== item.answer);
      order.splice(answer, 0, item.answer);
      return Object.freeze({
        ...item,
        answer,
        choices: Object.freeze(order.map(option => item.choices[option]))
      });
    }));
  }
  const rangeNote = tr(
    "이번 결과는 이 세트에서 다시 살펴볼 내용을 고르는 데 참고가 됩니다.",
    "Use this set's results to choose which ideas to review again.",
    "本次结果可帮助你选择复习本套题中的哪些内容。"
  );
  const examA = Object.freeze({
    id: "gfield-grade7-g-a-mock-v1",
    formVersion: "2026-12-13-v1",
    grade: 7,
    clusterId: "7.G.A",
    title: tr("축척·삼각형·단면 모의고사", "Scale Drawings, Triangles, and Cross-Sections Mock Exam", "比例尺、三角形与截面模拟测验"),
    durationMinutes: 20,
    standards: Object.freeze(["7.G.A.1", "7.G.A.2", "7.G.A.3"]),
    rangeNote: rangeNote,
    items: orderChoices(itemsA, [0, 2, 1, 3, 1, 0, 3, 2])
  });
  const examB = Object.freeze({
    id: "gfield-grade7-g-b-mock-v1",
    formVersion: "2026-12-13-v1",
    grade: 7,
    clusterId: "7.G.B",
    title: tr("원·각·넓이와 부피 모의고사", "Circles, Angles, Area, and Volume Mock Exam", "圆、角、面积与体积模拟测验"),
    durationMinutes: 20,
    standards: Object.freeze(["7.G.B.4", "7.G.B.5", "7.G.B.6"]),
    rangeNote: rangeNote,
    items: orderChoices(itemsB, [3, 1, 2, 0, 1, 3, 0, 2])
  });
  const exams = Object.freeze({ "7.G.A": examA, "7.G.B": examB });
  if (typeof module === "object" && module.exports) module.exports = exams;
  const activeScript = typeof document !== "undefined" ? document.currentScript : null;
  const selectedUnit = activeScript && activeScript.dataset ? activeScript.dataset.unit : null;
  const exam = exams[selectedUnit];
  if (exam) {
    const translations = root.GFIELDContentTranslations || (root.GFIELDContentTranslations = {});
    translations[exam.title.ko] = [exam.title.en, exam.title["zh-Hans"]];
    translations[exam.rangeNote.ko] = [exam.rangeNote.en, exam.rangeNote["zh-Hans"]];
    for (const item of exam.items) {
      for (const entry of [item.focus, item.prompt, item.solution, ...item.choices, ...(item.figure ? [item.figure.alt] : [])]) {
        translations[entry.ko] = [entry.en, entry["zh-Hans"]];
      }
    }
    root.GFIELDGrade7UnitMock = exam;
  }
})(typeof window === "undefined" ? globalThis : window);
