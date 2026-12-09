/* 4-1 심화 1단원 첫 배치 원문 판서. 유사문제에는 붙이지 않는다. */
(function (root) {
  "use strict";

  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B } = kit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;

  // 글·계산 문제는 기존 유형별 규칙 판서가 엉뚱하게 붙지 않도록 원문 전용으로 막는다.
  ["t1", "t1-2", "t1-3", "t1-7", "t1-9", "t1-10"].forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  function writeIntoSlot(slot, value) {
    const x = Number(slot.getAttribute("x")), y = Number(slot.getAttribute("y"));
    const halfWidth = 23, halfHeight = 11;
    const d = `M${x - halfWidth} ${y - halfHeight}H${x + halfWidth}V${y + halfHeight}H${x - halfWidth}Z`;
    return [
      { k: "p", d, col: "#fff", fill: .98, w: 0, on: 0 },
      { k: "t", c: [x, y], s: String(value), col: B, size: 16, on: 0 }
    ];
  }

  // 예제 1-3: 원래 빈칸 SVG만 판서 대상으로 삼는다.
  ORIG[id("t1-4")] = ({ svg, question }) => {
    if (!svg || !svg.hasAttribute("data-u1-blank") || String(question.answer).trim() !== "43") return null;
    return {
      given: ["6498200", "1000000이 2개", "10000이 18개", "1000이 17개", "100이 12개"],
      ask: "100000이 몇 개인가?",
      steps: [
        st("이미 알고 있는 부분의 값을 더해요.", "2000000 + 180000 + 17000 + 1200 = 2198200", [], [], ""),
        st("전체에서 알려진 값을 빼요.", "6498200 − 2198200 = 4300000", [], [], ""),
        st("남은 값은 100000이 43개예요.", "4300000 ÷ 100000 = 43", [{ k: "t", c: [36, 11.5], s: "43", col: B, size: 17, on: 0 }], ["100000"], "")
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  // 예제 1-4: 각 보기에서 숫자 7의 값을 적고, 큰 순서를 정한다.
  ORIG[id("t1-5")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1-layout") !== "digit-order") return null;
    const box = svg.closest("[data-u1-sort7]");
    if (!box) return null;
    const options = [...box.querySelectorAll(".u1-sort-option[data-u1-opt]")];
    const answer = String(question.answer || "").replace(/\s+/g, "");
    const labels = ["1", "2", "3", "4"];
    if (options.length !== 4 || !labels.every((label, i) => options[i].getAttribute("data-u1-opt") === label)
      || answer !== "㉣,㉢,㉠,㉡") return null;
    options.forEach(option => { option.style.paddingBottom = "18px"; });
    const rect = box.getBoundingClientRect(), width = rect.width, height = rect.height;
    if (width <= 0 || height <= 0) return null;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    const labelsForBoard = ["7의 값 700,000", "7의 값 7,000", "7의 값 7,000,000", "7의 값 70,000,000"];
    const valueOps = options.map((option, i) => {
      const item = option.getBoundingClientRect();
      return { k: "t", c: [item.left - rect.left + item.width / 2, item.bottom - rect.top - 9], s: labelsForBoard[i], col: B, size: 12, on: 0 };
    });
    return {
      given: ["네 수의 숫자 7"],
      ask: "숫자 7이 나타내는 값이 큰 순서",
      steps: [
        st("㉠의 7은 100000의 자리예요.", "7 × 100000 = 700000", [valueOps[0]], [], ""),
        st("㉡의 7은 1000의 자리예요.", "7 × 1000 = 7000", [valueOps[1]], [], ""),
        st("㉢의 7은 1000000의 자리예요.", "7 × 1000000 = 7000000", [valueOps[2]], [], ""),
        st("㉣의 7은 10000000의 자리예요.", "7 × 10000000 = 70000000", [valueOps[3]], [], ""),
        st("자릿값을 큰 수부터 놓아요.", "㉣ > ㉢ > ㉠ > ㉡", [], ["큰 수부터"], "")
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  // Mission 1: 1조·1억·1만·일의 묶음 자릿값을 원래 식의 네 칸에 채운다.
  ORIG[id("t1-6")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1-layout") !== "coefficients"
      || svg.getAttribute("data-u1-number") !== "819304641030627") return null;
    const slots = [...svg.querySelectorAll("text[data-u1-slot]")];
    const symbols = ["㉠", "㉡", "㉢", "㉣"], values = ["819", "3046", "4103", "627"];
    if (slots.length !== 4 || !symbols.every((symbol, i) => slots[i].getAttribute("data-u1-slot") === symbol)
      || !values.every((value, i) => String(question.answer).includes(`${symbols[i]} ${value}`))) return null;
    const whole = BigInt(svg.getAttribute("data-u1-number"));
    const reconstructed = BigInt(values[0]) * 10n ** 12n + BigInt(values[1]) * 10n ** 8n + BigInt(values[2]) * 10n ** 4n + BigInt(values[3]);
    if (whole !== reconstructed) return null;
    return {
      given: ["819304641030627"],
      ask: "㉠, ㉡, ㉢, ㉣",
      steps: [
        st("조 묶음의 수를 써요.", "㉠ = 819", writeIntoSlot(slots[0], values[0]), ["㉠"], ""),
        st("억 묶음의 수를 써요.", "㉡ = 3046", writeIntoSlot(slots[1], values[1]), ["㉡"], ""),
        st("만 묶음의 수를 써요.", "㉢ = 4103", writeIntoSlot(slots[2], values[2]), ["㉢"], ""),
        st("일의 묶음의 수를 써요.", "㉣ = 627", writeIntoSlot(slots[3], values[3]), ["㉣"], ""),
        st("네 묶음을 원래 수와 맞춰 봐요.", "819조 3046억 4103만 627", [], symbols, "")
      ],
      answerStep: { ops: [], hl: symbols }
    };
  };

  // Mission 3: 밑줄이 실제로 2번째 9와 10번째 3인지 확인하고 값의 비를 쓴다.
  ORIG[id("t1-8")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1-layout") !== "marked-number"
      || svg.getAttribute("data-u1-number") !== "8952053713062007") return null;
    const number = svg.getAttribute("data-u1-number"), digits = [...svg.querySelectorAll("text[data-u1-digit-index]")];
    const marks = [...svg.querySelectorAll("g[data-u1-mark]")];
    if (digits.length !== number.length || marks.length !== 2) return null;
    if (!digits.every((node, i) => node.textContent === number[i] && Number(node.getAttribute("data-u1-digit-index")) === i + 1)) return null;
    const byLabel = Object.fromEntries(marks.map(mark => [mark.getAttribute("data-u1-mark"), mark]));
    const left = byLabel["㉠"], right = byLabel["㉡"];
    if (!left || !right || Number(left.getAttribute("data-u1-index")) !== 2 || Number(right.getAttribute("data-u1-index")) !== 10) return null;
    const valueAt = mark => {
      const index = Number(mark.getAttribute("data-u1-index"));
      const digit = BigInt(number[index - 1]);
      return digit * 10n ** BigInt(number.length - index);
    };
    const first = valueAt(left), second = valueAt(right);
    if (first !== 900000000000000n || second !== 3000000n || first / second !== 300000000n
      || String(question.answer).replace(/\D/g, "") !== "300000000") return null;
    const leftX = Number(left.getAttribute("data-u1-x")), rightX = Number(right.getAttribute("data-u1-x"));
    return {
      given: ["㉠ 밑의 9", "㉡ 밑의 3"],
      ask: "㉠의 값은 ㉡의 값의 몇 배인가?",
      steps: [
        st("㉠ 밑의 9는 백조 자리예요.", "9 × 100조 = 900조", [{ k: "t", c: [leftX, 78], s: "900조", col: B, size: 13, on: 0 }], ["㉠"], ""),
        st("㉡ 밑의 3은 백만 자리예요.", "3 × 100만 = 300만", [{ k: "t", c: [rightX, 78], s: "300만", col: B, size: 13, on: 0 }], ["㉡"], ""),
        st("㉠의 값을 ㉡의 값으로 나눠요.", "900조 ÷ 300만 = 300000000", [{ k: "t", c: [175, 99], s: "300,000,000배", col: B, size: 13, on: 0 }], ["몇 배"], "")
      ],
      answerStep: { ops: [], hl: ["㉠", "㉡"] }
    };
  };
})(window);
