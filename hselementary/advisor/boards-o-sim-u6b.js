/* 4-1 심화 6단원 두 번째 배치 원문 판서. 유사문제에는 붙이지 않는다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B } = kit;
  const id = suffix => `4-1-u6-${suffix}`;
  const compact = value => String(value || "").replace(/[\s,]/gu, "");
  const T = (x, y, value, size = 17, color = B) => ({ k: "t", c: [x, y], s: String(value), col: color, size, on: 0 });
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });
  const figureFor = (prompt, kind) => prompt?.querySelector(`svg[data-u6b-kind="${kind}"]`) || null;
  const textPosition = (svg, selector) => {
    const node = svg?.querySelector(selector);
    if (!node) return null;
    return [Number(node.getAttribute("x")), Number(node.getAttribute("y"))];
  };
  const board = (suffix, expectedAnswer, kind, build) => {
    ORIG[id(suffix)] = ({ prompt, question }) => {
      const svg = figureFor(prompt, kind);
      if (!svg || compact(question.answer) !== compact(expectedAnswer)) return null;
      return build(svg, question);
    };
  };

  board("t2", "91, 10, [6, 13]", "concept-table", svg => make(
    ["3행 4열의 수는 12", "[3, 4]=12"],
    "[10,10], [4,9]와 [9,4]의 차, 150의 위치",
    [
      st("큰 수가 n이면 n번째 바깥 테두리의 수를 써요.", "(n−1)²+1부터 n²", [], ["3행", "4열", "12"], ""),
      st("10행 10열은 10번째 테두리예요.", "9²+10=91", [], [], ""),
      st("[4,9]와 [9,4]를 각각 계산해요.", "[4,9]=68, [9,4]=78", [], [], ""),
      st("두 수의 큰 쪽에서 작은 쪽을 빼요.", "78−68=10", [], [], "차는 큰 수에서 작은 수를 빼요"),
      st("150은 13번째 테두리의 위쪽 변에 있어요.", "150−12²=6 → [6,13]", [], [], "")
    ]
  ));

  board("t2-2", "74", "diagonal-array", svg => make(
    ["첫째 줄 1 2 4 7 11", "둘째 줄 3 5 8 12"],
    "위에서부터 8번째 줄 5번째 수",
    [
      st("같은 대각선으로 내려가며 다음 수를 세어요.", "1 → 2, 3 → 4, …", [], ["2", "3", "4"], ""),
      st("8번째 줄 5번째 칸은 12번째 대각선이에요.", "8+5−1=12", [], [], ""),
      st("앞의 11개 대각선에 있는 수를 먼저 세어요.", "1+2+…+11=66", [], [], ""),
      st("12번째 대각선에서 8번째 수를 찾아요.", "66+8=74", [], [], "")
    ]
  ));

  board("t2-3", "1997001", "pascal-triangle", svg => make(
    ["각 줄의 수는 바로 위의 두 수를 더해요."],
    "2000번째 행의 왼쪽에서 세 번째 수",
    [
      st("첫 줄부터 삼각 배열을 따라가요.", "1 · 1,1 · 1,2,1 · 1,3,3,1", [], ["1", "2", "3"], ""),
      st("왼쪽 세 번째 수는 1, 3, 6, …으로 늘어요.", "1, 1+2, 1+2+3, …", [], [], ""),
      st("2000번째 행에서는 1부터 1998까지 더해요.", "1+2+…+1998", [], [], ""),
      st("등차수의 합으로 계산해요.", "1998×1999÷2=1,997,001", [], [], "")
    ]
  ));

  board("t2-4", "871", "spiral-thirty", svg => {
    const end = textPosition(svg, "[data-u6b-end]");
    if (!end || svg.querySelectorAll("[data-u6b-end-circle]").length !== 1) return null;
    const answerInk = [T(end[0], end[1], "871", 11)];
    return make(
      ["가로 30칸", "세로 30칸", "표의 오른쪽 아래 끝이 ㉠"],
      "㉠에 알맞은 수",
      [
        st("1부터 사각 테두리를 따라 수가 이어져요.", "1, 2, 3, 4, …", [], ["1", "4", "9", "16"], ""),
        st("30번째 테두리의 끝 수는 30²예요.", "30²=900", [], [], ""),
        st("오른쪽 아래 모서리는 테두리 끝에서 29를 거슬러 가요.", "900−30+1=871", answerInk, ["㉠"], ""),
        st("마지막 줄 오른쪽 끝의 수를 답해요.", "㉠=871", [], [], "")
      ],
      { ops: answerInk, hl: ["㉠"] }
    );
  });

  board("t2-5", "왼손 4번째 손가락(약지)", "hands", svg => {
    const target = svg.querySelector('[data-u6b-finger="left-약지-13"]');
    if (!target || svg.querySelectorAll("[data-u6b-finger]").length !== 36) return null;
    return make(
      ["오른손은 1~9", "왼손은 10~18", "같은 순서가 18개마다 되풀이됨"],
      "103은 어느 손 몇 번 손가락인가?",
      [
        st("각 손에서 엄지부터 새끼손가락까지 세고 다시 돌아와요.", "한 손에 9개 수", [{ k: "ring", text: "1", col: B }, { k: "ring", text: "9", col: B }, { k: "ring", text: "10", col: B }, { k: "ring", text: "18", col: B }], ["5"], ""),
        st("오른손과 왼손을 합쳐 한 묶음은 18개예요.", "18×5=90", [], [], ""),
        st("90 다음 13번째 손가락 자리를 찾아요.", "103−90=13", [{ k: "ring", text: "13", col: B }], [], ""),
        st("왼손에서 엄지부터 세면 13은 네 번째 손가락이에요.", "왼손 4번째 손가락(약지)", [{ k: "ring", text: "13", col: B }], ["왼손"], "")
      ]
    );
  });

  board("t2-6", "34", "mission1-triangle", svg => {
    const target = textPosition(svg, '[data-u6b-target-symbol="㉠"]');
    const slot = svg.querySelector('[data-u6b-triangle-slot="6,5"]');
    if (!target || !slot || svg.querySelectorAll("[data-u6b-triangle-slot]").length !== 6) return null;
    const fill = [T(target[0], target[1], "34", 17)];
    return make(
      ["각 수는 위의 두 수와 두 줄 위의 수로 이어짐"],
      "㉠에 알맞은 수",
      [
        st("각 칸은 위 왼쪽과 위 오른쪽, 두 줄 위의 수를 더해요.", "위 왼쪽 + 위 오른쪽 + 두 줄 위", [], ["1", "2", "4"], ""),
        st("㉠ 바로 위의 두 수는 20과 8이에요.", "20+8", [], ["20", "8"], ""),
        st("두 줄 위의 수 6도 더해요.", "20+8+6=34", fill, ["6"], ""),
        st("빈 네모에 알맞은 수를 써요.", "㉠=34", fill, ["㉠"], "")
      ],
      { ops: fill, hl: ["㉠"] }
    );
  });

  board("t2-7", "수요일", "weekdays", svg => {
    if (svg.querySelectorAll("[data-u6b-weekday]").length !== 7) return null;
    return make(
      ["일요일에 1", "화요일에 2", "목요일에 3", "토요일에 4"],
      "300이 놓이는 요일",
      [
        st("숫자는 일요일부터 토요일까지 7개씩 돌아가요.", "7일마다 같은 요일", [], ["일", "화", "목", "토"], ""),
        st("300을 7로 나누어 나머지를 봐요.", "300=7×42+6", [], [], ""),
        st("일요일에서 여섯째 요일은 수요일이에요.", "300 → 수요일", [], ["수"], "")
      ]
    );
  });

  board("t2-8", "154", "square-spiral", svg => {
    if (svg.querySelectorAll("[data-u6b-square-cell]").length !== 36) return null;
    return make(
      ["위에서 10번째 행", "왼쪽에서 13번째 열"],
      "그 칸의 수",
      [
        st("13번째 열이 10번째 행보다 바깥에 있어요.", "13번째 테두리", [], ["13", "10"], ""),
        st("12개 테두리 안에는 12²개의 수가 있어요.", "12²=144", [], [], ""),
        st("10번째 행은 13번째 테두리의 위쪽에서 10번째예요.", "144+10=154", [T(378, 260, "154", 16)], [], "")
      ]
    );
  });

  board("t2-9", "78", "triangular-rows", svg => {
    if (svg.querySelectorAll("[data-u6b-row-label]").length !== 5) return null;
    return make(
      ["첫째 줄 1개", "둘째 줄 2개", "셋째 줄 3개"],
      "12번째 줄의 가장 오른쪽 수",
      [
        st("줄마다 수가 하나씩 더 들어가요.", "1, 2, 3, 4, …개", [], ["첫째 줄", "둘째 줄", "셋째 줄"], ""),
        st("12번째 줄까지 놓인 수의 개수는 1부터 12까지의 합이에요.", "1+2+…+12", [], [], ""),
        st("짝을 지어 합을 계산해요.", "12×13÷2=78", [], [], "")
      ]
    );
  });

  board("t2-10", "10번째 줄 11번째 위치", "diagonal-natural-array", svg => {
    if (!svg.querySelector('[data-u6b-diagonal="3,2"]') || !svg.textContent.includes("9")) return null;
    return make(
      ["9는 3번째 줄 2번째 위치"],
      "200의 줄과 위치",
      [
        st("같은 대각선에 1개, 2개, 3개, …가 놓여요.", "1+2+…+19=190", [], ["9", "3", "2"], ""),
        st("200은 190 다음 대각선에서 열 번째예요.", "200−190=10", [], [], ""),
        st("20번째 대각선의 열 번째는 10번째 줄 11번째 위치예요.", "20−10+1=11번째 위치", [], [], "")
      ]
    );
  });

  board("t2-11", "라", "xylophone", svg => {
    if (svg.querySelectorAll("[data-u6b-key]").length !== 8 || !svg.querySelector('[data-u6b-note="6"]')) return null;
    return make(
      ["건반은 낮은 도부터 높은 도까지 8개", "끝에서 건반을 되풀이하지 않고 되돌아감"],
      "500번째로 치는 건반의 계명",
      [
        st("낮은 도에서 높은 도까지 차례로 쳐요.", "도, 레, 미, 파, 솔, 라, 시, 도", [], ["낮은 도", "레", "미", "파", "솔", "라", "시", "높은 도"], ""),
        st("높은 도 뒤에는 시부터 되돌아가요.", "시, 라, 솔, 파, 미, 레", [], [], ""),
        st("같은 흐름은 14번마다 되풀이돼요.", "500=14×35+10", [], [], ""),
        st("한 묶음의 열 번째 계명을 찾아요.", "10번째는 라", [], ["라"], "")
      ]
    );
  });
})(window);
