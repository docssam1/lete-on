(function (root) {
  "use strict";

  function item(id, standard, prompt, choices, answer, hint) {
    const language = values => Object.freeze({ ko: values[0], en: values[1], "zh-Hans": values[2] });
    return Object.freeze({
      id,
      standardIds: Object.freeze([standard]),
      prompt: language(prompt),
      choices: Object.freeze(choices.map((value, index) => Object.freeze({
        id: "ABCD"[index], label: typeof value === "string" ? language([value, value, value]) : language(value)
      }))),
      correct: "ABCD"[answer],
      hint: language(hint)
    });
  }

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
    ], ratioExtras)
  });

  if (typeof module === "object" && module.exports) module.exports = practice;
  if (root) root.GFIELDGrade7MockReviewPractice = practice;
})(typeof window === "undefined" ? globalThis : window);
