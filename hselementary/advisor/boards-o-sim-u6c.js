/* 4-1 심화 6단원 세 번째 배치 원문 판서. 이 배치 밖의 문항은 건드리지 않는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B } = kit;
  const id = suffix => `4-1-u6-${suffix}`;
  const compact = value => String(value || "").replace(/[\s,]/gu, "");
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const figureFor = (prompt, kind) => prompt?.querySelector(`svg[data-u6c-kind="${kind}"]`) || null;
  const position = (svg, selector) => {
    const node = svg?.querySelector(selector);
    if (!node) return null;
    return [Number(node.getAttribute("x")), Number(node.getAttribute("y"))];
  };
  const T = (x, y, value, size = 15, color = B) => ({ k: "t", c: [x, y], s: String(value), col: color, size, on: 0 });
  const atCell = (svg, selector, value, size = 15) => {
    const node = svg?.querySelector(selector);
    if (!node) return null;
    const x = Number(node.getAttribute("x")), y = Number(node.getAttribute("y"));
    return T(x + Number(node.getAttribute("width")) / 2, y + Number(node.getAttribute("height")) / 2, value, size);
  };
  const board = (suffix, expectedAnswer, kind, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const svg = figureFor(prompt, kind);
      if (!svg || compact(question.answer) !== compact(expectedAnswer)) return null;
      return build(svg, question);
    };
  };
  const noBoard = () => null;
  ["t3", ...Array.from({ length: 10 }, (_, index) => `t3-${index + 2}`)].forEach(suffix => {
    ORIG[id(suffix)] = noBoard;
  });

  // 예제 3-4: 원문 3×3 예시의 가운데 수를 짚고, 식과 가장 작은 수를 보인다.
  board("t3-5", "189", "example-table", svg => {
    const centerCell = position(svg, '[data-u6c-e34-value="3,3"]');
    const boxed = svg.querySelector('[data-u6c-e34-box]');
    if (!centerCell || !boxed || svg.querySelectorAll("[data-u6c-e34-cell]").length !== 64) return null;
    return make(
      ["원문 예시의 3×3 칸 합은 171", "표는 한 줄에 8개씩 배열"],
      "합이 1782인 9개 수 중 가장 작은 수",
      [
        st("처음 3×3 칸의 가운데 수는 19예요.", "171÷9=19", [{ k: "ring", text: "19", col: B }], ["171"], ""),
        st("새 3×3 칸도 가운데 수의 9배가 합이에요.", "1782÷9=198", [], ["1782"], ""),
        st("가장 작은 수는 가운데에서 한 행 위, 한 칸 왼쪽이에요.", "198−8−1=189", [], [], "")
      ]
    );
  });

  // Mission 3: 원문 표의 2×3 예시를 짚고, 같은 구조의 여섯 수를 계산한다.
  board("t3-8", "76", "mission3-table", svg => {
    const example = svg.querySelector('[data-u6c-m3-example-box]');
    if (!example || svg.querySelectorAll("[data-u6c-m3-value]").length < 30) return null;
    const x = Number(example.getAttribute("x")), y = Number(example.getAttribute("y"));
    const w = Number(example.getAttribute("width")), h = Number(example.getAttribute("height"));
    const outline = { k: "p", d: `M${x} ${y}H${x + w}V${y + h}H${x}Z`, w: 2.5, col: B, on: 0 };
    return make(
      ["한 행 아래의 수는 7만큼 커짐", "원문 예시의 여섯 수의 합은 81"],
      "합이 429인 직사각형의 가장 큰 수",
      [
        st("예시의 점선 안은 9, 10, 11과 16, 17, 18이에요.", "9+10+11+16+17+18=81", [outline], ["81"], ""),
        st("새 직사각형의 수는 □, □+1, □+2와 □+7, □+8, □+9예요.", "여섯 수의 합=6×□+27", [], ["429"], ""),
        st("6×□+27=429에서 □=67이에요.", "67, 68, 69; 74, 75, 76", [], [], "")
      ]
    );
  });

  // Mission 6: 빈칸에 세 칸 주기를 써 넣고 회색 칸의 답을 마지막에 확인한다.
  board("t3-11", "5", "mission6-cross", svg => {
    const horizontal = Array.from({ length: 12 }, (_, index) => svg.querySelector(`[data-u6c-hcell="${index + 1}"]`));
    const vertical = Array.from({ length: 12 }, (_, index) => svg.querySelector(`[data-u6c-vcell="${index + 1}"]`));
    const target = horizontal[7];
    if (horizontal.some(node => !node) || vertical.some(node => !node) || !target || svg.querySelectorAll("rect[data-u6c-hcell]").length !== 12) return null;
    const verticalValues = [3, 10, 8, 3, 10, 8, 3, 10, 8, 3, 10, 8];
    const verticalInk = verticalValues.flatMap((value, index) => {
      if (index === 0 || index === 11) return [];
      return [atCell(svg, `[data-u6c-vcell="${index + 1}"]`, value, 14)].filter(Boolean);
    });
    const targetX = Number(target.getAttribute("x")) + Number(target.getAttribute("width")) / 2;
    const targetY = Number(target.getAttribute("y")) + Number(target.getAttribute("height")) / 2;
    const horizontalValues = [5, 5, 10, 5, 5, 10, 5, 5, 10, 5, 5, 10];
    const horizontalInk = [T(targetX, targetY, "5", 15), ...horizontalValues.flatMap((value, index) => {
      if (index === 0 || index === 7 || index === 8) return [];
      return [atCell(svg, `[data-u6c-hcell="${index + 1}"]`, value, 14)].filter(Boolean);
    })];
    return make(
      ["가로 1번째 칸은 5", "세로 1번째 칸은 3", "세로 12번째 칸은 8", "가로 9번째와 세로 8번째 칸이 겹침"],
      "회색 칸에 들어갈 수",
      [
        st("인접한 세 수의 합이 계속 같으므로 세 칸마다 같은 수가 되풀이돼요.", "첫째=넷째, 둘째=다섯째, 셋째=여섯째", [
          { k: "ring", text: "3", col: B },
          { k: "ring", text: "8", col: B }
        ], [], ""),
        st("세로의 세 수는 3, □, 8이고 합은 21이에요.", "3+□+8=21 → □=10", verticalInk, [], ""),
        st("세로 8번째와 겹치는 가로 9번째 칸은 10이에요.", "가로는 5, 5, 10이 되풀이돼요.", horizontalInk, [], "")
      ],
      { ops: [], hl: ["색칠된 칸"] }
    );
  });
})(window);
