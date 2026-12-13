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
  root.GFIELDGrade7NSAStudyTopics = Object.freeze({ topics, topicOrder, hasTopic, standardFor, anchorFor, topicForMock });
})(typeof window === "undefined" ? globalThis : window);
