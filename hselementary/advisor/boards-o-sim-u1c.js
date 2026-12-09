/* 4-1 심화 1단원 세 번째 배치 원문 판서(인쇄 8~9쪽). 유사문제에는 붙이지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;
  const compact = value => String(value || '').replace(/\s/gu, '');
  const mark = (text, col = 'blue', nth = 0) => ({ k: 'ring', text, col, nth });
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });

  // 그림이 없는 문항에는 유형별 규칙 판서가 잘못 붙지 않도록 원문 전용으로 막는다.
  ["t3", "t3-2", "t3-5", "t3-7", "t3-8", "t3-9", "t3-10", "t3-11"]
    .forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  // 예제 3-2: 원래 수직선의 눈금 수와 기호를 확인한 뒤 해당 위치에 값 표시.
  ORIG[id("t3-3")] = ({ svg, question }) => {
    if (!svg || compact(question.answer) !== '(가)196억6000만,(나)411억4000만') return null;
    const labels = [...svg.querySelectorAll('text')].map(node => node.textContent.trim());
    if (!["125억", "(가)", "304억", "(나)"].every(label => labels.includes(label))) return null;
    return make(["125억", "304억", "같은 간격의 수직선"], "(가)와 (나)", [
      st("125억에서 304억까지는 5칸이에요.", "304억 − 125억 = 179억", [mark("125억"), mark("304억")], [], ""),
      st("한 칸의 크기를 구해요.", "179억 ÷ 5 = 35억 8000만", [], [], ""),
      st("(가)는 125억에서 오른쪽으로 2칸이에요.", "125억 + 35억 8000만 × 2 = 196억 6000만", [mark("(가)")], [], ""),
      st("(나)는 304억에서 오른쪽으로 3칸이에요.", "304억 + 35억 8000만 × 3 = 411억 4000만", [mark("(나)")], [], "")
    ], { ops: [mark("(가)"), mark("(나)")], hl: [] });
  };

  // 예제 3-3: 수직선 그림의 모든 항을 확인하고, 감소 방향과 되짚는 방향을 구분한다.
  ORIG[id("t3-4")] = ({ svg, question }) => {
    const expected = ["10조 2400억", "10조 1200억", "10조", "9조 8800억", "9조 7600억"];
    const labels = svg ? [...svg.querySelectorAll('text')].map(node => node.textContent.trim()) : [];
    if (!svg || svg.getAttribute('data-u1c-sequence') !== 'example-3-3'
      || labels.length !== expected.length || !expected.every((label, index) => labels[index] === label)
      || compact(question.answer) !== '10조7300억') return null;
    return make(expected, "바르게 뛰어 센 수", [
      st("이웃한 두 수의 차를 봐요. 수가 작아지고 있어요.", "10조 2400억 − 10조 1200억 = 1200억", [mark("10조 2400억"), mark("10조 1200억")], [], ""),
      st("다음 두 칸도 한 번에 1200억씩 작아져요.", "10조 − 9조 8800억 = 1200억", [mark("10조"), mark("9조 8800억"), mark("9조 7600억")], [], ""),
      st("잘못 센 마지막 수에서 처음 수로 돌아가요.", "6조 100억 + 1조 3000억 × 4 = 11조 2100억", [], [], ""),
      st("처음 수에서 1200억씩 4번 작아져요.", "11조 2100억 − 1200억 × 4 = 10조 7300억", [mark("10조 2400억"), mark("9조 7600억")], [], "")
    ], { ops: [mark("9조 7600억")], hl: [] });
  };

  // Mission 1: 수직선은 10칸마다 100억씩 커지고, ㉠은 3800억에서 7칸 뒤다.
  ORIG[id("t3-6")] = ({ svg, question }) => {
    if (!svg || compact(question.answer) !== '410조3870억') return null;
    const labels = [...svg.querySelectorAll('text')].map(node => node.textContent.trim());
    if (!["410조 3700억", "410조 3800억", "㉠"].every(label => labels.includes(label))) return null;
    return make(["410조 3700억", "410조 3800억", "㉠"], "㉠이 나타내는 수", [
      st("410조 3700억에서 410조 3800억까지는 10칸이에요.", "100억 ÷ 10 = 10억", [mark("410조 3700억"), mark("410조 3800억")], [], ""),
      st("㉠은 410조 3800억에서 오른쪽으로 7칸이에요.", "410조 3800억 + 10억 × 7 = 410조 3870억", [mark("㉠")], [], ""),
      st("㉠이 나타내는 수를 확인해요.", "410조 3870억", [mark("㉠")], [], "")
    ], { ops: [mark("㉠")], hl: [] });
  };
})(window);
