/* 4-1 심화 6단원 네 번째 배치 원문 판서. 이 배치의 그림 문제에만 풀이를 얹는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B } = kit;
  const id = suffix => `4-1-u6-${suffix}`;
  const compact = value => String(value || "").replace(/[\s,]/gu, "");
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const noBoard = () => null;
  const T = (x, y, value, size = 16, on = 0) => ({ k: "t", c: [x, y], s: String(value), col: B, size, on });
  const centerOf = (svg, selector) => {
    const node = svg?.querySelector(selector);
    if (!node) return null;
    const x = Number(node.getAttribute("x")), y = Number(node.getAttribute("y"));
    return [x + Number(node.getAttribute("width")) / 2, y + Number(node.getAttribute("height")) / 2];
  };
  const spec = (suffix, answer, kind, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const svg = prompt?.querySelector(`svg[data-u6d-kind="${kind}"]`);
      if (!svg || compact(question?.answer) !== compact(answer)) return null;
      return build(svg, question);
    };
  };

  ["t4", ...Array.from({ length: 10 }, (_, index) => `t4-${index + 2}`)].forEach(suffix => {
    ORIG[id(suffix)] = noBoard;
  });

  // 개념탐구 4: 목표 ㄴ자 도형의 비어 있는 위 칸에 결과를 쓴다.
  spec("t4", "100", "concept-l-shapes", svg => {
    const target = centerOf(svg, '[data-u6d-cell="target-top"]');
    const cells = svg.querySelectorAll("[data-u6d-cell]");
    if (!target || cells.length !== 12) return null;
    return make(
      ["보기의 ㄴ자 배열 세 개", "목표 배열 아래쪽 수 30, 10"],
      "위 빈칸에 알맞은 수",
      [
        st("보기에서 위 수는 아래 두 수를 곱하고 3으로 나눈 값이에요.", "9×2÷3=6 · 8×9÷3=24 · 5×9÷3=15", [
          { k: "ring", text: "6", col: B },
          { k: "ring", text: "24", col: B },
          { k: "ring", text: "15", col: B }
        ], [], ""),
        st("목표 ㄴ자에도 같은 규칙을 적용해요.", "30×10÷3=100", [T(target[0], target[1], "100", 17)], [], "")
      ],
      { ops: [], hl: ["위 빈칸"] }
    );
  });

  // 예제 4-3: 네 꼭짓점의 위·아래 합을 곱하는 규칙을 원문 네모 위에 표시한다.
  spec("t4-4", "437", "example-corner-boards", svg => {
    const centers = ["first", "second", "target"].map(key => svg.querySelector(`[data-u6d-center-value="${key}"]`));
    const target = centerOf(svg, '[data-u6d-center="target"]');
    if (centers.some(node => !node) || !target || svg.querySelectorAll("[data-u6d-corner]").length !== 12) return null;
    return make(
      ["첫째 그림의 가운데 수 21", "둘째 그림의 가운데 수 165"],
      "세 번째 그림의 (가)",
      [
        st("위쪽 두 수의 합과 아래쪽 두 수의 합을 곱해요.", "(1+2)×(3+4)=21", [{ k: "ring", text: "21", col: B }], ["21"], ""),
        st("두 번째 그림도 같은 규칙이에요.", "(5+6)×(7+8)=165", [{ k: "ring", text: "165", col: B }], ["165"], ""),
        st("세 번째 그림에 같은 방법을 적용해요.", "(9+10)×(11+12)=19×23=437", [T(target[0], target[1], "437", 12)], [], "")
      ],
      { ops: [], hl: ["(가)"] }
    );
  });

  // 예제 4-4: 자리 숫자 합을 이어 가며 맨 아래 물음표 네모에 답한다.
  spec("t4-5", "16", "digit-sum-tree", svg => {
    const target = svg.querySelector('[data-u6d-node="answer-box"]');
    const question = svg.querySelector('[data-u6d-node="question-mark"]');
    if (!target || !question || svg.querySelectorAll("[data-u6d-branch]").length !== 8) return null;
    const x = Number(target.getAttribute("x")), y = Number(target.getAttribute("y"));
    return make(
      ["윗줄 수 17, 23", "가운데 연결 수 13"],
      "맨 아래 물음표 안의 수",
      [
        st("이어진 두 수의 자리 숫자를 모두 더해요.", "1+7+2+3=13", [{ k: "ring", text: "17", col: B }, { k: "ring", text: "23", col: B }, { k: "ring", text: "13", col: B }], [], ""),
        st("왼쪽 갈래는 47과 13, 오른쪽 갈래는 13과 69를 더해요.", "4+7+1+3=15 · 1+3+6+9=19", [{ k: "ring", text: "47", col: B }, { k: "ring", text: "69", col: B }], [], ""),
        st("마지막으로 15와 19의 자리 숫자를 더해요.", "1+5+1+9=16", [T(x + Number(target.getAttribute("width")) / 2, y + Number(target.getAttribute("height")) / 2, "16", 13)], [], "")
      ],
      { ops: [], hl: ["물음표"] }
    );
  });

  // Mission 4: 원·사각형·삼각형의 같은 모양끼리 아래로 이어진 화살표 위에서 규칙을 확인한다.
  spec("t4-9", "43", "mission4-shape-flow", svg => {
    const target = svg.querySelector('[data-u6d-shape="bottom-6"]');
    if (!target || svg.querySelectorAll("[data-u6d-arrow-line]").length !== 6) return null;
    return make(
      ["원 1→3", "사각형 2→7", "삼각형 5→19", "원 7→27", "사각형 8→31"],
      "마지막 삼각형 안에 쓸 수",
      [
        st("위 수에 4를 곱하고 1을 빼면 아래 수가 돼요.", "1×4−1=3 · 2×4−1=7", [{ k: "ring", text: "1", col: B }, { k: "ring", text: "3", col: B }, { k: "ring", text: "2", col: B }, { k: "ring", text: "7", col: B }], [], ""),
        st("다른 두 쌍도 같은 규칙을 확인해요.", "5×4−1=19 · 8×4−1=31", [{ k: "ring", text: "5", col: B }, { k: "ring", text: "19", col: B }, { k: "ring", text: "8", col: B }, { k: "ring", text: "31", col: B }], [], ""),
        st("11에도 같은 규칙을 적용해요.", "11×4−1=43", [T(428, 108, "43", 13)], [], "")
      ],
      { ops: [], hl: ["빈 곳"] }
    );
  });

  // Mission 6: 세 삼각형의 값 관계를 확인하고 세 번째 삼각형 안에 답을 쓴다.
  spec("t4-11", "72", "mission6-triangles", svg => {
    const target = svg.querySelector('[data-u6d-triangle-center="target"]');
    if (!target || svg.querySelectorAll("[data-u6d-triangle-node]").length !== 9) return null;
    const x = Number(target.getAttribute("x")), y = Number(target.getAttribute("y"));
    return make(
      ["첫째: 2, 3, 4 가운데 18", "둘째: 3, 4, 6 가운데 36"],
      "세 번째 삼각형의 (가)",
      [
        st("왼쪽 아래 수에 위 수와 오른쪽 아래 수의 합을 곱해요.", "3×(2+4)=18", [{ k: "ring", text: "18", col: B }], [], ""),
        st("두 번째도 같은 규칙이에요.", "4×(3+6)=36", [{ k: "ring", text: "36", col: B }], [], ""),
        st("세 번째 삼각형에 적용해요.", "6×(2+10)=72", [T(x, y, "72", 13)], [], "")
      ],
      { ops: [], hl: ["(가)"] }
    );
  });
})(window);
