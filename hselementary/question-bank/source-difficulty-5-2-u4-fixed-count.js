// 황소 초등 심화 5-2 소수의 곱셈. 분류표의 고정 문항 수를 난이도별로 적용한다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const times = (length, build) => Array.from({ length }, (_, i) => build(i));

  function decimal(value, places = 2, keepZeros = false) {
    const scale = 10 ** places;
    const magnitude = Math.abs(value);
    const whole = Math.floor(magnitude / scale);
    const fraction = String(magnitude % scale).padStart(places, "0");
    const tail = places === 0 ? "" : keepZeros ? fraction : fraction.replace(/0+$/, "");
    return `${value < 0 ? "−" : ""}${whole}${tail ? "." + tail : ""}`;
  }

  function item(prompt, answer, steps, extra = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${extra}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
    };
  }

  function register(suffix, length, build) {
    pools[`5-2-u4-${suffix}`] = {
      easy: times(length, i => build(i, false)),
      hard: times(length, i => build(i, true))
    };
  }

  function mixed(i, hard) {
    const x = hard ? 513 + 17 * i : 260 + 10 * i;
    const y = hard ? 135 + i * 5 : 250;
    const z = hard ? 48 + i * 7 : 400;
    const first = decimal(x * y * z, 6);
    const a = (hard ? 451 : 250) + 19 * i, b = (hard ? 236 : 110) + 7 * i;
    const c = (hard ? 127 : 200) + 11 * i, d = (hard ? 87 : 30) + 3 * i;
    const secondMiddle = hard ? a - b + d : a - b;
    const second = decimal(secondMiddle * c, 4);
    const e = (hard ? 38 : 16) + i, f = (hard ? 19 : 9) + (i % 3);
    const g = (hard ? 162 : 140) + 17 * i;
    const j = (hard ? 21 : 10) + 3 * i;
    const thirdMiddle = (e - f) * 100 + (hard ? -j : j);
    const third = decimal(thirdMiddle * g, 4);
    const k = (hard ? 331 : 180) + 9 * i, m = (hard ? 265 : 310) + 11 * i;
    const n = (hard ? 144 : 230) + 4 * i, s = (hard ? 86 : 50) + 5 * i;
    const fourth = decimal(k * (m - n) * s, 6);
    const expressions = [
      `${decimal(x)}×${decimal(y)}×${decimal(z)}`,
      hard ? `${decimal(c)}×${decimal(a)}−${decimal(b)}×${decimal(c)}+${decimal(d)}×${decimal(c)}`
        : `${decimal(a)}×${decimal(c)}−${decimal(b)}×${decimal(c)}`,
      `(${e}−${f})×${decimal(g)}${hard ? "−" : "+"}${decimal(j)}×${decimal(g)}`,
      `(${decimal(k)}×${decimal(m)}−${decimal(k)}×${decimal(n)})×${decimal(s)}`
    ];
    const firstSteps = hard
      ? `${decimal(x)}×${decimal(y)}=${decimal(x * y, 4)}이므로 이 수와 ${decimal(z)}의 곱은 ${first}입니다.`
      : `${decimal(y)}×${decimal(z)}=10으로 묶어 계산하면 ${decimal(x)}×10=${first}입니다.`;
    return item("다음 네 식의 값을 차례대로 구하세요.", `(${[first, second, third, fourth].join(", ")})`, [
      firstSteps,
      `공통으로 곱해진 수 ${decimal(c)}로 묶으면 ${decimal(secondMiddle)}×${decimal(c)}=${second}입니다.`,
      `괄호 안은 ${e - f}입니다. 두 항을 공통 인수 ${decimal(g)}로 묶으면 ${decimal(thirdMiddle)}×${decimal(g)}=${third}입니다.`,
      `두 곱을 공통 인수 ${decimal(k)}로 묶어 ${decimal(k)}×(${decimal(m)}−${decimal(n)})×${decimal(s)}=${fourth}입니다.`
    ], expressions.map((expression, ix) => `<div>(${ix + 1}) ${expression}</div>`).join(""));
  }
  register("e2-mission-1", 9, mixed);

  function hundredths(i, hard) {
    const a = (hard ? 121 : 125) + i * (hard ? 13 : 5);
    const b = (hard ? 163 : 230) + i * (hard ? 15 : 10);
    const c = hard ? 34 + i % 3 : 20 + 10 * (i % 3);
    const d = hard ? 45 + i % 3 : 40 + 10 * (i % 2);
    const digit = (hard ? 9 - i : i + 1) % 10;
    const lower = a * c, upper = b * d;
    const first = Math.floor(lower / 10) + 1;
    const last = Math.ceil(upper / 10) - 1;
    const start = first + (digit - first % 10 + 10) % 10;
    const end = last - (last % 10 - digit + 10) % 10;
    const count = Math.floor((end - start) / 10) + 1;
    return item(`${decimal(a)}×${decimal(c, 1)}의 값보다 크고 ${decimal(b)}×${decimal(d, 1)}의 값보다 작은 수 중, 소수 둘째 자리까지 나타낼 수 있고 그 자리의 숫자가 ${digit}인 수는 모두 몇 개인가요?`, `${count}개`, [
      `두 곱은 각각 ${decimal(lower, 3)}과 ${decimal(upper, 3)}입니다. 두 끝의 값은 포함하지 않습니다.`,
      `조건에 맞는 첫 수는 ${decimal(start, 2, true)}, 마지막 수는 ${decimal(end, 2, true)}입니다. 소수 둘째 자리 숫자를 그대로 두려면 0.1씩 증가해야 합니다.`,
      `(${decimal(end, 2, true)}−${decimal(start, 2, true)})÷0.1+1=${count}이므로 모두 ${count}개입니다.`
    ]);
  }
  register("e2-mission-2", 9, hundredths);

  function recoverProduct(i, hard) {
    const divisor = hard ? 337 + 63 * i : 140 + 25 * i;
    const quotient = hard ? 237 + 18 * i : 200 + 100 * i;
    const remainder = hard ? 11 + 4 * i : 2500 + 125 * i;
    const restored = divisor * quotient + remainder;
    const answer = decimal(restored * divisor, 6);
    const d = decimal(divisor), q = decimal(quotient, 2, hard), r = decimal(remainder, 4);
    const quotientScale = hard ? "소수 둘째 자리" : "자연수";
    return item(`어떤 수와 ${d}의 곱을 구해야 하는데 잘못하여 처음 수를 ${d}로 나누었습니다. 몫을 ${quotientScale}까지 구했더니 몫은 ${q}, 나머지는 ${r}입니다. 바르게 계산한 값을 구하세요.`, answer, [
      `처음 수는 나누는 수와 몫을 곱한 뒤 나머지를 더하면 구할 수 있습니다.`,
      `${d}×${q}+${r}=${decimal(restored, 4)}이므로 처음 수는 ${decimal(restored, 4)}입니다.`,
      `바르게 계산하면 ${decimal(restored, 4)}×${d}=${answer}입니다.`
    ]);
  }
  register("e2-mission-3", 9, recoverProduct);

  function distanceGap(i, hard) {
    if (!hard) {
      const car = 302 + 7 * i, bus = 280 + 4 * i, laps = 3 + i % 4;
      return item(`승용차는 30분에 ${decimal(car, 1)} km, 버스는 30분에 ${decimal(bus, 1)} km를 일정한 빠르기로 달립니다. 두 차가 동시에 같은 곳에서 같은 방향으로 출발했습니다. ${laps * 30}분 뒤 두 차 사이의 거리는 몇 km인가요?`, `${decimal((car - bus) * laps, 1)}km`, [
        `30분에 두 차가 달리는 거리의 차는 ${decimal(car, 1)}−${decimal(bus, 1)}=${decimal(car - bus, 1)}(km)입니다.`,
        `${laps * 30}분은 30분의 ${laps}배이므로, 두 차 사이의 거리는 ${decimal(car - bus, 1)}×${laps}=${decimal((car - bus) * laps, 1)}(km)입니다.`
      ]);
    }
    const car = 649 + i * 24, bus = 194 + i * 7, elapsed = 117 + i * 12, stopped = 15 + (i % 3) * 6;
    const carMeters = car * elapsed * 5 / 3, busMeters = bus * (elapsed - stopped) * 20 / 3;
    const answer = decimal(Math.abs(carMeters - busMeters), 3);
    return item(`승용차는 1시간에 ${decimal(car, 1)} km, 버스는 15분에 ${decimal(bus, 1)} km를 일정한 빠르기로 달립니다. 두 차가 동시에 같은 곳에서 같은 방향으로 출발했습니다. 출발한 지 ${elapsed}분 뒤까지 버스는 모두 ${stopped}분간 정차했고, 승용차는 쉬지 않고 달렸습니다. 이때 두 차 사이의 거리는 몇 km인가요?`, `${answer}km`, [
      `승용차는 60분당 ${decimal(car, 1)} km를 ${elapsed}분 동안 달렸으므로 ${decimal(car, 1)}×(${elapsed}÷60)=${decimal(carMeters, 3)}(km)를 이동했습니다.`,
      `버스가 달린 시간은 ${elapsed}−${stopped}=${elapsed - stopped}(분)입니다. 이동한 거리는 ${decimal(bus, 1)}×(${elapsed - stopped}÷15)=${decimal(busMeters, 3)}(km)입니다.`,
      `이동한 거리의 차는 ${answer} km입니다.`
    ]);
  }
  register("e2-mission-4", 9, distanceGap);

  function omittedPoint(i, hard) {
    const a = hard ? 5123 + 246 * i : 2100 + 300 * i;
    const b = hard ? 2370 + 520 * i : 1900 + 200 * i;
    const factor = hard ? 1000 : 10;
    const total = a + b, wrong = a * factor - b;
    const aa = decimal(a, 3, hard), bb = decimal(b, 3), ss = decimal(total, 3), ww = decimal(wrong, 3);
    const answer = decimal(a * b, 6);
    const places = hard ? "가는 소수 세 자리 수이고 나는 소수 두 자리 수입니다." : "가와 나는 모두 소수 한 자리 수입니다.";
    return item(`${places} 두 수의 합은 ${ss}입니다. 가에서 나를 빼는 계산에서 가의 소수점만 빠뜨렸더니 계산 결과는 ${ww}입니다. 가와 나의 곱을 구하세요.`, answer, [
      `가의 소수점을 빼면 가의 ${factor}배가 됩니다. 잘못 구한 값은 가의 ${factor}배에서 나를 뺀 값입니다.`,
      `여기에 가와 나의 합을 더하면 나는 없어지고 가의 ${factor + 1}배가 남습니다. ${ww}+${ss}=${decimal(a * (factor + 1), 3)}입니다.`,
      `가는 ${decimal(a * (factor + 1), 3)}÷${factor + 1}=${aa}이고, 나는 ${ss}−${aa}=${bb}입니다.`,
      `두 수의 곱은 ${aa}×${bb}=${answer}입니다.`
    ]);
  }
  register("e2-mission-5", 9, omittedPoint);

  function decimalProductCount(i, hard) {
    const factor = hard ? 12 + 2 * i : 15 + 10 * (i % 4);
    const lo = hard ? 24 + 3 * i : 9 + 5 * i, hi = hard ? 99 + 12 * i : 38 + 9 * i;
    const candidates = [];
    const answers = [];
    for (let n = 1; n * factor < hi * 10; n++) {
      if (n % 10 === 0 || (hard ? n * factor < lo * 10 : n * factor <= lo * 10)) continue;
      candidates.push(n);
      if ((n * factor) % 10 === 0 && (n * factor) % 100 !== 0) answers.push(n);
    }
    const lowerWord = hard ? " 이상이고" : "보다 크고";
    return item(`${decimal(factor, 1)}에 정수가 아닌 소수 한 자리 수 □를 곱했더니 ${decimal(lo, 1)}${lowerWord} ${decimal(hi, 1)}보다 작은 수가 됩니다. 곱도 정수가 아닌 소수 한 자리 수일 때, □에 들어갈 수 있는 수는 모두 몇 개인가요?`, `${answers.length}개`, [
      `범위 조건에 맞는 정수가 아닌 소수 한 자리 수는 ${decimal(candidates[0], 1)}부터 ${decimal(candidates[candidates.length - 1], 1)}까지에서 정수를 제외한 수입니다.`,
      `소수점을 빼고 ${factor}와 □의 10배를 곱하면 실제 곱의 100배입니다. 이 값이 10의 배수이면서 100의 배수가 아닐 때 실제 곱이 정수가 아닌 소수 한 자리 수가 됩니다.`,
      `이에 맞는 □는 ${answers.map(n => decimal(n, 1)).join(", ")}이므로 ${answers.length}개입니다.`
    ]);
  }
  register("e2-mission-6", 9, decimalProductCount);

  function commonFactor(i, hard) {
    const a = (hard ? 1925 : 1250) + i * (hard ? 152 : 125);
    const b = hard ? 1655 + i * 119 : 2750 - i * 125;
    const c = 375 + i * 63;
    const k = 3 + i;
    const removed = 280 + i * 35;
    const middle = a + b - (hard ? removed : 0);
    const answer = decimal(middle * k * c, 4);
    const expression = hard
      ? `${decimal(a)}×${k}×${decimal(c)}+${decimal(c)}×${decimal(b)}×${k}−${k}×${decimal(removed)}×${decimal(c)}`
      : `${decimal(a)}×${k}×${decimal(c)}+${decimal(b)}×${k}×${decimal(c)}`;
    const grouped = `(${decimal(a)}+${decimal(b)}${hard ? "−" + decimal(removed) : ""})×${k}×${decimal(c)}`;
    return item("다음 식의 값을 구하세요.", answer, [
      `공통으로 곱하는 수는 ${k}, ${decimal(c)}입니다. 곱하는 순서를 바꾸어 공통인 두 수를 묶습니다.`,
      `${grouped}=${decimal(middle)}×${k}×${decimal(c)}=${answer}입니다.`
    ], `<div>${expression}</div>`);
  }
  register("t1-3", 4, commonFactor);

  function distribution(i, hard) {
    const unit = (hard ? 19 : 8) + i * 3;
    const x = (hard ? 38 : 16) + i * 11;
    const y = (hard ? 21 : 9) + i * 4;
    const z = 16 + i * 5;
    const combined = hard ? 2 * x + 3 * y - 5 * z : x + 2 * y;
    const answer = decimal(unit * combined);
    const expression = hard
      ? `${decimal(x)}×${2 * unit}+${decimal(y)}×${3 * unit}−${decimal(z)}×${5 * unit}`
      : `${decimal(x)}×${unit}+${decimal(y)}×${2 * unit}`;
    const inside = hard ? `2×${decimal(x)}+3×${decimal(y)}−5×${decimal(z)}` : `${decimal(x)}+2×${decimal(y)}`;
    return item("다음 식의 값을 구하세요.", answer, [
      hard
        ? `수 ${2 * unit}, ${3 * unit}, ${5 * unit}의 크기는 각각 ${unit}의 2배, 3배, 5배입니다.`
        : `${2 * unit}=${unit}×2입니다.`,
      `공통으로 곱하는 수를 묶으면 ${unit}×(${inside})=${unit}×${decimal(combined)}=${answer}입니다.`
    ], `<div>${expression}</div>`);
  }
  register("t2-6", 4, distribution);

  function areaDifference(i, hard) {
    const side = (hard ? 78 : 45) + i * (hard ? 11 : 9);
    const add = (hard ? 35 : 12) + i * (hard ? 5 : 4);
    const cut = hard ? 13 + i * 3 : 0;
    const increased = (side + add) * (side - cut) - side * side;
    const answer = decimal(side, 1);
    const change = hard ? `가로를 ${decimal(add, 1)} cm 늘리고 세로를 ${decimal(cut, 1)} cm 줄여서` : `가로만 ${decimal(add, 1)} cm 늘여`;
    const prompt = `정사각형의 ${change} 직사각형을 만들었습니다. 새 직사각형의 넓이는 처음보다 ${decimal(increased)} cm² 넓습니다. 처음 정사각형의 한 변은 몇 cm인가요?`;
    if (!hard) {
      return item(prompt, `${answer}cm`, [
        `늘어난 부분은 가로가 ${decimal(add, 1)} cm이고 세로가 처음 정사각형의 한 변과 같은 직사각형입니다.`,
        `그러므로 처음 한 변은 ${decimal(increased)}÷${decimal(add, 1)}=${answer}(cm)입니다.`
      ]);
    }
    return item(prompt, `${answer}cm`, [
      `처음 정사각형에서 가로를 늘리면 한 변의 길이에 ${decimal(add, 1)}를 곱한 만큼 넓이가 늘어납니다. 그 상태에서 세로를 ${decimal(cut, 1)} cm 줄이면, 줄어든 부분의 가로는 처음 한 변보다 ${decimal(add, 1)} cm 더 깁니다.`,
      `따라서 실제 늘어난 넓이는 처음 한 변의 길이와 ${decimal(add - cut, 1)}의 곱에서, 모서리 직사각형의 넓이 ${decimal(add, 1)}×${decimal(cut, 1)}=${decimal(add * cut)}(cm²)를 뺀 값입니다.`,
      `처음 한 변은 (${decimal(increased)}+${decimal(add * cut)})÷${decimal(add - cut, 1)}=${answer}(cm)입니다.`
    ]);
  }
  register("t1-8", 4, areaDifference);

  function tunnelTime(i, hard) {
    const train = (hard ? 168 : 120) + i * (hard ? 22 : 20);
    if (!hard) {
      const interval = 112 + i * 16;
      const duration = 2 + i;
      const moved = interval * duration * 10;
      const answer = decimal(moved - train, 3);
      return item(`10분 동안 ${decimal(interval, 1)} km를 달리는 기차가 터널 입구에 진입해 완전히 빠져나오는 데 ${duration}분이 걸렸습니다. 기차의 길이가 ${train} m일 때, 터널의 길이는 몇 km인가요?`, `${answer}km`, [
        `1분에 ${decimal(interval, 1)}÷10=${decimal(interval)}(km)를 가므로 ${duration}분에 ${decimal(moved, 3)} km를 이동합니다.`,
        `완전히 통과할 때까지 이동한 거리는 터널 길이와 기차 길이의 합입니다. ${train} m는 ${decimal(train, 3)} km이므로 터널은 ${decimal(moved, 3)}−${decimal(train, 3)}=${answer}(km)입니다.`
      ]);
    }
    const speed = 18 + 3 * i, firstTime = 42 + 8 * i, secondTime = 69 + 11 * i;
    const firstLength = speed * firstTime - train, secondMoved = speed * secondTime;
    const answer = decimal(secondMoved - train, 3);
    return item(`길이가 ${train} m인 기차가 일정한 빠르기로 두 터널을 지납니다. 길이가 ${firstLength} m인 첫 터널을 완전히 통과하는 데 ${firstTime}초, 둘째 터널을 완전히 통과하는 데 ${secondTime}초가 걸렸습니다. 둘째 터널의 길이는 몇 km인가요?`, `${answer}km`, [
      `첫 터널을 완전히 통과하는 동안 기차 앞부분은 ${firstLength}+${train}=${firstLength + train}(m) 이동합니다.`,
      `기차는 1초에 ${firstLength + train}÷${firstTime}=${speed}(m)를 가므로 둘째 터널을 통과하는 동안 ${speed}×${secondTime}=${secondMoved}(m)를 이동합니다.`,
      `기차 길이를 빼면 둘째 터널은 ${secondMoved}−${train}=${secondMoved - train}(m), 즉 ${answer} km입니다.`
    ]);
  }
  register("t1-9", 4, tunnelTime);
})(typeof window === "undefined" ? globalThis : window);
