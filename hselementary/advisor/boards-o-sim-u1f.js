/* 4-1 심화 1단원 여섯 번째 배치 원문 판서(인쇄 14~15쪽). 유사문제에는 붙이지 않는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;
  const compact = value => String(value || "").replace(/\s/gu, "");
  const textOnly = fn => { fn.textOnly = true; return fn; };
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const options = (say, equation, ...keys) => Object.assign(st(say, equation, [], [], ""), { opts: keys.map(key => [key, "o"]) });
  const label = (svg, index) => svg?.querySelector(`[data-u1f-card-index="${index}"]`);
  const center = (svg, index) => {
    const rect = label(svg, index)?.querySelector("rect");
    if (!rect) return null;
    return [Number(rect.getAttribute("x")) + Number(rect.getAttribute("width")) / 2,
      Number(rect.getAttribute("y")) + Number(rect.getAttribute("height")) / 2];
  };
  const circleCard = (svg, index) => {
    const c = center(svg, index);
    return c ? [{ k: "c", c, r: 16, col: B, w: 2.2, on: 0 }] : [];
  };
  const writeCard = (svg, index, value) => {
    const rect = label(svg, index)?.querySelector("rect");
    const c = center(svg, index);
    if (!rect || !c) return [];
    const x = Number(rect.getAttribute("x")), y = Number(rect.getAttribute("y"));
    const w = Number(rect.getAttribute("width")), h = Number(rect.getAttribute("height"));
    const d = `M${x + 3} ${y + 3}H${x + w - 3}V${y + h - 3}H${x + 3}Z`;
    return [
      { k: "p", d, col: "#fff", fill: .98, w: 0, on: 0 },
      { k: "t", c, s: String(value), col: B, size: 22, on: 0 }
    ];
  };
  const ring = text => ({ k: "ring", text, col: B, nth: 0, on: 0 });

  // 개념탐구 6: 빈 카드의 질문 표시를 덮고, 답 6을 카드 안에 쓴다.
  ORIG[id("t6")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1f-card-row") !== "concept6" || compact(question.answer) !== "6") return null;
    const reveal = writeCard(svg, 2, "6");
    return make(
      ["수 카드 4, 8, ?, 1을 각각 두 번", "두 번째로 큰 수와 가장 작은 수의 차 77217453"],
      "?에 알맞은 수",
      [
        st("?에 6을 넣으면 가장 큰 수는 88664411이에요.", "두 번째로 큰 수는 88664141", [], [], ""),
        st("가장 작은 수는 11446688이에요.", "88664141 − 11446688 = 77217453", [], [], ""),
        st("차가 조건과 같으므로 빈 카드에는 6이 들어가요.", "? = 6", reveal, ["?"], "")
      ],
      { ops: [], hl: ["?"] }
    );
  };

  // 예제 6-1: 양쪽에서 가장 가까운 수의 차이를 비교한다.
  ORIG[id("t6-2")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1f-card-row") !== "example61" || compact(question.answer) !== "4987653210") return null;
    return make(
      ["수 카드 0~9를 한 번씩", "기준 5000000000"],
      "두 번째로 가까운 수",
      [
        st("50억보다 큰 수 중 가장 작은 수를 만들어요.", "5012346789 − 5000000000 = 12346789", circleCard(svg, 5), [], ""),
        st("50억보다 작은 수 중 가장 큰 수를 만들어요.", "5000000000 − 4987653210 = 12346790", circleCard(svg, 4), [], ""),
        st("다음으로 가까운 큰 수는 5012346798이고 차는 12346798이에요.", "12346789 < 12346790 < 12346798", [], [], ""),
        st("따라서 두 번째로 가까운 수는 4987653210이에요.", "답: 4987653210", [], [], "")
      ]
    );
  };

  // 예제 6-2: 찢긴 조각 SVG의 숫자를 짚으며 셋째로 큰 배열을 고른다.
  ORIG[id("t6-3")] = ({ svg, question }) => {
    if (!svg || ![...svg.querySelectorAll("text")].some(node => node.textContent.trim() === "87")
      || compact(question.answer) !== "876243109") return null;
    return make(
      ["찢긴 조각 87, 24, 09, 6, 31", "9자리 자연수"],
      "세 번째로 큰 수",
      [
        st("가장 큰 배열은 87-6-31-24-09예요.", "876312409", [ring("87"), ring("6"), ring("31"), ring("24"), ring("09")], [], ""),
        st("두 번째는 87-6-31-09-24예요.", "876310924", [ring("87"), ring("6"), ring("31"), ring("09"), ring("24")], [], ""),
        st("세 번째는 87-6-24-31-09예요.", "876243109", [ring("87"), ring("6"), ring("24"), ring("31"), ring("09")], [], "")
      ]
    );
  };

  // 예제 6-3: 세 번째 큰 수와 세 번째 작은 수를 각각 적고 차를 구한다.
  ORIG[id("t6-4")] = textOnly(({ question }) => {
    if (compact(question.answer) !== "7829361") return null;
    return make(
      ["수 카드 3, 8, 6, 0, 2, 5, 9를 한 번씩", "일곱 자리 자연수"],
      "셋째 큰 수와 셋째 작은 수의 차",
      [
        st("큰 수부터 세 개를 적어요.", "9865320, 9865302, 9865230", [], [], ""),
        options("작은 수부터 세 개를 적어요. 맨 앞에는 0을 놓을 수 없어요.", "2035689, 2035698, 2035869", "2"),
        st("두 수의 차를 구해요.", "9865230 − 2035869 = 7829361", [], [], "")
      ]
    );
  });

  // 예제 6-4: 회전한 수로 더할 수를 찾은 뒤 원래 수에 더한다.
  ORIG[id("t6-5")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1f-card-row") !== "example64" || compact(question.answer) !== "15057") return null;
    const chosen = [0, 3, 5, 2, 4].flatMap(index => circleCard(svg, index));
    return make(
      ["두 번째로 작은 카드 수", "회전한 수에 더했더니 90000"],
      "바르게 계산한 값",
      [
        st("두 번째로 작은 수는 10258이에요.", "카드 1, 0, 2, 5, 8을 차례로 써요.", chosen.slice(0, 2), [], ""),
        st("10258을 180° 돌리면 85201이에요.", "회전한 수 = 85201", chosen.slice(2), [], ""),
        st("회전한 수에 더한 수를 구해요.", "90000 − 85201 = 4799", [], [], ""),
        st("원래 수에 4799를 더해요.", "10258 + 4799 = 15057", [], [], "")
      ]
    );
  };

  // Mission 1: 기준 수보다 큰 경우를 여섯째 자리에서 갈라 센다.
  ORIG[id("t6-6")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1f-card-row") !== "mission1" || compact(question.answer) !== "27개") return null;
    return make(
      ["0~9 카드 각 한 번", "기준 9876534102"],
      "기준보다 큰 수의 개수",
      [
        st("98765까지 같고 여섯째 자리에 4를 놓으면 987654로 시작해요.", "뒤의 네 숫자를 배열하는 방법은 4! = 24", circleCard(svg, 4), [], ""),
        st("987653까지 같은 경우에는 남은 숫자가 0, 1, 2, 4예요.", "기준 뒷부분 4102보다 큰 배열은 4120, 4201, 4210", circleCard(svg, 3), [], ""),
        st("두 경우를 더해요.", "24 + 3 = 27개", [], [], "")
      ]
    );
  };

  // Mission 2는 순수 글·수 조건 문항이므로 기존 규칙형 판서를 막는다.
  ORIG[id("t6-7")] = noBoard;

  // Mission 3: 실력 원문 카드와 같은 그림이므로 설명만 단계별로 정리한다.
  ORIG[id("t6-8")] = textOnly(({ question }) => {
    if (compact(question.answer) !== "809701088301") return null;
    return make(
      ["카드 0, 1, 4, 5, 7, 9를 각각 두 번", "백억 자리 1, 천만 자리 7"],
      "가장 큰 수와 가장 작은 수의 차",
      [
        options("백억 자리와 천만 자리를 먼저 고정해요.", "_ 1 _ _ 7 _ _ _ _ _ _ _", "1", "7"),
        st("남은 숫자를 큰 순서로 놓으면 919775544100이에요.", "가장 큰 수 = 919775544100", [], [], ""),
        st("맨 앞에는 0이 올 수 없어요. 작은 순서로 놓으면 110074455799예요.", "가장 작은 수 = 110074455799", [], [], ""),
        st("큰 수에서 작은 수를 빼요.", "919775544100 − 110074455799 = 809701088301", [], [], "")
      ]
    );
  });

  // Mission 4: 원문 빈 카드 안에 2를 써서 마지막 화면에도 답을 남긴다.
  ORIG[id("t6-9")] = ({ svg, question }) => {
    if (!svg || svg.getAttribute("data-u1f-card-row") !== "mission4" || compact(question.answer) !== "2") return null;
    const reveal = writeCard(svg, 3, "2");
    return make(
      ["카드 4, 8, 5, □, 6", "가장 큰 수 + 가장 작은 수 = 111110"],
      "빈 카드의 숫자",
      [
        st("빈 카드에 2를 쓰면 다섯 숫자는 2, 4, 5, 6, 8이에요.", "가장 큰 수 86542, 가장 작은 수 24568", reveal, [], ""),
        st("두 수의 합을 확인해요.", "86542 + 24568 = 111110", [], [], ""),
        st("조건을 만족하는 빈 카드의 숫자는 2예요.", "□ = 2", reveal, [], "")
      ],
      { ops: [], hl: [] }
    );
  };

  // Mission 5: ㉠에 가능한 숫자만 남겨 조건의 열린 범위와 비교한다.
  ORIG[id("t6-10")] = textOnly(({ question }) => {
    if (compact(question.answer) !== "3,6") return null;
    return make(
      ["카드 ㉠, 7, 0, 5, 4, 2", "최댓값과 최솟값의 합: 950000 초과, 1000000 미만"],
      "㉠에 들어갈 수 있는 숫자 모두",
      [
        Object.assign(st("㉠은 7, 0, 5, 4, 2와 다른 숫자예요.", "가능한 숫자: 1, 3, 6, 8, 9", [], [], ""), { opts: [["㉠", "o"]] }),
        st("㉠=3이면 가장 작은 수 203457, 가장 큰 수 754320이에요.", "203457 + 754320 = 957777", [], [], ""),
        st("㉠=6이면 가장 작은 수 204567, 가장 큰 수 765420이에요.", "204567 + 765420 = 969987", [], [], ""),
        st("두 합만 950000과 1000000 사이예요.", "㉠ = 3, 6", [], [], "")
      ]
    );
  });

  // Mission 6: 실력 교재와 같은 원문 카드·답·풀이를 그대로 가져온다.
  ORIG[id("t6-11")] = textOnly(({ question }) => {
    if (compact(question.answer) !== "455534432322111") return null;
    return make(
      ["수 카드 1, 2, 3, 4, 5를 각각 세 번", "백조·백억·백만 자리 수의 곱 24"],
      "가장 큰 15자리 수",
      [
        options("세 자리 숫자의 곱이 24가 되려면 2, 3, 4를 써요.", "백조 자리 4, 백억 자리 3, 백만 자리 2", "4", "3", "2"),
        st("남은 카드를 큰 수부터 앞자리에 놓아요.", "5, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1", [], [], ""),
        st("가장 큰 15자리 수를 확인해요.", "455534432322111", [], [], "")
      ]
    );
  });
})(window);
