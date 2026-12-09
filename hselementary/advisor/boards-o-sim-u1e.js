/* 4-1 심화 1단원 다섯 번째 배치 원문 판서(인쇄 12~13쪽). 유사문제에는 붙이지 않는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;
  const compact = value => String(value || "").replace(/\s/gu, "");

  // 그림·표·빈 답 칸이 없는 순수 글·계산 문항은 규칙형 판서를 차단한다.
  ["t5", "t5-2", "t5-3", "t5-4", "t5-5", "t5-6", "t5-8", "t5-9", "t5-10", "t5-11"]
    .forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  // Mission 2: 원문의 네모 칸에 최댓값을 채워 마지막 화면에서도 답이 보이게 한다.
  ORIG[id("t5-7")] = ({ svg, question }) => {
    const slot = svg && svg.querySelector('[data-u1e-slot="blank"]');
    if (!svg || svg.getAttribute("data-u1e-mission2-number") !== "84□37516"
      || !slot || compact(question.answer) !== "3") return null;
    const x = Number(slot.getAttribute("x")) + Number(slot.getAttribute("width")) / 2;
    const y = Number(slot.getAttribute("y")) + Number(slot.getAttribute("height")) / 2;
    const digit = [{ k: "t", c: [x, y], s: "3", col: B, size: 21, on: 0 }];
    return {
      given: ["84□37516", "거꾸로 쓴 수"],
      ask: "각 자리 수의 합이 가장 큰 □",
      steps: [
        st("수를 거꾸로 쓰면 자릿수의 순서가 반대가 돼요.", "84□37516 → 61573□48", [], [], ""),
        st("□에 0부터 9까지 넣어 합의 각 자리 수를 비교해요.", "□=0~9일 때: 32, 34, 36, 38, 31, 24, 26, 28, 30, 32", [], [], ""),
        st("자리 수의 합이 가장 큰 것은 □=3일 때예요.", "84337516 + 61573348 = 145910864, 자리 수의 합 = 38", digit, [], "")
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
})(window);
