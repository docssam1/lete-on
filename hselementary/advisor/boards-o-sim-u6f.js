/* 4-1 심화 6단원 여섯 번째 배치 원문 판서. 판서는 원문 SVG 위에서 단계별로 진행한다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, G, R } = kit;
  const id = suffix => `4-1-u6-${suffix}`;
  const compact = value => String(value || "").replace(/[\s,]/gu, "");
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const noBoard = () => null;
  const cardSvg = (prompt, kind, count) => {
    const svg = prompt?.querySelector(`svg[data-u6f-kind="${kind}"]`) || null;
    if (!svg || svg.querySelectorAll("[data-u6f-card-box]").length !== count) return null;
    return svg;
  };
  const cardCenter = (svg, index) => {
    const node = svg?.querySelector(`[data-u6f-card-box="${index}"]`);
    if (!node) return null;
    return [Number(node.getAttribute("x")) + Number(node.getAttribute("width")) / 2,
      Number(node.getAttribute("y")) + Number(node.getAttribute("height")) / 2];
  };
  const allIds = ["t6", ...Array.from({ length: 10 }, (_, index) => `t6-${index + 2}`)];
  allIds.forEach(suffix => { ORIG[id(suffix)] = noBoard; });
  const spec = (suffix, answer, kind, count, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const svg = cardSvg(prompt, kind, count);
      if (!svg || compact(question?.answer) !== compact(answer)) return null;
      return build(svg, question);
    };
  };
  const inlineSpec = (suffix, answer, kind, values, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const group = prompt?.querySelector(`[data-u6f-kind="${kind}"]`) || null;
      const cards = Array.from(group?.querySelectorAll("[data-u6f-card-box]") || []);
      if (compact(question?.answer) !== compact(answer) || cards.length !== values.length) return null;
      if (cards.some((card, index) => card.getAttribute("data-u6f-card-value") !== values[index])) return null;
      return build(group, question);
    };
  };

  // 개념탐구 6: 정수 부분이 가능한 카드만 골라 수를 빠짐없이 더한다.
  spec("t6", "9.330", "concept-decimal-cards", 5, svg => {
    const zero = cardCenter(svg, 1), one = cardCenter(svg, 2);
    if (!zero || !one) return null;
    return make(
      ["수 카드 0, 1, 3, 4", "소수점 카드"],
      "3보다 작은 소수 세 자리 수의 합",
      [
        st("소수점 앞의 숫자가 0 또는 1이어야 3보다 작아요.", "정수 부분: 0 또는 1", [
          { k: "ring", text: "0", col: G }, { k: "ring", text: "1", col: G }
        ], ["3보다 작은"], ""),
        st("0으로 시작하는 여섯 수를 더해요.", "0.134+0.143+0.314+0.341+0.413+0.431=1.776", [], [], ""),
        st("1로 시작하는 여섯 수를 더해요.", "1.034+1.043+1.304+1.340+1.403+1.430=7.554", [], [], ""),
        st("두 합을 더합니다.", "1.776+7.554=9.330", [], [], "")
      ],
      { ops: [], hl: ["모든 수들의 합"] }
    );
  });

  // 예제 6-1: 백의 자리에 0을 둘 수 없는 점과 중복된 1 카드를 반영한다.
  inlineSpec("t6-2", "59개", "example61-cards", ["0", "1", "1", "2", "3", "4"], () => {
    return make(
      ["수 카드 0, 1, 1, 2, 3, 4", "세 자리 자연수"],
      "서로 다른 세 자리 자연수의 개수",
      [
        st("백의 자리에는 0이 올 수 없어요.", "첫 자리에 0 제외", [{ k: "ring", text: "0", col: R, on: 0 }], ["세 자리 자연수"], "이때만 백의 자리에 0을 놓지 않아요."),
        st("백의 자리가 1이면 남은 숫자는 모두 달라요.", "5×4=20", [{ k: "ring", text: "1", col: G, on: 1 }, { k: "ring", text: "1", col: G, on: 2 }], [], ""),
        st("백의 자리가 2, 3, 4이면 남은 두 자리의 서로 다른 배열은 각각 13개예요.", "13×3=39", [{ k: "ring", text: "2", col: G, on: 3 }, { k: "ring", text: "3", col: G, on: 4 }, { k: "ring", text: "4", col: G, on: 5 }], [], "두 장의 1 카드를 바꾸어도 같은 수는 한 번만 셉니다."),
        st("20개와 39개를 더해요.", "20+39=59", [], [], "")
      ],
      { ops: [], hl: ["모두 몇 개인가"] }
    );
  });

  // 예제 6-2: 네 숫자를 실제 카드 순서대로 배열해 별표 후보를 검토한다.
  spec("t6-3", "7, 9", "example62-cards", 5, svg => {
    if (!cardCenter(svg, 4) || !cardCenter(svg, 5)) return null;
    return make(
      ["숫자 카드 3, 6, 8, ★", "소수점 카드"],
      "두 수의 차가 0.009가 되게 하는 ★",
      [
        st("★에 7을 놓고 가장 작은 두 수를 만들어요.", "3.678, 3.687 · 3.687−3.678=0.009", [{ k: "ring", text: "★", col: G }], ["0.009"], ""),
        st("★에 9를 놓아도 조건을 만족해요.", "3.689, 3.698 · 3.698−3.689=0.009", [], [], ""),
        st("0부터 9까지 확인하면 두 경우뿐이에요.", "★=7 또는 9", [], ["★"], "")
      ],
      { ops: [], hl: ["★에 알맞은 수"] }
    );
  });

  // Mission 1: 일의·십의·백의 자리에서 5가 나타나는 횟수를 분리해 센다.
  ORIG[id("t6-6")] = ({ prompt, question }) => {
    const svg = prompt?.querySelector('svg[data-u6f-kind="mission1-boxed-multiples"]') || null;
    if (!svg || (svg.querySelectorAll("[data-u6f-seq-digit]").length < 13) || compact(question?.answer) !== "80장") return null;
    return make(
      ["5, 10, 15, 20, …, 550, 555"],
      "숫자 5가 쓰인 카드 수",
      [
        st("일의 자리에 5가 있는 수는 5부터 555까지 10씩 커져요.", "(555−5)÷10+1=56", [{ k: "ring", text: "5", col: G }], ["5가 쓰인"], ""),
        st("십의 자리에 5가 있는 수는 12개예요.", "50, 55, 150, 155, …, 550, 555 → 12", [], [], ""),
        st("백의 자리에 5가 있는 수는 12개예요.", "500, 505, …, 550, 555 → 12", [], [], ""),
        st("자리별 횟수를 더해요.", "56+12+12=80장", [], [], "")
      ],
      { ops: [], hl: ["몇 장 사용되었는가"] }
    );
  };

  // Mission 2: 짝수의 일의 자리를 기준으로 경우를 나눈다.
  spec("t6-7", "60개", "mission2-even-cards", 5, svg => {
    if (![1, 3, 5].every(index => cardCenter(svg, index))) return null;
    return make(
      ["수 카드 0, 3, 4, 5, 8"],
      "만들 수 있는 짝수의 개수",
      [
        st("짝수의 일의 자리에는 0, 4, 8이 와요.", "끝자리: 0, 4, 8", [
          { k: "ring", text: "0", col: G }, { k: "ring", text: "4", col: G }, { k: "ring", text: "8", col: G }
        ], ["짝수"], ""),
        st("일의 자리가 0이면 나머지 네 카드를 배열해요.", "4×3×2×1=24", [], [], ""),
        st("일의 자리가 4 또는 8이면 백의 자리에 0이 올 수 없어요.", "각각 3×3×2×1=18", [], [], ""),
        st("세 경우를 더해요.", "24+18+18=60개", [], [], "")
      ],
      { ops: [], hl: ["짝수의 개수"] }
    );
  });

  // Mission 3: 물음표 카드의 값을 식에서 확인하고 큰 수·작은 수의 차를 검산한다.
  spec("t6-8", "5", "mission3-missing-card", 5, svg => {
    if (!cardCenter(svg, 4)) return null;
    return make(
      ["수 카드 3, 6, 4, ?, 7", "카드 숫자는 서로 다름"],
      "비어 있는 수 카드의 숫자",
      [
        st("이미 있는 숫자와 다른 후보를 살펴봐요.", "?≠3, 4, 6, 7", [{ k: "ring", text: "?", col: G }], ["비어 있는 수 카드"], ""),
        st("?에 5를 놓으면 가장 큰 수와 작은 수가 정해져요.", "76543, 34567", [], [], ""),
        st("두 수의 차가 원문과 같아요.", "76543−34567=41976", [], ["41976"], "")
      ],
      { ops: [], hl: ["알맞은 수"] }
    );
  });

  // Mission 4: 두 자리와 세 자리 자연수를 나누어 센다.
  inlineSpec("t6-9", "14개", "mission4-range-cards", ["0", "1", "3", "4"], () => {
    return make(
      ["수 카드 0, 1, 3, 4", "40<n<400"],
      "조건을 만족하는 자연수의 개수",
      [
        st("두 자리 수 가운데 40보다 큰 수는 41, 43이에요.", "2개", [{ k: "ring", text: "4", col: G, on: 3 }], ["40보다 크고"], ""),
        st("세 자리 수는 백의 자리가 1 또는 3이어야 해요.", "1□□: 3×2=6 · 3□□: 3×2=6", [{ k: "ring", text: "1", col: G, on: 1 }, { k: "ring", text: "3", col: G, on: 2 }], ["400보다 작은"], ""),
        st("두 자리와 세 자리 수를 더해요.", "2+6+6=14개", [], [], "")
      ],
      { ops: [], hl: ["모두 몇 개인가"] }
    );
  });
})(window);
