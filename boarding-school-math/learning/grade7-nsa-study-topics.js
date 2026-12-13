(function (root) {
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
  const courses = Object.freeze({
    "7.NS.A": Object.freeze({ goalId: "school-g7-nsa", topics, topicOrder, standards: standardByTopic,
      anchors: anchorByTopic, mockPage: "grade7-ns-a-mock-exam.html", courseKey: "nsa" }),
    "7.RP.A": Object.freeze({ goalId: "school-g7-rpa", topics: rpTopics,
      topicOrder: Object.freeze(["unit-rates", "proportional-representations", "proportions-percent"]),
      standards: Object.freeze({ "unit-rates": "7.RP.A.1", "proportional-representations": "7.RP.A.2", "proportions-percent": "7.RP.A.3" }),
      anchors: Object.freeze({ "unit-rates": "unit-concepts", "proportional-representations": "unit-concept-2", "proportions-percent": "unit-practice" }),
      mockPage: "grade7-rp-a-mock-exam.html", courseKey: "rpa" }),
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
      mockPage: "grade7-sp-c-mock-exam.html", courseKey: "spc" })
  });
  function courseForCluster(cluster) { return courses[cluster] || null; }
  function topicForCourse(cluster, key) { const course = courseForCluster(cluster); return !!course && Object.prototype.hasOwnProperty.call(course.standards, key); }
  function standardForCourse(cluster, key) { const course = courseForCluster(cluster); return topicForCourse(cluster, key) ? course.standards[key] : null; }
  function anchorForCourse(cluster, key) { const course = courseForCluster(cluster); return topicForCourse(cluster, key) ? course.anchors[key] : null; }
  function topicForMockCourse(cluster, item, targetId) {
    if (cluster === "7.SP.C") {
      if (!item || typeof item.id !== "string" || typeof targetId !== "string") return null;
      if (item.standard === "7.SP.C.7a" && /^g7spc-0[1-4]$/.test(targetId)) return "equally-likely-outcomes";
      if (["7.SP.C.8a", "7.SP.C.8b"].includes(item.standard) && /^g7spc-0[5-8]$/.test(targetId)) return "compound-event-outcomes";
      return null;
    }
    if (cluster === "7.NS.A") return topicForMock(item, targetId);
    if (cluster !== "7.RP.A" || !item || typeof item.id !== "string" || typeof targetId !== "string") return null;
    if (item.standard === "7.RP.A.1") return "unit-rates";
    if (item.standard === "7.RP.A.2" || /^7\.RP\.A\.2[a-d]$/.test(item.standard || "")) return "proportional-representations";
    if (item.standard === "7.RP.A.3") return "proportions-percent";
    return null;
  }
  const api = Object.freeze({ topics, topicOrder, hasTopic, standardFor, anchorFor, topicForMock, courses,
    courseForCluster, topicForCourse, standardForCourse, anchorForCourse, topicForMockCourse });
  root.GFIELDGrade7NSAStudyTopics = api;
  root.GFIELDGrade7StudyTopics = api;
})(typeof window === "undefined" ? globalThis : window);
