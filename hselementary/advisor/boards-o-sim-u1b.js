/* 4-1 심화 1단원 두 번째 배치 원문 판서(인쇄 5~7쪽).
   글·계산 문항에는 규칙형 판서가 붙지 않도록 막고, 글로 적힌 보기만 원문 기호에 표시한다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st } = root.AdvisorBoardKit;
  const id = suffix => `4-1-u1-${suffix}`;
  const noBoard = () => null;
  const optionStep = (say, equation, key) => Object.assign(st(say, equation, [], [], ''), { opts: [[key, 'o']] });
  const textOnly = fn => { fn.textOnly = true; return fn; };
  const make = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });

  // 원문이 순수 글·계산인 문항은 판서를 만들지 않는다.
  ["t1-11", "t2", "t2-2", "t2-4", "t2-6", "t2-8", "t2-9"]
    .forEach(suffix => { ORIG[id(suffix)] = noBoard; });

  // 예제 2-2: (ㄱ)~(ㄹ) 중 큰 수부터 차례로 표시한다.
  ORIG[id("t2-3")] = textOnly(({ question }) => {
    if (String(question.answer).replace(/\s/g, '') !== '(ㄷ),(ㄱ),(ㄴ),(ㄹ)') return null;
    return make(["(ㄱ) 12530109850", "(ㄴ) 1240000000", "(ㄷ) 127□□325670", "(ㄹ) 1035925000"], "큰 수부터", [
      optionStep("11자리 수끼리 먼저 비교해요. 127억대인 (ㄷ)이 가장 커요.", "(ㄷ) > (ㄱ)", "(ㄷ)"),
      optionStep("두 11자리 수 중 125억대인 (ㄱ)이 다음으로 커요.", "12530109850", "(ㄱ)"),
      optionStep("10자리 수는 1240000000이 1035925000보다 커요.", "(ㄴ) > (ㄹ)", "(ㄴ)"),
      optionStep("큰 수부터 차례로 놓아요.", "(ㄷ), (ㄱ), (ㄴ), (ㄹ)", "(ㄹ)")
    ]);
  });

  // 예제 2-4: 빈칸마다 남은 큰 숫자를 앞자리부터 넣고 사람 이름을 순서대로 표시한다.
  ORIG[id("t2-5")] = textOnly(({ question }) => {
    if (String(question.answer).replace(/\s/g, '') !== '우경,광수,민우,수민') return null;
    return make(["광수 4□5□68□", "민우 4□39□26", "수민 46□□0□3", "우경 4□□6318"], "만든 수가 큰 사람부터", [
      optionStep("빈칸에 남은 큰 숫자를 앞자리부터 넣으면 우경은 4976318이에요.", "우경 4976318", "· 우경"),
      optionStep("광수는 4957683으로 다음이에요.", "4976318 > 4957683", "· 광수"),
      optionStep("민우는 4839726이에요.", "4957683 > 4839726", "· 민우"),
      optionStep("수민은 4698073으로 가장 작아요.", "4839726 > 4698073", "· 수민")
    ]);
  });

  // Mission 2: 자릿수가 다른 수와 가장 큰·작은 수의 경계를 차례로 비교한다.
  ORIG[id("t2-7")] = textOnly(({ question }) => {
    if (String(question.answer).replace(/\s/g, '') !== '㉡,㉢,㉣,㉠') return null;
    return make(["㉠ 79■46■2006■", "㉡ 798■53■0■■", "㉢ 7■010■■0000", "㉣ 7901■993■■4"], "작은 수부터", [
      optionStep("㉡만 10자리이고 나머지는 11자리예요.", "㉡이 가장 작아요.", "㉡"),
      optionStep("㉢의 가장 큰 수는 79010990000이고 ㉣의 가장 작은 수는 79010993004예요.", "79010990000 < 79010993004", "㉢"),
      optionStep("㉣의 가장 큰 수는 79019993994이고 ㉠의 가장 작은 수는 79046020060이에요.", "79019993994 < 79046020060", "㉣"),
      optionStep("따라서 가장 큰 수는 ㉠이에요.", "㉡ < ㉢ < ㉣ < ㉠", "㉠")
    ]);
  });

  // Mission 5: 표기된 표현을 수로 바꾸고 작은 수부터 표시한다.
  ORIG[id("t2-10")] = textOnly(({ question }) => {
    if (String(question.answer).replace(/\s/g, '') !== '㉠,㉡,㉢,㉣') return null;
    return make(["㉠ 4576387", "㉡ 44624004보다 100만 큰 수", "㉢ 사천오백팔십이만 구십삼", "㉣ 만이 4592개, 1이 9325개인 수"], "작은 수부터", [
      optionStep("㉠은 7자리 수라 가장 작아요.", "㉠ = 4576387", "㉠"),
      optionStep("㉡은 44624004보다 100만 큰 수예요.", "㉡ = 45624004", "㉡"),
      optionStep("㉢을 수로 쓰면 45820093이에요.", "㉢ = 45820093", "㉢"),
      optionStep("㉣은 4592만에 9325를 더한 수예요.", "㉣ = 45929325", "㉣")
    ]);
  });

  // Mission 6: 거리 표의 단위를 모두 수로 바꾸어 가까운 행성부터 표시한다.
  ORIG[id("t2-11")] = textOnly(({ question }) => {
    const answer = String(question.answer).replace(/\s/g, '');
    if (answer !== '(나),(아),(가),(사),(다),(라),(바),(마)') return null;
    return make([
      "(가) 149600000", "(나) 57910000", "(다) 778340000", "(라) 1426670000",
      "(마) 4498400000", "(바) 2870660000", "(사) 227940000", "(아) 108210000"
    ], "태양에서 가까운 순서", [
      optionStep("57910000km로 가장 가까운 것은 (나)예요.", "(나) = 57910000", "(나)"),
      optionStep("다음은 108210000km인 (아)예요.", "(아) = 108210000", "(아)"),
      optionStep("149600000km인 (가)가 그다음이에요.", "(가) = 149600000", "(가)"),
      optionStep("227940000km인 (사)가 다음이에요.", "(사) = 227940000", "(사)"),
      optionStep("778340000km인 (다)가 다음이에요.", "(다) = 778340000", "(다)"),
      optionStep("1426670000km인 (라)가 다음이에요.", "(라) = 1426670000", "(라)"),
      optionStep("2870660000km인 (바)가 다음이에요.", "(바) = 2870660000", "(바)"),
      optionStep("4498400000km인 (마)가 가장 멀어요.", "(마) = 4498400000", "(마)")
    ]);
  });
})(window);
