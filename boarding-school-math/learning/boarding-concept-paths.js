(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDConceptPaths = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Original GFIELD teaching connections, not a placement model or imported taxonomy.
  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });
  const unit = id => "./unit-workbook.html?cluster=" + id + "&audience=student&mode=workbook";
  const course = (name, id, lesson) => "./" + name + "-workbook.html?edition=student&unit=" + id + (lesson ? "#lesson-" + id + "-" + lesson : "");
  const nodes = [
    { id: "fractions", title: tr("분수의 나눗셈", "Division of fractions", "分数除法"), cluster: "6.NS.A", standards: ["6.NS.A.1"], href: unit("6.NS.A"), animation: "fraction-division-eighths", tags: ["fraction"], evidence: tr("같은 크기의 분수가 몇 묶음 들어가는지 그림과 식으로 설명해 보세요.", "Explain with a diagram and an equation how many equal fractional groups fit.", "用图和算式说明一个量中包含多少个同样大小的分数组。") },
    { id: "signed-numbers", title: tr("음수와 수직선", "Negative numbers on a number line", "数轴上的负数"), cluster: "6.NS.C", standards: ["6.NS.C.6", "6.NS.C.7"], href: unit("6.NS.C"), animation: "signed-rational-number-line", tags: ["absolute-value"], evidence: tr("두 수의 위치와 0에서의 거리를 구분하여 설명해 보세요.", "Distinguish a number’s position from its distance from zero.", "区分一个数在数轴上的位置与它到零的距离。") },
    { id: "rational-operations", title: tr("유리수의 사칙연산", "Rational number operations", "有理数的四则运算"), cluster: "7.NS.A", standards: ["7.NS.A.1", "7.NS.A.2", "7.NS.A.3"], href: unit("7.NS.A"), tags: ["fraction"], evidence: tr("뺄셈을 덧셈으로 바꾸는 이유와 곱셈의 부호를 설명해 보세요.", "Explain subtraction as addition of the opposite and justify the sign of a product.", "说明为什么减法可以转化为加上相反数，并解释乘积的符号。") },
    { id: "expressions", title: tr("문자와 식의 구조", "Structure of expressions", "代数式的结构"), cluster: "6.EE.A", standards: ["6.EE.A.2", "6.EE.A.3", "6.EE.A.4"], href: unit("6.EE.A"), animation: "expression-structure-order", tags: ["distributive-property"], evidence: tr("분배법칙으로 식을 바꾸고, 두 식의 값이 항상 같은 이유를 설명해 보세요.", "Use the distributive property and explain why the two expressions are equivalent.", "运用分配律变形，并说明两个代数式为什么等价。") },
    { id: "equations", title: tr("등식의 성질과 방정식", "Equality and equations", "等式的性质与方程"), cluster: "6.EE.B", standards: ["6.EE.B.5", "6.EE.B.7"], href: unit("6.EE.B"), animation: "equation-balance-groups", tags: ["linear-equation"], evidence: tr("등식의 양변에 같은 연산을 하는 이유를 말하고, 해를 대입해 확인해 보세요.", "Explain why the same operation is applied to both sides, then check the solution by substitution.", "解释为什么要对等式两边进行相同运算，并把解代入检验。") },
    { id: "systems", title: tr("연립방정식의 해", "Solutions of simultaneous equations", "联立方程的解"), standards: ["HSA-REI.C.6"], href: course("algebra1", "systems-inequalities", 1), tags: ["system-of-equations", "systems-of-equations", "linear-system"], evidence: tr("구한 순서쌍을 두 식에 모두 대입하고, 그래프의 교점과 연결해 보세요.", "Substitute the ordered pair into both equations and connect it to the point where the graphs meet.", "把求出的有序数对代入两个方程，并说明它与两条图像交点的关系。") },
    { id: "polynomials", title: tr("다항식의 전개와 인수분해", "Polynomial expansion and factorisation", "多项式的展开与因式分解"), standards: ["HSA-APR.A.1", "HSA-SSE.B.3"], href: course("algebra1", "exponents-polynomials"), tags: ["polynomial", "factoring"], evidence: tr("전개와 공통인수로 묶기가 분배법칙의 서로 반대 방향임을 설명해 보세요.", "Explain expansion and factoring out a common factor as two directions of the distributive property.", "说明展开与提取公因式是分配律的正向和逆向运用。") },
    { id: "quadratics", title: tr("이차방정식의 해", "Solving quadratic equations", "解二次方程"), standards: ["HSA-REI.B.4"], href: course("algebra1", "quadratic-models", 3), tags: ["quadratic", "quadratic-equation", "quadratic-equations", "quadratic-roots"], evidence: tr("한쪽을 0으로 정리하고, 인수분해한 식에서 각 해가 나오는 이유를 설명해 보세요.", "Set one side equal to zero and explain how the factors give the solutions.", "把方程的一边整理为零，并解释因式分解后怎样得到每个解。") },
    { id: "exponents", title: tr("거듭제곱의 성질", "Laws of indices", "指数定律"), standards: [], href: course("algebra1", "exponents-polynomials", 1), tags: ["exponent", "exponents", "laws-of-exponents", "exponent-laws"], evidence: tr("밑이 같은 거듭제곱을 곱할 때 왜 지수를 더하는지 반복되는 곱셈으로 설명해 보세요.", "Expand the repeated factors to explain why the indices add when you multiply powers of the same base.", "把同底数幂写成重复相乘的形式，再解释相乘时为什么要把指数相加。") },
    { id: "logarithms", title: tr("로그와 지수의 관계", "Logarithms and powers", "对数与指数的关系"), standards: ["HSF-LE.A.4"], href: course("algebra2", "exponential-logarithmic-models", 3), tags: ["logarithm", "logarithms", "common-logarithm"], evidence: tr("로그식을 지수식으로 바꾸고, 구한 지수를 대입해 확인해 보세요.", "Rewrite the logarithmic equation in exponential form and check the value of the exponent.", "把对数方程改写成指数形式，再代入求得的指数进行检验。") },
    { id: "sequences", title: tr("등차수열과 등비수열", "Arithmetic and geometric sequences", "等差数列与等比数列"), standards: ["HSF-IF.A.3"], href: course("algebra2", "sequences-complex-extensions", 1), tags: ["arithmetic-sequence", "geometric-sequence", "arithmetic-sequences", "geometric-sequences"], evidence: tr("이웃한 항의 차나 비를 확인하고, 항 번호로 값을 구하는 일반항을 써 보세요.", "Check the difference or ratio of consecutive terms, then write an expression for the nth term.", "检查相邻两项的差或比，再写出由项号求第 n 项的通项公式。") },
    { id: "complex-numbers", title: tr("복소수의 곱과 이차방정식", "Complex products and quadratic equations", "复数的乘法与二次方程"), standards: ["HSN-CN.A.1", "HSN-CN.C.7"], href: course("algebra2", "sequences-complex-extensions", 2), tags: ["complex-number", "complex-numbers", "complex-quadratic"], evidence: tr("복소수의 곱을 전개한 뒤 i² = −1을 적용하고, 이차방정식에서 구한 해를 검산해 보세요.", "Expand a product using i² = −1, then verify a complex root in the quadratic equation.", "展开复数的乘积并利用 i² = −1 化简，再把复数根代入二次方程验证。") },
    { id: "ratios", title: tr("비와 단위율", "Ratios and unit rates", "比与单位比率"), cluster: "6.RP.A", standards: ["6.RP.A.2", "6.RP.A.3"], href: unit("6.RP.A"), animation: "common-total-ratio", tags: ["ratio-and-proportion", "rate"], evidence: tr("비교하는 두 양의 순서와 단위를 쓰고, 단위율의 뜻을 설명해 보세요.", "State the order and units of the two quantities and explain the unit rate.", "写出所比较的两个量的顺序和单位，并解释单位比率的意义。") },
    { id: "proportions", title: tr("비례 관계와 그래프", "Proportional relationships and graphs", "正比例关系与图像"), cluster: "7.RP.A", standards: ["7.RP.A.1", "7.RP.A.2", "7.RP.A.3"], href: unit("7.RP.A"), tags: ["percentage", "distance-rate-and-time"], evidence: tr("표·식·그래프에서 비례상수를 찾고, 원점을 지나는 이유를 설명해 보세요.", "Find the constant of proportionality in a table, equation and graph; explain why the graph passes through the origin.", "从表格、方程和图像中找出比例常数，并说明图像为什么经过原点。") },
    { id: "linear-functions", title: tr("일차함수와 변화율", "Linear functions and rate of change", "一次函数与变化率"), standards: ["HSF-IF.B.6", "HSF-IF.C.7"], href: course("algebra1", "linear-functions"), tags: ["linear-function", "slope"], evidence: tr("기울기와 절편을 상황의 단위로 설명하고, 비례 관계인 경우를 구분해 보세요.", "Interpret slope and intercept with units and identify when the relationship is proportional.", "结合单位解释斜率和截距，并判断何时属于正比例关系。") },
    { id: "area", title: tr("도형의 분해와 넓이", "Decomposition and area", "图形的分割与面积"), cluster: "6.G.A", standards: ["6.G.A.1", "6.G.A.3"], href: unit("6.G.A"), animation: "coordinate-l-shape-area", tags: ["area", "triangle-area", "area-decomposition"], evidence: tr("한 도형을 두 가지 방법으로 나누어 넓이가 같음을 확인해 보세요.", "Decompose a shape in two ways and verify that both give the same area.", "用两种方法分割同一图形，验证所得面积相同。") },
    { id: "similarity", title: tr("닮음과 길이·넓이의 비", "Similarity, length ratios and area ratios", "相似、长度比与面积比"), standards: ["HSG-SRT.A.1", "HSG-SRT.A.2"], href: course("geometry", "similarity-right-triangles"), tags: ["similar-triangles", "area-ratio", "similarity"], evidence: tr("길이가 k배일 때 넓이가 k²배가 되는 이유를 설명해 보세요.", "Explain why scaling lengths by k scales areas by k squared.", "解释为什么长度扩大为k倍时，面积变为k的平方倍。") },
    { id: "coordinate-geometry", title: tr("좌표로 도형의 성질 확인하기", "Reasoning about shapes with coordinates", "用坐标验证图形性质"), standards: ["HSG-GPE.B.4", "HSG-GPE.B.5"], href: course("geometry", "coordinate-geometry"), tags: ["coordinate-geometry", "pythagorean-theorem"], evidence: tr("좌표와 기울기로 평행·수직 관계를 확인하고 근거를 설명해 보세요.", "Use coordinates and slopes to justify parallel or perpendicular relationships.", "运用坐标和斜率判断平行或垂直关系，并说明依据。") },
    { id: "circle-angles", title: tr("중심각과 원주각", "Angles at the centre and circumference", "圆心角与圆周角"), standards: ["HSG-C.A.2"], href: course("geometry", "circles", 1), tags: ["inscribed-angle", "inscribed-angles", "central-angle", "central-angles"], evidence: tr("같은 호를 보는 중심각과 원주각을 각각 표시하고 크기의 관계를 설명해 보세요.", "Mark the angles at the centre and circumference that subtend the same arc, then explain how their sizes are related.", "分别标出同一条弧所对的圆心角与圆周角，再解释它们大小的关系。") },
    { id: "mean-and-median", title: tr("평균과 중앙값", "Mean and median", "平均数与中位数"), cluster: "6.SP.B", standards: ["6.SP.B.5"], href: unit("6.SP.B"), tags: ["mean", "median-data"], evidence: tr("자료에서 평균과 중앙값을 구하고, 한 값이 크게 바뀌면 두 대표값이 어떻게 달라지는지 설명해 보세요.", "Find the mean and median, then explain how each changes when one value changes substantially.", "求出平均数与中位数，再说明一个数据大幅改变时，这两个代表值分别怎样变化。") },
    { id: "factors", title: tr("약수와 배수", "Factors and multiples", "因数与倍数"), cluster: "6.NS.B", standards: ["6.NS.B.4"], href: unit("6.NS.B"), animation: "gcf-factor-chain", tags: ["divisibility", "prime-factorization", "parity"], evidence: tr("소인수분해로 공약수를 찾고, 실제 나눗셈으로 확인해 보세요.", "Find common factors using prime factorisation and check by division.", "利用质因数分解求公因数，再通过除法检验。") },
    { id: "casework", title: tr("조건에 따라 경우 나누기", "Organised casework", "按条件分类讨论"), standards: [], href: "./amc8-topic-practice.html?grade=7&domains=counting&sourceConcepts=casework,parity", tags: ["casework", "logical-deduction", "basic-counting", "systematic-listing"], evidence: tr("경우를 빠짐없이 나누고, 같은 경우를 두 번 세지 않았는지 설명해 보세요.", "Explain why your cases cover all possibilities without counting any twice.", "说明分类如何涵盖所有可能，并且没有重复计数。") }
  ];
  const edges = [
    ["signed-numbers", "rational-operations", "required", tr("덧셈과 뺄셈의 방향을 수직선에서 해석해요.", "Use number-line direction to interpret addition and subtraction.", "用数轴上的方向理解加法与减法。")],
    ["fractions", "rational-operations", "required", tr("분수의 곱셈·나눗셈을 부호가 있는 수로 확장해요.", "Extend fraction multiplication and division to signed numbers.", "把分数乘除法推广到带符号的数。")],
    ["expressions", "equations", "required", tr("식의 구조를 읽어 양변에 할 연산을 정해요.", "Read expression structure to choose operations on both sides.", "通过代数式结构决定对等式两边进行的运算。")],
    ["expressions", "polynomials", "required", tr("분배법칙과 동류항의 정리가 다항식 계산의 바탕이 돼요.", "The distributive property and collecting like terms support polynomial operations.", "分配律与合并同类项是多项式运算的基础。")],
    ["polynomials", "quadratics", "required", tr("전개와 인수분해를 이용해 이차식이 0이 되는 값을 찾아요.", "Use expansion and factorisation to find the values that make a quadratic expression zero.", "利用展开与因式分解找出使二次式等于零的值。")],
    ["equations", "systems", "required", tr("하나의 방정식에서 해를 확인한 뒤, 같은 값이 두 식을 만족하는지 확인해요.", "Extend checking a solution in one equation to checking it in both equations.", "先检验一个方程的解，再看同一组数是否同时满足两个方程。")],
    ["exponents", "logarithms", "required", tr("밑과 지수의 관계를 알아야 로그가 나타내는 값을 찾을 수 있어요.", "Use the relationship between a base and its exponent to interpret a logarithm.", "用底数与指数的关系理解对数表示的值。")],
    ["ratios", "proportions", "required", tr("단위율을 일정한 비례상수로 연결해요.", "Connect a unit rate to a constant of proportionality.", "把单位比率与比例常数联系起来。")],
    ["proportions", "linear-functions", "recommended", tr("원점을 지나는 비례 관계에서 절편이 있는 일차함수로 비교를 넓혀요.", "Compare proportional graphs with linear functions having a nonzero intercept.", "把经过原点的正比例图像与截距不为零的一次函数作比较。")],
    ["area", "similarity", "recommended", tr("넓이를 나누어 본 경험으로 확대·축소의 넓이 비를 살펴봐요.", "Use area decomposition to explore area ratios under scaling.", "利用分割面积的经验探究放大或缩小时的面积比。")],
    ["linear-functions", "coordinate-geometry", "recommended", tr("기울기로 직선의 관계를 해석해요.", "Use slopes to reason about relationships between lines.", "利用斜率解释直线之间的关系。")],
    ["factors", "casework", "recommended", tr("짝수·홀수와 나누어떨어짐을 경우를 나누는 기준으로 써요.", "Use parity and divisibility as useful ways to split cases.", "把奇偶性和整除性用作分类依据。")]
  ].map(([from, to, kind, reason]) => Object.freeze({ from, to, kind, reason, status: "gfield-instructional-connection" }));
  const paths = [
    { id: "number", title: tr("수와 연산", "Numbers and operations", "数与运算"), nodes: ["fractions", "signed-numbers", "rational-operations"], domain: "number" },
    { id: "algebra", title: tr("식과 방정식", "Expressions and equations", "代数式与方程"), nodes: ["expressions", "equations", "systems", "polynomials", "quadratics"], domain: "algebra" },
    { id: "advanced-algebra", title: tr("지수·로그·수열·복소수", "Indices, logs, sequences and complex numbers", "指数、对数、数列与复数"), nodes: ["exponents", "logarithms", "sequences", "complex-numbers"], domain: "algebra" },
    { id: "ratio", title: tr("비례와 함수", "Proportion and functions", "正比例与函数"), nodes: ["ratios", "proportions", "linear-functions"], domain: "number" },
    { id: "geometry", title: tr("도형과 좌표", "Shapes and coordinates", "图形与坐标"), nodes: ["area", "similarity", "coordinate-geometry", "circle-angles"], domain: "geometry" },
    { id: "data", title: tr("자료와 통계", "Data and statistics", "数据与统计"), nodes: ["mean-and-median"], domain: "data" },
    { id: "counting", title: tr("수의 성질과 경우의 수", "Number properties and counting", "数的性质与计数"), nodes: ["factors", "casework"], domain: "counting" }
  ];
  const practiceCounts = {"fractions":{"amc8":5,"amc10":4,"amc12":2},"signed-numbers":{"amc10":1,"amc12":1,"aime":1},"rational-operations":{"amc8":5,"amc10":4,"amc12":2},"expressions":{"amc10":1},"equations":{"amc8":9,"amc10":6,"amc12":3,"aime":1},"systems":{"amc8":2,"amc10":2,"amc12":2,"aime":1},"polynomials":{"amc10":3,"amc12":6,"aime":4},"quadratics":{"amc10":3,"amc12":3,"aime":3},"exponents":{"amc8":4,"amc10":2,"amc12":4,"aime":3},"logarithms":{"amc12":1,"aime":1},"sequences":{"amc8":6,"amc10":4,"amc12":3,"aime":3},"complex-numbers":{"amc12":1,"aime":1},"ratios":{"amc8":10,"amc10":7,"amc12":2},"proportions":{"amc8":4,"amc10":3,"amc12":4},"linear-functions":{"amc12":1},"area":{"amc8":6,"amc10":8,"amc12":5,"aime":8},"similarity":{"amc8":4,"amc10":1,"amc12":2,"aime":1},"coordinate-geometry":{"amc8":4,"amc10":8,"amc12":7,"aime":9},"circle-angles":{},"mean-and-median":{"amc8":4,"amc10":2,"amc12":1},"factors":{"amc8":14,"amc10":8,"amc12":5,"aime":9},"casework":{"amc8":13,"amc10":10,"amc12":5,"aime":9}};
  Object.values(practiceCounts).forEach(Object.freeze); Object.freeze(practiceCounts);
  nodes.forEach(n => { n.tags = Object.freeze(n.tags); n.standards = Object.freeze(n.standards); Object.freeze(n); });
  paths.forEach(p => { p.nodes = Object.freeze(p.nodes); Object.freeze(p); });
  function forTags(tags) {
    const selected = new Set(tags || []);
    return paths.filter(p => p.nodes.some(id => nodes.find(n => n.id === id).tags.some(tag => selected.has(tag))));
  }
  function forItem(item) {
    if (!item) return paths[0];
    const byCluster = paths.find(p => p.nodes.some(id => nodes.find(n => n.id === id).cluster === item.id));
    if (byCluster) return byCluster;
    const coursePath = { geometry: "geometry", algebra1: "algebra", algebra2: "advanced-algebra", precalculus: "algebra" }[item.id];
    if (coursePath) return paths.find(p => p.id === coursePath);
    let domain = String(item.id).split("-").pop();
    if (domain === "functions") domain = "algebra";
    if (domain === "probability") domain = "counting";
    return paths.find(p => p.id === domain) || paths[0];
  }
  return Object.freeze({ schemaVersion: 1, origin: "gfield-original-instructional-connections", practiceCounts, nodes: Object.freeze(nodes), edges: Object.freeze(edges), paths: Object.freeze(paths), forTags, forItem });
});
