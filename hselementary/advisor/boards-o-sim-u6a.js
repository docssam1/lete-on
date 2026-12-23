/* 4-1 심화 6단원 첫 배치 원문 판서(인쇄 62~63쪽). 원문 전용, 이전 u6 판서는 수정하지 않는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u6-${suffix}`;
  const noBoard = () => null;
  const compact = value => String(value || "").replace(/\s/gu, "");
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const ids = ["t1", ...Array.from({ length: 10 }, (_, index) => `t1-${index + 2}`)];
  ids.forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  const slotOps = (svg, slotIndex, value, on = 0) => {
    const rect = svg?.querySelector(`[data-u6a-slot="${slotIndex}"]`);
    if (!rect) return [];
    return [{
      k: "t",
      c: [Number(rect.getAttribute("x")) + Number(rect.getAttribute("width")) / 2,
        Number(rect.getAttribute("y")) + Number(rect.getAttribute("height")) / 2],
      s: String(value), col: B, size: 17, on
    }];
  };

  // Mission 1: 다섯 빈칸에 수열 순서대로 답을 적는다.
  ORIG[id("t1-6")] = ({ prompt, question }) => {
    if (!prompt || compact(question.answer) !== "(1)19,(2)81,(3)13,(4)9,(5)33") return null;
    const rows = [...prompt.querySelectorAll("svg[data-u6a-row]")];
    if (rows.length !== 5 || rows.some((svg, index) => svg.getAttribute("data-u6a-row") !== String(index + 1) || !svg.querySelector('[data-u6a-slot="0"]'))) return null;
    const values = ["19", "81", "13", "9", "33"];
    const reasons = [
      ["(1)은 4씩 커져요.", "15+4=19"],
      ["(2)는 3배씩 커져요.", "27×3=81"],
      ["(3)은 앞의 두 수를 더해요.", "5+8=13"],
      ["(4)는 1, 3, 6, 9가 되풀이돼요.", "빈칸=9"],
      ["(5)는 더하는 수가 2, 4, 6, 8, 10, …으로 커져요.", "23+10=33"]
    ];
    return make(
      ["다섯 수열의 규칙", "각 줄의 빈칸"],
      "□ 안에 알맞은 수",
      reasons.map(([say, equation], index) => st(say, equation, slotOps(rows[index], 0, values[index], index), [], ""))
    );
  };

  // Mission 4: 빈칸 세 곳을 채운 뒤 25번째 수와 ㉠을 분명히 답한다.
  ORIG[id("t1-9")] = ({ prompt, question }) => {
    const svg = prompt?.querySelector("svg[data-u6a-mission4]");
    if (!svg || compact(question.answer) !== "76" || svg.querySelectorAll("[data-u6a-slot]").length !== 3) return null;
    return make(
      ["둘째 수 7", "다섯째 수 16", "앞의 수에 같은 수를 더하는 규칙"],
      "25번째 수 ㉠",
      [
        st("둘째 수에서 다섯째 수까지 세 번 더해 16−7=9예요.", "9÷3=3, 한 번 더할 때마다 3씩 커져요.", [], [], ""),
        st("첫째 수는 7−3=4예요. 수열은 4, 7, 10, 13, 16, …입니다.", "첫째 4 · 셋째 10 · 넷째 13", [
          ...slotOps(svg, 0, 4),
          ...slotOps(svg, 1, 10),
          ...slotOps(svg, 2, 13)
        ], [], ""),
        st("첫째 수에서 24번 더해 25번째 수를 구해요.", "4+3×24=76, 따라서 ㉠=76", [], ["㉠"], "")
      ]
    );
  };
})(window);
