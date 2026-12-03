// 5-2 심화 분수의 곱셈: 확인학습 80–82쪽. 난이도별 고정 문항 수는 9개다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const times = (n, build) => Array.from({ length: n }, (_, index) => build(index));
  const F = (n, d = 1) => {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return [n / a, d / a];
  };
  const add = ([a, b], [c, d]) => F(a * d + b * c, b * d);
  const sub = ([a, b], [c, d]) => F(a * d - b * c, b * d);
  const mul = ([a, b], [c, d]) => F(a * c, b * d);
  const div = ([a, b], [c, d]) => F(a * d, b * c);
  const ONE = F(1);
  const part = '<span class="math-fraction"><span>㉠</span><span>㉡</span></span>';
  const text = ([n, d], mixed = false) => {
    if (d === 1) return String(n);
    if (mixed && n > d) return `${Math.floor(n / d)} ${n % d}/${d}`;
    return `${n}/${d}`;
  };
  const frac = ([n, d]) => d === 1 ? String(n)
    : `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mixed = ([n, d]) => n > d && d !== 1 ? `${Math.floor(n / d)} ${frac([n % d, d])}` : frac([n, d]);
  const regular = n => Number(n).toLocaleString("ko-KR");
  const item = (prompt, answer, steps) => ({
    prompt: `<div data-four-up-balanced><p>${prompt}</p></div>`,
    answer,
    solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });

  function fixed(type, render, easy, hard) {
    pools[`5-2-u2-practice-${type}-similar`] = { easy: easy.map(render), hard: hard.map(render) };
  }

  function train({ length, tunnel, transit, trip, mixedUnits }) {
    const everyMetre = length + tunnel;
    const speed = div(F(everyMetre), F(transit, 60));
    const answer = mul(speed, F(trip, 60));
    const duration = n => n % 60 ? `${Math.floor(n / 60)}분 ${n % 60}초` : `${n / 60}분`;
    const tunnelText = mixedUnits ? `${mixed(F(tunnel, 1000))} km` : `${regular(tunnel)} m`;
    return item(
      `길이가 ${length} m인 기차가 일정한 빠르기로 길이가 ${tunnelText}인 터널을 완전히 통과하는 데 걸린 시간은 ${duration(transit)}입니다. 이 기차가 같은 빠르기로 ${duration(trip)} 동안 달린 거리를 m로 구하세요.`,
      `${text(answer, true)}m`, [
        `기차가 완전히 통과할 때 기차 앞부분은 터널 길이와 기차 길이의 합인 ${tunnel}+${length}=${everyMetre}(m)를 움직입니다.`,
        `${duration(transit)}은 ${frac(F(transit, 60))}분입니다. 따라서 1분에 ${everyMetre}÷${frac(F(transit, 60))}=${mixed(speed)}(m)를 달립니다.`,
        `${duration(trip)}은 ${mixed(F(trip, 60))}분이므로 이동 거리는 ${mixed(speed)}×${mixed(F(trip, 60))}=${mixed(answer)}(m)입니다.`
      ]);
  }

  fixed("44-train", train,
    times(9, i => ({ length: 140 + i * 10, tunnel: 700 + i * 50, transit: 120 + 60 * (i % 2), trip: 300 + 60 * i, mixedUnits: false })),
    times(9, i => ({ transit: (5 + i) * 30, trip: 255 + i * 30, length: (5 + i) * 20, tunnel: (5 + i) * (130 + i * 20), mixedUnits: true })));

  function correction({ subtrahend, multiplier, remaining, wrongAdd }) {
    const wrong = wrongAdd ? add(remaining, multiplier) : sub(remaining, multiplier);
    const correct = mul(remaining, multiplier);
    const x = add(remaining, subtrahend);
    const op = wrongAdd ? "더했" : "더 뺐";
    return item(
      `어떤 수에서 ${frac(subtrahend)}만큼 빼고 그 결과를 ${mixed(multiplier)}배 해야 합니다. 그러나 처음 수에서 ${frac(subtrahend)}만큼 뺀 다음 ${mixed(multiplier)}만큼 ${op}더니 결과는 ${mixed(wrong)}입니다. 바르게 계산한 값을 구하세요.`,
      text(correct, true), [
        `잘못한 마지막 계산인 ${wrongAdd ? "덧셈" : "뺄셈"}을 되돌리면 ${mixed(wrong)}${wrongAdd ? "−" : "+"}${mixed(multiplier)}=${mixed(remaining)}입니다.`,
        `따라서 어떤 수는 ${mixed(remaining)}+${frac(subtrahend)}=${mixed(x)}입니다.`,
        `바르게 계산하면 (${mixed(x)}−${frac(subtrahend)})×${mixed(multiplier)}=${mixed(remaining)}×${mixed(multiplier)}=${mixed(correct)}입니다.`
      ]);
  }

  fixed("46-correction", correction,
    times(9, i => ({ subtrahend: F(1, i + 4), multiplier: F(6 + i), remaining: F(i + 4, 3), wrongAdd: true })),
    times(9, i => ({ subtrahend: F(2, 2 * i + 5), multiplier: F(5 + 2 * i, 3), remaining: F(61 + 15 * i, 15), wrongAdd: false })));

  function sumDifference({ big, small }) {
    const sum = add(big, small);
    const diff = sub(big, small);
    const product = mul(big, small);
    return item(
      `합이 ${mixed(sum)}이고 차가 ${frac(diff)}인 두 분수가 있습니다. 두 분수의 곱을 기약분수 ${part}로 나타낼 때 ㉠×㉡을 구하세요.`,
      String(product[0] * product[1]), [
        `합과 차를 더하면 큰 분수의 2배입니다. 큰 분수는 (${mixed(sum)}+${frac(diff)})÷2=${frac(big)}입니다.`,
        `합에서 큰 분수를 빼면 작은 분수는 ${mixed(sum)}−${frac(big)}=${frac(small)}입니다.`,
        `두 분수의 곱은 ${frac(big)}×${frac(small)}=${frac(product)}이므로 ㉠×㉡=${product[0]}×${product[1]}=${product[0] * product[1]}입니다.`
      ]);
  }

  fixed("47-sum-difference", sumDifference,
    times(9, i => ({ big: F(5, 13 + 2 * i), small: F(2, 13 + 2 * i) })),
    times(9, i => ({ big: F(11 + i, 13 + i), small: F(4, 9 + 2 * i) })));

  function areaChange({ grow, shrink, comparedToNew }) {
    const scaleW = comparedToNew ? div(ONE, sub(ONE, grow)) : add(ONE, grow);
    const scaleH = sub(ONE, shrink);
    const ratio = mul(scaleW, scaleH);
    const widthCondition = comparedToNew
      ? `가로를 늘렸더니 늘어난 길이가 늘린 뒤 가로 길이의 ${frac(grow)}입니다.`
      : `가로 길이를 처음 길이의 ${frac(grow)}만큼 늘렸습니다.`;
    return item(
      `정사각형의 ${widthCondition} 세로 길이는 처음 길이의 ${frac(shrink)}만큼 줄였습니다. 이렇게 만든 직사각형의 넓이는 처음 정사각형 넓이의 몇 배인가요?`,
      `${text(ratio, true)}배`, [
        comparedToNew
          ? `처음 가로는 늘린 뒤 가로의 1−${frac(grow)}=${frac(sub(ONE, grow))}입니다. 늘린 뒤 가로는 처음 가로의 1÷${frac(sub(ONE, grow))}=${mixed(scaleW)}배입니다.`
          : `늘린 뒤 가로는 처음 가로의 1+${frac(grow)}=${mixed(scaleW)}배입니다.`,
        `줄인 뒤 세로는 처음 세로의 1−${frac(shrink)}=${frac(scaleH)}배입니다.`,
        `넓이는 가로와 세로의 곱이므로 넓이는 처음의 ${mixed(scaleW)}×${frac(scaleH)}=${mixed(ratio)}배입니다.`
      ]);
  }

  fixed("48-area-change", areaChange,
    times(9, i => ({ grow: F(1, 13 + i), shrink: F(1, 13 + i), comparedToNew: false })),
    times(9, i => ({ grow: F(1 + i % 2, 3 + i), shrink: F(2, 5 + 2 * i), comparedToNew: true })));

  function perimeter({ width, height, afterGrow }) {
    const double = mul(add(width, height), F(2));
    const ratio = div(height, width);
    const finishedRatio = afterGrow ? mul(ratio, add(ONE, afterGrow)) : ratio;
    const condition = afterGrow
      ? `세로를 원래 세로의 ${frac(afterGrow)}만큼 늘리면 늘린 세로가 가로의 ${frac(finishedRatio)}가 됩니다.`
      : `세로는 가로의 ${frac(ratio)}입니다.`;
    return item(
      `둘레가 ${mixed(double)} m인 직사각형 모양의 땅이 있습니다. ${condition} 처음 가로와 세로를 각각 m로 구하세요.`,
      `가로 ${text(width, true)}m, 세로 ${text(height, true)}m`, [
        ...(afterGrow ? [`늘린 세로는 처음 세로의 ${mixed(add(ONE, afterGrow))}배이므로 처음 세로는 가로의 ${frac(finishedRatio)}÷${mixed(add(ONE, afterGrow))}=${frac(ratio)}입니다.`] : []),
        `가로와 세로의 합은 둘레의 절반인 ${mixed(div(double, F(2)))} m입니다.`,
        `가로의 1+${frac(ratio)}=${mixed(add(ONE, ratio))}배가 그 합이므로 가로는 ${mixed(div(double, F(2)))}÷${mixed(add(ONE, ratio))}=${mixed(width)}(m)입니다.`,
        `세로는 ${mixed(width)}×${frac(ratio)}=${mixed(height)}(m)입니다.`
      ]);
  }

  fixed("49-perimeter", perimeter,
    times(9, i => ({ width: F(i + 3), height: F(i + 3, i % 3 + 2), afterGrow: null })),
    times(9, i => ({ width: F(9 + 2 * i, 4 + i % 3), height: F(7 + i, 8 + i % 3), afterGrow: F(1, i + 3) })));

  function students({ school, fifth, girls, glasses, givenBoys }) {
    const grade = mul(F(school), fifth);
    const girlCount = mul(grade, girls);
    const count = mul(girlCount, glasses);
    const girlText = givenBoys ? `5학년 학생 중 ${frac(sub(ONE, girls))}에 해당하는 학생이 남학생입니다.` : `5학년 학생 중 ${frac(girls)}에 해당하는 학생이 여학생입니다.`;
    return item(
      `어느 학교에서 전교생의 ${frac(fifth)}에 해당하는 학생이 5학년입니다. ${girlText} 5학년 여학생의 ${frac(glasses)}에 해당하는 학생이 안경을 씁니다. 안경을 쓴 5학년 여학생이 ${count[0]}명이면 전교생은 몇 명인가요?`,
      `${school}명`, [
        ...(givenBoys ? [`안경을 쓴 학생이 포함된 여학생은 5학년의 1−${frac(sub(ONE, girls))}=${frac(girls)}입니다.`] : []),
        `5학년 여학생은 ${count[0]}÷${frac(glasses)}=${girlCount[0]}(명)입니다.`,
        `5학년 전체는 ${girlCount[0]}÷${frac(girls)}=${grade[0]}(명)입니다.`,
        `전교생은 ${grade[0]}÷${frac(fifth)}=${school}(명)입니다.`
      ]);
  }

  fixed("53-students", students,
    times(9, i => {
      const a = 3 + i % 3, b = 2 + i % 2, c = 3 + i % 4;
      return { school: a * b * c * (11 + i), fifth: F(1, a), girls: F(1, b), glasses: F(1, c), givenBoys: false };
    }),
    times(9, i => ({
      school: 7 * (5 + i % 2) * (7 + i % 3) * (4 + i),
      fifth: F(2, 7), girls: F(2, 5 + i % 2), glasses: F(3, 7 + i % 3), givenBoys: true
    })));

  function candy({ remaining, ratios }) {
    const portions = ratios.map(ratio => sub(ONE, ratio));
    const counts = [remaining];
    for (let i = 3; i >= 0; i--) counts.unshift(div(counts[0], portions[i]));
    const initial = counts[0][0];
    const acts = ["친구들에게 주고", "동생에게 주고", "간식으로 나누어 먹고", "먹었습니다"];
    const stages = ["친구들에게 주기 전", "동생에게 주기 전", "간식으로 나누어 먹기 전", "마지막으로 먹기 전"];
    return item(
      `사탕을 한 통 받았습니다. 처음 사탕의 ${frac(ratios[0])}만큼 ${acts[0]}, 남은 사탕의 ${frac(ratios[1])}만큼 ${acts[1]}, 다시 남은 사탕의 ${frac(ratios[2])}만큼 ${acts[2]}, 마지막으로 그 나머지의 ${frac(ratios[3])}만큼 ${acts[3]}. 사탕이 ${remaining[0]}개 남았다면 처음 사탕은 몇 개인가요?`,
      `${initial}개`, stages.map((stage, i) => {
        const j = 3 - i;
        return `${stages[j]} 사탕에서 남은 비율은 1−${frac(ratios[j])}=${frac(portions[j])}입니다. 따라서 그때 사탕은 ${counts[j + 1][0]}÷${frac(portions[j])}=${counts[j][0]}(개)입니다.`;
      }));
  }

  function candyCase(startMultiplier, denominators, numerators) {
    const ratios = denominators.map((d, i) => F(numerators[i], d));
    const initial = F(denominators.reduce((product, d) => product * d, startMultiplier));
    const remaining = ratios.reduce((count, ratio) => mul(count, sub(ONE, ratio)), initial);
    return { remaining, ratios };
  }

  fixed("55-candy", candy,
    times(9, i => candyCase(1 + i % 2, [2, 3, 2 + i % 3, 2 + Math.floor(i / 3)], [1, 1, 1, 1])),
    times(9, i => candyCase(1 + i % 2, [5 + i % 2, 7, 3 + i % 3, 5 + Math.floor(i / 3)], [2, 3, 1 + i % 2, 2])));

  function equalFractions({ boys, girls, ofBoys, ofGirls }) {
    const ratio = div(ofGirls, ofBoys);
    const total = boys + girls;
    return item(
      `어느 반 학생은 모두 ${total}명입니다. 남학생 수에 ${frac(ofBoys)}를 곱한 값과 여학생 수에 ${frac(ofGirls)}를 곱한 값이 같을 때, 이 반의 남학생은 몇 명인가요?`,
      `${boys}명`, [
        `양쪽에 ${frac(div(ONE, ofBoys))}를 곱하면 남학생 수는 여학생 수의 ${frac(ofGirls)}÷${frac(ofBoys)}=${mixed(ratio)}배입니다.`,
        `남학생 수와 여학생 수는 ${ratio[0]}:${ratio[1]}이므로 전체를 ${ratio[0] + ratio[1]}부분으로 나누면 남학생은 그중 ${ratio[0]}부분입니다.`,
        `남학생은 ${total}×${frac(F(ratio[0], ratio[0] + ratio[1]))}=${boys}(명)입니다.`
      ]);
  }

  function equalCase(ofBoys, ofGirls, scale) {
    const [male, female] = div(ofGirls, ofBoys);
    return { boys: male * scale, girls: female * scale, ofBoys, ofGirls };
  }

  fixed("57-equal-fractions", equalFractions,
    [[4, 2, 9], [5, 2, 5], [6, 2, 7], [4, 3, 5], [5, 3, 3], [6, 3, 8], [7, 4, 3], [5, 4, 4], [6, 4, 7]]
      .map(([a, b, scale]) => equalCase(F(1, a), F(1, b), scale)),
    [[2, 7, 3, 7], [3, 8, 1, 2], [4, 9, 2, 3], [3, 10, 1, 2], [3, 8, 1, 4],
      [2, 5, 3, 5], [2, 3, 3, 4], [4, 7, 6, 7], [4, 5, 2, 3]]
      .map(([a, b, c, d], i) => equalCase(F(a, b), F(c, d), 2 + i % 3)));

  function growth({ first, factors, changing }) {
    const growthFactors = factors.map(r => add(ONE, r));
    const wholeFactor = growthFactors.reduce(mul, ONE);
    const increase = mul(first, sub(wholeFactor, ONE));
    const rule = changing
      ? `첫 이틀 동안은 하루에 전날 키의 ${frac(factors[0])}만큼씩 자랐고, 그 다음 하루에는 전날 키의 ${frac(factors[2])}만큼 자랐습니다.`
      : `하루마다 전날 키의 ${frac(factors[0])}만큼씩 자랐습니다.`;
    return item(
      `매일 같은 시각에 대나무의 키를 쟀습니다. ${rule} 처음 키를 재고 ${factors.length}일 뒤에 첫날보다 ${mixed(increase)} cm 더 자라 있었다면 처음 키는 몇 cm인가요?`,
      `${text(first, true)}cm`, [
        `전날 키에 전날 키의 일정한 부분을 더하므로 하루 뒤 키는 전날 키의 1+자란 비율만큼에 해당합니다.`,
        `${factors.length}일 뒤 키는 처음 키의 ${growthFactors.map(mixed).join("×")}=${mixed(wholeFactor)}배입니다.`,
        `늘어난 크기는 처음 키의 ${mixed(wholeFactor)}−1=${mixed(sub(wholeFactor, ONE))}배입니다. 처음 키는 ${mixed(increase)}÷${mixed(sub(wholeFactor, ONE))}=${mixed(first)}(cm)입니다.`
      ]);
  }

  fixed("58-growth", growth,
    times(9, i => {
      const d = 2 + Math.floor(i / 2);
      return { first: F(d * d * (1 + i % 2)), factors: [F(1, d), F(1, d)], changing: false };
    }),
    times(9, i => ({
      first: F(((3 + i % 3) ** 2) * (7 + i), 4 + i % 2),
      factors: [F(1, 3 + i % 3), F(1, 3 + i % 3), F(2, 7 + i)],
      changing: true
    })));

  function growPerimeter({ width, height, growthRate, comparedToNew }) {
    const factor = comparedToNew ? div(ONE, sub(ONE, growthRate)) : add(ONE, growthRate);
    const change = sub(factor, ONE);
    const original = mul(add(width, height), F(2));
    const changed = mul(add(mul(width, factor), height), F(2));
    const delta = div(sub(changed, original), F(2));
    const condition = comparedToNew
      ? `가로만 늘렸더니 늘어난 길이는 늘린 뒤 가로 길이의 ${frac(growthRate)}입니다.`
      : `가로만 원래 가로 길이의 ${frac(growthRate)}만큼 늘렸습니다.`;
    return item(
      `직사각형의 둘레가 ${mixed(original)} cm입니다. ${condition} 둘레가 ${mixed(changed)} cm가 되었다면 처음 가로는 몇 cm인가요?`,
      `${text(width, true)}cm`, [
        `세로는 그대로이므로 가로가 늘어난 길이는 둘레가 늘어난 길이의 절반인 (${mixed(changed)}−${mixed(original)})÷2=${mixed(delta)}(cm)입니다.`,
        comparedToNew
          ? `늘린 뒤 가로는 ${mixed(delta)}÷${frac(growthRate)}=${mixed(mul(width, factor))}(cm)이고, 처음 가로는 여기서 늘어난 길이를 뺀 ${mixed(mul(width, factor))}−${mixed(delta)}=${mixed(width)}(cm)입니다.`
          : `늘어난 길이는 처음 가로의 ${frac(change)}이므로 처음 가로는 ${mixed(delta)}÷${frac(change)}=${mixed(width)}(cm)입니다.`
      ]);
  }

  fixed("60-perimeter-change", growPerimeter,
    times(9, i => ({ width: F(9 + i), height: F(6 + 2 * i), growthRate: F(1, 2 + i % 4), comparedToNew: false })),
    times(9, i => ({ width: F(11 + 2 * i, 3 + i % 3), height: F(8 + i, 4 + i % 2), growthRate: F(2, 5 + 2 * i), comparedToNew: true })));
})(typeof window !== "undefined" ? window : globalThis);
