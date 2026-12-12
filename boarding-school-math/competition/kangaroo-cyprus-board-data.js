(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDKangarooCyprusBoardData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // The matched 2026 Cyprus A4 editions are 595.32 × 841.92 PDF points.
  // Authoring coordinates refer to their 708 × 1000 raster for easy alignment.
  const toPage = ([x, y]) => [x * 595.32 / 708, y * 841.92 / 1000].map(value => +value.toFixed(2));
  const crop = ([x, y, right, bottom]) => [...toPage([x, y]), ...toPage([right - x, bottom - y])];
  const rect = (x, y, right, bottom) => [[x, y], [right, y], [right, bottom], [x, bottom], [x, y]];
  const line = (x, y, right, bottom) => [[x, y], [right, bottom]];
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const practice = (prompt, answer, solution) => ({ prompt, answer, solution });

  const chars = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };
  function notation(expression) {
    return (expression.match(/\d+\/\d+|√\d+|\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu) || []).map(token => {
      if (/^\d+\/\d+$/u.test(token)) {
        const [a, b] = token.split("/");
        return `<mfrac><mn>${a}</mn><mn>${b}</mn></mfrac>`;
      }
      if (/^√\d+$/u.test(token)) return `<msqrt><mn>${token.slice(1)}</mn></msqrt>`;
      if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
      if (/^[A-Za-zπ]+$/u.test(token)) return `<mi>${token}</mi>`;
      return `<mo>${chars[token] || token}</mo>`;
    }).join("");
  }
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
  function forPaper(pageEnds, sourceAnswers, questionFrames) {
    function lesson(number, domain, skill, title, hint, steps, similar) {
      return {
        sourceConcepts: [skill], domain, title, hint, ...similar,
        source: { page: pageEnds.findIndex(end => number <= end) + 1, answer: sourceAnswers[number - 1],
          crop: crop(questionFrames[number - 1]), steps }
      };
    }

    return { lesson, step, tr, line, rect, practice };
  }
  return Object.freeze({ forPaper });
});
