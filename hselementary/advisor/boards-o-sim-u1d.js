/* 4-1 심화 1단원 네 번째 배치 원문 판서(인쇄 10~11쪽). 유사문제에는 붙이지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;
  const compact = value => String(value || '').replace(/\s/gu, '');
  const make = (given, ask, steps, answerStep = { ops: [], hl: [] }) => ({ given, ask, steps, answerStep });

  // 문제에 표가 아닌 그림·계산 칸은 없으므로 원문 전용 null spec으로 규칙형 판서를 차단한다.
  ["t4", "t4-2", "t4-3", "t4-4", "t4-6", "t4-7", "t4-8", "t4-9", "t4-10"]
    .forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  // 예제 4-4: 교재의 6행 표를 그대로 두고 알려진 금액을 읽어 풀이한다.
  ORIG[id("t4-5")] = ({ prompt, question }) => {
    const table = prompt && prompt.querySelector('table');
    if (!table || compact(question.answer) !== '2560개') return null;
    const rows = [...table.querySelectorAll('tr')].map(row => compact(row.textContent));
    if (rows.length !== 6
      || !rows[0].includes('10000원짜리지폐167장')
      || !rows[1].includes('1000원짜리지폐5842장')
      || !rows[2].includes('500원짜리동전')
      || !rows[3].includes('100원짜리동전')
      || !rows[4].includes('50원짜리동전23454개')
      || !rows[5].includes('성금의합계금액10732700원')) return null;
    return make(
      ["10000원짜리 지폐 167장", "1000원짜리 지폐 5842장", "50원짜리 동전 23454개", "합계 10732700원"],
      "500원짜리 동전의 개수",
      [
        st("표에서 이미 정해진 금액을 계산해요.", "10000×167 + 1000×5842 + 50×23454 = 8684700원", [], ["10000원짜리 지폐", "1000원짜리 지폐", "50원짜리 동전", "10732700원"], ""),
        st("두 동전의 금액을 빼면 남은 돈이에요.", "10732700 − 8684700 = 2048000원", [], ["500원짜리 동전", "100원짜리 동전"], ""),
        st("100원짜리 동전은 500원짜리 동전의 3배예요.", "500 + 100×3 = 800원", [], ["3배"], ""),
        st("남은 돈을 한 묶음의 금액으로 나눠요.", "2048000 ÷ 800 = 2560개", [], ["500원짜리 동전"], "")
      ],
      { ops: [], hl: ["500원짜리 동전"] }
    );
  };

  // Mission 6: 원문 상자와 두 열의 6개 항목을 유지하고, 큰 단위부터 최소 장수를 센다.
  const mission6 = ({ prompt, question }) => {
    const list = prompt && prompt.querySelector('[data-u1d-mission6-list]');
    if (!list || compact(question.answer) !== '50장') return null;
    const rows = [...list.children].map(item => compact(item.textContent));
    const expected = ["오만원짜리69장", "만원짜리529장", "오천원짜리380장", "천원짜리6473장", "오백원짜리800개", "백원짜리54860개"];
    if (rows.length !== expected.length || !expected.every((value, i) => rows[i] === value)) return null;
    return make(
      ["표에 적힌 여섯 종류의 매출", "100만원·5만원·만원·오천원·천원짜리"],
      "수표와 지폐의 최소 장수",
      [
        st("왼쪽 첫 세 줄의 금액을 구해요.", "50000×69 + 10000×529 + 5000×380 = 10640000원", [], ["오만 원짜리 69장", "만 원짜리 529장", "오천 원짜리 380장"], ""),
        st("나머지 세 줄의 금액을 구해요.", "1000×6473 + 500×800 + 100×54860 = 12359000원", [], ["천 원짜리 6473장", "오백 원짜리 800개", "백 원짜리 54860개"], ""),
        st("전체 매출을 더해요.", "10640000 + 12359000 = 22999000원", [], [], ""),
        st("먼저 100만 원짜리 수표 22장을 써요.", "22999000 − 22000000 = 999000원", [], ["100만 원짜리 수표"], ""),
        st("남은 돈을 큰 지폐부터 바꿔요.", "999000 = 50000×19 + 10000×4 + 5000 + 1000×4", [], ["5만 원", "만 원", "오천 원", "천 원짜리 지폐"], ""),
        st("수표와 지폐의 장수를 더해요.", "22 + 19 + 4 + 1 + 4 = 50장", [], ["몇 장"], "")
      ],
      { ops: [], hl: ["수표와 지폐는 모두 몇 장"] }
    );
  };
  mission6.textOnly = true;
  ORIG[id("t4-11")] = mission6;
})(window);
