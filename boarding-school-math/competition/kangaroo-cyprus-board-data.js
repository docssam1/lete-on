(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDKangarooCyprusBoardData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const rect = (x, y, right, bottom) => [[x, y], [right, y], [right, bottom], [x, bottom], [x, y]];
  const line = (x, y, right, bottom) => [[x, y], [right, bottom]];
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const practice = (prompt, answer, solution, similarTitle, similarHint) => ({
    prompt, answer, solution,
    ...(similarTitle && { similarTitle }),
    ...(similarHint && { similarHint })
  });

  const chars = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };
  function notation(expression) {
    return (expression.match(/(?:√)?\d+\/\d+|√\d+|\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu) || []).map(token => {
      if (/^√?\d+\/\d+$/u.test(token)) {
        const [numerator, denominator] = token.split("/");
        const top = numerator.startsWith("√")
          ? `<msqrt><mn>${numerator.slice(1)}</mn></msqrt>`
          : `<mn>${numerator}</mn>`;
        return `<mfrac>${top}<mn>${denominator}</mn></mfrac>`;
      }
      if (/^√\d+$/u.test(token)) return `<msqrt><mn>${token.slice(1)}</mn></msqrt>`;
      if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
      if (/^[A-Za-zπ]+$/u.test(token)) return `<mi>${token}</mi>`;
      return `<mo>${chars[token] || token}</mo>`;
    }).join("");
  }
  function forPaper(pageEnds, sourceAnswers, questionFrames, {
    firstPage = 1,
    pointsPerPixel = [595.32 / 708, 841.92 / 1000]
  } = {}) {
    const toPage = point => point.map((value, axis) => +(value * pointsPerPixel[axis]).toFixed(2));
    const crop = ([x, y, right, bottom]) => [...toPage([x, y]), ...toPage([right - x, bottom - y])];

    function step(title, text, frame, paths, math = [], labels = []) {
      return {
        title, text, crop: crop(frame), showOnlyStepMath: true,
        marks: paths.map(points => points.map((point, i) => (i ? "L" : "M") + toPage(point).join(" ")).join(" ")),
        math: math.map(notation),
        labels: labels.map(([x, y, text]) => {
          const [pageX, pageY] = toPage([x, y]);
          return { x: pageX, y: pageY, text };
        })
      };
    }

    function lesson(number, domain, skill, title, hint, steps, similar) {
      return {
        sourceConcepts: [skill], domain, title, hint, ...similar,
        source: { page: pageEnds.findIndex(end => number <= end) + firstPage, answer: sourceAnswers[number - 1],
          crop: crop(questionFrames[number - 1]), steps }
      };
    }

    return { lesson, step, tr, line, rect, practice };
  }
  return Object.freeze({ forPaper });
});
