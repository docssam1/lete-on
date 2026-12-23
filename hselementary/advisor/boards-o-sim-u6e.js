/* 4-1 심화 6단원 다섯 번째 배치 원문 판서. 모든 그림은 해당 원문 SVG 위에서만 푼다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B } = kit;
  const id = suffix => `4-1-u6-${suffix}`;
  const compact = value => String(value || "").replace(/[\s,]/gu, "");
  const T = (x, y, value, size = 16, on = 0) => ({ k: "t", c: [x, y], s: String(value), col: B, size, on });
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const centerOfRect = node => {
    if (!node) return null;
    const x = Number(node.getAttribute("x")), y = Number(node.getAttribute("y"));
    return [x + Number(node.getAttribute("width")) / 2, y + Number(node.getAttribute("height")) / 2];
  };
  const targetSvg = (prompt, kind) => prompt?.querySelector(`svg[data-u6e-kind="${kind}"]`) || null;
  const spec = (suffix, answer, kind, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const svg = targetSvg(prompt, kind);
      if (!svg || compact(question?.answer) !== compact(answer)) return null;
      return build(svg, question);
    };
  };

  spec("t5", "229개", "concept-box-array", svg => {
    const edges = svg.querySelectorAll("[data-u6e-edge]");
    if (edges.length !== 49 || svg.querySelectorAll("[data-u6e-label]").length !== 3) return null;
    return make(
      ["1열, 2열, 3열로 늘어나는 상자 모양"],
      "8열까지 필요한 성냥개비 수",
      [
        st("각 가로 방향은 양쪽 줄을 합해 2×44=88개예요.", "2×(2+3+4+5+6+7+8+9)=88 · 2×44=88", [T(600, 120, "88", 34), T(600, 175, "88", 34)], [], ""),
        st("세로 방향은 2+3+4+5+6+7+8+9+9=53개예요.", "2+3+4+5+6+7+8+9+9=53", [T(600, 230, "53", 34)], [], ""),
        st("세 방향의 성냥개비를 모두 더해요.", "88+88+53=229", [T(600, 300, "229", 40)], [], "")
      ],
      { ops: [], hl: ["8열"] }
    );
  });

  spec("t5-2", "55cm", "example51-fibonacci-squares", svg => {
    const outlines = [...svg.querySelectorAll("[data-u6e-outline]")];
    if (outlines.length !== 5 || svg.querySelectorAll("[data-u6e-square]").length !== 15) return null;
    return make(
      ["처음 그리는 정사각형의 한 변은 1cm", "그림의 첫째·둘째 정사각형"],
      "10번째 정사각형 한 변의 길이",
      [
        st("첫째와 둘째 정사각형의 한 변은 각각 1cm예요.", "1, 1", [T(12, 30, "1", 15), T(52, 70, "1", 15)], [], ""),
        st("다음 한 변은 바로 앞 두 길이를 더해요.", "1+1=2 · 1+2=3 · 2+3=5", [T(114, 34, "2", 14), T(188, 76, "3", 14), T(277, 78, "5", 14)], [], ""),
        st("같은 방법으로 10번째까지 이어 가요.", "1, 1, 2, 3, 5, 8, 13, 21, 34, 55", [T(301, 109, "55cm", 16)], [], "")
      ],
      { ops: [], hl: ["10번째"] }
    );
  });

  spec("t5-3", "92개", "example52-pentagon-dots", svg => {
    if (svg.querySelectorAll("[data-u6e-dot]").length !== 39) return null;
    return make(
      ["첫째 5개", "둘째 12개", "셋째 22개"],
      "7번째 오각형 모양의 바둑돌 수",
      [
        st("점의 수는 5개, 12개, 22개예요.", "5 · 12 · 22", [T(36, 29, "5", 14), T(142, 29, "12", 14), T(285, 29, "22", 14)], [], ""),
        st("더해지는 수는 7, 10, 13, …으로 3씩 커져요.", "7, 10, 13, 16, 19, 22", [], [], ""),
        st("일곱째까지 더하면 92개예요.", "5+7+10+13+16+19+22=92", [T(330, 105, "92", 16)], [], "")
      ],
      { ops: [], hl: ["7번째"] }
    );
  });

  spec("t5-4", "91개", "example53-centered-hex-dots", svg => {
    if (svg.querySelectorAll("[data-u6e-dot]").length !== 64) return null;
    return make(
      ["첫째부터 넷째까지 1, 7, 19, 37개"],
      "6번째 바둑돌 수",
      [
        st("각 단계에서 더해지는 수가 6, 12, 18, 24로 커져요.", "6 · 12 · 18 · 24", [T(28, 12, "1", 13), T(106, 12, "7", 13), T(218, 12, "19", 13), T(376, 12, "37", 13)], [], ""),
        st("다섯째에는 24개가 더해져 61개예요.", "37+24=61", [T(390, 104, "61", 14)], [], ""),
        st("여섯째에는 30개를 더해 91개예요.", "61+30=91", [T(394, 119, "91", 16)], [], "")
      ],
      { ops: [], hl: ["6번째"] }
    );
  });

  spec("t5-5", "검은색 480개, 흰색 544개", "example54-alternating-tiles", svg => {
    const cells = svg.querySelectorAll("[data-u6e-tile]");
    if (cells.length !== 116) return null;
    return make(
      ["가운데 검은 타일 2×2", "바깥으로 검은색·흰색 띠가 번갈아 놓임"],
      "16번째 모양의 검은색·흰색 타일 수",
      [
        st("한 변은 4, 6, 8, …칸으로 16번째에는 32칸이에요.", "32×32=1024", [T(350, 22, "32×32", 13)], [], ""),
        st("가운데 검은 2×2와 검은 띠를 더해요.", "4+20+36+52+68+84+100+116=480", [T(347, 115, "480", 15)], [], ""),
        st("남은 타일은 흰색이에요.", "1024−480=544", [T(350, 135, "544", 15)], [], "")
      ],
      { ops: [], hl: ["각각 몇 개인가"] }
    );
  });

  spec("t5-6", "176개", "mission1-pentagonal-dots", svg => {
    if (svg.querySelectorAll("[data-u6e-dot]").length !== 39) return null;
    return make(
      ["1단계 5개", "2단계 12개", "3단계 22개"],
      "10단계의 점 개수",
      [
        st("각 단계에서 늘어나는 점은 7, 10, 13, …개예요.", "7, 10, 13, 16, 19, 22, 25, 28, 31", [T(36, 30, "5", 13), T(142, 30, "12", 13), T(285, 30, "22", 13)], [], ""),
        st("늘어나는 수를 10단계까지 더해요.", "5+7+10+13+16+19+22+25+28+31", [], [], ""),
        st("10단계에는 점이 176개예요.", "176개", [T(329, 108, "176", 17)], [], "")
      ],
      { ops: [], hl: ["10단계"] }
    );
  });

  spec("t5-7", "76개", "mission2-staggered-stones", svg => {
    if (svg.querySelectorAll("[data-u6e-stone]").length !== 44) return null;
    return make(
      ["1째 번 4개", "2째 번 8개", "3째 번 13개", "4째 번 19개"],
      "10번째에 사용한 바둑돌 수",
      [
        st("처음 네 단계의 돌 수를 세어요.", "4 · 8 · 13 · 19", [T(40, 89, "4", 12), T(135, 89, "8", 12), T(245, 89, "13", 12), T(376, 89, "19", 12)], [], ""),
        st("새로 더해지는 수는 4, 5, 6, …, 12예요.", "4+5+6+7+8+9+10+11+12=72", [], [], ""),
        st("첫째의 4개에 더하면 76개예요.", "4+72=76", [T(406, 68, "76", 17)], [], "")
      ],
      { ops: [], hl: ["10번째"] }
    );
  });

  spec("t5-8", "336개", "mission3-box-stairs", svg => {
    if (svg.querySelectorAll("[data-u6e-edge]").length !== 49) return null;
    return make(
      ["아래부터 1층, 2층, 3층으로 계단처럼 쌓은 상자"],
      "10층까지 필요한 성냥개비 수",
      [
        st("가로 방향의 성냥개비는 2×(2+3+…+11)=130개예요.", "2×(2+3+4+5+6+7+8+9+10+11)=130", [T(600, 120, "130", 34)], [], ""),
        st("세로 방향도 같은 수인 130개예요.", "2×(2+3+4+5+6+7+8+9+10+11)=130", [T(600, 175, "130", 34)], [], ""),
        st("깊이 방향은 2+3+…+11+11=76개예요.", "2+3+4+5+6+7+8+9+10+11+11=76", [T(600, 230, "76", 34)], [], ""),
        st("세 방향을 모두 더해요.", "130+130+76=336", [T(600, 300, "336", 40)], [], "")
      ],
      { ops: [], hl: ["10층"] }
    );
  });

  spec("t5-9", "610개", "mission4-triangular-matchsticks", svg => {
    const counts = [1, 2, 3].map(n => svg.querySelectorAll(`[data-u6e-matchstick="${n}"]`).length);
    if (String(counts) !== "2,7,15") return null;
    return make(
      ["첫 번째 2개", "두 번째 7개", "세 번째 15개"],
      "20번째 모양에 필요한 성냥개비 수",
      [
        st("늘어나는 수는 5개, 8개이고 3개씩 커져요.", "2 · 2+5=7 · 7+8=15", [T(34, 17, "2", 13), T(151, 19, "7", 13), T(329, 19, "15", 13)], [], ""),
        st("20번째까지 더해지는 수는 5부터 59까지 3씩 커져요.", "5+8+11+…+59=608", [], [], ""),
        st("처음 2개를 더하면 610개예요.", "2+608=610", [T(463, 105, "610", 17)], [], "")
      ],
      { ops: [], hl: ["20번째"] }
    );
  });

  spec("t5-10", "66개", "mission5-black-white-stones", svg => {
    const stones = svg.querySelectorAll("[data-u6e-stone]");
    if (stones.length !== 25 || svg.querySelectorAll('[data-u6e-tone="black"]').length !== 15) return null;
    return make(
      ["11×11로 놓인 바둑돌 121개", "각 줄에는 검은 바둑돌이 1~11개"],
      "검은 바둑돌 수",
      [
        st("검은 바둑돌 수는 각 줄에서 1개부터 11개까지 한 번씩 나타나요.", "1+2+3+4+5+6+7+8+9+10+11", [T(92, 145, "1+2+3+4+5", 12)], [], ""),
        st("1부터 11까지의 합을 구해요.", "11×12÷2=66", [T(147, 149, "66", 16)], [], "")
      ],
      { ops: [], hl: ["검은 바둑돌은 몇 개인가"] }
    );
  });

  spec("t5-11", "127개", "mission6-hexagons", svg => {
    if (svg.querySelectorAll("[data-u6e-hex]").length !== 27) return null;
    return make(
      ["첫째 1개", "둘째 7개", "셋째 19개"],
      "7번째 모양의 정육각형 수",
      [
        st("첫째부터 셋째까지는 1개, 7개, 19개예요.", "1 · 1+6=7 · 1+6+12=19", [T(26, 45, "1", 13), T(111, 27, "7", 13), T(246, 8, "19", 13)], [], ""),
        st("다음 띠에는 18개, 24개, 30개, 36개가 더해져요.", "6+12+18+24+30+36=126", [], [], ""),
        st("첫째의 1개를 더하면 127개예요.", "1+126=127", [T(343, 121, "127", 17)], [], "")
      ],
      { ops: [], hl: ["7번째"] }
    );
  });
})(window);
