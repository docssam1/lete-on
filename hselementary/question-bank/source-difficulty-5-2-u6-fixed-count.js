// 황소 5-2 평균과 가능성의 고정 4문항 유형에 쉬움·어려움 변형을 추가한다.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const sum = values => values.reduce((total, value) => total + value, 0);
  const fmt = value => value.toLocaleString("ko-KR");
  const prompt = text => `<div data-four-up-balanced>${text}</div>`;
  const solution = steps => `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`;
  const item = (text, answer, steps) => ({ prompt: prompt(text), answer, solution: solution(steps) });
  const paragraph = text => `<p>${text}</p>`;

  function add(id, build, easy, hard) {
    pools[`5-2-u6-${id}`] = {
      easy: easy.map(args => build(...args)),
      hard: hard.map(args => build(...args))
    };
  }

  function spacedValues(mean, left, right = left) {
    const middle = mean + (left - right) / 3;
    const first = middle - left;
    const last = middle + right;
    const steps = left === right
      ? [`A에 ${left}를 더하고 C에서 ${right}를 빼면 세 수가 모두 B가 됩니다. 합은 그대로이므로 B는 평균 ${mean}입니다.`]
      : [`B를 기준으로 A는 ${left} 작고 C는 ${right} 큽니다. 따라서 세 수의 합은 B의 3배에서 ${left}를 빼고 ${right}를 더한 값입니다.`,
         `세 수의 합은 ${mean}×3=${mean * 3}입니다. B의 3배는 ${mean * 3}+${left}−${right}=${middle * 3}이므로 B는 ${middle}입니다.`];
    return item(paragraph(`작은 수부터 A, B, C인 세 수의 평균은 ${mean}입니다. B는 A보다 ${left} 크고, C는 B보다 ${right} 큽니다. A, B, C를 각각 구하세요.`),
      `A ${first}, B ${middle}, C ${last}`,
      [...steps, `A=${middle}−${left}=${first}, C=${middle}+${right}=${last}입니다.`]);
  }

  add("t1-6", spacedValues, [[36, 8], [51, 9], [72, 16], [94, 21]],
    [[52, 7, 19], [67, 22, 10], [83, 14, 26], [96, 32, 17]]);

  function newStaff(oldCount, oldAge, newCount, nowAge, departedAge) {
    const keep = oldCount - (departedAge === undefined ? 0 : 1);
    const total = (keep + newCount) * nowAge;
    const retained = oldCount * oldAge - (departedAge ?? 0) + keep;
    const added = total - retained;
    const depart = departedAge === undefined
      ? "기존 직원은 올해도 모두 근무합니다."
      : `지난해 ${departedAge}세였던 직원 한 명만 퇴사했습니다.`;
    return item(paragraph(`지난해 직원 ${oldCount}명의 평균 나이는 ${oldAge}세였습니다. ${depart} 계속 근무하는 직원은 모두 지난해보다 한 살 많아졌습니다. 새 직원 ${newCount}명이 들어온 뒤 올해 전체 평균은 ${nowAge}세입니다. 새 직원의 올해 평균 나이는 몇 세인가요?`),
      `${added / newCount}세`,
      [departedAge === undefined
        ? `올해 기존 ${keep}명의 나이 합은 (${oldAge}+1)×${keep}=${retained}입니다.`
        : `지난해 나이 합 ${oldAge}×${oldCount}=${oldAge * oldCount}에서 퇴사자의 지난해 나이 ${departedAge}를 빼고, 남은 직원 ${keep}명의 나이에 1세씩 더합니다. 올해 남은 기존 직원의 나이 합은 ${retained}입니다.`,
       `올해 전체 나이 합은 ${nowAge}×${keep + newCount}=${total}입니다.`,
       `새 직원만의 나이 합은 ${total}−${retained}=${added}이고, 평균은 ${added}÷${newCount}=${added / newCount}(세)입니다.`]);
  }

  add("practice-15-clarified-similar", newStaff, [[12, 33, 4, 32], [18, 36, 6, 36], [14, 34, 7, 34], [25, 40, 5, 39]],
    [[17, 34, 6, 33, 48], [19, 39, 9, 38, 39], [25, 37, 8, 36, 45], [22, 35, 7, 35, 42]]);

  function groupMean(pass, fail, difference, mean, ratio) {
    const increase = fail * difference;
    const result = mean + increase / (pass + fail);
    const head = ratio
      ? `시험에 응시한 사람은 ${pass + fail}명이며, ${ratio === "pass" ? "합격자 수는 불합격자 수의" : "불합격자 수는 합격자 수의"} ${ratio === "pass" ? pass / fail : fail / pass}배입니다.`
      : `어느 시험에서 합격자와 불합격자가 각각 ${pass}명입니다.`;
    return item(paragraph(`${head} 전체 평균은 ${mean}점이고, 합격자의 평균은 불합격자의 평균보다 ${difference}점 높습니다. 합격자의 평균을 구하세요.`),
      `${result}점`, [
        ...(ratio ? [`전체 인원을 인원수의 배수 관계에 맞게 나누면 합격자는 ${pass}명, 불합격자는 ${fail}명입니다.`] : []),
        `불합격자들의 점수 합에 ${difference}×${fail}=${increase}(점)을 더하면 이 집단의 평균도 합격자 평균과 같아집니다.`,
        `이때 전체 평균도 합격자 평균이므로, ${mean}+${increase}÷${pass + fail}=${result}(점)입니다.`
      ]);
  }

  add("t2", groupMean, [[12, 12, 10, 67], [18, 18, 14, 70], [16, 16, 18, 62], [21, 21, 12, 74]],
    [[48, 16, 16, 69, "pass"], [36, 72, 21, 68, "fail"], [60, 12, 18, 78, "pass"], [15, 45, 20, 65, "fail"]]);

  function missingHarvest(first, average, known, linked) {
    const total = average * 3;
    const last = linked ? (total - first + known) / 2 : total - first - known;
    const secondLine = linked
      ? `셋째 날에는 둘째 날보다 사과를 ${known}개 더 수확했습니다.`
      : `둘째 날에는 ${known}개를 수확했습니다.`;
    return item(paragraph(`첫째 날에 사과 ${first}개를 수확했습니다. ${secondLine} 사흘 동안 하루에 수확한 사과의 평균은 ${average}개입니다. 셋째 날에 수확한 사과는 몇 개인가요?`),
      `${last}개`, [
        `사흘의 수확량 합은 ${average}×3=${total}(개)입니다.`,
        linked ? `첫째 날을 빼면 둘째 날과 셋째 날의 합은 ${total}−${first}=${total - first}(개)입니다. 이 합에서 두 날의 차인 ${known}개를 빼고 2로 나누면 둘째 날은 ${last - known}개입니다.`
          : `셋째 날은 합에서 앞선 두 날을 뺀 ${total}−${first}−${known}=${last}(개)입니다.`,
        ...(linked ? [`셋째 날에는 ${last - known}+${known}=${last}(개)를 수확했습니다.`] : [])
      ]);
  }

  add("t2-4", missingHarvest, [[18, 24, 21], [26, 31, 30], [37, 43, 42], [45, 48, 43]],
    [[36, 52, 14, true], [45, 61, 12, true], [52, 68, 20, true], [63, 75, 24, true]]);

  function missingFrequency(counts, high, low) {
    const scores = [6, 5, 4, 3, 2, 1, 0];
    const totalCount = sum(counts);
    const totalPoints = sum(counts.map((n, i) => n * scores[i]));
    const unknownCount = counts[6 - high] + counts[6 - low];
    const unknownPoints = counts[6 - high] * high + counts[6 - low] * low;
    const header = scores.map(score => `<th scope="col">${score}</th>`).join("");
    const cells = counts.map((count, i) => `<td>${scores[i] === high || scores[i] === low ? "□" : count}</td>`).join("");
    const table = `<table class="source52-p60e2-table"><caption>점수별 참가자 수</caption><thead><tr><th scope="col">득점</th>${header}</tr></thead><tbody><tr><th scope="row">인원</th>${cells}</tr></tbody></table>`;
    const knownCount = totalCount - unknownCount;
    const knownPoints = totalPoints - unknownPoints;
    return item(paragraph(`공 넣기 놀이에 참가한 ${totalCount}명의 점수는 0점부터 6점까지이고, 평균은 ${totalPoints / totalCount}점입니다. 표의 빈칸에 알맞은 인원을 각각 구하세요.`) + table,
      `${high}점 ${counts[6 - high]}명, ${low}점 ${counts[6 - low]}명`, [
        `두 빈칸의 인원 합은 ${totalCount}−${knownCount}=${unknownCount}(명)입니다. 점수 합은 ${totalPoints / totalCount}×${totalCount}=${totalPoints}(점)에서 주어진 칸의 점수 합 ${knownPoints}점을 뺀 ${unknownPoints}점입니다.`,
        low === 0 ? `0점을 받은 사람은 점수 합을 늘리지 않으므로, ${high}점을 받은 사람은 ${unknownPoints}÷${high}=${counts[6 - high]}(명)입니다.`
          : `빈칸의 인원 모두가 ${low}점이라고 잠시 생각하면 점수 합은 ${low * unknownCount}점입니다. 이보다 많은 ${unknownPoints - low * unknownCount}점을 한 사람당 점수 차 ${high - low}점으로 나누면 ${high}점을 받은 인원은 ${counts[6 - high]}명입니다.`,
        `${low}점을 받은 인원은 ${unknownCount}−${counts[6 - high]}=${counts[6 - low]}(명)입니다.`
      ]);
  }

  add("t2-5", missingFrequency,
    [[[2, 1, 3, 4, 2, 3, 5], 6, 0], [[1, 2, 4, 3, 2, 4, 4], 5, 0],
      [[3, 1, 2, 3, 3, 2, 6], 3, 0], [[1, 4, 5, 2, 1, 2, 5], 2, 0]],
    [[[2, 2, 3, 3, 3, 4, 3], 4, 2], [[4, 2, 3, 2, 1, 3, 5], 5, 1],
      [[2, 3, 4, 1, 2, 2, 6], 6, 3], [[3, 2, 2, 3, 3, 3, 4], 5, 3]]);

  function dailyDistance(days, increment, mean, tail = days) {
    const firstIndex = days - tail + 1;
    const center = (firstIndex + days) / 2;
    const difference = (center - 1) * increment;
    const result = mean - difference;
    const range = tail === days ? `${days}일 동안 하루 평균` : `마지막 ${tail}일 동안 하루 평균`;
    return item(paragraph(`${days}일 동안 매일 달렸습니다. 둘째 날부터는 전날보다 ${increment}m씩 더 달렸고, ${range} ${fmt(mean)}m를 달렸습니다. 첫째 날 달린 거리를 구하세요.`),
      `${fmt(result)}m`, [
        center % 1 === 0
          ? `달린 거리가 날마다 같은 만큼 늘어나므로, ${firstIndex}일째부터 ${days}일째까지의 평균은 가운데인 ${center}일째의 거리 ${fmt(mean)}m입니다.`
          : `${firstIndex}일째부터 ${days}일째까지 처음과 끝을 한 쌍씩 짝지으면 두 날씩의 평균은 모두 같습니다. 따라서 가운데 두 날인 ${Math.floor(center)}일째와 ${Math.ceil(center)}일째의 평균이 ${fmt(mean)}m입니다.`,
        center % 1 === 0
          ? `${center}일째는 첫째 날보다 ${center - 1}번 늘어 ${fmt(difference)}m 더 깁니다.`
          : `가운데 두 날의 거리는 ${increment}m 차이입니다. 그중 앞날은 둘의 평균보다 ${increment / 2}m 짧고, 첫째 날보다 ${Math.floor(center) - 1}번 늘었습니다. 따라서 평균은 첫째 날 거리보다 ${fmt(difference)}m 깁니다.`,
        `첫째 날 거리는 ${fmt(mean)}−${fmt(difference)}=${fmt(result)}(m)입니다.`
      ]);
  }

  add("t2-6", dailyDistance, [[7, 25, 550], [9, 30, 710], [11, 35, 865], [13, 40, 960]],
    [[12, 24, 786, 8], [16, 36, 1086, 10], [18, 28, 1030, 8], [22, 42, 1433, 12]]);

  function passfail(pass, fail, passScore, failScore, omitted, omittedMean) {
    const counted = pass + fail;
    const countedSum = pass * passScore + fail * failScore;
    if (omitted === undefined) {
      const mean = countedSum / counted;
      return item(paragraph(`시험에 ${counted}명이 응시해 그중 ${pass}명이 합격했습니다. 전체 평균은 ${mean}점이고, 불합격자의 평균은 ${failScore}점입니다. 합격자의 평균 점수는 몇 점인가요?`),
        `${passScore}점`, [
          `불합격자는 ${counted}−${pass}=${fail}(명)입니다. 전체 점수 합은 ${counted}×${mean}=${countedSum}(점), 불합격자 점수 합은 ${fail}×${failScore}=${fail * failScore}(점)입니다.`,
          `합격자의 점수 합은 ${countedSum}−${fail * failScore}=${pass * passScore}(점)이므로 평균은 ${pass * passScore}÷${pass}=${passScore}(점)입니다.`
        ]);
    }
    const total = counted + omitted;
    const wholeSum = countedSum + omitted * omittedMean;
    const gap = passScore - failScore;
    return item(paragraph(`시험에 응시한 ${total}명의 평균은 ${wholeSum / total}점입니다. 실격된 ${omitted}명의 평균은 ${omittedMean}점입니다. 실격자를 빼고 ${pass}명이 합격했고 나머지는 불합격했습니다. 합격자의 평균은 불합격자의 평균보다 ${gap}점 높습니다. 합격자의 평균을 구하세요.`),
      `${passScore}점`, [
        `모든 응시자의 점수 합 ${wholeSum}점에서 실격자의 점수 합 ${omitted * omittedMean}점을 빼면 ${counted}명의 점수 합은 ${countedSum}점입니다.`,
        `불합격한 ${fail}명의 점수에 ${gap}점씩 더하면 두 집단의 평균이 같아집니다. 이때 점수 합은 ${countedSum}+${fail * gap}=${counted * passScore}(점)입니다.`,
        `따라서 합격자의 평균은 ${counted * passScore}÷${counted}=${passScore}(점)입니다.`
      ]);
  }

  add("e2-passfail-mean-synthetic", passfail, [[8, 12, 81, 61], [18, 12, 78, 58], [12, 28, 89, 69], [9, 21, 86, 66]],
    [[12, 18, 84, 69, 10, 66], [15, 20, 82, 61, 5, 46],
      [20, 25, 91, 73, 5, 71], [22, 18, 88, 73, 10, 56]]);

  const die = [1, 2, 3, 4, 5, 6];
  const factorial = n => n < 2 ? 1 : n * factorial(n - 1);
  const combination = (n, k) => n < k || k < 0 ? 0 : factorial(n) / factorial(k) / factorial(n - k);
  const twiceCount = n => n * (n - 1) / 2;
  const chooseThree = n => n * (n - 1) * (n - 2) / 6;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const fraction = (n, d) => {
    const common = gcd(n, d);
    return common === d ? String(n / d) : `${n / common}/${d / common}`;
  };
  const cases = n => `${fmt(n)}가지`;

  function diceCount(kind, rule, a, b) {
    const subject = kind === "difference" ? "차가" : kind === "sum" ? "합이" : "곱이";
    const rolls = rule === "fixed" ? [b] : die;
    const results = rolls.map(x => die.filter(y => {
      const value = kind === "difference" ? Math.abs(x - y) : kind === "sum" ? x + y : x * y;
      if (rule === "fixed") return value >= a;
      if (rule === "equal") return value === a;
      if (rule === "bounded") return a <= value && value <= b;
      if (kind === "difference") return value % a === 0 && value !== 0 && x + y >= b;
      return value % a === 0 && x >= b;
    }));
    const text = rule === "fixed" ? `빨간 주사위의 눈이 ${b}입니다. 두 눈의 ${subject} ${a} 이상이 되는 경우는 몇 가지인가요?`
      : rule === "equal" ? `두 눈의 ${subject} ${a}인 경우는 몇 가지인가요?`
      : rule === "bounded" ? `두 눈의 ${subject} ${a} 이상 ${b} 이하인 경우는 몇 가지인가요?`
      : kind === "difference" ? `두 눈의 차가 0이 아닌 ${a}의 배수이고 두 눈의 합이 ${b} 이상인 경우는 몇 가지인가요? (차는 큰 눈에서 작은 눈을 뺀 값입니다.)`
      : `두 눈의 합이 ${a}의 배수이고 빨간 주사위의 눈이 ${b} 이상인 경우는 몇 가지인가요?`;
    const total = sum(results.map(row => row.length));
    return item(paragraph(`빨간 주사위와 흰 주사위를 한 개씩 던집니다. 두 주사위의 눈은 모두 1부터 6까지입니다. ${text}`),
      cases(total), [
        "빨간 주사위의 눈을 먼저 정하고, 문제의 조건을 모두 만족하는 흰 주사위의 눈을 찾습니다.",
        results.map((row, i) => `빨간 눈이 ${rolls[i]}일 때 흰 눈은 ${row.length ? row.join(", ") : "없음"}`).join(", ") + "입니다.",
        `조건을 만족하는 흰 눈의 개수를 모두 더하면 ${total}가지입니다.`
      ]);
  }

  add("e3-example-1-difference-similar", (...args) => diceCount("difference", ...args),
    [["equal", 1], ["equal", 2], ["equal", 3], ["equal", 4]],
    [["multiple", 2, 6], ["multiple", 3, 7], ["multiple", 2, 9], ["multiple", 3, 5]]);
  add("e3-example-1", (...args) => diceCount("sum", ...args),
    [["equal", 3], ["equal", 5], ["equal", 7], ["equal", 8]],
    [["multiple", 2, 4], ["multiple", 3, 2], ["multiple", 3, 4], ["multiple", 4, 5]]);
  add("e3-mission-2", (...args) => diceCount("product", ...args),
    [["fixed", 8, 2], ["fixed", 9, 3], ["fixed", 8, 4], ["fixed", 22, 5]],
    [["bounded", 9, 21], ["bounded", 14, 27], ["bounded", 17, 33], ["bounded", 8, 16]]);

  function groupSeats(boys, girls, both) {
    const result = factorial(boys) * (both ? 2 * factorial(girls) : factorial(girls + 1));
    const condition = both ? "남학생끼리 모두 이웃하고, 여학생끼리도 모두 이웃하는" : "남학생이 모두 이웃하는";
    return item(paragraph(`서로 다른 남학생 ${boys}명과 여학생 ${girls}명이 한 줄에 섭니다. ${condition} 방법은 몇 가지인가요?`),
      cases(result), [
        both ? "남학생 묶음과 여학생 묶음 중 어느 묶음이 왼쪽인지 정하는 방법은 2가지입니다."
          : `남학생을 한 묶음으로 보면 그 묶음과 여학생 ${girls}명을 합쳐 ${girls + 1}개를 배열합니다. 첫 자리부터 차례로 고르면 ${fmt(factorial(girls + 1))}가지입니다.`,
        both ? `남학생 묶음 안에서 줄을 서는 방법은 ${factorial(boys)}가지, 여학생 묶음 안에서는 ${factorial(girls)}가지입니다.`
          : `남학생 묶음 안에서 줄을 서는 방법은 ${factorial(boys)}가지입니다.`,
        `이 방법의 수를 곱하면 ${cases(result)}입니다.`
      ]);
  }

  add("e3-example-4", groupSeats, [[2, 1, false], [3, 1, false], [4, 1, false], [4, 2, false]],
    [[3, 3, true], [4, 3, true], [3, 5, true], [5, 4, true]]);

  function countCoins(target, limit, hundreds, harder) {
    const groups = [];
    for (let h = harder ? 0 : hundreds; h <= (harder ? Math.floor(target / 100) : hundreds); h++) {
      const choices = [];
      const remaining = target - 100 * h;
      for (let f = harder ? 1 : 0; 50 * f <= remaining; f++) {
        const t = (remaining - 50 * f) / 10;
        if (h + f + t <= limit) choices.push(f);
      }
      groups.push([h, choices]);
    }
    const total = sum(groups.map(([, choices]) => choices.length));
    return item(paragraph(`10원, 50원, 100원짜리 동전으로 ${target}원을 만듭니다. 동전은 모두 ${limit}개 이하로 사용합니다. ${harder ? "50원짜리는 적어도 한 개 사용합니다." : `100원짜리는 정확히 ${hundreds}개 사용합니다.`} 각 종류의 동전 개수를 정하는 방법은 몇 가지인가요?`),
      cases(total), [
        "100원짜리와 50원짜리의 개수를 먼저 정하면 나머지 금액은 10원짜리로 채웁니다. 그때 동전의 총개수 제한을 확인합니다.",
        groups.map(([h, choices]) => `100원 ${h}개일 때 가능한 50원짜리 개수는 ${choices.length ? choices.join(", ") + "(개)" : "없음"}`).join(", ") + "입니다.",
        `가능한 선택을 모두 세면 ${total}가지입니다.`
      ]);
  }

  add("e3-mission-3", countCoins, [[190, 8, 0, false], [230, 13, 1, false], [210, 12, 1, false], [250, 17, 0, false]],
    [[350, 11, 0, true], [420, 12, 0, true], [410, 15, 0, true], [450, 14, 0, true]]);

  function neighborSeats(n, harder) {
    const all = 2 * factorial(n - 1);
    const remove = 4 * factorial(n - 2);
    const result = harder ? all - remove : factorial(n - 1);
    return item(paragraph(`서로 다른 ${n}명이 한 줄에 섭니다. ${harder ? "가와 나는 이웃하고 다는 두 사람 중 어느 쪽과도 이웃하지 않는" : "가가 나의 바로 왼쪽에 서는"} 방법은 몇 가지인가요?`),
      cases(result), harder ? [
        `가와 나를 한 묶음으로 보면 모두 ${n - 1}개입니다. 묶음 안의 앞뒤 순서 2가지까지 곱하면 ${fmt(all)}가지입니다.`,
        `이 중 다가 두 사람의 묶음 옆에 서면 세 사람이 한 묶음입니다. 이는 묶음 안에서 다의 위치 2가지, 가와 나의 순서 2가지이므로 ${fmt(remove)}가지입니다.`,
        `이를 빼면 ${fmt(all)}−${fmt(remove)}=${cases(result)}입니다.`
      ] : [
        `가와 나를 순서가 정해진 한 묶음으로 생각하면, 배열할 것은 이 묶음과 다른 ${n - 2}명, 모두 ${n - 1}개입니다.`,
        `왼쪽부터 하나씩 골라 배열하면 ${cases(result)}입니다.`
      ]);
  }

  add("e3-mission-6", neighborSeats, [[3, false], [4, false], [5, false], [6, false]],
    [[5, true], [6, true], [7, true], [8, true]]);

  function ticketChance(total, winners, kind) {
    const condition = {
      two: "두 번 모두 당첨 제비를 뽑을",
      after: "첫 제비가 당첨이었다는 것을 알 때, 둘째 제비도 당첨일",
      exactly: "세 번 중 정확히 두 번 당첨 제비를 뽑을",
      three: "세 번 모두 연달아 당첨 제비를 뽑을"
    }[kind];
    const fail = total - winners;
    const favorable = {
      two: winners * (winners - 1),
      after: winners - 1,
      exactly: 3 * winners * (winners - 1) * fail,
      three: winners * (winners - 1) * (winners - 2)
    }[kind];
    const possible = {
      two: total * (total - 1),
      after: total - 1,
      exactly: total * (total - 1) * (total - 2),
      three: total * (total - 1) * (total - 2)
    }[kind];
    const draw = kind === "two" || kind === "after" ? "두 번" : "세 번";
    const result = fraction(favorable, possible);
    const guide = kind === "exactly"
      ? `당첨이 아닌 제비가 나오는 차례는 3가지입니다. 그 차례에는 ${fail}가지가 있고, 다른 두 차례에는 ${winners}가지와 ${winners - 1}가지가 순서대로 있으므로 원하는 경우는 ${favorable}가지입니다.`
      : kind === "after" ? `첫 당첨이 정해졌으므로 남은 제비는 ${possible}개, 그중 당첨은 ${favorable}개입니다.`
      : `당첨을 한 번 뽑을 때마다 남은 당첨 제비가 하나씩 줄어듭니다. ${draw} 모두 당첨인 순서를 세면 ${favorable}가지입니다.`;
    return item(paragraph(`제비 ${total}개 중 ${winners}개가 당첨 제비입니다. 하나씩 ${draw} 뽑되, 뽑은 제비는 도로 넣지 않습니다. 남은 제비는 각각 같은 가능성으로 뽑힙니다. ${condition} 가능성을 수로 나타내세요.`),
      result, [
        ...(kind === "after" ? [] : [`첫 번째는 ${total}가지, 두 번째는 ${total - 1}가지${draw === "세 번" ? `, 세 번째는 ${total - 2}가지` : ""}이므로 전체는 ${possible}가지입니다.`]),
        guide, `가능성은 ${favorable}/${possible}이므로 ${result}입니다.`
      ]);
  }

  add("t4-6", ticketChance, [[7, 4, "after"], [9, 3, "after"], [10, 6, "after"], [13, 5, "after"]],
    [[8, 5, "three"], [12, 6, "three"], [10, 7, "three"], [14, 8, "three"]]);
  add("e4-mission-5", ticketChance, [[4, 3, "two"], [5, 2, "two"], [6, 4, "two"], [7, 3, "two"]],
    [[7, 4, "exactly"], [9, 6, "exactly"], [12, 5, "exactly"], [10, 4, "exactly"]]);

  function colorChoices(people, colors, harder) {
    const total = colors ** (harder ? people : people - 1);
    const different = harder ? factorial(colors) / factorial(colors - people) : 0;
    const favorable = harder ? colors + different : 1;
    const condition = harder ? "모두 같은 색이거나 모두 서로 다른 색을 선택할"
      : "첫 번째 학생의 색이 정해졌을 때 나머지 학생도 모두 그 색을 선택할";
    return item(paragraph(`학생 ${people}명이 각자 서로 다른 ${colors}가지 색의 카드 중 한 장을 고릅니다. 모든 색은 같은 가능성으로 골라지며 다른 학생의 선택은 영향을 주지 않습니다. ${condition} 가능성을 수로 나타내세요.`),
      fraction(favorable, total), harder ? [
        `학생별로 각각 ${colors}가지 선택이 있으므로 전체는 ${total}가지입니다.`,
        `모두 같은 색은 ${colors}가지입니다. 모두 다른 색은 차례로 이전에 고른 색을 빼고 선택하므로 ${different}가지입니다. 학생이 두 명 이상이라 두 조건은 동시에 일어날 수 없습니다.`,
        `가능성은 (${colors}+${different})/${total}=${fraction(favorable, total)}입니다.`
      ] : [
        `첫 학생의 선택은 이미 정해졌으므로 나머지 ${people - 1}명의 선택만 셉니다. 각자 ${colors}가지 중 하나를 골라 ${total}가지입니다.`,
        `나머지 학생이 모두 첫 학생과 같은 색을 고르는 방법은 1가지이므로 가능성은 1/${total}입니다.`
      ]);
  }

  add("e4-mission-1-same-choice-similar", colorChoices, [[2, 2, false], [2, 3, false], [2, 4, false], [3, 4, false]],
    [[3, 3, true], [3, 4, true], [4, 4, true], [4, 5, true]]);

  function coinAndDie(coins, divisor, harder) {
    const valid = die.filter(face => divisor % face === 0);
    const casesWithCoin = harder ? combination(coins, 2) : 1;
    const result = fraction(casesWithCoin * valid.length, 6 * 2 ** coins);
    return item(paragraph(`서로 구별되는 공정한 동전 ${coins}개와, 1부터 6까지 눈이 있는 공정한 주사위 한 개를 함께 던집니다. 각 결과는 서로 영향을 주지 않습니다. ${harder ? "동전 앞면이 정확히 두 개이고" : "동전이 앞면이고"} 주사위 눈이 ${divisor}의 약수일 가능성을 수로 나타내세요.`),
      result, [
        `주사위 눈 중 ${divisor}의 약수는 ${valid.join(", ")}이므로 ${valid.length}가지입니다.`,
        harder ? `동전 ${coins}개 중 앞면 두 개의 위치를 고르는 방법은 ${casesWithCoin}가지입니다.` : "동전이 앞면인 경우는 1가지입니다.",
        `전체 경우는 동전 ${2 ** coins}가지와 주사위 6가지를 함께 세어 ${6 * 2 ** coins}가지입니다. 가능성은 ${casesWithCoin * valid.length}/${6 * 2 ** coins}=${result}입니다.`
      ]);
  }

  add("e4-exploration", coinAndDie, [[1, 7, false], [1, 5, false], [1, 8, false], [1, 12, false]],
    [[3, 6, true], [4, 9, true], [4, 15, true], [5, 4, true]]);

  function classReps(boys, girls, harder) {
    const n = boys + girls;
    const possible = harder ? chooseThree(n) : twiceCount(n);
    const favorable = harder ? twiceCount(girls) * boys + chooseThree(girls) : twiceCount(girls);
    const result = fraction(favorable, possible);
    return item(paragraph(`남학생 ${boys}명과 여학생 ${girls}명 중 순서 없이 대표 ${harder ? "3명" : "2명"}을 뽑습니다. 모든 ${harder ? "세 사람의 모둠" : "두 사람의 짝"}이 뽑힐 가능성은 같습니다. 대표 중 ${harder ? "여학생이 적어도 두 명일" : "두 명 모두 여학생일"} 가능성을 수로 나타내세요.`),
      result, [
        harder ? `서로 다른 세 사람을 차례로 고른 뒤 같은 세 사람의 순서 6가지를 한 가지로 보면 전체는 ${possible}가지입니다.`
          : `서로 다른 두 사람을 고르는 방법은 ${n}×${n - 1}÷2=${possible}가지입니다.`,
        harder ? `여학생 두 명과 남학생 한 명을 고르는 방법은 ${twiceCount(girls)}×${boys}가지입니다. 여학생 세 명을 고르는 ${chooseThree(girls)}가지를 더하면 ${favorable}가지입니다.`
          : `여학생만 두 사람을 고르는 방법은 ${girls}×${girls - 1}÷2=${favorable}가지입니다.`,
        `따라서 가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-example-2", classReps, [[1, 3, false], [2, 3, false], [3, 3, false], [2, 5, false]],
    [[2, 5, true], [4, 5, true], [4, 6, true], [3, 6, true]]);

  function balls(a, b, harder) {
    const names = ["빨간", "파란", "노란", "흰"];
    const text = counts => counts.map((n, i) => `${names[i]} 공 ${n}개`).join(", ");
    const total = sum(a) * sum(b);
    const kept = harder ? 3 : 2;
    const eligibleA = a.slice(0, kept), eligibleB = b.slice(0, kept);
    const same = sum(eligibleA.map((n, i) => n * eligibleB[i]));
    const favorable = sum(eligibleA) * sum(eligibleB) - same;
    const result = fraction(favorable, total);
    return item(paragraph(`㉮ 주머니에는 ${text(a)}, ㉯ 주머니에는 ${text(b)}가 있습니다. 각 주머니에서 공 한 개씩을 무작위로 뽑습니다. ${harder ? "흰 공을 하나도 뽑지 않고 두 공의 색이 서로 다를" : "두 공의 색이 서로 다를"} 가능성을 수로 나타내세요.`),
      result, [
        `전체 경우는 ${sum(a)}×${sum(b)}=${total}가지입니다.`,
        harder ? `흰 공을 제외하면 빨강, 파랑, 노랑만 남아 가능한 짝이 ${sum(eligibleA)}×${sum(eligibleB)}가지입니다. 이 중 색이 같은 ${same}가지를 빼면 ${favorable}가지입니다.`
          : `㉮에서 빨강, ㉯에서 파랑을 뽑는 ${a[0] * b[1]}가지와 ㉮에서 파랑, ㉯에서 빨강을 뽑는 ${a[1] * b[0]}가지를 더하면 ${favorable}가지입니다.`,
        `가능성은 ${favorable}/${total}=${result}입니다.`
      ]);
  }

  add("e4-example-4", balls, [[[1, 2], [3, 1], false], [[2, 2], [3, 2], false], [[1, 3], [1, 4], false], [[3, 2], [2, 4], false]],
    [[[2, 3, 5, 1], [4, 2, 1, 3], true], [[1, 4, 6, 2], [2, 5, 1, 3], true],
      [[3, 1, 4, 2], [2, 4, 3, 1], true], [[4, 2, 5, 3], [3, 6, 1, 4], true]]);

  function coinFaces(n, harder) {
    const possible = 2 ** (harder ? n : n - 1);
    const favorable = harder ? n + 2 : 1;
    const condition = harder ? "모두 같은 면이 나오거나 뒷면이 정확히 하나일"
      : "첫 번째 동전이 앞면으로 나온 것을 알 때 나머지 동전도 모두 앞면이 나올";
    return item(paragraph(`서로 구별되는 공정한 동전 ${n}개를 던집니다. 각 동전의 결과는 서로 영향을 주지 않습니다. ${condition} 가능성을 수로 나타내세요.`),
      fraction(favorable, possible), harder ? [
        `각 동전에서 앞면과 뒷면 두 가지가 가능하므로 전체는 ${possible}가지입니다.`,
        `모두 같은 면인 경우는 모두 앞면 또는 모두 뒷면인 2가지입니다. 뒷면 하나인 경우는 뒷면인 동전을 정하는 ${n}가지입니다. 두 조건은 동시에 일어날 수 없습니다.`,
        `가능성은 ${favorable}/${possible}=${fraction(favorable, possible)}입니다.`
      ] : [
        `첫 동전은 앞면으로 정해졌으므로 나머지 ${n - 1}개의 결과만 셉니다. 각 동전의 결과가 2가지이므로 전체는 ${possible}가지입니다.`,
        `모든 동전이 앞면인 경우는 1가지이므로 가능성은 1/${possible}입니다.`
      ]);
  }

  add("e4-mission-1", coinFaces, [[2, false], [3, false], [4, false], [5, false]],
    [[3, true], [4, true], [5, true], [6, true]]);

  function cardMultiples(n, multiple, harder) {
    const matches = Math.floor(n / multiple);
    const unmatched = n - matches;
    const possible = harder ? chooseThree(n) : twiceCount(n);
    const favorable = harder ? possible - chooseThree(unmatched) : matches * unmatched;
    const result = fraction(favorable, possible);
    return item(paragraph(`1부터 ${n}까지의 자연수가 하나씩 적힌 카드 중에서 서로 다른 ${harder ? "세 장" : "두 장"}을 순서 없이 뽑습니다. 모든 ${harder ? "세 장" : "두 장"}의 모둠은 같은 가능성으로 뽑힙니다. ${harder ? "적어도 한 장이" : "한 장만"} ${multiple}의 배수일 가능성을 수로 나타내세요.`),
      result, [
        `${multiple}의 배수 카드는 ${matches}장이고 나머지는 ${unmatched}장입니다. 전체 모둠은 ${possible}가지입니다.`,
        harder ? `배수가 한 장도 없는 모둠은 ${unmatched}장 중에서 세 장을 고르는 ${chooseThree(unmatched)}가지입니다. 이를 빼면 ${favorable}가지입니다.`
          : `배수와 배수가 아닌 카드를 한 장씩 고르면 되므로 ${matches}×${unmatched}=${favorable}가지입니다.`,
        `가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-mission-2", cardMultiples, [[6, 2, false], [8, 3, false], [9, 4, false], [10, 3, false]],
    [[11, 3, true], [13, 4, true], [17, 5, true], [20, 6, true]]);

  function cords(lengths, minimum) {
    const groups = [];
    for (let k = 2; k < lengths.length; k++) {
      const c = lengths[k];
      const choices = [];
      for (let j = 1; j < k; j++) {
        const b = lengths[j];
        for (let i = 0; i < j; i++) {
          const a = lengths[i];
          if (a + b > c && a + b + c >= minimum) choices.push(`(${a}cm, ${b}cm)`);
        }
      }
      if (choices.length) groups.push([c, choices]);
    }
    const possible = chooseThree(lengths.length);
    const favorable = sum(groups.map(([, choices]) => choices.length));
    const text = minimum ? `세 끈으로 둘레가 ${minimum}cm 이상인 삼각형을 만들 수 있을` : "세 끈으로 삼각형을 만들 수 있을";
    const result = fraction(favorable, possible);
    return item(paragraph(`길이가 각각 ${lengths.join("cm, ")}cm인 끈 중 세 개를 고릅니다. 세 개로 이루어진 모든 묶음은 같은 가능성으로 선택됩니다. ${text} 가능성을 수로 나타내세요.`),
      result, [
        `전체 선택은 ${possible}가지입니다. 삼각형을 만들려면 짧은 두 끈의 길이 합이 가장 긴 끈보다 커야 합니다.${minimum ? ` 또한 세 길이의 합이 ${minimum}cm 이상이어야 합니다.` : ""}`,
        `가장 긴 끈을 정하고 주어진 조건을 만족하는 나머지 두 길이를 찾습니다. ${groups.map(([long, choices]) => `${long}cm일 때 ${choices.join(", ")}`).join(", ")}입니다.`,
        `가능한 경우는 ${favorable}가지이므로 가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-mission-3", cords, [[[2, 3, 5, 6], 0], [[3, 4, 6, 8], 0], [[1, 3, 5, 6], 0], [[4, 5, 6, 7], 0]],
    [[[2, 3, 4, 6, 7, 9], 16], [[3, 4, 6, 7, 8, 11], 20],
      [[2, 4, 5, 7, 8, 10], 19], [[3, 5, 6, 8, 9, 10], 21]]);
})(typeof window !== "undefined" ? window : globalThis);
