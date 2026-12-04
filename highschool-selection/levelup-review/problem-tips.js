(() => {
  'use strict';

  const threeSidePattern = /세\s*변(?:의\s*길이)?(?:가|는)?\s*(?:각각\s*)?(?:\d+(?:\.\d+)?\s*(?:cm|m)?\s*[,，·]\s*){2}\d+|AB\s*=\s*\d+[^.!?]{0,60}(?:BC\s*=\s*\d+[^.!?]{0,45}AC\s*=\s*\d+|AC\s*=\s*\d+[^.!?]{0,45}BC\s*=\s*\d+)/;
  function hasThreeSideLengths(prompt) {
    const lengths = prompt.match(threeSidePattern)?.[0].match(/\d+(?:\.\d+)?/g)?.map(Number);
    if (lengths?.length !== 3) return false;
    const [least, middle, greatest] = lengths.sort((a, b) => a - b);
    return least > 0 && least + middle > greatest;
  }

  const rules = [
    {
      id: 'heron',
      matches: ({ prompt, target, unit }) => /삼각형/.test(prompt) && hasThreeSideLengths(prompt) &&
        /넓이/.test(target) && !/정삼각형|직각삼각형|이등변삼각형/.test(prompt) &&
        !/부피|겉넓이|색칠|닮음|넓이의\s*합|넓이의\s*비/.test(target + ' ' + unit),
      title: '세 변으로 넓이 구하기',
      text: '헤론의 공식은 삼각형의 세 변을 알 때 쓸 수 있어요. 먼저 둘레의 절반 $s$를 구한 뒤 각 변의 길이를 빼세요.',
      formula: '$\\sqrt{s(s-a)(s-b)(s-c)}$'
    },
    {
      id: 'median',
      matches: ({ prompt, target }) => /삼각형/.test(prompt) && hasThreeSideLengths(prompt) &&
        /중선(?:의)?\s*길이/.test(target) && !/넓이|수선|높이|무게중심/.test(target),
      title: '파푸스의 중선정리',
      text: '삼각형 ABC에서 M이 BC의 중점이면 BM은 BC의 절반이에요. 두 변 AB, AC의 제곱을 더해 중선 AM을 구하세요.',
      formula: '$AB^2+AC^2=2(AM^2+BM^2)$'
    },
    {
      id: 'same-base',
      matches: ({ prompt, target, unit }) => /삼각형/.test(prompt) && /평행/.test(prompt) &&
        /넓이/.test(target) && /평행선.{0,12}넓이|넓이.{0,12}평행선/.test(unit),
      title: '공통 밑변을 찾기',
      text: '같은 밑변을 쓰는 두 삼각형의 나머지 꼭짓점이 밑변에 평행한 한 직선 위에 있으면, 밑변과 높이가 같아 넓이도 같아요.'
    },
    {
      id: 'similar-area',
      matches: ({ prompt, target }) => /닮은\s*두|닮음비/.test(prompt) && /넓이.{0,9}비|넓이비/.test(target),
      title: '닮음비를 제곱해 넓이비 구하기',
      text: '서로 대응하는 변부터 찾아 보세요. 닮음비가 $m:n$이면 두 도형의 넓이비는 $m^2:n^2$이에요.'
    },
    {
      id: 'right-triangle',
      matches: ({ prompt, target, unit }) => /직각삼각형|피타고라스/.test(prompt) &&
        /길이|거리/.test(target) && /빗변|피타고라스/.test(prompt + ' ' + unit),
      title: '빗변을 먼저 찾기',
      text: '직각과 마주 보는 변이 빗변이에요. 빗변과 나머지 두 변을 구분하고 길이를 제곱해 식을 세우세요.',
      formula: '$a^2+b^2=c^2$ (빗변이 $c$일 때)'
    },
    {
      id: 'sector',
      matches: ({ prompt, target }) => /부채꼴/.test(prompt) && /중심각/.test(prompt) &&
        /호(?:의)?\s*길이|넓이/.test(target) && !/원뿔|겉넓이|자취/.test(target),
      title: '원의 어느 부분인지 확인하기',
      text: '같은 원에서 중심각이 전체 각 $360^\\circ$에서 차지하는 비율은 호의 길이와 부채꼴 넓이에 똑같이 적용돼요.',
      formula: '$\\frac{\\text{중심각}}{360^\\circ}$'
    },
    {
      id: 'trapezoid',
      matches: ({ prompt, target }) => /사다리꼴/.test(prompt) && /윗변|아랫변/.test(prompt) &&
        /높이/.test(prompt) && /넓이/.test(target),
      title: '사다리꼴의 두 평행한 변 찾기',
      text: '두 평행한 변의 길이를 더하고, 두 변 사이의 수직 거리를 곱한 뒤 2로 나누세요.'
    },
    {
      id: 'polygon-sum',
      matches: ({ prompt, target }) => /다각형|[0-9오육칠팔구십]+각형/.test(prompt) &&
        /내각(?:의 크기)?의 합/.test(target) && !/외각/.test(target),
      title: '삼각형으로 나누어 내각의 합 구하기',
      text: '볼록한 $n$각형은 한 꼭짓점에서 대각선을 그으면 삼각형 $n-2$개로 나뉘어요.',
      formula: '내각의 합은 $(n-2)\\times180^\\circ$'
    },
    {
      id: 'diagonals',
      matches: ({ target }) => /대각선(?:의)?\s*(개수|수)|몇\s*개의\s*대각선/.test(target),
      title: '한 꼭짓점과 전체 대각선 구분하기',
      text: '자기 자신과 이웃한 두 꼭짓점을 빼면 한 꼭짓점에서 $n-3$개를 그을 수 있어요. 전체를 구할 때는 같은 대각선을 양쪽 끝에서 셌으므로 2로 나누세요.',
      formula: '전체 $\\frac{n(n-3)}{2}$개'
    },
    {
      id: 'box-volume',
      matches: ({ prompt, target }) => /직육면체/.test(prompt) && /가로/.test(prompt) &&
        /세로/.test(prompt) && /높이/.test(prompt) && /부피/.test(target),
      title: '밑면부터 계산하기',
      text: '가로와 세로를 곱해 밑면의 넓이를 구한 뒤 높이를 곱하세요. 측정 단위를 하나로 맞추고, 부피 단위를 쓰세요.'
    },
    {
      id: 'prime-divisors',
      matches: ({ target }) => /약수(?:의)?\s*(개수|수)|약수는\s*모두\s*몇/.test(target) &&
        !/공약수|홀수인|짝수인|제곱수인/.test(target),
      title: '소인수의 지수에서 약수 개수 세기',
      text: '양의 정수를 소인수분해한 뒤 각 소인수의 지수에 1을 더해 곱하세요. 소인수를 한 번도 쓰지 않는 경우도 포함해요.'
    },
    {
      id: 'common-multiples',
      matches: ({ target }) => /최대공약수|최소공배수/.test(target),
      title: '소인수의 지수 비교하기',
      text: '최대공약수는 두 수에 공통으로 있는 소인수의 작은 지수를, 최소공배수는 어느 한 수에라도 있는 모든 소인수의 큰 지수를 사용하세요.'
    },
    {
      id: 'discount',
      matches: ({ prompt, target }) => /정가|원래 가격/.test(prompt) && /할인/.test(prompt) &&
        /가격|정가|할인율|원가/.test(target),
      title: '할인 후 남는 비율 쓰기',
      text: '할인율을 소수나 분수로 바꾸세요. 정가에 할인율을 곱하면 할인액, 할인하고 남는 비율을 곱하면 판매가예요.'
    },
    {
      id: 'repeating-decimal',
      matches: ({ prompt, target }) => /순환소수|순환마디/.test(prompt) &&
        /기약분수|분수로/.test(target) && !/번째|자리의 숫자|유한소수/.test(target),
      title: '같은 순환마디가 소수점 아래에 오도록 맞추기',
      text: '순환소수를 $x$로 놓고 순환마디의 길이만큼 소수점을 옮기세요. 소수점 아래 반복 부분의 시작이 같아지도록 두 식을 만든 뒤 빼면 반복 부분을 없앨 수 있어요.'
    },
    {
      id: 'rationalize',
      matches: ({ prompt, target, unit }) => /분모 유리화|분모의 유리화|분모를 유리화/.test(unit + ' ' + prompt) &&
        /값|유리화|계산/.test(target),
      title: '분모의 켤레식 곱하기',
      text: '두 항 중 한 항에만 근호가 있는 합이나 차가 분모라면 가운데 부호를 바꾼 켤레식을 분자와 분모에 곱하세요. 제곱의 차로 정리하면 분모의 근호를 없앨 수 있어요.',
      formula: '$(a+b)(a-b)=a^2-b^2$'
    },
    {
      id: 'conjugate',
      matches: ({ prompt, target, unit }) => /켤레복소수|켤레복소근/.test(prompt + ' ' + unit) && /값|근|복소수|실수|허수/.test(target),
      title: '복소수의 켤레는 허수부분 부호를 바꿔요',
      text: '켤레복소수끼리 곱하면 허수부분이 사라져요. 실수 계수 다항식에서는 비실수 복소근과 그 켤레가 함께 근이 돼요.',
      formula: '$(a+bi)(a-bi)=a^2+b^2$'
    },
    {
      id: 'matrix-product',
      matches: ({ prompt, target, unit }) => /행렬/.test(prompt) && /행렬곱|행렬의 곱/.test(unit) &&
        /곱|성분|원소|값|행렬/.test(target),
      title: '앞 행렬의 행과 뒤 행렬의 열을 맞추기',
      text: '곱행렬의 한 성분을 계산할 때 앞 행렬에서 같은 번호의 행, 뒤 행렬에서 같은 번호의 열을 고르세요. 대응하는 성분을 곱해 모두 더해요.'
    },
    {
      id: 'powers',
      matches: ({ prompt, target, unit }) => /지수법칙|거듭제곱의 곱셈|거듭제곱의 나눗셈/.test(unit) &&
        /지수|계수|간단히|값/.test(target) && /\^|지수|거듭제곱/.test(prompt),
      title: '밑이 같은 거듭제곱끼리 정리하기',
      text: '밑이 같으면 곱할 때는 지수를 더하고 나눌 때는 지수를 빼세요. 거듭제곱 전체를 다시 제곱하는 경우처럼 거듭제곱을 거듭제곱하면 지수끼리 곱해요.'
    },
    {
      id: 'factoring',
      matches: ({ target, unit }) => /인수분해/.test(target) && /다항식|인수분해/.test(unit),
      title: '인수분해는 공통인수부터 확인하기',
      text: '각 항에 공통으로 들어 있는 수나 문자를 먼저 묶으세요. 남은 식이 두 제곱의 차인지, 완전제곱식인지 확인하면 다음 단계가 보여요.'
    },
    {
      id: 'fraction-equation',
      matches: ({ prompt, target, unit }) => /일차방정식|일차부등식/.test(unit) &&
        /해|값|범위/.test(target) && /\\frac|\d\s*\/\s*\d/.test(prompt) &&
        !/농도|확률|속력|할인/.test(unit),
      title: '분모의 최소공배수를 양변에 곱하기',
      text: '분모가 모두 정해진 수라면, 분모의 최소공배수를 양변의 모든 항에 곱해 분수를 없앨 수 있어요.'
    },
    {
      id: 'last-digit',
      matches: ({ target, unit }) => /일의 자리/.test(target) && /거듭제곱|주기/.test(unit),
      title: '거듭제곱의 일의 자리 주기 찾기',
      text: '밑의 일의 자리만 남기고 처음 몇 번 곱해 반복되는 자리 숫자를 찾으세요. 지수를 주기로 나눈 나머지가 0이면 주기의 마지막 자리예요.'
    },
    {
      id: 'arithmetic-sequence',
      matches: ({ prompt, target, unit }) => /등차수열|공차/.test(unit + ' ' + prompt) && /합/.test(target),
      title: '처음과 끝을 짝지어 등차수열의 합 구하기',
      text: '처음 항과 마지막 항을 짝지으면 그 합이 일정해요. 처음 항과 마지막 항의 평균에 항의 개수를 곱하세요.'
    },
    {
      id: 'line-intercepts',
      matches: ({ prompt, target, unit }) => /절편/.test(unit) && /직선/.test(prompt) && /절편|기울기|넓이/.test(target),
      title: '절편에서는 한 좌표가 0',
      text: '$x$절편은 $y=0$, $y$절편은 $x=0$을 대입해 구하세요. 두 좌표축과 직선으로 만든 삼각형의 밑변과 높이는 두 절편의 절댓값이에요.'
    },
    {
      id: 'motion',
      matches: ({ prompt, target, unit }) => /거리|속력|걸린 시간/.test(target) &&
        /km|m\/s|시속|분속/.test(prompt) && /속력|거리.{0,3}시간/.test(unit + ' ' + prompt),
      title: '먼저 속력과 시간의 단위 맞추기',
      text: '움직인 구간별로 거리, 속력, 시간을 써 보세요. 속력이 시간당이라면 분을 시간으로 바꾼 뒤 계산하세요.',
      formula: '거리 = 속력 × 시간'
    },
    {
      id: 'average',
      matches: ({ prompt, target }) => /평균/.test(prompt) && /평균|합계|합을|점수|기록/.test(target) &&
        !/이동|속력|기하평균/.test(prompt),
      title: '평균을 합계로 바꾸기',
      text: '자료 수에 평균을 곱하면 전체 합을 구할 수 있어요. 자료 수가 다른 두 모둠을 합칠 때는 각 모둠의 합계를 먼저 계산하세요.'
    },
    {
      id: 'direct-proportion',
      matches: ({ prompt, target }) => /정비례/.test(prompt) && !/반비례/.test(prompt) &&
        /값|좌표|식|그래프|상수/.test(target),
      title: '정비례에서 일정한 비율 찾기',
      text: '정비례 관계는 $y=ax$로 놓을 수 있어요. $x$가 0이 아닌 한 쌍을 대입해 $a$를 먼저 구하세요.'
    },
    {
      id: 'inverse-proportion',
      matches: ({ prompt, target }) => /반비례/.test(prompt) && !/정비례/.test(prompt) &&
        /값|좌표|식|그래프|상수/.test(target),
      title: '반비례에서 일정한 곱 찾기',
      text: '반비례 관계에서는 $x$와 $y$의 곱이 일정해요. 알고 있는 한 쌍을 곱해 비례상수를 구하세요.'
    },
    {
      id: 'quadratic-vertex',
      matches: ({ prompt, target }) => /이차함수|포물선/.test(prompt) && /꼭짓점|최댓값|최솟값|축의 방정식/.test(target),
      title: '완전제곱식으로 꼭짓점 찾기',
      text: '식을 $y=a(x-p)^2+q$로 정리하면 꼭짓점은 $(p,q)$예요. 범위가 정해졌다면 꼭짓점과 범위의 양 끝에서 함숫값을 비교하세요.'
    },
    {
      id: 'discriminant',
      matches: ({ prompt, target }) => /이차방정식/.test(prompt) && /서로\s*다른\s*두\s*실근|중근|실근의\s*개수/.test(target) && !/실근\s*사이/.test(target),
      title: '판별식으로 실근의 개수 판단하기',
      text: '이차항의 계수가 0이 아닌지 확인하세요. 판별식이 양수면 서로 다른 두 실근, 0이면 중근, 음수면 실근이 없어요.',
      formula: '$D=b^2-4ac$'
    },
    {
      id: 'vieta',
      matches: ({ prompt, target, unit }) => /이차방정식|근과 계수/.test(prompt + ' ' + unit) &&
        /두 근|두 실근/.test(prompt) && /근의 합|근의 곱|두 근.{0,12}(합|곱)/.test(target),
      title: '근과 계수의 관계 이용하기',
      text: '이차방정식을 $ax^2+bx+c=0$으로 정리하고 두 근의 합과 곱을 계수에서 바로 읽으세요.',
      formula: '합 $-\\frac{b}{a}$, 곱 $\\frac{c}{a}$'
    },
    {
      id: 'remainder',
      matches: ({ prompt, target, unit }) => /다항식|나머지정리/.test(prompt + ' ' + unit) &&
        /나머지/.test(target) && /일차식|\(\s*x\s*[+−-]\s*\d+\s*\)/.test(prompt),
      title: '나누는 일차식을 0으로 만들기',
      text: '다항식 $P(x)$를 $(x-a)$로 나눈 나머지는 $P(a)$예요. 나누는 식을 0으로 만드는 값을 먼저 찾으세요.'
    },
    {
      id: 'order',
      matches: ({ prompt, target, unit }) => /일차부등식|일차부등식의 활용/.test(unit + ' ' + prompt) && /해|범위|정수/.test(target),
      title: '부등호 방향 확인하기',
      text: '부등식의 양변을 음수로 곱하거나 나누는 순간에는 부등호 방향을 뒤집어요. 정수의 개수를 셀 때는 끝값이 들어가는지도 확인하세요.'
    },
    {
      id: 'intersection',
      matches: ({ prompt, target, unit }) => /두\s*직선|두\s*그래프/.test(prompt) &&
        /교점/.test(target) && /일차함수|그래프/.test(unit),
      title: '교점에서는 좌표가 두 식을 모두 만족해요',
      text: '두 식이 모두 $y$에 대한 식이면 오른쪽을 같게 놓아 $x$를 먼저 구하세요. 구한 $x$를 대입하면 $y$를 확인할 수 있어요.'
    },
    {
      id: 'restricted-sample',
      matches: ({ prompt, target }) => /카드|주사위|동전/.test(prompt) &&
        /경우만|결과만|결과들만|결과들 가운데|조건을 만족하는.{0,22}(경우|쌍)|카드쌍/.test(prompt) &&
        /확률|비율/.test(target),
      title: '조건에 맞는 결과부터 모으기',
      text: '먼저 주어진 조건을 만족하는 결과만 모으세요. 남은 결과들의 가능성이 서로 같다면, 그중 구하려는 결과의 수를 남은 전체 결과의 수로 나누어요.'
    },
    {
      id: 'probability',
      matches: ({ prompt, target }) => /주사위|동전/.test(prompt) && /확률/.test(target),
      title: '가능한 결과를 같은 기준으로 세기',
      text: '각 결과가 일어날 가능성이 같다면 조건을 만족하는 경우의 수를 전체 경우의 수로 나누세요. 두 번 시행한다면 순서가 다른 결과를 어떻게 셀지 먼저 정하세요.'
    }
  ];

  function forItem(item) {
    const prompt = String(item?.prompt || '').normalize('NFKC').replace(/\\n(?![a-z])/gi, '\n');
    const unit = String(item?.unit || '').normalize('NFKC');
    const clauses = prompt.split(/(?<=[.!?。])\s+|\n/);
    const target = clauses.findLast(clause => /구하|구한다|구해|얼마|몇|찾아|계산하|쓰시오|나타내/.test(clause)) || '';
    return rules.find(rule => rule.matches({ prompt, target, unit })) || null;
  }

  const tips = { forItem };
  if (typeof module === 'object' && module.exports) module.exports = tips;
  else globalThis.LETE_PROBLEM_TIPS = tips;
})();
