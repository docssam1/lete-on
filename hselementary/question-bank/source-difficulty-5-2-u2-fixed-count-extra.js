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

  function grid(values) {
    return `<span class="u2p81-matrix" aria-label="첫째 줄 ${values.slice(0, 2).map(v => v ? text(v, true) : "빈칸").join(", ")}. 둘째 줄 ${values.slice(2).map(v => text(v, true)).join(", ")}">${values.map(v => `<span>${v ? mixed(v) : "□"}</span>`).join("")}</span>`;
  }

  function matrix({ first, second }) {
    const val = ([a, b, c, d]) => sub(mul(a, d), mul(b, c));
    const [a, x, c, d] = first;
    const secondValue = second ? val(second) : F(0);
    const total = add(val(first), secondValue);
    const crossed = sub(mul(a, d), sub(total, secondValue));
    const notation = '<span class="u2p81-matrix"><span>㉮</span><span>㉯</span><span>㉰</span><span>㉱</span></span>';
    return {
      prompt: `<div data-four-up-balanced><p>${notation}=㉮×㉱−㉯×㉰로 약속할 때, □에 알맞은 기약분수를 구하세요.</p><p class="u2p81-expression">${grid([a, null, c, d])}${second ? ` + ${grid(second)}` : ""} = ${mixed(total)}</p></div>`,
      answer: text(x, true),
      solution: `<ol><li>□가 있는 표의 계산은 ${mixed(a)}×${mixed(d)}−□×${mixed(c)}=${mixed(mul(a, d))}−□×${mixed(c)}입니다.</li>${second ? `<li>다른 표의 계산은 ${mixed(second[0])}×${mixed(second[3])}−${mixed(second[1])}×${mixed(second[2])}=${mixed(secondValue)}이므로 □가 있는 표의 값은 ${mixed(total)}−${mixed(secondValue)}=${mixed(sub(total, secondValue))}입니다.</li>` : ""}<li>□×${mixed(c)}=${mixed(crossed)}이므로 □=${mixed(crossed)}÷${mixed(c)}=${mixed(x)}입니다.</li></ol>`
    };
  }

  fixed("50-matrix", matrix,
    times(9, i => ({ first: [F(3 + i), F(1, 3 + i), F(2 + i % 3), F(1, 2)], second: null })),
    times(9, i => ({
      first: [F(11 + i, 3), F(2 + i, 13 + i), F(7 + i, 6), F(8 + i, 5)],
      second: [F(2, 3), F(1, 4 + i), F(3, 2), F(22 + i, 4)]
    })));

  function transport({ total, busPart, taxiRate, subwayBus, subwayTaxi }) {
    const taxiPart = mul(sub(ONE, busPart), taxiRate);
    const subwayPart = add(mul(busPart, subwayBus), mul(taxiPart, subwayTaxi));
    const leftPart = sub(ONE, add(add(busPart, taxiPart), subwayPart));
    const left = mul(F(total), leftPart);
    const taxiCondition = subwayTaxi[1] === 1 ? "택시로 간 거리 전체" : `택시로 간 거리의 ${frac(subwayTaxi)}에 해당하는 거리`;
    return item(
      `집에서 도서관으로 가는 거리의 ${frac(busPart)}만큼은 버스로 갔습니다. 다음에는 남은 거리의 ${frac(taxiRate)}만큼 택시를 탔습니다. 버스로 간 거리의 ${frac(subwayBus)}에 해당하는 거리와 ${taxiCondition}를 합한 만큼 지하철로 이동하고도 ${mixed(left)} km가 남았습니다. 집에서 도서관까지의 전체 거리는 몇 km인가요?`,
      `${total}km`, [
        `택시로 간 거리는 전체 거리의 (1−${frac(busPart)})×${frac(taxiRate)}=${frac(taxiPart)}입니다.`,
        `지하철로 간 거리는 전체 거리의 ${frac(busPart)}×${frac(subwayBus)}+${frac(taxiPart)}×${frac(subwayTaxi)}=${frac(subwayPart)}입니다.`,
        `남은 거리가 전체에서 차지하는 부분은 1−(${frac(busPart)}+${frac(taxiPart)}+${frac(subwayPart)})=${frac(leftPart)}입니다.`,
        `따라서 전체 거리는 ${mixed(left)}÷${frac(leftPart)}=${total}(km)입니다.`
      ]);
  }

  fixed("51-transport", transport,
    times(9, i => {
      const bus = 5 + i % 3, taxi = 3 + Math.floor(i / 3);
      return { total: 2 * bus * taxi, busPart: F(1, bus), taxiRate: F(1, taxi), subwayBus: F(1, 2), subwayTaxi: ONE };
    }),
    times(9, i => ({
      total: 30 + 8 * i, busPart: F(2, 7 + i % 3), taxiRate: F(2, 5 + i % 2),
      subwayBus: F(3, 5 + Math.floor(i / 3)), subwayTaxi: F(2, 3)
    })));

  function marbles({ total, shares, offsets }) {
    const unit = shares.reduce(add, F(0));
    const shifts = offsets.reduce((sum, n) => sum + n, 0);
    const have = shares.map((share, i) => add(mul(F(total), share), F(offsets[i]))[0]);
    const left = total - have.reduce((sum, n) => sum + n, 0);
    const role = ["첫째 학생", "둘째 학생", "셋째 학생"];
    const conditions = shares.map((share, i) => `${role[i]}은 전체의 ${frac(share)}보다 ${Math.abs(offsets[i])}개 ${offsets[i] > 0 ? "더" : "적게"} 가졌습니다.`).join(" ");
    const operations = offsets.map((n, i) => i ? ` ${n > 0 ? "+" : "−"} ${Math.abs(n)}` : (n < 0 ? "−" : "") + Math.abs(n)).join("");
    const leftoverIfNoShifts = left + shifts;
    return item(
      `학생 세 명이 구슬을 나누어 갖고 나니 ${left}개가 남았습니다. ${conditions} 첫째 학생이 가진 구슬은 몇 개인가요?`,
      `${have[0]}개`, [
        `구슬을 더하거나 빼기 전의 세 몫을 합하면 전체의 ${shares.map(frac).join("+")}=${frac(unit)}입니다.`,
        `세 몫에서 더하거나 뺀 수의 합은 ${operations}=${shifts}입니다. 조정 전 남는 개수는 ${left}${shifts < 0 ? "−" : "+"}${Math.abs(shifts)}=${leftoverIfNoShifts}(개)입니다.`,
        `전체에서 남는 분수는 1−${frac(unit)}=${frac(sub(ONE, unit))}이므로 전체 구슬은 ${leftoverIfNoShifts}÷${frac(sub(ONE, unit))}=${total}(개)입니다.`,
        `첫째 학생의 구슬은 ${total}×${frac(shares[0])}${offsets[0] < 0 ? "−" : "+"}${Math.abs(offsets[0])}=${have[0]}(개)입니다.`
      ]);
  }

  fixed("56-marbles", marbles,
    times(9, i => ({
      total: 24 + 12 * i, shares: [F(1, 3), F(1, 4), F(1, 6)], offsets: [1 + i % 4, 3 + i, -1 - i % 3]
    })),
    times(9, i => ({
      total: 200 + i * 20, shares: [F(2, 5), F(1, 4), F(3, 10)], offsets: [-2 - i, 12 + 2 * i, -6 - i % 3]
    })));

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  function unitFraction({ first, second }) {
    const [a, b] = [first[0], second[0]];
    const smallest = a * b / gcd(a, b);
    return item(
      `두 수 ${mixed(first)}, ${mixed(second)}에 각각 같은 단위분수를 곱했습니다. 각각의 곱을 기약분수로 나타냈더니 두 결과 모두 단위분수였습니다. 처음에 곱한 단위분수 중 가장 큰 것을 구하세요.`,
      `1/${smallest}`, [
        `${mixed(first)}=${frac(first)}, ${mixed(second)}=${frac(second)}입니다. 분자가 1인 기약분수를 만들려면 곱한 단위분수의 분모가 각 분수의 분자로 나누어떨어져야 합니다.`,
        `따라서 그 분모는 ${a}와 ${b}의 공배수입니다. 단위분수에서 분모가 작을수록 크므로 최소공배수 ${smallest}를 분모로 합니다.`,
        `확인하면 두 곱은 각각 ${frac(mul(first, F(1, smallest)))}, ${frac(mul(second, F(1, smallest)))}이므로 답은 ${frac(F(1, smallest))}입니다.`
      ]);
  }

  fixed("61-unit-fraction", unitFraction,
    times(9, i => ({ first: F(2 + i, 2 * i + 5), second: F(1, 7 + i) })),
    [[6, 8], [6, 9], [8, 12], [10, 15], [12, 18], [14, 21], [15, 25], [16, 24], [18, 27]]
      .map(([a, b], i) => ({ first: F(a, a % 5 === 0 ? 7 : 5), second: F(b, i % 2 ? 11 : 13) })));
})(typeof window !== "undefined" ? window : globalThis);
