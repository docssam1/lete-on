(function (root) {
  "use strict";

  const language = values => Object.freeze({ ko: values[0], en: values[1], "zh-Hans": values[2] });

  function item(id, standard, prompt, choices, answer, hint) {
    return Object.freeze({
      id,
      standardIds: Object.freeze([standard]),
      prompt: language(prompt),
      choices: Object.freeze(choices.map((value, index) => Object.freeze({
        id: "ABCD"[index], label: typeof value === "string" ? language([value, value, value]) : language(value)
      }))),
      correct: "ABCD"[answer],
      hint: language(hint),
      solution: solutions[id]
    });
  }

  const solutions = Object.freeze({
    "g7nsa-pr03": language(["부호가 다른 수를 더하므로 절댓값을 빼고, 절댓값이 큰 양수의 부호를 씁니다. 3.85 − 2.60 = 1.25입니다.", "The numbers have opposite signs, so subtract their absolute values and keep the sign of the larger absolute value: 3.85 − 2.60 = 1.25.", "两个数异号相加，先用较大的绝对值减较小的绝对值，并取较大绝对值对应的正号：3.85 − 2.60 = 1.25。"]),
    "g7nsa-pr04": language(["기온이 4.8°C 오르면 −7.25에 4.8을 더합니다. −7.25 + 4.80 = −2.45°C입니다.", "A rise means add 4.8 to the starting temperature: −7.25 + 4.80 = −2.45°C.", "气温升高表示加上 4.8：−7.25 + 4.80 = −2.45°C。"]),
    "g7nsa-pr09": language(["나누어지는 수와 나누는 수에 모두 10을 곱하면 몫은 그대로입니다. −5.6 ÷ 0.8 = −56 ÷ 8 = −7입니다.", "Multiply both numbers by 10 to make the divisor a whole number. The quotient stays the same: −5.6 ÷ 0.8 = −56 ÷ 8 = −7.", "被除数和除数同时乘以 10，商不变：−5.6 ÷ 0.8 = −56 ÷ 8 = −7。"]),
    "g7nsa-pr11": language(["곱셈을 먼저 하면 2/3 × (−3/4) = −1/2입니다. 음수를 빼는 것은 그 반대수를 더하는 것과 같으므로 −1/6 + 1/2 = 1/3입니다.", "Multiply first: 2/3 × (−3/4) = −1/2. Subtracting this negative gives −1/6 + 1/2 = 1/3.", "先算乘法：2/3 × (−3/4) = −1/2。减去负数等于加上它的相反数：−1/6 + 1/2 = 1/3。"]),
    "g7nsa-pr14": language(["3주 동안 입금한 금액은 6.50 × 3 = $19.50입니다. 처음 잔액에 더하면 −$26.75 + $19.50 = −$7.25입니다.", "The total deposit is $6.50 × 3 = $19.50. Add it to the starting balance: −$26.75 + $19.50 = −$7.25.", "3 周共存入 $6.50 × 3 = $19.50。加上原来的余额：−$26.75 + $19.50 = −$7.25。"]),
    "g7rpa-pr02": language(["단위 가격은 전체 가격을 8로 나눈 값입니다. $14.40 ÷ 8 = $1.80입니다.", "Find the unit price by dividing the total cost by 8: $14.40 ÷ 8 = $1.80.", "用总价除以 8，求每支笔的单价：$14.40 ÷ 8 = $1.80。"]),
    "g7rpa-pr04": language(["3/4 L를 5등분하므로 3/4 × 1/5 = 3/20 L입니다. 나누어 담을 때는 양에 1/5을 곱합니다.", "Sharing equally among 5 bottles means multiply by 1/5: 3/4 × 1/5 = 3/20 L per bottle.", "平均分给 5 个瓶子，就是乘以 1/5：3/4 × 1/5 = 3/20 升。"]),
    "g7rpa-pr08": language(["정비례 관계의 식은 y = kx이므로 x = 0이면 y = 0입니다. 따라서 그래프는 원점 (0, 0)을 지납니다.", "For a proportional relationship, y = kx. When x = 0, y = 0, so the graph passes through (0, 0).", "正比例关系满足 y = kx。x = 0 时 y = 0，所以图像经过原点 (0, 0)。"]),
    "g7rpa-pr09": language(["점 (1, 12)에서 첫째 좌표는 1시간, 둘째 좌표는 12 km를 뜻합니다. 따라서 1시간에 12 km를 이동합니다.", "In (1, 12), the first coordinate gives 1 hour and the second gives 12 km. So the distance travelled in 1 hour is 12 km.", "点 (1, 12) 的第一个坐标表示 1 小时，第二个坐标表示 12 千米。因此 1 小时行进 12 千米。"]),
    "g7rpa-pr10": language(["할인 후에는 원래 가격의 100% − 30% = 70%를 냅니다. $90 × 0.70 = $63입니다.", "After a 30% discount, 70% of the original price remains: $90 × 0.70 = $63.", "减价 30% 后，付原价的 100% − 30% = 70%：$90 × 0.70 = $63。"]),
    "g7rpa-pr12": language(["7.5 cm는 2.5 cm의 3배이므로 실제 거리도 6 km의 3배입니다. 6 × 3 = 18 km입니다.", "The map distance 7.5 cm is 3 times 2.5 cm, so the actual distance is also 3 times as much: 6 × 3 = 18 km.", "地图上的 7.5 厘米是 2.5 厘米的 3 倍，实际距离也乘以 3：6 × 3 = 18 千米。"]),
    "g7rpa-pr13": language(["팁은 $80 × 0.125 = $10입니다. 총액은 식사비와 팁의 합 $80 + $10 = $90입니다.", "The tip is $80 × 0.125 = $10. Add it to the bill: $80 + $10 = $90.", "小费是 $80 × 0.125 = $10。总额为餐费加小费：$80 + $10 = $90。"]),
    "g7rpa-pr14": language(["92 − 80 = 12명 늘었습니다. 늘어난 수를 처음 인원수로 나누면 12 ÷ 80 = 0.15이므로 증가율은 15%입니다.", "There are 92 − 80 = 12 more members. Divide by the original number: 12 ÷ 80 = 0.15, so the increase is 15%.", "增加了 92 − 80 = 12 人。用增加的人数除以原来人数：12 ÷ 80 = 0.15，所以增长率为 15%。"])
  });

  const rationalExtras = [
    item("g7nsa-pr03", "7.NS.A.1d",
      ["−2.6 + 3.85를 계산하세요.", "Calculate −2.6 + 3.85.", "计算 −2.6 + 3.85。"],
      ["−6.45", "−1.25", "1.25", "6.45"], 2,
      ["−2.6을 −2.60으로 나타낸 뒤, 두 수의 절댓값을 비교하세요.", "Write −2.6 as −2.60, then compare the absolute values.", "把 −2.6 写成 −2.60，再比较两个数的绝对值。"]),
    item("g7nsa-pr04", "7.NS.A.1b",
      ["아침 기온은 −7.25°C였습니다. 기온이 4.8°C 올랐다면 지금 몇 °C인가요?", "The morning temperature was −7.25°C. It rose by 4.8°C. What is the temperature now?", "早上的气温是 −7.25°C，后来升高了 4.8°C。现在的气温是多少摄氏度？"],
      ["−12.05°C", "−2.45°C", "2.45°C", "12.05°C"], 1,
      ["처음 기온에서 양의 방향으로 4.8만큼 이동한다고 생각해 보세요.", "Think of moving 4.8 units in the positive direction from the starting temperature.", "想一想，从最初的气温沿数轴正方向移动 4.8 个单位。"]),
    item("g7nsa-pr09", "7.NS.A.2b",
      ["−5.6 ÷ 0.8을 계산하세요.", "Calculate −5.6 ÷ 0.8.", "计算 −5.6 ÷ 0.8。"],
      ["−0.7", "7", "0.7", "−7"], 3,
      ["두 수를 각각 10배 해도 몫은 같습니다. 몫의 부호도 확인하세요.", "Multiplying both numbers by 10 leaves the quotient unchanged. Check its sign as well.", "被除数和除数同时乘以 10，商不变。再判断商的正负。"]),
    item("g7nsa-pr11", "7.NS.A.3",
      ["−1/6 − 2/3 × (−3/4)를 계산하세요.", "Calculate −1/6 − 2/3 × (−3/4).", "计算 −1/6 − 2/3 × (−3/4)。"],
      ["−2/3", "1/3", "−1/3", "2/3"], 1,
      ["곱셈을 먼저 계산하세요. 음수를 빼는 것은 그 반대수를 더하는 것과 같습니다.", "Multiply first. Subtracting a negative is equivalent to adding its opposite.", "先算乘法。减去一个负数等于加上它的相反数。"]),
    item("g7nsa-pr14", "7.NS.A.3",
      ["계좌 잔액이 −$26.75입니다. 매주 $6.50씩 3주 동안 입금하면 잔액은 얼마인가요?", "A bank account has a balance of −$26.75. If $6.50 is deposited each week for 3 weeks, what is the new balance?", "一个银行账户的余额是 −$26.75。连续 3 周每周存入 $6.50，余额是多少？"],
      ["−$46.25", "−$20.25", "−$7.25", "$7.25"], 2,
      ["3주 동안 입금한 총액을 구한 다음 처음 잔액에 더하세요.", "Find the total deposited over 3 weeks, then add it to the starting balance.", "先求 3 周存入的总额，再加到原来的余额上。"])
  ];

  const ratioExtras = [
    item("g7rpa-pr02", "7.RP.A.1",
      ["펜 8자루의 가격은 $14.40입니다. 펜 한 자루의 가격은 얼마인가요?", "Eight pens cost $14.40. What is the price of one pen?", "8 支笔共售 $14.40。每支笔的价格是多少？"],
      ["$1.40", "$1.60", "$1.80", "$2.20"], 2,
      ["전체 가격을 펜의 수로 나누세요.", "Divide the total price by the number of pens.", "用总价除以笔的支数。"]),
    item("g7rpa-pr04", "7.RP.A.1",
      ["음료 3/4 L를 물병 5개에 똑같이 나눠 담습니다. 물병 한 개에 몇 L를 담나요?", "A total of 3/4 L of juice is shared equally among 5 bottles. How many litres go in each bottle?", "把 3/4 升果汁平均分装到 5 个瓶子里。每瓶装多少升？"],
      ["3/20 L", "1/15 L", "3/9 L", "15/4 L"], 0,
      ["한 병에 담는 양은 3/4을 5로 나눈 값입니다.", "Divide 3/4 by 5 to find the amount per bottle.", "用 3/4 除以 5，求出每瓶装入的量。"]),
    item("g7rpa-pr08", "7.RP.A.2d",
      ["비례 관계를 나타내는 그래프가 (3, 8)과 (6, 16)을 지납니다. 이 그래프가 지나는 점을 고르세요.", "A graph of a proportional relationship passes through (3, 8) and (6, 16). Which point is also on this graph?", "一个正比例关系的图像经过 (3, 8) 和 (6, 16)。它也经过下列哪个点？"],
      ["(0, 8)", "(1, 8)", "(8, 3)", "(0, 0)"], 3,
      ["비례 관계의 식 y = kx에 x = 0을 대입하세요.", "Substitute x = 0 into y = kx.", "将 x = 0 代入正比例关系式 y = kx。"]),
    item("g7rpa-pr09", "7.RP.A.2d",
      ["시간 x(시간)와 거리 y(km)의 관계가 y = 12x입니다. 그래프 위의 점 (1, 12)는 어떤 뜻인가요?", "Distance y in kilometres and time x in hours are related by y = 12x. What does the point (1, 12) mean?", "时间 x（小时）和路程 y（千米）的关系是 y = 12x。图像上的点 (1, 12) 表示什么？"],
      [["12시간에 1 km를 이동합니다.", "The distance is 1 km in 12 hours.", "12 小时行进 1 千米。"],
       ["1시간에 12 km를 이동합니다.", "The distance is 12 km in 1 hour.", "1 小时行进 12 千米。"],
       ["출발할 때 이미 12 km를 이동했습니다.", "The starting distance is 12 km.", "出发时已行进 12 千米。"],
       ["1시간에 13 km를 이동합니다.", "The distance is 13 km in 1 hour.", "1 小时行进 13 千米。"]], 1,
      ["첫째 좌표는 시간, 둘째 좌표는 거리입니다. x = 1인 경우를 읽어 보세요.", "The first coordinate is time and the second is distance. Read the point where x = 1.", "第一个坐标是时间，第二个坐标是路程。读出 x = 1 时的路程。"]),
    item("g7rpa-pr10", "7.RP.A.3",
      ["$90인 신발을 30% 할인합니다. 할인 후 가격은 얼마인가요?", "A pair of shoes priced at $90 is discounted by 30%. What is the sale price?", "一双原价 $90 的鞋减价 30%。折后价是多少？"],
      ["$27", "$60", "$63", "$117"], 2,
      ["할인액을 처음 가격에서 빼거나, 처음 가격의 70%를 구하세요.", "Subtract the discount from the original price, or find 70% of the original price.", "用原价减去折扣额，也可以求原价的 70%。"]),
    item("g7rpa-pr12", "7.RP.A.3",
      ["지도에서 2.5 cm는 실제 거리 6 km를 나타냅니다. 지도에서 7.5 cm 떨어진 두 지점 사이의 실제 거리는 얼마인가요?", "On a map, 2.5 cm represents 6 km. What actual distance does 7.5 cm on the map represent?", "地图上 2.5 厘米代表实际距离 6 千米。地图上相距 7.5 厘米的两地，实际相距多少千米？"],
      ["12 km", "15 km", "18 km", "20 km"], 2,
      ["지도에서 7.5 cm는 2.5 cm의 몇 배인가요? 실제 거리에도 그 배수를 적용하세요.", "Find how many times 2.5 cm fits into 7.5 cm. Use the same factor for the actual distance.", "7.5 厘米是 2.5 厘米的几倍？实际距离也乘以相同的倍数。"]),
    item("g7rpa-pr13", "7.RP.A.3",
      ["$80인 식사비에 12.5%의 팁을 더합니다. 팁을 포함해 얼마를 내나요?", "A 12.5% tip is added to an $80 bill. What is the total including the tip?", "餐费是 $80，另加 12.5% 的小费。总共要付多少钱？"],
      ["$10", "$70", "$88", "$90"], 3,
      ["팁의 금액을 구해서 식사비에 더하세요.", "Find the amount of the tip, then add it to the bill.", "先求出小费，再加到餐费上。"]),
    item("g7rpa-pr14", "7.RP.A.3",
      ["동아리 회원이 80명에서 92명으로 늘었습니다. 증가율은 몇 퍼센트인가요?", "A club grows from 80 members to 92 members. What is the percentage increase?", "一个社团的成员从 80 人增加到 92 人。增长百分率是多少？"],
      ["12%", "15%", "20%", "115%"], 1,
      ["증가한 사람 수를 처음 사람 수인 80으로 나누고 백분율로 나타내세요.", "Divide the increase by the original number, 80, and express the result as a percentage.", "用增加的人数除以原来的人数 80，再把结果写成百分数。"])
  ];

  function course(mockPage, itemPrefix, targets, extras) {
    const targetIds = Object.fromEntries(targets.map((id, index) => [
      itemPrefix + String(index + 1).padStart(2, "0"), id
    ]));
    return Object.freeze({
      mockPage, targetIds: Object.freeze(targetIds),
      extras: Object.freeze(Object.fromEntries(extras.map(entry => [entry.id, entry])))
    });
  }

  const practice = Object.freeze({
    "7.NS.A": course("grade7-ns-a-mock-exam.html", "ns-a-m", [
      "g7nsa-w01", "g7nsa-w06", "g7nsa-pr03", "g7nsa-pr04", "g7nsa-w14", "g7nsa-w23", "g7nsa-w20",
      "g7nsa-w21", "g7nsa-pr09", "g7nsa-w30", "g7nsa-pr11", "g7nsa-w35", "g7nsa-w36", "g7nsa-pr14"
    ], rationalExtras),
    "7.RP.A": course("grade7-rp-a-mock-exam.html", "rp-a-m", [
      "g7rpa-w01", "g7rpa-pr02", "g7rpa-w06", "g7rpa-pr04", "g7rpa-w15", "g7rpa-w10", "g7rpa-w22",
      "g7rpa-pr08", "g7rpa-pr09", "g7rpa-pr10", "g7rpa-w29", "g7rpa-pr12", "g7rpa-pr13", "g7rpa-pr14"
    ], ratioExtras),
    "7.SP.C": course("grade7-sp-c-mock-exam.html", "sp-c-m", [
      "g7spc-01", "g7spc-02", "g7spc-03", "g7spc-04", "g7spc-05", "g7spc-06", "g7spc-07", "g7spc-08"
    ], []),
    "7.SP.A": course("grade7-sp-a-mock-exam.html", "sp-a-m", ["g7spa-01", "g7spa-02", "g7spa-03", "g7spa-04", "g7spa-05", "g7spa-06", "g7spa-07", "g7spa-08"], []),
    "7.SP.B": course("grade7-sp-b-mock-exam.html", "sp-b-m", ["g7spb-01", "g7spb-02", "g7spb-03", "g7spb-04", "g7spb-05", "g7spb-06", "g7spb-07", "g7spb-08"], []),
    "7.SP.C.models": course("grade7-sp-c-models-mock-exam.html", "sp-cm-m", ["g7spcm-01", "g7spcm-02", "g7spcm-03", "g7spcm-04", "g7spcm-05", "g7spcm-06", "g7spcm-07", "g7spcm-08"], []),
    "7.EE.A": course("grade7-ee-a-mock-exam.html", "ee-a-m", [
      "g7eea-01", "g7eea-02", "g7eea-03", "g7eea-04", "g7eea-05", "g7eea-06", "g7eea-07", "g7eea-08"
    ], []),
    "7.EE.B": course("grade7-ee-b-mock-exam.html", "ee-b-m", [
      "g7eeb-01", "g7eeb-02", "g7eeb-03", "g7eeb-04", "g7eeb-05", "g7eeb-06", "g7eeb-07", "g7eeb-08"
    ], []),
    "7.G.A": course("grade7-g-a-mock-exam.html", "g-a-m", [
      "g7ga-01", "g7ga-02", "g7ga-03", "g7ga-04", "g7ga-05", "g7ga-06", "g7ga-07", "g7ga-09"
    ], []),
    "7.G.B": course("grade7-g-b-mock-exam.html", "g-b-m", [
      "g7gb-02", "g7gb-03", "g7gb-05", "g7gb-04", "g7gb-06", "g7gb-07", "g7gb-08", "g7gb-09"
    ], [])
  });

  if (typeof module === "object" && module.exports) module.exports = practice;
  if (root) root.GFIELDGrade7MockReviewPractice = practice;
})(typeof window === "undefined" ? globalThis : window);
