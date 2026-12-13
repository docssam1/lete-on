(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) {
    root.GFIELDGrade7NSAStudyTopics = api;
    root.GFIELDGrade7StudyTopics = api;
  }
})(typeof window === "undefined" ? globalThis : window, function (root) {
  "use strict";
  const topics = Object.freeze({
    ko: Object.freeze({
      "rational-add": Object.freeze(["유리수의 덧셈과 뺄셈", "수직선, 반대수, 절댓값으로 계산의 뜻을 설명해요."]),
      "rational-multiply": Object.freeze(["유리수의 곱셈과 나눗셈", "부호 규칙과 연산 성질을 예로 설명해요."]),
      "rational-decimal": Object.freeze(["분수와 소수 표현", "유한소수와 순환소수를 분수와 연결해요."]),
      "rational-context": Object.freeze(["유리수 활용 문제", "상황을 식으로 나타내고 연산 순서를 해석해요."])
    }),
    en: Object.freeze({
      "rational-add": Object.freeze(["Adding and subtracting rational numbers", "Explain the operations with a number line, opposites, and absolute value."]),
      "rational-multiply": Object.freeze(["Multiplying and dividing rational numbers", "Explain sign rules and operation properties with examples."]),
      "rational-decimal": Object.freeze(["Fractions and decimal forms", "Connect fractions with terminating and recurring decimals."]),
      "rational-context": Object.freeze(["Rational-number word problems", "Represent a situation with an expression and interpret operation order."])
    }),
    "zh-Hans": Object.freeze({
      "rational-add": Object.freeze(["有理数加减法", "用数轴、相反数和绝对值解释运算含义。"]),
      "rational-multiply": Object.freeze(["有理数乘除法", "用例子解释符号规则和运算性质。"]),
      "rational-decimal": Object.freeze(["分数与小数表示", "联系分数、有限小数与循环小数。"]),
      "rational-context": Object.freeze(["有理数应用题", "把情境写成算式，并解释运算顺序。"])
    })
  });
  const topicOrder = Object.freeze(["rational-add", "rational-multiply", "rational-decimal", "rational-context"]);
  const standardByTopic = Object.freeze({ "rational-add": "7.NS.A.1", "rational-multiply": "7.NS.A.2", "rational-decimal": "7.NS.A.2d", "rational-context": "7.NS.A.3" });
  const anchorByTopic = Object.freeze({ "rational-add": "unit-concepts", "rational-multiply": "unit-concept-2", "rational-decimal": "unit-concept-2", "rational-context": "unit-practice" });
  function hasTopic(value) { return Object.prototype.hasOwnProperty.call(standardByTopic, value); }
  function standardFor(value) { return hasTopic(value) ? standardByTopic[value] : null; }
  function anchorFor(value) { return hasTopic(value) ? anchorByTopic[value] : null; }
  function topicForMock(item, targetId) {
    if (!item || typeof item.id !== "string" || typeof targetId !== "string") return null;
    if (item.id === "ns-a-m10") return item.standard === "7.NS.A.2" && targetId === "g7nsa-w30" ? "rational-decimal" : null;
    if (item.standard === "7.NS.A.1") return "rational-add";
    if (item.standard === "7.NS.A.2") return "rational-multiply";
    if (item.standard === "7.NS.A.3") return "rational-context";
    return null;
  }
  const rpTopics = Object.freeze({
    ko: Object.freeze({
      "unit-rates": Object.freeze(["단위율", "분수 비율을 한 단위당 값으로 나타내요."]),
      "proportional-representations": Object.freeze(["비례 관계의 표·그래프·식", "일정한 비와 원점, 식으로 비례 관계를 살펴봐요."]),
      "proportions-percent": Object.freeze(["비례와 백분율 활용", "비례 관계와 백분율을 문제에 적용해요."])
    }),
    en: Object.freeze({
      "unit-rates": Object.freeze(["Unit rates", "Express a ratio as an amount per one unit."]),
      "proportional-representations": Object.freeze(["Proportional relationships in tables, graphs, and equations", "Identify proportional relationships using constant ratios, the origin, and equations."]),
      "proportions-percent": Object.freeze(["Proportions and percentages", "Apply proportional reasoning and percentages to problems."])
    }),
    "zh-Hans": Object.freeze({
      "unit-rates": Object.freeze(["单位率", "把比表示为每一个单位对应的量。"]),
      "proportional-representations": Object.freeze(["用表格、图像和方程表示正比例关系", "用固定比、原点和方程识别正比例关系。"]),
      "proportions-percent": Object.freeze(["比例与百分率", "在问题中应用比例关系和百分率。"])
    })
  });
  function makeCourse(config) {
    const locales = { ko: {}, en: {}, "zh-Hans": {} };
    const standards = {}, anchors = {}, topicByStandard = {};
    config.rows.forEach(function (row) {
      standards[row.id] = row.standard;
      anchors[row.id] = row.anchor;
      topicByStandard[row.standard] = row.id;
      ["ko", "en", "zh-Hans"].forEach(function (locale, index) {
        locales[locale][row.id] = Object.freeze(row.copy[index].slice());
      });
    });
    return Object.freeze({
      clusterId: config.cluster,
      goalId: config.goalId,
      goalLabel: Object.freeze(config.goalLabel),
      courseLabel: Object.freeze(config.courseLabel),
      clusterLabel: Object.freeze(config.clusterLabel),
      topics: Object.freeze({ ko: Object.freeze(locales.ko), en: Object.freeze(locales.en), "zh-Hans": Object.freeze(locales["zh-Hans"]) }),
      topicOrder: Object.freeze(config.rows.map(row => row.id)),
      standards: Object.freeze(standards),
      anchors: Object.freeze(anchors),
      topicByStandard: Object.freeze(topicByStandard),
      mockPage: config.mockPage,
      courseKey: config.courseKey,
      mockItemPrefix: config.mockItemPrefix,
      mockTargetPattern: config.mockTargetPattern,
      publicPlan: true
    });
  }
  function row(id, standard, anchor, ko, en, zh) {
    return { id, standard, anchor, copy: [ko, en, zh] };
  }
  const publicCourses = [
    makeCourse({ cluster: "7.EE.A", goalId: "school-g7-eea", goalLabel: ["Grade 7 · 7.EE.A Expressions", "七年级 · 7.EE.A 代数式", "Grade 7 · 7.EE.A 식"], courseLabel: ["7.EE.A Expressions", "7.EE.A 代数式", "7.EE.A 식"], clusterLabel: ["Expressions", "代数式", "식"], mockPage: "grade7-ee-a-mock-exam.html", courseKey: "eea", mockItemPrefix: "ee-a-m", mockTargetPattern: /^g7eea-\d{2}$/, rows: [
      row("equivalent-expressions", "7.EE.A.1", "unit-concept-1", ["같은 값을 나타내는 식", "동류항을 정리하고 분배법칙으로 식을 바꾸어도 값이 같음을 설명해요."], ["Equivalent expressions", "Combine like terms and use the distributive property while explaining why the value stays the same."], ["等价代数式", "合并同类项并运用分配律，说明变形前后的值为什么相同。"]),
      row("expressions-in-context", "7.EE.A.2", "unit-concept-2", ["상황을 식으로 나타내기", "식의 각 항과 계수가 상황에서 무엇을 뜻하는지 설명해요."], ["Expressions in context", "Explain what each term and coefficient represents in a situation."], ["用代数式表示情境", "说明情境中代数式的各项和系数分别表示什么。"])
    ] }),
    makeCourse({ cluster: "7.EE.B", goalId: "school-g7-eeb", goalLabel: ["Grade 7 · 7.EE.B Equations and inequalities", "七年级 · 7.EE.B 方程与不等式", "Grade 7 · 7.EE.B 방정식과 부등식"], courseLabel: ["7.EE.B Equations and inequalities", "7.EE.B 方程与不等式", "7.EE.B 방정식과 부등식"], clusterLabel: ["Equations and inequalities", "方程与不等式", "방정식과 부등식"], mockPage: "grade7-ee-b-mock-exam.html", courseKey: "eeb", mockItemPrefix: "ee-b-m", mockTargetPattern: /^g7eeb-\d{2}$/, rows: [
      row("multistep-problems", "7.EE.B.3", "unit-concept-1", ["여러 단계 문제와 어림", "계산 전에 답을 어림하고, 상황에 맞는 계산 순서와 단위를 확인해요."], ["Multistep problems and estimates", "Estimate before calculating, then check the order of operations and units in context."], ["多步骤问题与估算", "计算前先估算，再检查情境中的运算顺序和单位。"]),
      row("equations-from-context", "7.EE.B.4a", "unit-concept-2", ["상황을 방정식으로 나타내기", "상황의 양을 방정식으로 나타내고, 산술 추론과 연결해 풀어요."], ["Equations from situations", "Represent quantities with an equation and connect the solution to arithmetic reasoning."], ["根据情境列方程", "用方程表示情境中的量，并联系算术推理求解。"]),
      row("inequalities-on-number-lines", "7.EE.B.4b", "unit-concept-3", ["부등식과 수직선", "부등식의 해를 구하고, 끝값 포함 여부와 해의 방향을 수직선에 나타내요."], ["Inequalities and number lines", "Solve inequalities and graph endpoint inclusion and solution direction."], ["不等式与数轴", "求解不等式，并在数轴上表示端点是否包含及解的方向。"])
    ] }),
    makeCourse({ cluster: "7.G.A", goalId: "school-g7-ga", goalLabel: ["Grade 7 · 7.G.A Scale and shapes", "七年级 · 7.G.A 比例图与图形", "Grade 7 · 7.G.A 축척과 도형"], courseLabel: ["7.G.A Scale drawings, triangles, and cross-sections", "7.G.A 比例尺图、三角形与截面", "7.G.A 축척 도면·삼각형·단면"], clusterLabel: ["Scale drawings, triangles, and cross-sections", "比例尺图、三角形与截面", "축척 도면·삼각형·단면"], mockPage: "grade7-g-a-mock-exam.html", courseKey: "ga", mockItemPrefix: "g-a-m", mockTargetPattern: /^g7ga-\d{2}$/, rows: [
      row("scale-drawings", "7.G.A.1", "unit-concept-1", ["축척 도면의 길이와 넓이", "축척 도면에서 실제 길이와 넓이를 구하고 길이·넓이 배율을 구분해요."], ["Lengths and areas in scale drawings", "Find actual lengths and areas and distinguish linear from area scale factors."], ["比例尺图中的长度与面积", "求实际长度和面积，并区分长度比例因子与面积比例因子。"]),
      row("triangle-conditions", "7.G.A.2", "unit-concept-2", ["삼각형 조건과 합동", "삼각형 부등식과 변·각 조건으로 만들 수 있는 삼각형을 판단해요."], ["Triangle conditions and congruence", "Use the triangle inequality and side or angle conditions to reason about possible triangles."], ["三角形条件与全等", "运用三角形不等式及边角条件判断可能构成的三角形。"]),
      row("solid-cross-sections", "7.G.A.3", "unit-concept-3", ["입체도형의 단면", "자르는 평면의 방향과 위치에 따라 생기는 단면을 설명해요."], ["Cross-sections of solids", "Describe cross-sections formed by planes with different orientations and positions."], ["立体图形的截面", "说明不同方向和位置的平面切割立体图形所形成的截面。"])
    ] }),
    makeCourse({ cluster: "7.G.B", goalId: "school-g7-gb", goalLabel: ["Grade 7 · 7.G.B Measurement", "七年级 · 7.G.B 度量", "Grade 7 · 7.G.B 측정"], courseLabel: ["7.G.B Circles, angles, area, and volume", "7.G.B 圆、角、面积与体积", "7.G.B 원·각·넓이·부피"], clusterLabel: ["Circles, angles, area, and volume", "圆、角、面积与体积", "원·각·넓이·부피"], mockPage: "grade7-g-b-mock-exam.html", courseKey: "gb", mockItemPrefix: "g-b-m", mockTargetPattern: /^g7gb-\d{2}$/, rows: [
      row("circle-measurement", "7.G.B.4", "unit-concept-1", ["원의 둘레와 넓이", "반지름과 지름을 구분해 원의 둘레와 넓이를 구해요."], ["Circumference and area of circles", "Distinguish radius from diameter when finding circumference and area."], ["圆的周长与面积", "区分半径与直径，求圆的周长和面积。"]),
      row("angle-equations", "7.G.B.5", "unit-concept-2", ["각의 관계와 방정식", "맞꼭지각·직각·직선각의 관계를 방정식으로 나타내요."], ["Angle relationships and equations", "Represent vertical, right, and straight-angle relationships with equations."], ["角的关系与方程", "用方程表示对顶角、直角和直线角的关系。"]),
      row("areas-and-volume", "7.G.B.6", "unit-concept-3", ["도형의 넓이와 부피", "합성 도형의 넓이와 입체도형의 겉넓이·부피를 구해요."], ["Areas and volume", "Find composite areas and the surface area and volume of solids."], ["图形的面积与体积", "求组合图形的面积以及立体图形的表面积和体积。"])
    ] }),
    makeCourse({ cluster: "7.SP.A", goalId: "school-g7-spa", goalLabel: ["Grade 7 · 7.SP.A Samples", "七年级 · 7.SP.A 样本", "Grade 7 · 7.SP.A 표본"], courseLabel: ["7.SP.A Samples and populations", "7.SP.A 样本与总体", "7.SP.A 표본과 모집단"], clusterLabel: ["Samples and populations", "样本与总体", "표본과 모집단"], mockPage: "grade7-sp-a-mock-exam.html", courseKey: "spa", mockItemPrefix: "sp-a-m", mockTargetPattern: /^g7spa-\d{2}$/, rows: [
      row("sampling-and-representation", "7.SP.A.1", "unit-concept-1", ["표본과 대표성", "모집단·표본·표본틀을 구분하고 표본을 뽑는 방법을 살펴봐요."], ["Samples and representation", "Distinguish population, sample, and frame; examine how the sample was selected."], ["样本与代表性", "区分总体、样本与抽样框，并检查样本的抽取方式。"]),
      row("population-estimates", "7.SP.A.2", "unit-concept-3", ["표본으로 전체 수 추정하기", "표본 비율로 모집단의 수를 추정하고 표본마다 값이 달라질 수 있음을 설명해요."], ["Estimating a population total", "Use a sample proportion to estimate a total and explain why estimates vary."], ["用样本估计总体数量", "用样本比例估计总体数量，并说明不同样本的估计为何会变化。"])
    ] }),
    makeCourse({ cluster: "7.SP.B", goalId: "school-g7-spb", goalLabel: ["Grade 7 · 7.SP.B Distributions", "七年级 · 7.SP.B 分布", "Grade 7 · 7.SP.B 분포"], courseLabel: ["7.SP.B Compare distributions", "7.SP.B 比较分布", "7.SP.B 분포 비교"], clusterLabel: ["Compare distributions", "比较分布", "분포 비교"], mockPage: "grade7-sp-b-mock-exam.html", courseKey: "spb", mockItemPrefix: "sp-b-m", mockTargetPattern: /^g7spb-\d{2}$/, rows: [
      row("distribution-overlap", "7.SP.B.3", "unit-concept-1", ["두 분포의 중심과 겹침", "같은 눈금의 그래프에서 두 분포의 중심·산포·겹침을 비교해요."], ["Centers and overlap", "Compare centers, spread, and overlap on aligned graphs."], ["分布的中心与重叠", "在对齐的图表上比较两个分布的中心、离散程度和重叠。"]),
      row("compare-centers-spread", "7.SP.B.4", "unit-concept-2", ["중심과 산포로 집단 비교", "평균·평균절대편차 또는 중앙값·사분위범위로 두 집단을 비교해요."], ["Compare groups by center and spread", "Compare groups using mean and MAD or median and IQR."], ["用中心与离散程度比较群体", "用平均数与平均绝对偏差，或中位数与四分位距比较群体。"])
    ] }),
    makeCourse({ cluster: "7.SP.C.models", goalId: "school-g7-spc-models", goalLabel: ["Grade 7 · 7.SP.C Models", "七年级 · 7.SP.C 概率模型", "Grade 7 · 7.SP.C 확률 모델"], courseLabel: ["7.SP.C Probability models and simulation", "7.SP.C 概率模型与模拟试验", "7.SP.C 확률 모델과 모의실험"], clusterLabel: ["Probability models and simulation", "概率模型与模拟试验", "확률 모델과 모의실험"], mockPage: "grade7-sp-c-models-mock-exam.html", courseKey: "spcm", mockItemPrefix: "sp-cm-m", mockTargetPattern: /^g7spcm-0[1-8]$/, rows: [
      row("likelihood", "7.SP.C.5", "unit-concept-1", ["가능성의 크기", "사건의 가능성을 0과 1 사이의 수로 설명해요."], ["Likelihood", "Describe how likely an event is using a number from 0 to 1."], ["可能性大小", "用0到1之间的数描述事件发生的可能性。"]),
      row("relative-frequency", "7.SP.C.6", "unit-concept-2", ["상대도수로 확률 추정", "시행 자료의 상대도수로 사건의 확률을 추정해요."], ["Estimate with relative frequency", "Estimate an event's probability from relative frequencies in trial data."], ["用相对频率估计概率", "根据试验数据中的相对频率估计事件概率。"]),
      row("data-probability-model", "7.SP.C.7b", "unit-concept-3", ["자료로 확률 모델 만들기", "관찰한 상대도수를 결과별 확률 모델로 나타내요."], ["Build a probability model from data", "Represent observed relative frequencies as outcome probabilities."], ["依据数据建立概率模型", "把观察到的相对频率表示为各结果的概率。"]),
      row("compound-event-simulation", "7.SP.C.8c", "unit-concept-4", ["복합사건 모의실험", "모의실험을 설계하고 결과의 상대도수로 복합사건을 살펴봐요."], ["Simulate compound events", "Design a simulation and use outcome relative frequencies to study a compound event."], ["复合事件模拟试验", "设计模拟试验，并用结果的相对频率研究复合事件。"])
    ] })
  ];
  const courses = Object.freeze({
    "7.NS.A": Object.freeze({ goalId: "school-g7-nsa", topics, topicOrder, standards: standardByTopic,
      anchors: anchorByTopic, mockPage: "grade7-ns-a-mock-exam.html", courseKey: "nsa", mockItemPrefix: "ns-a-m", mockTargetPattern: /^g7nsa-(?:w|pr)\d{2}$/ }),
    "7.RP.A": Object.freeze({ goalId: "school-g7-rpa", topics: rpTopics,
      topicOrder: Object.freeze(["unit-rates", "proportional-representations", "proportions-percent"]),
      standards: Object.freeze({ "unit-rates": "7.RP.A.1", "proportional-representations": "7.RP.A.2", "proportions-percent": "7.RP.A.3" }),
      anchors: Object.freeze({ "unit-rates": "unit-concepts", "proportional-representations": "unit-concept-2", "proportions-percent": "unit-practice" }),
      mockPage: "grade7-rp-a-mock-exam.html", courseKey: "rpa", mockItemPrefix: "rp-a-m", mockTargetPattern: /^g7rpa-(?:w|pr)\d{2}$/ }),
    "7.SP.C": Object.freeze({ goalId: "school-g7-spc",
      topics: Object.freeze({
        ko: Object.freeze({
          "equally-likely-outcomes": Object.freeze(["가능성이 같은 결과", "가능한 결과가 왜 같은 가능성인지 설명하고, 유리한 결과 수를 전체 결과 수로 나누어 확률을 나타내요."]),
          "compound-event-outcomes": Object.freeze(["두 시행의 결과와 확률", "표나 순서쌍으로 두 시행의 결과를 나타내요. 되돌려 놓지 않는 경우도 구별해 세고 확률을 구해요."])
        }),
        en: Object.freeze({
          "equally-likely-outcomes": Object.freeze(["Equally likely outcomes", "Explain why outcomes are equally likely and find probability as favourable outcomes over all outcomes."]),
          "compound-event-outcomes": Object.freeze(["Outcomes and probability for two trials", "Represent two-trial outcomes with tables or ordered pairs, including draws without replacement, and find probabilities."])
        }),
        "zh-Hans": Object.freeze({
          "equally-likely-outcomes": Object.freeze(["等可能结果", "说明各结果为什么等可能，并用有利结果数除以全部结果数表示概率。"]),
          "compound-event-outcomes": Object.freeze(["两次试验的结果与概率", "用表格或有序数对表示两次试验的结果，包括不放回的情形，并求概率。"])
        })
      }),
      topicOrder: Object.freeze(["equally-likely-outcomes", "compound-event-outcomes"]),
      standards: Object.freeze({ "equally-likely-outcomes": "7.SP.C.7a", "compound-event-outcomes": "7.SP.C.8a" }),
      anchors: Object.freeze({ "equally-likely-outcomes": "unit-concepts", "compound-event-outcomes": "unit-concept-2" }),
      mockPage: "grade7-sp-c-mock-exam.html", courseKey: "spc", mockItemPrefix: "sp-c-m", mockTargetPattern: /^g7spc-0[1-8]$/ }),
    ...Object.fromEntries(publicCourses.map(course => [course.clusterId, course]))
  });
  function courseForCluster(cluster) { return Object.hasOwn(courses, cluster) ? courses[cluster] : null; }
  function topicForCourse(cluster, key) { const course = courseForCluster(cluster); return !!course && Object.prototype.hasOwnProperty.call(course.standards, key); }
  function standardForCourse(cluster, key) { const course = courseForCluster(cluster); return topicForCourse(cluster, key) ? course.standards[key] : null; }
  function anchorForCourse(cluster, key) { const course = courseForCluster(cluster); return topicForCourse(cluster, key) ? course.anchors[key] : null; }
  let reviewPractice = root && root.GFIELDGrade7MockReviewPractice;
  if (!reviewPractice && typeof module === "object" && module.exports) {
    try { reviewPractice = require("./grade7-mock-review-practice.js"); } catch (_error) { reviewPractice = null; }
  }
  function topicForMockCourse(cluster, item, targetId) {
    const course = courseForCluster(cluster);
    if (!course || !item || typeof item.id !== "string" || typeof item.standard !== "string" || typeof targetId !== "string") return null;
    if (!item.id.startsWith(course.mockItemPrefix) || !course.mockTargetPattern.test(targetId)) return null;
    const linkedTarget = reviewPractice && reviewPractice[cluster] && reviewPractice[cluster].targetIds[item.id];
    if (!linkedTarget || linkedTarget !== targetId) return null;
    if (cluster === "7.NS.A") return topicForMock(item, targetId);
    if (cluster === "7.RP.A") {
      if (item.standard === "7.RP.A.1") return "unit-rates";
      if (item.standard === "7.RP.A.2" || /^7\.RP\.A\.2[a-d]$/.test(item.standard)) return "proportional-representations";
      if (item.standard === "7.RP.A.3") return "proportions-percent";
      return null;
    }
    if (cluster === "7.SP.C") {
      if (item.standard === "7.SP.C.7a") return "equally-likely-outcomes";
      if (["7.SP.C.8a", "7.SP.C.8b"].includes(item.standard)) return "compound-event-outcomes";
      return null;
    }
    return course.topicByStandard[item.standard] || null;
  }
  const api = Object.freeze({ topics, topicOrder, hasTopic, standardFor, anchorFor, topicForMock, courses, publicCourses: Object.freeze(publicCourses),
    courseForCluster, topicForCourse, standardForCourse, anchorForCourse, topicForMockCourse });
  return api;
});
