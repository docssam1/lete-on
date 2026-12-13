(function (root) {
  "use strict";
  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });
  const itemsA = [
    { id: "ee-a-m01", standard: "7.EE.A.1", focus: tr("분수 계수와 상수항 정리", "Combining fractional coefficients and constants", "合并分数系数与常数项"), prompt: tr("식을 간단히 하세요: (2/3)x − 4 − (1/6)x + 7", "Simplify the expression: (2/3)x − 4 − (1/6)x + 7", "化简代数式：(2/3)x − 4 − (1/6)x + 7"), choices: ["(1/2)x + 3", "(1/2)x + 11", "(1/3)x + 3", "(1/2)x − 11"], answer: 0, solution: tr("x의 계수끼리, 상수항끼리 묶습니다. (2/3 − 1/6)x + (−4 + 7) = (4/6 − 1/6)x + 3 = (1/2)x + 3입니다.", "Group the x-terms and the constants: (2/3 − 1/6)x + (−4 + 7) = (4/6 − 1/6)x + 3 = (1/2)x + 3.", "分别合并含x的项和常数项：(2/3 − 1/6)x + (−4 + 7) = (4/6 − 1/6)x + 3 = (1/2)x + 3。") },
    { id: "ee-a-m02", standard: "7.EE.A.1", focus: tr("괄호 앞의 빼기와 동류항", "Subtraction before parentheses and like terms", "括号前的减号与合并同类项"), prompt: tr("식을 간단히 하세요: (7x + 2) − (3x − 9)", "Simplify the expression: (7x + 2) − (3x − 9)", "化简代数式：(7x + 2) − (3x − 9)"), choices: ["4x + 11", "4x − 7", "10x + 11", "4x − 11"], answer: 0, solution: tr("두 번째 괄호 앞의 빼기를 괄호 안에 나누어 적용합니다. 7x + 2 − 3x + 9 = 4x + 11입니다.", "Distribute the subtraction across the second parentheses: 7x + 2 − 3x + 9 = 4x + 11.", "把减号分别作用于第二个括号内的两项：7x + 2 − 3x + 9 = 4x + 11。") },
    { id: "ee-a-m03", standard: "7.EE.A.1", focus: tr("공통 인수로 묶기", "Factoring out a common factor", "提取公因数"), prompt: tr("−8x − 20을 −4를 인수로 하여 곱으로 나타내세요.", "Write −8x − 20 as a product with −4 as a factor.", "把−8x − 20写成一个乘积，其中一个因数是−4。"), choices: ["−4(2x + 5)", "−4(2x − 5)", "4(2x + 5)", "−4(8x + 20)"], answer: 0, solution: tr("각 항을 −4로 나누면 −8x ÷ (−4) = 2x, −20 ÷ (−4) = 5입니다. 따라서 −8x − 20 = −4(2x + 5)입니다.", "Divide each term by −4: −8x ÷ (−4) = 2x and −20 ÷ (−4) = 5. Thus, −8x − 20 = −4(2x + 5).", "把每一项除以−4：−8x ÷ (−4) = 2x，−20 ÷ (−4) = 5。因此，−8x − 20 = −4(2x + 5)。") },
    { id: "ee-a-m04", standard: "7.EE.A.1", focus: tr("분배법칙과 음수 계수", "Distributive property with a negative factor", "负因数的分配律"), prompt: tr("식을 전개하고 간단히 하세요: −3((2/3)x + 4/3)", "Expand and simplify: −3((2/3)x + 4/3)", "展开并化简：−3((2/3)x + 4/3)"), choices: ["−2x − 4", "−2x + 4", "−6x − 4", "−(2/3)x − 4"], answer: 0, solution: tr("−3을 괄호 안의 각 항에 곱합니다. −3 × (2/3)x = −2x이고, −3 × 4/3 = −4이므로 −2x − 4입니다.", "Multiply −3 by each term: −3 × (2/3)x = −2x and −3 × 4/3 = −4, giving −2x − 4.", "将−3分别乘以括号内各项：−3 × (2/3)x = −2x，−3 × 4/3 = −4，所以结果是−2x − 4。") },
    { id: "ee-a-m05", standard: "7.EE.A.2", focus: tr("할인 뒤 남는 가격의 식", "An expression for the price after a discount", "表示折后价格的代数式"), prompt: tr("원래 가격이 p달러인 물건을 20% 할인합니다. 할인한 뒤의 가격을 나타내는 식은 무엇인가요?", "An item with an original price of p dollars is discounted by 20%. Which expression gives its price after the discount?", "一件商品原价为p美元，打八折优惠。哪个代数式表示折后价格？"), choices: ["0.2p", "0.8p", "1.2p", "p − 0.2"], answer: 1, solution: tr("할인 뒤에는 원래 가격의 100% − 20% = 80%를 냅니다. 80% = 0.8이므로 할인한 뒤의 가격은 0.8p달러입니다.", "After the discount, the price is 100% − 20% = 80% of the original. Since 80% = 0.8, the price is 0.8p dollars.", "折后支付原价的100% − 20% = 80%。因为80% = 0.8，所以折后价格为0.8p美元。") },
    { id: "ee-a-m06", standard: "7.EE.A.2", focus: tr("분당 요금과 고정 요금 구분", "Separating a per-minute charge from a fixed fee", "区分每分钟费用与固定费用"), prompt: tr("통화 요금은 m분에 대해 0.75(m + 4)달러입니다. 분당 요금과 고정 요금은 각각 얼마인가요?", "A call costs 0.75(m + 4) dollars for m minutes. Which description gives the per-minute charge and the fixed fee?", "通话m分钟的费用为0.75(m + 4)美元。每分钟费用和固定费用分别是多少？"), choices: ["분당 75센트, 고정 요금 4달러", "분당 4달러, 고정 요금 75센트", "분당 75센트, 고정 요금 3달러", "분당 3달러, 고정 요금 75센트"].map((ko, index) => {
      const en = ["75 cents per minute; $4 fixed fee", "$4 per minute; 75 cents fixed fee", "75 cents per minute; $3 fixed fee", "$3 per minute; 75 cents fixed fee"][index];
      const zh = ["每分钟75美分；固定费用4美元", "每分钟4美元；固定费用75美分", "每分钟75美分；固定费用3美元", "每分钟3美元；固定费用75美分"][index];
      return tr(ko, en, zh);
    }), answer: 2, solution: tr("분배법칙으로 0.75(m + 4) = 0.75m + 3입니다. 따라서 1분마다 0.75달러(75센트)를 내고, 고정 요금은 3달러입니다.", "Distribute 0.75: 0.75(m + 4) = 0.75m + 3. The charge is $0.75 (75 cents) per minute, plus a fixed $3 fee.", "用分配律展开：0.75(m + 4) = 0.75m + 3。因此每分钟收费0.75美元（75美分），另加3美元固定费用。") },
    { id: "ee-a-m07", standard: "7.EE.A.2", focus: tr("여러 묶음의 비용과 고정 총액", "Cost of several packs and the fixed total", "多组商品的费用与固定总额"), prompt: tr("한 묶음의 가격이 (0.45x + 1.50)달러입니다. 여기서 x는 한 묶음에 들어 있는 물건의 수입니다. 같은 묶음 4개의 전체 가격을 전개한 식과 x와 관계없이 더해지는 고정 총액을 함께 고르세요.", "One pack costs (0.45x + 1.50) dollars, where x is the number of items in one pack. Choose the expanded total cost of 4 identical packs and the fixed total that does not depend on x.", "一组商品的价格为(0.45x + 1.50)美元，其中x表示每组商品的件数。请选择4组的展开后总价，以及与x无关的固定总额。"), choices: [
      tr("1.8x + 6; 고정 총액 6달러", "1.8x + 6; fixed total $6", "1.8x + 6；固定总额6美元"),
      tr("1.8x + 1.50; 고정 총액 1.50달러", "1.8x + 1.50; fixed total $1.50", "1.8x + 1.50；固定总额1.50美元"),
      tr("0.45x + 6; 고정 총액 6달러", "0.45x + 6; fixed total $6", "0.45x + 6；固定总额6美元"),
      tr("1.8x + 6; 고정 총액 1.50달러", "1.8x + 6; fixed total $1.50", "1.8x + 6；固定总额1.50美元")
    ], answer: 0, solution: tr("4(0.45x + 1.50) = 4 × 0.45x + 4 × 1.50 = 1.8x + 6입니다. x에 관계없이 더해지는 고정 총액은 6달러입니다.", "Expand 4(0.45x + 1.50): 4 × 0.45x + 4 × 1.50 = 1.8x + 6. The fixed total is $6.", "展开4(0.45x + 1.50)：4 × 0.45x + 4 × 1.50 = 1.8x + 6。与x无关的固定总额是6美元。") },
    { id: "ee-a-m08", standard: "7.EE.A.1", focus: tr("소수 계수와 괄호 전개", "Decimal coefficients and expanding parentheses", "小数系数与展开括号"), prompt: tr("식을 간단히 하세요: 0.3(4x + 5) − 0.8x + 2.5", "Simplify the expression: 0.3(4x + 5) − 0.8x + 2.5", "化简代数式：0.3(4x + 5) − 0.8x + 2.5"), choices: ["0.4x + 4", "0.4x + 1", "2x + 4", "1.2x + 4"], answer: 0, solution: tr("먼저 괄호를 전개하면 1.2x + 1.5 − 0.8x + 2.5입니다. 동류항을 모으면 (1.2 − 0.8)x + (1.5 + 2.5) = 0.4x + 4입니다.", "First expand to get 1.2x + 1.5 − 0.8x + 2.5. Combine like terms: (1.2 − 0.8)x + (1.5 + 2.5) = 0.4x + 4.", "先展开得到1.2x + 1.5 − 0.8x + 2.5。合并同类项：(1.2 − 0.8)x + (1.5 + 2.5) = 0.4x + 4。") }
  ];
  const itemsB = [
    { id: "ee-b-m01", standard: "7.EE.B.3", focus: tr("예산에서 남은 금액", "Remaining money in a budget", "预算中的剩余金额"), prompt: tr("예산은 50달러입니다. 표 5장의 가격은 장당 4.20달러이고, 입장권 1장의 가격은 12.50달러입니다. 모두 산 뒤 남는 금액은 얼마인가요?", "A budget is $50. Five tickets cost $4.20 each, and one admission pass costs $12.50. How much money remains after buying them all?", "预算为50美元。5张票每张4.20美元，另有一张入场券12.50美元。全部购买后还剩多少钱？"), choices: ["16.50달러", "17.50달러", "21.00달러", "33.50달러"].map((ko, index) => tr(ko, ["$16.50", "$17.50", "$21.00", "$33.50"][index], ["16.50美元", "17.50美元", "21.00美元", "33.50美元"][index])), answer: 0, solution: tr("표 값은 5 × 4.20 = 21달러입니다. 전체 지출은 21 + 12.50 = 33.50달러이므로 남는 돈은 50 − 33.50 = 16.50달러입니다. 어림하면 표 값은 약 20달러, 전체 지출은 약 32달러여서 남는 돈이 약 18달러로, 계산값과 가깝습니다.", "The tickets cost 5 × $4.20 = $21. Total spending is $21 + $12.50 = $33.50, so $50 − $33.50 = $16.50 remains. An estimate of about $20 for the tickets and $32 total spending leaves about $18, close to the exact result.", "票价为5 × 4.20 = 21美元。总支出为21 + 12.50 = 33.50美元，因此剩余50 − 33.50 = 16.50美元。估算票价约20美元、总支出约32美元，剩余约18美元，与精确结果接近。") },
    { id: "ee-b-m02", standard: "7.EE.B.3", focus: tr("남은 양의 일부 사용하기", "Using a fraction of the remaining amount", "使用剩余量的一部分"), prompt: tr("끈 8.5m에서 2.5m를 잘라 냈습니다. 남은 끈의 3/4을 사용했습니다. 사용한 끈은 몇 m인가요?", "A 2.5 m piece is cut from an 8.5 m rope. Then 3/4 of the remaining rope is used. How many meters of rope are used?", "从一根8.5米长的绳子上剪下2.5米，再使用剩余绳子的3/4。使用了多少米绳子？"), choices: ["4.5m", "3.0m", "6.0m", "7.0m"].map((ko, index) => tr(ko, ["4.5 m", "3.0 m", "6.0 m", "7.0 m"][index], ["4.5米", "3.0米", "6.0米", "7.0米"][index])), answer: 0, solution: tr("먼저 남은 길이는 8.5 − 2.5 = 6m입니다. 그중 3/4은 (3/4) × 6 = 18/4 = 4.5m입니다.", "The remaining length is 8.5 − 2.5 = 6 m. Three-fourths of it is (3/4) × 6 = 18/4 = 4.5 m.", "剩余长度为8.5 − 2.5 = 6米。其3/4为(3/4) × 6 = 18/4 = 4.5米。") },
    { id: "ee-b-m03", standard: "7.EE.B.3", focus: tr("여러 기온 변화와 어림", "Multiple temperature changes and estimation", "多次气温变化与估算"), prompt: tr("기온이 −8.4°C에서 시작해 14.8°C 오른 뒤 2.6°C 내려갔습니다. 마지막 기온과 가장 가까운 정수 기온을 구하고, 어림으로 답을 확인하세요.", "The temperature starts at −8.4°C, rises by 14.8°C, and then falls by 2.6°C. Find the final temperature and the nearest whole-number temperature, and check the result with a quick estimate.", "气温从−8.4°C开始，先上升14.8°C，再下降2.6°C。求最终气温及最接近的整数气温，并用快速估算检验结果。"), choices: [
      tr("3.8°C; 가장 가까운 정수는 4°C", "3.8°C; nearest whole number: 4°C", "3.8°C；最接近的整数是4°C"),
      tr("3.8°C; 가장 가까운 정수는 3°C", "3.8°C; nearest whole number: 3°C", "3.8°C；最接近的整数是3°C"),
      tr("4.0°C; 가장 가까운 정수는 4°C", "4.0°C; nearest whole number: 4°C", "4.0°C；最接近的整数是4°C"),
      tr("−3.8°C; 가장 가까운 정수는 −4°C", "−3.8°C; nearest whole number: −4°C", "−3.8°C；最接近的整数是−4°C")
    ], answer: 0, solution: tr("계산하면 −8.4 + 14.8 − 2.6 = 3.8°C입니다. 가장 가까운 정수는 4°C입니다. 빠르게 어림하면 −8 + 15 − 3 = 4°C이므로 3.8°C와 잘 맞습니다.", "Compute −8.4 + 14.8 − 2.6 = 3.8°C, which is nearest to 4°C. A quick estimate gives −8 + 15 − 3 = 4°C, consistent with 3.8°C.", "计算：−8.4 + 14.8 − 2.6 = 3.8°C，最接近4°C。快速估算为−8 + 15 − 3 = 4°C，与3.8°C相符。") },
    { id: "ee-b-m04", standard: "7.EE.B.4a", focus: tr("상황을 방정식으로 나타내고 풀기", "Modeling and solving an equation from a situation", "根据情境列方程并求解"), prompt: tr("같은 물건 4개와 7.50달러의 배송비를 합한 금액은 29.50달러입니다. 물건 하나의 가격 x를 나타내는 방정식과 산술 계산으로 확인한 답을 함께 고르세요.", "Four identical items plus a $7.50 fee cost $29.50 in total. Choose the equation for the price x of one item and the answer checked by arithmetic.", "4件相同商品加上7.50美元费用共29.50美元。请选择表示每件商品价格x的方程，以及用算术检验得到的答案。"), choices: [
      tr("4x + 7.5 = 29.5; x = 5.50달러", "4x + 7.5 = 29.5; x = $5.50", "4x + 7.5 = 29.5；x = 5.50美元"),
      tr("4(x + 7.5) = 29.5; x = 0.875달러", "4(x + 7.5) = 29.5; x = $0.875", "4(x + 7.5) = 29.5；x = 0.875美元"),
      tr("4x + 29.5 = 7.5; x = −5.50달러", "4x + 29.5 = 7.5; x = −$5.50", "4x + 29.5 = 7.5；x = −5.50美元"),
      tr("4x − 7.5 = 29.5; x = 9.25달러", "4x − 7.5 = 29.5; x = $9.25", "4x − 7.5 = 29.5；x = 9.25美元")
    ], answer: 0, solution: tr("물건 값 4x에 배송비 7.5달러를 더하면 29.5달러이므로 4x + 7.5 = 29.5입니다. 양쪽에서 7.5를 빼면 4x = 22이고, 4로 나누면 x = 5.5달러입니다. 산술로도 (29.5 − 7.5) ÷ 4 = 22 ÷ 4 = 5.5달러입니다.", "The four item prices and the fee give 4x + 7.5 = 29.5. Subtract 7.5, then divide by 4: x = 22 ÷ 4 = $5.50. Arithmetic gives the same check: (29.5 − 7.5) ÷ 4 = $5.50.", "4件商品的价格加费用得到4x + 7.5 = 29.5。两边减去7.5，再除以4：x = 22 ÷ 4 = 5.50美元。用算术检验也是(29.5 − 7.5) ÷ 4 = 5.50美元。") },
    { id: "ee-b-m05", standard: "7.EE.B.4a", focus: tr("같은 단가를 이용해 방정식 풀기", "Solving an equation with a common ticket price", "用相同单价求解方程"), prompt: tr("현장에서 사는 표가 x장이고, 온라인으로 사는 표가 3장입니다. 모든 표는 한 장에 3.20달러이고 총 25.60달러를 썼습니다. 방정식과 산술 계산으로 현장 구매 표 수를 구하세요.", "A person buys x tickets at the venue and 3 tickets online. Every ticket costs $3.20, and the total spent is $25.60. Find the number bought at the venue using an equation and an arithmetic check.", "有人在现场买了x张票，在线买了3张。每张票都是3.20美元，总共花了25.60美元。用方程和算术检验求现场购买的票数。"), choices: [
      tr("3.2(x + 3) = 25.6; 현장 표 5장", "3.2(x + 3) = 25.6; 5 tickets at the venue", "3.2(x + 3) = 25.6；现场购买5张"),
      tr("3.2x + 3 = 25.6; 현장 표 7.06장", "3.2x + 3 = 25.6; about 7.06 tickets at the venue", "3.2x + 3 = 25.6；现场购买约7.06张"),
      tr("3.2(x + 3) = 25.6; 현장 표 8장", "3.2(x + 3) = 25.6; 8 tickets at the venue", "3.2(x + 3) = 25.6；现场购买8张"),
      tr("3.2x + 3.2 = 25.6; 현장 표 7장", "3.2x + 3.2 = 25.6; 7 tickets at the venue", "3.2x + 3.2 = 25.6；现场购买7张")
    ], answer: 0, solution: tr("전체 표 수에 한 장당 가격을 곱하므로 3.2(x + 3) = 25.6입니다. 양쪽을 3.2로 나누면 x + 3 = 8, 따라서 x = 5입니다. 산술로는 전체 표 수가 25.6 ÷ 3.2 = 8장이므로, 온라인 3장을 빼면 현장 표는 5장입니다.", "Multiply the total number of tickets by $3.20: 3.2(x + 3) = 25.6. Divide by 3.2 to get x + 3 = 8, so x = 5. Arithmetic check: 25.6 ÷ 3.2 = 8 tickets total; 8 − 3 = 5 at the venue.", "总票数乘以每张3.20美元，得到3.2(x + 3) = 25.6。两边除以3.2，得x + 3 = 8，所以x = 5。算术检验：25.6 ÷ 3.2 = 8张总票数；8 − 3 = 5张现场购买。") },
    { id: "ee-b-m06", standard: "7.EE.B.4b", focus: tr("엄격한 부등식의 수직선 그래프", "Graphing a strict inequality on a number line", "在数轴上表示严格不等式"), prompt: tr("엽서 한 장은 2.50달러이고 배송비는 1.25달러입니다. 전체 비용이 13.75달러보다 작아야 합니다. 가능한 엽서 수 n의 그래프를 고르고, 종이에 살 수 있는 가장 많은 엽서 수를 따로 써 보세요.", "Each postcard costs $2.50, with a $1.25 fee. The total must be less than $13.75. Choose the graph for the possible number n of postcards, then write the greatest whole number of postcards separately on paper.", "每张明信片2.50美元，另收1.25美元费用。总费用必须低于13.75美元。请选择可购买明信片数量n的图像，并在纸上另写最多能买多少张。"), choices: [
      tr("5에서 열린 점, 왼쪽으로 이어짐", "Open circle at 5, extending left", "5处空心圆，向左延伸"),
      tr("5에서 닫힌 점, 왼쪽으로 이어짐", "Closed circle at 5, extending left", "5处实心圆，向左延伸"),
      tr("5에서 열린 점, 오른쪽으로 이어짐", "Open circle at 5, extending right", "5处空心圆，向右延伸"),
      tr("5에서 닫힌 점, 오른쪽으로 이어짐", "Closed circle at 5, extending right", "5处实心圆，向右延伸")
    ], numberLines: [
      { value: 5, closed: false, direction: "left" },
      { value: 5, closed: true, direction: "left" },
      { value: 5, closed: false, direction: "right" },
      { value: 5, closed: true, direction: "right" }
    ], answer: 0, solution: tr("부등식은 2.5n + 1.25 < 13.75입니다. 1.25를 빼고 2.5로 나누면 n < 5이므로 5에서 열린 점과 왼쪽 방향의 그래프입니다. 엽서 수는 정수이므로 가장 많이 살 수 있는 수는 4장입니다.", "The inequality is 2.5n + 1.25 < 13.75. Subtract 1.25 and divide by 2.5 to get n < 5, shown by an open circle at 5 extending left. Since n is a whole-number count, the greatest possible number is 4 postcards.", "不等式为2.5n + 1.25 < 13.75。两边减去1.25，再除以2.5，得到n < 5，因此图像是在5处画空心圆并向左延伸。明信片数量是整数，所以最多可以买4张。") },
    { id: "ee-b-m07", standard: "7.EE.B.4b", focus: tr("음수로 나누며 부등호 방향 바꾸기", "Reversing the inequality when dividing by a negative", "除以负数时改变不等号方向"), prompt: tr("부등식 −3x + 16 ≥ 4의 해를 나타내는 수직선 그래프를 고르세요.", "Choose the number-line graph representing the solutions to −3x + 16 ≥ 4.", "请选择表示不等式−3x + 16 ≥ 4的解集的数轴图像。"), choices: [
      tr("4에서 닫힌 점, 왼쪽으로 이어짐", "Closed circle at 4, extending left", "4处实心圆，向左延伸"),
      tr("4에서 열린 점, 왼쪽으로 이어짐", "Open circle at 4, extending left", "4处空心圆，向左延伸"),
      tr("4에서 닫힌 점, 오른쪽으로 이어짐", "Closed circle at 4, extending right", "4处实心圆，向右延伸"),
      tr("4에서 열린 점, 오른쪽으로 이어짐", "Open circle at 4, extending right", "4处空心圆，向右延伸")
    ], numberLines: [
      { value: 4, closed: true, direction: "left" },
      { value: 4, closed: false, direction: "left" },
      { value: 4, closed: true, direction: "right" },
      { value: 4, closed: false, direction: "right" }
    ], answer: 0, solution: tr("양쪽에서 16을 빼면 −3x ≥ −12입니다. −3으로 나누면 부등호 방향이 바뀌어 x ≤ 4입니다. 4를 포함하므로 닫힌 점을 찍고 왼쪽으로 이어집니다.", "Subtract 16 to get −3x ≥ −12. Dividing by −3 reverses the inequality, so x ≤ 4. The endpoint is included, so use a closed circle at 4 and extend left.", "两边减去16，得到−3x ≥ −12。除以−3时不等号方向改变，因此x ≤ 4。解包含4，所以在4处画实心圆并向左延伸。") },
    { id: "ee-b-m08", standard: "7.EE.B.4b", focus: tr("시간 조건을 부등식과 그래프로 나타내기", "Modeling a time condition with an inequality and graph", "用不等式和图像表示时间条件"), prompt: tr("먼저 10분을 걷고, 이후 한 바퀴를 걷는 데 4분씩 걸립니다. 전체 걷는 시간이 적어도 30분이 되려면 바퀴 수 t의 그래프는 무엇인가요? 그래프를 고르고, 종이에 필요한 가장 적은 바퀴 수를 따로 써 보세요.", "A walk begins with 10 minutes of walking, then each lap takes 4 minutes. To walk for at least 30 minutes in total, what is the graph for the number t of laps? Choose the graph, then write the least required number of laps separately on paper.", "先步行10分钟，之后每圈需要4分钟。要使总步行时间至少为30分钟，圈数t的图像应是什么？请选择图像，并在纸上另写所需的最少圈数。"), choices: [
      tr("5에서 닫힌 점, 오른쪽으로 이어짐", "Closed circle at 5, extending right", "5处实心圆，向右延伸"),
      tr("5에서 열린 점, 오른쪽으로 이어짐", "Open circle at 5, extending right", "5处空心圆，向右延伸"),
      tr("5에서 닫힌 점, 왼쪽으로 이어짐", "Closed circle at 5, extending left", "5处实心圆，向左延伸"),
      tr("5에서 열린 점, 왼쪽으로 이어짐", "Open circle at 5, extending left", "5处空心圆，向左延伸")
    ], numberLines: [
      { value: 5, closed: true, direction: "right" },
      { value: 5, closed: false, direction: "right" },
      { value: 5, closed: true, direction: "left" },
      { value: 5, closed: false, direction: "left" }
    ], answer: 0, solution: tr("전체 시간은 10 + 4t분이므로 10 + 4t ≥ 30입니다. 10을 빼고 4로 나누면 t ≥ 5입니다. 따라서 5에서 닫힌 점을 찍고 오른쪽으로 이어집니다. 가장 적은 바퀴 수는 5바퀴입니다.", "The total time is 10 + 4t minutes, so 10 + 4t ≥ 30. Subtract 10 and divide by 4 to get t ≥ 5. The graph has a closed circle at 5 and extends right. The least number of laps is 5.", "总时间为10 + 4t分钟，因此10 + 4t ≥ 30。两边减去10，再除以4，得到t ≥ 5。图像是在5处画实心圆并向右延伸。最少需要走5圈。") }
  ];
  // Explicit answer-position corrections; B graph options and their diagrams move together.
  function applyOrder(item, order, pairedField) {
    const oldAnswer = item.answer;
    item.choices = order.map(index => item.choices[index]);
    if (pairedField) item[pairedField] = order.map(index => item[pairedField][index]);
    item.answer = order.indexOf(oldAnswer);
  }
  applyOrder(itemsA[5], [1, 2, 0, 3]);
  applyOrder(itemsA[6], [1, 2, 0, 3]);
  applyOrder(itemsB[5], [1, 2, 3, 0], "numberLines");
  applyOrder(itemsB[6], [1, 0, 2, 3], "numberLines");
  applyOrder(itemsB[7], [1, 2, 0, 3], "numberLines");
  const rangeNote = tr("이번 회차에서 맞힌 문항과 다시 볼 개념을 확인하세요.", "Review the questions answered correctly and the concepts to revisit in this attempt.", "查看本次答对的题目和需要重新复习的概念。");
  function orderChoices(items, positions) {
    return Object.freeze(items.map(function (item, index) {
      const answer = positions[index];
      const order = item.choices.map((_, option) => option).filter(option => option !== item.answer);
      order.splice(answer, 0, item.answer);
      return Object.freeze({
        ...item,
        answer,
        choices: Object.freeze(order.map(option => item.choices[option])),
        ...(item.numberLines ? { numberLines: Object.freeze(order.map(option => item.numberLines[option])) } : {})
      });
    }));
  }
  const examA = Object.freeze({
    id: "gfield-grade7-ee-a-mock-v1",
    formVersion: "2026-12-13-v1",
    grade: 7,
    clusterId: "7.EE.A",
    title: tr("식과 상황 표현 모의고사", "Expressions and contexts mock exam", "代数式与情境模拟测验"),
    durationMinutes: 20,
    standards: Object.freeze(["7.EE.A.1", "7.EE.A.2"]),
    rangeNote: rangeNote,
    items: orderChoices(itemsA, [2, 0, 3, 1, 1, 2, 3, 0])
  });
  const examB = Object.freeze({
    id: "gfield-grade7-ee-b-mock-v1",
    formVersion: "2026-12-13-v1",
    grade: 7,
    clusterId: "7.EE.B",
    title: tr("방정식과 부등식 모의고사", "Equations and inequalities mock exam", "方程与不等式模拟测验"),
    durationMinutes: 20,
    standards: Object.freeze(["7.EE.B.3", "7.EE.B.4a", "7.EE.B.4b"]),
    rangeNote: rangeNote,
    items: orderChoices(itemsB, [3, 1, 0, 2, 1, 3, 2, 0])
  });
  const exams = Object.freeze({ "7.EE.A": examA, "7.EE.B": examB });
  const translations = root.GFIELDContentTranslations || (root.GFIELDContentTranslations = {});
  for (const exam of Object.values(exams)) {
    translations[exam.title.ko] = [exam.title.en, exam.title["zh-Hans"]];
    translations[exam.rangeNote.ko] = [exam.rangeNote.en, exam.rangeNote["zh-Hans"]];
    for (const item of exam.items) {
      for (const entry of [item.focus, item.prompt, item.solution, ...item.choices]) {
        if (typeof entry === "string") continue;
        translations[entry.ko] = [entry.en, entry["zh-Hans"]];
      }
    }
  }
  if (typeof module === "object" && module.exports) module.exports = exams;
  const activeScript = typeof document !== "undefined" ? document.currentScript : null;
  const selectedUnit = activeScript && activeScript.dataset ? activeScript.dataset.unit : null;
  if (selectedUnit && exams[selectedUnit]) root.GFIELDGrade7UnitMock = exams[selectedUnit];
})(typeof window === "undefined" ? globalThis : window);
