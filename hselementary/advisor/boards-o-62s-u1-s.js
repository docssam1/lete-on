/* 원문 전용 판서: 6-2 실력 1단원 잠금 해제 문항(재검수 4개).
   책의 필기 풀이 순서를 따르고, 줄마다 무엇을 구하는지 이름을 붙인다. 저장 답·원문 조건이 맞을 때만 판서를 반환한다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st } = kit;
  const compact = value => String(value ?? '').normalize('NFKC').replace(/<[^>]*>/gu, '').replace(/[\s,，]/gu, '');
  const plain = prompt => kit.FM?.plainOf(prompt) || String(prompt?.textContent || '');
  const finish = { ops: [], hl: [] };

  function textBoard(id, answer, needles, given, ask, steps) {
    const handler = ({ question, prompt }) => {
      const source = compact(plain(prompt));
      if (compact(question?.answer) !== compact(answer) || needles.some(needle => !source.includes(compact(needle)))) return null;
      return { textOnly: true, given, ask, steps, answerStep: finish };
    };
    handler.textOnly = true;
    ORIG[id] = handler;
  }

  /* 예제 1-2: (나)의 값을 구해 (가)의 □를 거꾸로 구한다. */
  textBoard('6-2s-u1-t3', '1 1/2', ['계산 결과가 같을 때', '□ 안에 알맞은 수'],
    ['(가) 2 2/5 ÷ □ × 1/4', '(나) 5/6 ÷ 1 2/3 × 4/5', '두 식의 계산 결과가 같다'], '□ 안에 알맞은 수', [
      st('(나)의 값을 먼저 구해요.', '(나)의 값 = 5/6 ÷ 5/3 × 4/5 = 2/5'),
      st('(가)에서 □ 앞부분을 계산해요.', '□ 빼고 계산 = 12/5 × 1/4 = 3/5'),
      st('두 식이 같으니 3/5 ÷ □ = 2/5예요.', '□의 값 = 3/5 ÷ 2/5 = 3/2 = 1 1/2')
    ]);

  /* Mission 5: 더한 뒤의 분수를 거꾸로 구하고 같은 수를 찾는다. */
  textBoard('6-2s-u1-t10', '7', ['분모와 분자에 각각 같은 수를 더한 후', '곱하였더니'],
    ['11/19의 분모와 분자에 같은 수를 더한다', '더한 후 1 5/8를 곱하면 1 1/8'], '분모와 분자에 더한 수', [
      st('더한 뒤의 분수에 1 5/8를 곱한 값이 1 1/8이에요.', '더한 후 분수 × 1 5/8 = 1 1/8'),
      st('나눗셈으로 더한 뒤의 분수를 구해요.', '더한 후 분수 = 1 1/8 ÷ 1 5/8 = 9/13'),
      st('분모와 분자를 같게 늘려 18/26로 맞춰요.', '같은 분수 = 9/13 = 18/26'),
      st('분자와 분모가 늘어난 양을 구해요.', '더한 수 = 18−11 = 7 (26−19 = 7)')
    ]);

  /* 예제 3-3: 한 사람의 가장 큰 대분수를 다른 사람의 가장 작은 대분수로 나눈다. */
  textBoard('6-2s-u1-t26', '2 5/21', ['준우와 민경이는', '대분수', '몫이 가장 큰'],
    ['준우 카드 3 4 5 8', '민경 카드 4 5 6 7', '각자 3장으로 대분수 만들기'], '몫이 가장 클 때의 몫', [
      st('몫이 크려면 나누어지는 수는 크게 만들어요.', '민경이의 가장 큰 수 = 7 5/6'),
      st('나누는 수는 작게 만들어요.', '준우의 가장 작은 수 = 3 4/8'),
      st('두 대분수를 나누어요.', '나눗셈식 = 7 5/6 ÷ 3 4/8'),
      st('가분수로 바꿔 계산해요.', '몫 = 47/6 × 2/7 = 47/21 = 2 5/21')
    ]);

  /* Mission 4: 빠르기와 연료의 양을 단위당으로 바꾼다. */
  textBoard('6-2s-u1-t64', '6 6/7L', ['2분 20초 동안 3.5km', '같은 빠르기로'],
    ['2분 20초 동안 3.5km', '47 1/4km 달리는 데 5.4L', '같은 빠르기로 2/3시간'], '필요한 휘발유(L)', [
      st('2분 20초를 분으로 바꿔 1분에 가는 거리를 구해요.', '1분에 가는 거리 = 3.5 ÷ 2 1/3 = 1.5km'),
      st('2/3시간은 40분이에요.', '40분에 가는 거리 = 1.5 × 40 = 60km'),
      st('1km 가는 데 드는 휘발유를 구해요.', '1km의 휘발유 = 5.4 ÷ 47 1/4 = 4/35L'),
      st('60km에 필요한 휘발유를 구해요.', '60km의 휘발유 = 60 × 4/35 = 6 6/7L')
    ]);
})(window);
