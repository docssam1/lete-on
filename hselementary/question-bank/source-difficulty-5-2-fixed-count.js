// Variation pools retain the one-, four- and nine-item counts of the corresponding base pools.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const fmt = n => n.toLocaleString("ko-KR");
  const list = (length, build) => Array.from({ length }, (_, i) => build(i));
  const sum = values => values.reduce((a, b) => a + b, 0);
  const floor = (value, place) => Math.floor(value / place) * place;
  const round = (value, place) => floor(value + place / 2, place);
  const item = (text, answer, steps, figure = "") => ({
    prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
    answer, solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });

  function add(id, build, easy, hard) {
    pools[`5-2-u1-${id}`] = { easy: easy.map(build), hard: hard.map(build) };
  }

  function coinRange({ bills, retained, lower, upper }) {
    const base = bills * 1000;
    const minimum = base + retained + lower;
    const maximum = base + retained + upper;
    const kept = retained ? `먼저 ${fmt(retained)}원을 따로 두고 나머지를` : "동전을 모두 모아";
    const remainder = retained
      ? ` 바꾸고 남은 동전은 ${fmt(lower)}원 이상 ${fmt(upper)}원 이하였습니다.`
      : " 바꾸고 남은 동전은 없을 수도 있습니다.";
    return item(`10원, 50원, 100원, 500원짜리 동전이 있습니다. ${kept} 1,000원짜리 지폐로 가능한 한 많이 바꾸었더니 ${bills}장이 되었습니다.${remainder} 처음 동전의 금액 범위를 이상과 이하를 사용하여 나타내세요.`,
      `${fmt(minimum)}원 이상 ${fmt(maximum)}원 이하`, [
        `바꾼 지폐의 금액은 1,000×${bills}=${fmt(base)}(원)입니다.`,
        retained ? `남은 동전 ${fmt(lower)}원 이상 ${fmt(upper)}원 이하와 따로 둔 ${fmt(retained)}원을 모두 더합니다.`
          : "1,000원을 더 바꿀 수 없으므로 남은 동전은 0원 이상 1,000원 미만입니다. 모든 동전의 단위가 10원이므로 남은 동전은 많아도 990원입니다.",
        `처음 금액은 ${fmt(minimum)}원 이상 ${fmt(maximum)}원 이하입니다.`
      ]);
  }
  add("practice-13-clarified-similar", coinRange,
    list(9, i => ({ bills: 5 + 2 * i, retained: 0, lower: 0, upper: 990 })),
    list(9, i => ({ bills: 29 + 3 * i, retained: 150 + 20 * i, lower: 60 + 30 * i, upper: 550 + 40 * i })));

  function decimalRangeCount({ a, b, hard }) {
    const dec = n => (n / 100).toFixed(2);
    const first = a + (hard ? 1 : 0);
    const last = b - 1;
    const acceptable = list(last - first + 1, i => first + i)
      .filter(n => !hard || n % 10 === Math.floor(n / 100) % 10);
    const ask = hard ? "일의 자리 숫자와 소수 둘째 자리 숫자가 같은 수는 모두 몇 개인가요?" : "조건에 맞는 수는 모두 몇 개인가요?";
    const places = [...new Set(acceptable.map(n => Math.floor(n / 100)))];
    return item(`${dec(a)} ${hard ? "초과" : "이상"} ${dec(b)} 미만인 수를 소수 둘째 자리까지 씁니다. ${ask} (소수 둘째 자리 숫자가 0인 수도 포함합니다.)`,
      `${fmt(acceptable.length)}개`, [
        `0.01씩 차례로 쓰면 처음 수는 ${dec(first)}, 마지막 수는 ${dec(last)}입니다.`,
        hard ? `정수 부분이 정해지면 소수 둘째 자리 숫자는 하나로 정해집니다. 가능한 수를 정수 부분 ${places.map(fmt).join(", ")}별로 세면 차례로 ${places.map(base => acceptable.filter(n => Math.floor(n / 100) === base).length).join(", ")}개입니다.`
          : `100을 곱하면 ${first}부터 ${last}까지의 자연수와 하나씩 대응합니다.`,
        hard ? `모두 더하면 ${acceptable.length}개입니다.` : `${last}−${first}+1=${acceptable.length}(개)입니다.`
      ]);
  }
  add("practice-11-clarified-similar", decimalRangeCount,
    list(9, i => ({ a: 103 + 11 * i, b: 148 + 17 * i })),
    list(9, i => ({ a: 116 + 21 * i, b: 327 + 52 * i, hard: true })));

  function busRange({ seats, buses, alternative }) {
    const lower = (buses - 1) * seats + 1;
    const upper = buses * seats;
    const extra = alternative ? ` 같은 회원들이 ${alternative.seats}인승 버스만 이용하면 적어도 ${alternative.buses}대가 필요합니다.` : "";
    const otherLower = alternative ? (alternative.buses - 1) * alternative.seats + 1 : lower;
    const otherUpper = alternative ? alternative.buses * alternative.seats : upper;
    const low = Math.max(lower, otherLower), high = Math.min(upper, otherUpper);
    return item(`회원 모두가 타려면 ${seats}인승 버스가 적어도 ${buses}대 필요합니다.${extra} 회원 수의 범위를 초과와 미만을 사용하여 나타내세요.`,
      `${fmt(low - 1)}명 초과 ${fmt(high + 1)}명 미만`, [
        `${seats}인승 버스 ${buses - 1}대는 ${fmt(lower - 1)}명까지 탈 수 있고 ${buses}대는 ${fmt(upper)}명까지 탈 수 있습니다. 따라서 ${fmt(lower)}명부터 ${fmt(upper)}명까지입니다.`,
        ...(alternative ? [`${alternative.seats}인승 버스에서도 같은 방법으로 세면 ${fmt(otherLower)}명부터 ${fmt(otherUpper)}명까지입니다. 두 범위에 모두 드는 수를 고릅니다.`] : []),
        `${fmt(low)}명부터 ${fmt(high)}명까지이므로 ${fmt(low - 1)}명 초과 ${fmt(high + 1)}명 미만입니다.`
      ]);
  }
  add("practice-8-bus-range-similar", busRange,
    list(9, i => ({ seats: 18 + 2 * i, buses: 3 + i % 3 })),
    [[4, 26, 3], [4, 28, 3], [5, 39, 3], [5, 42, 3], [6, 41, 4],
      [6, 44, 4], [7, 44, 5], [7, 47, 5], [8, 57, 5]]
      .map(([buses, secondSeats, secondBuses], i) => ({
        seats: 22 + 2 * i, buses, alternative: { seats: secondSeats, buses: secondBuses }
      })));

  function estimatedRange({ tensFloor, rounded, shift }) {
    const place = shift ? 100 : 10;
    const floorLower = tensFloor, floorUpper = tensFloor + place - 1;
    const roundLower = rounded - 5, roundUpper = rounded + 4;
    const lo = Math.max(floorLower, roundLower) - shift, hi = Math.min(floorUpper, roundUpper) - shift;
    const text = shift ? `구슬을 처음에 몇 개 가지고 있었습니다. ${shift}개를 더 넣은 뒤의 개수를` : "상자에 들어 있는 구슬 수를";
    return item(`${text} 버림하여 ${shift ? "백" : "십"}의 자리까지 나타내면 ${fmt(tensFloor)}개, 반올림하여 십의 자리까지 나타내면 ${fmt(rounded)}개입니다. 처음 구슬 수의 범위를 이상과 이하를 사용하여 나타내세요.`,
      `${fmt(lo)}개 이상 ${fmt(hi)}개 이하`, [
        `버림 조건을 만족하는 수는 ${fmt(floorLower)}개부터 ${fmt(floorUpper)}개까지입니다.`,
        `반올림 조건을 만족하는 수는 ${fmt(roundLower)}개부터 ${fmt(roundUpper)}개까지입니다.`,
        `두 조건을 모두 만족하는 수는 ${fmt(lo + shift)}개부터 ${fmt(hi + shift)}개까지입니다.${shift ? ` 각각에서 넣은 ${shift}개를 빼면 ${fmt(lo)}개 이상 ${fmt(hi)}개 이하입니다.` : ""}`
      ]);
  }
  add("t2-2", estimatedRange,
    list(9, i => ({ tensFloor: 110 + 10 * i, rounded: 110 + 10 * i, shift: 0 })),
    list(9, i => ({ tensFloor: 200 + 100 * i, rounded: 200 + 100 * i + (i % 2 ? 100 : 0), shift: 17 + 3 * i })));

  function packingTime({ apples, count, time, faster, first }) {
    const boxes = Math.floor(apples / count);
    const remaining = apples - boxes * count;
    const minutes = faster ? first * faster + (boxes - first) * time : boxes * time;
    const work = faster
      ? ` 처음 ${first}상자는 한 상자에 ${faster}분씩, 그 뒤의 상자는 한 상자에 ${time}분씩 걸립니다.`
      : ` 한 상자를 포장하는 데 ${time}분이 걸립니다.`;
    return item(`사과 ${fmt(apples)}개를 한 상자에 ${count}개씩 넣어 포장합니다. 가득 찬 상자만 포장합니다.${work} 모두 포장하는 데 몇 분이 걸리나요?`,
      `${fmt(minutes)}분`, [
        `${fmt(apples)}÷${count}의 몫은 ${boxes}, 나머지는 ${remaining}입니다. 가득 찬 상자는 ${boxes}개입니다.`,
        faster ? `처음 ${first}개에는 ${first}×${faster}=${first * faster}(분), 그 뒤 ${boxes - first}개에는 ${boxes - first}×${time}=${(boxes - first) * time}(분)이 걸립니다. 합하면 ${fmt(minutes)}분입니다.`
          : `${boxes}×${time}=${fmt(minutes)}(분)이 걸립니다.`
      ]);
  }
  add("practice-37-packing-time-similar", packingTime,
    list(9, i => ({ apples: 153 + 31 * i, count: 11 + i, time: 3 + i % 4 })),
    list(9, i => ({ apples: 712 + 77 * i, count: 17 + i, time: 5 + i % 4, faster: 2 + i % 3, first: 6 + 2 * i })));

  function ricePacking({ weight, capacity, price, discount }) {
    const full = Math.floor(weight / capacity);
    const remaining = weight % capacity;
    const total = full * price + (remaining ? price - discount : 0);
    const bills = Math.floor(total / 10000);
    const partial = discount ? `가득 찬 포대는 한 포대에 ${fmt(price)}원, 채우지 못한 마지막 포대는 그보다 ${fmt(discount)}원 싸게 팝니다.`
      : `가득 찬 포대와 채우지 못한 포대를 모두 한 포대에 ${fmt(price)}원씩 팝니다.`;
    return item(`쌀 ${fmt(weight)}kg을 한 포대에 ${capacity}kg씩 담고, 남은 쌀은 마지막 포대에 담습니다. ${partial} 받은 돈을 만 원짜리 지폐로 가능한 한 많이 바꾸면 몇 장인가요?`,
      `${fmt(bills)}장`, [
        `가득 찬 포대는 ${full}개이고 ${remaining}kg은 마지막 포대 하나에 더 담습니다.`,
        `가득 찬 포대의 값은 ${full}×${fmt(price)}=${fmt(full * price)}(원)입니다. 마지막 포대의 값 ${fmt(price - discount)}원을 더하면 ${fmt(total)}원입니다.`,
        `만 원짜리 지폐 ${fmt(bills)}장의 값은 ${fmt(bills * 10000)}원이고, 남은 ${fmt(total - bills * 10000)}원으로는 한 장을 더 바꿀 수 없습니다.`
      ]);
  }
  add("practice-32-clarified-similar", ricePacking,
    list(9, i => ({ weight: (4 + i) * (12 + i) + 2, capacity: 12 + i, price: 18000 + 1600 * i, discount: 0 })),
    list(9, i => ({ weight: (8 + i) * (24 + i) + 3 + i, capacity: 24 + i, price: 52700 + 1600 * i, discount: 6800 + 1100 * i })));

  function ticketTable({ values, missing, prefix, suffix, up, cap }) {
    const known = values.map(value => round(value, 1000));
    const empty = prefix * 1000 + suffix;
    const unknownRounded = prefix * 1000 + (up ? 1000 : 0);
    const total = sum(known) + unknownRounded;
    const constrained = cap !== null;
    const maxRaw = constrained ? sum(values) + empty + 100 * cap : 0;
    const digits = list(10, i => i).filter(i => round(empty + 100 * i, 1000) === unknownRounded && (!constrained || i <= cap));
    const amounts = values.map(fmt);
    amounts.splice(missing, 0, `${prefix}□${suffix.toString().padStart(2, "0")}`);
    const months = list(amounts.length, i => `${i + 4}월`);
    const row = (head, cells) => `<tr><th scope="row">${head}</th>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;
    const table = `<table class="difficulty-u1-admission-table" aria-label="월별 입장객 수">${row("달", months)}${row("입장객 수(명)", amounts)}</table>`;
    const cond = constrained ? ` 반올림하기 전 실제 입장객 수를 모두 더하면 ${fmt(maxRaw)}명 이하입니다.` : "";
    return item(`표는 달마다 입장한 사람 수입니다. 각 달의 수를 반올림하여 천의 자리까지 나타낸 다음 더했더니 ${fmt(total)}명이 되었습니다.${cond} □에 들어갈 수 있는 숫자를 모두 구하세요.`,
      digits.join(", "), [
        `수가 주어진 달의 입장객 수를 반올림하면 각각 ${known.map(fmt).join(", ")}명입니다.`,
        `이를 전체에서 빼면 □가 있는 달의 반올림한 수는 ${fmt(total)}−${fmt(sum(known))}=${fmt(unknownRounded)}(명)입니다. 따라서 □는 ${up ? "5부터 9" : "0부터 4"}까지입니다.`,
        ...(constrained ? [`실제 입장객 수 조건으로 보면 □가 있는 달은 ${fmt(maxRaw)}−${fmt(sum(values))}=${fmt(maxRaw - sum(values))}(명) 이하이므로 □는 ${cap} 이하입니다.`] : []),
        `조건을 모두 만족하는 숫자는 ${digits.join(", ")}입니다.`
      ], table);
  }
  add("practice-55-table-similar", ticketTable,
    list(9, i => ({ values: [3765 + 591 * i], missing: i % 2, prefix: 5 + i, suffix: 26 + 4 * i, up: i % 2 === 0, cap: null })),
    list(9, i => ({ values: [17246 + 637 * i, 23138 + 839 * i, 19332 + 353 * i], missing: i % 4,
      prefix: 21 + i, suffix: 16 + 6 * i, up: i % 2 === 0, cap: i % 2 ? i % 4 : 5 + i % 4 })));

  function fruitSale({ boxes, boxSize, bundles, bundleSize, boxPrice, packPrice, early, deal }) {
    const fruit = boxes * boxSize + bundles * bundleSize;
    const sale = boxes * boxPrice + (early || 0) * (deal || 0) + (bundles - (early || 0)) * packPrice;
    const price = early ? `상자는 한 상자에 ${fmt(boxPrice)}원입니다. 작은 묶음은 처음 ${early}묶음을 한 묶음에 ${fmt(deal)}원, 그 뒤에는 한 묶음에 ${fmt(packPrice)}원씩 팔았습니다.`
      : `상자는 한 상자에 ${fmt(boxPrice)}원, 작은 묶음은 한 묶음에 ${fmt(packPrice)}원입니다.`;
    return item(`사과 ${fmt(fruit)}개를 ${boxSize}개들이 상자에 가능한 한 많이 담았습니다. 남은 사과는 ${bundleSize}개씩 묶고, 상자와 묶음을 모두 팔았습니다. ${price} 사과를 판 돈은 모두 얼마인가요?`,
      `${fmt(sale)}원`, [
        `${fmt(fruit)}÷${boxSize}의 몫은 ${boxes}, 나머지는 ${bundles * bundleSize}입니다. 상자 ${boxes}개와 작은 묶음 ${bundles * bundleSize}÷${bundleSize}=${bundles}(개)를 팝니다.`,
        early ? `작은 묶음의 판매액은 ${early}×${fmt(deal)}+${bundles - early}×${fmt(packPrice)}=${fmt(sale - boxes * boxPrice)}(원)입니다.`
          : `작은 묶음의 판매액은 ${bundles}×${fmt(packPrice)}=${fmt(sale - boxes * boxPrice)}(원)입니다.`,
        `상자 판매액 ${fmt(boxes * boxPrice)}원과 작은 묶음 판매액을 더하면 ${fmt(sale)}원입니다.`
      ]);
  }
  add("e3-example-3-synthetic", fruitSale,
    list(4, i => ({ boxes: 12 + 5 * i, boxSize: 20 + 4 * i, bundles: 2 + i % 2, bundleSize: 4,
      boxPrice: 16000 + 2000 * i, packPrice: 3000 + 200 * i })),
    list(4, i => ({ boxes: 38 + 7 * i, boxSize: 36 + 8 * i, bundles: 5 + i, bundleSize: 4,
      boxPrice: 27400 + 1600 * i, packPrice: 5100 + 600 * i, early: 2 + i, deal: 4700 + 500 * i })));

  function taxiFare({ start, base, distance, step, fare, hardRate, softSteps, short }) {
    const segments = Math.ceil((distance - start) / step);
    const cheaper = Math.min(segments, softSteps || segments);
    const rest = segments - cheaper;
    const value = base + cheaper * fare + rest * (hardRate || fare);
    const baseText = short
      ? `이 택시의 요금은 ${fmt(start)}m 미만까지 ${fmt(short)}원이고, 정확히 ${fmt(start)}m를 갔을 때 ${fmt(base)}원입니다.`
      : `택시의 기본거리는 ${fmt(start)}m이고 기본요금은 ${fmt(base)}원입니다.`;
    const after = hardRate
      ? `기본거리 다음 ${fmt(softSteps * step)}m까지는 ${step}m마다 ${fare}원, 그 거리를 또 넘으면 ${step}m마다 ${hardRate}원이 붙습니다.`
      : `기본거리를 넘으면 ${step}m마다 ${fare}원이 붙습니다.`;
    return item(`${baseText} ${after} 한 구간을 채우지 못해도 한 구간 요금을 냅니다. ${fmt(distance)}m를 갔을 때 요금은 얼마인가요?`,
      `${fmt(value)}원`, [
        `기본거리를 뺀 거리는 ${fmt(distance)}−${fmt(start)}=${fmt(distance - start)}(m)입니다.`,
        `${step}m씩 묶으면 ${Math.floor((distance - start) / step)}구간과 ${(distance - start) % step}m입니다. 마지막에 남는 거리도 요금을 내므로 ${segments}구간의 요금을 계산합니다.`,
        hardRate ? `추가 요금은 ${cheaper}×${fare}+${rest}×${hardRate}=${fmt(value - base)}(원)입니다. ${fmt(base)}원을 더하면 ${fmt(value)}원입니다.`
          : `${fmt(base)}+${segments}×${fare}=${fmt(value)}(원)입니다.`
      ]);
  }

  function taxiCases(linked, hard) {
    return list(4, i => {
      const start = (linked ? 900 : 1300) + i * 100;
      const step = linked ? 100 : 150;
      const softSteps = hard ? 4 + i : 0;
      return {
        start, base: (linked ? 3500 : 3800) + i * 200, step,
        distance: start + (hard ? softSteps + 7 + i : 3 + i) * step + 15 + 11 * i,
        fare: (linked ? 130 : 170) + 20 * i,
        hardRate: hard ? (linked ? 210 : 270) + i * 20 : 0,
        softSteps, short: linked ? 2600 + i * 110 : 0
      };
    });
  }
  add("t3-3", taxiFare, taxiCases(true, false), taxiCases(true, true));
  add("e3-example-4-synthetic", taxiFare, taxiCases(false, false), taxiCases(false, true));

  function roundingPlaceCount({ target, choices, bounds }) {
    const names = { 10: "십", 100: "백", 1000: "천", 10000: "만" };
    const possible = choices.filter(place => target % place === 0)
      .map(place => {
        const lo = Math.max(bounds?.[0] || 1, target - place / 2);
        const hi = Math.min(bounds?.[1] || Infinity, target + place / 2 - 1);
        return { place, lo, hi, count: Math.max(0, hi - lo + 1) };
      }).filter(range => range.count > 0);
    const counts = possible.map(range => range.count);
    const min = Math.min(...counts), max = Math.max(...counts);
    const placeText = bounds ? "십의 자리 이상, 만의 자리 이하에서 한 자리" : `${names[choices[0]]}의 자리 또는 ${names[choices[1]]}의 자리`;
    const boundText = bounds ? ` 자연수는 ${fmt(bounds[0])} 이상 ${fmt(bounds[1])} 이하입니다.` : "";
    return item(`어떤 자연수를 반올림하여 ${placeText}까지 나타내면 ${fmt(target)}이 됩니다.${boundText} 반올림한 자리에 따라 가능한 자연수의 개수가 달라질 때, 가능한 자연수가 가장 적을 때의 개수를 ㄱ, 가장 많을 때의 개수를 ㄴ으로 놓고 각각 구하세요.`,
      `ㄱ=${fmt(min)}개, ㄴ=${fmt(max)}개`, [
        ...(bounds ? ["반올림한 자리보다 아래는 0이 되어야 합니다. 주어진 수가 그 자리의 단위로 나누어떨어지는 경우만 확인합니다."] : []),
        ...possible.map(({ place, lo, hi, count }) => `${names[place]}의 자리까지 반올림하고 주어진 범위를 적용하면 ${fmt(lo)}부터 ${fmt(hi)}까지 ${fmt(count)}개입니다.`),
        `따라서 가장 적을 때는 ${fmt(min)}개, 가장 많을 때는 ${fmt(max)}개입니다.`
      ]);
  }
  add("e4-mission-6-rounded-place-synthetic", roundingPlaceCount,
    [{ target: 1800, choices: [10, 100] }, { target: 3000, choices: [100, 1000] },
      { target: 20000, choices: [1000, 10000] }, { target: 4600, choices: [10, 100] }],
    list(4, i => {
      const target = [5200, 8000, 20000, 17500][i];
      return { target, choices: [10, 100, 1000, 10000], bounds: [target - (31 + 42 * i), target + (8 + 19 * i)] };
    }));
  const mills = n => (n / 1000).toFixed(3);
  function roundingDigits({ whole, rounded, total, last, added }) {
    const values = list(9, i => i + 1);
    const found = values.flatMap(a => values.flatMap(b => values
      .filter(c => a > b && b > c && (last === null || c === last) && a + b + c === total &&
        round(100 * a + 10 * b + c + added, 100) === rounded * 100).map(c => [a, b, c])));
    if (found.length !== 1) throw new Error("The rounding puzzle must have a unique answer");
    const [a, b, c] = found[0];
    const shown = (whole + rounded / 10).toFixed(1);
    const begin = whole * 1000 + rounded * 100 - 50 - added;
    const end = begin + 99;
    const digitText = last === null ? `${whole}.㉠㉡㉢` : `${whole}.㉠㉡${last}`;
    const after = added ? `에 ${mills(added)}을 더한 수를` : "을";
    const constraint = last === null ? "㉠＞㉡＞㉢이며" : `㉠＞㉡＞${last}이며`;
    const sumText = last === null ? "㉠+㉡+㉢" : `㉠+㉡+${last}`;
    const trialAs = list(9, i => i + 1).filter(d => begin <= whole * 1000 + d * 100 + 99 && end >= whole * 1000 + d * 100);
    return item(`소수 세 자리 수 ${digitText}${after} 반올림하여 소수 첫째 자리까지 나타내면 ${shown}입니다. 기호로 표시한 자리는 1부터 9까지의 숫자입니다. ${constraint} ${sumText}=${total}일 때, ㉡을 구하세요.`,
      String(b), [
        `${shown}으로 반올림되는 소수 세 자리 수는 ${mills(begin + added)} 이상 ${mills(end + added)} 이하입니다.`,
        added ? `각 끝에서 ${mills(added)}을 빼면 처음 수는 ${mills(begin)} 이상 ${mills(end)} 이하입니다.`
          : `따라서 ㉠으로 확인할 숫자는 ${trialAs.join(", ")}입니다.`,
        `처음 수가 이 범위에 들도록 ㉠을 ${trialAs.join(", ")}으로 놓고, 나머지 숫자의 합이 ${total}에서 ㉠을 뺀 값이 되도록 찾습니다.`,
        `자리 순서와 범위를 모두 만족하는 수는 ${mills(whole * 1000 + 100 * a + 10 * b + c)}이므로 ㉡은 ${b}입니다.`
      ]);
  }
  add("e2-example-2-4-synthetic", roundingDigits,
    [[3, 6, 1], [4, 8, 1], [5, 10, 1], [7, 15, 4], [8, 14, 1], [9, 16, 1], [10, 18, 1], [10, 24, 7], [10, 23, 6]]
      .map(([rounded, total, last], i) => ({ whole: i + 1, rounded, total, last, added: 0 })),
    [[11, 9, 12], [17, 5, 10], [24, 6, 12], [28, 7, 15], [35, 8, 17], [46, 9, 20], [55, 10, 13], [68, 11, 19], [73, 11, 18]]
      .map(([added, rounded, total], i) => ({ whole: 9 - i, rounded, total, last: null, added })));

  function dimension(a, b, bend, value) {
    const [x, y] = [(a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1]];
    const point = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t).join(",");
    const middle = [x, y];
    const half = Math.hypot(...b.map((v, i) => v - a[i])) / 2;
    const gap = Math.min(.85, (value.length * 2.25 + 3) / half);
    return `<path fill="none" stroke="#333" stroke-width=".85" stroke-dasharray="3 2" d="M${a}Q${point(a, middle, .7)} ${point(middle, a, gap)} M${point(middle, b, gap)}Q${point(b, middle, .7)} ${b}"/>`
      + `<text x="${x}" y="${y}" fill="#222" text-anchor="middle" dominant-baseline="central" font-size="9.5">${value}</text>`;
  }

  function stairPerimeter({ height, widths, split }) {
    const width = sum(widths);
    const mm = 2 * (height + width);
    const cm = Math.floor((mm + 5) / 10);
    const start = 55;
    const ends = widths.reduce((pts, value) => [...pts, pts.at(-1) + 157 * value / width], [start]);
    const levels = [30, 58, 88], bottom = 124;
    const trace = `M${start},${levels[0]} H${ends[1]} V${levels[1]} H${ends[2]} V${levels[2]} H${ends[3]} V${bottom} H${start}Z`;
    const heightLabel = dimension([start - 2, levels[0]], [start - 2, bottom], [-21, 0], `${height} mm`);
    const widthLabels = split
      ? widths.map((v, i) => dimension([ends[i] + 1, levels[i] - 2], [ends[i + 1] - 1, levels[i] - 2], [0, -12],
        i === 1 ? `${(v / 10).toFixed(1)} cm` : `${v} mm`)).join("")
      : dimension([start, bottom + 3], [ends[3], bottom + 3], [0, 15], `${width} mm`);
    const description = split
      ? `세로 ${height} mm, 위쪽 가로 변 세 개가 차례로 ${widths[0]} mm, ${(widths[1] / 10).toFixed(1)} cm, ${widths[2]} mm인 계단 모양 도형`
      : `세로 ${height} mm, 가로 ${width} mm인 계단 모양 도형`;
    const figure = `<svg viewBox="0 0 227 152" role="img" aria-label="${description}" style="display:block;width:100%;max-width:255px;height:auto;margin:5px auto"><path d="${trace}" stroke="#222" stroke-width="1.15" fill="none"/>${heightLabel}${widthLabels}</svg>`;
    return item("계단 모양 도형의 둘레는 몇 cm인가요? cm로 나타낸 뒤 반올림하여 자연수로 쓰세요.",
      `${cm}cm`, [
        ...(split ? [`위쪽 가로 변을 합하면 ${widths[0]}+${widths[1]}+${widths[2]}=${width}(mm)입니다. 가운데 길이는 ${(widths[1] / 10).toFixed(1)} cm=${widths[1]} mm로 바꾸었습니다.`] : []),
        `가로 변끼리, 세로 변끼리 모으면 각각 전체 가로 ${width} mm와 전체 세로 ${height} mm의 두 배가 됩니다.`,
        `둘레는 (${width}+${height})×2=${mm}(mm)=${mm / 10} cm입니다. 반올림하면 ${cm} cm입니다.`
      ], figure);
  }
  add("practice-34-stair-similar", stairPerimeter,
    list(9, i => ({ height: 215 + 13 * i, widths: [85 + 9 * i, 102 + 7 * i, 115 + 6 * i], split: false })),
    list(9, i => ({ height: 358 + 17 * i, widths: [135 + 7 * i, 163 + 9 * i, 146 + 11 * i], split: true })));
  pools["5-2-u3-t6"] = {
    easy: [item(
      "바로 읽은 수와 거꾸로 읽은 수가 같은 수를 대칭수라고 합니다. 세 자리 대칭수를 작은 수부터 나열할 때 12번째 수를 구하세요.",
      "212", [
        "백의 자리가 1이면 일의 자리도 1입니다. 십의 자리에 0부터 9까지를 써서 101부터 191까지 10개를 만들 수 있습니다.",
        "그 다음은 백의 자리와 일의 자리가 모두 2인 대칭수입니다. 11번째는 202이므로 12번째는 212입니다."
      ])],
    hard: [item(
      "바로 읽은 수와 거꾸로 읽은 수가 같은 수를 대칭수라고 합니다. 세 자리 이상의 대칭수를 작은 수부터 나열할 때 108번째 수를 구하세요.",
      "2772", [
        "세 자리 대칭수는 백의 자리마다 10개씩 있으므로 9×10=90(개)입니다. 108번째는 네 자리 대칭수 중 108−90=18번째입니다.",
        "네 자리 대칭수는 천의 자리와 일의 자리가 같고, 가운데 두 자리도 같습니다. 천의 자리가 1인 수는 1001부터 1991까지 10개입니다.",
        "18번째는 천의 자리가 2인 대칭수 중 여덟 번째입니다. 가운데 두 자리는 00부터 시작하므로 여덟 번째는 77이며, 답은 2772입니다."
      ])]
  };
})(typeof window !== "undefined" ? window : globalThis);
